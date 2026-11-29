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
  const T = [];
  const TRI_NAMES = [['A','B','C'],['D','E','F'],['P','Q','R'],['X','Y','Z'],['K','L','M'],['G','H','I'],['S','T','U']];
  const PAIR_TRI = [[['A','B','C'],['D','E','F']],[['A','B','C'],['P','Q','R']],[['P','Q','R'],['X','Y','Z']],[['D','E','F'],['G','H','I']],[['A','B','C'],['K','L','M']]];
  const QUAD_PAIRS = [[['A','B','C','D'],['E','F','G','H']],[['A','B','C','D'],['P','Q','R','S']],[['E','F','G','H'],['P','Q','R','S']],[['A','B','C','D'],['K','L','M','N']]];
  T.push({
    id: 'constr01',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const items = [
          ['선분의 길이를 재어서 옮길 때 사용하는 도구', '컴퍼스', '눈금 없는 자', '각도기', '삼각자', '눈금 있는 자'],
          ['원을 그릴 때 사용하는 작도 도구', '컴퍼스', '눈금 없는 자', '각도기', '삼각자', '분도기'],
          ['주어진 선분을 연장할 때 사용하는 작도 도구', '눈금 없는 자', '컴퍼스', '각도기', '삼각자', '눈금 있는 자'],
          ['두 점을 연결하여 선분이나 직선을 그릴 때 사용하는 작도 도구', '눈금 없는 자', '컴퍼스', '각도기', '삼각자', '분도기'],
          ['눈금 없는 자와 컴퍼스만을 사용하여 도형을 그리는 것', '작도', '합동', '대응', '측정', '제도'],
          ['작도에서 눈금 없는 자와 함께 사용하는 도구', '컴퍼스', '각도기', '삼각자', '눈금 있는 자', '분도기']
        ];
        const it = R.pick(items);
        const ch = H.choices(R, it[1], it.slice(2));
        return {
          question: `다음은 작도에 대한 설명입니다. 설명에 알맞은 것을 고르세요.\n${it[0]}`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${it[0]}${H.josa(it[0], '은는')} ${it[1]}이다.`
        };
      }
      if (mode === 1) {
        const rightPool = [
          '작도란 눈금 없는 자와 컴퍼스만을 사용하여 도형을 그리는 것이다.',
          '작도에서 눈금 없는 자는 두 점을 연결하여 선분을 그릴 때 사용한다.',
          '작도에서 눈금 없는 자는 주어진 선분을 연장할 때 사용한다.',
          '작도에서 컴퍼스는 원을 그릴 때 사용한다.',
          '작도에서 컴퍼스는 주어진 선분의 길이를 재어서 옮길 때 사용한다.',
          '길이가 같은 선분의 작도에서 선분의 길이를 잴 때 컴퍼스를 사용한다.'
        ];
        const wrongPool = [
          '작도에서는 각도기를 사용하여 각의 크기를 잰다.',
          '작도에서 선분의 길이를 잴 때 눈금 있는 자를 사용한다.',
          '작도에서 원을 그릴 때 눈금 없는 자를 사용한다.',
          '작도에서 두 점을 이을 때 컴퍼스를 사용한다.',
          '작도에서 선분을 연장할 때 컴퍼스를 사용한다.',
          '작도란 눈금 있는 자와 각도기만을 사용하여 도형을 그리는 것이다.',
          '작도에서 각의 크기를 옮길 때 각도기를 사용한다.'
        ];
        const cor = R.pick(rightPool);
        const wr = R.sample(wrongPool, 4);
        const ch = H.choices(R, cor, wr);
        return {
          question: '작도에 대한 설명으로 옳은 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: `작도는 눈금 없는 자와 컴퍼스만을 사용하여 도형을 그리는 것이다. 따라서 옳은 것은 '${cor}'이다.`
        };
      }
      if (mode === 2) {
        const rightPool = [
          '눈금 없는 자는 두 점을 연결하여 직선을 그릴 때 사용한다.',
          '눈금 없는 자는 주어진 선분을 연장할 때 사용한다.',
          '컴퍼스는 원을 그릴 때 사용한다.',
          '컴퍼스는 주어진 선분의 길이를 재어 다른 직선 위로 옮길 때 사용한다.',
          '작도할 때에는 눈금 없는 자와 컴퍼스만 사용한다.'
        ];
        const wrongPool = [
          '컴퍼스는 선분을 연장할 때 사용한다.',
          '눈금 없는 자로 선분의 길이를 재어 옮긴다.',
          '작도할 때 크기가 같은 각은 각도기로 그린다.',
          '컴퍼스는 두 점을 잇는 직선을 그을 때 사용한다.',
          '눈금 없는 자는 원을 그릴 때 사용한다.'
        ];
        const cor = R.pick(wrongPool);
        const wr = R.sample(rightPool, 4);
        const ch = H.choices(R, cor, wr);
        return {
          question: '작도 도구의 쓰임에 대한 설명으로 옳지 않은 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: `선분의 길이를 재거나 원을 그릴 때는 컴퍼스를 사용하고, 두 점을 잇거나 선분을 연장할 때는 눈금 없는 자를 사용한다. 따라서 옳지 않은 것은 '${cor}'이다.`
        };
      }
      const pairs = [
        ['작도', '컴퍼스', '(가)란 눈금 없는 자와 컴퍼스만을 사용하여 도형을 그리는 것이고, 선분의 길이를 옮길 때는 (나)를 사용한다.'],
        ['컴퍼스', '눈금 없는 자', '눈금 없는 자와 (가)만을 사용하여 도형을 그리는 것을 작도라 하고, 선분을 연장할 때는 (나)를 사용한다.'],
        ['작도', '눈금 없는 자', '눈금 없는 자와 컴퍼스만을 사용하여 도형을 그리는 것을 (가)라 하고, 두 점을 연결할 때는 (나)를 사용한다.'],
        ['컴퍼스', '작도', '작도에서 원을 그릴 때는 (가)를 사용하고, 눈금 없는 자와 컴퍼스만으로 도형을 그리는 것을 (나)라 한다.']
      ];
      const p = R.pick(pairs);
      const cor = `(가) ${p[0]}, (나) ${p[1]}`;
      const wr = [
        `(가) ${p[1]}, (나) ${p[0]}`,
        '(가) 작도, (나) 각도기',
        '(가) 각도기, (나) 컴퍼스',
        '(가) 삼각자, (나) 눈금 없는 자',
        '(가) 측정, (나) 컴퍼스'
      ];
      const ch = H.choices(R, cor, wr);
      return {
        question: `다음 설명에서 (가), (나)에 알맞은 말을 차례대로 짝지은 것을 고르세요.\n${p[2]}`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `(가)에 알맞은 말은 ${p[0]}이고, (나)에 알맞은 말은 ${p[1]}이다.`
      };
    }
  });
  ;
  ;
  ;
  T.push({
    id: 'constr05',
    gen(R) {
      const [A, B, C] = R.pick(TRI_NAMES);
      const mode = R.int(0, 2);
      if (mode === 0) {
        const c = R.int(5, 14);
        const a = R.int(6, 15);
        const b = R.int(Math.abs(a - c) + 2, Math.min(a + c - 2, 16));
        const askIdx = R.int(0, 2);
        const vNames = [A, B, C];
        const oppLens = [a, b, c];
        const askV = vNames[askIdx];
        const ans = oppLens[askIdx];
        const oppSideName = askIdx === 0 ? `${B}${C}` : askIdx === 1 ? `${A}${C}` : `${A}${B}`;
        const fig = {
          tool: 'drawTriangle',
          input: {
            vertices: [{ name: A, x: 135, y: 55 }, { name: B, x: 70, y: 155 }, { name: C, x: 205, y: 155 }],
            edges: [
              { from: A, to: B, label: `${c} cm` },
              { from: B, to: C, label: `${a} cm` },
              { from: A, to: C, label: `${b} cm` }
            ],
            labels: [A, B, C]
          }
        };
        return {
          question: `다음 그림과 같은 삼각형 $${A}${B}${C}$에서 각 $${askV}$의 대변의 길이는 몇 cm인지 구하세요.`,
          figure: fig,
          answer: ans,
          solution: `삼각형 $${A}${B}${C}$에서 각 $${askV}$의 대변은 선분 $${oppSideName}$이므로 그 길이는 $${ans}$ cm이다.`
        };
      }
      if (mode === 1) {
        const angA = R.int(35, 85);
        const angB = R.int(35, 180 - angA - 30);
        const angC = 180 - angA - angB;
        const sideLen = R.int(5, 15);
        const askIdx = R.int(0, 2);
        const sideNames = [`${B}${C}`, `${A}${C}`, `${A}${B}`];
        const vNames = [A, B, C];
        const angs = [angA, angB, angC];
        const hideThird = R.int(0, 1) === 1;
        const shownAngs = [];
        for (let i = 0; i < 3; i++) {
          if (hideThird && i === askIdx) continue;
          const from = i === 0 ? B : i === 1 ? A : A;
          const to = i === 0 ? C : i === 1 ? C : B;
          shownAngs.push({ vertex: vNames[i], from, to, label: `${angs[i]}°`, radius: 18, labelDistance: 32 });
        }
        const fig = {
          tool: 'drawTriangle',
          input: {
            vertices: [{ name: A, x: 130, y: 55 }, { name: B, x: 65, y: 155 }, { name: C, x: 205, y: 155 }],
            edges: [{ from: B, to: C, label: `${sideLen} cm` }],
            angles: shownAngs,
            labels: [A, B, C]
          }
        };
        const ans = angs[askIdx];
        const solText = hideThird
          ? `선분 $${sideNames[askIdx]}$의 대각은 각 $${vNames[askIdx]}$이므로 그 크기는 $180 - (${angs[(askIdx + 1) % 3]} + ${angs[(askIdx + 2) % 3]}) = ${ans}$도이다.`
          : `선분 $${sideNames[askIdx]}$의 대각은 각 $${vNames[askIdx]}$이므로 그 크기는 $${ans}$도이다.`;
        return {
          question: `다음 그림과 같은 삼각형 $${A}${B}${C}$에서 선분 $${sideNames[askIdx]}$의 대각의 크기는 몇 도인지 구하세요.`,
          figure: fig,
          answer: ans,
          solution: solText
        };
      }
      const i1 = R.int(0, 2);
      const i2 = R.int(0, 2);
      const vNames = [A, B, C];
      const sNames = [`${B}${C}`, `${A}${C}`, `${A}${B}`];
      const askAngle = vNames[i1];
      const ansSide = sNames[i1];
      const askSide = sNames[i2];
      const ansAngle = vNames[i2];
      const cor = `선분 $${ansSide}$, 각 $${ansAngle}$`;
      const wr = [];
      for (let p = 0; p < 3; p++) {
        for (let q = 0; q < 3; q++) {
          if (p === i1 && q === i2) continue;
          wr.push(`선분 $${sNames[p]}$, 각 $${vNames[q]}$`);
        }
      }
      const ch = H.choices(R, cor, wr);
      const fig = {
        tool: 'drawTriangle',
        input: {
          vertices: [{ name: A, x: 135, y: 55 }, { name: B, x: 70, y: 155 }, { name: C, x: 200, y: 155 }],
          labels: [A, B, C]
        }
      };
      return {
        question: `다음 그림의 삼각형 $${A}${B}${C}$에서 각 $${askAngle}$의 대변과 선분 $${askSide}$의 대각을 차례대로 바르게 짝지은 것을 고르세요.`,
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: `각 $${askAngle}$와 마주 보는 대변은 선분 $${ansSide}$이고, 선분 $${askSide}$와 마주 보는 대각은 각 $${ansAngle}$이다.`
      };
    }
  });
  T.push({
    id: 'constr06',
    gen(R) {
      const askValid = R.int(0, 1) === 1;
      const makeValid = () => {
        const a = R.int(3, 12);
        const b = R.int(a, 14);
        const c = R.int(b, a + b - 1);
        return [a, b, c];
      };
      const makeInvalid = () => {
        const a = R.int(2, 10);
        const b = R.int(a, 12);
        const c = a + b + R.int(0, 4);
        return [a, b, c];
      };
      const fmt = (arr) => `$${arr[0]}$ cm, $${arr[1]}$ cm, $${arr[2]}$ cm`;
      if (askValid) {
        const corArr = makeValid();
        const cor = fmt(corArr);
        const wr = [];
        while (wr.length < 8) {
          const w = fmt(makeInvalid());
          if (!wr.includes(w)) wr.push(w);
        }
        const ch = H.choices(R, cor, wr);
        return {
          question: '다음 중 삼각형의 세 변의 길이가 될 수 있는 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: `삼각형에서 가장 긴 변의 길이는 나머지 두 변의 길이의 합보다 작아야 한다. ${cor}에서는 $${corArr[0]} + ${corArr[1]} > ${corArr[2]}$이므로 삼각형을 만들 수 있다.`
        };
      }
      const corArr = makeInvalid();
      const cor = fmt(corArr);
      const wr = [];
      while (wr.length < 8) {
        const w = fmt(makeValid());
        if (!wr.includes(w)) wr.push(w);
      }
      const ch = H.choices(R, cor, wr);
      return {
        question: '다음 중 세 선분의 길이로 삼각형을 만들 수 없는 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: `삼각형에서 가장 긴 변의 길이는 나머지 두 변의 길이의 합보다 작아야 한다. ${cor}에서는 $${corArr[0]} + ${corArr[1]} \\le ${corArr[2]}$이므로 삼각형을 만들 수 없다.`
      };
    }
  });
  ;
  ;
  ;
  T.push({
    id: 'constr10',
    gen(R) {
      const [A, B, C] = R.pick(TRI_NAMES);
      const makeUnique = () => {
        const t = R.int(0, 2);
        if (t === 0) {
          const a = R.int(4, 9);
          const b = R.int(a, 10);
          const c = R.int(b, a + b - 1);
          return `선분 $${A}${B} = ${a}$ cm, 선분 $${B}${C} = ${b}$ cm, 선분 $${C}${A} = ${c}$ cm`;
        }
        if (t === 1) {
          const a = R.int(4, 11);
          const b = R.int(4, 11);
          const ang = R.int(3, 13) * 10;
          const k = R.int(0, 2);
          if (k === 0) return `선분 $${A}${B} = ${a}$ cm, 선분 $${B}${C} = ${b}$ cm, 각 $${B} = ${ang}$도`;
          if (k === 1) return `선분 $${A}${B} = ${a}$ cm, 선분 $${C}${A} = ${b}$ cm, 각 $${A} = ${ang}$도`;
          return `선분 $${B}${C} = ${a}$ cm, 선분 $${C}${A} = ${b}$ cm, 각 $${C} = ${ang}$도`;
        }
        const s = R.int(4, 12);
        const ang1 = R.int(25, 75);
        const ang2 = R.int(25, 85);
        const k = R.int(0, 2);
        if (k === 0) return `선분 $${A}${B} = ${s}$ cm, 각 $${A} = ${ang1}$도, 각 $${B} = ${ang2}$도`;
        if (k === 1) return `선분 $${B}${C} = ${s}$ cm, 각 $${B} = ${ang1}$도, 각 $${C} = ${ang2}$도`;
        return `선분 $${C}${A} = ${s}$ cm, 각 $${A} = ${ang1}$도, 각 $${C} = ${ang2}$도`;
      };
      const makeNonUnique = () => {
        const t = R.int(0, 3);
        if (t === 0) {
          const a = R.int(3, 8);
          const b = R.int(3, 8);
          const c = a + b + R.int(0, 3);
          return `선분 $${A}${B} = ${a}$ cm, 선분 $${B}${C} = ${b}$ cm, 선분 $${C}${A} = ${c}$ cm`;
        }
        if (t === 1) {
          const a = R.int(4, 10);
          const b = R.int(4, 10);
          const ang = R.int(3, 11) * 10;
          const k = R.int(0, 2);
          if (k === 0) return `선분 $${A}${B} = ${a}$ cm, 선분 $${B}${C} = ${b}$ cm, 각 $${C} = ${ang}$도`;
          if (k === 1) return `선분 $${A}${B} = ${a}$ cm, 선분 $${C}${A} = ${b}$ cm, 각 $${C} = ${ang}$도`;
          return `선분 $${B}${C} = ${a}$ cm, 선분 $${C}${A} = ${b}$ cm, 각 $${A} = ${ang}$도`;
        }
        if (t === 2) {
          const a1 = R.int(3, 8) * 10;
          const a2 = R.int(3, Math.floor((160 - a1) / 10)) * 10;
          const a3 = 180 - a1 - a2;
          return `각 $${A} = ${a1}$도, 각 $${B} = ${a2}$도, 각 $${C} = ${a3}$도`;
        }
        const s = R.int(4, 10);
        const a1 = R.int(8, 11) * 10;
        const a2 = 180 - a1 + R.int(0, 3) * 10;
        return `선분 $${B}${C} = ${s}$ cm, 각 $${B} = ${a1}$도, 각 $${C} = ${a2}$도`;
      };
      const askUnique = R.int(0, 1) === 1;
      if (askUnique) {
        const cor = makeUnique();
        const wr = [];
        while (wr.length < 6) {
          const w = makeNonUnique();
          if (!wr.includes(w)) wr.push(w);
        }
        const ch = H.choices(R, cor, wr);
        return {
          question: `다음 중 삼각형 $${A}${B}${C}$가 하나로 정해지는 조건을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `삼각형이 하나로 정해지려면 세 변의 길이(가장 긴 변 < 나머지 두 변의 합), 두 변의 길이와 그 끼인각의 크기, 한 변의 길이와 그 양 끝 각의 크기(두 각의 합 < $180$도) 중 하나가 주어져야 한다. 따라서 하나로 정해지는 것은 '${cor}'이다.`
        };
      }
      const cor = makeNonUnique();
      const wr = [];
      while (wr.length < 6) {
        const w = makeUnique();
        if (!wr.includes(w)) wr.push(w);
      }
      const ch = H.choices(R, cor, wr);
      return {
        question: `다음 중 삼각형 $${A}${B}${C}$가 하나로 정해지지 않는 조건을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `세 각의 크기만 주어지거나, 두 변과 끼인각이 아닌 각이 주어지거나, 가장 긴 변의 길이가 나머지 두 변의 길이의 합 이상이면 삼각형이 하나로 정해지지 않는다. 따라서 하나로 정해지지 않는 것은 '${cor}'이다.`
      };
    }
  });
  ;
  ;
  T.push({
    id: 'constr13',
    gen(R) {
      const mode = R.int(0, 4);
      if (mode === 0) {
        const isQuad = R.int(0, 1) === 1;
        if (isQuad) {
          const [[A, B, C, D], [E, F, G, Hpt]] = R.pick(QUAD_PAIRS);
          const q1 = [A, B, C, D];
          const q2 = [E, F, G, Hpt];
          const idx = R.int(0, 3);
          const askV = R.int(0, 1) === 0;
          const fig = {
            tool: 'drawGeometryScene',
            input: {
              points: {
                [A]: { x: 45, y: 65 }, [B]: { x: 35, y: 145 }, [C]: { x: 115, y: 145 }, [D]: { x: 105, y: 85 },
                [E]: { x: 165, y: 65 }, [F]: { x: 155, y: 145 }, [G]: { x: 235, y: 145 }, [Hpt]: { x: 225, y: 85 }
              },
              lines: [
                { from: A, to: B }, { from: B, to: C }, { from: C, to: D }, { from: D, to: A },
                { from: E, to: F }, { from: F, to: G }, { from: G, to: Hpt }, { from: Hpt, to: E }
              ],
              labels: [A, B, C, D, E, F, G, Hpt]
            }
          };
          if (askV) {
            const fromLeft = R.int(0, 1) === 0;
            const askPt = fromLeft ? q1[idx] : q2[idx];
            const ansPt = fromLeft ? q2[idx] : q1[idx];
            const pool = (fromLeft ? q2 : q1).concat(fromLeft ? q1 : q2).filter(p => p !== ansPt && p !== askPt);
            const ch = H.choices(R, `점 $${ansPt}$`, pool.map(p => `점 $${p}$`));
            return {
              question: `다음 그림에서 두 사각형 $${A}${B}${C}${D}$와 $${E}${F}${G}${Hpt}$가 합동일 때, 점 $${askPt}$의 대응점을 고르세요.`,
              figure: fig,
              choices: ch.choices,
              answer: ch.answer,
              solution: `두 사각형 $${A}${B}${C}${D}$와 $${E}${F}${G}${Hpt}$가 합동이므로 대응하는 꼭짓점의 순서에 의해 점 $${askPt}$의 대응점은 점 $${ansPt}$이다.`
            };
          }
          const fromLeft = R.int(0, 1) === 0;
          const askAng = fromLeft ? q1[idx] : q2[idx];
          const ansAng = fromLeft ? q2[idx] : q1[idx];
          const pool = (fromLeft ? q2 : q1).concat(fromLeft ? q1 : q2).filter(p => p !== ansAng && p !== askAng);
          const ch = H.choices(R, `각 $${ansAng}$`, pool.map(p => `각 $${p}$`));
          return {
            question: `다음 그림에서 두 사각형 $${A}${B}${C}${D}$와 $${E}${F}${G}${Hpt}$가 합동일 때, 각 $${askAng}$의 대응각을 고르세요.`,
            figure: fig,
            choices: ch.choices,
            answer: ch.answer,
            solution: `두 사각형 $${A}${B}${C}${D}$와 $${E}${F}${G}${Hpt}$가 합동이므로 대응하는 꼭짓점의 순서에 의해 각 $${askAng}$의 대응각은 각 $${ansAng}$이다.`
          };
        }
        const [[A, B, C], [D, E, F]] = R.pick(PAIR_TRI);
        const t1 = [A, B, C], t2 = [D, E, F];
        const idx = R.int(0, 2);
        const askAng = t2[idx], ansAng = t1[idx];
        const pool = [t1[(idx + 1) % 3], t1[(idx + 2) % 3], t2[(idx + 1) % 3], t2[(idx + 2) % 3]];
        const ch = H.choices(R, `각 $${ansAng}$`, pool.map(p => `각 $${p}$`));
        const fig = {
          tool: 'drawGeometryScene',
          input: {
            points: {
              [A]: { x: 55, y: 70 }, [B]: { x: 40, y: 145 }, [C]: { x: 120, y: 145 },
              [D]: { x: 165, y: 145 }, [E]: { x: 155, y: 80 }, [F]: { x: 230, y: 60 }
            },
            lines: [
              { from: A, to: B }, { from: B, to: C }, { from: C, to: A },
              { from: D, to: E }, { from: E, to: F }, { from: F, to: D }
            ],
            labels: [A, B, C, D, E, F]
          }
        };
        return {
          question: `다음 그림에서 삼각형 $${A}${B}${C}$와 삼각형 $${D}${E}${F}$가 합동일 때, 각 $${askAng}$의 대응각을 고르세요.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `삼각형 $${A}${B}${C}$와 삼각형 $${D}${E}${F}$가 합동이므로 대응점의 순서에 따라 각 $${askAng}$의 대응각은 각 $${ansAng}$이다.`
        };
      }
      if (mode === 1) {
        const [[A, B, C], [D, E, F]] = R.pick(PAIR_TRI);
        const angA = R.int(35, 75);
        const angB = R.int(40, 80);
        const angC = 180 - angA - angB;
        const perm = R.int(0, 1) === 0 ? [F, E, D] : [D, E, F];
        const askIdx = R.int(0, 2);
        const askV = perm[askIdx];
        const ans = [angA, angB, angC][askIdx];
        const fig = {
          tool: 'drawGeometryScene',
          input: {
            points: {
              [A]: { x: 65, y: 55 }, [B]: { x: 40, y: 155 }, [C]: { x: 120, y: 155 },
              [perm[0]]: { x: 235, y: 155 }, [perm[1]]: { x: 175, y: 75 }, [perm[2]]: { x: 150, y: 155 }
            },
            lines: [
              { from: A, to: B }, { from: B, to: C }, { from: C, to: A },
              { from: perm[0], to: perm[1] }, { from: perm[1], to: perm[2] }, { from: perm[2], to: perm[0] }
            ],
            angles: [
              { vertex: A, from: B, to: C, label: `${angA}°`, radius: 20, labelDistance: 34 },
              { vertex: B, from: A, to: C, label: `${angB}°`, radius: 18, labelDistance: 32 },
              { vertex: perm[1], from: perm[0], to: perm[2], label: `${angB}°`, radius: 18, labelDistance: 32 }
            ],
            labels: [A, B, C, perm[0], perm[1], perm[2]]
          }
        };
        return {
          question: `다음 그림에서 삼각형 $${A}${B}${C}$와 삼각형 $${perm[0]}$${perm[1]}$${perm[2]}$가 합동일 때, 각 $${askV}$의 크기는 몇 도인지 구하세요.`,
          figure: fig,
          answer: ans,
          solution: `삼각형 $${A}${B}${C}$에서 각 $${C} = 180 - (${angA} + ${angB}) = ${angC}$도이다. 합동인 두 삼각형에서 대응각의 크기는 같으므로 각 $${askV}$의 크기는 각 $${[A, B, C][askIdx]}$의 크기와 같은 $${ans}$도이다.`
        };
      }
      if (mode === 2) {
        const [[A, B, C], [D, E, F]] = R.pick(PAIR_TRI);
        const ab = R.int(5, 12);
        const bc = R.int(3, ab - 1);
        const ang = R.int(50, 85);
        const askBC = R.int(0, 1) === 0;
        const fig = {
          tool: 'drawGeometryScene',
          input: {
            points: {
              [A]: { x: 65, y: 55 }, [B]: { x: 45, y: 155 }, [C]: { x: 115, y: 155 },
              [D]: { x: 175, y: 55 }, [E]: { x: 155, y: 155 }, [F]: { x: 225, y: 155 }
            },
            lines: [
              { from: A, to: B, label: `${ab} cm` }, { from: B, to: C }, { from: C, to: A },
              { from: D, to: E }, { from: E, to: F, label: `${bc} cm` }, { from: F, to: D }
            ],
            angles: [
              { vertex: B, from: A, to: C, label: `${ang}°`, radius: 18, labelDistance: 32 }
            ],
            labels: [A, B, C, D, E, F]
          }
        };
        if (askBC) {
          return {
            question: `다음 그림에서 삼각형 $${A}${B}${C}$와 삼각형 $${D}${E}${F}$가 합동일 때, 선분 $${B}${C}$의 길이는 몇 cm인지 구하세요.`,
            figure: fig,
            answer: bc,
            solution: `합동인 두 도형에서 대응변의 길이는 서로 같으므로 선분 $${B}${C}$의 길이는 대응변인 선분 $${E}${F}$의 길이와 같은 $${bc}$ cm이다.`
          };
        }
        return {
          question: `다음 그림에서 삼각형 $${A}${B}${C}$와 삼각형 $${D}${E}${F}$가 합동일 때, 선분 $${D}${E}$의 길이는 몇 cm인지 구하세요.`,
          figure: fig,
          answer: ab,
          solution: `합동인 두 도형에서 대응변의 길이는 서로 같으므로 선분 $${D}${E}$의 길이는 대응변인 선분 $${A}${B}$의 길이와 같은 $${ab}$ cm이다.`
        };
      }
      if (mode === 3) {
        const [[A, B, C, D], [E, F, G, Hpt]] = R.pick(QUAD_PAIRS);
        const askAngle = R.int(0, 1) === 1;
        if (!askAngle) {
          const ab = R.int(8, 15);
          const bc = R.int(7, 13);
          const da = R.int(4, 9);
          const fig = {
            tool: 'drawGeometryScene',
            input: {
              points: {
                [A]: { x: 50, y: 65 }, [B]: { x: 40, y: 155 }, [C]: { x: 115, y: 155 }, [D]: { x: 95, y: 75 },
                [E]: { x: 225, y: 65 }, [F]: { x: 235, y: 155 }, [G]: { x: 160, y: 155 }, [Hpt]: { x: 180, y: 75 }
              },
              lines: [
                { from: A, to: B, label: `${ab} cm` }, { from: B, to: C }, { from: C, to: D }, { from: D, to: A },
                { from: E, to: F }, { from: F, to: G, label: `${bc} cm` }, { from: G, to: Hpt }, { from: Hpt, to: E, label: `${da} cm` }
              ],
              labels: [A, B, C, D, E, F, G, Hpt]
            }
          };
          return {
            question: `다음 그림에서 사각형 $${A}${B}${C}${D}$와 사각형 $${E}${F}${G}${Hpt}$가 합동일 때, 선분 $${E}${F}$의 길이는 몇 cm인지 구하세요.`,
            figure: fig,
            answer: ab,
            solution: `합동인 두 사각형에서 선분 $${E}${F}$의 대응변은 선분 $${A}${B}$이므로 선분 $${E}${F}$의 길이는 $${ab}$ cm이다.`
          };
        }
        const angD = R.int(95, 125);
        const angB = R.int(65, 85);
        const angF = R.int(75, 95);
        const angH = 360 - angD - angB - angF;
        const fig = {
          tool: 'drawGeometryScene',
          input: {
            points: {
              A: { x: 50, y: 70 }, B: { x: 60, y: 155 }, C: { x: 115, y: 140 }, D: { x: 105, y: 70 },
              E: { x: 155, y: 85 }, F: { x: 155, y: 145 }, G: { x: 225, y: 145 }, H: { x: 210, y: 65 }
            },
            lines: [
              { from: 'A', to: 'B', label: '3 cm' }, { from: 'B', to: 'C' }, { from: 'C', to: 'D' }, { from: 'D', to: 'A', label: '2 cm' },
              { from: 'E', to: 'F' }, { from: 'F', to: 'G', label: '3 cm' }, { from: 'G', to: 'H' }, { from: 'H', to: 'E' }
            ],
            angles: [
              { vertex: 'D', from: 'A', to: 'C', label: `${angD}°`, radius: 16, labelDistance: 28 },
              { vertex: 'B', from: 'A', to: 'C', label: `${angB}°`, radius: 16, labelDistance: 28 },
              { vertex: 'F', from: 'E', to: 'G', label: `${angF}°`, radius: 16, labelDistance: 28 }
            ],
            labels: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
          }
        };
        return {
          question: `다음 그림에서 사각형 $ABCD$와 사각형 $FGHE$가 합동일 때, 각 $H$의 크기는 몇 도인지 구하세요.`,
          figure: fig,
          answer: angH,
          solution: `사각형 $ABCD$와 사각형 $FGHE$가 합동이므로 각 $E$의 크기는 대응각인 각 $D$와 같은 $${angD}$도이고, 각 $G$의 크기는 대응각인 각 $B$와 같은 $${angB}$도이다. 사각형의 네 내각의 크기의 합은 $360$도이므로 각 $H = 360 - (${angF} + ${angB} + ${angD}) = ${angH}$도이다.`
        };
      }
      const rightPool = [
        '합동인 두 도형에서 대응변의 길이는 서로 같다.',
        '합동인 두 도형에서 대응각의 크기는 서로 같다.',
        '합동인 두 도형은 완전히 포개어진다.',
        '합동인 두 도형의 넓이는 항상 같다.',
        '반지름의 길이가 같은 두 원은 항상 합동이다.',
        '한 변의 길이가 같은 두 정삼각형은 항상 합동이다.'
      ];
      const wrongPool = [
        '합동인 두 도형의 대응변의 길이는 다르다.',
        '넓이가 같은 두 삼각형은 항상 합동이다.',
        '둘레의 길이가 같은 두 직사각형은 항상 합동이다.',
        '세 내각의 크기가 각각 같은 두 삼각형은 항상 합동이다.',
        '합동인 두 도형에서 대응각의 크기는 서로 다를 수 있다.'
      ];
      const askRight = R.int(0, 1) === 1;
      if (askRight) {
        const cor = R.pick(rightPool);
        const ch = H.choices(R, cor, R.sample(wrongPool, 4));
        return {
          question: '합동인 도형의 성질에 대한 설명으로 옳은 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: `합동인 두 도형은 모양과 크기가 같아 완전히 포개어지므로 대응변의 길이와 대응각의 크기가 각각 같다. 따라서 옳은 것은 '${cor}'이다.`
        };
      }
      const cor = R.pick(wrongPool);
      const ch = H.choices(R, cor, R.sample(rightPool, 4));
      return {
        question: '합동인 도형의 성질에 대한 설명으로 옳지 않은 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: `합동인 두 도형에서 대응변의 길이와 대응각의 크기는 각각 같고, 넓이나 세 각의 크기만 같다고 해서 항상 합동인 것은 아니다. 따라서 옳지 않은 것은 '${cor}'이다.`
      };
    }
  });
  T.push({
    id: 'constr14',
    gen(R) {
      const [A, B, C] = R.pick(TRI_NAMES);
      const isASA = R.int(0, 1) === 0;
      if (isASA) {
        const angB = R.int(3, 7) * 10;
        const angC = R.int(3, 6) * 10;
        const angA = 180 - angB - angC;
        const s = R.int(5, 13);
        const fig = {
          tool: 'drawTriangle',
          input: {
            vertices: [{ name: A, x: 135, y: 55 }, { name: B, x: 65, y: 155 }, { name: C, x: 205, y: 155 }],
            edges: [{ from: B, to: C, label: `${s} cm` }],
            angles: [
              { vertex: B, from: A, to: C, label: `${angB}°`, radius: 18, labelDistance: 32 },
              { vertex: C, from: A, to: B, label: `${angC}°`, radius: 18, labelDistance: 32 }
            ],
            labels: [A, B, C]
          }
        };
        const cor = R.int(0, 1) === 0
          ? `한 변의 길이가 $${s}$ cm이고 그 양 끝 각의 크기가 $${angB}$도, $${angC}$도인 삼각형`
          : `한 변의 길이가 $${s}$ cm이고 그 변의 한 끝 각이 $${angC}$도, 그 변의 대각이 $${angA}$도인 삼각형`;
        const wr = [
          `한 변의 길이가 $${s + 2}$ cm이고 그 양 끝 각의 크기가 $${angB}$도, $${angC}$도인 삼각형`,
          `세 내각의 크기가 $${angA}$도, $${angB}$도, $${angC}$도인 삼각형`,
          `두 변의 길이가 $${s}$ cm, $${s + 3}$ cm이고 한 각의 크기가 $${angB}$도인 삼각형`,
          `한 변의 길이가 $${s}$ cm이고 그 양 끝 각의 크기가 $${angA}$도, $${angB}$도인 삼각형`,
          `두 변의 길이가 $${s - 1}$ cm, $${s}$ cm이고 끼인각의 크기가 $${angC}$도인 삼각형`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `다음 그림의 삼각형 $${A}${B}${C}$와 합동인 삼각형을 고르세요.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `삼각형 $${A}${B}${C}$의 세 내각의 크기는 $${angA}$도, $${angB}$도, $${angC}$도이고 각 $${B}$와 각 $${C}$ 사이의 변의 길이가 $${s}$ cm이므로 ASA 합동 조건에 의해 합동인 것은 '${cor}'이다.`
        };
      }
      const s1 = R.int(5, 11);
      const s2 = R.int(s1 + 2, 15);
      const ang = R.int(3, 8) * 10;
      const fig = {
        tool: 'drawTriangle',
        input: {
          vertices: [{ name: A, x: 140, y: 55 }, { name: B, x: 65, y: 155 }, { name: C, x: 195, y: 155 }],
          edges: [
            { from: A, to: B, label: `${s2} cm` },
            { from: A, to: C, label: `${s1} cm` }
          ],
          angles: [
            { vertex: A, from: B, to: C, label: `${ang}°`, radius: 18, labelDistance: 32 }
          ],
          labels: [A, B, C]
        }
      };
      const cor = `두 변의 길이가 $${s1}$ cm, $${s2}$ cm이고 그 끼인각의 크기가 $${ang}$도인 삼각형`;
      const wr = [
        `두 변의 길이가 $${s1}$ cm, $${s2}$ cm이고 끼인각이 아닌 한 각의 크기가 $${ang}$도인 삼각형`,
        `세 변의 길이가 $${s1}$ cm, $${s2}$ cm, $${s2 + 1}$ cm인 삼각형`,
        `두 변의 길이가 $${s1}$ cm, $${s2 + 2}$ cm이고 그 끼인각의 크기가 $${ang}$도인 삼각형`,
        `한 변의 길이가 $${s2}$ cm이고 그 양 끝 각의 크기가 $${ang}$도, $${180 - 2 * Math.min(ang, 70)}$도인 삼각형`,
        `두 변의 길이가 $${s1}$ cm, $${s2}$ cm이고 그 끼인각의 크기가 $${ang + 10}$도인 삼각형`
      ];
      const ch = H.choices(R, cor, wr);
      return {
        question: `다음 그림의 삼각형 $${A}${B}${C}$와 합동인 삼각형을 고르세요.`,
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: `두 변의 길이가 각각 $${s1}$ cm, $${s2}$ cm이고 그 끼인각의 크기가 $${ang}$도이므로 SAS 합동 조건에 의해 합동인 것은 '${cor}'이다.`
      };
    }
  });
  ;
  T.push({
    id: 'constr16',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const [[A, B, C], [D, E, F]] = R.pick(PAIR_TRI);
        const s1 = R.int(4, 9), s2 = R.int(s1 + 1, 12), s3 = R.int(s2 + 1, s1 + s2 - 1);
        const t2 = R.pick([[D, E, F], [E, D, F], [F, E, D]]);
        const fig = {
          tool: 'drawGeometryScene',
          input: {
            points: { [A]: { x: 55, y: 55 }, [B]: { x: 35, y: 150 }, [C]: { x: 115, y: 150 }, [t2[0]]: { x: 225, y: 65 }, [t2[1]]: { x: 185, y: 155 }, [t2[2]]: { x: 145, y: 80 } },
            lines: [
              { from: A, to: B, label: `${s1} cm` }, { from: B, to: C, label: `${s2} cm` }, { from: C, to: A, label: `${s3} cm` },
              { from: t2[0], to: t2[1], label: `${s1} cm` }, { from: t2[1], to: t2[2], label: `${s2} cm` }, { from: t2[2], to: t2[0], label: `${s3} cm` }
            ],
            labels: [A, B, C, t2[0], t2[1], t2[2]]
          }
        };
        const cor = `삼각형 $${A}${B}${C}$와 삼각형 $${t2[0]}${t2[1]}${t2[2]}$, SSS 합동`;
        const wr = [
          `삼각형 $${A}${B}${C}$와 삼각형 $${t2[0]}${t2[2]}${t2[1]}$, SSS 합동`,
          `삼각형 $${A}${B}${C}$와 삼각형 $${t2[1]}${t2[0]}${t2[2]}$, SSS 합동`,
          `삼각형 $${A}${B}${C}$와 삼각형 $${t2[0]}${t2[1]}${t2[2]}$, SAS 합동`,
          `삼각형 $${A}${B}${C}$와 삼각형 $${t2[0]}${t2[1]}${t2[2]}$, ASA 합동`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: '다음 그림과 같은 두 삼각형이 합동일 때, 대응점의 순서에 맞게 합동인 두 삼각형과 합동 조건을 바르게 짝지은 것을 고르세요.',
          figure: fig, choices: ch.choices, answer: ch.answer,
          solution: `선분 $${A}${B}$ = 선분 $${t2[0]}${t2[1]} = ${s1}$ cm, 선분 $${B}${C}$ = 선분 $${t2[1]}${t2[2]} = ${s2}$ cm, 선분 $${C}${A}$ = 선분 $${t2[2]}${t2[0]} = ${s3}$ cm이므로 삼각형 $${A}${B}${C}$와 삼각형 $${t2[0]}${t2[1]}${t2[2]}$는 SSS 합동이다.`
        };
      }
      if (mode === 1) {
        const [[A, B, C], [D, E, F]] = R.pick(PAIR_TRI);
        const s1 = R.int(3, 8), s2 = R.int(s1 + 1, 11), s3 = R.int(s2 + 1, s1 + s2 - 1);
        const fig = {
          tool: 'drawGeometryScene',
          input: {
            points: { [A]: { x: 45, y: 55 }, [B]: { x: 60, y: 145 }, [C]: { x: 125, y: 145 }, [D]: { x: 235, y: 75 }, [E]: { x: 195, y: 150 }, [F]: { x: 150, y: 95 } },
            lines: [
              { from: A, to: B, label: `${s1} cm` }, { from: B, to: C, label: `${s2} cm` }, { from: C, to: A, label: `${s3} cm` },
              { from: D, to: E, label: `${s1} cm` }, { from: E, to: F, label: `${s2} cm` }, { from: F, to: D, label: `${s3} cm` }
            ],
            labels: [A, B, C, D, E, F]
          }
        };
        const cor = `(가) 선분 $${D}${E}$, (나) 선분 $${F}${D}$, (다) 삼각형 $${D}${E}${F}$, (라) SSS`;
        const wr = [
          `(가) 선분 $${E}${F}$, (나) 선분 $${F}${D}$, (다) 삼각형 $${D}${E}${F}$, (라) SSS`,
          `(가) 선분 $${D}${E}$, (나) 선분 $${F}${D}$, (다) 삼각형 $${E}${D}${F}$, (라) SSS`,
          `(가) 선분 $${D}${E}$, (나) 선분 $${F}${D}$, (다) 삼각형 $${D}${E}${F}$, (라) SAS`,
          `(가) 선분 $${F}${D}$, (나) 선분 $${D}${E}$, (다) 삼각형 $${F}${E}${D}$, (라) ASA`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `다음 그림의 두 삼각형이 합동일 때, (가)~(라)에 알맞은 것을 차례대로 짝지은 것을 고르세요.\n선분 $${A}${B}$ = (가), 선분 $${B}${C}$ = 선분 $${E}${F}$, 선분 $${C}${A}$ = (나)\n따라서 삼각형 $${A}${B}${C}$와 (다)는 서로 합동이다((라) 합동).`,
          figure: fig, choices: ch.choices, answer: ch.answer,
          solution: `대응하는 세 변의 길이가 각각 같으므로 선분 $${A}${B}$ = 선분 $${D}${E}$, 선분 $${C}${A}$ = 선분 $${F}${D}$이고 삼각형 $${A}${B}${C}$와 삼각형 $${D}${E}${F}$는 SSS 합동이다.`
        };
      }
      const [A, B, C, D] = R.pick([['A','B','C','D'],['P','Q','R','S'],['E','F','G','H']]);
      const fig = {
        tool: 'drawGeometryScene',
        input: {
          points: { [A]: { x: 115, y: 45 }, [B]: { x: 65, y: 110 }, [C]: { x: 115, y: 175 }, [D]: { x: 205, y: 110 } },
          lines: [
            { from: A, to: B, ticks: 1 }, { from: C, to: B, ticks: 1 },
            { from: A, to: D, ticks: 2 }, { from: C, to: D, ticks: 2 }, { from: B, to: D }
          ],
          labels: [A, B, C, D]
        }
      };
      const cor = `(가) 선분 $${C}${B}$, (나) 선분 $${C}${D}$, (다) 선분 $${B}${D}$, (라) SSS`;
      const wr = [
        `(가) 선분 $${C}${D}$, (나) 선분 $${C}${B}$, (다) 선분 $${B}${D}$, (라) SSS`,
        `(가) 선분 $${C}${B}$, (나) 선분 $${C}${D}$, (다) 선분 $${B}${D}$, (라) SAS`,
        `(가) 선분 $${B}${D}$, (나) 선분 $${C}${D}$, (다) 선분 $${C}${B}$, (라) SSS`,
        `(가) 선분 $${C}${B}$, (나) 선분 $${C}${D}$, (다) 선분 $${A}${C}$, (라) ASA`
      ];
      const ch = H.choices(R, cor, wr);
      return {
        question: `다음은 사각형 $${A}${B}${C}${D}$에서 선분 $${A}${B}$ = 선분 $${C}${B}$, 선분 $${A}${D}$ = 선분 $${C}${D}$일 때, 삼각형 $${A}${B}${D}$와 삼각형 $${C}${B}${D}$가 합동임을 설명한 것입니다. (가)~(라)에 알맞은 것을 차례대로 짝지은 것을 고르세요.\n삼각형 $${A}${B}${D}$와 삼각형 $${C}${B}${D}$에서\n선분 $${A}${B}$ = (가), 선분 $${A}${D}$ = (나), (다)는 공통이므로\n삼각형 $${A}${B}${D}$와 삼각형 $${C}${B}${D}$는 합동이다((라) 합동).`,
        figure: fig, choices: ch.choices, answer: ch.answer,
        solution: `선분 $${A}${B}$ = 선분 $${C}${B}$, 선분 $${A}${D}$ = 선분 $${C}${D}$이고 선분 $${B}${D}$는 공통이므로 대응하는 세 변의 길이가 각각 같아 SSS 합동이다.`
      };
    }
  });
  T.push({
    id: 'constr17',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const [[A, B, C], [D, E, F]] = R.pick(PAIR_TRI);
        const s1 = R.int(4, 10), s2 = R.int(s1 + 1, 13), ang = R.int(4, 8) * 10;
        const fig = {
          tool: 'drawGeometryScene',
          input: {
            points: { [A]: { x: 75, y: 55 }, [B]: { x: 35, y: 150 }, [C]: { x: 115, y: 150 }, [F]: { x: 185, y: 55 }, [D]: { x: 155, y: 150 }, [E]: { x: 235, y: 150 } },
            lines: [
              { from: A, to: B, label: `${s2} cm` }, { from: A, to: C, label: `${s1} cm` }, { from: B, to: C },
              { from: D, to: E, label: `${s2} cm` }, { from: D, to: F, label: `${s1} cm` }, { from: E, to: F }
            ],
            angles: [
              { vertex: A, from: B, to: C, label: `${ang}°`, radius: 18, labelDistance: 32 },
              { vertex: D, from: F, to: E, label: `${ang}°`, radius: 18, labelDistance: 32 }
            ],
            labels: [A, B, C, D, E, F]
          }
        };
        const cor = `삼각형 $${A}${B}${C}$와 삼각형 $${D}${E}${F}$, SAS 합동`;
        const wr = [
          `삼각형 $${A}${B}${C}$와 삼각형 $${D}${F}${E}$, SAS 합동`,
          `삼각형 $${A}${B}${C}$와 삼각형 $${F}${D}${E}$, SAS 합동`,
          `삼각형 $${A}${B}${C}$와 삼각형 $${D}${E}${F}$, SSS 합동`,
          `삼각형 $${A}${B}${C}$와 삼각형 $${D}${E}${F}$, ASA 합동`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: '다음 그림과 같은 두 삼각형이 합동일 때, 대응점의 순서에 맞게 합동인 두 삼각형과 합동 조건을 바르게 짝지은 것을 고르세요.',
          figure: fig, choices: ch.choices, answer: ch.answer,
          solution: `선분 $${A}${B}$ = 선분 $${D}${E} = ${s2}$ cm, 선분 $${A}${C}$ = 선분 $${D}${F} = ${s1}$ cm이고 끼인각인 각 $${A}$ = 각 $${D} = ${ang}$도이므로 삼각형 $${A}${B}${C}$와 삼각형 $${D}${E}${F}$는 SAS 합동이다.`
        };
      }
      if (mode === 1) {
        const [[A, B, C], [D, E, F]] = R.pick(PAIR_TRI);
        const s1 = R.int(4, 9), s2 = R.int(11, 16), ang = R.int(20, 45);
        const fig = {
          tool: 'drawGeometryScene',
          input: {
            points: { [A]: { x: 65, y: 105 }, [B]: { x: 30, y: 135 }, [C]: { x: 125, y: 135 }, [D]: { x: 205, y: 75 }, [E]: { x: 245, y: 75 }, [F]: { x: 155, y: 140 } },
            lines: [
              { from: A, to: B, label: `${s1} cm` }, { from: B, to: C, label: `${s2} cm` }, { from: C, to: A },
              { from: D, to: E, label: `${s1} cm` }, { from: E, to: F, label: `${s2} cm` }, { from: F, to: D }
            ],
            angles: [
              { vertex: B, from: A, to: C, label: `${ang}°`, radius: 20, labelDistance: 34 },
              { vertex: E, from: D, to: F, label: `${ang}°`, radius: 20, labelDistance: 34 }
            ],
            labels: [A, B, C, D, E, F]
          }
        };
        const cor = `(가) 선분 $${A}${B}$, (나) 각 $${E}$, (다) 선분 $${F}${E}$, (라) 삼각형 $${D}${E}${F}$`;
        const wr = [
          `(가) 선분 $${A}${C}$, (나) 각 $${E}$, (다) 선분 $${F}${E}$, (라) 삼각형 $${D}${E}${F}$`,
          `(가) 선분 $${A}${B}$, (나) 각 $${D}$, (다) 선분 $${F}${D}$, (라) 삼각형 $${E}${D}${F}$`,
          `(가) 선분 $${A}${B}$, (나) 각 $${E}$, (다) 선분 $${D}${F}$, (라) 삼각형 $${D}${F}${E}$`,
          `(가) 선분 $${B}${C}$, (나) 각 $${F}$, (다) 선분 $${F}${E}$, (라) 삼각형 $${F}${E}${D}$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `다음 그림의 두 삼각형이 SAS 합동일 때, (가)~(라)에 알맞은 것을 차례대로 짝지은 것을 고르세요.\n(가) = 선분 $${D}${E}$, 각 $${B}$ = (나), 선분 $${C}${B}$ = (다)\n따라서 삼각형 $${A}${B}${C}$와 (라)는 서로 합동이다.`,
          figure: fig, choices: ch.choices, answer: ch.answer,
          solution: `선분 $${A}${B}$ = 선분 $${D}${E} = ${s1}$ cm, 각 $${B}$ = 각 $${E} = ${ang}$도, 선분 $${C}${B}$ = 선분 $${F}${E} = ${s2}$ cm이므로 삼각형 $${A}${B}${C}$와 삼각형 $${D}${E}${F}$는 SAS 합동이다.`
        };
      }
      const [A, B, C, D] = R.pick([['A','B','C','D'],['P','Q','R','S'],['E','F','G','H']]);
      const O = 'O';
      const fig = {
        tool: 'drawIntersectingLines',
        input: {
          points: { [A]: { x: 70, y: 55 }, [B]: { x: 60, y: 155 }, [O]: { x: 135, y: 105 }, [C]: { x: 200, y: 155 }, [D]: { x: 210, y: 55 } },
          lines: [
            { from: A, to: B }, { from: C, to: D },
            { from: A, to: O, ticks: 1 }, { from: O, to: C, ticks: 1 },
            { from: B, to: O, ticks: 2 }, { from: O, to: D, ticks: 2 }
          ],
          labels: [A, B, C, D, O]
        }
      };
      const cor = `(가) 선분 $${O}${D}$, (나) 각 $${C}${O}${D}$, (다) SAS`;
      const wr = [
        `(가) 선분 $${O}${C}$, (나) 각 $${C}${O}${D}$, (다) SAS`,
        `(가) 선분 $${O}${D}$, (나) 각 $${O}${C}${D}$, (다) SAS`,
        `(가) 선분 $${O}${D}$, (나) 각 $${C}${O}${D}$, (다) ASA`,
        `(가) 선분 $${C}${D}$, (나) 각 $${C}${O}${D}$, (다) SSS`
      ];
      const ch = H.choices(R, cor, wr);
      return {
        question: `다음은 선분 $${A}${C}$와 선분 $${B}${D}$의 교점을 $${O}$라 할 때, 선분 $${O}${A}$ = 선분 $${O}${C}$, 선분 $${O}${B}$ = 선분 $${O}${D}$이면 삼각형 $${O}${A}${B}$와 삼각형 $${O}${C}${D}$가 합동임을 보이는 과정입니다. (가), (나), (다)에 알맞은 것을 차례대로 짝지은 것을 고르세요.\n삼각형 $${O}${A}${B}$와 삼각형 $${O}${C}${D}$에서\n선분 $${O}${A}$ = 선분 $${O}${C}$, 선분 $${O}${B}$ = (가),\n각 $${A}${O}${B}$ = (나) (맞꼭지각)\n따라서 삼각형 $${O}${A}${B}$와 삼각형 $${O}${C}${D}$는 합동이다((다) 합동).`,
        figure: fig, choices: ch.choices, answer: ch.answer,
        solution: `선분 $${O}${A}$ = 선분 $${O}${C}$, 선분 $${O}${B}$ = 선분 $${O}${D}$이고 맞꼭지각의 크기는 같으므로 각 $${A}${O}${B}$ = 각 $${C}${O}${D}$이다. 따라서 두 변의 길이와 그 끼인각의 크기가 각각 같으므로 SAS 합동이다.`
      };
    }
  });
  ;
  ;
  ;
  return {
    unit: 'm1_constr',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));
})(FIX);
})(REGISTER, H);

