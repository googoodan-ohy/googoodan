// ---- w631
if(!CALLS['w631']){CALLS['w631']=1;try{
REGISTER((function (H) {
  // FIXQ: 수식 밖 분수·\, 간격·=$ 꼴 보정 (검증 병렬 B)
  function FIXQ(q) {
    const fx = s => {
      if (typeof s !== 'string') return s;
      s = s.replace(/\\,\\text\{ ?/g, '\\text{ ').replace(/\\,/g, ' ').replace(/\\;/g, ' ').replace(/\\!/g, '');
      s = s.replace(/=\$ (\d*(?:\\frac\{\d+\}\{\d+\})?)/g, '= $1$');
      const p = s.split('$');
      if (p.length % 2 === 1) for (let i = 0; i < p.length; i += 2) p[i] = p[i].replace(/(\d*\\frac\{\d+\}\{\d+\})/g, '$$$1$$');
      return p.join('$');
    };
    q.question = fx(q.question); q.solution = fx(q.solution);
    if (q.choices) q.choices = q.choices.map(fx);
    return q;
  }

  const T = [];
  const COLORS = ['빨강', '주황', '노랑', '초록', '파랑', '보라', '분홍'];

  // 묶음 1 (번호 1, 2) - 2단계
  T.push({
    id: 'w63101',
    name: '원기둥 모두 고르기',
    pages: [1, 2],
    level: 2,
    gen(R) {
      const color = R.pick(COLORS);
      const cylTypes = R.sample(['cylV', 'cylH', 'cylTilt', 'cylShort'], 2);
      const otherTypes = R.sample(['cuboid', 'prism3', 'prism5', 'prism6', 'cone', 'frustum', 'bipyramid'], 4);
      const labels = ['가', '나', '다', '라', '마', '바'];
      const order = R.shuffle([
        { isCyl: true, type: cylTypes[0] },
        { isCyl: true, type: cylTypes[1] },
        { isCyl: false, type: otherTypes[0] },
        { isCyl: false, type: otherTypes[1] },
        { isCyl: false, type: otherTypes[2] },
        { isCyl: false, type: otherTypes[3] }
      ]);
      const items = order.map((it, i) => ({
        label: labels[i],
        type: it.type,
        color: R.pick(COLORS)
      }));
      const ansIdx = [];
      order.forEach((it, i) => { if (it.isCyl) ansIdx.push(i); });
      const correct = `${labels[ansIdx[0]]}, ${labels[ansIdx[1]]}`;
      const wrongs = [];
      for (let i = 0; i < 6; i++) {
        for (let j = i + 1; j < 6; j++) {
          const s = `${labels[i]}, ${labels[j]}`;
          if (s !== correct) wrongs.push(s);
        }
      }
      const ch = H.choices(R, correct, R.sample(wrongs, 6));
      return {
        question: '다음 그림에서 원기둥을 모두 찾아 바르게 짝 지은 것을 고르세요.',
        figure: { tool: 'drawCylinderE224H', input: { mode: 'boxSolids', color, items } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `서로 평행하고 합동인 두 밑면이 원으로 이루어진 기둥 모양의 입체도형은 ${correct}이다.`
      };
    }
  });

  // 묶음 2 (번호 3, 4) - 2단계
  T.push({
    id: 'w63102',
    name: '원기둥의 밑면의 모양과 수',
    pages: [3, 4],
    level: 2,
    gen(R) {
      const ask = R.pick(['baseAndCount', 'sideAndCount', 'baseAndVertex', 'baseAndSideShape']);
      let headers, rows, correct, wrongs, sol;
      if (ask === 'baseAndCount') {
        headers = ['입체도형', '원기둥'];
        rows = [
          ['밑면의 모양', '㉠'],
          ['밑면의 수(개)', '㉡']
        ];
        correct = '㉠ 원, ㉡ 2';
        wrongs = ['㉠ 원, ㉡ 1', '㉠ 삼각형, ㉡ 2', '㉠ 사각형, ㉡ 2', '㉠ 원, ㉡ 3', '㉠ 곡면, ㉡ 2'];
        sol = '원기둥의 밑면의 모양은 원이고, 밑면의 수는 2개이다.';
      } else if (ask === 'sideAndCount') {
        headers = ['입체도형', '원기둥'];
        rows = [
          ['옆면의 모양', '㉠'],
          ['밑면의 수(개)', '㉡']
        ];
        correct = '㉠ 굽은 면, ㉡ 2';
        wrongs = ['㉠ 평면, ㉡ 2', '㉠ 굽은 면, ㉡ 1', '㉠ 직사각형, ㉡ 1', '㉠ 원, ㉡ 2', '㉠ 굽은 면, ㉡ 3'];
        sol = '원기둥의 옆면은 굽은 면이고, 밑면의 수는 2개이다.';
      } else if (ask === 'baseAndVertex') {
        headers = ['입체도형', '원기둥'];
        rows = [
          ['밑면의 모양', '㉠'],
          ['꼭짓점의 수(개)', '㉡']
        ];
        correct = '㉠ 원, ㉡ 0';
        wrongs = ['㉠ 원, ㉡ 1', '㉠ 원, ㉡ 2', '㉠ 사각형, ㉡ 0', '㉠ 삼각형, ㉡ 1', '㉠ 원, ㉡ 4'];
        sol = '원기둥의 밑면의 모양은 원이고, 꼭짓점은 없다(0개).';
      } else {
        headers = ['입체도형', '원기둥'];
        rows = [
          ['밑면의 모양', '㉠'],
          ['전개도의 옆면 모양', '㉡']
        ];
        correct = '㉠ 원, ㉡ 직사각형';
        wrongs = ['㉠ 원, ㉡ 삼각형', '㉠ 사각형, ㉡ 직사각형', '㉠ 원, ㉡ 사다리꼴', '㉠ 원, ㉡ 원', '㉠ 삼각형, ㉡ 원'];
        sol = '원기둥의 밑면의 모양은 원이고, 전개도의 옆면 모양은 직사각형이다.';
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '원기둥에 대한 표를 보고 ㉠, ㉡에 알맞은 것을 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawCylBoxE224H', input: { mode: 'table', headers, rows, firstColShade: true } },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 3, 29 (번호 5, 6, 47, 48) - 3단계
  T.push({
    id: 'w63103',
    name: '직사각형을 한 바퀴 돌려 만든 원기둥의 밑면의 지름과 높이',
    pages: [5, 6, 47, 48],
    level: 3,
    gen(R) {
      const color = R.pick(COLORS);
      const axis = R.pick(['right', 'top']);
      const w = R.int(3, 15);
      let h = R.int(4, 18);
      if (w === h) h++;
      let dVal, hVal, wLabel, hLabel, resD, resH;
      if (axis === 'right') {
        wLabel = `${w} cm`;
        hLabel = `${h} cm`;
        dVal = w * 2;
        hVal = h;
        resD = '㉠ cm';
        resH = '㉡ cm';
      } else {
        wLabel = `${w} cm`;
        hLabel = `${h} cm`;
        dVal = h * 2;
        hVal = w;
        resD = '㉡ cm';
        resH = '㉠ cm';
      }
      const aVal = axis === 'right' ? dVal : hVal;
      const bVal = axis === 'right' ? hVal : dVal;
      const correct = `㉠ ${aVal}, ㉡ ${bVal}`;
      const wrongs = [
        `㉠ ${w}, ㉡ ${h}`,
        `㉠ ${h}, ㉡ ${w}`,
        `㉠ ${bVal}, ㉡ ${aVal}`,
        `㉠ ${w * 2}, ㉡ ${h * 2}`,
        `㉠ ${aVal + 2}, ㉡ ${bVal}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '한 변을 기준으로 직사각형 모양의 종이를 한 바퀴 돌려 원기둥을 만들었습니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawRotateShapeE224H',
          input: {
            mode: 'rect',
            axis,
            color,
            wLabel,
            hLabel,
            result: { dLabel: resD, hLabel: resH, color }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: axis === 'right'
          ? `만들어진 원기둥의 밑면의 지름(㉠)은 $2 \\times ${w} = ${dVal}\\text{ cm}$이고, 높이(㉡)는 $${hVal}\\text{ cm}$이다.`
          : `만들어진 원기둥의 높이(㉠)는 $${hVal}\\text{ cm}$이고, 밑면의 지름(㉡)은 $2 \\times ${h} = ${dVal}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 4, 24 (번호 7, 42) - 2단계
  T.push({
    id: 'w63104',
    name: '눕혀 놓은 원기둥의 높이 구하기',
    pages: [7, 42],
    level: 2,
    gen(R) {
      const color = R.pick(COLORS);
      const triples = [
        [3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17],
        [12, 16, 20], [7, 24, 25], [15, 20, 25], [10, 24, 26], [18, 24, 30]
      ];
      const [d, h, diag] = R.pick(triples);
      const r = d / 2;
      const ask = R.pick(['높이', '밑면의 반지름', '밑면의 지름']);
      let answer, sol;
      if (ask === '높이') {
        answer = h;
        sol = `원기둥의 높이는 두 밑면 사이의 거리이므로 $${h}\\text{ cm}$이다.`;
      } else if (ask === '밑면의 반지름') {
        answer = r;
        sol = `원기둥의 밑면의 반지름은 $${r}\\text{ cm}$이다.`;
      } else {
        answer = d;
        sol = `밑면의 반지름이 $${r}\\text{ cm}$이므로 밑면의 지름은 $${r} \\times 2 = ${d}\\text{ cm}$이다.`;
      }
      return {
        question: `원기둥의 ${ask}${H.josa(ask, '은는')} 몇 $\\text{cm}$인지 구하세요.`,
        figure: {
          tool: 'drawCylinderE224H',
          input: {
            mode: 'single',
            orient: 'h',
            color,
            rLabel: `${r} cm`,
            hLabel: `${h} cm`,
            diagLabel: `${diag} cm`
          }
        },
        answer,
        solution: sol
      };
    }
  });

  // 묶음 5 (번호 8) - 1단계
  T.push({
    id: 'w63105',
    name: '원기둥의 높이와 밑면의 반지름 찾기',
    pages: [8],
    level: 1,
    gen(R) {
      const color = R.pick(COLORS);
      const r = R.int(2, 15);
      let h = R.int(6, 25);
      if (r === h) h++;
      const ask = R.pick(['높이', '밑면의 반지름', '밑면의 지름']);
      let answer, sol;
      if (ask === '높이') {
        answer = h;
        sol = `원기둥의 높이는 두 밑면 사이의 거리이므로 $${h}\\text{ cm}$이다.`;
      } else if (ask === '밑면의 반지름') {
        answer = r;
        sol = `원기둥의 밑면의 반지름은 $${r}\\text{ cm}$이다.`;
      } else {
        answer = r * 2;
        sol = `밑면의 반지름이 $${r}\\text{ cm}$이므로 밑면의 지름은 $${r} \\times 2 = ${r * 2}\\text{ cm}$이다.`;
      }
      return {
        question: `원기둥의 ${ask}${H.josa(ask, '은는')} 몇 $\\text{cm}$인지 구하세요.`,
        figure: {
          tool: 'drawCylinderE224H',
          input: {
            mode: 'single',
            orient: 'v',
            color,
            rLabel: `${r} cm`,
            hLabel: `${h} cm`
          }
        },
        answer,
        solution: sol
      };
    }
  });

  // 묶음 6 (번호 9, 10, 11, 12) - 3단계
  T.push({
    id: 'w63106',
    name: '원기둥이 아닌 이유 고르기',
    pages: [9, 10, 11, 12],
    level: 3,
    gen(R) {
      const color = R.pick(COLORS);
      const shapeType = R.pick(['frustumV', 'frustumH', 'concave', 'prism', 'cone']);
      let figure, correct, wrongs, sol;
      if (shapeType === 'frustumV' || shapeType === 'frustumH') {
        figure = {
          tool: 'drawCylinderE224H',
          input: { mode: 'frustum', orient: shapeType === 'frustumV' ? 'v' : 'h', color }
        };
        correct = '두 밑면이 서로 합동이 아닙니다.';
        wrongs = [
          '밑면의 모양이 원입니다.',
          '두 밑면이 서로 평행합니다.',
          '옆면이 굽은 면입니다.',
          '밑면이 2개입니다.',
          '꼭짓점이 없습니다.'
        ];
        sol = '원기둥은 두 밑면이 서로 평행하고 합동인 원이어야 하는데, 주어진 도형은 두 밑면의 크기가 달라 합동이 아니므로 원기둥이 아니다.';
      } else if (shapeType === 'concave') {
        figure = {
          tool: 'drawConeCylE227H',
          input: { mode: 'concaveCyl', color }
        };
        correct = '어느 곳에서나 높이가 일정하지 않고 옆면의 굵기가 다릅니다.';
        wrongs = [
          '두 밑면이 서로 합동이 아닙니다.',
          '두 밑면이 서로 평행합니다.',
          '옆면이 굽은 면입니다.',
          '밑면이 2개입니다.',
          '밑면의 모양이 원입니다.'
        ];
        sol = '가운데가 오목하게 들어가 있어 원기둥이 아니다.';
      } else if (shapeType === 'prism') {
        const pType = R.pick(['prism3', 'prism5', 'prism6', 'cuboid']);
        figure = {
          tool: 'drawPrismE198H',
          input: { type: pType, color }
        };
        correct = '밑면이 원이 아니라 다각형입니다.';
        wrongs = [
          '두 밑면이 서로 평행합니다.',
          '두 밑면이 서로 합동입니다.',
          '밑면이 2개입니다.',
          '기둥 모양의 입체도형입니다.'
        ];
        sol = '밑면이 다각형이므로 각기둥이다.';
      } else {
        figure = {
          tool: 'drawConeCylE227H',
          input: { mode: 'cone', color }
        };
        correct = '밑면이 1개뿐이고 뿔 모양입니다.';
        wrongs = [
          '밑면의 모양이 원입니다.',
          '옆면이 굽은 면입니다.',
          '모서리가 없습니다.',
          '위에서 본 모양이 원입니다.'
        ];
        sol = '원기둥은 밑면이 2개인데 주어진 도형은 밑면이 1개인 원뿔이다.';
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 도형을 보고 원기둥이 아닌 이유를 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 7, 14, 15 (번호 13, 14, 15, 29, 30) - 3단계
  T.push({
    id: 'w63107',
    name: '원기둥의 전개도에서 밑면의 둘레·높이와 길이가 같은 선분',
    pages: [13, 14, 15, 29, 30],
    level: 3,
    gen(R) {
      const color = R.pick(COLORS);
      const orient = R.pick(['h', 'v']);
      const topPos = R.pick(['left', 'mid', 'right']);
      const botPos = R.pick(['left', 'mid', 'right']);
      const vSets = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'],
        ['가', '나', '다', '라'],
        ['A', 'B', 'C', 'D'],
        ['ㅁ', 'ㅂ', 'ㅅ', 'ㅇ']
      ];
      const verts = R.pick(vSets); // [top-left, bot-left, bot-right, top-right]
      const askType = R.pick(['둘레', '높이']);

      // In drawCylinderNetE224H:
      // orient === 'h': top/bot edges (verts[0]-verts[3] and verts[1]-verts[2]) touch the circles (circumference)
      //                 left/right edges (verts[0]-verts[1] and verts[3]-verts[2]) are the height
      // orient === 'v': left/right edges (verts[0]-verts[1] and verts[3]-verts[2]) touch the circles (circumference)
      //                 top/bot edges (verts[0]-verts[3] and verts[1]-verts[2]) are the height
      const horizPair = `선분 ${verts[0]}${verts[3]}, 선분 ${verts[1]}${verts[2]}`;
      const vertPair = `선분 ${verts[0]}${verts[1]}, 선분 ${verts[3]}${verts[2]}`;

      const isHorizAns = (orient === 'h' && askType === '둘레') || (orient === 'v' && askType === '높이');
      const correct = isHorizAns ? horizPair : vertPair;
      const otherPair = isHorizAns ? vertPair : horizPair;
      const wrongs = [
        otherPair,
        `선분 ${verts[0]}${verts[1]}, 선분 ${verts[1]}${verts[2]}`,
        `선분 ${verts[0]}${verts[3]}, 선분 ${verts[3]}${verts[2]}`,
        `선분 ${verts[0]}${verts[1]}, 선분 ${verts[0]}${verts[3]}`,
        `선분 ${verts[1]}${verts[2]}, 선분 ${verts[3]}${verts[2]}`
      ];
      const ch = H.choices(R, correct, wrongs);
      const targetStr = askType === '둘레' ? '원기둥의 밑면의 둘레' : '원기둥의 높이';
      return {
        question: `원기둥과 원기둥의 전개도입니다. 전개도에서 ${targetStr}와 길이가 같은 선분을 모두 찾은 것을 고르세요.`,
        figure: {
          tool: 'drawCylinderNetE224H',
          input: {
            orient,
            topPos,
            botPos,
            color,
            verts,
            leftCyl: { color }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `전개도에서 ${targetStr}와 길이가 같은 선분은 ${correct}이다.`
      };
    }
  });

  // 묶음 8 (번호 16, 17, 18, 19) - 4단계
  T.push({
    id: 'w63108',
    name: '원기둥의 전개도에서 옆면의 가로 구하기',
    pages: [16, 17, 18, 19],
    level: 4,
    gen(R) {
      const color = R.pick(COLORS);
      const topPos = R.pick(['left', 'mid', 'right']);
      const botPos = R.pick(['left', 'mid', 'right']);
      const pi = R.pick([3, 3.1, 3.14]);
      const r = R.int(2, 12);
      const h = R.int(5, 20);
      const wVal = Math.round(2 * r * pi * 100) / 100;
      return {
        question: `원기둥과 원기둥의 전개도를 보고 □ 안에 알맞은 수를 구하세요. (원주율: $${pi}$)`,
        figure: {
          tool: 'drawCylinderNetE224H',
          input: {
            orient: 'h',
            topPos,
            botPos,
            color,
            blankW: '□',
            leftCyl: { rLabel: `${r} cm`, hLabel: `${h} cm`, color }
          }
        },
        answer: wVal,
        solution: `전개도에서 옆면의 가로는 밑면의 둘레와 같으므로 $2 \\times ${r} \\times ${pi} = ${wVal}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 9 (번호 20, 21) - 3단계
  T.push({
    id: 'w63109',
    name: '원기둥의 전개도 찾기',
    pages: [20, 21],
    level: 3,
    gen(R) {
      const color = R.pick(COLORS);
      const validOrient = R.pick(['h', 'v']);
      const validTop = R.pick(['left', 'mid', 'right']);
      const validBot = R.pick(['left', 'mid', 'right']);
      const validCfg = { orient: validOrient, shape: 'rect', topPos: validTop, botPos: validBot, color };

      const invalidPool = [
        { orient: 'h', shape: 'trap', topPos: 'left', botPos: 'mid', color },
        { orient: 'h', shape: 'curved', topPos: 'mid', botPos: 'mid', color },
        { orient: 'h', shape: 'rect', topPos: 'none', botPos: 'top2', color },
        { orient: 'v', shape: 'rect', topPos: 'mid', botPos: 'mid', rDiff: true, color },
        { orient: 'h', shape: 'rightTrap', topPos: 'none', botPos: 'top2', color },
        { orient: 'h', shape: 'rect', topPos: 'left', botPos: 'none', color },
        { orient: 'h', shape: 'trap', topPos: 'none', botPos: 'top2', color }
      ];
      const wrongs = R.sample(invalidPool, 4);
      const ansIdx = R.int(0, 4);
      const choices5 = wrongs.slice();
      choices5.splice(ansIdx, 0, validCfg);

      return {
        question: '원기둥의 전개도로 알맞은 것을 고르세요.',
        figure: {
          tool: 'drawCylinderNetE224H',
          input: { choices5, color }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx + 1,
        solution: `원기둥의 전개도는 옆면이 직사각형이고, 합동인 두 밑면(원)이 옆면의 서로 마주 보는 변에 각각 1개씩 붙어 있는 ${['①', '②', '③', '④', '⑤'][ansIdx]}이다.`
      };
    }
  });

  // 묶음 10 (번호 22, 23) - 4단계
  T.push({
    id: 'w63110',
    name: '원기둥의 전개도에서 옆면의 가로와 세로 각각 구하기',
    pages: [22, 23],
    level: 4,
    gen(R) {
      const color = R.pick(COLORS);
      const topPos = R.pick(['left', 'mid', 'right']);
      const botPos = R.pick(['left', 'mid', 'right']);
      const pi = R.pick([3, 3.1, 3.14]);
      const r = R.int(2, 10);
      const h = R.int(6, 18);
      const wVal = Math.round(2 * r * pi * 100) / 100;
      const halfW = Math.round(r * pi * 100) / 100;
      const areaB = Math.round(r * r * pi * 100) / 100;

      const correct = `㉠ ${wVal}, ㉡ ${h}`;
      const wrongs = [
        `㉠ ${halfW}, ㉡ ${h}`,
        `㉠ ${h}, ㉡ ${wVal}`,
        `㉠ ${wVal}, ㉡ ${r * 2}`,
        `㉠ ${areaB}, ㉡ ${h}`,
        `㉠ ${r * 2}, ㉡ ${h}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `원기둥을 펼쳐 전개도를 만들었을 때 옆면의 가로(㉠)와 세로(㉡)는 각각 몇 $\\text{cm}$인지 차례로 짝 지은 것을 고르세요. (원주율: $${pi}$)`,
        figure: {
          tool: 'drawCylinderNetE224H',
          input: {
            orient: 'h',
            topPos,
            botPos,
            color,
            wLabel: '㉠ cm',
            hLabel: '㉡ cm',
            leftCyl: { rLabel: `${r} cm`, hLabel: `${h} cm`, color }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `옆면의 가로(㉠)는 밑면의 둘레와 같으므로 $2 \\times ${r} \\times ${pi} = ${wVal}(\\text{cm})$이고, 옆면의 세로(㉡)는 원기둥의 높이와 같으므로 $${h}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 11 (번호 24, 25) - 2단계
  T.push({
    id: 'w63111',
    name: '생활 주변에서 원기둥 모양의 물건 찾기',
    pages: [24, 25],
    level: 2,
    gen(R) {
      const cylKinds = ['음료수캔', '연필통'];
      const boxKinds = ['선물상자', '휴지상자', '책'];
      const labels = ['가', '나', '다', '라', '마'];
      const order = R.shuffle([
        { isCyl: true, kind: cylKinds[0] },
        { isCyl: true, kind: cylKinds[1] },
        { isCyl: false, kind: boxKinds[0] },
        { isCyl: false, kind: boxKinds[1] },
        { isCyl: false, kind: boxKinds[2] }
      ]);
      const items = order.map((it, i) => ({
        label: labels[i],
        kind: it.kind,
        color: R.pick(COLORS)
      }));
      const ansLabels = [];
      order.forEach((it, i) => { if (it.isCyl) ansLabels.push(labels[i]); });
      const correct = `${ansLabels[0]}, ${ansLabels[1]}`;
      const wrongs = [];
      for (let i = 0; i < 5; i++) {
        for (let j = i + 1; j < 5; j++) {
          const s = `${labels[i]}, ${labels[j]}`;
          if (s !== correct) wrongs.push(s);
        }
      }
      const ch = H.choices(R, correct, R.sample(wrongs, 6));
      return {
        question: '다음 물건 중에서 원기둥 모양의 물건을 모두 찾아 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawConeGridTableE227H',
          input: { mode: 'objects', items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `음료수 캔과 연필통인 ${correct}가 원기둥 모양의 물건이다.`
      };
    }
  });

  // 묶음 12, 18, 19 (번호 26, 27, 34, 35) - 2단계
  // (번호 35는 1단계이므로 분리하여 아래에 따로 생성기 추가)
  T.push({
    id: 'w63112',
    name: '원뿔 모양의 도형 모두 찾기',
    pages: [26, 27, 34],
    level: 2,
    gen(R) {
      const color = R.pick(COLORS);
      const coneTypes = R.sample(['cone', 'coneTilt', 'coneDown'], 2);
      const otherTypes = R.sample(['cylV', 'cylH', 'cylShortH', 'pyramid4', 'sphere'], 3);
      const labels = ['가', '나', '다', '라', '마'];
      const order = R.shuffle([
        { isCone: true, type: coneTypes[0] },
        { isCone: true, type: coneTypes[1] },
        { isCone: false, type: otherTypes[0] },
        { isCone: false, type: otherTypes[1] },
        { isCone: false, type: otherTypes[2] }
      ]);
      const items = order.map((it, i) => ({
        label: labels[i],
        type: it.type
      }));
      const ansLabels = [];
      order.forEach((it, i) => { if (it.isCone) ansLabels.push(labels[i]); });
      const correct = `${ansLabels[0]}, ${ansLabels[1]}`;
      const wrongs = [];
      for (let i = 0; i < 5; i++) {
        for (let j = i + 1; j < 5; j++) {
          const s = `${labels[i]}, ${labels[j]}`;
          if (s !== correct) wrongs.push(s);
        }
      }
      const ch = H.choices(R, correct, R.sample(wrongs, 6));
      return {
        question: '다음 입체도형 중에서 원뿔을 모두 찾아 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawConeGridTableE227H',
          input: { mode: 'solids', color, items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `밑면이 원이고 옆면이 굽은 면인 뿔 모양의 입체도형은 ${correct}이다.`
      };
    }
  });

  // 묶음 19 (번호 35) - 1단계
  T.push({
    id: 'w63113',
    name: '원뿔 찾기 (1단계)',
    pages: [35],
    level: 1,
    gen(R) {
      const otherPool = ['cylinder', 'pyramid4', 'cuboid', 'sphere', 'prism3', 'prism5', 'prism6'];
      const others = R.sample(otherPool, 4);
      const ansIdx = R.int(0, 4);
      const types = others.slice();
      types.splice(ansIdx, 0, 'cone');
      const labels = ['①', '②', '③', '④', '⑤'];
      const items = types.map((t, i) => ({
        label: labels[i],
        type: t,
        color: R.pick(COLORS)
      }));
      return {
        question: '다음 입체도형 중에서 원뿔은 어느 것인지 고르세요.',
        figure: {
          tool: 'drawSolidGridE198H',
          input: { cols: 3, items }
        },
        choices: labels,
        answer: ansIdx + 1,
        solution: `밑면이 원이고 옆면이 굽은 면인 뿔 모양의 입체도형은 ${labels[ansIdx]}이다.`
      };
    }
  });

  // 묶음 13, 28 (번호 28, 46) - 3단계
  T.push({
    id: 'w63114',
    name: '원뿔에 대한 설명으로 바른 것·틀린 것 고르기',
    pages: [28, 46],
    level: 3,
    gen(R) {
      const color = R.pick(COLORS);
      const askRight = R.pick([true, false]);
      const trues = [
        '밑면의 모양은 원입니다.',
        '옆면은 굽은 면으로 이루어져 있습니다.',
        '원뿔의 꼭짓점은 1개입니다.',
        '모선은 무수히 많고 길이가 모두 같습니다.',
        '위에서 본 모양은 원입니다.',
        '앞에서 본 모양은 이등변삼각형입니다.',
        '밑면은 1개입니다.',
        '원뿔의 꼭짓점에서 밑면에 수직인 선분의 길이를 높이라고 합니다.'
      ];
      const falses = [
        '모선의 수는 1개입니다.',
        '밑면의 반지름의 길이는 모선의 길이와 항상 같습니다.',
        '두 밑면이 서로 평행하고 합동입니다.',
        '옆면은 평면입니다.',
        '밑면의 수는 2개입니다.',
        '모선의 길이는 높이보다 항상 짧습니다.',
        '앞에서 본 모양은 직사각형입니다.'
      ];
      let correct, wrongs, qText, sol;
      if (askRight) {
        correct = R.pick(trues);
        wrongs = R.sample(falses, 4);
        qText = '원뿔에 대한 설명으로 바른 것을 고르세요.';
        sol = `원뿔에 대한 바른 설명은 '${correct}'이다.`;
      } else {
        correct = R.pick(falses);
        wrongs = R.sample(trues, 4);
        qText = '원뿔에 대한 설명으로 틀린 것을 고르세요.';
        sol = `원뿔에 대한 틀린 설명은 '${correct}'이다.`;
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: qText,
        figure: {
          tool: 'drawConeCylE227H',
          input: { mode: 'cone', color }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 16 (번호 31) - 2단계
  T.push({
    id: 'w63115',
    name: '원기둥의 전개도에서 각 부분이 나타내는 것',
    pages: [31],
    level: 2,
    gen(R) {
      const color = R.pick(COLORS);
      const orient = R.pick(['h', 'v']);
      const topPos = R.pick(['left', 'mid', 'right']);
      const botPos = R.pick(['left', 'mid', 'right']);
      const vSets = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'],
        ['가', '나', '다', '라'],
        ['ㅁ', 'ㅂ', 'ㅅ', 'ㅇ']
      ];
      const v = R.pick(vSets);
      const askMode = R.pick(['sideFace', 'baseFace', 'heightSeg', 'circumSeg']);

      let qPart, correct, wrongs, sol;
      if (askMode === 'sideFace') {
        qPart = `직사각형 ${v[0]}${v[1]}${v[2]}${v[3]}`;
        correct = '옆면';
        wrongs = ['밑면', '높이', '모선', '밑면의 둘레'];
        sol = `원기둥의 전개도에서 직사각형 ${v[0]}${v[1]}${v[2]}${v[3]}은 원기둥의 옆면이 된다.`;
      } else if (askMode === 'baseFace') {
        qPart = '합동인 두 원';
        correct = '밑면';
        wrongs = ['옆면', '높이', '모선', '꼭짓점'];
        sol = '원기둥의 전개도에서 합동인 두 원은 원기둥의 밑면이 된다.';
      } else if (askMode === 'heightSeg') {
        qPart = orient === 'h' ? `선분 ${v[0]}${v[1]}의 길이` : `선분 ${v[0]}${v[3]}의 길이`;
        correct = '높이';
        wrongs = ['밑면의 둘레', '밑면의 반지름', '밑면의 지름', '모선의 길이'];
        sol = `원기둥의 전개도에서 ${qPart}는 원기둥의 높이와 같다.`;
      } else {
        qPart = orient === 'h' ? `선분 ${v[0]}${v[3]}의 길이` : `선분 ${v[0]}${v[1]}의 길이`;
        correct = '밑면의 둘레';
        wrongs = ['높이', '밑면의 반지름', '밑면의 지름', '옆면의 넓이'];
        sol = `원기둥의 전개도에서 밑면과 맞닿는 ${qPart}는 원기둥의 밑면의 둘레와 같다.`;
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `원기둥의 전개도에서 ${qPart}${H.josa(qPart, '은는')} 원기둥의 무엇과 같은지 고르세요.`,
        figure: {
          tool: 'drawCylinderNetE224H',
          input: {
            orient,
            topPos,
            botPos,
            color,
            verts: v,
            leftCyl: { color }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 17 (번호 32, 33) - 3단계
  T.push({
    id: 'w63116',
    name: '원기둥의 전개도가 아닌 이유 고르기',
    pages: [32, 33],
    level: 3,
    gen(R) {
      const color = R.pick(COLORS);
      const errType = R.pick(['trap', 'top2', 'rDiff', 'curved', 'oneBase']);
      let figInput, correct, wrongs, sol;
      if (errType === 'trap') {
        figInput = { orient: 'h', shape: 'trap', topPos: 'mid', botPos: 'mid', color };
        correct = '옆면이 직사각형이 아닙니다.';
        wrongs = [
          '두 밑면이 원이 아닙니다.',
          '두 밑면이 서로 합동이 아닙니다.',
          '두 밑면이 같은 쪽에 붙어 있어 접었을 때 겹쳐집니다.',
          '밑면이 1개뿐입니다.'
        ];
        sol = '원기둥의 전개도에서 옆면은 직사각형이어야 하는데 사다리꼴이므로 원기둥의 전개도가 아니다.';
      } else if (errType === 'top2') {
        figInput = { orient: 'h', shape: 'rect', topPos: 'none', botPos: 'top2', color };
        correct = '두 밑면이 같은 쪽에 붙어 있어 접었을 때 밑면이 겹쳐집니다.';
        wrongs = [
          '옆면이 직사각형이 아닙니다.',
          '두 밑면이 원이 아닙니다.',
          '두 밑면의 크기가 서로 다릅니다.',
          '밑면이 1개뿐입니다.'
        ];
        sol = '두 밑면이 옆면의 한쪽에만 2개 붙어 있으면 접었을 때 두 밑면이 겹쳐지므로 원기둥을 만들 수 없다.';
      } else if (errType === 'rDiff') {
        figInput = { orient: 'h', shape: 'rect', topPos: 'mid', botPos: 'mid', rDiff: true, color };
        correct = '두 밑면의 크기가 달라 서로 합동이 아닙니다.';
        wrongs = [
          '옆면이 직사각형이 아닙니다.',
          '두 밑면이 같은 쪽에 붙어 있어 접었을 때 겹쳐집니다.',
          '두 밑면이 원이 아닙니다.',
          '밑면이 1개뿐입니다.'
        ];
        sol = '원기둥의 두 밑면은 서로 합동이어야 하는데 크기가 다르므로 원기둥의 전개도가 아니다.';
      } else if (errType === 'curved') {
        figInput = { orient: 'h', shape: 'curved', topPos: 'mid', botPos: 'mid', color };
        correct = '옆면이 직사각형이 아니라 부채꼴 모양으로 휘어져 있습니다.';
        wrongs = [
          '두 밑면이 원이 아닙니다.',
          '두 밑면이 서로 합동이 아닙니다.',
          '두 밑면이 같은 쪽에 붙어 있어 접었을 때 겹쳐집니다.',
          '밑면이 1개뿐입니다.'
        ];
        sol = '원기둥의 전개도에서 옆면은 직사각형이어야 하므로 원기둥의 전개도가 아니다.';
      } else {
        figInput = { orient: 'h', shape: 'rect', topPos: 'mid', botPos: 'none', color };
        correct = '밑면이 1개뿐이어서 뚜껑이 없는 모양이 됩니다.';
        wrongs = [
          '옆면이 직사각형이 아닙니다.',
          '밑면의 모양이 원이 아닙니다.',
          '두 밑면이 같은 쪽에 붙어 있어 접었을 때 겹쳐집니다.',
          '두 밑면의 크기가 서로 다릅니다.'
        ];
        sol = '원기둥의 전개도는 밑면이 2개 있어야 하는데 1개뿐이므로 원기둥의 전개도가 아니다.';
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 그림이 원기둥의 전개도가 아닌 이유를 고르세요.',
        figure: { tool: 'drawCylinderNetE224H', input: figInput },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 20 (번호 36) - 3단계
  T.push({
    id: 'w63117',
    name: '자와 삼각자로 원뿔의 높이·모선의 길이·밑면의 지름 재기',
    pages: [36],
    level: 3,
    gen(R) {
      const color = R.pick(COLORS);
      const triples = [
        [3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10],
        [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15],
        [8, 15, 17], [15, 8, 17]
      ];
      const [r, h, s] = R.pick(triples);
      const d = r * 2;
      const correct = `㉠ ${h}, ㉡ ${s}, ㉢ ${d}`;
      const wrongs = [
        `㉠ ${s}, ㉡ ${h}, ㉢ ${d}`,
        `㉠ ${h}, ㉡ ${s}, ㉢ ${r}`,
        `㉠ ${d}, ㉡ ${s}, ㉢ ${h}`,
        `㉠ ${h}, ㉡ ${d}, ㉢ ${s}`,
        `㉠ ${r}, ㉡ ${s}, ㉢ ${d}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '원뿔의 높이(㉠), 모선의 길이(㉡), 밑면의 지름(㉢)은 각각 몇 $\\text{cm}$인지 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawConeMeasureE227H',
          input: { mode: 'triple', color, hVal: h, sVal: s, dVal: d }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `자의 눈금을 읽으면 원뿔의 높이(㉠)는 $${h}\\text{ cm}$, 모선의 길이(㉡)는 $${s}\\text{ cm}$, 밑면의 지름(㉢)은 $${d}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 21 (번호 37) - 2단계
  T.push({
    id: 'w63118',
    name: '자로 잰 원뿔의 높이·모선의 길이 읽기',
    pages: [37],
    level: 2,
    gen(R) {
      const color = R.pick(COLORS);
      const mType = R.pick(['height', 'slant']);
      const val = R.int(3, 9);
      const nameStr = mType === 'height' ? '높이' : '모선의 길이';
      return {
        question: `원뿔의 ${nameStr}는 몇 $\\text{cm}$인지 구하세요.`,
        figure: {
          tool: 'drawConeMeasureE227H',
          input: {
            mode: 'single',
            color,
            type: mType,
            hVal: val,
            sVal: val
          }
        },
        answer: val,
        solution: `자의 눈금이 $0$에서 $${val}$까지를 가리키므로 원뿔의 ${nameStr}는 $${val}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 22 (번호 38, 39) - 3단계
  T.push({
    id: 'w63119',
    name: '원뿔의 꼭짓점·높이·모선·밑면의 반지름 기호로 찾기',
    pages: [38, 39],
    level: 3,
    gen(R) {
      const color = R.pick(COLORS);
      const vSets = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'],
        ['가', '나', '다', '라'],
        ['ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'],
        ['A', 'B', 'C', 'D']
      ];
      const v = R.pick(vSets);
      // drawConeCylE227H cone 은 verts 3개만 그림: [꼭짓점, 왼쪽 밑면 끝, 오른쪽 밑면 끝]
      const items = [
        { name: '원뿔의 꼭짓점', val: `점 ${v[0]}` },
        { name: '원뿔의 모선', val: `선분 ${v[0]}${v[1]}` },
        { name: '밑면의 지름', val: `선분 ${v[1]}${v[2]}` }
      ];
      const ord = R.shuffle([0, 1, 2]);
      const sy = ['㉠', '㉡', '㉢'];
      const qText = `원뿔을 보고 ${ord.map((k, i) => `${sy[i]} ${items[k].name}`).join(', ')}을 차례로 바르게 짝 지은 것을 고르세요.`;
      const fmt = (vals) => vals.map((x, i) => `${sy[i]} ${x}`).join(', ');
      const base = ord.map(k => items[k].val);
      const correct = fmt(base);
      const wrongs = [
        fmt([base[1], base[0], base[2]]),
        fmt([base[0], base[2], base[1]]),
        fmt([base[2], base[1], base[0]]),
        fmt(base.map((x, i) => items[ord[i]].name === '원뿔의 꼭짓점' ? `점 ${v[1]}` : x)),
        fmt(base.map((x, i) => items[ord[i]].name === '밑면의 지름' ? `선분 ${v[0]}${v[2]}` : x))
      ];
      const sol = `원뿔의 꼭짓점은 점 ${v[0]}, 모선은 선분 ${v[0]}${v[1]}(또는 선분 ${v[0]}${v[2]}), 밑면의 지름은 선분 ${v[1]}${v[2]}이다.`;
      const ch = H.choices(R, correct, wrongs);
      return {
        question: qText,
        figure: {
          tool: 'drawConeCylE227H',
          input: {
            mode: 'cone',
            color,
            verts: [v[0], v[1], v[2]],
            rightAngle: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 23 (번호 40, 41) - 3단계
  T.push({
    id: 'w63120',
    name: '직각삼각형을 한 바퀴 돌려 만든 원뿔의 밑면의 지름과 높이',
    pages: [40, 41],
    level: 3,
    gen(R) {
      const color = R.pick(COLORS);
      const axis = R.pick(['right', 'bottom']);
      const w = R.int(3, 14);
      let h = R.int(4, 18);
      if (w === h) h++;
      let dVal, hVal;
      if (axis === 'right') {
        dVal = w * 2;
        hVal = h;
      } else {
        dVal = h * 2;
        hVal = w;
      }
      const correct = `밑면의 지름: ${dVal} cm, 높이: ${hVal} cm`;
      const wrongs = [
        `밑면의 지름: ${dVal / 2} cm, 높이: ${hVal} cm`,
        `밑면의 지름: ${hVal} cm, 높이: ${dVal} cm`,
        `밑면의 지름: ${hVal * 2} cm, 높이: ${dVal / 2} cm`,
        `밑면의 지름: ${dVal} cm, 높이: ${hVal * 2} cm`,
        `밑면의 지름: ${dVal / 2} cm, 높이: ${hVal * 2} cm`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '직각삼각형 모양의 종이를 직선 축을 기준으로 한 바퀴 돌려 만든 입체도형의 밑면의 지름과 높이를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawConeCylE227H',
          input: {
            mode: 'rotate',
            color,
            axis,
            wLabel: `${w} cm`,
            hLabel: `${h} cm`,
            noResult: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `직각삼각형을 한 바퀴 돌리면 원뿔이 만들어지며, 밑면의 반지름이 $${dVal / 2}\\text{ cm}$이므로 밑면의 지름은 $${dVal}\\text{ cm}$이고 높이는 $${hVal}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 25 (번호 43) - 3단계
  T.push({
    id: 'w63121',
    name: '기울어진 원기둥의 높이와 밑면의 지름 구하기',
    pages: [43],
    level: 3,
    gen(R) {
      const color = R.pick(COLORS);
      const triples = [
        [3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17],
        [12, 16, 20], [7, 24, 25], [15, 20, 25], [10, 24, 26], [18, 24, 30]
      ];
      const [r, h, diag] = R.pick(triples);
      const ask = R.pick(['높이', '밑면의 반지름', '밑면의 지름', '높이와 밑면의 반지름의 합']);
      let answer, sol;
      if (ask === '높이') {
        answer = h;
        sol = `원기둥의 높이는 두 밑면 사이의 수직 거리이므로 $${h}\\text{ cm}$이다.`;
      } else if (ask === '밑면의 반지름') {
        answer = r;
        sol = `원기둥의 밑면의 반지름은 $${r}\\text{ cm}$이다.`;
      } else if (ask === '밑면의 지름') {
        answer = r * 2;
        sol = `밑면의 반지름이 $${r}\\text{ cm}$이므로 밑면의 지름은 $${r} \\times 2 = ${r * 2}\\text{ cm}$이다.`;
      } else {
        answer = h + r;
        sol = `원기둥의 높이는 $${h}\\text{ cm}$이고 밑면의 반지름은 $${r}\\text{ cm}$이므로 합은 $${h} + ${r} = ${h + r}(\\text{cm})$이다.`;
      }
      return {
        question: `원기둥의 ${ask}${H.josa(ask, '은는')} 몇 $\\text{cm}$인지 구하세요.`,
        figure: {
          tool: 'drawCylinderE224H',
          input: {
            mode: 'single',
            orient: 'tilt',
            color,
            rLabel: `${r} cm`,
            hLabel: `${h} cm`,
            diagLabel: `${diag} cm`
          }
        },
        answer,
        solution: sol
      };
    }
  });

  // 묶음 26, 27 (번호 44, 45) - 2단계
  T.push({
    id: 'w63122',
    name: '원뿔의 높이·모선의 길이·밑면의 반지름 구하기',
    pages: [44, 45],
    level: 2,
    gen(R) {
      const color = R.pick(COLORS);
      const tilt = R.pick([false, true]);
      const triples = [
        [3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10],
        [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15],
        [8, 15, 17], [15, 8, 17], [12, 16, 20], [7, 24, 25]
      ];
      const [r, h, s] = R.pick(triples);
      const d = r * 2;
      const ask = R.pick(['높이', '모선의 길이', '밑면의 반지름', '밑면의 지름']);
      const figInput = {
        mode: 'cone',
        color,
        tilt,
        slantLabel: `${s} cm`,
        heightLabel: `${h} cm`,
        rightAngle: true
      };
      if (tilt) {
        figInput.dLabel = `${d} cm`;
      } else {
        figInput.rLabel = `${r} cm`;
      }
      let answer, sol;
      if (ask === '높이') {
        answer = h;
        sol = `원뿔의 꼭짓점에서 밑면에 수직인 선분의 길이가 높이이므로 $${h}\\text{ cm}$이다.`;
      } else if (ask === '모선의 길이') {
        answer = s;
        sol = `원뿔의 꼭짓점과 밑면인 원 둘레의 한 점을 이은 선분이 모선이므로 $${s}\\text{ cm}$이다.`;
      } else if (ask === '밑면의 반지름') {
        answer = r;
        sol = tilt
          ? `밑면의 지름이 $${d}\\text{ cm}$이므로 반지름은 $${d} \\div 2 = ${r}(\\text{cm})$이다.`
          : `원뿔의 밑면의 반지름은 $${r}\\text{ cm}$이다.`;
      } else {
        answer = d;
        sol = tilt
          ? `원뿔의 밑면의 지름은 $${d}\\text{ cm}$이다.`
          : `밑면의 반지름이 $${r}\\text{ cm}$이므로 지름은 $${r} \\times 2 = ${d}(\\text{cm})$이다.`;
      }
      return {
        question: `원뿔의 ${ask}${H.josa(ask, '은는')} 몇 $\\text{cm}$인지 구하세요.`,
        figure: {
          tool: 'drawConeCylE227H',
          input: figInput
        },
        answer,
        solution: sol
      };
    }
  });

  // 묶음 30 (번호 49, 50) - 4단계
  T.push({
    id: 'w63123',
    name: '원뿔을 보고 돌리기 전의 평면도형의 넓이 구하기',
    pages: [49, 50],
    level: 4,
    gen(R) {
      const color = R.pick(COLORS);
      const triples = [
        [3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10],
        [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15],
        [8, 15, 17], [15, 8, 17], [7, 24, 25], [12, 16, 20],
        [15, 20, 25], [10, 24, 26], [18, 24, 30]
      ];
      const [r, h, s] = R.pick(triples);
      const d = r * 2;
      const showDiam = R.pick([true, false]);
      const area = (r * h) / 2;
      return {
        question: '다음 입체도형은 어떤 평면도형의 한 변을 축으로 하여 한 바퀴 돌려 만든 것입니다. 돌리기 전의 평면도형의 넓이는 몇 $\\text{cm}^2$인지 구하세요.',
        figure: {
          tool: 'drawConeE230H',
          input: {
            mode: 'cone',
            color,
            showHeight: true,
            showSlant: true,
            showRadius: !showDiam,
            showDiam: showDiam,
            heightLabel: `${h} cm`,
            slantLabel: `${s} cm`,
            radiusLabel: `${r} cm`,
            diamLabel: `${d} cm`
          }
        },
        answer: area,
        solution: `돌리기 전의 평면도형은 밑변이 $${r}\\text{ cm}$, 높이가 $${h}\\text{ cm}$인 직각삼각형이므로 넓이는 $${r} \\times ${h} \\div 2 = ${area}(\\text{cm}^2)$이다.`
      };
    }
  });

  return {
    unit: 'w631',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return FIXQ(H.norm(t.gen(H.rng(seed))));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w631',e)}}
