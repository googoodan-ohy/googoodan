(()=>{})();
REGISTER(H.guard((function (H) {
  const T = [];


  ;


  T.push({
    id: 'int02',
    gen(R) {
      const ctxs = [
        { u: '원', p: '이익', n: '손해', scale: 500, min: 1, max: 40 },
        { u: '원', p: '입금', n: '출금', scale: 1000, min: 2, max: 50 },
        { u: '점', p: '득점', n: '실점', scale: 1, min: 1, max: 15 },
        { u: '도', p: '높아졌고', n: '낮아졌다', scale: 1, min: 1, max: 12 },
        { u: '원', p: '용돈을 받았고', n: '사용했다', scale: 500, min: 1, max: 20 }
      ];
      const c = R.pick(ctxs);
      const a = R.int(c.min, c.max) * c.scale;
      let b = R.int(c.min, c.max) * c.scale;
      if (a === b) b += c.scale;
      const correct = '$+' + a + '$, $-' + b + '$';
      const wrongs = [
        '$+' + a + '$, $+' + b + '$',
        '$-' + a + '$, $+' + b + '$',
        '$-' + a + '$, $-' + b + '$',
        '$+' + b + '$, $-' + a + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음을 부호 $+$ 또는 $-$를 사용하여 순서대로 바르게 나타낸 것을 고르세요.\n$' + a + '$' + c.u + ' ' + c.p + ', $' + b + '$' + c.u + ' ' + c.n,
        choices: ch.choices,
        answer: ch.answer,
        solution: '증가·이익·득점은 양의 부호 $+$, 감소·손해·실점은 음의 부호 $-$를 사용하여 나타내면 ' + correct + '이다.'
      };
    }
  });


  T.push({
    id: 'int03',
    gen(R) {
      const isBig = R.int(0, 1) === 1;
      const isFrac = R.int(0, 1) === 1;
      let valTex = '';
      if (isFrac) {
        const d = R.pick([3, 4, 5, 7, 8, 9, 11, 13, 15]);
        const n = R.int(1, d - 1);
        valTex = H.frac(n, d);
      } else {
        valTex = (R.int(11, 99) / 10).toFixed(1);
        if (valTex.endsWith('.0')) valTex = String(R.int(2, 25));
      }
      const sgn = isBig ? '+' : '-';
      const opp = isBig ? '-' : '+';
      const correct = '$' + sgn + valTex + '$';
      const wrongs = [
        '$' + opp + valTex + '$',
        '$' + opp + '1' + valTex + '$',
        '$0$',
        '$' + sgn + '1$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '$0$보다 $' + valTex + '$만큼 ' + (isBig ? '큰' : '작은') + ' 수를 부호 $+$ 또는 $-$를 사용하여 나타낸 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$0$보다 큰 수는 $+$, 작은 수는 $-$를 붙여 나타내므로 ' + correct + '이다.'
      };
    }
  });


  T.push({
    id: 'int04',
    gen(R) {
      const k = R.int(2, 6), d = R.pick([2, 3, 4, 5, 7, 8]);
      const p = R.pick([3, 5, 7, 9]), q = R.pick([11, 13, 17]);
      const trues = [
        '$\\frac{' + (k * d) + '}{' + d + '}$' + H.josa(k * d, '은는') + ' 양의 정수이다.',
        '음의 정수는 음의 유리수이다.',
        '유리수는 양의 유리수, $0$, 음의 유리수로 이루어져 있다.',
        '모든 유리수는 $\\frac{(\\text{정수})}{(\\text{자연수})}$ 꼴로 나타낼 수 있다.',
        '모든 자연수는 정수이다.',
        '모든 정수는 유리수이다.',
        '$0$은 정수이지만 자연수는 아니다.',
        '가장 작은 자연수는 $1$이다.'
      ];
      const falses = [
        '유리수는 양의 유리수와 음의 유리수로 이루어져 있다.',
        '$0$은 자연수이다.',
        '$0$은 음의 정수이다.',
        '$0$은 정수가 아닌 유리수이다.',
        '모든 정수는 자연수이다.',
        '$\\frac{' + p + '}{' + q + '}$' + H.josa(p, '은는') + ' 양의 정수이다.',
        '모든 유리수는 $\\frac{(\\text{양의 정수})}{(\\text{음의 정수})}$ 꼴로 나타낼 수 있다.',
        '$0$은 유리수가 아니다.',
        '정수가 아닌 유리수는 없다.'
      ];
      const askTrue = R.int(0, 1) === 1;
      const correct = askTrue ? R.pick(trues) : R.pick(falses);
      const wrongs = askTrue ? R.sample(falses, 5) : R.sample(trues, 5);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: askTrue
          ? '다음 중 정수와 유리수에 대한 설명으로 옳은 것을 고르세요.'
          : '다음 중 정수와 유리수에 대한 설명으로 옳지 않은 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: (askTrue ? '옳은 설명은 「' : '옳지 않은 설명은 「') + correct + '」이다.'
      };
    }
  });


  T.push({
    id: 'int05',
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const a = R.int(-6, -1), b = R.int(1, 6);
        const askSum = R.int(0, 1) === 1;
        return {
          question: '수직선에서 원점으로부터 왼쪽으로 ' + H.m(-a) + '만큼 떨어진 점을 $A$, 오른쪽으로 ' + H.m(b) + '만큼 떨어진 점을 $B$라 할 때, 두 점 $A$, $B$에 대응하는 수의 ' + (askSum ? '합을' : '차를') + ' 구하세요. (단, 차는 큰 수에서 작은 수를 뺀 값)',
          answer: askSum ? a + b : b - a,
          solution: '점 $A$에 대응하는 수는 $' + a + '$, 점 $B$에 대응하는 수는 $' + b + '$이므로 ' + (askSum ? '합은 $' + (a + b) + '$' : '차는 $' + (b - a) + '$') + '이다.'
        };
      } else {
        const n = R.int(-4, 3);
        const d = R.pick([2, 3, 4, 5]);
        const k = R.int(1, d - 1);
        const num = n * d + k;
        const correct = '$' + H.frac(num, d) + '$';
        const wrongs = [
          '$' + H.frac(num + 1, d) + '$',
          '$' + H.frac(num - 1, d) + '$',
          '$' + H.frac(-num, d) + '$',
          '$' + H.frac(n * d - k, d) + '$',
          '$' + H.frac(num, d + 1) + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '수직선에서 두 정수 $' + n + '$' + H.josa(n, '과와') + ' $' + (n + 1) + '$ 사이를 $' + d + '$등분한 점 중 $' + n + '$에서 오른쪽으로 $' + k + '$번째 점에 대응하는 수를 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '$' + n + '$에서 오른쪽으로 $\\frac{' + k + '}{' + d + '}$만큼 떨어진 점이므로 대응하는 수는 ' + correct + '이다.'
        };
      }
    }
  });


  T.push({
    id: 'int06',
    gen(R) {
      const kind = R.int(0, 2);
      const sgn = R.pick(['-', '+']);
      const useBar = R.int(0, 1) === 1;
      if (kind === 0) {
        const v = R.int(2, 45);
        const expr = sgn + v;
        return {
          question: useBar ? '$|' + expr + '|$의 값을 구하세요.' : H.m(expr) + '의 절댓값을 구하세요.',
          answer: v,
          solution: '$' + expr + '$의 절댓값은 원점으로부터의 거리이므로 $' + v + '$이다.'
        };
      } else if (kind === 1) {
        const v = Number((R.int(11, 99) / 10).toFixed(1));
        const expr = sgn + v;
        return {
          question: useBar ? '$|' + expr + '|$의 값을 구하세요.' : H.m(expr) + '의 절댓값을 구하세요.',
          answer: v,
          solution: '$' + expr + '$의 절댓값은 $' + v + '$이다.'
        };
      } else {
        const d = R.pick([2, 3, 4, 5, 7, 8, 9, 11]);
        const n = R.int(1, 20);
        if (n % d === 0) return this.gen(R);
        const f = H.frac(n, d);
        const expr = sgn + f;
        const correct = '$' + f + '$';
        const wrongs = ['$-' + f + '$', '$' + H.frac(d, n) + '$', '$-' + H.frac(d, n) + '$', '$0$'];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: useBar ? '$\\left|' + expr + '\\right|$의 값을 고르세요.' : '$' + expr + '$의 절댓값을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '$' + expr + '$의 절댓값은 부호를 뗀 ' + correct + '이다.'
        };
      }
    }
  });


  T.push({
    id: 'int07',
    gen(R) {
      const askOne = R.int(0, 1) === 1;
      if (askOne) {
        const isPos = R.int(0, 1) === 1;
        const isDec = R.int(0, 1) === 1;
        const v = isDec ? Number((R.int(11, 99) / 10).toFixed(1)) : R.int(2, 30);
        const ans = isPos ? v : -v;
        return {
          question: '절댓값이 ' + H.m(v) + '인 수 중에서 ' + (isPos ? '양수를' : '음수를') + ' 구하세요.',
          answer: ans,
          solution: '절댓값이 $' + v + '$인 수는 $+' + v + '$와 $-' + v + '$이고, 그중 ' + (isPos ? '양수는 $' + ans + '$' : '음수는 $' + ans + '$') + '이다.'
        };
      } else {
        const kind = R.int(0, 2);
        let vTex = '';
        if (kind === 0) vTex = String(R.int(1, 25));
        else if (kind === 1) vTex = (R.int(11, 99) / 10).toFixed(1);
        else {
          const d = R.pick([3, 5, 7, 9, 11, 13, 17]);
          const n = R.int(1, d - 1);
          vTex = H.frac(n, d);
        }
        const correct = '$+' + vTex + '$, $-' + vTex + '$';
        const wrongs = [
          '$+' + vTex + '$',
          '$-' + vTex + '$',
          '$0$, $+' + vTex + '$',
          '$0$, $-' + vTex + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '절댓값이 $' + vTex + '$인 수를 모두 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '절댓값이 $' + vTex + '$인 수는 $+' + vTex + '$와 $-' + vTex + '$의 $2$개이다.'
        };
      }
    }
  });


  T.push({
    id: 'int08',
    gen(R) {
      const a = R.int(2, 15);
      const trues = [
        '절댓값이 가장 작은 수는 $0$이다.',
        '수직선 위에서 원점으로부터 멀리 떨어진 점일수록 그 점이 나타내는 수의 절댓값은 크다.',
        '양수의 절댓값은 자기 자신이다.',
        '$0$의 절댓값은 $0$이다.',
        '절댓값은 항상 $0$ 또는 양수이다.',
        '절댓값이 $' + a + '$인 수는 $+' + a + '$와 $-' + a + '$의 $2$개이다.'
      ];
      const falses = [
        '절댓값이 $' + a + '$인 수는 $' + a + '$뿐이다.',
        '절댓값은 항상 $0$ 또는 음수이다.',
        '원점으로부터 멀리 떨어져 있는 수일수록 절댓값이 작아진다.',
        '음수의 절댓값은 음수이다.',
        '수가 클수록 절댓값도 항상 크다.',
        '절댓값이 같으면 두 수는 항상 같다.'
      ];
      const askTrue = R.int(0, 1) === 1;
      const correct = askTrue ? R.pick(trues) : R.pick(falses);
      const wrongs = askTrue ? R.sample(falses, 5) : R.sample(trues, 5);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: askTrue
          ? '다음 중 절댓값에 대한 설명으로 옳은 것을 고르세요.'
          : '다음 중 절댓값에 대한 설명으로 옳지 않은 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: (askTrue ? '옳은 설명은 「' : '옳지 않은 설명은 「') + correct + '」이다.'
      };
    }
  });


  T.push({
    id: 'int09',
    gen(R) {
      const mode = R.int(0, 1);
      const isFrac = R.int(0, 1) === 1;
      if (mode === 0) {
        if (!isFrac) {
          const v = R.int(2, 20);
          const dist = 2 * v;
          return {
            question: '절댓값이 같고 부호가 반대인 두 수를 수직선 위에 나타내면 두 수에 대응하는 두 점 사이의 거리는 ' + H.m(dist, '이다') + '. 이 두 수 중 양수를 구하세요.',
            answer: v,
            solution: '원점으로부터 두 점까지의 거리가 같으므로 각 점과 원점 사이의 거리는 $' + dist + ' \\div 2 = ' + v + '$이다. 따라서 두 수는 $+' + v + '$, $-' + v + '$이고 양수는 $' + v + '$이다.'
          };
        } else {
          const d = R.pick([2, 3, 4, 5, 7]);
          const n = R.int(3, 19);
          if (n % d === 0) return this.gen(R);
          const distTex = H.frac(n, d);
          const halfTex = H.frac(n, 2 * d);
          const correct = '$+' + halfTex + '$, $-' + halfTex + '$';
          const wrongs = [
            '$+' + distTex + '$, $-' + distTex + '$',
            '$+' + H.frac(2 * n, d) + '$, $-' + H.frac(2 * n, d) + '$',
            '$+' + halfTex + '$',
            '$-' + halfTex + '$'
          ];
          const ch = H.choices(R, correct, wrongs);
          return {
            question: '절댓값이 같고 부호가 반대인 두 수를 수직선 위에 나타내었을 때, 두 점 사이의 거리가 $' + distTex + '$이었습니다. 이 두 수를 고르세요.',
            choices: ch.choices,
            answer: ch.answer,
            solution: '각 점과 원점 사이의 거리는 $' + distTex + ' \\div 2 = ' + halfTex + '$이므로 두 수는 ' + correct + '이다.'
          };
        }
      } else {
        const d = isFrac ? R.pick([3, 5, 6, 7, 8, 9, 11]) : 1;
        const n = isFrac ? R.int(1, d - 1) : R.int(2, 25);
        const vTex = H.frac(n, d);
        const correct = '$+' + vTex + '$, $-' + vTex + '$';
        const wrongs = [
          '$+' + vTex + '$',
          '$-' + vTex + '$',
          '$+' + H.frac(n, 2 * d) + '$, $-' + H.frac(n, 2 * d) + '$',
          '$0$, $+' + vTex + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '수직선 위에서 $0$을 나타내는 점과의 거리가 $' + vTex + '$인 점에 대응하는 수를 모두 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '원점으로부터의 거리가 $' + vTex + '$인 수는 ' + correct + '이다.'
        };
      }
    }
  });


  T.push({
    id: 'int10',
    gen(R) {
      const pool = [
        { tex: '0', abs: 0 },
        { tex: '+2', abs: 2 },
        { tex: '-3', abs: 3 },
        { tex: '+4', abs: 4 },
        { tex: '-5', abs: 5 },
        { tex: '-6', abs: 6 },
        { tex: '+2.1', abs: 2.1 },
        { tex: '2.5', abs: 2.5 },
        { tex: '+3.2', abs: 3.2 },
        { tex: '+3.4', abs: 3.4 },
        { tex: '-4.3', abs: 4.3 },
        { tex: '-4.9', abs: 4.9 },
        { tex: '\\frac{1}{2}', abs: 0.5 },
        { tex: '\\frac{1}{3}', abs: 1 / 3 },
        { tex: '-\\frac{4}{3}', abs: 4 / 3 },
        { tex: '-\\frac{8}{3}', abs: 8 / 3 },
        { tex: '-\\frac{16}{5}', abs: 3.2 },
        { tex: '\\frac{7}{2}', abs: 3.5 },
        { tex: '-\\frac{18}{5}', abs: 3.6 },
        { tex: '\\frac{15}{4}', abs: 3.75 },
        { tex: '-\\frac{14}{3}', abs: 14 / 3 },
        { tex: '+\\frac{11}{2}', abs: 5.5 },
        { tex: '-\\frac{11}{2}', abs: 5.5 }
      ];
      let picked = [];
      for (let t = 0; t < 30; t++) {
        picked = R.sample(pool, 5);
        const absSet = new Set(picked.map(x => x.abs));
        if (absSet.size === 5) break;
      }
      const askMax = R.int(0, 1) === 1;
      const sorted = picked.slice().sort((a, b) => askMax ? b.abs - a.abs : a.abs - b.abs);
      const correct = '$' + sorted[0].tex + '$';
      const wrongs = sorted.slice(1).map(x => '$' + x.tex + '$');
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 중 절댓값이 가장 ' + (askMax ? '큰' : '작은') + ' 수를 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '각 수의 절댓값을 비교하면 절댓값이 가장 ' + (askMax ? '큰' : '작은') + ' 수는 ' + correct + '이다.'
      };
    }
  });


  ;


  T.push({
    id: 'int12',
    gen(R) {
      const pairs = [
        ['0', '<', '+15'], ['+7', '>', '0'], ['-1', '<', '+\\frac{1}{5}'], ['+3.6', '>', '-5'],
        ['-\\frac{3}{10}', '>', '-\\frac{11}{20}'], ['-\\frac{2}{13}', '>', '-\\frac{5}{26}'],
        ['-8.2', '>', '-\\frac{17}{2}'], ['-\\frac{3}{4}', '>', '-\\frac{5}{6}'],
        ['-\\frac{2}{3}', '<', '-\\frac{3}{5}'], ['-2.4', '>', '-\\frac{5}{2}'],
        ['-\\frac{7}{8}', '<', '-\\frac{3}{4}'], ['+\\frac{2}{5}', '<', '+\\frac{3}{7}'],
        ['-\\frac{4}{9}', '>', '-\\frac{5}{9}'], ['-1.5', '<', '-\\frac{4}{3}'],
        ['0', '>', '-\\frac{3}{8}']
      ];
      const askTrue = R.int(0, 1) === 1;
      const picked = R.sample(pairs, 5);
      const flip = (op) => op === '>' ? '<' : '>';
      const makeStmt = ([a, op, b], right) => '$' + a + ' ' + (right ? op : flip(op)) + ' ' + b + '$';
      const correct = makeStmt(picked[0], askTrue);
      const wrongs = picked.slice(1).map(p => makeStmt(p, !askTrue));
      const ch = H.choices(R, correct, wrongs);
      return {
        question: askTrue
          ? '다음 중 두 수의 대소 관계가 옳은 것을 고르세요.'
          : '다음 중 두 수의 대소 관계가 옳지 않은 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '두 수의 크기를 비교하면 ' + (askTrue ? '옳은' : '옳지 않은') + ' 것은 ' + correct + '이다.'
      };
    }
  });


  ;


  T.push({
    id: 'int14',
    gen(R) {
      const single = R.int(0, 2) === 0;
      const vals = ['-10', '-7.5', '-5', '-1', '-\\frac{5}{6}', '-\\frac{5}{3}', '-\\frac{1}{2}', '0.4', '\\frac{1}{5}', '3', '5', '5.1', '7', '14'];
      if (single) {
        const a = R.pick(vals);
        const types = [
          { phrase: '미만이다', op: '<' },
          { phrase: '보다 작다', op: '<' },
          { phrase: '초과이다', op: '>' },
          { phrase: '보다 크다', op: '>' },
          { phrase: '이상이다', op: '\\ge' },
          { phrase: '보다 크거나 같다', op: '\\ge' },
          { phrase: '보다 작지 않다', op: '\\ge' },
          { phrase: '이하이다', op: '\\le' },
          { phrase: '보다 작거나 같다', op: '\\le' },
          { phrase: '보다 크지 않다', op: '\\le' }
        ];
        const t = R.pick(types);
        const correct = '$x ' + t.op + ' ' + a + '$';
        const allOps = ['<', '>', '\\le', '\\ge'].filter(o => o !== t.op);
        const wrongs = allOps.map(o => '$x ' + o + ' ' + a + '$').concat(['$' + a + ' ' + t.op + ' 0$']);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '「$x$는 $' + a + '$' + (t.phrase.startsWith('보다') ? '' : ' ') + t.phrase + '.」를 부등호를 사용하여 바르게 나타낸 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '주어진 문장을 부등호를 사용하여 나타내면 ' + correct + '이다.'
        };
      } else {
        const lowPool = ['-5', '-\\frac{5}{3}', '-\\frac{5}{6}', '-\\frac{1}{2}', '-1', '-7.5'];
        const highPool = ['-0.7', '\\frac{1}{5}', '0.4', '3', '5', '5.1', '7', '\\frac{35}{11}'];
        const a = R.pick(lowPool), b = R.pick(highPool);
        const leftTypes = [
          { phrase: '초과이고', op: '<' },
          { phrase: '보다 크고', op: '<' },
          { phrase: '이상이고', op: '\\le' },
          { phrase: '보다 크거나 같고', op: '\\le' },
          { phrase: '보다 작지 않고', op: '\\le' }
        ];
        const rightTypes = [
          { phrase: '미만이다', op: '<' },
          { phrase: '보다 작다', op: '<' },
          { phrase: '이하이다', op: '\\le' },
          { phrase: '보다 작거나 같다', op: '\\le' },
          { phrase: '보다 크지 않다', op: '\\le' }
        ];
        const lt = R.pick(leftTypes), rt = R.pick(rightTypes);
        const correct = '$' + a + ' ' + lt.op + ' x ' + rt.op + ' ' + b + '$';
        const wrongs = [
          '$' + a + ' < x < ' + b + '$',
          '$' + a + ' \\le x < ' + b + '$',
          '$' + a + ' < x \\le ' + b + '$',
          '$' + a + ' \\le x \\le ' + b + '$',
          '$' + a + ' > x > ' + b + '$'
        ].filter(s => s !== correct);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '「$x$는 $' + a + '$' + (lt.phrase.startsWith('보다') ? '' : ' ') + lt.phrase + ' $' + b + '$' + (rt.phrase.startsWith('보다') ? '' : ' ') + rt.phrase + '.」를 부등호를 사용하여 바르게 나타낸 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '주어진 범위를 부등호를 사용하여 나타내면 ' + correct + '이다.'
        };
      }
    }
  });


  ;

  return {
    unit: 'm1_int',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H)));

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
    id: 'c1m1intn038',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const askPos = R.int(0, 1) === 1;
        const nTarget = R.int(1, 5);
        const nOther = 5 - nTarget;
        const posPool = ['+2', '5', '+11', '14', '+3.4', '2.7', '+\\frac{3}{5}', '\\frac{7}{4}', '+\\frac{11}{9}', '1\\frac{1}{2}', '+9', '18'];
        const negPool = ['-3', '-8', '-11', '-1.2', '-4.5', '-\\frac{3}{8}', '-\\frac{7}{3}', '-\\frac{2}{5}', '-1\\frac{1}{3}', '-\\frac{5}{6}', '-15', '-0.7'];
        const posPick = R.sample(posPool, askPos ? nTarget : nOther);
        const negPick = R.sample(negPool, askPos ? nOther : nTarget);
        const items = R.shuffle([...posPick, ...negPick, '0']);
        const label = askPos ? '양수' : '음수';
        const picked = askPos ? posPick : negPick;
        return {
          question: `다음 수 중에서 ${label}의 개수를 구하세요.\n$${items.join('$, $')}$`,
          answer: nTarget,
          solution: `$0$은 양수도 음수도 아니므로 ${label}는 $${picked.join('$, $')}$의 $${nTarget}$개입니다.`
        };
      } else if (mode === 1) {
        const isBig = R.int(0, 1) === 1;
        const useDec = R.int(0, 1) === 1;
        const val = useDec ? (R.int(1, 19) * 10 + R.int(1, 9)) / 10 : R.int(1, 35);
        const word = isBig ? '큰' : '작은';
        const signStr = isBig ? '+' : '-';
        const wrongSign = isBig ? '-' : '+';
        const correct = `$${signStr}${val}$`;
        const wrongs = [
          `$${wrongSign}${val}$`,
          `$${signStr}${Number((val + 1).toFixed(1))}$`,
          `$${wrongSign}${Number((val + 1).toFixed(1))}$`,
          `$${signStr}${Number((val + 2).toFixed(1))}$`,
          `$${wrongSign}${Number((val + 2).toFixed(1))}$`,
          `$0$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음을 양의 부호 $+$ 또는 음의 부호 $-$를 사용하여 나타낸 것을 고르세요.\n$0$보다 $${val}$만큼 ${word} 수`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$0$보다 $${val}$만큼 ${word} 수는 $${signStr}${val}$입니다.`
        };
      } else if (mode === 2) {
        const isBig = R.int(0, 1) === 1;
        const d = R.pick([2, 3, 4, 5, 6, 7, 8, 9, 11]);
        const n = R.pick([1, 2, 3, 4, 5, 7, 8, 10].filter(x => H.gcd(x, d) === 1));
        const fTex = H.frac(n, d);
        const word = isBig ? '큰' : '작은';
        const signStr = isBig ? '+' : '-';
        const wrongSign = isBig ? '-' : '+';
        const correct = `$${signStr}${fTex}$`;
        const fAlt1 = H.frac(n + d, d);
        const fAlt2 = H.frac(d, n);
        const wrongs = [
          `$${wrongSign}${fTex}$`,
          `$${signStr}${fAlt1}$`,
          `$${wrongSign}${fAlt1}$`,
          `$${signStr}${fAlt2}$`,
          `$${wrongSign}${fAlt2}$`,
          `$0$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음을 양의 부호 $+$ 또는 음의 부호 $-$를 사용하여 나타낸 것을 고르세요.\n$0$보다 $${fTex}$만큼 ${word} 수`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$0$보다 $${fTex}$만큼 ${word} 수는 $${signStr}${fTex}$입니다.`
        };
      } else {
        const scenes = [
          ['점 득점', '점 실점', 1, 15, 1],
          ['원 입금', '원 출금', 1, 30, 1000],
          ['원 수입', '원 지출', 1, 25, 1000],
          ['m 상승', 'm 하강', 2, 40, 1],
          ['kg 증가', 'kg 감소', 1, 20, 1],
          ['분 전', '분 후', 5, 50, 1]
        ];
        const sc = R.pick(scenes);
        const isPos = sc[0] !== '분 전';
        const pickFirst = R.int(0, 1) === 1;
        const v = R.int(sc[2], sc[3]) * sc[4];
        const label = pickFirst ? sc[0] : sc[1];
        const signStr = (pickFirst === isPos) ? '+' : '-';
        const wrongSign = signStr === '+' ? '-' : '+';
        const correct = `$${signStr}${v}$`;
        const v2 = v + sc[4], v3 = v + 2 * sc[4];
        const wrongs = [
          `$${wrongSign}${v}$`,
          `$${signStr}${v2}$`,
          `$${wrongSign}${v2}$`,
          `$${signStr}${v3}$`,
          `$${wrongSign}${v3}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음을 양의 부호 $+$ 또는 음의 부호 $-$를 사용하여 나타낸 것을 고르세요.\n$${v}$${label}`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${v}$${label}은 부호 $${signStr}$를 사용하여 $${signStr}${v}$${H.josa(v, '으로')} 나타냅니다.`
        };
      }
    }
  });

  return { unit: 'm1_int', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m1intn038"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
    id: 'c1m1intn039',
    gen(R) {
      const cat = R.int(0, 3);
      const catName = ['자연수', '양의 정수', '음의 정수', '정수'][cat];
      const p1 = R.int(1, 5), p2 = R.int(6, 12);
      const kd = R.int(2, 4), km = R.int(2, 5);
      const posList = [String(p1), '+' + p2, (R.int(0, 1) ? '+' : '') + '\\frac{' + (kd * km) + '}{' + kd + '}'];
      const n1 = R.int(1, 5), n2 = R.int(6, 12);
      const nd = R.int(2, 4), nm = R.int(2, 5);
      const negList = ['-' + n1, '-' + n2, '-\\frac{' + (nd * nm) + '}{' + nd + '}'];
      const fd1 = R.int(2, 5), fn1 = fd1 * R.int(1, 3) + 1;
      const fd2 = R.int(2, 5), fn2 = fd2 * R.int(1, 3) + fd2 - 1;
      const d1 = (R.int(1, 4) + 0.5).toFixed(1), d2 = (R.int(1, 4) + 0.2).toFixed(1);
      const nonList = ['\\frac{' + fn1 + '}{' + fd1 + '}', '-\\frac{' + fn2 + '}{' + fd2 + '}', '+' + d1, '-' + d2];

      let items = [], ansList = [];
      if (cat <= 1) {
        const k = R.int(1, 3);
        const posPick = R.sample(posList, k);
        const othPick = R.sample(['0', ...negList, ...nonList], 6 - k);
        items = R.shuffle([...posPick, ...othPick]);
        ansList = items.filter(x => posPick.includes(x));
      } else if (cat === 2) {
        const k = R.int(1, 3);
        const negPick = R.sample(negList, k);
        const othPick = R.sample(['0', ...posList, ...nonList], 6 - k);
        items = R.shuffle([...negPick, ...othPick]);
        ansList = items.filter(x => negPick.includes(x));
      } else {
        const k = R.int(2, 4);
        const intPick = R.sample(['0', ...posList, ...negList], k);
        const othPick = R.sample(nonList, 6 - k);
        items = R.shuffle([...intPick, ...othPick]);
        ansList = items.filter(x => intPick.includes(x));
      }
      const valOf = (x) => { const f = x.match(/^([+-]?)\\frac\{(\d+)\}\{(\d+)\}$/); return f ? (f[1] === '-' ? -1 : 1) * f[2] / f[3] : Number(x); };
      const now = items.slice(), swap = new Map();
      const taken = (v, i) => now.some((y, j) => j !== i && Math.abs(valOf(y) - v) < 1e-9);
      const kinds = [/^[+-]?\d+\.\d+$/, /^[+-]?[1-9]\d*$/, /^[+-]?\\frac\{\d+\}\{\d+\}$/];
      for (const re of kinds) now.forEach((x, i) => {
        if (!re.test(x) || !taken(valOf(x), i)) return;
        const pre = x[0] === '+' || x[0] === '-' ? x[0] : '', sg = x[0] === '-' ? -1 : 1, f = x.match(/\\frac\{(\d+)\}\{(\d+)\}$/);
        if (f && f[1] % f[2]) return;
        let y = x;
        for (let k = 1; taken(valOf(y), i); k++) {
          if (f) y = pre + '\\frac{' + (+f[1] + k * f[2]) + '}{' + f[2] + '}';
          else if (x.includes('.')) { const v = Math.abs(Number(x)) + k / 10; if (Math.round(v * 10) % 10 === 0) continue; y = pre + v.toFixed(1); }
          else y = pre + (Math.abs(sg * Number(x.replace(/^[+-]/, ''))) + k);
        }
        now[i] = y; swap.set(x, y);
      });
      items = items.map((x) => swap.get(x) || x);
      ansList = ansList.map((x) => swap.get(x) || x);
      const ans = ansList.length;
      const box = items.map(x => '$' + x + '$').join(', ');
      const ansStr = ansList.map(x => '$' + x + '$').join(', ');
      return {
        question: `다음 수 중에서 ${H.josa(catName, '은는') ? catName + H.josa(catName, '은는') : catName} 모두 몇 개인지 구하세요.\n${box}`,
        answer: ans,
        solution: `주어진 수 중에서 ${catName}${H.josa(catName, '은는')} ${ansStr}의 $${ans}$개이다.`
      };
    }
  });

  T.push({
    id: 'c1m1intn040',
    gen(R) {
      const cat = R.int(0, 2);
      const catName = ['양의 유리수', '음의 유리수', '정수가 아닌 유리수'][cat];
      const pInt = [String(R.int(1, 6)), '+' + R.int(7, 12), '+\\frac{' + (R.int(2, 4) * 3) + '}{3}'];
      const nInt = ['-' + R.int(1, 6), '-' + R.int(7, 12), '-\\frac{' + (R.int(2, 4) * 2) + '}{2}'];
      const pNon = ['+' + (R.int(1, 5) + 0.3).toFixed(1), '\\frac{' + (2 * R.int(1, 4) + 1) + '}{2}', '+\\frac{' + (3 * R.int(1, 3) + 1) + '}{3}'];
      const nNon = ['-' + (R.int(1, 5) + 0.7).toFixed(1), '-\\frac{' + (4 * R.int(1, 3) + 1) + '}{4}', '-\\frac{' + (5 * R.int(1, 2) + 2) + '}{5}'];

      let targetPool = [], otherPool = [];
      if (cat === 0) {
        targetPool = [...pInt, ...pNon];
        otherPool = ['0', ...nInt, ...nNon];
      } else if (cat === 1) {
        targetPool = [...nInt, ...nNon];
        otherPool = ['0', ...pInt, ...pNon];
      } else {
        targetPool = [...pNon, ...nNon];
        otherPool = ['0', ...pInt, ...nInt];
      }
      const k = R.int(2, 4);
      const tPick = R.sample(targetPool, k);
      const oPick = R.sample(otherPool, 6 - k);
      let items = R.shuffle([...tPick, ...oPick]);
      let ansList = items.filter(x => tPick.includes(x));
      const valOf = (x) => { const f = x.match(/^([+-]?)\\frac\{(\d+)\}\{(\d+)\}$/); return f ? (f[1] === '-' ? -1 : 1) * f[2] / f[3] : Number(x); };
      const now = items.slice(), swap = new Map();
      const taken = (v, i) => now.some((y, j) => j !== i && Math.abs(valOf(y) - v) < 1e-9);
      const kinds = [/^[+-]?\d+\.\d+$/, /^[+-]?[1-9]\d*$/, /^[+-]?\\frac\{\d+\}\{\d+\}$/];
      for (const re of kinds) now.forEach((x, i) => {
        if (!re.test(x) || !taken(valOf(x), i)) return;
        const pre = x[0] === '+' || x[0] === '-' ? x[0] : '', sg = x[0] === '-' ? -1 : 1, f = x.match(/\\frac\{(\d+)\}\{(\d+)\}$/);
        if (f && f[1] % f[2]) return;
        let y = x;
        for (let k = 1; taken(valOf(y), i); k++) {
          if (f) y = pre + '\\frac{' + (+f[1] + k * f[2]) + '}{' + f[2] + '}';
          else if (x.includes('.')) { const v = Math.abs(Number(x)) + k / 10; if (Math.round(v * 10) % 10 === 0) continue; y = pre + v.toFixed(1); }
          else y = pre + (Math.abs(sg * Number(x.replace(/^[+-]/, ''))) + k);
        }
        now[i] = y; swap.set(x, y);
      });
      items = items.map((x) => swap.get(x) || x);
      ansList = ansList.map((x) => swap.get(x) || x);
      const ans = ansList.length;
      const box = items.map(x => '$' + x + '$').join(', ');
      const ansStr = ansList.map(x => '$' + x + '$').join(', ');
      return {
        question: `다음 수 중에서 ${catName}${H.josa(catName, '은는')} 모두 몇 개인지 구하세요.\n${box}`,
        answer: ans,
        solution: `주어진 수 중에서 ${catName}${H.josa(catName, '은는')} ${ansStr}의 $${ans}$개이다.`
      };
    }
  });

  T.push({
    id: 'c1m1intn041',
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(2, 5);
      const c = b * R.int(2, 4);
      const d = R.int(1, 8) + 0.5;
      const askTrue = R.int(0, 1) === 1;
      const trues = [
        ['모든 자연수는 정수이다.', '자연수는 양의 정수이므로 모든 자연수는 정수이다.'],
        ['$0$은 양의 정수도 음의 정수도 아니다.', '정수는 양의 정수, $0$, 음의 정수로 분류된다.'],
        ['모든 정수는 유리수이다.', '정수는 분모가 $1$인 분수로 나타낼 수 있으므로 모두 유리수이다.'],
        ['$0$은 정수이지만 자연수는 아니다.', '자연수는 양의 정수이므로 $0$은 자연수가 아니다.'],
        ['양의 정수는 자연수와 같다.', '양의 정수는 자연수에 양의 부호 $+$를 붙인 수이므로 자연수와 같다.'],
        [`$-\\frac{${c}}{${b}}$${H.josa('-\\frac{' + c + '}{' + b + '}', '은는')} 음의 정수이다.`, `$-\\frac{${c}}{${b}}=-${c / b}$이므로 음의 정수이다.`],
        [`$${d}$${H.josa(String(d), '은는')} 정수가 아닌 유리수이다.`, `$${d}=\\frac{${Math.round(d * 2)}}{2}$이므로 정수가 아닌 유리수이다.`],
        ['가장 작은 자연수는 $1$이다.', '자연수는 $1, 2, 3, \\cdots$이므로 가장 작은 자연수는 $1$이다.'],
        ['양의 유리수와 $0$과 음의 유리수를 통틀어 유리수라 한다.', '유리수는 양의 유리수, $0$, 음의 유리수로 분류된다.'],
        [`$+${a}$${H.josa('+' + a, '은는')} 자연수이다.`, `$+${a}=${a}$이므로 양의 정수, 즉 자연수이다.`]
      ];
      const falses = [
        ['$0$은 음의 정수이다.', '$0$은 양의 정수도 음의 정수도 아니다.'],
        ['$0$은 양의 정수이다.', '$0$은 양의 정수도 음의 정수도 아니다.'],
        ['$0$은 유리수가 아니다.', '$0$도 유리수이다.'],
        ['유리수는 양의 유리수와 음의 유리수로만 이루어져 있다.', '유리수는 양의 유리수, $0$, 음의 유리수로 이루어져 있다.'],
        ['정수는 양의 정수와 음의 정수로만 이루어져 있다.', '정수는 양의 정수, $0$, 음의 정수로 이루어져 있다.'],
        ['모든 유리수는 정수이다.', '정수가 아닌 유리수도 있으므로 모든 유리수가 정수인 것은 아니다.'],
        ['가장 작은 정수는 $0$이다.', '음의 정수가 있으므로 가장 작은 정수는 없다.'],
        [`$-${a}$${H.josa('-' + a, '은는')} 자연수이다.`, `$-${a}$${H.josa('-' + a, '은는')} 음의 정수이므로 자연수가 아니다.`],
        [`$\\frac{${c}}{${b}}$${H.josa('\\frac{' + c + '}{' + b + '}', '은는')} 정수가 아닌 유리수이다.`, `$\\frac{${c}}{${b}}=${c / b}$이므로 양의 정수이다.`],
        ['양수는 모두 자연수이다.', `$0.5$와 같이 자연수가 아닌 양수도 있다.`]
      ];
      if (askTrue) {
        const t = R.pick(trues);
        const f = R.sample(falses, 4).map(x => x[0]);
        const ch = H.choices(R, t[0], f);
        return {
          question: '정수와 유리수에 대한 설명으로 옳은 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: t[1]
        };
      } else {
        const f = R.pick(falses);
        const t = R.sample(trues, 4).map(x => x[0]);
        const ch = H.choices(R, f[0], t);
        return {
          question: '정수와 유리수에 대한 설명으로 옳지 않은 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: f[1]
        };
      }
    }
  });

  T.push({
    id: 'c1m1intn042',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const n = R.nz(-8, 8);
        const d = R.int(1, 5);
        const dir = R.int(0, 1);
        const dirStr = dir === 0 ? '오른쪽' : '왼쪽';
        const ans = dir === 0 ? n + d : n - d;
        return {
          question: `수직선 위에서 ${H.m(n, '을를')} 나타내는 점으로부터 ${dirStr}으로 $${d}$만큼 떨어진 점이 나타내는 수를 구하세요.`,
          answer: ans,
          solution: `수직선 위에서 $${n}$으로부터 ${dirStr}으로 $${d}$만큼 떨어진 점이 나타내는 수는 $${ans}$이다.`
        };
      } else if (mode === 1) {
        const n = R.int(-6, 5);
        const d = R.int(2, 5);
        const k = R.int(1, d - 1);
        const dir = R.int(0, 1);
        const n2 = dir === 0 ? n + 1 : n - 1;
        const dirStr = dir === 0 ? '오른쪽' : '왼쪽';
        const num = dir === 0 ? n * d + k : n * d - k;
        const ansTex = '$' + H.frac(num, d) + '$';
        const wrongs = [
          '$' + H.frac(dir === 0 ? n * d - k : n * d + k, d) + '$',
          '$' + H.frac(-num, d) + '$',
          '$' + H.frac(num + 1, d) + '$',
          '$' + H.frac(num - 1, d) + '$',
          '$' + H.frac(num + 2, d) + '$',
          '$' + H.frac(num - 2, d) + '$'
        ];
        const ch = H.choices(R, ansTex, wrongs);
        return {
          question: `수직선 위에서 두 정수 ${H.m(Math.min(n, n2), '과와')} ${H.m(Math.max(n, n2), '을를')} 나타내는 점 사이를 $${d}$등분한 점 중에서 $${n}$에서 ${dirStr}으로 $${k}$번째에 있는 점이 나타내는 수를 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${n}$에서 ${dirStr}으로 $${d}$등분한 것 중 $${k}$번째 점이 나타내는 수는 ${ansTex}이다.`
        };
      } else {
        const a = R.int(-8, 2);
        const step = R.int(1, 3);
        const b = a + 2 * step;
        const ans = a + step;
        return {
          question: `수직선 위에서 두 수 ${H.m(a, '과와')} ${H.m(b, '을를')} 나타내는 두 점으로부터 같은 거리에 있는 점이 나타내는 수를 구하세요.`,
          answer: ans,
          solution: `두 점 사이의 거리가 $${b - a}$이므로 한가운데에 있는 점이 나타내는 수는 $${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1intn043',
    gen(R) {
      const mode = R.int(0, 2);
      const useBar = R.int(0, 1) === 1;
      const sgn = R.pick(['-', '+', '']);
      if (mode === 0) {
        const n = R.int(1, 40);
        const s = (sgn || '-') + n;
        const q = useBar ? `다음 값을 구하세요.\n$\\left|${s}\\right|$` : `다음 수의 절댓값을 구하세요.\n$${s}$`;
        return {
          question: q,
          answer: n,
          solution: `$${s}$의 절댓값은 부호를 떼어 낸 $${n}$이다.`
        };
      } else if (mode === 1) {
        const a = R.int(1, 9), b = R.int(1, 9);
        const n = Number(a + '.' + b);
        const s = (sgn || '-') + n;
        const q = useBar ? `다음 값을 구하세요.\n$\\left|${s}\\right|$` : `다음 수의 절댓값을 구하세요.\n$${s}$`;
        return {
          question: q,
          answer: n,
          solution: `$${s}$의 절댓값은 부호를 떼어 낸 $${n}$이다.`
        };
      } else {
        const d = R.int(2, 13);
        let num = R.int(1, 20);
        while (H.gcd(num, d) !== 1) num++;
        const f = H.frac(num, d);
        const s = (sgn || '-') + f;
        const ansTex = '$' + f + '$';
        const wrongs = [
          '$-' + f + '$',
          '$' + H.frac(d, num) + '$',
          '$-' + H.frac(d, num) + '$',
          '$' + H.frac(num + 1, d) + '$',
          '$-' + H.frac(num + 1, d) + '$'
        ];
        const ch = H.choices(R, ansTex, wrongs);
        const q = useBar ? `다음 값을 고르세요.\n$\\left|${s}\\right|$` : `다음 수의 절댓값을 고르세요.\n$${s}$`;
        return {
          question: q,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${s}$의 절댓값은 부호를 떼어 낸 $${f}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1intn044',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const askPos = R.int(0, 1) === 1;
        const isDec = R.int(0, 1) === 1;
        const v = isDec ? Number(R.int(1, 15) + '.' + R.int(1, 9)) : R.int(1, 30);
        const ans = askPos ? v : -v;
        const target = askPos ? '양수' : '음수';
        return {
          question: `절댓값이 ${H.m(v)}인 수 중에서 ${target}를 구하세요.`,
          answer: ans,
          solution: `절댓값이 $${v}$인 수는 $-${v}$, $+${v}$이고 이 중 ${target}는 $${ans}$이다.`
        };
      } else if (mode === 1) {
        const isDec = R.int(0, 1) === 1;
        const v = isDec ? Number(R.int(1, 12) + '.' + R.int(1, 9)) : R.int(1, 25);
        const vStr = String(v);
        const ansTex = `$-${vStr}$, $+${vStr}$`;
        const wrongs = [
          `$0$, $+${vStr}$`,
          `$-${vStr}$, $0$`,
          `$+${vStr}$`,
          `$-${vStr}$`,
          `$-${v * 2}$, $+${v * 2}$`
        ];
        const ch = H.choices(R, ansTex, wrongs);
        return {
          question: `절댓값이 ${H.m(vStr)}인 수를 모두 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `절댓값이 $${vStr}$인 수는 $-${vStr}$, $+${vStr}$이다.`
        };
      } else {
        const d = R.int(2, 12);
        let num = R.int(1, 15);
        while (H.gcd(num, d) !== 1) num++;
        const f = H.frac(num, d);
        const ansTex = `$-${f}$, $+${f}$`;
        const f2 = H.frac(d, num);
        const wrongs = [
          `$0$, $+${f}$`,
          `$-${f}$, $0$`,
          `$+${f}$`,
          `$-${f}$`,
          `$-${f2}$, $+${f2}$`
        ];
        const ch = H.choices(R, ansTex, wrongs);
        return {
          question: `절댓값이 ${H.m(f)}인 수를 모두 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `절댓값이 $${f}$인 수는 $-${f}$, $+${f}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1intn045',
    gen(R) {
      const a = R.int(2, 12);
      const askTrue = R.int(0, 1) === 1;
      const trues = [
        ['양수의 절댓값은 자기 자신과 같다.', '양수의 절댓값은 그 수 자신과 같다.'],
        ['절댓값이 가장 작은 수는 $0$이다.', '절댓값은 항상 $0$ 이상이므로 절댓값이 가장 작은 수는 $0$이다.'],
        ['절댓값이 $0$인 수는 $0$뿐이다.', '원점으로부터의 거리가 $0$인 수는 $0$뿐이다.'],
        ['수직선에서 원점으로부터 멀리 떨어져 있는 수일수록 절댓값이 크다.', '절댓값은 원점으로부터의 거리이므로 원점에서 멀수록 절댓값이 크다.'],
        [`절댓값이 $${a}$인 수는 $2$개이다.`, `절댓값이 $${a}$인 수는 $-${a}$, $+${a}$의 $2$개이다.`],
        ['음수의 절댓값은 그 수의 부호를 바꾼 수와 같다.', '음수의 절댓값은 음의 부호 $-$를 떼어 낸 양수이다.'],
        ['$0$이 아닌 유리수의 절댓값은 항상 양수이다.', '$0$이 아닌 수의 원점으로부터의 거리는 항상 $0$보다 크다.'],
        ['절댓값은 항상 $0$보다 크거나 같다.', '절댓값은 거리이므로 $0$ 또는 양수이다.']
      ];
      const falses = [
        [`절댓값이 $${a}$인 수는 $${a}$뿐이다.`, `절댓값이 $${a}$인 수는 $-${a}$, $+${a}$의 $2$개이다.`],
        ['수직선에서 원점으로부터 멀리 떨어져 있는 수일수록 절댓값이 작아진다.', '원점으로부터 멀리 떨어져 있는 수일수록 절댓값이 커진다.'],
        ['어떤 수의 절댓값은 항상 양수이다.', '$0$의 절댓값은 $0$이므로 항상 양수인 것은 아니다.'],
        ['음수의 절댓값은 음수이다.', '음수의 절댓값은 부호를 떼어 낸 양수이다.'],
        ['절댓값이 같으면 항상 같은 수이다.', `$-${a}$${H.josa('-' + a, '과와')} $+${a}$처럼 부호가 반대인 다른 두 수의 절댓값도 같다.`],
        ['절댓값이 가장 작은 정수는 $1$이다.', '절댓값이 가장 작은 정수는 $0$이다.'],
        ['절댓값이 클수록 그 수의 값도 크다.', '음수는 절댓값이 클수록 원점에서 왼쪽으로 멀어지므로이다.'],
        ['절댓값이 같은 수는 항상 $2$개이다.', '절댓값이 $0$인 수는 $0$의 $1$개뿐이다.']
      ];
      if (askTrue) {
        const t = R.pick(trues);
        const f = R.sample(falses, 4).map(x => x[0]);
        const ch = H.choices(R, t[0], f);
        return {
          question: '절댓값에 대한 설명으로 옳은 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: t[1]
        };
      } else {
        const f = R.pick(falses);
        const t = R.sample(trues, 4).map(x => x[0]);
        const ch = H.choices(R, f[0], t);
        return {
          question: '절댓값에 대한 설명으로 옳지 않은 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: f[1]
        };
      }
    }
  });

  T.push({
    id: 'c2m1intn046',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const k = R.int(2, 25);
        const dist = 2 * k;
        const askPos = R.int(0, 1) === 1;
        const ans = askPos ? k : -k;
        const target = askPos ? '양수' : '음수';
        return {
          question: `절댓값이 같고 부호가 반대인 두 수를 수직선 위에 나타내면 두 수에 대응하는 두 점 사이의 거리가 $${dist}$입니다. 이 두 수 중에서 ${target}를 구하세요.`,
          answer: ans,
          solution: `두 점 사이의 거리가 $${dist}$이므로 두 점은 원점으로부터 각각 $${k}$만큼 떨어져 있다. 따라서 두 수는 $-${k}$, $+${k}$이고 이 중 ${target}는 $${ans}$이다.`
        };
      } else if (mode === 1) {
        const d = R.int(2, 7);
        let num = R.int(1, 15);
        while (H.gcd(num, d) !== 1) num++;
        const distTex = H.frac(2 * num, d);
        const ansF = H.frac(num, d);
        const ansTex = `$-${ansF}$, $+${ansF}$`;
        const w1 = H.frac(2 * num, d);
        const w2 = H.frac(num, 2 * d);
        const w3 = H.frac(num + 1, d);
        const ch = H.choices(R, ansTex, [
          `$-${w1}$, $+${w1}$`,
          `$-${w2}$, $+${w2}$`,
          `$0$, $+${ansF}$`,
          `$-${ansF}$, $0$`,
          `$-${w3}$, $+${w3}$`
        ]);
        return {
          question: `절댓값이 같고 부호가 반대인 두 수를 수직선 위에 나타내었을 때, 두 점 사이의 거리가 $${distTex}$입니다. 이 두 수를 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `두 점 사이의 거리가 $${distTex}$이므로 원점으로부터의 거리는 각각 $${ansF}$이다. 따라서 구하는 두 수는 $-${ansF}$, $+${ansF}$이다.`
        };
      } else {
        const isFrac = R.int(0, 1) === 1;
        let fTex;
        if (isFrac) {
          const d = R.int(2, 9);
          let num = R.int(1, 14);
          while (H.gcd(num, d) !== 1) num++;
          fTex = H.frac(num, d);
        } else {
          fTex = String(R.int(2, 25));
        }
        const ansTex = `$-${fTex}$, $+${fTex}$`;
        const wTex = isFrac ? H.frac(1, R.int(10, 15)) : String(Number(fTex) * 2);
        const ch = H.choices(R, ansTex, [
          `$0$, $+${fTex}$`,
          `$-${fTex}$, $0$`,
          `$+${fTex}$`,
          `$-${fTex}$`,
          `$-${wTex}$, $+${wTex}$`
        ]);
        return {
          question: `수직선 위에서 $0$을 나타내는 점과의 거리가 ${H.m(fTex)}인 점에 대응하는 수를 모두 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$0$을 나타내는 점과의 거리가 $${fTex}$인 점에 대응하는 수는 절댓값이 $${fTex}$인 수이므로 $-${fTex}$, $+${fTex}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1intn047',
    gen(R) {
      const mode = R.int(0, 2);
      const makePool = () => {
        const vals = R.sample([1, 1.5, 2, 2.4, 2.5, 3, 3.2, 3.5, 4, 4.5, 4.8, 5, 5.5, 6, 6.5, 7, 7.5], 5);
        return vals.map(v => {
          const sgn = R.pick(['-', '+', '']);
          let tex;
          if (Number.isInteger(v)) {
            tex = sgn + v;
          } else if (v * 2 === Math.round(v * 2) && R.int(0, 1) === 1) {
            tex = (sgn === '-' ? '-' : sgn) + H.frac(Math.round(v * 2), 2);
          } else {
            tex = sgn + v.toFixed(1);
          }
          return { v, tex: '$' + tex + '$', raw: tex };
        });
      };
      if (mode === 0) {
        const pool = makePool();
        let best = pool[0];
        for (const x of pool) if (x.v > best.v) best = x;
        const ch = H.choices(R, best.tex, pool.filter(x => x !== best).map(x => x.tex));
        const solParts = pool.map(x => `$\\left|${x.raw}\\right|=${x.v}$`).join(', ');
        return {
          question: '다음 중 절댓값이 가장 큰 수를 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: `${solParts}이므로 절댓값이 가장 큰 수는 ${best.tex}이다.`
        };
      } else if (mode === 1) {
        const pool = makePool();
        let best = pool[0];
        for (const x of pool) if (x.v < best.v) best = x;
        const ch = H.choices(R, best.tex, pool.filter(x => x !== best).map(x => x.tex));
        const solParts = pool.map(x => `$\\left|${x.raw}\\right|=${x.v}$`).join(', ');
        return {
          question: '다음 중 절댓값이 가장 작은 수를 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: `${solParts}이므로 절댓값이 가장 작은 수는 ${best.tex}이다.`
        };
      } else {
        const pool = makePool();
        const ch = H.choices(R, pool[0].tex, pool.slice(1).map(x => x.tex));
        const list = ch.choices.map((c, i) => ({ idx: i + 1, tex: c }));
        let bestIdx = 1, bestV = -1, bestTex = '';
        for (let i = 0; i < 5; i++) {
          const found = pool.find(p => p.tex === ch.choices[i]);
          if (found.v > bestV) { bestV = found.v; bestIdx = i + 1; bestTex = found.tex; }
        }
        return {
          question: '다음 중 수직선 위에서 원점으로부터 가장 멀리 떨어져 있는 수를 고르세요.',
          choices: ch.choices,
          answer: bestIdx,
          solution: `원점으로부터 가장 멀리 떨어져 있는 수는 절댓값이 가장 큰 수이므로 ${bestTex}이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1intn048',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const n = R.int(2, 15);
        const ans = 2 * n - 1;
        return {
          question: `절댓값이 $${n}$보다 작은 정수는 모두 몇 개인지 구하세요.`,
          answer: ans,
          solution: `절댓값이 $${n}$보다 작은 정수는 $-(${n - 1})$부터 $${n - 1}$까지의 정수이므로 모두 $${ans}$개이다.`
        };
      } else if (mode === 1) {
        const n = R.int(1, 15);
        const isWord = R.int(0, 1) === 1;
        const ans = 2 * n + 1;
        const q = isWord
          ? `절댓값이 $${n}$ 이하인 정수는 모두 몇 개인지 구하세요.`
          : `$\\left|x\\right| \\le ${n}$을 만족시키는 정수 $x$의 개수를 구하세요.`;
        return {
          question: q,
          answer: ans,
          solution: `절댓값이 $${n}$ 이하인 정수는 $-${n}$부터 $${n}$까지의 정수이므로 모두 $${ans}$개이다.`
        };
      } else {
        const d = R.int(2, 6);
        const k = R.int(1, 10);
        const rem = R.int(1, d - 1);
        const num = k * d + rem;
        const f = H.frac(num, d);
        const isLe = R.int(0, 1) === 1;
        const cond = isLe ? '이하인' : '미만인';
        const ans = 2 * k + 1;
        return {
          question: `절댓값이 $${f}$ ${cond} 정수는 모두 몇 개인지 구하세요.`,
          answer: ans,
          solution: `$${f}=${k}+\\frac{${rem}}{${d}}$이므로 절댓값이 $${f}$ ${cond} 정수는 $-${k}$부터 $${k}$까지의 정수이다. 따라서 모두 $${ans}$개이다.`
        };
      }
    }
  });

  return {
    unit: 'm1_int',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m1intn039", "c1m1intn040", "c1m1intn041", "c1m1intn042", "c1m1intn043", "c1m1intn044", "c1m1intn045", "c2m1intn046", "c1m1intn047", "c1m1intn048"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
    id: 'c1m1intn049',
    gen(R) {
      const m = R.int(0, 2);
      const mk = () => {
        const t = R.int(0, 3);
        if (t === 0) { const v = R.int(-15, 15); return { v, s: (v > 0 && R.int(0, 1) ? '+' : '') + v }; }
        if (t === 1) { const n = R.nz(-35, 35) * 2 + 1; return { v: n / 10, s: (n > 0 && R.int(0, 1) ? '+' : '') + (n / 10).toFixed(1) }; }
        if (t === 2) { const d = R.pick([2, 3, 4, 5, 6, 8, 10]), n = R.nz(-20, 20); if (n % d === 0) return { v: n / d + 0.5, s: H.frac(2 * (n / d) + 1, 2) }; return { v: n / d, s: (n > 0 && R.int(0, 1) ? '+' : '') + H.frac(n, d) }; }
        const n = R.int(-12, -1); return { v: -n, s: `\\left|${n}\\right|` };
      };
      const pool = (k) => {
        const L = [], seen = new Set();
        while (L.length < k) { const x = mk(), key = x.v.toFixed(6); if (!seen.has(key)) { seen.add(key); L.push(x); } }
        return L;
      };
      if (m === 0) {
        const L = pool(5), askMax = R.int(0, 1) === 1;
        const sorted = L.slice().sort((a, b) => a.v - b.v);
        const ans = askMax ? sorted[4] : sorted[0];
        const ch = H.choices(R, `$${ans.s}$`, L.filter(x => x !== ans).map(x => `$${x.s}$`));
        return {
          question: `다음 수 중에서 가장 ${askMax ? '큰' : '작은'} 수를 고르세요.\n$${L.map(x => x.s).join(',\\quad ')}$`,
          choices: ch.choices, answer: ch.answer,
          solution: `주어진 수를 작은 수부터 차례로 나열하면 $${sorted.map(x => x.s).join(' < ')}$이므로 가장 ${askMax ? '큰' : '작은'} 수는 $${ans.s}$이다.`
        };
      }
      if (m === 1) {
        const L = pool(5), asc = R.int(0, 1) === 1, k = R.int(2, 4);
        const ord = ['', '첫', '두', '세', '네', '다섯'][k];
        const sorted = L.slice().sort((a, b) => asc ? a.v - b.v : b.v - a.v);
        const ans = sorted[k - 1];
        const ch = H.choices(R, `$${ans.s}$`, L.filter(x => x !== ans).map(x => `$${x.s}$`));
        return {
          question: `다음 수를 ${asc ? '작은' : '큰'} 수부터 차례로 나열할 때, ${ord} 번째에 오는 수를 고르세요.\n$${L.map(x => x.s).join(',\\quad ')}$`,
          choices: ch.choices, answer: ch.answer,
          solution: `${asc ? '작은' : '큰'} 수부터 차례로 나열하면 $${sorted.map(x => x.s).join(', ')}$이므로 ${ord} 번째에 오는 수는 $${ans.s}$이다.`
        };
      }
      const P = pool(10);
      const pairs = [];
      for (let i = 0; i < 5; i++) pairs.push([P[2 * i], P[2 * i + 1]]);
      const cands = [];
      for (let i = 0; i < 5; i++) {
        const [a, b] = pairs[i], gt = a.v > b.v;
        const right = `$${a.s} ${gt ? '>' : '<'} ${b.s}$`;
        const wrong = `$${a.s} ${gt ? '<' : '>'} ${b.s}$`;
        cands.push({ right, wrong });
      }
      const ch = H.choices(R, cands[0].right, cands.slice(1).map(x => x.wrong));
      return {
        question: `다음 중 대소 관계가 옳은 것을 고르세요.`,
        choices: ch.choices, answer: ch.answer,
        solution: `두 수의 크기를 비교하면 ${cands[0].right}이다.`
      };
    }
  });

  T.push({
    id: 'c1m1intn050',
    gen(R) {
      const m = R.int(0, 2);
      const num = (lo, hi) => {
        const t = R.int(0, 2);
        if (t === 0) { const v = R.int(lo, hi); return { v, s: String(v) }; }
        if (t === 1) { const n = R.int(lo * 2, hi * 2) * 5 + R.pick([1, 3, -1, -3]); return { v: n / 10, s: (n / 10).toFixed(1) }; }
        const d = R.pick([2, 3, 4, 5, 7]), n = R.int(lo * d, hi * d) * 2 + 1;
        return { v: n / (2 * d), s: H.frac(n, 2 * d) };
      };
      if (m === 0) {
        const a = num(-12, 12);
        const idx = R.int(0, 5);
        const forms = [
          [`${H.m('x', '은는')} $${a.s}$ 이상이다.`, `x \\ge ${a.s}`],
          [`${H.m('x', '은는')} $${a.s}$ 이하이다.`, `x \\le ${a.s}`],
          [`${H.m('x', '은는')} $${a.s}$ 초과이다.`, `x > ${a.s}`],
          [`${H.m('x', '은는')} $${a.s}$ 미만이다.`, `x < ${a.s}`],
          [`${H.m('x', '은는')} $${a.s}$보다 작다.`, `x < ${a.s}`],
          [`${H.m('x', '은는')} $${a.s}$보다 작지 않다.`, `x \\ge ${a.s}`]
        ];
        const [stmt, cor] = forms[idx];
        const wr = [`x > ${a.s}`, `x < ${a.s}`, `x \\ge ${a.s}`, `x \\le ${a.s}`, `x > ${-a.v}`, `x < ${-a.v}`].map(s => `$${s}$`);
        const ch = H.choices(R, `$${cor}$`, wr);
        return {
          question: `다음 문장을 부등호를 사용하여 나타낸 것을 고르세요.\n${stmt}`,
          choices: ch.choices, answer: ch.answer,
          solution: `주어진 문장을 부등호로 나타내면 $${cor}$이다.`
        };
      }
      const a = num(-10, -1), b = num(1, 10);
      const lType = R.int(0, 3), rType = R.int(0, 3);
      const lText = [`$${a.s}$ 이상`, `$${a.s}$ 초과`, `$${a.s}$보다 크고`, `$${a.s}$보다 작지 않고`][lType];
      const lOp = ['\\ge', '>', '>', '\\ge'][lType];
      const rText = [`$${b.s}$ 이하이다.`, `$${b.s}$ 미만이다.`, `$${b.s}$보다 작다.`, `$${b.s}$보다 크지 않다.`][rType];
      const rOp = ['\\le', '<', '<', '\\le'][rType];
      const joiner = lType < 2 ? ' ' : ' ';
      const stmt = `${H.m('x', '은는')} ${lText}${joiner}${rText}`;
      const lRel = lOp === '>' ? '<' : '\\le';
      const rRel = rOp;
      const cor = `${a.s} ${lRel} x ${rRel} ${b.s}`;
      const wr = [
        `${a.s} < x < ${b.s}`,
        `${a.s} \\le x < ${b.s}`,
        `${a.s} < x \\le ${b.s}`,
        `${a.s} \\le x \\le ${b.s}`,
        `${a.s} > x > ${b.s}`,
        `${b.s} < x < ${a.s}`
      ].map(s => `$${s}$`);
      const ch = H.choices(R, `$${cor}$`, wr);
      return {
        question: `다음 문장을 부등호를 사용하여 나타낸 것을 고르세요.\n${stmt}`,
        choices: ch.choices, answer: ch.answer,
        solution: `${H.m('x', '은는')} ${lText} ${rText.replace('이다.', '이므로')} $${cor}$이다.`
      };
    }
  });

  T.push({
    id: 'c2m1intn051',
    gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const a = R.int(-8, 2), b = R.int(a + 2, a + 9);
        const lEq = R.int(0, 1) === 1, rEq = R.int(0, 1) === 1;
        const lo = lEq ? a : a + 1, hi = rEq ? b : b - 1;
        const cnt = hi - lo + 1;
        const ineq = `${a} ${lEq ? '\\le' : '<'} x ${rEq ? '\\le' : '<'} ${b}`;
        const list = []; for (let i = lo; i <= hi; i++) list.push(i);
        return {
          question: `${H.m('x', '은는')} $${ineq}$인 정수일 때, $x$의 값의 개수를 구하세요.`,
          answer: cnt,
          solution: `$${ineq}$${H.josa(ineq, '을를')} 만족시키는 정수 ${H.m('x', '은는')} $${list.join(', ')}$의 $${cnt}$개이다.`
        };
      }
      if (m === 1) {
        const a = R.int(-6, 1), d = R.pick([2, 3, 4, 5]), q = R.int(2, 7);
        const num = q * d + R.int(1, d - 1);
        const lType = R.int(0, 2), rType = R.int(0, 2);
        const lEq = lType !== 0;
        const lStr = [`$${a}$보다 크고`, `$${a}$보다 크거나 같고`, `$${a}$보다 작지 않고`][lType];
        const rStr = [`$${H.frac(num, d)}$ 이하인`, `$${H.frac(num, d)}$보다 크지 않은`, `$${H.frac(num, d)}$보다 작은`][rType];
        const lo = lEq ? a : a + 1, hi = q;
        const cnt = hi - lo + 1;
        const list = []; for (let i = lo; i <= hi; i++) list.push(i);
        return {
          question: `다음 조건을 만족시키는 정수의 개수를 구하세요.\n${lStr} ${rStr} 정수`,
          answer: cnt,
          solution: `주어진 조건을 부등호로 나타내면 $${a} ${lEq ? '\\le' : '<'} x \\le ${H.frac(num, d)}$이므로 이를 만족시키는 정수는 $${list.join(', ')}$의 $${cnt}$개이다.`
        };
      }
      const a = R.int(-6, -1), b = R.int(2, 7);
      const lEq = R.int(0, 1) === 1, rEq = R.int(0, 1) === 1;
      const askSum = R.int(0, 1) === 1;
      const lo = lEq ? a : a + 1, hi = rEq ? b : b - 1;
      const list = []; let sum = 0;
      for (let i = lo; i <= hi; i++) { list.push(i); sum += i; }
      const lStr = lEq ? `$${a}$ 이상이고` : `$${a}$보다 크고`;
      const rStr = rEq ? `$${b}$ 이하인` : `$${b}$보다 작은`;
      const ans = askSum ? sum : hi;
      return {
        question: `다음 조건을 만족시키는 ${askSum ? '정수를 모두 더한 값을' : '가장 큰 정수를'} 구하세요.\n${lStr} ${rStr} 정수`,
        answer: ans,
        solution: `조건을 만족시키는 정수는 $${list.join(', ')}$이므로 ${askSum ? `모두 더한 값은 $${ans}$` : `가장 큰 정수는 $${ans}$`}이다.`
      };
    }
  });

  return { unit: 'm1_int', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m1intn049", "c2m1intn051"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
    id: 'c1m1int01', gen(R) {
      const f = R.int(0, 2);
      const isBig = R.int(0, 1) === 0;
      const word = isBig ? '큰' : '작은';
      const s = isBig ? '+' : '-';
      const ws = isBig ? '-' : '+';
      if (f === 0) {
        const n = R.int(1, 50);
        const ans = s + n;
        const ch = H.choices(R, `$${ans}$`, [`$${ws}${n}$`, `$${n + 1}$`, `$${s}${n + 10}$`, `$${ws}${n + 5}$`, `$0$`]);
        return {
          question: `$0$보다 $${n}$만큼 ${word} 수를 부호 $+$ 또는 $-$를 사용하여 나타낸 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `$0$보다 $${n}$만큼 ${word} 수는 $${ans}$이다.`
        };
      } else if (f === 1) {
        const a = R.int(1, 25), b = R.int(1, 9);
        const v = `${a}.${b}`;
        const ans = s + v;
        const ch = H.choices(R, `$${ans}$`, [`$${ws}${v}$`, `$${s}${a + 1}.${b}$`, `$${ws}${a + 1}.${b}$`, `$${s}${b}.${a}$`, `$0$`]);
        return {
          question: `$0$보다 $${v}$만큼 ${word} 수를 부호 $+$ 또는 $-$를 사용하여 나타낸 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `$0$보다 $${v}$만큼 ${word} 수는 $${ans}$이다.`
        };
      } else {
        const d = R.int(2, 15);
        let n = R.int(1, 20);
        while (H.gcd(n, d) !== 1) n++;
        const v = H.frac(n, d);
        const ans = s + v;
        const ch = H.choices(R, `$${ans}$`, [`$${ws}${v}$`, `$${s}${H.frac(d, n)}$`, `$${ws}${H.frac(d, n)}$`, `$${s}${H.frac(n + 1, d)}$`, `$0$`]);
        return {
          question: `$0$보다 $${v}$만큼 ${word} 수를 부호 $+$ 또는 $-$를 사용하여 나타낸 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `$0$보다 $${v}$만큼 ${word} 수는 $${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1int02', gen(R) {
      const cat = R.int(0, 4);
      const catNames = ['양의 정수(자연수)', '음의 정수', '정수', '양의 유리수', '정수가 아닌 유리수'];
      const pInts = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 15], 3).map(x => R.int(0, 1) ? `+${x}` : `${x}`);
      const pRed = R.sample([[6, 2], [8, 4], [9, 3], [10, 2], [12, 3], [14, 2], [15, 3], [16, 4]], 2).map(([n, d]) => R.int(0, 1) ? `+\\frac{${n}}{${d}}` : `\\frac{${n}}{${d}}`);
      const nInts = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 17], 3).map(x => `-${x}`);
      const nRed = R.sample([[4, 2], [6, 3], [8, 2], [10, 5], [12, 4], [15, 5]], 2).map(([n, d]) => `-\\frac{${n}}{${d}}`);
      const pDec = R.sample(['0.3', '+1.5', '2.7', '+3.4', '0.85', '+4.2'], 2);
      const pFrac = R.sample(['\\frac{1}{3}', '+\\frac{2}{5}', '\\frac{5}{8}', '+\\frac{7}{4}', '\\frac{4}{9}', '+\\frac{3}{7}'], 2);
      const nDec = R.sample(['-0.5', '-1.2', '-2.5', '-3.1', '-0.15', '-4.8'], 2);
      const nFrac = R.sample(['-\\frac{1}{2}', '-\\frac{3}{4}', '-\\frac{5}{6}', '-\\frac{7}{3}', '-\\frac{2}{9}', '-\\frac{4}{5}'], 2);

      const poolPInt = [...pInts, ...pRed];
      const poolNInt = [...nInts, ...nRed];
      const poolPNon = [...pDec, ...pFrac];
      const poolNNon = [...nDec, ...nFrac];

      let cPInt = R.int(1, 2), cNInt = R.int(1, 2), cZero = R.int(0, 1), cPNon = R.int(1, 2), cNNon = R.int(1, 2);
      const items = [
        ...R.sample(poolPInt, cPInt),
        ...R.sample(poolNInt, cNInt),
        ...(cZero ? ['0'] : []),
        ...R.sample(poolPNon, cPNon),
        ...R.sample(poolNNon, cNNon)
      ];
      const raw = R.shuffle(items);
      const valOf = (x) => { const f = x.match(/^([+-]?)\\frac\{(\d+)\}\{(\d+)\}$/); return f ? (f[1] === '-' ? -1 : 1) * f[2] / f[3] : Number(x); };
      const now = raw.slice(), swap = new Map();
      const taken = (v, i) => now.some((y, j) => j !== i && Math.abs(valOf(y) - v) < 1e-9);
      const kinds = [/^[+-]?\d+\.\d+$/, /^[+-]?[1-9]\d*$/, /^[+-]?\\frac\{\d+\}\{\d+\}$/];
      for (const re of kinds) now.forEach((x, i) => {
        if (!re.test(x) || !taken(valOf(x), i)) return;
        const pre = x[0] === '+' || x[0] === '-' ? x[0] : '', sg = x[0] === '-' ? -1 : 1, f = x.match(/\\frac\{(\d+)\}\{(\d+)\}$/);
        if (f && f[1] % f[2]) return;
        let y = x;
        for (let k = 1; taken(valOf(y), i); k++) {
          if (f) y = pre + '\\frac{' + (+f[1] + k * f[2]) + '}{' + f[2] + '}';
          else if (x.includes('.')) { const v = Math.abs(Number(x)) + k / 10; if (Math.round(v * 10) % 10 === 0) continue; y = pre + v.toFixed(1); }
          else y = pre + (Math.abs(sg * Number(x.replace(/^[+-]/, ''))) + k);
        }
        now[i] = y; swap.set(x, y);
      });
      const sh = raw.map((x) => swap.get(x) || x);
      let ans = 0;
      if (cat === 0) ans = cPInt;
      else if (cat === 1) ans = cNInt;
      else if (cat === 2) ans = cPInt + cNInt + cZero;
      else if (cat === 3) ans = cPInt + cPNon;
      else ans = cPNon + cNNon;

      const listTex = sh.map(x => `$${x}$`).join(', ');
      return {
        question: `다음 수 중에서 ${catNames[cat]}의 개수를 구하세요.\n${listTex}`,
        answer: ans,
        solution: `주어진 수 중에서 ${H.m(catNames[cat], '은는')} 모두 $${ans}$개이다.`
      };
    }
  });

  T.push({
    id: 'c1m1int03', gen(R) {
      const f = R.int(0, 2);
      const useBar = R.int(0, 1) === 0;
      const isPos = R.int(0, 1) === 0;
      const s = isPos ? (R.int(0, 1) ? '+' : '') : '-';
      if (f === 0) {
        const n = R.int(1, 99);
        const expr = useBar ? `\\left|${s}${n}\\right|` : `${s}${n}`;
        const q = useBar ? `다음을 계산하세요.\n$${expr}$` : `$${expr}$의 절댓값을 구하세요.`;
        return {
          question: q, answer: n,
          solution: `$${s}${n}$의 절댓값은 $${n}$이다.`
        };
      } else if (f === 1) {
        const a = R.int(0, 25), b = R.int(1, 9);
        const v = Number(`${a}.${b}`);
        const expr = useBar ? `\\left|${s}${v}\\right|` : `${s}${v}`;
        const q = useBar ? `다음을 계산하세요.\n$${expr}$` : `$${expr}$의 절댓값을 구하세요.`;
        return {
          question: q, answer: v,
          solution: `$${s}${v}$의 절댓값은 $${v}$이다.`
        };
      } else {
        const d = R.int(2, 15);
        let n = R.int(1, 25);
        while (H.gcd(n, d) !== 1) n++;
        const v = H.frac(n, d);
        const expr = useBar ? `\\left|${s}${v}\\right|` : `${s}${v}`;
        const q = useBar ? `다음의 값을 고르세요.\n$${expr}$` : `$${expr}$의 절댓값을 고르세요.`;
        const ch = H.choices(R, `$${v}$`, [`$-${v}$`, `$${H.frac(d, n)}$`, `$-${H.frac(d, n)}$`, `$${H.frac(n + 1, d)}$`, `$0$`]);
        return {
          question: q, choices: ch.choices, answer: ch.answer,
          solution: `$${s}${v}$의 절댓값은 $${v}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1int04', gen(R) {
      const f = R.int(0, 2);
      const askSign = R.int(0, 2);
      if (f < 2 && askSign < 2) {
        const isPos = askSign === 0;
        const v = f === 0 ? R.int(1, 60) : Number(`${R.int(1, 20)}.${R.int(1, 9)}`);
        const ans = isPos ? v : -v;
        return {
          question: `절댓값이 $${v}$인 수 중에서 ${isPos ? '양수' : '음수'}를 구하세요.`,
          answer: ans,
          solution: `절댓값이 $${v}$인 수는 $+${v}$, $-${v}$이므로 이 중 ${isPos ? '양수' : '음수'}는 $${ans}$이다.`
        };
      } else {
        let v;
        if (f === 0) v = String(R.int(2, 40));
        else if (f === 1) v = `${R.int(1, 15)}.${R.int(1, 9)}`;
        else {
          const d = R.int(2, 13);
          let n = R.int(1, 19);
          while (H.gcd(n, d) !== 1) n++;
          v = H.frac(n, d);
        }
        const corr = `$+${v}$, $-${v}$`;
        const w1 = `$+${v}$`, w2 = `$-${v}$`, w3 = `$0$, $+${v}$`, w4 = `$0$, $-${v}$`;
        const v2 = f === 0 ? String(Number(v) * 2) : (f === 1 ? `${Number(v.split('.')[0]) + 1}.${v.split('.')[1]}` : `\\frac{1}{${R.int(14, 20)}}`);
        const w5 = `$+${v2}$, $-${v2}$`;
        const ch = H.choices(R, corr, [w1, w2, w3, w4, w5]);
        return {
          question: `절댓값이 $${v}$인 수를 모두 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `절댓값이 $${v}$인 수는 $+${v}$, $-${v}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1int05', gen(R) {
      const f = R.int(0, 2);
      const askPos = R.int(0, 1) === 0;
      const word = askPos ? '양수' : '음수';
      if (f === 0) {
        const k = R.int(1, 35);
        const dist = 2 * k;
        const ans = askPos ? k : -k;
        return {
          question: `절댓값이 같고 부호가 반대인 두 수를 수직선 위에 나타내면 두 점 사이의 거리가 $${dist}$일 때, 두 수 중 ${word}를 구하세요.`,
          answer: ans,
          solution: `두 점 사이의 거리가 $${dist}$이므로 원점으로부터의 거리는 $${k}$이다. 따라서 두 수 $+${k}$, $-${k}$ 중 ${word}는 $${ans}$이다.`
        };
      } else if (f === 1) {
        const k = R.int(1, 25) + 0.5;
        const dist = Math.round(k * 2);
        const ans = askPos ? k : -k;
        return {
          question: `절댓값이 같고 부호가 반대인 두 수를 수직선 위에 나타내면 두 점 사이의 거리가 $${dist}$일 때, 두 수 중 ${word}를 구하세요.`,
          answer: ans,
          solution: `두 점 사이의 거리가 $${dist}$이므로 원점으로부터의 거리는 $${k}$이다. 따라서 두 수 중 ${word}는 $${ans}$이다.`
        };
      } else {
        const d = R.int(2, 9);
        let n = R.int(1, 17);
        while (H.gcd(n, d) !== 1 || n % 2 === 0) n++;
        const dist = H.frac(n, d);
        const half = H.frac(n, d * 2);
        const corr = `$+${half}$, $-${half}$`;
        const w1 = `$+${dist}$, $-${dist}$`;
        const w2 = `$+${H.frac(n * 2, d)}$, $-${H.frac(n * 2, d)}$`;
        const w3 = `$+${half}$`;
        const w4 = `$-${half}$`;
        const w5 = `$0$, $+${dist}$`;
        const ch = H.choices(R, corr, [w1, w2, w3, w4, w5]);
        return {
          question: `절댓값이 같고 부호가 반대인 두 수를 수직선 위에 나타내었을 때, 두 점 사이의 거리가 $${dist}$이다. 이 두 수를 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `두 점 사이의 거리가 $${dist}$이므로 각 수의 절댓값은 $${dist} \\div 2 = ${half}$이다. 따라서 두 수는 $+${half}$, $-${half}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1int06', gen(R) {
      const askMax = R.int(0, 1) === 0;
      const mags = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19], 5).map(x => x / 2);
      const items = mags.map((m, idx) => {
        const s = R.int(0, 1) ? '-' : (R.int(0, 1) ? '+' : '');
        if (Number.isInteger(m)) {
          if (idx === 0 && R.int(0, 1)) return { val: m, tex: `${s}\\frac{${m * 3}}{3}` };
          return { val: m, tex: `${s}${m}` };
        } else {
          if (idx % 2 === 0) return { val: m, tex: `${s}${m}` };
          const n = Math.round(m * 2);
          return { val: m, tex: `${s}\\frac{${n}}{2}` };
        }
      });
      let targetIdx = 0;
      for (let i = 1; i < 5; i++) {
        if (askMax ? items[i].val > items[targetIdx].val : items[i].val < items[targetIdx].val) targetIdx = i;
      }
      const corr = `$${items[targetIdx].tex}$`;
      const wrongs = items.filter((_, i) => i !== targetIdx).map(x => `$${x.tex}$`);
      const ch = H.choices(R, corr, wrongs);
      return {
        question: `다음 중 절댓값이 가장 ${askMax ? '큰' : '작은'} 수를 고르세요.`,
        choices: ch.choices, answer: ch.answer,
        solution: `각 수의 절댓값을 비교하면 절댓값이 가장 ${askMax ? '큰' : '작은'} 수는 $${items[targetIdx].tex}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m1int07', gen(R) {
      const f = R.int(0, 2);
      const isLe = R.int(0, 1) === 0;
      const word = isLe ? '이하인' : '미만인';
      const word2 = R.int(0, 1) === 0 ? word : (isLe ? '크지 않은' : '작은');
      let boundTex, maxInt;
      if (f === 0) {
        const k = R.int(1, 15);
        boundTex = `${k}`;
        maxInt = isLe ? k : k - 1;
      } else if (f === 1) {
        const k = R.int(1, 12);
        const dec = R.int(1, 9);
        boundTex = `${k}.${dec}`;
        maxInt = k;
      } else {
        const d = R.int(2, 7);
        const k = R.int(1, 10);
        const rem = R.int(1, d - 1);
        boundTex = `\\frac{${k * d + rem}}{${d}}`;
        maxInt = k;
      }
      const ans = 2 * maxInt + 1;
      const j = H.josa(boundTex, '보다');
      const condText = (word2 === '이하인' || word2 === '미만인') ? `$${boundTex}$ ${word2}` : `$${boundTex}$보다 ${word2}`;
      return {
        question: `절댓값이 ${condText} 정수의 개수를 구하세요.`,
        answer: ans,
        solution: `절댓값이 ${condText} 정수는 $-${maxInt}$부터 $${maxInt}$까지이므로 모두 $${ans}$개이다.`
      };
    }
  });

  T.push({
    id: 'c1m1int08', gen(R) {
      const mode = R.int(0, 2);
      const raw = R.sample([-15, -13, -11, -9, -7, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 7, 9, 11, 13, 15], 5);
      const items = raw.map((v, idx) => {
        if (v === 0) return { val: 0, tex: '0' };
        const s = v > 0 ? (R.int(0, 1) ? '+' : '') : '-';
        const av = Math.abs(v);
        if (idx === 0) return { val: v / 2, tex: `${s}\\frac{${av}}{2}` };
        if (idx === 1) return { val: v / 2, tex: `${s}${av / 2}` };
        if (idx === 2 && av % 4 !== 0) return { val: v / 4, tex: `${s}\\frac{${av}}{4}` };
        return { val: v, tex: `${s}${av}` };
      });
      const sorted = items.slice().sort((a, b) => a.val - b.val);
      let target, qText;
      if (mode === 0) {
        target = sorted[0];
        qText = '다음 중 가장 작은 수를 고르세요.';
      } else if (mode === 1) {
        target = sorted[4];
        qText = '다음 중 가장 큰 수를 고르세요.';
      } else {
        const k = R.int(2, 4);
        const ord = ['', '첫', '두', '세', '네'][k];
        const asc = R.int(0, 1) === 0;
        target = asc ? sorted[k - 1] : sorted[5 - k];
        const listTex = items.map(x => `$${x.tex}$`).join(', ');
        const ch = H.choices(R, `$${target.tex}$`, items.filter(x => x !== target).map(x => `$${x.tex}$`));
        return {
          question: `다음 수를 ${asc ? '작은' : '큰'} 수부터 차례로 나열할 때, ${ord} 번째에 오는 수를 고르세요.\n${listTex}`,
          choices: ch.choices, answer: ch.answer,
          solution: `주어진 수를 ${asc ? '작은' : '큰'} 수부터 차례로 나열할 때, ${ord} 번째에 오는 수는 $${target.tex}$이다.`
        };
      }
      const ch = H.choices(R, `$${target.tex}$`, items.filter(x => x !== target).map(x => `$${x.tex}$`));
      return {
        question: qText,
        choices: ch.choices, answer: ch.answer,
        solution: `음수는 절댓값이 클수록 작고, 양수는 절댓값이 클수록 크므로 구하는 수는 $${target.tex}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m1int09', gen(R) {
      const f = R.int(0, 2);
      let aTex, bTex;
      if (f === 0) {
        const a = R.int(-15, 0), b = R.int(1, 15);
        aTex = `${a}`; bTex = `${b}`;
      } else if (f === 1) {
        const a = -R.int(1, 9) - 0.5, b = R.int(1, 9) + 0.2;
        aTex = `${a}`; bTex = `${b}`;
      } else {
        const d1 = R.int(2, 7), d2 = R.int(2, 7);
        aTex = `-\\frac{${R.int(1, 10)}}{${d1}}`;
        bTex = `\\frac{${R.int(1, 10)}}{${d2}}`;
      }
      const leftLe = R.int(0, 1) === 0;
      const rightLe = R.int(0, 1) === 0;
      const lWord = leftLe ? R.pick(['이상이고', '보다 크거나 같고', '보다 작지 않고']) : R.pick(['초과이고', '보다 크고']);
      const rWord = rightLe ? R.pick(['이하이다.', '보다 작거나 같다.', '보다 크지 않다.']) : R.pick(['미만이다.', '보다 작다.']);
      const lSpace = lWord.startsWith('보다') ? '' : ' ';
      const rSpace = rWord.startsWith('보다') ? '' : ' ';
      const stmt = `$x$는 $${aTex}$${lSpace}${lWord} $${bTex}$${rSpace}${rWord}`;

      const op1 = leftLe ? '\\le' : '<';
      const op2 = rightLe ? '\\le' : '<';
      const op1w = leftLe ? '<' : '\\le';
      const op2w = rightLe ? '<' : '\\le';

      const corr = `$${aTex} ${op1} x ${op2} ${bTex}$`;
      const w1 = `$${aTex} ${op1w} x ${op2} ${bTex}$`;
      const w2 = `$${aTex} ${op1} x ${op2w} ${bTex}$`;
      const w3 = `$${aTex} ${op1w} x ${op2w} ${bTex}$`;
      const w4 = `$${aTex} > x > ${bTex}$`;
      const ch = H.choices(R, corr, [w1, w2, w3, w4]);
      return {
        question: `다음을 부등호를 사용하여 바르게 나타낸 것을 고르세요.\n${stmt}`,
        choices: ch.choices, answer: ch.answer,
        solution: `주어진 문장을 부등호로 나타내면 ${corr}이다.`
      };
    }
  });

  T.push({
    id: 'c1m1int10', gen(R) {
      const f = R.int(0, 2);
      const leftLe = R.int(0, 1) === 0;
      const rightLe = R.int(0, 1) === 0;
      const op1 = leftLe ? '\\le' : '<';
      const op2 = rightLe ? '\\le' : '<';

      let aTex, bTex, minInt, maxInt;
      if (f === 0) {
        const a = R.int(-10, -1), b = R.int(1, 10);
        aTex = `${a}`; bTex = `${b}`;
        minInt = leftLe ? a : a + 1;
        maxInt = rightLe ? b : b - 1;
      } else if (f === 1) {
        const a = R.int(-9, -1), b = R.int(1, 9);
        const da = R.int(1, 9), db = R.int(1, 9);
        aTex = `${a}.${da}`;
        bTex = `${b}.${db}`;
        minInt = a;
        maxInt = b;
      } else {
        const d1 = R.int(2, 6), d2 = R.int(2, 6);
        const a = R.int(1, 8), b = R.int(1, 8);
        const r1 = R.int(1, d1 - 1), r2 = R.int(1, d2 - 1);
        aTex = `-\\frac{${a * d1 + r1}}{${d1}}`;
        bTex = `\\frac{${b * d2 + r2}}{${d2}}`;
        minInt = -a;
        maxInt = b;
      }
      const ans = maxInt - minInt + 1;
      return {
        question: `$${aTex} ${op1} x ${op2} ${bTex}$를 만족시키는 정수 $x$의 개수를 구하세요.`,
        answer: ans,
        solution: `범위를 만족시키는 정수 $x$는 $${minInt}$부터 $${maxInt}$까지이므로 모두 $${ans}$개이다.`
      };
    }
  });

  T.push({
    id: 'c2m1int01', gen(R) {
      const f = R.int(0, 2);
      const a = R.int(-12, -1);
      const b = R.int(1, 12);
      if (f === 0) {
        const k = R.int(1, 6);
        const ans = (a - k) + (b + k);
        return {
          question: `수직선에서 $${a}$의 왼쪽으로 $${k}$칸 떨어진 점을 $A$, $${b}$의 오른쪽으로 $${k}$칸 떨어진 점을 $B$라 할 때, 두 점 $A$, $B$에 대응하는 두 정수의 합을 구하세요.`,
          answer: ans,
          solution: `점 $A$에 대응하는 수는 $${a - k}$, 점 $B$에 대응하는 수는 $${b + k}$이므로 두 수의 합은 $${ans}$이다.`
        };
      } else if (f === 1) {
        const step = R.int(1, 4);
        const x1 = R.int(-10, 0);
        const x2 = x1 + step;
        const x3 = x1 + 2 * step;
        const x4 = x1 + 3 * step;
        return {
          question: `일정한 간격으로 눈금이 그려진 수직선 위에 왼쪽부터 차례대로 네 수 $${x1}$, $a$, $${x3}$, $${x4}$가 대응할 때, $a$의 값을 구하세요.`,
          answer: x2,
          solution: `이웃한 눈금 사이의 간격이 $${step}$이므로 $a = ${x2}$이다.`
        };
      } else {
        const x = R.int(-8, 8);
        const ans = (x - 1) + (x + 1);
        return {
          question: `수직선 위에서 정수 ${H.m(x, '을를')} 나타내는 점과 이웃한 양옆의 두 눈금에 대응하는 두 정수의 합을 구하세요.`,
          answer: ans,
          solution: `$${x}$의 양옆에 대응하는 두 정수는 $${x - 1}$, $${x + 1}$이므로 합은 $${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c2m1int02', gen(R) {
      const f = R.int(0, 2);
      if (f === 0) {
        const n = R.int(2, 80);
        return {
          question: `$-${n}$의 절댓값을 구하세요.`,
          answer: n,
          solution: `$-${n}$의 절댓값은 $${n}$이다.`
        };
      } else if (f === 1) {
        const n = R.int(2, 80);
        const s = R.int(0, 1) ? '+' : '-';
        return {
          question: `다음을 계산하세요.\n$\\left|${s}${n}\\right|$`,
          answer: n,
          solution: `$\\left|${s}${n}\\right| = ${n}$이다.`
        };
      } else {
        const a = R.int(1, 30), b = R.int(1, 9);
        const v = Number(`${a}.${b}`);
        const s = R.int(0, 1) ? '-' : '+';
        return {
          question: `$${s}${v}$의 절댓값을 구하세요.`,
          answer: v,
          solution: `$${s}${v}$의 절댓값은 $${v}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c2m1int03', gen(R) {
      const f = R.int(0, 2);
      if (f === 0) {
        const n = R.int(1, 50);
        return {
          question: `절댓값이 $${n}$인 수 중 양수를 구하세요.`,
          answer: n,
          solution: `절댓값이 $${n}$인 수는 $+${n}$, $-${n}$이므로 이 중 양수는 $${n}$이다.`
        };
      } else if (f === 1) {
        const a = R.int(1, 25), b = R.int(1, 9);
        const v = Number(`${a}.${b}`);
        return {
          question: `절댓값이 $${v}$인 수 중에서 양수를 구하세요.`,
          answer: v,
          solution: `절댓값이 $${v}$인 수 중에서 양수는 $${v}$이다.`
        };
      } else {
        const d = R.int(3, 19);
        let n = R.int(1, 15);
        while (H.gcd(n, d) !== 1) n++;
        const v = H.frac(n, d);
        const corr = `$+${v}$, $-${v}$`;
        const ch = H.choices(R, corr, [`$+${v}$`, `$-${v}$`, `$+${H.frac(d, n)}$, $-${H.frac(d, n)}$`, `$0$, $+${v}$`]);
        return {
          question: `절댓값이 $${v}$인 수를 모두 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `절댓값이 $${v}$인 수는 $+${v}$, $-${v}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c2m1int04', gen(R) {
      const f = R.int(0, 2);
      let pairs;
      if (f === 0) {
        const a = R.int(1, 25), b = R.int(1, 25);
        pairs = [
          { l: '0', r: `+${a}`, gt: false },
          { l: `+${a}`, r: '0', gt: true },
          { l: `-${a}`, r: '0', gt: false },
          { l: `+${a}`, r: `-${b}`, gt: true },
          { l: `-${a}`, r: `+${b}`, gt: false }
        ];
      } else if (f === 1) {
        const a = R.int(1, 15), b = a + R.int(1, 10);
        pairs = [
          { l: `-${a}`, r: `-${b}`, gt: true },
          { l: `-${b}`, r: `-${a}`, gt: false },
          { l: `+${b}`, r: `+${a}`, gt: true },
          { l: `-${a}.5`, r: `-${b}.5`, gt: true },
          { l: `+${a}.2`, r: `-${b}.2`, gt: true }
        ];
      } else {
        const d = R.int(3, 13);
        const n1 = R.int(1, 10), n2 = n1 + R.int(1, 7);
        pairs = [
          { l: `-\\frac{${n1}}{${d}}`, r: `-\\frac{${n2}}{${d}}`, gt: true },
          { l: `-\\frac{${n2}}{${d}}`, r: `-\\frac{${n1}}{${d}}`, gt: false },
          { l: `+\\frac{${n2}}{${d}}`, r: `+\\frac{${n1}}{${d}}`, gt: true },
          { l: `-\\frac{${n1}}{${d}}`, r: `+\\frac{${n1}}{${d}}`, gt: false },
          { l: '0', r: `-\\frac{${n1}}{${d}}`, gt: true }
        ];
      }
      const sh = R.shuffle(pairs);
      const corrIdx = sh.findIndex(p => p.gt);
      const corr = `$${sh[corrIdx].l} > ${sh[corrIdx].r}$`;
      const wrongs = sh.filter((_, i) => i !== corrIdx).map(p => {
        if (p.gt) return `$${p.l} < ${p.r}$`;
        return `$${p.l} > ${p.r}$`;
      });
      while (wrongs.length < 4) {
        wrongs.push(`$-${R.int(30, 50)} > 0$`);
      }
      const ch = H.choices(R, corr, wrongs);
      return {
        question: `다음 중 부등호의 방향이 옳은 것을 고르세요.`,
        choices: ch.choices, answer: ch.answer,
        solution: `양수는 $0$보다 크고 음수는 $0$보다 작으며, 두 음수에서는 절댓값이 작은 수가 크므로 옳은 것은 ${corr}이다.`
      };
    }
  });

  return {
    unit: 'm1_int',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m1int01", "c1m1int02", "c1m1int03", "c1m1int04", "c1m1int05", "c1m1int06", "c1m1int07", "c1m1int09", "c1m1int10", "c2m1int01", "c2m1int02", "c2m1int03", "c2m1int04"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  const SCENES = [
    ['score', '점', '득점', '실점', 10, 90, 5],
    ['money', '원', '수입', '지출', 1000, 9000, 500],
    ['temp', '°C', '상승', '하강', 2, 25, 1],
    ['elev', 'm', '해발', '해저', 50, 800, 50],
    ['weight', 'kg', '증가', '감소', 1, 15, 1],
    ['time', '분', '후', '전', 5, 55, 5],
    ['step', '칸', '앞으로 이동', '뒤로 이동', 2, 20, 1],
    ['bank', '만 원', '입금', '출금', 2, 30, 2],
    ['floor', '층', '올라감', '내려감', 2, 18, 1],
    ['goal', '점', '얻음', '잃음', 5, 50, 5]
  ];


  T.push({
    id: 'h4int01',
    gen(R) {
      const sc = R.pick(SCENES);
      const [sceneName, unit, posW, negW, minV, maxV, step] = sc;
      const v1 = R.int(Math.floor(minV / step), Math.floor(maxV / step)) * step;
      let v2 = R.int(Math.floor(minV / step), Math.floor(maxV / step)) * step;
      if (v1 === v2) v2 += step;
      const mode = R.int(0, 1);

      if (mode === 0) {
        return {
          scene: sceneName,
          question: `$${v1}$${unit} ${posW}${H.josa(posW, '을를')} $+${v1}$${unit}${H.josa(unit, '으로')} 나타낼 때, $${v2}$${unit} ${negW}${H.josa(negW, '을를')} 나타내는 수를 $a$라 하고, $+${v1}$${unit}${H.josa(unit, '이가')} 의미하는 양의 크기를 $b$라 할 때, $a+b$의 값을 구하세요.`,
          answer: -v2 + v1,
          solution: `$${v2}$${unit} ${negW}${H.josa(negW, '은는')} $-${v2}$로 나타내므로 $a=-${v2}$이고, $b=${v1}$이다. 따라서 $a+b=${-v2}+${v1}=${-v2 + v1}$이다.`
        };
      } else {
        const correct = `$+${v1}$, $-${v2}$`;
        const wrongs = [
          `$+${v1}$, $+${v2}$`,
          `$-${v1}$, $+${v2}$`,
          `$-${v1}$, $-${v2}$`,
          `$+${v2}$, $-${v1}$`,
          `$-${v2}$, $+${v1}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          scene: sceneName,
          question: `다음을 양의 부호 $+$ 또는 음의 부호 $-$를 사용하여 차례대로 바르게 나타낸 것을 고르세요. (단, 단위는 생략합니다.)\n$${v1}$${unit} ${posW}, $${v2}$${unit} ${negW}`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${posW}${H.josa(posW, '은는')} $+$ 부호, ${negW}${H.josa(negW, '은는')} $-$ 부호를 사용하여 나타내므로 차례대로 $+${v1}$, $-${v2}$이다.`
        };
      }
    }
  });

  return {
    unit: 'm1_int',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h4int01"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  ;


  ;


  ;


  ;


  T.push({
    id: 'intx04',
    gen(R) {
      const mode = R.int(0, 2);
      const pI = R.pick([2, 3, 5, 7, 9]);
      const nI = R.pick([-2, -4, -6, -8]);
      const rP = R.pick([[6, 2], [9, 3], [12, 4], [15, 3], [20, 5], [14, 7]]);
      const rN = R.pick([[8, 2], [10, 5], [12, 3], [16, 4], [18, 6], [21, 7]]);
      const fP = R.pick([[3, 4], [5, 6], [7, 4], [9, 5], [11, 3], [8, 5]]);
      const fN = R.pick([[4, 3], [7, 5], [9, 4], [11, 6], [13, 4], [5, 2]]);
      const dP = R.pick(['0.4', '+1.5', '2.7', '+3.8', '0.25']);
      const dN = R.pick(['-0.6', '-1.2', '-2.4', '-3.5', '-0.75']);

      if (mode === 0) {
        const correct = R.pick([`$\\frac{${fP[0]}}{${fP[1]}}$`, `$-\\frac{${fN[0]}}{${fN[1]}}$`, `$${dP}$`, `$${dN}$`]);
        const wrongs = [
          `$${pI}$`,
          `$${nI}$`,
          `$0$`,
          `$\\frac{${rP[0]}}{${rP[1]}}$`,
          `$-\\frac{${rN[0]}}{${rN[1]}}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 중 정수가 아닌 유리수를 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\frac{${rP[0]}}{${rP[1]}}=${rP[0] / rP[1]}$, $-\\frac{${rN[0]}}{${rN[1]}}=-${rN[0] / rN[1]}$이므로 정수이다. 따라서 정수가 아닌 유리수는 ${correct}이다.`
        };
      } else if (mode === 1) {
        const correct = `$\\frac{${rP[0]}}{${rP[1]}}$`;
        const wrongs = [
          `$0$`,
          `$${nI}$`,
          `$-\\frac{${rN[0]}}{${rN[1]}}$`,
          `$\\frac{${fP[0]}}{${fP[1]}}$`,
          `$${dP}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 중 양의 정수(자연수)인 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\frac{${rP[0]}}{${rP[1]}}=${rP[0] / rP[1]}$이므로 양의 정수(자연수)이다.`
        };
      } else {
        const correct = `$-\\frac{${rN[0]}}{${rN[1]}}$`;
        const wrongs = [
          `$0$`,
          `$${pI}$`,
          `$\\frac{${rP[0]}}{${rP[1]}}$`,
          `$-\\frac{${fN[0]}}{${fN[1]}}$`,
          `$${dN}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 중 음의 정수인 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$-\\frac{${rN[0]}}{${rN[1]}}=-${rN[0] / rN[1]}$이므로 음의 정수이다.`
        };
      }
    }
  });


  T.push({
    id: 'intx05',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const half = R.int(2, 18);
        const dist = 2 * half;
        const askPos = R.int(0, 1);
        return {
          question: `절댓값이 같고 부호가 반대인 두 수를 수직선 위에 나타내었을 때, 두 점 사이의 거리가 $${dist}$입니다. 이 두 수 중에서 ${askPos ? '양수' : '음수'}를 구하세요.`,
          answer: askPos ? half : -half,
          solution: `절댓값이 같고 부호가 반대인 두 점은 원점으로부터 같은 거리에 있으므로 원점과의 거리는 $${dist}\\div 2=${half}$이다. 따라서 구하는 ${askPos ? '양수' : '음수'}는 $${askPos ? half : -half}$이다.`
        };
      } else if (mode === 1) {
        const d = R.pick([2, 3, 4, 5, 6]);
        const n = R.int(3, 25);
        if (H.gcd(n, d) !== 1) return this.gen(R);
        const distTex = H.frac(2 * n, d);
        const halfTex = H.frac(n, d);
        return {
          question: `절댓값이 같고 부호가 반대인 두 수 $a$, $b$ ($a>b$)를 수직선 위에 나타내면 두 점 사이의 거리가 $${distTex}$입니다. $a=${halfTex}$일 때, 유리수 $b$의 값으로 알맞은 것을 고르세요.`,
          ...H.choices(R, `$-${halfTex}$`, [
            `$${halfTex}$`,
            `$-${distTex}$`,
            `$${distTex}$`,
            `$-\\frac{${d}}{${n}}$`
          ]),
          solution: `원점으로부터의 거리가 $${distTex}\\div 2=${halfTex}$이고 $a>b$이므로 $b=-${halfTex}$이다.`
        };
      } else {
        const k = R.int(2, 15);
        const move = R.int(1, 8);
        return {
          question: `수직선 위에서 원점과의 거리가 $${k}$인 두 점 중 양수인 점에서 오른쪽으로 $${move}$만큼 이동한 점이 나타내는 수를 구하세요.`,
          answer: k + move,
          solution: `원점과의 거리가 $${k}$인 두 수는 $-${k}$, $${k}$이다. 이 중 양수인 $${k}$에서 오른쪽으로 $${move}$만큼 이동한 수는 $${k}+${move}=${k + move}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'intx06',
    gen(R) {
      const k = R.int(2, 9);
      const d = R.pick([2, 3, 4, 5]);
      const mult = k * d;
      const nonMult = k * d + 1;
      const TRUES = [
        `유리수는 양의 유리수, $0$, 음의 유리수로 이루어져 있다.`,
        `모든 자연수는 정수이다.`,
        `모든 정수는 유리수이다.`,
        `음의 정수는 음의 유리수이다.`,
        `$\\frac{${mult}}{${d}}$${H.josa(mult, '은는')} 양의 정수이다.`,
        `절댓값이 가장 작은 수는 $0$이다.`,
        `수직선 위에서 원점으로부터 멀리 떨어진 점일수록 그 점이 나타내는 수의 절댓값은 크다.`,
        `양수의 절댓값은 자기 자신과 같다.`,
        `$0$이 아닌 유리수는 분자, 분모가 자연수인 분수에 양의 부호 $+$ 또는 음의 부호 $-$를 붙여서 나타낼 수 있다.`,
        `절댓값은 항상 $0$ 또는 양수이다.`,
        `절댓값이 $${k}$인 수는 $+${k}$과 $-${k}$의 $2$개이다.`,
        `가장 작은 자연수는 $1$이다.`
      ];
      const FALSES = [
        `유리수는 양의 유리수와 음의 유리수로만 이루어져 있다.`,
        `$0$은 자연수이다.`,
        `$0$은 양의 정수이다.`,
        `$0$은 음의 정수이다.`,
        `$0$은 정수가 아닌 유리수이다.`,
        `모든 정수는 자연수이다.`,
        `모든 유리수는 정수이다.`,
        `$\\frac{${nonMult}}{${d}}$${H.josa(nonMult, '은는')} 양의 정수이다.`,
        `절댓값이 $${k}$인 수는 $${k}$뿐이다.`,
        `절댓값은 항상 양수이다.`,
        `원점으로부터 멀리 떨어져 있는 수일수록 절댓값이 작아진다.`,
        `음수의 절댓값은 음수이다.`
      ];

      const askTrue = R.int(0, 1);
      if (askTrue) {
        const correct = R.pick(TRUES);
        const wrongs = R.sample(FALSES, 4);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 설명 중 옳은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `옳은 설명은 '${correct}'이다.`
        };
      } else {
        const correct = R.pick(FALSES);
        const wrongs = R.sample(TRUES, 4);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 설명 중 옳지 않은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `'${correct}'는 옳지 않은 설명이다.`
        };
      }
    }
  });


  T.push({
    id: 'intx07',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const a = R.int(-9, -1);
        const step = R.int(1, 5);
        const b = a + 2 * step;
        return {
          question: `수직선 위에서 두 수 $${a}$${H.josa(a, '과와')} $${b}$을 나타내는 두 점으로부터 같은 거리에 있는 점이 나타내는 수를 구하세요.`,
          answer: a + step,
          solution: `두 점 사이의 거리는 $${b}-(${a})=${2 * step}$이므로 한가운데에 있는 수는 $${a}+${step}=${a + step}$이다.`
        };
      } else if (mode === 1) {
        const n = R.pick([3, 4, 5]);
        const start = R.int(-4, 2);
        const end = start + 1;
        const k = R.int(1, n - 1);
        const num = start * n + k;
        const ansTex = H.frac(num, n);
        const w1 = H.frac(start * n - k, n);
        const w2 = H.frac(start * n + (n - k), n);
        const w3 = H.frac((start + 1) * n + k, n);
        const w4 = H.frac(k, n);
        const w5 = H.frac(-k, n);
        const ch = H.choices(R, `$${ansTex}$`, [`$${w1}$`, `$${w2}$`, `$${w3}$`, `$${w4}$`, `$${w5}$`]);
        return {
          question: `수직선 위에서 $${start}$${H.josa(start, '과와')} $${end}$ 사이를 $${n}$등분 한 점 중에서 $${start}$에서 오른쪽으로 $${k}$번째에 있는 점이 나타내는 수를 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `한 눈금의 크기가 $\\frac{1}{${n}}$이므로 $${start}$에서 오른쪽으로 $${k}$칸 이동한 수는 $${ansTex}$이다.`
        };
      } else {
        const step = R.int(2, 6);
        const a = R.int(-12, -2);
        const k1 = R.int(2, 4);
        const k2 = R.int(1, 3);
        const b = a + k1 * step;
        const c = b + k2 * step;
        return {
          question: `눈금 사이의 간격이 일정한 수직선 위에서 왼쪽부터 차례로 세 점 $\\text{A}$, $\\text{B}$, $\\text{C}$가 있습니다. 점 $\\text{A}$와 점 $\\text{B}$ 사이는 $${k1}$칸, 점 $\\text{B}$와 점 $\\text{C}$ 사이는 $${k2}$칸 떨어져 있고, 두 점 $\\text{A}$, $\\text{B}$에 대응하는 수가 각각 $${a}$, $${b}$일 때, 점 $\\text{C}$에 대응하는 수를 구하세요.`,
          answer: c,
          solution: `한 칸의 크기는 $(${b}-(${a}))\\div ${k1}=${step}$이므로 점 $\\text{C}$에 대응하는 수는 $${b}+${k2}\\times ${step}=${c}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'intx08',
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const intNeg1 = R.int(-8, -5);
        const intNeg2 = R.int(-3, -1);
        const intPos1 = R.int(1, 3);
        const intPos2 = R.int(5, 8);
        const fracNeg = [-(4 * R.int(1, 2) + 1), 2];
        const fracPos = [4 * R.int(1, 2) - 1, 2];

        const items = [
          { v: intNeg1, t: `${intNeg1}`, isInt: true },
          { v: intNeg2, t: `${intNeg2}`, isInt: true },
          { v: 0, t: `0`, isInt: true },
          { v: intPos1, t: `+${intPos1}`, isInt: true },
          { v: intPos2, t: `${intPos2}`, isInt: true },
          { v: fracNeg[0] / fracNeg[1], t: H.frac(fracNeg[0], fracNeg[1]), isInt: false },
          { v: fracPos[0] / fracPos[1], t: H.frac(fracPos[0], fracPos[1]), isInt: false }
        ];
        const picked = R.sample(items, 5);
        const dir = R.int(0, 1);
        const sorted = picked.slice().sort((a, b) => (dir ? b.v - a.v : a.v - b.v));
        const intIndices = [];
        sorted.forEach((x, idx) => { if (x.isInt) intIndices.push(idx); });
        const idx = R.pick(intIndices);
        const ordWords = ['첫', '두', '세', '네', '다섯'];
        const listStr = picked.map(x => `$${x.t}$`).join(', ');
        return {
          question: `다음 수를 ${dir ? '큰' : '작은'} 수부터 차례로 나열할 때, ${ordWords[idx]} 번째에 오는 수를 구하세요.\n${listStr}`,
          answer: sorted[idx].v,
          solution: `주어진 수를 ${dir ? '큰' : '작은'} 수부터 나열하면 ${sorted.map(x => `$${x.t}$`).join(', ')}이므로 ${ordWords[idx]} 번째에 오는 수는 $${sorted[idx].v}$이다.`
        };
      } else {
        const d1 = R.pick([3, 4, 5, 7]);
        const d2 = d1 * 2;
        const n1 = R.int(1, d1 - 1);
        const n2 = 2 * n1 + 1;
        const a = R.int(2, 9);
        const b = R.int(1, 8);
        const correct = `$-\\frac{${n1}}{${d1}} > -\\frac{${n2}}{${d2}}$`;
        const wrongs = [
          `$0 > +${a}$`,
          `$-${a} > +\\frac{1}{${d1}}$`,
          `$+${b}.${R.int(1, 9)} < -${a + 2}$`,
          `$-\\frac{${n2}}{${d2}} > -\\frac{${n1}}{${d1}}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 중 두 수의 대소 관계가 옳은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `음수끼리는 절댓값이 작은 수가 더 크다. $\\left|-\\frac{${n1}}{${d1}}\\right|=\\frac{${2 * n1}}{${d2}} < \\left|-\\frac{${n2}}{${d2}}\\right|=\\frac{${n2}}{${d2}}$이므로 $-\\frac{${n1}}{${d1}} > -\\frac{${n2}}{${d2}}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'intx09',
    gen(R) {
      const a = R.int(-9, -1);
      const b = R.int(1, 9);
      const f = H.frac(-R.int(1, 7), R.pick([2, 3, 5]));
      const mode = R.int(0, 1);

      if (mode === 0) {
        const p1 = R.pick([
          ['이상이고', '\\le'],
          ['보다 크거나 같고', '\\le'],
          ['보다 작지 않고', '\\le'],
          ['초과이고', '<'],
          ['보다 크고', '<']
        ]);
        const p2 = R.pick([
          ['이하이다.', '\\le'],
          ['보다 작거나 같다.', '\\le'],
          ['보다 크지 않다.', '\\le'],
          ['미만이다.', '<'],
          ['보다 작다.', '<']
        ]);
        const correct = `$${a} ${p1[1]} x ${p2[1]} ${b}$`;
        const allOps = [
          `$${a} < x < ${b}$`,
          `$${a} \\le x < ${b}$`,
          `$${a} < x \\le ${b}$`,
          `$${a} \\le x \\le ${b}$`,
          `$${a} > x \\ge ${b}$`
        ];
        const wrongs = allOps.filter(x => x !== correct);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `‘$x$는 $${a}$ ${p1[0]} $${b}$ ${p2[0]}’를 부등호를 사용하여 바르게 나타낸 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `‘${p1[0]}’는 $${p1[1]}$, ‘${p2[0]}’는 $${p2[1]}$로 나타내므로 ${correct}이다.`
        };
      } else {
        const TRUES = [
          `$x$는 $${a}$보다 작지 않고 $${b}$ 미만이다. $\\rightarrow ${a} \\le x < ${b}$`,
          `$x$는 $${f}$ 이상이고 $${b}$보다 크지 않다. $\\rightarrow ${f} \\le x \\le ${b}$`,
          `$x$는 $${a}$ 초과 $${b}$ 이하이다. $\\rightarrow ${a} < x \\le ${b}$`,
          `$x$는 $${b}$보다 크거나 같다. $\\rightarrow x \\ge ${b}$`
        ];
        const FALSES = [
          `$x$는 $${a}$보다 작지 않다. $\\rightarrow x < ${a}$`,
          `$x$는 $${b}$보다 크지 않다. $\\rightarrow x < ${b}$`,
          `$x$는 $${a}$ 이상 $${b}$ 미만이다. $\\rightarrow ${a} < x \\le ${b}$`,
          `$x$는 $${f}$보다 크고 $${b}$보다 크지 않다. $\\rightarrow ${f} \\le x < ${b}$`,
          `$x$는 $${a}$보다 작거나 같다. $\\rightarrow x < ${a}$`
        ];
        const correct = R.pick(TRUES);
        const wrongs = R.sample(FALSES, 4);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 중 부등호를 사용하여 나타낸 것으로 옳은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `‘작지 않다’는 $\\ge$, ‘크지 않다’는 $\\le$와 같다. 따라서 옳은 것은 ‘${correct}’이다.`
        };
      }
    }
  });


  T.push({
    id: 'intx10',
    gen(R) {
      const mode = R.int(0, 1);
      const bigInt = R.pick([-9, -8, -7, 7, 8, 9]);
      const midInt1 = R.pick([-5, -4, 4, 5]);
      const midInt2 = R.pick([-3, -2, 2, 3]);
      const smallFrac = R.pick(['\\frac{1}{3}', '-\\frac{1}{4}', '\\frac{2}{5}', '-\\frac{1}{2}']);
      const midFrac = R.pick(['-\\frac{7}{2}', '\\frac{11}{3}', '-\\frac{13}{4}', '\\frac{9}{2}']);
      const hasZero = R.int(0, 1);

      if (mode === 0) {
        const list = R.shuffle([
          `${bigInt > 0 ? '+' + bigInt : bigInt}`,
          `${midInt1}`,
          `${midInt2}`,
          smallFrac,
          midFrac,
          ...(hasZero ? ['0'] : [])
        ]);
        const minNum = hasZero ? 0 : null;
        if (hasZero) {
          return {
            question: `다음 수 중에서 절댓값이 가장 큰 수를 $a$, 절댓값이 가장 작은 수를 $b$라 할 때, $a+b$의 값을 구하세요.\n${list.map(x => `$${x}$`).join(', ')}`,
            answer: bigInt,
            solution: `각 수의 절댓값을 비교하면 절댓값이 가장 큰 수는 $${bigInt > 0 ? '+' + bigInt : bigInt}$이므로 $a=${bigInt}$이고, 절댓값이 가장 작은 수는 $0$이므로 $b=0$이다. 따라서 $a+b=${bigInt}$이다.`
          };
        } else {
          const smallInt = R.pick([-1, 1]);
          const list2 = R.shuffle([
            `${bigInt > 0 ? '+' + bigInt : bigInt}`,
            `${midInt1}`,
            `${midInt2}`,
            `${smallInt}`,
            midFrac
          ]);
          return {
            question: `다음 수 중에서 절댓값이 가장 큰 수를 $a$, 절댓값이 가장 작은 수를 $b$라 할 때, $a+b$의 값을 구하세요.\n${list2.map(x => `$${x}$`).join(', ')}`,
            answer: bigInt + smallInt,
            solution: `절댓값이 가장 큰 수는 $${bigInt}$이므로 $a=${bigInt}$이고, 절댓값이 가장 작은 수는 $${smallInt}$이므로 $b=${smallInt}$이다. 따라서 $a+b=${bigInt + smallInt}$이다.`
          };
        }
      } else {
        const pool = [
          { t: `${bigInt}`, abs: Math.abs(bigInt), v: bigInt, isInt: true },
          { t: `${midInt1}`, abs: Math.abs(midInt1), v: midInt1, isInt: true },
          { t: `${midInt2}`, abs: Math.abs(midInt2), v: midInt2, isInt: true },
          { t: `0`, abs: 0, v: 0, isInt: true },
          { t: smallFrac, abs: 0.45, v: 0.45, isInt: false }
        ];
        const shuf = R.shuffle(pool);
        const dir = R.int(0, 1);
        const sorted = pool.slice().sort((a, b) => (dir ? a.abs - b.abs : b.abs - a.abs));
        const intPositions = [];
        sorted.forEach((x, idx) => { if (x.isInt) intPositions.push(idx); });
        const idx = R.pick(intPositions);
        const words = ['첫', '두', '세', '네', '다섯'];
        return {
          question: `다음 수를 절댓값이 ${dir ? '작은' : '큰'} 수부터 차례로 나열할 때, ${words[idx]} 번째에 오는 수를 구하세요.\n${shuf.map(x => `$${x.t}$`).join(', ')}`,
          answer: sorted[idx].v,
          solution: `절댓값이 ${dir ? '작은' : '큰'} 수부터 나열하면 ${sorted.map(x => `$${x.t}$`).join(', ')}이므로 ${words[idx]} 번째에 오는 수는 $${sorted[idx].v}$이다.`
        };
      }
    }
  });


  ;


  T.push({
    id: 'intx12',
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const a = R.int(2, 15);
        const b = R.int(2, 15);
        const bigA = R.int(0, 1);
        const bigB = 1 - bigA;
        const valA = bigA ? a : -a;
        const valB = bigB ? b : -b;
        return {
          question: `$0$보다 $${a}$만큼 ${bigA ? '큰' : '작은'} 수를 $A$, $0$보다 $${b}$만큼 ${bigB ? '큰' : '작은'} 수를 $B$라 할 때, $|A|+|B|$의 값을 구하세요.`,
          answer: a + b,
          solution: `$A=${valA}$, $B=${valB}$이므로 $|A|+|B|=${a}+${b}=${a + b}$이다.`
        };
      } else {
        const posPool = ['3', '+5', '\\frac{2}{7}', '+1.8', '\\frac{9}{4}', '+11', '0.35'];
        const negPool = ['-2', '-\\frac{3}{5}', '-1.4', '-8', '-\\frac{7}{2}', '-0.9', '-15'];
        const nP = R.int(2, 4);
        const nN = R.int(2, 4);
        const list = R.shuffle([
          ...R.sample(posPool, nP),
          ...R.sample(negPool, nN),
          '0'
        ]);
        return {
          question: `다음 수에 대하여 양수의 개수를 $a$, 음수의 개수를 $b$라 할 때, $2a-b$의 값을 구하세요.\n${list.map(x => `$${x}$`).join(', ')}`,
          answer: 2 * nP - nN,
          solution: `$0$은 양수도 아니고 음수도 아니므로 양수는 $${nP}$개($a=${nP}$), 음수는 $${nN}$개($b=${nN}$)이다. 따라서 $2a-b=${2 * nP - nN}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'intx13',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const a = R.int(3, 18);
        const b = R.int(2, 15);
        const s1 = R.int(0, 1) ? `+${a}` : `-${a}`;
        const s2 = R.int(0, 1) ? `+${b}` : `-${b}`;
        const op = R.int(0, 1);
        const big = Math.max(a, b);
        const small = Math.min(a, b);
        const t1 = R.int(0, 1) ? `+${big}` : `-${big}`;
        const t2 = R.int(0, 1) ? `+${small}` : `-${small}`;
        const ans = op ? big + small : big - small;
        return {
          question: `$|${t1}| ${op ? '+' : '-'} |${t2}|$의 값을 구하세요.`,
          answer: ans,
          solution: `$|${t1}|=${big}$, $|${t2}|=${small}$이므로 $|${t1}| ${op ? '+' : '-'} |${t2}|=${big}${op ? '+' : '-'}${small}=${ans}$이다.`
        };
      } else if (mode === 1) {
        const k1 = R.int(3, 16);
        const k2 = R.int(2, 14);
        return {
          question: `절댓값이 $${k1}$인 양수를 $a$, 절댓값이 $${k2}$인 음수를 $b$라 할 때, $|a|+|b|$의 값을 구하세요.`,
          answer: k1 + k2,
          solution: `$a=${k1}$, $b=-${k2}$이므로 $|a|+|b|=${k1}+${k2}=${k1 + k2}$이다.`
        };
      } else {
        const k = R.int(4, 20);
        return {
          question: `$|x|=${k}$일 때, $x$가 될 수 있는 두 수를 수직선 위에 나타내었을 때 두 점 사이의 거리를 구하세요.`,
          answer: 2 * k,
          solution: `절댓값이 $${k}$인 두 수는 $-${k}$와 $+${k}$이므로 수직선 위에서 두 점 사이의 거리는 $${k}+${k}=${2 * k}$이다.`
        };
      }
    }
  });


  ;

  return {
    unit: 'm1_int',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["intx05","intx06","intx07","intx08","intx09","intx10","intx12","intx13"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); R(g); }; })(REGISTER), H);


/*F1_LINKED*/;(function(R0,H){const keep=new Set(["f1_71_02_01_m1_f11a_u1_2_1_004", "f1_71_02_01_m1_f11a_u1_2_1_006", "f1_71_02_01_m1_f11a_u1_2_1_007", "f1_71_02_01_m1_f11a_u1_2_1_008", "f1_71_02_01_m1_f11a_u1_2_2_004", "f1_71_02_01_m1_f11a_u1_2_2_005", "f1_71_02_01_m1_f11a_u1_2_2_007", "f1_71_02_01_m1_f11a_u1_2_2_011", "f1_71_02_01_m1_f11a_u1_2_3_002", "f1_71_02_01_m1_f11a_u1_2_3_005", "f1_71_02_01_m1_f11a_u1_2_3_015", "f1_71_02_01_m1_f1b_u1_2_1_004", "f1_71_02_01_m1_f1b_u1_2_1_005", "f1_71_02_01_m1_f1b_u1_2_1_007", "f1_71_02_01_m1_f1b_u1_2_2_005", "f1_71_02_01_m1_f1b_u1_2_2_009", "f1_71_02_01_m1_f1b_u1_2_3_002", "f1_71_02_01_m1_f1b_u1_2_3_003", "f1_71_02_01_m1_f1b_u1_2_3_016", "f1_71_02_01_m1_f1c_u2_1_1_005", "f1_71_02_01_m1_f1c_u2_1_1_008", "f1_71_02_01_m1_f1c_u2_1_2_002", "f1_71_02_01_m1_f1c_u2_1_2_011", "f1_71_02_01_m1_f1d_u1_2_1_003", "f1_71_02_01_m1_f1d_u1_2_2_006", "f1_71_02_01_m1_f1e_u1_2_1_003", "f1_71_02_01_m1_f1e_u1_2_1_006", "f1_71_02_01_m1_f1e_u1_2_2_002", "f1_71_02_01_m1_f1e_u1_2_2_007", "f1_71_02_01_m1_f1e_u1_2_3_004", "f1_71_02_01_m1_f1f_u1_2_1_002", "f1_71_02_01_m1_f1f_u1_2_1_012", "f1_71_02_01_m1_f1f_u1_2_2_002", "f1_71_02_01_m1_f1f_u1_2_3_001", "f1_71_02_01_m1_f1f_u1_2_3_003", "f1_71_02_01_m1_f1f_u1_2_3_006", "f1_71_02_01_m1_f1f_u1_2_3_010", "f1_71_02_01_m1_f1g_u1_2_1_003", "f1_71_02_01_m1_f1g_u1_2_1_005", "f1_71_02_01_m1_f1g_u1_2_1_006", "f1_71_02_01_m1_f1g_u1_2_2_018", "f1_71_02_01_m1_f1g_u1_2_3_002", "f1_71_02_01_m1_f1g_u1_2_3_020", "f1_71_02_01_m1_f1h_u1_2_1_004", "f1_71_02_01_m1_f1h_u1_2_1_008", "f1_71_02_01_m1_f1h_u1_2_2_007", "f1_71_02_01_m1_f1h_u1_2_3_015", "f1_71_02_01_m1_f1i_u2_1_2_003", "f1_71_02_01_m1_f1i_u2_1_2_010", "f1_71_02_01_m1_f1i_u2_1_3_003", "f1_71_02_01_m1_f1j_u1_2_1_005", "f1_71_02_01_m1_f1j_u1_2_1_006", "f1_71_02_01_m1_f1j_u1_2_1_014", "f1_71_02_01_m1_f1j_u1_2_2_012", "f1_71_02_01_m1_f1j_u1_2_3_005", "f1_71_02_01_m1_f1j_u1_2_3_012", "f1_71_02_01_m1_f1j_u1_2_3_013"]);const R=g=>{g.types=g.types.filter(t=>keep.has(t.id));if(g.types.length)R0(g)};
(function(REGISTER,H){
(function(){
let __F1_R;
const __F1_RESETS=[];
const Math=Object.create(globalThis.Math);Object.defineProperty(Math,"random",{value:()=>__F1_R.next()});

function _ptNumVal(lbl) {
  if (lbl == null) return null;
  const m = String(lbl).match(/(\d+(?:\.\d+)?)/);
  return m ? parseFloat(m[1]) : null;
}
function _ptScale(v, base, lo, hi) {
  if (!v || !base) return 1;
  return Math.max(lo, Math.min(hi, Math.pow(v / base, 0.55)));
}

// Group 6 PT Start
const PT = (function() {
  const module = { exports: {} };
  const exports = module.exports;
  function require(p) {
    if (p && p.indexOf('figstyle') >= 0 && typeof FIGSTYLE !== 'undefined') return FIGSTYLE;
    if (p && p.indexOf('people') >= 0 && typeof PEOPLE !== 'undefined') return PEOPLE;
    return {};
  }
/**
 * figure_tools.js
 * 중학교 1학년 수학 평면도형 SVG 도형 생성 도구 (의존성 없음, Node.js CommonJS 지원)
 * 스타일 기본값: 흑백(#000000 / #FFFFFF), 선 굵기 2, 점 이름 이탤릭 serif,
 * 직각 표시 · 같은 각 표시 · 같은 길이 표시 · 평행 표시 지원
 */

'use strict';
// ===== FIGSTYLE_BEGIN (자동 삽입: 원본 common/figstyle.js, 여기서 고치지 말 것) =====
/**
 * common/figstyle.js — 그림 도구 책 공통 그림 규칙 (단일 원본, 2026-11-28)
 * 고칠 때는 이 파일만 고친다. common/inject.py 가 units/<단원>/figure_tools.js 의 FIGSTYLE 블록을 갈아 끼운다
 * (compose.py, build_book.py 가 자동 호출). figure_tools.js 안의 블록은 직접 고치지 않는다.
 * 사용법: common/figstyle_spec.md
 */
var FIGSTYLE = (function () {
// ---------- 1. 디자인 값 ----------
const FONT = "'Times New Roman', Georgia, 'Noto Serif KR', 'Malgun Gothic', serif";
const SIZE = { label: 13, side: 13, point: 16, min: 11, max: 19 };          // min/max 는 화면(width) 기준 px
const STROKE = { main: 2, mark: 1.5, dim: 0.9 };                            // 장면 도구(도형 좌표) 단위
const SCREEN_STROKE = [[0.55, 0.85, 0.75], [0.85, 1.2, 1.0], [1.2, 1.6, 1.35], [1.6, 2.75, 1.9]]; // 화면 px [이상, 미만, 맞출 값]
const DASH = { dim: '3,2.4', hidden: '4,3.3' };                             // 장면 도구 단위 (화면 4,3.2 / 5.5,4.5)
const SCREEN_DASH = { dim: [4, 3.2], hidden: [5.5, 4.5] };
const SCALE = { figure: 1.35, text: 0.8, stroke: 0.85 };
const SERIF_FONT = FONT;
const DEFAULT_STROKE = '#000000';
const MARK_STROKE_WIDTH = STROKE.mark;
const TEXT_K = SCALE.text;
const BW = { mode: 'bw', isColor: false, outline: '#000000', unknown: '#000000', given: '#000000', pointText: '#000000',
  rightAngle: '#000000', shade: '#D4D4D8', getGroupColor: () => '#000000', classifyLabel: () => '#000000' };
const createTheme = () => BW;
let __LABEL_BOXES = [];
__F1_RESETS.push(()=>{__LABEL_BOXES=[];});
let __HAS_DOT = false;

// ---------- 2. 그리기 함수 (기본 도구에서 옮김) ----------
function renderFraction(num, den, x, y, options) {
  const o = options || {}, fs = o.fontSize || SIZE.label, fill = o.fill || DEFAULT_STROKE;
  const w = Math.max(String(num).length, String(den).length) * fs * 0.55 + 2;
  const one = (t, yy) => `<text x="${fmt(x)}" y="${fmt(yy)}" font-family="${FONT}" font-size="${fs}" fill="${fill}" text-anchor="middle" dominant-baseline="central"${/^[a-z]$/.test(t) ? ' font-style="italic"' : ''}>${escapeXml(t)}</text>`;
  const sign = o.sign ? `<text x="${fmt(x - w / 2 - fs * 0.4)}" y="${fmt(y)}" font-family="${FONT}" font-size="${fs}" fill="${fill}" text-anchor="middle" dominant-baseline="central">−</text>` : '';
  return sign + one(String(num), y - fs * 0.58) + `<line x1="${fmt(x - w / 2)}" y1="${fmt(y)}" x2="${fmt(x + w / 2)}" y2="${fmt(y)}" stroke="${fill}" stroke-width="${STROKE.dim}" />` + one(String(den), y + fs * 0.62);
}

function rad(deg) {
  return (deg * Math.PI) / 180;
}

function deg(radVal) {
  return (radVal * 180) / Math.PI;
}

function fmt(n) {
  return Number(n.toFixed(2));
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function vecSub(a, b) {
  return { x: a.x - b.x, y: a.y - b.y };
}

function vecLen(v) {
  return Math.hypot(v.x, v.y);
}

function vecUnit(v) {
  const l = vecLen(v) || 1;
  return { x: v.x / l, y: v.y / l };
}

function vecAdd(a, b) {
  return { x: a.x + b.x, y: a.y + b.y };
}

function vecScale(v, s) {
  return { x: v.x * s, y: v.y * s };
}

function dist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function normalizeAngle(a) {
  const twoPi = Math.PI * 2;
  return ((a % twoPi) + twoPi) % twoPi;
}
/**
 * 수학 표기용 리치 텍스트 렌더링:
 * 영문자 변수/점 이름(단, cm, mm, m 제외)은 이탤릭 serif, 숫자·기호·단위는 정체 serif
 */
function renderMathText(text, x, y, options) {
  const opts = options || {};
  const fontSize = opts.fontSize || 16;
  const anchor = opts.anchor || 'middle';
  const baseline = opts.baseline || 'central';
  const forceItalic = Boolean(opts.italic);
  const fill = opts.fill || DEFAULT_STROKE;
  const fr = /^\s*([-−]?)\s*(?:\((\d+|[a-z])\)|(\d+))\s*\/\s*(?:\((\d+|[a-z])\)|(\d+))\s*$/.exec(String(text));
  if (fr && !opts.rotate) return renderFraction(fr[2] || fr[3], fr[4] || fr[5], x, y, { fontSize, fill, sign: fr[1] });
  const raw = String(text).replace(/ /g, String.fromCharCode(160)); // 띄어쓰기가 사라지지 않게

  let inner = '';
  if (forceItalic) {
    inner = `<tspan font-style="italic">${escapeXml(raw)}</tspan>`;
  } else {
    const tokenRegex = /(cm|mm|[A-Za-z]+|[^A-Za-z]+)/g;
    const tokens = raw.match(tokenRegex) || [raw];
    inner = tokens
      .map((tok) => {
        if (tok === 'cm' || tok === 'mm' || tok === 'm') {
          return `<tspan font-style="normal">${escapeXml(tok)}</tspan>`;
        }
        if (/^[A-Za-z]+$/.test(tok)) {
          return `<tspan font-style="italic">${escapeXml(tok)}</tspan>`;
        }
        return `<tspan font-style="normal">${escapeXml(tok)}</tspan>`;
      })
      .join('');
  }
  // 이탤릭이 필요 없는 글자(예: 3 cm)는 tspan 없이 한 덩어리로 써서 어떤 변환기에서도 겹치지 않게 한다
  if (inner.indexOf('font-style="italic"') < 0) inner = escapeXml(raw);

  // 이탤릭과 보통 글자가 섞이면(x cm) 가운데 정렬 대신 시작 위치를 직접 계산한다 (일부 변환기에서 겹치는 것 방지)
  let tx = x, ta = anchor;
  if (anchor === 'middle' && inner.indexOf('<tspan') >= 0 && /[^A-Za-z]/.test(raw)) {
    const W = { ' ': 0.25, c: 0.44, m: 0.78, i: 0.28, l: 0.28, r: 0.35, t: 0.28 };
    let w = 0;
    for (const ch of raw) w += ch.charCodeAt(0) === 160 ? 0.25 : W[ch] != null ? W[ch] : /[A-Z]/.test(ch) ? 0.66 : 0.5;
    tx = x - (w * fontSize) / 2; ta = 'start';
  }
  return `<text x="${fmt(tx)}" y="${fmt(y)}" font-family="${SERIF_FONT}" font-size="${fontSize}" fill="${fill}" text-anchor="${ta}" dominant-baseline="${baseline}"${opts.rotate ? ` transform="rotate(${fmt(opts.rotate)} ${fmt(x)} ${fmt(y)})"` : ''}>${inner}</text>`;
}
function resolvePoint(pt, pointMap) {
  if (typeof pt === 'string') {
    if (!pointMap[pt]) {
      throw new Error(`알 수 없는 점 이름입니다: "${pt}"`);
    }
    return pointMap[pt];
  }
  if (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {
    return pt;
  }
  throw new Error('점 좌표 또는 점 이름이 올바르지 않습니다.');
}
/**
 * 같은 길이 표시 (tick marks) 렌더링
 */
function renderTicks(p1, p2, count, tickLen, color) {
  const n = count || 1;
  const half = (tickLen || 10) / 2;
  const strokeCol = color || DEFAULT_STROKE;
  const dir = vecUnit(vecSub(p2, p1));
  const perp = { x: -dir.y, y: dir.x };
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const spacing = 4.5;
  const out = [];
  for (let i = 0; i < n; i++) {
    const offset = (i - (n - 1) / 2) * spacing;
    const c = vecAdd(mid, vecScale(dir, offset));
    const a = vecAdd(c, vecScale(perp, half));
    const b = vecAdd(c, vecScale(perp, -half));
    out.push(
      `<line x1="${fmt(a.x)}" y1="${fmt(a.y)}" x2="${fmt(b.x)}" y2="${fmt(b.y)}" stroke="${strokeCol}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linecap="round" />`
    );
  }
  return out.join('\n  ');
}

/**
 * 평행선 표시 (화살촉 모양) 렌더링
 */
function renderParallelMarks(p1, p2, count, reverse, color) {
  const n = count || 1;
  const strokeCol = color || DEFAULT_STROKE;
  let dir = vecUnit(vecSub(p2, p1));
  if (reverse) dir = vecScale(dir, -1);
  const perp = { x: -dir.y, y: dir.x };
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const spacing = 6;
  const size = 6;
  const out = [];
  for (let i = 0; i < n; i++) {
    const offset = (i - (n - 1) / 2) * spacing;
    const tip = vecAdd(mid, vecScale(dir, offset + size * 0.4));
    const left = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, size * 0.75));
    const right = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, -size * 0.75));
    out.push(
      `<polyline points="${fmt(left.x)},${fmt(left.y)} ${fmt(tip.x)},${fmt(tip.y)} ${fmt(right.x)},${fmt(right.y)}" fill="none" stroke="${strokeCol}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linecap="round" stroke-linejoin="round" />`
    );
  }
  return out.join('\n  ');
}

/** 이미 그려진 요소 문자열에서 선분을 모은다 (line, polygon, polyline) */
function collectSegments(els) {
  const segs = [];
  const flat = [].concat(els).join('\n');
  let m;
  const reL = /<line [^>]*?x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/g;
  while ((m = reL.exec(flat))) segs.push([+m[1], +m[2], +m[3], +m[4]]);
  const reC = /<circle cx="([-\d.]+)" cy="([-\d.]+)" r="([-\d.]+)"/g;
  while ((m = reC.exec(flat))) {
    const cx0 = +m[1], cy0 = +m[2], rr = +m[3];
    if (rr > 6) for (let k = 0; k < 48; k++) { const t1 = (k * Math.PI) / 24, t2 = ((k + 1) * Math.PI) / 24; segs.push([cx0 + rr * Math.cos(t1), cy0 + rr * Math.sin(t1), cx0 + rr * Math.cos(t2), cy0 + rr * Math.sin(t2)]); }
  }
  const reP = /<(polygon|polyline) [^>]*?points="([^"]+)"/g;
  while ((m = reP.exec(flat))) {
    const pts = m[2].trim().split(/\s+/).map((t) => t.split(',').map(Number));
    for (let i = 0; i + 1 < pts.length; i++) segs.push([pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]]);
    if (m[1] === 'polygon' && pts.length > 2) segs.push([pts[pts.length - 1][0], pts[pts.length - 1][1], pts[0][0], pts[0][1]]);
  }
  return segs;
}
function boxHits(x0, y0, x1, y1) {
  return __LABEL_BOXES.some((q) => x0 < q.x1 && x1 > q.x0 && y0 < q.y1 && y1 > q.y0);
}
function segHitsRect(sg, x0, y0, x1, y1) {
  const n = Math.max(2, Math.ceil(Math.hypot(sg[2] - sg[0], sg[3] - sg[1]) / 2));
  for (let i = 0; i <= n; i++) {
    const x = sg[0] + ((sg[2] - sg[0]) * i) / n, y = sg[1] + ((sg[3] - sg[1]) * i) / n;
    if (x >= x0 && x <= x1 && y >= y0 && y <= y1) return true;
  }
  return false;
}
/**
 * 각 표시 (직각, 호, 같은 각 기호, 각도 라벨) 렌더링
 */
function renderAngle(vertex, pFrom, pTo, angleSpec, bounds, theme, allEls) {
  const spec = Object.assign({}, angleSpec || {});
  const th = theme || createTheme();
  const u1 = vecUnit(vecSub(pFrom, vertex));
  const u2 = vecUnit(vecSub(pTo, vertex));

  if (spec.type === 'right') {
    const s = spec.size || 12;
    const c1 = vecAdd(vertex, vecScale(u1, s));
    const c2 = vecAdd(c1, vecScale(u2, s));
    const c3 = vecAdd(vertex, vecScale(u2, s));
    return `<polyline points="${fmt(c1.x)},${fmt(c1.y)} ${fmt(c2.x)},${fmt(c2.y)} ${fmt(c3.x)},${fmt(c3.y)}" fill="none" stroke="${th.rightAngle}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linejoin="miter" />`;
  }

  let a1 = Math.atan2(u1.y, u1.x);
  let a2 = Math.atan2(u2.y, u2.x);
  let diff = normalizeAngle(a2 - a1);

  if (!spec.reflex && diff > Math.PI) {
    const tmp = a1;
    a1 = a2;
    a2 = tmp;
    diff = normalizeAngle(a2 - a1);
  } else if (spec.reflex && diff <= Math.PI) {
    const tmp = a1;
    a1 = a2;
    a2 = tmp;
    diff = normalizeAngle(a2 - a1);
  }

  // 호 반지름은 두 변 중 짧은 변의 35%를 넘지 않게 줄인다 (작은 삼각형에서 호가 겹치는 것 방지)
  const sideMin = Math.min(Math.hypot(pFrom.x - vertex.x, pFrom.y - vertex.y), Math.hypot(pTo.x - vertex.x, pTo.y - vertex.y));
  const r = Math.max(6, Math.min((spec.radius || 20) * 0.72, sideMin * 0.28));
  const markCount = spec.markCount || 1;
  const out = [];
  const largeArc = diff > Math.PI ? 1 : 0;

  const labelColor = spec.label ? th.classifyLabel(spec.label) : null;
  let markColor = null;
  if (spec.mark) {
    const groupKey =
      spec.colorGroup != null
        ? `angle-custom-${spec.colorGroup}`
        : spec.mark === 'arc' && markCount > 1
          ? `angle-arc-${markCount}`
          : `angle-${spec.mark}`;
    markColor = th.getGroupColor(groupKey);
  }
  const arcColor = markColor || labelColor || th.outline;
  const symColor = markColor || th.outline;

  if (spec.showArc !== false) {
    const arcs = spec.mark === 'double-arc' ? 2 : spec.mark === 'triple-arc' ? 3 : spec.mark === 'arc' ? markCount : 1;
    for (let i = 0; i < arcs; i++) {
      const ri = r - i * 4;
      if (ri <= 4) continue;
      const sx = vertex.x + ri * Math.cos(a1);
      const sy = vertex.y + ri * Math.sin(a1);
      const ex = vertex.x + ri * Math.cos(a1 + diff);
      const ey = vertex.y + ri * Math.sin(a1 + diff);
      out.push(
        `<path d="M ${fmt(sx)} ${fmt(sy)} A ${fmt(ri)} ${fmt(ri)} 0 ${largeArc} 1 ${fmt(ex)} ${fmt(ey)}" fill="none" stroke="${arcColor}" stroke-width="${MARK_STROKE_WIDTH}" />`
      );
    }
  }

  const midAngle = a1 + diff / 2;
  const many = markCount > 1 && spec.mark && spec.mark !== 'arc';
  const markR = spec.markRadius || (many ? r + 7 : r * 0.65);

  if (spec.mark === 'circle' && !__HAS_DOT) spec.mark = 'dot';
  if (spec.mark === 'dot' || spec.mark === 'circle' || spec.mark === 'cross' || spec.mark === 'triangle') {
    const spread = many ? Math.min(6.5 / markR, diff / (markCount + 0.3)) : diff > 0.45 ? 0.22 : 0.16;
    for (let i = 0; i < markCount; i++) {
      const ang = midAngle + (i - (markCount - 1) / 2) * spread;
      const mx = vertex.x + markR * Math.cos(ang);
      const my = vertex.y + markR * Math.sin(ang);
      if (spec.mark === 'dot') {
        out.push(`<circle cx="${fmt(mx)}" cy="${fmt(my)}" r="2.3" fill="${symColor}" />`);
      } else if (spec.mark === 'circle') {
        out.push(
          `<circle cx="${fmt(mx)}" cy="${fmt(my)}" r="2.6" fill="#FFFFFF" stroke="${symColor}" stroke-width="1.3" />`
        );
      } else if (spec.mark === 'cross') {
        const d = 2.6;
        out.push(
          `<line x1="${fmt(mx - d)}" y1="${fmt(my - d)}" x2="${fmt(mx + d)}" y2="${fmt(my + d)}" stroke="${symColor}" stroke-width="1.3" />`,
          `<line x1="${fmt(mx - d)}" y1="${fmt(my + d)}" x2="${fmt(mx + d)}" y2="${fmt(my - d)}" stroke="${symColor}" stroke-width="1.3" />`
        );
      } else if (spec.mark === 'triangle') {
        const sz = 3.2;
        const pA = { x: mx, y: my - sz };
        const pB = { x: mx - sz * 0.87, y: my + sz * 0.6 };
        const pC = { x: mx + sz * 0.87, y: my + sz * 0.6 };
        out.push(
          `<polygon points="${fmt(pA.x)},${fmt(pA.y)} ${fmt(pB.x)},${fmt(pB.y)} ${fmt(pC.x)},${fmt(pC.y)}" fill="#FFFFFF" stroke="${symColor}" stroke-width="1.2" />`
        );
      }
    }
  }

  if (spec.label) {
    const labelDist = Math.min(spec.labelDistance || r + 14, r + 16);
    let lx = vertex.x + labelDist * Math.cos(midAngle) + (spec.dx || 0);
    let ly = vertex.y + labelDist * Math.sin(midAngle) + (spec.dy || 0);
    let leader = null;
    let smallFs = null;
    // 글자가 선에 걸리지 않게: 후보 위치를 시험해 겹침 없는 곳을 고르고, 안쪽에 없으면 바깥에 놓고 지시선(화살표)을 그린다
    if (allEls && spec.dx == null && spec.dy == null) {
      const segs = collectSegments(allEls);
      const fs = Math.min(spec.fontSize || 13, 13);
      let bw = Math.max(14, String(spec.label).length * fs * 0.6) / 2 + 3;
      let bh = fs * 0.55 + 2.5;
      const hit = (x, y) => segs.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);
      const tryList = (dists, offs) => {
        for (const d of dists) for (const o of offs) {
          const a = midAngle + o;
          const x = vertex.x + d * Math.cos(a), y = vertex.y + d * Math.sin(a);
          if (!hit(x, y)) return { x, y, a, d };
        }
        return null;
      };
      let best = null;
      // 먼저 호에 가장 가까운 자리를 찾는다 (글자 실제 크기로 검사, 자기 각 안에서)
      // 1차: 여유 있게 호 바로 곁, 2차: 좁은 각은 여백을 최소로 해서 최대한 당긴다
      for (const [wk, hk, pad, gap, far] of [[0.5, 0.4, 2.8, 5, 20], [0.48, 0.34, 2, 3.5, 42], [0.43, 0.32, 0.6, 3, 46]]) {
        if (best) break;
        const hw = (Math.max(1.4, String(spec.label).length) * fs * TEXT_K * wk) / 2, hh = fs * TEXT_K * hk;
        const offs = [0, 0.05, -0.05, 0.1, -0.1, 0.16, -0.16, 0.22, -0.22, 0.28, -0.28].filter((o) => Math.abs(o) < diff / 2 - 0.1);
        for (let d = r + 7; d <= Math.min(r + far, sideMin - 9) && !best; d += 1) {
          for (const o of offs) {
            const a = midAngle + o;
            if (d - r < Math.abs(Math.cos(a)) * hw + Math.abs(Math.sin(a)) * hh + gap) continue;
            const x = vertex.x + d * Math.cos(a), y = vertex.y + d * Math.sin(a);
            const W = hw + pad, H = hh + pad;
            if (segs.some((sg) => segHitsRect(sg, x - W, y - H, x + W, y + H)) || boxHits(x - W, y - H, x + W, y + H)) continue;
            best = { x, y, a, d };
            break;
          }
        }
      }
      if (!best && hit(lx, ly)) {
        const inside = [];
        for (let d = r + 10; d <= Math.min(r + 46, sideMin - 11); d += 4) inside.push(d);
        best = tryList(inside, [0, 0.12, -0.12, 0.25, -0.25, 0.4, -0.4].filter((o) => Math.abs(o) < diff / 2 + 0.01));
 // 호에서 멀어졌으면 화살표로 이어 준다
        if (!best) {
          // 좁은 각: 여백을 줄여서 한 번 더 자기 각(부채꼴) 안에서 찾는다. 각 밖에는 화살표 없이 두지 않는다
          const bw0 = bw, bh0 = bh; bw -= 1.5; bh -= 1;
          const deeper = [];
          for (let d = r + 10; d <= Math.min(r + 62, sideMin - 11); d += 2) deeper.push(d);
          best = tryList(deeper, [0, 0.04, -0.04, 0.08, -0.08, 0.14, -0.14, 0.22, -0.22].filter((o) => Math.abs(o) < diff / 2 - 0.02));
          bw = bw0; bh = bh0;
        }
        if (!best) {
          // 화살표보다 먼저: 글자를 조금 줄여 자기 각 안에 넣는다
          const bw1 = bw, bh1 = bh, len = Math.max(1.4, String(spec.label).length);
          for (const f of [11, 10, 9]) {
            bw = (len * f * 0.55) / 2 + 0.5; bh = f * 0.42 + 0.3;
            const ds = [];
            for (let d = r + 4; d <= Math.min(r + 55, sideMin - 5); d += 1) ds.push(d);
            best = tryList(ds, [0, 0.03, -0.03, 0.07, -0.07, 0.12, -0.12, 0.18, -0.18, 0.26, -0.26].filter((o) => Math.abs(o) < diff / 2 - 0.02));
            if (best) { smallFs = f; break; }
          }
          bw = bw1; bh = bh1;
        }
        if (!best) {
          const far = [];
          for (let d = r + 16; d <= r + 70; d += 4) far.push(d);
          best = tryList(far, [0, 0.3, -0.3, 0.6, -0.6, 0.9, -0.9, 1.2, -1.2, 1.6, -1.6, 2.2, -2.2, Math.PI]);
          if (best) leader = best;
        }
      }
      if (best) { lx = best.x; ly = best.y; }
    }
    if (allEls) {
      const fs3 = Math.min(spec.fontSize || 13, 13);
      const bw3 = Math.max(14, String(spec.label).length * fs3 * 0.62) / 2 + 3, bh3 = fs3 * 0.55 + 3;
      __LABEL_BOXES.push({ x0: lx - bw3, y0: ly - bh3, x1: lx + bw3, y1: ly + bh3 });
    }
    if (bounds) {
      expandBounds(bounds, lx, ly, 18);
    }
    if (leader) {
      const ux = Math.cos(leader.a), uy = Math.sin(leader.a);
      const sx = vertex.x + r * 0.55 * Math.cos(midAngle), sy = vertex.y + r * 0.55 * Math.sin(midAngle);
      const ex = lx - ux * 12, ey = ly - uy * 9;
      const lc = labelColor || th.outline;
      out.push(`<line data-leader="1" x1="${fmt(ex)}" y1="${fmt(ey)}" x2="${fmt(sx)}" y2="${fmt(sy)}" stroke="${lc}" stroke-width="1" />`);
      const g = Math.atan2(sy - ey, sx - ex);
      const hx = (t) => sx - 6 * Math.cos(g + t), hy = (t) => sy - 6 * Math.sin(g + t);
      out.push(`<polyline points="${fmt(hx(0.4))},${fmt(hy(0.4))} ${fmt(sx)},${fmt(sy)} ${fmt(hx(-0.4))},${fmt(hy(-0.4))}" fill="none" stroke="${lc}" stroke-width="1" />`);
    }
    out.push(renderMathText(spec.label, lx, ly, { fontSize: smallFs || Math.min(spec.fontSize || 13, 13), fill: labelColor }));
  }

  return out.join('\n  ');
}
function createBounds() {
  return { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
}

function expandBounds(b, x, y, pad) {
  const p = pad || 0;
  if (x - p < b.minX) b.minX = x - p;
  if (y - p < b.minY) b.minY = y - p;
  if (x + p > b.maxX) b.maxX = x + p;
  if (y + p > b.maxY) b.maxY = y + p;
}

function wrapSvg(elements, bounds, options) {
  const opts = options || {};
  const pad = opts.padding != null ? opts.padding : 28;
  const minX = isFinite(bounds.minX) ? bounds.minX - pad : 0;
  const minY = isFinite(bounds.minY) ? bounds.minY - pad : 0;
  const maxX = isFinite(bounds.maxX) ? bounds.maxX + pad : 260;
  const maxY = isFinite(bounds.maxY) ? bounds.maxY + pad : 220;
  const vbW = Math.max(80, fmt(maxX - minX));
  const vbH = Math.max(80, fmt(maxY - minY));
  const width = opts.width || vbW;
  const height = opts.height || vbH;
  const bg = opts.background ? `<rect x="${fmt(minX)}" y="${fmt(minY)}" width="${vbW}" height="${vbH}" fill="${opts.background}" />` : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fmt(minX)} ${fmt(minY)} ${vbW} ${vbH}" width="${width}" height="${height}">
  ${bg}
  ${elements.filter(Boolean).join('\n  ')}
</svg>`;
}
/**
 * 점 라벨 배치: 중심(또는 지정 오프셋) 바깥 방향으로 자동 배치
 */
// 길이 표시 (11/28): 바깥 변 = 점선 호 + 호 가운데 글자, 안쪽 선·짧은 선 = 선에 나란한 글자
function renderSideLength(p1, p2, label, pts, bounds, th, opt) {
  const o = opt || {}, out = [], t = String(label);
  const dx = p2.x - p1.x, dy = p2.y - p1.y, L = Math.hypot(dx, dy) || 1;
  const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
  let nx = -dy / L, ny = dx / L;
  const side = pts.map((q) => (q.x - mx) * nx + (q.y - my) * ny);
  const pos = side.filter((v) => v > 4).length, neg = side.filter((v) => v < -4).length;
  if (pos > neg) { nx = -nx; ny = -ny; }
  const outer = pos === 0 || neg === 0;
  const half = Math.max(8, t.length * 3.4);
  if (outer && L >= half * 2 + 18) {
    const b = o.bulge || Math.max(14, Math.min(24, L * 0.15));
    const cx = mx + nx * b * 2, cy = my + ny * b * 2, lx = mx + nx * b + (o.dx || 0), ly = my + ny * b + (o.dy || 0);
    out.push(`<path d="M ${fmt(p1.x)} ${fmt(p1.y)} Q ${fmt(cx)} ${fmt(cy)} ${fmt(p2.x)} ${fmt(p2.y)}" fill="none" stroke="${th.outline}" stroke-width="0.9" stroke-dasharray="${DASH.dim}" />`);
    out.push(`<rect x="${fmt(lx - half)}" y="${fmt(ly - 7.5)}" width="${fmt(half * 2)}" height="15" fill="#FFFFFF" stroke="none" />`);
    out.push(renderMathText(t, lx, ly, { fontSize: 13, fill: th.pointText }));
    __LABEL_BOXES.push({ x0: lx - half, y0: ly - 9, x1: lx + half, y1: ly + 9 });
    expandBounds(bounds, lx, ly, half + 4);
  } else {
    let ang = (Math.atan2(dy, dx) * 180) / Math.PI;
    if (ang > 90) ang -= 180;
    if (ang <= -90) ang += 180;
    const d = o.ticks ? 12 : 9, lx = mx + nx * d + (o.dx || 0), ly = my + ny * d + (o.dy || 0);
    out.push(renderMathText(t, lx, ly, { fontSize: 13, fill: th.pointText, rotate: ang }));
    __LABEL_BOXES.push({ x0: lx - 9, y0: ly - 9, x1: lx + 9, y1: ly + 9 });
    expandBounds(bounds, lx, ly, half);
  }
  return out.join('\n  ');
}

function renderPointLabels(pointMap, labelSpecs, center, bounds, theme, allEls) {
  const th = theme || createTheme();
  const out = [];
  const specs = labelSpecs || [];
  const seen = {};
  const segs = allEls ? collectSegments(allEls) : null;
  for (let i = 0; i < specs.length; i++) {
    const item = typeof specs[i] === 'string' ? { point: specs[i] } : specs[i];
    const nameKey = String(item.text || item.label || item.point) + '@' + item.point;
    if (seen[nameKey]) continue;
    seen[nameKey] = true;
    const pt = !pointMap[item.point] && item.x != null && item.y != null ? { x: item.x, y: item.y } : resolvePoint(item.point, pointMap); // 직선 이름처럼 좌표만 있는 글자 허용
    const dir = vecUnit(vecSub(pt, center));
    const offset = item.distance != null ? item.distance : 15;
    let lx = item.x != null ? item.x : pt.x + dir.x * offset + (item.dx || 0);
    let ly = item.y != null ? item.y : pt.y + dir.y * offset + (item.dy || 0);
    // 점 이름이 선이나 다른 글자에 닿으면, 점 둘레의 다른 방향·거리를 시험해 빈 곳으로 옮긴다
    if (segs && item.auto) {
      // 중심 O 같은 점 이름: 선·각도 글자가 없는 빈 곳을 점 둘레에서 찾는다
      lx = item.ax; ly = item.ay;
      const bwA = 11, bhA = 10;
      const badA = (x, y) => segs.some((sg) => segHitsRect(sg, x - bwA, y - bhA, x + bwA, y + bhA)) || boxHits(x - bwA, y - bhA, x + bwA, y + bhA);
      if (badA(lx, ly)) {
        const baseA = Math.atan2(item.ay - pt.y, item.ax - pt.x);
        let foundA = null;
        for (const d of [14, 18, 23, 29]) {
          for (let k = 0; k < 16 && !foundA; k++) {
            const o = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (Math.PI / 8);
            const x = pt.x + d * Math.cos(baseA + o), y = pt.y + d * Math.sin(baseA + o);
            if (!badA(x, y)) foundA = { x, y };
          }
          if (foundA) break;
        }
        if (foundA) { lx = foundA.x; ly = foundA.y; }
      }
      __LABEL_BOXES.push({ x0: lx - bwA, y0: ly - bhA, x1: lx + bwA, y1: ly + bhA });
    } else if (segs && item.x == null && item.y == null && item.dx == null && item.dy == null) {
      const txt = String(item.text || item.label || item.point);
      const bw = Math.max(8, txt.length * 9) / 2 + 2, bh = 10;
      const bad = (x, y) => segs.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);
      if (bad(lx, ly)) {
        const base = Math.atan2(dir.y, dir.x);
        let found = null;
        // 좁은 틈에 끼우지 않는다: 먼저 여백이 넉넉한 자리를 찾고, 좌우가 모두 되면 다른 점에서 더 먼 쪽을 고른다
        const others = Object.keys(pointMap).filter((k) => k !== item.point).map((k) => pointMap[k]);
        const farness = (c) => Math.min(...others.map((q) => Math.hypot(q.x - c.x, q.y - c.y)), 999);
        const roomy = (x, y, m) => !segs.some((sg) => segHitsRect(sg, x - bw - m, y - bh - m, x + bw + m, y + bh + m)) && !boxHits(x - bw - m, y - bh - m, x + bw + m, y + bh + m);
        // 점 이름은 도형 바깥쪽 자리를 먼저 찾고, 없을 때만 안쪽을 쓴다
        const dist0 = Math.hypot(pt.x - center.x, pt.y - center.y);
        const outward = (c) => Math.hypot(c.x - center.x, c.y - center.y) >= dist0 + 4;
        for (const [margin, onlyOut] of [[4, true], [0, true], [4, false], [0, false]]) {
          for (const o of [0.4, 0.7, 1.0, 1.3, 1.7, 2.2]) {
            const cands = [];
            for (const d of onlyOut ? [offset, offset + 4, offset + 8, offset + 13, offset + 18] : [offset, offset + 4, offset + 8]) {
              for (const sg of [1, -1]) {
                const c = { x: pt.x + d * Math.cos(base + sg * o), y: pt.y + d * Math.sin(base + sg * o) };
                if (roomy(c.x, c.y, margin) && (!onlyOut || outward(c))) cands.push(c);
              }
              if (cands.length) break;
            }
            if (cands.length) { found = cands.sort((u, v) => farness(v) - farness(u))[0]; break; }
          }
          if (found) break;
        }
        if (found) { lx = found.x; ly = found.y; }
      }
      __LABEL_BOXES.push({ x0: lx - bw, y0: ly - bh, x1: lx + bw, y1: ly + bh });
    }
    expandBounds(bounds, lx, ly, 12);
    out.push(
      renderMathText(item.text || item.label || item.point, lx, ly, {
        fontSize: item.fontSize || 16,
        italic: item.italic != null ? item.italic : /^[A-Za-z]$/.test(item.text || item.label || item.point),
        fill: item.fill || th.pointText
      })
    );
  }
  return out.join('\n  ');
}

// ---------- 3. 새 생성기용 장면 도구 ----------
function enlarge(svg) {
  const k = SCALE.figure, n = (v) => String(Math.round(v * 100) / 100);
  return svg
    .replace(/(<svg [^>]*?width=")([0-9.]+)(" height=")([0-9.]+)"/, (m, a, w, b, h) => a + n(w * k) + b + n(h * k) + '"')
    .replace(/font-size="([0-9.]+)"/g, (m, v) => `font-size="${n(v * SCALE.text)}"`)
    .replace(/stroke-width="([0-9.]+)"/g, (m, v) => `stroke-width="${n(v * SCALE.stroke)}"`);
}
function scene(options) {
  const so = options || {}, els = [], boxes = [], bounds = createBounds(), seenNames = {}, used = [];
  const use = () => { __LABEL_BOXES = boxes; };
  const grow = (...ps) => ps.forEach((p) => expandBounds(bounds, p.x, p.y, 6));
  const keep = (...ps) => { grow(...ps); used.push(...ps); };
  const dash = (o) => (o && o.dashed ? ` stroke-dasharray="${DASH.hidden}"` : '');
  const fill = (o) => (o && o.shade ? BW.shade : 'none');
  const S = {
    els, boxes, bounds,
    raw(svgText, ...extent) { els.push(svgText); grow(...extent); return S; },
    line(p, q, o) { keep(p, q); els.push(`<line x1="${fmt(p.x)}" y1="${fmt(p.y)}" x2="${fmt(q.x)}" y2="${fmt(q.y)}" stroke="#000000" stroke-width="${(o && o.width) || STROKE.main}" stroke-linecap="round"${dash(o)} />`); return S; },
    polygon(pts, o) { keep(...pts); els.push(`<polygon points="${pts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ')}" fill="${fill(o)}" stroke="#000000" stroke-width="${STROKE.main}" stroke-linejoin="round"${dash(o)} />`); return S; },
    circle(c, r, o) { grow({ x: c.x - r, y: c.y - r }, { x: c.x + r, y: c.y + r }); els.push(`<circle cx="${fmt(c.x)}" cy="${fmt(c.y)}" r="${fmt(r)}" fill="${fill(o)}" stroke="#000000" stroke-width="${STROKE.main}"${dash(o)} />`); return S; },
    dot(p) { keep(p); els.push(`<circle cx="${fmt(p.x)}" cy="${fmt(p.y)}" r="2.6" fill="#000000" />`); return S; },
    ticks(p, q, count) { els.push(renderTicks(p, q, count)); return S; },
    parallel(p, q, count, reverse) { els.push(renderParallelMarks(p, q, count, reverse)); return S; },
    rightAngle(v, p, q, size) { use(); els.push(renderAngle(v, p, q, { type: 'right', size }, bounds, BW, els)); return S; },
    angle(v, p, q, spec) { use(); __HAS_DOT = Boolean(spec && spec.mark === 'dot'); els.push(renderAngle(v, p, q, Object.assign({}, spec), bounds, BW, els)); return S; },
    sideLength(p, q, label, o) { use(); grow(p, q); els.push(renderSideLength(p, q, label, (o && o.points) || used.slice(), bounds, BW, o)); return S; },
    pointNames(map, o) {
      use();
      const list = ((o && o.labels) || Object.keys(map)).map((s) => (typeof s === 'string' ? { point: s } : s))
        .filter((s) => { const k = s.text || s.point; if (seenNames[k]) return false; seenNames[k] = true; return true; });
      const pts = Object.keys(map).map((k) => map[k]);
      const center = (o && o.center) || { x: pts.reduce((a, p) => a + p.x, 0) / (pts.length || 1), y: pts.reduce((a, p) => a + p.y, 0) / (pts.length || 1) };
      els.push(renderPointLabels(map, list, center, bounds, BW, els)); return S;
    },
    text(t, x, y, o) { expandBounds(bounds, x, y, 14); els.push(renderMathText(t, x, y, Object.assign({ fontSize: SIZE.side }, o))); boxes.push({ x0: x - 9, y0: y - 9, x1: x + 9, y1: y + 9 }); return S; },
    fraction(num, den, x, y, o) { expandBounds(bounds, x, y, 16); els.push(renderFraction(num, den, x, y, o)); boxes.push({ x0: x - 9, y0: y - 14, x1: x + 9, y1: y + 14 }); return S; },
    svg() { return enlarge(wrapSvg(els, bounds, so)); }
  };
  return S;
}

// ---------- 4. 자동 일관화 층: 모든 renderFigure 결과에 적용 ----------
function normalize(svg) {
  svg = String(svg);
  const root = /<svg\b[^>]*>/.exec(svg);
  if (!root || root[0].indexOf('data-figstyle') >= 0) return svg;
  const vb = /viewBox=["']\s*[-\d.]+[ ,]+[-\d.]+[ ,]+([\d.]+)/.exec(root[0]), w = /\swidth=["']([\d.]+)(?:px)?["']/.exec(root[0]);
  const k = vb && w && +vb[1] > 0 && +w[1] > 0 ? w[1] / vb[1] : 1;
  const n = (v) => String(Math.round(v * 100) / 100);
  const attr = (s, name) => { const m = new RegExp('(?:^|\\s)' + name + '=(["\'])(.*?)\\1').exec(s); return m ? m[2] : null; };
  svg = svg.replace(/<([a-zA-Z][\w-]*)((?:\s+[^\s<>=\/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?)*)(\s*\/?)>/g, (all, tag, a, end) => {
    if (!a) return all;
    // 글꼴 (고정폭 글꼴은 자리 맞춤용이라 그대로)
    a = a.replace(/(\sfont-family=)(?:"([^"]*)"|'([^']*)')/g, (m, p, v1, v2) => (/mono|courier|consolas/i.test(v1 || v2) ? m : `${p}"${FONT}"`));
    a = a.replace(/(font-family:\s*)(?![^;"]*(?:mono|ourier|onsolas))[^;"]+/g, '$1Times New Roman, Georgia, Malgun Gothic, serif');
    // 글자 크기 하한·상한 (키울 때는 1.2배까지만: 겹침 방지)
    a = a.replace(/(\sfont-size=["']|font-size:\s*)([\d.]+)(?=(?:px)?\s*["';])/g, (m, p, v) => {
      const e = v * k;
      if (e < SIZE.min - 0.05) return p + n(Math.min(SIZE.min / k, v * 1.2));
      if (e > SIZE.max + 0.05) return p + n(SIZE.max / k);
      return m;
    });
    // 선 굵기 (글자의 흰 테두리와 흰 선은 그대로)
    if (tag !== 'text' && tag !== 'tspan' && !/^(#fff(fff)?|white)$/i.test(attr(a, 'stroke') || '')) {
      a = a.replace(/(\sstroke-width=["']|stroke-width:\s*)([\d.]+)(?=(?:px)?\s*["';])/g, (m, p, v) => {
        const e = v * k, b = SCREEN_STROKE.find((r) => e >= r[0] && e < r[1]);
        return b ? p + n(b[2] / k) : m;
      });
    }
    // 점선 간격: 치수용 / 가려진 선용 두 가지 (아주 촘촘한 점선과 긴 간격은 그대로)
    a = a.replace(/(\sstroke-dasharray=["']|stroke-dasharray:\s*)([\d.]+)[ ,]+([\d.]+)(?=\s*["';])/g, (m, p, d1, d2) => {
      const e = d1 * k;
      if (e <= 2.2 || e > 7.5 || d2 * k > 10) return m;
      const t = e <= 4.7 ? SCREEN_DASH.dim : SCREEN_DASH.hidden;
      return p + n(t[0] / k) + ',' + n(t[1] / k);
    });
    // 거의 검정은 검정으로
    a = a.replace(/(\s(?:fill|stroke)=["'])#(?:000|111|111111|111827|222|222222)(?=["'])/g, '$1#000000');
    // 눈금처럼 아주 짧은 선에는 화살표를 달지 않는다
    if (tag === 'line' && /marker-(start|mid|end)=/.test(a) && attr(a, 'data-leader') == null) {
      const len = Math.hypot(attr(a, 'x2') - attr(a, 'x1'), attr(a, 'y2') - attr(a, 'y1')) * k;
      if (len < 14) a = a.replace(/\smarker-(start|mid|end)=(?:"[^"]*"|'[^']*')/g, '');
    }
    return '<' + tag + a + end + '>';
  });
  const hasFamily = /(?:^|\s)font-family=/.test(root[0]);
  return svg.replace(/<svg\b/, `<svg data-figstyle="1"${hasFamily ? '' : ` font-family="${FONT}"`}`);
}
// ---------- 5. 글자 비키기 (11/28 Flash 2차: 선이 길이·각 글자를 가로지름). 중등 단원만 켠다 ----------
// 실선이 지나가는 글자는 가장 가까운 빈자리로 조금(최대 18px) 옮기고, 점선(치수선)만 지나가면 글자에 흰 테두리를 둘러 선을 끊는다.
// 옛 자리에서 새 자리까지 다른 선을 넘지 않으므로 각 글자가 옆 각으로 넘어가지 않는다. 옮길 곳이 없으면 그대로 둔다(검사기 L32 가 잡음).
function declutter(svg) {
  if (/transform=\s*["'](?!rotate)|<pattern\b|<mask|clip-path/.test(svg) || svg.indexOf('<svg', 5) > 0) return svg;
  const at = (s, k) => { const m = new RegExp('(?:^|[ \\t\\n])' + k + '="([^"]*)"').exec(s); return m ? m[1] : null; };
  const root = /<svg\b[^>]*>/.exec(svg)[0];
  const vb = (at(root, 'viewBox') || '').split(/[ ,]+/).map(Number);
  if (vb.length !== 4) return svg;
  const k = parseFloat(at(root, 'width')) / vb[2] || 1;
  const blank = svg.replace(/<(defs|marker)\b[\s\S]*?<\/\1>/g, (m) => ' '.repeat(m.length));
  const T = [], twins = []; // twins: 흰 테두리용으로 따로 깐 같은 글자(본 글자와 함께 움직인다)
  for (const m of blank.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const a = m[1], t = m[2].replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, 'x').trim();
    const fs = +(at(a, 'font-size') || 13), x = +at(a, 'x'), y = +at(a, 'y');
    if (!t || at(a, 'x') == null || !isFinite(x) || !isFinite(y)) continue;
    if (/stroke(="|:\s*)#fff/i.test(a) && /fill(="|:\s*)#fff/i.test(a)) { twins.push({ i: m.index, all: m[0], key: x + ',' + y + t }); continue; }
    const w = [...t].reduce((s, ch) => s + (/[ .,°()\-+−]/.test(ch) ? 0.36 : /[가-힣]/.test(ch) ? 0.95 : 0.52), 0) * fs;
    const an = at(a, 'text-anchor') || 'start';
    const cx = an === 'middle' ? x : an === 'end' ? x - w / 2 : x + w / 2;
    const cy = /central|middle/.test(a) ? y : y - fs * 0.33;
    const r = /rotate\(\s*(-?[\d.]+)(?:[ ,]+(-?[\d.]+)[ ,]+(-?[\d.]+))?/.exec(a);
    const th = r ? (r[1] * Math.PI) / 180 : 0, ox = r ? +(r[2] || 0) : 0, oy = r ? +(r[3] || 0) : 0;
    const wx = r ? ox + (cx - ox) * Math.cos(th) - (cy - oy) * Math.sin(th) : cx;
    const wy = r ? oy + (cx - ox) * Math.sin(th) + (cy - oy) * Math.cos(th) : cy;
    // 길이·각·미지수 식만 옮긴다(눈금 숫자·점 이름 제외)
    const target = /\d.*(°|cm|(?<![a-z])m(?![a-z]))|[xy]\s*°|°\s*[+\-−]/.test(t);
    T.push({ i: m.index, all: m[0], key: x + ',' + y + t, t,x: wx, y: wy, hw: w / 2, hh: fs * 0.3, th, target });
  }
  if (!T.some((b) => b.target)) return svg;
  const seg = [];
  const push = (p, q, dash) => { if (p.concat(q).every(isFinite)) seg.push({ p, q, dash }); };
  for (const m of blank.matchAll(/<(line|polygon|polyline|path|circle)\b([^>]*)>/g)) {
    const tag = m[1], a = m[2], st = at(a, 'stroke');
    if (!st || st === 'none' || /^(#fff(fff)?|white)$/i.test(st) || /transform=/.test(a)) continue;
    const d = /dasharray/.test(a);
    if (tag === 'line') push([+at(a, 'x1'), +at(a, 'y1')], [+at(a, 'x2'), +at(a, 'y2')], d);
    else if (tag === 'circle') {
      const c = [+at(a, 'cx'), +at(a, 'cy')], r = +at(a, 'r');
      for (let j = 0; j < 36; j++) push([c[0] + r * Math.cos(j / 36 * 2 * Math.PI), c[1] + r * Math.sin(j / 36 * 2 * Math.PI)], [c[0] + r * Math.cos((j + 1) / 36 * 2 * Math.PI), c[1] + r * Math.sin((j + 1) / 36 * 2 * Math.PI)], d);
    } else if (tag !== 'path') {
      const P = (at(a, 'points') || '').trim().split(/\s+/).map((s) => s.split(',').map(Number));
      for (let i = 0; i + 1 < P.length; i++) push(P[i], P[i + 1], d);
      if (tag === 'polygon' && P.length > 2) push(P[P.length - 1], P[0], d);
    } else {
      let cur = null, start = null;
      for (const c of (at(a, 'd') || '').matchAll(/([MLQAZHVCmlqazhvc])([^MLQAZHVCmlqazhvc]*)/g)) {
        const v = (c[2].match(/-?[\d.]+/g) || []).map(Number), op = c[1];
        if (op === 'M') { cur = [v[0], v[1]]; start = cur; for (let i = 2; i + 1 < v.length; i += 2) { push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; } }
        else if (op === 'L') for (let i = 0; i + 1 < v.length; i += 2) { if (cur) push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; }
        else if (op === 'Q' && cur) { const s = cur; for (let j = 1; j <= 12; j++) { const u = j / 12, n = [0, 1].map((e) => (1 - u) * (1 - u) * s[e] + 2 * u * (1 - u) * v[e] + u * u * v[2 + e]); push(cur, n, d); cur = n; } }
        else if (op === 'Z' && cur && start) { push(cur, start, d); cur = start; }
        else cur = v.length >= 2 ? [v[v.length - 2], v[v.length - 1]] : null;
      }
    }
  }
  // 선분이 (cx,cy) 중심, 각 th 로 돌아간 상자 안을 지나는 길이
  const inside = (s, cx, cy, hw, hh, th) => {
    const f = (p) => { const dx = p[0] - cx, dy = p[1] - cy; return [dx * Math.cos(th) + dy * Math.sin(th), -dx * Math.sin(th) + dy * Math.cos(th)]; };
    const A = f(s.p), B = f(s.q); let lo = 0, hi = 1;
    for (const e of [0, 1]) {
      const h = e ? hh : hw, v = B[e] - A[e];
      if (Math.abs(v) < 1e-9) { if (Math.abs(A[e]) > h) return 0; continue; }
      let t0 = (-h - A[e]) / v, t1 = (h - A[e]) / v; if (t0 > t1) [t0, t1] = [t1, t0];
      lo = Math.max(lo, t0); hi = Math.min(hi, t1);
    }
    return hi > lo ? (hi - lo) * Math.hypot(B[0] - A[0], B[1] - A[1]) : 0;
  };
  const cross = (a, b, c, d) => {
    const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
    return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0;
  };
  const edits = [];
  for (const b of T) {
    if (!b.target) continue;
    const hit = seg.filter((s) => inside(s, b.x, b.y, b.hw, b.hh, b.th) > 1.5 / k);
    if (!hit.length) continue;
    if (hit.every((s) => s.dash)) {
      if (!/paint-order/.test(b.all) && !twins.some((w) => w.key === b.key)) edits.push({ b, halo: true });
      continue;
    }
    const g = 1 / k;
    let best = null;
    for (let d = 2; d <= 18 && !best; d += 1) {
      for (let j = 0; j < 24 && !best; j++) {
        const x = b.x + d * g * Math.cos(j / 24 * 2 * Math.PI), y = b.y + d * g * Math.sin(j / 24 * 2 * Math.PI);
        if (x - b.hw < vb[0] || x + b.hw > vb[0] + vb[2] || y - b.hh < vb[1] || y + b.hh > vb[1] + vb[3]) continue;
        if (seg.some((s) => inside(s, x, y, b.hw + g, b.hh + g, b.th) > 0)) continue;
        if (T.some((o) => o !== b && Math.abs(o.x - x) < o.hw + b.hw && Math.abs(o.y - y) < o.hh + b.hh + 2 * g)) continue;
        // 글자 가운데를 스치지 않던 선은 넘지 않는다
        if (seg.some((s) => inside(s, b.x, b.y, 1.5 * g, 1.5 * g, 0) === 0 && cross([b.x, b.y], [x, y], s.p, s.q))) continue;
        best = { x, y };
      }
    }
    if (best) { edits.push({ b, dx: best.x - b.x, dy: best.y - b.y }); b.x = best.x; b.y = best.y; }
  }
  const n = (v) => String(Math.round(v * 100) / 100);
  const whites = [];
  for (const e of edits.slice()) if (!e.halo) for (const w of twins) if (w.key === e.b.key) edits.push({ b: w, dx: e.dx, dy: e.dy, twin: true });
  for (const e of edits.sort((p, q) => q.b.i - p.b.i)) {
    const b = e.b;
    let s = b.all;
    if (e.halo) {
      const css = `paint-order:stroke;stroke:#ffffff;stroke-width:${n(5 / k)}px;stroke-linejoin:round;`;
      s = /^<text\b[^>]*\sstyle="/.test(s) ? s.replace(/(\sstyle=")/, '$1' + css) : s.replace('<text', `<text style="${css}"`);
    } else {
      s = s.replace(/(<(?:text|tspan)\b[^>]*?\sx=")(-?[\d.]+)/g, (m, p, v) => p + n(+v + e.dx))
        .replace(/(<(?:text|tspan)\b[^>]*?\sy=")(-?[\d.]+)/g, (m, p, v) => p + n(+v + e.dy))
        .replace(/rotate\(\s*(-?[\d.]+)[ ,]+(-?[\d.]+)[ ,]+(-?[\d.]+)/, (m, r, ox, oy) => `rotate(${r} ${n(+ox + e.dx)} ${n(+oy + e.dy)}`);
      if (!e.twin) whites.push({ x: b.x - e.dx, y: b.y - e.dy, dx: e.dx, dy: e.dy });
    }
    svg = svg.slice(0, b.i) + s + svg.slice(b.i + b.all.length);
  }
  // 옮긴 글자 밑에 깔던 흰 네모도 함께 옮긴다
  if (whites.length) svg = svg.replace(/<rect\b[^>]*>/g, (r) => {
    if (!/fill="(#fff(fff)?|white)"/i.test(r)) return r;
    const x = +at(r, 'x'), y = +at(r, 'y'), w = +at(r, 'width'), h = +at(r, 'height');
    const m = whites.find((q) => h < 30 && Math.abs(x + w / 2 - q.x) < 3 && Math.abs(y + h / 2 - q.y) < 4);
    return m ? r.replace(/(\sx=")[^"]*/, '$1' + n(x + m.dx)).replace(/(\sy=")[^"]*/, '$1' + n(y + m.dy)) : r;
  });
  return svg;
}
function install(mod) {
  const base = mod.exports && mod.exports.renderFigure;
  if (!base || base.__figstyle) return;
  const wrapped = function () { const s = normalize(base.apply(this, arguments)); return api.declutterOn ? declutter(s) : s; };
  wrapped.__figstyle = true;
  mod.exports.renderFigure = wrapped;
}
const using = (boxes, fn) => { __LABEL_BOXES = boxes || []; return fn(); };
// 기본 도구가 자기 글자칸(boxes)을 넘겨 부르는 통로
const core = {
  text: renderMathText, ticks: renderTicks, parallel: renderParallelMarks, segments: collectSegments, segHitsRect, createBounds, expandBounds, wrapSvg,
  angle: (b, hasDot, ...args) => { __HAS_DOT = hasDot; return using(b, () => renderAngle(...args)); },
  sideLength: (b, ...args) => using(b, () => renderSideLength(...args)),
  pointLabels: (b, ...args) => using(b, () => renderPointLabels(...args))
};
const api = { VERSION: '1128', FONT, SIZE, STROKE, DASH, SCALE, scene, normalize, declutter, install, enlarge, fraction: renderFraction, text: renderMathText, core };
return api;
})();
if (typeof module === 'object' && module && /figstyle\.js$/.test(module.filename || '')) module.exports = FIGSTYLE;
/**
 * common/people.js — 초등 문제 그림용 사람 그리기 공통 부품 (단일 원본, 2026-11-28)
 * 순수 SVG 문자열 함수. 외부 이미지·글꼴 없음. 브라우저와 node 둘 다 동작.
 * common/inject.py 가 units/<단원>/figure_tools.js 의 FIGSTYLE 블록 바로 뒤에 넣는다(전역 PEOPLE).
 * 사용법: common/people_spec.md
 *
 *   PEOPLE.person(cx, by, {role, pose, seed, height, facing, item, ...})  -> SVG 조각 (발바닥이 by)
 *   PEOPLE.draw(cx, by, opts)  -> {svg, box:{x0,y0,x1,y1}, attrs}
 *   PEOPLE.row(n 또는 [opts...], {x0, x1, by, height, gap, pose, seed, labels, ...}) -> {svg, xs, height, scale, boxes}
 *   PEOPLE.svg(opts, {height, pad})  -> 사람 한 명 독립 <svg>
 *   PEOPLE.queueScene({count, seed, pose, height, labels, ground}) -> 한 줄 장면 독립 <svg>
 *   PEOPLE.hand(cx, cy, {angle, skin, size, fingers, open}) / PEOPLE.reachArm(p0, p1, {...}) -> 손·팔 조각
 */
var PEOPLE = (function () {
const INK = '#2e2f3e';
const NAMED = { '빨강': '#f05454', '주황': '#ff9933', '노랑': '#ffd43b', '초록': '#5cc46a', '파랑': '#4d94f0', '보라': '#a070e8',
  '분홍': '#ff85b8', '하늘': '#7cc4f2', '청록': '#3fbfae', '남색': '#3d5a99', '검정': '#3a3b48', '하양': '#ffffff', '회색': '#a8aebc',
  '갈색': '#b87d4b', '베이지': '#e9d3a8' };
const SKINS = ['#ffe4cf', '#fcd8bb', '#f6caa5', '#ecb992', '#dda57d'];
const HAIRC = { black: '#2b2523', dark: '#45302a', brown: '#6e4a33', gray: '#a3a2a8', white: '#dcdbe0' };
const TOPS = ['#f05454', '#ff9933', '#ffd43b', '#5cc46a', '#4d94f0', '#a070e8', '#ff85b8', '#3fbfae', '#7cc4f2', '#ffffff', '#3d5a99', '#f6a5c0'];
const PANTS = ['#3d5a99', '#5677b3', '#5b5f6b', '#c9a873', '#3a3b48', '#8a5830'];
const SHOES = ['#3a3b48', '#ffffff', '#f05454', '#4d94f0', '#8a5830', '#ff85b8', '#5cc46a'];
const BAGS = ['#f05454', '#4d94f0', '#ffd43b', '#5cc46a', '#a070e8', '#ff9933', '#ff85b8'];

// 몸 비율(머리 높이 h 단위). heads = 등신
const ROLE = {
  boy:     { heads: 3.9, kid: 1, sex: 'm', cy: .56, R: .42, T: .46, B: .44, chin: 0,   neck: .11, shY: 1.08, sw: .50, waist: 1.85, hipY: 2.30, hipX: .16, legW: .26, armW: .19, hand: .12, up: .60, fore: .55, thigh: .78, shin: .70 },
  girl:    { heads: 3.9, kid: 1, sex: 'f', cy: .56, R: .42, T: .46, B: .44, chin: 0,   neck: .105, shY: 1.08, sw: .47, waist: 1.85, hipY: 2.30, hipX: .155, legW: .245, armW: .18, hand: .115, up: .60, fore: .55, thigh: .78, shin: .70 },
  man:     { heads: 4.9, kid: 0, sex: 'm', cy: .55, R: .37, T: .47, B: .46, chin: .14, neck: .125, shY: 1.15, sw: .66, waist: 2.10, hipY: 2.60, hipX: .16, legW: .285, armW: .21, hand: .13, up: .86, fore: .76, thigh: 1.12, shin: 1.06 },
  woman:   { heads: 4.8, kid: 0, sex: 'f', cy: .55, R: .355, T: .46, B: .45, chin: .16, neck: .11, shY: 1.13, sw: .54, waist: 2.00, hipY: 2.55, hipX: .15, legW: .245, armW: .18, hand: .118, up: .82, fore: .74, thigh: 1.10, shin: 1.05 },
  grandpa: { heads: 4.7, kid: 0, sex: 'm', cy: .55, R: .37, T: .47, B: .46, chin: .12, neck: .125, shY: 1.15, sw: .62, waist: 2.05, hipY: 2.50, hipX: .16, legW: .27, armW: .2, hand: .125, up: .84, fore: .74, thigh: 1.06, shin: 1.02 },
  grandma: { heads: 4.5, kid: 0, sex: 'f', cy: .55, R: .36, T: .46, B: .45, chin: .14, neck: .11, shY: 1.13, sw: .55, waist: 1.95, hipY: 2.40, hipX: .155, legW: .24, armW: .175, hand: .115, up: .78, fore: .70, thigh: 1.00, shin: .98 }
};
const ROLE_KO = { '남자아이': 'boy', '여자아이': 'girl', '아빠': 'man', '남자': 'man', '엄마': 'woman', '여자': 'woman', '할아버지': 'grandpa', '할머니': 'grandma', '선생님': 'woman' };
// 아이 키를 1로 볼 때 어른 키 (row 에서 같은 줄에 섞을 때)
const REL = { boy: 1, girl: 1, man: 1.32, woman: 1.26, grandpa: 1.24, grandma: 1.16 };
const HAIRS = ['short', 'sidepart', 'buzz', 'spiky', 'curly', 'bob', 'ponytail', 'pigtails', 'long', 'bun', 'bald'];
const HAIR_BY_ROLE = {
  boy: ['short', 'sidepart', 'buzz', 'spiky', 'curly', 'short', 'sidepart'],
  girl: ['bob', 'ponytail', 'pigtails', 'long', 'bun', 'ponytail', 'bob', 'curly'],
  man: ['short', 'sidepart', 'buzz', 'curly', 'short'],
  woman: ['bob', 'long', 'ponytail', 'bun', 'curly'],
  grandpa: ['bald', 'buzz', 'sidepart'],
  grandma: ['bun', 'curly', 'bob']
};
// 자세: 각도는 아래쪽 기준, + 는 보는 쪽(facing). [위팔, 아래팔], [넓적다리, 정강이]
const POSE = {
  stand: { armF: [9, 4], armB: [-9, -4], legF: [2, 0], legB: [-2, 0] },
  wave:  { armF: [162, 174], armB: [-9, -4], legF: [2, 0], legB: [-2, 0], open: 1 },
  walk:  { armF: [10, 18], armB: [-16, -8], legF: [19, 8], legB: [-15, -30], side: 1 },
  run:   { armF: [34, 118], armB: [-46, 18], legF: [58, -18], legB: [-24, -42], side: 1, lean: .16 },
  sit:   { armF: [20, 76], armB: [14, 72], legF: [88, 1], legB: [84, -3], side: 1, seat: 1 },
  hold:  { armF: [14, -112], armB: [-14, 112], legF: [2, 0], legB: [-2, 0] },
  back:  { armF: [9, 4], armB: [-9, -4], legF: [2, 0], legB: [-2, 0], back: 1 }
};
const POSES = ['stand', 'wave', 'walk', 'run', 'sit', 'hold', 'back'];
const POSE_KO = { '서기': 'stand', '손들기': 'wave', '손 들기': 'wave', '걷기': 'walk', '달리기': 'run', '앉기': 'sit', '들기': 'hold', '뒷모습': 'back' };
const ITEMS = ['book', 'ball', 'box', 'balloon', 'flag', 'bag'];

const fmt = (v) => String(Math.round(v * 10) / 10);
const rad = (d) => d * Math.PI / 180;
function color(c, def) { if (!c) return def; if (NAMED[c]) return NAMED[c]; return /^(#[0-9a-fA-F]{3,8}|rgb|hsl)/.test(String(c)) ? c : def; }
function rng(seed) {
  let a = 0;
  if (typeof seed === 'string') { for (let i = 0; i < seed.length; i++) a = (a * 31 + seed.charCodeAt(i)) >>> 0; } else a = (Number(seed) || 1) >>> 0;
  a = (a * 2654435761 + 12345) >>> 0;
  const next = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  next(); next();
  return { next, pick: (L) => L[Math.floor(next() * L.length) % L.length], chance: (p) => next() < p };
}
function mix(c1, c2, t) {
  const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const a = p(c1), b = p(c2);
  return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

// 문제에 자주 나오는 이름으로 남녀 짐작 (모르는 이름은 seed 로)
const GIRL_NAMES = '서연 하윤 수아 지아 하은 서윤 민서 예린 유나 채원 소희 은지 지현 수빈 다은 예은 서현 나연 유진 혜원 미나 영희 지혜 수진 은서 지은 가은 윤서 소율 아린 하린 예나 서아 채은 지유 다인 수연 민지 보람 소연 지수 은비 혜진 미소 선아 수지 아영 나은 세아 예서 시은 주아 하율 이서 혜인 유리 해린 다현 소윤 민주 나래 슬기 진아 경희 정희 순희 지은이 지윤'.split(' ');
const BOY_NAMES = '민준 도윤 지훈 예준 태오 도현 지호 민수 준서 시우 하준 주원 건우 현우 우진 선우 서준 철수 태민 준호 동현 승민 재민 지성 민호 성민 준우 은우 유준 정우 승우 지환 승현 시윤 준혁 도훈 민재 현준 지후 이준 태윤 우현 진우 영수 상우 동민 준영 민규 태양 한결 시후 로운 지섭 기현 재윤 윤호 경민 형준 석진 영호 동수 길동 진호 승호 태현 민혁 도진 준수 영민 재현 성훈 대한'.split(' ');
function roleFromName(n) {
  if (!n) return null;
  n = String(n).trim();
  const F = { '엄마': 'woman', '어머니': 'woman', '이모': 'woman', '고모': 'woman', '선생님': 'woman', '할머니': 'grandma', '누나': 'girl', '언니': 'girl',
    '아빠': 'man', '아버지': 'man', '삼촌': 'man', '할아버지': 'grandpa', '형': 'boy', '오빠': 'boy' };
  if (F[n]) return F[n];
  if (GIRL_NAMES.indexOf(n) >= 0) return 'girl';
  if (BOY_NAMES.indexOf(n) >= 0) return 'boy';
  return null;
}

// ---------- 1. 속성 정하기 (seed 로 고정) ----------
function resolve(o) {
  o = o || {};
  const r = rng(o.seed == null ? 1 : o.seed);
  let role = ROLE_KO[o.role] || o.role || roleFromName(o.name) || (r.chance(0.5) ? 'boy' : 'girl');
  if (!ROLE[role]) throw new Error('PEOPLE: 모르는 role ' + role);
  const RO = ROLE[role];
  let pose = POSE_KO[o.pose] || o.pose || 'stand';
  if (!POSE[pose]) throw new Error('PEOPLE: 모르는 pose ' + pose);
  const hair = o.hair || r.pick(HAIR_BY_ROLE[role]);
  if (HAIRS.indexOf(hair) < 0) throw new Error('PEOPLE: 모르는 hair ' + hair);
  const old = role === 'grandpa' || role === 'grandma';
  const hairColor = color(o.hairColor, old ? HAIRC[r.pick(['gray', 'white', 'gray'])] : HAIRC[r.pick(['black', 'black', 'dark', 'dark', 'brown'])]);
  const skin = o.skin != null ? (typeof o.skin === 'number' ? SKINS[o.skin % SKINS.length] : o.skin) : SKINS[r.pick([0, 1, 1, 2, 2, 3, 4])];
  // 옷
  let top, sleeve, bottom;
  const tk = r.next();
  if (role === 'boy') { top = 'tee'; sleeve = tk < .6 ? 'short' : 'long'; bottom = r.chance(.6) ? 'pants' : 'shorts'; }
  else if (role === 'girl') { const k = r.next(); top = k < .3 ? 'dress' : 'tee'; sleeve = tk < .6 ? 'short' : 'long'; bottom = top === 'dress' ? 'none' : (k < .62 ? 'skirt' : k < .85 ? 'pants' : 'shorts'); }
  else if (role === 'man') { top = r.chance(.6) ? 'collar' : 'tee'; sleeve = top === 'collar' ? 'long' : (tk < .5 ? 'short' : 'long'); bottom = 'pants'; }
  else if (role === 'woman') { const k = r.next(); top = k < .3 ? 'dress' : k < .65 ? 'collar' : 'tee'; sleeve = tk < .5 ? 'short' : 'long'; bottom = top === 'dress' ? 'none' : (r.chance(.5) ? 'skirt' : 'pants'); }
  else if (role === 'grandpa') { top = 'cardigan'; sleeve = 'long'; bottom = 'pants'; }
  else { top = 'cardigan'; sleeve = 'long'; bottom = 'longskirt'; }
  if (o.top) top = o.top; if (o.sleeve) sleeve = o.sleeve; if (o.bottom) bottom = o.bottom;
  if (top === 'dress') bottom = 'none';
  const topColor = color(o.shirt, r.pick(TOPS));
  let botColor = color(o.pants, (bottom === 'skirt' || bottom === 'longskirt') ? r.pick(old ? ['#8a5830', '#5b5f6b', '#3d5a99', '#a070e8'] : TOPS) : r.pick(PANTS));
  if (botColor === topColor) botColor = bottom === 'pants' || bottom === 'shorts' ? '#3d5a99' : '#5b5f6b';
  const shoes = color(o.shoes, r.pick(old ? ['#3a3b48', '#8a5830'] : SHOES));
  const bag = o.bag != null ? o.bag : (RO.kid && r.chance(.35));
  const bagColor = color(o.bagColor, r.pick(BAGS));
  const glasses = o.glasses != null ? o.glasses : r.chance({ boy: .08, girl: .06, man: .3, woman: .15, grandpa: .65, grandma: .45 }[role]);
  const facing = o.facing === -1 || o.facing === 'left' ? -1 : 1;
  const item = o.item || (pose === 'hold' ? r.pick(['book', 'ball', 'box', 'balloon']) : null);
  if (item && ITEMS.indexOf(item) < 0) throw new Error('PEOPLE: 모르는 item ' + item);
  const itemColor = color(o.itemColor, r.pick(BAGS));
  const back = !!(o.back || POSE[pose].back);
  const hat = !!o.hat, hatColor = color(typeof o.hat === 'string' ? o.hat : o.hatColor, '#f05454');
  return { hat, hatColor, role, pose, hair, hairColor, skin, top, sleeve, bottom, topColor, botColor, shoes, bag, bagColor, glasses, facing, item, itemColor, back,
    tie: r.pick(['#f05454', '#ff85b8', '#ffd43b', '#4d94f0', '#a070e8']), sock: r.chance(.7) ? '#ffffff' : null };
}

// ---------- 2. 그리기 바탕 ----------
function canvas(cx, by, h, f, footY, ow) {
  const out = [];
  const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  const boxes = {}; let sec = 'ground';
  const X = (x) => cx + f * x * h, Y = (y) => by + (y - footY) * h;
  const grow1 = (b, px, py, r) => { b.x0 = Math.min(b.x0, px - r); b.x1 = Math.max(b.x1, px + r); b.y0 = Math.min(b.y0, py - r); b.y1 = Math.max(b.y1, py + r); };
  const grow = (px, py, r) => { grow1(box, px, py, r); grow1(boxes[sec] = boxes[sec] || { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity }, px, py, r); };
  const P = (x, y, r) => { const a = X(x), b = Y(y); grow(a, b, (r || 0) * h + ow / 2); return fmt(a) + ',' + fmt(b); };
  const st = (o, fill) => {
    o = o || {};
    let s = ` fill="${fill || 'none'}"`;
    if (o.stroke !== false) s += ` stroke="${o.stroke || INK}" stroke-width="${fmt(o.sw || ow)}" stroke-linejoin="round" stroke-linecap="round"`;
    if (o.opacity != null) s += ` opacity="${o.opacity}"`;
    return s;
  };
  const C = {
    out, box, boxes, X, Y, h, ow,
    section(name) { sec = name; out.push('\u0001' + name); },
    d(cmds) {
      return cmds.map((c) => {
        if (c[0] === 'Z') return 'Z';
        const ps = []; for (let i = 1; i < c.length; i += 2) ps.push(P(c[i], c[i + 1]));
        return c[0] + ps.join(' ');
      }).join(' ');
    },
    path(cmds, fill, o) { out.push(`<path d="${C.d(cmds)}"${st(o, fill)}/>`); },
    poly(pts, fill, o) { C.path(pts.map((p, i) => [i ? 'L' : 'M', p[0], p[1]]).concat([['Z']]), fill, o); },
    blob(pts, fill, o) { C.path(smooth(pts), fill, o); },
    ellipse(x, y, rx, ry, fill, o) {
      o = o || {};
      const rot = (o.rot || 0) * f;
      const a = X(x), b = Y(y), RX = rx * h, RY = ry * h;
      grow(a, b, Math.max(RX, RY) + ow / 2);
      out.push(`<ellipse cx="${fmt(a)}" cy="${fmt(b)}" rx="${fmt(RX)}" ry="${fmt(RY)}"${rot ? ` transform="rotate(${fmt(rot)} ${fmt(a)} ${fmt(b)})"` : ''}${st(o, fill)}/>`);
    },
    // 굵은 외곽선 + 평면색 팔다리 (관절은 둥글게)
    limb(pts, w, fill, o) {
      o = o || {};
      const pp = pts.map((p) => P(p[0], p[1], w / 2)).join(' ');
      if (o.stroke !== false) out.push(`<polyline points="${pp}" fill="none" stroke="${INK}" stroke-width="${fmt(w * h + 2 * ow)}" stroke-linecap="round" stroke-linejoin="round"/>`);
      out.push(`<polyline points="${pp}" fill="none" stroke="${fill}" stroke-width="${fmt(w * h)}" stroke-linecap="round" stroke-linejoin="round"/>`);
    },
    line(pts, w, col) { out.push(`<polyline points="${pts.map((p) => P(p[0], p[1])).join(' ')}" fill="none" stroke="${col || INK}" stroke-width="${fmt(w)}" stroke-linecap="round" stroke-linejoin="round"/>`); },
    raw(s) { out.push(s); }
  };
  return C;
}
// 닫힌 매끈한 곡선(Catmull-Rom → 베지에)
function smooth(pts) {
  const n = pts.length, cmds = [['M', pts[0][0], pts[0][1]]];
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    cmds.push(['C', p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]]);
  }
  cmds.push(['Z']);
  return cmds;
}
const arcPts = (cx, cy, rx, ry, a0, a1, n, wob) => {   // 수학 각도(위가 +), y 는 아래가 +
  const L = [];
  for (let i = 0; i <= n; i++) {
    const a = rad(a0 + (a1 - a0) * i / n), k = wob ? (i % 2 ? 1 + wob : 1) : 1;
    L.push([cx + rx * k * Math.cos(a), cy - ry * k * Math.sin(a)]);
  }
  return L;
};
const tr = (L, dx, dy) => L.map((p) => [p[0] + dx, p[1] + dy]);
const mirror = (L) => L.map((p) => [-p[0], p[1]]).reverse();

// ---------- 3. 머리카락 ----------
// 반환: {back: [모양...], front: [모양...]}  모양 = {pts, sharp} 또는 {ell:[x,y,rx,ry,rot], fill}
function hairShapes(A, RO, backView) {
  const R = RO.R, T = RO.T, hc = A.hairColor, st = A.hair;
  const skull = (ex, ey, wob, n) => arcPts(0, -.02, R + ex, T + ey, 192, -12, n || 12, wob);
  const back = [], front = [];
  const add = (L, pts, extra) => L.push(Object.assign({ pts, fill: hc }, extra || {}));
  if (backView) {
    if (st === 'bald') {
      add(front, [[-R - .01, -.12], [-R * .7, .1], [0, .16], [R * .7, .1], [R + .01, -.12], [R + .03, .2], [R * .6, .36], [0, .4], [-R * .6, .36], [-R - .03, .2]]);
      return { back, front };
    }
    const wob = st === 'curly' ? .06 : 0, spiky = st === 'spiky';
    let nape = [[R + .03, .26], [R * .55, .36], [0, .38], [-R * .55, .36], [-R - .03, .26]];
    if (st === 'bob') nape = [[R + .1, .38], [R * .5, .44], [-R * .5, .44], [-R - .1, .38]];
    if (st === 'long') nape = [[R + .14, .95], [R * .4, 1.02], [-R * .4, 1.02], [-R - .14, .95]];
    const top = skull(st === 'buzz' ? .02 : .05, st === 'buzz' ? .03 : .07, wob || (spiky ? .14 : 0), spiky ? 14 : 16);
    add(front, top.concat(nape), { sharp: spiky });
    if (st === 'ponytail') add(front, [[-.1, -.1], [.1, -.1], [.14, .35], [.06, .82], [-.06, .82], [-.14, .35]]);
    if (st === 'pigtails') { add(front, [[R - .05, .0], [R + .3, .25], [R + .16, .66], [R + .02, .3]]); add(front, mirror([[R - .05, .0], [R + .3, .25], [R + .16, .66], [R + .02, .3]])); }
    if (st === 'bun') front.push({ ell: [0, -T + .02, .2, .19], fill: hc });
    if (st === 'ponytail') front.push({ ell: [0, -.1, .07, .05], fill: A.tie });
    return { back, front };
  }
  // 앞모습
  switch (st) {
    case 'short': {
      const u = RO.kid ? 0 : .08;   // 어른은 이마를 더 드러낸다
      add(front, skull(.05, .07).concat([[R + .03, .1 - u * 1.5], [R - .03, .1 - u * 1.5], [R - .04, -.12 - u], [R * .6, -.22 - u], [R * .2, -.18 - u], [-R * .2, -.23 - u], [-R * .6, -.19 - u], [-R + .04, -.12 - u], [-R + .03, .1 - u * 1.5], [-R - .03, .1 - u * 1.5]]));
      break;
    }
    case 'sidepart': {
      const u = RO.kid ? 0 : .06;
      add(front, skull(.06, .08).concat([[R + .03, .08 - u], [R - .03, .08 - u], [R - .05, -.16 - u], [R * .55, -.3 - u * .5], [R * .1, -.3 - u * .5], [-R * .3, -.2 - u], [-R * .7, -.1 - u], [-R + .03, .0 - u], [-R + .03, .08 - u], [-R - .03, .08 - u]]));
      break;
    }
    case 'buzz':
      add(front, skull(.02, .035).concat([[R + .01, -.02], [R - .03, -.02], [R - .06, -.2], [R * .5, -.31], [-R * .5, -.31], [-R + .06, -.2], [-R + .03, -.02], [-R - .01, -.02]]));
      break;
    case 'spiky':
      add(front, skull(.04, .06, .16, 14).concat([[R + .03, .06], [R - .03, .06], [R - .04, -.12], [R * .6, -.24], [R * .38, -.13], [R * .12, -.25], [-R * .14, -.14], [-R * .4, -.25], [-R * .66, -.15], [-R + .04, -.12], [-R + .03, .06], [-R - .03, .06]]), { sharp: true });
      break;
    case 'curly':
      add(front, skull(.08, .09, .07, 18).concat([[R + .07, .14], [R - .02, .1], [R - .04, -.1], [R * .55, -.2], [0, -.17], [-R * .55, -.2], [-R + .04, -.1], [-R + .02, .1], [-R - .07, .14]]));
      break;
    case 'bob':
      add(back, arcPts(0, -.02, R + .11, T + .1, 200, -20, 12).concat([[R + .12, .4], [R * .45, .44], [-R * .45, .44], [-R - .12, .4]]));
      add(front, skull(.07, .09).concat([[R + .1, .34], [R - .01, .34], [R - .03, .0], [R * .6, -.13], [0, -.12], [-R * .6, -.13], [-R + .03, .0], [-R + .01, .34], [-R - .1, .34]]));
      break;
    case 'long':
      add(back, arcPts(0, -.02, R + .12, T + .1, 205, -25, 12).concat([[R + .2, .95], [R * .3, 1.02], [-R * .3, 1.02], [-R - .2, .95]]));
      add(front, skull(.07, .09).concat([[R + .1, .5], [R - .01, .45], [R - .02, .02], [R * .6, -.22], [R * .15, -.36], [0, -T + .1], [-R * .15, -.36], [-R * .6, -.22], [-R + .02, .02], [-R + .01, .45], [-R - .1, .5]]));
      break;
    case 'ponytail':
      add(back, [[-R * .3, -T + .02], [-R - .14, -.3], [-R - .34, .05], [-R - .3, .5], [-R - .2, .66], [-R - .12, .3], [-R * .5, -.1]]);
      add(front, skull(.06, .08).concat([[R + .03, .1], [R - .03, .1], [R - .04, -.12], [R * .45, -.25], [-R * .05, -.17], [-R * .5, -.22], [-R + .04, -.1], [-R + .03, .1], [-R - .03, .1]]));
      front.push({ ell: [-R - .08, -.3, .07, .05, -40], fill: A.tie, late: true });
      break;
    case 'pigtails': {
      const tail = [[R - .04, -.08], [R + .3, .18], [R + .2, .62], [R + .1, .58], [R + .02, .25]];
      add(back, tail); add(back, mirror(tail));
      add(front, skull(.06, .08).concat([[R + .04, .08], [R - .03, .08], [R - .03, -.08], [R * .5, -.2], [R * .1, -.3], [0, -T + .12], [-R * .1, -.3], [-R * .5, -.2], [-R + .03, -.08], [-R + .03, .08], [-R - .04, .08]]));
      front.push({ ell: [R + .06, -.06, .06, .06], fill: A.tie, late: true });
      front.push({ ell: [-R - .06, -.06, .06, .06], fill: A.tie, late: true });
      break;
    }
    case 'bun':
      back.push({ ell: [0, -T - .1, .19, .17], fill: hc });
      add(front, skull(.03, .045).concat([[R + .02, .02], [R - .03, .02], [R - .06, -.18], [R * .5, -.31], [.04, -.28], [-.04, -.28], [-R * .5, -.31], [-R + .06, -.18], [-R + .03, .02], [-R - .02, .02]]));
      break;
    case 'bald':
      front.push({ ell: [R - .02, -.0, .085, .19, 8], fill: hc });
      front.push({ ell: [-R + .02, -.0, .085, .19, -8], fill: hc });
      break;
  }
  return { back, front };
}
function drawShapes(C, L, hx, cy) {
  L.forEach((s) => {
    if (s.ell) { const e = s.ell; C.ellipse(hx + e[0], cy + e[1], e[2], e[3], s.fill, { rot: e[4] || 0 }); return; }
    const pts = tr(s.pts, hx, cy);
    if (s.sharp) C.poly(pts, s.fill); else C.blob(pts, s.fill);
  });
}

// ---------- 4. 물건 ----------
function drawItem(C, A, kind, x, y, s) {
  const ic = A.itemColor;
  if (kind === 'book') {
    C.poly([[x - .32 * s, y - .25 * s], [x + .32 * s, y - .25 * s], [x + .32 * s, y + .25 * s], [x - .32 * s, y + .25 * s]], ic);
    C.poly([[x - .26 * s, y - .19 * s], [x + .02 * s, y - .19 * s], [x + .02 * s, y - .03 * s], [x - .26 * s, y - .03 * s]], '#ffffff', { sw: C.ow * .7 });
    C.line([[x + .22 * s, y - .25 * s], [x + .22 * s, y + .25 * s]], C.ow * .8);
  } else if (kind === 'ball') {
    C.ellipse(x, y, .3 * s, .3 * s, ic);
    C.path([['M', x - .3 * s, y], ['Q', x, y + .12 * s, x + .3 * s, y]], 'none', { sw: C.ow * .8 });
    C.path([['M', x, y - .3 * s], ['Q', x - .1 * s, y, x, y + .3 * s]], 'none', { sw: C.ow * .8 });
  } else if (kind === 'box') {
    C.poly([[x - .3 * s, y - .28 * s], [x + .3 * s, y - .28 * s], [x + .3 * s, y + .28 * s], [x - .3 * s, y + .28 * s]], ic);
    C.poly([[x - .06 * s, y - .28 * s], [x + .06 * s, y - .28 * s], [x + .06 * s, y + .28 * s], [x - .06 * s, y + .28 * s]], '#ffffff', { sw: C.ow * .7 });
  } else if (kind === 'balloon') {
    C.line([[x, y], [x + .05, y - .45], [x - .03, y - .85]], C.ow * .7);
    C.ellipse(x - .03, y - 1.2, .3, .36, ic);
    C.ellipse(x - .12, y - 1.32, .06, .09, '#ffffff', { stroke: false, opacity: .55 });
    C.poly([[x - .07, y - .82], [x + .01, y - .82], [x - .03, y - .87]], ic, { sw: C.ow * .7 });
  } else if (kind === 'flag') {
    C.line([[x, y + .2], [x, y - .95]], C.ow * 1.3, '#8a5830');
    C.poly([[x, y - .95], [x + .5, y - .8], [x, y - .62]], ic);
  } else if (kind === 'bag') {
    C.path([['M', x - .12, y + .02], ['Q', x, y - .16, x + .12, y + .02]], 'none', { sw: C.ow * 1.2 });
    C.poly([[x - .22, y + .02], [x + .22, y + .02], [x + .25, y + .38], [x - .25, y + .38]], ic);
  }
}

// ---------- 5. 사람 한 명 ----------
function draw(cx, by, opts) {
  opts = opts || {};
  const A = resolve(opts);
  const RO = ROLE[A.role];
  const PS = Object.assign({}, POSE[A.pose]);
  if (A.pose === 'hold' && (A.item === 'balloon' || A.item === 'flag')) { PS.armF = [160, 172]; PS.armB = [-9, -4]; }
  if (A.pose === 'hold' && A.item === 'bag') { PS.armF = [8, 3]; PS.armB = [-9, -4]; }
  const H = +(opts.height || 100), h = H / RO.heads, f = A.facing;
  const ow = Math.max(1.1, Math.min(2.3, h * .075));
  const side = !!PS.side, lean = PS.lean || 0;
  const { cy, R, T, B, shY, hipY, hipX: hx0, legW, armW } = RO;
  const hipX = side ? hx0 * .6 : hx0;
  const sw = side ? RO.sw * .9 : RO.sw;
  const LN = (x, y) => [x + lean * (hipY - y), y];         // 상체 기울이기
  // 다리
  const leg = (hip, a) => {
    const k = [hip[0] + RO.thigh * Math.sin(rad(a[0])), hip[1] + RO.thigh * Math.cos(rad(a[0]))];
    const an = [k[0] + RO.shin * Math.sin(rad(a[1])), k[1] + RO.shin * Math.cos(rad(a[1]))];
    return { hip, k, an, a2: a[1] };
  };
  const legB = leg([-hipX, hipY], PS.legB), legF = leg([hipX, hipY], PS.legF);
  const shoeRx = legW * (RO.kid ? .66 : .74), shoeRy = legW * (RO.kid ? .36 : .34);
  const shoe = (L, outward) => {
    if (!side) return { x: L.an[0] + outward * .025, y: L.an[1] + .06, rot: 0, bot: L.an[1] + .06 + shoeRy };
    const t = rad(L.a2), d = [Math.sin(t), Math.cos(t)], toe = [Math.cos(t), -Math.sin(t)];
    const x = L.an[0] + toe[0] * shoeRx * .45 + d[0] * .05, y = L.an[1] + toe[1] * shoeRx * .45 + d[1] * .05;
    const rot = Math.atan2(toe[1], toe[0]) * 180 / Math.PI;
    const ext = Math.sqrt(Math.pow(shoeRx * Math.sin(rad(rot)), 2) + Math.pow(shoeRy * Math.cos(rad(rot)), 2));
    return { x, y, rot, bot: y + ext };
  };
  const shB = shoe(legB, -1), shF = shoe(legF, 1);
  const footY = Math.max(shB.bot, shF.bot);
  const C = canvas(cx, by, h, f, footY, ow);
  const sk = A.skin, skLine = mix(sk, '#8a4a2a', .45);
  C.section('ground');
  // 그림자
  C.ellipse((legB.an[0] + legF.an[0]) / 2, footY, Math.max(.5, Math.abs(legF.an[0] - legB.an[0]) / 2 + .35), .09, '#000', { stroke: false, opacity: .08 });
  // 의자(앉기)
  if (PS.seat && opts.seat !== false) {
    const sy = hipY + legW * .5, sx0 = -.45, sx1 = .5;
    C.limb([[sx0 + .08, sy], [sx0 + .12, footY]], .09, '#b87d4b');
    C.limb([[sx1 - .08, sy], [sx1 - .12, footY]], .09, '#b87d4b');
    C.poly([[sx0, sy], [sx1, sy], [sx1, sy + .13], [sx0, sy + .13]], '#e0b088');
  }
  // 머리 위치
  const head = LN(0, cy), hxp = head[0], hyp = head[1];
  const HS = hairShapes(A, RO, A.back);
  C.section('hairback');
  if (!A.back) drawShapes(C, HS.back, hxp, hyp);
  // 팔 계산
  const shJ = (s) => { const p = LN(s * (sw - .11), shY + .13); return p; };
  const arm = (s, a) => {
    const sp = shJ(s), e = [sp[0] + RO.up * Math.sin(rad(a[0])), sp[1] + RO.up * Math.cos(rad(a[0]))];
    const w = [e[0] + RO.fore * Math.sin(rad(a[1])), e[1] + RO.fore * Math.cos(rad(a[1]))];
    return { sp, e, w, a2: a[1] };
  };
  const aB = arm(-1, PS.armB), aF = arm(1, PS.armF);
  const drawArm = (a) => {
    const pts = [a.sp, a.e, a.w];
    if (A.sleeve === 'long' || A.top === 'cardigan') {
      C.limb(pts, armW * 1.12, A.top === 'cardigan' ? A.topColor : A.topColor);
    } else {
      C.limb(pts, armW, sk);
      const t = .42, m = [a.sp[0] + (a.e[0] - a.sp[0]) * t, a.sp[1] + (a.e[1] - a.sp[1]) * t];
      C.limb([a.sp, m], armW * 1.38, A.top === 'dress' ? A.topColor : A.topColor);
    }
  };
  const drawHand = (a, open) => {
    const t = rad(a.a2), d = [Math.sin(t), Math.cos(t)];
    const hr = RO.hand * (open ? 1.15 : 1);
    const x = a.w[0] + d[0] * hr * .55, y = a.w[1] + d[1] * hr * .55;
    const rot = -a.a2;
    if (open) C.ellipse(x - d[1] * hr * .7 * -1, y + d[0] * hr * .7 * -1, hr * .35, hr * .55, sk, { rot: rot + 35 });
    C.ellipse(x, y, hr * .9, hr * 1.12, sk, { rot });
  };
  // 뒤쪽 팔(옆 자세에서 몸 뒤)
  const noArms = !!opts.noArms;
  C.section('arms');
  if (side && !noArms) { drawArm(aB); drawHand(aB); }
  C.section('legs');
  // 엉덩이(바지)
  const hw = hipX + legW / 2 + (RO.sex === 'f' && !RO.kid ? .07 : .04);
  const pantsLike = A.bottom === 'pants' || A.bottom === 'shorts';
  if (pantsLike) C.path([['M', -hw, hipY - .22], ['L', hw, hipY - .22], ['L', hw + .01, hipY + .06], ['Q', hipX * .4, hipY + .2, 0, hipY + .2], ['Q', -hipX * .4, hipY + .2, -hw - .01, hipY + .06], ['Z']], A.botColor);
  // 다리
  [legB, legF].forEach((L) => {
    const pts = [L.hip, L.k, L.an];
    const along = (t) => t <= .5 ? [L.hip[0] + (L.k[0] - L.hip[0]) * t * 2, L.hip[1] + (L.k[1] - L.hip[1]) * t * 2] : [L.k[0] + (L.an[0] - L.k[0]) * (t - .5) * 2, L.k[1] + (L.an[1] - L.k[1]) * (t - .5) * 2];
    if (A.bottom === 'pants') C.limb(pts, legW * 1.05, A.botColor);
    else {
      C.limb(pts, legW * .92, sk);
      if (A.sock && RO.kid) C.limb([along(.86), L.an], legW * .96, A.sock);
      if (A.bottom === 'shorts') C.limb([L.hip, along(.3)], legW * 1.25, A.botColor);
    }
  });
  // 신발
  [[shB, legB], [shF, legF]].forEach(([s]) => C.ellipse(s.x, s.y, shoeRx, shoeRy, A.shoes, { rot: s.rot }));
  // 치마
  const skirtTop = hipY - .28;
  if (A.bottom === 'skirt' || A.bottom === 'longskirt' || A.top === 'dress') {
    const len = A.bottom === 'longskirt' ? RO.thigh + RO.shin * .7 : (RO.kid ? .62 : RO.thigh * .85);
    const bot = hipY + len - (side ? .05 : 0), top = A.top === 'dress' ? RO.waist : skirtTop;
    const wTop = hw - .02, wBot = hw + .1 + len * .22;
    const sc = A.top === 'dress' ? A.topColor : A.botColor;
    if (PS.seat) {
      // 앉으면 치마가 넓적다리 위를 덮는다
      const kx = Math.max(legF.k[0], legB.k[0]) + legW * .55, ky = hipY - legW * .6;
      const drop = A.bottom === 'longskirt' ? RO.shin * .75 : (RO.kid ? .08 : .2);
      C.path([['M', -wTop, top], ['L', wTop, top], ['Q', kx * .6, ky - .05, kx, ky], ['L', kx + .06, hipY + legW * .5 + drop], ['Q', kx * .5, hipY + legW * .7 + drop, -hw - .06, hipY + .3], ['Z']], sc);
    } else C.path([['M', -wTop, top], ['L', wTop, top], ['L', wBot, bot - .04], ['Q', 0, bot + .06, -wBot, bot - .04], ['Z']], sc);
  }
  C.section('body');
  // 목
  const nw = RO.neck;
  C.poly([LN(-nw, cy + .3), LN(nw, cy + .3), LN(nw, shY + .08), LN(-nw, shY + .08)], sk);
  // 몸통
  const ww = RO.sex === 'f' && !RO.kid ? sw * .74 : sw * .88;
  const hem = A.top === 'dress' ? RO.waist + .06 : hipY + (pantsLike ? .08 : .04);
  const hwT = A.top === 'dress' ? ww : Math.max(hw + .02, RO.sex === 'm' ? sw * .7 : 0);
  const top = shY;
  const tp = [['M', ...LN(-nw - .05, top)], ['L', ...LN(nw + .05, top)], ['C', ...LN(sw - .14, top), ...LN(sw, top + .02), ...LN(sw + .01, top + .2)],
    ['L', ...LN(ww, RO.waist)], ['L', ...LN(hwT, hem)], ['Q', ...LN(0, hem + .04), ...LN(-hwT, hem)], ['L', ...LN(-ww, RO.waist)],
    ['L', ...LN(-sw - .01, top + .2)], ['C', ...LN(-sw, top + .02), ...LN(-sw + .14, top), ...LN(-nw - .05, top)], ['Z']];
  C.path(tp, A.topColor);
  // 옷 세부
  if (!A.back) {
    if (A.top === 'collar') {
      C.path([['M', ...LN(-nw - .03, top - .005)], ['L', ...LN(0, top + .2)], ['L', ...LN(nw + .03, top - .005)], ['Z']], sk, { stroke: false });
      const fl = mix(A.topColor, '#ffffff', .55);
      C.poly([LN(-nw - .06, top - .03), LN(-.015, top + .2), LN(-nw - .15, top + .13)], fl, { sw: ow * .8 });
      C.poly([LN(nw + .06, top - .03), LN(.015, top + .2), LN(nw + .15, top + .13)], fl, { sw: ow * .8 });
      C.line([LN(0, top + .22), LN(0, hem - .05)].map((p) => p), ow * .6, mix(A.topColor, INK, .45));
    } else if (A.top === 'cardigan') {
      C.path([['M', ...LN(-nw - .06, top - .005)], ['L', ...LN(0, top + .42)], ['L', ...LN(nw + .06, top - .005)], ['Z']], '#ffffff', { sw: ow * .8 });
      C.path([['M', ...LN(-nw - .01, top - .005)], ['Q', ...LN(0, top + .12), ...LN(nw + .01, top - .005)], ['Z']], sk, { stroke: false });
      C.line([LN(0, top + .42), LN(0, hem)], ow * .8);
      [.55, .8, 1.05].forEach((t) => { const p = LN(.06, top + t); if (p[1] < hem - .05) C.ellipse(p[0], p[1], .035, .035, mix(A.topColor, INK, .5), { stroke: false }); });
    } else {
      C.path([['M', ...LN(-nw - .03, top - .005)], ['Q', ...LN(0, top + .15), ...LN(nw + .03, top - .005)], ['Z']], sk, { stroke: false });
      C.path([['M', ...LN(-nw - .03, top)], ['Q', ...LN(0, top + .15), ...LN(nw + .03, top)]], 'none', { sw: ow * .85 });
    }
    if (A.top === 'dress') C.line([LN(-ww + .02, RO.waist), LN(ww - .02, RO.waist)], ow * .7, mix(A.topColor, INK, .35));
    if (A.bag) {
      C.limb([LN(-(sw - .2), top + .02), LN(-(sw - .22), top + .62)], .07, A.bagColor);
      C.limb([LN(sw - .2, top + .02), LN(sw - .22, top + .62)], .07, A.bagColor);
    }
  } else {
    if (A.bag) {
      const p0 = LN(-sw * .72, top + .16), p1 = LN(sw * .72, hipY - .12);
      C.path([['M', p0[0] + .1, p0[1]], ['L', p1[0] - .1, p0[1]], ['Q', p1[0], p0[1], p1[0], p0[1] + .1], ['L', p1[0], p1[1] - .08], ['Q', p1[0], p1[1], p1[0] - .1, p1[1]],
        ['L', p0[0] + .1, p1[1]], ['Q', p0[0], p1[1], p0[0], p1[1] - .08], ['L', p0[0], p0[1] + .1], ['Q', p0[0], p0[1], p0[0] + .1, p0[1]], ['Z']], A.bagColor);
      const q0 = LN(-sw * .45, (top + hipY) / 2 + .12), q1 = LN(sw * .45, hipY - .22);
      C.poly([[q0[0], q0[1]], [q1[0], q0[1]], [q1[0], q1[1]], [q0[0], q1[1]]], mix(A.bagColor, '#ffffff', .3), { sw: ow * .8 });
    }
  }
  C.section('arms');
  // 앞 팔
  const fronts = side ? [aF] : [aB, aF];
  if (!noArms) fronts.forEach(drawArm);
  // 물건
  if (A.item) {
    if (A.item === 'balloon' || A.item === 'flag') drawItem(C, A, A.item, aF.w[0], aF.w[1] - .02, 1);
    else if (A.item === 'bag') drawItem(C, A, 'bag', aF.w[0] + .02, aF.w[1] + .06, 1);
    else { const mx = (aB.w[0] + aF.w[0]) / 2, my = (aB.w[1] + aF.w[1]) / 2; drawItem(C, A, A.item, mx, my + .02, RO.kid ? 1 : 1.1); }
  }
  if (!noArms) fronts.forEach((a) => drawHand(a, PS.open && a === aF));
  C.section('head');
  // 머리
  const ear = (s) => C.ellipse(hxp + s * (R - .015), hyp + .07, .075, .105, sk);
  if (side && !A.back) ear(-1); else { ear(-1); ear(1); }
  // 얼굴 윤곽(턱이 조금 좁은 달걀꼴)
  const face = [];
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2, s = Math.sin(a);
    const x = R * Math.cos(a) * (s > 0 ? 1 - RO.chin * s * s : 1), y = s > 0 ? B * s : T * s;
    face.push([hxp + x, hyp + y]);
  }
  C.blob(face, sk);
  if (A.back) {
    drawShapes(C, HS.front, hxp, hyp);
    if (A.hat) C.blob(tr(arcPts(0, -.04, R + .07, T + .11, 186, -6, 10).concat([[R + .07, -.06], [0, -.1], [-R - .07, -.06]]), hxp, hyp), A.hatColor);
  } else {
    const dx = side ? .07 : 0, big = h >= 14;
    const ex = RO.kid ? .155 : .135, ey = RO.kid ? .06 : .05, er = RO.kid ? .048 : .04;
    [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * ex, hyp + ey, er, er * 1.25, INK, { stroke: false }));
    if (big) [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * ex + .015, hyp + ey - .02, er * .35, er * .35, '#ffffff', { stroke: false }));
    if (h >= 18) [-1, 1].forEach((s) => C.path([['M', hxp + dx + s * (ex - .07), hyp + ey - .13], ['Q', hxp + dx + s * ex, hyp + ey - .17, hxp + dx + s * (ex + .07), hyp + ey - .12]], 'none', { sw: Math.max(.8, h * .032), stroke: mix(A.hairColor, INK, .3) }));
    if (big) C.path([['M', hxp + dx + .005, hyp + .14], ['Q', hxp + dx + .04, hyp + .2, hxp + dx - .01, hyp + .215]], 'none', { sw: Math.max(.8, h * .028), stroke: skLine });
    C.path([['M', hxp + dx - .075, hyp + .285], ['Q', hxp + dx, hyp + .34, hxp + dx + .075, hyp + .285]], 'none', { sw: Math.max(.9, h * .034), stroke: '#a3463c' });
    if (RO.kid) [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * .25, hyp + .2, .07, .045, '#ff8f8f', { stroke: false, opacity: .3 }));
    if (A.role === 'grandpa' || A.role === 'grandma') [-1, 1].forEach((s) => C.path([['M', hxp + dx + s * .2, hyp + .2], ['Q', hxp + dx + s * .17, hyp + .25, hxp + dx + s * .12, hyp + .3]], 'none', { sw: Math.max(.7, h * .022), stroke: skLine }));
    drawShapes(C, HS.front.filter((s) => !s.late), hxp, hyp);
    drawShapes(C, HS.front.filter((s) => s.late), hxp, hyp);
    if (A.hat) {
      const hc = A.hatColor;
      C.blob(tr(arcPts(0, -.04, R + .07, T + .11, 186, -6, 10).concat([[R + .07, -.1], [R * .4, -.16], [-R * .4, -.16], [-R - .07, -.1]]), hxp, hyp), hc);
      C.ellipse(hxp + (side ? .2 : 0), hyp - .15, side ? R * .8 : R * .92, .075, mix(hc, INK, .25));
      C.ellipse(hxp, hyp - T - .1, .05, .04, mix(hc, INK, .25), { stroke: false });
    }
    if (A.glasses && h >= 10) {
      const gr = RO.kid ? .11 : .1;
      [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * ex, hyp + ey, gr, gr * .85, 'none', { sw: Math.max(.9, h * .03) }));
      C.line([[hxp + dx - ex + gr, hyp + ey], [hxp + dx + ex - gr, hyp + ey]], Math.max(.9, h * .03));
    }
  }
  // 부분만 그리기: part = 'full'(기본) | 'bust'(머리+몸통) | 'head'(머리만)
  const part = opts.part || 'full';
  const allow = { full: null, bust: { hairback: 1, body: 1, arms: 1, head: 1 }, head: { hairback: 1, head: 1 } }[part];
  let cur = 'ground', body = '';
  C.out.forEach((e) => { if (e.charCodeAt(0) === 1) { cur = e.slice(1); return; } if (!allow || allow[cur]) body += e; });
  let box = C.box;
  if (allow) {
    box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    Object.keys(allow).forEach((k) => { const b = C.boxes[k]; if (b) { box.x0 = Math.min(box.x0, b.x0); box.y0 = Math.min(box.y0, b.y0); box.x1 = Math.max(box.x1, b.x1); box.y1 = Math.max(box.y1, b.y1); } });
  }
  return { svg: `<g class="person" data-role="${A.role}" data-pose="${A.pose}">${body}</g>`, box, attrs: A, height: H,
    joints: { shoulderF: [C.X(aF.sp[0]), C.Y(aF.sp[1])], shoulderB: [C.X(aB.sp[0]), C.Y(aB.sp[1])], handF: [C.X(aF.w[0]), C.Y(aF.w[1])], handB: [C.X(aB.w[0]), C.Y(aB.w[1])],
      head: [C.X(hxp), C.Y(hyp)], armWidth: armW * h, outline: ow } };
}
function person(cx, by, opts) { return draw(cx, by, opts).svg; }
// 머리(얼굴)만 또는 상반신만: (cx, cy) = 얼굴 가운데, size = 얼굴 높이(px)
function head(cx, cy, opts) {
  opts = opts || {};
  const A = resolve(opts), RO = ROLE[A.role];
  const o = Object.assign({ part: 'head' }, opts, { height: (opts.size || 36) / (RO.T + RO.B) * RO.heads });
  const d0 = draw(0, 0, o);
  return draw(cx - d0.joints.head[0], cy - d0.joints.head[1], o).svg;
}
function describe(opts) {
  const A = resolve(opts);
  return { role: A.role, pose: A.pose, hair: A.hair, top: A.top, bottom: A.bottom, glasses: A.glasses, bag: A.bag, item: A.item, back: A.back };
}
function heightFor(role, childPx) { return childPx * (REL[ROLE_KO[role] || role] || 1); }

// ---------- 6. 글자 ----------
function label(t, x, y, size) {
  if (typeof FIGSTYLE !== 'undefined' && FIGSTYLE.text) return FIGSTYLE.text(String(t), x, y, { fontSize: size });
  const e = String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<text x="${fmt(x)}" y="${fmt(y)}" font-size="${size}" text-anchor="middle" dominant-baseline="central" fill="#000000" font-family="'Malgun Gothic', sans-serif">${e}</text>`;
}

// ---------- 7. 한 줄 배치(겹치지 않게) ----------
function row(list, o) {
  o = o || {};
  const n = typeof list === 'number' ? list : list.length;
  const H0 = o.height || 90, roles = o.roles;
  const items = [];
  let prev = [];
  for (let i = 0; i < n; i++) {
    const base = typeof list === 'number' ? {} : (list[i] || {});
    let it, A;
    // 이웃(앞 두 명)과 머리 모양·윗옷 색·역할이 겹치지 않게 seed 를 골라 다양하게
    for (let t = 0; t < 12; t++) {
      it = Object.assign({ seed: 'r' + (o.seed == null ? 1 : o.seed) + '-' + i + '-' + t }, o.pose ? { pose: o.pose } : {}, o.facing != null ? { facing: o.facing } : {},
        roles ? { role: roles[i % roles.length] } : {}, o.item ? { item: o.item } : {}, o.labels && o.labels[i] != null ? { name: o.labels[i] } : {}, base);
      A = resolve(it);
      if (base.seed != null) break;
      if (!prev.some((p) => p.hair === A.hair || p.topColor === A.topColor) && !(prev[0] && prev[0].role === A.role && t < 4 && !roles)) break;
    }
    items.push(it); prev = [A].concat(prev).slice(0, 2);
  }
  const relH = (it) => it.height || H0 * (o.sameHeight ? 1 : (REL[ROLE_KO[it.role] || it.role] || 1));
  const measure = (k) => items.map((it) => { const d = draw(0, 0, Object.assign({}, it, { height: relH(it) * k })); return d.box; });
  let k = 1, B = measure(1);
  const wsum = (bx) => bx.reduce((s, b) => s + (b.x1 - b.x0), 0);
  const avail = o.x1 != null && o.x0 != null ? o.x1 - o.x0 : Infinity;
  const fsL = o.labelSize || Math.max(12, Math.min(18, H0 * .2));
  // 이름표가 서로 닿지 않을 만큼 사이를 둔다(한글 한 자 ≈ 글자 크기)
  const labelGap = (bx) => {
    if (!o.labels) return 0;
    let g = 0;
    for (let i = 0; i + 1 < n; i++) {
      const need = (String(o.labels[i] || '').length + String(o.labels[i + 1] || '').length) * fsL * .5 + fsL * .4;
      g = Math.max(g, need - ((bx[i].x1 - bx[i].x0) + (bx[i + 1].x1 - bx[i + 1].x0)) / 2);
    }
    return g;
  };
  let gap0 = Math.max(o.gap != null ? o.gap : H0 * .06, labelGap(B));
  let total = wsum(B) + gap0 * (n - 1);
  for (let it = 0; it < 3 && total > avail; it++) {
    k *= (avail - gap0 * (n - 1)) / wsum(B); B = measure(k);
    gap0 = Math.max(o.gap != null ? o.gap : H0 * .06, labelGap(B)); total = wsum(B) + gap0 * (n - 1);
  }
  let gap = gap0;
  if (isFinite(avail) && total < avail && n > 1 && o.spread !== false) {
    const extra = Math.min((avail - total) / (n - 1), (o.maxGap != null ? o.maxGap : H0 * .45) - gap0);
    if (extra > 0) { gap += extra; total += extra * (n - 1); }
  }
  let x = isFinite(avail) ? o.x0 + (o.align === 'left' ? 0 : (avail - total) / 2) : (o.x0 || 0);
  const by = o.by || 0, xs = [], boxes = [];
  let out = '';
  items.forEach((it, i) => {
    const cxp = x - B[i].x0;
    const d = draw(cxp, by, Object.assign({}, it, { height: relH(it) * k }));
    out += d.svg; xs.push(cxp); boxes.push(d.box);
    x += (B[i].x1 - B[i].x0) + gap;
  });
  if (o.labels) {
    const fs = fsL;
    const top = Math.min.apply(null, boxes.map((b) => b.y0));
    o.labels.forEach((t, i) => { if (t != null && t !== '' && i < n) out += label(t, xs[i], o.labelPos === 'above' ? top - fs * .75 : by + fs * .95, fs); });
  }
  return { svg: out, xs, height: H0 * k, scale: k, boxes, width: total, gap };
}

// ---------- 8. 독립 svg ----------
function wrap(inner, box, pad) {
  const x0 = box.x0 - pad, y0 = box.y0 - pad, w = box.x1 - box.x0 + 2 * pad, hh = box.y1 - box.y0 + 2 * pad;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fmt(x0)} ${fmt(y0)} ${fmt(w)} ${fmt(hh)}" width="${fmt(w)}" height="${fmt(hh)}"><rect x="${fmt(x0)}" y="${fmt(y0)}" width="${fmt(w)}" height="${fmt(hh)}" fill="#ffffff"/>${inner}</svg>`;
}
function svg(opts, o) {
  o = o || {};
  const d = draw(0, 0, Object.assign({}, opts, { height: o.height || opts.height || 160 }));
  return wrap(d.svg, d.box, o.pad != null ? o.pad : 8);
}
function queueScene(o) {
  o = o || {};
  const H = o.height || 100, n = o.count || 5;
  const r = row(n, Object.assign({}, o, { by: 0, x0: 0 }));
  const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  r.boxes.forEach((b) => { box.x0 = Math.min(box.x0, b.x0); box.y0 = Math.min(box.y0, b.y0); box.x1 = Math.max(box.x1, b.x1); box.y1 = Math.max(box.y1, b.y1); });
  if (o.labels) box.y1 = Math.max(box.y1, H * .45);
  let bg = '';
  if (o.ground) bg = `<rect x="${fmt(box.x0 - 14)}" y="${fmt(-H * .08)}" width="${fmt(box.x1 - box.x0 + 28)}" height="${fmt(H * .2)}" rx="8" fill="#a6e3a1"/>`;
  return wrap(bg + r.svg, box, 12);
}

// ---------- 9. 손·팔 조각 (식탁 장면 등) ----------
function hand(x, y, o) {
  o = o || {};
  // size = 손바닥 폭(px). (x,y) = 손목. angle 0 이면 손가락이 위로.
  const sz = o.size || 14, sk = o.skin || SKINS[1], ow = o.sw || Math.max(1.1, Math.min(2.2, sz * .07)), a = o.angle || 0;
  const tf = (px, py) => { const c = Math.cos(rad(a)), s = Math.sin(rad(a)); return [x + px * c - py * s, y + px * s + py * c]; };
  const P = (px, py) => { const p = tf(px, py); return fmt(p[0]) + ',' + fmt(p[1]); };
  const finger = (p0, p1, w) => `<polyline points="${P(...p0)} ${P(...p1)}" fill="none" stroke="${INK}" stroke-width="${fmt(w + 2 * ow)}" stroke-linecap="round"/><polyline points="${P(...p0)} ${P(...p1)}" fill="none" stroke="${sk}" stroke-width="${fmt(w)}" stroke-linecap="round"/>`;
  const palm = (w, hgt) => `<path d="M${P(-w / 2, -hgt * .55)} Q${P(-w / 2, -hgt * .78)} ${P(-w * .2, -hgt * .78)} L${P(w * .25, -hgt * .78)} Q${P(w / 2, -hgt * .78)} ${P(w / 2, -hgt * .5)} L${P(w * .42, hgt * .05)} Q${P(w * .35, hgt * .25)} ${P(0, hgt * .25)} Q${P(-w * .38, hgt * .25)} ${P(-w * .45, hgt * .02)} Z" fill="${sk}" stroke="${INK}" stroke-width="${fmt(ow)}" stroke-linejoin="round"/>`;
  const fw = sz * .2, W = sz, Hh = sz * .95;
  let s = '';
  if (o.fingers != null) {
    // 손바닥이 보이게 세운 손, fingers = 편 손가락 수(0~5). 검지·중지·약지·새끼·엄지 순으로 편다.
    const up = Math.max(0, Math.min(5, Math.round(o.fingers)));
    const open = new Set([1, 2, 3, 4, 0].slice(0, up));
    const fx = [0, -W * .3, -W * .1, W * .1, W * .3], fl = [0, .95, 1.05, .95, .78];
    for (let i = 1; i < 5; i++) {
      const base = [fx[i], -Hh * .6];
      s += finger(base, open.has(i) ? [fx[i] * 1.08, -Hh * .6 - sz * fl[i] * .72] : [fx[i], -Hh * .72], fw);
    }
    s += palm(W, Hh);
    if (open.has(0)) s += finger([-W * .38, -Hh * .05], [-W * .78, -Hh * .45], fw * 1.05);
    else s += finger([-W * .36, -Hh * .02], [W * .05, -Hh * .3], fw * 1.05);   // 접은 엄지는 손바닥을 가로지른다
    return s;
  }
  // 손등이 보이는 손(물건을 잡거나 뻗은 손)
  for (let i = 1; i < 5; i++) s += finger([(-W * .3 + (i - 1) * W * .2), -Hh * .55], [(-W * .3 + (i - 1) * W * .2) * 1.05, -Hh * .55 - sz * .32], fw);
  s += palm(W, Hh * .9);
  s += finger([-W * .38, -Hh * .1], [-W * .62, -Hh * .45], fw * 1.05);
  return s;
}
function reachArm(p0, p1, o) {
  o = o || {};
  const w = o.width || 16, ow = o.sw || 2, sl = color(o.sleeve, '#4d94f0'), sk = o.skin || SKINS[1];
  const pp = (a, b) => `${fmt(a[0])},${fmt(a[1])} ${fmt(b[0])},${fmt(b[1])}`;
  const m = [p0[0] + (p1[0] - p0[0]) * (o.sleeveRatio || .78), p0[1] + (p1[1] - p0[1]) * (o.sleeveRatio || .78)];
  let s = `<polyline points="${pp(p0, p1)}" fill="none" stroke="${INK}" stroke-width="${fmt(w * .8 + 2 * ow)}" stroke-linecap="round"/><polyline points="${pp(p0, p1)}" fill="none" stroke="${sk}" stroke-width="${fmt(w * .8)}" stroke-linecap="round"/>`;
  s += `<polyline points="${pp(p0, m)}" fill="none" stroke="${INK}" stroke-width="${fmt(w + 2 * ow)}" stroke-linecap="round"/><polyline points="${pp(p0, m)}" fill="none" stroke="${sl}" stroke-width="${fmt(w)}" stroke-linecap="round"/>`;
  const ang = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) * 180 / Math.PI;
  s += hand(p1[0], p1[1], { size: w * 1.1, skin: sk, sw: ow, angle: ang + 90 });
  return s;
}

return { VERSION: '1128', INK, SKINS, HAIRS, POSES, ITEMS, ROLES: Object.keys(ROLE), REL, draw, person, head, describe, row, svg, queueScene, hand, reachArm, heightFor, label, resolve };
})();
if (typeof module === 'object' && module && /people\.js$/.test(module.filename || '')) module.exports = PEOPLE;
FIGSTYLE.declutterOn = true;
// ===== FIGSTYLE_END =====

const DEFAULT_STROKE = '#000000';
const DEFAULT_STROKE_WIDTH = 2;
const MARK_STROKE_WIDTH = 1.5;
const SHADE_GRAY = '#D4D4D8';
const SERIF_FONT = "'Times New Roman', Georgia, 'Noto Serif KR', serif";

const COLOR_PALETTE = {
  outline: '#1e3a8a',
  unknown: '#dc2626',
  given: '#2563eb',
  pointText: '#000000',
  shade: '#bfdbfe',
  groups: ['#16a34a', '#ea580c', '#7c3aed']
};

function createTheme(spec) {
  const mode = spec && spec.theme === 'color' ? 'color' : 'bw';
  const isColor = mode === 'color';
  const groupMap = {};
  let groupIndex = 0;

  return {
    mode,
    isColor,
    outline: isColor ? COLOR_PALETTE.outline : DEFAULT_STROKE,
    unknown: isColor ? COLOR_PALETTE.unknown : DEFAULT_STROKE,
    given: isColor ? COLOR_PALETTE.given : DEFAULT_STROKE,
    pointText: isColor ? COLOR_PALETTE.pointText : DEFAULT_STROKE,
    rightAngle: isColor ? COLOR_PALETTE.outline : DEFAULT_STROKE,
    shade: isColor ? COLOR_PALETTE.shade : SHADE_GRAY,
    getGroupColor(key) {
      if (!isColor) return DEFAULT_STROKE;
      if (!groupMap[key]) {
        groupMap[key] = COLOR_PALETTE.groups[groupIndex % COLOR_PALETTE.groups.length];
        groupIndex += 1;
      }
      return groupMap[key];
    },
    resolveShadeFill(shade, fill) {
      if (shade === 'gray' || shade === true) {
        return isColor ? COLOR_PALETTE.shade : SHADE_GRAY;
      }
      if (isColor && (fill === SHADE_GRAY || fill === 'gray' || fill === 'lightgray')) {
        return COLOR_PALETTE.shade;
      }
      return fill || 'none';
    },
    classifyLabel(label) {
      if (!isColor) return DEFAULT_STROKE;
      const s = String(label == null ? '' : label).trim();
      if (!s) return DEFAULT_STROKE;
      const stripped = s
        .replace(/(?:^|[\d\s.])(cm²|mm²|m²|cm|mm|m)(?![A-Za-z])/g, '')
        .replace(/π/g, '');
      return /[A-Za-z]/.test(stripped) ? COLOR_PALETTE.unknown : COLOR_PALETTE.given;
    }
  };
}

function rad(deg) {
  return (deg * Math.PI) / 180;
}

function deg(radVal) {
  return (radVal * 180) / Math.PI;
}

function fmt(n) {
  return Number(n.toFixed(2));
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function vecSub(a, b) {
  return { x: a.x - b.x, y: a.y - b.y };
}

function vecLen(v) {
  return Math.hypot(v.x, v.y);
}

function vecUnit(v) {
  const l = vecLen(v) || 1;
  return { x: v.x / l, y: v.y / l };
}

function vecAdd(a, b) {
  return { x: a.x + b.x, y: a.y + b.y };
}

function vecScale(v, s) {
  return { x: v.x * s, y: v.y * s };
}

function dist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function normalizeAngle(a) {
  const twoPi = Math.PI * 2;
  return ((a % twoPi) + twoPi) % twoPi;
}

/**
 * 수학 표기용 리치 텍스트 렌더링:
 * 영문자 변수/점 이름(단, cm, mm, m 제외)은 이탤릭 serif, 숫자·기호·단위는 정체 serif
 */
function renderMathText(text, x, y, options) { return FIGSTYLE.core.text(text, x, y, options); }

/**
 * 두 점이 정의된 맵에서 좌표 추출
 */
function resolvePoint(pt, pointMap) {
  if (typeof pt === 'string') {
    if (!pointMap[pt]) {
      throw new Error(`알 수 없는 점 이름입니다: "${pt}"`);
    }
    return pointMap[pt];
  }
  if (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {
    return pt;
  }
  throw new Error('점 좌표 또는 점 이름이 올바르지 않습니다.');
}

/**
 * 꼭짓점 배열에서 다각형의 바깥쪽 법선/외곽 방향 단위 벡터 계산
 */
function centroidOf(pts) {
  if (!pts.length) return { x: 0, y: 0 };
  let sx = 0;
  let sy = 0;
  for (let i = 0; i < pts.length; i++) {
    sx += pts[i].x;
    sy += pts[i].y;
  }
  return { x: sx / pts.length, y: sy / pts.length };
}

/**
 * 같은 길이 표시 (tick marks) 렌더링
 */
function renderTicks(p1, p2, count, tickLen, color) { return FIGSTYLE.core.ticks(p1, p2, count, tickLen, color); }

/**
 * 평행선 표시 (화살촉 모양) 렌더링
 */
function renderParallelMarks(p1, p2, count, reverse, color) { return FIGSTYLE.core.parallel(p1, p2, count, reverse, color); }

/** 이미 그려진 요소 문자열에서 선분을 모은다 (line, polygon, polyline) */
function collectSegments(els) { return FIGSTYLE.core.segments(els); }
let __LABEL_BOXES = [];
__F1_RESETS.push(()=>{__LABEL_BOXES=[];});
let __HAS_DOT = false;
function boxHits(x0, y0, x1, y1) {
  return __LABEL_BOXES.some((q) => x0 < q.x1 && x1 > q.x0 && y0 < q.y1 && y1 > q.y0);
}
function segHitsRect(sg, x0, y0, x1, y1) { return FIGSTYLE.core.segHitsRect(sg, x0, y0, x1, y1); }

/**
 * 각 표시 (직각, 호, 같은 각 기호, 각도 라벨) 렌더링
 */
function renderAngle(vertex, pFrom, pTo, angleSpec, bounds, theme, allEls) { return FIGSTYLE.core.angle(__LABEL_BOXES, __HAS_DOT, vertex, pFrom, pTo, angleSpec, bounds, theme || createTheme(), allEls); }

function createBounds() { return FIGSTYLE.core.createBounds(); }

function expandBounds(b, x, y, pad) { return FIGSTYLE.core.expandBounds(b, x, y, pad); }

function wrapSvg(elements, bounds, options) { return FIGSTYLE.core.wrapSvg(elements, bounds, options); }

/**
 * 점 라벨 배치: 중심(또는 지정 오프셋) 바깥 방향으로 자동 배치
 */
// 길이 표시 (11/28): 바깥 변 = 점선 호 + 호 가운데 글자, 안쪽 선·짧은 선 = 선에 나란한 글자
function renderSideLength(p1, p2, label, pts, bounds, th, opt) { return FIGSTYLE.core.sideLength(__LABEL_BOXES, p1, p2, label, pts, bounds, th, opt); }

function renderPointLabels(pointMap, labelSpecs, center, bounds, theme, allEls) { return FIGSTYLE.core.pointLabels(__LABEL_BOXES, pointMap, labelSpecs, center, bounds, theme || createTheme(), allEls); }

/**
 * 1. 범용 기하 씬 렌더러 (좌표 기반 완전 제어)
 */
function drawGeometryScene(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const pointMap = Object.assign({}, spec.points || {});
  const bounds = createBounds();
  const els = [];

  const keys = Object.keys(pointMap);
  for (let i = 0; i < keys.length; i++) {
    const p = pointMap[keys[i]];
    expandBounds(bounds, p.x, p.y, 4);
  }

  // 채워진 다각형
  const fills = spec.polygons || [];
  for (let i = 0; i < fills.length; i++) {
    const poly = fills[i];
    const pts = (poly.points || []).map((pt) => resolvePoint(pt, pointMap));
    const ptStr = pts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ');
    const fillCol = th.resolveShadeFill(poly.shade, poly.fill);
    const dash = poly.dashed ? ' stroke-dasharray="5,4"' : '';
    els.push(
      `<polygon points="${ptStr}" fill="${fillCol}" stroke="${th.outline}" stroke-width="${poly.strokeWidth || sw}" stroke-linejoin="round"${dash} />`
    );
  }

  // 원 / 부채꼴
  const circles = spec.circles || [];
  for (let i = 0; i < circles.length; i++) {
    const c = circles[i];
    const center = c.center ? resolvePoint(c.center, pointMap) : { x: c.cx, y: c.cy };
    expandBounds(bounds, center.x - c.r, center.y - c.r, 4);
    expandBounds(bounds, center.x + c.r, center.y + c.r, 4);
    const fillCol = th.resolveShadeFill(c.shade, c.fill);
    const dash = c.dashed ? ' stroke-dasharray="5,4"' : '';
    els.push(
      `<circle cx="${fmt(center.x)}" cy="${fmt(center.y)}" r="${fmt(c.r)}" fill="${fillCol}" stroke="${th.outline}" stroke-width="${c.strokeWidth || sw}"${dash} />`
    );
  }

  // 선분
  const lines = spec.lines || [];
  for (let i = 0; i < lines.length; i++) {
    const ln = lines[i];
    const p1 = resolvePoint(ln.from, pointMap);
    const p2 = resolvePoint(ln.to, pointMap);
    expandBounds(bounds, p1.x, p1.y, 4);
    expandBounds(bounds, p2.x, p2.y, 4);
    const dash = ln.dashed ? ' stroke-dasharray="5,4"' : '';
    els.push(
      `<line x1="${fmt(p1.x)}" y1="${fmt(p1.y)}" x2="${fmt(p2.x)}" y2="${fmt(p2.y)}" stroke="${th.outline}" stroke-width="${ln.strokeWidth || sw}" stroke-linecap="round"${dash} />`
    );
    if (ln.ticks) {
      els.push(renderTicks(p1, p2, ln.ticks, undefined, th.getGroupColor(`ticks-${ln.ticks}`)));
    }
    if (ln.parallel) {
      els.push(renderParallelMarks(p1, p2, ln.parallel, ln.parallelReverse, th.getGroupColor(`parallel-${ln.parallel}`)));
    }
    if (ln.label) {
      els.push(renderSideLength(resolvePoint(ln.from, pointMap), resolvePoint(ln.to, pointMap), ln.label, Object.keys(pointMap).map((q) => pointMap[q]), bounds, th, { bulge: ln.bulge, dx: ln.labelDx, dy: ln.labelDy, ticks: ln.ticks }));
    }
  }

  // 점 마커
  const dots = spec.dots || [];
  for (let i = 0; i < dots.length; i++) {
    const p = resolvePoint(dots[i], pointMap);
    els.push(`<circle cx="${fmt(p.x)}" cy="${fmt(p.y)}" r="2.6" fill="${th.pointText}" />`);
  }

  // 각도 표시
  const angles = spec.angles || [];
  for (let i = 0; i < angles.length; i++) {
    const ang = angles[i];
    const v = resolvePoint(ang.vertex, pointMap);
    const p1 = resolvePoint(ang.from, pointMap);
    const p2 = resolvePoint(ang.to, pointMap);
    els.push(renderAngle(v, p1, p2, ang, bounds, th, els));
  }

  // 라벨
  if (spec.labels && spec.labels.length) {
    const center = centroidOf(keys.map((k) => pointMap[k]));
    els.push(renderPointLabels(pointMap, spec.labels, center, bounds, th, els));
  }

  const extraTexts = spec.texts || [];
  for (let i = 0; i < extraTexts.length; i++) {
    const t = extraTexts[i];
    expandBounds(bounds, t.x, t.y, 14);
    els.push(renderMathText(t.text, t.x, t.y, { fontSize: t.fontSize || 15, fill: t.fill || th.classifyLabel(t.text) }));
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 2. 다각형 도형 도구 (정다각형 / 일반 다각형 / 연장선 / 내부 선분 / 각도 / 길이 표시)
 */
function drawPolygon(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const r = spec.radius || 75;
  const pointMap = Object.assign({}, spec.points || {});
  const orderedNames = [];

  if (spec.sides && (!spec.vertices || !spec.vertices.length)) {
    const n = spec.sides;
    const startDeg = spec.startAngle != null ? spec.startAngle : -90 - 180 / n;
    const names = spec.vertexNames || [];
    for (let i = 0; i < n; i++) {
      const a = rad(startDeg + (360 * i) / n);
      const name = names[i] || `P${i + 1}`;
      pointMap[name] = { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
      orderedNames.push(name);
    }
  } else if (Array.isArray(spec.vertices)) {
    for (let i = 0; i < spec.vertices.length; i++) {
      const v = spec.vertices[i];
      if (typeof v === 'string') {
        orderedNames.push(v);
      } else {
        const name = v.name || `P${i + 1}`;
        pointMap[name] = { x: v.x, y: v.y };
        orderedNames.push(name);
      }
    }
  }

  const polyPts = orderedNames.map((n) => resolvePoint(n, pointMap));
  const center = centroidOf(polyPts);
  const bounds = createBounds();
  for (let i = 0; i < polyPts.length; i++) {
    expandBounds(bounds, polyPts[i].x, polyPts[i].y, 6);
  }

  const els = [];

  // 다각형 채우기 (필요 시)
  if (spec.shade === 'gray' || spec.shade === true || spec.fill) {
    const ptStr = polyPts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ');
    els.push(
      `<polygon points="${ptStr}" fill="${th.resolveShadeFill(spec.shade, spec.fill)}" stroke="none" />`
    );
  }

  // 변 그리기 (개별 변에 ticks / parallel / dashed 지원)
  const edgeMap = {};
  // segments 에 준 길이 글자도 같은 방식으로 그린다 (11/28)
  const edgeList = (spec.edges || []).concat((spec.segments || []).filter((g) => g.label != null && !(spec.edges || []).some((e) => (e.from === g.from && e.to === g.to) || (e.from === g.to && e.to === g.from))).map((g) => ({ from: g.from, to: g.to, label: g.label })));
  edgeList.forEach((e) => {
    edgeMap[`${e.from}-${e.to}`] = e;
    edgeMap[`${e.to}-${e.from}`] = e;
  });

  if (polyPts.length >= 2) {
    const pairs = orderedNames.map((a, i) => [a, orderedNames[(i + 1) % orderedNames.length], false]);
    // 변이 아닌 두 점 사이에 준 길이·표시도 그린다 (선은 다시 긋지 않음, 11/28)
    edgeList.forEach((e) => {
      if (pointMap[e.from] && pointMap[e.to] && !pairs.some(([a, b]) => (a === e.from && b === e.to) || (a === e.to && b === e.from))) pairs.push([e.from, e.to, true]);
    });
    for (const [aName, bName, extra] of pairs) {
      const p1 = pointMap[aName];
      const p2 = pointMap[bName];
      const edgeSpec = edgeMap[`${aName}-${bName}`] || {};
      if (edgeSpec.hidden) continue;
      const dash = edgeSpec.dashed ? ' stroke-dasharray="5,4"' : '';
      if (!extra) els.push(
        `<line x1="${fmt(p1.x)}" y1="${fmt(p1.y)}" x2="${fmt(p2.x)}" y2="${fmt(p2.y)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round"${dash} />`
      );
      if (edgeSpec.ticks) {
        els.push(renderTicks(p1, p2, edgeSpec.ticks, undefined, th.getGroupColor(`ticks-${edgeSpec.ticks}`)));
      }
      if (edgeSpec.parallel) {
        els.push(renderParallelMarks(p1, p2, edgeSpec.parallel, edgeSpec.parallelReverse, th.getGroupColor(`parallel-${edgeSpec.parallel}`)));
      }
      if (edgeSpec.label != null && String(edgeSpec.label) !== '') {
        els.push(renderSideLength(p1, p2, edgeSpec.label, Object.keys(pointMap).map((k) => pointMap[k]), bounds, th, edgeSpec));
      }
    }
  }

  // 변 연장선 (extensions: [{ from, through, length, name, dashed, showDot, labelOffset }])
  const exts = spec.extensions || [];
  for (let i = 0; i < exts.length; i++) {
    const ext = exts[i];
    const pFrom = resolvePoint(ext.from, pointMap);
    const pThrough = resolvePoint(ext.through, pointMap);
    const dir = vecUnit(vecSub(pThrough, pFrom));
    const len = ext.length != null ? ext.length : 45;
    const endPt = vecAdd(pThrough, vecScale(dir, len));
    if (ext.name) {
      pointMap[ext.name] = endPt;
    }
    expandBounds(bounds, endPt.x, endPt.y, 8);
    const dash = ext.dashed ? ' stroke-dasharray="5,4"' : '';
    els.push(
      `<line x1="${fmt(pThrough.x)}" y1="${fmt(pThrough.y)}" x2="${fmt(endPt.x)}" y2="${fmt(endPt.y)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round"${dash} />`
    );
    if (ext.showDot) {
      const dotPt = vecAdd(pThrough, vecScale(dir, len * 0.65));
      els.push(`<circle cx="${fmt(dotPt.x)}" cy="${fmt(dotPt.y)}" r="2.3" fill="${th.pointText}" />`);
    }
  }

  // 교점 자동 계산 (intersections: [{ name, line1: [A, B], line2: [C, D], extendLines: true }])
  const intersections = spec.intersections || [];
  for (let i = 0; i < intersections.length; i++) {
    const inter = intersections[i];
    const a1 = resolvePoint(inter.line1[0], pointMap);
    const a2 = resolvePoint(inter.line1[1], pointMap);
    const b1 = resolvePoint(inter.line2[0], pointMap);
    const b2 = resolvePoint(inter.line2[1], pointMap);
    const denom = (a1.x - a2.x) * (b1.y - b2.y) - (a1.y - a2.y) * (b1.x - b2.x);
    if (Math.abs(denom) > 1e-6) {
      const px =
        ((a1.x * a2.y - a1.y * a2.x) * (b1.x - b2.x) - (a1.x - a2.x) * (b1.x * b2.y - b1.y * b2.x)) / denom;
      const py =
        ((a1.x * a2.y - a1.y * a2.x) * (b1.y - b2.y) - (a1.y - a2.y) * (b1.x * b2.y - b1.y * b2.x)) / denom;
      const ipt = { x: px, y: py };
      pointMap[inter.name] = ipt;
      expandBounds(bounds, px, py, 8);
      if (inter.drawExtensions !== false) {
        const dash = inter.dashed ? ' stroke-dasharray="5,4"' : '';
        els.push(
          `<line x1="${fmt(a2.x)}" y1="${fmt(a2.y)}" x2="${fmt(px)}" y2="${fmt(py)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round"${dash} />`,
          `<line x1="${fmt(b2.x)}" y1="${fmt(b2.y)}" x2="${fmt(px)}" y2="${fmt(py)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round"${dash} />`
        );
        if (inter.overshoot) {
          const d1 = vecUnit(vecSub(ipt, a1));
          const d2 = vecUnit(vecSub(ipt, b1));
          const o1 = vecAdd(ipt, vecScale(d1, inter.overshoot));
          const o2 = vecAdd(ipt, vecScale(d2, inter.overshoot));
          expandBounds(bounds, o1.x, o1.y, 4);
          expandBounds(bounds, o2.x, o2.y, 4);
          els.push(
            `<line x1="${fmt(px)}" y1="${fmt(py)}" x2="${fmt(o1.x)}" y2="${fmt(o1.y)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round" />`,
            `<line x1="${fmt(px)}" y1="${fmt(py)}" x2="${fmt(o2.x)}" y2="${fmt(o2.y)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round" />`
          );
        }
      }
    }
  }

  // 추가 선분 (segments)
  const segments = spec.segments || [];
  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    const p1 = resolvePoint(seg.from, pointMap);
    const p2 = resolvePoint(seg.to, pointMap);
    expandBounds(bounds, p1.x, p1.y, 4);
    expandBounds(bounds, p2.x, p2.y, 4);
    const dash = seg.dashed ? ' stroke-dasharray="5,4"' : '';
    els.push(
      `<line x1="${fmt(p1.x)}" y1="${fmt(p1.y)}" x2="${fmt(p2.x)}" y2="${fmt(p2.y)}" stroke="${th.outline}" stroke-width="${seg.strokeWidth || sw}" stroke-linecap="round"${dash} />`
    );
    if (seg.ticks) {
      els.push(renderTicks(p1, p2, seg.ticks, undefined, th.getGroupColor(`ticks-${seg.ticks}`)));
    }
    if (seg.parallel) {
      els.push(renderParallelMarks(p1, p2, seg.parallel, seg.parallelReverse, th.getGroupColor(`parallel-${seg.parallel}`)));
    }
    // 연장선 끝점·교점처럼 뒤에 생기는 점을 잇는 선분의 길이 글자 (11/28 lint)
    if (seg.label != null && String(seg.label) !== '' && [seg.from, seg.to].some((n) => exts.some((e) => e.name === n) || intersections.some((e) => e.name === n))) {
      els.push(renderSideLength(p1, p2, seg.label, Object.keys(pointMap).map((k) => pointMap[k]), bounds, th, seg));
    }
  }

  // 각 표시
  const angles = spec.angles || [];
  for (let i = 0; i < angles.length; i++) {
    const ang = angles[i];
    const v = resolvePoint(ang.vertex, pointMap);
    const p1 = resolvePoint(ang.from, pointMap);
    const p2 = resolvePoint(ang.to, pointMap);
    els.push(renderAngle(v, p1, p2, ang, bounds, th, els));
  }

  // 점 라벨
  if (spec.labels || (spec.vertexNames && spec.vertexNames.length)) {
    els.push(renderPointLabels(pointMap, spec.labels || spec.vertexNames, center, bounds, th, els));
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 3. 삼각형 특화 도형 도구
 */
function drawTriangle(data) {
  const spec = data || {};
  const merged = Object.assign({}, spec);
  if (!merged.vertices && !merged.points) {
    if (spec.preset === 'right') {
      merged.vertices = [
        { name: spec.vertexNames ? spec.vertexNames[0] : 'A', x: 70, y: 50 },
        { name: spec.vertexNames ? spec.vertexNames[1] : 'B', x: 70, y: 165 },
        { name: spec.vertexNames ? spec.vertexNames[2] : 'C', x: 225, y: 165 }
      ];
    } else if (spec.preset === 'isosceles') {
      merged.vertices = [
        { name: spec.vertexNames ? spec.vertexNames[0] : 'A', x: 140, y: 45 },
        { name: spec.vertexNames ? spec.vertexNames[1] : 'B', x: 70, y: 170 },
        { name: spec.vertexNames ? spec.vertexNames[2] : 'C', x: 210, y: 170 }
      ];
    } else if (spec.preset === 'equilateral') {
      const side = 130;
      const h = (side * Math.sqrt(3)) / 2;
      merged.vertices = [
        { name: spec.vertexNames ? spec.vertexNames[0] : 'A', x: 140, y: 175 - h },
        { name: spec.vertexNames ? spec.vertexNames[1] : 'B', x: 140 - side / 2, y: 175 },
        { name: spec.vertexNames ? spec.vertexNames[2] : 'C', x: 140 + side / 2, y: 175 }
      ];
    } else {
      merged.vertices = [
        { name: spec.vertexNames ? spec.vertexNames[0] : 'A', x: 130, y: 48 },
        { name: spec.vertexNames ? spec.vertexNames[1] : 'B', x: 65, y: 170 },
        { name: spec.vertexNames ? spec.vertexNames[2] : 'C', x: 215, y: 170 }
      ];
    }
  }
  return drawPolygon(merged);
}

/**
 * 4. 교차 선분 / 나비모양 / 육망성 도구
 */
function drawIntersectingLines(data) {
  const spec = data || {};
  if (spec.preset === 'hexagram') {
    const cx = spec.cx || 140;
    const cy = spec.cy || 120;
    const r = spec.radius || 80;
    const rot = spec.rotation != null ? spec.rotation : 12;
    const upPts = [];
    const downPts = [];
    for (let i = 0; i < 3; i++) {
      const a1 = rad(-90 + rot + i * 120);
      const a2 = rad(90 + rot + i * 120);
      upPts.push({ x: cx + r * Math.cos(a1), y: cy + r * Math.sin(a1) });
      downPts.push({ x: cx + r * Math.cos(a2), y: cy + r * Math.sin(a2) });
    }
    const pointMap = {
      A: upPts[0],
      C: upPts[2],
      E: upPts[1],
      D: downPts[0],
      F: downPts[2],
      B: downPts[1]
    };
    const angleLabels = spec.angleLabels || ['a', 'b', 'c', 'd', 'e', 'f'];
    const order = ['A', 'B', 'C', 'D', 'E', 'F'];
    const tri1 = ['A', 'C', 'E'];
    const tri2 = ['D', 'F', 'B'];
    const lines = [
      { from: 'A', to: 'C' },
      { from: 'C', to: 'E' },
      { from: 'E', to: 'A' },
      { from: 'D', to: 'F' },
      { from: 'F', to: 'B' },
      { from: 'B', to: 'D' }
    ];
    const angles = [
      { vertex: 'A', from: 'C', to: 'E', label: angleLabels[0], radius: 16, labelDistance: 27 },
      { vertex: 'B', from: 'D', to: 'F', label: angleLabels[1], radius: 16, labelDistance: 27 },
      { vertex: 'C', from: 'E', to: 'A', label: angleLabels[2], radius: 16, labelDistance: 27 },
      { vertex: 'D', from: 'F', to: 'B', label: angleLabels[3], radius: 16, labelDistance: 27 },
      { vertex: 'E', from: 'A', to: 'C', label: angleLabels[4], radius: 16, labelDistance: 27 },
      { vertex: 'F', from: 'B', to: 'D', label: angleLabels[5], radius: 16, labelDistance: 27 }
    ];
    void tri1;
    void tri2;
    void order;
    return drawGeometryScene({
      theme: spec.theme,
      padding: spec.padding,
      width: spec.width,
      height: spec.height,
      background: spec.background,
      points: pointMap,
      lines: lines,
      angles: angles,
      strokeWidth: spec.strokeWidth || DEFAULT_STROKE_WIDTH
    });
  }
  return drawGeometryScene(spec);
}

/**
 * 5. 복합 정다각형 도구 (변을 맞대어 붙인 두 정다각형 등)
 */
function drawCompositePolygons(data) {
  const spec = data || {};
  const sideLen = spec.sideLength || 70;
  const startA = spec.anchorA || { x: 155, y: 75 };
  const startB = spec.anchorB || { x: 155, y: 75 + sideLen };
  const leftSides = spec.leftSides || 5;
  const rightSides = spec.rightSides || 4;

  // 왼쪽 다각형: A -> B를 한 변으로 반시계방향(왼쪽으로) 전개
  function buildRegularFromEdge(p1, p2, n, sideSign) {
    const edgeVec = vecSub(p2, p1);
    const L = vecLen(edgeVec);
    let cur = p2;
    let curDir = vecUnit(edgeVec);
    const turn = ((2 * Math.PI) / n) * sideSign;
    const pts = [p1, p2];
    for (let i = 0; i < n - 2; i++) {
      const cosT = Math.cos(turn);
      const sinT = Math.sin(turn);
      curDir = {
        x: curDir.x * cosT - curDir.y * sinT,
        y: curDir.x * sinT + curDir.y * cosT
      };
      cur = vecAdd(cur, vecScale(curDir, L));
      pts.push(cur);
    }
    return pts;
  }

  const leftPts = buildRegularFromEdge(startA, startB, leftSides, 1);
  const rightPts = buildRegularFromEdge(startA, startB, rightSides, -1);

  const th = createTheme(spec);
  const bounds = createBounds();
  const els = [];
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;

  const leftStr = leftPts.map((p) => {
    expandBounds(bounds, p.x, p.y, 6);
    return `${fmt(p.x)},${fmt(p.y)}`;
  }).join(' ');
  const rightStr = rightPts.map((p) => {
    expandBounds(bounds, p.x, p.y, 6);
    return `${fmt(p.x)},${fmt(p.y)}`;
  }).join(' ');

  els.push(`<polygon points="${leftStr}" fill="none" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`);
  els.push(`<polygon points="${rightStr}" fill="none" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`);

  if (spec.gapAngleLabel) {
    const pLeftNeighbor = leftPts[2];
    const pRightNeighbor = rightPts[2];
    els.push(
      renderAngle(
        startB,
        pLeftNeighbor,
        pRightNeighbor,
        {
          label: spec.gapAngleLabel,
          radius: 16,
          labelDistance: 27
        },
        bounds,
        th
      )
    );
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 6. 원과 부채꼴 도구 (원, 현, 지름, 반지름, 부채꼴 음영, 호 치수 화살표, 평행/길이/각 표시)
 */
/** 현과 원 사이가 너무 붙으면(7px 미만) 원을 키우고, 그래도 좁으면 두 끝점을 벌려 현과 호 사이가 보이게 한다 (각도 글자 값은 그대로) */
function widenThinChords(data) {
  // 중심각 글자가 꼭짓점과 현 사이에 들어가도록 원을 키운다
  if (data && !data.preset && data.pointsOnCircle) {
    const at = {};
    data.pointsOnCircle.forEach((q) => { at[q.name] = q.angle; });
    const segs = (data.chords || []).concat(data.lines || []);
    let need = data.radius || 70;
    (data.angles || []).forEach((g) => {
      if (!g.label || g.reflex || at[g.from] == null || at[g.to] == null) return;
      if (!segs.some((c) => (c.from === g.from && c.to === g.to) || (c.from === g.to && c.to === g.from))) return;
      const h = (Math.abs(((at[g.to] - at[g.from]) % 360 + 540) % 360 - 180) / 2) * Math.PI / 180;
      if (h < 1.3) need = Math.max(need, Math.min(100, 40 / Math.cos(h)));
    });
    if (need > (data.radius || 70)) data = Object.assign({}, data, { radius: need });
  }
  if (data.preset || !data.chords || !data.pointsOnCircle) return data;
  const MIN_GAP = 9, MAX_R = 105, LABEL_GAP = 25;
  const pts = data.pointsOnCircle.map((q) => Object.assign({}, q));
  const byName = {};
  pts.forEach((q) => { byName[q.name] = q; });
  const thin = [];
  let r = data.radius || 70;
  data.chords.forEach((c) => {
    const a0 = byName[c.from], b0 = byName[c.to];
    if (!c.label || !a0 || !b0) return;
    const h = (Math.abs(((b0.angle - a0.angle) % 360 + 540) % 360 - 180) / 2) * Math.PI / 180;
    if (h > 0.3 && h < 1.2) r = Math.max(r, Math.min(115, LABEL_GAP / (1 - Math.cos(h))));
  });
  data.chords.forEach((c) => {
    const a = byName[c.from], b = byName[c.to];
    if (!a || !b) return;
    let d = ((b.angle - a.angle) % 360 + 540) % 360 - 180; // -180~180
    const half = (Math.abs(d) / 2) * Math.PI / 180;
    if (half > 0.01 && r * (1 - Math.cos(half)) < MIN_GAP) thin.push({ a, b, d });
  });
  if (!thin.length) return r !== (data.radius || 70) ? Object.assign({}, data, { radius: r }) : data;
  thin.forEach((t) => { const half = (Math.abs(t.d) / 2) * Math.PI / 180; r = Math.max(r, Math.min(MAX_R, MIN_GAP / (1 - Math.cos(half)))); });
  const used = {};
  (data.chords || []).concat(data.lines || []).forEach((c) => { used[c.from] = (used[c.from] || 0) + 1; used[c.to] = (used[c.to] || 0) + 1; });
  thin.forEach((t) => {
    if (used[t.a.name] > 1 || used[t.b.name] > 1) return; // 지름 등 다른 선과 함께 쓰는 점은 옮기지 않는다
    const need = (Math.acos(1 - MIN_GAP / r) * 180) / Math.PI;
    if (Math.abs(t.d) / 2 < need) {
      const mid = t.a.angle + t.d / 2, sg = t.d >= 0 ? 1 : -1;
      t.a.angle = mid - sg * need;
      t.b.angle = mid + sg * need;
    }
  });
  return Object.assign({}, data, { radius: r, pointsOnCircle: pts });
}

function drawCircleFigure(data) {
  let spec = widenThinChords(data || {});
  const sameSec = (sec) => (spec.angles || []).some((g) => g.label && ((g.from === sec.from && g.to === sec.to) || (g.from === sec.to && g.to === sec.from)));
  if (!spec.preset && (spec.sectors || []).some((q) => q.label && sameSec(q))) spec = Object.assign({}, spec, { radius: Math.max(spec.radius || 70, 105) });
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const r = spec.radius || 70;
  const bounds = createBounds();
  const els = [];

  // 다중 원 지원 (No.147 합동인 두 원, No.150 큰 원 안 두 내접원)
  if (spec.preset === 'congruentPair') {
    const rPair = spec.radius || 42;
    const gap = spec.gap || 10;
    const c1 = { x: cx - rPair - gap / 2, y: cy };
    const c2 = { x: cx + rPair + gap / 2, y: cy };
    expandBounds(bounds, c1.x - rPair, c1.y - rPair, 8);
    expandBounds(bounds, c2.x + rPair, c2.y + rPair, 8);
    els.push(
      `<circle cx="${fmt(c1.x)}" cy="${fmt(c1.y)}" r="${fmt(rPair)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(c1.x)}" cy="${fmt(c1.y)}" r="2.5" fill="${th.pointText}" />`,
      renderMathText((spec.names && spec.names[0]) || 'A', c1.x, c1.y + 15, { fontSize: 16, italic: true, fill: th.pointText }),
      `<circle cx="${fmt(c2.x)}" cy="${fmt(c2.y)}" r="${fmt(rPair)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(c2.x)}" cy="${fmt(c2.y)}" r="2.5" fill="${th.pointText}" />`,
      renderMathText((spec.names && spec.names[1]) || 'B', c2.x, c2.y + 15, { fontSize: 16, italic: true, fill: th.pointText })
    );
    return wrapSvg(els, bounds, spec);
  }

  if (spec.preset === 'twoInnerCircles') {
    const rBig = spec.radius || 72;
    const rSmall = rBig / 2;
    const cLeft = { x: cx - rSmall, y: cy };
    const cRight = { x: cx + rSmall, y: cy };
    expandBounds(bounds, cx - rBig, cy - rBig, 8);
    expandBounds(bounds, cx + rBig, cy + rBig, 8);
    els.push(
      `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(rBig)}" fill="${spec.shade === false ? 'none' : th.shade}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(cLeft.x)}" cy="${fmt(cLeft.y)}" r="${fmt(rSmall)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(cRight.x)}" cy="${fmt(cRight.y)}" r="${fmt(rSmall)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<line x1="${fmt(cx - rBig)}" y1="${fmt(cy)}" x2="${fmt(cx + rBig)}" y2="${fmt(cy)}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
    if (spec.diameterLabel) {
      const arcY = cy - 12;
      const dCol = th.classifyLabel(spec.diameterLabel);
      els.push(
        `<path d="M ${fmt(cx - rBig)} ${fmt(cy)} Q ${fmt(cLeft.x)} ${fmt(arcY - 8)} ${fmt(cx)} ${fmt(cy)}" fill="none" stroke="${dCol}" stroke-width="1.2" stroke-dasharray="3,3" />`,
        renderMathText(spec.diameterLabel, cLeft.x, cy - 16, { fontSize: 14, fill: dCol })
      );
    }
    return wrapSvg(els, bounds, spec);
  }

  const pointMap = { O: { x: cx, y: cy } };
  const angleMap = {};
  const pts = spec.pointsOnCircle || [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const a = rad(p.angle);
    pointMap[p.name] = { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
    angleMap[p.name] = p.angle;
  }

  const isSemicircle = Boolean(spec.semicircle);
  if (isSemicircle) {
    const startA = spec.semiStartAngle != null ? spec.semiStartAngle : 180;
    const endA = spec.semiEndAngle != null ? spec.semiEndAngle : 0;
    expandBounds(bounds, cx - r, cy - r, 8);
    expandBounds(bounds, cx + r, cy + 16, 8);
    const pStart = { x: cx + r * Math.cos(rad(startA)), y: cy + r * Math.sin(rad(startA)) };
    const pEnd = { x: cx + r * Math.cos(rad(endA)), y: cy + r * Math.sin(rad(endA)) };
    // 부채꼴 음영 (반원 위)
    const sectors = spec.sectors || [];
    for (let i = 0; i < sectors.length; i++) {
      const sec = sectors[i];
      const a1 = rad(angleMap[sec.from]);
      const a2 = rad(angleMap[sec.to]);
      const diff = normalizeAngle(a2 - a1);
      const large = diff > Math.PI ? 1 : 0;
      const p1 = pointMap[sec.from];
      const p2 = pointMap[sec.to];
      els.push(
        `<path d="M ${fmt(cx)} ${fmt(cy)} L ${fmt(p1.x)} ${fmt(p1.y)} A ${fmt(r)} ${fmt(r)} 0 ${large} 1 ${fmt(p2.x)} ${fmt(p2.y)} Z" fill="${sec.shade === false ? 'none' : th.shade}" stroke="none" />`
      );
    }
    els.push(
      `<path d="M ${fmt(pStart.x)} ${fmt(pStart.y)} A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(pEnd.x)} ${fmt(pEnd.y)} Z" fill="none" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`
    );
  } else {
    expandBounds(bounds, cx - r, cy - r, 8);
    expandBounds(bounds, cx + r, cy + r, 8);
    // 부채꼴 음영 (원 내부)
    const sectors = spec.sectors || [];
    for (let i = 0; i < sectors.length; i++) {
      const sec = sectors[i];
      const a1 = rad(angleMap[sec.from] != null ? angleMap[sec.from] : sec.startAngle);
      const a2 = rad(angleMap[sec.to] != null ? angleMap[sec.to] : sec.endAngle);
      const diff = normalizeAngle(a2 - a1);
      const large = diff > Math.PI ? 1 : 0;
      const p1 = { x: cx + r * Math.cos(a1), y: cy + r * Math.sin(a1) };
      const p2 = { x: cx + r * Math.cos(a2), y: cy + r * Math.sin(a2) };
      els.push(
        `<path d="M ${fmt(cx)} ${fmt(cy)} L ${fmt(p1.x)} ${fmt(p1.y)} A ${fmt(r)} ${fmt(r)} 0 ${large} 1 ${fmt(p2.x)} ${fmt(p2.y)} Z" fill="${sec.shade === false ? 'none' : th.shade}" stroke="none" />`
      );
      if (sec.label) {
        const mid = a1 + diff / 2;
        const lr = r * (diff < 0.75 ? 0.78 : sameSec(sec) ? 0.7 : 0.62);
        els.push(renderMathText(sec.label, cx + lr * Math.cos(mid), cy + lr * Math.sin(mid), { fontSize: 14, fill: th.classifyLabel(sec.label) }));
      }
    }
    els.push(
      `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`
    );
  }

  // 중심점 O 표시
  if (spec.showCenter !== false) {
    els.push(`<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.5" fill="${th.pointText}" />`);
  }

  // 반지름 그리기
  const pendingRadius = [];
  const radii = spec.radii || [];
  for (let i = 0; i < radii.length; i++) {
    const item = typeof radii[i] === 'string' ? { to: radii[i] } : radii[i];
    const pTo = resolvePoint(item.to, pointMap);
    const dash = item.dashed ? ' stroke-dasharray="4,3"' : '';
    els.push(
      `<line x1="${fmt(cx)}" y1="${fmt(cy)}" x2="${fmt(pTo.x)}" y2="${fmt(pTo.y)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round"${dash} />`
    );
    if (item.parallel) {
      els.push(renderParallelMarks({ x: cx, y: cy }, pTo, item.parallel, item.parallelReverse, th.getGroupColor(`parallel-${item.parallel}`)));
    }
    if (item.label) {
      pendingRadius.push({ item, pTo });
    }
  }

  // 현 / 지름 그리기
  const chords = spec.chords || [];
  for (let i = 0; i < chords.length; i++) {
    const ch = chords[i];
    const p1 = resolvePoint(ch.from, pointMap);
    const p2 = resolvePoint(ch.to, pointMap);
    const dash = ch.dashed ? ' stroke-dasharray="4,3"' : '';
    let drawP1 = p1;
    let drawP2 = p2;
    if (ch.extend) {
      const d = vecUnit(vecSub(p2, p1));
      drawP1 = vecAdd(p1, vecScale(d, -ch.extend));
      drawP2 = vecAdd(p2, vecScale(d, ch.extend));
      expandBounds(bounds, drawP1.x, drawP1.y, 8);
      expandBounds(bounds, drawP2.x, drawP2.y, 8);
    }
    els.push(
      `<line x1="${fmt(drawP1.x)}" y1="${fmt(drawP1.y)}" x2="${fmt(drawP2.x)}" y2="${fmt(drawP2.y)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round"${dash} />`
    );
    if (ch.ticks) {
      els.push(renderTicks(p1, p2, ch.ticks, undefined, th.getGroupColor(`ticks-${ch.ticks}`)));
    }
    if (ch.parallel) {
      els.push(renderParallelMarks(p1, p2, ch.parallel, ch.parallelReverse, th.getGroupColor(`parallel-${ch.parallel}`)));
    }
    if (ch.label) {
      const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
      const d = vecUnit(vecSub(p2, p1));
      const perp = { x: -d.y, y: d.x };
      let nx = perp.x, ny = perp.y;
      const vx = mid.x - cx, vy = mid.y - cy, vd = Math.hypot(vx, vy);
      if (vd > 2) { if (vx * nx + vy * ny < 0) { nx = -nx; ny = -ny; } }
      else if ((ch.labelOffset || 0) < 0) { nx = -nx; ny = -ny; }
      const gapC = r - vd; // 현 가운데에서 원까지의 거리
      // 현과 원 사이가 넓으면 그 사이에, 좁으면 원 바로 바깥에 쓴다
      const dist = vd > r * 0.45 && gapC < 22 ? gapC + 11 : 12;
      let rotC = (Math.atan2(d.y, d.x) * 180) / Math.PI;
      while (rotC > 90) rotC -= 180;
      while (rotC <= -90) rotC += 180;
      // 세로에 가까운 현은 글자를 가로로 쓴다 (글자 폭만큼 옆으로 띄움)
      let off = dist;
      if (Math.abs(rotC) > 65) {
        const hw = Math.max(16, String(ch.label).length * 7) / 2 + 1;
        const side = hw * Math.abs(nx) + 8 * Math.abs(ny) + 4;
        off = gapC >= 2 * side + 2 ? side : Math.max(0, gapC) + side;
        rotC = 0;
      }
      const lx = mid.x + nx * off, ly = mid.y + ny * off;
      expandBounds(bounds, lx, ly, 22);
      __LABEL_BOXES.push({ x0: lx - 12, y0: ly - 12, x1: lx + 12, y1: ly + 12 });
      els.push(renderMathText(ch.label, lx, ly, { fontSize: 14, fill: th.classifyLabel(ch.label), rotate: rotC }));
    }
  }

  // 중심각 및 원주/현 각도 표시
  const angles = spec.angles || [];
  for (let i = 0; i < angles.length; i++) {
    const ang = angles[i];
    const v = resolvePoint(ang.vertex || 'O', pointMap);
    const p1 = resolvePoint(ang.from, pointMap);
    const p2 = resolvePoint(ang.to, pointMap);
    els.push(renderAngle(v, p1, p2, ang, bounds, th, els));
  }

  // 반지름 길이: 선에 붙지 않도록 선 옆의 빈 자리를 찾는다
  pendingRadius.forEach(({ item, pTo }) => {
    const d = vecUnit(vecSub(pTo, { x: cx, y: cy }));
    const perp = { x: -d.y, y: d.x };
    const prefer = (item.labelOffset || -12) < 0 ? -1 : 1;
    const hw = Math.max(16, String(item.label).length * 7) / 2 + 1, hh = 8;
    let rot = (Math.atan2(d.y, d.x) * 180) / Math.PI;
    while (rot > 90) rot -= 180;
    while (rot <= -90) rot += 180;
    const segs = collectSegments(els);
    const c0 = Math.cos((-rot * Math.PI) / 180), s0 = Math.sin((-rot * Math.PI) / 180);
    const hitRot = (x, y) => segs.some((q) => {
      const tr = (px, py) => [x + (px - x) * c0 - (py - y) * s0, y + (px - x) * s0 + (py - y) * c0];
      const p1 = tr(q[0], q[1]), p2 = tr(q[2], q[3]);
      return segHitsRect([p1[0], p1[1], p2[0], p2[1]], x - hw, y - hh, x + hw, y + hh);
    }) || boxHits(x - 8, y - 8, x + 8, y + 8);
    let best = null;
    for (const off of [11, 13]) {
      for (const t of [0.58, 0.66, 0.5, 0.74, 0.42]) {
        for (const sg of [prefer, -prefer]) {
          const x = cx + (pTo.x - cx) * t + perp.x * sg * off, y = cy + (pTo.y - cy) * t + perp.y * sg * off;
          if (!best && !hitRot(x, y)) best = { x, y };
        }
      }
    }
    if (!best) best = { x: (cx + pTo.x) / 2 + perp.x * prefer * 12, y: (cy + pTo.y) / 2 + perp.y * prefer * 12 };
    __LABEL_BOXES.push({ x0: best.x - 12, y0: best.y - 12, x1: best.x + 12, y1: best.y + 12 });
    els.push(renderMathText(item.label, best.x, best.y, { fontSize: 14, fill: th.classifyLabel(item.label), rotate: rot }));
  });

  // 원 바깥쪽 호 길이 치수선 (arcDimensions: [{ from, to, label, offset }])
  const arcDims = spec.arcDimensions || [];
  const dimRange = (dim) => {
    const a1Deg = dim.startAngle != null ? dim.startAngle : angleMap[dim.from];
    const a2Deg = dim.endAngle != null ? dim.endAngle : angleMap[dim.to];
    let a1 = rad(a1Deg);
    let a2 = rad(a2Deg);
    let diff = normalizeAngle(a2 - a1);
    if (dim.ccw) {
      const tmp = a1;
      a1 = a2;
      a2 = tmp;
      diff = normalizeAngle(a2 - a1);
    }
    // 끝점이 같은 각도 표시가 있으면 그 각도가 가리키는 호(보통 작은 쪽)를 쓴다 (ccw 지정이 없을 때)
    if (!dim.ccw && dim.startAngle == null) {
      const angSpec = (spec.angles || []).find((a) => (a.from === dim.from && a.to === dim.to) || (a.from === dim.to && a.to === dim.from));
      if (angSpec) {
        const wantMajor = Boolean(angSpec.reflex);
        if ((diff > Math.PI) !== wantMajor) {
          const tmp2 = a1; a1 = a2; a2 = tmp2;
          diff = normalizeAngle(a2 - a1);
        }
      }
    }
    return { a1, diff };
  };
  const arcLabelPlaced = [];
  for (let i = 0; i < arcDims.length; i++) {
    const dim = arcDims[i];
    let { a1, diff } = dimRange(dim);
    // 이웃한 호와 끝점이 맞닿아 있으면 그 쪽 끝을 안쪽으로 조금 물려서 서로 이어져 보이지 않게 한다
    {
      const ends = [];
      arcDims.forEach((o, k) => { if (k !== i) { const rg = dimRange(o); ends.push(rg.a1, rg.a1 + rg.diff); } });
      const near = (x) => ends.some((e) => Math.abs(normalizeAngle(e - x + Math.PI) - Math.PI) < 0.12);
      const inset = Math.min(5 / (r + (dim.offset || 12)), diff / 4);
      const shS = near(a1), shE = near(a1 + diff);
      if (shS) { a1 += inset; diff -= inset; }
      if (shE) { diff -= inset; }
    }
    const rOut = r + (dim.offset || 12);
    const sPt = { x: cx + rOut * Math.cos(a1), y: cy + rOut * Math.sin(a1) };
    const ePt = { x: cx + rOut * Math.cos(a1 + diff), y: cy + rOut * Math.sin(a1 + diff) };
    const sIn = { x: cx + r * Math.cos(a1), y: cy + r * Math.sin(a1) };
    const eIn = { x: cx + r * Math.cos(a1 + diff), y: cy + r * Math.sin(a1 + diff) };
    // 호 길이 표시: 점선으로 통일하고, 글자는 점선이 끊긴 틈 안(호 위)에 넣는다. 호가 너무 짧으면 바깥에 놓는다.
    const mid0 = a1 + diff / 2;
    const lwFull = Math.max(16, String(dim.label).length * 8.6);
    const lw = lwFull / 2 + 2;
    // 기본은 가로로 쓰고, 가로로 쓰면 선·원에 닿을 때만 호를 따라 눕힌다
    const segsAll = collectSegments(els);
    let horiz = true;
    const gapHalf = (ang) => (horiz ? (Math.abs(Math.sin(ang)) * lwFull / 2 + Math.abs(Math.cos(ang)) * 8 + 4) : lwFull / 2 + 5) / rOut;
    const hitHoriz = (ang) => {
      const x = cx + rOut * Math.cos(ang), y = cy + rOut * Math.sin(ang), bw = lwFull / 2 + 3, bh = 10;
      return segsAll.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);
    };
    const fits = (ang) => ang - gapHalf(ang) > a1 + 0.04 && ang + gapHalf(ang) < a1 + diff - 0.04;
    // 순서: ① 점선 틈에 가로 ② 호 바깥에 가로 ③ 그래도 닿으면 호를 따라 눕힘
    const rH = rOut + 7 + Math.abs(Math.cos(mid0)) * lwFull / 2 + Math.abs(Math.sin(mid0)) * 9;
    const hitOut = () => {
      const x = cx + rH * Math.cos(mid0), y = cy + rH * Math.sin(mid0), bw = lwFull / 2 + 2, bh = 9;
      const own = [[sIn.x, sIn.y, sPt.x, sPt.y], [eIn.x, eIn.y, ePt.x, ePt.y]];
      return segsAll.concat(own).some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);
    };
    let outH = false;
    let slot = null;
    {
      const bw = lwFull * 0.43 + 1, bh = 7;
      for (const k of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5]) {
        const ang = mid0 + k * 0.07;
        if (!fits(ang)) continue;
        const need = Math.max(0, Math.abs(Math.cos(ang)) * (lwFull * 0.43 + 1) + Math.abs(Math.sin(ang)) * 7 + 3 - (rOut - r));
        // 원의 옆쪽에서는 글자가 점선에 걸치도록 바깥으로 옮겨 틈에 가로로 넣는다
        for (const sh of [need, need + 2, need + 4]) {
          const x = cx + (rOut + sh) * Math.cos(ang), y = cy + (rOut + sh) * Math.sin(ang);
          if (segsAll.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh)) continue;
          slot = { ang, sh };
          break;
        }
        if (slot) break;
      }
    }
    if (!slot && (hitHoriz(mid0) || !fits(mid0))) {
      if (!hitOut()) outH = true;
      else horiz = false;
    }
    const clashAt = (ang, rl) => {
      const x = cx + rl * Math.cos(ang), y = cy + rl * Math.sin(ang);
      return arcLabelPlaced.some((q) => Math.abs(q.x - x) < lw + q.w && Math.abs(q.y - y) < 18);
    };
    let mid = slot ? slot.ang : mid0;
    let onArc = Boolean(slot) || (!outH && fits(mid0));
    if (onArc && clashAt(mid, rOut)) {
      const step = Math.max(0.12, 24 / rOut);
      let moved = false;
      for (let k = 1; k <= 8 && !moved; k++) {
        for (const c of [mid0 + k * step, mid0 - k * step]) {
          if (fits(c) && !clashAt(c, rOut)) { mid = c; moved = true; break; }
        }
      }
      if (!moved) onArc = false;
    }
    // 바깥에 놓을 때는 글자 상자의 가까운 모서리가 점선에서 떨어지도록 중심을 더 밖으로 민다
    const rLab = onArc ? rOut + (slot ? slot.sh : 0) : outH ? rH : rOut + 13 + (dim.labelGap ? dim.labelGap - 12 : 0);
    if (!onArc && !outH && clashAt(mid, rLab)) {
      const step = Math.max(0.12, 22 / rLab);
      for (let k = 1; k <= 8; k++) {
        const cand = [mid0 + k * step, mid0 - k * step].filter((c) => Math.abs(c - mid0) < diff / 2 + 0.05);
        const ok = cand.find((c) => !clashAt(c, rLab));
        if (ok != null) { mid = ok; break; }
      }
    }
    const lx = cx + rLab * Math.cos(mid);
    const ly = cy + rLab * Math.sin(mid);
    arcLabelPlaced.push({ x: lx, y: ly, w: lw });
    expandBounds(bounds, sPt.x, sPt.y, 12);
    expandBounds(bounds, ePt.x, ePt.y, 12);
    expandBounds(bounds, lx, ly, 18);

    const dimCol = th.classifyLabel(dim.label);
    const arcPath = (b1, b2) => {
      const p1 = { x: cx + rOut * Math.cos(b1), y: cy + rOut * Math.sin(b1) };
      const p2 = { x: cx + rOut * Math.cos(b2), y: cy + rOut * Math.sin(b2) };
      return `<path d="M ${fmt(p1.x)} ${fmt(p1.y)} A ${fmt(rOut)} ${fmt(rOut)} 0 ${b2 - b1 > Math.PI ? 1 : 0} 1 ${fmt(p2.x)} ${fmt(p2.y)}" fill="none" stroke="${dimCol}" stroke-width="1.2" stroke-dasharray="3,3" />`;
    };
    els.push(
      `<line x1="${fmt(sIn.x)}" y1="${fmt(sIn.y)}" x2="${fmt(sPt.x)}" y2="${fmt(sPt.y)}" stroke="${dimCol}" stroke-width="1" />`,
      `<line x1="${fmt(eIn.x)}" y1="${fmt(eIn.y)}" x2="${fmt(ePt.x)}" y2="${fmt(ePt.y)}" stroke="${dimCol}" stroke-width="1" />`
    );
    if (onArc) {
      const gh = gapHalf(mid);
      els.push(arcPath(a1, mid - gh), arcPath(mid + gh, a1 + diff));
    } else {
      els.push(arcPath(a1, a1 + diff));
    }
    // 호를 따라 읽히도록 접선 방향으로 돌린다 (뒤집혀 보이지 않게 -90~90도로 맞춤)
    let rot = (mid * 180) / Math.PI + 90;
    while (rot > 90) rot -= 180;
    while (rot <= -90) rot += 180;
    els.push(renderMathText(dim.label, lx, ly, { fontSize: 14, fill: dimCol, rotate: outH || (onArc && horiz) ? 0 : rot }));
    // 점 이름 등이 피하도록 호 점선과 호 글자 자리를 기록한다
    for (let t = a1; t <= a1 + diff; t += 0.08) {
      const x = cx + rOut * Math.cos(t), y = cy + rOut * Math.sin(t);
      __LABEL_BOXES.push({ x0: x - 2, y0: y - 2, x1: x + 2, y1: y + 2 });
    }
    const half = outH || (onArc && horiz) ? { w: lw, h: 9 } : { w: 12, h: 12 };
    __LABEL_BOXES.push({ x0: lx - half.w, y0: ly - half.h, x1: lx + half.w, y1: ly + half.h });
  }

  // 점 라벨
  if (spec.labels) {
    const labelList = spec.labels.map((item) => {
      if (typeof item === 'string' && item === 'O') {
        return { point: 'O', auto: true, ax: cx + (spec.centerLabelDx || 0), ay: cy + (spec.centerLabelDy != null ? spec.centerLabelDy : 14) };
      }
      return item;
    });
    els.push(renderPointLabels(pointMap, labelList, { x: cx, y: cy }, bounds, th, els));
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 7. 독립 부채꼴 도구 (No.148, 149 등 부채꼴 AOB + 현 + 반지름 점선 + 호 길이 치수)
 */
function drawSector(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const ox = spec.ox != null ? spec.ox : 85;
  const oy = spec.oy != null ? spec.oy : 175;
  const r = spec.radius || 110;
  const angleDeg = spec.angle != null ? spec.angle : 60;
  const startDeg = spec.startAngle != null ? spec.startAngle : -angleDeg;
  const a1 = rad(startDeg);
  const a2 = rad(startDeg + angleDeg);

  const O = { x: ox, y: oy };
  const A = { x: ox + r * Math.cos(a1), y: oy + r * Math.sin(a1) };
  const B = { x: ox + r * Math.cos(a2), y: oy + r * Math.sin(a2) };
  const bounds = createBounds();
  expandBounds(bounds, O.x, O.y, 12);
  expandBounds(bounds, A.x, A.y, 12);
  expandBounds(bounds, B.x, B.y, 12);
  // 호 전체를 그림 범위에 넣는다(양 끝점만 넣으면 호가 잘림, 11/28)
  for (let t = 0; t <= 36; t++) { const a = a1 + (a2 - a1) * t / 36, rr = r + (spec.arcLabel ? 30 : 6); expandBounds(bounds, ox + rr * Math.cos(a), oy + rr * Math.sin(a), 4); }

  const els = [];
  const fillCol = th.resolveShadeFill(spec.shade, spec.fill);
  const large = angleDeg > 180 ? 1 : 0;

  els.push(
    `<path d="M ${fmt(O.x)} ${fmt(O.y)} L ${fmt(A.x)} ${fmt(A.y)} A ${fmt(r)} ${fmt(r)} 0 ${large} 1 ${fmt(B.x)} ${fmt(B.y)} Z" fill="${fillCol}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`
  );

  if (spec.showChord) {
    els.push(
      `<line x1="${fmt(A.x)}" y1="${fmt(A.y)}" x2="${fmt(B.x)}" y2="${fmt(B.y)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round" />`
    );
  }

  if (spec.radiusLabel) {
    const midOA = { x: (O.x + A.x) / 2, y: (O.y + A.y) / 2 };
    const dOA = vecUnit(vecSub(A, O));
    const perpOA = { x: dOA.y, y: -dOA.x };
    const lx = midOA.x + perpOA.x * 16;
    const ly = midOA.y + perpOA.y * 16;
    const half = String(spec.radiusLabel).length * 3.6, far = 18 + half * Math.abs(perpOA.x);
    const tx = midOA.x + perpOA.x * far, ty = midOA.y + perpOA.y * far;
    expandBounds(bounds, tx - half, ty, 10); expandBounds(bounds, tx + half, ty, 10);
    const rCol = th.classifyLabel(spec.radiusLabel);
    els.push(
      `<path d="M ${fmt(O.x)} ${fmt(O.y)} Q ${fmt(lx)} ${fmt(ly)} ${fmt(A.x)} ${fmt(A.y)}" fill="none" stroke="${rCol}" stroke-width="1.2" stroke-dasharray="3,3" />`,
      renderMathText(spec.radiusLabel, tx, ty, { fontSize: 14, fill: rCol })
    );
  }

  if (spec.arcLabel) {
    const rOut = r + 14;
    const sPt = { x: ox + rOut * Math.cos(a1), y: oy + rOut * Math.sin(a1) };
    const ePt = { x: ox + rOut * Math.cos(a2), y: oy + rOut * Math.sin(a2) };
    const mid = (a1 + a2) / 2;
    const dA = a2 - a1;
    // 점선으로 통일하고 글자는 점선 틈 안(호 위)에 넣는다. 호가 짧으면 바깥에 놓는다.
    const lwF = Math.max(16, String(spec.arcLabel).length * 8.6);
    const gh = (lwF / 2 + 5) / rOut;
    const onArc = mid - gh > a1 + 0.04 && mid + gh < a2 - 0.04;
    const rL = onArc ? rOut : rOut + 13;
    const lx = ox + rL * Math.cos(mid);
    const ly = oy + rL * Math.sin(mid);
    expandBounds(bounds, sPt.x, sPt.y, 14);
    expandBounds(bounds, ePt.x, ePt.y, 14);
    expandBounds(bounds, lx, ly, 20);
    const aCol = th.classifyLabel(spec.arcLabel);
    const ap = (b1, b2) => {
      const p1 = { x: ox + rOut * Math.cos(b1), y: oy + rOut * Math.sin(b1) };
      const p2 = { x: ox + rOut * Math.cos(b2), y: oy + rOut * Math.sin(b2) };
      return `<path d="M ${fmt(p1.x)} ${fmt(p1.y)} A ${fmt(rOut)} ${fmt(rOut)} 0 ${b2 - b1 > Math.PI ? 1 : 0} 1 ${fmt(p2.x)} ${fmt(p2.y)}" fill="none" stroke="${aCol}" stroke-width="1.2" stroke-dasharray="3,3" />`;
    };
    els.push(
      `<line x1="${fmt(A.x)}" y1="${fmt(A.y)}" x2="${fmt(sPt.x)}" y2="${fmt(sPt.y)}" stroke="${aCol}" stroke-width="1" />`,
      `<line x1="${fmt(B.x)}" y1="${fmt(B.y)}" x2="${fmt(ePt.x)}" y2="${fmt(ePt.y)}" stroke="${aCol}" stroke-width="1" />`
    );
    if (onArc) els.push(ap(a1, mid - gh), ap(mid + gh, a2)); else els.push(ap(a1, a2));
    let rotS = (mid * 180) / Math.PI + 90;
    while (rotS > 90) rotS -= 180;
    while (rotS <= -90) rotS += 180;
    els.push(renderMathText(spec.arcLabel, lx, ly, { fontSize: 14, fill: aCol, rotate: rotS }));
  }

  const names = spec.vertexNames || ['O', 'A', 'B'];
  const pointMap = { [names[0]]: O, [names[1]]: A, [names[2]]: B };
  const side = spec.arcLabel ? 1.1 : 0.35, mid0 = (a1 + a2) / 2, at = (P, a, d) => ({ x: P.x + d * Math.cos(a), y: P.y + d * Math.sin(a) });
  const pO = at(O, mid0 + Math.PI, 15), pA = at(A, a1 - side, 15), pB = at(B, a2 + side, 15);
  els.push(
    renderPointLabels(
      pointMap,
      [
        { point: names[0], x: pO.x, y: pO.y },
        { point: names[1], x: pA.x, y: pA.y },
        { point: names[2], x: pB.x, y: pB.y }
      ],
      O,
      bounds,
      th
    )
  );

  return wrapSvg(els, bounds, spec);
}

/**
 * 8. 입체도형 도구 (구, 사각뿔, 원뿔, 원기둥, 삼각기둥 — 선 굵기 2, 뒷면 점선)
 */
function drawSolid3D(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx || 120;
  const cy = spec.cy || 110;
  const r = spec.radius || 65;
  const bounds = createBounds();
  const els = [];
  const shaded = spec.shade === 'gray' || spec.shade === true;

  if (spec.shape === 'sphere') {
    const ry = r * 0.34;
    expandBounds(bounds, cx - r, cy - r, 8);
    expandBounds(bounds, cx + r, cy + r, 8);
    els.push(
      `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${shaded ? th.shade : '#FFFFFF'}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<path d="M ${fmt(cx - r)} ${fmt(cy)} A ${fmt(r)} ${fmt(ry)} 0 0 1 ${fmt(cx + r)} ${fmt(cy)}" fill="none" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<path d="M ${fmt(cx - r)} ${fmt(cy)} A ${fmt(r)} ${fmt(ry)} 0 0 0 ${fmt(cx + r)} ${fmt(cy)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`
    );
  } else if (spec.shape === 'square_pyramid') {
    const apex = { x: cx, y: cy - r * 0.95 };
    const pLeft = { x: cx - r * 0.9, y: cy + r * 0.35 };
    const pFront = { x: cx + r * 0.05, y: cy + r * 0.85 };
    const pRight = { x: cx + r * 0.9, y: cy + r * 0.28 };
    const pBack = { x: cx - r * 0.05, y: cy - r * 0.05 };
    [apex, pLeft, pFront, pRight, pBack].forEach((p) => expandBounds(bounds, p.x, p.y, 8));
    els.push(
      `<polygon points="${fmt(apex.x)},${fmt(apex.y)} ${fmt(pLeft.x)},${fmt(pLeft.y)} ${fmt(pFront.x)},${fmt(pFront.y)} ${fmt(pRight.x)},${fmt(pRight.y)}" fill="${shaded ? th.shade : '#FFFFFF'}" stroke="none" />`,
      `<line x1="${fmt(pLeft.x)}" y1="${fmt(pLeft.y)}" x2="${fmt(pBack.x)}" y2="${fmt(pBack.y)}" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<line x1="${fmt(pBack.x)}" y1="${fmt(pBack.y)}" x2="${fmt(pRight.x)}" y2="${fmt(pRight.y)}" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<line x1="${fmt(apex.x)}" y1="${fmt(apex.y)}" x2="${fmt(pBack.x)}" y2="${fmt(pBack.y)}" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<polygon points="${fmt(apex.x)},${fmt(apex.y)} ${fmt(pLeft.x)},${fmt(pLeft.y)} ${fmt(pFront.x)},${fmt(pFront.y)} ${fmt(pRight.x)},${fmt(pRight.y)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      `<line x1="${fmt(apex.x)}" y1="${fmt(apex.y)}" x2="${fmt(pFront.x)}" y2="${fmt(pFront.y)}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
  } else if (spec.shape === 'cone') {
    const apex = { x: cx, y: cy - r * 0.95 };
    const baseY = cy + r * 0.65;
    const rx = r * 0.85;
    const ry = r * 0.28;
    expandBounds(bounds, cx - rx, apex.y, 8);
    expandBounds(bounds, cx + rx, baseY + ry, 8);
    els.push(
      `<path d="M ${fmt(cx - rx)} ${fmt(baseY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx + rx)} ${fmt(baseY)}" fill="none" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<path d="M ${fmt(cx - rx)} ${fmt(baseY)} A ${fmt(rx)} ${fmt(ry)} 0 0 0 ${fmt(cx + rx)} ${fmt(baseY)} L ${fmt(apex.x)} ${fmt(apex.y)} Z" fill="${shaded ? th.shade : 'none'}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`
    );
  } else if (spec.shape === 'cylinder') {
    const topY = cy - r * 0.65;
    const botY = cy + r * 0.65;
    const rx = r * 0.78;
    const ry = r * 0.26;
    expandBounds(bounds, cx - rx, topY - ry, 8);
    expandBounds(bounds, cx + rx, botY + ry, 8);
    els.push(
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="${shaded ? th.shade : 'none'}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<path d="M ${fmt(cx - rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx + rx)} ${fmt(botY)}" fill="none" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<path d="M ${fmt(cx - rx)} ${fmt(topY)} L ${fmt(cx - rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 0 ${fmt(cx + rx)} ${fmt(botY)} L ${fmt(cx + rx)} ${fmt(topY)}" fill="${shaded ? th.shade : 'none'}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
  } else {
    // triangular_prism
    const t1 = [
      { x: cx, y: cy - r * 0.9 },
      { x: cx - r * 0.7, y: cy - r * 0.35 },
      { x: cx + r * 0.7, y: cy - r * 0.35 }
    ];
    const dy = r * 1.1;
    const b1 = t1.map((p) => ({ x: p.x, y: p.y + dy }));
    t1.concat(b1).forEach((p) => expandBounds(bounds, p.x, p.y, 8));
    els.push(
      `<polygon points="${t1.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ')}" fill="${shaded ? th.shade : 'none'}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      `<line x1="${fmt(t1[1].x)}" y1="${fmt(t1[1].y)}" x2="${fmt(b1[1].x)}" y2="${fmt(b1[1].y)}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<line x1="${fmt(t1[2].x)}" y1="${fmt(t1[2].y)}" x2="${fmt(b1[2].x)}" y2="${fmt(b1[2].y)}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<line x1="${fmt(b1[1].x)}" y1="${fmt(b1[1].y)}" x2="${fmt(b1[2].x)}" y2="${fmt(b1[2].y)}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<line x1="${fmt(t1[0].x)}" y1="${fmt(t1[0].y)}" x2="${fmt(b1[0].x)}" y2="${fmt(b1[0].y)}" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<line x1="${fmt(b1[1].x)}" y1="${fmt(b1[1].y)}" x2="${fmt(b1[0].x)}" y2="${fmt(b1[0].y)}" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<line x1="${fmt(b1[2].x)}" y1="${fmt(b1[2].y)}" x2="${fmt(b1[0].x)}" y2="${fmt(b1[0].y)}" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`
    );
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 도구 이름에 따라 동적으로 실행하는 통합 디스패처
 */
// 그림은 크게, 글자는 작게: 도형을 1.35배로 키우고 글자 크기는 0.8배로 줄인다
const TEXT_K = 0.8;
function enlargeFigure(svg) {
  const k = 1.35, lk = 0.85;
  const n = (v) => String(Math.round(v * 100) / 100);
  return svg
    .replace(/(<svg [^>]*?width=")([0-9.]+)(" height=")([0-9.]+)"/, (m, a, w, b, h) => a + n(w * k) + b + n(h * k) + '"')
    .replace(/font-size="([0-9.]+)"/g, (m, v) => `font-size="${n(v * TEXT_K)}"`)
    .replace(/stroke-width="([0-9.]+)"/g, (m, v) => `stroke-width="${n(v * lk)}"`);
}

function renderFigure(toolName, data) {
  __HAS_DOT = JSON.stringify(arguments[1] || '').includes('"mark":"dot"');
  __LABEL_BOXES = [];
  const map = {
    drawTriangle,
    drawPolygon,
    drawIntersectingLines,
    drawCompositePolygons,
    drawCircleFigure,
    drawSector,
    drawSolid3D,
    drawGeometryScene
  };
  if (!map[toolName]) {
    throw new Error(`존재하지 않는 그림 도구입니다: "${toolName}"`);
  }
  return enlargeFigure(map[toolName](data));
}

module.exports = {
  drawTriangle,
  drawPolygon,
  drawIntersectingLines,
  drawCompositePolygons,
  drawCircleFigure,
  drawSector,
  drawSolid3D,
  drawGeometryScene,
  renderFigure
};


// ===== NEW_TOOLS ===== a_h_coord28.js
;(function(){const box={exports:{}};(function(module,exports){
/**
 * 중학교 수학 좌표평면·수직선 등분·포물선 터널 흑백 SVG 생성기 (K28A)
 *
 * [도구 1] drawCoordPlaneK28A(input)
 * - 단일 좌표평면, 3열 5지선다 다중 패널(panels), 상단 대표 그래프 + 하단 3열 5지선다(main + panels),
 *   또는 하단 <보기> 박스(bogiBox)가 포함된 좌표평면을 그린다.
 * - x, y 범위와 눈금, 모눈, 축 이름(한글 가능), 원점, 직선, 반직선/구간 직선(xMin, xMax), 이차함수,
 *   반비례 곡선(positiveOnly, negativeOnly 지원), 꺾은선, 점, 점선 수선, 직각 표시, 눈금 숫자(지시선 leader 지원),
 *   다각형 색칠, 세로 분수 및 위첨자(²) 식 이름표(자신의 선/곡선 끝에 자동 부착 또는 지시선 leaderTo 지원)를 그린다.
 * - 모든 글자(식 이름표, 점 이름, 눈금 숫자, 축 이름, 원점)는 사각형-선분 교차 검사를 통해 겹침이 없는 후보 위치에 놓는다.
 *
 * input JSON 형식 (drawCoordPlaneK28A):
 * {
 *   xRange?: [number, number],         // x축 범위 [xmin, xmax] (단일 패널일 때 필수)
 *   yRange?: [number, number],         // y축 범위 [ymin, ymax] (단일 패널일 때 필수)
 *   width?: number,                    // SVG 너비 (기본 380, 다중 패널은 420 고정)
 *   height?: number,                   // SVG 높이 (기본 330)
 *   equalAspect?: boolean,             // 가로·세로 1:1 비율 유지 여부
 *   grid?: { xStep?: number, yStep?: number },
 *   axes?: {
 *     xLabel?: string,                 // x축 이름 (기본 "x", 한글 가능)
 *     yLabel?: string,                 // y축 이름 (기본 "y", 한글 가능)
 *     showOrigin?: boolean,            // 원점 O 표시 여부 (기본 true)
 *     originLabel?: string             // 원점 글자 (기본 "O")
 *   },
 *   ticks?: {
 *     x?: (number | { val: number, label: string, dx?: number, dy?: number })[],
 *     y?: (number | { val: number, label: string, dx?: number, dy?: number, leader?: boolean })[]
 *   },
 *   polygons?: [{ points: [number, number][], fill?: string, stroke?: boolean }],
 *   lines?: [{
 *     m?: number, b?: number,          // y = m*x + b
 *     xVert?: number,                  // 수직선 x = xVert
 *     xMin?: number, xMax?: number,    // 정의역 제한 (예: x > 0 이면 xMin: 0)
 *     label?: string,                  // 식 이름표 (선 끝에 자동 부착)
 *     labelAt?: "start" | "end",
 *     dx?: number, dy?: number,
 *     strokeWidth?: number, dash?: boolean
 *   }],
 *   quadratics?: [{
 *     a: number, h: number, k: number, // y = a(x - h)^2 + k
 *     xMin?: number, xMax?: number,
 *     label?: string,
 *     labelAt?: "start" | "end",
 *     dx?: number, dy?: number,
 *     strokeWidth?: number, dash?: boolean
 *   }],
 *   hyperbolas?: [{
 *     k: number,                       // y = k / x
 *     positiveOnly?: boolean,          // x > 0 만 그리기
 *     negativeOnly?: boolean,          // x < 0 만 그리기
 *     label?: string,
 *     labelPos?: string,               // "q1_top"|"q1_right"|"q2_top"|"q2_left"|"q3_bottom"|"q3_left"|"q4_bottom"|"q4_right"
 *     leaderTo?: [number, number],     // 곡선 위의 한 점 [x, y]로 지시선 화살표 연결
 *     labelCoord?: [number, number],   // leaderTo 사용 시 이름표 좌표 [x, y]
 *     dx?: number, dy?: number,
 *     strokeWidth?: number, dash?: boolean
 *   }],
 *   polylines?: [{ points: [number, number][], strokeWidth?: number, dash?: boolean, label?: string }],
 *   segments?: [{ x1: number, y1: number, x2: number, y2: number, strokeWidth?: number, dash?: boolean, label?: string }],
 *   dropLines?: [{ x: number, y: number, toX?: boolean, toY?: boolean }],
 *   rightAngles?: [{ vertex: [number, number], p1: [number, number], p2: [number, number], size?: number }],
 *   points?: [{ x: number, y: number, r?: number, dot?: boolean, label?: string, italic?: boolean, leaderTo?: [number, number], dx?: number, dy?: number }],
 *   labels?: [{ x: number, y: number, text: string, italic?: boolean, dx?: number, dy?: number }],
 *   bogiBox?: {                        // 하단 <보기> 상자 (No.3 유형)
 *     title?: string,                  // 기본 "<보기>"
 *     items: [{ mark: string, expr: string }] // 2열 배치되는 식 목록 (세로 분수 자동 렌더링)
 *   },
 *   main?: PanelObject,                // 상단 대표 그래프 (No.10 유형)
 *   panels?: [PanelObject, ...]        // 3열 격자 보기 그래프 배열 (①~⑤, 전체 폭 420 고정)
 * }
 *
 * 입력 예시 1 (drawCoordPlaneK28A):
 * {
 *   "xRange": [-5, 5],
 *   "yRange": [-5, 5],
 *   "axes": { "xLabel": "x", "yLabel": "y", "showOrigin": true },
 *   "hyperbolas": [
 *     { "k": 3, "label": "y=(3)/(x)", "leaderTo": [1.5, 2], "labelCoord": [-2.6, 2.2] },
 *     { "k": 6, "label": "㉠", "labelPos": "q3_left", "strokeWidth": 1.8 }
 *   ],
 *   "bogiBox": {
 *     "title": "<보기>",
 *     "items": [
 *       { "mark": "(ㄱ)", "expr": "y=(6)/(x)" },
 *       { "mark": "(ㄴ)", "expr": "y=(1)/(2x)" },
 *       { "mark": "(ㄷ)", "expr": "xy=(3)/(2)" },
 *       { "mark": "(ㄹ)", "expr": "xy=5" }
 *     ]
 *   }
 * }
 *
 * [도구 2] drawNumberLineSubdivK28A(input)
 * - 양쪽 화살표가 있는 수직선, 정수 눈금과 숫자, 단위 구간을 n등분하는 호와 등분 빗금(subdivisions),
 *   그리고 수직선 위의 점과 이름표를 흑백 SVG로 그린다 (No.2 유형).
 *
 * input JSON 형식 (drawNumberLineSubdivK28A):
 * {
 *   range: [number, number],           // [최솟값, 최댓값] (예: [-5, 5])
 *   step?: number,                     // 정수 눈금 간격 (기본 1)
 *   subdivisions?: [{
 *     from: number,                    // 등분 시작 정수 (예: -1)
 *     to: number,                      // 등분 끝 정수 (예: 0)
 *     parts: number,                   // 등분 개수 (예: 2 또는 3)
 *     tickCount?: number               // 호 위의 같은 길이 빗금 개수 (기본 2)
 *   }],
 *   points: [{
 *     value: number,                   // 점의 수직선 좌표
 *     label: string,                   // 점 이름 (예: "A")
 *     dx?: number, dy?: number
 *   }],
 *   width?: number                     // SVG 너비 (기본 400)
 * }
 *
 * 입력 예시 2 (drawNumberLineSubdivK28A):
 * {
 *   "range": [-5, 5],
 *   "subdivisions": [
 *     { "from": -1, "to": 0, "parts": 2, "tickCount": 2 },
 *     { "from": 1, "to": 2, "parts": 3, "tickCount": 2 },
 *     { "from": 4, "to": 5, "parts": 2, "tickCount": 2 }
 *   ],
 *   "points": [
 *     { "value": -5, "label": "A" },
 *     { "value": -3, "label": "B" },
 *     { "value": -0.5, "label": "C" },
 *     { "value": 1.666667, "label": "D" },
 *     { "value": 4.5, "label": "E" }
 *   ]
 * }
 *
 * [도구 3] drawParabolaTunnelK28A(input)
 * - 폭과 중앙 높이가 주어진 포물선 모양의 아치형 터널(격자 무늬 아치 테두리, 중앙 높이 수선 및 점선 치수 호,
 *   밑면 폭 점선 치수 호, 중앙에서 일정 거리 떨어진 지점의 높이 수선 및 지시 화살표 치수)을 그린다 (No.12 유형).
 *
 * input JSON 형식 (drawParabolaTunnelK28A):
 * {
 *   span: number,                      // 터널 바닥 전체 폭 (> 0, 예: 24)
 *   centerHeight: number,              // 바닥 중앙에서 터널 높이 (> 0, 예: 8)
 *   offsetX: number,                   // 중앙으로부터 떨어진 거리 (0 < offsetX < span/2, 예: 6)
 *   spanLabel: string,                 // 전체 폭 치수 문자열 (예: "24 m")
 *   centerHeightLabel: string,         // 중앙 높이 치수 문자열 (예: "8 m")
 *   offsetXLabel: string,              // 떨어진 거리 치수 문자열 (예: "6 m")
 *   targetHeightLabel: string,         // 구하는 높이 치수 문자열 (예: "h m")
 *   width?: number                     // SVG 너비 (기본 390)
 * }
 *
 * 입력 예시 3 (drawParabolaTunnelK28A):
 * {
 *   "span": 24, "centerHeight": 8, "offsetX": 6,
 *   "spanLabel": "24 m", "centerHeightLabel": "8 m",
 *   "offsetXLabel": "6 m", "targetHeightLabel": "h m"
 * }
 */

function escXml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fmtNum(n) {
  return Number(Number(n).toFixed(2));
}

function distPtSeg(px, py, x1, y1, x2, y2) {
  const vx = x2 - x1;
  const vy = y2 - y1;
  const l2 = vx * vx + vy * vy;
  if (l2 === 0) return Math.hypot(px - x1, py - y1);
  let t = ((px - x1) * vx + (py - y1) * vy) / l2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * vx), py - (y1 + t * vy));
}

function orient2d(ax, ay, bx, by, cx, cy) {
  return (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
}

function onSeg(ax, ay, bx, by, px, py) {
  return (
    px >= Math.min(ax, bx) - 1e-7 &&
    px <= Math.max(ax, bx) + 1e-7 &&
    py >= Math.min(ay, by) - 1e-7 &&
    py <= Math.max(ay, by) + 1e-7
  );
}

function segsIntersect(x1, y1, x2, y2, x3, y3, x4, y4) {
  const o1 = orient2d(x1, y1, x2, y2, x3, y3);
  const o2 = orient2d(x1, y1, x2, y2, x4, y4);
  const o3 = orient2d(x3, y3, x4, y4, x1, y1);
  const o4 = orient2d(x3, y3, x4, y4, x2, y2);
  if (((o1 > 0 && o2 < 0) || (o1 < 0 && o2 > 0)) && ((o3 > 0 && o4 < 0) || (o3 < 0 && o4 > 0))) {
    return true;
  }
  if (Math.abs(o1) < 1e-7 && onSeg(x1, y1, x2, y2, x3, y3)) return true;
  if (Math.abs(o2) < 1e-7 && onSeg(x1, y1, x2, y2, x4, y4)) return true;
  if (Math.abs(o3) < 1e-7 && onSeg(x3, y3, x4, y4, x1, y1)) return true;
  if (Math.abs(o4) < 1e-7 && onSeg(x3, y3, x4, y4, x2, y2)) return true;
  return false;
}

function rectIntersectsSeg(rx, ry, rw, rh, x1, y1, x2, y2, pad) {
  const p = pad || 0;
  const left = rx - p;
  const right = rx + rw + p;
  const top = ry - p;
  const bottom = ry + rh + p;
  if (
    (x1 >= left && x1 <= right && y1 >= top && y1 <= bottom) ||
    (x2 >= left && x2 <= right && y2 >= top && y2 <= bottom)
  ) {
    return true;
  }
  if (segsIntersect(left, top, right, top, x1, y1, x2, y2)) return true;
  if (segsIntersect(right, top, right, bottom, x1, y1, x2, y2)) return true;
  if (segsIntersect(right, bottom, left, bottom, x1, y1, x2, y2)) return true;
  if (segsIntersect(left, bottom, left, top, x1, y1, x2, y2)) return true;
  return false;
}

function rectsOverlap(a, b, pad) {
  const p = pad || 0;
  return !(
    a.x + a.w + p <= b.x ||
    b.x + b.w + p <= a.x ||
    a.y + a.h + p <= b.y ||
    b.y + b.h + p <= a.y
  );
}

function parseMathTokens(str) {
  const s = String(str).trim();
  const tokens = [];
  let i = 0;
  while (i < s.length) {
    const fracMatch = s.slice(i).match(/^\(([^()]+)\)\/\(([^()]+)\)/);
    if (fracMatch) {
      tokens.push({ type: "frac", num: fracMatch[1], den: fracMatch[2] });
      i += fracMatch[0].length;
      continue;
    }
    const simpleFrac = s.slice(i).match(/^([0-9a-zA-Z]+)\/([0-9a-zA-Z]+)/);
    if (simpleFrac) {
      tokens.push({ type: "frac", num: simpleFrac[1], den: simpleFrac[2] });
      i += simpleFrac[0].length;
      continue;
    }
    let j = i;
    while (j < s.length) {
      if (s.slice(j).match(/^\(([^()]+)\)\/\(([^()]+)\)/)) break;
      if (j > i && s.slice(j).match(/^([0-9a-zA-Z]+)\/([0-9a-zA-Z]+)/)) break;
      j++;
    }
    if (j === i) j++;
    tokens.push({ type: "text", val: s.slice(i, j) });
    i = j;
  }
  return tokens;
}

function charWidth(ch, fontSize) {
  if (/[가-힣]/.test(ch)) return fontSize * 0.95;
  if (/[①-⑤㉠-㉤]/.test(ch)) return fontSize * 1.0;
  if (/[A-Z]/.test(ch)) return fontSize * 0.72;
  if (/[a-z0-9]/.test(ch)) return fontSize * 0.56;
  if (ch === "²" || ch === "³") return fontSize * 0.45;
  if (ch === "-" || ch === "+" || ch === "=") return fontSize * 0.62;
  if (ch === " ") return fontSize * 0.32;
  return fontSize * 0.55;
}

function measurePlainText(str, fontSize) {
  let w = 0;
  for (const ch of String(str)) w += charWidth(ch, fontSize);
  return Math.max(w, fontSize * 0.4);
}

function measureRichLabel(str, fontSize) {
  const tokens = parseMathTokens(str);
  let totalW = 0;
  let hasFrac = false;
  for (const tk of tokens) {
    if (tk.type === "text") {
      totalW += measurePlainText(tk.val, fontSize);
    } else if (tk.type === "frac") {
      hasFrac = true;
      const nw = measurePlainText(tk.num, fontSize * 0.85);
      const dw = measurePlainText(tk.den, fontSize * 0.85);
      totalW += Math.max(nw, dw) + 8;
    }
  }
  const totalH = hasFrac ? fontSize * 2.35 : fontSize * 1.25;
  return { w: totalW + 4, h: totalH, hasFrac, tokens };
}

function renderPlainSpans(str, fontSize, defaultItalic) {
  let out = "";
  const s = String(str);
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === "²") {
      out += `<tspan dy="${fmtNum(-fontSize * 0.38)}" font-size="${fmtNum(fontSize * 0.75)}" font-style="normal">2</tspan><tspan dy="${fmtNum(fontSize * 0.38)}"></tspan>`;
    } else if (/[a-zA-Z]/.test(ch)) {
      const st = defaultItalic !== false ? "italic" : "normal";
      out += `<tspan font-family="Times New Roman, serif" font-style="${st}">${escXml(ch)}</tspan>`;
    } else if (ch === "-") {
      out += `<tspan font-family="Times New Roman, serif" font-style="normal">−</tspan>`;
    } else {
      out += `<tspan font-style="normal">${escXml(ch)}</tspan>`;
    }
  }
  return out;
}

function renderRichLabelSVG(cx, cy, str, fontSize, defaultItalic) {
  const info = measureRichLabel(str, fontSize);
  if (!info.hasFrac) {
    return {
      svg: `<text x="${fmtNum(cx)}" y="${fmtNum(cy + fontSize * 0.35)}" text-anchor="middle" font-family="Times New Roman, Malgun Gothic, serif" font-size="${fontSize}" fill="#000">${renderPlainSpans(str, fontSize, defaultItalic)}</text>`,
      box: { x: cx - info.w / 2, y: cy - info.h / 2, w: info.w, h: info.h }
    };
  }
  let curX = cx - (info.w - 4) / 2;
  let parts = [];
  const fSize = Math.round(fontSize * 0.88);
  for (const tk of info.tokens) {
    if (tk.type === "text") {
      const tw = measurePlainText(tk.val, fontSize);
      const tx = curX + tw / 2;
      parts.push(
        `<text x="${fmtNum(tx)}" y="${fmtNum(cy + fontSize * 0.34)}" text-anchor="middle" font-family="Times New Roman, Malgun Gothic, serif" font-size="${fontSize}" fill="#000">${renderPlainSpans(tk.val, fontSize, defaultItalic)}</text>`
      );
      curX += tw;
    } else if (tk.type === "frac") {
      const nw = measurePlainText(tk.num, fSize);
      const dw = measurePlainText(tk.den, fSize);
      const fw = Math.max(nw, dw) + 6;
      const fx = curX + fw / 2;
      const barY = cy - 1;
      parts.push(
        `<text x="${fmtNum(fx)}" y="${fmtNum(barY - 4)}" text-anchor="middle" font-family="Times New Roman, Malgun Gothic, serif" font-size="${fSize}" fill="#000">${renderPlainSpans(tk.num, fSize, defaultItalic)}</text>`
      );
      parts.push(
        `<line x1="${fmtNum(curX + 1)}" y1="${fmtNum(barY)}" x2="${fmtNum(curX + fw - 1)}" y2="${fmtNum(barY)}" stroke="#000" stroke-width="1.1"/>`
      );
      parts.push(
        `<text x="${fmtNum(fx)}" y="${fmtNum(barY + fSize + 1)}" text-anchor="middle" font-family="Times New Roman, Malgun Gothic, serif" font-size="${fSize}" fill="#000">${renderPlainSpans(tk.den, fSize, defaultItalic)}</text>`
      );
      curX += fw + 2;
    }
  }
  return {
    svg: `<g>${parts.join("")}</g>`,
    box: { x: cx - info.w / 2, y: cy - info.h / 2, w: info.w, h: info.h }
  };
}

function chooseBestLabelPos(anchorX, anchorY, text, fontSize, defaultItalic, obstacles, prefDx, prefDy, bounds) {
  const info = measureRichLabel(text, fontSize);
  const w = info.w;
  const h = info.h;
  const candidates = [];
  if (typeof prefDx === "number" || typeof prefDy === "number") {
    const dx0 = prefDx || 0;
    const dy0 = prefDy || 0;
    candidates.push({ cx: anchorX + dx0, cy: anchorY + dy0, prefBoost: -500 });
  }
  const dirs = [
    [1, -1], [-1, -1], [1, 1], [-1, 1],
    [0, -1], [0, 1], [1, 0], [-1, 0],
    [1.3, -0.6], [-1.3, -0.6], [1.3, 0.6], [-1.3, 0.6],
    [0.6, -1.3], [-0.6, -1.3], [0.6, 1.3], [-0.6, 1.3]
  ];
  const dists = [11, 15, 20, 26, 33];
  for (const d of dists) {
    for (const [ux, uy] of dirs) {
      const len = Math.hypot(ux, uy);
      const nx = ux / len;
      const ny = uy / len;
      const cx = anchorX + nx * (d + w * 0.32 * Math.abs(nx));
      const cy = anchorY + ny * (d + h * 0.32 * Math.abs(ny));
      candidates.push({ cx, cy, prefBoost: d * 0.8 });
    }
  }

  let best = candidates[0];
  let bestScore = Infinity;

  for (const c of candidates) {
    const rx = c.cx - w / 2;
    const ry = c.cy - h / 2;
    let penalty = c.prefBoost;

    if (typeof prefDx === "number" || typeof prefDy === "number") {
      const tx = anchorX + (prefDx || 0);
      const ty = anchorY + (prefDy || 0);
      penalty += Math.hypot(c.cx - tx, c.cy - ty) * 1.8;
    }

    if (bounds) {
      if (rx < bounds.minX) penalty += (bounds.minX - rx) * 40;
      if (ry < bounds.minY) penalty += (bounds.minY - ry) * 40;
      if (rx + w > bounds.maxX) penalty += (rx + w - bounds.maxX) * 40;
      if (ry + h > bounds.maxY) penalty += (ry + h - bounds.maxY) * 40;
    }

    for (const seg of obstacles.segments) {
      if (rectIntersectsSeg(rx, ry, w, h, seg.x1, seg.y1, seg.x2, seg.y2, 2)) {
        penalty += 2500;
      } else {
        const dSeg = distPtSeg(c.cx, c.cy, seg.x1, seg.y1, seg.x2, seg.y2);
        if (dSeg < Math.max(w, h) * 0.55) {
          penalty += (Math.max(w, h) * 0.55 - dSeg) * 18;
        }
      }
    }

    for (const pt of obstacles.points) {
      const box = { x: rx, y: ry, w, h };
      const pBox = { x: pt.x - (pt.r || 3) - 2, y: pt.y - (pt.r || 3) - 2, w: (pt.r || 3) * 2 + 4, h: (pt.r || 3) * 2 + 4 };
      if (rectsOverlap(box, pBox, 1)) penalty += 3000;
    }

    for (const b of obstacles.boxes) {
      if (rectsOverlap({ x: rx, y: ry, w, h }, b, 2)) {
        penalty += 4000;
      }
    }

    if (penalty < bestScore) {
      bestScore = penalty;
      best = c;
    }
  }

  const rendered = renderRichLabelSVG(best.cx, best.cy, text, fontSize, defaultItalic);
  obstacles.boxes.push(rendered.box);
  return { svg: rendered.svg, box: rendered.box, cx: best.cx, cy: best.cy };
}

function renderPanelK28A(panel, px0, py0, pw, ph, isSmall) {
  if (!Array.isArray(panel.xRange) || !Array.isArray(panel.yRange)) {
    throw new Error("xRange and yRange are required for drawCoordPlaneK28A panel.");
  }
  const [xMin, xMax] = panel.xRange;
  const [yMin, yMax] = panel.yRange;
  if (!(xMin < xMax && yMin < yMax)) {
    throw new Error("Invalid xRange or yRange.");
  }

  const fontSize = isSmall ? 13 : 14;
  const padL = isSmall ? 18 : 28;
  const padR = isSmall ? 20 : 32;
  const padT = isSmall ? 22 : 28;
  const padB = isSmall ? 18 : 26;

  let plotW = pw - padL - padR;
  let plotH = ph - padT - padB;
  let plotX = px0 + padL;
  let plotY = py0 + padT;

  if (panel.equalAspect) {
    const scale = Math.min(plotW / (xMax - xMin), plotH / (yMax - yMin));
    const nw = scale * (xMax - xMin);
    const nh = scale * (yMax - yMin);
    plotX += (plotW - nw) / 2;
    plotY += (plotH - nh) / 2;
    plotW = nw;
    plotH = nh;
  }

  const toX = (x) => plotX + ((x - xMin) / (xMax - xMin)) * plotW;
  const toY = (y) => plotY + ((yMax - y) / (yMax - yMin)) * plotH;

  const obstacles = { segments: [], points: [], boxes: [] };
  const svgParts = [];
  const labelSvgParts = [];

  const addSegObstacle = (x1, y1, x2, y2) => {
    obstacles.segments.push({ x1, y1, x2, y2 });
  };

  if (panel.title) {
    const tx = px0 + 12;
    const ty = py0 + 16;
    labelSvgParts.push(
      `<text x="${fmtNum(tx)}" y="${fmtNum(ty)}" font-family="Malgun Gothic, sans-serif" font-size="${isSmall ? 14 : 15}" fill="#000">${escXml(panel.title)}</text>`
    );
    obstacles.boxes.push({ x: tx - 2, y: ty - 14, w: 20, h: 18 });
  }

  // Polygons (shading)
  if (Array.isArray(panel.polygons)) {
    for (const poly of panel.polygons) {
      if (!Array.isArray(poly.points) || poly.points.length < 3) continue;
      const pts = poly.points.map(([x, y]) => `${fmtNum(toX(x))},${fmtNum(toY(y))}`).join(" ");
      const fill = poly.fill || "#e5e5e5";
      const stroke = poly.stroke ? `stroke="#000" stroke-width="1.3"` : `stroke="none"`;
      svgParts.push(`<polygon points="${pts}" fill="${fill}" ${stroke}/>`);
      if (poly.stroke) {
        for (let i = 0; i < poly.points.length; i++) {
          const p1 = poly.points[i];
          const p2 = poly.points[(i + 1) % poly.points.length];
          addSegObstacle(toX(p1[0]), toY(p1[1]), toX(p2[0]), toY(p2[1]));
        }
      }
    }
  }

  // Grid
  if (panel.grid) {
    const xs = panel.grid.xStep || 1;
    const ys = panel.grid.yStep || 1;
    for (let x = Math.ceil(xMin / xs) * xs; x <= xMax + 1e-9; x += xs) {
      const sx = toX(x);
      svgParts.push(`<line x1="${fmtNum(sx)}" y1="${fmtNum(plotY)}" x2="${fmtNum(sx)}" y2="${fmtNum(plotY + plotH)}" stroke="#ddd" stroke-width="0.8"/>`);
    }
    for (let y = Math.ceil(yMin / ys) * ys; y <= yMax + 1e-9; y += ys) {
      const sy = toY(y);
      svgParts.push(`<line x1="${fmtNum(plotX)}" y1="${fmtNum(sy)}" x2="${fmtNum(plotX + plotW)}" y2="${fmtNum(sy)}" stroke="#ddd" stroke-width="0.8"/>`);
    }
  }

  // Axes
  const axes = panel.axes || {};
  const ox = toX(0);
  const oy = toY(0);
  const xAxisVisible = yMin <= 0 && yMax >= 0;
  const yAxisVisible = xMin <= 0 && xMax >= 0;

  if (xAxisVisible) {
    const x1 = plotX;
    const x2 = plotX + plotW;
    svgParts.push(`<line x1="${fmtNum(x1)}" y1="${fmtNum(oy)}" x2="${fmtNum(x2)}" y2="${fmtNum(oy)}" stroke="#000" stroke-width="1.2"/>`);
    svgParts.push(`<polygon points="${fmtNum(x2 + 5)},${fmtNum(oy)} ${fmtNum(x2 - 3)},${fmtNum(oy - 3.2)} ${fmtNum(x2 - 3)},${fmtNum(oy + 3.2)}" fill="#000"/>`);
    addSegObstacle(x1, oy, x2 + 5, oy);
  }
  if (yAxisVisible) {
    const y1 = plotY + plotH;
    const y2 = plotY;
    svgParts.push(`<line x1="${fmtNum(ox)}" y1="${fmtNum(y1)}" x2="${fmtNum(ox)}" y2="${fmtNum(y2)}" stroke="#000" stroke-width="1.2"/>`);
    svgParts.push(`<polygon points="${fmtNum(ox)},${fmtNum(y2 - 5)} ${fmtNum(ox - 3.2)},${fmtNum(y2 + 3)} ${fmtNum(ox + 3.2)},${fmtNum(y2 + 3)}" fill="#000"/>`);
    addSegObstacle(ox, y1, ox, y2 - 5);
  }

  // Right angles
  if (Array.isArray(panel.rightAngles)) {
    for (const ra of panel.rightAngles) {
      const vx = toX(ra.vertex[0]);
      const vy = toY(ra.vertex[1]);
      const p1x = toX(ra.p1[0]);
      const p1y = toY(ra.p1[1]);
      const p2x = toX(ra.p2[0]);
      const p2y = toY(ra.p2[1]);
      const sz = ra.size || 8;
      const d1 = Math.hypot(p1x - vx, p1y - vy) || 1;
      const d2 = Math.hypot(p2x - vx, p2y - vy) || 1;
      const u1x = ((p1x - vx) / d1) * sz;
      const u1y = ((p1y - vy) / d1) * sz;
      const u2x = ((p2x - vx) / d2) * sz;
      const u2y = ((p2y - vy) / d2) * sz;
      const c1x = vx + u1x;
      const c1y = vy + u1y;
      const c2x = vx + u1x + u2x;
      const c2y = vy + u1y + u2y;
      const c3x = vx + u2x;
      const c3y = vy + u2y;
      svgParts.push(`<polyline points="${fmtNum(c1x)},${fmtNum(c1y)} ${fmtNum(c2x)},${fmtNum(c2y)} ${fmtNum(c3x)},${fmtNum(c3y)}" fill="none" stroke="#000" stroke-width="1.1"/>`);
      addSegObstacle(c1x, c1y, c2x, c2y);
      addSegObstacle(c2x, c2y, c3x, c3y);
    }
  }

  // DropLines
  if (Array.isArray(panel.dropLines)) {
    for (const dl of panel.dropLines) {
      const sx = toX(dl.x);
      const sy = toY(dl.y);
      if (dl.toX !== false) {
        svgParts.push(`<line x1="${fmtNum(sx)}" y1="${fmtNum(sy)}" x2="${fmtNum(sx)}" y2="${fmtNum(oy)}" stroke="#000" stroke-width="1.1" stroke-dasharray="3,3"/>`);
        addSegObstacle(sx, sy, sx, oy);
      }
      if (dl.toY !== false) {
        svgParts.push(`<line x1="${fmtNum(sx)}" y1="${fmtNum(sy)}" x2="${fmtNum(ox)}" y2="${fmtNum(sy)}" stroke="#000" stroke-width="1.1" stroke-dasharray="3,3"/>`);
        addSegObstacle(sx, sy, ox, sy);
      }
    }
  }

  // Segments
  const pendingCurveLabels = [];
  if (Array.isArray(panel.segments)) {
    for (const seg of panel.segments) {
      const sx1 = toX(seg.x1);
      const sy1 = toY(seg.y1);
      const sx2 = toX(seg.x2);
      const sy2 = toY(seg.y2);
      const sw = seg.strokeWidth || 1.5;
      const dash = seg.dash ? ` stroke-dasharray="4,3"` : "";
      svgParts.push(`<line x1="${fmtNum(sx1)}" y1="${fmtNum(sy1)}" x2="${fmtNum(sx2)}" y2="${fmtNum(sy2)}" stroke="#000" stroke-width="${sw}"${dash}/>`);
      addSegObstacle(sx1, sy1, sx2, sy2);
      if (seg.label) {
        pendingCurveLabels.push({ x: (sx1 + sx2) / 2, y: (sy1 + sy2) / 2, text: seg.label, dx: seg.dx, dy: seg.dy });
      }
    }
  }

  // Lines
  if (Array.isArray(panel.lines)) {
    for (const ln of panel.lines) {
      const sw = ln.strokeWidth || 1.6;
      const dash = ln.dash ? ` stroke-dasharray="4,3"` : "";
      let pts = [];
      if (typeof ln.xVert === "number") {
        const xv = ln.xVert;
        if (xv >= xMin && xv <= xMax) {
          pts = [[xv, yMin], [xv, yMax]];
        }
      } else {
        const m = ln.m !== undefined ? ln.m : 0;
        const b = ln.b !== undefined ? ln.b : 0;
        const lxMin = ln.xMin !== undefined ? Math.max(xMin, ln.xMin) : xMin;
        const lxMax = ln.xMax !== undefined ? Math.min(xMax, ln.xMax) : xMax;
        const candidates = [];
        const yAtMin = m * lxMin + b;
        if (yAtMin >= yMin - 1e-7 && yAtMin <= yMax + 1e-7) candidates.push([lxMin, yAtMin]);
        const yAtMax = m * lxMax + b;
        if (yAtMax >= yMin - 1e-7 && yAtMax <= yMax + 1e-7) candidates.push([lxMax, yAtMax]);
        if (Math.abs(m) > 1e-9) {
          const xAtYMin = (yMin - b) / m;
          if (xAtYMin > lxMin + 1e-7 && xAtYMin < lxMax - 1e-7) candidates.push([xAtYMin, yMin]);
          const xAtYMax = (yMax - b) / m;
          if (xAtYMax > lxMin + 1e-7 && xAtYMax < lxMax - 1e-7) candidates.push([xAtYMax, yMax]);
        }
        candidates.sort((a, c) => a[0] - c[0]);
        if (candidates.length >= 2) {
          pts = [candidates[0], candidates[candidates.length - 1]];
        }
      }
      if (pts.length === 2) {
        const sx1 = toX(pts[0][0]);
        const sy1 = toY(pts[0][1]);
        const sx2 = toX(pts[1][0]);
        const sy2 = toY(pts[1][1]);
        svgParts.push(`<line x1="${fmtNum(sx1)}" y1="${fmtNum(sy1)}" x2="${fmtNum(sx2)}" y2="${fmtNum(sy2)}" stroke="#000" stroke-width="${sw}"${dash}/>`);
        addSegObstacle(sx1, sy1, sx2, sy2);
        if (ln.label) {
          const atStart = ln.labelAt === "start";
          const ax = atStart ? sx1 : sx2;
          const ay = atStart ? sy1 : sy2;
          pendingCurveLabels.push({ x: ax, y: ay, text: ln.label, dx: ln.dx, dy: ln.dy });
        }
      }
    }
  }

  // Quadratics
  if (Array.isArray(panel.quadratics)) {
    for (const q of panel.quadratics) {
      const a = q.a;
      const h = q.h || 0;
      const k = q.k || 0;
      const qxMin = q.xMin !== undefined ? Math.max(xMin, q.xMin) : xMin;
      const qxMax = q.xMax !== undefined ? Math.min(xMax, q.xMax) : xMax;
      const N = 120;
      let segPts = [];
      const segmentsList = [];
      for (let i = 0; i <= N; i++) {
        const x = qxMin + ((qxMax - qxMin) * i) / N;
        const y = a * (x - h) * (x - h) + k;
        if (y >= yMin && y <= yMax) {
          segPts.push([toX(x), toY(y)]);
        } else if (segPts.length > 0) {
          segmentsList.push(segPts);
          segPts = [];
        }
      }
      if (segPts.length > 0) segmentsList.push(segPts);
      const sw = q.strokeWidth || 1.6;
      const dash = q.dash ? ` stroke-dasharray="4,3"` : "";
      let firstPt = null;
      let lastPt = null;
      for (const sp of segmentsList) {
        if (sp.length < 2) continue;
        if (!firstPt) firstPt = sp[0];
        lastPt = sp[sp.length - 1];
        const dStr = sp.map((p, idx) => `${idx === 0 ? "M" : "L"}${fmtNum(p[0])},${fmtNum(p[1])}`).join(" ");
        svgParts.push(`<path d="${dStr}" fill="none" stroke="#000" stroke-width="${sw}"${dash}/>`);
        for (let i = 0; i < sp.length - 1; i += 2) {
          const p1 = sp[i];
          const p2 = sp[Math.min(i + 2, sp.length - 1)];
          addSegObstacle(p1[0], p1[1], p2[0], p2[1]);
        }
      }
      if (q.label && (firstPt || lastPt)) {
        const pt = q.labelAt === "start" ? firstPt : lastPt;
        pendingCurveLabels.push({ x: pt[0], y: pt[1], text: q.label, dx: q.dx, dy: q.dy });
      }
    }
  }

  // Hyperbolas
  if (Array.isArray(panel.hyperbolas)) {
    for (const hyp of panel.hyperbolas) {
      const k = hyp.k;
      const sw = hyp.strokeWidth || 1.6;
      const dash = hyp.dash ? ` stroke-dasharray="4,3"` : "";
      const branches = [];
      if (!hyp.positiveOnly && xMin < -1e-4) {
        branches.push([xMin, Math.min(xMax, -1e-4), "neg"]);
      }
      if (!hyp.negativeOnly && xMax > 1e-4) {
        branches.push([Math.max(xMin, 1e-4), xMax, "pos"]);
      }
      const branchEnds = {};
      for (const [bMin, bMax, bTag] of branches) {
        const N = 100;
        let pts = [];
        for (let i = 0; i <= N; i++) {
          const x = bMin + ((bMax - bMin) * i) / N;
          const y = k / x;
          if (y >= yMin && y <= yMax) {
            pts.push([toX(x), toY(y)]);
          }
        }
        if (pts.length >= 2) {
          branchEnds[bTag] = { start: pts[0], end: pts[pts.length - 1], mid: pts[Math.floor(pts.length / 2)] };
          const dStr = pts.map((p, idx) => `${idx === 0 ? "M" : "L"}${fmtNum(p[0])},${fmtNum(p[1])}`).join(" ");
          svgParts.push(`<path d="${dStr}" fill="none" stroke="#000" stroke-width="${sw}"${dash}/>`);
          for (let i = 0; i < pts.length - 1; i += 2) {
            const p1 = pts[i];
            const p2 = pts[Math.min(i + 2, pts.length - 1)];
            addSegObstacle(p1[0], p1[1], p2[0], p2[1]);
          }
        }
      }
      if (hyp.label) {
        if (Array.isArray(hyp.leaderTo) && Array.isArray(hyp.labelCoord)) {
          const tx = toX(hyp.leaderTo[0]);
          const ty = toY(hyp.leaderTo[1]);
          const lx = toX(hyp.labelCoord[0]);
          const ly = toY(hyp.labelCoord[1]);
          const rendered = renderRichLabelSVG(lx, ly, hyp.label, fontSize, true);
          obstacles.boxes.push(rendered.box);
          labelSvgParts.push(rendered.svg);
          const startX = lx + rendered.box.w / 2 + 2;
          const startY = ly + 2;
          const ctrlX = (startX + tx) / 2 + 4;
          const ctrlY = Math.max(startY, ty) + 10;
          svgParts.push(`<path d="M${fmtNum(startX)},${fmtNum(startY)} Q${fmtNum(ctrlX)},${fmtNum(ctrlY)} ${fmtNum(tx)},${fmtNum(ty)}" fill="none" stroke="#000" stroke-width="1"/>`);
          const ang = Math.atan2(ty - ctrlY, tx - ctrlX);
          const a1x = tx - 6 * Math.cos(ang - 0.45);
          const a1y = ty - 6 * Math.sin(ang - 0.45);
          const a2x = tx - 6 * Math.cos(ang + 0.45);
          const a2y = ty - 6 * Math.sin(ang + 0.45);
          svgParts.push(`<polygon points="${fmtNum(tx)},${fmtNum(ty)} ${fmtNum(a1x)},${fmtNum(a1y)} ${fmtNum(a2x)},${fmtNum(a2y)}" fill="#000"/>`);
          addSegObstacle(startX, startY, tx, ty);
        } else {
          let anchor = null;
          if (hyp.labelPos === "q3_left" && branchEnds.neg) anchor = branchEnds.neg.mid;
          else if (hyp.labelPos === "q3_bottom" && branchEnds.neg) anchor = branchEnds.neg.end;
          else if (branchEnds.pos) anchor = branchEnds.pos.start;
          else if (branchEnds.neg) anchor = branchEnds.neg.start;
          if (anchor) {
            pendingCurveLabels.push({ x: anchor[0], y: anchor[1], text: hyp.label, dx: hyp.dx, dy: hyp.dy });
          }
        }
      }
    }
  }

  // Polylines
  if (Array.isArray(panel.polylines)) {
    for (const pl of panel.polylines) {
      if (!Array.isArray(pl.points) || pl.points.length < 2) continue;
      const sw = pl.strokeWidth || 1.6;
      const dash = pl.dash ? ` stroke-dasharray="4,3"` : "";
      const pts = pl.points.map(([x, y]) => [toX(x), toY(y)]);
      const dStr = pts.map((p, idx) => `${idx === 0 ? "M" : "L"}${fmtNum(p[0])},${fmtNum(p[1])}`).join(" ");
      svgParts.push(`<path d="${dStr}" fill="none" stroke="#000" stroke-width="${sw}"${dash}/>`);
      for (let i = 0; i < pts.length - 1; i++) {
        addSegObstacle(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
      }
    }
  }

  // Points (dots first)
  if (Array.isArray(panel.points)) {
    for (const pt of panel.points) {
      const sx = toX(pt.x);
      const sy = toY(pt.y);
      const r = pt.r || 3;
      if (pt.dot !== false) {
        svgParts.push(`<circle cx="${fmtNum(sx)}" cy="${fmtNum(sy)}" r="${r}" fill="#000"/>`);
        obstacles.points.push({ x: sx, y: sy, r });
      } else {
        obstacles.points.push({ x: sx, y: sy, r: 1.5 });
      }
    }
  }

  const bounds = { minX: px0 + 2, minY: py0 + 2, maxX: px0 + pw - 2, maxY: py0 + ph - 2 };

  // Axis labels x, y, O
  if (xAxisVisible && axes.xLabel !== "") {
    const xl = axes.xLabel || "x";
    const res = chooseBestLabelPos(plotX + plotW + 2, oy + 14, xl, fontSize, true, obstacles, 0, 0, bounds);
    labelSvgParts.push(res.svg);
  }
  if (yAxisVisible && axes.yLabel !== "") {
    const yl = axes.yLabel || "y";
    const res = chooseBestLabelPos(ox - 13, plotY - 2, yl, fontSize, true, obstacles, 0, 0, bounds);
    labelSvgParts.push(res.svg);
  }
  if (axes.showOrigin !== false && xAxisVisible && yAxisVisible) {
    const ol = axes.originLabel || "O";
    const res = chooseBestLabelPos(ox, oy, ol, fontSize, false, obstacles, -11, 13, bounds);
    labelSvgParts.push(res.svg);
  }

  // Ticks
  if (panel.ticks) {
    if (Array.isArray(panel.ticks.x)) {
      for (const tk of panel.ticks.x) {
        const val = typeof tk === "object" ? tk.val : tk;
        const lbl = typeof tk === "object" && tk.label !== undefined ? tk.label : String(val);
        const dx = typeof tk === "object" ? tk.dx : undefined;
        const dy = typeof tk === "object" ? tk.dy : undefined;
        const sx = toX(val);
        svgParts.push(`<line x1="${fmtNum(sx)}" y1="${fmtNum(oy - 3)}" x2="${fmtNum(sx)}" y2="${fmtNum(oy + 3)}" stroke="#000" stroke-width="1"/>`);
        const res = chooseBestLabelPos(sx, oy, lbl, fontSize - 1, false, obstacles, dx !== undefined ? dx : 0, dy !== undefined ? dy : 14, bounds);
        labelSvgParts.push(res.svg);
      }
    }
    if (Array.isArray(panel.ticks.y)) {
      for (const tk of panel.ticks.y) {
        const val = typeof tk === "object" ? tk.val : tk;
        const lbl = typeof tk === "object" && tk.label !== undefined ? tk.label : String(val);
        const dx = typeof tk === "object" ? tk.dx : undefined;
        const dy = typeof tk === "object" ? tk.dy : undefined;
        const sy = toY(val);
        svgParts.push(`<line x1="${fmtNum(ox - 3)}" y1="${fmtNum(sy)}" x2="${fmtNum(ox + 3)}" y2="${fmtNum(sy)}" stroke="#000" stroke-width="1"/>`);
        if (typeof tk === "object" && tk.leader) {
          const lx = ox + (dx !== undefined ? dx : -28);
          const ly = sy + (dy !== undefined ? dy : 14);
          const rendered = renderRichLabelSVG(lx, ly, lbl, fontSize - 1, /[a-zA-Z]/.test(lbl));
          obstacles.boxes.push(rendered.box);
          labelSvgParts.push(rendered.svg);
          const sX = lx + rendered.box.w / 2 + 1;
          const sY = ly - 2;
          const cX = (sX + ox) / 2;
          const cY = (sY + sy) / 2 + 4;
          svgParts.push(`<path d="M${fmtNum(sX)},${fmtNum(sY)} Q${fmtNum(cX)},${fmtNum(cY)} ${fmtNum(ox - 2)},${fmtNum(sy + 1)}" fill="none" stroke="#000" stroke-width="0.9"/>`);
          const ang = Math.atan2(sy + 1 - cY, ox - 2 - cX);
          svgParts.push(`<polygon points="${fmtNum(ox - 2)},${fmtNum(sy + 1)} ${fmtNum(ox - 2 - 5 * Math.cos(ang - 0.45))},${fmtNum(sy + 1 - 5 * Math.sin(ang - 0.45))} ${fmtNum(ox - 2 - 5 * Math.cos(ang + 0.45))},${fmtNum(sy + 1 - 5 * Math.sin(ang + 0.45))}" fill="#000"/>`);
        } else {
          const res = chooseBestLabelPos(ox, sy, lbl, fontSize - 1, /[a-zA-Z]/.test(lbl), obstacles, dx !== undefined ? dx : -14, dy !== undefined ? dy : 0, bounds);
          labelSvgParts.push(res.svg);
        }
      }
    }
  }

  // Point labels
  if (Array.isArray(panel.points)) {
    for (const pt of panel.points) {
      if (!pt.label) continue;
      const sx = toX(pt.x);
      const sy = toY(pt.y);
      if (Array.isArray(pt.leaderTo)) {
        const lx = toX(pt.leaderTo[0]);
        const ly = toY(pt.leaderTo[1]);
        const rendered = renderRichLabelSVG(lx, ly, pt.label, fontSize, pt.italic !== false);
        obstacles.boxes.push(rendered.box);
        labelSvgParts.push(rendered.svg);
        const sX = lx;
        const sY = ly + rendered.box.h / 2 + 1;
        svgParts.push(`<line x1="${fmtNum(sX)}" y1="${fmtNum(sY)}" x2="${fmtNum(sx - 2)}" y2="${fmtNum(sy - 2)}" stroke="#000" stroke-width="0.9"/>`);
        const ang = Math.atan2(sy - 2 - sY, sx - 2 - sX);
        svgParts.push(`<polygon points="${fmtNum(sx - 2)},${fmtNum(sy - 2)} ${fmtNum(sx - 2 - 5 * Math.cos(ang - 0.45))},${fmtNum(sy - 2 - 5 * Math.sin(ang - 0.45))} ${fmtNum(sx - 2 - 5 * Math.cos(ang + 0.45))},${fmtNum(sy - 2 - 5 * Math.sin(ang + 0.45))}" fill="#000"/>`);
      } else {
        const res = chooseBestLabelPos(sx, sy, pt.label, fontSize, pt.italic !== false, obstacles, pt.dx, pt.dy, bounds);
        labelSvgParts.push(res.svg);
      }
    }
  }

  // Curve equation labels
  for (const cl of pendingCurveLabels) {
    const res = chooseBestLabelPos(cl.x, cl.y, cl.text, fontSize, true, obstacles, cl.dx, cl.dy, bounds);
    labelSvgParts.push(res.svg);
  }

  // Extra free labels
  if (Array.isArray(panel.labels)) {
    for (const lb of panel.labels) {
      const sx = toX(lb.x);
      const sy = toY(lb.y);
      const res = chooseBestLabelPos(sx, sy, lb.text, fontSize, lb.italic !== false, obstacles, lb.dx, lb.dy, bounds);
      labelSvgParts.push(res.svg);
    }
  }

  return svgParts.join("\n") + "\n" + labelSvgParts.join("\n");
}

function drawCoordPlaneK28A(input) {
  if (!input || typeof input !== "object") {
    throw new Error("Invalid input for drawCoordPlaneK28A.");
  }

  // Multi-panel 5-choice grid (with optional top main graph)
  if (Array.isArray(input.panels) && input.panels.length > 0) {
    const totalW = 420;
    const cols = 3;
    const cellW = 136;
    const cellH = 138;
    const gapX = 6;
    const gapY = 10;
    let curY = 6;
    const out = [];

    if (input.main) {
      const mainW = 210;
      const mainH = 175;
      const mainX = (totalW - mainW) / 2;
      out.push(renderPanelK28A(input.main, mainX, curY, mainW, mainH, false));
      curY += mainH + 10;
    }

    const titles = ["①", "②", "③", "④", "⑤"];
    for (let i = 0; i < input.panels.length; i++) {
      const p = Object.assign({}, input.panels[i]);
      if (!p.title) p.title = titles[i] || `(${i + 1})`;
      const r = Math.floor(i / cols);
      const c = i % cols;
      const px = c * (cellW + gapX);
      const py = curY + r * (cellH + gapY);
      out.push(renderPanelK28A(p, px, py, cellW, cellH, true));
    }
    const rows = Math.ceil(input.panels.length / cols);
    const totalH = curY + rows * cellH + (rows - 1) * gapY + 8;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${totalW}" height="${totalH}" viewBox="0 0 ${totalW} ${totalH}"><rect width="100%" height="100%" fill="#fff"/>${out.join("\n")}</svg>`;
  }

  // Single panel (with optional bogiBox below)
  const w = input.width || 380;
  const graphH = input.height || (input.bogiBox ? 250 : 320);
  const out = [];
  out.push(renderPanelK28A(input, 20, 6, w - 40, graphH, false));

  let totalH = graphH + 14;
  if (input.bogiBox && Array.isArray(input.bogiBox.items)) {
    const boxX = 16;
    const boxY = graphH + 16;
    const boxW = w - 32;
    const items = input.bogiBox.items;
    const rows = Math.ceil(items.length / 2);
    const rowH = 44;
    const boxH = 34 + rows * rowH + 10;
    const title = input.bogiBox.title || "<보기>";
    out.push(`<rect x="${boxX}" y="${boxY}" width="${boxW}" height="${boxH}" fill="none" stroke="#000" stroke-width="1.1"/>`);
    out.push(`<text x="${boxX + 18}" y="${boxY + 24}" font-family="Malgun Gothic, sans-serif" font-size="14" fill="#000">${escXml(title)}</text>`);
    for (let i = 0; i < items.length; i++) {
      const r = Math.floor(i / 2);
      const c = i % 2;
      const cellX = boxX + 20 + c * (boxW / 2 - 10);
      const cellY = boxY + 52 + r * rowH;
      const it = items[i];
      out.push(`<text x="${cellX}" y="${cellY + 5}" font-family="Malgun Gothic, serif" font-size="14" fill="#000">${escXml(it.mark)}</text>`);
      const exprInfo = measureRichLabel(it.expr, 14);
      const exprRendered = renderRichLabelSVG(cellX + 36 + exprInfo.w / 2, cellY, it.expr, 14, true);
      out.push(exprRendered.svg);
    }
    totalH = boxY + boxH + 10;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${totalH}" viewBox="0 0 ${w} ${totalH}"><rect width="100%" height="100%" fill="#fff"/>${out.join("\n")}</svg>`;
}

function drawNumberLineSubdivK28A(input) {
  if (!input || !Array.isArray(input.range) || input.range.length !== 2) {
    throw new Error("range [min, max] is required for drawNumberLineSubdivK28A.");
  }
  const [minVal, maxVal] = input.range;
  if (!(minVal < maxVal)) throw new Error("Invalid range in drawNumberLineSubdivK28A.");
  const step = input.step || 1;
  const w = input.width || 410;
  const h = 115;
  const padL = 34;
  const padR = 34;
  const lineY = 58;
  const usableW = w - padL - padR;
  const toX = (v) => padL + ((v - minVal) / (maxVal - minVal)) * usableW;

  const svg = [];
  // Main axis line with both arrows
  const xStart = padL - 16;
  const xEnd = w - padR + 16;
  svg.push(`<line x1="${fmtNum(xStart)}" y1="${lineY}" x2="${fmtNum(xEnd)}" y2="${lineY}" stroke="#000" stroke-width="1.6"/>`);
  svg.push(`<polygon points="${fmtNum(xStart - 5)},${lineY} ${fmtNum(xStart + 5)},${lineY - 3.6} ${fmtNum(xStart + 5)},${lineY + 3.6}" fill="#000"/>`);
  svg.push(`<polygon points="${fmtNum(xEnd + 5)},${lineY} ${fmtNum(xEnd - 5)},${lineY - 3.6} ${fmtNum(xEnd - 5)},${lineY + 3.6}" fill="#000"/>`);

  // Integer ticks and numbers
  for (let v = minVal; v <= maxVal + 1e-9; v += step) {
    const sx = toX(v);
    svg.push(`<line x1="${fmtNum(sx)}" y1="${lineY - 6}" x2="${fmtNum(sx)}" y2="${lineY + 6}" stroke="#000" stroke-width="1.2"/>`);
    const labelStr = v < 0 ? `−${Math.abs(v)}` : String(v);
    svg.push(`<text x="${fmtNum(sx)}" y="${lineY + 25}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#000">${labelStr}</text>`);
  }

  // Subdivisions with equal-part arcs and tick marks
  if (Array.isArray(input.subdivisions)) {
    for (const sub of input.subdivisions) {
      const parts = sub.parts || 2;
      const tCount = sub.tickCount || 2;
      for (let k = 0; k < parts; k++) {
        const v1 = sub.from + ((sub.to - sub.from) * k) / parts;
        const v2 = sub.from + ((sub.to - sub.from) * (k + 1)) / parts;
        const x1 = toX(v1);
        const x2 = toX(v2);
        const xm = (x1 + x2) / 2;
        const arcH = 9;
        if (k > 0) {
          svg.push(`<line x1="${fmtNum(x1)}" y1="${lineY - 3.5}" x2="${fmtNum(x1)}" y2="${lineY + 3.5}" stroke="#000" stroke-width="1"/>`);
        }
        svg.push(`<path d="M${fmtNum(x1)},${lineY} Q${fmtNum(xm)},${fmtNum(lineY - arcH * 1.8)} ${fmtNum(x2)},${lineY}" fill="none" stroke="#000" stroke-width="0.9"/>`);
        // Equal length tick marks on top of the arc
        const topY = lineY - arcH * 0.9;
        const spacing = 2.4;
        for (let t = 0; t < tCount; t++) {
          const offset = (t - (tCount - 1) / 2) * spacing;
          svg.push(`<line x1="${fmtNum(xm + offset)}" y1="${fmtNum(topY - 3.5)}" x2="${fmtNum(xm + offset)}" y2="${fmtNum(topY + 3.5)}" stroke="#000" stroke-width="0.9"/>`);
        }
      }
    }
  }

  // Points and point labels
  if (Array.isArray(input.points)) {
    for (const pt of input.points) {
      const sx = toX(pt.value);
      svg.push(`<circle cx="${fmtNum(sx)}" cy="${lineY}" r="3.4" fill="#000"/>`);
      if (pt.label) {
        const ly = lineY - 20 + (pt.dy || 0);
        const lx = sx + (pt.dx || 0);
        svg.push(`<text x="${fmtNum(lx)}" y="${fmtNum(ly)}" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="15" fill="#000">${escXml(pt.label)}</text>`);
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="#fff"/>${svg.join("\n")}</svg>`;
}

function drawParabolaTunnelK28A(input) {
  if (!input || !(input.span > 0) || !(input.centerHeight > 0)) {
    throw new Error("Valid span and centerHeight are required for drawParabolaTunnelK28A.");
  }
  const span = input.span;
  const H = input.centerHeight;
  const xOff = input.offsetX;
  const half = span / 2;
  if (!(xOff > 0 && xOff < half)) {
    throw new Error("offsetX must be between 0 and span/2.");
  }

  const w = input.width || 390;
  const h = 235;
  const baseY = 158;
  const cx = w / 2 - 8;
  const archHalfPx = 132;
  const archHeightPx = 92;

  const toX = (x) => cx + (x / half) * archHalfPx;
  const toY = (y) => baseY - (y / H) * archHeightPx;
  const parabolaY = (x) => H * (1 - (x * x) / (half * half));

  const svg = [];

  // Background ground line
  svg.push(`<line x1="${fmtNum(cx - archHalfPx - 22)}" y1="${baseY}" x2="${fmtNum(cx + archHalfPx + 22)}" y2="${baseY}" stroke="#000" stroke-width="1.2"/>`);

  // Outer and inner arch curves (tunnel cross-hatched rim)
  const N = 80;
  const innerPts = [];
  const outerPts = [];
  const rimThick = 9;
  for (let i = 0; i <= N; i++) {
    const x = -half + (span * i) / N;
    const y = parabolaY(x);
    const sx = toX(x);
    const sy = toY(y);
    innerPts.push([sx, sy]);
    // Normal outward approximation
    const dydx = (-2 * H * x) / (half * half);
    const slopePx = -dydx * (archHeightPx / H) / (archHalfPx / half);
    const nx = -slopePx;
    const ny = -1;
    const nLen = Math.hypot(nx, ny) || 1;
    outerPts.push([sx + (nx / nLen) * rimThick, sy + (ny / nLen) * rimThick]);
  }

  // Rim polygon with light gray fill and cross-hatch ticks
  const rimPoly = innerPts.concat(outerPts.slice().reverse()).map((p) => `${fmtNum(p[0])},${fmtNum(p[1])}`).join(" ");
  svg.push(`<polygon points="${rimPoly}" fill="#d9d9d9" stroke="#000" stroke-width="1.4"/>`);
  for (let i = 2; i < N; i += 3) {
    svg.push(`<line x1="${fmtNum(innerPts[i][0])}" y1="${fmtNum(innerPts[i][1])}" x2="${fmtNum(outerPts[i + 1][0])}" y2="${fmtNum(outerPts[i + 1][1])}" stroke="#000" stroke-width="0.8"/>`);
    svg.push(`<line x1="${fmtNum(innerPts[i + 1][0])}" y1="${fmtNum(innerPts[i + 1][1])}" x2="${fmtNum(outerPts[i][0])}" y2="${fmtNum(outerPts[i][1])}" stroke="#000" stroke-width="0.8"/>`);
  }

  // Center height vertical segment & dashed dimension arc
  const topY = toY(H);
  svg.push(`<line x1="${fmtNum(cx)}" y1="${fmtNum(topY)}" x2="${fmtNum(cx)}" y2="${baseY}" stroke="#000" stroke-width="1.2"/>`);
  const chMidY = (topY + baseY) / 2;
  svg.push(`<path d="M${fmtNum(cx)},${fmtNum(topY)} Q${fmtNum(cx + 28)},${fmtNum(chMidY)} ${fmtNum(cx)},${baseY}" fill="none" stroke="#000" stroke-width="1" stroke-dasharray="3,3"/>`);
  const chLabel = input.centerHeightLabel || `${H} m`;
  const chW = measurePlainText(chLabel, 14) + 6;
  svg.push(`<rect x="${fmtNum(cx + 15 - chW / 2)}" y="${fmtNum(chMidY - 9)}" width="${fmtNum(chW)}" height="18" fill="#fff"/>`);
  svg.push(`<text x="${fmtNum(cx + 17)}" y="${fmtNum(chMidY + 5)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#000">${escXml(chLabel)}</text>`);

  // Target height at offsetX
  const yTarget = parabolaY(xOff);
  const sxOff = toX(xOff);
  const syTarget = toY(yTarget);
  svg.push(`<line x1="${fmtNum(sxOff)}" y1="${fmtNum(syTarget)}" x2="${fmtNum(sxOff)}" y2="${baseY}" stroke="#000" stroke-width="1.2"/>`);
  const thMidY = (syTarget + baseY) / 2;
  svg.push(`<path d="M${fmtNum(sxOff)},${fmtNum(syTarget)} Q${fmtNum(sxOff + 14)},${fmtNum(thMidY)} ${fmtNum(sxOff)},${baseY}" fill="none" stroke="#000" stroke-width="1" stroke-dasharray="3,3"/>`);

  // Target height label with curved leader arrow
  const thLabel = input.targetHeightLabel || "h m";
  const thLabelX = sxOff + 36;
  const thLabelY = syTarget - 26;
  const thRendered = renderRichLabelSVG(thLabelX, thLabelY, thLabel, 14, true);
  svg.push(thRendered.svg);
  const arrowEndX = sxOff + 8;
  const arrowEndY = thMidY + 2;
  const ctrlX = thLabelX + 4;
  const ctrlY = thMidY - 4;
  svg.push(`<path d="M${fmtNum(thLabelX + 2)},${fmtNum(thLabelY + 9)} Q${fmtNum(ctrlX)},${fmtNum(ctrlY)} ${fmtNum(arrowEndX)},${fmtNum(arrowEndY)}" fill="none" stroke="#000" stroke-width="1"/>`);
  const ang = Math.atan2(arrowEndY - ctrlY, arrowEndX - ctrlX);
  svg.push(`<polygon points="${fmtNum(arrowEndX)},${fmtNum(arrowEndY)} ${fmtNum(arrowEndX - 5.5 * Math.cos(ang - 0.45))},${fmtNum(arrowEndY - 5.5 * Math.sin(ang - 0.45))} ${fmtNum(arrowEndX - 5.5 * Math.cos(ang + 0.45))},${fmtNum(arrowEndY - 5.5 * Math.sin(ang + 0.45))}" fill="#000"/>`);

  // Horizontal offsetX dimension arc (from center to sxOff)
  const offMidX = (cx + sxOff) / 2;
  svg.push(`<path d="M${fmtNum(cx)},${baseY} Q${fmtNum(offMidX)},${fmtNum(baseY + 28)} ${fmtNum(sxOff)},${baseY}" fill="none" stroke="#000" stroke-width="1" stroke-dasharray="3,3"/>`);
  const offLabel = input.offsetXLabel || `${xOff} m`;
  const offW = measurePlainText(offLabel, 14) + 6;
  svg.push(`<rect x="${fmtNum(offMidX - offW / 2)}" y="${fmtNum(baseY + 6)}" width="${fmtNum(offW)}" height="18" fill="#fff"/>`);
  svg.push(`<text x="${fmtNum(offMidX)}" y="${fmtNum(baseY + 20)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#000">${escXml(offLabel)}</text>`);

  // Full span dimension arc (from left foot to right foot)
  const leftFootX = toX(-half);
  const rightFootX = toX(half);
  svg.push(`<path d="M${fmtNum(leftFootX)},${baseY} Q${fmtNum(cx)},${fmtNum(baseY + 78)} ${fmtNum(rightFootX)},${baseY}" fill="none" stroke="#000" stroke-width="1" stroke-dasharray="3,3"/>`);
  const spanLabel = input.spanLabel || `${span} m`;
  const spanW = measurePlainText(spanLabel, 14) + 8;
  svg.push(`<rect x="${fmtNum(cx - spanW / 2)}" y="${fmtNum(baseY + 32)}" width="${fmtNum(spanW)}" height="18" fill="#fff"/>`);
  svg.push(`<text x="${fmtNum(cx)}" y="${fmtNum(baseY + 46)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#000">${escXml(spanLabel)}</text>`);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="#fff"/>${svg.join("\n")}</svg>`;
}

const NEW_TOOLS = {
  drawCoordPlaneK28A,
  drawNumberLineSubdivK28A,
  drawParabolaTunnelK28A
};

module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();


  return module.exports;
})();

const PT_NUM = (function() {
  const module = { exports: {} };
  const exports = module.exports;
  function require(p) {
    if (p && p.indexOf('figstyle') >= 0 && typeof FIGSTYLE !== 'undefined') return FIGSTYLE;
    return {};
  }
// ===== NEW_TOOLS ===== n_h_num06.js
;(function(){const box={exports:{}};(function(module,exports){
/**
 * 중학교 수와 식·부등식·규칙성·등식의 성질 흑백 SVG 생성기 모음 (Q06N)
 *
 * [도구 1] drawInequalityChoicesQ06N(input)
 * - 5지선다(①~⑤) 부등식 풀이 식과 수직선 해의 범위를 하나의 흑백 SVG에 세로로 배열해 그린다.
 * - input JSON 형식:
 *   {
 *     choices: Array<{
 *       label?: string,                  // 보기 번호 (기본 "①"~"⑤")
 *       expr: string,                    // 수직선 위에 표시할 부등식 풀이 문자열 (예: "x - 3 > 1  →  x > 4")
 *       range: [number, number],         // 수직선 범위 [min, max] (min < max)
 *       ticks: number[],                 // 표시할 눈금 숫자 배열
 *       interval: {
 *         val: number,                   // 경계값
 *         dir: "left" | "right",         // 해의 방향
 *         inclusive: boolean             // 등호 포함 여부 (true: 검은 점, false: 흰 점)
 *       }
 *     }>,
 *     width?: number                     // SVG 너비 (기본 380, 범위 340~420)
 *   }
 * - 입력 예시 (drawInequalityChoicesQ06N):
 *   {
 *     "choices": [
 *       { "label": "①", "expr": "x - 3 > 1 → x > 4", "range": [2.2, 5.8], "ticks": [3, 4, 5], "interval": { "val": 4, "dir": "right", "inclusive": false } }
 *     ]
 *   }
 *
 * [도구 2] drawNumberArrayBoxQ06N(input)
 * - 규칙적으로 나열된 수 배열과 특정 직사각형 묶음(옅은 회색 상자), 말줄임표(···), 마지막 행을 흑백 SVG로 그린다.
 * - input JSON 형식:
 *   {
 *     rows: string[][],                  // 상단 수 배열 행 목록 (모든 행 열 개수 동일)
 *     box?: { r1: number, c1: number, r2: number, c2: number }, // 묶을 영역 (0-indexed 포함 범위)
 *     showEllipsis?: boolean,            // 하단 '···' 표시 여부 (기본 true)
 *     lastRow?: string[],                // 말줄임표 아래 마지막 행 (선택)
 *     width?: number                     // SVG 너비 (기본 380, 범위 340~420)
 *   }
 * - 입력 예시 (drawNumberArrayBoxQ06N):
 *   {
 *     "rows": [["1","3","5","7","9"],["11","13","15","17","19"],["21","23","25","27","29"],["31","33","35","37","39"]],
 *     "box": { "r1": 1, "c1": 1, "r2": 3, "c2": 3 },
 *     "showEllipsis": true,
 *     "lastRow": ["91","93","95","97","99"]
 *   }
 *
 * [도구 3] drawBalanceScaleQ06N(input)
 * - 흰 공과 검은 공이 올라가 평형을 이루고 있는 윗접시 저울과 하단 풀이 과정 상자(선택)를 흑백 SVG로 그린다.
 * - input JSON 형식:
 *   {
 *     left: { white: number, black: number },  // 왼쪽 접시의 흰 공, 검은 공 개수 (정수 >= 0)
 *     right: { white: number, black: number }, // 오른쪽 접시의 흰 공, 검은 공 개수 (정수 >= 0)
 *     steps?: string[],                        // 하단 상자에 넣을 과정 문장 배열 (선택)
 *     width?: number                           // SVG 너비 (기본 380, 범위 340~420)
 *   }
 * - 입력 예시 (drawBalanceScaleQ06N):
 *   {
 *     "left": { "white": 6, "black": 1 },
 *     "right": { "white": 3, "black": 5 },
 *     "steps": ["❶ 양쪽 접시에서 흰 공을 a개씩 덜어 낸다.", "❷ 양쪽 접시에서 검은 공을 b개씩 덜어 낸다.", "❸ 흰 공 3개의 무게가 c g이므로 흰 공 1개의 무게는 d g이다."]
 *   }
 */

function escQ06N(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fmtQ06N(n) {
  return Number(n.toFixed(2));
}

function formatMathTextQ06N(str) {
  // Variables a, b, c, d, x, y rendered italic serif; numbers/symbols upright
  return escQ06N(str).replace(/\b([abcdxy])\b/g, '<tspan font-style="italic">$1</tspan>');
}

function buildBallRowsQ06N(whiteCount, blackCount) {
  const total = whiteCount + blackCount;
  if (total === 0) return [];
  // Build pyramid-like rows from bottom to top, placing white balls first (lower), black balls on top
  const pool = [];
  for (let i = 0; i < whiteCount; i++) pool.push("W");
  for (let i = 0; i < blackCount; i++) pool.push("B");

  const rowSizes = [];
  if (total <= 3) rowSizes.push(total);
  else if (total === 4) rowSizes.push(3, 1);
  else if (total === 5) rowSizes.push(3, 2);
  else if (total === 6) rowSizes.push(3, 2, 1);
  else if (total === 7) rowSizes.push(3, 3, 1);
  else if (total === 8) rowSizes.push(3, 3, 2);
  else if (total === 9) rowSizes.push(4, 3, 2);
  else {
    let rem = total;
    let base = 4;
    while (rem > 0) {
      const take = Math.min(rem, Math.max(1, base));
      rowSizes.push(take);
      rem -= take;
      if (base > 2) base--;
    }
  }

  const rows = [];
  let idx = 0;
  for (let r = 0; r < rowSizes.length; r++) {
    const sz = rowSizes[r];
    rows.push(pool.slice(idx, idx + sz));
    idx += sz;
  }
  return rows;
}

const NEW_TOOLS = {
  drawInequalityChoicesQ06N: function (input) {
    if (!input || !Array.isArray(input.choices) || input.choices.length === 0) {
      throw new Error("drawInequalityChoicesQ06N: choices must be a non-empty array");
    }
    const W = Math.max(340, Math.min(420, Number(input.width) || 380));
    const defaultLabels = ["①", "②", "③", "④", "⑤"];
    const rowH = 74;
    const padTop = 14;
    const padBottom = 10;
    const lineLeft = 58;
    const lineRight = W - 26;
    const lineW = lineRight - lineLeft;
    const parts = [];

    for (let i = 0; i < input.choices.length; i++) {
      const ch = input.choices[i];
      if (!ch || !Array.isArray(ch.range) || ch.range.length !== 2 || !(ch.range[0] < ch.range[1])) {
        throw new Error("drawInequalityChoicesQ06N: invalid range at choice " + i);
      }
      if (!ch.interval || typeof ch.interval.val !== "number" || (ch.interval.dir !== "left" && ch.interval.dir !== "right")) {
        throw new Error("drawInequalityChoicesQ06N: invalid interval at choice " + i);
      }
      const lbl = ch.label || defaultLabels[i] || String(i + 1);
      const yTop = padTop + i * rowH;
      const yExpr = yTop + 14;
      const yLine = yTop + 48;
      const bandH = 18;
      const [rMin, rMax] = ch.range;
      const mapX = (v) => lineLeft + ((v - rMin) / (rMax - rMin)) * lineW;

      parts.push(
        `<text x="18" y="${fmtQ06N(yExpr)}" font-family="'Malgun Gothic', sans-serif" font-size="14" fill="#111">${escQ06N(lbl)}</text>`
      );
      if (ch.expr) {
        parts.push(
          `<text x="48" y="${fmtQ06N(yExpr)}" font-family="'Times New Roman', serif" font-size="14" fill="#111">${formatMathTextQ06N(ch.expr)}</text>`
        );
      }

      const vx = mapX(ch.interval.val);
      const isRight = ch.interval.dir === "right";
      const rx = isRight ? vx : lineLeft + 4;
      const rw = isRight ? lineRight - 4 - vx : vx - (lineLeft + 4);
      if (rw > 0) {
        parts.push(
          `<rect x="${fmtQ06N(rx)}" y="${fmtQ06N(yLine - bandH)}" width="${fmtQ06N(rw)}" height="${bandH}" fill="#dcdcdc" stroke="none"/>`
        );
      }

      // Main number line with arrows
      parts.push(
        `<line x1="${lineLeft}" y1="${yLine}" x2="${lineRight}" y2="${yLine}" stroke="#111" stroke-width="1.4"/>`
      );
      parts.push(
        `<polygon points="${lineLeft - 2},${yLine} ${lineLeft + 6},${yLine - 3.5} ${lineLeft + 6},${yLine + 3.5}" fill="#111"/>`
      );
      parts.push(
        `<polygon points="${lineRight + 2},${yLine} ${lineRight - 6},${yLine - 3.5} ${lineRight - 6},${yLine + 3.5}" fill="#111"/>`
      );

      // Interval ray top line & arrow
      const rayEnd = isRight ? lineRight - 2 : lineLeft + 2;
      parts.push(
        `<polyline points="${fmtQ06N(vx)},${yLine} ${fmtQ06N(vx)},${yLine - bandH} ${fmtQ06N(rayEnd)},${yLine - bandH}" fill="none" stroke="#111" stroke-width="1.6"/>`
      );
      if (isRight) {
        parts.push(
          `<polygon points="${lineRight + 2},${yLine - bandH} ${lineRight - 6},${yLine - bandH - 3.5} ${lineRight - 6},${yLine - bandH + 3.5}" fill="#111"/>`
        );
      } else {
        parts.push(
          `<polygon points="${lineLeft - 2},${yLine - bandH} ${lineLeft + 6},${yLine - bandH - 3.5} ${lineLeft + 6},${yLine - bandH + 3.5}" fill="#111"/>`
        );
      }

      // Ticks
      const ticks = Array.isArray(ch.ticks) ? ch.ticks : [ch.interval.val];
      for (let t = 0; t < ticks.length; t++) {
        const tv = ticks[t];
        const tx = mapX(tv);
        parts.push(
          `<line x1="${fmtQ06N(tx)}" y1="${yLine - 3.5}" x2="${fmtQ06N(tx)}" y2="${yLine + 3.5}" stroke="#111" stroke-width="1.2"/>`
        );
        parts.push(
          `<text x="${fmtQ06N(tx)}" y="${yLine + 17}" text-anchor="middle" font-family="'Times New Roman', serif" font-size="13" fill="#111">${escQ06N(tv)}</text>`
        );
      }

      // Endpoint dot
      parts.push(
        `<circle cx="${fmtQ06N(vx)}" cy="${yLine}" r="3.6" fill="${ch.interval.inclusive ? "#111" : "#fff"}" stroke="#111" stroke-width="1.4"/>`
      );
    }

    const totalH = padTop + input.choices.length * rowH + padBottom;
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${totalH}" viewBox="0 0 ${W} ${totalH}" style="background:#fff">` +
      parts.join("") +
      `</svg>`
    );
  },

  drawNumberArrayBoxQ06N: function (input) {
    if (!input || !Array.isArray(input.rows) || input.rows.length === 0) {
      throw new Error("drawNumberArrayBoxQ06N: rows must be a non-empty 2D array");
    }
    const rows = input.rows;
    const cols = rows[0].length;
    if (cols === 0) throw new Error("drawNumberArrayBoxQ06N: rows cannot be empty");
    for (let r = 0; r < rows.length; r++) {
      if (!Array.isArray(rows[r]) || rows[r].length !== cols) {
        throw new Error("drawNumberArrayBoxQ06N: all rows must have the same column count");
      }
    }

    const W = Math.max(340, Math.min(420, Number(input.width) || 380));
    const padX = 24;
    const padY = 20;
    const cellW = (W - padX * 2) / cols;
    const cellH = 34;
    const parts = [];

    if (input.box) {
      const { r1, c1, r2, c2 } = input.box;
      if (r1 < 0 || c1 < 0 || r2 >= rows.length || c2 >= cols || r1 > r2 || c1 > c2) {
        throw new Error("drawNumberArrayBoxQ06N: invalid box bounds");
      }
      const bx = padX + c1 * cellW;
      const by = padY + r1 * cellH;
      const bw = (c2 - c1 + 1) * cellW;
      const bh = (r2 - r1 + 1) * cellH;
      parts.push(
        `<rect x="${fmtQ06N(bx)}" y="${fmtQ06N(by)}" width="${fmtQ06N(bw)}" height="${fmtQ06N(bh)}" fill="#e2e2e2" stroke="#222" stroke-width="1.6"/>`
      );
    }

    for (let r = 0; r < rows.length; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = padX + (c + 0.5) * cellW;
        const cy = padY + (r + 0.5) * cellH + 5;
        parts.push(
          `<text x="${fmtQ06N(cx)}" y="${fmtQ06N(cy)}" text-anchor="middle" font-family="'Times New Roman', serif" font-size="14" fill="#111">${escQ06N(rows[r][c])}</text>`
        );
      }
    }

    let curY = padY + rows.length * cellH;
    if (input.showEllipsis !== false) {
      parts.push(
        `<text x="${fmtQ06N(W / 2)}" y="${fmtQ06N(curY + 20)}" text-anchor="middle" font-family="'Times New Roman', serif" font-size="16" letter-spacing="3" fill="#111">···</text>`
      );
      curY += 30;
    }

    if (Array.isArray(input.lastRow) && input.lastRow.length > 0) {
      for (let c = 0; c < Math.min(cols, input.lastRow.length); c++) {
        const cx = padX + (c + 0.5) * cellW;
        const cy = curY + 22;
        parts.push(
          `<text x="${fmtQ06N(cx)}" y="${fmtQ06N(cy)}" text-anchor="middle" font-family="'Times New Roman', serif" font-size="14" fill="#111">${escQ06N(input.lastRow[c])}</text>`
        );
      }
      curY += 34;
    }

    const totalH = Math.round(curY + 14);
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${totalH}" viewBox="0 0 ${W} ${totalH}" style="background:#fff">` +
      parts.join("") +
      `</svg>`
    );
  },

  drawBalanceScaleQ06N: function (input) {
    if (!input || !input.left || !input.right) {
      throw new Error("drawBalanceScaleQ06N: left and right ball counts are required");
    }
    const lw = Number(input.left.white) || 0;
    const lb = Number(input.left.black) || 0;
    const rw = Number(input.right.white) || 0;
    const rb = Number(input.right.black) || 0;
    if (lw < 0 || lb < 0 || rw < 0 || rb < 0 || !Number.isInteger(lw) || !Number.isInteger(lb) || !Number.isInteger(rw) || !Number.isInteger(rb)) {
      throw new Error("drawBalanceScaleQ06N: ball counts must be non-negative integers");
    }

    const W = Math.max(340, Math.min(420, Number(input.width) || 380));
    const cx = W / 2;
    const leftPanX = cx - 96;
    const rightPanX = cx + 96;
    const panY = 112;
    const panRx = 54;
    const ballR = 13;
    const parts = [];

    // Draw balls on a pan
    const drawPanBalls = (centerX, whiteCnt, blackCnt) => {
      const rows = buildBallRowsQ06N(whiteCnt, blackCnt);
      for (let r = 0; r < rows.length; r++) {
        const row = rows[r];
        const y = panY - ballR - r * (ballR * 1.72);
        const startX = centerX - ((row.length - 1) * (ballR * 2.02)) / 2;
        for (let i = 0; i < row.length; i++) {
          const x = startX + i * (ballR * 2.02);
          const isBlack = row[i] === "B";
          parts.push(
            `<circle cx="${fmtQ06N(x)}" cy="${fmtQ06N(y)}" r="${ballR}" fill="${isBlack ? "#444" : "#f6f6f6"}" stroke="#111" stroke-width="1.4"/>`
          );
          if (isBlack) {
            parts.push(
              `<path d="M${fmtQ06N(x - 6)} ${fmtQ06N(y - 5)} A6 6 0 0 1 ${fmtQ06N(x + 2)} ${fmtQ06N(y - 8)}" fill="none" stroke="#ddd" stroke-width="1.4" stroke-linecap="round"/>`
            );
          } else {
            parts.push(
              `<path d="M${fmtQ06N(x - 7)} ${fmtQ06N(y + 4)} A8 8 0 0 0 ${fmtQ06N(x + 6)} ${fmtQ06N(y + 5)}" fill="none" stroke="#bbb" stroke-width="1.2" stroke-linecap="round"/>`
            );
          }
        }
      }
    };

    // Pans
    const drawPan = (px) => {
      parts.push(
        `<ellipse cx="${fmtQ06N(px)}" cy="${panY}" rx="${panRx}" ry="11" fill="#fff" stroke="#111" stroke-width="1.5"/>`
      );
      parts.push(
        `<path d="M${fmtQ06N(px - panRx)} ${panY} Q${fmtQ06N(px)} ${panY + 20} ${fmtQ06N(px + panRx)} ${panY}" fill="#e0e0e0" stroke="#111" stroke-width="1.5"/>`
      );
    };

    drawPan(leftPanX);
    drawPan(rightPanX);
    drawPanBalls(leftPanX, lw, lb);
    drawPanBalls(rightPanX, rw, rb);

    // Beam & fulcrum
    const beamY = panY + 28;
    parts.push(
      `<polyline points="${fmtQ06N(leftPanX)},${panY + 10} ${fmtQ06N(leftPanX)},${beamY} ${fmtQ06N(rightPanX)},${beamY} ${fmtQ06N(rightPanX)},${panY + 10}" fill="none" stroke="#222" stroke-width="2" stroke-linejoin="round"/>`
    );
    parts.push(
      `<polygon points="${fmtQ06N(cx)},${beamY - 12} ${fmtQ06N(cx - 24)},${beamY + 28} ${fmtQ06N(cx + 24)},${beamY + 28}" fill="#fff" stroke="#111" stroke-width="1.5"/>`
    );
    parts.push(
      `<polygon points="${fmtQ06N(cx - 24)},${beamY + 28} ${fmtQ06N(cx + 24)},${beamY + 28} ${fmtQ06N(cx + 30)},${beamY + 42} ${fmtQ06N(cx - 30)},${beamY + 42}" fill="#dcdcdc" stroke="#111" stroke-width="1.5"/>`
    );
    parts.push(
      `<circle cx="${fmtQ06N(cx)}" cy="${beamY}" r="3" fill="#111"/>`
    );

    let curY = beamY + 56;

    // Optional steps box
    if (Array.isArray(input.steps) && input.steps.length > 0) {
      const boxX = 16;
      const boxW = W - 32;
      const lineH = 24;
      const boxH = 18 + input.steps.length * lineH;
      parts.push(
        `<rect x="${boxX}" y="${curY}" width="${boxW}" height="${boxH}" fill="#fff" stroke="#222" stroke-width="1.2"/>`
      );
      for (let i = 0; i < input.steps.length; i++) {
        parts.push(
          `<text x="${boxX + 12}" y="${curY + 22 + i * lineH}" font-family="'Malgun Gothic', sans-serif" font-size="13" fill="#111">${formatMathTextQ06N(input.steps[i])}</text>`
        );
      }
      curY += boxH + 14;
    }

    const totalH = Math.round(curY);
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${totalH}" viewBox="0 0 ${W} ${totalH}" style="background:#fff">` +
      parts.join("") +
      `</svg>`
    );
  }
};

module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();


// ===== NEW_TOOLS ===== n_h_num01.js
;(function(){const box={exports:{}};(function(module,exports){
/**
 * 중학교 수학(수와 식: 수직선·모눈·제곱근표·마방진·전개/규칙 도식) 범용 흑백 SVG 생성기 (Q01N)
 *
 * [도구 1] drawNumberLineSceneQ01N(input)
 * - 수직선, 정수/사용자 눈금(세로 분수 지원), 모눈종이, 정사각형·직사각형 및 대각선·넓이 표시,
 *   컴퍼스 원호(정확한 반지름으로 수직선 교점 자동 계산), 굴러가는 원(정확한 둘레 πd 이동),
 *   구간/치수 점선 호(세로 분수 지원), 등분 호(subdivisions), 수직선 위의 점을 흑백 SVG로 그린다.
 * - input JSON 형식:
 *   {
 *     range: [number, number],           // 수직선 범위 [min, max] (필수, min < max)
 *     step?: number,                     // 기본 정수 눈금 간격 (기본 1)
 *     showTicks?: boolean,               // 기본 정수 눈금 표시 여부 (기본 true)
 *     tickLabels?: Array<number | { val: number, label: string }>, // 사용자 지정 눈금
 *     omitTickLabels?: number[],         // 눈금 숫자를 숨길 값 배열 (눈금선은 유지)
 *     axisLabel?: string,                // 수직선 오른쪽 축 이름 (예: "x")
 *     width?: number,                    // 목표 너비 (340~420, 기본 400)
 *     grid?: { xMin: number, xMax: number, yMin: number, yMax: number, step?: number },
 *     polygons?: Array<{
 *       points: [number, number][],      // 꼭짓점 수학 좌표 배열 (1:1 비율)
 *       fill?: string,                   // 채움 색 (기본 "none", 회색 "#e5e5e5")
 *       strokeWidth?: number,
 *       diagonals?: [number, number][],  // 대각선 꼭짓점 인덱스 쌍
 *       areaLabel?: string,              // 도형 내부 넓이 글자 (예: "넓이 5")
 *       vertexLabels?: Array<string | { index: number, text: string, dx?: number, dy?: number }>
 *     }>,
 *     arcs?: Array<{
 *       center: [number, number],        // 원호 중심 [cx, cy]
 *       from: [number, number],          // 원호 시작점 [fx, fy] (반지름 자동 계산)
 *       toSide: "left" | "right" | "both", // 수직선 교점 방향
 *       dashed?: boolean,                // 점선 여부 (기본 false)
 *       arrow?: boolean,                 // 도착 화살표 여부 (기본 true)
 *       pointLabel?: string,             // 단일 도착점 위쪽 이름
 *       belowLabel?: string,             // 단일 도착점 아래쪽 이름
 *       leftLabel?: string,              // both일 때 왼쪽 점 위쪽 이름
 *       leftBelowLabel?: string,         // both일 때 왼쪽 점 아래쪽 이름
 *       rightLabel?: string,             // both일 때 오른쪽 점 위쪽 이름
 *       rightBelowLabel?: string,        // both일 때 오른쪽 점 아래쪽 이름
 *       dx?: number, dy?: number
 *     }>,
 *     rollingCircle?: {
 *       startX: number,                  // 처음 접점 x좌표
 *       diameter: number,                // 원의 지름 (> 0)
 *       turns?: number,                  // 회전 바퀴 수 (기본 1)
 *       dir?: 1 | -1,                    // 굴리는 방향 (1: 오른쪽, -1: 왼쪽)
 *       ghostCount?: number,             // 중간 잔상 원 개수 (기본 4)
 *       startLabel?: string,             // 시작 접점 이름 (기본 "P")
 *       endLabel?: string                // 끝 접점 이름 (기본 "P'")
 *     },
 *     dimArcs?: Array<{
 *       from: number, to: number,        // 수직선 위 시작/끝 좌표
 *       label: string,                   // 치수/구간 글자 (세로 분수 "(a)/(b)" 지원)
 *       side?: "top" | "bottom",         // 호 볼록 방향 (기본 "top")
 *       bulge?: number,                  // 호 높이(px, 기본 26)
 *       dashed?: boolean,                // 점선 여부 (기본 true)
 *       italic?: boolean
 *     }>,
 *     subdivisions?: Array<{
 *       from: number, to: number,        // 등분 구간
 *       parts: number,                   // 등분 개수 (>= 2)
 *       tickCount?: number,              // 호 위 등분 빗금 개수 (기본 1)
 *       side?: "top" | "bottom",         // 기본 "top"
 *       bulge?: number                   // 기본 16
 *     }>,
 *     points?: Array<{
 *       x: number,
 *       label?: string,                  // 위쪽 점 이름
 *       belowLabel?: string,             // 아래쪽 글자 (세로 분수 지원)
 *       dot?: boolean,                   // 검은 점 표시 여부 (기본 true)
 *       dx?: number, dy?: number,
 *       belowDx?: number, belowDy?: number
 *     }>
 *   }
 * - 입력 예시 (drawNumberLineSceneQ01N):
 *   {
 *     "range": [-3, 5],
 *     "grid": { "xMin": -2, "xMax": 2, "yMin": 0, "yMax": 4 },
 *     "polygons": [{ "points": [[1,0],[2,3],[-1,4],[-2,1]], "fill": "#e5e5e5", "vertexLabels": ["A","B","C","D"] }],
 *     "arcs": [
 *       { "center": [1,0], "from": [2,3], "toSide": "right", "pointLabel": "P" },
 *       { "center": [1,0], "from": [-2,1], "toSide": "left", "pointLabel": "Q" }
 *     ]
 *   }
 *
 * [도구 2] drawTableGridQ01N(input)
 * - 제곱근표, 일반 데이터 표, 마방진(n×n 숫자 격자)을 흑백 SVG로 그린다.
 * - input JSON 형식:
 *   {
 *     mode?: "table" | "magicGrid",      // 기본 "table"
 *     rows: string[][],                  // 행별 셀 문자열 배열 (2행 이상, 모든 행 열 수 동일)
 *     shadeHeaderRow?: boolean,          // 첫 행 옅은 회색 음영 (table 기본 true)
 *     shadeFirstCol?: boolean,           // 첫 열 옅은 회색 음영 (table 기본 true)
 *     cellWidth?: number,
 *     cellHeight?: number,
 *     width?: number                     // 목표 너비 (340~420, 기본 380)
 *   }
 * - 입력 예시 (drawTableGridQ01N):
 *   {
 *     "mode": "table",
 *     "rows": [
 *       ["수", "0", "1", "2", "3", "4"],
 *       ["6.2", "2.490", "2.492", "2.494", "2.496", "2.498"],
 *       ["6.3", "2.510", "2.512", "2.514", "2.516", "2.518"]
 *     ]
 *   }
 *
 * [도구 3] drawMathDiagramQ01N(input)
 * - 색종이 단계별 접기 도식(origamiSequence), 다각형 변 위 원 퍼즐(polygonSumPuzzle),
 *   중괄호 분류표(braceTree), V자 합 규칙 피라미드(vSumPyramid)를 흑백 SVG로 그린다.
 * - input JSON 형식:
 *   1) kind === "origamiSequence":
 *      { kind: "origamiSequence", sideLabel: string, stages?: string[], showEllipsis?: boolean, width?: number }
 *   2) kind === "polygonSumPuzzle":
 *      { kind: "polygonSumPuzzle", shape?: "triangle", values: string[], width?: number }
 *        // triangle일 때 values 길이 6: [위, 좌중, 좌하, 하중, 우하, 우중] (세로 분수 지원)
 *   3) kind === "braceTree":
 *      { kind: "braceTree", root: string, branches: Array<{ label?: string, blank?: boolean, children?: any[] }>, boxed?: boolean, width?: number }
 *   4) kind === "vSumPyramid":
 *      { kind: "vSumPyramid", showRuleBox?: boolean, ruleLabels?: [string, string, string], rows: Array<Array<string | null>>, width?: number }
 * - 입력 예시 (drawMathDiagramQ01N):
 *   {
 *     "kind": "polygonSumPuzzle",
 *     "shape": "triangle",
 *     "values": ["1", "(1)/(3)", "-(2)/(3)", "(1)/(2)", "㉡", "㉠"]
 *   }
 */

function escQ01N(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fmtMinusQ01N(s) {
  return String(s).replace(/-/g, "\u2212");
}

function parseFracQ01N(raw) {
  const s = String(raw).trim();
  let m = s.match(/^([+\-\u2212]?)\s*\(([^()]+)\)\s*\/\s*\(([^()]+)\)$/);
  if (m) return { sign: m[1].replace("-", "\u2212"), num: fmtMinusQ01N(m[2].trim()), den: fmtMinusQ01N(m[3].trim()) };
  m = s.match(/^([+\-\u2212]?)\s*([0-9A-Za-z]+)\s*\/\s*([0-9A-Za-z]+)$/);
  if (m) return { sign: m[1].replace("-", "\u2212"), num: fmtMinusQ01N(m[2].trim()), den: fmtMinusQ01N(m[3].trim()) };
  return null;
}

function isSingleVarQ01N(s) {
  return /^[A-Za-z]'?$/.test(String(s).trim());
}

function measureTextWidthQ01N(str, fontSize) {
  let w = 0;
  for (const ch of String(str)) {
    if (/[가-힣ㄱ-ㅎㅏ-ㅣ①-⑤㉠-㉭]/.test(ch)) w += fontSize * 0.96;
    else if (/[0-9]/.test(ch)) w += fontSize * 0.58;
    else if (/[A-Z]/.test(ch)) w += fontSize * 0.72;
    else if (/[a-z]/.test(ch)) w += fontSize * 0.56;
    else if (ch === " ") w += fontSize * 0.32;
    else if (ch === "." || ch === "'") w += fontSize * 0.32;
    else w += fontSize * 0.62;
  }
  return Math.max(fontSize * 0.55, w);
}

function renderMathTextQ01N(cx, cy, rawText, opts) {
  const o = opts || {};
  const fontSize = o.fontSize || 13.5;
  const frac = parseFracQ01N(rawText);
  if (frac) {
    const subSize = Math.max(12, fontSize - 1);
    const numW = measureTextWidthQ01N(frac.num, subSize);
    const denW = measureTextWidthQ01N(frac.den, subSize);
    const barW = Math.max(numW, denW) + 6;
    const signW = frac.sign ? fontSize * 0.72 : 0;
    const totalW = signW + barW;
    const leftX = cx - totalW / 2;
    const barLeft = leftX + signW;
    const barCx = barLeft + barW / 2;
    const totalH = subSize * 2.25;
    let svg = "";
    if (o.bgMask) {
      svg += `<rect x="${(leftX - 3).toFixed(2)}" y="${(cy - totalH / 2 - 2).toFixed(2)}" width="${(totalW + 6).toFixed(2)}" height="${(totalH + 4).toFixed(2)}" fill="#ffffff"/>`;
    }
    if (frac.sign) {
      svg += `<text x="${(leftX + signW * 0.45).toFixed(2)}" y="${(cy + 4.5).toFixed(2)}" font-family="serif" font-size="${fontSize}" text-anchor="middle" fill="#111111">${escQ01N(frac.sign)}</text>`;
    }
    svg += `<line x1="${barLeft.toFixed(2)}" y1="${cy.toFixed(2)}" x2="${(barLeft + barW).toFixed(2)}" y2="${cy.toFixed(2)}" stroke="#111111" stroke-width="1.1"/>`;
    svg += `<text x="${barCx.toFixed(2)}" y="${(cy - 3.5).toFixed(2)}" font-family="serif" font-size="${subSize}" text-anchor="middle" fill="#111111">${escQ01N(frac.num)}</text>`;
    svg += `<text x="${barCx.toFixed(2)}" y="${(cy + subSize + 0.5).toFixed(2)}" font-family="serif" font-size="${subSize}" text-anchor="middle" fill="#111111">${escQ01N(frac.den)}</text>`;
    return {
      svg,
      bbox: { x1: leftX - 2, y1: cy - totalH / 2 - 1, x2: leftX + totalW + 2, y2: cy + totalH / 2 + 1 }
    };
  }
  const txt = fmtMinusQ01N(rawText);
  const italic = o.italic !== undefined ? o.italic : isSingleVarQ01N(rawText);
  const w = measureTextWidthQ01N(txt, fontSize);
  const h = fontSize * 1.15;
  const family = /[가-힣ㄱ-ㅎㅏ-ㅣ㉠-㉭]/.test(txt) ? "sans-serif" : "serif";
  const weight = o.bold ? ' font-weight="bold"' : "";
  const style = italic ? ' font-style="italic"' : "";
  let svg = "";
  if (o.bgMask) {
    svg += `<rect x="${(cx - w / 2 - 3).toFixed(2)}" y="${(cy - h / 2 - 2).toFixed(2)}" width="${(w + 6).toFixed(2)}" height="${(h + 4).toFixed(2)}" fill="#ffffff"/>`;
  }
  svg += `<text x="${cx.toFixed(2)}" y="${(cy + fontSize * 0.36).toFixed(2)}" font-family="${family}"${style}${weight} font-size="${fontSize}" text-anchor="middle" fill="#111111">${escQ01N(txt)}</text>`;
  return {
    svg,
    bbox: { x1: cx - w / 2 - 1, y1: cy - h / 2 - 1, x2: cx + w / 2 + 1, y2: cy + h / 2 + 1 }
  };
}

function expandBBoxQ01N(box, x1, y1, x2, y2) {
  if (x1 < box.x1) box.x1 = x1;
  if (y1 < box.y1) box.y1 = y1;
  if (x2 > box.x2) box.x2 = x2;
  if (y2 > box.y2) box.y2 = y2;
}

function boxOverlapsBoxQ01N(a, b, pad) {
  const p = pad || 0;
  return !(a.x2 + p < b.x1 || b.x2 + p < a.x1 || a.y2 + p < b.y1 || b.y2 + p < a.y1);
}

function segIntersectsBoxQ01N(x1, y1, x2, y2, box, pad) {
  const p = pad || 0;
  const rx1 = box.x1 - p, ry1 = box.y1 - p, rx2 = box.x2 + p, ry2 = box.y2 + p;
  if (Math.max(x1, x2) < rx1 || Math.min(x1, x2) > rx2 || Math.max(y1, y2) < ry1 || Math.min(y1, y2) > ry2) return false;
  let t0 = 0, t1 = 1;
  const dx = x2 - x1, dy = y2 - y1;
  const checks = [[-dx, x1 - rx1], [dx, rx2 - x1], [-dy, y1 - ry1], [dy, ry2 - y1]];
  for (let i = 0; i < 4; i++) {
    const pv = checks[i][0], qv = checks[i][1];
    if (Math.abs(pv) < 1e-9) {
      if (qv < 0) return false;
    } else {
      const r = qv / pv;
      if (pv < 0) { if (r > t1) return false; if (r > t0) t0 = r; }
      else { if (r < t0) return false; if (r < t1) t1 = r; }
    }
  }
  return t0 <= t1;
}

function estimateMathBBoxQ01N(cx, cy, rawText, opts) {
  return renderMathTextQ01N(cx, cy, rawText, opts).bbox;
}

function placeLabelSmartQ01N(baseX, baseY, rawText, opts, candidates, segs, placedBoxes) {
  const o = opts || {};
  if (o.dx !== undefined || o.dy !== undefined) {
    const res = renderMathTextQ01N(baseX + (o.dx || 0), baseY + (o.dy || 0), rawText, o);
    placedBoxes.push(res.bbox);
    return res;
  }
  let bestPos = candidates[0] || [0, 0];
  let bestScore = Infinity;
  for (let i = 0; i < candidates.length; i++) {
    const dx = candidates[i][0], dy = candidates[i][1];
    const bbox = estimateMathBBoxQ01N(baseX + dx, baseY + dy, rawText, o);
    let score = i * 0.15;
    for (let j = 0; j < placedBoxes.length; j++) {
      if (boxOverlapsBoxQ01N(bbox, placedBoxes[j], 2)) score += 100;
    }
    for (let j = 0; j < segs.length; j++) {
      const s = segs[j];
      if (segIntersectsBoxQ01N(s[0], s[1], s[2], s[3], bbox, 1.5)) score += 40;
    }
    if (score < bestScore) {
      bestScore = score;
      bestPos = [dx, dy];
      if (score < 1) break;
    }
  }
  const res = renderMathTextQ01N(baseX + bestPos[0], baseY + bestPos[1], rawText, o);
  placedBoxes.push(res.bbox);
  return res;
}

function arrowHeadQ01N(tipX, tipY, dirX, dirY, len, halfW) {
  const mag = Math.hypot(dirX, dirY);
  if (mag < 1e-9) return "";
  const ux = dirX / mag, uy = dirY / mag;
  const px = -uy, py = ux;
  const bx = tipX - ux * len, by = tipY - uy * len;
  const p1x = bx + px * halfW, p1y = by + py * halfW;
  const p2x = bx - px * halfW, p2y = by - py * halfW;
  return `<polygon points="${tipX.toFixed(2)},${tipY.toFixed(2)} ${p1x.toFixed(2)},${p1y.toFixed(2)} ${p2x.toFixed(2)},${p2y.toFixed(2)}" fill="#111111"/>`;
}

function sampleArcSegsQ01N(cx, cy, r, aStart, aEnd, steps, outSegs) {
  let prevX = cx + r * Math.cos(aStart);
  let prevY = cy + r * Math.sin(aStart);
  for (let i = 1; i <= steps; i++) {
    const a = aStart + (aEnd - aStart) * (i / steps);
    const nx = cx + r * Math.cos(a);
    const ny = cy + r * Math.sin(a);
    outSegs.push([prevX, prevY, nx, ny]);
    prevX = nx;
    prevY = ny;
  }
}

const NEW_TOOLS = {
  drawNumberLineSceneQ01N: function (input) {
    if (!input || !Array.isArray(input.range) || input.range.length !== 2) {
      throw new Error("drawNumberLineSceneQ01N: range [min, max]가 필요합니다.");
    }
    const minX = Number(input.range[0]);
    const maxX = Number(input.range[1]);
    if (!Number.isFinite(minX) || !Number.isFinite(maxX) || minX >= maxX) {
      throw new Error("drawNumberLineSceneQ01N: range가 올바르지 않습니다.");
    }
    const step = input.step !== undefined ? Number(input.step) : 1;
    if (!Number.isFinite(step) || step <= 0) throw new Error("drawNumberLineSceneQ01N: step은 양수여야 합니다.");

    const targetW = Math.max(340, Math.min(420, Number(input.width) || 400));
    const marginX = 24;
    const span = maxX - minX;
    const unitPx = (targetW - marginX * 2) / span;
    const baseY = 180;
    const sx = (x) => marginX + (x - minX) * unitPx;
    const sy = (y) => baseY - y * unitPx;

    const bbox = { x1: Infinity, y1: Infinity, x2: -Infinity, y2: -Infinity };
    const segs = [];
    const placedBoxes = [];
    let bgLayer = "";
    let mainLayer = "";
    let topLayer = "";

    // 1. Optional grid
    if (input.grid) {
      const g = input.grid;
      const gStep = g.step || 1;
      if (g.xMin >= g.xMax || g.yMin >= g.yMax) throw new Error("drawNumberLineSceneQ01N: grid 범위가 올바르지 않습니다.");
      for (let gx = g.xMin; gx <= g.xMax + 1e-9; gx += gStep) {
        const px = sx(gx), y1 = sy(g.yMax), y2 = sy(g.yMin);
        bgLayer += `<line x1="${px.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${px.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="#888888" stroke-width="0.75"/>`;
        expandBBoxQ01N(bbox, px, y1, px, y2);
      }
      for (let gy = g.yMin; gy <= g.yMax + 1e-9; gy += gStep) {
        const py = sy(gy), x1 = sx(g.xMin), x2 = sx(g.xMax);
        bgLayer += `<line x1="${x1.toFixed(2)}" y1="${py.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${py.toFixed(2)}" stroke="#888888" stroke-width="0.75"/>`;
        expandBBoxQ01N(bbox, x1, py, x2, py);
      }
    }

    // 2. Polygons (squares / rectangles)
    const polyLabelTasks = [];
    if (Array.isArray(input.polygons)) {
      for (const poly of input.polygons) {
        if (!Array.isArray(poly.points) || poly.points.length < 3) {
          throw new Error("drawNumberLineSceneQ01N: polygon.points는 3개 이상이어야 합니다.");
        }
        const pts = poly.points.map((p) => [sx(p[0]), sy(p[1])]);
        const ptsAttr = pts.map((p) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`).join(" ");
        const fill = poly.fill || "none";
        const sw = Math.min(2, poly.strokeWidth || 1.7);
        mainLayer += `<polygon points="${ptsAttr}" fill="${escQ01N(fill)}" stroke="#111111" stroke-width="${sw}" stroke-linejoin="round"/>`;
        let cx = 0, cy = 0;
        for (let i = 0; i < pts.length; i++) {
          const p1 = pts[i], p2 = pts[(i + 1) % pts.length];
          segs.push([p1[0], p1[1], p2[0], p2[1]]);
          expandBBoxQ01N(bbox, p1[0], p1[1], p1[0], p1[1]);
          cx += p1[0]; cy += p1[1];
        }
        cx /= pts.length; cy /= pts.length;

        if (Array.isArray(poly.diagonals)) {
          for (const d of poly.diagonals) {
            const p1 = pts[d[0]], p2 = pts[d[1]];
            if (!p1 || !p2) throw new Error("drawNumberLineSceneQ01N: diagonal 인덱스가 올바르지 않습니다.");
            mainLayer += `<line x1="${p1[0].toFixed(2)}" y1="${p1[1].toFixed(2)}" x2="${p2[0].toFixed(2)}" y2="${p2[1].toFixed(2)}" stroke="#111111" stroke-width="1.2"/>`;
            segs.push([p1[0], p1[1], p2[0], p2[1]]);
          }
        }
        if (poly.areaLabel) {
          const res = renderMathTextQ01N(cx, cy, poly.areaLabel, { fontSize: 13, italic: false });
          topLayer += res.svg;
          placedBoxes.push(res.bbox);
          expandBBoxQ01N(bbox, res.bbox.x1, res.bbox.y1, res.bbox.x2, res.bbox.y2);
        }
        if (Array.isArray(poly.vertexLabels)) {
          poly.vertexLabels.forEach((vl, idx) => {
            const isObj = typeof vl === "object" && vl !== null;
            const vi = isObj ? vl.index : idx;
            const txt = isObj ? vl.text : vl;
            if (!txt || !pts[vi]) return;
            const vx = pts[vi][0], vy = pts[vi][1];
            const ox = vx - cx, oy = vy - cy;
            const m = Math.hypot(ox, oy) || 1;
            polyLabelTasks.push({
              x: vx, y: vy, ux: ox / m, uy: oy / m,
              text: txt, dx: isObj ? vl.dx : undefined, dy: isObj ? vl.dy : undefined
            });
          });
        }
      }
    }

    // 3. Number line axis & arrows
    const lineX1 = marginX - 18;
    const lineX2 = targetW - marginX + 18;
    mainLayer += `<line x1="${lineX1.toFixed(2)}" y1="${baseY.toFixed(2)}" x2="${lineX2.toFixed(2)}" y2="${baseY.toFixed(2)}" stroke="#111111" stroke-width="1.5"/>`;
    mainLayer += arrowHeadQ01N(lineX1 - 2, baseY, -1, 0, 8, 3.6);
    mainLayer += arrowHeadQ01N(lineX2 + 2, baseY, 1, 0, 8, 3.6);
    segs.push([lineX1 - 2, baseY, lineX2 + 2, baseY]);
    expandBBoxQ01N(bbox, lineX1 - 3, baseY - 5, lineX2 + 3, baseY + 5);

    if (input.axisLabel) {
      const res = renderMathTextQ01N(lineX2 + 11, baseY + 14, input.axisLabel, { fontSize: 14, italic: true });
      topLayer += res.svg;
      placedBoxes.push(res.bbox);
      expandBBoxQ01N(bbox, res.bbox.x1, res.bbox.y1, res.bbox.x2, res.bbox.y2);
    }

    // 4. Ticks
    const omitSet = new Set((input.omitTickLabels || []).map((v) => Number(v)));
    const tickItems = [];
    if (Array.isArray(input.tickLabels)) {
      for (const t of input.tickLabels) {
        if (typeof t === "number") tickItems.push({ val: t, label: String(t) });
        else tickItems.push({ val: Number(t.val), label: t.label !== undefined ? String(t.label) : String(t.val) });
      }
    } else if (input.showTicks !== false) {
      const startTick = Math.ceil(minX / step - 1e-9) * step;
      for (let v = startTick; v <= maxX + 1e-9; v += step) {
        const rv = Math.round(v * 1e6) / 1e6;
        tickItems.push({ val: rv, label: omitSet.has(rv) ? "" : String(rv) });
      }
    }
    for (const t of tickItems) {
      const px = sx(t.val);
      mainLayer += `<line x1="${px.toFixed(2)}" y1="${(baseY - 4.5).toFixed(2)}" x2="${px.toFixed(2)}" y2="${(baseY + 4.5).toFixed(2)}" stroke="#111111" stroke-width="1.2"/>`;
      expandBBoxQ01N(bbox, px, baseY - 5, px, baseY + 5);
      if (t.label !== "") {
        const isFrac = !!parseFracQ01N(t.label);
        const ly = baseY + (isFrac ? 22 : 17);
        const res = renderMathTextQ01N(px, ly, t.label, { fontSize: 13.5, italic: false });
        topLayer += res.svg;
        placedBoxes.push(res.bbox);
        expandBBoxQ01N(bbox, res.bbox.x1, res.bbox.y1, res.bbox.x2, res.bbox.y2);
      }
    }

    // 5. Subdivisions (equal division arcs)
    if (Array.isArray(input.subdivisions)) {
      for (const sub of input.subdivisions) {
        const parts = Math.round(Number(sub.parts));
        if (parts < 2 || sub.from >= sub.to) throw new Error("drawNumberLineSceneQ01N: subdivision 설정이 올바르지 않습니다.");
        const side = sub.side === "bottom" ? 1 : -1;
        const bulge = sub.bulge || 16;
        const tCount = sub.tickCount !== undefined ? sub.tickCount : 1;
        const segLen = (sub.to - sub.from) / parts;
        for (let i = 0; i < parts; i++) {
          const x1 = sx(sub.from + i * segLen);
          const x2 = sx(sub.from + (i + 1) * segLen);
          const xm = (x1 + x2) / 2;
          const cy = baseY + side * bulge;
          const peakY = baseY + side * bulge * 0.5;
          mainLayer += `<path d="M ${x1.toFixed(2)} ${baseY.toFixed(2)} Q ${xm.toFixed(2)} ${cy.toFixed(2)} ${x2.toFixed(2)} ${baseY.toFixed(2)}" fill="none" stroke="#111111" stroke-width="1.05" stroke-dasharray="3.5,2.5"/>`;
          expandBBoxQ01N(bbox, x1, Math.min(baseY, peakY), x2, Math.max(baseY, peakY));
          segs.push([x1, baseY, xm, peakY], [xm, peakY, x2, baseY]);
          for (let k = 0; k < tCount; k++) {
            const tx = xm + (k - (tCount - 1) / 2) * 3.5;
            mainLayer += `<line x1="${tx.toFixed(2)}" y1="${(peakY - 4).toFixed(2)}" x2="${tx.toFixed(2)}" y2="${(peakY + 4).toFixed(2)}" stroke="#111111" stroke-width="1.1"/>`;
          }
          if (i > 0) {
            mainLayer += `<line x1="${x1.toFixed(2)}" y1="${(baseY - 4.5).toFixed(2)}" x2="${x1.toFixed(2)}" y2="${(baseY + 4.5).toFixed(2)}" stroke="#111111" stroke-width="1.2"/>`;
          }
        }
      }
    }

    // 6. Dimension / interval arcs
    if (Array.isArray(input.dimArcs)) {
      for (const da of input.dimArcs) {
        const x1 = sx(da.from), x2 = sx(da.to);
        const xm = (x1 + x2) / 2;
        const side = da.side === "bottom" ? 1 : -1;
        const bulge = da.bulge || 28;
        const ctrlY = baseY + side * bulge * 1.85;
        const peakY = baseY + side * bulge * 0.925;
        const dash = da.dashed === false ? "" : ' stroke-dasharray="4,3"';
        mainLayer += `<path d="M ${x1.toFixed(2)} ${baseY.toFixed(2)} Q ${xm.toFixed(2)} ${ctrlY.toFixed(2)} ${x2.toFixed(2)} ${baseY.toFixed(2)}" fill="none" stroke="#111111" stroke-width="1.1"${dash}/>`;
        expandBBoxQ01N(bbox, Math.min(x1, x2), Math.min(baseY, peakY), Math.max(x1, x2), Math.max(baseY, peakY));
        segs.push([x1, baseY, xm, peakY], [xm, peakY, x2, baseY]);
        if (da.label) {
          const res = renderMathTextQ01N(xm, peakY, da.label, { fontSize: 13.5, italic: da.italic, bgMask: true });
          topLayer += res.svg;
          placedBoxes.push(res.bbox);
          expandBBoxQ01N(bbox, res.bbox.x1, res.bbox.y1, res.bbox.x2, res.bbox.y2);
        }
      }
    }

    // 7. Compass arcs
    const autoPoints = [];
    if (Array.isArray(input.arcs)) {
      for (const arc of input.arcs) {
        const cxm = arc.center[0], cym = arc.center[1];
        const fxm = arc.from[0], fym = arc.from[1];
        const rm = Math.hypot(fxm - cxm, fym - cym);
        if (rm <= 1e-9 || rm < Math.abs(cym)) {
          throw new Error("drawNumberLineSceneQ01N: 원호가 수직선과 만날 수 없습니다.");
        }
        const dxLand = Math.sqrt(rm * rm - cym * cym);
        const rPx = rm * unitPx;
        const cPx = sx(cxm), cPy = sy(cym);
        const fPx = sx(fxm), fPy = sy(fym);
        const dash = arc.dashed ? ' stroke-dasharray="4,3"' : "";
        const wantArrow = arc.arrow !== false;

        if (arc.toSide === "both") {
          const lx = cxm - dxLand, rx = cxm + dxLand;
          const lPx = sx(lx), rPxX = sx(rx);
          mainLayer += `<path d="M ${lPx.toFixed(2)} ${baseY.toFixed(2)} A ${rPx.toFixed(2)} ${rPx.toFixed(2)} 0 0 1 ${rPxX.toFixed(2)} ${baseY.toFixed(2)}" fill="none" stroke="#111111" stroke-width="1.15"${dash}/>`;
          sampleArcSegsQ01N(cPx, cPy, rPx, Math.PI, 2 * Math.PI, 16, segs);
          expandBBoxQ01N(bbox, lPx, cPy - rPx, rPxX, baseY);
          if (wantArrow) {
            mainLayer += arrowHeadQ01N(lPx, baseY - 1, -cym, -(lx - cxm), 7, 2.8);
            mainLayer += arrowHeadQ01N(rPxX, baseY - 1, -cym, rx - cxm, 7, 2.8);
          }
          if (arc.leftLabel || arc.leftBelowLabel) {
            autoPoints.push({ x: lx, label: arc.leftLabel, belowLabel: arc.leftBelowLabel, dot: arc.dot !== false });
          }
          if (arc.rightLabel || arc.rightBelowLabel) {
            autoPoints.push({ x: rx, label: arc.rightLabel, belowLabel: arc.rightBelowLabel, dot: arc.dot !== false });
          }
        } else if (arc.toSide === "left" || arc.toSide === "right") {
          const isRight = arc.toSide === "right";
          const tx = isRight ? cxm + dxLand : cxm - dxLand;
          const tPx = sx(tx);
          const sweep = isRight ? 1 : 0;
          mainLayer += `<path d="M ${fPx.toFixed(2)} ${fPy.toFixed(2)} A ${rPx.toFixed(2)} ${rPx.toFixed(2)} 0 0 ${sweep} ${tPx.toFixed(2)} ${baseY.toFixed(2)}" fill="none" stroke="#111111" stroke-width="1.15"${dash}/>`;
          const aStart = Math.atan2(fPy - cPy, fPx - cPx);
          let aEnd = Math.atan2(baseY - cPy, tPx - cPx);
          if (isRight && aEnd < aStart) aEnd += 2 * Math.PI;
          if (!isRight && aEnd > aStart) aEnd -= 2 * Math.PI;
          sampleArcSegsQ01N(cPx, cPy, rPx, aStart, aEnd, 12, segs);
          const minArcY = Math.min(fPy, baseY, (aStart < -Math.PI / 2 && aEnd > -Math.PI / 2) || (aEnd < -Math.PI / 2 && aStart > -Math.PI / 2) ? cPy - rPx : Math.min(fPy, baseY));
          expandBBoxQ01N(bbox, Math.min(fPx, tPx), minArcY, Math.max(fPx, tPx), baseY);
          if (wantArrow) {
            const vx = isRight ? -cym : cym;
            const vy = isRight ? (tx - cxm) : -(tx - cxm);
            mainLayer += arrowHeadQ01N(tPx, baseY - 1, vx, vy, 7, 2.8);
          }
          if (arc.pointLabel || arc.belowLabel) {
            autoPoints.push({ x: tx, label: arc.pointLabel, belowLabel: arc.belowLabel, dot: true, dx: arc.dx, dy: arc.dy });
          }
        } else {
          throw new Error("drawNumberLineSceneQ01N: arc.toSide는 left, right, both 중 하나여야 합니다.");
        }
      }
    }

    // 8. Rolling circle
    if (input.rollingCircle) {
      const rc = input.rollingCircle;
      const d = Number(rc.diameter);
      if (!Number.isFinite(d) || d <= 0) throw new Error("drawNumberLineSceneQ01N: rollingCircle.diameter는 양수여야 합니다.");
      const dir = rc.dir === -1 ? -1 : 1;
      const turns = rc.turns !== undefined ? Number(rc.turns) : 1;
      const startX = Number(rc.startX);
      const endX = startX + dir * turns * Math.PI * d;
      const rPx = (d / 2) * unitPx;
      const cyPx = baseY - rPx;
      const ghostCount = rc.ghostCount !== undefined ? rc.ghostCount : 4;

      for (let i = 1; i <= ghostCount; i++) {
        const frac = i / (ghostCount + 1);
        const gx = sx(startX + (endX - startX) * frac);
        const gray = Math.round(215 - frac * 90);
        const col = `rgb(${gray},${gray},${gray})`;
        bgLayer += `<circle cx="${gx.toFixed(2)}" cy="${cyPx.toFixed(2)}" r="${rPx.toFixed(2)}" fill="none" stroke="${col}" stroke-width="1.3"/>`;
      }
      const sPx = sx(startX), ePx = sx(endX);
      mainLayer += `<circle cx="${sPx.toFixed(2)}" cy="${cyPx.toFixed(2)}" r="${rPx.toFixed(2)}" fill="none" stroke="#111111" stroke-width="1.6"/>`;
      mainLayer += `<circle cx="${ePx.toFixed(2)}" cy="${cyPx.toFixed(2)}" r="${rPx.toFixed(2)}" fill="none" stroke="#111111" stroke-width="1.6"/>`;
      expandBBoxQ01N(bbox, Math.min(sPx, ePx) - rPx, cyPx - rPx - 12, Math.max(sPx, ePx) + rPx, baseY);

      // Curved rolling arrow above start circle
      const ar = rPx + 8;
      const a1 = dir === 1 ? -Math.PI * 0.85 : -Math.PI * 0.15;
      const a2 = dir === 1 ? -Math.PI * 0.5 : -Math.PI * 0.5;
      const ax1 = sPx + ar * Math.cos(a1), ay1 = cyPx + ar * Math.sin(a1);
      const ax2 = sPx + ar * Math.cos(a2), ay2 = cyPx + ar * Math.sin(a2);
      const swp = dir === 1 ? 1 : 0;
      mainLayer += `<path d="M ${ax1.toFixed(2)} ${ay1.toFixed(2)} A ${ar.toFixed(2)} ${ar.toFixed(2)} 0 0 ${swp} ${ax2.toFixed(2)} ${ay2.toFixed(2)}" fill="none" stroke="#444444" stroke-width="1.3"/>`;
      mainLayer += arrowHeadQ01N(ax2 + dir * 2, ay2, dir, 0, 7, 3);

      autoPoints.push({ x: startX, label: rc.startLabel || "P", dot: true });
      autoPoints.push({ x: endX, label: rc.endLabel || "P'", dot: true });
    }

    // 9. Points & labels
    const allPoints = autoPoints.concat(Array.isArray(input.points) ? input.points : []);
    for (const pt of allPoints) {
      const px = sx(Number(pt.x));
      if (pt.dot !== false) {
        topLayer += `<circle cx="${px.toFixed(2)}" cy="${baseY.toFixed(2)}" r="3.2" fill="#111111"/>`;
        expandBBoxQ01N(bbox, px - 3.5, baseY - 3.5, px + 3.5, baseY + 3.5);
      }
      if (pt.label) {
        const cands = [[0, -14], [11, -12], [-11, -12], [14, -15], [-14, -15], [0, -24]];
        const res = placeLabelSmartQ01N(px, baseY, pt.label, { fontSize: 14, italic: isSingleVarQ01N(pt.label), dx: pt.dx, dy: pt.dy }, cands, segs, placedBoxes);
        topLayer += res.svg;
        expandBBoxQ01N(bbox, res.bbox.x1, res.bbox.y1, res.bbox.x2, res.bbox.y2);
      }
      if (pt.belowLabel) {
        const isFrac = !!parseFracQ01N(pt.belowLabel);
        const by = isFrac ? 22 : 17;
        const cands = [[0, by], [10, by], [-10, by], [0, by + 11]];
        const res = placeLabelSmartQ01N(px, baseY, pt.belowLabel, { fontSize: 13.5, italic: isSingleVarQ01N(pt.belowLabel), dx: pt.belowDx, dy: pt.belowDy }, cands, segs, placedBoxes);
        topLayer += res.svg;
        expandBBoxQ01N(bbox, res.bbox.x1, res.bbox.y1, res.bbox.x2, res.bbox.y2);
      }
    }

    // 10. Polygon vertex labels (placed last to avoid colliding with arcs/ticks)
    for (const vt of polyLabelTasks) {
      const isOnAxis = Math.abs(vt.y - baseY) < 2;
      const d = 13;
      const cands = isOnAxis
        ? [[12, -10], [-12, -10], [14, -14], [-14, -14], [0, -16]]
        : [[vt.ux * d, vt.uy * d], [vt.ux * (d + 4), vt.uy * (d + 4)], [0, -14], [13, -6], [-13, -6], [13, 10], [-13, 10]];
      const res = placeLabelSmartQ01N(vt.x, vt.y, vt.text, { fontSize: 14, italic: true, dx: vt.dx, dy: vt.dy }, cands, segs, placedBoxes);
      topLayer += res.svg;
      expandBBoxQ01N(bbox, res.bbox.x1, res.bbox.y1, res.bbox.x2, res.bbox.y2);
    }

    const pad = 12;
    const vx = bbox.x1 - pad;
    const vy = bbox.y1 - pad;
    const vw = bbox.x2 - bbox.x1 + pad * 2;
    const vh = bbox.y2 - bbox.y1 + pad * 2;
    const outW = Math.round(vw);
    const outH = Math.round(vh);

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${outW}" height="${outH}" viewBox="${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}" style="background:#ffffff">${bgLayer}${mainLayer}${topLayer}</svg>`;
  },

  drawTableGridQ01N: function (input) {
    if (!input || !Array.isArray(input.rows) || input.rows.length < 2) {
      throw new Error("drawTableGridQ01N: rows는 2행 이상의 2차원 배열이어야 합니다.");
    }
    const rows = input.rows;
    const nRows = rows.length;
    const nCols = rows[0].length;
    if (nCols < 2) throw new Error("drawTableGridQ01N: 열 수는 2 이상이어야 합니다.");
    for (let r = 0; r < nRows; r++) {
      if (!Array.isArray(rows[r]) || rows[r].length !== nCols) {
        throw new Error("drawTableGridQ01N: 모든 행의 열 개수가 같아야 합니다.");
      }
    }

    const mode = input.mode || "table";
    if (mode !== "table" && mode !== "magicGrid") {
      throw new Error("drawTableGridQ01N: mode는 table 또는 magicGrid여야 합니다.");
    }

    const shadeHeaderRow = input.shadeHeaderRow !== undefined ? input.shadeHeaderRow : mode === "table";
    const shadeFirstCol = input.shadeFirstCol !== undefined ? input.shadeFirstCol : mode === "table";

    let cellW, cellH, canvasW, canvasH, startX, startY;
    if (mode === "magicGrid") {
      cellW = input.cellWidth || 68;
      cellH = input.cellHeight || 68;
      const gridW = cellW * nCols;
      const gridH = cellH * nRows;
      canvasW = Math.max(350, gridW + 32);
      canvasH = gridH + 28;
      startX = (canvasW - gridW) / 2;
      startY = (canvasH - gridH) / 2;
    } else {
      const targetW = Math.max(340, Math.min(420, Number(input.width) || 388));
      cellW = input.cellWidth || (targetW - 24) / nCols;
      cellH = input.cellHeight || 34;
      const gridW = cellW * nCols;
      const gridH = cellH * nRows;
      canvasW = gridW + 24;
      canvasH = gridH + 24;
      startX = 12;
      startY = 12;
    }

    let svg = "";
    for (let r = 0; r < nRows; r++) {
      for (let c = 0; c < nCols; c++) {
        const x = startX + c * cellW;
        const y = startY + r * cellH;
        const shaded = (shadeHeaderRow && r === 0) || (shadeFirstCol && c === 0);
        const fill = shaded ? "#e6e6e6" : "#ffffff";
        svg += `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${cellW.toFixed(2)}" height="${cellH.toFixed(2)}" fill="${fill}" stroke="#111111" stroke-width="${mode === "magicGrid" ? 1.5 : 1.0}"/>`;
        const val = String(rows[r][c] === null || rows[r][c] === undefined ? "" : rows[r][c]).trim();
        if (val !== "") {
          const isBold = mode === "table" && (r === 0 || c === 0);
          const italic = isSingleVarQ01N(val);
          const res = renderMathTextQ01N(x + cellW / 2, y + cellH / 2, val, { fontSize: mode === "magicGrid" ? 15 : 13.5, bold: isBold, italic });
          svg += res.svg;
        }
      }
    }
    const gridW = cellW * nCols;
    const gridH = cellH * nRows;
    svg += `<rect x="${startX.toFixed(2)}" y="${startY.toFixed(2)}" width="${gridW.toFixed(2)}" height="${gridH.toFixed(2)}" fill="none" stroke="#111111" stroke-width="1.8"/>`;

    const outW = Math.round(canvasW);
    const outH = Math.round(canvasH);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${outW}" height="${outH}" viewBox="0 0 ${canvasW.toFixed(1)} ${canvasH.toFixed(1)}" style="background:#ffffff">${svg}</svg>`;
  },

  drawMathDiagramQ01N: function (input) {
    if (!input || !input.kind) throw new Error("drawMathDiagramQ01N: kind가 필요합니다.");
    const kind = input.kind;

    if (kind === "origamiSequence") {
      if (!input.sideLabel) throw new Error("drawMathDiagramQ01N(origamiSequence): sideLabel이 필요합니다.");
      const stages = Array.isArray(input.stages) && input.stages.length >= 2 ? input.stages : ["[1단계]", "[2단계]"];
      const showEllipsis = input.showEllipsis !== false;
      const W = 408, H = 166;
      const cy = 68;
      const s0 = 90;
      const x0 = 16;
      const y0 = cy - s0 / 2;
      let svg = "";

      // Initial square
      svg += `<rect x="${x0}" y="${y0}" width="${s0}" height="${s0}" fill="#eaeaea" stroke="#111111" stroke-width="1.6"/>`;
      // Bottom dashed dim arc
      const bY = y0 + s0;
      const arcCtrlY = bY + 26;
      svg += `<path d="M ${x0} ${bY} Q ${x0 + s0 / 2} ${arcCtrlY} ${x0 + s0} ${bY}" fill="none" stroke="#111111" stroke-width="1.1" stroke-dasharray="4,3"/>`;
      svg += renderMathTextQ01N(x0 + s0 / 2, bY + 14, input.sideLabel, { fontSize: 13.5, italic: false, bgMask: true }).svg;

      // Arrow 1
      const drawArrow = (ax) => `<path d="M ${ax} ${cy - 3} L ${ax + 12} ${cy - 3} L ${ax + 12} ${cy - 7} L ${ax + 20} ${cy} L ${ax + 12} ${cy + 7} L ${ax + 12} ${cy + 3} L ${ax} ${cy + 3} Z" fill="#666666"/>`;
      svg += drawArrow(x0 + s0 + 10);

      // Stage 1: rotated square (exact half-diagonal = s0/2)
      const c1x = x0 + s0 + 38 + s0 / 2;
      const r1 = s0 / 2;
      svg += `<polygon points="${c1x},${cy - r1} ${c1x + r1},${cy} ${c1x},${cy + r1} ${c1x - r1},${cy}" fill="#dedede" stroke="#111111" stroke-width="1.6" stroke-linejoin="round"/>`;
      // Folded flaps cross
      const g1 = 3.2;
      svg += `<polygon points="${c1x},${cy - r1} ${c1x - g1},${cy - g1} ${c1x - r1},${cy} ${c1x - g1},${cy + g1} ${c1x},${cy + r1} ${c1x + g1},${cy + g1} ${c1x + r1},${cy} ${c1x + g1},${cy - g1}" fill="#ffffff" stroke="#111111" stroke-width="1.1"/>`;
      svg += renderMathTextQ01N(c1x, bY + 22, stages[0], { fontSize: 13.5, italic: false }).svg;

      // Arrow 2
      svg += drawArrow(c1x + r1 + 10);

      // Stage 2: upright square (exact side = s0/2)
      const s2 = s0 / 2;
      const x2 = c1x + r1 + 38;
      const y2 = cy - s2 / 2;
      const c2x = x2 + s2 / 2;
      svg += `<rect x="${x2}" y="${y2}" width="${s2}" height="${s2}" fill="#dedede" stroke="#111111" stroke-width="1.6"/>`;
      const g2 = 3;
      svg += `<polygon points="${x2},${y2} ${c2x},${cy - g2} ${x2 + s2},${y2} ${c2x + g2},${cy} ${x2 + s2},${y2 + s2} ${c2x},${cy + g2} ${x2},${y2 + s2} ${c2x - g2},${cy}" fill="#ffffff" stroke="#111111" stroke-width="1.1"/>`;
      svg += renderMathTextQ01N(c2x, bY + 22, stages[1], { fontSize: 13.5, italic: false }).svg;

      if (showEllipsis) {
        svg += drawArrow(x2 + s2 + 10);
        const ex = x2 + s2 + 40;
        svg += `<circle cx="${ex}" cy="${cy}" r="1.8" fill="#111111"/><circle cx="${ex + 7}" cy="${cy}" r="1.8" fill="#111111"/><circle cx="${ex + 14}" cy="${cy}" r="1.8" fill="#111111"/>`;
      }
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:#ffffff">${svg}</svg>`;
    }

    if (kind === "polygonSumPuzzle") {
      const vals = input.values;
      if (!Array.isArray(vals) || vals.length !== 6) {
        throw new Error("drawMathDiagramQ01N(polygonSumPuzzle): triangle에는 6개의 values가 필요합니다.");
      }
      const W = 360, H = 250;
      const cx = W / 2;
      const side = 176;
      const triH = side * Math.sqrt(3) / 2;
      const topY = 44;
      const botY = topY + triH;
      const pTop = [cx, topY];
      const pBotL = [cx - side / 2, botY];
      const pBotR = [cx + side / 2, botY];
      const nodes = [
        pTop,
        [(pTop[0] + pBotL[0]) / 2, (pTop[1] + pBotL[1]) / 2],
        pBotL,
        [(pBotL[0] + pBotR[0]) / 2, botY],
        pBotR,
        [(pTop[0] + pBotR[0]) / 2, (pTop[1] + pBotR[1]) / 2]
      ];
      let svg = `<polygon points="${pTop[0].toFixed(1)},${pTop[1].toFixed(1)} ${pBotL[0].toFixed(1)},${pBotL[1].toFixed(1)} ${pBotR[0].toFixed(1)},${pBotR[1].toFixed(1)}" fill="none" stroke="#111111" stroke-width="1.8"/>`;
      const r = 27;
      for (let i = 0; i < 6; i++) {
        const nx = nodes[i][0], ny = nodes[i][1];
        svg += `<circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="${r}" fill="#efefef" stroke="#111111" stroke-width="1.6"/>`;
        svg += renderMathTextQ01N(nx, ny, vals[i], { fontSize: 13.5, italic: isSingleVarQ01N(vals[i]) }).svg;
      }
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:#ffffff">${svg}</svg>`;
    }

    if (kind === "braceTree") {
      if (!input.root || !Array.isArray(input.branches) || input.branches.length < 2) {
        throw new Error("drawMathDiagramQ01N(braceTree): root와 2개 이상의 branches가 필요합니다.");
      }
      const W = Math.max(340, Math.min(420, Number(input.width) || 380));
      const rowH = 30;
      const countLeaves = (node) => (Array.isArray(node.children) && node.children.length > 0)
        ? node.children.reduce((s, ch) => s + countLeaves(ch), 0)
        : 1;
      const totalLeaves = input.branches.reduce((s, b) => s + countLeaves(b), 0);
      const innerH = totalLeaves * rowH + 24;
      const H = innerH + 24;
      let svg = "";
      if (input.boxed !== false) {
        svg += `<rect x="10" y="10" width="${W - 20}" height="${H - 20}" fill="#ffffff" stroke="#111111" stroke-width="1.2"/>`;
      }

      const drawBrace = (x, yTop, yBot) => {
        const ym = (yTop + yBot) / 2;
        const r = Math.min(7, (yBot - yTop) / 4);
        return `<path d="M ${x + r} ${yTop} Q ${x} ${yTop} ${x} ${yTop + r} L ${x} ${ym - r} Q ${x} ${ym} ${x - r} ${ym} Q ${x} ${ym} ${x} ${ym + r} L ${x} ${yBot - r} Q ${x} ${yBot} ${x + r} ${yBot}" fill="none" stroke="#111111" stroke-width="1.3"/>`;
      };

      const drawNodeLabel = (xLeft, cy, node) => {
        if (node.blank) {
          svg += `<rect x="${xLeft}" y="${cy - 11}" width="54" height="22" fill="#ffffff" stroke="#111111" stroke-width="1.1"/>`;
          return 54;
        }
        const txt = String(node.label || "");
        const tw = measureTextWidthQ01N(txt, 14);
        svg += `<text x="${xLeft}" y="${cy + 5}" font-family="sans-serif" font-size="14" fill="#111111">${escQ01N(txt)}</text>`;
        return tw;
      };

      let curLeaf = 0;
      const topPad = 24;
      const leafY = (idx) => topPad + idx * rowH + rowH / 2;

      const rootX = 48;
      const rootW = measureTextWidthQ01N(input.root, 14);
      const b1X = rootX + rootW + 18;
      const childCenters = [];

      for (const br of input.branches) {
        if (Array.isArray(br.children) && br.children.length > 0) {
          const firstIdx = curLeaf;
          const subCenters = [];
          const brLabelX = b1X + 14;
          const brW = br.blank ? 54 : measureTextWidthQ01N(br.label || "", 14);
          const b2X = brLabelX + brW + 16;
          for (const ch of br.children) {
            const cy = leafY(curLeaf++);
            subCenters.push(cy);
            drawNodeLabel(b2X + 14, cy, ch);
          }
          const subMid = (subCenters[0] + subCenters[subCenters.length - 1]) / 2;
          drawNodeLabel(brLabelX, subMid, br);
          svg += drawBrace(b2X, subCenters[0] - 8, subCenters[subCenters.length - 1] + 8);
          childCenters.push(subMid);
        } else {
          const cy = leafY(curLeaf++);
          drawNodeLabel(b1X + 14, cy, br);
          childCenters.push(cy);
        }
      }
      const rootMid = (childCenters[0] + childCenters[childCenters.length - 1]) / 2;
      svg += `<text x="${rootX}" y="${rootMid + 5}" font-family="sans-serif" font-size="14" fill="#111111">${escQ01N(input.root)}</text>`;
      svg += drawBrace(b1X, childCenters[0] - 8, childCenters[childCenters.length - 1] + 8);

      return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:#ffffff">${svg}</svg>`;
    }

    if (kind === "vSumPyramid") {
      if (!Array.isArray(input.rows) || input.rows.length < 2) {
        throw new Error("drawMathDiagramQ01N(vSumPyramid): rows는 2줄 이상이어야 합니다.");
      }
      const W = Math.max(340, Math.min(420, Number(input.width) || 370));
      const showRule = input.showRuleBox !== false;
      const ruleLabels = Array.isArray(input.ruleLabels) && input.ruleLabels.length === 3 ? input.ruleLabels : ["a", "b", "c"];
      let svg = "";
      let curY = 10;

      if (showRule) {
        const rbW = 190, rbH = 82;
        const rbX = (W - rbW) / 2;
        svg += `<rect x="${rbX}" y="${curY}" width="${rbW}" height="${rbH}" fill="#ffffff" stroke="#111111" stroke-width="1.2"/>`;
        const rcx = W / 2;
        svg += renderMathTextQ01N(rcx - 28, curY + 22, ruleLabels[0], { fontSize: 14, italic: true }).svg;
        svg += renderMathTextQ01N(rcx + 28, curY + 22, ruleLabels[1], { fontSize: 14, italic: true }).svg;
        svg += `<line x1="${rcx - 24}" y1="${curY + 32}" x2="${rcx}" y2="${curY + 54}" stroke="#111111" stroke-width="1.3"/>`;
        svg += `<line x1="${rcx + 24}" y1="${curY + 32}" x2="${rcx}" y2="${curY + 54}" stroke="#111111" stroke-width="1.3"/>`;
        svg += renderMathTextQ01N(rcx, curY + 67, ruleLabels[2], { fontSize: 14, italic: true }).svg;
        curY += rbH + 14;
      }

      const nRows = input.rows.length;
      const rowGap = 54;
      const colGap = 56;
      const boxH = nRows * rowGap + 24;
      const boxX = 16, boxW = W - 32;
      svg += `<rect x="${boxX}" y="${curY}" width="${boxW}" height="${boxH}" fill="#ffffff" stroke="#111111" stroke-width="1.2"/>`;

      const cx = W / 2;
      const pos = (r, j, len) => [cx + (j - (len - 1) / 2) * colGap, curY + 30 + r * rowGap];
      const ovalRx = 22, ovalRy = 13;

      for (let r = 0; r < nRows; r++) {
        const row = input.rows[r];
        for (let j = 0; j < row.length; j++) {
          const p = pos(r, j, row.length);
          if (row[j] === null || row[j] === "") {
            if (r > 0) {
              const prevRow = input.rows[r - 1];
              if (j - 1 >= 0 && j < prevRow.length) {
                const pL = pos(r - 1, j - 1, prevRow.length);
                const pR = pos(r - 1, j, prevRow.length);
                const yStartL = prevRow[j - 1] === null ? pL[1] + ovalRy : pL[1] + 12;
                const yStartR = prevRow[j] === null ? pR[1] + ovalRy : pR[1] + 12;
                svg += `<line x1="${pL[0].toFixed(1)}" y1="${yStartL.toFixed(1)}" x2="${p[0].toFixed(1)}" y2="${(p[1] - ovalRy).toFixed(1)}" stroke="#111111" stroke-width="1.25"/>`;
                svg += `<line x1="${pR[0].toFixed(1)}" y1="${yStartR.toFixed(1)}" x2="${p[0].toFixed(1)}" y2="${(p[1] - ovalRy).toFixed(1)}" stroke="#111111" stroke-width="1.25"/>`;
              }
            }
            svg += `<ellipse cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" rx="${ovalRx}" ry="${ovalRy}" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>`;
          } else {
            svg += renderMathTextQ01N(p[0], p[1], String(row[j]), { fontSize: 14.5, italic: isSingleVarQ01N(row[j]) }).svg;
          }
        }
      }

      const H = curY + boxH + 10;
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="background:#ffffff">${svg}</svg>`;
    }

    throw new Error("drawMathDiagramQ01N: 지원하지 않는 kind입니다: " + kind);
  }
};

module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();


// ===== NEW_TOOLS ===== n_h_num10.js
;(function(){const box={exports:{}};(function(module,exports){
/**
 * 중학교 수와 식·도형 규칙 단원 범용 흑백 SVG 생성기 모음 (Q10N)
 *
 * [도구 1] drawAlgebraShapeQ10N(input)
 * - 십자 길이 있는 직사각형 화단/땅(crossPathRect)과 두 평면도형 쌍(shapePair: 직사각형·정사각형·귀퉁이 잘린 정사각형)을
 *   FIGSTYLE.scene()으로 흑백 SVG로 그린다.
 * - input JSON 형식:
 *   1) mode === "crossPathRect":
 *      {
 *        mode: "crossPathRect",
 *        w: number,                 // 전체 가로 비율 (> 0)
 *        h: number,                 // 전체 세로 비율 (> 0)
 *        pathW: number,             // 세로 길 폭 비율 (0 < pathW < w)
 *        pathH?: number,            // 가로 길 폭 비율 (생략 시 pathW, 0 < pathH < h)
 *        vx?: number,               // 세로 길 가로 위치 비 (0.1 ~ 0.9, 기본 0.35)
 *        hy?: number,               // 가로 길 세로 위치 비 (0.1 ~ 0.9, 기본 0.55)
 *        wLabel?: string,           // 전체 가로 치수 문자열 (예: "4x")
 *        hLabel?: string,           // 전체 세로 치수 문자열 (예: "3y")
 *        pathWLabel?: string,       // 세로 길 폭 치수 문자열 (예: "x m")
 *        pathHLabel?: string,       // 가로 길 폭 치수 문자열 (예: "2")
 *        wDimSide?: "top"|"bottom", // 전체 가로 치수 방향 (기본 "top")
 *        hDimSide?: "left"|"right", // 전체 세로 치수 방향 (기본 "left")
 *        shade?: boolean            // 길을 제외한 영역 옅은 회색 채움 여부 (기본 true)
 *      }
 *   2) mode === "shapePair":
 *      {
 *        mode: "shapePair",
 *        left: {
 *          kind: "rect" | "cutSquare",
 *          w: number, h: number, cut?: number,
 *          name?: string, namePos?: "inside" | "bottom",
 *          rightAngles?: boolean, shade?: boolean,
 *          dims?: { top?: string, bottom?: string, left?: string, right?: string, cutV?: string, cutH?: string }
 *        },
 *        right: { ... },            // left와 동일 형식
 *        gap?: number               // 두 도형 사이 간격(px, 기본 48)
 *      }
 * - 입력 예시 (drawAlgebraShapeQ10N):
 *   { "mode": "crossPathRect", "w": 12, "h": 9, "pathW": 1.4, "wLabel": "4x", "hLabel": "3y", "pathHLabel": "2", "shade": true }
 *
 * [도구 2] drawGcdLcmGraphQ10N(input)
 * - 가운데 원(자연수), 위쪽 마름모(최대공약수), 아래쪽 사각형(최소공배수)이 지그재그 선분으로 연결된
 *   수 관계 다이어그램을 흑백 SVG로 그린다.
 * - input JSON 형식:
 *   {
 *     middle: string[],             // 가운데 원에 적힐 수/문자 배열 (길이 >= 2)
 *     top: string[],                // 위쪽 마름모에 적힐 수/문자 배열 (길이 === middle.length - 1)
 *     bottom: string[],             // 아래쪽 사각형에 적힐 수/문자 배열 (길이 === middle.length - 1)
 *     shade?: boolean               // 도형 옅은 회색 채움 여부 (기본 false)
 *   }
 * - 입력 예시 (drawGcdLcmGraphQ10N):
 *   { "middle": ["18", "A", "20"], "top": ["6", "B"], "bottom": ["90", "C"] }
 */

function assertPosNumQ10N(v, name) {
  if (typeof v !== 'number' || !Number.isFinite(v) || v <= 0) {
    throw new Error('Q10N invalid positive number: ' + name);
  }
}

function drawOneAlgebraShapeQ10N(S, spec, ox, yBottom, scale) {
  if (!spec || typeof spec !== 'object') {
    throw new Error('Q10N shapePair spec must be an object');
  }
  const kind = spec.kind || 'rect';
  if (kind !== 'rect' && kind !== 'cutSquare') {
    throw new Error('Q10N unknown shape kind: ' + kind);
  }
  assertPosNumQ10N(spec.w, 'shape.w');
  assertPosNumQ10N(spec.h, 'shape.h');

  const W = spec.w * scale;
  const H = spec.h * scale;
  const yTop = yBottom - H;
  const dims = spec.dims || {};
  let pts = [];

  if (kind === 'rect') {
    const TL = { x: ox, y: yTop };
    const TR = { x: ox + W, y: yTop };
    const BR = { x: ox + W, y: yBottom };
    const BL = { x: ox, y: yBottom };
    pts = [TL, TR, BR, BL];
    S.polygon(pts, { shade: !!spec.shade });

    if (spec.rightAngles) {
      S.rightAngle(TL, BL, TR, 7);
      S.rightAngle(TR, TL, BR, 7);
      S.rightAngle(BR, TR, BL, 7);
      S.rightAngle(BL, BR, TL, 7);
    }
    if (dims.top) S.sideLength(TL, TR, dims.top, { points: pts, bulge: 18 });
    if (dims.bottom) S.sideLength(BL, BR, dims.bottom, { points: pts, bulge: 18 });
    if (dims.left) S.sideLength(TL, BL, dims.left, { points: pts, bulge: 18 });
    if (dims.right) S.sideLength(TR, BR, dims.right, { points: pts, bulge: 18 });
  } else {
    assertPosNumQ10N(spec.cut, 'cutSquare.cut');
    if (spec.cut >= Math.min(spec.w, spec.h)) {
      throw new Error('Q10N cut must be smaller than width and height');
    }
    const c = spec.cut * scale;
    const P0 = { x: ox, y: yTop };
    const P1 = { x: ox + W - c, y: yTop };
    const P2 = { x: ox + W - c, y: yTop + c };
    const P3 = { x: ox + W, y: yTop + c };
    const P4 = { x: ox + W, y: yBottom };
    const P5 = { x: ox, y: yBottom };
    pts = [P0, P1, P2, P3, P4, P5];
    S.polygon(pts, { shade: !!spec.shade });

    if (spec.rightAngles) {
      S.rightAngle(P0, P5, P1, 7);
      S.rightAngle(P1, P0, P2, 7);
      S.rightAngle(P2, P1, P3, 7);
      S.rightAngle(P3, P2, P4, 7);
      S.rightAngle(P4, P3, P5, 7);
      S.rightAngle(P5, P4, P0, 7);
    }
    if (dims.left) S.sideLength(P0, P5, dims.left, { points: pts, bulge: 18 });
    if (dims.bottom) S.sideLength(P5, P4, dims.bottom, { points: pts, bulge: 18 });
    if (dims.top) S.sideLength(P0, P1, dims.top, { points: pts, bulge: 16 });
    if (dims.right) S.sideLength(P3, P4, dims.right, { points: pts, bulge: 16 });
    if (dims.cutV) {
      S.text(dims.cutV, P1.x + 11, P1.y + Math.max(8, c * 0.25), { italic: false });
    }
    if (dims.cutH) {
      S.text(dims.cutH, P3.x - Math.max(8, c * 0.25), P3.y - 11, { italic: false });
    }
  }

  if (spec.name) {
    const pos = spec.namePos || 'inside';
    if (pos === 'bottom') {
      const yName = dims.bottom ? yBottom + 36 : yBottom + 20;
      S.text(spec.name, ox + W / 2, yName, { italic: false });
    } else {
      const cx = kind === 'cutSquare' ? ox + W * 0.42 : ox + W / 2;
      const cy = kind === 'cutSquare' ? yTop + H * 0.58 : yTop + H / 2;
      S.text(spec.name, cx, cy, { italic: false });
    }
  }
}

function edgePointCircleQ10N(c, r, target) {
  const dx = target.x - c.x;
  const dy = target.y - c.y;
  const d = Math.hypot(dx, dy);
  return { x: c.x + (r * dx) / d, y: c.y + (r * dy) / d };
}

function edgePointDiamondQ10N(c, rh, target) {
  const dx = target.x - c.x;
  const dy = target.y - c.y;
  const denom = Math.abs(dx) + Math.abs(dy);
  const t = rh / denom;
  return { x: c.x + dx * t, y: c.y + dy * t };
}

function edgePointRectQ10N(c, sw, sh, target) {
  const dx = target.x - c.x;
  const dy = target.y - c.y;
  const tx = Math.abs(dx) > 1e-9 ? sw / Math.abs(dx) : Infinity;
  const ty = Math.abs(dy) > 1e-9 ? sh / Math.abs(dy) : Infinity;
  const t = Math.min(tx, ty);
  return { x: c.x + dx * t, y: c.y + dy * t };
}

const NEW_TOOLS = {
  drawAlgebraShapeQ10N: function (input) {
    if (!input || typeof input !== 'object') {
      throw new Error('drawAlgebraShapeQ10N requires an input object');
    }
    const mode = input.mode;
    const S = FIGSTYLE.scene();

    if (mode === 'crossPathRect') {
      assertPosNumQ10N(input.w, 'w');
      assertPosNumQ10N(input.h, 'h');
      assertPosNumQ10N(input.pathW, 'pathW');
      const pathH = input.pathH !== undefined ? input.pathH : input.pathW;
      assertPosNumQ10N(pathH, 'pathH');
      if (input.pathW >= input.w || pathH >= input.h) {
        throw new Error('crossPathRect path width must be smaller than rectangle');
      }

      const vx = input.vx !== undefined ? input.vx : 0.35;
      const hy = input.hy !== undefined ? input.hy : 0.55;
      const scale = 200 / Math.max(input.w, input.h);
      const W = input.w * scale;
      const H = input.h * scale;
      const pw = input.pathW * scale;
      const ph = pathH * scale;
      const xL = vx * (W - pw);
      const xR = xL + pw;
      const yT = hy * (H - ph);
      const yB = yT + ph;
      const shade = input.shade !== false;

      const rects = [
        [{ x: 0, y: 0 }, { x: xL, y: 0 }, { x: xL, y: yT }, { x: 0, y: yT }],
        [{ x: xR, y: 0 }, { x: W, y: 0 }, { x: W, y: yT }, { x: xR, y: yT }],
        [{ x: 0, y: yB }, { x: xL, y: yB }, { x: xL, y: H }, { x: 0, y: H }],
        [{ x: xR, y: yB }, { x: W, y: yB }, { x: W, y: H }, { x: xR, y: H }]
      ];
      for (let i = 0; i < rects.length; i++) {
        S.polygon(rects[i], { shade: shade });
      }
      S.line({ x: xL, y: 0 }, { x: xR, y: 0 });
      S.line({ x: xL, y: H }, { x: xR, y: H });
      S.line({ x: 0, y: yT }, { x: 0, y: yB });
      S.line({ x: W, y: yT }, { x: W, y: yB });

      const allPts = [{ x: 0, y: 0 }, { x: W, y: 0 }, { x: W, y: H }, { x: 0, y: H }];
      const wSide = input.wDimSide === 'bottom' ? 'bottom' : 'top';
      const hSide = input.hDimSide === 'right' ? 'right' : 'left';

      if (input.wLabel) {
        if (wSide === 'bottom') {
          S.sideLength({ x: 0, y: H }, { x: W, y: H }, input.wLabel, { points: allPts, bulge: 20 });
        } else {
          S.sideLength({ x: 0, y: 0 }, { x: W, y: 0 }, input.wLabel, { points: allPts, bulge: 20 });
        }
      }
      if (input.hLabel) {
        if (hSide === 'right') {
          S.sideLength({ x: W, y: 0 }, { x: W, y: H }, input.hLabel, { points: allPts, bulge: 20 });
        } else {
          S.sideLength({ x: 0, y: 0 }, { x: 0, y: H }, input.hLabel, { points: allPts, bulge: 20 });
        }
      }
      if (input.pathWLabel) {
        if (wSide === 'bottom') {
          S.sideLength({ x: xL, y: 0 }, { x: xR, y: 0 }, input.pathWLabel, { points: allPts, bulge: 12 });
        } else {
          S.sideLength({ x: xL, y: H }, { x: xR, y: H }, input.pathWLabel, { points: allPts, bulge: 12 });
        }
      }
      if (input.pathHLabel) {
        if (hSide === 'right') {
          S.sideLength({ x: 0, y: yT }, { x: 0, y: yB }, input.pathHLabel, { points: allPts, bulge: 12 });
        } else {
          S.sideLength({ x: W, y: yT }, { x: W, y: yB }, input.pathHLabel, { points: allPts, bulge: 12 });
        }
      }
      return S.svg();
    }

    if (mode === 'shapePair') {
      if (!input.left || !input.right) {
        throw new Error('shapePair requires left and right shape specs');
      }
      assertPosNumQ10N(input.left.w, 'left.w');
      assertPosNumQ10N(input.left.h, 'left.h');
      assertPosNumQ10N(input.right.w, 'right.w');
      assertPosNumQ10N(input.right.h, 'right.h');

      const gap = input.gap !== undefined ? input.gap : 48;
      const totalW = input.left.w + input.right.w;
      const maxH = Math.max(input.left.h, input.right.h);
      const scale = Math.min(200 / totalW, 125 / maxH);
      const yBottom = maxH * scale;

      drawOneAlgebraShapeQ10N(S, input.left, 0, yBottom, scale);
      drawOneAlgebraShapeQ10N(S, input.right, input.left.w * scale + gap, yBottom, scale);
      return S.svg();
    }

    throw new Error('drawAlgebraShapeQ10N unknown mode: ' + mode);
  },

  drawGcdLcmGraphQ10N: function (input) {
    if (!input || !Array.isArray(input.middle) || input.middle.length < 2) {
      throw new Error('drawGcdLcmGraphQ10N requires middle array (length >= 2)');
    }
    const n = input.middle.length;
    if (!Array.isArray(input.top) || input.top.length !== n - 1) {
      throw new Error('drawGcdLcmGraphQ10N top length must be middle.length - 1');
    }
    if (!Array.isArray(input.bottom) || input.bottom.length !== n - 1) {
      throw new Error('drawGcdLcmGraphQ10N bottom length must be middle.length - 1');
    }

    const S = FIGSTYLE.scene();
    const dx = 94;
    const dy = 70;
    const r = 21;
    const rh = 24;
    const sw = 21;
    const sh = 19;
    const shade = !!input.shade;

    const midC = [];
    for (let i = 0; i < n; i++) {
      midC.push({ x: i * dx, y: dy });
    }
    const topC = [];
    const botC = [];
    for (let i = 0; i < n - 1; i++) {
      const mx = (midC[i].x + midC[i + 1].x) / 2;
      topC.push({ x: mx, y: 0 });
      botC.push({ x: mx, y: 2 * dy });
    }

    for (let i = 0; i < n - 1; i++) {
      const tc = topC[i];
      const bc = botC[i];
      const mL = midC[i];
      const mR = midC[i + 1];

      S.line(edgePointDiamondQ10N(tc, rh, mL), edgePointCircleQ10N(mL, r, tc));
      S.line(edgePointDiamondQ10N(tc, rh, mR), edgePointCircleQ10N(mR, r, tc));
      S.line(edgePointRectQ10N(bc, sw, sh, mL), edgePointCircleQ10N(mL, r, bc));
      S.line(edgePointRectQ10N(bc, sw, sh, mR), edgePointCircleQ10N(mR, r, bc));
    }

    for (let i = 0; i < n; i++) {
      S.circle(midC[i], r, { shade: shade });
    }
    for (let i = 0; i < n - 1; i++) {
      const tc = topC[i];
      S.polygon([
        { x: tc.x, y: tc.y - rh },
        { x: tc.x + rh, y: tc.y },
        { x: tc.x, y: tc.y + rh },
        { x: tc.x - rh, y: tc.y }
      ], { shade: shade });

      const bc = botC[i];
      S.polygon([
        { x: bc.x - sw, y: bc.y - sh },
        { x: bc.x + sw, y: bc.y - sh },
        { x: bc.x + sw, y: bc.y + sh },
        { x: bc.x - sw, y: bc.y + sh }
      ], { shade: shade });
    }

    for (let i = 0; i < n; i++) {
      S.text(String(input.middle[i]), midC[i].x, midC[i].y);
    }
    for (let i = 0; i < n - 1; i++) {
      S.text(String(input.top[i]), topC[i].x, topC[i].y);
      S.text(String(input.bottom[i]), botC[i].x, botC[i].y);
    }

    return S.svg();
  }
};

module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();


  return module.exports;
})();

const PT_SOL = (function() {
  const module = { exports: {} };
  const exports = module.exports;
  function require(p) {
    if (p && p.indexOf('figstyle') >= 0 && typeof FIGSTYLE !== 'undefined') return FIGSTYLE;
    return {};
  }
/**
 * figure_tools.js
 * 중학교 1학년 수학 입체도형 SVG 도형 생성 도구 (의존성 없음, Node.js CommonJS 지원)
 * 지원 도구: drawPolyhedron, drawRevolutionSolid, drawRotationProfile,
 *           drawNet, drawCrossSection, drawCompositeSolid, drawSolidScene, renderFigure
 * 테마 지원: theme = 'bw' (기본 흑백) | 'color' (컬러 규칙 적용)
 */

'use strict';
// ===== FIGSTYLE_BEGIN (자동 삽입: 원본 common/figstyle.js, 여기서 고치지 말 것) =====
/**
 * common/figstyle.js — 그림 도구 책 공통 그림 규칙 (단일 원본, 2026-11-28)
 * 고칠 때는 이 파일만 고친다. common/inject.py 가 units/<단원>/figure_tools.js 의 FIGSTYLE 블록을 갈아 끼운다
 * (compose.py, build_book.py 가 자동 호출). figure_tools.js 안의 블록은 직접 고치지 않는다.
 * 사용법: common/figstyle_spec.md
 */
var FIGSTYLE = (function () {
// ---------- 1. 디자인 값 ----------
const FONT = "'Times New Roman', Georgia, 'Noto Serif KR', 'Malgun Gothic', serif";
const SIZE = { label: 13, side: 13, point: 16, min: 11, max: 19 };          // min/max 는 화면(width) 기준 px
const STROKE = { main: 2, mark: 1.5, dim: 0.9 };                            // 장면 도구(도형 좌표) 단위
const SCREEN_STROKE = [[0.55, 0.85, 0.75], [0.85, 1.2, 1.0], [1.2, 1.6, 1.35], [1.6, 2.75, 1.9]]; // 화면 px [이상, 미만, 맞출 값]
const DASH = { dim: '3,2.4', hidden: '4,3.3' };                             // 장면 도구 단위 (화면 4,3.2 / 5.5,4.5)
const SCREEN_DASH = { dim: [4, 3.2], hidden: [5.5, 4.5] };
const SCALE = { figure: 1.35, text: 0.8, stroke: 0.85 };
const SERIF_FONT = FONT;
const DEFAULT_STROKE = '#000000';
const MARK_STROKE_WIDTH = STROKE.mark;
const TEXT_K = SCALE.text;
const BW = { mode: 'bw', isColor: false, outline: '#000000', unknown: '#000000', given: '#000000', pointText: '#000000',
  rightAngle: '#000000', shade: '#D4D4D8', getGroupColor: () => '#000000', classifyLabel: () => '#000000' };
const createTheme = () => BW;
let __LABEL_BOXES = [];
__F1_RESETS.push(()=>{__LABEL_BOXES=[];});
let __HAS_DOT = false;

// ---------- 2. 그리기 함수 (기본 도구에서 옮김) ----------
function renderFraction(num, den, x, y, options) {
  const o = options || {}, fs = o.fontSize || SIZE.label, fill = o.fill || DEFAULT_STROKE;
  const w = Math.max(String(num).length, String(den).length) * fs * 0.55 + 2;
  const one = (t, yy) => `<text x="${fmt(x)}" y="${fmt(yy)}" font-family="${FONT}" font-size="${fs}" fill="${fill}" text-anchor="middle" dominant-baseline="central"${/^[a-z]$/.test(t) ? ' font-style="italic"' : ''}>${escapeXml(t)}</text>`;
  const sign = o.sign ? `<text x="${fmt(x - w / 2 - fs * 0.4)}" y="${fmt(y)}" font-family="${FONT}" font-size="${fs}" fill="${fill}" text-anchor="middle" dominant-baseline="central">−</text>` : '';
  return sign + one(String(num), y - fs * 0.58) + `<line x1="${fmt(x - w / 2)}" y1="${fmt(y)}" x2="${fmt(x + w / 2)}" y2="${fmt(y)}" stroke="${fill}" stroke-width="${STROKE.dim}" />` + one(String(den), y + fs * 0.62);
}

function rad(deg) {
  return (deg * Math.PI) / 180;
}

function deg(radVal) {
  return (radVal * 180) / Math.PI;
}

function fmt(n) {
  return Number(n.toFixed(2));
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function vecSub(a, b) {
  return { x: a.x - b.x, y: a.y - b.y };
}

function vecLen(v) {
  return Math.hypot(v.x, v.y);
}

function vecUnit(v) {
  const l = vecLen(v) || 1;
  return { x: v.x / l, y: v.y / l };
}

function vecAdd(a, b) {
  return { x: a.x + b.x, y: a.y + b.y };
}

function vecScale(v, s) {
  return { x: v.x * s, y: v.y * s };
}

function dist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function normalizeAngle(a) {
  const twoPi = Math.PI * 2;
  return ((a % twoPi) + twoPi) % twoPi;
}
/**
 * 수학 표기용 리치 텍스트 렌더링:
 * 영문자 변수/점 이름(단, cm, mm, m 제외)은 이탤릭 serif, 숫자·기호·단위는 정체 serif
 */
function renderMathText(text, x, y, options) {
  const opts = options || {};
  const fontSize = opts.fontSize || 16;
  const anchor = opts.anchor || 'middle';
  const baseline = opts.baseline || 'central';
  const forceItalic = Boolean(opts.italic);
  const fill = opts.fill || DEFAULT_STROKE;
  const fr = /^\s*([-−]?)\s*(?:\((\d+|[a-z])\)|(\d+))\s*\/\s*(?:\((\d+|[a-z])\)|(\d+))\s*$/.exec(String(text));
  if (fr && !opts.rotate) return renderFraction(fr[2] || fr[3], fr[4] || fr[5], x, y, { fontSize, fill, sign: fr[1] });
  const raw = String(text).replace(/ /g, String.fromCharCode(160)); // 띄어쓰기가 사라지지 않게

  let inner = '';
  if (forceItalic) {
    inner = `<tspan font-style="italic">${escapeXml(raw)}</tspan>`;
  } else {
    const tokenRegex = /(cm|mm|[A-Za-z]+|[^A-Za-z]+)/g;
    const tokens = raw.match(tokenRegex) || [raw];
    inner = tokens
      .map((tok) => {
        if (tok === 'cm' || tok === 'mm' || tok === 'm') {
          return `<tspan font-style="normal">${escapeXml(tok)}</tspan>`;
        }
        if (/^[A-Za-z]+$/.test(tok)) {
          return `<tspan font-style="italic">${escapeXml(tok)}</tspan>`;
        }
        return `<tspan font-style="normal">${escapeXml(tok)}</tspan>`;
      })
      .join('');
  }
  // 이탤릭이 필요 없는 글자(예: 3 cm)는 tspan 없이 한 덩어리로 써서 어떤 변환기에서도 겹치지 않게 한다
  if (inner.indexOf('font-style="italic"') < 0) inner = escapeXml(raw);

  // 이탤릭과 보통 글자가 섞이면(x cm) 가운데 정렬 대신 시작 위치를 직접 계산한다 (일부 변환기에서 겹치는 것 방지)
  let tx = x, ta = anchor;
  if (anchor === 'middle' && inner.indexOf('<tspan') >= 0 && /[^A-Za-z]/.test(raw)) {
    const W = { ' ': 0.25, c: 0.44, m: 0.78, i: 0.28, l: 0.28, r: 0.35, t: 0.28 };
    let w = 0;
    for (const ch of raw) w += ch.charCodeAt(0) === 160 ? 0.25 : W[ch] != null ? W[ch] : /[A-Z]/.test(ch) ? 0.66 : 0.5;
    tx = x - (w * fontSize) / 2; ta = 'start';
  }
  return `<text x="${fmt(tx)}" y="${fmt(y)}" font-family="${SERIF_FONT}" font-size="${fontSize}" fill="${fill}" text-anchor="${ta}" dominant-baseline="${baseline}"${opts.rotate ? ` transform="rotate(${fmt(opts.rotate)} ${fmt(x)} ${fmt(y)})"` : ''}>${inner}</text>`;
}
function resolvePoint(pt, pointMap) {
  if (typeof pt === 'string') {
    if (!pointMap[pt]) {
      throw new Error(`알 수 없는 점 이름입니다: "${pt}"`);
    }
    return pointMap[pt];
  }
  if (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {
    return pt;
  }
  throw new Error('점 좌표 또는 점 이름이 올바르지 않습니다.');
}
/**
 * 같은 길이 표시 (tick marks) 렌더링
 */
function renderTicks(p1, p2, count, tickLen, color) {
  const n = count || 1;
  const half = (tickLen || 10) / 2;
  const strokeCol = color || DEFAULT_STROKE;
  const dir = vecUnit(vecSub(p2, p1));
  const perp = { x: -dir.y, y: dir.x };
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const spacing = 4.5;
  const out = [];
  for (let i = 0; i < n; i++) {
    const offset = (i - (n - 1) / 2) * spacing;
    const c = vecAdd(mid, vecScale(dir, offset));
    const a = vecAdd(c, vecScale(perp, half));
    const b = vecAdd(c, vecScale(perp, -half));
    out.push(
      `<line x1="${fmt(a.x)}" y1="${fmt(a.y)}" x2="${fmt(b.x)}" y2="${fmt(b.y)}" stroke="${strokeCol}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linecap="round" />`
    );
  }
  return out.join('\n  ');
}

/**
 * 평행선 표시 (화살촉 모양) 렌더링
 */
function renderParallelMarks(p1, p2, count, reverse, color) {
  const n = count || 1;
  const strokeCol = color || DEFAULT_STROKE;
  let dir = vecUnit(vecSub(p2, p1));
  if (reverse) dir = vecScale(dir, -1);
  const perp = { x: -dir.y, y: dir.x };
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const spacing = 6;
  const size = 6;
  const out = [];
  for (let i = 0; i < n; i++) {
    const offset = (i - (n - 1) / 2) * spacing;
    const tip = vecAdd(mid, vecScale(dir, offset + size * 0.4));
    const left = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, size * 0.75));
    const right = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, -size * 0.75));
    out.push(
      `<polyline points="${fmt(left.x)},${fmt(left.y)} ${fmt(tip.x)},${fmt(tip.y)} ${fmt(right.x)},${fmt(right.y)}" fill="none" stroke="${strokeCol}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linecap="round" stroke-linejoin="round" />`
    );
  }
  return out.join('\n  ');
}

/** 이미 그려진 요소 문자열에서 선분을 모은다 (line, polygon, polyline) */
function collectSegments(els) {
  const segs = [];
  const flat = [].concat(els).join('\n');
  let m;
  const reL = /<line [^>]*?x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/g;
  while ((m = reL.exec(flat))) segs.push([+m[1], +m[2], +m[3], +m[4]]);
  const reC = /<circle cx="([-\d.]+)" cy="([-\d.]+)" r="([-\d.]+)"/g;
  while ((m = reC.exec(flat))) {
    const cx0 = +m[1], cy0 = +m[2], rr = +m[3];
    if (rr > 6) for (let k = 0; k < 48; k++) { const t1 = (k * Math.PI) / 24, t2 = ((k + 1) * Math.PI) / 24; segs.push([cx0 + rr * Math.cos(t1), cy0 + rr * Math.sin(t1), cx0 + rr * Math.cos(t2), cy0 + rr * Math.sin(t2)]); }
  }
  const reP = /<(polygon|polyline) [^>]*?points="([^"]+)"/g;
  while ((m = reP.exec(flat))) {
    const pts = m[2].trim().split(/\s+/).map((t) => t.split(',').map(Number));
    for (let i = 0; i + 1 < pts.length; i++) segs.push([pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]]);
    if (m[1] === 'polygon' && pts.length > 2) segs.push([pts[pts.length - 1][0], pts[pts.length - 1][1], pts[0][0], pts[0][1]]);
  }
  return segs;
}
function boxHits(x0, y0, x1, y1) {
  return __LABEL_BOXES.some((q) => x0 < q.x1 && x1 > q.x0 && y0 < q.y1 && y1 > q.y0);
}
function segHitsRect(sg, x0, y0, x1, y1) {
  const n = Math.max(2, Math.ceil(Math.hypot(sg[2] - sg[0], sg[3] - sg[1]) / 2));
  for (let i = 0; i <= n; i++) {
    const x = sg[0] + ((sg[2] - sg[0]) * i) / n, y = sg[1] + ((sg[3] - sg[1]) * i) / n;
    if (x >= x0 && x <= x1 && y >= y0 && y <= y1) return true;
  }
  return false;
}
/**
 * 각 표시 (직각, 호, 같은 각 기호, 각도 라벨) 렌더링
 */
function renderAngle(vertex, pFrom, pTo, angleSpec, bounds, theme, allEls) {
  const spec = Object.assign({}, angleSpec || {});
  const th = theme || createTheme();
  const u1 = vecUnit(vecSub(pFrom, vertex));
  const u2 = vecUnit(vecSub(pTo, vertex));

  if (spec.type === 'right') {
    const s = spec.size || 12;
    const c1 = vecAdd(vertex, vecScale(u1, s));
    const c2 = vecAdd(c1, vecScale(u2, s));
    const c3 = vecAdd(vertex, vecScale(u2, s));
    return `<polyline points="${fmt(c1.x)},${fmt(c1.y)} ${fmt(c2.x)},${fmt(c2.y)} ${fmt(c3.x)},${fmt(c3.y)}" fill="none" stroke="${th.rightAngle}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linejoin="miter" />`;
  }

  let a1 = Math.atan2(u1.y, u1.x);
  let a2 = Math.atan2(u2.y, u2.x);
  let diff = normalizeAngle(a2 - a1);

  if (!spec.reflex && diff > Math.PI) {
    const tmp = a1;
    a1 = a2;
    a2 = tmp;
    diff = normalizeAngle(a2 - a1);
  } else if (spec.reflex && diff <= Math.PI) {
    const tmp = a1;
    a1 = a2;
    a2 = tmp;
    diff = normalizeAngle(a2 - a1);
  }

  // 호 반지름은 두 변 중 짧은 변의 35%를 넘지 않게 줄인다 (작은 삼각형에서 호가 겹치는 것 방지)
  const sideMin = Math.min(Math.hypot(pFrom.x - vertex.x, pFrom.y - vertex.y), Math.hypot(pTo.x - vertex.x, pTo.y - vertex.y));
  const r = Math.max(6, Math.min((spec.radius || 20) * 0.72, sideMin * 0.28));
  const markCount = spec.markCount || 1;
  const out = [];
  const largeArc = diff > Math.PI ? 1 : 0;

  const labelColor = spec.label ? th.classifyLabel(spec.label) : null;
  let markColor = null;
  if (spec.mark) {
    const groupKey =
      spec.colorGroup != null
        ? `angle-custom-${spec.colorGroup}`
        : spec.mark === 'arc' && markCount > 1
          ? `angle-arc-${markCount}`
          : `angle-${spec.mark}`;
    markColor = th.getGroupColor(groupKey);
  }
  const arcColor = markColor || labelColor || th.outline;
  const symColor = markColor || th.outline;

  if (spec.showArc !== false) {
    const arcs = spec.mark === 'double-arc' ? 2 : spec.mark === 'triple-arc' ? 3 : spec.mark === 'arc' ? markCount : 1;
    for (let i = 0; i < arcs; i++) {
      const ri = r - i * 4;
      if (ri <= 4) continue;
      const sx = vertex.x + ri * Math.cos(a1);
      const sy = vertex.y + ri * Math.sin(a1);
      const ex = vertex.x + ri * Math.cos(a1 + diff);
      const ey = vertex.y + ri * Math.sin(a1 + diff);
      out.push(
        `<path d="M ${fmt(sx)} ${fmt(sy)} A ${fmt(ri)} ${fmt(ri)} 0 ${largeArc} 1 ${fmt(ex)} ${fmt(ey)}" fill="none" stroke="${arcColor}" stroke-width="${MARK_STROKE_WIDTH}" />`
      );
    }
  }

  const midAngle = a1 + diff / 2;
  const many = markCount > 1 && spec.mark && spec.mark !== 'arc';
  const markR = spec.markRadius || (many ? r + 7 : r * 0.65);

  if (spec.mark === 'circle' && !__HAS_DOT) spec.mark = 'dot';
  if (spec.mark === 'dot' || spec.mark === 'circle' || spec.mark === 'cross' || spec.mark === 'triangle') {
    const spread = many ? Math.min(6.5 / markR, diff / (markCount + 0.3)) : diff > 0.45 ? 0.22 : 0.16;
    for (let i = 0; i < markCount; i++) {
      const ang = midAngle + (i - (markCount - 1) / 2) * spread;
      const mx = vertex.x + markR * Math.cos(ang);
      const my = vertex.y + markR * Math.sin(ang);
      if (spec.mark === 'dot') {
        out.push(`<circle cx="${fmt(mx)}" cy="${fmt(my)}" r="2.3" fill="${symColor}" />`);
      } else if (spec.mark === 'circle') {
        out.push(
          `<circle cx="${fmt(mx)}" cy="${fmt(my)}" r="2.6" fill="#FFFFFF" stroke="${symColor}" stroke-width="1.3" />`
        );
      } else if (spec.mark === 'cross') {
        const d = 2.6;
        out.push(
          `<line x1="${fmt(mx - d)}" y1="${fmt(my - d)}" x2="${fmt(mx + d)}" y2="${fmt(my + d)}" stroke="${symColor}" stroke-width="1.3" />`,
          `<line x1="${fmt(mx - d)}" y1="${fmt(my + d)}" x2="${fmt(mx + d)}" y2="${fmt(my - d)}" stroke="${symColor}" stroke-width="1.3" />`
        );
      } else if (spec.mark === 'triangle') {
        const sz = 3.2;
        const pA = { x: mx, y: my - sz };
        const pB = { x: mx - sz * 0.87, y: my + sz * 0.6 };
        const pC = { x: mx + sz * 0.87, y: my + sz * 0.6 };
        out.push(
          `<polygon points="${fmt(pA.x)},${fmt(pA.y)} ${fmt(pB.x)},${fmt(pB.y)} ${fmt(pC.x)},${fmt(pC.y)}" fill="#FFFFFF" stroke="${symColor}" stroke-width="1.2" />`
        );
      }
    }
  }

  if (spec.label) {
    const labelDist = Math.min(spec.labelDistance || r + 14, r + 16);
    let lx = vertex.x + labelDist * Math.cos(midAngle) + (spec.dx || 0);
    let ly = vertex.y + labelDist * Math.sin(midAngle) + (spec.dy || 0);
    let leader = null;
    let smallFs = null;
    // 글자가 선에 걸리지 않게: 후보 위치를 시험해 겹침 없는 곳을 고르고, 안쪽에 없으면 바깥에 놓고 지시선(화살표)을 그린다
    if (allEls && spec.dx == null && spec.dy == null) {
      const segs = collectSegments(allEls);
      const fs = Math.min(spec.fontSize || 13, 13);
      let bw = Math.max(14, String(spec.label).length * fs * 0.6) / 2 + 3;
      let bh = fs * 0.55 + 2.5;
      const hit = (x, y) => segs.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);
      const tryList = (dists, offs) => {
        for (const d of dists) for (const o of offs) {
          const a = midAngle + o;
          const x = vertex.x + d * Math.cos(a), y = vertex.y + d * Math.sin(a);
          if (!hit(x, y)) return { x, y, a, d };
        }
        return null;
      };
      let best = null;
      // 먼저 호에 가장 가까운 자리를 찾는다 (글자 실제 크기로 검사, 자기 각 안에서)
      // 1차: 여유 있게 호 바로 곁, 2차: 좁은 각은 여백을 최소로 해서 최대한 당긴다
      for (const [wk, hk, pad, gap, far] of [[0.5, 0.4, 2.8, 5, 20], [0.48, 0.34, 2, 3.5, 42], [0.43, 0.32, 0.6, 3, 46]]) {
        if (best) break;
        const hw = (Math.max(1.4, String(spec.label).length) * fs * TEXT_K * wk) / 2, hh = fs * TEXT_K * hk;
        const offs = [0, 0.05, -0.05, 0.1, -0.1, 0.16, -0.16, 0.22, -0.22, 0.28, -0.28].filter((o) => Math.abs(o) < diff / 2 - 0.1);
        for (let d = r + 7; d <= Math.min(r + far, sideMin - 9) && !best; d += 1) {
          for (const o of offs) {
            const a = midAngle + o;
            if (d - r < Math.abs(Math.cos(a)) * hw + Math.abs(Math.sin(a)) * hh + gap) continue;
            const x = vertex.x + d * Math.cos(a), y = vertex.y + d * Math.sin(a);
            const W = hw + pad, H = hh + pad;
            if (segs.some((sg) => segHitsRect(sg, x - W, y - H, x + W, y + H)) || boxHits(x - W, y - H, x + W, y + H)) continue;
            best = { x, y, a, d };
            break;
          }
        }
      }
      if (!best && hit(lx, ly)) {
        const inside = [];
        for (let d = r + 10; d <= Math.min(r + 46, sideMin - 11); d += 4) inside.push(d);
        best = tryList(inside, [0, 0.12, -0.12, 0.25, -0.25, 0.4, -0.4].filter((o) => Math.abs(o) < diff / 2 + 0.01));
 // 호에서 멀어졌으면 화살표로 이어 준다
        if (!best) {
          // 좁은 각: 여백을 줄여서 한 번 더 자기 각(부채꼴) 안에서 찾는다. 각 밖에는 화살표 없이 두지 않는다
          const bw0 = bw, bh0 = bh; bw -= 1.5; bh -= 1;
          const deeper = [];
          for (let d = r + 10; d <= Math.min(r + 62, sideMin - 11); d += 2) deeper.push(d);
          best = tryList(deeper, [0, 0.04, -0.04, 0.08, -0.08, 0.14, -0.14, 0.22, -0.22].filter((o) => Math.abs(o) < diff / 2 - 0.02));
          bw = bw0; bh = bh0;
        }
        if (!best) {
          // 화살표보다 먼저: 글자를 조금 줄여 자기 각 안에 넣는다
          const bw1 = bw, bh1 = bh, len = Math.max(1.4, String(spec.label).length);
          for (const f of [11, 10, 9]) {
            bw = (len * f * 0.55) / 2 + 0.5; bh = f * 0.42 + 0.3;
            const ds = [];
            for (let d = r + 4; d <= Math.min(r + 55, sideMin - 5); d += 1) ds.push(d);
            best = tryList(ds, [0, 0.03, -0.03, 0.07, -0.07, 0.12, -0.12, 0.18, -0.18, 0.26, -0.26].filter((o) => Math.abs(o) < diff / 2 - 0.02));
            if (best) { smallFs = f; break; }
          }
          bw = bw1; bh = bh1;
        }
        if (!best) {
          const far = [];
          for (let d = r + 16; d <= r + 70; d += 4) far.push(d);
          best = tryList(far, [0, 0.3, -0.3, 0.6, -0.6, 0.9, -0.9, 1.2, -1.2, 1.6, -1.6, 2.2, -2.2, Math.PI]);
          if (best) leader = best;
        }
      }
      if (best) { lx = best.x; ly = best.y; }
    }
    if (allEls) {
      const fs3 = Math.min(spec.fontSize || 13, 13);
      const bw3 = Math.max(14, String(spec.label).length * fs3 * 0.62) / 2 + 3, bh3 = fs3 * 0.55 + 3;
      __LABEL_BOXES.push({ x0: lx - bw3, y0: ly - bh3, x1: lx + bw3, y1: ly + bh3 });
    }
    if (bounds) {
      expandBounds(bounds, lx, ly, 18);
    }
    if (leader) {
      const ux = Math.cos(leader.a), uy = Math.sin(leader.a);
      const sx = vertex.x + r * 0.55 * Math.cos(midAngle), sy = vertex.y + r * 0.55 * Math.sin(midAngle);
      const ex = lx - ux * 12, ey = ly - uy * 9;
      const lc = labelColor || th.outline;
      out.push(`<line data-leader="1" x1="${fmt(ex)}" y1="${fmt(ey)}" x2="${fmt(sx)}" y2="${fmt(sy)}" stroke="${lc}" stroke-width="1" />`);
      const g = Math.atan2(sy - ey, sx - ex);
      const hx = (t) => sx - 6 * Math.cos(g + t), hy = (t) => sy - 6 * Math.sin(g + t);
      out.push(`<polyline points="${fmt(hx(0.4))},${fmt(hy(0.4))} ${fmt(sx)},${fmt(sy)} ${fmt(hx(-0.4))},${fmt(hy(-0.4))}" fill="none" stroke="${lc}" stroke-width="1" />`);
    }
    out.push(renderMathText(spec.label, lx, ly, { fontSize: smallFs || Math.min(spec.fontSize || 13, 13), fill: labelColor }));
  }

  return out.join('\n  ');
}
function createBounds() {
  return { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
}

function expandBounds(b, x, y, pad) {
  const p = pad || 0;
  if (x - p < b.minX) b.minX = x - p;
  if (y - p < b.minY) b.minY = y - p;
  if (x + p > b.maxX) b.maxX = x + p;
  if (y + p > b.maxY) b.maxY = y + p;
}

function wrapSvg(elements, bounds, options) {
  const opts = options || {};
  const pad = opts.padding != null ? opts.padding : 28;
  const minX = isFinite(bounds.minX) ? bounds.minX - pad : 0;
  const minY = isFinite(bounds.minY) ? bounds.minY - pad : 0;
  const maxX = isFinite(bounds.maxX) ? bounds.maxX + pad : 260;
  const maxY = isFinite(bounds.maxY) ? bounds.maxY + pad : 220;
  const vbW = Math.max(80, fmt(maxX - minX));
  const vbH = Math.max(80, fmt(maxY - minY));
  const width = opts.width || vbW;
  const height = opts.height || vbH;
  const bg = opts.background ? `<rect x="${fmt(minX)}" y="${fmt(minY)}" width="${vbW}" height="${vbH}" fill="${opts.background}" />` : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fmt(minX)} ${fmt(minY)} ${vbW} ${vbH}" width="${width}" height="${height}">
  ${bg}
  ${elements.filter(Boolean).join('\n  ')}
</svg>`;
}
/**
 * 점 라벨 배치: 중심(또는 지정 오프셋) 바깥 방향으로 자동 배치
 */
// 길이 표시 (11/28): 바깥 변 = 점선 호 + 호 가운데 글자, 안쪽 선·짧은 선 = 선에 나란한 글자
function renderSideLength(p1, p2, label, pts, bounds, th, opt) {
  const o = opt || {}, out = [], t = String(label);
  const dx = p2.x - p1.x, dy = p2.y - p1.y, L = Math.hypot(dx, dy) || 1;
  const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
  let nx = -dy / L, ny = dx / L;
  const side = pts.map((q) => (q.x - mx) * nx + (q.y - my) * ny);
  const pos = side.filter((v) => v > 4).length, neg = side.filter((v) => v < -4).length;
  if (pos > neg) { nx = -nx; ny = -ny; }
  const outer = pos === 0 || neg === 0;
  const half = Math.max(8, t.length * 3.4);
  if (outer && L >= half * 2 + 18) {
    const b = o.bulge || Math.max(14, Math.min(24, L * 0.15));
    const cx = mx + nx * b * 2, cy = my + ny * b * 2, lx = mx + nx * b + (o.dx || 0), ly = my + ny * b + (o.dy || 0);
    out.push(`<path d="M ${fmt(p1.x)} ${fmt(p1.y)} Q ${fmt(cx)} ${fmt(cy)} ${fmt(p2.x)} ${fmt(p2.y)}" fill="none" stroke="${th.outline}" stroke-width="0.9" stroke-dasharray="${DASH.dim}" />`);
    out.push(`<rect x="${fmt(lx - half)}" y="${fmt(ly - 7.5)}" width="${fmt(half * 2)}" height="15" fill="#FFFFFF" stroke="none" />`);
    out.push(renderMathText(t, lx, ly, { fontSize: 13, fill: th.pointText }));
    __LABEL_BOXES.push({ x0: lx - half, y0: ly - 9, x1: lx + half, y1: ly + 9 });
    expandBounds(bounds, lx, ly, half + 4);
  } else {
    let ang = (Math.atan2(dy, dx) * 180) / Math.PI;
    if (ang > 90) ang -= 180;
    if (ang <= -90) ang += 180;
    const d = o.ticks ? 12 : 9, lx = mx + nx * d + (o.dx || 0), ly = my + ny * d + (o.dy || 0);
    out.push(renderMathText(t, lx, ly, { fontSize: 13, fill: th.pointText, rotate: ang }));
    __LABEL_BOXES.push({ x0: lx - 9, y0: ly - 9, x1: lx + 9, y1: ly + 9 });
    expandBounds(bounds, lx, ly, half);
  }
  return out.join('\n  ');
}

function renderPointLabels(pointMap, labelSpecs, center, bounds, theme, allEls) {
  const th = theme || createTheme();
  const out = [];
  const specs = labelSpecs || [];
  const seen = {};
  const segs = allEls ? collectSegments(allEls) : null;
  for (let i = 0; i < specs.length; i++) {
    const item = typeof specs[i] === 'string' ? { point: specs[i] } : specs[i];
    const nameKey = String(item.text || item.label || item.point) + '@' + item.point;
    if (seen[nameKey]) continue;
    seen[nameKey] = true;
    const pt = !pointMap[item.point] && item.x != null && item.y != null ? { x: item.x, y: item.y } : resolvePoint(item.point, pointMap); // 직선 이름처럼 좌표만 있는 글자 허용
    const dir = vecUnit(vecSub(pt, center));
    const offset = item.distance != null ? item.distance : 15;
    let lx = item.x != null ? item.x : pt.x + dir.x * offset + (item.dx || 0);
    let ly = item.y != null ? item.y : pt.y + dir.y * offset + (item.dy || 0);
    // 점 이름이 선이나 다른 글자에 닿으면, 점 둘레의 다른 방향·거리를 시험해 빈 곳으로 옮긴다
    if (segs && item.auto) {
      // 중심 O 같은 점 이름: 선·각도 글자가 없는 빈 곳을 점 둘레에서 찾는다
      lx = item.ax; ly = item.ay;
      const bwA = 11, bhA = 10;
      const badA = (x, y) => segs.some((sg) => segHitsRect(sg, x - bwA, y - bhA, x + bwA, y + bhA)) || boxHits(x - bwA, y - bhA, x + bwA, y + bhA);
      if (badA(lx, ly)) {
        const baseA = Math.atan2(item.ay - pt.y, item.ax - pt.x);
        let foundA = null;
        for (const d of [14, 18, 23, 29]) {
          for (let k = 0; k < 16 && !foundA; k++) {
            const o = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (Math.PI / 8);
            const x = pt.x + d * Math.cos(baseA + o), y = pt.y + d * Math.sin(baseA + o);
            if (!badA(x, y)) foundA = { x, y };
          }
          if (foundA) break;
        }
        if (foundA) { lx = foundA.x; ly = foundA.y; }
      }
      __LABEL_BOXES.push({ x0: lx - bwA, y0: ly - bhA, x1: lx + bwA, y1: ly + bhA });
    } else if (segs && item.x == null && item.y == null && item.dx == null && item.dy == null) {
      const txt = String(item.text || item.label || item.point);
      const bw = Math.max(8, txt.length * 9) / 2 + 2, bh = 10;
      const bad = (x, y) => segs.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);
      if (bad(lx, ly)) {
        const base = Math.atan2(dir.y, dir.x);
        let found = null;
        // 좁은 틈에 끼우지 않는다: 먼저 여백이 넉넉한 자리를 찾고, 좌우가 모두 되면 다른 점에서 더 먼 쪽을 고른다
        const others = Object.keys(pointMap).filter((k) => k !== item.point).map((k) => pointMap[k]);
        const farness = (c) => Math.min(...others.map((q) => Math.hypot(q.x - c.x, q.y - c.y)), 999);
        const roomy = (x, y, m) => !segs.some((sg) => segHitsRect(sg, x - bw - m, y - bh - m, x + bw + m, y + bh + m)) && !boxHits(x - bw - m, y - bh - m, x + bw + m, y + bh + m);
        // 점 이름은 도형 바깥쪽 자리를 먼저 찾고, 없을 때만 안쪽을 쓴다
        const dist0 = Math.hypot(pt.x - center.x, pt.y - center.y);
        const outward = (c) => Math.hypot(c.x - center.x, c.y - center.y) >= dist0 + 4;
        for (const [margin, onlyOut] of [[4, true], [0, true], [4, false], [0, false]]) {
          for (const o of [0.4, 0.7, 1.0, 1.3, 1.7, 2.2]) {
            const cands = [];
            for (const d of onlyOut ? [offset, offset + 4, offset + 8, offset + 13, offset + 18] : [offset, offset + 4, offset + 8]) {
              for (const sg of [1, -1]) {
                const c = { x: pt.x + d * Math.cos(base + sg * o), y: pt.y + d * Math.sin(base + sg * o) };
                if (roomy(c.x, c.y, margin) && (!onlyOut || outward(c))) cands.push(c);
              }
              if (cands.length) break;
            }
            if (cands.length) { found = cands.sort((u, v) => farness(v) - farness(u))[0]; break; }
          }
          if (found) break;
        }
        if (found) { lx = found.x; ly = found.y; }
      }
      __LABEL_BOXES.push({ x0: lx - bw, y0: ly - bh, x1: lx + bw, y1: ly + bh });
    }
    expandBounds(bounds, lx, ly, 12);
    out.push(
      renderMathText(item.text || item.label || item.point, lx, ly, {
        fontSize: item.fontSize || 16,
        italic: item.italic != null ? item.italic : /^[A-Za-z]$/.test(item.text || item.label || item.point),
        fill: item.fill || th.pointText
      })
    );
  }
  return out.join('\n  ');
}

// ---------- 3. 새 생성기용 장면 도구 ----------
function enlarge(svg) {
  const k = SCALE.figure, n = (v) => String(Math.round(v * 100) / 100);
  return svg
    .replace(/(<svg [^>]*?width=")([0-9.]+)(" height=")([0-9.]+)"/, (m, a, w, b, h) => a + n(w * k) + b + n(h * k) + '"')
    .replace(/font-size="([0-9.]+)"/g, (m, v) => `font-size="${n(v * SCALE.text)}"`)
    .replace(/stroke-width="([0-9.]+)"/g, (m, v) => `stroke-width="${n(v * SCALE.stroke)}"`);
}
function scene(options) {
  const so = options || {}, els = [], boxes = [], bounds = createBounds(), seenNames = {}, used = [];
  const use = () => { __LABEL_BOXES = boxes; };
  const grow = (...ps) => ps.forEach((p) => expandBounds(bounds, p.x, p.y, 6));
  const keep = (...ps) => { grow(...ps); used.push(...ps); };
  const dash = (o) => (o && o.dashed ? ` stroke-dasharray="${DASH.hidden}"` : '');
  const fill = (o) => (o && o.shade ? BW.shade : 'none');
  const S = {
    els, boxes, bounds,
    raw(svgText, ...extent) { els.push(svgText); grow(...extent); return S; },
    line(p, q, o) { keep(p, q); els.push(`<line x1="${fmt(p.x)}" y1="${fmt(p.y)}" x2="${fmt(q.x)}" y2="${fmt(q.y)}" stroke="#000000" stroke-width="${(o && o.width) || STROKE.main}" stroke-linecap="round"${dash(o)} />`); return S; },
    polygon(pts, o) { keep(...pts); els.push(`<polygon points="${pts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ')}" fill="${fill(o)}" stroke="#000000" stroke-width="${STROKE.main}" stroke-linejoin="round"${dash(o)} />`); return S; },
    circle(c, r, o) { grow({ x: c.x - r, y: c.y - r }, { x: c.x + r, y: c.y + r }); els.push(`<circle cx="${fmt(c.x)}" cy="${fmt(c.y)}" r="${fmt(r)}" fill="${fill(o)}" stroke="#000000" stroke-width="${STROKE.main}"${dash(o)} />`); return S; },
    dot(p) { keep(p); els.push(`<circle cx="${fmt(p.x)}" cy="${fmt(p.y)}" r="2.6" fill="#000000" />`); return S; },
    ticks(p, q, count) { els.push(renderTicks(p, q, count)); return S; },
    parallel(p, q, count, reverse) { els.push(renderParallelMarks(p, q, count, reverse)); return S; },
    rightAngle(v, p, q, size) { use(); els.push(renderAngle(v, p, q, { type: 'right', size }, bounds, BW, els)); return S; },
    angle(v, p, q, spec) { use(); __HAS_DOT = Boolean(spec && spec.mark === 'dot'); els.push(renderAngle(v, p, q, Object.assign({}, spec), bounds, BW, els)); return S; },
    sideLength(p, q, label, o) { use(); grow(p, q); els.push(renderSideLength(p, q, label, (o && o.points) || used.slice(), bounds, BW, o)); return S; },
    pointNames(map, o) {
      use();
      const list = ((o && o.labels) || Object.keys(map)).map((s) => (typeof s === 'string' ? { point: s } : s))
        .filter((s) => { const k = s.text || s.point; if (seenNames[k]) return false; seenNames[k] = true; return true; });
      const pts = Object.keys(map).map((k) => map[k]);
      const center = (o && o.center) || { x: pts.reduce((a, p) => a + p.x, 0) / (pts.length || 1), y: pts.reduce((a, p) => a + p.y, 0) / (pts.length || 1) };
      els.push(renderPointLabels(map, list, center, bounds, BW, els)); return S;
    },
    text(t, x, y, o) { expandBounds(bounds, x, y, 14); els.push(renderMathText(t, x, y, Object.assign({ fontSize: SIZE.side }, o))); boxes.push({ x0: x - 9, y0: y - 9, x1: x + 9, y1: y + 9 }); return S; },
    fraction(num, den, x, y, o) { expandBounds(bounds, x, y, 16); els.push(renderFraction(num, den, x, y, o)); boxes.push({ x0: x - 9, y0: y - 14, x1: x + 9, y1: y + 14 }); return S; },
    svg() { return enlarge(wrapSvg(els, bounds, so)); }
  };
  return S;
}

// ---------- 4. 자동 일관화 층: 모든 renderFigure 결과에 적용 ----------
function normalize(svg) {
  svg = String(svg);
  const root = /<svg\b[^>]*>/.exec(svg);
  if (!root || root[0].indexOf('data-figstyle') >= 0) return svg;
  const vb = /viewBox=["']\s*[-\d.]+[ ,]+[-\d.]+[ ,]+([\d.]+)/.exec(root[0]), w = /\swidth=["']([\d.]+)(?:px)?["']/.exec(root[0]);
  const k = vb && w && +vb[1] > 0 && +w[1] > 0 ? w[1] / vb[1] : 1;
  const n = (v) => String(Math.round(v * 100) / 100);
  const attr = (s, name) => { const m = new RegExp('(?:^|\\s)' + name + '=(["\'])(.*?)\\1').exec(s); return m ? m[2] : null; };
  svg = svg.replace(/<([a-zA-Z][\w-]*)((?:\s+[^\s<>=\/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?)*)(\s*\/?)>/g, (all, tag, a, end) => {
    if (!a) return all;
    // 글꼴 (고정폭 글꼴은 자리 맞춤용이라 그대로)
    a = a.replace(/(\sfont-family=)(?:"([^"]*)"|'([^']*)')/g, (m, p, v1, v2) => (/mono|courier|consolas/i.test(v1 || v2) ? m : `${p}"${FONT}"`));
    a = a.replace(/(font-family:\s*)(?![^;"]*(?:mono|ourier|onsolas))[^;"]+/g, '$1Times New Roman, Georgia, Malgun Gothic, serif');
    // 글자 크기 하한·상한 (키울 때는 1.2배까지만: 겹침 방지)
    a = a.replace(/(\sfont-size=["']|font-size:\s*)([\d.]+)(?=(?:px)?\s*["';])/g, (m, p, v) => {
      const e = v * k;
      if (e < SIZE.min - 0.05) return p + n(Math.min(SIZE.min / k, v * 1.2));
      if (e > SIZE.max + 0.05) return p + n(SIZE.max / k);
      return m;
    });
    // 선 굵기 (글자의 흰 테두리와 흰 선은 그대로)
    if (tag !== 'text' && tag !== 'tspan' && !/^(#fff(fff)?|white)$/i.test(attr(a, 'stroke') || '')) {
      a = a.replace(/(\sstroke-width=["']|stroke-width:\s*)([\d.]+)(?=(?:px)?\s*["';])/g, (m, p, v) => {
        const e = v * k, b = SCREEN_STROKE.find((r) => e >= r[0] && e < r[1]);
        return b ? p + n(b[2] / k) : m;
      });
    }
    // 점선 간격: 치수용 / 가려진 선용 두 가지 (아주 촘촘한 점선과 긴 간격은 그대로)
    a = a.replace(/(\sstroke-dasharray=["']|stroke-dasharray:\s*)([\d.]+)[ ,]+([\d.]+)(?=\s*["';])/g, (m, p, d1, d2) => {
      const e = d1 * k;
      if (e <= 2.2 || e > 7.5 || d2 * k > 10) return m;
      const t = e <= 4.7 ? SCREEN_DASH.dim : SCREEN_DASH.hidden;
      return p + n(t[0] / k) + ',' + n(t[1] / k);
    });
    // 거의 검정은 검정으로
    a = a.replace(/(\s(?:fill|stroke)=["'])#(?:000|111|111111|111827|222|222222)(?=["'])/g, '$1#000000');
    // 눈금처럼 아주 짧은 선에는 화살표를 달지 않는다
    if (tag === 'line' && /marker-(start|mid|end)=/.test(a) && attr(a, 'data-leader') == null) {
      const len = Math.hypot(attr(a, 'x2') - attr(a, 'x1'), attr(a, 'y2') - attr(a, 'y1')) * k;
      if (len < 14) a = a.replace(/\smarker-(start|mid|end)=(?:"[^"]*"|'[^']*')/g, '');
    }
    return '<' + tag + a + end + '>';
  });
  const hasFamily = /(?:^|\s)font-family=/.test(root[0]);
  return svg.replace(/<svg\b/, `<svg data-figstyle="1"${hasFamily ? '' : ` font-family="${FONT}"`}`);
}
// ---------- 5. 글자 비키기 (11/28 Flash 2차: 선이 길이·각 글자를 가로지름). 중등 단원만 켠다 ----------
// 실선이 지나가는 글자는 가장 가까운 빈자리로 조금(최대 18px) 옮기고, 점선(치수선)만 지나가면 글자에 흰 테두리를 둘러 선을 끊는다.
// 옛 자리에서 새 자리까지 다른 선을 넘지 않으므로 각 글자가 옆 각으로 넘어가지 않는다. 옮길 곳이 없으면 그대로 둔다(검사기 L32 가 잡음).
function declutter(svg) {
  if (/transform=\s*["'](?!rotate)|<pattern\b|<mask|clip-path/.test(svg) || svg.indexOf('<svg', 5) > 0) return svg;
  const at = (s, k) => { const m = new RegExp('(?:^|[ \\t\\n])' + k + '="([^"]*)"').exec(s); return m ? m[1] : null; };
  const root = /<svg\b[^>]*>/.exec(svg)[0];
  const vb = (at(root, 'viewBox') || '').split(/[ ,]+/).map(Number);
  if (vb.length !== 4) return svg;
  const k = parseFloat(at(root, 'width')) / vb[2] || 1;
  const blank = svg.replace(/<(defs|marker)\b[\s\S]*?<\/\1>/g, (m) => ' '.repeat(m.length));
  const T = [], twins = []; // twins: 흰 테두리용으로 따로 깐 같은 글자(본 글자와 함께 움직인다)
  for (const m of blank.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const a = m[1], t = m[2].replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, 'x').trim();
    const fs = +(at(a, 'font-size') || 13), x = +at(a, 'x'), y = +at(a, 'y');
    if (!t || at(a, 'x') == null || !isFinite(x) || !isFinite(y)) continue;
    if (/stroke(="|:\s*)#fff/i.test(a) && /fill(="|:\s*)#fff/i.test(a)) { twins.push({ i: m.index, all: m[0], key: x + ',' + y + t }); continue; }
    const w = [...t].reduce((s, ch) => s + (/[ .,°()\-+−]/.test(ch) ? 0.36 : /[가-힣]/.test(ch) ? 0.95 : 0.52), 0) * fs;
    const an = at(a, 'text-anchor') || 'start';
    const cx = an === 'middle' ? x : an === 'end' ? x - w / 2 : x + w / 2;
    const cy = /central|middle/.test(a) ? y : y - fs * 0.33;
    const r = /rotate\(\s*(-?[\d.]+)(?:[ ,]+(-?[\d.]+)[ ,]+(-?[\d.]+))?/.exec(a);
    const th = r ? (r[1] * Math.PI) / 180 : 0, ox = r ? +(r[2] || 0) : 0, oy = r ? +(r[3] || 0) : 0;
    const wx = r ? ox + (cx - ox) * Math.cos(th) - (cy - oy) * Math.sin(th) : cx;
    const wy = r ? oy + (cx - ox) * Math.sin(th) + (cy - oy) * Math.cos(th) : cy;
    // 길이·각·미지수 식만 옮긴다(눈금 숫자·점 이름 제외)
    const target = /\d.*(°|cm|(?<![a-z])m(?![a-z]))|[xy]\s*°|°\s*[+\-−]/.test(t);
    T.push({ i: m.index, all: m[0], key: x + ',' + y + t, t,x: wx, y: wy, hw: w / 2, hh: fs * 0.3, th, target });
  }
  if (!T.some((b) => b.target)) return svg;
  const seg = [];
  const push = (p, q, dash) => { if (p.concat(q).every(isFinite)) seg.push({ p, q, dash }); };
  for (const m of blank.matchAll(/<(line|polygon|polyline|path|circle)\b([^>]*)>/g)) {
    const tag = m[1], a = m[2], st = at(a, 'stroke');
    if (!st || st === 'none' || /^(#fff(fff)?|white)$/i.test(st) || /transform=/.test(a)) continue;
    const d = /dasharray/.test(a);
    if (tag === 'line') push([+at(a, 'x1'), +at(a, 'y1')], [+at(a, 'x2'), +at(a, 'y2')], d);
    else if (tag === 'circle') {
      const c = [+at(a, 'cx'), +at(a, 'cy')], r = +at(a, 'r');
      for (let j = 0; j < 36; j++) push([c[0] + r * Math.cos(j / 36 * 2 * Math.PI), c[1] + r * Math.sin(j / 36 * 2 * Math.PI)], [c[0] + r * Math.cos((j + 1) / 36 * 2 * Math.PI), c[1] + r * Math.sin((j + 1) / 36 * 2 * Math.PI)], d);
    } else if (tag !== 'path') {
      const P = (at(a, 'points') || '').trim().split(/\s+/).map((s) => s.split(',').map(Number));
      for (let i = 0; i + 1 < P.length; i++) push(P[i], P[i + 1], d);
      if (tag === 'polygon' && P.length > 2) push(P[P.length - 1], P[0], d);
    } else {
      let cur = null, start = null;
      for (const c of (at(a, 'd') || '').matchAll(/([MLQAZHVCmlqazhvc])([^MLQAZHVCmlqazhvc]*)/g)) {
        const v = (c[2].match(/-?[\d.]+/g) || []).map(Number), op = c[1];
        if (op === 'M') { cur = [v[0], v[1]]; start = cur; for (let i = 2; i + 1 < v.length; i += 2) { push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; } }
        else if (op === 'L') for (let i = 0; i + 1 < v.length; i += 2) { if (cur) push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; }
        else if (op === 'Q' && cur) { const s = cur; for (let j = 1; j <= 12; j++) { const u = j / 12, n = [0, 1].map((e) => (1 - u) * (1 - u) * s[e] + 2 * u * (1 - u) * v[e] + u * u * v[2 + e]); push(cur, n, d); cur = n; } }
        else if (op === 'Z' && cur && start) { push(cur, start, d); cur = start; }
        else cur = v.length >= 2 ? [v[v.length - 2], v[v.length - 1]] : null;
      }
    }
  }
  // 선분이 (cx,cy) 중심, 각 th 로 돌아간 상자 안을 지나는 길이
  const inside = (s, cx, cy, hw, hh, th) => {
    const f = (p) => { const dx = p[0] - cx, dy = p[1] - cy; return [dx * Math.cos(th) + dy * Math.sin(th), -dx * Math.sin(th) + dy * Math.cos(th)]; };
    const A = f(s.p), B = f(s.q); let lo = 0, hi = 1;
    for (const e of [0, 1]) {
      const h = e ? hh : hw, v = B[e] - A[e];
      if (Math.abs(v) < 1e-9) { if (Math.abs(A[e]) > h) return 0; continue; }
      let t0 = (-h - A[e]) / v, t1 = (h - A[e]) / v; if (t0 > t1) [t0, t1] = [t1, t0];
      lo = Math.max(lo, t0); hi = Math.min(hi, t1);
    }
    return hi > lo ? (hi - lo) * Math.hypot(B[0] - A[0], B[1] - A[1]) : 0;
  };
  const cross = (a, b, c, d) => {
    const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
    return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0;
  };
  const edits = [];
  for (const b of T) {
    if (!b.target) continue;
    const hit = seg.filter((s) => inside(s, b.x, b.y, b.hw, b.hh, b.th) > 1.5 / k);
    if (!hit.length) continue;
    if (hit.every((s) => s.dash)) {
      if (!/paint-order/.test(b.all) && !twins.some((w) => w.key === b.key)) edits.push({ b, halo: true });
      continue;
    }
    const g = 1 / k;
    let best = null;
    for (let d = 2; d <= 18 && !best; d += 1) {
      for (let j = 0; j < 24 && !best; j++) {
        const x = b.x + d * g * Math.cos(j / 24 * 2 * Math.PI), y = b.y + d * g * Math.sin(j / 24 * 2 * Math.PI);
        if (x - b.hw < vb[0] || x + b.hw > vb[0] + vb[2] || y - b.hh < vb[1] || y + b.hh > vb[1] + vb[3]) continue;
        if (seg.some((s) => inside(s, x, y, b.hw + g, b.hh + g, b.th) > 0)) continue;
        if (T.some((o) => o !== b && Math.abs(o.x - x) < o.hw + b.hw && Math.abs(o.y - y) < o.hh + b.hh + 2 * g)) continue;
        // 글자 가운데를 스치지 않던 선은 넘지 않는다
        if (seg.some((s) => inside(s, b.x, b.y, 1.5 * g, 1.5 * g, 0) === 0 && cross([b.x, b.y], [x, y], s.p, s.q))) continue;
        best = { x, y };
      }
    }
    if (best) { edits.push({ b, dx: best.x - b.x, dy: best.y - b.y }); b.x = best.x; b.y = best.y; }
  }
  const n = (v) => String(Math.round(v * 100) / 100);
  const whites = [];
  for (const e of edits.slice()) if (!e.halo) for (const w of twins) if (w.key === e.b.key) edits.push({ b: w, dx: e.dx, dy: e.dy, twin: true });
  for (const e of edits.sort((p, q) => q.b.i - p.b.i)) {
    const b = e.b;
    let s = b.all;
    if (e.halo) {
      const css = `paint-order:stroke;stroke:#ffffff;stroke-width:${n(5 / k)}px;stroke-linejoin:round;`;
      s = /^<text\b[^>]*\sstyle="/.test(s) ? s.replace(/(\sstyle=")/, '$1' + css) : s.replace('<text', `<text style="${css}"`);
    } else {
      s = s.replace(/(<(?:text|tspan)\b[^>]*?\sx=")(-?[\d.]+)/g, (m, p, v) => p + n(+v + e.dx))
        .replace(/(<(?:text|tspan)\b[^>]*?\sy=")(-?[\d.]+)/g, (m, p, v) => p + n(+v + e.dy))
        .replace(/rotate\(\s*(-?[\d.]+)[ ,]+(-?[\d.]+)[ ,]+(-?[\d.]+)/, (m, r, ox, oy) => `rotate(${r} ${n(+ox + e.dx)} ${n(+oy + e.dy)}`);
      if (!e.twin) whites.push({ x: b.x - e.dx, y: b.y - e.dy, dx: e.dx, dy: e.dy });
    }
    svg = svg.slice(0, b.i) + s + svg.slice(b.i + b.all.length);
  }
  // 옮긴 글자 밑에 깔던 흰 네모도 함께 옮긴다
  if (whites.length) svg = svg.replace(/<rect\b[^>]*>/g, (r) => {
    if (!/fill="(#fff(fff)?|white)"/i.test(r)) return r;
    const x = +at(r, 'x'), y = +at(r, 'y'), w = +at(r, 'width'), h = +at(r, 'height');
    const m = whites.find((q) => h < 30 && Math.abs(x + w / 2 - q.x) < 3 && Math.abs(y + h / 2 - q.y) < 4);
    return m ? r.replace(/(\sx=")[^"]*/, '$1' + n(x + m.dx)).replace(/(\sy=")[^"]*/, '$1' + n(y + m.dy)) : r;
  });
  return svg;
}
function install(mod) {
  const base = mod.exports && mod.exports.renderFigure;
  if (!base || base.__figstyle) return;
  const wrapped = function () { const s = normalize(base.apply(this, arguments)); return api.declutterOn ? declutter(s) : s; };
  wrapped.__figstyle = true;
  mod.exports.renderFigure = wrapped;
}
const using = (boxes, fn) => { __LABEL_BOXES = boxes || []; return fn(); };
// 기본 도구가 자기 글자칸(boxes)을 넘겨 부르는 통로
const core = {
  text: renderMathText, ticks: renderTicks, parallel: renderParallelMarks, segments: collectSegments, segHitsRect, createBounds, expandBounds, wrapSvg,
  angle: (b, hasDot, ...args) => { __HAS_DOT = hasDot; return using(b, () => renderAngle(...args)); },
  sideLength: (b, ...args) => using(b, () => renderSideLength(...args)),
  pointLabels: (b, ...args) => using(b, () => renderPointLabels(...args))
};
const api = { VERSION: '1128', FONT, SIZE, STROKE, DASH, SCALE, scene, normalize, declutter, install, enlarge, fraction: renderFraction, text: renderMathText, core };
return api;
})();
if (typeof module === 'object' && module && /figstyle\.js$/.test(module.filename || '')) module.exports = FIGSTYLE;
/**
 * common/people.js — 초등 문제 그림용 사람 그리기 공통 부품 (단일 원본, 2026-11-28)
 * 순수 SVG 문자열 함수. 외부 이미지·글꼴 없음. 브라우저와 node 둘 다 동작.
 * common/inject.py 가 units/<단원>/figure_tools.js 의 FIGSTYLE 블록 바로 뒤에 넣는다(전역 PEOPLE).
 * 사용법: common/people_spec.md
 *
 *   PEOPLE.person(cx, by, {role, pose, seed, height, facing, item, ...})  -> SVG 조각 (발바닥이 by)
 *   PEOPLE.draw(cx, by, opts)  -> {svg, box:{x0,y0,x1,y1}, attrs}
 *   PEOPLE.row(n 또는 [opts...], {x0, x1, by, height, gap, pose, seed, labels, ...}) -> {svg, xs, height, scale, boxes}
 *   PEOPLE.svg(opts, {height, pad})  -> 사람 한 명 독립 <svg>
 *   PEOPLE.queueScene({count, seed, pose, height, labels, ground}) -> 한 줄 장면 독립 <svg>
 *   PEOPLE.hand(cx, cy, {angle, skin, size, fingers, open}) / PEOPLE.reachArm(p0, p1, {...}) -> 손·팔 조각
 */
var PEOPLE = (function () {
const INK = '#2e2f3e';
const NAMED = { '빨강': '#f05454', '주황': '#ff9933', '노랑': '#ffd43b', '초록': '#5cc46a', '파랑': '#4d94f0', '보라': '#a070e8',
  '분홍': '#ff85b8', '하늘': '#7cc4f2', '청록': '#3fbfae', '남색': '#3d5a99', '검정': '#3a3b48', '하양': '#ffffff', '회색': '#a8aebc',
  '갈색': '#b87d4b', '베이지': '#e9d3a8' };
const SKINS = ['#ffe4cf', '#fcd8bb', '#f6caa5', '#ecb992', '#dda57d'];
const HAIRC = { black: '#2b2523', dark: '#45302a', brown: '#6e4a33', gray: '#a3a2a8', white: '#dcdbe0' };
const TOPS = ['#f05454', '#ff9933', '#ffd43b', '#5cc46a', '#4d94f0', '#a070e8', '#ff85b8', '#3fbfae', '#7cc4f2', '#ffffff', '#3d5a99', '#f6a5c0'];
const PANTS = ['#3d5a99', '#5677b3', '#5b5f6b', '#c9a873', '#3a3b48', '#8a5830'];
const SHOES = ['#3a3b48', '#ffffff', '#f05454', '#4d94f0', '#8a5830', '#ff85b8', '#5cc46a'];
const BAGS = ['#f05454', '#4d94f0', '#ffd43b', '#5cc46a', '#a070e8', '#ff9933', '#ff85b8'];

// 몸 비율(머리 높이 h 단위). heads = 등신
const ROLE = {
  boy:     { heads: 3.9, kid: 1, sex: 'm', cy: .56, R: .42, T: .46, B: .44, chin: 0,   neck: .11, shY: 1.08, sw: .50, waist: 1.85, hipY: 2.30, hipX: .16, legW: .26, armW: .19, hand: .12, up: .60, fore: .55, thigh: .78, shin: .70 },
  girl:    { heads: 3.9, kid: 1, sex: 'f', cy: .56, R: .42, T: .46, B: .44, chin: 0,   neck: .105, shY: 1.08, sw: .47, waist: 1.85, hipY: 2.30, hipX: .155, legW: .245, armW: .18, hand: .115, up: .60, fore: .55, thigh: .78, shin: .70 },
  man:     { heads: 4.9, kid: 0, sex: 'm', cy: .55, R: .37, T: .47, B: .46, chin: .14, neck: .125, shY: 1.15, sw: .66, waist: 2.10, hipY: 2.60, hipX: .16, legW: .285, armW: .21, hand: .13, up: .86, fore: .76, thigh: 1.12, shin: 1.06 },
  woman:   { heads: 4.8, kid: 0, sex: 'f', cy: .55, R: .355, T: .46, B: .45, chin: .16, neck: .11, shY: 1.13, sw: .54, waist: 2.00, hipY: 2.55, hipX: .15, legW: .245, armW: .18, hand: .118, up: .82, fore: .74, thigh: 1.10, shin: 1.05 },
  grandpa: { heads: 4.7, kid: 0, sex: 'm', cy: .55, R: .37, T: .47, B: .46, chin: .12, neck: .125, shY: 1.15, sw: .62, waist: 2.05, hipY: 2.50, hipX: .16, legW: .27, armW: .2, hand: .125, up: .84, fore: .74, thigh: 1.06, shin: 1.02 },
  grandma: { heads: 4.5, kid: 0, sex: 'f', cy: .55, R: .36, T: .46, B: .45, chin: .14, neck: .11, shY: 1.13, sw: .55, waist: 1.95, hipY: 2.40, hipX: .155, legW: .24, armW: .175, hand: .115, up: .78, fore: .70, thigh: 1.00, shin: .98 }
};
const ROLE_KO = { '남자아이': 'boy', '여자아이': 'girl', '아빠': 'man', '남자': 'man', '엄마': 'woman', '여자': 'woman', '할아버지': 'grandpa', '할머니': 'grandma', '선생님': 'woman' };
// 아이 키를 1로 볼 때 어른 키 (row 에서 같은 줄에 섞을 때)
const REL = { boy: 1, girl: 1, man: 1.32, woman: 1.26, grandpa: 1.24, grandma: 1.16 };
const HAIRS = ['short', 'sidepart', 'buzz', 'spiky', 'curly', 'bob', 'ponytail', 'pigtails', 'long', 'bun', 'bald'];
const HAIR_BY_ROLE = {
  boy: ['short', 'sidepart', 'buzz', 'spiky', 'curly', 'short', 'sidepart'],
  girl: ['bob', 'ponytail', 'pigtails', 'long', 'bun', 'ponytail', 'bob', 'curly'],
  man: ['short', 'sidepart', 'buzz', 'curly', 'short'],
  woman: ['bob', 'long', 'ponytail', 'bun', 'curly'],
  grandpa: ['bald', 'buzz', 'sidepart'],
  grandma: ['bun', 'curly', 'bob']
};
// 자세: 각도는 아래쪽 기준, + 는 보는 쪽(facing). [위팔, 아래팔], [넓적다리, 정강이]
const POSE = {
  stand: { armF: [9, 4], armB: [-9, -4], legF: [2, 0], legB: [-2, 0] },
  wave:  { armF: [162, 174], armB: [-9, -4], legF: [2, 0], legB: [-2, 0], open: 1 },
  walk:  { armF: [10, 18], armB: [-16, -8], legF: [19, 8], legB: [-15, -30], side: 1 },
  run:   { armF: [34, 118], armB: [-46, 18], legF: [58, -18], legB: [-24, -42], side: 1, lean: .16 },
  sit:   { armF: [20, 76], armB: [14, 72], legF: [88, 1], legB: [84, -3], side: 1, seat: 1 },
  hold:  { armF: [14, -112], armB: [-14, 112], legF: [2, 0], legB: [-2, 0] },
  back:  { armF: [9, 4], armB: [-9, -4], legF: [2, 0], legB: [-2, 0], back: 1 }
};
const POSES = ['stand', 'wave', 'walk', 'run', 'sit', 'hold', 'back'];
const POSE_KO = { '서기': 'stand', '손들기': 'wave', '손 들기': 'wave', '걷기': 'walk', '달리기': 'run', '앉기': 'sit', '들기': 'hold', '뒷모습': 'back' };
const ITEMS = ['book', 'ball', 'box', 'balloon', 'flag', 'bag'];

const fmt = (v) => String(Math.round(v * 10) / 10);
const rad = (d) => d * Math.PI / 180;
function color(c, def) { if (!c) return def; if (NAMED[c]) return NAMED[c]; return /^(#[0-9a-fA-F]{3,8}|rgb|hsl)/.test(String(c)) ? c : def; }
function rng(seed) {
  let a = 0;
  if (typeof seed === 'string') { for (let i = 0; i < seed.length; i++) a = (a * 31 + seed.charCodeAt(i)) >>> 0; } else a = (Number(seed) || 1) >>> 0;
  a = (a * 2654435761 + 12345) >>> 0;
  const next = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  next(); next();
  return { next, pick: (L) => L[Math.floor(next() * L.length) % L.length], chance: (p) => next() < p };
}
function mix(c1, c2, t) {
  const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const a = p(c1), b = p(c2);
  return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

// 문제에 자주 나오는 이름으로 남녀 짐작 (모르는 이름은 seed 로)
const GIRL_NAMES = '서연 하윤 수아 지아 하은 서윤 민서 예린 유나 채원 소희 은지 지현 수빈 다은 예은 서현 나연 유진 혜원 미나 영희 지혜 수진 은서 지은 가은 윤서 소율 아린 하린 예나 서아 채은 지유 다인 수연 민지 보람 소연 지수 은비 혜진 미소 선아 수지 아영 나은 세아 예서 시은 주아 하율 이서 혜인 유리 해린 다현 소윤 민주 나래 슬기 진아 경희 정희 순희 지은이 지윤'.split(' ');
const BOY_NAMES = '민준 도윤 지훈 예준 태오 도현 지호 민수 준서 시우 하준 주원 건우 현우 우진 선우 서준 철수 태민 준호 동현 승민 재민 지성 민호 성민 준우 은우 유준 정우 승우 지환 승현 시윤 준혁 도훈 민재 현준 지후 이준 태윤 우현 진우 영수 상우 동민 준영 민규 태양 한결 시후 로운 지섭 기현 재윤 윤호 경민 형준 석진 영호 동수 길동 진호 승호 태현 민혁 도진 준수 영민 재현 성훈 대한'.split(' ');
function roleFromName(n) {
  if (!n) return null;
  n = String(n).trim();
  const F = { '엄마': 'woman', '어머니': 'woman', '이모': 'woman', '고모': 'woman', '선생님': 'woman', '할머니': 'grandma', '누나': 'girl', '언니': 'girl',
    '아빠': 'man', '아버지': 'man', '삼촌': 'man', '할아버지': 'grandpa', '형': 'boy', '오빠': 'boy' };
  if (F[n]) return F[n];
  if (GIRL_NAMES.indexOf(n) >= 0) return 'girl';
  if (BOY_NAMES.indexOf(n) >= 0) return 'boy';
  return null;
}

// ---------- 1. 속성 정하기 (seed 로 고정) ----------
function resolve(o) {
  o = o || {};
  const r = rng(o.seed == null ? 1 : o.seed);
  let role = ROLE_KO[o.role] || o.role || roleFromName(o.name) || (r.chance(0.5) ? 'boy' : 'girl');
  if (!ROLE[role]) throw new Error('PEOPLE: 모르는 role ' + role);
  const RO = ROLE[role];
  let pose = POSE_KO[o.pose] || o.pose || 'stand';
  if (!POSE[pose]) throw new Error('PEOPLE: 모르는 pose ' + pose);
  const hair = o.hair || r.pick(HAIR_BY_ROLE[role]);
  if (HAIRS.indexOf(hair) < 0) throw new Error('PEOPLE: 모르는 hair ' + hair);
  const old = role === 'grandpa' || role === 'grandma';
  const hairColor = color(o.hairColor, old ? HAIRC[r.pick(['gray', 'white', 'gray'])] : HAIRC[r.pick(['black', 'black', 'dark', 'dark', 'brown'])]);
  const skin = o.skin != null ? (typeof o.skin === 'number' ? SKINS[o.skin % SKINS.length] : o.skin) : SKINS[r.pick([0, 1, 1, 2, 2, 3, 4])];
  // 옷
  let top, sleeve, bottom;
  const tk = r.next();
  if (role === 'boy') { top = 'tee'; sleeve = tk < .6 ? 'short' : 'long'; bottom = r.chance(.6) ? 'pants' : 'shorts'; }
  else if (role === 'girl') { const k = r.next(); top = k < .3 ? 'dress' : 'tee'; sleeve = tk < .6 ? 'short' : 'long'; bottom = top === 'dress' ? 'none' : (k < .62 ? 'skirt' : k < .85 ? 'pants' : 'shorts'); }
  else if (role === 'man') { top = r.chance(.6) ? 'collar' : 'tee'; sleeve = top === 'collar' ? 'long' : (tk < .5 ? 'short' : 'long'); bottom = 'pants'; }
  else if (role === 'woman') { const k = r.next(); top = k < .3 ? 'dress' : k < .65 ? 'collar' : 'tee'; sleeve = tk < .5 ? 'short' : 'long'; bottom = top === 'dress' ? 'none' : (r.chance(.5) ? 'skirt' : 'pants'); }
  else if (role === 'grandpa') { top = 'cardigan'; sleeve = 'long'; bottom = 'pants'; }
  else { top = 'cardigan'; sleeve = 'long'; bottom = 'longskirt'; }
  if (o.top) top = o.top; if (o.sleeve) sleeve = o.sleeve; if (o.bottom) bottom = o.bottom;
  if (top === 'dress') bottom = 'none';
  const topColor = color(o.shirt, r.pick(TOPS));
  let botColor = color(o.pants, (bottom === 'skirt' || bottom === 'longskirt') ? r.pick(old ? ['#8a5830', '#5b5f6b', '#3d5a99', '#a070e8'] : TOPS) : r.pick(PANTS));
  if (botColor === topColor) botColor = bottom === 'pants' || bottom === 'shorts' ? '#3d5a99' : '#5b5f6b';
  const shoes = color(o.shoes, r.pick(old ? ['#3a3b48', '#8a5830'] : SHOES));
  const bag = o.bag != null ? o.bag : (RO.kid && r.chance(.35));
  const bagColor = color(o.bagColor, r.pick(BAGS));
  const glasses = o.glasses != null ? o.glasses : r.chance({ boy: .08, girl: .06, man: .3, woman: .15, grandpa: .65, grandma: .45 }[role]);
  const facing = o.facing === -1 || o.facing === 'left' ? -1 : 1;
  const item = o.item || (pose === 'hold' ? r.pick(['book', 'ball', 'box', 'balloon']) : null);
  if (item && ITEMS.indexOf(item) < 0) throw new Error('PEOPLE: 모르는 item ' + item);
  const itemColor = color(o.itemColor, r.pick(BAGS));
  const back = !!(o.back || POSE[pose].back);
  const hat = !!o.hat, hatColor = color(typeof o.hat === 'string' ? o.hat : o.hatColor, '#f05454');
  return { hat, hatColor, role, pose, hair, hairColor, skin, top, sleeve, bottom, topColor, botColor, shoes, bag, bagColor, glasses, facing, item, itemColor, back,
    tie: r.pick(['#f05454', '#ff85b8', '#ffd43b', '#4d94f0', '#a070e8']), sock: r.chance(.7) ? '#ffffff' : null };
}

// ---------- 2. 그리기 바탕 ----------
function canvas(cx, by, h, f, footY, ow) {
  const out = [];
  const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  const boxes = {}; let sec = 'ground';
  const X = (x) => cx + f * x * h, Y = (y) => by + (y - footY) * h;
  const grow1 = (b, px, py, r) => { b.x0 = Math.min(b.x0, px - r); b.x1 = Math.max(b.x1, px + r); b.y0 = Math.min(b.y0, py - r); b.y1 = Math.max(b.y1, py + r); };
  const grow = (px, py, r) => { grow1(box, px, py, r); grow1(boxes[sec] = boxes[sec] || { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity }, px, py, r); };
  const P = (x, y, r) => { const a = X(x), b = Y(y); grow(a, b, (r || 0) * h + ow / 2); return fmt(a) + ',' + fmt(b); };
  const st = (o, fill) => {
    o = o || {};
    let s = ` fill="${fill || 'none'}"`;
    if (o.stroke !== false) s += ` stroke="${o.stroke || INK}" stroke-width="${fmt(o.sw || ow)}" stroke-linejoin="round" stroke-linecap="round"`;
    if (o.opacity != null) s += ` opacity="${o.opacity}"`;
    return s;
  };
  const C = {
    out, box, boxes, X, Y, h, ow,
    section(name) { sec = name; out.push('\u0001' + name); },
    d(cmds) {
      return cmds.map((c) => {
        if (c[0] === 'Z') return 'Z';
        const ps = []; for (let i = 1; i < c.length; i += 2) ps.push(P(c[i], c[i + 1]));
        return c[0] + ps.join(' ');
      }).join(' ');
    },
    path(cmds, fill, o) { out.push(`<path d="${C.d(cmds)}"${st(o, fill)}/>`); },
    poly(pts, fill, o) { C.path(pts.map((p, i) => [i ? 'L' : 'M', p[0], p[1]]).concat([['Z']]), fill, o); },
    blob(pts, fill, o) { C.path(smooth(pts), fill, o); },
    ellipse(x, y, rx, ry, fill, o) {
      o = o || {};
      const rot = (o.rot || 0) * f;
      const a = X(x), b = Y(y), RX = rx * h, RY = ry * h;
      grow(a, b, Math.max(RX, RY) + ow / 2);
      out.push(`<ellipse cx="${fmt(a)}" cy="${fmt(b)}" rx="${fmt(RX)}" ry="${fmt(RY)}"${rot ? ` transform="rotate(${fmt(rot)} ${fmt(a)} ${fmt(b)})"` : ''}${st(o, fill)}/>`);
    },
    // 굵은 외곽선 + 평면색 팔다리 (관절은 둥글게)
    limb(pts, w, fill, o) {
      o = o || {};
      const pp = pts.map((p) => P(p[0], p[1], w / 2)).join(' ');
      if (o.stroke !== false) out.push(`<polyline points="${pp}" fill="none" stroke="${INK}" stroke-width="${fmt(w * h + 2 * ow)}" stroke-linecap="round" stroke-linejoin="round"/>`);
      out.push(`<polyline points="${pp}" fill="none" stroke="${fill}" stroke-width="${fmt(w * h)}" stroke-linecap="round" stroke-linejoin="round"/>`);
    },
    line(pts, w, col) { out.push(`<polyline points="${pts.map((p) => P(p[0], p[1])).join(' ')}" fill="none" stroke="${col || INK}" stroke-width="${fmt(w)}" stroke-linecap="round" stroke-linejoin="round"/>`); },
    raw(s) { out.push(s); }
  };
  return C;
}
// 닫힌 매끈한 곡선(Catmull-Rom → 베지에)
function smooth(pts) {
  const n = pts.length, cmds = [['M', pts[0][0], pts[0][1]]];
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    cmds.push(['C', p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]]);
  }
  cmds.push(['Z']);
  return cmds;
}
const arcPts = (cx, cy, rx, ry, a0, a1, n, wob) => {   // 수학 각도(위가 +), y 는 아래가 +
  const L = [];
  for (let i = 0; i <= n; i++) {
    const a = rad(a0 + (a1 - a0) * i / n), k = wob ? (i % 2 ? 1 + wob : 1) : 1;
    L.push([cx + rx * k * Math.cos(a), cy - ry * k * Math.sin(a)]);
  }
  return L;
};
const tr = (L, dx, dy) => L.map((p) => [p[0] + dx, p[1] + dy]);
const mirror = (L) => L.map((p) => [-p[0], p[1]]).reverse();

// ---------- 3. 머리카락 ----------
// 반환: {back: [모양...], front: [모양...]}  모양 = {pts, sharp} 또는 {ell:[x,y,rx,ry,rot], fill}
function hairShapes(A, RO, backView) {
  const R = RO.R, T = RO.T, hc = A.hairColor, st = A.hair;
  const skull = (ex, ey, wob, n) => arcPts(0, -.02, R + ex, T + ey, 192, -12, n || 12, wob);
  const back = [], front = [];
  const add = (L, pts, extra) => L.push(Object.assign({ pts, fill: hc }, extra || {}));
  if (backView) {
    if (st === 'bald') {
      add(front, [[-R - .01, -.12], [-R * .7, .1], [0, .16], [R * .7, .1], [R + .01, -.12], [R + .03, .2], [R * .6, .36], [0, .4], [-R * .6, .36], [-R - .03, .2]]);
      return { back, front };
    }
    const wob = st === 'curly' ? .06 : 0, spiky = st === 'spiky';
    let nape = [[R + .03, .26], [R * .55, .36], [0, .38], [-R * .55, .36], [-R - .03, .26]];
    if (st === 'bob') nape = [[R + .1, .38], [R * .5, .44], [-R * .5, .44], [-R - .1, .38]];
    if (st === 'long') nape = [[R + .14, .95], [R * .4, 1.02], [-R * .4, 1.02], [-R - .14, .95]];
    const top = skull(st === 'buzz' ? .02 : .05, st === 'buzz' ? .03 : .07, wob || (spiky ? .14 : 0), spiky ? 14 : 16);
    add(front, top.concat(nape), { sharp: spiky });
    if (st === 'ponytail') add(front, [[-.1, -.1], [.1, -.1], [.14, .35], [.06, .82], [-.06, .82], [-.14, .35]]);
    if (st === 'pigtails') { add(front, [[R - .05, .0], [R + .3, .25], [R + .16, .66], [R + .02, .3]]); add(front, mirror([[R - .05, .0], [R + .3, .25], [R + .16, .66], [R + .02, .3]])); }
    if (st === 'bun') front.push({ ell: [0, -T + .02, .2, .19], fill: hc });
    if (st === 'ponytail') front.push({ ell: [0, -.1, .07, .05], fill: A.tie });
    return { back, front };
  }
  // 앞모습
  switch (st) {
    case 'short': {
      const u = RO.kid ? 0 : .08;   // 어른은 이마를 더 드러낸다
      add(front, skull(.05, .07).concat([[R + .03, .1 - u * 1.5], [R - .03, .1 - u * 1.5], [R - .04, -.12 - u], [R * .6, -.22 - u], [R * .2, -.18 - u], [-R * .2, -.23 - u], [-R * .6, -.19 - u], [-R + .04, -.12 - u], [-R + .03, .1 - u * 1.5], [-R - .03, .1 - u * 1.5]]));
      break;
    }
    case 'sidepart': {
      const u = RO.kid ? 0 : .06;
      add(front, skull(.06, .08).concat([[R + .03, .08 - u], [R - .03, .08 - u], [R - .05, -.16 - u], [R * .55, -.3 - u * .5], [R * .1, -.3 - u * .5], [-R * .3, -.2 - u], [-R * .7, -.1 - u], [-R + .03, .0 - u], [-R + .03, .08 - u], [-R - .03, .08 - u]]));
      break;
    }
    case 'buzz':
      add(front, skull(.02, .035).concat([[R + .01, -.02], [R - .03, -.02], [R - .06, -.2], [R * .5, -.31], [-R * .5, -.31], [-R + .06, -.2], [-R + .03, -.02], [-R - .01, -.02]]));
      break;
    case 'spiky':
      add(front, skull(.04, .06, .16, 14).concat([[R + .03, .06], [R - .03, .06], [R - .04, -.12], [R * .6, -.24], [R * .38, -.13], [R * .12, -.25], [-R * .14, -.14], [-R * .4, -.25], [-R * .66, -.15], [-R + .04, -.12], [-R + .03, .06], [-R - .03, .06]]), { sharp: true });
      break;
    case 'curly':
      add(front, skull(.08, .09, .07, 18).concat([[R + .07, .14], [R - .02, .1], [R - .04, -.1], [R * .55, -.2], [0, -.17], [-R * .55, -.2], [-R + .04, -.1], [-R + .02, .1], [-R - .07, .14]]));
      break;
    case 'bob':
      add(back, arcPts(0, -.02, R + .11, T + .1, 200, -20, 12).concat([[R + .12, .4], [R * .45, .44], [-R * .45, .44], [-R - .12, .4]]));
      add(front, skull(.07, .09).concat([[R + .1, .34], [R - .01, .34], [R - .03, .0], [R * .6, -.13], [0, -.12], [-R * .6, -.13], [-R + .03, .0], [-R + .01, .34], [-R - .1, .34]]));
      break;
    case 'long':
      add(back, arcPts(0, -.02, R + .12, T + .1, 205, -25, 12).concat([[R + .2, .95], [R * .3, 1.02], [-R * .3, 1.02], [-R - .2, .95]]));
      add(front, skull(.07, .09).concat([[R + .1, .5], [R - .01, .45], [R - .02, .02], [R * .6, -.22], [R * .15, -.36], [0, -T + .1], [-R * .15, -.36], [-R * .6, -.22], [-R + .02, .02], [-R + .01, .45], [-R - .1, .5]]));
      break;
    case 'ponytail':
      add(back, [[-R * .3, -T + .02], [-R - .14, -.3], [-R - .34, .05], [-R - .3, .5], [-R - .2, .66], [-R - .12, .3], [-R * .5, -.1]]);
      add(front, skull(.06, .08).concat([[R + .03, .1], [R - .03, .1], [R - .04, -.12], [R * .45, -.25], [-R * .05, -.17], [-R * .5, -.22], [-R + .04, -.1], [-R + .03, .1], [-R - .03, .1]]));
      front.push({ ell: [-R - .08, -.3, .07, .05, -40], fill: A.tie, late: true });
      break;
    case 'pigtails': {
      const tail = [[R - .04, -.08], [R + .3, .18], [R + .2, .62], [R + .1, .58], [R + .02, .25]];
      add(back, tail); add(back, mirror(tail));
      add(front, skull(.06, .08).concat([[R + .04, .08], [R - .03, .08], [R - .03, -.08], [R * .5, -.2], [R * .1, -.3], [0, -T + .12], [-R * .1, -.3], [-R * .5, -.2], [-R + .03, -.08], [-R + .03, .08], [-R - .04, .08]]));
      front.push({ ell: [R + .06, -.06, .06, .06], fill: A.tie, late: true });
      front.push({ ell: [-R - .06, -.06, .06, .06], fill: A.tie, late: true });
      break;
    }
    case 'bun':
      back.push({ ell: [0, -T - .1, .19, .17], fill: hc });
      add(front, skull(.03, .045).concat([[R + .02, .02], [R - .03, .02], [R - .06, -.18], [R * .5, -.31], [.04, -.28], [-.04, -.28], [-R * .5, -.31], [-R + .06, -.18], [-R + .03, .02], [-R - .02, .02]]));
      break;
    case 'bald':
      front.push({ ell: [R - .02, -.0, .085, .19, 8], fill: hc });
      front.push({ ell: [-R + .02, -.0, .085, .19, -8], fill: hc });
      break;
  }
  return { back, front };
}
function drawShapes(C, L, hx, cy) {
  L.forEach((s) => {
    if (s.ell) { const e = s.ell; C.ellipse(hx + e[0], cy + e[1], e[2], e[3], s.fill, { rot: e[4] || 0 }); return; }
    const pts = tr(s.pts, hx, cy);
    if (s.sharp) C.poly(pts, s.fill); else C.blob(pts, s.fill);
  });
}

// ---------- 4. 물건 ----------
function drawItem(C, A, kind, x, y, s) {
  const ic = A.itemColor;
  if (kind === 'book') {
    C.poly([[x - .32 * s, y - .25 * s], [x + .32 * s, y - .25 * s], [x + .32 * s, y + .25 * s], [x - .32 * s, y + .25 * s]], ic);
    C.poly([[x - .26 * s, y - .19 * s], [x + .02 * s, y - .19 * s], [x + .02 * s, y - .03 * s], [x - .26 * s, y - .03 * s]], '#ffffff', { sw: C.ow * .7 });
    C.line([[x + .22 * s, y - .25 * s], [x + .22 * s, y + .25 * s]], C.ow * .8);
  } else if (kind === 'ball') {
    C.ellipse(x, y, .3 * s, .3 * s, ic);
    C.path([['M', x - .3 * s, y], ['Q', x, y + .12 * s, x + .3 * s, y]], 'none', { sw: C.ow * .8 });
    C.path([['M', x, y - .3 * s], ['Q', x - .1 * s, y, x, y + .3 * s]], 'none', { sw: C.ow * .8 });
  } else if (kind === 'box') {
    C.poly([[x - .3 * s, y - .28 * s], [x + .3 * s, y - .28 * s], [x + .3 * s, y + .28 * s], [x - .3 * s, y + .28 * s]], ic);
    C.poly([[x - .06 * s, y - .28 * s], [x + .06 * s, y - .28 * s], [x + .06 * s, y + .28 * s], [x - .06 * s, y + .28 * s]], '#ffffff', { sw: C.ow * .7 });
  } else if (kind === 'balloon') {
    C.line([[x, y], [x + .05, y - .45], [x - .03, y - .85]], C.ow * .7);
    C.ellipse(x - .03, y - 1.2, .3, .36, ic);
    C.ellipse(x - .12, y - 1.32, .06, .09, '#ffffff', { stroke: false, opacity: .55 });
    C.poly([[x - .07, y - .82], [x + .01, y - .82], [x - .03, y - .87]], ic, { sw: C.ow * .7 });
  } else if (kind === 'flag') {
    C.line([[x, y + .2], [x, y - .95]], C.ow * 1.3, '#8a5830');
    C.poly([[x, y - .95], [x + .5, y - .8], [x, y - .62]], ic);
  } else if (kind === 'bag') {
    C.path([['M', x - .12, y + .02], ['Q', x, y - .16, x + .12, y + .02]], 'none', { sw: C.ow * 1.2 });
    C.poly([[x - .22, y + .02], [x + .22, y + .02], [x + .25, y + .38], [x - .25, y + .38]], ic);
  }
}

// ---------- 5. 사람 한 명 ----------
function draw(cx, by, opts) {
  opts = opts || {};
  const A = resolve(opts);
  const RO = ROLE[A.role];
  const PS = Object.assign({}, POSE[A.pose]);
  if (A.pose === 'hold' && (A.item === 'balloon' || A.item === 'flag')) { PS.armF = [160, 172]; PS.armB = [-9, -4]; }
  if (A.pose === 'hold' && A.item === 'bag') { PS.armF = [8, 3]; PS.armB = [-9, -4]; }
  const H = +(opts.height || 100), h = H / RO.heads, f = A.facing;
  const ow = Math.max(1.1, Math.min(2.3, h * .075));
  const side = !!PS.side, lean = PS.lean || 0;
  const { cy, R, T, B, shY, hipY, hipX: hx0, legW, armW } = RO;
  const hipX = side ? hx0 * .6 : hx0;
  const sw = side ? RO.sw * .9 : RO.sw;
  const LN = (x, y) => [x + lean * (hipY - y), y];         // 상체 기울이기
  // 다리
  const leg = (hip, a) => {
    const k = [hip[0] + RO.thigh * Math.sin(rad(a[0])), hip[1] + RO.thigh * Math.cos(rad(a[0]))];
    const an = [k[0] + RO.shin * Math.sin(rad(a[1])), k[1] + RO.shin * Math.cos(rad(a[1]))];
    return { hip, k, an, a2: a[1] };
  };
  const legB = leg([-hipX, hipY], PS.legB), legF = leg([hipX, hipY], PS.legF);
  const shoeRx = legW * (RO.kid ? .66 : .74), shoeRy = legW * (RO.kid ? .36 : .34);
  const shoe = (L, outward) => {
    if (!side) return { x: L.an[0] + outward * .025, y: L.an[1] + .06, rot: 0, bot: L.an[1] + .06 + shoeRy };
    const t = rad(L.a2), d = [Math.sin(t), Math.cos(t)], toe = [Math.cos(t), -Math.sin(t)];
    const x = L.an[0] + toe[0] * shoeRx * .45 + d[0] * .05, y = L.an[1] + toe[1] * shoeRx * .45 + d[1] * .05;
    const rot = Math.atan2(toe[1], toe[0]) * 180 / Math.PI;
    const ext = Math.sqrt(Math.pow(shoeRx * Math.sin(rad(rot)), 2) + Math.pow(shoeRy * Math.cos(rad(rot)), 2));
    return { x, y, rot, bot: y + ext };
  };
  const shB = shoe(legB, -1), shF = shoe(legF, 1);
  const footY = Math.max(shB.bot, shF.bot);
  const C = canvas(cx, by, h, f, footY, ow);
  const sk = A.skin, skLine = mix(sk, '#8a4a2a', .45);
  C.section('ground');
  // 그림자
  C.ellipse((legB.an[0] + legF.an[0]) / 2, footY, Math.max(.5, Math.abs(legF.an[0] - legB.an[0]) / 2 + .35), .09, '#000', { stroke: false, opacity: .08 });
  // 의자(앉기)
  if (PS.seat && opts.seat !== false) {
    const sy = hipY + legW * .5, sx0 = -.45, sx1 = .5;
    C.limb([[sx0 + .08, sy], [sx0 + .12, footY]], .09, '#b87d4b');
    C.limb([[sx1 - .08, sy], [sx1 - .12, footY]], .09, '#b87d4b');
    C.poly([[sx0, sy], [sx1, sy], [sx1, sy + .13], [sx0, sy + .13]], '#e0b088');
  }
  // 머리 위치
  const head = LN(0, cy), hxp = head[0], hyp = head[1];
  const HS = hairShapes(A, RO, A.back);
  C.section('hairback');
  if (!A.back) drawShapes(C, HS.back, hxp, hyp);
  // 팔 계산
  const shJ = (s) => { const p = LN(s * (sw - .11), shY + .13); return p; };
  const arm = (s, a) => {
    const sp = shJ(s), e = [sp[0] + RO.up * Math.sin(rad(a[0])), sp[1] + RO.up * Math.cos(rad(a[0]))];
    const w = [e[0] + RO.fore * Math.sin(rad(a[1])), e[1] + RO.fore * Math.cos(rad(a[1]))];
    return { sp, e, w, a2: a[1] };
  };
  const aB = arm(-1, PS.armB), aF = arm(1, PS.armF);
  const drawArm = (a) => {
    const pts = [a.sp, a.e, a.w];
    if (A.sleeve === 'long' || A.top === 'cardigan') {
      C.limb(pts, armW * 1.12, A.top === 'cardigan' ? A.topColor : A.topColor);
    } else {
      C.limb(pts, armW, sk);
      const t = .42, m = [a.sp[0] + (a.e[0] - a.sp[0]) * t, a.sp[1] + (a.e[1] - a.sp[1]) * t];
      C.limb([a.sp, m], armW * 1.38, A.top === 'dress' ? A.topColor : A.topColor);
    }
  };
  const drawHand = (a, open) => {
    const t = rad(a.a2), d = [Math.sin(t), Math.cos(t)];
    const hr = RO.hand * (open ? 1.15 : 1);
    const x = a.w[0] + d[0] * hr * .55, y = a.w[1] + d[1] * hr * .55;
    const rot = -a.a2;
    if (open) C.ellipse(x - d[1] * hr * .7 * -1, y + d[0] * hr * .7 * -1, hr * .35, hr * .55, sk, { rot: rot + 35 });
    C.ellipse(x, y, hr * .9, hr * 1.12, sk, { rot });
  };
  // 뒤쪽 팔(옆 자세에서 몸 뒤)
  const noArms = !!opts.noArms;
  C.section('arms');
  if (side && !noArms) { drawArm(aB); drawHand(aB); }
  C.section('legs');
  // 엉덩이(바지)
  const hw = hipX + legW / 2 + (RO.sex === 'f' && !RO.kid ? .07 : .04);
  const pantsLike = A.bottom === 'pants' || A.bottom === 'shorts';
  if (pantsLike) C.path([['M', -hw, hipY - .22], ['L', hw, hipY - .22], ['L', hw + .01, hipY + .06], ['Q', hipX * .4, hipY + .2, 0, hipY + .2], ['Q', -hipX * .4, hipY + .2, -hw - .01, hipY + .06], ['Z']], A.botColor);
  // 다리
  [legB, legF].forEach((L) => {
    const pts = [L.hip, L.k, L.an];
    const along = (t) => t <= .5 ? [L.hip[0] + (L.k[0] - L.hip[0]) * t * 2, L.hip[1] + (L.k[1] - L.hip[1]) * t * 2] : [L.k[0] + (L.an[0] - L.k[0]) * (t - .5) * 2, L.k[1] + (L.an[1] - L.k[1]) * (t - .5) * 2];
    if (A.bottom === 'pants') C.limb(pts, legW * 1.05, A.botColor);
    else {
      C.limb(pts, legW * .92, sk);
      if (A.sock && RO.kid) C.limb([along(.86), L.an], legW * .96, A.sock);
      if (A.bottom === 'shorts') C.limb([L.hip, along(.3)], legW * 1.25, A.botColor);
    }
  });
  // 신발
  [[shB, legB], [shF, legF]].forEach(([s]) => C.ellipse(s.x, s.y, shoeRx, shoeRy, A.shoes, { rot: s.rot }));
  // 치마
  const skirtTop = hipY - .28;
  if (A.bottom === 'skirt' || A.bottom === 'longskirt' || A.top === 'dress') {
    const len = A.bottom === 'longskirt' ? RO.thigh + RO.shin * .7 : (RO.kid ? .62 : RO.thigh * .85);
    const bot = hipY + len - (side ? .05 : 0), top = A.top === 'dress' ? RO.waist : skirtTop;
    const wTop = hw - .02, wBot = hw + .1 + len * .22;
    const sc = A.top === 'dress' ? A.topColor : A.botColor;
    if (PS.seat) {
      // 앉으면 치마가 넓적다리 위를 덮는다
      const kx = Math.max(legF.k[0], legB.k[0]) + legW * .55, ky = hipY - legW * .6;
      const drop = A.bottom === 'longskirt' ? RO.shin * .75 : (RO.kid ? .08 : .2);
      C.path([['M', -wTop, top], ['L', wTop, top], ['Q', kx * .6, ky - .05, kx, ky], ['L', kx + .06, hipY + legW * .5 + drop], ['Q', kx * .5, hipY + legW * .7 + drop, -hw - .06, hipY + .3], ['Z']], sc);
    } else C.path([['M', -wTop, top], ['L', wTop, top], ['L', wBot, bot - .04], ['Q', 0, bot + .06, -wBot, bot - .04], ['Z']], sc);
  }
  C.section('body');
  // 목
  const nw = RO.neck;
  C.poly([LN(-nw, cy + .3), LN(nw, cy + .3), LN(nw, shY + .08), LN(-nw, shY + .08)], sk);
  // 몸통
  const ww = RO.sex === 'f' && !RO.kid ? sw * .74 : sw * .88;
  const hem = A.top === 'dress' ? RO.waist + .06 : hipY + (pantsLike ? .08 : .04);
  const hwT = A.top === 'dress' ? ww : Math.max(hw + .02, RO.sex === 'm' ? sw * .7 : 0);
  const top = shY;
  const tp = [['M', ...LN(-nw - .05, top)], ['L', ...LN(nw + .05, top)], ['C', ...LN(sw - .14, top), ...LN(sw, top + .02), ...LN(sw + .01, top + .2)],
    ['L', ...LN(ww, RO.waist)], ['L', ...LN(hwT, hem)], ['Q', ...LN(0, hem + .04), ...LN(-hwT, hem)], ['L', ...LN(-ww, RO.waist)],
    ['L', ...LN(-sw - .01, top + .2)], ['C', ...LN(-sw, top + .02), ...LN(-sw + .14, top), ...LN(-nw - .05, top)], ['Z']];
  C.path(tp, A.topColor);
  // 옷 세부
  if (!A.back) {
    if (A.top === 'collar') {
      C.path([['M', ...LN(-nw - .03, top - .005)], ['L', ...LN(0, top + .2)], ['L', ...LN(nw + .03, top - .005)], ['Z']], sk, { stroke: false });
      const fl = mix(A.topColor, '#ffffff', .55);
      C.poly([LN(-nw - .06, top - .03), LN(-.015, top + .2), LN(-nw - .15, top + .13)], fl, { sw: ow * .8 });
      C.poly([LN(nw + .06, top - .03), LN(.015, top + .2), LN(nw + .15, top + .13)], fl, { sw: ow * .8 });
      C.line([LN(0, top + .22), LN(0, hem - .05)].map((p) => p), ow * .6, mix(A.topColor, INK, .45));
    } else if (A.top === 'cardigan') {
      C.path([['M', ...LN(-nw - .06, top - .005)], ['L', ...LN(0, top + .42)], ['L', ...LN(nw + .06, top - .005)], ['Z']], '#ffffff', { sw: ow * .8 });
      C.path([['M', ...LN(-nw - .01, top - .005)], ['Q', ...LN(0, top + .12), ...LN(nw + .01, top - .005)], ['Z']], sk, { stroke: false });
      C.line([LN(0, top + .42), LN(0, hem)], ow * .8);
      [.55, .8, 1.05].forEach((t) => { const p = LN(.06, top + t); if (p[1] < hem - .05) C.ellipse(p[0], p[1], .035, .035, mix(A.topColor, INK, .5), { stroke: false }); });
    } else {
      C.path([['M', ...LN(-nw - .03, top - .005)], ['Q', ...LN(0, top + .15), ...LN(nw + .03, top - .005)], ['Z']], sk, { stroke: false });
      C.path([['M', ...LN(-nw - .03, top)], ['Q', ...LN(0, top + .15), ...LN(nw + .03, top)]], 'none', { sw: ow * .85 });
    }
    if (A.top === 'dress') C.line([LN(-ww + .02, RO.waist), LN(ww - .02, RO.waist)], ow * .7, mix(A.topColor, INK, .35));
    if (A.bag) {
      C.limb([LN(-(sw - .2), top + .02), LN(-(sw - .22), top + .62)], .07, A.bagColor);
      C.limb([LN(sw - .2, top + .02), LN(sw - .22, top + .62)], .07, A.bagColor);
    }
  } else {
    if (A.bag) {
      const p0 = LN(-sw * .72, top + .16), p1 = LN(sw * .72, hipY - .12);
      C.path([['M', p0[0] + .1, p0[1]], ['L', p1[0] - .1, p0[1]], ['Q', p1[0], p0[1], p1[0], p0[1] + .1], ['L', p1[0], p1[1] - .08], ['Q', p1[0], p1[1], p1[0] - .1, p1[1]],
        ['L', p0[0] + .1, p1[1]], ['Q', p0[0], p1[1], p0[0], p1[1] - .08], ['L', p0[0], p0[1] + .1], ['Q', p0[0], p0[1], p0[0] + .1, p0[1]], ['Z']], A.bagColor);
      const q0 = LN(-sw * .45, (top + hipY) / 2 + .12), q1 = LN(sw * .45, hipY - .22);
      C.poly([[q0[0], q0[1]], [q1[0], q0[1]], [q1[0], q1[1]], [q0[0], q1[1]]], mix(A.bagColor, '#ffffff', .3), { sw: ow * .8 });
    }
  }
  C.section('arms');
  // 앞 팔
  const fronts = side ? [aF] : [aB, aF];
  if (!noArms) fronts.forEach(drawArm);
  // 물건
  if (A.item) {
    if (A.item === 'balloon' || A.item === 'flag') drawItem(C, A, A.item, aF.w[0], aF.w[1] - .02, 1);
    else if (A.item === 'bag') drawItem(C, A, 'bag', aF.w[0] + .02, aF.w[1] + .06, 1);
    else { const mx = (aB.w[0] + aF.w[0]) / 2, my = (aB.w[1] + aF.w[1]) / 2; drawItem(C, A, A.item, mx, my + .02, RO.kid ? 1 : 1.1); }
  }
  if (!noArms) fronts.forEach((a) => drawHand(a, PS.open && a === aF));
  C.section('head');
  // 머리
  const ear = (s) => C.ellipse(hxp + s * (R - .015), hyp + .07, .075, .105, sk);
  if (side && !A.back) ear(-1); else { ear(-1); ear(1); }
  // 얼굴 윤곽(턱이 조금 좁은 달걀꼴)
  const face = [];
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2, s = Math.sin(a);
    const x = R * Math.cos(a) * (s > 0 ? 1 - RO.chin * s * s : 1), y = s > 0 ? B * s : T * s;
    face.push([hxp + x, hyp + y]);
  }
  C.blob(face, sk);
  if (A.back) {
    drawShapes(C, HS.front, hxp, hyp);
    if (A.hat) C.blob(tr(arcPts(0, -.04, R + .07, T + .11, 186, -6, 10).concat([[R + .07, -.06], [0, -.1], [-R - .07, -.06]]), hxp, hyp), A.hatColor);
  } else {
    const dx = side ? .07 : 0, big = h >= 14;
    const ex = RO.kid ? .155 : .135, ey = RO.kid ? .06 : .05, er = RO.kid ? .048 : .04;
    [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * ex, hyp + ey, er, er * 1.25, INK, { stroke: false }));
    if (big) [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * ex + .015, hyp + ey - .02, er * .35, er * .35, '#ffffff', { stroke: false }));
    if (h >= 18) [-1, 1].forEach((s) => C.path([['M', hxp + dx + s * (ex - .07), hyp + ey - .13], ['Q', hxp + dx + s * ex, hyp + ey - .17, hxp + dx + s * (ex + .07), hyp + ey - .12]], 'none', { sw: Math.max(.8, h * .032), stroke: mix(A.hairColor, INK, .3) }));
    if (big) C.path([['M', hxp + dx + .005, hyp + .14], ['Q', hxp + dx + .04, hyp + .2, hxp + dx - .01, hyp + .215]], 'none', { sw: Math.max(.8, h * .028), stroke: skLine });
    C.path([['M', hxp + dx - .075, hyp + .285], ['Q', hxp + dx, hyp + .34, hxp + dx + .075, hyp + .285]], 'none', { sw: Math.max(.9, h * .034), stroke: '#a3463c' });
    if (RO.kid) [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * .25, hyp + .2, .07, .045, '#ff8f8f', { stroke: false, opacity: .3 }));
    if (A.role === 'grandpa' || A.role === 'grandma') [-1, 1].forEach((s) => C.path([['M', hxp + dx + s * .2, hyp + .2], ['Q', hxp + dx + s * .17, hyp + .25, hxp + dx + s * .12, hyp + .3]], 'none', { sw: Math.max(.7, h * .022), stroke: skLine }));
    drawShapes(C, HS.front.filter((s) => !s.late), hxp, hyp);
    drawShapes(C, HS.front.filter((s) => s.late), hxp, hyp);
    if (A.hat) {
      const hc = A.hatColor;
      C.blob(tr(arcPts(0, -.04, R + .07, T + .11, 186, -6, 10).concat([[R + .07, -.1], [R * .4, -.16], [-R * .4, -.16], [-R - .07, -.1]]), hxp, hyp), hc);
      C.ellipse(hxp + (side ? .2 : 0), hyp - .15, side ? R * .8 : R * .92, .075, mix(hc, INK, .25));
      C.ellipse(hxp, hyp - T - .1, .05, .04, mix(hc, INK, .25), { stroke: false });
    }
    if (A.glasses && h >= 10) {
      const gr = RO.kid ? .11 : .1;
      [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * ex, hyp + ey, gr, gr * .85, 'none', { sw: Math.max(.9, h * .03) }));
      C.line([[hxp + dx - ex + gr, hyp + ey], [hxp + dx + ex - gr, hyp + ey]], Math.max(.9, h * .03));
    }
  }
  // 부분만 그리기: part = 'full'(기본) | 'bust'(머리+몸통) | 'head'(머리만)
  const part = opts.part || 'full';
  const allow = { full: null, bust: { hairback: 1, body: 1, arms: 1, head: 1 }, head: { hairback: 1, head: 1 } }[part];
  let cur = 'ground', body = '';
  C.out.forEach((e) => { if (e.charCodeAt(0) === 1) { cur = e.slice(1); return; } if (!allow || allow[cur]) body += e; });
  let box = C.box;
  if (allow) {
    box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    Object.keys(allow).forEach((k) => { const b = C.boxes[k]; if (b) { box.x0 = Math.min(box.x0, b.x0); box.y0 = Math.min(box.y0, b.y0); box.x1 = Math.max(box.x1, b.x1); box.y1 = Math.max(box.y1, b.y1); } });
  }
  return { svg: `<g class="person" data-role="${A.role}" data-pose="${A.pose}">${body}</g>`, box, attrs: A, height: H,
    joints: { shoulderF: [C.X(aF.sp[0]), C.Y(aF.sp[1])], shoulderB: [C.X(aB.sp[0]), C.Y(aB.sp[1])], handF: [C.X(aF.w[0]), C.Y(aF.w[1])], handB: [C.X(aB.w[0]), C.Y(aB.w[1])],
      head: [C.X(hxp), C.Y(hyp)], armWidth: armW * h, outline: ow } };
}
function person(cx, by, opts) { return draw(cx, by, opts).svg; }
// 머리(얼굴)만 또는 상반신만: (cx, cy) = 얼굴 가운데, size = 얼굴 높이(px)
function head(cx, cy, opts) {
  opts = opts || {};
  const A = resolve(opts), RO = ROLE[A.role];
  const o = Object.assign({ part: 'head' }, opts, { height: (opts.size || 36) / (RO.T + RO.B) * RO.heads });
  const d0 = draw(0, 0, o);
  return draw(cx - d0.joints.head[0], cy - d0.joints.head[1], o).svg;
}
function describe(opts) {
  const A = resolve(opts);
  return { role: A.role, pose: A.pose, hair: A.hair, top: A.top, bottom: A.bottom, glasses: A.glasses, bag: A.bag, item: A.item, back: A.back };
}
function heightFor(role, childPx) { return childPx * (REL[ROLE_KO[role] || role] || 1); }

// ---------- 6. 글자 ----------
function label(t, x, y, size) {
  if (typeof FIGSTYLE !== 'undefined' && FIGSTYLE.text) return FIGSTYLE.text(String(t), x, y, { fontSize: size });
  const e = String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<text x="${fmt(x)}" y="${fmt(y)}" font-size="${size}" text-anchor="middle" dominant-baseline="central" fill="#000000" font-family="'Malgun Gothic', sans-serif">${e}</text>`;
}

// ---------- 7. 한 줄 배치(겹치지 않게) ----------
function row(list, o) {
  o = o || {};
  const n = typeof list === 'number' ? list : list.length;
  const H0 = o.height || 90, roles = o.roles;
  const items = [];
  let prev = [];
  for (let i = 0; i < n; i++) {
    const base = typeof list === 'number' ? {} : (list[i] || {});
    let it, A;
    // 이웃(앞 두 명)과 머리 모양·윗옷 색·역할이 겹치지 않게 seed 를 골라 다양하게
    for (let t = 0; t < 12; t++) {
      it = Object.assign({ seed: 'r' + (o.seed == null ? 1 : o.seed) + '-' + i + '-' + t }, o.pose ? { pose: o.pose } : {}, o.facing != null ? { facing: o.facing } : {},
        roles ? { role: roles[i % roles.length] } : {}, o.item ? { item: o.item } : {}, o.labels && o.labels[i] != null ? { name: o.labels[i] } : {}, base);
      A = resolve(it);
      if (base.seed != null) break;
      if (!prev.some((p) => p.hair === A.hair || p.topColor === A.topColor) && !(prev[0] && prev[0].role === A.role && t < 4 && !roles)) break;
    }
    items.push(it); prev = [A].concat(prev).slice(0, 2);
  }
  const relH = (it) => it.height || H0 * (o.sameHeight ? 1 : (REL[ROLE_KO[it.role] || it.role] || 1));
  const measure = (k) => items.map((it) => { const d = draw(0, 0, Object.assign({}, it, { height: relH(it) * k })); return d.box; });
  let k = 1, B = measure(1);
  const wsum = (bx) => bx.reduce((s, b) => s + (b.x1 - b.x0), 0);
  const avail = o.x1 != null && o.x0 != null ? o.x1 - o.x0 : Infinity;
  const fsL = o.labelSize || Math.max(12, Math.min(18, H0 * .2));
  // 이름표가 서로 닿지 않을 만큼 사이를 둔다(한글 한 자 ≈ 글자 크기)
  const labelGap = (bx) => {
    if (!o.labels) return 0;
    let g = 0;
    for (let i = 0; i + 1 < n; i++) {
      const need = (String(o.labels[i] || '').length + String(o.labels[i + 1] || '').length) * fsL * .5 + fsL * .4;
      g = Math.max(g, need - ((bx[i].x1 - bx[i].x0) + (bx[i + 1].x1 - bx[i + 1].x0)) / 2);
    }
    return g;
  };
  let gap0 = Math.max(o.gap != null ? o.gap : H0 * .06, labelGap(B));
  let total = wsum(B) + gap0 * (n - 1);
  for (let it = 0; it < 3 && total > avail; it++) {
    k *= (avail - gap0 * (n - 1)) / wsum(B); B = measure(k);
    gap0 = Math.max(o.gap != null ? o.gap : H0 * .06, labelGap(B)); total = wsum(B) + gap0 * (n - 1);
  }
  let gap = gap0;
  if (isFinite(avail) && total < avail && n > 1 && o.spread !== false) {
    const extra = Math.min((avail - total) / (n - 1), (o.maxGap != null ? o.maxGap : H0 * .45) - gap0);
    if (extra > 0) { gap += extra; total += extra * (n - 1); }
  }
  let x = isFinite(avail) ? o.x0 + (o.align === 'left' ? 0 : (avail - total) / 2) : (o.x0 || 0);
  const by = o.by || 0, xs = [], boxes = [];
  let out = '';
  items.forEach((it, i) => {
    const cxp = x - B[i].x0;
    const d = draw(cxp, by, Object.assign({}, it, { height: relH(it) * k }));
    out += d.svg; xs.push(cxp); boxes.push(d.box);
    x += (B[i].x1 - B[i].x0) + gap;
  });
  if (o.labels) {
    const fs = fsL;
    const top = Math.min.apply(null, boxes.map((b) => b.y0));
    o.labels.forEach((t, i) => { if (t != null && t !== '' && i < n) out += label(t, xs[i], o.labelPos === 'above' ? top - fs * .75 : by + fs * .95, fs); });
  }
  return { svg: out, xs, height: H0 * k, scale: k, boxes, width: total, gap };
}

// ---------- 8. 독립 svg ----------
function wrap(inner, box, pad) {
  const x0 = box.x0 - pad, y0 = box.y0 - pad, w = box.x1 - box.x0 + 2 * pad, hh = box.y1 - box.y0 + 2 * pad;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fmt(x0)} ${fmt(y0)} ${fmt(w)} ${fmt(hh)}" width="${fmt(w)}" height="${fmt(hh)}"><rect x="${fmt(x0)}" y="${fmt(y0)}" width="${fmt(w)}" height="${fmt(hh)}" fill="#ffffff"/>${inner}</svg>`;
}
function svg(opts, o) {
  o = o || {};
  const d = draw(0, 0, Object.assign({}, opts, { height: o.height || opts.height || 160 }));
  return wrap(d.svg, d.box, o.pad != null ? o.pad : 8);
}
function queueScene(o) {
  o = o || {};
  const H = o.height || 100, n = o.count || 5;
  const r = row(n, Object.assign({}, o, { by: 0, x0: 0 }));
  const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  r.boxes.forEach((b) => { box.x0 = Math.min(box.x0, b.x0); box.y0 = Math.min(box.y0, b.y0); box.x1 = Math.max(box.x1, b.x1); box.y1 = Math.max(box.y1, b.y1); });
  if (o.labels) box.y1 = Math.max(box.y1, H * .45);
  let bg = '';
  if (o.ground) bg = `<rect x="${fmt(box.x0 - 14)}" y="${fmt(-H * .08)}" width="${fmt(box.x1 - box.x0 + 28)}" height="${fmt(H * .2)}" rx="8" fill="#a6e3a1"/>`;
  return wrap(bg + r.svg, box, 12);
}

// ---------- 9. 손·팔 조각 (식탁 장면 등) ----------
function hand(x, y, o) {
  o = o || {};
  // size = 손바닥 폭(px). (x,y) = 손목. angle 0 이면 손가락이 위로.
  const sz = o.size || 14, sk = o.skin || SKINS[1], ow = o.sw || Math.max(1.1, Math.min(2.2, sz * .07)), a = o.angle || 0;
  const tf = (px, py) => { const c = Math.cos(rad(a)), s = Math.sin(rad(a)); return [x + px * c - py * s, y + px * s + py * c]; };
  const P = (px, py) => { const p = tf(px, py); return fmt(p[0]) + ',' + fmt(p[1]); };
  const finger = (p0, p1, w) => `<polyline points="${P(...p0)} ${P(...p1)}" fill="none" stroke="${INK}" stroke-width="${fmt(w + 2 * ow)}" stroke-linecap="round"/><polyline points="${P(...p0)} ${P(...p1)}" fill="none" stroke="${sk}" stroke-width="${fmt(w)}" stroke-linecap="round"/>`;
  const palm = (w, hgt) => `<path d="M${P(-w / 2, -hgt * .55)} Q${P(-w / 2, -hgt * .78)} ${P(-w * .2, -hgt * .78)} L${P(w * .25, -hgt * .78)} Q${P(w / 2, -hgt * .78)} ${P(w / 2, -hgt * .5)} L${P(w * .42, hgt * .05)} Q${P(w * .35, hgt * .25)} ${P(0, hgt * .25)} Q${P(-w * .38, hgt * .25)} ${P(-w * .45, hgt * .02)} Z" fill="${sk}" stroke="${INK}" stroke-width="${fmt(ow)}" stroke-linejoin="round"/>`;
  const fw = sz * .2, W = sz, Hh = sz * .95;
  let s = '';
  if (o.fingers != null) {
    // 손바닥이 보이게 세운 손, fingers = 편 손가락 수(0~5). 검지·중지·약지·새끼·엄지 순으로 편다.
    const up = Math.max(0, Math.min(5, Math.round(o.fingers)));
    const open = new Set([1, 2, 3, 4, 0].slice(0, up));
    const fx = [0, -W * .3, -W * .1, W * .1, W * .3], fl = [0, .95, 1.05, .95, .78];
    for (let i = 1; i < 5; i++) {
      const base = [fx[i], -Hh * .6];
      s += finger(base, open.has(i) ? [fx[i] * 1.08, -Hh * .6 - sz * fl[i] * .72] : [fx[i], -Hh * .72], fw);
    }
    s += palm(W, Hh);
    if (open.has(0)) s += finger([-W * .38, -Hh * .05], [-W * .78, -Hh * .45], fw * 1.05);
    else s += finger([-W * .36, -Hh * .02], [W * .05, -Hh * .3], fw * 1.05);   // 접은 엄지는 손바닥을 가로지른다
    return s;
  }
  // 손등이 보이는 손(물건을 잡거나 뻗은 손)
  for (let i = 1; i < 5; i++) s += finger([(-W * .3 + (i - 1) * W * .2), -Hh * .55], [(-W * .3 + (i - 1) * W * .2) * 1.05, -Hh * .55 - sz * .32], fw);
  s += palm(W, Hh * .9);
  s += finger([-W * .38, -Hh * .1], [-W * .62, -Hh * .45], fw * 1.05);
  return s;
}
function reachArm(p0, p1, o) {
  o = o || {};
  const w = o.width || 16, ow = o.sw || 2, sl = color(o.sleeve, '#4d94f0'), sk = o.skin || SKINS[1];
  const pp = (a, b) => `${fmt(a[0])},${fmt(a[1])} ${fmt(b[0])},${fmt(b[1])}`;
  const m = [p0[0] + (p1[0] - p0[0]) * (o.sleeveRatio || .78), p0[1] + (p1[1] - p0[1]) * (o.sleeveRatio || .78)];
  let s = `<polyline points="${pp(p0, p1)}" fill="none" stroke="${INK}" stroke-width="${fmt(w * .8 + 2 * ow)}" stroke-linecap="round"/><polyline points="${pp(p0, p1)}" fill="none" stroke="${sk}" stroke-width="${fmt(w * .8)}" stroke-linecap="round"/>`;
  s += `<polyline points="${pp(p0, m)}" fill="none" stroke="${INK}" stroke-width="${fmt(w + 2 * ow)}" stroke-linecap="round"/><polyline points="${pp(p0, m)}" fill="none" stroke="${sl}" stroke-width="${fmt(w)}" stroke-linecap="round"/>`;
  const ang = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) * 180 / Math.PI;
  s += hand(p1[0], p1[1], { size: w * 1.1, skin: sk, sw: ow, angle: ang + 90 });
  return s;
}

return { VERSION: '1128', INK, SKINS, HAIRS, POSES, ITEMS, ROLES: Object.keys(ROLE), REL, draw, person, head, describe, row, svg, queueScene, hand, reachArm, heightFor, label, resolve };
})();
if (typeof module === 'object' && module && /people\.js$/.test(module.filename || '')) module.exports = PEOPLE;
FIGSTYLE.declutterOn = true;
// ===== FIGSTYLE_END =====

const DEFAULT_STROKE = '#000000';
const DEFAULT_STROKE_WIDTH = 2;
const MARK_STROKE_WIDTH = 1.4;
const HIDDEN_STROKE_WIDTH = 1.5;
const SHADE_GRAY = '#D4D4D8';
const WATER_GRAY = '#CBD5E1';
const SERIF_FONT = "'Times New Roman', Georgia, 'Noto Serif KR', serif";

const COLOR_PALETTE = {
  outline: '#1e3a8a',
  unknown: '#dc2626',
  given: '#2563eb',
  pointText: '#000000',
  shade: '#bfdbfe',
  shadeDeep: '#93c5fd',
  groups: ['#16a34a', '#ea580c', '#7c3aed']
};

function createTheme(spec) {
  const mode = spec && spec.theme === 'color' ? 'color' : 'bw';
  const isColor = mode === 'color';
  const groupMap = {};
  let groupIndex = 0;

  return {
    mode,
    isColor,
    outline: isColor ? COLOR_PALETTE.outline : DEFAULT_STROKE,
    unknown: isColor ? COLOR_PALETTE.unknown : DEFAULT_STROKE,
    given: isColor ? COLOR_PALETTE.given : DEFAULT_STROKE,
    pointText: isColor ? COLOR_PALETTE.pointText : DEFAULT_STROKE,
    rightAngle: isColor ? COLOR_PALETTE.outline : DEFAULT_STROKE,
    shade: isColor ? COLOR_PALETTE.shade : SHADE_GRAY,
    shadeWater: isColor ? COLOR_PALETTE.shadeDeep : WATER_GRAY,
    getGroupColor(key) {
      if (!isColor) return DEFAULT_STROKE;
      if (!groupMap[key]) {
        groupMap[key] = COLOR_PALETTE.groups[groupIndex % COLOR_PALETTE.groups.length];
        groupIndex += 1;
      }
      return groupMap[key];
    },
    resolveFill(shade, fill) {
      if (shade === 'water') {
        return isColor ? COLOR_PALETTE.shadeDeep : WATER_GRAY;
      }
      if (shade === 'gray' || shade === true) {
        return isColor ? COLOR_PALETTE.shade : SHADE_GRAY;
      }
      if (isColor && (fill === SHADE_GRAY || fill === 'gray' || fill === 'lightgray')) {
        return COLOR_PALETTE.shade;
      }
      return fill || 'none';
    },
    classifyLabel(label) {
      if (!isColor) return DEFAULT_STROKE;
      const s = String(label == null ? '' : label).trim();
      if (!s) return DEFAULT_STROKE;
      const stripped = s
        .replace(/(?:^|[\d\s.])(cm³|cm²|mm³|mm²|m³|m²|cm|mm|m)(?![A-Za-z])/g, '')
        .replace(/π/g, '');
      return /[A-Za-z]/.test(stripped) ? COLOR_PALETTE.unknown : COLOR_PALETTE.given;
    }
  };
}

function rad(deg) {
  return (deg * Math.PI) / 180;
}

function fmt(n) {
  return Number(Number(n).toFixed(2));
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function vecSub(a, b) {
  return { x: a.x - b.x, y: a.y - b.y };
}

function vecAdd(a, b) {
  return { x: a.x + b.x, y: a.y + b.y };
}

function vecScale(v, s) {
  return { x: v.x * s, y: v.y * s };
}

function vecLen(v) {
  return Math.hypot(v.x, v.y);
}

function vecUnit(v) {
  const l = vecLen(v) || 1;
  return { x: v.x / l, y: v.y / l };
}

function createBounds() {
  return { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
}

function expandBounds(b, x, y, pad) {
  const p = pad || 0;
  if (!isFinite(x) || !isFinite(y)) return;
  if (x - p < b.minX) b.minX = x - p;
  if (y - p < b.minY) b.minY = y - p;
  if (x + p > b.maxX) b.maxX = x + p;
  if (y + p > b.maxY) b.maxY = y + p;
}

function wrapSvg(elements, bounds, options) {
  const opts = options || {};
  const pad = opts.padding != null ? opts.padding : 24;
  const minX = isFinite(bounds.minX) ? bounds.minX - pad : 0;
  const minY = isFinite(bounds.minY) ? bounds.minY - pad : 0;
  const maxX = isFinite(bounds.maxX) ? bounds.maxX + pad : 260;
  const maxY = isFinite(bounds.maxY) ? bounds.maxY + pad : 220;
  const vbW = Math.max(80, fmt(maxX - minX));
  const vbH = Math.max(80, fmt(maxY - minY));
  // 입력 데이터의 width/height(도형 치수)를 그림 크기로 오해하지 않도록 항상 viewBox 크기를 쓴다
  const width = vbW;
  const height = vbH;
  const bg = opts.background
    ? `<rect x="${fmt(minX)}" y="${fmt(minY)}" width="${vbW}" height="${vbH}" fill="${opts.background}" />`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fmt(minX)} ${fmt(minY)} ${vbW} ${vbH}" width="${width}" height="${height}">
  ${bg}
  ${elements.filter(Boolean).join('\n  ')}
</svg>`;
}

/**
 * 수학 표기 텍스트 렌더링: 변수·점 이름은 이탤릭 serif, 숫자·단위(cm, cm², cm³, π, °)는 정체 serif
 */
function renderMathText(text, x, y, options) {
  const opts = options || {};
  const fontSize = opts.fontSize || 15;
  const anchor = opts.anchor || 'middle';
  const baseline = opts.baseline || 'central';
  const forceItalic = Boolean(opts.italic);
  const fill = opts.fill || DEFAULT_STROKE;
  const raw = String(text).replace(/ /g, String.fromCharCode(160)); // 띄어쓰기가 사라지지 않게

  let inner = '';
  if (forceItalic) {
    inner = `<tspan font-style="italic">${escapeXml(raw)}</tspan>`;
  } else {
    const tokenRegex = /(cm³|cm²|mm³|mm²|m³|m²|cm|mm|m|[A-Za-z]+|[^A-Za-z]+)/g;
    const tokens = raw.match(tokenRegex) || [raw];
    inner = tokens
      .map((tok) => {
        if (/^(cm³|cm²|mm³|mm²|m³|m²|cm|mm|m)$/.test(tok)) {
          return `<tspan font-style="normal">${escapeXml(tok)}</tspan>`;
        }
        if (/^[A-Za-z]+$/.test(tok)) {
          return `<tspan font-style="italic">${escapeXml(tok)}</tspan>`;
        }
        return `<tspan font-style="normal">${escapeXml(tok)}</tspan>`;
      })
      .join('');
  }
  // 이탤릭이 필요 없는 글자(예: 3 cm)는 tspan 없이 한 덩어리로 써서 어떤 변환기에서도 겹치지 않게 한다
  if (inner.indexOf('font-style="italic"') < 0) inner = escapeXml(raw);

  // 이탤릭과 보통 글자가 섞이면(x cm) 가운데 정렬 대신 시작 위치를 직접 계산한다 (일부 변환기에서 겹치는 것 방지)
  let tx = x, ta = anchor;
  if (anchor === 'middle' && inner.indexOf('<tspan') >= 0 && /[^A-Za-z]/.test(raw)) {
    const W = { ' ': 0.25, c: 0.44, m: 0.78, i: 0.28, l: 0.28, r: 0.35, t: 0.28 };
    let w = 0;
    for (const ch of raw) w += ch.charCodeAt(0) === 160 ? 0.25 : W[ch] != null ? W[ch] : /[A-Z]/.test(ch) ? 0.66 : 0.5;
    tx = x - (w * fontSize) / 2; ta = 'start';
  }
  const common = `x="${fmt(tx)}" y="${fmt(y)}" font-family="${SERIF_FONT}" font-size="${fontSize}" text-anchor="${ta}" dominant-baseline="${baseline}"`;
  // 선 위에 놓인 글자가 잘 보이도록 흰 테두리 글자를 먼저 깔고 그 위에 진짜 글자를 쓴다
  return `<text ${common} fill="#FFFFFF" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round">${inner}</text><text ${common} fill="${fill}">${inner}</text>`;
}

function renderLine(p1, p2, color, sw, dashed) {
  const dash = dashed ? ' stroke-dasharray="4,4"' : '';
  return `<line x1="${fmt(p1.x)}" y1="${fmt(p1.y)}" x2="${fmt(p2.x)}" y2="${fmt(p2.y)}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${dash} />`;
}

function renderPolygonShape(pts, fill, stroke, sw, dashed) {
  const str = pts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ');
  const dash = dashed ? ' stroke-dasharray="4,4"' : '';
  return `<polygon points="${str}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${dash} />`;
}

function renderTicks(p1, p2, count, color) {
  const n = count || 1;
  const half = 5;
  const strokeCol = color || DEFAULT_STROKE;
  const dir = vecUnit(vecSub(p2, p1));
  const perp = { x: -dir.y, y: dir.x };
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const spacing = 4.5;
  const out = [];
  for (let i = 0; i < n; i++) {
    const offset = (i - (n - 1) / 2) * spacing;
    const c = vecAdd(mid, vecScale(dir, offset));
    const a = vecAdd(c, vecScale(perp, half));
    const b = vecAdd(c, vecScale(perp, -half));
    out.push(renderLine(a, b, strokeCol, MARK_STROKE_WIDTH, false));
  }
  return out.join('\n  ');
}

function renderParallelMarks(p1, p2, count, reverse, color) {
  const n = count || 1;
  const strokeCol = color || DEFAULT_STROKE;
  let dir = vecUnit(vecSub(p2, p1));
  if (reverse) dir = vecScale(dir, -1);
  const perp = { x: -dir.y, y: dir.x };
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const spacing = 6;
  const size = 6;
  const out = [];
  for (let i = 0; i < n; i++) {
    const offset = (i - (n - 1) / 2) * spacing;
    const tip = vecAdd(mid, vecScale(dir, offset + size * 0.4));
    const left = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, size * 0.75));
    const right = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, -size * 0.75));
    out.push(
      `<polyline points="${fmt(left.x)},${fmt(left.y)} ${fmt(tip.x)},${fmt(tip.y)} ${fmt(right.x)},${fmt(right.y)}" fill="none" stroke="${strokeCol}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linecap="round" stroke-linejoin="round" />`
    );
  }
  return out.join('\n  ');
}

/**
 * 직각 표시 (3D 투영에서도 u1, u2 방향 평행사변형으로 자연스럽게 렌더링)
 */
function renderRightAngle(vertex, p1, p2, size, color) {
  const s = size || 9;
  const u1 = vecUnit(vecSub(p1, vertex));
  const u2 = vecUnit(vecSub(p2, vertex));
  const c1 = vecAdd(vertex, vecScale(u1, s));
  const c2 = vecAdd(c1, vecScale(u2, s));
  const c3 = vecAdd(vertex, vecScale(u2, s));
  return `<polyline points="${fmt(c1.x)},${fmt(c1.y)} ${fmt(c2.x)},${fmt(c2.y)} ${fmt(c3.x)},${fmt(c3.y)}" fill="none" stroke="${color}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linejoin="miter" />`;
}

/**
 * 각 호 + 라벨 / 같은 각 표시
 */
function renderAngleArc(vertex, pFrom, pTo, spec, bounds, th) {
  const u1 = vecUnit(vecSub(pFrom, vertex));
  const u2 = vecUnit(vecSub(pTo, vertex));
  let a1 = Math.atan2(u1.y, u1.x);
  let a2 = Math.atan2(u2.y, u2.x);
  const twoPi = Math.PI * 2;
  let diff = (((a2 - a1) % twoPi) + twoPi) % twoPi;
  if (diff > Math.PI) {
    const tmp = a1;
    a1 = a2;
    a2 = tmp;
    diff = (((a2 - a1) % twoPi) + twoPi) % twoPi;
  }
  const r = spec.radius || 18;
  const sx = vertex.x + r * Math.cos(a1);
  const sy = vertex.y + r * Math.sin(a1);
  const ex = vertex.x + r * Math.cos(a1 + diff);
  const ey = vertex.y + r * Math.sin(a1 + diff);
  const large = diff > Math.PI ? 1 : 0;

  const labelCol = spec.label ? th.classifyLabel(spec.label) : null;
  const markCol = spec.mark ? th.getGroupColor(`angle-${spec.mark}`) : null;
  const arcCol = markCol || labelCol || th.outline;
  const out = [
    `<path d="M ${fmt(sx)} ${fmt(sy)} A ${fmt(r)} ${fmt(r)} 0 ${large} 1 ${fmt(ex)} ${fmt(ey)}" fill="none" stroke="${arcCol}" stroke-width="${MARK_STROKE_WIDTH}" />`
  ];

  if (spec.label) {
    const mid = a1 + diff / 2;
    const ld = spec.labelDistance || r + 14;
    const lx = vertex.x + ld * Math.cos(mid) + (spec.dx || 0);
    const ly = vertex.y + ld * Math.sin(mid) + (spec.dy || 0);
    expandBounds(bounds, lx, ly, 16);
    out.push(renderMathText(spec.label, lx, ly, { fontSize: spec.fontSize || 14, fill: labelCol }));
  }
  return out.join('\n  ');
}

/**
 * 곡선 점선 치수 표시 (중1 수학 교과서 스타일)
 */
function renderCurvedDim(p1, p2, label, curveOffset, labelOffset, bounds, th, opts) {
  const o = opts || {};
  const d = vecUnit(vecSub(p2, p1));
  const perp = { x: -d.y, y: d.x };
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const cOff = curveOffset != null ? curveOffset : 16;
  const ctrl = vecAdd(mid, vecScale(perp, cOff));
  const apex = vecAdd(mid, vecScale(perp, cOff * 0.5));
  const lOff = labelOffset != null ? labelOffset : (cOff >= 0 ? 12 : -12);
  const lPos = {
    x: apex.x + perp.x * lOff + (o.dx || 0),
    y: apex.y + perp.y * lOff + (o.dy || 0)
  };
  const col = o.color || th.classifyLabel(label);
  expandBounds(bounds, ctrl.x, ctrl.y, 12);
  expandBounds(bounds, lPos.x, lPos.y, 18);
  const path = `<path d="M ${fmt(p1.x)} ${fmt(p1.y)} Q ${fmt(ctrl.x)} ${fmt(ctrl.y)} ${fmt(p2.x)} ${fmt(p2.y)}" fill="none" stroke="${col}" stroke-width="1.2" stroke-dasharray="3,3" />`;
  return path + '\n  ' + renderMathText(label, lPos.x, lPos.y, { fontSize: o.fontSize || 14, fill: col });
}

/**
 * 회전축 l 및 상단 회전 화살표 렌더링
 */
function renderRotationAxis(x, yTop, yBot, label, bounds, th) {
  expandBounds(bounds, x, yTop - 16, 12);
  expandBounds(bounds, x, yBot + 8, 8);
  const axisLine = renderLine({ x, y: yTop }, { x, y: yBot }, th.outline, DEFAULT_STROKE_WIDTH, false);
  const ay = yTop + 14;
  const loopPath = `<path d="M ${fmt(x - 10)} ${fmt(ay - 2)} C ${fmt(x - 14)} ${fmt(ay + 5)}, ${fmt(x + 14)} ${fmt(ay + 5)}, ${fmt(x + 10)} ${fmt(ay - 2)}" fill="none" stroke="${th.unknown}" stroke-width="1.4" />`;
  const arrowHead = `<polyline points="${fmt(x + 6)},${fmt(ay - 4)} ${fmt(x + 10)},${fmt(ay - 2)} ${fmt(x + 9)},${fmt(ay + 2)}" fill="none" stroke="${th.unknown}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />`;
  const axisTxt = renderMathText(label || 'l', x + 10, yTop - 6, { fontSize: 16, italic: true, fill: th.pointText });
  return [axisLine, loopPath, arrowHead, axisTxt].join('\n  ');
}

/**
 * 3D 원근 투영 타원 경로 헬퍼
 */
function renderEllipseArc(cx, cy, rx, ry, isTopHalf, color, sw, dashed) {
  const sweep = isTopHalf ? 1 : 0;
  const dash = dashed ? ' stroke-dasharray="4,4"' : '';
  return `<path d="M ${fmt(cx - rx)} ${fmt(cy)} A ${fmt(rx)} ${fmt(ry)} 0 0 ${sweep} ${fmt(cx + rx)} ${fmt(cy)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${dash} />`;
}

/**
 * 1. 다면체 도구 (기둥, 뿔, 뿔대, 정육면체, 직육면체)
 */
function drawPolyhedron(data) {
  const _rawSpec = data || {};
  const spec = Object.assign({}, _rawSpec);
  {
    const _d = spec.dimensions || {};
    const _w = _ptNumVal(_d.width || spec.baseLabel);
    const _dp = _ptNumVal(_d.depth);
    const _h = _ptNumVal(_d.height || spec.heightLabel);
    const _tb = _ptNumVal(spec.topBaseLabel);
    if (spec.kind === 'cube' || spec.kind === 'cuboid') {
      if (spec.width == null && _w) spec.width = Math.round((spec.kind === 'cube' ? 88 : 104) * _ptScale(_w, 6, 0.74, 1.30));
      if (spec.height == null && _h) spec.height = Math.round((spec.kind === 'cube' ? 88 : 74) * _ptScale(_h, 6, 0.72, 1.32));
      if (spec.depthX == null && _dp) {
        const s = _ptScale(_dp, 5, 0.72, 1.30);
        spec.depthX = Math.round(34 * s);
        spec.depthY = Math.round(-24 * s);
      }
    } else {
      if (spec.height == null && _h) spec.height = Math.round(92 * _ptScale(_h, 7, 0.74, 1.30));
      if (spec.radius == null && _w) spec.radius = Math.round(52 * _ptScale(_w, 6, 0.76, 1.26));
      if (spec.topRadius == null && _tb && _w) spec.topRadius = Math.round((spec.radius || 52) * Math.max(0.35, Math.min(0.82, _tb / _w)));
    }
  }
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];

  const kind = spec.kind || 'prism'; // 'prism' | 'pyramid' | 'frustum' | 'cube' | 'cuboid'
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);
  const pointMap = {};

  if (kind === 'cube' || kind === 'cuboid') {
    const w = spec.width || (kind === 'cube' ? 88 : 104);
    const h = spec.height || (kind === 'cube' ? 88 : 74);
    const dx = spec.depthX != null ? spec.depthX : 34;
    const dy = spec.depthY != null ? spec.depthY : -24;

    const x0 = cx - w / 2 - dx / 2;
    const y0 = cy - h / 2 - dy / 2;
    const FBL = { x: x0, y: y0 + h };
    const FBR = { x: x0 + w, y: y0 + h };
    const FTR = { x: x0 + w, y: y0 };
    const FTL = { x: x0, y: y0 };
    const BBL = { x: FBL.x + dx, y: FBL.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };

    Object.assign(pointMap, { A: BTL, B: FTL, C: FTR, D: BTR, E: BBL, F: FBL, G: FBR, H: BBR });
    [FBL, FBR, FTR, FTL, BBL, BBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 8));

    if (shadeFill !== 'none') {
      els.push(
        renderPolygonShape([FTL, FTR, FBR, FBL], shadeFill, 'none', 0, false),
        renderPolygonShape([FTL, BTL, BTR, FTR], shadeFill, 'none', 0, false),
        renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, 'none', 0, false)
      );
    }

    // 뒷면 점선
    els.push(
      renderLine(BTL, BBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, FBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, BBR, th.outline, HIDDEN_STROKE_WIDTH, true)
    );
    // 앞면/윗면/옆면 실선
    els.push(
      renderPolygonShape([FTL, FTR, FBR, FBL], 'none', th.outline, sw, false),
      renderLine(FTL, BTL, th.outline, sw, false),
      renderLine(FTR, BTR, th.outline, sw, false),
      renderLine(FBR, BBR, th.outline, sw, false),
      renderLine(BTL, BTR, th.outline, sw, false),
      renderLine(BTR, BBR, th.outline, sw, false)
    );
  } else {
    const sides = spec.sides || 4;
    const rx = spec.radiusX || 68;
    const ry = spec.radiusY || 22;
    const h = spec.height || 92;
    const startDeg = spec.startAngle != null ? spec.startAngle : sides === 4 ? 135 : sides === 3 ? 115 : 180 / sides + 90;

    function ringPts(centerX, centerY, rX, rY) {
      if (Array.isArray(spec.baseOffsets) && spec.baseOffsets.length >= 3) {
        return spec.baseOffsets.map((o) => ({ x: centerX + o.x, y: centerY + o.y }));
      }
      const arr = [];
      for (let i = 0; i < sides; i++) {
        const a = rad(startDeg + (360 * i) / sides);
        arr.push({ x: centerX + rX * Math.cos(a), y: centerY + rY * Math.sin(a) });
      }
      return arr;
    }

    const effectiveSides = Array.isArray(spec.baseOffsets) && spec.baseOffsets.length >= 3 ? spec.baseOffsets.length : sides;
    const botY = cy + h / 2;
    const topY = cy - h / 2;
    const bot = ringPts(cx, botY, rx, ry);

    // 가장 앞쪽(y 최대) 절반과 뒤쪽 구분
    const isFrontEdge = (p1, p2, allPts) => {
      const minY = Math.min(...allPts.map((p) => p.y));
      const midY = (p1.y + p2.y) / 2;
      const cY = allPts.reduce((s, p) => s + p.y, 0) / allPts.length;
      return midY >= cY - (cY - minY) * 0.25;
    };

    if (kind === 'pyramid') {
      const apex = { x: cx + (spec.apexDx || 0), y: topY };
      pointMap.O = apex;
      bot.forEach((p, idx) => {
        pointMap[`B${idx + 1}`] = p;
        expandBounds(bounds, p.x, p.y, 8);
      });
      expandBounds(bounds, apex.x, apex.y, 8);

      // 왼쪽~오른쪽 외곽선 인덱스 찾기
      let minIdx = 0;
      let maxIdx = 0;
      bot.forEach((p, i) => {
        if (p.x < bot[minIdx].x) minIdx = i;
        if (p.x > bot[maxIdx].x) maxIdx = i;
      });

      if (shadeFill !== 'none') {
        for (let i = 0; i < effectiveSides; i++) {
          const j = (i + 1) % effectiveSides;
          if (isFrontEdge(bot[i], bot[j], bot)) {
            els.push(renderPolygonShape([apex, bot[i], bot[j]], shadeFill, 'none', 0, false));
          }
        }
      }

      // 밑면 모서리 (앞/뒤)
      for (let i = 0; i < effectiveSides; i++) {
        const j = (i + 1) % effectiveSides;
        const front = isFrontEdge(bot[i], bot[j], bot);
        els.push(renderLine(bot[i], bot[j], th.outline, front ? sw : HIDDEN_STROKE_WIDTH, !front));
      }
      // 옆모서리
      const cY = bot.reduce((s, p) => s + p.y, 0) / effectiveSides;
      for (let i = 0; i < effectiveSides; i++) {
        const visible = i === minIdx || i === maxIdx || bot[i].y >= cY;
        els.push(renderLine(apex, bot[i], th.outline, visible ? sw : HIDDEN_STROKE_WIDTH, !visible));
      }

      if (spec.showHeight) {
        const foot = { x: cx, y: botY };
        pointMap.H = foot;
        els.push(
          renderLine(apex, foot, th.outline, HIDDEN_STROKE_WIDTH, false),
          renderRightAngle(foot, apex, bot[maxIdx], 9, th.rightAngle)
        );
        if (spec.heightLabel) {
          els.push(renderCurvedDim(apex, foot, spec.heightLabel, -16, -14, bounds, th));
        }
      }
      if (spec.slantHeightLabel) {
        const iA = 0;
        const iB = 1 % effectiveSides;
        const foot = { x: (bot[iA].x + bot[iB].x) / 2, y: (bot[iA].y + bot[iB].y) / 2 };
        els.push(
          renderLine(apex, foot, th.outline, HIDDEN_STROKE_WIDTH, false),
          renderRightAngle(foot, apex, bot[iB], 8, th.rightAngle),
          renderCurvedDim(apex, foot, spec.slantHeightLabel, 14, 14, bounds, th)
        );
      }
    } else {
      // prism 또는 frustum
      const topScale = kind === 'frustum' ? (spec.topScale || 0.62) : 1;
      const top = ringPts(cx, topY, rx * topScale, ry * topScale);
      bot.forEach((p, i) => {
        pointMap[`B${i + 1}`] = p;
        pointMap[`T${i + 1}`] = top[i];
        expandBounds(bounds, p.x, p.y, 8);
        expandBounds(bounds, top[i].x, top[i].y, 8);
      });

      let minIdx = 0;
      let maxIdx = 0;
      bot.forEach((p, i) => {
        if (p.x < bot[minIdx].x) minIdx = i;
        if (p.x > bot[maxIdx].x) maxIdx = i;
      });

      if (shadeFill !== 'none') {
        els.push(renderPolygonShape(top, shadeFill, 'none', 0, false));
        for (let i = 0; i < effectiveSides; i++) {
          const j = (i + 1) % effectiveSides;
          if (isFrontEdge(bot[i], bot[j], bot)) {
            els.push(renderPolygonShape([top[i], top[j], bot[j], bot[i]], shadeFill, 'none', 0, false));
          }
        }
      }

      // 밑면(아래)
      for (let i = 0; i < effectiveSides; i++) {
        const j = (i + 1) % effectiveSides;
        const front = isFrontEdge(bot[i], bot[j], bot);
        els.push(renderLine(bot[i], bot[j], th.outline, front ? sw : HIDDEN_STROKE_WIDTH, !front));
      }
      // 옆모서리
      const cY = bot.reduce((s, p) => s + p.y, 0) / effectiveSides;
      for (let i = 0; i < effectiveSides; i++) {
        const visible = i === minIdx || i === maxIdx || bot[i].y >= cY;
        els.push(renderLine(top[i], bot[i], th.outline, visible ? sw : HIDDEN_STROKE_WIDTH, !visible));
      }
      // 윗면(모두 실선)
      els.push(renderPolygonShape(top, 'none', th.outline, sw, false));
    }
  }

  // 추가 직각 표시
  const rAngles = spec.rightAngles || [];
  for (let i = 0; i < rAngles.length; i++) {
    const ra = rAngles[i];
    const v = pointMap[ra.vertex] || ra.vertex;
    const p1 = pointMap[ra.from] || ra.from;
    const p2 = pointMap[ra.to] || ra.to;
    if (v && p1 && p2) {
      els.push(renderRightAngle(v, p1, p2, ra.size || 9, th.rightAngle));
    }
  }

  // 치수 표시
  const dims = spec.dimensions || [];
  for (let i = 0; i < dims.length; i++) {
    const dm = dims[i];
    const p1 = typeof dm.from === 'string' ? pointMap[dm.from] : dm.from;
    const p2 = typeof dm.to === 'string' ? pointMap[dm.to] : dm.to;
    if (p1 && p2) {
      els.push(renderCurvedDim(p1, p2, dm.label, dm.curveOffset, dm.labelOffset, bounds, th, dm));
    }
  }

  // 점 라벨
  const labels = spec.labels || [];
  for (let i = 0; i < labels.length; i++) {
    const lb = labels[i];
    const p = typeof lb.point === 'string' ? pointMap[lb.point] : lb.point;
    if (p) {
      let lx = p.x + (lb.dx || 0);
      let ly = p.y + (lb.dy || 0);
      if (lb.dx == null && lb.dy == null) { // 자리를 안 주면 꼭짓점에서 바깥쪽으로 (11/28 lint)
        const all = Object.keys(pointMap).map((k) => pointMap[k]);
        if (all.length) {
          const c = { x: all.reduce((s, q) => s + q.x, 0) / all.length, y: all.reduce((s, q) => s + q.y, 0) / all.length };
          const o = vecUnit(vecSub(p, c));
          lx += o.x * 13; ly += o.y * 13;
        }
      }
      expandBounds(bounds, lx, ly, 12);
      els.push(renderMathText(lb.text || lb.point, lx, ly, { fontSize: 15, italic: true, fill: th.pointText }));
    }
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 2. 회전체 도구 (원기둥, 원뿔, 원뿔대, 구, 반구, 구의 일부, 복합 회전체, 실 감기)
 */
function drawRevolutionSolid(data) {
  const _rawSpec = data || {};
  const spec = Object.assign({}, _rawSpec);
  {
    const _r = _ptNumVal(spec.radiusLabel || spec.bottomRadiusLabel);
    const _tr = _ptNumVal(spec.topRadiusLabel);
    const _h = _ptNumVal(spec.heightLabel || spec.slantLabel);
    const _sh = spec.shape || 'cylinder';
    if (_sh === 'sphere' || _sh === 'hemisphere') {
      if (spec.radius == null && _r) spec.radius = Math.round(58 * _ptScale(_r, 5, 0.76, 1.24));
    } else {
      if (spec.radius == null && _r) spec.radius = Math.round(52 * _ptScale(_r, 5, 0.72, 1.28));
      if (spec.height == null && _h) spec.height = Math.round(92 * _ptScale(_h, 8, 0.72, 1.32));
      if (spec.bottomRadius == null && _r) spec.bottomRadius = Math.round(54 * _ptScale(_r, 6, 0.74, 1.28));
      if (spec.topRadius == null && _tr && _r) spec.topRadius = Math.round((spec.bottomRadius || spec.radius || 52) * Math.max(0.35, Math.min(0.82, _tr / _r)));
    }
  }
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];
  const shape = spec.shape || 'cylinder';
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);

  if (shape === 'cylinder' || shape === 'obliqueCylinder') {
    const rx = spec.radius || 52;
    const ry = spec.ry || Math.round(rx * 0.3);
    const h = spec.height || 92;
    const skew = shape === 'obliqueCylinder' ? (spec.skew || 24) : 0;
    const topCx = cx - skew / 2;
    const botCx = cx + skew / 2;
    const topY = cy - h / 2;
    const botY = cy + h / 2;
    expandBounds(bounds, Math.min(topCx, botCx) - rx, topY - ry, 10);
    expandBounds(bounds, Math.max(topCx, botCx) + rx, botY + ry, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(topCx - rx)} ${fmt(topY)} A ${fmt(rx)} ${fmt(ry)} 0 1 1 ${fmt(topCx + rx)} ${fmt(topY)} L ${fmt(botCx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(botCx - rx)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      `<ellipse cx="${fmt(topCx)}" cy="${fmt(topY)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="${shadeFill === 'none' ? 'none' : shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(botCx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(botCx, botY, rx, ry, false, th.outline, sw, false),
      renderLine({ x: topCx - rx, y: topY }, { x: botCx - rx, y: botY }, th.outline, sw, false),
      renderLine({ x: topCx + rx, y: topY }, { x: botCx + rx, y: botY }, th.outline, sw, false)
    );

    if (spec.showTopCenter) {
      els.push(`<circle cx="${fmt(topCx)}" cy="${fmt(topY)}" r="2.5" fill="${th.pointText}" />`);
    }
    if (spec.showBotCenter) {
      els.push(`<circle cx="${fmt(botCx)}" cy="${fmt(botY)}" r="2.5" fill="${th.pointText}" />`);
    }
    if (spec.radiusLabel) {
      const pO = spec.radiusOnTop ? { x: topCx, y: topY } : { x: botCx, y: botY };
      const pR = { x: pO.x + rx, y: pO.y };
      els.push(
        `<circle cx="${fmt(pO.x)}" cy="${fmt(pO.y)}" r="2.5" fill="${th.pointText}" />`,
        renderLine(pO, pR, th.outline, 1.5, false),
        renderCurvedDim(pO, pR, spec.radiusLabel, 14, 12, bounds, th)
      );
    }
    if (spec.diameterLabel) {
      const yD = spec.diameterOnTop ? topY : botY;
      const cD = spec.diameterOnTop ? topCx : botCx;
      els.push(
        `<circle cx="${fmt(cD)}" cy="${fmt(yD)}" r="2.5" fill="${th.pointText}" />`,
        renderLine({ x: cD - rx, y: yD }, { x: cD + rx, y: yD }, th.outline, 1.5, false),
        renderCurvedDim({ x: cD - rx, y: yD }, { x: cD + rx, y: yD }, spec.diameterLabel, -14, -12, bounds, th)
      );
    }
    if (spec.heightLabel) {
      els.push(
        renderCurvedDim({ x: topCx + rx, y: topY }, { x: botCx + rx, y: botY }, spec.heightLabel, -16, -14, bounds, th)
      );
    }
    if (spec.stringTurns) {
      const turns = spec.stringTurns;
      const A = { x: botCx - rx, y: botY };
      const B = { x: topCx - rx, y: topY };
      const segH = h / turns;
      for (let t = 0; t < turns; t++) {
        const yS = botY - t * segH;
        const yM = yS - segH * 0.5;
        const yE = yS - segH;
        els.push(
          `<path d="M ${fmt(cx - rx)} ${fmt(yS)} Q ${fmt(cx + rx * 1.15)} ${fmt(yS - segH * 0.12)} ${fmt(cx + rx)} ${fmt(yM)}" fill="none" stroke="${th.unknown}" stroke-width="1.8" />`,
          `<path d="M ${fmt(cx + rx)} ${fmt(yM)} Q ${fmt(cx - rx * 1.15)} ${fmt(yE + segH * 0.12)} ${fmt(cx - rx)} ${fmt(yE)}" fill="none" stroke="${th.unknown}" stroke-width="1.5" stroke-dasharray="4,3" />`
        );
      }
      expandBounds(bounds, A.x - 16, A.y, 12);
      expandBounds(bounds, B.x - 16, B.y, 12);
      els.push(
        renderMathText('A', A.x - 12, A.y, { fontSize: 15, italic: true, fill: th.pointText }),
        renderMathText('B', B.x - 12, B.y, { fontSize: 15, italic: true, fill: th.pointText })
      );
    }
  } else if (shape === 'hollowCylinder') {
    // 윗면 치수 글자 두 개가 겹치지 않게 칸(안쪽 반지름, 두께)이 38px 이상 되도록 키운다
    const r0 = spec.radius || 58, i0 = spec.innerRadius || 28;
    const k = Math.max(1, 42 / i0, 42 / (r0 - i0));
    const rx = r0 * k;
    const rIn = i0 * k;
    const ry = Math.round(rx * 0.3);
    const ryIn = Math.round(rIn * 0.3);
    const h = (spec.height || 92) * Math.min(k, 1.5);
    const topY = cy - h / 2;
    const botY = cy + h / 2;
    expandBounds(bounds, cx - rx, topY - ry, 10);
    expandBounds(bounds, cx + rx, botY + ry, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(cx - rx)} ${fmt(topY)} A ${fmt(rx)} ${fmt(ry)} 0 1 1 ${fmt(cx + rx)} ${fmt(topY)} L ${fmt(cx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx - rx)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(rIn)}" ry="${fmt(ryIn)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rx, ry, false, th.outline, sw, false),
      `<ellipse cx="${fmt(cx)}" cy="${fmt(botY)}" rx="${fmt(rIn)}" ry="${fmt(ryIn)}" fill="none" stroke="${th.outline}" stroke-width="${HIDDEN_STROKE_WIDTH}" stroke-dasharray="4,4" />`,
      renderLine({ x: cx - rx, y: topY }, { x: cx - rx, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + rx, y: topY }, { x: cx + rx, y: botY }, th.outline, sw, false),
      renderLine({ x: cx - rIn, y: topY }, { x: cx - rIn, y: botY }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: cx + rIn, y: topY }, { x: cx + rIn, y: botY }, th.outline, HIDDEN_STROKE_WIDTH, true)
    );
    if (spec.innerRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(topY)}" r="2.3" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: topY }, { x: cx + rx, y: topY }, th.outline, 1.3, false),
        renderLine({ x: cx, y: topY }, { x: cx, y: topY - ry - 6 }, th.outline, 1, false),
        renderLine({ x: cx + rIn, y: topY }, { x: cx + rIn, y: topY - ry - 6 }, th.outline, 1, false),
        renderMathText(spec.innerRadiusLabel, cx + rIn / 2, topY - ry - 14, { fontSize: 13, fill: th.classifyLabel(spec.innerRadiusLabel) })
      );
      expandBounds(bounds, cx, topY - ry - 24, 8);
      expandBounds(bounds, cx + rx + 14, topY - ry - 14, 10);
    }
    if (spec.thicknessLabel) {
      els.push(
        renderLine({ x: cx + rx, y: topY }, { x: cx + rx, y: topY - ry - 6 }, th.outline, 1, false),
        renderMathText(spec.thicknessLabel, cx + (rIn + rx) / 2, topY - ry - 14, { fontSize: 13, fill: th.classifyLabel(spec.thicknessLabel) })
      );
    }
    if (spec.heightLabel) {
      els.push(renderCurvedDim({ x: cx + rx, y: topY }, { x: cx + rx, y: botY }, spec.heightLabel, -16, -14, bounds, th));
    }
  } else if (shape === 'halfCylinder') {
    const r = spec.radius || 38;
    const l = spec.length || 92;
    const dx = 48;
    const dy = -34;
    const F1 = { x: cx - r - dx / 2, y: cy + 28 };
    const F2 = { x: F1.x + 2 * r, y: F1.y };
    const B1 = { x: F1.x + dx, y: F1.y + dy };
    const B2 = { x: F2.x + dx, y: F2.y + dy };
    const scale = l / 92;
    void scale;
    [F1, F2, B1, B2, { x: B1.x, y: B1.y - r }].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    // 비스듬한 방향(dx, dy)과 나란한 접점: 옆면의 윤곽선은 두 반원의 이 점을 잇는다
    const ry = r * 0.95;
    const t = Math.PI - Math.atan((dx * ry) / (-dy * r));
    const C1 = { x: (F1.x + F2.x) / 2, y: F1.y };
    const C2 = { x: C1.x + dx, y: C1.y + dy };
    const T1 = { x: C1.x + r * Math.cos(t), y: C1.y - ry * Math.sin(t) };
    const T2 = { x: C2.x + r * Math.cos(t), y: C2.y - ry * Math.sin(t) };
    const arc = (a, b, sweep) => `M ${fmt(a.x)} ${fmt(a.y)} A ${fmt(r)} ${fmt(ry)} 0 0 ${sweep} ${fmt(b.x)} ${fmt(b.y)}`;
    const path = (d, w, dash) => `<path d="${d}" fill="none" stroke="${th.outline}" stroke-width="${w}"${dash ? ' stroke-dasharray="4,4"' : ''} />`;
    if (shadeFill !== 'none') {
      els.push(
        `<path d="${arc(F1, T1, 1)} L ${fmt(T2.x)} ${fmt(T2.y)} A ${fmt(r)} ${fmt(ry)} 0 0 1 ${fmt(B2.x)} ${fmt(B2.y)} L ${fmt(F2.x)} ${fmt(F2.y)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      // 보이지 않는 선: 뒤쪽 반원의 왼쪽, 뒤쪽 지름, 왼쪽 아래 모서리
      path(arc(B1, T2, 1), HIDDEN_STROKE_WIDTH, true),
      renderLine(F1, B1, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(B1, B2, th.outline, HIDDEN_STROKE_WIDTH, true),
      // 보이는 선
      path(arc(F1, F2, 1), sw, false),
      path(arc(T2, B2, 1), sw, false),
      renderLine(T1, T2, th.outline, sw, false),
      renderLine(F1, F2, th.outline, sw, false),
      renderLine(F2, B2, th.outline, sw, false)
    );
    if (spec.diameterLabel) {
      els.push(renderCurvedDim(F1, F2, spec.diameterLabel, 14, 12, bounds, th));
    }
    if (spec.lengthLabel) {
      els.push(renderCurvedDim(F2, B2, spec.lengthLabel, 16, 14, bounds, th));
    }
  } else if (shape === 'cone') {
    const rx = spec.radius || 54;
    const ry = Math.round(rx * 0.28);
    const h = spec.height || 106;
    const apex = { x: cx, y: cy - h / 2 };
    const botY = cy + h / 2;
    expandBounds(bounds, cx - rx, apex.y, 10);
    expandBounds(bounds, cx + rx, botY + ry, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(apex.x)} ${fmt(apex.y)} L ${fmt(cx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx - rx)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      renderEllipseArc(cx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rx, ry, false, th.outline, sw, false),
      renderLine(apex, { x: cx - rx, y: botY }, th.outline, sw, false),
      renderLine(apex, { x: cx + rx, y: botY }, th.outline, sw, false)
    );
    if (spec.showHeight) {
      const O = { x: cx, y: botY };
      els.push(
        `<circle cx="${fmt(O.x)}" cy="${fmt(O.y)}" r="2.4" fill="${th.pointText}" />`,
        renderLine(apex, O, th.outline, HIDDEN_STROKE_WIDTH, false),
        renderRightAngle(O, apex, { x: cx + rx, y: botY }, 9, th.rightAngle)
      );
      if (spec.heightLabel) {
        els.push(renderCurvedDim(apex, O, spec.heightLabel, 18, 16, bounds, th));
      }
    }
    if (spec.radiusLabel) {
      const O = { x: cx, y: botY };
      const R = { x: cx + rx, y: botY };
      els.push(
        `<circle cx="${fmt(O.x)}" cy="${fmt(O.y)}" r="2.4" fill="${th.pointText}" />`,
        renderLine(O, R, th.outline, 1.5, false),
        renderCurvedDim(O, R, spec.radiusLabel, spec.stringPath ? ry * 2 + 14 : -14, spec.stringPath ? 6 : -12, bounds, th)
      );
    }
    if (spec.diameterLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(botY)}" r="2.4" fill="${th.pointText}" />`,
        renderLine({ x: cx - rx, y: botY }, { x: cx + rx, y: botY }, th.outline, 1.5, false),
        renderCurvedDim({ x: cx - rx, y: botY }, { x: cx + rx, y: botY }, spec.diameterLabel, spec.stringPath ? ry * 2 + 14 : -14, spec.stringPath ? 6 : -12, bounds, th)
      );
    }
    if (spec.slantLabel) {
      els.push(renderCurvedDim(apex, { x: cx + rx, y: botY }, spec.slantLabel, -16, -14, bounds, th));
    }
    if (spec.stringPath) {
      // 옆면을 한 바퀴: P 에서 앞면으로 올라가 반대쪽 모선의 점에서 뒷면(점선)을 따라 더 높이 지나 P 로 내려온다
      const P = { x: cx - rx, y: botY };
      const H = botY - apex.y, t = 0.42;
      const Q = { x: cx + rx * (1 - t), y: botY - H * t };
      els.push(
        `<path d="M ${fmt(P.x)} ${fmt(P.y)} Q ${fmt(cx)} ${fmt(botY - H * 0.13)} ${fmt(Q.x)} ${fmt(Q.y)}" fill="none" stroke="${th.unknown}" stroke-width="1.8" />`,
        `<path d="M ${fmt(Q.x)} ${fmt(Q.y)} Q ${fmt(cx - rx * 0.05)} ${fmt(botY - H * 0.55)} ${fmt(P.x)} ${fmt(P.y)}" fill="none" stroke="${th.unknown}" stroke-width="1.5" stroke-dasharray="4,3" />`,
        renderMathText('P', P.x - 10, P.y + 4, { fontSize: 15, italic: true, fill: th.pointText })
      );
    }
  } else if (shape === 'coneFrustum') {
    const rBot = spec.radius || 58;
    const rTop = spec.topRadius || 30;
    const ryBot = Math.round(rBot * 0.28);
    const ryTop = Math.round(rTop * 0.28);
    const h = spec.height || 66;
    const topY = cy - h / 2;
    const botY = cy + h / 2;
    expandBounds(bounds, cx - rBot, topY - ryTop, 10);
    expandBounds(bounds, cx + rBot, botY + ryBot, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(cx - rTop)} ${fmt(topY)} A ${fmt(rTop)} ${fmt(ryTop)} 0 1 1 ${fmt(cx + rTop)} ${fmt(topY)} L ${fmt(cx + rBot)} ${fmt(botY)} A ${fmt(rBot)} ${fmt(ryBot)} 0 0 1 ${fmt(cx - rBot)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(rTop)}" ry="${fmt(ryTop)}" fill="${shadeFill === 'none' ? 'none' : shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, rBot, ryBot, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rBot, ryBot, false, th.outline, sw, false),
      renderLine({ x: cx - rTop, y: topY }, { x: cx - rBot, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + rTop, y: topY }, { x: cx + rBot, y: botY }, th.outline, sw, false)
    );
    if (spec.showGhostApex) {
      const ghostH = (h * rTop) / Math.max(4, rBot - rTop);
      const apex = { x: cx, y: topY - ghostH };
      expandBounds(bounds, apex.x, apex.y, 10);
      els.push(
        renderLine(apex, { x: cx - rTop, y: topY }, th.outline, HIDDEN_STROKE_WIDTH, true),
        renderLine(apex, { x: cx + rTop, y: topY }, th.outline, HIDDEN_STROKE_WIDTH, true)
      );
      if (spec.ghostSlantLabel) {
        els.push(renderCurvedDim(apex, { x: cx - rTop, y: topY }, spec.ghostSlantLabel, 14, 14, bounds, th));
      }
      if (spec.showAxis) {
        els.push(
          renderLine(apex, { x: cx, y: botY }, th.outline, 1.4, false),
          renderRightAngle({ x: cx, y: topY }, apex, { x: cx + rTop, y: topY }, 7, th.rightAngle),
          renderRightAngle({ x: cx, y: botY }, apex, { x: cx + rBot, y: botY }, 8, th.rightAngle)
        );
      }
    }
    if (spec.heightLabel) {
      els.push(
        renderLine({ x: cx, y: topY }, { x: cx, y: botY }, th.outline, 1.4, true),
        renderRightAngle({ x: cx, y: botY }, { x: cx, y: topY }, { x: cx + rBot, y: botY }, 8, th.rightAngle),
        renderCurvedDim({ x: cx, y: topY }, { x: cx, y: botY }, spec.heightLabel, -16, -14, bounds, th)
      );
    }
    if (spec.topRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(topY)}" r="2.3" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: topY }, { x: cx + rTop, y: topY }, th.outline, 1.5, false),
        renderCurvedDim({ x: cx, y: topY }, { x: cx + rTop, y: topY }, spec.topRadiusLabel, -10, -(ryTop + 8), bounds, th)
      );
    }
    if (spec.botRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(botY)}" r="2.3" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: botY }, { x: cx + rBot, y: botY }, th.outline, 1.5, false),
        renderCurvedDim({ x: cx, y: botY }, { x: cx + rBot, y: botY }, spec.botRadiusLabel, 10, ryBot + 8, bounds, th)
      );
    }
    if (spec.slantLabel) {
      els.push(renderCurvedDim({ x: cx - rTop, y: topY }, { x: cx - rBot, y: botY }, spec.slantLabel, 16, 14, bounds, th));
    }
  } else if (shape === 'sphere' || shape === 'hemisphere') {
    const r = spec.radius || 64;
    const ry = Math.round(r * 0.32);
    expandBounds(bounds, cx - r, cy - r, 10);
    expandBounds(bounds, cx + r, cy + r, 10);

    if (shape === 'sphere') {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
        renderEllipseArc(cx, cy, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
        renderEllipseArc(cx, cy, r, ry, false, th.outline, sw, false)
      );
      if (spec.diameterLabel) {
        els.push(
          renderLine({ x: cx - r, y: cy }, { x: cx + r, y: cy }, th.outline, 1.3, false),
          renderMathText(spec.diameterLabel, cx, cy - 11, { fontSize: 14, fill: th.classifyLabel(spec.diameterLabel) })
        );
      }
      if (spec.radiusLabel) {
        els.push(
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.5" fill="${th.pointText}" />`,
          renderLine({ x: cx, y: cy }, { x: cx + r, y: cy }, th.outline, 1.4, false),
          renderCurvedDim({ x: cx, y: cy }, { x: cx + r, y: cy }, spec.radiusLabel, 13, 12, bounds, th)
        );
      }
    } else {
      const bowl = Boolean(spec.bowl);
      if (bowl) {
        els.push(
          `<path d="M ${fmt(cx - r)} ${fmt(cy)} A ${fmt(r)} ${fmt(r)} 0 0 0 ${fmt(cx + r)} ${fmt(cy)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
          `<ellipse cx="${fmt(cx)}" cy="${fmt(cy)}" rx="${fmt(r)}" ry="${fmt(ry)}" fill="${shadeFill === 'none' ? '#FFFFFF' : shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
        );
      } else {
        els.push(
          `<path d="M ${fmt(cx - r)} ${fmt(cy)} A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(cx + r)} ${fmt(cy)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
          renderEllipseArc(cx, cy, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
          renderEllipseArc(cx, cy, r, ry, false, th.outline, sw, false)
        );
      }
      if (spec.diameterLabel) {
        els.push(
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.4" fill="${th.pointText}" />`,
          renderLine({ x: cx - r, y: cy }, { x: cx + r, y: cy }, th.outline, 1.4, false),
          renderCurvedDim({ x: cx - r, y: cy }, { x: cx + r, y: cy }, spec.diameterLabel, 14, 12, bounds, th)
        );
      }
      if (spec.radiusLabel) {
        els.push(
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.4" fill="${th.pointText}" />`,
          renderLine({ x: cx, y: cy }, { x: cx + r, y: cy }, th.outline, 1.4, false),
          renderCurvedDim({ x: cx, y: cy }, { x: cx + r, y: cy }, spec.radiusLabel, -14, -12, bounds, th)
        );
      }
    }
  } else if (shape === 'sphereSlice') {
    const r = spec.radius || 66;
    const O = { x: cx - 18, y: cy - 16 };
    const T = { x: O.x, y: O.y - r * 0.0 };
    void T;
    const R = { x: O.x + r, y: O.y };
    const F = { x: O.x + r * 0.42, y: O.y + r * 0.44 };
    const B = { x: O.x, y: O.y + r };
    [O, R, F, B].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      `<path d="M ${fmt(O.x)} ${fmt(O.y)} L ${fmt(R.x)} ${fmt(R.y)} A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(B.x)} ${fmt(B.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<path d="M ${fmt(O.x)} ${fmt(O.y)} L ${fmt(R.x)} ${fmt(R.y)} A ${fmt(r * 0.85)} ${fmt(r * 0.35)} 0 0 1 ${fmt(F.x)} ${fmt(F.y)} Z" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderLine(O, F, th.outline, sw, false),
      `<path d="M ${fmt(F.x)} ${fmt(F.y)} A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(B.x)} ${fmt(B.y)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderRightAngle(O, R, F, 8, th.rightAngle),
      renderRightAngle(O, F, B, 8, th.rightAngle)
    );
    if (spec.radiusLabel || spec.diameterLabel) {
      const lb = spec.diameterLabel || spec.radiusLabel;
      els.push(renderCurvedDim(O, B, lb, -18, -16, bounds, th));
    }
  } else if (shape === 'stackedCylinders') {
    const rBot = spec.botRadius || 60;
    const hBot = spec.botHeight || 56;
    const rTop = spec.topRadius || 34;
    const hTop = spec.topHeight || 42;
    const ryBot = Math.round(rBot * 0.3);
    const ryTop = Math.round(rTop * 0.3);
    const botY = cy + hBot / 2 + 12;
    const midY = botY - hBot;
    const topY = midY - hTop;
    expandBounds(bounds, cx - rBot, topY - ryTop, 10);
    expandBounds(bounds, cx + rBot, botY + ryBot, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(cx - rBot)} ${fmt(midY)} A ${fmt(rBot)} ${fmt(ryBot)} 0 1 1 ${fmt(cx + rBot)} ${fmt(midY)} L ${fmt(cx + rBot)} ${fmt(botY)} A ${fmt(rBot)} ${fmt(ryBot)} 0 0 1 ${fmt(cx - rBot)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`,
        `<path d="M ${fmt(cx - rTop)} ${fmt(topY)} A ${fmt(rTop)} ${fmt(ryTop)} 0 1 1 ${fmt(cx + rTop)} ${fmt(topY)} L ${fmt(cx + rTop)} ${fmt(midY)} A ${fmt(rTop)} ${fmt(ryTop)} 0 0 1 ${fmt(cx - rTop)} ${fmt(midY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      `<ellipse cx="${fmt(cx)}" cy="${fmt(midY)}" rx="${fmt(rBot)}" ry="${fmt(ryBot)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, rBot, ryBot, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rBot, ryBot, false, th.outline, sw, false),
      renderLine({ x: cx - rBot, y: midY }, { x: cx - rBot, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + rBot, y: midY }, { x: cx + rBot, y: botY }, th.outline, sw, false),
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(rTop)}" ry="${fmt(ryTop)}" fill="${shadeFill === 'none' ? 'none' : shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, midY, rTop, ryTop, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, midY, rTop, ryTop, false, th.outline, sw, false),
      renderLine({ x: cx - rTop, y: topY }, { x: cx - rTop, y: midY }, th.outline, sw, false),
      renderLine({ x: cx + rTop, y: topY }, { x: cx + rTop, y: midY }, th.outline, sw, false)
    );
    if (spec.topRadiusLabel) {
      els.push(
        renderLine({ x: cx, y: topY }, { x: cx + rTop, y: topY }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: topY }, { x: cx + rTop, y: topY }, spec.topRadiusLabel, 14, 12, bounds, th)
      );
    }
    if (spec.botRadiusLabel) {
      els.push(
        renderLine({ x: cx, y: botY }, { x: cx + rBot, y: botY }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: botY }, { x: cx + rBot, y: botY }, spec.botRadiusLabel, 10, ryBot + 8, bounds, th)
      );
    }
    if (spec.topHeightLabel) {
      els.push(renderCurvedDim({ x: cx + rTop, y: topY }, { x: cx + rTop, y: midY }, spec.topHeightLabel, -14, -12, bounds, th));
    }
    if (spec.botHeightLabel) {
      els.push(renderCurvedDim({ x: cx + rBot, y: midY }, { x: cx + rBot, y: botY }, spec.botHeightLabel, -16, -14, bounds, th));
    }
  } else if (shape === 'cylinderWithCone') {
    const rx = spec.radius || 54;
    const ry = Math.round(rx * 0.28);
    const cylH = spec.cylHeight || 48;
    const coneH = spec.coneHeight || 62;
    const botY = cy + (cylH + coneH) / 2 - 12;
    const midY = botY - cylH;
    const apex = { x: cx, y: midY - coneH };
    expandBounds(bounds, cx - rx, apex.y, 10);
    expandBounds(bounds, cx + rx, botY + ry, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(apex.x)} ${fmt(apex.y)} L ${fmt(cx + rx)} ${fmt(midY)} L ${fmt(cx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx - rx)} ${fmt(botY)} L ${fmt(cx - rx)} ${fmt(midY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      renderEllipseArc(cx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rx, ry, false, th.outline, sw, false),
      renderEllipseArc(cx, midY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, midY, rx, ry, false, th.outline, sw, false),
      renderLine({ x: cx - rx, y: midY }, { x: cx - rx, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + rx, y: midY }, { x: cx + rx, y: botY }, th.outline, sw, false),
      renderLine(apex, { x: cx - rx, y: midY }, th.outline, sw, false),
      renderLine(apex, { x: cx + rx, y: midY }, th.outline, sw, false)
    );
    if (spec.totalHeightLabel) {
      const O = { x: cx, y: botY };
      els.push(
        renderLine(apex, O, th.outline, 1.4, false),
        renderRightAngle(O, apex, { x: cx + rx, y: botY }, 8, th.rightAngle),
        renderCurvedDim(apex, O, spec.totalHeightLabel, 18, 16, bounds, th)
      );
    }
    if (spec.cylHeightLabel) {
      els.push(renderCurvedDim({ x: cx + rx, y: midY }, { x: cx + rx, y: botY }, spec.cylHeightLabel, -16, -14, bounds, th));
    }
    if (spec.radiusLabel) {
      els.push(
        renderLine({ x: cx, y: botY }, { x: cx + rx, y: botY }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: botY }, { x: cx + rx, y: botY }, spec.radiusLabel, -14, -12, bounds, th)
      );
    }
  } else if (shape === 'cylinderWithSphere') {
    const r = spec.radius || 54;
    const ry = Math.round(r * 0.28);
    const h = r * 2;
    const topY = cy - h / 2;
    const botY = cy + h / 2;
    expandBounds(bounds, cx - r, topY - ry, 10);
    expandBounds(bounds, cx + r, botY + ry, 10);
    const sphFill = th.resolveFill(spec.sphereShade !== undefined ? spec.sphereShade : 'gray', null);
    els.push(
      `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${sphFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(r)}" ry="${fmt(ry)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, r, ry, false, th.outline, sw, false),
      renderLine({ x: cx - r, y: topY }, { x: cx - r, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + r, y: topY }, { x: cx + r, y: botY }, th.outline, sw, false)
    );
    if (spec.radiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(botY)}" r="2.4" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: botY }, { x: cx + r, y: botY }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: botY }, { x: cx + r, y: botY }, spec.radiusLabel, -14, -12, bounds, th)
      );
    }
    if (spec.heightLabel) {
      els.push(renderCurvedDim({ x: cx + r, y: topY }, { x: cx + r, y: botY }, spec.heightLabel, -18, -14, bounds, th));
    }
  } else if (shape === 'hemisphereWithCone') {
    const r = spec.radius || 58;
    const ry = Math.round(r * 0.28);
    const botY = cy;
    const apex = { x: cx, y: botY + Math.round(r * 1.45) };
    expandBounds(bounds, cx - r, botY - r, 10);
    expandBounds(bounds, cx + r, apex.y, 10);
    els.push(
      `<path d="M ${fmt(cx - r)} ${fmt(botY)} A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(cx + r)} ${fmt(botY)} L ${fmt(apex.x)} ${fmt(apex.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, r, ry, false, th.outline, sw, false),
      `<circle cx="${fmt(cx)}" cy="${fmt(botY)}" r="2.4" fill="${th.pointText}" />`,
      renderLine({ x: cx, y: botY }, { x: cx + r, y: botY }, th.outline, 1.3, true),
      renderLine(apex, { x: cx, y: botY }, th.outline, 1.3, true),
      renderRightAngle({ x: cx, y: botY }, apex, { x: cx + r, y: botY }, 8, th.rightAngle)
    );
    if (spec.radiusLabel) {
      els.push(renderCurvedDim({ x: cx, y: botY }, { x: cx + r, y: botY }, spec.radiusLabel, 16, 14, bounds, th));
    }
    if (spec.slantLabel) {
      els.push(renderCurvedDim({ x: cx + r, y: botY }, apex, spec.slantLabel, -16, -14, bounds, th));
    }
  } else if (shape === 'doubleCone') {
    const rx = spec.radius || 50;
    const ry = Math.round(rx * 0.26);
    const hTop = spec.topHeight || 62;
    const hBot = spec.botHeight || 62;
    const topApex = { x: cx, y: cy - hTop };
    const botApex = { x: cx, y: cy + hBot };
    expandBounds(bounds, cx - rx, topApex.y, 10);
    expandBounds(bounds, cx + rx, botApex.y, 10);
    if (shadeFill !== 'none') {
      els.push(renderPolygonShape([topApex, { x: cx + rx, y: cy }, botApex, { x: cx - rx, y: cy }], shadeFill, 'none', 0, false));
    }
    els.push(
      renderEllipseArc(cx, cy, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, cy, rx, ry, false, th.outline, sw, false),
      renderLine(topApex, { x: cx - rx, y: cy }, th.outline, sw, false),
      renderLine(topApex, { x: cx + rx, y: cy }, th.outline, sw, false),
      renderLine(botApex, { x: cx - rx, y: cy }, th.outline, sw, false),
      renderLine(botApex, { x: cx + rx, y: cy }, th.outline, sw, false)
    );
    if (spec.showAxis) {
      els.push(
        renderLine(topApex, botApex, th.outline, 1.4, true),
        renderRightAngle({ x: cx, y: cy }, topApex, { x: cx + rx, y: cy }, 8, th.rightAngle)
      );
    }
    if (spec.radiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.2" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: cy }, { x: cx + rx, y: cy }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: cy }, { x: cx + rx, y: cy }, spec.radiusLabel, -12, -12, bounds, th)
      );
    }
    if (spec.topHeightLabel) {
      els.push(renderCurvedDim(topApex, { x: cx, y: cy }, spec.topHeightLabel, 14, 14, bounds, th));
    }
    if (spec.botHeightLabel) {
      els.push(renderCurvedDim({ x: cx, y: cy }, botApex, spec.botHeightLabel, 14, 14, bounds, th));
    }
    if (spec.topSlantLabel) {
      els.push(renderCurvedDim(topApex, { x: cx + rx, y: cy }, spec.topSlantLabel, -14, -14, bounds, th));
    }
    if (spec.botSlantLabel) {
      els.push(renderCurvedDim({ x: cx + rx, y: cy }, botApex, spec.botSlantLabel, -14, -14, bounds, th));
    }
  } else if (shape === 'cutCone') {
    const r = spec.radius || 46;
    const ry = Math.round(r * 0.28);
    const h = spec.height || 106;
    const apex = { x: cx, y: cy - h / 2 };
    const botY = cy + h / 2;
    const O = { x: cx, y: botY };
    const A = { x: cx + 12, y: botY + ry * 0.92 };
    const B = { x: cx + r * 0.85, y: botY - ry * 0.48 };
    expandBounds(bounds, cx - r, apex.y, 10);
    expandBounds(bounds, cx + r, botY + ry, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(apex.x)} ${fmt(apex.y)} L ${fmt(cx - r)} ${fmt(botY)} A ${fmt(r)} ${fmt(ry)} 0 0 0 ${fmt(A.x)} ${fmt(A.y)} L ${fmt(O.x)} ${fmt(O.y)} L ${fmt(B.x)} ${fmt(B.y)} A ${fmt(r)} ${fmt(ry)} 0 0 0 ${fmt(cx + r)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      renderEllipseArc(cx, botY, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      `<path d="M ${fmt(cx - r)} ${fmt(botY)} A ${fmt(r)} ${fmt(ry)} 0 0 0 ${fmt(A.x)} ${fmt(A.y)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<path d="M ${fmt(B.x)} ${fmt(B.y)} A ${fmt(r)} ${fmt(ry)} 0 0 0 ${fmt(cx + r)} ${fmt(botY)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderLine(apex, { x: cx - r, y: botY }, th.outline, sw, false),
      renderLine(apex, { x: cx + r, y: botY }, th.outline, sw, false),
      renderLine(apex, O, th.outline, 1.5, false),
      renderLine(apex, A, th.outline, sw, false),
      renderLine(apex, B, th.outline, sw, false),
      renderLine(O, A, th.outline, 1.4, true),
      renderLine(O, B, th.outline, 1.4, true),
      renderRightAngle(O, A, B, 7, th.rightAngle),
      renderMathText('C', apex.x, apex.y - 12, { fontSize: 15, italic: true, fill: th.pointText }),
      renderMathText('O', O.x - 10, O.y + 4, { fontSize: 15, italic: true, fill: th.pointText }),
      renderMathText('A', A.x - 2, A.y + 12, { fontSize: 15, italic: true, fill: th.pointText }),
      renderMathText('B', B.x + 12, B.y + 2, { fontSize: 15, italic: true, fill: th.pointText })
    );
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 3. 회전체 단면 생성 평면도형 + 회전축 l 도구
 */
function drawRotationProfile(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const axisX = spec.axisX != null ? spec.axisX : 165;
  const bounds = createBounds();
  const els = [];
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);
  const profile = spec.profile || 'rightTriangle';

  let minY = 60;
  let maxY = 160;

  if (profile === 'rightTriangle' && !(Array.isArray(spec.vertices) && !spec.profile)) { // vertices 를 주면 그 모양을 그린다 (11/28 lint)
    const w = spec.widthPx || 64;
    const h = spec.heightPx || 96;
    const gap = spec.gap || 0;
    const yTop = 55;
    const yBot = yTop + h;
    minY = yTop;
    maxY = yBot;
    const xRight = axisX - gap;
    const xLeft = xRight - w;
    const T = { x: xRight, y: yTop };
    const B = { x: xRight, y: yBot };
    const L = spec.rightAtTop ? { x: xLeft, y: yTop } : { x: xLeft, y: yBot };
    const R = spec.rightAtTop ? T : B;
    const V = spec.rightAtTop ? B : T;
    [T, B, L].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      renderPolygonShape([T, B, L], shadeFill, th.outline, sw, false),
      renderRightAngle(R, L, V, 9, th.rightAngle)
    );
    if (spec.widthLabel) {
      els.push(renderCurvedDim(L, R, spec.widthLabel, spec.rightAtTop ? -14 : 14, spec.rightAtTop ? -12 : 12, bounds, th));
    }
    if (spec.heightLabel) {
      els.push(renderCurvedDim(T, B, spec.heightLabel, -16, -14, bounds, th));
    }
    if (spec.hypLabel) {
      els.push(renderCurvedDim(L, V, spec.hypLabel, spec.rightAtTop ? 14 : -14, spec.rightAtTop ? 14 : -14, bounds, th));
    }
  } else if (profile === 'rectangle') {
    const w = spec.widthPx || 52;
    const h = spec.heightPx || 92;
    const gap = spec.gap || 0;
    const yTop = 55;
    const yBot = yTop + h;
    minY = yTop;
    maxY = yBot;
    const xRight = axisX - gap;
    const xLeft = xRight - w;
    const TL = { x: xLeft, y: yTop };
    const TR = { x: xRight, y: yTop };
    const BR = { x: xRight, y: yBot };
    const BL = { x: xLeft, y: yBot };
    [TL, TR, BR, BL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      renderPolygonShape([TL, TR, BR, BL], shadeFill, th.outline, sw, false),
      renderRightAngle(TL, TR, BL, 8, th.rightAngle),
      renderRightAngle(TR, TL, BR, 8, th.rightAngle),
      renderRightAngle(BL, TL, BR, 8, th.rightAngle),
      renderRightAngle(BR, TR, BL, 8, th.rightAngle)
    );
    if (spec.widthLabel) {
      els.push(renderCurvedDim(TL, TR, spec.widthLabel, -14, -12, bounds, th));
    }
    if (spec.heightLabel) {
      els.push(renderCurvedDim(TL, BL, spec.heightLabel, 16, 14, bounds, th));
    }
  } else if (profile === 'trapezoid') {
    const topW = spec.topWidthPx || 36;
    const botW = spec.botWidthPx || 68;
    const h = spec.heightPx || 86;
    const gap = spec.gap || 0;
    const yTop = 55;
    const yBot = yTop + h;
    minY = yTop;
    maxY = yBot;
    const xRight = axisX - gap;
    const TL = { x: xRight - topW, y: yTop };
    const TR = { x: xRight, y: yTop };
    const BR = { x: xRight, y: yBot };
    const BL = { x: xRight - botW, y: yBot };
    [TL, TR, BR, BL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      renderPolygonShape([TL, TR, BR, BL], shadeFill, th.outline, sw, false),
      renderRightAngle(TR, TL, BR, 8, th.rightAngle),
      renderRightAngle(BR, TR, BL, 8, th.rightAngle)
    );
    if (spec.topLabel) els.push(renderCurvedDim(TL, TR, spec.topLabel, -14, -12, bounds, th));
    if (spec.botLabel) els.push(renderCurvedDim(BL, BR, spec.botLabel, 14, 12, bounds, th));
    if (spec.heightLabel) els.push(renderCurvedDim(TR, BR, spec.heightLabel, 16, 14, bounds, th));
  } else if (profile === 'quarterCircle' || profile === 'semicircle') {
    const r = spec.radiusPx || 68;
    const yTop = 55;
    const yBot = yTop + (profile === 'semicircle' ? r * 2 : r);
    minY = yTop;
    maxY = yBot;
    const C = { x: axisX, y: profile === 'semicircle' ? yTop + r : yTop };
    const P1 = { x: axisX, y: yTop };
    const P2 = { x: axisX, y: yBot };
    if (profile === 'semicircle') {
      expandBounds(bounds, axisX - r, yTop, 12);
      expandBounds(bounds, axisX, yBot, 12);
      els.push(
        `<path d="M ${fmt(P1.x)} ${fmt(P1.y)} A ${fmt(r)} ${fmt(r)} 0 0 0 ${fmt(P2.x)} ${fmt(P2.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
      );
      if (spec.radiusLabel) {
        els.push(renderCurvedDim(C, { x: axisX - r, y: C.y }, spec.radiusLabel, -14, -12, bounds, th));
      }
    } else {
      const L = { x: axisX - r, y: yTop };
      [C, L, P2].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
      els.push(
        `<path d="M ${fmt(C.x)} ${fmt(C.y)} L ${fmt(L.x)} ${fmt(L.y)} A ${fmt(r)} ${fmt(r)} 0 0 0 ${fmt(P2.x)} ${fmt(P2.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
        renderRightAngle(C, L, P2, 8, th.rightAngle)
      );
      if (spec.radiusLabel) {
        els.push(renderCurvedDim(C, L, spec.radiusLabel, 14, 12, bounds, th));
      }
      if (spec.heightLabel) {
        els.push(renderCurvedDim(C, P2, spec.heightLabel, -16, -14, bounds, th));
      }
    }
  } else if (profile === 'quarterWithRect') {
    const r = spec.radiusPx || 44;
    const h = spec.rectHeightPx || 68;
    const yTop = 50;
    const yMid = yTop + r;
    const yBot = yMid + h;
    minY = yTop;
    maxY = yBot;
    const T = { x: axisX, y: yTop };
    const M = { x: axisX, y: yMid };
    const L = { x: axisX - r, y: yMid };
    const BL = { x: axisX - r, y: yBot };
    const BR = { x: axisX, y: yBot };
    [T, L, BL, BR].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      `<path d="M ${fmt(T.x)} ${fmt(T.y)} A ${fmt(r)} ${fmt(r)} 0 0 0 ${fmt(L.x)} ${fmt(L.y)} L ${fmt(BL.x)} ${fmt(BL.y)} L ${fmt(BR.x)} ${fmt(BR.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      renderLine(L, M, th.outline, 1.5, false),
      renderRightAngle(M, T, L, 7, th.rightAngle),
      renderRightAngle(M, L, BR, 7, th.rightAngle),
      renderRightAngle(BR, M, BL, 7, th.rightAngle)
    );
    if (spec.radiusLabel) {
      els.push(
        renderCurvedDim(T, M, spec.radiusLabel, -14, -12, bounds, th),
        renderCurvedDim(L, M, spec.radiusLabel, -10, -10, bounds, th)
      );
    }
    if (spec.rectHeightLabel) {
      els.push(renderCurvedDim(M, BR, spec.rectHeightLabel, -14, -12, bounds, th));
    }
  } else if (profile === 'twoQuarters') {
    const r1 = spec.topRadiusPx || 34;
    const r2 = spec.botRadiusPx || 58;
    const yTop = 48;
    const yMid = yTop + r1;
    const yBot = yMid + r2;
    minY = yTop;
    maxY = yBot;
    const T = { x: axisX, y: yTop };
    const M = { x: axisX, y: yMid };
    const L1 = { x: axisX - r1, y: yMid };
    const L2 = { x: axisX - r2, y: yMid };
    const B = { x: axisX, y: yBot };
    [T, L2, B].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      `<path d="M ${fmt(T.x)} ${fmt(T.y)} A ${fmt(r1)} ${fmt(r1)} 0 0 0 ${fmt(L1.x)} ${fmt(L1.y)} L ${fmt(L2.x)} ${fmt(L2.y)} A ${fmt(r2)} ${fmt(r2)} 0 0 0 ${fmt(B.x)} ${fmt(B.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      renderLine(L1, M, th.outline, 1.4, false),
      renderRightAngle(M, T, L1, 7, th.rightAngle)
    );
    if (spec.topLabel) els.push(renderCurvedDim(T, M, spec.topLabel, -14, -12, bounds, th));
    if (spec.botLabel) els.push(renderCurvedDim(M, B, spec.botLabel, -14, -12, bounds, th));
    if (spec.diffLabel) els.push(renderCurvedDim(L2, L1, spec.diffLabel, 12, 12, bounds, th));
  } else if (Array.isArray(spec.vertices)) {
    const pts = spec.vertices;
    pts.forEach((p) => {
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
      expandBounds(bounds, p.x, p.y, 12);
    });
    els.push(renderPolygonShape(pts, shadeFill, th.outline, sw, false));
    if (spec.dimensions) {
      spec.dimensions.forEach((d) => {
        els.push(renderCurvedDim(d.from, d.to, d.label, d.curveOffset, d.labelOffset, bounds, th));
      });
    }
    if (spec.rightAngles) {
      spec.rightAngles.forEach((ra) => {
        els.push(renderRightAngle(ra.vertex, ra.from, ra.to, ra.size || 8, th.rightAngle));
      });
    }
    if (spec.labels) {
      spec.labels.forEach((lb) => {
        expandBounds(bounds, lb.x, lb.y, 10);
        els.push(renderMathText(lb.text, lb.x, lb.y, { fontSize: 15, italic: true, fill: th.pointText }));
      });
    }
  }

  els.push(renderRotationAxis(axisX, minY - 22, maxY + 18, spec.axisLabel || 'l', bounds, th));
  return wrapSvg(els, bounds, spec);
}

/**
 * 4. 전개도 도구 (정육면체, 정사면체, 정팔면체, 정십이면체, 삼각기둥, 사각뿔, 원기둥, 원뿔, 원뿔대)
 */
function drawNet(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 150;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];
  const solid = spec.solid || 'cube';
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);

  if (solid === 'cube') {
    const cells = spec.cells || [
      [0, 1],
      [1, 0], [1, 1], [1, 2], [1, 3],
      [2, 3]
    ]; // [col, row]
    const s = spec.cellSize || 34;
    const ox = cx - 2 * s;
    const oy = cy - 1.5 * s;
    const set = new Set(cells.map(([c, r]) => `${c},${r}`));

    cells.forEach(([c, r]) => {
      const x = ox + c * s;
      const y = oy + r * s;
      expandBounds(bounds, x, y, 8);
      expandBounds(bounds, x + s, y + s, 8);
      if (shadeFill !== 'none') {
        els.push(`<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(s)}" height="${fmt(s)}" fill="${shadeFill}" />`);
      }
    });

    // 공유 변은 점선, 외곽 변은 실선
    const drawn = new Set();
    cells.forEach(([c, r]) => {
      const x = ox + c * s;
      const y = oy + r * s;
      const edges = [
        { k: `h:${c},${r}`, p1: { x, y }, p2: { x: x + s, y }, adj: set.has(`${c},${r - 1}`) },
        { k: `h:${c},${r + 1}`, p1: { x, y: y + s }, p2: { x: x + s, y: y + s }, adj: set.has(`${c},${r + 1}`) },
        { k: `v:${c},${r}`, p1: { x, y }, p2: { x, y: y + s }, adj: set.has(`${c - 1},${r}`) },
        { k: `v:${c + 1},${r}`, p1: { x: x + s, y }, p2: { x: x + s, y: y + s }, adj: set.has(`${c + 1},${r}`) }
      ];
      edges.forEach((e) => {
        if (drawn.has(e.k)) return;
        drawn.add(e.k);
        els.push(renderLine(e.p1, e.p2, th.outline, e.adj ? HIDDEN_STROKE_WIDTH : sw, e.adj));
      });
    });

    if (spec.gridLabels) {
      spec.gridLabels.forEach((lb) => {
        // 꼭짓점 둘레 네 칸 중 면이 없는 쪽에 쓴다
        let qx = (lb.dx || 0) < 0 ? -1 : 1, qy = (lb.dy || 0) < 0 ? -1 : 1;
        const used = (x, y) => set.has(`${lb.col + (x < 0 ? -1 : 0)},${lb.row + (y < 0 ? -1 : 0)}`);
        if (used(qx, qy)) {
          const free = [[qx, -qy], [-qx, qy], [-qx, -qy]].find(([x, y]) => !used(x, y));
          if (free) [qx, qy] = free;
        }
        const lx = ox + lb.col * s + qx * 8;
        const ly = oy + lb.row * s + qy * 8;
        expandBounds(bounds, lx, ly, 12);
        els.push(renderMathText(lb.text, lx, ly, { fontSize: 14, italic: true, fill: th.pointText }));
      });
    }
  } else if (solid === 'tetrahedron') {
    const side = spec.side || 62;
    const h = (side * Math.sqrt(3)) / 2;
    const A = { x: cx, y: cy - h };
    const B = { x: cx - side / 2, y: cy };
    const C = { x: cx + side / 2, y: cy };
    const D = { x: cx - side, y: cy + h };
    const E = { x: cx, y: cy + h };
    const F = { x: cx + side, y: cy + h };
    [A, B, C, D, E, F].forEach((p) => expandBounds(bounds, p.x, p.y, 14));
    els.push(
      renderPolygonShape([A, F, D], shadeFill, th.outline, sw, false),
      renderLine(B, C, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(B, E, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(C, E, th.outline, HIDDEN_STROKE_WIDTH, true)
    );
    if (spec.showLabels !== false) {
      const names = spec.vertexNames || ['A', 'B', 'C', 'D', 'E', 'F'];
      const coords = [
        { p: A, dx: 0, dy: -12 },
        { p: B, dx: -12, dy: -2 },
        { p: C, dx: 12, dy: -2 },
        { p: D, dx: -12, dy: 8 },
        { p: E, dx: 0, dy: 14 },
        { p: F, dx: 12, dy: 8 }
      ];
      coords.forEach((c, i) => {
        if (names[i]) {
          els.push(renderMathText(names[i], c.p.x + c.dx, c.p.y + c.dy, { fontSize: 15, italic: true, fill: th.pointText }));
        }
      });
    }
  } else if (solid === 'octahedron') {
    const s = spec.side || 36;
    const h = (s * Math.sqrt(3)) / 2;
    const x0 = cx - s * 1.5;
    const y0 = cy - h * 0.5;
    // 중앙 6개 삼각형 띠 + 위 1개 + 아래 1개
    const row0 = [0, 1, 2, 3].map((i) => ({ x: x0 + i * s + s * 0.5, y: y0 }));
    const row1 = [0, 1, 2, 3].map((i) => ({ x: x0 + i * s, y: y0 + h }));
    const topPeak = { x: row0[3].x - s * 0.5, y: y0 - h };
    const botPeak = { x: row1[0].x + s * 0.5, y: y0 + 2 * h };
    const tris = [
      [row1[0], row0[0], row1[1]],
      [row0[0], row0[1], row1[1]],
      [row1[1], row0[1], row1[2]],
      [row0[1], row0[2], row1[2]],
      [row1[2], row0[2], row1[3]],
      [row0[2], row0[3], row1[3]],
      [row0[2], topPeak, row0[3]],
      [row1[0], row1[1], botPeak]
    ];
    tris.flat().forEach((p) => expandBounds(bounds, p.x, p.y, 10));
    tris.forEach((t) => els.push(renderPolygonShape(t, shadeFill, 'none', 0, false)));
    // 외곽 실선
    const outer = [row1[0], row0[0], row0[2], topPeak, row0[3], row1[3], row1[1], botPeak];
    els.push(renderPolygonShape(outer, 'none', th.outline, sw, false));
    // 내부 접는선
    [
      [row0[0], row1[1]], [row1[1], row0[1]], [row0[1], row1[2]],
      [row1[2], row0[2]], [row0[2], row1[3]], [row0[2], row0[3]], [row1[0], row1[1]]
    ].forEach(([p1, p2]) => els.push(renderLine(p1, p2, th.outline, HIDDEN_STROKE_WIDTH, true)));
  } else if (solid === 'dodecahedron') {
    const r = spec.radius || 24;
    const d2 = 2 * r * Math.cos(rad(36)); // 이웃한 두 면의 중심 거리
    const nums = spec.faceNumbers || [];
    const step = (p, ang) => ({ x: p.x + d2 * Math.cos(rad(ang)), y: p.y + d2 * Math.sin(rad(ang)) });
    const faces = [];
    const cL = { x: cx - 60, y: cy };
    faces.push({ c: cL, rot: -90, num: nums[5] });
    // 왼쪽 꽃: 가운데 면을 각 변에 대해 뒤집은 5개 면 (꼭짓점이 바깥을 향한다)
    for (let i = 0; i < 5; i++) {
      const ang = -54 + i * 72;
      faces.push({ c: step(cL, ang), rot: ang, num: nums[i] });
    }
    // 오른쪽 꽃: 왼쪽 꽃의 오른쪽 면(방향 18°)의 -18° 변에 이어 붙인다
    const q = step(faces[2].c, -18);
    const cR = step(q, 18);
    faces.push({ c: q, rot: 198, num: nums[7] });
    faces.push({ c: cR, rot: 18, num: nums[11] });
    const rest = [6, 8, 9, 10];
    let k = 0;
    for (let i = 0; i < 5; i++) {
      const ang = 54 + i * 72;
      const c = step(cR, ang);
      if (Math.hypot(c.x - q.x, c.y - q.y) < 1) continue;
      faces.push({ c, rot: ang, num: nums[rest[k++]] });
    }
    const edges = new Map();
    faces.forEach((f) => {
      const pts = [0, 1, 2, 3, 4].map((i) => {
        const a = rad(f.rot + i * 72);
        return { x: f.c.x + r * Math.cos(a), y: f.c.y + r * Math.sin(a) };
      });
      pts.forEach((p) => expandBounds(bounds, p.x, p.y, 8));
      els.push(renderPolygonShape(pts, shadeFill, 'none', 0, false));
      pts.forEach((p, i) => {
        const n = pts[(i + 1) % 5];
        const key = `${Math.round((p.x + n.x) / 2)},${Math.round((p.y + n.y) / 2)}`;
        if (edges.has(key)) edges.get(key).shared = true;
        else edges.set(key, { p, n, shared: false });
      });
    });
    // 접는 선은 점선, 바깥 둘레는 실선
    edges.forEach((e) => els.push(renderLine(e.p, e.n, th.outline, e.shared ? HIDDEN_STROKE_WIDTH : sw, e.shared)));
    faces.forEach((f) => {
      if (f.num != null) els.push(renderMathText(String(f.num), f.c.x, f.c.y, { fontSize: 13, fill: th.classifyLabel(String(f.num)) }));
    });
  } else if (solid === 'prism') {
    const w1 = spec.w1 || 36;
    const w2 = spec.w2 || 54;
    const w3 = spec.w3 || 36;
    const h = spec.heightPx || 68;
    const triH = spec.triHeight || 38;
    const x0 = cx - (w1 + w2 + w3) / 2;
    const yTop = cy - h / 2;
    const yBot = cy + h / 2;
    const x1 = x0 + w1;
    const x2 = x1 + w2;
    const x3 = x2 + w3;
    const apexX = x1 + (spec.apexOffset != null ? spec.apexOffset : w2 * 0.35);
    const Ptop = { x: apexX, y: yTop - triH };
    const Pbot = { x: apexX, y: yBot + triH };
    [
      { x: x0, y: yTop }, { x: x3, y: yBot }, Ptop, Pbot
    ].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    if (shadeFill !== 'none') {
      els.push(
        `<rect x="${fmt(x0)}" y="${fmt(yTop)}" width="${fmt(w1 + w2 + w3)}" height="${fmt(h)}" fill="${shadeFill}" />`,
        renderPolygonShape([{ x: x1, y: yTop }, Ptop, { x: x2, y: yTop }], shadeFill, 'none', 0, false),
        renderPolygonShape([{ x: x1, y: yBot }, Pbot, { x: x2, y: yBot }], shadeFill, 'none', 0, false)
      );
    }
    els.push(
      renderLine({ x: x0, y: yTop }, { x: x1, y: yTop }, th.outline, sw, false),
      renderLine({ x: x2, y: yTop }, { x: x3, y: yTop }, th.outline, sw, false),
      renderLine({ x: x0, y: yBot }, { x: x1, y: yBot }, th.outline, sw, false),
      renderLine({ x: x2, y: yBot }, { x: x3, y: yBot }, th.outline, sw, false),
      renderLine({ x: x0, y: yTop }, { x: x0, y: yBot }, th.outline, sw, false),
      renderLine({ x: x3, y: yTop }, { x: x3, y: yBot }, th.outline, sw, false),
      renderLine({ x: x1, y: yTop }, { x: x1, y: yBot }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: x2, y: yTop }, { x: x2, y: yBot }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: x1, y: yTop }, { x: x2, y: yTop }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: x1, y: yBot }, { x: x2, y: yBot }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: x1, y: yTop }, Ptop, th.outline, sw, false),
      renderLine({ x: x2, y: yTop }, Ptop, th.outline, sw, false),
      renderLine({ x: x1, y: yBot }, Pbot, th.outline, sw, false),
      renderLine({ x: x2, y: yBot }, Pbot, th.outline, sw, false)
    );
    if (spec.rightAngleTop) {
      els.push(renderRightAngle(Ptop, { x: x1, y: yTop }, { x: x2, y: yTop }, 8, th.rightAngle));
      els.push(renderRightAngle(Pbot, { x: x1, y: yBot }, { x: x2, y: yBot }, 8, th.rightAngle));
    }
    if (spec.topLeftLabel) els.push(renderCurvedDim({ x: x1, y: yTop }, Ptop, spec.topLeftLabel, -12, -12, bounds, th));
    if (spec.topRightLabel) els.push(renderCurvedDim(Ptop, { x: x2, y: yTop }, spec.topRightLabel, -12, -12, bounds, th));
    if (spec.baseLabel) els.push(renderCurvedDim({ x: x1, y: yTop }, { x: x2, y: yTop }, spec.baseLabel, 12, 12, bounds, th));
    if (spec.sideW1Label) els.push(renderCurvedDim({ x: x0, y: yTop }, { x: x1, y: yTop }, spec.sideW1Label, -12, -12, bounds, th));
    if (spec.sideW3Label) els.push(renderCurvedDim({ x: x2, y: yTop }, { x: x3, y: yTop }, spec.sideW3Label, -12, -12, bounds, th));
    if (spec.heightLabel) els.push(renderCurvedDim({ x: x3, y: yTop }, { x: x3, y: yBot }, spec.heightLabel, -16, -14, bounds, th));
  } else if (solid === 'pyramid') {
    const b = spec.baseSize || 42;
    const h = spec.slantHeight || 62;
    const xL = cx - b / 2;
    const xR = cx + b / 2;
    const yT = cy - b / 2;
    const yB = cy + b / 2;
    const PTop = { x: cx, y: yT - h };
    const PBot = { x: cx, y: yB + h };
    const PLeft = { x: xL - h, y: cy };
    const PRight = { x: xR + h, y: cy };
    [PTop, PBot, PLeft, PRight].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    if (spec.sheetLabel) {
      const sx0 = xL - h;
      const sy0 = yT - h;
      const sLen = b + 2 * h;
      els.push(
        `<rect x="${fmt(sx0)}" y="${fmt(sy0)}" width="${fmt(sLen)}" height="${fmt(sLen)}" fill="none" stroke="${th.outline}" stroke-width="1.3" stroke-dasharray="4,4" />`,
        renderCurvedDim({ x: sx0, y: sy0 + sLen }, { x: sx0 + sLen, y: sy0 + sLen }, spec.sheetLabel, 14, 12, bounds, th)
      );
    }
    const polyPts = [
      { x: xL, y: yT }, PTop, { x: xR, y: yT }, PRight,
      { x: xR, y: yB }, PBot, { x: xL, y: yB }, PLeft
    ];
    els.push(
      renderPolygonShape(polyPts, shadeFill, th.outline, sw, false),
      `<rect x="${fmt(xL)}" y="${fmt(yT)}" width="${fmt(b)}" height="${fmt(b)}" fill="none" stroke="${th.outline}" stroke-width="${HIDDEN_STROKE_WIDTH}" stroke-dasharray="4,4" />`
    );
    if (spec.baseLabel) {
      els.push(renderMathText(spec.baseLabel, cx, yT - 10, { fontSize: 14, fill: th.classifyLabel(spec.baseLabel) }));
    }
    if (spec.slantLabel) {
      const foot = { x: xR, y: cy };
      els.push(
        renderLine(foot, PRight, th.outline, 1.4, true),
        renderRightAngle(foot, { x: xR, y: yT }, PRight, 7, th.rightAngle),
        renderMathText(spec.slantLabel, (xR + PRight.x) / 2, cy + 12, { fontSize: 14, fill: th.classifyLabel(spec.slantLabel) })
      );
    }
    if (spec.ticks) {
      const col = th.getGroupColor(`ticks-${spec.ticks}`);
      els.push(
        renderTicks({ x: xL, y: yT }, PTop, spec.ticks, col),
        renderTicks({ x: xR, y: yT }, PTop, spec.ticks, col),
        renderTicks({ x: xL, y: yB }, PBot, spec.ticks, col),
        renderTicks({ x: xR, y: yB }, PBot, spec.ticks, col)
      );
    }
  } else if (solid === 'cylinder') {
    const rw = spec.rectWidth || 108;
    const rh = spec.rectHeight || 62;
    const cr = spec.circleRadius || 20;
    const xL = cx - rw / 2;
    const xR = cx + rw / 2;
    const yT = cy - rh / 2;
    const yB = cy + rh / 2;
    // 밑면 원은 옆면 가로 안에 둔다(범위 밖 값이면 원이 떨어져 잘림, 11/28)
    const inRect = (x) => Math.min(xR - cr, Math.max(xL + cr, x));
    const topCx = inRect(spec.topCx != null ? cx + spec.topCx : xL + rw * 0.35);
    const botCx = inRect(spec.botCx != null ? cx + spec.botCx : xL + rw * 0.65);
    expandBounds(bounds, xL, yT - 2 * cr, 10);
    expandBounds(bounds, xR, yB + 2 * cr, 10);

    els.push(
      `<rect x="${fmt(xL)}" y="${fmt(yT)}" width="${fmt(rw)}" height="${fmt(rh)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(topCx)}" cy="${fmt(yT - cr)}" r="${fmt(cr)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(botCx)}" cy="${fmt(yB + cr)}" r="${fmt(cr)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
    if (spec.pathType === 'diagonal') {
      els.push(renderLine({ x: xL, y: yB }, { x: xR, y: yT }, th.unknown, sw, false));
    } else if (spec.pathType === 'double') {
      const yM = cy;
      els.push(
        renderLine({ x: xL, y: yB }, { x: xR, y: yM }, th.unknown, sw, false),
        renderLine({ x: xL, y: yM }, { x: xR, y: yT }, th.unknown, sw, false)
      );
    } else if (spec.pathType === 'vshape') {
      els.push(
        renderLine({ x: xL, y: yB }, { x: cx, y: yT }, th.unknown, sw, false),
        renderLine({ x: cx, y: yT }, { x: xR, y: yB }, th.unknown, sw, false)
      );
    }
    if (spec.showCornerLabels) {
      els.push(
        renderMathText('B', xL - 10, yT, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('B', xR + 10, yT, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('A', xL - 10, yB, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('A', xR + 10, yB, { fontSize: 14, italic: true, fill: th.pointText })
      );
    }
    if (spec.widthLabel) { // 치수선은 가로 전체(아래 원 뒤로 지남), 글자는 원이 없는 쪽 가운데 (11/28 Flash 2차)
      const lx = botCx > cx ? (xL + botCx - cr) / 2 : (botCx + cr + xR) / 2, ly = yB + 18;
      expandBounds(bounds, lx, ly, 14);
      els.splice(1, 0, `<path d="M ${fmt(xL)} ${fmt(yB)} Q ${fmt(xL + 6)} ${fmt(ly)} ${fmt(xL + 22)} ${fmt(ly)} L ${fmt(xR - 22)} ${fmt(ly)} Q ${fmt(xR - 6)} ${fmt(ly)} ${fmt(xR)} ${fmt(yB)}" fill="none" stroke="${th.outline}" stroke-width="0.9" stroke-dasharray="4,3" />`);
      els.push(
        `<rect x="${fmt(lx - 24)}" y="${fmt(ly - 8)}" width="48" height="16" fill="#FFFFFF" />`,
        renderMathText(spec.widthLabel, lx, ly, { fontSize: 13, fill: th.pointText }));
    }
    if (spec.heightLabel) els.push(renderCurvedDim({ x: xR, y: yT }, { x: xR, y: yB }, spec.heightLabel, -14, -12, bounds, th));
  } else if (solid === 'cone') {
    const R = spec.slantPx || 82;
    const angleDeg = spec.angle || 120;
    const half = rad(angleDeg / 2);
    const O = { x: cx, y: cy - 30 };
    const A = { x: O.x + R * Math.cos(Math.PI / 2 + half), y: O.y + R * Math.sin(Math.PI / 2 + half) };
    const B = { x: O.x + R * Math.cos(Math.PI / 2 - half), y: O.y + R * Math.sin(Math.PI / 2 - half) };
    const rSmall = spec.baseRadiusPx || 24;
    const C = { x: O.x, y: O.y + R + rSmall };
    [O, A, B, { x: C.x, y: C.y + rSmall }].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    els.push(
      `<path d="M ${fmt(O.x)} ${fmt(O.y)} L ${fmt(A.x)} ${fmt(A.y)} A ${fmt(R)} ${fmt(R)} 0 ${angleDeg > 180 ? 1 : 0} 0 ${fmt(B.x)} ${fmt(B.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      `<circle cx="${fmt(C.x)}" cy="${fmt(C.y)}" r="${fmt(rSmall)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
    if (spec.angleLabel) {
      els.push(renderAngleArc(O, A, B, { label: spec.angleLabel, radius: 18, labelDistance: 30 }, bounds, th));
    }
    if (spec.slantLabel) {
      els.push(renderCurvedDim(O, B, spec.slantLabel, -14, -12, bounds, th));
    }
    if (spec.baseRadiusLabel) {
      els.push(
        `<circle cx="${fmt(C.x)}" cy="${fmt(C.y)}" r="2.2" fill="${th.pointText}" />`,
        renderLine(C, { x: C.x + rSmall, y: C.y }, th.outline, 1.3, false),
        renderCurvedDim(C, { x: C.x + rSmall, y: C.y }, spec.baseRadiusLabel, 12, 12, bounds, th)
      );
    }
  } else if (solid === 'frustum') {
    const rIn = spec.innerSlantPx || 66;
    const rOut = spec.outerSlantPx || 114;
    const angleDeg = spec.angle || 135;
    const half = rad(angleDeg / 2);
    const O = { x: cx, y: cy - 35 };
    const aL = Math.PI / 2 + half;
    const aR = Math.PI / 2 - half;
    const A = { x: O.x + rIn * Math.cos(aL), y: O.y + rIn * Math.sin(aL) };
    const D = { x: O.x + rIn * Math.cos(aR), y: O.y + rIn * Math.sin(aR) };
    const B = { x: O.x + rOut * Math.cos(aL), y: O.y + rOut * Math.sin(aL) };
    const C = { x: O.x + rOut * Math.cos(aR), y: O.y + rOut * Math.sin(aR) };
    const rTop = spec.topCirclePx || 19;
    const rBot = spec.botCirclePx || 32;
    const cTop = { x: O.x, y: O.y + rIn - rTop };
    const cBot = { x: O.x, y: O.y + rOut + rBot };
    [O, B, C, { x: cBot.x, y: cBot.y + rBot }].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    els.push(
      `<path d="M ${fmt(A.x)} ${fmt(A.y)} L ${fmt(B.x)} ${fmt(B.y)} A ${fmt(rOut)} ${fmt(rOut)} 0 0 0 ${fmt(C.x)} ${fmt(C.y)} L ${fmt(D.x)} ${fmt(D.y)} A ${fmt(rIn)} ${fmt(rIn)} 0 0 1 ${fmt(A.x)} ${fmt(A.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      `<circle cx="${fmt(cTop.x)}" cy="${fmt(cTop.y)}" r="${fmt(rTop)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(cBot.x)}" cy="${fmt(cBot.y)}" r="${fmt(rBot)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderLine(O, A, th.outline, 1.3, true),
      renderLine(O, D, th.outline, 1.3, true)
    );
    if (spec.angleLabel) {
      els.push(renderAngleArc(O, A, D, { label: spec.angleLabel, radius: 10, labelDistance: 20 }, bounds, th));
    }
    if (spec.innerSlantLabel) {
      els.push(renderCurvedDim(O, D, spec.innerSlantLabel, -12, -12, bounds, th));
    }
    if (spec.outerSlantLabel) {
      els.push(renderCurvedDim(D, C, spec.outerSlantLabel, -12, -12, bounds, th));
    }
    if (spec.topRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cTop.x)}" cy="${fmt(cTop.y)}" r="2" fill="${th.pointText}" />`,
        renderLine(cTop, { x: cTop.x + rTop, y: cTop.y }, th.outline, 1.3, true),
        renderMathText(spec.topRadiusLabel, cTop.x + rTop * 0.45, cTop.y - 7, { fontSize: 14, fill: th.classifyLabel(spec.topRadiusLabel) })
      );
    }
    if (spec.botRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cBot.x)}" cy="${fmt(cBot.y)}" r="2" fill="${th.pointText}" />`,
        renderLine(cBot, { x: cBot.x + rBot, y: cBot.y }, th.outline, 1.3, false),
        renderMathText(spec.botRadiusLabel, cBot.x + rBot * 0.5, cBot.y + 12, { fontSize: 14, fill: th.classifyLabel(spec.botRadiusLabel) })
      );
    }
    if (spec.showCornerLabels) {
      els.push(
        renderMathText('A', A.x - 10, A.y - 8, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('B', B.x - 10, B.y + 10, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('C', C.x + 10, C.y + 10, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('D', D.x + 10, D.y - 8, { fontSize: 14, italic: true, fill: th.pointText })
      );
    }
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 5. 단면 / 투상도 도구 (원뿔 절단선, 단면 모양, 위/앞에서 본 모양 투상도)
 */
function drawCrossSection(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];
  const mode = spec.mode || 'sectionShape';
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);

  if (mode === 'sectionShape') {
    const shape = spec.shape || 'circle';
    if (shape === 'circle') {
      const r = spec.radius || 46;
      expandBounds(bounds, cx - r, cy - r, 10);
      expandBounds(bounds, cx + r, cy + r, 10);
      els.push(`<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`);
      if (spec.radiusLabel) {
        els.push(
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.4" fill="${th.pointText}" />`,
          renderLine({ x: cx, y: cy }, { x: cx + r, y: cy }, th.outline, 1.5, false),
          renderCurvedDim({ x: cx, y: cy }, { x: cx + r, y: cy }, spec.radiusLabel, 13, 12, bounds, th)
        );
      }
    } else if (shape === 'annulus') {
      const rOut = spec.outerRadius || 48;
      const rIn = spec.innerRadius || 20;
      expandBounds(bounds, cx - rOut, cy - rOut, 10);
      expandBounds(bounds, cx + rOut, cy + rOut, 10);
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(rOut)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
        `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(rIn)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`
      );
    } else if (shape === 'ellipse') {
      const rx = spec.rx || 52;
      const ry = spec.ry || 26;
      expandBounds(bounds, cx - rx, cy - ry, 10);
      expandBounds(bounds, cx + rx, cy + ry, 10);
      els.push(`<ellipse cx="${fmt(cx)}" cy="${fmt(cy)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" transform="rotate(${spec.rotate || -22} ${fmt(cx)} ${fmt(cy)})" />`);
    } else if (shape === 'rectangle' || shape === 'square') {
      const w = spec.width || 80;
      const h = spec.height || (shape === 'square' ? 80 : 60);
      const x0 = cx - w / 2;
      const y0 = cy - h / 2;
      const TL = { x: x0, y: y0 };
      const TR = { x: x0 + w, y: y0 };
      const BR = { x: x0 + w, y: y0 + h };
      const BL = { x: x0, y: y0 + h };
      [TL, BR].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
      els.push(
        `<rect x="${fmt(x0)}" y="${fmt(y0)}" width="${fmt(w)}" height="${fmt(h)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
        renderRightAngle(TL, TR, BL, 8, th.rightAngle),
        renderRightAngle(TR, TL, BR, 8, th.rightAngle),
        renderRightAngle(BL, TL, BR, 8, th.rightAngle),
        renderRightAngle(BR, TR, BL, 8, th.rightAngle)
      );
      if (spec.widthLabel) els.push(renderCurvedDim(BL, BR, spec.widthLabel, 14, 12, bounds, th));
      if (spec.heightLabel) els.push(renderCurvedDim(TR, BR, spec.heightLabel, -16, -14, bounds, th));
    } else if (shape === 'trapezoidWithHole') {
      const wTop = 34;
      const wBot = 92;
      const h = 76;
      const g = 14;
      expandBounds(bounds, cx - wBot / 2, cy - h / 2, 10);
      expandBounds(bounds, cx + wBot / 2, cy + h / 2, 10);
      els.push(
        renderPolygonShape([{ x: cx - wTop / 2, y: cy - h / 2 }, { x: cx - g / 2, y: cy - h / 2 }, { x: cx - g / 2, y: cy + h / 2 }, { x: cx - wBot / 2, y: cy + h / 2 }], shadeFill, th.outline, sw, false),
        renderPolygonShape([{ x: cx + g / 2, y: cy - h / 2 }, { x: cx + wTop / 2, y: cy - h / 2 }, { x: cx + wBot / 2, y: cy + h / 2 }, { x: cx + g / 2, y: cy + h / 2 }], shadeFill, th.outline, sw, false),
        renderLine({ x: cx - g / 2, y: cy - h / 2 }, { x: cx + g / 2, y: cy - h / 2 }, th.outline, 1.3, true),
        renderLine({ x: cx - g / 2, y: cy + h / 2 }, { x: cx + g / 2, y: cy + h / 2 }, th.outline, 1.3, true)
      );
    } else if (shape === 'arch') {
      const w = spec.width || 72;
      const h = spec.height || 66;
      expandBounds(bounds, cx - w / 2, cy - h / 2, 10);
      expandBounds(bounds, cx + w / 2, cy + h / 2, 10);
      els.push(
        `<path d="M ${fmt(cx - w / 2)} ${fmt(cy + h / 2)} Q ${fmt(cx)} ${fmt(cy - h * 1.1)} ${fmt(cx + w / 2)} ${fmt(cy + h / 2)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`
      );
    } else if (shape === 'hourglass') {
      const w = 70;
      const h = 84;
      expandBounds(bounds, cx - w / 2, cy - h / 2, 10);
      expandBounds(bounds, cx + w / 2, cy + h / 2, 10);
      els.push(
        renderPolygonShape([
          { x: cx - w / 2, y: cy - h / 2 },
          { x: cx + w / 2, y: cy - h / 2 },
          { x: cx + 10, y: cy },
          { x: cx + w / 2, y: cy + h / 2 },
          { x: cx - w / 2, y: cy + h / 2 },
          { x: cx - 10, y: cy }
        ], shadeFill, th.outline, sw, false)
      );
    } else if (shape === 'triangle') {
      const b = spec.width || 84;
      const h = spec.height || 74;
      const T = { x: cx, y: cy - h / 2 };
      const BL = { x: cx - b / 2, y: cy + h / 2 };
      const BR = { x: cx + b / 2, y: cy + h / 2 };
      [T, BL, BR].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
      els.push(renderPolygonShape([T, BR, BL], shadeFill, th.outline, sw, false));
      if (spec.baseLabel) els.push(renderCurvedDim(BL, BR, spec.baseLabel, 14, 12, bounds, th));
      if (spec.heightLabel) {
        const H = { x: cx, y: cy + h / 2 };
        els.push(
          renderLine(T, H, th.outline, 1.3, true),
          renderRightAngle(H, T, BR, 8, th.rightAngle),
          renderCurvedDim(T, H, spec.heightLabel, -14, -12, bounds, th)
        );
      }
    } else if (shape === 'trapezoid') {
      const wt = spec.topWidth || 48;
      const wb = spec.botWidth || 88;
      const h = spec.height || 64;
      const TL = { x: cx - wt / 2, y: cy - h / 2 };
      const TR = { x: cx + wt / 2, y: cy - h / 2 };
      const BR = { x: cx + wb / 2, y: cy + h / 2 };
      const BL = { x: cx - wb / 2, y: cy + h / 2 };
      [TL, TR, BR, BL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
      els.push(renderPolygonShape([TL, TR, BR, BL], shadeFill, th.outline, sw, false));
      if (spec.topLabel) els.push(renderCurvedDim(TL, TR, spec.topLabel, -12, -12, bounds, th));
      if (spec.botLabel) els.push(renderCurvedDim(BL, BR, spec.botLabel, 14, 12, bounds, th));
      if (spec.heightLabel) {
        const H = { x: TL.x, y: BL.y };
        els.push(
          renderLine(TL, H, th.outline, 1.3, true),
          renderRightAngle(H, TL, BR, 8, th.rightAngle),
          renderCurvedDim(TL, H, spec.heightLabel, -14, -12, bounds, th)
        );
      }
    }
  } else if (mode === 'cutCone') {
    const rx = 56;
    const ry = 16;
    const h = 98;
    const apex = { x: cx, y: cy - h / 2 };
    const botY = cy + h / 2;
    expandBounds(bounds, cx - rx - 22, apex.y - 24, 10);
    expandBounds(bounds, cx + rx + 22, botY + ry + 18, 10);
    els.push(
      `<path d="M ${fmt(apex.x)} ${fmt(apex.y)} L ${fmt(cx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx - rx)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`,
      renderEllipseArc(cx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rx, ry, false, th.outline, sw, false),
      renderLine(apex, { x: cx - rx, y: botY }, th.outline, sw, false),
      renderLine(apex, { x: cx + rx, y: botY }, th.outline, sw, false),
      // 절단선들
      renderLine({ x: cx, y: apex.y - 16 }, { x: cx, y: botY + 24 }, th.outline, 1.5, false),
      renderLine({ x: cx + 28, y: apex.y - 16 }, { x: cx + 28, y: botY + 24 }, th.outline, 1.5, false),
      renderLine({ x: cx - rx - 16, y: cy - 6 }, { x: cx + rx + 16, y: cy - 6 }, th.outline, 1.5, false),
      renderLine({ x: cx - rx - 12, y: cy + 8 }, { x: cx + rx + 10, y: cy - 34 }, th.outline, 1.5, false),
      renderLine({ x: cx - rx + 6, y: botY + 18 }, { x: cx + rx + 14, y: cy - 18 }, th.outline, 1.5, false)
    );
  } else if (mode === 'orthographic') {
    // 위에서 본 모양 + 앞에서 본 모양 (No. 120)
    const w = spec.widthPx || 100;
    const d = spec.depthPx || 60;
    const h = spec.heightPx || 40;
    const cutR = spec.cutRadiusPx || 30;
    const x1 = cx - w - 18;
    const y1 = cy - d / 2;
    const x2 = cx + 18;
    const y2 = cy - h / 2;
    expandBounds(bounds, x1, y1, 14);
    expandBounds(bounds, x2 + w, y1 + d + 24, 14);

    // 위에서 본 모양 (반원 파인 직사각형)
    const notchL = x1 + (w - 2 * cutR) / 2;
    const notchR = notchL + 2 * cutR;
    els.push(
      `<path d="M ${fmt(x1)} ${fmt(y1)} L ${fmt(x1 + w)} ${fmt(y1)} L ${fmt(x1 + w)} ${fmt(y1 + d)} L ${fmt(notchR)} ${fmt(y1 + d)} A ${fmt(cutR)} ${fmt(cutR)} 0 0 0 ${fmt(notchL)} ${fmt(y1 + d)} L ${fmt(x1)} ${fmt(y1 + d)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      renderLine({ x: notchL, y: y1 + d }, { x: notchR, y: y1 + d }, th.outline, 1.3, true),
      // 앞에서 본 모양
      `<rect x="${fmt(x2)}" y="${fmt(y2)}" width="${fmt(w)}" height="${fmt(h)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
    if (spec.topLabel) els.push(renderCurvedDim({ x: x1, y: y1 }, { x: x1 + w, y: y1 }, spec.topLabel, -12, -12, bounds, th));
    if (spec.depthLabel) els.push(renderCurvedDim({ x: x1, y: y1 }, { x: x1, y: y1 + d }, spec.depthLabel, 14, 12, bounds, th));
    if (spec.shoulderLabel) {
      els.push(
        renderMathText(spec.shoulderLabel, (x1 + notchL) / 2, y1 + d - 10, { fontSize: 13, fill: th.classifyLabel(spec.shoulderLabel) }),
        renderMathText(spec.shoulderLabel, (notchR + x1 + w) / 2, y1 + d - 10, { fontSize: 13, fill: th.classifyLabel(spec.shoulderLabel) })
      );
    }
    if (spec.frontWidthLabel) els.push(renderCurvedDim({ x: x2, y: y2 }, { x: x2 + w, y: y2 }, spec.frontWidthLabel, -12, -12, bounds, th));
    if (spec.heightLabel) els.push(renderCurvedDim({ x: x2, y: y2 }, { x: x2, y: y2 + h }, spec.heightLabel, 14, 12, bounds, th));
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 6. 특수 복합 입체도형 도구
 */
function drawCompositeSolid(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];
  const preset = spec.preset || 'cubeWithHole';
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);

  if (preset === 'cubeWithHole') {
    const w = spec.width || 98;
    const d = spec.depth || 64;
    const h = spec.height || 54;
    const dx = 32;
    const dy = -22;
    const FTL = { x: cx - w / 2 - dx / 2, y: cy - h / 2 - dy / 2 };
    const FTR = { x: FTL.x + w, y: FTL.y };
    const FBR = { x: FTR.x, y: FTR.y + h };
    const FBL = { x: FTL.x, y: FTL.y + h };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    const BBL = { x: FBL.x + dx, y: FBL.y + dy };
    void d;
    [FBL, FBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    if (shadeFill !== 'none') {
      els.push(
        renderPolygonShape([FTL, FTR, FBR, FBL], shadeFill, 'none', 0, false),
        renderPolygonShape([FTL, BTL, BTR, FTR], shadeFill, 'none', 0, false),
        renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, 'none', 0, false)
      );
    }
    const topC = { x: (FTL.x + BTR.x) / 2, y: (FTL.y + BTR.y) / 2 };
    const botC = { x: topC.x, y: topC.y + h };
    const rx = spec.holeRadius || 16;
    const ry = Math.round(rx * 0.42);
    els.push(
      renderLine(BTL, BBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, FBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, BBR, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderPolygonShape([FTL, FTR, FBR, FBL], 'none', th.outline, sw, false),
      renderLine(FTL, BTL, th.outline, sw, false),
      renderLine(FTR, BTR, th.outline, sw, false),
      renderLine(FBR, BBR, th.outline, sw, false),
      renderLine(BTL, BTR, th.outline, sw, false),
      renderLine(BTR, BBR, th.outline, sw, false),
      `<ellipse cx="${fmt(topC.x)}" cy="${fmt(topC.y)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<ellipse cx="${fmt(botC.x)}" cy="${fmt(botC.y)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="none" stroke="${th.outline}" stroke-width="${HIDDEN_STROKE_WIDTH}" stroke-dasharray="4,4" />`,
      renderLine({ x: topC.x - rx, y: topC.y }, { x: botC.x - rx, y: botC.y }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: topC.x + rx, y: topC.y }, { x: botC.x + rx, y: botC.y }, th.outline, HIDDEN_STROKE_WIDTH, true)
    );
    if (spec.holeRadiusLabel) {
      els.push(
        `<circle cx="${fmt(topC.x)}" cy="${fmt(topC.y)}" r="2" fill="${th.pointText}" />`,
        renderLine(topC, { x: topC.x + rx, y: topC.y }, th.outline, 1.3, false),
        renderCurvedDim(topC, { x: topC.x - 16, y: topC.y - 26 }, spec.holeRadiusLabel, 0, -4, bounds, th)
      );
    }
    if (spec.widthLabel) els.push(renderCurvedDim(BTL, BTR, spec.widthLabel, -14, -12, bounds, th));
    if (spec.depthLabel) els.push(renderCurvedDim(FTL, BTL, spec.depthLabel, 14, 14, bounds, th));
    if (spec.heightLabel) els.push(renderCurvedDim(BTR, BBR, spec.heightLabel, -14, -12, bounds, th));
  } else if (preset === 'cubeWithSquareHoles') {
    const s = 92;
    const dx = 30;
    const dy = -22;
    const FTL = { x: cx - s / 2 - dx / 2, y: cy - s / 2 - dy / 2 };
    const FTR = { x: FTL.x + s, y: FTL.y };
    const FBR = { x: FTR.x, y: FTR.y + s };
    const FBL = { x: FTL.x, y: FTL.y + s };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    [FBL, FBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    els.push(
      renderPolygonShape([FTL, FTR, FBR, FBL], shadeFill, th.outline, sw, false),
      renderPolygonShape([FTL, BTL, BTR, FTR], shadeFill, th.outline, sw, false),
      renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, th.outline, sw, false)
    );
    // 앞면, 윗면, 옆면 정사각형 구멍
    const hs = 28;
    const fx = FTL.x + (s - hs) / 2;
    const fy = FTL.y + (s - hs) / 2;
    els.push(
      `<rect x="${fmt(fx)}" y="${fmt(fy)}" width="${fmt(hs)}" height="${fmt(hs)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderLine({ x: fx + hs * 0.4, y: fy }, { x: fx + hs * 0.4, y: fy + hs * 0.6 }, th.outline, 1.2, false),
      renderLine({ x: fx + hs * 0.4, y: fy + hs * 0.6 }, { x: fx + hs, y: fy + hs * 0.6 }, th.outline, 1.2, false),
      renderLine({ x: fx, y: fy + hs }, { x: fx + hs * 0.4, y: fy + hs * 0.6 }, th.outline, 1.2, false)
    );
    // 윗면 구멍
    const tC = { x: (FTL.x + BTR.x) / 2, y: (FTL.y + BTR.y) / 2 };
    const hw = 14;
    const hdx = 8;
    const hdy = -6;
    const tPts = [
      { x: tC.x - hw - hdx / 2, y: tC.y - hdy / 2 },
      { x: tC.x + hw - hdx / 2, y: tC.y - hdy / 2 },
      { x: tC.x + hw + hdx / 2, y: tC.y + hdy / 2 },
      { x: tC.x - hw + hdx / 2, y: tC.y + hdy / 2 }
    ];
    els.push(renderPolygonShape(tPts, '#FFFFFF', th.outline, sw, false));
    // 옆면 구멍
    const rC = { x: (FTR.x + BBR.x) / 2, y: (FTR.y + BBR.y) / 2 };
    const rPts = [
      { x: rC.x - hdx / 2, y: rC.y - 14 - hdy / 2 },
      { x: rC.x + hdx / 2, y: rC.y - 14 + hdy / 2 },
      { x: rC.x + hdx / 2, y: rC.y + 14 + hdy / 2 },
      { x: rC.x - hdx / 2, y: rC.y + 14 - hdy / 2 }
    ];
    els.push(renderPolygonShape(rPts, '#FFFFFF', th.outline, sw, false));

    if (spec.sideLabel) els.push(renderCurvedDim(BTR, BBR, spec.sideLabel, -16, -14, bounds, th));
    if (spec.holeLabel) {
      els.push(renderCurvedDim({ x: tPts[0].x, y: tPts[0].y }, { x: tPts[0].x - 16, y: tPts[0].y }, spec.holeLabel, -10, -10, bounds, th));
    }
  } else if (preset === 'cubeCornerCut') {
    const s = 92;
    const dx = 32;
    const dy = -24;
    const FTL = { x: cx - s / 2 - dx / 2, y: cy - s / 2 - dy / 2 };
    const FTR = { x: FTL.x + s, y: FTL.y };
    const FBR = { x: FTR.x, y: FTR.y + s };
    const FBL = { x: FTL.x, y: FTL.y + s };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    const BBL = { x: FBL.x + dx, y: FBL.y + dy };
    [FBL, FBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    const P1 = { x: FTL.x, y: FTL.y + 42 };
    const P2 = { x: FTL.x + 36, y: FTL.y };
    const P3 = { x: FTL.x + dx * 0.4, y: FTL.y + dy * 0.4 };

    els.push(
      renderPolygonShape([P1, P2, FTR, FBR, FBL], shadeFill, 'none', 0, false),
      renderPolygonShape([P2, P3, BTL, BTR, FTR], shadeFill, 'none', 0, false),
      renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, 'none', 0, false),
      renderPolygonShape([P1, P2, P3], th.isColor ? '#93c5fd' : '#E2E8F0', th.outline, sw, false),
      renderLine(BTL, BBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, FBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, BBR, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(P1, FTL, th.outline, 1.3, true),
      renderLine(P2, FTL, th.outline, 1.3, true),
      renderLine(P3, FTL, th.outline, 1.3, true),
      renderLine(P1, FBL, th.outline, sw, false),
      renderLine(FBL, FBR, th.outline, sw, false),
      renderLine(FBR, FTR, th.outline, sw, false),
      renderLine(FTR, P2, th.outline, sw, false),
      renderLine(P3, BTL, th.outline, sw, false),
      renderLine(BTL, BTR, th.outline, sw, false),
      renderLine(BTR, FTR, th.outline, sw, false),
      renderLine(BTR, BBR, th.outline, sw, false),
      renderLine(FBR, BBR, th.outline, sw, false)
    );
    if (spec.sideLabel) els.push(renderCurvedDim(FBL, FBR, spec.sideLabel, 14, 12, bounds, th));
    if (spec.cutXLabel) els.push(renderCurvedDim(FBL, P1, spec.cutXLabel, 14, 14, bounds, th));
    if (spec.cutYLabel) els.push(renderCurvedDim(P2, FTR, spec.cutYLabel, -12, -10, bounds, th));
    if (spec.cutZLabel) els.push(renderCurvedDim(P3, BTL, spec.cutZLabel, -10, -10, bounds, th));
  } else if (preset === 'cubeSectionBGD') {
    const s = 92;
    const dx = 32;
    const dy = -24;
    const B = { x: cx - s / 2 - dx / 2, y: cy - s / 2 - dy / 2 };
    const C = { x: B.x + s, y: B.y };
    const G = { x: C.x, y: C.y + s };
    const F = { x: B.x, y: B.y + s };
    const A = { x: B.x + dx, y: B.y + dy };
    const D = { x: C.x + dx, y: C.y + dy };
    const H = { x: G.x + dx, y: G.y + dy };
    const E = { x: F.x + dx, y: F.y + dy };
    [F, G, D, A].forEach((p) => expandBounds(bounds, p.x, p.y, 16));

    els.push(
      renderPolygonShape([B, G, D], shadeFill, th.outline, sw, false),
      renderLine(A, E, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(E, F, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(E, H, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(B, F, th.outline, sw, false),
      renderLine(F, G, th.outline, sw, false),
      renderLine(G, C, th.outline, sw, false),
      renderLine(B, C, th.outline, sw, false),
      renderLine(A, B, th.outline, sw, false),
      renderLine(A, D, th.outline, sw, false),
      renderLine(C, D, th.outline, sw, false),
      renderLine(D, H, th.outline, sw, false),
      renderLine(G, H, th.outline, sw, false),
      renderMathText('A', A.x - 10, A.y - 6, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('B', B.x - 12, B.y, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('C', C.x - 10, C.y + 12, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('D', D.x + 10, D.y - 6, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('E', E.x - 10, E.y, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('F', F.x - 12, F.y + 6, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('G', G.x + 4, G.y + 14, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('H', H.x + 12, H.y + 4, { fontSize: 14, italic: true, fill: th.pointText })
    );
  } else if (preset === 'cubeInnerPyramid') {
    const s = 92;
    const dx = 32;
    const dy = -24;
    const FTL = { x: cx - s / 2 - dx / 2, y: cy - s / 2 - dy / 2 };
    const FTR = { x: FTL.x + s, y: FTL.y };
    const FBR = { x: FTR.x, y: FTR.y + s };
    const FBL = { x: FTL.x, y: FTL.y + s };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    const BBL = { x: FBL.x + dx, y: FBL.y + dy };
    [FBL, FBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    const M1 = { x: (FTL.x + BTL.x) / 2, y: (FTL.y + BTL.y) / 2 };
    const M2 = { x: (FTL.x + FTR.x) / 2, y: (FTL.y + FTR.y) / 2 };
    const M3 = { x: (FTR.x + BTR.x) / 2, y: (FTR.y + BTR.y) / 2 };
    const M4 = { x: (BTL.x + BTR.x) / 2, y: (BTL.y + BTR.y) / 2 };
    const Apex = { x: (FBL.x + BBR.x) / 2, y: (FBL.y + BBR.y) / 2 };

    els.push(
      renderPolygonShape([M1, M2, M3, M4], shadeFill, th.outline, sw, false),
      renderPolygonShape([M1, M2, Apex], shadeFill, th.outline, sw, false),
      renderPolygonShape([M2, M3, Apex], th.isColor ? '#93c5fd' : '#CBD5E1', th.outline, sw, false),
      renderLine(M4, Apex, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BTL, BBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, FBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, BBR, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(FBL, BBR, th.outline, 1.2, true),
      renderLine(BBL, FBR, th.outline, 1.2, true),
      renderPolygonShape([FTL, FTR, FBR, FBL], 'none', th.outline, sw, false),
      renderLine(FTL, BTL, th.outline, sw, false),
      renderLine(FTR, BTR, th.outline, sw, false),
      renderLine(FBR, BBR, th.outline, sw, false),
      renderLine(BTL, BTR, th.outline, sw, false),
      renderLine(BTR, BBR, th.outline, sw, false)
    );
    if (spec.sideLabel) els.push(renderCurvedDim(BTL, BTR, spec.sideLabel, -14, -12, bounds, th));
  } else if (preset === 'tiltedCuboidWater') {
    const w = 96;
    const h = 84;
    const dx = 28;
    const dy = -18;
    const O = { x: cx - 35, y: cy + 45 };
    const P1 = { x: O.x + w * 0.94, y: O.y + 18 };
    const P2 = { x: O.x + dx, y: O.y + dy };
    const P3 = { x: P1.x + dx, y: P1.y + dy };
    const T0 = { x: O.x + 22, y: O.y - h };
    const T1 = { x: P1.x + 22, y: P1.y - h };
    const T2 = { x: P2.x + 22, y: P2.y - h };
    const T3 = { x: P3.x + 22, y: P3.y - h };
    const W1 = { x: P1.x + 7, y: P1.y - 26 };
    const W3 = { x: P3.x + 7, y: P3.y - 26 };
    [O, P1, P3, T0, T3].forEach((p) => expandBounds(bounds, p.x, p.y, 14));

    const waterFill = th.resolveFill('water', null);
    els.push(
      renderPolygonShape([O, P1, W1], waterFill, 'none', 0, false),
      renderPolygonShape([O, P1, P3, P2], waterFill, 'none', 0, false),
      renderPolygonShape([O, W1, W3, P2], th.isColor ? '#bfdbfe' : '#E2E8F0', 'none', 0, false),
      renderLine(O, P2, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(P2, T2, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(P2, P3, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(O, P3, th.outline, 1.3, true),
      renderLine(O, P1, th.outline, sw, false),
      renderLine(P1, P3, th.outline, sw, false),
      renderLine(O, T0, th.outline, sw, false),
      renderLine(P1, T1, th.outline, sw, false),
      renderLine(P3, T3, th.outline, sw, false),
      renderPolygonShape([T0, T1, T3, T2], 'none', th.outline, sw, false),
      renderLine(O, W1, th.outline, 1.6, false),
      renderLine(W1, W3, th.outline, 1.6, false),
      renderLine(W3, P2, th.outline, 1.4, true)
    );
    if (spec.lenLabel) els.push(renderCurvedDim(O, P1, spec.lenLabel, 12, 12, bounds, th));
    if (spec.depthLabel) els.push(renderCurvedDim(P1, P3, spec.depthLabel, 12, 12, bounds, th));
    if (spec.waterHeightLabel) els.push(renderCurvedDim(P3, W3, spec.waterHeightLabel, -14, -12, bounds, th));
  } else if (preset === 'houseRoof') {
    const w = 72;
    const h = 76;
    const dx = 28;
    const dy = -18;
    const FBL = { x: cx - w / 2 - dx / 2, y: cy + h / 2 + 12 };
    const FBR = { x: FBL.x + w, y: FBL.y };
    const FTR = { x: FBR.x, y: FBR.y - h };
    const FTL = { x: FBL.x, y: FBL.y - h };
    const BBL = { x: FBL.x + dx, y: FBL.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const Apex = { x: (FTL.x + BTR.x) / 2, y: BTL.y - 34 };
    [FBL, FBR, BBR, Apex].forEach((p) => expandBounds(bounds, p.x, p.y, 14));

    els.push(
      renderPolygonShape([FTL, FTR, FBR, FBL], shadeFill, 'none', 0, false),
      renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, 'none', 0, false),
      renderPolygonShape([Apex, FTL, FTR], shadeFill, 'none', 0, false),
      renderPolygonShape([Apex, FTR, BTR], shadeFill, 'none', 0, false),
      renderLine(BTL, BBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, FBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, BBR, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(Apex, BTL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderPolygonShape([FTL, FTR, FBR, FBL], 'none', th.outline, sw, false),
      renderLine(FTR, BTR, th.outline, sw, false),
      renderLine(FBR, BBR, th.outline, sw, false),
      renderLine(BTR, BBR, th.outline, sw, false),
      renderLine(Apex, FTL, th.outline, sw, false),
      renderLine(Apex, FTR, th.outline, sw, false),
      renderLine(Apex, BTR, th.outline, sw, false)
    );
    const foot = { x: (FTR.x + BTR.x) / 2, y: (FTR.y + BTR.y) / 2 };
    els.push(
      renderLine(Apex, foot, th.outline, 1.4, false),
      renderRightAngle(foot, Apex, BTR, 7, th.rightAngle)
    );
    if (spec.baseLabel) {
      els.push(
        renderCurvedDim(FBL, FBR, spec.baseLabel, 14, 12, bounds, th),
        renderCurvedDim(FBR, BBR, spec.baseLabel, 14, 12, bounds, th)
      );
    }
    if (spec.heightLabel) els.push(renderCurvedDim(BTR, BBR, spec.heightLabel, -16, -14, bounds, th));
    if (spec.slantLabel) els.push(renderCurvedDim(Apex, foot, spec.slantLabel, -16, -14, bounds, th));
  } else if (preset === 'boxWithCylinders') {
    const w = 112;
    const d = 44;
    const h = 46;
    const dx = 30;
    const dy = -20;
    const FTL = { x: cx - w / 2 - dx / 2, y: cy - h / 2 - dy / 2 };
    const FTR = { x: FTL.x + w, y: FTL.y };
    const FBR = { x: FTR.x, y: FTR.y + h };
    const FBL = { x: FTL.x, y: FTL.y + h };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    void d;
    [FBL, FBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    const c1Top = { x: FTL.x + w * 0.25 + dx * 0.5, y: FTL.y + dy * 0.5 };
    const c2Top = { x: FTL.x + w * 0.75 + dx * 0.5, y: FTL.y + dy * 0.5 };
    const rx = w * 0.24;
    const ry = 10;
    els.push(
      renderPolygonShape([FTL, FTR, FBR, FBL], shadeFill, th.outline, sw, false),
      renderPolygonShape([FTL, BTL, BTR, FTR], shadeFill, th.outline, sw, false),
      renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, th.outline, sw, false),
      `<ellipse cx="${fmt(c1Top.x)}" cy="${fmt(c1Top.y)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<ellipse cx="${fmt(c2Top.x)}" cy="${fmt(c2Top.y)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(c1Top.x, c1Top.y + h, rx, ry, false, th.outline, 1.3, true),
      renderEllipseArc(c2Top.x, c2Top.y + h, rx, ry, false, th.outline, 1.3, true)
    );
  } else if (preset === 'roller') {
    const rx = 18;
    const ry = 26;
    const len = 84;
    const xL = cx - len / 2;
    const xR = cx + len / 2;
    const yC = cy + 28;
    expandBounds(bounds, xL - rx, cy - 60, 14);
    expandBounds(bounds, xR + 28, yC + ry, 14);
    els.push(
      `<rect x="${fmt(xL)}" y="${fmt(cy - 52)}" width="${fmt(len)}" height="72" fill="${shadeFill}" stroke="none" />`,
      `<ellipse cx="${fmt(xL)}" cy="${fmt(yC)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderLine({ x: xL, y: yC - ry }, { x: xR, y: yC - ry }, th.outline, sw, false),
      renderLine({ x: xL, y: yC + ry }, { x: xR, y: yC + ry }, th.outline, sw, false),
      `<path d="M ${fmt(xR)} ${fmt(yC - ry)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(xR)} ${fmt(yC + ry)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<polyline points="${fmt(xR + rx)},${fmt(yC)} ${fmt(xR + rx + 14)},${fmt(yC)} ${fmt(xR + rx + 14)},${fmt(yC + 38)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`
    );
    if (spec.radiusLabel) {
      els.push(
        `<circle cx="${fmt(xL)}" cy="${fmt(yC)}" r="2.2" fill="${th.pointText}" />`,
        renderLine({ x: xL, y: yC }, { x: xL, y: yC - ry }, th.outline, 1.4, false),
        renderCurvedDim({ x: xL, y: yC }, { x: xL, y: yC - ry }, spec.radiusLabel, -14, -12, bounds, th)
      );
    }
    if (spec.lengthLabel) {
      els.push(renderCurvedDim({ x: xL, y: yC + ry }, { x: xR, y: yC + ry }, spec.lengthLabel, 14, 12, bounds, th));
    }
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 7. 범용 입체 씬 렌더러
 */
function drawSolidScene(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const pointMap = Object.assign({}, spec.points || {});
  const bounds = createBounds();
  const els = [];

  Object.keys(pointMap).forEach((k) => {
    expandBounds(bounds, pointMap[k].x, pointMap[k].y, 6);
  });

  const pt = (p) => (typeof p === 'string' ? pointMap[p] : p);

  (spec.polygons || []).forEach((poly) => {
    const pts = poly.points.map(pt);
    pts.forEach((p) => expandBounds(bounds, p.x, p.y, 6));
    els.push(renderPolygonShape(pts, th.resolveFill(poly.shade, poly.fill), poly.noStroke ? 'none' : th.outline, poly.strokeWidth || sw, poly.dashed));
  });

  (spec.paths || []).forEach((pa) => {
    els.push(`<path d="${pa.d}" fill="${th.resolveFill(pa.shade, pa.fill)}" stroke="${pa.noStroke ? 'none' : (pa.stroke || th.outline)}" stroke-width="${pa.strokeWidth || sw}" stroke-linejoin="round"${pa.dashed ? ' stroke-dasharray="4,4"' : ''} />`);
  });

  (spec.circles || []).forEach((ci) => {
    const c = pt(ci.center || { x: ci.cx, y: ci.cy });
    expandBounds(bounds, c.x - ci.r, c.y - ci.r, 6);
    expandBounds(bounds, c.x + ci.r, c.y + ci.r, 6);
    els.push(`<circle cx="${fmt(c.x)}" cy="${fmt(c.y)}" r="${fmt(ci.r)}" fill="${th.resolveFill(ci.shade, ci.fill)}" stroke="${ci.noStroke ? 'none' : th.outline}" stroke-width="${ci.strokeWidth || sw}"${ci.dashed ? ' stroke-dasharray="4,4"' : ''} />`);
  });

  (spec.ellipses || []).forEach((el) => {
    const c = pt(el.center || { x: el.cx, y: el.cy });
    expandBounds(bounds, c.x - el.rx, c.y - el.ry, 6);
    expandBounds(bounds, c.x + el.rx, c.y + el.ry, 6);
    els.push(`<ellipse cx="${fmt(c.x)}" cy="${fmt(c.y)}" rx="${fmt(el.rx)}" ry="${fmt(el.ry)}" fill="${th.resolveFill(el.shade, el.fill)}" stroke="${th.outline}" stroke-width="${el.strokeWidth || sw}"${el.dashed ? ' stroke-dasharray="4,4"' : ''} />`);
  });

  (spec.arcs || []).forEach((ar) => {
    const c = pt(ar.center || { x: ar.cx, y: ar.cy });
    expandBounds(bounds, c.x - ar.rx, c.y - ar.ry, 6);
    expandBounds(bounds, c.x + ar.rx, c.y + ar.ry, 6);
    els.push(renderEllipseArc(c.x, c.y, ar.rx, ar.ry, Boolean(ar.topHalf), th.outline, ar.strokeWidth || (ar.dashed ? HIDDEN_STROKE_WIDTH : sw), Boolean(ar.dashed)));
  });

  (spec.lines || []).forEach((ln) => {
    const p1 = pt(ln.from);
    const p2 = pt(ln.to);
    expandBounds(bounds, p1.x, p1.y, 6);
    expandBounds(bounds, p2.x, p2.y, 6);
    els.push(renderLine(p1, p2, ln.color || th.outline, ln.strokeWidth || (ln.dashed ? HIDDEN_STROKE_WIDTH : sw), ln.dashed));
    if (ln.ticks) els.push(renderTicks(p1, p2, ln.ticks, th.getGroupColor(`ticks-${ln.ticks}`)));
    if (ln.parallel) els.push(renderParallelMarks(p1, p2, ln.parallel, ln.parallelReverse, th.getGroupColor(`parallel-${ln.parallel}`)));
  });

  (spec.angles || []).forEach((ag) => {
    els.push(renderAngleArc(pt(ag.vertex), pt(ag.from), pt(ag.to), ag, bounds, th));
  });

  (spec.rightAngles || []).forEach((ra) => {
    els.push(renderRightAngle(pt(ra.vertex), pt(ra.from), pt(ra.to), ra.size || 8, th.rightAngle));
  });

  (spec.dimensions || []).forEach((dm) => {
    els.push(renderCurvedDim(pt(dm.from), pt(dm.to), dm.label, dm.curveOffset, dm.labelOffset, bounds, th, dm));
  });

  (spec.labels || []).forEach((lb) => {
    const p = pt(lb.point || lb);
    const lx = p.x + (lb.dx || 0);
    const ly = p.y + (lb.dy || 0);
    expandBounds(bounds, lx, ly, 12);
    els.push(renderMathText(lb.text || lb.point, lx, ly, { fontSize: lb.fontSize || 15, italic: true, fill: th.pointText }));
  });

  (spec.texts || []).forEach((t) => {
    expandBounds(bounds, t.x, t.y, 12);
    els.push(renderMathText(t.text, t.x, t.y, { fontSize: t.fontSize || 14, fill: t.fill || th.classifyLabel(t.text) }));
  });

  return wrapSvg(els, bounds, spec);
}

// 그림은 크게, 글자는 작게: 도형을 1.6배로 키우고 글자 크기는 0.65배로 줄인다 (선 굵기는 덜 굵어지게)
function enlargeFigure(svg) {
  const k = 1.6, tk = 0.6, lk = 0.75;
  const n = (v) => String(Math.round(v * 100) / 100);
  return svg
    .replace(/(<svg [^>]*?width=")([\d.]+)(" height=")([\d.]+)"/, (m, a, w, b, h) => a + n(w * k) + b + n(h * k) + '"')
    .replace(/font-size="([\d.]+)"/g, (m, v) => `font-size="${n(v * tk)}"`)
    .replace(/stroke-width="([\d.]+)"/g, (m, v) => `stroke-width="${n(v * lk)}"`);
}

function renderFigure(toolName, data) {
  const map = {
    drawPolyhedron,
    drawRevolutionSolid,
    drawRotationProfile,
    drawNet,
    drawCrossSection,
    drawCompositeSolid,
    drawSolidScene
  };
  if (!map[toolName]) {
    throw new Error(`존재하지 않는 입체도형 그림 도구입니다: "${toolName}"`);
  }
  return enlargeFigure(map[toolName](data));
}

module.exports = {
  drawPolyhedron,
  drawRevolutionSolid,
  drawRotationProfile,
  drawNet,
  drawCrossSection,
  drawCompositeSolid,
  drawSolidScene,
  renderFigure
};


  return module.exports;
})();

// ===== FIGSTYLE_BEGIN (자동 삽입: 원본 common/figstyle.js, 여기서 고치지 말 것) =====
/**
 * common/figstyle.js — 그림 도구 책 공통 그림 규칙 (단일 원본, 2026-11-28)
 * 고칠 때는 이 파일만 고친다. common/inject.py 가 units/<단원>/figure_tools.js 의 FIGSTYLE 블록을 갈아 끼운다
 * (compose.py, build_book.py 가 자동 호출). figure_tools.js 안의 블록은 직접 고치지 않는다.
 * 사용법: common/figstyle_spec.md
 */
var FIGSTYLE = (function () {
// ---------- 1. 디자인 값 ----------
const FONT = "'Times New Roman', Georgia, 'Noto Serif KR', 'Malgun Gothic', serif";
const SIZE = { label: 13, side: 13, point: 16, min: 11, max: 19 };          // min/max 는 화면(width) 기준 px
const STROKE = { main: 2, mark: 1.5, dim: 0.9 };                            // 장면 도구(도형 좌표) 단위
const SCREEN_STROKE = [[0.55, 0.85, 0.75], [0.85, 1.2, 1.0], [1.2, 1.6, 1.35], [1.6, 2.75, 1.9]]; // 화면 px [이상, 미만, 맞출 값]
const DASH = { dim: '3,2.4', hidden: '4,3.3' };                             // 장면 도구 단위 (화면 4,3.2 / 5.5,4.5)
const SCREEN_DASH = { dim: [4, 3.2], hidden: [5.5, 4.5] };
const SCALE = { figure: 1.35, text: 0.8, stroke: 0.85 };
const SERIF_FONT = FONT;
const DEFAULT_STROKE = '#000000';
const MARK_STROKE_WIDTH = STROKE.mark;
const TEXT_K = SCALE.text;
const BW = { mode: 'bw', isColor: false, outline: '#000000', unknown: '#000000', given: '#000000', pointText: '#000000',
  rightAngle: '#000000', shade: '#D4D4D8', getGroupColor: () => '#000000', classifyLabel: () => '#000000' };
const createTheme = () => BW;
let __LABEL_BOXES = [];
__F1_RESETS.push(()=>{__LABEL_BOXES=[];});
let __HAS_DOT = false;

// ---------- 2. 그리기 함수 (기본 도구에서 옮김) ----------
function renderFraction(num, den, x, y, options) {
  const o = options || {}, fs = o.fontSize || SIZE.label, fill = o.fill || DEFAULT_STROKE;
  const w = Math.max(String(num).length, String(den).length) * fs * 0.55 + 2;
  const one = (t, yy) => `<text x="${fmt(x)}" y="${fmt(yy)}" font-family="${FONT}" font-size="${fs}" fill="${fill}" text-anchor="middle" dominant-baseline="central"${/^[a-z]$/.test(t) ? ' font-style="italic"' : ''}>${escapeXml(t)}</text>`;
  const sign = o.sign ? `<text x="${fmt(x - w / 2 - fs * 0.4)}" y="${fmt(y)}" font-family="${FONT}" font-size="${fs}" fill="${fill}" text-anchor="middle" dominant-baseline="central">−</text>` : '';
  return sign + one(String(num), y - fs * 0.58) + `<line x1="${fmt(x - w / 2)}" y1="${fmt(y)}" x2="${fmt(x + w / 2)}" y2="${fmt(y)}" stroke="${fill}" stroke-width="${STROKE.dim}" />` + one(String(den), y + fs * 0.62);
}

function rad(deg) {
  return (deg * Math.PI) / 180;
}

function deg(radVal) {
  return (radVal * 180) / Math.PI;
}

function fmt(n) {
  return Number(n.toFixed(2));
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function vecSub(a, b) {
  return { x: a.x - b.x, y: a.y - b.y };
}

function vecLen(v) {
  return Math.hypot(v.x, v.y);
}

function vecUnit(v) {
  const l = vecLen(v) || 1;
  return { x: v.x / l, y: v.y / l };
}

function vecAdd(a, b) {
  return { x: a.x + b.x, y: a.y + b.y };
}

function vecScale(v, s) {
  return { x: v.x * s, y: v.y * s };
}

function dist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function normalizeAngle(a) {
  const twoPi = Math.PI * 2;
  return ((a % twoPi) + twoPi) % twoPi;
}
/**
 * 수학 표기용 리치 텍스트 렌더링:
 * 영문자 변수/점 이름(단, cm, mm, m 제외)은 이탤릭 serif, 숫자·기호·단위는 정체 serif
 */
function renderMathText(text, x, y, options) {
  const opts = options || {};
  const fontSize = opts.fontSize || 16;
  const anchor = opts.anchor || 'middle';
  const baseline = opts.baseline || 'central';
  const forceItalic = Boolean(opts.italic);
  const fill = opts.fill || DEFAULT_STROKE;
  const fr = /^\s*([-−]?)\s*(?:\((\d+|[a-z])\)|(\d+))\s*\/\s*(?:\((\d+|[a-z])\)|(\d+))\s*$/.exec(String(text));
  if (fr && !opts.rotate) return renderFraction(fr[2] || fr[3], fr[4] || fr[5], x, y, { fontSize, fill, sign: fr[1] });
  const raw = String(text).replace(/ /g, String.fromCharCode(160)); // 띄어쓰기가 사라지지 않게

  let inner = '';
  if (forceItalic) {
    inner = `<tspan font-style="italic">${escapeXml(raw)}</tspan>`;
  } else {
    const tokenRegex = /(cm|mm|[A-Za-z]+|[^A-Za-z]+)/g;
    const tokens = raw.match(tokenRegex) || [raw];
    inner = tokens
      .map((tok) => {
        if (tok === 'cm' || tok === 'mm' || tok === 'm') {
          return `<tspan font-style="normal">${escapeXml(tok)}</tspan>`;
        }
        if (/^[A-Za-z]+$/.test(tok)) {
          return `<tspan font-style="italic">${escapeXml(tok)}</tspan>`;
        }
        return `<tspan font-style="normal">${escapeXml(tok)}</tspan>`;
      })
      .join('');
  }
  // 이탤릭이 필요 없는 글자(예: 3 cm)는 tspan 없이 한 덩어리로 써서 어떤 변환기에서도 겹치지 않게 한다
  if (inner.indexOf('font-style="italic"') < 0) inner = escapeXml(raw);

  // 이탤릭과 보통 글자가 섞이면(x cm) 가운데 정렬 대신 시작 위치를 직접 계산한다 (일부 변환기에서 겹치는 것 방지)
  let tx = x, ta = anchor;
  if (anchor === 'middle' && inner.indexOf('<tspan') >= 0 && /[^A-Za-z]/.test(raw)) {
    const W = { ' ': 0.25, c: 0.44, m: 0.78, i: 0.28, l: 0.28, r: 0.35, t: 0.28 };
    let w = 0;
    for (const ch of raw) w += ch.charCodeAt(0) === 160 ? 0.25 : W[ch] != null ? W[ch] : /[A-Z]/.test(ch) ? 0.66 : 0.5;
    tx = x - (w * fontSize) / 2; ta = 'start';
  }
  return `<text x="${fmt(tx)}" y="${fmt(y)}" font-family="${SERIF_FONT}" font-size="${fontSize}" fill="${fill}" text-anchor="${ta}" dominant-baseline="${baseline}"${opts.rotate ? ` transform="rotate(${fmt(opts.rotate)} ${fmt(x)} ${fmt(y)})"` : ''}>${inner}</text>`;
}
function resolvePoint(pt, pointMap) {
  if (typeof pt === 'string') {
    if (!pointMap[pt]) {
      throw new Error(`알 수 없는 점 이름입니다: "${pt}"`);
    }
    return pointMap[pt];
  }
  if (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {
    return pt;
  }
  throw new Error('점 좌표 또는 점 이름이 올바르지 않습니다.');
}
/**
 * 같은 길이 표시 (tick marks) 렌더링
 */
function renderTicks(p1, p2, count, tickLen, color) {
  const n = count || 1;
  const half = (tickLen || 10) / 2;
  const strokeCol = color || DEFAULT_STROKE;
  const dir = vecUnit(vecSub(p2, p1));
  const perp = { x: -dir.y, y: dir.x };
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const spacing = 4.5;
  const out = [];
  for (let i = 0; i < n; i++) {
    const offset = (i - (n - 1) / 2) * spacing;
    const c = vecAdd(mid, vecScale(dir, offset));
    const a = vecAdd(c, vecScale(perp, half));
    const b = vecAdd(c, vecScale(perp, -half));
    out.push(
      `<line x1="${fmt(a.x)}" y1="${fmt(a.y)}" x2="${fmt(b.x)}" y2="${fmt(b.y)}" stroke="${strokeCol}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linecap="round" />`
    );
  }
  return out.join('\n  ');
}

/**
 * 평행선 표시 (화살촉 모양) 렌더링
 */
function renderParallelMarks(p1, p2, count, reverse, color) {
  const n = count || 1;
  const strokeCol = color || DEFAULT_STROKE;
  let dir = vecUnit(vecSub(p2, p1));
  if (reverse) dir = vecScale(dir, -1);
  const perp = { x: -dir.y, y: dir.x };
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const spacing = 6;
  const size = 6;
  const out = [];
  for (let i = 0; i < n; i++) {
    const offset = (i - (n - 1) / 2) * spacing;
    const tip = vecAdd(mid, vecScale(dir, offset + size * 0.4));
    const left = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, size * 0.75));
    const right = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, -size * 0.75));
    out.push(
      `<polyline points="${fmt(left.x)},${fmt(left.y)} ${fmt(tip.x)},${fmt(tip.y)} ${fmt(right.x)},${fmt(right.y)}" fill="none" stroke="${strokeCol}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linecap="round" stroke-linejoin="round" />`
    );
  }
  return out.join('\n  ');
}

/** 이미 그려진 요소 문자열에서 선분을 모은다 (line, polygon, polyline) */
function collectSegments(els) {
  const segs = [];
  const flat = [].concat(els).join('\n');
  let m;
  const reL = /<line [^>]*?x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/g;
  while ((m = reL.exec(flat))) segs.push([+m[1], +m[2], +m[3], +m[4]]);
  const reC = /<circle cx="([-\d.]+)" cy="([-\d.]+)" r="([-\d.]+)"/g;
  while ((m = reC.exec(flat))) {
    const cx0 = +m[1], cy0 = +m[2], rr = +m[3];
    if (rr > 6) for (let k = 0; k < 48; k++) { const t1 = (k * Math.PI) / 24, t2 = ((k + 1) * Math.PI) / 24; segs.push([cx0 + rr * Math.cos(t1), cy0 + rr * Math.sin(t1), cx0 + rr * Math.cos(t2), cy0 + rr * Math.sin(t2)]); }
  }
  const reP = /<(polygon|polyline) [^>]*?points="([^"]+)"/g;
  while ((m = reP.exec(flat))) {
    const pts = m[2].trim().split(/\s+/).map((t) => t.split(',').map(Number));
    for (let i = 0; i + 1 < pts.length; i++) segs.push([pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]]);
    if (m[1] === 'polygon' && pts.length > 2) segs.push([pts[pts.length - 1][0], pts[pts.length - 1][1], pts[0][0], pts[0][1]]);
  }
  return segs;
}
function boxHits(x0, y0, x1, y1) {
  return __LABEL_BOXES.some((q) => x0 < q.x1 && x1 > q.x0 && y0 < q.y1 && y1 > q.y0);
}
function segHitsRect(sg, x0, y0, x1, y1) {
  const n = Math.max(2, Math.ceil(Math.hypot(sg[2] - sg[0], sg[3] - sg[1]) / 2));
  for (let i = 0; i <= n; i++) {
    const x = sg[0] + ((sg[2] - sg[0]) * i) / n, y = sg[1] + ((sg[3] - sg[1]) * i) / n;
    if (x >= x0 && x <= x1 && y >= y0 && y <= y1) return true;
  }
  return false;
}
/**
 * 각 표시 (직각, 호, 같은 각 기호, 각도 라벨) 렌더링
 */
function renderAngle(vertex, pFrom, pTo, angleSpec, bounds, theme, allEls) {
  const spec = Object.assign({}, angleSpec || {});
  const th = theme || createTheme();
  const u1 = vecUnit(vecSub(pFrom, vertex));
  const u2 = vecUnit(vecSub(pTo, vertex));

  if (spec.type === 'right') {
    const s = spec.size || 12;
    const c1 = vecAdd(vertex, vecScale(u1, s));
    const c2 = vecAdd(c1, vecScale(u2, s));
    const c3 = vecAdd(vertex, vecScale(u2, s));
    return `<polyline points="${fmt(c1.x)},${fmt(c1.y)} ${fmt(c2.x)},${fmt(c2.y)} ${fmt(c3.x)},${fmt(c3.y)}" fill="none" stroke="${th.rightAngle}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linejoin="miter" />`;
  }

  let a1 = Math.atan2(u1.y, u1.x);
  let a2 = Math.atan2(u2.y, u2.x);
  let diff = normalizeAngle(a2 - a1);

  if (!spec.reflex && diff > Math.PI) {
    const tmp = a1;
    a1 = a2;
    a2 = tmp;
    diff = normalizeAngle(a2 - a1);
  } else if (spec.reflex && diff <= Math.PI) {
    const tmp = a1;
    a1 = a2;
    a2 = tmp;
    diff = normalizeAngle(a2 - a1);
  }

  // 호 반지름은 두 변 중 짧은 변의 35%를 넘지 않게 줄인다 (작은 삼각형에서 호가 겹치는 것 방지)
  const sideMin = Math.min(Math.hypot(pFrom.x - vertex.x, pFrom.y - vertex.y), Math.hypot(pTo.x - vertex.x, pTo.y - vertex.y));
  const r = Math.max(6, Math.min((spec.radius || 20) * 0.72, sideMin * 0.28));
  const markCount = spec.markCount || 1;
  const out = [];
  const largeArc = diff > Math.PI ? 1 : 0;

  const labelColor = spec.label ? th.classifyLabel(spec.label) : null;
  let markColor = null;
  if (spec.mark) {
    const groupKey =
      spec.colorGroup != null
        ? `angle-custom-${spec.colorGroup}`
        : spec.mark === 'arc' && markCount > 1
          ? `angle-arc-${markCount}`
          : `angle-${spec.mark}`;
    markColor = th.getGroupColor(groupKey);
  }
  const arcColor = markColor || labelColor || th.outline;
  const symColor = markColor || th.outline;

  if (spec.showArc !== false) {
    const arcs = spec.mark === 'double-arc' ? 2 : spec.mark === 'triple-arc' ? 3 : spec.mark === 'arc' ? markCount : 1;
    for (let i = 0; i < arcs; i++) {
      const ri = r - i * 4;
      if (ri <= 4) continue;
      const sx = vertex.x + ri * Math.cos(a1);
      const sy = vertex.y + ri * Math.sin(a1);
      const ex = vertex.x + ri * Math.cos(a1 + diff);
      const ey = vertex.y + ri * Math.sin(a1 + diff);
      out.push(
        `<path d="M ${fmt(sx)} ${fmt(sy)} A ${fmt(ri)} ${fmt(ri)} 0 ${largeArc} 1 ${fmt(ex)} ${fmt(ey)}" fill="none" stroke="${arcColor}" stroke-width="${MARK_STROKE_WIDTH}" />`
      );
    }
  }

  const midAngle = a1 + diff / 2;
  const many = markCount > 1 && spec.mark && spec.mark !== 'arc';
  const markR = spec.markRadius || (many ? r + 7 : r * 0.65);

  if (spec.mark === 'circle' && !__HAS_DOT) spec.mark = 'dot';
  if (spec.mark === 'dot' || spec.mark === 'circle' || spec.mark === 'cross' || spec.mark === 'triangle') {
    const spread = many ? Math.min(6.5 / markR, diff / (markCount + 0.3)) : diff > 0.45 ? 0.22 : 0.16;
    for (let i = 0; i < markCount; i++) {
      const ang = midAngle + (i - (markCount - 1) / 2) * spread;
      const mx = vertex.x + markR * Math.cos(ang);
      const my = vertex.y + markR * Math.sin(ang);
      if (spec.mark === 'dot') {
        out.push(`<circle cx="${fmt(mx)}" cy="${fmt(my)}" r="2.3" fill="${symColor}" />`);
      } else if (spec.mark === 'circle') {
        out.push(
          `<circle cx="${fmt(mx)}" cy="${fmt(my)}" r="2.6" fill="#FFFFFF" stroke="${symColor}" stroke-width="1.3" />`
        );
      } else if (spec.mark === 'cross') {
        const d = 2.6;
        out.push(
          `<line x1="${fmt(mx - d)}" y1="${fmt(my - d)}" x2="${fmt(mx + d)}" y2="${fmt(my + d)}" stroke="${symColor}" stroke-width="1.3" />`,
          `<line x1="${fmt(mx - d)}" y1="${fmt(my + d)}" x2="${fmt(mx + d)}" y2="${fmt(my - d)}" stroke="${symColor}" stroke-width="1.3" />`
        );
      } else if (spec.mark === 'triangle') {
        const sz = 3.2;
        const pA = { x: mx, y: my - sz };
        const pB = { x: mx - sz * 0.87, y: my + sz * 0.6 };
        const pC = { x: mx + sz * 0.87, y: my + sz * 0.6 };
        out.push(
          `<polygon points="${fmt(pA.x)},${fmt(pA.y)} ${fmt(pB.x)},${fmt(pB.y)} ${fmt(pC.x)},${fmt(pC.y)}" fill="#FFFFFF" stroke="${symColor}" stroke-width="1.2" />`
        );
      }
    }
  }

  if (spec.label) {
    const labelDist = Math.min(spec.labelDistance || r + 14, r + 16);
    let lx = vertex.x + labelDist * Math.cos(midAngle) + (spec.dx || 0);
    let ly = vertex.y + labelDist * Math.sin(midAngle) + (spec.dy || 0);
    let leader = null;
    let smallFs = null;
    // 글자가 선에 걸리지 않게: 후보 위치를 시험해 겹침 없는 곳을 고르고, 안쪽에 없으면 바깥에 놓고 지시선(화살표)을 그린다
    if (allEls && spec.dx == null && spec.dy == null) {
      const segs = collectSegments(allEls);
      const fs = Math.min(spec.fontSize || 13, 13);
      let bw = Math.max(14, String(spec.label).length * fs * 0.6) / 2 + 3;
      let bh = fs * 0.55 + 2.5;
      const hit = (x, y) => segs.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);
      const tryList = (dists, offs) => {
        for (const d of dists) for (const o of offs) {
          const a = midAngle + o;
          const x = vertex.x + d * Math.cos(a), y = vertex.y + d * Math.sin(a);
          if (!hit(x, y)) return { x, y, a, d };
        }
        return null;
      };
      let best = null;
      // 먼저 호에 가장 가까운 자리를 찾는다 (글자 실제 크기로 검사, 자기 각 안에서)
      // 1차: 여유 있게 호 바로 곁, 2차: 좁은 각은 여백을 최소로 해서 최대한 당긴다
      for (const [wk, hk, pad, gap, far] of [[0.5, 0.4, 2.8, 5, 20], [0.48, 0.34, 2, 3.5, 42], [0.43, 0.32, 0.6, 3, 46]]) {
        if (best) break;
        const hw = (Math.max(1.4, String(spec.label).length) * fs * TEXT_K * wk) / 2, hh = fs * TEXT_K * hk;
        const offs = [0, 0.05, -0.05, 0.1, -0.1, 0.16, -0.16, 0.22, -0.22, 0.28, -0.28].filter((o) => Math.abs(o) < diff / 2 - 0.1);
        for (let d = r + 7; d <= Math.min(r + far, sideMin - 9) && !best; d += 1) {
          for (const o of offs) {
            const a = midAngle + o;
            if (d - r < Math.abs(Math.cos(a)) * hw + Math.abs(Math.sin(a)) * hh + gap) continue;
            const x = vertex.x + d * Math.cos(a), y = vertex.y + d * Math.sin(a);
            const W = hw + pad, H = hh + pad;
            if (segs.some((sg) => segHitsRect(sg, x - W, y - H, x + W, y + H)) || boxHits(x - W, y - H, x + W, y + H)) continue;
            best = { x, y, a, d };
            break;
          }
        }
      }
      if (!best && hit(lx, ly)) {
        const inside = [];
        for (let d = r + 10; d <= Math.min(r + 46, sideMin - 11); d += 4) inside.push(d);
        best = tryList(inside, [0, 0.12, -0.12, 0.25, -0.25, 0.4, -0.4].filter((o) => Math.abs(o) < diff / 2 + 0.01));
 // 호에서 멀어졌으면 화살표로 이어 준다
        if (!best) {
          // 좁은 각: 여백을 줄여서 한 번 더 자기 각(부채꼴) 안에서 찾는다. 각 밖에는 화살표 없이 두지 않는다
          const bw0 = bw, bh0 = bh; bw -= 1.5; bh -= 1;
          const deeper = [];
          for (let d = r + 10; d <= Math.min(r + 62, sideMin - 11); d += 2) deeper.push(d);
          best = tryList(deeper, [0, 0.04, -0.04, 0.08, -0.08, 0.14, -0.14, 0.22, -0.22].filter((o) => Math.abs(o) < diff / 2 - 0.02));
          bw = bw0; bh = bh0;
        }
        if (!best) {
          // 화살표보다 먼저: 글자를 조금 줄여 자기 각 안에 넣는다
          const bw1 = bw, bh1 = bh, len = Math.max(1.4, String(spec.label).length);
          for (const f of [11, 10, 9]) {
            bw = (len * f * 0.55) / 2 + 0.5; bh = f * 0.42 + 0.3;
            const ds = [];
            for (let d = r + 4; d <= Math.min(r + 55, sideMin - 5); d += 1) ds.push(d);
            best = tryList(ds, [0, 0.03, -0.03, 0.07, -0.07, 0.12, -0.12, 0.18, -0.18, 0.26, -0.26].filter((o) => Math.abs(o) < diff / 2 - 0.02));
            if (best) { smallFs = f; break; }
          }
          bw = bw1; bh = bh1;
        }
        if (!best) {
          const far = [];
          for (let d = r + 16; d <= r + 70; d += 4) far.push(d);
          best = tryList(far, [0, 0.3, -0.3, 0.6, -0.6, 0.9, -0.9, 1.2, -1.2, 1.6, -1.6, 2.2, -2.2, Math.PI]);
          if (best) leader = best;
        }
      }
      if (best) { lx = best.x; ly = best.y; }
    }
    if (allEls) {
      const fs3 = Math.min(spec.fontSize || 13, 13);
      const bw3 = Math.max(14, String(spec.label).length * fs3 * 0.62) / 2 + 3, bh3 = fs3 * 0.55 + 3;
      __LABEL_BOXES.push({ x0: lx - bw3, y0: ly - bh3, x1: lx + bw3, y1: ly + bh3 });
    }
    if (bounds) {
      expandBounds(bounds, lx, ly, 18);
    }
    if (leader) {
      const ux = Math.cos(leader.a), uy = Math.sin(leader.a);
      const sx = vertex.x + r * 0.55 * Math.cos(midAngle), sy = vertex.y + r * 0.55 * Math.sin(midAngle);
      const ex = lx - ux * 12, ey = ly - uy * 9;
      const lc = labelColor || th.outline;
      out.push(`<line data-leader="1" x1="${fmt(ex)}" y1="${fmt(ey)}" x2="${fmt(sx)}" y2="${fmt(sy)}" stroke="${lc}" stroke-width="1" />`);
      const g = Math.atan2(sy - ey, sx - ex);
      const hx = (t) => sx - 6 * Math.cos(g + t), hy = (t) => sy - 6 * Math.sin(g + t);
      out.push(`<polyline points="${fmt(hx(0.4))},${fmt(hy(0.4))} ${fmt(sx)},${fmt(sy)} ${fmt(hx(-0.4))},${fmt(hy(-0.4))}" fill="none" stroke="${lc}" stroke-width="1" />`);
    }
    out.push(renderMathText(spec.label, lx, ly, { fontSize: smallFs || Math.min(spec.fontSize || 13, 13), fill: labelColor }));
  }

  return out.join('\n  ');
}
function createBounds() {
  return { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
}

function expandBounds(b, x, y, pad) {
  const p = pad || 0;
  if (x - p < b.minX) b.minX = x - p;
  if (y - p < b.minY) b.minY = y - p;
  if (x + p > b.maxX) b.maxX = x + p;
  if (y + p > b.maxY) b.maxY = y + p;
}

function wrapSvg(elements, bounds, options) {
  const opts = options || {};
  const pad = opts.padding != null ? opts.padding : 28;
  const minX = isFinite(bounds.minX) ? bounds.minX - pad : 0;
  const minY = isFinite(bounds.minY) ? bounds.minY - pad : 0;
  const maxX = isFinite(bounds.maxX) ? bounds.maxX + pad : 260;
  const maxY = isFinite(bounds.maxY) ? bounds.maxY + pad : 220;
  const vbW = Math.max(80, fmt(maxX - minX));
  const vbH = Math.max(80, fmt(maxY - minY));
  const width = opts.width || vbW;
  const height = opts.height || vbH;
  const bg = opts.background ? `<rect x="${fmt(minX)}" y="${fmt(minY)}" width="${vbW}" height="${vbH}" fill="${opts.background}" />` : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fmt(minX)} ${fmt(minY)} ${vbW} ${vbH}" width="${width}" height="${height}">
  ${bg}
  ${elements.filter(Boolean).join('\n  ')}
</svg>`;
}
/**
 * 점 라벨 배치: 중심(또는 지정 오프셋) 바깥 방향으로 자동 배치
 */
// 길이 표시 (11/28): 바깥 변 = 점선 호 + 호 가운데 글자, 안쪽 선·짧은 선 = 선에 나란한 글자
function renderSideLength(p1, p2, label, pts, bounds, th, opt) {
  const o = opt || {}, out = [], t = String(label);
  const dx = p2.x - p1.x, dy = p2.y - p1.y, L = Math.hypot(dx, dy) || 1;
  const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
  let nx = -dy / L, ny = dx / L;
  const side = pts.map((q) => (q.x - mx) * nx + (q.y - my) * ny);
  const pos = side.filter((v) => v > 4).length, neg = side.filter((v) => v < -4).length;
  if (pos > neg) { nx = -nx; ny = -ny; }
  const outer = pos === 0 || neg === 0;
  const half = Math.max(8, t.length * 3.4);
  if (outer && L >= half * 2 + 18) {
    const b = o.bulge || Math.max(14, Math.min(24, L * 0.15));
    const cx = mx + nx * b * 2, cy = my + ny * b * 2, lx = mx + nx * b + (o.dx || 0), ly = my + ny * b + (o.dy || 0);
    out.push(`<path d="M ${fmt(p1.x)} ${fmt(p1.y)} Q ${fmt(cx)} ${fmt(cy)} ${fmt(p2.x)} ${fmt(p2.y)}" fill="none" stroke="${th.outline}" stroke-width="0.9" stroke-dasharray="${DASH.dim}" />`);
    out.push(`<rect x="${fmt(lx - half)}" y="${fmt(ly - 7.5)}" width="${fmt(half * 2)}" height="15" fill="#FFFFFF" stroke="none" />`);
    out.push(renderMathText(t, lx, ly, { fontSize: 13, fill: th.pointText }));
    __LABEL_BOXES.push({ x0: lx - half, y0: ly - 9, x1: lx + half, y1: ly + 9 });
    expandBounds(bounds, lx, ly, half + 4);
  } else {
    let ang = (Math.atan2(dy, dx) * 180) / Math.PI;
    if (ang > 90) ang -= 180;
    if (ang <= -90) ang += 180;
    const d = o.ticks ? 12 : 9, lx = mx + nx * d + (o.dx || 0), ly = my + ny * d + (o.dy || 0);
    out.push(renderMathText(t, lx, ly, { fontSize: 13, fill: th.pointText, rotate: ang }));
    __LABEL_BOXES.push({ x0: lx - 9, y0: ly - 9, x1: lx + 9, y1: ly + 9 });
    expandBounds(bounds, lx, ly, half);
  }
  return out.join('\n  ');
}

function renderPointLabels(pointMap, labelSpecs, center, bounds, theme, allEls) {
  const th = theme || createTheme();
  const out = [];
  const specs = labelSpecs || [];
  const seen = {};
  const segs = allEls ? collectSegments(allEls) : null;
  for (let i = 0; i < specs.length; i++) {
    const item = typeof specs[i] === 'string' ? { point: specs[i] } : specs[i];
    const nameKey = String(item.text || item.label || item.point) + '@' + item.point;
    if (seen[nameKey]) continue;
    seen[nameKey] = true;
    const pt = !pointMap[item.point] && item.x != null && item.y != null ? { x: item.x, y: item.y } : resolvePoint(item.point, pointMap); // 직선 이름처럼 좌표만 있는 글자 허용
    const dir = vecUnit(vecSub(pt, center));
    const offset = item.distance != null ? item.distance : 15;
    let lx = item.x != null ? item.x : pt.x + dir.x * offset + (item.dx || 0);
    let ly = item.y != null ? item.y : pt.y + dir.y * offset + (item.dy || 0);
    // 점 이름이 선이나 다른 글자에 닿으면, 점 둘레의 다른 방향·거리를 시험해 빈 곳으로 옮긴다
    if (segs && item.auto) {
      // 중심 O 같은 점 이름: 선·각도 글자가 없는 빈 곳을 점 둘레에서 찾는다
      lx = item.ax; ly = item.ay;
      const bwA = 11, bhA = 10;
      const badA = (x, y) => segs.some((sg) => segHitsRect(sg, x - bwA, y - bhA, x + bwA, y + bhA)) || boxHits(x - bwA, y - bhA, x + bwA, y + bhA);
      if (badA(lx, ly)) {
        const baseA = Math.atan2(item.ay - pt.y, item.ax - pt.x);
        let foundA = null;
        for (const d of [14, 18, 23, 29]) {
          for (let k = 0; k < 16 && !foundA; k++) {
            const o = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (Math.PI / 8);
            const x = pt.x + d * Math.cos(baseA + o), y = pt.y + d * Math.sin(baseA + o);
            if (!badA(x, y)) foundA = { x, y };
          }
          if (foundA) break;
        }
        if (foundA) { lx = foundA.x; ly = foundA.y; }
      }
      __LABEL_BOXES.push({ x0: lx - bwA, y0: ly - bhA, x1: lx + bwA, y1: ly + bhA });
    } else if (segs && item.x == null && item.y == null && item.dx == null && item.dy == null) {
      const txt = String(item.text || item.label || item.point);
      const bw = Math.max(8, txt.length * 9) / 2 + 2, bh = 10;
      const bad = (x, y) => segs.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);
      if (bad(lx, ly)) {
        const base = Math.atan2(dir.y, dir.x);
        let found = null;
        // 좁은 틈에 끼우지 않는다: 먼저 여백이 넉넉한 자리를 찾고, 좌우가 모두 되면 다른 점에서 더 먼 쪽을 고른다
        const others = Object.keys(pointMap).filter((k) => k !== item.point).map((k) => pointMap[k]);
        const farness = (c) => Math.min(...others.map((q) => Math.hypot(q.x - c.x, q.y - c.y)), 999);
        const roomy = (x, y, m) => !segs.some((sg) => segHitsRect(sg, x - bw - m, y - bh - m, x + bw + m, y + bh + m)) && !boxHits(x - bw - m, y - bh - m, x + bw + m, y + bh + m);
        // 점 이름은 도형 바깥쪽 자리를 먼저 찾고, 없을 때만 안쪽을 쓴다
        const dist0 = Math.hypot(pt.x - center.x, pt.y - center.y);
        const outward = (c) => Math.hypot(c.x - center.x, c.y - center.y) >= dist0 + 4;
        for (const [margin, onlyOut] of [[4, true], [0, true], [4, false], [0, false]]) {
          for (const o of [0.4, 0.7, 1.0, 1.3, 1.7, 2.2]) {
            const cands = [];
            for (const d of onlyOut ? [offset, offset + 4, offset + 8, offset + 13, offset + 18] : [offset, offset + 4, offset + 8]) {
              for (const sg of [1, -1]) {
                const c = { x: pt.x + d * Math.cos(base + sg * o), y: pt.y + d * Math.sin(base + sg * o) };
                if (roomy(c.x, c.y, margin) && (!onlyOut || outward(c))) cands.push(c);
              }
              if (cands.length) break;
            }
            if (cands.length) { found = cands.sort((u, v) => farness(v) - farness(u))[0]; break; }
          }
          if (found) break;
        }
        if (found) { lx = found.x; ly = found.y; }
      }
      __LABEL_BOXES.push({ x0: lx - bw, y0: ly - bh, x1: lx + bw, y1: ly + bh });
    }
    expandBounds(bounds, lx, ly, 12);
    out.push(
      renderMathText(item.text || item.label || item.point, lx, ly, {
        fontSize: item.fontSize || 16,
        italic: item.italic != null ? item.italic : /^[A-Za-z]$/.test(item.text || item.label || item.point),
        fill: item.fill || th.pointText
      })
    );
  }
  return out.join('\n  ');
}

// ---------- 3. 새 생성기용 장면 도구 ----------
function enlarge(svg) {
  const k = SCALE.figure, n = (v) => String(Math.round(v * 100) / 100);
  return svg
    .replace(/(<svg [^>]*?width=")([0-9.]+)(" height=")([0-9.]+)"/, (m, a, w, b, h) => a + n(w * k) + b + n(h * k) + '"')
    .replace(/font-size="([0-9.]+)"/g, (m, v) => `font-size="${n(v * SCALE.text)}"`)
    .replace(/stroke-width="([0-9.]+)"/g, (m, v) => `stroke-width="${n(v * SCALE.stroke)}"`);
}
function scene(options) {
  const so = options || {}, els = [], boxes = [], bounds = createBounds(), seenNames = {}, used = [];
  const use = () => { __LABEL_BOXES = boxes; };
  const grow = (...ps) => ps.forEach((p) => expandBounds(bounds, p.x, p.y, 6));
  const keep = (...ps) => { grow(...ps); used.push(...ps); };
  const dash = (o) => (o && o.dashed ? ` stroke-dasharray="${DASH.hidden}"` : '');
  const fill = (o) => (o && o.shade ? BW.shade : 'none');
  const S = {
    els, boxes, bounds,
    raw(svgText, ...extent) { els.push(svgText); grow(...extent); return S; },
    line(p, q, o) { keep(p, q); els.push(`<line x1="${fmt(p.x)}" y1="${fmt(p.y)}" x2="${fmt(q.x)}" y2="${fmt(q.y)}" stroke="#000000" stroke-width="${(o && o.width) || STROKE.main}" stroke-linecap="round"${dash(o)} />`); return S; },
    polygon(pts, o) { keep(...pts); els.push(`<polygon points="${pts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ')}" fill="${fill(o)}" stroke="#000000" stroke-width="${STROKE.main}" stroke-linejoin="round"${dash(o)} />`); return S; },
    circle(c, r, o) { grow({ x: c.x - r, y: c.y - r }, { x: c.x + r, y: c.y + r }); els.push(`<circle cx="${fmt(c.x)}" cy="${fmt(c.y)}" r="${fmt(r)}" fill="${fill(o)}" stroke="#000000" stroke-width="${STROKE.main}"${dash(o)} />`); return S; },
    dot(p) { keep(p); els.push(`<circle cx="${fmt(p.x)}" cy="${fmt(p.y)}" r="2.6" fill="#000000" />`); return S; },
    ticks(p, q, count) { els.push(renderTicks(p, q, count)); return S; },
    parallel(p, q, count, reverse) { els.push(renderParallelMarks(p, q, count, reverse)); return S; },
    rightAngle(v, p, q, size) { use(); els.push(renderAngle(v, p, q, { type: 'right', size }, bounds, BW, els)); return S; },
    angle(v, p, q, spec) { use(); __HAS_DOT = Boolean(spec && spec.mark === 'dot'); els.push(renderAngle(v, p, q, Object.assign({}, spec), bounds, BW, els)); return S; },
    sideLength(p, q, label, o) { use(); grow(p, q); els.push(renderSideLength(p, q, label, (o && o.points) || used.slice(), bounds, BW, o)); return S; },
    pointNames(map, o) {
      use();
      const list = ((o && o.labels) || Object.keys(map)).map((s) => (typeof s === 'string' ? { point: s } : s))
        .filter((s) => { const k = s.text || s.point; if (seenNames[k]) return false; seenNames[k] = true; return true; });
      const pts = Object.keys(map).map((k) => map[k]);
      const center = (o && o.center) || { x: pts.reduce((a, p) => a + p.x, 0) / (pts.length || 1), y: pts.reduce((a, p) => a + p.y, 0) / (pts.length || 1) };
      els.push(renderPointLabels(map, list, center, bounds, BW, els)); return S;
    },
    text(t, x, y, o) { expandBounds(bounds, x, y, 14); els.push(renderMathText(t, x, y, Object.assign({ fontSize: SIZE.side }, o))); boxes.push({ x0: x - 9, y0: y - 9, x1: x + 9, y1: y + 9 }); return S; },
    fraction(num, den, x, y, o) { expandBounds(bounds, x, y, 16); els.push(renderFraction(num, den, x, y, o)); boxes.push({ x0: x - 9, y0: y - 14, x1: x + 9, y1: y + 14 }); return S; },
    svg() { return enlarge(wrapSvg(els, bounds, so)); }
  };
  return S;
}

// ---------- 4. 자동 일관화 층: 모든 renderFigure 결과에 적용 ----------
function normalize(svg) {
  svg = String(svg);
  const root = /<svg\b[^>]*>/.exec(svg);
  if (!root || root[0].indexOf('data-figstyle') >= 0) return svg;
  const vb = /viewBox=["']\s*[-\d.]+[ ,]+[-\d.]+[ ,]+([\d.]+)/.exec(root[0]), w = /\swidth=["']([\d.]+)(?:px)?["']/.exec(root[0]);
  const k = vb && w && +vb[1] > 0 && +w[1] > 0 ? w[1] / vb[1] : 1;
  const n = (v) => String(Math.round(v * 100) / 100);
  const attr = (s, name) => { const m = new RegExp('(?:^|\\s)' + name + '=(["\'])(.*?)\\1').exec(s); return m ? m[2] : null; };
  svg = svg.replace(/<([a-zA-Z][\w-]*)((?:\s+[^\s<>=\/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?)*)(\s*\/?)>/g, (all, tag, a, end) => {
    if (!a) return all;
    // 글꼴 (고정폭 글꼴은 자리 맞춤용이라 그대로)
    a = a.replace(/(\sfont-family=)(?:"([^"]*)"|'([^']*)')/g, (m, p, v1, v2) => (/mono|courier|consolas/i.test(v1 || v2) ? m : `${p}"${FONT}"`));
    a = a.replace(/(font-family:\s*)(?![^;"]*(?:mono|ourier|onsolas))[^;"]+/g, '$1Times New Roman, Georgia, Malgun Gothic, serif');
    // 글자 크기 하한·상한 (키울 때는 1.2배까지만: 겹침 방지)
    a = a.replace(/(\sfont-size=["']|font-size:\s*)([\d.]+)(?=(?:px)?\s*["';])/g, (m, p, v) => {
      const e = v * k;
      if (e < SIZE.min - 0.05) return p + n(Math.min(SIZE.min / k, v * 1.2));
      if (e > SIZE.max + 0.05) return p + n(SIZE.max / k);
      return m;
    });
    // 선 굵기 (글자의 흰 테두리와 흰 선은 그대로)
    if (tag !== 'text' && tag !== 'tspan' && !/^(#fff(fff)?|white)$/i.test(attr(a, 'stroke') || '')) {
      a = a.replace(/(\sstroke-width=["']|stroke-width:\s*)([\d.]+)(?=(?:px)?\s*["';])/g, (m, p, v) => {
        const e = v * k, b = SCREEN_STROKE.find((r) => e >= r[0] && e < r[1]);
        return b ? p + n(b[2] / k) : m;
      });
    }
    // 점선 간격: 치수용 / 가려진 선용 두 가지 (아주 촘촘한 점선과 긴 간격은 그대로)
    a = a.replace(/(\sstroke-dasharray=["']|stroke-dasharray:\s*)([\d.]+)[ ,]+([\d.]+)(?=\s*["';])/g, (m, p, d1, d2) => {
      const e = d1 * k;
      if (e <= 2.2 || e > 7.5 || d2 * k > 10) return m;
      const t = e <= 4.7 ? SCREEN_DASH.dim : SCREEN_DASH.hidden;
      return p + n(t[0] / k) + ',' + n(t[1] / k);
    });
    // 거의 검정은 검정으로
    a = a.replace(/(\s(?:fill|stroke)=["'])#(?:000|111|111111|111827|222|222222)(?=["'])/g, '$1#000000');
    // 눈금처럼 아주 짧은 선에는 화살표를 달지 않는다
    if (tag === 'line' && /marker-(start|mid|end)=/.test(a) && attr(a, 'data-leader') == null) {
      const len = Math.hypot(attr(a, 'x2') - attr(a, 'x1'), attr(a, 'y2') - attr(a, 'y1')) * k;
      if (len < 14) a = a.replace(/\smarker-(start|mid|end)=(?:"[^"]*"|'[^']*')/g, '');
    }
    return '<' + tag + a + end + '>';
  });
  const hasFamily = /(?:^|\s)font-family=/.test(root[0]);
  return svg.replace(/<svg\b/, `<svg data-figstyle="1"${hasFamily ? '' : ` font-family="${FONT}"`}`);
}
// ---------- 5. 글자 비키기 (11/28 Flash 2차: 선이 길이·각 글자를 가로지름). 중등 단원만 켠다 ----------
// 실선이 지나가는 글자는 가장 가까운 빈자리로 조금(최대 18px) 옮기고, 점선(치수선)만 지나가면 글자에 흰 테두리를 둘러 선을 끊는다.
// 옛 자리에서 새 자리까지 다른 선을 넘지 않으므로 각 글자가 옆 각으로 넘어가지 않는다. 옮길 곳이 없으면 그대로 둔다(검사기 L32 가 잡음).
function declutter(svg) {
  if (/transform=\s*["'](?!rotate)|<pattern\b|<mask|clip-path/.test(svg) || svg.indexOf('<svg', 5) > 0) return svg;
  const at = (s, k) => { const m = new RegExp('(?:^|[ \\t\\n])' + k + '="([^"]*)"').exec(s); return m ? m[1] : null; };
  const root = /<svg\b[^>]*>/.exec(svg)[0];
  const vb = (at(root, 'viewBox') || '').split(/[ ,]+/).map(Number);
  if (vb.length !== 4) return svg;
  const k = parseFloat(at(root, 'width')) / vb[2] || 1;
  const blank = svg.replace(/<(defs|marker)\b[\s\S]*?<\/\1>/g, (m) => ' '.repeat(m.length));
  const T = [], twins = []; // twins: 흰 테두리용으로 따로 깐 같은 글자(본 글자와 함께 움직인다)
  for (const m of blank.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const a = m[1], t = m[2].replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, 'x').trim();
    const fs = +(at(a, 'font-size') || 13), x = +at(a, 'x'), y = +at(a, 'y');
    if (!t || at(a, 'x') == null || !isFinite(x) || !isFinite(y)) continue;
    if (/stroke(="|:\s*)#fff/i.test(a) && /fill(="|:\s*)#fff/i.test(a)) { twins.push({ i: m.index, all: m[0], key: x + ',' + y + t }); continue; }
    const w = [...t].reduce((s, ch) => s + (/[ .,°()\-+−]/.test(ch) ? 0.36 : /[가-힣]/.test(ch) ? 0.95 : 0.52), 0) * fs;
    const an = at(a, 'text-anchor') || 'start';
    const cx = an === 'middle' ? x : an === 'end' ? x - w / 2 : x + w / 2;
    const cy = /central|middle/.test(a) ? y : y - fs * 0.33;
    const r = /rotate\(\s*(-?[\d.]+)(?:[ ,]+(-?[\d.]+)[ ,]+(-?[\d.]+))?/.exec(a);
    const th = r ? (r[1] * Math.PI) / 180 : 0, ox = r ? +(r[2] || 0) : 0, oy = r ? +(r[3] || 0) : 0;
    const wx = r ? ox + (cx - ox) * Math.cos(th) - (cy - oy) * Math.sin(th) : cx;
    const wy = r ? oy + (cx - ox) * Math.sin(th) + (cy - oy) * Math.cos(th) : cy;
    // 길이·각·미지수 식만 옮긴다(눈금 숫자·점 이름 제외)
    const target = /\d.*(°|cm|(?<![a-z])m(?![a-z]))|[xy]\s*°|°\s*[+\-−]/.test(t);
    T.push({ i: m.index, all: m[0], key: x + ',' + y + t, t,x: wx, y: wy, hw: w / 2, hh: fs * 0.3, th, target });
  }
  if (!T.some((b) => b.target)) return svg;
  const seg = [];
  const push = (p, q, dash) => { if (p.concat(q).every(isFinite)) seg.push({ p, q, dash }); };
  for (const m of blank.matchAll(/<(line|polygon|polyline|path|circle)\b([^>]*)>/g)) {
    const tag = m[1], a = m[2], st = at(a, 'stroke');
    if (!st || st === 'none' || /^(#fff(fff)?|white)$/i.test(st) || /transform=/.test(a)) continue;
    const d = /dasharray/.test(a);
    if (tag === 'line') push([+at(a, 'x1'), +at(a, 'y1')], [+at(a, 'x2'), +at(a, 'y2')], d);
    else if (tag === 'circle') {
      const c = [+at(a, 'cx'), +at(a, 'cy')], r = +at(a, 'r');
      for (let j = 0; j < 36; j++) push([c[0] + r * Math.cos(j / 36 * 2 * Math.PI), c[1] + r * Math.sin(j / 36 * 2 * Math.PI)], [c[0] + r * Math.cos((j + 1) / 36 * 2 * Math.PI), c[1] + r * Math.sin((j + 1) / 36 * 2 * Math.PI)], d);
    } else if (tag !== 'path') {
      const P = (at(a, 'points') || '').trim().split(/\s+/).map((s) => s.split(',').map(Number));
      for (let i = 0; i + 1 < P.length; i++) push(P[i], P[i + 1], d);
      if (tag === 'polygon' && P.length > 2) push(P[P.length - 1], P[0], d);
    } else {
      let cur = null, start = null;
      for (const c of (at(a, 'd') || '').matchAll(/([MLQAZHVCmlqazhvc])([^MLQAZHVCmlqazhvc]*)/g)) {
        const v = (c[2].match(/-?[\d.]+/g) || []).map(Number), op = c[1];
        if (op === 'M') { cur = [v[0], v[1]]; start = cur; for (let i = 2; i + 1 < v.length; i += 2) { push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; } }
        else if (op === 'L') for (let i = 0; i + 1 < v.length; i += 2) { if (cur) push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; }
        else if (op === 'Q' && cur) { const s = cur; for (let j = 1; j <= 12; j++) { const u = j / 12, n = [0, 1].map((e) => (1 - u) * (1 - u) * s[e] + 2 * u * (1 - u) * v[e] + u * u * v[2 + e]); push(cur, n, d); cur = n; } }
        else if (op === 'Z' && cur && start) { push(cur, start, d); cur = start; }
        else cur = v.length >= 2 ? [v[v.length - 2], v[v.length - 1]] : null;
      }
    }
  }
  // 선분이 (cx,cy) 중심, 각 th 로 돌아간 상자 안을 지나는 길이
  const inside = (s, cx, cy, hw, hh, th) => {
    const f = (p) => { const dx = p[0] - cx, dy = p[1] - cy; return [dx * Math.cos(th) + dy * Math.sin(th), -dx * Math.sin(th) + dy * Math.cos(th)]; };
    const A = f(s.p), B = f(s.q); let lo = 0, hi = 1;
    for (const e of [0, 1]) {
      const h = e ? hh : hw, v = B[e] - A[e];
      if (Math.abs(v) < 1e-9) { if (Math.abs(A[e]) > h) return 0; continue; }
      let t0 = (-h - A[e]) / v, t1 = (h - A[e]) / v; if (t0 > t1) [t0, t1] = [t1, t0];
      lo = Math.max(lo, t0); hi = Math.min(hi, t1);
    }
    return hi > lo ? (hi - lo) * Math.hypot(B[0] - A[0], B[1] - A[1]) : 0;
  };
  const cross = (a, b, c, d) => {
    const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
    return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0;
  };
  const edits = [];
  for (const b of T) {
    if (!b.target) continue;
    const hit = seg.filter((s) => inside(s, b.x, b.y, b.hw, b.hh, b.th) > 1.5 / k);
    if (!hit.length) continue;
    if (hit.every((s) => s.dash)) {
      if (!/paint-order/.test(b.all) && !twins.some((w) => w.key === b.key)) edits.push({ b, halo: true });
      continue;
    }
    const g = 1 / k;
    let best = null;
    for (let d = 2; d <= 18 && !best; d += 1) {
      for (let j = 0; j < 24 && !best; j++) {
        const x = b.x + d * g * Math.cos(j / 24 * 2 * Math.PI), y = b.y + d * g * Math.sin(j / 24 * 2 * Math.PI);
        if (x - b.hw < vb[0] || x + b.hw > vb[0] + vb[2] || y - b.hh < vb[1] || y + b.hh > vb[1] + vb[3]) continue;
        if (seg.some((s) => inside(s, x, y, b.hw + g, b.hh + g, b.th) > 0)) continue;
        if (T.some((o) => o !== b && Math.abs(o.x - x) < o.hw + b.hw && Math.abs(o.y - y) < o.hh + b.hh + 2 * g)) continue;
        // 글자 가운데를 스치지 않던 선은 넘지 않는다
        if (seg.some((s) => inside(s, b.x, b.y, 1.5 * g, 1.5 * g, 0) === 0 && cross([b.x, b.y], [x, y], s.p, s.q))) continue;
        best = { x, y };
      }
    }
    if (best) { edits.push({ b, dx: best.x - b.x, dy: best.y - b.y }); b.x = best.x; b.y = best.y; }
  }
  const n = (v) => String(Math.round(v * 100) / 100);
  const whites = [];
  for (const e of edits.slice()) if (!e.halo) for (const w of twins) if (w.key === e.b.key) edits.push({ b: w, dx: e.dx, dy: e.dy, twin: true });
  for (const e of edits.sort((p, q) => q.b.i - p.b.i)) {
    const b = e.b;
    let s = b.all;
    if (e.halo) {
      const css = `paint-order:stroke;stroke:#ffffff;stroke-width:${n(5 / k)}px;stroke-linejoin:round;`;
      s = /^<text\b[^>]*\sstyle="/.test(s) ? s.replace(/(\sstyle=")/, '$1' + css) : s.replace('<text', `<text style="${css}"`);
    } else {
      s = s.replace(/(<(?:text|tspan)\b[^>]*?\sx=")(-?[\d.]+)/g, (m, p, v) => p + n(+v + e.dx))
        .replace(/(<(?:text|tspan)\b[^>]*?\sy=")(-?[\d.]+)/g, (m, p, v) => p + n(+v + e.dy))
        .replace(/rotate\(\s*(-?[\d.]+)[ ,]+(-?[\d.]+)[ ,]+(-?[\d.]+)/, (m, r, ox, oy) => `rotate(${r} ${n(+ox + e.dx)} ${n(+oy + e.dy)}`);
      if (!e.twin) whites.push({ x: b.x - e.dx, y: b.y - e.dy, dx: e.dx, dy: e.dy });
    }
    svg = svg.slice(0, b.i) + s + svg.slice(b.i + b.all.length);
  }
  // 옮긴 글자 밑에 깔던 흰 네모도 함께 옮긴다
  if (whites.length) svg = svg.replace(/<rect\b[^>]*>/g, (r) => {
    if (!/fill="(#fff(fff)?|white)"/i.test(r)) return r;
    const x = +at(r, 'x'), y = +at(r, 'y'), w = +at(r, 'width'), h = +at(r, 'height');
    const m = whites.find((q) => h < 30 && Math.abs(x + w / 2 - q.x) < 3 && Math.abs(y + h / 2 - q.y) < 4);
    return m ? r.replace(/(\sx=")[^"]*/, '$1' + n(x + m.dx)).replace(/(\sy=")[^"]*/, '$1' + n(y + m.dy)) : r;
  });
  return svg;
}
function install(mod) {
  const base = mod.exports && mod.exports.renderFigure;
  if (!base || base.__figstyle) return;
  const wrapped = function () { const s = normalize(base.apply(this, arguments)); return api.declutterOn ? declutter(s) : s; };
  wrapped.__figstyle = true;
  mod.exports.renderFigure = wrapped;
}
const using = (boxes, fn) => { __LABEL_BOXES = boxes || []; return fn(); };
// 기본 도구가 자기 글자칸(boxes)을 넘겨 부르는 통로
const core = {
  text: renderMathText, ticks: renderTicks, parallel: renderParallelMarks, segments: collectSegments, segHitsRect, createBounds, expandBounds, wrapSvg,
  angle: (b, hasDot, ...args) => { __HAS_DOT = hasDot; return using(b, () => renderAngle(...args)); },
  sideLength: (b, ...args) => using(b, () => renderSideLength(...args)),
  pointLabels: (b, ...args) => using(b, () => renderPointLabels(...args))
};
const api = { VERSION: '1128', FONT, SIZE, STROKE, DASH, SCALE, scene, normalize, declutter, install, enlarge, fraction: renderFraction, text: renderMathText, core };
return api;
})();
if (typeof module === 'object' && module && /figstyle\.js$/.test(module.filename || '')) module.exports = FIGSTYLE;
/**
 * common/people.js — 초등 문제 그림용 사람 그리기 공통 부품 (단일 원본, 2026-11-28)
 * 순수 SVG 문자열 함수. 외부 이미지·글꼴 없음. 브라우저와 node 둘 다 동작.
 * common/inject.py 가 units/<단원>/figure_tools.js 의 FIGSTYLE 블록 바로 뒤에 넣는다(전역 PEOPLE).
 * 사용법: common/people_spec.md
 *
 *   PEOPLE.person(cx, by, {role, pose, seed, height, facing, item, ...})  -> SVG 조각 (발바닥이 by)
 *   PEOPLE.draw(cx, by, opts)  -> {svg, box:{x0,y0,x1,y1}, attrs}
 *   PEOPLE.row(n 또는 [opts...], {x0, x1, by, height, gap, pose, seed, labels, ...}) -> {svg, xs, height, scale, boxes}
 *   PEOPLE.svg(opts, {height, pad})  -> 사람 한 명 독립 <svg>
 *   PEOPLE.queueScene({count, seed, pose, height, labels, ground}) -> 한 줄 장면 독립 <svg>
 *   PEOPLE.hand(cx, cy, {angle, skin, size, fingers, open}) / PEOPLE.reachArm(p0, p1, {...}) -> 손·팔 조각
 */
var PEOPLE = (function () {
const INK = '#2e2f3e';
const NAMED = { '빨강': '#f05454', '주황': '#ff9933', '노랑': '#ffd43b', '초록': '#5cc46a', '파랑': '#4d94f0', '보라': '#a070e8',
  '분홍': '#ff85b8', '하늘': '#7cc4f2', '청록': '#3fbfae', '남색': '#3d5a99', '검정': '#3a3b48', '하양': '#ffffff', '회색': '#a8aebc',
  '갈색': '#b87d4b', '베이지': '#e9d3a8' };
const SKINS = ['#ffe4cf', '#fcd8bb', '#f6caa5', '#ecb992', '#dda57d'];
const HAIRC = { black: '#2b2523', dark: '#45302a', brown: '#6e4a33', gray: '#a3a2a8', white: '#dcdbe0' };
const TOPS = ['#f05454', '#ff9933', '#ffd43b', '#5cc46a', '#4d94f0', '#a070e8', '#ff85b8', '#3fbfae', '#7cc4f2', '#ffffff', '#3d5a99', '#f6a5c0'];
const PANTS = ['#3d5a99', '#5677b3', '#5b5f6b', '#c9a873', '#3a3b48', '#8a5830'];
const SHOES = ['#3a3b48', '#ffffff', '#f05454', '#4d94f0', '#8a5830', '#ff85b8', '#5cc46a'];
const BAGS = ['#f05454', '#4d94f0', '#ffd43b', '#5cc46a', '#a070e8', '#ff9933', '#ff85b8'];

// 몸 비율(머리 높이 h 단위). heads = 등신
const ROLE = {
  boy:     { heads: 3.9, kid: 1, sex: 'm', cy: .56, R: .42, T: .46, B: .44, chin: 0,   neck: .11, shY: 1.08, sw: .50, waist: 1.85, hipY: 2.30, hipX: .16, legW: .26, armW: .19, hand: .12, up: .60, fore: .55, thigh: .78, shin: .70 },
  girl:    { heads: 3.9, kid: 1, sex: 'f', cy: .56, R: .42, T: .46, B: .44, chin: 0,   neck: .105, shY: 1.08, sw: .47, waist: 1.85, hipY: 2.30, hipX: .155, legW: .245, armW: .18, hand: .115, up: .60, fore: .55, thigh: .78, shin: .70 },
  man:     { heads: 4.9, kid: 0, sex: 'm', cy: .55, R: .37, T: .47, B: .46, chin: .14, neck: .125, shY: 1.15, sw: .66, waist: 2.10, hipY: 2.60, hipX: .16, legW: .285, armW: .21, hand: .13, up: .86, fore: .76, thigh: 1.12, shin: 1.06 },
  woman:   { heads: 4.8, kid: 0, sex: 'f', cy: .55, R: .355, T: .46, B: .45, chin: .16, neck: .11, shY: 1.13, sw: .54, waist: 2.00, hipY: 2.55, hipX: .15, legW: .245, armW: .18, hand: .118, up: .82, fore: .74, thigh: 1.10, shin: 1.05 },
  grandpa: { heads: 4.7, kid: 0, sex: 'm', cy: .55, R: .37, T: .47, B: .46, chin: .12, neck: .125, shY: 1.15, sw: .62, waist: 2.05, hipY: 2.50, hipX: .16, legW: .27, armW: .2, hand: .125, up: .84, fore: .74, thigh: 1.06, shin: 1.02 },
  grandma: { heads: 4.5, kid: 0, sex: 'f', cy: .55, R: .36, T: .46, B: .45, chin: .14, neck: .11, shY: 1.13, sw: .55, waist: 1.95, hipY: 2.40, hipX: .155, legW: .24, armW: .175, hand: .115, up: .78, fore: .70, thigh: 1.00, shin: .98 }
};
const ROLE_KO = { '남자아이': 'boy', '여자아이': 'girl', '아빠': 'man', '남자': 'man', '엄마': 'woman', '여자': 'woman', '할아버지': 'grandpa', '할머니': 'grandma', '선생님': 'woman' };
// 아이 키를 1로 볼 때 어른 키 (row 에서 같은 줄에 섞을 때)
const REL = { boy: 1, girl: 1, man: 1.32, woman: 1.26, grandpa: 1.24, grandma: 1.16 };
const HAIRS = ['short', 'sidepart', 'buzz', 'spiky', 'curly', 'bob', 'ponytail', 'pigtails', 'long', 'bun', 'bald'];
const HAIR_BY_ROLE = {
  boy: ['short', 'sidepart', 'buzz', 'spiky', 'curly', 'short', 'sidepart'],
  girl: ['bob', 'ponytail', 'pigtails', 'long', 'bun', 'ponytail', 'bob', 'curly'],
  man: ['short', 'sidepart', 'buzz', 'curly', 'short'],
  woman: ['bob', 'long', 'ponytail', 'bun', 'curly'],
  grandpa: ['bald', 'buzz', 'sidepart'],
  grandma: ['bun', 'curly', 'bob']
};
// 자세: 각도는 아래쪽 기준, + 는 보는 쪽(facing). [위팔, 아래팔], [넓적다리, 정강이]
const POSE = {
  stand: { armF: [9, 4], armB: [-9, -4], legF: [2, 0], legB: [-2, 0] },
  wave:  { armF: [162, 174], armB: [-9, -4], legF: [2, 0], legB: [-2, 0], open: 1 },
  walk:  { armF: [10, 18], armB: [-16, -8], legF: [19, 8], legB: [-15, -30], side: 1 },
  run:   { armF: [34, 118], armB: [-46, 18], legF: [58, -18], legB: [-24, -42], side: 1, lean: .16 },
  sit:   { armF: [20, 76], armB: [14, 72], legF: [88, 1], legB: [84, -3], side: 1, seat: 1 },
  hold:  { armF: [14, -112], armB: [-14, 112], legF: [2, 0], legB: [-2, 0] },
  back:  { armF: [9, 4], armB: [-9, -4], legF: [2, 0], legB: [-2, 0], back: 1 }
};
const POSES = ['stand', 'wave', 'walk', 'run', 'sit', 'hold', 'back'];
const POSE_KO = { '서기': 'stand', '손들기': 'wave', '손 들기': 'wave', '걷기': 'walk', '달리기': 'run', '앉기': 'sit', '들기': 'hold', '뒷모습': 'back' };
const ITEMS = ['book', 'ball', 'box', 'balloon', 'flag', 'bag'];

const fmt = (v) => String(Math.round(v * 10) / 10);
const rad = (d) => d * Math.PI / 180;
function color(c, def) { if (!c) return def; if (NAMED[c]) return NAMED[c]; return /^(#[0-9a-fA-F]{3,8}|rgb|hsl)/.test(String(c)) ? c : def; }
function rng(seed) {
  let a = 0;
  if (typeof seed === 'string') { for (let i = 0; i < seed.length; i++) a = (a * 31 + seed.charCodeAt(i)) >>> 0; } else a = (Number(seed) || 1) >>> 0;
  a = (a * 2654435761 + 12345) >>> 0;
  const next = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  next(); next();
  return { next, pick: (L) => L[Math.floor(next() * L.length) % L.length], chance: (p) => next() < p };
}
function mix(c1, c2, t) {
  const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const a = p(c1), b = p(c2);
  return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

// 문제에 자주 나오는 이름으로 남녀 짐작 (모르는 이름은 seed 로)
const GIRL_NAMES = '서연 하윤 수아 지아 하은 서윤 민서 예린 유나 채원 소희 은지 지현 수빈 다은 예은 서현 나연 유진 혜원 미나 영희 지혜 수진 은서 지은 가은 윤서 소율 아린 하린 예나 서아 채은 지유 다인 수연 민지 보람 소연 지수 은비 혜진 미소 선아 수지 아영 나은 세아 예서 시은 주아 하율 이서 혜인 유리 해린 다현 소윤 민주 나래 슬기 진아 경희 정희 순희 지은이 지윤'.split(' ');
const BOY_NAMES = '민준 도윤 지훈 예준 태오 도현 지호 민수 준서 시우 하준 주원 건우 현우 우진 선우 서준 철수 태민 준호 동현 승민 재민 지성 민호 성민 준우 은우 유준 정우 승우 지환 승현 시윤 준혁 도훈 민재 현준 지후 이준 태윤 우현 진우 영수 상우 동민 준영 민규 태양 한결 시후 로운 지섭 기현 재윤 윤호 경민 형준 석진 영호 동수 길동 진호 승호 태현 민혁 도진 준수 영민 재현 성훈 대한'.split(' ');
function roleFromName(n) {
  if (!n) return null;
  n = String(n).trim();
  const F = { '엄마': 'woman', '어머니': 'woman', '이모': 'woman', '고모': 'woman', '선생님': 'woman', '할머니': 'grandma', '누나': 'girl', '언니': 'girl',
    '아빠': 'man', '아버지': 'man', '삼촌': 'man', '할아버지': 'grandpa', '형': 'boy', '오빠': 'boy' };
  if (F[n]) return F[n];
  if (GIRL_NAMES.indexOf(n) >= 0) return 'girl';
  if (BOY_NAMES.indexOf(n) >= 0) return 'boy';
  return null;
}

// ---------- 1. 속성 정하기 (seed 로 고정) ----------
function resolve(o) {
  o = o || {};
  const r = rng(o.seed == null ? 1 : o.seed);
  let role = ROLE_KO[o.role] || o.role || roleFromName(o.name) || (r.chance(0.5) ? 'boy' : 'girl');
  if (!ROLE[role]) throw new Error('PEOPLE: 모르는 role ' + role);
  const RO = ROLE[role];
  let pose = POSE_KO[o.pose] || o.pose || 'stand';
  if (!POSE[pose]) throw new Error('PEOPLE: 모르는 pose ' + pose);
  const hair = o.hair || r.pick(HAIR_BY_ROLE[role]);
  if (HAIRS.indexOf(hair) < 0) throw new Error('PEOPLE: 모르는 hair ' + hair);
  const old = role === 'grandpa' || role === 'grandma';
  const hairColor = color(o.hairColor, old ? HAIRC[r.pick(['gray', 'white', 'gray'])] : HAIRC[r.pick(['black', 'black', 'dark', 'dark', 'brown'])]);
  const skin = o.skin != null ? (typeof o.skin === 'number' ? SKINS[o.skin % SKINS.length] : o.skin) : SKINS[r.pick([0, 1, 1, 2, 2, 3, 4])];
  // 옷
  let top, sleeve, bottom;
  const tk = r.next();
  if (role === 'boy') { top = 'tee'; sleeve = tk < .6 ? 'short' : 'long'; bottom = r.chance(.6) ? 'pants' : 'shorts'; }
  else if (role === 'girl') { const k = r.next(); top = k < .3 ? 'dress' : 'tee'; sleeve = tk < .6 ? 'short' : 'long'; bottom = top === 'dress' ? 'none' : (k < .62 ? 'skirt' : k < .85 ? 'pants' : 'shorts'); }
  else if (role === 'man') { top = r.chance(.6) ? 'collar' : 'tee'; sleeve = top === 'collar' ? 'long' : (tk < .5 ? 'short' : 'long'); bottom = 'pants'; }
  else if (role === 'woman') { const k = r.next(); top = k < .3 ? 'dress' : k < .65 ? 'collar' : 'tee'; sleeve = tk < .5 ? 'short' : 'long'; bottom = top === 'dress' ? 'none' : (r.chance(.5) ? 'skirt' : 'pants'); }
  else if (role === 'grandpa') { top = 'cardigan'; sleeve = 'long'; bottom = 'pants'; }
  else { top = 'cardigan'; sleeve = 'long'; bottom = 'longskirt'; }
  if (o.top) top = o.top; if (o.sleeve) sleeve = o.sleeve; if (o.bottom) bottom = o.bottom;
  if (top === 'dress') bottom = 'none';
  const topColor = color(o.shirt, r.pick(TOPS));
  let botColor = color(o.pants, (bottom === 'skirt' || bottom === 'longskirt') ? r.pick(old ? ['#8a5830', '#5b5f6b', '#3d5a99', '#a070e8'] : TOPS) : r.pick(PANTS));
  if (botColor === topColor) botColor = bottom === 'pants' || bottom === 'shorts' ? '#3d5a99' : '#5b5f6b';
  const shoes = color(o.shoes, r.pick(old ? ['#3a3b48', '#8a5830'] : SHOES));
  const bag = o.bag != null ? o.bag : (RO.kid && r.chance(.35));
  const bagColor = color(o.bagColor, r.pick(BAGS));
  const glasses = o.glasses != null ? o.glasses : r.chance({ boy: .08, girl: .06, man: .3, woman: .15, grandpa: .65, grandma: .45 }[role]);
  const facing = o.facing === -1 || o.facing === 'left' ? -1 : 1;
  const item = o.item || (pose === 'hold' ? r.pick(['book', 'ball', 'box', 'balloon']) : null);
  if (item && ITEMS.indexOf(item) < 0) throw new Error('PEOPLE: 모르는 item ' + item);
  const itemColor = color(o.itemColor, r.pick(BAGS));
  const back = !!(o.back || POSE[pose].back);
  const hat = !!o.hat, hatColor = color(typeof o.hat === 'string' ? o.hat : o.hatColor, '#f05454');
  return { hat, hatColor, role, pose, hair, hairColor, skin, top, sleeve, bottom, topColor, botColor, shoes, bag, bagColor, glasses, facing, item, itemColor, back,
    tie: r.pick(['#f05454', '#ff85b8', '#ffd43b', '#4d94f0', '#a070e8']), sock: r.chance(.7) ? '#ffffff' : null };
}

// ---------- 2. 그리기 바탕 ----------
function canvas(cx, by, h, f, footY, ow) {
  const out = [];
  const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  const boxes = {}; let sec = 'ground';
  const X = (x) => cx + f * x * h, Y = (y) => by + (y - footY) * h;
  const grow1 = (b, px, py, r) => { b.x0 = Math.min(b.x0, px - r); b.x1 = Math.max(b.x1, px + r); b.y0 = Math.min(b.y0, py - r); b.y1 = Math.max(b.y1, py + r); };
  const grow = (px, py, r) => { grow1(box, px, py, r); grow1(boxes[sec] = boxes[sec] || { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity }, px, py, r); };
  const P = (x, y, r) => { const a = X(x), b = Y(y); grow(a, b, (r || 0) * h + ow / 2); return fmt(a) + ',' + fmt(b); };
  const st = (o, fill) => {
    o = o || {};
    let s = ` fill="${fill || 'none'}"`;
    if (o.stroke !== false) s += ` stroke="${o.stroke || INK}" stroke-width="${fmt(o.sw || ow)}" stroke-linejoin="round" stroke-linecap="round"`;
    if (o.opacity != null) s += ` opacity="${o.opacity}"`;
    return s;
  };
  const C = {
    out, box, boxes, X, Y, h, ow,
    section(name) { sec = name; out.push('\u0001' + name); },
    d(cmds) {
      return cmds.map((c) => {
        if (c[0] === 'Z') return 'Z';
        const ps = []; for (let i = 1; i < c.length; i += 2) ps.push(P(c[i], c[i + 1]));
        return c[0] + ps.join(' ');
      }).join(' ');
    },
    path(cmds, fill, o) { out.push(`<path d="${C.d(cmds)}"${st(o, fill)}/>`); },
    poly(pts, fill, o) { C.path(pts.map((p, i) => [i ? 'L' : 'M', p[0], p[1]]).concat([['Z']]), fill, o); },
    blob(pts, fill, o) { C.path(smooth(pts), fill, o); },
    ellipse(x, y, rx, ry, fill, o) {
      o = o || {};
      const rot = (o.rot || 0) * f;
      const a = X(x), b = Y(y), RX = rx * h, RY = ry * h;
      grow(a, b, Math.max(RX, RY) + ow / 2);
      out.push(`<ellipse cx="${fmt(a)}" cy="${fmt(b)}" rx="${fmt(RX)}" ry="${fmt(RY)}"${rot ? ` transform="rotate(${fmt(rot)} ${fmt(a)} ${fmt(b)})"` : ''}${st(o, fill)}/>`);
    },
    // 굵은 외곽선 + 평면색 팔다리 (관절은 둥글게)
    limb(pts, w, fill, o) {
      o = o || {};
      const pp = pts.map((p) => P(p[0], p[1], w / 2)).join(' ');
      if (o.stroke !== false) out.push(`<polyline points="${pp}" fill="none" stroke="${INK}" stroke-width="${fmt(w * h + 2 * ow)}" stroke-linecap="round" stroke-linejoin="round"/>`);
      out.push(`<polyline points="${pp}" fill="none" stroke="${fill}" stroke-width="${fmt(w * h)}" stroke-linecap="round" stroke-linejoin="round"/>`);
    },
    line(pts, w, col) { out.push(`<polyline points="${pts.map((p) => P(p[0], p[1])).join(' ')}" fill="none" stroke="${col || INK}" stroke-width="${fmt(w)}" stroke-linecap="round" stroke-linejoin="round"/>`); },
    raw(s) { out.push(s); }
  };
  return C;
}
// 닫힌 매끈한 곡선(Catmull-Rom → 베지에)
function smooth(pts) {
  const n = pts.length, cmds = [['M', pts[0][0], pts[0][1]]];
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    cmds.push(['C', p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]]);
  }
  cmds.push(['Z']);
  return cmds;
}
const arcPts = (cx, cy, rx, ry, a0, a1, n, wob) => {   // 수학 각도(위가 +), y 는 아래가 +
  const L = [];
  for (let i = 0; i <= n; i++) {
    const a = rad(a0 + (a1 - a0) * i / n), k = wob ? (i % 2 ? 1 + wob : 1) : 1;
    L.push([cx + rx * k * Math.cos(a), cy - ry * k * Math.sin(a)]);
  }
  return L;
};
const tr = (L, dx, dy) => L.map((p) => [p[0] + dx, p[1] + dy]);
const mirror = (L) => L.map((p) => [-p[0], p[1]]).reverse();

// ---------- 3. 머리카락 ----------
// 반환: {back: [모양...], front: [모양...]}  모양 = {pts, sharp} 또는 {ell:[x,y,rx,ry,rot], fill}
function hairShapes(A, RO, backView) {
  const R = RO.R, T = RO.T, hc = A.hairColor, st = A.hair;
  const skull = (ex, ey, wob, n) => arcPts(0, -.02, R + ex, T + ey, 192, -12, n || 12, wob);
  const back = [], front = [];
  const add = (L, pts, extra) => L.push(Object.assign({ pts, fill: hc }, extra || {}));
  if (backView) {
    if (st === 'bald') {
      add(front, [[-R - .01, -.12], [-R * .7, .1], [0, .16], [R * .7, .1], [R + .01, -.12], [R + .03, .2], [R * .6, .36], [0, .4], [-R * .6, .36], [-R - .03, .2]]);
      return { back, front };
    }
    const wob = st === 'curly' ? .06 : 0, spiky = st === 'spiky';
    let nape = [[R + .03, .26], [R * .55, .36], [0, .38], [-R * .55, .36], [-R - .03, .26]];
    if (st === 'bob') nape = [[R + .1, .38], [R * .5, .44], [-R * .5, .44], [-R - .1, .38]];
    if (st === 'long') nape = [[R + .14, .95], [R * .4, 1.02], [-R * .4, 1.02], [-R - .14, .95]];
    const top = skull(st === 'buzz' ? .02 : .05, st === 'buzz' ? .03 : .07, wob || (spiky ? .14 : 0), spiky ? 14 : 16);
    add(front, top.concat(nape), { sharp: spiky });
    if (st === 'ponytail') add(front, [[-.1, -.1], [.1, -.1], [.14, .35], [.06, .82], [-.06, .82], [-.14, .35]]);
    if (st === 'pigtails') { add(front, [[R - .05, .0], [R + .3, .25], [R + .16, .66], [R + .02, .3]]); add(front, mirror([[R - .05, .0], [R + .3, .25], [R + .16, .66], [R + .02, .3]])); }
    if (st === 'bun') front.push({ ell: [0, -T + .02, .2, .19], fill: hc });
    if (st === 'ponytail') front.push({ ell: [0, -.1, .07, .05], fill: A.tie });
    return { back, front };
  }
  // 앞모습
  switch (st) {
    case 'short': {
      const u = RO.kid ? 0 : .08;   // 어른은 이마를 더 드러낸다
      add(front, skull(.05, .07).concat([[R + .03, .1 - u * 1.5], [R - .03, .1 - u * 1.5], [R - .04, -.12 - u], [R * .6, -.22 - u], [R * .2, -.18 - u], [-R * .2, -.23 - u], [-R * .6, -.19 - u], [-R + .04, -.12 - u], [-R + .03, .1 - u * 1.5], [-R - .03, .1 - u * 1.5]]));
      break;
    }
    case 'sidepart': {
      const u = RO.kid ? 0 : .06;
      add(front, skull(.06, .08).concat([[R + .03, .08 - u], [R - .03, .08 - u], [R - .05, -.16 - u], [R * .55, -.3 - u * .5], [R * .1, -.3 - u * .5], [-R * .3, -.2 - u], [-R * .7, -.1 - u], [-R + .03, .0 - u], [-R + .03, .08 - u], [-R - .03, .08 - u]]));
      break;
    }
    case 'buzz':
      add(front, skull(.02, .035).concat([[R + .01, -.02], [R - .03, -.02], [R - .06, -.2], [R * .5, -.31], [-R * .5, -.31], [-R + .06, -.2], [-R + .03, -.02], [-R - .01, -.02]]));
      break;
    case 'spiky':
      add(front, skull(.04, .06, .16, 14).concat([[R + .03, .06], [R - .03, .06], [R - .04, -.12], [R * .6, -.24], [R * .38, -.13], [R * .12, -.25], [-R * .14, -.14], [-R * .4, -.25], [-R * .66, -.15], [-R + .04, -.12], [-R + .03, .06], [-R - .03, .06]]), { sharp: true });
      break;
    case 'curly':
      add(front, skull(.08, .09, .07, 18).concat([[R + .07, .14], [R - .02, .1], [R - .04, -.1], [R * .55, -.2], [0, -.17], [-R * .55, -.2], [-R + .04, -.1], [-R + .02, .1], [-R - .07, .14]]));
      break;
    case 'bob':
      add(back, arcPts(0, -.02, R + .11, T + .1, 200, -20, 12).concat([[R + .12, .4], [R * .45, .44], [-R * .45, .44], [-R - .12, .4]]));
      add(front, skull(.07, .09).concat([[R + .1, .34], [R - .01, .34], [R - .03, .0], [R * .6, -.13], [0, -.12], [-R * .6, -.13], [-R + .03, .0], [-R + .01, .34], [-R - .1, .34]]));
      break;
    case 'long':
      add(back, arcPts(0, -.02, R + .12, T + .1, 205, -25, 12).concat([[R + .2, .95], [R * .3, 1.02], [-R * .3, 1.02], [-R - .2, .95]]));
      add(front, skull(.07, .09).concat([[R + .1, .5], [R - .01, .45], [R - .02, .02], [R * .6, -.22], [R * .15, -.36], [0, -T + .1], [-R * .15, -.36], [-R * .6, -.22], [-R + .02, .02], [-R + .01, .45], [-R - .1, .5]]));
      break;
    case 'ponytail':
      add(back, [[-R * .3, -T + .02], [-R - .14, -.3], [-R - .34, .05], [-R - .3, .5], [-R - .2, .66], [-R - .12, .3], [-R * .5, -.1]]);
      add(front, skull(.06, .08).concat([[R + .03, .1], [R - .03, .1], [R - .04, -.12], [R * .45, -.25], [-R * .05, -.17], [-R * .5, -.22], [-R + .04, -.1], [-R + .03, .1], [-R - .03, .1]]));
      front.push({ ell: [-R - .08, -.3, .07, .05, -40], fill: A.tie, late: true });
      break;
    case 'pigtails': {
      const tail = [[R - .04, -.08], [R + .3, .18], [R + .2, .62], [R + .1, .58], [R + .02, .25]];
      add(back, tail); add(back, mirror(tail));
      add(front, skull(.06, .08).concat([[R + .04, .08], [R - .03, .08], [R - .03, -.08], [R * .5, -.2], [R * .1, -.3], [0, -T + .12], [-R * .1, -.3], [-R * .5, -.2], [-R + .03, -.08], [-R + .03, .08], [-R - .04, .08]]));
      front.push({ ell: [R + .06, -.06, .06, .06], fill: A.tie, late: true });
      front.push({ ell: [-R - .06, -.06, .06, .06], fill: A.tie, late: true });
      break;
    }
    case 'bun':
      back.push({ ell: [0, -T - .1, .19, .17], fill: hc });
      add(front, skull(.03, .045).concat([[R + .02, .02], [R - .03, .02], [R - .06, -.18], [R * .5, -.31], [.04, -.28], [-.04, -.28], [-R * .5, -.31], [-R + .06, -.18], [-R + .03, .02], [-R - .02, .02]]));
      break;
    case 'bald':
      front.push({ ell: [R - .02, -.0, .085, .19, 8], fill: hc });
      front.push({ ell: [-R + .02, -.0, .085, .19, -8], fill: hc });
      break;
  }
  return { back, front };
}
function drawShapes(C, L, hx, cy) {
  L.forEach((s) => {
    if (s.ell) { const e = s.ell; C.ellipse(hx + e[0], cy + e[1], e[2], e[3], s.fill, { rot: e[4] || 0 }); return; }
    const pts = tr(s.pts, hx, cy);
    if (s.sharp) C.poly(pts, s.fill); else C.blob(pts, s.fill);
  });
}

// ---------- 4. 물건 ----------
function drawItem(C, A, kind, x, y, s) {
  const ic = A.itemColor;
  if (kind === 'book') {
    C.poly([[x - .32 * s, y - .25 * s], [x + .32 * s, y - .25 * s], [x + .32 * s, y + .25 * s], [x - .32 * s, y + .25 * s]], ic);
    C.poly([[x - .26 * s, y - .19 * s], [x + .02 * s, y - .19 * s], [x + .02 * s, y - .03 * s], [x - .26 * s, y - .03 * s]], '#ffffff', { sw: C.ow * .7 });
    C.line([[x + .22 * s, y - .25 * s], [x + .22 * s, y + .25 * s]], C.ow * .8);
  } else if (kind === 'ball') {
    C.ellipse(x, y, .3 * s, .3 * s, ic);
    C.path([['M', x - .3 * s, y], ['Q', x, y + .12 * s, x + .3 * s, y]], 'none', { sw: C.ow * .8 });
    C.path([['M', x, y - .3 * s], ['Q', x - .1 * s, y, x, y + .3 * s]], 'none', { sw: C.ow * .8 });
  } else if (kind === 'box') {
    C.poly([[x - .3 * s, y - .28 * s], [x + .3 * s, y - .28 * s], [x + .3 * s, y + .28 * s], [x - .3 * s, y + .28 * s]], ic);
    C.poly([[x - .06 * s, y - .28 * s], [x + .06 * s, y - .28 * s], [x + .06 * s, y + .28 * s], [x - .06 * s, y + .28 * s]], '#ffffff', { sw: C.ow * .7 });
  } else if (kind === 'balloon') {
    C.line([[x, y], [x + .05, y - .45], [x - .03, y - .85]], C.ow * .7);
    C.ellipse(x - .03, y - 1.2, .3, .36, ic);
    C.ellipse(x - .12, y - 1.32, .06, .09, '#ffffff', { stroke: false, opacity: .55 });
    C.poly([[x - .07, y - .82], [x + .01, y - .82], [x - .03, y - .87]], ic, { sw: C.ow * .7 });
  } else if (kind === 'flag') {
    C.line([[x, y + .2], [x, y - .95]], C.ow * 1.3, '#8a5830');
    C.poly([[x, y - .95], [x + .5, y - .8], [x, y - .62]], ic);
  } else if (kind === 'bag') {
    C.path([['M', x - .12, y + .02], ['Q', x, y - .16, x + .12, y + .02]], 'none', { sw: C.ow * 1.2 });
    C.poly([[x - .22, y + .02], [x + .22, y + .02], [x + .25, y + .38], [x - .25, y + .38]], ic);
  }
}

// ---------- 5. 사람 한 명 ----------
function draw(cx, by, opts) {
  opts = opts || {};
  const A = resolve(opts);
  const RO = ROLE[A.role];
  const PS = Object.assign({}, POSE[A.pose]);
  if (A.pose === 'hold' && (A.item === 'balloon' || A.item === 'flag')) { PS.armF = [160, 172]; PS.armB = [-9, -4]; }
  if (A.pose === 'hold' && A.item === 'bag') { PS.armF = [8, 3]; PS.armB = [-9, -4]; }
  const H = +(opts.height || 100), h = H / RO.heads, f = A.facing;
  const ow = Math.max(1.1, Math.min(2.3, h * .075));
  const side = !!PS.side, lean = PS.lean || 0;
  const { cy, R, T, B, shY, hipY, hipX: hx0, legW, armW } = RO;
  const hipX = side ? hx0 * .6 : hx0;
  const sw = side ? RO.sw * .9 : RO.sw;
  const LN = (x, y) => [x + lean * (hipY - y), y];         // 상체 기울이기
  // 다리
  const leg = (hip, a) => {
    const k = [hip[0] + RO.thigh * Math.sin(rad(a[0])), hip[1] + RO.thigh * Math.cos(rad(a[0]))];
    const an = [k[0] + RO.shin * Math.sin(rad(a[1])), k[1] + RO.shin * Math.cos(rad(a[1]))];
    return { hip, k, an, a2: a[1] };
  };
  const legB = leg([-hipX, hipY], PS.legB), legF = leg([hipX, hipY], PS.legF);
  const shoeRx = legW * (RO.kid ? .66 : .74), shoeRy = legW * (RO.kid ? .36 : .34);
  const shoe = (L, outward) => {
    if (!side) return { x: L.an[0] + outward * .025, y: L.an[1] + .06, rot: 0, bot: L.an[1] + .06 + shoeRy };
    const t = rad(L.a2), d = [Math.sin(t), Math.cos(t)], toe = [Math.cos(t), -Math.sin(t)];
    const x = L.an[0] + toe[0] * shoeRx * .45 + d[0] * .05, y = L.an[1] + toe[1] * shoeRx * .45 + d[1] * .05;
    const rot = Math.atan2(toe[1], toe[0]) * 180 / Math.PI;
    const ext = Math.sqrt(Math.pow(shoeRx * Math.sin(rad(rot)), 2) + Math.pow(shoeRy * Math.cos(rad(rot)), 2));
    return { x, y, rot, bot: y + ext };
  };
  const shB = shoe(legB, -1), shF = shoe(legF, 1);
  const footY = Math.max(shB.bot, shF.bot);
  const C = canvas(cx, by, h, f, footY, ow);
  const sk = A.skin, skLine = mix(sk, '#8a4a2a', .45);
  C.section('ground');
  // 그림자
  C.ellipse((legB.an[0] + legF.an[0]) / 2, footY, Math.max(.5, Math.abs(legF.an[0] - legB.an[0]) / 2 + .35), .09, '#000', { stroke: false, opacity: .08 });
  // 의자(앉기)
  if (PS.seat && opts.seat !== false) {
    const sy = hipY + legW * .5, sx0 = -.45, sx1 = .5;
    C.limb([[sx0 + .08, sy], [sx0 + .12, footY]], .09, '#b87d4b');
    C.limb([[sx1 - .08, sy], [sx1 - .12, footY]], .09, '#b87d4b');
    C.poly([[sx0, sy], [sx1, sy], [sx1, sy + .13], [sx0, sy + .13]], '#e0b088');
  }
  // 머리 위치
  const head = LN(0, cy), hxp = head[0], hyp = head[1];
  const HS = hairShapes(A, RO, A.back);
  C.section('hairback');
  if (!A.back) drawShapes(C, HS.back, hxp, hyp);
  // 팔 계산
  const shJ = (s) => { const p = LN(s * (sw - .11), shY + .13); return p; };
  const arm = (s, a) => {
    const sp = shJ(s), e = [sp[0] + RO.up * Math.sin(rad(a[0])), sp[1] + RO.up * Math.cos(rad(a[0]))];
    const w = [e[0] + RO.fore * Math.sin(rad(a[1])), e[1] + RO.fore * Math.cos(rad(a[1]))];
    return { sp, e, w, a2: a[1] };
  };
  const aB = arm(-1, PS.armB), aF = arm(1, PS.armF);
  const drawArm = (a) => {
    const pts = [a.sp, a.e, a.w];
    if (A.sleeve === 'long' || A.top === 'cardigan') {
      C.limb(pts, armW * 1.12, A.top === 'cardigan' ? A.topColor : A.topColor);
    } else {
      C.limb(pts, armW, sk);
      const t = .42, m = [a.sp[0] + (a.e[0] - a.sp[0]) * t, a.sp[1] + (a.e[1] - a.sp[1]) * t];
      C.limb([a.sp, m], armW * 1.38, A.top === 'dress' ? A.topColor : A.topColor);
    }
  };
  const drawHand = (a, open) => {
    const t = rad(a.a2), d = [Math.sin(t), Math.cos(t)];
    const hr = RO.hand * (open ? 1.15 : 1);
    const x = a.w[0] + d[0] * hr * .55, y = a.w[1] + d[1] * hr * .55;
    const rot = -a.a2;
    if (open) C.ellipse(x - d[1] * hr * .7 * -1, y + d[0] * hr * .7 * -1, hr * .35, hr * .55, sk, { rot: rot + 35 });
    C.ellipse(x, y, hr * .9, hr * 1.12, sk, { rot });
  };
  // 뒤쪽 팔(옆 자세에서 몸 뒤)
  const noArms = !!opts.noArms;
  C.section('arms');
  if (side && !noArms) { drawArm(aB); drawHand(aB); }
  C.section('legs');
  // 엉덩이(바지)
  const hw = hipX + legW / 2 + (RO.sex === 'f' && !RO.kid ? .07 : .04);
  const pantsLike = A.bottom === 'pants' || A.bottom === 'shorts';
  if (pantsLike) C.path([['M', -hw, hipY - .22], ['L', hw, hipY - .22], ['L', hw + .01, hipY + .06], ['Q', hipX * .4, hipY + .2, 0, hipY + .2], ['Q', -hipX * .4, hipY + .2, -hw - .01, hipY + .06], ['Z']], A.botColor);
  // 다리
  [legB, legF].forEach((L) => {
    const pts = [L.hip, L.k, L.an];
    const along = (t) => t <= .5 ? [L.hip[0] + (L.k[0] - L.hip[0]) * t * 2, L.hip[1] + (L.k[1] - L.hip[1]) * t * 2] : [L.k[0] + (L.an[0] - L.k[0]) * (t - .5) * 2, L.k[1] + (L.an[1] - L.k[1]) * (t - .5) * 2];
    if (A.bottom === 'pants') C.limb(pts, legW * 1.05, A.botColor);
    else {
      C.limb(pts, legW * .92, sk);
      if (A.sock && RO.kid) C.limb([along(.86), L.an], legW * .96, A.sock);
      if (A.bottom === 'shorts') C.limb([L.hip, along(.3)], legW * 1.25, A.botColor);
    }
  });
  // 신발
  [[shB, legB], [shF, legF]].forEach(([s]) => C.ellipse(s.x, s.y, shoeRx, shoeRy, A.shoes, { rot: s.rot }));
  // 치마
  const skirtTop = hipY - .28;
  if (A.bottom === 'skirt' || A.bottom === 'longskirt' || A.top === 'dress') {
    const len = A.bottom === 'longskirt' ? RO.thigh + RO.shin * .7 : (RO.kid ? .62 : RO.thigh * .85);
    const bot = hipY + len - (side ? .05 : 0), top = A.top === 'dress' ? RO.waist : skirtTop;
    const wTop = hw - .02, wBot = hw + .1 + len * .22;
    const sc = A.top === 'dress' ? A.topColor : A.botColor;
    if (PS.seat) {
      // 앉으면 치마가 넓적다리 위를 덮는다
      const kx = Math.max(legF.k[0], legB.k[0]) + legW * .55, ky = hipY - legW * .6;
      const drop = A.bottom === 'longskirt' ? RO.shin * .75 : (RO.kid ? .08 : .2);
      C.path([['M', -wTop, top], ['L', wTop, top], ['Q', kx * .6, ky - .05, kx, ky], ['L', kx + .06, hipY + legW * .5 + drop], ['Q', kx * .5, hipY + legW * .7 + drop, -hw - .06, hipY + .3], ['Z']], sc);
    } else C.path([['M', -wTop, top], ['L', wTop, top], ['L', wBot, bot - .04], ['Q', 0, bot + .06, -wBot, bot - .04], ['Z']], sc);
  }
  C.section('body');
  // 목
  const nw = RO.neck;
  C.poly([LN(-nw, cy + .3), LN(nw, cy + .3), LN(nw, shY + .08), LN(-nw, shY + .08)], sk);
  // 몸통
  const ww = RO.sex === 'f' && !RO.kid ? sw * .74 : sw * .88;
  const hem = A.top === 'dress' ? RO.waist + .06 : hipY + (pantsLike ? .08 : .04);
  const hwT = A.top === 'dress' ? ww : Math.max(hw + .02, RO.sex === 'm' ? sw * .7 : 0);
  const top = shY;
  const tp = [['M', ...LN(-nw - .05, top)], ['L', ...LN(nw + .05, top)], ['C', ...LN(sw - .14, top), ...LN(sw, top + .02), ...LN(sw + .01, top + .2)],
    ['L', ...LN(ww, RO.waist)], ['L', ...LN(hwT, hem)], ['Q', ...LN(0, hem + .04), ...LN(-hwT, hem)], ['L', ...LN(-ww, RO.waist)],
    ['L', ...LN(-sw - .01, top + .2)], ['C', ...LN(-sw, top + .02), ...LN(-sw + .14, top), ...LN(-nw - .05, top)], ['Z']];
  C.path(tp, A.topColor);
  // 옷 세부
  if (!A.back) {
    if (A.top === 'collar') {
      C.path([['M', ...LN(-nw - .03, top - .005)], ['L', ...LN(0, top + .2)], ['L', ...LN(nw + .03, top - .005)], ['Z']], sk, { stroke: false });
      const fl = mix(A.topColor, '#ffffff', .55);
      C.poly([LN(-nw - .06, top - .03), LN(-.015, top + .2), LN(-nw - .15, top + .13)], fl, { sw: ow * .8 });
      C.poly([LN(nw + .06, top - .03), LN(.015, top + .2), LN(nw + .15, top + .13)], fl, { sw: ow * .8 });
      C.line([LN(0, top + .22), LN(0, hem - .05)].map((p) => p), ow * .6, mix(A.topColor, INK, .45));
    } else if (A.top === 'cardigan') {
      C.path([['M', ...LN(-nw - .06, top - .005)], ['L', ...LN(0, top + .42)], ['L', ...LN(nw + .06, top - .005)], ['Z']], '#ffffff', { sw: ow * .8 });
      C.path([['M', ...LN(-nw - .01, top - .005)], ['Q', ...LN(0, top + .12), ...LN(nw + .01, top - .005)], ['Z']], sk, { stroke: false });
      C.line([LN(0, top + .42), LN(0, hem)], ow * .8);
      [.55, .8, 1.05].forEach((t) => { const p = LN(.06, top + t); if (p[1] < hem - .05) C.ellipse(p[0], p[1], .035, .035, mix(A.topColor, INK, .5), { stroke: false }); });
    } else {
      C.path([['M', ...LN(-nw - .03, top - .005)], ['Q', ...LN(0, top + .15), ...LN(nw + .03, top - .005)], ['Z']], sk, { stroke: false });
      C.path([['M', ...LN(-nw - .03, top)], ['Q', ...LN(0, top + .15), ...LN(nw + .03, top)]], 'none', { sw: ow * .85 });
    }
    if (A.top === 'dress') C.line([LN(-ww + .02, RO.waist), LN(ww - .02, RO.waist)], ow * .7, mix(A.topColor, INK, .35));
    if (A.bag) {
      C.limb([LN(-(sw - .2), top + .02), LN(-(sw - .22), top + .62)], .07, A.bagColor);
      C.limb([LN(sw - .2, top + .02), LN(sw - .22, top + .62)], .07, A.bagColor);
    }
  } else {
    if (A.bag) {
      const p0 = LN(-sw * .72, top + .16), p1 = LN(sw * .72, hipY - .12);
      C.path([['M', p0[0] + .1, p0[1]], ['L', p1[0] - .1, p0[1]], ['Q', p1[0], p0[1], p1[0], p0[1] + .1], ['L', p1[0], p1[1] - .08], ['Q', p1[0], p1[1], p1[0] - .1, p1[1]],
        ['L', p0[0] + .1, p1[1]], ['Q', p0[0], p1[1], p0[0], p1[1] - .08], ['L', p0[0], p0[1] + .1], ['Q', p0[0], p0[1], p0[0] + .1, p0[1]], ['Z']], A.bagColor);
      const q0 = LN(-sw * .45, (top + hipY) / 2 + .12), q1 = LN(sw * .45, hipY - .22);
      C.poly([[q0[0], q0[1]], [q1[0], q0[1]], [q1[0], q1[1]], [q0[0], q1[1]]], mix(A.bagColor, '#ffffff', .3), { sw: ow * .8 });
    }
  }
  C.section('arms');
  // 앞 팔
  const fronts = side ? [aF] : [aB, aF];
  if (!noArms) fronts.forEach(drawArm);
  // 물건
  if (A.item) {
    if (A.item === 'balloon' || A.item === 'flag') drawItem(C, A, A.item, aF.w[0], aF.w[1] - .02, 1);
    else if (A.item === 'bag') drawItem(C, A, 'bag', aF.w[0] + .02, aF.w[1] + .06, 1);
    else { const mx = (aB.w[0] + aF.w[0]) / 2, my = (aB.w[1] + aF.w[1]) / 2; drawItem(C, A, A.item, mx, my + .02, RO.kid ? 1 : 1.1); }
  }
  if (!noArms) fronts.forEach((a) => drawHand(a, PS.open && a === aF));
  C.section('head');
  // 머리
  const ear = (s) => C.ellipse(hxp + s * (R - .015), hyp + .07, .075, .105, sk);
  if (side && !A.back) ear(-1); else { ear(-1); ear(1); }
  // 얼굴 윤곽(턱이 조금 좁은 달걀꼴)
  const face = [];
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2, s = Math.sin(a);
    const x = R * Math.cos(a) * (s > 0 ? 1 - RO.chin * s * s : 1), y = s > 0 ? B * s : T * s;
    face.push([hxp + x, hyp + y]);
  }
  C.blob(face, sk);
  if (A.back) {
    drawShapes(C, HS.front, hxp, hyp);
    if (A.hat) C.blob(tr(arcPts(0, -.04, R + .07, T + .11, 186, -6, 10).concat([[R + .07, -.06], [0, -.1], [-R - .07, -.06]]), hxp, hyp), A.hatColor);
  } else {
    const dx = side ? .07 : 0, big = h >= 14;
    const ex = RO.kid ? .155 : .135, ey = RO.kid ? .06 : .05, er = RO.kid ? .048 : .04;
    [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * ex, hyp + ey, er, er * 1.25, INK, { stroke: false }));
    if (big) [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * ex + .015, hyp + ey - .02, er * .35, er * .35, '#ffffff', { stroke: false }));
    if (h >= 18) [-1, 1].forEach((s) => C.path([['M', hxp + dx + s * (ex - .07), hyp + ey - .13], ['Q', hxp + dx + s * ex, hyp + ey - .17, hxp + dx + s * (ex + .07), hyp + ey - .12]], 'none', { sw: Math.max(.8, h * .032), stroke: mix(A.hairColor, INK, .3) }));
    if (big) C.path([['M', hxp + dx + .005, hyp + .14], ['Q', hxp + dx + .04, hyp + .2, hxp + dx - .01, hyp + .215]], 'none', { sw: Math.max(.8, h * .028), stroke: skLine });
    C.path([['M', hxp + dx - .075, hyp + .285], ['Q', hxp + dx, hyp + .34, hxp + dx + .075, hyp + .285]], 'none', { sw: Math.max(.9, h * .034), stroke: '#a3463c' });
    if (RO.kid) [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * .25, hyp + .2, .07, .045, '#ff8f8f', { stroke: false, opacity: .3 }));
    if (A.role === 'grandpa' || A.role === 'grandma') [-1, 1].forEach((s) => C.path([['M', hxp + dx + s * .2, hyp + .2], ['Q', hxp + dx + s * .17, hyp + .25, hxp + dx + s * .12, hyp + .3]], 'none', { sw: Math.max(.7, h * .022), stroke: skLine }));
    drawShapes(C, HS.front.filter((s) => !s.late), hxp, hyp);
    drawShapes(C, HS.front.filter((s) => s.late), hxp, hyp);
    if (A.hat) {
      const hc = A.hatColor;
      C.blob(tr(arcPts(0, -.04, R + .07, T + .11, 186, -6, 10).concat([[R + .07, -.1], [R * .4, -.16], [-R * .4, -.16], [-R - .07, -.1]]), hxp, hyp), hc);
      C.ellipse(hxp + (side ? .2 : 0), hyp - .15, side ? R * .8 : R * .92, .075, mix(hc, INK, .25));
      C.ellipse(hxp, hyp - T - .1, .05, .04, mix(hc, INK, .25), { stroke: false });
    }
    if (A.glasses && h >= 10) {
      const gr = RO.kid ? .11 : .1;
      [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * ex, hyp + ey, gr, gr * .85, 'none', { sw: Math.max(.9, h * .03) }));
      C.line([[hxp + dx - ex + gr, hyp + ey], [hxp + dx + ex - gr, hyp + ey]], Math.max(.9, h * .03));
    }
  }
  // 부분만 그리기: part = 'full'(기본) | 'bust'(머리+몸통) | 'head'(머리만)
  const part = opts.part || 'full';
  const allow = { full: null, bust: { hairback: 1, body: 1, arms: 1, head: 1 }, head: { hairback: 1, head: 1 } }[part];
  let cur = 'ground', body = '';
  C.out.forEach((e) => { if (e.charCodeAt(0) === 1) { cur = e.slice(1); return; } if (!allow || allow[cur]) body += e; });
  let box = C.box;
  if (allow) {
    box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    Object.keys(allow).forEach((k) => { const b = C.boxes[k]; if (b) { box.x0 = Math.min(box.x0, b.x0); box.y0 = Math.min(box.y0, b.y0); box.x1 = Math.max(box.x1, b.x1); box.y1 = Math.max(box.y1, b.y1); } });
  }
  return { svg: `<g class="person" data-role="${A.role}" data-pose="${A.pose}">${body}</g>`, box, attrs: A, height: H,
    joints: { shoulderF: [C.X(aF.sp[0]), C.Y(aF.sp[1])], shoulderB: [C.X(aB.sp[0]), C.Y(aB.sp[1])], handF: [C.X(aF.w[0]), C.Y(aF.w[1])], handB: [C.X(aB.w[0]), C.Y(aB.w[1])],
      head: [C.X(hxp), C.Y(hyp)], armWidth: armW * h, outline: ow } };
}
function person(cx, by, opts) { return draw(cx, by, opts).svg; }
// 머리(얼굴)만 또는 상반신만: (cx, cy) = 얼굴 가운데, size = 얼굴 높이(px)
function head(cx, cy, opts) {
  opts = opts || {};
  const A = resolve(opts), RO = ROLE[A.role];
  const o = Object.assign({ part: 'head' }, opts, { height: (opts.size || 36) / (RO.T + RO.B) * RO.heads });
  const d0 = draw(0, 0, o);
  return draw(cx - d0.joints.head[0], cy - d0.joints.head[1], o).svg;
}
function describe(opts) {
  const A = resolve(opts);
  return { role: A.role, pose: A.pose, hair: A.hair, top: A.top, bottom: A.bottom, glasses: A.glasses, bag: A.bag, item: A.item, back: A.back };
}
function heightFor(role, childPx) { return childPx * (REL[ROLE_KO[role] || role] || 1); }

// ---------- 6. 글자 ----------
function label(t, x, y, size) {
  if (typeof FIGSTYLE !== 'undefined' && FIGSTYLE.text) return FIGSTYLE.text(String(t), x, y, { fontSize: size });
  const e = String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<text x="${fmt(x)}" y="${fmt(y)}" font-size="${size}" text-anchor="middle" dominant-baseline="central" fill="#000000" font-family="'Malgun Gothic', sans-serif">${e}</text>`;
}

// ---------- 7. 한 줄 배치(겹치지 않게) ----------
function row(list, o) {
  o = o || {};
  const n = typeof list === 'number' ? list : list.length;
  const H0 = o.height || 90, roles = o.roles;
  const items = [];
  let prev = [];
  for (let i = 0; i < n; i++) {
    const base = typeof list === 'number' ? {} : (list[i] || {});
    let it, A;
    // 이웃(앞 두 명)과 머리 모양·윗옷 색·역할이 겹치지 않게 seed 를 골라 다양하게
    for (let t = 0; t < 12; t++) {
      it = Object.assign({ seed: 'r' + (o.seed == null ? 1 : o.seed) + '-' + i + '-' + t }, o.pose ? { pose: o.pose } : {}, o.facing != null ? { facing: o.facing } : {},
        roles ? { role: roles[i % roles.length] } : {}, o.item ? { item: o.item } : {}, o.labels && o.labels[i] != null ? { name: o.labels[i] } : {}, base);
      A = resolve(it);
      if (base.seed != null) break;
      if (!prev.some((p) => p.hair === A.hair || p.topColor === A.topColor) && !(prev[0] && prev[0].role === A.role && t < 4 && !roles)) break;
    }
    items.push(it); prev = [A].concat(prev).slice(0, 2);
  }
  const relH = (it) => it.height || H0 * (o.sameHeight ? 1 : (REL[ROLE_KO[it.role] || it.role] || 1));
  const measure = (k) => items.map((it) => { const d = draw(0, 0, Object.assign({}, it, { height: relH(it) * k })); return d.box; });
  let k = 1, B = measure(1);
  const wsum = (bx) => bx.reduce((s, b) => s + (b.x1 - b.x0), 0);
  const avail = o.x1 != null && o.x0 != null ? o.x1 - o.x0 : Infinity;
  const fsL = o.labelSize || Math.max(12, Math.min(18, H0 * .2));
  // 이름표가 서로 닿지 않을 만큼 사이를 둔다(한글 한 자 ≈ 글자 크기)
  const labelGap = (bx) => {
    if (!o.labels) return 0;
    let g = 0;
    for (let i = 0; i + 1 < n; i++) {
      const need = (String(o.labels[i] || '').length + String(o.labels[i + 1] || '').length) * fsL * .5 + fsL * .4;
      g = Math.max(g, need - ((bx[i].x1 - bx[i].x0) + (bx[i + 1].x1 - bx[i + 1].x0)) / 2);
    }
    return g;
  };
  let gap0 = Math.max(o.gap != null ? o.gap : H0 * .06, labelGap(B));
  let total = wsum(B) + gap0 * (n - 1);
  for (let it = 0; it < 3 && total > avail; it++) {
    k *= (avail - gap0 * (n - 1)) / wsum(B); B = measure(k);
    gap0 = Math.max(o.gap != null ? o.gap : H0 * .06, labelGap(B)); total = wsum(B) + gap0 * (n - 1);
  }
  let gap = gap0;
  if (isFinite(avail) && total < avail && n > 1 && o.spread !== false) {
    const extra = Math.min((avail - total) / (n - 1), (o.maxGap != null ? o.maxGap : H0 * .45) - gap0);
    if (extra > 0) { gap += extra; total += extra * (n - 1); }
  }
  let x = isFinite(avail) ? o.x0 + (o.align === 'left' ? 0 : (avail - total) / 2) : (o.x0 || 0);
  const by = o.by || 0, xs = [], boxes = [];
  let out = '';
  items.forEach((it, i) => {
    const cxp = x - B[i].x0;
    const d = draw(cxp, by, Object.assign({}, it, { height: relH(it) * k }));
    out += d.svg; xs.push(cxp); boxes.push(d.box);
    x += (B[i].x1 - B[i].x0) + gap;
  });
  if (o.labels) {
    const fs = fsL;
    const top = Math.min.apply(null, boxes.map((b) => b.y0));
    o.labels.forEach((t, i) => { if (t != null && t !== '' && i < n) out += label(t, xs[i], o.labelPos === 'above' ? top - fs * .75 : by + fs * .95, fs); });
  }
  return { svg: out, xs, height: H0 * k, scale: k, boxes, width: total, gap };
}

// ---------- 8. 독립 svg ----------
function wrap(inner, box, pad) {
  const x0 = box.x0 - pad, y0 = box.y0 - pad, w = box.x1 - box.x0 + 2 * pad, hh = box.y1 - box.y0 + 2 * pad;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fmt(x0)} ${fmt(y0)} ${fmt(w)} ${fmt(hh)}" width="${fmt(w)}" height="${fmt(hh)}"><rect x="${fmt(x0)}" y="${fmt(y0)}" width="${fmt(w)}" height="${fmt(hh)}" fill="#ffffff"/>${inner}</svg>`;
}
function svg(opts, o) {
  o = o || {};
  const d = draw(0, 0, Object.assign({}, opts, { height: o.height || opts.height || 160 }));
  return wrap(d.svg, d.box, o.pad != null ? o.pad : 8);
}
function queueScene(o) {
  o = o || {};
  const H = o.height || 100, n = o.count || 5;
  const r = row(n, Object.assign({}, o, { by: 0, x0: 0 }));
  const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  r.boxes.forEach((b) => { box.x0 = Math.min(box.x0, b.x0); box.y0 = Math.min(box.y0, b.y0); box.x1 = Math.max(box.x1, b.x1); box.y1 = Math.max(box.y1, b.y1); });
  if (o.labels) box.y1 = Math.max(box.y1, H * .45);
  let bg = '';
  if (o.ground) bg = `<rect x="${fmt(box.x0 - 14)}" y="${fmt(-H * .08)}" width="${fmt(box.x1 - box.x0 + 28)}" height="${fmt(H * .2)}" rx="8" fill="#a6e3a1"/>`;
  return wrap(bg + r.svg, box, 12);
}

// ---------- 9. 손·팔 조각 (식탁 장면 등) ----------
function hand(x, y, o) {
  o = o || {};
  // size = 손바닥 폭(px). (x,y) = 손목. angle 0 이면 손가락이 위로.
  const sz = o.size || 14, sk = o.skin || SKINS[1], ow = o.sw || Math.max(1.1, Math.min(2.2, sz * .07)), a = o.angle || 0;
  const tf = (px, py) => { const c = Math.cos(rad(a)), s = Math.sin(rad(a)); return [x + px * c - py * s, y + px * s + py * c]; };
  const P = (px, py) => { const p = tf(px, py); return fmt(p[0]) + ',' + fmt(p[1]); };
  const finger = (p0, p1, w) => `<polyline points="${P(...p0)} ${P(...p1)}" fill="none" stroke="${INK}" stroke-width="${fmt(w + 2 * ow)}" stroke-linecap="round"/><polyline points="${P(...p0)} ${P(...p1)}" fill="none" stroke="${sk}" stroke-width="${fmt(w)}" stroke-linecap="round"/>`;
  const palm = (w, hgt) => `<path d="M${P(-w / 2, -hgt * .55)} Q${P(-w / 2, -hgt * .78)} ${P(-w * .2, -hgt * .78)} L${P(w * .25, -hgt * .78)} Q${P(w / 2, -hgt * .78)} ${P(w / 2, -hgt * .5)} L${P(w * .42, hgt * .05)} Q${P(w * .35, hgt * .25)} ${P(0, hgt * .25)} Q${P(-w * .38, hgt * .25)} ${P(-w * .45, hgt * .02)} Z" fill="${sk}" stroke="${INK}" stroke-width="${fmt(ow)}" stroke-linejoin="round"/>`;
  const fw = sz * .2, W = sz, Hh = sz * .95;
  let s = '';
  if (o.fingers != null) {
    // 손바닥이 보이게 세운 손, fingers = 편 손가락 수(0~5). 검지·중지·약지·새끼·엄지 순으로 편다.
    const up = Math.max(0, Math.min(5, Math.round(o.fingers)));
    const open = new Set([1, 2, 3, 4, 0].slice(0, up));
    const fx = [0, -W * .3, -W * .1, W * .1, W * .3], fl = [0, .95, 1.05, .95, .78];
    for (let i = 1; i < 5; i++) {
      const base = [fx[i], -Hh * .6];
      s += finger(base, open.has(i) ? [fx[i] * 1.08, -Hh * .6 - sz * fl[i] * .72] : [fx[i], -Hh * .72], fw);
    }
    s += palm(W, Hh);
    if (open.has(0)) s += finger([-W * .38, -Hh * .05], [-W * .78, -Hh * .45], fw * 1.05);
    else s += finger([-W * .36, -Hh * .02], [W * .05, -Hh * .3], fw * 1.05);   // 접은 엄지는 손바닥을 가로지른다
    return s;
  }
  // 손등이 보이는 손(물건을 잡거나 뻗은 손)
  for (let i = 1; i < 5; i++) s += finger([(-W * .3 + (i - 1) * W * .2), -Hh * .55], [(-W * .3 + (i - 1) * W * .2) * 1.05, -Hh * .55 - sz * .32], fw);
  s += palm(W, Hh * .9);
  s += finger([-W * .38, -Hh * .1], [-W * .62, -Hh * .45], fw * 1.05);
  return s;
}
function reachArm(p0, p1, o) {
  o = o || {};
  const w = o.width || 16, ow = o.sw || 2, sl = color(o.sleeve, '#4d94f0'), sk = o.skin || SKINS[1];
  const pp = (a, b) => `${fmt(a[0])},${fmt(a[1])} ${fmt(b[0])},${fmt(b[1])}`;
  const m = [p0[0] + (p1[0] - p0[0]) * (o.sleeveRatio || .78), p0[1] + (p1[1] - p0[1]) * (o.sleeveRatio || .78)];
  let s = `<polyline points="${pp(p0, p1)}" fill="none" stroke="${INK}" stroke-width="${fmt(w * .8 + 2 * ow)}" stroke-linecap="round"/><polyline points="${pp(p0, p1)}" fill="none" stroke="${sk}" stroke-width="${fmt(w * .8)}" stroke-linecap="round"/>`;
  s += `<polyline points="${pp(p0, m)}" fill="none" stroke="${INK}" stroke-width="${fmt(w + 2 * ow)}" stroke-linecap="round"/><polyline points="${pp(p0, m)}" fill="none" stroke="${sl}" stroke-width="${fmt(w)}" stroke-linecap="round"/>`;
  const ang = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) * 180 / Math.PI;
  s += hand(p1[0], p1[1], { size: w * 1.1, skin: sk, sw: ow, angle: ang + 90 });
  return s;
}

return { VERSION: '1128', INK, SKINS, HAIRS, POSES, ITEMS, ROLES: Object.keys(ROLE), REL, draw, person, head, describe, row, svg, queueScene, hand, reachArm, heightFor, label, resolve };
})();
if (typeof module === 'object' && module && /people\.js$/.test(module.filename || '')) module.exports = PEOPLE;
FIGSTYLE.declutterOn = true;
// ===== FIGSTYLE_END =====

function escapeXml(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function escapeXmlS09(s) { return escapeXml(s); }
function escapeXmlS06(s) { return escapeXml(s); }
function escXmlS13(s) { return escapeXml(s); }
function escXmlK04(s) { return escapeXml(s); }
function formatSvgNumberS06(n) { return String(n); }
function isItalicVarS06(s) { return /^[a-zA-Z]$/.test(String(s).trim()); }
function isItalicVarS13(s) { return /^[a-zA-Z]$/.test(String(s).trim()); }
function makeSvgEnvelopeS06(w, h, els) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:100%;height:auto;background:#fff">${Array.isArray(els) ? els.join('') : els}</svg>`;
}
function formatMathTextK04(s) { return escapeXml(s); }
function fmtQ06N(n) { return Number(n).toFixed(2); }
function formatMathTextQ06N(s) { return escapeXml(s); }
function buildBallRowsQ06N(w, b, cx, topY, r) {
  const els = [];
  const total = w + b;
  const cols = Math.min(4, total || 1);
  for (let i = 0; i < total; i++) {
    const col = i % cols, row = Math.floor(i / cols);
    const bx = cx + (col - (cols - 1) / 2) * (r * 2.2);
    const by = topY - row * (r * 2.1);
    const fill = i < w ? '#ffffff' : '#111111';
    els.push(`<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${r}" fill="${fill}" stroke="#111111" stroke-width="1.3"/>`);
  }
  return els;
}
function expandBoundsS13(b, x, y) {
  if (x < b.minX) b.minX = x; if (x > b.maxX) b.maxX = x;
  if (y < b.minY) b.minY = y; if (y > b.maxY) b.maxY = y;
}
function expandBoundsBoxS13(b, box) {
  expandBoundsS13(b, box.x0, box.y0);
  expandBoundsS13(b, box.x1, box.y1);
}
function estimateTextBoxS13(x, y, txt, sz, anchor) {
  const w = String(txt).length * sz * 0.6;
  const h = sz * 1.2;
  const x0 = anchor === 'middle' ? x - w / 2 : (anchor === 'end' ? x - w : x);
  return { x0, y0: y - h * 0.8, x1: x0 + w, y1: y + h * 0.2 };
}
function boxesOverlapS13(a, b, pad) {
  const p = pad || 0;
  return !(a.x1 + p < b.x0 || b.x1 + p < a.x0 || a.y1 + p < b.y0 || b.y1 + p < a.y0);
}
function buildSvgS13(els, b, maxW) {
  const x0 = Math.floor(b.minX - 10), y0 = Math.floor(b.minY - 10);
  const w = Math.ceil((b.maxX - b.minX) + 20), h = Math.ceil((b.maxY - b.minY) + 20);
  const vw = Math.max(w, 200), vh = Math.max(h, 140);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${vw} ${vh}" width="${Math.min(maxW || vw, vw)}" style="max-width:100%;height:auto;background:#fff">${Array.isArray(els) ? els.join('') : els}</svg>`;
}

function drawNumberLineK04(input) {
    if (!input || !Array.isArray(input.range) || input.range.length !== 2) {
      throw new Error("drawNumberLineK04: range [min, max]가 필요합니다.");
    }
    const minV = Number(input.range[0]);
    const maxV = Number(input.range[1]);
    const step = input.step === undefined ? 1 : Number(input.step);
    if (!Number.isFinite(minV) || !Number.isFinite(maxV) || minV >= maxV || !Number.isFinite(step) || step <= 0) {
      throw new Error("drawNumberLineK04: 올바른 range와 step이 필요합니다.");
    }

    const points = Array.isArray(input.points) ? input.points : [];
    for (const pt of points) {
      const v = Number(pt.value);
      if (!Number.isFinite(v) || v < minV || v > maxV) {
        throw new Error("drawNumberLineK04: 점의 값이 range 범위 밖입니다.");
      }
    }

    const targetW = Math.max(340, Math.min(420, Number(input.width) || 380));
    const totalH = 96;
    const axisY = 50;
    const leftArrowX = 16;
    const rightArrowX = targetW - 16;
    const spanLeft = 44;
    const spanRight = targetW - 44;
    const mapX = (v) => spanLeft + ((v - minV) / (maxV - minV)) * (spanRight - spanLeft);

    const parts = [];
    parts.push(`<rect x="0" y="0" width="${targetW}" height="${totalH}" fill="#ffffff"/>`);
    parts.push(`<line x1="${leftArrowX}" y1="${axisY}" x2="${rightArrowX}" y2="${axisY}" stroke="#000000" stroke-width="1.5"/>`);
    parts.push(`<polygon points="${leftArrowX},${axisY} ${leftArrowX + 8},${axisY - 4} ${leftArrowX + 8},${axisY + 4}" fill="#000000"/>`);
    parts.push(`<polygon points="${rightArrowX},${axisY} ${rightArrowX - 8},${axisY - 4} ${rightArrowX - 8},${axisY + 4}" fill="#000000"/>`);

    const count = Math.round((maxV - minV) / step);
    for (let i = 0; i <= count; i++) {
      const v = Math.round((minV + i * step) * 1e9) / 1e9;
      if (v > maxV + 1e-9) break;
      const x = mapX(v);
      parts.push(`<line x1="${x.toFixed(2)}" y1="${axisY - 5}" x2="${x.toFixed(2)}" y2="${axisY + 5}" stroke="#000000" stroke-width="1.2"/>`);
      const labelTxt = formatMathTextK04(v);
      parts.push(
        `<text x="${x.toFixed(2)}" y="${axisY + 23}" text-anchor="middle" font-family="serif" font-size="14" fill="#000000">${escXmlK04(labelTxt)}</text>`
      );
    }

    for (const pt of points) {
      const x = mapX(Number(pt.value));
      parts.push(`<circle cx="${x.toFixed(2)}" cy="${axisY}" r="4" fill="#000000"/>`);
      if (pt.label) {
        const isVar = /^[A-Za-z]$/.test(String(pt.label).trim());
        const styleAttr = isVar ? ` font-style="italic"` : "";
        parts.push(
          `<text x="${x.toFixed(2)}" y="${axisY - 14}" text-anchor="middle" font-family="serif" font-size="14"${styleAttr} fill="#000000">${escXmlK04(pt.label)}</text>`
        );
      }
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${targetW}" height="${totalH}" viewBox="0 0 ${targetW} ${totalH}">${parts.join("")}</svg>`;
  }

function drawBalanceScaleQ06N(input) {
    if (!input || !input.left || !input.right) {
      throw new Error("drawBalanceScaleQ06N: left and right ball counts are required");
    }
    const lw = Number(input.left.white) || 0;
    const lb = Number(input.left.black) || 0;
    const rw = Number(input.right.white) || 0;
    const rb = Number(input.right.black) || 0;
    if (lw < 0 || lb < 0 || rw < 0 || rb < 0 || !Number.isInteger(lw) || !Number.isInteger(lb) || !Number.isInteger(rw) || !Number.isInteger(rb)) {
      throw new Error("drawBalanceScaleQ06N: ball counts must be non-negative integers");
    }

    const W = Math.max(340, Math.min(420, Number(input.width) || 380));
    const cx = W / 2;
    const leftPanX = cx - 96;
    const rightPanX = cx + 96;
    const panY = 112;
    const panRx = 54;
    const ballR = 13;
    const parts = [];

    // Draw balls on a pan
    const drawPanBalls = (centerX, whiteCnt, blackCnt) => {
      const rows = buildBallRowsQ06N(whiteCnt, blackCnt);
      for (let r = 0; r < rows.length; r++) {
        const row = rows[r];
        const y = panY - ballR - r * (ballR * 1.72);
        const startX = centerX - ((row.length - 1) * (ballR * 2.02)) / 2;
        for (let i = 0; i < row.length; i++) {
          const x = startX + i * (ballR * 2.02);
          const isBlack = row[i] === "B";
          parts.push(
            `<circle cx="${fmtQ06N(x)}" cy="${fmtQ06N(y)}" r="${ballR}" fill="${isBlack ? "#444" : "#f6f6f6"}" stroke="#111" stroke-width="1.4"/>`
          );
          if (isBlack) {
            parts.push(
              `<path d="M${fmtQ06N(x - 6)} ${fmtQ06N(y - 5)} A6 6 0 0 1 ${fmtQ06N(x + 2)} ${fmtQ06N(y - 8)}" fill="none" stroke="#ddd" stroke-width="1.4" stroke-linecap="round"/>`
            );
          } else {
            parts.push(
              `<path d="M${fmtQ06N(x - 7)} ${fmtQ06N(y + 4)} A8 8 0 0 0 ${fmtQ06N(x + 6)} ${fmtQ06N(y + 5)}" fill="none" stroke="#bbb" stroke-width="1.2" stroke-linecap="round"/>`
            );
          }
        }
      }
    };

    // Pans
    const drawPan = (px) => {
      parts.push(
        `<ellipse cx="${fmtQ06N(px)}" cy="${panY}" rx="${panRx}" ry="11" fill="#fff" stroke="#111" stroke-width="1.5"/>`
      );
      parts.push(
        `<path d="M${fmtQ06N(px - panRx)} ${panY} Q${fmtQ06N(px)} ${panY + 20} ${fmtQ06N(px + panRx)} ${panY}" fill="#e0e0e0" stroke="#111" stroke-width="1.5"/>`
      );
    };

    drawPan(leftPanX);
    drawPan(rightPanX);
    drawPanBalls(leftPanX, lw, lb);
    drawPanBalls(rightPanX, rw, rb);

    // Beam & fulcrum
    const beamY = panY + 28;
    parts.push(
      `<polyline points="${fmtQ06N(leftPanX)},${panY + 10} ${fmtQ06N(leftPanX)},${beamY} ${fmtQ06N(rightPanX)},${beamY} ${fmtQ06N(rightPanX)},${panY + 10}" fill="none" stroke="#222" stroke-width="2" stroke-linejoin="round"/>`
    );
    parts.push(
      `<polygon points="${fmtQ06N(cx)},${beamY - 12} ${fmtQ06N(cx - 24)},${beamY + 28} ${fmtQ06N(cx + 24)},${beamY + 28}" fill="#fff" stroke="#111" stroke-width="1.5"/>`
    );
    parts.push(
      `<polygon points="${fmtQ06N(cx - 24)},${beamY + 28} ${fmtQ06N(cx + 24)},${beamY + 28} ${fmtQ06N(cx + 30)},${beamY + 42} ${fmtQ06N(cx - 30)},${beamY + 42}" fill="#dcdcdc" stroke="#111" stroke-width="1.5"/>`
    );
    parts.push(
      `<circle cx="${fmtQ06N(cx)}" cy="${beamY}" r="3" fill="#111"/>`
    );

    let curY = beamY + 56;

    // Optional steps box
    if (Array.isArray(input.steps) && input.steps.length > 0) {
      const boxX = 16;
      const boxW = W - 32;
      const lineH = 24;
      const boxH = 18 + input.steps.length * lineH;
      parts.push(
        `<rect x="${boxX}" y="${curY}" width="${boxW}" height="${boxH}" fill="#fff" stroke="#222" stroke-width="1.2"/>`
      );
      for (let i = 0; i < input.steps.length; i++) {
        parts.push(
          `<text x="${boxX + 12}" y="${curY + 22 + i * lineH}" font-family="'Malgun Gothic', sans-serif" font-size="13" fill="#111">${formatMathTextQ06N(input.steps[i])}</text>`
        );
      }
      curY += boxH + 14;
    }

    const totalH = Math.round(curY);
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${totalH}" viewBox="0 0 ${W} ${totalH}" style="background:#fff">` +
      parts.join("") +
      `</svg>`
    );
  }

function escP22(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function ccwP22(ax, ay, bx, by, cx, cy) {
  return (cy - ay) * (bx - ax) - (by - ay) * (cx - ax);
}

function segIntersectP22(x1, y1, x2, y2, x3, y3, x4, y4) {
  const d1 = ccwP22(x3, y3, x4, y4, x1, y1);
  const d2 = ccwP22(x3, y3, x4, y4, x2, y2);
  const d3 = ccwP22(x1, y1, x2, y2, x3, y3);
  const d4 = ccwP22(x1, y1, x2, y2, x4, y4);
  if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) return true;
  const onSeg = (px, py, qx, qy, rx, ry) =>
    Math.min(px, rx) - 1e-6 <= qx && qx <= Math.max(px, rx) + 1e-6 &&
    Math.min(py, ry) - 1e-6 <= qy && qy <= Math.max(py, ry) + 1e-6;
  if (Math.abs(d1) < 1e-6 && onSeg(x3, y3, x1, y1, x4, y4)) return true;
  if (Math.abs(d2) < 1e-6 && onSeg(x3, y3, x2, y2, x4, y4)) return true;
  if (Math.abs(d3) < 1e-6 && onSeg(x1, y1, x3, y3, x2, y2)) return true;
  if (Math.abs(d4) < 1e-6 && onSeg(x1, y1, x4, y4, x2, y2)) return true;
  return false;
}

function boxHitsSegP22(box, s) {
  const [x1, y1, x2, y2] = s;
  if (x1 >= box.x1 && x1 <= box.x2 && y1 >= box.y1 && y1 <= box.y2) return true;
  if (x2 >= box.x1 && x2 <= box.x2 && y2 >= box.y1 && y2 <= box.y2) return true;
  if (segIntersectP22(x1, y1, x2, y2, box.x1, box.y1, box.x2, box.y1)) return true;
  if (segIntersectP22(x1, y1, x2, y2, box.x2, box.y1, box.x2, box.y2)) return true;
  if (segIntersectP22(x1, y1, x2, y2, box.x2, box.y2, box.x1, box.y2)) return true;
  if (segIntersectP22(x1, y1, x2, y2, box.x1, box.y2, box.x1, box.y1)) return true;
  return false;
}

function boxHitsAnySegP22(box, segs, pad) {
  const b = { x1: box.x1 - pad, y1: box.y1 - pad, x2: box.x2 + pad, y2: box.y2 + pad };
  for (let i = 0; i < segs.length; i++) {
    if (boxHitsSegP22(b, segs[i])) return true;
  }
  return false;
}

function boxOverlapsAnyP22(box, boxes) {
  for (let i = 0; i < boxes.length; i++) {
    const o = boxes[i];
    if (!(box.x2 <= o.x1 || o.x2 <= box.x1 || box.y2 <= o.y1 || o.y2 <= box.y1)) return true;
  }
  return false;
}

function estimateTextBoxP22(cx, cy, text) {
  const s = String(text);
  let w = 0;
  for (let i = 0; i < s.length; i++) {
    w += s.charCodeAt(i) > 127 ? 12 : 7.8;
  }
  w = Math.max(12, w + 4);
  const h = 14;
  return { x1: cx - w / 2, y1: cy - h / 2, x2: cx + w / 2, y2: cy + h / 2 };
}

function isItalicVarP22(text) {
  const s = String(text).trim();
  return /^[a-zA-Z]$/.test(s);
}


let drawParallelSceneP22 = function (input) {
    if (!input) throw new Error('Invalid input for drawParallelSceneP22');
    const resolvedPts = {};
    const lineDefs = {};

    const resolvePt = (ref) => {
      if (Array.isArray(ref)) return ref;
      if (typeof ref === 'string' && resolvedPts[ref]) return resolvedPts[ref];
      throw new Error('Unknown point: ' + ref);
    };

    for (const ln of (input.lines || [])) {
      const p1 = resolvePt(ln.p1);
      const rad = (ln.angle * Math.PI) / 180;
      const dx = Math.cos(rad), dy = Math.sin(rad);
      const [back, fwd] = ln.extend || [60, 60];
      lineDefs[ln.id] = { p: p1, dx, dy, back, fwd, label: ln.label, labelSide: ln.labelSide };
    }

    const rawPts = input.points || {};
    for (let pass = 0; pass < 4; pass++) {
      for (const k of Object.keys(rawPts)) {
        if (resolvedPts[k]) continue;
        const spec = rawPts[k];
        if (Array.isArray(spec)) {
          resolvedPts[k] = spec;
        } else if (spec.type === 'intersect') {
          const L1 = lineDefs[spec.l1], L2 = lineDefs[spec.l2];
          if (!L1 || !L2) throw new Error('Invalid line in intersect');
          const det = L1.dx * (-L2.dy) - L1.dy * (-L2.dx);
          if (Math.abs(det) < 1e-8) throw new Error('Parallel lines in intersect');
          const rx = L2.p[0] - L1.p[0], ry = L2.p[1] - L1.p[1];
          const t = (rx * (-L2.dy) - ry * (-L2.dx)) / det;
          resolvedPts[k] = [L1.p[0] + t * L1.dx, L1.p[1] + t * L1.dy];
        } else if (spec.type === 'polar') {
          if (typeof spec.from === 'string' && !resolvedPts[spec.from]) continue;
          const f = resolvePt(spec.from);
          const rad = (spec.angle * Math.PI) / 180;
          resolvedPts[k] = [f[0] + spec.dist * Math.cos(rad), f[1] + spec.dist * Math.sin(rad)];
        }
      }
    }

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    const expandBox = (x, y) => {
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
    };

    const mathLines = [];
    for (const id of Object.keys(lineDefs)) {
      const L = lineDefs[id];
      if (L.back === 0 && L.fwd === 0) continue;
      const p1 = [L.p[0] - L.back * L.dx, L.p[1] - L.back * L.dy];
      const p2 = [L.p[0] + L.fwd * L.dx, L.p[1] + L.fwd * L.dy];
      expandBox(p1[0], p1[1]); expandBox(p2[0], p2[1]);
      mathLines.push({ p1, p2, label: L.label, labelSide: L.labelSide, dx: L.dx, dy: L.dy, back: L.back, fwd: L.fwd });
    }
    const mathSegs = [];
    for (const sg of (input.segments || [])) {
      const p1 = resolvePt(sg.from), p2 = resolvePt(sg.to);
      expandBox(p1[0], p1[1]); expandBox(p2[0], p2[1]);
      mathSegs.push({ p1, p2, dashed: !!sg.dashed });
    }
    for (const pg of (input.polygons || [])) {
      for (const pt of pg.points) {
        const p = resolvePt(pt);
        expandBox(p[0], p[1]);
      }
    }
    for (const k of Object.keys(resolvedPts)) expandBox(resolvedPts[k][0], resolvedPts[k][1]);

    const span = Math.max(maxX - minX, maxY - minY, 1);
    const scale = 300 / span;
    const pad = 42;
    const toSvg = ([x, y]) => [pad + (x - minX) * scale, pad + (maxY - y) * scale];

    const parts = [];
    const svgSegs = [];

    for (const pg of (input.polygons || [])) {
      const ptsStr = pg.points.map((p) => toSvg(resolvePt(p)).map((v) => v.toFixed(2)).join(',')).join(' ');
      parts.push(`<polygon points="${ptsStr}" fill="${escP22(pg.fill || '#e6e6e6')}" stroke="none"/>`);
    }

    for (const ln of mathLines) {
      const s1 = toSvg(ln.p1), s2 = toSvg(ln.p2);
      parts.push(`<line x1="${s1[0].toFixed(2)}" y1="${s1[1].toFixed(2)}" x2="${s2[0].toFixed(2)}" y2="${s2[1].toFixed(2)}" stroke="#000000" stroke-width="1.7" stroke-linecap="round"/>`);
      svgSegs.push([s1[0], s1[1], s2[0], s2[1]]);
    }

    for (const sg of mathSegs) {
      const s1 = toSvg(sg.p1), s2 = toSvg(sg.p2);
      const dash = sg.dashed ? ' stroke-dasharray="5,4"' : '';
      parts.push(`<line x1="${s1[0].toFixed(2)}" y1="${s1[1].toFixed(2)}" x2="${s2[0].toFixed(2)}" y2="${s2[1].toFixed(2)}" stroke="#000000" stroke-width="1.7" stroke-linecap="round"${dash}/>`);
      svgSegs.push([s1[0], s1[1], s2[0], s2[1]]);
    }

    const placedBoxes = [];
    let bMinX = 0, bMinY = 0;
    let bMaxX = (maxX - minX) * scale + 2 * pad;
    let bMaxY = (maxY - minY) * scale + 2 * pad;
    const trackBox = (box) => {
      placedBoxes.push(box);
      bMinX = Math.min(bMinX, box.x1 - 4); bMinY = Math.min(bMinY, box.y1 - 4);
      bMaxX = Math.max(bMaxX, box.x2 + 4); bMaxY = Math.max(bMaxY, box.y2 + 4);
    };

    for (const ln of mathLines) {
      if (!ln.label) continue;
      const s1 = toSvg(ln.p1), s2 = toSvg(ln.p2);
      const ux = s2[0] - s1[0], uy = s2[1] - s1[1];
      const len = Math.hypot(ux, uy) || 1;
      const nx = ux / len, ny = uy / len;
      let anchorPt = s2, dirX = nx, dirY = ny;
      if (ln.labelSide === 'left' && ln.back > 0) {
        anchorPt = s1; dirX = -nx; dirY = -ny;
      }
      const lx = anchorPt[0] + dirX * 14;
      const ly = anchorPt[1] + dirY * 14;
      const box = estimateTextBoxP22(lx, ly, ln.label);
      trackBox(box);
      const it = isItalicVarP22(ln.label) ? ' font-style="italic"' : '';
      parts.push(`<text x="${lx.toFixed(2)}" y="${(ly + 5).toFixed(2)}" text-anchor="middle" font-family="serif"${it} font-size="14" fill="#000000">${escP22(ln.label)}</text>`);
    }

    for (const ang of (input.angles || [])) {
      const v = toSvg(resolvePt(ang.vertex));
      const r = ang.radius || 22;
      let a1 = ang.ray1, a2 = ang.ray2;
      let sweep = ((a2 - a1) % 360 + 360) % 360;
      if (sweep === 0) sweep = 360;
      const rad1 = (a1 * Math.PI) / 180;
      const rad2 = ((a1 + sweep) * Math.PI) / 180;
      const p1 = [v[0] + r * Math.cos(rad1), v[1] - r * Math.sin(rad1)];
      const p2 = [v[0] + r * Math.cos(rad2), v[1] - r * Math.sin(rad2)];
      const largeArc = sweep > 180 ? 1 : 0;
      parts.push(`<path d="M ${p1[0].toFixed(2)} ${p1[1].toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}" fill="none" stroke="#000000" stroke-width="1.2"/>`);

      if (ang.label) {
        const midDeg = a1 + sweep / 2;
        const midRad = (midDeg * Math.PI) / 180;
        let cx = v[0] + (r + 14) * Math.cos(midRad);
        let cy = v[1] - (r + 14) * Math.sin(midRad);
        let box = estimateTextBoxP22(cx, cy, ang.label);

        if (ang.dx !== undefined || ang.dy !== undefined) {
          cx += ang.dx || 0;
          cy += ang.dy || 0;
          box = estimateTextBoxP22(cx, cy, ang.label);
        } else {
          const distSteps = [r + 14, r + 20, r + 26, r + 32, r + 38, r + 46, r + 54];
          const angOffsets = [0, 6, -6, 12, -12, 18, -18];
          let found = false;
          for (const d of distSteps) {
            for (const ao of angOffsets) {
              const tr = ((midDeg + ao) * Math.PI) / 180;
              const tx = v[0] + d * Math.cos(tr);
              const ty = v[1] - d * Math.sin(tr);
              const tb = estimateTextBoxP22(tx, ty, ang.label);
              if (!boxHitsAnySegP22(tb, svgSegs, 3) && !boxOverlapsAnyP22(tb, placedBoxes)) {
                cx = tx; cy = ty; box = tb; found = true; break;
              }
            }
            if (found) break;
          }
        }
        trackBox(box);
        const it = isItalicVarP22(ang.label) ? ' font-style="italic"' : '';
        parts.push(`<text x="${cx.toFixed(2)}" y="${(cy + 5).toFixed(2)}" text-anchor="middle" font-family="serif"${it} font-size="14" fill="#000000">${escP22(ang.label)}</text>`);
      }
    }

    for (const pl of (input.pointLabels || [])) {
      const name = typeof pl === 'string' ? pl : pl.point;
      const text = typeof pl === 'string' ? pl : (pl.text || pl.point);
      const p = toSvg(resolvePt(name));
      const dx = typeof pl === 'object' && pl.dx ? pl.dx : 0;
      const dy = typeof pl === 'object' && pl.dy ? pl.dy : -12;
      let cx = p[0] + dx, cy = p[1] + dy;
      let box = estimateTextBoxP22(cx, cy, text);
      if (typeof pl === 'string' || (pl.dx === undefined && pl.dy === undefined)) {
        const dirs = [-90, 90, 180, 0, -135, -45, 135, 45];
        for (const deg of dirs) {
          const tr = (deg * Math.PI) / 180;
          const tx = p[0] + 15 * Math.cos(tr);
          const ty = p[1] + 15 * Math.sin(tr);
          const tb = estimateTextBoxP22(tx, ty, text);
          if (!boxHitsAnySegP22(tb, svgSegs, 2.5) && !boxOverlapsAnyP22(tb, placedBoxes)) {
            cx = tx; cy = ty; box = tb; break;
          }
        }
      }
      trackBox(box);
      const it = isItalicVarP22(text) ? ' font-style="italic"' : '';
      parts.push(`<text x="${cx.toFixed(2)}" y="${(cy + 5).toFixed(2)}" text-anchor="middle" font-family="serif"${it} font-size="14" fill="#000000">${escP22(text)}</text>`);
    }

    const vw = Math.round(bMaxX - bMinX);
    const vh = Math.round(bMaxY - bMinY);
    const bg = `<rect x="${bMinX.toFixed(2)}" y="${bMinY.toFixed(2)}" width="${vw}" height="${vh}" fill="#ffffff"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${vw}" height="${vh}" viewBox="${bMinX.toFixed(2)} ${bMinY.toFixed(2)} ${vw} ${vh}">${bg}${parts.join('')}</svg>`;
  };

const _rawDrawP22 = drawParallelSceneP22;
drawParallelSceneP22 = function(input) {
  if (input && Array.isArray(input.angles) && input.angles.length > 1) {
    const byVertex = {};
    const clonedAngles = input.angles.map(a => ({ ...a }));
    clonedAngles.forEach((a) => {
      const key = Array.isArray(a.vertex) ? a.vertex.join(',') : String(a.vertex);
      if (!byVertex[key]) byVertex[key] = [];
      byVertex[key].push(a);
    });
    for (const key of Object.keys(byVertex)) {
      const grp = byVertex[key];
      if (grp.length > 1) {
        const pattern = [18, 27, 21, 30];
        grp.forEach((a, i) => { a.radius = pattern[i % pattern.length]; });
      }
    }
    return _rawDrawP22({ ...input, angles: clonedAngles });
  }
  return _rawDrawP22(input);
};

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
function fmtLin(a, b, v = 'x') {
  let s = '';
  if (a === 1) s = v;
  else if (a === -1) s = '-' + v;
  else if (a !== 0) s = a + v;
  if (b > 0) s += (s ? '+' : '') + b;
  else if (b < 0) s += String(b);
  return s || '0';
}
function fmtSigned(n) {
  return n >= 0 ? '+' + n : String(n);
}
function gcd(a, b) {
  a = Math.abs(a); b = Math.abs(b);
  while (b) { [a, b] = [b, a % b]; }
  return a || 1;
}
function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}
function fracTex(num, den) {
  if (den < 0) { num = -num; den = -den; }
  const g = gcd(num, den);
  num /= g; den /= g;
  if (den === 1) return String(num);
  const sign = num < 0 ? '-' : '';
  return `${sign}\\dfrac{${Math.abs(num)}}{${den}}`;
}
function rayDeg(P, Q) {
  return (Math.atan2(Q[1] - P[1], Q[0] - P[0]) * 180) / Math.PI;
}
const CIRCLED = ['①', '②', '③', '④', '⑤'];

function figTwoLinesOneTrans(angDeg, labels8, opts = {}) {
  const rad = (angDeg * Math.PI) / 180;
  const cx = 100, cy = 47.5;
  const lLabel = opts.lLabel !== undefined ? opts.lLabel : 'l';
  const mLabel = opts.mLabel !== undefined ? opts.mLabel : 'm';
  const nLabel = opts.nLabel !== undefined ? opts.nLabel : 'n';
  const lAng = opts.lAng || 0;
  const mAng = opts.mAng || 0;
  const angles = [];
  const addAng = (v, r1, r2, lbl) => {
    if (lbl) angles.push({ vertex: v, ray1: r1, ray2: r2, label: lbl, radius: 22 });
  };
  addAng('P', lAng, angDeg, labels8[0]);
  addAng('P', angDeg, 180 + lAng, labels8[1]);
  addAng('P', 180 + lAng, 180 + angDeg, labels8[2]);
  addAng('P', 180 + angDeg, 360 + lAng, labels8[3]);
  addAng('Q', mAng, angDeg, labels8[4]);
  addAng('Q', angDeg, 180 + mAng, labels8[5]);
  addAng('Q', 180 + mAng, 180 + angDeg, labels8[6]);
  addAng('Q', 180 + angDeg, 360 + mAng, labels8[7]);
  return drawParallelSceneP22({
    lines: [
      { id: 'l', p1: [0, 95], angle: lAng, extend: [15, 215], label: lLabel, labelSide: 'right' },
      { id: 'm', p1: [0, 0], angle: mAng, extend: [15, 215], label: mLabel, labelSide: 'right' },
      { id: 't', p1: [cx, cy], angle: angDeg, extend: [82, 82], label: nLabel, labelSide: 'right' }
    ],
    points: { P: { type: 'intersect', l1: 'l', l2: 't' }, Q: { type: 'intersect', l1: 'm', l2: 't' } },
    angles
  });
}

function figZigzag1(aDeg, bDeg, lblA, lblB, lblC, opts = {}) {
  const h1 = 48, h2 = 47;
  const xB = 120;
  const xA = xB - h1 / Math.tan((aDeg * Math.PI) / 180);
  const xC = xB - h2 / Math.tan((bDeg * Math.PI) / 180);
  const A = [xA, 95], B = [xB, 47], C = [xC, 0];
  const angles = [];
  if (lblA) angles.push({ vertex: 'A', ray1: rayDeg(A, B), ray2: 0, label: lblA, radius: 22 });
  if (lblC) angles.push({ vertex: 'C', ray1: 0, ray2: rayDeg(C, B), label: lblC, radius: 22 });
  if (lblB) angles.push({ vertex: 'B', ray1: rayDeg(B, A), ray2: 360 + rayDeg(B, C), label: lblB, radius: 20 });
  return drawParallelSceneP22({
    lines: [
      { id: 'l', p1: [0, 95], angle: 0, extend: [15, 215], label: 'l', labelSide: 'right' },
      { id: 'm', p1: [0, 0], angle: 0, extend: [15, 215], label: 'm', labelSide: 'right' }
    ],
    points: { A, B, C },
    segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }],
    angles
  });
}

function figZigzag2(aTop, aMid, aBot, lblA, lblB, lblC, lblD, opts = {}) {
  const B = [125, 70];
  const A = [B[0] - 35 / Math.tan((aTop * Math.PI) / 180), 105];
  const C = [B[0] - 35 / Math.tan((aMid * Math.PI) / 180), 35];
  const D = [C[0] + 35 / Math.tan((aBot * Math.PI) / 180), 0];
  const angles = [];
  if (lblA) {
    if (opts.aObt) angles.push({ vertex: 'A', ray1: 180, ray2: 360 + rayDeg(A, B), label: lblA, radius: 22 });
    else angles.push({ vertex: 'A', ray1: rayDeg(A, B), ray2: 0, label: lblA, radius: 22 });
  }
  if (lblB) angles.push({ vertex: 'B', ray1: rayDeg(B, A), ray2: 360 + rayDeg(B, C), label: lblB, radius: 20 });
  if (lblC) angles.push({ vertex: 'C', ray1: rayDeg(C, D), ray2: rayDeg(C, B), label: lblC, radius: 20 });
  if (lblD) angles.push({ vertex: 'D', ray1: rayDeg(D, C), ray2: 180, label: lblD, radius: 22 });
  return drawParallelSceneP22({
    lines: [
      { id: 'l', p1: [0, 105], angle: 0, extend: [15, 220], label: 'l', labelSide: 'right' },
      { id: 'm', p1: [0, 0], angle: 0, extend: [15, 220], label: 'm', labelSide: 'right' }
    ],
    points: { A, B, C, D },
    segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'D' }],
    angles
  });
}

function figNumberLine(minV, maxV, pts) {
  const W = 340, H = 74, pad = 28;
  const xOf = v => pad + ((v - minV) / (maxV - minV)) * (W - 2 * pad);
  let ticks = '';
  for (let v = minV; v <= maxV; v++) {
    const x = xOf(v).toFixed(1);
    ticks += `<line x1="${x}" y1="32" x2="${x}" y2="42" stroke="#111" stroke-width="1.3"/>`;
    ticks += `<text x="${x}" y="58" text-anchor="middle" font-family="Times New Roman,serif" font-size="13" fill="#111">${v}</text>`;
  }
  let dots = '';
  (pts || []).forEach(p => {
    const x = xOf(p.val).toFixed(1);
    dots += `<circle cx="${x}" cy="37" r="4" fill="${p.open ? '#fff' : '#111'}" stroke="#111" stroke-width="1.5"/>`;
    if (p.label) dots += `<text x="${x}" y="22" text-anchor="middle" font-family="Times New Roman,serif" font-style="italic" font-size="14" fill="#111">${p.label}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/><line x1="12" y1="37" x2="${W-12}" y2="37" stroke="#111" stroke-width="1.6"/><polygon points="8,37 16,33 16,41" fill="#111"/><polygon points="${W-8},37 ${W-16},33 ${W-16},41" fill="#111"/>${ticks}${dots}</svg>`;
}

function figCoordPlane(range, items) {
  const W = 250, H = 250, pad = 24;
  const mapX = x => pad + ((x + range) / (2 * range)) * (W - 2 * pad);
  const mapY = y => H - pad - ((y + range) / (2 * range)) * (H - 2 * pad);
  let g = '';
  for (let i = -range; i <= range; i++) {
    const px = mapX(i).toFixed(1), py = mapY(i).toFixed(1);
    g += `<line x1="${px}" y1="${pad}" x2="${px}" y2="${H-pad}" stroke="#e2e8f0" stroke-width="1"/>`;
    g += `<line x1="${pad}" y1="${py}" x2="${W-pad}" y2="${py}" stroke="#e2e8f0" stroke-width="1"/>`;
  }
  const ox = mapX(0).toFixed(1), oy = mapY(0).toFixed(1);
  g += `<line x1="${pad-8}" y1="${oy}" x2="${W-pad+8}" y2="${oy}" stroke="#111" stroke-width="1.6"/>`;
  g += `<line x1="${ox}" y1="${H-pad+8}" x2="${ox}" y2="${pad-8}" stroke="#111" stroke-width="1.6"/>`;
  g += `<text x="${W-pad+12}" y="${oy+4}" font-family="Times New Roman,serif" font-style="italic" font-size="13">x</text>`;
  g += `<text x="${ox+4}" y="${pad-10}" font-family="Times New Roman,serif" font-style="italic" font-size="13">y</text>`;
  g += `<text x="${ox-9}" y="${oy+13}" font-family="Times New Roman,serif" font-size="12">O</text>`;
  (items || []).forEach(it => {
    if (it.type === 'point') {
      const px = mapX(it.x).toFixed(1), py = mapY(it.y).toFixed(1);
      g += `<circle cx="${px}" cy="${py}" r="4" fill="#111"/>`;
      if (it.label) g += `<text x="${Number(px)+7}" y="${Number(py)-6}" font-family="Times New Roman,serif" font-style="italic" font-size="13">${it.label}</text>`;
    } else if (it.type === 'line') {
      const x1 = -range, x2 = range;
      g += `<line x1="${mapX(x1).toFixed(1)}" y1="${mapY(it.a * x1).toFixed(1)}" x2="${mapX(x2).toFixed(1)}" y2="${mapY(it.a * x2).toFixed(1)}" stroke="#2563eb" stroke-width="2"/>`;
    } else if (it.type === 'poly') {
      const pts = it.pts.map(p => `${mapX(p[0]).toFixed(1)},${mapY(p[1]).toFixed(1)}`).join(' ');
      g += `<polygon points="${pts}" fill="rgba(37,99,235,0.12)" stroke="#111" stroke-width="1.6"/>`;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${g}</svg>`;
}

function figHistogram(bins, counts, title) {
  const W = 330, H = 200, ox = 44, oy = 165, cw = 42, maxC = Math.max(...counts, 5) + 2;
  const sy = 130 / maxC;
  let s = `<line x1="${ox}" y1="${oy}" x2="${ox + bins.length * cw + 14}" y2="${oy}" stroke="#111" stroke-width="1.6"/>`;
  s += `<line x1="${ox}" y1="${oy}" x2="${ox}" y2="20" stroke="#111" stroke-width="1.6"/>`;
  counts.forEach((c, i) => {
    const x = ox + i * cw, h = c * sy, y = oy - h;
    s += `<rect x="${x}" y="${y.toFixed(1)}" width="${cw}" height="${h.toFixed(1)}" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.4"/>`;
    s += `<text x="${x + cw/2}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="11" fill="#111">${c}</text>`;
  });
  bins.forEach((b, i) => {
    s += `<text x="${ox + i * cw + cw/2}" y="${oy + 16}" text-anchor="middle" font-size="11" fill="#111">${b}</text>`;
  });
  if (title) s += `<text x="${W/2}" y="14" text-anchor="middle" font-size="12" font-weight="bold" fill="#111">${title}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${s}</svg>`;
}


function makeMcChoices(ansTxt, candList, wrapMath = false) {
  const seen = new Set([ansTxt]);
  const wrongs = [];
  for (const c of candList) {
    if (!seen.has(c)) {
      seen.add(c);
      wrongs.push(c);
      if (wrongs.length === 4) break;
    }
  }
  if (wrongs.length < 4) return null;
  const items = [{ txt: ansTxt, ok: true }, ...wrongs.map(w => ({ txt: w, ok: false }))];
  const sh = shuffle(items);
  const idx = sh.findIndex(x => x.ok);
  return {
    choices: sh.map(x => wrapMath ? `$${x.txt}$` : x.txt),
    answer: CIRCLED[idx]
  };
}
function rat(n, d = 1) {
  if (d < 0) { n = -n; d = -d; }
  if (n === 0) return { n: 0, d: 1 };
  const g = gcd(Math.abs(n), d);
  return { n: n / g, d: d / g };
}
function ratAdd(a, b) { return rat(a.n * b.d + b.n * a.d, a.d * b.d); }
function ratSub(a, b) { return rat(a.n * b.d - b.n * a.d, a.d * b.d); }
function ratMul(a, b) { return rat(a.n * b.n, a.d * b.d); }
function ratDiv(a, b) { return rat(a.n * b.d, a.d * b.n); }
function ratVal(a) { return a.n / a.d; }
function ratTex(a, withPlus = false) {
  if (a.n === 0) return '0';
  const sign = a.n < 0 ? '-' : (withPlus ? '+' : '');
  const an = Math.abs(a.n);
  if (a.d === 1) return `${sign}${an}`;
  return `${sign}\\dfrac{${an}}{${a.d}}`;
}
function _orig_figFracLine(minV, maxV, subdivs, pts) {
  const W = 380, H = 96, pad = 26;
  const xOf = v => pad + ((v - minV) / (maxV - minV)) * (W - 2 * pad);
  let s = `<line x1="12" y1="54" x2="${W - 12}" y2="54" stroke="#111" stroke-width="1.6"/>`;
  s += `<polygon points="6,54 14,50 14,58" fill="#111"/><polygon points="${W - 6},54 ${W - 14},50 ${W - 14},58" fill="#111"/>`;
  for (let v = minV; v <= maxV; v++) {
    const x = xOf(v).toFixed(1);
    s += `<line x1="${x}" y1="47" x2="${x}" y2="61" stroke="#111" stroke-width="1.4"/>`;
    s += `<text x="${x}" y="78" text-anchor="middle" font-family="Times New Roman,serif" font-size="13" fill="#111">${v}</text>`;
    if (v < maxV) {
      const k = typeof subdivs === 'object' ? (subdivs[v] || 1) : subdivs;
      for (let j = 1; j < k; j++) {
        const sx = xOf(v + j / k).toFixed(1);
        s += `<line x1="${sx}" y1="50" x2="${sx}" y2="58" stroke="#475569" stroke-width="1"/>`;
      }
    }
  }
  (pts || []).forEach(p => {
    const x = xOf(p.val).toFixed(1);
    s += `<circle cx="${x}" cy="54" r="4.2" fill="#2563eb" stroke="#111" stroke-width="1.1"/>`;
    if (p.label) s += `<text x="${x}" y="35" text-anchor="middle" font-family="Times New Roman,serif" font-style="italic" font-size="14" font-weight="bold" fill="#111">${p.label}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${s}</svg>`;
}
function _orig_figAddLine(minV, maxV, a, b) {
  const W = 380, H = 128, pad = 26;
  const xOf = v => pad + ((v - minV) / (maxV - minV)) * (W - 2 * pad);
  const sum = a + b;
  let s = `<line x1="12" y1="84" x2="${W - 12}" y2="84" stroke="#111" stroke-width="1.6"/>`;
  s += `<polygon points="6,84 14,80 14,88" fill="#111"/><polygon points="${W - 6},84 ${W - 14},80 ${W - 14},88" fill="#111"/>`;
  for (let v = minV; v <= maxV; v++) {
    const x = xOf(v).toFixed(1);
    s += `<line x1="${x}" y1="79" x2="${x}" y2="89" stroke="#111" stroke-width="1.3"/>`;
    s += `<text x="${x}" y="106" text-anchor="middle" font-family="Times New Roman,serif" font-size="12" fill="#111">${v}</text>`;
  }
  const drawArc = (v1, v2, yArc, color, lbl) => {
    const x1 = xOf(v1), x2 = xOf(v2), xm = (x1 + x2) / 2;
    s += `<path d="M${x1.toFixed(1)},82 Q${xm.toFixed(1)},${yArc} ${x2.toFixed(1)},82" fill="none" stroke="${color}" stroke-width="1.8"/>`;
    const dir = v2 > v1 ? -1 : 1;
    s += `<polygon points="${x2.toFixed(1)},82 ${(x2 + dir * 7).toFixed(1)},77 ${(x2 + dir * 5).toFixed(1)},85" fill="${color}"/>`;
    if (lbl) s += `<text x="${xm.toFixed(1)}" y="${(yArc + 82) / 2 - 4}" text-anchor="middle" font-family="Times New Roman,serif" font-size="12" font-weight="bold" fill="${color}">${lbl}</text>`;
  };
  drawArc(0, a, 38, '#2563eb', a >= 0 ? `+${a}` : String(a));
  drawArc(a, sum, 16, '#dc2626', b >= 0 ? `+${b}` : String(b));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${s}</svg>`;
}
function _orig_figStickFall(minV, maxV, pivot, len) {
  const W = 380, H = 175, pad = 26;
  const xOf = v => pad + ((v - minV) / (maxV - minV)) * (W - 2 * pad);
  const unit = (W - 2 * pad) / (maxV - minV);
  const px = xOf(pivot), py = 135;
  const hPx = Math.min(95, len * unit);
  let s = `<line x1="12" y1="${py}" x2="${W - 12}" y2="${py}" stroke="#111" stroke-width="1.6"/>`;
  for (let v = minV; v <= maxV; v++) {
    const x = xOf(v).toFixed(1);
    s += `<line x1="${x}" y1="${py - 5}" x2="${x}" y2="${py + 5}" stroke="#111" stroke-width="1.2"/>`;
    s += `<text x="${x}" y="${py + 22}" text-anchor="middle" font-family="Times New Roman,serif" font-size="12" fill="#111">${v >= 0 && v !== 0 ? '+' + v : v}</text>`;
  }
  s += `<line x1="${px.toFixed(1)}" y1="${py}" x2="${px.toFixed(1)}" y2="${(py - hPx).toFixed(1)}" stroke="#1e3a8a" stroke-width="4" stroke-linecap="round"/>`;
  s += `<path d="M${px.toFixed(1)},${(py - hPx).toFixed(1)} A${hPx.toFixed(1)},${hPx.toFixed(1)} 0 0 0 ${(px - hPx).toFixed(1)},${py}" fill="none" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.4"/>`;
  s += `<text x="${(px + 10).toFixed(1)}" y="${(py - hPx / 2).toFixed(1)}" font-size="12" fill="#1e3a8a" font-weight="bold">길이 ${len}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${s}</svg>`;
}
function figTable(headers, rows, title = '') {
  const cols = headers.length;
  const cw = Math.max(66, Math.floor(330 / cols));
  const W = cols * cw + 20, rh = 28;
  const topY = title ? 28 : 10;
  const H = topY + (rows.length + 1) * rh + 12;
  let s = '';
  if (title) s += `<text x="${W / 2}" y="20" text-anchor="middle" font-size="13" font-weight="bold" fill="#111">${title}</text>`;
  const ox = 10;
  s += `<rect x="${ox}" y="${topY}" width="${cols * cw}" height="${rh}" fill="#eef2ff" stroke="#334155" stroke-width="1.2"/>`;
  headers.forEach((h, c) => {
    const x = ox + c * cw;
    if (c > 0) s += `<line x1="${x}" y1="${topY}" x2="${x}" y2="${topY + (rows.length + 1) * rh}" stroke="#334155" stroke-width="1"/>`;
    s += `<text x="${x + cw / 2}" y="${topY + 19}" text-anchor="middle" font-size="12" font-weight="bold" fill="#111">${h}</text>`;
  });
  rows.forEach((row, r) => {
    const y = topY + (r + 1) * rh;
    s += `<rect x="${ox}" y="${y}" width="${cols * cw}" height="${rh}" fill="none" stroke="#334155" stroke-width="1"/>`;
    row.forEach((cell, c) => {
      s += `<text x="${ox + c * cw + cw / 2}" y="${y + 19}" text-anchor="middle" font-size="12.5" fill="#111">${cell}</text>`;
    });
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${s}</svg>`;
}
function _orig_figBoxNums(nums) {
  const W = 320, H = 74;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/><rect x="14" y="12" width="292" height="50" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/><text x="160" y="43" text-anchor="middle" font-family="Times New Roman,serif" font-size="16" fill="#111">${nums.join(',   ')}</text></svg>`;
}
function _orig_figCondBox(lines) {
  const W = 340, H = 24 + lines.length * 28;
  let s = `<rect x="10" y="8" width="${W - 20}" height="${H - 16}" rx="6" fill="#f8fafc" stroke="#334155" stroke-width="1.3"/>`;
  lines.forEach((ln, i) => {
    s += `<text x="22" y="${32 + i * 26}" font-size="12.5" fill="#111">${ln}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${s}</svg>`;
}
function _orig_figCube(front, top, right) {
  const W = 220, H = 190;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>`
    + `<polygon points="50,70 130,70 130,150 50,150" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>`
    + `<polygon points="50,70 90,38 170,38 130,70" fill="#eef2ff" stroke="#111" stroke-width="1.5"/>`
    + `<polygon points="130,70 170,38 170,118 130,150" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/>`
    + `<text x="90" y="116" text-anchor="middle" font-family="Times New Roman,serif" font-size="16" fill="#111">${front}</text>`
    + `<text x="110" y="59" text-anchor="middle" font-family="Times New Roman,serif" font-size="15" fill="#111">${top}</text>`
    + `<text x="150" y="100" text-anchor="middle" font-family="Times New Roman,serif" font-size="15" fill="#111">${right}</text></svg>`;
}
function _orig_figCards3(vals) {
  const W = 260, H = 110;
  let s = '';
  vals.forEach((v, i) => {
    const x = 22 + i * 78;
    s += `<rect x="${x}" y="15" width="58" height="80" rx="6" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>`;
    s += `<text x="${x + 29}" y="62" text-anchor="middle" font-family="Times New Roman,serif" font-size="18" font-weight="bold" fill="#111">${v}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${s}</svg>`;
}
function _orig_figTriNodes(pts, edges) {
  const W = 280, H = 220;
  let s = '';
  edges.forEach(([i, j]) => {
    s += `<line x1="${pts[i].x}" y1="${pts[i].y}" x2="${pts[j].x}" y2="${pts[j].y}" stroke="#111" stroke-width="1.4"/>`;
  });
  pts.forEach(p => {
    s += `<circle cx="${p.x}" cy="${p.y}" r="18" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
    s += `<text x="${p.x}" y="${p.y + 5}" text-anchor="middle" font-family="Times New Roman,serif" font-size="13.5" fill="#111">${p.lbl}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${s}</svg>`;
}
/* unmasked PT: figFracLine */
/* unmasked PT: figAddLine */
function figCube(...args) { const raw = _orig_figCube(...args); return typeof FIGSTYLE !== 'undefined' && FIGSTYLE.normalize && typeof raw === 'string' && raw.includes('<svg') ? FIGSTYLE.normalize(raw) : raw; }

/* unmasked PT: figStickFall */
/* unmasked PT: figTriNodes */
/* unmasked PT: figBoxNums */
/* unmasked PT: figCards3 */
/* unmasked PT: figCondBox */
// === 100% Picture_Tool Replacements for Group 6 ===

function _ptFromSvg(rawSvg) {
  const lines = [], polygons = [], circles = [], texts = [];
  const s = String(rawSvg || '');
  s.replace(/<line\b([^>]*)\/?>/g, (_, attrs) => {
    const g = k => { const m = attrs.match(new RegExp(k + '=["\']([^"\']+)["\']')); return m ? parseFloat(m[1]) : 0; };
    const dashed = /stroke-dasharray/.test(attrs);
    lines.push({ from: { x: g('x1'), y: g('y1') }, to: { x: g('x2'), y: g('y2') }, dashed });
  });
  s.replace(/<rect\b([^>]*)\/?>/g, (_, attrs) => {
    const g = k => { const m = attrs.match(new RegExp(k + '=["\']([^"\']+)["\']')); return m ? parseFloat(m[1]) : 0; };
    const x = g('x'), y = g('y'), w = g('width'), h = g('height');
    if (w > 280 && h > 160 && !/stroke=/.test(attrs)) return; // skip background rect
    const shade = /fill=["']#(?!fff|ffffff|white)/i.test(attrs) ? 'gray' : 'none';
    polygons.push({ points: [{x,y},{x:x+w,y},{x:x+w,y:y+h},{x,y:y+h}], shade });
  });
  s.replace(/<circle\b([^>]*)\/?>/g, (_, attrs) => {
    const g = k => { const m = attrs.match(new RegExp(k + '=["\']([^"\']+)["\']')); return m ? parseFloat(m[1]) : 0; };
    const shade = /fill=["']#(?!fff|ffffff|white)/i.test(attrs) ? 'gray' : 'none';
    circles.push({ cx: g('cx'), cy: g('cy'), r: g('r') || 10, shade });
  });
  s.replace(/<polygon\b([^>]*)\/?>/g, (_, attrs) => {
    const pm = attrs.match(/points=["']([^"']+)["']/);
    if (!pm) return;
    const pts = pm[1].trim().split(/\s+/).map(pair => { const [x, y] = pair.split(',').map(Number); return { x, y }; }).filter(p => !isNaN(p.x) && !isNaN(p.y));
    if (pts.length >= 3) polygons.push({ points: pts, shade: 'none' });
  });
  s.replace(/<text\b([^>]*)>([\s\S]*?)<\/text>/g, (_, attrs, inner) => {
    const g = k => { const m = attrs.match(new RegExp(k + '=["\']([^"\']+)["\']')); return m ? parseFloat(m[1]) : 0; };
    const txt = inner.replace(/<[^>]+>/g, '').trim();
    if (txt) texts.push({ x: g('x'), y: g('y'), text: txt });
  });
  return PT.drawGeometryScene({ points: { _O: { x: 10, y: 10 } }, lines, polygons, circles, texts });
}

function _ptInnerG6(svg) {
  if (!svg) return { w: 200, h: 120, body: '' };
  const wm = svg.match(/width="([0-9.]+)"/);
  const hm = svg.match(/height="([0-9.]+)"/);
  const w = wm ? parseFloat(wm[1]) : 200;
  const h = hm ? parseFloat(hm[1]) : 120;
  const body = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  return { w, h, body };
}

function _ptStackG6(svgs) {
  const parsed = svgs.map(_ptInnerG6);
  const pad = 8, gap = 10;
  const W = Math.max(220, ...parsed.map(p => p.w)) + pad * 2;
  let y = pad;
  let body = '';
  parsed.forEach(p => {
    const x = (W - p.w) / 2;
    body += `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)})">${p.body}</g>`;
    y += p.h + gap;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(W)}" height="${Math.round(y)}" viewBox="0 0 ${Math.round(W)} ${Math.round(y)}" style="max-width:100%;height:auto;">${body}</svg>`;
}

function _ptBoxRows(rows, cellW, cellH) {
  const rCount = rows.length || 1;
  const cCount = Math.max(1, ...rows.map(r => r.length));
  const cw = cellW || 80, ch = cellH || 30;
  const polygons = [], texts = [];
  rows.forEach((row, r) => {
    row.forEach((val, c) => {
      const x = 20 + c * cw, y = 20 + r * ch;
      polygons.push({ points: [{x,y},{x:x+cw,y},{x:x+cw,y:y+ch},{x,y:y+ch}], shade: 'none' });
      if (val !== '' && val !== null && val !== undefined) {
        texts.push({ x: x + cw / 2, y: y + ch / 2, text: String(val) });
      }
    });
  });
  const _svg = PT.drawGeometryScene({ points: { P0: { x: 20, y: 20 } }, polygons, texts });
  // 상자가 오른쪽에서 잘리던 문제(2026-12-09): 그림 폭이 상자 전체 폭보다 좁게 계산되므로 상자 폭에 맞춘다
  const _w = cCount * cw + 44;
  return String(_svg).replace(/viewBox="-12 -12 (\d+(?:\.\d+)?) /, (m, w) => Number(w) < _w ? `viewBox="-12 -12 ${_w} ` : m).replace(/ width="(\d+(?:\.\d+)?)"/, (m, w) => Number(w) < _w ? ` width="${_w}"` : m);
}

function _ptTableSafe(rows, shadeH, shadeC) {
  if (Array.isArray(rows) && rows.length >= 2 && Array.isArray(rows[0]) && rows[0].length >= 2) {
    return PT_NUM.drawTableGridQ01N({ mode: 'table', rows: rows.map(r => r.map(x => String(x ?? ''))), shadeHeaderRow: !!shadeH, shadeFirstCol: !!shadeC });
  }
  return _ptBoxRows(rows && rows.length ? rows : [['']], 180, 34);
}

// 71-01-01 & 71-01-02
function figDivTable4x4(colH, rowH, cells) {
  const rows = [['', ...(colH || []).map(String)]];
  (rowH || []).forEach((rh, i) => {
    const cRow = (cells && cells[i]) ? cells[i].map(String) : (colH || []).map(() => '');
    rows.push([String(rh), ...cRow]);
  });
  return _ptTableSafe(rows, true, true);
}
function figDivTable4x5(colH, rowH, cells) { return figDivTable4x4(colH, rowH, cells); }
function figScheduleTable(a, b) {
  return _ptTableSafe([['노선', '출발 간격'], ['A 버스', `${a}분`], ['B 버스', `${b}분`]], true, true);
}
function figSexagenary() {
  return _ptTableSafe([
    ['십간', '갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'],
    ['십이지', '자', '축', '인', '묘', '진', '사', '오', '미', '신', '유']
  ], false, true);
}
function figTornDivTable(p, q) {
  return PT.drawGeometryScene({
    points: { A: { x: 80, y: 40 }, B: { x: 80, y: 80 }, C: { x: 180, y: 80 }, D: { x: 95, y: 120 }, E: { x: 180, y: 120 } },
    lines: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'B', to: 'D' }, { from: 'D', to: 'E' }],
    texts: [{ x: 64, y: 60, text: String(p || 'p') }, { x: 130, y: 60, text: 'N' }, { x: 78, y: 100, text: String(q || 'q') }]
  });
}
function figGrid(rows, cols, labels) {
  const rArr = [];
  let idx = 0;
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) row.push(String((labels && labels[idx++]) ?? ''));
    rArr.push(row);
  }
  if (rArr.length >= 2 && rArr[0].length >= 2) {
    return PT_NUM.drawTableGridQ01N({ mode: 'magicGrid', rows: rArr, shadeHeaderRow: false, shadeFirstCol: false });
  }
  return _ptBoxRows(rArr, 46, 32);
}
function figGears(a, b, lblA, lblB) {
  return PT.drawGeometryScene({
    points: { A: { x: 95, y: 100 }, B: { x: 205, y: 100 } },
    circles: [{ center: 'A', r: 52, shade: 'none' }, { center: 'B', r: 38, shade: 'none' }],
    dots: ['A', 'B'],
    texts: [
      { x: 95, y: 90, text: String(lblA || 'A') }, { x: 95, y: 112, text: `${a}개` },
      { x: 205, y: 92, text: String(lblB || 'B') }, { x: 205, y: 112, text: `${b}개` }
    ]
  });
}
function figSignboard(txt, opts) {
  return _ptBoxRows([[String(txt || '')]], 220, 44);
}
function figFactorTree1(top, l, r, rl, rr) {
  return PT.drawGeometryScene({
    points: { T: { x: 140, y: 35 }, L: { x: 85, y: 95 }, R: { x: 195, y: 95 }, RL: { x: 145, y: 155 }, RR: { x: 245, y: 155 } },
    lines: [{ from: 'T', to: 'L' }, { from: 'T', to: 'R' }, { from: 'R', to: 'RL' }, { from: 'R', to: 'RR' }],
    texts: [
      { x: 140, y: 24, text: String(top ?? 'N') }, { x: 85, y: 112, text: String(l ?? 'a') }, { x: 195, y: 95, text: String(r ?? 'b') },
      { x: 145, y: 172, text: String(rl ?? 'c') }, { x: 245, y: 172, text: String(rr ?? 'd') }
    ]
  });
}
function figFactorTree2(top, a, b, c, d) { return figFactorTree1(top, a, b, c, d); }
function figFactorTreeABCDE(a, b, c, d, e) { return figFactorTree1(a ?? 'A', b ?? 'B', c ?? 'C', d ?? 'D', e ?? 'E'); }
function figPasswordTree(a, b, c, d, e) { return figFactorTree1(a ?? 'A', b ?? 'B', c ?? 'C', d ?? 'D', e ?? 'E'); }
function figSpinner2(a, b, la, lb) {
  return PT.drawCircleFigure({ radius: 55, sectors: [{ startAngle: 0, endAngle: 180, shade: 'gray' }, { startAngle: 180, endAngle: 360, shade: 'none' }], labels: [{ x: 140, y: 80, text: String(la ?? a ?? '') }, { x: 140, y: 155, text: String(lb ?? b ?? '') }] });
}
function figTriLcm(a, b, c, mid) {
  return PT.drawGeometryScene({
    points: { A: { x: 140, y: 40 }, B: { x: 75, y: 150 }, C: { x: 205, y: 150 }, M: { x: 140, y: 112 } },
    polygons: [{ points: ['A', 'B', 'C'], shade: 'none' }],
    texts: [{ x: 140, y: 28, text: String(a ?? '') }, { x: 62, y: 162, text: String(b ?? '') }, { x: 218, y: 162, text: String(c ?? '') }, { x: 140, y: 112, text: String(mid ?? '') }]
  });
}

// 71-02-01 & 71-02-02
function figTable(headers, rows) {
  return _ptTableSafe([(headers || []).map(String), ...(rows || []).map(r => (Array.isArray(r) ? r : [r]).map(String))], true, false);
}
function figFracLine(minV, maxV, subdivs, pts) {
  const sArr = Array.isArray(subdivs) ? subdivs.map(s => ({ from: s.from, to: s.to, parts: s.n || s.parts || 2 })) : [];
  const rawPts = Array.isArray(pts) ? pts : (Array.isArray(subdivs) && subdivs.length && subdivs[0].val !== undefined ? subdivs : []);
  const pList = rawPts.map(p => ({ value: p.val !== undefined ? p.val : (p.x !== undefined ? p.x : 0), label: String(p.label || ''), dot: true }));
  return PT.drawNumberLineSubdivK28A({ range: [minV, maxV], step: 1, subdivisions: sArr, points: pList });
}
function figAddLine(a, b) {
  const mn = Math.min(0, a, a + b) - 1, mx = Math.max(0, a, a + b) + 1;
  return PT.drawNumberLineSubdivK28A({ range: [mn, mx], step: 1, points: [{ value: 0, label: '0', dot: true }, { value: a, label: String(a), dot: true }, { value: a + b, label: String(a + b), dot: true }] });
}
function svgNumberLineAdd(a, b) { return figAddLine(a, b); }
function svgNumberLineSub(a, b) { return figAddLine(a, -b); }
function figCards3(...args) { const list = Array.isArray(args[0]) ? args[0] : args; return _ptBoxRows([list.map(String)], 56, 40); }
function svgCards(arr) {
  const list = Array.isArray(arr) ? arr : Array.from(arguments);
  return _ptBoxRows([list.map(String)], 56, 40);
}
function figBoxNums(arr) { return svgCards(arr); }
function figCondBox(lines) {
  const rows = (Array.isArray(lines) ? lines : [String(lines)]).map(x => [String(x)]);
  return _ptBoxRows(rows, 260, 32);
}
function svgGridTable(headers, rows, title) {
  const allRows = [];
  if (Array.isArray(headers) && headers.length && !Array.isArray(headers[0])) {
    allRows.push(headers.map(String));
    (rows || []).forEach(r => allRows.push((Array.isArray(r) ? r : [r]).map(String)));
  } else if (Array.isArray(headers)) {
    headers.forEach(r => allRows.push((Array.isArray(r) ? r : [r]).map(String)));
  }
  return _ptTableSafe(allRows, true, false);
}
function svgMagicSquare(arr) {
  if (Array.isArray(arr) && !Array.isArray(arr[0]) && arr.length === 9) {
    return PT_NUM.drawTableGridQ01N({
      mode: 'magicGrid',
      rows: [arr.slice(0, 3).map(String), arr.slice(3, 6).map(String), arr.slice(6, 9).map(String)],
      shadeHeaderRow: false, shadeFirstCol: false
    });
  }
  const rows = (arr || []).map(r => (Array.isArray(r) ? r : [r]).map(String));
  return _ptTableSafe(rows, false, false);
}
function svgBoxLines(lines) { return figCondBox(lines); }
function svgEqSteps(steps) { return figCondBox(steps); }
function svgFlow(nodes) {
  const list = Array.isArray(nodes) ? nodes : Array.from(arguments);
  return _ptBoxRows([list.map(String)], 72, 34);
}
function figTriNodes(vals) {
  const v = Array.isArray(vals) ? vals : Array.from(arguments);
  return PT.drawGeometryScene({
    points: { A: { x: 140, y: 40 }, B: { x: 75, y: 150 }, C: { x: 205, y: 150 } },
    polygons: [{ points: ['A', 'B', 'C'], shade: 'none' }],
    dots: ['A', 'B', 'C'],
    texts: [{ x: 140, y: 26, text: String(v[0] ?? '') }, { x: 60, y: 164, text: String(v[1] ?? '') }, { x: 220, y: 164, text: String(v[2] ?? '') }]
  });
}
function svgTriangleNodes(vals) { return figTriNodes(vals); }
function figStickFall(a, b, c) {
  return PT.drawNumberLineSubdivK28A({ range: [Math.min(0, a, b) - 1, Math.max(0, a, b) + 1], step: 1, points: [{ value: a, label: String(a), dot: true }, { value: b, label: String(b), dot: true }] });
}
function figSumPyramid(a, b, c, m1, m2, top) {
  const rows = Array.isArray(a) ? a : [[top ?? ''], [m1 ?? '', m2 ?? ''], [a ?? '', b ?? '', c ?? '']];
  const texts = [];
  rows.forEach((r, ri) => {
    r.forEach((val, ci) => {
      texts.push({ x: 150 + (ci - (r.length - 1) / 2) * 58, y: 40 + ri * 38, text: String(val) });
    });
  });
  return PT.drawGeometryScene({ points: { O: { x: 150, y: 90 } }, texts });
}
function svgSumPyramid(a, b, c, m1, m2, top) { return figSumPyramid(a, b, c, m1, m2, top); }

// 71-04-03 Balance Scales -> PT_NUM.drawBalanceScaleQ06N
function svgBalanceScales(scales) {
  const list = Array.isArray(scales) ? scales : [scales];
  const svgs = list.map(sc => {
    if (sc && sc.left && sc.right && typeof sc.left.white === 'number') {
      return PT_NUM.drawBalanceScaleQ06N(sc);
    }
    const lStr = sc && sc.left ? String(sc.left) : '';
    const rStr = sc && sc.right ? String(sc.right) : '';
    return PT.drawGeometryScene({
      points: { L: { x: 60, y: 90 }, M: { x: 150, y: 90 }, R: { x: 240, y: 90 }, B: { x: 150, y: 140 } },
      lines: [{ from: 'L', to: 'R' }, { from: 'M', to: 'B' }],
      polygons: [{ points: [{ x: 130, y: 150 }, { x: 170, y: 150 }, { x: 150, y: 140 }], shade: 'gray' }],
      texts: [{ x: 60, y: 74, text: lStr }, { x: 240, y: 74, text: rStr }]
    });
  });
  return svgs.length === 1 ? svgs[0] : _ptStackG6(svgs);
}













// === _paraphraseStem ===

function _paraphraseStem(stem) {
  if (!stem || typeof stem !== 'string') return stem;
  const tokens = [];
  let s = stem.replace(/(\$[^$]*\$|<[^>]*>)/g, (m) => {
    tokens.push(m);
    return `\uE000${tokens.length - 1}\uE001`;
  });
  const rules = [["모든 변의 길이가 같고 모든 내각의 크기가 같은 ", "변의 길이가 전부 같고 내각의 크기가 모두 동일한 "], ["이 다각형의 이름을 ", "이 정다각형의 명칭을 "], ["중 어느 것으로 나누어도 ", "가운데 어느 수로 나누더라도 "], ["에 가장 가까운 수를 ", "과 제일 가까운 자연수를 "], ["다음 네 일차방정식 ㄱ~ㄹ 중 ", "아래에 제시된 네 개의 일차방정식 ㄱ~ㄹ 가운데 "], ["해가 같은 두 방정식의 짝을 ", "해가 서로 일치하는 두 방정식을 짝지은 것을 "], ["서로 맞물려 도는 두 톱니바퀴 ", "맞물려서 함께 회전하는 두 톱니바퀴 "], ["이와 맞물려 도는 ", "함께 맞물려 회전하는 "], ["회전한다고 한다.", "회전한다."], ["아버지와 삼촌의 나이의 합은 ", "두 사람의 나이를 더한 값은 "], ["아버지의 나이를 구하시오.", "아버지가 몇 세인지 구하여라."], ["더 많고, ", "많으며, "], ["을 간단히 하여 ", "을 정리하여 "], ["로 나타낼 때, ", " 꼴로 고칠 때, "], ["를 간단히 하였을 때, ", "을 정리하여 간단히 한 식에서 "], ["의 계수와 상수항의 합을 ", "의 계수와 상수항을 더한 값을 "], ["진열장 선반 위에 줄을 맞추어 ", "진열대 선반에 나란히 줄지어 "], ["같게 하려고 할 때, ", "동일하게 맞추고자 할 때, "], ["최대 몇 개의 선반이 필요한지 ", "필요한 선반은 최대 몇 개인지 "], ["서로 맞물려 돌아간다.", "서로 맞물려서 회전한다."], ["회전하기 시작하여 ", "돌아가기 시작한 뒤 "], ["몇 바퀴 회전하는지 ", "총 몇 바퀴를 도는지 "], ["배가 되는 때는 몇 년 후인지 ", "배가 되는 시점은 몇 년 뒤인지 "], ["올해 ", "현재 "], ["어머니의 나이는 ", "어머니 나이는 "], ["소수이다.)", "소수로 정한다.)"], ["다음 식 ", "아래에 제시된 식 "], ["홀수일 때의 식을 ", "홀수인 경우의 식을 "], ["짝수일 때의 식을 ", "짝수인 경우의 식을 "], ["라 하자. ", "라고 할 때, "], ["세 변의 길이가 각각 ", "세 변 길이가 차례대로 "], ["삼각형을 그리려고 한다.", "삼각형을 만들고자 한다."], ["가능한 자연수 ", "조건을 만족하는 자연수 "], ["의 약수는 ", "의 모든 약수는 "], ["그중 ", "이 가운데 "], ["의 소인수의 합을 구하시오.", "의 소인수를 모두 더한 값을 계산하여라."], ["최소공배수를 고르시오.", "최소공배수가 무엇인지 선택하시오."], ["최대공약수를 고르시오.", "최대공약수가 무엇인지 선택하시오."], ["다음 계산식 중 옳은 식의 개수를 구하시오.", "아래에 제시된 계산식 가운데 계산 결과가 바른 식이 모두 몇 개인지 답하여라."], ["다음 중 좌표평면에 대한 옳은 설명의 개수를 구하시오.", "아래에서 좌표평면에 관한 바른 설명이 모두 몇 개인지 답하여라."], ["어느 사분면에도 속하지 않는다.", "어떤 사분면에도 포함되지 않는다."], ["어떤 다면체는 밑면이 하나이고 옆면의 모양이 모두 삼각형이며,", "어느 다면체는 밑면이 1개뿐이고 옆면이 전부 삼각형 모양이며,"], ["이 다면체의 이름을 ", "이 입체도형의 명칭을 "], ["탁구 동호회와 사진 동호회에 ", "탁구 동아리와 사진 동아리에 "], ["탁구 동호회는 ", "탁구 동아리는 "], ["사진 동호회는 ", "사진 동아리는 "], ["정기 모임을 한다.", "정기 모임을 가진다."], ["정기 모임을 하는 것은 며칠 후인지 ", "모임을 함께 여는 날은 며칠 뒤인지 "], ["한 꼭짓점에서 대각선을 그어 나눈 삼각형이 ", "하나의 꼭짓점에서 대각선을 그어 분할한 삼각형이 "], ["다각형이 있다. 이 다각형의 대각선은 ", "다각형에서 전체 대각선은 "], ["직육면체 모양의 그릇에 물을 가득 채운 후, 그릇을 기울여 물을 흘려 보냈더니 ", "직육면체 형태의 용기에 물을 끝까지 채운 뒤 기울여서 물을 쏟아내었더니 "], ["흘려 보낸 물의 양을 ", "쏟아낸 물의 부피를 "], ["왼쪽에 있는 수와 오른쪽에 있는 수의 합이 가운데 수가 되도록 계속해서 수를 적었다.", "양옆에 놓인 두 수의 합이 가운데 수가 되는 규칙으로 수를 차례대로 나열했다."], ["첫 번째의 수 ", "첫 번째 수 "], ["두 번째의 수 ", "두 번째 수 "], ["세 번째의 수 ", "세 번째 수 "], ["번째에 나오는 수를 ", "번째 위치에 오는 수를 "], ["다음 설명 중에서 ", "아래에 제시된 설명 가운데 "], ["다음 설명 중 ", "제시된 내용 가운데 "], ["다음 그림에서 ", "아래에 제시된 그림에서 "], ["다음 그림과 같이 ", "아래 그림에 나타난 것처럼 "], ["다음 그림과 같은 ", "아래 그림에 주어진 것과 같은 "], ["다음 그림은 ", "아래에 제시된 그림은 "], ["다음 바둑판에서 ", "아래 바둑판 모양에서 "], ["다음 표는 ", "아래에 정리된 표는 "], ["다음 표에서 ", "아래의 표를 보고 "], ["다음 표의 ", "아래에 제시된 표에서 "], ["다음 수 중에서 ", "제시된 수들 가운데 "], ["다음 수 중 ", "주어진 수 가운데 "], ["다음 수를 ", "아래에 주어진 수들을 "], ["다음 중에서 ", "아래의 항목 가운데 "], ["다음 중 ", "아래에서 "], ["다음 식을 ", "주어진 식을 "], ["다음 식의 값을 ", "주어진 식을 계산한 값을 "], ["다음 식의 계산 결과를 ", "아래 식을 계산한 결과를 "], ["다음 식의 그래프 중 ", "아래 식들의 그래프 가운데 "], ["다음 식 중 ", "아래에 제시된 식 가운데 "], ["다음 관계식 중에서 ", "아래에 주어진 관계식 가운데 "], ["그 그래프가 ", "그래프가 "], ["사분면을 지나는 것의 개수를 구하시오.", "사분면을 통과하는 식이 몇 개인지 답하여라."], ["사이의 관계를 나타내는 식의 그래프가 ", "간의 관계식을 그린 그래프가 "], ["여러 주머니에 나누어 담으려고 한다.", "여러 개의 주머니에 나누어 담고자 한다."], ["마지막 주머니를 제외한 모든 주머니에는 ", "맨 마지막 주머니를 뺀 나머지 주머니에는 "], ["구슬을 남기지 않고 담을 수 있는 주머니의 개수의 최댓값을 ", "구슬이 남지 않도록 담을 때 주머니 수의 최댓값을 "], ["어떤 구의 반지름의 길이를 ", "한 구에서 반지름 길이를 "], ["배 늘이면 겉넓이는 몇 배가 되는지 구하시오.", "배로 늘릴 경우 겉넓이는 몇 배로 커지는지 구하여라."], ["다음 관계식 중 ", "아래의 관계식 가운데 "], ["다음 문장 중 ", "아래의 문장 가운데 "], ["다음 ㄱ~ㅁ 중 ", "아래의 ㄱ~ㅁ 가운데 "], ["다음은 ", "아래에 제시된 내용은 "], ["다음 계산 과정에서 ", "아래의 계산 과정을 보고 "], ["다음 계산 과정의 ", "아래에 제시된 계산 과정의 "], ["다음 계산 결과를 ", "아래 식을 계산한 결과를 "], ["다음 일차방정식의 해를 ", "주어진 일차방정식을 만족하는 해를 "], ["다음 일차방정식 ", "주어진 일차방정식 "], ["다음 일차방정식을 ", "주어진 일차방정식을 "], ["다음 부등식을 ", "주어진 부등식을 "], ["다음 그래프는 ", "아래의 그래프는 "], ["다음 자료는 ", "아래에 주어진 자료는 "], ["다음 전개도를 ", "제시된 전개도를 "], ["다음 입체도형 중 ", "아래의 입체도형 가운데 "], ["다음 다각형에 대한 ", "주어진 다각형의 "], ["다음 조건을 ", "아래의 조건을 "], ["오른쪽 그림과 같이 ", "제시된 그림과 같이 "], ["오른쪽 그림에서 ", "제시된 그림에서 "], ["옳지 않은 것을 고르시오.", "바르지 않은 것을 선택하시오."], ["옳지 않은 설명을 고르시오.", "틀린 설명을 선택하시오."], ["틀린 것을 고르시오.", "올바르지 않은 것을 선택하시오."], ["옳은 것을 고르시오.", "올바른 것을 선택하시오."], ["옳은 설명을 고르시오.", "바른 설명을 선택하시오."], ["옳은 설명을 모두 고르시오.", "바른 설명을 전부 선택하시오."], ["옳은 설명 두 개를 짝지은 것을 고르시오.", "올바른 설명 2가지를 묶은 것을 선택하시오."], ["옳은 문장만으로 짝지은 것을 고르시오.", "바른 문장끼리 짝을 지은 것을 선택하시오."], ["바르게 나타낸 것을 고르시오.", "알맞게 표현한 것을 선택하시오."], ["바르게 짝 지은 것을 고르시오.", "올바르게 연결한 것을 선택하시오."], ["바르게 짝지어진 것을 고르시오.", "올바르게 연결된 것을 선택하시오."], ["바르게 묶은 것을 고르시오.", "올바르게 묶어 놓은 것을 선택하시오."], ["모두 묶은 것을 고르시오.", "전부 묶어 놓은 것을 선택하시오."], ["짝지은 것 중 옳지 않은 것을 고르시오.", "연결한 것 가운데 틀린 것을 선택하시오."], ["작은 것부터 차례대로 나열한 것을 고르시오.", "크기가 작은 순서대로 나열한 것을 선택하시오."], ["작은 수부터 차례대로 나열한 것을 고르시오.", "크기가 작은 순서대로 배열한 것을 선택하시오."], ["큰 수부터 차례대로 나열할 때 ", "크기가 큰 순서대로 배열할 때 "], ["작은 것부터 차례로 나열하면 ", "크기가 작은 순서대로 배열할 때 "], ["작은 수부터 차례대로 나열할 때의 ", "크기가 작은 순서대로 배열할 때의 "], ["가장 큰 것을 고르시오.", "제일 큰 것을 선택하시오."], ["가장 작은 것을 고르시오.", "제일 작은 것을 선택하시오."], ["모두 몇 개인지 구하시오.", "전체 몇 개인지 답하시오."], ["몇 개인지 구하시오.", "총 몇 개가 있는지 구하여라."], ["의 개수를 구하시오.", "의 총 개수를 구하여라."], ["개수를 구하시오.", "개수가 몇 개인지 구하여라."], ["크기를 구하시오.", "크기가 얼마인지 구하여라."], ["길이를 구하시오.", "길이가 얼마인지 구하여라."], ["넓이를 구하시오.", "넓이가 얼마인지 구하여라."], ["부피를 구하시오.", "부피가 얼마인지 구하여라."], ["겉넓이를 구하시오.", "겉넓이가 얼마인지 구하여라."], ["좌표를 고르시오.", "좌표를 바르게 선택하시오."], ["값을 구하시오.", "값을 계산하여라."], ["값을 고르시오.", "값을 선택하여라."], [" 구하시오.", " 구하여라."], [" 고르시오.", " 선택하시오."], [" 나타내시오.", " 표현하시오."], [" 찾으시오.", " 찾아 쓰시오."], ["색칠한 부분의 ", "어둡게 칠한 영역의 "], ["어두운 부분의 ", "색칠된 영역의 "], ["빗금 친 부분의 ", "어둡게 표시된 영역의 "], ["남는 부분 없이 ", "자투리가 남지 않게 "], ["빈틈없이 ", "빈 공간 없이 "], ["정기 점검을 한다.", "정기적인 점검을 진행한다."], ["정기 점검을 ", "시설 점검을 "], ["함께 열렸다면", "동시에 개최되었다면"], ["처음으로 다시 ", "최초로 다시 "], ["나타낸 것이다.", "그려 놓은 것이다."], ["조사하여 나타낸 ", "조사해 정리한 "], ["소인수분해하여 ", "소인수분해한 결과 "], ["소인수분해한 결과가 ", "소인수분해하였을 때 "], ["어떤 자연수의 제곱이 되도록", "자연수의 제곱수가 되게"], ["어떤 자연수의 제곱이 되게", "자연수의 제곱수가 되도록"], ["가장 작은 자연수", "제일 작은 자연수"], ["가장 큰 자연수", "제일 큰 자연수"], ["가장 작은 수", "제일 작은 수"], ["가장 큰 수", "제일 큰 수"], ["가장 높은 ", "제일 높은 "], ["가장 낮은 ", "제일 낮은 "], ["가장 많은 ", "제일 많은 "], ["가장 적은 ", "제일 적은 "], ["회전축을 포함하는 평면으로 자른 단면", "회전축을 지나도록 평면으로 자른 단면"], ["회전축에 수직인 평면으로 자른 단면", "회전축과 수직을 이루는 평면으로 자른 단면"], ["서로 평행할 때", "평행한 상태일 때"], ["서로 합동일 때", "합동인 관계일 때"], ["전개도를 접어 ", "주어진 전개도를 접어서 "], ["계산 결과가 ", "계산한 값이 "], ["알맞은 수를 ", "들어갈 수를 "], ["알맞은 것은?", "적절한 것은?"], ["알맞은 것을 ", "적절한 것을 "], ["알맞은 그래프를 ", "가장 적절한 그래프를 "], ["에 대한 설명으로 ", "에 관한 설명 가운데 "], ["에 대한 설명 중 ", "에 관한 내용 가운데 "], ["에 대한 설명이다.", "을 설명한 것이다."], ["에 대한 ", "에 관한 "], ["의 개수를 ", "의 수를 "], ["둘레의 ", "테두리 전체의 "], ["차례로 나타낸 것을 ", "순서대로 짝지은 것을 "], ["단, 단위 ", "단위는 제외하며 "], [" 하려고 한다.", " 하고자 한다."], [" 만들려고 한다.", " 만들고자 한다."], [" 놓으려고 한다.", " 배치하고자 한다."], [" 나누어 주려고 한다.", " 배분하고자 한다."], ["남김없이 ", "하나도 남기지 않고 "], ["남는 사람 없이 ", "빠지는 인원 없이 "], ["똑같이 나누어 주", "동일한 수로 배분해 주"], ["나누어 담", "분배해 담"], ["나누어 주", "배분해 주"], ["구성된 ", "이루어진 "], [" 중에서 ", " 가운데 "], ["보다 크고 ", "초과이며 "], ["보다 작은 ", "미만인 "], ["이 중 ", "이 가운데 "], ["그 뒤 ", "그 이후 "], ["이때 ", "이 경우 "], ["가능한 한 ", "최대한 "], ["되도록 많은 ", "가장 많은 "], ["되도록 하는 ", "만족시키는 "], ["걸린다고 한다.", "소요된다."], ["동시에 ", "한꺼번에 "], ["함께 ", "같이 "], ["같은 크기의 ", "동일한 크기의 "], ["일정한 간격으로 ", "정해진 간격마다 "], ["반복된다.", "되풀이된다."], ["조건을 만족하는 ", "주어진 조건에 맞는 "], ["어떤 자연수", "어느 자연수"], [" 가 되었다.", " 가 나왔다."], ["몇 명에게 ", "몇 사람에게 "], ["수들의 합을 ", "수들을 모두 더한 값을 "], ["합은 얼마인지 ", "합이 몇인지 "], ["하였다.", "했다."], ["되었다.", "됐다."], [" 사이에 있는 ", " 사이의 "], [" 사이의 거리가 ", " 간 거리가 "], [" 절댓값이 같을 때,", " 절댓값이 동일할 때,"], [" 마주 보는 면에 ", " 서로 마주 보는 면에 "], [" 두 수의 곱은 ", " 두 수의 곱이 "], [" 두 수의 합은 ", " 두 수의 합이 "], [" 두 수의 곱을 ", " 두 수를 곱한 값을 "], ["세 수 ", "주어진 세 개의 수 "], ["두 자연수 중 ", "두 개의 자연수 가운데 "], ["두 일차방정식 ", "주어진 두 일차방정식 "], ["두 정수 ", "두 개의 정수 "], ["두 유리수 ", "두 개의 유리수 "], ["원에 샀다.", "원에 구입했다."], ["할인을 받았을 때", "할인을 적용받았을 때"], ["비기는 경우 없이 ", "무승부 없이 "], ["올라가고 ", "올라가며 "], ["내려가고 ", "내려가며 "], ["온도를 나타낼 때 ", "기온을 표기할 때 "], ["사용하고 ", "쓰며 "], ["사용한다.", "쓴다."], ["기구를 탔다.", "놀이기구에 탑승했다."], ["놀이공원에 가서 ", "테마파크에 방문해 "], ["의 해가 같을 때,", "의 해가 서로 일치할 때,"], ["가득 찬다.", "완전히 채워진다."], ["할인하여 판매한다.", "할인해 판매 중이다."], ["거스름돈을 나타내는 식을 ", "거스름돈을 표현한 식을 "], ["나타내는 식을 ", "표현한 식을 "], ["표준 체중은 ", "적정 몸무게는 "], ["작다고 할 때,", "작은 수라고 하면,"], ["크다고 할 때,", "큰 수라고 하면,"], ["이동한다.", "움직인다."], ["기약분수로 나타내면 ", "기약분수 꼴로 고치면 "], ["최대공약수가 ", "최대공약수의 값이 "], ["최소공배수가 ", "최소공배수의 값이 "], ["최대공약수와 최소공배수", "두 수의 최대공약수 및 최소공배수"], ["기록 내용을 ", "측정 기록을 "], ["양의 부호 ", "플러스 부호 "], ["음의 부호 ", "마이너스 부호 "], ["사용하여 수로 ", "이용해 숫자로 "], ["사용하여 나타낼 ", "이용해 표현할 "], ["걸린 시간과 ", "소요된 시간과 "], ["하나의 숫자를 생각하여 ", "임의의 수 하나를 정한 뒤 "], ["처음 생각한 수를 ", "맨 처음 정한 수를 "], ["가로, 세로, 대각선에 놓인 ", "가로와 세로 및 대각선 방향의 "], ["빈칸을 채울 때,", "빈칸에 수를 채워 넣을 때,"], ["다음 순서에 따라 ", "아래의 절차대로 "], ["계산했을 때 나오는 결과를 ", "연산한 뒤 얻어지는 값을 "], ["정비례 관계 ", "정비례하는 관계식 "], ["반비례 관계 ", "반비례하는 관계식 "], ["사이의 관계식을 ", "간의 관계식을 "], ["지나는 식의 개수를 구하시오.", "통과하는 식이 모두 몇 개인지 구하여라."], ["지나는 식은 ", "통과하는 식은 "], ["지나는 것을 ", "통과하는 것을 "], ["지날 때,", "통과할 때,"], ["위에 있고 ", "위에 놓여 있으며 "], ["위에 있는 ", "위에 놓인 "], ["몇 사분면 위의 점인지 ", "어느 사분면에 속하는 점인지 "], ["이야기가 실려 있다.", "문제가 수록되어 있다."], ["작년에 비하여 ", "전년도와 비교해 "], ["증가하여 ", "늘어나서 "], ["감소하고 ", "줄어들고 "], ["유리수 중 ", "유리수 가운데 "], ["기구", "놀이기구"], ["자전거 운동을 한 후 ", "자전거를 탄 직후 "], ["맥박 수는 ", "심박수는 "], ["섭씨온도로 나타내면 ", "섭씨온도로 환산하면 "], ["산업용 로봇 ", "자동화 로봇 "], ["자동차를 완성한다.", "차량 한 대를 조립한다."], ["완성한다.", "마친다."], ["한동안 급격히 오르다가 ", "일정 시간 가파르게 상승하다가 "], ["잠시 변화가 없었고, ", "잠깐 유지된 뒤 "], ["다시 올랐다.", "재차 상승했다."], ["다음 그림의 ", "아래에 제시된 그림의 "], ["다음 계산식 중 옳은 식의 개수를 구하시오.", "아래에 제시된 계산식 가운데 계산 결과가 바른 식이 모두 몇 개인지 답하여라."], ["다음 계산식 중 ", "아래 계산식 가운데 "], ["다음 조건 중 ", "아래의 조건 가운데 "], ["다음 조건이 ", "아래의 조건이 "], ["반지름의 길이가 ", "반지름이 "], ["모든 면이 합동인 ", "각 면이 모두 합동인 "], ["한 꼭짓점에 모인 면의 개수가 ", "한 꼭짓점에 모이는 면의 수가 "], ["내부의 한 점에서 ", "안쪽에 위치한 한 점으로부터 "], ["각 꼭짓점을 잇는 선분을 그었더니 ", "모든 꼭짓점을 선분으로 연결했더니 "], ["한 꼭짓점에서 그을 수 있는 대각선의 개수와 ", "한 꼭짓점에서 그은 대각선의 수와 "], ["생기는 삼각형의 개수의 합이 ", "만들어지는 삼각형의 수의 합이 "], ["세 음의 정수의 곱이 ", "세 개의 음의 정수를 곱한 값이 "], ["두 변수 ", "두 개의 변수 "], ["정비례하고 ", "정비례 관계이고 "], ["같은 방향으로 ", "동일한 방향으로 "], ["주사위를 던져 짝수의 눈이 나오면 ", "주사위 한 개를 굴려 짝수가 나오면 "], ["홀수의 눈이 나오면 ", "홀수가 나오면 "], ["매일 문을 여는 도서관에 ", "연중무휴로 운영하는 도서관에 "], ["서로 만났다고 한다.", "마주쳤다고 한다."], ["둥근 탁자에 둘러앉았다.", "원형 탁자에 둘러앉아 있다."], ["악수하는 총횟수를 ", "악수가 이루어지는 전체 횟수를 "], ["회전축과 직각으로 만나는 평면으로 잘랐을 때,", "회전축에 수직인 평면으로 자를 경우,"], ["자르는 위치가 달라도 ", "자르는 위치에 상관없이 "], ["한 바퀴 회전시켜 만든 것이다.", "일회전하여 얻은 도형이다."], ["각 보기에 표시된 직선을 회전축으로 할 때,", "보기에 나타낸 직선을 축으로 하여 회전시킬 때,"], ["삼각형을 하나로 작도할 수 있는 조건을 ", "단 하나의 삼각형으로 정해지는 조건을 "], ["합동인 삼각형을 작도하기에 필요한 조건이 아닌 것을 ", "합동인 삼각형을 그릴 때 불필요한 조건을 "], ["반드시 합동이라고 할 수 없는 것을 ", "항상 합동이 되지는 않는 것을 "], ["문자를 사용한 식으로 ", "문자가 포함된 식으로 "], ["할인해서 구입한 가격을 ", "할인받아 구매한 금액을 "], ["적립해 준다.", "적립해 주고 있다."], ["몇 잔 사야 하는지 ", "최소 몇 잔을 구매해야 하는지 "], ["만큼 큰 수와 ", "만큼 더 큰 수와 "], ["만큼 큰 수의 곱을 ", "만큼 더 큰 수를 곱한 값을 "], ["길이가 $", "각 변의 길이가 $"], ["정다면체의 이름을 ", "정다면체가 무엇인지 "], ["나누어졌다.", "분할되었다."], ["주어진 ", "제시된 "], ["두 분수 ", "두 개의 분수 "], ["어느 것에 곱해도 그 결과가 자연수가 되는 ", "어느 쪽에 곱하더라도 자연수가 되도록 하는 "], ["의 어느 것에 곱하여도 자연수가 되는 ", " 가운데 어느 수에 곱해도 자연수가 되게 하는 "], ["모두 자연수가 되게 하는 ", "전부 자연수가 되도록 만드는 "], ["값이 아닌 것을 ", "값이 될 수 없는 것을 "], ["소인수분해 할 때,", "소인수분해를 할 때,"], ["소인수분해할 때,", "소인수분해를 할 때,"], ["지수를 ", "지수 값을 "], ["가장 가까운 정수를 ", "제일 가까이 위치한 정수를 "], ["의 역수와 ", "의 역수에 대하여 "], ["의 역수의 곱을 ", "의 역수를 곱한 결과를 "], ["두 자리 자연수가 있다.", "두 자리로 이루어진 자연수가 존재한다."], ["십의 자리 숫자와 일의 자리 숫자를 바꾸면 ", "십의 자리와 일의 자리 숫자를 서로 맞바꾸면 "], ["처음 수보다 ", "원래의 수보다 "], ["좌표평면 위의 ", "좌표평면상에 위치한 "], ["꼭짓점으로 하는 ", "꼭짓점으로 삼는 "], ["올리기로 했다.", "게시하기로 약속했다."], ["구하였더니 ", "계산하였더니 "], ["이었다.", "으로 나왔다."], ["의 총수를 구하여라.", "의 총 개수를 구하여라."], ["로 가는 데 소요된 시간과 ", "로 이동할 때 걸리는 시간과 "], ["는 각각 ", "가 차례대로 "], [" 위의 점이다.", " 위에 놓인 점이다."], [" 중 한 수에 ", " 가운데 한 개의 수에 "], ["을 모두 자연수가 ", "이 모두 자연수가 "], ["자연수 $n$의 ", "자연수 $n$이 가질 수 있는 "], ["양수를 ", "양의 유리수를 "], ["분수를 ", "기약분수를 "], ["다음 도수분포표는 ", "아래에 정리된 도수분포표는 "], ["다음을 모두 만족시키는 ", "아래의 세 조건을 전부 만족하는 "], ["입체도형의 이름을 ", "입체도형이 무엇인지 "], ["수학 점수를 조사하였더니 ", "수학 성적을 집계한 결과 "], ["상대도수의 비를 ", "상대도수의 비율을 "], ["어느 중학교의 ", "한 중학교의 "], ["남학생과 여학생은 각각 ", "남학생 수와 여학생 수가 차례대로 "], ["항상 옳은 등식을 ", "언제나 성립하는 등식을 "], ["면의 개수가 ", "전체 면의 수가 "], ["모서리의 개수와 꼭짓점의 개수의 합을 ", "모서리 수와 꼭짓점 수를 합한 값을 "], ["도수분포다각형을 보고, ", "도수분포다각형에서 "], ["다음 보기에서 ", "제시된 보기 가운데 "], ["상대도수다각형으로 나타내었다.", "상대도수다각형 형태로 그렸다."], ["상대도수 분포를 나타내었다.", "상대도수 분포 그래프를 그렸다."], ["하루 평균 동영상 시청 시간 분포를 ", "일일 평균 영상 시청 시간의 분포를 "], ["전체 학생 수가 서로 다른 두 학급 ", "전체 인원이 각기 다른 두 반 "], ["전체 도수의 비는 ", "총 도수의 비율이 "], ["같은 계급에서 도수의 비는 ", "동일한 계급에 속한 도수의 비율이 "], ["가장 간단한 자연수의 비로 ", "가장 작은 자연수의 비율로 "], ["몸무게를 조사한 결과,", "체중을 조사해 보니"], ["계급의 학생 수가 ", "계급에 속하는 학생이 "], ["회원 수는 모두 ", "전체 회원이 총 "], ["더 많다. 남자 회원 수를 ", "많을 때, 남자 회원이 몇 명인지 "], ["환경 정화 활동을 하면 ", "봉사 활동을 진행하면 "], ["걸리는 날수를 ", "소요되는 일수를 "], ["압력 $x$기압에 반비례한다.", "압력 $x$기압과 반비례 관계를 이룬다."], ["두 반 ", "두 개의 반 "], ["에 관한 상대도수 분포표이다.", "을 정리한 상대도수 분포표이다."], ["조사한 것이다.", "조사해 정리한 표이다."], ["도수분포다각형의 일부가 찢어져 보이지 않는다.", "도수분포다각형 가운데 일부 구간이 훼손되어 가려져 있다."], ["컴퓨터 한글 타수를 ", "한글 타자 속도를 "], ["선분의 길이가 $", "주어진 선분 중 길이가 $"], ["모두 짝 지은 것을 ", "전부 짝지은 것을 "], ["으로 나타낸 것을 ", " 꼴로 표현한 것을 "], ["을 소인수분해하여 ", "을 소인수들의 곱으로 분해하여 "], ["다음 일차방정식의 해 ", "아래에 주어진 일차방정식을 푸는 해 "], ["다음 방정식 ㄱ~ㅁ 중 ", "아래에 제시된 방정식 ㄱ~ㅁ 가운데 "], ["어느 교회에서 ", "한 교회에서 "], ["주민들에게 선물을 전달하는데 ", "이웃들에게 선물 상자를 나누어 줄 때 "], ["다항식 ", "주어진 다항식 "], ["상수항을 ", "상수항의 값을 "], ["정가가 $x$만 원인 전자제품의 ", "정가가 $x$만 원으로 책정된 전자제품의 "], ["판매 가격을 선택하시오.", "실제 판매 금액이 얼마인지 선택하시오."], ["밑면의 반지름이 ", "밑면 반지름의 길이가 "], ["원뿔 모양의 그릇에 ", "원뿔 형태로 된 용기에 "], ["일주일 동안 운동 시간을 ", "주간 운동 시간을 "], ["상대도수의 분포를 나타낸 그래프를 보고,", "상대도수 분포 그래프를 바탕으로"], ["상대도수 그래프를 보고,", "상대도수 분포 그래프를 바탕으로"], ["길이가 $", "네 선분의 길이가 각각 $"], ["인 네 선분 중 ", "인 네 개의 선분 가운데 "], ["서로 다른 세 선분으로 만들 수 있는 삼각형은 ", "서로 다른 세 개의 선분을 골라 만들 수 있는 삼각형이 "], ["같은 온도에서 기체의 부피 ", "일정한 온도에서 기체의 부피 "], ["기압에 반비례한다.", "기압과 반비례 관계를 이룬다."], ["어떤 기체의 부피가 ", "어느 기체의 부피가 "], ["일 때 압력은 ", "인 경우 압력은 "], ["일 때 압력을 ", "인 경우의 압력을 "], ["어떤 정다면체는 ", "어느 정다면체는 "], ["모든 면이 서로 합동인 정삼각형이고,", "각 면이 전부 합동인 정삼각형으로 이루어져 있으며,"], ["각 꼭짓점에 ", "한 꼭짓점마다 "], ["이 정다면체를 ", "이 입체도형을 "], ["한 꼭짓점에서 그을 수 있는 대각선의 개수가 ", "하나의 꼭짓점에서 그을 수 있는 대각선 수가 "], ["다각형의 전체 대각선 수를 ", "다각형에서 대각선의 총 개수를 "], ["다음 계산식 중 옳은 식의 ", "아래에 제시된 계산식 가운데 계산 결과가 바른 식의 "], ["어느 다각형의 꼭짓점 수를 ", "어떤 다각형에서 꼭짓점의 개수를 "], ["한 꼭짓점에서 그을 수 있는 대각선 수를 ", "한 꼭짓점에서 그은 대각선의 개수를 "], ["생기는 삼각형 수를 ", "만들어지는 삼각형의 개수를 "], ["만족하는 다각형을 ", "만족시키는 다각형이 무엇인지 "], ["사흘 동안 학습지 한 묶음의 문제를 모두 풀었다.", "3일 동안 문제집 한 권의 문항을 전부 풀었다."], ["첫째 날에는 전체 문제의 ", "첫날에는 전체 문항의 "], ["둘째 날에는 전체 문제의 ", "둘째 날에는 전체 문항의 "], ["이 학습지의 전체 문제 수를 ", "이 문제집의 전체 문항 수를 "]];
  for (let i = 0; i < rules.length; i++) {
    const [a, b] = rules[i];
    if (s.includes(a)) s = s.split(a).join(b);
  }
  s = s.replace(/일 때,/g, '인 경우,');
  s = s.replace(/이라 할 때,/g, '이라고 하면,');
  s = s.replace(/라고 할 때,/g, '라 하면,');
  s = s.replace(/에 대하여 /g, '에 관하여 ');
  s = s.replace(/에 대해 /g, '에 관해 ');
  s = s.replace(/으로 나눈 나머지/g, '로 나누었을 때의 나머지');
  s = s.replace(/\uE000(\d+)\uE001/g, (_, idx) => tokens[Number(idx)]);
  return s;
}

// === _localizeProblem START ===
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
"f1_71_02_01_m1_f11a_u1_2_1_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const nonIntNeg = ['-3.6', '-\\dfrac{9}{4}', '-1.2', '-\\dfrac{7}{3}', '-0.8', '-\\dfrac{5}{2}'];
      const others = ['\\dfrac{2}{7}', '-4', '0', '+1.2', '-7', '+3', '\\dfrac{5}{3}', '-2'];
      const k = randInt(1, 4);
      const picked = shuffle([...shuffle(nonIntNeg).slice(0, k), ...shuffle(others).slice(0, 6 - k)]);
      const cands = [1, 2, 3, 4, 5].filter(x => x !== k).map(x => `$${x}$개`);
      const mc = makeMcChoices(`$${k}$개`, cands, false);
      return {
        stem: `다음 수 중에서 정수가 아닌 음의 유리수의 개수는 몇 개인지 고르시오.\n${picked.map(x => `$${x}$`).join(', ')}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `음수이면서 정수가 아닌 유리수는 $${k}$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f11a_u1_2_1_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const A = rat(-5, 2), B = rat(-2, 3), C = rat(3, 2), D = rat(11, 4), E = rat(3, 1);
      const badE = rat(10, 3);
      const pts = [
        { val: ratVal(A), label: 'A' },
        { val: ratVal(B), label: 'B' },
        { val: ratVal(C), label: 'C' },
        { val: ratVal(D), label: 'D' },
        { val: ratVal(badE), label: 'E' }
      ];
      const subdivs = { '-3': 2, '-1': 3, '1': 2, '2': 4, '3': 3 };
      const wrongTxt = `$E: ${ratTex(E)}$`;
      const okTxts = [
        `$A: ${ratTex(A)}$`, `$B: ${ratTex(B)}$`, `$C: ${ratTex(C)}$`, `$D: ${ratTex(D)}$`
      ];
      const mc = makeMcChoices(wrongTxt, okTxts, false);
      return {
        stem: `다음 그림에서 점 $A$, $B$, $C$, $D$, $E$에 대응하는 수를 잘못 나타낸 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `점 $E$는 $3$과 $4$ 사이를 $3$등분한 첫째 점이므로 $${ratTex(badE)}$이다.`,
        figure: figFracLine(-3, 4, subdivs, pts)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f11a_u1_2_1_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(2, 12), b = randInt(2, 12);
      return {
        stem: `$-${a}$의 절댓값을 $a$, $+${b}$의 절댓값을 $b$라 할 때, $a+b$의 값을 구하시오.`,
        choices: [],
        answer: String(a + b),
        solution: `$a=|-${a}|=${a}$, $b=|+${b}|=${b}$이므로 $a+b=${a}+${b}=${a + b}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f11a_u1_2_1_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n1 = randInt(2, 5), n2 = randInt(n1 + 1, 8);
      const right = `$-\\dfrac{3}{4}<-\\dfrac{2}{3}$`;
      const wrongs = [
        `$-${n1}<-${n2}$`,
        `$0>+0.${randInt(1, 5)}$`,
        `$+1.8>+${randInt(2, 4)}$`,
        `$-\\dfrac{4}{5}>-\\dfrac{7}{10}$`
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 중 두 수의 대소 관계가 옳은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$-\\dfrac{3}{4}=-\\dfrac{9}{12} < -\\dfrac{8}{12}=-\\dfrac{2}{3}$이므로 ${right}가 옳다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f11a_u1_2_1_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(2, 5), b = randInt(2, 6);
      const right = `$x$는 $-${a}$ 이상 $${b}.5$ 이하이다. $\\Rightarrow -${a}\\le x\\le ${b}.5$`;
      const wrongs = [
        `$x$는 $${a}$보다 크거나 같다. $\\Rightarrow x>${a}$`,
        `$x$는 $-${b}$보다 작거나 같다. $\\Rightarrow x<-${b}$`,
        `$x$는 $${b + 1}$ 미만이다. $\\Rightarrow x>${b + 1}$`,
        `$x$는 $-2$보다 크고 $4.8$보다 작거나 같다. $\\Rightarrow -2\\le x<4.8$`
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 문장을 부등호를 사용하여 바르게 나타낸 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `이상과 이하는 등호를 포함하므로 $-${a}\\le x\\le ${b}.5$로 나타낸다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f11a_u1_2_1_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const sgn = pick([-1, 1]);
      const a = sgn * randInt(3, 5);
      const b = -sgn * randInt(2, 4);
      const sum = a + b;
      const fmt = n => n >= 0 ? `(+${n})` : `(${n})`;
      const fmtRes = n => n > 0 ? `+${n}` : String(n);
      const ans = `$${fmt(a)}+${fmt(b)}=${fmtRes(sum)}$`;
      const cands = [
        `$${fmt(a)}+${fmt(-b)}=${fmtRes(a - b)}$`,
        `$${fmt(-a)}+${fmt(b)}=${fmtRes(-a + b)}$`,
        `$${fmt(b)}+${fmt(a)}=${fmtRes(sum)}$`,
        `$${fmt(a + 1)}+${fmt(b)}=${fmtRes(sum + 1)}$`
      ];
      const mc = makeMcChoices(ans, cands, false);
      if (!mc) return null;
      return {
        stem: `다음 그림에서 수직선으로 나타낸 정수의 덧셈을 식으로 바르게 나타낸 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$0$에서 $${a}$만큼 이동한 뒤 다시 $${b}$만큼 이동하여 $${sum}$에 도달하므로 $${fmt(a)}+${fmt(b)}=${fmtRes(sum)}$이다.`,
        figure: figAddLine(-7, 7, a, b)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f11a_u1_2_2_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const num = pick([5, 7, 9, 11]), den = pick([2, 4]);
      const ans = `\\dfrac{${num}}{${den}}`;
      const wrongs = [String(-randInt(2, 6)), String(randInt(2, 6)), '0', String(-randInt(7, 10))];
      const mc = makeMcChoices(ans, wrongs, true);
      return {
        stem: `다음 수 중 정수가 아닌 유리수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$${ans}$는 기약분수로 나타낼 때 분모가 $1$이 아니므로 정수가 아닌 유리수이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f11a_u1_2_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = [
        { tex: '-\\dfrac{5}{2}', v: -2.5 },
        { tex: '-0.4', v: -0.4 },
        { tex: '0', v: 0 },
        { tex: '\\dfrac{2}{3}', v: 2 / 3 },
        { tex: '3', v: 3 }
      ];
      const sh = shuffle(items);
      const ansTex = '-0.4';
      const mc = makeMcChoices(ansTex, items.filter(x => x.tex !== ansTex).map(x => x.tex), true);
      return {
        stem: `다음 수 중에서 수직선 위에 점으로 나타내었을 때 왼쪽에서 두 번째에 있는 점이 나타내는 수를 고르시오.\n${sh.map(x => `$${x.tex}$`).join(', ')}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `작은 수부터 나열하면 $-\\dfrac{5}{2} < -0.4 < 0 < \\dfrac{2}{3} < 3$이므로 왼쪽에서 두 번째 수는 $-0.4$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f11a_u1_2_2_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const big = pick(['+2.4', '-2.8', '+3.2', '-3.5']);
      const wrongs = ['+1', '-\\dfrac{5}{6}', '0', '-\\dfrac{7}{4}'];
      const mc = makeMcChoices(big, wrongs, true);
      return {
        stem: `다음 수 중 절댓값이 가장 큰 수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `각 수의 절댓값을 비교하면 $|${big}|$이 가장 크다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f11a_u1_2_2_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(5, 12), b = randInt(2, a - 1);
      const bad = `$-${a}>-${b}$`;
      const wrongs = [`$+${b}>0$`, `$-${b}<0$`, `$\\dfrac{7}{3}>-2$`, `$+0.8>+0.3$`];
      const mc = makeMcChoices(bad, wrongs, false);
      return {
        stem: `다음 중에서 대소 관계가 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `음수끼리는 절댓값이 큰 수가 작으므로 $-${a}<-${b}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f11a_u1_2_2_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([2, 3, 4]), b = pick([3, 5, 7]);
      const left = `-\\dfrac{${a}}{5}`, right = `\\dfrac{${b}}{4}`;
      const ans = `$${left}<x\\le ${right}$`;
      const cands = [
        `$${left}<x<${right}$`,
        `$${left}\\le x<${right}$`,
        `$${left}\\le x\\le ${right}$`,
        `$x>${right}$, $x<${left}$`
      ];
      const mc = makeMcChoices(ans, cands, false);
      return {
        stem: `「$x$는 $${left}$보다 크고 $${right}$보다 크지 않다.」를 부등호를 사용하여 나타낸 것으로 옳은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `「크지 않다」는 「작거나 같다($\\le$)」와 같으므로 $${left}<x\\le ${right}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f11a_u1_2_2_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const days = ['일', '월', '화', '수', '목', '금', '토'];
      const hi = [6, 8, randInt(3, 5), randInt(1, 3), 5, 9, 7];
      const lo = [1, 2, -randInt(6, 9), -randInt(2, 4), -2, 1, -1];
      const diffs = days.map((_, i) => hi[i] - lo[i]);
      const maxD = Math.max(...diffs);
      const ansIdx = diffs.indexOf(maxD);
      if (diffs.filter(d => d === maxD).length > 1) return null;
      const rows = days.map((d, i) => [d, String(hi[i]), String(lo[i])]);
      const ansDay = `${days[ansIdx]}요일`;
      const candDays = ['일요일', '월요일', '화요일', '수요일', '목요일'].filter(x => x !== ansDay);
      if (!candDays.includes(ansDay) && candDays.length === 5) candDays.pop();
      const mc = makeMcChoices(ansDay, candDays, false);
      if (!mc) return null;
      return {
        stem: `다음 표는 어느 캠핑장의 일주일 동안의 최고 기온과 최저 기온이다. 최고 기온에서 최저 기온을 뺀 값이 가장 큰 요일을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${ansDay}의 기온 차가 $${hi[ansIdx]}-(${lo[ansIdx]})=${maxD}$으로 가장 크다.`,
        figure: figTable(['요일', '최고 기온(℃)', '최저 기온(℃)'], rows, '주간 기온')
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f11a_u1_2_3_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p1 = randInt(2, 5), p2 = randInt(6, 9), n1 = -randInt(2, 5);
      const nums = [`${p1}`, `${n1}`, `${p2}`, `-\\dfrac{2}{5}`, `0`, `2.4`];
      const right = '유리수는 $6$개이다.';
      const wrongs = [
        '정수는 $3$개이다.',
        '양의 정수는 $3$개이다.',
        '음의 유리수는 $1$개이다.',
        '정수가 아닌 유리수는 $3$개이다.'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 수에 대한 설명으로 옳은 것을 고르시오.\n${nums.map(x => `$${x}$`).join(', ')}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `주어진 $6$개의 수는 모두 분수 꼴로 나타낼 수 있는 유리수이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f11a_u1_2_3_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([2, 3]);
      const hi = k === 2 ? '\\dfrac{7}{3}' : '\\dfrac{10}{3}';
      const mc = makeMcChoices('ㄱ, ㄷ', ['ㄱ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], false);
      return {
        stem: `다음 설명 중 옳은 것만을 있는 대로 고르시오.\nㄱ. $0$은 유리수이다.\nㄴ. 절댓값이 가장 작은 정수는 $-2$이다.\nㄷ. $\\dfrac{1}{4}$과 $${hi}$ 사이에 있는 정수는 $${k}$개이다.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `절댓값이 가장 작은 정수는 $0$이므로 ㄴ은 거짓이고, ㄱ과 ㄷ은 참이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f11a_u1_2_3_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(2, 4), b = randInt(a + 1, 6), c = randInt(b + 1, 8), d = randInt(c + 1, 11);
      const list = shuffle([`0`, `-${a}`, `+${b}`, `+${c}`, `-${d}`]);
      const ans = `-${a}`;
      const mc = makeMcChoices(ans, list.filter(x => x !== ans), true);
      return {
        stem: `다음 수를 절댓값이 작은 것부터 차례대로 나열할 때, 두 번째에 오는 수를 고르시오.\n${list.map(x => `$${x}$`).join(', ')}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `절댓값이 가장 작은 수는 $0$이고, 두 번째로 작은 수는 절댓값이 $${a}$인 $-${a}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f11a_u1_2_3_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(4, 9);
      const right = `절댓값이 $${k}$인 수는 $2$개이다.`;
      const wrongs = [
        `$-${k}$의 절댓값은 $-${k}$이다.`,
        '절댓값이 $0$인 수는 없다.',
        '절댓값이 같은 두 정수는 항상 같다.',
        '절댓값은 음수가 될 수 있다.'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 절댓값에 대한 설명 중 옳은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `절댓값이 $${k}$인 수는 $+${k}$와 $-${k}$의 $2$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f11a_u1_2_3_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const m = pick([2, 4, 6]);
      return {
        stem: `네 유리수 $-${m}$, $\\dfrac{2}{3}$, $\\dfrac{3}{2}$, $-\\dfrac{1}{2}$ 중에서 절댓값이 가장 큰 수와 절댓값이 가장 작은 수의 곱을 구하시오.`,
        choices: [],
        answer: String(m / 2),
        solution: `절댓값이 가장 큰 수는 $-${m}$, 가장 작은 수는 $-\\dfrac{1}{2}$이므로 곱은 $(-${m})\\times(-\\dfrac{1}{2})=${m / 2}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f11a_u1_2_3_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p1 = pick([640, 840, 960]), p2 = pick([360, 440, 540]);
      const rate = pick([5, 10]);
      const disc = (p1 + p2) * rate / 100;
      return {
        stem: `민서는 볼펜 한 자루를 $${p1}$원에, 지우개 한 개를 $${p2}$원에 샀다. 두 물건을 사고 $${rate}\\%$ 카드 할인을 받았을 때, 할인받은 금액을 구하시오.`,
        choices: [],
        answer: String(disc),
        solution: `총 금액은 $${p1}+${p2}=${p1 + p2}$원이므로 할인받은 금액은 $${p1 + p2}\\times \\dfrac{${rate}}{100}=${disc}$원이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1b_u1_2_1_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const nonInt = ['-2.4', '\\dfrac{3}{5}', '+0.7', '3.2', '-\\dfrac{7}{4}'];
      const ints = ['-4', '0', '-5', '+3', '8'];
      const k = randInt(2, 4);
      const list = shuffle([...shuffle(nonInt).slice(0, k), ...shuffle(ints).slice(0, 7 - k)]);
      const cands = [1, 2, 3, 4, 5].filter(x => x !== k).map(x => `$${x}$개`);
      const mc = makeMcChoices(`$${k}$개`, cands, false);
      return {
        stem: `다음 수 중 정수가 아닌 유리수의 개수를 고르시오.\n${list.map(x => `$${x}$`).join(', ')}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `정수가 아닌 유리수는 소수나 분수로 나타나는 $${k}$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1b_u1_2_1_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(-4, -2), b = randInt(-1, 1), c = randInt(2, 4);
      const sum = a + b + c;
      const pts = [{ val: a, label: 'A' }, { val: b, label: 'B' }, { val: c, label: 'C' }];
      return {
        stem: `다음 그림에서 점 $A$, $B$, $C$가 나타내는 수의 합을 구하시오.`,
        choices: [],
        answer: String(sum),
        solution: `$A(${a})$, $B(${b})$, $C(${c})$이므로 합은 $(${a})+(${b})+(${c})=${sum}$이다.`,
        figure: figFracLine(-5, 5, 1, pts)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1b_u1_2_1_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(2, 6), b = randInt(1, 5);
      const right = `$-${a}<+${b}$`;
      const wrongs = [
        '$3.2<3$',
        '$0<-\\dfrac{2}{5}$',
        '$+1.8>+2.6$',
        '$-\\dfrac{7}{10}<-\\dfrac{3}{4}$'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 중 두 수의 대소 관계가 옳은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `음수는 항상 양수보다 작으므로 $-${a}<+${b}$가 옳다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1b_u1_2_2_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const A = rat(-5, 2), B = rat(-1, 2), C = rat(1, 1), D = rat(3, 2), E = rat(7, 2);
      const wrongD = rat(5, 2);
      const pts = [
        { val: ratVal(A), label: 'A' },
        { val: ratVal(B), label: 'B' },
        { val: ratVal(C), label: 'C' },
        { val: ratVal(D), label: 'D' },
        { val: ratVal(E), label: 'E' }
      ];
      const ans = `$D: +${ratTex(wrongD)}$`;
      const oks = [
        `$A: ${ratTex(A)}$`, `$B: ${ratTex(B)}$`, `$C: +1$`, `$E: +${ratTex(E)}$`
      ];
      const mc = makeMcChoices(ans, oks, false);
      return {
        stem: `다음 그림에서 수직선 위의 점 $A$, $B$, $C$, $D$, $E$가 나타내는 수로 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `점 $D$는 $1$과 $2$의 한가운데이므로 $+\\dfrac{3}{2}$이다. 따라서 $+\\dfrac{5}{2}$는 옳지 않다.`,
        figure: figFracLine(-4, 4, 2, pts)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1b_u1_2_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(4, 10), y = randInt(2, 9);
      if (x === y) return null;
      const ans = x - y;
      const cands = [-(x + y), -(x - y), x + y, x + y + 1].filter(v => v !== ans).map(String);
      const mc = makeMcChoices(String(ans), cands, true);
      if (!mc) return null;
      return {
        stem: `$-${x}$의 절댓값을 $a$, 절댓값이 $${y}$인 음수를 $b$라고 할 때, $a+b$의 값을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$a=${x}$, $b=-${y}$이므로 $a+b=${x}+(-${y})=${ans}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1b_u1_2_2_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = randInt(2, 5), d = pick([7, 9, 11]);
      const right = `$-\\dfrac{${n}}{${d}}<0$`;
      const wrongs = [
        '$-\\dfrac{1}{3}>\\dfrac{1}{4}$',
        '$0.4>\\dfrac{2}{5}$',
        '$-\\dfrac{5}{4}<-1.3$',
        '$|-6|<|5|$'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 중에서 대소 관계가 옳은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `음수는 $0$보다 작으므로 $-\\dfrac{${n}}{${d}}<0$이 옳다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1b_u1_2_2_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const right = '수직선 위에서 가장 오른쪽에 있는 수는 $+2$이다.';
      const wrongs = [
        '양수는 $3$개이다.',
        '가장 큰 수는 $\\dfrac{5}{4}$이다.',
        '정수가 아닌 유리수는 $2$개이다.',
        '절댓값이 가장 큰 수는 $-\\dfrac{9}{2}$이다.'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 수에 대한 설명으로 옳은 것을 고르시오.\n$-6$, $+2$, $\\dfrac{5}{4}$, $0$, $-2.6$, $-\\dfrac{9}{2}$`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `가장 큰 수는 $+2$이므로 수직선 위에서 가장 오른쪽에 있는 수는 $+2$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1b_u1_2_2_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const t0 = randInt(10, 20), up = randInt(3, 9);
      const ans = -t0 + up;
      return {
        stem: `냉동고 안의 온도는 현재 영하 $${t0}\\,{}^\\circ\\mathrm{C}$이다. 냉각 장치를 멈추자 온도가 $${up}\\,{}^\\circ\\mathrm{C}$ 올랐다. 현재 냉동고 안의 온도는 몇 $\\mathrm{C}$인지 수로 구하시오.`,
        choices: [],
        answer: String(ans),
        solution: `$(-${t0})+(+${up})=${ans}$이므로 현재 온도는 $${ans}\\,{}^\\circ\\mathrm{C}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1b_u1_2_3_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const dec = pick(['2.8', '3.4', '1.5', '4.2']);
      const right = `온도 $${dec}^\\circ\\mathrm{C}$ 상승`;
      const wrongs = [
        `줄기 $${randInt(30, 50)}\\,\\mathrm{cm}$ 성장`,
        `$${randInt(5, 10)}$일마다 관찰`,
        `물 사용량 $1.6\\%$ 감소`,
        `재배 면적 $2\\%$ 감소`
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `온실에서 작물 재배 환경을 기록하였다. 기록 내용을 부호 $+$, $-$를 사용하여 수로 나타낼 때, 정수가 아닌 양의 유리수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `상승은 $+$, 감소는 $-$이므로 온도 $${dec}^\\circ\\mathrm{C}$ 상승은 $+${dec}$으로 정수가 아닌 양의 유리수이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1b_u1_2_3_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = pick([2, 4, 6]), r2 = pick([1, 3, 5]), r3 = pick([2, 4, 6]);
      const pos = r1 - r2 + r3;
      return {
        stem: `주사위를 던져 짝수의 눈이 나오면 그 수만큼 수직선에서 오른쪽으로, 홀수의 눈이 나오면 그 수만큼 왼쪽으로 이동한다. 주사위를 세 번 던져 차례로 $${r1}$, $${r2}$, $${r3}$의 눈이 나왔을 때, $0$에서 출발한 점의 마지막 위치를 나타내는 수를 구하시오.`,
        choices: [],
        answer: String(pos),
        solution: `$(+${r1})+(-${r2})+(+${r3})=${pos}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1b_u1_2_3_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const big = pick(['-6.4', '-7.2', '+6.8', '-8.1']);
      const wrongs = ['-4', '\\dfrac{5}{2}', '3', '0'];
      const mc = makeMcChoices(big, wrongs, true);
      return {
        stem: `다음 수 중에서 절댓값이 가장 큰 수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `각 수의 절댓값을 구하면 $|${big}|$이 가장 크다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1b_u1_2_3_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(3, 9);
      const dist = 2 * a;
      const prod = -a * a;
      return {
        stem: `수직선에서 두 수를 나타내는 점 사이의 거리가 $${dist}$이고 두 수의 절댓값이 같을 때, 두 수의 곱을 구하시오.`,
        choices: [],
        answer: String(prod),
        solution: `두 수는 $-${a}$와 $+${a}$이므로 두 수의 곱은 $(-${a})\\times(+${a})=${prod}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1b_u1_2_3_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ans = '$3 \\,\\square\\, 3.4$';
      const wrongs = [
        '$+2.1 \\,\\square\\, 0$',
        '$+\\dfrac{1}{3} \\,\\square\\, +\\dfrac{1}{4}$',
        '$2 \\,\\square\\, -2.5$',
        '$-\\dfrac{3}{4} \\,\\square\\, -0.9$'
      ];
      const mc = makeMcChoices(ans, wrongs, false);
      return {
        stem: `다음 중 $\\square$ 안에 들어갈 부등호가 나머지 넷과 다른 하나를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$3 < 3.4$이고 나머지 넷은 모두 $>$이므로 다른 하나는 $3 \\,\\square\\, 3.4$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1b_u1_2_3_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([-1, -2, -3]);
      const b = pick([2, 4, 6]);
      const ans = ratTex(rat(a, b));
      const cands = [
        ratTex(rat(-a, b)),
        ratTex(rat(b, a)),
        ratTex(rat(-b, a)),
        ratTex(rat(a, b + 1))
      ];
      const mc = makeMcChoices(ans, cands, true);
      if (!mc) return null;
      return {
        stem: `다음 그림에서 수직선 위의 왼쪽 점이 나타내는 수를 $a$, 오른쪽 점이 나타내는 수를 $b$라 할 때, $a\\div b$의 값을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$a=${a}$, $b=${b}$이므로 $a\\div b=${a}\\div ${b}=${ans}$이다.`,
        figure: figFracLine(-4, 7, 1, [{ val: a, label: 'a' }, { val: b, label: 'b' }])
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1b_u1_2_3_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const d1 = randInt(2, 4), d2 = randInt(d1 + 1, 7), d3 = randInt(1, d1 - 1);
      const ans = '$b$, $a$, $e$, $d$, $c$';
      const wrongs = [
        '$b$, $e$, $a$, $d$, $c$',
        '$a$, $b$, $e$, $c$, $d$',
        '$b$, $a$, $d$, $e$, $c$',
        '$e$, $b$, $a$, $d$, $c$'
      ];
      const mc = makeMcChoices(ans, wrongs, false);
      return {
        stem: `(가) $c$는 $a$보다 $${d1}$만큼 큰 수이다.\n(나) $c$는 $b$보다 $${d2}$만큼 큰 수이다.\n(다) $d$는 $c$보다 $${d3}$만큼 작은 수이다.\n(라) $e$는 가장 큰 수와 가장 작은 수로부터 같은 거리에 있는 수이다.\n이 조건에서 유리수 $a$, $b$, $c$, $d$, $e$를 작은 수부터 차례대로 나열한 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$c$를 $0$으로 두면 $b=-${d2}$, $a=-${d1}$, $d=-${d3}$, $e=-\\dfrac{${d2}}{2}$이므로 작은 수부터 나열하면 $b$, $a$, $e$, $d$, $c$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1b_u1_2_3_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { lo: -3, hi: 4, den: 4 },
        { lo: -2, hi: 3, den: 4 },
        { lo: -2, hi: 4, den: 4 },
        { lo: -3, hi: 5, den: 4 }
      ];
      const { lo, hi, den } = pick(pairs);
      let sum = 0;
      for (let num = lo * den + 1; num < hi * den; num++) {
        if (gcd(Math.abs(num), den) === 1) sum += num;
      }
      const ans = ratTex(rat(sum, den));
      const cands = [
        ratTex(rat(-sum, den)),
        ratTex(rat(sum + 1, den)),
        '0',
        String(Math.floor(sum / den) + 1)
      ];
      const mc = makeMcChoices(ans, cands, true);
      if (!mc) return null;
      return {
        stem: `두 수 $${lo}$, $${hi}$ 사이에 있는 정수가 아닌 유리수 중에서 분모가 $${den}$인 기약분수의 합을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `조건을 만족하는 분수의 분자를 모두 더하면 $${sum}$이므로 구하는 합은 $${ans}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1c_u2_1_1_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const wrong = '자연수는 $3$개이다.';
      const oks = [
        '모두 유리수이다.',
        '양수도 음수도 아닌 수는 $0$의 $1$개이다.',
        '정수가 아닌 유리수는 $3$개이다.',
        '양의 유리수는 $3$개이다.'
      ];
      const mc = makeMcChoices(wrong, oks, false);
      return {
        stem: `다음 수 $-7$, $+2$, $0$, $-4.5$, $\\dfrac{5}{3}$, $\\dfrac{3}{4}$에 대한 설명 중 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `자연수는 $+2$의 $1$개뿐이므로 '자연수는 $3$개이다.'는 옳지 않다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1c_u2_1_1_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(2, 6), b = randInt(2, 6);
      const ans = a + b + 1;
      return {
        stem: `절댓값이 $${a}.3$인 양수를 $a$, $-${b}.7$의 절댓값을 $b$라 할 때, $a+b$의 값을 구하시오.`,
        choices: [],
        answer: String(ans),
        solution: `$a=${a}.3$, $b=${b}.7$이므로 $a+b=${a}.3+${b}.7=${ans}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1c_u2_1_1_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bad = '$-\\dfrac{2}{3}>-\\dfrac{3}{5}$';
      const oks = [
        '$+8>+7$',
        '$-\\dfrac{4}{7}<0$',
        '$-2.5>-3.5$',
        '$|+\\dfrac{3}{4}|>|-\\dfrac{2}{5}|$'
      ];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 중 대소 관계가 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$-\\dfrac{2}{3}=-\\dfrac{10}{15} < -\\dfrac{9}{15}=-\\dfrac{3}{5}$이므로 ${bad}는 옳지 않다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1c_u2_1_1_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(6, 12), p = randInt(3, 6), q = randInt(5, 9);
      const a = -x + p, b = -q;
      const ans = a - b;
      const ansStr = ans > 0 ? `+${ans}` : String(ans);
      const cands = [-(x + p + q), a + b, ans - 1, ans + 9].filter(v => v !== ans).map(v => v > 0 ? `+${v}` : String(v));
      const mc = makeMcChoices(ansStr, cands, true);
      if (!mc) return null;
      return {
        stem: `$-${x}$보다 $+${p}$만큼 큰 수를 $a$, 절댓값이 $${q}$인 음수를 $b$라 할 때, $a-b$의 값을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$a=-${x}+${p}=${a}$, $b=-${q}$이므로 $a-b=${a}-(-${q})=${ansStr}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1c_u2_1_1_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(3, 9);
      const diff = 2 * k;
      const ans = `$-${k}$, $${k}$`;
      const cands = [
        `$-${k - 1}$, $${k + 1}$`,
        `$-${k + 1}$, $${k - 1}$`,
        `$-${k + 2}$, $${k - 2}$`,
        `$-${k + 3}$, $${k - 3}$`
      ];
      const mc = makeMcChoices(ans, cands, false);
      return {
        stem: `절댓값이 같은 서로 다른 두 정수가 있다. 두 정수 중 큰 수가 작은 수보다 $${diff}$만큼 클 때, 두 정수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `두 정수는 절댓값이 $${k}$이므로 $-${k}$와 $${k}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1c_u2_1_1_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const cities = ['강릉', '광주', '울산', '춘천', '포항'];
      const los = [-randInt(4, 7), -1.5, 0, -2, -0.5];
      const his = [randInt(6, 9), 4.5, 7, 5, 6];
      const diffs = cities.map((_, i) => his[i] - los[i]);
      const maxD = Math.max(...diffs);
      const ans = cities[diffs.indexOf(maxD)];
      const rows = cities.map((c, i) => [c, String(los[i]), String(his[i])]);
      const mc = makeMcChoices(ans, cities.filter(c => c !== ans), false);
      return {
        stem: `다음 표에서 하루 기온의 차가 가장 큰 도시를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${ans}의 기온 차가 $${his[0]}-(${los[0]})=${maxD}^\\circ\\mathrm{C}$로 가장 크다.`,
        figure: figTable(['도시', '최저 기온(℃)', '최고 기온(℃)'], rows)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1c_u2_1_2_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(1, 3), b = randInt(1, 3);
      const negInts = ['-4', '-7', '-9'].slice(0, a);
      const nonInts = ['-1.5', '\\dfrac{5}{3}', '2.4'].slice(0, b);
      const others = ['0', '+6', '+3', '-2'].slice(0, 6 - a - b);
      const list = shuffle([...negInts, ...nonInts, ...others]);
      const ans = a + b;
      const cands = [1, 2, 3, 4, 5, 6].filter(x => x !== ans).map(String);
      const mc = makeMcChoices(String(ans), cands, true);
      if (!mc) return null;
      return {
        stem: `다음 수 중에서 음의 정수의 개수를 $a$, 정수가 아닌 유리수의 개수를 $b$라 할 때, $a+b$의 값을 고르시오.\n${list.map(x => `$${x}$`).join(', ')}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `음의 정수는 $a=${a}$개, 정수가 아닌 유리수는 $b=${b}$개이므로 $a+b=${ans}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1c_u2_1_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(2, 9);
      return {
        stem: `절댓값이 같고 부호가 다른 두 수 $a$, $b$가 있다. $a-b=${2 * a}$일 때, $a$의 값을 구하시오.`,
        choices: [],
        answer: String(a),
        solution: `$b=-a$이므로 $a-(-a)=2a=${2 * a}$, 따라서 $a=${a}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1c_u2_1_2_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const right = '$\\dfrac{5}{8}>-\\dfrac{3}{4}$';
      const wrongs = ['$-6<-8$', '$-4>0$', '$-2.5<-3.5$', '$|-6|<|-5|$'];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 중에서 대소 관계가 옳은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `양수는 음수보다 항상 크므로 $\\dfrac{5}{8}>-\\dfrac{3}{4}$이 옳다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1c_u2_1_2_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(2, 4);
      const ans = 1;
      const cands = ['-2', '-1', '0', '2'];
      const mc = makeMcChoices(String(ans), cands, true);
      return {
        stem: `다음 수 중에서 가장 작은 수와 절댓값이 가장 큰 수의 합을 고르시오.\n$\\dfrac{${3 * k + 1}}{3}$, $-\\dfrac{${3 * k - 2}}{3}$, $-\\dfrac{5}{4}$, $\\dfrac{6}{5}$`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `가장 작은 수는 $-\\dfrac{${3 * k - 2}}{3}$, 절댓값이 가장 큰 수는 $\\dfrac{${3 * k + 1}}{3}$이므로 합은 $1$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1c_u2_1_2_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const sA = [randInt(1, 3), -randInt(2, 4), randInt(1, 3), -1];
      const sB = [-randInt(2, 4), randInt(1, 3), -randInt(1, 3), 1];
      const sumA = sA.reduce((a, b) => a + b, 0);
      const sumB = sB.reduce((a, b) => a + b, 0);
      if (sumA === sumB) return null;
      const win = sumA < sumB ? 'A' : 'B';
      const rows = [
        ['A', ...sA.map(v => v >= 0 ? `+${v}` : String(v))],
        ['B', ...sB.map(v => v >= 0 ? `+${v}` : String(v))]
      ];
      return {
        stem: `다음 표는 보드게임 대회에서 $A$, $B$ 두 참가자가 네 차례에 받은 점수이다. 네 차례 점수의 합이 더 낮은 참가자가 승리할 때, 승리한 참가자의 기호($A$ 또는 $B$)를 구하시오.`,
        choices: [],
        answer: win,
        solution: `$A$의 합은 $${sumA}$, $B$의 합은 $${sumB}$이므로 점수가 더 낮은 참가자는 $${win}$이다.`,
        figure: figTable(['차례', '1', '2', '3', '4'], rows)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1c_u2_1_3_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const right = '정수가 아닌 유리수는 $2$개이다.';
      const wrongs = [
        '자연수는 $1$개이다.',
        '음의 정수는 $2$개이다.',
        '정수는 $3$개이다.',
        '음의 유리수는 $1$개이다.'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 수에 대한 설명 중 옳은 것을 고르시오.\n$-8$, $+5$, $-\\dfrac{3}{4}$, $2$, $0$, $+1.6$`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `정수가 아닌 유리수는 $-\\dfrac{3}{4}$와 $+1.6$의 $2$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1c_u2_1_3_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const cases = [
        { a: '-\\dfrac{3}{4}', va: -0.75, b: '\\dfrac{7}{3}', vb: 7 / 3, den: 8 },
        { a: '-\\dfrac{1}{2}', va: -0.5, b: '\\dfrac{5}{2}', vb: 2.5, den: 8 },
        { a: '-\\dfrac{3}{4}', va: -0.75, b: '\\dfrac{5}{3}', vb: 5 / 3, den: 8 },
        { a: '-\\dfrac{1}{3}', va: -1 / 3, b: '\\dfrac{7}{4}', vb: 1.75, den: 6 }
      ];
      const { a, va, b, vb, den } = pick(cases);
      let cnt = 0;
      for (let n = -30; n <= 30; n++) {
        if (n / den > va && n / den < vb && gcd(Math.abs(n), den) === 1) cnt++;
      }
      return {
        stem: `두 유리수 $${a}$와 $${b}$ 사이에 있는 정수가 아닌 유리수 중 분모가 $${den}$인 기약분수의 개수를 구하시오.`,
        choices: [],
        answer: String(cnt),
        solution: `분모가 $${den}$이고 분자와 서로소인 분수 중 범위 안에 있는 수는 모두 $${cnt}$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1c_u2_1_3_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { aTex: '-\\dfrac{5}{3}', aVal: -2, bTex: '+\\dfrac{13}{4}', bVal: 3 },
        { aTex: '-\\dfrac{7}{3}', aVal: -2, bTex: '+\\dfrac{15}{4}', bVal: 4 },
        { aTex: '-\\dfrac{8}{3}', aVal: -3, bTex: '+\\dfrac{9}{4}', bVal: 2 },
        { aTex: '-\\dfrac{4}{3}', aVal: -1, bTex: '+\\dfrac{11}{3}', bVal: 4 }
      ];
      const { aTex, aVal, bTex, bVal } = pick(pairs);
      return {
        stem: `수직선에서 $${aTex}$에 가장 가까운 정수를 $a$, $${bTex}$에 가장 가까운 정수를 $b$라 할 때, $a+b$의 값을 구하시오.`,
        choices: [],
        answer: String(aVal + bVal),
        solution: `$a=${aVal}$, $b=${bVal}$이므로 $a+b=${aVal + bVal}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1c_u2_1_3_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bad = '두 음수 $-2$와 $-3$ 중 절댓값이 더 큰 $-3$이 더 크다.';
      const oks = [
        '양수끼리는 절댓값이 큰 수가 더 크다.',
        '같은 부호인 두 수를 더하면 절댓값의 합에 그 부호를 붙인다.',
        '절댓값이 같고 부호가 다른 두 수의 합은 $0$이다.',
        '절댓값이 서로 다른 두 수의 부호가 다르면 절댓값의 차에 큰 절댓값을 가진 수의 부호를 붙인다.'
      ];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 중 절댓값에 대한 설명으로 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `음수끼리는 절댓값이 클수록 작은 수이므로 $-2$가 $-3$보다 크다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1c_u2_1_3_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ans = '$\\left|-\\dfrac{5}{8}\\right| \\,\\square\\, \\left|-\\dfrac{3}{4}\\right|$';
      const wrongs = [
        '$0 \\,\\square\\, -4$',
        '$+\\dfrac{2}{5} \\,\\square\\, +\\dfrac{1}{3}$',
        '$+2.4 \\,\\square\\, -1.7$',
        '$-\\dfrac{4}{7} \\,\\square\\, -\\dfrac{2}{3}$'
      ];
      const mc = makeMcChoices(ans, wrongs, false);
      return {
        stem: `다음 중 $\\square$ 안에 들어갈 부등호가 나머지 넷과 다른 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$\\left|-\\dfrac{5}{8}\\right|=\\dfrac{5}{8} < \\dfrac{3}{4}=\\left|-\\dfrac{3}{4}\\right|$이고 나머지 넷은 모두 $>$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1c_u2_1_3_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(3, 10);
      const ans = 2 * k - 1;
      return {
        stem: `절댓값이 $${k}$보다 작은 정수는 모두 몇 개인지 구하시오.`,
        choices: [],
        answer: String(ans),
        solution: `$-${k - 1}$부터 $+${k - 1}$까지 모두 $2\\times(${k - 1})+1=${ans}$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1c_u2_1_3_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const right = '$a>0$, $b<0$';
      const wrongs = ['$a<0$, $b<0$', '$a<0$, $b>0$', '$a=0$, $b>0$', '$a>0$, $b>0$'];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `수직선에서 $a$가 $b$보다 오른쪽에 있고 두 수의 곱이 음수일 때, 옳은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$a>b$이고 $a\\times b<0$이므로 두 수의 부호는 서로 달라 $a>0$, $b<0$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1d_u1_2_1_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const nonInt = ['-\\dfrac{5}{6}', '+1.6', '-0.7', '-0.04', '\\dfrac{3}{4}'];
      const ints = ['-4', '0', '+5', '-2', '7'];
      const k = randInt(2, 4);
      const list = shuffle([...shuffle(nonInt).slice(0, k), ...shuffle(ints).slice(0, 7 - k)]);
      const cands = [1, 2, 3, 4, 5].filter(x => x !== k).map(x => `$${x}$개`);
      const mc = makeMcChoices(`$${k}$개`, cands, false);
      return {
        stem: `다음 수 중 정수가 아닌 유리수는 모두 몇 개인지 고르시오.\n${list.map(x => `$${x}$`).join(', ')}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `정수가 아닌 유리수는 모두 $${k}$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1d_u1_2_1_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pts = [
        { val: -3, label: 'A' },
        { val: -1.5, label: 'B' },
        { val: 0, label: 'C' },
        { val: 2, label: 'D' },
        { val: 3.5, label: 'E' }
      ];
      const bad = '정수가 아닌 유리수의 개수는 $1$개이다.';
      const oks = [
        '자연수는 $1$개이다.',
        '음수는 $2$개이다.',
        '점 $B$에 대응하는 수는 $-1.5$이다.',
        '점 $A$, $B$, $C$, $D$, $E$에 대응하는 수는 모두 유리수이다.'
      ];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 그림에서 수직선 위의 점 $A$, $B$, $C$, $D$, $E$에 대응하는 수에 대한 설명으로 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `정수가 아닌 유리수는 $B(-1.5)$와 $E(3.5)$의 $2$개이다.`,
        figure: figFracLine(-4, 4, 2, pts)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1d_u1_2_1_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const big = pick(['-5', '-6', '+7', '-8']);
      const wrongs = ['-3', '+\\dfrac{11}{3}', '+2.5', '0'];
      const mc = makeMcChoices(big, wrongs, true);
      return {
        stem: `다음 수 중 절댓값이 가장 큰 수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `각 수의 절댓값을 비교하면 $|${big}|$이 가장 크다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1d_u1_2_1_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bad = '$-\\dfrac{2}{5}>0$';
      const oks = [
        '$+7>-6$',
        '$\\dfrac{2}{3}>-\\dfrac{3}{4}$',
        '$+3>0$',
        '$\\left|-\\dfrac{5}{2}\\right|>|+2|$'
      ];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 중 대소 관계가 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `음수는 $0$보다 작으므로 $-\\dfrac{2}{5}<0$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1d_u1_2_1_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bad = '$e$는 $-4$ 초과이고 $7$ 미만이다. $\\Rightarrow -4<e\\le 7$';
      const oks = [
        '$a$는 $-6$ 이상이다. $\\Rightarrow a\\ge -6$',
        '$b$는 $5$ 이하이다. $\\Rightarrow b\\le 5$',
        '$c$는 $2$보다 크고 $7$보다 작거나 같다. $\\Rightarrow 2<c\\le 7$',
        '$d$는 $-3$보다 크거나 같고 $5$보다 작다. $\\Rightarrow -3\\le d<5$'
      ];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 중 부등호를 사용하여 나타낸 것이 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `미만은 등호를 포함하지 않으므로 $-4<e<7$로 나타내야 한다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1d_u1_2_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ans = '-\\dfrac{9}{2}';
      const wrongs = ['+4', '+\\dfrac{7}{3}', '-\\dfrac{17}{4}', '-\\dfrac{13}{3}'];
      const mc = makeMcChoices(ans, wrongs, true);
      return {
        stem: `다음 수 중 절댓값이 가장 큰 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$-\\dfrac{9}{2}=-4.5$이므로 절댓값이 가장 크다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1d_u1_2_2_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(4, 8), b = randInt(3, 7);
      const ans = a + b - 1;
      const cands = [ans - 2, ans - 1, ans + 1, ans + 2].filter(x => x > 0).map(x => `$${x}$개`);
      const mc = makeMcChoices(`$${ans}$개`, cands, false);
      return {
        stem: `절댓값이 $${a}$인 음의 정수와 절댓값이 $${b}$인 양의 정수 사이에 있는 정수는 모두 몇 개인지 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$-${a}$와 $+${b}$ 사이에 있는 정수는 $-${a - 1}$부터 $+${b - 1}$까지 모두 $${ans}$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1d_u1_2_2_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ans = '$1.2 \\,\\square\\, \\dfrac{7}{6}$';
      const wrongs = [
        '$-7 \\,\\square\\, -5$',
        '$-\\dfrac{3}{4} \\,\\square\\, -\\dfrac{2}{3}$',
        '$-\\dfrac{1}{2} \\,\\square\\, 0$',
        '$\\left|-\\dfrac{2}{3}\\right| \\,\\square\\, \\left|-\\dfrac{3}{4}\\right|$'
      ];
      const mc = makeMcChoices(ans, wrongs, false);
      return {
        stem: `다음 $\\square$ 안에 들어갈 부등호가 나머지 넷과 다른 하나를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$1.2=\\dfrac{36}{30} > \\dfrac{35}{30}=\\dfrac{7}{6}$이고 나머지 넷은 모두 $<$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1d_u1_2_2_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(1, 5);
      const small = `-\\dfrac{${20 + 3}}{4}`;
      const big = `+${7 + k}.75`;
      const ans = 2 + k;
      return {
        stem: `다음 수 중 가장 작은 수와 절댓값이 가장 큰 수의 합을 구하시오.\n$-5.4$, $\\dfrac{7}{3}$, $${big}$, $0$, $${small}$, $+4$`,
        choices: [],
        answer: String(ans),
        solution: `가장 작은 수는 $${small}=-5.75$, 절댓값이 가장 큰 수는 $${big}$이므로 합은 $${ans}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1d_u1_2_2_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(7, 10);
      const ans = `$0$보다 $${a}$만큼 작은 수`;
      const wrongs = [
        '절댓값이 $\\dfrac{13}{2}$인 음수',
        '$-\\dfrac{3}{8}$의 역수',
        '$-6$보다 $2$만큼 큰 수',
        '$-2$의 역수'
      ];
      const mc = makeMcChoices(ans, wrongs, false);
      return {
        stem: `다음 중 가장 작은 수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$0$보다 $${a}$만큼 작은 수는 $-${a}$이므로 다섯 수 중 가장 작다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1d_u1_2_3_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(4, 10);
      const dist = 2 * k;
      const ans = `-${k}`;
      const cands = [-(k + 1), -(k - 1), -(k - 2), -(k + 2)].map(String);
      const mc = makeMcChoices(ans, cands, true);
      return {
        stem: `절댓값이 같고 부호가 다른 두 정수를 수직선 위에 나타내었을 때 두 점 사이의 거리가 $${dist}$이다. 두 정수 중 작은 수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `두 정수는 $-${k}$와 $+${k}$이므로 작은 수는 $-${k}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1d_u1_2_3_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(4, 9);
      const ans = 2 * k - 1;
      const cands = [ans - 4, ans - 2, ans + 1, ans + 2].filter(x => x > 0).map(x => `$${x}$개`);
      const mc = makeMcChoices(`$${ans}$개`, cands, false);
      return {
        stem: `절댓값이 $${k}$보다 작은 정수의 개수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$-${k - 1}$부터 $+${k - 1}$까지 모두 $${ans}$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1e_u1_2_1_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const nonInt = ['4.2', '+\\dfrac{8}{3}', '-1.5', '-\\dfrac{3}{4}', '2.1'];
      const ints = ['-5', '-3', '0', '3', '+7'];
      const k = randInt(1, 4);
      const list = shuffle([...shuffle(nonInt).slice(0, k), ...shuffle(ints).slice(0, 6 - k)]);
      const cands = [1, 2, 3, 4, 5].filter(x => x !== k).map(x => `$${x}$개`);
      const mc = makeMcChoices(`$${k}$개`, cands, false);
      return {
        stem: `다음 수 중에서 정수가 아닌 유리수의 개수를 고르시오.\n${list.map(x => `$${x}$`).join(', ')}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `정수가 아닌 유리수는 $${k}$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1e_u1_2_1_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pts = [
        { val: -5 / 3, label: 'A' },
        { val: -0.5, label: 'B' },
        { val: 1 / 3, label: 'C' },
        { val: 2, label: 'D' }
      ];
      const subdivs = { '-2': 3, '-1': 2, '0': 3, '1': 1 };
      const right = '정수가 아닌 유리수는 $3$개이다.';
      const wrongs = [
        '$A=-\\dfrac{4}{3}$',
        '$B=\\dfrac{1}{2}$',
        '유리수는 $3$개이다.',
        '음수는 $3$개이다.'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 그림에서 수직선 위의 네 점 $A$, $B$, $C$, $D$가 나타내는 수에 대한 설명으로 옳은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$A=-\\dfrac{5}{3}$, $B=-\\dfrac{1}{2}$, $C=\\dfrac{1}{3}$, $D=2$이므로 정수가 아닌 유리수는 $3$개이다.`,
        figure: figFracLine(-2, 3, subdivs, pts)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1e_u1_2_1_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const big = pick(['-10', '-11', '+12', '-13']);
      const wrongs = ['-1.25', '0', '+\\dfrac{1}{5}', '+9'];
      const mc = makeMcChoices(big, wrongs, true);
      return {
        stem: `다음 중에서 절댓값이 가장 큰 수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `각 수의 절댓값을 비교하면 $|${big}|$이 가장 크다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1e_u1_2_1_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(4, 9), b = randInt(2, a - 1);
      const right = `$-${a}<-${b}$`;
      const wrongs = [
        '$\\dfrac{2}{5}>\\dfrac{1}{2}$',
        '$-\\dfrac{2}{3}>-\\dfrac{1}{2}$',
        '$\\dfrac{4}{5}<-\\dfrac{3}{4}$',
        '$-4>0$'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 중 두 수의 대소 관계가 옳은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `음수끼리는 절댓값이 큰 수가 작으므로 $-${a}<-${b}$가 옳다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1e_u1_2_1_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const right = '절댓값이 가장 작은 수는 $-\\dfrac{2}{3}$이다.';
      const wrongs = [
        '가장 큰 수는 $\\dfrac{6}{5}$이다.',
        '가장 작은 수는 $-4$이다.',
        '음수 중에서 가장 큰 수는 $-5$이다.',
        '절댓값이 가장 큰 수는 $4.5$이다.'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 수에 대한 설명으로 옳은 것을 고르시오.\n$-\\dfrac{2}{3}$, $-4$, $-5$, $\\dfrac{6}{5}$, $4.5$`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$|-\\dfrac{2}{3}|=\\dfrac{2}{3}$가 다섯 수의 절댓값 중 가장 작다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1e_u1_2_1_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bad = '$c$는 $-\\dfrac{2}{5}$ 초과 $3$ 이하이다. $\\Rightarrow -\\dfrac{2}{5}\\le c\\le 3$';
      const oks = [
        '$a$는 $8$보다 크거나 같다. $\\Rightarrow a\\ge 8$',
        '$b$는 $\\dfrac{3}{4}$보다 작거나 같다. $\\Rightarrow b\\le \\dfrac{3}{4}$',
        '$d$는 $-3$ 이상 $7$ 미만이다. $\\Rightarrow -3\\le d<7$',
        '$e$는 $-4$보다 크거나 같고 $6$보다 작다. $\\Rightarrow -4\\le e<6$'
      ];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 중 부등호를 사용하여 나타낸 것으로 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `초과는 등호를 포함하지 않으므로 $-\\dfrac{2}{5}<c\\le 3$으로 나타내야 한다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1e_u1_2_2_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const stmts = shuffle([
        { t: `모든 정수는 자연수이다.`, ok: false },
        { t: `$0$과 $3$ 사이에는 유리수가 $1$개 있다.`, ok: false },
        { t: `$0$은 유리수이다.`, ok: true },
        { t: `유리수는 양의 유리수와 음의 유리수로 이루어져 있다.`, ok: false },
        { t: `모든 자연수는 유리수이다.`, ok: true }
      ]);
      const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
      return {
        stem: `다음 설명 중 옳은 설명은 몇 개인지 구하시오.\n${stmts.map((s, i) => `${labels[i]}. ${s.t}`).join('\n')}`,
        choices: [],
        answer: '2',
        solution: `$0$은 유리수이고 모든 자연수는 유리수이므로 옳은 설명은 $2$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1e_u1_2_2_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const right = '양의 유리수는 $3$개이다.';
      const wrongs = [
        '정수는 $3$개이다.',
        '자연수는 $1$개이다.',
        '음의 정수는 $3$개이다.',
        '정수가 아닌 유리수는 $4$개이다.'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 수에 대한 설명으로 옳은 것을 고르시오.\n$3$, $-\\dfrac{5}{4}$, $0$, $+5$, $-3.2$, $\\dfrac{8}{5}$, $-6$`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `양의 유리수는 $3$, $+5$, $\\dfrac{8}{5}$의 $3$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1e_u1_2_2_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pts = [
        { val: -5 / 3, label: 'A' },
        { val: -0.5, label: 'B' },
        { val: 1 / 3, label: 'C' },
        { val: 1.5, label: 'D' },
        { val: 8 / 3, label: 'E' }
      ];
      const subdivs = { '-2': 3, '-1': 2, '0': 3, '1': 2, '2': 3 };
      const wrong = '$A: -\\dfrac{4}{3}$';
      const oks = ['$B: -\\dfrac{1}{2}$', '$C: +\\dfrac{1}{3}$', '$D: +1.5$', '$E: +\\dfrac{8}{3}$'];
      const mc = makeMcChoices(wrong, oks, false);
      return {
        stem: `다음 그림에서 수직선 위의 점 $A$, $B$, $C$, $D$, $E$에 대응하는 수를 잘못 나타낸 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `점 $A$는 $-1$과 $-2$ 사이를 $3$등분하여 $-1$에서 왼쪽으로 두 번째 점이므로 $-\\dfrac{5}{3}$이다.`,
        figure: figFracLine(-2, 3, subdivs, pts)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1e_u1_2_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const big = pick(['-3', '-4', '+5', '-6']);
      const wrongs = ['-\\dfrac{7}{3}', '+1', '+1.8', '0'];
      const mc = makeMcChoices(big, wrongs, true);
      return {
        stem: `다음 수 중에서 절댓값이 가장 큰 수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `절댓값을 비교하면 $|${big}|$이 가장 크다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1e_u1_2_2_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(5, 12);
      return {
        stem: `절댓값이 같고 부호가 다른 두 수가 있다. 이 두 수를 수직선 위에 나타내었을 때, 두 수를 나타내는 점 사이의 거리가 $${2 * k}$이었다. 두 수의 곱을 구하시오.`,
        choices: [],
        answer: String(-k * k),
        solution: `두 수는 $-${k}$와 $+${k}$이므로 곱은 $(-${k})\\times(+${k})=-${k * k}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1e_u1_2_2_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(4, 10), b = randInt(2, 7);
      const ans = `$-${a} \\,\\square\\, +${b}$`;
      const wrongs = [
        '$+6.2 \\,\\square\\, 0$',
        '$+5.5 \\,\\square\\, +4.6$',
        '$0 \\,\\square\\, -\\dfrac{5}{3}$',
        '$-18 \\,\\square\\, -24$'
      ];
      const mc = makeMcChoices(ans, wrongs, false);
      return {
        stem: `다음 $\\square$ 안에 들어갈 부등호가 나머지 넷과 다른 하나를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$-${a} < +${b}$이고 나머지 넷은 모두 $>$이므로 다른 하나는 $-${a} \\,\\square\\, +${b}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1e_u1_2_2_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const d = pick([2, 3, 4]);
      const n1 = 2 * d + 1, n2 = 1;
      const ans = ratTex(rat(-n1 + n2, d));
      return {
        stem: `어떤 두 수의 절댓값은 각각 $\\dfrac{${n1}}{${d}}$, $\\dfrac{${n2}}{${d}}$이고 두 수의 곱과 합이 모두 음수일 때, 이 두 수의 합을 구하시오.`,
        choices: [],
        answer: ans,
        solution: `곱과 합이 모두 음수이므로 두 수는 $-\\dfrac{${n1}}{${d}}$와 $+\\dfrac{${n2}}{${d}}$이다. 따라서 합은 $${ans}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1e_u1_2_2_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const val = randInt(-3, 3);
      return {
        stem: `다음 그림에서 수직선 위의 점 $A$가 나타내는 수를 구하시오.`,
        choices: [],
        answer: String(val),
        solution: `점 $A$가 가리키는 눈금의 수는 $${val}$이다.`,
        figure: figFracLine(-4, 4, 1, [{ val, label: 'A' }])
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1e_u1_2_3_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bad = '양의 정수가 아닌 정수는 음의 정수이다.';
      const oks = [
        '모든 자연수는 정수이다.',
        '모든 정수는 유리수이다.',
        '정수가 아닌 유리수는 무수히 많다.',
        '수직선에서 $-\\dfrac{5}{2}$를 나타내는 점은 원점의 왼쪽에 있다.'
      ];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 설명 중에서 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `양의 정수가 아닌 정수에는 음의 정수뿐만 아니라 $0$도 포함된다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1e_u1_2_3_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bad = '절댓값이 가장 작은 수는 $\\dfrac{7}{4}$이다.';
      const oks = [
        '정수는 $4$개이다.',
        '음수는 $2$개이다.',
        '자연수가 아닌 정수는 $3$개이다.',
        '정수가 아닌 유리수는 $2$개이다.'
      ];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 수에 대한 설명으로 옳지 않은 것을 고르시오.\n$-6$, $2.5$, $\\dfrac{7}{4}$, $0$, $-3$, $+8$`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `절댓값이 가장 작은 수는 $0$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1e_u1_2_3_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bigNeg = -randInt(50, 99);
      return {
        stem: `다음 수 중에서 절댓값이 가장 작은 수와 절댓값이 가장 큰 수의 합을 구하시오.\n$-\\dfrac{5}{4}$, $-4$, $0$, $\\dfrac{15}{2}$, $${bigNeg}$, $+0.8$`,
        choices: [],
        answer: String(bigNeg),
        solution: `절댓값이 가장 작은 수는 $0$, 가장 큰 수는 $${bigNeg}$이므로 합은 $0+(${bigNeg})=${bigNeg}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1e_u1_2_3_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(4, 11);
      return {
        stem: `두 정수 $a$와 $b$의 절댓값은 같고, $a$는 $b$보다 $${2 * k}$만큼 작다고 할 때, $a\\times b$의 값을 구하시오.`,
        choices: [],
        answer: String(-k * k),
        solution: `$a=-${k}$, $b=${k}$이므로 $a\\times b=(-${k})\\times ${k}=-${k * k}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1e_u1_2_3_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bad = '절댓값이 가장 작은 수는 $-1$이다.';
      const oks = [
        '정수는 $4$개이다.',
        '양수는 $4$개이다.',
        '음수는 $2$개이다.',
        '$-\\dfrac{1}{2}$은 수직선 위에서 $-1$보다 오른쪽에 있다.'
      ];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 수에 대한 설명으로 옳지 않은 것을 고르시오.\n$4$, $-\\dfrac{1}{2}$, $0$, $-1$, $\\dfrac{3}{5}$, $1.5$, $2$`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `절댓값이 가장 작은 수는 $0$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1e_u1_2_3_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const mid = randInt(-3, 2);
      const d = randInt(2, 3);
      const a = mid - d, b = mid + d;
      const cands = [mid - 2, mid - 1, mid + 1, mid + 2].map(String);
      const mc = makeMcChoices(String(mid), cands, true);
      return {
        stem: `다음 그림에서 수직선 위에 두 점 $A$, $B$가 있다. 두 점 $A$, $B$로부터 같은 거리에 있는 점이 나타내는 수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$A(${a})$와 $B(${b})$의 한가운데 있는 점은 $\\dfrac{${a}+${b}}{2}=${mid}$이다.`,
        figure: figFracLine(-6, 6, 1, [{ val: a, label: 'A' }, { val: b, label: 'B' }])
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1f_u1_2_1_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pos = ['+8', '11', '+5', '+3', '14'];
      const nonPos = ['-2', '-5', '0', '-7', '-1'];
      const k = randInt(1, 4);
      const nums = shuffle([...shuffle(pos).slice(0, k), ...shuffle(nonPos).slice(0, 5 - k)]);
      const cands = [1, 2, 3, 4, 5].filter(x => x !== k).map(x => `$${x}$개`);
      const mc = makeMcChoices(`$${k}$개`, cands, false);
      return {
        stem: `다음 그림의 상자 안 수 중에서 양의 정수의 개수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `양의 정수(자연수)는 $${k}$개이다.`,
        figure: figBoxNums(nums)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1f_u1_2_1_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const big = pick(['-9', '-10', '-12', '+11']);
      const wrongs = ['+7', '+4.5', '-\\dfrac{3}{4}', '0'];
      const mc = makeMcChoices(big, wrongs, true);
      return {
        stem: `다음 중 절댓값이 가장 큰 수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `각 수의 절댓값을 비교하면 $|${big}|$이 가장 크다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1f_u1_2_1_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const right = '$-\\dfrac{7}{3}<-\\dfrac{2}{5}$';
      const wrongs = [
        '$-3>0$',
        '$-4>-2$',
        '$\\dfrac{3}{5}>\\dfrac{4}{5}$',
        '$-\\dfrac{8}{13}>\\dfrac{9}{13}$'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 중 대소 관계가 옳은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$-\\dfrac{7}{3} < -\\dfrac{2}{5}$이 옳다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1f_u1_2_1_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bad = '$d$는 $-3$보다 크거나 같고 $6$보다 크지 않다. $\\Rightarrow -3\\le d<6$';
      const oks = [
        '$a$는 $-5$보다 크거나 같다. $\\Rightarrow a\\ge -5$',
        '$b$는 $-4$보다 크고 $+8$보다 작다. $\\Rightarrow -4<b<+8$',
        '$c$는 $-6$ 이상 $+7$ 이하이다. $\\Rightarrow -6\\le c\\le +7$',
        '$e$는 $-4$ 초과이고 $5$ 이하이다. $\\Rightarrow -4<e\\le 5$'
      ];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 설명을 부등호를 사용하여 나타낸 것 중 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `「크지 않다」는 $\\le$이므로 $-3\\le d\\le 6$으로 나타내야 한다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1f_u1_2_1_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const d1 = pick([6.25, 5.5, 4.75]);
      const d2 = pick([7.5, 8.25, 9.5]);
      const d3 = randInt(3, 6);
      const hA = 0, hB = -d1, hC = hB + d2, hD = hC + d3;
      const hs = [hA, hB, hC, hD];
      const ans = Number((Math.max(...hs) - Math.min(...hs)).toFixed(2));
      const lines = [
        `(가) 건물 B의 높이는 건물 A의 높이보다 ${d1} m 낮다.`,
        `(나) 건물 C의 높이는 건물 B의 높이보다 ${d2} m 높다.`,
        `(다) 건물 D의 높이는 건물 C의 높이보다 ${d3} m 높다.`
      ];
      return {
        stem: `다음은 $4$개의 건물 $A$, $B$, $C$, $D$의 높이에 대한 설명이다. 가장 높은 건물과 가장 낮은 건물의 높이의 차를 구하시오.`,
        choices: [],
        answer: String(ans),
        solution: `$A=0$이라 하면 $B=-${d1}$, $C=${(hC).toFixed(2).replace(/\\.00$/, '')}$, $D=${(hD).toFixed(2).replace(/\\.00$/, '')}$이므로 높이의 차는 $${ans}$m이다.`,
        figure: figCondBox(lines)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1f_u1_2_2_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const nonInt = ['-1.7', '+3.5', '-\\dfrac{1}{3}', '\\dfrac{8}{3}', '-0.4'];
      const ints = ['5', '-2', '0', '+6', '-9'];
      const k = randInt(2, 4);
      const list = shuffle([...shuffle(nonInt).slice(0, k), ...shuffle(ints).slice(0, 7 - k)]);
      const cands = [1, 2, 3, 4, 5].filter(x => x !== k).map(x => `$${x}$개`);
      const mc = makeMcChoices(`$${k}$개`, cands, false);
      return {
        stem: `다음에서 정수가 아닌 유리수는 모두 몇 개인지 고르시오.\n${list.map(x => `$${x}$`).join(', ')}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `정수가 아닌 유리수는 $${k}$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1f_u1_2_2_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const big = pick(['4.5', '5.2', '3.8', '4.1']);
      const wrongs = ['0', '-2', '\\dfrac{9}{4}', '-\\dfrac{3}{5}'];
      const mc = makeMcChoices(big, wrongs, true);
      return {
        stem: `다음 수를 수직선 위에 나타낼 때 가장 오른쪽에 있는 수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `가장 큰 수가 가장 오른쪽에 있으므로 $${big}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1f_u1_2_2_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const right = '수의 절댓값이 클수록 수직선에서 그 수에 대응하는 점은 원점에서 멀다.';
      const wrongs = [
        '절댓값이 가장 작은 수는 존재하지 않는다.',
        '음수의 절댓값보다 $0$의 절댓값이 크다.',
        '절댓값이 $6$인 수는 $+6$의 $1$개이다.',
        '절댓값은 항상 양수이다.'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 중 절댓값에 대한 설명으로 옳은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `절댓값은 원점으로부터의 거리이므로 절댓값이 클수록 원점에서 멀다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1f_u1_2_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(2, 7);
      const bad = `절댓값이 $${k}$인 수는 $${k}$이다.`;
      const oks = [
        `$|+${k}|=${k}$`,
        '$|-2.8|=2.8$',
        '$\\left|-\\dfrac{3}{4}\\right|=\\dfrac{3}{4}$',
        '절댓값이 $2.6$인 음수는 $-2.6$이다.'
      ];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 중 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `절댓값이 $${k}$인 수는 $+${k}$와 $-${k}$의 $2$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1f_u1_2_3_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const nonInt = ['1.5', '-\\dfrac{7}{3}', '-\\dfrac{1}{4}', '\\dfrac{5}{3}'];
      const ints = ['1', '0', '-3', '+4'];
      const k = randInt(1, 4);
      const list = shuffle([...shuffle(nonInt).slice(0, k), ...shuffle(ints).slice(0, 5 - k)]);
      const cands = [1, 2, 3, 4, 5].filter(x => x !== k).map(x => `$${x}$개`);
      const mc = makeMcChoices(`$${k}$개`, cands, false);
      return {
        stem: `다음 수 중에서 정수가 아닌 유리수의 개수를 고르시오.\n${list.map(x => `$${x}$`).join(', ')}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `정수가 아닌 유리수는 $${k}$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1f_u1_2_3_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bad = '유리수는 양의 유리수와 음의 유리수로 이루어진다.';
      const oks = [
        '$1$, $2$, $3$, $\\dots$은 모두 유리수이다.',
        '모든 정수는 유리수이다.',
        '음수는 양수보다 항상 작다.',
        '정수는 자연수, $0$, 음의 정수로 이루어진다.'
      ];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 설명 중에서 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `유리수는 양의 유리수, $0$, 음의 유리수로 이루어진다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1f_u1_2_3_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(3, 8);
      const names = shuffle(['지연', '수정', '준영', '규하', '민지']);
      const right = `${names[3]}: 절댓값이 $${k}$인 수는 $2$개이다.`;
      const wrongs = [
        `${names[0]}: 절댓값이 가장 작은 정수는 $1$과 $-1$이다.`,
        `${names[1]}: 수의 절댓값은 항상 $0$보다 크다.`,
        `${names[2]}: 절댓값이 $2$ 이하인 정수는 $4$개이다.`,
        `${names[4]}: 절댓값이 $0$인 수는 없다.`
      ];
      const sh = shuffle([
        { n: names[3], t: `절댓값이 $${k}$인 수는 $2$개이다.`, ok: true },
        { n: names[0], t: `절댓값이 가장 작은 정수는 $1$과 $-1$이다.`, ok: false },
        { n: names[1], t: `수의 절댓값은 항상 $0$보다 크다.`, ok: false },
        { n: names[2], t: `절댓값이 $2$ 이하인 정수는 $4$개이다.`, ok: false },
        { n: names[4], t: `절댓값이 $0$인 수는 없다.`, ok: false }
      ]);
      const ansName = sh.find(x => x.ok).n;
      const mc = makeMcChoices(ansName, sh.filter(x => !x.ok).map(x => x.n), false);
      return {
        stem: `다음 학생의 설명 중 옳게 설명한 학생을 고르시오.\n${sh.map(x => `${x.n}: ${x.t}`).join('\n')}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `절댓값이 $${k}$인 수는 $+${k}$와 $-${k}$로 $2$개이므로 옳게 말한 학생은 ${ansName}이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1f_u1_2_3_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const planets = ['수성', '지구', '화성', '목성', '토성'];
      const temps = [179, 17, -randInt(60, 90), -randInt(130, 160), -randInt(190, 220)];
      const sorted = temps.slice().sort((a, b) => a - b);
      const secondLow = sorted[1];
      const ans = planets[temps.indexOf(secondLow)];
      const rows = planets.map((p, i) => [p, `${temps[i] > 0 ? '+' : ''}${temps[i]}℃`]);
      const mc = makeMcChoices(ans, planets.filter(p => p !== ans), false);
      return {
        stem: `다음 표는 태양계 행성 표면의 평균 온도를 나타낸 것이다. 평균 온도가 두 번째로 낮은 행성을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `가장 낮은 행성은 토성(${temps[4]}℃), 두 번째로 낮은 행성은 ${ans}(${secondLow}℃)이다.`,
        figure: figTable(['행성', '평균 온도'], rows)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1f_u1_2_3_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const base = pick([1100, 1150, 1200, 1250]);
      const ch = [2.5, -3.2, 1.6, -5.4, 6.0].map(x => Number((x + pick([-0.5, 0, 0.5])).toFixed(1)));
      const sum = Number(ch.reduce((a, b) => a + b, 0).toFixed(1));
      const ans = Number((base + sum).toFixed(1));
      const rows = ch.map((v, i) => [`5월 ${i + 1}일`, v >= 0 ? `+${v.toFixed(1)}` : v.toFixed(1)]);
      return {
        stem: `다음 표는 어느 해 $5$월 $1$일부터 $5$월 $5$일까지 전일 대비 원/달러 환율의 등락을 나타낸 것이다. $4$월 $30$일의 원/달러 환율이 $${base}$원일 때, $5$월 $5$일의 원/달러 환율을 구하시오.`,
        choices: [],
        answer: String(ans),
        solution: `등락의 합은 $${sum}$원이므로 $5$월 $5$일의 환율은 $${base}+(${sum})=${ans}$원이다.`,
        figure: figTable(['날짜', '환율의 등락(원)'], rows)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1g_u1_2_1_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const nonInt = ['-\\dfrac{2}{5}', '+1.5', '3.14', '-62.7', '\\dfrac{7}{3}'];
      const ints = ['4', '+4', '0', '-3', '-8'];
      const k = randInt(2, 4);
      const list = shuffle([...shuffle(nonInt).slice(0, k), ...shuffle(ints).slice(0, 7 - k)]);
      const cands = [1, 2, 3, 4, 5].filter(x => x !== k).map(x => `$${x}$개`);
      const mc = makeMcChoices(`$${k}$개`, cands, false);
      return {
        stem: `다음 수 중에서 정수가 아닌 유리수는 모두 몇 개인지 고르시오.\n${list.map(x => `$${x}$`).join(', ')}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `정수가 아닌 유리수는 $${k}$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1g_u1_2_1_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pts = [
        { val: -4, label: 'A' },
        { val: -2.5, label: 'B' },
        { val: -2 / 3, label: 'C' },
        { val: 2.5, label: 'D' },
        { val: 11 / 3, label: 'E' }
      ];
      const subdivs = { '-3': 2, '-1': 3, '2': 2, '3': 3 };
      const right = '$D: \\dfrac{5}{2}$';
      const wrongs = ['$A: -5$', '$B: -\\dfrac{5}{2}$', '$C: -1$', '$E: 4$'];
      // Make B actually -7/3 or -2.2? Wait: in original B was -5/2 wrong? Let's make B at -2.25 or -7/3 so only D is right!
      const pts2 = [
        { val: -4, label: 'A' },
        { val: -7 / 3, label: 'B' },
        { val: -2 / 3, label: 'C' },
        { val: 2.5, label: 'D' },
        { val: 11 / 3, label: 'E' }
      ];
      const subdivs2 = { '-3': 3, '-1': 3, '2': 2, '3': 3 };
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 그림에서 수직선 위의 점 $A$, $B$, $C$, $D$, $E$가 나타내는 수로 옳은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `점 $D$는 $2$와 $3$의 한가운데 있으므로 $\\dfrac{5}{2}$이다.`,
        figure: figFracLine(-4, 4, subdivs2, pts2)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1g_u1_2_1_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = [
        { tex: '+14', v: 14 },
        { tex: '-9', v: 9 },
        { tex: '+7.24', v: 7.24 },
        { tex: '-\\dfrac{5}{2}', v: 2.5 },
        { tex: '0', v: 0 }
      ];
      const ans = '+7.24';
      const mc = makeMcChoices(ans, items.filter(x => x.tex !== ans).map(x => x.tex), true);
      return {
        stem: `다음 중에서 절댓값이 큰 쪽에서 세 번째인 수를 고르시오.\n${shuffle(items).map(x => `$${x.tex}$`).join(', ')}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `절댓값이 큰 순서대로 나열하면 $|+14|>|-9|>|+7.24|>|-\\dfrac{5}{2}|>|0|$이므로 세 번째 수는 $+7.24$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1g_u1_2_1_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(3, 8), b = randInt(a + 2, 13);
      const ans = a - b;
      const cands = [-(a + b), b - a, a + b, 0].filter(x => x !== ans).map(String);
      const mc = makeMcChoices(String(ans), cands, true);
      return {
        stem: `절댓값이 $${a}$인 양수와 절댓값이 $${b}$인 음수의 합을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$+${a}+(-${b})=${ans}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1g_u1_2_1_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bad = '$-\\dfrac{2}{3}>-\\dfrac{5}{8}$';
      const oks = [
        '$2.74<3$',
        '$2>-3.5$',
        '$-8.3<0$',
        '$\\left|-\\dfrac{3}{2}\\right|>|+1|$'
      ];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 중에서 대소 관계가 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$-\\dfrac{2}{3}=-\\dfrac{16}{24} < -\\dfrac{15}{24}=-\\dfrac{5}{8}$이므로 옳지 않다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1g_u1_2_1_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bad = '$c$는 $-\\dfrac{2}{7}$보다 크고 $3.5$보다 작거나 같다. $\\Rightarrow -\\dfrac{2}{7}<c<3.5$';
      const oks = [
        '$a$는 $5$ 이상이다. $\\Rightarrow a\\ge 5$',
        '$b$는 $-4$ 이하이다. $\\Rightarrow b\\le -4$',
        '$d$는 $-2$보다 크거나 같고 $3$보다 작다. $\\Rightarrow -2\\le d<3$',
        '$e$는 $-3$ 초과이고 $5$ 미만이다. $\\Rightarrow -3<e<5$'
      ];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 중에서 부등호를 사용하여 나타낸 것으로 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `작거나 같다는 $\\le$이므로 $-\\dfrac{2}{7}<c\\le 3.5$로 나타내야 한다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1g_u1_2_1_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const right = '(음수)$-$(양수)';
      const wrongs = ['(양수)$-$(양수)', '(음수)$-$(음수)', '(양수)$-$(음수)', '(양수)$+$(양수)'];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 계산 중 결과가 항상 음수인 식을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `(음수)$-$(양수)$=$(음수)$+$(음수)이므로 결과는 항상 음수이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1g_u1_2_2_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const right = '음의 유리수는 $3$개이다.';
      const wrongs = [
        '정수는 $3$개이다.',
        '음의 정수는 없다.',
        '양의 정수는 $3$개이다.',
        '정수가 아닌 유리수는 $4$개이다.'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 수에 대한 설명으로 옳은 것을 고르시오.\n$-\\dfrac{5}{2}$, $+6$, $0.75$, $-4$, $0$, $-2.3$, $60$`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `음의 유리수는 $-\\dfrac{5}{2}$, $-4$, $-2.3$의 $3$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1g_u1_2_2_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bad = '정수는 양의 정수와 음의 정수 $2$종류로 이루어져 있다.';
      const oks = [
        '모든 정수는 유리수이다.',
        '모든 자연수는 정수이다.',
        '자연수에 음의 부호를 붙인 수는 음의 정수이다.',
        '수직선에서 왼쪽에 있는 수일수록 작다.'
      ];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 설명 중에서 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `정수는 양의 정수, $0$, 음의 정수의 $3$종류로 이루어져 있다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1g_u1_2_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(3, 8);
      const ans = 2 * k;
      const cands = [ans - 2, ans - 1, ans + 1, ans + 2].map(String);
      const mc = makeMcChoices(String(ans), cands, true);
      return {
        stem: `수직선에서 절댓값이 $${k}$를 나타내는 두 점 사이의 거리를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `두 점은 $-${k}$와 $+${k}$이므로 거리는 $${k}-(-${k})=${ans}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1g_u1_2_2_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = 2 - (-4); // 6
      const b = rat(-5, 3); // -2 + 1/3
      const c = rat(1, 10); // 3/5 + (-1/2)
      const prod = ratMul(rat(a, 1), ratMul(b, c));
      return {
        stem: `다음 빈칸에 들어갈 세 수의 곱을 구하시오.\n(가) $\\square$는 $2$보다 $-4$만큼 작은 수이다.\n(나) $\\square$는 $-2$보다 $\\dfrac{1}{3}$만큼 큰 수이다.\n(다) $\\square$는 $\\dfrac{3}{5}$보다 $-\\dfrac{1}{2}$만큼 큰 수이다.`,
        choices: [],
        answer: ratTex(prod),
        solution: `세 수는 각각 $6$, $-\\dfrac{5}{3}$, $\\dfrac{1}{10}$이므로 곱은 $6\\times(-\\dfrac{5}{3})\\times\\dfrac{1}{10}=${ratTex(prod)}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1g_u1_2_2_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const num = pick([2, 3, 4, 5]);
      const right = `$-\\dfrac{${num}}{7}<x\\le 3.5$`;
      const wrongs = [
        `$-\\dfrac{${num}}{7}<x<3.5$`,
        `$-\\dfrac{${num}}{7}\\le x<3.5$`,
        `$-\\dfrac{${num}}{7}\\le x\\le 3.5$`,
        `$x\\le -\\dfrac{${num}}{7}$ 또는 $x\\ge 3.5$`
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `「$x$는 $-\\dfrac{${num}}{7}$보다 크고 $3.5$보다 작거나 같다.」를 부등호를 사용하여 나타낸 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `크다는 $<$, 작거나 같다는 $\\le$이므로 $-\\dfrac{${num}}{7}<x\\le 3.5$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1g_u1_2_2_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const f = pick([-1, -2, 2, 3]), t = pick([3, 4, 5]), r = pick([-3, -5, 5]);
      const prod = ratMul(rat(1, f), ratMul(rat(1, t), rat(1, r)));
      const ans = ratTex(prod);
      return {
        stem: `다음 그림과 같은 정육면체의 마주 보는 면에 적힌 두 수의 곱이 $1$일 때, 보이지 않는 세 면에 적혀 있는 세 수의 곱을 구하시오.`,
        choices: [],
        answer: ans,
        solution: `보이지 않는 세 수는 각각 역수인 $${ratTex(rat(1, f))}$, $${ratTex(rat(1, t))}$, $${ratTex(rat(1, r))}$이므로 세 수의 곱은 $${ans}$이다.`,
        figure: figCube(String(f), String(t), String(r))
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1g_u1_2_3_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const stmts = shuffle([
        { t: `$0$은 유리수가 아니다.`, ok: false },
        { t: `모든 정수는 유리수이다.`, ok: true },
        { t: `유리수는 음의 유리수와 양의 유리수로 이루어져 있다.`, ok: false },
        { t: `절댓값이 가장 작은 수는 $0$이다.`, ok: true },
        { t: `수직선에서 $-\\dfrac{1}{3}$을 나타내는 점은 $-1$을 나타내는 점의 왼쪽에 있다.`, ok: false }
      ]);
      const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
      return {
        stem: `다음 설명 중 옳은 것의 개수를 구하시오.\n${stmts.map((s, i) => `${labels[i]}. ${s.t}`).join('\n')}`,
        choices: [],
        answer: '2',
        solution: `모든 정수는 유리수이고 절댓값이 가장 작은 수는 $0$이므로 옳은 것은 $2$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1g_u1_2_3_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pts = [
        { val: -5 / 3, label: 'A' },
        { val: -1, label: 'B' },
        { val: 2 / 3, label: 'C' },
        { val: 2, label: 'D' }
      ];
      const subdivs = { '-2': 3, '0': 3 };
      const right = '정수가 아닌 유리수는 $2$개이다.';
      const wrongs = [
        '$A: -\\dfrac{3}{2}$',
        '$C: \\dfrac{1}{3}$',
        '유리수는 $2$개이다.',
        '음수는 $1$개이다.'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 그림에서 수직선 위의 네 점 $A$, $B$, $C$, $D$가 나타내는 수에 대한 설명으로 옳은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$A=-\\dfrac{5}{3}$, $B=-1$, $C=\\dfrac{2}{3}$, $D=2$이므로 정수가 아닌 유리수는 $A$, $C$의 $2$개이다.`,
        figure: figFracLine(-2, 3, subdivs, pts)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1g_u1_2_3_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(4, 9);
      const ans = `$-${k}$, $${k}$`;
      const cands = [
        `$-${2 * k}$, $${2 * k}$`,
        `$-${k}$, $${2 * k}$`,
        `$-${k - 1}$, $${k - 1}$`,
        `$${k - 1}$, $${2 * k}$`
      ];
      const mc = makeMcChoices(ans, cands, false);
      return {
        stem: `절댓값이 같고 부호가 반대인 두 수를 수직선 위에 나타내면 그 거리가 $${2 * k}$이다. 이때 두 수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `원점으로부터의 거리가 각각 $${k}$이므로 두 수는 $-${k}$, $${k}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1g_u1_2_3_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const m = -randInt(4, 9);
      return {
        stem: `다음 수 중에서 절댓값이 가장 큰 수와 절댓값이 가장 작은 수의 합을 구하시오.\n$3$, $-1.5$, $0$, $${m}$, $+2.1$`,
        choices: [],
        answer: String(m),
        solution: `절댓값이 가장 큰 수는 $${m}$, 가장 작은 수는 $0$이므로 합은 $${m}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1g_u1_2_3_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ans = '$0.7 \\,\\square\\, \\dfrac{3}{4}$';
      const wrongs = [
        '$-4 \\,\\square\\, -5$',
        '$\\dfrac{1}{2} \\,\\square\\, -\\dfrac{2}{5}$',
        '$\\left|-\\dfrac{3}{2}\\right| \\,\\square\\, \\dfrac{4}{3}$',
        '$\\left|-\\dfrac{5}{2}\\right| \\,\\square\\, |-2.4|$'
      ];
      const mc = makeMcChoices(ans, wrongs, false);
      return {
        stem: `다음 $\\square$ 안에 들어갈 부등호가 나머지 넷과 다른 하나를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$0.7 < 0.75=\\dfrac{3}{4}$이고 나머지 넷은 모두 $>$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1g_u1_2_3_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([6, 8, 10]);
      const w = randInt(n / 2 + 1, n - 1);
      const l = n - w;
      const posA = 3 * w - l;
      const posB = 3 * l - w;
      const diff = Math.abs(posA - posB);
      return {
        stem: `태희와 동건이가 계단에서 가위바위보를 하여 이기면 $3$칸을 올라가고 지면 $1$칸을 내려가기로 하였다. 같은 위치에서 시작하여 가위바위보를 $${n}$번 한 결과 태희가 $${w}$번 이기고 $${l}$번 졌을 때, 두 사람이 몇 칸 떨어져 있는지 구하시오. (단, 비긴 경우는 없다.)`,
        choices: [],
        answer: String(diff),
        solution: `태희는 $${posA}$칸, 동건이는 $${posB}$칸 위치에 있으므로 거리는 $${diff}$칸이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_1_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const nonInt = ['\\dfrac{2}{5}', '-2.7', '1.4', '-\\dfrac{7}{3}'];
      const ints = ['-4', '0', '+8', '-3', '5'];
      const k = randInt(1, 4);
      const list = shuffle([...shuffle(nonInt).slice(0, k), ...shuffle(ints).slice(0, 6 - k)]);
      const cands = [1, 2, 3, 4, 5].filter(x => x !== k).map(x => `$${x}$개`);
      const mc = makeMcChoices(`$${k}$개`, cands, false);
      return {
        stem: `다음 수 중에서 정수가 아닌 유리수의 개수를 고르시오.\n${list.map(x => `$${x}$`).join(', ')}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `정수가 아닌 유리수는 $${k}$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_1_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pts = [
        { val: -8 / 3, label: 'A' },
        { val: -1, label: 'B' },
        { val: -1 / 3, label: 'C' },
        { val: 4 / 3, label: 'D' },
        { val: 8 / 3, label: 'E' }
      ];
      const bad = '$C: -\\dfrac{2}{3}$';
      const oks = ['$A: -\\dfrac{8}{3}$', '$B: -1$', '$D: \\dfrac{4}{3}$', '$E: +\\dfrac{8}{3}$'];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 그림에서 수직선 위의 점 $A$, $B$, $C$, $D$, $E$에 대응하는 수를 잘못 나타낸 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `점 $C$는 $0$과 $-1$ 사이를 $3$등분하여 $0$에서 왼쪽으로 첫 번째 점이므로 $-\\dfrac{1}{3}$이다.`,
        figure: figFracLine(-3, 3, 3, pts)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_1_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(2, 5);
      const b = a + 1.5;
      const ans = a - b;
      return {
        stem: `절댓값이 $${a}$인 양수 $a$, 절댓값이 $${b}$인 음수 $b$라 할 때, $a+b$의 값을 구하시오.`,
        choices: [],
        answer: String(ans),
        solution: `$a=${a}$, $b=-${b}$이므로 $a+b=${a}+(-${b})=${ans}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_1_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const right = '$-\\dfrac{5}{3}>-2$';
      const wrongs = [
        '$13.5<13$',
        '$-(-1)^{3}<-\\dfrac{1}{2}$',
        '$-0.4>0$',
        '$\\left|-\\dfrac{7}{3}\\right|<2$'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 중에서 대소 관계가 옳은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$-\\dfrac{5}{3} > -\\dfrac{6}{3}=-2$이므로 옳다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_1_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(4, 8), b = randInt(a + 2, 12);
      const right = `$e$는 $${a}$보다 작지 않고 $${b}$보다 크지 않다. $\\Rightarrow ${a}\\le e\\le ${b}$`;
      const wrongs = [
        '$a$는 $-5$보다 작거나 같다. $\\Rightarrow a<-5$',
        '$b$는 $4$보다 크거나 같다. $\\Rightarrow b>4$',
        '$c$는 $-2$ 이상 $1$ 이하이다. $\\Rightarrow -2\\le c<1$',
        '$d$는 $0$보다 크고 $6$보다 크지 않다. $\\Rightarrow 0<d<6$'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 중에서 부등호를 사용하여 바르게 나타낸 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `작지 않다는 $\\ge$, 크지 않다는 $\\le$이므로 $${a}\\le e\\le ${b}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_2_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const t1 = randInt(2, 5), t2 = randInt(1, 3);
      return {
        stem: `기상청에 따르면 올해 $1$월 평균 기온은 평년 기온인 영하 $${t1}^\\circ\\mathrm{C}$보다 높아 영상 $1.2^\\circ\\mathrm{C}$를 기록하였고, $2$월 평균 기온은 평년 기온인 영상 $${t2}^\\circ\\mathrm{C}$와 비슷하였습니다. 다음 달인 $3$월 평균 기온은 평년 기온인 영상 $6.2^\\circ\\mathrm{C}$보다 다소 높을 것으로 예상됩니다. 제시된 네 기온을 양의 부호와 음의 부호를 사용하여 수로 나타낼 때, 정수가 아닌 유리수의 개수를 구하시오.`,
        choices: [],
        answer: '2',
        solution: `$-${t1}$, $+1.2$, $+${t2}$, $+6.2$ 중 정수가 아닌 유리수는 $+1.2$, $+6.2$의 $2$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_2_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pts = [
        { val: -2, label: 'A' },
        { val: -4 / 3, label: 'B' },
        { val: -0.5, label: 'C' },
        { val: 2 / 3, label: 'D' },
        { val: 2, label: 'E' }
      ];
      const subdivs = { '-2': 3, '-1': 2, '0': 3 };
      const bad = '점 $B$에 대응하는 수는 $-\\dfrac{2}{3}$이다.';
      const oks = [
        '자연수는 $1$개이다.',
        '음수는 $3$개이다.',
        '점에 대응하는 수는 모두 유리수이다.',
        '정수는 $2$개이다.'
      ];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 그림에서 수직선 위의 점 $A$, $B$, $C$, $D$, $E$에 대응하는 수에 대한 설명으로 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `점 $B$는 $-1$과 $-2$ 사이를 $3$등분하여 $-1$에서 왼쪽으로 첫 번째 점이므로 $-\\dfrac{4}{3}$이다.`,
        figure: figFracLine(-2, 3, subdivs, pts)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bad = '$0$은 정수이지만 유리수는 아니다.';
      const oks = [
        '$3$은 유리수이다.',
        '정수는 양의 정수, $0$, 음의 정수로 나누어진다.',
        '모든 정수는 유리수이다.',
        '$0$과 $1$ 사이에는 정수가 없다.'
      ];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 설명 중에서 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$0$은 정수이면서 유리수이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_2_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(3, 9), b = randInt(2, 6);
      const bad = `$-${a}>${b}$`;
      const oks = [
        '$+1.2>+0.7$',
        '$-3<0$',
        '$-11<-6$',
        '$-\\dfrac{9}{2}>-5.2$'
      ];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 중에서 대소 관계가 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `음수는 항상 양수보다 작으므로 $-${a}<${b}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_2_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const lo = pick(['-\\dfrac{7}{3}', '-\\dfrac{8}{3}', '-\\dfrac{5}{3}']);
      const hi = pick(['\\dfrac{13}{7}', '\\dfrac{15}{7}', '\\dfrac{17}{7}']);
      const loV = lo === '-\\dfrac{7}{3}' ? -2 : (lo === '-\\dfrac{8}{3}' ? -2 : -1);
      const hiV = hi === '\\dfrac{13}{7}' ? 1 : 2;
      const cnt = hiV - loV + 1;
      const cands = [1, 2, 3, 4, 5, 6].filter(x => x !== cnt).map(x => `$${x}$개`);
      const mc = makeMcChoices(`$${cnt}$개`, cands, false);
      return {
        stem: `「$x$는 $${lo}$보다 크고 $${hi}$보다 크지 않다.」를 부등호를 사용하여 나타낼 때, $x$의 값이 될 수 있는 정수의 개수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `정수 $x$는 $${loV}$부터 $${hiV}$까지 모두 $${cnt}$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_2_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(3, 6);
      const ans = k + 2;
      const cands = [ans - 2, ans - 1, ans + 1, ans + 2].map(String);
      const mc = makeMcChoices(String(ans), cands, true);
      return {
        stem: `다음 그림에서 주사위의 마주 보는 면에 적힌 수의 곱은 $1$이다. 이때 보이지 않는 면에 적힌 세 수의 합을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `보이지 않는 세 수는 각각 역수인 $1$, $${k}$, $1$이므로 합은 $1+${k}+1=${ans}$이다.`,
        figure: figCube('1', `1/${k}`, '1')
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_3_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bad = '정수가 아닌 유리수는 분수와 소수로 나눌 수 있다.';
      const oks = [
        '모든 자연수는 정수이다.',
        '$-1$은 유리수이다.',
        '$0$은 양의 정수도 아니고 음의 정수도 아니다.',
        '유리수는 양수, $0$, 음수로 나눌 수 있다.'
      ];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 설명 중 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `유한소수나 순환소수는 분수로 나타낼 수 있으므로 분수와 소수로 명확히 나뉘지 않는다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_3_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const small = -randInt(5, 9);
      const right = `가장 작은 수는 $${small}$이다.`;
      const wrongs = [
        '유리수는 모두 $3$개이다.',
        '절댓값이 가장 큰 수는 $+3$이다.',
        '양의 정수는 $2$개이다.',
        '$-1$보다 큰 수는 $3$개이다.'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 수들에 대한 설명으로 옳은 것을 고르시오.\n$${small}$, $-1.2$, $0$, $+\\dfrac{5}{3}$, $+3$, $-\\dfrac{4}{5}$`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `주어진 수 중 가장 작은 수는 $${small}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_3_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pivot = pick([-2, -1, 0, 1]);
      const len = randInt(3, 5);
      const ans = pivot - len;
      return {
        stem: `다음 그림과 같이 수직선 위에 길이가 $${len}$인 막대를 고정했다. 막대가 왼쪽으로 쓰러졌을 때, 막대의 왼쪽 끝에 닿는 점에 대응하는 수를 구하시오. (단, 막대의 두께는 고려하지 않는다.)`,
        choices: [],
        answer: String(ans),
        solution: `$${pivot}$에서 왼쪽으로 $${len}$만큼 떨어진 점이므로 $${pivot}-${len}=${ans}$이다.`,
        figure: figStickFall(-7, 3, pivot, len)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_3_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(2, 9);
      return {
        stem: `서로 다른 두 수 $a$, $b$의 절댓값이 모두 $${k}$일 때, $a+b$의 값을 구하시오.`,
        choices: [],
        answer: '0',
        solution: `서로 다른 두 수의 절댓값이 같으므로 $b=-a$, 따라서 $a+b=0$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_3_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const m = pick([5, 6, 7, 8]);
      const d = pick(['-0.6', '-0.7', '-0.8']);
      const secondSmall = -1.5;
      const secondAbs = Number(d);
      const ans = Number((secondSmall + secondAbs).toFixed(1));
      return {
        stem: `다음 수를 작은 수부터 차례대로 나열할 때의 두 번째 수와 절댓값이 작은 수부터 차례대로 나열할 때의 두 번째 수의 합을 구하시오.\n$${m}$, $${d}$, $0$, $-${m}$, $\\dfrac{7}{4}$, $-\\dfrac{3}{2}$`,
        choices: [],
        answer: String(ans),
        solution: `작은 수부터 두 번째 수는 $-\\dfrac{3}{2}=-1.5$, 절댓값이 작은 수부터 두 번째 수는 $${d}$이므로 합은 $${ans}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_3_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(3, 8);
      return {
        stem: `다음 조건을 모두 만족하는 정수를 구하시오.\n(가) 절댓값이 $${k}$보다 크지 않다.\n(나) 음수이다.\n(다) $-${k - 1}$보다 작다.`,
        choices: [],
        answer: String(-k),
        solution: `$-${k}\\le x < 0$이고 $x < -${k - 1}$인 정수는 $-${k}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_3_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const loMin = -randInt(2, 4);
      const hiMax = randInt(3, 6);
      const ans = loMin + hiMax;
      return {
        stem: `$x$가 $-\\dfrac{${Math.abs(loMin) * 3 + 1}}{3}$보다 크고 $\\dfrac{${hiMax * 2 + 1}}{2}$보다 크지 않을 때, $x$의 값이 될 수 있는 정수 중에서 가장 큰 수와 가장 작은 수의 합을 구하시오.`,
        choices: [],
        answer: String(ans),
        solution: `가장 작은 정수는 $${loMin}$, 가장 큰 정수는 $${hiMax}$이므로 합은 $${loMin}+${hiMax}=${ans}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_3_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const c1 = pick([2, 4, 5]), c2 = pick([-1, -2]), c3 = pick([1, 2]);
      const target = randInt(-2, 3);
      const l1 = pick([-4, -3, -5]), l2 = target - c1 - l1 - c2;
      const b1 = pick([-2, -1, 1]), b2 = target - c2 - b1 - c3;
      const r1 = pick([1, 2, -1]), r2 = target - c1 - r1 - c3;
      const diff = l2 - b2;
      if (diff === 0) return null;
      const fracDiff = ratTex(rat(diff, 3));
      const cands = [
        ratTex(rat(diff - 3, 3)),
        ratTex(rat(diff + 3, 3)),
        ratTex(rat(-diff, 3)),
        ratTex(rat(diff + 1, 3)),
        ratTex(rat(diff - 1, 3)),
        ratTex(rat(diff + 2, 3))
      ];
      const mc = makeMcChoices(fracDiff, cands, true);
      if (!mc) return null;
      const pts = [
        { x: 140, y: 28, lbl: `${c1}/3` },
        { x: 105, y: 80, lbl: `${l1}/3` },
        { x: 70, y: 132, lbl: 'A' },
        { x: 35, y: 184, lbl: `${c2}/3` },
        { x: 105, y: 184, lbl: `${b1}/3` },
        { x: 175, y: 184, lbl: 'B' },
        { x: 245, y: 184, lbl: `${c3}/3` },
        { x: 210, y: 132, lbl: `${r2}/3` },
        { x: 175, y: 80, lbl: `${r1}/3` }
      ];
      const edges = [[0, 3], [3, 6], [0, 6]];
      return {
        stem: `다음 그림에서 삼각형의 각 변에 놓인 네 수의 합이 같을 때, $A-B$의 값을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `오른쪽 변의 합이 $\\dfrac{${target}}{3}$이므로 $A=\\dfrac{${l2}}{3}$, $B=\\dfrac{${b2}}{3}$, 따라서 $A-B=${fracDiff}$이다.`,
        figure: figTriNodes(pts, edges)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_3_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -randInt(4, 6);
      const b = randInt(2, 5);
      const sum = a + b;
      const fmt = n => n >= 0 ? `(+${n})` : `(${n})`;
      const fmtR = n => n > 0 ? `+${n}` : String(n);
      const ans = `$${fmt(a)}+${fmt(b)}=${fmtR(sum)}$`;
      const cands = [
        `$${fmt(b)}+${fmt(a)}=${fmtR(sum)}$`,
        `$${fmt(a)}+${fmt(-b)}=${fmtR(a - b)}$`,
        `$${fmt(-a)}+${fmt(b)}=${fmtR(-a + b)}$`,
        `$${fmt(sum)}+${fmt(b)}=${fmtR(sum + b)}$`
      ];
      const mc = makeMcChoices(ans, cands, false);
      if (!mc) return null;
      return {
        stem: `다음 그림은 수직선을 이용하여 정수의 덧셈을 나타낸 것이다. 덧셈식으로 옳은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$0$에서 $${a}$만큼 이동한 후 $${b}$만큼 오른쪽으로 이동하여 $${sum}$에 도달하므로 $${fmt(a)}+${fmt(b)}=${fmtR(sum)}$이다.`,
        figure: figAddLine(-7, 5, a, b)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_3_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([5, 7, 9]);
      const ans = String(k);
      const cands = ['\\dfrac{4}{3}', '3', '4', '10'];
      const mc = makeMcChoices(ans, cands, true);
      return {
        stem: `네 개의 수 $\\dfrac{3}{4}$, $-\\dfrac{${k}}{4}$, $\\dfrac{2}{3}$, $-\\dfrac{1}{4}$ 중에서 뽑은 서로 다른 두 수를 $a$, $b$라 할 때, $a\\div b$의 값이 될 수 있는 가장 큰 값을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `부호가 같고 절댓값이 가장 큰 수를 가장 작은 수로 나누어야 최대이므로 $(-\\dfrac{${k}}{4})\\div(-\\dfrac{1}{4})=${k}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_3_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = randInt(21, 29), fee = pick([2000, 3000, 4000]);
      const ans = n * fee;
      const cands = [ans - 6000, ans - 3000, ans + 3000, ans + 6000].map(x => `$${x}$원`);
      const mc = makeMcChoices(`$${ans}$원`, cands, false);
      return {
        stem: `전체 학생 수가 $${n}$명인 반에서 단체로 박물관 관람을 하기 위해 입장료를 $${fee}$원씩 걷기로 하였다. 걷을 돈의 총액을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$${n}\\times ${fee}=${ans}$원이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_3_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(2, 6);
      return {
        stem: `기호 $[x]$를 $x$보다 크지 않은 최대의 정수라고 할 때, $${k}<\\left[\\dfrac{x}{2}\\right]<${k + 2}$를 만족하는 정수 $x$의 개수를 구하시오.`,
        choices: [],
        answer: '2',
        solution: `$\\left[\\dfrac{x}{2}\\right]=${k + 1}$이므로 $${k + 1}\\le \\dfrac{x}{2}<${k + 2}$, 즉 $${2 * (k + 1)}\\le x<${2 * (k + 2)}$인 정수는 $2$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1h_u1_2_3_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -0.5, b = pick([2.5, 4.5]);
      const dist = b - a;
      const ans = Number((a + dist * 3 / 5).toFixed(1));
      return {
        stem: `수직선에서 $-\\dfrac{1}{2}$에 대응하는 점을 $A$, $\\dfrac{${b * 2}}{2}$에 대응하는 점을 $B$라고 할 때, 두 점 $A$, $B$ 사이의 거리를 $3:2$로 나눈 점 $C$에 대응하는 수를 소수로 구하시오.`,
        choices: [],
        answer: String(ans),
        solution: `두 점 사이의 거리는 $${dist}$이고, $A$에서 오른쪽으로 $${dist}\\times\\dfrac{3}{5}$만큼 이동하면 $${ans}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1i_u2_1_2_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pts = [
        { val: -3, label: 'A' },
        { val: -2.5, label: 'B' },
        { val: -2 / 3, label: 'C' },
        { val: 2, label: 'D' },
        { val: 3.5, label: 'E' }
      ];
      const subdivs = { '-3': 2, '-1': 3, '3': 2 };
      const right = '장호: 점 $B$에 대응하는 수는 $-\\dfrac{5}{2}$야.';
      const wrongs = [
        '민수: 자연수는 $3$개야.',
        '유민: 음수는 $1$개야.',
        '수빈: 점 $E$에 대응하는 수는 $+\\dfrac{5}{2}$야.',
        '지호: 점 $C$에 대응하는 수는 $+1$이야.'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 그림에서 수직선 위의 점 $A$, $B$, $C$, $D$, $E$에 대응하는 수에 대하여 바르게 말한 학생을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `점 $B$는 $-2$와 $-3$의 한가운데이므로 $-\\dfrac{5}{2}$이다.`,
        figure: figFracLine(-4, 4, subdivs, pts)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1i_u2_1_2_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(5, 9);
      const right = `$+${k}$의 절댓값`;
      const wrongs = [
        '$-3$의 절댓값',
        '$0$',
        '$\\left|+\\dfrac{8}{3}\\right|$',
        '$|-4.2|$'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 수 중에서 가장 큰 수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$|+${k}|=${k}$이므로 가장 큰 수이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1i_u2_1_2_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bad = '$-2.5<-\\dfrac{8}{3}$';
      const oks = [
        '$-\\dfrac{2}{5}>-\\dfrac{3}{5}$',
        '$0>-\\dfrac{2}{5}$',
        '$5>-4.3$',
        '$|-5.6|>|+5|$'
      ];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 대소 관계 중 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$-\\dfrac{8}{3}=-2.66\\dots < -2.5$이므로 $-2.5 > -\\dfrac{8}{3}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1i_u2_1_2_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(3, 6), p = randInt(8, 12), q = randInt(7, 11);
      const a = -x + p, b = -q;
      const ans = a + b;
      const cands = [ans - 2, ans - 1, ans + 1, ans + 2].map(String);
      const mc = makeMcChoices(String(ans), cands, true);
      return {
        stem: `$-${x}$보다 $+${p}$만큼 큰 수와 절댓값이 $${q}$인 음수의 합을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$(-${x}+${p})+(-${q})=${a}+(-${q})=${ans}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1i_u2_1_2_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(3, 7);
      const ans = k + 1;
      return {
        stem: `다음 수 중에서 절댓값이 가장 작은 수에서 절댓값이 가장 큰 수를 뺀 값을 구하시오.\n$-\\dfrac{3}{5}$, $+3$, $\\dfrac{1}{2}$, $\\dfrac{5}{8}$, $-${k}.5$`,
        choices: [],
        answer: String(ans),
        solution: `절댓값이 가장 작은 수는 $\\dfrac{1}{2}=0.5$, 가장 큰 수는 $-${k}.5$이므로 $0.5-(-${k}.5)=${ans}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1i_u2_1_2_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const cities = ['서울', '부산', '제주', '인천', '광주'];
      const his = [16.5, 19.7, 25.1, 15.5, randInt(21, 24) + 0.5];
      const los = [-7.4, -3.5, 1.5, -4.2, -randInt(4, 7) - 0.5];
      const diffs = cities.map((_, i) => his[i] - los[i]);
      const maxD = Math.max(...diffs);
      const ans = cities[diffs.indexOf(maxD)];
      const rows = cities.map((c, i) => [c, his[i].toFixed(1), los[i].toFixed(1)]);
      const mc = makeMcChoices(ans, cities.filter(c => c !== ans), false);
      return {
        stem: `다음 표는 $3$월 어느 날 $5$개 도시의 기온을 나타낸 것이다. 하루 중 최고 기온에서 최저 기온을 뺀 값이 가장 큰 도시를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${ans}의 기온 차가 $${maxD.toFixed(1)}^\\circ\\mathrm{C}$로 가장 크다.`,
        figure: figTable(['지역', '최고 기온(℃)', '최저 기온(℃)'], rows)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1i_u2_1_3_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const nonInt = ['-4.7', '\\dfrac{2}{7}', '\\dfrac{8}{3}', '-1.5'];
      const ints = ['-3', '0', '+5', '-6'];
      const k = randInt(1, 4);
      const list = shuffle([...shuffle(nonInt).slice(0, k), ...shuffle(ints).slice(0, 6 - k)]);
      const cands = [1, 2, 3, 4, 5].filter(x => x !== k).map(x => `$${x}$개`);
      const mc = makeMcChoices(`$${k}$개`, cands, false);
      return {
        stem: `다음 수 중 정수가 아닌 유리수는 모두 몇 개인지 고르시오.\n${list.map(x => `$${x}$`).join(', ')}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `정수가 아닌 유리수는 $${k}$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1i_u2_1_3_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const right = '절댓값이 가장 작은 수는 $0$이다.';
      const wrongs = [
        '음수끼리는 절댓값이 작은 수가 작다.',
        '절댓값이 $4$인 수는 $+4$뿐이다.',
        '절댓값이 $2$ 이하인 정수는 $6$개이다.',
        '$-7$의 절댓값은 $-7$이다.'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 중 옳은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `절댓값은 $0$ 이상의 수이므로 가장 작은 수는 $0$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1i_u2_1_3_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bad = '$-\\dfrac{3}{5}>-\\dfrac{2}{5}$';
      const oks = [
        '$0<\\dfrac{1}{4}$',
        '$5>-4.5$',
        '$|-7|>|+6|$',
        '$-3.2>-\\dfrac{10}{3}$'
      ];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 대소 관계 중 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `음수끼리는 절댓값이 큰 수가 작으므로 $-\\dfrac{3}{5}<-\\dfrac{2}{5}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1i_u2_1_3_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(4, 9);
      const ans = -(a - 1);
      return {
        stem: `다음 두 조건을 모두 만족하는 정수를 구하시오.\n(가) $${a}$과의 합이 $0$보다 큰 정수\n(나) $${a - 2}$과의 합이 $0$보다 작은 정수`,
        choices: [],
        answer: String(ans),
        solution: `$x+${a}>0$이고 $x+${a - 2}<0$이므로 $-${a}<x<-${a - 2}$, 따라서 정수 $x=-${a - 1}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_1_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(-5, -2), b = randInt(0, 2), c = randInt(3, 6);
      const ans = a + b + c;
      const pts = [{ val: a, label: 'A' }, { val: b, label: 'B' }, { val: c, label: 'C' }];
      return {
        stem: `다음 그림에서 세 점 $A$, $B$, $C$에 대응하는 정수의 합을 구하시오.`,
        choices: [],
        answer: String(ans),
        solution: `$A(${a})$, $B(${b})$, $C(${c})$이므로 합은 $(${a})+(${b})+(${c})=${ans}$이다.`,
        figure: figFracLine(-6, 7, 1, pts)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_1_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const nonNeg = ['+2.4', '0', '+5', '\\dfrac{3}{4}'];
      const negs = ['-1.9', '-\\dfrac{4}{5}', '-4', '-2.3'];
      const k = randInt(1, 3);
      const list = shuffle([...shuffle(nonNeg).slice(0, k), ...shuffle(negs).slice(0, 5 - k)]);
      return {
        stem: `다음 수 중에서 음의 유리수가 아닌 수의 개수를 구하시오.\n${list.map(x => `$${x}$`).join(', ')}`,
        choices: [],
        answer: String(k),
        solution: `음의 유리수가 아닌 수는 $0$ 또는 양의 유리수이므로 $${k}$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_1_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const right = '$-\\dfrac{5}{7}$, $+3.2$, $-\\dfrac{4}{3}$';
      const wrongs = [
        '$-3$, $0$, $6$',
        '$-5$, $3$, $4$',
        '$\\dfrac{7}{3}$, $\\dfrac{1}{3}$, $2$',
        '$-\\dfrac{1}{2}$, $4$, $+2.2$'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 중에서 세 수가 모두 정수가 아닌 유리수인 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$-\\dfrac{5}{7}$, $+3.2$, $-\\dfrac{4}{3}$은 모두 정수가 아닌 유리수이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_1_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pts = [
        { val: -7 / 3, label: 'A' },
        { val: -0.5, label: 'B' },
        { val: 5 / 3, label: 'C' }
      ];
      const subdivs = { '-3': 3, '-1': 2, '1': 3 };
      const right = '$C: \\dfrac{5}{3}$';
      const wrongs = [
        '$A: -\\dfrac{7}{4}$',
        '$B: -\\dfrac{1}{3}$',
        '유리수는 $2$개이다.',
        '정수가 아닌 유리수는 $1$개이다.'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 그림에서 수직선 위의 세 점 $A$, $B$, $C$가 나타내는 수에 대한 설명으로 옳은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `점 $C$는 $1$과 $2$ 사이를 $3$등분한 두 번째 점이므로 $\\dfrac{5}{3}$이다.`,
        figure: figFracLine(-3, 3, subdivs, pts)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_1_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const big = pick(['-8', '-9', '+10', '-11']);
      const wrongs = ['+7', '-6', '-\\dfrac{3}{7}', '+0.42'];
      const mc = makeMcChoices(big, wrongs, true);
      return {
        stem: `다음 수 중에서 절댓값이 가장 큰 수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `각 수의 절댓값 중 $|${big}|$이 가장 크다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_1_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const right = '$\\dfrac{3}{5}>0.4$';
      const wrongs = [
        '$-9>+5$',
        '$+\\dfrac{2}{3}>+\\dfrac{3}{4}$',
        '$-1.8<-\\dfrac{5}{2}$',
        '$0<-6.3$'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 중에서 대소 관계가 옳은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$\\dfrac{3}{5}=0.6 > 0.4$이므로 옳다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_1_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bad = '$x$는 $-3$보다 크고 $4$보다 작거나 같다. $\\Rightarrow -3\\le x\\le 4$';
      const oks = [
        '$x$는 $5$보다 크거나 같다. $\\Rightarrow x\\ge 5$',
        '$x$는 $-\\dfrac{1}{4}$보다 작거나 같다. $\\Rightarrow x\\le -\\dfrac{1}{4}$',
        '$x$는 $-3$ 이상이고 $4$ 미만이다. $\\Rightarrow -3\\le x<4$',
        '$x$는 $-4$ 초과이고 $4$ 이하이다. $\\Rightarrow -4<x\\le 4$'
      ];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 중에서 부등호를 사용하여 나타낸 것으로 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `크다는 등호를 포함하지 않으므로 $-3<x\\le 4$로 나타내야 한다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_1_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = randInt(3, 6), p = randInt(7, 11), q = randInt(6, 10);
      const a = -x + p, b = -q;
      const ans = a + b;
      const cands = [ans - 2, ans - 1, ans + 1, ans + 2].map(String);
      const mc = makeMcChoices(String(ans), cands, true);
      return {
        stem: `$-${x}$보다 $+${p}$만큼 큰 수를 $a$, 절댓값이 $${q}$인 음수를 $b$라고 한다. $a+b$의 값을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$a=${a}$, $b=-${q}$이므로 $a+b=${ans}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_1_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(2, 5);
      const ans = -k;
      return {
        stem: `다음 그림과 같은 정육면체 모양의 주사위에서 마주 보는 면에 있는 두 수의 곱은 $1$이다. 보이지 않는 세 면에 있는 수의 곱을 구하시오.`,
        choices: [],
        answer: String(ans),
        solution: `세 면의 역수는 $\\dfrac{1}{2}$, $-2$, $${k}$이므로 곱은 $\\dfrac{1}{2}\\times(-2)\\times ${k}=${ans}$이다.`,
        figure: figCube('2', '-1/2', `1/${k}`)
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_2_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = 3, b = 4, c = 4;
      const ans = a + b + c;
      const cands = [9, 10, 12, 13].map(String);
      const mc = makeMcChoices(String(ans), cands, true);
      return {
        stem: `양의 유리수의 개수를 $a$개, 음의 유리수의 개수를 $b$개, 정수가 아닌 유리수의 개수를 $c$개라고 하자.\n$-1.5$, $-\\dfrac{4}{3}$, $+2.7$, $-3$, $-\\dfrac{2}{5}$, $5$, $2$에 대하여 $a+b+c$의 값을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$a=3$, $b=4$, $c=4$이므로 $a+b+c=${ans}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_2_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const right = '정수가 아닌 유리수는 $3$개이다.';
      const wrongs = [
        '정수는 $4$개이다.',
        '음수는 $4$개이다.',
        '$-5$는 $-3.9$보다 수직선에서 오른쪽에 있다.',
        '절댓값이 가장 큰 수는 $4$이다.'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 수에 대한 설명으로 옳은 것을 고르시오.\n$-5$, $\\dfrac{7}{4}$, $0$, $-3.9$, $4$, $-\\dfrac{9}{2}$`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `정수가 아닌 유리수는 $\\dfrac{7}{4}$, $-3.9$, $-\\dfrac{9}{2}$의 $3$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_2_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const right = '$-\\dfrac{3}{4}$, $+\\dfrac{1}{2}$';
      const wrongs = [
        '$+\\dfrac{3}{4}$, $-\\dfrac{1}{2}$',
        '$-\\dfrac{3}{4}$, $-\\dfrac{1}{2}$',
        '$+\\dfrac{3}{4}$, $+\\dfrac{1}{2}$',
        '$-\\dfrac{3}{4}$, $+\\dfrac{3}{4}$'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `절댓값이 각각 $\\dfrac{3}{4}$, $\\dfrac{1}{2}$인 두 수의 곱은 음수이고, 두 수의 합도 음수일 때, 두 수를 바르게 나타낸 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `곱이 음수이므로 부호가 다르고, 합이 음수이므로 절댓값이 큰 쪽이 음수인 $-\\dfrac{3}{4}$, $+\\dfrac{1}{2}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(4, 7);
      const num = k * 3 + 2;
      const ans = 2 * k + 1;
      const cands = [ans - 2, ans - 1, ans + 1, ans + 2].map(x => `$${x}$개`);
      const mc = makeMcChoices(`$${ans}$개`, cands, false);
      return {
        stem: `절댓값이 $\\dfrac{${num}}{3}$인 두 수 사이에 있는 정수의 개수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$-${k}$부터 $+${k}$까지 모두 $2\\times ${k}+1=${ans}$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_2_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const right = '수직선에서 원점에서 가장 가까운 수는 $-\\dfrac{1}{6}$이다.';
      const wrongs = [
        '가장 큰 수는 $+3.2$이다.',
        '가장 작은 수는 $-\\dfrac{1}{6}$이다.',
        '$0$보다 큰 수는 $2$개이다.',
        '절댓값이 가장 큰 수는 $4$이다.'
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `다음 수에 대한 설명으로 옳은 것을 고르시오.\n$-6.5$, $-\\dfrac{1}{6}$, $+3.2$, $4$, $\\dfrac{2}{5}$`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `원점에서 가장 가까운 수는 절댓값이 가장 작은 $-\\dfrac{1}{6}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_2_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -1.5, b = -0.5, c = 3;
      const sum = a + b + c;
      const cands = [sum - 2, sum - 1, sum + 1, sum + 2].map(String);
      const mc = makeMcChoices(String(sum), cands, true);
      return {
        stem: `다음 그림에서 세 점 $A$, $B$, $C$에 대응하는 수의 합을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$A(-\\dfrac{3}{2})$, $B(-\\dfrac{1}{2})$, $C(3)$이므로 합은 $-\\dfrac{3}{2}+(-\\dfrac{1}{2})+3=${sum}$이다.`,
        figure: figFracLine(-3, 4, 2, [{ val: a, label: 'A' }, { val: b, label: 'B' }, { val: c, label: 'C' }])
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_2_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -3, b = 4;
      const ans = a + b;
      const cands = [-2, -1, 0, 2];
      const mc = makeMcChoices(String(ans), cands.map(String), true);
      return {
        stem: `수직선에서 $-\\dfrac{8}{3}$에 가장 가까운 정수를 $a$, $3.6$에 가장 가까운 정수를 $b$라고 할 때, $a+b$의 값을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$a=-3$, $b=4$이므로 $a+b=-3+4=${ans}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_2_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(2, 4), b = randInt(1, 3);
      const ans = a + b + 1;
      const cands = [ans - 2, ans - 1, ans + 1, ans + 2].map(x => `$${x}$개`);
      const mc = makeMcChoices(`$${ans}$개`, cands, false);
      return {
        stem: `$-${a}.2 < x < \\dfrac{${2 * b + 1}}{2}$를 만족하는 정수 $x$의 개수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$-${a}$부터 $+${b}$까지 모두 $${ans}$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_2_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const lo = -randInt(3, 8), diff = randInt(14, 20);
      const hi = lo + diff;
      const cands = [lo, 0, hi - 5, hi + 5].map(x => `$${x}^\\circ\\mathrm{C}$`);
      const mc = makeMcChoices(`$${hi}^\\circ\\mathrm{C}$`, cands, false);
      return {
        stem: `어느 날 춘천의 기온을 쟀더니 최저 기온이 $${lo}^\\circ\\mathrm{C}$이고, 일교차가 $${diff}^\\circ\\mathrm{C}$이었다. 이날의 최고 기온을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `최고 기온은 $${lo}+${diff}=${hi}^\\circ\\mathrm{C}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_2_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const S = 1; // sum on each side in quarters -> S/4
      const c1 = 1, c2 = -1, c3 = 2; // top=1/4, bl=-1/4, br=2/4
      const rMid = S - c1 - c3; // -2/4
      const lMid = S - c1 - c2; // 1/4 = ㉠
      const bMid = S - c2 - c3; // 0/4 = ㉡ -> let's make c3= -2 -> S=1: rMid = 2, lMid=1, bMid=4 -> ㉡-㉠=3/4
      const top = 1, bl = -1, br = -2, target = 1;
      const ga = target - top - bl; // 1
      const gb = target - bl - br; // 4
      const rightM = target - top - br; // 2
      const diff = ratTex(rat(gb - ga, 4));
      const cands = [
        ratTex(rat(ga - gb, 4)),
        ratTex(rat(gb - ga + 1, 4)),
        ratTex(rat(gb - ga - 1, 4)),
        ratTex(rat(gb + ga, 4))
      ];
      const mc = makeMcChoices(diff, cands, true);
      if (!mc) return null;
      const pts = [
        { x: 140, y: 30, lbl: `${top}/4` },
        { x: 92, y: 105, lbl: '㉠' },
        { x: 45, y: 180, lbl: `${bl}/4` },
        { x: 140, y: 180, lbl: '㉡' },
        { x: 235, y: 180, lbl: `${br}/4` },
        { x: 188, y: 105, lbl: `${rightM}/4` }
      ];
      return {
        stem: `다음 그림에서 삼각형의 세 변에 놓인 세 수의 합이 모두 같을 때, $㉡-㉠$의 값을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `각 변의 합이 $\\dfrac{${target}}{4}$이므로 $㉠=\\dfrac{${ga}}{4}$, $㉡=\\dfrac{${gb}}{4}$, 따라서 $㉡-㉠=${diff}$이다.`,
        figure: figTriNodes(pts, [[0, 2], [2, 4], [0, 4]])
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_2_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const den = pick([4, 5, 6]);
      const val = rat(-den + 1, den);
      const ans = ratTex(val);
      const cands = [
        ratTex(rat(-1, den)),
        '0',
        ratTex(rat(den - 1, den)),
        ratTex(rat(den + 1, den))
      ];
      const mc = makeMcChoices(ans, cands, true);
      return {
        stem: `다음 그림에서 수직선의 점 $A$에 대응하는 수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$-1$과 $0$ 사이를 $${den}$등분하여 $-1$에서 오른쪽으로 한 칸 떨어진 점이므로 $${ans}$이다.`,
        figure: figFracLine(-1, 1, den, [{ val: ratVal(val), label: 'A' }])
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_3_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const mc = makeMcChoices('ㄱ, ㄷ', ['ㄱ', 'ㄴ', 'ㄴ, ㄹ', 'ㄱ, ㄷ, ㄹ'], false);
      return {
        stem: `다음 설명 중 옳은 것만으로 묶인 것을 고르시오.\nㄱ. 모든 자연수는 정수이다.\nㄴ. 가장 작은 정수는 $+1$이다.\nㄷ. 음의 정수 중 가장 큰 수는 $-1$이다.\nㄹ. 절댓값이 가장 작은 수는 $2$이다.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `가장 작은 정수는 없고, 절댓값이 가장 작은 수는 $0$이므로 옳은 것은 ㄱ, ㄷ이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_3_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const far = pick(['-6', '-7', '+8', '-9']);
      const wrongs = ['+3', '-\\dfrac{19}{4}', '\\dfrac{11}{2}', '-\\dfrac{17}{3}'];
      const mc = makeMcChoices(far, wrongs, true);
      return {
        stem: `다음 수를 수직선 위에 나타낼 때, 원점에서 가장 멀리 있는 수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `원점에서 가장 멀리 있는 수는 절댓값이 가장 큰 $${far}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_3_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -1, b = 2;
      const ans = a + b;
      const cands = [-2, -1, 2, 3].map(String);
      const mc = makeMcChoices(String(ans), cands, true);
      return {
        stem: `수직선 위에서 $-\\dfrac{3}{4}$에 가장 가까운 정수를 $a$, $\\dfrac{11}{5}$에 가장 가까운 정수를 $b$라고 할 때, $a+b$의 값을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$a=-1$, $b=2$이므로 $a+b=-1+2=${ans}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_3_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const mid = -randInt(1, 4);
      const absA = randInt(4, 8);
      const B = 2 * mid - absA;
      return {
        stem: `두 정수 $A$, $B$를 수직선 위에 나타내면 $A$, $B$의 한가운데에 있는 점이 나타내는 수가 $${mid}$라고 한다. $A$의 절댓값이 $${absA}$일 때, 음의 정수 $B$의 값을 구하시오.`,
        choices: [],
        answer: String(B),
        solution: `$A=${absA}$일 때 $\\dfrac{${absA}+B}{2}=${mid}$이므로 $B=${B}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_3_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = '-\\dfrac{9}{2}', b = '-\\dfrac{3}{4}';
      const right = `$${a}<x\\le ${b}$`;
      const wrongs = [
        `$${a}<x<${b}$`,
        `$${a}\\le x<${b}$`,
        `$${a}\\le x\\le ${b}$`,
        `$${b}\\le x<${a}$`
      ];
      const mc = makeMcChoices(right, wrongs, false);
      return {
        stem: `$x$는 $${a}$보다 크고 $${b}$보다 크지 않을 때, 이를 부등호를 사용하여 나타낸 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `크다는 $<$, 크지 않다는 $\\le$이므로 $${a}<x\\le ${b}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_3_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bad = '$-\\dfrac{5}{3}>-\\dfrac{3}{4}$';
      const oks = [
        '$-\\dfrac{2}{3}<0$',
        '$-\\dfrac{1}{2}<-\\dfrac{1}{3}$',
        '$-1<\\dfrac{1}{2}$',
        '$-7<2$'
      ];
      const mc = makeMcChoices(bad, oks, false);
      return {
        stem: `다음 두 수의 대소 관계를 부등호를 사용하여 나타낸 것 중 옳지 않은 것을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `$-\\dfrac{5}{3} < -\\dfrac{3}{4}$이므로 옳지 않다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_3_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const cases = [
        { lo: -5, hi: 13, den: 6, td: 3 },
        { lo: -4, hi: 10, den: 6, td: 3 },
        { lo: -7, hi: 11, den: 6, td: 3 }
      ];
      const { lo, hi, den, td } = pick(cases);
      let cnt = 0;
      for (let n = -20; n <= 20; n++) {
        if (n / td > lo / den && n / td < hi / den && gcd(Math.abs(n), td) === 1) cnt++;
      }
      const cands = [cnt - 2, cnt - 1, cnt + 1, cnt + 2].filter(x => x > 0).map(x => `$${x}$개`);
      const mc = makeMcChoices(`$${cnt}$개`, cands, false);
      return {
        stem: `두 유리수 $\\dfrac{${lo}}{${den}}$와 $\\dfrac{${hi}}{${den}}$ 사이에 있는 수 중 정수가 아닌 유리수를 기약분수로 나타내려고 한다. 이때 분모가 $${td}$인 기약분수의 개수를 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `범위 안에 있는 분모가 $${td}$인 기약분수는 모두 $${cnt}$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_3_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -randInt(4, 9), b = randInt(2, 7), c = randInt(1, 5);
      const ans = -(a + b + c);
      return {
        stem: `다음 그림과 같은 카드의 앞면과 뒷면에 있는 두 수의 합이 $0$일 때, 보이지 않는 세 면에 있는 수의 합을 구하시오.`,
        choices: [],
        answer: String(ans),
        solution: `보이지 않는 세 수는 각각 $${-a}$, $${-b}$, $${-c}$이므로 합은 $${ans}$이다.`,
        figure: figCards3([a, b, c])
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_3_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(3, 6), b = randInt(a + 3, 13);
      const ans = b - a;
      return {
        stem: `절댓값이 각각 $${a}$와 $${b}$인 두 정수의 곱은 음의 정수이고 합은 양의 정수일 때, 두 정수의 합을 구하시오.`,
        choices: [],
        answer: String(ans),
        solution: `두 정수는 $-${a}$와 $+${b}$이므로 합은 $(-${a})+(+${b})=${ans}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_02_01_m1_f1j_u1_2_3_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const cases = [
        { prod: -16, absV: 2, ans: -11 },
        { prod: -18, absV: 2, ans: -12 },
        { prod: -20, absV: 2, ans: -13 },
        { prod: -28, absV: 2, ans: -17 },
        { prod: -45, absV: 3, ans: -19 }
      ];
      const { prod, absV, ans } = pick(cases);
      const cands = [ans + 1, ans + 2, ans + 3, ans - 1].map(String);
      const mc = makeMcChoices(String(ans), cands, true);
      return {
        stem: `서로 다른 세 개의 음의 정수의 곱이 $${prod}$이고, 한 정수의 절댓값이 $${absV}$일 때, 세 정수의 합을 고르시오.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `절댓값이 $${absV}$인 음의 정수는 $-${absV}$이고, 서로 다른 나머지 두 음의 정수를 구해 더하면 $${ans}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
};
const __F1_LEVEL={"f1_71_02_01_m1_f11a_u1_2_1_004": 1, "f1_71_02_01_m1_f11a_u1_2_1_005": 1, "f1_71_02_01_m1_f11a_u1_2_1_006": 1, "f1_71_02_01_m1_f11a_u1_2_1_007": 1, "f1_71_02_01_m1_f11a_u1_2_1_008": 1, "f1_71_02_01_m1_f11a_u1_2_1_009": 1, "f1_71_02_01_m1_f11a_u1_2_2_004": 2, "f1_71_02_01_m1_f11a_u1_2_2_005": 2, "f1_71_02_01_m1_f11a_u1_2_2_006": 2, "f1_71_02_01_m1_f11a_u1_2_2_007": 2, "f1_71_02_01_m1_f11a_u1_2_2_008": 2, "f1_71_02_01_m1_f11a_u1_2_2_011": 2, "f1_71_02_01_m1_f11a_u1_2_3_002": 3, "f1_71_02_01_m1_f11a_u1_2_3_003": 3, "f1_71_02_01_m1_f11a_u1_2_3_005": 3, "f1_71_02_01_m1_f11a_u1_2_3_006": 3, "f1_71_02_01_m1_f11a_u1_2_3_013": 3, "f1_71_02_01_m1_f11a_u1_2_3_015": 3, "f1_71_02_01_m1_f1b_u1_2_1_004": 1, "f1_71_02_01_m1_f1b_u1_2_1_005": 1, "f1_71_02_01_m1_f1b_u1_2_1_007": 1, "f1_71_02_01_m1_f1b_u1_2_2_004": 2, "f1_71_02_01_m1_f1b_u1_2_2_005": 2, "f1_71_02_01_m1_f1b_u1_2_2_006": 2, "f1_71_02_01_m1_f1b_u1_2_2_007": 2, "f1_71_02_01_m1_f1b_u1_2_2_009": 2, "f1_71_02_01_m1_f1b_u1_2_3_002": 3, "f1_71_02_01_m1_f1b_u1_2_3_003": 3, "f1_71_02_01_m1_f1b_u1_2_3_005": 3, "f1_71_02_01_m1_f1b_u1_2_3_006": 3, "f1_71_02_01_m1_f1b_u1_2_3_007": 3, "f1_71_02_01_m1_f1b_u1_2_3_011": 3, "f1_71_02_01_m1_f1b_u1_2_3_016": 3, "f1_71_02_01_m1_f1b_u1_2_3_017": 3, "f1_71_02_01_m1_f1c_u2_1_1_003": 1, "f1_71_02_01_m1_f1c_u2_1_1_005": 1, "f1_71_02_01_m1_f1c_u2_1_1_006": 1, "f1_71_02_01_m1_f1c_u2_1_1_008": 1, "f1_71_02_01_m1_f1c_u2_1_1_009": 1, "f1_71_02_01_m1_f1c_u2_1_1_012": 1, "f1_71_02_01_m1_f1c_u2_1_2_002": 2, "f1_71_02_01_m1_f1c_u2_1_2_005": 2, "f1_71_02_01_m1_f1c_u2_1_2_006": 2, "f1_71_02_01_m1_f1c_u2_1_2_008": 2, "f1_71_02_01_m1_f1c_u2_1_2_011": 2, "f1_71_02_01_m1_f1c_u2_1_3_001": 3, "f1_71_02_01_m1_f1c_u2_1_3_002": 3, "f1_71_02_01_m1_f1c_u2_1_3_003": 3, "f1_71_02_01_m1_f1c_u2_1_3_005": 3, "f1_71_02_01_m1_f1c_u2_1_3_006": 3, "f1_71_02_01_m1_f1c_u2_1_3_007": 3, "f1_71_02_01_m1_f1c_u2_1_3_020": 3, "f1_71_02_01_m1_f1d_u1_2_1_003": 1, "f1_71_02_01_m1_f1d_u1_2_1_004": 1, "f1_71_02_01_m1_f1d_u1_2_1_005": 1, "f1_71_02_01_m1_f1d_u1_2_1_006": 1, "f1_71_02_01_m1_f1d_u1_2_1_008": 1, "f1_71_02_01_m1_f1d_u1_2_2_005": 2, "f1_71_02_01_m1_f1d_u1_2_2_006": 2, "f1_71_02_01_m1_f1d_u1_2_2_007": 2, "f1_71_02_01_m1_f1d_u1_2_2_008": 2, "f1_71_02_01_m1_f1d_u1_2_2_017": 2, "f1_71_02_01_m1_f1d_u1_2_3_006": 3, "f1_71_02_01_m1_f1d_u1_2_3_008": 3, "f1_71_02_01_m1_f1e_u1_2_1_003": 1, "f1_71_02_01_m1_f1e_u1_2_1_004": 1, "f1_71_02_01_m1_f1e_u1_2_1_005": 1, "f1_71_02_01_m1_f1e_u1_2_1_006": 1, "f1_71_02_01_m1_f1e_u1_2_1_007": 1, "f1_71_02_01_m1_f1e_u1_2_1_008": 1, "f1_71_02_01_m1_f1e_u1_2_2_002": 2, "f1_71_02_01_m1_f1e_u1_2_2_003": 2, "f1_71_02_01_m1_f1e_u1_2_2_004": 2, "f1_71_02_01_m1_f1e_u1_2_2_005": 2, "f1_71_02_01_m1_f1e_u1_2_2_006": 2, "f1_71_02_01_m1_f1e_u1_2_2_007": 2, "f1_71_02_01_m1_f1e_u1_2_2_013": 2, "f1_71_02_01_m1_f1e_u1_2_2_016": 2, "f1_71_02_01_m1_f1e_u1_2_3_002": 3, "f1_71_02_01_m1_f1e_u1_2_3_003": 3, "f1_71_02_01_m1_f1e_u1_2_3_004": 3, "f1_71_02_01_m1_f1e_u1_2_3_006": 3, "f1_71_02_01_m1_f1e_u1_2_3_010": 3, "f1_71_02_01_m1_f1e_u1_2_3_011": 3, "f1_71_02_01_m1_f1f_u1_2_1_002": 1, "f1_71_02_01_m1_f1f_u1_2_1_005": 1, "f1_71_02_01_m1_f1f_u1_2_1_007": 1, "f1_71_02_01_m1_f1f_u1_2_1_008": 1, "f1_71_02_01_m1_f1f_u1_2_1_012": 1, "f1_71_02_01_m1_f1f_u1_2_2_002": 2, "f1_71_02_01_m1_f1f_u1_2_2_003": 2, "f1_71_02_01_m1_f1f_u1_2_2_004": 2, "f1_71_02_01_m1_f1f_u1_2_2_005": 2, "f1_71_02_01_m1_f1f_u1_2_3_001": 3, "f1_71_02_01_m1_f1f_u1_2_3_002": 3, "f1_71_02_01_m1_f1f_u1_2_3_003": 3, "f1_71_02_01_m1_f1f_u1_2_3_006": 3, "f1_71_02_01_m1_f1f_u1_2_3_010": 3, "f1_71_02_01_m1_f1g_u1_2_1_003": 1, "f1_71_02_01_m1_f1g_u1_2_1_004": 1, "f1_71_02_01_m1_f1g_u1_2_1_005": 1, "f1_71_02_01_m1_f1g_u1_2_1_006": 1, "f1_71_02_01_m1_f1g_u1_2_1_007": 1, "f1_71_02_01_m1_f1g_u1_2_1_009": 1, "f1_71_02_01_m1_f1g_u1_2_1_012": 1, "f1_71_02_01_m1_f1g_u1_2_2_003": 2, "f1_71_02_01_m1_f1g_u1_2_2_004": 2, "f1_71_02_01_m1_f1g_u1_2_2_005": 2, "f1_71_02_01_m1_f1g_u1_2_2_007": 2, "f1_71_02_01_m1_f1g_u1_2_2_009": 2, "f1_71_02_01_m1_f1g_u1_2_2_018": 2, "f1_71_02_01_m1_f1g_u1_2_3_002": 3, "f1_71_02_01_m1_f1g_u1_2_3_003": 3, "f1_71_02_01_m1_f1g_u1_2_3_005": 3, "f1_71_02_01_m1_f1g_u1_2_3_006": 3, "f1_71_02_01_m1_f1g_u1_2_3_007": 3, "f1_71_02_01_m1_f1g_u1_2_3_020": 3, "f1_71_02_01_m1_f1h_u1_2_1_004": 1, "f1_71_02_01_m1_f1h_u1_2_1_005": 1, "f1_71_02_01_m1_f1h_u1_2_1_006": 1, "f1_71_02_01_m1_f1h_u1_2_1_007": 1, "f1_71_02_01_m1_f1h_u1_2_1_008": 1, "f1_71_02_01_m1_f1h_u1_2_2_003": 2, "f1_71_02_01_m1_f1h_u1_2_2_004": 2, "f1_71_02_01_m1_f1h_u1_2_2_005": 2, "f1_71_02_01_m1_f1h_u1_2_2_007": 2, "f1_71_02_01_m1_f1h_u1_2_2_009": 2, "f1_71_02_01_m1_f1h_u1_2_2_018": 2, "f1_71_02_01_m1_f1h_u1_2_3_001": 3, "f1_71_02_01_m1_f1h_u1_2_3_002": 3, "f1_71_02_01_m1_f1h_u1_2_3_003": 3, "f1_71_02_01_m1_f1h_u1_2_3_004": 3, "f1_71_02_01_m1_f1h_u1_2_3_005": 3, "f1_71_02_01_m1_f1h_u1_2_3_006": 3, "f1_71_02_01_m1_f1h_u1_2_3_007": 3, "f1_71_02_01_m1_f1h_u1_2_3_008": 3, "f1_71_02_01_m1_f1h_u1_2_3_009": 3, "f1_71_02_01_m1_f1h_u1_2_3_012": 3, "f1_71_02_01_m1_f1h_u1_2_3_015": 3, "f1_71_02_01_m1_f1h_u1_2_3_019": 3, "f1_71_02_01_m1_f1h_u1_2_3_020": 3, "f1_71_02_01_m1_f1i_u2_1_2_003": 2, "f1_71_02_01_m1_f1i_u2_1_2_004": 2, "f1_71_02_01_m1_f1i_u2_1_2_006": 2, "f1_71_02_01_m1_f1i_u2_1_2_010": 2, "f1_71_02_01_m1_f1i_u2_1_2_012": 2, "f1_71_02_01_m1_f1i_u2_1_2_013": 2, "f1_71_02_01_m1_f1i_u2_1_3_003": 3, "f1_71_02_01_m1_f1i_u2_1_3_004": 3, "f1_71_02_01_m1_f1i_u2_1_3_005": 3, "f1_71_02_01_m1_f1i_u2_1_3_009": 3, "f1_71_02_01_m1_f1j_u1_2_1_005": 1, "f1_71_02_01_m1_f1j_u1_2_1_006": 1, "f1_71_02_01_m1_f1j_u1_2_1_007": 1, "f1_71_02_01_m1_f1j_u1_2_1_008": 1, "f1_71_02_01_m1_f1j_u1_2_1_009": 1, "f1_71_02_01_m1_f1j_u1_2_1_011": 1, "f1_71_02_01_m1_f1j_u1_2_1_012": 1, "f1_71_02_01_m1_f1j_u1_2_1_014": 1, "f1_71_02_01_m1_f1j_u1_2_1_018": 1, "f1_71_02_01_m1_f1j_u1_2_2_002": 2, "f1_71_02_01_m1_f1j_u1_2_2_003": 2, "f1_71_02_01_m1_f1j_u1_2_2_004": 2, "f1_71_02_01_m1_f1j_u1_2_2_005": 2, "f1_71_02_01_m1_f1j_u1_2_2_006": 2, "f1_71_02_01_m1_f1j_u1_2_2_007": 2, "f1_71_02_01_m1_f1j_u1_2_2_008": 2, "f1_71_02_01_m1_f1j_u1_2_2_009": 2, "f1_71_02_01_m1_f1j_u1_2_2_012": 2, "f1_71_02_01_m1_f1j_u1_2_2_013": 2, "f1_71_02_01_m1_f1j_u1_2_2_015": 2, "f1_71_02_01_m1_f1j_u1_2_3_001": 3, "f1_71_02_01_m1_f1j_u1_2_3_003": 3, "f1_71_02_01_m1_f1j_u1_2_3_004": 3, "f1_71_02_01_m1_f1j_u1_2_3_005": 3, "f1_71_02_01_m1_f1j_u1_2_3_006": 3, "f1_71_02_01_m1_f1j_u1_2_3_008": 3, "f1_71_02_01_m1_f1j_u1_2_3_009": 3, "f1_71_02_01_m1_f1j_u1_2_3_012": 3, "f1_71_02_01_m1_f1j_u1_2_3_013": 3, "f1_71_02_01_m1_f1j_u1_2_3_014": 3};
const __F1_NAMES={"f1_71_02_01_m1_f11a_u1_2_1_004": "추가 변형 f1_71_02_01_m1_f11a_u1_2_1_004", "f1_71_02_01_m1_f11a_u1_2_1_005": "추가 변형 f1_71_02_01_m1_f11a_u1_2_1_005", "f1_71_02_01_m1_f11a_u1_2_1_006": "추가 변형 f1_71_02_01_m1_f11a_u1_2_1_006", "f1_71_02_01_m1_f11a_u1_2_1_007": "추가 변형 f1_71_02_01_m1_f11a_u1_2_1_007", "f1_71_02_01_m1_f11a_u1_2_1_008": "추가 변형 f1_71_02_01_m1_f11a_u1_2_1_008", "f1_71_02_01_m1_f11a_u1_2_1_009": "추가 변형 f1_71_02_01_m1_f11a_u1_2_1_009", "f1_71_02_01_m1_f11a_u1_2_2_004": "추가 변형 f1_71_02_01_m1_f11a_u1_2_2_004", "f1_71_02_01_m1_f11a_u1_2_2_005": "추가 변형 f1_71_02_01_m1_f11a_u1_2_2_005", "f1_71_02_01_m1_f11a_u1_2_2_006": "추가 변형 f1_71_02_01_m1_f11a_u1_2_2_006", "f1_71_02_01_m1_f11a_u1_2_2_007": "추가 변형 f1_71_02_01_m1_f11a_u1_2_2_007", "f1_71_02_01_m1_f11a_u1_2_2_008": "추가 변형 f1_71_02_01_m1_f11a_u1_2_2_008", "f1_71_02_01_m1_f11a_u1_2_2_011": "추가 변형 f1_71_02_01_m1_f11a_u1_2_2_011", "f1_71_02_01_m1_f11a_u1_2_3_002": "추가 변형 f1_71_02_01_m1_f11a_u1_2_3_002", "f1_71_02_01_m1_f11a_u1_2_3_003": "추가 변형 f1_71_02_01_m1_f11a_u1_2_3_003", "f1_71_02_01_m1_f11a_u1_2_3_005": "추가 변형 f1_71_02_01_m1_f11a_u1_2_3_005", "f1_71_02_01_m1_f11a_u1_2_3_006": "추가 변형 f1_71_02_01_m1_f11a_u1_2_3_006", "f1_71_02_01_m1_f11a_u1_2_3_013": "추가 변형 f1_71_02_01_m1_f11a_u1_2_3_013", "f1_71_02_01_m1_f11a_u1_2_3_015": "추가 변형 f1_71_02_01_m1_f11a_u1_2_3_015", "f1_71_02_01_m1_f1b_u1_2_1_004": "추가 변형 f1_71_02_01_m1_f1b_u1_2_1_004", "f1_71_02_01_m1_f1b_u1_2_1_005": "추가 변형 f1_71_02_01_m1_f1b_u1_2_1_005", "f1_71_02_01_m1_f1b_u1_2_1_007": "추가 변형 f1_71_02_01_m1_f1b_u1_2_1_007", "f1_71_02_01_m1_f1b_u1_2_2_004": "추가 변형 f1_71_02_01_m1_f1b_u1_2_2_004", "f1_71_02_01_m1_f1b_u1_2_2_005": "추가 변형 f1_71_02_01_m1_f1b_u1_2_2_005", "f1_71_02_01_m1_f1b_u1_2_2_006": "추가 변형 f1_71_02_01_m1_f1b_u1_2_2_006", "f1_71_02_01_m1_f1b_u1_2_2_007": "추가 변형 f1_71_02_01_m1_f1b_u1_2_2_007", "f1_71_02_01_m1_f1b_u1_2_2_009": "추가 변형 f1_71_02_01_m1_f1b_u1_2_2_009", "f1_71_02_01_m1_f1b_u1_2_3_002": "추가 변형 f1_71_02_01_m1_f1b_u1_2_3_002", "f1_71_02_01_m1_f1b_u1_2_3_003": "추가 변형 f1_71_02_01_m1_f1b_u1_2_3_003", "f1_71_02_01_m1_f1b_u1_2_3_005": "추가 변형 f1_71_02_01_m1_f1b_u1_2_3_005", "f1_71_02_01_m1_f1b_u1_2_3_006": "추가 변형 f1_71_02_01_m1_f1b_u1_2_3_006", "f1_71_02_01_m1_f1b_u1_2_3_007": "추가 변형 f1_71_02_01_m1_f1b_u1_2_3_007", "f1_71_02_01_m1_f1b_u1_2_3_011": "추가 변형 f1_71_02_01_m1_f1b_u1_2_3_011", "f1_71_02_01_m1_f1b_u1_2_3_016": "추가 변형 f1_71_02_01_m1_f1b_u1_2_3_016", "f1_71_02_01_m1_f1b_u1_2_3_017": "추가 변형 f1_71_02_01_m1_f1b_u1_2_3_017", "f1_71_02_01_m1_f1c_u2_1_1_003": "추가 변형 f1_71_02_01_m1_f1c_u2_1_1_003", "f1_71_02_01_m1_f1c_u2_1_1_005": "추가 변형 f1_71_02_01_m1_f1c_u2_1_1_005", "f1_71_02_01_m1_f1c_u2_1_1_006": "추가 변형 f1_71_02_01_m1_f1c_u2_1_1_006", "f1_71_02_01_m1_f1c_u2_1_1_008": "추가 변형 f1_71_02_01_m1_f1c_u2_1_1_008", "f1_71_02_01_m1_f1c_u2_1_1_009": "추가 변형 f1_71_02_01_m1_f1c_u2_1_1_009", "f1_71_02_01_m1_f1c_u2_1_1_012": "추가 변형 f1_71_02_01_m1_f1c_u2_1_1_012", "f1_71_02_01_m1_f1c_u2_1_2_002": "추가 변형 f1_71_02_01_m1_f1c_u2_1_2_002", "f1_71_02_01_m1_f1c_u2_1_2_005": "추가 변형 f1_71_02_01_m1_f1c_u2_1_2_005", "f1_71_02_01_m1_f1c_u2_1_2_006": "추가 변형 f1_71_02_01_m1_f1c_u2_1_2_006", "f1_71_02_01_m1_f1c_u2_1_2_008": "추가 변형 f1_71_02_01_m1_f1c_u2_1_2_008", "f1_71_02_01_m1_f1c_u2_1_2_011": "추가 변형 f1_71_02_01_m1_f1c_u2_1_2_011", "f1_71_02_01_m1_f1c_u2_1_3_001": "추가 변형 f1_71_02_01_m1_f1c_u2_1_3_001", "f1_71_02_01_m1_f1c_u2_1_3_002": "추가 변형 f1_71_02_01_m1_f1c_u2_1_3_002", "f1_71_02_01_m1_f1c_u2_1_3_003": "추가 변형 f1_71_02_01_m1_f1c_u2_1_3_003", "f1_71_02_01_m1_f1c_u2_1_3_005": "추가 변형 f1_71_02_01_m1_f1c_u2_1_3_005", "f1_71_02_01_m1_f1c_u2_1_3_006": "추가 변형 f1_71_02_01_m1_f1c_u2_1_3_006", "f1_71_02_01_m1_f1c_u2_1_3_007": "추가 변형 f1_71_02_01_m1_f1c_u2_1_3_007", "f1_71_02_01_m1_f1c_u2_1_3_020": "추가 변형 f1_71_02_01_m1_f1c_u2_1_3_020", "f1_71_02_01_m1_f1d_u1_2_1_003": "추가 변형 f1_71_02_01_m1_f1d_u1_2_1_003", "f1_71_02_01_m1_f1d_u1_2_1_004": "추가 변형 f1_71_02_01_m1_f1d_u1_2_1_004", "f1_71_02_01_m1_f1d_u1_2_1_005": "추가 변형 f1_71_02_01_m1_f1d_u1_2_1_005", "f1_71_02_01_m1_f1d_u1_2_1_006": "추가 변형 f1_71_02_01_m1_f1d_u1_2_1_006", "f1_71_02_01_m1_f1d_u1_2_1_008": "추가 변형 f1_71_02_01_m1_f1d_u1_2_1_008", "f1_71_02_01_m1_f1d_u1_2_2_005": "추가 변형 f1_71_02_01_m1_f1d_u1_2_2_005", "f1_71_02_01_m1_f1d_u1_2_2_006": "추가 변형 f1_71_02_01_m1_f1d_u1_2_2_006", "f1_71_02_01_m1_f1d_u1_2_2_007": "추가 변형 f1_71_02_01_m1_f1d_u1_2_2_007", "f1_71_02_01_m1_f1d_u1_2_2_008": "추가 변형 f1_71_02_01_m1_f1d_u1_2_2_008", "f1_71_02_01_m1_f1d_u1_2_2_017": "추가 변형 f1_71_02_01_m1_f1d_u1_2_2_017", "f1_71_02_01_m1_f1d_u1_2_3_006": "추가 변형 f1_71_02_01_m1_f1d_u1_2_3_006", "f1_71_02_01_m1_f1d_u1_2_3_008": "추가 변형 f1_71_02_01_m1_f1d_u1_2_3_008", "f1_71_02_01_m1_f1e_u1_2_1_003": "추가 변형 f1_71_02_01_m1_f1e_u1_2_1_003", "f1_71_02_01_m1_f1e_u1_2_1_004": "추가 변형 f1_71_02_01_m1_f1e_u1_2_1_004", "f1_71_02_01_m1_f1e_u1_2_1_005": "추가 변형 f1_71_02_01_m1_f1e_u1_2_1_005", "f1_71_02_01_m1_f1e_u1_2_1_006": "추가 변형 f1_71_02_01_m1_f1e_u1_2_1_006", "f1_71_02_01_m1_f1e_u1_2_1_007": "추가 변형 f1_71_02_01_m1_f1e_u1_2_1_007", "f1_71_02_01_m1_f1e_u1_2_1_008": "추가 변형 f1_71_02_01_m1_f1e_u1_2_1_008", "f1_71_02_01_m1_f1e_u1_2_2_002": "추가 변형 f1_71_02_01_m1_f1e_u1_2_2_002", "f1_71_02_01_m1_f1e_u1_2_2_003": "추가 변형 f1_71_02_01_m1_f1e_u1_2_2_003", "f1_71_02_01_m1_f1e_u1_2_2_004": "추가 변형 f1_71_02_01_m1_f1e_u1_2_2_004", "f1_71_02_01_m1_f1e_u1_2_2_005": "추가 변형 f1_71_02_01_m1_f1e_u1_2_2_005", "f1_71_02_01_m1_f1e_u1_2_2_006": "추가 변형 f1_71_02_01_m1_f1e_u1_2_2_006", "f1_71_02_01_m1_f1e_u1_2_2_007": "추가 변형 f1_71_02_01_m1_f1e_u1_2_2_007", "f1_71_02_01_m1_f1e_u1_2_2_013": "추가 변형 f1_71_02_01_m1_f1e_u1_2_2_013", "f1_71_02_01_m1_f1e_u1_2_2_016": "추가 변형 f1_71_02_01_m1_f1e_u1_2_2_016", "f1_71_02_01_m1_f1e_u1_2_3_002": "추가 변형 f1_71_02_01_m1_f1e_u1_2_3_002", "f1_71_02_01_m1_f1e_u1_2_3_003": "추가 변형 f1_71_02_01_m1_f1e_u1_2_3_003", "f1_71_02_01_m1_f1e_u1_2_3_004": "추가 변형 f1_71_02_01_m1_f1e_u1_2_3_004", "f1_71_02_01_m1_f1e_u1_2_3_006": "추가 변형 f1_71_02_01_m1_f1e_u1_2_3_006", "f1_71_02_01_m1_f1e_u1_2_3_010": "추가 변형 f1_71_02_01_m1_f1e_u1_2_3_010", "f1_71_02_01_m1_f1e_u1_2_3_011": "추가 변형 f1_71_02_01_m1_f1e_u1_2_3_011", "f1_71_02_01_m1_f1f_u1_2_1_002": "추가 변형 f1_71_02_01_m1_f1f_u1_2_1_002", "f1_71_02_01_m1_f1f_u1_2_1_005": "추가 변형 f1_71_02_01_m1_f1f_u1_2_1_005", "f1_71_02_01_m1_f1f_u1_2_1_007": "추가 변형 f1_71_02_01_m1_f1f_u1_2_1_007", "f1_71_02_01_m1_f1f_u1_2_1_008": "추가 변형 f1_71_02_01_m1_f1f_u1_2_1_008", "f1_71_02_01_m1_f1f_u1_2_1_012": "추가 변형 f1_71_02_01_m1_f1f_u1_2_1_012", "f1_71_02_01_m1_f1f_u1_2_2_002": "추가 변형 f1_71_02_01_m1_f1f_u1_2_2_002", "f1_71_02_01_m1_f1f_u1_2_2_003": "추가 변형 f1_71_02_01_m1_f1f_u1_2_2_003", "f1_71_02_01_m1_f1f_u1_2_2_004": "추가 변형 f1_71_02_01_m1_f1f_u1_2_2_004", "f1_71_02_01_m1_f1f_u1_2_2_005": "추가 변형 f1_71_02_01_m1_f1f_u1_2_2_005", "f1_71_02_01_m1_f1f_u1_2_3_001": "추가 변형 f1_71_02_01_m1_f1f_u1_2_3_001", "f1_71_02_01_m1_f1f_u1_2_3_002": "추가 변형 f1_71_02_01_m1_f1f_u1_2_3_002", "f1_71_02_01_m1_f1f_u1_2_3_003": "추가 변형 f1_71_02_01_m1_f1f_u1_2_3_003", "f1_71_02_01_m1_f1f_u1_2_3_006": "추가 변형 f1_71_02_01_m1_f1f_u1_2_3_006", "f1_71_02_01_m1_f1f_u1_2_3_010": "추가 변형 f1_71_02_01_m1_f1f_u1_2_3_010", "f1_71_02_01_m1_f1g_u1_2_1_003": "추가 변형 f1_71_02_01_m1_f1g_u1_2_1_003", "f1_71_02_01_m1_f1g_u1_2_1_004": "추가 변형 f1_71_02_01_m1_f1g_u1_2_1_004", "f1_71_02_01_m1_f1g_u1_2_1_005": "추가 변형 f1_71_02_01_m1_f1g_u1_2_1_005", "f1_71_02_01_m1_f1g_u1_2_1_006": "추가 변형 f1_71_02_01_m1_f1g_u1_2_1_006", "f1_71_02_01_m1_f1g_u1_2_1_007": "추가 변형 f1_71_02_01_m1_f1g_u1_2_1_007", "f1_71_02_01_m1_f1g_u1_2_1_009": "추가 변형 f1_71_02_01_m1_f1g_u1_2_1_009", "f1_71_02_01_m1_f1g_u1_2_1_012": "추가 변형 f1_71_02_01_m1_f1g_u1_2_1_012", "f1_71_02_01_m1_f1g_u1_2_2_003": "추가 변형 f1_71_02_01_m1_f1g_u1_2_2_003", "f1_71_02_01_m1_f1g_u1_2_2_004": "추가 변형 f1_71_02_01_m1_f1g_u1_2_2_004", "f1_71_02_01_m1_f1g_u1_2_2_005": "추가 변형 f1_71_02_01_m1_f1g_u1_2_2_005", "f1_71_02_01_m1_f1g_u1_2_2_007": "추가 변형 f1_71_02_01_m1_f1g_u1_2_2_007", "f1_71_02_01_m1_f1g_u1_2_2_009": "추가 변형 f1_71_02_01_m1_f1g_u1_2_2_009", "f1_71_02_01_m1_f1g_u1_2_2_018": "추가 변형 f1_71_02_01_m1_f1g_u1_2_2_018", "f1_71_02_01_m1_f1g_u1_2_3_002": "추가 변형 f1_71_02_01_m1_f1g_u1_2_3_002", "f1_71_02_01_m1_f1g_u1_2_3_003": "추가 변형 f1_71_02_01_m1_f1g_u1_2_3_003", "f1_71_02_01_m1_f1g_u1_2_3_005": "추가 변형 f1_71_02_01_m1_f1g_u1_2_3_005", "f1_71_02_01_m1_f1g_u1_2_3_006": "추가 변형 f1_71_02_01_m1_f1g_u1_2_3_006", "f1_71_02_01_m1_f1g_u1_2_3_007": "추가 변형 f1_71_02_01_m1_f1g_u1_2_3_007", "f1_71_02_01_m1_f1g_u1_2_3_020": "추가 변형 f1_71_02_01_m1_f1g_u1_2_3_020", "f1_71_02_01_m1_f1h_u1_2_1_004": "추가 변형 f1_71_02_01_m1_f1h_u1_2_1_004", "f1_71_02_01_m1_f1h_u1_2_1_005": "추가 변형 f1_71_02_01_m1_f1h_u1_2_1_005", "f1_71_02_01_m1_f1h_u1_2_1_006": "추가 변형 f1_71_02_01_m1_f1h_u1_2_1_006", "f1_71_02_01_m1_f1h_u1_2_1_007": "추가 변형 f1_71_02_01_m1_f1h_u1_2_1_007", "f1_71_02_01_m1_f1h_u1_2_1_008": "추가 변형 f1_71_02_01_m1_f1h_u1_2_1_008", "f1_71_02_01_m1_f1h_u1_2_2_003": "추가 변형 f1_71_02_01_m1_f1h_u1_2_2_003", "f1_71_02_01_m1_f1h_u1_2_2_004": "추가 변형 f1_71_02_01_m1_f1h_u1_2_2_004", "f1_71_02_01_m1_f1h_u1_2_2_005": "추가 변형 f1_71_02_01_m1_f1h_u1_2_2_005", "f1_71_02_01_m1_f1h_u1_2_2_007": "추가 변형 f1_71_02_01_m1_f1h_u1_2_2_007", "f1_71_02_01_m1_f1h_u1_2_2_009": "추가 변형 f1_71_02_01_m1_f1h_u1_2_2_009", "f1_71_02_01_m1_f1h_u1_2_2_018": "추가 변형 f1_71_02_01_m1_f1h_u1_2_2_018", "f1_71_02_01_m1_f1h_u1_2_3_001": "추가 변형 f1_71_02_01_m1_f1h_u1_2_3_001", "f1_71_02_01_m1_f1h_u1_2_3_002": "추가 변형 f1_71_02_01_m1_f1h_u1_2_3_002", "f1_71_02_01_m1_f1h_u1_2_3_003": "추가 변형 f1_71_02_01_m1_f1h_u1_2_3_003", "f1_71_02_01_m1_f1h_u1_2_3_004": "추가 변형 f1_71_02_01_m1_f1h_u1_2_3_004", "f1_71_02_01_m1_f1h_u1_2_3_005": "추가 변형 f1_71_02_01_m1_f1h_u1_2_3_005", "f1_71_02_01_m1_f1h_u1_2_3_006": "추가 변형 f1_71_02_01_m1_f1h_u1_2_3_006", "f1_71_02_01_m1_f1h_u1_2_3_007": "추가 변형 f1_71_02_01_m1_f1h_u1_2_3_007", "f1_71_02_01_m1_f1h_u1_2_3_008": "추가 변형 f1_71_02_01_m1_f1h_u1_2_3_008", "f1_71_02_01_m1_f1h_u1_2_3_009": "추가 변형 f1_71_02_01_m1_f1h_u1_2_3_009", "f1_71_02_01_m1_f1h_u1_2_3_012": "추가 변형 f1_71_02_01_m1_f1h_u1_2_3_012", "f1_71_02_01_m1_f1h_u1_2_3_015": "추가 변형 f1_71_02_01_m1_f1h_u1_2_3_015", "f1_71_02_01_m1_f1h_u1_2_3_019": "추가 변형 f1_71_02_01_m1_f1h_u1_2_3_019", "f1_71_02_01_m1_f1h_u1_2_3_020": "추가 변형 f1_71_02_01_m1_f1h_u1_2_3_020", "f1_71_02_01_m1_f1i_u2_1_2_003": "추가 변형 f1_71_02_01_m1_f1i_u2_1_2_003", "f1_71_02_01_m1_f1i_u2_1_2_004": "추가 변형 f1_71_02_01_m1_f1i_u2_1_2_004", "f1_71_02_01_m1_f1i_u2_1_2_006": "추가 변형 f1_71_02_01_m1_f1i_u2_1_2_006", "f1_71_02_01_m1_f1i_u2_1_2_010": "추가 변형 f1_71_02_01_m1_f1i_u2_1_2_010", "f1_71_02_01_m1_f1i_u2_1_2_012": "추가 변형 f1_71_02_01_m1_f1i_u2_1_2_012", "f1_71_02_01_m1_f1i_u2_1_2_013": "추가 변형 f1_71_02_01_m1_f1i_u2_1_2_013", "f1_71_02_01_m1_f1i_u2_1_3_003": "추가 변형 f1_71_02_01_m1_f1i_u2_1_3_003", "f1_71_02_01_m1_f1i_u2_1_3_004": "추가 변형 f1_71_02_01_m1_f1i_u2_1_3_004", "f1_71_02_01_m1_f1i_u2_1_3_005": "추가 변형 f1_71_02_01_m1_f1i_u2_1_3_005", "f1_71_02_01_m1_f1i_u2_1_3_009": "추가 변형 f1_71_02_01_m1_f1i_u2_1_3_009", "f1_71_02_01_m1_f1j_u1_2_1_005": "추가 변형 f1_71_02_01_m1_f1j_u1_2_1_005", "f1_71_02_01_m1_f1j_u1_2_1_006": "추가 변형 f1_71_02_01_m1_f1j_u1_2_1_006", "f1_71_02_01_m1_f1j_u1_2_1_007": "추가 변형 f1_71_02_01_m1_f1j_u1_2_1_007", "f1_71_02_01_m1_f1j_u1_2_1_008": "추가 변형 f1_71_02_01_m1_f1j_u1_2_1_008", "f1_71_02_01_m1_f1j_u1_2_1_009": "추가 변형 f1_71_02_01_m1_f1j_u1_2_1_009", "f1_71_02_01_m1_f1j_u1_2_1_011": "추가 변형 f1_71_02_01_m1_f1j_u1_2_1_011", "f1_71_02_01_m1_f1j_u1_2_1_012": "추가 변형 f1_71_02_01_m1_f1j_u1_2_1_012", "f1_71_02_01_m1_f1j_u1_2_1_014": "추가 변형 f1_71_02_01_m1_f1j_u1_2_1_014", "f1_71_02_01_m1_f1j_u1_2_1_018": "추가 변형 f1_71_02_01_m1_f1j_u1_2_1_018", "f1_71_02_01_m1_f1j_u1_2_2_002": "추가 변형 f1_71_02_01_m1_f1j_u1_2_2_002", "f1_71_02_01_m1_f1j_u1_2_2_003": "추가 변형 f1_71_02_01_m1_f1j_u1_2_2_003", "f1_71_02_01_m1_f1j_u1_2_2_004": "추가 변형 f1_71_02_01_m1_f1j_u1_2_2_004", "f1_71_02_01_m1_f1j_u1_2_2_005": "추가 변형 f1_71_02_01_m1_f1j_u1_2_2_005", "f1_71_02_01_m1_f1j_u1_2_2_006": "추가 변형 f1_71_02_01_m1_f1j_u1_2_2_006", "f1_71_02_01_m1_f1j_u1_2_2_007": "추가 변형 f1_71_02_01_m1_f1j_u1_2_2_007", "f1_71_02_01_m1_f1j_u1_2_2_008": "추가 변형 f1_71_02_01_m1_f1j_u1_2_2_008", "f1_71_02_01_m1_f1j_u1_2_2_009": "추가 변형 f1_71_02_01_m1_f1j_u1_2_2_009", "f1_71_02_01_m1_f1j_u1_2_2_012": "추가 변형 f1_71_02_01_m1_f1j_u1_2_2_012", "f1_71_02_01_m1_f1j_u1_2_2_013": "추가 변형 f1_71_02_01_m1_f1j_u1_2_2_013", "f1_71_02_01_m1_f1j_u1_2_2_015": "추가 변형 f1_71_02_01_m1_f1j_u1_2_2_015", "f1_71_02_01_m1_f1j_u1_2_3_001": "추가 변형 f1_71_02_01_m1_f1j_u1_2_3_001", "f1_71_02_01_m1_f1j_u1_2_3_003": "추가 변형 f1_71_02_01_m1_f1j_u1_2_3_003", "f1_71_02_01_m1_f1j_u1_2_3_004": "추가 변형 f1_71_02_01_m1_f1j_u1_2_3_004", "f1_71_02_01_m1_f1j_u1_2_3_005": "추가 변형 f1_71_02_01_m1_f1j_u1_2_3_005", "f1_71_02_01_m1_f1j_u1_2_3_006": "추가 변형 f1_71_02_01_m1_f1j_u1_2_3_006", "f1_71_02_01_m1_f1j_u1_2_3_008": "추가 변형 f1_71_02_01_m1_f1j_u1_2_3_008", "f1_71_02_01_m1_f1j_u1_2_3_009": "추가 변형 f1_71_02_01_m1_f1j_u1_2_3_009", "f1_71_02_01_m1_f1j_u1_2_3_012": "추가 변형 f1_71_02_01_m1_f1j_u1_2_3_012", "f1_71_02_01_m1_f1j_u1_2_3_013": "추가 변형 f1_71_02_01_m1_f1j_u1_2_3_013", "f1_71_02_01_m1_f1j_u1_2_3_014": "추가 변형 f1_71_02_01_m1_f1j_u1_2_3_014"};
const __F1_IDS=["f1_71_02_01_m1_f11a_u1_2_1_004", "f1_71_02_01_m1_f11a_u1_2_1_005", "f1_71_02_01_m1_f11a_u1_2_1_006", "f1_71_02_01_m1_f11a_u1_2_1_007", "f1_71_02_01_m1_f11a_u1_2_1_008", "f1_71_02_01_m1_f11a_u1_2_1_009", "f1_71_02_01_m1_f11a_u1_2_2_004", "f1_71_02_01_m1_f11a_u1_2_2_005", "f1_71_02_01_m1_f11a_u1_2_2_006", "f1_71_02_01_m1_f11a_u1_2_2_007", "f1_71_02_01_m1_f11a_u1_2_2_008", "f1_71_02_01_m1_f11a_u1_2_2_011", "f1_71_02_01_m1_f11a_u1_2_3_002", "f1_71_02_01_m1_f11a_u1_2_3_003", "f1_71_02_01_m1_f11a_u1_2_3_005", "f1_71_02_01_m1_f11a_u1_2_3_006", "f1_71_02_01_m1_f11a_u1_2_3_013", "f1_71_02_01_m1_f11a_u1_2_3_015", "f1_71_02_01_m1_f1b_u1_2_1_004", "f1_71_02_01_m1_f1b_u1_2_1_005", "f1_71_02_01_m1_f1b_u1_2_1_007", "f1_71_02_01_m1_f1b_u1_2_2_004", "f1_71_02_01_m1_f1b_u1_2_2_005", "f1_71_02_01_m1_f1b_u1_2_2_006", "f1_71_02_01_m1_f1b_u1_2_2_007", "f1_71_02_01_m1_f1b_u1_2_2_009", "f1_71_02_01_m1_f1b_u1_2_3_002", "f1_71_02_01_m1_f1b_u1_2_3_003", "f1_71_02_01_m1_f1b_u1_2_3_005", "f1_71_02_01_m1_f1b_u1_2_3_006", "f1_71_02_01_m1_f1b_u1_2_3_007", "f1_71_02_01_m1_f1b_u1_2_3_011", "f1_71_02_01_m1_f1b_u1_2_3_016", "f1_71_02_01_m1_f1b_u1_2_3_017", "f1_71_02_01_m1_f1c_u2_1_1_003", "f1_71_02_01_m1_f1c_u2_1_1_005", "f1_71_02_01_m1_f1c_u2_1_1_006", "f1_71_02_01_m1_f1c_u2_1_1_008", "f1_71_02_01_m1_f1c_u2_1_1_009", "f1_71_02_01_m1_f1c_u2_1_1_012", "f1_71_02_01_m1_f1c_u2_1_2_002", "f1_71_02_01_m1_f1c_u2_1_2_005", "f1_71_02_01_m1_f1c_u2_1_2_006", "f1_71_02_01_m1_f1c_u2_1_2_008", "f1_71_02_01_m1_f1c_u2_1_2_011", "f1_71_02_01_m1_f1c_u2_1_3_001", "f1_71_02_01_m1_f1c_u2_1_3_002", "f1_71_02_01_m1_f1c_u2_1_3_003", "f1_71_02_01_m1_f1c_u2_1_3_005", "f1_71_02_01_m1_f1c_u2_1_3_006", "f1_71_02_01_m1_f1c_u2_1_3_007", "f1_71_02_01_m1_f1c_u2_1_3_020", "f1_71_02_01_m1_f1d_u1_2_1_003", "f1_71_02_01_m1_f1d_u1_2_1_004", "f1_71_02_01_m1_f1d_u1_2_1_005", "f1_71_02_01_m1_f1d_u1_2_1_006", "f1_71_02_01_m1_f1d_u1_2_1_008", "f1_71_02_01_m1_f1d_u1_2_2_005", "f1_71_02_01_m1_f1d_u1_2_2_006", "f1_71_02_01_m1_f1d_u1_2_2_007", "f1_71_02_01_m1_f1d_u1_2_2_008", "f1_71_02_01_m1_f1d_u1_2_2_017", "f1_71_02_01_m1_f1d_u1_2_3_006", "f1_71_02_01_m1_f1d_u1_2_3_008", "f1_71_02_01_m1_f1e_u1_2_1_003", "f1_71_02_01_m1_f1e_u1_2_1_004", "f1_71_02_01_m1_f1e_u1_2_1_005", "f1_71_02_01_m1_f1e_u1_2_1_006", "f1_71_02_01_m1_f1e_u1_2_1_007", "f1_71_02_01_m1_f1e_u1_2_1_008", "f1_71_02_01_m1_f1e_u1_2_2_002", "f1_71_02_01_m1_f1e_u1_2_2_003", "f1_71_02_01_m1_f1e_u1_2_2_004", "f1_71_02_01_m1_f1e_u1_2_2_005", "f1_71_02_01_m1_f1e_u1_2_2_006", "f1_71_02_01_m1_f1e_u1_2_2_007", "f1_71_02_01_m1_f1e_u1_2_2_013", "f1_71_02_01_m1_f1e_u1_2_2_016", "f1_71_02_01_m1_f1e_u1_2_3_002", "f1_71_02_01_m1_f1e_u1_2_3_003", "f1_71_02_01_m1_f1e_u1_2_3_004", "f1_71_02_01_m1_f1e_u1_2_3_006", "f1_71_02_01_m1_f1e_u1_2_3_010", "f1_71_02_01_m1_f1e_u1_2_3_011", "f1_71_02_01_m1_f1f_u1_2_1_002", "f1_71_02_01_m1_f1f_u1_2_1_005", "f1_71_02_01_m1_f1f_u1_2_1_007", "f1_71_02_01_m1_f1f_u1_2_1_008", "f1_71_02_01_m1_f1f_u1_2_1_012", "f1_71_02_01_m1_f1f_u1_2_2_002", "f1_71_02_01_m1_f1f_u1_2_2_003", "f1_71_02_01_m1_f1f_u1_2_2_004", "f1_71_02_01_m1_f1f_u1_2_2_005", "f1_71_02_01_m1_f1f_u1_2_3_001", "f1_71_02_01_m1_f1f_u1_2_3_002", "f1_71_02_01_m1_f1f_u1_2_3_003", "f1_71_02_01_m1_f1f_u1_2_3_006", "f1_71_02_01_m1_f1f_u1_2_3_010", "f1_71_02_01_m1_f1g_u1_2_1_003", "f1_71_02_01_m1_f1g_u1_2_1_004", "f1_71_02_01_m1_f1g_u1_2_1_005", "f1_71_02_01_m1_f1g_u1_2_1_006", "f1_71_02_01_m1_f1g_u1_2_1_007", "f1_71_02_01_m1_f1g_u1_2_1_009", "f1_71_02_01_m1_f1g_u1_2_1_012", "f1_71_02_01_m1_f1g_u1_2_2_003", "f1_71_02_01_m1_f1g_u1_2_2_004", "f1_71_02_01_m1_f1g_u1_2_2_005", "f1_71_02_01_m1_f1g_u1_2_2_007", "f1_71_02_01_m1_f1g_u1_2_2_009", "f1_71_02_01_m1_f1g_u1_2_2_018", "f1_71_02_01_m1_f1g_u1_2_3_002", "f1_71_02_01_m1_f1g_u1_2_3_003", "f1_71_02_01_m1_f1g_u1_2_3_005", "f1_71_02_01_m1_f1g_u1_2_3_006", "f1_71_02_01_m1_f1g_u1_2_3_007", "f1_71_02_01_m1_f1g_u1_2_3_020", "f1_71_02_01_m1_f1h_u1_2_1_004", "f1_71_02_01_m1_f1h_u1_2_1_005", "f1_71_02_01_m1_f1h_u1_2_1_006", "f1_71_02_01_m1_f1h_u1_2_1_007", "f1_71_02_01_m1_f1h_u1_2_1_008", "f1_71_02_01_m1_f1h_u1_2_2_003", "f1_71_02_01_m1_f1h_u1_2_2_004", "f1_71_02_01_m1_f1h_u1_2_2_005", "f1_71_02_01_m1_f1h_u1_2_2_007", "f1_71_02_01_m1_f1h_u1_2_2_009", "f1_71_02_01_m1_f1h_u1_2_2_018", "f1_71_02_01_m1_f1h_u1_2_3_001", "f1_71_02_01_m1_f1h_u1_2_3_002", "f1_71_02_01_m1_f1h_u1_2_3_003", "f1_71_02_01_m1_f1h_u1_2_3_004", "f1_71_02_01_m1_f1h_u1_2_3_005", "f1_71_02_01_m1_f1h_u1_2_3_006", "f1_71_02_01_m1_f1h_u1_2_3_007", "f1_71_02_01_m1_f1h_u1_2_3_008", "f1_71_02_01_m1_f1h_u1_2_3_009", "f1_71_02_01_m1_f1h_u1_2_3_012", "f1_71_02_01_m1_f1h_u1_2_3_015", "f1_71_02_01_m1_f1h_u1_2_3_019", "f1_71_02_01_m1_f1h_u1_2_3_020", "f1_71_02_01_m1_f1i_u2_1_2_003", "f1_71_02_01_m1_f1i_u2_1_2_004", "f1_71_02_01_m1_f1i_u2_1_2_006", "f1_71_02_01_m1_f1i_u2_1_2_010", "f1_71_02_01_m1_f1i_u2_1_2_012", "f1_71_02_01_m1_f1i_u2_1_2_013", "f1_71_02_01_m1_f1i_u2_1_3_003", "f1_71_02_01_m1_f1i_u2_1_3_004", "f1_71_02_01_m1_f1i_u2_1_3_005", "f1_71_02_01_m1_f1i_u2_1_3_009", "f1_71_02_01_m1_f1j_u1_2_1_005", "f1_71_02_01_m1_f1j_u1_2_1_006", "f1_71_02_01_m1_f1j_u1_2_1_007", "f1_71_02_01_m1_f1j_u1_2_1_008", "f1_71_02_01_m1_f1j_u1_2_1_009", "f1_71_02_01_m1_f1j_u1_2_1_011", "f1_71_02_01_m1_f1j_u1_2_1_012", "f1_71_02_01_m1_f1j_u1_2_1_014", "f1_71_02_01_m1_f1j_u1_2_1_018", "f1_71_02_01_m1_f1j_u1_2_2_002", "f1_71_02_01_m1_f1j_u1_2_2_003", "f1_71_02_01_m1_f1j_u1_2_2_004", "f1_71_02_01_m1_f1j_u1_2_2_005", "f1_71_02_01_m1_f1j_u1_2_2_006", "f1_71_02_01_m1_f1j_u1_2_2_007", "f1_71_02_01_m1_f1j_u1_2_2_008", "f1_71_02_01_m1_f1j_u1_2_2_009", "f1_71_02_01_m1_f1j_u1_2_2_012", "f1_71_02_01_m1_f1j_u1_2_2_013", "f1_71_02_01_m1_f1j_u1_2_2_015", "f1_71_02_01_m1_f1j_u1_2_3_001", "f1_71_02_01_m1_f1j_u1_2_3_003", "f1_71_02_01_m1_f1j_u1_2_3_004", "f1_71_02_01_m1_f1j_u1_2_3_005", "f1_71_02_01_m1_f1j_u1_2_3_006", "f1_71_02_01_m1_f1j_u1_2_3_008", "f1_71_02_01_m1_f1j_u1_2_3_009", "f1_71_02_01_m1_f1j_u1_2_3_012", "f1_71_02_01_m1_f1j_u1_2_3_013", "f1_71_02_01_m1_f1j_u1_2_3_014"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m1_int",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();

})(R,H);
})(REGISTER,H);
