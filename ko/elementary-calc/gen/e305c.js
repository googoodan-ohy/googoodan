// ---- e305c
if(!CALLS['e305c']){CALLS['e305c']=1;try{
/**
 * drawMulTable2x2e305c(input) : 가로·세로 곱셈 화살표가 있는 2×2 수의 곱셈 표를 그린다.
 * - 필드:
 *   - cells: [[a11, a12], [a21, a22]] (2×2 입력 수)
 *   - right: [r1, r2] (오른쪽 가로 곱 빈칸/수)
 *   - bottom: [b1, b2] (아래쪽 세로 곱 빈칸/수)
 * - 예시: { "cells": [[27, 46], [35, 22]], "right": ["㉠", "㉡"], "bottom": ["㉢", "㉣"] }
 */
function drawMulTable2x2e305c(input) {
  const cells = input.cells || [[27, 46], [35, 22]];
  const right = input.right || ['㉠', '㉡'];
  const bottom = input.bottom || ['㉢', '㉣'];
  const W = 280, H = 205;
  const x0 = 54, y0 = 42, cw = 68, ch = 44;

  function esc(v) {
    return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function isBlank(v) {
    const s = String(v);
    return s === '□' || /^[㉠-㉭]$/.test(s);
  }
  function drawCellContent(cx, cy, val, isRes) {
    const s = String(val);
    if (isBlank(s)) {
      const bw = 32, bh = 28;
      let out = '<rect x="' + (cx - bw / 2) + '" y="' + (cy - bh / 2) + '" width="' + bw + '" height="' + bh + '" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
      if (s !== '□') {
        out += '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">' + esc(s) + '</text>';
      }
      return out;
    }
    return '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="' + (isRes ? 'normal' : 'bold') + '" fill="#1B3A5B">' + esc(s) + '</text>';
  }

  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // 상단 가로 화살표 및 × 기호
  const hArrowX1 = x0 + 10, hArrowX2 = x0 + cw * 2 - 12, hArrowY = 20, hMidX = x0 + cw;
  svg += '<line x1="' + hArrowX1 + '" y1="' + hArrowY + '" x2="' + (hArrowX2 - 8) + '" y2="' + hArrowY + '" stroke="#ED764B" stroke-width="4" stroke-linecap="round"/>';
  svg += '<polygon points="' + hArrowX2 + ',' + hArrowY + ' ' + (hArrowX2 - 12) + ',' + (hArrowY - 7) + ' ' + (hArrowX2 - 12) + ',' + (hArrowY + 7) + '" fill="#ED764B"/>';
  svg += '<circle cx="' + hMidX + '" cy="' + hArrowY + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  svg += '<text x="' + hMidX + '" y="' + (hArrowY + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">×</text>';

  // 좌측 세로 화살표 및 × 기호
  const vArrowY1 = y0 + 8, vArrowY2 = y0 + ch * 2 - 8, vArrowX = 26, vMidY = y0 + ch;
  svg += '<line x1="' + vArrowX + '" y1="' + vArrowY1 + '" x2="' + vArrowX + '" y2="' + (vArrowY2 - 8) + '" stroke="#ED764B" stroke-width="4" stroke-linecap="round"/>';
  svg += '<polygon points="' + vArrowX + ',' + vArrowY2 + ' ' + (vArrowX - 7) + ',' + (vArrowY2 - 12) + ' ' + (vArrowX + 7) + ',' + (vArrowY2 - 12) + '" fill="#ED764B"/>';
  svg += '<circle cx="' + vArrowX + '" cy="' + vMidY + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  svg += '<text x="' + vArrowX + '" y="' + (vMidY + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">×</text>';

  // 2×2 수 칸
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const x = x0 + c * cw, y = y0 + r * ch;
      svg += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
      svg += drawCellContent(x + cw / 2, y + ch / 2, cells[r][c], false);
    }
  }

  // 오른쪽 결과 2칸
  for (let r = 0; r < 2; r++) {
    const x = x0 + 2 * cw, y = y0 + r * ch;
    svg += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
    svg += drawCellContent(x + cw / 2, y + ch / 2, right[r], true);
  }

  // 아래쪽 결과 2칸
  for (let c = 0; c < 2; c++) {
    const x = x0 + c * cw, y = y0 + 2 * ch;
    svg += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
    svg += drawCellContent(x + cw / 2, y + ch / 2, bottom[c], true);
  }

  svg += '</svg>';
  return svg;
}

/**
 * drawMulWheel6e305c(input) : 중심에 곱하는 식(×수)이 있고 안쪽 6칸의 수와 바깥쪽 6칸의 곱을 나타내는 원형 판을 그린다.
 * - 필드:
 *   - center: 가운데 문자열 (예: '× 24')
 *   - inner: 길이 6의 안쪽 수 배열 (시계 방향: 11시, 1시, 3시, 5시, 7시, 9시)
 *   - outer: 길이 6의 바깥쪽 수 또는 빈칸 기호 배열
 * - 예시: { "center": "× 24", "inner": [53, 77, 36, 68, 94, 82], "outer": [1272, "㉠", 864, "㉡", 2256, 1968] }
 */
function drawMulWheel6e305c(input) {
  const center = input.center || '× 24';
  const inner = input.inner || [53, 77, 36, 68, 94, 82];
  const outer = input.outer || [1272, '㉠', 864, '㉡', 2256, 1968];
  const W = 270, H = 270;
  const cx = 135, cy = 135;
  const r1 = 33, r2 = 68, r3 = 116;

  function esc(v) {
    return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function isBlank(v) {
    const s = String(v);
    return s === '□' || /^[㉠-㉭]$/.test(s);
  }

  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // 바깥 원, 중간 원, 중심 원
  svg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r3 + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
  svg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r2 + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>';

  // 6등분 경계선 (-90°, -30°, 30°, 90°, 150°, 210°)
  for (let i = 0; i < 6; i++) {
    const deg = -90 + i * 60;
    const rad = deg * Math.PI / 180;
    const x1 = cx + r1 * Math.cos(rad);
    const y1 = cy + r1 * Math.sin(rad);
    const x2 = cx + r3 * Math.cos(rad);
    const y2 = cy + r3 * Math.sin(rad);
    svg += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#176E5C" stroke-width="1.5"/>';
  }

  svg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1 + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>';
  svg += '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">' + esc(center) + '</text>';

  // 6개 구역의 중심 각도: -120°(11시), -60°(1시), 0°(3시), 60°(5시), 120°(7시), 180°(9시)
  const sectorAngles = [-120, -60, 0, 60, 120, 180];
  const rMidIn = (r1 + r2) / 2;
  const rMidOut = (r2 + r3) / 2;

  for (let i = 0; i < 6; i++) {
    const rad = sectorAngles[i] * Math.PI / 180;
    const ix = cx + rMidIn * Math.cos(rad);
    const iy = cy + rMidIn * Math.sin(rad);
    svg += '<text x="' + ix.toFixed(1) + '" y="' + (iy + 6).toFixed(1) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">' + esc(inner[i]) + '</text>';

    const ox = cx + rMidOut * Math.cos(rad);
    const oy = cy + rMidOut * Math.sin(rad);
    const ov = String(outer[i]);
    if (isBlank(ov)) {
      const bw = 28, bh = 26;
      svg += '<rect x="' + (ox - bw / 2).toFixed(1) + '" y="' + (oy - bh / 2).toFixed(1) + '" width="' + bw + '" height="' + bh + '" rx="4" fill="#D9F0E9" stroke="#E2553A" stroke-width="1.8"/>';
      if (ov !== '□') {
        svg += '<text x="' + ox.toFixed(1) + '" y="' + (oy + 6).toFixed(1) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">' + esc(ov) + '</text>';
      }
    } else {
      svg += '<text x="' + ox.toFixed(1) + '" y="' + (oy + 6).toFixed(1) + '" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">' + esc(ov) + '</text>';
    }
  }

  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawMulTable2x2e305c: drawMulTable2x2e305c,
  drawMulWheel6e305c: drawMulWheel6e305c
};

REGISTER((function (H) {
  const T = [];

  // 올림 횟수 계산 도우미: (몇십몇)×(몇십몇)에서 부분곱 및 덧셈 과정의 올림 여부 판별
  function countCarries(a, b) {
    const a1 = Math.floor(a / 10), a0 = a % 10;
    const b1 = Math.floor(b / 10), b0 = b % 10;
    const c1 = Math.floor((a0 * b0) / 10) > 0 ? 1 : 0;
    const c2 = Math.floor((a1 * b0 + Math.floor((a0 * b0) / 10)) / 10) > 0 ? 1 : 0;
    const c3 = Math.floor((a0 * b1) / 10) > 0 ? 1 : 0;
    const c4 = Math.floor((a1 * b1 + Math.floor((a0 * b1) / 10)) / 10) > 0 ? 1 : 0;
    const p1 = a * b0;
    const p2 = a * b1;
    const addTens = (Math.floor(p1 / 10) % 10) + (p2 % 10) >= 10 ? 1 : 0;
    const addHunds = Math.floor(p1 / 100) + (Math.floor(p2 / 10) % 10) + addTens >= 10 ? 1 : 0;
    return {
      firstPartCarry: (c1 + c2) > 0,
      secondPartCarry: (c3 + c4) > 0,
      totalCarries: c1 + c2 + c3 + c4 + addTens + addHunds,
      p1: p1,
      p20: p2 * 10
    };
  }

  // e305c01: 1쪽 - 올림이 한 번 있는 (몇십몇)×(몇십몇) 세로셈
  T.push({
    id: 'e305c01',
    name: '올림이 한 번 있는 (몇십몇)×(몇십몇) 세로셈',
    pages: [1],
    level: 1,
    gen(R) {
      let a = 13, b = 27;
      for (let tries = 0; tries < 200; tries++) {
        const ca = R.int(12, 54);
        const cb = R.int(12, 34);
        if (ca % 10 === 0 || cb % 10 === 0) continue;
        const info = countCarries(ca, cb);
        // 한 부분곱에만 올림이 있고 다른 부분곱은 올림이 없는 경우 (학습지 1쪽 범위: 13×27 ~ 52×18)
        if ((info.firstPartCarry && !info.secondPartCarry) || (!info.firstPartCarry && info.secondPartCarry)) {
          if (ca * cb < 1000) {
            a = ca;
            b = cb;
            break;
          }
        }
      }
      const ans = a * b;
      const b1 = Math.floor(b / 10), b0 = b % 10;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawMulVertE87H',
          input: {
            mode: 'single',
            a: [Math.floor(a / 10), a % 10],
            b: [b1, b0],
            boxed: true,
            rounded: true
          }
        },
        answer: ans,
        solution: '$' + a + ' \\times ' + b0 + ' = ' + (a * b0) + '$이고 $' + a + ' \\times ' + (b1 * 10) + ' = ' + (a * b1 * 10) + '$이므로 더하면 $' + (a * b0) + ' + ' + (a * b1 * 10) + ' = ' + ans + '$이다.'
      };
    }
  });

  // e305c02: 2쪽 - 올림이 한 번 있는 (몇십몇)×(몇십몇) 곱셈 표
  T.push({
    id: 'e305c02',
    name: '올림이 한 번 있는 (몇십몇)×(몇십몇) 화살표 표',
    pages: [2],
    level: 2,
    gen(R) {
      const multPool = [14, 15, 16, 17, 18, 23, 24, 26, 28, 32, 34, 36];
      const m = R.pick(multPool);
      const pool = [];
      for (let x = 12; x <= 52; x++) {
        if (x % 10 === 0) continue;
        const info = countCarries(x, m);
        if ((info.firstPartCarry && !info.secondPartCarry) || (!info.firstPartCarry && info.secondPartCarry)) {
          pool.push(x);
        }
      }
      while (pool.length < 6) {
        const fb = R.int(12, 52);
        if (fb % 10 !== 0 && !pool.includes(fb)) pool.push(fb);
      }
      const nums = R.sample(pool, 4).sort((x, y) => x - y);
      const idxs = R.sample([0, 1, 2, 3], 2).sort((x, y) => x - y);
      const k1 = idxs[0], k2 = idxs[1];
      const v1 = nums[k1] * m, v2 = nums[k2] * m;

      const rows = nums.map((n, idx) => {
        if (idx === k1) return [n, '㉠'];
        if (idx === k2) return [n, '㉡'];
        return [n, n * m];
      });

      const correct = '㉠ ' + v1 + ', ㉡ ' + v2;
      const m1 = Math.floor(m / 10), m0 = m % 10;
      const err1 = nums[k1] * m0 + nums[k1] * m1;
      const err2 = nums[k2] * m0 + nums[k2] * m1;
      const wrongs = [
        '㉠ ' + (v1 + 10) + ', ㉡ ' + v2,
        '㉠ ' + v1 + ', ㉡ ' + (v2 + 10),
        '㉠ ' + (v1 - 10) + ', ㉡ ' + (v2 + 10),
        '㉠ ' + v2 + ', ㉡ ' + v1,
        '㉠ ' + (v1 + 100) + ', ㉡ ' + (v2 - 10),
        '㉠ ' + err1 + ', ㉡ ' + err2
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '빈 곳에 알맞은 수를 써넣으려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDivFlowMatchE71H',
          input: {
            mode: 'tableOp',
            op: '× ' + m,
            rows: rows
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + nums[k1] + ' \\times ' + m + ' = ' + v1 + '$이므로 ㉠은 $' + v1 + '$이고, $' + nums[k2] + ' \\times ' + m + ' = ' + v2 + '$이므로 ㉡은 $' + v2 + '$이다.'
      };
    }
  });

  // e305c03: 3쪽 - 올림이 여러 번 있는 (몇십몇)×(몇십몇) 세로셈의 계산 원리 (부분곱 빈칸)
  T.push({
    id: 'e305c03',
    name: '올림이 여러 번 있는 (몇십몇)×(몇십몇) 계산 과정',
    pages: [3],
    level: 2,
    gen(R) {
      let a = 57, b = 23;
      for (let tries = 0; tries < 200; tries++) {
        const ca = R.int(24, 78);
        const cb = R.int(23, 59);
        if (ca % 10 <= 1 || cb % 10 <= 1) continue;
        const info = countCarries(ca, cb);
        if (info.firstPartCarry && info.secondPartCarry && info.p1 >= 100 && info.p20 >= 1000 && ca * cb >= 1000) {
          a = ca;
          b = cb;
          break;
        }
      }
      const b1 = Math.floor(b / 10), b0 = b % 10;
      const p1 = a * b0;
      const p20 = a * b1 * 10;
      const sum = a * b;

      const correct = '㉠ ' + p1 + ', ㉡ ' + p20 + ', ㉢ ' + sum;
      const p2NoZero = a * b1;
      const wrongs = [
        '㉠ ' + p1 + ', ㉡ ' + p2NoZero + ', ㉢ ' + (p1 + p2NoZero),
        '㉠ ' + (p1 + 10) + ', ㉡ ' + p20 + ', ㉢ ' + (sum + 10),
        '㉠ ' + p1 + ', ㉡ ' + (p20 + 100) + ', ㉢ ' + (sum + 100),
        '㉠ ' + p1 + ', ㉡ ' + p20 + ', ㉢ ' + (sum - 100),
        '㉠ ' + (p1 - 10) + ', ㉡ ' + p20 + ', ㉢ ' + (sum - 10)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '세로셈의 빈칸 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulVertE86H',
          input: {
            mode: 'partialBoxes',
            a: [Math.floor(a / 10), a % 10],
            b: [b1, b0],
            b1: '㉠',
            h1: a + ' × ' + b0,
            b2: '㉡',
            h2: a + ' × ' + (b1 * 10),
            b3: '㉢'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠은 $' + a + ' \\times ' + b0 + ' = ' + p1 + '$, ㉡은 $' + a + ' \\times ' + (b1 * 10) + ' = ' + p20 + '$, ㉢은 두 수를 더한 $' + p1 + ' + ' + p20 + ' = ' + sum + '$이다.'
      };
    }
  });

  // e305c04: 4쪽, 5쪽 - 올림이 여러 번 있는 (몇십몇)×(몇십몇) 세로셈
  T.push({
    id: 'e305c04',
    name: '올림이 여러 번 있는 (몇십몇)×(몇십몇) 세로셈',
    pages: [4, 5],
    level: 2,
    gen(R) {
      let a = 38, b = 74;
      for (let tries = 0; tries < 200; tries++) {
        const ca = R.int(15, 98);
        const cb = R.int(19, 92);
        if (ca % 10 === 0 || cb % 10 === 0) continue;
        const info = countCarries(ca, cb);
        if (info.firstPartCarry && info.secondPartCarry && info.totalCarries >= 3) {
          a = ca;
          b = cb;
          break;
        }
      }
      const ans = a * b;
      const b1 = Math.floor(b / 10), b0 = b % 10;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawMulVertE87H',
          input: {
            mode: 'single',
            a: [Math.floor(a / 10), a % 10],
            b: [b1, b0],
            boxed: true,
            rounded: true
          }
        },
        answer: ans,
        solution: '$' + a + ' \\times ' + b0 + ' = ' + (a * b0) + '$이고 $' + a + ' \\times ' + (b1 * 10) + ' = ' + (a * b1 * 10) + '$이므로 더하면 $' + (a * b0) + ' + ' + (a * b1 * 10) + ' = ' + ans + '$이다.'
      };
    }
  });

  // e305c05: 6쪽 - 올림이 여러 번 있는 (몇십몇)×(몇십몇) 곱셈 표
  T.push({
    id: 'e305c05',
    name: '올림이 여러 번 있는 (몇십몇)×(몇십몇) 화살표 표',
    pages: [6],
    level: 2,
    gen(R) {
      const multPool = [17, 25, 27, 33, 37, 42, 46, 56, 64];
      const m = R.pick(multPool);
      const pool = [];
      for (let x = 17; x <= 95; x++) {
        if (x % 10 === 0) continue;
        const info = countCarries(x, m);
        if (info.firstPartCarry && info.secondPartCarry) {
          pool.push(x);
        }
      }
      while (pool.length < 6) {
        const fb = R.int(23, 95);
        if (fb % 10 !== 0 && !pool.includes(fb)) pool.push(fb);
      }
      const nums = R.sample(pool, 4).sort((x, y) => x - y);
      const idxs = R.sample([0, 1, 2, 3], 2).sort((x, y) => x - y);
      const k1 = idxs[0], k2 = idxs[1];
      const v1 = nums[k1] * m, v2 = nums[k2] * m;

      const rows = nums.map((n, idx) => {
        if (idx === k1) return [n, '㉠'];
        if (idx === k2) return [n, '㉡'];
        return [n, n * m];
      });

      const correct = '㉠ ' + v1 + ', ㉡ ' + v2;
      const wrongs = [
        '㉠ ' + (v1 + 10) + ', ㉡ ' + v2,
        '㉠ ' + v1 + ', ㉡ ' + (v2 + 10),
        '㉠ ' + (v1 + 100) + ', ㉡ ' + (v2 - 100),
        '㉠ ' + v2 + ', ㉡ ' + v1,
        '㉠ ' + (v1 - 10) + ', ㉡ ' + (v2 + 10),
        '㉠ ' + (v1 + 100) + ', ㉡ ' + v2
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '빈 곳에 알맞은 수를 써넣으려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDivFlowMatchE71H',
          input: {
            mode: 'tableOp',
            op: '× ' + m,
            rows: rows
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + nums[k1] + ' \\times ' + m + ' = ' + v1 + '$이므로 ㉠은 $' + v1 + '$이고, $' + nums[k2] + ' \\times ' + m + ' = ' + v2 + '$이므로 ㉡은 $' + v2 + '$이다.'
      };
    }
  });

  // e305c06: 7쪽, 9쪽, 11쪽 - (몇십몇)×(몇십몇) 종합 세로셈
  T.push({
    id: 'e305c06',
    name: '(몇십몇)×(몇십몇) 종합 세로셈',
    pages: [7, 9, 11],
    level: 2,
    gen(R) {
      let a = R.int(14, 96);
      let b = R.int(12, 78);
      if (a % 10 === 0) a += R.int(1, 8);
      if (b % 10 === 0) b += R.int(1, 8);
      const ans = a * b;
      const b1 = Math.floor(b / 10), b0 = b % 10;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawMulVertE87H',
          input: {
            mode: 'single',
            a: [Math.floor(a / 10), a % 10],
            b: [b1, b0],
            boxed: true,
            rounded: true
          }
        },
        answer: ans,
        solution: '$' + a + ' \\times ' + b0 + ' = ' + (a * b0) + '$이고 $' + a + ' \\times ' + (b1 * 10) + ' = ' + (a * b1 * 10) + '$이므로 더하면 $' + (a * b0) + ' + ' + (a * b1 * 10) + ' = ' + ans + '$이다.'
      };
    }
  });

  // e305c07: 8쪽 - (몇십몇)×(몇십몇) 연산 상자 (화살표 기계)
  T.push({
    id: 'e305c07',
    name: '(몇십몇)×(몇십몇) 연산 기계',
    pages: [8],
    level: 2,
    gen(R) {
      let a = R.int(12, 97);
      let b = R.int(14, 84);
      if (a % 10 === 0) a += R.int(1, 7);
      if (b % 10 === 0) b += R.int(1, 7);
      const ans = a * b;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulDiagramE86H',
          input: {
            mode: 'machine',
            inp: a,
            op: '× ' + b,
            out: '□'
          }
        },
        answer: ans,
        solution: '$' + a + ' \\times ' + b + ' = ' + ans + '$이므로 □ 안에 알맞은 수는 $' + ans + '$이다.'
      };
    }
  });

  // e305c08: 10쪽 - (몇십몇)×(몇십몇) 가로·세로 곱셈 격자 표
  T.push({
    id: 'e305c08',
    name: '(몇십몇)×(몇십몇) 가로·세로 곱셈 표',
    pages: [10],
    level: 3,
    gen(R) {
      const pool = [];
      for (let n = 12; n <= 91; n++) {
        if (n % 10 !== 0) pool.push(n);
      }
      const picked = R.sample(pool, 4);
      const a11 = picked[0], a12 = picked[1], a21 = picked[2], a22 = picked[3];
      const r1 = a11 * a12;
      const r2 = a21 * a22;
      const b1 = a11 * a21;
      const b2 = a12 * a22;

      const allVals = [r1, r2, b1, b2];
      const idxs = R.sample([0, 1, 2, 3], 2).sort((x, y) => x - y);
      const k1 = idxs[0], k2 = idxs[1];
      const labels = [String(r1), String(r2), String(b1), String(b2)];
      labels[k1] = '㉠';
      labels[k2] = '㉡';

      const exprs = [
        '$' + a11 + ' \\times ' + a12 + ' = ' + r1 + '$',
        '$' + a21 + ' \\times ' + a22 + ' = ' + r2 + '$',
        '$' + a11 + ' \\times ' + a21 + ' = ' + b1 + '$',
        '$' + a12 + ' \\times ' + a22 + ' = ' + b2 + '$'
      ];

      const v1 = allVals[k1], v2 = allVals[k2];
      const correct = '㉠ ' + v1 + ', ㉡ ' + v2;
      const wrongs = [
        '㉠ ' + (v1 + 10) + ', ㉡ ' + v2,
        '㉠ ' + v1 + ', ㉡ ' + (v2 + 10),
        '㉠ ' + (v1 + 100) + ', ㉡ ' + (v2 - 10),
        '㉠ ' + v2 + ', ㉡ ' + v1,
        '㉠ ' + (v1 - 10) + ', ㉡ ' + (v2 + 10),
        '㉠ ' + (v1 + 20) + ', ㉡ ' + (v2 - 20)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '화살표 방향대로 두 수를 곱하여 빈칸을 채우려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulTable2x2e305c',
          input: {
            cells: [[a11, a12], [a21, a22]],
            right: [labels[0], labels[1]],
            bottom: [labels[2], labels[3]]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: exprs[k1] + '이므로 ㉠은 $' + v1 + '$이고, ' + exprs[k2] + '이므로 ㉡은 $' + v2 + '$이다.'
      };
    }
  });

  // e305c09: 12쪽 - (몇십몇)×(몇십몇) 원형 곱셈판
  T.push({
    id: 'e305c09',
    name: '(몇십몇)×(몇십몇) 원형 곱셈판',
    pages: [12],
    level: 3,
    gen(R) {
      const centerPool = [19, 24, 26, 33, 38, 45, 47, 52, 68];
      const m = R.pick(centerPool);
      const numPool = [];
      for (let n = 17; n <= 96; n++) {
        if (n % 10 !== 0 && n !== m) numPool.push(n);
      }
      const inner = R.sample(numPool, 6);
      const idxs = R.sample([0, 1, 2, 3, 4, 5], 2).sort((x, y) => x - y);
      const k1 = idxs[0], k2 = idxs[1];
      const v1 = inner[k1] * m, v2 = inner[k2] * m;

      const outer = inner.map((n, idx) => {
        if (idx === k1) return '㉠';
        if (idx === k2) return '㉡';
        return n * m;
      });

      const correct = '㉠ ' + v1 + ', ㉡ ' + v2;
      const wrongs = [
        '㉠ ' + (v1 + 10) + ', ㉡ ' + v2,
        '㉠ ' + v1 + ', ㉡ ' + (v2 + 10),
        '㉠ ' + (v1 + 100) + ', ㉡ ' + (v2 - 10),
        '㉠ ' + v2 + ', ㉡ ' + v1,
        '㉠ ' + (v1 - 10) + ', ㉡ ' + (v2 + 10),
        '㉠ ' + (v1 + 100) + ', ㉡ ' + v2
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '빈 곳에 알맞은 수를 써넣으려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulWheel6e305c',
          input: {
            center: '× ' + m,
            inner: inner,
            outer: outer
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + inner[k1] + ' \\times ' + m + ' = ' + v1 + '$이므로 ㉠은 $' + v1 + '$이고, $' + inner[k2] + ' \\times ' + m + ' = ' + v2 + '$이므로 ㉡은 $' + v2 + '$이다.'
      };
    }
  });

  return {
    unit: 'e305c',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e305c',e)}}
