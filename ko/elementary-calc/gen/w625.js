// ---- w625
if(!CALLS['w625']){CALLS['w625']=1;try{
/**
 * drawBuildingsRatioW625(input)
 * 가 건물과 나 건물의 높이를 보여 주고, 아래에 두 친구의 대화 상자를 그린다.
 * input: {
 *   h1: number, // 가 건물 높이(m)
 *   h2: number, // 나 건물 높이(m)
 *   name1: string,
 *   text1: string,
 *   name2: string,
 *   text2: string
 * }
 * 예: { h1: 18, h2: 30, name1: '효우', text1: '가 건물과 나 건물의 높이의 비는 18 : 30으로 나타낼 수 있어.', name2: '지아', text2: '가 건물과 나 건물의 높이의 비는 3 : 5야.' }
 */
function drawBuildingsRatioW625(input) {
  const h1 = Number(input.h1) || 12;
  const h2 = Number(input.h2) || 20;
  const name1 = input.name1 || '준호';
  const name2 = input.name2 || '민성';
  const text1 = input.text1 || '';
  const text2 = input.text2 || '';

  const W = 336, H = 228;
  const maxH = Math.max(h1, h2, 1);
  const b1H = Math.max(44, Math.round((h1 / maxH) * 86));
  const b2H = Math.max(54, Math.round((h2 / maxH) * 86));
  const baseY = 104;

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function drawBuilding(cx, bh, floors, colFill, sideFill) {
    const bw = 42, sw = 14;
    const x = cx - (bw + sw) / 2;
    const y = baseY - bh;
    let s = '';
    // 앞면
    s += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" fill="${colFill}" stroke="#176E5C" stroke-width="1.6"/>`;
    // 옆면(입체)
    s += `<polygon points="${x + bw},${y} ${x + bw + sw},${y - 8} ${x + bw + sw},${baseY - 8} ${x + bw},${baseY}" fill="${sideFill}" stroke="#176E5C" stroke-width="1.6"/>`;
    // 윗면
    s += `<polygon points="${x},${y} ${x + sw},${y - 8} ${x + bw + sw},${y - 8} ${x + bw},${y}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
    // 창문
    const rows = Math.max(2, Math.min(5, floors));
    const cols = 3;
    const padX = 6, padY = 7;
    const winW = (bw - padX * 2 - (cols - 1) * 4) / cols;
    const winH = Math.max(5, (bh - padY * 2 - (rows - 1) * 5) / rows);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const wx = x + padX + c * (winW + 4);
        const wy = y + padY + r * (winH + 5);
        s += `<rect x="${wx.toFixed(1)}" y="${wy.toFixed(1)}" width="${winW.toFixed(1)}" height="${winH.toFixed(1)}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1"/>`;
      }
    }
    return { svg: s, x, y, bw, sw, bh };
  }

  const b1 = drawBuilding(105, b1H, 3, '#D9F0E9', '#AEDDCF');
  const b2 = drawBuilding(230, b2H, 5, '#AEDDCF', '#176E5C');

  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  out += b1.svg + b2.svg;

  // 치수 점선 및 높이 표시 (가: 왼쪽, 나: 오른쪽)
  const d1x = b1.x - 10;
  out += `<line x1="${d1x}" y1="${b1.y}" x2="${d1x}" y2="${baseY}" stroke="#ED764B" stroke-width="1.5" stroke-dasharray="3,2"/>`;
  out += `<line x1="${d1x - 4}" y1="${b1.y}" x2="${b1.x}" y2="${b1.y}" stroke="#ED764B" stroke-width="1.2"/>`;
  out += `<line x1="${d1x - 4}" y1="${baseY}" x2="${b1.x}" y2="${baseY}" stroke="#ED764B" stroke-width="1.2"/>`;
  out += `<text x="${d1x - 6}" y="${(b1.y + baseY) / 2 + 5}" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B" text-anchor="end">${esc(h1)} m</text>`;

  const d2x = b2.x + b2.bw + b2.sw + 10;
  out += `<line x1="${d2x}" y1="${b2.y - 8}" x2="${d2x}" y2="${baseY - 8}" stroke="#ED764B" stroke-width="1.5" stroke-dasharray="3,2"/>`;
  out += `<line x1="${b2.x + b2.bw + b2.sw}" y1="${b2.y - 8}" x2="${d2x + 4}" y2="${b2.y - 8}" stroke="#ED764B" stroke-width="1.2"/>`;
  out += `<line x1="${b2.x + b2.bw + b2.sw}" y1="${baseY - 8}" x2="${d2x + 4}" y2="${baseY - 8}" stroke="#ED764B" stroke-width="1.2"/>`;
  out += `<text x="${d2x + 6}" y="${(b2.y + baseY) / 2 - 3}" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B" text-anchor="start">${esc(h2)} m</text>`;

  // 가, 나 라벨
  out += `<text x="105" y="${baseY + 20}" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B" text-anchor="middle">가</text>`;
  out += `<text x="230" y="${baseY + 20}" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B" text-anchor="middle">나</text>`;

  // 하단 대화 상자
  out += `<rect x="10" y="134" width="316" height="84" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
  out += `<text x="22" y="158" font-size="15" font-family="sans-serif" font-weight="bold" fill="#E2553A">${esc(name1)} :</text>`;
  out += `<text x="68" y="158" font-size="15" font-family="sans-serif" fill="#1B3A5B">${esc(text1)}</text>`;
  out += `<text x="22" y="196" font-size="15" font-family="sans-serif" font-weight="bold" fill="#176E5C">${esc(name2)} :</text>`;
  out += `<text x="68" y="196" font-size="15" font-family="sans-serif" fill="#1B3A5B">${esc(text2)}</text>`;

  out += `</svg>`;
  return out;
}

const NEW_TOOLS = {
  drawBuildingsRatioW625: function (input) { return drawBuildingsRatioW625(input); }
};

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

  // 묶음 1, 7, 23, 24 통합 (문항 1, 2, 17, 18, 46, 47) - 2단계
  T.push({
    id: 'w62501',
    name: '비의 성질로 간단한 자연수의 비로 나타내기 (나눗셈 도식)',
    pages: [1, 2, 17, 18, 46, 47],
    level: 2,
    gen(R) {
      const pairs = [
        [9, 7], [3, 2], [6, 5], [5, 7], [3, 4], [4, 5], [5, 6], [7, 8],
        [4, 7], [5, 8], [7, 9], [8, 9], [3, 5], [4, 9], [5, 9], [2, 3],
        [7, 4], [8, 5], [9, 5], [8, 3], [7, 5], [9, 4], [11, 7], [6, 7]
      ];
      const [c, d] = R.pick(pairs);
      const k = R.int(3, 17);
      const a = c * k, b = d * k;
      const mode = R.int(0, 2); // 0: ㉠=k, ㉡=c, ㉢=k / 1: ㉠=k, ㉡=d, ㉢=k / 2: 위=÷k 고정, ㉠=d, ㉡=k

      if (mode === 0) {
        const correct = `$${k}$, $${c}$, $${k}$`;
        const wrongs = [
          `$${c}$, $${k}$, $${c}$`,
          `$${k}$, $${d}$, $${k}$`,
          `$${k + 1}$, $${c}$, $${k + 1}$`,
          `$${k}$, $${c + 1}$, $${k}$`,
          `$${d}$, $${c}$, $${d}$`,
          `$${k - 1 || 2}$, $${c}$, $${k - 1 || 2}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `비의 성질을 이용하여 간단한 자연수의 비로 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawRatioFlowE222H',
            input: {
              mode: 'arrows',
              pill: true,
              left: `${a} : ${b}`,
              right: `[㉡] : ${d}`,
              topOp: `÷ [㉠]`,
              botOp: `÷ [㉢]`,
              colors: ['파랑', '초록']
            }
          },
          choices,
          answer,
          solution: `$${a}$와 $${b}$를 최대공약수인 $${k}$${H.josa(k, '으로')} 나누면 $${c} : ${d}$가 되므로 ㉠은 $${k}$, ㉡은 $${c}$, ㉢은 $${k}$이다.`
        };
      } else if (mode === 1) {
        const correct = `$${k}$, $${d}$, $${k}$`;
        const wrongs = [
          `$${d}$, $${k}$, $${d}$`,
          `$${k}$, $${c}$, $${k}$`,
          `$${k + 1}$, $${d}$, $${k + 1}$`,
          `$${k}$, $${d + 1}$, $${k}$`,
          `$${c}$, $${d}$, $${c}$`,
          `$${k - 1 || 2}$, $${d}$, $${k - 1 || 2}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `비의 성질을 이용하여 간단한 자연수의 비로 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawRatioFlowE222H',
            input: {
              mode: 'arrows',
              pill: true,
              left: `${a} : ${b}`,
              right: `${c} : [㉡]`,
              topOp: `÷ [㉠]`,
              botOp: `÷ [㉢]`,
              colors: ['초록', '파랑']
            }
          },
          choices,
          answer,
          solution: `$${a}$와 $${b}$를 각각 $${k}$${H.josa(k, '으로')} 나누면 $${c} : ${d}$가 되므로 ㉠은 $${k}$, ㉡은 $${d}$, ㉢은 $${k}$이다.`
        };
      } else {
        const correct = `$${d}$, $${k}$`;
        const wrongs = [
          `$${k}$, $${d}$`,
          `$${c}$, $${k}$`,
          `$${d + 1}$, $${k}$`,
          `$${d}$, $${k + 2}$`,
          `$${b}$, $${k}$`,
          `$${d}$, $${c}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `비의 성질을 이용하여 비율이 같은 비를 만들려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawRatioFlowE222H',
            input: {
              mode: 'arrows',
              pill: true,
              left: `${a} : ${b}`,
              right: `${c} : [㉠]`,
              topOp: `÷ ${k}`,
              botOp: `÷ [㉡]`,
              colors: ['초록', '파랑']
            }
          },
          choices,
          answer,
          solution: `전항 $${a}$를 $${k}$${H.josa(k, '으로')} 나누어 $${c}$가 되었으므로 후항 $${b}$도 $${k}$${H.josa(k, '으로')} 나누면 $${d}$가 된다. 따라서 ㉠은 $${d}$, ㉡은 $${k}$이다.`
        };
      }
    }
  });

  // 묶음 2 (문항 3, 4, 5, 6) - 3단계
  T.push({
    id: 'w62502',
    name: '비의 성질을 이용하여 비율이 같은 비 짝 짓기',
    pages: [3, 4, 5, 6],
    level: 3,
    gen(R) {
      const basePool = [
        [8, 7], [4, 9], [5, 4], [3, 7], [4, 7], [8, 5], [9, 13], [3, 5],
        [5, 8], [7, 9], [6, 5], [7, 4], [5, 6], [9, 7], [11, 8]
      ];
      const [a, b] = R.pick(basePool);
      const isMult = R.int(0, 1) === 0;
      const k = R.int(2, 15);
      const leftA = isMult ? a : a * k;
      const leftB = isMult ? b : b * k;
      const rightA = isMult ? a * k : a;
      const rightB = isMult ? b * k : b;

      const correct = `$${rightA} : ${rightB}$`;
      const wrongs = [
        `$${rightB} : ${rightA}$`,
        `$${rightA + a} : ${rightB}$`,
        `$${rightA} : ${rightB + b}$`,
        `$${leftA + k} : ${leftB + k}$`,
        `$${a * (k + 1)} : ${b * k}$`,
        `$${a * k} : ${b * (k + 1)}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `비의 성질을 이용하여 다음 비와 비율이 같은 비를 고르세요.`,
        figure: {
          tool: 'drawRatioBoxE222H',
          input: {
            mode: 'box',
            lines: [`${leftA} : ${leftB}`]
          }
        },
        choices,
        answer,
        solution: isMult
          ? `$${leftA} : ${leftB}$의 전항과 후항에 각각 $${k}$${H.josa(k, '을를')} 곱하면 $${rightA} : ${rightB}$이다.`
          : `$${leftA} : ${leftB}$의 전항과 후항을 각각 $${k}$${H.josa(k, '으로')} 나누면 $${rightA} : ${rightB}$이다.`
      };
    }
  });

  // 묶음 3 (문항 7, 8, 9, 10, 11) - 2단계
  T.push({
    id: 'w62503',
    name: '비율이 같은 비 고르기',
    pages: [7, 8, 9, 10, 11],
    level: 2,
    gen(R) {
      const basePool = [
        [3, 8], [9, 5], [5, 7], [4, 9], [7, 6], [5, 8], [3, 7], [8, 5],
        [4, 7], [6, 7], [7, 9], [8, 9], [5, 6], [9, 4], [11, 6]
      ];
      const [a, b] = R.pick(basePool);
      const mode = R.int(0, 1); // 0: 기약비 제시 -> 배수 찾기, 1: 배수비 제시 -> 약분/배수 찾기
      const k1 = R.int(2, 9);
      let k2 = R.int(2, 9);
      if (k2 === k1) k2 = (k1 % 8) + 2;

      const qA = mode === 0 ? a : a * k1;
      const qB = mode === 0 ? b : b * k1;
      const ansA = mode === 0 ? a * k2 : (R.int(0, 1) === 0 ? a : a * k2);
      const ansB = mode === 0 ? b * k2 : (ansA === a ? b : b * k2);

      const correct = `$${ansA} : ${ansB}$`;
      const wrongs = [
        `$${ansA} : ${ansB + b}$`,
        `$${ansA + a} : ${ansB}$`,
        `$${ansB} : ${ansA}$`,
        `$${a * 2} : ${b * 3}$`,
        `$${a * 3} : ${b * 4}$`,
        `$${a * 4} : ${b * 5}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `비율이 $${qA} : ${qB}$${H.josa(qB, '과와')} 같은 비는 어느 것인지 고르세요.`,
        choices,
        answer,
        solution: `$${qA} : ${qB}$의 비율은 $\\frac{${a}}{${b}}$이고, $${ansA} : ${ansB}$의 비율도 $\\frac{${ansA}}{${ansB}} = \\frac{${a}}{${b}}$이므로 두 비의 비율이 같다.`
      };
    }
  });

  // 묶음 4 (문항 12) - 3단계
  T.push({
    id: 'w62504',
    name: '상자 안에서 비율이 같은 비 찾기',
    pages: [12],
    level: 3,
    gen(R) {
      const basePool = [
        [4, 5], [3, 4], [2, 5], [5, 6], [3, 7], [4, 7], [5, 8], [7, 8],
        [3, 8], [5, 9], [7, 9], [4, 9], [6, 7], [8, 9]
      ];
      const [a, b] = R.pick(basePool);
      const k = R.int(2, 7);
      const ansA = a * k, ansB = b * k;

      const w1 = `${a + 1} : ${b + 2}`;
      const w2 = `${a * 2} : ${b * 2 + 1}`;
      const w3 = `${a * (k + 1)} : ${b * (k + 2)}`;
      const w4 = `${b * k} : ${a * k}`;
      const correct = `${ansA} : ${ansB}`;

      const boxItems = R.shuffle([correct, w1, w2, w3]);
      const lineStr = boxItems.join(',      ');

      const { choices, answer } = H.choices(
        R,
        `$${correct}$`,
        [`$${w1}$`, `$${w2}$`, `$${w3}$`, `$${w4}$`, `$${a * 3 + 1} : ${b * 3}$`]
      );
      return {
        question: `다음 중에서 비율이 $${a} : ${b}$${H.josa(b, '과와')} 같은 것을 찾아 고르세요.`,
        figure: {
          tool: 'drawPropBoxE225H',
          input: {
            mode: 'box',
            lines: [lineStr],
            borderColor: '초록',
            rounded: true
          }
        },
        choices,
        answer,
        solution: `$${a} : ${b}$의 전항과 후항에 각각 $${k}$${H.josa(k, '을를')} 곱하면 $${ansA} : ${ansB}$이다.`
      };
    }
  });

  // 묶음 5 (문항 13, 14) - 3단계
  T.push({
    id: 'w62505',
    name: '이용한 비의 성질 바르게 설명한 내용 고르기',
    pages: [13, 14],
    level: 3,
    gen(R) {
      const basePool = [
        [4, 1], [1, 4], [3, 2], [2, 5], [5, 3], [4, 7], [7, 2], [3, 8], [5, 6], [6, 5]
      ];
      const [a, b] = R.pick(basePool);
      const k = R.int(2, 8);
      const isDiv = R.int(0, 1) === 0;
      const p1 = isDiv ? a * k : a;
      const q1 = isDiv ? b * k : b;
      const p2 = isDiv ? a : a * k;
      const q2 = isDiv ? b : b * k;

      const correct = isDiv
        ? `비의 전항과 후항을 $0$이 아닌 같은 수로 나누어도 비율은 같다는 성질을 이용했어.`
        : `비의 전항과 후항에 $0$이 아닌 같은 수를 곱해도 비율은 같다는 성질을 이용했어.`;

      const wrongs = [
        isDiv
          ? `비의 전항과 후항에 $0$이 아닌 같은 수를 곱해도 비율은 같다는 성질을 이용했어.`
          : `비의 전항과 후항을 $0$이 아닌 같은 수로 나누어도 비율은 같다는 성질을 이용했어.`,
        `비의 전항과 후항에 $0$이 아닌 같은 수를 더해도 비율은 같다는 성질을 이용했어.`,
        `비의 전항과 후항에서 $0$이 아닌 같은 수를 빼도 비율은 같다는 성질을 이용했어.`,
        `비의 전항에는 $${k}$${H.josa(k, '을를')} 곱하고 후항은 $${k}$${H.josa(k, '으로')} 나누어도 비율은 같다는 성질을 이용했어.`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `비의 성질을 이용하여 $${p1} : ${q1}$${H.josa(q1, '과와')} 비율이 같은 비로 $${p2} : ${q2}$${H.josa(q2, '을를')} 구했습니다. 이용한 비의 성질을 바르게 말한 것을 고르세요.`,
        figure: {
          tool: 'drawRatioFlowE222H',
          input: {
            mode: 'arrows',
            pill: true,
            left: `${p1} : ${q1}`,
            right: `${p2} : ${q2}`,
            colors: ['파랑', '초록']
          }
        },
        choices,
        answer,
        solution: isDiv
          ? `$${p1} : ${q1}$의 전항과 후항을 각각 $${k}$${H.josa(k, '으로')} 나누어 $${p2} : ${q2}$${H.josa(q2, '을를')} 구했으므로 전항과 후항을 $0$이 아닌 같은 수로 나누어도 비율은 같다는 성질을 이용한 것이다.`
          : `$${p1} : ${q1}$의 전항과 후항에 각각 $${k}$${H.josa(k, '을를')} 곱하여 $${p2} : ${q2}$${H.josa(q2, '을를')} 구했으므로 전항과 후항에 $0$이 아닌 같은 수를 곱해도 비율은 같다는 성질을 이용한 것이다.`
      };
    }
  });

  // 묶음 6, 26 통합 (문항 15, 16, 50, 51) - 4단계
  T.push({
    id: 'w62506',
    name: '가로와 세로의 비와 비율이 같은 물건 모두 찾기',
    pages: [15, 16, 50, 51],
    level: 4,
    gen(R) {
      const objTypes = [
        { name: '액자', style: 'frame' },
        { name: '거울', style: 'mirror' },
        { name: '사진', style: 'rect' }
      ];
      const obj = R.pick(objTypes);
      const ratioPool = [
        [7, 4], [9, 4], [4, 3], [5, 3], [5, 4], [8, 5], [7, 5], [3, 2]
      ];
      const [ra, rb] = R.pick(ratioPool);

      const mults = R.sample([2, 3, 4, 5, 6], 4);
      const corrPairs = [
        ['가', '나', [0, 1]],
        ['가', '다', [0, 2]],
        ['가', '라', [0, 3]],
        ['나', '다', [1, 2]],
        ['나', '라', [1, 3]],
        ['다', '라', [2, 3]]
      ];
      const picked = R.pick(corrPairs);
      const corrIdxSet = new Set(picked[2]);

      const labels = ['가', '나', '다', '라'];
      const items = labels.map((lbl, idx) => {
        const k = mults[idx];
        let wVal, hVal;
        if (corrIdxSet.has(idx)) {
          wVal = ra * k;
          hVal = rb * k;
        } else if (idx === 3) {
          // 세로가 긴 직사각형 오답 (전항·후항 뒤바뀜 또는 다른 비)
          wVal = rb * k;
          hVal = ra * k;
        } else {
          wVal = ra * k + 2;
          hVal = rb * k + 2;
        }
        const isTall = hVal > wVal;
        return {
          label: lbl,
          w: isTall ? 70 : 112,
          h: isTall ? 112 : 70,
          wLabel: `${wVal} cm`,
          hLabel: `${hVal} cm`,
          wVal,
          hVal
        };
      });

      const correct = `${picked[0]}, ${picked[1]}`;
      const wrongs = corrPairs
        .map(p => `${p[0]}, ${p[1]}`)
        .filter(s => s !== correct);

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `가로와 세로의 비가 $${ra} : ${rb}$${H.josa(rb, '과와')} 비율이 같은 ${obj.name}${H.josa(obj.name, '을를')} 모두 찾은 것을 고르세요.`,
        figure: {
          tool: 'drawRatioGeoSceneE222H',
          input: {
            mode: 'frames',
            style: obj.style,
            items: items.map(({ label, w, h, wLabel, hLabel }) => ({ label, w, h, wLabel, hLabel }))
          }
        },
        choices,
        answer,
        solution: `가로와 세로의 비를 간단한 자연수의 비로 나타내면 ${picked[0]}는 $${items[picked[2][0]].wVal} : ${items[picked[2][0]].hVal} = ${ra} : ${rb}$이고, ${picked[1]}는 $${items[picked[2][1]].wVal} : ${items[picked[2][1]].hVal} = ${ra} : ${rb}$이므로 비율이 같은 것은 ${correct}이다.`
      };
    }
  });

  // 묶음 8 (문항 19) - 4단계
  T.push({
    id: 'w62507',
    name: '분수와 소수의 비를 간단한 자연수의 비로 나타내기 (분모 10)',
    pages: [19],
    level: 4,
    gen(R) {
      const fracPool = [
        [1, 5], [2, 5], [3, 5], [4, 5], [1, 2], [3, 2], [7, 10], [9, 10], [3, 10]
      ];
      const [n, d] = R.pick(fracPool);
      const decNumCandidates = [3, 7, 9, 11, 13, 17, 19, 21, 23, 27];
      const decNum = R.pick(decNumCandidates.filter(x => { const gg = (u, v) => v ? gg(v, u % v) : u; return gg((n * 10) / d, x) === 1; }));
      const decStr = (decNum / 10).toFixed(1);

      const c = (n * 10) / d;
      const e = decNum;

      const correct = `$10$, $${e}$, $${c}$, $${e}$`;
      const wrongs = [
        `$10$, $${e}$, $${n}$, $${e}$`,
        `$${d}$, $${e}$, $${c}$, $${e}$`,
        `$10$, $${c}$, $${e}$, $${c}$`,
        `$100$, $${e * 10}$, $${c * 10}$, $${e * 10}$`,
        `$10$, $${e + 1}$, $${c}$, $${e + 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `다음 비를 간단한 자연수의 비로 나타내려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'eqLines',
            boxed: true,
            align: 'center',
            lines: [
              `${n}/${d} : ${decStr} = ${n}/${d} : F([㉡], 10)`,
              `= ( ${n}/${d} × [㉠] ) : ( F([㉡], 10) × 10 )`,
              `= [㉢] : [㉣]`
            ]
          }
        },
        choices,
        answer,
        solution: `$${decStr} = \\frac{${e}}{10}$이므로 전항과 후항에 각각 $10$을 곱하면 $${c} : ${e}$${H.josa(e, '이가')} 된다. 따라서 ㉠은 $10$, ㉡은 $${e}$, ㉢은 $${c}$, ㉣은 $${e}$이다.`
      };
    }
  });

  // 묶음 9 (문항 20) - 4단계
  T.push({
    id: 'w62508',
    name: '분수와 소수의 비를 간단한 자연수의 비로 나타내기 (분모 100)',
    pages: [20],
    level: 4,
    gen(R) {
      const fracPool = [
        [1, 4], [3, 4], [1, 20], [3, 20], [7, 20], [9, 20], [2, 25], [3, 25], [4, 25], [7, 25], [9, 50]
      ];
      const [n, d] = R.pick(fracPool);
      const decNumCandidates = [113, 127, 137, 143, 157, 163, 173, 187, 193, 207, 213];
      const decNum = R.pick(decNumCandidates.filter(x => { const gg = (u, v) => v ? gg(v, u % v) : u; return gg((n * 100) / d, x) === 1; }));
      const decStr = (decNum / 100).toFixed(2);

      const c = (n * 100) / d;
      const e = decNum;

      const correct = `$100$, $${e}$, $${c}$, $${e}$`;
      const wrongs = [
        `$100$, $${e}$, $${n}$, $${e}$`,
        `$10$, $${e}$, $${c}$, $${e}$`,
        `$100$, $${c}$, $${e}$, $${c}$`,
        `$${d}$, $${e}$, $${c}$, $${e}$`,
        `$100$, $${e + 10}$, $${c}$, $${e + 10}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `다음 비를 간단한 자연수의 비로 나타내려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'eqLines',
            boxed: true,
            align: 'center',
            lines: [
              `${n}/${d} : ${decStr} = ${n}/${d} : F([㉡], 100)`,
              `= ( ${n}/${d} × [㉠] ) : ( F([㉡], 100) × 100 )`,
              `= [㉢] : [㉣]`
            ]
          }
        },
        choices,
        answer,
        solution: `$${decStr} = \\frac{${e}}{100}$이므로 전항과 후항에 각각 $100$을 곱하면 $${c} : ${e}$${H.josa(e, '이가')} 된다. 따라서 ㉠은 $100$, ㉡은 $${e}$, ㉢은 $${c}$, ㉣은 $${e}$이다.`
      };
    }
  });

  // 묶음 10, 11 통합 (문항 21, 22, 23) - 2단계
  T.push({
    id: 'w62509',
    name: '자연수의 비를 가장 간단한 자연수의 비로 나타내기',
    pages: [21, 22, 23],
    level: 2,
    gen(R) {
      const pairs = [
        [7, 3], [9, 10], [5, 3], [8, 5], [7, 4], [9, 4], [11, 5], [7, 9],
        [5, 8], [4, 9], [11, 8], [13, 6], [8, 7], [9, 7], [12, 7]
      ];
      const [a, b] = R.pick(pairs);
      const k = R.int(2, 16);
      const A = a * k, B = b * k;

      const correct = `$${a} : ${b}$`;
      const wrongs = [
        `$${b} : ${a}$`,
        `$${a * 2} : ${b * 2}$`,
        `$${a + 1} : ${b}$`,
        `$${a} : ${b + 1}$`,
        `$${a + 2} : ${b + 1}$`,
        `$${A} : ${b}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `다음 비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawPropBoxE225H',
          input: {
            mode: 'box',
            lines: [`${A} : ${B}`],
            rounded: R.int(0, 1) === 0
          }
        },
        choices,
        answer,
        solution: `$${A}$${H.josa(A, '과와')} $${B}$의 최대공약수인 $${k}$${H.josa(k, '으로')} 전항과 후항을 각각 나누면 $${a} : ${b}$이다.`
      };
    }
  });

  // 묶음 12, 13 통합 (문항 24, 25, 26) - 3단계
  T.push({
    id: 'w62510',
    name: '소수의 비를 가장 간단한 자연수의 비로 나타내기',
    pages: [24, 25, 26],
    level: 3,
    gen(R) {
      const basePairs = [
        [14, 5], [35, 69], [7, 12], [15, 28], [8, 15], [9, 16], [12, 25],
        [16, 21], [18, 35], [14, 27], [21, 32], [25, 36], [11, 18], [9, 14]
      ];
      const [a, b] = R.pick(basePairs);
      const mult = R.pick([2, 4, 5, 8]);
      const n1 = a * mult;
      const n2 = b * mult;
      const s1 = (n1 / 100).toString();
      const s2 = (n2 / 100).toString();

      const correct = `$${a} : ${b}$`;
      const wrongs = [
        `$${b} : ${a}$`,
        `$${n1} : ${n2}$`,
        `$${a + 1} : ${b}$`,
        `$${a} : ${b + 2}$`,
        `$${a * 2} : ${b}$`,
        `$${a} : ${b * 2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `다음 비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawPropBoxE225H',
          input: {
            mode: 'box',
            lines: [`${s1} : ${s2}`],
            borderColor: '초록',
            rounded: R.int(0, 1) === 0
          }
        },
        choices,
        answer,
        solution: `$${s1} : ${s2}$의 전항과 후항에 $100$을 곱하여 $${n1} : ${n2}$${H.josa(n2, '으로')} 만든 뒤 전항과 후항을 최대공약수인 $${mult}$${H.josa(mult, '으로')} 나누면 $${a} : ${b}$이다.`
      };
    }
  });

  // 묶음 14 (문항 27, 28) - 3단계
  T.push({
    id: 'w62511',
    name: '진분수의 비를 가장 간단한 자연수의 비로 나타내기',
    pages: [27, 28],
    level: 3,
    gen(R) {
      const fracs = [
        [1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5],
        [1, 6], [5, 6], [1, 7], [2, 7], [3, 7], [4, 7], [5, 7], [3, 8], [5, 8], [7, 8]
      ];
      let f1 = R.pick(fracs);
      let f2 = R.pick(fracs);
      while (f1[1] === f2[1] || f1[0] * f2[1] === f2[0] * f1[1]) {
        f2 = R.pick(fracs);
      }
      const [n1, d1] = f1;
      const [n2, d2] = f2;
      const L = H.lcm(d1, d2);
      const rawA = (n1 * L) / d1;
      const rawB = (n2 * L) / d2;
      const g = H.gcd(rawA, rawB);
      const a = rawA / g;
      const b = rawB / g;

      const correct = `$${a} : ${b}$`;
      const wrongs = [
        `$${b} : ${a}$`,
        `$${n1 * n2} : ${d1 * d2}$`,
        `$${d1 * d2} : ${n1 * n2}$`,
        `$${n1} : ${n2}$`,
        `$${d2} : ${d1}$`,
        `$${a + 1} : ${b + 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `$\\frac{${n1}}{${d1}} : \\frac{${n2}}{${d2}}$를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`,
        choices,
        answer,
        solution: `전항과 후항에 분모의 최소공배수인 $${L}$${H.josa(L, '을를')} 곱하면 $${rawA} : ${rawB}$이고, 이를 간단히 하면 $${a} : ${b}$이다.`
      };
    }
  });

  // 묶음 15, 16 통합 (문항 29, 30, 31, 32, 33) - 3단계
  T.push({
    id: 'w62512',
    name: '대분수·분수와 소수의 비를 가장 간단한 자연수의 비로 나타내기',
    pages: [29, 30, 31, 32, 33],
    level: 3,
    gen(R) {
      const mode = R.int(0, 2); // 0: 대분수 : 진분수, 1: 대분수 : 소수, 2: 소수 : 진분수
      if (mode === 0) {
        const w = R.int(1, 3);
        const f1Pool = [[1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 3], [2, 3], [1, 6], [5, 6]];
        const f2Pool = [[2, 5], [3, 5], [3, 4], [2, 3], [3, 7], [4, 7], [5, 8], [3, 8], [4, 9], [5, 9]];
        const [r1, d1] = R.pick(f1Pool);
        let [n2, d2] = R.pick(f2Pool);
        if (d1 === d2) d2 = d1 === 5 ? 4 : 5;
        const n1 = w * d1 + r1;
        const L = H.lcm(d1, d2);
        const rawA = (n1 * L) / d1;
        const rawB = (n2 * L) / d2;
        const g = H.gcd(rawA, rawB);
        const a = rawA / g, b = rawB / g;

        const correct = `$${a} : ${b}$`;
        const wrongs = [
          `$${b} : ${a}$`,
          `$${n1} : ${n2}$`,
          `$${a + 2} : ${b}$`,
          `$${a} : ${b + 1}$`,
          `$${r1 * d2} : ${n2 * d1}$`,
          `$${a * 2} : ${b * 2}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `다음 비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`,
          figure: {
            tool: 'drawFracBoxE166H',
            input: {
              mode: 'eqLines',
              boxed: true,
              align: 'center',
              lines: [`${w} ${r1}/${d1} : ${n2}/${d2}`]
            }
          },
          choices,
          answer,
          solution: `$${w}\\frac{${r1}}{${d1}} : \\frac{${n2}}{${d2}} = \\frac{${n1}}{${d1}} : \\frac{${n2}}{${d2}}$의 전항과 후항에 $${L}$${H.josa(L, '을를')} 곱하여 간단히 하면 $${a} : ${b}$이다.`
        };
      } else if (mode === 1) {
        const w = R.int(1, 3);
        const fPool = [[1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 2]];
        const [r1, d1] = R.pick(fPool);
        const n1 = w * d1 + r1;
        const decNum = R.pick([12, 15, 16, 18, 24, 25, 28, 32, 35, 36, 42, 45]);
        const decStr = (decNum / 10).toFixed(1);
        const rawA = (n1 * 10) / d1;
        const rawB = decNum;
        const g = H.gcd(rawA, rawB);
        const a = rawA / g, b = rawB / g;

        const correct = `$${a} : ${b}$`;
        const wrongs = [
          `$${b} : ${a}$`,
          `$${rawA} : ${rawB}$`,
          `$${a + 1} : ${b}$`,
          `$${a} : ${b + 2}$`,
          `$${n1} : ${decNum}$`,
          `$${a + 3} : ${b + 1}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `다음 비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`,
          figure: {
            tool: 'drawFracBoxE166H',
            input: {
              mode: 'eqLines',
              boxed: true,
              align: 'center',
              lines: [`${w} ${r1}/${d1} : ${decStr}`]
            }
          },
          choices,
          answer,
          solution: `$${w}\\frac{${r1}}{${d1}} : ${decStr} = \\frac{${n1}}{${d1}} : \\frac{${decNum}}{10}$의 전항과 후항에 $10$을 곱하면 $${rawA} : ${rawB}$이고, 이를 간단히 하면 $${a} : ${b}$이다.`
        };
      } else {
        const decNum = R.pick([12, 16, 18, 24, 28, 32, 36, 42, 45, 48]);
        const decStr = (decNum / 10).toFixed(1);
        const fPool = [[3, 4], [1, 4], [2, 5], [3, 5], [4, 5], [3, 8], [5, 8], [7, 8]];
        const [n2, d2] = R.pick(fPool);
        const L = H.lcm(10, d2);
        const rawA = (decNum * L) / 10;
        const rawB = (n2 * L) / d2;
        const g = H.gcd(rawA, rawB);
        const a = rawA / g, b = rawB / g;

        const correct = `$${a} : ${b}$`;
        const wrongs = [
          `$${b} : ${a}$`,
          `$${decNum} : ${n2}$`,
          `$${a + 1} : ${b}$`,
          `$${a} : ${b + 1}$`,
          `$${rawA} : ${rawB}$`,
          `$${a + 2} : ${b + 3}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `다음 비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`,
          figure: {
            tool: 'drawFracBoxE166H',
            input: {
              mode: 'eqLines',
              boxed: true,
              align: 'center',
              lines: [`${decStr} : ${n2}/${d2}`]
            }
          },
          choices,
          answer,
          solution: `$${decStr} : \\frac{${n2}}{${d2}} = \\frac{${decNum}}{10} : \\frac{${n2}}{${d2}}$의 전항과 후항에 $${L}$${H.josa(L, '을를')} 곱하여 간단히 하면 $${a} : ${b}$이다.`
        };
      }
    }
  });

  // 묶음 17 (문항 34, 35) - 3단계
  T.push({
    id: 'w62513',
    name: '간단한 자연수의 비로 바르게 나타낸 것 찾기',
    pages: [34, 35],
    level: 3,
    gen(R) {
      const basePool = [
        [3, 4], [3, 2], [2, 3], [4, 5], [5, 3], [5, 4], [7, 5], [4, 7], [5, 6]
      ];
      const [a, b] = R.pick(basePool);
      const k = R.int(4, 15);
      const A = a * k, B = b * k;

      const fPairs = [
        [[1, 2], [1, 4], [2, 1], [1, 2]],
        [[2, 3], [3, 4], [8, 9], [9, 8]],
        [[1, 3], [1, 6], [2, 1], [1, 2]],
        [[3, 5], [2, 3], [9, 10], [10, 9]],
        [[2, 5], [1, 4], [8, 5], [5, 8]],
        [[3, 4], [2, 5], [15, 8], [8, 15]]
      ];
      const [[n1, d1], [n2, d2], [fa, fb], [wa, wb]] = R.pick(fPairs);

      const isFracCorrect = R.int(0, 1) === 0;
      const fracExpr = isFracCorrect
        ? `\\frac{${n1}}{${d1}} : \\frac{${n2}}{${d2}} \\rightarrow ${fa} : ${fb}`
        : `\\frac{${n1}}{${d1}} : \\frac{${n2}}{${d2}} \\rightarrow ${wa} : ${wb}`;

      const natExpr = !isFracCorrect
        ? `${A} : ${B} \\rightarrow ${a} : ${b}`
        : `${A} : ${B} \\rightarrow ${b} : ${a}`;

      const correct = isFracCorrect ? `$${fracExpr}$` : `$${natExpr}$`;
      const wrongs = [
        isFracCorrect ? `$${natExpr}$` : `$${fracExpr}$`,
        `$${A} : ${B} \\rightarrow ${a + 1} : ${b}$`,
        `$\\frac{${n1}}{${d1}} : \\frac{${n2}}{${d2}} \\rightarrow ${n1} : ${n2}$`,
        `$${a * 6} : ${b * 6} \\rightarrow ${a + 2} : ${b + 2}$`,
        `$0.${a} : 0.${b} \\rightarrow ${b} : ${a}$`
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `비를 간단한 자연수의 비로 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawRatioBoxE222H',
          input: {
            mode: 'table',
            rows: [
              { label: '가', expr: `${n1}/${d1} : ${n2}/${d2}` },
              { label: '나', expr: `${A} : ${B}` }
            ]
          }
        },
        choices,
        answer,
        solution: isFracCorrect
          ? `$\\frac{${n1}}{${d1}} : \\frac{${n2}}{${d2}}$를 간단한 자연수의 비로 나타내면 $${fa} : ${fb}$이고, $${A} : ${B}$는 $${a} : ${b}$이다.`
          : `$${A} : ${B}$의 전항과 후항을 $${k}$${H.josa(k, '으로')} 나누면 $${a} : ${b}$이고, $\\frac{${n1}}{${d1}} : \\frac{${n2}}{${d2}}$는 $${fa} : ${fb}$이다.`
      };
    }
  });

  // 묶음 18 (문항 36, 37, 38, 39) - 4단계
  T.push({
    id: 'w62514',
    name: '나누어 먹은 피자의 양의 비를 간단한 자연수의 비로 나타내기',
    pages: [36, 37, 38, 39],
    level: 4,
    gen(R) {
      const girlNames = ['정아', '수지', '지우', '서연', '민지', '하은'];
      const boyNames = ['윤호', '경수', '민호', '준서', '도윤', '시우'];
      const name1 = R.pick(girlNames);
      const name2 = R.pick(boyNames);

      const fracPairs = [
        [[1, 4], [3, 8]],
        [[2, 7], [1, 4]],
        [[1, 3], [2, 5]],
        [[2, 5], [1, 3]],
        [[3, 8], [1, 4]],
        [[1, 6], [2, 9]],
        [[2, 9], [1, 3]],
        [[3, 10], [2, 5]],
        [[1, 5], [3, 10]],
        [[2, 7], [3, 14]],
        [[1, 4], [2, 7]],
        [[3, 7], [1, 2]]
      ];
      const [[n1, d1], [n2, d2]] = R.pick(fracPairs);
      const L = H.lcm(d1, d2);
      const rawA = (n1 * L) / d1;
      const rawB = (n2 * L) / d2;
      const g = H.gcd(rawA, rawB);
      const a = rawA / g, b = rawB / g;

      const j1 = H.josa(`\\frac{${n1}}{${d1}}`, '을를');
      const j2 = H.josa(`\\frac{${n2}}{${d2}}`, '을를');

      const correct = `$${a} : ${b}$`;
      const wrongs = [
        `$${b} : ${a}$`,
        `$\\frac{${n1}}{${d1}} : \\frac{${n2}}{${d2}}$`,
        `$${a + 1} : ${b + 1}$`,
        `$${a + 2} : ${b + 1}$`,
        `$${n1} : ${n2}$`,
        `$${d1} : ${d2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `피자 한 판을 ${name1}${H.josa(name1, '과와')} ${name2}${H.josa(name2, '이가')} 나누어 먹었습니다. ${name1}${H.josa(name1, '과와')} ${name2}${H.josa(name2, '이가')} 먹은 피자의 양의 비를 간단한 자연수의 비로 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawRatioGeoSceneE222H',
          input: {
            mode: 'kidsTalk',
            kids: [
              { name: name1, role: 'girl', text: [`난 피자 한 판의`, `${d1}분의 ${n1}${j1} 먹었어.`] },
              { name: name2, role: 'boy', text: [`난 피자 한 판의`, `${d2}분의 ${n2}${j2} 먹었어.`] }
            ],
            // pizza 그림 제거(분수와 안 맞음)
          }
        },
        choices,
        answer,
        solution: `${name1}${H.josa(name1, '과와')} ${name2}${H.josa(name2, '이가')} 먹은 피자의 양의 비는 $\\frac{${n1}}{${d1}} : \\frac{${n2}}{${d2}}$이고, 전항과 후항에 $${L}$${H.josa(L, '을를')} 곱하여 간단히 하면 $${a} : ${b}$이다.`
      };
    }
  });

  // 묶음 19 (문항 40, 41) - 3단계
  T.push({
    id: 'w62515',
    name: '대분수와 소수의 비를 간단한 자연수의 비로 나타내는 과정',
    pages: [40, 41],
    level: 3,
    gen(R) {
      // w r/d (d는 2 또는 5) : dec (소수 한 자리)
      const cases = [];
      const gg = (u, v) => v ? gg(v, u % v) : u;
      for (let w = 1; w <= 3; w++) for (const [d, r] of [[2, 1], [5, 1], [5, 2], [5, 3], [5, 4]]) for (let decNum = 11; decNum <= 39; decNum++) {
        if (decNum % 10 === 0) continue;
        const n1 = w * d + r, c1 = n1 * 10 / d, c2 = decNum, g = gg(c1, c2);
        if (c1 / g !== c2 / g) cases.push({ w, r, d, n1, decNum, c1, c2, g, a: c1 / g, b: c2 / g });
      }

      const item = R.pick(cases);
      const { w, r, d, n1, decNum, c1, c2, g, a, b } = item;
      const decStr = (decNum / 10).toFixed(1);
      const mode = R.int(0, 1);

      if (mode === 0) {
        // ㉠=10, ㉡=c2, ㉢=g, ㉣=a : b
        const correct = `$10$, $${c2}$, $${g}$, $${a} : ${b}$`;
        const wrongs = [
          `$10$, $${c2}$, $${g}$, $${b} : ${a}$`,
          `$${d}$, $${c2}$, $${g}$, $${a} : ${b}$`,
          `$10$, $${c1}$, $${g}$, $${a} : ${b}$`,
          `$10$, $${c2}$, $${g + 1}$, $${a} : ${b}$`,
          `$100$, $${c2}$, $${g}$, $${a} : ${b}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `$${w}\\frac{${r}}{${d}} : ${decStr}$${H.josa(decStr, '을를')} 간단한 자연수의 비로 나타내려고 합니다. ㉠, ㉡, ㉢과 마지막 비 ㉣에 알맞은 것을 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawFracBoxE166H',
            input: {
              mode: 'eqLines',
              boxed: true,
              align: 'left',
              lines: [
                `${w} ${r}/${d} : ${decStr} = ${n1}/${d} : ${decNum}/10`,
                `= ( ${n1}/${d} × 10 ) : ( ${decNum}/10 × [㉠] )`,
                `= ${c1} : [㉡]`,
                `= ( ${c1} ÷ ${g} ) : ( [㉡] ÷ [㉢] )`,
                `= [㉣]`
              ]
            }
          },
          choices,
          answer,
          solution: `전항과 후항에 각각 $10$을 곱하면 $${c1} : ${c2}$가 되고, 다시 최대공약수인 $${g}$${H.josa(g, '으로')} 나누면 $${a} : ${b}$가 된다.`
        };
      } else {
        // ㉠=10, ㉡=c1, ㉢=g, ㉣=a : b
        const correct = `$10$, $${c1}$, $${g}$, $${a} : ${b}$`;
        const wrongs = [
          `$10$, $${c1}$, $${g}$, $${b} : ${a}$`,
          `$${d}$, $${c1}$, $${g}$, $${a} : ${b}$`,
          `$10$, $${c2}$, $${g}$, $${a} : ${b}$`,
          `$10$, $${c1}$, $${g + 1}$, $${a} : ${b}$`,
          `$100$, $${c1}$, $${g}$, $${a} : ${b}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `$${w}\\frac{${r}}{${d}} : ${decStr}$${H.josa(decStr, '을를')} 간단한 자연수의 비로 나타내려고 합니다. ㉠, ㉡, ㉢과 마지막 비 ㉣에 알맞은 것을 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawFracBoxE166H',
            input: {
              mode: 'eqLines',
              boxed: true,
              align: 'left',
              lines: [
                `${w} ${r}/${d} : ${decStr} = ${n1}/${d} : ${decNum}/10`,
                `= ( ${n1}/${d} × 10 ) : ( ${decNum}/10 × [㉠] )`,
                `= [㉡] : ${c2}`,
                `= ( [㉡] ÷ ${g} ) : ( ${c2} ÷ [㉢] )`,
                `= [㉣]`
              ]
            }
          },
          choices,
          answer,
          solution: `전항과 후항에 각각 $10$을 곱하면 $${c1} : ${c2}$가 되고, 다시 최대공약수인 $${g}$${H.josa(g, '으로')} 나누면 $${a} : ${b}$가 된다.`
        };
      }
    }
  });

  // 묶음 20 (문항 42, 43) - 1단계
  T.push({
    id: 'w62516',
    name: '비의 전항과 후항 찾기',
    pages: [42, 43],
    level: 1,
    gen(R) {
      const a = R.int(2, 25);
      let b = R.int(2, 25);
      while (b === a) b = R.int(2, 25);

      const correct = `$${a}$, $${b}$`;
      const wrongs = [
        `$${b}$, $${a}$`,
        `$${a}$, $${a + b}$`,
        `$${a + b}$, $${b}$`,
        `$${a + 1}$, $${b}$`,
        `$${a}$, $${b + 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `다음 비를 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawRatioBoxE222H',
          input: {
            mode: 'box',
            lines: [`${a} : ${b}`],
            footer: `전항 [㉠] , 후항 [㉡]`
          }
        },
        choices,
        answer,
        solution: `비 $${a} : ${b}$에서 기호 $:$의 앞에 있는 $${a}$${H.josa(a, '이가')} 전항이고, 뒤에 있는 $${b}$${H.josa(b, '이가')} 후항이다.`
      };
    }
  });

  // 묶음 21 (문항 44) - 2단계
  T.push({
    id: 'w62517',
    name: '비의 성질로 비례식 완성하기 (곱하는 수와 후항 구하기)',
    pages: [44],
    level: 2,
    gen(R) {
      const pairs = [
        [7, 6], [3, 5], [4, 7], [5, 8], [7, 9], [4, 9], [5, 6], [8, 7],
        [9, 5], [6, 7], [5, 9], [8, 9], [3, 7], [7, 4], [9, 8]
      ];
      const [a, b] = R.pick(pairs);
      const k = R.int(2, 9);
      const c = a * k, d = b * k;

      const correct = `$${k}$, $${k}$, $${d}$`;
      const wrongs = [
        `$${k}$, $${k}$, $${c}$`,
        `$${k}$, $${d}$, $${k}$`,
        `$${b}$, $${b}$, $${d}$`,
        `$${k + 1}$, $${k + 1}$, $${b * (k + 1)}$`,
        `$${k}$, $${k}$, $${d + b}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `비의 성질을 이용하여 비례식을 나타내었습니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawRatioFlowE222H',
          input: {
            mode: 'arrows',
            left: `${a} : ${b}`,
            right: `${c} : [㉢]`,
            topOp: `× [㉠]`,
            botOp: `× [㉡]`,
            eqSign: true
          }
        },
        choices,
        answer,
        solution: `전항 $${a}$에 $${k}$${H.josa(k, '을를')} 곱하여 $${c}$${H.josa(c, '이가')} 되었으므로 후항 $${b}$에도 $${k}$${H.josa(k, '을를')} 곱하면 $${d}$${H.josa(d, '이가')} 된다. 따라서 ㉠은 $${k}$, ㉡은 $${k}$, ㉢은 $${d}$이다.`
      };
    }
  });

  // 묶음 22 (문항 45) - 2단계
  T.push({
    id: 'w62518',
    name: '비례식에서 전항과 후항에 곱한 수 구하기',
    pages: [45],
    level: 2,
    gen(R) {
      const pairs = [
        [3, 8], [2, 5], [4, 7], [5, 9], [3, 7], [4, 9], [5, 8], [7, 9],
        [6, 7], [7, 8], [8, 9], [5, 6], [7, 5], [9, 4], [8, 5]
      ];
      const [a, b] = R.pick(pairs);
      const k = R.int(2, 9);
      const c = a * k, d = b * k;

      return {
        question: `그림을 보고 □ 안에 공통으로 들어갈 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawRatioFlowE222H',
          input: {
            mode: 'arrows',
            left: `${a} : ${b}`,
            right: `${c} : ${d}`,
            topOp: `× [□]`,
            botOp: `× [□]`,
            eqSign: true
          }
        },
        answer: k,
        solution: `$${a} \\times ${k} = ${c}$, $${b} \\times ${k} = ${d}$이므로 □ 안에 공통으로 들어갈 수는 $${k}$이다.`
      };
    }
  });

  // 묶음 25 (문항 48, 49) - 4단계
  T.push({
    id: 'w62519',
    name: '두 건물의 높이의 비를 나타낸 두 친구의 생각과 이유',
    pages: [48, 49],
    level: 4,
    gen(R) {
      const pairs = [
        [3, 5], [2, 3], [3, 4], [4, 5], [2, 5], [3, 7], [4, 7], [5, 7], [5, 8]
      ];
      const [a, b] = R.pick(pairs);
      const k = R.int(3, 9);
      const h1 = a * k, h2 = b * k;

      const namesPool = [
        ['효우', '지아'], ['준호', '민성'], ['서준', '하윤'], ['도윤', '서연'], ['시우', '지우']
      ];
      const [name1, name2] = R.pick(namesPool);

      const j30 = H.josa(h2, '으로');
      const jB = H.josa(b, '이다') === '이다' ? '이야' : '야';

      const correct = `맞습니다, $${h1} : ${h2}$, $${k}$, $${a} : ${b}$`;
      const wrongs = [
        `맞습니다, $${h2} : ${h1}$, $${k}$, $${b} : ${a}$`,
        `틀립니다, $${h1} : ${h2}$, $${k}$, $${a} : ${b}$`,
        `맞습니다, $${h1} : ${h2}$, $${a}$, $${k} : ${b}$`,
        `틀립니다, $${h2} : ${h1}$, $${b}$, $${a} : ${b}$`,
        `맞습니다, $${h1} : ${h2}$, $${k + 1}$, $${a} : ${b}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `건물을 보며 대화하는 두 친구의 생각이 맞는지 판단하고, ㉠, ㉡, ㉢, ㉣에 알맞은 말이나 비, 수를 차례로 짝 지은 것을 고르세요.\n· ${name1}${H.josa(name1, '과와')} ${name2}의 생각이 모두 ( ㉠ ).\n· ${name1}${H.josa(name1, '은는')} 가 건물과 나 건물의 높이를 비교하여 ( ㉡ )으로 나타낸 것이고, ${name2}${H.josa(name2, '은는')} 비의 성질을 이용하여 전항과 후항을 각각 ( ㉢ )${H.josa(k, '으로')} 나누어 ( ㉣ )${H.josa(b, '으로')} 나타낸 것입니다.`,
        figure: {
          tool: 'drawBuildingsRatioW625',
          input: {
            h1,
            h2,
            name1,
            text1: `높이의 비는 ${h1} : ${h2}${H.josa(h2, '이다') === '이다' ? '이야' : '야'}.`,
            name2,
            text2: `높이의 비는 ${a} : ${b}${jB}.`
          }
        },
        choices,
        answer,
        solution: `가 건물과 나 건물의 높이의 비는 $${h1} : ${h2}$이고, 비의 성질을 이용하여 전항과 후항을 각각 $${k}$${H.josa(k, '으로')} 나누면 $${a} : ${b}$가 되므로 두 친구의 생각이 모두 맞다.`
      };
    }
  });

  // 묶음 27, 28 통합 (문항 52, 53) - 3단계
  T.push({
    id: 'w62520',
    name: '소수와 자연수의 비를 간단한 자연수의 비로 나타내기 (화살표 도식)',
    pages: [52, 53],
    level: 3,
    gen(R) {
      const a = R.pick([1, 3, 7, 9]);
      let b = R.int(2, 19);
      while ((function g(u, v) { return v ? g(v, u % v) : u; })(a, 10 * b) !== 1) b = R.int(2, 19);
      const decStr = `0.${a}`;
      const ansB = b * 10;

      const correct = `$10$, $${ansB}$, $10$`;
      const wrongs = [
        `$10$, $${b}$, $10$`,
        `$100$, $${ansB * 10}$, $100$`,
        `$${ansB}$, $10$, $${ansB}$`,
        `$10$, $${ansB + 10}$, $10$`,
        `$${a}$, $${ansB}$, $${a}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `다음 비를 간단한 자연수의 비로 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawRatioFlowE222H',
          input: {
            mode: 'arrows',
            pill: true,
            left: `${decStr} : ${b}`,
            right: `${a} : [㉡]`,
            topOp: `× [㉠]`,
            botOp: `× [㉢]`,
            colors: ['초록', '파랑']
          }
        },
        choices,
        answer,
        solution: `$${decStr} : ${b}$의 전항과 후항에 각각 $10$을 곱하면 $${a} : ${ansB}$가 되므로 ㉠은 $10$, ㉡은 $${ansB}$, ㉢은 $10$이다.`
      };
    }
  });

  // 묶음 29, 30 통합 (문항 54, 55) - 4단계
  T.push({
    id: 'w62521',
    name: '단위분수의 비를 간단한 자연수의 비로 나타내기 (화살표 도식)',
    pages: [54, 55],
    level: 4,
    gen(R) {
      const denPairs = [];
      for (let x = 2; x <= 12; x++) for (let y = 2; y <= 12; y++) { const gg = (u, v) => v ? gg(v, u % v) : u; if (x !== y && gg(x, y) === 1) denPairs.push([x, y]); }
      const [a, b] = R.pick(denPairs);
      const L = a * b; // 서로소인 두 수의 곱

      const correct = `$${L}$, $${b}$`;
      const wrongs = [
        `$${L}$, $${a}$`,
        `$${b}$, $${L}$`,
        `$${a + b}$, $${b}$`,
        `$${L * 2}$, $${b * 2}$`,
        `$${L}$, $${b + 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `다음 비를 간단한 자연수의 비로 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawRatioFlowE222H',
          input: {
            mode: 'arrows',
            pill: true,
            left: `1/${a} : 1/${b}`,
            right: `[㉡] : ${a}`,
            topOp: `× [㉠]`,
            colors: ['초록', '파랑']
          }
        },
        choices,
        answer,
        solution: `$\\frac{1}{${a}} : \\frac{1}{${b}}$의 전항과 후항에 분모의 최소공배수인 $${L}$${H.josa(L, '을를')} 곱하면 $${b} : ${a}$가 된다. 따라서 ㉠은 $${L}$, ㉡은 $${b}$이다.`
      };
    }
  });

  return {
    unit: 'w625',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return FIXQ(H.norm(t.gen(H.rng(seed))));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w625',e)}}
