// ---- e505a
if(!CALLS['e505a']){CALLS['e505a']=1;try{
/**
 * drawPlaceBlanksE505a(input) : 수와 화살표, 자리별 빈칸 상자(십의 자리, 백의 자리 등)를 그린다.
 * 필드: num(string|number), items([{ place: string, blank: string }])
 * 예시: { num: "438", items: [{ place: "십의 자리", blank: "㉠" }, { place: "백의 자리", blank: "㉡" }] }
 */
function drawPlaceBlanksE505a(input) {
  const num = String(input.num);
  const items = input.items || [];
  const W = 340;
  const isTwo = items.length === 2;
  const H_SVG = isTwo ? 56 : items.length * 42 + 16;
  let svg = `<svg viewBox="0 0 ${W} ${H_SVG}" width="${W}" height="${H_SVG}" xmlns="http://www.w3.org/2000/svg">`;

  function drawArrow(x, y) {
    return `<path d="M ${x} ${y - 3} L ${x + 10} ${y - 3} L ${x + 10} ${y - 8} L ${x + 20} ${y} L ${x + 10} ${y + 8} L ${x + 10} ${y + 3} L ${x} ${y + 3} Z" fill="#ED764B"/>`;
  }

  function drawBox(x, y, w, h, label) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>` +
      `<text x="${x + w / 2}" y="${y + h / 2 + 6}" text-anchor="middle" font-size="16" font-weight="bold" fill="#E2553A" font-family="sans-serif">${label}</text>`;
  }

  if (isTwo && items[0].place.length <= 4) {
    const cy = 28;
    svg += `<text x="12" y="${cy + 6}" font-size="17" font-weight="bold" fill="#1B3A5B" font-family="sans-serif">${num}</text>`;
    svg += drawArrow(54, cy);
    svg += `<text x="82" y="${cy + 6}" font-size="15" fill="#1B3A5B" font-family="sans-serif">${items[0].place}:</text>`;
    svg += drawBox(148, cy - 15, 50, 30, items[0].blank);
    svg += `<text x="202" y="${cy + 6}" font-size="15" fill="#1B3A5B" font-family="sans-serif">, ${items[1].place}:</text>`;
    svg += drawBox(278, cy - 15, 50, 30, items[1].blank);
  } else {
    const numY = H_SVG / 2;
    svg += `<text x="16" y="${numY + 6}" font-size="18" font-weight="bold" fill="#1B3A5B" font-family="sans-serif">${num}</text>`;
    svg += drawArrow(76, numY);
    for (let i = 0; i < items.length; i++) {
      const ry = 26 + i * 40;
      const pText = items[i].place + ':';
      svg += `<text x="112" y="${ry + 6}" font-size="16" fill="#1B3A5B" font-family="sans-serif">${pText}</text>`;
      const boxX = items[i].place.length > 4 ? 225 : 185;
      svg += drawBox(boxX, ry - 15, 64, 30, items[i].blank);
      if (i < items.length - 1) {
        svg += `<text x="${boxX + 70}" y="${ry + 8}" font-size="16" fill="#1B3A5B" font-family="sans-serif">,</text>`;
      }
    }
  }

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawPlaceBlanksE505a: drawPlaceBlanksE505a
};

REGISTER((function (H) {
  const T = [];

  function ceilAt(n, unit) {
    return Math.ceil(n / unit) * unit;
  }
  function floorAt(n, unit) {
    return Math.floor(n / unit) * unit;
  }
  function roundAt(n, unit) {
    return Math.round(n / unit) * unit;
  }

  // 1. 3자리 자연수를 올림하여 십의 자리, 백의 자리까지 나타내기 (p.1)
  T.push({
    id: 'e505a01',
    name: '세 자리 수를 올림하여 십의 자리, 백의 자리까지 나타내기',
    pages: [1],
    level: 1,
    gen(R) {
      const h = R.int(1, 8);
      const t = R.int(1, 8);
      const o = R.int(1, 9);
      const n = h * 100 + t * 10 + o;

      const ans10 = ceilAt(n, 10);
      const ans100 = ceilAt(n, 100);
      const fl10 = floorAt(n, 10);
      const fl100 = floorAt(n, 100);
      const rd10 = roundAt(n, 10);
      const rd100 = roundAt(n, 100);

      const correct = `㉠ $${ans10}$, ㉡ $${ans100}$`;
      const cand = [
        `㉠ $${fl10}$, ㉡ $${fl100}$`,
        `㉠ $${ans10}$, ㉡ $${fl100}$`,
        `㉠ $${fl10}$, ㉡ $${ans100}$`,
        `㉠ $${rd10}$, ㉡ $${rd100}$`,
        `㉠ $${ans10 + 10}$, ㉡ $${ans100}$`,
        `㉠ $${ans10}$, ㉡ $${ans100 + 100}$`,
        `㉠ $${ans100}$, ㉡ $${ans10}$`
      ];

      const { choices, answer } = H.choices(R, correct, cand);
      return {
        question: `$${n}$${H.josa(n, '을를')} 올림하여 주어진 자리까지 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPlaceBlanksE505a',
          input: {
            num: String(n),
            items: [
              { place: '십의 자리', blank: '㉠' },
              { place: '백의 자리', blank: '㉡' }
            ]
          }
        },
        choices,
        answer,
        solution: `$${n}$${H.josa(n, '을를')} 올림하여 십의 자리까지 나타내면 $${ans10}$이고, 백의 자리까지 나타내면 $${ans100}$이다.`
      };
    }
  });

  // 2. 4자리 자연수를 올림하여 십, 백, 천의 자리까지 나타내기 (p.2 상단)
  T.push({
    id: 'e505a02',
    name: '네 자리 수를 올림하여 십, 백, 천의 자리까지 나타내기',
    pages: [2],
    level: 2,
    gen(R) {
      const th = R.int(1, 7);
      const h = R.int(1, 9);
      const t = R.int(0, 9);
      const o = R.int(1, 9);
      const n = th * 1000 + h * 100 + t * 10 + o;

      const ans10 = ceilAt(n, 10);
      const ans100 = ceilAt(n, 100);
      const ans1000 = ceilAt(n, 1000);
      const fl10 = floorAt(n, 10);
      const fl100 = floorAt(n, 100);
      const fl1000 = floorAt(n, 1000);

      const correct = `㉠ $${ans10}$, ㉡ $${ans100}$, ㉢ $${ans1000}$`;
      const cand = [
        `㉠ $${fl10}$, ㉡ $${fl100}$, ㉢ $${fl1000}$`,
        `㉠ $${ans10}$, ㉡ $${fl100}$, ㉢ $${ans1000}$`,
        `㉠ $${ans10}$, ㉡ $${ans100}$, ㉢ $${fl1000}$`,
        `㉠ $${fl10}$, ㉡ $${ans100}$, ㉢ $${ans1000}$`,
        `㉠ $${ans10}$, ㉡ $${fl100}$, ㉢ $${fl1000}$`,
        `㉠ $${ans10 + 10}$, ㉡ $${ans100 + 100}$, ㉢ $${ans1000}$`
      ];

      const { choices, answer } = H.choices(R, correct, cand);
      return {
        question: `$${n}$${H.josa(n, '을를')} 올림하여 주어진 자리까지 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPlaceBlanksE505a',
          input: {
            num: String(n),
            items: [
              { place: '십의 자리', blank: '㉠' },
              { place: '백의 자리', blank: '㉡' },
              { place: '천의 자리', blank: '㉢' }
            ]
          }
        },
        choices,
        answer,
        solution: `$${n}$${H.josa(n, '을를')} 올림하여 십의 자리까지 나타내면 $${ans10}$, 백의 자리까지 나타내면 $${ans100}$, 천의 자리까지 나타내면 $${ans1000}$이다.`
      };
    }
  });

  // 3. 소수를 올림하여 소수 첫째 자리, 소수 둘째 자리까지 나타내기 (p.2 하단)
  T.push({
    id: 'e505a03',
    name: '소수를 올림하여 소수 첫째 자리, 소수 둘째 자리까지 나타내기',
    pages: [2],
    level: 2,
    gen(R) {
      const w = R.int(1, 9);
      const d1 = R.int(1, 8);
      const d2 = R.int(0, 8);
      const d3 = R.int(1, 9);
      const nInt = w * 1000 + d1 * 100 + d2 * 10 + d3;
      const numStr = (nInt / 1000).toFixed(3);

      const ans1 = (Math.ceil(nInt / 100) / 10).toFixed(1);
      const ans2 = (Math.ceil(nInt / 10) / 100).toFixed(2);
      const fl1 = (Math.floor(nInt / 100) / 10).toFixed(1);
      const fl2 = (Math.floor(nInt / 10) / 100).toFixed(2);
      const up1 = ((Math.ceil(nInt / 100) + 1) / 10).toFixed(1);
      const up2 = ((Math.ceil(nInt / 10) + 1) / 100).toFixed(2);

      const correct = `㉠ $${ans1}$, ㉡ $${ans2}$`;
      const cand = [
        `㉠ $${fl1}$, ㉡ $${fl2}$`,
        `㉠ $${ans1}$, ㉡ $${fl2}$`,
        `㉠ $${fl1}$, ㉡ $${ans2}$`,
        `㉠ $${up1}$, ㉡ $${ans2}$`,
        `㉠ $${ans1}$, ㉡ $${up2}$`,
        `㉠ $${fl1}$, ㉡ $${up2}$`
      ];

      const { choices, answer } = H.choices(R, correct, cand);
      return {
        question: `소수 $${numStr}$${H.josa(numStr, '을를')} 올림하여 주어진 자리까지 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPlaceBlanksE505a',
          input: {
            num: numStr,
            items: [
              { place: '소수 첫째 자리', blank: '㉠' },
              { place: '소수 둘째 자리', blank: '㉡' }
            ]
          }
        },
        choices,
        answer,
        solution: `$${numStr}$${H.josa(numStr, '을를')} 올림하여 소수 첫째 자리까지 나타내면 $${ans1}$이고, 소수 둘째 자리까지 나타내면 $${ans2}$이다.`
      };
    }
  });

  // 4. 3자리 자연수를 버림하여 십의 자리, 백의 자리까지 나타내기 (p.3)
  T.push({
    id: 'e505a04',
    name: '세 자리 수를 버림하여 십의 자리, 백의 자리까지 나타내기',
    pages: [3],
    level: 1,
    gen(R) {
      const h = R.int(1, 9);
      const t = R.int(1, 8);
      const o = R.int(1, 9);
      const n = h * 100 + t * 10 + o;

      const ans10 = floorAt(n, 10);
      const ans100 = floorAt(n, 100);
      const cl10 = ceilAt(n, 10);
      const cl100 = ceilAt(n, 100);

      const correct = `㉠ $${ans10}$, ㉡ $${ans100}$`;
      const cand = [
        `㉠ $${cl10}$, ㉡ $${cl100}$`,
        `㉠ $${ans10}$, ㉡ $${cl100}$`,
        `㉠ $${cl10}$, ㉡ $${ans100}$`,
        `㉠ $${ans10 - 10}$, ㉡ $${ans100}$`,
        `㉠ $${ans10}$, ㉡ $${ans100 + 100}$`,
        `㉠ $${ans100}$, ㉡ $${ans10}$`
      ];

      const { choices, answer } = H.choices(R, correct, cand);
      return {
        question: `$${n}$${H.josa(n, '을를')} 버림하여 주어진 자리까지 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPlaceBlanksE505a',
          input: {
            num: String(n),
            items: [
              { place: '십의 자리', blank: '㉠' },
              { place: '백의 자리', blank: '㉡' }
            ]
          }
        },
        choices,
        answer,
        solution: `$${n}$${H.josa(n, '을를')} 버림하여 십의 자리까지 나타내면 $${ans10}$이고, 백의 자리까지 나타내면 $${ans100}$이다.`
      };
    }
  });

  // 5. 4자리 자연수를 버림하여 십, 백, 천의 자리까지 나타내기 (p.4 상단)
  T.push({
    id: 'e505a05',
    name: '네 자리 수를 버림하여 십, 백, 천의 자리까지 나타내기',
    pages: [4],
    level: 2,
    gen(R) {
      const th = R.int(1, 7);
      const h = R.int(3, 9);
      const t = R.int(0, 8);
      const o = R.int(1, 9);
      const n = th * 1000 + h * 100 + t * 10 + o;

      const ans10 = floorAt(n, 10);
      const ans100 = floorAt(n, 100);
      const ans1000 = floorAt(n, 1000);
      const cl10 = ceilAt(n, 10);
      const cl100 = ceilAt(n, 100);
      const cl1000 = ceilAt(n, 1000);

      const correct = `㉠ $${ans10}$, ㉡ $${ans100}$, ㉢ $${ans1000}$`;
      const cand = [
        `㉠ $${cl10}$, ㉡ $${cl100}$, ㉢ $${cl1000}$`,
        `㉠ $${ans10}$, ㉡ $${cl100}$, ㉢ $${ans1000}$`,
        `㉠ $${ans10}$, ㉡ $${ans100}$, ㉢ $${cl1000}$`,
        `㉠ $${cl10}$, ㉡ $${ans100}$, ㉢ $${ans1000}$`,
        `㉠ $${ans10}$, ㉡ $${cl100}$, ㉢ $${cl1000}$`,
        `㉠ $${cl10}$, ㉡ $${cl100}$, ㉢ $${ans1000}$`
      ];

      const { choices, answer } = H.choices(R, correct, cand);
      return {
        question: `$${n}$${H.josa(n, '을를')} 버림하여 주어진 자리까지 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPlaceBlanksE505a',
          input: {
            num: String(n),
            items: [
              { place: '십의 자리', blank: '㉠' },
              { place: '백의 자리', blank: '㉡' },
              { place: '천의 자리', blank: '㉢' }
            ]
          }
        },
        choices,
        answer,
        solution: `$${n}$${H.josa(n, '을를')} 버림하여 십의 자리까지 나타내면 $${ans10}$, 백의 자리까지 나타내면 $${ans100}$, 천의 자리까지 나타내면 $${ans1000}$이다.`
      };
    }
  });

  // 6. 소수를 버림하여 소수 첫째 자리, 소수 둘째 자리까지 나타내기 (p.4 하단)
  T.push({
    id: 'e505a06',
    name: '소수를 버림하여 소수 첫째 자리, 소수 둘째 자리까지 나타내기',
    pages: [4],
    level: 2,
    gen(R) {
      const w = R.int(1, 8);
      const d1 = R.int(0, 9);
      const d2 = R.int(1, 8);
      const d3 = R.int(1, 9);
      const nInt = w * 1000 + d1 * 100 + d2 * 10 + d3;
      const numStr = (nInt / 1000).toFixed(3);

      const ans1 = (Math.floor(nInt / 100) / 10).toFixed(1);
      const ans2 = (Math.floor(nInt / 10) / 100).toFixed(2);
      const cl1 = (Math.ceil(nInt / 100) / 10).toFixed(1);
      const cl2 = (Math.ceil(nInt / 10) / 100).toFixed(2);
      const up1 = ((Math.ceil(nInt / 100) + 1) / 10).toFixed(1);
      const up2 = ((Math.ceil(nInt / 10) + 1) / 100).toFixed(2);

      const correct = `㉠ $${ans1}$, ㉡ $${ans2}$`;
      const cand = [
        `㉠ $${cl1}$, ㉡ $${cl2}$`,
        `㉠ $${ans1}$, ㉡ $${cl2}$`,
        `㉠ $${cl1}$, ㉡ $${ans2}$`,
        `㉠ $${up1}$, ㉡ $${ans2}$`,
        `㉠ $${ans1}$, ㉡ $${up2}$`,
        `㉠ $${cl1}$, ㉡ $${up2}$`
      ];

      const { choices, answer } = H.choices(R, correct, cand);
      return {
        question: `소수 $${numStr}$${H.josa(numStr, '을를')} 버림하여 주어진 자리까지 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPlaceBlanksE505a',
          input: {
            num: numStr,
            items: [
              { place: '소수 첫째 자리', blank: '㉠' },
              { place: '소수 둘째 자리', blank: '㉡' }
            ]
          }
        },
        choices,
        answer,
        solution: `$${numStr}$${H.josa(numStr, '을를')} 버림하여 소수 첫째 자리까지 나타내면 $${ans1}$이고, 소수 둘째 자리까지 나타내면 $${ans2}$이다.`
      };
    }
  });

  // 7. 3자리 자연수를 반올림하여 십의 자리, 백의 자리까지 나타내기 (p.5)
  T.push({
    id: 'e505a07',
    name: '세 자리 수를 반올림하여 십의 자리, 백의 자리까지 나타내기',
    pages: [5],
    level: 1,
    gen(R) {
      const h = R.int(1, 9);
      const t = R.int(0, 8);
      const o = R.int(2, 9);
      const n = h * 100 + t * 10 + o;

      const ans10 = roundAt(n, 10);
      const ans100 = roundAt(n, 100);
      const alt10 = ans10 === ceilAt(n, 10) ? floorAt(n, 10) : ceilAt(n, 10);
      const alt100 = ans100 === ceilAt(n, 100) ? floorAt(n, 100) : ceilAt(n, 100);

      const correct = `㉠ $${ans10}$, ㉡ $${ans100}$`;
      const cand = [
        `㉠ $${alt10}$, ㉡ $${alt100}$`,
        `㉠ $${ans10}$, ㉡ $${alt100}$`,
        `㉠ $${alt10}$, ㉡ $${ans100}$`,
        `㉠ $${ans10 + 10}$, ㉡ $${ans100}$`,
        `㉠ $${ans10}$, ㉡ $${ans100 + 100}$`,
        `㉠ $${ans100}$, ㉡ $${ans10}$`
      ];

      const { choices, answer } = H.choices(R, correct, cand);
      return {
        question: `$${n}$${H.josa(n, '을를')} 반올림하여 주어진 자리까지 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPlaceBlanksE505a',
          input: {
            num: String(n),
            items: [
              { place: '십의 자리', blank: '㉠' },
              { place: '백의 자리', blank: '㉡' }
            ]
          }
        },
        choices,
        answer,
        solution: `$${n}$${H.josa(n, '을를')} 반올림하여 십의 자리까지 나타내면 $${ans10}$이고, 백의 자리까지 나타내면 $${ans100}$이다.`
      };
    }
  });

  // 8. 4자리 자연수를 반올림하여 십, 백, 천의 자리까지 나타내기 (p.6 상단)
  T.push({
    id: 'e505a08',
    name: '네 자리 수를 반올림하여 십, 백, 천의 자리까지 나타내기',
    pages: [6],
    level: 2,
    gen(R) {
      const th = R.int(2, 8);
      const h = R.int(4, 7);
      const t = R.int(0, 8);
      const o = R.int(2, 9);
      const n = th * 1000 + h * 100 + t * 10 + o;

      const ans10 = roundAt(n, 10);
      const ans100 = roundAt(n, 100);
      const ans1000 = roundAt(n, 1000);
      const alt10 = ans10 === ceilAt(n, 10) ? floorAt(n, 10) : ceilAt(n, 10);
      const alt100 = ans100 === ceilAt(n, 100) ? floorAt(n, 100) : ceilAt(n, 100);
      const alt1000 = ans1000 === ceilAt(n, 1000) ? floorAt(n, 1000) : ceilAt(n, 1000);

      const correct = `㉠ $${ans10}$, ㉡ $${ans100}$, ㉢ $${ans1000}$`;
      const cand = [
        `㉠ $${alt10}$, ㉡ $${alt100}$, ㉢ $${alt1000}$`,
        `㉠ $${ans10}$, ㉡ $${alt100}$, ㉢ $${ans1000}$`,
        `㉠ $${ans10}$, ㉡ $${ans100}$, ㉢ $${alt1000}$`,
        `㉠ $${alt10}$, ㉡ $${ans100}$, ㉢ $${ans1000}$`,
        `㉠ $${ans10}$, ㉡ $${alt100}$, ㉢ $${alt1000}$`,
        `㉠ $${alt10}$, ㉡ $${alt100}$, ㉢ $${ans1000}$`
      ];

      const { choices, answer } = H.choices(R, correct, cand);
      return {
        question: `$${n}$${H.josa(n, '을를')} 반올림하여 주어진 자리까지 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPlaceBlanksE505a',
          input: {
            num: String(n),
            items: [
              { place: '십의 자리', blank: '㉠' },
              { place: '백의 자리', blank: '㉡' },
              { place: '천의 자리', blank: '㉢' }
            ]
          }
        },
        choices,
        answer,
        solution: `$${n}$${H.josa(n, '을를')} 반올림하여 십의 자리까지 나타내면 $${ans10}$, 백의 자리까지 나타내면 $${ans100}$, 천의 자리까지 나타내면 $${ans1000}$이다.`
      };
    }
  });

  // 9. 소수를 반올림하여 일의 자리, 소수 첫째 자리, 소수 둘째 자리까지 나타내기 (p.6 하단)
  T.push({
    id: 'e505a09',
    name: '소수를 반올림하여 일, 소수 첫째, 소수 둘째 자리까지 나타내기',
    pages: [6],
    level: 2,
    gen(R) {
      const w = R.int(1, 7);
      const d1 = R.int(2, 6);
      const d2 = R.int(0, 9);
      const d3 = R.int(5, 9);
      const nInt = w * 1000 + d1 * 100 + d2 * 10 + d3;
      const numStr = (nInt / 1000).toFixed(3);

      const ans0 = String(Math.round(nInt / 1000));
      const ans1 = (Math.round(nInt / 100) / 10).toFixed(1);
      const ans2 = (Math.round(nInt / 10) / 100).toFixed(2);

      const alt0 = ans0 === String(Math.ceil(nInt / 1000)) ? String(Math.floor(nInt / 1000)) : String(Math.ceil(nInt / 1000));
      const alt1 = ans1 === (Math.ceil(nInt / 100) / 10).toFixed(1)
        ? (Math.floor(nInt / 100) / 10).toFixed(1)
        : (Math.ceil(nInt / 100) / 10).toFixed(1);
      const alt2 = ans2 === (Math.ceil(nInt / 10) / 100).toFixed(2)
        ? (Math.floor(nInt / 10) / 100).toFixed(2)
        : (Math.ceil(nInt / 10) / 100).toFixed(2);

      const correct = `㉠ $${ans0}$, ㉡ $${ans1}$, ㉢ $${ans2}$`;
      const cand = [
        `㉠ $${alt0}$, ㉡ $${alt1}$, ㉢ $${alt2}$`,
        `㉠ $${ans0}$, ㉡ $${alt1}$, ㉢ $${ans2}$`,
        `㉠ $${ans0}$, ㉡ $${ans1}$, ㉢ $${alt2}$`,
        `㉠ $${alt0}$, ㉡ $${ans1}$, ㉢ $${ans2}$`,
        `㉠ $${ans0}$, ㉡ $${alt1}$, ㉢ $${alt2}$`,
        `㉠ $${alt0}$, ㉡ $${alt1}$, ㉢ $${ans2}$`
      ];

      const { choices, answer } = H.choices(R, correct, cand);
      return {
        question: `소수 $${numStr}$${H.josa(numStr, '을를')} 반올림하여 주어진 자리까지 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPlaceBlanksE505a',
          input: {
            num: numStr,
            items: [
              { place: '일의 자리', blank: '㉠' },
              { place: '소수 첫째 자리', blank: '㉡' },
              { place: '소수 둘째 자리', blank: '㉢' }
            ]
          }
        },
        choices,
        answer,
        solution: `$${numStr}$${H.josa(numStr, '을를')} 반올림하여 일의 자리까지 나타내면 $${ans0}$, 소수 첫째 자리까지 나타내면 $${ans1}$, 소수 둘째 자리까지 나타내면 $${ans2}$이다.`
      };
    }
  });

  // 로컬 보정: 아르곤 수리 도구(Fix2)로 바꿔 씀
  T.forEach(t => { if (!['e505a01', 'e505a02', 'e505a03', 'e505a04', 'e505a05', 'e505a06', 'e505a07', 'e505a08', 'e505a09'].includes(t.id)) return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && ['drawAngleBasicE114HFix2', 'drawBigNumFlowE110HFix2', 'drawChuteDecE405DFix2', 'drawDecVertE143HFix2', 'drawDivBoxE160HFix2', 'drawDivMachineE120HFix2', 'drawFracBoxE134HFix2', 'drawFunnelMachinee202dFix2', 'drawGridAdd10e405aFix2', 'drawLadderE160HFix2', 'drawLongDivE94HFix2', 'drawPairPillE401AFix2', 'drawPlaceBlanksE505aFix2', 'drawStepEqe404aFix2', 'drawVertCalcE117HFix2'].includes(f.tool + 'Fix2')) f.tool += 'Fix2'; return r; }; });
  return {
    unit: 'e505a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e505a',e)}}
