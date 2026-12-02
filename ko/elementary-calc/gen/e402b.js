// ---- e402b
if(!CALLS['e402b']){CALLS['e402b']=1;try{
REGISTER((function (H) {
  const T = [];

  // 1쪽 (1)~(2): 삼각형에서 한 내각이 주어졌을 때 나머지 두 내각 ㉠, ㉡의 합
  T.push({
    id: 'e402b01',
    name: '삼각형의 두 각 ㉠과 ㉡의 각도의 합 (내각 1개)',
    pages: [1],
    level: 1,
    gen(R) {
      const a = R.int(3, 25) * 5; // 15° ~ 125°
      const rem = 180 - a;
      const b = Math.max(25, Math.min(rem - 25, Math.round(rem * R.pick([0.4, 0.45, 0.5, 0.55, 0.6]))));
      const c = rem - b;
      const pos = R.int(0, 2);
      const vals = [a, b, c];
      if (pos === 1) { vals[0] = b; vals[1] = a; vals[2] = c; }
      else if (pos === 2) { vals[0] = b; vals[1] = c; vals[2] = a; }
      const swap = R.int(0, 1);
      let k = 0;
      const angles = [0, 1, 2].map(i => {
        if (i === pos) return { v: a, show: a + '°' };
        const lbl = (k++ === swap) ? '㉠' : '㉡';
        return { v: vals[i], show: lbl };
      });
      const ans = 180 - a;
      return {
        question: '그림을 보고 ㉠과 ㉡의 각도의 합은 몇 도인지 구하세요.',
        figure: {
          tool: 'drawAngleExact',
          input: { kind: 'triangle', angles }
        },
        answer: ans,
        solution: `삼각형의 세 각의 크기의 합은 $180^\\circ$이므로 ㉠과 ㉡의 각도의 합은 $180^\\circ - ${a}^\\circ = ${ans}^\\circ$이다.`
      };
    }
  });

  // 1쪽 (3)~(5): 삼각형에서 외각 또는 내각과 외각이 주어졌을 때 ㉠과 ㉡의 합
  T.push({
    id: 'e402b02',
    name: '삼각형의 두 각 ㉠과 ㉡의 각도의 합 (외각 포함)',
    pages: [1],
    level: 2,
    gen(R) {
      const mode = R.pick(['extOnly', 'inIn', 'inExt']);
      const swap = R.int(0, 1);
      const L1 = swap ? '㉡' : '㉠';
      const L2 = swap ? '㉠' : '㉡';

      if (mode === 'extOnly') {
        // (3) 유형: 한 외각이 주어지고 안쪽의 다른 두 내각이 ㉠, ㉡
        const ext = R.int(17, 26) * 5; // 85° ~ 130°
        const inA = 180 - ext;
        const b = Math.round(ext * R.pick([0.4, 0.45, 0.5, 0.55, 0.6]));
        const c = ext - b;
        const vtx = R.pick([0, 1, 2]);
        const angles = [0, 1, 2].map(i => {
          if (i === vtx) return { v: inA, show: '' };
          return null;
        });
        let first = true;
        for (let i = 0; i < 3; i++) {
          if (i !== vtx) {
            angles[i] = { v: first ? b : c, show: first ? L1 : L2 };
            first = false;
          }
        }
        return {
          question: '그림을 보고 ㉠과 ㉡의 각도의 합은 몇 도인지 구하세요.',
          figure: {
            tool: 'drawAngleExact',
            input: {
              kind: 'triangle',
              angles,
              exterior: [{ vertex: vtx, show: ext + '°' }]
            }
          },
          answer: ext,
          solution: `삼각형의 한 각의 크기는 $180^\\circ - ${ext}^\\circ = ${inA}^\\circ$이므로 ㉠과 ㉡의 각도의 합은 $180^\\circ - ${inA}^\\circ = ${ext}^\\circ$이다.`
        };
      } else if (mode === 'inIn') {
        // (4) 유형: 두 내각이 주어지고 나머지 한 내각이 ㉠, 한 외각이 ㉡
        const a1 = R.int(20, 26) * 5; // 100° ~ 130°
        const a2 = R.int(4, 7) * 5;   // 20° ~ 35°
        const a3 = 180 - a1 - a2;
        const ext = 180 - a1;
        const ans = a3 + ext;
        return {
          question: '그림을 보고 ㉠과 ㉡의 각도의 합은 몇 도인지 구하세요.',
          figure: {
            tool: 'drawAngleExact',
            input: {
              kind: 'triangle',
              angles: [
                { v: a3, show: L1 },
                { v: a1, show: a1 + '°' },
                { v: a2, show: a2 + '°' }
              ],
              exterior: [{ vertex: 1, show: L2 }]
            }
          },
          answer: ans,
          solution: `${L1} $= 180^\\circ - ${a1}^\\circ - ${a2}^\\circ = ${a3}^\\circ$, ${L2} $= 180^\\circ - ${a1}^\\circ = ${ext}^\\circ$이므로 ㉠과 ㉡의 각도의 합은 $${a3}^\\circ + ${ext}^\\circ = ${ans}^\\circ$이다.`
        };
      } else {
        // (5) 유형: 두 내각이 주어지고 세 번째 내각이 ㉠, 주어진 한 내각의 외각이 ㉡
        const a1 = R.int(6, 11) * 5; // 30° ~ 55°
        const a2 = R.int(9, 14) * 5; // 45° ~ 70°
        const a3 = 180 - a1 - a2;
        const ext = 180 - a2;
        const ans = a3 + ext;
        return {
          question: '그림을 보고 ㉠과 ㉡의 각도의 합은 몇 도인지 구하세요.',
          figure: {
            tool: 'drawAngleExact',
            input: {
              kind: 'triangle',
              angles: [
                { v: a3, show: L1 },
                { v: a1, show: a1 + '°' },
                { v: a2, show: a2 + '°' }
              ],
              exterior: [{ vertex: 2, show: L2 }]
            }
          },
          answer: ans,
          solution: `${L1} $= 180^\\circ - ${a1}^\\circ - ${a2}^\\circ = ${a3}^\\circ$, ${L2} $= 180^\\circ - ${a2}^\\circ = ${ext}^\\circ$이므로 ㉠과 ㉡의 각도의 합은 $${a3}^\\circ + ${ext}^\\circ = ${ans}^\\circ$이다.`
        };
      }
    }
  });

  // 1쪽 (6)~(7): 사각형에서 두 내각이 주어졌을 때 나머지 두 내각 ㉠, ㉡의 합
  T.push({
    id: 'e402b03',
    name: '사각형의 두 각 ㉠과 ㉡의 각도의 합 (내각 2개)',
    pages: [1],
    level: 1,
    gen(R) {
      const a = R.int(14, 23) * 5; // 70° ~ 115°
      const b = R.int(10, 18) * 5; // 50° ~ 90°
      const ans = 360 - a - b;
      const c = Math.round(ans * R.pick([0.45, 0.5, 0.55]));
      const d = ans - c;
      const pat = R.pick([
        [0, 1, 2, 3],
        [0, 3, 1, 2],
        [1, 2, 0, 3],
        [2, 3, 0, 1]
      ]);
      const swap = R.int(0, 1);
      const L1 = swap ? '㉡' : '㉠';
      const L2 = swap ? '㉠' : '㉡';
      const angles = [null, null, null, null];
      angles[pat[0]] = { v: c, show: L1 };
      angles[pat[1]] = { v: d, show: L2 };
      angles[pat[2]] = { v: a, show: a + '°' };
      angles[pat[3]] = { v: b, show: b + '°' };

      return {
        question: '그림을 보고 ㉠과 ㉡의 각도의 합은 몇 도인지 구하세요.',
        figure: {
          tool: 'drawAngleExact',
          input: { kind: 'quad', angles }
        },
        answer: ans,
        solution: `사각형의 네 각의 크기의 합은 $360^\\circ$이므로 ㉠과 ㉡의 각도의 합은 $360^\\circ - ${a}^\\circ - ${b}^\\circ = ${ans}^\\circ$이다.`
      };
    }
  });

  // 1쪽 (8)~(10): 사각형에서 한 외각과 한 내각(또는 직각)이 주어졌을 때 나머지 두 내각 ㉠, ㉡의 합
  T.push({
    id: 'e402b04',
    name: '사각형의 두 각 ㉠과 ㉡의 각도의 합 (외각 포함)',
    pages: [1],
    level: 2,
    gen(R) {
      const useRight = R.int(0, 2) === 0; // (9)번처럼 직각 표시가 있는 경우 포함
      const ext = R.int(11, 22) * 5; // 55° ~ 110°
      const inExt = 180 - ext;
      const known = useRight ? 90 : R.int(13, 21) * 5; // 65° ~ 105°
      const ans = 360 - inExt - known;
      const c = Math.round(ans * R.pick([0.45, 0.5, 0.55]));
      const d = ans - c;
      const swap = R.int(0, 1);
      const L1 = swap ? '㉡' : '㉠';
      const L2 = swap ? '㉠' : '㉡';

      // drawPolyAngleE115H mode:'quad' 는 [왼위, 왼아래, 오른아래, 오른위] 및 extLeft / extRight 지원
      const side = R.pick(['left', 'right']);
      let angles, extLeft, extRight;
      if (side === 'left') {
        angles = [
          { val: c, label: L1 },
          { val: inExt, label: '' },
          { val: known, label: useRight ? '' : known + '°', right: useRight },
          { val: d, label: L2 }
        ];
        extLeft = ext + '°';
      } else {
        angles = [
          { val: c, label: L1 },
          { val: known, label: useRight ? '' : known + '°', right: useRight },
          { val: inExt, label: '' },
          { val: d, label: L2 }
        ];
        extRight = ext + '°';
      }

      return {
        question: '그림을 보고 ㉠과 ㉡의 각도의 합은 몇 도인지 구하세요.',
        figure: {
          tool: 'drawPolyAngleE115H',
          input: {
            mode: 'quad',
            angles,
            extLeft,
            extRight
          }
        },
        answer: ans,
        solution: `사각형의 한 내각의 크기는 $180^\\circ - ${ext}^\\circ = ${inExt}^\\circ$이므로 ㉠과 ㉡의 각도의 합은 $360^\\circ - ${inExt}^\\circ - ${known}^\\circ = ${ans}^\\circ$이다.`
      };
    }
  });

  // 2쪽 (1)~(4): 세 각의 크기가 주어질 때 삼각형이 될 수 있는 것 고르기
  T.push({
    id: 'e402b05',
    name: '삼각형이 될 수 있는 세 각 찾기',
    pages: [2],
    level: 1,
    gen(R) {
      function makeTri(sum) {
        const a = R.int(25, 110);
        const b = R.int(25, Math.min(110, sum - a - 20));
        const c = sum - a - b;
        return R.shuffle([a, b, c]);
      }
      const good = makeTri(180);
      const wrongSums = R.sample([160, 170, 175, 185, 190, 200], 5);
      const correctStr = `$${good[0]}^\\circ$, $${good[1]}^\\circ$, $${good[2]}^\\circ$`;
      const wrongStrs = wrongSums.map(s => {
        const t = makeTri(s);
        return `$${t[0]}^\\circ$, $${t[1]}^\\circ$, $${t[2]}^\\circ$`;
      });
      const { choices, answer } = H.choices(R, correctStr, wrongStrs);

      return {
        question: '세 각의 크기가 다음과 같을 때 삼각형이 될 수 있는 것을 고르세요.',
        choices,
        answer,
        solution: `삼각형의 세 각의 크기의 합은 $180^\\circ$이다. $${good[0]}^\\circ + ${good[1]}^\\circ + ${good[2]}^\\circ = 180^\\circ$이므로 삼각형이 될 수 있는 것은 ${answer}번이다.`
      };
    }
  });

  // 2쪽 (5)~(8): 네 각의 크기가 주어질 때 사각형이 될 수 있는 것 고르기
  T.push({
    id: 'e402b06',
    name: '사각형이 될 수 있는 네 각 찾기',
    pages: [2],
    level: 1,
    gen(R) {
      function makeQuad(sum) {
        const a = R.int(40, 130);
        const b = R.int(50, 120);
        const rem = sum - a - b;
        const c = R.int(40, Math.min(140, rem - 40));
        const d = rem - c;
        return R.shuffle([a, b, c, d]);
      }
      const good = makeQuad(360);
      const wrongSums = R.sample([340, 350, 355, 365, 370, 380], 5);
      const correctStr = `$${good[0]}^\\circ$, $${good[1]}^\\circ$, $${good[2]}^\\circ$, $${good[3]}^\\circ$`;
      const wrongStrs = wrongSums.map(s => {
        const q = makeQuad(s);
        return `$${q[0]}^\\circ$, $${q[1]}^\\circ$, $${q[2]}^\\circ$, $${q[3]}^\\circ$`;
      });
      const { choices, answer } = H.choices(R, correctStr, wrongStrs);

      return {
        question: '네 각의 크기가 다음과 같을 때 사각형이 될 수 있는 것을 고르세요.',
        choices,
        answer,
        solution: `사각형의 네 각의 크기의 합은 $360^\\circ$이다. $${good[0]}^\\circ + ${good[1]}^\\circ + ${good[2]}^\\circ + ${good[3]}^\\circ = 360^\\circ$이므로 사각형이 될 수 있는 것은 ${answer}번이다.`
      };
    }
  });

  // 로컬 보정(입력만): 값이 없는 칸은 넘기지 않음
  T.forEach(t => { const g = t.gen; t.gen = R => { const r = g(R), I = r.figure && r.figure.input; if (I && I.mode === 'quad') { I.extLeft = I.extLeft || ''; I.extRight = I.extRight || ''; } return r; }; });
  // 로컬 보정: 아르곤 수리 도구(Fix3)로 바꿔 씀
  T.forEach(t => { if (t.id !== 'e402b04') return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && f.tool === 'drawPolyAngleE115H') f.tool = 'drawPolyAngleE115HFix3'; return r; }; });
  // 로컬 보정(값만): e402b04 허용 조합(도구가 각도·글자를 바르게 그리는 판)
  T.forEach(t => { if (t.id !== 'e402b04') return; const OK = new Set(["90,90r,70,110|㉠,,,㉡|R","90,70,90r,110|㉡,,,㉠|L","90,75,85,110|㉡,,85°,㉠|L","90,70,90r,110|㉠,,,㉡|L","90,80,100,90|㉠,80°,,㉡|R","90,90r,70,110|㉡,,,㉠|R","90,90,90r,90|㉡,,,㉠|L","90,85,95,90|㉡,85°,,㉠|R","90,90r,90,90|㉡,,,㉠|R","90,115,65,90|㉡,,65°,㉠|L","90,90r,90,90|㉠,,,㉡|R","90,95,85,90|㉡,95°,,㉠|R","90,100,80,90|㉠,,80°,㉡|L","90,80,100,90|㉡,,100°,㉠|L","90,115,65,90|㉠,,65°,㉡|L","90,95,85,90|㉡,,85°,㉠|L","90,85,75,110|㉡,,75°,㉠|L","90,110,70,90|㉡,,70°,㉠|L","90,75,105,90|㉡,,105°,㉠|L","90,90,90r,90|㉠,,,㉡|L","90,95,65,110|㉠,,65°,㉡|L","90,100,80,90|㉡,100°,,㉠|R","90,90,70,110|㉡,90°,,㉠|R","90,80,80,110|㉠,,80°,㉡|L","90,70,90,110|㉡,,90°,㉠|L","90,95,85,90|㉠,,85°,㉡|L","90,75,105,90|㉠,75°,,㉡|R","90,90,90,90|㉡,90°,,㉠|R","90,80,100,90|㉠,,100°,㉡|L","90,90,70,110|㉡,,70°,㉠|L","90,70,90,110|㉠,70°,,㉡|R","90,95,65,110|㉡,,65°,㉠|L","90,85,75,110|㉡,85°,,㉠|R","90,70,90,110|㉠,,90°,㉡|L","90,105,75,90|㉠,105°,,㉡|R","90,85,75,110|㉠,85°,,㉡|R","90,75,105,90|㉠,,105°,㉡|L","90,105,75,90|㉡,105°,,㉠|R","90,85,95,90|㉠,,95°,㉡|L","90,75,85,110|㉡,75°,,㉠|R","90,80,80,110|㉠,80°,,㉡|R","90,95,85,90|㉠,95°,,㉡|R","90,90,90,90|㉠,90°,,㉡|R","90,90,90,90|㉠,,90°,㉡|L","90,80,80,110|㉡,,80°,㉠|L","90,75,85,110|㉠,75°,,㉡|R","90,105,75,90|㉡,,75°,㉠|L","90,75,85,110|㉠,,85°,㉡|L","90,70,90,110|㉡,70°,,㉠|R","90,110,70,90|㉠,,70°,㉡|L","90,80,80,110|㉡,80°,,㉠|R","90,90,90,90|㉡,,90°,㉠|L","90,85,95,90|㉡,,95°,㉠|L","90,85,75,110|㉠,,75°,㉡|L","90,100,80,90|㉠,100°,,㉡|R","90,90,70,110|㉠,,70°,㉡|L","90,75,105,90|㉡,75°,,㉠|R","90,85,95,90|㉠,85°,,㉡|R","90,80,100,90|㉡,80°,,㉠|R","90,100,80,90|㉡,,80°,㉠|L","90,105,75,90|㉠,,75°,㉡|L","90,90,70,110|㉠,90°,,㉡|R"]); const g = t.gen; t.gen = R => { for (let n = 0; n < 400; n++) { const r = g(R), I = r.figure.input; if (OK.has(I.angles.map(a => a.val + (a.right ? 'r' : '')).join(',') + '|' + I.angles.map(a => a.label).join(',') + '|' + (I.extLeft ? 'L' : 'R'))) return r; } throw new Error('허용 조합 없음'); }; });
  return {
    unit: 'e402b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e402b',e)}}
