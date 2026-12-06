// ---- w322
if(!CALLS['w322']){CALLS['w322']=1;try{
/**
 * drawCircleCheckw322(input)
 * 원의 중심·반지름·지름을 바르게 나타낸 그림을 찾는 도구를 그린다.
 * 필드:
 *  - mode: 'objectPair' | 'diam3' | 'rad5'
 *  - objectPair: { obj: 'wheel'|'clock'|'compass', correct: '가'|'나', labels?: [string, string] }
 *  - diam3: { items: [{ label: string, type: 'diam'|'chord'|'curve'|'broken', deg?: number }] }
 *  - rad5: { items: [{ type: 'rad'|'tri'|'swirl'|'square'|'hyper'|'wishbone', count?: number, deg?: number }] }
 * 예시: { "mode": "diam3", "items": [{"label":"가","type":"curve"},{"label":"나","type":"diam"},{"label":"다","type":"chord"}] }
 */
function drawCircleCheckw322(input) {
  const mode = input.mode || 'diam3';
  const C_BORDER = '#176E5C';
  const C_FILL = '#D9F0E9';
  const C_DARK = '#AEDDCF';
  const C_ARROW = '#ED764B';
  const C_ACCENT = '#E2553A';
  const C_TEXT = '#1B3A5B';

  function rad(deg) { return (deg * Math.PI) / 180; }
  function pt(cx, cy, r, deg) {
    return [+(cx + r * Math.cos(rad(deg))).toFixed(2), +(cy + r * Math.sin(rad(deg))).toFixed(2)];
  }

  if (mode === 'objectPair') {
    const W = 330, H = 175;
    const obj = input.obj || 'wheel';
    const correct = input.correct || '가';
    const labels = input.labels || ['가', '나'];
    let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

    function drawOne(ox, oy, label, isOk) {
      const r = 46;
      let s = `<text x="${ox - 58}" y="${oy - 54}" font-size="16" font-weight="bold" fill="${C_TEXT}">${label}</text>`;
      if (obj === 'wheel') {
        s += `<line x1="${ox - 18}" y1="${oy + 62}" x2="${ox}" y2="${oy}" stroke="${C_TEXT}" stroke-width="3"/>`;
        s += `<line x1="${ox + 18}" y1="${oy + 62}" x2="${ox}" y2="${oy}" stroke="${C_TEXT}" stroke-width="3"/>`;
        s += `<rect x="${ox - 28}" y="${oy + 60}" width="56" height="6" rx="2" fill="${C_BORDER}"/>`;
      }
      s += `<circle cx="${ox}" cy="${oy}" r="${r + 4}" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="2.5"/>`;
      s += `<circle cx="${ox}" cy="${oy}" r="${r}" fill="#FFFFFF" stroke="${C_BORDER}" stroke-width="2"/>`;

      if (obj === 'wheel') {
        for (let i = 0; i < 8; i++) {
          const [px, py] = pt(ox, oy, r, i * 45);
          s += `<line x1="${ox}" y1="${oy}" x2="${px}" y2="${py}" stroke="${C_DARK}" stroke-width="1.5"/>`;
          s += `<circle cx="${px}" cy="${py}" r="5.5" fill="${i % 2 === 0 ? C_FILL : C_DARK}" stroke="${C_BORDER}" stroke-width="1.5"/>`;
        }
      } else if (obj === 'clock') {
        for (let i = 1; i <= 12; i++) {
          const ang = i * 30 - 90;
          const [tx, ty] = pt(ox, oy, r - 11, ang);
          const [t1x, t1y] = pt(ox, oy, r - 3, ang);
          const [t2x, t2y] = pt(ox, oy, r, ang);
          s += `<line x1="${t1x}" y1="${t1y}" x2="${t2x}" y2="${t2y}" stroke="${C_BORDER}" stroke-width="1.2"/>`;
          if (i % 3 === 0) {
            s += `<text x="${tx}" y="${ty + 4}" font-size="11" text-anchor="middle" fill="${C_TEXT}">${i}</text>`;
          }
        }
        s += `<line x1="${ox}" y1="${oy}" x2="${ox - 16}" y2="${oy - 10}" stroke="${C_TEXT}" stroke-width="2.5" stroke-linecap="round"/>`;
        s += `<line x1="${ox}" y1="${oy}" x2="${ox + 18}" y2="${oy - 20}" stroke="${C_BORDER}" stroke-width="1.8" stroke-linecap="round"/>`;
      } else {
        s += `<polygon points="${ox},${oy - 32} ${ox - 6},${oy} ${ox},${oy + 6} ${ox + 6},${oy}" fill="${C_ACCENT}"/>`;
        s += `<polygon points="${ox},${oy + 32} ${ox - 6},${oy} ${ox},${oy - 6} ${ox + 6},${oy}" fill="${C_DARK}"/>`;
        const dirs = [['N', 0, -r + 10], ['S', 0, r - 4], ['W', -r + 9, 4], ['E', r - 9, 4]];
        for (const [d, dx, dy] of dirs) {
          s += `<text x="${ox + dx}" y="${oy + dy}" font-size="10" font-weight="bold" text-anchor="middle" fill="${C_TEXT}">${d}</text>`;
        }
      }

      const cxDot = isOk ? ox : ox - 16;
      const cyDot = isOk ? oy : oy - 12;
      const [rx1, ry1] = isOk ? [ox, oy] : pt(ox, oy, r, 150);
      const [rx2, ry2] = pt(ox, oy, r, 25);

      s += `<line x1="${rx1}" y1="${ry1}" x2="${rx2}" y2="${ry2}" stroke="${C_ACCENT}" stroke-width="3"/>`;
      s += `<circle cx="${cxDot}" cy="${cyDot}" r="4" fill="${C_ACCENT}"/>`;

      const lblCx = ox + 56, lblCy = oy - 34;
      s += `<line x1="${cxDot}" y1="${cyDot}" x2="${lblCx - 2}" y2="${lblCy - 4}" stroke="${C_ARROW}" stroke-width="1.5"/>`;
      s += `<text x="${lblCx}" y="${lblCy}" font-size="12.5" font-weight="bold" fill="${C_TEXT}">중심</text>`;

      const midX = (rx1 + rx2) / 2, midY = (ry1 + ry2) / 2;
      const lblRx = ox + 50, lblRy = oy + 44;
      s += `<line x1="${midX}" y1="${midY}" x2="${lblRx - 2}" y2="${lblRy - 4}" stroke="${C_ARROW}" stroke-width="1.5"/>`;
      s += `<text x="${lblRx}" y="${lblRy}" font-size="12.5" font-weight="bold" fill="${C_TEXT}">반지름</text>`;
      return s;
    }

    out += drawOne(74, 92, labels[0], correct === labels[0]);
    out += drawOne(238, 92, labels[1], correct === labels[1]);
    out += `</svg>`;
    return out;
  }

  if (mode === 'diam3') {
    const W = 330, H = 148;
    const items = input.items || [
      { label: '가', type: 'curve', deg: 20 },
      { label: '나', type: 'diam', deg: 0 },
      { label: '다', type: 'chord', deg: 65 }
    ];
    let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    out += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="10" fill="#FFFFFF" stroke="${C_BORDER}" stroke-width="2"/>`;

    items.forEach((it, idx) => {
      const cx = 62 + idx * 103, cy = 64, r = 38;
      const deg = it.deg || 0;
      out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF" stroke="${C_TEXT}" stroke-width="2"/>`;
      if (it.type === 'diam') {
        const [x1, y1] = pt(cx, cy, r, deg);
        const [x2, y2] = pt(cx, cy, r, deg + 180);
        out += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C_TEXT}" stroke-width="2"/>`;
      } else if (it.type === 'chord') {
        const [x1, y1] = pt(cx, cy, r, deg - 55);
        const [x2, y2] = pt(cx, cy, r, deg + 75);
        out += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C_TEXT}" stroke-width="2"/>`;
      } else if (it.type === 'curve') {
        const [x1, y1] = pt(cx, cy, r, deg);
        const [x2, y2] = pt(cx, cy, r, deg + 180);
        const [c1x, c1y] = pt(cx, cy, r * 0.75, deg - 90);
        const [c2x, c2y] = pt(cx, cy, r * 0.75, deg + 90);
        out += `<path d="M ${x1} ${y1} Q ${c1x} ${c1y} ${cx} ${cy} Q ${c2x} ${c2y} ${x2} ${y2}" fill="none" stroke="${C_TEXT}" stroke-width="2"/>`;
      } else if (it.type === 'broken') {
        const [x1, y1] = pt(cx, cy, r, deg - 35);
        const [x2, y2] = pt(cx, cy, r, deg + 160);
        out += `<polyline points="${x1},${y1} ${cx},${cy} ${x2},${y2}" fill="none" stroke="${C_TEXT}" stroke-width="2"/>`;
      }
      out += `<circle cx="${cx}" cy="${cy}" r="3.5" fill="${C_ACCENT}"/>`;
      out += `<text x="${cx}" y="${cy + 62}" font-size="16" font-weight="bold" text-anchor="middle" fill="${C_TEXT}">${it.label}</text>`;
    });
    out += `</svg>`;
    return out;
  }

  // mode === 'rad5'
  const W = 330, H = 225;
  const items = input.items || [
    { type: 'tri' }, { type: 'swirl' }, { type: 'rad', count: 3 }, { type: 'square' }, { type: 'hyper' }
  ];
  const circled = ['①', '②', '③', '④', '⑤'];
  const pos = [
    [62, 62], [170, 62], [278, 62],
    [108, 168], [228, 168]
  ];
  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  items.forEach((it, idx) => {
    const [cx, cy] = pos[idx];
    const r = 38;
    const deg = it.deg || 0;
    out += `<text x="${cx - 46}" y="${cy - 34}" font-size="16" font-weight="bold" fill="${C_TEXT}">${circled[idx]}</text>`;
    out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF" stroke="${C_TEXT}" stroke-width="2"/>`;

    if (it.type === 'rad') {
      const cnt = it.count || 3;
      for (let i = 0; i < cnt; i++) {
        const [px, py] = pt(cx, cy, r, deg + i * (360 / cnt));
        out += `<line x1="${cx}" y1="${cy}" x2="${px}" y2="${py}" stroke="${C_TEXT}" stroke-width="2"/>`;
      }
    } else if (it.type === 'tri') {
      const [p1x, p1y] = pt(cx, cy, r, deg - 90);
      const [p2x, p2y] = pt(cx, cy, r, deg + 30);
      const [p3x, p3y] = pt(cx, cy, r, deg + 150);
      out += `<polygon points="${p1x},${p1y} ${p2x},${p2y} ${p3x},${p3y}" fill="none" stroke="${C_TEXT}" stroke-width="1.8"/>`;
    } else if (it.type === 'square') {
      const [p1x, p1y] = pt(cx, cy, r, deg - 90);
      const [p2x, p2y] = pt(cx, cy, r, deg);
      const [p3x, p3y] = pt(cx, cy, r, deg + 90);
      const [p4x, p4y] = pt(cx, cy, r, deg + 180);
      out += `<polygon points="${p1x},${p1y} ${p2x},${p2y} ${p3x},${p3y} ${p4x},${p4y}" fill="none" stroke="${C_TEXT}" stroke-width="1.8"/>`;
    } else if (it.type === 'swirl') {
      for (let i = 0; i < 3; i++) {
        const a = deg + i * 120;
        const [px, py] = pt(cx, cy, r, a);
        const [qx, qy] = pt(cx, cy, r * 0.65, a + 55);
        out += `<path d="M ${cx} ${cy} Q ${qx} ${qy} ${px} ${py}" fill="none" stroke="${C_TEXT}" stroke-width="1.8"/>`;
      }
    } else if (it.type === 'hyper') {
      const [a1x, a1y] = pt(cx, cy, r, deg - 135);
      const [a2x, a2y] = pt(cx, cy, r, deg - 45);
      const [b1x, b1y] = pt(cx, cy, r, deg + 135);
      const [b2x, b2y] = pt(cx, cy, r, deg + 45);
      out += `<path d="M ${a1x} ${a1y} Q ${cx} ${cy} ${a2x} ${a2y}" fill="none" stroke="${C_TEXT}" stroke-width="1.8"/>`;
      out += `<path d="M ${b1x} ${b1y} Q ${cx} ${cy} ${b2x} ${b2y}" fill="none" stroke="${C_TEXT}" stroke-width="1.8"/>`;
    } else if (it.type === 'wishbone') {
      const [p1x, p1y] = pt(cx, cy, r, deg - 140);
      const [p2x, p2y] = pt(cx, cy, r, deg - 40);
      const [p3x, p3y] = pt(cx, cy, r, deg + 110);
      const [c1x, c1y] = pt(cx, cy, r * 0.4, deg - 90);
      const [c2x, c2y] = pt(cx, cy, r * 0.4, deg + 170);
      out += `<path d="M ${p1x} ${p1y} Q ${c1x} ${c1y} ${cx} ${cy} Q ${c2x} ${c2y} ${p3x} ${p3y}" fill="none" stroke="${C_TEXT}" stroke-width="1.8"/>`;
      out += `<path d="M ${p2x} ${p2y} Q ${c1x} ${c1y} ${cx} ${cy}" fill="none" stroke="${C_TEXT}" stroke-width="1.8"/>`;
    }
    out += `<circle cx="${cx}" cy="${cy}" r="3.5" fill="${C_ACCENT}"/>`;
  });
  out += `</svg>`;
  return out;
}

/**
 * drawStripChoicesw322(input)
 * 띠 종이와 누름 못, 번호가 붙은 구멍을 그린다.
 * 필드:
 *  - mode: 'withPencil' | 'tackAndHoles'
 *  - holeCount?: number (기본 5)
 *  - tackAt: number (withPencil에서는 1..5 구멍 번호, tackAndHoles에서는 'left' | 'right')
 *  - pencilAt?: number (1..5 구멍 번호, withPencil 전용)
 * 예시: { "mode": "withPencil", "holeCount": 5, "tackAt": 5, "pencilAt": 2 }
 */
function drawStripChoicesw322(input) {
  const mode = input.mode || 'withPencil';
  const W = 330, H = 135;
  const C_BORDER = '#176E5C';
  const C_FILL = '#D9F0E9';
  const C_DARK = '#AEDDCF';
  const C_ARROW = '#ED764B';
  const C_ACCENT = '#E2553A';
  const C_TEXT = '#1B3A5B';
  const circled = ['①', '②', '③', '④', '⑤'];

  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  if (mode === 'withPencil') {
    const tackAt = input.tackAt || 5;
    const pencilAt = input.pencilAt || 2;
    out += `<polygon points="36,72 304,72 292,122 24,122" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="2"/>`;
    for (let i = 1; i <= 5; i++) {
      const hx = 30 + i * 44;
      const hy = 90;
      out += `<circle cx="${hx}" cy="${hy}" r="3.8" fill="#FFFFFF" stroke="${C_BORDER}" stroke-width="1.5"/>`;
      out += `<text x="${hx}" y="114" font-size="16" font-weight="bold" text-anchor="middle" fill="${C_TEXT}">${circled[i - 1]}</text>`;
      if (i === tackAt) {
        out += `<line x1="${hx}" y1="${hy - 12}" x2="${hx}" y2="${hy}" stroke="${C_TEXT}" stroke-width="2.5"/>`;
        out += `<ellipse cx="${hx}" cy="${hy - 15}" rx="8" ry="4.5" fill="${C_DARK}" stroke="${C_BORDER}" stroke-width="1.8"/>`;
      }
      if (i === pencilAt) {
        out += `<polygon points="${hx - 4},${hy - 14} ${hx + 4},${hy - 14} ${hx},${hy}" fill="${C_ARROW}" stroke="${C_TEXT}" stroke-width="1.2"/>`;
        out += `<polygon points="${hx - 1.5},${hy - 4} ${hx + 1.5},${hy - 4} ${hx},${hy}" fill="${C_TEXT}"/>`;
        out += `<rect x="${hx - 4}" y="${hy - 62}" width="8" height="48" fill="${C_DARK}" stroke="${C_BORDER}" stroke-width="1.5"/>`;
      }
    }
  } else {
    const tackSide = input.tackAt === 'left' ? 'left' : 'right';
    out += `<polygon points="34,76 304,76 290,116 20,116" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="2"/>`;
    const startX = tackSide === 'left' ? 98 : 56;
    const stepX = 38;
    for (let i = 1; i <= 5; i++) {
      const hx = startX + (i - 1) * stepX;
      const hy = 97;
      out += `<text x="${hx}" y="38" font-size="18" font-weight="bold" text-anchor="middle" fill="${C_TEXT}">${circled[i - 1]}</text>`;
      out += `<line x1="${hx}" y1="45" x2="${hx}" y2="${hy - 9}" stroke="${C_ARROW}" stroke-width="1.8"/>`;
      out += `<polygon points="${hx - 3.5},${hy - 13} ${hx + 3.5},${hy - 13} ${hx},${hy - 6}" fill="${C_ARROW}"/>`;
      out += `<circle cx="${hx}" cy="${hy}" r="3.8" fill="#FFFFFF" stroke="${C_BORDER}" stroke-width="1.6"/>`;
    }
    const tx = tackSide === 'left' ? 54 : 262;
    const ty = 97;
    out += `<circle cx="${tx}" cy="${ty}" r="3.5" fill="${C_TEXT}"/>`;
    out += `<line x1="${tx}" y1="${ty - 14}" x2="${tx}" y2="${ty}" stroke="${C_TEXT}" stroke-width="2.8"/>`;
    out += `<ellipse cx="${tx}" cy="${ty - 17}" rx="10" ry="4.5" fill="${C_DARK}" stroke="${C_BORDER}" stroke-width="1.8"/>`;
  }

  out += `</svg>`;
  return out;
}

const NEW_TOOLS = {
  drawCircleCheckw322: function (input) { return drawCircleCheckw322(input); },
  drawStripChoicesw322: function (input) { return drawStripChoicesw322(input); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (문항 1, 2) - 2단계
  T.push({
    id: 'w32201',
    name: '수 모형을 보고 몫과 나머지 구하기',
    pages: [1, 2],
    level: 2,
    gen(R) {
      const pairs = [
        [2, 11], [2, 12], [2, 13], [2, 14], [2, 16], [2, 17], [2, 18], [2, 19],
        [3, 11], [3, 12], [3, 13], [3, 14], [3, 15], [3, 16], [3, 21], [3, 22], [3, 23],
        [4, 11], [4, 12], [4, 13], [4, 14], [4, 21], [4, 22]
      ];
      const [g, q] = R.pick(pairs);
      const rem = R.int(1, g - 1);
      const N = g * q + rem;
      const t = Math.floor(N / 10);
      const o = N % 10;
      const qT = Math.floor(q / 10);
      const qO = q % 10;

      const correct = `$${q}$, $${rem}$`;
      const wrongs = [
        `$${q}$, $${rem + 1}$`,
        `$${q + 1}$, $${rem}$`,
        `$${q - 1}$, $${rem}$`,
        `$${q + 2}$, $${rem}$`,
        `$${q}$, $${g}$`,
        `$${q - 1}$, $${rem + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `수 모형을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivModelE94H',
          input: {
            mode: 'base10Split',
            h: 0,
            t: t,
            o: o,
            groups: g,
            qT: qT,
            qO: qO,
            rem: rem,
            eq: `${N} ÷ ${g} = [㉠] … [㉡]`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${N} \\div ${g} = ${q} \\cdots ${rem}$이므로 ㉠은 $${q}$, ㉡은 $${rem}$이다.`
      };
    }
  });

  // 묶음 2-A (문항 3) - 3단계 (빈칸 3개: ㉠, ㉡, ㉢)
  T.push({
    id: 'w32202',
    name: '세로 나눗셈의 계산 결과 확인하기 (㉠, ㉡, ㉢)',
    pages: [3],
    level: 3,
    gen(R) {
      const d = R.int(3, 8);
      const q1 = 1;
      const q0 = R.int(2, 6);
      const q = q1 * 10 + q0;
      const rem = R.int(1, d - 1);
      const prod = d * q;
      const N = prod + rem;
      const n1 = Math.floor(N / 10);
      const n0 = N % 10;
      const sub1 = d * q1;
      const rem1 = n1 - sub1;
      const bring = rem1 * 10 + n0;
      const sub2 = d * q0;

      const correct = `$${q}$, $${rem}$, $${N}$`;
      const wrongs = [
        `$${q}$, $${rem}$, $${prod}$`,
        `$${rem}$, $${q}$, $${N}$`,
        `$${q + 1}$, $${rem}$, $${N}$`,
        `$${q}$, $${rem + 1}$, $${N + 1}$`,
        `$${d}$, $${rem}$, $${N}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `나눗셈을 계산한 것을 보고 계산 결과가 맞는지 확인하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(확인) $${d} \\times$ ㉠ $= ${prod}$, $${prod} +$ ㉡ $=$ ㉢`,
        figure: {
          tool: 'drawDivCalcE95H',
          input: {
            mode: 'longDiv',
            framed: false,
            d: d,
            dividend: [n1, n0],
            q: [q1, q0],
            rows: [
              { vals: [sub1, ''], line: true },
              { vals: [rem1 > 0 ? rem1 : '', n0] },
              { vals: [Math.floor(sub2 / 10) > 0 ? Math.floor(sub2 / 10) : '', sub2 % 10], line: true },
              { vals: ['', rem] }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${N} \\div ${d} = ${q} \\cdots ${rem}$이므로 $${d} \\times ${q} = ${prod}$, $${prod} + ${rem} = ${N}$이다. 따라서 ㉠은 $${q}$, ㉡은 $${rem}$, ㉢은 $${N}$이다.`
      };
    }
  });

  // 묶음 2-B (문항 4) - 3단계 (빈칸 2개: ㉠, ㉡)
  T.push({
    id: 'w32203',
    name: '세로 나눗셈의 계산 결과 확인하기 (㉠, ㉡)',
    pages: [4],
    level: 3,
    gen(R) {
      const d = R.int(4, 9);
      const q = R.int(4, 9);
      const prod = d * q;
      const rem = R.int(1, d - 1);
      const N = prod + rem;
      const n1 = Math.floor(N / 10);
      const n0 = N % 10;

      const correct = `$${q}$, $${rem}$`;
      const wrongs = [
        `$${rem}$, $${q}$`,
        `$${q + 1}$, $${rem}$`,
        `$${q}$, $${rem + 1}$`,
        `$${d}$, $${rem}$`,
        `$${q}$, $${d}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `나눗셈을 계산한 것을 보고 계산 결과가 맞는지 확인하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(확인) $${d} \\times$ ㉠ $= ${prod}$, $${prod} +$ ㉡ $= ${N}$`,
        figure: {
          tool: 'drawDivCalcE95H',
          input: {
            mode: 'longDiv',
            framed: true,
            d: d,
            dividend: [n1, n0],
            q: ['', q],
            rows: [
              { vals: [Math.floor(prod / 10), prod % 10], line: true },
              { vals: ['', rem] }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${N} \\div ${d} = ${q} \\cdots ${rem}$이므로 $${d} \\times ${q} = ${prod}$, $${prod} + ${rem} = ${N}$이다. 따라서 ㉠은 $${q}$, ㉡은 $${rem}$이다.`
      };
    }
  });

  // 묶음 3-A (문항 5) - 4단계 (남은 개수 구하기)
  T.push({
    id: 'w32204',
    name: '물건을 똑같이 나누어 담고 남은 수 구하기',
    pages: [5],
    level: 4,
    gen(R) {
      const items = [
        { item: '귤', container: '봉지', unit: '개' },
        { item: '사과', container: '상자', unit: '개' },
        { item: '배', container: '바구니', unit: '개' },
        { item: '감', container: '봉지', unit: '개' },
        { item: '복숭아', container: '상자', unit: '개' },
        { item: '참외', container: '바구니', unit: '개' }
      ];
      const it = R.pick(items);
      const d = R.int(5, 9);
      const q = R.int(11, 15);
      const rem = R.int(1, d - 1);
      const N = d * q + rem;

      const correct = `$${rem}$${it.unit}`;
      const wrongs = [];
      for (let i = 1; i <= d; i++) {
        if (i !== rem) wrongs.push(`$${i}$${it.unit}`);
      }
      wrongs.push(`$${q}$${it.unit}`);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `${it.item} $${N}$${it.unit}를 한 ${it.container}에 $${d}$${it.unit}씩 담았습니다. ${it.container}에 담고 남은 ${it.item}${H.josa(it.item, '은는')} 몇 ${it.unit}인지 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${N} \\div ${d} = ${q} \\cdots ${rem}$이므로 ${it.container}에 $${q}$${it.container} 담고 남는 ${it.item}${H.josa(it.item, '은는')} $${rem}$${it.unit}이다.`
      };
    }
  });

  // 묶음 3-B (문항 6) - 4단계 (몫과 나머지 모두 구하기)
  T.push({
    id: 'w32205',
    name: '물건을 똑같이 나누어 담을 때 묶음 수와 남는 수 구하기',
    pages: [6],
    level: 4,
    gen(R) {
      const items = [
        { place: '과일 가게', item: '사과', container: '바구니', unit: '개' },
        { place: '과일 가게', item: '배', container: '상자', unit: '개' },
        { place: '빵집', item: '도넛', container: '상자', unit: '개' },
        { place: '문구점', item: '지우개', container: '봉지', unit: '개' },
        { place: '과일 가게', item: '귤', container: '봉지', unit: '개' }
      ];
      const it = R.pick(items);
      const d = R.int(5, 8);
      const q = R.int(11, 16);
      const rem = R.int(1, d - 1);
      const N = d * q + rem;

      const correct = `$${q}$${it.container}, $${rem}$${it.unit}`;
      const wrongs = [
        `$${q}$${it.container}, $${rem + 1}$${it.unit}`,
        `$${q + 1}$${it.container}, $${rem}$${it.unit}`,
        `$${q - 1}$${it.container}, $${rem}$${it.unit}`,
        `$${q}$${it.container}, $${d - rem}$${it.unit}`,
        `$${q + 1}$${it.container}, $${rem + 1}$${it.unit}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `${it.place}에 ${it.item}${H.josa(it.item, '이가')} $${N}$${it.unit} 있습니다. 한 ${it.container}에 $${d}$${it.unit}씩 담아서 팔려고 합니다. 몇 ${it.container}를 팔 수 있고 몇 ${it.unit}가 남는지 바르게 짝 지은 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${N} \\div ${d} = ${q} \\cdots ${rem}$이므로 $${q}$${it.container}를 팔 수 있고 $${rem}$${it.unit}가 남는다.`
      };
    }
  });

  // 묶음 4 (문항 7) - 2단계
  T.push({
    id: 'w32206',
    name: '그림에서 원의 중심 찾기',
    pages: [7],
    level: 2,
    gen(R) {
      const labelSets = [
        ['가', '나', '다', '라', '마'],
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'],
        ['A', 'B', 'C', 'D', 'E']
      ];
      const labels = R.pick(labelSets);
      const centerIdx = R.int(0, 4);
      const otherCoords = [
        { x: -0.45, y: -0.38, dx: 16, dy: 0 },
        { x: 0.52, y: -0.28, dx: -16, dy: 0 },
        { x: -0.35, y: 0.45, dx: 16, dy: 0 },
        { x: 1.15, y: 0.72, dx: 0, dy: 16 }
      ];
      const shuffledCoords = R.shuffle(otherCoords);
      let oi = 0;
      const pts = labels.map((lbl, idx) => {
        if (idx === centerIdx) {
          return { label: lbl, x: 0, y: 0, dot: true, dx: 16, dy: 0 };
        }
        const c = shuffledCoords[oi++];
        return { label: lbl, x: c.x, y: c.y, dot: true, dx: c.dx, dy: c.dy };
      });

      const correct = labels[centerIdx];
      const wrongs = labels.filter((_, idx) => idx !== centerIdx);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `그림에서 원의 중심을 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawCircleLinesE96H',
          input: {
            centerDot: false,
            points: pts
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `원의 한가운데에 있는 점인 ${correct}${H.josa(correct, '이가')} 원의 중심이다.`
      };
    }
  });

  // 묶음 5 (문항 8) - 1단계
  T.push({
    id: 'w32207',
    name: '원의 중심을 나타내는 점 찾기',
    pages: [8],
    level: 1,
    gen(R) {
      const allLabels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ'];
      const picked = R.sample(allLabels, 5);
      const centerLbl = picked[0];
      const degs = R.sample([20, 75, 135, 200, 260, 315], 4);
      const pts = degs.map((deg, i) => ({ deg: deg, label: picked[i + 1] }));

      const correct = `점 ${centerLbl}`;
      const wrongs = picked.slice(1).map(l => `점 ${l}`);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `그림에서 원의 중심을 고르세요.`,
        figure: {
          tool: 'drawCircleGeoE97H',
          input: {
            mode: 'singleCircle',
            center: { label: centerLbl },
            pts: pts,
            segs: []
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `원의 중심은 원의 한가운데에 있는 점 ${centerLbl}이다.`
      };
    }
  });

  // 묶음 6-A (문항 9) - 2단계 (원의 반지름 찾기)
  T.push({
    id: 'w32208',
    name: '원의 반지름 찾기',
    pages: [9],
    level: 2,
    gen(R) {
      const labelSets = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'],
        ['가', '나', '다', '라', '마', '바'],
        ['ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ'],
        ['ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅈ']
      ];
      const L = R.pick(labelSets);
      const cLbl = 'ㅇ';
      const baseDeg = R.int(0, 5) * 15;
      const pts = [
        { deg: baseDeg + 95, label: L[0] },
        { deg: baseDeg + 165, label: L[1] },
        { deg: baseDeg + 205, label: L[2] },
        { deg: baseDeg + 255, label: L[3] },
        { deg: baseDeg + 315, label: L[4] },
        { deg: baseDeg + 35, label: L[5] }
      ];
      const segs = [
        { from: 'C', to: 0 },
        { from: 1, to: 4 },
        { from: 2, to: 5 },
        { from: 3, to: 4 },
        { from: 0, to: 4 }
      ];

      const correct = `선분 ${L[0]}${cLbl}`;
      const wrongs = [
        `선분 ${L[1]}${L[4]}`,
        `선분 ${L[2]}${L[5]}`,
        `선분 ${L[3]}${L[4]}`,
        `선분 ${L[0]}${L[4]}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `다음 원에서 원의 반지름을 고르세요.`,
        figure: {
          tool: 'drawCircleGeoE97H',
          input: {
            mode: 'singleCircle',
            center: { label: cLbl },
            pts: pts,
            segs: segs
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `원의 중심 ${cLbl}과 원 위의 한 점을 이은 선분은 선분 ${L[0]}${cLbl}이다.`
      };
    }
  });

  // 묶음 6-B (문항 10) - 2단계 (원의 반지름이 아닌 선분 찾기)
  T.push({
    id: 'w32209',
    name: '원의 반지름이 아닌 선분 찾기',
    pages: [10],
    level: 2,
    gen(R) {
      const labelSets = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'],
        ['가', '나', '다', '라', '마'],
        ['ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'],
        ['ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ']
      ];
      const L = R.pick(labelSets);
      const cLbl = 'ㅇ';
      const baseDeg = R.int(0, 5) * 15;
      const pts = [
        { deg: baseDeg + 130, label: L[0] },
        { deg: baseDeg + 205, label: L[1] },
        { deg: baseDeg + 270, label: L[2] },
        { deg: baseDeg + 315, label: L[3] },
        { deg: baseDeg + 25, label: L[4] }
      ];
      const segs = [
        { from: 1, to: 4 },
        { from: 'C', to: 2 },
        { from: 0, to: 3 }
      ];

      const correct = `선분 ${L[0]}${L[3]}`;
      const wrongs = [
        `선분 ${L[0]}${cLbl}`,
        `선분 ${L[1]}${cLbl}`,
        `선분 ${L[2]}${cLbl}`,
        `선분 ${L[4]}${cLbl}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `원의 반지름이 아닌 선분은 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawCircleGeoE97H',
          input: {
            mode: 'singleCircle',
            center: { label: cLbl },
            pts: pts,
            segs: segs
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `선분 ${L[0]}${L[3]}은 원 위의 두 점을 이은 선분이고, 원의 중심 ${cLbl}과 원 위의 한 점을 이은 선분이 아니므로 반지름이 아니다.`
      };
    }
  });

  // 묶음 7 (문항 11, 12, 13, 14) - 3단계
  T.push({
    id: 'w32210',
    name: '원의 중심과 반지름을 바르게 표시한 것 찾기',
    pages: [11, 12, 13, 14],
    level: 3,
    gen(R) {
      const obj = R.pick(['wheel', 'clock', 'compass']);
      const labelPairs = [
        ['가', '나'],
        ['㉠', '㉡'],
        ['A', 'B'],
        ['ㄱ', 'ㄴ']
      ];
      const labels = R.pick(labelPairs);
      const correctIdx = R.int(0, 1);
      const correctLbl = labels[correctIdx];
      const wrongLbl = labels[1 - correctIdx];

      const correct = `${correctLbl}: 중심이 원의 한가운데에 있고 반지름이 중심과 원 위의 점을 잇습니다.`;
      const wrongs = [
        `${wrongLbl}: 중심이 원의 한가운데에 있고 반지름이 중심과 원 위의 점을 잇습니다.`,
        `${correctLbl}: 반지름이 원 위의 두 점을 이은 선분으로 표시되어 있습니다.`,
        `${wrongLbl}: 원의 중심이 원의 한가운데에 바르게 표시되어 있습니다.`,
        `${correctLbl}, ${wrongLbl} 모두 원의 중심과 반지름을 바르게 표시했습니다.`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `다음 중 원의 중심과 반지름을 바르게 표시한 기호와 그 이유를 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawCircleCheckw322',
          input: {
            mode: 'objectPair',
            obj: obj,
            correct: correctLbl,
            labels: labels
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `원의 중심은 원의 한가운데에 있는 점이고, 반지름은 원의 중심과 원 위의 한 점을 이은 선분이므로 바르게 표시한 것은 ${correctLbl}이다.`
      };
    }
  });

  // 묶음 8 (문항 15) - 2단계
  T.push({
    id: 'w32211',
    name: '한 원에서 다른 반지름의 길이 구하기',
    pages: [15],
    level: 2,
    gen(R) {
      const r = R.int(3, 15);
      const labelPairs = [
        ['ㄱ', 'ㄴ'],
        ['ㄷ', 'ㄹ'],
        ['ㅁ', 'ㅂ'],
        ['가', '나']
      ];
      const [l1, l2] = R.pick(labelPairs);
      const deg1 = R.pick([0, 30, 45, 330]);
      const deg2 = R.pick([120, 150, 210, 240]);

      return {
        question: `점 ㅇ은 원의 중심입니다. 선분 ${l1}ㅇ의 길이가 $${r}\\text{ cm}$라면, 선분 ${l2}ㅇ의 길이는 몇 $\\text{cm}$인지 수를 쓰세요.`,
        figure: {
          tool: 'drawCircleGeoE97H',
          input: {
            mode: 'singleCircle',
            shade: true,
            center: { label: 'ㅇ' },
            pts: [
              { deg: deg1, label: l1 },
              { deg: deg2, label: l2 }
            ],
            segs: [
              { from: 'C', to: 0 },
              { from: 'C', to: 1 }
            ]
          }
        },
        answer: r,
        solution: `한 원에서 반지름의 길이는 모두 같으므로 선분 ${l2}ㅇ의 길이도 $${r}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 9 (문항 16) - 3단계
  T.push({
    id: 'w32212',
    name: '원에 표시된 길이를 보고 반지름의 길이 구하기',
    pages: [16],
    level: 3,
    gen(R) {
      const r = R.int(3, 12);
      const chord = r + R.pick([1, 2, -1]);
      const l1 = R.pick(['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ']);
      const deg0 = R.pick([60, 70, 80]);
      const deg1 = deg0 - 95;
      const deg2 = deg1 + 180;

      return {
        question: `다음 그림에서 선분 ${l1}ㅇ의 길이는 몇 $\\text{cm}$인지 수를 쓰세요.`,
        figure: {
          tool: 'drawCircleGeoE97H',
          input: {
            mode: 'singleCircle',
            center: { label: 'ㅇ' },
            pts: [
              { deg: deg0, label: l1 },
              { deg: deg1, label: '' },
              { deg: deg2, label: '' }
            ],
            segs: [
              { from: 'C', to: 0 },
              { from: 'C', to: 1, dim: `${r} cm`, dimSide: -1 },
              { from: 'C', to: 2 },
              { from: 0, to: 1, dim: `${chord} cm`, dimSide: 1 }
            ]
          }
        },
        answer: r,
        solution: `한 원에서 반지름의 길이는 모두 같으므로 선분 ${l1}ㅇ의 길이는 $${r}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 10 & 묶음 14 (문항 17, 18, 27, 28) - 2단계
  T.push({
    id: 'w32213',
    name: '그림에서 원의 지름 찾기',
    pages: [17, 18, 27, 28],
    level: 2,
    gen(R) {
      const labelSets = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'],
        ['가', '나', '다', '라', '마', '바'],
        ['ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ'],
        ['ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅈ']
      ];
      const L = R.pick(labelSets);
      const cLbl = 'ㅇ';
      const baseDeg = R.int(0, 7) * 15;
      const pts = [
        { deg: baseDeg + 70, label: L[0] },
        { deg: baseDeg + 200, label: L[1] },
        { deg: baseDeg + 135, label: L[2] },
        { deg: baseDeg + 290, label: L[3] },
        { deg: baseDeg + 250, label: L[4] },
        { deg: baseDeg + 335, label: L[5] }
      ];
      const segs = [
        { from: 0, to: 4 },
        { from: 0, to: 1 },
        { from: 2, to: 3 },
        { from: 1, to: 5 }
      ];

      const correct = `선분 ${L[0]}${L[4]}`;
      const wrongs = [
        `선분 ${L[0]}${L[1]}`,
        `선분 ${L[0]}${cLbl}`,
        `선분 ${L[2]}${L[3]}`,
        `선분 ${L[1]}${L[5]}`,
        `선분 ${L[4]}${cLbl}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `다음 원에서 원의 지름을 나타내는 선분을 고르세요.`,
        figure: {
          tool: 'drawCircleGeoE97H',
          input: {
            mode: 'singleCircle',
            center: { label: cLbl },
            pts: pts,
            segs: segs
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `원의 중심 ${cLbl}을 지나도록 원 위의 두 점을 이은 선분은 선분 ${L[0]}${L[4]}이다.`
      };
    }
  });

  // 묶음 11 (문항 19, 20, 21, 22) - 3단계
  T.push({
    id: 'w32214',
    name: '한 원에서 지름의 성질 알아보기',
    pages: [19, 20, 21, 22],
    level: 3,
    gen(R) {
      const d = R.int(3, 14);
      const labelSets = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'],
        ['가', '나', '다', '라', '마', '바']
      ];
      const L = R.pick(labelSets);
      const baseDeg = R.int(0, 1) * 10;

      const pts = [
        { label: L[0], deg: baseDeg + 120 },
        { label: L[1], deg: baseDeg + 300 },
        { label: L[2], deg: baseDeg + 180 },
        { label: L[3], deg: baseDeg + 0 },
        { label: L[4], deg: baseDeg + 235 },
        { label: L[5], deg: baseDeg + 55 }
      ];

      const correct = `$${d}$, $${d}$, 같습니다`;
      const wrongs = [
        `$${d}$, $${d}$, 다릅니다`,
        `$${d * 2}$, $${d * 2}$, 같습니다`,
        `$${d + 1}$, $${d + 2}$, 다릅니다`,
        `$${d * 2}$, $${d * 2}$, 다릅니다`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `지름을 나타내는 선분의 길이를 표에 써넣고 문장을 완성하려고 합니다. ㉠, ㉡에 알맞은 수와 ㉢에 알맞은 말을 차례로 짝 지은 것을 고르세요.\n⇨ 한 원에서 원의 지름의 길이는 모두 ( ㉢ ).`,
        figure: {
          tool: 'drawCircleLinesE96H',
          input: {
            centerLabel: 'ㅇ',
            centerDot: true,
            points: pts,
            segs: [
              { a: L[0], b: L[1] },
              { a: L[2], b: L[3] },
              { a: L[4], b: L[5] }
            ],
            table: {
              headers: [`선분 ${L[0]}${L[1]}`, `선분 ${L[2]}${L[3]}`, `선분 ${L[4]}${L[5]}`],
              row: [d, '㉠', '㉡']
            }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `한 원에서 원의 지름의 길이는 모두 같으므로 ㉠과 ㉡은 모두 $${d}$이고, ㉢에는 '같습니다'가 들어간다.`
      };
    }
  });

  // 묶음 12 (문항 23, 24) - 3단계
  T.push({
    id: 'w32215',
    name: '반지름과 지름을 비교하여 가장 큰 원 찾기',
    pages: [23, 24],
    level: 3,
    gen(R) {
      const diams = R.sample([8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22, 24], 5);
      const maxD = Math.max(...diams);

      function makeText(d) {
        if (d % 2 === 0 && R.int(0, 1) === 0) {
          return `반지름이 $${d / 2}\\text{ cm}$인 원`;
        }
        return `지름이 $${d}\\text{ cm}$인 원`;
      }

      const items = diams.map(d => ({ d, text: makeText(d) }));
      const correctItem = items.find(x => x.d === maxD);
      const wrongItems = items.filter(x => x.d !== maxD).map(x => x.text);
      const ch = H.choices(R, correctItem.text, wrongItems);

      return {
        question: `다음 중 크기가 가장 큰 원은 어느 것인지 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `원의 지름은 반지름의 $2$배이다. 각 원의 지름을 구하여 비교하면 지름이 $${maxD}\\text{ cm}$인 '${correctItem.text}'이 가장 크다.`
      };
    }
  });

  // 묶음 13-A (문항 25) - 4단계 (크기가 다른 두 원의 중심 거리)
  T.push({
    id: 'w32216',
    name: '맞닿은 두 원의 중심 사이의 거리 구하기',
    pages: [25],
    level: 4,
    gen(R) {
      const r1 = R.int(4, 8);
      const r2 = R.int(2, r1 - 1);
      const labelPairs = [
        ['ㄱ', 'ㄴ'],
        ['ㄷ', 'ㄹ'],
        ['가', '나']
      ];
      const [l1, l2] = R.pick(labelPairs);
      const ans = r1 + r2;

      return {
        question: `선분 ${l1}${l2}의 길이는 몇 $\\text{cm}$인지 수를 쓰세요.`,
        figure: {
          tool: 'drawMultiCirclesE96H',
          input: {
            mode: 'twoTouch',
            style: 'ext',
            r1: r1,
            r2: r2,
            labels: [l1, l2],
            dim1: `${r1} cm`,
            dim2: `${r2} cm`
          }
        },
        answer: ans,
        solution: `선분 ${l1}${l2}의 길이는 큰 원의 반지름과 작은 원의 반지름의 합이므로 $${r1} + ${r2} = ${ans}\\text{ (cm)}$이다.`
      };
    }
  });

  // 묶음 13-B (문항 26) - 4단계 (크기가 같은 두 원의 양 끝 거리)
  T.push({
    id: 'w32217',
    name: '크기가 같은 맞닿은 두 원에서 선분의 길이 구하기',
    pages: [26],
    level: 4,
    gen(R) {
      const r = R.int(3, 12);
      const labelPairs = [
        ['ㄱ', 'ㄴ'],
        ['ㄷ', 'ㄹ'],
        ['가', '나']
      ];
      const [l1, l2] = R.pick(labelPairs);
      const ans = r * 4;

      return {
        question: `두 원의 크기가 같을 때, 선분 ${l1}${l2}의 길이는 몇 $\\text{cm}$인지 수를 쓰세요.`,
        figure: {
          tool: 'drawMultiCirclesE96H',
          input: {
            mode: 'rowTangent',
            radii: [r, r],
            showFirstR: `${r} cm`,
            line: 'full',
            labels: [l1, l2]
          }
        },
        answer: ans,
        solution: `한 원의 반지름이 $${r}\\text{ cm}$이고 선분 ${l1}${l2}은 반지름 $4$개의 길이와 같으므로 $${r} \\times 4 = ${ans}\\text{ (cm)}$이다.`
      };
    }
  });

  // 묶음 15 (문항 29, 30) - 2단계
  T.push({
    id: 'w32218',
    name: '원의 지름을 바르게 그린 것 찾기',
    pages: [29, 30],
    level: 2,
    gen(R) {
      const labels = ['가', '나', '다'];
      const correctIdx = R.int(0, 2);
      const degs = R.sample([0, 30, 60, 90, 120, 150], 3);
      const wrongTypes = R.sample(['curve', 'chord', 'broken'], 2);
      let wi = 0;

      const items = labels.map((lbl, idx) => {
        if (idx === correctIdx) {
          return { label: lbl, type: 'diam', deg: degs[idx] };
        }
        return { label: lbl, type: wrongTypes[wi++], deg: degs[idx] };
      });

      const correctLbl = labels[correctIdx];
      const other1 = labels[(correctIdx + 1) % 3];
      const other2 = labels[(correctIdx + 2) % 3];

      const correct = `${correctLbl}: 원의 중심을 지나도록 원 위의 두 점을 곧게 이었습니다.`;
      const wrongs = [
        `${other1}: 원의 중심을 지나도록 원 위의 두 점을 곧게 이었습니다.`,
        `${other2}: 원의 중심을 지나도록 원 위의 두 점을 곧게 이었습니다.`,
        `${correctLbl}: 원의 중심을 지나지 않는 선분입니다.`,
        `${other1}: 굽은 선으로 원 위의 두 점을 이었으므로 지름입니다.`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `원의 지름을 바르게 그린 기호와 그 이유를 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawCircleCheckw322',
          input: {
            mode: 'diam3',
            items: items
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `원의 지름은 원의 중심을 지나도록 원 위의 두 점을 곧게 이은 선분이므로 바르게 그린 것은 ${correctLbl}이다.`
      };
    }
  });

  // 묶음 16 (문항 31, 32) - 2단계
  T.push({
    id: 'w32219',
    name: '원의 반지름을 바르게 나타낸 그림 찾기',
    pages: [31, 32],
    level: 2,
    gen(R) {
      const correctIdx = R.int(0, 4);
      const radCount = R.pick([2, 3, 4]);
      const baseDeg = R.int(0, 5) * 30;
      const wrongPool = R.sample(['tri', 'swirl', 'square', 'hyper', 'wishbone'], 4);
      let wi = 0;

      const items = [0, 1, 2, 3, 4].map(idx => {
        if (idx === correctIdx) {
          return { type: 'rad', count: radCount, deg: baseDeg };
        }
        return { type: wrongPool[wi++], deg: baseDeg + idx * 15 };
      });

      return {
        question: `원의 반지름을 바르게 나타낸 것은 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawCircleCheckw322',
          input: {
            mode: 'rad5',
            items: items
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: correctIdx + 1,
        solution: `원의 반지름은 원의 중심과 원 위의 한 점을 곧게 이은 선분이므로 바르게 나타낸 것은 ${['①', '②', '③', '④', '⑤'][correctIdx]}이다.`
      };
    }
  });

  // 묶음 17 (문항 33) - 2단계
  T.push({
    id: 'w32220',
    name: '그림을 보고 원의 반지름 구하기',
    pages: [33],
    level: 2,
    gen(R) {
      const r = R.int(3, 12);
      const chord = r + R.int(1, Math.min(5, r - 1));
      const baseDeg = R.int(0, 5) * 20;

      return {
        question: `다음 원의 반지름은 몇 $\\text{cm}$인지 수를 쓰세요.`,
        figure: {
          tool: 'drawCircleGeoE97H',
          input: {
            mode: 'singleCircle',
            shade: true,
            center: {},
            pts: [
              { deg: baseDeg + 20, label: '' },
              { deg: baseDeg + 100, label: '' }
            ],
            segs: [
              { from: 'C', to: 0, dim: `${r} cm`, dimSide: -1 },
              { from: 'C', to: 1 },
              { from: 0, to: 1, dim: `${chord} cm`, dimSide: 1 }
            ]
          }
        },
        answer: r,
        solution: `원의 중심과 원 위의 한 점을 이은 선분의 길이가 $${r}\\text{ cm}$이므로 원의 반지름은 $${r}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 18 (문항 34) - 3단계
  T.push({
    id: 'w32221',
    name: '여러 선분의 길이 중에서 원의 반지름 구하기',
    pages: [34],
    level: 3,
    gen(R) {
      const r = R.int(4, 11);
      const c1 = r + 1;
      const c2 = r + 3;
      const baseDeg = R.int(0, 5) * 15;

      return {
        question: `다음 그림에서 점 ㅇ은 원의 중심입니다. 반지름은 몇 $\\text{cm}$인지 수를 쓰세요.`,
        figure: {
          tool: 'drawCircleGeoE97H',
          input: {
            mode: 'singleCircle',
            shade: true,
            center: { label: 'ㅇ' },
            pts: [
              { deg: baseDeg, label: '' },
              { deg: baseDeg + 145, label: '' },
              { deg: baseDeg + 200, label: '' },
              { deg: baseDeg + 310, label: '' }
            ],
            segs: [
              { from: 'C', to: 0, dim: `${r} cm`, dimSide: -1 },
              { from: 0, to: 1, dim: `${c1} cm`, dimSide: -1 },
              { from: 2, to: 3, dim: `${c2} cm`, dimSide: -1 }
            ]
          }
        },
        answer: r,
        solution: `원의 중심 ㅇ과 원 위의 한 점을 이은 선분의 길이가 $${r}\\text{ cm}$이므로 반지름은 $${r}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 19 (문항 35, 36) - 2단계
  T.push({
    id: 'w32222',
    name: '원 안의 여러 선분 중에서 원의 지름 구하기',
    pages: [35, 36],
    level: 2,
    gen(R) {
      const d = R.int(8, 22);
      const c1 = d - R.int(1, 2);
      const c2 = d - R.int(3, 5);
      const baseDeg = R.int(0, 5) * 20;

      return {
        question: `다음 원의 지름은 몇 $\\text{cm}$인지 수를 쓰세요.`,
        figure: {
          tool: 'drawCircleGeoE97H',
          input: {
            mode: 'singleCircle',
            center: { label: 'ㅇ' },
            pts: [
              { deg: baseDeg + 65, label: '' },
              { deg: baseDeg + 245, label: '' },
              { deg: baseDeg + 150, label: '' },
              { deg: baseDeg + 340, label: '' }
            ],
            segs: [
              { from: 0, to: 1, dim: `${d} cm`, dimSide: -1 },
              { from: 0, to: 2, dim: `${c2} cm`, dimSide: -1 },
              { from: 1, to: 3, dim: `${c1} cm`, dimSide: 1 }
            ]
          }
        },
        answer: d,
        solution: `원 안에 그을 수 있는 가장 긴 선분이자 원의 중심을 지나는 선분의 길이가 $${d}\\text{ cm}$이므로 원의 지름은 $${d}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 20 (문항 37, 38) - 2단계
  T.push({
    id: 'w32223',
    name: '띠 종이로 원을 그릴 때 원의 중심이 되는 곳 찾기',
    pages: [37, 38],
    level: 2,
    gen(R) {
      const pairs = [];
      for (let t = 1; t <= 5; t++) {
        for (let p = 1; p <= 5; p++) {
          if (t !== p) pairs.push([t, p]);
        }
      }
      const [tackAt, pencilAt] = R.pick(pairs);
      const circled = ['①', '②', '③', '④', '⑤'];

      return {
        question: `그림과 같이 띠 종이에 연필과 누름 못을 꽂고 원을 그리면 원의 중심이 되는 곳은 어디인지 고르세요.`,
        figure: {
          tool: 'drawStripChoicesw322',
          input: {
            mode: 'withPencil',
            tackAt: tackAt,
            pencilAt: pencilAt
          }
        },
        choices: circled,
        answer: tackAt,
        solution: `띠 종이로 원을 그릴 때 움직이지 않게 고정한 누름 못이 꽂힌 ${circled[tackAt - 1]}이 원의 중심이 된다.`
      };
    }
  });

  // 묶음 21 & 묶음 22 (문항 39, 40) - 3단계
  T.push({
    id: 'w32224',
    name: '띠 종이로 가장 큰(작은) 원을 그릴 때 연필을 꽂는 곳 찾기',
    pages: [39, 40],
    level: 3,
    gen(R) {
      const tackSide = R.pick(['left', 'right']);
      const askType = R.pick(['가장 큰', '가장 작은', '두 번째로 큰', '두 번째로 작은']);
      const circled = ['①', '②', '③', '④', '⑤'];

      let ans = 1;
      if (tackSide === 'right') {
        if (askType === '가장 큰') ans = 1;
        else if (askType === '가장 작은') ans = 5;
        else if (askType === '두 번째로 큰') ans = 2;
        else ans = 4;
      } else {
        if (askType === '가장 큰') ans = 5;
        else if (askType === '가장 작은') ans = 1;
        else if (askType === '두 번째로 큰') ans = 4;
        else ans = 2;
      }

      return {
        question: `누름 못이 꽂힌 곳을 원의 중심으로 하여 ${askType} 원을 그리려고 합니다. 연필은 어느 곳에 꽂아야 하는지 고르세요.`,
        figure: {
          tool: 'drawStripChoicesw322',
          input: {
            mode: 'tackAndHoles',
            tackAt: tackSide
          }
        },
        choices: circled,
        answer: ans,
        solution: `누름 못에서 멀리 떨어진 구멍에 연필을 꽂을수록 반지름이 길어져서 더 큰 원이 그려진다. 따라서 ${askType} 원을 그리려면 ${circled[ans - 1]}에 연필을 꽂아야 한다.`
      };
    }
  });

  return {
    unit: 'w322',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      const out = t.gen(H.rng(seed));
      const f = out.figure;
      if (f && f.tool === 'drawCircleGeoE97H') {
        for (const g of f.input.segs || []) {
          if (!g.dim) continue;
          const at = k => k === 'C' ? [0, 0] : [Math.cos(f.input.pts[k].deg * Math.PI / 180), Math.sin(f.input.pts[k].deg * Math.PI / 180)];
          const a = at(g.from), b = at(g.to);
          const out1 = -(b[1] - a[1]) * (a[0] + b[0]) + (b[0] - a[0]) * (a[1] + b[1]);
          const side = Math.abs(out1) > 1e-6 ? Math.sign(out1) : (g.dimSide < 0 ? -1 : 1);
          g.dimSide = 20 * side;
        }
      }
      return H.norm(out);
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w322',e)}}
