// ---- e204b
if(!CALLS['e204b']){CALLS['e204b']=1;try{
/** drawBakeryAndMatche204b(input) : 위쪽 2×3 가격표와 아래쪽 지폐 묶음 보기(가, 나, 다)를 그린다 (4쪽 (1))
 *  input: { items:[{name:'소보로빵',price:'1500원'},...], groups:[{label:'가',c1000:4},{label:'나',c1000:2},{label:'다',c1000:3}] } */
function drawBakeryAndMatche204b(input) {
  const items = input.items || [];
  const groups = input.groups || [];
  const W = 330;
  const hasGroups = groups.length > 0;
  const H = hasGroups ? 286 : 120;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  const x0 = 15, y0 = 10, cw = 100, ch = 48;
  out += `<rect x="${x0}" y="${y0}" width="${cw * 3}" height="${ch * 2}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
  out += `<line x1="${x0 + cw}" y1="${y0}" x2="${x0 + cw}" y2="${y0 + ch * 2}" stroke="#176E5C" stroke-width="1.2"/>`;
  out += `<line x1="${x0 + cw * 2}" y1="${y0}" x2="${x0 + cw * 2}" y2="${y0 + ch * 2}" stroke="#176E5C" stroke-width="1.2"/>`;
  out += `<line x1="${x0}" y1="${y0 + ch}" x2="${x0 + cw * 3}" y2="${y0 + ch}" stroke="#176E5C" stroke-width="1.2"/>`;

  for (let i = 0; i < Math.min(6, items.length); i++) {
    const r = Math.floor(i / 3), c = i % 3;
    const cx = x0 + c * cw + cw / 2;
    const cy = y0 + r * ch;
    const it = items[i];
    out += `<rect x="${x0 + c * cw + 6}" y="${cy + 5}" width="${cw - 12}" height="18" rx="4" fill="#D9F0E9"/>`;
    out += `<text x="${cx}" y="${cy + 19}" font-size="13.5" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${esc(it.name)}</text>`;
    if (it.price) {
      out += `<text x="${cx}" y="${cy + 40}" font-size="14" font-weight="bold" fill="#E2553A" text-anchor="middle">${esc(it.price)}</text>`;
    } else {
      out += `<text x="${cx}" y="${cy + 40}" font-size="13" fill="#176E5C" text-anchor="middle">-</text>`;
    }
  }

  if (hasGroups) {
    let gy = 122;
    for (let g = 0; g < groups.length; g++) {
      const grp = groups[g];
      out += `<rect x="15" y="${gy}" width="300" height="46" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.3"/>`;
      out += `<circle cx="36" cy="${gy + 23}" r="13" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.2"/>`;
      out += `<text x="36" y="${gy + 28}" font-size="14" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${esc(grp.label)}</text>`;
      const cnt = grp.c1000 || 1;
      for (let b = 0; b < cnt; b++) {
        const bx = 60 + b * 60;
        const by = gy + 9;
        out += `<rect x="${bx}" y="${by}" width="54" height="28" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.2"/>`;
        out += `<rect x="${bx + 3}" y="${by + 3}" width="48" height="22" fill="none" stroke="#AEDDCF" stroke-width="1"/>`;
        out += `<text x="${bx + 27}" y="${by + 19}" font-size="13.5" font-weight="bold" fill="#1B3A5B" text-anchor="middle">1000</text>`;
      }
      gy += 54;
    }
  }

  out += `</svg>`;
  return out;
}

/** drawReceipte204b(input) : 가게 영수증 표를 그린다 (6쪽)
 *  input: { shop:'행복 가게', items:[{no:'01',name:'콩나물',qty:'1봉지',price:'2000'},...] } */
function drawReceipte204b(input) {
  const shop = input.shop || '행복 가게';
  const items = input.items || [];
  const W = 280;
  const H = 104 + items.length * 26;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  out += `<rect x="14" y="10" width="${W - 28}" height="${H - 20}" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>`;
  out += `<rect x="14" y="10" width="${W - 28}" height="34" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
  out += `<text x="${W / 2}" y="33" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${esc(shop)}</text>`;

  out += `<line x1="24" y1="52" x2="${W - 24}" y2="52" stroke="#176E5C" stroke-width="1" stroke-dasharray="3,3"/>`;
  out += `<text x="32" y="70" font-size="13.5" font-weight="bold" fill="#176E5C">상품명</text>`;
  out += `<text x="155" y="70" font-size="13.5" font-weight="bold" fill="#176E5C" text-anchor="middle">수량</text>`;
  out += `<text x="${W - 32}" y="70" font-size="13.5" font-weight="bold" fill="#176E5C" text-anchor="end">금액</text>`;
  out += `<line x1="24" y1="78" x2="${W - 24}" y2="78" stroke="#176E5C" stroke-width="1.2"/>`;

  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const ry = 100 + i * 26;
    out += `<text x="30" y="${ry}" font-size="14.5" font-weight="bold" fill="#1B3A5B">${esc(it.no)} ${esc(it.name)}</text>`;
    out += `<text x="155" y="${ry}" font-size="14.5" fill="#1B3A5B" text-anchor="middle">${esc(it.qty)}</text>`;
    out += `<text x="${W - 30}" y="${ry}" font-size="15" font-weight="bold" fill="#E2553A" text-anchor="end">${esc(it.price)}</text>`;
  }

  out += `</svg>`;
  return out;
}

const NEW_TOOLS = {
  drawBakeryAndMatche204b: function (input) { return drawBakeryAndMatche204b(input); },
  drawReceipte204b: function (input) { return drawReceipte204b(input); }
};

REGISTER((function (H) {
  const T = [];

  // e204b01: 1쪽 - 두 수의 크기 비교 (>, <)
  T.push({
    id: 'e204b01',
    name: '네 자리 수의 크기 비교 (>, <)',
    pages: [1],
    level: 1,
    gen(R) {
      const mode = R.int(1, 5);
      let a, b, reason;
      if (mode === 1) {
        const d3 = R.int(850, 999);
        const d4 = R.int(1001, 1999);
        if (R.int(0, 1) === 0) { a = d4; b = d3; } else { a = d3; b = d4; }
        reason = `네 자리 수가 세 자리 수보다 크므로`;
      } else if (mode === 2) {
        const th1 = R.int(1, 9);
        let th2 = R.int(1, 9);
        while (th2 === th1) th2 = R.int(1, 9);
        a = th1 * 1000 + R.int(11, 999);
        b = th2 * 1000 + R.int(11, 999);
        reason = `천의 자리 숫자를 비교하면 $${th1} ${th1 > th2 ? '>' : '<'} ${th2}$이므로`;
      } else if (mode === 3) {
        const th = R.int(1, 9);
        const h1 = R.int(1, 9);
        let h2 = R.int(1, 9);
        while (h2 === h1) h2 = R.int(1, 9);
        a = th * 1000 + h1 * 100 + R.int(11, 99);
        b = th * 1000 + h2 * 100 + R.int(11, 99);
        reason = `천의 자리 숫자가 같고 백의 자리 숫자를 비교하면 $${h1} ${h1 > h2 ? '>' : '<'} ${h2}$이므로`;
      } else if (mode === 4) {
        const th = R.int(1, 9), h = R.int(1, 9);
        const t1 = R.int(1, 9);
        let t2 = R.int(1, 9);
        while (t2 === t1) t2 = R.int(1, 9);
        a = th * 1000 + h * 100 + t1 * 10 + R.int(1, 9);
        b = th * 1000 + h * 100 + t2 * 10 + R.int(1, 9);
        reason = `천의 자리와 백의 자리 숫자가 같고 십의 자리 숫자를 비교하면 $${t1} ${t1 > t2 ? '>' : '<'} ${t2}$이므로`;
      } else {
        const th = R.int(1, 9), h = R.int(1, 9), t = R.int(1, 9);
        const o1 = R.int(1, 9);
        let o2 = R.int(1, 9);
        while (o2 === o1) o2 = R.int(1, 9);
        a = th * 1000 + h * 100 + t * 10 + o1;
        b = th * 1000 + h * 100 + t * 10 + o2;
        reason = `천, 백, 십의 자리 숫자가 같고 일의 자리 숫자를 비교하면 $${o1} ${o1 > o2 ? '>' : '<'} ${o2}$이므로`;
      }
      const sym = a > b ? '>' : '<';
      const correct = `$${a} ${sym} ${b}$`;
      const opp = a > b ? '<' : '>';
      const wrongs = [
        `$${a} ${opp} ${b}$`,
        `$${a} = ${b}$`,
        `$${a} \\ge ${b}$`,
        `$${a} \\le ${b}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `두 수의 크기를 비교하여 ㉠ 안에 알맞은 기호를 넣은 식을 고르세요.`,
        figure: { tool: 'drawTwoNumCircleComparee201a', input: { a, b, blank: '㉠' } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${reason} $${a} ${sym} ${b}$이다.`
      };
    }
  });

  // e204b02: 2쪽 - 작은 수부터 차례로 쓰기
  T.push({
    id: 'e204b02',
    name: '세 수를 작은 수부터 차례로 나열하기',
    pages: [2],
    level: 2,
    gen(R) {
      const style = R.int(1, 4);
      let s1, s2, s3;
      if (style === 1) {
        s1 = R.int(850, 999);
        s2 = R.int(1100, 1899);
        s3 = R.int(1950, 2999);
      } else if (style === 2) {
        const ths = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3).sort((x, y) => x - y);
        s1 = ths[0] * 1000 + R.int(100, 999);
        s2 = ths[1] * 1000 + R.int(100, 999);
        s3 = ths[2] * 1000 + R.int(100, 999);
      } else if (style === 3) {
        const th = R.int(1, 8);
        const hs = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3).sort((x, y) => x - y);
        s1 = th * 1000 + hs[0] * 100 + R.int(11, 99);
        s2 = th * 1000 + hs[1] * 100 + R.int(11, 99);
        if (R.int(0, 1) === 0) {
          s3 = th * 1000 + hs[2] * 100 + R.int(11, 99);
        } else {
          s3 = (th + 1) * 1000 + R.int(11, 399);
        }
      } else {
        const th = R.int(1, 9), h = R.int(1, 8);
        const ts = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2).sort((x, y) => x - y);
        s1 = th * 1000 + h * 100 + ts[0] * 10 + R.int(1, 9);
        s2 = th * 1000 + h * 100 + ts[1] * 10 + R.int(1, 9);
        s3 = th * 1000 + (h + 1) * 100 + R.int(11, 99);
      }
      const sorted = [s1, s2, s3];
      let nums = R.shuffle(sorted);
      if (nums[0] === s1 && nums[1] === s2 && nums[2] === s3) {
        nums = [s2, s3, s1];
      }
      const fmt = (arr) => `$${arr[0]}$, $${arr[1]}$, $${arr[2]}$`;
      const correct = fmt([s1, s2, s3]);
      const wrongs = [
        fmt([s1, s3, s2]),
        fmt([s2, s1, s3]),
        fmt([s2, s3, s1]),
        fmt([s3, s1, s2]),
        fmt([s3, s2, s1])
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음 수를 작은 수부터 차례로 바르게 나열한 것을 고르세요.`,
        figure: { tool: 'drawPinkOrderBoxe103c', input: { nums } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `세 수의 크기를 비교하면 $${s1} < ${s2} < ${s3}$이므로 작은 수부터 차례로 쓰면 $${s1}$, $${s2}$, $${s3}$이다.`
      };
    }
  });

  // e204b03: 3쪽 - 돈 계산하기 - ① (지폐·동전 개수와 총 금액 빈칸 4개)
  T.push({
    id: 'e204b03',
    name: '돈의 개수와 물건의 가격 구하기 (빈칸 4개)',
    pages: [3],
    level: 2,
    gen(R) {
      const names = ['승찬', '희진', '민준', '서연', '하윤', '도윤'];
      const name = R.pick(names);
      const c1000 = R.int(2, 6);
      const c100 = R.int(4, 9);
      const c10 = R.int(3, 8);
      const total = c1000 * 1000 + c100 * 100 + c10 * 10;

      const fmt = (a, b, c, d) => `$${a}$, $${b}$, $${c}$, $${d}$`;
      const correct = fmt(c1000, c100, c10, total);
      const wrongs = [
        fmt(c1000, c100, c10, c1000 * 1000 + c100 * 100 + c10),
        fmt(c1000, c10, c100, c1000 * 1000 + c10 * 100 + c100 * 10),
        fmt(c100, c1000, c10, c100 * 1000 + c1000 * 100 + c10 * 10),
        fmt(c1000 + 1, c100, c10, (c1000 + 1) * 1000 + c100 * 100 + c10 * 10),
        fmt(c1000, c100 - 1, c10, c1000 * 1000 + (c100 - 1) * 100 + c10 * 10)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${name}이가 가게에서 물건을 사고 낸 돈입니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$1000$원짜리 지폐 ㉠장, $100$원짜리 동전 ㉡개, $10$원짜리 동전 ㉢개이므로 ㉣원입니다.`,
        figure: { tool: 'drawMoneyBoxe204fix', input: { mode: 'moneyBox', c1000, c100, c10 } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1000$원짜리 지폐 $${c1000}$장은 $${c1000 * 1000}$원, $100$원짜리 동전 $${c100}$개는 $${c100 * 100}$원, $10$원짜리 동전 $${c10}$개는 $${c10 * 10}$원이므로 모두 $${total}$원이다.`
      };
    }
  });

  // e204b04: 4쪽 (1) - 빵의 가격과 지폐 모형 연결하기
  T.push({
    id: 'e204b04',
    name: '빵의 가격과 1000원짜리 지폐 모형 짝 짓기',
    pages: [4],
    level: 1,
    gen(R) {
      const breadSets = [
        ['소보로빵', '크림빵', '모카빵', '식빵', '샌드위치', '롤케이크'],
        ['단팥빵', '초코빵', '치즈빵', '바게트', '베이글', '카스테라'],
        ['피자빵', '땅콩빵', '마늘빵', '도넛', '크루아상', '타르트'],
        ['옥수수빵', '우유식빵', '호밀빵', '머핀', '와플', '슈크림빵']
      ];
      const bNames = R.pick(breadSets);
      const k1 = R.int(1, 2); // 지폐 4장까지(5장은 그림 칸을 넘침)
      const k2 = k1 + 1;
      const k3 = k1 + 2;
      const h1 = R.int(2, 8) * 100;
      const h2 = R.int(2, 8) * 100;

      const items = [
        { name: bNames[0], price: `${1000 + h1}원` },
        { name: bNames[1], price: `${k1 * 1000}원` },
        { name: bNames[2], price: `${k2 * 1000}원` },
        { name: bNames[3], price: `${2000 + h2}원` },
        { name: bNames[4], price: `${k3 * 1000}원` },
        { name: bNames[5], price: '' }
      ];

      const counts = R.shuffle([k1, k2, k3]);
      const labels = ['가', '나', '다'];
      const groups = counts.map((cnt, idx) => ({ label: labels[idx], c1000: cnt }));

      const ans1 = labels[counts.indexOf(k1)];
      const ans2 = labels[counts.indexOf(k2)];
      const ans3 = labels[counts.indexOf(k3)];

      const fmt = (a, b, c) => `${bNames[1]}-${a}, ${bNames[2]}-${b}, ${bNames[4]}-${c}`;
      const correct = fmt(ans1, ans2, ans3);
      const allPerms = [
        ['가', '나', '다'],
        ['가', '다', '나'],
        ['나', '가', '다'],
        ['나', '다', '가'],
        ['다', '가', '나'],
        ['다', '나', '가']
      ];
      const wrongs = [];
      for (const p of allPerms) {
        const s = fmt(p[0], p[1], p[2]);
        if (s !== correct) wrongs.push(s);
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `빵집의 가격표를 보고 ${bNames[1]}, ${bNames[2]}, ${bNames[4]}의 가격에 알맞은 지폐 모형을 기호로 바르게 짝 지은 것을 고르세요.`,
        figure: { tool: 'drawBakeryAndMatche204b', input: { items, groups } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${bNames[1]}은 $${k1 * 1000}$원이므로 $1000$원짜리 지폐 $${k1}$장(${ans1}), ${bNames[2]}은 $${k2 * 1000}$원이므로 $${k2}$장(${ans2}), ${bNames[4]}는 $${k3 * 1000}$원이므로 $${k3}$장(${ans3})이다.`
      };
    }
  });

  // e204b05: 4쪽 (2) - 빵 가격표 보고 100원짜리 동전 수 구하기 (단답)
  T.push({
    id: 'e204b05',
    name: '빵 가격표를 보고 100원짜리 동전 수 구하기',
    pages: [4],
    level: 1,
    gen(R) {
      const breadSets = [
        ['소보로빵', '크림빵', '모카빵', '식빵', '샌드위치', '롤케이크'],
        ['단팥빵', '초코빵', '치즈빵', '바게트', '베이글', '카스테라'],
        ['피자빵', '땅콩빵', '마늘빵', '도넛', '크루아상', '타르트'],
        ['옥수수빵', '우유식빵', '호밀빵', '머핀', '와플', '슈크림빵']
      ];
      const bNames = R.pick(breadSets);
      const c100 = R.int(1, 9);
      const price0 = 1000 + c100 * 100;
      const items = [
        { name: bNames[0], price: `${price0}원` },
        { name: bNames[1], price: `2000원` },
        { name: bNames[2], price: `3000원` },
        { name: bNames[3], price: `${2000 + R.int(1, 9) * 100}원` },
        { name: bNames[4], price: `4000원` },
        { name: bNames[5], price: '' }
      ];
      return {
        question: `빵집의 가격표를 보고 ${bNames[0]} $1$개를 사려면 얼마를 내야 하는지 □ 안에 알맞은 수를 쓰세요.\n$1000$원짜리 지폐 $1$장, $100$원짜리 동전 □개`,
        figure: { tool: 'drawBakeryAndMatche204b', input: { items, groups: [] } },
        answer: c100,
        solution: `${bNames[0]} $1$개의 가격은 $${price0}$원이므로 $1000$원짜리 지폐 $1$장과 $100$원짜리 동전 $${c100}$개를 내야 한다.`
      };
    }
  });

  // e204b06: 4쪽 (3) - 빵 가격표 보고 지폐와 동전 수 구하기 (빈칸 2개)
  T.push({
    id: 'e204b06',
    name: '빵 가격표를 보고 지폐와 동전 수 구하기',
    pages: [4],
    level: 2,
    gen(R) {
      const breadSets = [
        ['소보로빵', '크림빵', '모카빵', '식빵', '샌드위치', '롤케이크'],
        ['단팥빵', '초코빵', '치즈빵', '바게트', '베이글', '카스테라'],
        ['피자빵', '땅콩빵', '마늘빵', '도넛', '크루아상', '타르트'],
        ['옥수수빵', '우유식빵', '호밀빵', '머핀', '와플', '슈크림빵']
      ];
      const bNames = R.pick(breadSets);
      const c1000 = R.int(2, 6);
      let c100 = R.int(1, 9);
      while (c100 === c1000) c100 = R.int(1, 9);
      const price3 = c1000 * 1000 + c100 * 100;
      const items = [
        { name: bNames[0], price: `${1000 + R.int(1, 9) * 100}원` },
        { name: bNames[1], price: `2000원` },
        { name: bNames[2], price: `3000원` },
        { name: bNames[3], price: `${price3}원` },
        { name: bNames[4], price: `4000원` },
        { name: bNames[5], price: '' }
      ];
      const fmt = (a, b) => `$${a}$, $${b}$`;
      const correct = fmt(c1000, c100);
      const wrongs = [
        fmt(c100, c1000),
        fmt(c1000 + 1, c100),
        fmt(c1000, c100 === 9 ? 8 : c100 + 1),
        fmt(c1000 - 1, c100),
        fmt(c1000 + 1, c100 === 1 ? 2 : c100 - 1)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `빵집의 가격표를 보고 ${bNames[3]} $1$개를 사려면 얼마를 내야 하는지 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$1000$원짜리 지폐 ㉠장, $100$원짜리 동전 ㉡개`,
        figure: { tool: 'drawBakeryAndMatche204b', input: { items, groups: [] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${bNames[3]} $1$개의 가격은 $${price3}$원이므로 $1000$원짜리 지폐 $${c1000}$장과 $100$원짜리 동전 $${c100}$개를 내야 한다.`
      };
    }
  });

  // e204b07: 4쪽 (4) - 지폐와 100원 동전 그림 보고 물건 가격 구하기
  T.push({
    id: 'e204b07',
    name: '지폐와 100원 동전으로 낸 물건의 가격 구하기',
    pages: [4],
    level: 1,
    gen(R) {
      const names = ['지민', '민서', '현우', '서윤', '예준', '수아'];
      const goods = ['케이크', '카스테라', '파이', '타르트', '빵'];
      const name = R.pick(names);
      const item = R.pick(goods);
      const c1000 = R.int(3, 8);
      const c100 = R.int(2, 9);
      const total = c1000 * 1000 + c100 * 100;
      return {
        question: `${name}이는 심부름으로 ${item} $1$개를 사고 다음과 같이 돈을 내었습니다. ${item} $1$개의 가격은 몇 원인지 구하세요.`,
        figure: { tool: 'drawMoneyBoxe204fix', input: { mode: 'moneyBox', c1000, c100, c10: 0 } },
        answer: total,
        solution: `$1000$원짜리 지폐 $${c1000}$장은 $${c1000 * 1000}$원, $100$원짜리 동전 $${c100}$개는 $${c100 * 100}$원이므로 ${item} $1$개의 가격은 $${total}$원이다.`
      };
    }
  });

  // e204b08: 5쪽, 6쪽 (5) - 돈 계산하기 - ② (지폐, 100원, 10원 동전으로 물건 가격 구하기)
  T.push({
    id: 'e204b08',
    name: '지폐와 동전으로 물건의 가격 구하기',
    pages: [5, 6],
    level: 2,
    gen(R) {
      const names = ['수현', '서진', '지우', '하은', '태민', '유나'];
      const name = R.pick(names);
      const c1000 = R.int(3, 8);
      const c100 = R.int(2, 8);
      const c10 = R.int(3, 9);
      const total = c1000 * 1000 + c100 * 100 + c10 * 10;
      const qType = R.int(0, 1);
      const question = qType === 0
        ? `${name}이가 가게에서 물건을 사고 낸 돈입니다. 물건의 가격은 몇 원인지 구하세요.`
        : `${name}이가 사고 싶은 장난감의 가격이 다음과 같습니다. 장난감의 가격은 몇 원인지 구하세요.`;
      return {
        question,
        figure: { tool: 'drawMoneyBoxe204fix', input: { mode: 'moneyBox', c1000, c100, c10 } },
        answer: total,
        solution: `$1000$원짜리 지폐 $${c1000}$장은 $${c1000 * 1000}$원, $100$원짜리 동전 $${c100}$개는 $${c100 * 100}$원, $10$원짜리 동전 $${c10}$개는 $${c10 * 10}$원이므로 가격은 $${total}$원이다.`
      };
    }
  });

  // e204b09: 6쪽 (1) - 영수증을 보고 1000원짜리 지폐가 몇 장인지 구하기
  T.push({
    id: 'e204b09',
    name: '영수증을 보고 1000원짜리 지폐 수 구하기',
    pages: [6],
    level: 1,
    gen(R) {
      const shops = ['행복 가게', '미소 마트', '우리 상회', '초록 마트'];
      const itemSets = [
        [['콩나물', '1봉지'], ['두부', '1모'], ['사과', '1봉지'], ['우유', '1팩']],
        [['시금치', '1단'], ['달걀', '1판'], ['포도', '1상자'], ['주스', '1병']],
        [['오이', '1묶음'], ['어묵', '1봉지'], ['배', '1봉지'], ['치즈', '1팩']],
        [['당근', '1봉지'], ['소시지', '1봉지'], ['귤', '1망'], ['요구르트', '1줄']]
      ];
      const shop = R.pick(shops);
      const set = R.pick(itemSets);
      const c1000 = R.int(2, 9);
      const p1 = c1000 * 1000;
      const p2 = 1000 + R.int(2, 8) * 100;
      const p3 = R.int(4, 8) * 1000 + R.int(1, 9) * 100;
      const p4 = R.int(2, 3) * 1000 + R.int(1, 9) * 100;
      const items = [
        { no: '01', name: set[0][0], qty: set[0][1], price: String(p1) },
        { no: '02', name: set[1][0], qty: set[1][1], price: String(p2) },
        { no: '03', name: set[2][0], qty: set[2][1], price: String(p3) },
        { no: '04', name: set[3][0], qty: set[3][1], price: String(p4) }
      ];
      return {
        question: `영수증을 보고 ${set[0][0]} $${set[0][1]}$${H.josa(set[0][1], '을를')} 살 때 $1000$원짜리 지폐만 내고 거스름돈을 받지 않았다면, 지폐를 몇 장 냈는지 구하세요.`,
        figure: { tool: 'drawReceipte204b', input: { shop, items } },
        answer: c1000,
        solution: `${set[0][0]} $${set[0][1]}$의 가격은 $${p1}$원이므로 $1000$원짜리 지폐 $${c1000}$장이다.`
      };
    }
  });

  // e204b10: 6쪽 (2) - 영수증을 보고 100원짜리 동전 수 구하기 (단답)
  T.push({
    id: 'e204b10',
    name: '영수증을 보고 100원짜리 동전 수 구하기',
    pages: [6],
    level: 1,
    gen(R) {
      const shops = ['행복 가게', '미소 마트', '우리 상회', '초록 마트'];
      const itemSets = [
        [['콩나물', '1봉지'], ['두부', '1모'], ['사과', '1봉지'], ['우유', '1팩']],
        [['시금치', '1단'], ['달걀', '1판'], ['포도', '1상자'], ['주스', '1병']],
        [['오이', '1묶음'], ['어묵', '1봉지'], ['배', '1봉지'], ['치즈', '1팩']],
        [['당근', '1봉지'], ['소시지', '1봉지'], ['귤', '1망'], ['요구르트', '1줄']]
      ];
      const shop = R.pick(shops);
      const set = R.pick(itemSets);
      const c100 = R.int(1, 9);
      const p1 = R.int(2, 5) * 1000;
      const p2 = 1000 + c100 * 100;
      const p3 = R.int(4, 8) * 1000 + R.int(1, 9) * 100;
      const p4 = R.int(2, 3) * 1000 + R.int(1, 9) * 100;
      const items = [
        { no: '01', name: set[0][0], qty: set[0][1], price: String(p1) },
        { no: '02', name: set[1][0], qty: set[1][1], price: String(p2) },
        { no: '03', name: set[2][0], qty: set[2][1], price: String(p3) },
        { no: '04', name: set[3][0], qty: set[3][1], price: String(p4) }
      ];
      return {
        question: `영수증을 보고 ${set[1][0]} $${set[1][1]}$${H.josa(set[1][1], '을를')} 사려면 얼마를 내야 하는지 □ 안에 알맞은 수를 쓰세요.\n$1000$원짜리 지폐 $1$장, $100$원짜리 동전 □개`,
        figure: { tool: 'drawReceipte204b', input: { shop, items } },
        answer: c100,
        solution: `${set[1][0]} $${set[1][1]}$의 가격은 $${p2}$원이므로 $1000$원짜리 지폐 $1$장과 $100$원짜리 동전 $${c100}$개를 내야 한다.`
      };
    }
  });

  // e204b11: 6쪽 (3), (4) - 영수증을 보고 지폐와 동전 수 구하기 (빈칸 2개)
  T.push({
    id: 'e204b11',
    name: '영수증을 보고 지폐와 동전 수 구하기',
    pages: [6],
    level: 2,
    gen(R) {
      const shops = ['행복 가게', '미소 마트', '우리 상회', '초록 마트'];
      const itemSets = [
        [['콩나물', '1봉지'], ['두부', '1모'], ['사과', '1봉지'], ['우유', '1팩']],
        [['시금치', '1단'], ['달걀', '1판'], ['포도', '1상자'], ['주스', '1병']],
        [['오이', '1묶음'], ['어묵', '1봉지'], ['배', '1봉지'], ['치즈', '1팩']],
        [['당근', '1봉지'], ['소시지', '1봉지'], ['귤', '1망'], ['요구르트', '1줄']]
      ];
      const shop = R.pick(shops);
      const set = R.pick(itemSets);
      const targetIdx = R.pick([2, 3]);
      const c1000 = R.int(2, 8);
      let c100 = R.int(1, 9);
      while (c100 === c1000) c100 = R.int(1, 9);
      const targetPrice = c1000 * 1000 + c100 * 100;

      const p1 = R.int(2, 4) * 1000;
      const p2 = 1000 + R.int(2, 8) * 100;
      const pOther = R.int(2, 7) * 1000 + R.int(1, 9) * 100;
      const items = [
        { no: '01', name: set[0][0], qty: set[0][1], price: String(p1) },
        { no: '02', name: set[1][0], qty: set[1][1], price: String(p2) },
        { no: '03', name: set[2][0], qty: set[2][1], price: String(targetIdx === 2 ? targetPrice : pOther) },
        { no: '04', name: set[3][0], qty: set[3][1], price: String(targetIdx === 3 ? targetPrice : pOther) }
      ];
      const tName = set[targetIdx][0];
      const tQty = set[targetIdx][1];

      const fmt = (a, b) => `$${a}$, $${b}$`;
      const correct = fmt(c1000, c100);
      const wrongs = [
        fmt(c100, c1000),
        fmt(c1000 + 1, c100),
        fmt(c1000, c100 === 9 ? 8 : c100 + 1),
        fmt(c1000 - 1, c100),
        fmt(c1000 + 1, c100 === 1 ? 2 : c100 - 1)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `영수증을 보고 ${tName} $${tQty}$${H.josa(tQty, '을를')} 사려면 얼마를 내야 하는지 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$1000$원짜리 지폐 ㉠장, $100$원짜리 동전 ㉡개`,
        figure: { tool: 'drawReceipte204b', input: { shop, items } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${tName} $${tQty}$의 가격은 $${targetPrice}$원이므로 $1000$원짜리 지폐 $${c1000}$장과 $100$원짜리 동전 $${c100}$개를 내야 한다.`
      };
    }
  });

  const FIX = {
  e204b01: {
    id: 'e204b01',
    name: '네 자리 수의 크기 비교 (>, <)',
    pages: [1],
    level: 1,
    gen(R) {
      function makePair(mode) {
        let a, b, reason;
        if (mode === 1) {
          const d3 = R.int(850, 999);
          const d4 = R.int(1001, 1999);
          if (R.int(0, 1) === 0) { a = d4; b = d3; } else { a = d3; b = d4; }
          reason = `네 자리 수가 세 자리 수보다 크므로`;
        } else if (mode === 2) {
          const th1 = R.int(1, 9);
          let th2 = R.int(1, 9);
          while (th2 === th1) th2 = R.int(1, 9);
          a = th1 * 1000 + R.int(11, 999);
          b = th2 * 1000 + R.int(11, 999);
          reason = `천의 자리 숫자를 비교하면 $${th1} ${th1 > th2 ? '>' : '<'} ${th2}$이므로`;
        } else if (mode === 3) {
          const th = R.int(1, 9);
          const h1 = R.int(1, 9);
          let h2 = R.int(1, 9);
          while (h2 === h1) h2 = R.int(1, 9);
          a = th * 1000 + h1 * 100 + R.int(11, 99);
          b = th * 1000 + h2 * 100 + R.int(11, 99);
          reason = `천의 자리 숫자가 같고 백의 자리 숫자를 비교하면 $${h1} ${h1 > h2 ? '>' : '<'} ${h2}$이므로`;
        } else if (mode === 4) {
          const th = R.int(1, 9), h = R.int(1, 9);
          const t1 = R.int(1, 9);
          let t2 = R.int(1, 9);
          while (t2 === t1) t2 = R.int(1, 9);
          a = th * 1000 + h * 100 + t1 * 10 + R.int(1, 9);
          b = th * 1000 + h * 100 + t2 * 10 + R.int(1, 9);
          reason = `천의 자리와 백의 자리 숫자가 같고 십의 자리 숫자를 비교하면 $${t1} ${t1 > t2 ? '>' : '<'} ${t2}$이므로`;
        } else {
          const th = R.int(1, 9), h = R.int(1, 9), t = R.int(1, 9);
          const o1 = R.int(1, 9);
          let o2 = R.int(1, 9);
          while (o2 === o1) o2 = R.int(1, 9);
          a = th * 1000 + h * 100 + t * 10 + o1;
          b = th * 1000 + h * 100 + t * 10 + o2;
          reason = `천, 백, 십의 자리 숫자가 같고 일의 자리 숫자를 비교하면 $${o1} ${o1 > o2 ? '>' : '<'} ${o2}$이므로`;
        }
        const sym = a > b ? '>' : '<';
        return { a, b, sym, reason };
      }

      const m1 = R.int(1, 5);
      let m2 = R.int(1, 5);
      while (m2 === m1) m2 = R.int(1, 5);

      const p1 = makePair(m1);
      const p2 = makePair(m2);

      const correct = `㉠ $${p1.sym}$, ㉡ $${p2.sym}$`;
      const all = [
        `㉠ $>$, ㉡ $>$`,
        `㉠ $>$, ㉡ $<$`,
        `㉠ $<$, ㉡ $>$`,
        `㉠ $<$, ㉡ $<$`,
        `㉠ $=$, ㉡ $>$`,
        `㉠ $>$, ㉡ $=$`,
        `㉠ $<$, ㉡ $=$`,
        `㉠ $=$, ㉡ $<$`,
        `㉠ $=$, ㉡ $=$`
      ];
      const wrongs = all.filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `두 수의 크기를 비교하여 ㉠, ㉡ 안에 알맞은 기호를 차례로 짝 지은 것을 고르세요.\n$${p1.a}$ ㉠ $${p1.b}$\n$${p2.a}$ ㉡ $${p2.b}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `㉠ ${p1.reason} $${p1.a} ${p1.sym} ${p1.b}$이다.\n㉡ ${p2.reason} $${p2.a} ${p2.sym} ${p2.b}$이다.`
      };
    }
  }
};
  T[T.findIndex(q => q.id === 'e204b01')] = FIX.e204b01;
  return {
    unit: 'e204b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e204b',e)}}
