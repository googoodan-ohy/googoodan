// ---- w328
if(!CALLS['w328']){CALLS['w328']=1;try{
/**
 * drawCapBarsOpw328(input) : 1 L·100 mL 막대 그림 + 가로셈(㉠, ㉡) + 세로셈(㉢, ㉣)을 그린다.
 * 필드: op('+'|'−'), aL(1~4), aM(100~900, 100단위), bL(1~4), bM(100~900, 100단위), blanks(['㉠','㉡','㉢','㉣'])
 * 예시: { op:'+', aL:2, aM:300, bL:1, bM:400, blanks:['㉠','㉡','㉢','㉣'] }
 */
function drawCapBarsOpw328(input) {
  const op = input.op === '-' || input.op === '−' ? '−' : '+';
  const aL = input.aL || 2, aM = input.aM || 300;
  const bL = input.bL || 1, bM = input.bM || 400;
  const bl = input.blanks || ['㉠', '㉡', '㉢', '㉣'];

  const barW = 140, segW = 14, barH = 18, gapY = 6;
  const topBoxH = aL * (barH + gapY) + 14;
  const botBoxH = bL * (barH + gapY) + 14;
  const y1 = 10;
  const yOp = y1 + topBoxH + 16;
  const y2 = yOp + 10;
  const yEq = y2 + botBoxH + 28;
  const yVert = yEq + 38;
  const H = yVert + 86;
  const W = 330;

  function drawBarRow(x, y, count, label) {
    let s = '';
    const w = count * segW;
    s += `<rect x="${x}" y="${y}" width="${w}" height="${barH}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>`;
    for (let i = 1; i < count; i++) {
      s += `<line x1="${x + i * segW}" y1="${y}" x2="${x + i * segW}" y2="${y + barH}" stroke="#176E5C" stroke-width="1" stroke-dasharray="2,2"/>`;
    }
    const tx = x + w / 2;
    s += `<text x="${tx}" y="${y + 14}" font-family="sans-serif" font-size="13" fill="#1B3A5B" text-anchor="middle">${label}</text>`;
    return s;
  }

  function drawBlankBox(x, y, txt) {
    return `<rect x="${x}" y="${y - 16}" width="26" height="22" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>` +
           `<text x="${x + 13}" y="${y}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${txt}</text>`;
  }

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // 상단 상자
  svg += `<rect x="12" y="${y1}" width="${W - 24}" height="${topBoxH}" rx="5" fill="none" stroke="#176E5C" stroke-width="1.5"/>`;
  for (let i = 0; i < aL; i++) {
    svg += drawBarRow(26, y1 + 9 + i * (barH + gapY), 10, '1 L');
  }
  svg += drawBarRow(180, y1 + 9, Math.round(aM / 100), aM + ' mL');

  // 연산 기호
  svg += `<text x="${W / 2}" y="${yOp}" font-family="sans-serif" font-size="18" fill="#1B3A5B" text-anchor="middle">${op}</text>`;

  // 하단 상자
  svg += `<rect x="12" y="${y2}" width="${W - 24}" height="${botBoxH}" rx="5" fill="none" stroke="#176E5C" stroke-width="1.5"/>`;
  for (let i = 0; i < bL; i++) {
    svg += drawBarRow(26, y2 + 9 + i * (barH + gapY), 10, '1 L');
  }
  svg += drawBarRow(180, y2 + 9, Math.round(bM / 100), bM + ' mL');

  // 가로셈
  svg += `<text x="20" y="${yEq}" font-family="sans-serif" font-size="15" fill="#1B3A5B">${aL} L ${aM} mL ${op} ${bL} L ${bM} mL =</text>`;
  svg += drawBlankBox(208, yEq, bl[0]);
  svg += `<text x="238" y="${yEq}" font-family="sans-serif" font-size="15" fill="#1B3A5B">L</text>`;
  svg += drawBlankBox(254, yEq, bl[1]);
  svg += `<text x="284" y="${yEq}" font-family="sans-serif" font-size="15" fill="#1B3A5B">mL</text>`;

  // 세로셈
  const vx = 85;
  svg += `<text x="${vx + 45}" y="${yVert}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="end">${aL}</text>`;
  svg += `<text x="${vx + 65}" y="${yVert}" font-family="sans-serif" font-size="16" fill="#1B3A5B">L</text>`;
  svg += `<text x="${vx + 125}" y="${yVert}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="end">${aM}</text>`;
  svg += `<text x="${vx + 135}" y="${yVert}" font-family="sans-serif" font-size="16" fill="#1B3A5B">mL</text>`;

  svg += `<text x="${vx + 10}" y="${yVert + 26}" font-family="sans-serif" font-size="16" fill="#1B3A5B">${op}</text>`;
  svg += `<text x="${vx + 45}" y="${yVert + 26}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="end">${bL}</text>`;
  svg += `<text x="${vx + 65}" y="${yVert + 26}" font-family="sans-serif" font-size="16" fill="#1B3A5B">L</text>`;
  svg += `<text x="${vx + 125}" y="${yVert + 26}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="end">${bM}</text>`;
  svg += `<text x="${vx + 135}" y="${yVert + 26}" font-family="sans-serif" font-size="16" fill="#1B3A5B">mL</text>`;

  svg += `<line x1="${vx}" y1="${yVert + 36}" x2="${vx + 170}" y2="${yVert + 36}" stroke="#1B3A5B" stroke-width="1.5"/>`;

  svg += drawBlankBox(vx + 24, yVert + 60, bl[2]);
  svg += `<text x="${vx + 65}" y="${yVert + 60}" font-family="sans-serif" font-size="16" fill="#1B3A5B">L</text>`;
  svg += drawBlankBox(vx + 100, yVert + 60, bl[3]);
  svg += `<text x="${vx + 135}" y="${yVert + 60}" font-family="sans-serif" font-size="16" fill="#1B3A5B">mL</text>`;

  svg += `</svg>`;
  return svg;
}

/**
 * drawCapBorrowVertw328(input) : 받아내림이 있는 L·mL 뺄셈 세로셈을 그린다 (머리 위 받아내림 빈칸 포함).
 * 필드: aL, aM, bL, bM, topL(위쪽 L 빈칸), topM(위쪽 mL 빈칸, 생략 가능), resL, resM
 * 예시: { aL:7, aM:200, bL:4, bM:600, topL:'㉠', topM:'㉡', resL:'㉢', resM:'㉣' }
 */
function drawCapBorrowVertw328(input) {
  const aL = input.aL, aM = input.aM, bL = input.bL, bM = input.bM;
  const topL = input.topL || '㉠';
  const topM = input.topM || null;
  const resL = input.resL || '㉡';
  const resM = input.resM || '㉢';

  const W = 260, H = 135;
  function box(x, y, w, txt) {
    return `<rect x="${x}" y="${y - 17}" width="${w}" height="23" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>` +
           `<text x="${x + w / 2}" y="${y}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${txt}</text>`;
  }

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  const vx = 35;

  // 받아내림 상자
  svg += box(vx + 32, 26, 28, topL);
  if (topM) {
    svg += box(vx + 96, 26, 42, topM);
  }

  // 첫째 줄 (aL에 빗금 표시)
  svg += `<text x="${vx + 46}" y="56" font-family="sans-serif" font-size="17" fill="#1B3A5B" text-anchor="middle">${aL}</text>`;
  svg += `<line x1="${vx + 36}" y1="60" x2="${vx + 56}" y2="40" stroke="#E2553A" stroke-width="2"/>`;
  svg += `<text x="${vx + 68}" y="56" font-family="sans-serif" font-size="17" fill="#1B3A5B">L</text>`;
  svg += `<text x="${vx + 132}" y="56" font-family="sans-serif" font-size="17" fill="#1B3A5B" text-anchor="end">${aM}</text>`;
  svg += `<text x="${vx + 144}" y="56" font-family="sans-serif" font-size="17" fill="#1B3A5B">mL</text>`;

  // 둘째 줄
  svg += `<text x="${vx + 10}" y="84" font-family="sans-serif" font-size="17" fill="#1B3A5B">−</text>`;
  svg += `<text x="${vx + 46}" y="84" font-family="sans-serif" font-size="17" fill="#1B3A5B" text-anchor="middle">${bL}</text>`;
  svg += `<text x="${vx + 68}" y="84" font-family="sans-serif" font-size="17" fill="#1B3A5B">L</text>`;
  svg += `<text x="${vx + 132}" y="84" font-family="sans-serif" font-size="17" fill="#1B3A5B" text-anchor="end">${bM}</text>`;
  svg += `<text x="${vx + 144}" y="84" font-family="sans-serif" font-size="17" fill="#1B3A5B">mL</text>`;

  // 가로선
  svg += `<line x1="${vx}" y1="95" x2="${vx + 185}" y2="95" stroke="#1B3A5B" stroke-width="1.5"/>`;

  // 결과 줄
  svg += box(vx + 32, 120, 28, resL);
  svg += `<text x="${vx + 68}" y="120" font-family="sans-serif" font-size="17" fill="#1B3A5B">L</text>`;
  svg += box(vx + 96, 120, 42, resM);
  svg += `<text x="${vx + 144}" y="120" font-family="sans-serif" font-size="17" fill="#1B3A5B">mL</text>`;

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawCapBarsOpw328: drawCapBarsOpw328,
  drawCapBorrowVertw328: drawCapBorrowVertw328
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2) - 3단계
  T.push({
    id: 'w32801',
    name: '들이의 단위를 알맞게 사용한 학생 찾기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const names = R.sample(['윤지', '동훈', '경진', '민수', '서연', '지호', '하은', '도윤'], 5);
      const correctPool = [
        '주사기에 들어 있는 약은 약 4 mL일 거야.',
        '나는 400 mL짜리 음료수를 마셨어.',
        '우유 한 팩의 들이는 약 200 mL야.',
        '큰 생수병 한 개의 들이는 2 L야.',
        '욕조에 물을 가득 채우면 약 200 L야.',
        '종이컵 한 개의 들이는 약 180 mL야.',
        '안약 한 병의 들이는 약 15 mL야.'
      ];
      const wrongPool = [
        '내 컵의 들이는 300 L 정도 돼.',
        '나는 1 mL짜리 우유를 마셨어.',
        '물약을 40 L 복용했어.',
        '머리를 감는 데 총 16 mL의 물을 사용했어.',
        '숟가락 한 개의 들이는 약 10 L야.',
        '양동이 한 개의 들이는 약 8 mL야.',
        '어항에 물을 30 mL 채워 물고기를 길렀어.',
        '요구르트 한 병의 들이는 약 65 L야.',
        '냄비에 물 2 mL를 붓고 국을 끓였어.'
      ];
      const corrSent = R.pick(correctPool);
      const wrongSents = R.sample(wrongPool, 4);
      const idx = R.int(0, 4);
      const lines = [];
      for (let i = 0, wIdx = 0; i < 5; i++) {
        const sent = (i === idx) ? corrSent : wrongSents[wIdx++];
        lines.push('• ' + names[i] + ' : ' + sent);
      }
      const figure = {
        tool: 'drawCapacityDiagE103H',
        input: { mode: 'box', lines: lines }
      };
      const ch = H.choices(R, names[idx], names.filter((_, i) => i !== idx));
      return {
        question: '들이의 단위를 알맞게 사용한 학생은 누구인지 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '들이의 단위를 알맞게 사용한 학생은 ' + names[idx] + '이다.'
      };
    }
  });

  // 묶음 2 - 형식 A (번호 3) - 4단계: 두 어린이 대화 그림
  T.push({
    id: 'w32802',
    name: '물병의 들이를 적절히 어림한 친구 찾기 (대화)',
    pages: [3],
    level: 4,
    gen(R) {
      const pairs = [
        ['시우', '민서'], ['지호', '수아'], ['민준', '서연'], ['도윤', '하은'], ['현우', '지민']
      ];
      const [boyName, girlName] = R.pick(pairs);
      const target = R.pick(['물병', '주스병', '우유병', '보온병']);
      const scenarios = [
        {
          goodLines: [target + '은 1 L 우유갑과', '들이가 비슷할 것 같아.', '들이는 약 950 mL야.'],
          badLines: [target + '에 500 mL 우유갑으로 1번,', '200 mL 우유갑으로 1번 들어갈 것', '같아. 들이는 약 900 mL야.'],
          reason: '500 mL와 200 mL를 합하면 700 mL이므로 900 mL라는 어림은 알맞지 않고, 1 L(1000 mL)와 비슷하므로 약 950 mL라고 어림한 것이 적절하다.'
        },
        {
          goodLines: [target + '에 500 mL 물통으로 1번,', '300 mL 컵으로 1번 들어갈 것 같아.', '들이는 약 800 mL야.'],
          badLines: [target + '은 1 L 우유갑과', '들이가 비슷할 것 같아.', '들이는 약 300 mL야.'],
          reason: '1 L는 1000 mL이므로 300 mL라는 어림은 알맞지 않고, 500 mL와 300 mL를 합한 약 800 mL라고 어림한 것이 적절하다.'
        },
        {
          goodLines: [target + '에 500 mL 컵으로', '2번쯤 들어갈 것 같아.', '들이는 약 1 L야.'],
          badLines: [target + '에 400 mL 컵으로', '2번쯤 들어갈 것 같아.', '들이는 약 1 L 200 mL야.'],
          reason: '400 mL씩 2번이면 800 mL이므로 1 L 200 mL라는 어림은 알맞지 않고, 500 mL씩 2번이어서 약 1 L라고 어림한 것이 적절하다.'
        },
        {
          goodLines: [target + '에 300 mL 컵으로', '2번쯤 들어갈 것 같아.', '들이는 약 600 mL야.'],
          badLines: [target + '에 500 mL 컵으로 1번,', '100 mL 컵으로 1번 들어갈 것 같아.', '들이는 약 900 mL야.'],
          reason: '500 mL와 100 mL를 합하면 600 mL이므로 900 mL라는 어림은 알맞지 않고, 300 mL씩 2번이어서 약 600 mL라고 어림한 것이 적절하다.'
        },
        {
          goodLines: [target + '에 1 L 우유갑으로 1번,', '500 mL 우유갑으로 1번 들어갈 것', '같아. 들이는 약 1500 mL야.'],
          badLines: [target + '에 1 L 우유갑으로', '2번쯤 들어갈 것 같아.', '들이는 약 200 mL야.'],
          reason: '1 L씩 2번이면 2 L(2000 mL)이므로 200 mL라는 어림은 알맞지 않고, 1 L와 500 mL를 합한 약 1500 mL라고 어림한 것이 적절하다.'
        }
      ];
      const sc = R.pick(scenarios);
      sc.goodLines[2] = target + '의 ' + sc.goodLines[2];
      const boyIsGood = R.int(0, 1) === 1;
      const correctName = boyIsGood ? boyName : girlName;
      const wrongName = boyIsGood ? girlName : boyName;

      const figure = {
        tool: 'drawCapTalkE104H',
        input: {
          mode: 'twoKids',
          kids: [
            { name: boyName, role: 'boy', lines: boyIsGood ? sc.goodLines : sc.badLines },
            { name: girlName, role: 'girl', lines: boyIsGood ? sc.badLines : sc.goodLines }
          ]
        }
      };

      const ch = H.choices(R,
        correctName + ' (' + (boyIsGood ? sc.goodLines[2] : sc.goodLines[2]) + ')',
        [
          wrongName + ' (' + (boyIsGood ? sc.badLines[2] : sc.badLines[2]) + ')',
          correctName + ' (들이는 약 100 mL야.)',
          wrongName + ' (들이는 약 50 L야.)',
          correctName + ' (들이는 약 10 L야.)'
        ]
      );

      return {
        question: target + '의 들이를 더 적절히 어림한 친구와 그 어림값을 바르게 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: sc.reason + ' 따라서 더 적절히 어림한 친구는 ' + correctName + '이다.'
      };
    }
  });

  // 묶음 2 - 형식 B (번호 4) - 4단계: 글상자 어림 학생 찾기
  T.push({
    id: 'w32803',
    name: '그릇의 들이를 가장 적절히 어림한 친구 찾기',
    pages: [4],
    level: 4,
    gen(R) {
      const names = R.sample(['유성', '현우', '정구', '민재', '태윤', '서진', '지우', '하준'], 5);
      const vessel = R.pick(['수조', '양동이', '냄비', '주전자']);
      const goodPool = [
        vessel + '에 1 L 물병으로 1번, 800 mL 물병으로 1번쯤 들어갈 것 같아. 들이는 약 1800 mL야.',
        vessel + '에 1 L 물병으로 2번쯤 들어갈 것 같아. 들이는 약 2 L야.',
        vessel + '에 500 mL 물병으로 3번쯤 들어갈 것 같아. 들이는 약 1500 mL야.',
        vessel + '에 1 L 물병으로 1번, 500 mL 물병으로 1번쯤 들어갈 것 같아. 들이는 약 1 L 500 mL야.',
        vessel + '에 500 mL 물병으로 4번쯤 들어갈 것 같아. 들이는 약 2000 mL야.'
      ];
      const badPool = [
        vessel + '에 1 L 물병으로 2번쯤 들어갈 것 같아. 들이는 약 200 mL야.',
        vessel + '에 500 mL 물병으로 3번쯤 들어갈 것 같아. 들이는 약 2 L야.',
        vessel + '에 1 L 물병으로 3번쯤 들어갈 것 같아. 들이는 약 300 mL야.',
        vessel + '에 500 mL 물병으로 2번쯤 들어갈 것 같아. 들이는 약 10 L야.',
        vessel + '에 1 L 물병으로 1번, 400 mL 물병으로 1번쯤 들어갈 것 같아. 들이는 약 500 mL야.',
        vessel + '에 200 mL 컵으로 3번쯤 들어갈 것 같아. 들이는 약 6 L야.'
      ];
      const goodSent = R.pick(goodPool);
      const badSents = R.sample(badPool, 4);
      const idx = R.int(0, 4);
      const lines = [];
      for (let i = 0, b = 0; i < 5; i++) {
        lines.push('• ' + names[i] + ' : ' + (i === idx ? goodSent : badSents[b++]));
      }
      const figure = {
        tool: 'drawCapacityDiagE103H',
        input: { mode: 'box', lines: lines.flatMap((x) => x.replace('. 들이는', '.\n들이는').split('\n')) }
      };
      const ch = H.choices(R, names[idx], names.filter((_, i) => i !== idx));
      return {
        question: vessel + '의 들이를 가장 적절히 어림한 친구는 누구인지 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '1 L = 1000 mL임을 이용하여 들어가는 물병의 들이를 합해 보면 가장 적절히 어림한 친구는 ' + names[idx] + '이다.'
      };
    }
  });

  // 묶음 3 (번호 5, 6) - 3단계: 막대 그림과 L, mL 덧셈
  T.push({
    id: 'w32804',
    name: '그림을 보고 들이의 덧셈하기 (받아올림 없음)',
    pages: [5, 6],
    level: 3,
    gen(R) {
      const aL = R.int(1, 3);
      const bL = R.int(1, 3);
      const aM_h = R.int(1, 7);
      const bM_h = R.int(1, 9 - aM_h);
      const aM = aM_h * 100;
      const bM = bM_h * 100;
      const sumL = aL + bL;
      const sumM = aM + bM;

      const figure = {
        tool: 'drawCapBarsOpw328',
        input: {
          op: '+',
          aL, aM, bL, bM,
          blanks: ['㉠', '㉡', '㉢', '㉣']
        }
      };

      const corr = `㉠ ${sumL}, ㉡ ${sumM}, ㉢ ${sumL}, ㉣ ${sumM}`;
      const wrongs = [
        `㉠ ${sumL + 1}, ㉡ ${sumM}, ㉢ ${sumL + 1}, ㉣ ${sumM}`,
        `㉠ ${sumL}, ㉡ ${sumM - 100}, ㉢ ${sumL}, ㉣ ${sumM - 100}`,
        `㉠ ${sumL}, ㉡ ${sumM + 100}, ㉢ ${sumL}, ㉣ ${sumM + 100}`,
        `㉠ ${Math.max(1, aL)}, ㉡ ${sumM}, ㉢ ${sumL}, ㉣ ${aM}`,
        `㉠ ${sumL}, ㉡ ${aM}, ㉢ ${sumL}, ㉣ ${bM}`
      ];
      const ch = H.choices(R, corr, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aL}\\text{ L }${aM}\\text{ mL} + ${bL}\\text{ L }${bM}\\text{ mL} = ${sumL}\\text{ L }${sumM}\\text{ mL}$이므로 ㉠, ㉢은 $${sumL}$, ㉡, ㉣은 $${sumM}$이다.`
      };
    }
  });

  // 묶음 4 (번호 7, 8) - 3단계: 막대 그림과 L, mL 뺄셈
  T.push({
    id: 'w32805',
    name: '그림을 보고 들이의 뺄셈하기 (받아내림 없음)',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const aL = R.int(2, 4);
      const bL = R.int(1, aL - 1);
      const aM_h = R.int(5, 9);
      const bM_h = R.int(4, aM_h - 1);
      const aM = aM_h * 100;
      const bM = bM_h * 100;
      const diffL = aL - bL;
      const diffM = aM - bM;

      const figure = {
        tool: 'drawCapBarsOpw328',
        input: {
          op: '−',
          aL, aM, bL, bM,
          blanks: ['㉠', '㉡', '㉢', '㉣']
        }
      };

      const corr = `㉠ ${diffL}, ㉡ ${diffM}, ㉢ ${diffL}, ㉣ ${diffM}`;
      const wrongs = [
        `㉠ ${diffL + 1}, ㉡ ${diffM}, ㉢ ${diffL + 1}, ㉣ ${diffM}`,
        `㉠ ${diffL}, ㉡ ${diffM + 100}, ㉢ ${diffL}, ㉣ ${diffM + 100}`,
        `㉠ ${aL + bL}, ㉡ ${diffM}, ㉢ ${aL + bL}, ㉣ ${diffM}`,
        `㉠ ${diffL}, ㉡ ${aM + bM}, ㉢ ${diffL}, ㉣ ${aM + bM}`,
        `㉠ ${diffL}, ㉡ ${diffM === 100 ? 300 : diffM - 100}, ㉢ ${diffL}, ㉣ ${diffM === 100 ? 300 : diffM - 100}`
      ];
      const ch = H.choices(R, corr, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aL}\\text{ L }${aM}\\text{ mL} - ${bL}\\text{ L }${bM}\\text{ mL} = ${diffL}\\text{ L }${diffM}\\text{ mL}$이므로 ㉠, ㉢은 $${diffL}$, ㉡, ㉣은 $${diffM}$이다.`
      };
    }
  });

  // 묶음 5 (번호 9, 10) - 3단계: 받아올림이 있는 들이의 세로셈
  T.push({
    id: 'w32806',
    name: '받아올림이 있는 들이의 덧셈 세로셈',
    pages: [9, 10],
    level: 3,
    gen(R) {
      const aL = R.int(1, 6);
      const bL = R.int(1, 6);
      const aM_h = R.int(4, 9);
      const bM_h = R.int(11 - aM_h, 9);
      const aM = aM_h * 100;
      const bM = bM_h * 100;
      const sumL = aL + bL + 1;
      const sumM = aM + bM - 1000;

      const figure = {
        tool: 'drawCapVertE104H',
        input: {
          mode: 'single',
          op: '+',
          aL, aM, bL, bM,
          carry: '㉠',
          res: ['㉡', '㉢']
        }
      };

      const corr = `㉠ 1, ㉡ ${sumL}, ㉢ ${sumM}`;
      const wrongs = [
        `㉠ 1, ㉡ ${aL + bL}, ㉢ ${sumM}`,
        `㉠ 1, ㉡ ${sumL}, ㉢ ${aM + bM}`,
        `㉠ 2, ㉡ ${sumL + 1}, ㉢ ${sumM}`,
        `㉠ 1, ㉡ ${sumL + 1}, ㉢ ${sumM + 100}`,
        `㉠ 1, ㉡ ${aL + bL}, ㉢ ${aM + bM}`
      ];
      const ch = H.choices(R, corr, wrongs);

      return {
        question: '세로셈을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aM}\\text{ mL} + ${bM}\\text{ mL} = 1\\text{ L }${sumM}\\text{ mL}$이므로 $1\\text{ L}$를 받아올림하면 ㉠은 $1$, ㉡은 $${sumL}$, ㉢은 $${sumM}$이다.`
      };
    }
  });

  // 묶음 6, 7 - 형식 A (번호 11, 12-(2)) - 4단계: 받아내림 빈칸 4개 (㉠, ㉡, ㉢, ㉣)
  T.push({
    id: 'w32807',
    name: '받아내림이 있는 들이의 뺄셈 세로셈 (빈칸 4개)',
    pages: [11, 12],
    level: 4,
    gen(R) {
      const aL = R.int(4, 9);
      const bL = R.int(1, aL - 2);
      const aM_h = R.int(1, 6);
      const bM_h = R.int(aM_h + 1, 9);
      const aM = aM_h * 100;
      const bM = bM_h * 100;

      const askAddedMl = R.int(0, 1) === 1; // 번호 11은 1000, 번호 12(2)는 1000+aM
      const topLVal = aL - 1;
      const topMVal = askAddedMl ? 1000 : (1000 + aM);
      const resLVal = topLVal - bL;
      const resMVal = 1000 + aM - bM;

      const figure = {
        tool: 'drawCapBorrowVertw328',
        input: {
          aL, aM, bL, bM,
          topL: '㉠',
          topM: '㉡',
          resL: '㉢',
          resM: '㉣'
        }
      };

      const corr = `㉠ ${topLVal}, ㉡ ${topMVal}, ㉢ ${resLVal}, ㉣ ${resMVal}`;
      const altTopM = askAddedMl ? (1000 + aM) : 1000;
      const wrongs = [
        `㉠ ${aL}, ㉡ ${topMVal}, ㉢ ${aL - bL}, ㉣ ${resMVal}`,
        `㉠ ${topLVal}, ㉡ ${altTopM}, ㉢ ${resLVal + 1}, ㉣ ${resMVal}`,
        `㉠ ${topLVal}, ㉡ ${topMVal}, ㉢ ${resLVal}, ㉣ ${bM - aM}`,
        `㉠ ${topLVal - 1}, ㉡ ${topMVal}, ㉢ ${resLVal - 1}, ㉣ ${resMVal}`,
        `㉠ ${topLVal}, ㉡ ${topMVal}, ㉢ ${aL - bL}, ㉣ ${bM - aM}`
      ];
      const ch = H.choices(R, corr, wrongs);

      return {
        question: (askAddedMl
          ? '1 L를 1000 mL로 받아내림하여 계산하려고 합니다. ㉠(남은 L), ㉡(받아내린 mL), ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.'
          : '1 L를 1000 mL로 받아내림하여 계산하려고 합니다. ㉠(남은 L), ㉡(받아내려 더한 mL), ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.'),
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aL}\\text{ L}$에서 $1\\text{ L}(1000\\text{ mL})$를 받아내림하면 ㉠은 $${topLVal}$, ㉡은 $${topMVal}$이고, 빼면 ㉢은 $${resLVal}$, ㉣은 $${resMVal}$이다.`
      };
    }
  });

  // 묶음 7 - 형식 B (번호 12-(1)) - 4단계: 받아내림 빈칸 3개 (㉠, ㉡, ㉢)
  T.push({
    id: 'w32808',
    name: '받아내림이 있는 들이의 뺄셈 세로셈 (빈칸 3개)',
    pages: [12],
    level: 4,
    gen(R) {
      const aL = R.int(4, 9);
      const bL = R.int(1, aL - 2);
      const aM_h = R.int(1, 7);
      const bM_h = R.int(aM_h + 1, 9);
      const aM = aM_h * 100;
      const bM = bM_h * 100;

      const topLVal = aL - 1;
      const resLVal = topLVal - bL;
      const resMVal = 1000 + aM - bM;

      const figure = {
        tool: 'drawCapBorrowVertw328',
        input: {
          aL, aM, bL, bM,
          topL: '㉠',
          resL: '㉡',
          resM: '㉢'
        }
      };

      const corr = `㉠ ${topLVal}, ㉡ ${resLVal}, ㉢ ${resMVal}`;
      const wrongs = [
        `㉠ ${aL}, ㉡ ${aL - bL}, ㉢ ${resMVal}`,
        `㉠ ${topLVal}, ㉡ ${aL - bL}, ㉢ ${resMVal}`,
        `㉠ ${topLVal}, ㉡ ${resLVal}, ㉢ ${bM - aM}`,
        `㉠ ${topLVal - 1}, ㉡ ${resLVal - 1}, ㉢ ${resMVal}`,
        `㉠ ${aL}, ㉡ ${resLVal}, ㉢ ${bM - aM}`
      ];
      const ch = H.choices(R, corr, wrongs);

      return {
        question: '세로셈을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aL}\\text{ L}$에서 $1\\text{ L}$를 받아내림하면 ㉠은 $${topLVal}$이고, $${1000 + aM}\\text{ mL} - ${bM}\\text{ mL} = ${resMVal}\\text{ mL}$이므로 ㉡은 $${resLVal}$, ㉢은 $${resMVal}$이다.`
      };
    }
  });

  // 묶음 8, 11 (번호 13, 14, 19, 20) - 4단계: 들이의 덧셈 문장제
  T.push({
    id: 'w32809',
    name: '들이의 덧셈 문장제 (받아올림 있음)',
    pages: [13, 14, 19, 20],
    level: 4,
    gen(R) {
      const p1 = R.pick(['주호', '승진이', '자영이', '민수', '서연이', '지호']);
      const p2 = R.pick(['경준이', '동생', '누나', '하은이', '도윤이']);
      const aL = R.int(2, 7);
      const bL = R.int(1, 6);
      const aM = R.int(3, 9) * 100;
      const bM = R.int(11 - aM / 100, 9) * 100;
      const useMlOnly = R.int(0, 1) === 1; // 번호 13처럼 2300 mL 형태 섞기

      const totalMl = (aL + bL) * 1000 + aM + bM;
      const resL = Math.floor(totalMl / 1000);
      const resM = totalMl % 1000;

      const bText = useMlOnly ? `$${bL * 1000 + bM}\\text{ mL}$` : `$${bL}\\text{ L }${bM}\\text{ mL}$`;
      const templates = [
        `${p1}${H.josa(p1, '은는') === '은' ? '이는' : '는'} 빈 항아리에 물을 $${aL}\\text{ L }${aM}\\text{ mL}$ 부었고, ${p2}${H.josa(p2, '은는') === '은' ? '이는' : '는'} 같은 항아리에 물을 ${bText} 부었습니다. 항아리에 들어 있는 물의 양은 모두 얼마인지 고르세요.`,
        `${p1}${H.josa(p1, '은는') === '은' ? '이는' : '는'} 어제 화단에 $${aL}\\text{ L }${aM}\\text{ mL}$의 물을 주었고, 오늘은 ${bText}의 물을 주었습니다. ${p1}${H.josa(p1, '은는') === '은' ? '이가' : '가'} 이틀 동안 화단에 준 물의 양은 모두 얼마인지 고르세요.`,
        `물통에 물이 $${aL}\\text{ L }${aM}\\text{ mL}$ 들어 있는데 이 물통에 물을 ${bText} 더 부었습니다. 지금 물통에 들어 있는 물의 양은 모두 얼마인지 고르세요.`,
        `${p1}${H.josa(p1, '은는') === '은' ? '이는' : '는'} 욕조에 $${aL}\\text{ L }${aM}\\text{ mL}$의 물을 채우고 잠시 후 ${bText}의 물을 더 채웠습니다. ${p1}${H.josa(p1, '은는') === '은' ? '이가' : '가'} 욕조에 채운 물의 양은 모두 얼마인지 고르세요.`
      ];
      const question = R.pick(templates);

      const corr = `${resL} L ${resM} mL`;
      const wrongs = [
        `${resL - 1} L ${resM} mL`,
        `${resL} L ${resM + 100} mL`,
        `${resL + 1} L ${resM} mL`,
        `${resL - 1} L ${resM + 200} mL`,
        `${resL} L ${Math.max(100, resM - 100)} mL`
      ];
      const ch = H.choices(R, corr, wrongs);

      return {
        question,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aL}\\text{ L }${aM}\\text{ mL} + ${bL}\\text{ L }${bM}\\text{ mL} = ${resL}\\text{ L }${resM}\\text{ mL}$이다.`
      };
    }
  });

  // 묶음 9 (번호 15, 16) - 3단계: 받아올림이 없는 들이의 덧셈 세로셈
  T.push({
    id: 'w32810',
    name: '받아올림이 없는 들이의 덧셈 세로셈',
    pages: [15, 16],
    level: 3,
    gen(R) {
      const aL = R.int(1, 6);
      const bL = R.int(1, 5);
      const aM_h = R.int(1, 7);
      const bM_h = R.int(1, 9 - aM_h);
      const aM = aM_h * 100;
      const bM = bM_h * 100;
      const resL = aL + bL;
      const resM = aM + bM;

      const figure = {
        tool: 'drawCapVertE104H',
        input: {
          mode: 'single',
          op: '+',
          aL, aM, bL, bM,
          res: ['㉠', '㉡']
        }
      };

      const corr = `㉠ ${resL}, ㉡ ${resM}`;
      const wrongs = [
        `㉠ ${resL + 1}, ㉡ ${resM}`,
        `㉠ ${resL}, ㉡ ${resM + 100}`,
        `㉠ ${Math.max(1, aL - bL)}, ㉡ ${resM}`,
        `㉠ ${resL - 1}, ㉡ ${resM}`,
        `㉠ ${resL}, ㉡ ${Math.max(100, resM - 100)}`
      ];
      const ch = H.choices(R, corr, wrongs);

      return {
        question: '세로셈을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aL}\\text{ L }${aM}\\text{ mL} + ${bL}\\text{ L }${bM}\\text{ mL} = ${resL}\\text{ L }${resM}\\text{ mL}$이므로 ㉠은 $${resL}$, ㉡은 $${resM}$이다.`
      };
    }
  });

  // 묶음 10 (번호 17, 18) - 3단계: 받아내림이 없는 들이의 뺄셈 세로셈
  T.push({
    id: 'w32811',
    name: '받아내림이 없는 들이의 뺄셈 세로셈',
    pages: [17, 18],
    level: 3,
    gen(R) {
      const aL = R.int(3, 9);
      const bL = R.int(1, aL - 1);
      const aM_h = R.int(3, 9);
      const bM_h = R.int(1, aM_h - 1);
      const aM = aM_h * 100;
      const bM = bM_h * 100;
      const resL = aL - bL;
      const resM = aM - bM;

      const figure = {
        tool: 'drawCapVertE104H',
        input: {
          mode: 'single',
          op: '-',
          aL, aM, bL, bM,
          res: ['㉠', '㉡']
        }
      };

      const corr = `㉠ ${resL}, ㉡ ${resM}`;
      const wrongs = [
        `㉠ ${resL + 1}, ㉡ ${resM}`,
        `㉠ ${resL}, ㉡ ${resM + 100}`,
        `㉠ ${aL + bL}, ㉡ ${resM}`,
        `㉠ ${resL}, ㉡ ${aM + bM}`,
        `㉠ ${resL + 1}, ㉡ ${resM + 100}`
      ];
      const ch = H.choices(R, corr, wrongs);

      return {
        question: '세로셈을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aL}\\text{ L }${aM}\\text{ mL} - ${bL}\\text{ L }${bM}\\text{ mL} = ${resL}\\text{ L }${resM}\\text{ mL}$이므로 ㉠은 $${resL}$, ㉡은 $${resM}$이다.`
      };
    }
  });

  // 묶음 12 (번호 21, 22) - 4단계: 들이의 뺄셈 문장제 (받아내림 있음)
  T.push({
    id: 'w32812',
    name: '들이의 뺄셈 문장제 (받아내림 있음)',
    pages: [21, 22],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1); // 0: 정수 L에서 빼기(번호 21), 1: L mL에서 mL 빼기(번호 22)
      const name = R.pick(['선화', '민수', '지영이', '현우', '수아', '도윤이']);
      const drink = R.pick(['물', '주스', '우유', '매실차', '보리차']);

      let aL, aM, bL, bM, question, sol;
      if (mode === 0) {
        aL = R.int(3, 8);
        aM = 0;
        bL = R.int(1, aL - 2);
        bM = R.int(1, 9) * 100 + R.pick([0, 20, 50, 80]);
        question = `${drink}${H.josa(drink, '이가')} $${aL}\\text{ L}$ 있습니다. 이 중에서 $${bL}\\text{ L }${bM}\\text{ mL}$를 마셨습니다. 남은 ${drink}${H.josa(drink, '은는')} 얼마인지 고르세요.`;
      } else {
        aL = R.int(2, 6);
        aM = R.int(1, 6) * 100;
        bL = 0;
        bM = R.int(aM / 100 + 1, 9) * 100;
        question = `${name}${H.josa(name, '은는') === '은' ? '이는' : '는'} 냉장고에 있던 ${drink} $${aL}\\text{ L }${aM}\\text{ mL}$ 중에서 $${bM}\\text{ mL}$를 마셨습니다. 남은 ${drink}${H.josa(drink, '은는')} 얼마인지 고르세요.`;
      }

      const diffMl = (aL * 1000 + aM) - (bL * 1000 + bM);
      const resL = Math.floor(diffMl / 1000);
      const resM = diffMl % 1000;

      const corr = `${resL} L ${resM} mL`;
      const wrongs = [
        `${resL + 1} L ${resM} mL`,
        `${resL} L ${resM + 100} mL`,
        `${resL + 1} L ${1000 - resM} mL`,
        `${Math.max(1, resL - 1)} L ${resM} mL`,
        `${resL} L ${Math.max(100, resM - 100)} mL`
      ];
      const ch = H.choices(R, corr, wrongs);

      sol = `전체 양에서 마신 양을 빼면 $${resL}\\text{ L }${resM}\\text{ mL}$가 남는다.`;
      return {
        question,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 13 (번호 23, 24) - 3단계: 양팔저울로 세 물건의 무게 비교하기
  T.push({
    id: 'w32813',
    name: '저울로 세 물건의 무게 비교하기',
    pages: [23, 24],
    level: 3,
    gen(R) {
      const itemSets = [
        ['귤', '사과', '수박'],
        ['귤', '배', '수박'],
        ['지우개', '필통', '책'],
        ['연필', '가위', '필통'],
        ['지우개', '수첩', '책'],
        ['풀', '필통', '수박']
      ];
      // heaviest > mid > lightest
      const [lightest, mid, heaviest] = R.pick(itemSets);
      const askHeavyFirst = R.int(0, 1) === 1;

      // 저울 1: mid 와 heaviest 비교, 저울 2: mid 와 lightest 비교
      const flip1 = R.int(0, 1) === 1;
      const flip2 = R.int(0, 1) === 1;

      const scale1 = flip1
        ? { tilt: 1, left: { kind: heaviest, count: 1, label: heaviest }, right: { kind: mid, count: 1, label: mid } }
        : { tilt: -1, left: { kind: mid, count: 1, label: mid }, right: { kind: heaviest, count: 1, label: heaviest } };

      const scale2 = flip2
        ? { tilt: 1, left: { kind: mid, count: 1, label: mid }, right: { kind: lightest, count: 1, label: lightest } }
        : { tilt: -1, left: { kind: lightest, count: 1, label: lightest }, right: { kind: mid, count: 1, label: mid } };

      const figure = {
        tool: 'drawScaleE106H',
        input: {
          mode: 'balance',
          style: 'beam',
          scales: R.shuffle([scale1, scale2]).map((x) => ({ tilt: -x.tilt, left: { items: [{ kind: x.left.kind }], label: x.left.label }, right: { items: [{ kind: x.right.kind }], label: x.right.label } }))
        }
      };

      const corr = askHeavyFirst
        ? `${heaviest}, ${mid}, ${lightest}`
        : `${lightest}, ${mid}, ${heaviest}`;

      const perms = [
        `${heaviest}, ${mid}, ${lightest}`,
        `${heaviest}, ${lightest}, ${mid}`,
        `${mid}, ${heaviest}, ${lightest}`,
        `${mid}, ${lightest}, ${heaviest}`,
        `${lightest}, ${heaviest}, ${mid}`,
        `${lightest}, ${mid}, ${heaviest}`
      ].filter(x => x !== corr);

      const ch = H.choices(R, corr, perms);

      return {
        question: `${mid}, ${heaviest}, ${lightest}의 무게를 비교했습니다. 무게가 ${askHeavyFirst ? '무거운' : '가벼운'} 것부터 차례로 바르게 나열한 것을 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `저울이 내려간 쪽이 더 무거우므로 무거운 것부터 나열하면 ${heaviest}, ${mid}, ${lightest}이고, 가벼운 것부터 나열하면 ${lightest}, ${mid}, ${heaviest}이다.`
      };
    }
  });

  // 묶음 14 (번호 25, 26) - 4단계: 표(바둑돌의 수)로 세 물건의 무게 비교하기
  T.push({
    id: 'w32814',
    name: '바둑돌의 수를 보고 무거운 물건부터 나열하기',
    pages: [25, 26],
    level: 4,
    gen(R) {
      const sets = [
        ['달걀', '귤', '사과'],
        ['지우개', '연필', '가위'],
        ['풀', '필통', '공책'],
        ['감자', '양파', '고구마'],
        ['오이', '당근', '참외']
      ];
      const items = R.pick(sets);
      const counts = R.sample([4, 6, 8, 10, 12, 14, 15, 17, 19], 3);
      const paired = items.map((name, i) => ({ name, c: counts[i] }));

      const figure = {
        tool: 'drawWeightBoxE106H',
        input: {
          mode: 'table',
          headers: ['물건', paired[0].name, paired[1].name, paired[2].name],
          rows: [['바둑돌의 수', `${paired[0].c}개`, `${paired[1].c}개`, `${paired[2].c}개`]]
        }
      };

      const sorted = paired.slice().sort((a, b) => b.c - a.c);
      const corr = `${sorted[0].name}, ${sorted[1].name}, ${sorted[2].name}`;
      const perms = [
        `${paired[0].name}, ${paired[1].name}, ${paired[2].name}`,
        `${paired[0].name}, ${paired[2].name}, ${paired[1].name}`,
        `${paired[1].name}, ${paired[0].name}, ${paired[2].name}`,
        `${paired[1].name}, ${paired[2].name}, ${paired[0].name}`,
        `${paired[2].name}, ${paired[0].name}, ${paired[1].name}`,
        `${paired[2].name}, ${paired[1].name}, ${paired[0].name}`
      ].filter(x => x !== corr);

      const ch = H.choices(R, corr, perms);

      return {
        question: '양팔저울과 바둑돌을 사용하여 물건들의 무게를 재었더니 다음과 같았습니다. 무거운 물건부터 차례로 쓴 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `바둑돌의 수가 많을수록 더 무거운 물건이므로 무거운 것부터 차례로 쓰면 ${corr}이다.`
      };
    }
  });

  // 묶음 15 (번호 27) - 4단계: 동전 개수로 두 물건의 무게 차 구하기
  T.push({
    id: 'w32815',
    name: '동전 개수로 두 과일의 무게 비교하기',
    pages: [27],
    level: 4,
    gen(R) {
      const pairs = [
        ['복숭아', '참외'], ['사과', '배'], ['귤', '오렌지'], ['감자', '고구마'], ['토마토', '자두']
      ];
      const [item1, item2] = R.pick(pairs);
      const c1 = R.int(21, 55);
      let c2 = c1 + R.pick([-16, -14, -12, -9, -7, 7, 9, 11, 12, 14, 16]);
      if (c2 < 10) c2 = c1 + 12;

      const heavier = c1 > c2 ? item1 : item2;
      const lighter = c1 > c2 ? item2 : item1;
      const diff = Math.abs(c1 - c2);

      const corr = `${heavier}, ${diff}개`;
      const wrongs = [
        `${lighter}, ${diff}개`,
        `${heavier}, ${diff + 2}개`,
        `${lighter}, ${diff + 2}개`,
        `${heavier}, ${c1 + c2}개`,
        `${heavier}, ${Math.max(1, diff - 2)}개`
      ];
      const ch = H.choices(R, corr, wrongs);

      return {
        question: `양팔저울을 이용하여 ${item1}${H.josa(item1, '과와')} ${item2}의 무게를 재었습니다. ${item1}${H.josa(item1, '은는')} 동전 $${c1}$개의 무게와 같고, ${item2}${H.josa(item2, '은는')} 동전 $${c2}$개의 무게와 같습니다. 어느 것이 동전 몇 개만큼 더 무거운지 바르게 짝 지은 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${Math.max(c1, c2)} - ${Math.min(c1, c2)} = ${diff}$이므로 ${heavier}${H.josa(heavier, '이가')} 동전 $${diff}$개만큼 더 무겁다.`
      };
    }
  });

  // 묶음 16 (번호 28) - 2단계: 동전 개수로 두 물건 중 더 무거운 것의 동전 개수/차이 찾기
  T.push({
    id: 'w32816',
    name: '동전으로 잰 두 물건의 무게 비교하기',
    pages: [28],
    level: 2,
    gen(R) {
      const pairs = [
        ['리모컨', '휴대전화'], ['필통', '수첩'], ['물병', '도시락'], ['사전', '공책'], ['가위', '스테이플러']
      ];
      const [item1, item2] = R.pick(pairs);
      const c1 = R.int(35, 75);
      let c2 = c1 + R.pick([-12, -8, -6, 6, 8, 12]);
      const heavier = c1 > c2 ? item1 : item2;
      const lighter = c1 > c2 ? item2 : item1;
      const maxC = Math.max(c1, c2);
      const minC = Math.min(c1, c2);
      const diff = maxC - minC;

      const corr = `${heavier} (동전 ${diff}개만큼 더 무거움)`;
      const wrongs = [
        `${lighter} (동전 ${diff}개만큼 더 무거움)`,
        `${heavier} (동전 ${diff + 4}개만큼 더 무거움)`,
        `${lighter} (동전 ${diff + 4}개만큼 더 무거움)`,
        `${heavier} (동전 ${c1 + c2}개만큼 더 무거움)`
      ];
      const ch = H.choices(R, corr, wrongs);

      return {
        question: `${item1}${H.josa(item1, '은는')} $500$원짜리 동전 $${c1}$개의 무게와 같고, ${item2}${H.josa(item2, '은는')} $500$원짜리 동전 $${c2}$개의 무게와 같습니다. 두 물건 중에서 어느 것이 동전 몇 개만큼 더 무거운지 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${maxC} > ${minC}$이므로 ${heavier}${H.josa(heavier, '이가')} 동전 $${maxC} - ${minC} = ${diff}$(개)만큼 더 무겁다.`
      };
    }
  });

  // 묶음 17 (번호 29, 30) - 4단계: 두 저울을 보고 단위 물건(클립) 몇 개와 같은지 구하기
  T.push({
    id: 'w32817',
    name: '두 저울을 보고 물건의 무게를 클립의 수로 구하기',
    pages: [29, 30],
    level: 4,
    gen(R) {
      const mainKind = R.pick(['지우개', '사과', '귤', '감자', '고구마', '풀', '가위', '필통']);
      const b2 = R.pick([2, 2, 2, 3]); // 두 번째 저울의 바둑돌 수
      const mult = R.int(2, b2 === 2 ? 4 : 3); // 배수
      const b1 = b2 * mult;         // 첫 번째 저울의 바둑돌 수
      const clipPerUnit = b2 === 2 ? R.int(3, 5) : 3;
      const c2 = b2 * clipPerUnit;  // 두 번째 저울의 클립 수
      const ans = b1 * clipPerUnit; // 정답 클립 수

      const figure = {
        tool: 'drawWeightBalanceE105H',
        input: {
          mode: 'panScales',
          scales: [
            {
              tilt: 0,
              left: { kind: mainKind, count: 1, label: `${mainKind} 1개` },
              right: { kind: '바둑돌', count: Math.min(b1, 9), label: `바둑돌 ${b1}개` }
            },
            {
              tilt: 0,
              left: { kind: '바둑돌', count: b2, label: `바둑돌 ${b2}개` },
              right: { kind: '클립', count: Math.min(c2, 10), label: `클립 ${c2}개` }
            }
          ]
        }
      };

      return {
        question: `저울을 사용하여 무게를 잰 것입니다. ${mainKind} $1$개의 무게는 클립 몇 개의 무게와 같은지 구하세요.`,
        figure,
        answer: ans,
        solution: `바둑돌 $${b2}$개의 무게가 클립 $${c2}$개의 무게와 같으므로 바둑돌 $1$개는 클립 $${clipPerUnit}$개의 무게와 같다. 따라서 바둑돌 $${b1}$개와 무게가 같은 ${mainKind} $1$개는 클립 $${b1} \\times ${clipPerUnit} = ${ans}$(개)의 무게와 같다.`
      };
    }
  });

  // 묶음 18 (번호 31, 32, 33, 34) - 2단계: 무게 읽기
  T.push({
    id: 'w32818',
    name: '주어진 무게 바르게 읽기',
    pages: [31, 32, 33, 34],
    level: 2,
    gen(R) {
      const kg = R.int(2, 15);
      const g = R.int(1, 9) * 100 + R.pick([0, 20, 40, 50, 80]);

      const figure = {
        tool: 'drawWeightBoxE105H',
        input: {
          mode: 'textBox',
          sub: 'cards',
          cards: [`${kg} kg ${g} g`]
        }
      };

      const corr = `${kg} 킬로그램 ${g} 그램`;
      const wrongs = [
        `${kg} 그램 ${g} 킬로그램`,
        `${kg} 킬로그램 ${g} 킬로그램`,
        `${kg} 그램 ${g} 그램`,
        `${kg} 톤 ${g} 그램`,
        `${g} 킬로그램 ${kg} 그램`
      ];
      const ch = H.choices(R, corr, wrongs);

      return {
        question: '주어진 무게를 바르게 읽은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\text{kg}$은 킬로그램, $\\text{g}$은 그램이라고 읽으므로 $${kg}\\text{ kg }${g}\\text{ g}$은 ${corr}이라고 읽는다.`
      };
    }
  });

  // 묶음 19 (번호 35, 36, 37, 38) - 3단계: 저울의 눈금을 읽어 몇 g인지 쓰기
  T.push({
    id: 'w32819',
    name: '저울의 눈금을 읽어 무게를 g으로 나타내기',
    pages: [35, 36, 37, 38],
    level: 3,
    gen(R) {
      const items = [
        { kind: '신발', name: '신발' },
        { kind: '물병', name: '물병' },
        { kind: '국어사전', name: '국어사전' },
        { kind: '파인애플', name: '파인애플' },
        { kind: '바나나', name: '바나나' },
        { kind: '사과', name: '사과' },
        { kind: '배', name: '배' },
        { kind: '필통', name: '필통' }
      ];
      const item = R.pick(items);
      const useZoom = true;
      const maxKg = 2;
      const valueG = R.int(1, 19) * 100;

      const figure = {
        tool: 'drawScaleE106H',
        input: {
          mode: 'dial',
          scales: [
            {
              maxKg: maxKg,
              valueG: valueG,
              items: [{ kind: item.kind, count: 1 }],
              zoom: useZoom
            }
          ]
        }
      };

      const kgPart = Math.floor(valueG / 1000);
      const gPart = valueG % 1000;
      const explain = kgPart > 0
        ? (gPart > 0 ? `$${kgPart}\\text{ kg }${gPart}\\text{ g} = ${valueG}\\text{ g}$` : `$${kgPart}\\text{ kg} = ${valueG}\\text{ g}$`)
        : `$${valueG}\\text{ g}$`;

      return {
        question: `${item.name}${H.josa(item.name, '을를')} 저울에 달아 보니 아래와 같았습니다. ${item.name}의 무게는 몇 $\\text{g}$인지 수를 쓰세요.`,
        figure,
        answer: valueG,
        solution: `저울의 눈금이 가리키는 무게는 ${explain}이다.`
      };
    }
  });

  // 묶음 20 (번호 39) - 3단계: kg과 g의 단위 변환 (2문항 묶음 객관식)
  T.push({
    id: 'w32820',
    name: 'kg과 g의 단위 바꾸기 (복합)',
    pages: [39],
    level: 3,
    gen(R) {
      const kg1 = R.int(2, 9);
      const g1 = R.int(1, 9) * 100;
      const ans1 = kg1 * 1000 + g1;

      const kg2 = R.int(2, 9);
      const g2 = R.int(1, 9) * 100 + R.pick([0, 50]);
      const total2 = kg2 * 1000 + g2;

      const figure = {
        tool: 'drawWeightCalcE107H',
        input: {
          mode: 'exprBox',
          lines: [
            `(1) ${kg1} kg ${g1} g = [㉠] g`,
            `(2) ${total2} g = [㉡] kg [㉢] g`
          ]
        }
      };

      const corr = `㉠ ${ans1}, ㉡ ${kg2}, ㉢ ${g2}`;
      const wrongs = [
        `㉠ ${kg1 * 100 + g1}, ㉡ ${kg2}, ㉢ ${g2}`,
        `㉠ ${ans1}, ㉡ ${kg2 * 10}, ㉢ ${g2}`,
        `㉠ ${ans1}, ㉡ ${kg2}, ㉢ ${g2 / 10}`,
        `㉠ ${ans1 + 100}, ㉡ ${kg2 + 1}, ㉢ ${g2}`,
        `㉠ ${kg1 * 1000 + g1 / 10}, ㉡ ${kg2}, ㉢ ${g2}`
      ];
      const ch = H.choices(R, corr, wrongs);

      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1\\text{ kg} = 1000\\text{ g}$이므로 $${kg1}\\text{ kg }${g1}\\text{ g} = ${ans1}\\text{ g}$이고, $${total2}\\text{ g} = ${kg2}\\text{ kg }${g2}\\text{ g}$이다.`
      };
    }
  });

  // 묶음 21 (번호 40) - 2단계: 몇 kg 몇 g을 몇 g으로 바꾸기 (단답)
  T.push({
    id: 'w32821',
    name: '몇 kg 몇 g을 g으로 나타내기',
    pages: [40],
    level: 2,
    gen(R) {
      const kg = R.int(1, 9);
      const g = R.int(1, 9) * 100 + R.pick([0, 50]);
      const ans = kg * 1000 + g;

      const figure = {
        tool: 'drawWeightCalcE107H',
        input: {
          mode: 'exprBox',
          lines: [`${kg} kg ${g} g = [□] g`]
        }
      };

      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure,
        answer: ans,
        solution: `$1\\text{ kg} = 1000\\text{ g}$이므로 $${kg}\\text{ kg }${g}\\text{ g} = ${ans}\\text{ g}$이다.`
      };
    }
  });

  // 묶음 22 (번호 41, 42) - 3단계: 무게가 다른 하나 찾기
  T.push({
    id: 'w32822',
    name: '나타내는 무게가 다른 하나 찾기',
    pages: [41, 42],
    level: 3,
    gen(R) {
      const kg = R.int(2, 8);
      const useTens = R.int(0, 1) === 1; // 번호 41처럼 80 g 또는 번호 42처럼 900 g
      const g = useTens ? R.int(1, 9) * 10 : R.int(1, 9) * 100;
      const total = kg * 1000 + g;
      const wrongVal = useTens
        ? `${kg} kg ${g * 10} g`
        : `${kg} kg보다 ${g / 10} g 더 무거운 무게`;

      const sameList = [
        `${kg} kg ${g} g`,
        `${total} g`,
        `${kg} kg보다 ${g} g 더 무거운 무게`,
        `${kg * 1000} g보다 ${g} g 더 무거운 무게`,
        `${total - 100} g보다 100 g 더 무거운 무게`
      ];

      const ch = H.choices(R, wrongVal, sameList);

      return {
        question: '나타내는 무게가 다른 하나는 어느 것인지 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: `나머지는 모두 $${kg}\\text{ kg }${g}\\text{ g}(=${total}\\text{ g})$을 나타내지만, '${wrongVal}'만 나타내는 무게가 다르다.`
      };
    }
  });

  // 묶음 23 (번호 43, 44) - 3단계: 가장 무거운 것 찾기
  T.push({
    id: 'w32823',
    name: '여러 가지 무게 중 가장 무거운 것 찾기',
    pages: [43, 44],
    level: 3,
    gen(R) {
      const baseKg = R.int(2, 8);
      const candidates = [
        { text: `${baseKg} kg 960 g`, val: baseKg * 1000 + 960 },
        { text: `${baseKg} kg 900 g`, val: baseKg * 1000 + 900 },
        { text: `${baseKg * 1000 + 600} g`, val: baseKg * 1000 + 600 },
        { text: `${baseKg * 1000 + 90} g`, val: baseKg * 1000 + 90 },
        { text: `${baseKg} kg 60 g`, val: baseKg * 1000 + 60 },
        { text: `${baseKg} kg`, val: baseKg * 1000 },
        { text: `${baseKg - 1} kg 800 g`, val: (baseKg - 1) * 1000 + 800 }
      ];
      const picked = R.sample(candidates, 5);
      picked.sort((a, b) => b.val - a.val);
      const corr = picked[0].text;
      const wrongs = picked.slice(1).map(x => x.text);

      const ch = H.choices(R, corr, wrongs);

      return {
        question: '다음 중 가장 무거운 것은 어느 것인지 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: `모두 $\\text{g}$ 단위로 바꾸어 비교하면 가장 무거운 것은 ${corr}($=${picked[0].val}\\text{ g}$)이다.`
      };
    }
  });

  // 묶음 24 (번호 45, 46) - 4단계: 전자저울로 몇 개의 무게를 보고 한 개의 무게 어림하기
  T.push({
    id: 'w32824',
    name: '저울에 나타난 전체 무게로 한 개의 무게 구하기',
    pages: [45, 46],
    level: 4,
    gen(R) {
      const fruits = ['사과', '배', '귤', '감자', '고구마', '양파', '당근'];
      const kind = R.pick(fruits);
      const count = R.pick([2, 3, 4]);
      const oneWeight = R.pick({ 사과: [200, 250, 300], 배: [400, 450, 500], 귤: [80, 100, 120], 감자: [100, 150, 200], 고구마: [150, 200, 250], 양파: [150, 200, 250], 당근: [100, 150, 200] }[kind]);
      const totalWeight = count * oneWeight;

      const figure = {
        tool: 'drawWeightBalanceE105H',
        input: {
          mode: 'digitalScale',
          kind: kind,
          count: count,
          weightText: `${totalWeight} g`
        }
      };

      return {
        question: `${kind} $${count}$개의 무게를 재었더니 다음과 같았습니다. ${kind} 한 개의 무게는 약 몇 $\\text{g}$인지 수를 쓰세요.`,
        figure,
        answer: oneWeight,
        solution: `${kind} $${count}$개의 무게가 $${totalWeight}\\text{ g}$이므로 ${kind} 한 개의 무게는 약 $${totalWeight} \\div ${count} = ${oneWeight}\\text{ (g)}$이다.`
      };
    }
  });

  // 묶음 25 (번호 47, 48) - 2단계: 물건에 알맞은 무게의 단위 고르기
  T.push({
    id: 'w32825',
    name: '물건에 알맞은 무게의 단위 고르기',
    pages: [47, 48],
    level: 2,
    gen(R) {
      const pool = [
        { kind: '클립', name: '클립 한 개', num: [1, 2], unit: 'g', wrongUnits: ['kg', 't', 'L', 'mL'] },
        { kind: '지우개', name: '지우개 한 개', num: [15, 20, 25], unit: 'g', wrongUnits: ['kg', 't', 'L', 'mL'] },
        { kind: '연필', name: '연필 한 자루', num: [5, 6, 7], unit: 'g', wrongUnits: ['kg', 't', 'L', 'mL'] },
        { kind: '동전', name: '동전 한 개', num: [4, 5, 6], unit: 'g', wrongUnits: ['kg', 't', 'L', 'mL'] },
        { kind: '사과', name: '사과 한 개', num: [250, 300, 350], unit: 'g', wrongUnits: ['kg', 't', 'L', 'mL'] },
        { kind: '수박', name: '수박 한 통', num: [5, 6, 7], unit: 'kg', wrongUnits: ['g', 't', 'L', 'mL'] },
        { kind: '자전거', name: '자전거 한 대', num: [10, 12, 14], unit: 'kg', wrongUnits: ['g', 't', 'L', 'mL'] },
        { kind: '책가방', name: '책가방 한 개', num: [2, 3, 4], unit: 'kg', wrongUnits: ['g', 't', 'L', 'mL'] },
        { kind: '책상', name: '책상 한 개', num: [15, 18, 20], unit: 'kg', wrongUnits: ['g', 't', 'L', 'mL'] },
        { kind: '소파', name: '소파 한 개', num: [40, 45, 50], unit: 'kg', wrongUnits: ['g', 't', 'L', 'mL'] }
      ];
      const item = Object.assign({}, R.pick(pool));
      item.num = R.pick(item.num);

      const figure = {
        tool: 'drawWeightItemsE105H',
        input: {
          mode: 'singleBall',
          kind: item.kind
        }
      };

      const ch = H.choices(R, item.unit, item.wrongUnits);

      return {
        question: `다음 빈칸 ㉠에 들어갈 알맞은 무게의 단위를 고르세요.\n「${item.name}의 무게는 약 $${item.num}$ ㉠입니다.」`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${item.name}의 무게는 약 $${item.num}\\text{ ${item.unit}}$이므로 알맞은 단위는 $\\text{${item.unit}}$이다.`
      };
    }
  });

  // 묶음 26 (번호 49, 50) - 2단계: 무게가 1 t보다 무거운 것 찾기
  T.push({
    id: 'w32826',
    name: '무게가 1 t보다 무거운 것 찾기',
    pages: [49, 50],
    level: 2,
    gen(R) {
      const heavyPool = [
        '버스 1대', '코끼리 1마리', '소방차 1대', '트럭 1대', '기차 1량'
      ];
      const lightPool = [
        '의자 1개', '자전거 2대', '냉장고 1대', '휴대 전화 1개',
        '선풍기 2대', '가습기 5대', '강아지 1마리', '텔레비전 1대',
        '세탁기 1대', '책상 2개', '사과 1상자'
      ];

      const heavy = R.pick(heavyPool);
      const lights = R.sample(lightPool, 4);

      const figure = {
        tool: 'drawWeightBoxE106H',
        input: {
          mode: 'box',
          lines: [
            `• ${heavy}`,
            `• ${lights[0]}`,
            `• ${lights[1]}`,
            `• ${lights[2]}`,
            `• ${lights[3]}`
          ]
        }
      };

      const ch = H.choices(R, heavy, lights);

      return {
        question: '다음 중 무게가 $1\\text{ t}$보다 무거운 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1\\text{ t} = 1000\\text{ kg}$이므로 무게가 $1\\text{ t}$보다 무거운 것은 ${heavy}이다.`
      };
    }
  });

  return {
    unit: 'w328',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w328',e)}}
