// ---- e306c
if(!CALLS['e306c']){CALLS['e306c']=1;try{
/**
 * drawDivChecke306c(input) : 나눗셈과 확인식 화살표 도식 또는 세로셈+확인 도식을 그린다.
 * - mode: 'arrowBox' | 'vertCheck' | 'vertQRemCheck'
 * - arrowBox: { boxed?: boolean, dividend, d, q, r, m1, m2, a1, a2 } (화살표 연결 확인 상자)
 * - vertCheck: { d, dividend, q?, r?, checkLine? } (세로셈 + 확인 빈줄)
 * - vertQRemCheck: { d, dividend, q, r, checkLine? } (세로셈 + 몫/나머지 칸 + 확인 빈줄)
 * - 예시: { mode: 'arrowBox', boxed: true, dividend: 21, d: 4, q: '㉠', r: '㉡', m1: '㉠', m2: 20, a1: 20, a2: '㉡' }
 */
function drawDivChecke306c(input) {
  const C_BORDER = '#176E5C', C_FILL = '#D9F0E9', C_DARK = '#AEDDCF', C_ARROW = '#ED764B', C_ACCENT = '#E2553A', C_TEXT = '#1B3A5B';
  const mode = input.mode || 'arrowBox';

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function isBlank(v) {
    const s = String(v == null ? '' : v).trim();
    return s === '□' || /^[㉠-㉭]$/.test(s);
  }
  function drawBoxVal(x, y, w, h, val, isCircle) {
    const s = String(val == null ? '' : val).trim();
    const show = s === '□' ? '' : s;
    let out = '';
    if (isCircle) {
      const r = Math.min(w, h) / 2;
      out += `<circle cx="${x + w / 2}" cy="${y + h / 2}" r="${r}" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1.8"/>`;
    } else {
      out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1.8"/>`;
    }
    if (show) {
      out += `<text x="${x + w / 2}" y="${y + h / 2 + 6}" text-anchor="middle" font-size="16" font-weight="bold" fill="${C_ACCENT}">${esc(show)}</text>`;
    }
    return out;
  }

  if (mode === 'arrowBox') {
    const W = 320, H = 136;
    const boxed = input.boxed !== false;
    let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    if (boxed) {
      svg += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="12" fill="none" stroke="${C_BORDER}" stroke-width="1.8"/>`;
    }
    // Top equation: dividend ÷ d = [q] … [r]
    const topY = 20, boxH = 28, boxW = 30;
    const qX = 162, rX = 212;
    svg += `<text x="156" y="${topY + 20}" text-anchor="end" font-size="17" font-weight="bold" fill="${C_TEXT}">${esc(input.dividend)} ÷ ${esc(input.d)} =</text>`;
    svg += drawBoxVal(qX, topY, boxW, boxH, input.q, false);
    svg += `<text x="${qX + boxW + 10}" y="${topY + 20}" text-anchor="middle" font-size="17" font-weight="bold" fill="${C_TEXT}">⋯</text>`;
    svg += drawBoxVal(rX, topY, boxW, boxH, input.r, false);

    // Bottom equations: d × [m1] = [m2]  ->  [a1] + [a2] = dividend
    const botY = 84;
    const m1X = 52, m2X = 104, a1X = 166, a2X = 216;
    svg += `<text x="48" y="${botY + 20}" text-anchor="end" font-size="17" font-weight="bold" fill="${C_TEXT}">${esc(input.d)} ×</text>`;
    svg += drawBoxVal(m1X, botY, boxW, boxH, input.m1, false);
    svg += `<text x="${m1X + boxW + 11}" y="${botY + 20}" text-anchor="middle" font-size="17" font-weight="bold" fill="${C_TEXT}">=</text>`;
    svg += drawBoxVal(m2X, botY, boxW, boxH, input.m2, false);

    // Thick right arrow between equations
    const arX = 148, arY = botY + 14;
    svg += `<path d="M ${arX - 6} ${arY} L ${arX + 4} ${arY} M ${arX} ${arY - 5} L ${arX + 5} ${arY} L ${arX} ${arY + 5}" fill="none" stroke="${C_BORDER}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;

    svg += drawBoxVal(a1X, botY, boxW, boxH, input.a1, false);
    svg += `<text x="${a1X + boxW + 10}" y="${botY + 20}" text-anchor="middle" font-size="17" font-weight="bold" fill="${C_TEXT}">+</text>`;
    svg += drawBoxVal(a2X, botY, boxW, boxH, input.a2, false);
    svg += `<text x="${a2X + boxW + 6}" y="${botY + 20}" text-anchor="start" font-size="17" font-weight="bold" fill="${C_TEXT}">= ${esc(input.dividend)}</text>`;

    // Connecting lines with arrows:
    // 1) from q bottom (qX+15, topY+boxH) to m1 top (m1X+15, botY)
    const qCx = qX + boxW / 2, rCx = rX + boxW / 2;
    const m1Cx = m1X + boxW / 2, a2Cx = a2X + boxW / 2;
    const midY1 = 62, midY2 = 70;
    svg += `<path d="M ${qCx} ${topY + boxH + 2} L ${qCx} ${midY1} L ${m1Cx} ${midY1} L ${m1Cx} ${botY - 3}" fill="none" stroke="${C_ARROW}" stroke-width="1.6"/>`;
    svg += `<polygon points="${m1Cx},${botY - 1} ${m1Cx - 4},${botY - 7} ${m1Cx + 4},${botY - 7}" fill="${C_ARROW}"/>`;

    // 2) from r bottom (rX+15, topY+boxH) to a2 top (a2X+15, botY)
    svg += `<path d="M ${rCx} ${topY + boxH + 2} L ${rCx} ${midY2} L ${a2Cx} ${midY2} L ${a2Cx} ${botY - 3}" fill="none" stroke="${C_ARROW}" stroke-width="1.6"/>`;
    svg += `<polygon points="${a2Cx},${botY - 1} ${a2Cx - 4},${botY - 7} ${a2Cx + 4},${botY - 7}" fill="${C_ARROW}"/>`;

    svg += `</svg>`;
    return svg;
  }

  // vertCheck or vertQRemCheck
  const W = 280, H = 135;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="10" fill="none" stroke="${C_BORDER}" stroke-width="1.5"/>`;

  // Left: long division bracket
  const bx = 54, by = 36, bw = 54, bh = 32;
  svg += `<text x="${bx - 12}" y="${by + 23}" text-anchor="end" font-size="19" font-weight="bold" fill="${C_TEXT}">${esc(input.d)}</text>`;
  svg += `<path d="M ${bx - 2} ${by} Q ${bx + 5} ${by + bh / 2} ${bx - 2} ${by + bh} M ${bx - 2} ${by} L ${bx + bw} ${by}" fill="none" stroke="${C_TEXT}" stroke-width="2"/>`;
  const digits = String(input.dividend).split('');
  digits.forEach((ch, i) => {
    svg += `<text x="${bx + 16 + i * 22}" y="${by + 23}" text-anchor="middle" font-size="19" font-weight="bold" fill="${C_TEXT}">${esc(ch)}</text>`;
  });

  if (mode === 'vertQRemCheck') {
    svg += `<text x="155" y="42" text-anchor="end" font-size="16" font-weight="bold" fill="${C_TEXT}">몫</text>`;
    svg += drawBoxVal(164, 22, 44, 28, input.q, false);
    svg += `<text x="155" y="76" text-anchor="end" font-size="16" font-weight="bold" fill="${C_TEXT}">나머지</text>`;
    svg += drawBoxVal(164, 56, 44, 28, input.r, false);
  } else if (input.q != null || input.r != null) {
    svg += `<text x="148" y="54" text-anchor="end" font-size="16" font-weight="bold" fill="${C_TEXT}">몫:</text>`;
    svg += drawBoxVal(154, 34, 38, 28, input.q || '㉠', false);
    svg += `<text x="202" y="54" text-anchor="middle" font-size="16" font-weight="bold" fill="${C_TEXT}">⋯</text>`;
    svg += drawBoxVal(212, 34, 34, 28, input.r || '㉡', false);
  }

  // Bottom: [확인] badge + line
  const cy = 96;
  svg += `<rect x="24" y="${cy - 16}" width="40" height="22" rx="6" fill="${C_DARK}" stroke="${C_BORDER}" stroke-width="1.4"/>`;
  svg += `<text x="44" y="${cy}" text-anchor="middle" font-size="14" font-weight="bold" fill="${C_TEXT}">확인</text>`;
  svg += `<line x1="72" y1="${cy + 4}" x2="${W - 24}" y2="${cy + 4}" stroke="${C_BORDER}" stroke-width="1.4" stroke-dasharray="3,2"/>`;
  if (input.checkLine) {
    svg += `<text x="80" y="${cy}" font-size="16" font-weight="bold" fill="${C_TEXT}">${esc(input.checkLine)}</text>`;
  }

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawDivChecke306c
};

REGISTER((function (H) {
  const T = [];

  // [유형 1] 1쪽 (1),(4),(5): 나머지가 있는 (세 자리 수)÷(한 자리 수) 세로셈 빈칸 (몫이 세 자리 수: 백의 자리 나누어떨어지고 십의 자리 0)
  T.push({
    id: 'e306c01',
    name: '나머지가 있는 (세 자리 수)÷(한 자리 수) 세로셈 빈칸 채우기 (몫이 세 자리 수)',
    pages: [1],
    level: 2,
    gen(R) {
      const d = R.int(2, 8);
      const qH = R.int(1, Math.floor(9 / d));
      const h = d * qH;
      const t = R.int(0, d - 1);
      let oCandidates = [];
      for (let o = 0; o <= 9; o++) {
        const num2 = t * 10 + o;
        if (num2 >= d && num2 % d !== 0) oCandidates.push(o);
      }
      if (oCandidates.length === 0) {
        for (let o = d + 1; o <= 9; o++) {
          if (o % d !== 0) oCandidates.push(o);
        }
      }
      const o = R.pick(oCandidates);
      const dividend = h * 100 + t * 10 + o;
      const q = Math.floor(dividend / d);
      const r = dividend % d;
      const sub2 = (q % 10) * d;
      const rem1 = t * 10 + o;

      const askType = R.int(1, 2);
      if (askType === 1) {
        // 단답형: 한 칸만 □로 묻기
        const target = R.pick(['q', 'sub2', 'r']);
        const qArr = target === 'q' ? [qH, 0, '□'] : [qH, 0, q % 10];
        const rows = [
          { vals: [h, '', ''], line: true },
          { vals: ['', t > 0 ? t : '', o] },
          { vals: ['', sub2 >= 10 ? Math.floor(sub2 / 10) : '', target === 'sub2' ? '□' : (sub2 % 10)], line: true },
          { vals: ['', '', target === 'r' ? '□' : r] }
        ];
        if (target === 'sub2' && sub2 >= 10) {
          rows[2] = { wide: { start: 1, span: 2, label: '[□]' }, line: true };
        }
        const ans = target === 'q' ? (q % 10) : (target === 'sub2' ? sub2 : r);
        return {
          question: '세로셈을 보고 □ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawLongDivE94H',
            input: {
              mode: 'steps',
              d,
              dividend: [h, t, o],
              q: target === 'q' ? [String(qH), '0', '[□]'] : [String(qH), '0', String(q % 10)],
              rows: [
                { cells: [String(h), null, null], line: true },
                { cells: [null, t > 0 ? String(t) : null, String(o)] },
                target === 'sub2'
                  ? { wide: { start: sub2 >= 10 ? 1 : 2, span: sub2 >= 10 ? 2 : 1, label: '[□]' }, line: true }
                  : { cells: [null, sub2 >= 10 ? String(Math.floor(sub2 / 10)) : null, String(sub2 % 10)], line: true },
                { cells: [null, null, target === 'r' ? '[□]' : String(r)] }
              ]
            }
          },
          answer: ans,
          solution: `$${dividend} \\div ${d} = ${q} \\cdots ${r}$이므로 빈칸에 알맞은 수는 $${ans}$이다.`
        };
      } else {
        // 객관식: 몫(㉠), 곱(㉡), 나머지(㉢) 짝짓기
        const correct = `${q}, ${sub2}, ${r}`;
        const wrongs = [
          `${q}, ${sub2}, ${r + 1 < d ? r + 1 : r - 1}`,
          `${qH * 10 + (q % 10)}, ${sub2}, ${r}`,
          `${q + 1}, ${sub2 + d}, ${r}`,
          `${q}, ${rem1}, ${r}`,
          `${q - 1}, ${sub2 - d > 0 ? sub2 - d : sub2 + d}, ${r}`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '세로셈을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawLongDivE94H',
            input: {
              mode: 'steps',
              d,
              dividend: [h, t, o],
              q: [{ start: 0, span: 3, label: '[㉠]' }],
              rows: [
                { cells: [String(h), null, null], line: true },
                { cells: [null, t > 0 ? String(t) : null, String(o)] },
                { wide: { start: sub2 >= 10 ? 1 : 2, span: sub2 >= 10 ? 2 : 1, label: '[㉡]' }, line: true },
                { cells: [null, null, '[㉢]'] }
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${dividend} \\div ${d} = ${q} \\cdots ${r}$이고 $${d} \\times ${q % 10} = ${sub2}$이므로 ㉠은 $${q}$, ㉡은 $${sub2}$, ㉢은 $${r}$이다.`
        };
      }
    }
  });

  // [유형 2] 1쪽 (2),(3),(6): 나머지가 있는 (세 자리 수)÷(한 자리 수) 세로셈 빈칸 (백의 자리에서 나누지 못하여 몫이 두 자리 수)
  T.push({
    id: 'e306c02',
    name: '나머지가 있는 (세 자리 수)÷(한 자리 수) 세로셈 빈칸 채우기 (몫이 두 자리 수)',
    pages: [1],
    level: 2,
    gen(R) {
      const d = R.int(3, 9);
      const qT = R.int(4, 9);
      const qO = R.int(1, 9);
      const r = R.int(1, d - 1);
      const q = qT * 10 + qO;
      const dividend = d * q + r;
      if (dividend < 100 || dividend >= d * 100) {
        // 보장: 백의 자리 숫자가 d보다 작고 세 자리 수
      }
      const h = Math.floor(dividend / 100);
      const t = Math.floor((dividend % 100) / 10);
      const o = dividend % 10;
      const sub1 = d * qT;
      const rem1 = (h * 10 + t) - sub1;
      const bringDown = rem1 * 10 + o;
      const sub2 = d * qO;

      const correct = `${q}, ${sub1}, ${sub2}, ${r}`;
      const wrongs = [
        `${q}, ${sub1}, ${sub2}, ${r === 1 ? 2 : r - 1}`,
        `${q + 1}, ${sub1}, ${sub2 + d}, ${r}`,
        `${q - 1}, ${sub1}, ${sub2}, ${r}`,
        `${q}, ${sub1 - d}, ${sub2}, ${r}`,
        `${qT * 100 + qO}, ${sub1}, ${sub2}, ${r}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '세로셈을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLongDivE94H',
          input: {
            mode: 'steps',
            d,
            dividend: [h, t, o],
            q: [{ start: 1, span: 2, label: '[㉠]' }],
            rows: [
              { wide: { start: 0, span: 2, label: '[㉡]' }, line: true },
              { cells: [null, rem1 > 0 ? String(rem1) : null, String(o)] },
              { wide: { start: sub2 >= 10 ? 1 : 2, span: sub2 >= 10 ? 2 : 1, label: '[㉢]' }, line: true },
              { cells: [null, null, '[㉣]'] }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${dividend} \\div ${d}$의 몫은 $${q}$(㉠)이고, $${d} \\times ${qT} = ${sub1}$(㉡), $${d} \\times ${qO} = ${sub2}$(㉢), 나머지는 $${r}$(㉣)이다.`
      };
    }
  });

  // [유형 3] 2쪽 (1),(4),(5),(9): 나머지가 있는 (세 자리 수)÷(한 자리 수) 세로셈 계산하기 (몫이 세 자리 수)
  T.push({
    id: 'e306c03',
    name: '나머지가 있는 (세 자리 수)÷(한 자리 수) 세로셈 (몫이 세 자리 수)',
    pages: [2],
    level: 2,
    gen(R) {
      const d = R.int(3, 8);
      const q = R.int(112, Math.floor(989 / d));
      const r = R.int(1, d - 1);
      const dividend = d * q + r;
      const h = Math.floor(dividend / 100);
      const t = Math.floor((dividend % 100) / 10);
      const o = dividend % 10;

      const correct = `몫: ${q}, 나머지: ${r}`;
      const wrongs = [
        `몫: ${q}, 나머지: ${r === 1 ? 2 : r - 1}`,
        `몫: ${q + 1}, 나머지: ${r}`,
        `몫: ${q - 1}, 나머지: ${r}`,
        `몫: ${q + 10}, 나머지: ${r}`,
        `몫: ${q - 10}, 나머지: ${r === d - 1 ? 1 : r + 1}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '나눗셈의 몫과 나머지를 바르게 구한 것을 고르세요.',
        figure: {
          tool: 'drawLongDivE90H',
          input: {
            mode: 'basic',
            d,
            dividend: [h, t, o]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${dividend} \\div ${d} = ${q} \\cdots ${r}$이므로 몫은 $${q}$, 나머지는 $${r}$이다.`
      };
    }
  });

  // [유형 4] 2쪽 (2),(3),(6),(7),(8),(10): 나머지가 있는 (세 자리 수)÷(한 자리 수) 세로셈 계산하기 (몫이 두 자리 수)
  T.push({
    id: 'e306c04',
    name: '나머지가 있는 (세 자리 수)÷(한 자리 수) 세로셈 (몫이 두 자리 수)',
    pages: [2],
    level: 2,
    gen(R) {
      const d = R.int(4, 9);
      const minQ = Math.ceil(105 / d);
      const q = R.int(Math.max(25, minQ), 98);
      const r = R.int(1, d - 1);
      const dividend = d * q + r;
      const h = Math.floor(dividend / 100);
      const t = Math.floor((dividend % 100) / 10);
      const o = dividend % 10;

      const correct = `몫: ${q}, 나머지: ${r}`;
      const wrongs = [
        `몫: ${q}, 나머지: ${r === 1 ? 2 : r - 1}`,
        `몫: ${q + 1}, 나머지: ${r}`,
        `몫: ${q - 1}, 나머지: ${r}`,
        `몫: ${q + 10}, 나머지: ${r}`,
        `몫: ${q - 10}, 나머지: ${r === d - 1 ? 1 : r + 1}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '나눗셈의 몫과 나머지를 바르게 구한 것을 고르세요.',
        figure: {
          tool: 'drawLongDivE90H',
          input: {
            mode: 'basic',
            d,
            dividend: [h, t, o]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${dividend} \\div ${d} = ${q} \\cdots ${r}$이므로 몫은 $${q}$, 나머지는 $${r}$이다.`
      };
    }
  });

  // [유형 5] 3쪽 (1),(2),(4),(9),(10): 가로셈으로 몫과 나머지 구하기 (몫이 세 자리 수)
  T.push({
    id: 'e306c05',
    name: '나머지가 있는 (세 자리 수)÷(한 자리 수) 가로셈 (몫이 세 자리 수)',
    pages: [3],
    level: 2,
    gen(R) {
      const d = R.int(2, 6);
      const q = R.int(105, Math.floor(950 / d));
      const r = R.int(1, d - 1);
      const dividend = d * q + r;

      const correct = `㉠ ${q}, ㉡ ${r}`;
      const wrongs = [
        `㉠ ${q}, ㉡ ${r === 1 ? (d > 2 ? 2 : 1) : r - 1}`,
        `㉠ ${q + 1}, ㉡ ${r}`,
        `㉠ ${q - 1}, ㉡ ${r}`,
        `㉠ ${q + 10}, ㉡ ${r}`,
        `㉠ ${q - 10}, ㉡ ${r}`
      ];
      if (d === 2) {
        wrongs[0] = `㉠ ${q + 2}, ㉡ ${r}`;
      }
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '나눗셈을 하여 ㉠에 알맞은 몫과 ㉡에 알맞은 나머지를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawBoxTableE95H',
          input: {
            mode: 'textBox',
            lines: [`${dividend} ÷ ${d} = [㉠] … (㉡)`],
            center: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${dividend} \\div ${d} = ${q} \\cdots ${r}$이므로 몫 ㉠은 $${q}$, 나머지 ㉡은 $${r}$이다.`
      };
    }
  });

  // [유형 6] 3쪽 (3),(5),(6),(7),(8),(11),(12): 가로셈으로 몫과 나머지 구하기 (몫이 두 자리 수)
  T.push({
    id: 'e306c06',
    name: '나머지가 있는 (세 자리 수)÷(한 자리 수) 가로셈 (몫이 두 자리 수)',
    pages: [3],
    level: 2,
    gen(R) {
      const d = R.int(3, 9);
      const minQ = Math.ceil(120 / d);
      const q = R.int(Math.max(35, minQ), 98);
      const r = R.int(1, d - 1);
      const dividend = d * q + r;

      const correct = `㉠ ${q}, ㉡ ${r}`;
      const wrongs = [
        `㉠ ${q}, ㉡ ${r === 1 ? 2 : r - 1}`,
        `㉠ ${q + 1}, ㉡ ${r}`,
        `㉠ ${q - 1}, ㉡ ${r}`,
        `㉠ ${q + 10}, ㉡ ${r}`,
        `㉠ ${q - 10}, ㉡ ${r === d - 1 ? 1 : r + 1}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '나눗셈을 하여 ㉠에 알맞은 몫과 ㉡에 알맞은 나머지를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawBoxTableE95H',
          input: {
            mode: 'textBox',
            lines: [`${dividend} ÷ ${d} = [㉠] … (㉡)`],
            center: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${dividend} \\div ${d} = ${q} \\cdots ${r}$이므로 몫 ㉠은 $${q}$, 나머지 ㉡은 $${r}$이다.`
      };
    }
  });

  // [유형 7] 4쪽 (1)~(10): 화살표 연산 도식에서 몫과 나머지 구하기
  T.push({
    id: 'e306c07',
    name: '화살표 나눗셈 도식에서 몫과 나머지 구하기',
    pages: [4],
    level: 2,
    gen(R) {
      const d = R.int(2, 9);
      const isThreeDigitQ = R.int(0, 1) === 1 && d <= 5;
      const q = isThreeDigitQ ? R.int(110, Math.floor(650 / d)) : R.int(Math.max(35, Math.ceil(150 / d)), 99);
      const r = R.int(1, d - 1);
      const dividend = d * q + r;

      const correct = `㉠ ${q}, ㉡ ${r}`;
      const wrongs = [
        `㉠ ${q}, ㉡ ${r === 1 ? (d > 2 ? 2 : 1) : r - 1}`,
        `㉠ ${q + 1}, ㉡ ${r}`,
        `㉠ ${q - 1}, ㉡ ${r}`,
        `㉠ ${q + 10}, ㉡ ${r}`,
        `㉠ ${q - 10}, ㉡ ${r}`
      ];
      if (d === 2) {
        wrongs[0] = `㉠ ${q + 2}, ㉡ ${r}`;
      }
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '나눗셈을 하여 ㉠에 알맞은 몫과 ㉡에 알맞은 나머지를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDivCalcE95H',
          input: {
            mode: 'flowOp',
            top: `÷ ${d}`,
            bot: dividend,
            box: '㉠',
            circle: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${dividend} \\div ${d} = ${q} \\cdots ${r}$이므로 몫 ㉠은 $${q}$, 나머지 ㉡은 $${r}$이다.`
      };
    }
  });

  // [유형 8] 5쪽 (1),(2),(6),(8), 7쪽 (1)~(8): 맞게 계산했는지 확인하기 빈칸 도식 (몫이 한 자리 수 또는 10대)
  T.push({
    id: 'e306c08',
    name: '나눗셈을 맞게 계산했는지 확인하는 식 완성하기 (몫이 한 자리 수)',
    pages: [5, 7],
    level: 2,
    gen(R) {
      const d = R.int(2, 9);
      const q = R.int(3, 9);
      const r = R.int(1, d - 1);
      const dividend = d * q + r;
      const prod = d * q;

      const correct = `${q}, ${r}, ${prod}`;
      const wrongs = [
        `${q}, ${r === 1 ? (d > 2 ? 2 : 1) : r - 1}, ${prod}`,
        `${q + 1}, ${r}, ${prod + d}`,
        `${q - 1}, ${r}, ${prod - d}`,
        `${r}, ${q}, ${prod}`,
        `${q}, ${r}, ${prod + r}`
      ];
      if (d === 2) {
        wrongs[0] = `${q + 2}, ${r}, ${prod + 4}`;
      }
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '나눗셈을 맞게 계산했는지 확인하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDivChecke306c',
          input: {
            mode: 'arrowBox',
            boxed: true,
            dividend,
            d,
            q: '㉠',
            r: '㉡',
            m1: '㉠',
            m2: '㉢',
            a1: '㉢',
            a2: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${dividend} \\div ${d} = ${q} \\cdots ${r}$이므로 ㉠은 $${q}$, ㉡은 $${r}$이고, $${d} \\times ${q} = ${prod}$이므로 ㉢은 $${prod}$이다.`
      };
    }
  });

  // [유형 9] 5쪽 (3),(4),(5),(7), 7쪽 (8)~(14): 맞게 계산했는지 확인하기 빈칸 도식 (몫이 두 자리 수)
  T.push({
    id: 'e306c09',
    name: '나눗셈을 맞게 계산했는지 확인하는 식 완성하기 (몫이 두 자리 수)',
    pages: [5, 7],
    level: 2,
    gen(R) {
      const d = R.int(2, 8);
      const minQ = Math.max(11, Math.ceil(35 / d));
      const maxQ = Math.floor((98 - d) / d);
      const q = R.int(minQ, maxQ);
      const r = R.int(1, d - 1);
      const dividend = d * q + r;
      const prod = d * q;

      const correct = `${q}, ${r}, ${prod}`;
      const wrongs = [
        `${q}, ${r === 1 ? (d > 2 ? 2 : 1) : r - 1}, ${prod}`,
        `${q + 1}, ${r}, ${prod + d}`,
        `${q - 1}, ${r}, ${prod - d}`,
        `${q}, ${r}, ${prod + r}`,
        `${q + 2}, ${r}, ${prod}`
      ];
      if (d === 2) {
        wrongs[0] = `${q - 2}, ${r}, ${prod - 4}`;
      }
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '나눗셈을 맞게 계산했는지 확인하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDivChecke306c',
          input: {
            mode: 'arrowBox',
            boxed: true,
            dividend,
            d,
            q: '㉠',
            r: '㉡',
            m1: '㉠',
            m2: '㉢',
            a1: '㉢',
            a2: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${dividend} \\div ${d} = ${q} \\cdots ${r}$이므로 ㉠은 $${q}$, ㉡은 $${r}$이고, $${d} \\times ${q} = ${prod}$이므로 ㉢은 $${prod}$이다.`
      };
    }
  });

  // [유형 10] 6쪽 (1)~(10): 세로셈을 하고 맞게 계산했는지 확인하는 식 고르기
  T.push({
    id: 'e306c10',
    name: '세로 나눗셈을 하고 맞게 계산했는지 확인하는 식 고르기',
    pages: [6],
    level: 2,
    gen(R) {
      const d = R.int(2, 9);
      const maxQ = Math.floor((95 - d) / d);
      const q = R.int(3, maxQ);
      const r = R.int(1, d - 1);
      const dividend = d * q + r;
      const prod = d * q;

      const correct = `$${d} \\times ${q} = ${prod}$, $${prod} + ${r} = ${dividend}$`;
      const wrongs = [
        `$${d} \\times ${r} = ${d * r}$, $${d * r} + ${q} = ${d * r + q}$`,
        `$${d} \\times ${q + 1} = ${d * (q + 1)}$, $${d * (q + 1)} + ${r} = ${d * (q + 1) + r}$`,
        `$${d} \\times ${q - 1} = ${d * (q - 1)}$, $${d * (q - 1)} + ${r} = ${d * (q - 1) + r}$`,
        `$${q} \\times ${r} = ${q * r}$, $${q * r} + ${d} = ${q * r + d}$`,
        `$${d} + ${q} = ${d + q}$, $${d + q} \\times ${r} = ${(d + q) * r}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '나눗셈을 하고 맞게 계산했는지 확인한 식으로 알맞은 것을 고르세요.',
        figure: {
          tool: 'drawDivChecke306c',
          input: {
            mode: 'vertCheck',
            d,
            dividend
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${dividend} \\div ${d} = ${q} \\cdots ${r}$이므로 확인하는 식은 $${d} \\times ${q} = ${prod}$, $${prod} + ${r} = ${dividend}$이다.`
      };
    }
  });

  // [유형 11] 8쪽 (1)~(10): 나눗셈의 몫과 나머지를 구하고 확인하기
  T.push({
    id: 'e306c11',
    name: '나눗셈의 몫과 나머지를 구하고 맞게 계산했는지 확인하기',
    pages: [8],
    level: 2,
    gen(R) {
      const d = R.int(2, 9);
      const minQ = Math.ceil(20 / d);
      const maxQ = Math.floor((98 - d) / d);
      const q = R.int(minQ, maxQ);
      const r = R.int(1, d - 1);
      const dividend = d * q + r;
      const prod = d * q;

      const correct = `㉠ ${q}, ㉡ ${r}, 확인: $${d} \\times ${q} + ${r} = ${dividend}$`;
      const rAlt = r === 1 ? (d > 2 ? 2 : 1) : r - 1;
      const wrongs = [
        `㉠ ${q}, ㉡ ${r}, 확인: $${d} \\times ${r} + ${q} = ${d * r + q}$`,
        `㉠ ${q + 1}, ㉡ ${r}, 확인: $${d} \\times ${q + 1} + ${r} = ${d * (q + 1) + r}$`,
        `㉠ ${q - 1}, ㉡ ${r}, 확인: $${d} \\times ${q - 1} + ${r} = ${d * (q - 1) + r}$`,
        `㉠ ${r}, ㉡ ${q}, 확인: $${d} \\times ${r} + ${q} = ${dividend}$`,
        `㉠ ${q}, ㉡ ${rAlt}, 확인: $${d} \\times ${q} + ${rAlt} = ${prod + rAlt}$`
      ];
      if (d === 2) {
        wrongs[4] = `㉠ ${q + 2}, ㉡ ${r}, 확인: $${d} \\times ${q + 2} + ${r} = ${d * (q + 2) + r}$`;
      }
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '나눗셈의 몫 ㉠과 나머지 ㉡을 구하고 맞게 계산했는지 확인한 것을 고르세요.',
        figure: {
          tool: 'drawDivChecke306c',
          input: {
            mode: 'vertQRemCheck',
            d,
            dividend,
            q: '㉠',
            r: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${dividend} \\div ${d} = ${q} \\cdots ${r}$이므로 몫 ㉠은 $${q}$, 나머지 ㉡은 $${r}$이고, 확인식은 $${d} \\times ${q} + ${r} = ${dividend}$이다.`
      };
    }
  });

      // 로컬 보정: 아르곤 수리 도구(Fix2)로 바꿔 씀
  T.forEach(t => { if (!['e306c01', 'e306c02'].includes(t.id)) return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && ['drawAngleBasicE114HFix2', 'drawBigNumFlowE110HFix2', 'drawChuteDecE405DFix2', 'drawDecVertE143HFix2', 'drawDivBoxE160HFix2', 'drawDivMachineE120HFix2', 'drawFracBoxE134HFix2', 'drawFunnelMachinee202dFix2', 'drawGridAdd10e405aFix2', 'drawLadderE160HFix2', 'drawLongDivE94HFix2', 'drawPairPillE401AFix2', 'drawPlaceBlanksE505aFix2', 'drawStepEqe404aFix2', 'drawVertCalcE117HFix2'].includes(f.tool + 'Fix2')) f.tool += 'Fix2'; return r; }; });
return {
    unit: 'e306c',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e306c',e)}}
