// ---- w330
if(!CALLS['w330']){CALLS['w330']=1;try{
/**
 * drawIconCountTablew330(input) : 상단 자료 표 + 하단 그림 개수 표 + 범례 빈칸을 그린다.
 * 필드:
 *  - topTitle: string, topHeaders: string[], topRows: [string, ...(string|number)[]]
 *  - botTitle: string, catLabel: string, categories: string[]
 *  - icon: 'apple'|'peach'|'face'|'book'|'milk'|'circle'
 *  - bigCounts: (string|number)[], smallCounts: (string|number)[]
 *  - bigUnit: string, smallUnit: string, unitSuffix: string
 * 예시: { topTitle:'과수원별 사과 생산량', topHeaders:['과수원','싱싱','열매','풍성','맑음','합계'], topRows:[['생산량(상자)',130,240,160,320,850]], botTitle:'과수원별 사과 생산량', catLabel:'과수원', categories:['싱싱','열매','풍성','맑음'], icon:'apple', bigCounts:[1,'㉠',1,'㉡'], smallCounts:[3,'㉢','㉣',2], bigUnit:'ㅁ', smallUnit:'ㅂ', unitSuffix:'상자' }
 */
function drawIconCountTablew330(input) {
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  function drawIcon(kind, cx, cy, r) {
    if (kind === 'apple') {
      return '<circle cx="' + cx + '" cy="' + (cy + r * 0.1) + '" r="' + (r * 0.85) + '" fill="#E2553A" stroke="#1B3A5B" stroke-width="1.2"/>' +
        '<path d="M ' + cx + ' ' + (cy - r * 0.7) + ' Q ' + (cx + r * 0.35) + ' ' + (cy - r * 1.15) + ' ' + (cx + r * 0.65) + ' ' + (cy - r * 0.85) + '" fill="none" stroke="#176E5C" stroke-width="1.6"/>';
    }
    if (kind === 'peach') {
      return '<circle cx="' + cx + '" cy="' + (cy + r * 0.1) + '" r="' + (r * 0.85) + '" fill="#F5A691" stroke="#1B3A5B" stroke-width="1.2"/>' +
        '<path d="M ' + cx + ' ' + (cy - r * 0.7) + ' Q ' + (cx + r * 0.3) + ' ' + (cy - r * 1.1) + ' ' + (cx + r * 0.6) + ' ' + (cy - r * 0.8) + '" fill="none" stroke="#176E5C" stroke-width="1.5"/>';
    }
    if (kind === 'face') {
      const er = Math.max(1.2, r * 0.13);
      return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.88) + '" fill="#FDE6C4" stroke="#1B3A5B" stroke-width="1.3"/>' +
        '<circle cx="' + (cx - r * 0.3) + '" cy="' + (cy - r * 0.15) + '" r="' + er + '" fill="#1B3A5B"/>' +
        '<circle cx="' + (cx + r * 0.3) + '" cy="' + (cy - r * 0.15) + '" r="' + er + '" fill="#1B3A5B"/>' +
        '<path d="M ' + (cx - r * 0.32) + ' ' + (cy + r * 0.22) + ' Q ' + cx + ' ' + (cy + r * 0.52) + ' ' + (cx + r * 0.32) + ' ' + (cy + r * 0.22) + '" fill="none" stroke="#1B3A5B" stroke-width="1.3"/>';
    }
    if (kind === 'book') {
      const w = r * 1.5, h = r * 1.25;
      return '<rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="2" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.2"/>' +
        '<line x1="' + cx + '" y1="' + (cy - h / 2) + '" x2="' + cx + '" y2="' + (cy + h / 2) + '" stroke="#1B3A5B" stroke-width="1.1"/>';
    }
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.85) + '" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.3"/>';
  }
  function cellVal(v, cx, cy) {
    const s = String(v);
    if (s === '□' || /^[㉠-㉭]$/.test(s)) {
      return '<rect x="' + (cx - 14) + '" y="' + (cy - 13) + '" width="28" height="26" rx="3" fill="#FFFFFF" stroke="#ED764B" stroke-width="1.6"/>' +
        (s === '□' ? '' : '<text x="' + cx + '" y="' + (cy + 5) + '" font-size="15" font-weight="bold" fill="#E2553A" text-anchor="middle">' + esc(s) + '</text>');
    }
    return '<text x="' + cx + '" y="' + (cy + 5) + '" font-size="15" fill="#1B3A5B" text-anchor="middle">' + esc(s) + '</text>';
  }

  const W = 336, H = 310;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // Top table
  out += '<text x="' + (W / 2) + '" y="22" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + esc(input.topTitle) + '</text>';
  const tCols = input.topHeaders.length;
  const tx0 = 10, tw = W - 20, ty0 = 30, trh = 28;
  const firstW = 86, restW = (tw - firstW) / (tCols - 1);
  out += '<rect x="' + tx0 + '" y="' + ty0 + '" width="' + tw + '" height="' + trh + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>';
  out += '<rect x="' + tx0 + '" y="' + (ty0 + trh) + '" width="' + tw + '" height="' + trh + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.4"/>';
  out += '<rect x="' + tx0 + '" y="' + (ty0 + trh) + '" width="' + firstW + '" height="' + trh + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>';

  for (let i = 0; i < tCols; i++) {
    const cx = i === 0 ? tx0 + firstW / 2 : tx0 + firstW + (i - 0.5) * restW;
    if (i > 0) {
      const lx = tx0 + firstW + (i - 1) * restW;
      out += '<line x1="' + lx + '" y1="' + ty0 + '" x2="' + lx + '" y2="' + (ty0 + trh * 2) + '" stroke="#176E5C" stroke-width="1.2"/>';
    }
    out += '<text x="' + cx + '" y="' + (ty0 + 19) + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + esc(input.topHeaders[i]) + '</text>';
    const rv = input.topRows[0][i];
    out += '<text x="' + cx + '" y="' + (ty0 + trh + 19) + '" font-size="' + (i === 0 && String(rv).length > 5 ? 13 : 15) + '" fill="#1B3A5B" text-anchor="middle">' + esc(rv) + '</text>';
  }

  // Bottom table
  const by0 = 116;
  out += '<text x="' + (W / 2) + '" y="' + (by0 - 8) + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + esc(input.botTitle) + '</text>';
  const cats = input.categories;
  const bCols = cats.length + 1;
  const bx0 = 18, bw = W - 36;
  const bFirstW = 76, bRestW = (bw - bFirstW) / cats.length;
  const brh0 = 30, brh1 = 46, brh2 = 46;
  const totalBH = brh0 + brh1 + brh2;

  out += '<rect x="' + bx0 + '" y="' + by0 + '" width="' + bw + '" height="' + totalBH + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
  out += '<rect x="' + bx0 + '" y="' + by0 + '" width="' + bw + '" height="' + brh0 + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';
  out += '<rect x="' + bx0 + '" y="' + (by0 + brh0) + '" width="' + bFirstW + '" height="' + (brh1 + brh2) + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
  out += '<line x1="' + bx0 + '" y1="' + (by0 + brh0 + brh1) + '" x2="' + (bx0 + bw) + '" y2="' + (by0 + brh0 + brh1) + '" stroke="#176E5C" stroke-width="1.2"/>';

  out += '<text x="' + (bx0 + bFirstW / 2) + '" y="' + (by0 + 20) + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + esc(input.catLabel) + '</text>';
  out += drawIcon(input.icon, bx0 + 24, by0 + brh0 + 16, 11);
  out += '<text x="' + (bx0 + 48) + '" y="' + (by0 + brh0 + 20) + '" font-size="15" fill="#1B3A5B" text-anchor="middle">의</text>';
  out += '<text x="' + (bx0 + bFirstW / 2) + '" y="' + (by0 + brh0 + 39) + '" font-size="14" fill="#1B3A5B" text-anchor="middle">수(개)</text>';

  out += drawIcon(input.icon, bx0 + 26, by0 + brh0 + brh1 + 16, 7);
  out += '<text x="' + (bx0 + 46) + '" y="' + (by0 + brh0 + brh1 + 20) + '" font-size="15" fill="#1B3A5B" text-anchor="middle">의</text>';
  out += '<text x="' + (bx0 + bFirstW / 2) + '" y="' + (by0 + brh0 + brh1 + 39) + '" font-size="14" fill="#1B3A5B" text-anchor="middle">수(개)</text>';

  for (let i = 0; i < cats.length; i++) {
    const lx = bx0 + bFirstW + i * bRestW;
    const cx = lx + bRestW / 2;
    out += '<line x1="' + lx + '" y1="' + by0 + '" x2="' + lx + '" y2="' + (by0 + totalBH) + '" stroke="#176E5C" stroke-width="1.2"/>';
    out += '<text x="' + cx + '" y="' + (by0 + 20) + '" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + esc(cats[i]) + '</text>';
    out += cellVal(input.bigCounts[i], cx, by0 + brh0 + brh1 / 2);
    out += cellVal(input.smallCounts[i], cx, by0 + brh0 + brh1 + brh2 / 2);
  }

  // Legend row
  const ly = by0 + totalBH + 26;
  out += drawIcon(input.icon, 76, ly - 4, 12);
  out += cellVal(input.bigUnit, 110, ly - 3);
  out += '<text x="150" y="' + (ly + 3) + '" font-size="15" fill="#1B3A5B">' + esc(input.unitSuffix) + ',</text>';
  out += drawIcon(input.icon, 208, ly - 3, 7.5);
  out += cellVal(input.smallUnit, 238, ly - 3);
  out += '<text x="278" y="' + (ly + 3) + '" font-size="15" fill="#1B3A5B">' + esc(input.unitSuffix) + '</text>';

  out += '</svg>';
  return out;
}

const NEW_TOOLS = {
  drawIconCountTablew330: drawIconCountTablew330
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2) - 4단계
  T.push({
    id: 'w33001',
    name: '조사한 자료를 분류하여 표로 나타내기',
    pages: [1, 2],
    level: 4,
    gen(R) {
      const sets = [
        {
          name: '유진',
          items: ['독서', '야구', '게임', '농구'],
          subHeaders: ['취미', '독서', '운동', '게임', '합계'],
          combineIdx: [1, 3],
          keepIdx: [0, 2]
        },
        {
          name: '성민',
          items: ['산책', '서예', '탁구', '농구'],
          subHeaders: ['취미', '산책', '서예', '운동', '합계'],
          combineIdx: [2, 3],
          keepIdx: [0, 1]
        },
        {
          name: '민서',
          items: ['피아노', '축구', '미술', '배구'],
          subHeaders: ['취미', '피아노', '미술', '운동', '합계'],
          combineIdx: [1, 3],
          keepIdx: [0, 2]
        },
        {
          name: '준호',
          items: ['합창', '태권도', '바둑', '수영'],
          subHeaders: ['취미', '합창', '바둑', '운동', '합계'],
          combineIdx: [1, 3],
          keepIdx: [0, 2]
        }
      ];
      const st = R.pick(sets);
      const c0 = R.int(3, 6);
      const c1 = R.int(4, 7);
      const c2 = R.int(5, 8);
      const c3 = 24 - c0 - c1 - c2;
      const counts = [c0, c1, c2, c3];

      const pool = [];
      for (let i = 0; i < 4; i++) {
        for (let k = 0; k < counts[i]; k++) pool.push(st.items[i]);
      }
      const shuffled = R.shuffle(pool);
      const topGrid = [];
      for (let r = 0; r < 4; r++) {
        topGrid.push(shuffled.slice(r * 6, (r + 1) * 6));
      }

      const mode = R.int(0, 1);
      if (mode === 0) {
        const fig = {
          tool: 'drawTableBoxE107H',
          input: {
            mode: 'table',
              title: '학생들의 취미',
              topGrid: topGrid,
              headers: ['취미', st.items[0], st.items[1], st.items[2], st.items[3], '합계'],
              rows: [['학생 수(명)', counts[0], '㉠', '㉡', '㉢', 24]]
          }
        };
        const ans = '㉠ $' + counts[1] + '$, ㉡ $' + counts[2] + '$, ㉢ $' + counts[3] + '$';
        const wrongs = [
          '㉠ $' + (counts[1] + 1) + '$, ㉡ $' + (counts[2] - 1) + '$, ㉢ $' + counts[3] + '$',
          '㉠ $' + counts[2] + '$, ㉡ $' + counts[1] + '$, ㉢ $' + counts[3] + '$',
          '㉠ $' + counts[1] + '$, ㉡ $' + counts[3] + '$, ㉢ $' + counts[2] + '$',
          '㉠ $' + (counts[1] - 1) + '$, ㉡ $' + counts[2] + '$, ㉢ $' + (counts[3] + 1) + '$',
          '㉠ $' + counts[3] + '$, ㉡ $' + counts[2] + '$, ㉢ $' + counts[1] + '$'
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: st.name + '이네 반 학생들의 취미를 조사한 것입니다. 표의 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: st.items[1] + H.josa(st.items[1], '은는') + ' $' + counts[1] + '$명, ' + st.items[2] + H.josa(st.items[2], '은는') + ' $' + counts[2] + '$명, ' + st.items[3] + H.josa(st.items[3], '은는') + ' $' + counts[3] + '$명이므로 ㉠ $' + counts[1] + '$, ㉡ $' + counts[2] + '$, ㉢ $' + counts[3] + '$이다.'
        };
      } else {
        const sumCombine = counts[st.combineIdx[0]] + counts[st.combineIdx[1]];
        const secondVal = counts[st.keepIdx[1]];
        const subRow = st.combineIdx[0] === 1
          ? ['학생 수(명)', counts[0], '㉠', '㉡', 24]
          : ['학생 수(명)', counts[0], '㉠', '㉡', 24];
        const valA = st.subHeaders[2] === '운동' ? sumCombine : secondVal;
        const valB = st.subHeaders[2] === '운동' ? secondVal : sumCombine;
        const fig = {
          tool: 'drawTableBoxE107H',
          input: {
            mode: 'table',
              title: '학생들의 취미',
              topGrid: topGrid,
              headers: ['취미', st.items[0], st.items[1], st.items[2], st.items[3], '합계'],
              rows: [['학생 수(명)', counts[0], counts[1], counts[2], counts[3], 24]],
              subTable: {
                title: '3가지 종류로 다시 분류한 취미별 학생 수',
                headers: st.subHeaders,
                rows: [subRow]
              }
          }
        };
        const ans = '㉠ $' + valA + '$, ㉡ $' + valB + '$';
        const wrongs = [
          '㉠ $' + valB + '$, ㉡ $' + valA + '$',
          '㉠ $' + (valA + 1) + '$, ㉡ $' + (valB - 1) + '$',
          '㉠ $' + (valA - 1) + '$, ㉡ $' + (valB + 1) + '$',
          '㉠ $' + (valA + 2) + '$, ㉡ $' + (valB - 2) + '$',
          '㉠ $' + counts[1] + '$, ㉡ $' + counts[2] + '$'
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: st.name + '이네 반 학생들의 취미를 조사하여 $3$가지 종류로 다시 분류한 표입니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: st.items[st.combineIdx[0]] + H.josa(st.items[st.combineIdx[0]], '과와') + ' ' + st.items[st.combineIdx[1]] + H.josa(st.items[st.combineIdx[1]], '을를') + ' 운동으로 묶으면 $' + counts[st.combineIdx[0]] + '+' + counts[st.combineIdx[1]] + '=' + sumCombine + '$(명)이므로 ㉠ $' + valA + '$, ㉡ $' + valB + '$이다.'
        };
      }
    }
  });

  // 묶음 2, 8 (번호 3, 4, 22, 23, 24, 25) - 4단계
  T.push({
    id: 'w33002',
    name: '표를 보고 그림그래프의 그림 개수와 단위 구하기 (백·천 단위)',
    pages: [3, 4, 22, 23, 24, 25],
    level: 4,
    gen(R) {
      const themes = [
        {
          topTitle: '과수원별 사과 생산량',
          catLabel: '과수원',
          cats: ['싱싱', '열매', '풍성', '맑음'],
          rowLabel: '생산량(상자)',
          icon: 'apple',
          unitSuffix: '상자',
          bigU: 100,
          smallU: 10
        },
        {
          topTitle: '과수원별 복숭아 생산량',
          catLabel: '과수원',
          cats: ['가', '나', '다', '라'],
          rowLabel: '생산량(상자)',
          icon: 'peach',
          unitSuffix: '상자',
          bigU: 100,
          smallU: 10
        },
        {
          topTitle: '태어난 계절별 학생 수',
          catLabel: '계절',
          cats: ['봄', '여름', '가을', '겨울'],
          rowLabel: '학생 수(명)',
          icon: 'face',
          unitSuffix: '명',
          bigU: 1000,
          smallU: 100
        }
      ];
      const th = R.pick(themes);
      const b0 = R.int(1, 3), s0 = R.int(1, 4);
      const b1 = R.int(1, 3), s1 = R.int(2, 6);
      const b2 = R.int(1, 3), s2 = R.int(2, 6);
      const b3 = R.int(1, 3), s3 = R.int(1, 4);

      const v0 = b0 * th.bigU + s0 * th.smallU;
      const v1 = b1 * th.bigU + s1 * th.smallU;
      const v2 = b2 * th.bigU + s2 * th.smallU;
      const v3 = b3 * th.bigU + s3 * th.smallU;
      const sum = v0 + v1 + v2 + v3;

      const fig = {
        tool: 'drawIconCountTablew330',
        input: {
          topTitle: th.topTitle,
          topHeaders: [th.catLabel, th.cats[0], th.cats[1], th.cats[2], th.cats[3], '합계'],
          topRows: [[th.rowLabel, v0, v1, v2, v3, sum]],
          botTitle: th.topTitle,
          catLabel: th.catLabel,
          categories: th.cats,
          icon: th.icon,
          bigCounts: [b0, '㉠', b2, '㉡'],
          smallCounts: [s0, '㉢', '㉣', s3],
          bigUnit: '㉤',
          smallUnit: '㉥',
          unitSuffix: th.unitSuffix
        }
      };

      const ans = '㉠ $' + b1 + '$, ㉡ $' + b3 + '$, ㉢ $' + s1 + '$, ㉣ $' + s2 + '$, ㉤ $' + th.bigU + '$, ㉥ $' + th.smallU + '$';
      const wrongs = [
        '㉠ $' + b1 + '$, ㉡ $' + b3 + '$, ㉢ $' + s2 + '$, ㉣ $' + s1 + '$, ㉤ $' + th.bigU + '$, ㉥ $' + th.smallU + '$',
        '㉠ $' + s1 + '$, ㉡ $' + s3 + '$, ㉢ $' + b1 + '$, ㉣ $' + b2 + '$, ㉤ $' + th.bigU + '$, ㉥ $' + th.smallU + '$',
        '㉠ $' + b1 + '$, ㉡ $' + b3 + '$, ㉢ $' + s1 + '$, ㉣ $' + s2 + '$, ㉤ $' + (th.bigU / 10) + '$, ㉥ $' + (th.smallU / 10) + '$',
        '㉠ $' + b3 + '$, ㉡ $' + b1 + '$, ㉢ $' + s1 + '$, ㉣ $' + s2 + '$, ㉤ $' + th.bigU + '$, ㉥ $' + th.smallU + '$',
        '㉠ $' + (b1 + 1) + '$, ㉡ $' + b3 + '$, ㉢ $' + s1 + '$, ㉣ $' + (s2 + 1) + '$, ㉤ $' + th.bigU + '$, ㉥ $' + th.smallU + '$'
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: th.topTitle + H.josa(th.topTitle, '을를') + ' 나타낸 표입니다. 그림그래프에 나타낼 그림의 개수와 각 그림이 나타내는 수를 ㉠~㉥에 알맞게 짝 지은 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: th.cats[0] + '의 수가 $' + v0 + '$이고 큰 그림 $' + b0 + '$개, 작은 그림 $' + s0 + '$개이므로 큰 그림은 $' + th.bigU + '$, 작은 그림은 $' + th.smallU + '$' + H.josa(String(th.smallU), '을를') + ' 나타낸다. 따라서 ㉠ $' + b1 + '$, ㉡ $' + b3 + '$, ㉢ $' + s1 + '$, ㉣ $' + s2 + '$, ㉤ $' + th.bigU + '$, ㉥ $' + th.smallU + '$이다.'
      };
    }
  });

  // 묶음 3, 16, 21 (번호 5, 6, 37, 43) - 3단계
  T.push({
    id: 'w33003',
    name: '그림그래프를 보고 가장 많이 준비해야 할 것 고르기 (3단계)',
    pages: [5, 6, 37, 43],
    level: 3,
    gen(R) {
      const themes = [
        {
          title: '일주일 동안 팔린 종류별 음식의 수',
          colHeaders: ['종류', '음식의 수'],
          icon: '그릇',
          legend: ['100그릇', '10그릇'],
          unit: [100, 10],
          items: ['비빔밥', '볶음밥', '칼국수', '냉면', '짜장면'],
          qText: '어느 음식점에서 일주일 동안 팔린 음식의 수를 그림그래프로 나타내었습니다. 다음 주에 가장 많이 팔린 음식 재료를 가장 많이 준비한다면 어떤 음식 재료를 가장 많이 준비하면 좋을지 고르세요.'
        },
        {
          title: '학생들이 좋아하는 간식',
          colHeaders: ['간식', '학생 수'],
          icon: '얼굴',
          legend: ['10명', '1명'],
          unit: [10, 1],
          items: ['떡볶이', '김밥', '라면', '순대', '만두'],
          qText: '학교 $3$학년 학생들이 좋아하는 간식을 조사하여 그림그래프로 나타내었습니다. 가장 많은 학생들이 좋아하는 간식을 한 가지만 준비한다면 어떤 간식을 준비하면 좋을지 고르세요.'
        },
        {
          title: '일주일 동안 팔린 종류별 빵의 수',
          colHeaders: ['종류', '빵의 수'],
          icon: '빵',
          legend: ['10개', '1개'],
          unit: [10, 1],
          items: ['단팥빵', '크림빵', '소보로빵', '식빵', '피자빵'],
          qText: '빵집에서 일주일 동안 팔린 빵의 수를 그림그래프로 나타내었습니다. 다음 주에 가장 많이 팔린 빵을 가장 많이 만든다면 어떤 빵을 가장 많이 만들면 좋을지 고르세요.'
        }
      ];
      const th = R.pick(themes);
      const picked = R.sample(th.items, 4);
      const counts = R.sample([14, 21, 25, 32, 36, 42, 45, 53], 4);
      let maxIdx = 0;
      for (let i = 1; i < 4; i++) {
        if (counts[i] > counts[maxIdx]) maxIdx = i;
      }
      const rows = picked.map((label, i) => ({
        label: label,
        icons: [Math.floor(counts[i] / 10), counts[i] % 10]
      }));

      const fig = {
        tool: 'drawPictographE108H',
        input: {
          title: th.title,
          colHeaders: th.colHeaders,
          headerColor: '초록',
          icon: th.icon,
          rows: rows,
          legend: th.legend
        }
      };

      const ans = picked[maxIdx];
      const wrongs = th.items.filter(x => x !== ans);
      const ch = H.choices(R, ans, wrongs);
      const maxVal = counts[maxIdx] * th.unit[1];
      return {
        question: th.qText,
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: ans + H.josa(ans, '이가') + ' $' + maxVal + '$' + th.legend[1].replace(/[0-9]/g, '') + H.josa(th.legend[1].replace(/[0-9]/g, ''), '으로') + ' 가장 많으므로 ' + ans + H.josa(ans, '을를') + ' 가장 많이 준비하면 좋다.'
      };
    }
  });

  // 묶음 4 (번호 7, 8) - 2단계
  T.push({
    id: 'w33004',
    name: '그림그래프에서 큰 그림과 작은 그림이 나타내는 수 알기',
    pages: [7, 8],
    level: 2,
    gen(R) {
      const themes = [
        { title: '마을별 초등학생 수', colHeaders: ['마을', '초등학생 수'], icon: '얼굴', items: ['푸른', '햇살', '별빛', '구름'], unit: '명' },
        { title: '모둠별 모은 빈 병의 수', colHeaders: ['모둠', '빈 병의 수'], icon: '병', items: ['슬기', '지혜', '용기', '희망'], unit: '개' },
        { title: '학생들이 읽은 책의 수', colHeaders: ['이름', '책의 수'], icon: '책', items: ['민준', '서연', '지호', '하은'], unit: '권' },
        { title: '농장별 사과나무 수', colHeaders: ['농장', '사과나무 수'], icon: '나무', items: ['가', '나', '다', '라'], unit: '그루' }
      ];
      const th = R.pick(themes);
      const pair = R.pick([[10, 1], [100, 10]]);
      const bigU = pair[0], smallU = pair[1];
      const rows = th.items.slice(0, 3).map(lb => ({
        label: lb,
        icons: [R.int(1, 3), R.int(1, 5)]
      }));

      const fig = {
        tool: 'drawPictographE108H',
        input: {
          title: th.title,
          colHeaders: th.colHeaders,
          headerColor: '초록',
          icon: th.icon,
          rows: rows,
          legend: [bigU + th.unit, smallU + th.unit],
          footerLines: ['큰 그림 : ( ㉠ ), 작은 그림 : ( ㉡ )']
        }
      };

      const ans = '㉠ $' + bigU + '$' + th.unit + ', ㉡ $' + smallU + '$' + th.unit;
      const wrongs = [
        '㉠ $' + smallU + '$' + th.unit + ', ㉡ $' + bigU + '$' + th.unit,
        '㉠ $' + (bigU * 10) + '$' + th.unit + ', ㉡ $' + bigU + '$' + th.unit,
        '㉠ $' + bigU + '$' + th.unit + ', ㉡ $' + (smallU * 5) + '$' + th.unit,
        '㉠ $' + (bigU / 2) + '$' + th.unit + ', ㉡ $' + smallU + '$' + th.unit,
        '㉠ $' + (bigU * 2) + '$' + th.unit + ', ㉡ $' + (smallU * 2) + '$' + th.unit
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '그림그래프를 보고 큰 그림과 작은 그림이 각각 몇 ' + th.unit + H.josa(th.unit, '을를') + ' 나타내는지 ㉠, ㉡에 알맞은 것을 차례로 짝 지은 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: '그림그래프의 오른쪽 아래를 보면 큰 그림은 $' + bigU + '$' + th.unit + ', 작은 그림은 $' + smallU + '$' + th.unit + H.josa(th.unit, '을를') + ' 나타낸다.'
      };
    }
  });

  // 묶음 5 (번호 9, 10, 11, 12, 13, 14, 15, 16) - 3단계
  T.push({
    id: 'w33005',
    name: '그림그래프를 보고 특정 항목의 수 구하기',
    pages: [9, 10, 11, 12, 13, 14, 15, 16],
    level: 3,
    gen(R) {
      const themes = [
        {
          title: '마을별 가로수 수',
          colHeaders: ['마을', '가로수 수'],
          icon: '나무',
          items: ['누리', '푸른', '햇빛', '별빛'],
          bigU: 100,
          smallU: 10,
          unit: '그루',
          qFn: (lb) => lb + ' 마을의 가로수는 몇 그루인지 구하세요.'
        },
        {
          title: '목장별 우유 생산량',
          colHeaders: ['목장', '우유 생산량'],
          icon: '병',
          items: ['봄', '여름', '가을', '겨울'],
          bigU: 10,
          smallU: 1,
          unit: 'kg',
          qFn: (lb) => lb + ' 목장에서 생산한 우유의 양은 몇 $\\text{kg}$인지 구하세요.'
        },
        {
          title: '제과점별 빵 판매량',
          colHeaders: ['제과점', '빵 판매량'],
          icon: '빵',
          items: ['가', '나', '다', '라'],
          bigU: 10,
          smallU: 1,
          unit: '개',
          qFn: (lb) => lb + ' 제과점의 빵 판매량은 몇 개인지 구하세요.'
        },
        {
          title: '과수원별 사과 생산량',
          colHeaders: ['과수원', '사과 생산량'],
          icon: '사과',
          items: ['가', '나', '다', '라'],
          bigU: 100,
          smallU: 10,
          unit: 'kg',
          qFn: (lb) => lb + ' 과수원의 사과 생산량은 몇 $\\text{kg}$인지 구하세요.'
        }
      ];
      const th = R.pick(themes);
      const rows = th.items.map(lb => ({
        label: lb,
        icons: [R.int(1, 5), R.int(1, 8)]
      }));
      const targetIdx = R.int(0, 3);
      const target = rows[targetIdx];
      const ans = target.icons[0] * th.bigU + target.icons[1] * th.smallU;

      const fig = {
        tool: 'drawPictographE108H',
        input: {
          title: th.title,
          colHeaders: th.colHeaders,
          headerColor: '초록',
          icon: th.icon,
          rows: rows,
          legend: [th.bigU + th.unit, th.smallU + th.unit]
        }
      };

      return {
        question: '그림그래프를 보고 ' + th.qFn(target.label),
        figure: fig,
        answer: ans,
        solution: target.label + '의 큰 그림이 $' + target.icons[0] + '$개, 작은 그림이 $' + target.icons[1] + '$개이므로 $' + (target.icons[0] * th.bigU) + '+' + (target.icons[1] * th.smallU) + '=' + ans + '$(' + th.unit + ')이다.'
      };
    }
  });

  // 묶음 6 (번호 17, 18) - 4단계
  T.push({
    id: 'w33006',
    name: '표를 보고 그림그래프에 그려야 할 알맞은 그림 고르기',
    pages: [17, 18],
    level: 4,
    gen(R) {
      const mode = 0;
      if (mode === 0) {
        const themes = [
          { title: '양계장별 달걀 생산량', cat: '양계장', rowLb: '생산량(kg)', col2: '달걀 생산량', icon: '달걀', unit: 'kg', items: ['가', '나', '다', '라'] },
          { title: '농장별 감자 수확량', cat: '농장', rowLb: '수확량(kg)', col2: '감자 수확량', icon: '호박', unit: 'kg', items: ['가', '나', '다', '라'] },
          { title: '학급별 모은 신문지 양', cat: '학급', rowLb: '신문지(kg)', col2: '신문지 양', icon: '신문', unit: 'kg', items: ['1반', '2반', '3반', '4반'] }
        ];
        const th = R.pick(themes);
        const pairs = R.sample([[4, 2], [2, 1], [2, 4], [3, 3], [3, 1], [1, 5], [4, 1], [3, 5]], 4);
        const vals = pairs.map(p => p[0] * 10 + p[1]);
        const sum = vals[0] + vals[1] + vals[2] + vals[3];
        const targetIdx = R.int(0, 3);
        const correctPair = pairs[targetIdx];

        const cand = [
          [correctPair[1], correctPair[0]],
          [correctPair[0], correctPair[1] + 1],
          [correctPair[0] + 1, correctPair[1]],
          [correctPair[0] > 1 ? correctPair[0] - 1 : 2, correctPair[1] + 2],
          [correctPair[0] + 1, correctPair[1] > 1 ? correctPair[1] - 1 : 3]
        ];
        const uniq = [correctPair];
        for (const c of cand) {
          if (!uniq.some(u => u[0] === c[0] && u[1] === c[1])) uniq.push(c);
          if (uniq.length === 5) break;
        }
        const shuffledChoices = R.shuffle(uniq);
        const ansIdx = shuffledChoices.findIndex(u => u[0] === correctPair[0] && u[1] === correctPair[1]) + 1;

        const fig = {
          tool: 'drawPictographE108H',
          input: {
            topTable: {
              title: th.title,
              headers: [th.cat, th.items[0], th.items[1], th.items[2], th.items[3], '합계'],
              rows: [[th.rowLb, vals[0], vals[1], vals[2], vals[3], sum]]
            },
            title: th.title,
            colHeaders: [th.cat, th.col2],
            headerColor: '노랑',
            icon: th.icon,
            rows: [],
            legend: ['10' + th.unit, '1' + th.unit],
            choices: shuffledChoices
          }
        };

        return {
          question: th.title + H.josa(th.title, '을를') + ' 조사하여 표로 나타내었습니다. 표를 보고 그림그래프로 나타낼 때 ' + th.items[targetIdx] + ' ' + th.cat + '의 그림으로 알맞은 것을 고르세요.',
          figure: fig,
          choices: ['①', '②', '③', '④', '⑤'],
          answer: ansIdx,
          solution: th.items[targetIdx] + ' ' + th.cat + '은 $' + vals[targetIdx] + '\\text{ ' + th.unit + '}$이므로 큰 그림 $' + correctPair[0] + '$개, 작은 그림 $' + correctPair[1] + '$개로 나타낸 ' + ['①', '②', '③', '④', '⑤'][ansIdx - 1] + '이다.'
        };
      } else {
        const items = ['가', '나', '다', '라'];
        const triples = R.sample([
          [2, 1, 3], [1, 0, 3], [3, 1, 1], [2, 1, 4], [1, 1, 4], [3, 0, 2], [2, 0, 4]
        ], 4);
        const vals = triples.map(t => t[0] * 10 + t[1] * 5 + t[2]);
        const sum = vals[0] + vals[1] + vals[2] + vals[3];
        const targetIdx = R.int(0, 3);
        const cp = triples[targetIdx];

        const cand = [
          [cp[0], 0, cp[1] * 5 + cp[2]],
          [cp[0] + 1, cp[1], cp[2]],
          [cp[0], cp[1] === 1 ? 0 : 1, cp[2]],
          [cp[0], cp[1], cp[2] + 1],
          [cp[0] > 1 ? cp[0] - 1 : 2, 1, cp[2] + 2]
        ];
        const uniq = [cp];
        for (const c of cand) {
          if (!uniq.some(u => u[0] === c[0] && u[1] === c[1] && u[2] === c[2])) uniq.push(c);
          if (uniq.length === 5) break;
        }
        const shuffledChoices = R.shuffle(uniq);
        const ansIdx = shuffledChoices.findIndex(u => u[0] === cp[0] && u[1] === cp[1] && u[2] === cp[2]) + 1;

        const fig = {
          tool: 'drawPicGraphE107H',
          input: {
            topTable: {
              title: '모둠별로 딴 밤의 수',
              headers: ['모둠', items[0], items[1], items[2], items[3], '합계'],
              rows: [['밤 수(개)', vals[0], vals[1], vals[2], vals[3], sum]]
            },
            title: '모둠별로 딴 밤의 수',
            colHeaders: ['모둠', '밤의 수'],
            headerColor: '초록',
            icon: 'sweetPotato',
            legend: [
              { size: 'L', label: '10개' },
              { size: 'M', label: '5개' },
              { size: 'S', label: '1개' }
            ],
            rows: [],
            choices5: shuffledChoices.map(c => ({ counts: c }))
          }
        };

        return {
          question: '모둠별로 딴 밤의 수를 조사하여 나타낸 표입니다. 그림그래프로 나타낼 때 ' + items[targetIdx] + ' 모둠의 그림으로 알맞은 것을 고르세요.',
          figure: fig,
          choices: ['①', '②', '③', '④', '⑤'],
          answer: ansIdx,
          solution: items[targetIdx] + ' 모둠이 딴 밤의 수는 $' + vals[targetIdx] + '$개이므로 $10$개짜리 그림 $' + cp[0] + '$개, $5$개짜리 그림 $' + cp[1] + '$개, $1$개짜리 그림 $' + cp[2] + '$개로 나타낸 ' + ['①', '②', '③', '④', '⑤'][ansIdx - 1] + '이다.'
        };
      }
    }
  });

  // 묶음 7 (번호 19, 20, 21) - 3단계
  T.push({
    id: 'w33007',
    name: '표를 보고 그림그래프로 나타낼 때 큰 그림과 작은 그림의 단위 정하기 (3단계)',
    pages: [19, 20, 21],
    level: 3,
    gen(R) {
      const themes = [
        { title: '마을별 감자 수확량', cat: '마을', rowLb: '수확량(kg)', items: ['가', '나', '다', '라'], icon: 'potato', unit: 'kg', bigU: 100, smallU: 10 },
        { title: '농장별 고구마 수확량', cat: '농장', rowLb: '수확량(kg)', items: ['가', '나', '다', '라'], icon: 'sweetPotato', unit: 'kg', bigU: 100, smallU: 10 },
        { title: '농장별 체험에 참가한 사람 수', cat: '농장', rowLb: '사람 수(명)', items: ['가', '나', '다', '라'], icon: 'face', unit: '명', bigU: 10, smallU: 1 },
        { title: '반별 읽은 책의 수', cat: '반', rowLb: '책의 수(권)', items: ['1반', '2반', '3반', '4반'], icon: 'book', unit: '권', bigU: 10, smallU: 1 }
      ];
      const th = R.pick(themes);
      const vals = [
        R.int(1, 3) * th.bigU + R.int(1, 5) * th.smallU,
        R.int(1, 3) * th.bigU + R.int(1, 5) * th.smallU,
        R.int(1, 3) * th.bigU + R.int(1, 5) * th.smallU,
        R.int(1, 3) * th.bigU + R.int(1, 5) * th.smallU
      ];
      const sum = vals[0] + vals[1] + vals[2] + vals[3];

      const fig = {
        tool: 'drawTableBoxE107H',
        input: {
          mode: 'iconBlanks',
          table: {
            title: th.title,
            headers: [th.cat, th.items[0], th.items[1], th.items[2], th.items[3], '합계'],
            rows: [[th.rowLb, vals[0], vals[1], vals[2], vals[3], sum]]
          },
          icon: th.icon,
          lines: [
            { size: 'L', label: '큰 그림 : ( ㉠ )' },
            { size: 'S', label: '작은 그림 : ( ㉡ )' }
          ]
        }
      };

      const ans = '㉠ $' + th.bigU + '$' + th.unit + ', ㉡ $' + th.smallU + '$' + th.unit;
      const wrongs = [
        '㉠ $' + th.smallU + '$' + th.unit + ', ㉡ $' + th.bigU + '$' + th.unit,
        '㉠ $' + (th.bigU * 10) + '$' + th.unit + ', ㉡ $' + th.bigU + '$' + th.unit,
        '㉠ $' + th.bigU + '$' + th.unit + ', ㉡ $' + (th.smallU * 5) + '$' + th.unit,
        '㉠ $' + (th.bigU * 5) + '$' + th.unit + ', ㉡ $' + th.smallU + '$' + th.unit,
        '㉠ $' + (th.bigU / 10) + '$' + th.unit + ', ㉡ $' + th.smallU + '$' + th.unit
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '표를 보고 그림그래프로 나타내려고 합니다. 큰 그림과 작은 그림은 각각 몇 ' + th.unit + H.josa(th.unit, '을를') + ' 나타내는 것이 좋을지 ㉠, ㉡에 알맞은 것을 차례로 짝 지은 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: '표의 수가 $' + th.bigU + '$ 단위와 $' + th.smallU + '$ 단위로 이루어져 있으므로 큰 그림은 $' + th.bigU + '$' + th.unit + ', 작은 그림은 $' + th.smallU + '$' + th.unit + H.josa(th.unit, '을를') + ' 나타내는 것이 좋다.'
      };
    }
  });

  // 묶음 9 (번호 26) - 2단계
  T.push({
    id: 'w33008',
    name: '그림그래프의 특징과 편리한 점 알기',
    pages: [26],
    level: 2,
    gen(R) {
      const subjects = [
        '마을별 병원 수의 많고 적음을 한눈에 비교하려고 할 때',
        '반별 학생 수의 많고 적음을 그림의 크기로 한눈에 알아보고 싶을 때',
        '과수원별 사과 생산량의 많고 적음을 한눈에 쉽게 비교하려고 할 때',
        '요일별 도서관 이용자 수의 많고 적음을 한눈에 비교하려고 할 때',
        '모둠별 모은 폐건전지 수의 많고 적음을 한눈에 비교하려고 할 때',
        '지역별 초등학교 수의 많고 적음을 한눈에 비교하려고 할 때',
        '월별 독서량의 많고 적음을 한눈에 쉽게 비교하려고 할 때',
        '농장별 달걀 생산량의 많고 적음을 한눈에 비교하려고 할 때',
        '마을별 나무 수의 많고 적음을 한눈에 비교하려고 할 때',
        '반별 모은 빈 병 수의 많고 적음을 한눈에 비교하려고 할 때',
        '가게별 아이스크림 판매량의 많고 적음을 한눈에 비교하려고 할 때',
        '학년별 안경을 쓴 학생 수의 많고 적음을 한눈에 비교하려고 할 때',
        '마을별 자전거 수의 많고 적음을 한눈에 비교하려고 할 때',
        '목장별 우유 생산량의 많고 적음을 한눈에 비교하려고 할 때',
        '요일별 빵 판매량의 많고 적음을 한눈에 비교하려고 할 때',
        '반별 읽은 책 수의 많고 적음을 한눈에 비교하려고 할 때',
        '지역별 도서관 수의 많고 적음을 한눈에 비교하려고 할 때',
        '마을별 쌀 생산량의 많고 적음을 한눈에 비교하려고 할 때',
        '월별 방문객 수의 많고 적음을 한눈에 비교하려고 할 때',
        '마을별 학생 수의 많고 적음을 한눈에 비교하려고 할 때'
      ];
      const sub = R.pick(subjects);
      const ans = '그림그래프';
      const wrongs = ['표', '계산기', '자', '시계', '달력'];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: sub + ' 무엇으로 나타내는 것이 가장 편리한지 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '조사한 자료의 수를 그림으로 나타낸 그림그래프를 이용하면 수의 많고 적음을 한눈에 쉽게 비교할 수 있다.'
      };
    }
  });

  // 묶음 10 (번호 27, 28) - 4단계
  T.push({
    id: 'w33009',
    name: '그림그래프를 보고 각 항목의 수 차례로 구하기',
    pages: [27, 28],
    level: 4,
    gen(R) {
      const themes = [
        {
          title: '과일 가게에서 팔린 월별 사과의 수',
          colHeaders: ['월', '사과의 수'],
          icon: '사과',
          items: ['9월', '10월', '11월', '12월'],
          unit: '상자'
        },
        {
          title: '마을별 심은 나무 수',
          colHeaders: ['마을', '나무 수'],
          icon: '나무',
          items: ['중앙', '한솔', '초원', '가람'],
          unit: '그루'
        },
        {
          title: '모둠별 읽은 책의 수',
          colHeaders: ['모둠', '책의 수'],
          icon: '책',
          items: ['슬기', '지혜', '용기', '희망'],
          unit: '권'
        }
      ];
      const th = R.pick(themes);
      const pairs = [
        [R.int(1, 5), R.int(1, 7)],
        [R.int(1, 5), R.int(1, 7)],
        [R.int(1, 5), R.int(1, 7)],
        [R.int(1, 5), R.int(1, 7)]
      ];
      const vals = pairs.map(p => p[0] * 10 + p[1]);
      const rows = th.items.map((lb, i) => ({
        label: lb,
        icons: pairs[i]
      }));

      const fig = {
        tool: 'drawPictographE108H',
        input: {
          title: th.title,
          colHeaders: th.colHeaders,
          headerColor: '초록',
          icon: th.icon,
          rows: rows,
          legend: ['10' + th.unit, '1' + th.unit],
          footerLines: [
            th.items[0] + ' : ㉠' + th.unit + ', ' + th.items[1] + ' : ㉡' + th.unit,
            th.items[2] + ' : ㉢' + th.unit + ', ' + th.items[3] + ' : ㉣' + th.unit
          ]
        }
      };

      const ans = '㉠ $' + vals[0] + '$, ㉡ $' + vals[1] + '$, ㉢ $' + vals[2] + '$, ㉣ $' + vals[3] + '$';
      const wrongs = [
        '㉠ $' + vals[1] + '$, ㉡ $' + vals[0] + '$, ㉢ $' + vals[2] + '$, ㉣ $' + vals[3] + '$',
        '㉠ $' + vals[0] + '$, ㉡ $' + vals[1] + '$, ㉢ $' + vals[3] + '$, ㉣ $' + vals[2] + '$',
        '㉠ $' + (vals[0] + 10) + '$, ㉡ $' + vals[1] + '$, ㉢ $' + (vals[2] - 1) + '$, ㉣ $' + vals[3] + '$',
        '㉠ $' + vals[0] + '$, ㉡ $' + (vals[1] + 1) + '$, ㉢ $' + vals[2] + '$, ㉣ $' + (vals[3] + 10) + '$',
        '㉠ $' + (pairs[0][1] * 10 + pairs[0][0]) + '$, ㉡ $' + vals[1] + '$, ㉢ $' + vals[2] + '$, ㉣ $' + vals[3] + '$'
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: th.title + H.josa(th.title, '을를') + ' 조사하여 그림그래프로 나타내었습니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: '큰 그림은 $10$' + th.unit + ', 작은 그림은 $1$' + th.unit + '이므로 ㉠ $' + vals[0] + '$, ㉡ $' + vals[1] + '$, ㉢ $' + vals[2] + '$, ㉣ $' + vals[3] + '$이다.'
      };
    }
  });

  // 묶음 11, 20 (번호 29, 30, 31, 42) - 3단계
  T.push({
    id: 'w33010',
    name: '그림그래프를 보고 수가 가장 많거나 적은 항목 고르기',
    pages: [29, 30, 31, 42],
    level: 3,
    gen(R) {
      const themes = [
        {
          title: '마을별 초등학생 수',
          colHeaders: ['마을', '초등학생 수'],
          icon: '얼굴',
          items: ['하늘', '별빛', '무지개', '구름', '푸른'],
          suffix: ' 마을',
          unit: '명',
          subject: '초등학생이'
        },
        {
          title: '동별 자전거 수',
          colHeaders: ['동', '자전거 수'],
          icon: '원',
          items: ['가', '나', '다', '라', '마'],
          suffix: ' 동',
          unit: '대',
          subject: '자전거 수가'
        },
        {
          title: '마을별 도서관을 이용한 사람 수',
          colHeaders: ['마을', '사람 수'],
          icon: '얼굴',
          items: ['햇빛', '푸른', '바람', '구름', '초원'],
          suffix: ' 마을',
          unit: '명',
          subject: '도서관을 이용한 사람 수가'
        }
      ];
      const th = R.pick(themes);
      const askMax = R.int(0, 1) === 1;
      const counts = R.sample([13, 15, 22, 26, 28, 34, 37, 41], 4);
      const picked = th.items.slice(0, 4);

      let targetIdx = 0;
      for (let i = 1; i < 4; i++) {
        if (askMax ? counts[i] > counts[targetIdx] : counts[i] < counts[targetIdx]) {
          targetIdx = i;
        }
      }

      const rows = picked.map((lb, i) => ({
        label: lb,
        icons: [Math.floor(counts[i] / 10), counts[i] % 10]
      }));

      const fig = {
        tool: 'drawPictographE108H',
        input: {
          title: th.title,
          colHeaders: th.colHeaders,
          headerColor: '노랑',
          icon: th.icon,
          rows: rows,
          legend: ['10' + th.unit, '1' + th.unit]
        }
      };

      const ans = picked[targetIdx] + th.suffix;
      const wrongs = th.items.map(x => x + th.suffix).filter(x => x !== ans);
      const ch = H.choices(R, ans, wrongs);
      return {
        question: th.title + H.josa(th.title, '을를') + ' 조사하여 나타낸 그림그래프입니다. ' + th.subject + ' 가장 ' + (askMax ? '많은' : '적은') + ' 곳을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: ans + H.josa(ans, '이가') + ' $' + counts[targetIdx] + '$' + th.unit + H.josa(th.unit, '으로') + ' 가장 ' + (askMax ? '많다.' : '적다.')
      };
    }
  });

  // 묶음 12 (번호 32, 33) - 4단계
  T.push({
    id: 'w33011',
    name: '그림그래프를 보고 한 상자에 나누어 담은 상자 수 구하기',
    pages: [32, 33],
    level: 4,
    gen(R) {
      const themes = [
        {
          title: '농장별 감자 생산량',
          colHeaders: ['농장', '생산량'],
          icon: 'potato',
          items: ['장수', '햇살', '초록', '샘터'],
          crop: '감자',
          place: '농장'
        },
        {
          title: '과수원별 사과 생산량',
          colHeaders: ['과수원', '생산량'],
          icon: 'apple',
          items: ['푸른', '햇살', '초록', '건강'],
          crop: '사과',
          place: '과수원'
        }
      ];
      const th = R.pick(themes);
      const boxKg = R.pick([2, 3, 4, 5, 6, 8]);
      const validWeights = [];
      for (let b = 1; b <= 3; b++) {
        for (let s = 1; s <= 6; s++) {
          const w = b * 100 + s * 10;
          if (w % boxKg === 0) validWeights.push([b, s, w]);
        }
      }
      const targetTuple = R.pick(validWeights);
      const targetIdx = R.int(0, 3);

      const rows = th.items.map((lb, i) => {
        if (i === targetIdx) return { label: lb, counts: [targetTuple[0], targetTuple[1]] };
        return { label: lb, counts: [R.int(1, 3), R.int(1, 5)] };
      });

      const fig = {
        tool: 'drawPicGraphE107H',
        input: {
          title: th.title,
          colHeaders: th.colHeaders,
          headerColor: '노랑',
          icon: th.icon,
          legend: [
            { size: 'L', label: '100kg' },
            { size: 'S', label: '10kg' }
          ],
          rows: rows
        }
      };

      const targetName = th.items[targetIdx];
      const totalKg = targetTuple[2];
      const ans = totalKg / boxKg;
      return {
        question: th.title + H.josa(th.title, '을를') + ' 조사하여 나타낸 그림그래프입니다. ' + targetName + ' ' + th.place + '에서 생산한 ' + th.crop + H.josa(th.crop, '을를') + ' 한 상자에 $' + boxKg + '\\text{ kg}$씩 남김없이 모두 담아 팔았다면 판 ' + th.crop + H.josa(th.crop, '은는') + ' 몇 상자인지 구하세요.',
        figure: fig,
        answer: ans,
        solution: targetName + ' ' + th.place + '의 ' + th.crop + ' 생산량은 $' + totalKg + '\\text{ kg}$이므로 한 상자에 $' + boxKg + '\\text{ kg}$씩 담으면 $' + totalKg + '\\div' + boxKg + '=' + ans + '$(상자)이다.'
      };
    }
  });

  // 묶음 13 (번호 34) - 4단계
  T.push({
    id: 'w33012',
    name: '표를 보고 그림그래프로 나타낼 때 큰 그림과 작은 그림의 단위 정하기 (4단계)',
    pages: [34],
    level: 4,
    gen(R) {
      const themes = [
        { title: '여행 가고 싶은 나라별 학생 수', cat: '나라', rowLb: '학생 수(명)', items: ['일본', '미국', '중국', '호주'], icon: 'face', unit: '명' },
        { title: '좋아하는 민속놀이별 학생 수', cat: '민속놀이', rowLb: '학생 수(명)', items: ['윷놀이', '제기차기', '연날리기', '팽이치기'], icon: 'smile', unit: '명' },
        { title: '학급별 모은 우유갑 수', cat: '학급', rowLb: '우유갑 수(개)', items: ['1반', '2반', '3반', '4반'], icon: 'milk', unit: '개' }
      ];
      const th = R.pick(themes);
      const pair = R.pick([[10, 1], [100, 10]]);
      const bigU = pair[0], smallU = pair[1];
      const vals = [
        R.int(2, 6) * bigU + R.int(1, 6) * smallU,
        R.int(2, 6) * bigU + R.int(1, 6) * smallU,
        R.int(2, 6) * bigU + R.int(1, 6) * smallU,
        R.int(2, 6) * bigU + R.int(1, 6) * smallU
      ];
      const sum = vals[0] + vals[1] + vals[2] + vals[3];

      const fig = {
        tool: 'drawTableBoxE107H',
        input: {
          mode: 'iconBlanks',
          table: {
            title: th.title,
            headers: [th.cat, th.items[0], th.items[1], th.items[2], th.items[3], '합계'],
            rows: [[th.rowLb, vals[0], vals[1], vals[2], vals[3], sum]]
          },
          icon: th.icon,
          lines: [
            { size: 'L', label: '( ㉠ )' },
            { size: 'S', label: '( ㉡ )' }
          ]
        }
      };

      const ans = '㉠ $' + bigU + '$' + th.unit + ', ㉡ $' + smallU + '$' + th.unit;
      const wrongs = [
        '㉠ $' + smallU + '$' + th.unit + ', ㉡ $' + bigU + '$' + th.unit,
        '㉠ $' + (bigU * 10) + '$' + th.unit + ', ㉡ $' + bigU + '$' + th.unit,
        '㉠ $' + bigU + '$' + th.unit + ', ㉡ $' + (smallU * 5) + '$' + th.unit,
        '㉠ $' + (bigU * 2) + '$' + th.unit + ', ㉡ $' + smallU + '$' + th.unit,
        '㉠ $' + (bigU * 5) + '$' + th.unit + ', ㉡ $' + (smallU * 5) + '$' + th.unit
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: th.title + H.josa(th.title, '을를') + ' 조사하여 나타낸 표입니다. 표를 보고 그림그래프로 나타낼 때 큰 그림과 작은 그림이 각각 몇 ' + th.unit + H.josa(th.unit, '을를') + ' 나타내는 것이 좋을지 ㉠, ㉡에 알맞은 것을 차례로 짝 지은 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: '표의 수가 $' + bigU + '$ 단위와 $' + smallU + '$ 단위로 나타나 있으므로 큰 그림은 $' + bigU + '$' + th.unit + ', 작은 그림은 $' + smallU + '$' + th.unit + H.josa(th.unit, '을를') + ' 나타내는 것이 좋다.'
      };
    }
  });

  // 묶음 14 (번호 35) - 4단계
  T.push({
    id: 'w33013',
    name: '표를 보고 그림그래프의 그림 개수와 단위 구하기 (십·일 단위)',
    pages: [35],
    level: 4,
    gen(R) {
      const themes = [
        {
          topTitle: '좋아하는 운동별 학생 수',
          catLabel: '운동',
          cats: ['야구', '축구', '농구', '태권도'],
          rowLabel: '학생 수(명)',
          icon: 'face',
          unitSuffix: '명'
        },
        {
          topTitle: '좋아하는 과일별 학생 수',
          catLabel: '과일',
          cats: ['사과', '딸기', '포도', '복숭아'],
          rowLabel: '학생 수(명)',
          icon: 'apple',
          unitSuffix: '명'
        },
        {
          topTitle: '모둠별 읽은 동화책 수',
          catLabel: '모둠',
          cats: ['슬기', '지혜', '용기', '희망'],
          rowLabel: '동화책 수(권)',
          icon: 'book',
          unitSuffix: '권'
        }
      ];
      const th = R.pick(themes);
      const b0 = R.int(2, 6), s0 = R.int(1, 7);
      const b1 = R.int(3, 7), s1 = R.int(2, 8);
      const b2 = R.int(2, 5), s2 = R.int(2, 8);
      const b3 = R.int(3, 6), s3 = R.int(1, 7);

      const v0 = b0 * 10 + s0;
      const v1 = b1 * 10 + s1;
      const v2 = b2 * 10 + s2;
      const v3 = b3 * 10 + s3;
      const sum = v0 + v1 + v2 + v3;

      const fig = {
        tool: 'drawIconCountTablew330',
        input: {
          topTitle: th.topTitle,
          topHeaders: [th.catLabel, th.cats[0], th.cats[1], th.cats[2], th.cats[3], '합계'],
          topRows: [[th.rowLabel, v0, v1, v2, v3, sum]],
          botTitle: th.topTitle,
          catLabel: th.catLabel,
          categories: th.cats,
          icon: th.icon,
          bigCounts: [b0, '㉠', b2, '㉡'],
          smallCounts: [s0, '㉢', '㉣', s3],
          bigUnit: '㉤',
          smallUnit: '㉥',
          unitSuffix: th.unitSuffix
        }
      };

      const ans = '㉠ $' + b1 + '$, ㉡ $' + b3 + '$, ㉢ $' + s1 + '$, ㉣ $' + s2 + '$, ㉤ $10$, ㉥ $1$';
      const wrongs = [
        '㉠ $' + b1 + '$, ㉡ $' + b3 + '$, ㉢ $' + s2 + '$, ㉣ $' + s1 + '$, ㉤ $10$, ㉥ $1$',
        '㉠ $' + s1 + '$, ㉡ $' + s3 + '$, ㉢ $' + b1 + '$, ㉣ $' + b2 + '$, ㉤ $10$, ㉥ $1$',
        '㉠ $' + b1 + '$, ㉡ $' + b3 + '$, ㉢ $' + s1 + '$, ㉣ $' + s2 + '$, ㉤ $100$, ㉥ $10$',
        '㉠ $' + b3 + '$, ㉡ $' + b1 + '$, ㉢ $' + s1 + '$, ㉣ $' + s2 + '$, ㉤ $10$, ㉥ $1$',
        '㉠ $' + (b1 + 1) + '$, ㉡ $' + b3 + '$, ㉢ $' + s1 + '$, ㉣ $' + (s2 - 1) + '$, ㉤ $10$, ㉥ $1$'
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: th.topTitle + H.josa(th.topTitle, '을를') + ' 나타낸 표입니다. 그림그래프에 나타낼 그림의 개수와 각 그림이 나타내는 수를 ㉠~㉥에 알맞게 짝 지은 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: th.cats[0] + '의 수가 $' + v0 + '$이고 큰 그림 $' + b0 + '$개, 작은 그림 $' + s0 + '$개이므로 큰 그림은 $10$, 작은 그림은 $1$을 나타낸다. 따라서 ㉠ $' + b1 + '$, ㉡ $' + b3 + '$, ㉢ $' + s1 + '$, ㉣ $' + s2 + '$, ㉤ $10$, ㉥ $1$이다.'
      };
    }
  });

  // 묶음 15 (번호 36) - 4단계
  T.push({
    id: 'w33014',
    name: '그림그래프를 보고 가장 많이 준비해야 할 것 고르기 (4단계)',
    pages: [36],
    level: 4,
    gen(R) {
      const themes = [
        {
          title: '일주일 동안 팔린 종류별 음식의 수',
          colHeaders: ['종류', '음식의 수'],
          icon: '그릇',
          legend: ['100그릇', '10그릇'],
          unit: [100, 10],
          items: ['비빔밥', '볶음밥', '칼국수', '냉면', '설렁탕'],
          qText: '어느 음식점에서 일주일 동안 팔린 음식의 수를 그림그래프로 나타내었습니다. 다음 주에 가장 많이 팔린 음식 재료를 가장 많이 준비한다면 어떤 음식 재료를 가장 많이 준비하면 좋을지 고르세요.'
        },
        {
          title: '한 달 동안 팔린 과일 상자 수',
          colHeaders: ['과일', '상자 수'],
          icon: '사과',
          legend: ['100상자', '10상자'],
          unit: [100, 10],
          items: ['사과', '배', '감', '복숭아', '포도'],
          qText: '과일 가게에서 한 달 동안 팔린 과일 상자 수를 그림그래프로 나타내었습니다. 다음 달에 가장 많이 팔린 과일을 가장 많이 준비한다면 어떤 과일을 가장 많이 준비하면 좋을지 고르세요.'
        }
      ];
      const th = R.pick(themes);
      const picked = R.sample(th.items, 4);
      const counts = R.sample([15, 23, 27, 34, 41, 45, 52], 4);
      let maxIdx = 0;
      for (let i = 1; i < 4; i++) {
        if (counts[i] > counts[maxIdx]) maxIdx = i;
      }
      const rows = picked.map((label, i) => ({
        label: label,
        icons: [Math.floor(counts[i] / 10), counts[i] % 10]
      }));

      const fig = {
        tool: 'drawPictographE108H',
        input: {
          title: th.title,
          colHeaders: th.colHeaders,
          headerColor: '초록',
          icon: th.icon,
          rows: rows,
          legend: th.legend
        }
      };

      const ans = picked[maxIdx];
      const wrongs = th.items.filter(x => x !== ans);
      const ch = H.choices(R, ans, wrongs);
      const maxVal = counts[maxIdx] * th.unit[1];
      return {
        question: th.qText,
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: ans + H.josa(ans, '이가') + ' $' + maxVal + '$' + th.legend[1].replace(/[0-9]/g, '') + H.josa(th.legend[1].replace(/[0-9]/g, ''), '으로') + ' 가장 많이 팔렸으므로 ' + ans + H.josa(ans, '을를') + ' 가장 많이 준비하면 좋다.'
      };
    }
  });

  // 묶음 17 (번호 38) - 4단계
  T.push({
    id: 'w33015',
    name: '그림그래프를 보고 조사한 내용이 무엇인지 고르기 (4단계)',
    pages: [38],
    level: 4,
    gen(R) {
      const themes = [
        {
          title: '도서관을 이용한 학생 수',
          colHeaders: ['요일', '학생 수'],
          icon: '얼굴',
          items: ['월요일', '화요일', '수요일', '목요일', '금요일'],
          legend: ['10명', '1명'],
          qIntro: '일주일 동안 도서관을 이용한 학생 수를 조사하여 나타낸 그림그래프입니다.',
          ans: '일주일 동안 요일별로 도서관을 이용한 학생 수',
          wrongs: [
            '어느 지역에 있는 도서관의 수',
            '도서관에 있는 전체 책의 수',
            '도서관에서 일하는 사서 선생님의 수',
            '학생들이 하루에 책을 읽는 시간'
          ]
        },
        {
          title: '박물관을 방문한 관람객 수',
          colHeaders: ['요일', '관람객 수'],
          icon: '얼굴',
          items: ['수요일', '목요일', '금요일', '토요일', '일요일'],
          legend: ['100명', '10명'],
          qIntro: '요일별 박물관을 방문한 관람객 수를 조사하여 나타낸 그림그래프입니다.',
          ans: '요일별로 박물관을 방문한 관람객 수',
          wrongs: [
            '전국에 있는 박물관의 수',
            '박물관에 전시된 유물의 수',
            '박물관 입장료의 합계',
            '박물관 관람 시간'
          ]
        },
        {
          title: '체조 교실에 참여한 학생 수',
          colHeaders: ['요일', '학생 수'],
          icon: '얼굴',
          items: ['월요일', '화요일', '수요일', '목요일', '금요일'],
          legend: ['10명', '1명'],
          qIntro: '일주일 동안 체조 교실에 참여한 학생 수를 조사하여 나타낸 그림그래프입니다.',
          ans: '일주일 동안 요일별로 체조 교실에 참여한 학생 수',
          wrongs: [
            '학교 운동장의 넓이',
            '체조 교실이 열리는 학교의 수',
            '체육 선생님의 수',
            '체조 동작의 종류 수'
          ]
        },
        {
          title: '급식실 잔반 없는 날 참여 학생 수',
          colHeaders: ['요일', '학생 수'],
          icon: '얼굴',
          items: ['월요일', '화요일', '수요일', '목요일', '금요일'],
          legend: ['10명', '1명'],
          qIntro: '일주일 동안 급식실 잔반 없는 날에 참여한 학생 수를 조사하여 나타낸 그림그래프입니다.',
          ans: '일주일 동안 요일별로 잔반 없는 날에 참여한 학생 수',
          wrongs: [
            '급식실의 식탁과 의자 수',
            '일주일 동안 나온 반찬의 종류 수',
            '조리사 선생님의 수',
            '점심시간의 길이'
          ]
        },
        {
          title: '과학실을 이용한 학생 수',
          colHeaders: ['요일', '학생 수'],
          icon: '얼굴',
          items: ['월요일', '화요일', '수요일', '목요일', '금요일'],
          legend: ['10명', '1명'],
          qIntro: '일주일 동안 과학실을 이용한 학생 수를 조사하여 나타낸 그림그래프입니다.',
          ans: '일주일 동안 요일별로 과학실을 이용한 학생 수',
          wrongs: [
            '과학실에 있는 실험 기구의 수',
            '학교에 있는 과학실의 수',
            '과학 실험의 종류 수',
            '과학 수업 시간'
          ]
        }
      ];
      const th = R.pick(themes);
      const rows = th.items.map(lb => ({
        label: lb,
        icons: [R.int(1, 3), R.int(1, 6)]
      }));

      const fig = {
        tool: 'drawPictographE108H',
        input: {
          title: th.title,
          colHeaders: th.colHeaders,
          headerColor: '분홍',
          icon: th.icon,
          rows: rows,
          legend: th.legend
        }
      };

      const ch = H.choices(R, th.ans, th.wrongs);
      return {
        question: th.qIntro + ' 조사한 것은 무엇인지 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: '그림그래프의 제목과 항목을 보면 조사한 것은 ' + th.ans + '이다.'
      };
    }
  });

  // 묶음 18 (번호 39) - 1단계
  T.push({
    id: 'w33016',
    name: '그림그래프를 보고 조사한 내용이 무엇인지 고르기 (1단계)',
    pages: [39],
    level: 1,
    gen(R) {
      const themes = [
        {
          title: '하루 동안 팔린 빵의 수',
          colHeaders: ['종류', '빵의 수'],
          icon: '빵',
          items: ['팥빵', '크림빵', '마늘빵', '식빵'],
          legend: ['10개', '1개'],
          qIntro: '빵집에서 하루 동안 팔린 빵의 수를 조사하여 나타낸 그림그래프입니다.',
          ans: '빵집에서 하루 동안 팔린 빵의 수',
          wrongs: [
            '동네에 있는 빵집의 수',
            '빵을 만드는 데 걸리는 시간',
            '빵 한 개의 무게',
            '빵집에서 일하는 제빵사의 수'
          ]
        },
        {
          title: '과일 가게에서 팔린 사과의 수',
          colHeaders: ['요일', '사과의 수'],
          icon: '사과',
          items: ['월요일', '화요일', '수요일', '목요일'],
          legend: ['10개', '1개'],
          qIntro: '과일 가게에서 요일별로 팔린 사과의 수를 조사하여 나타낸 그림그래프입니다.',
          ans: '과일 가게에서 요일별로 팔린 사과의 수',
          wrongs: [
            '동네에 있는 과일 가게의 수',
            '사과 한 개의 무게',
            '사과나무의 키',
            '과일 가게 주인의 나이'
          ]
        },
        {
          title: '서점에서 팔린 동화책의 수',
          colHeaders: ['종류', '동화책의 수'],
          icon: '책',
          items: ['전래', '창작', '위인', '과학'],
          legend: ['10권', '1권'],
          qIntro: '서점에서 종류별로 팔린 동화책의 수를 조사하여 나타낸 그림그래프입니다.',
          ans: '서점에서 종류별로 팔린 동화책의 수',
          wrongs: [
            '마을에 있는 서점의 수',
            '동화책 한 권의 쪽수',
            '동화책을 쓴 작가의 수',
            '서점이 문을 여는 시각'
          ]
        },
        {
          title: '꽃집에서 팔린 꽃의 수',
          colHeaders: ['종류', '꽃의 수'],
          icon: '꽃',
          items: ['장미', '튤립', '백합', '국화'],
          legend: ['10송이', '1송이'],
          qIntro: '꽃집에서 하루 동안 팔린 꽃의 수를 조사하여 나타낸 그림그래프입니다.',
          ans: '꽃집에서 하루 동안 팔린 꽃의 수',
          wrongs: [
            '동네에 있는 꽃집의 수',
            '꽃병의 무게',
            '꽃이 피는 계절의 수',
            '꽃집에서 일하는 직원의 수'
          ]
        },
        {
          title: '분식집에서 팔린 김밥의 수',
          colHeaders: ['종류', '김밥의 수'],
          icon: '김밥',
          items: ['야채', '치즈', '참치', '소고기'],
          legend: ['10줄', '1줄'],
          qIntro: '분식집에서 하루 동안 팔린 김밥의 수를 조사하여 나타낸 그림그래프입니다.',
          ans: '분식집에서 하루 동안 팔린 김밥의 수',
          wrongs: [
            '동네에 있는 분식집의 수',
            '김밥 한 줄의 길이',
            '김밥에 들어가는 재료의 무게',
            '분식집의 식탁 수'
          ]
        }
      ];
      const th = R.pick(themes);
      const rows = th.items.map(lb => ({
        label: lb,
        icons: [R.int(1, 3), R.int(1, 5)]
      }));

      const fig = {
        tool: 'drawPictographE108H',
        input: {
          title: th.title,
          colHeaders: th.colHeaders,
          headerColor: '노랑',
          icon: th.icon,
          rows: rows,
          legend: th.legend
        }
      };

      const ch = H.choices(R, th.ans, th.wrongs);
      return {
        question: th.qIntro + ' 조사한 것은 무엇인지 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: '그림그래프의 제목을 보면 조사한 것은 ' + th.ans + '이다.'
      };
    }
  });

  // 묶음 19 (번호 40, 41) - 2단계
  T.push({
    id: 'w33017',
    name: '조사한 자료의 그림을 보고 어떤 방법으로 조사했는지 고르기',
    pages: [40, 41],
    level: 2,
    gen(R) {
      const themes = [
        { name: '선주', title: '방과 후에 배우고 싶은 수업', items: ['요리', '미술', '컴퓨터', '댄스'], color: '초록' },
        { name: '주영', title: '좋아하는 과일', items: ['사과', '바나나', '포도', '감'], color: '파랑' },
        { name: '민재', title: '가고 싶은 현장 체험 학습 장소', items: ['과학관', '박물관', '수목원', '동물원'], color: '빨강' },
        { name: '서연', title: '좋아하는 계절', items: ['봄', '여름', '가을', '겨울'], color: '주황' },
        { name: '지호', title: '좋아하는 반려동물', items: ['강아지', '고양이', '햄스터', '토끼'], color: '보라' }
      ];
      const th = R.pick(themes);
      const boxes = th.items.map(lb => ({
        label: lb,
        count: R.int(4, 11),
        color: th.color
      }));

      const fig = {
        tool: 'drawTableBoxE107H',
        input: {
          mode: 'surveyGrid',
          title: th.title,
          boxes: boxes
        }
      };

      const ans = '붙임딱지 붙이기';
      const wrongs = [
        '직접 손 들기',
        '바른자(正)로 표시하기',
        '돌아가며 말하기',
        '수첩에 이름 적기'
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: th.name + '네 반 학생들이 ' + th.title + H.josa(th.title, '을를') + ' 조사한 것입니다. 어떤 방법으로 자료를 조사한 것인지 알맞은 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: '각 칸에 동그란 붙임딱지가 붙어 있으므로 붙임딱지 붙이기 방법으로 조사한 것이다.'
      };
    }
  });

  // 묶음 22 (번호 44) - 3단계
  T.push({
    id: 'w33018',
    name: '세 가지 그림이 쓰인 그림그래프를 보고 가장 많은 항목 고르기',
    pages: [44],
    level: 3,
    gen(R) {
      const themes = [
        {
          title: '3학년 학생들이 좋아하는 김밥',
          colHeaders: ['김밥', '학생 수'],
          items: ['치즈', '참치', '불고기', '돈가스', '야채'],
          qText: '학교 $3$학년 학생들이 좋아하는 김밥을 조사하여 나타낸 그림그래프입니다. 가장 많은 학생들이 좋아하는 김밥을 한 가지만 만든다면 어떤 김밥을 만드는 것이 좋을지 고르세요.',
          suffix: ' 김밥'
        },
        {
          title: '3학년 학생들이 좋아하는 피자',
          colHeaders: ['피자', '학생 수'],
          items: ['치즈', '불고기', '고구마', '포테이토', '페퍼로니'],
          qText: '학교 $3$학년 학생들이 좋아하는 피자를 조사하여 나타낸 그림그래프입니다. 가장 많은 학생들이 좋아하는 피자를 한 가지만 만든다면 어떤 피자를 만드는 것이 좋을지 고르세요.',
          suffix: ' 피자'
        },
        {
          title: '3학년 학생들이 좋아하는 주스',
          colHeaders: ['주스', '학생 수'],
          items: ['오렌지', '포도', '딸기', '사과', '토마토'],
          qText: '학교 $3$학년 학생들이 좋아하는 주스를 조사하여 나타낸 그림그래프입니다. 가장 많은 학생들이 좋아하는 주스를 한 가지만 준비한다면 어떤 주스를 준비하는 것이 좋을지 고르세요.',
          suffix: ' 주스'
        }
      ];
      const th = R.pick(themes);
      const picked = R.sample(th.items, 4);
      const vals = R.sample([26, 32, 37, 38, 40, 43, 46], 4);
      let maxIdx = 0;
      for (let i = 1; i < 4; i++) {
        if (vals[i] > vals[maxIdx]) maxIdx = i;
      }

      const rows = picked.map((lb, i) => {
        const v = vals[i];
        const c10 = Math.floor(v / 10);
        const rem = v % 10;
        const c5 = Math.floor(rem / 5);
        const c1 = rem % 5;
        const icons = [];
        for (let k = 0; k < c10; k++) icons.push({ size: 'L', icon: 'doubleCircle' });
        for (let k = 0; k < c5; k++) icons.push({ size: 'M', icon: 'triangle' });
        for (let k = 0; k < c1; k++) icons.push({ size: 'S', icon: 'circle' });
        return { label: lb, icons: icons };
      });

      const fig = {
        tool: 'drawPicGraphE107H',
        input: {
          title: th.title,
          colHeaders: th.colHeaders,
          headerColor: '분홍',
          icon: 'circle',
          legend: [
            { size: 'L', icon: 'doubleCircle', label: '10명' },
            { size: 'M', icon: 'triangle', label: '5명' },
            { size: 'S', icon: 'circle', label: '1명' }
          ],
          rows: rows
        }
      };

      const ans = picked[maxIdx] + th.suffix;
      const wrongs = th.items.map(x => x + th.suffix).filter(x => x !== ans);
      const ch = H.choices(R, ans, wrongs);
      return {
        question: th.qText,
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: ans + H.josa(ans, '을를') + ' 좋아하는 학생이 $' + vals[maxIdx] + '$명으로 가장 많으므로 ' + ans + H.josa(ans, '을를') + ' 만드는 것이 좋다.'
      };
    }
  });

  return {
    unit: 'w330',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w330',e)}}
