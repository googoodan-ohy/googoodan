// ---- e606d
if(!CALLS['e606d']){CALLS['e606d']=1;try{
REGISTER((function (H) {
  const T = [];

  // 1쪽: 비례식 판별하기 (비례식이면 ○표, 비례식이 아니면 ×표 하시오 -> 5지선다 변형)
  T.push({
    id: 'e606d01',
    name: '비례식인지 아닌지 판별하기',
    pages: [1],
    level: 1,
    gen(R) {
      const bases = [
        [2, 3], [3, 4], [4, 5], [2, 5], [3, 7], [5, 4], [8, 9],
        [4, 3], [3, 5], [6, 7], [9, 2], [20, 7], [1, 7], [7, 5], [4, 7]
      ];
      const askTrue = R.int(0, 1) === 1;

      function makeTrue() {
        const [a, b] = R.pick(bases);
        let k1 = 1, k2 = R.int(2, 8);
        if (a * 8 > 72 || b * 8 > 72) k2 = R.int(2, 3);
        if (R.int(0, 2) === 0 && a <= 8 && b <= 9) {
          k1 = k2;
          k2 = 1;
        }
        return [a * k1, b * k1, a * k2, b * k2];
      }

      function makeFalse() {
        const [a, b] = R.pick(bases);
        const type = R.int(0, 3);
        if (type === 0) {
          const k = R.int(1, 3);
          return [a * k, b * k, b * k, a * k];
        } else if (type === 1) {
          const k1 = R.int(2, 4);
          let k2 = R.int(2, 5);
          if (k2 === k1) k2++;
          return [a, b, a * k1, b * k2];
        } else if (type === 2) {
          const k = R.int(2, 6);
          return [a, b, b * k, a * k];
        } else {
          const d = R.int(2, 7);
          return [a, b, a + d, b + d];
        }
      }

      const fmt = ([x1, y1, x2, y2]) => `$${x1} : ${y1} = ${x2} : ${y2}$`;

      let correctArr, correctStr;
      const wrongs = [];

      if (askTrue) {
        correctArr = makeTrue();
        correctStr = fmt(correctArr);
        let tries = 0;
        while (wrongs.length < 6 && tries < 100) {
          tries++;
          const w = makeFalse();
          if (w[0] * w[3] !== w[1] * w[2]) {
            const s = fmt(w);
            if (s !== correctStr && !wrongs.includes(s)) wrongs.push(s);
          }
        }
      } else {
        let tries0 = 0;
        do {
          correctArr = makeFalse();
          tries0++;
        } while (correctArr[0] * correctArr[3] === correctArr[1] * correctArr[2] && tries0 < 50);
        correctStr = fmt(correctArr);
        let tries = 0;
        while (wrongs.length < 6 && tries < 100) {
          tries++;
          const w = makeTrue();
          if (w[0] * w[3] === w[1] * w[2]) {
            const s = fmt(w);
            if (s !== correctStr && !wrongs.includes(s)) wrongs.push(s);
          }
        }
      }

      const [c1, c2, c3, c4] = correctArr;
      const f1 = H.frac(c1, c2);
      const f2 = H.frac(c3, c4);

      const question = askTrue
        ? '다음 중 비례식인 것을 고르세요.'
        : '다음 중 비례식이 아닌 것을 고르세요.';

      const solution = askTrue
        ? `$${c1} : ${c2}$와 $${c3} : ${c4}$의 비율이 $${f1}$${H.josa(f1, '으로')} 같으므로 $${c1} : ${c2} = ${c3} : ${c4}$${H.josa(c4, '은는')} 비례식이다.`
        : `$${c1} : ${c2}$의 비율은 $${f1}$이고, $${c3} : ${c4}$의 비율은 $${f2}$이므로 두 비의 비율이 달라 비례식이 아니다.`;

      const ch = H.choices(R, correctStr, wrongs);
      return {
        question,
        choices: ch.choices,
        answer: ch.answer,
        solution
      };
    }
  });

  // 2쪽: 비율이 같은 두 비를 찾아 비례식으로 나타내기
  T.push({
    id: 'e606d02',
    name: '비율이 같은 두 비를 찾아 비례식으로 나타내기',
    pages: [2],
    level: 2,
    gen(R) {
      const bases = [
        [2, 3], [7, 3], [2, 5], [6, 11], [3, 1], [3, 7],
        [9, 5], [5, 3], [2, 7], [6, 5], [3, 4], [4, 5],
        [3, 5], [4, 7], [5, 2], [7, 2], [5, 6], [4, 9]
      ];
      const [a, b] = R.pick(bases);

      const multPool = a >= 6 || b >= 9 ? [1, 2, 3, 4, 5] : [1, 2, 3, 4, 5, 6, 7];
      const [m1, m2] = R.sample(multPool, 2);
      const r1 = [a * m1, b * m1];
      const r2 = [a * m2, b * m2];

      const distCandidates = [
        [a + 1, b],
        [a, b + 1],
        [a * 2 + 1, b * 2],
        [a * 2, b * 2 + 1],
        [a * 3, b * 2],
        [a * 2, b * 3],
        [b * 2, a * 2],
        [a + 2, b + 2],
        [a * 3 + 1, b * 3],
        [a * 4, b * 3]
      ];

      const distractors = [];
      for (const [da, db] of R.shuffle(distCandidates)) {
        if (da >= 1 && db >= 1 && da <= 60 && db <= 60) {
          if (da * b !== db * a) {
            if (!distractors.some(([x, y]) => x * db === y * da)) {
              distractors.push([da, db]);
              if (distractors.length === 2) break;
            }
          }
        }
      }

      const fourRatios = R.shuffle([r1, r2, distractors[0], distractors[1]]);
      const s = (r) => `${r[0]} : ${r[1]}`;

      const idx1 = fourRatios.indexOf(r1);
      const idx2 = fourRatios.indexOf(r2);
      const firstR = idx1 < idx2 ? r1 : r2;
      const secondR = idx1 < idx2 ? r2 : r1;

      const correct = `$${s(firstR)} = ${s(secondR)}$`;

      const wrongs = [];
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          if (i === j) continue;
          const ri = fourRatios[i];
          const rj = fourRatios[j];
          if ((ri === r1 && rj === r2) || (ri === r2 && rj === r1)) continue;
          const wStr = `$${s(ri)} = ${s(rj)}$`;
          if (!wrongs.includes(wStr)) wrongs.push(wStr);
        }
      }

      const figure = {
        tool: 'drawPropBoxE225H',
        input: {
          mode: 'box',
          lines: fourRatios.map(s),
          cols: 2,
          borderColor: R.pick(['파랑', '초록', '주황', '분홍']),
          rounded: true
        }
      };

      const ratioTex = H.frac(a, b);
      const question = '비율이 같은 두 비를 찾아 비례식으로 바르게 나타낸 것을 고르세요.';
      const solution = `$${s(firstR)}$${H.josa(String(firstR[1]), '과와')} $${s(secondR)}$의 비율이 $${ratioTex}$${H.josa(ratioTex, '으로')} 같으므로 비례식으로 나타내면 $${s(firstR)} = ${s(secondR)}$이다.`;

      const ch = H.choices(R, correct, wrongs);
      return {
        question,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution
      };
    }
  });

  return {
    unit: 'e606d',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e606d',e)}}
