// ---- w429
if(!CALLS['w429']){CALLS['w429']=1;try{
function fixPointGrid(q) {
  const f = q.figure;
  if (f && f.input && f.input.botBox) { q.question += '\n' + f.input.botBox.lines.join('\n'); delete f.input.botBox; }
  if (f && f.tool === 'drawGridMoveE154H') {
    const i = f.input;
    [i.prompt, i.prompt2].concat(i.choices || []).forEach(g => ((g && g.polys) || []).forEach(p => { if (p.fill && !/^(#|rgb|none)/.test(p.fill)) p.fill = '#aeddcf'; }));
    if (i.op && i.op.type === 'arrow' && (i.op.dir === 'L' || i.op.dir === 'U') && /밀었을 때의 도형을 고르세요/.test(q.question) && i.prompt2 && !(i.prompt2.polys || []).length && !i.prompt2.cells) { const t = i.prompt; i.prompt = i.prompt2; i.prompt2 = t; }
    return q;
  }
  if (!f || f.tool !== 'drawPointGridE153H') return q;
  const i = f.input;
  if (i.box) {
    const b = i.box.lines || i.box;
    q.question += '\n' + [].concat(b).join('\n');
    delete i.box;
  }
  if (i.frame && !Array.isArray(i.frame)) i.frame = [i.frame.c, i.frame.r, i.frame.c + i.frame.w, i.frame.r + i.frame.h, '분홍'];
  if (i.arrow && i.arrow.c1 !== undefined) i.arrow = { from: [i.arrow.c1, i.arrow.r1], to: [i.arrow.c2, i.arrow.r2] };
  (i.dots || []).forEach(d => { if (d.labelPos === 'bottom') d.labelPos = 'bot'; if (d.circleLabel) { delete d.circleLabel; if (!d.labelPos || d.labelPos === 'top') d.labelPos = 'tr'; } });
  if (i.unitLabel === undefined) delete i.unitLabel;
  return q;
}
function canonShape(g, isCells) {
  const x = Math.min(...g.map(p => p[0])), y = Math.min(...g.map(p => p[1]));
  let a = g.map(p => [p[0] - x, p[1] - y]);
  if (isCells || a.every(p => p.length > 2)) return 'c' + a.map(String).sort().join(';');
  a = a.filter((v, i) => { const u = a[(i + a.length - 1) % a.length], w = a[(i + 1) % a.length]; return (v[0] - u[0]) * (w[1] - u[1]) !== (v[1] - u[1]) * (w[0] - u[0]); });
  return a.map((v, i) => [String(v), String(a[(i + 1) % a.length])].sort().join('~')).sort().join('|');
}
function asym(isCells) {
  return g => {
    const k = new Set();
    let q = g;
    for (let m = 0; m < 2; m++) {
      for (let r = 0; r < 4; r++) { k.add(canonShape(q, isCells)); q = q.map(p => [-p[1], p[0]]); }
      q = q.map(p => [-p[0], p[1]]);
    }
    return k.size === 8;
  };
}
REGISTER((function (H) {
  const T = [];

  const DIR_INFO = {
    '위쪽': { dc: 0, dr: -1 },
    '아래쪽': { dc: 0, dr: 1 },
    '왼쪽': { dc: -1, dr: 0 },
    '오른쪽': { dc: 1, dr: 0 }
  };

  function flipCells(cells, cols, rows, axis) {
    return cells.map(([c, r]) => axis === 'h' ? [cols - 1 - c, r] : [c, rows - 1 - r]);
  }
  function rotCells(cells, cols, rows, deg) {
    return cells.map(([c, r]) => {
      if (deg === 90) return [rows - 1 - r, c];
      if (deg === 180) return [cols - 1 - c, rows - 1 - r];
      if (deg === 270) return [r, cols - 1 - c];
      return [c, r];
    });
  }
  function cellsKey(cells) {
    return canonShape(cells, true);
  }

  function flipPts(pts, cols, rows, axis) {
    return pts.map(([c, r]) => axis === 'h' ? [cols - c, r] : [c, rows - r]);
  }
  function rotPts(pts, cols, rows, deg) {
    return pts.map(([c, r]) => {
      if (deg === 90) return [rows - r, c];
      if (deg === 180) return [cols - c, rows - r];
      if (deg === 270) return [r, cols - c];
      return [c, r];
    });
  }
  function ptsKey(pts) {
    return canonShape(pts, false);
  }

  // 묶음 1, 9 (문항 1, 2, 19, 20) - 2단계
  T.push({
    id: 'w42901',
    name: '점을 한 방향으로 몇 cm 이동한 위치 찾기',
    pages: [1, 2, 19, 20],
    level: 2,
    gen(R) {
      const cols = 8, rows = 8;
      const c0 = R.int(3, 5), r0 = R.int(3, 5);
      const d = R.int(1, 2);
      const dirs = ['위쪽', '아래쪽', '왼쪽', '오른쪽'];
      const dir = R.pick(dirs);
      const candPos = [
        { dir: '위쪽', c: c0, r: r0 - d },
        { dir: '왼쪽', c: c0 - d, r: r0 },
        { dir: '오른쪽', c: c0 + d, r: r0 },
        { dir: '아래쪽', c: c0, r: r0 + d },
        { dir: '대각', c: c0 + (c0 <= 4 ? d : -d), r: r0 + (r0 <= 4 ? d : -d) }
      ];
      const shuf = R.shuffle(candPos);
      const labels = ['①', '②', '③', '④', '⑤'];
      const startNames = ['㉠', '㉡', '㉢'];
      const sName = R.pick(startNames);
      let ans = 1;
      const dots = [{ c: c0, r: r0, label: sName, labelPos: 'bottom' }];
      for (let i = 0; i < 5; i++) {
        if (shuf[i].dir === dir) ans = i + 1;
        dots.push({ c: shuf[i].c, r: shuf[i].r, label: labels[i], circleLabel: true });
      }
      return {
        question: `점 ${sName}을 ${dir}으로 $${d}\\text{ cm}$ 이동했을 때의 점을 고르세요.`,
        figure: {
          tool: 'drawPointGridE153H',
          input: { cols, rows, unitLabel: '1 cm', dots }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ans,
        solution: `모눈 한 칸의 크기는 $1\\text{ cm}$이므로 점 ${sName}을 ${dir}으로 $${d}$칸 이동한 점은 ${labels[ans - 1]}이다.`
      };
    }
  });

  // 묶음 2, 6 (문항 3, 10) - 3단계
  T.push({
    id: 'w42902',
    name: '점을 두 방향으로 몇 cm씩 이동한 위치 찾기',
    pages: [3, 10],
    level: 3,
    gen(R) {
      const cols = 8, rows = 8;
      const c0 = R.int(3, 5), r0 = R.int(3, 5);
      const dv = R.int(1, 2), dh = R.int(1, 2);
      const vDir = R.pick(['위쪽', '아래쪽']);
      const hDir = R.pick(['왼쪽', '오른쪽']);
      const dr = vDir === '위쪽' ? -dv : dv;
      const dc = hDir === '왼쪽' ? -dh : dh;

      const pts = [
        { c: c0 + dc, r: r0 + dr, ok: true },
        { c: c0 - dc, r: r0 + dr, ok: false },
        { c: c0 + dc, r: r0 - dr, ok: false },
        { c: c0 - dc, r: r0 - dr, ok: false },
        { c: c0, r: r0 - dr, ok: false }
      ];
      const shuf = R.shuffle(pts);
      const labels = ['①', '②', '③', '④', '⑤'];
      const sName = R.pick(['㉠', '㉡', '㉢']);
      let ans = 1;
      const dots = [{ c: c0, r: r0, label: sName, labelPos: 'bottom' }];
      for (let i = 0; i < 5; i++) {
        if (shuf[i].ok) ans = i + 1;
        dots.push({ c: shuf[i].c, r: shuf[i].r, label: labels[i], circleLabel: true });
      }
      return {
        question: `점 ${sName}을 ${vDir}으로 $${dv}\\text{ cm}$, ${hDir}으로 $${dh}\\text{ cm}$ 이동했을 때의 점을 고르세요.`,
        figure: {
          tool: 'drawPointGridE153H',
          input: { cols, rows, unitLabel: '1 cm', dots }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ans,
        solution: `모눈 한 칸의 크기는 $1\\text{ cm}$이므로 점 ${sName}을 ${vDir}으로 $${dv}$칸, ${hDir}으로 $${dh}$칸 이동한 점은 ${labels[ans - 1]}이다.`
      };
    }
  });

  // 묶음 3 (문항 4, 5) - 3단계
  T.push({
    id: 'w42903',
    name: '점 ㄱ을 점 ㄴ으로 옮기는 방법 (방향과 칸 수)',
    pages: [4, 5],
    level: 3,
    gen(R) {
      const cols = 10, rows = 8;
      const vDir = R.pick(['위쪽', '아래쪽']);
      const hDir = R.pick(['왼쪽', '오른쪽']);
      const dv = R.int(2, 5);
      const dh = R.int(3, 6);
      const r1 = vDir === '위쪽' ? R.int(dv + 1, rows - 1) : R.int(1, rows - 1 - dv);
      const c1 = hDir === '왼쪽' ? R.int(dh + 1, cols - 1) : R.int(1, cols - 1 - dh);
      const r2 = vDir === '위쪽' ? r1 - dv : r1 + dv;
      const c2 = hDir === '왼쪽' ? c1 - dh : c1 + dh;

      const oppH = hDir === '왼쪽' ? '오른쪽' : '왼쪽';
      const correct = `㉠ ${hDir}, ㉡ $${dh}$`;
      const wrongs = [
        `㉠ ${oppH}, ㉡ $${dh}$`,
        `㉠ ${hDir}, ㉡ $${dv}$`,
        `㉠ ${oppH}, ㉡ $${dv}$`,
        `㉠ ${hDir}, ㉡ $${dh + 1}$`,
        `㉠ ${oppH}, ㉡ $${dh + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `점 ㄱ을 어떻게 이동하면 점 ㄴ의 위치로 옮길 수 있는지 설명하려고 합니다. ㉠, ㉡에 알맞은 말이나 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPointGridE153H',
          input: {
            cols, rows,
            dots: [
              { c: c1, r: r1, label: 'ㄱ', labelPos: 'top' },
              { c: c2, r: r2, label: 'ㄴ', labelPos: 'bottom' }
            ],
            box: `점 ㄱ을 ${vDir}으로 ${dv}칸, ㉠ (왼쪽, 오른쪽)으로 ㉡ 칸 이동합니다.`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `점 ㄱ을 ${vDir}으로 $${dv}$칸, ${hDir}으로 $${dh}$칸 이동하면 점 ㄴ의 위치로 옮길 수 있다.`
      };
    }
  });

  // 묶음 4 (문항 6, 7) - 3단계
  T.push({
    id: 'w42904',
    name: '점을 두 방향으로 몇 칸씩 이동한 점 찾기 (3단계)',
    pages: [6, 7],
    level: 3,
    gen(R) {
      const cols = 10, rows = 8;
      const vDir = R.pick(['위쪽', '아래쪽']);
      const hDir = R.pick(['왼쪽', '오른쪽']);
      const dv = R.int(2, 4);
      const dh = R.int(3, 6);

      const r0 = vDir === '위쪽' ? R.int(dv + 1, rows - 1) : R.int(1, rows - 1 - dv);
      const c0 = hDir === '왼쪽' ? R.int(dh + 1, cols - 1) : R.int(1, cols - 1 - dh);
      const rt = vDir === '위쪽' ? r0 - dv : r0 + dv;
      const ct = hDir === '왼쪽' ? c0 - dh : c0 + dh;

      const dcStep = hDir === '왼쪽' ? 2 : -2;
      const drStep = vDir === '위쪽' ? -2 : 2;
      const rAlt = (rt + drStep >= 1 && rt + drStep <= rows - 1) ? rt + drStep : (vDir === '위쪽' ? rt + 2 : rt - 2);

      const cand = [
        { c: ct, r: rt, ok: true },
        { c: ct + dcStep, r: rt, ok: false },
        { c: ct + dcStep * 2, r: rt, ok: false },
        { c: ct, r: rAlt, ok: false },
        { c: ct + dcStep, r: rAlt, ok: false }
      ];
      cand.sort((a, b) => a.r - b.r || a.c - b.c);

      const labels = ['①', '②', '③', '④', '⑤'];
      let ans = 1;
      const dots = [{ c: c0, r: r0, label: 'ㄱ', labelPos: 'left' }];
      for (let i = 0; i < 5; i++) {
        if (cand[i].ok) ans = i + 1;
        dots.push({ c: cand[i].c, r: cand[i].r, label: labels[i], labelPos: 'top', circleLabel: true });
      }

      return {
        question: `점 ㄱ을 ${vDir}으로 $${dv}$칸 이동하고, ${hDir}으로 $${dh}$칸 이동했을 때의 점을 고르세요.`,
        figure: {
          tool: 'drawPointGridE153H',
          input: { cols, rows, dots }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ans,
        solution: `점 ㄱ을 ${vDir}으로 $${dv}$칸, ${hDir}으로 $${dh}$칸 이동한 점은 ${labels[ans - 1]}이다.`
      };
    }
  });

  // 묶음 5 (문항 8, 9) - 3단계
  T.push({
    id: 'w42905',
    name: '점 ㄱ을 점 ㄴ으로 옮기는 방법 설명 완성하기',
    pages: [8, 9],
    level: 3,
    gen(R) {
      const cols = 8, rows = 7;
      const dh = R.int(2, 5);
      const dv = R.int(2, 4);
      const hDir = R.pick(['오른쪽', '왼쪽']);
      const vDir = R.pick(['아래쪽', '위쪽']);

      const c1 = hDir === '오른쪽' ? R.int(1, cols - 1 - dh) : R.int(dh + 1, cols - 1);
      const r1 = vDir === '아래쪽' ? R.int(1, rows - 1 - dv) : R.int(dv + 1, rows - 1);
      const c2 = hDir === '오른쪽' ? c1 + dh : c1 - dh;
      const r2 = vDir === '아래쪽' ? r1 + dv : r1 - dv;

      const askFirst = R.int(0, 1) === 0;
      const vShort = vDir === '위쪽' ? '위' : '아래';
      const vOppShort = vDir === '위쪽' ? '아래' : '위';
      const hShort = hDir === '오른쪽' ? '오른' : '왼';
      const hOppShort = hDir === '오른쪽' ? '왼' : '오른';

      let boxText, correct, wrongs, sol;
      if (askFirst) {
        boxText = `점을 ${hDir}으로 ㉠ 칸, ㉡ (위, 아래)쪽으로 ㉢ 칸 이동합니다.`;
        correct = `㉠ $${dh}$, ㉡ ${vShort}, ㉢ $${dv}$`;
        wrongs = [
          `㉠ $${dh}$, ㉡ ${vOppShort}, ㉢ $${dv}$`,
          `㉠ $${dv}$, ㉡ ${vShort}, ㉢ $${dh}$`,
          `㉠ $${dv}$, ㉡ ${vOppShort}, ㉢ $${dh}$`,
          `㉠ $${dh + 1}$, ㉡ ${vShort}, ㉢ $${dv}$`,
          `㉠ $${dh}$, ㉡ ${vShort}, ㉢ $${dv + 1}$`
        ];
        sol = `점 ㄱ을 ${hDir}으로 $${dh}$칸, ${vDir}으로 $${dv}$칸 이동하면 점 ㄴ의 위치가 된다.`;
      } else {
        boxText = `점을 ${vDir}으로 ㉠ 칸, ㉡ (왼, 오른)쪽으로 ㉢ 칸 이동합니다.`;
        correct = `㉠ $${dv}$, ㉡ ${hShort}, ㉢ $${dh}$`;
        wrongs = [
          `㉠ $${dv}$, ㉡ ${hOppShort}, ㉢ $${dh}$`,
          `㉠ $${dh}$, ㉡ ${hShort}, ㉢ $${dv}$`,
          `㉠ $${dh}$, ㉡ ${hOppShort}, ㉢ $${dv}$`,
          `㉠ $${dv + 1}$, ㉡ ${hShort}, ㉢ $${dh}$`,
          `㉠ $${dv}$, ㉡ ${hShort}, ㉢ $${dh + 1}$`
        ];
        sol = `점 ㄱ을 ${vDir}으로 $${dv}$칸, ${hDir}으로 $${dh}$칸 이동하면 점 ㄴ의 위치가 된다.`;
      }
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `점 ㄱ을 어떻게 이동하면 점 ㄴ의 위치로 옮길 수 있는지 설명하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수나 말을 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPointGridE153H',
          input: {
            cols, rows,
            dots: [
              { c: c1, r: r1, label: 'ㄱ', labelPos: 'top' },
              { c: c2, r: r2, label: 'ㄴ', labelPos: 'bottom' }
            ],
            box: boxText
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 7 (문항 11, 12) - 2단계
  T.push({
    id: 'w42906',
    name: '이동 전과 이동 후의 점을 보고 움직인 방향과 칸 수 구하기',
    pages: [11, 12],
    level: 2,
    gen(R) {
      const cols = 9, rows = 6;
      const dir = R.pick(['위쪽', '아래쪽', '왼쪽', '오른쪽']);
      const isV = dir === '위쪽' || dir === '아래쪽';
      const d = isV ? R.int(2, 4) : R.int(2, 5);
      let c1, r1, c2, r2;
      if (dir === '위쪽') {
        c1 = R.int(3, 6); c2 = c1;
        r1 = R.int(d + 1, rows - 1); r2 = r1 - d;
      } else if (dir === '아래쪽') {
        c1 = R.int(3, 6); c2 = c1;
        r1 = R.int(1, rows - 1 - d); r2 = r1 + d;
      } else if (dir === '왼쪽') {
        r1 = R.int(2, 4); r2 = r1;
        c1 = R.int(d + 1, cols - 2); c2 = c1 - d;
      } else {
        r1 = R.int(2, 4); r2 = r1;
        c1 = R.int(2, cols - 1 - d); c2 = c1 + d;
      }

      const ptName = R.pick(['ㄱ', 'ㄴ', 'ㄷ']);
      const correct = `㉠ ${dir}, ㉡ $${d}$`;
      const otherDirs = ['위쪽', '아래쪽', '왼쪽', '오른쪽'].filter(x => x !== dir);
      const wrongs = [
        `㉠ ${otherDirs[0]}, ㉡ $${d}$`,
        `㉠ ${otherDirs[1]}, ㉡ $${d}$`,
        `㉠ ${dir}, ㉡ $${d + 1}$`,
        `㉠ ${otherDirs[0]}, ㉡ $${d + 1}$`,
        `㉠ ${otherDirs[2]}, ㉡ $${d}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `점을 어떻게 움직였는지 설명하려고 합니다. ㉠, ㉡에 알맞은 말과 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPointGridE153H',
          input: {
            cols, rows,
            dots: [
              { c: c1, r: r1, label: ptName, labelPos: 'top', tag: '이동 전', tagSide: 'left', tagBg: '#D9F0E9', gray: true },
              { c: c2, r: r2, label: ptName, labelPos: 'top', tag: '이동 후', tagSide: 'left', tagBg: '#AEDDCF' }
            ],
            box: `점 ${ptName}을 ㉠ 으로 ㉡ 칸 이동했습니다.`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `이동 전의 점 ${ptName}에서 이동 후의 점 ${ptName}까지 ${dir}으로 $${d}$칸 이동했다.`
      };
    }
  });

  // 묶음 8 (문항 13, 14, 15, 16, 17, 18) - 2단계
  T.push({
    id: 'w42907',
    name: '점을 두 방향으로 몇 칸씩 이동한 점 찾기 (2단계)',
    pages: [13, 14, 15, 16, 17, 18],
    level: 2,
    gen(R) {
      const cols = 10, rows = 8;
      const vDir = R.pick(['위쪽', '아래쪽']);
      const hDir = R.pick(['왼쪽', '오른쪽']);
      const dv = R.int(1, 4);
      const dh = R.int(3, 6);
      const vFirst = R.int(0, 1) === 0;

      const r0 = vDir === '위쪽' ? R.int(dv + 1, rows - 1) : R.int(1, rows - 1 - dv);
      const c0 = hDir === '왼쪽' ? R.int(dh + 1, cols - 1) : R.int(1, cols - 1 - dh);
      const rt = vDir === '위쪽' ? r0 - dv : r0 + dv;
      const ct = hDir === '왼쪽' ? c0 - dh : c0 + dh;

      const dcStep = hDir === '왼쪽' ? 2 : -2;
      const drStep = vDir === '위쪽' ? -2 : 2;
      const rAlt = (rt + drStep >= 1 && rt + drStep <= rows - 1) ? rt + drStep : (vDir === '위쪽' ? rt + 2 : rt - 2);

      const cand = [
        { c: ct, r: rt, ok: true },
        { c: ct + dcStep, r: rt, ok: false },
        { c: ct + dcStep * 2, r: rt, ok: false },
        { c: ct, r: rAlt, ok: false },
        { c: ct + dcStep, r: rAlt, ok: false }
      ];
      cand.sort((a, b) => a.r - b.r || a.c - b.c);

      const labels = ['①', '②', '③', '④', '⑤'];
      let ans = 1;
      const dots = [{ c: c0, r: r0, label: 'ㄱ', labelPos: 'left' }];
      for (let i = 0; i < 5; i++) {
        if (cand[i].ok) ans = i + 1;
        dots.push({ c: cand[i].c, r: cand[i].r, label: labels[i], labelPos: 'top', circleLabel: true });
      }

      const qStr = vFirst
        ? `점 ㄱ을 ${vDir}으로 $${dv}$칸 이동하고, ${hDir}으로 $${dh}$칸 이동했을 때의 점을 고르세요.`
        : `점 ㄱ을 ${hDir}으로 $${dh}$칸 이동하고, ${vDir}으로 $${dv}$칸 이동했을 때의 점을 고르세요.`;

      return {
        question: qStr,
        figure: {
          tool: 'drawPointGridE153H',
          input: { cols, rows, dots }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ans,
        solution: `점 ㄱ을 ${vDir}으로 $${dv}$칸, ${hDir}으로 $${dh}$칸 이동한 점은 ${labels[ans - 1]}이다.`
      };
    }
  });

  // 묶음 10 (문항 21, 22) - 4단계
  T.push({
    id: 'w42908',
    name: '점의 이동에 대해 잘못 설명한 사람 찾기',
    pages: [21, 22],
    level: 4,
    gen(R) {
      const cols = 9, rows = 6;
      const hDir = R.pick(['왼쪽', '오른쪽']);
      const vDir = R.pick(['위쪽', '아래쪽']);
      let dh = R.int(3, 6);
      let dv = R.int(2, 4);
      if (dh === dv) dh += 1;

      const c1 = hDir === '왼쪽' ? R.int(dh + 1, cols - 1) : R.int(1, cols - 1 - dh);
      const r1 = vDir === '위쪽' ? R.int(dv + 1, rows - 1) : R.int(1, rows - 1 - dv);
      const c2 = hDir === '왼쪽' ? c1 - dh : c1 + dh;
      const r2 = vDir === '위쪽' ? r1 - dv : r1 + dv;

      const oppH = hDir === '왼쪽' ? '오른쪽' : '왼쪽';
      const oppV = vDir === '위쪽' ? '아래쪽' : '위쪽';

      const names = R.sample(['지수', '연우', '민서', '지호', '선우', '현서', '도윤', '서연', '하준', '지유'], 5);
      const wrongIdx = R.int(0, 4);
      const wrongType = R.int(0, 2);

      let wrongStmt;
      if (wrongType === 0) {
        wrongStmt = `점을 ${hDir}으로 ${dv} cm, ${vDir}으로 ${dh} cm 이동했어.`;
      } else if (wrongType === 1) {
        wrongStmt = `점을 ${oppH}으로 ${dh} cm, ${vDir}으로 ${dv} cm 이동했어.`;
      } else {
        wrongStmt = `점을 ${hDir}으로 ${dh} cm, ${oppV}으로 ${dv} cm 이동했어.`;
      }

      const rightTemplates = [
        `점을 ${hDir}으로 ${dh} cm, ${vDir}으로 ${dv} cm 이동했어.`,
        `점을 ${vDir}으로 ${dv} cm, ${hDir}으로 ${dh} cm 이동했어.`,
        `${hDir}으로 ${dh}칸, ${vDir}으로 ${dv}칸 움직였어.`,
        `${vDir}으로 ${dv}칸 움직이고, ${hDir}으로 ${dh}칸 움직였어.`
      ];

      const lines = [];
      let rIdx = 0;
      for (let i = 0; i < 5; i++) {
        if (i === wrongIdx) {
          lines.push(`• ${names[i]}: ${wrongStmt}`);
        } else {
          lines.push(`• ${names[i]}: ${rightTemplates[rIdx++]}`);
        }
      }

      return {
        question: `점의 이동에 대해 잘못 설명한 사람을 고르세요.`,
        figure: {
          tool: 'drawPointGridE153H',
          input: {
            cols, rows, unitLabel: '1 cm',
            dots: [
              { c: c1, r: r1, tag: '이동 전', tagPos: 'top', gray: true },
              { c: c2, r: r2, tag: '이동 후', tagPos: 'top' }
            ],
            box: lines
          }
        },
        choices: names,
        answer: wrongIdx + 1,
        solution: `모눈 한 칸은 $1\\text{ cm}$이고, 점을 ${hDir}으로 $${dh}\\text{ cm}$($${dh}$칸), ${vDir}으로 $${dv}\\text{ cm}$($${dv}$칸) 이동했으므로 잘못 설명한 사람은 ${names[wrongIdx]}이다.`
      };
    }
  });

  // 묶음 11, 15, 16(문항 30) (문항 23, 24, 29, 30) - 2단계
  T.push({
    id: 'w42909',
    name: '모눈종이 위의 조각 도형을 밀었을 때의 도형 찾기',
    pages: [23, 24, 29, 30],
    level: 2,
    gen(R) {
      const shapes = [
        [[0,0],[0,1],[0,2],[0,3],[0,4],[1,4],[2,4],[2,3],[2,2],[2,1],[3,1],[4,1],[4,2],[4,3],[4,4],[5,4]],
        [[4,0],[4,1],[2,1],[3,1],[4,2],[2,2],[0,1],[0,2],[0,3],[0,4],[1,3],[2,3]],
        [[3,1],[4,1],[2,2],[3,2],[4,2],[1,3],[2,3],[3,3],[1,4],[2,4]],
        [[1,0],[1,1],[1,2],[1,3],[1,4],[2,0],[3,0],[2,2],[3,2],[2,4],[3,4],[4,4]],
        [[1,1],[2,1],[3,1],[1,2],[1,3],[2,3],[3,3],[3,4],[4,4]]
      ];
      const base = R.pick(shapes.filter(asym(true)));
      const rot0 = R.pick([0, 90, 180, 270]);
      const flip0 = R.int(0, 1) === 1;
      let s0 = rotCells(base, 6, 6, rot0);
      if (flip0) s0 = flipCells(s0, 6, 6, 'h');

      const dirInfo = R.pick([
        { name: '아래쪽', arrow: 'down' },
        { name: '위쪽', arrow: 'up' },
        { name: '오른쪽', arrow: 'right' },
        { name: '왼쪽', arrow: 'left' }
      ]);

      const cands = [
        s0,
        rotCells(s0, 6, 6, 90),
        rotCells(s0, 6, 6, 180),
        rotCells(s0, 6, 6, 270),
        flipCells(s0, 6, 6, 'h'),
        flipCells(s0, 6, 6, 'v'),
        rotCells(flipCells(s0, 6, 6, 'h'), 6, 6, 90)
      ];

      const k0 = cellsKey(s0);
      const seen = new Set([k0]);
      const distractors = [];
      for (let i = 1; i < cands.length; i++) {
        const k = cellsKey(cands[i]);
        if (!seen.has(k)) {
          seen.add(k);
          distractors.push(cands[i]);
        }
        if (distractors.length === 4) break;
      }

      const ansIdx = R.int(0, 4);
      const chList = R.shuffle(distractors);
      chList.splice(ansIdx, 0, s0);

      const promptArr = [{ cols: 6, rows: 6, gray: true, solid: true, cells: s0 }];
      return {
        question: `도형을 ${dirInfo.name}으로 밀었을 때의 도형을 고르세요.`,
        figure: {
          tool: 'drawGridShapeE153H',
          input: {
            mode: 'promptAndChoices',
            prompt: promptArr,
            choices: chList.map(cells => ({ cols: 6, rows: 6, gray: true, solid: true, cells }))
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx + 1,
        solution: `도형을 어느 방향으로 밀어도 도형의 모양과 방향은 변하지 않으므로 정답은 ${['①', '②', '③', '④', '⑤'][ansIdx]}이다.`
      };
    }
  });

  // 묶음 12, 13 (문항 25, 26, 27) - 3단계
  T.push({
    id: 'w42910',
    name: '모눈종이 위의 다각형을 밀었을 때의 도형 찾기',
    pages: [25, 26, 27],
    level: 3,
    gen(R) {
      const basePolys = [
        [[1,0],[3,0],[3,3],[6,5],[6,6],[1,6]],
        [[1,1],[6,1],[5,6]],
        [[1,0],[5,6],[0,3]],
        [[1,1],[4,1],[5,4],[2,5],[1,3]],
        [[1,1],[5,1],[5,3],[3,3],[3,5],[1,5]],
        [[2,1],[5,2],[4,5],[1,5]]
      ];
      const base = R.pick(basePolys.filter(asym(false)));
      const rot0 = R.pick([0, 90, 180, 270]);
      let p0 = rotPts(base, 6, 6, rot0);
      if (R.int(0, 1) === 1) p0 = flipPts(p0, 6, 6, 'h');

      const dirInfo = R.pick([
        { name: '오른쪽', dir: 'R' },
        { name: '왼쪽', dir: 'L' },
        { name: '위쪽', dir: 'U' },
        { name: '아래쪽', dir: 'D' }
      ]);

      const cands = [
        p0,
        rotPts(p0, 6, 6, 90),
        rotPts(p0, 6, 6, 180),
        rotPts(p0, 6, 6, 270),
        flipPts(p0, 6, 6, 'h'),
        flipPts(p0, 6, 6, 'v'),
        rotPts(flipPts(p0, 6, 6, 'h'), 6, 6, 90)
      ];

      const k0 = ptsKey(p0);
      const seen = new Set([k0]);
      const distractors = [];
      for (let i = 1; i < cands.length; i++) {
        const k = ptsKey(cands[i]);
        if (!seen.has(k)) {
          seen.add(k);
          distractors.push(cands[i]);
        }
        if (distractors.length === 4) break;
      }

      const ansIdx = R.int(0, 4);
      const chList = R.shuffle(distractors);
      chList.splice(ansIdx, 0, p0);
      const fillCol = R.pick(['초록', '파랑', '노랑', '주황']);

      return {
        question: `도형을 ${dirInfo.name}으로 밀었을 때의 도형을 고르세요.`,
        figure: {
          tool: 'drawGridMoveE154H',
          input: {
            prompt: { cols: 6, rows: 6, polys: [{ pts: p0, fill: fillCol }] },
            op: { type: 'arrow', dir: dirInfo.dir },
            prompt2: { cols: 6, rows: 6 },
            choices: chList.map(pts => ({ cols: 6, rows: 6, polys: [{ pts, fill: fillCol }] }))
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx + 1,
        solution: `도형을 밀면 위치만 바뀌고 모양은 변하지 않으므로 정답은 ${['①', '②', '③', '④', '⑤'][ansIdx]}이다.`
      };
    }
  });

  // 묶음 14 (문항 28) - 2단계
  T.push({
    id: 'w42911',
    name: '글자·숫자 카드를 밀었을 때의 모양 찾기',
    pages: [28],
    level: 2,
    gen(R) {
      const chars = ['F', 'G', 'J', 'P', 'Q', 'R', '4', '7'];
      const chText = R.pick(chars);
      const dir = R.pick(['위쪽', '아래쪽', '왼쪽', '오른쪽']);

      const allOpts = [
        { text: chText, ok: true },
        { text: chText, rot: 90, ok: false },
        { text: chText, rot: 180, ok: false },
        { text: chText, rot: 270, ok: false },
        { text: chText, flipH: true, ok: false }
      ];
      const shuf = R.shuffle(allOpts);
      let ans = 1;
      for (let i = 0; i < 5; i++) {
        if (shuf[i].ok) ans = i + 1;
      }

      return {
        question: `도형을 ${dir}으로 밀었을 때의 도형을 고르세요.`,
        figure: {
          tool: 'drawCardTransformE153H',
          input: {
            mode: 'cardChoices',
            card: { text: chText },
            choices: shuf
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ans,
        solution: `도형을 ${dir}으로 밀어도 모양은 처음과 같으므로 정답은 ${['①', '②', '③', '④', '⑤'][ans - 1]}이다.`
      };
    }
  });

  // 묶음 16 (문항 31, 32) - 2단계
  T.push({
    id: 'w42912',
    name: '모양 카드를 뒤집었을 때의 도형 찾기',
    pages: [31, 32],
    level: 2,
    gen(R) {
      const chars = ['F', 'G', 'J', 'P', 'Q', 'R', '4', '7'];
      const chText = R.pick(chars);
      const dirInfo = R.pick([
        { name: '위쪽', type: 'flipV' },
        { name: '아래쪽', type: 'flipV' },
        { name: '왼쪽', type: 'flipH' },
        { name: '오른쪽', type: 'flipH' }
      ]);

      const allOpts = [
        { text: chText, type: 'id' },
        { text: chText, flipH: true, type: 'flipH' },
        { text: chText, flipV: true, type: 'flipV' },
        { text: chText, rot: 90, type: 'rot90' },
        { text: chText, rot: 270, type: 'rot270' }
      ];
      const shuf = R.shuffle(allOpts);
      let ans = 1;
      for (let i = 0; i < 5; i++) {
        if (shuf[i].type === dirInfo.type) ans = i + 1;
      }

      const oppPart = (dirInfo.name === '위쪽' || dirInfo.name === '아래쪽') ? '위아래가' : '왼쪽과 오른쪽이';

      return {
        question: `도형을 ${dirInfo.name}으로 뒤집었을 때의 도형을 고르세요.`,
        figure: {
          tool: 'drawCardTransformE153H',
          input: {
            mode: 'cardChoices',
            card: { text: chText },
            choices: shuf
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ans,
        solution: `도형을 ${dirInfo.name}으로 뒤집으면 도형의 ${oppPart} 서로 바뀌므로 정답은 ${['①', '②', '③', '④', '⑤'][ans - 1]}이다.`
      };
    }
  });

  // 묶음 17 (문항 33, 34) - 3단계
  T.push({
    id: 'w42913',
    name: '밀었을 때의 도형을 보고 처음 도형 찾기',
    pages: [33, 34],
    level: 3,
    gen(R) {
      const basePolys = [
        [[1,3],[3,1],[5,3],[5,5],[4,5],[4,4],[2,4],[2,5],[1,5]],
        [[1,5],[3,1],[5,5],[4,5],[3,4],[2,5]],
        [[1,2],[5,2],[5,4],[3,5],[1,4]],
        [[2,1],[4,1],[5,4],[4,5],[2,5],[1,4]],
        [[1,1],[4,1],[5,3],[3,5],[1,3]]
      ];
      const base = R.pick(basePolys.filter(asym(false)));
      const rot0 = R.pick([0, 90, 180, 270]);
      const p0 = rotPts(base, 6, 6, rot0);

      const dirInfo = R.pick([
        { name: '왼쪽', dir: 'L', qPrefix: '오른쪽 도형을 왼쪽으로' },
        { name: '오른쪽', dir: 'R', qPrefix: '왼쪽 도형을 오른쪽으로' },
        { name: '위쪽', dir: 'U', qPrefix: '아래쪽 도형을 위쪽으로' },
        { name: '아래쪽', dir: 'D', qPrefix: '위쪽 도형을 아래쪽으로' }
      ]);

      const cands = [
        p0,
        rotPts(p0, 6, 6, 90),
        rotPts(p0, 6, 6, 180),
        rotPts(p0, 6, 6, 270),
        flipPts(rotPts(p0, 6, 6, 90), 6, 6, 'h'),
        [[1,1],[5,1],[5,5],[1,5]]
      ];

      const k0 = ptsKey(p0);
      const seen = new Set([k0]);
      const distractors = [];
      for (let i = 1; i < cands.length; i++) {
        const k = ptsKey(cands[i]);
        if (!seen.has(k)) {
          seen.add(k);
          distractors.push(cands[i]);
        }
        if (distractors.length === 4) break;
      }

      const ansIdx = R.int(0, 4);
      const chList = R.shuffle(distractors);
      chList.splice(ansIdx, 0, p0);
      const fillCol = R.pick(['초록', '파랑', '노랑', '주황']);

      const isRevPrompt = (dirInfo.dir === 'L' || dirInfo.dir === 'U');
      const prompt1 = isRevPrompt
        ? { cols: 6, rows: 6, polys: [{ pts: p0, fill: fillCol }] }
        : { cols: 6, rows: 6 };
      const prompt2 = isRevPrompt
        ? { cols: 6, rows: 6 }
        : { cols: 6, rows: 6, polys: [{ pts: p0, fill: fillCol }] };

      return {
        question: `${dirInfo.qPrefix} 밀었을 때의 도형을 그린 것입니다. 처음 도형을 바르게 그린 것을 고르세요.`,
        figure: {
          tool: 'drawGridMoveE154H',
          input: {
            prompt: prompt1,
            op: { type: 'arrow', dir: dirInfo.dir },
            prompt2: prompt2,
            choices: chList.map(pts => ({ cols: 6, rows: 6, polys: [{ pts, fill: fillCol }] }))
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx + 1,
        solution: `도형을 밀어도 모양은 변하지 않으므로 처음 도형도 밀었을 때의 도형과 모양이 같은 ${['①', '②', '③', '④', '⑤'][ansIdx]}이다.`
      };
    }
  });

  // 묶음 18 (문항 35, 36) - 4단계
  T.push({
    id: 'w42914',
    name: '조각을 오른쪽으로 몇 cm 밀어야 정사각형 모양이 완성되는지 구하기',
    pages: [35, 36],
    level: 4,
    gen(R) {
      const cols = 12, rows = 4;
      const frameC = R.int(5, 8);
      const pieceC = R.int(0, frameC - 3);
      const templates = [
        {
          holeType: 'TL',
          piece: [[0,1],[1,1],[0,2],[0,3]],
          blocks: [
            { color: '노랑', cells: [[0,0],[1,0],[2,0],[2,1]] },
            { color: '초록', cells: [[3,0],[3,1],[3,2]] },
            { color: '보라', cells: [[2,2],[1,2],[1,3],[2,3],[3,3]] }
          ]
        },
        {
          holeType: 'BL',
          piece: [[0,0],[0,1],[0,2],[1,2]],
          blocks: [
            { color: '주황', cells: [[0,3],[1,3],[2,3],[2,2]] },
            { color: '초록', cells: [[3,3],[3,2],[3,1]] },
            { color: '파랑', cells: [[1,0],[2,0],[3,0],[1,1],[2,1]] }
          ]
        },
        {
          holeType: 'TL2',
          piece: [[0,0],[1,0],[2,0],[0,1]],
          blocks: [
            { color: '분홍', cells: [[3,0],[3,1],[3,2],[2,1]] },
            { color: '노랑', cells: [[0,2],[0,3],[1,2],[1,1]] },
            { color: '초록', cells: [[1,3],[2,3],[3,3],[2,2]] }
          ]
        }
      ];
      const tpl = R.pick(templates);
      const shift = frameC - pieceC;
      const pName = R.pick(['가', '나', '다']);

      const blocks = [
        {
          color: '파랑',
          label: pName,
                    cells: tpl.piece.map(([dc, dr]) => [pieceC + dc, dr])
        },
        ...tpl.blocks.map(b => ({
          color: b.color,
          cells: b.cells.map(([dc, dr]) => [frameC + dc, dr])
        }))
      ];
      
      return {
        question: `그림을 보고 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawPointGridE153H',
          input: {
            cols, rows, unitLabel: '1 cm',
            frame: { c: frameC, r: 0, w: 4, h: 4 },
            blocks,
            box: `${pName} 조각을 오른쪽으로 □ cm만큼 밀면 정사각형 모양이 완성됩니다.`
          }
        },
        answer: shift,
        solution: `모눈 한 칸의 크기는 $1\\text{ cm}$이고, ${pName} 조각을 오른쪽으로 $${shift}$칸 밀면 정사각형 모양이 완성되므로 $${shift}\\text{ cm}$만큼 밀어야 한다.`
      };
    }
  });

  // 묶음 19, 21 (문항 37, 39) - 3단계(37) & 2단계(39)
  function makeFlipPolyGen(id, pages, level) {
    return {
      id,
      name: `모눈종이 위의 다각형을 뒤집었을 때의 도형 찾기 (${level}단계)`,
      pages,
      level,
      gen(R) {
        const basePolys = [
          [[1,1],[5,1],[5,5],[3,5],[1,3]],
          [[1,1],[4,1],[5,3],[5,5],[1,5]],
          [[2,1],[5,1],[5,5],[1,5],[1,3]],
          [[1,1],[5,1],[5,4],[2,5],[1,3]],
          [[1,2],[4,1],[5,5],[1,5]]
        ];
        const base = R.pick(basePolys.filter(asym(false)));
        const rot0 = R.pick([0, 90, 180, 270]);
        const p0 = rotPts(base, 6, 6, rot0);

        const dirInfo = R.pick([
          { name: '오른쪽', axis: 'h' },
          { name: '왼쪽', axis: 'h' },
          { name: '위쪽', axis: 'v' },
          { name: '아래쪽', axis: 'v' }
        ]);

        const ansPts = flipPts(p0, 6, 6, dirInfo.axis);
        const cands = [
          ansPts,
          p0,
          flipPts(p0, 6, 6, dirInfo.axis === 'h' ? 'v' : 'h'),
          rotPts(p0, 6, 6, 90),
          rotPts(p0, 6, 6, 180),
          rotPts(p0, 6, 6, 270),
          rotPts(ansPts, 6, 6, 90)
        ];

        const kAns = ptsKey(ansPts);
        const seen = new Set([kAns]);
        const distractors = [];
        for (let i = 1; i < cands.length; i++) {
          const k = ptsKey(cands[i]);
          if (!seen.has(k)) {
            seen.add(k);
            distractors.push(cands[i]);
          }
          if (distractors.length === 4) break;
        }

        const ansIdx = R.int(0, 4);
        const chList = R.shuffle(distractors);
        chList.splice(ansIdx, 0, ansPts);
        const fillCol = R.pick(['초록', '파랑', '노랑', '주황']);
        const oppStr = dirInfo.axis === 'h' ? '왼쪽과 오른쪽이' : '위아래가';

        return {
          question: `도형을 ${dirInfo.name}으로 뒤집었을 때의 도형을 고르세요.`,
          figure: {
            tool: 'drawGridMoveE154H',
            input: {
              prompt: { cols: 6, rows: 6, polys: [{ pts: p0, fill: fillCol }] },
              choices: chList.map(pts => ({ cols: 6, rows: 6, polys: [{ pts, fill: fillCol }] }))
            }
          },
          choices: ['①', '②', '③', '④', '⑤'],
          answer: ansIdx + 1,
          solution: `도형을 ${dirInfo.name}으로 뒤집으면 도형의 ${oppStr} 서로 바뀌므로 정답은 ${['①', '②', '③', '④', '⑤'][ansIdx]}이다.`
        };
      }
    };
  }

  T.push(makeFlipPolyGen('w42915', [37], 3));
  T.push(makeFlipPolyGen('w42916', [39], 2));

  // 묶음 20, 23(문항 41) (문항 38, 41) - 2단계
  T.push({
    id: 'w42917',
    name: '모눈종이 위의 조각 도형을 뒤집었을 때의 도형 찾기',
    pages: [38, 41],
    level: 2,
    gen(R) {
      const shapes = [
        [[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[4,2],[4,3],[4,4]],
        [[1,0],[2,0],[3,0],[2,1],[2,2],[3,2],[4,2],[2,3],[2,4],[2,5],[3,5]],
        [[1,1],[2,1],[3,1],[1,2],[1,3],[2,3],[1,4],[1,5],[2,5],[3,5],[4,5]],
        [[1,1],[1,2],[1,3],[1,4],[2,4],[3,4],[4,4],[2,2],[3,2]],
        [[2,1],[3,1],[4,1],[4,2],[4,3],[3,3],[2,3],[4,4]]
      ];
      const base = R.pick(shapes.filter(asym(true)));
      const rot0 = R.pick([0, 90, 180, 270]);
      const s0 = rotCells(base, 6, 6, rot0);

      const dirInfo = R.pick([
        { name: '왼쪽', axis: 'h' },
        { name: '오른쪽', axis: 'h' },
        { name: '위쪽', axis: 'v' },
        { name: '아래쪽', axis: 'v' }
      ]);

      const ansCells = flipCells(s0, 6, 6, dirInfo.axis);
      const cands = [
        ansCells,
        s0,
        flipCells(s0, 6, 6, dirInfo.axis === 'h' ? 'v' : 'h'),
        rotCells(s0, 6, 6, 90),
        rotCells(s0, 6, 6, 180),
        rotCells(s0, 6, 6, 270),
        rotCells(ansCells, 6, 6, 90)
      ];

      const kAns = cellsKey(ansCells);
      const seen = new Set([kAns]);
      const distractors = [];
      for (let i = 1; i < cands.length; i++) {
        const k = cellsKey(cands[i]);
        if (!seen.has(k)) {
          seen.add(k);
          distractors.push(cands[i]);
        }
        if (distractors.length === 4) break;
      }

      const ansIdx = R.int(0, 4);
      const chList = R.shuffle(distractors);
      chList.splice(ansIdx, 0, ansCells);
      const oppStr = dirInfo.axis === 'h' ? '왼쪽과 오른쪽이' : '위아래가';

      return {
        question: `도형을 ${dirInfo.name}으로 뒤집었을 때의 도형을 고르세요.`,
        figure: {
          tool: 'drawGridShapeE153H',
          input: {
            mode: 'promptAndChoices',
            prompt: [{ cols: 6, rows: 6, gray: true, solid: true, cells: s0 }],
            choices: chList.map(cells => ({ cols: 6, rows: 6, gray: true, solid: true, cells }))
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx + 1,
        solution: `도형을 ${dirInfo.name}으로 뒤집으면 도형의 ${oppStr} 서로 바뀌므로 정답은 ${['①', '②', '③', '④', '⑤'][ansIdx]}이다.`
      };
    }
  });

  // 묶음 22 (문항 40) - 3단계
  T.push({
    id: 'w42918',
    name: '보기의 도형을 뒤집었을 때의 도형 기호 찾기',
    pages: [40],
    level: 3,
    gen(R) {
      const basePolys = [
        [[2,1],[3,1],[3,2],[4,2],[4,3],[3,3],[3,4],[5,4],[5,5],[1,5],[1,4],[2,4]],
        [[1,1],[4,1],[4,2],[2,2],[2,3],[3,3],[3,4],[5,4],[5,5],[1,5]],
        [[2,1],[5,1],[5,2],[3,2],[3,4],[4,4],[4,5],[1,5],[1,3],[2,3]],
        [[1,1],[3,1],[3,3],[5,3],[5,5],[2,5],[2,4],[1,4]]
      ];
      const base = R.pick(basePolys.filter(asym(false)));
      const rot0 = R.pick([0, 90, 180, 270]);
      const p0 = rotPts(base, 6, 6, rot0);

      const dirInfo = R.pick([
        { name: '왼쪽', axis: 'h' },
        { name: '오른쪽', axis: 'h' },
        { name: '위쪽', axis: 'v' },
        { name: '아래쪽', axis: 'v' }
      ]);

      const ansPts = flipPts(p0, 6, 6, dirInfo.axis);
      const cands = [
        ansPts,
        p0,
        flipPts(p0, 6, 6, dirInfo.axis === 'h' ? 'v' : 'h'),
        rotPts(p0, 6, 6, 90),
        rotPts(p0, 6, 6, 180),
        rotPts(p0, 6, 6, 270),
        rotPts(ansPts, 6, 6, 90)
      ];

      const kAns = ptsKey(ansPts);
      const seen = new Set([kAns]);
      const distractors = [];
      for (let i = 1; i < cands.length; i++) {
        const k = ptsKey(cands[i]);
        if (!seen.has(k)) {
          seen.add(k);
          distractors.push(cands[i]);
        }
        if (distractors.length === 4) break;
      }

      const labels = ['가', '나', '다', '라', '마'];
      const ansIdx = R.int(0, 4);
      const chPts = R.shuffle(distractors);
      chPts.splice(ansIdx, 0, ansPts);

      const ansLabel = labels[ansIdx];
      const ch = { choices: labels, answer: ansIdx + 1 };
      const oppStr = dirInfo.axis === 'h' ? '왼쪽과 오른쪽이' : '위아래가';

      return {
        question: `<보기>의 도형을 ${dirInfo.name}으로 뒤집었을 때의 도형을 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawGridTransE165H',
          input: {
            mode: 'gridPromptChoices',
            prompt: { cols: 6, rows: 6, polys: [{ pts: p0, fill: 'none', stroke: '#1B3A5B' }] },
            choiceLabels: labels,
            cols: 3,
            choices: chPts.map(pts => ({ cols: 6, rows: 6, polys: [{ pts, fill: 'none', stroke: '#1B3A5B' }] }))
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `<보기>의 도형을 ${dirInfo.name}으로 뒤집으면 도형의 ${oppStr} 서로 바뀌므로 알맞은 도형은 ${ansLabel}이다.`
      };
    }
  });

  // 묶음 23 (문항 42) - 2단계
  T.push({
    id: 'w42919',
    name: '가 도형을 뒤집었을 때의 도형 기호 찾기',
    pages: [42],
    level: 2,
    gen(R) {
      const basePolys = [
        [[3,0],[4,0],[4,4],[1,3],[1,2]],
        [[1,0],[3,0],[4,2],[4,4],[1,4]],
        [[0,1],[3,0],[4,4],[0,4]],
        [[1,0],[4,1],[4,4],[0,4],[0,2]],
        [[0,0],[4,0],[4,2],[2,4],[0,3]]
      ];
      const base = R.pick(basePolys.filter(asym(false)));
      const rot0 = R.pick([0, 90, 180, 270]);
      const pGa = rotPts(base, 4, 4, rot0);

      const dirInfo = R.pick([
        { name: '아래쪽', axis: 'v' },
        { name: '위쪽', axis: 'v' },
        { name: '왼쪽', axis: 'h' },
        { name: '오른쪽', axis: 'h' }
      ]);

      const ansPts = flipPts(pGa, 4, 4, dirInfo.axis);
      const cands = [
        ansPts,
        flipPts(pGa, 4, 4, dirInfo.axis === 'h' ? 'v' : 'h'),
        rotPts(pGa, 4, 4, 90),
        rotPts(pGa, 4, 4, 180),
        rotPts(pGa, 4, 4, 270),
        rotPts(ansPts, 4, 4, 90)
      ];

      const kGa = ptsKey(pGa);
      const kAns = ptsKey(ansPts);
      const seen = new Set([kGa, kAns]);
      const distractors = [];
      for (let i = 1; i < cands.length; i++) {
        const k = ptsKey(cands[i]);
        if (!seen.has(k)) {
          seen.add(k);
          distractors.push(cands[i]);
        }
        if (distractors.length === 4) break;
      }

      const otherLabels = ['나', '다', '라', '마', '바'];
      const ansIdx = R.int(0, 4);
      const otherPts = R.shuffle(distractors).slice(0, 4);
      otherPts.splice(ansIdx, 0, ansPts);
      const ansLabel = otherLabels[ansIdx];
      const fillCol = R.pick(['노랑', '초록', '파랑', '분홍']);
      const items = [{ label: '가', cols: 4, rows: 4, polys: [{ pts: pGa, fill: fillCol }] }]
        .concat(otherPts.map((pts, k) => ({ label: otherLabels[k], cols: 4, rows: 4, polys: [{ pts, fill: fillCol }] })));
      const ch = { choices: otherLabels, answer: ansIdx + 1 };
      const oppStr = dirInfo.axis === 'h' ? '왼쪽과 오른쪽이' : '위아래가';

      return {
        question: `가 도형을 ${dirInfo.name}으로 뒤집었을 때의 도형을 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawGridTransE165H',
          input: {
            mode: 'gridGroup',
            cols: 3,
            items
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `가 도형을 ${dirInfo.name}으로 뒤집으면 도형의 ${oppStr} 서로 바뀌므로 알맞은 도형은 ${ansLabel}이다.`
      };
    }
  });

  return {
    unit: 'w429',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(fixPointGrid(t.gen(H.rng(seed))));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w429',e)}}
