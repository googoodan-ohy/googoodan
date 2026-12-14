// ---- w624
if(!CALLS['w624']){CALLS['w624']=1;try{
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

  // 도우미: 격자에서 1층, 2층, 3층 추출
  function makeLayer(grid, z) {
    return grid.map(row => row.map(v => (v >= z ? 1 : 0)));
  }

  // 도우미: 앞에서 본 모양 (3x3, 아래부터 채움)
  function getFrontView(grid) {
    const rows = grid.length, cols = grid[0].length;
    const maxH = [];
    for (let c = 0; c < cols; c++) {
      let m = 0;
      for (let r = 0; r < rows; r++) if (grid[r][c] > m) m = grid[r][c];
      maxH.push(m);
    }
    const Hmax = 3;
    const res = [];
    for (let z = Hmax; z >= 1; z--) {
      res.push(maxH.map(h => (h >= z ? 1 : 0)));
    }
    return res;
  }

  // 도우미: 옆(오른쪽)에서 본 모양 (3x3, 행이 앞에서 뒤로: 왼쪽이 앞, 오른쪽이 뒤)
  // 초6 표준: 옆(오른쪽)에서 보면 앞쪽(r=rows-1)이 왼쪽 열(c=0), 뒤쪽(r=0)이 오른쪽 열(c=rows-1)
  function getSideView(grid) {
    const rows = grid.length, cols = grid[0].length;
    const maxH = [];
    for (let r = rows - 1; r >= 0; r--) {
      let m = 0;
      for (let c = 0; c < cols; c++) if (grid[r][c] > m) m = grid[r][c];
      maxH.push(m);
    }
    const Hmax = 3;
    const res = [];
    for (let z = Hmax; z >= 1; z--) {
      res.push(maxH.map(h => (h >= z ? 1 : 0)));
    }
    return res;
  }

  function gridEq(a, b) {
    return JSON.stringify(a) === JSON.stringify(b);
  }

  // 묶음 1 (번호 1, 2, 3) - 4단계
  T.push({
    id: 'w62401',
    name: '위에서 본 모양에 수를 써서 쌓기나무 개수 구하기 (1)',
    pages: [1, 2, 3],
    level: 4,
    gen(R) {
      // T자 또는 십자, L자 모양 5칸 위에서 본 모양
      const templates = [
        { pos: [[0,0],[0,1],[0,2],[1,1],[2,1]] },
        { pos: [[0,0],[0,1],[0,2],[1,0],[2,0]] },
        { pos: [[0,0],[0,1],[0,2],[1,2],[2,2]] },
        { pos: [[0,1],[1,0],[1,1],[1,2],[2,1]] },
        { pos: [[0,0],[1,0],[1,1],[1,2],[2,2]] },
        { pos: [[0,2],[1,0],[1,1],[1,2],[2,0]] }
      ];
      const tpl = R.pick(templates);
      // 5칸 높이 정하기 (뒤쪽이나 가운데가 높게 하여 가려지지 않게)
      const h1 = R.int(2, 3);
      const h2 = R.int(2, 3);
      const h3 = R.int(1, 2);
      const h4 = R.int(1, 2);
      const h5 = R.int(1, 2);
      const hs = [h1, h2, h3, h4, h5];

      const grid = [[0,0,0],[0,0,0],[0,0,0]];
      const sideG = [[null,null,null],[null,null,null],[null,null,null]];
      const nums = ['①','②','③','④','⑤'];
      for (let i = 0; i < 5; i++) {
        const [r, c] = tpl.pos[i];
        grid[r][c] = hs[i];
        sideG[r][c] = nums[i];
      }
      // 가림 방지: 앞쪽(r 큰 쪽)이 뒤쪽보다 높지 않게 조정
      for (let c = 0; c < 3; c++) {
        for (let r = 1; r < 3; r++) {
          if (grid[r][c] > 0 && grid[r-1][c] > 0 && grid[r][c] > grid[r-1][c]) {
            const tmp = grid[r][c];
            grid[r][c] = grid[r-1][c];
            grid[r-1][c] = tmp;
          }
        }
      }
      const actualH = tpl.pos.map(([r, c]) => grid[r][c]);
      const sum = actualH.reduce((a, b) => a + b, 0);

      const ansStr = `${actualH[0]}, ${actualH[1]}, ${actualH[2]}, ${actualH[3]}, ${sum}`;
      const wrongs = new Set();
      while (wrongs.size < 5) {
        const w0 = Math.max(1, actualH[0] + R.int(-1, 1));
        const w1 = Math.max(1, actualH[1] + R.int(-1, 1));
        const w2 = Math.max(1, actualH[2] + R.int(-1, 1));
        const w3 = Math.max(1, actualH[3] + R.int(-1, 1));
        const wSum = w0 + w1 + w2 + w3 + actualH[4] + R.int(-1, 1);
        const s = `${w0}, ${w1}, ${w2}, ${w3}, ${wSum}`;
        if (s !== ansStr) wrongs.add(s);
      }

      const { choices, answer } = H.choices(R, ansStr, Array.from(wrongs));
      const question = `사용한 쌓기나무의 개수를 구하려고 합니다. ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n위에서 본 모양에 수를 쓰면 ①에 ㉠개, ②에 ㉡개, ③에 ㉢개, ④에 ㉣개, ⑤에 $${actualH[4]}$개이므로 모두 ㉤개입니다.`;
      const solution = `위에서 본 모양의 각 자리에 쌓인 쌓기나무는 ①에 $${actualH[0]}$개, ②에 $${actualH[1]}$개, ③에 $${actualH[2]}$개, ④에 $${actualH[3]}$개, ⑤에 $${actualH[4]}$개이므로 모두 $${actualH[0]}+${actualH[1]}+${actualH[2]}+${actualH[3]}+${actualH[4]}=${sum}$(개)이다.`;

      return {
        question,
        figure: {
          tool: 'drawCubeStackE216H',
          input: {
            grid,
            arrows: true,
            sideGrid: { title: '위', grid: sideG, arrow: '앞' }
          }
        },
        choices,
        answer,
        solution
      };
    }
  });

  // 묶음 2 (번호 4, 5) - 4단계
  T.push({
    id: 'w62402',
    name: '층별 모양을 보고 위에서 본 모양에 수를 써서 개수 구하기',
    pages: [4, 5],
    level: 4,
    gen(R) {
      const templates = [
        [[0,0],[0,1],[1,0],[1,1],[2,0]],
        [[0,0],[0,1],[0,2],[1,0],[1,2]],
        [[0,1],[0,2],[1,0],[1,1],[2,1]],
        [[0,0],[1,0],[1,1],[2,0],[2,1]],
        [[0,0],[0,1],[1,1],[1,2],[2,1]],
        [[0,0],[0,1],[0,2],[1,1],[2,1]]
      ];
      const pos = R.pick(templates);
      const hs = pos.map(() => R.int(1, 3));
      if (!hs.includes(3)) hs[0] = 3;
      if (!hs.includes(2)) hs[1] = 2;
      if (!hs.includes(1)) hs[2] = 1;
      const shufH = R.shuffle(hs);

      const grid = [[0,0,0],[0,0,0],[0,0,0]];
      const topG = [[null,null,null],[null,null,null],[null,null,null]];
      const kor = ['㉠','㉡','㉢','㉣','㉤'];
      for (let i = 0; i < 5; i++) {
        const [r, c] = pos[i];
        grid[r][c] = shufH[i];
        topG[r][c] = kor[i];
      }

      const l1 = makeLayer(grid, 1);
      const l2 = makeLayer(grid, 2);
      const l3 = makeLayer(grid, 3);
      const sum = shufH.reduce((a, b) => a + b, 0);

      const ansStr = `㉠ ${shufH[0]}, ㉡ ${shufH[1]}, ㉢ ${shufH[2]}, ㉣ ${shufH[3]}, ㉤ ${shufH[4]}, 모두 ${sum}개`;
      const wrongs = new Set();
      while (wrongs.size < 5) {
        const w = shufH.map(v => Math.min(3, Math.max(1, v + R.int(-1, 1))));
        const wSum = w.reduce((a, b) => a + b, 0) + R.int(-1, 1);
        const s = `㉠ ${w[0]}, ㉡ ${w[1]}, ㉢ ${w[2]}, ㉣ ${w[3]}, ㉤ ${w[4]}, 모두 ${wSum}개`;
        if (s !== ansStr) wrongs.add(s);
      }

      const { choices, answer } = H.choices(R, ansStr, Array.from(wrongs));
      const question = `각 층 그림과 위에서 본 그림을 비교해 ㉠~㉤에 알맞은 높이와 쌓기나무의 전체 개수를 바르게 짝 지은 것을 고르세요.`;
      const solution = `1층, 2층, 3층에 놓인 쌓기나무를 겹쳐서 세어 보면 ㉠은 $${shufH[0]}$, ㉡은 $${shufH[1]}$, ㉢은 $${shufH[2]}$, ㉣은 $${shufH[3]}$, ㉤은 $${shufH[4]}$이므로 필요한 쌓기나무는 모두 $${sum}$개이다.`;

      return {
        question,
        figure: {
          tool: 'drawLayerGridE216H',
          input: {
            top: [
              { label: '1층', badge: '층', grid: l1, arrow: '앞' },
              { label: '2층', badge: '층', grid: l2, arrow: '앞' },
              { label: '3층', badge: '층', grid: l3, arrow: '앞' },
              { label: '위', badge: '위', grid: topG, arrow: '앞' }
            ]
          }
        },
        choices,
        answer,
        solution
      };
    }
  });

  // 묶음 3 (번호 6, 7, 8, 9) - 3단계
  T.push({
    id: 'w62403',
    name: '쌓기나무 4개로 만든 서로 같은 모양 찾기',
    pages: [6, 7, 8, 9],
    level: 3,
    gen(R) {
      // 4개짜리 비대칭 모양들
      const shapes = [
        { name: 'L자 2층', h: [[2,1,0],[1,0,0],[0,0,0]], rot1: [[1,2,0],[0,1,0],[0,0,0]], rot2: [[0,1,0],[1,2,0],[0,0,0]], rot3: [[1,0,0],[2,1,0],[0,0,0]] },
        { name: '긴 L자', h: [[1,1,1],[1,0,0],[0,0,0]], rot1: [[1,1,0],[0,1,0],[0,1,0]], rot2: [[0,0,1],[1,1,1],[0,0,0]], rot3: [[1,0,0],[1,0,0],[1,1,0]] },
        { name: '반대 L자', h: [[1,1,1],[0,0,1],[0,0,0]], rot1: [[0,1,0],[0,1,0],[1,1,0]], rot2: [[1,0,0],[1,1,1],[0,0,0]], rot3: [[1,1,0],[1,0,0],[1,0,0]] },
        { name: 'T자', h: [[1,1,1],[0,1,0],[0,0,0]], rot1: [[0,1,0],[1,1,0],[0,1,0]], rot2: [[0,1,0],[1,1,1],[0,0,0]], rot3: [[1,0,0],[1,1,0],[1,0,0]] },
        { name: 'Z자', h: [[1,1,0],[0,1,1],[0,0,0]], rot1: [[0,1,0],[1,1,0],[1,0,0]], rot2: [[0,1,1],[1,1,0],[0,0,0]], rot3: [[1,0,0],[1,1,0],[0,1,0]] },
        { name: '높은 1열', h: [[2,1,1],[0,0,0],[0,0,0]], rot1: [[2,0,0],[1,0,0],[1,0,0]], rot2: [[1,1,2],[0,0,0],[0,0,0]], rot3: [[1,0,0],[1,0,0],[2,0,0]] }
      ];

      // 3차원으로 돌려서 같아지는 모양(L자·반대 L자·높은 1열 등)이 오답에 섞이지 않게 거름 (검증 병렬 B)
      const vox = h => { const o = []; h.forEach((r, i) => r.forEach((v, j) => { for (let k = 0; k < v; k++) o.push([i, j, k]); })); return o; };
      const rotsF = [p => [p[0], p[1], p[2]], p => [p[0], -p[2], p[1]], p => [p[0], -p[1], -p[2]], p => [p[0], p[2], -p[1]]];
      const rotsA = [p => [p[0], p[1], p[2]], p => [p[1], -p[0], p[2]], p => [-p[0], -p[1], p[2]], p => [-p[1], p[0], p[2]], p => [p[2], p[1], -p[0]], p => [-p[2], p[1], p[0]]];
      const canon = pts => { const o = new Set(); for (const a of rotsA) for (const b of rotsF) { const q = pts.map(x => b(a(x))); const mn = [0, 1, 2].map(k => Math.min(...q.map(x => x[k]))); o.add(q.map(x => x.map((v, k) => v - mn[k]).join(',')).sort().join('|')); } return o; };
      const congruent = (a, b) => { const cb = canon(vox(b)); for (const x of canon(vox(a))) if (cb.has(x)) return true; return false; };
      let picked;
      do { picked = R.sample(shapes, 4); } while (picked.slice(1).some(p => congruent(p.h, picked[0].h)));
      const target = picked[0];
      const rotKey = R.pick(['rot1', 'rot2', 'rot3']);
      const targetRot = target[rotKey];

      const cands = [
        { h: targetRot, isAns: true },
        { h: picked[1].h, isAns: false },
        { h: picked[2].h, isAns: false },
        { h: picked[3].h, isAns: false }
      ];
      const shuf = R.shuffle(cands);
      const labels = ['가', '나', '다', '라'];
      let ansLabel = '가';
      const chFig = shuf.map((item, idx) => {
        if (item.isAns) ansLabel = labels[idx];
        return { label: labels[idx], type: 'stack', heights: item.h };
      });

      const { choices, answer } = H.choices(R, ansLabel, ['가', '나', '다', '라', '없음'].filter(x => x !== ansLabel));
      const question = `쌓기나무 $4$개로 만든 모양입니다. 왼쪽 모양을 돌렸을 때 서로 같은 모양을 찾아 기호를 고르세요.`;
      const solution = `주어진 모양을 돌렸을 때 겹쳐지는 같은 모양은 ${ansLabel}이다.`;

      return {
        question,
        figure: {
          tool: 'drawCube3DE219H',
          input: {
            mode: 'single',
            left: { heights: target.h },
            choices: chFig
          }
        },
        choices,
        answer,
        solution
      };
    }
  });

  // 묶음 4 - 유형 1: 만들 수 있는 모양 고르기 (번호 10, 11, 12) - 4단계
  T.push({
    id: 'w62404',
    name: '쌓기나무 1개를 더 붙여서 만들 수 있는 모양 모두 찾기',
    pages: [10, 11, 12],
    level: 4,
    gen(R) {
      // 기본 4개 모양과 거기에 1개를 더 붙인 모양(2개), 붙여서 만들 수 없는 5개 모양(2개)
      const basePool = [
        {
          base: [[1,1,0],[1,1,0],[0,0,0]], // 2x2 정사각형 1층
          valid: [
            [[2,1,0],[1,1,0],[0,0,0]],
            [[1,2,0],[1,1,0],[0,0,0]],
            [[1,1,1],[1,1,0],[0,0,0]],
            [[1,1,0],[1,1,1],[0,0,0]]
          ],
          invalid: [
            [[2,0,0],[1,1,1],[0,0,0]],
            [[1,1,1],[1,0,1],[0,0,0]],
            [[2,2,0],[1,0,0],[0,0,0]],
            [[1,0,0],[1,2,1],[0,0,0]]
          ]
        },
        {
          base: [[1,1,1],[1,0,0],[0,0,0]], // L자 4개
          valid: [
            [[2,1,1],[1,0,0],[0,0,0]],
            [[1,1,1],[2,0,0],[0,0,0]],
            [[1,1,1],[1,1,0],[0,0,0]],
            [[1,1,1],[1,0,1],[0,0,0]]
          ],
          invalid: [
            [[2,2,0],[1,0,0],[0,0,0]],
            [[2,1,0],[1,1,0],[0,0,0]],
            [[1,2,0],[0,1,1],[0,0,0]],
            [[3,1,0],[1,0,0],[0,0,0]]
          ]
        },
        {
          base: [[2,1,0],[1,0,0],[0,0,0]], // 코너 2층 4개
          valid: [
            [[2,1,0],[1,1,0],[0,0,0]],
            [[2,2,0],[1,0,0],[0,0,0]],
            [[3,1,0],[1,0,0],[0,0,0]],
            [[2,1,1],[1,0,0],[0,0,0]]
          ],
          invalid: [
            [[1,1,1],[1,1,0],[0,0,0]],
            [[1,2,1],[0,1,0],[0,0,0]],
            [[1,1,0],[1,1,1],[0,0,0]],
            [[2,0,1],[1,1,0],[0,0,0]]
          ]
        }
      ];

      const p = R.pick(basePool);
      const val2 = R.sample(p.valid, 2);
      const inv2 = R.sample(p.invalid, 2);
      const items = R.shuffle([
        { h: val2[0], ok: true },
        { h: val2[1], ok: true },
        { h: inv2[0], ok: false },
        { h: inv2[1], ok: false }
      ]);

      const labels = ['가', '나', '다', '라'];
      const ansList = [];
      const figChoices = items.map((it, idx) => {
        if (it.ok) ansList.push(labels[idx]);
        return { label: labels[idx], type: 'stack', heights: it.h };
      });
      const ansStr = ansList.join(', ');
      const allPairs = ['가, 나', '가, 다', '가, 라', '나, 다', '나, 라', '다, 라'];
      const wrongs = allPairs.filter(x => x !== ansStr);

      const { choices, answer } = H.choices(R, ansStr, wrongs);
      const question = `왼쪽 모양에 쌓기나무 $1$개를 더 붙여서 만들 수 있는 모양을 모두 찾아 바르게 짝 지은 것을 고르세요.`;
      const solution = `주어진 모양에 쌓기나무 $1$개를 위나 옆에 더 붙여서 만들 수 있는 모양은 ${ansStr}이다.`;

      return {
        question,
        figure: {
          tool: 'drawCube3DE219H',
          input: {
            mode: 'single',
            left: { heights: p.base },
            choices: figChoices
          }
        },
        choices,
        answer,
        solution
      };
    }
  });

  // 묶음 4 - 유형 2: 만들 수 없는 모양 고르기 (번호 13) - 4단계
  T.push({
    id: 'w62405',
    name: '쌓기나무 1개를 더 붙여서 만들 수 없는 모양 찾기',
    pages: [13],
    level: 4,
    gen(R) {
      const basePool = [
        {
          base: [[2,1,0],[1,0,0],[0,0,0]],
          valid: [
            [[2,1,0],[1,1,0],[0,0,0]],
            [[2,2,0],[1,0,0],[0,0,0]],
            [[3,1,0],[1,0,0],[0,0,0]],
            [[2,1,1],[1,0,0],[0,0,0]]
          ],
          invalid: [
            [[1,1,1],[1,1,0],[0,0,0]],
            [[1,2,1],[1,0,0],[0,0,0]],
            [[1,1,0],[1,1,1],[0,0,0]],
            [[1,1,2],[0,1,0],[0,0,0]]
          ]
        },
        {
          base: [[1,1,0],[1,1,0],[0,0,0]],
          valid: [
            [[2,1,0],[1,1,0],[0,0,0]],
            [[1,2,0],[1,1,0],[0,0,0]],
            [[1,1,1],[1,1,0],[0,0,0]],
            [[1,1,0],[1,1,1],[0,0,0]]
          ],
          invalid: [
            [[2,0,0],[1,1,1],[0,0,0]],
            [[1,1,1],[1,0,1],[0,0,0]],
            [[2,2,0],[1,0,0],[0,0,0]],
            [[3,1,0],[1,0,0],[0,0,0]]
          ]
        }
      ];

      const p = R.pick(basePool);
      const val2 = R.sample(p.valid, 2);
      const inv2 = R.sample(p.invalid, 2);
      const items = R.shuffle([
        { h: val2[0], bad: false },
        { h: val2[1], bad: false },
        { h: inv2[0], bad: true },
        { h: inv2[1], bad: true }
      ]);

      const labels = ['가', '나', '다', '라'];
      const ansList = [];
      const figChoices = items.map((it, idx) => {
        if (it.bad) ansList.push(labels[idx]);
        return { label: labels[idx], type: 'stack', heights: it.h };
      });
      const ansStr = ansList.join(', ');
      const allPairs = ['가, 나', '가, 다', '가, 라', '나, 다', '나, 라', '다, 라'];
      const wrongs = allPairs.filter(x => x !== ansStr);

      const { choices, answer } = H.choices(R, ansStr, wrongs);
      const question = `왼쪽 모양에 쌓기나무 $1$개를 더 붙여서 만들 수 있는 모양이 아닌 것을 모두 찾아 바르게 짝 지은 것을 고르세요.`;
      const solution = `주어진 모양에 쌓기나무 $1$개를 더 붙여서 만들 수 없는 모양은 ${ansStr}이다.`;

      return {
        question,
        figure: {
          tool: 'drawCube3DE219H',
          input: {
            mode: 'single',
            left: { heights: p.base },
            choices: figChoices
          }
        },
        choices,
        answer,
        solution
      };
    }
  });

  // 묶음 5 (번호 14, 15, 16) - 4단계
  T.push({
    id: 'w62406',
    name: '두 가지 모양을 사용하여 만들 수 있는 새로운 모양 찾기',
    pages: [14, 15, 16],
    level: 4,
    gen(R) {
      const combPool = [
        {
          p1: [[1,1,1],[0,1,0],[0,0,0]], // T자 4개
          p2: [[1,1,1],[1,0,0],[0,0,0]], // L자 4개
          good: [
            [[2,2,1],[1,2,0],[0,0,0]],
            [[1,1,1],[1,1,1],[1,1,0]],
            [[2,2,2],[1,1,0],[0,0,0]]
          ],
          bad: [
            [[2,2,2],[2,1,0],[0,0,0]],
            [[2,2,1],[2,2,1],[0,0,0]],
            [[3,2,1],[1,1,1],[0,0,0]]
          ]
        },
        {
          p1: [[2,1,0],[1,0,0],[0,0,0]], // 코너 4개
          p2: [[1,1,1],[0,0,1],[0,0,0]], // J자 4개
          good: [
            [[2,1,0],[1,1,0],[1,1,1]],
            [[2,2,1],[1,0,1],[0,0,0]],
            [[2,1,1],[1,1,1],[0,0,0]]
          ],
          bad: [
            [[2,2,2],[2,2,0],[0,0,0]],
            [[3,2,1],[2,1,0],[0,0,0]],
            [[1,1,1],[1,1,1],[1,1,1]]
          ]
        }
      ];

      const cp = R.pick(combPool);
      const g1 = R.pick(cp.good);
      const b3 = R.sample(cp.bad, 3);
      const items = R.shuffle([
        { h: g1, ok: true },
        { h: b3[0], ok: false },
        { h: b3[1], ok: false },
        { h: b3[2], ok: false }
      ]);

      const labels = ['가', '나', '다', '라'];
      let ansLabel = '가';
      const targets = items.map((it, idx) => {
        if (it.ok) ansLabel = labels[idx];
        return { label: labels[idx], heights: it.h, color: 'white' };
      });

      const { choices, answer } = H.choices(R, ansLabel, ['가', '나', '다', '라', '없음'].filter(x => x !== ansLabel));
      const question = `쌓기나무를 각각 $4$개씩 붙여서 만든 두 가지 모양을 사용하여 새로운 모양을 만들려고 합니다. 만들 수 있는 새로운 모양의 기호를 고르세요.`;
      const solution = `주어진 두 가지 모양(각 $4$개, 합 $8$개)을 돌리거나 옮겨서 합치면 ${ansLabel} 모양을 만들 수 있다.`;

      return {
        question,
        figure: {
          tool: 'drawCube3DE219H',
          input: {
            mode: 'compose',
            pieces: [
              { heights: cp.p1, color: 'orange' },
              { heights: cp.p2, color: 'green' }
            ],
            targets
          }
        },
        choices,
        answer,
        solution
      };
    }
  });

  // 묶음 6 (번호 17, 18, 19, 20) - 4단계
  T.push({
    id: 'w62407',
    name: '세 가지 모양을 합쳐 만든 직육면체를 바르게 색칠한 것 찾기',
    pages: [17, 18, 19, 20],
    level: 4,
    gen(R) {
      const configs = [
        {
          pieces: [
            { heights: [[2,1,0],[1,0,0],[0,0,0]], color: 'yellow' },
            { heights: [[1,2,0],[0,1,0],[0,0,0]], color: 'blue' },
            { heights: [[1,1,0],[1,1,0],[0,0,0]], color: 'orange' }
          ],
          cuboid: { nx: 2, ny: 3, nz: 2 },
          ansColor: {
            'T0,0':'yellow', 'T1,0':'yellow', 'L0,1':'yellow', 'L0,0':'yellow',
            'T0,1':'blue', 'T1,1':'blue', 'L1,1':'blue', 'L1,0':'blue',
            'T0,2':'orange', 'T1,2':'orange', 'L2,1':'orange', 'L2,0':'orange',
            'R0,1':'yellow', 'R0,0':'yellow', 'R1,1':'orange', 'R1,0':'orange'
          },
          wrong1: {
            'T0,0':'yellow', 'T1,0':'blue', 'L0,1':'yellow', 'L0,0':'yellow',
            'T0,1':'blue', 'T1,1':'yellow', 'L1,1':'blue', 'L1,0':'blue',
            'T0,2':'orange', 'T1,2':'orange', 'L2,1':'orange', 'L2,0':'orange',
            'R0,1':'blue', 'R0,0':'yellow', 'R1,1':'orange', 'R1,0':'orange'
          },
          wrong2: {
            'T0,0':'orange', 'T1,0':'orange', 'L0,1':'yellow', 'L0,0':'yellow',
            'T0,1':'blue', 'T1,1':'blue', 'L1,1':'blue', 'L1,0':'blue',
            'T0,2':'yellow', 'T1,2':'yellow', 'L2,1':'orange', 'L2,0':'orange',
            'R0,1':'orange', 'R0,0':'yellow', 'R1,1':'yellow', 'R1,0':'orange'
          },
          wrong3: {
            'T0,0':'yellow', 'T1,0':'yellow', 'L0,1':'blue', 'L0,0':'blue',
            'T0,1':'orange', 'T1,1':'orange', 'L1,1':'yellow', 'L1,0':'yellow',
            'T0,2':'blue', 'T1,2':'blue', 'L2,1':'orange', 'L2,0':'orange',
            'R0,1':'yellow', 'R0,0':'blue', 'R1,1':'blue', 'R1,0':'orange'
          }
        },
        {
          pieces: [
            { heights: [[1,1,0],[1,1,0],[0,0,0]], color: 'orange' },
            { heights: [[2,1,0],[0,1,0],[0,0,0]], color: 'yellow' },
            { heights: [[1,2,0],[1,0,0],[0,0,0]], color: 'blue' }
          ],
          cuboid: { nx: 2, ny: 3, nz: 2 },
          ansColor: {
            'T0,0':'orange', 'T1,0':'orange', 'L0,1':'orange', 'L0,0':'orange',
            'T0,1':'yellow', 'T1,1':'yellow', 'L1,1':'yellow', 'L1,0':'yellow',
            'T0,2':'blue', 'T1,2':'blue', 'L2,1':'blue', 'L2,0':'blue',
            'R0,1':'orange', 'R0,0':'orange', 'R1,1':'blue', 'R1,0':'blue'
          },
          wrong1: {
            'T0,0':'orange', 'T1,0':'yellow', 'L0,1':'orange', 'L0,0':'orange',
            'T0,1':'yellow', 'T1,1':'orange', 'L1,1':'yellow', 'L1,0':'yellow',
            'T0,2':'blue', 'T1,2':'blue', 'L2,1':'blue', 'L2,0':'blue',
            'R0,1':'yellow', 'R0,0':'orange', 'R1,1':'blue', 'R1,0':'blue'
          },
          wrong2: {
            'T0,0':'blue', 'T1,0':'blue', 'L0,1':'orange', 'L0,0':'orange',
            'T0,1':'yellow', 'T1,1':'yellow', 'L1,1':'yellow', 'L1,0':'yellow',
            'T0,2':'orange', 'T1,2':'orange', 'L2,1':'blue', 'L2,0':'blue',
            'R0,1':'blue', 'R0,0':'orange', 'R1,1':'orange', 'R1,0':'blue'
          },
          wrong3: {
            'T0,0':'orange', 'T1,0':'orange', 'L0,1':'yellow', 'L0,0':'yellow',
            'T0,1':'blue', 'T1,1':'blue', 'L1,1':'orange', 'L1,0':'orange',
            'T0,2':'yellow', 'T1,2':'yellow', 'L2,1':'blue', 'L2,0':'blue',
            'R0,1':'orange', 'R0,0':'yellow', 'R1,1':'yellow', 'R1,0':'blue'
          }
        }
      ];

      const cfg = R.pick(configs);
      const shufPieces = R.shuffle(cfg.pieces);
      const cands = R.shuffle([
        { fc: cfg.ansColor, ok: true },
        { fc: cfg.wrong1, ok: false },
        { fc: cfg.wrong2, ok: false },
        { fc: cfg.wrong3, ok: false }
      ]);

      const labels = ['가', '나', '다', '라'];
      let ansLabel = '가';
      const targets = cands.map((it, idx) => {
        if (it.ok) ansLabel = labels[idx];
        return { label: labels[idx], faceColors: it.fc };
      });

      const { choices, answer } = H.choices(R, ansLabel, ['가', '나', '다', '라', '없음'].filter(x => x !== ansLabel));
      const question = `쌓기나무를 $4$개씩 붙여서 만든 세 가지 모양을 사용하여 새로운 모양을 만들었습니다. 어떻게 만들었는지 구분하여 바르게 색칠한 것의 기호를 고르세요.`;
      const solution = `세 가지 모양의 각 조각이 서로 겹치지 않게 이어 붙인 위치를 찾아 색칠한 것은 ${ansLabel}이다.`;

      return {
        question,
        figure: {
          tool: 'drawCube3DE219H',
          input: {
            mode: 'compose',
            pieces: shufPieces,
            cuboid: cfg.cuboid,
            targets
          }
        },
        choices,
        answer,
        solution
      };
    }
  });

  // 묶음 7 (번호 21, 22) - 4단계
  T.push({
    id: 'w62408',
    name: '새로운 모양을 만들기 위해 사용한 3가지 모양 찾기',
    pages: [21, 22],
    level: 4,
    gen(R) {
      const pool = [
        {
          leftH: [[2,2,0],[2,2,0],[2,2,0]],
          topD: [[1,1,0],[1,1,0],[1,1,0]],
          used: [
            { h: [[2,1,0],[1,0,0],[0,0,0]], col: 'orange' },
            { h: [[1,2,0],[0,1,0],[0,0,0]], col: 'yellow' },
            { h: [[1,1,0],[1,1,0],[0,0,0]], col: 'blue' }
          ],
          unused: { h: [[1,1,1],[1,0,0],[0,0,0]], col: 'green' }
        },
        {
          leftH: [[3,3,0],[3,3,0],[0,0,0]],
          topD: [[1,1,0],[1,1,0],[0,0,0]],
          used: [
            { h: [[2,1,0],[1,0,0],[0,0,0]], col: 'yellow' },
            { h: [[3,1,0],[0,0,0],[0,0,0]], col: 'green' },
            { h: [[1,2,0],[0,1,0],[0,0,0]], col: 'blue' }
          ],
          unused: { h: [[1,1,1],[0,1,0],[0,0,0]], col: 'orange' }
        },
        {
          leftH: [[2,2,2],[2,2,2],[0,0,0]],
          topD: [[1,1,1],[1,1,1],[0,0,0]],
          used: [
            { h: [[1,1,0],[1,1,0],[0,0,0]], col: 'green' },
            { h: [[2,1,0],[1,0,0],[0,0,0]], col: 'orange' },
            { h: [[1,2,0],[0,1,0],[0,0,0]], col: 'blue' }
          ],
          unused: { h: [[3,1,0],[0,0,0],[0,0,0]], col: 'yellow' }
        }
      ];

      const p = R.pick(pool);
      const items = R.shuffle([
        { ...p.used[0], ok: true },
        { ...p.used[1], ok: true },
        { ...p.used[2], ok: true },
        { ...p.unused, ok: false }
      ]);

      const labels = ['가', '나', '다', '라'];
      const ansArr = [];
      const figChoices = items.map((it, idx) => {
        if (it.ok) ansArr.push(labels[idx]);
        return { label: labels[idx], type: 'stack', heights: it.h, color: it.col };
      });
      const ansStr = ansArr.join(', ');
      const allTriples = ['가, 나, 다', '가, 나, 라', '가, 다, 라', '나, 다, 라'];
      const wrongs = allTriples.filter(x => x !== ansStr);
      wrongs.push('가, 나');

      const { choices, answer } = H.choices(R, ansStr, wrongs);
      const question = `다음 모양을 만들기 위해 사용한 $3$가지 모양을 찾아 바르게 짝 지은 것을 고르세요.`;
      const solution = `주어진 모양의 가로, 세로, 높이를 살펴보면 사용한 $3$가지 모양은 ${ansStr}이다.`;

      return {
        question,
        figure: {
          tool: 'drawCube3DE219H',
          input: {
            mode: 'single',
            left: { heights: p.leftH, color: 'white' },
            topDiamond: p.topD,
            choices: figChoices
          }
        },
        choices,
        answer,
        solution
      };
    }
  });

  // 묶음 8 & 묶음 12 (번호 23, 30) - 4단계 (형식·묻는 것·수 범위·단계가 완전히 같으므로 통합)
  T.push({
    id: 'w62409',
    name: '위에서 본 모양에 수를 쓰는 방법과 층별로 세는 방법으로 개수 구하기',
    pages: [23, 30],
    level: 4,
    gen(R) {
      const templates = [
        [[0,0],[0,1],[0,2],[1,0]],
        [[0,0],[0,1],[0,2],[1,2]],
        [[0,0],[0,1],[1,0],[1,1]],
        [[0,0],[1,0],[1,1],[1,2]],
        [[0,1],[1,0],[1,1],[1,2]]
      ];
      const pos = R.pick(templates);
      const h0 = 3;
      const h1 = R.int(1, 2);
      const h2 = R.int(1, 2);
      const h3 = R.int(1, 2);
      const hs = R.shuffle([h0, h1, h2, h3]);

      const grid = [[0,0,0],[0,0,0],[0,0,0]];
      const sideG = [[null,null,null],[null,null,null],[null,null,null]];
      const kor = ['㉠','㉡','㉢','㉣'];
      for (let i = 0; i < 4; i++) {
        const [r, c] = pos[i];
        grid[r][c] = hs[i];
        sideG[r][c] = kor[i];
      }
      // 앞쪽이 뒤쪽을 가리지 않게
      for (let c = 0; c < 3; c++) {
        for (let r = 1; r < 3; r++) {
          if (grid[r][c] > 0 && grid[r-1][c] > 0 && grid[r][c] > grid[r-1][c]) {
            const tmp = grid[r][c];
            grid[r][c] = grid[r-1][c];
            grid[r-1][c] = tmp;
          }
        }
      }
      const actualH = pos.map(([r, c]) => grid[r][c]);
      const sum = actualH.reduce((a, b) => a + b, 0);
      const c1 = actualH.filter(v => v >= 1).length;
      const c2 = actualH.filter(v => v >= 2).length;
      const c3 = actualH.filter(v => v >= 3).length;

      const askMode = R.int(0, 1);
      let question, ansStr, solution;
      const wrongs = new Set();

      if (askMode === 0) {
        ansStr = `㉠ ${actualH[0]}, ㉡ ${actualH[1]}, ㉢ ${actualH[2]}, ㉣ ${actualH[3]}, 합계 ${sum}`;
        while (wrongs.size < 5) {
          const w = actualH.map(v => Math.min(3, Math.max(1, v + R.int(-1, 1))));
          const ws = w.reduce((a, b) => a + b, 0);
          const s = `㉠ ${w[0]}, ㉡ ${w[1]}, ㉢ ${w[2]}, ㉣ ${w[3]}, 합계 ${ws}`;
          if (s !== ansStr) wrongs.add(s);
        }
        question = `쌓기나무로 쌓은 모양과 위에서 본 모양을 보고 사용된 쌓기나무의 개수를 구하려고 합니다. 위에서 본 모양의 각 자리에 알맞은 수와 전체 개수를 바르게 짝 지은 것을 고르세요.`;
        solution = `위에서 본 모양에 수를 쓰면 ㉠은 $${actualH[0]}$, ㉡은 $${actualH[1]}$, ㉢은 $${actualH[2]}$, ㉣은 $${actualH[3]}$이므로 모두 $${sum}$개이다.`;
      } else {
        ansStr = `1층: ${c1}개, 2층: ${c2}개, 3층: ${c3}개, 합계: ${sum}개`;
        while (wrongs.size < 5) {
          const w1 = Math.max(1, c1 + R.int(-1, 1));
          const w2 = Math.max(1, c2 + R.int(-1, 1));
          const w3 = Math.max(1, c3 + R.int(-1, 1));
          const ws = w1 + w2 + w3;
          const s = `1층: ${w1}개, 2층: ${w2}개, 3층: ${w3}개, 합계: ${ws}개`;
          if (s !== ansStr) wrongs.add(s);
        }
        question = `쌓기나무로 쌓은 모양과 위에서 본 모양을 보고 층별 쌓기나무의 개수와 전체 개수를 바르게 짝 지은 것을 고르세요.`;
        solution = `층별로 살펴보면 1층에 $${c1}$개, 2층에 $${c2}$개, 3층에 $${c3}$개이므로 모두 $${c1}+${c2}+${c3}=${sum}$(개)이다.`;
      }

      const { choices, answer } = H.choices(R, ansStr, Array.from(wrongs));
      return {
        question,
        figure: {
          tool: 'drawCubeStackE216H',
          input: {
            grid,
            arrows: true,
            sideGrid: { title: '위', grid: sideG, arrow: '앞' }
          }
        },
        choices,
        answer,
        solution
      };
    }
  });

  // 묶음 9 (번호 24, 25) - 4단계
  T.push({
    id: 'w62410',
    name: '쌓기나무로 쌓은 모양을 보고 앞과 옆에서 본 모양 찾기',
    pages: [24, 25],
    level: 4,
    gen(R) {
      let grid, fView, sView, fakeView;
      for (let iter = 0; iter < 50; iter++) {
        grid = [
          [R.int(1, 3), R.int(0, 2), R.int(0, 1)],
          [R.int(0, 2), R.int(1, 2), R.int(0, 1)],
          [R.int(0, 1), R.int(0, 1), R.int(0, 1)]
        ];
        // 가림 없게 뒤쪽이 앞쪽 이상
        for (let c = 0; c < 3; c++) {
          for (let r = 1; r < 3; r++) {
            if (grid[r][c] > grid[r-1][c]) grid[r][c] = grid[r-1][c];
          }
        }
        fView = getFrontView(grid);
        sView = getSideView(grid);
        if (!gridEq(fView, sView)) {
          // 오답 모양 생성 (좌우 반전 등)
          fakeView = fView.map(row => row.slice().reverse());
          if (!gridEq(fakeView, fView) && !gridEq(fakeView, sView)) break;
          fakeView = sView.map(row => row.slice().reverse());
          if (!gridEq(fakeView, fView) && !gridEq(fakeView, sView)) break;
        }
      }

      const total = grid.flat().reduce((a, b) => a + b, 0);
      const items = R.shuffle([
        { g: fView, tag: 'front' },
        { g: sView, tag: 'side' },
        { g: fakeView, tag: 'fake' }
      ]);

      const labels = ['가', '나', '다'];
      let fLabel = '가', sLabel = '나';
      const figChoices = items.map((it, idx) => {
        if (it.tag === 'front') fLabel = labels[idx];
        if (it.tag === 'side') sLabel = labels[idx];
        return { label: labels[idx], grid: it.g };
      });

      const ansStr = `앞: ${fLabel}, 옆: ${sLabel}`;
      const allComb = [
        '앞: 가, 옆: 나', '앞: 가, 옆: 다',
        '앞: 나, 옆: 가', '앞: 나, 옆: 다',
        '앞: 다, 옆: 가', '앞: 다, 옆: 나'
      ];
      const wrongs = allComb.filter(x => x !== ansStr);

      const { choices, answer } = H.choices(R, ansStr, wrongs);
      const question = `쌓기나무 $${total}$개로 쌓은 모양입니다. 앞과 옆에서 본 모양을 각각 찾아 바르게 짝 지은 것을 고르세요.`;
      const solution = `앞에서 본 모양은 각 줄의 가장 높은 층수만큼 보이므로 ${fLabel}이고, 옆에서 본 모양은 ${sLabel}이다.`;

      return {
        question,
        figure: {
          tool: 'drawCubeStackE216H',
          input: {
            grid,
            arrows: true,
            choices: figChoices
          }
        },
        choices,
        answer,
        solution
      };
    }
  });

  // 묶음 10 (번호 26, 27) - 4단계
  T.push({
    id: 'w62411',
    name: '위에서 본 모양에 쓴 수를 보고 1층, 2층, 3층 모양 찾기',
    pages: [26, 27],
    level: 4,
    gen(R) {
      let numGrid, l1, l2, l3;
      for (let iter = 0; iter < 50; iter++) {
        numGrid = [
          [null, R.int(2, 3), R.int(1, 2)],
          [R.int(2, 3), R.int(1, 3), R.int(1, 2)],
          [R.int(1, 2), null, null]
        ];
        const vals = numGrid.flat().filter(v => v !== null);
        if (!vals.includes(3)) numGrid[0][1] = 3;
        if (!vals.includes(1)) numGrid[2][0] = 1;

        const g = numGrid.map(row => row.map(v => (v ? v : 0)));
        l1 = makeLayer(g, 1);
        l2 = makeLayer(g, 2);
        l3 = makeLayer(g, 3);
        if (!gridEq(l1, l2) && !gridEq(l2, l3)) break;
      }

      const items = R.shuffle([
        { g: l1, layer: 1 },
        { g: l2, layer: 2 },
        { g: l3, layer: 3 }
      ]);

      const labels = ['가', '나', '다'];
      let ans1 = '가', ans2 = '나', ans3 = '다';
      const figChoices = items.map((it, idx) => {
        if (it.layer === 1) ans1 = labels[idx];
        if (it.layer === 2) ans2 = labels[idx];
        if (it.layer === 3) ans3 = labels[idx];
        return { label: labels[idx], grid: it.g, arrow: '앞' };
      });

      const ansStr = `1층: ${ans1}, 2층: ${ans2}, 3층: ${ans3}`;
      const perms = [
        '1층: 가, 2층: 나, 3층: 다',
        '1층: 가, 2층: 다, 3층: 나',
        '1층: 나, 2층: 가, 3층: 다',
        '1층: 나, 2층: 다, 3층: 가',
        '1층: 다, 2층: 가, 3층: 나',
        '1층: 다, 2층: 나, 3층: 가'
      ];
      const wrongs = perms.filter(x => x !== ansStr);

      const { choices, answer } = H.choices(R, ansStr, wrongs);
      const question = `쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 썼습니다. 1층, 2층, 3층 모양을 각각 골라 기호를 바르게 짝 지은 것을 고르세요.`;
      const solution = `1층은 수가 적힌 모든 칸(${ans1}), 2층은 $2$ 이상인 칸(${ans2}), 3층은 $3$이 적힌 칸(${ans3})이다.`;

      return {
        question,
        figure: {
          tool: 'drawLayerGridE216H',
          input: {
            top: [{ label: '위', badge: '위', grid: numGrid.map(row => row.map(v => v === 1 ? '1' : v)), arrow: '앞', showOne: true }],
            choices: { cols: 3, items: figChoices }
          }
        },
        choices,
        answer,
        solution
      };
    }
  });

  // 묶음 11 (번호 28, 29) - 4단계
  T.push({
    id: 'w62412',
    name: '위에서 본 모양에 쓴 수를 보고 앞과 옆에서 본 모양 구별하기',
    pages: [28, 29],
    level: 4,
    gen(R) {
      let numGrid, fView, sView, fakeView;
      for (let iter = 0; iter < 50; iter++) {
        numGrid = [
          [R.pick([null, 2, 3]), R.int(1, 3), R.pick([null, 1])],
          [R.int(1, 2), R.int(2, 3), R.int(1, 2)],
          [R.pick([null, 1, 2]), R.pick([null, 1]), null]
        ];
        const g = numGrid.map(row => row.map(v => (v ? v : 0)));
        if (!g.flat().includes(3)) continue;
        fView = getFrontView(g);
        sView = getSideView(g);
        if (!gridEq(fView, sView)) {
          fakeView = fView.map(r => r.slice().reverse());
          if (!gridEq(fakeView, fView) && !gridEq(fakeView, sView)) break;
        }
      }

      const askTarget = R.pick(['앞', '옆']);
      const items = R.shuffle([
        { g: fView, dir: '앞' },
        { g: sView, dir: '옆' },
        { g: fakeView, dir: '오답' }
      ]);

      const labels = ['가', '나', '다'];
      let fLabel = '가', sLabel = '나';
      const figChoices = items.map((it, idx) => {
        if (it.dir === '앞') fLabel = labels[idx];
        if (it.dir === '옆') sLabel = labels[idx];
        return { label: labels[idx], grid: it.g };
      });

      const ansStr = `앞: ${fLabel}, 옆: ${sLabel}`;
      const allComb = [
        '앞: 가, 옆: 나', '앞: 가, 옆: 다',
        '앞: 나, 옆: 가', '앞: 나, 옆: 다',
        '앞: 다, 옆: 가', '앞: 다, 옆: 나'
      ];
      const wrongs = allComb.filter(x => x !== ansStr);

      const { choices, answer } = H.choices(R, ansStr, wrongs);
      const question = `쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 썼습니다. 앞과 옆에서 본 모양을 각각 찾아 바르게 짝 지은 것을 고르세요.`;
      const solution = `앞에서 본 모양은 각 세로줄에서 가장 큰 수를 찾아 나타낸 ${fLabel}이고, 옆에서 본 모양은 각 가로줄에서 가장 큰 수를 찾아 나타낸 ${sLabel}이다.`;

      return {
        question,
        figure: {
          tool: 'drawGridViewsE219H',
          input: {
            mode: 'dirIdentify',
            top: { grid: numGrid, frontArrow: true, sideArrow: true },
            choices: figChoices
          }
        },
        choices,
        answer,
        solution
      };
    }
  });

  // 묶음 13 (번호 31) - 4단계
  T.push({
    id: 'w62413',
    name: '위에서 본 모양에 쓴 수를 보고 앞에서 본 모양이 다른 하나 찾기',
    pages: [31],
    level: 4,
    gen(R) {
      // 세로줄 최댓값 배열 [c0, c1, c2] 설정
      const maxColsPool = [
        [3, 2, 1], [3, 1, 2], [2, 3, 1], [1, 3, 2], [2, 1, 3], [1, 2, 3],
        [3, 2, 2], [2, 3, 2], [3, 3, 1]
      ];
      const targetCols = R.pick(maxColsPool);
      // 오답용 세로줄 최댓값
      let diffCols;
      do {
        diffCols = R.pick(maxColsPool);
      } while (JSON.stringify(diffCols) === JSON.stringify(targetCols));

      function makeGridFromColMax(cols, variant) {
        const g = [[null, null, null], [null, null, null]];
        for (let c = 0; c < 3; c++) {
          const m = cols[c];
          if (variant === 0) {
            g[0][c] = m;
            g[1][c] = c === 0 ? Math.max(1, m - 1) : null;
          } else if (variant === 1) {
            g[0][c] = c === 1 ? Math.max(1, m - 1) : m;
            g[1][c] = c === 1 ? m : (c === 0 ? 1 : null);
          } else {
            g[0][c] = c === 0 ? Math.max(1, m - 1) : m;
            g[1][c] = c === 0 ? m : (c === 2 ? 1 : null);
          }
        }
        return g;
      }

      const gSame1 = makeGridFromColMax(targetCols, 0);
      const gSame2 = makeGridFromColMax(targetCols, 1);
      const gSame3 = makeGridFromColMax(targetCols, 2);
      const gDiff = makeGridFromColMax(diffCols, R.int(0, 2));

      const items = R.shuffle([
        { g: gSame1, odd: false },
        { g: gSame2, odd: false },
        { g: gSame3, odd: false },
        { g: gDiff, odd: true }
      ]);

      const labels = ['가', '나', '다', '라'];
      let ansLabel = '가';
      const figItems = items.map((it, idx) => {
        if (it.odd) ansLabel = labels[idx];
        return { label: labels[idx], grid: it.g, frontArrow: true };
      });

      const { choices, answer } = H.choices(R, ansLabel, ['가', '나', '다', '라', '없음'].filter(x => x !== ansLabel));
      const question = `쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 썼습니다. 앞에서 본 모양이 다른 하나를 찾아 기호를 고르세요.`;
      const solution = `앞에서 본 모양은 왼쪽 줄부터 가장 큰 수가 차례로 보여야 한다. ${ansLabel}만 왼쪽부터 (${diffCols.join(', ')})층으로 보이고 나머지는 모두 (${targetCols.join(', ')})층으로 보인다.`;

      return {
        question,
        figure: {
          tool: 'drawGridViewsE219H',
          input: {
            mode: 'compareTops',
            items: figItems
          }
        },
        choices,
        answer,
        solution
      };
    }
  });

  // 묶음 14 (번호 32, 33) - 4단계
  T.push({
    id: 'w62414',
    name: '층별로 나타낸 모양을 보고 쌓기나무의 개수 구하기',
    pages: [32, 33],
    level: 4,
    gen(R) {
      const grid = [
        [R.int(0, 3), R.int(1, 3), R.int(0, 2)],
        [R.int(1, 3), R.int(2, 3), R.int(1, 2)],
        [R.int(0, 2), R.int(0, 2), R.int(0, 1)]
      ];
      if (!grid.flat().includes(3)) grid[0][1] = 3;

      const l1 = makeLayer(grid, 1);
      const l2 = makeLayer(grid, 2);
      const l3 = makeLayer(grid, 3);

      const c1 = l1.flat().reduce((a, b) => a + b, 0);
      const c2 = l2.flat().reduce((a, b) => a + b, 0);
      const c3 = l3.flat().reduce((a, b) => a + b, 0);
      const total = c1 + c2 + c3;

      const question = `층별로 나타낸 그림을 보고 쌓기나무가 모두 몇 개인지 구하세요.`;
      const solution = `1층에 $${c1}$개, 2층에 $${c2}$개, 3층에 $${c3}$개이므로 필요한 쌓기나무는 모두 $${c1}+${c2}+${c3}=${total}$(개)이다.`;

      return {
        question,
        figure: {
          tool: 'drawLayerGridE216H',
          input: {
            top: [
              { label: '1층', badge: '층', grid: l1, arrow: '앞' },
              { label: '2층', badge: '층', grid: l2, arrow: '앞' },
              { label: '3층', badge: '층', grid: l3, arrow: '앞' }
            ]
          }
        },
        answer: total,
        solution
      };
    }
  });

  // 묶음 15 (번호 34, 35) - 4단계
  T.push({
    id: 'w62415',
    name: '층별로 나타낸 모양을 보고 앞이나 옆에서 본 모양 찾기',
    pages: [34, 35],
    level: 4,
    gen(R) {
      let grid, fView, sView, fake1, fake2;
      for (let iter = 0; iter < 50; iter++) {
        grid = [
          [R.int(1, 3), R.int(0, 2), R.int(0, 2)],
          [R.int(1, 3), R.int(1, 2), R.int(0, 2)],
          [R.int(0, 2), R.int(0, 1), R.int(0, 1)]
        ];
        if (!grid.flat().includes(3)) grid[0][0] = 3;
        fView = getFrontView(grid);
        sView = getSideView(grid);
        fake1 = fView.map(r => r.slice().reverse());
        fake2 = [[0,0,1],[1,1,1],[1,1,1]];
        const arr = [fView, sView, fake1, fake2];
        const set = new Set(arr.map(x => JSON.stringify(x)));
        if (set.size === 4) break;
      }

      const l1 = makeLayer(grid, 1);
      const l2 = makeLayer(grid, 2);
      const l3 = makeLayer(grid, 3);

      const askDir = R.pick(['앞', '옆']);
      const targetView = askDir === '앞' ? fView : sView;
      const otherViews = askDir === '앞' ? [sView, fake1, fake2] : [fView, fake1, fake2];

      const items = R.shuffle([
        { g: targetView, ok: true },
        { g: otherViews[0], ok: false },
        { g: otherViews[1], ok: false },
        { g: otherViews[2], ok: false }
      ]);

      const labels = ['가', '나', '다', '라'];
      let ansLabel = '가';
      const figChoices = items.map((it, idx) => {
        if (it.ok) ansLabel = labels[idx];
        return { label: labels[idx], badge: askDir, grid: it.g };
      });

      const { choices, answer } = H.choices(R, ansLabel, ['가', '나', '다', '라', '없음'].filter(x => x !== ansLabel));
      const question = `쌓기나무로 쌓은 모양을 층별로 나타낸 모양을 보고 ${askDir}에서 본 모양을 찾아 기호를 고르세요.`;
      const solution = `1층, 2층, 3층 모양을 보고 ${askDir}에서 보았을 때 각 줄의 가장 높은 층수를 찾으면 ${ansLabel}이다.`;

      return {
        question,
        figure: {
          tool: 'drawLayerGridE216H',
          input: {
            top: [
              { label: '1층', badge: '층', grid: l1, arrow: '앞' },
              { label: '2층', badge: '층', grid: l2, arrow: '앞' },
              { label: '3층', badge: '층', grid: l3, arrow: '앞' }
            ],
            choices: { cols: 4, items: figChoices }
          }
        },
        choices,
        answer,
        solution
      };
    }
  });

  // 묶음 16 (번호 36, 37) - 2단계
  T.push({
    id: 'w62416',
    name: '1층 모양을 보고 쌓을 수 있는 2층과 3층 모양 찾기',
    pages: [36, 37],
    level: 2,
    gen(R) {
      // 1층(5~6칸) -> 2층(3~4칸, 1층의 부분집합) -> 3층(1~2칸, 2층의 진부분집합)
      // 오답 모양들은 1층이나 2층에 없는 칸에 놓인 모양
      const allCells = [];
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) allCells.push([r, c]);

      const shufCells = R.shuffle(allCells);
      const l1Cells = shufCells.slice(0, 6);
      const emptyCells = shufCells.slice(6); // 3칸은 1층에 없음
      const l2Cells = l1Cells.slice(0, 4);
      const l3Cells = l2Cells.slice(0, 2);

      function cellsToGrid(cells) {
        const g = [[0,0,0],[0,0,0],[0,0,0]];
        for (const [r, c] of cells) g[r][c] = 1;
        return g;
      }

      const g1 = cellsToGrid(l1Cells);
      const g2 = cellsToGrid(l2Cells);
      const g3 = cellsToGrid(l3Cells);
      // 오답 1: 1층의 빈칸을 포함
      const gBad1 = cellsToGrid([emptyCells[0], emptyCells[1], l1Cells[0]]);
      // 오답 2: 또 다른 1층의 빈칸 포함
      const gBad2 = cellsToGrid([emptyCells[2], l1Cells[4], l1Cells[5]]);

      const items = R.shuffle([
        { g: g2, tag: '2층' },
        { g: g3, tag: '3층' },
        { g: gBad1, tag: 'bad1' },
        { g: gBad2, tag: 'bad2' }
      ]);

      const labels = ['가', '나', '다', '라'];
      let ans2 = '가', ans3 = '나';
      const figChoices = items.map((it, idx) => {
        if (it.tag === '2층') ans2 = labels[idx];
        if (it.tag === '3층') ans3 = labels[idx];
        return { label: labels[idx], grid: it.g, arrow: '앞' };
      });

      const ansStr = `2층: ${ans2}, 3층: ${ans3}`;
      const candPairs = [
        `2층: ${ans3}, 3층: ${ans2}`,
        '2층: 가, 3층: 다', '2층: 나, 3층: 라',
        '2층: 다, 3층: 가', '2층: 라, 3층: 나',
        '2층: 가, 3층: 라', '2층: 다, 3층: 라'
      ].filter(x => x !== ansStr);

      const { choices, answer } = H.choices(R, ansStr, candPairs);
      const question = `쌓기나무로 1층 위에 2층과 3층을 쌓으려고 합니다. 1층 모양을 보고 쌓을 수 있는 2층과 3층으로 알맞은 모양을 각각 찾아 바르게 짝 지은 것을 고르세요. (단, 2층과 3층의 모양은 다릅니다.)`;
      const solution = `위층의 쌓기나무는 아래층에 쌓기나무가 있는 자리에만 놓을 수 있으므로 1층 위에 놓을 수 있는 2층 모양은 ${ans2}이고, 그 위에 놓을 수 있는 3층 모양은 ${ans3}이다.`;

      return {
        question,
        figure: {
          tool: 'drawLayerGridE216H',
          input: {
            top: [{ label: '1층', badge: '층', grid: g1, arrow: '앞' }],
            choices: { cols: 2, items: figChoices }
          }
        },
        choices,
        answer,
        solution
      };
    }
  });

  // 묶음 17 (번호 38, 39) - 3단계
  T.push({
    id: 'w62417',
    name: '쌓기나무로 쌓은 모양을 보고 위에서 본 모양 찾기',
    pages: [38, 39],
    level: 3,
    gen(R) {
      const pool = [
        {
          h: [[1,1,1],[1,0,0],[1,0,0]],
          top: [[1,1,1],[1,0,0],[1,0,0]],
          w1: [[1,1,1],[0,0,1],[0,0,1]],
          w2: [[1,0,0],[1,0,0],[1,1,1]],
          w3: [[1,1,1],[0,1,0],[0,1,0]]
        },
        {
          h: [[2,1,0],[1,0,0],[1,0,0]],
          top: [[1,1,0],[1,0,0],[1,0,0]],
          w1: [[1,1,1],[1,0,0],[0,0,0]],
          w2: [[1,0,0],[1,0,0],[1,1,0]],
          w3: [[0,1,1],[0,1,0],[0,1,0]]
        },
        {
          h: [[2,1,1],[1,0,0],[0,0,0]],
          top: [[1,1,1],[1,0,0],[0,0,0]],
          w1: [[1,1,1],[0,0,1],[0,0,0]],
          w2: [[1,1,0],[1,0,0],[1,0,0]],
          w3: [[1,1,1],[0,1,0],[0,0,0]]
        },
        {
          h: [[1,2,1],[0,1,0],[0,0,0]],
          top: [[1,1,1],[0,1,0],[0,0,0]],
          w1: [[0,1,0],[1,1,1],[0,0,0]],
          w2: [[1,1,1],[1,0,0],[0,0,0]],
          w3: [[1,0,0],[1,1,0],[1,0,0]]
        },
        {
          h: [[1,1,0],[0,1,1],[0,0,0]],
          top: [[1,1,0],[0,1,1],[0,0,0]],
          w1: [[0,1,1],[1,1,0],[0,0,0]],
          w2: [[1,0,0],[1,1,0],[0,1,0]],
          w3: [[1,1,1],[0,1,0],[0,0,0]]
        },
        {
          h: [[2,1,0],[1,1,0],[0,0,1]],
          top: [[1,1,0],[1,1,0],[0,0,1]],
          w1: [[1,1,0],[1,1,0],[1,0,0]],
          w2: [[0,1,1],[0,1,1],[1,0,0]],
          w3: [[1,1,1],[1,1,0],[0,0,0]]
        }
      ];

      const p = R.pick(pool);
      const items = R.shuffle([
        { g: p.top, ok: true },
        { g: p.w1, ok: false },
        { g: p.w2, ok: false },
        { g: p.w3, ok: false }
      ]);

      const labels = ['가', '나', '다', '라'];
      let ansLabel = '가';
      const figChoices = items.map((it, idx) => {
        if (it.ok) ansLabel = labels[idx];
        return { label: labels[idx], type: 'diamond', grid: it.g };
      });

      const { choices, answer } = H.choices(R, ansLabel, ['가', '나', '다', '라', '없음'].filter(x => x !== ansLabel));
      const question = `쌓기나무로 쌓은 모양입니다. 위에서 본 모양을 찾아 기호를 고르세요.`;
      const solution = `1층에 놓인 쌓기나무의 자리를 위에서 내려다본 모양은 ${ansLabel}이다.`;

      return {
        question,
        figure: {
          tool: 'drawCube3DE219H',
          input: {
            mode: 'single',
            left: { heights: p.h },
            choices: figChoices
          }
        },
        choices,
        answer,
        solution
      };
    }
  });

  return {
    unit: 'w624',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return FIXQ(H.norm(t.gen(H.rng(seed))));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w624',e)}}
