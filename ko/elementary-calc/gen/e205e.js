// ---- e205e
if(!CALLS['e205e']){CALLS['e205e']=1;try{
/**
 * drawCrossMulGridE205e(input)
 * 가로·세로 화살표가 있는 2×2 곱셈 격자표를 그린다.
 * 필드:
 *   - cells: [[a, b], [c, d]] (색칠된 2×2 숫자 칸)
 *   - right: [r0, r1] (오른쪽 결과 칸 2개, 예: ['㉠', '㉡'])
 *   - bottom: [b0, b1] (아래쪽 결과 칸 2개, 예: ['㉢', '㉣'])
 * 예시: { "cells": [[2, 8], [6, 9]], "right": ["㉠", "㉡"], "bottom": ["㉢", "㉣"] }
 */
function drawCrossMulGridE205e(input) {
  const cells = input.cells || [[2, 8], [6, 9]];
  const right = input.right || ['㉠', '㉡'];
  const bottom = input.bottom || ['㉢', '㉣'];
  const W = 250, H = 220;
  const x0 = 64, y0 = 50, cw = 54, ch = 48;
  const out = [];
  out.push('<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">');

  // 위쪽 가로 화살표와 × 원
  const ax1 = x0 + 6, ax2 = x0 + cw * 2 - 4, ay = 24, acx = (ax1 + ax2) / 2;
  out.push('<line x1="' + ax1 + '" y1="' + ay + '" x2="' + (ax2 - 10) + '" y2="' + ay + '" stroke="#ED764B" stroke-width="5" stroke-linecap="round"/>');
  out.push('<polygon points="' + ax2 + ',' + ay + ' ' + (ax2 - 14) + ',' + (ay - 8) + ' ' + (ax2 - 14) + ',' + (ay + 8) + '" fill="#ED764B"/>');
  out.push('<circle cx="' + acx + '" cy="' + ay + '" r="13" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>');
  out.push('<text x="' + acx + '" y="' + (ay + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">×</text>');

  // 왼쪽 세로 화살표와 × 원
  const vx = 32, vy1 = y0 + 6, vy2 = y0 + ch * 2 - 4, vcy = (vy1 + vy2) / 2;
  out.push('<line x1="' + vx + '" y1="' + vy1 + '" x2="' + vx + '" y2="' + (vy2 - 10) + '" stroke="#ED764B" stroke-width="5" stroke-linecap="round"/>');
  out.push('<polygon points="' + vx + ',' + vy2 + ' ' + (vx - 8) + ',' + (vy2 - 14) + ' ' + (vx + 8) + ',' + (vy2 - 14) + '" fill="#ED764B"/>');
  out.push('<circle cx="' + vx + '" cy="' + vcy + '" r="13" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>');
  out.push('<text x="' + vx + '" y="' + (vcy + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">×</text>');

  // 2×2 숫자 칸
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const rx = x0 + c * cw, ry = y0 + r * ch;
      out.push('<rect x="' + rx + '" y="' + ry + '" width="' + cw + '" height="' + ch + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>');
      out.push('<text x="' + (rx + cw / 2) + '" y="' + (ry + ch / 2 + 7) + '" text-anchor="middle" font-size="20" font-weight="bold" fill="#1B3A5B">' + cells[r][c] + '</text>');
    }
  }

  // 오른쪽 빈칸 2개
  for (let r = 0; r < 2; r++) {
    const rx = x0 + 2 * cw, ry = y0 + r * ch;
    const val = String(right[r] !== undefined ? right[r] : '');
    out.push('<rect x="' + rx + '" y="' + ry + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>');
    if (val && val !== '□') {
      out.push('<text x="' + (rx + cw / 2) + '" y="' + (ry + ch / 2 + 7) + '" text-anchor="middle" font-size="19" font-weight="bold" fill="#E2553A">' + val + '</text>');
    }
  }

  // 아래쪽 빈칸 2개
  for (let c = 0; c < 2; c++) {
    const rx = x0 + c * cw, ry = y0 + 2 * ch;
    const val = String(bottom[c] !== undefined ? bottom[c] : '');
    out.push('<rect x="' + rx + '" y="' + ry + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>');
    if (val && val !== '□') {
      out.push('<text x="' + (rx + cw / 2) + '" y="' + (ry + ch / 2 + 7) + '" text-anchor="middle" font-size="19" font-weight="bold" fill="#E2553A">' + val + '</text>');
    }
  }

  out.push('</svg>');
  return out.join('');
}

const NEW_TOOLS = {
  drawCrossMulGridE205e: drawCrossMulGridE205e
};

REGISTER((function (H) {
  const T = [];

  // e205e01: 곱셈구구 종합 - 곱하는 수나 곱해지는 수 구하기 (1, 3쪽)
  T.push({
    id: 'e205e01',
    name: '곱셈구구에서 □ 안에 알맞은 수 구하기',
    pages: [1, 3],
    level: 1,
    gen(R) {
      const blankPos = R.int(0, 1); // 0: □ × b = c, 1: a × □ = c
      let a, b;
      if (R.int(1, 7) === 1) {
        if (blankPos === 0) {
          a = 0;
          b = R.int(1, 9);
        } else {
          a = R.int(1, 9);
          b = 0;
        }
      } else {
        a = R.int(1, 9);
        b = R.int(1, 9);
      }
      const c = a * b;
      const eqStr = blankPos === 0
        ? '□ $\\times ' + b + ' = ' + c + '$'
        : '$' + a + ' \\times$ □ $= ' + c + '$';
      const ans = blankPos === 0 ? a : b;
      const known = blankPos === 0 ? b : a;
      const question = '□ 안에 알맞은 수를 쓰세요.\n' + eqStr;
      const solution = '$' + a + ' \\times ' + b + ' = ' + c + '$이므로 □ 안에 알맞은 수는 $' + ans + '$이다.';
      return { question, answer: ans, solution };
    }
  });

  // e205e02: 가로·세로 곱셈 격자 빈칸 채우기 (2쪽)
  T.push({
    id: 'e205e02',
    name: '가로·세로 곱셈표의 빈칸 채우기',
    pages: [2],
    level: 2,
    gen(R) {
      let a = R.int(1, 9);
      let b = R.int(1, 9);
      let c = R.int(1, 9);
      let d = R.int(1, 9);
      if (R.int(1, 4) === 1) {
        const zPos = R.int(0, 3);
        if (zPos === 0) a = 0;
        else if (zPos === 1) b = 0;
        else if (zPos === 2) c = 0;
        else d = 0;
      }
      const r1 = a * b;
      const r2 = c * d;
      const b1 = a * c;
      const b2 = b * d;

      const figure = {
        tool: 'drawCrossMulGridE205e',
        input: {
          cells: [[a, b], [c, d]],
          right: ['㉠', '㉡'],
          bottom: ['㉢', '㉣']
        }
      };

      const fmt = (x, y, z, w) => '$' + x + '$, $' + y + '$, $' + z + '$, $' + w + '$';
      const correct = fmt(r1, r2, b1, b2);
      const wrongs = [
        fmt(r1, r2, b2, b1),
        fmt(r2, r1, b1, b2),
        fmt(a + b, c + d, a + c, b + d),
        fmt(r1 + a, r2, b1, b2),
        fmt(r1, r2 + c, b1, b2),
        fmt(r1, r2, b1 + c, b2),
        fmt(r1, r2, b1, b2 + d),
        fmt(b1, b2, r1, r2)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '빈칸 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = '가로로 곱하면 ㉠ $= ' + a + ' \\times ' + b + ' = ' + r1 + '$, ㉡ $= ' + c + ' \\times ' + d + ' = ' + r2 + '$이고, 세로로 곱하면 ㉢ $= ' + a + ' \\times ' + c + ' = ' + b1 + '$, ㉣ $= ' + b + ' \\times ' + d + ' = ' + b2 + '$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // e205e03: 두 곱셈구구의 곱의 크기 비교하기 (4쪽)
  T.push({
    id: 'e205e03',
    name: '곱의 크기 비교하기',
    pages: [4],
    level: 2,
    gen(R) {
      const equalPairs = [
        [[3, 4], [6, 2]],
        [[3, 4], [2, 6]],
        [[4, 3], [6, 2]],
        [[6, 4], [3, 8]],
        [[4, 6], [8, 3]],
        [[4, 4], [8, 2]],
        [[4, 4], [2, 8]],
        [[3, 6], [9, 2]],
        [[6, 3], [2, 9]],
        [[6, 6], [4, 9]],
        [[6, 6], [9, 4]],
        [[2, 4], [1, 8]],
        [[3, 3], [9, 1]]
      ];

      let a, b, c, d;
      const mode = R.int(1, 4);
      if (mode === 1) {
        const pair = R.pick(equalPairs);
        if (R.int(0, 1) === 0) {
          a = pair[0][0]; b = pair[0][1]; c = pair[1][0]; d = pair[1][1];
        } else {
          a = pair[1][0]; b = pair[1][1]; c = pair[0][0]; d = pair[0][1];
        }
      } else {
        a = R.int(2, 9);
        b = R.int(1, 9);
        c = R.int(2, 9);
        d = R.int(1, 9);
        if (a === c && b === d) {
          d = d < 9 ? d + 1 : d - 1;
        }
      }

      const p1 = a * b;
      const p2 = c * d;
      const sign = p1 > p2 ? '>' : (p1 < p2 ? '<' : '=');

      // 오답 보기용 두 식을 더 만들어 총 2문제(㉠, ㉡)로 5지선다 구성
      let a2, b2, c2, d2;
      const pair2 = R.pick(equalPairs);
      if (R.int(1, 3) === 1) {
        a2 = pair2[0][0]; b2 = pair2[0][1]; c2 = pair2[1][0]; d2 = pair2[1][1];
      } else {
        a2 = R.int(2, 9);
        b2 = R.int(2, 9);
        c2 = R.int(2, 9);
        d2 = R.int(2, 9);
        if (a2 === c2 && b2 === d2) d2 = d2 < 9 ? d2 + 1 : d2 - 1;
      }
      const q1 = a2 * b2;
      const q2 = c2 * d2;
      const sign2 = q1 > q2 ? '>' : (q1 < q2 ? '<' : '=');

      const figure = {
        tool: 'drawMulDiagramE48H',
        input: {
          mode: 'compareCircle',
          left: a + ' × ' + b,
          right: c + ' × ' + d,
          blank: '㉠'
        }
      };

      const allSigns = ['>', '=', '<'];
      const fmt = (s1, s2) => '㉠ $' + s1 + '$, ㉡ $' + s2 + '$';
      const correct = fmt(sign, sign2);
      const wrongs = [];
      for (const s1 of allSigns) {
        for (const s2 of allSigns) {
          const cand = fmt(s1, s2);
          if (cand !== correct) wrongs.push(cand);
        }
      }

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '곱의 크기를 비교하여 ㉠, ㉡에 알맞은 기호를 차례로 짝 지은 것을 고르세요.\n(1) $' + a + ' \\times ' + b + '$ ㉠ $' + c + ' \\times ' + d + '$\n(2) $' + a2 + ' \\times ' + b2 + '$ ㉡ $' + c2 + ' \\times ' + d2 + '$';
      const solution = '(1) $' + a + ' \\times ' + b + ' = ' + p1 + '$, $' + c + ' \\times ' + d + ' = ' + p2 + '$이므로 ㉠에는 $' + sign + '$가 알맞다. (2) $' + a2 + ' \\times ' + b2 + ' = ' + q1 + '$, $' + c2 + ' \\times ' + d2 + ' = ' + q2 + '$이므로 ㉡에는 $' + sign2 + '$가 알맞다.';
      return { question, choices, answer, solution };
    }
  });

  return {
    unit: 'e205e',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e205e',e)}}
