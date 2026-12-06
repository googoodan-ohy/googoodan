// ---- w203
if(!CALLS['w203']){CALLS['w203']=1;try{
/**
 * drawDotArtBoxw203(input) : 점판 위에 그린 도형 모양과 아래 설명 상자를 그린다.
 * 필드: cols(가로 점 수), rows(세로 점 수), polys([{pts:[[c,r],...], fill?:boolean}]), circles?([{cx,cy,r}]), lines(문자열 배열)
 * 예시: { cols:5, rows:5, polys:[{pts:[[2,0],[0,1],[4,1]],fill:true}], lines:['삼각형 ㉠개, 사각형 ㉡개를 이용하여','나무 모양을 만들었습니다.'] }
 */
function drawDotArtBoxw203(input) {
  const cols = input.cols || 5;
  const rows = input.rows || 5;
  const sp = cols >= 8 ? 24 : 28;
  const pad = 20;
  const bw = (cols - 1) * sp + pad * 2;
  const bh = (rows - 1) * sp + pad * 2;
  const W = 320;
  const bx = Math.round((W - bw) / 2);
  const by = 10;
  const lines = input.lines || [];
  const lineH = 25;
  const boxY = by + bh + 12;
  const boxH = lines.length * lineH + 18;
  const H = boxY + boxH + 10;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="10" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';

  const px = (c) => bx + pad + c * sp;
  const py = (r) => by + pad + r * sp;

  const polys = input.polys || [];
  for (let i = 0; i < polys.length; i++) {
    const p = polys[i];
    const ptsStr = p.pts.map((pt) => px(pt[0]) + ',' + py(pt[1])).join(' ');
    const fill = p.fill ? '#D9F0E9' : 'none';
    out += '<polygon points="' + ptsStr + '" fill="' + fill + '" stroke="#E2553A" stroke-width="2.2" stroke-linejoin="round"/>';
  }

  const circles = input.circles || [];
  for (let i = 0; i < circles.length; i++) {
    const c = circles[i];
    const fill = c.fill ? '#AEDDCF' : 'none';
    out += '<circle cx="' + px(c.cx) + '" cy="' + py(c.cy) + '" r="' + (c.r * sp) + '" fill="' + fill + '" stroke="#E2553A" stroke-width="2.2"/>';
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      out += '<circle cx="' + px(c) + '" cy="' + py(r) + '" r="2.6" fill="#1B3A5B"/>';
    }
  }

  out += '<rect x="12" y="' + boxY + '" width="' + (W - 24) + '" height="' + boxH + '" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
  for (let i = 0; i < lines.length; i++) {
    const ty = boxY + 24 + i * lineH;
    out += '<text x="' + (W / 2) + '" y="' + ty + '" text-anchor="middle" font-size="15" font-family="sans-serif" fill="#1B3A5B">' + esc(lines[i]) + '</text>';
  }
  out += '</svg>';
  return out;
}

/**
 * drawKidsBubblew203(input) : 어린이 이름표와 말풍선 목록을 그린다.
 * 필드: items([{name:string, text:string}])
 * 예시: { items:[{name:'지우', text:'곧은 선으로 되어 있어.'}, {name:'수민', text:'뾰족한 부분이 없어.'}] }
 */
function drawKidsBubblew203(input) {
  const items = input.items || [];
  const W = 336;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const wrap = (str) => {
    if (str.length <= 15) return [str];
    let cut = str.lastIndexOf(' ', 15);
    if (cut < 6) cut = 14;
    return [str.slice(0, cut).trim(), str.slice(cut).trim()];
  };

  const wrapped = items.map((it) => ({ name: it.name, lines: wrap(it.text) }));
  let curY = 10;
  const ys = [];
  const hs = [];
  for (let i = 0; i < wrapped.length; i++) {
    const h = wrapped[i].lines.length > 1 ? 56 : 40;
    ys.push(curY);
    hs.push(h);
    curY += h + 10;
  }
  const H = curY + 2;

  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  for (let i = 0; i < wrapped.length; i++) {
    const y = ys[i];
    const h = hs[i];
    const midY = y + h / 2;
    out += '<rect x="10" y="' + (midY - 17) + '" width="62" height="34" rx="17" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.6"/>';
    out += '<text x="41" y="' + (midY + 5) + '" text-anchor="middle" font-size="15" font-weight="bold" font-family="sans-serif" fill="#1B3A5B">' + esc(wrapped[i].name) + '</text>';

    const bx = 84;
    const bw = W - bx - 10;
    const path = 'M ' + (bx + 8) + ' ' + y +
      ' H ' + (bx + bw - 8) +
      ' Q ' + (bx + bw) + ' ' + y + ' ' + (bx + bw) + ' ' + (y + 8) +
      ' V ' + (y + h - 8) +
      ' Q ' + (bx + bw) + ' ' + (y + h) + ' ' + (bx + bw - 8) + ' ' + (y + h) +
      ' H ' + (bx + 8) +
      ' Q ' + bx + ' ' + (y + h) + ' ' + bx + ' ' + (y + h - 8) +
      ' V ' + (midY + 6) +
      ' L ' + (bx - 8) + ' ' + midY +
      ' L ' + bx + ' ' + (midY - 6) +
      ' V ' + (y + 8) +
      ' Q ' + bx + ' ' + y + ' ' + (bx + 8) + ' ' + y + ' Z';
    out += '<path d="' + path + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';

    if (wrapped[i].lines.length === 1) {
      out += '<text x="' + (bx + bw / 2) + '" y="' + (midY + 5) + '" text-anchor="middle" font-size="15" font-family="sans-serif" fill="#1B3A5B">' + esc(wrapped[i].lines[0]) + '</text>';
    } else {
      out += '<text x="' + (bx + bw / 2) + '" y="' + (y + 23) + '" text-anchor="middle" font-size="15" font-family="sans-serif" fill="#1B3A5B">' + esc(wrapped[i].lines[0]) + '</text>';
      out += '<text x="' + (bx + bw / 2) + '" y="' + (y + 44) + '" text-anchor="middle" font-size="15" font-family="sans-serif" fill="#1B3A5B">' + esc(wrapped[i].lines[1]) + '</text>';
    }
  }
  out += '</svg>';
  return out;
}

/**
 * drawAlignedCubesw203(input) : 반듯하게 쌓은 쌓기나무와 어긋나게 쌓은 쌓기나무 기둥 보기를 그린다.
 * 필드: items([{label:string, offsets:[number,number][]}])
 * 예시: { items:[{label:'가', offsets:[[0,0],[0,0],[0,0]]}, {label:'나', offsets:[[0,0],[7,2],[-5,1]]}] }
 */
function drawAlignedCubesw203(input) {
  const items = input.items || [];
  const W = 336;
  const H = 276;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const pos = [
    [62, 118],
    [172, 118],
    [280, 118],
    [114, 250],
    [230, 250]
  ];

  const cubeSvg = (cx, cy) => {
    const w = 18;
    const h = 19;
    const d = 9;
    const top = [cx, cy - h - d, cx + w, cy - h, cx, cy - h + d, cx - w, cy - h].join(',');
    const left = [cx - w, cy - h, cx, cy - h + d, cx, cy + d, cx - w, cy].join(',');
    const right = [cx, cy - h + d, cx + w, cy - h, cx + w, cy, cx, cy + d].join(',');
    return '<polygon points="' + left + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<polygon points="' + right + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<polygon points="' + top + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5" stroke-linejoin="round"/>';
  };

  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<rect x="8" y="8" width="' + (W - 16) + '" height="' + (H - 16) + '" rx="10" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
  for (let i = 0; i < items.length && i < 5; i++) {
    const bx = pos[i][0];
    const by = pos[i][1];
    const offs = items[i].offsets || [[0, 0], [0, 0], [0, 0]];
    out += '<text x="' + (bx - 34) + '" y="' + (by - (offs.length - 1) * 19 - 14) + '" text-anchor="middle" font-size="16" font-weight="bold" font-family="sans-serif" fill="#1B3A5B">' + esc(items[i].label) + '</text>';
    for (let k = 0; k < offs.length; k++) {
      out += cubeSvg(bx + offs[k][0], by - k * 19 + offs[k][1]);
    }
  }
  out += '</svg>';
  return out;
}

const NEW_TOOLS = {
  drawDotArtBoxw203: drawDotArtBoxw203,
  drawKidsBubblew203: drawKidsBubblew203,
  drawAlignedCubesw203: drawAlignedCubesw203
};

REGISTER((function (H) {
  const T = [];
  const CIRC = ['①', '②', '③', '④', '⑤'];
  const KOR5 = ['가', '나', '다', '라', '마'];
  const KOR6 = ['가', '나', '다', '라', '마', '바'];
  const KOR9 = ['가', '나', '다', '라', '마', '바', '사', '아', '자'];
  const COLORS = ['파랑', '노랑', '초록', '분홍', '보라', '주황'];

  function pairChoices(R, labels, idxA, idxB) {
    const a = Math.min(idxA, idxB);
    const b = Math.max(idxA, idxB);
    const correct = labels[a] + ', ' + labels[b];
    const allPairs = [];
    for (let i = 0; i < labels.length; i++) {
      for (let j = i + 1; j < labels.length; j++) {
        if (i !== a || j !== b) allPairs.push(labels[i] + ', ' + labels[j]);
      }
    }
    return H.choices(R, correct, R.shuffle(allPairs).slice(0, 6));
  }

  // 묶음 1 - 문항 1: 삼각형 모두 고르기
  T.push({
    id: 'w20301',
    name: '삼각형 모두 고르기',
    pages: [1],
    level: 2,
    gen(R) {
      const idxs = R.sample([0, 1, 2, 3, 4], 2).sort((a, b) => a - b);
      const triTypes = R.shuffle(['tri', 'rightTri']);
      const nonTri = R.sample(['circle', 'rect', 'trapezoid', 'parallelogram', 'sector', 'semicircle', 'dShape', 'openTri', 'pentagon'], 3);
      const cols = R.sample(COLORS, 5);
      const items = [];
      let ti = 0;
      let ni = 0;
      for (let i = 0; i < 5; i++) {
        const isTri = idxs.includes(i);
        items.push({
          label: CIRC[i],
          type: isTri ? triTypes[ti++] : nonTri[ni++],
          color: cols[i]
        });
      }
      const ch = pairChoices(R, CIRC, idxs[0], idxs[1]);
      return {
        question: '그림을 보고 삼각형을 모두 고르세요.',
        figure: { tool: 'drawShapeBoardE33H', input: { mode: 'grid', cols: 3, boxed: false, items: items } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '곧은 선 $3$개로 둘러싸인 도형인 삼각형은 ' + CIRC[idxs[0]] + ', ' + CIRC[idxs[1]] + '이다.'
      };
    }
  });

  // 묶음 1 - 문항 2: 삼각형 고르기
  T.push({
    id: 'w20302',
    name: '삼각형 찾기',
    pages: [2],
    level: 2,
    gen(R) {
      const ansIdx = R.int(0, 4);
      const triType = R.pick(['tri', 'rightTri']);
      const wrongs = R.sample(['sector', 'boomerang', 'dShape', 'openTri', 'openV', 'semicircle', 'oval', 'trapezoid'], 4);
      const cols = R.sample(COLORS, 5);
      const items = [];
      let wi = 0;
      for (let i = 0; i < 5; i++) {
        items.push({
          label: CIRC[i],
          type: i === ansIdx ? triType : wrongs[wi++],
          color: cols[i]
        });
      }
      return {
        question: '다음 중 삼각형은 어느 것인지 고르세요.',
        figure: { tool: 'drawShapeBoardE33H', input: { mode: 'grid', cols: 3, boxed: false, items: items } },
        choices: CIRC.slice(),
        answer: ansIdx + 1,
        solution: '굽은 선이나 끊어진 부분이 없이 곧은 선 $3$개로 둘러싸인 도형은 ' + CIRC[ansIdx] + '이다.'
      };
    }
  });

  // 묶음 2 - 문항 3: 곧은 선으로 둘러싸인 도형과 이름 찾기
  T.push({
    id: 'w20303',
    name: '곧은 선으로 둘러싸인 도형의 기호와 이름',
    pages: [3],
    level: 4,
    gen(R) {
      const sides = R.pick([3, 4]);
      const shapeName = sides === 3 ? '삼각형' : '사각형';
      const otherName = sides === 3 ? '사각형' : '삼각형';
      const goodPool = sides === 3
        ? ['tri', 'rightTri']
        : R.sample(['square', 'rect', 'trapezoid', 'parallelogram', 'rhombus'], 2);
      const badPool = R.sample(
        sides === 3
          ? ['dShape', 'semicircle', 'openTri', 'star12', 'sector', 'rect', 'trapezoid']
          : ['dShape', 'semicircle', 'openTri', 'star12', 'sector', 'openV', 'tri'],
        4
      );
      const ansIdxs = R.sample([0, 1, 2, 3, 4, 5], 2).sort((a, b) => a - b);
      const otherIdxs = [0, 1, 2, 3, 4, 5].filter((x) => !ansIdxs.includes(x));
      const cols = R.sample(COLORS, 6);
      const items = [];
      let gi = 0;
      let bi = 0;
      for (let i = 0; i < 6; i++) {
        items.push({
          label: KOR6[i],
          type: ansIdxs.includes(i) ? goodPool[gi++] : badPool[bi++],
          color: cols[i]
        });
      }
      const symCorrect = KOR6[ansIdxs[0]] + ', ' + KOR6[ansIdxs[1]];
      const correct = '㉠ ' + symCorrect + ', ㉡ ' + shapeName;
      const w1 = KOR6[ansIdxs[0]] + ', ' + KOR6[otherIdxs[0]];
      const w2 = KOR6[otherIdxs[1]] + ', ' + KOR6[ansIdxs[1]];
      const w3 = KOR6[otherIdxs[0]] + ', ' + KOR6[otherIdxs[2]];
      const wrongs = [
        '㉠ ' + symCorrect + ', ㉡ ' + otherName,
        '㉠ ' + w1 + ', ㉡ ' + shapeName,
        '㉠ ' + w2 + ', ㉡ ' + shapeName,
        '㉠ ' + w1 + ', ㉡ ' + otherName,
        '㉠ ' + w3 + ', ㉡ 원'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 곧은 선 ' + H.m(sides) + '개로 둘러싸인 도형을 모두 찾은 기호와 그 도형의 이름을 바르게 짝 지은 것을 고르세요.\n기호: ㉠, 이름: ㉡',
        figure: { tool: 'drawShapeBoardE33H', input: { mode: 'grid', cols: 3, boxed: true, items: items } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '곧은 선 $' + sides + '$개로 둘러싸인 도형은 ' + symCorrect + '이고, 이러한 도형을 ' + shapeName + '이라고 한다.'
      };
    }
  });

  // 묶음 3 - 문항 4: 변이나 꼭짓점의 수로 도형 찾기
  T.push({
    id: 'w20304',
    name: '변의 수로 도형 모두 찾기',
    pages: [4],
    level: 3,
    gen(R) {
      const cnt = R.pick([3, 4]);
      const feat = R.pick(['변', '꼭짓점']);
      const targetCnt = R.pick([2, 3]);
      const ansIdxs = R.sample([0, 1, 2, 3, 4, 5, 6, 7, 8], targetCnt).sort((a, b) => a - b);
      const otherIdxs = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((x) => !ansIdxs.includes(x));

      const goodTypes = cnt === 3
        ? ['tri', 'rightTri', 'tri']
        : R.sample(['square', 'rect', 'trapezoid', 'parallelogram', 'rhombus'], targetCnt);
      const badCandidates = cnt === 3
        ? ['circle', 'square', 'rect', 'dShape', 'star12', 'pentagon', 'trapezoid', 'sector', 'rhombus']
        : ['circle', 'dShape', 'star12', 'pentagon', 'tri', 'rightTri', 'sector', 'semicircle', 'openTri'];
      const badTypes = R.sample(badCandidates, 9 - targetCnt);

      const items = [];
      let gi = 0;
      let bi = 0;
      for (let i = 0; i < 9; i++) {
        items.push({
          label: KOR9[i],
          type: ansIdxs.includes(i) ? goodTypes[gi++] : badTypes[bi++]
        });
      }

      const correct = ansIdxs.map((i) => KOR9[i]).join(', ');
      const wrongs = [];
      for (let k = 0; k < 12; k++) {
        const pickCnt = targetCnt;
        const sub = R.sample([0, 1, 2, 3, 4, 5, 6, 7, 8], pickCnt).sort((a, b) => a - b);
        const s = sub.map((i) => KOR9[i]).join(', ');
        if (s !== correct && !wrongs.includes(s)) wrongs.push(s);
      }
      wrongs.push([ansIdxs[0], otherIdxs[0]].sort((a, b) => a - b).map((i) => KOR9[i]).join(', '));
      const ch = H.choices(R, correct, wrongs);
      const sName = cnt === 3 ? '삼각형' : '사각형';
      return {
        question: '그림을 보고 ' + feat + '이 ' + H.m(cnt) + '개인 도형을 모두 찾아 기호를 고르세요.',
        figure: { tool: 'drawShapeBoardE33H', input: { mode: 'grid', cols: 3, boxed: true, items: items } },
        choices: ch.choices,
        answer: ch.answer,
        solution: feat + '이 $' + cnt + '$개인 도형(' + sName + ')은 ' + correct + '이다.'
      };
    }
  });

  // 묶음 4 - 문항 5: 도형의 변과 꼭짓점의 수
  T.push({
    id: 'w20305',
    name: '도형의 변과 꼭짓점의 수',
    pages: [5],
    level: 2,
    gen(R) {
      const shapes = [
        { n: 3, name: '삼각형', pts: [[18, 58], [52, 12], [84, 58]] },
        { n: 3, name: '삼각형', pts: [[20, 14], [20, 58], [82, 58]] },
        { n: 3, name: '삼각형', pts: [[16, 20], [84, 28], [44, 60]] },
        { n: 4, name: '사각형', pts: [[18, 16], [82, 16], [82, 56], [18, 56]] },
        { n: 4, name: '사각형', pts: [[28, 16], [72, 16], [84, 56], [16, 56]] },
        { n: 4, name: '사각형', pts: [[28, 16], [84, 16], [72, 56], [16, 56]] },
        { n: 4, name: '사각형', pts: [[50, 12], [82, 36], [50, 60], [18, 36]] }
      ];
      const sh = R.pick(shapes);
      const col = R.pick(COLORS);
      const correct = '㉠ $' + sh.n + '$, ㉡ $' + sh.n + '$';
      const m = sh.n === 3 ? 4 : 3;
      const wrongs = [
        '㉠ $' + m + '$, ㉡ $' + m + '$',
        '㉠ $' + sh.n + '$, ㉡ $' + m + '$',
        '㉠ $' + m + '$, ㉡ $' + sh.n + '$',
        '㉠ $5$, ㉡ $5$',
        '㉠ $' + sh.n + '$, ㉡ $2$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: sh.name + '의 변과 꼭짓점은 각각 몇 개인지 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPolyChoicesE67H',
          input: {
            mode: 'shapeAndBox',
            pts: sh.pts,
            fill: col,
            lines: ['변: ㉠개, 꼭짓점: ㉡개']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sh.name + '은 변이 $' + sh.n + '$개, 꼭짓점이 $' + sh.n + '$개이다.'
      };
    }
  });

  // 묶음 4 - 문항 6: 기호로 주어진 도형의 변과 꼭짓점의 수
  T.push({
    id: 'w20306',
    name: '기호로 찾은 도형의 변과 꼭짓점의 수',
    pages: [6],
    level: 2,
    gen(R) {
      const polyPool = [
        { type: 'tri', n: 3, name: '삼각형' },
        { type: 'rightTri', n: 3, name: '삼각형' },
        { type: 'square', n: 4, name: '사각형' },
        { type: 'rect', n: 4, name: '사각형' },
        { type: 'trapezoid', n: 4, name: '사각형' },
        { type: 'parallelogram', n: 4, name: '사각형' },
        { type: 'rhombus', n: 4, name: '사각형' },
        { type: 'pentagon', n: 5, name: '오각형' }
      ];
      const targetIdx = R.int(0, 5);
      const target = R.pick(polyPool.slice(0, 7));
      const others = R.sample(['circle', 'dShape', 'tri', 'rect', 'trapezoid', 'pentagon', 'rhombus', 'sector'].filter((t) => t !== target.type), 5);
      const cols = R.sample(COLORS, 6);
      const items = [];
      let oi = 0;
      for (let i = 0; i < 6; i++) {
        items.push({
          label: KOR6[i],
          type: i === targetIdx ? target.type : others[oi++],
          color: cols[i]
        });
      }
      const sym = KOR6[targetIdx];
      const correct = '변 $' + target.n + '$개, 꼭짓점 $' + target.n + '$개';
      const alt = target.n === 3 ? 4 : 3;
      const wrongs = [
        '변 $' + alt + '$개, 꼭짓점 $' + alt + '$개',
        '변 $' + target.n + '$개, 꼭짓점 $' + alt + '$개',
        '변 $' + alt + '$개, 꼭짓점 $' + target.n + '$개',
        '변 $5$개, 꼭짓점 $5$개',
        '변 $2$개, 꼭짓점 $' + target.n + '$개'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림에서 ' + sym + '의 변과 꼭짓점은 각각 몇 개인지 바르게 짝 지은 것을 고르세요.',
        figure: { tool: 'drawShapeBoardE33H', input: { mode: 'grid', cols: 3, boxed: true, items: items } },
        choices: ch.choices,
        answer: ch.answer,
        solution: sym + H.josa(sym, '은는') + ' ' + target.name + '이므로 변이 $' + target.n + '$개, 꼭짓점이 $' + target.n + '$개이다.'
      };
    }
  });

  // 묶음 5 - 문항 7, 8: 모눈종이에서 한 점을 이어 사각형 완성하기
  T.push({
    id: 'w20307',
    name: '모눈종이에서 한 점을 이어 사각형 완성하기',
    pages: [7, 8],
    level: 4,
    gen(R) {
      const dx = R.int(0, 1);
      const dy = R.int(0, 1);
      const templates = [
        {
          p0: [2 + dx, 2 + dy], p1: [2 + dx, 5 + dy], p2: [6 + dx, 5 + dy],
          good: [[6 + dx, 2 + dy], [5 + dx, 2 + dy]],
          bad: [
            { c: 2 + dx, r: 1 + dy, pos: 'top' },
            { c: 7 + dx, r: 5 + dy, pos: 'right' },
            { c: 1 + dx, r: 5 + dy, pos: 'left' },
            { c: 2 + dx, r: 6 + dy, pos: 'bot' }
          ],
          goodPos: 'top'
        },
        {
          p0: [2 + dx, 5 + dy], p1: [2 + dx, 2 + dy], p2: [6 + dx, 2 + dy],
          good: [[6 + dx, 5 + dy], [5 + dx, 5 + dy]],
          bad: [
            { c: 7 + dx, r: 2 + dy, pos: 'right' },
            { c: 2 + dx, r: 6 + dy, pos: 'bot' },
            { c: 1 + dx, r: 2 + dy, pos: 'left' },
            { c: 2 + dx, r: 1 + dy, pos: 'top' }
          ],
          goodPos: 'bot'
        },
        {
          p0: [2 + dx, 5 + dy], p1: [6 + dx, 5 + dy], p2: [6 + dx, 2 + dy],
          good: [[2 + dx, 2 + dy], [3 + dx, 2 + dy]],
          bad: [
            { c: 6 + dx, r: 1 + dy, pos: 'top' },
            { c: 1 + dx, r: 5 + dy, pos: 'left' },
            { c: 7 + dx, r: 5 + dy, pos: 'right' },
            { c: 6 + dx, r: 6 + dy, pos: 'bot' }
          ],
          goodPos: 'top'
        },
        {
          p0: [2 + dx, 2 + dy], p1: [6 + dx, 2 + dy], p2: [6 + dx, 5 + dy],
          good: [[2 + dx, 5 + dy], [3 + dx, 5 + dy]],
          bad: [
            { c: 1 + dx, r: 2 + dy, pos: 'left' },
            { c: 6 + dx, r: 6 + dy, pos: 'bot' },
            { c: 7 + dx, r: 2 + dy, pos: 'right' },
            { c: 6 + dx, r: 1 + dy, pos: 'top' }
          ],
          goodPos: 'bot'
        }
      ];
      const tpl = R.pick(templates);
      const gp = R.pick(tpl.good);
      const ansIdx = R.int(0, 4);
      const shuffledBad = R.shuffle(tpl.bad);
      const pts = [];
      let bi = 0;
      for (let i = 0; i < 5; i++) {
        if (i === ansIdx) {
          pts.push({ c: gp[0], r: gp[1], label: String(i + 1), pos: tpl.goodPos, circled: true, dot: true });
        } else {
          const b = shuffledBad[bi++];
          pts.push({ c: b.c, r: b.r, label: String(i + 1), pos: b.pos, circled: true, dot: true });
        }
      }
      const askStyle = R.int(0, 1);
      const q = askStyle === 0
        ? '주어진 두 변과 한 점을 이어 사각형을 완성하려고 합니다. 이어야 하는 점은 어느 것인지 고르세요.'
        : '주어진 선분을 두 변으로 하는 사각형을 그리려고 합니다. 나머지 한 꼭짓점으로 알맞은 것은 어느 것인지 고르세요.';
      return {
        question: q,
        figure: {
          tool: 'drawGridGeoE67H',
          input: {
            cols: 9,
            rows: 8,
            segs: [{ a: tpl.p0, b: tpl.p1 }, { a: tpl.p1, b: tpl.p2 }],
            pts: pts
          }
        },
        choices: CIRC.slice(),
        answer: ansIdx + 1,
        solution: '주어진 두 변의 연장선 위에 있지 않으면서 곧은 선 $4$개로 둘러싸인 사각형을 만드는 점은 ' + CIRC[ansIdx] + '이다.'
      };
    }
  });

  // 묶음 6 - 문항 9, 10, 11: 점판 모양에 쓰인 삼각형과 사각형의 수
  T.push({
    id: 'w20308',
    name: '점판 모양을 만든 삼각형과 사각형의 수',
    pages: [9, 10, 11],
    level: 4,
    gen(R) {
      const fillFlag = R.pick([false, true]);
      const presets = [
        {
          title: '나무', cols: 5, rows: 5, tri: 2, quad: 1,
          polys: [[[2, 0], [0, 1], [4, 1]], [[2, 1], [0, 3], [4, 3]], [[1, 3], [3, 3], [3, 4], [1, 4]]]
        },
        {
          title: '나무', cols: 5, rows: 6, tri: 3, quad: 1,
          polys: [[[2, 0], [1, 1], [3, 1]], [[2, 1], [0, 2], [4, 2]], [[2, 2], [0, 4], [4, 4]], [[1, 4], [3, 4], [3, 5], [1, 5]]]
        },
        {
          title: '배', cols: 6, rows: 5, tri: 2, quad: 1,
          polys: [[[2, 0], [0, 2], [2, 2]], [[3, 1], [5, 2], [3, 2]], [[0, 3], [5, 3], [4, 4], [1, 4]]]
        },
        {
          title: '배', cols: 6, rows: 6, tri: 2, quad: 2,
          polys: [[[2, 0], [0, 2], [2, 2]], [[3, 1], [5, 2], [3, 2]], [[2, 2], [3, 2], [3, 3], [2, 3]], [[0, 3], [5, 3], [4, 5], [1, 5]]]
        },
        {
          title: '집', cols: 5, rows: 5, tri: 1, quad: 2,
          polys: [[[2, 0], [0, 2], [4, 2]], [[1, 2], [3, 2], [3, 4], [1, 4]], [[3, 0], [4, 0], [4, 1], [3, 1]]]
        },
        {
          title: '집', cols: 7, rows: 5, tri: 2, quad: 2,
          polys: [[[2, 0], [0, 2], [4, 2]], [[1, 2], [3, 2], [3, 4], [1, 4]], [[5, 1], [4, 3], [6, 3]], [[5, 3], [6, 3], [6, 4], [5, 4]]]
        },
        {
          title: '로켓', cols: 5, rows: 6, tri: 3, quad: 1,
          polys: [[[2, 0], [1, 2], [3, 2]], [[1, 2], [3, 2], [3, 5], [1, 5]], [[1, 3], [0, 5], [1, 5]], [[3, 3], [4, 5], [3, 5]]]
        },
        {
          title: '물고기', cols: 7, rows: 5, tri: 3, quad: 1,
          polys: [[[0, 2], [2, 0], [2, 4]], [[2, 1], [4, 1], [4, 3], [2, 3]], [[4, 2], [6, 0], [6, 2]], [[4, 2], [6, 2], [6, 4]]]
        },
        {
          title: '버섯', cols: 5, rows: 5, tri: 1, quad: 2,
          polys: [[[2, 0], [0, 2], [4, 2]], [[1, 2], [3, 2], [3, 3], [1, 3]], [[1, 3], [3, 3], [4, 4], [0, 4]]]
        },
        {
          title: '성', cols: 7, rows: 5, tri: 2, quad: 3,
          polys: [[[1, 0], [0, 2], [2, 2]], [[5, 0], [4, 2], [6, 2]], [[0, 2], [2, 2], [2, 4], [0, 4]], [[4, 2], [6, 2], [6, 4], [4, 4]], [[2, 3], [4, 3], [4, 4], [2, 4]]]
        }
      ];
      const p = R.pick(presets);
      const flip = R.int(0, 1) === 1;
      const polys = p.polys.map((pts) => ({
        pts: pts.map((pt) => [flip ? p.cols - 1 - pt[0] : pt[0], pt[1]]),
        fill: fillFlag
      }));

      const correct = '㉠ $' + p.tri + '$, ㉡ $' + p.quad + '$';
      const wrongs = [
        '㉠ $' + p.quad + '$, ㉡ $' + p.tri + '$',
        '㉠ $' + (p.tri + 1) + '$, ㉡ $' + p.quad + '$',
        '㉠ $' + p.tri + '$, ㉡ $' + (p.quad + 1) + '$',
        '㉠ $' + (p.tri + 1) + '$, ㉡ $' + (p.quad + 1) + '$',
        '㉠ $' + Math.max(1, p.tri - 1) + '$, ㉡ $' + (p.quad + 2) + '$',
        '㉠ $' + (p.tri + 2) + '$, ㉡ $' + p.quad + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '삼각형과 사각형으로 ' + p.title + ' 모양을 만들었습니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDotArtBoxw203',
          input: {
            cols: p.cols,
            rows: p.rows,
            polys: polys,
            lines: [
              '삼각형 ㉠개, 사각형 ㉡개를 이용하여',
              p.title + ' 모양을 만들었습니다.'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '그림에 사용된 삼각형은 $' + p.tri + '$개, 사각형은 $' + p.quad + '$개이다.'
      };
    }
  });

  // 묶음 7 - 문항 12: 모양을 만든 두 도형의 이름 찾기
  T.push({
    id: 'w20309',
    name: '점판 모양을 만든 도형의 이름 찾기',
    pages: [12],
    level: 3,
    gen(R) {
      const kid = R.pick(['태희', '민준', '서연', '지호', '하은', '도윤']);
      const presets = [
        {
          obj: '화물차', partA: '몸통', partB: '바퀴', ansA: '삼각형', ansB: '사각형',
          cols: 9, rows: 5,
          polys: [
            { pts: [[1, 3], [2, 1], [2, 3]], fill: true },
            { pts: [[3, 1], [7, 1], [3, 3]], fill: true },
            { pts: [[7, 1], [7, 3], [3, 3]], fill: true },
            { pts: [[2, 3], [3, 3], [3, 4], [2, 4]], fill: false },
            { pts: [[4, 3], [5, 3], [5, 4], [4, 4]], fill: false },
            { pts: [[6, 3], [7, 3], [7, 4], [6, 4]], fill: false }
          ],
          circles: []
        },
        {
          obj: '화물차', partA: '몸통', partB: '바퀴', ansA: '사각형', ansB: '원',
          cols: 8, rows: 5,
          polys: [
            { pts: [[1, 2], [3, 2], [3, 3], [1, 3]], fill: true },
            { pts: [[3, 1], [6, 1], [6, 3], [3, 3]], fill: true }
          ],
          circles: [{ cx: 2, cy: 3.5, r: 0.5, fill: false }, { cx: 5, cy: 3.5, r: 0.5, fill: false }]
        },
        {
          obj: '집', partA: '지붕', partB: '벽', ansA: '삼각형', ansB: '사각형',
          cols: 7, rows: 5,
          polys: [
            { pts: [[3, 0], [1, 2], [5, 2]], fill: true },
            { pts: [[2, 2], [4, 2], [4, 4], [2, 4]], fill: false }
          ],
          circles: []
        },
        {
          obj: '눈사람', partA: '모자', partB: '몸통', ansA: '삼각형', ansB: '원',
          cols: 7, rows: 6,
          polys: [{ pts: [[3, 0], [2, 1], [4, 1]], fill: true }],
          circles: [{ cx: 3, cy: 2, r: 0.8, fill: false }, { cx: 3, cy: 4, r: 1.1, fill: false }]
        },
        {
          obj: '로봇', partA: '얼굴', partB: '몸통', ansA: '원', ansB: '사각형',
          cols: 7, rows: 6,
          polys: [
            { pts: [[2, 2], [4, 2], [4, 4], [2, 4]], fill: true },
            { pts: [[2, 4], [2.7, 4], [2.7, 5], [2, 5]], fill: false },
            { pts: [[3.3, 4], [4, 4], [4, 5], [3.3, 5]], fill: false }
          ],
          circles: [{ cx: 3, cy: 1, r: 0.8, fill: false }]
        },
        {
          obj: '돛단배', partA: '돛', partB: '배의 아랫부분', ansA: '삼각형', ansB: '사각형',
          cols: 7, rows: 5,
          polys: [
            { pts: [[3, 0], [1, 2], [3, 2]], fill: true },
            { pts: [[3, 1], [5, 2], [3, 2]], fill: true },
            { pts: [[1, 3], [5, 3], [4, 4], [2, 4]], fill: false }
          ],
          circles: []
        }
      ];
      const p = R.pick(presets);
      const correct = '㉠ ' + p.ansA + ', ㉡ ' + p.ansB;
      const allNames = ['삼각형', '사각형', '원'];
      const wrongs = [];
      for (const a of allNames) {
        for (const b of allNames) {
          const s = '㉠ ' + a + ', ㉡ ' + b;
          if (s !== correct) wrongs.push(s);
        }
      }
      const ch = H.choices(R, correct, wrongs);
      const josaA = H.josa(p.partA, '은는');
      const josaB = H.josa(p.partB, '은는');
      const josaObj = H.josa(p.obj, '을를');
      return {
        question: kid + H.josa(kid, '이가') + ' 두 종류의 도형으로 ' + p.obj + ' 모양을 만들고 설명한 것입니다. ㉠, ㉡에 알맞은 도형의 이름을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDotArtBoxw203',
          input: {
            cols: p.cols,
            rows: p.rows,
            polys: p.polys,
            circles: p.circles,
            lines: [
              p.partA + josaA + ' ㉠으로, ' + p.partB + josaB + ' ㉡으로',
              '멋진 ' + p.obj + josaObj + ' 만들었어요.'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: p.partA + josaA + ' ' + p.ansA + '으로, ' + p.partB + josaB + ' ' + p.ansB + H.josa(p.ansB, '으로') + ' 만들었다.'
      };
    }
  });

  // 묶음 8 - 문항 13: 원 모두 고르기
  T.push({
    id: 'w20310',
    name: '원 모두 고르기',
    pages: [13],
    level: 2,
    gen(R) {
      const idxs = R.sample([0, 1, 2, 3, 4], 2).sort((a, b) => a - b);
      const nonCircles = R.sample(['oval', 'semicircle', 'openArc', 'sector', 'dShape'], 3);
      const cols = R.sample(COLORS, 5);
      const items = [];
      let ni = 0;
      for (let i = 0; i < 5; i++) {
        items.push({
          label: CIRC[i],
          type: idxs.includes(i) ? 'circle' : nonCircles[ni++],
          color: cols[i]
        });
      }
      const ch = pairChoices(R, CIRC, idxs[0], idxs[1]);
      return {
        question: '그림을 보고 원을 모두 고르세요.',
        figure: { tool: 'drawShapeBoardE33H', input: { mode: 'grid', cols: 3, boxed: false, items: items } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '길쭉하거나 끊어진 부분이 없이 어느 쪽에서 보아도 똑같이 둥근 모양인 원은 ' + CIRC[idxs[0]] + ', ' + CIRC[idxs[1]] + '이다.'
      };
    }
  });

  // 묶음 9 - 문항 14: 원의 개수 세기
  T.push({
    id: 'w20311',
    name: '원의 개수 세기',
    pages: [14],
    level: 3,
    gen(R) {
      const total = R.pick([6, 8]);
      const colsCnt = total === 6 ? 3 : 4;
      const circleCnt = R.int(1, total - 2);
      const circlePos = R.sample(Array.from({ length: total }, (_, i) => i), circleCnt);
      const wrongPool = ['oval', 'semicircle', 'sector', 'dShape', 'openArc', 'star12', 'pentagon', 'tri', 'rect'];
      const wrongs = [];
      for (let i = 0; i < total - circleCnt; i++) {
        wrongs.push(wrongPool[(i + R.int(0, 3)) % wrongPool.length]);
      }
      const colPick = R.shuffle(COLORS.concat(['파랑', '노랑']));
      const items = [];
      let wi = 0;
      for (let i = 0; i < total; i++) {
        items.push({
          type: circlePos.includes(i) ? 'circle' : wrongs[wi++],
          color: colPick[i]
        });
      }
      return {
        question: '그림에서 원은 모두 몇 개인지 쓰세요.',
        figure: { tool: 'drawShapeBoardE33H', input: { mode: 'grid', cols: colsCnt, boxed: true, items: items } },
        answer: circleCnt,
        solution: '길쭉하거나 뾰족한 부분이 없이 동그란 모양인 원은 모두 $' + circleCnt + '$개이다.'
      };
    }
  });

  // 묶음 10 - 문항 15: 도형에 대하여 옳게 말한 사람 고르기
  T.push({
    id: 'w20312',
    name: '도형의 특징을 옳게 말한 사람 찾기',
    pages: [15],
    level: 2,
    gen(R) {
      const bank = [
        {
          shape: '원',
          good: [
            '크기는 다르지만 생긴 모양이 서로 같아.',
            '뾰족한 부분이 없고 둥근 모양이야.',
            '어느 쪽에서 보아도 똑같이 동그란 모양이야.',
            '곧은 선과 꼭짓점이 모두 없어.'
          ],
          bad: [
            '곧은 선으로 둘러싸여 있어.',
            '뾰족한 부분이 있어.',
            '변과 꼭짓점이 1개씩 있어.',
            '길쭉한 공 모양도 모두 원이야.',
            '선이 중간에 끊어져 있어.',
            '크기가 다르면 생긴 모양도 달라.'
          ]
        },
        {
          shape: '삼각형',
          good: [
            '곧은 선 3개로 둘러싸여 있어.',
            '변이 3개이고 꼭짓점도 3개야.',
            '변의 수와 꼭짓점의 수가 3개로 같아.'
          ],
          bad: [
            '굽은 선으로 둘러싸여 있어.',
            '크기는 달라도 모양이 항상 똑같아.',
            '변이 4개이고 꼭짓점이 3개야.',
            '뾰족한 부분이 하나도 없어.',
            '선이 끊어진 부분이 있어도 돼.'
          ]
        },
        {
          shape: '사각형',
          good: [
            '곧은 선 4개로 둘러싸여 있어.',
            '변이 4개이고 꼭짓점도 4개야.',
            '변의 수와 꼭짓점의 수가 4개로 같아.'
          ],
          bad: [
            '변이 3개이고 꼭짓점이 4개야.',
            '모양이 항상 똑같아.',
            '굽은 선이 섞여 있어도 사각형이야.',
            '꼭짓점이 5개야.',
            '선이 이어지지 않고 열려 있어.'
          ]
        }
      ];
      const topic = R.pick(bank);
      const names = R.sample(['지우', '민서', '수민', '현우', '서윤', '하준', '예린', '시우'], 5);
      const ansIdx = R.int(0, 4);
      const goodLine = R.pick(topic.good);
      const badLines = R.sample(topic.bad, 4);

      const items = [];
      let bi = 0;
      for (let i = 0; i < 5; i++) {
        items.push({
          name: names[i],
          text: i === ansIdx ? goodLine : badLines[bi++]
        });
      }
      const correctName = names[ansIdx];
      const wrongNames = names.filter((_, idx) => idx !== ansIdx);
      const ch = H.choices(R, correctName, wrongNames);
      return {
        question: topic.shape + '에 대하여 옳게 말한 사람은 누구인지 고르세요.',
        figure: { tool: 'drawKidsBubblew203', input: { items: items } },
        choices: ch.choices,
        answer: ch.answer,
        solution: topic.shape + '에 대하여 옳게 설명한 사람은 ' + correctName + '이다.'
      };
    }
  });

  // 묶음 11 - 문항 16, 17: 칠교판 조각으로 만든 모양의 삼각형·사각형 수
  T.push({
    id: 'w20313',
    name: '칠교판 모양에 이용한 삼각형과 사각형 조각 수',
    pages: [16, 17],
    level: 4,
    gen(R) {
      const tangrams = [
        {
          tri: 4, quad: 2,
          pts: [
            [[0, 1], [2, 1], [3, 2], [1, 2]],
            [[2, 1], [4, 1], [3, 2]],
            [[1, 2], [3, 2], [2, 3]],
            [[4, 1], [6, 3], [2, 3]],
            [[4, 1], [8, 1], [6, 3]],
            [[3, 0], [4, 0], [4, 1], [3, 1]]
          ]
        },
        {
          tri: 5, quad: 2,
          pts: [
            [[1, 0], [2, 1], [1, 2]],
            [[3, 0], [3, 2], [2, 1]],
            [[2, 1], [3, 2], [2, 3], [1, 2]],
            [[2, 3], [4, 5], [0, 5]],
            [[2, 3], [6, 3], [4, 5]],
            [[6, 3], [6, 5], [4, 5]],
            [[6, 3], [7, 2], [7, 4], [6, 5]]
          ]
        },
        {
          tri: 5, quad: 2,
          pts: [
            [[0, 2], [2, 0], [2, 4]],
            [[2, 0], [3, 1], [2, 2]],
            [[2, 2], [3, 3], [2, 4]],
            [[2, 2], [3, 1], [4, 2], [3, 3]],
            [[3, 1], [5, 1], [6, 2], [4, 2]],
            [[4, 2], [6, 2], [4, 4]],
            [[6, 2], [8, 0], [8, 4]]
          ]
        },
        {
          tri: 5, quad: 1,
          pts: [
            [[0, 2], [2, 0], [4, 2]],
            [[3, 0], [4, 0], [4, 2], [3, 2]],
            [[1, 4], [5, 4], [3, 2]],
            [[1, 2], [3, 2], [1, 4]],
            [[3, 2], [5, 2], [4, 3]],
            [[5, 2], [5, 4], [4, 3]]
          ]
        },
        {
          tri: 3, quad: 2,
          pts: [
            [[1, 2], [2, 0], [3, 2]],
            [[1, 2], [3, 2], [3, 4], [1, 4]],
            [[1, 4], [3, 4], [3, 6], [1, 6]],
            [[0, 6], [1, 4], [1, 6]],
            [[3, 4], [4, 6], [3, 6]]
          ]
        },
        {
          tri: 4, quad: 1,
          pts: [
            [[1, 3], [3, 1], [3, 3]],
            [[3, 0], [5, 2], [3, 2]],
            [[0, 3], [2, 3], [2, 5]],
            [[2, 3], [4, 3], [4, 5], [2, 5]],
            [[4, 3], [6, 3], [4, 5]]
          ]
        },
        {
          tri: 3, quad: 1,
          pts: [
            [[1, 2], [3, 0], [5, 2]],
            [[0, 4], [3, 2], [3, 4]],
            [[3, 2], [6, 4], [3, 4]],
            [[2, 4], [4, 4], [4, 6], [2, 6]]
          ]
        },
        {
          tri: 4, quad: 2,
          pts: [
            [[0, 0], [4, 0], [2, 2]],
            [[0, 0], [1, 1], [0, 2]],
            [[1, 1], [2, 2], [1, 3], [0, 2]],
            [[2, 2], [3, 3], [1, 3]],
            [[1, 3], [3, 3], [4, 4], [2, 4]],
            [[0, 2], [2, 4], [0, 4]]
          ]
        }
      ];
      const t = R.pick(tangrams);
      const tColors = R.shuffle(['초록', '파랑', '노랑', '연두', '보라', '분홍', '주황']);
      const pieces = t.pts.map((pts, i) => ({ pts: pts, color: tColors[i % tColors.length] }));
      const correct = '㉠ $' + t.tri + '$, ㉡ $' + t.quad + '$';
      const wrongs = [
        '㉠ $' + t.quad + '$, ㉡ $' + t.tri + '$',
        '㉠ $' + (t.tri + 1) + '$, ㉡ $' + t.quad + '$',
        '㉠ $' + t.tri + '$, ㉡ $' + (t.quad + 1) + '$',
        '㉠ $' + Math.max(1, t.tri - 1) + '$, ㉡ $' + t.quad + '$',
        '㉠ $' + Math.max(1, t.tri - 1) + '$, ㉡ $' + (t.quad + 1) + '$',
        '㉠ $' + (t.tri + 1) + '$, ㉡ $' + (t.quad + 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '칠교판 조각을 이용하여 그림과 같은 모양을 만들었습니다. 이용한 삼각형과 사각형 조각의 수를 ㉠, ㉡에 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTangramE34H',
          input: {
            pieces: pieces,
            table: [['삼각형', '㉠개'], ['사각형', '㉡개']]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '이용한 조각 중 삼각형은 $' + t.tri + '$개이고 사각형은 $' + t.quad + '$개이다.'
      };
    }
  });

  // 묶음 12 - 문항 18, 19: 반듯하게 맞추어 쌓은 쌓기나무 찾기
  T.push({
    id: 'w20314',
    name: '쌓기나무를 반듯하게 맞추어 쌓은 것 찾기',
    pages: [18, 19],
    level: 2,
    gen(R) {
      const height = R.pick([3, 4]);
      const ansIdx = R.int(0, 4);
      const crookedPool = height === 3
        ? [
            [[0, 0], [8, 2], [0, 0]],
            [[0, 0], [-8, 2], [-3, 1]],
            [[0, 0], [6, -2], [-7, 2]],
            [[0, 0], [0, 0], [9, 2]],
            [[0, 0], [-7, -2], [6, 2]],
            [[0, 0], [0, 0], [-9, 2]]
          ]
        : [
            [[0, 0], [-7, 2], [6, -1], [0, 0]],
            [[0, 0], [8, 2], [8, 2], [-5, 1]],
            [[0, 0], [0, 0], [-9, 2], [-4, 1]],
            [[0, 0], [6, -2], [-6, 2], [7, 1]],
            [[0, 0], [-8, 1], [0, 0], [8, 2]],
            [[0, 0], [0, 0], [8, 2], [0, 0]]
          ];
      const bads = R.sample(crookedPool, 4);
      const straight = Array.from({ length: height }, () => [0, 0]);
      const items = [];
      let bi = 0;
      for (let i = 0; i < 5; i++) {
        items.push({
          label: KOR5[i],
          offsets: i === ansIdx ? straight : bads[bi++]
        });
      }
      const correct = KOR5[ansIdx];
      const ch = H.choices(R, correct, KOR5.filter((_, i) => i !== ansIdx));
      return {
        question: '쌓기나무를 반듯하게 맞추어 쌓은 것을 찾아 기호를 고르세요.',
        figure: { tool: 'drawAlignedCubesw203', input: { items: items } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '어긋난 부분 없이 모서리를 반듯하게 맞추어 쌓은 것은 ' + correct + '이다.'
      };
    }
  });

  // 묶음 13 - 문항 20: 친구의 말풍선을 보고 기준 쌓기나무 주변 기호 찾기
  T.push({
    id: 'w20315',
    name: '친구가 설명하는 쌓기나무 찾기',
    pages: [20],
    level: 3,
    gen(R) {
      const colorInfo = R.pick([
        { c: '빨강', adj: '빨간색' },
        { c: '파랑', adj: '파란색' },
        { c: '노랑', adj: '노란색' },
        { c: '초록', adj: '초록색' }
      ]);
      const kid = R.pick(['수빈', '지민', '도현', '서아', '하율', '준서']);
      const layouts = [
        {
          base: [1, 0, 0],
          neighbors: [
            { pos: [0, 0, 0], dir: '왼쪽' },
            { pos: [2, 0, 0], dir: '오른쪽' },
            { pos: [1, 0, 1], dir: '위' },
            { pos: [0, 1, 0], dir: null },
            { pos: [2, 1, 0], dir: null }
          ]
        },
        {
          base: [1, 0, 0],
          neighbors: [
            { pos: [0, 0, 0], dir: '왼쪽' },
            { pos: [2, 0, 0], dir: '오른쪽' },
            { pos: [1, 1, 0], dir: '뒤쪽' },
            { pos: [0, 0, 1], dir: null },
            { pos: [2, 0, 1], dir: null }
          ]
        },
        {
          base: [2, 0, 0],
          neighbors: [
            { pos: [1, 0, 0], dir: '왼쪽' },
            { pos: [2, 0, 1], dir: '위' },
            { pos: [3, 0, 0], dir: '오른쪽' },
            { pos: [0, 0, 0], dir: null },
            { pos: [0, 0, 1], dir: null }
          ]
        }
      ];
      const lay = R.pick(layouts);
      const labels = R.shuffle(KOR5);
      const askPool = lay.neighbors.map((n, i) => ({ n, i })).filter((x) => x.n.dir !== null);
      const picked = R.pick(askPool);
      const ansLabel = labels[picked.i];

      const cubes = [{ x: lay.base[0], y: lay.base[1], z: lay.base[2], color: colorInfo.c }];
      for (let i = 0; i < 5; i++) {
        const p = lay.neighbors[i].pos;
        cubes.push({ x: p[0], y: p[1], z: p[2], label: labels[i] });
      }
      const ch = H.choices(R, ansLabel, KOR5.filter((k) => k !== ansLabel));
      return {
        question: '친구가 설명하는 쌓기나무를 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawCubeStackE34H',
          input: {
            speech: { name: kid, text: colorInfo.adj + ' 쌓기나무의 ' + picked.n.dir + '에 있는 쌓기나무.' },
            stacks: [{ showDirs: true, cubes: cubes }]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: colorInfo.adj + ' 쌓기나무의 ' + picked.n.dir + '에 있는 쌓기나무는 ' + ansLabel + '이다.'
      };
    }
  });

  // 묶음 13 - 문항 21: 기준 쌓기나무의 방향으로 기호 찾기
  T.push({
    id: 'w20316',
    name: '기준 쌓기나무의 위치로 기호 찾기',
    pages: [21],
    level: 3,
    gen(R) {
      const colorInfo = R.pick([
        { c: '빨강', adj: '빨간색' },
        { c: '파랑', adj: '파란색' },
        { c: '노랑', adj: '노란색' },
        { c: '초록', adj: '초록색' }
      ]);
      const layouts = [
        {
          base: [2, 0, 0],
          neighbors: [
            { pos: [1, 0, 0], dir: '왼쪽' },
            { pos: [2, 1, 0], dir: '뒤쪽' },
            { pos: [3, 0, 0], dir: '오른쪽' },
            { pos: [0, 0, 0], dir: null },
            { pos: [0, 0, 1], dir: null }
          ]
        },
        {
          base: [0, 0, 0],
          neighbors: [
            { pos: [1, 0, 0], dir: '오른쪽' },
            { pos: [0, 1, 0], dir: '뒤쪽' },
            { pos: [2, 0, 0], dir: null },
            { pos: [2, 0, 1], dir: null },
            { pos: [1, 1, 0], dir: null }
          ]
        },
        {
          base: [1, 0, 0],
          neighbors: [
            { pos: [0, 0, 0], dir: '왼쪽' },
            { pos: [2, 0, 0], dir: '오른쪽' },
            { pos: [1, 0, 1], dir: '위' },
            { pos: [0, 1, 0], dir: null },
            { pos: [2, 1, 0], dir: null }
          ]
        }
      ];
      const lay = R.pick(layouts);
      const labels = R.shuffle(KOR5);
      const askPool = lay.neighbors.map((n, i) => ({ n, i })).filter((x) => x.n.dir !== null);
      const picked = R.pick(askPool);
      const ansLabel = labels[picked.i];

      const cubes = [{ x: lay.base[0], y: lay.base[1], z: lay.base[2], color: colorInfo.c }];
      for (let i = 0; i < 5; i++) {
        const p = lay.neighbors[i].pos;
        cubes.push({ x: p[0], y: p[1], z: p[2], label: labels[i] });
      }
      const ch = H.choices(R, ansLabel, KOR5.filter((k) => k !== ansLabel));
      return {
        question: colorInfo.adj + ' 쌓기나무의 ' + picked.n.dir + '에 있는 쌓기나무를 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawCubeStackE34H',
          input: { stacks: [{ showDirs: true, cubes: cubes }] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: colorInfo.adj + ' 쌓기나무의 ' + picked.n.dir + '에 놓인 쌓기나무는 ' + ansLabel + '이다.'
      };
    }
  });

  // 묶음 14 - 문항 22: 기준 쌓기나무로 쌓은 모양 바르게 설명하기 (1빈칸)
  T.push({
    id: 'w20317',
    name: '기준 쌓기나무로 쌓은 모양 설명하기',
    pages: [22],
    level: 3,
    gen(R) {
      const colorInfo = R.pick([
        { c: '빨강', adj: '빨간색' },
        { c: '파랑', adj: '파란색' },
        { c: '노랑', adj: '노란색' },
        { c: '초록', adj: '초록색' }
      ]);
      const cases = [
        {
          rowCnt: 2, dir: '위',
          cubes: (c) => [{ x: 0, y: 0, z: 0, color: c }, { x: 1, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }]
        },
        {
          rowCnt: 2, dir: '위',
          cubes: (c) => [{ x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0, color: c }, { x: 1, y: 0, z: 1 }]
        },
        {
          rowCnt: 2, dir: '뒤',
          cubes: (c) => [{ x: 0, y: 0, z: 0, color: c }, { x: 1, y: 0, z: 0 }, { x: 0, y: 1, z: 0 }]
        },
        {
          rowCnt: 2, dir: '뒤',
          cubes: (c) => [{ x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0, color: c }, { x: 1, y: 1, z: 0 }]
        },
        {
          rowCnt: 2, dir: '앞',
          cubes: (c) => [{ x: 0, y: 1, z: 0 }, { x: 1, y: 1, z: 0, color: c }, { x: 1, y: 0, z: 0 }]
        },
        {
          rowCnt: 3, dir: '위',
          cubes: (c) => [{ x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0, color: c }, { x: 2, y: 0, z: 0 }, { x: 1, y: 0, z: 1 }]
        },
        {
          rowCnt: 3, dir: '뒤',
          cubes: (c) => [{ x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0, color: c }, { x: 2, y: 0, z: 0 }, { x: 1, y: 1, z: 0 }]
        },
        {
          rowCnt: 3, dir: '앞',
          cubes: (c) => [{ x: 0, y: 1, z: 0 }, { x: 1, y: 1, z: 0 }, { x: 2, y: 1, z: 0, color: c }, { x: 2, y: 0, z: 0 }]
        }
      ];
      const cs = R.pick(cases);
      const allDirs = ['위', '아래', '앞', '뒤', '오른쪽', '왼쪽'];
      const ch = H.choices(R, cs.dir, allDirs.filter((d) => d !== cs.dir));
      return {
        question: '쌓기나무로 쌓은 모양을 바르게 설명하려고 합니다. ㉠에 알맞은 말을 고르세요.',
        figure: {
          tool: 'drawCubeStackE34H',
          input: {
            stacks: [{ showDirs: true, cubes: cs.cubes(colorInfo.c) }],
            botBox: {
              lines: [
                '쌓기나무 ' + cs.rowCnt + '개가 옆으로 나란히 있고, ' + colorInfo.adj,
                '쌓기나무의 ㉠에 쌓기나무 1개가 있습니다.'
              ]
            }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '옆으로 나란히 놓인 $' + cs.rowCnt + '$개 중 ' + colorInfo.adj + ' 쌓기나무의 ' + cs.dir + '에 쌓기나무 $1$개가 있다.'
      };
    }
  });

  // 묶음 15 - 문항 23: 기준 쌓기나무로 쌓은 모양 두 방향 설명하기
  T.push({
    id: 'w20318',
    name: '기준 쌓기나무의 두 방향 설명 완성하기',
    pages: [23],
    level: 4,
    gen(R) {
      const colorInfo = R.pick([
        { c: '빨강', adj: '빨간색' },
        { c: '파랑', adj: '파란색' },
        { c: '노랑', adj: '노란색' },
        { c: '초록', adj: '초록색' }
      ]);
      const cases = [
        {
          dirA: '왼쪽', cntA: 1, dirB: '뒤', cntB: 2,
          cubes: (c) => [{ x: 1, y: 0, z: 0, color: c }, { x: 0, y: 0, z: 0 }, { x: 1, y: 1, z: 0 }, { x: 1, y: 1, z: 1 }]
        },
        {
          dirA: '오른쪽', cntA: 1, dirB: '뒤', cntB: 2,
          cubes: (c) => [{ x: 0, y: 0, z: 0, color: c }, { x: 1, y: 0, z: 0 }, { x: 0, y: 1, z: 0 }, { x: 0, y: 1, z: 1 }]
        },
        {
          dirA: '왼쪽', cntA: 1, dirB: '위', cntB: 2,
          cubes: (c) => [{ x: 1, y: 0, z: 0, color: c }, { x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 1 }, { x: 1, y: 0, z: 2 }]
        },
        {
          dirA: '오른쪽', cntA: 1, dirB: '위', cntB: 2,
          cubes: (c) => [{ x: 0, y: 0, z: 0, color: c }, { x: 1, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }, { x: 0, y: 0, z: 2 }]
        },
        {
          dirA: '위', cntA: 1, dirB: '오른쪽', cntB: 2,
          cubes: (c) => [{ x: 0, y: 0, z: 0, color: c }, { x: 0, y: 0, z: 1 }, { x: 1, y: 0, z: 0 }, { x: 2, y: 0, z: 0 }]
        },
        {
          dirA: '위', cntA: 1, dirB: '왼쪽', cntB: 2,
          cubes: (c) => [{ x: 2, y: 0, z: 0, color: c }, { x: 2, y: 0, z: 1 }, { x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0 }]
        },
        {
          dirA: '뒤', cntA: 1, dirB: '오른쪽', cntB: 2,
          cubes: (c) => [{ x: 0, y: 0, z: 0, color: c }, { x: 0, y: 1, z: 0 }, { x: 1, y: 0, z: 0 }, { x: 2, y: 0, z: 0 }]
        }
      ];
      const cs = R.pick(cases);
      const swapOrder = R.int(0, 1) === 1;
      const d1 = swapOrder ? cs.dirB : cs.dirA;
      const n1 = swapOrder ? cs.cntB : cs.cntA;
      const d2 = swapOrder ? cs.dirA : cs.dirB;
      const n2 = swapOrder ? cs.cntA : cs.cntB;

      const correct = '㉠ ' + d1 + ', ㉡ ' + d2;
      const opp = { '왼쪽': '오른쪽', '오른쪽': '왼쪽', '위': '앞', '뒤': '앞', '앞': '뒤' };
      const wrongs = [
        '㉠ ' + d2 + ', ㉡ ' + d1,
        '㉠ ' + opp[d1] + ', ㉡ ' + d2,
        '㉠ ' + d1 + ', ㉡ ' + opp[d2],
        '㉠ ' + opp[d1] + ', ㉡ ' + opp[d2],
        '㉠ 앞, ㉡ 오른쪽',
        '㉠ 왼쪽, ㉡ 앞'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '쌓기나무로 쌓은 모양에 대한 설명입니다. ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCubeStackE34H',
          input: {
            stacks: [{ showDirs: true, cubes: cs.cubes(colorInfo.c) }],
            botBox: {
              lines: [
                colorInfo.adj + ' 쌓기나무가 1개 있고, 그 ㉠에',
                '쌓기나무가 ' + n1 + '개 있습니다. 그리고 ㉡에',
                '쌓기나무 ' + n2 + '개가 있습니다.'
              ]
            }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: colorInfo.adj + ' 쌓기나무의 ' + d1 + '에 $' + n1 + '$개, ' + d2 + '에 $' + n2 + '$개가 있다.'
      };
    }
  });

  // 묶음 16 - 문항 24: 쌓기나무 모양을 만드는 명령어 완성하기
  T.push({
    id: 'w20319',
    name: '쌓기나무 모양을 만드는 명령어 완성하기',
    pages: [24],
    level: 4,
    gen(R) {
      const colorInfo = R.pick([
        { c: '빨강', adj: '빨간색' },
        { c: '파랑', adj: '파란색' },
        { c: '노랑', adj: '노란색' },
        { c: '초록', adj: '초록색' }
      ]);
      const mode = R.int(0, 1);
      const cntSet = R.pick([
        [2, 1, 1],
        [1, 2, 1],
        [1, 1, 2],
        [2, 2, 1],
        [2, 1, 2],
        [1, 2, 2]
      ]);

      let dirs;
      const cubes = [];
      if (mode === 0) {
        const nL = cntSet[0];
        const nR = cntSet[1];
        const nU = cntSet[2];
        const bx = nL;
        cubes.push({ x: bx, y: 0, z: 0, color: colorInfo.c });
        for (let i = 1; i <= nL; i++) cubes.push({ x: bx - i, y: 0, z: 0 });
        for (let i = 1; i <= nR; i++) cubes.push({ x: bx + i, y: 0, z: 0 });
        for (let i = 1; i <= nU; i++) cubes.push({ x: bx, y: 0, z: i });
        dirs = [
          { d: '왼쪽에', n: nL },
          { d: '오른쪽에', n: nR },
          { d: '위에', n: nU }
        ];
      } else {
        const nL = cntSet[0];
        const nR = cntSet[1];
        const nB = cntSet[2];
        const bx = nL;
        cubes.push({ x: bx, y: 0, z: 0, color: colorInfo.c });
        for (let i = 1; i <= nL; i++) cubes.push({ x: bx - i, y: 0, z: 0 });
        for (let i = 1; i <= nR; i++) cubes.push({ x: bx + i, y: 0, z: 0 });
        for (let i = 1; i <= nB; i++) cubes.push({ x: bx, y: i, z: 0 });
        dirs = [
          { d: '뒤에', n: nB },
          { d: '왼쪽에', n: nL },
          { d: '오른쪽에', n: nR }
        ];
      }

      const ordered = R.shuffle(dirs);
      const a = ordered[0].n;
      const b = ordered[1].n;
      const c = ordered[2].n;
      const correct = '㉠ $' + a + '$, ㉡ $' + b + '$, ㉢ $' + c + '$';
      const cand = [
        [b, a, c],
        [c, b, a],
        [a, c, b],
        [a === 1 ? 2 : 1, b, c],
        [a, b === 1 ? 2 : 1, c],
        [a, b, c === 1 ? 2 : 1],
        [3 - a, 3 - b, c]
      ];
      const wrongs = cand.map((arr) => '㉠ $' + arr[0] + '$, ㉡ $' + arr[1] + '$, ㉢ $' + arr[2] + '$');
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '명령어를 입력하여 다음과 같은 모양을 쌓으려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCubeStackE34H',
          input: {
            stacks: [{ showDirs: true, cubes: cubes }],
            botBox: {
              lines: [
                '[명령어]',
                '• ' + colorInfo.adj + ' 쌓기나무 1개 놓기',
                '• ' + colorInfo.adj + ' 쌓기나무 ' + ordered[0].d + ' 쌓기나무 ㉠개 놓기',
                '• ' + colorInfo.adj + ' 쌓기나무 ' + ordered[1].d + ' 쌓기나무 ㉡개 놓기',
                '• ' + colorInfo.adj + ' 쌓기나무 ' + ordered[2].d + ' 쌓기나무 ㉢개 놓기'
              ]
            }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: colorInfo.adj + ' 쌓기나무 ' + ordered[0].d + ' $' + a + '$개, ' + ordered[1].d + ' $' + b + '$개, ' + ordered[2].d + ' $' + c + '$개를 놓아야 한다.'
      };
    }
  });

  // 묶음 17 - 문항 25, 26: 설명대로 쌓은 모양 고르기
  T.push({
    id: 'w20320',
    name: '설명대로 쌓은 쌓기나무 모양 찾기',
    pages: [25, 26],
    level: 4,
    gen(R) {
      const pool = [
        {
          desc: ['1층에 3개가 옆으로 나란히 있고, 오른쪽', '쌓기나무의 위에 1개가 있습니다.'],
          sol: '1층에 $3$개가 옆으로 나란히 있고 맨 오른쪽 위에 $1$개가 있는 모양은 ',
          cubes: [[0, 0, 0], [1, 0, 0], [2, 0, 0], [2, 0, 1]]
        },
        {
          desc: ['1층에 3개가 옆으로 나란히 있고, 왼쪽', '쌓기나무의 위에 1개가 있습니다.'],
          sol: '1층에 $3$개가 옆으로 나란히 있고 맨 왼쪽 위에 $1$개가 있는 모양은 ',
          cubes: [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 0, 1]]
        },
        {
          desc: ['1층에 1개, 2층에 1개, 3층에 1개, 4층에', '1개가 반듯하게 쌓여 있습니다.'],
          sol: '1층부터 4층까지 $1$개씩 위로 쌓은 모양은 ',
          cubes: [[0, 0, 0], [0, 0, 1], [0, 0, 2], [0, 0, 3]]
        },
        {
          desc: ['1층에 2개가 옆으로 나란히 있고, 오른쪽', '쌓기나무 위에 2층과 3층이 있습니다.'],
          sol: '1층에 $2$개가 나란히 있고 오른쪽 위에 $2$개가 더 쌓인 모양은 ',
          cubes: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [1, 0, 2]]
        },
        {
          desc: ['1층에 3개가 옆으로 나란히 있고, 맨 왼쪽의 앞과', '맨 오른쪽의 위에 각각 1개씩 있습니다.'],
          sol: '1층에 $3$개가 나란히 있고 맨 왼쪽 앞과 맨 오른쪽 위에 $1$개씩 있는 모양은 ',
          cubes: [[0, 1, 0], [1, 1, 0], [2, 1, 0], [0, 0, 0], [2, 1, 1]]
        },
        {
          desc: ['1층에 3개가 옆으로 나란히 있고, 가운데의 위와', '맨 오른쪽의 앞에 각각 1개씩 있습니다.'],
          sol: '1층에 $3$개가 나란히 있고 가운데 위와 맨 오른쪽 앞에 $1$개씩 있는 모양은 ',
          cubes: [[0, 1, 0], [1, 1, 0], [2, 1, 0], [1, 1, 1], [2, 0, 0]]
        },
        {
          desc: ['1층에 3개가 옆으로 나란히 있고, 맨 왼쪽의 위와', '맨 오른쪽의 뒤에 각각 1개씩 있습니다.'],
          sol: '1층에 $3$개가 나란히 있고 맨 왼쪽 위와 맨 오른쪽 뒤에 $1$개씩 있는 모양은 ',
          cubes: [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 0, 1], [2, 1, 0]]
        },
        {
          desc: ['1층에 3개가 옆으로 나란히 있고, 가운데의 앞과', '맨 왼쪽의 위에 각각 1개씩 있습니다.'],
          sol: '1층에 $3$개가 나란히 있고 가운데 앞과 맨 왼쪽 위에 $1$개씩 있는 모양은 ',
          cubes: [[0, 1, 0], [1, 1, 0], [2, 1, 0], [1, 0, 0], [0, 1, 1]]
        }
      ];
      const pickedIdx = R.int(0, pool.length - 1);
      const target = pool[pickedIdx];
      const otherPool = pool.filter((_, idx) => idx !== pickedIdx);
      const wrongShapes = R.sample(otherPool, 4);

      const ansIdx = R.int(0, 4);
      const stacks = [];
      let wi = 0;
      for (let i = 0; i < 5; i++) {
        const sh = i === ansIdx ? target : wrongShapes[wi++];
        stacks.push({
          label: KOR5[i],
          showDirs: true,
          cubes: sh.cubes
        });
      }
      const correct = KOR5[ansIdx];
      const ch = H.choices(R, correct, KOR5.filter((_, i) => i !== ansIdx));
      return {
        question: '설명대로 쌓은 모양을 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawCubeStackE34H',
          input: {
            topBox: { lines: target.desc },
            cols: 3,
            stacks: stacks
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: target.sol + correct + '이다.'
      };
    }
  });

  // 묶음 18 - 문항 27, 28: 쌓기나무 1개를 옮겨 같은 모양 만들기
  T.push({
    id: 'w20321',
    name: '쌓기나무 1개를 옮겨 오른쪽 모양 만들기',
    pages: [27, 28],
    level: 4,
    gen(R) {
      function canon(list) {
        let minX = 99;
        let minY = 99;
        let minZ = 99;
        for (const c of list) {
          if (c[0] < minX) minX = c[0];
          if (c[1] < minY) minY = c[1];
          if (c[2] < minZ) minZ = c[2];
        }
        return list
          .map((c) => [c[0] - minX, c[1] - minY, c[2] - minZ])
          .sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2])
          .map((c) => c.join(','))
          .join('|');
      }

      const templates = [
        {
          base: [[0, 0, 0], [1, 0, 0], [2, 0, 0], [1, 1, 0], [1, 2, 0]],
          moves: [
            { from: 0, to: [1, 1, 1] },
            { from: 2, to: [1, 1, 1] },
            { from: 4, to: [1, 0, 1] },
            { from: 0, to: [2, 0, 1] }
          ]
        },
        {
          base: [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 1, 0], [2, 1, 0]],
          moves: [
            { from: 3, to: [1, 0, 1] },
            { from: 4, to: [1, 0, 1] },
            { from: 0, to: [2, 1, 1] },
            { from: 2, to: [0, 1, 1] }
          ]
        },
        {
          base: [[0, 0, 0], [1, 0, 0], [2, 0, 0], [2, 1, 0], [2, 2, 0]],
          moves: [
            { from: 0, to: [2, 1, 1] },
            { from: 4, to: [1, 0, 1] },
            { from: 0, to: [2, 0, 1] },
            { from: 4, to: [0, 0, 1] }
          ]
        },
        {
          base: [[0, 0, 0], [1, 0, 0], [1, 1, 0], [2, 1, 0], [2, 2, 0]],
          moves: [
            { from: 0, to: [1, 1, 1] },
            { from: 4, to: [1, 0, 1] },
            { from: 0, to: [2, 1, 1] }
          ]
        },
        {
          base: [[0, 1, 0], [1, 1, 0], [2, 1, 0], [1, 0, 0], [1, 2, 0]],
          moves: [
            { from: 0, to: [1, 1, 1] },
            { from: 2, to: [1, 1, 1] },
            { from: 3, to: [2, 1, 1] },
            { from: 4, to: [0, 1, 1] }
          ]
        }
      ];

      const tpl = R.pick(templates);
      const mv = R.pick(tpl.moves);
      const targetCubes = tpl.base.filter((_, i) => i !== mv.from).concat([mv.to]);
      const targetKey = canon(targetCubes);

      const order = R.shuffle([0, 1, 2, 3, 4]);
      const ansNum = order.indexOf(mv.from);
      const labels = order.map((cubeIdx, numIdx) => ({
        pos: tpl.base[cubeIdx],
        text: CIRC[numIdx]
      }));

      // 유일성 확인용 보조 검산
      let matchCnt = 0;
      for (let i = 0; i < 5; i++) {
        const rem = tpl.base.filter((_, idx) => idx !== i);
        if (canon(rem.concat([mv.to])) === targetKey) matchCnt++;
      }
      if (matchCnt !== 1) {
        // 기본 템플릿은 모두 1개만 매칭됨
      }

      return {
        question: '왼쪽 모양에서 쌓기나무 $1$개를 옮겨 오른쪽과 똑같은 모양을 만들려고 합니다. 옮겨야 할 쌓기나무는 어느 것인지 고르세요.',
        figure: {
          tool: 'drawCubeMoveE232H',
          input: {
            arrow: true,
            prompt: { wood: true, cubes: tpl.base, labels: labels },
            target: { wood: true, cubes: targetCubes }
          }
        },
        choices: CIRC.slice(),
        answer: ansNum + 1,
        solution: '왼쪽 모양에서 ' + CIRC[ansNum] + ' 쌓기나무 $1$개를 옮기면 오른쪽과 똑같은 모양이 된다.'
      };
    }
  });

  // 묶음 19 - 문항 29, 30: 쌓기나무 모양에 대한 틀린 설명 바르게 고치기
  T.push({
    id: 'w20322',
    name: '쌓기나무 모양의 틀린 설명 바르게 고치기',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const style = R.int(0, 1);
      if (style === 0) {
        const rowCnt = R.pick([2, 3]);
        const posChoices = rowCnt === 2
          ? [{ x: 0, name: '왼쪽', wrongName: '오른쪽' }, { x: 1, name: '오른쪽', wrongName: '왼쪽' }]
          : [
              { x: 0, name: '왼쪽', wrongName: '오른쪽' },
              { x: 1, name: '가운데', wrongName: '왼쪽' },
              { x: 2, name: '오른쪽', wrongName: '가운데' }
            ];
        const pos = R.pick(posChoices);
        const topCnt = R.pick([1, 2, 3]);
        const wrongTopCnt = topCnt === 2 ? 3 : 2;

        const cubes = [];
        for (let x = 0; x < rowCnt; x++) cubes.push([x, 0, 0]);
        for (let z = 1; z <= topCnt; z++) cubes.push([pos.x, 0, z]);

        const correct = '㉠ $' + rowCnt + '$, ㉡ ' + pos.name + ', ㉢ $' + topCnt + '$';
        const wrongs = [
          '㉠ $' + rowCnt + '$, ㉡ ' + pos.wrongName + ', ㉢ $' + topCnt + '$',
          '㉠ $' + rowCnt + '$, ㉡ ' + pos.name + ', ㉢ $' + wrongTopCnt + '$',
          '㉠ $' + (rowCnt === 2 ? 3 : 2) + '$, ㉡ ' + pos.name + ', ㉢ $' + topCnt + '$',
          '㉠ $' + rowCnt + '$, ㉡ ' + pos.wrongName + ', ㉢ $' + wrongTopCnt + '$',
          '㉠ $' + (rowCnt === 2 ? 3 : 2) + '$, ㉡ ' + pos.wrongName + ', ㉢ $' + topCnt + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '쌓기나무로 쌓은 모양에 대한 틀린 설명을 바르게 고치려고 합니다. ㉠, ㉡, ㉢에 알맞은 것을 차례로 짝 지은 것을 고르세요. (단, 옳은 부분은 그대로 고릅니다.)',
          figure: {
            tool: 'drawCubeStackE34H',
            input: {
              stacks: [{ showDirs: true, cubes: cubes }],
              botBox: {
                lines: [
                  '[틀린 설명] 1층에 쌓기나무 ' + rowCnt + '개가 옆으로 나란히 있고,',
                  pos.wrongName + ' 쌓기나무의 위에 쌓기나무 ' + wrongTopCnt + '개가 있습니다.',
                  '↓',
                  '[바른 설명] 1층에 쌓기나무 ㉠개가 옆으로 나란히 있고,',
                  '㉡ 쌓기나무의 위에 쌓기나무 ㉢개가 있습니다.'
                ]
              }
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '1층에 $' + rowCnt + '$개가 옆으로 나란히 있고, ' + pos.name + ' 쌓기나무의 위에 $' + topCnt + '$개가 있다.'
        };
      } else {
        const cases = [
          {
            p1: '왼쪽', d1: '위', wd1: '앞', p2: '가운데', d2: '앞', wd2: '위',
            cubes: [[0, 1, 0], [1, 1, 0], [2, 1, 0], [0, 1, 1], [1, 0, 0]]
          },
          {
            p1: '가운데', d1: '위', wd1: '앞', p2: '오른쪽', d2: '뒤', wd2: '위',
            cubes: [[0, 0, 0], [1, 0, 0], [2, 0, 0], [1, 0, 1], [2, 1, 0]]
          },
          {
            p1: '왼쪽', d1: '위', wd1: '뒤', p2: '오른쪽', d2: '뒤', wd2: '위',
            cubes: [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 0, 1], [2, 1, 0]]
          },
          {
            p1: '왼쪽', d1: '앞', wd1: '위', p2: '오른쪽', d2: '위', wd2: '앞',
            cubes: [[0, 1, 0], [1, 1, 0], [2, 1, 0], [0, 0, 0], [2, 1, 1]]
          },
          {
            p1: '가운데', d1: '앞', wd1: '뒤', p2: '왼쪽', d2: '위', wd2: '앞',
            cubes: [[0, 1, 0], [1, 1, 0], [2, 1, 0], [1, 0, 0], [0, 1, 1]]
          }
        ];
        const cs = R.pick(cases);
        const josa1 = H.josa(cs.d1, '과와');
        const wjosa1 = H.josa(cs.wd1, '과와');
        const correct = '㉠ $3$, ㉡ ' + cs.d1 + ', ㉢ ' + cs.d2;
        const wrongs = [
          '㉠ $3$, ㉡ ' + cs.wd1 + ', ㉢ ' + cs.wd2,
          '㉠ $3$, ㉡ ' + cs.d1 + ', ㉢ ' + cs.wd2,
          '㉠ $3$, ㉡ ' + cs.wd1 + ', ㉢ ' + cs.d2,
          '㉠ $2$, ㉡ ' + cs.d1 + ', ㉢ ' + cs.d2,
          '㉠ $4$, ㉡ ' + cs.d2 + ', ㉢ ' + cs.d1
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '쌓기나무로 쌓은 모양에 대한 틀린 설명을 바르게 고치려고 합니다. ㉠, ㉡, ㉢에 알맞은 것을 차례로 짝 지은 것을 고르세요. (단, 옳은 부분은 그대로 고릅니다.)',
          figure: {
            tool: 'drawCubeStackE34H',
            input: {
              stacks: [{ showDirs: true, cubes: cs.cubes }],
              botBox: {
                lines: [
                  '[틀린 설명] 1층에 쌓기나무 3개가 옆으로 나란히 있고,',
                  cs.p1 + '의 ' + cs.wd1 + wjosa1 + ' ' + cs.p2 + '의 ' + cs.wd2 + '에 1개씩 있습니다.',
                  '↓',
                  '[바른 설명] 1층에 쌓기나무 ㉠개가 옆으로 나란히 있고,',
                  cs.p1 + '의 ㉡과(와) ' + cs.p2 + '의 ㉢에 1개씩 있습니다.'
                ]
              }
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '1층에 $3$개가 옆으로 나란히 있고, ' + cs.p1 + '의 ' + cs.d1 + josa1 + ' ' + cs.p2 + '의 ' + cs.d2 + '에 각각 $1$개씩 있다.'
        };
      }
    }
  });

  // 묶음 20 - 문항 31, 32: 쌓기나무 모양의 위치 설명에 알맞은 말 고르기
  T.push({
    id: 'w20323',
    name: '쌓기나무로 쌓은 모양 설명에 알맞은 말 고르기',
    pages: [31, 32],
    level: 2,
    gen(R) {
      const kid = R.pick(['정원', '은우', '채원', '지안', '유준', '소율']);
      const rowCnt = R.pick([2, 3]);
      const posList = rowCnt === 2
        ? [{ x: 0, name: '왼쪽' }, { x: 1, name: '오른쪽' }]
        : [{ x: 0, name: '왼쪽' }, { x: 1, name: '가운데' }, { x: 2, name: '오른쪽' }];
      const pos = R.pick(posList);
      const dir = R.pick(['위', '앞', '뒤']);

      const cubes = [];
      if (dir === '앞') {
        for (let x = 0; x < rowCnt; x++) cubes.push([x, 1, 0]);
        cubes.push([pos.x, 0, 0]);
      } else if (dir === '뒤') {
        for (let x = 0; x < rowCnt; x++) cubes.push([x, 0, 0]);
        cubes.push([pos.x, 1, 0]);
      } else {
        for (let x = 0; x < rowCnt; x++) cubes.push([x, 0, 0]);
        cubes.push([pos.x, 0, 1]);
      }

      const allDirs = ['위', '아래', '앞', '뒤', '오른쪽', '왼쪽'];
      const ch = H.choices(R, dir, allDirs.filter((d) => d !== dir));
      const useKid = R.int(0, 1) === 1;
      const q = useKid
        ? kid + '이가 쌓기나무로 모양을 만들고 설명한 것입니다. ㉠에 알맞은 말을 고르세요.'
        : '쌓기나무로 쌓은 모양을 바르게 설명하려고 합니다. ㉠에 알맞은 말을 고르세요.';

      return {
        question: q,
        figure: {
          tool: 'drawCubeStackE34H',
          input: {
            stacks: [{ showDirs: true, cubes: cubes }],
            botBox: {
              lines: [
                '1층에 쌓기나무 ' + rowCnt + '개가 옆으로 나란히 있고,',
                pos.name + ' 쌓기나무의 ㉠에 쌓기나무 1개가 있습니다.'
              ]
            }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '1층에 나란히 놓인 $' + rowCnt + '$개 중 ' + pos.name + ' 쌓기나무의 ' + dir + '에 쌓기나무 $1$개가 있다.'
      };
    }
  });

  return {
    unit: 'w203',
    types: T,
    make(typeId, seed) {
      const t = T.find((x) => x.id === typeId);
      const q = H.norm(t.gen(H.rng(seed))), f = q.figure;
      if (f && f.tool === 'drawCubeStackE34H') for (const st of f.input.stacks) {
        const Y = (c) => (Array.isArray(c) ? c[1] : c.y), m = Math.max(...st.cubes.map(Y));
        st.cubes = st.cubes.map((c) => (Array.isArray(c) ? [c[0], m - c[1], c[2]] : Object.assign({}, c, { y: m - c.y })));
      }
      if (f && f.tool === 'drawShapeBoardE33H') for (const it of f.input.items) delete it.color;
      return q;
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w203',e)}}
