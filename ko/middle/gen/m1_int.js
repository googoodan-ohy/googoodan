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

