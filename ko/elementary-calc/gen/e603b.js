// ---- e603b
if(!CALLS['e603b']){CALLS['e603b']=1;try{
/**
 * drawPercentShadede603b(input) : 다양한 등분 도형(마름모 4등분, 직사각형 빗선 삼각형 8등분, 육각별 12등분)의 색칠된 부분을 그린다.
 * 필드:
 *   - shape: 'diamond4' | 'rectTri8' | 'hexStar12'
 *   - shaded: number[] (색칠할 영역 인덱스 배열, 0부터 시작)
 * 예시: { "shape": "diamond4", "shaded": [0, 2] }
 */
function drawPercentShadede603b(input) {
  const shape = input.shape || 'diamond4';
  const shaded = new Set(input.shaded || []);
  const W = 220, H = 170;
  const stroke = '#176E5C', fill = '#AEDDCF', bg = '#FFFFFF', dash = '#1B3A5B';
  let body = '';

  if (shape === 'diamond4') {
    const cx = 110, cy = 85, r = 68;
    const pts = [
      `${cx},${cy - r} ${cx - r},${cy} ${cx},${cy}`,
      `${cx},${cy - r} ${cx + r},${cy} ${cx},${cy}`,
      `${cx - r},${cy} ${cx},${cy + r} ${cx},${cy}`,
      `${cx + r},${cy} ${cx},${cy + r} ${cx},${cy}`
    ];
    for (let i = 0; i < 4; i++) {
      body += `<polygon points="${pts[i]}" fill="${shaded.has(i) ? fill : bg}" stroke="none"/>`;
    }
    body += `<polygon points="${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}" fill="none" stroke="${stroke}" stroke-width="2"/>`;
    body += `<line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy + r}" stroke="${dash}" stroke-width="1.3" stroke-dasharray="4,3"/>`;
    body += `<line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${dash}" stroke-width="1.3" stroke-dasharray="4,3"/>`;
  } else if (shape === 'rectTri8') {
    const x0 = 30, y0 = 25, cw = 40, ch = 120;
    for (let k = 0; k < 4; k++) {
      const xL = x0 + k * cw, xR = xL + cw, yT = y0, yB = y0 + ch;
      const triLow = `${xL},${yT} ${xL},${yB} ${xR},${yB}`;
      const triHigh = `${xL},${yT} ${xR},${yT} ${xR},${yB}`;
      body += `<polygon points="${triLow}" fill="${shaded.has(2 * k) ? fill : bg}" stroke="none"/>`;
      body += `<polygon points="${triHigh}" fill="${shaded.has(2 * k + 1) ? fill : bg}" stroke="none"/>`;
      body += `<line x1="${xL}" y1="${yT}" x2="${xR}" y2="${yB}" stroke="${stroke}" stroke-width="1.5"/>`;
      if (k > 0) {
        body += `<line x1="${xL}" y1="${yT}" x2="${xL}" y2="${yB}" stroke="${dash}" stroke-width="1.3" stroke-dasharray="4,3"/>`;
      }
    }
    body += `<rect x="${x0}" y="${y0}" width="${cw * 4}" height="${ch}" fill="none" stroke="${stroke}" stroke-width="2"/>`;
  } else if (shape === 'hexStar12') {
    const cx = 110, cy = 85, s = 38, h = s * Math.sqrt(3) / 2;
    const V = [
      [cx, cy - 2 * h],
      [cx - 1.5 * s, cy - h], [cx - 0.5 * s, cy - h], [cx + 0.5 * s, cy - h], [cx + 1.5 * s, cy - h],
      [cx - s, cy], [cx, cy], [cx + s, cy],
      [cx - 1.5 * s, cy + h], [cx - 0.5 * s, cy + h], [cx + 0.5 * s, cy + h], [cx + 1.5 * s, cy + h],
      [cx, cy + 2 * h]
    ];
    const tris = [
      [0, 2, 3],
      [1, 5, 2], [2, 5, 6], [2, 6, 3], [3, 6, 7], [3, 7, 4],
      [5, 8, 9], [5, 9, 6], [6, 9, 10], [6, 10, 7], [7, 10, 11],
      [9, 12, 10]
    ];
    const pStr = (idxArr) => idxArr.map(i => `${V[i][0].toFixed(1)},${V[i][1].toFixed(1)}`).join(' ');
    for (let i = 0; i < 12; i++) {
      body += `<polygon points="${pStr(tris[i])}" fill="${shaded.has(i) ? fill : bg}" stroke="none"/>`;
    }
    const outerEdges = [
      [0, 2], [2, 1], [1, 5], [5, 8], [8, 9], [9, 12],
      [12, 10], [10, 11], [11, 7], [7, 4], [4, 3], [3, 0]
    ];
    const innerLines = [
      [1, 4], [8, 11], [5, 7],
      [0, 8], [2, 12], [4, 12],
      [0, 11], [1, 12], [3, 12]
    ];
    for (const [a, b] of innerLines) {
      body += `<line x1="${V[a][0].toFixed(1)}" y1="${V[a][1].toFixed(1)}" x2="${V[b][0].toFixed(1)}" y2="${V[b][1].toFixed(1)}" stroke="${dash}" stroke-width="1.2" stroke-dasharray="3,3"/>`;
    }
    for (const [a, b] of outerEdges) {
      body += `<line x1="${V[a][0].toFixed(1)}" y1="${V[a][1].toFixed(1)}" x2="${V[b][0].toFixed(1)}" y2="${V[b][1].toFixed(1)}" stroke="${stroke}" stroke-width="2"/>`;
    }
  }

  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

const NEW_TOOLS = {
  drawPercentShadede603b: function (input) { return drawPercentShadede603b(input); }
};

REGISTER((function (H) {
  const T = [];

  // e603b01: p.1 시간에 대한 거리의 비율 (표와 빈칸 채우기)
  T.push({
    id: 'e603b01',
    name: '걸린 시간에 대한 달린 거리의 비율 - 빈칸 채우기',
    pages: [1],
    level: 2,
    gen(R) {
      const isPerson = R.int(0, 1) === 0;
      const colors = ['노랑', '초록', '파랑', '주황', '분홍'];
      const headerColor = R.pick(colors);
      if (isPerson) {
        const names = R.sample(['태우', '민지', '준호', '서연', '지훈', '수아', '민재', '하은'], 2);
        const t1 = R.pick([10, 12, 15, 20, 25]);
        const v1 = R.int(3, 8);
        const d1 = t1 * v1;
        let t2 = R.pick([10, 12, 15, 20, 25]);
        while (t2 === t1) t2 = R.pick([10, 12, 15, 20, 25]);
        let v2 = R.int(3, 8);
        while (v2 === v1) v2 = R.int(3, 8);
        const d2 = t2 * v2;

        const figure = {
          tool: 'drawRoundTableE179H',
          input: {
            headers: ['이름', '달린 거리(m)', '걸린 시간(초)'],
            rows: [
              [names[0], d1, t1],
              [names[1], d2, t2]
            ],
            firstColShade: true,
            headerColor
          }
        };
        const correct = `${d1}, ${v1}, ${d2}, ${t2}, ${v2}`;
        const wrongs = [
          `${v1}, ${d1}, ${d2}, ${t2}, ${v2}`,
          `${d1}, ${v1}, ${t2}, ${d2}, ${v2}`,
          `${d1}, ${v1 + 1}, ${d2}, ${t2}, ${v2}`,
          `${d1}, ${v1}, ${d2}, ${t2}, ${v2 + 1}`,
          `${t1}, ${v1}, ${d2}, ${t2}, ${v2}`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        const question = `${names[0]}${H.josa(names[0], '과와')} ${names[1]}${H.josa(names[1], '이가')} 달린 거리와 걸린 시간입니다. 걸린 시간에 대한 달린 거리의 비율을 각각 구할 때 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n• ${names[0]} : $\\frac{㉠}{${t1}}(=㉡)$\n• ${names[1]} : $\\frac{㉢}{㉣}(=㉤)$`;
        const solution = `걸린 시간에 대한 달린 거리의 비율은 $($달린 거리$)\\div($걸린 시간$)$이므로 ${names[0]}는 $\\frac{${d1}}{${t1}}(=${v1})$, ${names[1]}는 $\\frac{${d2}}{${t2}}(=${v2})$이다.`;
        return { question, figure, choices, answer, solution };
      } else {
        const labels = R.pick([['가', '나'], ['다', '라'], ['A', 'B']]);
        const veh = R.pick(['버스', '기차', '자동차']);
        const t1 = R.int(2, 6);
        const v1 = R.pick([50, 60, 70, 80, 90]);
        const d1 = t1 * v1;
        let t2 = R.int(2, 6);
        while (t2 === t1) t2 = R.int(2, 6);
        let v2 = R.pick([50, 60, 70, 80, 90]);
        while (v2 === v1) v2 = R.pick([50, 60, 70, 80, 90]);
        const d2 = t2 * v2;

        const figure = {
          tool: 'drawRoundTableE179H',
          input: {
            headers: [veh, '달린 거리(km)', '걸린 시간(시간)'],
            rows: [
              [labels[0], d1, t1],
              [labels[1], d2, t2]
            ],
            firstColShade: true,
            headerColor
          }
        };
        const correct = `${d1}, ${v1}, ${d2}, ${t2}, ${v2}`;
        const wrongs = [
          `${v1}, ${d1}, ${d2}, ${t2}, ${v2}`,
          `${d1}, ${v1}, ${t2}, ${d2}, ${v2}`,
          `${d1}, ${v1 + 10}, ${d2}, ${t2}, ${v2}`,
          `${d1}, ${v1}, ${d2}, ${t2}, ${v2 - 10}`,
          `${t1}, ${v1}, ${d2}, ${t2}, ${v2}`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        const question = `${labels[0]}${H.josa(labels[0], '과와')} ${labels[1]} 두 ${veh}가 달린 거리와 걸린 시간입니다. 걸린 시간에 대한 달린 거리의 비율을 각각 구할 때 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n• ${labels[0]} : $\\frac{㉠}{${t1}}(=㉡)$\n• ${labels[1]} : $\\frac{㉢}{㉣}(=㉤)$`;
        const solution = `걸린 시간에 대한 달린 거리의 비율은 ${labels[0]}가 $\\frac{${d1}}{${t1}}(=${v1})$, ${labels[1]}가 $\\frac{${d2}}{${t2}}(=${v2})$이다.`;
        return { question, figure, choices, answer, solution };
      }
    }
  });

  // e603b02: p.2 걸린 시간에 대한 간 거리의 비율 구하기 (문장제)
  T.push({
    id: 'e603b02',
    name: '걸린 시간에 대한 간 거리의 비율 구하기',
    pages: [2],
    level: 2,
    gen(R) {
      const items = [
        { veh: '자동차', vList: [55, 60, 65, 70, 75, 80, 85], tList: [2, 3, 4, 5] },
        { veh: '기차', vList: [80, 90, 95, 100, 110, 120], tList: [2, 3, 4, 5] },
        { veh: '열차', vList: [75, 80, 85, 90, 100, 115], tList: [3, 4, 5, 6] },
        { veh: '전기 자전거', vList: [18, 20, 22, 24, 25, 28], tList: [2, 3, 4] },
        { veh: '자전거', vList: [12, 14, 15, 16, 18, 20], tList: [2, 3, 4] }
      ];
      const item = R.pick(items);
      const v = R.pick(item.vList);
      const t = R.pick(item.tList);
      const d = v * t;
      const mode = R.int(0, 1);
      const question = mode === 0
        ? `$${d}\\text{ km}$를 가는 데 $${t}$시간이 걸리는 ${item.veh}가 있습니다. 이 ${item.veh}가 $${d}\\text{ km}$를 가는 데 걸린 시간에 대한 간 거리의 비율을 구하세요.`
        : `${item.veh}를 타고 $${t}$시간 동안 $${d}\\text{ km}$를 갔습니다. ${item.veh}가 $${d}\\text{ km}$를 가는 데 걸린 시간에 대한 간 거리의 비율을 구하세요.`;
      const answer = v;
      const solution = `걸린 시간에 대한 간 거리의 비율은 $\\frac{${d}}{${t}}=${v}$이다.`;
      return { question, answer, solution };
    }
  });

  // e603b03: p.3 넓이에 대한 인구의 비율 (표와 빈칸 채우기)
  T.push({
    id: 'e603b03',
    name: '넓이에 대한 인구의 비율 - 빈칸 채우기',
    pages: [3],
    level: 2,
    gen(R) {
      const labels = R.pick([['가', '나'], ['다', '라'], ['마', '바']]);
      const a1 = R.int(4, 12);
      const r1 = R.pick([400, 500, 600, 700, 800, 900, 1100, 1200, 1500]);
      const p1 = a1 * r1;
      let a2 = R.int(4, 12);
      while (a2 === a1) a2 = R.int(4, 12);
      let r2 = R.pick([400, 500, 600, 700, 800, 900, 1100, 1200, 2000]);
      while (r2 === r1) r2 = R.pick([400, 500, 600, 700, 800, 900, 1100, 1200, 2000]);
      const p2 = a2 * r2;

      const headerColor = R.pick(['초록', '노랑', '파랑', '주황', '분홍']);
      const figure = {
        tool: 'drawTableE163H',
        input: {
          layout: 'rowHeader',
          rows: [
            ['지역', labels[0], labels[1]],
            ['인구(명)', p1, p2],
            ['넓이(km²)', a1, a2]
          ],
          headerColor
        }
      };
      const correct = `${p1}, ${r1}, ${p2}, ${a2}, ${r2}`;
      const wrongs = [
        `${r1}, ${p1}, ${p2}, ${a2}, ${r2}`,
        `${p1}, ${r1}, ${a2}, ${p2}, ${r2}`,
        `${p1}, ${r1 + 100}, ${p2}, ${a2}, ${r2}`,
        `${p1}, ${r1}, ${p2}, ${a2}, ${r2 - 100}`,
        `${p2}, ${r1}, ${p1}, ${a2}, ${r2}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = `${labels[0]}${H.josa(labels[0], '과와')} ${labels[1]} 지역의 인구와 넓이입니다. 두 지역의 넓이에 대한 인구의 비율을 각각 구할 때 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n• ${labels[0]} : $\\frac{㉠}{${a1}}(=㉡)$\n• ${labels[1]} : $\\frac{㉢}{㉣}(=㉤)$`;
      const solution = `넓이에 대한 인구의 비율은 ${labels[0]} 지역이 $\\frac{${p1}}{${a1}}(=${r1})$이고, ${labels[1]} 지역이 $\\frac{${p2}}{${a2}}(=${r2})$이다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // e603b04: p.4 (1),(2),(4),(5),(6) 표를 보고 특정 마을의 넓이에 대한 인구의 비율 구하기
  T.push({
    id: 'e603b04',
    name: '넓이에 대한 인구의 비율 구하기',
    pages: [4],
    level: 2,
    gen(R) {
      const count = R.pick([2, 3]);
      const names = count === 2 ? ['가', '나'] : ['가', '나', '다'];
      const areas = R.sample([8, 10, 12, 14, 15, 16, 18, 20], count);
      const rates = R.sample([650, 750, 800, 850, 900, 1100, 1200, 1400, 1500, 1600], count);
      const pops = areas.map((a, i) => a * rates[i]);
      const targetIdx = R.int(0, count - 1);
      const targetName = names[targetIdx];

      const headerColor = R.pick(['초록', '노랑', '파랑', '주황', '분홍']);
      const figure = {
        tool: 'drawTableE163H',
        input: {
          layout: 'rowHeader',
          rows: [
            ['마을', ...names],
            ['인구(명)', ...pops],
            ['넓이(km²)', ...areas]
          ],
          headerColor
        }
      };
      const labelStr = names.join(', ');
      const question = `${labelStr} 마을의 인구와 넓이를 나타낸 표입니다. ${targetName} 마을의 넓이에 대한 인구의 비율을 구하세요.`;
      const answer = rates[targetIdx];
      const solution = `${targetName} 마을의 넓이에 대한 인구의 비율은 $\\frac{${pops[targetIdx]}}{${areas[targetIdx]}}=${answer}$이다.`;
      return { question, figure, answer, solution };
    }
  });

  // e603b05: p.4 (3),(7) 넓이에 대한 인구의 비율 비교하기
  T.push({
    id: 'e603b05',
    name: '넓이에 대한 인구의 비율 비교하기',
    pages: [4],
    level: 3,
    gen(R) {
      const isThree = R.int(0, 1) === 1;
      const headerColor = R.pick(['초록', '노랑', '파랑', '주황', '분홍']);
      if (!isThree) {
        const names = R.pick([['가', '나'], ['다', '라'], ['햇살', '푸른'], ['소망', '행복']]);
        const areas = R.sample([10, 12, 15, 16, 20, 25], 3);
        const rates = R.sample([700, 850, 900, 1200, 1400, 1500, 1600], 3);
        const pops = areas.map((a, i) => a * rates[i]);
        const names3 = ['가', '나', '다'];
        const figure = {
          tool: 'drawTableE163H',
          input: {
            layout: 'rowHeader',
            rows: [
              ['마을', ...names3],
              ['인구(명)', ...pops],
              ['넓이(km²)', ...areas]
            ],
            headerColor
          }
        };
        let maxIdx = 0;
        for (let i = 1; i < 3; i++) if (rates[i] > rates[maxIdx]) maxIdx = i;
        let minIdx = 0;
        for (let i = 1; i < 3; i++) if (rates[i] < rates[minIdx]) minIdx = i;

        const askHigh = R.int(0, 1) === 0;
        const correct = askHigh ? `${names3[maxIdx]} 마을 (${rates[maxIdx]})` : `${names3[minIdx]} 마을 (${rates[minIdx]})`;
        const wrongs = [];
        for (let i = 0; i < 3; i++) {
          for (let j = 0; j < 3; j++) {
            const cand = `${names3[i]} 마을 (${rates[j]})`;
            if (cand !== correct) wrongs.push(cand);
          }
        }
        const { choices, answer } = H.choices(R, correct, wrongs);
        const question = `가, 나, 다 마을의 인구와 넓이입니다. 넓이에 대한 인구의 비율이 가장 ${askHigh ? '높은' : '낮은'} 마을과 그 비율을 바르게 짝 지은 것을 고르세요.`;
        const solution = `넓이에 대한 인구의 비율은 가 마을이 $\\frac{${pops[0]}}{${areas[0]}}=${rates[0]}$, 나 마을이 $\\frac{${pops[1]}}{${areas[1]}}=${rates[1]}$, 다 마을이 $\\frac{${pops[2]}}{${areas[2]}}=${rates[2]}$이므로 가장 ${askHigh ? '높은' : '낮은'} 마을은 ${correct}이다.`;
        return { question, figure, choices, answer, solution };
      } else {
        const names = ['가', '나', '다'];
        const areas = R.sample([10, 12, 15, 16, 20, 25], 3);
        const rates = R.sample([650, 800, 850, 900, 1100, 1200, 1500], 3);
        const pops = areas.map((a, i) => a * rates[i]);
        const figure = {
          tool: 'drawTableE163H',
          input: {
            layout: 'rowHeader',
            rows: [
              ['마을', ...names],
              ['인구(명)', ...pops],
              ['넓이(km²)', ...areas]
            ],
            headerColor
          }
        };
        const order = [0, 1, 2].sort((a, b) => rates[b] - rates[a]);
        const correct = order.map(i => names[i]).join(' → ');
        const allPerms = [
          '가 → 나 → 다', '가 → 다 → 나',
          '나 → 가 → 다', '나 → 다 → 가',
          '다 → 가 → 나', '다 → 나 → 가'
        ].filter(s => s !== correct);
        const { choices, answer } = H.choices(R, correct, allPerms);
        const question = `가, 나, 다 마을의 인구와 넓이입니다. 넓이에 대한 인구의 비율이 높은 마을부터 차례로 나열한 것을 고르세요.`;
        const solution = `넓이에 대한 인구의 비율은 가 마을이 $${rates[0]}$, 나 마을이 $${rates[1]}$, 다 마을이 $${rates[2]}$이므로 높은 마을부터 나열하면 ${correct}이다.`;
        return { question, figure, choices, answer, solution };
      }
    }
  });

  // e603b06: p.5 소금물/설탕물/물감에서 기준량, 비교하는 양, 비율 구하기
  T.push({
    id: 'e603b06',
    name: '용액과 물감에서 두 양의 비율 알아보기',
    pages: [5],
    level: 2,
    gen(R) {
      const scenarios = [
        { solute: '소금', solutionName: '소금물', pairs: [[10, 90], [15, 85], [20, 80], [25, 75], [30, 70], [40, 160], [50, 200], [60, 140], [36, 164]] },
        { solute: '설탕', solutionName: '설탕물', pairs: [[12, 88], [18, 82], [20, 80], [25, 75], [35, 65], [45, 155], [50, 200], [30, 120], [48, 152]] }
      ];
      const sc = R.pick(scenarios);
      const [soluteG, waterG] = R.pick(sc.pairs);
      const totalG = soluteG + waterG;

      const subType = R.int(0, 1);
      const figure = {
        tool: 'drawPercentBoxE209H',
        input: {
          mode: 'box',
          lines: [`물 ${waterG} g에 ${sc.solute} ${soluteG} g을 녹여 ${sc.solutionName} ${totalG} g을 만들었습니다.`],
          align: 'center'
        }
      };

      if (subType === 0) {
        const g = H.gcd(soluteG, totalG);
        const num = soluteG / g, den = totalG / g;
        const fracTex = `$\\frac{${num}}{${den}}$`;
        const w1 = `$\\frac{${soluteG}}{${waterG}}$`;
        const g2 = H.gcd(waterG, totalG);
        const w2 = `$\\frac{${waterG / g2}}{${totalG / g2}}$`;
        const w3 = `$\\frac{${den}}{${num}}$`;
        const w4 = `$\\frac{${num + 1}}{${den}}$`;
        const w5 = `$\\frac{${num}}{${den + 1}}$`;
        const { choices, answer } = H.choices(R, fracTex, [w1, w2, w3, w4, w5]);
        const question = `다음 설명을 보고 ${sc.solutionName} 양에 대한 ${sc.solute} 양의 비율을 기약분수로 나타낸 것을 고르세요.`;
        const solution = `기준량인 ${sc.solutionName}의 양은 $${totalG}\\text{ g}$, 비교하는 양인 ${sc.solute}의 양은 $${soluteG}\\text{ g}$이므로 비율은 $\\frac{${soluteG}}{${totalG}}=\\frac{${num}}{${den}}$이다.`;
        return { question, figure, choices, answer, solution };
      } else {
        const correct = `기준량: ${totalG} g, 비교하는 양: ${soluteG} g`;
        const wrongs = [
          `기준량: ${soluteG} g, 비교하는 양: ${totalG} g`,
          `기준량: ${waterG} g, 비교하는 양: ${soluteG} g`,
          `기준량: ${soluteG} g, 비교하는 양: ${waterG} g`,
          `기준량: ${totalG} g, 비교하는 양: ${waterG} g`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        const question = `다음에서 ${sc.solutionName} 양에 대한 ${sc.solute} 양의 비율을 구하려고 합니다. 기준량과 비교하는 양을 바르게 짝 지은 것을 고르세요.`;
        const solution = `${sc.solutionName} 양에 대한 ${sc.solute} 양의 비율에서 기준량은 ${sc.solutionName}의 양인 $${totalG}\\text{ g}$이고, 비교하는 양은 ${sc.solute}의 양인 $${soluteG}\\text{ g}$이다.`;
        return { question, figure, choices, answer, solution };
      }
    }
  });

  // e603b07: p.6 물감 양의 비율을 비교하여 누가 만든 물감이 더 진한지 구하기
  T.push({
    id: 'e603b07',
    name: '흰색 물감 양에 대한 색 물감 양의 비율과 진하기 비교',
    pages: [6],
    level: 3,
    gen(R) {
      const namePairs = [
        ['혜수', '지우'], ['태호', '은지'], ['민수', '수빈'],
        ['준호', '서연'], ['현우', '유나'], ['도윤', '하은']
      ];
      const paintTypes = [
        { color: '검은색', result: '회색' },
        { color: '파란색', result: '하늘색' },
        { color: '빨간색', result: '분홍색' },
        { color: '초록색', result: '연두색' }
      ];
      const names = R.pick(namePairs);
      const pt = R.pick(paintTypes);

      const whites = R.sample([100, 200, 250, 400, 450, 500], 2);
      const rates = R.sample([2, 3, 4, 5, 6, 8], 2); // 백분율 기준
      const c1 = (whites[0] * rates[0]) / 100;
      const c2 = (whites[1] * rates[1]) / 100;
      // 자연수가 되도록 보장 (whites의 공약수 조정)
      const validPairs = [
        [200, 6, 250, 15], [500, 25, 450, 18], [200, 8, 300, 15],
        [250, 10, 400, 24], [300, 9, 200, 10], [400, 16, 500, 30],
        [200, 12, 250, 10], [500, 20, 300, 18], [400, 20, 250, 15],
        [300, 12, 500, 15]
      ];
      const [w1, col1, w2, col2] = R.pick(validPairs);
      const r1 = +(col1 / w1).toFixed(3);
      const r2 = +(col2 / w2).toFixed(3);
      const darkerName = r1 > r2 ? names[0] : names[1];
      const lighterName = r1 > r2 ? names[1] : names[0];

      const headerColor = R.pick(['초록', '노랑', '파랑', '주황', '분홍']);
      const figure = {
        tool: 'drawTableE163H',
        input: {
          layout: 'rowHeader',
          rows: [
            ['이름', names[0], names[1]],
            ['흰색 물감(mL)', w1, w2],
            [`${pt.color} 물감(mL)`, col1, col2]
          ],
          headerColor
        }
      };

      const correct = `${names[0]}: ${r1}, ${names[1]}: ${r2} / 더 진한 사람: ${darkerName}`;
      const wrongs = [
        `${names[0]}: ${r1}, ${names[1]}: ${r2} / 더 진한 사람: ${lighterName}`,
        `${names[0]}: ${r2}, ${names[1]}: ${r1} / 더 진한 사람: ${darkerName}`,
        `${names[0]}: ${r2}, ${names[1]}: ${r1} / 더 진한 사람: ${lighterName}`,
        `${names[0]}: ${(r1 * 2).toFixed(2)}, ${names[1]}: ${r2} / 더 진한 사람: ${darkerName}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = `${names[0]}${H.josa(names[0], '과와')} ${names[1]}${H.josa(names[1], '이가')} 흰색 물감과 ${pt.color} 물감을 섞어 ${pt.result} 물감을 만들었습니다. 각 학생이 만든 물감에서 흰색 물감 양에 대한 ${pt.color} 물감 양의 비율(소수)과 더 진한 ${pt.result} 물감을 만든 사람을 바르게 짝 지은 것을 고르세요.`;
      const solution = `흰색 물감 양에 대한 ${pt.color} 물감 양의 비율은 ${names[0]}가 $\\frac{${col1}}{${w1}}=${r1}$이고, ${names[1]}가 $\\frac{${col2}}{${w2}}=${r2}$이므로 ${darkerName}${H.josa(darkerName, '이가')} 만든 ${pt.result} 물감이 더 진하다.`;
      return { question, figure, choices, answer, solution };
    }
  });

  // e603b08: p.7 비율에 100을 곱하여 백분율 구하기 (빈칸)
  T.push({
    id: 'e603b08',
    name: '비율에 100을 곱하여 백분율로 나타내기',
    pages: [7],
    level: 1,
    gen(R) {
      const isFrac = R.int(0, 1) === 0;
      if (isFrac) {
        const dens = [4, 5, 10, 20, 25, 50, 100];
        const den = R.pick(dens);
        let num = R.int(1, den - 1);
        if (den !== 100) {
          while (H.gcd(num, den) !== 1) num = R.int(1, den - 1);
        }
        const pct = (num * 100) / den;
        const question = `비율을 백분율로 나타내려고 합니다. □ 안에 알맞은 수를 쓰세요.\n$\\frac{${num}}{${den}} \\rightarrow \\frac{${num}}{${den}} \\times 100 =$ □$(\\%)$`;
        const answer = pct;
        const solution = `$\\frac{${num}}{${den}} \\times 100 = ${pct}$이므로 $${pct}\\%$이다.`;
        return { question, answer, solution };
      } else {
        const pct = R.int(11, 135);
        const dec = (pct / 100).toString();
        const question = `비율을 백분율로 나타내려고 합니다. □ 안에 알맞은 수를 쓰세요.\n$${dec} \\rightarrow ${dec} \\times 100 =$ □$(\\%)$`;
        const answer = pct;
        const solution = `$${dec} \\times 100 = ${pct}$이므로 $${pct}\\%$이다.`;
        return { question, answer, solution };
      }
    }
  });

  // e603b09: p.8 색칠한 부분은 전체의 몇 %인지 구하기
  T.push({
    id: 'e603b09',
    name: '도형에서 색칠한 부분은 전체의 몇 %인지 구하기',
    pages: [8],
    level: 2,
    gen(R) {
      const shapeType = R.pick(['grid100', 'grid20', 'grid16', 'grid25', 'pie5', 'pie10', 'diamond4', 'rectTri8', 'hexStar12']);
      const color = R.pick(['파랑', '보라', '주황', '초록', '분홍']);
      let figure, total, count, pct;

      if (shapeType === 'grid100') {
        total = 100;
        count = R.int(15, 85);
        pct = count;
        figure = { tool: 'drawRatioGeoE206H', input: { mode: 'grid', rows: 10, cols: 10, shaded: count, color } };
      } else if (shapeType === 'grid20') {
        total = 20;
        count = R.int(2, 18);
        pct = count * 5;
        const [r, c] = R.pick([[2, 10], [4, 5], [5, 4]]);
        figure = { tool: 'drawRatioGeoE206H', input: { mode: 'grid', rows: r, cols: c, shaded: count, color } };
      } else if (shapeType === 'grid16') {
        total = 16;
        count = R.pick([4, 8, 12]);
        pct = (count * 100) / 16;
        figure = { tool: 'drawRatioGeoE206H', input: { mode: 'grid', rows: 4, cols: 4, shaded: count, color } };
      } else if (shapeType === 'grid25') {
        total = 25;
        count = R.int(3, 22);
        pct = count * 4;
        figure = { tool: 'drawRatioGeoE206H', input: { mode: 'grid', rows: 5, cols: 5, shaded: count, color } };
      } else if (shapeType === 'pie5') {
        total = 5;
        count = R.int(1, 4);
        pct = count * 20;
        const idxs = R.sample([0, 1, 2, 3, 4], count);
        figure = { tool: 'drawRatioGeoE206H', input: { mode: 'pie', parts: 5, shaded: idxs, color } };
      } else if (shapeType === 'pie10') {
        total = 10;
        count = R.int(1, 9);
        pct = count * 10;
        const idxs = R.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], count);
        figure = { tool: 'drawRatioGeoE206H', input: { mode: 'pie', parts: 10, shaded: idxs, color } };
      } else if (shapeType === 'diamond4') {
        total = 4;
        count = R.int(1, 3);
        pct = count * 25;
        const idxs = R.sample([0, 1, 2, 3], count);
        figure = { tool: 'drawPercentShadede603b', input: { shape: 'diamond4', shaded: idxs } };
      } else if (shapeType === 'rectTri8') {
        total = 8;
        count = R.pick([2, 4, 6]);
        pct = (count * 100) / 8;
        const idxs = R.sample([0, 1, 2, 3, 4, 5, 6, 7], count);
        figure = { tool: 'drawPercentShadede603b', input: { shape: 'rectTri8', shaded: idxs } };
      } else {
        total = 12;
        count = R.pick([3, 6, 9]);
        pct = (count * 100) / 12;
        const idxs = R.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], count);
        figure = { tool: 'drawPercentShadede603b', input: { shape: 'hexStar12', shaded: idxs } };
      }

      const question = `색칠한 부분은 전체의 몇 $\\%$인지 구하세요.`;
      const answer = pct;
      const solution = `전체를 똑같이 $${total}$칸으로 나눈 것 중의 $${count}$칸이므로 $\\frac{${count}}{${total}} \\times 100 = ${pct}(\\%)$이다.`;
      return { question, figure, answer, solution };
    }
  });

  // e603b10: p.9 분수 또는 소수 비율을 백분율로 나타내기
  T.push({
    id: 'e603b10',
    name: '분수나 소수로 나타낸 비율을 백분율로 나타내기',
    pages: [9],
    level: 2,
    gen(R) {
      const sub = R.int(0, 2);
      if (sub === 0) {
        // 진분수 (분모 4, 5, 8, 10, 20, 25, 40, 50, 100)
        const den = R.pick([4, 5, 8, 10, 20, 25, 40, 50, 100]);
        let num = R.int(1, den - 1);
        if (den !== 100) {
          while (H.gcd(num, den) !== 1) num = R.int(1, den - 1);
        }
        const pct = +((num * 100) / den).toFixed(2);
        const question = `다음 비율을 백분율로 나타내면 몇 $\\%$인지 구하세요.\n$$\\frac{${num}}{${den}}$$`.replace(/\$\$/g, '$');
        const answer = pct;
        const solution = `$\\frac{${num}}{${den}} \\times 100 = ${pct}$이므로 $${pct}\\%$이다.`;
        return { question, answer, solution };
      } else if (sub === 1) {
        // 대분수 (예: 1 1/2, 2 1/2, 1 3/4, 3 1/5 등)
        const w = R.int(1, 3);
        const den = R.pick([2, 4, 5, 10, 20, 25]);
        let num = R.int(1, den - 1);
        while (H.gcd(num, den) !== 1) num = R.int(1, den - 1);
        const pct = w * 100 + (num * 100) / den;
        const question = `다음 비율을 백분율로 나타내면 몇 $\\%$인지 구하세요.\n$${w}\\frac{${num}}{${den}}$`;
        const answer = pct;
        const solution = `$${w}\\frac{${num}}{${den}} = \\frac{${w * den + num}}{${den}}$이므로 $\\frac{${w * den + num}}{${den}} \\times 100 = ${pct}(\\%)$이다.`;
        return { question, answer, solution };
      } else {
        // 소수 (0.04 ~ 10.3)
        const pct = R.pick([
          7, 9, 20, 35, 69, 81, 140, 160, 235, 294, 340, 425, 512, 762, 1030
        ]);
        const dec = pct / 100;
        const question = `다음 비율을 백분율로 나타내면 몇 $\\%$인지 구하세요.\n$${dec}$`;
        const answer = pct;
        const solution = `$${dec} \\times 100 = ${pct}$이므로 $${pct}\\%$이다.`;
        return { question, answer, solution };
      }
    }
  });

  // e603b11: p.10 (1)~(10) 백분율을 분수로 나타내기
  T.push({
    id: 'e603b11',
    name: '백분율을 분수로 나타내기',
    pages: [10],
    level: 2,
    gen(R) {
      const pctPool = [
        4, 8, 12, 15, 20, 24, 25, 28, 32, 35, 36, 38, 40, 45, 48,
        54, 55, 60, 64, 65, 72, 75, 80, 84, 85, 86, 90, 91, 95,
        120, 125, 140, 150, 160, 175, 225, 250, 350
      ];
      const pct = R.pick(pctPool);
      const g = H.gcd(pct, 100);
      const num = pct / g, den = 100 / g;
      const formatFrac = (n, d) => {
        if (n > d) {
          const w = Math.floor(n / d);
          const rem = n % d;
          return rem === 0 ? `$${w}$` : `$${w}\\frac{${rem}}{${d}}$`;
        }
        return `$\\frac{${n}}{${d}}$`;
      };
      const correct = formatFrac(num, den);
      const wrongs = [
        formatFrac(num + 1, den),
        num > 1 ? formatFrac(num - 1, den) : formatFrac(num + 2, den),
        formatFrac(num, den + 1),
        `$\\frac{${pct}}{10}$`,
        formatFrac(num + 2, den + 5)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = `백분율 $${pct}\\%$를 기약분수(또는 대분수)로 바르게 나타낸 것을 고르세요.`;
      const solution = `$${pct}\\% = \\frac{${pct}}{100}$이고 기약분수로 약분하면 ${correct}이다.`;
      return { question, choices, answer, solution };
    }
  });

  // e603b12: p.10 (11)~(20) 백분율을 소수로 나타내기
  T.push({
    id: 'e603b12',
    name: '백분율을 소수로 나타내기',
    pages: [10],
    level: 1,
    gen(R) {
      const pctPool = [
        6, 7, 8, 9, 11, 14, 19, 21, 27, 30, 34, 40, 47, 53, 60,
        68, 72, 85, 93, 105, 115, 132, 180, 205, 240, 365
      ];
      const pct = R.pick(pctPool);
      const dec = pct / 100;
      const question = `백분율 $${pct}\\%$를 소수로 나타내세요.`;
      const answer = dec;
      const solution = `$${pct}\\% = \\frac{${pct}}{100} = ${dec}$이다.`;
      return { question, answer, solution };
    }
  });

  // e603b13: p.11 할인율을 백분율로 나타내기 (두 가지 방법 빈칸 채우기)
  T.push({
    id: 'e603b13',
    name: '두 가지 방법으로 할인율 구하기 - 빈칸 채우기',
    pages: [11],
    level: 2,
    gen(R) {
      const goods = ['사탕', '공책', '필통', '색연필', '동화책', '장난감', '모자'];
      const item = R.pick(goods);
      const orig = R.pick([1000, 1500, 2000, 2500, 3000, 4000, 5000]);
      const discPct = R.pick([15, 20, 25, 30, 35, 40]);
      const salePct = 100 - discPct;
      const sale = (orig * salePct) / 100;
      const discAmt = orig - sale;

      const method = R.int(1, 2);
      if (method === 1) {
        const figure = {
          tool: 'drawPercentBoxE209H',
          input: {
            mode: 'box',
            title: '방법 1',
            lines: [
              `할인된 판매 가격은 원래 가격의 F([㉠],${orig})×100=[㉡](%)이므로`,
              `(${item}의 할인율)=100−[㉡]=[㉢](%)입니다.`
            ],
            align: 'left'
          }
        };
        const correct = `${sale}, ${salePct}, ${discPct}`;
        const wrongs = [
          `${discAmt}, ${discPct}, ${salePct}`,
          `${sale}, ${discPct}, ${salePct}`,
          `${sale}, ${salePct}, ${salePct}`,
          `${discAmt}, ${salePct}, ${discPct}`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        const question = `가격이 $${orig}$원인 ${item}${H.josa(item, '을를')} 할인하여 $${sale}$원에 판매합니다. ${item}의 할인율을 구하는 과정에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
        const solution = `할인된 판매 가격은 원래 가격의 $\\frac{${sale}}{${orig}} \\times 100 = ${salePct}(\\%)$이므로 할인율은 $100 - ${salePct} = ${discPct}(\\%)$이다.`;
        return { question, figure, choices, answer, solution };
      } else {
        const figure = {
          tool: 'drawPercentBoxE209H',
          input: {
            mode: 'box',
            title: '방법 2',
            lines: [
              `할인받은 금액은 ${orig}−${sale}=[㉠](원)이므로`,
              `(${item}의 할인율)=F([㉠],${orig})×100=[㉡](%)입니다.`
            ],
            align: 'left'
          }
        };
        const correct = `${discAmt}, ${discPct}`;
        const wrongs = [
          `${sale}, ${salePct}`,
          `${discAmt}, ${salePct}`,
          `${sale}, ${discPct}`,
          `${discAmt + 100}, ${discPct + 5}`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        const question = `가격이 $${orig}$원인 ${item}${H.josa(item, '을를')} 할인하여 $${sale}$원에 판매합니다. 할인받은 금액을 이용하여 ${item}의 할인율을 구할 때 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
        const solution = `할인받은 금액은 $${orig} - ${sale} = ${discAmt}$(원)이므로 할인율은 $\\frac{${discAmt}}{${orig}} \\times 100 = ${discPct}(\\%)$이다.`;
        return { question, figure, choices, answer, solution };
      }
    }
  });

  // e603b14: p.12 표를 보고 물건의 할인율 구하기 및 비교하기
  T.push({
    id: 'e603b14',
    name: '물건의 할인율 구하기와 비교하기',
    pages: [12],
    level: 2,
    gen(R) {
      const sets = [
        { header: '물건', items: ['가위', '지우개'], origs: [1500, 500] },
        { header: '물건', items: ['필통', '자'], origs: [4000, 800] },
        { header: '물건', items: ['공책', '풀'], origs: [2000, 1000] },
        { header: '종류', items: ['티셔츠', '바지'], origs: [20000, 35000] },
        { header: '종류', items: ['운동화', '모자'], origs: [40000, 15000] },
        { header: '종류', items: ['가방', '양말'], origs: [25000, 2000] }
      ];
      const s = R.pick(sets);
      const pcts = R.sample([10, 15, 20, 25, 30, 40], 2);
      const sales = s.origs.map((o, i) => (o * (100 - pcts[i])) / 100);

      const headerColor = R.pick(['초록', '노랑', '파랑', '주황', '분홍']);
      const figure = {
        tool: 'drawTableE163H',
        input: {
          layout: 'rowHeader',
          rows: [
            [s.header, s.items[0], s.items[1]],
            ['정가(원)', s.origs[0], s.origs[1]],
            ['판매 가격(원)', sales[0], sales[1]]
          ],
          headerColor
        }
      };

      const askCompare = R.int(0, 1) === 1;
      if (!askCompare) {
        const idx = R.int(0, 1);
        const item = s.items[idx];
        const discAmt = s.origs[idx] - sales[idx];
        const question = `물건의 정가와 할인하여 판매하는 가격을 나타낸 표입니다. ${item}의 할인율은 몇 $\\%$인지 구하세요.`;
        const answer = pcts[idx];
        const solution = `${item}의 할인 금액은 $${s.origs[idx]} - ${sales[idx]} = ${discAmt}$(원)이므로 할인율은 $\\frac{${discAmt}}{${s.origs[idx]}} \\times 100 = ${pcts[idx]}(\\%)$이다.`;
        return { question, figure, answer, solution };
      } else {
        const hiIdx = pcts[0] > pcts[1] ? 0 : 1;
        const loIdx = 1 - hiIdx;
        const correct = `${s.items[0]}: ${pcts[0]}%, ${s.items[1]}: ${pcts[1]}% (더 높은 것: ${s.items[hiIdx]})`;
        const wrongs = [
          `${s.items[0]}: ${pcts[0]}%, ${s.items[1]}: ${pcts[1]}% (더 높은 것: ${s.items[loIdx]})`,
          `${s.items[0]}: ${100 - pcts[0]}%, ${s.items[1]}: ${100 - pcts[1]}% (더 높은 것: ${s.items[hiIdx]})`,
          `${s.items[0]}: ${100 - pcts[0]}%, ${s.items[1]}: ${100 - pcts[1]}% (더 높은 것: ${s.items[loIdx]})`,
          `${s.items[0]}: ${pcts[1]}%, ${s.items[1]}: ${pcts[0]}% (더 높은 것: ${s.items[loIdx]})`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        const question = `물건의 정가와 판매 가격을 나타낸 표입니다. 두 물건의 할인율과 할인율이 더 높은 물건을 바르게 짝 지은 것을 고르세요.`;
        const solution = `${s.items[0]}의 할인율은 $${pcts[0]}\\%$이고, ${s.items[1]}의 할인율은 $${pcts[1]}\\%$이므로 할인율이 더 높은 것은 ${s.items[hiIdx]}이다.`;
        return { question, figure, choices, answer, solution };
      }
    }
  });

  // e603b15: p.13, 14 득표율과 찬성률을 백분율로 나타내기
  T.push({
    id: 'e603b15',
    name: '득표율과 찬성률을 백분율로 구하기',
    pages: [13, 14],
    level: 2,
    gen(R) {
      const mode = R.int(0, 2);
      const headerColor = R.pick(['초록', '노랑', '파랑', '주황', '분홍']);
      if (mode === 0) {
        // p.13 무효표 있는 선거 빈칸
        const total = R.pick([200, 250, 400, 500]);
        const pctA = R.pick([35, 38, 39, 42, 44, 46, 52, 54]);
        const pctInv = R.pick([2, 4, 6, 8, 10].filter(v => 100 - pctA - v !== pctA));
        const pctB = 100 - pctA - pctInv;
        const vA = (total * pctA) / 100;
        const vB = (total * pctB) / 100;
        const vInv = (total * pctInv) / 100;
        const hi = pctA > pctB ? '가' : '나';
        const lo = pctA > pctB ? '나' : '가';

        const figure = {
          tool: 'drawTableE163H',
          input: {
            layout: 'rowHeader',
            rows: [
              ['후보', '가', '나', '무효표'],
              ['득표수(표)', vA, vB, vInv]
            ],
            headerColor
          }
        };
        const correct = `가: ${pctA}%, 나: ${pctB}%, 더 높은 후보: ${hi}`;
        const wrongs = [
          `가: ${pctA}%, 나: ${pctB}%, 더 높은 후보: ${lo}`,
          `가: ${pctB}%, 나: ${pctA}%, 더 높은 후보: ${hi}`,
          `가: ${pctB}%, 나: ${pctA}%, 더 높은 후보: ${lo}`,
          `가: ${pctA + pctInv}%, 나: ${pctB}%, 더 높은 후보: ${hi}`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        const question = `전교 어린이 회장 선거에서 $${total}$명이 투표에 참여했습니다. 가 후보와 나 후보의 득표율과 득표율이 더 높은 후보를 바르게 짝 지은 것을 고르세요.`;
        const solution = `가 후보의 득표율은 $\\frac{${vA}}{${total}} \\times 100 = ${pctA}(\\%)$, 나 후보의 득표율은 $\\frac{${vB}}{${total}} \\times 100 = ${pctB}(\\%)$이므로 득표율이 더 높은 후보는 ${hi} 후보이다.`;
        return { question, figure, choices, answer, solution };
      } else if (mode === 1) {
        // p.14 (1)~(2) 특정 후보의 득표율 단답
        const total = R.pick([100, 200, 250, 300, 400, 500]);
        const pctA = R.pick([35, 40, 42, 45, 48, 55, 60, 65]);
        const pctB = 100 - pctA;
        const vA = (total * pctA) / 100;
        const vB = (total * pctB) / 100;
        const askA = R.int(0, 1) === 0;
        const target = askA ? '가' : '나';
        const ans = askA ? pctA : pctB;
        const vTarget = askA ? vA : vB;

        const figure = {
          tool: 'drawTableE163H',
          input: {
            layout: 'rowHeader',
            rows: [
              ['후보', '가', '나'],
              ['득표수(표)', vA, vB]
            ],
            headerColor
          }
        };
        const question = `전교 어린이 회장 선거에서 $${total}$명이 투표에 참여했습니다. ${target} 후보의 득표율은 몇 $\\%$인지 구하세요.`;
        const answer = ans;
        const solution = `${target} 후보의 득표율은 $\\frac{${vTarget}}{${total}} \\times 100 = ${ans}(\\%)$이다.`;
        return { question, figure, answer, solution };
      } else {
        // p.14 (3)~(5) 반별 찬성률
        const classPool = [
          { tot: 20, yes: 13, pct: 65 },
          { tot: 20, yes: 16, pct: 80 },
          { tot: 24, yes: 18, pct: 75 },
          { tot: 25, yes: 17, pct: 68 },
          { tot: 25, yes: 18, pct: 72 },
          { tot: 25, yes: 21, pct: 84 },
          { tot: 40, yes: 30, pct: 75 },
          { tot: 50, yes: 38, pct: 76 }
        ];
        const [c1, c2] = R.sample(classPool, 2);
        const figure = {
          tool: 'drawTableE163H',
          input: {
            layout: 'rowHeader',
            rows: [
              ['반', '1반', '2반'],
              ['전체 학생 수(명)', c1.tot, c2.tot],
              ['찬성하는 학생 수(명)', c1.yes, c2.yes]
            ],
            headerColor
          }
        };
        const idx = R.int(0, 1);
        const cTarget = idx === 0 ? c1 : c2;
        const cName = idx === 0 ? '1반' : '2반';
        const question = `현장체험학습 장소에 찬성하는 학생 수를 조사한 표입니다. ${cName}의 찬성률은 몇 $\\%$인지 구하세요.`;
        const answer = cTarget.pct;
        const solution = `${cName}의 찬성률은 $\\frac{${cTarget.yes}}{${cTarget.tot}} \\times 100 = ${cTarget.pct}(\\%)$이다.`;
        return { question, figure, answer, solution };
      }
    }
  });

  // 로컬 보정(문장만): 빗금·쌍점 나열을 없앰
  T.forEach(t => { if (!/e603b(01|03|07)$/.test(t.id)) return; const g = t.gen; t.gen = R => { const r = g(R); const f = x => x.split(' / 더').join(', 더').replace(/(• [가-힣]+) : /g, '$1 '); r.question = f(r.question); r.solution = f(r.solution); if (r.choices) r.choices = r.choices.map(f); return r; }; });
  // 로컬 보정(입력만): 긴 설명 문장은 두 줄로
  T.forEach(t => { if (t.id !== 'e603b06') return; const g = t.gen; t.gen = R => { const r = g(R), I = r.figure.input; I.lines = I.lines.flatMap(l => { const i = l.indexOf('녹여'); return i > 0 ? [l.slice(0, i + 2), l.slice(i + 3)] : [l]; }); return r; }; });
  return {
    unit: 'e603b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e603b',e)}}
