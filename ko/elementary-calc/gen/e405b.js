// ---- e405b
if(!CALLS['e405b']){CALLS['e405b']=1;try{
/**
 * drawArcAdde405b(input) : 수선 위 두 구간의 소수를 더하는 점선 호와 아래 빈칸 상자를 그린다.
 * 필드: a(왼쪽 소수 문자열), b(오른쪽 소수 문자열), blank(아래 상자 글자, 기본 '□')
 * 예시: { "a": "0.16", "b": "0.61", "blank": "□" }
 */
function drawArcAdde405b(input) {
  const aStr = String(input.a || '0.34');
  const bStr = String(input.b || '0.52');
  const blank = String(input.blank || '□');
  const aVal = parseFloat(aStr) || 0.34;
  const bVal = parseFloat(bStr) || 0.52;
  const tot = aVal + bVal || 1;
  let ratio = aVal / tot;
  if (ratio < 0.22) ratio = 0.22;
  if (ratio > 0.78) ratio = 0.78;

  const W = 320, H = 124;
  const x0 = 28, x2 = 292, yLine = 54;
  const x1 = Math.round(x0 + (x2 - x0) * ratio);
  const m1 = Math.round((x0 + x1) / 2);
  const m2 = Math.round((x1 + x2) / 2);
  const mAll = Math.round((x0 + x2) / 2);

  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  // 위쪽 두 점선 호
  s += `<path d="M ${x0} ${yLine} Q ${m1} ${yLine - 34} ${x1} ${yLine}" fill="none" stroke="#ED764B" stroke-width="1.8" stroke-dasharray="3,3"/>`;
  s += `<path d="M ${x1} ${yLine} Q ${m2} ${yLine - 34} ${x2} ${yLine}" fill="none" stroke="#ED764B" stroke-width="1.8" stroke-dasharray="3,3"/>`;
  // 위쪽 두 소수 글자 배경 및 텍스트
  s += `<rect x="${m1 - 24}" y="${yLine - 34}" width="48" height="20" fill="#FFFFFF"/>`;
  s += `<text x="${m1}" y="${yLine - 19}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${aStr}</text>`;
  s += `<rect x="${m2 - 24}" y="${yLine - 34}" width="48" height="20" fill="#FFFFFF"/>`;
  s += `<text x="${m2}" y="${yLine - 19}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${bStr}</text>`;

  // 아래쪽 전체 점선 호
  s += `<path d="M ${x0} ${yLine} Q ${mAll} ${yLine + 44} ${x2} ${yLine}" fill="none" stroke="#ED764B" stroke-width="1.8" stroke-dasharray="3,3"/>`;

  // 기준 가로선과 눈금
  s += `<line x1="${x0}" y1="${yLine}" x2="${x2}" y2="${yLine}" stroke="#1B3A5B" stroke-width="2"/>`;
  s += `<line x1="${x0}" y1="${yLine - 8}" x2="${x0}" y2="${yLine + 8}" stroke="#1B3A5B" stroke-width="2"/>`;
  s += `<line x1="${x1}" y1="${yLine - 7}" x2="${x1}" y2="${yLine + 7}" stroke="#1B3A5B" stroke-width="2"/>`;
  s += `<line x1="${x2}" y1="${yLine - 8}" x2="${x2}" y2="${yLine + 8}" stroke="#1B3A5B" stroke-width="2"/>`;

  // 아래 빈칸 상자
  const bw = 54, bh = 30;
  const bx = mAll - bw / 2, by = yLine + 24;
  s += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
  if (blank !== '□' && blank !== '') {
    s += `<text x="${mAll}" y="${by + 21}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${blank}</text>`;
  }
  s += `</svg>`;
  return s;
}

/**
 * drawVertCarryGride405b(input) : 자리 구분 점선, 받아올림 빈칸, 결과 자릿값 빈칸이 있는 소수 세로셈을 그린다.
 * 필드: op('+'|'-'), a([일의자리, 소수첫째, 소수둘째]), b([일의자리, 소수첫째, 소수둘째]), carries([위칸1, 위칸2] 또는 null), res([결과일, 결과첫째, 결과둘째])
 * 예시: { "op": "+", "a": ["5","2","8"], "b": ["1","3","4"], "carries": [null, "㉠"], "res": ["㉡","㉢","㉣"] }
 */
function drawVertCarryGride405b(input) {
  const op = String(input.op || '+');
  const a = input.a || ['2', '4', '1'];
  const b = input.b || ['3', '5', '6'];
  const carries = input.carries || [null, null];
  const res = input.res || ['㉠', '㉡', '㉢'];

  const W = 230, H = carries[0] || carries[1] ? 184 : 150;
  const cw = 42;
  const xOp = 34;
  const xCols = [64, 106, 148]; // 각 열 왼쪽 x
  const topY = carries[0] || carries[1] ? 44 : 12;
  const rowH = 34;
  const yA = topY + 24;
  const yB = topY + rowH + 24;
  const yLine = topY + rowH * 2 + 6;
  const yResBox = yLine + 8;

  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // 세로 자리 구분 점선
  const yGridTop = carries[0] || carries[1] ? 10 : 12;
  const yGridBot = yResBox + 34;
  for (let i = 0; i <= 3; i++) {
    const lx = xCols[0] + i * cw;
    s += `<line x1="${lx}" y1="${yGridTop}" x2="${lx}" y2="${yGridBot}" stroke="#AEDDCF" stroke-width="1.4" stroke-dasharray="3,3"/>`;
  }

  // 받아올림 상자
  for (let i = 0; i < 2; i++) {
    const cLabel = carries[i];
    if (cLabel) {
      const cx = xCols[i] + cw / 2;
      const bw = 28, bh = 26;
      s += `<rect x="${cx - bw / 2}" y="12" width="${bw}" height="${bh}" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
      if (cLabel !== '□') {
        s += `<text x="${cx}" y="31" font-family="sans-serif" font-size="15" font-weight="bold" fill="#E2553A" text-anchor="middle">${cLabel}</text>`;
      }
    }
  }

  // 첫째 수, 둘째 수
  for (let i = 0; i < 3; i++) {
    const cx = xCols[i] + cw / 2;
    if (a[i] !== '' && a[i] != null) {
      s += `<text x="${cx}" y="${yA}" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${a[i]}</text>`;
    }
    if (b[i] !== '' && b[i] != null) {
      s += `<text x="${cx}" y="${yB}" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${b[i]}</text>`;
    }
  }

  // 연산 기호 및 소수점
  s += `<text x="${xOp}" y="${yB}" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${op}</text>`;
  const dotX = xCols[1];
  s += `<circle cx="${dotX}" cy="${yA - 4}" r="2.2" fill="#1B3A5B"/>`;
  s += `<circle cx="${dotX}" cy="${yB - 4}" r="2.2" fill="#1B3A5B"/>`;

  // 가로줄
  s += `<line x1="${xOp - 14}" y1="${yLine}" x2="${xCols[2] + cw + 4}" y2="${yLine}" stroke="#1B3A5B" stroke-width="2"/>`;

  // 결과 상자 3개와 소수점
  for (let i = 0; i < 3; i++) {
    const cx = xCols[i] + cw / 2;
    const bw = 32, bh = 32;
    const rLabel = res[i];
    s += `<rect x="${cx - bw / 2}" y="${yResBox}" width="${bw}" height="${bh}" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
    if (rLabel && rLabel !== '□') {
      s += `<text x="${cx}" y="${yResBox + 22}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${rLabel}</text>`;
    }
  }
  s += `<circle cx="${dotX}" cy="${yResBox + 26}" r="2.2" fill="#1B3A5B"/>`;

  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawArcAdde405b: function (input) { return drawArcAdde405b(input); },
  drawVertCarryGride405b: function (input) { return drawVertCarryGride405b(input); }
};

REGISTER((function (H) {
  const T = [];

  // [e405b01] 쪽 1: 0.01의 개수로 소수 두 자리 수의 덧셈하기 (1보다 작은 소수)
  T.push({
    id: 'e405b01',
    name: '0.01의 개수로 소수 두 자리 수의 덧셈하기',
    pages: [1],
    level: 1,
    gen(R) {
      let aInt, bInt;
      while (true) {
        aInt = R.int(12, 95);
        bInt = R.int(12, 95);
        if (aInt % 10 !== 0 && bInt % 10 !== 0 && (aInt + bInt) % 10 !== 0) break;
      }
      const sumInt = aInt + bInt;
      const aStr = (aInt / 100).toFixed(2);
      const bStr = (bInt / 100).toFixed(2);
      const sumStr = (sumInt / 100).toFixed(2);

      const correct = `${aInt}, ${bInt}, ${sumInt}, ${sumStr}`;
      const wrongs = [
        `${aInt}, ${bInt}, ${sumInt}, ${(sumInt / 10).toFixed(1)}`,
        `${aInt}, ${bInt}, ${sumInt + 10}, ${((sumInt + 10) / 100).toFixed(2)}`,
        `${aInt}, ${bInt}, ${Math.abs(aInt - bInt) || 11}, ${((Math.abs(aInt - bInt) || 11) / 100).toFixed(2)}`,
        `${bInt}, ${aInt}, ${sumInt}, ${(sumInt / 10).toFixed(1)}`,
        `${aInt}, ${bInt}, ${sumInt - 1}, ${((sumInt - 1) / 100).toFixed(2)}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecCalcE144H',
          input: {
            mode: 'placeBreakdown',
            op: '+',
            a: parseFloat(aStr),
            b: parseFloat(bStr),
            unit: '0.01',
            blanks: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices,
        answer,
        solution: `$${aStr}$은 $0.01$이 $${aInt}$개이고, $${bStr}$은 $0.01$이 $${bInt}$개이므로 더하면 $0.01$이 $${sumInt}$개인 $${sumStr}$${H.josa(sumStr, '이가')} 된다.`
      };
    }
  });

  // [e405b02] 쪽 2, 3, 5: 소수 두 자리 수의 세로셈 (1보다 작은 두 소수의 덧셈)
  T.push({
    id: 'e405b02',
    name: '1보다 작은 소수 두 자리 수의 덧셈 (세로셈)',
    pages: [2, 3, 5],
    level: 2,
    gen(R) {
      let aInt, bInt;
      while (true) {
        aInt = R.int(12, 98);
        bInt = R.int(3, 95);
        if (aInt % 10 !== 0 && bInt % 10 !== 0) break;
      }
      const sumInt = aInt + bInt;
      const aStr = (aInt / 100).toFixed(2);
      const bStr = (bInt / 100).toFixed(2);
      const ans = Number((sumInt / 100).toFixed(2));
      const ansTex = String(ans);

      return {
        question: `다음을 계산하세요.`,
        figure: {
          tool: 'drawDecVertCalcE142H',
          input: {
            mode: 'vert',
            op: '+',
            a: aStr,
            b: bStr
          }
        },
        answer: ans,
        solution: `소수점의 자리를 맞추어 더하면 $${aStr}+${bStr}=${ansTex}$이다.`
      };
    }
  });

  // [e405b03] 쪽 2, 3, 5: 1보다 작은 소수 두 자리 수의 덧셈 세로셈 빈칸 채우기
  T.push({
    id: 'e405b03',
    name: '1보다 작은 소수 두 자리 수의 덧셈 빈칸 구하기',
    pages: [2, 3, 5],
    level: 3,
    gen(R) {
      let a1, a2, b1, b2;
      while (true) {
        a1 = R.int(1, 9);
        a2 = R.int(1, 9);
        b1 = R.int(1, 9);
        b2 = R.int(1, 9);
        if ((a2 + b2) % 10 !== 0 && (a1 + b1 + Math.floor((a2 + b2) / 10)) % 10 !== 0) break;
      }
      const carry2 = Math.floor((a2 + b2) / 10);
      const r2 = (a2 + b2) % 10;
      const r1 = (a1 + b1 + carry2) % 10;
      const r0 = Math.floor((a1 + b1 + carry2) / 10);

      const pat = R.int(1, 4);
      let rows, k1, k2;
      if (pat === 1) {
        // 0.[㉠]a2 + 0.b1 b2 = [㉡].r1 r2
        rows = [
          [0, '.', '㉠', a2],
          [0, '.', b1, b2],
          ['㉡', '.', r1, r2]
        ];
        k1 = a1;
        k2 = r0;
      } else if (pat === 2) {
        // 0.a1 a2 + 0.[㉠] b2 = r0.r1 [㉡]
        rows = [
          [0, '.', a1, a2],
          [0, '.', '㉠', b2],
          [r0, '.', r1, '㉡']
        ];
        k1 = b1;
        k2 = r2;
      } else if (pat === 3) {
        // 0.a1 a2 + 0.b1 [㉠] = r0.[㉡] r2
        rows = [
          [0, '.', a1, a2],
          [0, '.', b1, '㉠'],
          [r0, '.', '㉡', r2]
        ];
        k1 = b2;
        k2 = r1;
      } else {
        // 0.a1 [㉠] + 0.b1 b2 = r0.[㉡] r2
        rows = [
          [0, '.', a1, '㉠'],
          [0, '.', b1, b2],
          [r0, '.', '㉡', r2]
        ];
        k1 = a2;
        k2 = r1;
      }

      const aStr = `0.${a1}${a2}`;
      const bStr = `0.${b1}${b2}`;
      const sumStr = `${r0}.${r1}${r2}`;

      const correct = `${k1}, ${k2}`;
      const wrongs = [
        `${k1 + 1 <= 9 ? k1 + 1 : k1 - 1}, ${k2}`,
        `${k1}, ${k2 + 1 <= 9 ? k2 + 1 : k2 - 1}`,
        `${k1 > 1 ? k1 - 1 : k1 + 2}, ${k2 + 1 <= 9 ? k2 + 1 : k2 - 1}`,
        `${k2}, ${k1}`,
        `${k1 + 2 <= 9 ? k1 + 2 : k1 - 2}, ${k2}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `세로셈에서 ㉠, ㉡에 알맞은 숫자를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecVertE143H',
          input: {
            mode: 'puzzleVert',
            op: '+',
            rows
          }
        },
        choices,
        answer,
        solution: `$${aStr}+${bStr}=${sumStr}$이므로 ㉠은 $${k1}$, ㉡은 $${k2}$이다.`
      };
    }
  });

  // [e405b04] 쪽 4: 화살표 연산 도식으로 소수 두 자리 수의 덧셈하기 (1보다 작은 소수)
  T.push({
    id: 'e405b04',
    name: '화살표 도식에서 1보다 작은 소수 두 자리 수의 덧셈하기',
    pages: [4],
    level: 2,
    gen(R) {
      let aInt, bInt;
      while (true) {
        aInt = R.int(3, 95);
        bInt = R.int(14, 92);
        if (aInt % 10 !== 0 && bInt % 10 !== 0 && (aInt + bInt) % 10 !== 0) break;
      }
      const sumInt = aInt + bInt;
      const aStr = (aInt / 100).toFixed(2);
      const bStr = (bInt / 100).toFixed(2);
      const ans = Number((sumInt / 100).toFixed(2));
      const color = R.pick(['초록', '노랑', '파랑', '분홍']);

      return {
        question: `빈칸에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawDecDiagramE143H',
          input: {
            mode: 'flow',
            start: aStr,
            op: `+ ${bStr}`,
            blank: '□',
            color
          }
        },
        answer: ans,
        solution: `$${aStr}+${bStr}=${ans}$이다.`
      };
    }
  });

  // [e405b05] 쪽 6: 수선 호 그림을 보고 소수 두 자리 수의 덧셈하기
  T.push({
    id: 'e405b05',
    name: '수선 그림을 보고 소수 두 자리 수의 덧셈하기',
    pages: [6],
    level: 2,
    gen(R) {
      let aInt, bInt;
      while (true) {
        aInt = R.int(14, 92);
        bInt = R.int(6, 97);
        if (aInt % 10 !== 0 && bInt % 10 !== 0) break;
      }
      const sumInt = aInt + bInt;
      const aStr = (aInt / 100).toFixed(2);
      const bStr = (bInt / 100).toFixed(2);
      const ans = Number((sumInt / 100).toFixed(2));

      return {
        question: `그림을 보고 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawArcAdde405b',
          input: {
            a: aStr,
            b: bStr,
            blank: '□'
          }
        },
        answer: ans,
        solution: `전체는 두 수를 더한 값과 같으므로 $${aStr}+${bStr}=${ans}$이다.`
      };
    }
  });

  // [e405b06] 쪽 7: 1보다 큰 소수 두 자리 수의 덧셈 자리별 세로셈 (받아올림 표시)
  T.push({
    id: 'e405b06',
    name: '1보다 큰 소수 두 자리 수의 덧셈 세로셈 자리 채우기',
    pages: [7],
    level: 2,
    gen(R) {
      const subType = R.int(0, 3); // 0: 받아올림 없음, 1: 둘째 자리 받아올림, 2: 첫째 자리 받아올림, 3: 두 번 받아올림
      let a0, a1, a2, b0, b1, b2;
      while (true) {
        a0 = R.int(1, 5);
        b0 = R.int(1, 7);
        a1 = R.int(1, 9);
        b1 = R.int(1, 9);
        a2 = R.int(1, 9);
        b2 = R.int(1, 9);
        const c2 = Math.floor((a2 + b2) / 10);
        const c1 = Math.floor((a1 + b1 + c2) / 10);
        const r0 = a0 + b0 + c1;
        if (r0 > 9) continue;
        if ((a2 + b2) % 10 === 0 || (a1 + b1 + c2) % 10 === 0) continue;
        if (subType === 0 && c2 === 0 && c1 === 0) break;
        if (subType === 1 && c2 === 1 && c1 === 0) break;
        if (subType === 2 && c2 === 0 && c1 === 1) break;
        if (subType === 3 && c2 === 1 && c1 === 1) break;
      }

      const c2 = Math.floor((a2 + b2) / 10);
      const r2 = (a2 + b2) % 10;
      const c1 = Math.floor((a1 + b1 + c2) / 10);
      const r1 = (a1 + b1 + c2) % 10;
      const r0 = a0 + b0 + c1;

      const aStr = `${a0}.${a1}${a2}`;
      const bStr = `${b0}.${b1}${b2}`;
      const sumStr = `${r0}.${r1}${r2}`;

      let carries, res, qText, correct, wrongs;
      if (subType === 0) {
        carries = [null, null];
        res = ['㉠', '㉡', '㉢'];
        qText = `세로셈에서 ㉠, ㉡, ㉢에 알맞은 숫자를 차례로 짝 지은 것을 고르세요.`;
        correct = `${r0}, ${r1}, ${r2}`;
        wrongs = [
          `${r0 + 1 <= 9 ? r0 + 1 : r0 - 1}, ${r1}, ${r2}`,
          `${r0}, ${r1 + 1 <= 9 ? r1 + 1 : r1 - 1}, ${r2}`,
          `${r0}, ${r1}, ${r2 + 1 <= 9 ? r2 + 1 : r2 - 1}`,
          `${r0}, ${r2}, ${r1}`,
          `${r0 + 1 <= 9 ? r0 + 1 : r0 - 1}, ${r1 + 1 <= 9 ? r1 + 1 : r1 - 1}, ${r2}`
        ];
      } else if (subType === 1) {
        carries = [null, '㉠'];
        res = ['㉡', '㉢', '㉣'];
        qText = `세로셈에서 ㉠, ㉡, ㉢, ㉣에 알맞은 숫자를 차례로 짝 지은 것을 고르세요.`;
        correct = `1, ${r0}, ${r1}, ${r2}`;
        wrongs = [
          `1, ${r0}, ${r1 - 1 || 2}, ${r2}`,
          `1, ${r0 + 1 <= 9 ? r0 + 1 : r0 - 1}, ${r1}, ${r2}`,
          `2, ${r0}, ${r1}, ${r2}`,
          `1, ${r0}, ${r2}, ${r1}`,
          `1, ${r0}, ${r1}, ${r2 + 1 <= 9 ? r2 + 1 : r2 - 1}`
        ];
      } else if (subType === 2) {
        carries = ['㉠', null];
        res = ['㉡', '㉢', '㉣'];
        qText = `세로셈에서 ㉠, ㉡, ㉢, ㉣에 알맞은 숫자를 차례로 짝 지은 것을 고르세요.`;
        correct = `1, ${r0}, ${r1}, ${r2}`;
        wrongs = [
          `1, ${r0 - 1}, ${r1}, ${r2}`,
          `1, ${r0}, ${r1 + 1 <= 9 ? r1 + 1 : r1 - 1}, ${r2}`,
          `2, ${r0}, ${r1}, ${r2}`,
          `1, ${r0}, ${r2}, ${r1}`,
          `1, ${r0 + 1 <= 9 ? r0 + 1 : r0 - 1}, ${r1}, ${r2}`
        ];
      } else {
        carries = ['㉠', '㉡'];
        res = ['㉢', '㉣', '㉤'];
        qText = `세로셈에서 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 숫자를 차례로 짝 지은 것을 고르세요.`;
        correct = `1, 1, ${r0}, ${r1}, ${r2}`;
        wrongs = [
          `1, 1, ${r0 - 1}, ${r1}, ${r2}`,
          `1, 1, ${r0}, ${r1 - 1 || 2}, ${r2}`,
          `1, 2, ${r0}, ${r1}, ${r2}`,
          `1, 1, ${r0}, ${r2}, ${r1}`,
          `1, 1, ${r0 + 1 <= 9 ? r0 + 1 : r0 - 1}, ${r1}, ${r2}`
        ];
      }

      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: qText,
        figure: {
          tool: 'drawVertCarryGride405b',
          input: {
            op: '+',
            a: [String(a0), String(a1), String(a2)],
            b: [String(b0), String(b1), String(b2)],
            carries,
            res
          }
        },
        choices,
        answer,
        solution: `소수점의 자리를 맞추고 받아올림에 주의하여 더하면 $${aStr}+${bStr}=${sumStr}$이다.`
      };
    }
  });

  // [e405b07] 쪽 8, 10, 11: 1보다 큰 소수 두 자리 수의 덧셈 (세로셈)
  T.push({
    id: 'e405b07',
    name: '1보다 큰 소수 두 자리 수의 덧셈 (세로셈)',
    pages: [8, 10, 11],
    level: 2,
    gen(R) {
      let aInt, bInt;
      while (true) {
        aInt = R.int(121, 873);
        bInt = R.int(133, 936);
        if (aInt % 10 !== 0 && bInt % 10 !== 0) break;
      }
      const sumInt = aInt + bInt;
      const aStr = (aInt / 100).toFixed(2);
      const bStr = (bInt / 100).toFixed(2);
      const ans = Number((sumInt / 100).toFixed(2));
      const ansTex = String(ans);

      return {
        question: `다음을 계산하세요.`,
        figure: {
          tool: 'drawDecVertCalcE142H',
          input: {
            mode: 'vert',
            op: '+',
            a: aStr,
            b: bStr
          }
        },
        answer: ans,
        solution: `소수점의 자리를 맞추어 더하면 $${aStr}+${bStr}=${ansTex}$이다.`
      };
    }
  });

  // [e405b08] 쪽 8, 10, 11: 1보다 큰 소수 두 자리 수의 덧셈 세로셈 빈칸 채우기
  T.push({
    id: 'e405b08',
    name: '1보다 큰 소수 두 자리 수의 덧셈 빈칸 구하기',
    pages: [8, 10, 11],
    level: 3,
    gen(R) {
      let a0, a1, a2, b0, b1, b2;
      while (true) {
        a0 = R.int(2, 7);
        b0 = R.int(2, 8);
        a1 = R.int(1, 9);
        b1 = R.int(1, 9);
        a2 = R.int(1, 9);
        b2 = R.int(1, 9);
        if ((a2 + b2) % 10 !== 0 && (a1 + b1 + Math.floor((a2 + b2) / 10)) % 10 !== 0) break;
      }
      const c2 = Math.floor((a2 + b2) / 10);
      const r2 = (a2 + b2) % 10;
      const c1 = Math.floor((a1 + b1 + c2) / 10);
      const r1 = (a1 + b1 + c2) % 10;
      const r0 = a0 + b0 + c1;

      const pat = R.int(1, 4);
      let rows, k1, k2;
      if (r0 < 10) {
        if (pat === 1) {
          rows = [
            [a0, '.', a1, '㉠'],
            [b0, '.', b1, b2],
            [r0, '.', '㉡', r2]
          ];
          k1 = a2;
          k2 = r1;
        } else if (pat === 2) {
          rows = [
            [a0, '.', a1, a2],
            ['㉠', '.', b1, b2],
            [r0, '.', r1, '㉡']
          ];
          k1 = b0;
          k2 = r2;
        } else if (pat === 3) {
          rows = [
            [a0, '.', '㉠', a2],
            [b0, '.', b1, '㉡'],
            [r0, '.', r1, r2]
          ];
          k1 = a1;
          k2 = b2;
        } else {
          rows = [
            [a0, '.', a1, '㉠'],
            [b0, '.', '㉡', b2],
            [r0, '.', r1, r2]
          ];
          k1 = a2;
          k2 = b1;
        }
      } else {
        const r0Tens = Math.floor(r0 / 10);
        const r0Ones = r0 % 10;
        if (pat <= 2) {
          rows = [
            ['', a0, '.', a1, a2],
            ['', b0, '.', '㉠', b2],
            [r0Tens, r0Ones, '.', r1, '㉡']
          ];
          k1 = b1;
          k2 = r2;
        } else {
          rows = [
            ['', a0, '.', a1, '㉠'],
            ['', b0, '.', b1, b2],
            [r0Tens, r0Ones, '.', '㉡', r2]
          ];
          k1 = a2;
          k2 = r1;
        }
      }

      const aStr = `${a0}.${a1}${a2}`;
      const bStr = `${b0}.${b1}${b2}`;
      const sumStr = `${r0}.${r1}${r2}`;

      const correct = `${k1}, ${k2}`;
      const wrongs = [
        `${k1 + 1 <= 9 ? k1 + 1 : k1 - 1}, ${k2}`,
        `${k1}, ${k2 + 1 <= 9 ? k2 + 1 : k2 - 1}`,
        `${k1 > 1 ? k1 - 1 : k1 + 2}, ${k2 + 1 <= 9 ? k2 + 1 : k2 - 1}`,
        `${k2}, ${k1}`,
        `${k1 + 2 <= 9 ? k1 + 2 : k1 - 2}, ${k2}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `세로셈에서 ㉠, ㉡에 알맞은 숫자를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecVertE143H',
          input: {
            mode: 'puzzleVert',
            op: '+',
            rows
          }
        },
        choices,
        answer,
        solution: `$${aStr}+${bStr}=${sumStr}$이므로 ㉠은 $${k1}$, ㉡은 $${k2}$이다.`
      };
    }
  });

  // [e405b09] 쪽 9: 0.01의 개수로 1보다 큰 소수 두 자리 수의 덧셈하기
  T.push({
    id: 'e405b09',
    name: '0.01의 개수로 1보다 큰 소수 두 자리 수의 덧셈하기',
    pages: [9],
    level: 2,
    gen(R) {
      let aInt, bInt;
      while (true) {
        aInt = R.int(141, 683);
        bInt = R.int(159, 747);
        if (aInt % 10 !== 0 && bInt % 10 !== 0 && (aInt + bInt) % 10 !== 0) break;
      }
      const sumInt = aInt + bInt;
      const aStr = (aInt / 100).toFixed(2);
      const bStr = (bInt / 100).toFixed(2);
      const sumStr = (sumInt / 100).toFixed(2);

      const correct = `${aInt}, ${bInt}, ${sumInt}, ${sumStr}`;
      const wrongs = [
        `${aInt}, ${bInt}, ${sumInt}, ${(sumInt / 10).toFixed(1)}`,
        `${aInt}, ${bInt}, ${sumInt + 10}, ${((sumInt + 10) / 100).toFixed(2)}`,
        `${aInt}, ${bInt}, ${sumInt - 10}, ${((sumInt - 10) / 100).toFixed(2)}`,
        `${bInt}, ${aInt}, ${sumInt}, ${(sumInt / 10).toFixed(1)}`,
        `${aInt}, ${bInt}, ${sumInt + 100}, ${((sumInt + 100) / 100).toFixed(2)}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecCalcE144H',
          input: {
            mode: 'placeBreakdown',
            op: '+',
            a: parseFloat(aStr),
            b: parseFloat(bStr),
            unit: '0.01',
            blanks: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices,
        answer,
        solution: `$${aStr}$은 $0.01$이 $${aInt}$개이고, $${bStr}$은 $0.01$이 $${bInt}$개이므로 더하면 $0.01$이 $${sumInt}$개인 $${sumStr}$${H.josa(sumStr, '이가')} 된다.`
      };
    }
  });

  // [e405b10] 쪽 12: 화살표 연산 도식으로 1보다 큰 소수 두 자리 수의 덧셈하기
  T.push({
    id: 'e405b10',
    name: '화살표 도식에서 1보다 큰 소수 두 자리 수의 덧셈하기',
    pages: [12],
    level: 2,
    gen(R) {
      let aInt, bInt;
      while (true) {
        aInt = R.int(138, 965);
        bInt = R.int(175, 706);
        if (aInt % 10 !== 0 && bInt % 10 !== 0 && (aInt + bInt) % 10 !== 0) break;
      }
      const sumInt = aInt + bInt;
      const aStr = (aInt / 100).toFixed(2);
      const bStr = (bInt / 100).toFixed(2);
      const ans = Number((sumInt / 100).toFixed(2));
      const color = R.pick(['초록', '노랑', '파랑', '분홍']);

      return {
        question: `빈칸에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawDecDiagramE143H',
          input: {
            mode: 'flow',
            start: aStr,
            op: `+ ${bStr}`,
            blank: '□',
            color
          }
        },
        answer: ans,
        solution: `$${aStr}+${bStr}=${ans}$이다.`
      };
    }
  });

  // [e405b11] 쪽 13: 자릿수가 다른 소수의 덧셈 자리별 세로셈 (받아올림 표시)
  T.push({
    id: 'e405b11',
    name: '자릿수가 다른 소수의 덧셈 세로셈 자리 채우기',
    pages: [13],
    level: 2,
    gen(R) {
      const hasCarry = R.pick([true, false]);
      const oneDecFirst = R.pick([true, false]); // true: 소수 한 자리 + 소수 두 자리, false: 소수 두 자리 + 소수 한 자리
      let a0, a1, a2, b0, b1, b2;
      while (true) {
        a0 = R.int(1, 6);
        b0 = R.int(1, 7);
        a1 = R.int(2, 9);
        b1 = R.int(2, 9);
        if (oneDecFirst) {
          a2 = 0;
          b2 = R.int(1, 9);
        } else {
          a2 = R.int(1, 9);
          b2 = 0;
        }
        const c1 = Math.floor((a1 + b1) / 10);
        const r0 = a0 + b0 + c1;
        if (r0 > 9) continue;
        if ((a1 + b1) % 10 === 0) continue;
        if (hasCarry && c1 === 1) break;
        if (!hasCarry && c1 === 0) break;
      }

      const c1 = Math.floor((a1 + b1) / 10);
      const r1 = (a1 + b1) % 10;
      const r2 = a2 + b2;
      const r0 = a0 + b0 + c1;

      const aStr = oneDecFirst ? `${a0}.${a1}` : `${a0}.${a1}${a2}`;
      const bStr = oneDecFirst ? `${b0}.${b1}${b2}` : `${b0}.${b1}`;
      const sumStr = `${r0}.${r1}${r2}`;

      let carries, res, qText, correct, wrongs;
      if (!hasCarry) {
        carries = [null, null];
        res = ['㉠', '㉡', '㉢'];
        qText = `세로셈에서 ㉠, ㉡, ㉢에 알맞은 숫자를 차례로 짝 지은 것을 고르세요.`;
        correct = `${r0}, ${r1}, ${r2}`;
        wrongs = [
          `${r0 + 1 <= 9 ? r0 + 1 : r0 - 1}, ${r1}, ${r2}`,
          `${r0}, ${r1 + 1 <= 9 ? r1 + 1 : r1 - 1}, ${r2}`,
          `${r0}, ${r1}, ${r2 + 1 <= 9 ? r2 + 1 : r2 - 1}`,
          `${r0}, ${r2}, ${r1}`,
          `${r0 + 1 <= 9 ? r0 + 1 : r0 - 1}, ${r1 + 1 <= 9 ? r1 + 1 : r1 - 1}, ${r2}`
        ];
      } else {
        carries = ['㉠', null];
        res = ['㉡', '㉢', '㉣'];
        qText = `세로셈에서 ㉠, ㉡, ㉢, ㉣에 알맞은 숫자를 차례로 짝 지은 것을 고르세요.`;
        correct = `1, ${r0}, ${r1}, ${r2}`;
        wrongs = [
          `1, ${r0 - 1}, ${r1}, ${r2}`,
          `1, ${r0}, ${r1 + 1 <= 9 ? r1 + 1 : r1 - 1}, ${r2}`,
          `2, ${r0}, ${r1}, ${r2}`,
          `1, ${r0}, ${r2}, ${r1}`,
          `1, ${r0 + 1 <= 9 ? r0 + 1 : r0 - 1}, ${r1}, ${r2}`
        ];
      }

      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: qText,
        figure: {
          tool: 'drawVertCarryGride405b',
          input: {
            op: '+',
            a: [String(a0), String(a1), oneDecFirst ? '' : String(a2)],
            b: [String(b0), String(b1), oneDecFirst ? String(b2) : ''],
            carries,
            res
          }
        },
        choices,
        answer,
        solution: `소수점의 자리를 맞추어 더하면 $${aStr}+${bStr}=${sumStr}$이다.`
      };
    }
  });

  // [e405b12] 쪽 14: 자릿수가 다른 소수의 덧셈 (세로셈)
  T.push({
    id: 'e405b12',
    name: '자릿수가 다른 소수의 덧셈 (세로셈)',
    pages: [14],
    level: 2,
    gen(R) {
      const oneDecFirst = R.pick([true, false]);
      let aInt, bInt;
      while (true) {
        if (oneDecFirst) {
          aInt = R.int(1, 95) * 10;
          bInt = R.int(12, 927);
          if (aInt % 100 === 0 || bInt % 10 === 0) continue;
        } else {
          aInt = R.int(24, 689);
          bInt = R.int(6, 83) * 10;
          if (aInt % 10 === 0 || bInt % 100 === 0) continue;
        }
        break;
      }
      const sumInt = aInt + bInt;
      const aStr = oneDecFirst ? (aInt / 100).toFixed(1) : (aInt / 100).toFixed(2);
      const bStr = oneDecFirst ? (bInt / 100).toFixed(2) : (bInt / 100).toFixed(1);
      const ans = Number((sumInt / 100).toFixed(2));
      const ansTex = String(ans);

      return {
        question: `다음을 계산하세요.`,
        figure: {
          tool: 'drawDecVertCalcE142H',
          input: {
            mode: 'vert',
            op: '+',
            a: aStr,
            b: bStr
          }
        },
        answer: ans,
        solution: `소수점의 자리를 맞추어 더하면 $${aStr}+${bStr}=${ansTex}$이다.`
      };
    }
  });

  // [e405b13] 쪽 14: 자릿수가 다른 소수의 덧셈 세로셈 빈칸 채우기
  T.push({
    id: 'e405b13',
    name: '자릿수가 다른 소수의 덧셈 빈칸 구하기',
    pages: [14],
    level: 3,
    gen(R) {
      let a0, a1, a2, b0, b1;
      while (true) {
        a0 = R.int(1, 5);
        b0 = R.int(1, 4);
        a1 = R.int(1, 9);
        b1 = R.int(1, 9);
        a2 = R.int(1, 9);
        const c1 = Math.floor((a1 + b1) / 10);
        const r0 = a0 + b0 + c1;
        if (r0 <= 9 && (a1 + b1) % 10 !== 0) break;
      }
      const c1 = Math.floor((a1 + b1) / 10);
      const r1 = (a1 + b1) % 10;
      const r2 = a2;
      const r0 = a0 + b0 + c1;

      const pat = R.int(1, 2);
      let rows, k1, k2, aStr, bStr;
      if (pat === 1) {
        // a0.[㉠] a2 + b0.b1 = [㉡].r1 r2
        rows = [
          [a0, '.', '㉠', a2],
          [b0, '.', b1, ''],
          ['㉡', '.', r1, r2]
        ];
        k1 = a1;
        k2 = r0;
        aStr = `${a0}.${a1}${a2}`;
        bStr = `${b0}.${b1}`;
      } else {
        // a0.a1 + b0.[㉠] a2 = [㉡].r1 r2
        rows = [
          [a0, '.', a1, ''],
          [b0, '.', '㉠', a2],
          ['㉡', '.', r1, r2]
        ];
        k1 = b1;
        k2 = r0;
        aStr = `${a0}.${a1}`;
        bStr = `${b0}.${b1}${a2}`;
      }
      const sumStr = `${r0}.${r1}${r2}`;

      const correct = `${k1}, ${k2}`;
      const wrongs = [
        `${k1 + 1 <= 9 ? k1 + 1 : k1 - 1}, ${k2}`,
        `${k1}, ${k2 + 1 <= 9 ? k2 + 1 : k2 - 1}`,
        `${k1 > 1 ? k1 - 1 : k1 + 2}, ${k2 + 1 <= 9 ? k2 + 1 : k2 - 1}`,
        `${k2}, ${k1}`,
        `${k1 + 2 <= 9 ? k1 + 2 : k1 - 2}, ${k2}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `세로셈에서 ㉠, ㉡에 알맞은 숫자를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecVertE143H',
          input: {
            mode: 'puzzleVert',
            op: '+',
            rows
          }
        },
        choices,
        answer,
        solution: `$${aStr}+${bStr}=${sumStr}$이므로 ㉠은 $${k1}$, ㉡은 $${k2}$이다.`
      };
    }
  });

  return {
    unit: 'e405b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e405b',e)}}
