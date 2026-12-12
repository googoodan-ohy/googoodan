(()=>{})();

(function (REGISTER0, H) {
const DEC = (m) => { const v = +(+m).toFixed(9); if ((String(v).split('.')[1] || '').length > 4) throw new Error('긴 소수'); return String(v); };
const SUP = { 2: '²', 3: '³' };
const UNIT = (s) => s.replace(/(c?m)\$\^\{([23])\}\$\$/g, (a, u, n) => u + SUP[n]).replace(/(\$[^$]*\\(?:right\)|pi))\s+(c?m)\^\{([23])\}$/, (a, e, u, n) => e + '$ ' + u + SUP[n]).replace(/\$ (c?m)\^\{([23])\}/g, (a, u, n) => '$ ' + u + SUP[n])
  .replace('길이뿐만 아니라 모든 내각의 크기도 같아야', '길이와 모든 내각의 크기가 각각 같아야').replace('크기뿐만 아니라 모든 변의 길이도 같아야', '크기와 모든 변의 길이가 각각 같아야').replace('모두 고른 것을 찾으세요', '모두 고른 것을 고르세요').replace(/\\;/g, '\\quad ');
const VAL = (c) => { const t = c.replace(/\$/g, '').replace(/\\times/g, '*').replace(/\^\{(\d+)\}/g, '**$1'); return /^[\d\s*]+$/.test(t) ? Function('return ' + t)() : c; };
const TX = (s) => typeof s !== 'string' ? s : UNIT(s).replace(/\d+\.\d{7,}/g, DEC).split('$').map((p, i) => i % 2 ? p.replace(/\/\//g, '\\parallel ').replace(/\^\{o\}/g, '^{\\circ}').replace(/\^\{circ\}/g, '^{\\circ}').replace(/\\angle(?=[A-Z])/g, '\\angle ') : p.replace(/\/\//g, '∥')).join('$');
const FIX = (g) => { const orig = g.make; const gd = H.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = TX(r.question); r.solution = TX(r.solution); if (r.choices) { r.choices = r.choices.map(TX); if (new Set(r.choices.map(VAL)).size < r.choices.length) throw new Error('보기 같은 값'); }
  else if (typeof r.answer === 'number') r.answer = +DEC(r.answer.toFixed(10)); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER) {
REGISTER((function (H) {
  const T = [];
  const KOR_N = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구', '십', '십일', '십이', '십삼', '십사', '십오', '십육', '십칠', '십팔', '십구', '이십'];
  const polyName = (n) => KOR_N[n] + '각형';
  const solidName = (kind, n) => KOR_N[n] + '각' + (kind === 'prism' ? '기둥' : kind === 'pyramid' ? '뿔' : '뿔대');
  const faceCountName = (f) => KOR_N[f] + '면체';
  const getF = (kind, n) => (kind === 'pyramid' ? n + 1 : n + 2);
  const getE = (kind, n) => (kind === 'pyramid' ? 2 * n : 3 * n);
  const getV = (kind, n) => (kind === 'pyramid' ? n + 1 : 2 * n);
  T.push({
    id: 'polyhedron01',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const sides = R.pick([3, 4, 5, 6]);
        const vertexAtApex = R.int(0, 1) === 1;
        const perm = R.shuffle([
          { k: 'edge', name: '모서리' },
          { k: 'vertex', name: '꼭짓점' },
          { k: 'face', name: '면' }
        ]);
        const sym = ['ㄱ', 'ㄴ', 'ㄷ'];
        const map = {};
        perm.forEach((p, idx) => { map[p.k] = sym[idx]; });
        const labels = [map.edge, map.vertex, map.face];
        const correct = `ㄱ: ${perm[0].name}, ㄴ: ${perm[1].name}, ㄷ: ${perm[2].name}`;
        const allPerms = [
          ['모서리', '꼭짓점', '면'],
          ['모서리', '면', '꼭짓점'],
          ['꼭짓점', '모서리', '면'],
          ['꼭짓점', '면', '모서리'],
          ['면', '모서리', '꼭짓점'],
          ['면', '꼭짓점', '모서리']
        ];
        const wrongs = allPerms
          .map(a => `ㄱ: ${a[0]}, ㄴ: ${a[1]}, ㄷ: ${a[2]}`)
          .filter(s => s !== correct);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 그림의 다면체에서 ㄱ, ㄴ, ㄷ에 알맞은 말을 바르게 짝지은 것을 고르세요.`,
          figure: { tool: 'drawPyramidTermsC12a', input: { sides, vertexAtApex, labels } },
          choices: ch.choices,
          answer: ch.answer,
          solution: `다각형을 이루는 선분은 모서리, 선분의 끝점은 꼭짓점, 다각형 모양의 평평한 부분은 면이므로 ${correct}이다.`
        };
      }
      const polyPool = [
        '삼각기둥', '사각기둥', '오각기둥', '육각기둥', '칠각기둥', '팔각기둥',
        '삼각뿔', '사각뿔', '오각뿔', '육각뿔', '칠각뿔',
        '삼각뿔대', '사각뿔대', '오각뿔대', '육각뿔대',
        '직육면체', '정육면체', '정사면체', '정팔면체'
      ];
      const nonPolyPool = [
        '원기둥', '원뿔', '원뿔대', '구', '반구',
        '정삼각형', '직사각형', '오각형', '육각형', '팔각형', '원', '부채꼴'
      ];
      if (mode === 2) {
        const k = R.int(1, 4);
        const pPick = R.sample(polyPool, k);
        const npPick = R.sample(nonPolyPool, 5 - k);
        const items = R.shuffle([...pPick, ...npPick]);
        const kor = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
        const box = items.map((x, i) => `${kor[i]}. ${x}`).join('\n');
        const askNot = R.int(0, 1) === 1;
        if (!askNot) {
          return {
            question: `다음 보기 중 다면체인 것은 모두 몇 개인지 구하세요.\n${box}`,
            answer: k,
            solution: `다면체는 다각형인 면으로만 둘러싸인 입체도형이므로 ${pPick.join(', ')}의 $${k}$개이다.`
          };
        } else {
          return {
            question: `다음 보기 중 다면체가 아닌 것은 모두 몇 개인지 구하세요.\n${box}`,
            answer: 5 - k,
            solution: `평면도형이거나 곡면으로 둘러싸인 입체도형은 다면체가 아니므로 다면체가 아닌 것은 ${npPick.join(', ')}의 $${5 - k}$개이다.`
          };
        }
      } else {
        const askPoly = R.int(0, 1) === 1;
        if (askPoly) {
          const correct = R.pick(polyPool);
          const wrongs = R.sample(nonPolyPool, 4);
          const ch = H.choices(R, correct, wrongs);
          return {
            question: `다음 중 다면체인 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `다각형인 면으로만 둘러싸인 입체도형은 ${correct}이다.`
          };
        } else {
          const correct = R.pick(nonPolyPool);
          const wrongs = R.sample(polyPool, 4);
          const ch = H.choices(R, correct, wrongs);
          return {
            question: `다음 중 다면체가 아닌 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `${correct}${H.josa(correct, '은는')} 다각형인 면으로만 둘러싸인 입체도형이 아니므로 다면체가 아니다.`
          };
        }
      }
    }
  });
  T.push({
    id: 'polyhedron02',
    gen(R) {
      const withFig = R.int(0, 1) === 1;
      const kind = R.pick(['prism', 'pyramid', 'frustum']);
      const sides = withFig ? R.int(3, 6) : R.int(3, 12);
      const sName = solidName(kind, sides);
      const ans = getF(kind, sides);
      const fName = faceCountName(ans);
      const askStyle = R.int(1, 3);
      const solBase = kind === 'pyramid'
        ? `${sName}은 밑면이 $1$개, 옆면이 $${sides}$개이므로 면의 개수는 $${sides}+1=${ans}$이고 ${fName}이다.`
        : `${sName}은 밑면이 $2$개, 옆면이 $${sides}$개이므로 면의 개수는 $${sides}+2=${ans}$이고 ${fName}이다.`;
      if (withFig) {
        const showName = R.int(0, 1) === 1;
        const fig = { tool: 'drawPolyhedron', input: { kind, sides } };
        if (askStyle === 1) {
          return {
            question: showName
              ? `다음 그림과 같은 ${sName}의 면의 개수를 구하세요.`
              : `다음 그림과 같은 입체도형의 면의 개수를 구하세요.`,
            figure: fig,
            answer: ans,
            solution: solBase
          };
        } else {
          const wrongs = [ans - 2, ans - 1, ans + 1, ans + 2, sides * 2].filter(x => x >= 4 && x !== ans).map(faceCountName);
          const ch = H.choices(R, fName, wrongs);
          return {
            question: showName
              ? `다음 그림과 같은 ${sName}${H.josa(sName, '은는')} 몇 면체인지 고르세요.`
              : `다음 그림의 입체도형은 몇 면체인지 고르세요.`,
            figure: fig,
            choices: ch.choices,
            answer: ch.answer,
            solution: solBase
          };
        }
      } else {
        if (askStyle === 1) {
          return {
            question: `${sName}의 면의 개수를 구하세요.`,
            answer: ans,
            solution: solBase
          };
        } else if (askStyle === 2) {
          const wrongs = [ans - 2, ans - 1, ans + 1, ans + 2, sides * 2].filter(x => x >= 4 && x !== ans).map(faceCountName);
          const ch = H.choices(R, fName, wrongs);
          return {
            question: `${sName}${H.josa(sName, '은는')} 몇 면체인지 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: solBase
          };
        } else {
          return {
            question: `${sName}${H.josa(sName, '이가')} $a$면체일 때, $a$의 값을 구하세요.`,
            answer: ans,
            solution: `${solBase} 따라서 $a=${ans}$이다.`
          };
        }
      }
    }
  });
  T.push({
    id: 'polyhedron03',
    gen(R) {
      const targetF = R.int(5, 12);
      const targetName = faceCountName(targetF);
      const matchSolids = [
        { kind: 'pyramid', n: targetF - 1 },
        { kind: 'prism', n: targetF - 2 },
        { kind: 'frustum', n: targetF - 2 }
      ].filter(x => x.n >= 3);
      const nonMatchSolids = [];
      for (const k of ['prism', 'pyramid', 'frustum']) {
        for (let n = 3; n <= 12; n++) {
          if (getF(k, n) !== targetF) nonMatchSolids.push({ kind: k, n });
        }
      }
      const mode = R.int(1, 3);
      const expr = R.int(0, 1) === 0 ? `면이 $${targetF}$개인 다면체` : `${targetName}`;
      if (mode === 1) {
        const cObj = R.pick(matchSolids);
        const correct = solidName(cObj.kind, cObj.n);
        const wObjs = R.sample(nonMatchSolids, 4);
        const wrongs = wObjs.map(o => solidName(o.kind, o.n));
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 중 ${expr}인 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${correct}의 면의 개수는 $${targetF}$이므로 ${targetName}이다.`
        };
      } else if (mode === 2 && matchSolids.length >= 3) {
        const wObj = R.pick(nonMatchSolids);
        const correct = solidName(wObj.kind, wObj.n);
        const extras = [
          ...matchSolids.map(o => solidName(o.kind, o.n)),
          targetF === 6 ? '정육면체' : targetF === 5 ? '정사각뿔' : '정' + solidName('prism', targetF - 2)
        ];
        const ch = H.choices(R, correct, extras);
        return {
          question: `다음 중 ${expr}${H.josa(expr, '이가')} 아닌 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${correct}의 면의 개수는 $${getF(wObj.kind, wObj.n)}$이므로 ${targetName}가 아니다.`
        };
      } else {
        const cnt = R.int(1, Math.min(3, matchSolids.length));
        const mPick = R.sample(matchSolids, cnt);
        const nmPick = R.sample(nonMatchSolids, 5 - cnt);
        const items = R.shuffle([...mPick, ...nmPick]);
        const kor = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
        const box = items.map((o, i) => `${kor[i]}. ${solidName(o.kind, o.n)}`).join('\n');
        const mNames = mPick.map(o => solidName(o.kind, o.n)).join(', ');
        return {
          question: `다음 보기 중 ${expr}는 모두 몇 개인지 구하세요.\n${box}`,
          answer: cnt,
          solution: `각 입체도형의 면의 개수를 구하면 ${expr}인 것은 ${mNames}의 $${cnt}$개이다.`
        };
      }
    }
  });
  T.push({
    id: 'polyhedron04',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const kind = R.pick(['prism', 'pyramid', 'frustum']);
        const sides = R.int(3, 6);
        const sName = solidName(kind, sides);
        const ans = getE(kind, sides);
        const fml = kind === 'pyramid' ? `${sides}\\times 2=${ans}` : `${sides}\\times 3=${ans}`;
        const showName = R.int(0, 1) === 1;
        return {
          question: showName
            ? `다음 그림과 같은 ${sName}의 모서리의 개수를 구하세요.`
            : `다음 그림과 같은 입체도형의 모서리의 개수를 구하세요.`,
          figure: { tool: 'drawPolyhedron', input: { kind, sides } },
          answer: ans,
          solution: `주어진 입체도형은 ${sName}이므로 모서리의 개수는 $${fml}$이다.`
        };
      } else {
        const targetE = R.pick([6, 8, 9, 10, 12, 15, 16, 18, 20, 21, 24, 27, 30]);
        const matches = [];
        const nonMatches = [];
        for (const k of ['prism', 'pyramid', 'frustum']) {
          for (let n = 3; n <= 15; n++) {
            if (getE(k, n) === targetE) matches.push({ kind: k, n });
            else if (n <= 12) nonMatches.push({ kind: k, n });
          }
        }
        if (mode === 2) {
          const cObj = R.pick(matches);
          const correct = solidName(cObj.kind, cObj.n);
          const wrongs = R.sample(nonMatches, 4).map(o => solidName(o.kind, o.n));
          const ch = H.choices(R, correct, wrongs);
          return {
            question: `다음 중 모서리의 개수가 $${targetE}$인 다면체를 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `${correct}의 모서리의 개수는 $${targetE}$이다.`
          };
        } else {
          const cnt = R.int(1, Math.min(3, matches.length));
          const mPick = R.sample(matches, cnt);
          const nmPick = R.sample(nonMatches, 5 - cnt);
          const items = R.shuffle([...mPick, ...nmPick]);
          const kor = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
          const box = items.map((o, i) => `${kor[i]}. ${solidName(o.kind, o.n)}`).join('\n');
          const mNames = mPick.map(o => solidName(o.kind, o.n)).join(', ');
          return {
            question: `다음 보기 중에서 모서리의 개수가 $${targetE}$인 다면체는 모두 몇 개인지 구하세요.\n${box}`,
            answer: cnt,
            solution: `모서리의 개수가 $${targetE}$인 다면체는 ${mNames}의 $${cnt}$개이다.`
          };
        }
      }
    }
  });
  T.push({
    id: 'polyhedron05',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const kind = R.pick(['prism', 'pyramid', 'frustum']);
        const sides = R.int(3, 6);
        const sName = solidName(kind, sides);
        const ans = getV(kind, sides);
        const fml = kind === 'pyramid' ? `${sides}+1=${ans}` : `${sides}\\times 2=${ans}`;
        const showName = R.int(0, 1) === 1;
        return {
          question: showName
            ? `다음 그림과 같은 ${sName}의 꼭짓점의 개수를 구하세요.`
            : `다음 그림과 같은 다면체의 꼭짓점의 개수를 구하세요.`,
          figure: { tool: 'drawPolyhedron', input: { kind, sides } },
          answer: ans,
          solution: `주어진 다면체는 ${sName}이므로 꼭짓점의 개수는 $${fml}$이다.`
        };
      } else {
        const targetV = R.pick([4, 6, 7, 8, 9, 10, 12, 14, 16, 18, 20]);
        const matches = [];
        const nonMatches = [];
        for (const k of ['prism', 'pyramid', 'frustum']) {
          for (let n = 3; n <= 19; n++) {
            if (getV(k, n) === targetV) matches.push({ kind: k, n });
            else if (n <= 13) nonMatches.push({ kind: k, n });
          }
        }
        if (mode === 2) {
          const cObj = R.pick(matches);
          const correct = solidName(cObj.kind, cObj.n);
          const wrongs = R.sample(nonMatches, 4).map(o => solidName(o.kind, o.n));
          const ch = H.choices(R, correct, wrongs);
          return {
            question: `다음 중 꼭짓점의 개수가 $${targetV}$인 다면체를 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `${correct}의 꼭짓점의 개수는 $${targetV}$이다.`
          };
        } else {
          const cnt = R.int(1, Math.min(3, matches.length));
          const mPick = R.sample(matches, cnt);
          const nmPick = R.sample(nonMatches, 5 - cnt);
          const items = R.shuffle([...mPick, ...nmPick]);
          const kor = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
          const box = items.map((o, i) => `${kor[i]}. ${solidName(o.kind, o.n)}`).join('\n');
          const mNames = mPick.map(o => solidName(o.kind, o.n)).join(', ');
          return {
            question: `다음 보기 중 꼭짓점의 개수가 $${targetV}$인 다면체는 모두 몇 개인지 구하세요.\n${box}`,
            answer: cnt,
            solution: `꼭짓점의 개수가 $${targetV}$인 다면체는 ${mNames}의 $${cnt}$개이다.`
          };
        }
      }
    }
  });
  T.push({
    id: 'polyhedron06',
    gen(R) {
      const kind = R.pick(['prism', 'pyramid', 'frustum']);
      const n = R.int(3, 14);
      const sName = solidName(kind, n);
      const F = getF(kind, n);
      const V = getV(kind, n);
      const E = getE(kind, n);
      const mode = R.int(1, 3);
      if (mode === 1) {
        const op = R.pick(['sum', 'euler', 'two']);
        if (op === 'sum') {
          const ans = F + V + E;
          return {
            question: `${sName}${H.josa(sName, '이가')} $a$면체이고, 꼭짓점의 개수를 $b$, 모서리의 개수를 $c$라 할 때, $a+b+c$의 값을 구하세요.`,
            answer: ans,
            solution: `${sName}은 $${F}$면체이므로 $a=${F}$, 꼭짓점의 개수는 $b=${V}$, 모서리의 개수는 $c=${E}$이다. 따라서 $a+b+c=${F}+${V}+${E}=${ans}$이다.`
          };
        } else if (op === 'euler') {
          const ans = V - E + F;
          return {
            question: `${sName}의 면의 개수를 $f$, 꼭짓점의 개수를 $v$, 모서리의 개수를 $e$라 할 때, $v-e+f$의 값을 구하세요.`,
            answer: ans,
            solution: `${sName}에서 $f=${F}$, $v=${V}$, $e=${E}$이므로 $v-e+f=${V}-${E}+${F}=${ans}$이다.`
          };
        } else {
          const ans = V + E;
          return {
            question: `${sName}의 꼭짓점의 개수를 $a$, 모서리의 개수를 $b$라 할 때, $a+b$의 값을 구하세요.`,
            answer: ans,
            solution: `${sName}의 꼭짓점의 개수는 $a=${V}$, 모서리의 개수는 $b=${E}$이므로 $a+b=${V}+${E}=${ans}$이다.`
          };
        }
      } else if (mode === 2) {
        const given = R.pick(['F', 'V', 'E']);
        const ask = R.pick(['F', 'V', 'E'].filter(x => x !== given));
        const gLabel = given === 'F' ? '면의 개수' : given === 'V' ? '꼭짓점의 개수' : '모서리의 개수';
        const gVal = given === 'F' ? F : given === 'V' ? V : E;
        const aLabel = ask === 'F' ? '면의 개수' : ask === 'V' ? '꼭짓점의 개수' : '모서리의 개수';
        const aVal = ask === 'F' ? F : ask === 'V' ? V : E;
        const kName = kind === 'prism' ? '각기둥' : kind === 'pyramid' ? '각뿔' : '각뿔대';
        return {
          question: `${gLabel}가 $${gVal}$인 ${kName}의 ${aLabel}를 구하세요.`,
          answer: aVal,
          solution: `${gLabel}가 $${gVal}$인 ${kName}은 ${sName}이다. 따라서 ${sName}의 ${aLabel}는 $${aVal}$이다.`
        };
      } else {
        const n1 = R.int(3, 12);
        const n2 = R.int(3, 12);
        const k1 = R.pick(['prism', 'pyramid', 'frustum']);
        const k2 = R.pick(['prism', 'pyramid', 'frustum']);
        const s1 = solidName(k1, n1);
        const s2 = solidName(k2, n2);
        const prop1 = R.pick(['면', '꼭짓점', '모서리']);
        const prop2 = R.pick(['면', '꼭짓점', '모서리']);
        const v1 = prop1 === '면' ? getF(k1, n1) : prop1 === '꼭짓점' ? getV(k1, n1) : getE(k1, n1);
        const v2 = prop2 === '면' ? getF(k2, n2) : prop2 === '꼭짓점' ? getV(k2, n2) : getE(k2, n2);
        const ans = v1 + v2;
        return {
          question: `${s1}의 ${prop1}의 개수를 $a$, ${s2}의 ${prop2}의 개수를 $b$라 할 때, $a+b$의 값을 구하세요.`,
          answer: ans,
          solution: `${s1}의 ${prop1}의 개수는 $a=${v1}$, ${s2}의 ${prop2}의 개수는 $b=${v2}$이므로 $a+b=${v1}+${v2}=${ans}$이다.`
        };
      }
    }
  });
  T.push({
    id: 'polyhedron07',
    gen(R) {
      const cat = R.pick(['rect', 'tri', 'trap', 'quad']);
      const prisms = [3, 4, 5, 6, 7, 8, 9, 10, 11].map(n => solidName('prism', n)).concat(['직육면체', '정육면체']);
      const pyramids = [3, 4, 5, 6, 7, 8, 9, 10, 11].map(n => solidName('pyramid', n));
      const frustums = [3, 4, 5, 6, 7, 8, 9, 10, 11].map(n => solidName('frustum', n));
      const nonPolys = ['원기둥', '원뿔', '원뿔대', '구', '사각형', '정삼각형'];
      let targetDesc, matchPool, nonMatchPool, reason;
      if (cat === 'rect') {
        targetDesc = '옆면의 모양이 직사각형인 다면체';
        matchPool = prisms;
        nonMatchPool = [...pyramids, ...frustums, ...nonPolys];
        reason = '옆면의 모양이 직사각형인 다면체는 각기둥(직육면체, 정육면체 포함)이다.';
      } else if (cat === 'tri') {
        targetDesc = '옆면의 모양이 삼각형인 다면체';
        matchPool = pyramids;
        nonMatchPool = [...prisms, ...frustums, ...nonPolys];
        reason = '옆면의 모양이 삼각형인 다면체는 각뿔이다.';
      } else if (cat === 'trap') {
        targetDesc = '옆면의 모양이 직사각형이 아닌 사다리꼴인 다면체';
        matchPool = frustums;
        nonMatchPool = [...prisms, ...pyramids, ...nonPolys];
        reason = '옆면의 모양이 직사각형이 아닌 사다리꼴인 다면체는 각뿔대이다.';
      } else {
        targetDesc = '옆면의 모양이 사각형인 다면체';
        matchPool = [...prisms, ...frustums];
        nonMatchPool = [...pyramids, ...nonPolys];
        reason = '옆면의 모양이 사각형인 다면체는 각기둥과 각뿔대이다.';
      }
      const mode = R.int(1, 2);
      if (mode === 1) {
        const correct = R.pick(matchPool);
        const wrongs = R.sample(nonMatchPool, 4);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 중 ${targetDesc}를 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${reason} 따라서 조건을 만족하는 다면체는 ${correct}이다.`
        };
      } else {
        const total = R.pick([5, 6, 8]);
        const cnt = R.int(1, total - 2);
        const mPick = R.sample(matchPool, cnt);
        const nmPick = R.sample(nonMatchPool, total - cnt);
        const items = R.shuffle([...mPick, ...nmPick]);
        const kor = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'];
        const box = items.map((x, i) => `${kor[i]}. ${x}`).join('\n');
        return {
          question: `다음 보기 중에서 ${targetDesc}는 모두 몇 개인지 구하세요.\n${box}`,
          answer: cnt,
          solution: `${reason} 따라서 보기 중 해당하는 다면체는 ${mPick.join(', ')}의 $${cnt}$개이다.`
        };
      }
    }
  });
  ;
  T.push({
    id: 'polyhedron09',
    gen(R) {
      const sub = R.int(1, 3);
      if (sub === 1) {
        const askTwo = R.int(0, 1) === 1;
        const twoBases = [3, 4, 5, 6, 7, 8, 9, 10, 11].flatMap(n => [solidName('prism', n), solidName('frustum', n)]);
        const oneBase = [3, 4, 5, 6, 7, 8, 9, 10, 11].map(n => solidName('pyramid', n));
        const matchPool = askTwo ? twoBases : oneBase;
        const nonMatchPool = askTwo ? oneBase : twoBases;
        const desc = askTwo ? '밑면이 $2$개인 다면체' : '밑면이 $1$개인 다면체';
        const total = R.pick([6, 8]);
        const cnt = R.int(1, total - 2);
        const mPick = R.sample(matchPool, cnt);
        const nmPick = R.sample(nonMatchPool, total - cnt);
        const items = R.shuffle([...mPick, ...nmPick]);
        const kor = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'];
        const box = items.map((x, i) => `${kor[i]}. ${x}`).join('\n');
        return {
          question: `다음 보기 중 ${desc}는 모두 몇 개인지 구하세요.\n${box}`,
          answer: cnt,
          solution: `각기둥과 각뿔대는 밑면이 $2$개이고 각뿔은 밑면이 $1$개이므로 ${desc}는 ${mPick.join(', ')}의 $${cnt}$개이다.`
        };
      } else if (sub === 2) {
        const n = R.int(3, 8);
        const pName = polyName(n);
        const matchPool = [solidName('prism', n), solidName('pyramid', n), solidName('frustum', n)];
        const nonMatchPool = [];
        for (let m = 3; m <= 9; m++) {
          if (m !== n) {
            nonMatchPool.push(solidName('prism', m), solidName('pyramid', m), solidName('frustum', m));
          }
        }
        const cnt = R.int(1, 3);
        const mPick = R.sample(matchPool, cnt);
        const nmPick = R.sample(nonMatchPool, 6 - cnt);
        const items = R.shuffle([...mPick, ...nmPick]);
        const kor = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'];
        const box = items.map((x, i) => `${kor[i]}. ${x}`).join('\n');
        return {
          question: `다음 보기 중 밑면의 모양이 ${pName}인 다면체는 모두 몇 개인지 구하세요.\n${box}`,
          answer: cnt,
          solution: `밑면의 모양이 ${pName}인 다면체는 ${mPick.join(', ')}의 $${cnt}$개이다.`
        };
      } else {
        const fType = R.pick(['tri', 'sq', 'pent']);
        let desc, matchPool, nonMatchPool;
        if (fType === 'tri') {
          desc = '모든 면이 정삼각형인 정다면체';
          matchPool = ['정사면체', '정팔면체', '정이십면체'];
          nonMatchPool = ['정육면체', '정십이면체', '삼각기둥', '삼각뿔대', '사각뿔', '육각기둥'];
        } else if (fType === 'sq') {
          desc = '모든 면이 정사각형인 정다면체';
          matchPool = ['정육면체'];
          nonMatchPool = ['정사면체', '정팔면체', '정십이면체', '정이십면체', '사각뿔', '사각뿔대', '삼각기둥'];
        } else {
          desc = '모든 면이 정오각형인 정다면체';
          matchPool = ['정십이면체'];
          nonMatchPool = ['정사면체', '정육면체', '정팔면체', '정이십면체', '오각기둥', '오각뿔', '오각뿔대'];
        }
        const correct = R.pick(matchPool);
        const wrongs = R.sample(nonMatchPool, 4);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 중 ${desc}를 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${desc}는 ${correct}이다.`
        };
      }
    }
  });
  ;
  T.push({
    id: 'polyhedron11',
    gen(R) {
      const REG = [
        { name: '정사면체', face: '정삼각형', m: 3, f: 4, v: 4, e: 6 },
        { name: '정육면체', face: '정사각형', m: 3, f: 6, v: 8, e: 12 },
        { name: '정팔면체', face: '정삼각형', m: 4, f: 8, v: 6, e: 12 },
        { name: '정십이면체', face: '정오각형', m: 3, f: 12, v: 20, e: 30 },
        { name: '정이십면체', face: '정삼각형', m: 5, f: 20, v: 12, e: 30 }
      ];
      const mode = R.int(1, 3);
      if (mode === 1) {
        const sub = R.int(1, 4);
        const box = `ㄱ. 정사면체   ㄴ. 정육면체   ㄷ. 정팔면체\nㄹ. 정십이면체   ㅁ. 정이십면체`;
        if (sub === 1) {
          const m = R.pick([3, 4, 5]);
          const ans = m === 3 ? 3 : 1;
          const names = REG.filter(x => x.m === m).map(x => x.name).join(', ');
          return {
            question: `다음 보기의 정다면체 중 한 꼭짓점에 모인 면의 개수가 $${m}$인 것은 모두 몇 개인지 구하세요.\n${box}`,
            answer: ans,
            solution: `한 꼭짓점에 모인 면의 개수가 $${m}$인 정다면체는 ${names}의 $${ans}$개이다.`
          };
        } else if (sub === 2) {
          const m = R.pick([3, 4, 5]);
          const ans = 5 - (m === 3 ? 3 : 1);
          const names = REG.filter(x => x.m !== m).map(x => x.name).join(', ');
          return {
            question: `다음 보기의 정다면체 중 한 꼭짓점에 모인 면의 개수가 $${m}$가 아닌 것은 모두 몇 개인지 구하세요.\n${box}`,
            answer: ans,
            solution: `한 꼭짓점에 모인 면의 개수가 $${m}$가 아닌 정다면체는 ${names}의 $${ans}$개이다.`
          };
        } else if (sub === 3) {
          const m = R.pick([4, 5]);
          const correct = REG.find(x => x.m === m).name;
          const wrongs = REG.filter(x => x.m !== m).map(x => x.name);
          const ch = H.choices(R, correct, wrongs);
          return {
            question: `정다면체 중 한 꼭짓점에 모인 면의 개수가 $${m}$인 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `한 꼭짓점에 모인 면의 개수가 $${m}$인 정다면체는 ${correct}이다.`
          };
        } else {
          const fShape = R.pick(['정삼각형', '정사각형', '정오각형']);
          const matched = REG.filter(x => x.face === fShape);
          const ans = matched.length;
          return {
            question: `다음 보기의 정다면체 중 면의 모양이 ${fShape}인 것은 모두 몇 개인지 구하세요.\n${box}`,
            answer: ans,
            solution: `면의 모양이 ${fShape}인 정다면체는 ${matched.map(x => x.name).join(', ')}의 $${ans}$개이다.`
          };
        }
      } else if (mode === 2) {
        const sub = R.int(1, 2);
        if (sub === 1) {
          const item = R.pick(REG);
          const correct = `면의 모양: ${item.face}, 한 꼭짓점에 모인 면의 개수: $${item.m}$`;
          const pool = [];
          for (const fs of ['정삼각형', '정사각형', '정오각형', '정육각형']) {
            for (const mv of [3, 4, 5, 6]) {
              const s = `면의 모양: ${fs}, 한 꼭짓점에 모인 면의 개수: $${mv}$`;
              if (s !== correct) pool.push(s);
            }
          }
          const ch = H.choices(R, correct, R.sample(pool, 6));
          return {
            question: `${item.name}의 면의 모양과 한 꼭짓점에 모인 면의 개수를 바르게 짝지은 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `${item.name}의 면의 모양은 ${item.face}이고, 한 꼭짓점에 모인 면의 개수는 $${item.m}$이다.`
          };
        } else {
          const [p1, p2] = R.sample(REG, 2);
          const ans = p1.m + p2.m;
          return {
            question: `${p1.name}의 한 꼭짓점에 모인 면의 개수를 $a$, ${p2.name}의 한 꼭짓점에 모인 면의 개수를 $b$라 할 때, $a+b$의 값을 구하세요.`,
            answer: ans,
            solution: `${p1.name}의 한 꼭짓점에 모인 면의 개수는 $a=${p1.m}$이고, ${p2.name}의 한 꼭짓점에 모인 면의 개수는 $b=${p2.m}$이므로 $a+b=${p1.m}+${p2.m}=${ans}$이다.`
          };
        }
      } else {
        const truePool = [
          '정다면체는 정사면체, 정육면체, 정팔면체, 정십이면체, 정이십면체의 $5$가지뿐이다.',
          '정다면체의 한 면이 될 수 있는 다각형은 정삼각형, 정사각형, 정오각형뿐이다.',
          '정다면체는 모든 면이 합동인 정다각형이고 각 꼭짓점에 모인 면의 개수가 같다.',
          '한 꼭짓점에 $3$개의 면이 모이는 정다면체는 정사면체, 정육면체, 정십이면체의 $3$가지이다.',
          '한 꼭짓점에 $4$개의 면이 모이는 정다면체는 정팔면체뿐이다.',
          '한 꼭짓점에 $5$개의 면이 모이는 정다면체는 정이십면체뿐이다.',
          '면의 모양이 정삼각형인 정다면체는 정사면체, 정팔면체, 정이십면체의 $3$가지이다.',
          '면의 모양이 정오각형인 정다면체는 정십이면체뿐이다.',
          '면의 모양이 정사각형인 정다면체는 정육면체뿐이다.'
        ];
        const falsePool = [
          '정다면체의 한 면이 될 수 있는 다각형은 정삼각형, 정사각형, 정오각형, 정육각형이다.',
          '정다면체의 각 꼭짓점에 모인 면의 개수는 $6$개이다.',
          '정다면체에서 각 꼭짓점에 모인 면의 개수는 서로 다를 수 있다.',
          '한 꼭짓점에 $3$개의 면이 모이는 정다면체는 $1$개이다.',
          '정다면체의 한 면이 될 수 있는 다각형은 정삼각형, 정사각형뿐이다.',
          '한 꼭짓점에 $4$개의 면이 모이는 정다면체는 정사면체와 정팔면체의 $2$가지이다.',
          '모든 면이 합동인 정다각형으로 이루어진 다면체는 항상 정다면체이다.',
          '정육각형으로 이루어진 정다면체도 존재한다.',
          '정십이면체의 각 면의 모양은 정삼각형이다.',
          '정이십면체의 한 꼭짓점에 모인 면의 개수는 $4$이다.'
        ];
        const askTrue = R.int(0, 1) === 1;
        if (askTrue) {
          const correct = R.pick(truePool);
          const wrongs = R.sample(falsePool, 4);
          const ch = H.choices(R, correct, wrongs);
          return {
            question: `다음 중 정다면체에 대한 설명으로 옳은 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `${correct}`
          };
        } else {
          const correct = R.pick(falsePool);
          const wrongs = R.sample(truePool, 4);
          const ch = H.choices(R, correct, wrongs);
          return {
            question: `다음 중 정다면체에 대한 설명으로 옳지 않은 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `정다면체는 모든 면이 합동인 정다각형(정삼각형, 정사각형, 정오각형)이고 각 꼭짓점에 모인 면의 개수가($3$개, $4$개, $5$개 중 하나로) 같은 다면체이다. 따라서 옳지 않은 것은 '${correct}'이다.`
          };
        }
      }
    }
  });
  return {
    unit: 'm1_polyhedron',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));
})(FIX);
})(REGISTER, H);

;

(function (REGISTER0, H) {
const DEC = (m) => { const v = +(+m).toFixed(9); if ((String(v).split('.')[1] || '').length > 4) throw new Error('긴 소수'); return String(v); };
const SUP = { 2: '²', 3: '³' };
const UNIT = (s) => s.replace(/(c?m)\$\^\{([23])\}\$\$/g, (a, u, n) => u + SUP[n]).replace(/(\$[^$]*\\(?:right\)|pi))\s+(c?m)\^\{([23])\}$/, (a, e, u, n) => e + '$ ' + u + SUP[n]).replace(/\$ (c?m)\^\{([23])\}/g, (a, u, n) => '$ ' + u + SUP[n])
  .replace('길이뿐만 아니라 모든 내각의 크기도 같아야', '길이와 모든 내각의 크기가 각각 같아야').replace('크기뿐만 아니라 모든 변의 길이도 같아야', '크기와 모든 변의 길이가 각각 같아야').replace('모두 고른 것을 찾으세요', '모두 고른 것을 고르세요').replace(/\\;/g, '\\quad ');
const VAL = (c) => { const t = c.replace(/\$/g, '').replace(/\\times/g, '*').replace(/\^\{(\d+)\}/g, '**$1'); return /^[\d\s*]+$/.test(t) ? Function('return ' + t)() : c; };
const TX = (s) => typeof s !== 'string' ? s : UNIT(s).replace(/\d+\.\d{7,}/g, DEC).split('$').map((p, i) => i % 2 ? p.replace(/\/\//g, '\\parallel ').replace(/\^\{o\}/g, '^{\\circ}').replace(/\^\{circ\}/g, '^{\\circ}').replace(/\\angle(?=[A-Z])/g, '\\angle ') : p.replace(/\/\//g, '∥')).join('$');
const FIX = (g) => { const orig = g.make; const gd = H.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = TX(r.question); r.solution = TX(r.solution); if (r.choices) { r.choices = r.choices.map(TX); if (new Set(r.choices.map(VAL)).size < r.choices.length) throw new Error('보기 같은 값'); }
  else if (typeof r.answer === 'number') r.answer = +DEC(r.answer.toFixed(10)); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER) {
REGISTER((function (H) {
  const T = [];
  ;
  ;
  ;
  ;
  T.push({
    id: 'polyhedron54',
    gen(R) {
      const alphabet = 'ABCDEFGHIJKLMNOPQRST'.split('');
      const start = R.int(0, 6);
      const L = alphabet.slice(start, start + 14);
      const [A, B, C, D, E, F, G, Hh, I, J, K, Ll, M, N] = L;
      const layout = R.int(0, 2);
      let pts, polys, lines, labels, vPairs, ePairs;
      const s = 34, x0 = 65, y0 = 36;
      if (layout === 0) {
        pts = {
          [A]: { x: x0, y: y0 + s },
          [N]: { x: x0 + s, y: y0 + s },
          [M]: { x: x0 + 2 * s, y: y0 + s },
          [Ll]: { x: x0 + 3 * s, y: y0 + s },
          [K]: { x: x0 + 3 * s, y: y0 },
          [J]: { x: x0 + 4 * s, y: y0 },
          [I]: { x: x0 + 4 * s, y: y0 + s },
          [Hh]: { x: x0 + 4 * s, y: y0 + 2 * s },
          [G]: { x: x0 + 3 * s, y: y0 + 2 * s },
          [F]: { x: x0 + 2 * s, y: y0 + 2 * s },
          [E]: { x: x0 + s, y: y0 + 2 * s },
          [B]: { x: x0, y: y0 + 2 * s },
          [C]: { x: x0, y: y0 + 3 * s },
          [D]: { x: x0 + s, y: y0 + 3 * s }
        };
        polys = [{ points: [A, N, M, Ll, K, J, I, Hh, G, F, E, D, C, B], shade: 'gray' }];
        lines = [
          { from: B, to: E, dashed: true },
          { from: N, to: E, dashed: true },
          { from: M, to: F, dashed: true },
          { from: Ll, to: G, dashed: true },
          { from: Ll, to: I, dashed: true }
        ];
        labels = [
          { point: A, dx: -8, dy: -6 }, { point: N, dx: 0, dy: -8 }, { point: M, dx: 0, dy: -8 },
          { point: Ll, dx: -7, dy: -6 }, { point: K, dx: -8, dy: -4 }, { point: J, dx: 8, dy: -4 },
          { point: I, dx: 8, dy: 0 }, { point: Hh, dx: 8, dy: 8 }, { point: G, dx: 0, dy: 11 },
          { point: F, dx: 0, dy: 11 }, { point: E, dx: 6, dy: 10 }, { point: B, dx: -9, dy: 0 },
          { point: C, dx: -8, dy: 8 }, { point: D, dx: 8, dy: 8 }
        ];
        vPairs = [
          [D, F], [F, D], [C, G], [G, C], [B, Hh], [Hh, B],
          [A, I], [I, A], [K, M], [M, K], [N, J], [J, N]
        ];
        ePairs = [
          [A + B, I + Hh], [I + Hh, A + B],
          [E + D, E + F], [E + F, E + D],
          [C + D, G + F], [G + F, C + D],
          [B + C, Hh + G], [Hh + G, B + C],
          [Ll + K, Ll + M], [Ll + M, Ll + K],
          [K + J, M + N], [M + N, K + J],
          [J + I, N + A], [N + A, J + I]
        ];
      } else if (layout === 1) {
        pts = {
          [B]: { x: x0 + s, y: y0 },
          [A]: { x: x0 + 2 * s, y: y0 },
          [D]: { x: x0, y: y0 + s },
          [C]: { x: x0 + s, y: y0 + s },
          [N]: { x: x0 + 2 * s, y: y0 + s },
          [M]: { x: x0 + 3 * s, y: y0 + s },
          [Ll]: { x: x0 + 4 * s, y: y0 + s },
          [E]: { x: x0, y: y0 + 2 * s },
          [F]: { x: x0 + s, y: y0 + 2 * s },
          [G]: { x: x0 + 2 * s, y: y0 + 2 * s },
          [Hh]: { x: x0 + 3 * s, y: y0 + 2 * s },
          [K]: { x: x0 + 4 * s, y: y0 + 2 * s },
          [I]: { x: x0 + 3 * s, y: y0 + 3 * s },
          [J]: { x: x0 + 4 * s, y: y0 + 3 * s }
        };
        polys = [{ points: [D, C, B, A, N, M, Ll, K, J, I, Hh, G, F, E], shade: 'gray' }];
        lines = [
          { from: C, to: N, dashed: true },
          { from: C, to: F, dashed: true },
          { from: N, to: G, dashed: true },
          { from: M, to: Hh, dashed: true },
          { from: Hh, to: K, dashed: true }
        ];
        labels = [
          { point: B, dx: -6, dy: -6 }, { point: A, dx: 6, dy: -6 },
          { point: D, dx: -8, dy: -4 }, { point: C, dx: -7, dy: -5 },
          { point: N, dx: 6, dy: -5 }, { point: M, dx: 0, dy: -8 },
          { point: Ll, dx: 8, dy: -4 }, { point: E, dx: -8, dy: 8 },
          { point: F, dx: 0, dy: 11 }, { point: G, dx: 0, dy: 11 },
          { point: Hh, dx: -7, dy: 10 }, { point: K, dx: 9, dy: 0 },
          { point: I, dx: -6, dy: 10 }, { point: J, dx: 6, dy: 10 }
        ];
        vPairs = [
          [G, I], [I, G], [A, M], [M, A], [F, J], [J, F],
          [E, K], [K, E], [B, D], [D, B], [B, Ll], [Ll, B], [D, Ll], [Ll, D]
        ];
        ePairs = [
          [C + B, C + D], [C + D, C + B],
          [N + A, N + M], [N + M, N + A],
          [A + B, M + Ll], [M + Ll, A + B],
          [D + E, Ll + K], [Ll + K, D + E],
          [Hh + I, Hh + G], [Hh + G, Hh + I],
          [I + J, G + F], [G + F, I + J],
          [K + J, E + F], [E + F, K + J]
        ];
      } else {
        pts = {
          [A]: { x: x0 + s, y: y0 },
          [N]: { x: x0 + 2 * s, y: y0 },
          [C]: { x: x0, y: y0 + s },
          [B]: { x: x0 + s, y: y0 + s },
          [M]: { x: x0 + 2 * s, y: y0 + s },
          [Ll]: { x: x0 + 3 * s, y: y0 + s },
          [K]: { x: x0 + 4 * s, y: y0 + s },
          [D]: { x: x0, y: y0 + 2 * s },
          [E]: { x: x0 + s, y: y0 + 2 * s },
          [F]: { x: x0 + 2 * s, y: y0 + 2 * s },
          [I]: { x: x0 + 3 * s, y: y0 + 2 * s },
          [J]: { x: x0 + 4 * s, y: y0 + 2 * s },
          [G]: { x: x0 + 2 * s, y: y0 + 3 * s },
          [Hh]: { x: x0 + 3 * s, y: y0 + 3 * s }
        };
        polys = [{ points: [C, B, A, N, M, Ll, K, J, I, Hh, G, F, E, D], shade: 'gray' }];
        lines = [
          { from: B, to: M, dashed: true },
          { from: B, to: E, dashed: true },
          { from: M, to: F, dashed: true },
          { from: Ll, to: I, dashed: true },
          { from: F, to: I, dashed: true }
        ];
        labels = [
          { point: A, dx: -6, dy: -6 }, { point: N, dx: 6, dy: -6 },
          { point: C, dx: -8, dy: -4 }, { point: B, dx: -7, dy: -5 },
          { point: M, dx: 6, dy: -5 }, { point: Ll, dx: 0, dy: -8 },
          { point: K, dx: 8, dy: -4 }, { point: D, dx: -8, dy: 8 },
          { point: E, dx: 0, dy: 11 }, { point: F, dx: -7, dy: 10 },
          { point: I, dx: 7, dy: 10 }, { point: J, dx: 8, dy: 8 },
          { point: G, dx: -6, dy: 10 }, { point: Hh, dx: 6, dy: 10 }
        ];
        vPairs = [
          [N, Ll], [Ll, N], [G, E], [E, G],
          [A, C], [C, A], [A, K], [K, A], [C, K], [K, C],
          [D, J], [J, D], [Hh, J], [J, Hh], [D, Hh], [Hh, D]
        ];
        ePairs = [
          [B + A, B + C], [B + C, B + A],
          [M + N, M + Ll], [M + Ll, M + N],
          [A + N, K + Ll], [K + Ll, A + N],
          [C + D, K + J], [K + J, C + D],
          [F + G, F + E], [F + E, F + G],
          [I + Hh, I + J], [I + J, I + Hh],
          [G + Hh, E + D], [E + D, G + Hh]
        ];
      }
      const figure = {
        tool: 'drawSolidScene',
        input: { points: pts, polygons: polys, lines, labels }
      };
      if (R.int(0, 1) === 0) {
        const twoWay = vPairs.slice(0, 4);
        const [v1, v2] = R.pick(twoWay);
        const wrongs = L.filter(x => x !== v1 && x !== v2).map(x => `점 $${x}$`);
        const ch = H.choices(R, `점 $${v2}$`, wrongs);
        return {
          question: `다음 그림과 같은 전개도로 만든 정육면체에서 꼭짓점 $${v1}$${H.josa(v1, '과와')} 겹치는 점을 고르세요.`,
          figure,
          choices: ch.choices,
          answer: ch.answer,
          solution: `전개도를 점선을 따라 접어 정육면체를 만들면 꼭짓점 $${v1}$${H.josa(v1, '과와')} 겹치는 점은 점 $${v2}$이다.`
        };
      } else {
        const [e1, e2] = R.pick(ePairs);
        const allEdges = ePairs.map(x => x[0]).filter(x => x !== e1 && x !== e2 && x !== e2[1] + e2[0]);
        const ch = H.choices(R, `모서리 $${e2}$`, allEdges.map(x => `모서리 $${x}$`));
        return {
          question: `다음 그림과 같은 전개도로 만든 정육면체에 대하여 모서리 $${e1}$${H.josa(e1, '과와')} 겹치는 모서리를 고르세요.`,
          figure,
          choices: ch.choices,
          answer: ch.answer,
          solution: `전개도를 점선을 따라 접어 정육면체를 만들면 모서리 $${e1}$${H.josa(e1, '과와')} 겹치는 모서리는 모서리 $${e2}$이다.`
        };
      }
    }
  });
  ;
  ;
  ;
  ;
  T.push({
    id: 'polyhedron59',
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const items = [
          { solid: '구', dir: '회전축에 수직인 평면', ans: '원' },
          { solid: '구', dir: '회전축을 포함하는 평면', ans: '원' },
          { solid: '구', dir: '어느 방향의 평면', ans: '원' },
          { solid: '원뿔', dir: '회전축에 수직인 평면', ans: '원' },
          { solid: '원뿔', dir: '회전축을 포함하는 평면', ans: '이등변삼각형' },
          { solid: '원기둥', dir: '회전축에 수직인 평면', ans: '원' },
          { solid: '원기둥', dir: '회전축을 포함하는 평면', ans: '직사각형' },
          { solid: '원뿔대', dir: '회전축에 수직인 평면', ans: '원' },
          { solid: '원뿔대', dir: '회전축을 포함하는 평면', ans: '등변사다리꼴' },
          { solid: '반구', dir: '회전축에 수직인 평면', ans: '원' },
          { solid: '반구', dir: '회전축을 포함하는 평면', ans: '반원' }
        ];
        const it = R.pick(items);
        const pool = ['원', '이등변삼각형', '직사각형', '등변사다리꼴', '반원', '타원', '정오각형'];
        const wrongs = pool.filter(x => x !== it.ans);
        const ch = H.choices(R, it.ans, wrongs);
        return {
          question: `${it.solid}${H.josa(it.solid, '을를')} ${it.dir}으로 자를 때 생기는 단면의 모양을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${it.solid}${H.josa(it.solid, '을를')} ${it.dir}으로 자를 때 생기는 단면의 모양은 ${it.ans}이다.`
        };
      } else {
        const trues = [
          '구의 회전축은 중심을 지나는 모든 직선이므로 무수히 많다.',
          '원기둥, 원뿔, 원뿔대의 회전축은 각각 $1$개뿐이다.',
          '회전체를 회전축을 포함하는 평면으로 자를 때 생기는 단면은 모두 서로 합동이다.',
          '회전체를 회전축을 포함하는 평면으로 자를 때 생기는 단면은 회전축을 대칭축으로 하는 선대칭도형이다.',
          '구를 어느 방향으로 잘라도 자른 단면의 모양은 항상 원이다.',
          '원기둥을 회전축에 수직인 평면으로 자를 때 생기는 단면은 모두 합동인 원이다.',
          '구를 중심을 지나는 평면으로 자를 때 생기는 단면의 넓이가 가장 크다.',
          '원뿔을 회전축을 포함하는 평면으로 자른 단면은 이등변삼각형이다.',
          '원뿔대를 회전축을 포함하는 평면으로 자른 단면은 사다리꼴이다.'
        ];
        const falses = [
          '원뿔대의 회전축은 무수히 많다.',
          '원뿔의 회전축은 무수히 많다.',
          '원기둥의 회전축은 무수히 많다.',
          '구의 회전축은 $1$개뿐이다.',
          '회전체를 회전축을 포함하는 평면으로 자를 때 생기는 단면은 모두 원이다.',
          '회전체를 회전축을 포함하는 평면으로 자를 때 생기는 단면은 선대칭도형이지만 합동은 아니다.',
          '원뿔을 회전축에 수직인 평면으로 자를 때 생기는 단면은 모두 합동인 원이다.',
          '회전체를 회전축에 수직인 평면으로 자를 때 생기는 단면은 항상 모두 합동이다.',
          '원뿔대를 회전축에 수직인 평면으로 자른 단면은 모두 합동인 원이다.'
        ];
        const askTrue = R.int(0, 1) === 0;
        const correct = askTrue ? R.pick(trues) : R.pick(falses);
        const wrongs = R.sample(askTrue ? falses : trues, 4);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: askTrue
            ? '회전체에 대한 다음 설명 중 옳은 것을 고르세요.'
            : '회전체에 대한 다음 설명 중 옳지 않은 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: askTrue
            ? `회전체를 회전축을 포함하는 평면으로 자른 단면은 모두 합동인 선대칭도형이고, 구의 회전축은 무수히 많다. 따라서 옳은 것은 ${ch.answer}번이다.`
            : `구의 회전축은 무수히 많지만 원기둥, 원뿔, 원뿔대의 회전축은 $1$개뿐이며, 원뿔이나 원뿔대를 회전축에 수직인 평면으로 자른 단면은 크기가 다른 원이다. 따라서 옳지 않은 것은 ${ch.answer}번이다.`
        };
      }
    }
  });
  ;
  ;
  ;
  ;
  T.push({
    id: 'polyhedron64',
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const withHeight = R.int(0, 1) === 0;
        let r, h, l;
        if (withHeight) {
          const triples = [
            [3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15],
            [8, 15, 17], [10, 24, 26], [7, 24, 25]
          ];
          [r, h, l] = R.pick(triples);
        } else {
          r = R.int(2, 12);
          l = r + R.int(3, 12);
          h = 0;
        }
        const givDiam = withHeight && R.int(0, 1) === 0;
        const figure = {
          tool: 'drawRevolutionSolid',
          input: Object.assign(
            { shape: 'cone', slantLabel: `${l} cm` },
            givDiam ? { diameterLabel: `${2 * r} cm` } : { radiusLabel: `${r} cm` },
            withHeight ? { showHeight: true, heightLabel: `${h} cm` } : {}
          )
        };
        const ans = l + r;
        const baseDesc = givDiam
          ? `밑면의 지름의 길이가 $${2 * r}$ cm`
          : `밑면의 반지름의 길이가 $${r}$ cm`;
        const hDesc = withHeight ? `, 높이가 $${h}$ cm` : '';
        const q = `다음 그림과 같이 ${baseDesc}${hDesc}, 모선의 길이가 $${l}$ cm인 원뿔의 전개도에서 부채꼴의 반지름의 길이를 $a$ cm, 밑면인 원의 반지름의 길이를 $b$ cm라 할 때, $a+b$의 값을 구하세요.`;
        const sol = `원뿔의 전개도에서 부채꼴의 반지름의 길이는 원뿔의 모선의 길이와 같으므로 $a = ${l}$이고, 밑면인 원의 반지름의 길이는 $b = ${r}$이다. 따라서 $a+b = ${l}+${r} = ${ans}$이다.`;
        return { question: q, figure, answer: ans, solution: sol };
      } else {
        const givDiam = R.int(0, 1) === 0;
        const r = R.int(2, 10);
        const l = r + R.int(3, 12);
        const arcCoef = 2 * r;
        const figure = {
          tool: 'drawRevolutionSolid',
          input: Object.assign(
            { shape: 'cone', slantLabel: `${l}` },
            givDiam ? { diameterLabel: `${2 * r}` } : { radiusLabel: `${r}` }
          )
        };
        const correct = `$a = ${l}$, $b = ${arcCoef}\\pi$`;
        const wrongs = [
          `$a = ${l}$, $b = ${r}\\pi$`,
          `$a = ${r}$, $b = ${arcCoef}\\pi$`,
          `$a = ${l}$, $b = ${2 * l}\\pi$`,
          `$a = ${2 * r}$, $b = ${l}\\pi$`,
          `$a = ${l}$, $b = ${r * r}\\pi$`
        ].filter(x => x !== correct);
        const ch = H.choices(R, correct, wrongs);
        const baseDesc = givDiam ? `밑면의 지름의 길이가 $${2 * r}$` : `밑면의 반지름의 길이가 $${r}$`;
        return {
          question: `다음 그림과 같이 ${baseDesc}, 모선의 길이가 $${l}$인 원뿔을 펼쳐 전개도를 만들었을 때, 부채꼴의 반지름의 길이 $a$와 부채꼴의 호의 길이 $b$를 바르게 짝 지은 것을 고르세요.`,
          figure,
          choices: ch.choices,
          answer: ch.answer,
          solution: `전개도에서 부채꼴의 반지름의 길이 $a$는 원뿔의 모선의 길이와 같으므로 $a = ${l}$이다. 또한 부채꼴의 호의 길이 $b$는 밑면인 원의 둘레의 길이와 같으므로 $b = 2\\pi \\times ${r} = ${arcCoef}\\pi$이다.`
        };
      }
    }
  });
  ;
  T.push({
    id: 'polyhedron66',
    gen(R) {
      const r1 = R.int(3, 14);
      const r2 = r1 + R.int(2, 10);
      const slant = R.int(4, 12);
      const mode = R.int(0, 2);
      const figure = {
        tool: 'drawRevolutionSolid',
        input: {
          shape: 'coneFrustum',
          topRadiusLabel: `${r1}`,
          botRadiusLabel: `${r2}`,
          ...(mode === 2 ? { slantLabel: `${slant}` } : {})
        }
      };
      if (mode === 0) {
        const correct = `$a = ${r1}$, $b = ${r2}$`;
        const wrongs = [
          `$a = ${r2}$, $b = ${r1}$`,
          `$a = ${2 * r1}$, $b = ${2 * r2}$`,
          `$a = ${r1}$, $b = ${2 * r2}$`,
          `$a = ${2 * r1}$, $b = ${r2}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 그림과 같이 두 밑면의 반지름의 길이가 각각 $${r1}$, $${r2}$인 원뿔대의 전개도에서 작은 밑면의 반지름의 길이를 $a$, 큰 밑면의 반지름의 길이를 $b$라 할 때, $a$, $b$의 값을 바르게 짝 지은 것을 고르세요.`,
          figure,
          choices: ch.choices,
          answer: ch.answer,
          solution: `원뿔대의 두 밑면은 전개도의 두 원과 각각 합동이므로 작은 밑면의 반지름의 길이는 $a = ${r1}$, 큰 밑면의 반지름의 길이는 $b = ${r2}$이다.`
        };
      } else if (mode === 1) {
        const askSum = R.int(0, 1) === 0;
        const ans = askSum ? r1 + r2 : r2 - r1;
        const expr = askSum ? 'a+b' : 'b-a';
        return {
          question: `다음 그림과 같이 두 밑면의 반지름의 길이가 각각 $${r1}$, $${r2}$인 원뿔대의 전개도에서 작은 원의 반지름의 길이를 $a$, 큰 원의 반지름의 길이를 $b$라 할 때, $${expr}$의 값을 구하세요.`,
          figure,
          answer: ans,
          solution: `원뿔대의 전개도에서 두 밑면인 원의 반지름의 길이는 각각 $a = ${r1}$, $b = ${r2}$이므로 $${expr} = ${ans}$이다.`
        };
      } else {
        const c1 = 2 * r1, c2 = 2 * r2;
        const correct = `작은 호의 길이: $${c1}\\pi$, 큰 호의 길이: $${c2}\\pi$`;
        const wrongs = [
          `작은 호의 길이: $${r1}\\pi$, 큰 호의 길이: $${r2}\\pi$`,
          `작은 호의 길이: $${c2}\\pi$, 큰 호의 길이: $${c1}\\pi$`,
          `작은 호의 길이: $${r1 * r1}\\pi$, 큰 호의 길이: $${r2 * r2}\\pi$`,
          `작은 호의 길이: $${c1}\\pi$, 큰 호의 길이: $${(r2 + slant) * 2}\\pi$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 그림과 같이 두 밑면의 반지름의 길이가 각각 $${r1}$, $${r2}$이고 모선의 길이가 $${slant}$인 원뿔대의 전개도에서 옆면을 이루는 도형의 두 호의 길이를 바르게 구한 것을 고르세요.`,
          figure,
          choices: ch.choices,
          answer: ch.answer,
          solution: `원뿔대의 전개도에서 옆면의 짧은 호의 길이는 작은 밑면의 원주와 같으므로 $2\\pi \\times ${r1} = ${c1}\\pi$이고, 긴 호의 길이는 큰 밑면의 원주와 같으므로 $2\\pi \\times ${r2} = ${c2}\\pi$이다.`
        };
      }
    }
  });
  return {
    unit: 'm1_polyhedron',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));
})(FIX);
})(REGISTER, H);

;

(function (REGISTER, H) {

(function (REGISTER0, H0) {
const J = (x, p) => { try { return H0.josa(x, p); } catch (e) { return p; } };
const H = Object.assign({}, H0, { josa: J, m: (x, p) => '$' + x + '$' + (p ? J(x, p) : '') });
const TX = (s) => typeof s !== 'string' ? s : s.replace(/\$\$/g, '$').replace(/\\[;,]/g, ' ').replace(/(건우|윤서|진수|병호|민호|시우|지수|연우|서아|윤아|수아|지호|준우|은서|예서|태호|민서|현우|재호|승우|지우|서우|민지)이(?=가|네|는|의)/g, '$1').replace(/ \/\/ /g, ' \\parallel ').replace(/\\therefore\s*/g, '').replace(/\\(max|min)/g, '\\mathrm{$1}');
const REG = (g) => { const orig = g.make; const gd = H0.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = TX(r.question); r.solution = TX(r.solution); if (r.choices) r.choices = r.choices.map(TX); if (r.figure && /[0-9]\/[0-9]/.test(JSON.stringify(r.figure.input))) throw new Error('그림 슬래시 분수'); if (/undefined|NaN|\[object/.test(JSON.stringify(r))) throw new Error('값없음'); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER, H) {
REGISTER((function (H) {
  const T = [];

  const PLATONIC = [
    { name: '정사면체', face: '정삼각형', f: 4, v: 4, e: 6, perV: 3 },
    { name: '정육면체', face: '정사각형', f: 6, v: 8, e: 12, perV: 3 },
    { name: '정팔면체', face: '정삼각형', f: 8, v: 6, e: 12, perV: 4 },
    { name: '정십이면체', face: '정오각형', f: 12, v: 20, e: 30, perV: 3 },
    { name: '정이십면체', face: '정삼각형', f: 20, v: 12, e: 30, perV: 5 }
  ];


  T.push({
    id: 'polyhedronb01',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {

        const validNets = [
          { cells: [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [0, 2]], opp: [[0, 2], [1, 3], [4, 5]] },
          { cells: [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2]], opp: [[0, 2], [1, 3], [4, 5]] },
          { cells: [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [1, 2]], opp: [[0, 2], [1, 3], [4, 5]] },
          { cells: [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [2, 2]], opp: [[0, 2], [1, 3], [4, 5]] },
          { cells: [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [3, 2]], opp: [[0, 2], [1, 3], [4, 5]] },
          { cells: [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [2, 2]], opp: [[0, 2], [1, 3], [4, 5]] },
          { cells: [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], opp: [[0, 3], [1, 4], [2, 5]] },
          { cells: [[0, 1], [1, 1], [2, 1], [2, 0], [3, 0], [1, 2]], opp: [[0, 2], [1, 4], [3, 5]] },
          { cells: [[0, 1], [1, 1], [2, 1], [2, 0], [3, 0], [0, 2]], opp: [[0, 2], [1, 4], [3, 5]] },
          { cells: [[0, 1], [1, 1], [2, 1], [2, 0], [3, 0], [2, 2]], opp: [[0, 2], [1, 4], [3, 5]] },
          { cells: [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]], opp: [[0, 2], [1, 4], [3, 5]] }
        ];
        const invalidNets = [
          [[0, 0], [1, 0], [2, 0], [3, 0], [1, 1], [1, 2]],
          [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [3, 1]],
          [[0, 0], [1, 0], [2, 0], [3, 0], [1, 1], [2, 1]],
          [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [1, 0]],
          [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [3, 0]],
          [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]],
          [[0, 0], [1, 0], [1, 1], [2, 1], [2, 0], [3, 0]],
          [[0, 0], [0, 1], [1, 1], [2, 1], [2, 0], [2, 2]]
        ];
        const sub = R.int(0, 1);
        if (sub === 0) {
          const isValid = R.int(0, 1) === 0;
          const cells = isValid ? R.pick(validNets).cells : R.pick(invalidNets);
          const tagSets = [
            ['가', '나', '다', '라', '마', '바'],
            ['A', 'B', 'C', 'D', 'E', 'F'],
            ['㉠', '㉡', '㉢', '㉣', '㉤', '㉥'],
            ['1', '2', '3', '4', '5', '6']
          ];
          const tags = R.pick(tagSets);
          const gridLabels = cells.map((c, idx) => ({ col: c[0], row: c[1], text: tags[idx] }));
          const figure = { tool: 'drawNet', input: { solid: 'cube', cells, cellSize: 32, gridLabels } };
          const validCorrects = [
            '점선을 따라 접으면 면이 겹치지 않고 정육면체가 만들어진다.',
            '정육면체의 전개도가 맞으며, 만든 입체도형의 꼭짓점은 $8$개이다.',
            '정육면체의 전개도가 맞으며, 만든 입체도형의 모서리는 $12$개이다.'
          ];
          const invalidCorrects = [
            '접었을 때 두 면이 서로 겹치므로 정육면체를 만들 수 없다.',
            '한쪽 밑면이 비고 다른 쪽에 두 면이 겹쳐서 정육면체의 전개도가 아니다.',
            '접으면 마주 보는 면의 자리가 비어 정육면체가 완성되지 않는다.'
          ];
          const correct = isValid ? R.pick(validCorrects) : R.pick(invalidCorrects);
          const wrongs = isValid
            ? [
                '접었을 때 두 면이 서로 겹치므로 정육면체를 만들 수 없다.',
                '정사면체의 전개도이다.',
                '정팔면체의 전개도이다.',
                '만든 입체도형의 모서리의 개수는 $8$개이다.',
                '만든 입체도형의 꼭짓점의 개수는 $6$개이다.'
              ]
            : [
                '점선을 따라 접으면 면이 겹치지 않고 정육면체가 만들어진다.',
                '접었을 때 모든 면이 빈틈없이 만나 정육면체가 된다.',
                '정팔면체의 전개도이다.',
                '정십이면체의 전개도이다.',
                '만든 정육면체의 한 꼭짓점에 모이는 면은 $4$개이다.'
              ];
          const ch = H.choices(R, correct, wrongs);
          return {
            question: '다음 그림과 같이 정사각형 $6$개를 이어 붙인 도형에 대한 설명으로 옳은 것을 고르세요.',
            figure,
            choices: ch.choices,
            answer: ch.answer,
            solution: isValid
              ? '주어진 그림은 정육면체의 전개도이므로 접으면 겹치는 면 없이 꼭짓점이 $8$개, 모서리가 $12$개인 정육면체가 만들어진다.'
              : '주어진 도형을 점선을 따라 접으면 두 면이 한 자리에 서로 겹치게 되므로 정육면체를 만들 수 없다.'
          };
        } else {

          const net = R.pick(validNets);
          const tagSets = [
            ['가', '나', '다', '라', '마', '바'],
            ['A', 'B', 'C', 'D', 'E', 'F'],
            ['㉠', '㉡', '㉢', '㉣', '㉤', '㉥']
          ];
          const tags = R.pick(tagSets);
          const gridLabels = net.cells.map((c, idx) => ({ col: c[0], row: c[1], text: tags[idx] }));
          const pair = R.pick(net.opp);
          const flip = R.int(0, 1) === 0;
          const askIdx = flip ? pair[0] : pair[1];
          const ansIdx = flip ? pair[1] : pair[0];
          const askTag = tags[askIdx], ansTag = tags[ansIdx];
          const wrongs = tags.filter(t => t !== askTag && t !== ansTag).map(t => `면 ${t}`);
          const ch = H.choices(R, `면 ${ansTag}`, wrongs);
          return {
            question: `다음 그림의 전개도를 접어 정육면체를 만들었을 때, 면 ${askTag}와 마주 보는(평행한) 면을 고르세요.`,
            figure: { tool: 'drawNet', input: { solid: 'cube', cells: net.cells, cellSize: 32, gridLabels } },
            choices: ch.choices,
            answer: ch.answer,
            solution: `전개도를 점선을 따라 접어 정육면체를 만들면 면 ${askTag}와 마주 보는 면은 면 ${ansTag}이다.`
          };
        }
      } else {

        const which = R.int(0, 4);
        const info = PLATONIC[which];
        let figure;
        if (which === 0) {
          figure = { tool: 'drawNet', input: { solid: 'tetrahedron', side: R.pick([40, 44, 48]) } };
        } else if (which === 1) {
          const cells = R.pick([
            [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2]],
            [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [3, 2]],
            [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]]
          ]);
          figure = { tool: 'drawNet', input: { solid: 'cube', cells, cellSize: 32 } };
        } else if (which === 2) {
          figure = { tool: 'drawNet', input: { solid: 'octahedron', side: R.pick([34, 38, 42]) } };
        } else if (which === 3) {
          figure = { tool: 'drawNet', input: { solid: 'dodecahedron', radius: R.pick([20, 22, 24]) } };
        } else {
          const pts = {}, polys = [], dx = 28, h = 24;
          for (let i = 0; i < 5; i++) {
            const T0 = `T${i}`, M1 = `M${i}`, M2 = `M${i + 1}`, B1 = `B${i}`, B2 = `B${i + 1}`, D0 = `D${i}`;
            pts[T0] = { x: 42 + i * dx + dx / 2, y: 40 };
            pts[M1] = { x: 42 + i * dx, y: 40 + h };
            pts[M2] = { x: 42 + (i + 1) * dx, y: 40 + h };
            pts[B1] = { x: 42 + dx / 2 + i * dx, y: 40 + 2 * h };
            pts[B2] = { x: 42 + dx / 2 + (i + 1) * dx, y: 40 + 2 * h };
            pts[D0] = { x: 42 + (i + 1) * dx, y: 40 + 3 * h };
            polys.push({ points: [T0, M1, M2], shade: 'gray' });
            polys.push({ points: [M1, M2, B1], shade: 'gray' });
            polys.push({ points: [M2, B1, B2], shade: 'gray' });
            polys.push({ points: [B1, B2, D0], shade: 'gray' });
          }
          figure = { tool: 'drawSolidScene', input: { points: pts, polygons: polys } };
        }

        if (mode === 1) {
          const askKind = R.int(0, 1);
          if (askKind === 0) {
            const wrongs = PLATONIC.filter(x => x.name !== info.name).map(x => x.name);
            const ch = H.choices(R, info.name, wrongs);
            return {
              question: '다음 그림과 같은 전개도로 만들 수 있는 정다면체를 고르세요.',
              figure,
              choices: ch.choices,
              answer: ch.answer,
              solution: `합동인 ${info.face} $${info.f}$개로 이루어진 전개도이므로 접어서 만들 수 있는 정다면체는 ${info.name}이다.`
            };
          } else {
            const correct = `면의 모양은 ${info.face}이고, 한 꼭짓점에 모이는 면의 개수는 $${info.perV}$개이다.`;
            const wrongs = PLATONIC.filter(x => x.name !== info.name).map(
              x => `면의 모양은 ${x.face}이고, 꼭짓점의 개수는 $${x.v}$개이다.`
            );
            const ch = H.choices(R, correct, wrongs);
            return {
              question: '다음 그림의 전개도로 만든 정다면체에 대한 설명으로 옳은 것을 고르세요.',
              figure,
              choices: ch.choices,
              answer: ch.answer,
              solution: `주어진 전개도는 합동인 ${info.face} $${info.f}$개로 이루어진 ${info.name}의 전개도이므로 한 꼭짓점에 모이는 면은 $${info.perV}$개, 꼭짓점은 $${info.v}$개, 모서리는 $${info.e}$개이다.`
            };
          }
        } else {

          const qType = R.int(0, 4);
          let qText, ans, sol;
          if (qType === 0) {
            ans = info.v;
            qText = '다음 그림의 전개도로 만든 정다면체의 꼭짓점의 개수를 구하세요.';
            sol = `주어진 전개도로 만든 정다면체는 ${info.name}이므로 꼭짓점의 개수는 $${ans}$개이다.`;
          } else if (qType === 1) {
            ans = info.e;
            qText = '다음 그림의 전개도로 만든 정다면체의 모서리의 개수를 구하세요.';
            sol = `주어진 전개도로 만든 정다면체는 ${info.name}이므로 모서리의 개수는 $${ans}$개이다.`;
          } else if (qType === 2) {
            ans = info.v + info.e;
            qText = '다음 그림의 전개도로 만든 정다면체의 꼭짓점의 개수를 $v$, 모서리의 개수를 $e$라 할 때, $v+e$의 값을 구하세요.';
            sol = `주어진 전개도로 만든 정다면체는 ${info.name}이므로 $v=${info.v}$, $e=${info.e}$에서 $v+e=${ans}$이다.`;
          } else if (qType === 3) {
            ans = info.f + info.v;
            qText = '다음 그림의 전개도로 만든 정다면체의 면의 개수를 $f$, 꼭짓점의 개수를 $v$라 할 때, $f+v$의 값을 구하세요.';
            sol = `주어진 전개도로 만든 정다면체는 ${info.name}이므로 $f=${info.f}$, $v=${info.v}$에서 $f+v=${ans}$이다.`;
          } else {
            ans = info.perV;
            qText = '다음 그림의 전개도로 만든 정다면체에서 한 꼭짓점에 모이는 면의 개수를 구하세요.';
            sol = `주어진 전개도로 만든 정다면체는 ${info.name}이므로 한 꼭짓점에 모이는 면의 개수는 $${ans}$개이다.`;
          }
          return { question: qText, figure, answer: ans, solution: sol };
        }
      }
    }
  });


  T.push({
    id: 'polyhedronb02',
    gen(R) {
      const dir = R.int(0, 1);
      if (dir === 0) {
        const r = R.pick([44, 48, 52]);
        const h = R.pick([64, 72, 80]);
        const solids = [
          {
            name: '원뿔대',
            fig: { tool: 'drawRevolutionSolid', input: { shape: 'coneFrustum', radius: r, topRadius: Math.round(r * 0.55), height: h } },
            ans: '회전축에 붙은 변이 수직이고 윗변이 아랫변보다 짧은 사다리꼴',
            wrongs: [
              '회전축에 붙은 변이 수직이고 윗변이 아랫변보다 긴 사다리꼴',
              '회전축에 한 변이 붙은 직사각형',
              '회전축에 한 변이 붙은 직각삼각형',
              '지름이 회전축에 붙은 반원',
              '회전축에서 일정한 거리를 두고 떨어진 직사각형'
            ]
          },
          {
            name: '아랫면보다 윗면이 넓은 원뿔대',
            fig: { tool: 'drawRevolutionSolid', input: { shape: 'coneFrustum', radius: Math.round(r * 0.55), topRadius: r, height: h } },
            ans: '회전축에 붙은 변이 수직이고 윗변이 아랫변보다 긴 사다리꼴',
            wrongs: [
              '회전축에 붙은 변이 수직이고 윗변이 아랫변보다 짧은 사다리꼴',
              '회전축에 한 변이 붙은 직사각형',
              '회전축에 한 변이 붙은 직각삼각형',
              '지름이 회전축에 붙은 반원',
              '밑변이 회전축에 붙어 있는 이등변삼각형'
            ]
          },
          {
            name: '원기둥 위에 원뿔대가 놓인 회전체',
            fig: {
              tool: 'drawSolidScene',
              input: {
                points: {
                  TL: { x: 108, y: 42 }, TR: { x: 172, y: 42 },
                  ML: { x: 88, y: 74 }, MR: { x: 192, y: 74 },
                  BL: { x: 88, y: 138 }, BR: { x: 192, y: 138 }
                },
                polygons: [{ points: ['TL', 'TR', 'MR', 'BR', 'BL', 'ML'], shade: 'gray' }],
                ellipses: [
                  { cx: 140, cy: 42, rx: 32, ry: 10, shade: 'gray' },
                  { cx: 140, cy: 74, rx: 52, ry: 14, dashed: true },
                  { cx: 140, cy: 138, rx: 52, ry: 14, dashed: true }
                ]
              }
            },
            ans: '직사각형의 위쪽 바깥 모서리를 비스듬히 자른 오각형',
            wrongs: [
              '직사각형의 아래쪽 바깥 모서리를 비스듬히 자른 오각형',
              '회전축에 한 변이 붙은 직사각형',
              '회전축에 한 변이 붙은 사다리꼴',
              '위쪽은 직각삼각형이고 아래쪽은 사분원인 도형',
              '회전축에서 떨어진 오각형'
            ]
          },
          {
            name: '반구 위에 원뿔을 올려놓은 회전체',
            fig: { tool: 'drawRevolutionSolid', input: { shape: 'hemisphereWithCone', radius: r } },
            ans: '위쪽은 직각삼각형이고 아래쪽은 사분원인 도형',
            wrongs: [
              '위쪽은 사분원이고 아래쪽은 직각삼각형인 도형',
              '밑변이 회전축에 붙은 이등변삼각형',
              '지름이 회전축에 붙은 반원',
              '위쪽은 직사각형이고 아래쪽은 사분원인 도형',
              '회전축에 한 변이 붙은 사다리꼴'
            ]
          },
          {
            name: '원기둥 위에 원뿔을 올려놓은 회전체',
            fig: { tool: 'drawRevolutionSolid', input: { shape: 'cylinderWithCone', radius: r, cylHeight: 54, coneHeight: 42 } },
            ans: '위쪽은 직각삼각형이고 아래쪽은 직사각형인 사다리꼴',
            wrongs: [
              '위쪽은 직사각형이고 아래쪽은 직각삼각형인 사다리꼴',
              '회전축에 한 변이 붙은 직각삼각형',
              '회전축에 한 변이 붙은 직사각형',
              '위쪽은 직각삼각형이고 아래쪽은 사분원인 도형',
              '밑변이 회전축에 붙은 이등변삼각형'
            ]
          },
          {
            name: '두 원뿔의 밑면을 맞붙인 회전체',
            fig: { tool: 'drawRevolutionSolid', input: { shape: 'doubleCone', radius: r, topHeight: 46, botHeight: 46 } },
            ans: '밑변이 회전축에 붙어 있는 삼각형',
            wrongs: [
              '꼭짓점 하나만 회전축에 닿고 밑변이 회전축과 평행한 삼각형',
              '회전축에 직각을 낀 한 변이 붙은 직각삼각형',
              '회전축에 한 변이 붙은 사다리꼴',
              '지름이 회전축에 붙은 반원',
              '회전축에서 떨어진 삼각형'
            ]
          },
          {
            name: '가운데가 원기둥 모양으로 뚫린 회전체',
            fig: { tool: 'drawRevolutionSolid', input: { shape: 'hollowCylinder', radius: r, innerRadius: 22, height: h } },
            ans: '회전축에서 일정한 거리를 두고 떨어져 있는 직사각형',
            wrongs: [
              '회전축에 한 변이 붙어 있는 직사각형',
              '회전축에서 일정한 거리를 두고 떨어져 있는 직각삼각형',
              '회전축에 한 변이 붙어 있는 사다리꼴',
              '지름이 회전축에 붙어 있는 반원',
              '회전축에 한 꼭짓점만 닿아 있는 직사각형'
            ]
          },
          {
            name: '단면이 계단 모양인 두 원기둥을 포개어 놓은 회전체',
            fig: { tool: 'drawRevolutionSolid', input: { shape: 'stackedCylinders', botRadius: r, botHeight: 44, topRadius: 26, topHeight: 34 } },
            ans: '폭이 좁은 직사각형과 폭이 넓은 직사각형을 위아래로 붙인 ㄱ자 모양 도형',
            wrongs: [
              '회전축에 한 변이 붙은 사다리꼴',
              '회전축에서 떨어진 직사각형',
              '위쪽은 직각삼각형이고 아래쪽은 직사각형인 도형',
              '지름이 회전축에 붙은 반원',
              '밑변이 회전축에 붙은 이등변삼각형'
            ]
          },
          {
            name: '반구 모양의 그릇(위쪽이 평평한 반구)',
            fig: { tool: 'drawRevolutionSolid', input: { shape: 'hemisphere', radius: r, bowl: true } },
            ans: '반지름인 두 변 중 하나가 회전축에 붙고 호가 아래쪽을 향하는 사분원',
            wrongs: [
              '지름이 회전축에 붙어 있는 반원',
              '회전축에 한 변이 붙은 직각삼각형',
              '회전축에 한 변이 붙은 사다리꼴',
              '회전축에서 떨어진 반원',
              '밑변이 회전축에 붙은 이등변삼각형'
            ]
          }
        ];
        const item = R.pick(solids);
        const ch = H.choices(R, item.ans, item.wrongs);
        const qList = [
          '다음 그림의 입체도형은 회전축 $l$을 기준으로 어느 평면도형을 $1$회전 시킨 것인지 고르세요.',
          '회전축을 포함하는 평면의 한쪽에 평면도형을 놓고 $1$회전 시켜 다음 그림과 같은 회전체를 만들려고 합니다. 회전시켜야 할 평면도형으로 알맞은 것을 고르세요.',
          '다음 그림과 같은 회전체를 만들기 위해 회전축 $l$을 중심으로 $1$회전 시켜야 하는 평면도형을 고르세요.'
        ];
        return {
          question: R.pick(qList),
          figure: item.fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `주어진 입체도형은 ${item.name}이므로 회전축을 포함하는 평면으로 자른 단면의 절반인 '${item.ans}'을 $1$회전 시킨 것이다.`
        };
      } else {

        const profiles = [
          {
            fig: { tool: 'drawRotationProfile', input: { profile: 'rectangle', widthPx: 44, heightPx: 76, gap: 0 } },
            ans: '원기둥',
            desc: '회전축에 한 변이 붙은 직사각형',
            wrongs: ['가운데가 원기둥 모양으로 뚫린 휴지심 모양의 회전체', '원뿔대', '원뿔', '구', '반구']
          },
          {
            fig: { tool: 'drawRotationProfile', input: { profile: 'rectangle', widthPx: 38, heightPx: 76, gap: 22 } },
            ans: '가운데가 원기둥 모양으로 뚫린 휴지심 모양의 회전체',
            desc: '회전축에서 일정한 거리를 두고 떨어진 직사각형',
            wrongs: ['속이 꽉 찬 원기둥', '원뿔대', '가운데가 뚫린 원뿔대', '구', '두 원뿔을 맞붙인 회전체']
          },
          {
            fig: { tool: 'drawRotationProfile', input: { profile: 'rightTriangle', widthPx: 48, heightPx: 76, gap: 0, rightAtTop: false } },
            ans: '원뿔',
            desc: '회전축에 직각을 낀 한 변이 붙은 직각삼각형',
            wrongs: ['원뿔대', '원기둥', '두 원뿔의 밑면을 맞붙인 회전체', '반구', '원기둥에서 원뿔을 파낸 회전체']
          },
          {
            fig: { tool: 'drawRotationProfile', input: { profile: 'rightTriangle', widthPx: 42, heightPx: 74, gap: 20, rightAtTop: false } },
            ans: '원뿔대에서 가운데가 작은 원기둥 모양으로 뚫린 회전체',
            desc: '회전축에서 일정한 거리를 두고 떨어진 직각삼각형',
            wrongs: ['원뿔', '속이 꽉 찬 원뿔대', '가운데가 뚫린 원기둥', '두 원뿔의 밑면을 맞붙인 회전체', '반구']
          },
          {
            fig: { tool: 'drawRotationProfile', input: { profile: 'trapezoid', topWidthPx: 26, botWidthPx: 52, heightPx: 76, gap: 0 } },
            ans: '원뿔대',
            desc: '회전축에 수직인 변이 붙어 있는 사다리꼴',
            wrongs: ['원뿔', '원기둥', '가운데가 원기둥 모양으로 뚫린 원뿔대', '두 원뿔을 맞붙인 회전체', '원기둥 위에 원뿔을 올린 회전체']
          },
          {
            fig: { tool: 'drawRotationProfile', input: { profile: 'trapezoid', topWidthPx: 22, botWidthPx: 46, heightPx: 74, gap: 18 } },
            ans: '가운데가 원기둥 모양으로 뚫린 원뿔대',
            desc: '회전축에서 일정한 거리를 두고 떨어진 사다리꼴',
            wrongs: ['속이 꽉 찬 원뿔대', '가운데가 뚫린 원기둥', '원기둥 위에 원뿔을 올린 회전체', '두 원뿔을 맞붙인 회전체', '원뿔']
          },
          {
            fig: { tool: 'drawRotationProfile', input: { profile: 'quarterCircle', radiusPx: 62 } },
            ans: '반구',
            desc: '회전축에 반지름이 붙어 있는 사분원',
            wrongs: ['구', '원뿔', '원뿔대', '원기둥', '반구 위에 원뿔을 올린 회전체']
          },
          {
            fig: { tool: 'drawRotationProfile', input: { profile: 'semicircle', radiusPx: 52 } },
            ans: '구',
            desc: '지름이 회전축에 붙어 있는 반원',
            wrongs: ['반구', '원기둥', '원뿔대', '두 원뿔의 밑면을 맞붙인 회전체', '가운데가 뚫린 구']
          },
          {
            fig: { tool: 'drawRotationProfile', input: { profile: 'quarterWithRect', radiusPx: 46, rectHeightPx: 44 } },
            ans: '원기둥 위에 반구를 올려놓은 회전체',
            desc: '위쪽은 사분원이고 아래쪽은 직사각형인 도형',
            wrongs: ['원기둥 위에 원뿔을 올려놓은 회전체', '반구 위에 원뿔을 올려놓은 회전체', '원뿔대', '구', '원기둥']
          }
        ];
        const item = R.pick(profiles);
        const ch = H.choices(R, item.ans, item.wrongs);
        return {
          question: '다음 그림의 평면도형을 직선 $l$을 회전축으로 하여 $1$회전 시킬 때 생기는 회전체를 고르세요.',
          figure: item.fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `주어진 평면도형은 ${item.desc}이므로 직선 $l$을 회전축으로 하여 $1$회전 시키면 '${item.ans}'이 만들어진다.`
        };
      }
    }
  });


  ;


  ;

  return {
    unit: 'm1_polyhedron',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      if (!t) throw new Error('Unknown type: ' + typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["polyhedronb01","polyhedronb02"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); R(g); }; })(REGISTER), H);

;

(function (REGISTER, H) {

(function (REGISTER0, H0) {
const J = (x, p) => { try { return H0.josa(x, p); } catch (e) { return p; } };
const H = Object.assign({}, H0, { josa: J, m: (x, p) => '$' + x + '$' + (p ? J(x, p) : '') });
const TX = (s) => typeof s !== 'string' ? s : s.replace(/\$\$/g, '$').replace(/\\[;,]/g, ' ').replace(/(건우|윤서|진수|병호|민호|시우|지수|연우|서아|윤아|수아|지호|준우|은서|예서|태호|민서|현우|재호|승우|지우|서우|민지)이(?=가|네|는|의)/g, '$1').replace(/ \/\/ /g, ' \\parallel ').replace(/\\therefore\s*/g, '').replace(/\\(max|min)/g, '\\mathrm{$1}');
const SP = (q) => typeof q !== 'string' ? q : q.split(String.fromCharCode(92,32)).join(' ').replace(new RegExp(String.fromCharCode(92,92)+'(times|div|le|ge|pm|angle|triangle)(?=[a-su-zA-Z0-9]{1}(?![a-z]))','g'), String.fromCharCode(92)+'$1 ');
const END = (q) => typeof q !== 'string' ? q : q.replace(/(나타내|써넣으|고치)세요/g, (m, v) => v === '써넣으' ? m : v === '고치' ? '고쳐 보세요' : '나타내어 보세요').replace(/푸세요/g, '풀어 보세요');
const REG = (g) => { const orig = g.make; const gd = H0.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = SP(END(TX(r.question))); r.solution = SP(r.solution); if (r.choices) r.choices = r.choices.map(SP); r.solution = TX(r.solution); if (r.choices) r.choices = r.choices.map(c => TX(typeof c === 'string' && !c.includes('$') && new RegExp(String.fromCharCode(92,92)+'(frac|sqrt|times|overline|angle|pi)').test(c) && !/[가-힣]/.test(c) ? '$' + c + '$' : c)); if (r.figure && /[0-9]\/[0-9]/.test(JSON.stringify(r.figure.input))) throw new Error('그림 슬래시 분수'); const I = r.figure && r.figure.input; if (I) { const same = (x, y) => x !== undefined && x === y; if ([...[].concat(I.dims || []), ...[].concat(I.ticks || []), ...[].concat(I.segments || [])].some(d => same(d.from, d.to) || same(d[0], d[1])) || [].concat(I.angles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2)) || [].concat(I.rightAngles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2))) throw new Error('점 이름 겹침'); const L = (I.pointLabels || []).map(x => typeof x === 'string' ? x : x.point); if (I.points && new Set(L).size !== L.length) throw new Error('점 이름 겹침'); } if (/undefined|NaN|\[object/.test(JSON.stringify(r))) throw new Error('값없음'); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER, H) {
REGISTER((function (H) {
  const T = [];

  const NUM_KO = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구', '십', '십일', '십이', '십삼', '십사', '십오', '십육', '십칠', '십팔', '십구', '이십'];
  const polyName = (n) => (NUM_KO[n] || n) + '각형';
  const faceCountName = (f) => (NUM_KO[f] || f) + '면체';
  const solidName = (kind, n) => {
    const p = NUM_KO[n] || n;
    if (kind === 'prism') return p + '각기둥';
    if (kind === 'pyramid') return p + '각뿔';
    return p + '각뿔대';
  };
  const getF = (kind, n) => (kind === 'pyramid' ? n + 1 : n + 2);
  const getV = (kind, n) => (kind === 'pyramid' ? n + 1 : 2 * n);
  const getE = (kind, n) => (kind === 'pyramid' ? 2 * n : 3 * n);

  const PLATONIC = [
    { name: '정사면체', shape: '정삼각형', f: 4, v: 4, e: 6, m: 3, parFace: 0 },
    { name: '정육면체', shape: '정사각형', f: 6, v: 8, e: 12, m: 3, parFace: 3 },
    { name: '정팔면체', shape: '정삼각형', f: 8, v: 6, e: 12, m: 4, parFace: 4 },
    { name: '정십이면체', shape: '정오각형', f: 12, v: 20, e: 30, m: 3, parFace: 6 },
    { name: '정이십면체', shape: '정삼각형', f: 20, v: 12, e: 30, m: 5, parFace: 10 }
  ];

  ;

  T.push({
    id: 'h13polyhedron01',
    gen(R) {
      const kind = R.pick(['prism', 'pyramid', 'frustum']);
      const n = R.int(3, 12);
      const sName = solidName(kind, n);
      const F = getF(kind, n);
      const V = getV(kind, n);
      const E = getE(kind, n);
      const fName = faceCountName(F);
      const bShape = polyName(n);

      const conds = [];
      if (kind === 'prism') {
        const pat = R.int(1, 4);
        if (pat === 1) {
          conds.push(`(가) 두 밑면이 서로 평행하고 합동인 다각형이고, 옆면이 모두 직사각형인 각기둥이다.`);
          conds.push(`(나) ${fName}이다.`);
        } else if (pat === 2) {
          conds.push(`(가) 두 밑면은 서로 평행하고 합동인 ${bShape}이다.`);
          conds.push(`(나) 옆면은 모두 직사각형인 각기둥이다.`);
        } else if (pat === 3) {
          conds.push(`(가) 두 밑면이 서로 평행하고 합동인 각기둥이다.`);
          conds.push(`(나) 옆면의 모양은 모두 직사각형이다.`);
          conds.push(`(다) 꼭짓점의 개수는 $${V}$이다.`);
        } else {
          conds.push(`(가) 두 밑면이 서로 평행하고 합동인 각기둥이다.`);
          conds.push(`(나) 옆면의 모양은 모두 직사각형이다.`);
          conds.push(`(다) 모서리의 개수는 $${E}$이다.`);
        }
      } else if (kind === 'pyramid') {
        const pat = R.int(1, 3);
        if (pat === 1) {
          conds.push(`(가) 밑면이 $1$개이고 옆면이 모두 삼각형인 각뿔이다.`);
          conds.push(`(나) 밑면의 모양은 ${bShape}이다.`);
        } else if (pat === 2) {
          conds.push(`(가) 밑면이 $1$개인 각뿔이고 옆면의 모양은 모두 삼각형이다.`);
          conds.push(`(나) 모서리의 개수는 $${E}$이다.`);
        } else {
          conds.push(`(가) 밑면이 $1$개인 각뿔이고 옆면은 모두 삼각형이다.`);
          conds.push(`(나) 꼭짓점의 개수는 $${V}$이다.`);
        }
      } else {
        const pat = R.int(1, 4);
        if (pat === 1) {
          conds.push(`(가) 각뿔을 밑면에 평행한 평면으로 자를 때 생기는 각뿔대이다.`);
          conds.push(`(나) 옆면의 모양이 모두 사다리꼴이다.`);
          conds.push(`(다) 꼭짓점의 개수는 $${V}$이고, 모서리의 개수는 $${E}$이다.`);
        } else if (pat === 2) {
          conds.push(`(가) 두 밑면이 서로 평행한 각뿔대이다.`);
          conds.push(`(나) 꼭짓점의 개수가 $${V}$이다.`);
          conds.push(`(다) 옆면은 모두 직사각형이 아닌 사다리꼴이다.`);
        } else if (pat === 3) {
          conds.push(`(가) 두 밑면이 서로 평행한 각뿔대이다.`);
          conds.push(`(나) ${fName}이다.`);
          conds.push(`(다) 옆면의 모양이 모두 직사각형이 아닌 사다리꼴이다.`);
        } else {
          conds.push(`(가) 두 밑면은 서로 평행하고 합동이 아닌 각뿔대이다.`);
          conds.push(`(나) 두 밑면의 모양은 ${bShape}이다.`);
          conds.push(`(다) 옆면의 모양은 모두 사다리꼴이다.`);
        }
      }

      const box = conds.join('\n');
      const askNum = R.int(0, 1) === 1;
      if (!askNum) {
        const otherKinds = ['prism', 'pyramid', 'frustum'].filter(k => k !== kind);
        const wrongs = [
          solidName(otherKinds[0], n),
          solidName(otherKinds[1], n),
          solidName(kind, n >= 4 ? n - 1 : n + 2),
          solidName(kind, n <= 11 ? n + 1 : n - 2),
          solidName(otherKinds[0], n <= 11 ? n + 1 : n - 1)
        ];
        const ch = H.choices(R, sName, wrongs);
        return {
          question: `다음 조건을 모두 만족시키는 입체도형을 고르세요.\n${box}`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `주어진 조건을 모두 만족시키는 다면체는 ${sName}이다.`
        };
      } else {
        const subAsk = R.pick(['E', 'V', 'F', 'EV', 'FE']);
        if (subAsk === 'E') {
          return {
            question: `다음 조건을 모두 만족시키는 다면체의 모서리의 개수를 구하세요.\n${box}`,
            answer: E,
            solution: `주어진 조건을 모두 만족시키는 다면체는 ${sName}이므로 모서리의 개수는 $${E}$이다.`
          };
        } else if (subAsk === 'V') {
          return {
            question: `다음 조건을 모두 만족시키는 다면체의 꼭짓점의 개수를 구하세요.\n${box}`,
            answer: V,
            solution: `주어진 조건을 모두 만족시키는 다면체는 ${sName}이므로 꼭짓점의 개수는 $${V}$이다.`
          };
        } else if (subAsk === 'F') {
          return {
            question: `다음 조건을 모두 만족시키는 다면체의 면의 개수를 구하세요.\n${box}`,
            answer: F,
            solution: `주어진 조건을 모두 만족시키는 다면체는 ${sName}이므로 면의 개수는 $${F}$이다.`
          };
        } else if (subAsk === 'EV') {
          return {
            question: `다음 조건을 모두 만족시키는 다면체의 모서리의 개수를 $a$, 꼭짓점의 개수를 $b$라 할 때, $a+b$의 값을 구하세요.\n${box}`,
            answer: E + V,
            solution: `주어진 조건을 모두 만족시키는 다면체는 ${sName}이므로 모서리의 개수는 $a=${E}$, 꼭짓점의 개수는 $b=${V}$이다. 따라서 $a+b=${E + V}$이다.`
          };
        } else {
          return {
            question: `다음 조건을 모두 만족시키는 다면체의 면의 개수를 $a$, 모서리의 개수를 $b$라 할 때, $a+b$의 값을 구하세요.\n${box}`,
            answer: F + E,
            solution: `주어진 조건을 모두 만족시키는 다면체는 ${sName}이므로 면의 개수는 $a=${F}$, 모서리의 개수는 $b=${E}$이다. 따라서 $a+b=${F + E}$이다.`
          };
        }
      }
    }
  });

  T.push({
    id: 'h13polyhedron02',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const p = R.pick(PLATONIC);
        const extra = R.pick([
          `한 꼭짓점에 모이는 면의 개수는 $${p.m}$개이다.`,
          `면의 개수는 $${p.f}$개이다.`,
          `모서리의 개수는 $${p.e}$개이다.`,
          `꼭짓점의 개수는 $${p.v}$개이다.`,
          ...(p.parFace > 0 ? [`서로 평행한 면이 $${p.parFace}$쌍 있다.`] : [])
        ]);
        const wrongs = PLATONIC.filter(x => x.name !== p.name).map(x => x.name);
        const ch = H.choices(R, p.name, wrongs);
        return {
          question: `다음 조건을 모두 만족시키는 입체도형을 고르세요.\n(가) 정다면체이다.\n(나) 모든 면의 모양이 합동인 ${p.shape}이다.\n(다) ${extra}`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `모든 면이 합동인 ${p.shape}이고 ${extra.replace('이다.', '인')} 정다면체는 ${p.name}이다.`
        };
      } else if (mode === 1) {
        const p = R.pick(PLATONIC);
        const askType = R.int(0, 4);
        if (askType < 3) {
          const targets = [
            { label: '면의 개수', val: p.f },
            { label: '모서리의 개수', val: p.e },
            { label: '꼭짓점의 개수', val: p.v }
          ];
          const t = targets[askType];
          return {
            question: `다음 조건을 모두 만족시키는 정다면체의 ${H.m(t.label, '을를')} 구하세요.\n(가) 모든 면은 합동인 ${p.shape}이다.\n(나) 한 꼭짓점에 모이는 면의 개수는 $${p.m}$개이다.`,
            answer: t.val,
            solution: `모든 면이 합동인 ${p.shape}이고 한 꼭짓점에 모이는 면의 개수가 $${p.m}$개인 정다면체는 ${p.name}이다. 따라서 ${p.name}의 ${H.m(t.label, '은는')} $${t.val}$이다.`
          };
        } else if (askType === 3) {
          return {
            question: `다음 조건을 모두 만족시키는 정다면체의 모서리의 개수를 $a$, 꼭짓점의 개수를 $b$라 할 때, $a+b$의 값을 구하세요.\n(가) 모든 면은 합동인 ${p.shape}이다.\n(나) 한 꼭짓점에 모이는 면의 개수는 $${p.m}$개이다.`,
            answer: p.e + p.v,
            solution: `주어진 조건을 만족시키는 정다면체는 ${p.name}이므로 모서리의 개수는 $a=${p.e}$, 꼭짓점의 개수는 $b=${p.v}$이다. 따라서 $a+b=${p.e + p.v}$이다.`
          };
        } else {
          return {
            question: `다음 조건을 모두 만족시키는 정다면체의 면의 개수를 $a$, 꼭짓점의 개수를 $b$라 할 때, $a+b$의 값을 구하세요.\n(가) 모든 면은 합동인 ${p.shape}이다.\n(나) 한 꼭짓점에 모이는 면의 개수는 $${p.m}$개이다.`,
            answer: p.f + p.v,
            solution: `주어진 조건을 만족시키는 정다면체는 ${p.name}이므로 면의 개수는 $a=${p.f}$, 꼭짓점의 개수는 $b=${p.v}$이다. 따라서 $a+b=${p.f + p.v}$이다.`
          };
        }
      } else if (mode === 2) {
        const items = [
          { cond: '꼭짓점의 개수가 $4$개인', ans: '정사면체' },
          { cond: '꼭짓점의 개수가 $8$개인', ans: '정육면체' },
          { cond: '꼭짓점의 개수가 $6$개인', ans: '정팔면체' },
          { cond: '꼭짓점의 개수가 $20$개인', ans: '정십이면체' },
          { cond: '꼭짓점의 개수가 $12$개인', ans: '정이십면체' },
          { cond: '모서리의 개수가 $6$개인', ans: '정사면체' },
          { cond: '각 면의 모양이 정사각형인', ans: '정육면체' },
          { cond: '각 면의 모양이 정오각형인', ans: '정십이면체' },
          { cond: '한 꼭짓점에 모이는 면의 개수가 $4$개인', ans: '정팔면체' },
          { cond: '한 꼭짓점에 모이는 면의 개수가 $5$개인', ans: '정이십면체' },
          { cond: '면의 개수가 $8$개인', ans: '정팔면체' },
          { cond: '면의 개수가 $12$개인', ans: '정십이면체' },
          { cond: '면의 개수가 $20$개인', ans: '정이십면체' }
        ];
        const it = R.pick(items);
        const wrongs = PLATONIC.filter(x => x.name !== it.ans).map(x => x.name);
        const ch = H.choices(R, it.ans, wrongs);
        return {
          question: `정다면체 중 ${it.cond} 정다면체를 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `정다면체 중 ${it.cond} 것은 ${it.ans}이다.`
        };
      } else {
        const pairs = [
          {
            cond: '모서리의 개수가 $30$개인 두 정다면체',
            correct: '정십이면체, 정이십면체',
            wrongs: ['정사면체, 정육면체', '정육면체, 정팔면체', '정팔면체, 정십이면체', '정사면체, 정이십면체'],
            reason: '정십이면체와 정이십면체의 모서리의 개수는 모두 $30$개이다.'
          },
          {
            cond: '모서리의 개수가 $12$개인 두 정다면체',
            correct: '정육면체, 정팔면체',
            wrongs: ['정사면체, 정육면체', '정십이면체, 정이십면체', '정팔면체, 정십이면체', '정사면체, 정팔면체'],
            reason: '정육면체와 정팔면체의 모서리의 개수는 모두 $12$개이다.'
          },
          {
            cond: '각 면의 모양이 정삼각형인 세 정다면체',
            correct: '정사면체, 정팔면체, 정이십면체',
            wrongs: ['정사면체, 정육면체, 정팔면체', '정육면체, 정팔면체, 정십이면체', '정사면체, 정십이면체, 정이십면체', '정팔면체, 정십이면체, 정이십면체'],
            reason: '각 면의 모양이 정삼각형인 정다면체는 정사면체, 정팔면체, 정이십면체이다.'
          },
          {
            cond: '한 꼭짓점에 모이는 면의 개수가 $3$개인 세 정다면체',
            correct: '정사면체, 정육면체, 정십이면체',
            wrongs: ['정사면체, 정팔면체, 정이십면체', '정육면체, 정팔면체, 정십이면체', '정사면체, 정육면체, 정팔면체', '정육면체, 정십이면체, 정이십면체'],
            reason: '한 꼭짓점에 모이는 면의 개수가 $3$개인 정다면체는 정사면체, 정육면체, 정십이면체이다.'
          }
        ];
        const it = R.pick(pairs);
        const ch = H.choices(R, it.correct, it.wrongs);
        return {
          question: `정다면체 중 ${H.m(it.cond, '을를')} 바르게 짝 지은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: it.reason
        };
      }
    }
  });

  ;

  T.push({
    id: 'h13polyhedron04',
    gen(R) {
      const mode = R.int(0, 4);
      if (mode === 0) {
        const w = R.int(2, 9), h = R.int(3, 12), gap = R.int(2, 6);
        const askPerim = R.int(0, 1) === 1;
        const ans = askPerim ? 4 * (w + h) : 2 * w * h;
        const unit = askPerim ? 'cm' : 'cm$^{2}$';
        const target = askPerim ? '둘레의 길이는 몇 cm' : '넓이는 몇 cm$^{2}$';
        return {
          question: `다음 그림과 같이 직선 $l$에서 $${gap}$ cm만큼 떨어진 가로의 길이가 $${w}$ cm, 세로의 길이가 $${h}$ cm인 직사각형을 직선 $l$을 회전축으로 하여 $1$회전 시켰을 때 생기는 회전체를 회전축을 포함하는 평면으로 자른 단면의 ${target}인지 구하세요.`,
          figure: {
            tool: 'drawRotationProfile',
            input: { profile: 'rectangle', widthPx: 42, heightPx: 78, gap: 22, widthLabel: w + ' cm', heightLabel: h + ' cm' }
          },
          answer: ans,
          solution: askPerim
            ? `회전축을 포함하는 평면으로 자른 단면은 가로의 길이가 $${w}$ cm, 세로의 길이가 $${h}$ cm인 합동인 두 직사각형이므로 둘레의 길이는 $2\\times 2\\times(${w}+${h})=${ans}$(cm)이다.`
            : `회전축을 포함하는 평면으로 자른 단면은 가로의 길이가 $${w}$ cm, 세로의 길이가 $${h}$ cm인 합동인 두 직사각형이므로 넓이의 합은 $2\\times(${w}\\times ${h})=${ans}$(${unit})이다.`
        };
      } else if (mode === 1) {
        const w = R.int(2, 10), h = R.int(3, 14);
        const askArea = R.int(0, 1) === 1;
        const ans = askArea ? 2 * w * h : 4 * w + 2 * h;
        const target = askArea ? '넓이는 몇 cm$^{2}$' : '둘레의 길이는 몇 cm';
        return {
          question: `다음 그림과 같이 가로의 길이가 $${w}$ cm, 세로의 길이가 $${h}$ cm인 직사각형을 직선 $l$을 회전축으로 하여 $1$회전 시켰을 때 생기는 원기둥을 회전축을 포함하는 평면으로 자른 단면의 ${target}인지 구하세요.`,
          figure: {
            tool: 'drawRotationProfile',
            input: { profile: 'rectangle', widthPx: 46, heightPx: 82, widthLabel: w + ' cm', heightLabel: h + ' cm' }
          },
          answer: ans,
          solution: askArea
            ? `회전축을 포함하는 평면으로 자른 단면은 가로의 길이가 $2\\times ${w}=${2 * w}$(cm), 세로의 길이가 $${h}$ cm인 직사각형이므로 넓이는 $${2 * w}\\times ${h}=${ans}$(cm$^{2}$)이다.`
            : `회전축을 포함하는 평면으로 자른 단면은 가로의 길이가 $2\\times ${w}=${2 * w}$(cm), 세로의 길이가 $${h}$ cm인 직사각형이므로 둘레의 길이는 $2\\times(${2 * w}+${h})=${ans}$(cm)이다.`
        };
      } else if (mode === 2) {
        const TRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20]];
        const [tw, th, hyp] = R.pick(TRI);
        const k = R.int(1, 2);
        const w = tw * k, h = th * k, c = hyp * k;
        const askPerim = R.int(0, 1) === 1;
        const ans = askPerim ? 2 * w + 2 * c : w * h;
        const target = askPerim ? '둘레의 길이는 몇 cm' : '넓이는 몇 cm$^{2}$';
        return {
          question: `다음 그림과 같은 직각삼각형을 직선 $l$을 회전축으로 하여 $1$회전 시켰을 때 생기는 원뿔을 회전축을 포함하는 평면으로 자른 단면의 ${target}인지 구하세요.`,
          figure: {
            tool: 'drawRotationProfile',
            input: { profile: 'rightTriangle', widthPx: 52, heightPx: 72, widthLabel: w + ' cm', heightLabel: h + ' cm', hypLabel: c + ' cm' }
          },
          answer: ans,
          solution: askPerim
            ? `회전축을 포함하는 평면으로 자른 단면은 밑변의 길이가 $2\\times ${w}=${2 * w}$(cm)이고 두 등변의 길이가 각각 $${c}$ cm인 이등변삼각형이므로 둘레의 길이는 $${2 * w}+${c}+${c}=${ans}$(cm)이다.`
            : `회전축을 포함하는 평면으로 자른 단면은 밑변의 길이가 $2\\times ${w}=${2 * w}$(cm), 높이가 $${h}$ cm인 이등변삼각형이므로 넓이는 $\\frac{1}{2}\\times ${2 * w}\\times ${h}=${ans}$(cm$^{2}$)이다.`
        };
      } else if (mode === 3) {
        const topW = R.int(2, 7), botW = topW + R.int(2, 7), th = R.int(3, 11);
        const ans = (topW + botW) * th;
        return {
          question: `다음 그림과 같이 윗변의 길이가 $${topW}$ cm, 아랫변의 길이가 $${botW}$ cm, 높이가 $${th}$ cm인 사다리꼴을 직선 $l$을 회전축으로 하여 $1$회전 시켰을 때 생기는 원뿔대를 회전축을 포함하는 평면으로 자른 단면의 넓이는 몇 cm$^{2}$인지 구하세요.`,
          figure: {
            tool: 'drawRotationProfile',
            input: { profile: 'trapezoid', topWidthPx: 34, botWidthPx: 58, heightPx: 76, topLabel: topW + ' cm', botLabel: botW + ' cm', heightLabel: th + ' cm' }
          },
          answer: ans,
          solution: `회전축을 포함하는 평면으로 자른 단면은 윗변의 길이가 $2\\times ${topW}=${2 * topW}$(cm), 아랫변의 길이가 $2\\times ${botW}=${2 * botW}$(cm), 높이가 $${th}$ cm인 등변사다리꼴이므로 넓이는 $\\frac{1}{2}\\times(${2 * topW}+${2 * botW})\\times ${th}=${ans}$(cm$^{2}$)이다.`
        };
      } else {
        const PAIRS = [
          {
            fig: { tool: 'drawRevolutionSolid', input: { shape: 'coneFrustum' } },
            ans: '직선 $l$에 한 옆변이 붙어 있고 윗변과 아랫변이 모두 직선 $l$에 수직인 사다리꼴',
            wrongs: [
              '직선 $l$에 한 변이 붙어 있는 직사각형',
              '직선 $l$에 직각을 낀 한 변이 붙어 있는 직각삼각형',
              '직선 $l$에 지름이 붙어 있는 반원',
              '직선 $l$에서 일정한 거리만큼 떨어져 있는 직사각형'
            ]
          },
          {
            fig: { tool: 'drawRevolutionSolid', input: { shape: 'cylinderWithCone' } },
            ans: '직선 $l$에 한 변이 붙어 있는 직사각형 위에 직각삼각형의 밑변을 맞붙인 오각형',
            wrongs: [
              '직선 $l$에 한 옆변이 붙어 있는 사다리꼴',
              '직선 $l$에 빗변이 붙어 있는 직각삼각형',
              '직선 $l$에 반지름이 붙어 있는 사분원 위에 직각삼각형을 붙인 도형',
              '직선 $l$에서 떨어져 있는 직사각형'
            ]
          },
          {
            fig: { tool: 'drawRevolutionSolid', input: { shape: 'doubleCone' } },
            ans: '가장 긴 변(또는 한 변) 전체가 직선 $l$에 붙어 있고 나머지 꼭짓점이 직선 $l$ 밖에 있는 삼각형',
            wrongs: [
              '직선 $l$에 직각을 낀 한 변이 붙어 있고 다른 한 변이 직선 $l$에 수직인 직각삼각형',
              '직선 $l$에 한 변이 붙어 있는 직사각형',
              '직선 $l$에 한 옆변이 붙어 있는 사다리꼴',
              '직선 $l$에 지름이 붙어 있는 반원'
            ]
          },
          {
            fig: { tool: 'drawRevolutionSolid', input: { shape: 'hemisphereWithCone' } },
            ans: '직선 $l$에 반지름이 붙어 있는 사분원 위에 직각삼각형을 맞붙인 도형',
            wrongs: [
              '직선 $l$에 지름이 붙어 있는 반원',
              '직선 $l$에 한 변이 붙어 있는 직사각형 위에 사분원을 맞붙인 도형',
              '직선 $l$에 한 옆변이 붙어 있는 사다리꼴',
              '직선 $l$에 한 변이 붙어 있는 직각삼각형'
            ]
          },
          {
            fig: { tool: 'drawRevolutionSolid', input: { shape: 'hollowCylinder' } },
            ans: '직선 $l$에 평행한 한 변을 가지며 직선 $l$에서 떨어져 있는 직사각형',
            wrongs: [
              '직선 $l$에 한 변이 붙어 있는 직사각형',
              '직선 $l$에 한 옆변이 붙어 있는 사다리꼴',
              '직선 $l$에 지름이 붙어 있는 반원',
              '직선 $l$에 빗변이 붙어 있는 직각삼각형'
            ]
          }
        ];
        const it = R.pick(PAIRS);
        const ch = H.choices(R, it.ans, it.wrongs);
        return {
          question: `다음 그림과 같은 회전체를 만들기 위해 직선 $l$을 회전축으로 하여 $1$회전 시켜야 하는 평면도형으로 알맞은 것을 고르세요.`,
          figure: it.fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `주어진 회전체를 회전축을 포함하는 평면으로 자른 단면의 절반을 생각하면, 회전시켜야 하는 평면도형은 '${it.ans}'이다.`
        };
      }
    }
  });

  ;

  return {
    unit: 'm1_polyhedron',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h13polyhedron01","h13polyhedron02","h13polyhedron04"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

;

(function (REGISTER, H) {

(function (REGISTER0, H0) {
const J = (x, p) => { try { return H0.josa(x, p); } catch (e) { return p; } };
const H = Object.assign({}, H0, { josa: J, m: (x, p) => '$' + x + '$' + (p ? J(x, p) : '') });
const TX = (s) => typeof s !== 'string' ? s : s.replace(/\$\$/g, '$').replace(/\\[;,]/g, ' ').replace(/(건우|윤서|진수|병호|민호|시우|지수|연우|서아|윤아|수아|지호|준우|은서|예서|태호|민서|현우|재호|승우|지우|서우|민지)이(?=가|네|는|의)/g, '$1').replace(/ \/\/ /g, ' \\parallel ').replace(/\\therefore\s*/g, '').replace(/\\(max|min)/g, '\\mathrm{$1}');
const SP = (q) => typeof q !== 'string' ? q : q.split(String.fromCharCode(92,32)).join(' ').replace(new RegExp(String.fromCharCode(92,92)+'(times|div|le|ge|pm|angle|triangle)(?=[a-su-zA-Z0-9]{1}(?![a-z]))','g'), String.fromCharCode(92)+'$1 ');
const END = (q) => typeof q !== 'string' ? q : q.replace(/(나타내|써넣으|고치)세요/g, (m, v) => v === '써넣으' ? m : v === '고치' ? '고쳐 보세요' : '나타내어 보세요').replace(/푸세요/g, '풀어 보세요');
const REG = (g) => { const orig = g.make; const gd = H0.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = SP(END(TX(r.question))); r.solution = SP(r.solution); if (r.choices) r.choices = r.choices.map(SP); r.solution = TX(r.solution); if (r.choices) r.choices = r.choices.map(c => TX(typeof c === 'string' && !c.includes('$') && new RegExp(String.fromCharCode(92,92)+'(frac|sqrt|times|overline|angle|pi)').test(c) && !/[가-힣]/.test(c) ? '$' + c + '$' : c)); if (r.figure && /[0-9]\/[0-9]/.test(JSON.stringify(r.figure.input))) throw new Error('그림 슬래시 분수'); const I = r.figure && r.figure.input; if (I) { const same = (x, y) => x !== undefined && x === y; if ([...[].concat(I.dims || []), ...[].concat(I.ticks || []), ...[].concat(I.segments || [])].some(d => same(d.from, d.to) || same(d[0], d[1])) || [].concat(I.angles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2)) || [].concat(I.rightAngles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2))) throw new Error('점 이름 겹침'); const L = (I.pointLabels || []).map(x => typeof x === 'string' ? x : x.point); if (I.points && new Set(L).size !== L.length) throw new Error('점 이름 겹침'); } if (/undefined|NaN|\[object/.test(JSON.stringify(r))) throw new Error('값없음'); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER, H) {
REGISTER((function (H) {
  const T = [];
  const K_NUM = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구', '십', '십일', '십이', '십삼', '십사', '십오', '십육', '십칠', '십팔', '십구', '이십'];
  const polyName = (kind, n) => K_NUM[n] + (kind === 'prism' ? '각기둥' : kind === 'pyramid' ? '각뿔' : '각뿔대');
  const faceName = (f) => K_NUM[f] + '면체';
  const polyF = (kind, n) => kind === 'pyramid' ? n + 1 : n + 2;
  const polyE = (kind, n) => kind === 'pyramid' ? 2 * n : 3 * n;
  const polyV = (kind, n) => kind === 'pyramid' ? n + 1 : 2 * n;

  ;

  ;

  ;

  T.push({
    id: 'h14polyhedron01',
    gen(R) {
      const mode = R.int(0, 2);
      const PRISMS = ['삼각기둥', '사각기둥', '오각기둥', '육각기둥', '칠각기둥', '팔각기둥', '구각기둥', '십각기둥', '직육면체', '정육면체'];
      const PYRS = ['삼각뿔', '사각뿔', '오각뿔', '육각뿔', '칠각뿔', '팔각뿔', '구각뿔', '십각뿔'];
      const FRUSTS = ['삼각뿔대', '사각뿔대', '오각뿔대', '육각뿔대', '칠각뿔대', '팔각뿔대', '구각뿔대', '십각뿔대'];
      const REVS = ['원기둥', '원뿔', '원뿔대', '구'];
      if (mode === 0) {
        const n1 = R.int(1, 3), n2 = R.int(1, 3), n3 = R.int(1, 3), n4 = R.int(0, 2);
        const list = R.shuffle([...R.sample(PRISMS, n1), ...R.sample(PYRS, n2), ...R.sample(FRUSTS, n3), ...R.sample(REVS, n4)]);
        const qType = R.int(0, 3);
        let qText = '', ans = 0, exp = '';
        if (qType === 0) {
          qText = '옆면의 모양이 직사각형인 다면체의 개수를 $a$, 옆면의 모양이 삼각형인 다면체의 개수를 $b$라 할 때, $a+b$의 값을';
          ans = n1 + n2;
          exp = `옆면의 모양이 직사각형인 다면체(각기둥)는 $${n1}$개이므로 $a=${n1}$, 삼각형인 다면체(각뿔)는 $${n2}$개이므로 $b=${n2}$이다. 따라서 $a+b=${ans}$이다.`;
        } else if (qType === 1) {
          qText = '옆면의 모양이 직사각형이 아닌 사다리꼴인 다면체의 개수를 $a$, 두 밑면이 서로 평행한 다면체의 개수를 $b$라 할 때, $a+b$의 값을';
          ans = n3 + (n1 + n3);
          exp = `옆면의 모양이 직사각형이 아닌 사다리꼴인 다면체(각뿔대)는 $${n3}$개이므로 $a=${n3}$, 두 밑면이 평행한 다면체(각기둥, 각뿔대)는 $${n1}+${n3}=${n1 + n3}$(개)이므로 $b=${n1 + n3}$이다. 따라서 $a+b=${ans}$이다.`;
        } else if (qType === 2) {
          qText = '옆면의 모양이 사각형(직사각형 또는 사다리꼴)인 다면체는 모두 몇 개인지';
          ans = n1 + n3;
          exp = `옆면의 모양이 사각형인 다면체는 각기둥($${n1}$개)과 각뿔대($${n3}$개)이므로 모두 $${ans}$개이다.`;
        } else {
          qText = '밑면이 $2$개이고 서로 합동인 다면체는 모두 몇 개인지';
          ans = n1;
          exp = `밑면이 $2$개이고 서로 합동인 다면체는 각기둥이므로 모두 $${n1}$개이다. (각뿔대는 두 밑면이 평행하지만 합동은 아니고, 회전체는 다면체가 아니다.)`;
        }
        return {
          question: `다음 보기의 입체도형에 대하여 ${qText} 구하세요.\n${list.join(',  ')}`,
          answer: ans,
          solution: exp
        };
      }
      if (mode === 1) {
        const ALL = [
          ['정사면체', true, true],
          ['정팔면체', true, true],
          ['정이십면체', true, true],
          ['삼각뿔', true, false],
          ['삼각기둥', false, false],
          ['삼각뿔대', false, false],
          ['정육면체', false, false],
          ['정십이면체', false, false],
          ['사각뿔', false, false],
          ['오각뿔', false, false],
          ['사각기둥', false, false],
          ['육각뿔대', false, false]
        ];
        const askRegTri = R.int(0, 1) === 0;
        const picked = R.sample(ALL, 6);
        if (!picked.some(x => askRegTri ? x[2] : x[1])) picked[0] = ALL[0];
        const ans = picked.filter(x => askRegTri ? x[2] : x[1]).length;
        const names = picked.map(x => x[0]);
        const condText = askRegTri ? '모든 면이 합동인 정삼각형인 다면체' : '모든 면(밑면과 옆면)의 모양이 삼각형인 다면체';
        return {
          question: `다음 보기의 다면체 중에서 ${condText}는 모두 몇 개인지 구하세요.\n${names.join(',  ')}`,
          answer: ans,
          solution: `${condText}는 ${picked.filter(x => askRegTri ? x[2] : x[1]).map(x => x[0]).join(', ')}의 $${ans}$개이다.`
        };
      }
      const n = R.int(3, 10);
      const kName = K_NUM[n] + '각형';
      const items = [
        polyName('prism', n),
        polyName('pyramid', n),
        polyName('frustum', n),
        polyName('prism', n + 1),
        polyName('pyramid', n + 1),
        polyName('frustum', n + 1),
        polyName('prism', n + 2),
        polyName('pyramid', n + 2)
      ];
      const conds = [
        { c: `밑면의 모양이 ${kName}이고 옆면의 모양이 직사각형인 다면체`, a: items[0] },
        { c: `밑면의 모양이 ${kName}이고 옆면의 모양이 삼각형인 다면체`, a: items[1] },
        { c: `두 밑면이 서로 평행한 ${kName}이고 옆면의 모양이 직사각형이 아닌 사다리꼴인 다면체`, a: items[2] }
      ];
      const picked = R.pick(conds);
      const ch = H.choices(R, picked.a, items.filter(x => x !== picked.a));
      return {
        question: `${picked.c}를 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${picked.c}는 ${picked.a}이다.`
      };
    }
  });

  T.push({
    id: 'h14polyhedron02',
    gen(R) {
      const kind = R.pick(['prism', 'pyramid', 'frustum']);
      const kName = kind === 'prism' ? '각기둥' : kind === 'pyramid' ? '각뿔' : '각뿔대';
      const n = R.int(3, 15);
      const F = polyF(kind, n), E = polyE(kind, n), V = polyV(kind, n);
      const pName = polyName(kind, n);
      const mode = R.int(0, 3);
      if (mode === 0) {
        const sumEV = E + V;
        const askTarget = R.int(0, 1);
        const ans = askTarget === 0 ? F : n;
        const tStr = askTarget === 0 ? '이 다면체의 면의 개수' : '이 다면체의 한 밑면의 변의 개수';
        return {
          question: `어떤 ${kName}의 모서리의 개수와 꼭짓점의 개수의 합이 $${sumEV}$일 때, ${tStr}를 구하세요.`,
          answer: ans,
          solution: `한 밑면의 변의 개수를 $n$이라 하면 ${kName}의 모서리의 개수는 $${kind === 'pyramid' ? '2n' : '3n'}$, 꼭짓점의 개수는 $${kind === 'pyramid' ? 'n+1' : '2n'}$이다. $${kind === 'pyramid' ? '2n+(n+1)=3n+1' : '3n+2n=5n'}=${sumEV}$에서 $n=${n}$이므로 이 다면체는 ${pName}(${faceName(F)})이다. 따라서 구하는 값은 $${ans}$이다.`
        };
      }
      if (mode === 1) {
        const sumFEV = F + E + V;
        const askE = R.int(0, 1) === 0;
        const ans = askE ? E : V;
        return {
          question: `어떤 ${kName}의 면의 개수, 모서리의 개수, 꼭짓점의 개수의 합이 $${sumFEV}$일 때, 이 ${kName}의 ${askE ? '모서리' : '꼭짓점'}의 개수를 구하세요.`,
          answer: ans,
          solution: `한 밑면의 변의 개수를 $n$이라 하면 면, 모서리, 꼭짓점의 개수의 합은 $${kind === 'pyramid' ? '(n+1)+2n+(n+1)=4n+2' : '(n+2)+3n+2n=6n+2'}=${sumFEV}$이므로 $n=${n}$이다. 따라서 ${pName}의 ${askE ? '모서리의 개수는 $' + E + '$' : '꼭짓점의 개수는 $' + V + '$'}이다.`
        };
      }
      if (mode === 2) {
        const diffEF = E - F;
        return {
          question: `어떤 ${kName}의 모서리의 개수가 면의 개수보다 $${diffEF}$만큼 더 많을 때, 이 ${kName}의 꼭짓점의 개수를 구하세요.`,
          answer: V,
          solution: `한 밑면의 변의 개수를 $n$이라 하면 $${kind === 'pyramid' ? '2n-(n+1)=n-1' : '3n-(n+2)=2n-2'}=${diffEF}$에서 $n=${n}$이다. 따라서 ${pName}의 꼭짓점의 개수는 $${V}$이다.`
        };
      }
      const n1 = R.int(3, 12), n2 = R.int(3, 12), n3 = R.int(3, 12);
      const fPyr = n1 + 1, vPrism = 2 * n2, eFrus = 3 * n3;
      return {
        question: `모서리의 개수가 $${2 * n1}$인 각뿔의 면의 개수를 $a$, 면의 개수가 $${n2 + 2}$인 각기둥의 꼭짓점의 개수를 $b$, 꼭짓점의 개수가 $${2 * n3}$인 각뿔대의 모서리의 개수를 $c$라 할 때, $a+b+c$의 값을 구하세요.`,
        answer: fPyr + vPrism + eFrus,
        solution: `모서리의 개수가 $${2 * n1}$인 각뿔은 ${polyName('pyramid', n1)}이므로 $a=${fPyr}$, 면의 개수가 $${n2 + 2}$인 각기둥은 ${polyName('prism', n2)}이므로 $b=${vPrism}$, 꼭짓점의 개수가 $${2 * n3}$인 각뿔대는 ${polyName('frustum', n3)}이므로 $c=${eFrus}$이다. 따라서 $a+b+c=${fPyr}+${vPrism}+${eFrus}=${fPyr + vPrism + eFrus}$이다.`
      };
    }
  });

  ;

  ;

  return {
    unit: 'm1_polyhedron',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h14polyhedron01","h14polyhedron02"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

;

(function (REGISTER, H) {

(function (REGISTER0, H0) {
const J = (x, p) => { try { return H0.josa(x, p); } catch (e) { return p; } };
const H = Object.assign({}, H0, { josa: J, m: (x, p) => '$' + x + '$' + (p ? J(x, p) : '') });
const TX = (s) => typeof s !== 'string' ? s : s.replace(/\$\$/g, '$').replace(/\\[;,]/g, ' ').replace(/(건우|윤서|진수|병호|민호|시우|지수|연우|서아|윤아|수아|지호|준우|은서|예서|태호|민서|현우|재호|승우|지우|서우|민지)이(?=가|네|는|의)/g, '$1').replace(/ \/\/ /g, ' \\parallel ').replace(/\\therefore\s*/g, '').replace(/\\(max|min)/g, '\\mathrm{$1}');
const REG = (g) => { const orig = g.make; const gd = H0.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = TX(r.question); r.solution = TX(r.solution); if (r.choices) r.choices = r.choices.map(TX); if (r.figure && /[0-9]\/[0-9]/.test(JSON.stringify(r.figure.input))) throw new Error('그림 슬래시 분수'); if (/undefined|NaN|\[object/.test(JSON.stringify(r))) throw new Error('값없음'); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER, H) {
REGISTER((function (H) {
  const T = [];
  const K_NUM = ['','','이','삼','사','오','육','칠','팔','구','십','십일','십이','십삼','십사','십오','십육','십칠','십팔','십구','이십'];
  const polyName = (kind, n) => K_NUM[n] + (kind === 'prism' ? '각기둥' : kind === 'pyramid' ? '각뿔' : '각뿔대');
  const faceName = (f) => K_NUM[f] + '면체';
  const polyF = (kind, n) => kind === 'pyramid' ? n + 1 : n + 2;
  const polyE = (kind, n) => kind === 'pyramid' ? 2 * n : 3 * n;
  const polyV = (kind, n) => kind === 'pyramid' ? n + 1 : 2 * n;

  const REG_DATA = [
    { name: '정사면체', shape: '정삼각형', deg: 3, F: 4, E: 6, V: 4 },
    { name: '정육면체', shape: '정사각형', deg: 3, F: 6, E: 12, V: 8 },
    { name: '정팔면체', shape: '정삼각형', deg: 4, F: 8, E: 12, V: 6 },
    { name: '정십이면체', shape: '정오각형', deg: 3, F: 12, E: 30, V: 20 },
    { name: '정이십면체', shape: '정삼각형', deg: 5, F: 20, E: 30, V: 12 }
  ];


  ;


  T.push({
    id: 'polyhedronx02',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const isCone = R.int(0, 1) === 0;
        const solidName = isCone ? '원뿔' : '원뿔대';
        const truePool = isCone ? [
          '회전축을 포함하는 평면으로 자른 단면은 모두 합동인 이등변삼각형이다.',
          '회전축에 수직인 평면으로 자른 단면은 모두 원이지만 크기는 서로 다르다.',
          '밑면에 평행하지 않고 모선과만 만나도록 비스듬히 자른 단면은 타원이다.',
          '꼭짓점을 지나지 않으면서 밑면과 한 모선을 지나도록 자른 단면은 곡선과 선분으로 둘러싸인 도형이다.',
          '회전축은 꼭짓점과 밑면인 원의 중심을 지나는 직선 $1$개뿐이다.'
        ] : [
          '회전축을 포함하는 평면으로 자른 단면은 모두 합동인 등변사다리꼴이다.',
          '회전축에 수직인 평면으로 자른 단면은 모두 원이다.',
          '두 밑면과 만나지 않고 옆면만 비스듬히 자른 단면은 타원이다.',
          '두 밑면에 수직이고 회전축을 포함하지 않는 평면으로 자른 단면은 곡선과 선분으로 둘러싸인 도형이다.',
          '회전축을 포함하는 평면으로 자른 단면은 회전축을 대칭축으로 하는 선대칭도형이다.'
        ];
        const falsePool = isCone ? [
          '회전축에 수직인 평면으로 자른 단면은 모두 합동인 원이다.',
          '회전축을 포함하는 평면으로 자른 단면은 정삼각형이다.',
          '어떤 평면으로 잘라도 단면의 모양은 항상 삼각형이거나 원이다.',
          '회전축은 무수히 많다.',
          '밑면에 수직이고 회전축을 포함하지 않는 평면으로 자른 단면은 이등변삼각형이다.',
          '모선에 평행한 평면으로 자른 단면은 사다리꼴이다.'
        ] : [
          '회전축에 수직인 평면으로 자른 단면은 모두 합동인 원이다.',
          '회전축을 포함하는 평면으로 자른 단면은 직사각형이다.',
          '회전축은 무수히 많다.',
          '두 밑면을 모두 지나도록 자른 단면은 항상 사다리꼴이다.',
          '어떤 방향으로 잘라도 단면은 항상 선대칭도형이다.',
          '회전축을 포함하는 평면으로 자른 단면의 넓이는 자르는 방향에 따라 달라진다.'
        ];
        const askTrue = R.int(0, 1) === 0;
        const correct = R.pick(askTrue ? truePool : falsePool);
        const wrongs = R.sample(askTrue ? falsePool : truePool, 4);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 그림과 같은 ${solidName}을 평면으로 자를 때 생기는 단면과 회전축에 대한 설명으로 ${askTrue ? '옳은' : '옳지 않은'} 것을 고르세요.`,
          figure: isCone ? { tool: 'drawCrossSection', input: { mode: 'cutCone' } } : { tool: 'drawRevolutionSolid', input: { shape: 'coneFrustum', showAxis: true } },
          choices: ch.choices,
          answer: ch.answer,
          solution: `${solidName}을 회전축을 포함하는 평면으로 자른 단면은 합동인 ${isCone ? '이등변삼각형' : '등변사다리꼴'}이고, 회전축에 수직인 평면으로 자른 단면은 크기가 다른 원이다. 따라서 ${askTrue ? '옳은' : '옳지 않은'} 것은 ${ch.answer}번이다.`
        };
      }
      if (mode === 1) {
        const S_LIST = [
          { s: '원기둥', perp: '원', ax: '직사각형', perpCong: true },
          { s: '원뿔', perp: '원', ax: '이등변삼각형', perpCong: false },
          { s: '원뿔대', perp: '원', ax: '등변사다리꼴', perpCong: false },
          { s: '구', perp: '원', ax: '원', perpCong: false },
          { s: '반구', perp: '원', ax: '반원', perpCong: false }
        ];
        const target = R.pick(S_LIST);
        const askSolid = R.int(0, 1) === 0;
        if (askSolid) {
          const desc = target.s === '원기둥'
            ? '회전축에 수직인 평면으로 자른 단면이 모두 합동인 원이고, 회전축을 포함하는 평면으로 자른 단면이 직사각형인 회전체'
            : `회전축에 수직인 평면으로 자른 단면은 원이고, 회전축을 포함하는 평면으로 자른 단면은 ${target.ax}인 회전체`;
          const ch = H.choices(R, target.s, S_LIST.filter(x => x.s !== target.s).map(x => x.s).concat(['정팔면체', '육각기둥']));
          return {
            question: `다음 설명에 해당하는 회전체를 고르세요.\n${desc}`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `${target.s}은 회전축에 수직인 평면으로 자른 단면이 ${target.perp}이고, 회전축을 포함하는 평면으로 자른 단면이 ${target.ax}이다.`
          };
        }
        const pairs = [
          '원기둥 - 원 - 직사각형',
          '원뿔 - 원 - 이등변삼각형',
          '원뿔대 - 원 - 등변사다리꼴',
          '구 - 원 - 원',
          '원기둥 - 타원 - 사다리꼴',
          '원뿔 - 삼각형 - 원',
          '원뿔대 - 사다리꼴 - 직사각형',
          '구 - 반원 - 타원',
          '원뿔 - 원 - 직각삼각형'
        ];
        const trueP = pairs.slice(0, 4), falseP = pairs.slice(4);
        const askT = R.int(0, 1) === 0;
        const ch = H.choices(R, R.pick(askT ? trueP : falseP), R.sample(askT ? falseP : trueP, 4));
        return {
          question: `다음 중 「회전체 - 회전축에 수직인 평면으로 자른 단면 - 회전축을 포함하는 평면으로 자른 단면」의 모양을 짝 지은 것으로 ${askT ? '옳은' : '옳지 않은'} 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `회전체를 회전축에 수직인 평면으로 자른 단면은 항상 원이고, 회전축을 포함하는 평면으로 자른 단면은 원기둥은 직사각형, 원뿔은 이등변삼각형, 원뿔대는 등변사다리꼴, 구는 원이다.`
        };
      }
      const ALL_STMTS = [
        ['구의 회전축은 구의 중심을 지나는 직선으로 무수히 많다.', true],
        ['원뿔, 원기둥, 원뿔대의 회전축은 각각 $1$개뿐이다.', true],
        ['모든 회전체를 회전축에 수직인 평면으로 자를 때 생기는 단면의 경계는 항상 원이다.', true],
        ['모든 회전체를 회전축을 포함하는 평면으로 자를 때 생기는 단면은 모두 합동이며 회전축을 대칭축으로 하는 선대칭도형이다.', true],
        ['구를 어느 방향으로 잘라도 그 단면은 항상 원이다.', true],
        ['원기둥을 회전축에 수직인 평면으로 자를 때 생기는 단면은 모두 합동인 원이다.', true],
        ['구의 중심을 지나는 평면으로 자를 때 생기는 단면의 넓이가 가장 크다.', true],
        ['회전체를 회전축에 수직인 평면으로 자를 때 생기는 단면은 항상 모두 합동이다.', false],
        ['회전체를 회전축을 포함하는 평면으로 자를 때 생기는 단면은 모두 원이다.', false],
        ['원뿔대의 회전축은 무수히 많다.', false],
        ['원뿔을 회전축에 수직인 평면으로 자른 단면은 모두 합동인 원이다.', false],
        ['구를 평면으로 자를 때 생기는 단면은 모두 합동인 원이다.', false],
        ['회전체를 회전축을 포함하는 평면으로 자를 때 생기는 단면은 선대칭도형이지만 합동은 아니다.', false]
      ];
      const LABS = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
      const picked = R.sample(ALL_STMTS, 4);
      const ansCount = picked.filter(x => x[1]).length;
      const lines = picked.map((x, i) => `${LABS[i]}. ${x[0]}`).join('\n');
      const trueLabs = picked.map((x, i) => x[1] ? LABS[i] : null).filter(Boolean);
      return {
        question: `다음 보기 중 회전체와 그 단면에 대한 설명으로 옳은 것은 모두 몇 개인지 구하세요.\n${lines}`,
        answer: ansCount,
        solution: `옳은 설명은 ${trueLabs.length ? trueLabs.join(', ') : '없음'}이므로 모두 $${ansCount}$개이다.`
      };
    }
  });


  T.push({
    id: 'polyhedronx03',
    gen(R) {
      const POLY_POOL = ['삼각뿔','사각뿔','오각뿔','육각뿔','칠각뿔','삼각기둥','사각기둥','오각기둥','육각기둥','팔각기둥','직육면체','정육면체','삼각뿔대','사각뿔대','오각뿔대','육각뿔대','정사면체','정팔면체','정십이면체','정이십면체'];
      const REV_POOL = ['원기둥','원뿔','원뿔대','구','반구'];
      const FLAT_POOL = ['원','반원','직사각형','정삼각형','사다리꼴','정오각형','부채꼴','이등변삼각형'];
      const mode = R.int(0, 2);
      if (mode === 0) {
        const nP = R.int(2, 5), nR = R.int(2, 4), nF = R.int(1, 2);
        const items = R.shuffle([...R.sample(POLY_POOL, nP), ...R.sample(REV_POOL, nR), ...R.sample(FLAT_POOL, nF)]);
        const op = R.int(0, 2);
        const expr = op === 0 ? 'a+b' : op === 1 ? 'a-b' : '2a+b';
        const val = op === 0 ? nP + nR : op === 1 ? nP - nR : 2 * nP + nR;
        return {
          question: `다음 보기의 도형 중에서 다면체의 개수를 $a$, 회전체의 개수를 $b$라 할 때, $${expr}$의 값을 구하세요.\n${items.join(',  ')}`,
          answer: val,
          solution: `다면체는 ${items.filter(x => POLY_POOL.includes(x)).join(', ')}의 $${nP}$개이므로 $a=${nP}$이고, 회전체는 ${items.filter(x => REV_POOL.includes(x)).join(', ')}의 $${nR}$개이므로 $b=${nR}$이다. (나머지는 평면도형이다.) 따라서 $${expr}=${val}$이다.`
        };
      }
      if (mode === 1) {
        const nP = R.int(2, 4), nR = R.int(1, 4), nF = R.int(1, 3);
        const items = R.shuffle([...R.sample(POLY_POOL, nP), ...R.sample(REV_POOL, nR), ...R.sample(FLAT_POOL, nF)]);
        const askType = R.int(0, 2);
        const targetLabel = askType === 0 ? '회전체가 아닌 입체도형' : askType === 1 ? '입체도형이 아닌 것' : '다면체도 아니고 회전체도 아닌 것';
        const ans = askType === 0 ? nP : nF;
        return {
          question: `다음 보기의 도형 중에서 ${targetLabel}은 모두 몇 개인지 구하세요.\n${items.join(',  ')}`,
          answer: ans,
          solution: `보기 중 다면체는 $${nP}$개, 회전체는 $${nR}$개, 평면도형은 $${nF}$개이므로 ${targetLabel}의 개수는 $${ans}$이다.`
        };
      }
      const p1 = R.pick(POLY_POOL), p2 = R.pick(REV_POOL), p3 = R.pick(FLAT_POOL);
      const trueStmts = [
        `${p1}${H.josa(p1, '은는')} 다각형인 면으로만 둘러싸인 입체도형이므로 다면체이다.`,
        `${p2}${H.josa(p2, '은는')} 평면도형을 한 직선을 축으로 하여 $1$회전 시킬 때 생기는 입체도형이므로 회전체이다.`,
        `다면체를 둘러싸고 있는 다각형을 다면체의 면이라 하고, 다각형의 변을 다면체의 모서리라 한다.`,
        `${p3}${H.josa(p3, '은는')} 평면도형이므로 다면체도 아니고 회전체도 아니다.`,
        `원기둥, 원뿔, 구는 곡면으로 둘러싸인 부분이 있으므로 다면체가 아니다.`
      ];
      const falseStmts = [
        `${p2}${H.josa(p2, '은는')} 밑면이 다각형이므로 다면체이다.`,
        `${p3}${H.josa(p3, '은는')} 다각형이므로 다면체이다.`,
        `${p1}${H.josa(p1, '은는')} 평면도형을 $1$회전 시켜 얻을 수 있는 회전체이다.`,
        `원뿔대는 두 밑면이 평행하므로 각뿔대에 속하는 다면체이다.`,
        `구와 원기둥을 합쳐 놓은 입체도형은 다각형인 면으로만 둘러싸여 있으므로 다면체이다.`
      ];
      const askT = R.int(0, 1) === 0;
      const ch = H.choices(R, R.pick(askT ? trueStmts : falseStmts), R.sample(askT ? falseStmts : trueStmts, 4));
      return {
        question: `다음 중 다면체와 회전체에 대한 설명으로 ${askT ? '옳은' : '옳지 않은'} 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `다면체는 다각형인 면으로만 둘러싸인 입체도형이고, 회전체는 평면도형을 한 직선을 축으로 하여 $1$회전 시킬 때 생기는 입체도형이다. 따라서 정답은 ${ch.answer}번이다.`
      };
    }
  });


  ;


  ;


  T.push({
    id: 'polyhedronx06',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const r1 = R.int(2, 9), r2 = r1 + R.int(2, 8), sl = R.int(4, 12);
        const sub = R.int(0, 1);
        if (sub === 0) {
          const ans = 2 * r1 + 2 * r2 + sl;
          return {
            question: `다음 그림과 같이 두 밑면의 반지름의 길이가 각각 $${r1}\\text{ cm}$, $${r2}\\text{ cm}$이고 모선의 길이가 $${sl}\\text{ cm}$인 원뿔대의 전개도에서 옆면의 짧은 호의 길이를 $a\\pi\\text{ cm}$, 긴 호의 길이를 $b\\pi\\text{ cm}$, 두 호 사이의 폭(모선의 길이)을 $c\\text{ cm}$라 할 때, $a+b+c$의 값을 구하세요.`,
            figure: { tool: 'drawRevolutionSolid', input: { shape: 'coneFrustum', topRadiusLabel: r1 + ' cm', botRadiusLabel: r2 + ' cm', slantLabel: sl + ' cm' } },
            answer: ans,
            solution: `원뿔대의 전개도에서 옆면의 두 호의 길이는 두 밑면인 원의 둘레의 길이와 각각 같으므로 $a=2\\times ${r1}=${2 * r1}$, $b=2\\times ${r2}=${2 * r2}$이고, $c=${sl}$이다. 따라서 $a+b+c=${2 * r1}+${2 * r2}+${sl}=${ans}$이다.`
          };
        }
        const diff = 2 * (r2 - r1);
        return {
          question: `다음 그림과 같이 두 밑면의 반지름의 길이가 각각 $${r1}\\text{ cm}$, $${r2}\\text{ cm}$이고 모선의 길이가 $${sl}\\text{ cm}$인 원뿔대의 전개도에서 옆면을 둘러싼 긴 호의 길이와 짧은 호의 길이의 차가 $k\\pi\\text{ cm}$일 때, $k$의 값을 구하세요.`,
          figure: { tool: 'drawRevolutionSolid', input: { shape: 'coneFrustum', topRadiusLabel: r1 + ' cm', botRadiusLabel: r2 + ' cm', slantLabel: sl + ' cm' } },
          answer: diff,
          solution: `긴 호의 길이는 큰 밑면의 둘레의 길이인 $${2 * r2}\\pi\\text{ cm}$이고, 짧은 호의 길이는 작은 밑면의 둘레의 길이인 $${2 * r1}\\pi\\text{ cm}$이다. 따라서 두 호의 길이의 차는 $${2 * r2}\\pi-${2 * r1}\\pi=${diff}\\pi(\\text{cm})$이므로 $k=${diff}$이다.`
        };
      }
      if (mode === 1) {
        const k = R.pick([2, 3, 4, 5, 6]);
        const deg = 360 / k;
        const r1 = R.int(1, 5), dR = R.int(1, 4), r2 = r1 + dR;
        const innerL = k * r1, outerDiff = k * dR;
        const askSum = R.int(0, 1) === 0;
        const ans = askSum ? r1 + r2 : r2 - r1;
        return {
          question: `다음 그림과 같은 원뿔대의 전개도에서 옆면을 이루는 부채꼴의 중심각의 크기는 $${deg}^\\circ$이고, 작은 부채꼴의 반지름의 길이는 $${innerL}\\text{ cm}$, 원뿔대의 모선의 길이는 $${outerDiff}\\text{ cm}$입니다. 두 밑면인 원의 반지름의 길이를 각각 $a\\text{ cm}$, $b\\text{ cm}$ ($a<b$)라 할 때, $${askSum ? 'a+b' : 'b-a'}$의 값을 구하세요.`,
          figure: { tool: 'drawNet', input: { solid: 'frustum', angle: Math.min(260, Math.max(72, deg)), angleLabel: deg + '°', innerSlantLabel: innerL + ' cm', outerSlantLabel: outerDiff + ' cm', topRadiusLabel: 'a cm', botRadiusLabel: 'b cm' } },
          answer: ans,
          solution: `작은 밑면의 둘레의 길이는 $2\\pi a=2\\pi\\times ${innerL}\\times\\frac{${deg}}{360}$이므로 $a=${r1}$이고, 큰 밑면의 둘레의 길이는 $2\\pi b=2\\pi\\times(${innerL}+${outerDiff})\\times\\frac{${deg}}{360}$이므로 $b=${r2}$이다. 따라서 $${askSum ? 'a+b=' + ans : 'b-a=' + ans}$이다.`
        };
      }
      const r1 = R.int(2, 7), r2 = r1 + R.int(2, 6), sl = R.int(5, 11);
      const sumR = r1 + r2;
      return {
        question: `어떤 원뿔대의 전개도에서 두 밑면인 원의 둘레의 길이의 합이 $${2 * sumR}\\pi\\text{ cm}$이고, 작은 밑면의 반지름의 길이가 $${r1}\\text{ cm}$, 모선의 길이가 $${sl}\\text{ cm}$일 때, 큰 밑면인 원의 반지름의 길이는 몇 $\\text{cm}$인지 구하세요.`,
        figure: { tool: 'drawRevolutionSolid', input: { shape: 'coneFrustum', topRadiusLabel: r1 + ' cm', botRadiusLabel: 'x cm', slantLabel: sl + ' cm' } },
        answer: r2,
        solution: `큰 밑면인 원의 반지름의 길이를 $x\\text{ cm}$라 하면 두 밑면의 둘레의 길이의 합은 $2\\pi\\times ${r1}+2\\pi x=${2 * sumR}\\pi$이므로 $${r1}+x=${sumR}$에서 $x=${r2}$이다.`
      };
    }
  });


  ;


  ;


  ;


  T.push({
    id: 'polyhedronx10',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const reg = R.pick(REG_DATA);
        const askCode = R.int(0, 3);
        const targetText = askCode === 0 ? '꼭짓점의 개수와 모서리의 개수의 합' : askCode === 1 ? '면의 개수, 모서리의 개수, 꼭짓점의 개수의 합' : askCode === 2 ? '모서리의 개수' : '꼭짓점의 개수';
        const ans = askCode === 0 ? reg.V + reg.E : askCode === 1 ? reg.F + reg.E + reg.V : askCode === 2 ? reg.E : reg.V;
        const c1 = `(가) 모든 면이 합동인 ${reg.shape}이다.`;
        const c2 = reg.name === '정육면체' && R.int(0, 1) === 0
          ? `(나) 평행인 세 쌍의 면으로 이루어져 있고 한 꼭짓점에 모이는 면의 개수는 $${reg.deg}$이다.`
          : `(나) 한 꼭짓점에 모이는 면의 개수는 $${reg.deg}$이다.`;
        return {
          question: `다음 조건을 모두 만족시키는 정다면체의 ${targetText}을 구하세요.\n${c1}\n${c2}`,
          answer: ans,
          solution: `모든 면이 합동인 ${reg.shape}이고 한 꼭짓점에 모이는 면의 개수가 $${reg.deg}$인 정다면체는 ${reg.name}이다. ${reg.name}의 면의 개수는 $${reg.F}$, 모서리의 개수는 $${reg.E}$, 꼭짓점의 개수는 $${reg.V}$이므로 구하는 값은 $${ans}$이다.`
        };
      }
      if (mode === 1) {
        const [r1, r2] = R.sample(REG_DATA, 2);
        const prop1 = R.pick([['한 꼭짓점에 모인 면의 개수', 'deg'], ['면의 개수', 'F'], ['모서리의 개수', 'E'], ['꼭짓점의 개수', 'V']]);
        const prop2 = R.pick([['한 꼭짓점에 모인 면의 개수', 'deg'], ['면의 개수', 'F'], ['모서리의 개수', 'E'], ['꼭짓점의 개수', 'V']]);
        const a = r1[prop1[1]], b = r2[prop2[1]];
        return {
          question: `${r1.name}의 ${prop1[0]}를 $a$, ${r2.name}의 ${prop2[0]}를 $b$라 할 때, $a+b$의 값을 구하세요.`,
          answer: a + b,
          solution: `${r1.name}의 ${prop1[0]}는 $a=${a}$이고, ${r2.name}의 ${prop2[0]}는 $b=${b}$이므로 $a+b=${a}+${b}=${a + b}$이다.`
        };
      }
      if (mode === 2) {
        const reg = R.pick(REG_DATA);
        const givenProp = R.pick([
          [`모서리의 개수가 $${reg.E}$이고 모든 면이 합동인 ${reg.shape}인`, '면의 개수와 꼭짓점의 개수의 합', reg.F + reg.V],
          [`꼭짓점의 개수가 $${reg.V}$이고 한 꼭짓점에 모인 면의 개수가 $${reg.deg}$인`, '면의 개수와 모서리의 개수의 합', reg.F + reg.E],
          [`면의 개수가 $${reg.F}$인`, '한 꼭짓점에 모인 면의 개수와 꼭짓점의 개수의 합', reg.deg + reg.V]
        ]);
        return {
          question: `${givenProp[0]} 정다면체의 ${givenProp[1]}을 구하세요.`,
          answer: givenProp[2],
          solution: `주어진 조건을 만족시키는 정다면체는 ${reg.name}이다. ${reg.name}의 면의 개수는 $${reg.F}$, 모서리의 개수는 $${reg.E}$, 꼭짓점의 개수는 $${reg.V}$, 한 꼭짓점에 모인 면의 개수는 $${reg.deg}$이므로 구하는 합은 $${givenProp[2]}$이다.`
        };
      }
      const TRUE_S = [
        '정다면체는 정사면체, 정육면체, 정팔면체, 정십이면체, 정이십면체의 $5$가지뿐이다.',
        '정다면체의 한 면이 될 수 있는 정다각형은 정삼각형, 정사각형, 정오각형의 $3$가지뿐이다.',
        '한 꼭짓점에 모인 면의 개수가 $3$인 정다면체는 정사면체, 정육면체, 정십이면체의 $3$가지이다.',
        '정팔면체와 정육면체는 모서리의 개수가 $12$로 서로 같다.',
        '정십이면체와 정이십면체는 모서리의 개수가 $30$으로 서로 같다.',
        '정육면체의 면의 개수와 정팔면체의 꼭짓점의 개수는 $6$으로 서로 같다.',
        '입체도형이 되려면 한 꼭짓점에 모인 면의 개수가 $3$ 이상이고, 모인 각의 크기의 합이 $360^\\circ$보다 작아야 한다.'
      ];
      const FALSE_S = [
        '정다면체의 한 면이 될 수 있는 다각형은 정삼각형, 정사각형, 정오각형, 정육각형이다.',
        '한 꼭짓점에 $3$개의 면이 모이는 정다면체는 $1$개뿐이다.',
        '한 꼭짓점에 정삼각형이 $6$개 모이면 정다면체를 만들 수 있다.',
        '모든 면이 합동인 정다각형으로만 이루어져 있으면 항상 정다면체이다.',
        '정팔면체의 한 꼭짓점에 모이는 면의 개수는 $3$이다.',
        '정십이면체의 면의 모양은 정삼각형이고 꼭짓점의 개수는 $12$이다.',
        '정사면체의 모서리의 개수는 $8$이다.'
      ];
      const askT = R.int(0, 1) === 0;
      const ch = H.choices(R, R.pick(askT ? TRUE_S : FALSE_S), R.sample(askT ? FALSE_S : TRUE_S, 4));
      return {
        question: `다음 중 정다면체에 대한 설명으로 ${askT ? '옳은' : '옳지 않은'} 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `정다면체의 한 꼭짓점에 모인 각의 크기의 합은 $360^\\circ$보다 작아야 하므로 정육각형은 정다면체의 면이 될 수 없고, 정다면체는 $5$가지뿐이다. 따라서 정답은 ${ch.answer}번이다.`
      };
    }
  });


  T.push({
    id: 'polyhedronx11',
    gen(R) {
      const kind = R.pick(['prism', 'pyramid', 'frustum']);
      const n = R.int(3, 12);
      const F = polyF(kind, n), E = polyE(kind, n), V = polyV(kind, n);
      const pName = polyName(kind, n), fName = faceName(F), bShape = K_NUM[n] + '각형';
      let conds = [];
      if (kind === 'prism') {
        const vCond = R.int(0, 2);
        conds = vCond === 0
          ? [`(가) 두 밑면이 서로 평행하고 합동이다.`, `(나) 옆면의 모양은 모두 직사각형이다.`, `(다) ${fName}이다.`]
          : vCond === 1
          ? [`(가) 두 밑면이 서로 평행하다.`, `(나) 옆면의 모양은 직사각형이다.`, `(다) 꼭짓점의 개수는 $${V}$이다.`]
          : [`(가) 두 밑면이 서로 평행하고 합동인 다각형이다.`, `(나) 옆면의 모양은 직사각형이다.`, `(다) 모서리의 개수는 $${E}$이다.`];
      } else if (kind === 'pyramid') {
        const vCond = R.int(0, 2);
        conds = vCond === 0
          ? [`(가) ${fName}이다.`, `(나) 옆면의 모양은 모두 삼각형이다.`, `(다) 밑면의 모양은 ${bShape}이다.`]
          : vCond === 1
          ? [`(가) 밑면이 $1$개인 다면체이다.`, `(나) 옆면의 모양은 삼각형이다.`, `(다) 모서리의 개수는 $${E}$이다.`]
          : [`(가) 다면체이다.`, `(나) 옆면의 모양은 모두 삼각형이다.`, `(다) 꼭짓점의 개수는 $${V}$이다.`];
      } else {
        const vCond = R.int(0, 2);
        conds = vCond === 0
          ? [`(가) 두 밑면이 서로 평행하다.`, `(나) 옆면의 모양은 직사각형이 아닌 사다리꼴이다.`, `(다) 꼭짓점의 개수는 $${V}$이다.`]
          : vCond === 1
          ? [`(가) ${fName}이다.`, `(나) 두 밑면은 서로 평행하지만 합동은 아니다.`, `(다) 옆면의 모양은 사다리꼴이다.`]
          : [`(가) 두 밑면이 서로 평행한 다면체이다.`, `(나) 옆면이 모두 사다리꼴이고 합동인 두 밑면을 갖지 않는다.`, `(다) 모서리의 개수는 $${E}$이다.`];
      }
      const askCode = R.int(0, 3);
      let askStr = '', ans = 0;
      if (askCode === 0) { askStr = '면의 개수, 모서리의 개수, 꼭짓점의 개수의 합 $F+E+V$'; ans = F + E + V; }
      else if (askCode === 1) { askStr = '모서리의 개수와 꼭짓점의 개수의 합'; ans = E + V; }
      else if (askCode === 2) { askStr = '모서리의 개수에서 면의 개수를 뺀 값'; ans = E - F; }
      else { askStr = '모서리의 개수와 면의 개수의 합'; ans = E + F; }
      return {
        question: `다음 조건을 모두 만족시키는 다면체의 ${askStr}을 구하세요.\n${conds.join('\n')}`,
        answer: ans,
        solution: `주어진 조건을 모두 만족시키는 다면체는 ${pName}이다. ${pName}의 면의 개수는 $${F}$, 모서리의 개수는 $${E}$, 꼭짓점의 개수는 $${V}$이므로 구하는 값은 $${ans}$이다.`
      };
    }
  });


  ;


  ;


  T.push({
    id: 'polyhedronx14',
    gen(R) {
      const mode = R.int(0, 2);
      const ALL_P = [];
      for (const k of ['prism', 'pyramid', 'frustum']) {
        for (let n = 3; n <= 12; n++) {
          ALL_P.push({ name: polyName(k, n), k, n, F: polyF(k, n), E: polyE(k, n), V: polyV(k, n) });
        }
      }
      if (mode === 0) {
        const prop = R.pick([['면의 개수', 'F'], ['모서리의 개수', 'E'], ['꼭짓점의 개수', 'V']]);
        const key = prop[1];
        const askMax = R.int(0, 1) === 0;
        const byVal = {};
        for (const p of ALL_P) {
          if (!byVal[p[key]]) byVal[p[key]] = [];
          byVal[p[key]].push(p);
        }
        const distinctVals = R.sample(Object.keys(byVal).map(Number), 5).sort((a, b) => a - b);
        const picked = distinctVals.map(v => R.pick(byVal[v]));
        const target = askMax ? picked[4] : picked[0];
        const wrongs = picked.filter(x => x !== target).map(x => `${x.name}`);
        const ch = H.choices(R, target.name, wrongs);
        return {
          question: `다음 다면체 중에서 ${prop[0]}가 가장 ${askMax ? '많은' : '적은'} 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `각 다면체의 ${prop[0]}를 구하면 ${picked.map(x => `${x.name}은 $${x[key]}$`).join(', ')}이므로 가장 ${askMax ? '많은' : '적은'} 것은 ${target.name}이다.`
        };
      }
      if (mode === 1) {
        const prop = R.pick([
          ['면의 개수', 'F', [6, 7, 8, 9, 10, 11]],
          ['모서리의 개수', 'E', [6, 12, 18, 24]],
          ['꼭짓점의 개수', 'V', [6, 8, 10, 12, 14]]
        ]);
        const key = prop[1], targetVal = R.pick(prop[2]);
        const matching = ALL_P.filter(x => x[key] === targetVal);
        const nonMatching = ALL_P.filter(x => x[key] !== targetVal);
        const askDiff = R.int(0, 1) === 0 && matching.length >= 4;
        if (askDiff) {
          const correct = R.pick(nonMatching);
          const wrongs = R.sample(matching, 4);
          const ch = H.choices(R, correct.name, wrongs.map(x => x.name));
          return {
            question: `다음 다면체 중에서 ${prop[0]}가 나머지 넷과 다른 하나를 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `${wrongs.map(x => x.name).join(', ')}의 ${prop[0]}는 모두 $${targetVal}$이지만, ${correct.name}의 ${prop[0]}는 $${correct[key]}$이다.`
          };
        }
        const correct = R.pick(matching);
        const wrongs = R.sample(nonMatching, 4);
        const ch = H.choices(R, correct.name, wrongs.map(x => x.name));
        return {
          question: `다음 다면체 중에서 ${prop[0]}가 $${targetVal}$인 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${correct.name}의 ${prop[0]}는 $${targetVal}$이고, ${wrongs.map(x => `${x.name}은 $${x[key]}$`).join(', ')}이다.`
        };
      }
      const prop = R.pick([['면의 개수', 'F'], ['모서리의 개수', 'E'], ['꼭짓점의 개수', 'V']]);
      const key = prop[1];
      const items = R.sample(ALL_P, 5);
      const vals = items.map(x => x[key]);
      const maxV = Math.max(...vals), minV = Math.min(...vals);
      const askSum = R.int(0, 1) === 0;
      const ans = askSum ? maxV + minV : maxV - minV;
      return {
        question: `다음 보기의 다면체 중에서 ${prop[0]}가 가장 많은 다면체의 ${prop[0]}를 $M$, 가장 적은 다면체의 ${prop[0]}를 $m$이라 할 때, $${askSum ? 'M+m' : 'M-m'}$의 값을 구하세요.\n${items.map(x => x.name).join(',  ')}`,
        answer: ans,
        solution: `보기의 다면체의 ${prop[0]}는 각각 ${items.map(x => `${x.name} $${x[key]}$`).join(', ')}이므로 $M=${maxV}$, $m=${minV}$이다. 따라서 $${askSum ? 'M+m=' + ans : 'M-m=' + ans}$이다.`
      };
    }
  });

  return {
    unit: 'm1_polyhedron',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["polyhedronx02","polyhedronx03","polyhedronx06","polyhedronx10","polyhedronx11","polyhedronx14"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); R(g); }; })(REGISTER), H);


/*F1_LINKED*/;(function(R0,H){const keep=new Set(["f1_72_04_01_m1_f11a_u5_2_1_001", "f1_72_04_01_m1_f11a_u5_2_1_002", "f1_72_04_01_m1_f11a_u5_2_1_003", "f1_72_04_01_m1_f11a_u5_2_1_004", "f1_72_04_01_m1_f11a_u5_2_1_007", "f1_72_04_01_m1_f11a_u5_2_1_008", "f1_72_04_01_m1_f11a_u5_2_1_009", "f1_72_04_01_m1_f11a_u5_2_2_001", "f1_72_04_01_m1_f11a_u5_2_2_008", "f1_72_04_01_m1_f11a_u5_2_2_009", "f1_72_04_01_m1_f11a_u5_2_3_001", "f1_72_04_01_m1_f11a_u5_2_3_002", "f1_72_04_01_m1_f11a_u5_2_3_007", "f1_72_04_01_m1_f11a_u5_2_3_008", "f1_72_04_01_m1_f11a_u5_2_3_010", "f1_72_04_01_m1_f1b_u5_2_1_004", "f1_72_04_01_m1_f1b_u5_2_1_007", "f1_72_04_01_m1_f1b_u5_2_1_016", "f1_72_04_01_m1_f1b_u5_2_2_007", "f1_72_04_01_m1_f1b_u5_2_2_008", "f1_72_04_01_m1_f1b_u5_2_2_009", "f1_72_04_01_m1_f1b_u5_2_2_010", "f1_72_04_01_m1_f1b_u5_2_3_001", "f1_72_04_01_m1_f1b_u5_2_3_002", "f1_72_04_01_m1_f1c_u7_1_1_001", "f1_72_04_01_m1_f1c_u7_1_1_003", "f1_72_04_01_m1_f1c_u7_1_1_006", "f1_72_04_01_m1_f1c_u7_1_1_007", "f1_72_04_01_m1_f1c_u7_1_1_008", "f1_72_04_01_m1_f1c_u7_1_2_001", "f1_72_04_01_m1_f1c_u7_1_3_008", "f1_72_04_01_m1_f1d_u5_2_1_004", "f1_72_04_01_m1_f1d_u5_2_1_005", "f1_72_04_01_m1_f1d_u5_2_1_008", "f1_72_04_01_m1_f1d_u5_2_2_004", "f1_72_04_01_m1_f1d_u5_2_2_007", "f1_72_04_01_m1_f1d_u5_2_3_002", "f1_72_04_01_m1_f1d_u5_2_3_007", "f1_72_04_01_m1_f1e_u5_2_1_005", "f1_72_04_01_m1_f1e_u5_2_1_008", "f1_72_04_01_m1_f1e_u5_2_1_014", "f1_72_04_01_m1_f1e_u5_2_2_005", "f1_72_04_01_m1_f1e_u5_2_2_007", "f1_72_04_01_m1_f1e_u5_2_2_009", "f1_72_04_01_m1_f1e_u5_2_3_001", "f1_72_04_01_m1_f1e_u5_2_3_003", "f1_72_04_01_m1_f1e_u5_2_3_006", "f1_72_04_01_m1_f1f_u5_2_1_005", "f1_72_04_01_m1_f1f_u5_2_1_019", "f1_72_04_01_m1_f1f_u5_2_2_001", "f1_72_04_01_m1_f1f_u5_2_2_004", "f1_72_04_01_m1_f1f_u5_2_2_005", "f1_72_04_01_m1_f1f_u5_2_3_002", "f1_72_04_01_m1_f1f_u5_2_3_007", "f1_72_04_01_m1_f1f_u5_2_3_016", "f1_72_04_01_m1_f1f_u5_2_3_019", "f1_72_04_01_m1_f1g_u6_1_1_007", "f1_72_04_01_m1_f1g_u6_1_1_008", "f1_72_04_01_m1_f1g_u6_1_2_009", "f1_72_04_01_m1_f1g_u6_1_2_010", "f1_72_04_01_m1_f1g_u6_1_3_004", "f1_72_04_01_m1_f1g_u6_1_3_006", "f1_72_04_01_m1_f1g_u6_1_3_007", "f1_72_04_01_m1_f1g_u6_1_3_012", "f1_72_04_01_m1_f1h_u5_2_1_007", "f1_72_04_01_m1_f1h_u5_2_2_003", "f1_72_04_01_m1_f1h_u5_2_2_006", "f1_72_04_01_m1_f1h_u5_2_2_010", "f1_72_04_01_m1_f1h_u5_2_3_001", "f1_72_04_01_m1_f1h_u5_2_3_006", "f1_72_04_01_m1_f1h_u5_2_3_007", "f1_72_04_01_m1_f1h_u5_2_3_010", "f1_72_04_01_m1_f1i_u7_1_1_001", "f1_72_04_01_m1_f1i_u7_1_1_007", "f1_72_04_01_m1_f1i_u7_1_1_009", "f1_72_04_01_m1_f1i_u7_1_2_002", "f1_72_04_01_m1_f1i_u7_1_2_004", "f1_72_04_01_m1_f1i_u7_1_2_007", "f1_72_04_01_m1_f1i_u7_1_2_010", "f1_72_04_01_m1_f1i_u7_1_3_001", "f1_72_04_01_m1_f1i_u7_1_3_005", "f1_72_04_01_m1_f1i_u7_1_3_007", "f1_72_04_01_m1_f1i_u7_1_3_008", "f1_72_04_01_m1_f1j_u5_2_1_001", "f1_72_04_01_m1_f1j_u5_2_1_007", "f1_72_04_01_m1_f1j_u5_2_1_008", "f1_72_04_01_m1_f1j_u5_2_1_009", "f1_72_04_01_m1_f1j_u5_2_1_016", "f1_72_04_01_m1_f1j_u5_2_2_001", "f1_72_04_01_m1_f1j_u5_2_2_002", "f1_72_04_01_m1_f1j_u5_2_2_007", "f1_72_04_01_m1_f1j_u5_2_2_009"]);const R=g=>{g.types=g.types.filter(t=>keep.has(t.id));if(g.types.length)R0(g)};
(function(REGISTER,H){
(function(){
let __F1_R;
const __F1_RESETS=[];
const Math=Object.create(globalThis.Math);Object.defineProperty(Math,"random",{value:()=>__F1_R.next()});

function _ptNumVal(lbl) {
  if (lbl == null) return null;
  const m = String(lbl).match(/(\d+(?:\.\d+)?)/);
  return m ? parseFloat(m[1]) : null;
}
function _ptScale(v, base, lo, hi) {
  if (!v || !base) return 1;
  return Math.max(lo, Math.min(hi, Math.pow(v / base, 0.55)));
}

// ===== FIGSTYLE_BEGIN (자동 삽입: 원본 common/figstyle.js, 여기서 고치지 말 것) =====
/**
 * common/figstyle.js — 그림 도구 책 공통 그림 규칙 (단일 원본, 2026-11-28)
 * 고칠 때는 이 파일만 고친다. common/inject.py 가 units/<단원>/figure_tools.js 의 FIGSTYLE 블록을 갈아 끼운다
 * (compose.py, build_book.py 가 자동 호출). figure_tools.js 안의 블록은 직접 고치지 않는다.
 * 사용법: common/figstyle_spec.md
 */
var FIGSTYLE = (function () {
// ---------- 1. 디자인 값 ----------
const FONT = "'Times New Roman', Georgia, 'Noto Serif KR', 'Malgun Gothic', serif";
const SIZE = { label: 13, side: 13, point: 16, min: 11, max: 19 };          // min/max 는 화면(width) 기준 px
const STROKE = { main: 2, mark: 1.5, dim: 0.9 };                            // 장면 도구(도형 좌표) 단위
const SCREEN_STROKE = [[0.55, 0.85, 0.75], [0.85, 1.2, 1.0], [1.2, 1.6, 1.35], [1.6, 2.75, 1.9]]; // 화면 px [이상, 미만, 맞출 값]
const DASH = { dim: '3,2.4', hidden: '4,3.3' };                             // 장면 도구 단위 (화면 4,3.2 / 5.5,4.5)
const SCREEN_DASH = { dim: [4, 3.2], hidden: [5.5, 4.5] };
const SCALE = { figure: 1.35, text: 0.8, stroke: 0.85 };
const SERIF_FONT = FONT;
const DEFAULT_STROKE = '#000000';
const MARK_STROKE_WIDTH = STROKE.mark;
const TEXT_K = SCALE.text;
const BW = { mode: 'bw', isColor: false, outline: '#000000', unknown: '#000000', given: '#000000', pointText: '#000000',
  rightAngle: '#000000', shade: '#D4D4D8', getGroupColor: () => '#000000', classifyLabel: () => '#000000' };
const createTheme = () => BW;
let __LABEL_BOXES = [];
__F1_RESETS.push(()=>{__LABEL_BOXES=[];});
let __HAS_DOT = false;

// ---------- 2. 그리기 함수 (기본 도구에서 옮김) ----------
function renderFraction(num, den, x, y, options) {
  const o = options || {}, fs = o.fontSize || SIZE.label, fill = o.fill || DEFAULT_STROKE;
  const w = Math.max(String(num).length, String(den).length) * fs * 0.55 + 2;
  const one = (t, yy) => `<text x="${fmt(x)}" y="${fmt(yy)}" font-family="${FONT}" font-size="${fs}" fill="${fill}" text-anchor="middle" dominant-baseline="central"${/^[a-z]$/.test(t) ? ' font-style="italic"' : ''}>${escapeXml(t)}</text>`;
  const sign = o.sign ? `<text x="${fmt(x - w / 2 - fs * 0.4)}" y="${fmt(y)}" font-family="${FONT}" font-size="${fs}" fill="${fill}" text-anchor="middle" dominant-baseline="central">−</text>` : '';
  return sign + one(String(num), y - fs * 0.58) + `<line x1="${fmt(x - w / 2)}" y1="${fmt(y)}" x2="${fmt(x + w / 2)}" y2="${fmt(y)}" stroke="${fill}" stroke-width="${STROKE.dim}" />` + one(String(den), y + fs * 0.62);
}

function rad(deg) {
  return (deg * Math.PI) / 180;
}

function deg(radVal) {
  return (radVal * 180) / Math.PI;
}

function fmt(n) {
  return Number(n.toFixed(2));
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function vecSub(a, b) {
  return { x: a.x - b.x, y: a.y - b.y };
}

function vecLen(v) {
  return Math.hypot(v.x, v.y);
}

function vecUnit(v) {
  const l = vecLen(v) || 1;
  return { x: v.x / l, y: v.y / l };
}

function vecAdd(a, b) {
  return { x: a.x + b.x, y: a.y + b.y };
}

function vecScale(v, s) {
  return { x: v.x * s, y: v.y * s };
}

function dist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function normalizeAngle(a) {
  const twoPi = Math.PI * 2;
  return ((a % twoPi) + twoPi) % twoPi;
}
/**
 * 수학 표기용 리치 텍스트 렌더링:
 * 영문자 변수/점 이름(단, cm, mm, m 제외)은 이탤릭 serif, 숫자·기호·단위는 정체 serif
 */
function renderMathText(text, x, y, options) {
  const opts = options || {};
  const fontSize = opts.fontSize || 16;
  const anchor = opts.anchor || 'middle';
  const baseline = opts.baseline || 'central';
  const forceItalic = Boolean(opts.italic);
  const fill = opts.fill || DEFAULT_STROKE;
  const fr = /^\s*([-−]?)\s*(?:\((\d+|[a-z])\)|(\d+))\s*\/\s*(?:\((\d+|[a-z])\)|(\d+))\s*$/.exec(String(text));
  if (fr && !opts.rotate) return renderFraction(fr[2] || fr[3], fr[4] || fr[5], x, y, { fontSize, fill, sign: fr[1] });
  const raw = String(text).replace(/ /g, String.fromCharCode(160)); // 띄어쓰기가 사라지지 않게

  let inner = '';
  if (forceItalic) {
    inner = `<tspan font-style="italic">${escapeXml(raw)}</tspan>`;
  } else {
    const tokenRegex = /(cm|mm|[A-Za-z]+|[^A-Za-z]+)/g;
    const tokens = raw.match(tokenRegex) || [raw];
    inner = tokens
      .map((tok) => {
        if (tok === 'cm' || tok === 'mm' || tok === 'm') {
          return `<tspan font-style="normal">${escapeXml(tok)}</tspan>`;
        }
        if (/^[A-Za-z]+$/.test(tok)) {
          return `<tspan font-style="italic">${escapeXml(tok)}</tspan>`;
        }
        return `<tspan font-style="normal">${escapeXml(tok)}</tspan>`;
      })
      .join('');
  }
  // 이탤릭이 필요 없는 글자(예: 3 cm)는 tspan 없이 한 덩어리로 써서 어떤 변환기에서도 겹치지 않게 한다
  if (inner.indexOf('font-style="italic"') < 0) inner = escapeXml(raw);

  // 이탤릭과 보통 글자가 섞이면(x cm) 가운데 정렬 대신 시작 위치를 직접 계산한다 (일부 변환기에서 겹치는 것 방지)
  let tx = x, ta = anchor;
  if (anchor === 'middle' && inner.indexOf('<tspan') >= 0 && /[^A-Za-z]/.test(raw)) {
    const W = { ' ': 0.25, c: 0.44, m: 0.78, i: 0.28, l: 0.28, r: 0.35, t: 0.28 };
    let w = 0;
    for (const ch of raw) w += ch.charCodeAt(0) === 160 ? 0.25 : W[ch] != null ? W[ch] : /[A-Z]/.test(ch) ? 0.66 : 0.5;
    tx = x - (w * fontSize) / 2; ta = 'start';
  }
  return `<text x="${fmt(tx)}" y="${fmt(y)}" font-family="${SERIF_FONT}" font-size="${fontSize}" fill="${fill}" text-anchor="${ta}" dominant-baseline="${baseline}"${opts.rotate ? ` transform="rotate(${fmt(opts.rotate)} ${fmt(x)} ${fmt(y)})"` : ''}>${inner}</text>`;
}
function resolvePoint(pt, pointMap) {
  if (typeof pt === 'string') {
    if (!pointMap[pt]) {
      throw new Error(`알 수 없는 점 이름입니다: "${pt}"`);
    }
    return pointMap[pt];
  }
  if (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {
    return pt;
  }
  throw new Error('점 좌표 또는 점 이름이 올바르지 않습니다.');
}
/**
 * 같은 길이 표시 (tick marks) 렌더링
 */
function renderTicks(p1, p2, count, tickLen, color) {
  const n = count || 1;
  const half = (tickLen || 10) / 2;
  const strokeCol = color || DEFAULT_STROKE;
  const dir = vecUnit(vecSub(p2, p1));
  const perp = { x: -dir.y, y: dir.x };
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const spacing = 4.5;
  const out = [];
  for (let i = 0; i < n; i++) {
    const offset = (i - (n - 1) / 2) * spacing;
    const c = vecAdd(mid, vecScale(dir, offset));
    const a = vecAdd(c, vecScale(perp, half));
    const b = vecAdd(c, vecScale(perp, -half));
    out.push(
      `<line x1="${fmt(a.x)}" y1="${fmt(a.y)}" x2="${fmt(b.x)}" y2="${fmt(b.y)}" stroke="${strokeCol}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linecap="round" />`
    );
  }
  return out.join('\n  ');
}

/**
 * 평행선 표시 (화살촉 모양) 렌더링
 */
function renderParallelMarks(p1, p2, count, reverse, color) {
  const n = count || 1;
  const strokeCol = color || DEFAULT_STROKE;
  let dir = vecUnit(vecSub(p2, p1));
  if (reverse) dir = vecScale(dir, -1);
  const perp = { x: -dir.y, y: dir.x };
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const spacing = 6;
  const size = 6;
  const out = [];
  for (let i = 0; i < n; i++) {
    const offset = (i - (n - 1) / 2) * spacing;
    const tip = vecAdd(mid, vecScale(dir, offset + size * 0.4));
    const left = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, size * 0.75));
    const right = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, -size * 0.75));
    out.push(
      `<polyline points="${fmt(left.x)},${fmt(left.y)} ${fmt(tip.x)},${fmt(tip.y)} ${fmt(right.x)},${fmt(right.y)}" fill="none" stroke="${strokeCol}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linecap="round" stroke-linejoin="round" />`
    );
  }
  return out.join('\n  ');
}

/** 이미 그려진 요소 문자열에서 선분을 모은다 (line, polygon, polyline) */
function collectSegments(els) {
  const segs = [];
  const flat = [].concat(els).join('\n');
  let m;
  const reL = /<line [^>]*?x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/g;
  while ((m = reL.exec(flat))) segs.push([+m[1], +m[2], +m[3], +m[4]]);
  const reC = /<circle cx="([-\d.]+)" cy="([-\d.]+)" r="([-\d.]+)"/g;
  while ((m = reC.exec(flat))) {
    const cx0 = +m[1], cy0 = +m[2], rr = +m[3];
    if (rr > 6) for (let k = 0; k < 48; k++) { const t1 = (k * Math.PI) / 24, t2 = ((k + 1) * Math.PI) / 24; segs.push([cx0 + rr * Math.cos(t1), cy0 + rr * Math.sin(t1), cx0 + rr * Math.cos(t2), cy0 + rr * Math.sin(t2)]); }
  }
  const reP = /<(polygon|polyline) [^>]*?points="([^"]+)"/g;
  while ((m = reP.exec(flat))) {
    const pts = m[2].trim().split(/\s+/).map((t) => t.split(',').map(Number));
    for (let i = 0; i + 1 < pts.length; i++) segs.push([pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]]);
    if (m[1] === 'polygon' && pts.length > 2) segs.push([pts[pts.length - 1][0], pts[pts.length - 1][1], pts[0][0], pts[0][1]]);
  }
  return segs;
}
function boxHits(x0, y0, x1, y1) {
  return __LABEL_BOXES.some((q) => x0 < q.x1 && x1 > q.x0 && y0 < q.y1 && y1 > q.y0);
}
function segHitsRect(sg, x0, y0, x1, y1) {
  const n = Math.max(2, Math.ceil(Math.hypot(sg[2] - sg[0], sg[3] - sg[1]) / 2));
  for (let i = 0; i <= n; i++) {
    const x = sg[0] + ((sg[2] - sg[0]) * i) / n, y = sg[1] + ((sg[3] - sg[1]) * i) / n;
    if (x >= x0 && x <= x1 && y >= y0 && y <= y1) return true;
  }
  return false;
}
/**
 * 각 표시 (직각, 호, 같은 각 기호, 각도 라벨) 렌더링
 */
function renderAngle(vertex, pFrom, pTo, angleSpec, bounds, theme, allEls) {
  const spec = Object.assign({}, angleSpec || {});
  const th = theme || createTheme();
  const u1 = vecUnit(vecSub(pFrom, vertex));
  const u2 = vecUnit(vecSub(pTo, vertex));

  if (spec.type === 'right') {
    const s = spec.size || 12;
    const c1 = vecAdd(vertex, vecScale(u1, s));
    const c2 = vecAdd(c1, vecScale(u2, s));
    const c3 = vecAdd(vertex, vecScale(u2, s));
    return `<polyline points="${fmt(c1.x)},${fmt(c1.y)} ${fmt(c2.x)},${fmt(c2.y)} ${fmt(c3.x)},${fmt(c3.y)}" fill="none" stroke="${th.rightAngle}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linejoin="miter" />`;
  }

  let a1 = Math.atan2(u1.y, u1.x);
  let a2 = Math.atan2(u2.y, u2.x);
  let diff = normalizeAngle(a2 - a1);

  if (!spec.reflex && diff > Math.PI) {
    const tmp = a1;
    a1 = a2;
    a2 = tmp;
    diff = normalizeAngle(a2 - a1);
  } else if (spec.reflex && diff <= Math.PI) {
    const tmp = a1;
    a1 = a2;
    a2 = tmp;
    diff = normalizeAngle(a2 - a1);
  }

  // 호 반지름은 두 변 중 짧은 변의 35%를 넘지 않게 줄인다 (작은 삼각형에서 호가 겹치는 것 방지)
  const sideMin = Math.min(Math.hypot(pFrom.x - vertex.x, pFrom.y - vertex.y), Math.hypot(pTo.x - vertex.x, pTo.y - vertex.y));
  const r = Math.max(6, Math.min((spec.radius || 20) * 0.72, sideMin * 0.28));
  const markCount = spec.markCount || 1;
  const out = [];
  const largeArc = diff > Math.PI ? 1 : 0;

  const labelColor = spec.label ? th.classifyLabel(spec.label) : null;
  let markColor = null;
  if (spec.mark) {
    const groupKey =
      spec.colorGroup != null
        ? `angle-custom-${spec.colorGroup}`
        : spec.mark === 'arc' && markCount > 1
          ? `angle-arc-${markCount}`
          : `angle-${spec.mark}`;
    markColor = th.getGroupColor(groupKey);
  }
  const arcColor = markColor || labelColor || th.outline;
  const symColor = markColor || th.outline;

  if (spec.showArc !== false) {
    const arcs = spec.mark === 'double-arc' ? 2 : spec.mark === 'triple-arc' ? 3 : spec.mark === 'arc' ? markCount : 1;
    for (let i = 0; i < arcs; i++) {
      const ri = r - i * 4;
      if (ri <= 4) continue;
      const sx = vertex.x + ri * Math.cos(a1);
      const sy = vertex.y + ri * Math.sin(a1);
      const ex = vertex.x + ri * Math.cos(a1 + diff);
      const ey = vertex.y + ri * Math.sin(a1 + diff);
      out.push(
        `<path d="M ${fmt(sx)} ${fmt(sy)} A ${fmt(ri)} ${fmt(ri)} 0 ${largeArc} 1 ${fmt(ex)} ${fmt(ey)}" fill="none" stroke="${arcColor}" stroke-width="${MARK_STROKE_WIDTH}" />`
      );
    }
  }

  const midAngle = a1 + diff / 2;
  const many = markCount > 1 && spec.mark && spec.mark !== 'arc';
  const markR = spec.markRadius || (many ? r + 7 : r * 0.65);

  if (spec.mark === 'circle' && !__HAS_DOT) spec.mark = 'dot';
  if (spec.mark === 'dot' || spec.mark === 'circle' || spec.mark === 'cross' || spec.mark === 'triangle') {
    const spread = many ? Math.min(6.5 / markR, diff / (markCount + 0.3)) : diff > 0.45 ? 0.22 : 0.16;
    for (let i = 0; i < markCount; i++) {
      const ang = midAngle + (i - (markCount - 1) / 2) * spread;
      const mx = vertex.x + markR * Math.cos(ang);
      const my = vertex.y + markR * Math.sin(ang);
      if (spec.mark === 'dot') {
        out.push(`<circle cx="${fmt(mx)}" cy="${fmt(my)}" r="2.3" fill="${symColor}" />`);
      } else if (spec.mark === 'circle') {
        out.push(
          `<circle cx="${fmt(mx)}" cy="${fmt(my)}" r="2.6" fill="#FFFFFF" stroke="${symColor}" stroke-width="1.3" />`
        );
      } else if (spec.mark === 'cross') {
        const d = 2.6;
        out.push(
          `<line x1="${fmt(mx - d)}" y1="${fmt(my - d)}" x2="${fmt(mx + d)}" y2="${fmt(my + d)}" stroke="${symColor}" stroke-width="1.3" />`,
          `<line x1="${fmt(mx - d)}" y1="${fmt(my + d)}" x2="${fmt(mx + d)}" y2="${fmt(my - d)}" stroke="${symColor}" stroke-width="1.3" />`
        );
      } else if (spec.mark === 'triangle') {
        const sz = 3.2;
        const pA = { x: mx, y: my - sz };
        const pB = { x: mx - sz * 0.87, y: my + sz * 0.6 };
        const pC = { x: mx + sz * 0.87, y: my + sz * 0.6 };
        out.push(
          `<polygon points="${fmt(pA.x)},${fmt(pA.y)} ${fmt(pB.x)},${fmt(pB.y)} ${fmt(pC.x)},${fmt(pC.y)}" fill="#FFFFFF" stroke="${symColor}" stroke-width="1.2" />`
        );
      }
    }
  }

  if (spec.label) {
    const labelDist = Math.min(spec.labelDistance || r + 14, r + 16);
    let lx = vertex.x + labelDist * Math.cos(midAngle) + (spec.dx || 0);
    let ly = vertex.y + labelDist * Math.sin(midAngle) + (spec.dy || 0);
    let leader = null;
    let smallFs = null;
    // 글자가 선에 걸리지 않게: 후보 위치를 시험해 겹침 없는 곳을 고르고, 안쪽에 없으면 바깥에 놓고 지시선(화살표)을 그린다
    if (allEls && spec.dx == null && spec.dy == null) {
      const segs = collectSegments(allEls);
      const fs = Math.min(spec.fontSize || 13, 13);
      let bw = Math.max(14, String(spec.label).length * fs * 0.6) / 2 + 3;
      let bh = fs * 0.55 + 2.5;
      const hit = (x, y) => segs.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);
      const tryList = (dists, offs) => {
        for (const d of dists) for (const o of offs) {
          const a = midAngle + o;
          const x = vertex.x + d * Math.cos(a), y = vertex.y + d * Math.sin(a);
          if (!hit(x, y)) return { x, y, a, d };
        }
        return null;
      };
      let best = null;
      // 먼저 호에 가장 가까운 자리를 찾는다 (글자 실제 크기로 검사, 자기 각 안에서)
      // 1차: 여유 있게 호 바로 곁, 2차: 좁은 각은 여백을 최소로 해서 최대한 당긴다
      for (const [wk, hk, pad, gap, far] of [[0.5, 0.4, 2.8, 5, 20], [0.48, 0.34, 2, 3.5, 42], [0.43, 0.32, 0.6, 3, 46]]) {
        if (best) break;
        const hw = (Math.max(1.4, String(spec.label).length) * fs * TEXT_K * wk) / 2, hh = fs * TEXT_K * hk;
        const offs = [0, 0.05, -0.05, 0.1, -0.1, 0.16, -0.16, 0.22, -0.22, 0.28, -0.28].filter((o) => Math.abs(o) < diff / 2 - 0.1);
        for (let d = r + 7; d <= Math.min(r + far, sideMin - 9) && !best; d += 1) {
          for (const o of offs) {
            const a = midAngle + o;
            if (d - r < Math.abs(Math.cos(a)) * hw + Math.abs(Math.sin(a)) * hh + gap) continue;
            const x = vertex.x + d * Math.cos(a), y = vertex.y + d * Math.sin(a);
            const W = hw + pad, H = hh + pad;
            if (segs.some((sg) => segHitsRect(sg, x - W, y - H, x + W, y + H)) || boxHits(x - W, y - H, x + W, y + H)) continue;
            best = { x, y, a, d };
            break;
          }
        }
      }
      if (!best && hit(lx, ly)) {
        const inside = [];
        for (let d = r + 10; d <= Math.min(r + 46, sideMin - 11); d += 4) inside.push(d);
        best = tryList(inside, [0, 0.12, -0.12, 0.25, -0.25, 0.4, -0.4].filter((o) => Math.abs(o) < diff / 2 + 0.01));
 // 호에서 멀어졌으면 화살표로 이어 준다
        if (!best) {
          // 좁은 각: 여백을 줄여서 한 번 더 자기 각(부채꼴) 안에서 찾는다. 각 밖에는 화살표 없이 두지 않는다
          const bw0 = bw, bh0 = bh; bw -= 1.5; bh -= 1;
          const deeper = [];
          for (let d = r + 10; d <= Math.min(r + 62, sideMin - 11); d += 2) deeper.push(d);
          best = tryList(deeper, [0, 0.04, -0.04, 0.08, -0.08, 0.14, -0.14, 0.22, -0.22].filter((o) => Math.abs(o) < diff / 2 - 0.02));
          bw = bw0; bh = bh0;
        }
        if (!best) {
          // 화살표보다 먼저: 글자를 조금 줄여 자기 각 안에 넣는다
          const bw1 = bw, bh1 = bh, len = Math.max(1.4, String(spec.label).length);
          for (const f of [11, 10, 9]) {
            bw = (len * f * 0.55) / 2 + 0.5; bh = f * 0.42 + 0.3;
            const ds = [];
            for (let d = r + 4; d <= Math.min(r + 55, sideMin - 5); d += 1) ds.push(d);
            best = tryList(ds, [0, 0.03, -0.03, 0.07, -0.07, 0.12, -0.12, 0.18, -0.18, 0.26, -0.26].filter((o) => Math.abs(o) < diff / 2 - 0.02));
            if (best) { smallFs = f; break; }
          }
          bw = bw1; bh = bh1;
        }
        if (!best) {
          const far = [];
          for (let d = r + 16; d <= r + 70; d += 4) far.push(d);
          best = tryList(far, [0, 0.3, -0.3, 0.6, -0.6, 0.9, -0.9, 1.2, -1.2, 1.6, -1.6, 2.2, -2.2, Math.PI]);
          if (best) leader = best;
        }
      }
      if (best) { lx = best.x; ly = best.y; }
    }
    if (allEls) {
      const fs3 = Math.min(spec.fontSize || 13, 13);
      const bw3 = Math.max(14, String(spec.label).length * fs3 * 0.62) / 2 + 3, bh3 = fs3 * 0.55 + 3;
      __LABEL_BOXES.push({ x0: lx - bw3, y0: ly - bh3, x1: lx + bw3, y1: ly + bh3 });
    }
    if (bounds) {
      expandBounds(bounds, lx, ly, 18);
    }
    if (leader) {
      const ux = Math.cos(leader.a), uy = Math.sin(leader.a);
      const sx = vertex.x + r * 0.55 * Math.cos(midAngle), sy = vertex.y + r * 0.55 * Math.sin(midAngle);
      const ex = lx - ux * 12, ey = ly - uy * 9;
      const lc = labelColor || th.outline;
      out.push(`<line data-leader="1" x1="${fmt(ex)}" y1="${fmt(ey)}" x2="${fmt(sx)}" y2="${fmt(sy)}" stroke="${lc}" stroke-width="1" />`);
      const g = Math.atan2(sy - ey, sx - ex);
      const hx = (t) => sx - 6 * Math.cos(g + t), hy = (t) => sy - 6 * Math.sin(g + t);
      out.push(`<polyline points="${fmt(hx(0.4))},${fmt(hy(0.4))} ${fmt(sx)},${fmt(sy)} ${fmt(hx(-0.4))},${fmt(hy(-0.4))}" fill="none" stroke="${lc}" stroke-width="1" />`);
    }
    out.push(renderMathText(spec.label, lx, ly, { fontSize: smallFs || Math.min(spec.fontSize || 13, 13), fill: labelColor }));
  }

  return out.join('\n  ');
}
function createBounds() {
  return { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
}

function expandBounds(b, x, y, pad) {
  const p = pad || 0;
  if (x - p < b.minX) b.minX = x - p;
  if (y - p < b.minY) b.minY = y - p;
  if (x + p > b.maxX) b.maxX = x + p;
  if (y + p > b.maxY) b.maxY = y + p;
}

function wrapSvg(elements, bounds, options) {
  const opts = options || {};
  const pad = opts.padding != null ? opts.padding : 28;
  const minX = isFinite(bounds.minX) ? bounds.minX - pad : 0;
  const minY = isFinite(bounds.minY) ? bounds.minY - pad : 0;
  const maxX = isFinite(bounds.maxX) ? bounds.maxX + pad : 260;
  const maxY = isFinite(bounds.maxY) ? bounds.maxY + pad : 220;
  const vbW = Math.max(80, fmt(maxX - minX));
  const vbH = Math.max(80, fmt(maxY - minY));
  const width = opts.width || vbW;
  const height = opts.height || vbH;
  const bg = opts.background ? `<rect x="${fmt(minX)}" y="${fmt(minY)}" width="${vbW}" height="${vbH}" fill="${opts.background}" />` : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fmt(minX)} ${fmt(minY)} ${vbW} ${vbH}" width="${width}" height="${height}">
  ${bg}
  ${elements.filter(Boolean).join('\n  ')}
</svg>`;
}
/**
 * 점 라벨 배치: 중심(또는 지정 오프셋) 바깥 방향으로 자동 배치
 */
// 길이 표시 (11/28): 바깥 변 = 점선 호 + 호 가운데 글자, 안쪽 선·짧은 선 = 선에 나란한 글자
function renderSideLength(p1, p2, label, pts, bounds, th, opt) {
  const o = opt || {}, out = [], t = String(label);
  const dx = p2.x - p1.x, dy = p2.y - p1.y, L = Math.hypot(dx, dy) || 1;
  const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
  let nx = -dy / L, ny = dx / L;
  const side = pts.map((q) => (q.x - mx) * nx + (q.y - my) * ny);
  const pos = side.filter((v) => v > 4).length, neg = side.filter((v) => v < -4).length;
  if (pos > neg) { nx = -nx; ny = -ny; }
  const outer = pos === 0 || neg === 0;
  const half = Math.max(8, t.length * 3.4);
  if (outer && L >= half * 2 + 18) {
    const b = o.bulge || Math.max(14, Math.min(24, L * 0.15));
    const cx = mx + nx * b * 2, cy = my + ny * b * 2, lx = mx + nx * b + (o.dx || 0), ly = my + ny * b + (o.dy || 0);
    out.push(`<path d="M ${fmt(p1.x)} ${fmt(p1.y)} Q ${fmt(cx)} ${fmt(cy)} ${fmt(p2.x)} ${fmt(p2.y)}" fill="none" stroke="${th.outline}" stroke-width="0.9" stroke-dasharray="${DASH.dim}" />`);
    out.push(`<rect x="${fmt(lx - half)}" y="${fmt(ly - 7.5)}" width="${fmt(half * 2)}" height="15" fill="#FFFFFF" stroke="none" />`);
    out.push(renderMathText(t, lx, ly, { fontSize: 13, fill: th.pointText }));
    __LABEL_BOXES.push({ x0: lx - half, y0: ly - 9, x1: lx + half, y1: ly + 9 });
    expandBounds(bounds, lx, ly, half + 4);
  } else {
    let ang = (Math.atan2(dy, dx) * 180) / Math.PI;
    if (ang > 90) ang -= 180;
    if (ang <= -90) ang += 180;
    const d = o.ticks ? 12 : 9, lx = mx + nx * d + (o.dx || 0), ly = my + ny * d + (o.dy || 0);
    out.push(renderMathText(t, lx, ly, { fontSize: 13, fill: th.pointText, rotate: ang }));
    __LABEL_BOXES.push({ x0: lx - 9, y0: ly - 9, x1: lx + 9, y1: ly + 9 });
    expandBounds(bounds, lx, ly, half);
  }
  return out.join('\n  ');
}

function renderPointLabels(pointMap, labelSpecs, center, bounds, theme, allEls) {
  const th = theme || createTheme();
  const out = [];
  const specs = labelSpecs || [];
  const seen = {};
  const segs = allEls ? collectSegments(allEls) : null;
  for (let i = 0; i < specs.length; i++) {
    const item = typeof specs[i] === 'string' ? { point: specs[i] } : specs[i];
    const nameKey = String(item.text || item.label || item.point) + '@' + item.point;
    if (seen[nameKey]) continue;
    seen[nameKey] = true;
    const pt = !pointMap[item.point] && item.x != null && item.y != null ? { x: item.x, y: item.y } : resolvePoint(item.point, pointMap); // 직선 이름처럼 좌표만 있는 글자 허용
    const dir = vecUnit(vecSub(pt, center));
    const offset = item.distance != null ? item.distance : 15;
    let lx = item.x != null ? item.x : pt.x + dir.x * offset + (item.dx || 0);
    let ly = item.y != null ? item.y : pt.y + dir.y * offset + (item.dy || 0);
    // 점 이름이 선이나 다른 글자에 닿으면, 점 둘레의 다른 방향·거리를 시험해 빈 곳으로 옮긴다
    if (segs && item.auto) {
      // 중심 O 같은 점 이름: 선·각도 글자가 없는 빈 곳을 점 둘레에서 찾는다
      lx = item.ax; ly = item.ay;
      const bwA = 11, bhA = 10;
      const badA = (x, y) => segs.some((sg) => segHitsRect(sg, x - bwA, y - bhA, x + bwA, y + bhA)) || boxHits(x - bwA, y - bhA, x + bwA, y + bhA);
      if (badA(lx, ly)) {
        const baseA = Math.atan2(item.ay - pt.y, item.ax - pt.x);
        let foundA = null;
        for (const d of [14, 18, 23, 29]) {
          for (let k = 0; k < 16 && !foundA; k++) {
            const o = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (Math.PI / 8);
            const x = pt.x + d * Math.cos(baseA + o), y = pt.y + d * Math.sin(baseA + o);
            if (!badA(x, y)) foundA = { x, y };
          }
          if (foundA) break;
        }
        if (foundA) { lx = foundA.x; ly = foundA.y; }
      }
      __LABEL_BOXES.push({ x0: lx - bwA, y0: ly - bhA, x1: lx + bwA, y1: ly + bhA });
    } else if (segs && item.x == null && item.y == null && item.dx == null && item.dy == null) {
      const txt = String(item.text || item.label || item.point);
      const bw = Math.max(8, txt.length * 9) / 2 + 2, bh = 10;
      const bad = (x, y) => segs.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);
      if (bad(lx, ly)) {
        const base = Math.atan2(dir.y, dir.x);
        let found = null;
        // 좁은 틈에 끼우지 않는다: 먼저 여백이 넉넉한 자리를 찾고, 좌우가 모두 되면 다른 점에서 더 먼 쪽을 고른다
        const others = Object.keys(pointMap).filter((k) => k !== item.point).map((k) => pointMap[k]);
        const farness = (c) => Math.min(...others.map((q) => Math.hypot(q.x - c.x, q.y - c.y)), 999);
        const roomy = (x, y, m) => !segs.some((sg) => segHitsRect(sg, x - bw - m, y - bh - m, x + bw + m, y + bh + m)) && !boxHits(x - bw - m, y - bh - m, x + bw + m, y + bh + m);
        // 점 이름은 도형 바깥쪽 자리를 먼저 찾고, 없을 때만 안쪽을 쓴다
        const dist0 = Math.hypot(pt.x - center.x, pt.y - center.y);
        const outward = (c) => Math.hypot(c.x - center.x, c.y - center.y) >= dist0 + 4;
        for (const [margin, onlyOut] of [[4, true], [0, true], [4, false], [0, false]]) {
          for (const o of [0.4, 0.7, 1.0, 1.3, 1.7, 2.2]) {
            const cands = [];
            for (const d of onlyOut ? [offset, offset + 4, offset + 8, offset + 13, offset + 18] : [offset, offset + 4, offset + 8]) {
              for (const sg of [1, -1]) {
                const c = { x: pt.x + d * Math.cos(base + sg * o), y: pt.y + d * Math.sin(base + sg * o) };
                if (roomy(c.x, c.y, margin) && (!onlyOut || outward(c))) cands.push(c);
              }
              if (cands.length) break;
            }
            if (cands.length) { found = cands.sort((u, v) => farness(v) - farness(u))[0]; break; }
          }
          if (found) break;
        }
        if (found) { lx = found.x; ly = found.y; }
      }
      __LABEL_BOXES.push({ x0: lx - bw, y0: ly - bh, x1: lx + bw, y1: ly + bh });
    }
    expandBounds(bounds, lx, ly, 12);
    out.push(
      renderMathText(item.text || item.label || item.point, lx, ly, {
        fontSize: item.fontSize || 16,
        italic: item.italic != null ? item.italic : /^[A-Za-z]$/.test(item.text || item.label || item.point),
        fill: item.fill || th.pointText
      })
    );
  }
  return out.join('\n  ');
}

// ---------- 3. 새 생성기용 장면 도구 ----------
function enlarge(svg) {
  const k = SCALE.figure, n = (v) => String(Math.round(v * 100) / 100);
  return svg
    .replace(/(<svg [^>]*?width=")([0-9.]+)(" height=")([0-9.]+)"/, (m, a, w, b, h) => a + n(w * k) + b + n(h * k) + '"')
    .replace(/font-size="([0-9.]+)"/g, (m, v) => `font-size="${n(v * SCALE.text)}"`)
    .replace(/stroke-width="([0-9.]+)"/g, (m, v) => `stroke-width="${n(v * SCALE.stroke)}"`);
}
function scene(options) {
  const so = options || {}, els = [], boxes = [], bounds = createBounds(), seenNames = {}, used = [];
  const use = () => { __LABEL_BOXES = boxes; };
  const grow = (...ps) => ps.forEach((p) => expandBounds(bounds, p.x, p.y, 6));
  const keep = (...ps) => { grow(...ps); used.push(...ps); };
  const dash = (o) => (o && o.dashed ? ` stroke-dasharray="${DASH.hidden}"` : '');
  const fill = (o) => (o && o.shade ? BW.shade : 'none');
  const S = {
    els, boxes, bounds,
    raw(svgText, ...extent) { els.push(svgText); grow(...extent); return S; },
    line(p, q, o) { keep(p, q); els.push(`<line x1="${fmt(p.x)}" y1="${fmt(p.y)}" x2="${fmt(q.x)}" y2="${fmt(q.y)}" stroke="#000000" stroke-width="${(o && o.width) || STROKE.main}" stroke-linecap="round"${dash(o)} />`); return S; },
    polygon(pts, o) { keep(...pts); els.push(`<polygon points="${pts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ')}" fill="${fill(o)}" stroke="#000000" stroke-width="${STROKE.main}" stroke-linejoin="round"${dash(o)} />`); return S; },
    circle(c, r, o) { grow({ x: c.x - r, y: c.y - r }, { x: c.x + r, y: c.y + r }); els.push(`<circle cx="${fmt(c.x)}" cy="${fmt(c.y)}" r="${fmt(r)}" fill="${fill(o)}" stroke="#000000" stroke-width="${STROKE.main}"${dash(o)} />`); return S; },
    dot(p) { keep(p); els.push(`<circle cx="${fmt(p.x)}" cy="${fmt(p.y)}" r="2.6" fill="#000000" />`); return S; },
    ticks(p, q, count) { els.push(renderTicks(p, q, count)); return S; },
    parallel(p, q, count, reverse) { els.push(renderParallelMarks(p, q, count, reverse)); return S; },
    rightAngle(v, p, q, size) { use(); els.push(renderAngle(v, p, q, { type: 'right', size }, bounds, BW, els)); return S; },
    angle(v, p, q, spec) { use(); __HAS_DOT = Boolean(spec && spec.mark === 'dot'); els.push(renderAngle(v, p, q, Object.assign({}, spec), bounds, BW, els)); return S; },
    sideLength(p, q, label, o) { use(); grow(p, q); els.push(renderSideLength(p, q, label, (o && o.points) || used.slice(), bounds, BW, o)); return S; },
    pointNames(map, o) {
      use();
      const list = ((o && o.labels) || Object.keys(map)).map((s) => (typeof s === 'string' ? { point: s } : s))
        .filter((s) => { const k = s.text || s.point; if (seenNames[k]) return false; seenNames[k] = true; return true; });
      const pts = Object.keys(map).map((k) => map[k]);
      const center = (o && o.center) || { x: pts.reduce((a, p) => a + p.x, 0) / (pts.length || 1), y: pts.reduce((a, p) => a + p.y, 0) / (pts.length || 1) };
      els.push(renderPointLabels(map, list, center, bounds, BW, els)); return S;
    },
    text(t, x, y, o) { expandBounds(bounds, x, y, 14); els.push(renderMathText(t, x, y, Object.assign({ fontSize: SIZE.side }, o))); boxes.push({ x0: x - 9, y0: y - 9, x1: x + 9, y1: y + 9 }); return S; },
    fraction(num, den, x, y, o) { expandBounds(bounds, x, y, 16); els.push(renderFraction(num, den, x, y, o)); boxes.push({ x0: x - 9, y0: y - 14, x1: x + 9, y1: y + 14 }); return S; },
    svg() { return enlarge(wrapSvg(els, bounds, so)); }
  };
  return S;
}

// ---------- 4. 자동 일관화 층: 모든 renderFigure 결과에 적용 ----------
function normalize(svg) {
  svg = String(svg);
  const root = /<svg\b[^>]*>/.exec(svg);
  if (!root || root[0].indexOf('data-figstyle') >= 0) return svg;
  const vb = /viewBox=["']\s*[-\d.]+[ ,]+[-\d.]+[ ,]+([\d.]+)/.exec(root[0]), w = /\swidth=["']([\d.]+)(?:px)?["']/.exec(root[0]);
  const k = vb && w && +vb[1] > 0 && +w[1] > 0 ? w[1] / vb[1] : 1;
  const n = (v) => String(Math.round(v * 100) / 100);
  const attr = (s, name) => { const m = new RegExp('(?:^|\\s)' + name + '=(["\'])(.*?)\\1').exec(s); return m ? m[2] : null; };
  svg = svg.replace(/<([a-zA-Z][\w-]*)((?:\s+[^\s<>=\/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?)*)(\s*\/?)>/g, (all, tag, a, end) => {
    if (!a) return all;
    // 글꼴 (고정폭 글꼴은 자리 맞춤용이라 그대로)
    a = a.replace(/(\sfont-family=)(?:"([^"]*)"|'([^']*)')/g, (m, p, v1, v2) => (/mono|courier|consolas/i.test(v1 || v2) ? m : `${p}"${FONT}"`));
    a = a.replace(/(font-family:\s*)(?![^;"]*(?:mono|ourier|onsolas))[^;"]+/g, '$1Times New Roman, Georgia, Malgun Gothic, serif');
    // 글자 크기 하한·상한 (키울 때는 1.2배까지만: 겹침 방지)
    a = a.replace(/(\sfont-size=["']|font-size:\s*)([\d.]+)(?=(?:px)?\s*["';])/g, (m, p, v) => {
      const e = v * k;
      if (e < SIZE.min - 0.05) return p + n(Math.min(SIZE.min / k, v * 1.2));
      if (e > SIZE.max + 0.05) return p + n(SIZE.max / k);
      return m;
    });
    // 선 굵기 (글자의 흰 테두리와 흰 선은 그대로)
    if (tag !== 'text' && tag !== 'tspan' && !/^(#fff(fff)?|white)$/i.test(attr(a, 'stroke') || '')) {
      a = a.replace(/(\sstroke-width=["']|stroke-width:\s*)([\d.]+)(?=(?:px)?\s*["';])/g, (m, p, v) => {
        const e = v * k, b = SCREEN_STROKE.find((r) => e >= r[0] && e < r[1]);
        return b ? p + n(b[2] / k) : m;
      });
    }
    // 점선 간격: 치수용 / 가려진 선용 두 가지 (아주 촘촘한 점선과 긴 간격은 그대로)
    a = a.replace(/(\sstroke-dasharray=["']|stroke-dasharray:\s*)([\d.]+)[ ,]+([\d.]+)(?=\s*["';])/g, (m, p, d1, d2) => {
      const e = d1 * k;
      if (e <= 2.2 || e > 7.5 || d2 * k > 10) return m;
      const t = e <= 4.7 ? SCREEN_DASH.dim : SCREEN_DASH.hidden;
      return p + n(t[0] / k) + ',' + n(t[1] / k);
    });
    // 거의 검정은 검정으로
    a = a.replace(/(\s(?:fill|stroke)=["'])#(?:000|111|111111|111827|222|222222)(?=["'])/g, '$1#000000');
    // 눈금처럼 아주 짧은 선에는 화살표를 달지 않는다
    if (tag === 'line' && /marker-(start|mid|end)=/.test(a) && attr(a, 'data-leader') == null) {
      const len = Math.hypot(attr(a, 'x2') - attr(a, 'x1'), attr(a, 'y2') - attr(a, 'y1')) * k;
      if (len < 14) a = a.replace(/\smarker-(start|mid|end)=(?:"[^"]*"|'[^']*')/g, '');
    }
    return '<' + tag + a + end + '>';
  });
  const hasFamily = /(?:^|\s)font-family=/.test(root[0]);
  return svg.replace(/<svg\b/, `<svg data-figstyle="1"${hasFamily ? '' : ` font-family="${FONT}"`}`);
}
// ---------- 5. 글자 비키기 (11/28 Flash 2차: 선이 길이·각 글자를 가로지름). 중등 단원만 켠다 ----------
// 실선이 지나가는 글자는 가장 가까운 빈자리로 조금(최대 18px) 옮기고, 점선(치수선)만 지나가면 글자에 흰 테두리를 둘러 선을 끊는다.
// 옛 자리에서 새 자리까지 다른 선을 넘지 않으므로 각 글자가 옆 각으로 넘어가지 않는다. 옮길 곳이 없으면 그대로 둔다(검사기 L32 가 잡음).
function declutter(svg) {
  if (/transform=\s*["'](?!rotate)|<pattern\b|<mask|clip-path/.test(svg) || svg.indexOf('<svg', 5) > 0) return svg;
  const at = (s, k) => { const m = new RegExp('(?:^|[ \\t\\n])' + k + '="([^"]*)"').exec(s); return m ? m[1] : null; };
  const root = /<svg\b[^>]*>/.exec(svg)[0];
  const vb = (at(root, 'viewBox') || '').split(/[ ,]+/).map(Number);
  if (vb.length !== 4) return svg;
  const k = parseFloat(at(root, 'width')) / vb[2] || 1;
  const blank = svg.replace(/<(defs|marker)\b[\s\S]*?<\/\1>/g, (m) => ' '.repeat(m.length));
  const T = [], twins = []; // twins: 흰 테두리용으로 따로 깐 같은 글자(본 글자와 함께 움직인다)
  for (const m of blank.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const a = m[1], t = m[2].replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, 'x').trim();
    const fs = +(at(a, 'font-size') || 13), x = +at(a, 'x'), y = +at(a, 'y');
    if (!t || at(a, 'x') == null || !isFinite(x) || !isFinite(y)) continue;
    if (/stroke(="|:\s*)#fff/i.test(a) && /fill(="|:\s*)#fff/i.test(a)) { twins.push({ i: m.index, all: m[0], key: x + ',' + y + t }); continue; }
    const w = [...t].reduce((s, ch) => s + (/[ .,°()\-+−]/.test(ch) ? 0.36 : /[가-힣]/.test(ch) ? 0.95 : 0.52), 0) * fs;
    const an = at(a, 'text-anchor') || 'start';
    const cx = an === 'middle' ? x : an === 'end' ? x - w / 2 : x + w / 2;
    const cy = /central|middle/.test(a) ? y : y - fs * 0.33;
    const r = /rotate\(\s*(-?[\d.]+)(?:[ ,]+(-?[\d.]+)[ ,]+(-?[\d.]+))?/.exec(a);
    const th = r ? (r[1] * Math.PI) / 180 : 0, ox = r ? +(r[2] || 0) : 0, oy = r ? +(r[3] || 0) : 0;
    const wx = r ? ox + (cx - ox) * Math.cos(th) - (cy - oy) * Math.sin(th) : cx;
    const wy = r ? oy + (cx - ox) * Math.sin(th) + (cy - oy) * Math.cos(th) : cy;
    // 길이·각·미지수 식만 옮긴다(눈금 숫자·점 이름 제외)
    const target = /\d.*(°|cm|(?<![a-z])m(?![a-z]))|[xy]\s*°|°\s*[+\-−]/.test(t);
    T.push({ i: m.index, all: m[0], key: x + ',' + y + t, t,x: wx, y: wy, hw: w / 2, hh: fs * 0.3, th, target });
  }
  if (!T.some((b) => b.target)) return svg;
  const seg = [];
  const push = (p, q, dash) => { if (p.concat(q).every(isFinite)) seg.push({ p, q, dash }); };
  for (const m of blank.matchAll(/<(line|polygon|polyline|path|circle)\b([^>]*)>/g)) {
    const tag = m[1], a = m[2], st = at(a, 'stroke');
    if (!st || st === 'none' || /^(#fff(fff)?|white)$/i.test(st) || /transform=/.test(a)) continue;
    const d = /dasharray/.test(a);
    if (tag === 'line') push([+at(a, 'x1'), +at(a, 'y1')], [+at(a, 'x2'), +at(a, 'y2')], d);
    else if (tag === 'circle') {
      const c = [+at(a, 'cx'), +at(a, 'cy')], r = +at(a, 'r');
      for (let j = 0; j < 36; j++) push([c[0] + r * Math.cos(j / 36 * 2 * Math.PI), c[1] + r * Math.sin(j / 36 * 2 * Math.PI)], [c[0] + r * Math.cos((j + 1) / 36 * 2 * Math.PI), c[1] + r * Math.sin((j + 1) / 36 * 2 * Math.PI)], d);
    } else if (tag !== 'path') {
      const P = (at(a, 'points') || '').trim().split(/\s+/).map((s) => s.split(',').map(Number));
      for (let i = 0; i + 1 < P.length; i++) push(P[i], P[i + 1], d);
      if (tag === 'polygon' && P.length > 2) push(P[P.length - 1], P[0], d);
    } else {
      let cur = null, start = null;
      for (const c of (at(a, 'd') || '').matchAll(/([MLQAZHVCmlqazhvc])([^MLQAZHVCmlqazhvc]*)/g)) {
        const v = (c[2].match(/-?[\d.]+/g) || []).map(Number), op = c[1];
        if (op === 'M') { cur = [v[0], v[1]]; start = cur; for (let i = 2; i + 1 < v.length; i += 2) { push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; } }
        else if (op === 'L') for (let i = 0; i + 1 < v.length; i += 2) { if (cur) push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; }
        else if (op === 'Q' && cur) { const s = cur; for (let j = 1; j <= 12; j++) { const u = j / 12, n = [0, 1].map((e) => (1 - u) * (1 - u) * s[e] + 2 * u * (1 - u) * v[e] + u * u * v[2 + e]); push(cur, n, d); cur = n; } }
        else if (op === 'Z' && cur && start) { push(cur, start, d); cur = start; }
        else cur = v.length >= 2 ? [v[v.length - 2], v[v.length - 1]] : null;
      }
    }
  }
  // 선분이 (cx,cy) 중심, 각 th 로 돌아간 상자 안을 지나는 길이
  const inside = (s, cx, cy, hw, hh, th) => {
    const f = (p) => { const dx = p[0] - cx, dy = p[1] - cy; return [dx * Math.cos(th) + dy * Math.sin(th), -dx * Math.sin(th) + dy * Math.cos(th)]; };
    const A = f(s.p), B = f(s.q); let lo = 0, hi = 1;
    for (const e of [0, 1]) {
      const h = e ? hh : hw, v = B[e] - A[e];
      if (Math.abs(v) < 1e-9) { if (Math.abs(A[e]) > h) return 0; continue; }
      let t0 = (-h - A[e]) / v, t1 = (h - A[e]) / v; if (t0 > t1) [t0, t1] = [t1, t0];
      lo = Math.max(lo, t0); hi = Math.min(hi, t1);
    }
    return hi > lo ? (hi - lo) * Math.hypot(B[0] - A[0], B[1] - A[1]) : 0;
  };
  const cross = (a, b, c, d) => {
    const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
    return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0;
  };
  const edits = [];
  for (const b of T) {
    if (!b.target) continue;
    const hit = seg.filter((s) => inside(s, b.x, b.y, b.hw, b.hh, b.th) > 1.5 / k);
    if (!hit.length) continue;
    if (hit.every((s) => s.dash)) {
      if (!/paint-order/.test(b.all) && !twins.some((w) => w.key === b.key)) edits.push({ b, halo: true });
      continue;
    }
    const g = 1 / k;
    let best = null;
    for (let d = 2; d <= 18 && !best; d += 1) {
      for (let j = 0; j < 24 && !best; j++) {
        const x = b.x + d * g * Math.cos(j / 24 * 2 * Math.PI), y = b.y + d * g * Math.sin(j / 24 * 2 * Math.PI);
        if (x - b.hw < vb[0] || x + b.hw > vb[0] + vb[2] || y - b.hh < vb[1] || y + b.hh > vb[1] + vb[3]) continue;
        if (seg.some((s) => inside(s, x, y, b.hw + g, b.hh + g, b.th) > 0)) continue;
        if (T.some((o) => o !== b && Math.abs(o.x - x) < o.hw + b.hw && Math.abs(o.y - y) < o.hh + b.hh + 2 * g)) continue;
        // 글자 가운데를 스치지 않던 선은 넘지 않는다
        if (seg.some((s) => inside(s, b.x, b.y, 1.5 * g, 1.5 * g, 0) === 0 && cross([b.x, b.y], [x, y], s.p, s.q))) continue;
        best = { x, y };
      }
    }
    if (best) { edits.push({ b, dx: best.x - b.x, dy: best.y - b.y }); b.x = best.x; b.y = best.y; }
  }
  const n = (v) => String(Math.round(v * 100) / 100);
  const whites = [];
  for (const e of edits.slice()) if (!e.halo) for (const w of twins) if (w.key === e.b.key) edits.push({ b: w, dx: e.dx, dy: e.dy, twin: true });
  for (const e of edits.sort((p, q) => q.b.i - p.b.i)) {
    const b = e.b;
    let s = b.all;
    if (e.halo) {
      const css = `paint-order:stroke;stroke:#ffffff;stroke-width:${n(5 / k)}px;stroke-linejoin:round;`;
      s = /^<text\b[^>]*\sstyle="/.test(s) ? s.replace(/(\sstyle=")/, '$1' + css) : s.replace('<text', `<text style="${css}"`);
    } else {
      s = s.replace(/(<(?:text|tspan)\b[^>]*?\sx=")(-?[\d.]+)/g, (m, p, v) => p + n(+v + e.dx))
        .replace(/(<(?:text|tspan)\b[^>]*?\sy=")(-?[\d.]+)/g, (m, p, v) => p + n(+v + e.dy))
        .replace(/rotate\(\s*(-?[\d.]+)[ ,]+(-?[\d.]+)[ ,]+(-?[\d.]+)/, (m, r, ox, oy) => `rotate(${r} ${n(+ox + e.dx)} ${n(+oy + e.dy)}`);
      if (!e.twin) whites.push({ x: b.x - e.dx, y: b.y - e.dy, dx: e.dx, dy: e.dy });
    }
    svg = svg.slice(0, b.i) + s + svg.slice(b.i + b.all.length);
  }
  // 옮긴 글자 밑에 깔던 흰 네모도 함께 옮긴다
  if (whites.length) svg = svg.replace(/<rect\b[^>]*>/g, (r) => {
    if (!/fill="(#fff(fff)?|white)"/i.test(r)) return r;
    const x = +at(r, 'x'), y = +at(r, 'y'), w = +at(r, 'width'), h = +at(r, 'height');
    const m = whites.find((q) => h < 30 && Math.abs(x + w / 2 - q.x) < 3 && Math.abs(y + h / 2 - q.y) < 4);
    return m ? r.replace(/(\sx=")[^"]*/, '$1' + n(x + m.dx)).replace(/(\sy=")[^"]*/, '$1' + n(y + m.dy)) : r;
  });
  return svg;
}
function install(mod) {
  const base = mod.exports && mod.exports.renderFigure;
  if (!base || base.__figstyle) return;
  const wrapped = function () { const s = normalize(base.apply(this, arguments)); return api.declutterOn ? declutter(s) : s; };
  wrapped.__figstyle = true;
  mod.exports.renderFigure = wrapped;
}
const using = (boxes, fn) => { __LABEL_BOXES = boxes || []; return fn(); };
// 기본 도구가 자기 글자칸(boxes)을 넘겨 부르는 통로
const core = {
  text: renderMathText, ticks: renderTicks, parallel: renderParallelMarks, segments: collectSegments, segHitsRect, createBounds, expandBounds, wrapSvg,
  angle: (b, hasDot, ...args) => { __HAS_DOT = hasDot; return using(b, () => renderAngle(...args)); },
  sideLength: (b, ...args) => using(b, () => renderSideLength(...args)),
  pointLabels: (b, ...args) => using(b, () => renderPointLabels(...args))
};
const api = { VERSION: '1128', FONT, SIZE, STROKE, DASH, SCALE, scene, normalize, declutter, install, enlarge, fraction: renderFraction, text: renderMathText, core };
return api;
})();
if (typeof module === 'object' && module && /figstyle\.js$/.test(module.filename || '')) module.exports = FIGSTYLE;
/**
 * common/people.js — 초등 문제 그림용 사람 그리기 공통 부품 (단일 원본, 2026-11-28)
 * 순수 SVG 문자열 함수. 외부 이미지·글꼴 없음. 브라우저와 node 둘 다 동작.
 * common/inject.py 가 units/<단원>/figure_tools.js 의 FIGSTYLE 블록 바로 뒤에 넣는다(전역 PEOPLE).
 * 사용법: common/people_spec.md
 *
 *   PEOPLE.person(cx, by, {role, pose, seed, height, facing, item, ...})  -> SVG 조각 (발바닥이 by)
 *   PEOPLE.draw(cx, by, opts)  -> {svg, box:{x0,y0,x1,y1}, attrs}
 *   PEOPLE.row(n 또는 [opts...], {x0, x1, by, height, gap, pose, seed, labels, ...}) -> {svg, xs, height, scale, boxes}
 *   PEOPLE.svg(opts, {height, pad})  -> 사람 한 명 독립 <svg>
 *   PEOPLE.queueScene({count, seed, pose, height, labels, ground}) -> 한 줄 장면 독립 <svg>
 *   PEOPLE.hand(cx, cy, {angle, skin, size, fingers, open}) / PEOPLE.reachArm(p0, p1, {...}) -> 손·팔 조각
 */
var PEOPLE = (function () {
const INK = '#2e2f3e';
const NAMED = { '빨강': '#f05454', '주황': '#ff9933', '노랑': '#ffd43b', '초록': '#5cc46a', '파랑': '#4d94f0', '보라': '#a070e8',
  '분홍': '#ff85b8', '하늘': '#7cc4f2', '청록': '#3fbfae', '남색': '#3d5a99', '검정': '#3a3b48', '하양': '#ffffff', '회색': '#a8aebc',
  '갈색': '#b87d4b', '베이지': '#e9d3a8' };
const SKINS = ['#ffe4cf', '#fcd8bb', '#f6caa5', '#ecb992', '#dda57d'];
const HAIRC = { black: '#2b2523', dark: '#45302a', brown: '#6e4a33', gray: '#a3a2a8', white: '#dcdbe0' };
const TOPS = ['#f05454', '#ff9933', '#ffd43b', '#5cc46a', '#4d94f0', '#a070e8', '#ff85b8', '#3fbfae', '#7cc4f2', '#ffffff', '#3d5a99', '#f6a5c0'];
const PANTS = ['#3d5a99', '#5677b3', '#5b5f6b', '#c9a873', '#3a3b48', '#8a5830'];
const SHOES = ['#3a3b48', '#ffffff', '#f05454', '#4d94f0', '#8a5830', '#ff85b8', '#5cc46a'];
const BAGS = ['#f05454', '#4d94f0', '#ffd43b', '#5cc46a', '#a070e8', '#ff9933', '#ff85b8'];

// 몸 비율(머리 높이 h 단위). heads = 등신
const ROLE = {
  boy:     { heads: 3.9, kid: 1, sex: 'm', cy: .56, R: .42, T: .46, B: .44, chin: 0,   neck: .11, shY: 1.08, sw: .50, waist: 1.85, hipY: 2.30, hipX: .16, legW: .26, armW: .19, hand: .12, up: .60, fore: .55, thigh: .78, shin: .70 },
  girl:    { heads: 3.9, kid: 1, sex: 'f', cy: .56, R: .42, T: .46, B: .44, chin: 0,   neck: .105, shY: 1.08, sw: .47, waist: 1.85, hipY: 2.30, hipX: .155, legW: .245, armW: .18, hand: .115, up: .60, fore: .55, thigh: .78, shin: .70 },
  man:     { heads: 4.9, kid: 0, sex: 'm', cy: .55, R: .37, T: .47, B: .46, chin: .14, neck: .125, shY: 1.15, sw: .66, waist: 2.10, hipY: 2.60, hipX: .16, legW: .285, armW: .21, hand: .13, up: .86, fore: .76, thigh: 1.12, shin: 1.06 },
  woman:   { heads: 4.8, kid: 0, sex: 'f', cy: .55, R: .355, T: .46, B: .45, chin: .16, neck: .11, shY: 1.13, sw: .54, waist: 2.00, hipY: 2.55, hipX: .15, legW: .245, armW: .18, hand: .118, up: .82, fore: .74, thigh: 1.10, shin: 1.05 },
  grandpa: { heads: 4.7, kid: 0, sex: 'm', cy: .55, R: .37, T: .47, B: .46, chin: .12, neck: .125, shY: 1.15, sw: .62, waist: 2.05, hipY: 2.50, hipX: .16, legW: .27, armW: .2, hand: .125, up: .84, fore: .74, thigh: 1.06, shin: 1.02 },
  grandma: { heads: 4.5, kid: 0, sex: 'f', cy: .55, R: .36, T: .46, B: .45, chin: .14, neck: .11, shY: 1.13, sw: .55, waist: 1.95, hipY: 2.40, hipX: .155, legW: .24, armW: .175, hand: .115, up: .78, fore: .70, thigh: 1.00, shin: .98 }
};
const ROLE_KO = { '남자아이': 'boy', '여자아이': 'girl', '아빠': 'man', '남자': 'man', '엄마': 'woman', '여자': 'woman', '할아버지': 'grandpa', '할머니': 'grandma', '선생님': 'woman' };
// 아이 키를 1로 볼 때 어른 키 (row 에서 같은 줄에 섞을 때)
const REL = { boy: 1, girl: 1, man: 1.32, woman: 1.26, grandpa: 1.24, grandma: 1.16 };
const HAIRS = ['short', 'sidepart', 'buzz', 'spiky', 'curly', 'bob', 'ponytail', 'pigtails', 'long', 'bun', 'bald'];
const HAIR_BY_ROLE = {
  boy: ['short', 'sidepart', 'buzz', 'spiky', 'curly', 'short', 'sidepart'],
  girl: ['bob', 'ponytail', 'pigtails', 'long', 'bun', 'ponytail', 'bob', 'curly'],
  man: ['short', 'sidepart', 'buzz', 'curly', 'short'],
  woman: ['bob', 'long', 'ponytail', 'bun', 'curly'],
  grandpa: ['bald', 'buzz', 'sidepart'],
  grandma: ['bun', 'curly', 'bob']
};
// 자세: 각도는 아래쪽 기준, + 는 보는 쪽(facing). [위팔, 아래팔], [넓적다리, 정강이]
const POSE = {
  stand: { armF: [9, 4], armB: [-9, -4], legF: [2, 0], legB: [-2, 0] },
  wave:  { armF: [162, 174], armB: [-9, -4], legF: [2, 0], legB: [-2, 0], open: 1 },
  walk:  { armF: [10, 18], armB: [-16, -8], legF: [19, 8], legB: [-15, -30], side: 1 },
  run:   { armF: [34, 118], armB: [-46, 18], legF: [58, -18], legB: [-24, -42], side: 1, lean: .16 },
  sit:   { armF: [20, 76], armB: [14, 72], legF: [88, 1], legB: [84, -3], side: 1, seat: 1 },
  hold:  { armF: [14, -112], armB: [-14, 112], legF: [2, 0], legB: [-2, 0] },
  back:  { armF: [9, 4], armB: [-9, -4], legF: [2, 0], legB: [-2, 0], back: 1 }
};
const POSES = ['stand', 'wave', 'walk', 'run', 'sit', 'hold', 'back'];
const POSE_KO = { '서기': 'stand', '손들기': 'wave', '손 들기': 'wave', '걷기': 'walk', '달리기': 'run', '앉기': 'sit', '들기': 'hold', '뒷모습': 'back' };
const ITEMS = ['book', 'ball', 'box', 'balloon', 'flag', 'bag'];

const fmt = (v) => String(Math.round(v * 10) / 10);
const rad = (d) => d * Math.PI / 180;
function color(c, def) { if (!c) return def; if (NAMED[c]) return NAMED[c]; return /^(#[0-9a-fA-F]{3,8}|rgb|hsl)/.test(String(c)) ? c : def; }
function rng(seed) {
  let a = 0;
  if (typeof seed === 'string') { for (let i = 0; i < seed.length; i++) a = (a * 31 + seed.charCodeAt(i)) >>> 0; } else a = (Number(seed) || 1) >>> 0;
  a = (a * 2654435761 + 12345) >>> 0;
  const next = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  next(); next();
  return { next, pick: (L) => L[Math.floor(next() * L.length) % L.length], chance: (p) => next() < p };
}
function mix(c1, c2, t) {
  const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const a = p(c1), b = p(c2);
  return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

// 문제에 자주 나오는 이름으로 남녀 짐작 (모르는 이름은 seed 로)
const GIRL_NAMES = '서연 하윤 수아 지아 하은 서윤 민서 예린 유나 채원 소희 은지 지현 수빈 다은 예은 서현 나연 유진 혜원 미나 영희 지혜 수진 은서 지은 가은 윤서 소율 아린 하린 예나 서아 채은 지유 다인 수연 민지 보람 소연 지수 은비 혜진 미소 선아 수지 아영 나은 세아 예서 시은 주아 하율 이서 혜인 유리 해린 다현 소윤 민주 나래 슬기 진아 경희 정희 순희 지은이 지윤'.split(' ');
const BOY_NAMES = '민준 도윤 지훈 예준 태오 도현 지호 민수 준서 시우 하준 주원 건우 현우 우진 선우 서준 철수 태민 준호 동현 승민 재민 지성 민호 성민 준우 은우 유준 정우 승우 지환 승현 시윤 준혁 도훈 민재 현준 지후 이준 태윤 우현 진우 영수 상우 동민 준영 민규 태양 한결 시후 로운 지섭 기현 재윤 윤호 경민 형준 석진 영호 동수 길동 진호 승호 태현 민혁 도진 준수 영민 재현 성훈 대한'.split(' ');
function roleFromName(n) {
  if (!n) return null;
  n = String(n).trim();
  const F = { '엄마': 'woman', '어머니': 'woman', '이모': 'woman', '고모': 'woman', '선생님': 'woman', '할머니': 'grandma', '누나': 'girl', '언니': 'girl',
    '아빠': 'man', '아버지': 'man', '삼촌': 'man', '할아버지': 'grandpa', '형': 'boy', '오빠': 'boy' };
  if (F[n]) return F[n];
  if (GIRL_NAMES.indexOf(n) >= 0) return 'girl';
  if (BOY_NAMES.indexOf(n) >= 0) return 'boy';
  return null;
}

// ---------- 1. 속성 정하기 (seed 로 고정) ----------
function resolve(o) {
  o = o || {};
  const r = rng(o.seed == null ? 1 : o.seed);
  let role = ROLE_KO[o.role] || o.role || roleFromName(o.name) || (r.chance(0.5) ? 'boy' : 'girl');
  if (!ROLE[role]) throw new Error('PEOPLE: 모르는 role ' + role);
  const RO = ROLE[role];
  let pose = POSE_KO[o.pose] || o.pose || 'stand';
  if (!POSE[pose]) throw new Error('PEOPLE: 모르는 pose ' + pose);
  const hair = o.hair || r.pick(HAIR_BY_ROLE[role]);
  if (HAIRS.indexOf(hair) < 0) throw new Error('PEOPLE: 모르는 hair ' + hair);
  const old = role === 'grandpa' || role === 'grandma';
  const hairColor = color(o.hairColor, old ? HAIRC[r.pick(['gray', 'white', 'gray'])] : HAIRC[r.pick(['black', 'black', 'dark', 'dark', 'brown'])]);
  const skin = o.skin != null ? (typeof o.skin === 'number' ? SKINS[o.skin % SKINS.length] : o.skin) : SKINS[r.pick([0, 1, 1, 2, 2, 3, 4])];
  // 옷
  let top, sleeve, bottom;
  const tk = r.next();
  if (role === 'boy') { top = 'tee'; sleeve = tk < .6 ? 'short' : 'long'; bottom = r.chance(.6) ? 'pants' : 'shorts'; }
  else if (role === 'girl') { const k = r.next(); top = k < .3 ? 'dress' : 'tee'; sleeve = tk < .6 ? 'short' : 'long'; bottom = top === 'dress' ? 'none' : (k < .62 ? 'skirt' : k < .85 ? 'pants' : 'shorts'); }
  else if (role === 'man') { top = r.chance(.6) ? 'collar' : 'tee'; sleeve = top === 'collar' ? 'long' : (tk < .5 ? 'short' : 'long'); bottom = 'pants'; }
  else if (role === 'woman') { const k = r.next(); top = k < .3 ? 'dress' : k < .65 ? 'collar' : 'tee'; sleeve = tk < .5 ? 'short' : 'long'; bottom = top === 'dress' ? 'none' : (r.chance(.5) ? 'skirt' : 'pants'); }
  else if (role === 'grandpa') { top = 'cardigan'; sleeve = 'long'; bottom = 'pants'; }
  else { top = 'cardigan'; sleeve = 'long'; bottom = 'longskirt'; }
  if (o.top) top = o.top; if (o.sleeve) sleeve = o.sleeve; if (o.bottom) bottom = o.bottom;
  if (top === 'dress') bottom = 'none';
  const topColor = color(o.shirt, r.pick(TOPS));
  let botColor = color(o.pants, (bottom === 'skirt' || bottom === 'longskirt') ? r.pick(old ? ['#8a5830', '#5b5f6b', '#3d5a99', '#a070e8'] : TOPS) : r.pick(PANTS));
  if (botColor === topColor) botColor = bottom === 'pants' || bottom === 'shorts' ? '#3d5a99' : '#5b5f6b';
  const shoes = color(o.shoes, r.pick(old ? ['#3a3b48', '#8a5830'] : SHOES));
  const bag = o.bag != null ? o.bag : (RO.kid && r.chance(.35));
  const bagColor = color(o.bagColor, r.pick(BAGS));
  const glasses = o.glasses != null ? o.glasses : r.chance({ boy: .08, girl: .06, man: .3, woman: .15, grandpa: .65, grandma: .45 }[role]);
  const facing = o.facing === -1 || o.facing === 'left' ? -1 : 1;
  const item = o.item || (pose === 'hold' ? r.pick(['book', 'ball', 'box', 'balloon']) : null);
  if (item && ITEMS.indexOf(item) < 0) throw new Error('PEOPLE: 모르는 item ' + item);
  const itemColor = color(o.itemColor, r.pick(BAGS));
  const back = !!(o.back || POSE[pose].back);
  const hat = !!o.hat, hatColor = color(typeof o.hat === 'string' ? o.hat : o.hatColor, '#f05454');
  return { hat, hatColor, role, pose, hair, hairColor, skin, top, sleeve, bottom, topColor, botColor, shoes, bag, bagColor, glasses, facing, item, itemColor, back,
    tie: r.pick(['#f05454', '#ff85b8', '#ffd43b', '#4d94f0', '#a070e8']), sock: r.chance(.7) ? '#ffffff' : null };
}

// ---------- 2. 그리기 바탕 ----------
function canvas(cx, by, h, f, footY, ow) {
  const out = [];
  const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  const boxes = {}; let sec = 'ground';
  const X = (x) => cx + f * x * h, Y = (y) => by + (y - footY) * h;
  const grow1 = (b, px, py, r) => { b.x0 = Math.min(b.x0, px - r); b.x1 = Math.max(b.x1, px + r); b.y0 = Math.min(b.y0, py - r); b.y1 = Math.max(b.y1, py + r); };
  const grow = (px, py, r) => { grow1(box, px, py, r); grow1(boxes[sec] = boxes[sec] || { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity }, px, py, r); };
  const P = (x, y, r) => { const a = X(x), b = Y(y); grow(a, b, (r || 0) * h + ow / 2); return fmt(a) + ',' + fmt(b); };
  const st = (o, fill) => {
    o = o || {};
    let s = ` fill="${fill || 'none'}"`;
    if (o.stroke !== false) s += ` stroke="${o.stroke || INK}" stroke-width="${fmt(o.sw || ow)}" stroke-linejoin="round" stroke-linecap="round"`;
    if (o.opacity != null) s += ` opacity="${o.opacity}"`;
    return s;
  };
  const C = {
    out, box, boxes, X, Y, h, ow,
    section(name) { sec = name; out.push('\u0001' + name); },
    d(cmds) {
      return cmds.map((c) => {
        if (c[0] === 'Z') return 'Z';
        const ps = []; for (let i = 1; i < c.length; i += 2) ps.push(P(c[i], c[i + 1]));
        return c[0] + ps.join(' ');
      }).join(' ');
    },
    path(cmds, fill, o) { out.push(`<path d="${C.d(cmds)}"${st(o, fill)}/>`); },
    poly(pts, fill, o) { C.path(pts.map((p, i) => [i ? 'L' : 'M', p[0], p[1]]).concat([['Z']]), fill, o); },
    blob(pts, fill, o) { C.path(smooth(pts), fill, o); },
    ellipse(x, y, rx, ry, fill, o) {
      o = o || {};
      const rot = (o.rot || 0) * f;
      const a = X(x), b = Y(y), RX = rx * h, RY = ry * h;
      grow(a, b, Math.max(RX, RY) + ow / 2);
      out.push(`<ellipse cx="${fmt(a)}" cy="${fmt(b)}" rx="${fmt(RX)}" ry="${fmt(RY)}"${rot ? ` transform="rotate(${fmt(rot)} ${fmt(a)} ${fmt(b)})"` : ''}${st(o, fill)}/>`);
    },
    // 굵은 외곽선 + 평면색 팔다리 (관절은 둥글게)
    limb(pts, w, fill, o) {
      o = o || {};
      const pp = pts.map((p) => P(p[0], p[1], w / 2)).join(' ');
      if (o.stroke !== false) out.push(`<polyline points="${pp}" fill="none" stroke="${INK}" stroke-width="${fmt(w * h + 2 * ow)}" stroke-linecap="round" stroke-linejoin="round"/>`);
      out.push(`<polyline points="${pp}" fill="none" stroke="${fill}" stroke-width="${fmt(w * h)}" stroke-linecap="round" stroke-linejoin="round"/>`);
    },
    line(pts, w, col) { out.push(`<polyline points="${pts.map((p) => P(p[0], p[1])).join(' ')}" fill="none" stroke="${col || INK}" stroke-width="${fmt(w)}" stroke-linecap="round" stroke-linejoin="round"/>`); },
    raw(s) { out.push(s); }
  };
  return C;
}
// 닫힌 매끈한 곡선(Catmull-Rom → 베지에)
function smooth(pts) {
  const n = pts.length, cmds = [['M', pts[0][0], pts[0][1]]];
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    cmds.push(['C', p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]]);
  }
  cmds.push(['Z']);
  return cmds;
}
const arcPts = (cx, cy, rx, ry, a0, a1, n, wob) => {   // 수학 각도(위가 +), y 는 아래가 +
  const L = [];
  for (let i = 0; i <= n; i++) {
    const a = rad(a0 + (a1 - a0) * i / n), k = wob ? (i % 2 ? 1 + wob : 1) : 1;
    L.push([cx + rx * k * Math.cos(a), cy - ry * k * Math.sin(a)]);
  }
  return L;
};
const tr = (L, dx, dy) => L.map((p) => [p[0] + dx, p[1] + dy]);
const mirror = (L) => L.map((p) => [-p[0], p[1]]).reverse();

// ---------- 3. 머리카락 ----------
// 반환: {back: [모양...], front: [모양...]}  모양 = {pts, sharp} 또는 {ell:[x,y,rx,ry,rot], fill}
function hairShapes(A, RO, backView) {
  const R = RO.R, T = RO.T, hc = A.hairColor, st = A.hair;
  const skull = (ex, ey, wob, n) => arcPts(0, -.02, R + ex, T + ey, 192, -12, n || 12, wob);
  const back = [], front = [];
  const add = (L, pts, extra) => L.push(Object.assign({ pts, fill: hc }, extra || {}));
  if (backView) {
    if (st === 'bald') {
      add(front, [[-R - .01, -.12], [-R * .7, .1], [0, .16], [R * .7, .1], [R + .01, -.12], [R + .03, .2], [R * .6, .36], [0, .4], [-R * .6, .36], [-R - .03, .2]]);
      return { back, front };
    }
    const wob = st === 'curly' ? .06 : 0, spiky = st === 'spiky';
    let nape = [[R + .03, .26], [R * .55, .36], [0, .38], [-R * .55, .36], [-R - .03, .26]];
    if (st === 'bob') nape = [[R + .1, .38], [R * .5, .44], [-R * .5, .44], [-R - .1, .38]];
    if (st === 'long') nape = [[R + .14, .95], [R * .4, 1.02], [-R * .4, 1.02], [-R - .14, .95]];
    const top = skull(st === 'buzz' ? .02 : .05, st === 'buzz' ? .03 : .07, wob || (spiky ? .14 : 0), spiky ? 14 : 16);
    add(front, top.concat(nape), { sharp: spiky });
    if (st === 'ponytail') add(front, [[-.1, -.1], [.1, -.1], [.14, .35], [.06, .82], [-.06, .82], [-.14, .35]]);
    if (st === 'pigtails') { add(front, [[R - .05, .0], [R + .3, .25], [R + .16, .66], [R + .02, .3]]); add(front, mirror([[R - .05, .0], [R + .3, .25], [R + .16, .66], [R + .02, .3]])); }
    if (st === 'bun') front.push({ ell: [0, -T + .02, .2, .19], fill: hc });
    if (st === 'ponytail') front.push({ ell: [0, -.1, .07, .05], fill: A.tie });
    return { back, front };
  }
  // 앞모습
  switch (st) {
    case 'short': {
      const u = RO.kid ? 0 : .08;   // 어른은 이마를 더 드러낸다
      add(front, skull(.05, .07).concat([[R + .03, .1 - u * 1.5], [R - .03, .1 - u * 1.5], [R - .04, -.12 - u], [R * .6, -.22 - u], [R * .2, -.18 - u], [-R * .2, -.23 - u], [-R * .6, -.19 - u], [-R + .04, -.12 - u], [-R + .03, .1 - u * 1.5], [-R - .03, .1 - u * 1.5]]));
      break;
    }
    case 'sidepart': {
      const u = RO.kid ? 0 : .06;
      add(front, skull(.06, .08).concat([[R + .03, .08 - u], [R - .03, .08 - u], [R - .05, -.16 - u], [R * .55, -.3 - u * .5], [R * .1, -.3 - u * .5], [-R * .3, -.2 - u], [-R * .7, -.1 - u], [-R + .03, .0 - u], [-R + .03, .08 - u], [-R - .03, .08 - u]]));
      break;
    }
    case 'buzz':
      add(front, skull(.02, .035).concat([[R + .01, -.02], [R - .03, -.02], [R - .06, -.2], [R * .5, -.31], [-R * .5, -.31], [-R + .06, -.2], [-R + .03, -.02], [-R - .01, -.02]]));
      break;
    case 'spiky':
      add(front, skull(.04, .06, .16, 14).concat([[R + .03, .06], [R - .03, .06], [R - .04, -.12], [R * .6, -.24], [R * .38, -.13], [R * .12, -.25], [-R * .14, -.14], [-R * .4, -.25], [-R * .66, -.15], [-R + .04, -.12], [-R + .03, .06], [-R - .03, .06]]), { sharp: true });
      break;
    case 'curly':
      add(front, skull(.08, .09, .07, 18).concat([[R + .07, .14], [R - .02, .1], [R - .04, -.1], [R * .55, -.2], [0, -.17], [-R * .55, -.2], [-R + .04, -.1], [-R + .02, .1], [-R - .07, .14]]));
      break;
    case 'bob':
      add(back, arcPts(0, -.02, R + .11, T + .1, 200, -20, 12).concat([[R + .12, .4], [R * .45, .44], [-R * .45, .44], [-R - .12, .4]]));
      add(front, skull(.07, .09).concat([[R + .1, .34], [R - .01, .34], [R - .03, .0], [R * .6, -.13], [0, -.12], [-R * .6, -.13], [-R + .03, .0], [-R + .01, .34], [-R - .1, .34]]));
      break;
    case 'long':
      add(back, arcPts(0, -.02, R + .12, T + .1, 205, -25, 12).concat([[R + .2, .95], [R * .3, 1.02], [-R * .3, 1.02], [-R - .2, .95]]));
      add(front, skull(.07, .09).concat([[R + .1, .5], [R - .01, .45], [R - .02, .02], [R * .6, -.22], [R * .15, -.36], [0, -T + .1], [-R * .15, -.36], [-R * .6, -.22], [-R + .02, .02], [-R + .01, .45], [-R - .1, .5]]));
      break;
    case 'ponytail':
      add(back, [[-R * .3, -T + .02], [-R - .14, -.3], [-R - .34, .05], [-R - .3, .5], [-R - .2, .66], [-R - .12, .3], [-R * .5, -.1]]);
      add(front, skull(.06, .08).concat([[R + .03, .1], [R - .03, .1], [R - .04, -.12], [R * .45, -.25], [-R * .05, -.17], [-R * .5, -.22], [-R + .04, -.1], [-R + .03, .1], [-R - .03, .1]]));
      front.push({ ell: [-R - .08, -.3, .07, .05, -40], fill: A.tie, late: true });
      break;
    case 'pigtails': {
      const tail = [[R - .04, -.08], [R + .3, .18], [R + .2, .62], [R + .1, .58], [R + .02, .25]];
      add(back, tail); add(back, mirror(tail));
      add(front, skull(.06, .08).concat([[R + .04, .08], [R - .03, .08], [R - .03, -.08], [R * .5, -.2], [R * .1, -.3], [0, -T + .12], [-R * .1, -.3], [-R * .5, -.2], [-R + .03, -.08], [-R + .03, .08], [-R - .04, .08]]));
      front.push({ ell: [R + .06, -.06, .06, .06], fill: A.tie, late: true });
      front.push({ ell: [-R - .06, -.06, .06, .06], fill: A.tie, late: true });
      break;
    }
    case 'bun':
      back.push({ ell: [0, -T - .1, .19, .17], fill: hc });
      add(front, skull(.03, .045).concat([[R + .02, .02], [R - .03, .02], [R - .06, -.18], [R * .5, -.31], [.04, -.28], [-.04, -.28], [-R * .5, -.31], [-R + .06, -.18], [-R + .03, .02], [-R - .02, .02]]));
      break;
    case 'bald':
      front.push({ ell: [R - .02, -.0, .085, .19, 8], fill: hc });
      front.push({ ell: [-R + .02, -.0, .085, .19, -8], fill: hc });
      break;
  }
  return { back, front };
}
function drawShapes(C, L, hx, cy) {
  L.forEach((s) => {
    if (s.ell) { const e = s.ell; C.ellipse(hx + e[0], cy + e[1], e[2], e[3], s.fill, { rot: e[4] || 0 }); return; }
    const pts = tr(s.pts, hx, cy);
    if (s.sharp) C.poly(pts, s.fill); else C.blob(pts, s.fill);
  });
}

// ---------- 4. 물건 ----------
function drawItem(C, A, kind, x, y, s) {
  const ic = A.itemColor;
  if (kind === 'book') {
    C.poly([[x - .32 * s, y - .25 * s], [x + .32 * s, y - .25 * s], [x + .32 * s, y + .25 * s], [x - .32 * s, y + .25 * s]], ic);
    C.poly([[x - .26 * s, y - .19 * s], [x + .02 * s, y - .19 * s], [x + .02 * s, y - .03 * s], [x - .26 * s, y - .03 * s]], '#ffffff', { sw: C.ow * .7 });
    C.line([[x + .22 * s, y - .25 * s], [x + .22 * s, y + .25 * s]], C.ow * .8);
  } else if (kind === 'ball') {
    C.ellipse(x, y, .3 * s, .3 * s, ic);
    C.path([['M', x - .3 * s, y], ['Q', x, y + .12 * s, x + .3 * s, y]], 'none', { sw: C.ow * .8 });
    C.path([['M', x, y - .3 * s], ['Q', x - .1 * s, y, x, y + .3 * s]], 'none', { sw: C.ow * .8 });
  } else if (kind === 'box') {
    C.poly([[x - .3 * s, y - .28 * s], [x + .3 * s, y - .28 * s], [x + .3 * s, y + .28 * s], [x - .3 * s, y + .28 * s]], ic);
    C.poly([[x - .06 * s, y - .28 * s], [x + .06 * s, y - .28 * s], [x + .06 * s, y + .28 * s], [x - .06 * s, y + .28 * s]], '#ffffff', { sw: C.ow * .7 });
  } else if (kind === 'balloon') {
    C.line([[x, y], [x + .05, y - .45], [x - .03, y - .85]], C.ow * .7);
    C.ellipse(x - .03, y - 1.2, .3, .36, ic);
    C.ellipse(x - .12, y - 1.32, .06, .09, '#ffffff', { stroke: false, opacity: .55 });
    C.poly([[x - .07, y - .82], [x + .01, y - .82], [x - .03, y - .87]], ic, { sw: C.ow * .7 });
  } else if (kind === 'flag') {
    C.line([[x, y + .2], [x, y - .95]], C.ow * 1.3, '#8a5830');
    C.poly([[x, y - .95], [x + .5, y - .8], [x, y - .62]], ic);
  } else if (kind === 'bag') {
    C.path([['M', x - .12, y + .02], ['Q', x, y - .16, x + .12, y + .02]], 'none', { sw: C.ow * 1.2 });
    C.poly([[x - .22, y + .02], [x + .22, y + .02], [x + .25, y + .38], [x - .25, y + .38]], ic);
  }
}

// ---------- 5. 사람 한 명 ----------
function draw(cx, by, opts) {
  opts = opts || {};
  const A = resolve(opts);
  const RO = ROLE[A.role];
  const PS = Object.assign({}, POSE[A.pose]);
  if (A.pose === 'hold' && (A.item === 'balloon' || A.item === 'flag')) { PS.armF = [160, 172]; PS.armB = [-9, -4]; }
  if (A.pose === 'hold' && A.item === 'bag') { PS.armF = [8, 3]; PS.armB = [-9, -4]; }
  const H = +(opts.height || 100), h = H / RO.heads, f = A.facing;
  const ow = Math.max(1.1, Math.min(2.3, h * .075));
  const side = !!PS.side, lean = PS.lean || 0;
  const { cy, R, T, B, shY, hipY, hipX: hx0, legW, armW } = RO;
  const hipX = side ? hx0 * .6 : hx0;
  const sw = side ? RO.sw * .9 : RO.sw;
  const LN = (x, y) => [x + lean * (hipY - y), y];         // 상체 기울이기
  // 다리
  const leg = (hip, a) => {
    const k = [hip[0] + RO.thigh * Math.sin(rad(a[0])), hip[1] + RO.thigh * Math.cos(rad(a[0]))];
    const an = [k[0] + RO.shin * Math.sin(rad(a[1])), k[1] + RO.shin * Math.cos(rad(a[1]))];
    return { hip, k, an, a2: a[1] };
  };
  const legB = leg([-hipX, hipY], PS.legB), legF = leg([hipX, hipY], PS.legF);
  const shoeRx = legW * (RO.kid ? .66 : .74), shoeRy = legW * (RO.kid ? .36 : .34);
  const shoe = (L, outward) => {
    if (!side) return { x: L.an[0] + outward * .025, y: L.an[1] + .06, rot: 0, bot: L.an[1] + .06 + shoeRy };
    const t = rad(L.a2), d = [Math.sin(t), Math.cos(t)], toe = [Math.cos(t), -Math.sin(t)];
    const x = L.an[0] + toe[0] * shoeRx * .45 + d[0] * .05, y = L.an[1] + toe[1] * shoeRx * .45 + d[1] * .05;
    const rot = Math.atan2(toe[1], toe[0]) * 180 / Math.PI;
    const ext = Math.sqrt(Math.pow(shoeRx * Math.sin(rad(rot)), 2) + Math.pow(shoeRy * Math.cos(rad(rot)), 2));
    return { x, y, rot, bot: y + ext };
  };
  const shB = shoe(legB, -1), shF = shoe(legF, 1);
  const footY = Math.max(shB.bot, shF.bot);
  const C = canvas(cx, by, h, f, footY, ow);
  const sk = A.skin, skLine = mix(sk, '#8a4a2a', .45);
  C.section('ground');
  // 그림자
  C.ellipse((legB.an[0] + legF.an[0]) / 2, footY, Math.max(.5, Math.abs(legF.an[0] - legB.an[0]) / 2 + .35), .09, '#000', { stroke: false, opacity: .08 });
  // 의자(앉기)
  if (PS.seat && opts.seat !== false) {
    const sy = hipY + legW * .5, sx0 = -.45, sx1 = .5;
    C.limb([[sx0 + .08, sy], [sx0 + .12, footY]], .09, '#b87d4b');
    C.limb([[sx1 - .08, sy], [sx1 - .12, footY]], .09, '#b87d4b');
    C.poly([[sx0, sy], [sx1, sy], [sx1, sy + .13], [sx0, sy + .13]], '#e0b088');
  }
  // 머리 위치
  const head = LN(0, cy), hxp = head[0], hyp = head[1];
  const HS = hairShapes(A, RO, A.back);
  C.section('hairback');
  if (!A.back) drawShapes(C, HS.back, hxp, hyp);
  // 팔 계산
  const shJ = (s) => { const p = LN(s * (sw - .11), shY + .13); return p; };
  const arm = (s, a) => {
    const sp = shJ(s), e = [sp[0] + RO.up * Math.sin(rad(a[0])), sp[1] + RO.up * Math.cos(rad(a[0]))];
    const w = [e[0] + RO.fore * Math.sin(rad(a[1])), e[1] + RO.fore * Math.cos(rad(a[1]))];
    return { sp, e, w, a2: a[1] };
  };
  const aB = arm(-1, PS.armB), aF = arm(1, PS.armF);
  const drawArm = (a) => {
    const pts = [a.sp, a.e, a.w];
    if (A.sleeve === 'long' || A.top === 'cardigan') {
      C.limb(pts, armW * 1.12, A.top === 'cardigan' ? A.topColor : A.topColor);
    } else {
      C.limb(pts, armW, sk);
      const t = .42, m = [a.sp[0] + (a.e[0] - a.sp[0]) * t, a.sp[1] + (a.e[1] - a.sp[1]) * t];
      C.limb([a.sp, m], armW * 1.38, A.top === 'dress' ? A.topColor : A.topColor);
    }
  };
  const drawHand = (a, open) => {
    const t = rad(a.a2), d = [Math.sin(t), Math.cos(t)];
    const hr = RO.hand * (open ? 1.15 : 1);
    const x = a.w[0] + d[0] * hr * .55, y = a.w[1] + d[1] * hr * .55;
    const rot = -a.a2;
    if (open) C.ellipse(x - d[1] * hr * .7 * -1, y + d[0] * hr * .7 * -1, hr * .35, hr * .55, sk, { rot: rot + 35 });
    C.ellipse(x, y, hr * .9, hr * 1.12, sk, { rot });
  };
  // 뒤쪽 팔(옆 자세에서 몸 뒤)
  const noArms = !!opts.noArms;
  C.section('arms');
  if (side && !noArms) { drawArm(aB); drawHand(aB); }
  C.section('legs');
  // 엉덩이(바지)
  const hw = hipX + legW / 2 + (RO.sex === 'f' && !RO.kid ? .07 : .04);
  const pantsLike = A.bottom === 'pants' || A.bottom === 'shorts';
  if (pantsLike) C.path([['M', -hw, hipY - .22], ['L', hw, hipY - .22], ['L', hw + .01, hipY + .06], ['Q', hipX * .4, hipY + .2, 0, hipY + .2], ['Q', -hipX * .4, hipY + .2, -hw - .01, hipY + .06], ['Z']], A.botColor);
  // 다리
  [legB, legF].forEach((L) => {
    const pts = [L.hip, L.k, L.an];
    const along = (t) => t <= .5 ? [L.hip[0] + (L.k[0] - L.hip[0]) * t * 2, L.hip[1] + (L.k[1] - L.hip[1]) * t * 2] : [L.k[0] + (L.an[0] - L.k[0]) * (t - .5) * 2, L.k[1] + (L.an[1] - L.k[1]) * (t - .5) * 2];
    if (A.bottom === 'pants') C.limb(pts, legW * 1.05, A.botColor);
    else {
      C.limb(pts, legW * .92, sk);
      if (A.sock && RO.kid) C.limb([along(.86), L.an], legW * .96, A.sock);
      if (A.bottom === 'shorts') C.limb([L.hip, along(.3)], legW * 1.25, A.botColor);
    }
  });
  // 신발
  [[shB, legB], [shF, legF]].forEach(([s]) => C.ellipse(s.x, s.y, shoeRx, shoeRy, A.shoes, { rot: s.rot }));
  // 치마
  const skirtTop = hipY - .28;
  if (A.bottom === 'skirt' || A.bottom === 'longskirt' || A.top === 'dress') {
    const len = A.bottom === 'longskirt' ? RO.thigh + RO.shin * .7 : (RO.kid ? .62 : RO.thigh * .85);
    const bot = hipY + len - (side ? .05 : 0), top = A.top === 'dress' ? RO.waist : skirtTop;
    const wTop = hw - .02, wBot = hw + .1 + len * .22;
    const sc = A.top === 'dress' ? A.topColor : A.botColor;
    if (PS.seat) {
      // 앉으면 치마가 넓적다리 위를 덮는다
      const kx = Math.max(legF.k[0], legB.k[0]) + legW * .55, ky = hipY - legW * .6;
      const drop = A.bottom === 'longskirt' ? RO.shin * .75 : (RO.kid ? .08 : .2);
      C.path([['M', -wTop, top], ['L', wTop, top], ['Q', kx * .6, ky - .05, kx, ky], ['L', kx + .06, hipY + legW * .5 + drop], ['Q', kx * .5, hipY + legW * .7 + drop, -hw - .06, hipY + .3], ['Z']], sc);
    } else C.path([['M', -wTop, top], ['L', wTop, top], ['L', wBot, bot - .04], ['Q', 0, bot + .06, -wBot, bot - .04], ['Z']], sc);
  }
  C.section('body');
  // 목
  const nw = RO.neck;
  C.poly([LN(-nw, cy + .3), LN(nw, cy + .3), LN(nw, shY + .08), LN(-nw, shY + .08)], sk);
  // 몸통
  const ww = RO.sex === 'f' && !RO.kid ? sw * .74 : sw * .88;
  const hem = A.top === 'dress' ? RO.waist + .06 : hipY + (pantsLike ? .08 : .04);
  const hwT = A.top === 'dress' ? ww : Math.max(hw + .02, RO.sex === 'm' ? sw * .7 : 0);
  const top = shY;
  const tp = [['M', ...LN(-nw - .05, top)], ['L', ...LN(nw + .05, top)], ['C', ...LN(sw - .14, top), ...LN(sw, top + .02), ...LN(sw + .01, top + .2)],
    ['L', ...LN(ww, RO.waist)], ['L', ...LN(hwT, hem)], ['Q', ...LN(0, hem + .04), ...LN(-hwT, hem)], ['L', ...LN(-ww, RO.waist)],
    ['L', ...LN(-sw - .01, top + .2)], ['C', ...LN(-sw, top + .02), ...LN(-sw + .14, top), ...LN(-nw - .05, top)], ['Z']];
  C.path(tp, A.topColor);
  // 옷 세부
  if (!A.back) {
    if (A.top === 'collar') {
      C.path([['M', ...LN(-nw - .03, top - .005)], ['L', ...LN(0, top + .2)], ['L', ...LN(nw + .03, top - .005)], ['Z']], sk, { stroke: false });
      const fl = mix(A.topColor, '#ffffff', .55);
      C.poly([LN(-nw - .06, top - .03), LN(-.015, top + .2), LN(-nw - .15, top + .13)], fl, { sw: ow * .8 });
      C.poly([LN(nw + .06, top - .03), LN(.015, top + .2), LN(nw + .15, top + .13)], fl, { sw: ow * .8 });
      C.line([LN(0, top + .22), LN(0, hem - .05)].map((p) => p), ow * .6, mix(A.topColor, INK, .45));
    } else if (A.top === 'cardigan') {
      C.path([['M', ...LN(-nw - .06, top - .005)], ['L', ...LN(0, top + .42)], ['L', ...LN(nw + .06, top - .005)], ['Z']], '#ffffff', { sw: ow * .8 });
      C.path([['M', ...LN(-nw - .01, top - .005)], ['Q', ...LN(0, top + .12), ...LN(nw + .01, top - .005)], ['Z']], sk, { stroke: false });
      C.line([LN(0, top + .42), LN(0, hem)], ow * .8);
      [.55, .8, 1.05].forEach((t) => { const p = LN(.06, top + t); if (p[1] < hem - .05) C.ellipse(p[0], p[1], .035, .035, mix(A.topColor, INK, .5), { stroke: false }); });
    } else {
      C.path([['M', ...LN(-nw - .03, top - .005)], ['Q', ...LN(0, top + .15), ...LN(nw + .03, top - .005)], ['Z']], sk, { stroke: false });
      C.path([['M', ...LN(-nw - .03, top)], ['Q', ...LN(0, top + .15), ...LN(nw + .03, top)]], 'none', { sw: ow * .85 });
    }
    if (A.top === 'dress') C.line([LN(-ww + .02, RO.waist), LN(ww - .02, RO.waist)], ow * .7, mix(A.topColor, INK, .35));
    if (A.bag) {
      C.limb([LN(-(sw - .2), top + .02), LN(-(sw - .22), top + .62)], .07, A.bagColor);
      C.limb([LN(sw - .2, top + .02), LN(sw - .22, top + .62)], .07, A.bagColor);
    }
  } else {
    if (A.bag) {
      const p0 = LN(-sw * .72, top + .16), p1 = LN(sw * .72, hipY - .12);
      C.path([['M', p0[0] + .1, p0[1]], ['L', p1[0] - .1, p0[1]], ['Q', p1[0], p0[1], p1[0], p0[1] + .1], ['L', p1[0], p1[1] - .08], ['Q', p1[0], p1[1], p1[0] - .1, p1[1]],
        ['L', p0[0] + .1, p1[1]], ['Q', p0[0], p1[1], p0[0], p1[1] - .08], ['L', p0[0], p0[1] + .1], ['Q', p0[0], p0[1], p0[0] + .1, p0[1]], ['Z']], A.bagColor);
      const q0 = LN(-sw * .45, (top + hipY) / 2 + .12), q1 = LN(sw * .45, hipY - .22);
      C.poly([[q0[0], q0[1]], [q1[0], q0[1]], [q1[0], q1[1]], [q0[0], q1[1]]], mix(A.bagColor, '#ffffff', .3), { sw: ow * .8 });
    }
  }
  C.section('arms');
  // 앞 팔
  const fronts = side ? [aF] : [aB, aF];
  if (!noArms) fronts.forEach(drawArm);
  // 물건
  if (A.item) {
    if (A.item === 'balloon' || A.item === 'flag') drawItem(C, A, A.item, aF.w[0], aF.w[1] - .02, 1);
    else if (A.item === 'bag') drawItem(C, A, 'bag', aF.w[0] + .02, aF.w[1] + .06, 1);
    else { const mx = (aB.w[0] + aF.w[0]) / 2, my = (aB.w[1] + aF.w[1]) / 2; drawItem(C, A, A.item, mx, my + .02, RO.kid ? 1 : 1.1); }
  }
  if (!noArms) fronts.forEach((a) => drawHand(a, PS.open && a === aF));
  C.section('head');
  // 머리
  const ear = (s) => C.ellipse(hxp + s * (R - .015), hyp + .07, .075, .105, sk);
  if (side && !A.back) ear(-1); else { ear(-1); ear(1); }
  // 얼굴 윤곽(턱이 조금 좁은 달걀꼴)
  const face = [];
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2, s = Math.sin(a);
    const x = R * Math.cos(a) * (s > 0 ? 1 - RO.chin * s * s : 1), y = s > 0 ? B * s : T * s;
    face.push([hxp + x, hyp + y]);
  }
  C.blob(face, sk);
  if (A.back) {
    drawShapes(C, HS.front, hxp, hyp);
    if (A.hat) C.blob(tr(arcPts(0, -.04, R + .07, T + .11, 186, -6, 10).concat([[R + .07, -.06], [0, -.1], [-R - .07, -.06]]), hxp, hyp), A.hatColor);
  } else {
    const dx = side ? .07 : 0, big = h >= 14;
    const ex = RO.kid ? .155 : .135, ey = RO.kid ? .06 : .05, er = RO.kid ? .048 : .04;
    [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * ex, hyp + ey, er, er * 1.25, INK, { stroke: false }));
    if (big) [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * ex + .015, hyp + ey - .02, er * .35, er * .35, '#ffffff', { stroke: false }));
    if (h >= 18) [-1, 1].forEach((s) => C.path([['M', hxp + dx + s * (ex - .07), hyp + ey - .13], ['Q', hxp + dx + s * ex, hyp + ey - .17, hxp + dx + s * (ex + .07), hyp + ey - .12]], 'none', { sw: Math.max(.8, h * .032), stroke: mix(A.hairColor, INK, .3) }));
    if (big) C.path([['M', hxp + dx + .005, hyp + .14], ['Q', hxp + dx + .04, hyp + .2, hxp + dx - .01, hyp + .215]], 'none', { sw: Math.max(.8, h * .028), stroke: skLine });
    C.path([['M', hxp + dx - .075, hyp + .285], ['Q', hxp + dx, hyp + .34, hxp + dx + .075, hyp + .285]], 'none', { sw: Math.max(.9, h * .034), stroke: '#a3463c' });
    if (RO.kid) [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * .25, hyp + .2, .07, .045, '#ff8f8f', { stroke: false, opacity: .3 }));
    if (A.role === 'grandpa' || A.role === 'grandma') [-1, 1].forEach((s) => C.path([['M', hxp + dx + s * .2, hyp + .2], ['Q', hxp + dx + s * .17, hyp + .25, hxp + dx + s * .12, hyp + .3]], 'none', { sw: Math.max(.7, h * .022), stroke: skLine }));
    drawShapes(C, HS.front.filter((s) => !s.late), hxp, hyp);
    drawShapes(C, HS.front.filter((s) => s.late), hxp, hyp);
    if (A.hat) {
      const hc = A.hatColor;
      C.blob(tr(arcPts(0, -.04, R + .07, T + .11, 186, -6, 10).concat([[R + .07, -.1], [R * .4, -.16], [-R * .4, -.16], [-R - .07, -.1]]), hxp, hyp), hc);
      C.ellipse(hxp + (side ? .2 : 0), hyp - .15, side ? R * .8 : R * .92, .075, mix(hc, INK, .25));
      C.ellipse(hxp, hyp - T - .1, .05, .04, mix(hc, INK, .25), { stroke: false });
    }
    if (A.glasses && h >= 10) {
      const gr = RO.kid ? .11 : .1;
      [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * ex, hyp + ey, gr, gr * .85, 'none', { sw: Math.max(.9, h * .03) }));
      C.line([[hxp + dx - ex + gr, hyp + ey], [hxp + dx + ex - gr, hyp + ey]], Math.max(.9, h * .03));
    }
  }
  // 부분만 그리기: part = 'full'(기본) | 'bust'(머리+몸통) | 'head'(머리만)
  const part = opts.part || 'full';
  const allow = { full: null, bust: { hairback: 1, body: 1, arms: 1, head: 1 }, head: { hairback: 1, head: 1 } }[part];
  let cur = 'ground', body = '';
  C.out.forEach((e) => { if (e.charCodeAt(0) === 1) { cur = e.slice(1); return; } if (!allow || allow[cur]) body += e; });
  let box = C.box;
  if (allow) {
    box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    Object.keys(allow).forEach((k) => { const b = C.boxes[k]; if (b) { box.x0 = Math.min(box.x0, b.x0); box.y0 = Math.min(box.y0, b.y0); box.x1 = Math.max(box.x1, b.x1); box.y1 = Math.max(box.y1, b.y1); } });
  }
  return { svg: `<g class="person" data-role="${A.role}" data-pose="${A.pose}">${body}</g>`, box, attrs: A, height: H,
    joints: { shoulderF: [C.X(aF.sp[0]), C.Y(aF.sp[1])], shoulderB: [C.X(aB.sp[0]), C.Y(aB.sp[1])], handF: [C.X(aF.w[0]), C.Y(aF.w[1])], handB: [C.X(aB.w[0]), C.Y(aB.w[1])],
      head: [C.X(hxp), C.Y(hyp)], armWidth: armW * h, outline: ow } };
}
function person(cx, by, opts) { return draw(cx, by, opts).svg; }
// 머리(얼굴)만 또는 상반신만: (cx, cy) = 얼굴 가운데, size = 얼굴 높이(px)
function head(cx, cy, opts) {
  opts = opts || {};
  const A = resolve(opts), RO = ROLE[A.role];
  const o = Object.assign({ part: 'head' }, opts, { height: (opts.size || 36) / (RO.T + RO.B) * RO.heads });
  const d0 = draw(0, 0, o);
  return draw(cx - d0.joints.head[0], cy - d0.joints.head[1], o).svg;
}
function describe(opts) {
  const A = resolve(opts);
  return { role: A.role, pose: A.pose, hair: A.hair, top: A.top, bottom: A.bottom, glasses: A.glasses, bag: A.bag, item: A.item, back: A.back };
}
function heightFor(role, childPx) { return childPx * (REL[ROLE_KO[role] || role] || 1); }

// ---------- 6. 글자 ----------
function label(t, x, y, size) {
  if (typeof FIGSTYLE !== 'undefined' && FIGSTYLE.text) return FIGSTYLE.text(String(t), x, y, { fontSize: size });
  const e = String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<text x="${fmt(x)}" y="${fmt(y)}" font-size="${size}" text-anchor="middle" dominant-baseline="central" fill="#000000" font-family="'Malgun Gothic', sans-serif">${e}</text>`;
}

// ---------- 7. 한 줄 배치(겹치지 않게) ----------
function row(list, o) {
  o = o || {};
  const n = typeof list === 'number' ? list : list.length;
  const H0 = o.height || 90, roles = o.roles;
  const items = [];
  let prev = [];
  for (let i = 0; i < n; i++) {
    const base = typeof list === 'number' ? {} : (list[i] || {});
    let it, A;
    // 이웃(앞 두 명)과 머리 모양·윗옷 색·역할이 겹치지 않게 seed 를 골라 다양하게
    for (let t = 0; t < 12; t++) {
      it = Object.assign({ seed: 'r' + (o.seed == null ? 1 : o.seed) + '-' + i + '-' + t }, o.pose ? { pose: o.pose } : {}, o.facing != null ? { facing: o.facing } : {},
        roles ? { role: roles[i % roles.length] } : {}, o.item ? { item: o.item } : {}, o.labels && o.labels[i] != null ? { name: o.labels[i] } : {}, base);
      A = resolve(it);
      if (base.seed != null) break;
      if (!prev.some((p) => p.hair === A.hair || p.topColor === A.topColor) && !(prev[0] && prev[0].role === A.role && t < 4 && !roles)) break;
    }
    items.push(it); prev = [A].concat(prev).slice(0, 2);
  }
  const relH = (it) => it.height || H0 * (o.sameHeight ? 1 : (REL[ROLE_KO[it.role] || it.role] || 1));
  const measure = (k) => items.map((it) => { const d = draw(0, 0, Object.assign({}, it, { height: relH(it) * k })); return d.box; });
  let k = 1, B = measure(1);
  const wsum = (bx) => bx.reduce((s, b) => s + (b.x1 - b.x0), 0);
  const avail = o.x1 != null && o.x0 != null ? o.x1 - o.x0 : Infinity;
  const fsL = o.labelSize || Math.max(12, Math.min(18, H0 * .2));
  // 이름표가 서로 닿지 않을 만큼 사이를 둔다(한글 한 자 ≈ 글자 크기)
  const labelGap = (bx) => {
    if (!o.labels) return 0;
    let g = 0;
    for (let i = 0; i + 1 < n; i++) {
      const need = (String(o.labels[i] || '').length + String(o.labels[i + 1] || '').length) * fsL * .5 + fsL * .4;
      g = Math.max(g, need - ((bx[i].x1 - bx[i].x0) + (bx[i + 1].x1 - bx[i + 1].x0)) / 2);
    }
    return g;
  };
  let gap0 = Math.max(o.gap != null ? o.gap : H0 * .06, labelGap(B));
  let total = wsum(B) + gap0 * (n - 1);
  for (let it = 0; it < 3 && total > avail; it++) {
    k *= (avail - gap0 * (n - 1)) / wsum(B); B = measure(k);
    gap0 = Math.max(o.gap != null ? o.gap : H0 * .06, labelGap(B)); total = wsum(B) + gap0 * (n - 1);
  }
  let gap = gap0;
  if (isFinite(avail) && total < avail && n > 1 && o.spread !== false) {
    const extra = Math.min((avail - total) / (n - 1), (o.maxGap != null ? o.maxGap : H0 * .45) - gap0);
    if (extra > 0) { gap += extra; total += extra * (n - 1); }
  }
  let x = isFinite(avail) ? o.x0 + (o.align === 'left' ? 0 : (avail - total) / 2) : (o.x0 || 0);
  const by = o.by || 0, xs = [], boxes = [];
  let out = '';
  items.forEach((it, i) => {
    const cxp = x - B[i].x0;
    const d = draw(cxp, by, Object.assign({}, it, { height: relH(it) * k }));
    out += d.svg; xs.push(cxp); boxes.push(d.box);
    x += (B[i].x1 - B[i].x0) + gap;
  });
  if (o.labels) {
    const fs = fsL;
    const top = Math.min.apply(null, boxes.map((b) => b.y0));
    o.labels.forEach((t, i) => { if (t != null && t !== '' && i < n) out += label(t, xs[i], o.labelPos === 'above' ? top - fs * .75 : by + fs * .95, fs); });
  }
  return { svg: out, xs, height: H0 * k, scale: k, boxes, width: total, gap };
}

// ---------- 8. 독립 svg ----------
function wrap(inner, box, pad) {
  const x0 = box.x0 - pad, y0 = box.y0 - pad, w = box.x1 - box.x0 + 2 * pad, hh = box.y1 - box.y0 + 2 * pad;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fmt(x0)} ${fmt(y0)} ${fmt(w)} ${fmt(hh)}" width="${fmt(w)}" height="${fmt(hh)}"><rect x="${fmt(x0)}" y="${fmt(y0)}" width="${fmt(w)}" height="${fmt(hh)}" fill="#ffffff"/>${inner}</svg>`;
}
function svg(opts, o) {
  o = o || {};
  const d = draw(0, 0, Object.assign({}, opts, { height: o.height || opts.height || 160 }));
  return wrap(d.svg, d.box, o.pad != null ? o.pad : 8);
}
function queueScene(o) {
  o = o || {};
  const H = o.height || 100, n = o.count || 5;
  const r = row(n, Object.assign({}, o, { by: 0, x0: 0 }));
  const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  r.boxes.forEach((b) => { box.x0 = Math.min(box.x0, b.x0); box.y0 = Math.min(box.y0, b.y0); box.x1 = Math.max(box.x1, b.x1); box.y1 = Math.max(box.y1, b.y1); });
  if (o.labels) box.y1 = Math.max(box.y1, H * .45);
  let bg = '';
  if (o.ground) bg = `<rect x="${fmt(box.x0 - 14)}" y="${fmt(-H * .08)}" width="${fmt(box.x1 - box.x0 + 28)}" height="${fmt(H * .2)}" rx="8" fill="#a6e3a1"/>`;
  return wrap(bg + r.svg, box, 12);
}

// ---------- 9. 손·팔 조각 (식탁 장면 등) ----------
function hand(x, y, o) {
  o = o || {};
  // size = 손바닥 폭(px). (x,y) = 손목. angle 0 이면 손가락이 위로.
  const sz = o.size || 14, sk = o.skin || SKINS[1], ow = o.sw || Math.max(1.1, Math.min(2.2, sz * .07)), a = o.angle || 0;
  const tf = (px, py) => { const c = Math.cos(rad(a)), s = Math.sin(rad(a)); return [x + px * c - py * s, y + px * s + py * c]; };
  const P = (px, py) => { const p = tf(px, py); return fmt(p[0]) + ',' + fmt(p[1]); };
  const finger = (p0, p1, w) => `<polyline points="${P(...p0)} ${P(...p1)}" fill="none" stroke="${INK}" stroke-width="${fmt(w + 2 * ow)}" stroke-linecap="round"/><polyline points="${P(...p0)} ${P(...p1)}" fill="none" stroke="${sk}" stroke-width="${fmt(w)}" stroke-linecap="round"/>`;
  const palm = (w, hgt) => `<path d="M${P(-w / 2, -hgt * .55)} Q${P(-w / 2, -hgt * .78)} ${P(-w * .2, -hgt * .78)} L${P(w * .25, -hgt * .78)} Q${P(w / 2, -hgt * .78)} ${P(w / 2, -hgt * .5)} L${P(w * .42, hgt * .05)} Q${P(w * .35, hgt * .25)} ${P(0, hgt * .25)} Q${P(-w * .38, hgt * .25)} ${P(-w * .45, hgt * .02)} Z" fill="${sk}" stroke="${INK}" stroke-width="${fmt(ow)}" stroke-linejoin="round"/>`;
  const fw = sz * .2, W = sz, Hh = sz * .95;
  let s = '';
  if (o.fingers != null) {
    // 손바닥이 보이게 세운 손, fingers = 편 손가락 수(0~5). 검지·중지·약지·새끼·엄지 순으로 편다.
    const up = Math.max(0, Math.min(5, Math.round(o.fingers)));
    const open = new Set([1, 2, 3, 4, 0].slice(0, up));
    const fx = [0, -W * .3, -W * .1, W * .1, W * .3], fl = [0, .95, 1.05, .95, .78];
    for (let i = 1; i < 5; i++) {
      const base = [fx[i], -Hh * .6];
      s += finger(base, open.has(i) ? [fx[i] * 1.08, -Hh * .6 - sz * fl[i] * .72] : [fx[i], -Hh * .72], fw);
    }
    s += palm(W, Hh);
    if (open.has(0)) s += finger([-W * .38, -Hh * .05], [-W * .78, -Hh * .45], fw * 1.05);
    else s += finger([-W * .36, -Hh * .02], [W * .05, -Hh * .3], fw * 1.05);   // 접은 엄지는 손바닥을 가로지른다
    return s;
  }
  // 손등이 보이는 손(물건을 잡거나 뻗은 손)
  for (let i = 1; i < 5; i++) s += finger([(-W * .3 + (i - 1) * W * .2), -Hh * .55], [(-W * .3 + (i - 1) * W * .2) * 1.05, -Hh * .55 - sz * .32], fw);
  s += palm(W, Hh * .9);
  s += finger([-W * .38, -Hh * .1], [-W * .62, -Hh * .45], fw * 1.05);
  return s;
}
function reachArm(p0, p1, o) {
  o = o || {};
  const w = o.width || 16, ow = o.sw || 2, sl = color(o.sleeve, '#4d94f0'), sk = o.skin || SKINS[1];
  const pp = (a, b) => `${fmt(a[0])},${fmt(a[1])} ${fmt(b[0])},${fmt(b[1])}`;
  const m = [p0[0] + (p1[0] - p0[0]) * (o.sleeveRatio || .78), p0[1] + (p1[1] - p0[1]) * (o.sleeveRatio || .78)];
  let s = `<polyline points="${pp(p0, p1)}" fill="none" stroke="${INK}" stroke-width="${fmt(w * .8 + 2 * ow)}" stroke-linecap="round"/><polyline points="${pp(p0, p1)}" fill="none" stroke="${sk}" stroke-width="${fmt(w * .8)}" stroke-linecap="round"/>`;
  s += `<polyline points="${pp(p0, m)}" fill="none" stroke="${INK}" stroke-width="${fmt(w + 2 * ow)}" stroke-linecap="round"/><polyline points="${pp(p0, m)}" fill="none" stroke="${sl}" stroke-width="${fmt(w)}" stroke-linecap="round"/>`;
  const ang = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) * 180 / Math.PI;
  s += hand(p1[0], p1[1], { size: w * 1.1, skin: sk, sw: ow, angle: ang + 90 });
  return s;
}

return { VERSION: '1128', INK, SKINS, HAIRS, POSES, ITEMS, ROLES: Object.keys(ROLE), REL, draw, person, head, describe, row, svg, queueScene, hand, reachArm, heightFor, label, resolve };
})();
if (typeof module === 'object' && module && /people\.js$/.test(module.filename || '')) module.exports = PEOPLE;
FIGSTYLE.declutterOn = true;
// ===== FIGSTYLE_END =====

const DEFAULT_STROKE = '#000000';
const DEFAULT_STROKE_WIDTH = 2;
const MARK_STROKE_WIDTH = 1.4;
const HIDDEN_STROKE_WIDTH = 1.5;
const SHADE_GRAY = '#D4D4D8';
const WATER_GRAY = '#CBD5E1';
const SERIF_FONT = "'Times New Roman', Georgia, 'Noto Serif KR', serif";

const COLOR_PALETTE = {
  outline: '#1e3a8a',
  unknown: '#dc2626',
  given: '#2563eb',
  pointText: '#000000',
  shade: '#bfdbfe',
  shadeDeep: '#93c5fd',
  groups: ['#16a34a', '#ea580c', '#7c3aed']
};

function createTheme(spec) {
  const mode = spec && spec.theme === 'color' ? 'color' : 'bw';
  const isColor = mode === 'color';
  const groupMap = {};
  let groupIndex = 0;

  return {
    mode,
    isColor,
    outline: isColor ? COLOR_PALETTE.outline : DEFAULT_STROKE,
    unknown: isColor ? COLOR_PALETTE.unknown : DEFAULT_STROKE,
    given: isColor ? COLOR_PALETTE.given : DEFAULT_STROKE,
    pointText: isColor ? COLOR_PALETTE.pointText : DEFAULT_STROKE,
    rightAngle: isColor ? COLOR_PALETTE.outline : DEFAULT_STROKE,
    shade: isColor ? COLOR_PALETTE.shade : SHADE_GRAY,
    shadeWater: isColor ? COLOR_PALETTE.shadeDeep : WATER_GRAY,
    getGroupColor(key) {
      if (!isColor) return DEFAULT_STROKE;
      if (!groupMap[key]) {
        groupMap[key] = COLOR_PALETTE.groups[groupIndex % COLOR_PALETTE.groups.length];
        groupIndex += 1;
      }
      return groupMap[key];
    },
    resolveFill(shade, fill) {
      if (shade === 'water') {
        return isColor ? COLOR_PALETTE.shadeDeep : WATER_GRAY;
      }
      if (shade === 'gray' || shade === true) {
        return isColor ? COLOR_PALETTE.shade : SHADE_GRAY;
      }
      if (isColor && (fill === SHADE_GRAY || fill === 'gray' || fill === 'lightgray')) {
        return COLOR_PALETTE.shade;
      }
      return fill || 'none';
    },
    classifyLabel(label) {
      if (!isColor) return DEFAULT_STROKE;
      const s = String(label == null ? '' : label).trim();
      if (!s) return DEFAULT_STROKE;
      const stripped = s
        .replace(/(?:^|[\d\s.])(cm³|cm²|mm³|mm²|m³|m²|cm|mm|m)(?![A-Za-z])/g, '')
        .replace(/π/g, '');
      return /[A-Za-z]/.test(stripped) ? COLOR_PALETTE.unknown : COLOR_PALETTE.given;
    }
  };
}

function rad(deg) {
  return (deg * Math.PI) / 180;
}

function fmt(n) {
  return Number(Number(n).toFixed(2));
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function vecSub(a, b) {
  return { x: a.x - b.x, y: a.y - b.y };
}

function vecAdd(a, b) {
  return { x: a.x + b.x, y: a.y + b.y };
}

function vecScale(v, s) {
  return { x: v.x * s, y: v.y * s };
}

function vecLen(v) {
  return Math.hypot(v.x, v.y);
}

function vecUnit(v) {
  const l = vecLen(v) || 1;
  return { x: v.x / l, y: v.y / l };
}

function createBounds() {
  return { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
}

function expandBounds(b, x, y, pad) {
  const p = pad || 0;
  if (!isFinite(x) || !isFinite(y)) return;
  if (x - p < b.minX) b.minX = x - p;
  if (y - p < b.minY) b.minY = y - p;
  if (x + p > b.maxX) b.maxX = x + p;
  if (y + p > b.maxY) b.maxY = y + p;
}

function wrapSvg(elements, bounds, options) {
  const opts = options || {};
  const pad = opts.padding != null ? opts.padding : 24;
  const minX = isFinite(bounds.minX) ? bounds.minX - pad : 0;
  const minY = isFinite(bounds.minY) ? bounds.minY - pad : 0;
  const maxX = isFinite(bounds.maxX) ? bounds.maxX + pad : 260;
  const maxY = isFinite(bounds.maxY) ? bounds.maxY + pad : 220;
  const vbW = Math.max(80, fmt(maxX - minX));
  const vbH = Math.max(80, fmt(maxY - minY));
  // 입력 데이터의 width/height(도형 치수)를 그림 크기로 오해하지 않도록 항상 viewBox 크기를 쓴다
  const width = vbW;
  const height = vbH;
  const bg = opts.background
    ? `<rect x="${fmt(minX)}" y="${fmt(minY)}" width="${vbW}" height="${vbH}" fill="${opts.background}" />`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fmt(minX)} ${fmt(minY)} ${vbW} ${vbH}" width="${width}" height="${height}">
  ${bg}
  ${elements.filter(Boolean).join('\n  ')}
</svg>`;
}

/**
 * 수학 표기 텍스트 렌더링: 변수·점 이름은 이탤릭 serif, 숫자·단위(cm, cm², cm³, π, °)는 정체 serif
 */
function renderMathText(text, x, y, options) {
  const opts = options || {};
  const fontSize = opts.fontSize || 15;
  const anchor = opts.anchor || 'middle';
  const baseline = opts.baseline || 'central';
  const forceItalic = Boolean(opts.italic);
  const fill = opts.fill || DEFAULT_STROKE;
  const raw = String(text).replace(/ /g, String.fromCharCode(160)); // 띄어쓰기가 사라지지 않게

  let inner = '';
  if (forceItalic) {
    inner = `<tspan font-style="italic">${escapeXml(raw)}</tspan>`;
  } else {
    const tokenRegex = /(cm³|cm²|mm³|mm²|m³|m²|cm|mm|m|[A-Za-z]+|[^A-Za-z]+)/g;
    const tokens = raw.match(tokenRegex) || [raw];
    inner = tokens
      .map((tok) => {
        if (/^(cm³|cm²|mm³|mm²|m³|m²|cm|mm|m)$/.test(tok)) {
          return `<tspan font-style="normal">${escapeXml(tok)}</tspan>`;
        }
        if (/^[A-Za-z]+$/.test(tok)) {
          return `<tspan font-style="italic">${escapeXml(tok)}</tspan>`;
        }
        return `<tspan font-style="normal">${escapeXml(tok)}</tspan>`;
      })
      .join('');
  }
  // 이탤릭이 필요 없는 글자(예: 3 cm)는 tspan 없이 한 덩어리로 써서 어떤 변환기에서도 겹치지 않게 한다
  if (inner.indexOf('font-style="italic"') < 0) inner = escapeXml(raw);

  // 이탤릭과 보통 글자가 섞이면(x cm) 가운데 정렬 대신 시작 위치를 직접 계산한다 (일부 변환기에서 겹치는 것 방지)
  let tx = x, ta = anchor;
  if (anchor === 'middle' && inner.indexOf('<tspan') >= 0 && /[^A-Za-z]/.test(raw)) {
    const W = { ' ': 0.25, c: 0.44, m: 0.78, i: 0.28, l: 0.28, r: 0.35, t: 0.28 };
    let w = 0;
    for (const ch of raw) w += ch.charCodeAt(0) === 160 ? 0.25 : W[ch] != null ? W[ch] : /[A-Z]/.test(ch) ? 0.66 : 0.5;
    tx = x - (w * fontSize) / 2; ta = 'start';
  }
  const common = `x="${fmt(tx)}" y="${fmt(y)}" font-family="${SERIF_FONT}" font-size="${fontSize}" text-anchor="${ta}" dominant-baseline="${baseline}"`;
  // 선 위에 놓인 글자가 잘 보이도록 흰 테두리 글자를 먼저 깔고 그 위에 진짜 글자를 쓴다
  return `<text ${common} fill="#FFFFFF" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round">${inner}</text><text ${common} fill="${fill}">${inner}</text>`;
}

function renderLine(p1, p2, color, sw, dashed) {
  const dash = dashed ? ' stroke-dasharray="4,4"' : '';
  return `<line x1="${fmt(p1.x)}" y1="${fmt(p1.y)}" x2="${fmt(p2.x)}" y2="${fmt(p2.y)}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${dash} />`;
}

function renderPolygonShape(pts, fill, stroke, sw, dashed) {
  const str = pts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ');
  const dash = dashed ? ' stroke-dasharray="4,4"' : '';
  return `<polygon points="${str}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${dash} />`;
}

function renderTicks(p1, p2, count, color) {
  const n = count || 1;
  const half = 5;
  const strokeCol = color || DEFAULT_STROKE;
  const dir = vecUnit(vecSub(p2, p1));
  const perp = { x: -dir.y, y: dir.x };
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const spacing = 4.5;
  const out = [];
  for (let i = 0; i < n; i++) {
    const offset = (i - (n - 1) / 2) * spacing;
    const c = vecAdd(mid, vecScale(dir, offset));
    const a = vecAdd(c, vecScale(perp, half));
    const b = vecAdd(c, vecScale(perp, -half));
    out.push(renderLine(a, b, strokeCol, MARK_STROKE_WIDTH, false));
  }
  return out.join('\n  ');
}

function renderParallelMarks(p1, p2, count, reverse, color) {
  const n = count || 1;
  const strokeCol = color || DEFAULT_STROKE;
  let dir = vecUnit(vecSub(p2, p1));
  if (reverse) dir = vecScale(dir, -1);
  const perp = { x: -dir.y, y: dir.x };
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const spacing = 6;
  const size = 6;
  const out = [];
  for (let i = 0; i < n; i++) {
    const offset = (i - (n - 1) / 2) * spacing;
    const tip = vecAdd(mid, vecScale(dir, offset + size * 0.4));
    const left = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, size * 0.75));
    const right = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, -size * 0.75));
    out.push(
      `<polyline points="${fmt(left.x)},${fmt(left.y)} ${fmt(tip.x)},${fmt(tip.y)} ${fmt(right.x)},${fmt(right.y)}" fill="none" stroke="${strokeCol}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linecap="round" stroke-linejoin="round" />`
    );
  }
  return out.join('\n  ');
}

/**
 * 직각 표시 (3D 투영에서도 u1, u2 방향 평행사변형으로 자연스럽게 렌더링)
 */
function renderRightAngle(vertex, p1, p2, size, color) {
  const s = size || 9;
  const u1 = vecUnit(vecSub(p1, vertex));
  const u2 = vecUnit(vecSub(p2, vertex));
  const c1 = vecAdd(vertex, vecScale(u1, s));
  const c2 = vecAdd(c1, vecScale(u2, s));
  const c3 = vecAdd(vertex, vecScale(u2, s));
  return `<polyline points="${fmt(c1.x)},${fmt(c1.y)} ${fmt(c2.x)},${fmt(c2.y)} ${fmt(c3.x)},${fmt(c3.y)}" fill="none" stroke="${color}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linejoin="miter" />`;
}

/**
 * 각 호 + 라벨 / 같은 각 표시
 */
function renderAngleArc(vertex, pFrom, pTo, spec, bounds, th) {
  const u1 = vecUnit(vecSub(pFrom, vertex));
  const u2 = vecUnit(vecSub(pTo, vertex));
  let a1 = Math.atan2(u1.y, u1.x);
  let a2 = Math.atan2(u2.y, u2.x);
  const twoPi = Math.PI * 2;
  let diff = (((a2 - a1) % twoPi) + twoPi) % twoPi;
  if (diff > Math.PI) {
    const tmp = a1;
    a1 = a2;
    a2 = tmp;
    diff = (((a2 - a1) % twoPi) + twoPi) % twoPi;
  }
  const r = spec.radius || 18;
  const sx = vertex.x + r * Math.cos(a1);
  const sy = vertex.y + r * Math.sin(a1);
  const ex = vertex.x + r * Math.cos(a1 + diff);
  const ey = vertex.y + r * Math.sin(a1 + diff);
  const large = diff > Math.PI ? 1 : 0;

  const labelCol = spec.label ? th.classifyLabel(spec.label) : null;
  const markCol = spec.mark ? th.getGroupColor(`angle-${spec.mark}`) : null;
  const arcCol = markCol || labelCol || th.outline;
  const out = [
    `<path d="M ${fmt(sx)} ${fmt(sy)} A ${fmt(r)} ${fmt(r)} 0 ${large} 1 ${fmt(ex)} ${fmt(ey)}" fill="none" stroke="${arcCol}" stroke-width="${MARK_STROKE_WIDTH}" />`
  ];

  if (spec.label) {
    const mid = a1 + diff / 2;
    const ld = spec.labelDistance || r + 14;
    const lx = vertex.x + ld * Math.cos(mid) + (spec.dx || 0);
    const ly = vertex.y + ld * Math.sin(mid) + (spec.dy || 0);
    expandBounds(bounds, lx, ly, 16);
    out.push(renderMathText(spec.label, lx, ly, { fontSize: spec.fontSize || 14, fill: labelCol }));
  }
  return out.join('\n  ');
}

/**
 * 곡선 점선 치수 표시 (중1 수학 교과서 스타일)
 */
function renderCurvedDim(p1, p2, label, curveOffset, labelOffset, bounds, th, opts) {
  const o = opts || {};
  const d = vecUnit(vecSub(p2, p1));
  const perp = { x: -d.y, y: d.x };
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const cOff = curveOffset != null ? curveOffset : 16;
  const ctrl = vecAdd(mid, vecScale(perp, cOff));
  const apex = vecAdd(mid, vecScale(perp, cOff * 0.5));
  const lOff = labelOffset != null ? labelOffset : (cOff >= 0 ? 12 : -12);
  const lPos = {
    x: apex.x + perp.x * lOff + (o.dx || 0),
    y: apex.y + perp.y * lOff + (o.dy || 0)
  };
  const col = o.color || th.classifyLabel(label);
  expandBounds(bounds, ctrl.x, ctrl.y, 12);
  expandBounds(bounds, lPos.x, lPos.y, 18);
  const path = `<path d="M ${fmt(p1.x)} ${fmt(p1.y)} Q ${fmt(ctrl.x)} ${fmt(ctrl.y)} ${fmt(p2.x)} ${fmt(p2.y)}" fill="none" stroke="${col}" stroke-width="1.2" stroke-dasharray="3,3" />`;
  return path + '\n  ' + renderMathText(label, lPos.x, lPos.y, { fontSize: o.fontSize || 14, fill: col });
}

/**
 * 회전축 l 및 상단 회전 화살표 렌더링
 */
function renderRotationAxis(x, yTop, yBot, label, bounds, th) {
  expandBounds(bounds, x, yTop - 16, 12);
  expandBounds(bounds, x, yBot + 8, 8);
  const axisLine = renderLine({ x, y: yTop }, { x, y: yBot }, th.outline, DEFAULT_STROKE_WIDTH, false);
  const ay = yTop + 14;
  const loopPath = `<path d="M ${fmt(x - 10)} ${fmt(ay - 2)} C ${fmt(x - 14)} ${fmt(ay + 5)}, ${fmt(x + 14)} ${fmt(ay + 5)}, ${fmt(x + 10)} ${fmt(ay - 2)}" fill="none" stroke="${th.unknown}" stroke-width="1.4" />`;
  const arrowHead = `<polyline points="${fmt(x + 6)},${fmt(ay - 4)} ${fmt(x + 10)},${fmt(ay - 2)} ${fmt(x + 9)},${fmt(ay + 2)}" fill="none" stroke="${th.unknown}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />`;
  const axisTxt = renderMathText(label || 'l', x + 10, yTop - 6, { fontSize: 16, italic: true, fill: th.pointText });
  return [axisLine, loopPath, arrowHead, axisTxt].join('\n  ');
}

/**
 * 3D 원근 투영 타원 경로 헬퍼
 */
function renderEllipseArc(cx, cy, rx, ry, isTopHalf, color, sw, dashed) {
  const sweep = isTopHalf ? 1 : 0;
  const dash = dashed ? ' stroke-dasharray="4,4"' : '';
  return `<path d="M ${fmt(cx - rx)} ${fmt(cy)} A ${fmt(rx)} ${fmt(ry)} 0 0 ${sweep} ${fmt(cx + rx)} ${fmt(cy)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${dash} />`;
}

/**
 * 1. 다면체 도구 (기둥, 뿔, 뿔대, 정육면체, 직육면체)
 */
function drawPolyhedron(data) {
  const _rawSpec = data || {};
  const spec = Object.assign({}, _rawSpec);
  {
    const _d = spec.dimensions || {};
    const _w = _ptNumVal(_d.width || spec.baseLabel);
    const _dp = _ptNumVal(_d.depth);
    const _h = _ptNumVal(_d.height || spec.heightLabel);
    const _tb = _ptNumVal(spec.topBaseLabel);
    if (spec.kind === 'cube' || spec.kind === 'cuboid') {
      if (spec.width == null && _w) spec.width = Math.round((spec.kind === 'cube' ? 88 : 104) * _ptScale(_w, 6, 0.74, 1.30));
      if (spec.height == null && _h) spec.height = Math.round((spec.kind === 'cube' ? 88 : 74) * _ptScale(_h, 6, 0.72, 1.32));
      if (spec.depthX == null && _dp) {
        const s = _ptScale(_dp, 5, 0.72, 1.30);
        spec.depthX = Math.round(34 * s);
        spec.depthY = Math.round(-24 * s);
      }
    } else {
      if (spec.height == null && _h) spec.height = Math.round(92 * _ptScale(_h, 7, 0.74, 1.30));
      if (spec.radius == null && _w) spec.radius = Math.round(52 * _ptScale(_w, 6, 0.76, 1.26));
      if (spec.topRadius == null && _tb && _w) spec.topRadius = Math.round((spec.radius || 52) * Math.max(0.35, Math.min(0.82, _tb / _w)));
    }
  }
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];

  const kind = spec.kind || 'prism'; // 'prism' | 'pyramid' | 'frustum' | 'cube' | 'cuboid'
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);
  const pointMap = {};

  if (kind === 'cube' || kind === 'cuboid') {
    const w = spec.width || (kind === 'cube' ? 88 : 104);
    const h = spec.height || (kind === 'cube' ? 88 : 74);
    const dx = spec.depthX != null ? spec.depthX : 34;
    const dy = spec.depthY != null ? spec.depthY : -24;

    const x0 = cx - w / 2 - dx / 2;
    const y0 = cy - h / 2 - dy / 2;
    const FBL = { x: x0, y: y0 + h };
    const FBR = { x: x0 + w, y: y0 + h };
    const FTR = { x: x0 + w, y: y0 };
    const FTL = { x: x0, y: y0 };
    const BBL = { x: FBL.x + dx, y: FBL.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };

    Object.assign(pointMap, { A: BTL, B: FTL, C: FTR, D: BTR, E: BBL, F: FBL, G: FBR, H: BBR });
    [FBL, FBR, FTR, FTL, BBL, BBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 8));

    if (shadeFill !== 'none') {
      els.push(
        renderPolygonShape([FTL, FTR, FBR, FBL], shadeFill, 'none', 0, false),
        renderPolygonShape([FTL, BTL, BTR, FTR], shadeFill, 'none', 0, false),
        renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, 'none', 0, false)
      );
    }

    // 뒷면 점선
    els.push(
      renderLine(BTL, BBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, FBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, BBR, th.outline, HIDDEN_STROKE_WIDTH, true)
    );
    // 앞면/윗면/옆면 실선
    els.push(
      renderPolygonShape([FTL, FTR, FBR, FBL], 'none', th.outline, sw, false),
      renderLine(FTL, BTL, th.outline, sw, false),
      renderLine(FTR, BTR, th.outline, sw, false),
      renderLine(FBR, BBR, th.outline, sw, false),
      renderLine(BTL, BTR, th.outline, sw, false),
      renderLine(BTR, BBR, th.outline, sw, false)
    );
  } else {
    const sides = spec.sides || 4;
    const rx = spec.radiusX || 68;
    const ry = spec.radiusY || 22;
    const h = spec.height || 92;
    const startDeg = spec.startAngle != null ? spec.startAngle : sides === 4 ? 135 : sides === 3 ? 115 : 180 / sides + 90;

    function ringPts(centerX, centerY, rX, rY) {
      if (Array.isArray(spec.baseOffsets) && spec.baseOffsets.length >= 3) {
        return spec.baseOffsets.map((o) => ({ x: centerX + o.x, y: centerY + o.y }));
      }
      const arr = [];
      for (let i = 0; i < sides; i++) {
        const a = rad(startDeg + (360 * i) / sides);
        arr.push({ x: centerX + rX * Math.cos(a), y: centerY + rY * Math.sin(a) });
      }
      return arr;
    }

    const effectiveSides = Array.isArray(spec.baseOffsets) && spec.baseOffsets.length >= 3 ? spec.baseOffsets.length : sides;
    const botY = cy + h / 2;
    const topY = cy - h / 2;
    const bot = ringPts(cx, botY, rx, ry);

    // 가장 앞쪽(y 최대) 절반과 뒤쪽 구분
    const isFrontEdge = (p1, p2, allPts) => {
      const minY = Math.min(...allPts.map((p) => p.y));
      const midY = (p1.y + p2.y) / 2;
      const cY = allPts.reduce((s, p) => s + p.y, 0) / allPts.length;
      return midY >= cY - (cY - minY) * 0.25;
    };

    if (kind === 'pyramid') {
      const apex = { x: cx + (spec.apexDx || 0), y: topY };
      pointMap.O = apex;
      bot.forEach((p, idx) => {
        pointMap[`B${idx + 1}`] = p;
        expandBounds(bounds, p.x, p.y, 8);
      });
      expandBounds(bounds, apex.x, apex.y, 8);

      // 왼쪽~오른쪽 외곽선 인덱스 찾기
      let minIdx = 0;
      let maxIdx = 0;
      bot.forEach((p, i) => {
        if (p.x < bot[minIdx].x) minIdx = i;
        if (p.x > bot[maxIdx].x) maxIdx = i;
      });

      if (shadeFill !== 'none') {
        for (let i = 0; i < effectiveSides; i++) {
          const j = (i + 1) % effectiveSides;
          if (isFrontEdge(bot[i], bot[j], bot)) {
            els.push(renderPolygonShape([apex, bot[i], bot[j]], shadeFill, 'none', 0, false));
          }
        }
      }

      // 밑면 모서리 (앞/뒤)
      for (let i = 0; i < effectiveSides; i++) {
        const j = (i + 1) % effectiveSides;
        const front = isFrontEdge(bot[i], bot[j], bot);
        els.push(renderLine(bot[i], bot[j], th.outline, front ? sw : HIDDEN_STROKE_WIDTH, !front));
      }
      // 옆모서리
      const cY = bot.reduce((s, p) => s + p.y, 0) / effectiveSides;
      for (let i = 0; i < effectiveSides; i++) {
        const visible = i === minIdx || i === maxIdx || bot[i].y >= cY;
        els.push(renderLine(apex, bot[i], th.outline, visible ? sw : HIDDEN_STROKE_WIDTH, !visible));
      }

      if (spec.showHeight) {
        const foot = { x: cx, y: botY };
        pointMap.H = foot;
        els.push(
          renderLine(apex, foot, th.outline, HIDDEN_STROKE_WIDTH, false),
          renderRightAngle(foot, apex, bot[maxIdx], 9, th.rightAngle)
        );
        if (spec.heightLabel) {
          els.push(renderCurvedDim(apex, foot, spec.heightLabel, -16, -14, bounds, th));
        }
      }
      if (spec.slantHeightLabel) {
        const iA = 0;
        const iB = 1 % effectiveSides;
        const foot = { x: (bot[iA].x + bot[iB].x) / 2, y: (bot[iA].y + bot[iB].y) / 2 };
        els.push(
          renderLine(apex, foot, th.outline, HIDDEN_STROKE_WIDTH, false),
          renderRightAngle(foot, apex, bot[iB], 8, th.rightAngle),
          renderCurvedDim(apex, foot, spec.slantHeightLabel, 14, 14, bounds, th)
        );
      }
    } else {
      // prism 또는 frustum
      const topScale = kind === 'frustum' ? (spec.topScale || 0.62) : 1;
      const top = ringPts(cx, topY, rx * topScale, ry * topScale);
      bot.forEach((p, i) => {
        pointMap[`B${i + 1}`] = p;
        pointMap[`T${i + 1}`] = top[i];
        expandBounds(bounds, p.x, p.y, 8);
        expandBounds(bounds, top[i].x, top[i].y, 8);
      });

      let minIdx = 0;
      let maxIdx = 0;
      bot.forEach((p, i) => {
        if (p.x < bot[minIdx].x) minIdx = i;
        if (p.x > bot[maxIdx].x) maxIdx = i;
      });

      if (shadeFill !== 'none') {
        els.push(renderPolygonShape(top, shadeFill, 'none', 0, false));
        for (let i = 0; i < effectiveSides; i++) {
          const j = (i + 1) % effectiveSides;
          if (isFrontEdge(bot[i], bot[j], bot)) {
            els.push(renderPolygonShape([top[i], top[j], bot[j], bot[i]], shadeFill, 'none', 0, false));
          }
        }
      }

      // 밑면(아래)
      for (let i = 0; i < effectiveSides; i++) {
        const j = (i + 1) % effectiveSides;
        const front = isFrontEdge(bot[i], bot[j], bot);
        els.push(renderLine(bot[i], bot[j], th.outline, front ? sw : HIDDEN_STROKE_WIDTH, !front));
      }
      // 옆모서리
      const cY = bot.reduce((s, p) => s + p.y, 0) / effectiveSides;
      for (let i = 0; i < effectiveSides; i++) {
        const visible = i === minIdx || i === maxIdx || bot[i].y >= cY;
        els.push(renderLine(top[i], bot[i], th.outline, visible ? sw : HIDDEN_STROKE_WIDTH, !visible));
      }
      // 윗면(모두 실선)
      els.push(renderPolygonShape(top, 'none', th.outline, sw, false));
    }
  }

  // 추가 직각 표시
  const rAngles = spec.rightAngles || [];
  for (let i = 0; i < rAngles.length; i++) {
    const ra = rAngles[i];
    const v = pointMap[ra.vertex] || ra.vertex;
    const p1 = pointMap[ra.from] || ra.from;
    const p2 = pointMap[ra.to] || ra.to;
    if (v && p1 && p2) {
      els.push(renderRightAngle(v, p1, p2, ra.size || 9, th.rightAngle));
    }
  }

  // 치수 표시
  const dims = spec.dimensions || [];
  for (let i = 0; i < dims.length; i++) {
    const dm = dims[i];
    const p1 = typeof dm.from === 'string' ? pointMap[dm.from] : dm.from;
    const p2 = typeof dm.to === 'string' ? pointMap[dm.to] : dm.to;
    if (p1 && p2) {
      els.push(renderCurvedDim(p1, p2, dm.label, dm.curveOffset, dm.labelOffset, bounds, th, dm));
    }
  }

  // 점 라벨
  const labels = spec.labels || [];
  for (let i = 0; i < labels.length; i++) {
    const lb = labels[i];
    const p = typeof lb.point === 'string' ? pointMap[lb.point] : lb.point;
    if (p) {
      let lx = p.x + (lb.dx || 0);
      let ly = p.y + (lb.dy || 0);
      if (lb.dx == null && lb.dy == null) { // 자리를 안 주면 꼭짓점에서 바깥쪽으로 (11/28 lint)
        const all = Object.keys(pointMap).map((k) => pointMap[k]);
        if (all.length) {
          const c = { x: all.reduce((s, q) => s + q.x, 0) / all.length, y: all.reduce((s, q) => s + q.y, 0) / all.length };
          const o = vecUnit(vecSub(p, c));
          lx += o.x * 13; ly += o.y * 13;
        }
      }
      expandBounds(bounds, lx, ly, 12);
      els.push(renderMathText(lb.text || lb.point, lx, ly, { fontSize: 15, italic: true, fill: th.pointText }));
    }
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 2. 회전체 도구 (원기둥, 원뿔, 원뿔대, 구, 반구, 구의 일부, 복합 회전체, 실 감기)
 */
function drawRevolutionSolid(data) {
  const _rawSpec = data || {};
  const spec = Object.assign({}, _rawSpec);
  {
    const _r = _ptNumVal(spec.radiusLabel || spec.bottomRadiusLabel);
    const _tr = _ptNumVal(spec.topRadiusLabel);
    const _h = _ptNumVal(spec.heightLabel || spec.slantLabel);
    const _sh = spec.shape || 'cylinder';
    if (_sh === 'sphere' || _sh === 'hemisphere') {
      if (spec.radius == null && _r) spec.radius = Math.round(58 * _ptScale(_r, 5, 0.76, 1.24));
    } else {
      if (spec.radius == null && _r) spec.radius = Math.round(52 * _ptScale(_r, 5, 0.72, 1.28));
      if (spec.height == null && _h) spec.height = Math.round(92 * _ptScale(_h, 8, 0.72, 1.32));
      if (spec.bottomRadius == null && _r) spec.bottomRadius = Math.round(54 * _ptScale(_r, 6, 0.74, 1.28));
      if (spec.topRadius == null && _tr && _r) spec.topRadius = Math.round((spec.bottomRadius || spec.radius || 52) * Math.max(0.35, Math.min(0.82, _tr / _r)));
    }
  }
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];
  const shape = spec.shape || 'cylinder';
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);

  if (shape === 'cylinder' || shape === 'obliqueCylinder') {
    const rx = spec.radius || 52;
    const ry = spec.ry || Math.round(rx * 0.3);
    const h = spec.height || 92;
    const skew = shape === 'obliqueCylinder' ? (spec.skew || 24) : 0;
    const topCx = cx - skew / 2;
    const botCx = cx + skew / 2;
    const topY = cy - h / 2;
    const botY = cy + h / 2;
    expandBounds(bounds, Math.min(topCx, botCx) - rx, topY - ry, 10);
    expandBounds(bounds, Math.max(topCx, botCx) + rx, botY + ry, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(topCx - rx)} ${fmt(topY)} A ${fmt(rx)} ${fmt(ry)} 0 1 1 ${fmt(topCx + rx)} ${fmt(topY)} L ${fmt(botCx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(botCx - rx)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      `<ellipse cx="${fmt(topCx)}" cy="${fmt(topY)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="${shadeFill === 'none' ? 'none' : shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(botCx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(botCx, botY, rx, ry, false, th.outline, sw, false),
      renderLine({ x: topCx - rx, y: topY }, { x: botCx - rx, y: botY }, th.outline, sw, false),
      renderLine({ x: topCx + rx, y: topY }, { x: botCx + rx, y: botY }, th.outline, sw, false)
    );

    if (spec.showTopCenter) {
      els.push(`<circle cx="${fmt(topCx)}" cy="${fmt(topY)}" r="2.5" fill="${th.pointText}" />`);
    }
    if (spec.showBotCenter) {
      els.push(`<circle cx="${fmt(botCx)}" cy="${fmt(botY)}" r="2.5" fill="${th.pointText}" />`);
    }
    if (spec.radiusLabel) {
      const pO = spec.radiusOnTop ? { x: topCx, y: topY } : { x: botCx, y: botY };
      const pR = { x: pO.x + rx, y: pO.y };
      els.push(
        `<circle cx="${fmt(pO.x)}" cy="${fmt(pO.y)}" r="2.5" fill="${th.pointText}" />`,
        renderLine(pO, pR, th.outline, 1.5, false),
        renderCurvedDim(pO, pR, spec.radiusLabel, 14, 12, bounds, th)
      );
    }
    if (spec.diameterLabel) {
      const yD = spec.diameterOnTop ? topY : botY;
      const cD = spec.diameterOnTop ? topCx : botCx;
      els.push(
        `<circle cx="${fmt(cD)}" cy="${fmt(yD)}" r="2.5" fill="${th.pointText}" />`,
        renderLine({ x: cD - rx, y: yD }, { x: cD + rx, y: yD }, th.outline, 1.5, false),
        renderCurvedDim({ x: cD - rx, y: yD }, { x: cD + rx, y: yD }, spec.diameterLabel, -14, -12, bounds, th)
      );
    }
    if (spec.heightLabel) {
      els.push(
        renderCurvedDim({ x: topCx + rx, y: topY }, { x: botCx + rx, y: botY }, spec.heightLabel, -16, -14, bounds, th)
      );
    }
    if (spec.stringTurns) {
      const turns = spec.stringTurns;
      const A = { x: botCx - rx, y: botY };
      const B = { x: topCx - rx, y: topY };
      const segH = h / turns;
      for (let t = 0; t < turns; t++) {
        const yS = botY - t * segH;
        const yM = yS - segH * 0.5;
        const yE = yS - segH;
        els.push(
          `<path d="M ${fmt(cx - rx)} ${fmt(yS)} Q ${fmt(cx + rx * 1.15)} ${fmt(yS - segH * 0.12)} ${fmt(cx + rx)} ${fmt(yM)}" fill="none" stroke="${th.unknown}" stroke-width="1.8" />`,
          `<path d="M ${fmt(cx + rx)} ${fmt(yM)} Q ${fmt(cx - rx * 1.15)} ${fmt(yE + segH * 0.12)} ${fmt(cx - rx)} ${fmt(yE)}" fill="none" stroke="${th.unknown}" stroke-width="1.5" stroke-dasharray="4,3" />`
        );
      }
      expandBounds(bounds, A.x - 16, A.y, 12);
      expandBounds(bounds, B.x - 16, B.y, 12);
      els.push(
        renderMathText('A', A.x - 12, A.y, { fontSize: 15, italic: true, fill: th.pointText }),
        renderMathText('B', B.x - 12, B.y, { fontSize: 15, italic: true, fill: th.pointText })
      );
    }
  } else if (shape === 'hollowCylinder') {
    // 윗면 치수 글자 두 개가 겹치지 않게 칸(안쪽 반지름, 두께)이 38px 이상 되도록 키운다
    const r0 = spec.radius || 58, i0 = spec.innerRadius || 28;
    const k = Math.max(1, 42 / i0, 42 / (r0 - i0));
    const rx = r0 * k;
    const rIn = i0 * k;
    const ry = Math.round(rx * 0.3);
    const ryIn = Math.round(rIn * 0.3);
    const h = (spec.height || 92) * Math.min(k, 1.5);
    const topY = cy - h / 2;
    const botY = cy + h / 2;
    expandBounds(bounds, cx - rx, topY - ry, 10);
    expandBounds(bounds, cx + rx, botY + ry, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(cx - rx)} ${fmt(topY)} A ${fmt(rx)} ${fmt(ry)} 0 1 1 ${fmt(cx + rx)} ${fmt(topY)} L ${fmt(cx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx - rx)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(rIn)}" ry="${fmt(ryIn)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rx, ry, false, th.outline, sw, false),
      `<ellipse cx="${fmt(cx)}" cy="${fmt(botY)}" rx="${fmt(rIn)}" ry="${fmt(ryIn)}" fill="none" stroke="${th.outline}" stroke-width="${HIDDEN_STROKE_WIDTH}" stroke-dasharray="4,4" />`,
      renderLine({ x: cx - rx, y: topY }, { x: cx - rx, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + rx, y: topY }, { x: cx + rx, y: botY }, th.outline, sw, false),
      renderLine({ x: cx - rIn, y: topY }, { x: cx - rIn, y: botY }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: cx + rIn, y: topY }, { x: cx + rIn, y: botY }, th.outline, HIDDEN_STROKE_WIDTH, true)
    );
    if (spec.innerRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(topY)}" r="2.3" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: topY }, { x: cx + rx, y: topY }, th.outline, 1.3, false),
        renderLine({ x: cx, y: topY }, { x: cx, y: topY - ry - 6 }, th.outline, 1, false),
        renderLine({ x: cx + rIn, y: topY }, { x: cx + rIn, y: topY - ry - 6 }, th.outline, 1, false),
        renderMathText(spec.innerRadiusLabel, cx + rIn / 2, topY - ry - 14, { fontSize: 13, fill: th.classifyLabel(spec.innerRadiusLabel) })
      );
      expandBounds(bounds, cx, topY - ry - 24, 8);
      expandBounds(bounds, cx + rx + 14, topY - ry - 14, 10);
    }
    if (spec.thicknessLabel) {
      els.push(
        renderLine({ x: cx + rx, y: topY }, { x: cx + rx, y: topY - ry - 6 }, th.outline, 1, false),
        renderMathText(spec.thicknessLabel, cx + (rIn + rx) / 2, topY - ry - 14, { fontSize: 13, fill: th.classifyLabel(spec.thicknessLabel) })
      );
    }
    if (spec.heightLabel) {
      els.push(renderCurvedDim({ x: cx + rx, y: topY }, { x: cx + rx, y: botY }, spec.heightLabel, -16, -14, bounds, th));
    }
  } else if (shape === 'halfCylinder') {
    const r = spec.radius || 38;
    const l = spec.length || 92;
    const dx = 48;
    const dy = -34;
    const F1 = { x: cx - r - dx / 2, y: cy + 28 };
    const F2 = { x: F1.x + 2 * r, y: F1.y };
    const B1 = { x: F1.x + dx, y: F1.y + dy };
    const B2 = { x: F2.x + dx, y: F2.y + dy };
    const scale = l / 92;
    void scale;
    [F1, F2, B1, B2, { x: B1.x, y: B1.y - r }].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    // 비스듬한 방향(dx, dy)과 나란한 접점: 옆면의 윤곽선은 두 반원의 이 점을 잇는다
    const ry = r * 0.95;
    const t = Math.PI - Math.atan((dx * ry) / (-dy * r));
    const C1 = { x: (F1.x + F2.x) / 2, y: F1.y };
    const C2 = { x: C1.x + dx, y: C1.y + dy };
    const T1 = { x: C1.x + r * Math.cos(t), y: C1.y - ry * Math.sin(t) };
    const T2 = { x: C2.x + r * Math.cos(t), y: C2.y - ry * Math.sin(t) };
    const arc = (a, b, sweep) => `M ${fmt(a.x)} ${fmt(a.y)} A ${fmt(r)} ${fmt(ry)} 0 0 ${sweep} ${fmt(b.x)} ${fmt(b.y)}`;
    const path = (d, w, dash) => `<path d="${d}" fill="none" stroke="${th.outline}" stroke-width="${w}"${dash ? ' stroke-dasharray="4,4"' : ''} />`;
    if (shadeFill !== 'none') {
      els.push(
        `<path d="${arc(F1, T1, 1)} L ${fmt(T2.x)} ${fmt(T2.y)} A ${fmt(r)} ${fmt(ry)} 0 0 1 ${fmt(B2.x)} ${fmt(B2.y)} L ${fmt(F2.x)} ${fmt(F2.y)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      // 보이지 않는 선: 뒤쪽 반원의 왼쪽, 뒤쪽 지름, 왼쪽 아래 모서리
      path(arc(B1, T2, 1), HIDDEN_STROKE_WIDTH, true),
      renderLine(F1, B1, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(B1, B2, th.outline, HIDDEN_STROKE_WIDTH, true),
      // 보이는 선
      path(arc(F1, F2, 1), sw, false),
      path(arc(T2, B2, 1), sw, false),
      renderLine(T1, T2, th.outline, sw, false),
      renderLine(F1, F2, th.outline, sw, false),
      renderLine(F2, B2, th.outline, sw, false)
    );
    if (spec.diameterLabel) {
      els.push(renderCurvedDim(F1, F2, spec.diameterLabel, 14, 12, bounds, th));
    }
    if (spec.lengthLabel) {
      els.push(renderCurvedDim(F2, B2, spec.lengthLabel, 16, 14, bounds, th));
    }
  } else if (shape === 'cone') {
    const rx = spec.radius || 54;
    const ry = Math.round(rx * 0.28);
    const h = spec.height || 106;
    const apex = { x: cx, y: cy - h / 2 };
    const botY = cy + h / 2;
    expandBounds(bounds, cx - rx, apex.y, 10);
    expandBounds(bounds, cx + rx, botY + ry, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(apex.x)} ${fmt(apex.y)} L ${fmt(cx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx - rx)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      renderEllipseArc(cx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rx, ry, false, th.outline, sw, false),
      renderLine(apex, { x: cx - rx, y: botY }, th.outline, sw, false),
      renderLine(apex, { x: cx + rx, y: botY }, th.outline, sw, false)
    );
    if (spec.showHeight) {
      const O = { x: cx, y: botY };
      els.push(
        `<circle cx="${fmt(O.x)}" cy="${fmt(O.y)}" r="2.4" fill="${th.pointText}" />`,
        renderLine(apex, O, th.outline, HIDDEN_STROKE_WIDTH, false),
        renderRightAngle(O, apex, { x: cx + rx, y: botY }, 9, th.rightAngle)
      );
      if (spec.heightLabel) {
        els.push(renderCurvedDim(apex, O, spec.heightLabel, 18, 16, bounds, th));
      }
    }
    if (spec.radiusLabel) {
      const O = { x: cx, y: botY };
      const R = { x: cx + rx, y: botY };
      els.push(
        `<circle cx="${fmt(O.x)}" cy="${fmt(O.y)}" r="2.4" fill="${th.pointText}" />`,
        renderLine(O, R, th.outline, 1.5, false),
        renderCurvedDim(O, R, spec.radiusLabel, spec.stringPath ? ry * 2 + 14 : -14, spec.stringPath ? 6 : -12, bounds, th)
      );
    }
    if (spec.diameterLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(botY)}" r="2.4" fill="${th.pointText}" />`,
        renderLine({ x: cx - rx, y: botY }, { x: cx + rx, y: botY }, th.outline, 1.5, false),
        renderCurvedDim({ x: cx - rx, y: botY }, { x: cx + rx, y: botY }, spec.diameterLabel, spec.stringPath ? ry * 2 + 14 : -14, spec.stringPath ? 6 : -12, bounds, th)
      );
    }
    if (spec.slantLabel) {
      els.push(renderCurvedDim(apex, { x: cx + rx, y: botY }, spec.slantLabel, -16, -14, bounds, th));
    }
    if (spec.stringPath) {
      // 옆면을 한 바퀴: P 에서 앞면으로 올라가 반대쪽 모선의 점에서 뒷면(점선)을 따라 더 높이 지나 P 로 내려온다
      const P = { x: cx - rx, y: botY };
      const H = botY - apex.y, t = 0.42;
      const Q = { x: cx + rx * (1 - t), y: botY - H * t };
      els.push(
        `<path d="M ${fmt(P.x)} ${fmt(P.y)} Q ${fmt(cx)} ${fmt(botY - H * 0.13)} ${fmt(Q.x)} ${fmt(Q.y)}" fill="none" stroke="${th.unknown}" stroke-width="1.8" />`,
        `<path d="M ${fmt(Q.x)} ${fmt(Q.y)} Q ${fmt(cx - rx * 0.05)} ${fmt(botY - H * 0.55)} ${fmt(P.x)} ${fmt(P.y)}" fill="none" stroke="${th.unknown}" stroke-width="1.5" stroke-dasharray="4,3" />`,
        renderMathText('P', P.x - 10, P.y + 4, { fontSize: 15, italic: true, fill: th.pointText })
      );
    }
  } else if (shape === 'coneFrustum') {
    const rBot = spec.radius || 58;
    const rTop = spec.topRadius || 30;
    const ryBot = Math.round(rBot * 0.28);
    const ryTop = Math.round(rTop * 0.28);
    const h = spec.height || 66;
    const topY = cy - h / 2;
    const botY = cy + h / 2;
    expandBounds(bounds, cx - rBot, topY - ryTop, 10);
    expandBounds(bounds, cx + rBot, botY + ryBot, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(cx - rTop)} ${fmt(topY)} A ${fmt(rTop)} ${fmt(ryTop)} 0 1 1 ${fmt(cx + rTop)} ${fmt(topY)} L ${fmt(cx + rBot)} ${fmt(botY)} A ${fmt(rBot)} ${fmt(ryBot)} 0 0 1 ${fmt(cx - rBot)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(rTop)}" ry="${fmt(ryTop)}" fill="${shadeFill === 'none' ? 'none' : shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, rBot, ryBot, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rBot, ryBot, false, th.outline, sw, false),
      renderLine({ x: cx - rTop, y: topY }, { x: cx - rBot, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + rTop, y: topY }, { x: cx + rBot, y: botY }, th.outline, sw, false)
    );
    if (spec.showGhostApex) {
      const ghostH = (h * rTop) / Math.max(4, rBot - rTop);
      const apex = { x: cx, y: topY - ghostH };
      expandBounds(bounds, apex.x, apex.y, 10);
      els.push(
        renderLine(apex, { x: cx - rTop, y: topY }, th.outline, HIDDEN_STROKE_WIDTH, true),
        renderLine(apex, { x: cx + rTop, y: topY }, th.outline, HIDDEN_STROKE_WIDTH, true)
      );
      if (spec.ghostSlantLabel) {
        els.push(renderCurvedDim(apex, { x: cx - rTop, y: topY }, spec.ghostSlantLabel, 14, 14, bounds, th));
      }
      if (spec.showAxis) {
        els.push(
          renderLine(apex, { x: cx, y: botY }, th.outline, 1.4, false),
          renderRightAngle({ x: cx, y: topY }, apex, { x: cx + rTop, y: topY }, 7, th.rightAngle),
          renderRightAngle({ x: cx, y: botY }, apex, { x: cx + rBot, y: botY }, 8, th.rightAngle)
        );
      }
    }
    if (spec.heightLabel) {
      els.push(
        renderLine({ x: cx, y: topY }, { x: cx, y: botY }, th.outline, 1.4, true),
        renderRightAngle({ x: cx, y: botY }, { x: cx, y: topY }, { x: cx + rBot, y: botY }, 8, th.rightAngle),
        renderCurvedDim({ x: cx, y: topY }, { x: cx, y: botY }, spec.heightLabel, -16, -14, bounds, th)
      );
    }
    if (spec.topRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(topY)}" r="2.3" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: topY }, { x: cx + rTop, y: topY }, th.outline, 1.5, false),
        renderCurvedDim({ x: cx, y: topY }, { x: cx + rTop, y: topY }, spec.topRadiusLabel, -10, -(ryTop + 8), bounds, th)
      );
    }
    if (spec.botRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(botY)}" r="2.3" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: botY }, { x: cx + rBot, y: botY }, th.outline, 1.5, false),
        renderCurvedDim({ x: cx, y: botY }, { x: cx + rBot, y: botY }, spec.botRadiusLabel, 10, ryBot + 8, bounds, th)
      );
    }
    if (spec.slantLabel) {
      els.push(renderCurvedDim({ x: cx - rTop, y: topY }, { x: cx - rBot, y: botY }, spec.slantLabel, 16, 14, bounds, th));
    }
  } else if (shape === 'sphere' || shape === 'hemisphere') {
    const r = spec.radius || 64;
    const ry = Math.round(r * 0.32);
    expandBounds(bounds, cx - r, cy - r, 10);
    expandBounds(bounds, cx + r, cy + r, 10);

    if (shape === 'sphere') {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
        renderEllipseArc(cx, cy, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
        renderEllipseArc(cx, cy, r, ry, false, th.outline, sw, false)
      );
      if (spec.diameterLabel) {
        els.push(
          renderLine({ x: cx - r, y: cy }, { x: cx + r, y: cy }, th.outline, 1.3, false),
          renderMathText(spec.diameterLabel, cx, cy - 11, { fontSize: 14, fill: th.classifyLabel(spec.diameterLabel) })
        );
      }
      if (spec.radiusLabel) {
        els.push(
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.5" fill="${th.pointText}" />`,
          renderLine({ x: cx, y: cy }, { x: cx + r, y: cy }, th.outline, 1.4, false),
          renderCurvedDim({ x: cx, y: cy }, { x: cx + r, y: cy }, spec.radiusLabel, 13, 12, bounds, th)
        );
      }
    } else {
      const bowl = Boolean(spec.bowl);
      if (bowl) {
        els.push(
          `<path d="M ${fmt(cx - r)} ${fmt(cy)} A ${fmt(r)} ${fmt(r)} 0 0 0 ${fmt(cx + r)} ${fmt(cy)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
          `<ellipse cx="${fmt(cx)}" cy="${fmt(cy)}" rx="${fmt(r)}" ry="${fmt(ry)}" fill="${shadeFill === 'none' ? '#FFFFFF' : shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
        );
      } else {
        els.push(
          `<path d="M ${fmt(cx - r)} ${fmt(cy)} A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(cx + r)} ${fmt(cy)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
          renderEllipseArc(cx, cy, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
          renderEllipseArc(cx, cy, r, ry, false, th.outline, sw, false)
        );
      }
      if (spec.diameterLabel) {
        els.push(
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.4" fill="${th.pointText}" />`,
          renderLine({ x: cx - r, y: cy }, { x: cx + r, y: cy }, th.outline, 1.4, false),
          renderCurvedDim({ x: cx - r, y: cy }, { x: cx + r, y: cy }, spec.diameterLabel, 14, 12, bounds, th)
        );
      }
      if (spec.radiusLabel) {
        els.push(
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.4" fill="${th.pointText}" />`,
          renderLine({ x: cx, y: cy }, { x: cx + r, y: cy }, th.outline, 1.4, false),
          renderCurvedDim({ x: cx, y: cy }, { x: cx + r, y: cy }, spec.radiusLabel, -14, -12, bounds, th)
        );
      }
    }
  } else if (shape === 'sphereSlice') {
    const r = spec.radius || 66;
    const O = { x: cx - 18, y: cy - 16 };
    const T = { x: O.x, y: O.y - r * 0.0 };
    void T;
    const R = { x: O.x + r, y: O.y };
    const F = { x: O.x + r * 0.42, y: O.y + r * 0.44 };
    const B = { x: O.x, y: O.y + r };
    [O, R, F, B].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      `<path d="M ${fmt(O.x)} ${fmt(O.y)} L ${fmt(R.x)} ${fmt(R.y)} A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(B.x)} ${fmt(B.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<path d="M ${fmt(O.x)} ${fmt(O.y)} L ${fmt(R.x)} ${fmt(R.y)} A ${fmt(r * 0.85)} ${fmt(r * 0.35)} 0 0 1 ${fmt(F.x)} ${fmt(F.y)} Z" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderLine(O, F, th.outline, sw, false),
      `<path d="M ${fmt(F.x)} ${fmt(F.y)} A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(B.x)} ${fmt(B.y)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderRightAngle(O, R, F, 8, th.rightAngle),
      renderRightAngle(O, F, B, 8, th.rightAngle)
    );
    if (spec.radiusLabel || spec.diameterLabel) {
      const lb = spec.diameterLabel || spec.radiusLabel;
      els.push(renderCurvedDim(O, B, lb, -18, -16, bounds, th));
    }
  } else if (shape === 'stackedCylinders') {
    const rBot = spec.botRadius || 60;
    const hBot = spec.botHeight || 56;
    const rTop = spec.topRadius || 34;
    const hTop = spec.topHeight || 42;
    const ryBot = Math.round(rBot * 0.3);
    const ryTop = Math.round(rTop * 0.3);
    const botY = cy + hBot / 2 + 12;
    const midY = botY - hBot;
    const topY = midY - hTop;
    expandBounds(bounds, cx - rBot, topY - ryTop, 10);
    expandBounds(bounds, cx + rBot, botY + ryBot, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(cx - rBot)} ${fmt(midY)} A ${fmt(rBot)} ${fmt(ryBot)} 0 1 1 ${fmt(cx + rBot)} ${fmt(midY)} L ${fmt(cx + rBot)} ${fmt(botY)} A ${fmt(rBot)} ${fmt(ryBot)} 0 0 1 ${fmt(cx - rBot)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`,
        `<path d="M ${fmt(cx - rTop)} ${fmt(topY)} A ${fmt(rTop)} ${fmt(ryTop)} 0 1 1 ${fmt(cx + rTop)} ${fmt(topY)} L ${fmt(cx + rTop)} ${fmt(midY)} A ${fmt(rTop)} ${fmt(ryTop)} 0 0 1 ${fmt(cx - rTop)} ${fmt(midY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      `<ellipse cx="${fmt(cx)}" cy="${fmt(midY)}" rx="${fmt(rBot)}" ry="${fmt(ryBot)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, rBot, ryBot, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rBot, ryBot, false, th.outline, sw, false),
      renderLine({ x: cx - rBot, y: midY }, { x: cx - rBot, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + rBot, y: midY }, { x: cx + rBot, y: botY }, th.outline, sw, false),
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(rTop)}" ry="${fmt(ryTop)}" fill="${shadeFill === 'none' ? 'none' : shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, midY, rTop, ryTop, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, midY, rTop, ryTop, false, th.outline, sw, false),
      renderLine({ x: cx - rTop, y: topY }, { x: cx - rTop, y: midY }, th.outline, sw, false),
      renderLine({ x: cx + rTop, y: topY }, { x: cx + rTop, y: midY }, th.outline, sw, false)
    );
    if (spec.topRadiusLabel) {
      els.push(
        renderLine({ x: cx, y: topY }, { x: cx + rTop, y: topY }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: topY }, { x: cx + rTop, y: topY }, spec.topRadiusLabel, 14, 12, bounds, th)
      );
    }
    if (spec.botRadiusLabel) {
      els.push(
        renderLine({ x: cx, y: botY }, { x: cx + rBot, y: botY }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: botY }, { x: cx + rBot, y: botY }, spec.botRadiusLabel, 10, ryBot + 8, bounds, th)
      );
    }
    if (spec.topHeightLabel) {
      els.push(renderCurvedDim({ x: cx + rTop, y: topY }, { x: cx + rTop, y: midY }, spec.topHeightLabel, -14, -12, bounds, th));
    }
    if (spec.botHeightLabel) {
      els.push(renderCurvedDim({ x: cx + rBot, y: midY }, { x: cx + rBot, y: botY }, spec.botHeightLabel, -16, -14, bounds, th));
    }
  } else if (shape === 'cylinderWithCone') {
    const rx = spec.radius || 54;
    const ry = Math.round(rx * 0.28);
    const cylH = spec.cylHeight || 48;
    const coneH = spec.coneHeight || 62;
    const botY = cy + (cylH + coneH) / 2 - 12;
    const midY = botY - cylH;
    const apex = { x: cx, y: midY - coneH };
    expandBounds(bounds, cx - rx, apex.y, 10);
    expandBounds(bounds, cx + rx, botY + ry, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(apex.x)} ${fmt(apex.y)} L ${fmt(cx + rx)} ${fmt(midY)} L ${fmt(cx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx - rx)} ${fmt(botY)} L ${fmt(cx - rx)} ${fmt(midY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      renderEllipseArc(cx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rx, ry, false, th.outline, sw, false),
      renderEllipseArc(cx, midY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, midY, rx, ry, false, th.outline, sw, false),
      renderLine({ x: cx - rx, y: midY }, { x: cx - rx, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + rx, y: midY }, { x: cx + rx, y: botY }, th.outline, sw, false),
      renderLine(apex, { x: cx - rx, y: midY }, th.outline, sw, false),
      renderLine(apex, { x: cx + rx, y: midY }, th.outline, sw, false)
    );
    if (spec.totalHeightLabel) {
      const O = { x: cx, y: botY };
      els.push(
        renderLine(apex, O, th.outline, 1.4, false),
        renderRightAngle(O, apex, { x: cx + rx, y: botY }, 8, th.rightAngle),
        renderCurvedDim(apex, O, spec.totalHeightLabel, 18, 16, bounds, th)
      );
    }
    if (spec.cylHeightLabel) {
      els.push(renderCurvedDim({ x: cx + rx, y: midY }, { x: cx + rx, y: botY }, spec.cylHeightLabel, -16, -14, bounds, th));
    }
    if (spec.radiusLabel) {
      els.push(
        renderLine({ x: cx, y: botY }, { x: cx + rx, y: botY }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: botY }, { x: cx + rx, y: botY }, spec.radiusLabel, -14, -12, bounds, th)
      );
    }
  } else if (shape === 'cylinderWithSphere') {
    const r = spec.radius || 54;
    const ry = Math.round(r * 0.28);
    const h = r * 2;
    const topY = cy - h / 2;
    const botY = cy + h / 2;
    expandBounds(bounds, cx - r, topY - ry, 10);
    expandBounds(bounds, cx + r, botY + ry, 10);
    const sphFill = th.resolveFill(spec.sphereShade !== undefined ? spec.sphereShade : 'gray', null);
    els.push(
      `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${sphFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(r)}" ry="${fmt(ry)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, r, ry, false, th.outline, sw, false),
      renderLine({ x: cx - r, y: topY }, { x: cx - r, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + r, y: topY }, { x: cx + r, y: botY }, th.outline, sw, false)
    );
    if (spec.radiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(botY)}" r="2.4" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: botY }, { x: cx + r, y: botY }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: botY }, { x: cx + r, y: botY }, spec.radiusLabel, -14, -12, bounds, th)
      );
    }
    if (spec.heightLabel) {
      els.push(renderCurvedDim({ x: cx + r, y: topY }, { x: cx + r, y: botY }, spec.heightLabel, -18, -14, bounds, th));
    }
  } else if (shape === 'hemisphereWithCone') {
    const r = spec.radius || 58;
    const ry = Math.round(r * 0.28);
    const botY = cy;
    const apex = { x: cx, y: botY + Math.round(r * 1.45) };
    expandBounds(bounds, cx - r, botY - r, 10);
    expandBounds(bounds, cx + r, apex.y, 10);
    els.push(
      `<path d="M ${fmt(cx - r)} ${fmt(botY)} A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(cx + r)} ${fmt(botY)} L ${fmt(apex.x)} ${fmt(apex.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, r, ry, false, th.outline, sw, false),
      `<circle cx="${fmt(cx)}" cy="${fmt(botY)}" r="2.4" fill="${th.pointText}" />`,
      renderLine({ x: cx, y: botY }, { x: cx + r, y: botY }, th.outline, 1.3, true),
      renderLine(apex, { x: cx, y: botY }, th.outline, 1.3, true),
      renderRightAngle({ x: cx, y: botY }, apex, { x: cx + r, y: botY }, 8, th.rightAngle)
    );
    if (spec.radiusLabel) {
      els.push(renderCurvedDim({ x: cx, y: botY }, { x: cx + r, y: botY }, spec.radiusLabel, 16, 14, bounds, th));
    }
    if (spec.slantLabel) {
      els.push(renderCurvedDim({ x: cx + r, y: botY }, apex, spec.slantLabel, -16, -14, bounds, th));
    }
  } else if (shape === 'doubleCone') {
    const rx = spec.radius || 50;
    const ry = Math.round(rx * 0.26);
    const hTop = spec.topHeight || 62;
    const hBot = spec.botHeight || 62;
    const topApex = { x: cx, y: cy - hTop };
    const botApex = { x: cx, y: cy + hBot };
    expandBounds(bounds, cx - rx, topApex.y, 10);
    expandBounds(bounds, cx + rx, botApex.y, 10);
    if (shadeFill !== 'none') {
      els.push(renderPolygonShape([topApex, { x: cx + rx, y: cy }, botApex, { x: cx - rx, y: cy }], shadeFill, 'none', 0, false));
    }
    els.push(
      renderEllipseArc(cx, cy, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, cy, rx, ry, false, th.outline, sw, false),
      renderLine(topApex, { x: cx - rx, y: cy }, th.outline, sw, false),
      renderLine(topApex, { x: cx + rx, y: cy }, th.outline, sw, false),
      renderLine(botApex, { x: cx - rx, y: cy }, th.outline, sw, false),
      renderLine(botApex, { x: cx + rx, y: cy }, th.outline, sw, false)
    );
    if (spec.showAxis) {
      els.push(
        renderLine(topApex, botApex, th.outline, 1.4, true),
        renderRightAngle({ x: cx, y: cy }, topApex, { x: cx + rx, y: cy }, 8, th.rightAngle)
      );
    }
    if (spec.radiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.2" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: cy }, { x: cx + rx, y: cy }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: cy }, { x: cx + rx, y: cy }, spec.radiusLabel, -12, -12, bounds, th)
      );
    }
    if (spec.topHeightLabel) {
      els.push(renderCurvedDim(topApex, { x: cx, y: cy }, spec.topHeightLabel, 14, 14, bounds, th));
    }
    if (spec.botHeightLabel) {
      els.push(renderCurvedDim({ x: cx, y: cy }, botApex, spec.botHeightLabel, 14, 14, bounds, th));
    }
    if (spec.topSlantLabel) {
      els.push(renderCurvedDim(topApex, { x: cx + rx, y: cy }, spec.topSlantLabel, -14, -14, bounds, th));
    }
    if (spec.botSlantLabel) {
      els.push(renderCurvedDim({ x: cx + rx, y: cy }, botApex, spec.botSlantLabel, -14, -14, bounds, th));
    }
  } else if (shape === 'cutCone') {
    const r = spec.radius || 46;
    const ry = Math.round(r * 0.28);
    const h = spec.height || 106;
    const apex = { x: cx, y: cy - h / 2 };
    const botY = cy + h / 2;
    const O = { x: cx, y: botY };
    const A = { x: cx + 12, y: botY + ry * 0.92 };
    const B = { x: cx + r * 0.85, y: botY - ry * 0.48 };
    expandBounds(bounds, cx - r, apex.y, 10);
    expandBounds(bounds, cx + r, botY + ry, 10);

    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(apex.x)} ${fmt(apex.y)} L ${fmt(cx - r)} ${fmt(botY)} A ${fmt(r)} ${fmt(ry)} 0 0 0 ${fmt(A.x)} ${fmt(A.y)} L ${fmt(O.x)} ${fmt(O.y)} L ${fmt(B.x)} ${fmt(B.y)} A ${fmt(r)} ${fmt(ry)} 0 0 0 ${fmt(cx + r)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      renderEllipseArc(cx, botY, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      `<path d="M ${fmt(cx - r)} ${fmt(botY)} A ${fmt(r)} ${fmt(ry)} 0 0 0 ${fmt(A.x)} ${fmt(A.y)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<path d="M ${fmt(B.x)} ${fmt(B.y)} A ${fmt(r)} ${fmt(ry)} 0 0 0 ${fmt(cx + r)} ${fmt(botY)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderLine(apex, { x: cx - r, y: botY }, th.outline, sw, false),
      renderLine(apex, { x: cx + r, y: botY }, th.outline, sw, false),
      renderLine(apex, O, th.outline, 1.5, false),
      renderLine(apex, A, th.outline, sw, false),
      renderLine(apex, B, th.outline, sw, false),
      renderLine(O, A, th.outline, 1.4, true),
      renderLine(O, B, th.outline, 1.4, true),
      renderRightAngle(O, A, B, 7, th.rightAngle),
      renderMathText('C', apex.x, apex.y - 12, { fontSize: 15, italic: true, fill: th.pointText }),
      renderMathText('O', O.x - 10, O.y + 4, { fontSize: 15, italic: true, fill: th.pointText }),
      renderMathText('A', A.x - 2, A.y + 12, { fontSize: 15, italic: true, fill: th.pointText }),
      renderMathText('B', B.x + 12, B.y + 2, { fontSize: 15, italic: true, fill: th.pointText })
    );
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 3. 회전체 단면 생성 평면도형 + 회전축 l 도구
 */
function drawRotationProfile(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const axisX = spec.axisX != null ? spec.axisX : 165;
  const bounds = createBounds();
  const els = [];
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);
  const profile = spec.profile || 'rightTriangle';

  let minY = 60;
  let maxY = 160;

  if (profile === 'rightTriangle' && !(Array.isArray(spec.vertices) && !spec.profile)) { // vertices 를 주면 그 모양을 그린다 (11/28 lint)
    const w = spec.widthPx || 64;
    const h = spec.heightPx || 96;
    const gap = spec.gap || 0;
    const yTop = 55;
    const yBot = yTop + h;
    minY = yTop;
    maxY = yBot;
    const xRight = axisX - gap;
    const xLeft = xRight - w;
    const T = { x: xRight, y: yTop };
    const B = { x: xRight, y: yBot };
    const L = spec.rightAtTop ? { x: xLeft, y: yTop } : { x: xLeft, y: yBot };
    const R = spec.rightAtTop ? T : B;
    const V = spec.rightAtTop ? B : T;
    [T, B, L].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      renderPolygonShape([T, B, L], shadeFill, th.outline, sw, false),
      renderRightAngle(R, L, V, 9, th.rightAngle)
    );
    if (spec.widthLabel) {
      els.push(renderCurvedDim(L, R, spec.widthLabel, spec.rightAtTop ? -14 : 14, spec.rightAtTop ? -12 : 12, bounds, th));
    }
    if (spec.heightLabel) {
      els.push(renderCurvedDim(T, B, spec.heightLabel, -16, -14, bounds, th));
    }
    if (spec.hypLabel) {
      els.push(renderCurvedDim(L, V, spec.hypLabel, spec.rightAtTop ? 14 : -14, spec.rightAtTop ? 14 : -14, bounds, th));
    }
  } else if (profile === 'rectangle') {
    const w = spec.widthPx || 52;
    const h = spec.heightPx || 92;
    const gap = spec.gap || 0;
    const yTop = 55;
    const yBot = yTop + h;
    minY = yTop;
    maxY = yBot;
    const xRight = axisX - gap;
    const xLeft = xRight - w;
    const TL = { x: xLeft, y: yTop };
    const TR = { x: xRight, y: yTop };
    const BR = { x: xRight, y: yBot };
    const BL = { x: xLeft, y: yBot };
    [TL, TR, BR, BL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      renderPolygonShape([TL, TR, BR, BL], shadeFill, th.outline, sw, false),
      renderRightAngle(TL, TR, BL, 8, th.rightAngle),
      renderRightAngle(TR, TL, BR, 8, th.rightAngle),
      renderRightAngle(BL, TL, BR, 8, th.rightAngle),
      renderRightAngle(BR, TR, BL, 8, th.rightAngle)
    );
    if (spec.widthLabel) {
      els.push(renderCurvedDim(TL, TR, spec.widthLabel, -14, -12, bounds, th));
    }
    if (spec.heightLabel) {
      els.push(renderCurvedDim(TL, BL, spec.heightLabel, 16, 14, bounds, th));
    }
  } else if (profile === 'trapezoid') {
    const topW = spec.topWidthPx || 36;
    const botW = spec.botWidthPx || 68;
    const h = spec.heightPx || 86;
    const gap = spec.gap || 0;
    const yTop = 55;
    const yBot = yTop + h;
    minY = yTop;
    maxY = yBot;
    const xRight = axisX - gap;
    const TL = { x: xRight - topW, y: yTop };
    const TR = { x: xRight, y: yTop };
    const BR = { x: xRight, y: yBot };
    const BL = { x: xRight - botW, y: yBot };
    [TL, TR, BR, BL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      renderPolygonShape([TL, TR, BR, BL], shadeFill, th.outline, sw, false),
      renderRightAngle(TR, TL, BR, 8, th.rightAngle),
      renderRightAngle(BR, TR, BL, 8, th.rightAngle)
    );
    if (spec.topLabel) els.push(renderCurvedDim(TL, TR, spec.topLabel, -14, -12, bounds, th));
    if (spec.botLabel) els.push(renderCurvedDim(BL, BR, spec.botLabel, 14, 12, bounds, th));
    if (spec.heightLabel) els.push(renderCurvedDim(TR, BR, spec.heightLabel, 16, 14, bounds, th));
  } else if (profile === 'quarterCircle' || profile === 'semicircle') {
    const r = spec.radiusPx || 68;
    const yTop = 55;
    const yBot = yTop + (profile === 'semicircle' ? r * 2 : r);
    minY = yTop;
    maxY = yBot;
    const C = { x: axisX, y: profile === 'semicircle' ? yTop + r : yTop };
    const P1 = { x: axisX, y: yTop };
    const P2 = { x: axisX, y: yBot };
    if (profile === 'semicircle') {
      expandBounds(bounds, axisX - r, yTop, 12);
      expandBounds(bounds, axisX, yBot, 12);
      els.push(
        `<path d="M ${fmt(P1.x)} ${fmt(P1.y)} A ${fmt(r)} ${fmt(r)} 0 0 0 ${fmt(P2.x)} ${fmt(P2.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
      );
      if (spec.radiusLabel) {
        els.push(renderCurvedDim(C, { x: axisX - r, y: C.y }, spec.radiusLabel, -14, -12, bounds, th));
      }
    } else {
      const L = { x: axisX - r, y: yTop };
      [C, L, P2].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
      els.push(
        `<path d="M ${fmt(C.x)} ${fmt(C.y)} L ${fmt(L.x)} ${fmt(L.y)} A ${fmt(r)} ${fmt(r)} 0 0 0 ${fmt(P2.x)} ${fmt(P2.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
        renderRightAngle(C, L, P2, 8, th.rightAngle)
      );
      if (spec.radiusLabel) {
        els.push(renderCurvedDim(C, L, spec.radiusLabel, 14, 12, bounds, th));
      }
      if (spec.heightLabel) {
        els.push(renderCurvedDim(C, P2, spec.heightLabel, -16, -14, bounds, th));
      }
    }
  } else if (profile === 'quarterWithRect') {
    const r = spec.radiusPx || 44;
    const h = spec.rectHeightPx || 68;
    const yTop = 50;
    const yMid = yTop + r;
    const yBot = yMid + h;
    minY = yTop;
    maxY = yBot;
    const T = { x: axisX, y: yTop };
    const M = { x: axisX, y: yMid };
    const L = { x: axisX - r, y: yMid };
    const BL = { x: axisX - r, y: yBot };
    const BR = { x: axisX, y: yBot };
    [T, L, BL, BR].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      `<path d="M ${fmt(T.x)} ${fmt(T.y)} A ${fmt(r)} ${fmt(r)} 0 0 0 ${fmt(L.x)} ${fmt(L.y)} L ${fmt(BL.x)} ${fmt(BL.y)} L ${fmt(BR.x)} ${fmt(BR.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      renderLine(L, M, th.outline, 1.5, false),
      renderRightAngle(M, T, L, 7, th.rightAngle),
      renderRightAngle(M, L, BR, 7, th.rightAngle),
      renderRightAngle(BR, M, BL, 7, th.rightAngle)
    );
    if (spec.radiusLabel) {
      els.push(
        renderCurvedDim(T, M, spec.radiusLabel, -14, -12, bounds, th),
        renderCurvedDim(L, M, spec.radiusLabel, -10, -10, bounds, th)
      );
    }
    if (spec.rectHeightLabel) {
      els.push(renderCurvedDim(M, BR, spec.rectHeightLabel, -14, -12, bounds, th));
    }
  } else if (profile === 'twoQuarters') {
    const r1 = spec.topRadiusPx || 34;
    const r2 = spec.botRadiusPx || 58;
    const yTop = 48;
    const yMid = yTop + r1;
    const yBot = yMid + r2;
    minY = yTop;
    maxY = yBot;
    const T = { x: axisX, y: yTop };
    const M = { x: axisX, y: yMid };
    const L1 = { x: axisX - r1, y: yMid };
    const L2 = { x: axisX - r2, y: yMid };
    const B = { x: axisX, y: yBot };
    [T, L2, B].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      `<path d="M ${fmt(T.x)} ${fmt(T.y)} A ${fmt(r1)} ${fmt(r1)} 0 0 0 ${fmt(L1.x)} ${fmt(L1.y)} L ${fmt(L2.x)} ${fmt(L2.y)} A ${fmt(r2)} ${fmt(r2)} 0 0 0 ${fmt(B.x)} ${fmt(B.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      renderLine(L1, M, th.outline, 1.4, false),
      renderRightAngle(M, T, L1, 7, th.rightAngle)
    );
    if (spec.topLabel) els.push(renderCurvedDim(T, M, spec.topLabel, -14, -12, bounds, th));
    if (spec.botLabel) els.push(renderCurvedDim(M, B, spec.botLabel, -14, -12, bounds, th));
    if (spec.diffLabel) els.push(renderCurvedDim(L2, L1, spec.diffLabel, 12, 12, bounds, th));
  } else if (Array.isArray(spec.vertices)) {
    const pts = spec.vertices;
    pts.forEach((p) => {
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
      expandBounds(bounds, p.x, p.y, 12);
    });
    els.push(renderPolygonShape(pts, shadeFill, th.outline, sw, false));
    if (spec.dimensions) {
      spec.dimensions.forEach((d) => {
        els.push(renderCurvedDim(d.from, d.to, d.label, d.curveOffset, d.labelOffset, bounds, th));
      });
    }
    if (spec.rightAngles) {
      spec.rightAngles.forEach((ra) => {
        els.push(renderRightAngle(ra.vertex, ra.from, ra.to, ra.size || 8, th.rightAngle));
      });
    }
    if (spec.labels) {
      spec.labels.forEach((lb) => {
        expandBounds(bounds, lb.x, lb.y, 10);
        els.push(renderMathText(lb.text, lb.x, lb.y, { fontSize: 15, italic: true, fill: th.pointText }));
      });
    }
  }

  els.push(renderRotationAxis(axisX, minY - 22, maxY + 18, spec.axisLabel || 'l', bounds, th));
  return wrapSvg(els, bounds, spec);
}

/**
 * 4. 전개도 도구 (정육면체, 정사면체, 정팔면체, 정십이면체, 삼각기둥, 사각뿔, 원기둥, 원뿔, 원뿔대)
 */
function drawNet(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 150;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];
  const solid = spec.solid || 'cube';
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);

  if (solid === 'cube') {
    const cells = spec.cells || [
      [0, 1],
      [1, 0], [1, 1], [1, 2], [1, 3],
      [2, 3]
    ]; // [col, row]
    const s = spec.cellSize || 34;
    const ox = cx - 2 * s;
    const oy = cy - 1.5 * s;
    const set = new Set(cells.map(([c, r]) => `${c},${r}`));

    cells.forEach(([c, r]) => {
      const x = ox + c * s;
      const y = oy + r * s;
      expandBounds(bounds, x, y, 8);
      expandBounds(bounds, x + s, y + s, 8);
      if (shadeFill !== 'none') {
        els.push(`<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(s)}" height="${fmt(s)}" fill="${shadeFill}" />`);
      }
    });

    // 공유 변은 점선, 외곽 변은 실선
    const drawn = new Set();
    cells.forEach(([c, r]) => {
      const x = ox + c * s;
      const y = oy + r * s;
      const edges = [
        { k: `h:${c},${r}`, p1: { x, y }, p2: { x: x + s, y }, adj: set.has(`${c},${r - 1}`) },
        { k: `h:${c},${r + 1}`, p1: { x, y: y + s }, p2: { x: x + s, y: y + s }, adj: set.has(`${c},${r + 1}`) },
        { k: `v:${c},${r}`, p1: { x, y }, p2: { x, y: y + s }, adj: set.has(`${c - 1},${r}`) },
        { k: `v:${c + 1},${r}`, p1: { x: x + s, y }, p2: { x: x + s, y: y + s }, adj: set.has(`${c + 1},${r}`) }
      ];
      edges.forEach((e) => {
        if (drawn.has(e.k)) return;
        drawn.add(e.k);
        els.push(renderLine(e.p1, e.p2, th.outline, e.adj ? HIDDEN_STROKE_WIDTH : sw, e.adj));
      });
    });

    if (spec.gridLabels) {
      spec.gridLabels.forEach((lb) => {
        // 꼭짓점 둘레 네 칸 중 면이 없는 쪽에 쓴다
        let qx = (lb.dx || 0) < 0 ? -1 : 1, qy = (lb.dy || 0) < 0 ? -1 : 1;
        const used = (x, y) => set.has(`${lb.col + (x < 0 ? -1 : 0)},${lb.row + (y < 0 ? -1 : 0)}`);
        if (used(qx, qy)) {
          const free = [[qx, -qy], [-qx, qy], [-qx, -qy]].find(([x, y]) => !used(x, y));
          if (free) [qx, qy] = free;
        }
        const lx = ox + lb.col * s + qx * 8;
        const ly = oy + lb.row * s + qy * 8;
        expandBounds(bounds, lx, ly, 12);
        els.push(renderMathText(lb.text, lx, ly, { fontSize: 14, italic: true, fill: th.pointText }));
      });
    }
  } else if (solid === 'tetrahedron') {
    const side = spec.side || 62;
    const h = (side * Math.sqrt(3)) / 2;
    const A = { x: cx, y: cy - h };
    const B = { x: cx - side / 2, y: cy };
    const C = { x: cx + side / 2, y: cy };
    const D = { x: cx - side, y: cy + h };
    const E = { x: cx, y: cy + h };
    const F = { x: cx + side, y: cy + h };
    [A, B, C, D, E, F].forEach((p) => expandBounds(bounds, p.x, p.y, 14));
    els.push(
      renderPolygonShape([A, F, D], shadeFill, th.outline, sw, false),
      renderLine(B, C, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(B, E, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(C, E, th.outline, HIDDEN_STROKE_WIDTH, true)
    );
    if (spec.showLabels !== false) {
      const names = spec.vertexNames || ['A', 'B', 'C', 'D', 'E', 'F'];
      const coords = [
        { p: A, dx: 0, dy: -12 },
        { p: B, dx: -12, dy: -2 },
        { p: C, dx: 12, dy: -2 },
        { p: D, dx: -12, dy: 8 },
        { p: E, dx: 0, dy: 14 },
        { p: F, dx: 12, dy: 8 }
      ];
      coords.forEach((c, i) => {
        if (names[i]) {
          els.push(renderMathText(names[i], c.p.x + c.dx, c.p.y + c.dy, { fontSize: 15, italic: true, fill: th.pointText }));
        }
      });
    }
  } else if (solid === 'octahedron') {
    const s = spec.side || 36;
    const h = (s * Math.sqrt(3)) / 2;
    const x0 = cx - s * 1.5;
    const y0 = cy - h * 0.5;
    // 중앙 6개 삼각형 띠 + 위 1개 + 아래 1개
    const row0 = [0, 1, 2, 3].map((i) => ({ x: x0 + i * s + s * 0.5, y: y0 }));
    const row1 = [0, 1, 2, 3].map((i) => ({ x: x0 + i * s, y: y0 + h }));
    const topPeak = { x: row0[3].x - s * 0.5, y: y0 - h };
    const botPeak = { x: row1[0].x + s * 0.5, y: y0 + 2 * h };
    const tris = [
      [row1[0], row0[0], row1[1]],
      [row0[0], row0[1], row1[1]],
      [row1[1], row0[1], row1[2]],
      [row0[1], row0[2], row1[2]],
      [row1[2], row0[2], row1[3]],
      [row0[2], row0[3], row1[3]],
      [row0[2], topPeak, row0[3]],
      [row1[0], row1[1], botPeak]
    ];
    tris.flat().forEach((p) => expandBounds(bounds, p.x, p.y, 10));
    tris.forEach((t) => els.push(renderPolygonShape(t, shadeFill, 'none', 0, false)));
    // 외곽 실선
    const outer = [row1[0], row0[0], row0[2], topPeak, row0[3], row1[3], row1[1], botPeak];
    els.push(renderPolygonShape(outer, 'none', th.outline, sw, false));
    // 내부 접는선
    [
      [row0[0], row1[1]], [row1[1], row0[1]], [row0[1], row1[2]],
      [row1[2], row0[2]], [row0[2], row1[3]], [row0[2], row0[3]], [row1[0], row1[1]]
    ].forEach(([p1, p2]) => els.push(renderLine(p1, p2, th.outline, HIDDEN_STROKE_WIDTH, true)));
  } else if (solid === 'dodecahedron') {
    const r = spec.radius || 24;
    const d2 = 2 * r * Math.cos(rad(36)); // 이웃한 두 면의 중심 거리
    const nums = spec.faceNumbers || [];
    const step = (p, ang) => ({ x: p.x + d2 * Math.cos(rad(ang)), y: p.y + d2 * Math.sin(rad(ang)) });
    const faces = [];
    const cL = { x: cx - 60, y: cy };
    faces.push({ c: cL, rot: -90, num: nums[5] });
    // 왼쪽 꽃: 가운데 면을 각 변에 대해 뒤집은 5개 면 (꼭짓점이 바깥을 향한다)
    for (let i = 0; i < 5; i++) {
      const ang = -54 + i * 72;
      faces.push({ c: step(cL, ang), rot: ang, num: nums[i] });
    }
    // 오른쪽 꽃: 왼쪽 꽃의 오른쪽 면(방향 18°)의 -18° 변에 이어 붙인다
    const q = step(faces[2].c, -18);
    const cR = step(q, 18);
    faces.push({ c: q, rot: 198, num: nums[7] });
    faces.push({ c: cR, rot: 18, num: nums[11] });
    const rest = [6, 8, 9, 10];
    let k = 0;
    for (let i = 0; i < 5; i++) {
      const ang = 54 + i * 72;
      const c = step(cR, ang);
      if (Math.hypot(c.x - q.x, c.y - q.y) < 1) continue;
      faces.push({ c, rot: ang, num: nums[rest[k++]] });
    }
    const edges = new Map();
    faces.forEach((f) => {
      const pts = [0, 1, 2, 3, 4].map((i) => {
        const a = rad(f.rot + i * 72);
        return { x: f.c.x + r * Math.cos(a), y: f.c.y + r * Math.sin(a) };
      });
      pts.forEach((p) => expandBounds(bounds, p.x, p.y, 8));
      els.push(renderPolygonShape(pts, shadeFill, 'none', 0, false));
      pts.forEach((p, i) => {
        const n = pts[(i + 1) % 5];
        const key = `${Math.round((p.x + n.x) / 2)},${Math.round((p.y + n.y) / 2)}`;
        if (edges.has(key)) edges.get(key).shared = true;
        else edges.set(key, { p, n, shared: false });
      });
    });
    // 접는 선은 점선, 바깥 둘레는 실선
    edges.forEach((e) => els.push(renderLine(e.p, e.n, th.outline, e.shared ? HIDDEN_STROKE_WIDTH : sw, e.shared)));
    faces.forEach((f) => {
      if (f.num != null) els.push(renderMathText(String(f.num), f.c.x, f.c.y, { fontSize: 13, fill: th.classifyLabel(String(f.num)) }));
    });
  } else if (solid === 'prism') {
    const w1 = spec.w1 || 36;
    const w2 = spec.w2 || 54;
    const w3 = spec.w3 || 36;
    const h = spec.heightPx || 68;
    const triH = spec.triHeight || 38;
    const x0 = cx - (w1 + w2 + w3) / 2;
    const yTop = cy - h / 2;
    const yBot = cy + h / 2;
    const x1 = x0 + w1;
    const x2 = x1 + w2;
    const x3 = x2 + w3;
    const apexX = x1 + (spec.apexOffset != null ? spec.apexOffset : w2 * 0.35);
    const Ptop = { x: apexX, y: yTop - triH };
    const Pbot = { x: apexX, y: yBot + triH };
    [
      { x: x0, y: yTop }, { x: x3, y: yBot }, Ptop, Pbot
    ].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    if (shadeFill !== 'none') {
      els.push(
        `<rect x="${fmt(x0)}" y="${fmt(yTop)}" width="${fmt(w1 + w2 + w3)}" height="${fmt(h)}" fill="${shadeFill}" />`,
        renderPolygonShape([{ x: x1, y: yTop }, Ptop, { x: x2, y: yTop }], shadeFill, 'none', 0, false),
        renderPolygonShape([{ x: x1, y: yBot }, Pbot, { x: x2, y: yBot }], shadeFill, 'none', 0, false)
      );
    }
    els.push(
      renderLine({ x: x0, y: yTop }, { x: x1, y: yTop }, th.outline, sw, false),
      renderLine({ x: x2, y: yTop }, { x: x3, y: yTop }, th.outline, sw, false),
      renderLine({ x: x0, y: yBot }, { x: x1, y: yBot }, th.outline, sw, false),
      renderLine({ x: x2, y: yBot }, { x: x3, y: yBot }, th.outline, sw, false),
      renderLine({ x: x0, y: yTop }, { x: x0, y: yBot }, th.outline, sw, false),
      renderLine({ x: x3, y: yTop }, { x: x3, y: yBot }, th.outline, sw, false),
      renderLine({ x: x1, y: yTop }, { x: x1, y: yBot }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: x2, y: yTop }, { x: x2, y: yBot }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: x1, y: yTop }, { x: x2, y: yTop }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: x1, y: yBot }, { x: x2, y: yBot }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: x1, y: yTop }, Ptop, th.outline, sw, false),
      renderLine({ x: x2, y: yTop }, Ptop, th.outline, sw, false),
      renderLine({ x: x1, y: yBot }, Pbot, th.outline, sw, false),
      renderLine({ x: x2, y: yBot }, Pbot, th.outline, sw, false)
    );
    if (spec.rightAngleTop) {
      els.push(renderRightAngle(Ptop, { x: x1, y: yTop }, { x: x2, y: yTop }, 8, th.rightAngle));
      els.push(renderRightAngle(Pbot, { x: x1, y: yBot }, { x: x2, y: yBot }, 8, th.rightAngle));
    }
    if (spec.topLeftLabel) els.push(renderCurvedDim({ x: x1, y: yTop }, Ptop, spec.topLeftLabel, -12, -12, bounds, th));
    if (spec.topRightLabel) els.push(renderCurvedDim(Ptop, { x: x2, y: yTop }, spec.topRightLabel, -12, -12, bounds, th));
    if (spec.baseLabel) els.push(renderCurvedDim({ x: x1, y: yTop }, { x: x2, y: yTop }, spec.baseLabel, 12, 12, bounds, th));
    if (spec.sideW1Label) els.push(renderCurvedDim({ x: x0, y: yTop }, { x: x1, y: yTop }, spec.sideW1Label, -12, -12, bounds, th));
    if (spec.sideW3Label) els.push(renderCurvedDim({ x: x2, y: yTop }, { x: x3, y: yTop }, spec.sideW3Label, -12, -12, bounds, th));
    if (spec.heightLabel) els.push(renderCurvedDim({ x: x3, y: yTop }, { x: x3, y: yBot }, spec.heightLabel, -16, -14, bounds, th));
  } else if (solid === 'pyramid') {
    const b = spec.baseSize || 42;
    const h = spec.slantHeight || 62;
    const xL = cx - b / 2;
    const xR = cx + b / 2;
    const yT = cy - b / 2;
    const yB = cy + b / 2;
    const PTop = { x: cx, y: yT - h };
    const PBot = { x: cx, y: yB + h };
    const PLeft = { x: xL - h, y: cy };
    const PRight = { x: xR + h, y: cy };
    [PTop, PBot, PLeft, PRight].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    if (spec.sheetLabel) {
      const sx0 = xL - h;
      const sy0 = yT - h;
      const sLen = b + 2 * h;
      els.push(
        `<rect x="${fmt(sx0)}" y="${fmt(sy0)}" width="${fmt(sLen)}" height="${fmt(sLen)}" fill="none" stroke="${th.outline}" stroke-width="1.3" stroke-dasharray="4,4" />`,
        renderCurvedDim({ x: sx0, y: sy0 + sLen }, { x: sx0 + sLen, y: sy0 + sLen }, spec.sheetLabel, 14, 12, bounds, th)
      );
    }
    const polyPts = [
      { x: xL, y: yT }, PTop, { x: xR, y: yT }, PRight,
      { x: xR, y: yB }, PBot, { x: xL, y: yB }, PLeft
    ];
    els.push(
      renderPolygonShape(polyPts, shadeFill, th.outline, sw, false),
      `<rect x="${fmt(xL)}" y="${fmt(yT)}" width="${fmt(b)}" height="${fmt(b)}" fill="none" stroke="${th.outline}" stroke-width="${HIDDEN_STROKE_WIDTH}" stroke-dasharray="4,4" />`
    );
    if (spec.baseLabel) {
      els.push(renderMathText(spec.baseLabel, cx, yT - 10, { fontSize: 14, fill: th.classifyLabel(spec.baseLabel) }));
    }
    if (spec.slantLabel) {
      const foot = { x: xR, y: cy };
      els.push(
        renderLine(foot, PRight, th.outline, 1.4, true),
        renderRightAngle(foot, { x: xR, y: yT }, PRight, 7, th.rightAngle),
        renderMathText(spec.slantLabel, (xR + PRight.x) / 2, cy + 12, { fontSize: 14, fill: th.classifyLabel(spec.slantLabel) })
      );
    }
    if (spec.ticks) {
      const col = th.getGroupColor(`ticks-${spec.ticks}`);
      els.push(
        renderTicks({ x: xL, y: yT }, PTop, spec.ticks, col),
        renderTicks({ x: xR, y: yT }, PTop, spec.ticks, col),
        renderTicks({ x: xL, y: yB }, PBot, spec.ticks, col),
        renderTicks({ x: xR, y: yB }, PBot, spec.ticks, col)
      );
    }
  } else if (solid === 'cylinder') {
    const rw = spec.rectWidth || 108;
    const rh = spec.rectHeight || 62;
    const cr = spec.circleRadius || 20;
    const xL = cx - rw / 2;
    const xR = cx + rw / 2;
    const yT = cy - rh / 2;
    const yB = cy + rh / 2;
    // 밑면 원은 옆면 가로 안에 둔다(범위 밖 값이면 원이 떨어져 잘림, 11/28)
    const inRect = (x) => Math.min(xR - cr, Math.max(xL + cr, x));
    const topCx = inRect(spec.topCx != null ? cx + spec.topCx : xL + rw * 0.35);
    const botCx = inRect(spec.botCx != null ? cx + spec.botCx : xL + rw * 0.65);
    expandBounds(bounds, xL, yT - 2 * cr, 10);
    expandBounds(bounds, xR, yB + 2 * cr, 10);

    els.push(
      `<rect x="${fmt(xL)}" y="${fmt(yT)}" width="${fmt(rw)}" height="${fmt(rh)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(topCx)}" cy="${fmt(yT - cr)}" r="${fmt(cr)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(botCx)}" cy="${fmt(yB + cr)}" r="${fmt(cr)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
    if (spec.pathType === 'diagonal') {
      els.push(renderLine({ x: xL, y: yB }, { x: xR, y: yT }, th.unknown, sw, false));
    } else if (spec.pathType === 'double') {
      const yM = cy;
      els.push(
        renderLine({ x: xL, y: yB }, { x: xR, y: yM }, th.unknown, sw, false),
        renderLine({ x: xL, y: yM }, { x: xR, y: yT }, th.unknown, sw, false)
      );
    } else if (spec.pathType === 'vshape') {
      els.push(
        renderLine({ x: xL, y: yB }, { x: cx, y: yT }, th.unknown, sw, false),
        renderLine({ x: cx, y: yT }, { x: xR, y: yB }, th.unknown, sw, false)
      );
    }
    if (spec.showCornerLabels) {
      els.push(
        renderMathText('B', xL - 10, yT, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('B', xR + 10, yT, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('A', xL - 10, yB, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('A', xR + 10, yB, { fontSize: 14, italic: true, fill: th.pointText })
      );
    }
    if (spec.widthLabel) { // 치수선은 가로 전체(아래 원 뒤로 지남), 글자는 원이 없는 쪽 가운데 (11/28 Flash 2차)
      const lx = botCx > cx ? (xL + botCx - cr) / 2 : (botCx + cr + xR) / 2, ly = yB + 18;
      expandBounds(bounds, lx, ly, 14);
      els.splice(1, 0, `<path d="M ${fmt(xL)} ${fmt(yB)} Q ${fmt(xL + 6)} ${fmt(ly)} ${fmt(xL + 22)} ${fmt(ly)} L ${fmt(xR - 22)} ${fmt(ly)} Q ${fmt(xR - 6)} ${fmt(ly)} ${fmt(xR)} ${fmt(yB)}" fill="none" stroke="${th.outline}" stroke-width="0.9" stroke-dasharray="4,3" />`);
      els.push(
        `<rect x="${fmt(lx - 24)}" y="${fmt(ly - 8)}" width="48" height="16" fill="#FFFFFF" />`,
        renderMathText(spec.widthLabel, lx, ly, { fontSize: 13, fill: th.pointText }));
    }
    if (spec.heightLabel) els.push(renderCurvedDim({ x: xR, y: yT }, { x: xR, y: yB }, spec.heightLabel, -14, -12, bounds, th));
  } else if (solid === 'cone') {
    const R = spec.slantPx || 82;
    const angleDeg = spec.angle || 120;
    const half = rad(angleDeg / 2);
    const O = { x: cx, y: cy - 30 };
    const A = { x: O.x + R * Math.cos(Math.PI / 2 + half), y: O.y + R * Math.sin(Math.PI / 2 + half) };
    const B = { x: O.x + R * Math.cos(Math.PI / 2 - half), y: O.y + R * Math.sin(Math.PI / 2 - half) };
    const rSmall = spec.baseRadiusPx || 24;
    const C = { x: O.x, y: O.y + R + rSmall };
    [O, A, B, { x: C.x, y: C.y + rSmall }].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    els.push(
      `<path d="M ${fmt(O.x)} ${fmt(O.y)} L ${fmt(A.x)} ${fmt(A.y)} A ${fmt(R)} ${fmt(R)} 0 ${angleDeg > 180 ? 1 : 0} 0 ${fmt(B.x)} ${fmt(B.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      `<circle cx="${fmt(C.x)}" cy="${fmt(C.y)}" r="${fmt(rSmall)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
    if (spec.angleLabel) {
      els.push(renderAngleArc(O, A, B, { label: spec.angleLabel, radius: 18, labelDistance: 30 }, bounds, th));
    }
    if (spec.slantLabel) {
      els.push(renderCurvedDim(O, B, spec.slantLabel, -14, -12, bounds, th));
    }
    if (spec.baseRadiusLabel) {
      els.push(
        `<circle cx="${fmt(C.x)}" cy="${fmt(C.y)}" r="2.2" fill="${th.pointText}" />`,
        renderLine(C, { x: C.x + rSmall, y: C.y }, th.outline, 1.3, false),
        renderCurvedDim(C, { x: C.x + rSmall, y: C.y }, spec.baseRadiusLabel, 12, 12, bounds, th)
      );
    }
  } else if (solid === 'frustum') {
    const rIn = spec.innerSlantPx || 66;
    const rOut = spec.outerSlantPx || 114;
    const angleDeg = spec.angle || 135;
    const half = rad(angleDeg / 2);
    const O = { x: cx, y: cy - 35 };
    const aL = Math.PI / 2 + half;
    const aR = Math.PI / 2 - half;
    const A = { x: O.x + rIn * Math.cos(aL), y: O.y + rIn * Math.sin(aL) };
    const D = { x: O.x + rIn * Math.cos(aR), y: O.y + rIn * Math.sin(aR) };
    const B = { x: O.x + rOut * Math.cos(aL), y: O.y + rOut * Math.sin(aL) };
    const C = { x: O.x + rOut * Math.cos(aR), y: O.y + rOut * Math.sin(aR) };
    const rTop = spec.topCirclePx || 19;
    const rBot = spec.botCirclePx || 32;
    const cTop = { x: O.x, y: O.y + rIn - rTop };
    const cBot = { x: O.x, y: O.y + rOut + rBot };
    [O, B, C, { x: cBot.x, y: cBot.y + rBot }].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    els.push(
      `<path d="M ${fmt(A.x)} ${fmt(A.y)} L ${fmt(B.x)} ${fmt(B.y)} A ${fmt(rOut)} ${fmt(rOut)} 0 0 0 ${fmt(C.x)} ${fmt(C.y)} L ${fmt(D.x)} ${fmt(D.y)} A ${fmt(rIn)} ${fmt(rIn)} 0 0 1 ${fmt(A.x)} ${fmt(A.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      `<circle cx="${fmt(cTop.x)}" cy="${fmt(cTop.y)}" r="${fmt(rTop)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(cBot.x)}" cy="${fmt(cBot.y)}" r="${fmt(rBot)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderLine(O, A, th.outline, 1.3, true),
      renderLine(O, D, th.outline, 1.3, true)
    );
    if (spec.angleLabel) {
      els.push(renderAngleArc(O, A, D, { label: spec.angleLabel, radius: 10, labelDistance: 20 }, bounds, th));
    }
    if (spec.innerSlantLabel) {
      els.push(renderCurvedDim(O, D, spec.innerSlantLabel, -12, -12, bounds, th));
    }
    if (spec.outerSlantLabel) {
      els.push(renderCurvedDim(D, C, spec.outerSlantLabel, -12, -12, bounds, th));
    }
    if (spec.topRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cTop.x)}" cy="${fmt(cTop.y)}" r="2" fill="${th.pointText}" />`,
        renderLine(cTop, { x: cTop.x + rTop, y: cTop.y }, th.outline, 1.3, true),
        renderMathText(spec.topRadiusLabel, cTop.x + rTop * 0.45, cTop.y - 7, { fontSize: 14, fill: th.classifyLabel(spec.topRadiusLabel) })
      );
    }
    if (spec.botRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cBot.x)}" cy="${fmt(cBot.y)}" r="2" fill="${th.pointText}" />`,
        renderLine(cBot, { x: cBot.x + rBot, y: cBot.y }, th.outline, 1.3, false),
        renderMathText(spec.botRadiusLabel, cBot.x + rBot * 0.5, cBot.y + 12, { fontSize: 14, fill: th.classifyLabel(spec.botRadiusLabel) })
      );
    }
    if (spec.showCornerLabels) {
      els.push(
        renderMathText('A', A.x - 10, A.y - 8, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('B', B.x - 10, B.y + 10, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('C', C.x + 10, C.y + 10, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('D', D.x + 10, D.y - 8, { fontSize: 14, italic: true, fill: th.pointText })
      );
    }
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 5. 단면 / 투상도 도구 (원뿔 절단선, 단면 모양, 위/앞에서 본 모양 투상도)
 */
function drawCrossSection(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];
  const mode = spec.mode || 'sectionShape';
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);

  if (mode === 'sectionShape') {
    const shape = spec.shape || 'circle';
    if (shape === 'circle') {
      const r = spec.radius || 46;
      expandBounds(bounds, cx - r, cy - r, 10);
      expandBounds(bounds, cx + r, cy + r, 10);
      els.push(`<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`);
      if (spec.radiusLabel) {
        els.push(
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.4" fill="${th.pointText}" />`,
          renderLine({ x: cx, y: cy }, { x: cx + r, y: cy }, th.outline, 1.5, false),
          renderCurvedDim({ x: cx, y: cy }, { x: cx + r, y: cy }, spec.radiusLabel, 13, 12, bounds, th)
        );
      }
    } else if (shape === 'annulus') {
      const rOut = spec.outerRadius || 48;
      const rIn = spec.innerRadius || 20;
      expandBounds(bounds, cx - rOut, cy - rOut, 10);
      expandBounds(bounds, cx + rOut, cy + rOut, 10);
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(rOut)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
        `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(rIn)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`
      );
    } else if (shape === 'ellipse') {
      const rx = spec.rx || 52;
      const ry = spec.ry || 26;
      expandBounds(bounds, cx - rx, cy - ry, 10);
      expandBounds(bounds, cx + rx, cy + ry, 10);
      els.push(`<ellipse cx="${fmt(cx)}" cy="${fmt(cy)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" transform="rotate(${spec.rotate || -22} ${fmt(cx)} ${fmt(cy)})" />`);
    } else if (shape === 'rectangle' || shape === 'square') {
      const w = spec.width || 80;
      const h = spec.height || (shape === 'square' ? 80 : 60);
      const x0 = cx - w / 2;
      const y0 = cy - h / 2;
      const TL = { x: x0, y: y0 };
      const TR = { x: x0 + w, y: y0 };
      const BR = { x: x0 + w, y: y0 + h };
      const BL = { x: x0, y: y0 + h };
      [TL, BR].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
      els.push(
        `<rect x="${fmt(x0)}" y="${fmt(y0)}" width="${fmt(w)}" height="${fmt(h)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
        renderRightAngle(TL, TR, BL, 8, th.rightAngle),
        renderRightAngle(TR, TL, BR, 8, th.rightAngle),
        renderRightAngle(BL, TL, BR, 8, th.rightAngle),
        renderRightAngle(BR, TR, BL, 8, th.rightAngle)
      );
      if (spec.widthLabel) els.push(renderCurvedDim(BL, BR, spec.widthLabel, 14, 12, bounds, th));
      if (spec.heightLabel) els.push(renderCurvedDim(TR, BR, spec.heightLabel, -16, -14, bounds, th));
    } else if (shape === 'trapezoidWithHole') {
      const wTop = 34;
      const wBot = 92;
      const h = 76;
      const g = 14;
      expandBounds(bounds, cx - wBot / 2, cy - h / 2, 10);
      expandBounds(bounds, cx + wBot / 2, cy + h / 2, 10);
      els.push(
        renderPolygonShape([{ x: cx - wTop / 2, y: cy - h / 2 }, { x: cx - g / 2, y: cy - h / 2 }, { x: cx - g / 2, y: cy + h / 2 }, { x: cx - wBot / 2, y: cy + h / 2 }], shadeFill, th.outline, sw, false),
        renderPolygonShape([{ x: cx + g / 2, y: cy - h / 2 }, { x: cx + wTop / 2, y: cy - h / 2 }, { x: cx + wBot / 2, y: cy + h / 2 }, { x: cx + g / 2, y: cy + h / 2 }], shadeFill, th.outline, sw, false),
        renderLine({ x: cx - g / 2, y: cy - h / 2 }, { x: cx + g / 2, y: cy - h / 2 }, th.outline, 1.3, true),
        renderLine({ x: cx - g / 2, y: cy + h / 2 }, { x: cx + g / 2, y: cy + h / 2 }, th.outline, 1.3, true)
      );
    } else if (shape === 'arch') {
      const w = spec.width || 72;
      const h = spec.height || 66;
      expandBounds(bounds, cx - w / 2, cy - h / 2, 10);
      expandBounds(bounds, cx + w / 2, cy + h / 2, 10);
      els.push(
        `<path d="M ${fmt(cx - w / 2)} ${fmt(cy + h / 2)} Q ${fmt(cx)} ${fmt(cy - h * 1.1)} ${fmt(cx + w / 2)} ${fmt(cy + h / 2)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`
      );
    } else if (shape === 'hourglass') {
      const w = 70;
      const h = 84;
      expandBounds(bounds, cx - w / 2, cy - h / 2, 10);
      expandBounds(bounds, cx + w / 2, cy + h / 2, 10);
      els.push(
        renderPolygonShape([
          { x: cx - w / 2, y: cy - h / 2 },
          { x: cx + w / 2, y: cy - h / 2 },
          { x: cx + 10, y: cy },
          { x: cx + w / 2, y: cy + h / 2 },
          { x: cx - w / 2, y: cy + h / 2 },
          { x: cx - 10, y: cy }
        ], shadeFill, th.outline, sw, false)
      );
    } else if (shape === 'triangle') {
      const b = spec.width || 84;
      const h = spec.height || 74;
      const T = { x: cx, y: cy - h / 2 };
      const BL = { x: cx - b / 2, y: cy + h / 2 };
      const BR = { x: cx + b / 2, y: cy + h / 2 };
      [T, BL, BR].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
      els.push(renderPolygonShape([T, BR, BL], shadeFill, th.outline, sw, false));
      if (spec.baseLabel) els.push(renderCurvedDim(BL, BR, spec.baseLabel, 14, 12, bounds, th));
      if (spec.heightLabel) {
        const H = { x: cx, y: cy + h / 2 };
        els.push(
          renderLine(T, H, th.outline, 1.3, true),
          renderRightAngle(H, T, BR, 8, th.rightAngle),
          renderCurvedDim(T, H, spec.heightLabel, -14, -12, bounds, th)
        );
      }
    } else if (shape === 'trapezoid') {
      const wt = spec.topWidth || 48;
      const wb = spec.botWidth || 88;
      const h = spec.height || 64;
      const TL = { x: cx - wt / 2, y: cy - h / 2 };
      const TR = { x: cx + wt / 2, y: cy - h / 2 };
      const BR = { x: cx + wb / 2, y: cy + h / 2 };
      const BL = { x: cx - wb / 2, y: cy + h / 2 };
      [TL, TR, BR, BL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
      els.push(renderPolygonShape([TL, TR, BR, BL], shadeFill, th.outline, sw, false));
      if (spec.topLabel) els.push(renderCurvedDim(TL, TR, spec.topLabel, -12, -12, bounds, th));
      if (spec.botLabel) els.push(renderCurvedDim(BL, BR, spec.botLabel, 14, 12, bounds, th));
      if (spec.heightLabel) {
        const H = { x: TL.x, y: BL.y };
        els.push(
          renderLine(TL, H, th.outline, 1.3, true),
          renderRightAngle(H, TL, BR, 8, th.rightAngle),
          renderCurvedDim(TL, H, spec.heightLabel, -14, -12, bounds, th)
        );
      }
    }
  } else if (mode === 'cutCone') {
    const rx = 56;
    const ry = 16;
    const h = 98;
    const apex = { x: cx, y: cy - h / 2 };
    const botY = cy + h / 2;
    expandBounds(bounds, cx - rx - 22, apex.y - 24, 10);
    expandBounds(bounds, cx + rx + 22, botY + ry + 18, 10);
    els.push(
      `<path d="M ${fmt(apex.x)} ${fmt(apex.y)} L ${fmt(cx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx - rx)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`,
      renderEllipseArc(cx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rx, ry, false, th.outline, sw, false),
      renderLine(apex, { x: cx - rx, y: botY }, th.outline, sw, false),
      renderLine(apex, { x: cx + rx, y: botY }, th.outline, sw, false),
      // 절단선들
      renderLine({ x: cx, y: apex.y - 16 }, { x: cx, y: botY + 24 }, th.outline, 1.5, false),
      renderLine({ x: cx + 28, y: apex.y - 16 }, { x: cx + 28, y: botY + 24 }, th.outline, 1.5, false),
      renderLine({ x: cx - rx - 16, y: cy - 6 }, { x: cx + rx + 16, y: cy - 6 }, th.outline, 1.5, false),
      renderLine({ x: cx - rx - 12, y: cy + 8 }, { x: cx + rx + 10, y: cy - 34 }, th.outline, 1.5, false),
      renderLine({ x: cx - rx + 6, y: botY + 18 }, { x: cx + rx + 14, y: cy - 18 }, th.outline, 1.5, false)
    );
  } else if (mode === 'orthographic') {
    // 위에서 본 모양 + 앞에서 본 모양 (No. 120)
    const w = spec.widthPx || 100;
    const d = spec.depthPx || 60;
    const h = spec.heightPx || 40;
    const cutR = spec.cutRadiusPx || 30;
    const x1 = cx - w - 18;
    const y1 = cy - d / 2;
    const x2 = cx + 18;
    const y2 = cy - h / 2;
    expandBounds(bounds, x1, y1, 14);
    expandBounds(bounds, x2 + w, y1 + d + 24, 14);

    // 위에서 본 모양 (반원 파인 직사각형)
    const notchL = x1 + (w - 2 * cutR) / 2;
    const notchR = notchL + 2 * cutR;
    els.push(
      `<path d="M ${fmt(x1)} ${fmt(y1)} L ${fmt(x1 + w)} ${fmt(y1)} L ${fmt(x1 + w)} ${fmt(y1 + d)} L ${fmt(notchR)} ${fmt(y1 + d)} A ${fmt(cutR)} ${fmt(cutR)} 0 0 0 ${fmt(notchL)} ${fmt(y1 + d)} L ${fmt(x1)} ${fmt(y1 + d)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      renderLine({ x: notchL, y: y1 + d }, { x: notchR, y: y1 + d }, th.outline, 1.3, true),
      // 앞에서 본 모양
      `<rect x="${fmt(x2)}" y="${fmt(y2)}" width="${fmt(w)}" height="${fmt(h)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
    if (spec.topLabel) els.push(renderCurvedDim({ x: x1, y: y1 }, { x: x1 + w, y: y1 }, spec.topLabel, -12, -12, bounds, th));
    if (spec.depthLabel) els.push(renderCurvedDim({ x: x1, y: y1 }, { x: x1, y: y1 + d }, spec.depthLabel, 14, 12, bounds, th));
    if (spec.shoulderLabel) {
      els.push(
        renderMathText(spec.shoulderLabel, (x1 + notchL) / 2, y1 + d - 10, { fontSize: 13, fill: th.classifyLabel(spec.shoulderLabel) }),
        renderMathText(spec.shoulderLabel, (notchR + x1 + w) / 2, y1 + d - 10, { fontSize: 13, fill: th.classifyLabel(spec.shoulderLabel) })
      );
    }
    if (spec.frontWidthLabel) els.push(renderCurvedDim({ x: x2, y: y2 }, { x: x2 + w, y: y2 }, spec.frontWidthLabel, -12, -12, bounds, th));
    if (spec.heightLabel) els.push(renderCurvedDim({ x: x2, y: y2 }, { x: x2, y: y2 + h }, spec.heightLabel, 14, 12, bounds, th));
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 6. 특수 복합 입체도형 도구
 */
function drawCompositeSolid(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];
  const preset = spec.preset || 'cubeWithHole';
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);

  if (preset === 'cubeWithHole') {
    const w = spec.width || 98;
    const d = spec.depth || 64;
    const h = spec.height || 54;
    const dx = 32;
    const dy = -22;
    const FTL = { x: cx - w / 2 - dx / 2, y: cy - h / 2 - dy / 2 };
    const FTR = { x: FTL.x + w, y: FTL.y };
    const FBR = { x: FTR.x, y: FTR.y + h };
    const FBL = { x: FTL.x, y: FTL.y + h };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    const BBL = { x: FBL.x + dx, y: FBL.y + dy };
    void d;
    [FBL, FBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    if (shadeFill !== 'none') {
      els.push(
        renderPolygonShape([FTL, FTR, FBR, FBL], shadeFill, 'none', 0, false),
        renderPolygonShape([FTL, BTL, BTR, FTR], shadeFill, 'none', 0, false),
        renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, 'none', 0, false)
      );
    }
    const topC = { x: (FTL.x + BTR.x) / 2, y: (FTL.y + BTR.y) / 2 };
    const botC = { x: topC.x, y: topC.y + h };
    const rx = spec.holeRadius || 16;
    const ry = Math.round(rx * 0.42);
    els.push(
      renderLine(BTL, BBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, FBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, BBR, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderPolygonShape([FTL, FTR, FBR, FBL], 'none', th.outline, sw, false),
      renderLine(FTL, BTL, th.outline, sw, false),
      renderLine(FTR, BTR, th.outline, sw, false),
      renderLine(FBR, BBR, th.outline, sw, false),
      renderLine(BTL, BTR, th.outline, sw, false),
      renderLine(BTR, BBR, th.outline, sw, false),
      `<ellipse cx="${fmt(topC.x)}" cy="${fmt(topC.y)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<ellipse cx="${fmt(botC.x)}" cy="${fmt(botC.y)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="none" stroke="${th.outline}" stroke-width="${HIDDEN_STROKE_WIDTH}" stroke-dasharray="4,4" />`,
      renderLine({ x: topC.x - rx, y: topC.y }, { x: botC.x - rx, y: botC.y }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: topC.x + rx, y: topC.y }, { x: botC.x + rx, y: botC.y }, th.outline, HIDDEN_STROKE_WIDTH, true)
    );
    if (spec.holeRadiusLabel) {
      els.push(
        `<circle cx="${fmt(topC.x)}" cy="${fmt(topC.y)}" r="2" fill="${th.pointText}" />`,
        renderLine(topC, { x: topC.x + rx, y: topC.y }, th.outline, 1.3, false),
        renderCurvedDim(topC, { x: topC.x - 16, y: topC.y - 26 }, spec.holeRadiusLabel, 0, -4, bounds, th)
      );
    }
    if (spec.widthLabel) els.push(renderCurvedDim(BTL, BTR, spec.widthLabel, -14, -12, bounds, th));
    if (spec.depthLabel) els.push(renderCurvedDim(FTL, BTL, spec.depthLabel, 14, 14, bounds, th));
    if (spec.heightLabel) els.push(renderCurvedDim(BTR, BBR, spec.heightLabel, -14, -12, bounds, th));
  } else if (preset === 'cubeWithSquareHoles') {
    const s = 92;
    const dx = 30;
    const dy = -22;
    const FTL = { x: cx - s / 2 - dx / 2, y: cy - s / 2 - dy / 2 };
    const FTR = { x: FTL.x + s, y: FTL.y };
    const FBR = { x: FTR.x, y: FTR.y + s };
    const FBL = { x: FTL.x, y: FTL.y + s };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    [FBL, FBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    els.push(
      renderPolygonShape([FTL, FTR, FBR, FBL], shadeFill, th.outline, sw, false),
      renderPolygonShape([FTL, BTL, BTR, FTR], shadeFill, th.outline, sw, false),
      renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, th.outline, sw, false)
    );
    // 앞면, 윗면, 옆면 정사각형 구멍
    const hs = 28;
    const fx = FTL.x + (s - hs) / 2;
    const fy = FTL.y + (s - hs) / 2;
    els.push(
      `<rect x="${fmt(fx)}" y="${fmt(fy)}" width="${fmt(hs)}" height="${fmt(hs)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderLine({ x: fx + hs * 0.4, y: fy }, { x: fx + hs * 0.4, y: fy + hs * 0.6 }, th.outline, 1.2, false),
      renderLine({ x: fx + hs * 0.4, y: fy + hs * 0.6 }, { x: fx + hs, y: fy + hs * 0.6 }, th.outline, 1.2, false),
      renderLine({ x: fx, y: fy + hs }, { x: fx + hs * 0.4, y: fy + hs * 0.6 }, th.outline, 1.2, false)
    );
    // 윗면 구멍
    const tC = { x: (FTL.x + BTR.x) / 2, y: (FTL.y + BTR.y) / 2 };
    const hw = 14;
    const hdx = 8;
    const hdy = -6;
    const tPts = [
      { x: tC.x - hw - hdx / 2, y: tC.y - hdy / 2 },
      { x: tC.x + hw - hdx / 2, y: tC.y - hdy / 2 },
      { x: tC.x + hw + hdx / 2, y: tC.y + hdy / 2 },
      { x: tC.x - hw + hdx / 2, y: tC.y + hdy / 2 }
    ];
    els.push(renderPolygonShape(tPts, '#FFFFFF', th.outline, sw, false));
    // 옆면 구멍
    const rC = { x: (FTR.x + BBR.x) / 2, y: (FTR.y + BBR.y) / 2 };
    const rPts = [
      { x: rC.x - hdx / 2, y: rC.y - 14 - hdy / 2 },
      { x: rC.x + hdx / 2, y: rC.y - 14 + hdy / 2 },
      { x: rC.x + hdx / 2, y: rC.y + 14 + hdy / 2 },
      { x: rC.x - hdx / 2, y: rC.y + 14 - hdy / 2 }
    ];
    els.push(renderPolygonShape(rPts, '#FFFFFF', th.outline, sw, false));

    if (spec.sideLabel) els.push(renderCurvedDim(BTR, BBR, spec.sideLabel, -16, -14, bounds, th));
    if (spec.holeLabel) {
      els.push(renderCurvedDim({ x: tPts[0].x, y: tPts[0].y }, { x: tPts[0].x - 16, y: tPts[0].y }, spec.holeLabel, -10, -10, bounds, th));
    }
  } else if (preset === 'cubeCornerCut') {
    const s = 92;
    const dx = 32;
    const dy = -24;
    const FTL = { x: cx - s / 2 - dx / 2, y: cy - s / 2 - dy / 2 };
    const FTR = { x: FTL.x + s, y: FTL.y };
    const FBR = { x: FTR.x, y: FTR.y + s };
    const FBL = { x: FTL.x, y: FTL.y + s };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    const BBL = { x: FBL.x + dx, y: FBL.y + dy };
    [FBL, FBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    const P1 = { x: FTL.x, y: FTL.y + 42 };
    const P2 = { x: FTL.x + 36, y: FTL.y };
    const P3 = { x: FTL.x + dx * 0.4, y: FTL.y + dy * 0.4 };

    els.push(
      renderPolygonShape([P1, P2, FTR, FBR, FBL], shadeFill, 'none', 0, false),
      renderPolygonShape([P2, P3, BTL, BTR, FTR], shadeFill, 'none', 0, false),
      renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, 'none', 0, false),
      renderPolygonShape([P1, P2, P3], th.isColor ? '#93c5fd' : '#E2E8F0', th.outline, sw, false),
      renderLine(BTL, BBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, FBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, BBR, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(P1, FTL, th.outline, 1.3, true),
      renderLine(P2, FTL, th.outline, 1.3, true),
      renderLine(P3, FTL, th.outline, 1.3, true),
      renderLine(P1, FBL, th.outline, sw, false),
      renderLine(FBL, FBR, th.outline, sw, false),
      renderLine(FBR, FTR, th.outline, sw, false),
      renderLine(FTR, P2, th.outline, sw, false),
      renderLine(P3, BTL, th.outline, sw, false),
      renderLine(BTL, BTR, th.outline, sw, false),
      renderLine(BTR, FTR, th.outline, sw, false),
      renderLine(BTR, BBR, th.outline, sw, false),
      renderLine(FBR, BBR, th.outline, sw, false)
    );
    if (spec.sideLabel) els.push(renderCurvedDim(FBL, FBR, spec.sideLabel, 14, 12, bounds, th));
    if (spec.cutXLabel) els.push(renderCurvedDim(FBL, P1, spec.cutXLabel, 14, 14, bounds, th));
    if (spec.cutYLabel) els.push(renderCurvedDim(P2, FTR, spec.cutYLabel, -12, -10, bounds, th));
    if (spec.cutZLabel) els.push(renderCurvedDim(P3, BTL, spec.cutZLabel, -10, -10, bounds, th));
  } else if (preset === 'cubeSectionBGD') {
    const s = 92;
    const dx = 32;
    const dy = -24;
    const B = { x: cx - s / 2 - dx / 2, y: cy - s / 2 - dy / 2 };
    const C = { x: B.x + s, y: B.y };
    const G = { x: C.x, y: C.y + s };
    const F = { x: B.x, y: B.y + s };
    const A = { x: B.x + dx, y: B.y + dy };
    const D = { x: C.x + dx, y: C.y + dy };
    const H = { x: G.x + dx, y: G.y + dy };
    const E = { x: F.x + dx, y: F.y + dy };
    [F, G, D, A].forEach((p) => expandBounds(bounds, p.x, p.y, 16));

    els.push(
      renderPolygonShape([B, G, D], shadeFill, th.outline, sw, false),
      renderLine(A, E, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(E, F, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(E, H, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(B, F, th.outline, sw, false),
      renderLine(F, G, th.outline, sw, false),
      renderLine(G, C, th.outline, sw, false),
      renderLine(B, C, th.outline, sw, false),
      renderLine(A, B, th.outline, sw, false),
      renderLine(A, D, th.outline, sw, false),
      renderLine(C, D, th.outline, sw, false),
      renderLine(D, H, th.outline, sw, false),
      renderLine(G, H, th.outline, sw, false),
      renderMathText('A', A.x - 10, A.y - 6, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('B', B.x - 12, B.y, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('C', C.x - 10, C.y + 12, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('D', D.x + 10, D.y - 6, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('E', E.x - 10, E.y, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('F', F.x - 12, F.y + 6, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('G', G.x + 4, G.y + 14, { fontSize: 14, italic: true, fill: th.pointText }),
      renderMathText('H', H.x + 12, H.y + 4, { fontSize: 14, italic: true, fill: th.pointText })
    );
  } else if (preset === 'cubeInnerPyramid') {
    const s = 92;
    const dx = 32;
    const dy = -24;
    const FTL = { x: cx - s / 2 - dx / 2, y: cy - s / 2 - dy / 2 };
    const FTR = { x: FTL.x + s, y: FTL.y };
    const FBR = { x: FTR.x, y: FTR.y + s };
    const FBL = { x: FTL.x, y: FTL.y + s };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    const BBL = { x: FBL.x + dx, y: FBL.y + dy };
    [FBL, FBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    const M1 = { x: (FTL.x + BTL.x) / 2, y: (FTL.y + BTL.y) / 2 };
    const M2 = { x: (FTL.x + FTR.x) / 2, y: (FTL.y + FTR.y) / 2 };
    const M3 = { x: (FTR.x + BTR.x) / 2, y: (FTR.y + BTR.y) / 2 };
    const M4 = { x: (BTL.x + BTR.x) / 2, y: (BTL.y + BTR.y) / 2 };
    const Apex = { x: (FBL.x + BBR.x) / 2, y: (FBL.y + BBR.y) / 2 };

    els.push(
      renderPolygonShape([M1, M2, M3, M4], shadeFill, th.outline, sw, false),
      renderPolygonShape([M1, M2, Apex], shadeFill, th.outline, sw, false),
      renderPolygonShape([M2, M3, Apex], th.isColor ? '#93c5fd' : '#CBD5E1', th.outline, sw, false),
      renderLine(M4, Apex, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BTL, BBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, FBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, BBR, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(FBL, BBR, th.outline, 1.2, true),
      renderLine(BBL, FBR, th.outline, 1.2, true),
      renderPolygonShape([FTL, FTR, FBR, FBL], 'none', th.outline, sw, false),
      renderLine(FTL, BTL, th.outline, sw, false),
      renderLine(FTR, BTR, th.outline, sw, false),
      renderLine(FBR, BBR, th.outline, sw, false),
      renderLine(BTL, BTR, th.outline, sw, false),
      renderLine(BTR, BBR, th.outline, sw, false)
    );
    if (spec.sideLabel) els.push(renderCurvedDim(BTL, BTR, spec.sideLabel, -14, -12, bounds, th));
  } else if (preset === 'tiltedCuboidWater') {
    const w = 96;
    const h = 84;
    const dx = 28;
    const dy = -18;
    const O = { x: cx - 35, y: cy + 45 };
    const P1 = { x: O.x + w * 0.94, y: O.y + 18 };
    const P2 = { x: O.x + dx, y: O.y + dy };
    const P3 = { x: P1.x + dx, y: P1.y + dy };
    const T0 = { x: O.x + 22, y: O.y - h };
    const T1 = { x: P1.x + 22, y: P1.y - h };
    const T2 = { x: P2.x + 22, y: P2.y - h };
    const T3 = { x: P3.x + 22, y: P3.y - h };
    const W1 = { x: P1.x + 7, y: P1.y - 26 };
    const W3 = { x: P3.x + 7, y: P3.y - 26 };
    [O, P1, P3, T0, T3].forEach((p) => expandBounds(bounds, p.x, p.y, 14));

    const waterFill = th.resolveFill('water', null);
    els.push(
      renderPolygonShape([O, P1, W1], waterFill, 'none', 0, false),
      renderPolygonShape([O, P1, P3, P2], waterFill, 'none', 0, false),
      renderPolygonShape([O, W1, W3, P2], th.isColor ? '#bfdbfe' : '#E2E8F0', 'none', 0, false),
      renderLine(O, P2, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(P2, T2, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(P2, P3, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(O, P3, th.outline, 1.3, true),
      renderLine(O, P1, th.outline, sw, false),
      renderLine(P1, P3, th.outline, sw, false),
      renderLine(O, T0, th.outline, sw, false),
      renderLine(P1, T1, th.outline, sw, false),
      renderLine(P3, T3, th.outline, sw, false),
      renderPolygonShape([T0, T1, T3, T2], 'none', th.outline, sw, false),
      renderLine(O, W1, th.outline, 1.6, false),
      renderLine(W1, W3, th.outline, 1.6, false),
      renderLine(W3, P2, th.outline, 1.4, true)
    );
    if (spec.lenLabel) els.push(renderCurvedDim(O, P1, spec.lenLabel, 12, 12, bounds, th));
    if (spec.depthLabel) els.push(renderCurvedDim(P1, P3, spec.depthLabel, 12, 12, bounds, th));
    if (spec.waterHeightLabel) els.push(renderCurvedDim(P3, W3, spec.waterHeightLabel, -14, -12, bounds, th));
  } else if (preset === 'houseRoof') {
    const w = 72;
    const h = 76;
    const dx = 28;
    const dy = -18;
    const FBL = { x: cx - w / 2 - dx / 2, y: cy + h / 2 + 12 };
    const FBR = { x: FBL.x + w, y: FBL.y };
    const FTR = { x: FBR.x, y: FBR.y - h };
    const FTL = { x: FBL.x, y: FBL.y - h };
    const BBL = { x: FBL.x + dx, y: FBL.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const Apex = { x: (FTL.x + BTR.x) / 2, y: BTL.y - 34 };
    [FBL, FBR, BBR, Apex].forEach((p) => expandBounds(bounds, p.x, p.y, 14));

    els.push(
      renderPolygonShape([FTL, FTR, FBR, FBL], shadeFill, 'none', 0, false),
      renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, 'none', 0, false),
      renderPolygonShape([Apex, FTL, FTR], shadeFill, 'none', 0, false),
      renderPolygonShape([Apex, FTR, BTR], shadeFill, 'none', 0, false),
      renderLine(BTL, BBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, FBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, BBR, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(Apex, BTL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderPolygonShape([FTL, FTR, FBR, FBL], 'none', th.outline, sw, false),
      renderLine(FTR, BTR, th.outline, sw, false),
      renderLine(FBR, BBR, th.outline, sw, false),
      renderLine(BTR, BBR, th.outline, sw, false),
      renderLine(Apex, FTL, th.outline, sw, false),
      renderLine(Apex, FTR, th.outline, sw, false),
      renderLine(Apex, BTR, th.outline, sw, false)
    );
    const foot = { x: (FTR.x + BTR.x) / 2, y: (FTR.y + BTR.y) / 2 };
    els.push(
      renderLine(Apex, foot, th.outline, 1.4, false),
      renderRightAngle(foot, Apex, BTR, 7, th.rightAngle)
    );
    if (spec.baseLabel) {
      els.push(
        renderCurvedDim(FBL, FBR, spec.baseLabel, 14, 12, bounds, th),
        renderCurvedDim(FBR, BBR, spec.baseLabel, 14, 12, bounds, th)
      );
    }
    if (spec.heightLabel) els.push(renderCurvedDim(BTR, BBR, spec.heightLabel, -16, -14, bounds, th));
    if (spec.slantLabel) els.push(renderCurvedDim(Apex, foot, spec.slantLabel, -16, -14, bounds, th));
  } else if (preset === 'boxWithCylinders') {
    const w = 112;
    const d = 44;
    const h = 46;
    const dx = 30;
    const dy = -20;
    const FTL = { x: cx - w / 2 - dx / 2, y: cy - h / 2 - dy / 2 };
    const FTR = { x: FTL.x + w, y: FTL.y };
    const FBR = { x: FTR.x, y: FTR.y + h };
    const FBL = { x: FTL.x, y: FTL.y + h };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    void d;
    [FBL, FBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));

    const c1Top = { x: FTL.x + w * 0.25 + dx * 0.5, y: FTL.y + dy * 0.5 };
    const c2Top = { x: FTL.x + w * 0.75 + dx * 0.5, y: FTL.y + dy * 0.5 };
    const rx = w * 0.24;
    const ry = 10;
    els.push(
      renderPolygonShape([FTL, FTR, FBR, FBL], shadeFill, th.outline, sw, false),
      renderPolygonShape([FTL, BTL, BTR, FTR], shadeFill, th.outline, sw, false),
      renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, th.outline, sw, false),
      `<ellipse cx="${fmt(c1Top.x)}" cy="${fmt(c1Top.y)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<ellipse cx="${fmt(c2Top.x)}" cy="${fmt(c2Top.y)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(c1Top.x, c1Top.y + h, rx, ry, false, th.outline, 1.3, true),
      renderEllipseArc(c2Top.x, c2Top.y + h, rx, ry, false, th.outline, 1.3, true)
    );
  } else if (preset === 'roller') {
    const rx = 18;
    const ry = 26;
    const len = 84;
    const xL = cx - len / 2;
    const xR = cx + len / 2;
    const yC = cy + 28;
    expandBounds(bounds, xL - rx, cy - 60, 14);
    expandBounds(bounds, xR + 28, yC + ry, 14);
    els.push(
      `<rect x="${fmt(xL)}" y="${fmt(cy - 52)}" width="${fmt(len)}" height="72" fill="${shadeFill}" stroke="none" />`,
      `<ellipse cx="${fmt(xL)}" cy="${fmt(yC)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderLine({ x: xL, y: yC - ry }, { x: xR, y: yC - ry }, th.outline, sw, false),
      renderLine({ x: xL, y: yC + ry }, { x: xR, y: yC + ry }, th.outline, sw, false),
      `<path d="M ${fmt(xR)} ${fmt(yC - ry)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(xR)} ${fmt(yC + ry)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<polyline points="${fmt(xR + rx)},${fmt(yC)} ${fmt(xR + rx + 14)},${fmt(yC)} ${fmt(xR + rx + 14)},${fmt(yC + 38)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`
    );
    if (spec.radiusLabel) {
      els.push(
        `<circle cx="${fmt(xL)}" cy="${fmt(yC)}" r="2.2" fill="${th.pointText}" />`,
        renderLine({ x: xL, y: yC }, { x: xL, y: yC - ry }, th.outline, 1.4, false),
        renderCurvedDim({ x: xL, y: yC }, { x: xL, y: yC - ry }, spec.radiusLabel, -14, -12, bounds, th)
      );
    }
    if (spec.lengthLabel) {
      els.push(renderCurvedDim({ x: xL, y: yC + ry }, { x: xR, y: yC + ry }, spec.lengthLabel, 14, 12, bounds, th));
    }
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 7. 범용 입체 씬 렌더러
 */
function drawSolidScene(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const pointMap = Object.assign({}, spec.points || {});
  const bounds = createBounds();
  const els = [];

  Object.keys(pointMap).forEach((k) => {
    expandBounds(bounds, pointMap[k].x, pointMap[k].y, 6);
  });

  const pt = (p) => (typeof p === 'string' ? pointMap[p] : p);

  (spec.polygons || []).forEach((poly) => {
    const pts = poly.points.map(pt);
    pts.forEach((p) => expandBounds(bounds, p.x, p.y, 6));
    els.push(renderPolygonShape(pts, th.resolveFill(poly.shade, poly.fill), poly.noStroke ? 'none' : th.outline, poly.strokeWidth || sw, poly.dashed));
  });

  (spec.paths || []).forEach((pa) => {
    els.push(`<path d="${pa.d}" fill="${th.resolveFill(pa.shade, pa.fill)}" stroke="${pa.noStroke ? 'none' : (pa.stroke || th.outline)}" stroke-width="${pa.strokeWidth || sw}" stroke-linejoin="round"${pa.dashed ? ' stroke-dasharray="4,4"' : ''} />`);
  });

  (spec.circles || []).forEach((ci) => {
    const c = pt(ci.center || { x: ci.cx, y: ci.cy });
    expandBounds(bounds, c.x - ci.r, c.y - ci.r, 6);
    expandBounds(bounds, c.x + ci.r, c.y + ci.r, 6);
    els.push(`<circle cx="${fmt(c.x)}" cy="${fmt(c.y)}" r="${fmt(ci.r)}" fill="${th.resolveFill(ci.shade, ci.fill)}" stroke="${ci.noStroke ? 'none' : th.outline}" stroke-width="${ci.strokeWidth || sw}"${ci.dashed ? ' stroke-dasharray="4,4"' : ''} />`);
  });

  (spec.ellipses || []).forEach((el) => {
    const c = pt(el.center || { x: el.cx, y: el.cy });
    expandBounds(bounds, c.x - el.rx, c.y - el.ry, 6);
    expandBounds(bounds, c.x + el.rx, c.y + el.ry, 6);
    els.push(`<ellipse cx="${fmt(c.x)}" cy="${fmt(c.y)}" rx="${fmt(el.rx)}" ry="${fmt(el.ry)}" fill="${th.resolveFill(el.shade, el.fill)}" stroke="${th.outline}" stroke-width="${el.strokeWidth || sw}"${el.dashed ? ' stroke-dasharray="4,4"' : ''} />`);
  });

  (spec.arcs || []).forEach((ar) => {
    const c = pt(ar.center || { x: ar.cx, y: ar.cy });
    expandBounds(bounds, c.x - ar.rx, c.y - ar.ry, 6);
    expandBounds(bounds, c.x + ar.rx, c.y + ar.ry, 6);
    els.push(renderEllipseArc(c.x, c.y, ar.rx, ar.ry, Boolean(ar.topHalf), th.outline, ar.strokeWidth || (ar.dashed ? HIDDEN_STROKE_WIDTH : sw), Boolean(ar.dashed)));
  });

  (spec.lines || []).forEach((ln) => {
    const p1 = pt(ln.from);
    const p2 = pt(ln.to);
    expandBounds(bounds, p1.x, p1.y, 6);
    expandBounds(bounds, p2.x, p2.y, 6);
    els.push(renderLine(p1, p2, ln.color || th.outline, ln.strokeWidth || (ln.dashed ? HIDDEN_STROKE_WIDTH : sw), ln.dashed));
    if (ln.ticks) els.push(renderTicks(p1, p2, ln.ticks, th.getGroupColor(`ticks-${ln.ticks}`)));
    if (ln.parallel) els.push(renderParallelMarks(p1, p2, ln.parallel, ln.parallelReverse, th.getGroupColor(`parallel-${ln.parallel}`)));
  });

  (spec.angles || []).forEach((ag) => {
    els.push(renderAngleArc(pt(ag.vertex), pt(ag.from), pt(ag.to), ag, bounds, th));
  });

  (spec.rightAngles || []).forEach((ra) => {
    els.push(renderRightAngle(pt(ra.vertex), pt(ra.from), pt(ra.to), ra.size || 8, th.rightAngle));
  });

  (spec.dimensions || []).forEach((dm) => {
    els.push(renderCurvedDim(pt(dm.from), pt(dm.to), dm.label, dm.curveOffset, dm.labelOffset, bounds, th, dm));
  });

  (spec.labels || []).forEach((lb) => {
    const p = pt(lb.point || lb);
    const lx = p.x + (lb.dx || 0);
    const ly = p.y + (lb.dy || 0);
    expandBounds(bounds, lx, ly, 12);
    els.push(renderMathText(lb.text || lb.point, lx, ly, { fontSize: lb.fontSize || 15, italic: true, fill: th.pointText }));
  });

  (spec.texts || []).forEach((t) => {
    expandBounds(bounds, t.x, t.y, 12);
    els.push(renderMathText(t.text, t.x, t.y, { fontSize: t.fontSize || 14, fill: t.fill || th.classifyLabel(t.text) }));
  });

  return wrapSvg(els, bounds, spec);
}

// 그림은 크게, 글자는 작게: 도형을 1.6배로 키우고 글자 크기는 0.65배로 줄인다 (선 굵기는 덜 굵어지게)
function enlargeFigure(svg) {
  const k = 1.6, tk = 0.6, lk = 0.75;
  const n = (v) => String(Math.round(v * 100) / 100);
  return svg
    .replace(/(<svg [^>]*?width=")([\d.]+)(" height=")([\d.]+)"/, (m, a, w, b, h) => a + n(w * k) + b + n(h * k) + '"')
    .replace(/font-size="([\d.]+)"/g, (m, v) => `font-size="${n(v * tk)}"`)
    .replace(/stroke-width="([\d.]+)"/g, (m, v) => `stroke-width="${n(v * lk)}"`);
}

function renderFigure(toolName, data) {
  const map = {
    drawPolyhedron,
    drawRevolutionSolid,
    drawRotationProfile,
    drawNet,
    drawCrossSection,
    drawCompositeSolid,
    drawSolidScene
  };
  if (!map[toolName]) {
    throw new Error(`존재하지 않는 입체도형 그림 도구입니다: "${toolName}"`);
  }
  return enlargeFigure(map[toolName](data));
}

if (typeof module !== "undefined") if (typeof module !== "undefined") if (typeof module !== "undefined") module.exports = {
  drawPolyhedron,
  drawRevolutionSolid,
  drawRotationProfile,
  drawNet,
  drawCrossSection,
  drawCompositeSolid,
  drawSolidScene,
  renderFigure
};


function escP22(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function ccwP22(ax, ay, bx, by, cx, cy) {
  return (cy - ay) * (bx - ax) - (by - ay) * (cx - ax);
}

function segIntersectP22(x1, y1, x2, y2, x3, y3, x4, y4) {
  const d1 = ccwP22(x3, y3, x4, y4, x1, y1);
  const d2 = ccwP22(x3, y3, x4, y4, x2, y2);
  const d3 = ccwP22(x1, y1, x2, y2, x3, y3);
  const d4 = ccwP22(x1, y1, x2, y2, x4, y4);
  if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) return true;
  const onSeg = (px, py, qx, qy, rx, ry) =>
    Math.min(px, rx) - 1e-6 <= qx && qx <= Math.max(px, rx) + 1e-6 &&
    Math.min(py, ry) - 1e-6 <= qy && qy <= Math.max(py, ry) + 1e-6;
  if (Math.abs(d1) < 1e-6 && onSeg(x3, y3, x1, y1, x4, y4)) return true;
  if (Math.abs(d2) < 1e-6 && onSeg(x3, y3, x2, y2, x4, y4)) return true;
  if (Math.abs(d3) < 1e-6 && onSeg(x1, y1, x3, y3, x2, y2)) return true;
  if (Math.abs(d4) < 1e-6 && onSeg(x1, y1, x4, y4, x2, y2)) return true;
  return false;
}

function boxHitsSegP22(box, s) {
  const [x1, y1, x2, y2] = s;
  if (x1 >= box.x1 && x1 <= box.x2 && y1 >= box.y1 && y1 <= box.y2) return true;
  if (x2 >= box.x1 && x2 <= box.x2 && y2 >= box.y1 && y2 <= box.y2) return true;
  if (segIntersectP22(x1, y1, x2, y2, box.x1, box.y1, box.x2, box.y1)) return true;
  if (segIntersectP22(x1, y1, x2, y2, box.x2, box.y1, box.x2, box.y2)) return true;
  if (segIntersectP22(x1, y1, x2, y2, box.x2, box.y2, box.x1, box.y2)) return true;
  if (segIntersectP22(x1, y1, x2, y2, box.x1, box.y2, box.x1, box.y1)) return true;
  return false;
}

function boxHitsAnySegP22(box, segs, pad) {
  const b = { x1: box.x1 - pad, y1: box.y1 - pad, x2: box.x2 + pad, y2: box.y2 + pad };
  for (let i = 0; i < segs.length; i++) {
    if (boxHitsSegP22(b, segs[i])) return true;
  }
  return false;
}

function boxOverlapsAnyP22(box, boxes) {
  for (let i = 0; i < boxes.length; i++) {
    const o = boxes[i];
    if (!(box.x2 <= o.x1 || o.x2 <= box.x1 || box.y2 <= o.y1 || o.y2 <= box.y1)) return true;
  }
  return false;
}

function estimateTextBoxP22(cx, cy, text) {
  const s = String(text);
  let w = 0;
  for (let i = 0; i < s.length; i++) {
    w += s.charCodeAt(i) > 127 ? 12 : 7.8;
  }
  w = Math.max(12, w + 4);
  const h = 14;
  return { x1: cx - w / 2, y1: cy - h / 2, x2: cx + w / 2, y2: cy + h / 2 };
}

function isItalicVarP22(text) {
  const s = String(text).trim();
  return /^[a-zA-Z]$/.test(s);
}


let drawParallelSceneP22 = function (input) {
    if (!input) throw new Error('Invalid input for drawParallelSceneP22');
    const resolvedPts = {};
    const lineDefs = {};

    const resolvePt = (ref) => {
      if (Array.isArray(ref)) return ref;
      if (typeof ref === 'string' && resolvedPts[ref]) return resolvedPts[ref];
      throw new Error('Unknown point: ' + ref);
    };

    for (const ln of (input.lines || [])) {
      const p1 = resolvePt(ln.p1);
      const rad = (ln.angle * Math.PI) / 180;
      const dx = Math.cos(rad), dy = Math.sin(rad);
      const [back, fwd] = ln.extend || [60, 60];
      lineDefs[ln.id] = { p: p1, dx, dy, back, fwd, label: ln.label, labelSide: ln.labelSide };
    }

    const rawPts = input.points || {};
    for (let pass = 0; pass < 4; pass++) {
      for (const k of Object.keys(rawPts)) {
        if (resolvedPts[k]) continue;
        const spec = rawPts[k];
        if (Array.isArray(spec)) {
          resolvedPts[k] = spec;
        } else if (spec.type === 'intersect') {
          const L1 = lineDefs[spec.l1], L2 = lineDefs[spec.l2];
          if (!L1 || !L2) throw new Error('Invalid line in intersect');
          const det = L1.dx * (-L2.dy) - L1.dy * (-L2.dx);
          if (Math.abs(det) < 1e-8) throw new Error('Parallel lines in intersect');
          const rx = L2.p[0] - L1.p[0], ry = L2.p[1] - L1.p[1];
          const t = (rx * (-L2.dy) - ry * (-L2.dx)) / det;
          resolvedPts[k] = [L1.p[0] + t * L1.dx, L1.p[1] + t * L1.dy];
        } else if (spec.type === 'polar') {
          if (typeof spec.from === 'string' && !resolvedPts[spec.from]) continue;
          const f = resolvePt(spec.from);
          const rad = (spec.angle * Math.PI) / 180;
          resolvedPts[k] = [f[0] + spec.dist * Math.cos(rad), f[1] + spec.dist * Math.sin(rad)];
        }
      }
    }

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    const expandBox = (x, y) => {
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
    };

    const mathLines = [];
    for (const id of Object.keys(lineDefs)) {
      const L = lineDefs[id];
      if (L.back === 0 && L.fwd === 0) continue;
      const p1 = [L.p[0] - L.back * L.dx, L.p[1] - L.back * L.dy];
      const p2 = [L.p[0] + L.fwd * L.dx, L.p[1] + L.fwd * L.dy];
      expandBox(p1[0], p1[1]); expandBox(p2[0], p2[1]);
      mathLines.push({ p1, p2, label: L.label, labelSide: L.labelSide, dx: L.dx, dy: L.dy, back: L.back, fwd: L.fwd });
    }
    const mathSegs = [];
    for (const sg of (input.segments || [])) {
      const p1 = resolvePt(sg.from), p2 = resolvePt(sg.to);
      expandBox(p1[0], p1[1]); expandBox(p2[0], p2[1]);
      mathSegs.push({ p1, p2, dashed: !!sg.dashed });
    }
    for (const pg of (input.polygons || [])) {
      for (const pt of pg.points) {
        const p = resolvePt(pt);
        expandBox(p[0], p[1]);
      }
    }
    for (const k of Object.keys(resolvedPts)) expandBox(resolvedPts[k][0], resolvedPts[k][1]);

    const span = Math.max(maxX - minX, maxY - minY, 1);
    const scale = 300 / span;
    const pad = 42;
    const toSvg = ([x, y]) => [pad + (x - minX) * scale, pad + (maxY - y) * scale];

    const parts = [];
    const svgSegs = [];

    for (const pg of (input.polygons || [])) {
      const ptsStr = pg.points.map((p) => toSvg(resolvePt(p)).map((v) => v.toFixed(2)).join(',')).join(' ');
      parts.push(`<polygon points="${ptsStr}" fill="${escP22(pg.fill || '#e6e6e6')}" stroke="none"/>`);
    }

    for (const ln of mathLines) {
      const s1 = toSvg(ln.p1), s2 = toSvg(ln.p2);
      parts.push(`<line x1="${s1[0].toFixed(2)}" y1="${s1[1].toFixed(2)}" x2="${s2[0].toFixed(2)}" y2="${s2[1].toFixed(2)}" stroke="#000000" stroke-width="1.7" stroke-linecap="round"/>`);
      svgSegs.push([s1[0], s1[1], s2[0], s2[1]]);
    }

    for (const sg of mathSegs) {
      const s1 = toSvg(sg.p1), s2 = toSvg(sg.p2);
      const dash = sg.dashed ? ' stroke-dasharray="5,4"' : '';
      parts.push(`<line x1="${s1[0].toFixed(2)}" y1="${s1[1].toFixed(2)}" x2="${s2[0].toFixed(2)}" y2="${s2[1].toFixed(2)}" stroke="#000000" stroke-width="1.7" stroke-linecap="round"${dash}/>`);
      svgSegs.push([s1[0], s1[1], s2[0], s2[1]]);
    }

    const placedBoxes = [];
    let bMinX = 0, bMinY = 0;
    let bMaxX = (maxX - minX) * scale + 2 * pad;
    let bMaxY = (maxY - minY) * scale + 2 * pad;
    const trackBox = (box) => {
      placedBoxes.push(box);
      bMinX = Math.min(bMinX, box.x1 - 4); bMinY = Math.min(bMinY, box.y1 - 4);
      bMaxX = Math.max(bMaxX, box.x2 + 4); bMaxY = Math.max(bMaxY, box.y2 + 4);
    };

    for (const ln of mathLines) {
      if (!ln.label) continue;
      const s1 = toSvg(ln.p1), s2 = toSvg(ln.p2);
      const ux = s2[0] - s1[0], uy = s2[1] - s1[1];
      const len = Math.hypot(ux, uy) || 1;
      const nx = ux / len, ny = uy / len;
      let anchorPt = s2, dirX = nx, dirY = ny;
      if (ln.labelSide === 'left' && ln.back > 0) {
        anchorPt = s1; dirX = -nx; dirY = -ny;
      }
      const lx = anchorPt[0] + dirX * 14;
      const ly = anchorPt[1] + dirY * 14;
      const box = estimateTextBoxP22(lx, ly, ln.label);
      trackBox(box);
      const it = isItalicVarP22(ln.label) ? ' font-style="italic"' : '';
      parts.push(`<text x="${lx.toFixed(2)}" y="${(ly + 5).toFixed(2)}" text-anchor="middle" font-family="serif"${it} font-size="14" fill="#000000">${escP22(ln.label)}</text>`);
    }

    for (const ang of (input.angles || [])) {
      const v = toSvg(resolvePt(ang.vertex));
      const r = ang.radius || 22;
      let a1 = ang.ray1, a2 = ang.ray2;
      let sweep = ((a2 - a1) % 360 + 360) % 360;
      if (sweep === 0) sweep = 360;
      const rad1 = (a1 * Math.PI) / 180;
      const rad2 = ((a1 + sweep) * Math.PI) / 180;
      const p1 = [v[0] + r * Math.cos(rad1), v[1] - r * Math.sin(rad1)];
      const p2 = [v[0] + r * Math.cos(rad2), v[1] - r * Math.sin(rad2)];
      const largeArc = sweep > 180 ? 1 : 0;
      parts.push(`<path d="M ${p1[0].toFixed(2)} ${p1[1].toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}" fill="none" stroke="#000000" stroke-width="1.2"/>`);

      if (ang.label) {
        const midDeg = a1 + sweep / 2;
        const midRad = (midDeg * Math.PI) / 180;
        let cx = v[0] + (r + 14) * Math.cos(midRad);
        let cy = v[1] - (r + 14) * Math.sin(midRad);
        let box = estimateTextBoxP22(cx, cy, ang.label);

        if (ang.dx !== undefined || ang.dy !== undefined) {
          cx += ang.dx || 0;
          cy += ang.dy || 0;
          box = estimateTextBoxP22(cx, cy, ang.label);
        } else {
          const distSteps = [r + 14, r + 20, r + 26, r + 32, r + 38, r + 46, r + 54];
          const angOffsets = [0, 6, -6, 12, -12, 18, -18];
          let found = false;
          for (const d of distSteps) {
            for (const ao of angOffsets) {
              const tr = ((midDeg + ao) * Math.PI) / 180;
              const tx = v[0] + d * Math.cos(tr);
              const ty = v[1] - d * Math.sin(tr);
              const tb = estimateTextBoxP22(tx, ty, ang.label);
              if (!boxHitsAnySegP22(tb, svgSegs, 3) && !boxOverlapsAnyP22(tb, placedBoxes)) {
                cx = tx; cy = ty; box = tb; found = true; break;
              }
            }
            if (found) break;
          }
        }
        trackBox(box);
        const it = isItalicVarP22(ang.label) ? ' font-style="italic"' : '';
        parts.push(`<text x="${cx.toFixed(2)}" y="${(cy + 5).toFixed(2)}" text-anchor="middle" font-family="serif"${it} font-size="14" fill="#000000">${escP22(ang.label)}</text>`);
      }
    }

    for (const pl of (input.pointLabels || [])) {
      const name = typeof pl === 'string' ? pl : pl.point;
      const text = typeof pl === 'string' ? pl : (pl.text || pl.point);
      const p = toSvg(resolvePt(name));
      const dx = typeof pl === 'object' && pl.dx ? pl.dx : 0;
      const dy = typeof pl === 'object' && pl.dy ? pl.dy : -12;
      let cx = p[0] + dx, cy = p[1] + dy;
      let box = estimateTextBoxP22(cx, cy, text);
      if (typeof pl === 'string' || (pl.dx === undefined && pl.dy === undefined)) {
        const dirs = [-90, 90, 180, 0, -135, -45, 135, 45];
        for (const deg of dirs) {
          const tr = (deg * Math.PI) / 180;
          const tx = p[0] + 15 * Math.cos(tr);
          const ty = p[1] + 15 * Math.sin(tr);
          const tb = estimateTextBoxP22(tx, ty, text);
          if (!boxHitsAnySegP22(tb, svgSegs, 2.5) && !boxOverlapsAnyP22(tb, placedBoxes)) {
            cx = tx; cy = ty; box = tb; break;
          }
        }
      }
      trackBox(box);
      const it = isItalicVarP22(text) ? ' font-style="italic"' : '';
      parts.push(`<text x="${cx.toFixed(2)}" y="${(cy + 5).toFixed(2)}" text-anchor="middle" font-family="serif"${it} font-size="14" fill="#000000">${escP22(text)}</text>`);
    }

    const vw = Math.round(bMaxX - bMinX);
    const vh = Math.round(bMaxY - bMinY);
    const bg = `<rect x="${bMinX.toFixed(2)}" y="${bMinY.toFixed(2)}" width="${vw}" height="${vh}" fill="#ffffff"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${vw}" height="${vh}" viewBox="${bMinX.toFixed(2)} ${bMinY.toFixed(2)} ${vw} ${vh}">${bg}${parts.join('')}</svg>`;
  };

const _rawDrawP22 = drawParallelSceneP22;
drawParallelSceneP22 = function(input) {
  if (input && Array.isArray(input.angles) && input.angles.length > 1) {
    const byVertex = {};
    const clonedAngles = input.angles.map(a => ({ ...a }));
    clonedAngles.forEach((a) => {
      const key = Array.isArray(a.vertex) ? a.vertex.join(',') : String(a.vertex);
      if (!byVertex[key]) byVertex[key] = [];
      byVertex[key].push(a);
    });
    for (const key of Object.keys(byVertex)) {
      const grp = byVertex[key];
      if (grp.length > 1) {
        const pattern = [18, 27, 21, 30];
        grp.forEach((a, i) => { a.radius = pattern[i % pattern.length]; });
      }
    }
    return _rawDrawP22({ ...input, angles: clonedAngles });
  }
  return _rawDrawP22(input);
};

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function fmtLin(a, b, v = 'x') {
  let s = '';
  if (a === 1) s = v;
  else if (a === -1) s = '-' + v;
  else if (a !== 0) s = a + v;
  if (b > 0) s += (s ? '+' : '') + b;
  else if (b < 0) s += String(b);
  return s || '0';
}
function fmtSigned(n) {
  return n >= 0 ? '+' + n : String(n);
}
function gcd(a, b) {
  a = Math.abs(a); b = Math.abs(b);
  while (b) { [a, b] = [b, a % b]; }
  return a || 1;
}
function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}
function fracTex(num, den) {
  if (den < 0) { num = -num; den = -den; }
  const g = gcd(num, den);
  num /= g; den /= g;
  if (den === 1) return String(num);
  const sign = num < 0 ? '-' : '';
  return `${sign}\\dfrac{${Math.abs(num)}}{${den}}`;
}
function rayDeg(P, Q) {
  return (Math.atan2(Q[1] - P[1], Q[0] - P[0]) * 180) / Math.PI;
}
const CIRCLED = ['①', '②', '③', '④', '⑤'];

function figTwoLinesOneTrans(angDeg, labels8, opts = {}) {
  const rad = (angDeg * Math.PI) / 180;
  const cx = 100, cy = 47.5;
  const lLabel = opts.lLabel !== undefined ? opts.lLabel : 'l';
  const mLabel = opts.mLabel !== undefined ? opts.mLabel : 'm';
  const nLabel = opts.nLabel !== undefined ? opts.nLabel : 'n';
  const lAng = opts.lAng || 0;
  const mAng = opts.mAng || 0;
  const angles = [];
  const addAng = (v, r1, r2, lbl) => {
    if (lbl) angles.push({ vertex: v, ray1: r1, ray2: r2, label: lbl, radius: 22 });
  };
  addAng('P', lAng, angDeg, labels8[0]);
  addAng('P', angDeg, 180 + lAng, labels8[1]);
  addAng('P', 180 + lAng, 180 + angDeg, labels8[2]);
  addAng('P', 180 + angDeg, 360 + lAng, labels8[3]);
  addAng('Q', mAng, angDeg, labels8[4]);
  addAng('Q', angDeg, 180 + mAng, labels8[5]);
  addAng('Q', 180 + mAng, 180 + angDeg, labels8[6]);
  addAng('Q', 180 + angDeg, 360 + mAng, labels8[7]);
  return drawParallelSceneP22({
    lines: [
      { id: 'l', p1: [0, 95], angle: lAng, extend: [15, 215], label: lLabel, labelSide: 'right' },
      { id: 'm', p1: [0, 0], angle: mAng, extend: [15, 215], label: mLabel, labelSide: 'right' },
      { id: 't', p1: [cx, cy], angle: angDeg, extend: [82, 82], label: nLabel, labelSide: 'right' }
    ],
    points: { P: { type: 'intersect', l1: 'l', l2: 't' }, Q: { type: 'intersect', l1: 'm', l2: 't' } },
    angles
  });
}

function figZigzag1(aDeg, bDeg, lblA, lblB, lblC, opts = {}) {
  const h1 = 48, h2 = 47;
  const xB = 120;
  const xA = xB - h1 / Math.tan((aDeg * Math.PI) / 180);
  const xC = xB - h2 / Math.tan((bDeg * Math.PI) / 180);
  const A = [xA, 95], B = [xB, 47], C = [xC, 0];
  const angles = [];
  if (lblA) angles.push({ vertex: 'A', ray1: rayDeg(A, B), ray2: 0, label: lblA, radius: 22 });
  if (lblC) angles.push({ vertex: 'C', ray1: 0, ray2: rayDeg(C, B), label: lblC, radius: 22 });
  if (lblB) angles.push({ vertex: 'B', ray1: rayDeg(B, A), ray2: 360 + rayDeg(B, C), label: lblB, radius: 20 });
  return drawParallelSceneP22({
    lines: [
      { id: 'l', p1: [0, 95], angle: 0, extend: [15, 215], label: 'l', labelSide: 'right' },
      { id: 'm', p1: [0, 0], angle: 0, extend: [15, 215], label: 'm', labelSide: 'right' }
    ],
    points: { A, B, C },
    segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }],
    angles
  });
}

function figZigzag2(aTop, aMid, aBot, lblA, lblB, lblC, lblD, opts = {}) {
  const B = [125, 70];
  const A = [B[0] - 35 / Math.tan((aTop * Math.PI) / 180), 105];
  const C = [B[0] - 35 / Math.tan((aMid * Math.PI) / 180), 35];
  const D = [C[0] + 35 / Math.tan((aBot * Math.PI) / 180), 0];
  const angles = [];
  if (lblA) {
    if (opts.aObt) angles.push({ vertex: 'A', ray1: 180, ray2: 360 + rayDeg(A, B), label: lblA, radius: 22 });
    else angles.push({ vertex: 'A', ray1: rayDeg(A, B), ray2: 0, label: lblA, radius: 22 });
  }
  if (lblB) angles.push({ vertex: 'B', ray1: rayDeg(B, A), ray2: 360 + rayDeg(B, C), label: lblB, radius: 20 });
  if (lblC) angles.push({ vertex: 'C', ray1: rayDeg(C, D), ray2: rayDeg(C, B), label: lblC, radius: 20 });
  if (lblD) angles.push({ vertex: 'D', ray1: rayDeg(D, C), ray2: 180, label: lblD, radius: 22 });
  return drawParallelSceneP22({
    lines: [
      { id: 'l', p1: [0, 105], angle: 0, extend: [15, 220], label: 'l', labelSide: 'right' },
      { id: 'm', p1: [0, 0], angle: 0, extend: [15, 220], label: 'm', labelSide: 'right' }
    ],
    points: { A, B, C, D },
    segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'D' }],
    angles
  });
}

function figNumberLine(minV, maxV, pts) {
  const W = 340, H = 74, pad = 28;
  const xOf = v => pad + ((v - minV) / (maxV - minV)) * (W - 2 * pad);
  let ticks = '';
  for (let v = minV; v <= maxV; v++) {
    const x = xOf(v).toFixed(1);
    ticks += `<line x1="${x}" y1="32" x2="${x}" y2="42" stroke="#111" stroke-width="1.3"/>`;
    ticks += `<text x="${x}" y="58" text-anchor="middle" font-family="Times New Roman,serif" font-size="13" fill="#111">${v}</text>`;
  }
  let dots = '';
  (pts || []).forEach(p => {
    const x = xOf(p.val).toFixed(1);
    dots += `<circle cx="${x}" cy="37" r="4" fill="${p.open ? '#fff' : '#111'}" stroke="#111" stroke-width="1.5"/>`;
    if (p.label) dots += `<text x="${x}" y="22" text-anchor="middle" font-family="Times New Roman,serif" font-style="italic" font-size="14" fill="#111">${p.label}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/><line x1="12" y1="37" x2="${W-12}" y2="37" stroke="#111" stroke-width="1.6"/><polygon points="8,37 16,33 16,41" fill="#111"/><polygon points="${W-8},37 ${W-16},33 ${W-16},41" fill="#111"/>${ticks}${dots}</svg>`;
}

function figCoordPlane(range, items) {
  const W = 250, H = 250, pad = 24;
  const mapX = x => pad + ((x + range) / (2 * range)) * (W - 2 * pad);
  const mapY = y => H - pad - ((y + range) / (2 * range)) * (H - 2 * pad);
  let g = '';
  for (let i = -range; i <= range; i++) {
    const px = mapX(i).toFixed(1), py = mapY(i).toFixed(1);
    g += `<line x1="${px}" y1="${pad}" x2="${px}" y2="${H-pad}" stroke="#e2e8f0" stroke-width="1"/>`;
    g += `<line x1="${pad}" y1="${py}" x2="${W-pad}" y2="${py}" stroke="#e2e8f0" stroke-width="1"/>`;
  }
  const ox = mapX(0).toFixed(1), oy = mapY(0).toFixed(1);
  g += `<line x1="${pad-8}" y1="${oy}" x2="${W-pad+8}" y2="${oy}" stroke="#111" stroke-width="1.6"/>`;
  g += `<line x1="${ox}" y1="${H-pad+8}" x2="${ox}" y2="${pad-8}" stroke="#111" stroke-width="1.6"/>`;
  g += `<text x="${W-pad+12}" y="${oy+4}" font-family="Times New Roman,serif" font-style="italic" font-size="13">x</text>`;
  g += `<text x="${ox+4}" y="${pad-10}" font-family="Times New Roman,serif" font-style="italic" font-size="13">y</text>`;
  g += `<text x="${ox-9}" y="${oy+13}" font-family="Times New Roman,serif" font-size="12">O</text>`;
  (items || []).forEach(it => {
    if (it.type === 'point') {
      const px = mapX(it.x).toFixed(1), py = mapY(it.y).toFixed(1);
      g += `<circle cx="${px}" cy="${py}" r="4" fill="#111"/>`;
      if (it.label) g += `<text x="${Number(px)+7}" y="${Number(py)-6}" font-family="Times New Roman,serif" font-style="italic" font-size="13">${it.label}</text>`;
    } else if (it.type === 'line') {
      const x1 = -range, x2 = range;
      g += `<line x1="${mapX(x1).toFixed(1)}" y1="${mapY(it.a * x1).toFixed(1)}" x2="${mapX(x2).toFixed(1)}" y2="${mapY(it.a * x2).toFixed(1)}" stroke="#2563eb" stroke-width="2"/>`;
    } else if (it.type === 'poly') {
      const pts = it.pts.map(p => `${mapX(p[0]).toFixed(1)},${mapY(p[1]).toFixed(1)}`).join(' ');
      g += `<polygon points="${pts}" fill="rgba(37,99,235,0.12)" stroke="#111" stroke-width="1.6"/>`;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${g}</svg>`;
}

function figHistogram(bins, counts, title) {
  const W = 330, H = 200, ox = 44, oy = 165, cw = 42, maxC = Math.max(...counts, 5) + 2;
  const sy = 130 / maxC;
  let s = `<line x1="${ox}" y1="${oy}" x2="${ox + bins.length * cw + 14}" y2="${oy}" stroke="#111" stroke-width="1.6"/>`;
  s += `<line x1="${ox}" y1="${oy}" x2="${ox}" y2="20" stroke="#111" stroke-width="1.6"/>`;
  counts.forEach((c, i) => {
    const x = ox + i * cw, h = c * sy, y = oy - h;
    s += `<rect x="${x}" y="${y.toFixed(1)}" width="${cw}" height="${h.toFixed(1)}" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.4"/>`;
    s += `<text x="${x + cw/2}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="11" fill="#111">${c}</text>`;
  });
  bins.forEach((b, i) => {
    s += `<text x="${ox + i * cw + cw/2}" y="${oy + 16}" text-anchor="middle" font-size="11" fill="#111">${b}</text>`;
  });
  if (title) s += `<text x="${W/2}" y="14" text-anchor="middle" font-size="12" font-weight="bold" fill="#111">${title}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${s}</svg>`;
}

// Dynamic SVG & Problem Helpers for 72-04-01 & 72-04-02
function svgWrap(W, H, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="'Times New Roman', serif"><rect width="${W}" height="${H}" fill="#fff"/>${body}</svg>`;
}

function svgText(x, y, txt, opts = {}) {
  const anchor = opts.anchor || 'middle';
  const size = opts.size || 13;
  const italic = opts.italic ? ' font-style="italic"' : '';
  const weight = opts.bold ? ' font-weight="bold"' : '';
  const fill = opts.fill || '#111';
  return `<text x="${Number(x).toFixed(1)}" y="${Number(y).toFixed(1)}" text-anchor="${anchor}" font-size="${size}"${italic}${weight} fill="${fill}">${txt}</text>`;
}





const PT_EXTRA = (function() {
  const module = { exports: {} };
  const exports = module.exports;
  function require(p) {
    if (p && p.indexOf('figstyle') >= 0 && typeof FIGSTYLE !== 'undefined') return FIGSTYLE;
    return {};
  }
// ===== NEW_TOOLS ===== p72_04_new3.js
;(function(){const box={exports:{}};(function(module,exports){
const el = (t, a, s = '') => `<${t} ${Object.entries(a).map(([k, v]) => `${k}="${v}"`).join(' ')}${s ? `>${s}</${t}>` : '/>'}`;
const svg = (w, h, b) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="font-family:sans-serif;font-size:11px;fill:#000">${b}</svg>`;
const dim = (x1, y1, x2, y2, d, txt, dx = 0, dy = 0) => {
  if (!txt) return '';
  const vx = x2 - x1, vy = y2 - y1, L = Math.hypot(vx, vy) || 1, nx = -vy / L, ny = vx / L;
  const cx = (x1 + x2) / 2 + nx * 2 * d, cy = (y1 + y2) / 2 + ny * 2 * d;
  const mx = (x1 + x2) / 2 + nx * d, my = (y1 + y2) / 2 + ny * d;
  const tx = mx + nx * (d >= 0 ? 13 : -13) + dx, ty = my + ny * (d >= 0 ? 13 : -13) + dy;
  return el('path', { d: `M${x1} ${y1} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}`, fill: 'none', stroke: '#000', 'stroke-width': 1.2, 'stroke-dasharray': '3,3' })
    + el('text', { x: tx.toFixed(1), y: ty.toFixed(1), 'text-anchor': 'middle', 'dominant-baseline': 'middle' }, txt);
};

const NEW_TOOLS = {
  drawCapsuleN8(input) {
    const { lengthLabel = '5 cm', radiusLabel = '6 cm' } = input || {};
    let b = el('path', { d: 'M100 30 H160 A65 65 0 0 1 160 160 H100 A65 65 0 0 1 100 30 Z', fill: '#e5e7eb', stroke: '#000', 'stroke-width': 2 });
    b += el('path', { d: 'M100 30 A18 65 0 0 0 100 160 M160 30 A18 65 0 0 0 160 160', fill: 'none', stroke: '#000', 'stroke-width': 2 });
    b += el('path', { d: 'M100 30 A18 65 0 0 1 100 160 M160 30 A18 65 0 0 1 160 160', fill: 'none', stroke: '#000', 'stroke-width': 2, 'stroke-dasharray': '4,3' });
    b += el('path', { d: 'M100 95 H160 M100 95 V160 M160 95 V160', fill: 'none', stroke: '#000', 'stroke-width': 2 });
    b += el('path', { d: 'M152 95 V103 H160', fill: 'none', stroke: '#000', 'stroke-width': 1.5 });
    b += el('circle', { cx: 100, cy: 95, r: 3, fill: '#000' }) + el('circle', { cx: 160, cy: 95, r: 3, fill: '#000' });
    b += dim(100, 30, 160, 30, -10, lengthLabel, 0, 4);
    b += dim(100, 95, 100, 160, 14, radiusLabel, -58, 48);
    b += el('path', { d: 'M62 170 Q76 150 90 130', fill: 'none', stroke: '#000', 'stroke-width': 1 });
    return svg(260, 195, b);
  },

  drawRotationShapeN8(input) {
    const { type = 'quarterTri', topLabel = '3 cm', midLabel = '3 cm', sideLabel = '4 cm', botLabel = '4 cm', slantLabel = '5 cm', extLabel = '4 cm', slantLabel2 = '5 cm' } = input || {};
    let b = '';
    if (type === 'quarterTri') {
      b += el('path', { d: 'M130 60 A50 50 0 0 0 80 110 L130 175 Z', fill: '#e5e7eb', stroke: '#000', 'stroke-width': 2 });
      b += el('line', { x1: 80, y1: 110, x2: 130, y2: 110, stroke: '#000', 'stroke-width': 2 });
      b += el('line', { x1: 130, y1: 26, x2: 130, y2: 205, stroke: '#000', 'stroke-width': 2 });
      b += el('path', { d: 'M122 110 V102 H130', fill: 'none', stroke: '#000', 'stroke-width': 1.5 });
      b += el('path', { d: 'M122 36 A12 5 0 1 0 138 36', fill: 'none', stroke: '#000', 'stroke-width': 1.3 });
      b += el('text', { x: 130, y: 15, 'text-anchor': 'middle', 'font-style': 'italic' }, 'l');
      b += dim(130, 60, 130, 110, -14, topLabel, 8, 0);
      b += dim(80, 110, 130, 110, -9, midLabel, -4, 2);
      b += dim(130, 110, 130, 175, -14, botLabel, 8, 0);
      b += dim(80, 110, 130, 175, 14, slantLabel, -4, 4);
      return svg(220, 220, b);
    }
    b += el('path', { d: 'M135 45 A60 60 0 0 0 75 105 L105 145 H135 Z', fill: '#e5e7eb', stroke: '#000', 'stroke-width': 2 });
    b += el('line', { x1: 75, y1: 105, x2: 135, y2: 105, stroke: '#000', 'stroke-width': 1.5, 'stroke-dasharray': '4,3' });
    b += el('line', { x1: 105, y1: 145, x2: 135, y2: 185, stroke: '#000', 'stroke-width': 2, 'stroke-dasharray': '4,3' });
    b += el('line', { x1: 135, y1: 24, x2: 135, y2: 215, stroke: '#000', 'stroke-width': 2 });
    b += el('path', { d: 'M127 105 V97 H135 M127 145 V137 H135', fill: 'none', stroke: '#000', 'stroke-width': 1.5 });
    b += el('path', { d: 'M127 33 A12 5 0 1 0 143 33', fill: 'none', stroke: '#000', 'stroke-width': 1.3 });
    b += el('text', { x: 135, y: 14, 'text-anchor': 'middle', 'font-style': 'italic' }, 'l');
    b += dim(135, 45, 135, 105, -14, topLabel, 10, 0);
    b += dim(75, 105, 135, 105, -8, midLabel, 0, -2);
    b += dim(135, 105, 135, 145, -14, sideLabel, 10, 0);
    b += dim(105, 145, 135, 145, -10, botLabel, 0, -2);
    b += dim(75, 105, 105, 145, 12, slantLabel, -6, 2);
    b += dim(135, 145, 135, 185, -14, extLabel, 10, 0);
    b += dim(105, 145, 135, 185, 12, slantLabel2, -6, 2);
    return svg(230, 225, b);
  },

  drawInscribedSolidsN8(input) {
    const { mode = 'sphereCone', count = 2, radiusLabel, heightLabel } = input || {};
    let b = '';
    if (mode === 'sphereCone') {
      b += el('circle', { cx: 120, cy: 105, r: 60, fill: '#e5e7eb', stroke: '#000', 'stroke-width': 2 });
      b += el('path', { d: 'M60 105 A60 16 0 0 0 180 105', fill: 'none', stroke: '#000', 'stroke-width': 2 });
      b += el('path', { d: 'M60 105 A60 16 0 0 1 180 105', fill: 'none', stroke: '#000', 'stroke-width': 2, 'stroke-dasharray': '4,3' });
      b += el('path', { d: 'M60 165 L120 45 L180 165', fill: 'none', stroke: '#000', 'stroke-width': 2 });
      b += el('ellipse', { cx: 120, cy: 45, rx: 60, ry: 16, fill: 'none', stroke: '#000', 'stroke-width': 2 });
      b += el('path', { d: 'M60 165 A60 16 0 0 0 180 165', fill: 'none', stroke: '#000', 'stroke-width': 2 });
      b += el('path', { d: 'M60 165 A60 16 0 0 1 180 165', fill: 'none', stroke: '#000', 'stroke-width': 2, 'stroke-dasharray': '4,3' });
      b += el('line', { x1: 60, y1: 45, x2: 60, y2: 165, stroke: '#000', 'stroke-width': 2 });
      b += el('line', { x1: 180, y1: 45, x2: 180, y2: 165, stroke: '#000', 'stroke-width': 2 });
      if (radiusLabel) {
        b += el('circle', { cx: 120, cy: 165, r: 3, fill: '#000' }) + el('line', { x1: 120, y1: 165, x2: 180, y2: 165, stroke: '#000', 'stroke-width': 2 });
        b += dim(120, 165, 180, 165, 14, radiusLabel, 0, 4);
      }
      if (heightLabel) b += dim(180, 45, 180, 165, 18, heightLabel, 6, 0);
      return svg(250, 210, b);
    }
    const r = count >= 3 ? 32 : 42, cx = 110, topY = 30, botY = topY + 2 * count * r;
    for (let i = 0; i < count; i++) {
      const cy = topY + r + i * 2 * r;
      b += el('circle', { cx, cy, r, fill: '#e5e7eb', stroke: '#000', 'stroke-width': 2 });
      b += el('path', { d: `M${cx - r} ${cy} A${r} 9 0 0 0 ${cx + r} ${cy}`, fill: 'none', stroke: '#000', 'stroke-width': 1 });
      b += el('path', { d: `M${cx - r} ${cy} A${r} 9 0 0 1 ${cx + r} ${cy}`, fill: 'none', stroke: '#000', 'stroke-width': 1, 'stroke-dasharray': '3,3' });
    }
    b += el('ellipse', { cx, cy: topY, rx: r, ry: 11, fill: 'none', stroke: '#000', 'stroke-width': 2 });
    b += el('path', { d: `M${cx - r} ${botY} A${r} 11 0 0 0 ${cx + r} ${botY}`, fill: 'none', stroke: '#000', 'stroke-width': 2 });
    b += el('path', { d: `M${cx - r} ${botY} A${r} 11 0 0 1 ${cx + r} ${botY}`, fill: 'none', stroke: '#000', 'stroke-width': 2, 'stroke-dasharray': '4,3' });
    b += el('line', { x1: cx - r, y1: topY, x2: cx - r, y2: botY, stroke: '#000', 'stroke-width': 2 });
    b += el('line', { x1: cx + r, y1: topY, x2: cx + r, y2: botY, stroke: '#000', 'stroke-width': 2 });
    return svg(220, botY + 30, b);
  },

  drawHemisphereInscribedN8(input) {
    const { mode = 'cone' } = input || {};
    let b = el('path', { d: 'M45 125 A80 80 0 0 1 205 125 A80 24 0 0 1 45 125 Z', fill: '#e5e7eb', stroke: '#000', 'stroke-width': 2 });
    b += el('path', { d: 'M45 125 A80 24 0 0 1 205 125', fill: 'none', stroke: '#000', 'stroke-width': 2, 'stroke-dasharray': '4,3' });
    if (mode === 'cone') {
      b += el('path', { d: 'M45 125 L125 45 L205 125 M125 45 V125 H205', fill: 'none', stroke: '#000', 'stroke-width': 2 });
      b += el('path', { d: 'M125 115 H135 V125', fill: 'none', stroke: '#000', 'stroke-width': 1.5 });
      b += el('circle', { cx: 125, cy: 125, r: 3, fill: '#000' });
    } else {
      const p1 = [48, 119], p2 = [146, 102], p3 = [202, 131], p4 = [104, 148];
      b += el('path', { d: `M${p1[0]} ${p1[1]} L${p2[0]} ${p2[1]} L${p3[0]} ${p3[1]} M125 45 L${p2[0]} ${p2[1]}`, fill: 'none', stroke: '#000', 'stroke-width': 2, 'stroke-dasharray': '4,3' });
      b += el('path', { d: `M${p1[0]} ${p1[1]} L${p4[0]} ${p4[1]} L${p3[0]} ${p3[1]} M125 45 L${p1[0]} ${p1[1]} M125 45 L${p4[0]} ${p4[1]} M125 45 L${p3[0]} ${p3[1]}`, fill: 'none', stroke: '#000', 'stroke-width': 2 });
    }
    return svg(250, 170, b);
  },

  drawBottlesN8(input) {
    const { diameterLabel = '6 cm', waterHeightLabel = '12 cm', emptyHeightLabel = '8 cm' } = input || {};
    let b = '';
    // Bottle 1
    b += el('path', { d: 'M60 110 V180 A25 7 0 0 0 110 180 V110 Z', fill: '#e5e7eb', stroke: 'none' });
    b += el('rect', { x: 78, y: 15, width: 14, height: 10, fill: '#d1d5db', stroke: '#000', 'stroke-width': 1.5 });
    b += el('path', { d: 'M79 25 V45 Q79 58 60 68 V180 A25 7 0 0 0 110 180 V68 Q91 58 91 45 V25', fill: 'none', stroke: '#000', 'stroke-width': 2 });
    b += el('ellipse', { cx: 85, cy: 110, rx: 25, ry: 7, fill: '#e5e7eb', stroke: '#000', 'stroke-width': 1.5 });
    b += el('path', { d: 'M60 180 A25 7 0 0 1 110 180', fill: 'none', stroke: '#000', 'stroke-width': 1.5, 'stroke-dasharray': '4,3' });
    b += el('line', { x1: 60, y1: 180, x2: 110, y2: 180, stroke: '#000', 'stroke-width': 2 }) + el('circle', { cx: 85, cy: 180, r: 3, fill: '#000' });
    b += dim(60, 110, 60, 180, -14, waterHeightLabel, -12, 0);
    b += dim(60, 180, 110, 180, 12, diameterLabel, 0, 4);
    b += el('text', { x: 85, y: 222, 'text-anchor': 'middle' }, '[그림 1]');
    // Bottle 2
    b += el('path', { d: 'M180 75 V142 Q199 152 199 165 V185 H211 V165 Q211 152 230 142 V75 Z', fill: '#e5e7eb', stroke: 'none' });
    b += el('rect', { x: 198, y: 185, width: 14, height: 10, fill: '#d1d5db', stroke: '#000', 'stroke-width': 1.5 });
    b += el('path', { d: 'M199 185 V165 Q199 152 180 142 V30 M211 185 V165 Q211 152 230 142 V30', fill: 'none', stroke: '#000', 'stroke-width': 2 });
    b += el('ellipse', { cx: 205, cy: 30, rx: 25, ry: 7, fill: 'none', stroke: '#000', 'stroke-width': 2 });
    b += el('ellipse', { cx: 205, cy: 75, rx: 25, ry: 7, fill: '#e5e7eb', stroke: '#000', 'stroke-width': 1.5 });
    b += el('path', { d: 'M180 142 A25 7 0 0 1 230 142', fill: 'none', stroke: '#000', 'stroke-width': 1.5, 'stroke-dasharray': '4,3' });
    b += dim(230, 30, 230, 75, 14, emptyHeightLabel, 10, 0);
    b += el('text', { x: 205, y: 222, 'text-anchor': 'middle' }, '[그림 2]');
    return svg(285, 235, b);
  },

  drawCuboidQuarterCutN8(input) {
    const { orientation = 'left', widthLabel = '2 cm', depthLabel = '2 cm', heightLabel = '3 cm' } = input || {};
    let b = '';
    if (orientation === 'left') {
      b += el('path', { d: 'M95 75 L125 45 Q118 72 155 75 V165 H95 Z', fill: '#e5e7eb', stroke: '#000', 'stroke-width': 2 });
      b += el('path', { d: 'M95 75 H155', fill: 'none', stroke: '#000', 'stroke-width': 2 });
      b += el('path', { d: 'M125 45 H185 L155 75 M185 45 V135 L155 165 M125 45 V135 H185 M95 165 L125 135', fill: 'none', stroke: '#000', 'stroke-width': 1.5, 'stroke-dasharray': '4,3' });
      b += el('path', { d: 'M125 135 Q118 162 155 165', fill: 'none', stroke: '#000', 'stroke-width': 2, 'stroke-dasharray': '4,3' });
      b += dim(95, 75, 125, 45, -12, depthLabel, -8, -4);
      b += dim(125, 45, 185, 45, -12, widthLabel, 0, -4);
      b += dim(95, 75, 95, 165, 14, heightLabel, -10, 0);
      return svg(250, 200, b);
    }
    b += el('path', { d: 'M185 75 L155 45 Q162 72 125 75 V165 H185 Z', fill: '#e5e7eb', stroke: '#000', 'stroke-width': 2 });
    b += el('path', { d: 'M185 75 H125', fill: 'none', stroke: '#000', 'stroke-width': 2 });
    b += el('path', { d: 'M155 45 H95 L125 75 M95 45 V135 L125 165 M155 45 V135 H95 M185 165 L155 135', fill: 'none', stroke: '#000', 'stroke-width': 1.5, 'stroke-dasharray': '4,3' });
    b += el('path', { d: 'M155 135 Q162 162 125 165', fill: 'none', stroke: '#000', 'stroke-width': 2, 'stroke-dasharray': '4,3' });
    b += dim(95, 45, 155, 45, -12, widthLabel, 0, -4);
    b += dim(155, 45, 185, 75, -12, depthLabel, 8, -4);
    b += dim(185, 75, 185, 165, 14, heightLabel, 10, 0);
    return svg(250, 200, b);
  },

  drawRollingConeN8(input) {
    const { slantLabel = '12 cm', radiusLabel = '4 cm' } = input || {};
    let b = el('circle', { cx: 120, cy: 100, r: 74, fill: 'none', stroke: '#000', 'stroke-width': 1.8, 'stroke-dasharray': '5,4' });
    b += el('path', { d: 'M120 100 L52 115 L76 153 Z', fill: '#e5e7eb', stroke: '#000', 'stroke-width': 2 });
    b += el('ellipse', { cx: 64, cy: 134, rx: 10, ry: 22, transform: 'rotate(-32 64 134)', fill: '#e5e7eb', stroke: '#000', 'stroke-width': 2 });
    b += el('circle', { cx: 120, cy: 100, r: 3, fill: '#000' }) + el('circle', { cx: 64, cy: 134, r: 3, fill: '#000' });
    b += el('line', { x1: 64, y1: 134, x2: 52, y2: 115, stroke: '#000', 'stroke-width': 2 });
    b += el('text', { x: 128, y: 112 }, 'O');
    b += dim(52, 115, 120, 100, -12, slantLabel, -4, -4);
    b += dim(52, 115, 64, 134, 12, radiusLabel, -10, 2);
    return svg(220, 200, b);
  },

  drawTiltedWaterCuboidN8(input) {
    const { mode = 'pairPrism', a1 = '8 cm', a2 = '2 cm', a3 = '6 cm', b1 = '8 cm', b2 = '2 cm', b3 = '6 cm', bx = 'x cm' } = input || {};
    let b = '';
    if (mode === 'pairPrism') {
      b += el('path', { d: 'M65 65 L125 117 L195 82 L135 52 Z', fill: '#e5e7eb', stroke: '#000', 'stroke-width': 1.5 });
      b += el('path', { d: 'M65 65 V87 L125 117 L195 82', fill: '#e5e7eb', stroke: '#000', 'stroke-width': 2 });
      b += el('path', { d: 'M65 65 L135 30 L195 60 L125 95 Z M125 95 V117 M195 60 V82', fill: 'none', stroke: '#000', 'stroke-width': 2 });
      b += el('path', { d: 'M65 87 L135 52 L195 82 M135 30 V52', fill: 'none', stroke: '#000', 'stroke-width': 1.5, 'stroke-dasharray': '4,3' });
      b += dim(65, 65, 135, 30, -12, a1, -6, -4);
      b += dim(65, 65, 65, 87, 12, a2, -10, 0);
      b += dim(65, 87, 125, 117, 12, a3, -6, 4);
      // Bottom cuboid
      b += el('path', { d: 'M65 260 L120 255 L150 280 L95 285 Z', fill: '#e5e7eb', stroke: 'none' });
      b += el('path', { d: 'M65 260 L128 232 L158 257 L95 285 Z', fill: '#e5e7eb', stroke: '#000', 'stroke-width': 1.5 });
      b += el('path', { d: 'M158 257 L150 280 L95 285 Z', fill: '#e5e7eb', stroke: '#000', 'stroke-width': 2 });
      b += el('path', { d: 'M90 165 L145 160 L175 185 L120 190 Z M90 165 L65 260 L95 285 L120 190 M175 185 L150 280 L95 285', fill: 'none', stroke: '#000', 'stroke-width': 2 });
      b += el('path', { d: 'M145 160 L120 255 L65 260 M120 255 L150 280', fill: 'none', stroke: '#000', 'stroke-width': 1.5, 'stroke-dasharray': '4,3' });
      b += dim(65, 260, 90, 165, -14, b1, -10, 0);
      b += dim(65, 260, 95, 285, 12, b3, -6, 4);
      b += dim(95, 285, 150, 280, 12, b2, 4, 4);
      b += dim(150, 280, 158, 257, -14, bx, 10, 0);
      return svg(240, 315, b);
    }
    // tetraAndPrism (No. 354)
    b += el('path', { d: 'M35 88 L75 155 L115 112 Z', fill: '#e5e7eb', stroke: '#000', 'stroke-width': 2 });
    b += el('path', { d: 'M35 88 L60 55 L118 45 L93 78 Z M35 88 L75 155 L115 112 L93 78 M118 45 L140 78 L115 112', fill: 'none', stroke: '#000', 'stroke-width': 2 });
    b += el('path', { d: 'M60 55 L82 88 L140 78 M82 88 L75 155 M35 88 L82 88 L115 112', fill: 'none', stroke: '#000', 'stroke-width': 1.5, 'stroke-dasharray': '4,3' });
    b += dim(35, 88, 60, 55, -12, a1, -8, -2);
    b += dim(60, 55, 118, 45, -12, a2, 0, -4);
    b += dim(118, 45, 140, 78, -12, a3, 8, -2);
    b += el('text', { x: 85, y: 185, 'text-anchor': 'middle' }, '[그릇 A]');
    b += '<g transform="translate(60,0)">';
    b += el('path', { d: 'M170 95 L220 155 L240 132 L190 72 Z', fill: '#e5e7eb', stroke: '#000', 'stroke-width': 1.5 });
    b += el('path', { d: 'M170 95 L220 155 L240 132 L215 100 Z', fill: '#e5e7eb', stroke: 'none' });
    b += el('path', { d: 'M170 95 L215 35 L250 55 L205 115 Z M170 95 L220 155 L205 115 M250 55 L270 95 L220 155', fill: 'none', stroke: '#000', 'stroke-width': 2 });
    b += el('path', { d: 'M215 35 L235 75 L270 95 M235 75 L190 120 L220 155 M190 72 L240 132', fill: 'none', stroke: '#000', 'stroke-width': 1.5, 'stroke-dasharray': '4,3' });
    b += dim(170, 95, 215, 35, -12, b1, -8, -2);
    b += dim(215, 35, 250, 55, -12, b2, 4, -4);
    b += dim(250, 55, 270, 95, -12, b3, 10, -2);
    b += dim(220, 155, 240, 132, 12, bx, 14, 8);
    b += el('text', { x: 220, y: 185, 'text-anchor': 'middle' }, '[그릇 B]') + '</g>';
    return svg(385, 200, b);
  },

  drawCutConeWedgeN8(input) {
    const { heightLabel = '6 cm', radiusLabel = '2 cm' } = input || {};
    let b = el('path', { d: 'M65 155 L110 35 L152 149 L132 171 A45 18 0 0 1 65 155 Z', fill: '#e5e7eb', stroke: '#000', 'stroke-width': 2 });
    b += el('path', { d: 'M110 35 L132 171 M110 155 L132 171', fill: 'none', stroke: '#000', 'stroke-width': 2 });
    b += el('path', { d: 'M65 155 A45 18 0 0 1 152 149 M110 35 V155 L152 149', fill: 'none', stroke: '#000', 'stroke-width': 1.8, 'stroke-dasharray': '4,3' });
    b += el('path', { d: 'M117 153 L124 159 L117 162', fill: 'none', stroke: '#000', 'stroke-width': 1.5 });
    b += el('circle', { cx: 110, cy: 155, r: 3, fill: '#000' });
    b += el('text', { x: 110, y: 23, 'text-anchor': 'middle' }, 'P');
    b += el('text', { x: 96, y: 156 }, 'O') + el('text', { x: 136, y: 183 }, 'A') + el('text', { x: 158, y: 151 }, 'B');
    b += dim(110, 35, 110, 155, 14, heightLabel, -52, 0);
    b += dim(110, 155, 132, 171, 12, radiusLabel, -16, 10);
    return svg(210, 205, b);
  }
};

module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();


// ===== NEW_TOOLS ===== p72_04_new2.js
;(function(){const box={exports:{}};(function(module,exports){
const NEW_TOOLS = {
  drawFrustumNetN7: function (input) {
    const L = Object.assign({ a:'a',b:'b',c:'c',d:'d',e:'e',f:'f',g:'g',h:'h',i:'i',j:'j',k:'k' }, (input && input.labels) || {});
    const txt = (x, y, s, a = 'middle') => `<text x="${x}" y="${y}" font-size="12" font-family="serif" font-style="italic" text-anchor="${a}" fill="#000">${s}</text>`;
    const rad = d => d * Math.PI / 180;
    const cx = 205, cy = 5, R1 = 80, R2 = 165, a1 = 62, a2 = 118;
    const pt = (r, d) => [+(cx + r * Math.cos(rad(d))).toFixed(1), +(cy + r * Math.sin(rad(d))).toFixed(1)];
    const [irx, iry] = pt(R1, a1), [ilx, ily] = pt(R1, a2), [orx, ory] = pt(R2, a1), [olx, oly] = pt(R2, a2);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 310 242" width="310" height="242">
  <defs><linearGradient id="fgN7" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#fff"/><stop offset="55%" stop-color="#e5e7eb"/><stop offset="100%" stop-color="#d1d5db"/></linearGradient></defs>
  <path d="M 40 56 L 22 160 A 40 12 0 0 0 102 160 L 84 56 A 22 7 0 0 1 40 56 Z" fill="url(#fgN7)" stroke="#222" stroke-width="2" stroke-linejoin="round"/>
  <ellipse cx="62" cy="56" rx="22" ry="7" fill="#fff" stroke="#222" stroke-width="2"/>
  <path d="M 22 160 A 40 12 0 0 1 102 160" fill="none" stroke="#222" stroke-width="1.5" stroke-dasharray="4,3"/>
  <line x1="62" y1="56" x2="62" y2="160" stroke="#222" stroke-width="1.5"/>
  <line x1="62" y1="160" x2="102" y2="160" stroke="#222" stroke-width="1.5"/>
  <polyline points="62,64 70,64 70,56" fill="none" stroke="#222" stroke-width="1.2"/>
  <polyline points="62,152 70,152 70,160" fill="none" stroke="#222" stroke-width="1.2"/>
  <path d="M 84 56 Q 108 105 102 160" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4,3"/>
  <path d="M 62 160 Q 82 176 102 160" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4,3"/>
  <path d="M 38 38 Q 48 40 50 49" fill="none" stroke="#222" stroke-width="1.2"/>
  <path d="M 34 180 Q 42 178 46 171" fill="none" stroke="#222" stroke-width="1.2"/>
  ${txt(110, 110, L.a)}${txt(32, 40, L.b)}${txt(82, 181, L.c)}${txt(28, 188, L.d)}
  <path d="M ${ilx} ${ily} A ${R1} ${R1} 0 0 0 ${irx} ${iry} L ${orx} ${ory} A ${R2} ${R2} 0 0 1 ${olx} ${oly} Z" fill="#fff" stroke="#222" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="205" cy="69" r="16" fill="#fff" stroke="#222" stroke-width="2"/>
  <circle cx="205" cy="69" r="2.5" fill="#222"/>
  <line x1="205" y1="69" x2="221" y2="69" stroke="#222" stroke-width="1.5"/>
  <circle cx="205" cy="200" r="30" fill="#fff" stroke="#222" stroke-width="2"/>
  <circle cx="205" cy="200" r="2.5" fill="#222"/>
  <line x1="205" y1="200" x2="235" y2="200" stroke="#222" stroke-width="1.5"/>
  <path d="M ${ilx} ${ily} Q 134 105 ${olx} ${oly}" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4,3"/>
  <path d="M ${irx} ${iry} Q 276 105 ${orx} ${ory}" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4,3"/>
  <path d="M 205 69 Q 213 78 221 69" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="3,2"/>
  <path d="M 205 200 Q 220 214 235 200" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="3,2"/>
  <path d="M 178 58 Q 184 64 182 76" fill="none" stroke="#222" stroke-width="1.2"/>
  <path d="M 227 56 Q 218 57 215 66" fill="none" stroke="#222" stroke-width="1.2"/>
  <path d="M 164 186 Q 170 182 172 170" fill="none" stroke="#222" stroke-width="1.2"/>
  <path d="M 166 218 Q 174 216 176 208" fill="none" stroke="#222" stroke-width="1.2"/>
  ${txt(136, 108, L.e)}${txt(275, 108, L.f)}${txt(234, 57, L.g)}${txt(156, 190, L.h)}${txt(220, 220, L.i)}${txt(174, 54, L.j)}${txt(160, 222, L.k)}
</svg>`;
  },

  drawOctahedronNetN7: function (input) {
    const nums = (input && input.nums) || [4, 7, 2, 3, 5, 6, 8, 1];
    const s = 46, h = +(s * Math.sqrt(3) / 2).toFixed(2), x0 = 24, y0 = 54;
    const tris = [
      [[x0, y0+h], [x0+s, y0+h], [x0+s/2, y0]],
      [[x0+s/2, y0], [x0+1.5*s, y0], [x0+s, y0+h]],
      [[x0+s, y0+h], [x0+2*s, y0+h], [x0+1.5*s, y0]],
      [[x0+1.5*s, y0], [x0+2.5*s, y0], [x0+2*s, y0+h]],
      [[x0+1.5*s, y0], [x0+2.5*s, y0], [x0+2*s, y0-h]],
      [[x0+s, y0+h], [x0+2*s, y0+h], [x0+1.5*s, y0+2*h]],
      [[x0+1.5*s, y0+2*h], [x0+2.5*s, y0+2*h], [x0+2*s, y0+h]],
      [[x0+1.5*s, y0+2*h], [x0+2.5*s, y0+2*h], [x0+2*s, y0+3*h]]
    ];
    const outer = `${x0},${y0+h} ${x0+s/2},${y0} ${x0+1.5*s},${y0} ${x0+2*s},${y0-h} ${x0+2.5*s},${y0} ${x0+2*s},${y0+h} ${x0+2.5*s},${y0+2*h} ${x0+2*s},${y0+3*h} ${x0+s},${y0+h}`;
    const cuts = [
      [x0+s/2, y0, x0+s, y0+h], [x0+1.5*s, y0, x0+s, y0+h], [x0+1.5*s, y0, x0+2*s, y0+h],
      [x0+1.5*s, y0, x0+2.5*s, y0], [x0+s, y0+h, x0+2*s, y0+h], [x0+2*s, y0+h, x0+1.5*s, y0+2*h],
      [x0+1.5*s, y0+2*h, x0+2.5*s, y0+2*h]
    ];
    const labels = tris.map((t, i) => {
      const cx = (t[0][0] + t[1][0] + t[2][0]) / 3;
      const cy = (t[0][1] + t[1][1] + t[2][1]) / 3 + 4;
      return `<text x="${cx.toFixed(1)}" y="${cy.toFixed(1)}" font-size="13" font-family="serif" text-anchor="middle" fill="#000">${nums[i]}</text>`;
    }).join('');
    const dashed = cuts.map(c => `<line x1="${c[0]}" y1="${c[1]}" x2="${c[2]}" y2="${c[3]}" stroke="#222" stroke-width="1.4" stroke-dasharray="4,3"/>`).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 165 188" width="165" height="188">
  <polygon points="${outer}" fill="#fff" stroke="#222" stroke-width="2" stroke-linejoin="round"/>
  ${dashed}${labels}
</svg>`;
  },

  // 부채꼴 기둥 (11/28 루나 비교: 부채꼴로 안 보이고 각 글자가 호에 겹쳐 다시 만듦)
  // 180° 이하: 중심을 앞에 두어 두 직사각형 옆면이 보인다. 180° 초과: 잘라 낸 부분이 앞.
  drawSectorCylinderN7: function (input) {
    const o = Object.assign({ angle: 150, rLabel: '6 cm', hLabel: '5 cm', angleLabel: '', rightAngle: false, shade: true }, input || {});
    const A = o.angle, big = A > 180;
    const rx = big ? 74 : 92, ry = big ? 34 : 56, h = 92, cx = 125, topY = 85, botY = topY + h;
    const rad = (d) => d * Math.PI / 180, f = (v) => v.toFixed(1);
    const a = big ? 90 + (360 - A) / 2 : 270 - A / 2, b = a + A;
    const pt = (d, y, k = 1) => [cx + k * rx * Math.cos(rad(d)), y + k * ry * Math.sin(rad(d))];
    const line = (p, q, dash) => `<line x1="${f(p[0])}" y1="${f(p[1])}" x2="${f(q[0])}" y2="${f(q[1])}" stroke="#000" stroke-width="${dash ? 1.3 : 1.8}" stroke-linecap="round"${dash ? ' stroke-dasharray="4,3"' : ''}/>`;
    const text = (x, y, t) => `<text x="${f(x)}" y="${f(y)}" font-size="13" font-family="serif" text-anchor="middle" dominant-baseline="central" fill="#000">${t}</text>`;
    const dim = (p, q, c) => `<path d="M ${f(p[0])} ${f(p[1])} Q ${f(c[0])} ${f(c[1])} ${f(q[0])} ${f(q[1])}" fill="none" stroke="#000" stroke-width="0.9" stroke-dasharray="4,3"/>`;
    const arc = [], N = 72;
    for (let i = 0; i <= N; i++) arc.push(a + (A * i) / N);
    const C = [cx, topY], C2 = [cx, botY], P = pt(a, topY), Q = pt(b, topY), P2 = pt(a, botY), Q2 = pt(b, botY);
    const els = [];
    const fill = o.shade ? '#e5e7eb' : '#fff';
    const poly = (pts) => `<path d="M ${pts.map((p) => `${f(p[0])} ${f(p[1])}`).join(' L ')} Z" fill="${fill}" stroke="none"/>`;
    if (!big) {
      els.push(poly([C, P, P2, C2]), poly([C, Q, Q2, C2]));
      els.push(`<path d="M ${arc.map((d) => pt(d, botY).map(f).join(' ')).join(' L ')}" fill="none" stroke="#000" stroke-width="1.3" stroke-dasharray="4,3"/>`);
      els.push(line(C, C2), line(P, P2), line(Q, Q2), line(C2, P2), line(C2, Q2));
    } else {
      const front = arc.filter((d) => Math.sin(rad(d)) >= -0.001);
      const left = arc.filter((d) => Math.cos(rad(d)) < 0 && Math.sin(rad(d)) >= -0.001), right = arc.filter((d) => Math.cos(rad(d)) >= 0 && Math.sin(rad(d)) >= -0.001);
      els.push(poly([C, P, P2, C2]), poly([C, Q, Q2, C2]));
      const side = (ds, edge) => poly([pt(edge, topY), ...ds.map((d) => pt(d, topY)), ...ds.slice().reverse().map((d) => pt(d, botY)), pt(edge, botY)]);
      if (left.length) els.push(side(left, 180));
      if (right.length) els.push(side(right, 0));
      els.push(line(pt(180, topY), pt(180, botY)), line(pt(0, topY), pt(0, botY)));
      for (const ds of [left, right]) if (ds.length) {
        const all = ds === left ? [...ds, 180] : [0, ...ds];
        els.push(`<path d="M ${all.map((d) => pt(d, botY).map(f).join(' ')).join(' L ')}" fill="none" stroke="#000" stroke-width="1.8"/>`);
      }
      if (front.length) els.push(line(C, C2), line(P, P2), line(Q, Q2), line(C2, P2), line(C2, Q2));
    }
    els.push(`<path d="M ${f(C[0])} ${f(C[1])} L ${arc.map((d) => pt(d, topY).map(f).join(' ')).join(' L ')} Z" fill="${fill}" stroke="#000" stroke-width="1.8" stroke-linejoin="round"/>`);
    // 중심각
    if (o.rightAngle) {
      const u = [(P[0] - cx) * 0.16, (P[1] - topY) * 0.16], v = [(Q[0] - cx) * 0.16, (Q[1] - topY) * 0.16];
      els.push(`<polyline points="${f(cx + u[0])},${f(topY + u[1])} ${f(cx + u[0] + v[0])},${f(topY + u[1] + v[1])} ${f(cx + v[0])},${f(topY + v[1])}" fill="none" stroke="#000" stroke-width="1.2"/>`);
    } else if (o.angleLabel) {
      els.push(`<path d="M ${arc.map((d) => pt(d, topY, 0.2).map(f).join(' ')).join(' L ')}" fill="none" stroke="#000" stroke-width="1.2"/>`);
      const m = big ? [cx, topY - ry * 0.55] : [cx, topY - ry * 0.52];
      els.push(text(m[0], m[1], o.angleLabel));
    }
    // 반지름: 오른쪽 반지름 C-Q 를 따라
    if (o.rLabel) {
      const c = big ? [(cx + Q[0]) / 2 + 20, (topY + Q[1]) / 2 - 16] : [(cx + Q[0]) / 2 + 8, (topY + Q[1]) / 2 + 30];
      const lx = ((cx + Q[0]) / 2 + c[0]) / 2, ly = ((topY + Q[1]) / 2 + c[1]) / 2;
      els.push(dim(C, Q, c), `<rect x="${f(lx - 19)}" y="${f(ly - 8)}" width="38" height="16" fill="${fill}"/>`, text(lx, ly, o.rLabel));
    }
    if (o.hLabel) {
      const x = big ? cx + rx : Q[0], y0 = big ? topY : Q[1], y1 = y0 + h;
      els.push(dim([x, y0], [x, y1], [x + 28, (y0 + y1) / 2]), `<rect x="${f(x + 4)}" y="${f((y0 + y1) / 2 - 8)}" width="36" height="16" fill="#fff"/>`, text(x + 22, (y0 + y1) / 2, o.hLabel));
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 265 222" width="265" height="222">${els.join('\n')}</svg>`;
  },

  drawSphereCutN7: function (input) {
    const o = Object.assign({ kind: 'threeQuarter', rLabel: '3 cm', angleLabel: '120°' }, input || {});
    const cx = 105, cy = 96, R = 56;
    if (o.kind === 'threeQuarter') {
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 215 178" width="215" height="178">
  <circle cx="${cx}" cy="${cy}" r="${R}" fill="#e5e7eb" stroke="none"/>
  <path d="M ${cx} ${cy-R} A ${R} ${R} 0 0 1 ${cx+R} ${cy} L ${cx} ${cy} Z" fill="#fff"/>
  <path d="M ${cx} ${cy} L ${cx-24} ${cy+15} A 56 19 0 0 0 ${cx+R} ${cy} Z" fill="#f3f4f6" stroke="#222" stroke-width="2" stroke-linejoin="round"/>
  <path d="M ${cx} ${cy-R} A 26 56 0 0 0 ${cx-24} ${cy+15} L ${cx} ${cy} Z" fill="#fff" stroke="#222" stroke-width="2" stroke-linejoin="round"/>
  <path d="M ${cx} ${cy-R} A ${R} ${R} 0 1 0 ${cx+R} ${cy}" fill="none" stroke="#222" stroke-width="2"/>
  <path d="M ${cx-R} ${cy} A 56 19 0 0 1 ${cx+R} ${cy}" fill="none" stroke="#222" stroke-width="1.4" stroke-dasharray="4,3"/>
  <circle cx="${cx}" cy="${cy}" r="2.5" fill="#222"/>
  <polyline points="${cx},${cy-8} ${cx+8},${cy-8} ${cx+8},${cy}" fill="none" stroke="#222" stroke-width="1.2"/>
  <path d="M ${cx} ${cy-R} Q ${cx+16} ${cy-R/2} ${cx} ${cy}" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="${cx+22}" y="${cy-R/2}" font-size="11" font-family="serif" fill="#000">${o.rLabel}</text>
</svg>`;
    }
    if (o.kind === 'wedgeCut') {
      const p1 = [cx - 32, cy + 15], p2 = [cx + 32, cy + 15];
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 215 178" width="215" height="178">
  <circle cx="${cx}" cy="${cy}" r="${R}" fill="#e5e7eb" stroke="#222" stroke-width="2"/>
  <path d="M ${cx} ${cy-R} Q ${cx-26} ${cy-14} ${p1[0]} ${p1[1]} L ${cx} ${cy} L ${p2[0]} ${p2[1]} Q ${cx+26} ${cy-14} ${cx} ${cy-R} Z" fill="#fff" stroke="#222" stroke-width="2" stroke-linejoin="round"/>
  <line x1="${cx}" y1="${cy-R}" x2="${cx}" y2="${cy}" stroke="#222" stroke-width="1.6"/>
  <path d="M ${cx-R} ${cy} A ${R} 18 0 0 0 ${cx+R} ${cy}" fill="none" stroke="#222" stroke-width="2"/>
  <path d="M ${cx-R} ${cy} A ${R} 18 0 0 1 ${cx+R} ${cy}" fill="none" stroke="#222" stroke-width="1.4" stroke-dasharray="4,3"/>
  <path d="M ${cx-11} ${cy+5} Q ${cx} ${cy+12} ${cx+11} ${cy+5}" fill="none" stroke="#222" stroke-width="1.2"/>
  <text x="${cx}" y="${cy+22}" font-size="11" font-family="serif" text-anchor="middle" fill="#000">${o.angleLabel}</text>
  <path d="M ${cx} ${cy-R} Q ${cx+16} ${cy-R/2} ${cx} ${cy}" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="${cx+22}" y="${cy-R/2}" font-size="11" font-family="serif" fill="#000">${o.rLabel}</text>
</svg>`;
    }
    if (o.kind === 'quarter') {
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 205 168" width="205" height="168">
  <path d="M ${cx-12} ${cy-R} A ${R} ${R} 0 0 1 ${cx+R-12} ${cy} L ${cx-12} ${cy} Z" fill="#e5e7eb" stroke="#222" stroke-width="2"/>
  <path d="M ${cx-12} ${cy} L ${cx+16} ${cy+22} A ${R} 20 0 0 0 ${cx+R-12} ${cy}" fill="#e5e7eb" stroke="#222" stroke-width="2" stroke-linejoin="round"/>
  <path d="M ${cx-12} ${cy-R} Q ${cx+14} ${cy-18} ${cx+16} ${cy+22} L ${cx-12} ${cy} Z" fill="#fff" stroke="#222" stroke-width="2" stroke-linejoin="round"/>
  <path d="M ${cx-12-R} ${cy} A ${R} 16 0 0 1 ${cx+R-12} ${cy}" fill="none" stroke="#222" stroke-width="1.4" stroke-dasharray="4,3"/>
  <circle cx="${cx-12}" cy="${cy}" r="2.5" fill="#222"/>
  <path d="M ${cx-12} ${cy-R} Q ${cx-28} ${cy-R/2} ${cx-12} ${cy}" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="${cx-44}" y="${cy-R/2}" font-size="11" font-family="serif" fill="#000">${o.rLabel}</text>
</svg>`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 215 178" width="215" height="178">
  <path d="M ${cx-52} ${cy-18} A 64 64 0 0 1 ${cx+52} ${cy-18} L ${cx} ${cy+26} Z" fill="#e5e7eb" stroke="#222" stroke-width="2" stroke-linejoin="round"/>
  <line x1="${cx}" y1="${cy+26}" x2="${cx}" y2="${cy-46}" stroke="#222" stroke-width="2"/>
  <path d="M ${cx-52} ${cy-18} Q ${cx} ${cy-4} ${cx+52} ${cy-18}" fill="none" stroke="#222" stroke-width="1.4" stroke-dasharray="4,3"/>
  <polyline points="${cx-9},${cy+19} ${cx-9},${cy+10} ${cx},${cy+17}" fill="none" stroke="#222" stroke-width="1.2"/>
  <polyline points="${cx},${cy+17} ${cx+9},${cy+10} ${cx+9},${cy+19}" fill="none" stroke="#222" stroke-width="1.2"/>
  <path d="M ${cx} ${cy+26} Q ${cx+36} ${cy+18} ${cx+52} ${cy-18}" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="${cx+44}" y="${cy+24}" font-size="11" font-family="serif" fill="#000">${o.rLabel}</text>
</svg>`;
  },

  drawSpherePlaneN7: function (input) {
    const pLabel = (input && input.planeLabel) || 'P';
    const cx = 115, cy = 80, R = 42;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 155" width="230" height="155">
  <polygon points="35,108 175,108 195,52 55,52" fill="#fff" stroke="#222" stroke-width="1.6"/>
  <ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="14" fill="#e5e7eb" stroke="none"/>
  <path d="M ${cx-R} ${cy} A ${R} 14 0 0 0 ${cx+R} ${cy}" fill="none" stroke="#222" stroke-width="2"/>
  <path d="M ${cx-R} ${cy} A ${R} 14 0 0 1 ${cx+R} ${cy}" fill="none" stroke="#222" stroke-width="1.4" stroke-dasharray="4,3"/>
  <path d="M ${cx-R} ${cy} A ${R} ${R} 0 0 1 ${cx+R} ${cy}" fill="none" stroke="#222" stroke-width="2"/>
  <path d="M ${cx-R} ${cy} A ${R} ${R} 0 0 0 ${cx+R} ${cy}" fill="none" stroke="#222" stroke-width="1.6" stroke-dasharray="4,3"/>
  <circle cx="${cx}" cy="${cy}" r="3" fill="#222"/>
  <text x="198" y="68" font-size="13" font-family="serif" font-style="italic" fill="#000">${pLabel}</text>
</svg>`;
  },

  drawCapsuleN7: function (input) {
    const o = Object.assign({ bothEnds: false, rLabel: '4 cm', hLabel: '7 cm' }, input || {});
    const x1 = 72, x2 = 158, cy = 76, R = 40, rx = 15;
    const leftEnd = o.bothEnds
      ? `<path d="M ${x1} ${cy-R} A ${R} ${R} 0 0 0 ${x1} ${cy+R} A ${rx} ${R} 0 0 1 ${x1} ${cy-R} Z" fill="#e5e7eb" stroke="#222" stroke-width="2"/>`
      : `<ellipse cx="${x1}" cy="${cy}" rx="${rx}" ry="${R}" fill="#f3f4f6" stroke="#222" stroke-width="2"/>`;
    const leftCircleDash = o.bothEnds ? `<path d="M ${x1} ${cy-R} A ${rx} ${R} 0 0 1 ${x1} ${cy+R}" fill="none" stroke="#222" stroke-width="1.4" stroke-dasharray="4,3"/>` : '';
    const extra = o.bothEnds
      ? `<line x1="${x1}" y1="${cy}" x2="${x2}" y2="${cy}" stroke="#222" stroke-width="1.6"/><line x1="${x1}" y1="${cy}" x2="${x1}" y2="${cy+R}" stroke="#222" stroke-width="1.6"/><circle cx="${x1}" cy="${cy}" r="2.5" fill="#222"/><polyline points="${x1},${cy+8} ${x1+8},${cy+8} ${x1+8},${cy}" fill="none" stroke="#222" stroke-width="1.2"/><polyline points="${x2-8},${cy} ${x2-8},${cy+8} ${x2},${cy+8}" fill="none" stroke="#222" stroke-width="1.2"/>`
      : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 155" width="230" height="155">
  <defs><linearGradient id="cgN7" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d1d5db"/><stop offset="50%" stop-color="#f3f4f6"/><stop offset="100%" stop-color="#e5e7eb"/></linearGradient></defs>
  <rect x="${x1}" y="${cy-R}" width="${x2-x1}" height="${2*R}" fill="url(#cgN7)" stroke="none"/>
  <path d="M ${x2} ${cy-R} A ${R} ${R} 0 0 1 ${x2} ${cy+R} Z" fill="url(#cgN7)"/>
  <line x1="${x1}" y1="${cy-R}" x2="${x2}" y2="${cy-R}" stroke="#222" stroke-width="2"/>
  <line x1="${x1}" y1="${cy+R}" x2="${x2}" y2="${cy+R}" stroke="#222" stroke-width="2"/>
  <path d="M ${x2} ${cy-R} A ${R} ${R} 0 0 1 ${x2} ${cy+R}" fill="none" stroke="#222" stroke-width="2"/>
  <path d="M ${x2} ${cy-R} A ${rx} ${R} 0 0 1 ${x2} ${cy+R}" fill="none" stroke="#222" stroke-width="2"/>
  <path d="M ${x2} ${cy-R} A ${rx} ${R} 0 0 0 ${x2} ${cy+R}" fill="none" stroke="#222" stroke-width="1.4" stroke-dasharray="4,3"/>
  ${leftEnd}${leftCircleDash}${extra}
  <line x1="${x2}" y1="${cy}" x2="${x2}" y2="${cy+R}" stroke="#222" stroke-width="1.6"/>
  <circle cx="${x2}" cy="${cy}" r="2.5" fill="#222"/>
  <path d="M ${x1} ${cy+R} Q ${(x1+x2)/2} ${cy+R+18} ${x2} ${cy+R}" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="${(x1+x2)/2}" y="${cy+R+24}" font-size="11" font-family="serif" text-anchor="middle" fill="#000">${o.hLabel}</text>
  <path d="M ${x2} ${cy} Q ${x2-16} ${cy+R/2} ${x2} ${cy+R}" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="${x2-22}" y="${cy+R/2+4}" font-size="11" font-family="serif" text-anchor="end" fill="#000">${o.rLabel}</text>
</svg>`;
  },

  drawObservatoryN7: function (input) {
    const o = Object.assign({ rLabel: '3 m', hLabel: '5 m' }, input || {});
    const cx = 100, topY = 74, botY = 144, R = 48, ry = 16;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 176" width="210" height="176">
  <defs><linearGradient id="ogN7" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#e5e7eb"/><stop offset="50%" stop-color="#fff"/><stop offset="100%" stop-color="#d1d5db"/></linearGradient></defs>
  <path d="M ${cx-R} ${topY} A ${R} ${R} 0 0 1 ${cx+R} ${topY} L ${cx+R} ${botY} A ${R} ${ry} 0 0 1 ${cx-R} ${botY} Z" fill="url(#ogN7)" stroke="#222" stroke-width="2" stroke-linejoin="round"/>
  <ellipse cx="${cx}" cy="${topY}" rx="${R}" ry="${ry}" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4,3"/>
  <path d="M ${cx-R} ${botY} A ${R} ${ry} 0 0 1 ${cx+R} ${botY}" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="${cx}" y1="${topY}" x2="${cx+R}" y2="${topY}" stroke="#222" stroke-width="1.6"/>
  <circle cx="${cx}" cy="${topY}" r="2.5" fill="#222"/>
  <rect x="${cx-2}" y="${topY+18}" width="4" height="32" fill="#444"/>
  <polygon points="${cx-14},${topY+10} ${cx+12},${topY+18} ${cx+10},${topY+23} ${cx-16},${topY+15}" fill="#666" stroke="#222" stroke-width="1"/>
  <path d="M ${cx} ${topY} Q ${cx+R/2} ${topY-18} ${cx+R} ${topY}" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="${cx+R+8}" y="${topY-16}" font-size="11" font-family="serif" fill="#000">${o.rLabel}</text>
  <path d="M ${cx+R} ${topY} Q ${cx+R+18} ${(topY+botY)/2} ${cx+R} ${botY}" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="${cx+R+16}" y="${(topY+botY)/2+4}" font-size="11" font-family="serif" fill="#000">${o.hLabel}</text>
</svg>`;
  }
};
module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();


// ===== NEW_TOOLS ===== p72_04_new4.js
;(function(){const box={exports:{}};(function(module,exports){
const NEW_TOOLS = {
  drawBaseballLeatherN9: function (input) {
    const o = input || {};
    const horiz = o.layout === 'horizontal';
    const stitch = o.stitch !== undefined ? o.stitch : !horiz;
    const sw = 2;
    const parts = [];
    const peanut = (cx, cy, rot) => {
      const tr = rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : '';
      const d = `M ${cx} ${cy - 44} C ${cx + 20} ${cy - 44}, ${cx + 22} ${cy - 20}, ${cx + 9} ${cy} C ${cx + 22} ${cy + 20}, ${cx + 20} ${cy + 44}, ${cx} ${cy + 44} C ${cx - 20} ${cy + 44}, ${cx - 22} ${cy + 20}, ${cx - 9} ${cy} C ${cx - 22} ${cy - 20}, ${cx - 20} ${cy - 44}, ${cx} ${cy - 44} Z`;
      let s = `<path d="${d}" fill="#e5e7eb" stroke="#000" stroke-width="${sw}"${tr}/>`;
      if (stitch) {
        const d2 = `M ${cx} ${cy - 38} C ${cx + 15} ${cy - 38}, ${cx + 16} ${cy - 18}, ${cx + 6} ${cy} C ${cx + 16} ${cy + 18}, ${cx + 15} ${cy + 38}, ${cx} ${cy + 38} C ${cx - 15} ${cy + 38}, ${cx - 16} ${cy + 18}, ${cx - 6} ${cy} C ${cx - 16} ${cy - 18}, ${cx - 15} ${cy - 38}, ${cx} ${cy - 38} Z`;
        s += `<path d="${d2}" fill="none" stroke="#000" stroke-width="1.2" stroke-dasharray="3 3"${tr}/>`;
      }
      return s;
    };
    if (horiz) {
      parts.push(peanut(72, 50, 90), peanut(72, 104, 90));
    } else {
      parts.push(peanut(46, 77, 0), peanut(98, 77, 0));
    }
    parts.push(`<path d="M 134 77 L 154 77 M 148 72 L 155 77 L 148 82" fill="none" stroke="#000" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`);
    const bx = 204, by = 77, br = 36;
    parts.push(`<circle cx="${bx}" cy="${by}" r="${br}" fill="#e5e7eb" stroke="#000" stroke-width="${sw}"/>`);
    parts.push(`<path d="M ${bx - 16} ${by - 31} Q ${bx - 4} ${by} ${bx - 16} ${by + 31}" fill="none" stroke="#000" stroke-width="1.5"/>`);
    parts.push(`<path d="M ${bx + 16} ${by - 31} Q ${bx + 4} ${by} ${bx + 16} ${by + 31}" fill="none" stroke="#000" stroke-width="1.5"/>`);
    for (let t = -22; t <= 22; t += 11) {
      const x1 = bx - 10 + Math.abs(t) * 0.14;
      const x2 = bx + 10 - Math.abs(t) * 0.14;
      parts.push(`<line x1="${x1 - 3}" y1="${by + t}" x2="${x1 + 3}" y2="${by + t}" stroke="#000" stroke-width="1.2"/>`);
      parts.push(`<line x1="${x2 - 3}" y1="${by + t}" x2="${x2 + 3}" y2="${by + t}" stroke="#000" stroke-width="1.2"/>`);
    }
    if (o.diameterLabel) {
      parts.push(`<line x1="${bx}" y1="${by - br}" x2="${bx + br + 16}" y2="${by - br}" stroke="#000" stroke-width="1" stroke-dasharray="3 3"/>`);
      parts.push(`<line x1="${bx}" y1="${by + br}" x2="${bx + br + 16}" y2="${by + br}" stroke="#000" stroke-width="1" stroke-dasharray="3 3"/>`);
      parts.push(`<line x1="${bx + br + 12}" y1="${by - br}" x2="${bx + br + 12}" y2="${by + br}" stroke="#000" stroke-width="1.2" stroke-dasharray="4 3"/>`);
      parts.push(`<text x="${bx + br + 18}" y="${by + 4}" font-size="12" font-family="sans-serif" fill="#000">${o.diameterLabel}</text>`);
    }
    if (o.radiusLabel) {
      parts.push(`<circle cx="${bx}" cy="${by}" r="2.2" fill="#000"/>`);
      parts.push(`<line x1="${bx}" y1="${by}" x2="${bx}" y2="${by + br + 16}" stroke="#000" stroke-width="1" stroke-dasharray="3 3"/>`);
      parts.push(`<line x1="${bx + br}" y1="${by}" x2="${bx + br}" y2="${by + br + 16}" stroke="#000" stroke-width="1" stroke-dasharray="3 3"/>`);
      parts.push(`<line x1="${bx}" y1="${by + br + 12}" x2="${bx + br}" y2="${by + br + 12}" stroke="#000" stroke-width="1.2" stroke-dasharray="4 3"/>`);
      parts.push(`<text x="${bx + br / 2}" y="${by + br + 27}" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#000">${o.radiusLabel}</text>`);
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 308 158">${parts.join('')}</svg>`;
  },

  drawClaySpheresSplitN9: function (input) {
    const o = input || {};
    const sw = 2;
    const parts = [];
    const sphere = (cx, cy, r, ry) => {
      return [
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#e5e7eb" stroke="#000" stroke-width="${sw}"/>`,
        `<path d="M ${cx - r} ${cy} A ${r} ${ry} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="#000" stroke-width="1.4" stroke-dasharray="4 3"/>`,
        `<path d="M ${cx - r} ${cy} A ${r} ${ry} 0 0 0 ${cx + r} ${cy}" fill="none" stroke="#000" stroke-width="1.6"/>`
      ].join('');
    };
    const lx = 148, ly = 72, lr = 44;
    parts.push(sphere(lx, ly, lr, 13));
    parts.push(`<circle cx="${lx}" cy="${ly}" r="2.5" fill="#000"/>`);
    if (o.largeDiameterLabel) {
      parts.push(`<line x1="${lx - lr}" y1="${ly}" x2="${lx - lr}" y2="16" stroke="#000" stroke-width="1" stroke-dasharray="3 3"/>`);
      parts.push(`<line x1="${lx + lr}" y1="${ly}" x2="${lx + lr}" y2="16" stroke="#000" stroke-width="1" stroke-dasharray="3 3"/>`);
      parts.push(`<line x1="${lx - lr}" y1="20" x2="${lx + lr}" y2="20" stroke="#000" stroke-width="1.2" stroke-dasharray="4 3"/>`);
      parts.push(`<text x="${lx}" y="14" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#000">${o.largeDiameterLabel}</text>`);
    } else if (o.largeRadiusLabel) {
      parts.push(`<line x1="${lx}" y1="${ly}" x2="${lx}" y2="16" stroke="#000" stroke-width="1" stroke-dasharray="3 3"/>`);
      parts.push(`<line x1="${lx + lr}" y1="${ly}" x2="${lx + lr}" y2="16" stroke="#000" stroke-width="1" stroke-dasharray="3 3"/>`);
      parts.push(`<line x1="${lx}" y1="20" x2="${lx + lr}" y2="20" stroke="#000" stroke-width="1.2" stroke-dasharray="4 3"/>`);
      parts.push(`<text x="${lx + lr / 2}" y="14" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#000">${o.largeRadiusLabel}</text>`);
    }
    parts.push(`<path d="M 26 202 L 46 202 M 40 197 L 47 202 L 40 207" fill="none" stroke="#000" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`);
    const sr = 16;
    const rows = [
      { n: 2, x0: 120, y: 150 },
      { n: 3, x0: 104, y: 176 },
      { n: 4, x0: 88, y: 202 },
      { n: 5, x0: 72, y: 228 }
    ];
    rows.forEach((row) => {
      for (let i = 0; i < row.n; i++) {
        parts.push(sphere(row.x0 + i * 32, row.y, sr, 5));
      }
    });
    const sx = 200, sy = 228;
    parts.push(`<circle cx="${sx}" cy="${sy}" r="2.2" fill="#000"/>`);
    parts.push(`<text x="234" y="198" font-size="16" font-family="sans-serif" fill="#000">...</text>`);
    if (o.smallDiameterLabel) {
      parts.push(`<line x1="${sx - sr}" y1="${sy}" x2="${sx - sr}" y2="${sy + sr + 16}" stroke="#000" stroke-width="1" stroke-dasharray="3 3"/>`);
      parts.push(`<line x1="${sx + sr}" y1="${sy}" x2="${sx + sr}" y2="${sy + sr + 16}" stroke="#000" stroke-width="1" stroke-dasharray="3 3"/>`);
      parts.push(`<line x1="${sx - sr}" y1="${sy + sr + 12}" x2="${sx + sr}" y2="${sy + sr + 12}" stroke="#000" stroke-width="1.2" stroke-dasharray="4 3"/>`);
      parts.push(`<text x="${sx}" y="${sy + sr + 28}" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#000">${o.smallDiameterLabel}</text>`);
    } else if (o.smallRadiusLabel) {
      parts.push(`<line x1="${sx}" y1="${sy}" x2="${sx}" y2="${sy + sr + 16}" stroke="#000" stroke-width="1" stroke-dasharray="3 3"/>`);
      parts.push(`<line x1="${sx + sr}" y1="${sy}" x2="${sx + sr}" y2="${sy + sr + 16}" stroke="#000" stroke-width="1" stroke-dasharray="3 3"/>`);
      parts.push(`<line x1="${sx}" y1="${sy + sr + 12}" x2="${sx + sr}" y2="${sy + sr + 12}" stroke="#000" stroke-width="1.2" stroke-dasharray="4 3"/>`);
      parts.push(`<text x="${sx + sr / 2}" y="${sy + sr + 28}" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#000">${o.smallRadiusLabel}</text>`);
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 270 282">${parts.join('')}</svg>`;
  },

  drawCubeBellN9: function (input) {
    const o = input || {};
    const sw = 2;
    const parts = [];
    const x0 = 68, y0 = 60, s = 88, dx = 34, dy = -30;
    const ftl = [x0, y0], ftr = [x0 + s, y0], fbr = [x0 + s, y0 + s], fbl = [x0, y0 + s];
    const btl = [x0 + dx, y0 + dy], btr = [x0 + s + dx, y0 + dy], bbr = [x0 + s + dx, y0 + s + dy], bbl = [x0 + dx, y0 + s + dy];
    const poly = [ftl, btl, btr, bbr, fbr, fbl].map((p) => p.join(',')).join(' ');
    parts.push(`<polygon points="${poly}" fill="#e5e7eb" stroke="none"/>`);
    const dashLine = (a, b) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#000" stroke-width="${sw}" stroke-dasharray="4 4"/>`;
    const solidLine = (a, b) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#000" stroke-width="${sw}"/>`;
    parts.push(dashLine(btl, bbl), dashLine(bbl, bbr), dashLine(bbl, fbl));
    parts.push(`<rect x="${x0}" y="${y0}" width="${s}" height="${s}" fill="none" stroke="#000" stroke-width="${sw}"/>`);
    parts.push(solidLine(ftl, btl), solidLine(btl, btr), solidLine(btr, ftr), solidLine(btr, bbr), solidLine(bbr, fbr));
    const sx = ftr[0], sy = ftr[1], ex = 210, ey = 128;
    parts.push(`<path d="M ${sx} ${sy} C ${sx + 20} ${sy + 14}, ${sx + 26} ${sy + 42}, ${ex} ${ey}" fill="none" stroke="#000" stroke-width="${sw}"/>`);
    const bx = ex + 8, by = ey + 8, br = 12;
    parts.push(`<circle cx="${bx}" cy="${by}" r="${br}" fill="#e5e7eb" stroke="#000" stroke-width="${sw}"/>`);
    parts.push(`<line x1="${bx}" y1="${by}" x2="${bx + 9}" y2="${by + 8}" stroke="#000" stroke-width="1.6"/>`);
    parts.push(`<circle cx="${bx}" cy="${by}" r="2.2" fill="#000"/>`);
    if (o.sideLabel) {
      parts.push(`<line x1="${ftl[0]}" y1="${ftl[1]}" x2="${ftl[0] - 20}" y2="${ftl[1]}" stroke="#000" stroke-width="1" stroke-dasharray="3 3"/>`);
      parts.push(`<line x1="${fbl[0]}" y1="${fbl[1]}" x2="${fbl[0] - 20}" y2="${fbl[1]}" stroke="#000" stroke-width="1" stroke-dasharray="3 3"/>`);
      parts.push(`<line x1="${ftl[0] - 16}" y1="${ftl[1]}" x2="${fbl[0] - 16}" y2="${fbl[1]}" stroke="#000" stroke-width="1.2" stroke-dasharray="4 3"/>`);
      parts.push(`<text x="${ftl[0] - 22}" y="${(ftl[1] + fbl[1]) / 2 + 4}" font-size="12" text-anchor="end" font-family="sans-serif" fill="#000">${o.sideLabel}</text>`);
    }
    if (o.stringLabel) {
      const ox = 24, oy = -20;
      parts.push(`<line x1="${sx}" y1="${sy}" x2="${sx + ox + 4}" y2="${sy + oy - 4}" stroke="#000" stroke-width="1" stroke-dasharray="3 3"/>`);
      parts.push(`<line x1="${ex}" y1="${ey}" x2="${ex + ox + 4}" y2="${ey + oy - 4}" stroke="#000" stroke-width="1" stroke-dasharray="3 3"/>`);
      parts.push(`<line x1="${sx + ox}" y1="${sy + oy}" x2="${ex + ox}" y2="${ey + oy}" stroke="#000" stroke-width="1.2" stroke-dasharray="4 3"/>`);
      parts.push(`<text x="${(sx + ex) / 2 + ox + 8}" y="${(sy + ey) / 2 + oy - 4}" font-size="12" text-anchor="start" font-family="sans-serif" fill="#000">${o.stringLabel}</text>`);
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 268 176">${parts.join('')}</svg>`;
  }
};
module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();


// ===== NEW_TOOLS ===== h_poly5.js
;(function(){const box={exports:{}};(function(module,exports){
/**
 * 중학교 원뿔 그릇(물 채우기) 및 직각삼각형 반원 작도 SVG 생성기 (P05)
 *
 * [도구 1] drawConeVesselP05(input)
 * - 원뿔 모양 그릇에 물이 담긴 장면과 높이 치수를 SVG로 그린다.
 * - input 필드:
 *   - r: 원뿔 밑면(윗면) 반지름 (양수)
 *   - h: 원뿔 전체 높이 (양수)
 *   - waterH: 물의 높이 (0 < waterH < h)
 *   - inverted?: 거꾸로 된 원뿔 여부 (기본 true)
 *   - waterHLabel: 물의 높이 치수 문자열 (예: '4 cm')
 *   - totalHLabel: 전체 높이 치수 문자열 (예: '12 cm')
 *   - rLabel?: 반지름 치수 문자열 (선택)
 *
 * 예시 (drawConeVesselP05):
 * {
 *   r: 6, h: 12, waterH: 4, inverted: true,
 *   waterHLabel: '4 cm', totalHLabel: '12 cm'
 * }
 *
 * [도구 2] drawSemicircleTriangleP05(input)
 * - 삼각형의 세 변 바깥쪽에 각각 반원을 붙인 도형 SVG를 그린다.
 * - input 필드:
 *   - rightAt?: 'A' | 'B' | 'C' (직각 꼭짓점, 기본 'A')
 *   - ab?, ac?, bc?, ca?: 삼각형 변의 길이 (rightAt 지정 시 두 변, 또는 세 변 ab+bc+ca)
 *   - labels?: [p1, p2, p3] (꼭짓점 이름 배열, 기본 ['A', 'B', 'C'])
 *   - semiLabels?: { ab?: string, ac?: string, bc?: string } (각 반원 안쪽 이름표)
 *   - shades?: { ab?: boolean, ac?: boolean, bc?: boolean } (반원 회색 색칠 여부, 기본 모두 true)
 *   - dims?: [{ side: 'ab'|'ac'|'bc', label: string, inside?: boolean }] (변 길이 치수)
 *
 * 예시 (drawSemicircleTriangleP05):
 * {
 *   rightAt: 'A', ab: 9.6, ac: 12.8,
 *   semiLabels: { ab: 'P', ac: 'Q', bc: 'R' },
 *   dims: [{ side: 'bc', label: '16 cm' }]
 * }
 */

function escXmlP05(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function makeBBoxP05() {
  return { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
}

function addPtP05(box, x, y) {
  if (x < box.minX) box.minX = x;
  if (y < box.minY) box.minY = y;
  if (x > box.maxX) box.maxX = x;
  if (y > box.maxY) box.maxY = y;
}

function addTextBoxP05(box, x, y, text, fontSize, anchor) {
  const s = String(text || '');
  const w = Math.max(10, s.length * fontSize * 0.62);
  const h = fontSize * 1.25;
  let x0 = x - w / 2;
  if (anchor === 'start') x0 = x;
  else if (anchor === 'end') x0 = x - w;
  addPtP05(box, x0, y - h * 0.85);
  addPtP05(box, x0 + w, y + h * 0.35);
}

function finalizeSvgP05(els, box, targetMax) {
  const pad = 16;
  const minX = box.minX - pad;
  const minY = box.minY - pad;
  const vw = Math.max(40, box.maxX - box.minX + 2 * pad);
  const vh = Math.max(40, box.maxY - box.minY + 2 * pad);
  const scale = targetMax / Math.max(vw, vh);
  const width = Math.round(vw * scale);
  const height = Math.round(vh * scale);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${minX.toFixed(1)} ${minY.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}" width="${width}" height="${height}" style="background:#ffffff">${els.join('')}</svg>`;
}

const NEW_TOOLS = {
  drawConeVesselP05: function(input) {
    if (!input || typeof input !== 'object') throw new Error('Invalid input');
    const r = Number(input.r);
    const h = Number(input.h);
    const waterH = Number(input.waterH);
    const inverted = input.inverted !== false;
    if (!(r > 0 && h > 0 && waterH > 0 && waterH < h)) {
      throw new Error('Invalid cone dimensions');
    }

    const maxDim = Math.max(2 * r, h);
    const k = 220 / maxDim;
    const R = r * k;
    const H = h * k;
    const wH = waterH * k;
    const ryRatio = 0.24;
    const Ry = R * ryRatio;

    const topY = 0;
    const botY = H;
    const waterY = inverted ? H - wH : H - wH;
    const rW = inverted ? R * (waterH / h) : R * ((h - waterH) / h);
    const rWy = rW * ryRatio;

    const els = [];
    const box = makeBBoxP05();
    const fs = 13;

    // Water fill
    if (inverted) {
      els.push(`<path d="M ${(-rW).toFixed(2)} ${waterY.toFixed(2)} A ${rW.toFixed(2)} ${rWy.toFixed(2)} 0 0 0 ${rW.toFixed(2)} ${waterY.toFixed(2)} L 0 ${botY.toFixed(2)} Z" fill="#dcdcdc" stroke="none"/>`);
      els.push(`<ellipse cx="0" cy="${waterY.toFixed(2)}" rx="${rW.toFixed(2)}" ry="${rWy.toFixed(2)}" fill="#ededed" stroke="#222222" stroke-width="1.4"/>`);
    } else {
      els.push(`<path d="M ${(-R).toFixed(2)} ${botY.toFixed(2)} A ${R.toFixed(2)} ${Ry.toFixed(2)} 0 0 0 ${R.toFixed(2)} ${botY.toFixed(2)} L ${rW.toFixed(2)} ${waterY.toFixed(2)} A ${rW.toFixed(2)} ${rWy.toFixed(2)} 0 0 1 ${(-rW).toFixed(2)} ${waterY.toFixed(2)} Z" fill="#dcdcdc" stroke="none"/>`);
      els.push(`<ellipse cx="0" cy="${waterY.toFixed(2)}" rx="${rW.toFixed(2)}" ry="${rWy.toFixed(2)}" fill="#ededed" stroke="#222222" stroke-width="1.4"/>`);
    }

    // Cone outline
    if (inverted) {
      els.push(`<line x1="${(-R).toFixed(2)}" y1="${topY}" x2="0" y2="${botY.toFixed(2)}" stroke="#111111" stroke-width="1.8"/>`);
      els.push(`<line x1="${R.toFixed(2)}" y1="${topY}" x2="0" y2="${botY.toFixed(2)}" stroke="#111111" stroke-width="1.8"/>`);
      els.push(`<ellipse cx="0" cy="${topY}" rx="${R.toFixed(2)}" ry="${Ry.toFixed(2)}" fill="none" stroke="#111111" stroke-width="1.8"/>`);
      addPtP05(box, -R, topY - Ry);
      addPtP05(box, R, topY + Ry);
      addPtP05(box, 0, botY);
    } else {
      els.push(`<line x1="${(-R).toFixed(2)}" y1="${botY.toFixed(2)}" x2="0" y2="${topY}" stroke="#111111" stroke-width="1.8"/>`);
      els.push(`<line x1="${R.toFixed(2)}" y1="${botY.toFixed(2)}" x2="0" y2="${topY}" stroke="#111111" stroke-width="1.8"/>`);
      els.push(`<path d="M ${(-R).toFixed(2)} ${botY.toFixed(2)} A ${R.toFixed(2)} ${Ry.toFixed(2)} 0 0 0 ${R.toFixed(2)} ${botY.toFixed(2)}" fill="none" stroke="#111111" stroke-width="1.8"/>`);
      els.push(`<path d="M ${(-R).toFixed(2)} ${botY.toFixed(2)} A ${R.toFixed(2)} ${Ry.toFixed(2)} 0 0 1 ${R.toFixed(2)} ${botY.toFixed(2)}" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="4,3"/>`);
      addPtP05(box, -R, botY + Ry);
      addPtP05(box, R, botY + Ry);
      addPtP05(box, 0, topY);
    }

    // Center vertical axis & right angles
    els.push(`<line x1="0" y1="${topY}" x2="0" y2="${botY.toFixed(2)}" stroke="#222222" stroke-width="1.1"/>`);
    const ra = 8;
    if (inverted) {
      els.push(`<line x1="0" y1="${topY}" x2="${R.toFixed(2)}" y2="${topY}" stroke="#222222" stroke-width="1.1"/>`);
      els.push(`<polyline points="${ra},${topY} ${ra},${topY + ra} 0,${topY + ra}" fill="none" stroke="#222222" stroke-width="1"/>`);
      els.push(`<line x1="0" y1="${waterY.toFixed(2)}" x2="${rW.toFixed(2)}" y2="${waterY.toFixed(2)}" stroke="#222222" stroke-width="1.1"/>`);
      els.push(`<polyline points="${ra},${waterY.toFixed(2)} ${ra},${(waterY + ra).toFixed(2)} 0,${(waterY + ra).toFixed(2)}" fill="none" stroke="#222222" stroke-width="1"/>`);
    }

    // Dimension lines on right
    const xDim1 = R + 22;
    const xDim2 = R + 76;

    function drawVDim(x, y1, y2, label) {
      const top = Math.min(y1, y2);
      const bot = Math.max(y1, y2);
      const mid = (top + bot) / 2;
      els.push(`<line x1="${x.toFixed(2)}" y1="${top.toFixed(2)}" x2="${x.toFixed(2)}" y2="${bot.toFixed(2)}" stroke="#222222" stroke-width="1.1"/>`);
      els.push(`<polyline points="${(x - 3.5).toFixed(2)},${(top + 6).toFixed(2)} ${x.toFixed(2)},${top.toFixed(2)} ${(x + 3.5).toFixed(2)},${(top + 6).toFixed(2)}" fill="none" stroke="#222222" stroke-width="1.1"/>`);
      els.push(`<polyline points="${(x - 3.5).toFixed(2)},${(bot - 6).toFixed(2)} ${x.toFixed(2)},${bot.toFixed(2)} ${(x + 3.5).toFixed(2)},${(bot - 6).toFixed(2)}" fill="none" stroke="#222222" stroke-width="1.1"/>`);
      const tx = x + 6;
      const ty = mid + fs * 0.35;
      els.push(`<text x="${tx.toFixed(2)}" y="${ty.toFixed(2)}" font-family="serif" font-size="${fs}" fill="#111111" text-anchor="start">${escXmlP05(label)}</text>`);
      addTextBoxP05(box, tx, ty, label, fs, 'start');
    }

    // Extension lines
    els.push(`<line x1="${rW.toFixed(2)}" y1="${waterY.toFixed(2)}" x2="${(xDim1 + 6).toFixed(2)}" y2="${waterY.toFixed(2)}" stroke="#444444" stroke-width="0.9"/>`);
    els.push(`<line x1="0" y1="${botY.toFixed(2)}" x2="${(xDim2 + 6).toFixed(2)}" y2="${botY.toFixed(2)}" stroke="#444444" stroke-width="0.9"/>`);
    els.push(`<line x1="${R.toFixed(2)}" y1="${topY}" x2="${(xDim2 + 6).toFixed(2)}" y2="${topY}" stroke="#444444" stroke-width="0.9"/>`);

    if (input.waterHLabel) drawVDim(xDim1, waterY, botY, input.waterHLabel);
    if (input.totalHLabel) drawVDim(xDim2, topY, botY, input.totalHLabel);

    if (input.rLabel) {
      const rxTx = R * 0.5;
      const rxTy = topY - 6;
      els.push(`<text x="${rxTx.toFixed(2)}" y="${rxTy.toFixed(2)}" font-family="serif" font-size="${fs}" fill="#111111" text-anchor="middle">${escXmlP05(input.rLabel)}</text>`);
      addTextBoxP05(box, rxTx, rxTy, input.rLabel, fs, 'middle');
    }

    return finalizeSvgP05(els, box, 360);
  },

  drawSemicircleTriangleP05: function(input) {
    if (!input || typeof input !== 'object') throw new Error('Invalid input');
    const rightAt = input.rightAt || 'A';
    let ab = Number(input.ab);
    let ac = Number(input.ac != null ? input.ac : input.ca);
    let bc = Number(input.bc);

    if (rightAt === 'A') {
      if (ab > 0 && ac > 0) bc = Math.sqrt(ab * ab + ac * ac);
      else if (ab > 0 && bc > 0 && bc > ab) ac = Math.sqrt(bc * bc - ab * ab);
      else if (ac > 0 && bc > 0 && bc > ac) ab = Math.sqrt(bc * bc - ac * ac);
      else throw new Error('Invalid right triangle sides');
    } else if (!(ab > 0 && bc > 0 && ac > 0 && ab + bc > ac && bc + ac > ab && ac + ab > bc)) {
      throw new Error('Invalid triangle sides');
    }

    const xA = (ab * ab + bc * bc - ac * ac) / (2 * bc);
    const hA = Math.sqrt(Math.max(0, ab * ab - xA * xA));
    const scale = 150 / bc;

    const B = { x: 0, y: 0 };
    const C = { x: bc * scale, y: 0 };
    const A = { x: xA * scale, y: -hA * scale };
    const G = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };

    const labels = input.labels || ['A', 'B', 'C'];
    const semiLabels = input.semiLabels || {};
    const shades = Object.assign({ ab: true, ac: true, bc: true }, input.shades || {});
    const els = [];
    const box = makeBBoxP05();
    const fs = 14;

    const sides = [
      { key: 'ab', p: A, q: B },
      { key: 'ac', p: A, q: C },
      { key: 'bc', p: B, q: C }
    ];

    for (const s of sides) {
      const dx = s.q.x - s.p.x;
      const dy = s.q.y - s.p.y;
      const L = Math.hypot(dx, dy);
      const r = L / 2;
      const mx = (s.p.x + s.q.x) / 2;
      const my = (s.p.y + s.q.y) / 2;
      let nx = -dy / L;
      let ny = dx / L;
      if (nx * (mx - G.x) + ny * (my - G.y) < 0) {
        nx = -nx;
        ny = -ny;
      }
      const crossDot = (-dy) * nx + dx * ny;
      const sweep = crossDot > 0 ? 0 : 1;
      const fill = shades[s.key] ? '#e2e2e2' : 'none';
      els.push(`<path d="M ${s.p.x.toFixed(2)} ${s.p.y.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 ${sweep} ${s.q.x.toFixed(2)} ${s.q.y.toFixed(2)} Z" fill="${fill}" stroke="#111111" stroke-width="1.6"/>`);

      // Sample semicircle arc points into bbox
      const baseAngle = Math.atan2(ny, nx);
      for (let i = -4; i <= 4; i++) {
        const ang = baseAngle + (i / 4) * (Math.PI / 2);
        addPtP05(box, mx + r * Math.cos(ang), my + r * Math.sin(ang));
      }

      if (semiLabels[s.key]) {
        const lx = mx + r * 0.5 * nx;
        const ly = my + r * 0.5 * ny + fs * 0.35;
        els.push(`<text x="${lx.toFixed(2)}" y="${ly.toFixed(2)}" font-family="serif" font-style="italic" font-size="${fs}" fill="#111111" text-anchor="middle">${escXmlP05(semiLabels[s.key])}</text>`);
        addTextBoxP05(box, lx, ly, semiLabels[s.key], fs, 'middle');
      }
    }

    // Triangle outline on top
    els.push(`<polygon points="${A.x.toFixed(2)},${A.y.toFixed(2)} ${B.x.toFixed(2)},${B.y.toFixed(2)} ${C.x.toFixed(2)},${C.y.toFixed(2)}" fill="#ffffff" stroke="#111111" stroke-width="1.8"/>`);
    addPtP05(box, A.x, A.y);
    addPtP05(box, B.x, B.y);
    addPtP05(box, C.x, C.y);

    // Right angle mark at A
    if (rightAt === 'A') {
      const ra = 10;
      const u1x = (B.x - A.x) / (ab * scale), u1y = (B.y - A.y) / (ab * scale);
      const u2x = (C.x - A.x) / (ac * scale), u2y = (C.y - A.y) / (ac * scale);
      const p1 = { x: A.x + ra * u1x, y: A.y + ra * u1y };
      const p2 = { x: A.x + ra * (u1x + u2x), y: A.y + ra * (u1y + u2y) };
      const p3 = { x: A.x + ra * u2x, y: A.y + ra * u2y };
      els.push(`<polyline points="${p1.x.toFixed(2)},${p1.y.toFixed(2)} ${p2.x.toFixed(2)},${p2.y.toFixed(2)} ${p3.x.toFixed(2)},${p3.y.toFixed(2)}" fill="none" stroke="#111111" stroke-width="1.2"/>`);
    }

    // Dims (inside or outside)
    if (Array.isArray(input.dims)) {
      for (const d of input.dims) {
        const s = sides.find(x => x.key === d.side);
        if (!s) continue;
        const dx = s.q.x - s.p.x;
        const dy = s.q.y - s.p.y;
        const L = Math.hypot(dx, dy);
        const mx = (s.p.x + s.q.x) / 2;
        const my = (s.p.y + s.q.y) / 2;
        let nx = -dy / L;
        let ny = dx / L;
        if (nx * (mx - G.x) + ny * (my - G.y) < 0) {
          nx = -nx;
          ny = -ny;
        }
        const dir = d.inside === false ? 1 : -1;
        const bulge = 14 * dir;
        const cx = mx + bulge * nx;
        const cy = my + bulge * ny;
        els.push(`<path d="M ${s.p.x.toFixed(2)} ${s.p.y.toFixed(2)} Q ${cx.toFixed(2)} ${cy.toFixed(2)} ${s.q.x.toFixed(2)} ${s.q.y.toFixed(2)}" fill="none" stroke="#222222" stroke-width="1" stroke-dasharray="3.5,3"/>`);
        const tx = mx + (bulge * 0.65) * nx;
        const ty = my + (bulge * 0.65) * ny + 5;
        els.push(`<rect x="${(tx - d.label.length * 4.2).toFixed(2)}" y="${(ty - 11).toFixed(2)}" width="${(d.label.length * 8.4).toFixed(2)}" height="14" fill="#ffffff" opacity="0.85"/>`);
        els.push(`<text x="${tx.toFixed(2)}" y="${ty.toFixed(2)}" font-family="serif" font-size="13" fill="#111111" text-anchor="middle">${escXmlP05(d.label)}</text>`);
        addTextBoxP05(box, tx, ty, d.label, 13, 'middle');
      }
    }

    // Vertex labels
    const vPts = [
      { pt: A, lbl: labels[0], dx: 0, dy: -10 },
      { pt: B, lbl: labels[1], dx: -12, dy: 8 },
      { pt: C, lbl: labels[2], dx: 12, dy: 8 }
    ];
    for (const v of vPts) {
      const tx = v.pt.x + v.dx;
      const ty = v.pt.y + v.dy;
      els.push(`<text x="${tx.toFixed(2)}" y="${ty.toFixed(2)}" font-family="serif" font-style="italic" font-size="${fs}" fill="#111111" text-anchor="middle">${escXmlP05(v.lbl)}</text>`);
      addTextBoxP05(box, tx, ty, v.lbl, fs, 'middle');
    }

    return finalizeSvgP05(els, box, 360);
  }
};

module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();


  return module.exports;
})();

function mcFrom(correct, wrongs, fmt) {
  const f = fmt || (x => String(x));
  const cStr = f(correct);
  const uniq = [cStr];
  for (const w of wrongs) {
    const ws = f(w);
    if (!uniq.includes(ws)) uniq.push(ws);
    if (uniq.length === 5) break;
  }
  let bump = 1;
  while (uniq.length < 5) {
    const cand = typeof correct === 'number' ? f(correct + bump) : `${cStr} (${bump})`;
    if (!uniq.includes(cand)) uniq.push(cand);
    bump++;
  }
  const arr = shuffle(uniq);
  const idx = arr.indexOf(cStr);
  return { choices: arr, answer: CIRCLED[idx] };
}

function numChoices(val, deltas, suffix = '') {
  const wrongs = deltas.map(d => val + d).filter(v => v > 0 && v !== val);
  return mcFrom(val, wrongs, x => `$${x}${suffix}$`);
}

function piChoices(coeff, deltas, unit = '\\mathrm{cm}^{2}') {
  const wrongs = deltas.map(d => coeff + d).filter(v => v > 0 && v !== coeff);
  return mcFrom(coeff, wrongs, x => `$${x}\\pi\\,${unit}$`);
}

// 3D Projection: x right, y up, z into-screen-right







function drawLine(x1, y1, x2, y2, opts = {}) {
  const sw = opts.sw || (opts.dash ? 1.2 : 1.8);
  const dash = opts.dash ? (typeof opts.dash === 'string' ? opts.dash : '4,3.3') : '';
  return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#000" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`;
}

function svgTable(headers, rows, colWidths) {
  const cw = colWidths || headers.map(() => 80);
  const W = cw.reduce((a, b) => a + b, 0) + 16;
  const rh = 30, H = (rows.length + 1) * rh + 16;
  let body = '';
  let y = 8;
  let x = 8;
  headers.forEach((hd, i) => {
    body += `<rect x="${x}" y="${y}" width="${cw[i]}" height="${rh}" fill="#F3F4F6" stroke="#000" stroke-width="1"/>`;
    body += `<text x="${x + cw[i] / 2}" y="${y + 20}" text-anchor="middle" font-size="12" font-weight="bold" font-family="'Noto Serif KR', 'Malgun Gothic', serif" fill="#000">${escapeXml(String(hd))}</text>`;
    x += cw[i];
  });
  rows.forEach((row) => {
    y += rh; x = 8;
    row.forEach((cell, i) => {
      body += `<rect x="${x}" y="${y}" width="${cw[i]}" height="${rh}" fill="#FFFFFF" stroke="#000" stroke-width="1"/>`;
      body += `<text x="${x + cw[i] / 2}" y="${y + 20}" text-anchor="middle" font-size="12" font-family="'Times New Roman', Georgia, 'Noto Serif KR', serif" fill="#000">${escapeXml(String(cell))}</text>`;
      x += cw[i];
    });
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="max-width:100%;height:auto;">${body}</svg>`;
}




function drawLine(p1, p2, opts = {}) {
  const [x1, y1] = Array.isArray(p1) ? p1 : [p1, y1];
  const [x2, y2] = Array.isArray(p2) ? p2 : [p2, arguments[3]];
  const o = Array.isArray(p1) ? opts : (arguments[4] || {});
  const sw = o.sw || (o.dash ? 1.2 : 1.8);
  const dash = o.dash ? (typeof o.dash === 'string' ? o.dash : '4,3.3') : '';
  return `<line x1="${Number(x1).toFixed(1)}" y1="${Number(y1).toFixed(1)}" x2="${Number(x2).toFixed(1)}" y2="${Number(y2).toFixed(1)}" stroke="#000" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`;
}

function svgTable(headers, rows, colWidths) {
  const cw = colWidths || headers.map(() => 80);
  const W = cw.reduce((a, b) => a + b, 0) + 16;
  const rh = 30, H = (rows.length + 1) * rh + 16;
  let body = '';
  let y = 8;
  let x = 8;
  headers.forEach((hd, i) => {
    body += `<rect x="${x}" y="${y}" width="${cw[i]}" height="${rh}" fill="#F3F4F6" stroke="#000" stroke-width="1"/>`;
    body += `<text x="${x + cw[i] / 2}" y="${y + 20}" text-anchor="middle" font-size="12" font-weight="bold" font-family="'Noto Serif KR', 'Malgun Gothic', serif" fill="#000">${escapeXml(String(hd))}</text>`;
    x += cw[i];
  });
  rows.forEach((row) => {
    y += rh; x = 8;
    row.forEach((cell, i) => {
      body += `<rect x="${x}" y="${y}" width="${cw[i]}" height="${rh}" fill="#FFFFFF" stroke="#000" stroke-width="1"/>`;
      body += `<text x="${x + cw[i] / 2}" y="${y + 20}" text-anchor="middle" font-size="12" font-family="'Times New Roman', Georgia, 'Noto Serif KR', serif" fill="#000">${escapeXml(String(cell))}</text>`;
      x += cw[i];
    });
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="max-width:100%;height:auto;">${body}</svg>`;
}

function _ptInner(svg) {
  if (!svg) return { w: 200, h: 160, body: '' };
  const wm = svg.match(/width="([0-9.]+)"/);
  const hm = svg.match(/height="([0-9.]+)"/);
  const w = wm ? parseFloat(wm[1]) : 200;
  const h = hm ? parseFloat(hm[1]) : 160;
  const body = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  return { w, h, body };
}

function svgPanelRow(svgs, labels, opts = {}) {
  const cols = opts.cols || svgs.length;
  const parsed = svgs.map(_ptInner);
  const maxW = Math.max(opts.cellW || 130, ...parsed.map(p => p.w + 16));
  const maxH = Math.max(opts.cellH || 130, ...parsed.map(p => p.h + (labels ? 26 : 12)));
  const pad = 10;
  const rows = Math.ceil(svgs.length / cols);
  const W = cols * maxW + pad * 2;
  const H = rows * maxH + pad * 2;
  let body = '';
  parsed.forEach((p, i) => {
    const r = Math.floor(i / cols);
    const c = i % cols;
    const x0 = pad + c * maxW + (maxW - p.w) / 2;
    const y0 = pad + r * maxH + 4;
    body += `<g transform="translate(${x0.toFixed(1)},${y0.toFixed(1)})">${p.body}</g>`;
    if (labels && labels[i]) {
      const lx = pad + c * maxW + maxW / 2;
      const ly = pad + r * maxH + maxH - 8;
      body += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="13" font-family="'Times New Roman', Georgia, 'Noto Serif KR', serif" fill="#000">${escapeXml(String(labels[i]))}</text>`;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(W)}" height="${Math.round(H)}" viewBox="0 0 ${Math.round(W)} ${Math.round(H)}" style="max-width:100%;height:auto;">${body}</svg>`;
}

function svgRectPrism(wLbl, dLbl, hLbl, opts = {}) {
  if (opts.cutCorner || opts.cornerTriCut) {
    return drawCompositeSolid({
      preset: 'cubeCornerCut',
      sideLabel: wLbl || '',
      cutXLabel: opts.cwLbl || '',
      cutYLabel: opts.cdLbl || '',
      cutZLabel: opts.chLbl || '',
      shade: 'gray'
    });
  }
  if (opts.innerPyramid) {
    return drawCompositeSolid({
      preset: 'cubeInnerPyramid',
      widthLabel: wLbl || '',
      depthLabel: dLbl || '',
      heightLabel: hLbl || '',
      shade: 'gray'
    });
  }
  const isCube = (wLbl && wLbl === dLbl && dLbl === hLbl);
  return drawPolyhedron({
    kind: isCube ? 'cube' : 'cuboid',
    dimensions: { width: wLbl || '', depth: dLbl || '', height: hLbl || '' },
    labels: opts.verts ? opts.verts : undefined,
    shade: 'gray'
  });
}

function svgNGonPrism(n, opts = {}) {
  return drawPolyhedron({
    kind: 'prism',
    sides: n,
    heightLabel: opts.hLbl || '',
    baseLabel: opts.baseLbl || '',
    shade: 'gray'
  });
}

function svgTriPrism(aLbl, bLbl, cLbl, hLbl, opts = {}) {
  return drawPolyhedron({
    kind: 'prism',
    sides: 3,
    heightLabel: hLbl || '',
    dimensions: { base: aLbl || '', side: bLbl || '', hyp: cLbl || '', height: hLbl || '' },
    shade: 'gray'
  });
}

function svgTrapPrism(topL, botL, hBaseL, lenL, s1L, s2L, opts = {}) {
  return drawSolidScene({
    points: {
      A: { x: 60, y: 80 }, B: { x: 120, y: 80 }, C: { x: 145, y: 125 }, D: { x: 40, y: 125 },
      E: { x: 105, y: 42 }, F: { x: 165, y: 42 }, G: { x: 190, y: 87 }, H: { x: 85, y: 87 }, P: { x: 60, y: 125 }
    },
    polygons: [
      { points: ['A', 'B', 'C', 'D'], shade: 'gray' },
      { points: ['A', 'B', 'F', 'E'], shade: 'light' },
      { points: ['B', 'C', 'G', 'F'], shade: 'gray' }
    ],
    segments: [
      { from: 'D', to: 'H', dashed: true },
      { from: 'H', to: 'E', dashed: true },
      { from: 'H', to: 'G', dashed: true },
      { from: 'A', to: 'P', dashed: true }
    ],
    rightAngles: [{ vertex: 'P', from: 'A', to: 'C' }],
    dimensions: [
      topL ? { from: 'A', to: 'B', label: topL, side: 'top' } : null,
      botL ? { from: 'D', to: 'C', label: botL, side: 'bottom' } : null,
      hBaseL ? { from: 'A', to: 'P', label: hBaseL, side: 'right' } : null,
      lenL ? { from: 'C', to: 'G', label: lenL, side: 'right' } : null
    ].filter(Boolean)
  });
}

function svgNGonPyramid(n, opts = {}) {
  return drawPolyhedron({
    kind: 'pyramid',
    sides: n,
    heightLabel: opts.hLbl || '',
    showHeight: !!opts.hLbl,
    shade: 'gray'
  });
}

function svgTriPyramid(aLbl, bLbl, hLbl, opts = {}) {
  return drawPolyhedron({
    kind: 'pyramid',
    sides: 3,
    heightLabel: hLbl || '',
    showHeight: !!hLbl,
    shade: 'gray'
  });
}

function svgNGonFrustum(n, opts = {}) {
  return drawPolyhedron({
    kind: 'frustum',
    sides: n,
    heightLabel: opts.hLbl || '',
    showHeight: !!opts.hLbl,
    shade: 'gray'
  });
}

function svgCylinder(rLbl, hLbl, opts = {}) {
  if (opts.half) {
    return drawRevolutionSolid({ shape: 'halfCylinder', radiusLabel: rLbl || '', heightLabel: hLbl || '', shade: 'gray' });
  }
  if (opts.hollow || opts.hole) {
    return drawRevolutionSolid({ shape: 'hollowCylinder', radiusLabel: rLbl || '', innerRadiusLabel: opts.rIn || opts.innerLbl || '', heightLabel: hLbl || '', shade: 'gray' });
  }
  if (opts.archimedes) {
    return PT_EXTRA.drawInscribedSolidsN8({ radiusLabel: rLbl || '', heightLabel: hLbl || '' });
  }
  return drawRevolutionSolid({ shape: 'cylinder', radiusLabel: rLbl || '', heightLabel: hLbl || '', shade: 'gray' });
}

function svgCone(rLbl, hLbl, lLbl, opts = {}) {
  if (opts.cutFrac || opts.waterFrac) {
    return drawRevolutionSolid({ shape: 'cutCone', radiusLabel: rLbl || '', heightLabel: hLbl || '', slantLabel: lLbl || '', shade: 'gray' });
  }
  return drawRevolutionSolid({ shape: 'cone', radiusLabel: rLbl || '', heightLabel: hLbl || '', slantLabel: lLbl || '', showHeight: !!hLbl, shade: 'gray' });
}

function svgConeFrustum(rTopLbl, rBotLbl, hLbl, lLbl, opts = {}) {
  return drawRevolutionSolid({
    shape: 'coneFrustum',
    topRadiusLabel: rTopLbl || '',
    botRadiusLabel: rBotLbl || '',
    heightLabel: hLbl || '',
    slantLabel: lLbl || '',
    showHeight: !!hLbl,
    shade: 'gray'
  });
}

function svgSphere(rLbl, opts = {}) {
  if (opts.inscribedCone) {
    return PT_EXTRA.drawHemisphereInscribedN8({ radiusLabel: rLbl || '' });
  }
  if (opts.cut) {
    return PT_EXTRA.drawSphereCutN7({ radiusLabel: rLbl || '' });
  }
  if (opts.seam) {
    return PT_EXTRA.drawBaseballLeatherN9({ radiusLabel: rLbl || '' });
  }
  if (opts.hemi) {
    return drawRevolutionSolid({ shape: 'hemisphere', radiusLabel: rLbl || '', shade: 'gray' });
  }
  if (opts.slice) {
    return drawRevolutionSolid({ shape: 'sphereSlice', radiusLabel: rLbl || '', shade: 'gray' });
  }
  return drawRevolutionSolid({ shape: 'sphere', radiusLabel: rLbl || '', shade: 'gray' });
}

function svgComposite(kind, opts = {}) {
  if (kind === 'cyl_cone') return drawRevolutionSolid({ shape: 'cylinderWithCone', radiusLabel: opts.rLbl || '', cylHeightLabel: opts.h1Lbl || '', heightLabel: opts.h2Lbl || '', shade: 'gray' });
  if (kind === 'hemi_cyl') return drawRevolutionSolid({ shape: 'cylinderWithSphere', radiusLabel: opts.rLbl || '', cylHeightLabel: opts.hLbl || '', shade: 'gray' });
  if (kind === 'hemi_cone') return drawRevolutionSolid({ shape: 'hemisphereWithCone', radiusLabel: opts.rLbl || '', heightLabel: opts.hLbl || '', slantLabel: opts.lLbl || '', shade: 'gray' });
  if (kind === 'step_cyl') return drawRevolutionSolid({ shape: 'stackedCylinders', topRadiusLabel: opts.r1Lbl || '', botRadiusLabel: opts.r2Lbl || '', topHeightLabel: opts.h1Lbl || '', botHeightLabel: opts.h2Lbl || '', shade: 'gray' });
  if (kind === 'capsule') return PT_EXTRA.drawCapsuleN8({ radiusLabel: opts.rLbl || '', heightLabel: opts.hLbl || '' });
  return drawRevolutionSolid({ shape: 'cylinderWithCone', radiusLabel: opts.rLbl || '', shade: 'gray' });
}

function svgRev2D(kind, opts = {}) {
  const map = {
    rect: { profile: 'rectangle', gap: 0 },
    rect_offset: { profile: 'rectangle', gap: 18 },
    rt_tri: { profile: 'rightTriangle', gap: 0 },
    rt_tri_hyp: { profile: 'rightTriangle', gap: 0, rightAtTop: true },
    semi: { profile: 'semicircle', gap: 0 },
    semi_hollow: { profile: 'semicircle', gap: 16 },
    trap: { profile: 'trapezoid', gap: 0 },
    trap_offset: { profile: 'trapezoid', gap: 18 },
    tri_qtr: { profile: 'quarterCircle', gap: 0 },
    tri_rect: { profile: 'quarterWithRect', gap: 0 },
    iso_tri: { vertices: [{ x: 165, y: 55 }, { x: 105, y: 105 }, { x: 165, y: 155 }] },
    circle_offset: { profile: 'semicircle', gap: 22 },
    step_L: { vertices: [{ x: 165, y: 55 }, { x: 125, y: 55 }, { x: 125, y: 100 }, { x: 95, y: 100 }, { x: 95, y: 155 }, { x: 165, y: 155 }] }
  };
  const cfg = Object.assign({ shade: 'gray', widthLabel: opts.wLbl || '', heightLabel: opts.hLbl || '', radiusLabel: opts.rLbl || '' }, map[kind] || map.rect);
  return drawRotationProfile(cfg);
}

function svg3DRev(kind, opts = {}) {
  const map = {
    cone: 'cone',
    cyl: 'cylinder',
    cyl_cone: 'cylinderWithCone',
    double_cone: 'doubleCone',
    frustum: 'coneFrustum',
    hemi: 'hemisphere',
    hemi_cone: 'hemisphereWithCone',
    hemi_cyl: 'cylinderWithSphere',
    hollow_cyl: 'hollowCylinder',
    sphere: 'sphere',
    step_cyl: 'stackedCylinders',
    cyl_frustum: 'stackedCylinders',
    double_frustum: 'coneFrustum',
    torus: 'hollowCylinder'
  };
  return drawRevolutionSolid({ shape: map[kind] || 'cylinder', shade: 'gray' });
}

function svgSolidNet(kind, opts = {}) {
  const map = {
    cone: 'cone',
    cyl: 'cylinder',
    tri_prism: 'prism',
    sq_pyr: 'pyramid',
    cone_frustum: 'frustum'
  };
  if (kind === 'cone_frustum') {
    return PT_EXTRA.drawFrustumNetN7({ topRadiusLabel: opts.r1Lbl || '', botRadiusLabel: opts.r2Lbl || '', slantLabel: opts.lLbl || '' });
  }
  return drawNet({
    solid: map[kind] || 'cylinder',
    radiusLabel: opts.rLbl || '',
    heightLabel: opts.hLbl || '',
    slantLabel: opts.lLbl || '',
    angleLabel: opts.angLbl || '',
    baseLabel: opts.bLbl || '',
    shade: 'gray'
  });
}

function svgPlatonic(kind) {
  if (kind === 'tetra') return drawPolyhedron({ kind: 'pyramid', sides: 3, shade: 'gray' });
  if (kind === 'cube') return drawPolyhedron({ kind: 'cube', shade: 'gray' });
  if (kind === 'octa') {
    return drawSolidScene({
      points: { T: { x: 140, y: 36 }, B: { x: 140, y: 184 }, L: { x: 76, y: 110 }, F: { x: 122, y: 126 }, R: { x: 204, y: 110 }, K: { x: 158, y: 94 } },
      polygons: [
        { points: ['T', 'L', 'F'], shade: 'light' },
        { points: ['T', 'F', 'R'], shade: 'gray' },
        { points: ['B', 'L', 'F'], shade: 'gray' },
        { points: ['B', 'F', 'R'], shade: 'light' }
      ],
      segments: [
        { from: 'T', to: 'K', dashed: true }, { from: 'B', to: 'K', dashed: true },
        { from: 'L', to: 'K', dashed: true }, { from: 'K', to: 'R', dashed: true }
      ]
    });
  }
  return drawPolyhedron({ kind: 'prism', sides: kind === 'dodeca' ? 5 : 6, shade: 'gray' });
}

function svgPlatonicNet(kind, opts = {}) {
  const k = kind === 'cube_dice' ? 'cube' : kind;
  if (k === 'octa') return PT_EXTRA.drawOctahedronNetN7({ shade: 'gray' });
  return drawNet({ solid: k === 'dodeca' ? 'dodecahedron' : (k === 'icosa' ? 'octahedron' : k), shade: 'gray' });
}

function svgTetNet(idx) {
  if (idx === 0 || idx === 1) return drawNet({ solid: 'tetrahedron', shade: 'gray' });
  return drawSolidScene({
    points: { A: { x: 80, y: 90 }, B: { x: 120, y: 90 }, C: { x: 100, y: 55 }, D: { x: 140, y: 55 }, E: { x: 160, y: 90 }, F: { x: 120, y: 125 } },
    polygons: [
      { points: ['A', 'B', 'C'], shade: 'gray' },
      { points: ['C', 'B', 'D'], shade: 'gray' },
      { points: ['B', 'E', 'D'], shade: 'gray' },
      { points: ['A', 'B', 'F'], shade: 'gray' }
    ]
  });
}

function svgCubeNet(kind) {
  const validNets = [
    [[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]],
    [[0,0],[0,1],[1,1],[2,1],[3,1],[2,2]],
    [[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]],
    [[0,0],[1,0],[2,0],[2,1],[3,1],[4,1]]
  ];
  const invalidNets = [
    [[0,0],[1,0],[2,0],[3,0],[1,1],[2,1]]
  ];
  const cells = typeof kind === 'number' ? validNets[kind % validNets.length] : invalidNets[0];
  return drawNet({ solid: 'cube', cells, cellSize: 22, shade: 'gray' });
}

function svgShape2D(kind) {
  if (kind === 'circle' || kind === 'ellipse') return drawCrossSection({ mode: 'sectionShape', shape: 'circle', radius: 34, shade: 'gray' });
  if (kind === 'rect') return drawRotationProfile({ profile: 'rectangle', gap: 0, widthPx: 48, heightPx: 60, shade: 'gray' });
  if (kind === 'tri') return drawRotationProfile({ profile: 'rightTriangle', gap: 0, widthPx: 52, heightPx: 60, shade: 'gray' });
  return drawRotationProfile({ profile: 'trapezoid', gap: 0, topWidthPx: 32, botWidthPx: 58, heightPx: 54, shade: 'gray' });
}

function svgConeRoll(rLbl, lLbl) {
  return PT_EXTRA.drawRollingConeN8({ radiusLabel: rLbl || '', slantLabel: lLbl || '' });
}

function svgSquareFold(sideLbl) {
  return drawSolidScene({
    points: { A: { x: 50, y: 40 }, B: { x: 50, y: 140 }, C: { x: 150, y: 140 }, D: { x: 150, y: 40 }, M: { x: 100, y: 40 }, N: { x: 50, y: 90 } },
    polygons: [
      { points: ['A', 'B', 'C', 'D'], shade: 'none' },
      { points: ['M', 'N', 'C'], shade: 'gray' }
    ],
    labels: [
      { point: 'A', text: 'A', pos: 'tl' }, { point: 'B', text: 'B', pos: 'bl' },
      { point: 'C', text: 'C', pos: 'br' }, { point: 'D', text: 'D', pos: 'tr' },
      { point: 'M', text: 'M', pos: 'top' }, { point: 'N', text: 'N', pos: 'left' }
    ],
    dimensions: sideLbl ? [{ from: 'B', to: 'C', label: sideLbl, side: 'bottom' }] : []
  });
}

function svgMilkCarton(aLbl, bLbl, h1Lbl, h2Lbl) {
  const p1 = svgRectPrism(aLbl, bLbl, h1Lbl);
  const p2 = svgRectPrism(aLbl, bLbl, h2Lbl);
  return svgPanelRow([p1, p2], ['[그림 1]', '[그림 2]']);
}

const PLATONIC_DATA = [
  { name: '정사면체', shape: '정삼각형', f: 4, v: 4, e: 6, deg: 3, parallel: 0, net: 'tetra' },
  { name: '정육면체', shape: '정사각형', f: 6, v: 8, e: 12, deg: 3, parallel: 3, net: 'cube' },
  { name: '정팔면체', shape: '정삼각형', f: 8, v: 6, e: 12, deg: 4, parallel: 4, net: 'octa' },
  { name: '정십이면체', shape: '정오각형', f: 12, v: 20, e: 30, deg: 3, parallel: 6, net: 'dodeca' },
  { name: '정이십면체', shape: '정삼각형', f: 20, v: 12, e: 30, deg: 5, parallel: 10, net: 'icosa' }
];

const K_NUM_FACE = { 3:'삼', 4:'사', 5:'오', 6:'육', 7:'칠', 8:'팔', 9:'구', 10:'십', 11:'십일', 12:'십이', 13:'십삼', 14:'십사', 15:'십오', 16:'십육' };
function kFaceName(n) { return (K_NUM_FACE[n] || String(n)) + '면체'; }
function kPolyName(n, kind) {
  const pre = K_NUM_FACE[n] || String(n);
  if (kind === 'prism') return pre + '각기둥';
  if (kind === 'pyr') return pre + '각뿔';
  return pre + '각뿔대';
}
function polyProps(n, kind) {
  if (kind === 'prism') return { name: kPolyName(n, kind), f: n + 2, v: 2 * n, e: 3 * n, lat: '직사각형', base: (K_NUM_FACE[n]||n)+'각형', n, kind };
  if (kind === 'pyr') return { name: kPolyName(n, kind), f: n + 1, v: n + 1, e: 2 * n, lat: '삼각형', base: (K_NUM_FACE[n]||n)+'각형', n, kind };
  return { name: kPolyName(n, kind), f: n + 2, v: 2 * n, e: 3 * n, lat: '사다리꼴', base: (K_NUM_FACE[n]||n)+'각형', n, kind };
}
const KOR_MARKS = ['ㄱ.', 'ㄴ.', 'ㄷ.', 'ㄹ.', 'ㅁ.', 'ㅂ.', 'ㅅ.', 'ㅇ.', 'ㅈ.', 'ㅊ.', 'ㅋ.', 'ㅌ.'];
const KOR_PLAIN = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ'];












// === _paraphraseStem ===

function _paraphraseStem(stem) {
  if (!stem || typeof stem !== 'string') return stem;
  const tokens = [];
  let s = stem.replace(/(\$[^$]*\$|<[^>]*>)/g, (m) => {
    tokens.push(m);
    return `\uE000${tokens.length - 1}\uE001`;
  });
  const rules = [["모든 변의 길이가 같고 모든 내각의 크기가 같은 ", "변의 길이가 전부 같고 내각의 크기가 모두 동일한 "], ["이 다각형의 이름을 ", "이 정다각형의 명칭을 "], ["중 어느 것으로 나누어도 ", "가운데 어느 수로 나누더라도 "], ["에 가장 가까운 수를 ", "과 제일 가까운 자연수를 "], ["다음 네 일차방정식 ㄱ~ㄹ 중 ", "아래에 제시된 네 개의 일차방정식 ㄱ~ㄹ 가운데 "], ["해가 같은 두 방정식의 짝을 ", "해가 서로 일치하는 두 방정식을 짝지은 것을 "], ["서로 맞물려 도는 두 톱니바퀴 ", "맞물려서 함께 회전하는 두 톱니바퀴 "], ["이와 맞물려 도는 ", "함께 맞물려 회전하는 "], ["회전한다고 한다.", "회전한다."], ["아버지와 삼촌의 나이의 합은 ", "두 사람의 나이를 더한 값은 "], ["아버지의 나이를 구하시오.", "아버지가 몇 세인지 구하여라."], ["더 많고, ", "많으며, "], ["을 간단히 하여 ", "을 정리하여 "], ["로 나타낼 때, ", " 꼴로 고칠 때, "], ["를 간단히 하였을 때, ", "을 정리하여 간단히 한 식에서 "], ["의 계수와 상수항의 합을 ", "의 계수와 상수항을 더한 값을 "], ["진열장 선반 위에 줄을 맞추어 ", "진열대 선반에 나란히 줄지어 "], ["같게 하려고 할 때, ", "동일하게 맞추고자 할 때, "], ["최대 몇 개의 선반이 필요한지 ", "필요한 선반은 최대 몇 개인지 "], ["서로 맞물려 돌아간다.", "서로 맞물려서 회전한다."], ["회전하기 시작하여 ", "돌아가기 시작한 뒤 "], ["몇 바퀴 회전하는지 ", "총 몇 바퀴를 도는지 "], ["배가 되는 때는 몇 년 후인지 ", "배가 되는 시점은 몇 년 뒤인지 "], ["올해 ", "현재 "], ["어머니의 나이는 ", "어머니 나이는 "], ["소수이다.)", "소수로 정한다.)"], ["다음 식 ", "아래에 제시된 식 "], ["홀수일 때의 식을 ", "홀수인 경우의 식을 "], ["짝수일 때의 식을 ", "짝수인 경우의 식을 "], ["라 하자. ", "라고 할 때, "], ["세 변의 길이가 각각 ", "세 변 길이가 차례대로 "], ["삼각형을 그리려고 한다.", "삼각형을 만들고자 한다."], ["가능한 자연수 ", "조건을 만족하는 자연수 "], ["의 약수는 ", "의 모든 약수는 "], ["그중 ", "이 가운데 "], ["의 소인수의 합을 구하시오.", "의 소인수를 모두 더한 값을 계산하여라."], ["최소공배수를 고르시오.", "최소공배수가 무엇인지 선택하시오."], ["최대공약수를 고르시오.", "최대공약수가 무엇인지 선택하시오."], ["다음 계산식 중 옳은 식의 개수를 구하시오.", "아래에 제시된 계산식 가운데 계산 결과가 바른 식이 모두 몇 개인지 답하여라."], ["다음 중 좌표평면에 대한 옳은 설명의 개수를 구하시오.", "아래에서 좌표평면에 관한 바른 설명이 모두 몇 개인지 답하여라."], ["어느 사분면에도 속하지 않는다.", "어떤 사분면에도 포함되지 않는다."], ["어떤 다면체는 밑면이 하나이고 옆면의 모양이 모두 삼각형이며,", "어느 다면체는 밑면이 1개뿐이고 옆면이 전부 삼각형 모양이며,"], ["이 다면체의 이름을 ", "이 입체도형의 명칭을 "], ["탁구 동호회와 사진 동호회에 ", "탁구 동아리와 사진 동아리에 "], ["탁구 동호회는 ", "탁구 동아리는 "], ["사진 동호회는 ", "사진 동아리는 "], ["정기 모임을 한다.", "정기 모임을 가진다."], ["정기 모임을 하는 것은 며칠 후인지 ", "모임을 함께 여는 날은 며칠 뒤인지 "], ["한 꼭짓점에서 대각선을 그어 나눈 삼각형이 ", "하나의 꼭짓점에서 대각선을 그어 분할한 삼각형이 "], ["다각형이 있다. 이 다각형의 대각선은 ", "다각형에서 전체 대각선은 "], ["직육면체 모양의 그릇에 물을 가득 채운 후, 그릇을 기울여 물을 흘려 보냈더니 ", "직육면체 형태의 용기에 물을 끝까지 채운 뒤 기울여서 물을 쏟아내었더니 "], ["흘려 보낸 물의 양을 ", "쏟아낸 물의 부피를 "], ["왼쪽에 있는 수와 오른쪽에 있는 수의 합이 가운데 수가 되도록 계속해서 수를 적었다.", "양옆에 놓인 두 수의 합이 가운데 수가 되는 규칙으로 수를 차례대로 나열했다."], ["첫 번째의 수 ", "첫 번째 수 "], ["두 번째의 수 ", "두 번째 수 "], ["세 번째의 수 ", "세 번째 수 "], ["번째에 나오는 수를 ", "번째 위치에 오는 수를 "], ["다음 설명 중에서 ", "아래에 제시된 설명 가운데 "], ["다음 설명 중 ", "제시된 내용 가운데 "], ["다음 그림에서 ", "아래에 제시된 그림에서 "], ["다음 그림과 같이 ", "아래 그림에 나타난 것처럼 "], ["다음 그림과 같은 ", "아래 그림에 주어진 것과 같은 "], ["다음 그림은 ", "아래에 제시된 그림은 "], ["다음 바둑판에서 ", "아래 바둑판 모양에서 "], ["다음 표는 ", "아래에 정리된 표는 "], ["다음 표에서 ", "아래의 표를 보고 "], ["다음 표의 ", "아래에 제시된 표에서 "], ["다음 수 중에서 ", "제시된 수들 가운데 "], ["다음 수 중 ", "주어진 수 가운데 "], ["다음 수를 ", "아래에 주어진 수들을 "], ["다음 중에서 ", "아래의 항목 가운데 "], ["다음 중 ", "아래에서 "], ["다음 식을 ", "주어진 식을 "], ["다음 식의 값을 ", "주어진 식을 계산한 값을 "], ["다음 식의 계산 결과를 ", "아래 식을 계산한 결과를 "], ["다음 식의 그래프 중 ", "아래 식들의 그래프 가운데 "], ["다음 식 중 ", "아래에 제시된 식 가운데 "], ["다음 관계식 중에서 ", "아래에 주어진 관계식 가운데 "], ["그 그래프가 ", "그래프가 "], ["사분면을 지나는 것의 개수를 구하시오.", "사분면을 통과하는 식이 몇 개인지 답하여라."], ["사이의 관계를 나타내는 식의 그래프가 ", "간의 관계식을 그린 그래프가 "], ["여러 주머니에 나누어 담으려고 한다.", "여러 개의 주머니에 나누어 담고자 한다."], ["마지막 주머니를 제외한 모든 주머니에는 ", "맨 마지막 주머니를 뺀 나머지 주머니에는 "], ["구슬을 남기지 않고 담을 수 있는 주머니의 개수의 최댓값을 ", "구슬이 남지 않도록 담을 때 주머니 수의 최댓값을 "], ["어떤 구의 반지름의 길이를 ", "한 구에서 반지름 길이를 "], ["배 늘이면 겉넓이는 몇 배가 되는지 구하시오.", "배로 늘릴 경우 겉넓이는 몇 배로 커지는지 구하여라."], ["다음 관계식 중 ", "아래의 관계식 가운데 "], ["다음 문장 중 ", "아래의 문장 가운데 "], ["다음 ㄱ~ㅁ 중 ", "아래의 ㄱ~ㅁ 가운데 "], ["다음은 ", "아래에 제시된 내용은 "], ["다음 계산 과정에서 ", "아래의 계산 과정을 보고 "], ["다음 계산 과정의 ", "아래에 제시된 계산 과정의 "], ["다음 계산 결과를 ", "아래 식을 계산한 결과를 "], ["다음 일차방정식의 해를 ", "주어진 일차방정식을 만족하는 해를 "], ["다음 일차방정식 ", "주어진 일차방정식 "], ["다음 일차방정식을 ", "주어진 일차방정식을 "], ["다음 부등식을 ", "주어진 부등식을 "], ["다음 그래프는 ", "아래의 그래프는 "], ["다음 자료는 ", "아래에 주어진 자료는 "], ["다음 전개도를 ", "제시된 전개도를 "], ["다음 입체도형 중 ", "아래의 입체도형 가운데 "], ["다음 다각형에 대한 ", "주어진 다각형의 "], ["다음 조건을 ", "아래의 조건을 "], ["오른쪽 그림과 같이 ", "제시된 그림과 같이 "], ["오른쪽 그림에서 ", "제시된 그림에서 "], ["옳지 않은 것을 고르시오.", "바르지 않은 것을 선택하시오."], ["옳지 않은 설명을 고르시오.", "틀린 설명을 선택하시오."], ["틀린 것을 고르시오.", "올바르지 않은 것을 선택하시오."], ["옳은 것을 고르시오.", "올바른 것을 선택하시오."], ["옳은 설명을 고르시오.", "바른 설명을 선택하시오."], ["옳은 설명을 모두 고르시오.", "바른 설명을 전부 선택하시오."], ["옳은 설명 두 개를 짝지은 것을 고르시오.", "올바른 설명 2가지를 묶은 것을 선택하시오."], ["옳은 문장만으로 짝지은 것을 고르시오.", "바른 문장끼리 짝을 지은 것을 선택하시오."], ["바르게 나타낸 것을 고르시오.", "알맞게 표현한 것을 선택하시오."], ["바르게 짝 지은 것을 고르시오.", "올바르게 연결한 것을 선택하시오."], ["바르게 짝지어진 것을 고르시오.", "올바르게 연결된 것을 선택하시오."], ["바르게 묶은 것을 고르시오.", "올바르게 묶어 놓은 것을 선택하시오."], ["모두 묶은 것을 고르시오.", "전부 묶어 놓은 것을 선택하시오."], ["짝지은 것 중 옳지 않은 것을 고르시오.", "연결한 것 가운데 틀린 것을 선택하시오."], ["작은 것부터 차례대로 나열한 것을 고르시오.", "크기가 작은 순서대로 나열한 것을 선택하시오."], ["작은 수부터 차례대로 나열한 것을 고르시오.", "크기가 작은 순서대로 배열한 것을 선택하시오."], ["큰 수부터 차례대로 나열할 때 ", "크기가 큰 순서대로 배열할 때 "], ["작은 것부터 차례로 나열하면 ", "크기가 작은 순서대로 배열할 때 "], ["작은 수부터 차례대로 나열할 때의 ", "크기가 작은 순서대로 배열할 때의 "], ["가장 큰 것을 고르시오.", "제일 큰 것을 선택하시오."], ["가장 작은 것을 고르시오.", "제일 작은 것을 선택하시오."], ["모두 몇 개인지 구하시오.", "전체 몇 개인지 답하시오."], ["몇 개인지 구하시오.", "총 몇 개가 있는지 구하여라."], ["의 개수를 구하시오.", "의 총 개수를 구하여라."], ["개수를 구하시오.", "개수가 몇 개인지 구하여라."], ["크기를 구하시오.", "크기가 얼마인지 구하여라."], ["길이를 구하시오.", "길이가 얼마인지 구하여라."], ["넓이를 구하시오.", "넓이가 얼마인지 구하여라."], ["부피를 구하시오.", "부피가 얼마인지 구하여라."], ["겉넓이를 구하시오.", "겉넓이가 얼마인지 구하여라."], ["좌표를 고르시오.", "좌표를 바르게 선택하시오."], ["값을 구하시오.", "값을 계산하여라."], ["값을 고르시오.", "값을 선택하여라."], [" 구하시오.", " 구하여라."], [" 고르시오.", " 선택하시오."], [" 나타내시오.", " 표현하시오."], [" 찾으시오.", " 찾아 쓰시오."], ["색칠한 부분의 ", "어둡게 칠한 영역의 "], ["어두운 부분의 ", "색칠된 영역의 "], ["빗금 친 부분의 ", "어둡게 표시된 영역의 "], ["남는 부분 없이 ", "자투리가 남지 않게 "], ["빈틈없이 ", "빈 공간 없이 "], ["정기 점검을 한다.", "정기적인 점검을 진행한다."], ["정기 점검을 ", "시설 점검을 "], ["함께 열렸다면", "동시에 개최되었다면"], ["처음으로 다시 ", "최초로 다시 "], ["나타낸 것이다.", "그려 놓은 것이다."], ["조사하여 나타낸 ", "조사해 정리한 "], ["소인수분해하여 ", "소인수분해한 결과 "], ["소인수분해한 결과가 ", "소인수분해하였을 때 "], ["어떤 자연수의 제곱이 되도록", "자연수의 제곱수가 되게"], ["어떤 자연수의 제곱이 되게", "자연수의 제곱수가 되도록"], ["가장 작은 자연수", "제일 작은 자연수"], ["가장 큰 자연수", "제일 큰 자연수"], ["가장 작은 수", "제일 작은 수"], ["가장 큰 수", "제일 큰 수"], ["가장 높은 ", "제일 높은 "], ["가장 낮은 ", "제일 낮은 "], ["가장 많은 ", "제일 많은 "], ["가장 적은 ", "제일 적은 "], ["회전축을 포함하는 평면으로 자른 단면", "회전축을 지나도록 평면으로 자른 단면"], ["회전축에 수직인 평면으로 자른 단면", "회전축과 수직을 이루는 평면으로 자른 단면"], ["서로 평행할 때", "평행한 상태일 때"], ["서로 합동일 때", "합동인 관계일 때"], ["전개도를 접어 ", "주어진 전개도를 접어서 "], ["계산 결과가 ", "계산한 값이 "], ["알맞은 수를 ", "들어갈 수를 "], ["알맞은 것은?", "적절한 것은?"], ["알맞은 것을 ", "적절한 것을 "], ["알맞은 그래프를 ", "가장 적절한 그래프를 "], ["에 대한 설명으로 ", "에 관한 설명 가운데 "], ["에 대한 설명 중 ", "에 관한 내용 가운데 "], ["에 대한 설명이다.", "을 설명한 것이다."], ["에 대한 ", "에 관한 "], ["의 개수를 ", "의 수를 "], ["둘레의 ", "테두리 전체의 "], ["차례로 나타낸 것을 ", "순서대로 짝지은 것을 "], ["단, 단위 ", "단위는 제외하며 "], [" 하려고 한다.", " 하고자 한다."], [" 만들려고 한다.", " 만들고자 한다."], [" 놓으려고 한다.", " 배치하고자 한다."], [" 나누어 주려고 한다.", " 배분하고자 한다."], ["남김없이 ", "하나도 남기지 않고 "], ["남는 사람 없이 ", "빠지는 인원 없이 "], ["똑같이 나누어 주", "동일한 수로 배분해 주"], ["나누어 담", "분배해 담"], ["나누어 주", "배분해 주"], ["구성된 ", "이루어진 "], [" 중에서 ", " 가운데 "], ["보다 크고 ", "초과이며 "], ["보다 작은 ", "미만인 "], ["이 중 ", "이 가운데 "], ["그 뒤 ", "그 이후 "], ["이때 ", "이 경우 "], ["가능한 한 ", "최대한 "], ["되도록 많은 ", "가장 많은 "], ["되도록 하는 ", "만족시키는 "], ["걸린다고 한다.", "소요된다."], ["동시에 ", "한꺼번에 "], ["함께 ", "같이 "], ["같은 크기의 ", "동일한 크기의 "], ["일정한 간격으로 ", "정해진 간격마다 "], ["반복된다.", "되풀이된다."], ["조건을 만족하는 ", "주어진 조건에 맞는 "], ["어떤 자연수", "어느 자연수"], [" 가 되었다.", " 가 나왔다."], ["몇 명에게 ", "몇 사람에게 "], ["수들의 합을 ", "수들을 모두 더한 값을 "], ["합은 얼마인지 ", "합이 몇인지 "], ["하였다.", "했다."], ["되었다.", "됐다."], [" 사이에 있는 ", " 사이의 "], [" 사이의 거리가 ", " 간 거리가 "], [" 절댓값이 같을 때,", " 절댓값이 동일할 때,"], [" 마주 보는 면에 ", " 서로 마주 보는 면에 "], [" 두 수의 곱은 ", " 두 수의 곱이 "], [" 두 수의 합은 ", " 두 수의 합이 "], [" 두 수의 곱을 ", " 두 수를 곱한 값을 "], ["세 수 ", "주어진 세 개의 수 "], ["두 자연수 중 ", "두 개의 자연수 가운데 "], ["두 일차방정식 ", "주어진 두 일차방정식 "], ["두 정수 ", "두 개의 정수 "], ["두 유리수 ", "두 개의 유리수 "], ["원에 샀다.", "원에 구입했다."], ["할인을 받았을 때", "할인을 적용받았을 때"], ["비기는 경우 없이 ", "무승부 없이 "], ["올라가고 ", "올라가며 "], ["내려가고 ", "내려가며 "], ["온도를 나타낼 때 ", "기온을 표기할 때 "], ["사용하고 ", "쓰며 "], ["사용한다.", "쓴다."], ["기구를 탔다.", "놀이기구에 탑승했다."], ["놀이공원에 가서 ", "테마파크에 방문해 "], ["의 해가 같을 때,", "의 해가 서로 일치할 때,"], ["가득 찬다.", "완전히 채워진다."], ["할인하여 판매한다.", "할인해 판매 중이다."], ["거스름돈을 나타내는 식을 ", "거스름돈을 표현한 식을 "], ["나타내는 식을 ", "표현한 식을 "], ["표준 체중은 ", "적정 몸무게는 "], ["작다고 할 때,", "작은 수라고 하면,"], ["크다고 할 때,", "큰 수라고 하면,"], ["이동한다.", "움직인다."], ["기약분수로 나타내면 ", "기약분수 꼴로 고치면 "], ["최대공약수가 ", "최대공약수의 값이 "], ["최소공배수가 ", "최소공배수의 값이 "], ["최대공약수와 최소공배수", "두 수의 최대공약수 및 최소공배수"], ["기록 내용을 ", "측정 기록을 "], ["양의 부호 ", "플러스 부호 "], ["음의 부호 ", "마이너스 부호 "], ["사용하여 수로 ", "이용해 숫자로 "], ["사용하여 나타낼 ", "이용해 표현할 "], ["걸린 시간과 ", "소요된 시간과 "], ["하나의 숫자를 생각하여 ", "임의의 수 하나를 정한 뒤 "], ["처음 생각한 수를 ", "맨 처음 정한 수를 "], ["가로, 세로, 대각선에 놓인 ", "가로와 세로 및 대각선 방향의 "], ["빈칸을 채울 때,", "빈칸에 수를 채워 넣을 때,"], ["다음 순서에 따라 ", "아래의 절차대로 "], ["계산했을 때 나오는 결과를 ", "연산한 뒤 얻어지는 값을 "], ["정비례 관계 ", "정비례하는 관계식 "], ["반비례 관계 ", "반비례하는 관계식 "], ["사이의 관계식을 ", "간의 관계식을 "], ["지나는 식의 개수를 구하시오.", "통과하는 식이 모두 몇 개인지 구하여라."], ["지나는 식은 ", "통과하는 식은 "], ["지나는 것을 ", "통과하는 것을 "], ["지날 때,", "통과할 때,"], ["위에 있고 ", "위에 놓여 있으며 "], ["위에 있는 ", "위에 놓인 "], ["몇 사분면 위의 점인지 ", "어느 사분면에 속하는 점인지 "], ["이야기가 실려 있다.", "문제가 수록되어 있다."], ["작년에 비하여 ", "전년도와 비교해 "], ["증가하여 ", "늘어나서 "], ["감소하고 ", "줄어들고 "], ["유리수 중 ", "유리수 가운데 "], ["기구", "놀이기구"], ["자전거 운동을 한 후 ", "자전거를 탄 직후 "], ["맥박 수는 ", "심박수는 "], ["섭씨온도로 나타내면 ", "섭씨온도로 환산하면 "], ["산업용 로봇 ", "자동화 로봇 "], ["자동차를 완성한다.", "차량 한 대를 조립한다."], ["완성한다.", "마친다."], ["한동안 급격히 오르다가 ", "일정 시간 가파르게 상승하다가 "], ["잠시 변화가 없었고, ", "잠깐 유지된 뒤 "], ["다시 올랐다.", "재차 상승했다."], ["다음 그림의 ", "아래에 제시된 그림의 "], ["다음 계산식 중 옳은 식의 개수를 구하시오.", "아래에 제시된 계산식 가운데 계산 결과가 바른 식이 모두 몇 개인지 답하여라."], ["다음 계산식 중 ", "아래 계산식 가운데 "], ["다음 조건 중 ", "아래의 조건 가운데 "], ["다음 조건이 ", "아래의 조건이 "], ["반지름의 길이가 ", "반지름이 "], ["모든 면이 합동인 ", "각 면이 모두 합동인 "], ["한 꼭짓점에 모인 면의 개수가 ", "한 꼭짓점에 모이는 면의 수가 "], ["내부의 한 점에서 ", "안쪽에 위치한 한 점으로부터 "], ["각 꼭짓점을 잇는 선분을 그었더니 ", "모든 꼭짓점을 선분으로 연결했더니 "], ["한 꼭짓점에서 그을 수 있는 대각선의 개수와 ", "한 꼭짓점에서 그은 대각선의 수와 "], ["생기는 삼각형의 개수의 합이 ", "만들어지는 삼각형의 수의 합이 "], ["세 음의 정수의 곱이 ", "세 개의 음의 정수를 곱한 값이 "], ["두 변수 ", "두 개의 변수 "], ["정비례하고 ", "정비례 관계이고 "], ["같은 방향으로 ", "동일한 방향으로 "], ["주사위를 던져 짝수의 눈이 나오면 ", "주사위 한 개를 굴려 짝수가 나오면 "], ["홀수의 눈이 나오면 ", "홀수가 나오면 "], ["매일 문을 여는 도서관에 ", "연중무휴로 운영하는 도서관에 "], ["서로 만났다고 한다.", "마주쳤다고 한다."], ["둥근 탁자에 둘러앉았다.", "원형 탁자에 둘러앉아 있다."], ["악수하는 총횟수를 ", "악수가 이루어지는 전체 횟수를 "], ["회전축과 직각으로 만나는 평면으로 잘랐을 때,", "회전축에 수직인 평면으로 자를 경우,"], ["자르는 위치가 달라도 ", "자르는 위치에 상관없이 "], ["한 바퀴 회전시켜 만든 것이다.", "일회전하여 얻은 도형이다."], ["각 보기에 표시된 직선을 회전축으로 할 때,", "보기에 나타낸 직선을 축으로 하여 회전시킬 때,"], ["삼각형을 하나로 작도할 수 있는 조건을 ", "단 하나의 삼각형으로 정해지는 조건을 "], ["합동인 삼각형을 작도하기에 필요한 조건이 아닌 것을 ", "합동인 삼각형을 그릴 때 불필요한 조건을 "], ["반드시 합동이라고 할 수 없는 것을 ", "항상 합동이 되지는 않는 것을 "], ["문자를 사용한 식으로 ", "문자가 포함된 식으로 "], ["할인해서 구입한 가격을 ", "할인받아 구매한 금액을 "], ["적립해 준다.", "적립해 주고 있다."], ["몇 잔 사야 하는지 ", "최소 몇 잔을 구매해야 하는지 "], ["만큼 큰 수와 ", "만큼 더 큰 수와 "], ["만큼 큰 수의 곱을 ", "만큼 더 큰 수를 곱한 값을 "], ["길이가 $", "각 변의 길이가 $"], ["정다면체의 이름을 ", "정다면체가 무엇인지 "], ["나누어졌다.", "분할되었다."], ["주어진 ", "제시된 "], ["두 분수 ", "두 개의 분수 "], ["어느 것에 곱해도 그 결과가 자연수가 되는 ", "어느 쪽에 곱하더라도 자연수가 되도록 하는 "], ["의 어느 것에 곱하여도 자연수가 되는 ", " 가운데 어느 수에 곱해도 자연수가 되게 하는 "], ["모두 자연수가 되게 하는 ", "전부 자연수가 되도록 만드는 "], ["값이 아닌 것을 ", "값이 될 수 없는 것을 "], ["소인수분해 할 때,", "소인수분해를 할 때,"], ["소인수분해할 때,", "소인수분해를 할 때,"], ["지수를 ", "지수 값을 "], ["가장 가까운 정수를 ", "제일 가까이 위치한 정수를 "], ["의 역수와 ", "의 역수에 대하여 "], ["의 역수의 곱을 ", "의 역수를 곱한 결과를 "], ["두 자리 자연수가 있다.", "두 자리로 이루어진 자연수가 존재한다."], ["십의 자리 숫자와 일의 자리 숫자를 바꾸면 ", "십의 자리와 일의 자리 숫자를 서로 맞바꾸면 "], ["처음 수보다 ", "원래의 수보다 "], ["좌표평면 위의 ", "좌표평면상에 위치한 "], ["꼭짓점으로 하는 ", "꼭짓점으로 삼는 "], ["올리기로 했다.", "게시하기로 약속했다."], ["구하였더니 ", "계산하였더니 "], ["이었다.", "으로 나왔다."], ["의 총수를 구하여라.", "의 총 개수를 구하여라."], ["로 가는 데 소요된 시간과 ", "로 이동할 때 걸리는 시간과 "], ["는 각각 ", "가 차례대로 "], [" 위의 점이다.", " 위에 놓인 점이다."], [" 중 한 수에 ", " 가운데 한 개의 수에 "], ["을 모두 자연수가 ", "이 모두 자연수가 "], ["자연수 $n$의 ", "자연수 $n$이 가질 수 있는 "], ["양수를 ", "양의 유리수를 "], ["분수를 ", "기약분수를 "], ["다음 도수분포표는 ", "아래에 정리된 도수분포표는 "], ["다음을 모두 만족시키는 ", "아래의 세 조건을 전부 만족하는 "], ["입체도형의 이름을 ", "입체도형이 무엇인지 "], ["수학 점수를 조사하였더니 ", "수학 성적을 집계한 결과 "], ["상대도수의 비를 ", "상대도수의 비율을 "], ["어느 중학교의 ", "한 중학교의 "], ["남학생과 여학생은 각각 ", "남학생 수와 여학생 수가 차례대로 "], ["항상 옳은 등식을 ", "언제나 성립하는 등식을 "], ["면의 개수가 ", "전체 면의 수가 "], ["모서리의 개수와 꼭짓점의 개수의 합을 ", "모서리 수와 꼭짓점 수를 합한 값을 "], ["도수분포다각형을 보고, ", "도수분포다각형에서 "], ["다음 보기에서 ", "제시된 보기 가운데 "], ["상대도수다각형으로 나타내었다.", "상대도수다각형 형태로 그렸다."], ["상대도수 분포를 나타내었다.", "상대도수 분포 그래프를 그렸다."], ["하루 평균 동영상 시청 시간 분포를 ", "일일 평균 영상 시청 시간의 분포를 "], ["전체 학생 수가 서로 다른 두 학급 ", "전체 인원이 각기 다른 두 반 "], ["전체 도수의 비는 ", "총 도수의 비율이 "], ["같은 계급에서 도수의 비는 ", "동일한 계급에 속한 도수의 비율이 "], ["가장 간단한 자연수의 비로 ", "가장 작은 자연수의 비율로 "], ["몸무게를 조사한 결과,", "체중을 조사해 보니"], ["계급의 학생 수가 ", "계급에 속하는 학생이 "], ["회원 수는 모두 ", "전체 회원이 총 "], ["더 많다. 남자 회원 수를 ", "많을 때, 남자 회원이 몇 명인지 "], ["환경 정화 활동을 하면 ", "봉사 활동을 진행하면 "], ["걸리는 날수를 ", "소요되는 일수를 "], ["압력 $x$기압에 반비례한다.", "압력 $x$기압과 반비례 관계를 이룬다."], ["두 반 ", "두 개의 반 "], ["에 관한 상대도수 분포표이다.", "을 정리한 상대도수 분포표이다."], ["조사한 것이다.", "조사해 정리한 표이다."], ["도수분포다각형의 일부가 찢어져 보이지 않는다.", "도수분포다각형 가운데 일부 구간이 훼손되어 가려져 있다."], ["컴퓨터 한글 타수를 ", "한글 타자 속도를 "], ["선분의 길이가 $", "주어진 선분 중 길이가 $"], ["모두 짝 지은 것을 ", "전부 짝지은 것을 "], ["으로 나타낸 것을 ", " 꼴로 표현한 것을 "], ["을 소인수분해하여 ", "을 소인수들의 곱으로 분해하여 "], ["다음 일차방정식의 해 ", "아래에 주어진 일차방정식을 푸는 해 "], ["다음 방정식 ㄱ~ㅁ 중 ", "아래에 제시된 방정식 ㄱ~ㅁ 가운데 "], ["어느 교회에서 ", "한 교회에서 "], ["주민들에게 선물을 전달하는데 ", "이웃들에게 선물 상자를 나누어 줄 때 "], ["다항식 ", "주어진 다항식 "], ["상수항을 ", "상수항의 값을 "], ["정가가 $x$만 원인 전자제품의 ", "정가가 $x$만 원으로 책정된 전자제품의 "], ["판매 가격을 선택하시오.", "실제 판매 금액이 얼마인지 선택하시오."], ["밑면의 반지름이 ", "밑면 반지름의 길이가 "], ["원뿔 모양의 그릇에 ", "원뿔 형태로 된 용기에 "], ["일주일 동안 운동 시간을 ", "주간 운동 시간을 "], ["상대도수의 분포를 나타낸 그래프를 보고,", "상대도수 분포 그래프를 바탕으로"], ["상대도수 그래프를 보고,", "상대도수 분포 그래프를 바탕으로"], ["길이가 $", "네 선분의 길이가 각각 $"], ["인 네 선분 중 ", "인 네 개의 선분 가운데 "], ["서로 다른 세 선분으로 만들 수 있는 삼각형은 ", "서로 다른 세 개의 선분을 골라 만들 수 있는 삼각형이 "], ["같은 온도에서 기체의 부피 ", "일정한 온도에서 기체의 부피 "], ["기압에 반비례한다.", "기압과 반비례 관계를 이룬다."], ["어떤 기체의 부피가 ", "어느 기체의 부피가 "], ["일 때 압력은 ", "인 경우 압력은 "], ["일 때 압력을 ", "인 경우의 압력을 "], ["어떤 정다면체는 ", "어느 정다면체는 "], ["모든 면이 서로 합동인 정삼각형이고,", "각 면이 전부 합동인 정삼각형으로 이루어져 있으며,"], ["각 꼭짓점에 ", "한 꼭짓점마다 "], ["이 정다면체를 ", "이 입체도형을 "], ["한 꼭짓점에서 그을 수 있는 대각선의 개수가 ", "하나의 꼭짓점에서 그을 수 있는 대각선 수가 "], ["다각형의 전체 대각선 수를 ", "다각형에서 대각선의 총 개수를 "], ["다음 계산식 중 옳은 식의 ", "아래에 제시된 계산식 가운데 계산 결과가 바른 식의 "], ["어느 다각형의 꼭짓점 수를 ", "어떤 다각형에서 꼭짓점의 개수를 "], ["한 꼭짓점에서 그을 수 있는 대각선 수를 ", "한 꼭짓점에서 그은 대각선의 개수를 "], ["생기는 삼각형 수를 ", "만들어지는 삼각형의 개수를 "], ["만족하는 다각형을 ", "만족시키는 다각형이 무엇인지 "], ["사흘 동안 학습지 한 묶음의 문제를 모두 풀었다.", "3일 동안 문제집 한 권의 문항을 전부 풀었다."], ["첫째 날에는 전체 문제의 ", "첫날에는 전체 문항의 "], ["둘째 날에는 전체 문제의 ", "둘째 날에는 전체 문항의 "], ["이 학습지의 전체 문제 수를 ", "이 문제집의 전체 문항 수를 "]];
  for (let i = 0; i < rules.length; i++) {
    const [a, b] = rules[i];
    if (s.includes(a)) s = s.split(a).join(b);
  }
  s = s.replace(/일 때,/g, '인 경우,');
  s = s.replace(/이라 할 때,/g, '이라고 하면,');
  s = s.replace(/라고 할 때,/g, '라 하면,');
  s = s.replace(/에 대하여 /g, '에 관하여 ');
  s = s.replace(/에 대해 /g, '에 관해 ');
  s = s.replace(/으로 나눈 나머지/g, '로 나누었을 때의 나머지');
  s = s.replace(/\uE000(\d+)\uE001/g, (_, idx) => tokens[Number(idx)]);
  return s;
}

// === _localizeProblem START ===
function _localizeProblem(res) {
  if (!res || typeof res !== 'object') return res;
  const NAMES_NB = ["수아", "현우", "민수", "윤호", "민지", "지우", "지호", "민서", "민호", "준호", "준희", "지유", "민재", "태호", "시우", "혜수", "지혜", "태희", "민규", "서아", "주희", "윤서", "미희", "은서", "유나", "현서", "승우", "정우", "현수", "지희", "경수", "예지", "준우", "은지", "주호", "은주", "진희", "찬우", "선아", "지아", "예나", "서우", "연우", "건우", "선우", "진우", "시후", "동하", "규하", "서하", "철수", "영희", "영수", "수지", "세아", "채아", "다혜", "예서", "소희", "보미", "소미", "재희", "도희", "도하", "연서", "동규", "가희", "나래", "다해", "라희", "아라", "하리", "수하", "유하", "시하", "태하", "규리", "다희", "건희", "찬희", "승희", "경희", "영서", "민하", "준하", "태우", "재우"];
  const NAMES_B = ["도윤", "지민", "하은", "서준", "예진", "태현", "채원", "서연", "예준", "찬솔", "민준", "재훈", "수진", "지안", "지성", "한빛", "상민", "지연", "지훈", "혜진", "동진", "수빈", "원준", "미란", "태민", "정민", "서진", "성진", "다현", "세영", "하린", "수민", "태성", "미진", "서윤", "재석", "영민", "혜정", "민성", "승현", "경민", "준영", "미영", "나은", "하진", "주형", "지윤", "현진", "소민", "현민", "민정", "하준", "주원", "우진", "현준", "승민", "지환", "도현", "태윤", "재현", "재민", "성민", "성현", "성훈", "동현", "강민", "찬영", "민혁", "민석", "준혁", "승훈", "하윤", "서현", "예은", "예린", "소윤", "유진", "수현", "지원", "나연", "다은", "소연", "채윤", "시은", "가은", "세은", "주은", "아린", "아윤", "지율", "소율", "다인", "한솔", "한결", "라온", "유준", "시윤", "은빈", "가빈", "다빈", "하람", "가람", "나윤"];
  const NOUN_GROUPS = [["도서관", "체육관", "박물관", "미술관", "과학관", "수영장", "운동장", "식물원", "동물원", "영화관", "수족관", "캠핑장", "공연장", "전시장", "복지관", "학원", "공원"], ["문구점", "편의점", "서점", "빵집", "식당", "시장", "화방", "약국"], ["수박", "레몬", "멜론", "자몽"], ["연필", "볼펜", "공책", "형광펜", "필통", "색연필", "수첩", "사인펜"], ["사탕", "초콜릿", "도넛", "머핀", "푸딩", "마카롱", "와플", "베이글"], ["튤립", "카네이션", "백합", "목련", "연꽃", "동백", "벚꽃"], ["소설책", "만화책", "동화책", "위인전", "수필집", "과학책", "역사책"], ["구슬", "바둑돌", "조약돌"], ["마트", "카페", "놀이터", "약수터", "휴게소", "보건소"], ["사과", "포도", "딸기", "복숭아", "바나나", "오렌지", "키위", "망고", "자두", "체리", "참외"], ["지우개", "노트", "색종이", "스티커", "메모지"], ["과자", "쿠키", "젤리", "케이크", "파이", "타르트", "카스텔라", "크래커"], ["우유", "주스", "음료수", "두유", "코코아", "식혜", "보리차"], ["장미", "국화", "개나리", "진달래", "코스모스", "해바라기", "라벤더"]];
  const HOME_BASE_B = ['자택', '별장', '민박'];
  const HOME_BASE_ALL = ['자택', '숙소', '본가'];
  const ELDER_HOME = ['외할머니 댁', '이모 댁', '고모 댁', '삼촌 댁'];

  const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pickRand = arr => arr[Math.floor(Math.random() * arr.length)];

  // Extract visible text from SVG including 1-char <text> sequences
  function extractSvgText(svg) {
    if (typeof svg !== 'string') return '';
    let out = '';
    const re = /<text\b[^>]*>([^<]*)<\/text>/g;
    let m;
    while ((m = re.exec(svg)) !== null) {
      out += m[1];
    }
    return out + ' ' + svg.replace(/<[^>]+>/g, ' ');
  }

  // Collect all text to build a single consistent mapping per problem
  const parts = [];
  for (const k of ['stem', 'question', 'solution', 'explanation', 'answer']) {
    if (typeof res[k] === 'string') parts.push(res[k]);
  }
  if (Array.isArray(res.choices)) {
    for (const c of res.choices) {
      if (typeof c === 'string') parts.push(c);
      else if (c && typeof c.text === 'string') parts.push(c.text);
    }
  }
  for (const k of ['figure', 'svg']) {
    if (typeof res[k] === 'string') parts.push(extractSvgText(res[k]));
  }
  const corpus = parts.join('\n');
  if (!corpus) return res;

  // Mask LaTeX math $...$ before scanning
  const corpusNoMath = corpus.replace(/\$[^$]*\$/g, ' ');

  // Particle suffix regex for Korean word boundary matching
  const NAME_TAIL = '(?=(?:이?(?:는|은|가|와|과|의|를|을|에게|한테|보다|도|만|랑|이랑|네|씨|군|양|야|아|께|께서|처럼|부터|까지|마저|조차|밖에)(?![가-힣])|이(?=[^가-힣]|$)|[^가-힣]|$))';
  const NOUN_TAIL = '(?=(?:은|는|이|가|을|를|의|에|에서|에게|으로|로|와|과|도|만|까지|부터|보다|처럼|마다|이나|나|이라도|라도|랑|이랑|하고|쪽|앞|뒤|옆|안|밖|속|위|아래|값|수|개|원|명|권|송이|자루|봉지|상자|병|잔|통|판|묶음|세트|들){0,3}(?:[^가-힣]|$))';

  const map = new Map();
  const used = new Set();

  // 1. Scan & map names (2-char -> 2-char, same batchim, no collisions)
  const foundNB = [];
  for (const name of NAMES_NB) {
    if (corpusNoMath.includes(name)) { used.add(name);
      const re = new RegExp('(?<![가-힣])' + escRe(name) + NAME_TAIL);
      if (re.test(corpusNoMath) && corpusNoMath.split(name).length - 1 === (corpusNoMath.match(new RegExp(re.source, 'g')) || []).length) {
        foundNB.push(name);
        used.add(name);
      }
    }
  }
  const foundB = [];
  for (const name of NAMES_B) {
    if (corpusNoMath.includes(name)) { used.add(name);
      const re = new RegExp('(?<![가-힣])' + escRe(name) + NAME_TAIL);
      if (re.test(corpusNoMath) && corpusNoMath.split(name).length - 1 === (corpusNoMath.match(new RegExp(re.source, 'g')) || []).length) {
        foundB.push(name);
        used.add(name);
      }
    }
  }

  for (const name of foundNB) {
    const pool = NAMES_NB.filter(x => !used.has(x));
    if (pool.length > 0) {
      const repl = pickRand(pool);
      map.set(name, { repl, isName: true });
      used.add(repl);
    }
  }
  for (const name of foundB) {
    const pool = NAMES_B.filter(x => !used.has(x));
    if (pool.length > 0) {
      const repl = pickRand(pool);
      map.set(name, { repl, isName: true });
      used.add(repl);
    }
  }

  // 2. Scan & map category nouns (same category & same batchim, no collisions)
  for (const grp of NOUN_GROUPS) {
    const found = [];
    for (const w of grp) {
      if (corpusNoMath.includes(w)) { used.add(w);
        const re = new RegExp('(?<![가-힣])' + escRe(w) + NOUN_TAIL);
        if (re.test(corpusNoMath) && corpusNoMath.split(w).length - 1 === (corpusNoMath.match(new RegExp(re.source, 'g')) || []).length) {
          found.push(w);
          used.add(w);
        }
      }
    }
    for (const w of found) {
      const pool = grp.filter(x => !used.has(x));
      if (pool.length > 0) {
        const repl = pickRand(pool);
        map.set(w, { repl, isName: false });
        used.add(repl);
      }
    }
  }

  // 3. Contextual home phrases (never bare '집'!)
  const hasJibeuro = /(?<![가-힣])집으로(?![가-힣])/.test(corpusNoMath);
  const hasHomeCtx = hasJibeuro || /(?<![가-힣])집(?:에서|까지| 앞)(?![가-힣])/.test(corpusNoMath);
  const homeBase = hasHomeCtx ? pickRand(hasJibeuro ? HOME_BASE_B : HOME_BASE_ALL) : null;
  const hasHalmeoni = corpusNoMath.includes('할머니 댁');
  const elderRepl = hasHalmeoni ? pickRand(ELDER_HOME) : null;

  if (map.size === 0 && !homeBase && !elderRepl) return res;

  // Precompile replacement regexes (longest first)
  const entries = Array.from(map.entries()).sort((a, b) => b[0].length - a[0].length);
  const compiled = entries.map(([orig, info]) => ({
    orig,
    repl: info.repl,
    re: new RegExp('(?<![가-힣])' + escRe(orig) + (info.isName ? NAME_TAIL : NOUN_TAIL), 'g')
  }));

  function replacePlainText(str) {
    if (typeof str !== 'string' || !str) return str;
    // Protect LaTeX $...$ and HTML tags
    const tokens = [];
    let s = str.replace(/(\$[^$]*\$|<[^>]*>)/g, m => {
      tokens.push(m);
      return `\uE010${tokens.length - 1}\uE011`;
    });
    // Single-pass token substitution to prevent chain-replacement (A->B then B->C)
    const ph = [];
    for (const item of compiled) {
      if (s.includes(item.orig)) {
        s = s.replace(item.re, () => {
          ph.push(item.repl);
          return `\uE012${ph.length - 1}\uE013`;
        });
      }
    }
    if (homeBase) {
      s = s.replace(/(?<![가-힣])집(에서|까지|으로| 앞)(?![가-힣])/g, (_, tail) => {
        ph.push(homeBase + tail);
        return `\uE012${ph.length - 1}\uE013`;
      });
    }
    if (elderRepl) {
      s = s.replace(/할머니 댁/g, () => {
        ph.push(elderRepl);
        return `\uE012${ph.length - 1}\uE013`;
      });
    }
    if (ph.length > 0) {
      s = s.replace(/\uE012(\d+)\uE013/g, (_, i) => ph[Number(i)]);
    }
    if (tokens.length > 0) {
      s = s.replace(/\uE010(\d+)\uE011/g, (_, i) => tokens[Number(i)]);
    }
    return s;
  }

  function replaceSvg(svg) {
    if (typeof svg !== 'string' || !svg) return svg;
    // 1. Replace normal text nodes inside tags (e.g. <text>민서</text>)
    let s = svg.replace(/>([^<]+)</g, (m, txt) => {
      if (!/[가-힣]/.test(txt)) return m;
      return '>' + replacePlainText(txt) + '<';
    });
    // 2. Replace consecutive 1-char <text ...>c</text> sequences (PT.drawCoordPlaneK22A)
    const textTagRe = /(<text\b[^>]*>)([가-힣])(<\/text>)/g;
    const nodes = [];
    let m;
    while ((m = textTagRe.exec(s)) !== null) {
      const xm = m[1].match(/\bx="([^"]+)"/);
      const ym = m[1].match(/\by="([^"]+)"/);
      nodes.push({
        start: m.index,
        end: m.index + m[0].length,
        open: m[1],
        ch: m[2],
        close: m[3],
        x: xm ? parseFloat(xm[1]) : NaN,
        y: ym ? parseFloat(ym[1]) : NaN
      });
    }
    if (nodes.length >= 2) {
      // Group strictly adjacent <text> tags on the same line (same y, close x)
      const runs = [];
      let cur = [nodes[0]];
      for (let i = 1; i < nodes.length; i++) {
        const prev = nodes[i - 1], nxt = nodes[i];
        const gap = s.slice(prev.end, nxt.start);
        const sameLine = (isNaN(prev.x) || isNaN(nxt.x) || isNaN(prev.y) || isNaN(nxt.y))
          ? true
          : (Math.abs(nxt.y - prev.y) < 2.5 && (nxt.x - prev.x) > 0 && (nxt.x - prev.x) < 28);
        if (/^\s*$/.test(gap) && sameLine) {
          cur.push(nxt);
        } else {
          if (cur.length >= 2) runs.push(cur);
          cur = [nxt];
        }
      }
      if (cur.length >= 2) runs.push(cur);

      // Apply replacements right-to-left on char runs (same-length words only so x coords stay exact)
      const edits = [];
      for (const run of runs) {
        const word = run.map(n => n.ch).join('');
        for (const item of compiled) {
          if (item.orig.length === item.repl.length && word.includes(item.orig)) {
            let pos = 0;
            while ((pos = word.indexOf(item.orig, pos)) !== -1) {
              // Check boundary within the run
              const beforeOk = (pos === 0);
              const afterOk = (pos + item.orig.length === word.length) || /^(?:이|는|은|가|와|과|의|를|을|도|만)$/.test(word.slice(pos + item.orig.length));
              if (beforeOk && afterOk) {
                for (let k = 0; k < item.orig.length; k++) {
                  const nd = run[pos + k];
                  edits.push({ start: nd.start, end: nd.end, rep: nd.open + item.repl[k] + nd.close });
                }
              }
              pos += item.orig.length;
            }
          }
        }
      }
      if (edits.length > 0) {
        edits.sort((a, b) => b.start - a.start);
        for (const e of edits) {
          s = s.slice(0, e.start) + e.rep + s.slice(e.end);
        }
      }
    }
    return s;
  }

  for (const k of ['stem', 'question', 'solution', 'explanation', 'answer']) {
    if (typeof res[k] === 'string') res[k] = replacePlainText(res[k]);
  }
  if (Array.isArray(res.choices)) {
    res.choices = res.choices.map(c => {
      if (typeof c === 'string') return replacePlainText(c);
      if (c && typeof c.text === 'string') return { ...c, text: replacePlainText(c.text) };
      return c;
    });
  }
  for (const k of ['figure', 'svg']) {
    if (typeof res[k] === 'string') res[k] = replaceSvg(res[k]);
  }
  return res;
}
// === _localizeProblem END ===

const __F1_F={
"f1_72_04_01_m1_f11a_u5_2_1_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n1 = pick([3,4,5,6]), n2 = pick([3,4,5,6]), n3 = pick([3,4,5]);
      const p1 = polyProps(n1, 'prism'), p2 = polyProps(n2, 'pyr'), p3 = polyProps(n3, 'frustum');
      const s1 = svgNGonPrism(n1, {W:130, H:120});
      const s2 = svgNGonPyramid(n2, {W:130, H:120});
      const s3 = svgNGonFrustum(n3, {W:130, H:120});
      const fig = svgPanelRow([s1, s2, s3], ['', '', ''], {cellW:130, cellH:125});
      const ans = p1.f + p2.f + p3.f;
      return {
        stem: `다음 그림에서 세 입체도형의 면의 개수의 합을 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `세 입체도형은 순서대로 ${p1.name}, ${p2.name}, ${p3.name}이다.\n면의 개수는 각각 $${p1.f}$, $${p2.f}$, $${p3.f}$이므로 합은 $${p1.f}+${p2.f}+${p3.f}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_1_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const polys = shuffle(['오각뿔','삼각기둥','육각뿔대','사각기둥','칠각뿔','정팔면체','사각뿔대']);
      const nonPolys = shuffle(['원기둥','구','원뿔','원뿔대','반구']);
      const k = randInt(2, 4);
      const items = shuffle([...polys.slice(0, k).map(x=>({name:x, ok:true})), ...nonPolys.slice(0, 6-k).map(x=>({name:x, ok:false}))]);
      const listStr = items.map((it, i) => `${KOR_MARKS[i]} ${it.name}`).join('　');
      const okNames = items.filter(x=>x.ok).map(x=>x.name).join(', ');
      const mc = mcFrom(k, [1,2,3,4,5].filter(x=>x!==k), x=>`$${x}$개`);
      return {
        stem: `다음 도형 중 평면으로만 둘러싸인 다면체는 모두 몇 개인지 고르시오.\n${listStr}`,
        ...mc,
        solution: `다면체는 다각형인 면으로만 둘러싸인 입체도형이다.\n해당하는 도형은 ${okNames}으로 모두 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_1_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const nF = pick([3,4,5,6,7]);
      const correct = kPolyName(nF, 'frustum');
      const wrongs = [kPolyName(pick([4,5,6,7]), 'prism'), kPolyName(pick([4,5,6,7]), 'pyr'), '원기둥', '반구', '원뿔대'];
      const mc = mcFrom(correct, wrongs);
      return {
        stem: `다음 중 옆면의 모양이 사다리꼴인 입체도형을 고르시오.`,
        ...mc,
        solution: `각뿔대의 옆면은 모두 사다리꼴이다.\n따라서 옆면의 모양이 사다리꼴인 다면체는 ${correct}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_1_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n1 = pick([3,4,5]);
      const trues = [
        '각기둥의 두 밑면은 서로 평행하고 합동이다.',
        '각뿔대의 두 밑면은 서로 평행하다.',
        '각뿔의 옆면의 모양은 모두 삼각형이다.',
        `${kPolyName(n1, 'prism')}의 면은 $${n1+2}$개이다.`
      ];
      const falses = [
        '각뿔의 밑면은 두 개이다.',
        '각뿔대의 옆면은 삼각형이다.',
        '각뿔대의 두 밑면은 합동이다.',
        `${kPolyName(n1, 'prism')}의 면은 $${n1+3}$개이다.`,
        '각기둥의 옆면의 모양은 삼각형이다.'
      ];
      const c = pick(trues);
      const mc = mcFrom(c, shuffle(falses).slice(0,4));
      return {
        stem: `다면체의 성질에 대한 다음 설명 중 옳은 것을 고르시오.`,
        ...mc,
        solution: `각기둥의 두 밑면은 평행하고 합동이며, 각뿔의 옆면은 삼각형, 각뿔대의 옆면은 사다리꼴이다.\n따라서 옳은 설명은 '${c}'이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_1_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const c = '정삼각형, 정사각형, 정오각형';
      const w = ['정삼각형, 정사각형', '정삼각형, 정오각형', '정사각형, 정육각형', '정삼각형, 정사각형, 정육각형', '정삼각형, 정오각형, 정육각형'];
      const mc = mcFrom(c, w);
      return {
        stem: `정다면체의 한 면이 될 수 있는 정다각형을 빠짐없이 나열한 것을 고르시오.`,
        ...mc,
        solution: `한 꼭짓점에 모이는 정다각형의 내각의 합은 $360^\\circ$보다 작아야 한다.\n따라서 정삼각형($60^\\circ$), 정사각형($90^\\circ$), 정오각형($108^\\circ$)만 가능하다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_1_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA);
      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));
      return {
        stem: `면이 ${p.shape}이고 한 꼭짓점에 면이 $${p.deg}$개 모이는 정다면체를 고르시오.`,
        ...mc,
        solution: `면의 모양이 ${p.shape}이고 한 꼭짓점에 $${p.deg}$개의 면이 모이는 정다면체는 ${p.name}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_1_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const revs = shuffle(['원기둥','원뿔','원뿔대','구','반구']);
      const nonRevs = shuffle(['사각기둥','오각뿔','삼각형','정십이면체','육각뿔대','사각형','정팔면체']);
      const k = randInt(2, 5);
      const total = 8;
      const items = shuffle([...revs.slice(0, k).map(x=>({name:x, ok:true})), ...nonRevs.slice(0, total-k).map(x=>({name:x, ok:false}))]);
      const listStr = items.map((it, i) => `${KOR_MARKS[i]} ${it.name}`).join('　');
      const okNames = items.filter(x=>x.ok).map(x=>x.name).join(', ');
      const mc = mcFrom(k, [1,2,3,4,5,6].filter(x=>x!==k), x=>`$${x}$개`);
      return {
        stem: `다음 도형 중 평면도형을 회전시켜 만들 수 있는 회전체는 모두 몇 개인지 고르시오.\n${listStr}`,
        ...mc,
        solution: `회전체는 원기둥, 원뿔, 원뿔대, 구, 반구 등 평면도형을 회전축을 중심으로 한 바퀴 돌려 만든 입체도형이다.\n해당하는 도형은 ${okNames}으로 모두 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_1_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { s3: 'cyl', p2: 'rect', name: '원기둥', desc: '직사각형' },
        { s3: 'cone', p2: 'rt_tri', name: '원뿔', desc: '직각삼각형' },
        { s3: 'frustum', p2: 'trap', name: '원뿔대', desc: '사다리꼴' },
        { s3: 'sphere', p2: 'semi', name: '구', desc: '반원' },
        { s3: 'cyl_cone', p2: 'tri_rect', name: '원기둥과 원뿔이 붙은 도형', desc: '직각삼각형과 직사각형이 붙은 도형' },
        { s3: 'hollow_cyl', p2: 'rect_offset', name: '속이 빈 원기둥', desc: '회전축에서 떨어진 직사각형' }
      ];
      const target = pick(pairs);
      const others = shuffle(pairs.filter(x=>x.s3!==target.s3)).slice(0,4);
      const all5 = shuffle([target, ...others]);
      const ansIdx = all5.indexOf(target);
      const topSvg = svg3DRev(target.s3);
      const botRow = svgPanelRow(all5.map(x=>svgRev2D(x.p2)), CIRCLED, {cellW:110, cellH:120});
      const fig = svgPanelRow([topSvg, botRow], ['[회전체]', ''], {cols:1, cellW:560, cellH:145});
      return {
        stem: `다음 그림에서 각 평면도형을 직선 $l$을 회전축으로 하여 한 바퀴 돌린다. 위의 회전체를 만드는 평면도형을 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `주어진 회전체는 ${target.name} 모양이므로 ${target.desc}을 회전축 $l$을 기준으로 돌린 ${CIRCLED[ansIdx]}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_1_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { s3: 'cyl', p2: 'rect', name: '원기둥' },
        { s3: 'cone', p2: 'rt_tri', name: '원뿔' },
        { s3: 'frustum', p2: 'trap', name: '원뿔대' },
        { s3: 'sphere', p2: 'semi', name: '구' },
        { s3: 'double_cone', p2: 'rt_tri_hyp', name: '두 원뿔을 붙인 도형' },
        { s3: 'cyl_cone', p2: 'tri_rect', name: '원기둥과 원뿔' }
      ];
      const chosen = shuffle(pairs).slice(0,5);
      const badIdx = randInt(0,4);
      const wrong3D = pick(pairs.filter(x=>x.s3!==chosen[badIdx].s3));
      const cells = chosen.map((it, i) => {
        const s3d = i === badIdx ? wrong3D.s3 : it.s3;
        return svgPanelRow([svgRev2D(it.p2, {W:110, H:110}), svg3DRev(s3d)], ['', ''], {cols:1, cellW:115, cellH:105});
      });
      const fig = svgPanelRow(cells, CIRCLED, {cols:5, cellW:120, cellH:235});
      return {
        stem: `다음 그림에서 평면도형을 직선 $l$을 축으로 한 바퀴 돌릴 때 생기는 회전체의 모양이 서로 맞지 않는 것을 고르시오.`,
        figure: fig,
        answer: CIRCLED[badIdx],
        solution: `${CIRCLED[badIdx]}의 평면도형을 직선 $l$을 축으로 회전하면 ${chosen[badIdx].name}이 생기므로 제시된 ${wrong3D.name}과 맞지 않는다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_1_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const mc = mcFrom('구', ['원기둥', '원뿔', '원뿔대', '반구']);
      return {
        stem: `어떤 평면으로 잘라도 생기는 단면의 모양이 항상 원인 회전체를 고르시오.`,
        ...mc,
        solution: `구는 어느 방향의 평면으로 잘라도 단면의 모양이 항상 원이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_1_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const cases = [
        { solid: '원뿔', cut: '회전축과 수직인 평면', ans: '원', w: ['이등변삼각형','사다리꼴','부채꼴','직사각형'] },
        { solid: '원뿔', cut: '회전축을 포함하는 평면', ans: '이등변삼각형', w: ['원','사다리꼴','부채꼴','직사각형'] },
        { solid: '원기둥', cut: '회전축을 포함하는 평면', ans: '직사각형', w: ['원','이등변삼각형','사다리꼴','타원'] },
        { solid: '원뿔대', cut: '회전축을 포함하는 평면', ans: '등변사다리꼴', w: ['원','이등변삼각형','직사각형','부채꼴'] }
      ];
      const c = pick(cases);
      const mc = mcFrom(c.ans, c.w);
      return {
        stem: `${c.solid}을 ${c.cut}으로 잘랐다. 잘린 단면의 모양을 고르시오.`,
        ...mc,
        solution: `${c.solid}을 ${c.cut}으로 자르면 단면의 모양은 ${c.ans}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_2_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const polys = shuffle(['육각기둥','사각뿔','정팔면체','오각뿔대','삼각기둥','칠각뿔','사각뿔대']);
      const nonPolys = shuffle(['반구','원기둥','원뿔','원뿔대','구']);
      const k = randInt(3, 5);
      const items = shuffle([...polys.slice(0, k).map(x=>({n:x, ok:true})), ...nonPolys.slice(0, 8-k).map(x=>({n:x, ok:false}))]);
      return {
        stem: `다음 입체도형 중 다면체의 개수를 구하시오.\n${items.map(x=>x.n).join(', ')}`,
        answer: String(k),
        solution: `다면체는 다각형인 면으로만 이루어진 입체도형이므로 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}의 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_2_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([3,4,5,6]);
      const p = polyProps(n, 'frustum');
      const fig = svgNGonFrustum(n);
      const correct = `${p.name}이고 면은 $${p.f}$개이다`;
      const wrongs = [
        `${p.name}이고 면은 $${p.f-1}$개이다`,
        `${kPolyName(n+1,'frustum')}이고 면은 $${n+3}$개이다`,
        `${kPolyName(n,'prism')}이고 면은 $${n+1}$개이다`,
        `${kPolyName(n,'pyr')}이고 면은 $${n+1}$개이다`
      ];
      const mc = mcFrom(correct, wrongs);
      return {
        stem: `다음 그림에서 입체도형의 이름과 면의 개수를 바르게 설명한 것을 고르시오.`,
        figure: fig,
        ...mc,
        solution: `두 밑면이 평행한 ${p.base}이고 옆면이 사다리꼴이므로 ${p.name}이다.\n면의 개수는 밑면 $2$개와 옆면 $${n}$개를 합해 $${p.f}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_2_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([4,5,6,7]);
      const c = `${kPolyName(n,'frustum')}의 옆면은 사다리꼴이다`;
      const w = [
        `${kPolyName(n,'prism')}의 옆면은 ${K_NUM_FACE[n]}각형이다`,
        `${kPolyName(n,'pyr')}의 옆면은 사다리꼴이다`,
        `${kPolyName(n-1,'prism')}의 옆면은 삼각형이다`,
        `${kPolyName(n-1,'pyr')}의 옆면은 직사각형이다`
      ];
      const mc = mcFrom(c, w);
      return {
        stem: `다음 중 다면체와 그 옆면의 모양이 바르게 짝지어진 것을 고르시오.`,
        ...mc,
        solution: `각기둥의 옆면은 직사각형, 각뿔의 옆면은 삼각형, 각뿔대의 옆면은 사다리꼴이다.\n따라서 옳은 것은 '${c}'이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_2_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n1 = pick([3,4,5]), n2 = pick([6,7,8]);
      const p1 = polyProps(n1, 'prism'), p2 = polyProps(n2, 'frustum');
      const ans = p2.e - p1.e;
      return {
        stem: `${p1.name}의 모서리의 개수를 $a$개, ${p2.name}의 모서리의 개수를 $b$개라 할 때, $b-a$의 값을 구하시오.`,
        answer: String(ans),
        solution: `${p1.name}의 모서리는 $a=3\\times${n1}=${p1.e}$, ${p2.name}의 모서리는 $b=3\\times${n2}=${p2.e}$이다.\n따라서 $b-a=${p2.e}-${p1.e}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const targetDeg = pick([3, 4, 5]);
      const cntNot = PLATONIC_DATA.filter(x => x.deg !== targetDeg).length;
      return {
        stem: `정사면체, 정육면체, 정팔면체, 정십이면체, 정이십면체 중에서 한 꼭짓점에 모인 면의 개수가 $${targetDeg}$개가 아닌 정다면체의 개수를 구하시오.`,
        answer: String(cntNot),
        solution: `한 꼭짓점에 모이는 면의 개수는 정사면체·정육면체·정십이면체가 $3$개, 정팔면체가 $4$개, 정이십면체가 $5$개이다.\n따라서 $${targetDeg}$개가 아닌 정다면체는 $${cntNot}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_2_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA);
      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));
      return {
        stem: `면의 모양이 ${p.shape}이고 한 꼭짓점에 모인 면의 개수가 $${p.deg}$개인 정다면체를 고르시오.`,
        ...mc,
        solution: `모든 면이 ${p.shape}이고 한 꼭짓점에 $${p.deg}$개의 면이 모이는 정다면체는 ${p.name}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_2_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const revs = shuffle(['반구','원뿔대','원기둥','원뿔','구']);
      const nonRevs = shuffle(['삼각기둥','정육면체','사각뿔대','오각뿔','정사면체']);
      const k = randInt(3, 5);
      const items = shuffle([...revs.slice(0, k).map(x=>({n:x, ok:true})), ...nonRevs.slice(0, 7-k).map(x=>({n:x, ok:false}))]);
      return {
        stem: `다음 입체도형 중 회전체의 개수를 구하시오.\n${items.map(x=>x.n).join(', ')}`,
        answer: String(k),
        solution: `회전체는 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}으로 모두 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_2_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { p2: 'rect_offset', s3: 'hollow_cyl', name: '속이 빈 원기둥' },
        { p2: 'trap', s3: 'frustum', name: '원뿔대' },
        { p2: 'tri_rect', s3: 'cyl_cone', name: '원기둥과 원뿔' },
        { p2: 'rt_tri_hyp', s3: 'double_cone', name: '두 원뿔을 맞댄 도형' },
        { p2: 'semi', s3: 'sphere', name: '구' },
        { p2: 'step_L', s3: 'step_cyl', name: '크기가 다른 두 원기둥' }
      ];
      const target = pick(pairs);
      const others = shuffle(pairs.filter(x=>x.s3!==target.s3)).slice(0,4);
      const all5 = shuffle([target, ...others]);
      const ansIdx = all5.indexOf(target);
      const topSvg = svgRev2D(target.p2);
      const botRow = svgPanelRow(all5.map(x=>svg3DRev(x.s3)), CIRCLED, {cellW:115, cellH:120});
      const fig = svgPanelRow([topSvg, botRow], ['[평면도형]', ''], {cols:1, cellW:580, cellH:145});
      return {
        stem: `다음 그림에서 색칠한 평면도형을 직선 $l$을 회전축으로 하여 한 바퀴 돌릴 때 생기는 입체도형을 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `주어진 평면도형을 직선 $l$을 회전축으로 하여 한 바퀴 돌리면 ${target.name} 모양이 되므로 정답은 ${CIRCLED[ansIdx]}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_2_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rights = ['원기둥 - 직사각형', '원뿔대 - 사다리꼴', '구 - 원', '원뿔 - 이등변삼각형'];
      const wrong = pick(['반구 - 원', '원뿔 - 직각삼각형', '원기둥 - 원', '원뿔대 - 삼각형']);
      const mc = mcFrom(wrong, rights);
      return {
        stem: `다음 중 회전체와 그 회전체를 회전축을 포함하는 평면으로 잘랐을 때 생기는 단면의 모양이 잘못 짝지어진 것을 고르시오.`,
        ...mc,
        solution: `회전축을 포함하는 평면으로 자른 단면은 원기둥은 직사각형, 원뿔은 이등변삼각형, 원뿔대는 등변사다리꼴, 구는 원, 반구는 반원이다.\n따라서 옳지 않은 것은 '${wrong}'이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_3_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const polys = shuffle(['정이십면체','사각뿔','육각기둥','삼각뿔대','구각뿔','정팔면체']);
      const revs = shuffle(['원기둥','원뿔','구','원뿔대','반구']);
      const flats = shuffle(['정삼각형','정오각형','반원','직사각형']);
      const a = randInt(3, 5), b = randInt(3, 4), c = 12 - a - b;
      const items = shuffle([
        ...polys.slice(0,a).map(x=>({n:x, t:'p'})),
        ...revs.slice(0,b).map(x=>({n:x, t:'r'})),
        ...flats.slice(0,c).map(x=>({n:x, t:'f'}))
      ]);
      const ans = a + b;
      const mc = mcFrom(ans, [ans-2, ans-1, ans+1, ans+2], x=>`$${x}$`);
      return {
        stem: `다음 도형 중 다면체인 것의 개수를 $a$개, 회전체인 것의 개수를 $b$개라 할 때, $a+b$의 값을 고르시오.\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join('　')}`,
        ...mc,
        solution: `평면도형(${items.filter(x=>x.t==='f').map(x=>x.n).join(', ')})은 입체도형이 아니다.\n다면체는 $${a}$개, 회전체는 $${b}$개이므로 $a+b=${a}+${b}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_3_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n1 = pick([3,4,5]), n2 = pick([4,5,6]), n3 = pick([4,5,6]);
      const p1 = polyProps(n1, 'prism'), p2 = polyProps(n2, 'pyr'), p3 = polyProps(n3, 'frustum');
      const headers = ['다면체', '면의 개수', '꼭짓점의 개수', '모서리의 개수'];
      const rows = [
        [p1.name, '(가)', String(p1.v), String(p1.e)],
        [p2.name, String(p2.f), '(나)', '(다)'],
        [p3.name, '(라)', String(p3.v), '(마)']
      ];
      const fig = svgTable(headers, rows, [96, 76, 86, 86]);
      const vals = [p1.f, p2.v, p2.e, p3.f, p3.e];
      const bad = p3.e + pick([2, 4, -2]);
      const mc = mcFrom(bad, shuffle(vals).slice(0,4), x=>`$${x}$`);
      return {
        stem: `다음 그림의 표에서 빈칸에 들어갈 수 중 옳지 않은 것을 고르시오.`,
        figure: fig,
        ...mc,
        solution: `(가)$=${p1.f}$, (나)$=${p2.v}$, (다)$=${p2.e}$, (라)$=${p3.f}$, (마)$=${p3.e}$이다.\n따라서 빈칸에 들어갈 수 없는 수는 $${bad}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_3_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([5,6,7,8,9]);
      const kind = pick(['pyr', 'prism', 'frustum']);
      const p = polyProps(n, kind);
      const wrongs = [kPolyName(n-1,kind), kPolyName(n, kind==='pyr'?'prism':'pyr'), kPolyName(n+1,kind), kPolyName(n,'frustum'===kind?'prism':'frustum')];
      const mc = mcFrom(p.name, wrongs);
      return {
        stem: `다음 조건을 모두 만족하는 입체도형을 고르시오.\n㈎ 다면체이다.　㈏ 옆면은 ${p.lat}이다.　㈐ 밑면의 모서리는 $${n}$개이다.`,
        ...mc,
        solution: `옆면이 ${p.lat}이고 밑면의 모서리가 $${n}$개(밑면이 ${p.base})인 다면체는 ${p.name}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_3_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const trues = [
        '정다면체는 모두 $5$가지이다.',
        '각 꼭짓점에 모인 면의 개수는 같다.',
        '정십이면체의 꼭짓점은 $20$개이다.',
        '정삼각형이 한 꼭짓점에 $4$개 모이는 정다면체는 정팔면체이다.',
        '정이십면체의 면은 정삼각형이다.'
      ];
      const bad = pick([
        '모든 정다면체의 면은 정육각형이다.',
        '정사면체의 모서리는 $8$개이다.',
        '정육면체의 한 꼭짓점에 모이는 면은 $4$개이다.'
      ]);
      const mc = mcFrom(bad, shuffle(trues).slice(0,4));
      return {
        stem: `정다면체에 대한 다음 설명 중 옳지 않은 것을 고르시오.`,
        ...mc,
        solution: `정다면체의 면은 정삼각형, 정사각형, 정오각형뿐이며 각 정다면체마다 고유한 면·꼭짓점·모서리 수를 가진다.\n따라서 옳지 않은 것은 '${bad}'이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_3_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA);
      const c = `${p.name}-${p.shape}, $${p.deg}$개`;
      const wrongs = PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>`${x.name}-${x.shape}, $${x.deg===3?4:3}$개`);
      const mc = mcFrom(c, wrongs);
      return {
        stem: `다음 중 정다면체와 면의 모양, 한 꼭짓점에 모인 면의 개수를 바르게 짝지은 것을 고르시오.`,
        ...mc,
        solution: `${p.name}은 면의 모양이 ${p.shape}이고 한 꼭짓점에 $${p.deg}$개의 면이 모인다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_3_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { s3: 'cyl_frustum', p2: 'trap_offset', name: '원뿔대 모양의 윗부분' },
        { s3: 'cyl_cone', p2: 'tri_rect', name: '원기둥과 원뿔' },
        { s3: 'hemi_cyl', p2: 'tri_qtr', name: '반구와 원기둥' },
        { s3: 'double_frustum', p2: 'step_L', name: '단차가 있는 회전체' },
        { s3: 'frustum', p2: 'trap', name: '원뿔대' },
        { s3: 'hollow_cyl', p2: 'rect_offset', name: '속이 빈 원기둥' }
      ];
      const target = pairs[randInt(1, 5)];
      const others = shuffle(pairs.filter(x=>x.s3!==target.s3)).slice(0,4);
      const all5 = shuffle([target, ...others]);
      const ansIdx = all5.indexOf(target);
      const topSvg = svg3DRev(target.s3);
      const botRow = svgPanelRow(all5.map(x=>svgRev2D(x.p2)), CIRCLED, {cellW:110, cellH:120});
      const fig = svgPanelRow([topSvg, botRow], ['[회전체]', ''], {cols:1, cellW:560, cellH:145});
      return {
        stem: `다음 그림에서 위쪽 회전체가 되도록 직선 $l$을 회전축으로 하여 $1$회전 시킬 평면도형을 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `회전축 $l$에 수직인 단면의 반지름 변화를 비교하면 위쪽 회전체를 만드는 평면도형은 ${CIRCLED[ansIdx]}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_3_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(2, 4), b = a * 2;
      const valid = ['frustum', 'cyl_cone', 'cyl_frustum', 'double_cone'];
      const bad = 'double_frustum';
      const all5 = shuffle([...valid, bad]);
      const ansIdx = all5.indexOf(bad);
      const trapSvg = svgRev2D('trap', {topLbl:`${a} cm`, botLbl:`${b} cm`, hLbl:`${b} cm`});
      const botRow = svgPanelRow(all5.map(k=>svg3DRev(k)), CIRCLED, {cellW:110, cellH:120});
      const fig = svgPanelRow([trapSvg, botRow], ['[사다리꼴]', ''], {cols:1, cellW:560, cellH:145});
      return {
        stem: `다음 그림에서 $AB=${a}\\,\\mathrm{cm}$, $BC=CD=${b}\\,\\mathrm{cm}$인 사다리꼴의 한 변을 회전축으로 하여 $1$회전 시킬 때, 생기는 회전체의 겨냥도가 아닌 것을 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `사다리꼴의 각 변을 회전축으로 돌리면 원뿔대 또는 원기둥·원뿔 조합이 생긴다.\n양 끝이 넓고 가운데가 오목하게 잘록한 ${CIRCLED[ansIdx]}의 모양은 어느 변을 축으로 해도 생기지 않는다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f11a_u5_2_3_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const valids = ['circle', 'ellipse', 'rect', 'parabola'];
      const bad = 'tri';
      const all5 = shuffle([...valids, bad]);
      const ansIdx = all5.indexOf(bad);
      const fig = svgPanelRow([svgCylinder('', '', {W:130, H:115}), svgPanelRow(all5.map(k=>svgShape2D(k)), CIRCLED, {cellW:105, cellH:105})], ['[원기둥]', ''], {cols:1, cellW:540, cellH:130});
      return {
        stem: `다음 그림에서 원기둥을 한 평면으로 자를 때 생길 수 없는 단면을 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `원기둥을 평면으로 자르면 원, 타원, 직사각형 등의 단면이 생길 수 있지만 삼각형(${CIRCLED[ansIdx]})은 생길 수 없다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_1_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([4,5,6]);
      const kind = pick(['prism', 'pyr', 'frustum']);
      const p = polyProps(n, kind);
      const fig = kind==='prism' ? svgNGonPrism(n) : (kind==='pyr' ? svgNGonPyramid(n) : svgNGonFrustum(n));
      const fName = kFaceName(p.f);
      const wrongs = [kFaceName(p.f-1), kFaceName(p.f+1), kFaceName(p.f+2), kFaceName(p.f+3)];
      const mc = mcFrom(fName, wrongs);
      return {
        stem: `다음 그림에서 입체도형은 몇 면체인지 고르시오.`,
        figure: fig,
        ...mc,
        solution: `주어진 입체도형은 ${p.name}이므로 면이 $${p.f}$개인 ${fName}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_1_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([4,5,6,7]);
      const p = polyProps(n, 'prism');
      const c = `${p.name}-${kFaceName(p.f)}`;
      const w = [
        `${kPolyName(n+1,'prism')}-${kFaceName(n+1)}`,
        `${kPolyName(n,'pyr')}-${kFaceName(n)}`,
        `${kPolyName(n,'frustum')}-${kFaceName(n+3)}`,
        `${kPolyName(n-1,'prism')}-${kFaceName(n+3)}`
      ];
      const mc = mcFrom(c, w);
      return {
        stem: `다음 중 입체도형과 그 다면체의 이름을 바르게 짝지은 것을 고르시오.`,
        ...mc,
        solution: `${p.name}은 밑면이 $2$개, 옆면이 $${n}$개이므로 면이 $${p.f}$개인 ${kFaceName(p.f)}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_1_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([4,5,6,7]);
      const c = `${kPolyName(n,'prism')}-직사각형`;
      const w = [
        `${kPolyName(n-1,'pyr')}-직사각형`,
        `직육면체-삼각형`,
        `${kPolyName(n+1,'frustum')}-삼각형`,
        `${kPolyName(n+1,'pyr')}-정사각형`
      ];
      const mc = mcFrom(c, w);
      return {
        stem: `다음 중 다면체와 옆면의 모양을 바르게 짝지은 것을 고르시오.`,
        ...mc,
        solution: `각기둥의 옆면은 직사각형이므로 '${c}'이 옳다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_1_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const bad = pick(['정십면체', '정팔각기둥', '정사각뿔', '정육각뿔', '정십사면체']);
      const mc = mcFrom(bad, shuffle(PLATONIC_DATA.map(x=>x.name)).slice(0,4));
      return {
        stem: `다음 중 정다면체가 아닌 것을 고르시오.`,
        ...mc,
        solution: `정다면체는 정사면체, 정육면체, 정팔면체, 정십이면체, 정이십면체의 $5$가지뿐이다.\n따라서 정다면체가 아닌 것은 ${bad}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_1_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const trues = [
        '정다면체의 각 면은 서로 합동인 정다각형이다.',
        '한 꼭짓점에 모이는 면의 수는 모두 같다.',
        '정이십면체의 각 면은 정삼각형이다.',
        '정다면체는 모두 다섯 종류이다.'
      ];
      const bad = pick([
        '한 꼭짓점에 모이는 면의 수가 가장 많은 정다면체는 정십이면체이다.',
        '정팔면체의 한 꼭짓점에 모이는 면의 수는 $3$개이다.',
        '정사면체와 정육면체는 모서리의 개수가 같다.'
      ]);
      const mc = mcFrom(bad, trues);
      return {
        stem: `다음 중 정다면체에 대한 설명으로 옳지 않은 것을 고르시오.`,
        ...mc,
        solution: `한 꼭짓점에 모이는 면이 가장 많은 정다면체는 정이십면체($5$개)이며, 정팔면체는 $4$개, 정사면체·정육면체·정십이면체는 $3$개이다.\n따라서 옳지 않은 것은 '${bad}'이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_1_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const revs = shuffle(['원기둥','반구','원뿔대','원뿔','구']);
      const nonRevs = shuffle(['육각기둥','삼각뿔','정십이면체','사각뿔대','오각기둥']);
      const k = randInt(2, 4);
      const items = shuffle([...revs.slice(0,k).map(x=>({n:x,ok:true})), ...nonRevs.slice(0,6-k).map(x=>({n:x,ok:false}))]);
      return {
        stem: `다음 입체도형 중 회전체인 것의 개수를 구하시오.\n${items.map(x=>x.n).join(', ')}`,
        answer: String(k),
        solution: `회전체는 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}으로 모두 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_1_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rights = ['구-원', '원뿔-이등변삼각형', '원기둥-직사각형', '원뿔대-사다리꼴'];
      const wrongPool = [
        ['반구-원', '반구를 회전축을 포함하는 평면으로 자르면 단면은 반원이다.'],
        ['원뿔-삼각뿔', '회전체를 평면으로 자른 단면은 평면도형이므로 원뿔의 단면은 이등변삼각형이다.'],
        ['원기둥-정사각형', '원기둥을 회전축을 포함하는 평면으로 자른 단면은 일반적으로 직사각형이다.'],
        ['원뿔대-직사각형', '원뿔대를 회전축을 포함하는 평면으로 자른 단면은 등변사다리꼴이다.']
      ];
      const [wrong, reason] = pick(wrongPool);
      const mc = mcFrom(wrong, rights);
      return {
        stem: `다음 중 회전체와 회전축을 포함하는 평면으로 자른 단면의 모양을 짝지은 것 중 옳지 않은 것을 고르시오.`,
        ...mc,
        solution: `${reason}\n따라서 옳지 않은 것은 '${wrong}'이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_1_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const mc = mcFrom('구', ['원기둥', '원뿔', '반구', '원뿔대']);
      return {
        stem: `어떤 평면으로 잘라도 단면이 항상 원인 회전체를 고르시오.`,
        ...mc,
        solution: `구는 어떤 방향의 평면으로 잘라도 단면이 항상 원이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_1_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([2,3,4,5]), b = pick([3,4,6]), len = pick([4,5,6,8]);
      const vol = (a * b * len) / 2;
      const fig = svgRectPrism(`${b} cm`, `${len} cm`, `${a} cm`, {water:'prism'});
      const mc = mcFrom(vol, [vol/2, vol*2, vol+6, vol*3], x=>`$${x}\\,\\mathrm{cm}^{3}$`);
      return {
        stem: `다음 그림에서 직육면체 모양의 그릇에 들어 있는 물의 양을 고르시오.`,
        figure: fig,
        ...mc,
        solution: `물의 단면은 밑변 $${b}\\,\\mathrm{cm}$, 높이 $${a}\\,\\mathrm{cm}$인 직각삼각형이므로 넓이는 $\\dfrac{1}{2}\\times${b}\\times${a}=${a*b/2}\\,\\mathrm{cm}^2$이다.\n길이가 $${len}\\,\\mathrm{cm}$인 삼각기둥이므로 부피는 $${a*b/2}\\times${len}=${vol}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_2_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n1 = pick([4,5,6,7]), n2 = pick([3,4,5,6]);
      const p1 = polyProps(n1, 'prism'), p2 = polyProps(n2, 'pyr');
      const ans = p1.f + p2.f;
      return {
        stem: `${p1.name}의 면의 개수를 $a$, ${p2.name}의 면의 개수를 $b$라 할 때, $a+b$의 값을 구하시오.`,
        answer: String(ans),
        solution: `${p1.name}의 면은 $a=${n1}+2=${p1.f}$개, ${p2.name}의 면은 $b=${n2}+1=${p2.f}$개이다.\n따라서 $a+b=${p1.f}+${p2.f}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_2_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([4,5,6]);
      const kind = pick(['prism', 'pyr', 'frustum']);
      const p = polyProps(n, kind);
      const fig = kind==='prism' ? svgNGonPrism(n) : (kind==='pyr' ? svgNGonPyramid(n) : svgNGonFrustum(n));
      const c = kFaceName(p.f);
      const mc = mcFrom(c, [kFaceName(p.f-1), kFaceName(p.f+1), kFaceName(p.f+2), kFaceName(p.f+4)]);
      return {
        stem: `다음 그림에서 주어진 입체도형이 몇 면체인지 고르시오.`,
        figure: fig,
        ...mc,
        solution: `주어진 도형은 ${p.name}이므로 면이 모두 $${p.f}$개인 ${c}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_2_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([4,5,6]);
      const p = polyProps(n, 'pyr');
      const c = `${p.name}$-${p.v}$`;
      const w = [
        `${kPolyName(3,'prism')}$-5$`,
        `${kPolyName(5,'prism')}$-12$`,
        `${kPolyName(6,'pyr')}$-6$`,
        `${kPolyName(3,'pyr')}$-5$`
      ];
      const mc = mcFrom(c, w);
      return {
        stem: `다음 중 다면체와 꼭짓점의 개수를 바르게 짝지은 것을 고르시오.`,
        ...mc,
        solution: `${n}각뿔의 꼭짓점은 밑면 $${n}$개와 각뿔의 꼭짓점 $1$개를 합쳐 $${p.v}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_2_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const trues = [
        '정팔면체의 꼭짓점은 $6$개이다.',
        '정사면체와 정팔면체의 한 면은 정삼각형이다.',
        '정이십면체의 한 면은 정삼각형이다.',
        '정다면체에는 정십이면체가 포함된다.'
      ];
      const bad = pick([
        '정십이면체의 한 꼭짓점에 모이는 면은 $5$개이다.',
        '정이십면체의 한 꼭짓점에 모이는 면은 $4$개이다.',
        '정팔면체의 모서리는 $10$개이다.'
      ]);
      const mc = mcFrom(bad, trues);
      return {
        stem: `다음 정다면체에 대한 설명 중 옳지 않은 것을 고르시오.`,
        ...mc,
        solution: `정십이면체는 한 꼭짓점에 정오각형 $3$개가 모이고, 정이십면체는 정삼각형 $5$개가 모인다.\n따라서 옳지 않은 것은 '${bad}'이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_2_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA.filter(x=>x.net==='dodeca'||x.net==='icosa'||x.net==='octa'));
      const fig = svgPlatonicNet(p.net);
      const trues = [
        `${p.name}이다.`,
        `모든 면은 ${p.shape}이다.`,
        `모서리의 개수는 $${p.e}$개이다.`,
        `꼭짓점의 개수는 $${p.v}$개이다.`
      ];
      const badDeg = p.deg === 3 ? 4 : 3;
      const bad = `한 꼭짓점에 모이는 면은 $${badDeg}$개이다.`;
      const mc = mcFrom(bad, trues);
      return {
        stem: `다음 그림에서 주어진 전개도로 만든 정다면체에 대한 설명으로 옳지 않은 것을 고르시오.`,
        figure: fig,
        ...mc,
        solution: `전개도를 접으면 ${p.name}가 되며, 한 꼭짓점에 모이는 면은 $${p.deg}$개이다.\n따라서 옳지 않은 것은 '${bad}'이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_2_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const revs = shuffle(['원기둥','구','원뿔','원뿔대','반구']);
      const nonRevs = shuffle(['사각뿔','오각기둥','삼각기둥','사각기둥','사각뿔대','정사면체']);
      const k = randInt(3, 5);
      const items = shuffle([...revs.slice(0,k).map(x=>({n:x,ok:true})), ...nonRevs.slice(0,9-k).map(x=>({n:x,ok:false}))]);
      return {
        stem: `다음 입체도형 중에서 회전체의 개수를 구하시오.\n${items.map(x=>x.n).join(', ')}`,
        answer: String(k),
        solution: `회전체는 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}으로 모두 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_2_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { p2: 'rect', s3: 'cyl', name: '원기둥' },
        { p2: 'rt_tri', s3: 'cone', name: '원뿔' },
        { p2: 'trap', s3: 'frustum', name: '원뿔대' },
        { p2: 'semi', s3: 'sphere', name: '구' },
        { p2: 'rect_offset', s3: 'hollow_cyl', name: '속이 빈 원기둥' },
        { p2: 'tri_rect', s3: 'cyl_cone', name: '원기둥과 원뿔' }
      ];
      const chosen = shuffle(pairs).slice(0,5);
      const badIdx = randInt(0,4);
      const wrong3D = pick(pairs.filter(x=>x.s3!==chosen[badIdx].s3));
      const cells = chosen.map((it, i) => svgPanelRow([svgRev2D(it.p2,{W:110,H:110}), svg3DRev(i===badIdx?wrong3D.s3:it.s3)], ['',''], {cols:1, cellW:115, cellH:105}));
      const fig = svgPanelRow(cells, CIRCLED, {cols:5, cellW:120, cellH:235});
      return {
        stem: `다음 그림에서 평면도형을 회전시켜 만든 입체도형의 연결이 옳지 않은 것을 고르시오.`,
        figure: fig,
        answer: CIRCLED[badIdx],
        solution: `${CIRCLED[badIdx]}의 평면도형을 회전축 $l$로 돌리면 ${chosen[badIdx].name}이 만들어지므로 옳지 않다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_2_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { s3: 'frustum', p2: 'trap', name: '원뿔대' },
        { s3: 'cyl_cone', p2: 'tri_rect', name: '원기둥+원뿔' },
        { s3: 'hemi_cyl', p2: 'tri_qtr', name: '반구+원뿔' },
        { s3: 'hollow_cyl', p2: 'rect_offset', name: '속이 빈 원기둥' },
        { s3: 'double_cone', p2: 'rt_tri_hyp', name: '두 원뿔' }
      ];
      const target = pick(pairs);
      const all5 = shuffle(pairs);
      const ansIdx = all5.indexOf(target);
      const topSvg = svg3DRev(target.s3);
      const botRow = svgPanelRow(all5.map(x=>svgRev2D(x.p2)), CIRCLED, {cellW:110, cellH:120});
      const fig = svgPanelRow([topSvg, botRow], ['[입체도형]', ''], {cols:1, cellW:560, cellH:145});
      return {
        stem: `다음 그림에서 주어진 입체도형은 어느 평면도형을 직선 $l$을 축으로 한 바퀴 회전시켜 만든 것인지 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `주어진 회전체의 단면 모양과 일치하는 평면도형은 ${CIRCLED[ansIdx]}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_2_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const valids = ['circle', 'ellipse', 'tri', 'parabola'];
      const bad = pick(['rect', 'ring']);
      const all5 = shuffle([...valids, bad]);
      const ansIdx = all5.indexOf(bad);
      const fig = svgPanelRow([svgCone('','','',{W:130,H:115}), svgPanelRow(all5.map(k=>svgShape2D(k)), CIRCLED, {cellW:105, cellH:105})], ['[원뿔]', ''], {cols:1, cellW:540, cellH:130});
      return {
        stem: `다음 그림에서 원뿔을 여러 평면으로 잘랐을 때 나오는 단면이 아닌 것을 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `원뿔을 평면으로 자르면 원, 타원, 이등변삼각형, 포물선 모양이 생길 수 있으나 ${CIRCLED[ansIdx]} 모양은 나오지 않는다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_3_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pSvgs = [()=>svgNGonPrism(4,{W:110,H:100}), ()=>svgNGonPyramid(4,{W:110,H:100}), ()=>svgNGonFrustum(3,{W:110,H:100}), ()=>svgPlatonic('octa')];
      const rSvgs = [()=>svgCylinder('','',{W:110,H:100,rx:28,ry:9}), ()=>svgCone('','','',{W:110,H:100}), ()=>svgSphere('','',{W:110,H:100,rPx:32})];
      const k = randInt(2, 4);
      const list = shuffle([...pSvgs.slice(0,k).map(fn=>({svg:fn(), ok:true})), ...rSvgs.slice(0,5-k).map(fn=>({svg:fn(), ok:false}))]);
      const fig = svgPanelRow(list.map(x=>x.svg), ['ㄱ','ㄴ','ㄷ','ㄹ','ㅁ'], {cellW:115, cellH:115});
      const mc = mcFrom(k, [1,2,3,4,5].filter(x=>x!==k), x=>`$${x}$개`);
      return {
        stem: `다음 그림에서 제시한 입체도형 중 다면체의 개수를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `다면체는 다각형인 면으로만 둘러싸인 입체도형이므로 그림에서 모두 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_3_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n1 = pick([3,4,5]), n2 = pick([4,5,6]), n3 = pick([4,5,6]);
      const p1 = polyProps(n1,'prism'), p2 = polyProps(n2,'pyr'), p3 = polyProps(n3,'frustum');
      const fig = svgPanelRow([svgNGonPrism(n1,{W:130,H:120}), svgNGonPyramid(n2,{W:130,H:120}), svgNGonFrustum(n3,{W:130,H:120})], ['','',''], {cellW:130, cellH:125});
      const ans = p1.f + p2.f + p3.f;
      const mc = numChoices(ans, [-3, -2, -1, 1, 2]);
      return {
        stem: `다음 그림에서 제시한 세 입체도형의 면의 개수의 합을 고르시오.`,
        figure: fig,
        ...mc,
        solution: `세 도형은 ${p1.name}(${p1.f}면), ${p2.name}(${p2.f}면), ${p3.name}(${p3.f}면)이므로 합은 $${p1.f}+${p2.f}+${p3.f}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_3_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([3,4,5]);
      const vTarget = 2 * n; // prism/frustum has 2n, pyr with (2n-1) base has 2n
      const same4 = [`${kPolyName(2*n-1,'pyr')}`, `${kPolyName(n,'frustum')}`, `${kPolyName(n,'prism')}`, `${n===4?'정육면체':kPolyName(n,'prism')}`];
      const unique4 = same4[3] === same4[2] ? [same4[0], same4[1], same4[2], '정팔면체'] : same4;
      // Clean deterministic set with v=8 or v=6
      const sets = [
        { same: ['칠각뿔','사각뿔대','정육면체','사각기둥'], diff: '육각뿔', vS: 8, vD: 7 },
        { same: ['오각뿔','삼각뿔대','삼각기둥','정팔면체'], diff: '오각기둥', vS: 6, vD: 10 },
        { same: ['구각뿔','오각뿔대','오각기둥','십각뿔대'.replace('십각뿔대','구각기둥').slice(0,0)+'구각뿔'.slice(0,0)], diff: '육각기둥', vS: 10, vD: 12 }
      ];
      const s = sets[randInt(0,1)];
      const mc = mcFrom(s.diff, s.same);
      return {
        stem: `다음 입체도형 중 꼭짓점의 개수가 나머지 넷과 다른 하나를 고르시오.`,
        ...mc,
        solution: `네 도형의 꼭짓점은 모두 $${s.vS}$개이고, ${s.diff}만 꼭짓점이 $${s.vD}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_3_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA);
      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));
      return {
        stem: `어떤 정다면체는 모든 면이 서로 합동인 ${p.shape}이고, 각 꼭짓점에 $${p.deg}$개의 면이 모인다. 이 정다면체를 고르시오.`,
        ...mc,
        solution: `한 면이 ${p.shape}이고 한 꼭짓점에 $${p.deg}$개의 면이 모이는 정다면체는 ${p.name}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_3_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([1, 2]);
      const valids = shuffle([0, 1]).slice(0, k);
      const invalids = Array(3 - k).fill(2);
      const all3 = shuffle([...valids, ...invalids]);
      const fig = svgPanelRow(all3.map(x=>svgTetNet(x)), ['ㄱ', 'ㄴ', 'ㄷ'], {cellW:140, cellH:115});
      return {
        stem: `다음 그림에서 정사면체의 전개도가 될 수 있는 것의 개수를 구하시오.`,
        figure: fig,
        answer: String(k),
        solution: `네 정삼각형을 접었을 때 한 꼭짓점에 $4$개의 면이 모이지 않고 면이 겹치지 않아야 정사면체가 된다.\n전개도가 될 수 있는 것은 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_3_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const mc = mcFrom('원기둥', ['구', '반구', '원뿔', '원뿔대']);
      return {
        stem: `회전축과 직각으로 만나는 평면으로 잘랐을 때, 자르는 위치가 달라도 단면의 모양과 크기가 같은 회전체를 고르시오.`,
        ...mc,
        solution: `원기둥을 회전축에 수직인 평면으로 자르면 자르는 위치에 관계없이 항상 밑면과 합동인 원이 나온다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1b_u5_2_3_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const trues = [
        '회전축을 포함하는 평면으로 자른 단면은 회전축에 대하여 선대칭이다.',
        '회전축에 수직인 평면으로 자른 단면의 경계는 원이다.',
        '회전체의 옆면을 이루는 선분을 모선이라 한다.',
        '회전축을 포함하도록 서로 다른 방향으로 잘라도 단면의 모양과 크기는 같다.'
      ];
      const badPool = [
        ['회전축에 수직인 평면으로 자른 단면은 자르는 위치와 관계없이 모두 합동이다.', '원뿔, 원뿔대, 구 등은 회전축에 수직인 평면으로 자르는 위치에 따라 단면인 원의 반지름이 달라지므로 항상 합동인 것은 아니다.'],
        ['원뿔의 회전축을 포함하는 단면은 직각삼각형이다.', '원뿔을 회전축을 포함하는 평면으로 자른 단면은 이등변삼각형이다.'],
        ['구의 회전축은 $1$개뿐이다.', '구는 중심을 지나는 모든 직선이 회전축이 되므로 회전축이 무수히 많다.']
      ];
      const [bad, reason] = pick(badPool);
      const mc = mcFrom(bad, trues);
      return {
        stem: `회전체의 성질을 설명한 문장 중 틀린 것을 고르시오.`,
        ...mc,
        solution: reason
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1c_u7_1_1_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const polys = shuffle(['오각기둥','삼각뿔','오각뿔대','정육면체','사각기둥']);
      const others = shuffle(['원뿔','육각형','구','원기둥','반원']);
      const k = pick([3, 4]);
      const items = shuffle([...polys.slice(0,k).map(x=>({n:x,ok:true})), ...others.slice(0,6-k).map(x=>({n:x,ok:false}))]);
      const okMarks = items.map((x,i)=>x.ok?KOR_PLAIN[i]:null).filter(Boolean).join(', ');
      const wrongs = [];
      for (let t=0; t<10; t++) {
        const sub = shuffle(KOR_PLAIN.slice(0,6)).slice(0, pick([2,3,4])).sort((a,b)=>KOR_PLAIN.indexOf(a)-KOR_PLAIN.indexOf(b)).join(', ');
        if (sub !== okMarks && !wrongs.includes(sub)) wrongs.push(sub);
      }
      const mc = mcFrom(okMarks, wrongs.slice(0,4));
      return {
        stem: `다음 도형 중에서 다면체에 해당하는 것만을 빠짐없이 묶은 것을 고르시오.\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join('　')}`,
        ...mc,
        solution: `다각형인 면으로만 둘러싸인 입체도형은 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}이므로 ${okMarks}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1c_u7_1_1_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([4,5,6]);
      const kind = pick(['prism','pyr','frustum']);
      const p = polyProps(n, kind);
      const fig = kind==='prism'?svgNGonPrism(n):(kind==='pyr'?svgNGonPyramid(n):svgNGonFrustum(n));
      const c = kFaceName(p.f);
      const mc = mcFrom(c, [kFaceName(p.f-1), kFaceName(p.f+1), kFaceName(p.f+2), kFaceName(p.f+3)]);
      return {
        stem: `다음 그림의 입체도형은 몇 면체인지 고르시오.`,
        figure: fig,
        ...mc,
        solution: `주어진 도형은 ${p.name}으로 면의 개수가 $${p.f}$개이므로 ${c}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1c_u7_1_1_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const targetF = pick([7, 8, 9]);
      const pool = [
        polyProps(targetF-2, 'prism'), polyProps(targetF-1, 'pyr'), polyProps(targetF-2, 'frustum'),
        polyProps(targetF-3, 'frustum'), polyProps(targetF, 'prism'),
        ...(targetF===8 ? [PLATONIC_DATA[2]] : [PLATONIC_DATA[3]])
      ];
      const items = shuffle(pool);
      const a = items.filter(x=>x.f===targetF).length;
      const b = items.filter(x=>x.lat==='사다리꼴').length;
      const ans = 2 * a - b;
      return {
        stem: `다음 여섯 다면체 중 면의 개수가 $${targetF}$인 다면체의 개수를 $a$, 옆면이 직사각형이 아닌 사다리꼴인 다면체의 개수를 $b$라 할 때, $2a-b$의 값을 구하시오.\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.name}`).join('　')}`,
        answer: String(ans),
        solution: `면이 $${targetF}$개인 다면체는 $${a}$개($a=${a}$), 옆면이 사다리꼴인 각뿔대는 $${b}$개($b=${b}$)이다.\n따라서 $2a-b=2\\times${a}-${b}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1c_u7_1_1_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rights = ['칠각뿔-삼각형', '오각기둥-직사각형', '육각뿔대-사다리꼴', '팔각기둥-직사각형'];
      const wrong = pick(['육각뿔-사각형', '사각뿔대-삼각형', '오각기둥-정사각형', '칠각기둥-삼각형']);
      const mc = mcFrom(wrong, rights);
      return {
        stem: `다면체와 옆면의 모양을 잘못 짝 지은 것을 고르시오.`,
        ...mc,
        solution: `각기둥의 옆면은 직사각형, 각뿔의 옆면은 삼각형, 각뿔대의 옆면은 사다리꼴이다.\n따라서 옳지 않은 것은 '${wrong}'이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1c_u7_1_1_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA);
      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));
      return {
        stem: `각 면이 모두 합동인 ${p.shape}이고 각 꼭짓점에 모인 면의 수가 $${p.deg}$인 정다면체의 이름을 고르시오.`,
        ...mc,
        solution: `각 면이 ${p.shape}이고 한 꼭짓점에 면이 $${p.deg}$개 모이는 정다면체는 ${p.name}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1c_u7_1_1_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const revs = shuffle(['원뿔','구','원뿔대','원기둥','반구']);
      const nonRevs = shuffle(['오각기둥','정팔면체','육각뿔','사각뿔대','정사면체']);
      const k = pick([3, 4]);
      const items = shuffle([...revs.slice(0,k).map(x=>({n:x,ok:true})), ...nonRevs.slice(0,6-k).map(x=>({n:x,ok:false}))]);
      const okMarks = items.map((x,i)=>x.ok?KOR_PLAIN[i]:null).filter(Boolean).join(', ');
      const wrongs = [];
      for (let t=0; t<12; t++) {
        const sub = shuffle(KOR_PLAIN.slice(0,6)).slice(0, pick([2,3,4])).sort((a,b)=>KOR_PLAIN.indexOf(a)-KOR_PLAIN.indexOf(b)).join(', ');
        if (sub !== okMarks && !wrongs.includes(sub)) wrongs.push(sub);
      }
      const mc = mcFrom(okMarks, wrongs.slice(0,4));
      return {
        stem: `다음 입체도형 중에서 회전체를 빠짐없이 묶은 것을 고르시오.\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join('　')}`,
        ...mc,
        solution: `회전체는 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}이므로 ${okMarks}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1c_u7_1_1_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { s3: 'cone', p2: 'rt_tri', name: '원뿔' },
        { s3: 'cyl', p2: 'rect', name: '원기둥' },
        { s3: 'frustum', p2: 'trap', name: '원뿔대' },
        { s3: 'sphere', p2: 'semi', name: '구' },
        { s3: 'cyl_cone', p2: 'tri_rect', name: '원기둥과 원뿔' }
      ];
      const target = pick(pairs);
      const all5 = shuffle(pairs);
      const ansIdx = all5.indexOf(target);
      const fig = svgPanelRow([svg3DRev(target.s3), svgPanelRow(all5.map(x=>svgRev2D(x.p2)), CIRCLED, {cellW:110, cellH:120})], ['[입체도형]', ''], {cols:1, cellW:560, cellH:145});
      return {
        stem: `다음 그림의 입체도형은 평면도형을 한 바퀴 회전시켜 만든 것이다. 각 보기에 표시된 직선을 회전축으로 할 때, 이 입체도형이 만들어지는 평면도형을 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `주어진 입체도형은 ${target.name}이므로 이를 만드는 평면도형은 ${CIRCLED[ansIdx]}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1c_u7_1_1_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { p2: 'trap', s3: 'frustum', name: '원뿔대' },
        { p2: 'rt_tri', s3: 'cone', name: '원뿔' },
        { p2: 'rect', s3: 'cyl', name: '원기둥' },
        { p2: 'semi', s3: 'sphere', name: '구' },
        { p2: 'tri_rect', s3: 'cyl_cone', name: '원기둥과 원뿔' }
      ];
      const target = pick(pairs);
      const all5 = shuffle(pairs);
      const ansIdx = all5.indexOf(target);
      const fig = svgPanelRow([svgRev2D(target.p2), svgPanelRow(all5.map(x=>svg3DRev(x.s3)), CIRCLED, {cellW:115, cellH:120})], ['[평면도형]', ''], {cols:1, cellW:580, cellH:145});
      return {
        stem: `다음 그림의 평면도형을 직선 $l$을 축으로 한 바퀴 회전시킬 때 생기는 입체도형을 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `평면도형을 직선 $l$을 축으로 회전시키면 ${target.name} 모양인 ${CIRCLED[ansIdx]}이 생긴다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1c_u7_1_1_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([4, 5, 6]);
      const hPyr = pick([6, 9, 12]);
      const nTimes = randInt(3, 6);
      const hPrism = (hPyr / 3) * nTimes;
      const s1 = svgNGonPyramid(4, {baseLbl:`${a} cm`, hLbl:`${hPyr} cm`, W:165, H:155});
      const s2 = svgRectPrism(`${a} cm`, `${a} cm`, `${hPrism} cm`, {W:175, H:155, bw:65, bd:34, bh:74, cx:45, cy:125});
      const fig = svgPanelRow([s1, s2], ['사각뿔 그릇', '사각기둥 그릇'], {cellW:180, cellH:170});
      return {
        stem: `다음 그림과 같은 사각뿔 모양의 그릇에 물을 가득 채운 후 사각기둥 모양의 그릇을 가득 채우려고 한다. 물을 몇 번 부어야 하는지 구하시오.`,
        figure: fig,
        answer: String(nTimes),
        solution: `사각뿔의 부피는 $\\dfrac{1}{3}\\times${a}^2\\times${hPyr}=${a*a*hPyr/3}\\,\\mathrm{cm}^3$, 사각기둥의 부피는 $${a}^2\\times${hPrism}=${a*a*hPrism}\\,\\mathrm{cm}^3$이다.\n따라서 $${a*a*hPrism}\\div${a*a*hPyr/3}=${nTimes}$번 부어야 한다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1c_u7_1_2_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const targetF = pick([6, 7, 8]);
      const allPool = [
        polyProps(4,'prism'), polyProps(5,'pyr'), polyProps(4,'frustum'),
        polyProps(5,'prism'), polyProps(6,'pyr'), polyProps(5,'frustum'),
        polyProps(6,'prism'), polyProps(7,'pyr'), polyProps(6,'frustum'),
        polyProps(3,'frustum'), polyProps(3,'prism')
      ];
      const goods = shuffle(allPool.filter(x=>x.f===targetF)).slice(0, 2);
      const bads = shuffle(allPool.filter(x=>x.f!==targetF)).slice(0, 4);
      const items = shuffle([...goods, ...bads]);
      const okMarks = items.map((x,i)=>x.f===targetF?KOR_PLAIN[i]:null).filter(Boolean).join(', ');
      const wrongs = [];
      for (let t=0; t<15; t++) {
        const sub = shuffle(KOR_PLAIN.slice(0,6)).slice(0, pick([2,3])).sort((a,b)=>KOR_PLAIN.indexOf(a)-KOR_PLAIN.indexOf(b)).join(', ');
        if (sub !== okMarks && !wrongs.includes(sub)) wrongs.push(sub);
      }
      const mc = mcFrom(okMarks, wrongs.slice(0,4));
      return {
        stem: `다음 도형 중 ${kFaceName(targetF)}인 것만으로 묶인 것을 고르시오.\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.name}`).join('　')}`,
        ...mc,
        solution: `${kFaceName(targetF)}는 면의 개수가 $${targetF}$개인 다면체이므로 ${goods.map(x=>x.name).join(', ')}, 즉 ${okMarks}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1c_u7_1_2_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([4,5,6,7,8]);
      const p = polyProps(n, 'pyr');
      const wrongs = [kPolyName(n-1,'pyr'), kPolyName(n+1,'pyr'), kPolyName(n,'prism'), kPolyName(n-1,'frustum')];
      const mc = mcFrom(p.name, wrongs);
      return {
        stem: `어떤 다면체는 밑면이 하나이고 옆면의 모양이 모두 삼각형이며, 면의 수가 $${p.f}$개이다. 이 다면체의 이름을 고르시오.`,
        ...mc,
        solution: `밑면이 $1$개이고 옆면이 삼각형이면 각뿔이다.\n면의 수가 $${p.f}$개이므로 밑면은 $${n}$각형이고, 이름은 ${p.name}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1c_u7_1_2_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA);
      const ans = p.f + p.v - p.deg;
      const mc = numChoices(ans, [-3,-2,-1,1,2,3]);
      return {
        stem: `${p.name}의 면의 수를 $a$, 꼭짓점의 수를 $b$, 한 꼭짓점에 모이는 면의 수를 $c$라 할 때, $a+b-c$의 값을 고르시오.`,
        ...mc,
        solution: `${p.name}은 $a=${p.f}$, $b=${p.v}$, $c=${p.deg}$이므로 $a+b-c=${p.f}+${p.v}-${p.deg}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1c_u7_1_2_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const trues = [
        '원기둥을 축을 포함하는 평면으로 자르면 직사각형이다.',
        '구의 회전축은 무수히 많다.',
        '원뿔을 축에 수직인 평면으로 자르면 원이 생긴다.',
        '회전체를 축에 수직인 평면으로 자르면 단면의 경계는 원이다.'
      ];
      const badPool = [
        ['구를 중심을 지나는 평면으로 자르면 항상 반원이다.', '구를 중심을 지나는 평면으로 자르면 단면은 반원이 아니라 원이다.'],
        ['원뿔대를 축을 포함하는 평면으로 자르면 직사각형이다.', '원뿔대를 축을 포함하는 평면으로 자르면 단면은 등변사다리꼴이다.'],
        ['원뿔의 회전축은 무수히 많다.', '원뿔의 회전축은 꼭짓점과 밑면의 중심을 지나는 직선 $1$개뿐이다.']
      ];
      const [bad, reason] = pick(badPool);
      const mc = mcFrom(bad, trues);
      return {
        stem: `다음 중 회전체에 대한 설명으로 옳지 않은 것을 고르시오.`,
        ...mc,
        solution: `${reason}\n따라서 옳지 않은 것은 '${bad}'이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1c_u7_1_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = svgWrap(210, 145,
        `<polygon points="55,40 120,40 155,110 55,110" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.6"/>` +
        `<polyline points="55,48 63,48 63,40" fill="none" stroke="#1e293b" stroke-width="1.1"/>` +
        `<polyline points="55,102 63,102 63,110" fill="none" stroke="#1e293b" stroke-width="1.1"/>` +
        svgText(46,38,'A',{italic:true}) + svgText(46,116,'B',{italic:true}) + svgText(162,116,'C',{italic:true}) + svgText(128,38,'D',{italic:true})
      );
      const mc = mcFrom('$AB$', ['$BC$', '$CD$', '$DA$', '어느 변을 회전축으로 해도 원뿔대가 되지 않는다']);
      return {
        stem: `다음 그림에서 사다리꼴 $ABCD$를 한 바퀴 돌려 원뿔대를 만들 때, 회전축으로 알맞은 변을 고르시오.`,
        figure: fig,
        ...mc,
        solution: `사다리꼴 $ABCD$에서 $AD \\parallel BC$이고 변 $AB$가 두 평행한 변에 수직이므로 변 $AB$를 회전축으로 돌리면 원뿔대가 생긴다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1c_u7_1_3_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA);
      const ans = p.f + p.e + p.deg;
      const mc = numChoices(ans, [-4,-2,-1,2,4,5]);
      return {
        stem: `${p.name}에서 면의 개수를 $a$, 모서리의 개수를 $b$, 한 꼭짓점에 모인 면의 개수를 $c$라 할 때, $a+b+c$의 값을 고르시오.`,
        ...mc,
        solution: `${p.name}에서 $a=${p.f}$, $b=${p.e}$, $c=${p.deg}$이므로 $a+b+c=${p.f}+${p.e}+${p.deg}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1c_u7_1_3_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = pick([2, 3, 4]), r2 = r1 * 2;
      const h2 = randInt(3, 6);
      const h1 = h2 * 4;
      const s1 = svgCylinder(`${r1} cm`, `${h1} cm`, {W:150, H:155, rx:32, ry:10});
      const s2 = svgCylinder(`${r2} cm`, `x cm`, {W:170, H:155, rx:46, ry:13});
      const fig = svgPanelRow([s1, s2], ['(가)', '(나)'], {cellW:175, cellH:170});
      return {
        stem: `다음 그림에서 원기둥 모양의 음료수 캔 (가)에 가득 담긴 음료수를 원기둥 모양의 컵 (나)에 모두 부었다. (가)의 반지름은 $${r1}\\,\\mathrm{cm}$, 높이는 $${h1}\\,\\mathrm{cm}$이고 (나)의 반지름은 $${r2}\\,\\mathrm{cm}$일 때, (나)에 담긴 음료수의 높이를 구하시오.`,
        figure: fig,
        answer: String(h2),
        solution: `부피가 같으므로 $\\pi\\times${r1}^2\\times${h1}=\\pi\\times${r2}^2\\times h$이다.\n$${r1*r1*h1}=${r2*r2}h$이므로 높이는 $h=${h2}\\,\\mathrm{cm}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1c_u7_1_3_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = pick([2, 3, 4]), r2 = r1 * 2;
      const h = pick([9, 12, 15]);
      const ans = 12; // (r2^2 * h) / ((1/3) * r1^2 * h) = 3 * 4 = 12
      const s1 = svgCone(`${r1} cm`, `${h} cm`, '', {inverted:true, W:155, H:155});
      const s2 = svgCylinder(`${r2} cm`, `${h} cm`, {W:170, H:155, rx:44, ry:12});
      const fig = svgPanelRow([s1, s2], ['원뿔 그릇', '원기둥 그릇'], {cellW:180, cellH:170});
      return {
        stem: `다음 그림에서 밑면의 반지름이 $${r1}\\,\\mathrm{cm}$이고 높이가 $${h}\\,\\mathrm{cm}$인 원뿔 모양의 그릇에 물을 가득 채운 후, 밑면의 반지름이 $${r2}\\,\\mathrm{cm}$이고 높이가 $${h}\\,\\mathrm{cm}$인 원기둥 모양의 그릇에 물을 부어 가득 채우려고 한다. 몇 번 부어야 하는지 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `원뿔의 부피는 $\\dfrac{1}{3}\\pi\\times${r1}^2\\times${h}=${r1*r1*h/3}\\pi$, 원기둥의 부피는 $\\pi\\times${r2}^2\\times${h}=${r2*r2*h}\\pi$이다.\n따라서 $${r2*r2*h}\\pi\\div${r1*r1*h/3}\\pi=${ans}$번 부어야 한다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1d_u5_2_1_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([5,6,7]);
      const kind = pick(['prism','pyr','frustum']);
      const p = polyProps(n, kind);
      const fig = kind==='prism'?svgNGonPrism(n):(kind==='pyr'?svgNGonPyramid(n):svgNGonFrustum(n));
      const c = kFaceName(p.f);
      const mc = mcFrom(c, [kFaceName(p.f-1), kFaceName(p.f+1), kFaceName(p.f+2), kFaceName(p.f-2)]);
      return {
        stem: `다음 다면체는 몇 면체인지 고르시오.`,
        figure: fig,
        ...mc,
        solution: `주어진 도형은 ${p.name}이므로 면이 $${p.f}$개인 ${c}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1d_u5_2_1_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([3,4,5,6]);
      const c = kPolyName(n, 'pyr');
      const w = ['직육면체', kPolyName(n+2,'prism'), kPolyName(n+1,'frustum'), kPolyName(n,'frustum')];
      const mc = mcFrom(c, w);
      return {
        stem: `다음 입체도형 중 꼭짓점의 개수와 면의 개수가 같은 것을 고르시오.`,
        ...mc,
        solution: `각뿔은 밑면이 $n$각형일 때 꼭짓점과 면의 개수가 모두 $n+1$개로 서로 같다.\n따라서 정답은 ${c}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1d_u5_2_1_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const q = pick([
        { ask: '꼭짓점의 개수가 가장 많은', ans: '정십이면체' },
        { ask: '면의 개수가 가장 많은', ans: '정이십면체' },
        { ask: '모서리의 개수가 가장 적은', ans: '정사면체' },
        { ask: '한 꼭짓점에 모이는 면의 개수가 가장 많은', ans: '정이십면체' }
      ]);
      const mc = mcFrom(q.ans, PLATONIC_DATA.filter(x=>x.name!==q.ans).map(x=>x.name));
      return {
        stem: `다음 정다면체 중 ${q.ask} 것을 고르시오.`,
        ...mc,
        solution: `다섯 정다면체의 면·꼭짓점·모서리 수를 비교하면 ${q.ask} 정다면체는 ${q.ans}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1d_u5_2_1_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const list = shuffle(PLATONIC_DATA);
      const okMarks = list.map((x,i)=>x.shape==='정삼각형'?KOR_PLAIN[i]:null).filter(Boolean).join(', ');
      const wrongs = [];
      for (let t=0; t<15; t++) {
        const sub = shuffle(KOR_PLAIN.slice(0,5)).slice(0, pick([2,3])).sort((a,b)=>KOR_PLAIN.indexOf(a)-KOR_PLAIN.indexOf(b)).join(', ');
        if (sub !== okMarks && !wrongs.includes(sub)) wrongs.push(sub);
      }
      const mc = mcFrom(okMarks, wrongs.slice(0,4));
      return {
        stem: `다음 정다면체 중 정삼각형으로 이루어진 것을 모두 고르시오.\n${list.map((x,i)=>`${KOR_MARKS[i]} ${x.name}`).join('　')}`,
        ...mc,
        solution: `각 면이 정삼각형인 정다면체는 정사면체, 정팔면체, 정이십면체이므로 ${okMarks}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1d_u5_2_1_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const revs = shuffle(['원뿔','원뿔대','구','원기둥','반구']);
      const nonRevs = shuffle(['삼각뿔','정팔면체','사각기둥','육각뿔대']);
      const items = shuffle([...revs.slice(0,3).map(x=>({n:x,ok:true})), ...nonRevs.slice(0,3).map(x=>({n:x,ok:false}))]);
      const okMarks = items.map((x,i)=>x.ok?KOR_PLAIN[i]:null).filter(Boolean).join(', ');
      const wrongs = [];
      for (let t=0; t<15; t++) {
        const sub = shuffle(KOR_PLAIN.slice(0,6)).slice(0, pick([2,3])).sort((a,b)=>KOR_PLAIN.indexOf(a)-KOR_PLAIN.indexOf(b)).join(', ');
        if (sub !== okMarks && !wrongs.includes(sub)) wrongs.push(sub);
      }
      const mc = mcFrom(okMarks, wrongs.slice(0,4));
      return {
        stem: `다음 중 회전체를 모두 고르시오.\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join('　')}`,
        ...mc,
        solution: `회전체는 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}이므로 ${okMarks}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1d_u5_2_1_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const mc = mcFrom('원기둥', ['원뿔', '원뿔대', '반구', '구']);
      return {
        stem: `다음 중 회전축에 수직인 평면으로 자른 면이 항상 합동이 되는 회전체를 고르시오.`,
        ...mc,
        solution: `원기둥을 회전축에 수직인 평면으로 자르면 항상 밑면과 합동인 원이 나온다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1d_u5_2_1_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const cases = [
        { net: 'cone_frustum', c: '원뿔대-사다리꼴', w: ['원뿔대-원','원뿔-원','원기둥-원','원뿔-이등변삼각형'], desc: '부채꼴의 일부와 크기가 다른 두 원이므로 원뿔대이고, 축을 포함하는 단면은 사다리꼴' },
        { net: 'cone', c: '원뿔-이등변삼각형', w: ['원뿔-원','원뿔대-사다리꼴','원기둥-직사각형','원뿔대-원'], desc: '부채꼴과 한 원이므로 원뿔이고, 축을 포함하는 단면은 이등변삼각형' },
        { net: 'cyl', c: '원기둥-직사각형', w: ['원기둥-원','원뿔-이등변삼각형','원뿔대-사다리꼴','구-원'], desc: '직사각형과 합동인 두 원이므로 원기둥이고, 축을 포함하는 단면은 직사각형' }
      ];
      const cs = pick(cases);
      const fig = svgSolidNet(cs.net);
      const mc = mcFrom(cs.c, cs.w);
      return {
        stem: `다음 그림과 같은 전개도로 만든 입체도형의 이름과 이 입체도형을 회전축을 포함하는 평면으로 자를 때 생기는 단면의 모양을 짝지은 것으로 옳은 것을 고르시오.`,
        figure: fig,
        ...mc,
        solution: `전개도는 ${cs.desc}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1d_u5_2_1_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const valids = ['circle', 'ellipse', 'tri', 'parabola'];
      const bad = 'rect';
      const all5 = shuffle([...valids, bad]);
      const ansIdx = all5.indexOf(bad);
      const fig = svgPanelRow([svgCone('','','',{W:130,H:115}), svgPanelRow(all5.map(k=>svgShape2D(k)), CIRCLED, {cellW:105, cellH:105})], ['[원뿔]', ''], {cols:1, cellW:540, cellH:130});
      return {
        stem: `다음 그림과 같은 원뿔을 한 평면으로 자를 때 생기는 단면의 모양이 될 수 없는 것을 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `원뿔을 평면으로 잘랐을 때 원, 타원, 이등변삼각형, 포물선은 생길 수 있으나 직사각형(${CIRCLED[ansIdx]})은 생길 수 없다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1d_u5_2_1_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rSph = pick([3, 6]), rCyl = pick([2, 3, 4]);
      const x = (4 * Math.pow(rSph, 3)) / (3 * rCyl * rCyl);
      if (!Number.isInteger(x) || x < 2) return null;
      const s1 = svgSphere(`${rSph} cm`, {W:150, H:150, rPx:42});
      const s2 = svgCylinder(`${rCyl} cm`, `x cm`, {W:165, H:150, rx:36, ry:11, waterH:0.6});
      const fig = svgPanelRow([s1, s2], ['구 모양 그릇', '원기둥 그릇'], {cellW:170, cellH:165});
      return {
        stem: `다음 그림과 같이 반지름이 $${rSph}\\,\\mathrm{cm}$인 구 모양의 그릇에 물을 가득 채워서 반지름이 $${rCyl}\\,\\mathrm{cm}$인 원기둥 모양의 그릇에 옮겼을 때, $x$의 값을 구하시오.`,
        figure: fig,
        answer: String(x),
        solution: `구의 부피는 $\\dfrac{4}{3}\\pi\\times${rSph}^3=${4*Math.pow(rSph,3)/3}\\pi\\,\\mathrm{cm}^3$, 원기둥 속 물의 부피는 $\\pi\\times${rCyl}^2\\times x=${rCyl*rCyl}\\pi x\\,\\mathrm{cm}^3$이다.\n따라서 $${rCyl*rCyl}x=${4*Math.pow(rSph,3)/3}$이므로 $x=${x}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1d_u5_2_2_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const same4 = ['사각기둥','사각뿔대','오각뿔','정육면체'];
      const diff = pick(['오각기둥','육각뿔','삼각기둥','칠각뿔']);
      const mc = mcFrom(diff, same4);
      return {
        stem: `다음 다면체 중 육면체가 아닌 것을 고르시오.`,
        ...mc,
        solution: `사각기둥, 사각뿔대, 오각뿔, 정육면체는 모두 면이 $6$개이지만 ${diff}는 면이 $6$개가 아니다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1d_u5_2_2_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([10, 12, 13, 14, 15]);
      const e = 2 * n;
      const c = (K_NUM_FACE[n] || n) + '각형';
      const w = [n-2, n-1, n+1, n+2].map(k=>(K_NUM_FACE[k]||k)+'각형');
      const mc = mcFrom(c, w);
      return {
        stem: `모서리의 개수가 $${e}$개인 각뿔의 밑면은 몇 각형인지 고르시오.`,
        ...mc,
        solution: `밑면이 $n$각형인 각뿔의 모서리는 $2n$개이므로 $2n=${e}$에서 $n=${n}$이다.\n따라서 밑면은 ${c}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1d_u5_2_2_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const trues = [
        '정다면체는 모두 다섯 가지이다.',
        '모든 모서리의 길이는 같다.',
        '각 꼭짓점에 모인 면의 개수는 같다.',
        '각 면은 정다각형이다.'
      ];
      const bad = pick([
        '정삼각형으로 이루어진 정다면체는 $2$가지이다.',
        '정오각형으로 이루어진 정다면체는 $2$가지이다.',
        '정육각형으로 이루어진 정다면체가 있다.'
      ]);
      const mc = mcFrom(bad, trues);
      return {
        stem: `다음 중 정다면체에 대한 설명으로 옳지 않은 것을 고르시오.`,
        ...mc,
        solution: `정삼각형으로 이루어진 정다면체는 정사면체·정팔면체·정이십면체의 $3$가지이고, 정오각형은 정십이면체 $1$가지뿐이다.\n따라서 옳지 않은 것은 '${bad}'이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1d_u5_2_2_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const valids = shuffle([0,1,2,3]);
      const badIdx = randInt(0,4);
      let vi = 0;
      const svgs = [];
      for (let i=0; i<5; i++) {
        if (i === badIdx) svgs.push(svgCubeNet('bad'));
        else svgs.push(svgCubeNet(valids[vi++]));
      }
      const fig = svgPanelRow(svgs, CIRCLED, {cellW:125, cellH:115});
      return {
        stem: `다음 그림에서 정육면체의 전개도가 될 수 없는 것을 고르시오.`,
        figure: fig,
        answer: CIRCLED[badIdx],
        solution: `${CIRCLED[badIdx]}는 정사각형 $4$개가 $2\\times2$ 모양으로 모여 있어 접으면 면이 겹치므로 정육면체의 전개도가 될 수 없다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1d_u5_2_2_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rights = ['원기둥-직사각형', '구-원', '원뿔대-등변사다리꼴', '원뿔-이등변삼각형'];
      const wrongPool = [
        ['반구-원', '반구를 회전축을 포함하는 평면으로 자르면 단면은 반원이다.'],
        ['원기둥-삼각형', '원기둥을 회전축을 포함하는 평면으로 자르면 단면은 직사각형이다.'],
        ['원뿔-직각삼각형', '원뿔을 회전축을 포함하는 평면으로 자르면 단면은 이등변삼각형이다.'],
        ['원뿔대-직사각형', '원뿔대를 회전축을 포함하는 평면으로 자르면 단면은 등변사다리꼴이다.']
      ];
      const [wrong, reason] = pick(wrongPool);
      const mc = mcFrom(wrong, rights);
      return {
        stem: `다음 중 회전체를 회전축을 포함하는 평면으로 자른 단면의 모양이 바르게 연결되지 않은 것을 고르시오.`,
        ...mc,
        solution: `${reason}\n따라서 옳지 않은 것은 '${wrong}'이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1d_u5_2_2_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const W=340, H=160;
      // Draw frustum + 5 cut lines? Better: 5 mini frustums with different cut planes
      const cuts = [
        { ok: true, desc: '회전축을 포함하는 평면', line: (cx)=>`<line x1="${cx}" y1="18" x2="${cx}" y2="122" stroke="#dc2626" stroke-width="2"/>` },
        { ok: false, desc: '밑면에 평행한 평면', line: (cx)=>`<line x1="${cx-44}" y1="70" x2="${cx+44}" y2="70" stroke="#dc2626" stroke-width="2"/>` },
        { ok: false, desc: '비스듬히 자른 평면', line: (cx)=>`<line x1="${cx-40}" y1="50" x2="${cx+42}" y2="92" stroke="#dc2626" stroke-width="2"/>` },
        { ok: false, desc: '모선과 만나는 비스듬한 평면', line: (cx)=>`<line x1="${cx-30}" y1="95" x2="${cx+36}" y2="44" stroke="#dc2626" stroke-width="2"/>` },
        { ok: false, desc: '윗면 부근을 비스듬히 자른 평면', line: (cx)=>`<line x1="${cx-24}" y1="36" x2="${cx+32}" y2="62" stroke="#dc2626" stroke-width="2"/>` }
      ];
      const all5 = shuffle(cuts);
      const ansIdx = all5.findIndex(x=>x.ok);
      const svgs = all5.map(c => {
        const base = svgConeFrustum('','','','',{W:130, H:130});
        return base.replace('</svg>', c.line(65) + '</svg>');
      });
      const fig = svgPanelRow([svgShape2D('trap'), svgPanelRow(svgs, CIRCLED, {cellW:115, cellH:125})], ['[단면]', ''], {cols:1, cellW:580, cellH:140});
      return {
        stem: `다음 그림과 같은 원뿔대를 잘라 사다리꼴 모양의 단면이 나오게 하려고 한다. 어느 방향으로 잘라야 하는지 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `원뿔대를 잘라 등변사다리꼴 모양의 단면을 얻으려면 회전축을 포함하는 평면으로 잘라야 하므로 ${CIRCLED[ansIdx]}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1d_u5_2_2_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(4, 12);
      const h = randInt(6, 15);
      const fig = svgSolidNet('cyl', {rLbl:'r cm', wLbl:`${2*r}π cm`, hLbl:`${h} cm`});
      return {
        stem: `다음 그림과 같은 전개도로 만들어지는 원기둥에서 밑면인 원의 반지름의 길이를 구하시오.`,
        figure: fig,
        answer: String(r),
        solution: `옆면 직사각형의 가로 길이는 밑면의 둘레와 같으므로 $2\\pi r=${2*r}\\pi$에서 $r=${r}\\,\\mathrm{cm}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1d_u5_2_3_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([5,6,7,8]);
      const c = `${kPolyName(n,'frustum')}－사다리꼴`;
      const w = [
        `${kPolyName(3,'prism')}－사다리꼴`,
        `${kPolyName(4,'pyr')}－직사각형`,
        `${kPolyName(4,'frustum')}－삼각형`,
        `${kPolyName(5,'pyr')}－오각형`
      ];
      const mc = mcFrom(c, w);
      return {
        stem: `다음 중 다면체와 그 옆면의 모양을 바르게 짝 지은 것을 고르시오.`,
        ...mc,
        solution: `각뿔대의 옆면은 모두 사다리꼴이므로 '${c}'이 옳다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1d_u5_2_3_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n1 = pick([5,6]), n2 = pick([3,4]), n3 = pick([7,8]);
      const stmts = shuffle([
        { t: `${kPolyName(n1,'prism')}은 ${kFaceName(n1+2)}이다.`, ok: true },
        { t: `${kPolyName(n2,'prism')}의 면의 개수는 $${n2+2}$개이다.`, ok: true },
        { t: `${kPolyName(n3,'frustum')}의 모서리의 개수는 $${3*n3}$개이다.`, ok: true },
        { t: `${kPolyName(n2+1,'pyr')}의 옆면의 모양은 사각형이다.`, ok: false },
        { t: `${kPolyName(n3,'pyr')}의 꼭짓점의 개수는 $${2*n3}$개이다.`, ok: false }
      ]);
      const k = randInt(2, 3);
      // Use deterministic 3 true + 2 false or 2 true + 3 false
      const trues = stmts.filter(x=>x.ok);
      const falses = stmts.filter(x=>!x.ok);
      const chosen = shuffle([...trues.slice(0, k), ...falses.slice(0, 5-k)]);
      if (chosen.length < 5) {
        chosen.push({ t: '오각뿔대의 옆면은 삼각형이다.', ok: false });
      }
      const list5 = chosen.slice(0,5);
      const ans = list5.filter(x=>x.ok).length;
      return {
        stem: `다면체에 대한 다음 설명 중 옳은 것은 모두 몇 개인지 구하시오.\n${list5.map((x,i)=>`${CIRCLED[i]} ${x.t}`).join(' ')}`,
        answer: String(ans),
        solution: `각기둥의 면은 $n+2$개, 각뿔대의 모서리는 $3n$개이고 각뿔의 옆면은 삼각형, 꼭짓점은 $n+1$개이다.\n따라서 옳은 설명은 $${ans}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1d_u5_2_3_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA);
      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));
      return {
        stem: `모든 면이 합동인 ${p.shape}이고 한 꼭짓점에 모인 면의 개수가 $${p.deg}$개인 정다면체의 이름을 고르시오.`,
        ...mc,
        solution: `모든 면이 ${p.shape}이고 한 꼭짓점에 $${p.deg}$개의 면이 모이는 정다면체는 ${p.name}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1d_u5_2_3_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA.filter(x=>x.net==='octa'||x.net==='dodeca'||x.net==='icosa'));
      const fig = svgPlatonicNet(p.net);
      const ans = p.v + p.f;
      return {
        stem: `다음 그림에서 전개도로 만들어지는 정다면체의 꼭짓점의 개수를 $a$개, 면의 개수를 $b$개라 할 때, $a+b$의 값을 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `전개도를 접으면 ${p.name}가 되므로 꼭짓점은 $a=${p.v}$개, 면은 $b=${p.f}$개이다.\n따라서 $a+b=${p.v}+${p.f}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1d_u5_2_3_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ang = pick([90, 120, 180, 240]);
      const r = randInt(2, 6);
      const l = (r * 360) / ang;
      const fig = svgSolidNet('cone', {lLbl:`${l} cm`, angLbl:`${ang}°`, rLbl:'r cm'});
      return {
        stem: `다음 그림에서 전개도로 만들어지는 원뿔의 밑면인 원의 반지름의 길이를 구하시오.`,
        figure: fig,
        answer: String(r),
        solution: `부채꼴의 호의 길이가 밑면의 둘레와 같으므로 $2\\pi\\times${l}\\times\\dfrac{${ang}}{360}=2\\pi r$이다.\n따라서 $r=${l}\\times\\dfrac{${ang}}{360}=${r}\\,\\mathrm{cm}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1d_u5_2_3_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = svgRev2D('trap', {topLbl:'A', botLbl:'B'});
      const trues = [
        '회전하여 생긴 입체도형은 원뿔대이다.',
        '회전축을 포함하는 평면으로 자른 단면은 등변사다리꼴이다.',
        '회전축을 포함하는 평면으로 자른 단면은 모두 합동이다.',
        '회전축에 수직인 평면으로 자른 단면의 경계는 원이다.'
      ];
      const bad = '회전축에 수직인 평면으로 자른 단면은 모두 합동이다.';
      const mc = mcFrom(bad, trues);
      return {
        stem: `다음 그림에서 사다리꼴을 직선 $l$을 회전축으로 하여 $2$회전 시킬 때 생기는 입체도형에 대한 설명으로 옳지 않은 것을 고르시오.`,
        figure: fig,
        ...mc,
        solution: `생기는 입체도형은 원뿔대이며, 회전축에 수직인 단면은 자르는 위치에 따라 반지름이 달라지므로 합동이 아니다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1d_u5_2_3_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rSmall = pick([2, 3]);
      const ratio = pick([2, 3, 4, 5]);
      const rBig = rSmall * ratio;
      const ans = ratio * ratio * ratio;
      const fig = svgPanelRow([svgSphere(`${rBig} cm`, {W:150,H:140,rPx:44}), svgSphere(`${rSmall} cm`, {W:130,H:140,rPx:24})], ['큰 쇠구슬','작은 쇠구슬'], {cellW:160, cellH:155});
      return {
        stem: `다음 그림에서 반지름의 길이가 $${rBig}\\,\\mathrm{cm}$인 쇠구슬을 녹여 반지름의 길이가 $${rSmall}\\,\\mathrm{cm}$인 쇠구슬을 만들려고 할 때, 만들 수 있는 쇠구슬의 개수를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `반지름의 비가 $${rBig}:${rSmall}=${ratio}:1$이므로 부피의 비는 $${ratio}^3:1^3=${ans}:1$이다.\n따라서 작은 쇠구슬을 $${ans}$개 만들 수 있다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_1_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const same4 = ['사각기둥','오각뿔','사각뿔대','정육면체'];
      const diff = pick(['칠각뿔','오각기둥','육각뿔','삼각기둥']);
      const mc = mcFrom(diff, same4);
      return {
        stem: `다음 중 육면체가 아닌 것을 고르시오.`,
        ...mc,
        solution: `사각기둥, 오각뿔, 사각뿔대, 정육면체는 모두 $6$면체이지만 ${diff}는 $6$면체가 아니다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_1_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([6, 7, 8, 9]);
      const p = polyProps(n, 'frustum');
      const mc = mcFrom(p.name, [kPolyName(n-1,'prism'), kPolyName(n,'prism'), kPolyName(n-1,'pyr'), kPolyName(n,'pyr')]);
      return {
        stem: `다음 조건을 모두 만족하는 다면체를 고르시오.\n㈎ ${kFaceName(p.f)}이다. ㈏ 옆면은 사다리꼴이다. ㈐ 두 밑면은 서로 평행하다.`,
        ...mc,
        solution: `옆면이 사다리꼴이고 두 밑면이 평행한 것은 각뿔대이며, 면이 $${p.f}$개이므로 밑면은 $${n}$각형인 ${p.name}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_1_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([5,6,7]);
      const c = `${kPolyName(n,'prism')}-직사각형`;
      const w = [`${kPolyName(3,'prism')}-직각삼각형`, `${kPolyName(4,'pyr')}-사다리꼴`, `${kPolyName(3,'frustum')}-삼각형`, `${kPolyName(5,'pyr')}-사다리꼴`];
      const mc = mcFrom(c, w);
      return {
        stem: `다음 중 다면체와 그 옆면의 모양을 바르게 연결한 것을 고르시오.`,
        ...mc,
        solution: `각기둥의 옆면은 직사각형이므로 '${c}'이 옳다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_1_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const trues = [
        '정다면체의 종류는 $5$가지이다.',
        '정사면체의 각 면은 정삼각형이다.',
        '한 꼭짓점에 모이는 면의 개수는 모두 같다.',
        '각 면은 서로 합동인 정다각형이다.'
      ];
      const bad = '한 꼭짓점에 모이는 면의 개수는 $2$개 또는 $4$개이다.';
      const mc = mcFrom(bad, trues);
      return {
        stem: `다음 중 정다면체에 대한 설명으로 옳지 않은 것을 고르시오.`,
        ...mc,
        solution: `입체도형의 한 꼭짓점에는 최소 $3$개 이상의 면이 모여야 하며, 정다면체는 $3$개, $4$개 또는 $5$개의 면이 모인다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_1_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const revs = shuffle(['원기둥','구','원뿔','원뿔대','반구']);
      const others = shuffle(['삼각뿔','직사각형','오각기둥','사각뿔','정팔면체']);
      const k = randInt(2, 4);
      const items = shuffle([...revs.slice(0,k).map(x=>({n:x,ok:true})), ...others.slice(0,7-k).map(x=>({n:x,ok:false}))]);
      return {
        stem: `다음 도형 중 회전체인 것의 개수를 구하시오.\n${items.map((x,i)=>`${KOR_PLAIN[i]} ${x.n}`).join(' ')}`,
        answer: String(k),
        solution: `회전체는 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}으로 모두 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_1_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rights = ['구-원', '반구-반원', '원뿔-이등변삼각형', '원뿔대-등변사다리꼴'];
      const wrong = '원기둥-정사각형';
      const mc = mcFrom(wrong, rights);
      return {
        stem: `다음 중 회전체와 그 회전체의 축을 포함하는 평면으로 자른 단면의 모양을 바르게 연결하지 않은 것을 고르시오.`,
        ...mc,
        solution: `원기둥을 회전축을 포함하는 평면으로 자른 단면은 직사각형이지 항상 정사각형인 것은 아니다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_1_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const trues = [
        '회전축에 수직인 평면으로 자른 단면의 경계는 원이다.',
        '회전축을 포함하는 평면으로 자른 원기둥 단면은 서로 합동이다.',
        '원뿔대를 축을 포함하는 평면으로 자른 단면은 사다리꼴이다.',
        '원기둥을 축을 포함하는 평면으로 자르면 직사각형이 생긴다.'
      ];
      const bad = '구는 어떤 방향으로 잘라도 단면의 크기가 같다.';
      const mc = mcFrom(bad, trues);
      return {
        stem: `다음 중 회전체에 대한 설명으로 옳지 않은 것을 고르시오.`,
        ...mc,
        solution: `구를 평면으로 자른 단면은 항상 원이지만 구의 중심에서 멀어질수록 원의 크기가 작아지므로 크기가 항상 같지는 않다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_1_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { s3: 'cyl', p2: 'rect', name: '원기둥' },
        { s3: 'cone', p2: 'rt_tri', name: '원뿔' },
        { s3: 'frustum', p2: 'trap', name: '원뿔대' },
        { s3: 'hollow_cyl', p2: 'rect_offset', name: '속이 빈 원기둥' },
        { s3: 'cyl_cone', p2: 'tri_rect', name: '원기둥과 원뿔' }
      ];
      const target = pick(pairs);
      const all5 = shuffle(pairs);
      const ansIdx = all5.indexOf(target);
      const fig = svgPanelRow([svg3DRev(target.s3), svgPanelRow(all5.map(x=>svgRev2D(x.p2)), CIRCLED, {cellW:110, cellH:120})], ['[입체도형]', ''], {cols:1, cellW:560, cellH:145});
      return {
        stem: `다음 그림에서 위의 입체도형이 되도록 직선 $l$을 축으로 하여 $360^\\circ$ 회전시킨 평면도형을 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `주어진 ${target.name} 모양을 만드는 평면도형은 ${CIRCLED[ansIdx]}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_1_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([6, 8, 12]), b = pick([6, 8, 12]), c = pick([4, 6, 8]);
      if ((a * b * c) % 6 !== 0) return null;
      const vol = (a * b * c) / 6;
      const fig = svgRectPrism(`${a} cm`, `${b} cm`, `${c} cm`, {water:'tetra'});
      const mc = mcFrom(vol, [vol/2, vol*2, vol*3, vol*6], x=>`$${x}\\,\\mathrm{cm}^{3}$`);
      return {
        stem: `직육면체 모양의 그릇에 물을 가득 넣고 그릇을 기울였더니 다음 그림과 같이 물이 남았다. 남은 물의 양을 고르시오. (단, 그릇의 두께는 생각하지 않는다.)`,
        figure: fig,
        ...mc,
        solution: `남은 물은 세 모서리가 서로 수직인 삼각뿔(사면체)이므로 부피는 $\\dfrac{1}{3}\\times\\left(\\dfrac{1}{2}\\times${a}\\times${b}\\right)\\times${c}=${vol}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_2_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const kind = pick(['tri_prism', 'sq_pyr']);
      let x, y, z, name, fig;
      if (kind === 'tri_prism') {
        name = '삼각기둥'; x = 5; y = 6; z = 9;
        fig = svgSolidNet('tri_prism');
      } else {
        name = '사각뿔'; x = 5; y = 5; z = 8;
        fig = svgSolidNet('sq_pyr');
      }
      const ans = x - y + z;
      return {
        stem: `다음 전개도로 만들 수 있는 입체도형의 면의 개수를 $x$, 꼭짓점의 개수를 $y$, 모서리의 개수를 $z$라 할 때, $x-y+z$의 값을 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `전개도를 접으면 ${name}이므로 면 $x=${x}$, 꼭짓점 $y=${y}$, 모서리 $z=${z}$이다.\n따라서 $x-y+z=${x}-${y}+${z}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_2_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([10, 12, 13, 14]);
      const p = polyProps(n, 'pyr');
      const mc = mcFrom(p.name, [kPolyName(n-1,'pyr'), kPolyName(n+1,'pyr'), kPolyName(n,'prism'), kPolyName(n+1,'prism')]);
      return {
        stem: `입체도형이 다음 조건을 모두 만족시킨다.\n(가) 옆면의 모양은 모두 삼각형이다. (나) 밑면은 ${p.base}이다. (다) ${kFaceName(p.f)}이다.\n이 입체도형의 이름을 고르시오.`,
        ...mc,
        solution: `옆면이 모두 삼각형이고 밑면이 ${p.base}인 ${kFaceName(p.f)}는 ${p.name}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_2_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([5,6,7]);
      const wrong = `${kPolyName(n,'frustum')}-${K_NUM_FACE[n]}각형`;
      const rights = ['삼각뿔대-사다리꼴', '사각뿔-삼각형', '오각기둥-직사각형', '육각기둥-직사각형'];
      const mc = mcFrom(wrong, rights);
      return {
        stem: `다음 중 다면체와 그 옆면의 모양이 잘못 짝지어진 것을 고르시오.`,
        ...mc,
        solution: `각뿔대의 옆면의 모양은 사다리꼴이므로 '${wrong}'은 옳지 않다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([2, 3]);
      const trues = [
        '한 꼭짓점에 모이는 면의 개수는 모두 같다.',
        '각 면은 서로 합동이다.',
        '각 면의 모양은 정삼각형, 정사각형, 정오각형뿐이다.'
      ];
      const falses = [
        '각 면이 정오각형인 정다면체는 정이십면체이다.',
        '한 꼭짓점에 모인 면이 $7$개인 정다면체가 있다.',
        '정다면체는 모두 여섯 가지이다.'
      ];
      const items = shuffle([...trues.slice(0, 5-k).map(t=>({t,ok:true})), ...falses.slice(0, k).map(t=>({t,ok:false}))]);
      return {
        stem: `다음 중 정다면체에 대한 설명으로 옳지 않은 것의 개수를 구하시오.\n${items.map((x,i)=>`${CIRCLED[i]} ${x.t}`).join(' ')}`,
        answer: String(k),
        solution: `정오각형으로 이루어진 정다면체는 정십이면체이고, 정다면체는 $5$가지뿐이며 한 꼭짓점에 최대 $5$개의 면이 모인다.\n따라서 옳지 않은 것은 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_2_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA);
      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));
      return {
        stem: `각 면이 모두 합동인 ${p.shape}이고 꼭짓점의 개수가 $${p.v}$개인 정다면체를 고르시오.`,
        ...mc,
        solution: `각 면이 ${p.shape}이고 꼭짓점이 $${p.v}$개인 정다면체는 ${p.name}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_2_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const revs = shuffle(['원기둥','원뿔','원뿔대','구','반구']);
      const nonRevs = shuffle(['원','오각기둥','정사면체','정사각뿔','사각뿔대','오각뿔','반원','직육면체']);
      const k = randInt(3, 5);
      const items = shuffle([...revs.slice(0,k), ...nonRevs.slice(0, 12-k)]);
      const mc = mcFrom(k, [2,3,4,5,6,7].filter(x=>x!==k), x=>`$${x}$`);
      return {
        stem: `다음 입체도형 중 회전체의 개수를 고르시오.\n${items.join(', ')}`,
        ...mc,
        solution: `평면도형(원, 반원)과 다면체를 제외한 회전체는 ${revs.slice(0,k).join(', ')}으로 모두 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_2_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rights = ['구-원', '원뿔-이등변삼각형', '원뿔대-사다리꼴', '반구-반원'];
      const wrong = pick(['원기둥-삼각형', '반구-원', '원뿔-부채꼴', '원뿔대-직사각형']);
      const mc = mcFrom(wrong, rights);
      return {
        stem: `다음 중 회전체와 그 회전체의 회전축을 포함하는 평면으로 자를 때 생기는 단면의 모양이 바르게 짝지어지지 않은 것을 고르시오.`,
        ...mc,
        solution: `원기둥은 직사각형, 구는 원, 반구는 반원, 원뿔은 이등변삼각형, 원뿔대는 사다리꼴이 단면이므로 옳지 않은 것은 '${wrong}'이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_2_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { p2: 'trap_offset', s3: 'cyl_frustum', name: '원기둥과 원뿔대' },
        { p2: 'tri_rect', s3: 'cyl_cone', name: '원기둥과 원뿔' },
        { p2: 'rect_offset', s3: 'hollow_cyl', name: '속이 빈 원기둥' },
        { p2: 'trap', s3: 'frustum', name: '원뿔대' },
        { p2: 'rt_tri_hyp', s3: 'double_cone', name: '두 원뿔' }
      ];
      const target = pick(pairs);
      const all5 = shuffle(pairs);
      const ansIdx = all5.indexOf(target);
      const fig = svgPanelRow([svgRev2D(target.p2), svgPanelRow(all5.map(x=>svg3DRev(x.s3)), CIRCLED, {cellW:115, cellH:120})], ['[평면도형]', ''], {cols:1, cellW:580, cellH:145});
      return {
        stem: `다음 그림과 같이 주어진 평면도형을 직선 $l$을 회전축으로 하여 $360^\\circ$만큼 회전시킬 때 생기는 회전체를 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `주어진 평면도형을 직선 $l$을 축으로 $360^\\circ$ 회전하면 ${CIRCLED[ansIdx]}와 같은 회전체가 생긴다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_2_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(3, 8), b = randInt(5, 12);
      const fig = svgSolidNet('cyl', {rLbl:'a cm', wLbl:`${2*a}π cm`, hLbl:'b cm', });
      // Add height label or show b=height? In stem or figure: show height on side cylinder? Let's show h=b on net and give side cylinder height!
      const sCyl = svgCylinder('a cm', `${b} cm`, {W:135, H:145, rx:30, ry:9});
      const sNet = svgSolidNet('cyl', {rLbl:'a cm', wLbl:`${2*a}π cm`, hLbl:'b cm', W:220, H:155});
      const fig2 = svgPanelRow([sCyl, sNet], ['원기둥', '전개도'], {cellW:210, cellH:165});
      return {
        stem: `다음 그림과 같이 주어진 원기둥과 그 전개도에서 $a+b$의 값을 구하시오.`,
        figure: fig2,
        answer: String(a + b),
        solution: `밑면의 둘레가 $2\\pi a=${2*a}\\pi$이므로 $a=${a}$이고, 높이는 $b=${b}$이다.\n따라서 $a+b=${a}+${b}=${a+b}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_3_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const targetF = pick([8, 9, 10]);
      const goods = [polyProps(targetF-2,'prism'), polyProps(targetF-2,'frustum'), polyProps(targetF-1,'pyr')];
      const bads = shuffle([polyProps(targetF,'pyr'), polyProps(targetF-1,'prism'), polyProps(targetF-3,'frustum'), polyProps(targetF,'frustum'), polyProps(targetF-2,'pyr')]);
      const items = shuffle([...goods, ...bads]);
      const okMarks = items.map((x,i)=>x.f===targetF?KOR_PLAIN[i]:null).filter(Boolean).join(', ');
      const wrongs = [];
      for (let t=0; t<20; t++) {
        const sub = shuffle(KOR_PLAIN.slice(0,8)).slice(0,3).sort((a,b)=>KOR_PLAIN.indexOf(a)-KOR_PLAIN.indexOf(b)).join(', ');
        if (sub !== okMarks && !wrongs.includes(sub)) wrongs.push(sub);
      }
      const mc = mcFrom(okMarks, wrongs.slice(0,4));
      return {
        stem: `다음 입체도형 중 $${targetF}$면체만 모두 골라 묶은 것을 고르시오.\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.name}`).join(' ')}`,
        ...mc,
        solution: `면이 $${targetF}$개인 입체도형은 ${goods.map(x=>x.name).join(', ')}이므로 ${okMarks}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_3_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([5,6,7,8]);
      const p = polyProps(n, 'frustum');
      const mc = mcFrom(p.name, [kPolyName(n-1,'frustum'), kPolyName(n+1,'frustum'), kPolyName(n,'prism'), '원뿔대']);
      return {
        stem: `다음을 모두 만족시키는 입체도형의 이름을 고르시오.\n(가) 옆면의 모양은 모두 사다리꼴이다. (나) 밑면은 ${p.base}이다. (다) ${kFaceName(p.f)}이다.`,
        ...mc,
        solution: `옆면이 사다리꼴이고 밑면이 ${p.base}인 ${kFaceName(p.f)}는 ${p.name}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_3_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([2, 3]);
      const goods = [
        '칠각기둥-직사각형',
        '팔각뿔-삼각형',
        '사각뿔대-사다리꼴'
      ];
      const bads = [
        '오각뿔-정삼각형',
        '오각뿔대-직사각형',
        '육각뿔대-육각형'
      ];
      const items = shuffle([...goods.slice(0,k).map(t=>({t,ok:true})), ...bads.slice(0,5-k).map(t=>({t,ok:false}))]);
      return {
        stem: `다음 다면체와 그 옆면의 모양이 바르게 짝 지어진 것의 개수를 구하시오.\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.t}`).join(' ')}`,
        answer: String(k),
        solution: `각기둥은 직사각형, 각뿔은 삼각형(항상 정삼각형은 아님), 각뿔대는 사다리꼴이므로 바르게 짝 지어진 것은 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_3_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA);
      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));
      return {
        stem: `다음을 모두 만족시키는 입체도형의 이름을 고르시오.\n(가) 다면체이다. (나) 모든 면이 합동인 ${p.shape}이다. (다) 한 꼭짓점에 모인 면이 $${p.deg}$개이다.`,
        ...mc,
        solution: `모든 면이 합동인 ${p.shape}이고 한 꼭짓점에 면이 $${p.deg}$개 모이는 정다면체는 ${p.name}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_3_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA);
      const c = `${p.name}의 모서리의 개수는 $${p.e}$이다.`;
      const w = [
        '정다면체는 정사면체, 정팔면체, 정십이면체, 정이십면체뿐이다.',
        '정다면체 중 각 면이 정육각형인 정다면체는 정십이면체이다.',
        '한 꼭짓점에 정삼각형이 $4$개씩 모인 정다면체는 정이십면체이다.',
        '정다면체의 각 면의 모양은 정삼각형, 정사각형, 정육각형뿐이다.'
      ];
      const mc = mcFrom(c, w);
      return {
        stem: `다음 정다면체에 대한 설명 중 옳은 것을 고르시오.`,
        ...mc,
        solution: `정다면체는 $5$가지이며 ${p.name}의 모서리는 $${p.e}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_3_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const revs = shuffle(['원뿔대','구','반구','원기둥','원뿔']);
      const others = shuffle(['원','사각기둥','정육면체','삼각뿔대','직사각형','오각뿔']);
      const k = randInt(3, 5);
      const items = shuffle([...revs.slice(0,k).map(x=>({n:x,ok:true})), ...others.slice(0,9-k).map(x=>({n:x,ok:false}))]);
      return {
        stem: `다음 도형 중에서 회전체를 모두 찾아 개수를 구하시오.\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join(' ')}`,
        answer: String(k),
        solution: `원, 직사각형 같은 평면도형과 다면체를 제외한 회전체는 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}의 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_3_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const c = pick(['원뿔-이등변삼각형', '원기둥-직사각형', '원뿔대-등변사다리꼴']);
      const w = ['원뿔대-정사각형', '원뿔대-직사각형', '구-반원', '반구-원'];
      const mc = mcFrom(c, w);
      return {
        stem: `다음 중 회전체와 그 회전체를 회전축을 포함하는 평면으로 자를 때 생기는 단면의 모양을 바르게 연결한 것을 고르시오.`,
        ...mc,
        solution: `회전축을 포함하는 평면으로 자르면 원뿔은 이등변삼각형, 원기둥은 직사각형, 원뿔대는 등변사다리꼴, 구는 원, 반구는 반원이 된다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_3_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([1, 2, 3, 4]);
      const a = 3 * k, b = 4 * k, c = 5 * k;
      const num = a * b, den = c;
      const g = gcd(num, den);
      const ansTex = fracTex(num, den);
      const fig = svgRev2D('rt_tri_hyp', {});
      // Add side lengths on rt_tri_hyp
      const W=165, H=145, ax=48, y1=32, y2=118;
      const fig2 = svgWrap(W, H,
        drawLine([ax,12],[ax,H-10]) + svgText(ax,10,'l',{italic:true}) +
        `<polygon points="${ax},${y1} ${ax},${y2} ${ax+48},${(y1+y2)/2}" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.5"/>` +
        svgText(ax-18,(y1+y2)/2,`${c} cm`,{size:11}) +
        svgText(ax+36,y1+20,`${a} cm`,{size:11}) +
        svgText(ax+36,y2-14,`${b} cm`,{size:11})
      );
      const wrongs = [fracTex(num, den+2), fracTex(num-2, den), String(a), String(b)];
      const mc = mcFrom(ansTex, wrongs, x=>`$${x}\\,\\mathrm{cm}$`);
      return {
        stem: `다음 그림의 직각삼각형을 직선 $l$을 회전축으로 하여 $1$회전 시킬 때 생기는 회전체를 회전축에 수직인 평면으로 자를 때 생기는 단면 중 가장 긴 반지름의 길이를 고르시오.`,
        figure: fig2,
        ...mc,
        solution: `가장 긴 반지름은 빗변에 내린 수선의 길이 $h$와 같다.\n넓이 관계 $\\dfrac{1}{2}\\times${a}\\times${b}=\\dfrac{1}{2}\\times${c}\\times h$에서 $h=${ansTex}\\,\\mathrm{cm}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1e_u5_2_3_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const m = pick([1, 2, 3]), n = pick([1, 2, 3]);
      const a = 4 * m, x = 3 * n, h1 = 6 * m, h2 = 2 * n;
      const s1 = svgRectPrism(`${a} cm`, ` `, `${x} cm`, {water:'prism', W:175, H:150, bw:70, bd:34, bh:60, cx:40, cy:120});
      const s2 = svgRectPrism(`${h1} cm`, ` `, `${h2} cm`, {water:'prism', W:175, H:150, bw:70, bd:34, bh:60, cx:40, cy:120});
      const fig = svgPanelRow([s1, s2], ['(가)', '(나)'], {cellW:180, cellH:165});
      const mc = numChoices(x, [-1.5, -1, 1, 2, 3]).choices ? mcFrom(x, [x-1, x+1, x+2, x*2].filter(v=>v>0), v=>`$${v}$`) : mcFrom(x, [1,6,7,8]);
      return {
        stem: `다음 그림은 일정한 양의 물이 들어 있는 직육면체 모양의 그릇을 서로 다른 방향으로 기울인 두 모습을 나타낸 것이다. 이때 $x$의 값을 고르시오. (단, 그릇의 두께는 생각하지 않는다.)`,
        figure: fig,
        ...mc,
        solution: `두 경우 모두 폭이 같은 삼각기둥 모양의 물이므로 단면인 직각삼각형의 넓이가 같다.\n$\\dfrac{1}{2}\\times${a}\\times x=\\dfrac{1}{2}\\times${h1}\\times${h2}$이므로 $x=${x}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_1_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const targetF = pick([6, 7, 8]);
      const pool = [
        polyProps(4,'prism'), polyProps(4,'pyr'), polyProps(5,'prism'), polyProps(5,'pyr'),
        polyProps(6,'frustum'), polyProps(7,'prism'), polyProps(7,'pyr'), polyProps(8,'frustum')
      ];
      const k = pool.filter(x=>x.f===targetF).length;
      const mc = mcFrom(k, [1,2,3,4,5,6].filter(x=>x!==k), x=>`$${x}$개`);
      return {
        stem: `다음 입체도형 중에서 ${kFaceName(targetF)}인 것의 개수를 고르시오.\n${pool.map(x=>x.name).join(', ')}`,
        ...mc,
        solution: `면의 개수가 $${targetF}$개인 입체도형은 ${pool.filter(x=>x.f===targetF).map(x=>x.name).join(', ')}으로 모두 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_1_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([3,4,5,6]);
      const c = kPolyName(n, 'pyr');
      const w = ['직육면체', kPolyName(n,'frustum'), kPolyName(n+2,'prism'), kPolyName(n+1,'frustum')];
      const mc = mcFrom(c, w);
      return {
        stem: `다음 다면체 중에서 꼭짓점의 개수와 면의 개수가 같은 것을 고르시오.`,
        ...mc,
        solution: `각뿔은 면의 개수와 꼭짓점의 개수가 모두 $n+1$개로 같으므로 정답은 ${c}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_1_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA.filter(x=>x.shape==='정삼각형'));
      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));
      return {
        stem: `모든 면이 합동인 정삼각형이고 한 꼭짓점에 모이는 면의 개수가 $${p.deg}$인 정다면체를 고르시오.`,
        ...mc,
        solution: `모든 면이 정삼각형이고 한 꼭짓점에 $${p.deg}$개의 면이 모이는 정다면체는 ${p.name}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_1_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA.filter(x=>x.net==='octa'||x.net==='dodeca'||x.net==='icosa'));
      const fig = svgPlatonicNet(p.net);
      const ans = p.e - p.deg;
      const mc = numChoices(ans, [-5,-3,-2,2,4,5]);
      return {
        stem: `전개도가 다음 그림과 같은 정다면체에서 모서리의 개수를 $a$, 한 꼭짓점에 모인 면의 개수를 $b$라 할 때, $a-b$의 값을 고르시오.`,
        figure: fig,
        ...mc,
        solution: `전개도로 만들어지는 정다면체는 ${p.name}이므로 $a=${p.e}$, $b=${p.deg}$이다.\n따라서 $a-b=${p.e}-${p.deg}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_1_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { s3: 'cyl', p2: 'rect', name: '원기둥' },
        { s3: 'cone', p2: 'rt_tri', name: '원뿔' },
        { s3: 'frustum', p2: 'trap', name: '원뿔대' },
        { s3: 'sphere', p2: 'semi', name: '구' },
        { s3: 'hollow_cyl', p2: 'rect_offset', name: '속이 빈 원기둥' }
      ];
      const target = pick(pairs);
      const all5 = shuffle(pairs);
      const ansIdx = all5.indexOf(target);
      const fig = svgPanelRow([svg3DRev(target.s3), svgPanelRow(all5.map(x=>svgRev2D(x.p2)), CIRCLED, {cellW:110, cellH:120})], ['[입체도형]', ''], {cols:1, cellW:560, cellH:145});
      return {
        stem: `다음 그림과 같은 입체도형은 어느 평면도형을 회전시켜 만든 것인지 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `주어진 ${target.name}을 만드는 평면도형은 ${CIRCLED[ansIdx]}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_1_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const trues = [
        '원기둥, 원뿔, 원뿔대, 구는 모두 회전체이다.',
        '회전축을 포함하는 평면으로 자른 단면은 선대칭도형이다.',
        '원뿔을 밑면에 평행한 평면으로 자르면 원뿔과 원뿔대가 생긴다.',
        '원뿔대를 회전축을 포함하는 평면으로 자른 단면은 등변사다리꼴이다.'
      ];
      const bad = '회전축에 수직인 평면으로 자른 단면은 원이 아니다.';
      const mc = mcFrom(bad, trues);
      return {
        stem: `다음 중 회전체에 대한 설명으로 옳지 않은 것을 고르시오.`,
        ...mc,
        solution: `회전체를 회전축에 수직인 평면으로 자른 단면의 경계는 항상 원이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_1_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rS = pick([2, 3]);
      const ratio = pick([2, 3, 4]);
      const rB = rS * ratio;
      const ans = ratio * ratio * ratio;
      const fig = svgPanelRow([svgSphere(`${rB} cm`,{W:150,H:140,rPx:44}), svgSphere(`${rS} cm`,{W:130,H:140,rPx:24})], ['큰 초콜릿','작은 초콜릿'], {cellW:160, cellH:155});
      const mc = mcFrom(ans, [ratio, ratio*ratio, ans+9, ans*3], x=>`$${x}$개`);
      return {
        stem: `다음 그림에서 반지름의 길이가 $${rB}\\,\\mathrm{cm}$인 구 모양의 초콜릿 한 개를 녹여 반지름의 길이가 $${rS}\\,\\mathrm{cm}$인 구 모양의 초콜릿 여러 개를 만들려고 한다. 만들 수 있는 초콜릿의 개수를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `반지름의 비가 $${rB}:${rS}=${ratio}:1$이므로 부피의 비는 $${ratio}^3:1=${ans}:1$이다.\n따라서 $${ans}$개를 만들 수 있다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_2_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const targetF = 6;
      const goods = [()=>svgNGonPrism(4,{W:110,H:100}), ()=>svgNGonPyramid(5,{W:110,H:100}), ()=>svgNGonFrustum(4,{W:110,H:100})];
      const bads = [()=>svgNGonPrism(3,{W:110,H:100}), ()=>svgNGonPyramid(4,{W:110,H:100}), ()=>svgNGonPrism(5,{W:110,H:100})];
      const k = pick([2, 3]);
      const list = shuffle([...goods.slice(0,k), ...bads.slice(0,5-k)]);
      const fig = svgPanelRow(list.map(f=>f()), ['ㄱ','ㄴ','ㄷ','ㄹ','ㅁ'], {cellW:115, cellH:115});
      const mc = mcFrom(k, [1,2,3,4,5].filter(x=>x!==k), x=>`$${x}$개`);
      return {
        stem: `다음 그림에서 면이 $6$개인 입체도형은 모두 몇 개인지 고르시오.`,
        figure: fig,
        ...mc,
        solution: `각 도형의 면의 개수를 세면 육면체(사각기둥, 오각뿔, 사각뿔대)는 모두 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_2_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA.filter(x=>x.net==='octa'||x.net==='dodeca'||x.net==='icosa'));
      const fig = svgPlatonicNet(p.net);
      const ans = p.deg + p.e;
      return {
        stem: `다음 그림에서 전개도로 나타낸 정다면체의 한 꼭짓점에 모인 면의 개수와 모서리의 개수의 합을 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `전개도가 나타내는 정다면체는 ${p.name}이므로 한 꼭짓점에 모이는 면은 $${p.deg}$개, 모서리는 $${p.e}$개이다.\n따라서 합은 $${p.deg}+${p.e}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_2_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const revs = [()=>svgCylinder('','',{W:100,H:95,rx:26,ry:9}), ()=>svgCone('','','',{W:100,H:95}), ()=>svgConeFrustum('','','','',{W:100,H:95}), ()=>svgSphere('','',{W:100,H:95,rPx:28}), ()=>svgSphere('','',{W:100,H:95,rPx:28,hemi:true})];
      const nonRevs = [()=>svgNGonPrism(4,{W:100,H:95}), ()=>svgNGonPyramid(4,{W:100,H:95}), ()=>svgPlatonic('octa')];
      const k = randInt(3, 5);
      const list = shuffle([...revs.slice(0,k), ...nonRevs.slice(0,7-k)]);
      const fig = svgPanelRow(list.map(f=>f()), ['ㄱ','ㄴ','ㄷ','ㄹ','ㅁ','ㅂ','ㅅ'], {cols:4, cellW:110, cellH:110});
      return {
        stem: `다음 그림에서 회전체인 입체도형의 개수를 구하시오.`,
        figure: fig,
        answer: String(k),
        solution: `다면체를 제외한 원기둥, 원뿔, 원뿔대, 구, 반구 등은 회전체이므로 그림에서 모두 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { p2: 'rect', s3: 'cyl' },
        { p2: 'rt_tri', s3: 'cone' },
        { p2: 'trap', s3: 'frustum' },
        { p2: 'semi', s3: 'sphere' },
        { p2: 'rect_offset', s3: 'hollow_cyl' }
      ];
      const target = pick(pairs);
      const all5 = shuffle(pairs);
      const ansIdx = all5.indexOf(target);
      const fig = svgPanelRow([svgRev2D(target.p2), svgPanelRow(all5.map(x=>svg3DRev(x.s3)), CIRCLED, {cellW:115, cellH:120})], ['[평면도형]', ''], {cols:1, cellW:580, cellH:145});
      return {
        stem: `다음 그림에서 평면도형을 직선 $l$을 회전축으로 하여 $360^\\circ$ 회전시킬 때 생기는 회전체로 알맞은 것을 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `평면도형을 직선 $l$을 축으로 $360^\\circ$ 회전시킨 입체도형은 ${CIRCLED[ansIdx]}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_2_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const triples = [[3,4,5],[6,8,10],[5,12,13]];
      const [dr, h, l] = pick(triples);
      const r1 = randInt(2, 5), r2 = r1 + dr;
      const ans = l + h;
      const fig = svgRev2D('trap', {topLbl:`${r1} cm`, botLbl:`${r2} cm`, hLbl:`${h} cm`, lLbl:`${l} cm`});
      const mc = numChoices(ans, [-2,-1,1,2,3]);
      return {
        stem: `다음 그림에서 사다리꼴 $ABCD$를 직선 $l$을 회전축으로 하여 $1$회전 시킬 때 생기는 회전체의 모선의 길이를 $a\\,\\mathrm{cm}$, 높이를 $b\\,\\mathrm{cm}$라 할 때, $a+b$의 값을 고르시오.`,
        figure: fig,
        ...mc,
        solution: `모선의 길이는 $a=${l}\\,\\mathrm{cm}$, 회전축에 접한 변의 길이가 높이이므로 $b=${h}\\,\\mathrm{cm}$이다.\n따라서 $a+b=${l}+${h}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_2_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([2,3,4,5]);
      const k = pick([2, 3, 4, 6]);
      const l = r * k;
      const ang = 360 / k;
      const fig = svgCone(`${r} cm`, '', `${l} cm`);
      const mc = mcFrom(ang, [90,120,135,150,180,240].filter(x=>x!==ang).slice(0,4), x=>`$${x}^\\circ$`);
      return {
        stem: `다음 그림에서 원뿔의 전개도를 그렸을 때, 옆면인 부채꼴의 중심각의 크기를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `중심각의 크기를 $x^\\circ$라 하면 $2\\pi\\times${l}\\times\\dfrac{x}{360}=2\\pi\\times${r}$이므로 $x=360\\times\\dfrac{${r}}{${l}}=${ang}^\\circ$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_2_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rS = pick([2, 3, 4]);
      const ratio = pick([2, 3]);
      const rB = rS * ratio;
      const ans = ratio * ratio * ratio;
      return {
        stem: `반지름의 길이가 $${rB}\\,\\mathrm{cm}$인 구 모양의 쇠공 한 개를 녹여 반지름의 길이가 $${rS}\\,\\mathrm{cm}$인 구 모양의 쇠공 여러 개를 만들려고 한다. 만들 수 있는 쇠공의 최대 개수를 구하시오.`,
        answer: String(ans),
        solution: `구의 부피는 반지름의 세제곱에 비례하므로 $\\left(\\dfrac{${rB}}{${rS}}\\right)^3=${ratio}^3=${ans}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_3_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([5,6,7,8]);
      const c = `${kPolyName(n,'prism')}, ${kPolyName(n,'frustum')}`;
      const w = [
        `${kPolyName(3,'pyr')}, ${kPolyName(3,'prism')}`,
        `${kPolyName(5,'pyr')}, ${kPolyName(5,'prism')}`,
        `${kPolyName(6,'pyr')}, ${kPolyName(6,'frustum')}`,
        `${kPolyName(6,'pyr')}, ${kPolyName(7,'pyr')}`
      ];
      const mc = mcFrom(c, w);
      return {
        stem: `다음 중 면의 개수가 같은 것끼리 짝 지은 것을 고르시오.`,
        ...mc,
        solution: `${kPolyName(n,'prism')}과 ${kPolyName(n,'frustum')}은 모두 면의 개수가 $${n}+2=${n+2}$개로 같다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_3_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const polys = shuffle(['사각뿔','오각기둥','정팔면체','육각뿔대']);
      const revs = shuffle(['구','원뿔대','원뿔']);
      const flats = shuffle(['원','직사각형']);
      const items = shuffle([
        ...polys.map(n=>({n,t:'p'})),
        ...revs.map(n=>({n,t:'r'})),
        ...flats.map(n=>({n,t:'f'}))
      ]);
      const pMarks = items.map((x,i)=>x.t==='p'?KOR_PLAIN[i]:null).filter(Boolean).join(', ');
      const rMarks = items.map((x,i)=>x.t==='r'?KOR_PLAIN[i]:null).filter(Boolean).join(', ');
      const c = `다면체 ${pMarks} / 회전체 ${rMarks}`;
      const w = [];
      for (let t=0; t<20; t++) {
        const pm = shuffle(KOR_PLAIN.slice(0,9)).slice(0,4).sort((a,b)=>KOR_PLAIN.indexOf(a)-KOR_PLAIN.indexOf(b)).join(', ');
        const rm = shuffle(KOR_PLAIN.slice(0,9)).slice(0,3).sort((a,b)=>KOR_PLAIN.indexOf(a)-KOR_PLAIN.indexOf(b)).join(', ');
        const s = `다면체 ${pm} / 회전체 ${rm}`;
        if (s !== c && !w.includes(s)) w.push(s);
      }
      const mc = mcFrom(c, w.slice(0,4));
      return {
        stem: `다음 입체도형을 다면체와 회전체로 바르게 구분한 것을 고르시오.\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join(' ')}`,
        ...mc,
        solution: `평면도형을 제외한 다면체는 ${pMarks}, 회전체는 ${rMarks}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_3_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA.filter(x=>x.shape==='정삼각형'));
      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));
      return {
        stem: `모든 면이 정삼각형이고 한 꼭짓점에 모이는 면이 $${p.deg}$개인 정다면체를 고르시오.`,
        ...mc,
        solution: `모든 면이 정삼각형이고 한 꼭짓점에 $${p.deg}$개의 면이 모이는 정다면체는 ${p.name}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_3_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const trues = [
        '정다면체의 한 면은 정삼각형, 정사각형, 정오각형 중 하나이다.',
        '한 꼭짓점에 정삼각형이 $5$개 모인 정다면체는 정이십면체이다.',
        '정십이면체의 한 꼭짓점에 모이는 면은 $3$개이다.',
        '정팔면체의 모서리는 $12$개이다.'
      ];
      const bad = pick(['정사면체의 꼭짓점은 $8$개이다.', '정육면체의 꼭짓점은 $6$개이다.', '정팔면체의 면은 $6$개이다.']);
      const mc = mcFrom(bad, trues);
      return {
        stem: `다음 중 정다면체에 대한 설명으로 옳지 않은 것을 고르시오.`,
        ...mc,
        solution: `정사면체의 꼭짓점은 $4$개, 정육면체는 $8$개, 정팔면체의 면은 $8$개이므로 '${bad}'는 옳지 않다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_3_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const trues = [
        '회전체를 회전축을 포함하는 평면으로 자른 단면은 항상 합동이다.',
        '원기둥을 회전축에 수직인 평면으로 자른 단면은 항상 합동인 원이다.',
        '원뿔을 밑면에 평행한 평면으로 자르면 원뿔과 원뿔대가 생긴다.',
        '평면으로 자른 단면이 항상 원인 회전체는 구이다.'
      ];
      const bad = '원기둥, 원뿔대, 정사각형은 모두 회전체이다.';
      const mc = mcFrom(bad, trues);
      return {
        stem: `다음 중 회전체에 대한 설명으로 옳지 않은 것을 고르시오.`,
        ...mc,
        solution: `정사각형은 평면도형이므로 회전체가 아니다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_3_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([2,3,4,5]);
      const k = pick([2,3,4,5,6]);
      const l = r * k;
      const ang = 360 / k;
      const fig = svgCone(`${r} cm`, '', `${l} cm`);
      return {
        stem: `다음 그림과 같은 원뿔의 전개도를 그렸을 때, 옆면인 부채꼴의 중심각의 크기를 구하시오.`,
        figure: fig,
        answer: String(ang),
        solution: `중심각의 크기는 $360^\\circ\\times\\dfrac{${r}}{${l}}=${ang}^\\circ$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_3_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 4, 6]);
      const h = pick([6, 8, 9]);
      const vHemi = (2 * Math.pow(r, 3)) / 3;
      const vCyl = r * r * h;
      const vCone = (r * r * h) / 3;
      const s1 = svgSphere(`${r} cm`, {W:135, H:135, rPx:38, hemi:true});
      const s2 = svgCylinder(`${r} cm`, `${h} cm`, {W:135, H:135, rx:34, ry:10});
      const s3 = svgCone(`${r} cm`, `${h} cm`, '', {W:135, H:135});
      const fig = svgPanelRow([s1, s2, s3], ['반구', '원기둥', '원뿔'], {cellW:145, cellH:150});
      const mc = mcFrom('원기둥 모양 용기에 가장 많이 들어간다.', [
        '반구 모양 용기에 가장 많이 들어간다.',
        '원뿔 모양 용기에 가장 많이 들어간다.',
        '반구 모양 용기와 원기둥 모양 용기에 들어가는 양이 같다.',
        '원기둥 모양 용기와 원뿔 모양 용기에 들어가는 양이 같다.'
      ]);
      return {
        stem: `다음 그림과 같이 반구, 원기둥, 원뿔 모양의 용기가 있다. 세 용기에 향수를 가득 채울 때, 들어가는 향수의 양을 비교한 설명으로 옳은 것을 고르시오. (단, 용기의 두께는 생각하지 않는다.)`,
        figure: fig,
        ...mc,
        solution: `부피는 반구 $\\dfrac{2}{3}\\pi\\times${r}^3$, 원기둥 $\\pi\\times${r}^2\\times${h}$, 원뿔 $\\dfrac{1}{3}\\pi\\times${r}^2\\times${h}$이므로 원기둥 용기에 가장 많이 들어간다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_3_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a1 = pick([4, 5, 6]), b1 = pick([5, 6, 7]);
      const x = pick([2, 3, 4]);
      const a2 = b1, b2 = pick([3, 4]), h2 = (a1 * x) / b2;
      if (!Number.isInteger(h2) || h2 < 2) return null;
      const s1 = svgRectPrism(`${a1} cm`, `${b1} cm`, `x cm`, {W:170,H:145,bw:64,bd:30,bh:56,cx:40,cy:120});
      const s2 = svgRectPrism(`${a2} cm`, `${b2} cm`, `${h2} cm`, {W:170,H:145,bw:64,bd:30,bh:56,cx:40,cy:120});
      const fig = svgPanelRow([s1, s2], ['(가)', '(나)'], {cellW:175, cellH:160});
      const mc = mcFrom(x, [x-1, x+1, x+2, x*2].filter(v=>v>0), v=>`$${v}$`);
      return {
        stem: `다음 그림과 같은 두 개의 직육면체 모양의 그릇에 같은 양의 물이 들어 있다. 이때 $x$의 값을 고르시오.`,
        figure: fig,
        ...mc,
        solution: `(가)의 물 부피는 $${a1}\\times${b1}\\times x$, (나)는 $${a2}\\times${b2}\\times${h2}$이므로 $${a1*b1}x=${a2*b2*h2}$에서 $x=${x}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_3_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([2, 3, 4]);
      const hWater = pick([3, 4, 5]);
      const hTot = hWater * k;
      const t1 = pick([1, 2]);
      const ans = t1 * (k * k * k - 1);
      const fig = svgCone('', `${hTot} cm`, '', {inverted:true, waterFrac:1/k});
      return {
        stem: `다음 그림과 같이 높이가 $${hTot}\\,\\mathrm{cm}$인 원뿔 모양의 그릇에 일정하게 물을 넣고 있다. 물의 높이가 $${hWater}\\,\\mathrm{cm}$가 될 때까지 물을 채우는 데 $${t1}$분 걸렸다면 앞으로 몇 분 후에 물이 가득 차는지 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `높이의 비가 $1:${k}$이므로 부피의 비는 $1:${k*k*k}$이다.\n전체 채우는 데 $${t1*k*k*k}$분이 걸리므로 앞으로 $${t1*k*k*k}-${t1}=${ans}$분 더 걸린다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1f_u5_2_3_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rSph = pick([2, 3]), nSph = pick([2, 3]);
      const rCyl = rSph * 2;
      const dh = (nSph * 4 * Math.pow(rSph, 3)) / (3 * rCyl * rCyl);
      if (!Number.isInteger(dh) || dh < 1) return null;
      const hCyl = randInt(16, 26);
      const ans = hCyl - dh;
      const sCyl = svgCylinder(`${rCyl} cm`, `${hCyl} cm`, {waterH: 0.9});
      const sSph = svgSphere(`${rSph} cm`, {W:130, H:130, rPx:32});
      const fig = svgPanelRow([sCyl, sSph], ['원기둥 그릇', `쇠공 ${nSph}개`], {cellW:175, cellH:165});
      return {
        stem: `다음 그림과 같이 높이가 $${hCyl}\\,\\mathrm{cm}$, 밑면의 반지름이 $${rCyl}\\,\\mathrm{cm}$인 원기둥 모양의 그릇에 물이 가득 차 있다. 반지름이 $${rSph}\\,\\mathrm{cm}$인 구 모양의 쇠공 $${nSph}$개를 물에 완전히 잠기도록 넣었다가 다시 꺼냈을 때, 남아 있는 물의 높이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `넘친 물의 부피는 구 $${nSph}$개의 부피와 같으므로 넘친 높이 $h$는 $\\pi\\times${rCyl}^2\\times h=${nSph}\\times\\dfrac{4}{3}\\pi\\times${rSph}^3$에서 $h=${dh}\\,\\mathrm{cm}$이다.\n따라서 남은 물의 높이는 $${hCyl}-${dh}=${ans}\\,\\mathrm{cm}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_1_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rights = ['사각기둥-육면체', '오각뿔-육면체', '육각뿔대-팔면체', '팔각기둥-십면체'];
      const wrongPool = [
        ['칠각뿔대-십면체', '칠각뿔대는 면이 $7+2=9$개이므로 구면체이다.'],
        ['오각뿔대-육면체', '오각뿔대는 면이 $5+2=7$개이므로 칠면체이다.'],
        ['육각기둥-칠면체', '육각기둥은 면이 $6+2=8$개이므로 팔면체이다.']
      ];
      const [wrong, reason] = pick(wrongPool);
      const mc = mcFrom(wrong, rights);
      return {
        stem: `다음 중 입체도형과 면의 개수를 잘못 짝 지은 것을 고르시오.`,
        ...mc,
        solution: `${reason}\n따라서 옳지 않은 것은 '${wrong}'이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_1_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([6, 7, 8, 9]);
      const p = polyProps(n, 'prism');
      const mc = mcFrom(p.name, [kPolyName(n-3,'prism'), kPolyName(n-2,'prism'), kPolyName(n-1,'prism'), kPolyName(n+1,'prism')]);
      return {
        stem: `다음 조건을 모두 만족시키는 입체도형을 고르시오.\n(가) ${kFaceName(p.f)}이다. (나) 옆면의 모양은 직사각형이다. (다) 두 밑면은 합동인 다각형이고 서로 평행하다.`,
        ...mc,
        solution: `각기둥의 면의 수는 밑면의 변의 수에 $2$를 더한 값이므로 $${p.f}-2=${n}$각형인 ${p.name}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_1_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rights = ['구면체인 각기둥-칠각형', '팔면체인 각뿔-칠각형', '구면체인 각뿔-팔각형', '십사면체인 각뿔대-십이각형'];
      const wrongPool = [
        ['십면체인 각뿔대-구각형', '십면체인 각뿔대는 밑면이 $10-2=8$각형이므로 팔각형이다.'],
        ['십면체인 각기둥-십각형', '십면체인 각기둥은 밑면이 $10-2=8$각형이므로 팔각형이다.'],
        ['칠면체인 각뿔-칠각형', '칠면체인 각뿔은 밑면이 $7-1=6$각형이므로 육각형이다.']
      ];
      const [wrong, reason] = pick(wrongPool);
      const mc = mcFrom(wrong, rights);
      return {
        stem: `다음 중 입체도형과 밑면의 모양을 잘못 짝 지은 것을 고르시오.`,
        ...mc,
        solution: `${reason}\n따라서 옳지 않은 것은 '${wrong}'이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_1_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA);
      return {
        stem: `다음 조건을 모두 만족시키는 정다면체의 모서리의 개수를 구하시오.\n(가) 각 면의 모양은 모두 합동인 ${p.shape}이다. (나) 한 꼭짓점에 모인 면의 개수는 $${p.deg}$이다.`,
        answer: String(p.e),
        solution: `조건을 만족하는 정다면체는 ${p.name}이므로 모서리의 개수는 $${p.e}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_1_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA);
      const ans = p.deg + p.e;
      return {
        stem: `${p.name}의 한 꼭짓점에 모이는 면은 $a$개이고, 모서리는 $b$개이다. 이때 $a+b$의 값을 구하시오.`,
        answer: String(ans),
        solution: `${p.name}에서 $a=${p.deg}$, $b=${p.e}$이므로 $a+b=${p.deg}+${p.e}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_1_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const revs = shuffle(['원기둥','원뿔','구','원뿔대','반구']);
      const nonRevs = shuffle(['육각기둥','육각뿔대','삼각뿔','팔각뿔','정육면체']);
      const k = randInt(2, 4);
      const items = shuffle([...revs.slice(0,k), ...nonRevs.slice(0,8-k)]);
      const mc = mcFrom(k, [1,2,3,4,5,6].filter(x=>x!==k).slice(0,4), x=>`$${x}$`);
      return {
        stem: `다음 입체도형 중에서 회전체의 개수를 고르시오.\n${items.join(', ')}`,
        ...mc,
        solution: `회전체는 ${revs.slice(0,k).join(', ')}으로 모두 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_1_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { p2: 'rect', s3: 'cyl', name: '원기둥' },
        { p2: 'rt_tri', s3: 'cone', name: '원뿔' },
        { p2: 'trap', s3: 'frustum', name: '원뿔대' },
        { p2: 'semi', s3: 'sphere', name: '구' },
        { p2: 'rect_offset', s3: 'hollow_cyl', name: '속이 빈 원기둥' }
      ];
      const chosen = shuffle(pairs);
      const badIdx = randInt(0,4);
      const wrong3D = pick(pairs.filter(x=>x.s3!==chosen[badIdx].s3));
      const cells = chosen.map((it, i)=>svgPanelRow([svgRev2D(it.p2,{W:110,H:110}), svg3DRev(i===badIdx?wrong3D.s3:it.s3)], ['',''], {cols:1, cellW:115, cellH:105}));
      const fig = svgPanelRow(cells, CIRCLED, {cols:5, cellW:120, cellH:235});
      return {
        stem: `다음 그림에서 평면도형을 표시된 직선 주위로 한 바퀴 회전시켜 만든 입체도형으로 옳지 않은 것을 고르시오.`,
        figure: fig,
        answer: CIRCLED[badIdx],
        solution: `${CIRCLED[badIdx]}의 평면도형을 회전하면 ${chosen[badIdx].name}이 생기므로 제시된 입체도형과 맞지 않는다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_1_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rights = ['원기둥-직사각형', '원뿔대-등변사다리꼴', '반구-반원', '구-원'];
      const wrongPool = [
        ['원뿔-직각삼각형', '원뿔을 회전축을 지나는 평면으로 자르면 직각삼각형이 아니라 이등변삼각형이 된다.'],
        ['원기둥-원', '원기둥을 회전축을 지나는 평면으로 자르면 직사각형이 된다.'],
        ['반구-원', '반구를 회전축을 지나는 평면으로 자르면 반원이 된다.']
      ];
      const [wrong, reason] = pick(wrongPool);
      const mc = mcFrom(wrong, rights);
      return {
        stem: `회전체를 회전축을 지나는 평면으로 잘랐다. 다음 중 회전체와 단면의 모양을 잘못 짝 지은 것을 고르시오.`,
        ...mc,
        solution: reason
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_2_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const targetF = pick([8, 9]);
      const pool = [
        polyProps(6,'prism'), polyProps(7,'prism'), polyProps(8,'prism'),
        polyProps(6,'pyr'), polyProps(7,'pyr'), polyProps(8,'pyr'),
        polyProps(6,'frustum'), polyProps(7,'frustum'), polyProps(8,'frustum')
      ];
      const ans = pool.filter(x=>x.f===targetF).length;
      return {
        stem: `다음 입체도형은 ${pool.map(x=>x.name).join(', ')}이다. 이 중 면의 개수가 $${targetF}$인 것의 개수를 구하시오.`,
        answer: String(ans),
        solution: `면의 개수가 $${targetF}$인 도형은 ${pool.filter(x=>x.f===targetF).map(x=>x.name).join(', ')}의 $${ans}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_2_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([5,6,7,8]);
      const p = polyProps(n, 'frustum');
      const mc = mcFrom(p.name, [kPolyName(n-1,'prism'), kPolyName(n+1,'pyr'), kPolyName(n+1,'prism'), kPolyName(n,'pyr')]);
      return {
        stem: `다음 조건을 모두 만족하는 입체도형을 고르시오.\nㆍ다면체이다. ㆍ옆면의 모양은 모두 사다리꼴이다. ㆍ두 밑면은 서로 평행하다. ㆍ면은 $${p.f}$개이다.`,
        ...mc,
        solution: `옆면이 사다리꼴이고 두 밑면이 평행한 것은 각뿔대이며, 면이 $${p.f}$개이므로 ${p.name}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_2_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([5,6,7,8,9]);
      const e = 2 * n;
      const ans = (n + 1) + (n + 1);
      const mc = numChoices(ans, [-4,-2,2,4]);
      return {
        stem: `모서리의 개수가 $${e}$인 각뿔의 면의 개수를 $x$, 꼭짓점의 개수를 $y$라 할 때, $x+y$의 값을 고르시오.`,
        ...mc,
        solution: `밑면이 $n$각형인 각뿔의 모서리는 $2n=${e}$이므로 $n=${n}$이다.\n따라서 $x=${n+1}$, $y=${n+1}$이므로 $x+y=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([5,6,7,8,9]);
      const sumEF = 2 * n + (n + 1);
      const ans = n + 1;
      const mc = numChoices(ans, [-2,-1,1,2]);
      return {
        stem: `어떤 각뿔의 모서리와 면의 개수의 합이 $${sumEF}$일 때, 이 각뿔의 꼭짓점의 개수를 고르시오.`,
        ...mc,
        solution: `밑면이 $n$각형인 각뿔에서 $2n+(n+1)=${sumEF}$이므로 $3n=${sumEF-1}$, $n=${n}$이다.\n따라서 꼭짓점의 개수는 $n+1=${ans}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_2_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA);
      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));
      return {
        stem: `다음 조건을 모두 만족하는 입체도형을 고르시오.\nㆍ다면체이다. ㆍ각 면은 합동인 ${p.shape}이다. ㆍ각 꼭짓점에 모이는 면의 개수가 같다. ㆍ한 꼭짓점에 $${p.deg}$개의 모서리가 모인다.`,
        ...mc,
        solution: `각 면이 합동인 ${p.shape}이고 한 꼭짓점에 모서리가 $${p.deg}$개 모이는 정다면체는 ${p.name}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_2_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const trues = [
        '각 꼭짓점에 모인 면의 개수는 모두 같다.',
        '한 꼭짓점에 모인 면이 $4$개인 정다면체는 정팔면체이다.',
        '각 면이 정사각형인 정다면체는 정육면체뿐이다.',
        '각 면은 서로 합동인 정다각형이다.'
      ];
      const bad = pick(['정다면체의 면의 모양은 정삼각형, 정사각형, 정칠각형뿐이다.', '정다면체의 면의 모양은 정삼각형, 정사각형, 정육각형뿐이다.']);
      const mc = mcFrom(bad, trues);
      return {
        stem: `다음 중 정다면체에 대한 설명으로 옳지 않은 것을 고르시오.`,
        ...mc,
        solution: `정다면체의 면이 될 수 있는 정다각형은 정삼각형, 정사각형, 정오각형뿐이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_2_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA.filter(x=>x.net==='octa'||x.net==='icosa'));
      const fig = svgPlatonicNet(p.net);
      return {
        stem: `다음 그림과 같이 전개도가 합동인 정삼각형으로 이루어진 정다면체의 모서리의 개수를 구하시오.`,
        figure: fig,
        answer: String(p.e),
        solution: `전개도의 정삼각형 개수를 세면 $${p.f}$개이므로 ${p.name}이다.\n따라서 모서리의 개수는 $${p.e}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_2_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 6), l = randInt(7, 12);
      const ans = l + 2 * r;
      const s1 = svgCone(`${r} cm`, '', `${l} cm`, {W:150, H:155});
      const s2 = svgSolidNet('cone', {lLbl:'a cm', arcLbl:'bπ cm', W:200, H:155});
      const fig = svgPanelRow([s1, s2], ['원뿔', '전개도'], {cellW:190, cellH:165});
      return {
        stem: `다음 그림은 원뿔과 그 전개도이다. 이때 $a+b$의 값을 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `부채꼴의 반지름은 모선의 길이와 같으므로 $a=${l}$이고, 호의 길이는 밑면의 둘레 $2\\pi\\times${r}=${2*r}\\pi$이므로 $b=${2*r}$이다.\n따라서 $a+b=${l}+${2*r}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_2_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { s3: 'frustum', p2: 'trap' },
        { s3: 'cone', p2: 'rt_tri' },
        { s3: 'cyl', p2: 'rect' },
        { s3: 'sphere', p2: 'semi' },
        { s3: 'cyl_cone', p2: 'tri_rect' }
      ];
      const target = pick(pairs);
      const all5 = shuffle(pairs);
      const ansIdx = all5.indexOf(target);
      const fig = svgPanelRow([svg3DRev(target.s3), svgPanelRow(all5.map(x=>svgRev2D(x.p2)), CIRCLED, {cellW:110, cellH:120})], ['[회전체]', ''], {cols:1, cellW:560, cellH:145});
      return {
        stem: `다음 그림과 같은 회전체는 어떤 평면도형을 직선 $l$을 축으로 하여 회전시킨 것인지 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `주어진 회전체는 ${CIRCLED[ansIdx]}의 평면도형을 직선 $l$을 회전축으로 돌린 것이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_3_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([6,7,8,9,10]);
      const e = 2 * n;
      const ans = 2 * (n + 1);
      const mc = numChoices(ans, [-3,-2,-1,1,2]);
      return {
        stem: `모서리의 개수가 $${e}$인 각뿔의 면의 개수가 $x$, 꼭짓점의 개수가 $y$일 때, $x+y$의 값을 고르시오.`,
        ...mc,
        solution: `밑면이 $n$각형이면 $2n=${e}$에서 $n=${n}$이므로 $x=y=${n+1}$이다.\n따라서 $x+y=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_3_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([8,9,10,11,12,13]);
      const diff = 3 * n - (n + 2);
      const ans = 2 * n;
      return {
        stem: `모서리와 면의 개수의 차가 $${diff}$인 각뿔대의 꼭짓점의 개수를 구하시오.`,
        answer: String(ans),
        solution: `밑면이 $n$각형인 각뿔대의 모서리는 $3n$, 면은 $n+2$개이므로 $3n-(n+2)=${diff}$에서 $2n-2=${diff}$, $n=${n}$이다.\n따라서 꼭짓점의 개수는 $2n=${ans}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_3_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const allTri = shuffle(['삼각뿔','정사면체','정팔면체','정이십면체']);
      const trapLat = shuffle(['삼각뿔대','사각뿔대','오각뿔대','육각뿔대']);
      const others = shuffle(['사각기둥','사각뿔','오각뿔','오각기둥']);
      const a = randInt(2, 3), b = randInt(2, 3);
      const items = shuffle([
        ...allTri.slice(0,a).map(n=>({n,t:'a'})),
        ...trapLat.slice(0,b).map(n=>({n,t:'b'})),
        ...others.slice(0, 9-a-b).map(n=>({n,t:'o'}))
      ]);
      const ans = 3 * a - b;
      return {
        stem: `다음 입체도형 중 모든 면의 모양이 삼각형인 다면체의 개수를 $a$, 옆면의 모양이 직사각형이 아닌 사다리꼴인 다면체의 개수를 $b$라 할 때, $3a-b$의 값을 구하시오.\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join(' ')}`,
        answer: String(ans),
        solution: `모든 면이 삼각형인 다면체는 $${a}$개($a=${a}$), 옆면이 사다리꼴인 각뿔대는 $${b}$개($b=${b}$)이다.\n따라서 $3a-b=3\\times${a}-${b}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_3_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const revs = shuffle(['구','원뿔','원뿔대','원기둥','반구']);
      const others = shuffle(['원','오각뿔','정사면체','직육면체','정이십면체','사각기둥']);
      const k = randInt(2, 5);
      const items = shuffle([...revs.slice(0,k), ...others.slice(0,9-k)]);
      const mc = mcFrom(k, [1,2,3,4,5,6].filter(x=>x!==k).slice(0,4), x=>`$${x}$`);
      return {
        stem: `다음 도형 중에서 회전체의 개수를 고르시오.\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x}`).join(' ')}`,
        ...mc,
        solution: `회전체는 ${revs.slice(0,k).join(', ')}으로 모두 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_3_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { s3: 'frustum', p2: 'trap' },
        { s3: 'cone', p2: 'rt_tri' },
        { s3: 'cyl', p2: 'rect' },
        { s3: 'hollow_cyl', p2: 'rect_offset' },
        { s3: 'double_cone', p2: 'rt_tri_hyp' }
      ];
      const target = pick(pairs);
      const all5 = shuffle(pairs);
      const ansIdx = all5.indexOf(target);
      const fig = svgPanelRow([svg3DRev(target.s3), svgPanelRow(all5.map(x=>svgRev2D(x.p2)), CIRCLED, {cellW:110, cellH:120})], ['[회전체]', ''], {cols:1, cellW:560, cellH:145});
      return {
        stem: `다음 그림에서 회전체를 만들기 위해 직선 $l$을 회전축으로 하여 회전시킨 도형을 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `주어진 회전체를 만드는 평면도형은 ${CIRCLED[ansIdx]}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_3_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const top = pick([4, 6, 8]), bot = pick([2, 4]), h = pick([3, 4, 5]);
      const area = ((top + bot) * h) / 2;
      const spd = pick([12, 15, 18, 20]), t = pick([3, 4, 5]);
      const ans = area * spd * t;
      const fig = svgTrapPrism(`${top} m`, `${bot} m`, `${h} m`, '', '', '');
      const mc = mcFrom(ans, [ans/2, area*spd, ans+120, ans*2], x=>`$${x}\\,\\mathrm{m}^{3}$`);
      return {
        stem: `다음 그림에서 수로의 단면 모양은 일정하다. 이 수로에 물이 분속 $${spd}\\,\\mathrm{m}$의 속력으로 흐를 때, $${t}$분 동안 흐른 물의 양을 고르시오.`,
        figure: fig,
        ...mc,
        solution: `수로 단면의 넓이는 $\\dfrac{(${top}+${bot})\\times${h}}{2}=${area}\\,\\mathrm{m}^2$이고, $${t}$분 동안 흐른 길이는 $${spd}\\times${t}=${spd*t}\\,\\mathrm{m}$이다.\n따라서 물의 양은 $${area}\\times${spd*t}=${ans}\\,\\mathrm{m}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1g_u6_1_3_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([4, 6, 8]);
      const k = pick([2, 3, 4]);
      const hCone = (2 * r) / k;
      if (!Number.isInteger(hCone) || hCone < 2) return null;
      const s1 = svgCone(`${r} cm`, `${hCone} cm`, '', {inverted:true, W:155, H:150});
      const s2 = svgSphere(`${r} cm`, {W:155, H:150, rPx:42, hemi:true});
      const fig = svgPanelRow([s1, s2], ['원뿔 잔', '반구 잔'], {cellW:165, cellH:165});
      return {
        stem: `다음 그림에서 원뿔 모양의 유리잔에 물을 가득 채워 반구 모양의 유리잔에 부으려고 한다. 유리잔의 두께는 생각하지 않을 때, 몇 번을 부으면 반구 모양의 유리잔이 가득 차는지 구하시오.`,
        figure: fig,
        answer: String(k),
        solution: `원뿔의 부피는 $\\dfrac{1}{3}\\pi\\times${r}^2\\times${hCone}$, 반구의 부피는 $\\dfrac{2}{3}\\pi\\times${r}^3$이다.\n따라서 필요한 횟수는 $\\dfrac{2r}{h}=\\dfrac{${2*r}}{${hCone}}=${k}$번이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1h_u5_2_1_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rights = ['삼각뿔 → 삼각형', '사각기둥 → 직사각형', '육각뿔대 → 사다리꼴', '팔각뿔 → 삼각형'];
      const wrong = pick(['오각뿔대 → 직사각형', '사각기둥 → 사다리꼴', '칠각뿔 → 사각형']);
      const mc = mcFrom(wrong, rights);
      return {
        stem: `다음 중에서 다면체와 그 옆면의 모양을 짝 지은 것으로 옳지 않은 것을 고르시오.`,
        ...mc,
        solution: `각뿔대의 옆면은 사다리꼴, 각기둥은 직사각형, 각뿔은 삼각형이므로 옳지 않은 것은 '${wrong}'이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1h_u5_2_1_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA);
      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));
      return {
        stem: `한 면의 모양이 ${p.shape}이고 꼭짓점의 개수가 $${p.v}$인 정다면체를 고르시오.`,
        ...mc,
        solution: `한 면이 ${p.shape}이고 꼭짓점이 $${p.v}$개인 정다면체는 ${p.name}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1h_u5_2_1_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const c = pick(['정사면체', '정팔면체', '정이십면체']);
      const mc = mcFrom(c, ['삼각기둥', '정육면체', '오각뿔대', '육각뿔']);
      return {
        stem: `다음 중 모든 면이 정삼각형인 다면체를 고르시오.`,
        ...mc,
        solution: `모든 면이 합동인 정삼각형으로 이루어진 다면체는 ${c}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1h_u5_2_1_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const trues = [
        '정사면체의 꼭짓점의 개수는 $4$이다.',
        '정오각형을 한 면으로 하는 정다면체는 정십이면체이다.',
        '정사면체, 정육면체, 정십이면체는 한 꼭짓점에 모이는 면의 개수가 서로 같다.',
        '정다면체는 모두 다섯 종류뿐이다.'
      ];
      const bad = pick(['정이십면체에서 한 꼭짓점에 모이는 면의 개수는 $6$이다.', '정팔면체에서 한 꼭짓점에 모이는 면의 개수는 $3$이다.']);
      const mc = mcFrom(bad, trues);
      return {
        stem: `다음 중에서 정다면체에 대한 설명으로 옳지 않은 것을 고르시오.`,
        ...mc,
        solution: `정이십면체의 한 꼭짓점에 모이는 면은 $5$개이고, 정팔면체는 $4$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1h_u5_2_1_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { s3: 'cone', p2: 'rt_tri' },
        { s3: 'cyl', p2: 'rect' },
        { s3: 'frustum', p2: 'trap' },
        { s3: 'hemi_cyl', p2: 'tri_qtr' },
        { s3: 'cyl_cone', p2: 'tri_rect' }
      ];
      const target = pick(pairs);
      const all5 = shuffle(pairs);
      const ansIdx = all5.indexOf(target);
      const fig = svgPanelRow([svg3DRev(target.s3), svgPanelRow(all5.map(x=>svgRev2D(x.p2)), CIRCLED, {cellW:110, cellH:120})], ['[회전체]', ''], {cols:1, cellW:560, cellH:145});
      return {
        stem: `다음 그림과 같은 회전체는 다음 중 어느 평면도형을 $360^\\circ$ 회전시킨 것인지 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `주어진 회전체를 만드는 평면도형은 ${CIRCLED[ansIdx]}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1h_u5_2_1_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rights = ['원기둥 - 직사각형', '원뿔대 - 등변사다리꼴', '구 - 원', '반구 - 반원'];
      const wrongPool = [
        ['원뿔 - 직각삼각형', '원뿔을 회전축을 포함하는 평면으로 자른 단면은 이등변삼각형이다.'],
        ['원뿔대 - 직사각형', '원뿔대를 회전축을 포함하는 평면으로 자른 단면은 등변사다리꼴이다.'],
        ['반구 - 원', '반구를 회전축을 포함하는 평면으로 자른 단면은 반원이다.']
      ];
      const [wrong, reason] = pick(wrongPool);
      const mc = mcFrom(wrong, rights);
      return {
        stem: `다음 중에서 회전체와 그 회전체를 회전축을 포함하는 평면으로 잘랐을 때 생기는 단면의 모양을 짝지은 것으로 옳지 않은 것을 고르시오.`,
        ...mc,
        solution: `${reason}\n따라서 옳지 않은 것은 '${wrong}'이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1h_u5_2_1_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([1, 2]);
      const trues = [
        '구를 평면으로 자를 때, 그 단면의 모양은 항상 원이다.',
        '구의 회전축은 무수히 많다.'
      ];
      const falses = [
        '회전축은 $1$개뿐이다.',
        '구를 회전축에 수직인 평면으로 자를 때, 그 단면은 모두 합동이다.'
      ];
      const list = shuffle([...trues.slice(0,k), ...falses.slice(0, 3-k)]);
      return {
        stem: `구에 대한 다음 설명 중 옳은 것은 몇 개인지 구하시오.\n${list.map((t,i)=>`${KOR_MARKS[i]} ${t}`).join(' ')}`,
        answer: String(k),
        solution: `구는 회전축이 무수히 많고 어느 평면으로 잘라도 단면은 원이지만, 자르는 위치에 따라 단면의 크기가 다르므로 옳은 것은 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1h_u5_2_2_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([3,4,5,6]);
      const kind = pick(['pyr', 'prism', 'frustum']);
      const p = polyProps(n, kind);
      const fig = kind==='pyr'?svgNGonPyramid(n):(kind==='prism'?svgNGonPrism(n):svgNGonFrustum(n));
      const ans = p.v + p.e;
      return {
        stem: `다음 그림에서 ${p.name}의 꼭짓점의 개수를 $a$개, 모서리의 개수를 $b$개라고 할 때, $a+b$의 값을 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `${p.name}의 꼭짓점은 $a=${p.v}$개, 모서리는 $b=${p.e}$개이므로 $a+b=${p.v}+${p.e}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1h_u5_2_2_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const targetE = pick([10, 12]);
      const pool = targetE === 10
        ? [{n:'정육면체',e:12},{n:'오각뿔',e:10},{n:'정팔면체',e:12},{n:'삼각기둥',e:9}]
        : [{n:'오각기둥',e:15},{n:'육각뿔',e:12},{n:'사각기둥',e:12},{n:'삼각뿔',e:6}];
      const items = shuffle(pool);
      const okMarks = items.map((x,i)=>x.e===targetE?KOR_PLAIN[i]:null).filter(Boolean).join(', ');
      const wrongs = [];
      for (let t=0; t<15; t++) {
        const sub = shuffle(KOR_PLAIN.slice(0,4)).slice(0, pick([1,2])).sort((a,b)=>KOR_PLAIN.indexOf(a)-KOR_PLAIN.indexOf(b)).join(', ');
        if (sub !== okMarks && !wrongs.includes(sub)) wrongs.push(sub);
      }
      const mc = mcFrom(okMarks, wrongs.slice(0,4));
      return {
        stem: `다음 다면체 중 모서리가 $${targetE}$개인 것을 빠짐없이 고르시오.\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join(' ')}`,
        ...mc,
        solution: `모서리가 $${targetE}$개인 다면체는 ${items.filter(x=>x.e===targetE).map(x=>x.n).join(', ')}이므로 ${okMarks}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1h_u5_2_2_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA);
      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));
      return {
        stem: `각 면이 모두 합동인 ${p.shape}이고 한 꼭짓점에 모인 면의 개수가 $${p.deg}$인 정다면체의 이름을 고르시오.`,
        ...mc,
        solution: `한 꼭짓점에 ${p.shape} 면이 $${p.deg}$개 모이는 정다면체는 ${p.name}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1h_u5_2_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { p2: 'trap', name: '원뿔대' },
        { p2: 'rect', name: '원기둥' },
        { p2: 'rt_tri', name: '원뿔' },
        { p2: 'semi', name: '구' }
      ];
      const t = pick(pairs);
      const fig = svgRev2D(t.p2);
      const mc = mcFrom(t.name, ['원기둥','원뿔','원뿔대','구','사각뿔'].filter(x=>x!==t.name));
      return {
        stem: `다음 그림에서 도형을 직선 $l$을 회전축으로 하여 $360^\\circ$만큼 회전시킨 회전체의 이름을 고르시오.`,
        figure: fig,
        ...mc,
        solution: `주어진 평면도형을 직선 $l$을 축으로 한 바퀴 회전시키면 ${t.name}이 생긴다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1h_u5_2_2_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { s3: 'cyl_cone', p2: 'tri_rect' },
        { s3: 'frustum', p2: 'trap' },
        { s3: 'hollow_cyl', p2: 'rect_offset' },
        { s3: 'cone', p2: 'rt_tri' },
        { s3: 'cyl', p2: 'rect' }
      ];
      const target = pick(pairs);
      const all5 = shuffle(pairs);
      const ansIdx = all5.indexOf(target);
      const fig = svgPanelRow([svg3DRev(target.s3), svgPanelRow(all5.map(x=>svgRev2D(x.p2)), CIRCLED, {cellW:110, cellH:120})], ['[입체도형]', ''], {cols:1, cellW:560, cellH:145});
      return {
        stem: `다음 그림에서 입체도형을 만들기 위해 회전시킨 평면도형을 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `주어진 입체도형을 만드는 평면도형은 ${CIRCLED[ansIdx]}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1h_u5_2_2_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const cases = [
        { svg: svgConeFrustum('','','',''), name: '원뿔대', ans: '사다리꼴' },
        { svg: svgCone('','',''), name: '원뿔', ans: '이등변삼각형' },
        { svg: svgCylinder('',''), name: '원기둥', ans: '직사각형' }
      ];
      const c = pick(cases);
      const mc = mcFrom(c.ans, ['원','사다리꼴','이등변삼각형','직사각형','정삼각형'].filter(x=>x!==c.ans));
      return {
        stem: `다음 그림에서 ${c.name}을 회전축을 포함하는 평면으로 자를 때 생기는 단면의 모양을 고르시오.`,
        figure: c.svg,
        ...mc,
        solution: `${c.name}을 회전축을 포함하는 평면으로 자르면 단면의 모양은 ${c.ans}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1h_u5_2_2_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([2, 3]);
      const trues = [
        '사각기둥의 두 밑면은 서로 합동이다.',
        '오각뿔대의 옆면은 사다리꼴이다.',
        '삼각뿔의 옆면은 삼각형이다.'
      ];
      const falses = [
        '원기둥의 옆면은 원이다.',
        '오각뿔의 옆면은 모두 정삼각형이다.',
        '각뿔대의 두 밑면은 서로 합동이다.'
      ];
      const items = shuffle([...trues.slice(0,k), ...falses.slice(0,5-k)]);
      return {
        stem: `다음 설명 중 옳은 설명은 모두 몇 개인지 구하시오.\n${items.map((t,i)=>`${KOR_MARKS[i]} ${t}`).join(' ')}`,
        answer: String(k),
        solution: `각기둥의 두 밑면은 합동, 각뿔대의 옆면은 사다리꼴, 각뿔의 옆면은 삼각형이므로 옳은 것은 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1h_u5_2_3_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const targetF = pick([6, 7]);
      const pool = [
        polyProps(4,'pyr'), polyProps(6,'pyr'), polyProps(5,'pyr'),
        polyProps(6,'prism'), polyProps(4,'prism'), polyProps(3,'prism'),
        polyProps(5,'prism'), polyProps(4,'frustum')
      ];
      const chosen = shuffle(pool).slice(0, 6);
      const ans = chosen.filter(x=>x.f===targetF).length;
      return {
        stem: `다음 중에서 ${kFaceName(targetF)}인 도형의 개수를 구하시오.\n${chosen.map((x,i)=>`${KOR_MARKS[i]} ${x.name}`).join(' ')}`,
        answer: String(ans),
        solution: `면의 개수가 $${targetF}$개인 도형은 ${chosen.filter(x=>x.f===targetF).map(x=>x.name).join(', ')}으로 모두 $${ans}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1h_u5_2_3_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([4,5,6,7]);
      const kind = pick(['prism','pyr','frustum']);
      const p = polyProps(n, kind);
      return {
        stem: `${p.name}의 면의 개수를 $a$개, 꼭짓점의 개수를 $b$개, 모서리의 개수를 $c$개라고 할 때, $a+b-c$의 값을 구하시오.`,
        answer: '2',
        solution: `${p.name}에서 $a=${p.f}$, $b=${p.v}$, $c=${p.e}$이므로 $a+b-c=${p.f}+${p.v}-${p.e}=2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1h_u5_2_3_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([6,7,8,9,10]);
      const f = n + 2;
      const ans = 3 * n + 2 * n;
      return {
        stem: `면의 개수가 $${f}$인 각뿔대의 모서리의 개수와 꼭짓점의 개수의 합을 구하시오.`,
        answer: String(ans),
        solution: `면이 $${f}$개인 각뿔대는 밑면이 $${n}$각형이므로 모서리는 $3\\times${n}=${3*n}$개, 꼭짓점은 $2\\times${n}=${2*n}$개이다.\n따라서 합은 $${3*n}+${2*n}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1h_u5_2_3_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const sumFace = pick([7, 9, 10]);
      const a = randInt(1, 3), b = randInt(4, 6);
      const oppA = sumFace - a, oppB = sumFace - b;
      const ans = oppA + oppB;
      const cells = [[1,0,String(a)],[1,1,'2'],[0,1,String(b)],[2,1,'㉠'],[1,2,'4'],[1,3,'㉡']];
      // Wait: in 1-4-1 cross, [0,1] opposes [2,1] -> b opposes ㉠; [1,0] opposes [1,2] -> let's put a at [1,1] which opposes [1,3]=㉡!
      const cells2 = [[1,0,'5'],[1,1,String(a)],[0,1,String(b)],[2,1,'㉠'],[1,2,'4'],[1,3,'㉡']];
      const fig = svgPlatonicNet('cube_dice', {cells: cells2});
      return {
        stem: `다음 그림과 같은 전개도로 정육면체를 만들었다. 마주 보는 두 면의 수의 합이 모두 $${sumFace}$로 같을 때, ㉠과 ㉡에 들어갈 수의 합을 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `전개도를 접었을 때 ㉠은 $${b}$와 마주 보므로 $㉠=${sumFace}-${b}=${oppB}$이고, ㉡은 $${a}$와 마주 보므로 $㉡=${sumFace}-${a}=${oppA}$이다.\n따라서 $㉠+㉡=${oppB}+${oppA}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1h_u5_2_3_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA);
      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));
      return {
        stem: `다음 조건을 모두 만족하는 정다면체를 고르시오.\n한 꼭짓점에 모인 면의 개수는 $${p.deg}$이고, 꼭짓점의 개수는 $${p.v}$이며, 면은 ${p.shape}이다.`,
        ...mc,
        solution: `조건을 만족하는 정다면체는 ${p.name}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1h_u5_2_3_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { p2: 'trap_offset', s3: 'cyl_frustum' },
        { p2: 'rect_offset', s3: 'hollow_cyl' },
        { p2: 'tri_rect', s3: 'cyl_cone' },
        { p2: 'trap', s3: 'frustum' },
        { p2: 'rt_tri_hyp', s3: 'double_cone' }
      ];
      const target = pick(pairs);
      const all5 = shuffle(pairs);
      const ansIdx = all5.indexOf(target);
      const fig = svgPanelRow([svgRev2D(target.p2), svgPanelRow(all5.map(x=>svg3DRev(x.s3)), CIRCLED, {cellW:115, cellH:120})], ['[평면도형]', ''], {cols:1, cellW:580, cellH:145});
      return {
        stem: `다음 그림에서 평면도형을 직선 $l$을 축으로 하여 한 바퀴 회전시킬 때 생기는 입체도형을 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `평면도형을 직선 $l$을 축으로 한 바퀴 회전시키면 ${CIRCLED[ansIdx]}와 같은 입체도형이 생긴다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1h_u5_2_3_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { s3: 'hollow_cyl', p2: 'rect_offset', name: '속이 빈 원기둥' },
        { s3: 'cyl_frustum', p2: 'trap_offset', name: '가운데가 뚫린 원뿔대' },
        { s3: 'frustum', p2: 'trap', name: '원뿔대' },
        { s3: 'cyl_cone', p2: 'tri_rect', name: '원기둥과 원뿔' },
        { s3: 'cone', p2: 'rt_tri', name: '원뿔' }
      ];
      const target = pairs[1];
      const all5 = shuffle(pairs);
      const ansIdx = all5.indexOf(target);
      const fig = svgPanelRow([svg3DRev(target.s3), svgPanelRow(all5.map(x=>svgRev2D(x.p2)), CIRCLED, {cellW:110, cellH:120})], ['[회전체]', ''], {cols:1, cellW:560, cellH:145});
      return {
        stem: `다음 그림과 같은 회전체를 만들기 위해 직선 $l$을 축으로 하여 평면도형을 한 바퀴 회전시키려고 한다. 이때 회전시킬 평면도형을 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `회전축에서 떨어진 도형을 회전해야 안쪽이 빈 형태가 생기므로 알맞은 평면도형은 ${CIRCLED[ansIdx]}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1h_u5_2_3_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rights = ['원기둥-직사각형', '구-원', '원뿔-이등변삼각형', '원뿔대-사다리꼴'];
      const wrongPool = [
        ['반구-원', '반구를 회전축을 포함하는 평면으로 자른 단면은 반원이다.'],
        ['원뿔-삼각뿔', '원뿔을 회전축을 포함하는 평면으로 자른 단면은 이등변삼각형이다.'],
        ['원기둥-원', '원기둥을 회전축을 포함하는 평면으로 자른 단면은 직사각형이다.']
      ];
      const [wrong, reason] = pick(wrongPool);
      const mc = mcFrom(wrong, rights);
      return {
        stem: `다음 중 회전체와 회전축을 포함하는 평면으로 자를 때 생기는 단면의 모양을 잘못 짝 지은 것을 고르시오.`,
        ...mc,
        solution: `${reason}\n따라서 '${wrong}'은 옳지 않다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1h_u5_2_3_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([2, 3]);
      const trues = [
        '회전축을 포함하는 평면으로 자른 단면은 항상 서로 합동이다.',
        '회전축에 수직인 평면으로 자른 단면의 경계는 항상 원이다.'
      ];
      const falses = [
        '회전체의 회전축은 한 개뿐이다.',
        '원기둥을 회전축을 포함하는 평면으로 자른 단면은 원이다.',
        '원뿔을 회전축에 수직인 평면으로 자른 단면은 항상 합동이다.'
      ];
      const items = shuffle([...trues.slice(0,4-k), ...falses.slice(0,k)]);
      return {
        stem: `회전체에 대한 설명 중 옳지 않은 것의 개수를 구하시오.\n${items.map((t,i)=>`${KOR_MARKS[i]} ${t}`).join(' ')}`,
        answer: String(k),
        solution: `구의 회전축은 무수히 많고, 원기둥의 축 포함 단면은 직사각형이므로 옳지 않은 것은 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_1_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const polys = shuffle(['육각기둥','직육면체','삼각뿔대','정팔면체','오각뿔']);
      const nonPolys = shuffle(['구','원뿔대','원기둥','원뿔','반구']);
      const k = randInt(3, 5);
      const items = shuffle([...polys.slice(0,k).map(x=>({n:x,ok:true})), ...nonPolys.slice(0,6-k).map(x=>({n:x,ok:false}))]);
      return {
        stem: `다음 도형 중에서 다면체인 것의 개수를 구하시오.\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join(' ')}`,
        answer: String(k),
        solution: `다면체는 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}으로 모두 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_1_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rights = ['정육면체 - 정사각형', '정육각뿔대 - 사다리꼴', '정사면체 - 정삼각형', '정삼각뿔 - 이등변삼각형'];
      const wrong = '정사각기둥 - 정사각형';
      const mc = mcFrom(wrong, rights);
      return {
        stem: `다음 중 입체도형과 그 도형의 옆면 모양을 짝지은 것으로 옳지 않은 것을 고르시오.`,
        ...mc,
        solution: `정사각기둥의 옆면은 직사각형이지 항상 정사각형인 것은 아니다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_1_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([10, 12, 14, 15, 16]);
      const e = 2 * n;
      const ans = 2 * (n + 1);
      const mc = numChoices(ans, [-4,-2,2,4]);
      return {
        stem: `모서리의 개수가 $${e}$개인 각뿔의 면의 개수를 $a$개, 꼭짓점의 개수를 $b$개라 할 때, $a+b$의 값을 고르시오.`,
        ...mc,
        solution: `밑면이 $n$각형인 각뿔에서 $2n=${e}$이므로 $n=${n}$이다.\n따라서 $a=b=${n+1}$이므로 $a+b=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_1_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([6,7,8]);
      const trues = [
        '삼각뿔대는 오면체이다.',
        '사각뿔의 옆면의 모양은 삼각형이다.',
        '오각뿔대의 옆면의 모양은 사다리꼴이다.',
        '팔각뿔은 면의 개수와 꼭짓점의 개수가 같다.'
      ];
      const bad = `${kPolyName(n,'prism')}의 모서리의 개수는 $${3*n+1}$개이다.`;
      const mc = mcFrom(bad, trues);
      return {
        stem: `다음 중 다면체에 대한 설명으로 옳지 않은 것을 고르시오.`,
        ...mc,
        solution: `${kPolyName(n,'prism')}의 모서리의 개수는 $3\\times${n}=${3*n}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_1_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([3, 4, 5]);
      const ans = PLATONIC_DATA.filter(x=>x.deg!==k).length;
      return {
        stem: `다음 정다면체 중 한 꼭짓점에 모이는 면의 개수가 $${k}$개가 아닌 것의 개수를 구하시오.\n정사면체, 정육면체, 정팔면체, 정십이면체, 정이십면체`,
        answer: String(ans),
        solution: `한 꼭짓점에 모이는 면의 개수가 $${k}$개인 정다면체는 $${5-ans}$개이므로 아닌 것은 $${ans}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_1_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const revs = shuffle(['구','원뿔대','원기둥','원뿔']);
      const nonRevs = shuffle(['사각뿔대','정육면체','육각기둥','오각뿔']);
      const items = shuffle([...revs.slice(0,3).map(x=>({n:x,ok:true})), ...nonRevs.slice(0,3).map(x=>({n:x,ok:false}))]);
      const okMarks = items.map((x,i)=>x.ok?KOR_PLAIN[i]:null).filter(Boolean).join(', ');
      const wrongs = [];
      for (let t=0; t<15; t++) {
        const sub = shuffle(KOR_PLAIN.slice(0,6)).slice(0, pick([2,3])).sort((a,b)=>KOR_PLAIN.indexOf(a)-KOR_PLAIN.indexOf(b)).join(', ');
        if (sub !== okMarks && !wrongs.includes(sub)) wrongs.push(sub);
      }
      const mc = mcFrom(okMarks, wrongs.slice(0,4));
      return {
        stem: `다음 도형 중에서 회전체인 도형만을 모두 나열한 것을 고르시오.\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join(' ')}`,
        ...mc,
        solution: `회전체는 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}이므로 ${okMarks}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_1_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const kind = pick(['rect_offset', 'rect']);
      const okShape = kind === 'rect_offset' ? 'ring' : 'circle';
      const shapes = shuffle([okShape, 'rect', 'tri', 'trap', okShape==='ring'?'circle':'ring']);
      const ansIdx = shapes.indexOf(okShape);
      const fig = svgPanelRow([svgRev2D(kind), svgPanelRow(shapes.map(k=>svgShape2D(k)), CIRCLED, {cellW:105, cellH:105})], ['[평면도형]', ''], {cols:1, cellW:540, cellH:130});
      return {
        stem: `다음 그림과 같은 평면도형을 직선 $l$을 축으로 하여 $360^\\circ$ 회전시킬 때 생기는 입체도형을 회전축에 수직인 평면으로 자른 단면을 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `회전축에 수직인 평면으로 자른 단면은 ${kind==='rect_offset'?'도넛(고리)':'원'} 모양이므로 ${CIRCLED[ansIdx]}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_1_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 6]);
      const nSph = pick([2, 3]);
      const h = 2 * r * nSph;
      const vCyl = r * r * h;
      const vSphs = (nSph * 4 * Math.pow(r, 3)) / 3;
      const ans = vCyl - vSphs;
      const fig = svgCylinder(`${r} cm`, `${h} cm`, {spheres: nSph, W:170, H:170});
      return {
        stem: `다음 그림과 같이 물이 가득 찬 원기둥 모양의 물통 안에 반지름의 길이가 $${r}\\,\\mathrm{cm}$인 구 모양의 구슬 $${nSph}$개를 꼭 맞도록 넣었다. 구슬을 뺐을 때 물통에 남아 있는 물의 양이 $a\\pi\\,\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `원기둥의 부피는 $\\pi\\times${r}^2\\times${h}=${vCyl}\\pi$, 구슬 $${nSph}$개의 부피는 $${nSph}\\times\\dfrac{4}{3}\\pi\\times${r}^3=${vSphs}\\pi$이다.\n따라서 남은 물의 양은 $${vCyl}\\pi-${vSphs}\\pi=${ans}\\pi$이므로 $a=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_2_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const nonPoly = pick(['원뿔대', '원기둥', '원뿔', '구', '반구']);
      const mc = mcFrom(nonPoly, ['삼각기둥', '정사면체', '육각뿔', '직육면체']);
      return {
        stem: `다음 중 다면체가 아닌 입체도형을 고르시오.`,
        ...mc,
        solution: `${nonPoly}는 곡면을 포함하므로 다면체가 아니다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_2_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([2, 3]);
      const trues = ['삼각기둥-직사각형', '사각뿔-삼각형', '사각뿔대-사다리꼴'];
      const falses = ['삼각뿔-사각형', '오각기둥-오각형', '육각뿔대-삼각형'];
      const items = shuffle([...trues.slice(0,k), ...falses.slice(0,5-k)]);
      return {
        stem: `다음 중 각 다면체와 옆면의 모양이 옳게 짝지어진 것의 개수를 구하시오.\n${items.map((t,i)=>`${CIRCLED[i]} ${t}`).join(' ')}`,
        answer: String(k),
        solution: `기둥의 옆면은 직사각형, 뿔은 삼각형, 뿔대는 사다리꼴이므로 옳은 것은 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_2_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([5,6,7,8]);
      const p = polyProps(n, 'prism');
      const ans = p.e - p.f;
      return {
        stem: `꼭짓점의 개수가 $${p.v}$개인 각기둥의 면의 개수를 $a$개, 모서리의 개수를 $b$개라 할 때, $b-a$의 값을 구하시오.`,
        answer: String(ans),
        solution: `꼭짓점이 $2n=${p.v}$이므로 $n=${n}$각기둥이다.\n면은 $a=${p.f}$개, 모서리는 $b=${p.e}$개이므로 $b-a=${p.e}-${p.f}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_2_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([2, 3]);
      const trues = [
        '두 밑면은 서로 평행하다.',
        '삼각뿔대는 삼각뿔보다 꼭짓점의 개수가 $2$개 더 많다.',
        '사각뿔대는 사각뿔보다 면의 개수가 $1$개 더 많다.'
      ];
      const falses = [
        '두 밑면은 합동이다.',
        '옆면은 삼각형이다.',
        '옆면은 직사각형이다.'
      ];
      const items = shuffle([...trues.slice(0,k), ...falses.slice(0,5-k)]);
      return {
        stem: `다음 중 각뿔대에 대한 설명 중 옳은 것의 개수를 구하시오.\n${items.map((t,i)=>`${CIRCLED[i]} ${t}`).join(' ')}`,
        answer: String(k),
        solution: `각뿔대의 두 밑면은 평행하지만 합동은 아니며 옆면은 사다리꼴이다.\n따라서 옳은 설명은 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const trues = [
        '정다면체의 각 면은 항상 합동이다.',
        '각 꼭짓점에 모이는 면의 개수는 모두 같다.',
        '정다면체 중에는 평행한 면을 가진 것도 있다.',
        '정다면체의 면이 될 수 있는 다각형은 정삼각형, 정사각형, 정오각형뿐이다.'
      ];
      const bad = pick(['정다면체의 종류는 모두 여섯 가지뿐이다.', '모든 정다면체에는 서로 평행한 면이 있다.']);
      const mc = mcFrom(bad, trues);
      return {
        stem: `다음 중 정다면체에 대한 설명으로 옳지 않은 것을 고르시오.`,
        ...mc,
        solution: `정다면체는 $5$가지뿐이며, 정사면체에는 서로 평행한 면이 없다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_2_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = svgPlatonicNet('octa');
      const mc = mcFrom('정육면체와 모서리의 개수가 같다.', [
        '꼭짓점의 개수는 $7$개이다.',
        '모서리의 개수는 $8$개이다.',
        '평행한 면이 $3$쌍이다.',
        '한 꼭짓점에 정삼각형이 $3$개 모여 만들어지는 정다면체이다.'
      ]);
      return {
        stem: `다음 그림과 같은 전개도를 접어서 만들 수 있는 정다면체에 대한 설명으로 옳은 것을 고르시오.`,
        figure: fig,
        ...mc,
        solution: `전개도는 정팔면체를 나타내며, 정팔면체와 정육면체는 모두 모서리의 개수가 $12$개로 같다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_2_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const revs = shuffle(['원기둥','원뿔','원뿔대','구','반구']);
      const nonRevs = shuffle(['육각뿔대','직육면체','정팔면체','삼각기둥']);
      const k = randInt(2, 4);
      const items = shuffle([...revs.slice(0,k).map(x=>({n:x,ok:true})), ...nonRevs.slice(0,6-k).map(x=>({n:x,ok:false}))]);
      return {
        stem: `다음 입체도형 중 회전체의 개수를 구하시오.\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join(' ')}`,
        answer: String(k),
        solution: `회전체는 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}의 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_2_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const c = pick(['원뿔-이등변삼각형', '원기둥-직사각형', '원뿔대-등변사다리꼴']);
      const w = ['원기둥-사다리꼴', '원뿔대-직사각형', '반구-원', '구-직사각형'];
      const mc = mcFrom(c, w);
      return {
        stem: `다음 중 회전체와 회전축을 포함하는 평면으로 잘랐을 때의 단면을 바르게 짝지은 것을 고르시오.`,
        ...mc,
        solution: `회전축을 포함하는 평면으로 자르면 '${c}'이 바르게 짝지어진 것이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_2_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { p2: 'rt_tri_hyp', s3: 'double_cone' },
        { p2: 'trap', s3: 'frustum' },
        { p2: 'tri_rect', s3: 'cyl_cone' },
        { p2: 'rect_offset', s3: 'hollow_cyl' },
        { p2: 'semi', s3: 'sphere' }
      ];
      const target = pairs[0];
      const all5 = shuffle(pairs);
      const ansIdx = all5.indexOf(target);
      const fig = svgPanelRow([svgRev2D(target.p2), svgPanelRow(all5.map(x=>svg3DRev(x.s3)), CIRCLED, {cellW:115, cellH:120})], ['[평면도형]', ''], {cols:1, cellW:580, cellH:145});
      return {
        stem: `다음 그림과 같은 평면도형을 직선 $l$을 축으로 하여 $360^\\circ$만큼 회전시킬 때 생기는 입체도형을 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `빗변을 회전축으로 돌리면 밑면을 맞댄 두 원뿔 모양인 ${CIRCLED[ansIdx]}이 생긴다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_3_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const polys = shuffle(['사각뿔','오각기둥','정육면체','삼각뿔대','팔각뿔']);
      const others = shuffle(['원뿔','육각형','원기둥','오각형','구']);
      const items = shuffle([...polys.slice(0,4).map(x=>({n:x,ok:true})), ...others.slice(0,4).map(x=>({n:x,ok:false}))]);
      const okMarks = items.map((x,i)=>x.ok?KOR_PLAIN[i]:null).filter(Boolean).join(', ');
      const wrongs = [];
      for (let t=0; t<20; t++) {
        const sub = shuffle(KOR_PLAIN.slice(0,8)).slice(0,4).sort((a,b)=>KOR_PLAIN.indexOf(a)-KOR_PLAIN.indexOf(b)).join(', ');
        if (sub !== okMarks && !wrongs.includes(sub)) wrongs.push(sub);
      }
      const mc = mcFrom(okMarks, wrongs.slice(0,4));
      return {
        stem: `다음 도형 중 다면체인 것만 모은 것을 고르시오.\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join(' ')}`,
        ...mc,
        solution: `다각형인 면으로만 이루어진 입체도형은 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}이므로 ${okMarks}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_3_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const f = pick([7, 8, 9]);
      const c = `${kPolyName(f-1,'pyr')}, ${kPolyName(f-2,'prism')}`;
      const w = [
        `${kPolyName(4,'pyr')}, ${kPolyName(6,'prism')}`,
        `${kPolyName(5,'pyr')}, ${kPolyName(3,'prism')}`,
        `${kPolyName(6,'frustum')}, ${kPolyName(5,'prism')}`,
        `${kPolyName(3,'frustum')}, ${kPolyName(4,'prism')}`
      ];
      const mc = mcFrom(c, w);
      return {
        stem: `다음 중 ${kFaceName(f)}끼리 짝지어진 것을 고르시오.`,
        ...mc,
        solution: `${kPolyName(f-1,'pyr')}과 ${kPolyName(f-2,'prism')}은 모두 면의 개수가 $${f}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_3_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([5,6,7,8,9]);
      const diag = (n * (n - 3)) / 2;
      const p = polyProps(n, 'prism');
      const ans = p.v + p.f;
      const mc = numChoices(ans, [-3,-1,1,3]);
      return {
        stem: `대각선의 총 개수가 $${diag}$개인 다각형을 밑면으로 하는 각기둥의 꼭짓점 수를 $a$, 면의 수를 $b$라 할 때, $a+b$의 값을 고르시오.`,
        ...mc,
        solution: `$\\dfrac{n(n-3)}{2}=${diag}$이므로 밑면은 $${n}$각형이다.\n${p.name}의 꼭짓점은 $a=${p.v}$, 면은 $b=${p.f}$이므로 $a+b=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_3_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([4,5,6,7]);
      const p = polyProps(n, 'pyr');
      const mc = mcFrom(p.name, [kPolyName(n-1,'pyr'), kPolyName(n+1,'pyr'), kPolyName(n,'prism'), kPolyName(n-1,'prism')]);
      return {
        stem: `면의 개수가 $${p.f}$개이고, 옆면의 모양이 이등변삼각형이며, 모서리의 개수가 $${p.e}$개인 다면체가 있다. 이 다면체의 이름을 고르시오.`,
        ...mc,
        solution: `옆면이 삼각형이고 모서리가 $2n=${p.e}$개인 각뿔은 밑면이 $${n}$각형인 ${p.name}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_3_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([2, 3, 4]);
      const trues = ['정육면체-정사각형', '정팔면체-정삼각형', '정십이면체-정오각형', '정사면체-정삼각형'];
      const falses = ['정사면체-정사각형', '정이십면체-정팔각형', '정십이면체-정육각형'];
      const items = shuffle([...trues.slice(0,k), ...falses.slice(0,5-k)]);
      return {
        stem: `다음은 정다면체와 그 다면체의 각 면의 모양을 짝지은 것이다. 옳게 짝지은 것의 개수를 구하시오.\n${items.map((t,i)=>`${KOR_MARKS[i]} ${t}`).join(' ')}`,
        answer: String(k),
        solution: `정사면체·정팔면체·정이십면체는 정삼각형, 정육면체는 정사각형, 정십이면체는 정오각형이므로 옳은 것은 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_3_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA.filter(x=>x.net==='octa'||x.net==='dodeca'||x.net==='icosa'));
      const fig = svgPlatonicNet(p.net);
      const ans = p.v + p.e + p.deg;
      return {
        stem: `다음 그림에서 전개도를 접어 만들 수 있는 정다면체의 꼭짓점 수를 $a$, 모서리 수를 $b$, 한 꼭짓점에 모이는 면의 수를 $c$라 할 때, $a+b+c$의 값을 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `전개도는 ${p.name}이므로 $a=${p.v}$, $b=${p.e}$, $c=${p.deg}$이다.\n따라서 $a+b+c=${p.v}+${p.e}+${p.deg}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_3_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { p2: 'rect', s3: 'cyl', name: '원기둥' },
        { p2: 'rt_tri', s3: 'cone', name: '원뿔' },
        { p2: 'trap', s3: 'frustum', name: '원뿔대' },
        { p2: 'rt_tri_hyp', s3: 'double_cone', name: '두 원뿔을 맞댄 도형' },
        { p2: 'semi', s3: 'sphere', name: '구' }
      ];
      const chosen = shuffle(pairs);
      const badIdx = randInt(0,4);
      const wrong3D = pick(pairs.filter(x=>x.s3!==chosen[badIdx].s3));
      const cells = chosen.map((it,i)=>svgPanelRow([svgRev2D(it.p2,{W:110,H:110}), svg3DRev(i===badIdx?wrong3D.s3:it.s3)], ['',''], {cols:1, cellW:115, cellH:105}));
      const fig = svgPanelRow(cells, CIRCLED, {cols:5, cellW:120, cellH:235});
      return {
        stem: `다음 그림에서 각 평면도형을 직선 $l$을 축으로 하여 $360^\\circ$ 회전시킨 회전체의 겨냥도가 잘못 짝지어진 것을 고르시오.`,
        figure: fig,
        answer: CIRCLED[badIdx],
        solution: `${CIRCLED[badIdx]}의 평면도형을 회전하면 ${chosen[badIdx].name} 모양이 되어야 하므로 옳지 않다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_3_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const valids = ['circle', 'ellipse', 'tri', 'parabola'];
      const bad = 'rect';
      const all5 = shuffle([...valids, bad]);
      const ansIdx = all5.indexOf(bad);
      const fig = svgPanelRow([svgCone('','','',{W:130,H:115}), svgPanelRow(all5.map(k=>svgShape2D(k)), CIRCLED, {cellW:105, cellH:105})], ['[원뿔]', ''], {cols:1, cellW:540, cellH:130});
      return {
        stem: `다음 그림에서 원뿔을 한 평면으로 잘랐을 때 생기는 단면으로 알맞지 않은 것을 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `원뿔의 단면은 원, 타원, 이등변삼각형, 포물선이 될 수 있으며 직사각형(${CIRCLED[ansIdx]})은 될 수 없다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1i_u7_1_3_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([2, 4]);
      const hW = pick([3, 4]);
      const hTot = hW * k;
      const rTot = pick([6, 8]);
      const sec1 = k === 2 ? 30 : 15;
      const totSec = sec1 * Math.pow(k, 3);
      const ansMin = totSec / 60;
      if (!Number.isInteger(ansMin)) return null;
      const fig = svgCone(`${rTot} cm`, `${hTot} cm`, '', {inverted:true, waterFrac:1/k});
      return {
        stem: `다음 그림에서 높이가 $${hTot}\\,\\mathrm{cm}$이고 윗면 반지름의 길이가 $${rTot}\\,\\mathrm{cm}$인 원뿔 모양의 그릇에 일정한 속도로 물을 넣는다. 물의 높이가 $${hW}\\,\\mathrm{cm}$가 되는 데 $${sec1}$초 걸릴 때, 빈 그릇에 물을 가득 채우는 데 걸리는 시간을 분 단위로 구하시오.`,
        figure: fig,
        answer: String(ansMin),
        solution: `높이의 비가 $1:${k}$이므로 부피의 비는 $1:${Math.pow(k,3)}$이다.\n따라서 전체를 채우는 데 $${sec1}\\times${Math.pow(k,3)}=${totSec}$초, 즉 $${ansMin}$분이 걸린다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1j_u5_2_1_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const f = pick([6, 7, 8]);
      const goods = [polyProps(f-2,'prism'), polyProps(f-1,'pyr')];
      const bads = [polyProps(f-3,'frustum'), polyProps(f-2,'pyr')];
      const items = shuffle([...goods, ...bads]);
      const okMarks = items.map((x,i)=>x.f===f?KOR_PLAIN[i]:null).filter(Boolean).join(', ');
      const allPairs = ['ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄱ, ㄹ', 'ㄴ, ㄷ', 'ㄴ, ㄹ', 'ㄷ, ㄹ'].filter(p => p !== okMarks);
      const wrongs = shuffle(allPairs).slice(0, 4);
      const mc = mcFrom(okMarks, wrongs);
      return {
        stem: `다음 입체도형 중 면의 개수가 $${f}$개인 것을 고르시오.\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.name}`).join(' ')}`,
        ...mc,
        solution: `면이 $${f}$개인 도형은 ${goods.map(x=>x.name).join(', ')}이므로 ${okMarks}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1j_u5_2_1_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([4, 5, 6]);
      const p = polyProps(n, 'frustum');
      const trues = [
        `${kFaceName(p.f)}이다.`,
        `밑면의 모양은 ${p.base}이다.`,
        '옆면의 모양은 사다리꼴이다.',
        `면, 꼭짓점, 모서리의 개수의 합은 $${p.f+p.v+p.e}$개이다.`
      ];
      const bad = `${kPolyName(n,'pyr')}보다 면의 개수가 $3$개 더 많다.`;
      const mc = mcFrom(bad, trues);
      return {
        stem: `${p.name}에 대한 다음 설명 중 옳지 않은 것을 고르시오.`,
        ...mc,
        solution: `${p.name}는 ${kPolyName(n,'pyr')}보다 밑면이 $1$개 더 많아 면의 개수가 $1$개 더 많다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1j_u5_2_1_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([4,5,6,7]);
      const p = polyProps(n, 'pyr');
      const mc = mcFrom(p.name, [kPolyName(n-1,'pyr'), '직육면체', kPolyName(n+1,'prism'), kPolyName(n,'frustum')]);
      return {
        stem: `다음 조건을 모두 만족시키는 입체도형을 고르시오.\n㈎ 다면체이다. ㈏ 옆면의 모양은 삼각형이다. ㈐ 밑면은 ${p.base}이다.`,
        ...mc,
        solution: `옆면이 삼각형이고 밑면이 ${p.base}인 다면체는 ${p.name}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1j_u5_2_1_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA);
      const c = `${p.name}은 한 꼭짓점에 모인 면의 개수가 $${p.deg}$개이다.`;
      const w = [
        '정십이면체는 모든 면이 정육각형이다.',
        '정삼각형으로 만들 수 있는 정다면체는 $5$가지이다.',
        '합동인 정사각형으로 정팔면체를 만들 수 있다.',
        '평행한 두 면을 갖는 정다면체는 정육면체, 정십이면체의 $2$개이다.'
      ];
      const mc = mcFrom(c, w);
      return {
        stem: `다음 중 정다면체에 대한 설명으로 옳은 것을 고르시오.`,
        ...mc,
        solution: `${p.name}은 각 면이 ${p.shape}이고 한 꼭짓점에 $${p.deg}$개의 면이 모인다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1j_u5_2_1_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([3, 4, 5]);
      const ans = PLATONIC_DATA.filter(x=>x.deg!==k).length;
      return {
        stem: `다음 정다면체 중 한 꼭짓점에 모이는 면의 개수가 $${k}$개가 아닌 것의 개수를 구하시오.\n① 정사면체 ② 정육면체 ③ 정팔면체 ④ 정십이면체 ⑤ 정이십면체`,
        answer: String(ans),
        solution: `한 꼭짓점에 $${k}$개의 면이 모이는 정다면체는 $${5-ans}$개이므로 아닌 것은 $${ans}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1j_u5_2_1_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const revs = shuffle(['반구','원뿔','원기둥','원뿔대','구']);
      const nonRevs = shuffle(['정육면체','정사면체','삼각뿔','오각뿔대','사각기둥']);
      const k = randInt(3, 5);
      const items = shuffle([...revs.slice(0,k).map(x=>({n:x,ok:true})), ...nonRevs.slice(0,8-k).map(x=>({n:x,ok:false}))]);
      return {
        stem: `다음 입체도형 중 회전체의 개수를 구하시오.\n${items.map(x=>x.n).join(' ')}`,
        answer: String(k),
        solution: `회전체는 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}으로 모두 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1j_u5_2_1_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { p2: 'rect', s3: 'cyl', name: '원기둥' },
        { p2: 'rt_tri', s3: 'cone', name: '원뿔' },
        { p2: 'semi', s3: 'sphere', name: '구' },
        { p2: 'trap', s3: 'frustum', name: '원뿔대' },
        { p2: 'circle_offset', s3: 'torus', name: '도넛 모양 회전체' }
      ];
      const badIdx = randInt(0,4);
      const chosen = shuffle(pairs);
      const wrong3D = pick(pairs.filter(x=>x.s3!==chosen[badIdx].s3));
      const cells = chosen.map((it,i)=>svgPanelRow([svgRev2D(it.p2,{W:110,H:110}), svg3DRev(i===badIdx?wrong3D.s3:it.s3)], ['',''], {cols:1, cellW:115, cellH:105}));
      const fig = svgPanelRow(cells, CIRCLED, {cols:5, cellW:120, cellH:235});
      return {
        stem: `다음 그림에서 직선 $l$을 회전축으로 하여 한 바퀴 돌릴 때 생기는 입체도형을 서로 짝지은 것이다. 옳지 않은 것을 고르시오.`,
        figure: fig,
        answer: CIRCLED[badIdx],
        solution: `${CIRCLED[badIdx]}의 평면도형을 회전하면 ${chosen[badIdx].name}이 생기므로 제시된 입체도형과 맞지 않는다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1j_u5_2_1_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const valids = ['circle', 'ellipse', 'trap', 'parabola'];
      const bad = 'tri';
      const all5 = shuffle([...valids, bad]);
      const ansIdx = all5.indexOf(bad);
      const fig = svgPanelRow([svgConeFrustum('','','','',{W:130,H:115}), svgPanelRow(all5.map(k=>svgShape2D(k)), CIRCLED, {cellW:105, cellH:105})], ['[원뿔대]', ''], {cols:1, cellW:540, cellH:130});
      return {
        stem: `다음 그림에서 원뿔대를 평면으로 잘랐을 때 나올 수 있는 단면의 모양이 아닌 것을 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `원뿔대를 평면으로 자르면 원, 타원, 사다리꼴 등은 생길 수 있으나 삼각형(${CIRCLED[ansIdx]})은 생길 수 없다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1j_u5_2_1_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 4, 5]);
      const ans = randInt(2, 5);
      const hCyl = randInt(6, 12);
      const hCone = (3 * hCyl) / ans;
      if (!Number.isInteger(hCone) || hCone < 3) return null;
      const s1 = svgCone(`${r} cm`, `${hCone} cm`, '', {inverted:true, W:155, H:150});
      const s2 = svgCylinder(`${r} cm`, `${hCyl} cm`, {W:155, H:150, rx:38, ry:11});
      const fig = svgPanelRow([s1, s2], ['원뿔 그릇', '원기둥 그릇'], {cellW:165, cellH:165});
      return {
        stem: `다음 그림에서 원뿔 모양의 그릇에 물을 가득 부어 원기둥 모양의 그릇을 채우려고 한다. 원기둥 모양의 그릇을 가득 채우려면 원뿔 모양의 그릇으로 최소한 몇 번 부어야 하는지 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `원뿔의 부피는 $\\dfrac{1}{3}\\pi\\times${r}^2\\times${hCone}$, 원기둥의 부피는 $\\pi\\times${r}^2\\times${hCyl}$이다.\n따라서 필요한 횟수는 $\\dfrac{${hCyl}}{${hCone}/3}=${ans}$번이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1j_u5_2_2_001":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const polys = shuffle(['오각뿔','사각기둥','사각뿔','정사면체','육각뿔대']);
      const nonPolys = shuffle(['구','원기둥','원뿔','원뿔대','반구']);
      const k = randInt(3, 5);
      const items = shuffle([...polys.slice(0,k), ...nonPolys.slice(0,8-k)]);
      return {
        stem: `${items.join(', ')} 중 다면체인 것의 개수를 구하시오.`,
        answer: String(k),
        solution: `다면체는 ${polys.slice(0,k).join(', ')}의 $${k}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1j_u5_2_2_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const targetF = pick([7, 8]);
      const pool = [
        polyProps(6,'pyr'), polyProps(6,'frustum'), polyProps(5,'pyr'), polyProps(5,'prism'),
        polyProps(7,'pyr'), polyProps(7,'frustum'), polyProps(6,'prism'), polyProps(8,'pyr')
      ];
      const chosen = shuffle(pool).slice(0, 5);
      const ans = chosen.filter(x=>x.f===targetF).length;
      return {
        stem: `${chosen.map(x=>x.name).join(', ')} 중 ${kFaceName(targetF)}인 것의 개수를 구하시오.`,
        answer: String(ans),
        solution: `면이 $${targetF}$개인 입체도형은 ${chosen.filter(x=>x.f===targetF).map(x=>x.name).join(', ')}으로 $${ans}$개이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1j_u5_2_2_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const n = pick([5, 6]);
      const kind = pick(['prism', 'pyr', 'frustum']);
      const p = polyProps(n, kind);
      const fig = kind==='prism'?svgNGonPrism(n):(kind==='pyr'?svgNGonPyramid(n):svgNGonFrustum(n));
      const wrongs = [kPolyName(n,'prism'), kPolyName(n,'pyr'), kPolyName(n,'frustum'), kPolyName(n-1,'prism'), kPolyName(n+1,'pyr')].filter(x=>x!==p.name);
      const mc = mcFrom(p.name, wrongs);
      return {
        stem: `다음 그림과 같은 입체도형의 이름을 고르시오.`,
        figure: fig,
        ...mc,
        solution: `밑면의 모양과 옆면의 형태를 보면 주어진 입체도형은 ${p.name}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1j_u5_2_2_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const trues = [
        '면의 개수는 $6$개이다.',
        '꼭짓점의 개수는 $8$개이다.',
        '모든 면은 서로 합동이다.',
        '모든 면은 정사각형이다.'
      ];
      const bad = pick(['모서리의 개수는 $10$개이다.', '한 꼭짓점에 모이는 면은 $4$개이다.']);
      const mc = mcFrom(bad, trues);
      return {
        stem: `정육면체에 대한 다음 설명 중 옳지 않은 것을 고르시오.`,
        ...mc,
        solution: `정육면체는 면 $6$개, 꼭짓점 $8$개, 모서리 $12$개이며 한 꼭짓점에 $3$개의 정사각형이 모인다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1j_u5_2_2_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick(PLATONIC_DATA);
      const ans = p.v - p.deg;
      const mc = numChoices(ans, [-2,-1,1,2]);
      return {
        stem: `${p.name}의 꼭짓점의 개수를 $a$, 한 꼭짓점에 모이는 면의 개수를 $b$라고 할 때, $a-b$의 값을 고르시오.`,
        ...mc,
        solution: `${p.name}에서 $a=${p.v}$, $b=${p.deg}$이므로 $a-b=${p.v}-${p.deg}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1j_u5_2_2_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const q = pick([
        { ask: '한 꼭짓점에 모이는 면의 개수를 모두 더한 값', vals: [3,3,4,3,5], ans: 18 },
        { ask: '면의 개수를 모두 더한 값', vals: [4,6,8,12,20], ans: 50 },
        { ask: '꼭짓점의 개수를 모두 더한 값', vals: [4,8,6,20,12], ans: 50 }
      ]);
      const mc = numChoices(q.ans, [-4,-2,2,4]);
      return {
        stem: `다섯 정다면체에서 ${q.ask}을 고르시오.`,
        ...mc,
        solution: `다섯 정다면체(정사면체, 정육면체, 정팔면체, 정십이면체, 정이십면체)의 값을 모두 더하면 $${q.vals.join('+')}=${q.ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1j_u5_2_2_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const pairs = [
        { p2: 'trap', name: '원뿔대' },
        { p2: 'rt_tri', name: '원뿔' },
        { p2: 'rect', name: '원기둥' },
        { p2: 'semi', name: '구' },
        { p2: 'rect_offset', name: '속이 빈 원기둥' }
      ];
      const all5 = shuffle(pairs);
      const ansIdx = all5.findIndex(x=>x.p2==='trap');
      const fig = svgPanelRow(all5.map(x=>svgRev2D(x.p2)), CIRCLED, {cellW:110, cellH:120});
      return {
        stem: `다음 그림에서 평면도형을 직선 $l$을 회전축으로 하여 한 바퀴 돌릴 때 생기는 입체도형이 원뿔대인 것을 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `원뿔대를 만들려면 회전축에 수직인 두 밑변을 가진 사다리꼴을 돌려야 하므로 ${CIRCLED[ansIdx]}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1j_u5_2_2_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const c = pick(['원뿔대-사다리꼴', '원기둥-직사각형', '원뿔-이등변삼각형']);
      const w = ['원기둥-타원', '원뿔-부채꼴', '반구-원', '구-반원'];
      const mc = mcFrom(c, w);
      return {
        stem: `다음 중 회전체와 그 회전체를 회전축을 포함하는 평면으로 자른 단면을 짝지은 것으로 옳은 것을 고르시오.`,
        ...mc,
        solution: `회전축을 포함하는 평면으로 자르면 원뿔대는 등변사다리꼴, 원기둥은 직사각형, 원뿔은 이등변삼각형, 구는 원, 반구는 반원이 된다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_01_m1_f1j_u5_2_2_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const nets = ['cone_frustum', 'cone', 'cyl', 'tri_prism', 'sq_pyr'];
      const all5 = shuffle(nets);
      const ansIdx = all5.indexOf('cone_frustum');
      const fig = svgPanelRow(all5.map(k=>svgSolidNet(k, {W:130, H:115})), CIRCLED, {cellW:115, cellH:125});
      return {
        stem: `다음 그림에서 원뿔대의 전개도를 고르시오.`,
        figure: fig,
        answer: CIRCLED[ansIdx],
        solution: `원뿔대의 전개도는 부채꼴의 일부인 옆면과 크기가 다른 두 원으로 이루어져 있으므로 ${CIRCLED[ansIdx]}이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
};
const __F1_LEVEL={"f1_72_04_01_m1_f11a_u5_2_1_001": 3, "f1_72_04_01_m1_f11a_u5_2_1_002": 2, "f1_72_04_01_m1_f11a_u5_2_1_003": 2, "f1_72_04_01_m1_f11a_u5_2_1_004": 2, "f1_72_04_01_m1_f11a_u5_2_1_005": 3, "f1_72_04_01_m1_f11a_u5_2_1_006": 2, "f1_72_04_01_m1_f11a_u5_2_1_007": 3, "f1_72_04_01_m1_f11a_u5_2_1_008": 3, "f1_72_04_01_m1_f11a_u5_2_1_009": 3, "f1_72_04_01_m1_f11a_u5_2_1_010": 3, "f1_72_04_01_m1_f11a_u5_2_1_011": 3, "f1_72_04_01_m1_f11a_u5_2_2_001": 2, "f1_72_04_01_m1_f11a_u5_2_2_002": 3, "f1_72_04_01_m1_f11a_u5_2_2_003": 2, "f1_72_04_01_m1_f11a_u5_2_2_004": 3, "f1_72_04_01_m1_f11a_u5_2_2_005": 3, "f1_72_04_01_m1_f11a_u5_2_2_007": 3, "f1_72_04_01_m1_f11a_u5_2_2_008": 3, "f1_72_04_01_m1_f11a_u5_2_2_009": 3, "f1_72_04_01_m1_f11a_u5_2_2_010": 2, "f1_72_04_01_m1_f11a_u5_2_3_001": 3, "f1_72_04_01_m1_f11a_u5_2_3_002": 3, "f1_72_04_01_m1_f11a_u5_2_3_003": 3, "f1_72_04_01_m1_f11a_u5_2_3_004": 2, "f1_72_04_01_m1_f11a_u5_2_3_005": 3, "f1_72_04_01_m1_f11a_u5_2_3_007": 4, "f1_72_04_01_m1_f11a_u5_2_3_008": 4, "f1_72_04_01_m1_f11a_u5_2_3_010": 3, "f1_72_04_01_m1_f1b_u5_2_1_001": 2, "f1_72_04_01_m1_f1b_u5_2_1_002": 3, "f1_72_04_01_m1_f1b_u5_2_1_003": 2, "f1_72_04_01_m1_f1b_u5_2_1_004": 3, "f1_72_04_01_m1_f1b_u5_2_1_005": 4, "f1_72_04_01_m1_f1b_u5_2_1_007": 3, "f1_72_04_01_m1_f1b_u5_2_1_010": 4, "f1_72_04_01_m1_f1b_u5_2_1_011": 3, "f1_72_04_01_m1_f1b_u5_2_1_016": 4, "f1_72_04_01_m1_f1b_u5_2_2_001": 2, "f1_72_04_01_m1_f1b_u5_2_2_002": 2, "f1_72_04_01_m1_f1b_u5_2_2_003": 3, "f1_72_04_01_m1_f1b_u5_2_2_004": 3, "f1_72_04_01_m1_f1b_u5_2_2_006": 3, "f1_72_04_01_m1_f1b_u5_2_2_007": 2, "f1_72_04_01_m1_f1b_u5_2_2_008": 3, "f1_72_04_01_m1_f1b_u5_2_2_009": 3, "f1_72_04_01_m1_f1b_u5_2_2_010": 3, "f1_72_04_01_m1_f1b_u5_2_3_001": 2, "f1_72_04_01_m1_f1b_u5_2_3_002": 3, "f1_72_04_01_m1_f1b_u5_2_3_003": 4, "f1_72_04_01_m1_f1b_u5_2_3_004": 3, "f1_72_04_01_m1_f1b_u5_2_3_005": 4, "f1_72_04_01_m1_f1b_u5_2_3_009": 2, "f1_72_04_01_m1_f1b_u5_2_3_011": 3, "f1_72_04_01_m1_f1c_u7_1_1_001": 3, "f1_72_04_01_m1_f1c_u7_1_1_002": 2, "f1_72_04_01_m1_f1c_u7_1_1_003": 4, "f1_72_04_01_m1_f1c_u7_1_1_004": 3, "f1_72_04_01_m1_f1c_u7_1_1_005": 2, "f1_72_04_01_m1_f1c_u7_1_1_006": 3, "f1_72_04_01_m1_f1c_u7_1_1_007": 3, "f1_72_04_01_m1_f1c_u7_1_1_008": 3, "f1_72_04_01_m1_f1c_u7_1_1_018": 4, "f1_72_04_01_m1_f1c_u7_1_2_001": 2, "f1_72_04_01_m1_f1c_u7_1_2_002": 3, "f1_72_04_01_m1_f1c_u7_1_2_003": 3, "f1_72_04_01_m1_f1c_u7_1_2_004": 3, "f1_72_04_01_m1_f1c_u7_1_2_005": 4, "f1_72_04_01_m1_f1c_u7_1_3_001": 3, "f1_72_04_01_m1_f1c_u7_1_3_008": 4, "f1_72_04_01_m1_f1c_u7_1_3_013": 4, "f1_72_04_01_m1_f1d_u5_2_1_001": 3, "f1_72_04_01_m1_f1d_u5_2_1_002": 4, "f1_72_04_01_m1_f1d_u5_2_1_003": 2, "f1_72_04_01_m1_f1d_u5_2_1_004": 2, "f1_72_04_01_m1_f1d_u5_2_1_005": 2, "f1_72_04_01_m1_f1d_u5_2_1_006": 3, "f1_72_04_01_m1_f1d_u5_2_1_007": 4, "f1_72_04_01_m1_f1d_u5_2_1_008": 3, "f1_72_04_01_m1_f1d_u5_2_1_020": 4, "f1_72_04_01_m1_f1d_u5_2_2_001": 3, "f1_72_04_01_m1_f1d_u5_2_2_002": 3, "f1_72_04_01_m1_f1d_u5_2_2_003": 3, "f1_72_04_01_m1_f1d_u5_2_2_004": 3, "f1_72_04_01_m1_f1d_u5_2_2_006": 3, "f1_72_04_01_m1_f1d_u5_2_2_007": 4, "f1_72_04_01_m1_f1d_u5_2_2_008": 3, "f1_72_04_01_m1_f1d_u5_2_3_001": 2, "f1_72_04_01_m1_f1d_u5_2_3_002": 3, "f1_72_04_01_m1_f1d_u5_2_3_003": 2, "f1_72_04_01_m1_f1d_u5_2_3_005": 4, "f1_72_04_01_m1_f1d_u5_2_3_007": 3, "f1_72_04_01_m1_f1d_u5_2_3_008": 4, "f1_72_04_01_m1_f1d_u5_2_3_020": 3, "f1_72_04_01_m1_f1e_u5_2_1_001": 2, "f1_72_04_01_m1_f1e_u5_2_1_002": 3, "f1_72_04_01_m1_f1e_u5_2_1_003": 2, "f1_72_04_01_m1_f1e_u5_2_1_004": 3, "f1_72_04_01_m1_f1e_u5_2_1_005": 3, "f1_72_04_01_m1_f1e_u5_2_1_006": 3, "f1_72_04_01_m1_f1e_u5_2_1_007": 3, "f1_72_04_01_m1_f1e_u5_2_1_008": 3, "f1_72_04_01_m1_f1e_u5_2_1_014": 4, "f1_72_04_01_m1_f1e_u5_2_2_001": 3, "f1_72_04_01_m1_f1e_u5_2_2_002": 3, "f1_72_04_01_m1_f1e_u5_2_2_004": 3, "f1_72_04_01_m1_f1e_u5_2_2_005": 4, "f1_72_04_01_m1_f1e_u5_2_2_006": 3, "f1_72_04_01_m1_f1e_u5_2_2_007": 4, "f1_72_04_01_m1_f1e_u5_2_2_008": 3, "f1_72_04_01_m1_f1e_u5_2_2_009": 3, "f1_72_04_01_m1_f1e_u5_2_2_011": 4, "f1_72_04_01_m1_f1e_u5_2_3_001": 4, "f1_72_04_01_m1_f1e_u5_2_3_002": 4, "f1_72_04_01_m1_f1e_u5_2_3_003": 4, "f1_72_04_01_m1_f1e_u5_2_3_004": 3, "f1_72_04_01_m1_f1e_u5_2_3_005": 2, "f1_72_04_01_m1_f1e_u5_2_3_006": 3, "f1_72_04_01_m1_f1e_u5_2_3_007": 3, "f1_72_04_01_m1_f1e_u5_2_3_009": 4, "f1_72_04_01_m1_f1e_u5_2_3_016": 3, "f1_72_04_01_m1_f1f_u5_2_1_001": 2, "f1_72_04_01_m1_f1f_u5_2_1_002": 2, "f1_72_04_01_m1_f1f_u5_2_1_003": 2, "f1_72_04_01_m1_f1f_u5_2_1_004": 3, "f1_72_04_01_m1_f1f_u5_2_1_005": 3, "f1_72_04_01_m1_f1f_u5_2_1_007": 3, "f1_72_04_01_m1_f1f_u5_2_1_019": 3, "f1_72_04_01_m1_f1f_u5_2_2_001": 2, "f1_72_04_01_m1_f1f_u5_2_2_003": 3, "f1_72_04_01_m1_f1f_u5_2_2_004": 3, "f1_72_04_01_m1_f1f_u5_2_2_005": 3, "f1_72_04_01_m1_f1f_u5_2_2_006": 4, "f1_72_04_01_m1_f1f_u5_2_2_008": 3, "f1_72_04_01_m1_f1f_u5_2_2_019": 3, "f1_72_04_01_m1_f1f_u5_2_3_001": 2, "f1_72_04_01_m1_f1f_u5_2_3_002": 3, "f1_72_04_01_m1_f1f_u5_2_3_003": 2, "f1_72_04_01_m1_f1f_u5_2_3_004": 3, "f1_72_04_01_m1_f1f_u5_2_3_005": 3, "f1_72_04_01_m1_f1f_u5_2_3_007": 3, "f1_72_04_01_m1_f1f_u5_2_3_013": 4, "f1_72_04_01_m1_f1f_u5_2_3_016": 4, "f1_72_04_01_m1_f1f_u5_2_3_017": 4, "f1_72_04_01_m1_f1f_u5_2_3_019": 4, "f1_72_04_01_m1_f1g_u6_1_1_001": 3, "f1_72_04_01_m1_f1g_u6_1_1_002": 4, "f1_72_04_01_m1_f1g_u6_1_1_003": 3, "f1_72_04_01_m1_f1g_u6_1_1_004": 4, "f1_72_04_01_m1_f1g_u6_1_1_006": 3, "f1_72_04_01_m1_f1g_u6_1_1_007": 3, "f1_72_04_01_m1_f1g_u6_1_1_008": 4, "f1_72_04_01_m1_f1g_u6_1_1_009": 3, "f1_72_04_01_m1_f1g_u6_1_2_001": 3, "f1_72_04_01_m1_f1g_u6_1_2_002": 4, "f1_72_04_01_m1_f1g_u6_1_2_004": 4, "f1_72_04_01_m1_f1g_u6_1_2_005": 4, "f1_72_04_01_m1_f1g_u6_1_2_006": 3, "f1_72_04_01_m1_f1g_u6_1_2_007": 3, "f1_72_04_01_m1_f1g_u6_1_2_008": 3, "f1_72_04_01_m1_f1g_u6_1_2_009": 4, "f1_72_04_01_m1_f1g_u6_1_2_010": 3, "f1_72_04_01_m1_f1g_u6_1_3_002": 3, "f1_72_04_01_m1_f1g_u6_1_3_003": 4, "f1_72_04_01_m1_f1g_u6_1_3_004": 4, "f1_72_04_01_m1_f1g_u6_1_3_006": 3, "f1_72_04_01_m1_f1g_u6_1_3_007": 3, "f1_72_04_01_m1_f1g_u6_1_3_012": 4, "f1_72_04_01_m1_f1g_u6_1_3_019": 4, "f1_72_04_01_m1_f1h_u5_2_1_002": 2, "f1_72_04_01_m1_f1h_u5_2_1_003": 3, "f1_72_04_01_m1_f1h_u5_2_1_004": 2, "f1_72_04_01_m1_f1h_u5_2_1_005": 3, "f1_72_04_01_m1_f1h_u5_2_1_007": 3, "f1_72_04_01_m1_f1h_u5_2_1_008": 2, "f1_72_04_01_m1_f1h_u5_2_1_010": 3, "f1_72_04_01_m1_f1h_u5_2_2_002": 3, "f1_72_04_01_m1_f1h_u5_2_2_003": 3, "f1_72_04_01_m1_f1h_u5_2_2_004": 4, "f1_72_04_01_m1_f1h_u5_2_2_005": 2, "f1_72_04_01_m1_f1h_u5_2_2_006": 3, "f1_72_04_01_m1_f1h_u5_2_2_007": 3, "f1_72_04_01_m1_f1h_u5_2_2_010": 3, "f1_72_04_01_m1_f1h_u5_2_3_001": 2, "f1_72_04_01_m1_f1h_u5_2_3_002": 2, "f1_72_04_01_m1_f1h_u5_2_3_003": 3, "f1_72_04_01_m1_f1h_u5_2_3_004": 4, "f1_72_04_01_m1_f1h_u5_2_3_005": 2, "f1_72_04_01_m1_f1h_u5_2_3_006": 3, "f1_72_04_01_m1_f1h_u5_2_3_007": 3, "f1_72_04_01_m1_f1h_u5_2_3_008": 2, "f1_72_04_01_m1_f1h_u5_2_3_010": 3, "f1_72_04_01_m1_f1i_u7_1_1_001": 2, "f1_72_04_01_m1_f1i_u7_1_1_002": 2, "f1_72_04_01_m1_f1i_u7_1_1_003": 4, "f1_72_04_01_m1_f1i_u7_1_1_004": 3, "f1_72_04_01_m1_f1i_u7_1_1_006": 3, "f1_72_04_01_m1_f1i_u7_1_1_007": 2, "f1_72_04_01_m1_f1i_u7_1_1_009": 3, "f1_72_04_01_m1_f1i_u7_1_1_020": 4, "f1_72_04_01_m1_f1i_u7_1_2_001": 2, "f1_72_04_01_m1_f1i_u7_1_2_002": 3, "f1_72_04_01_m1_f1i_u7_1_2_003": 3, "f1_72_04_01_m1_f1i_u7_1_2_004": 3, "f1_72_04_01_m1_f1i_u7_1_2_005": 3, "f1_72_04_01_m1_f1i_u7_1_2_006": 4, "f1_72_04_01_m1_f1i_u7_1_2_007": 3, "f1_72_04_01_m1_f1i_u7_1_2_008": 3, "f1_72_04_01_m1_f1i_u7_1_2_010": 4, "f1_72_04_01_m1_f1i_u7_1_3_001": 2, "f1_72_04_01_m1_f1i_u7_1_3_002": 3, "f1_72_04_01_m1_f1i_u7_1_3_003": 3, "f1_72_04_01_m1_f1i_u7_1_3_004": 3, "f1_72_04_01_m1_f1i_u7_1_3_005": 2, "f1_72_04_01_m1_f1i_u7_1_3_006": 4, "f1_72_04_01_m1_f1i_u7_1_3_007": 4, "f1_72_04_01_m1_f1i_u7_1_3_008": 3, "f1_72_04_01_m1_f1i_u7_1_3_017": 4, "f1_72_04_01_m1_f1j_u5_2_1_001": 3, "f1_72_04_01_m1_f1j_u5_2_1_002": 3, "f1_72_04_01_m1_f1j_u5_2_1_003": 3, "f1_72_04_01_m1_f1j_u5_2_1_004": 2, "f1_72_04_01_m1_f1j_u5_2_1_005": 3, "f1_72_04_01_m1_f1j_u5_2_1_007": 3, "f1_72_04_01_m1_f1j_u5_2_1_008": 4, "f1_72_04_01_m1_f1j_u5_2_1_009": 4, "f1_72_04_01_m1_f1j_u5_2_1_016": 4, "f1_72_04_01_m1_f1j_u5_2_2_001": 2, "f1_72_04_01_m1_f1j_u5_2_2_002": 3, "f1_72_04_01_m1_f1j_u5_2_2_003": 2, "f1_72_04_01_m1_f1j_u5_2_2_004": 2, "f1_72_04_01_m1_f1j_u5_2_2_005": 3, "f1_72_04_01_m1_f1j_u5_2_2_006": 4, "f1_72_04_01_m1_f1j_u5_2_2_007": 3, "f1_72_04_01_m1_f1j_u5_2_2_008": 3, "f1_72_04_01_m1_f1j_u5_2_2_009": 3};
const __F1_NAMES={"f1_72_04_01_m1_f11a_u5_2_1_001": "추가 변형 f1_72_04_01_m1_f11a_u5_2_1_001", "f1_72_04_01_m1_f11a_u5_2_1_002": "추가 변형 f1_72_04_01_m1_f11a_u5_2_1_002", "f1_72_04_01_m1_f11a_u5_2_1_003": "추가 변형 f1_72_04_01_m1_f11a_u5_2_1_003", "f1_72_04_01_m1_f11a_u5_2_1_004": "추가 변형 f1_72_04_01_m1_f11a_u5_2_1_004", "f1_72_04_01_m1_f11a_u5_2_1_005": "추가 변형 f1_72_04_01_m1_f11a_u5_2_1_005", "f1_72_04_01_m1_f11a_u5_2_1_006": "추가 변형 f1_72_04_01_m1_f11a_u5_2_1_006", "f1_72_04_01_m1_f11a_u5_2_1_007": "추가 변형 f1_72_04_01_m1_f11a_u5_2_1_007", "f1_72_04_01_m1_f11a_u5_2_1_008": "추가 변형 f1_72_04_01_m1_f11a_u5_2_1_008", "f1_72_04_01_m1_f11a_u5_2_1_009": "추가 변형 f1_72_04_01_m1_f11a_u5_2_1_009", "f1_72_04_01_m1_f11a_u5_2_1_010": "추가 변형 f1_72_04_01_m1_f11a_u5_2_1_010", "f1_72_04_01_m1_f11a_u5_2_1_011": "추가 변형 f1_72_04_01_m1_f11a_u5_2_1_011", "f1_72_04_01_m1_f11a_u5_2_2_001": "추가 변형 f1_72_04_01_m1_f11a_u5_2_2_001", "f1_72_04_01_m1_f11a_u5_2_2_002": "추가 변형 f1_72_04_01_m1_f11a_u5_2_2_002", "f1_72_04_01_m1_f11a_u5_2_2_003": "추가 변형 f1_72_04_01_m1_f11a_u5_2_2_003", "f1_72_04_01_m1_f11a_u5_2_2_004": "추가 변형 f1_72_04_01_m1_f11a_u5_2_2_004", "f1_72_04_01_m1_f11a_u5_2_2_005": "추가 변형 f1_72_04_01_m1_f11a_u5_2_2_005", "f1_72_04_01_m1_f11a_u5_2_2_007": "추가 변형 f1_72_04_01_m1_f11a_u5_2_2_007", "f1_72_04_01_m1_f11a_u5_2_2_008": "추가 변형 f1_72_04_01_m1_f11a_u5_2_2_008", "f1_72_04_01_m1_f11a_u5_2_2_009": "추가 변형 f1_72_04_01_m1_f11a_u5_2_2_009", "f1_72_04_01_m1_f11a_u5_2_2_010": "추가 변형 f1_72_04_01_m1_f11a_u5_2_2_010", "f1_72_04_01_m1_f11a_u5_2_3_001": "추가 변형 f1_72_04_01_m1_f11a_u5_2_3_001", "f1_72_04_01_m1_f11a_u5_2_3_002": "추가 변형 f1_72_04_01_m1_f11a_u5_2_3_002", "f1_72_04_01_m1_f11a_u5_2_3_003": "추가 변형 f1_72_04_01_m1_f11a_u5_2_3_003", "f1_72_04_01_m1_f11a_u5_2_3_004": "추가 변형 f1_72_04_01_m1_f11a_u5_2_3_004", "f1_72_04_01_m1_f11a_u5_2_3_005": "추가 변형 f1_72_04_01_m1_f11a_u5_2_3_005", "f1_72_04_01_m1_f11a_u5_2_3_007": "추가 변형 f1_72_04_01_m1_f11a_u5_2_3_007", "f1_72_04_01_m1_f11a_u5_2_3_008": "추가 변형 f1_72_04_01_m1_f11a_u5_2_3_008", "f1_72_04_01_m1_f11a_u5_2_3_010": "추가 변형 f1_72_04_01_m1_f11a_u5_2_3_010", "f1_72_04_01_m1_f1b_u5_2_1_001": "추가 변형 f1_72_04_01_m1_f1b_u5_2_1_001", "f1_72_04_01_m1_f1b_u5_2_1_002": "추가 변형 f1_72_04_01_m1_f1b_u5_2_1_002", "f1_72_04_01_m1_f1b_u5_2_1_003": "추가 변형 f1_72_04_01_m1_f1b_u5_2_1_003", "f1_72_04_01_m1_f1b_u5_2_1_004": "추가 변형 f1_72_04_01_m1_f1b_u5_2_1_004", "f1_72_04_01_m1_f1b_u5_2_1_005": "추가 변형 f1_72_04_01_m1_f1b_u5_2_1_005", "f1_72_04_01_m1_f1b_u5_2_1_007": "추가 변형 f1_72_04_01_m1_f1b_u5_2_1_007", "f1_72_04_01_m1_f1b_u5_2_1_010": "추가 변형 f1_72_04_01_m1_f1b_u5_2_1_010", "f1_72_04_01_m1_f1b_u5_2_1_011": "추가 변형 f1_72_04_01_m1_f1b_u5_2_1_011", "f1_72_04_01_m1_f1b_u5_2_1_016": "추가 변형 f1_72_04_01_m1_f1b_u5_2_1_016", "f1_72_04_01_m1_f1b_u5_2_2_001": "추가 변형 f1_72_04_01_m1_f1b_u5_2_2_001", "f1_72_04_01_m1_f1b_u5_2_2_002": "추가 변형 f1_72_04_01_m1_f1b_u5_2_2_002", "f1_72_04_01_m1_f1b_u5_2_2_003": "추가 변형 f1_72_04_01_m1_f1b_u5_2_2_003", "f1_72_04_01_m1_f1b_u5_2_2_004": "추가 변형 f1_72_04_01_m1_f1b_u5_2_2_004", "f1_72_04_01_m1_f1b_u5_2_2_006": "추가 변형 f1_72_04_01_m1_f1b_u5_2_2_006", "f1_72_04_01_m1_f1b_u5_2_2_007": "추가 변형 f1_72_04_01_m1_f1b_u5_2_2_007", "f1_72_04_01_m1_f1b_u5_2_2_008": "추가 변형 f1_72_04_01_m1_f1b_u5_2_2_008", "f1_72_04_01_m1_f1b_u5_2_2_009": "추가 변형 f1_72_04_01_m1_f1b_u5_2_2_009", "f1_72_04_01_m1_f1b_u5_2_2_010": "추가 변형 f1_72_04_01_m1_f1b_u5_2_2_010", "f1_72_04_01_m1_f1b_u5_2_3_001": "추가 변형 f1_72_04_01_m1_f1b_u5_2_3_001", "f1_72_04_01_m1_f1b_u5_2_3_002": "추가 변형 f1_72_04_01_m1_f1b_u5_2_3_002", "f1_72_04_01_m1_f1b_u5_2_3_003": "추가 변형 f1_72_04_01_m1_f1b_u5_2_3_003", "f1_72_04_01_m1_f1b_u5_2_3_004": "추가 변형 f1_72_04_01_m1_f1b_u5_2_3_004", "f1_72_04_01_m1_f1b_u5_2_3_005": "추가 변형 f1_72_04_01_m1_f1b_u5_2_3_005", "f1_72_04_01_m1_f1b_u5_2_3_009": "추가 변형 f1_72_04_01_m1_f1b_u5_2_3_009", "f1_72_04_01_m1_f1b_u5_2_3_011": "추가 변형 f1_72_04_01_m1_f1b_u5_2_3_011", "f1_72_04_01_m1_f1c_u7_1_1_001": "추가 변형 f1_72_04_01_m1_f1c_u7_1_1_001", "f1_72_04_01_m1_f1c_u7_1_1_002": "추가 변형 f1_72_04_01_m1_f1c_u7_1_1_002", "f1_72_04_01_m1_f1c_u7_1_1_003": "추가 변형 f1_72_04_01_m1_f1c_u7_1_1_003", "f1_72_04_01_m1_f1c_u7_1_1_004": "추가 변형 f1_72_04_01_m1_f1c_u7_1_1_004", "f1_72_04_01_m1_f1c_u7_1_1_005": "추가 변형 f1_72_04_01_m1_f1c_u7_1_1_005", "f1_72_04_01_m1_f1c_u7_1_1_006": "추가 변형 f1_72_04_01_m1_f1c_u7_1_1_006", "f1_72_04_01_m1_f1c_u7_1_1_007": "추가 변형 f1_72_04_01_m1_f1c_u7_1_1_007", "f1_72_04_01_m1_f1c_u7_1_1_008": "추가 변형 f1_72_04_01_m1_f1c_u7_1_1_008", "f1_72_04_01_m1_f1c_u7_1_1_018": "추가 변형 f1_72_04_01_m1_f1c_u7_1_1_018", "f1_72_04_01_m1_f1c_u7_1_2_001": "추가 변형 f1_72_04_01_m1_f1c_u7_1_2_001", "f1_72_04_01_m1_f1c_u7_1_2_002": "추가 변형 f1_72_04_01_m1_f1c_u7_1_2_002", "f1_72_04_01_m1_f1c_u7_1_2_003": "추가 변형 f1_72_04_01_m1_f1c_u7_1_2_003", "f1_72_04_01_m1_f1c_u7_1_2_004": "추가 변형 f1_72_04_01_m1_f1c_u7_1_2_004", "f1_72_04_01_m1_f1c_u7_1_2_005": "추가 변형 f1_72_04_01_m1_f1c_u7_1_2_005", "f1_72_04_01_m1_f1c_u7_1_3_001": "추가 변형 f1_72_04_01_m1_f1c_u7_1_3_001", "f1_72_04_01_m1_f1c_u7_1_3_008": "추가 변형 f1_72_04_01_m1_f1c_u7_1_3_008", "f1_72_04_01_m1_f1c_u7_1_3_013": "추가 변형 f1_72_04_01_m1_f1c_u7_1_3_013", "f1_72_04_01_m1_f1d_u5_2_1_001": "추가 변형 f1_72_04_01_m1_f1d_u5_2_1_001", "f1_72_04_01_m1_f1d_u5_2_1_002": "추가 변형 f1_72_04_01_m1_f1d_u5_2_1_002", "f1_72_04_01_m1_f1d_u5_2_1_003": "추가 변형 f1_72_04_01_m1_f1d_u5_2_1_003", "f1_72_04_01_m1_f1d_u5_2_1_004": "추가 변형 f1_72_04_01_m1_f1d_u5_2_1_004", "f1_72_04_01_m1_f1d_u5_2_1_005": "추가 변형 f1_72_04_01_m1_f1d_u5_2_1_005", "f1_72_04_01_m1_f1d_u5_2_1_006": "추가 변형 f1_72_04_01_m1_f1d_u5_2_1_006", "f1_72_04_01_m1_f1d_u5_2_1_007": "추가 변형 f1_72_04_01_m1_f1d_u5_2_1_007", "f1_72_04_01_m1_f1d_u5_2_1_008": "추가 변형 f1_72_04_01_m1_f1d_u5_2_1_008", "f1_72_04_01_m1_f1d_u5_2_1_020": "추가 변형 f1_72_04_01_m1_f1d_u5_2_1_020", "f1_72_04_01_m1_f1d_u5_2_2_001": "추가 변형 f1_72_04_01_m1_f1d_u5_2_2_001", "f1_72_04_01_m1_f1d_u5_2_2_002": "추가 변형 f1_72_04_01_m1_f1d_u5_2_2_002", "f1_72_04_01_m1_f1d_u5_2_2_003": "추가 변형 f1_72_04_01_m1_f1d_u5_2_2_003", "f1_72_04_01_m1_f1d_u5_2_2_004": "추가 변형 f1_72_04_01_m1_f1d_u5_2_2_004", "f1_72_04_01_m1_f1d_u5_2_2_006": "추가 변형 f1_72_04_01_m1_f1d_u5_2_2_006", "f1_72_04_01_m1_f1d_u5_2_2_007": "추가 변형 f1_72_04_01_m1_f1d_u5_2_2_007", "f1_72_04_01_m1_f1d_u5_2_2_008": "추가 변형 f1_72_04_01_m1_f1d_u5_2_2_008", "f1_72_04_01_m1_f1d_u5_2_3_001": "추가 변형 f1_72_04_01_m1_f1d_u5_2_3_001", "f1_72_04_01_m1_f1d_u5_2_3_002": "추가 변형 f1_72_04_01_m1_f1d_u5_2_3_002", "f1_72_04_01_m1_f1d_u5_2_3_003": "추가 변형 f1_72_04_01_m1_f1d_u5_2_3_003", "f1_72_04_01_m1_f1d_u5_2_3_005": "추가 변형 f1_72_04_01_m1_f1d_u5_2_3_005", "f1_72_04_01_m1_f1d_u5_2_3_007": "추가 변형 f1_72_04_01_m1_f1d_u5_2_3_007", "f1_72_04_01_m1_f1d_u5_2_3_008": "추가 변형 f1_72_04_01_m1_f1d_u5_2_3_008", "f1_72_04_01_m1_f1d_u5_2_3_020": "추가 변형 f1_72_04_01_m1_f1d_u5_2_3_020", "f1_72_04_01_m1_f1e_u5_2_1_001": "추가 변형 f1_72_04_01_m1_f1e_u5_2_1_001", "f1_72_04_01_m1_f1e_u5_2_1_002": "추가 변형 f1_72_04_01_m1_f1e_u5_2_1_002", "f1_72_04_01_m1_f1e_u5_2_1_003": "추가 변형 f1_72_04_01_m1_f1e_u5_2_1_003", "f1_72_04_01_m1_f1e_u5_2_1_004": "추가 변형 f1_72_04_01_m1_f1e_u5_2_1_004", "f1_72_04_01_m1_f1e_u5_2_1_005": "추가 변형 f1_72_04_01_m1_f1e_u5_2_1_005", "f1_72_04_01_m1_f1e_u5_2_1_006": "추가 변형 f1_72_04_01_m1_f1e_u5_2_1_006", "f1_72_04_01_m1_f1e_u5_2_1_007": "추가 변형 f1_72_04_01_m1_f1e_u5_2_1_007", "f1_72_04_01_m1_f1e_u5_2_1_008": "추가 변형 f1_72_04_01_m1_f1e_u5_2_1_008", "f1_72_04_01_m1_f1e_u5_2_1_014": "추가 변형 f1_72_04_01_m1_f1e_u5_2_1_014", "f1_72_04_01_m1_f1e_u5_2_2_001": "추가 변형 f1_72_04_01_m1_f1e_u5_2_2_001", "f1_72_04_01_m1_f1e_u5_2_2_002": "추가 변형 f1_72_04_01_m1_f1e_u5_2_2_002", "f1_72_04_01_m1_f1e_u5_2_2_004": "추가 변형 f1_72_04_01_m1_f1e_u5_2_2_004", "f1_72_04_01_m1_f1e_u5_2_2_005": "추가 변형 f1_72_04_01_m1_f1e_u5_2_2_005", "f1_72_04_01_m1_f1e_u5_2_2_006": "추가 변형 f1_72_04_01_m1_f1e_u5_2_2_006", "f1_72_04_01_m1_f1e_u5_2_2_007": "추가 변형 f1_72_04_01_m1_f1e_u5_2_2_007", "f1_72_04_01_m1_f1e_u5_2_2_008": "추가 변형 f1_72_04_01_m1_f1e_u5_2_2_008", "f1_72_04_01_m1_f1e_u5_2_2_009": "추가 변형 f1_72_04_01_m1_f1e_u5_2_2_009", "f1_72_04_01_m1_f1e_u5_2_2_011": "추가 변형 f1_72_04_01_m1_f1e_u5_2_2_011", "f1_72_04_01_m1_f1e_u5_2_3_001": "추가 변형 f1_72_04_01_m1_f1e_u5_2_3_001", "f1_72_04_01_m1_f1e_u5_2_3_002": "추가 변형 f1_72_04_01_m1_f1e_u5_2_3_002", "f1_72_04_01_m1_f1e_u5_2_3_003": "추가 변형 f1_72_04_01_m1_f1e_u5_2_3_003", "f1_72_04_01_m1_f1e_u5_2_3_004": "추가 변형 f1_72_04_01_m1_f1e_u5_2_3_004", "f1_72_04_01_m1_f1e_u5_2_3_005": "추가 변형 f1_72_04_01_m1_f1e_u5_2_3_005", "f1_72_04_01_m1_f1e_u5_2_3_006": "추가 변형 f1_72_04_01_m1_f1e_u5_2_3_006", "f1_72_04_01_m1_f1e_u5_2_3_007": "추가 변형 f1_72_04_01_m1_f1e_u5_2_3_007", "f1_72_04_01_m1_f1e_u5_2_3_009": "추가 변형 f1_72_04_01_m1_f1e_u5_2_3_009", "f1_72_04_01_m1_f1e_u5_2_3_016": "추가 변형 f1_72_04_01_m1_f1e_u5_2_3_016", "f1_72_04_01_m1_f1f_u5_2_1_001": "추가 변형 f1_72_04_01_m1_f1f_u5_2_1_001", "f1_72_04_01_m1_f1f_u5_2_1_002": "추가 변형 f1_72_04_01_m1_f1f_u5_2_1_002", "f1_72_04_01_m1_f1f_u5_2_1_003": "추가 변형 f1_72_04_01_m1_f1f_u5_2_1_003", "f1_72_04_01_m1_f1f_u5_2_1_004": "추가 변형 f1_72_04_01_m1_f1f_u5_2_1_004", "f1_72_04_01_m1_f1f_u5_2_1_005": "추가 변형 f1_72_04_01_m1_f1f_u5_2_1_005", "f1_72_04_01_m1_f1f_u5_2_1_007": "추가 변형 f1_72_04_01_m1_f1f_u5_2_1_007", "f1_72_04_01_m1_f1f_u5_2_1_019": "추가 변형 f1_72_04_01_m1_f1f_u5_2_1_019", "f1_72_04_01_m1_f1f_u5_2_2_001": "추가 변형 f1_72_04_01_m1_f1f_u5_2_2_001", "f1_72_04_01_m1_f1f_u5_2_2_003": "추가 변형 f1_72_04_01_m1_f1f_u5_2_2_003", "f1_72_04_01_m1_f1f_u5_2_2_004": "추가 변형 f1_72_04_01_m1_f1f_u5_2_2_004", "f1_72_04_01_m1_f1f_u5_2_2_005": "추가 변형 f1_72_04_01_m1_f1f_u5_2_2_005", "f1_72_04_01_m1_f1f_u5_2_2_006": "추가 변형 f1_72_04_01_m1_f1f_u5_2_2_006", "f1_72_04_01_m1_f1f_u5_2_2_008": "추가 변형 f1_72_04_01_m1_f1f_u5_2_2_008", "f1_72_04_01_m1_f1f_u5_2_2_019": "추가 변형 f1_72_04_01_m1_f1f_u5_2_2_019", "f1_72_04_01_m1_f1f_u5_2_3_001": "추가 변형 f1_72_04_01_m1_f1f_u5_2_3_001", "f1_72_04_01_m1_f1f_u5_2_3_002": "추가 변형 f1_72_04_01_m1_f1f_u5_2_3_002", "f1_72_04_01_m1_f1f_u5_2_3_003": "추가 변형 f1_72_04_01_m1_f1f_u5_2_3_003", "f1_72_04_01_m1_f1f_u5_2_3_004": "추가 변형 f1_72_04_01_m1_f1f_u5_2_3_004", "f1_72_04_01_m1_f1f_u5_2_3_005": "추가 변형 f1_72_04_01_m1_f1f_u5_2_3_005", "f1_72_04_01_m1_f1f_u5_2_3_007": "추가 변형 f1_72_04_01_m1_f1f_u5_2_3_007", "f1_72_04_01_m1_f1f_u5_2_3_013": "추가 변형 f1_72_04_01_m1_f1f_u5_2_3_013", "f1_72_04_01_m1_f1f_u5_2_3_016": "추가 변형 f1_72_04_01_m1_f1f_u5_2_3_016", "f1_72_04_01_m1_f1f_u5_2_3_017": "추가 변형 f1_72_04_01_m1_f1f_u5_2_3_017", "f1_72_04_01_m1_f1f_u5_2_3_019": "추가 변형 f1_72_04_01_m1_f1f_u5_2_3_019", "f1_72_04_01_m1_f1g_u6_1_1_001": "추가 변형 f1_72_04_01_m1_f1g_u6_1_1_001", "f1_72_04_01_m1_f1g_u6_1_1_002": "추가 변형 f1_72_04_01_m1_f1g_u6_1_1_002", "f1_72_04_01_m1_f1g_u6_1_1_003": "추가 변형 f1_72_04_01_m1_f1g_u6_1_1_003", "f1_72_04_01_m1_f1g_u6_1_1_004": "추가 변형 f1_72_04_01_m1_f1g_u6_1_1_004", "f1_72_04_01_m1_f1g_u6_1_1_006": "추가 변형 f1_72_04_01_m1_f1g_u6_1_1_006", "f1_72_04_01_m1_f1g_u6_1_1_007": "추가 변형 f1_72_04_01_m1_f1g_u6_1_1_007", "f1_72_04_01_m1_f1g_u6_1_1_008": "추가 변형 f1_72_04_01_m1_f1g_u6_1_1_008", "f1_72_04_01_m1_f1g_u6_1_1_009": "추가 변형 f1_72_04_01_m1_f1g_u6_1_1_009", "f1_72_04_01_m1_f1g_u6_1_2_001": "추가 변형 f1_72_04_01_m1_f1g_u6_1_2_001", "f1_72_04_01_m1_f1g_u6_1_2_002": "추가 변형 f1_72_04_01_m1_f1g_u6_1_2_002", "f1_72_04_01_m1_f1g_u6_1_2_004": "추가 변형 f1_72_04_01_m1_f1g_u6_1_2_004", "f1_72_04_01_m1_f1g_u6_1_2_005": "추가 변형 f1_72_04_01_m1_f1g_u6_1_2_005", "f1_72_04_01_m1_f1g_u6_1_2_006": "추가 변형 f1_72_04_01_m1_f1g_u6_1_2_006", "f1_72_04_01_m1_f1g_u6_1_2_007": "추가 변형 f1_72_04_01_m1_f1g_u6_1_2_007", "f1_72_04_01_m1_f1g_u6_1_2_008": "추가 변형 f1_72_04_01_m1_f1g_u6_1_2_008", "f1_72_04_01_m1_f1g_u6_1_2_009": "추가 변형 f1_72_04_01_m1_f1g_u6_1_2_009", "f1_72_04_01_m1_f1g_u6_1_2_010": "추가 변형 f1_72_04_01_m1_f1g_u6_1_2_010", "f1_72_04_01_m1_f1g_u6_1_3_002": "추가 변형 f1_72_04_01_m1_f1g_u6_1_3_002", "f1_72_04_01_m1_f1g_u6_1_3_003": "추가 변형 f1_72_04_01_m1_f1g_u6_1_3_003", "f1_72_04_01_m1_f1g_u6_1_3_004": "추가 변형 f1_72_04_01_m1_f1g_u6_1_3_004", "f1_72_04_01_m1_f1g_u6_1_3_006": "추가 변형 f1_72_04_01_m1_f1g_u6_1_3_006", "f1_72_04_01_m1_f1g_u6_1_3_007": "추가 변형 f1_72_04_01_m1_f1g_u6_1_3_007", "f1_72_04_01_m1_f1g_u6_1_3_012": "추가 변형 f1_72_04_01_m1_f1g_u6_1_3_012", "f1_72_04_01_m1_f1g_u6_1_3_019": "추가 변형 f1_72_04_01_m1_f1g_u6_1_3_019", "f1_72_04_01_m1_f1h_u5_2_1_002": "추가 변형 f1_72_04_01_m1_f1h_u5_2_1_002", "f1_72_04_01_m1_f1h_u5_2_1_003": "추가 변형 f1_72_04_01_m1_f1h_u5_2_1_003", "f1_72_04_01_m1_f1h_u5_2_1_004": "추가 변형 f1_72_04_01_m1_f1h_u5_2_1_004", "f1_72_04_01_m1_f1h_u5_2_1_005": "추가 변형 f1_72_04_01_m1_f1h_u5_2_1_005", "f1_72_04_01_m1_f1h_u5_2_1_007": "추가 변형 f1_72_04_01_m1_f1h_u5_2_1_007", "f1_72_04_01_m1_f1h_u5_2_1_008": "추가 변형 f1_72_04_01_m1_f1h_u5_2_1_008", "f1_72_04_01_m1_f1h_u5_2_1_010": "추가 변형 f1_72_04_01_m1_f1h_u5_2_1_010", "f1_72_04_01_m1_f1h_u5_2_2_002": "추가 변형 f1_72_04_01_m1_f1h_u5_2_2_002", "f1_72_04_01_m1_f1h_u5_2_2_003": "추가 변형 f1_72_04_01_m1_f1h_u5_2_2_003", "f1_72_04_01_m1_f1h_u5_2_2_004": "추가 변형 f1_72_04_01_m1_f1h_u5_2_2_004", "f1_72_04_01_m1_f1h_u5_2_2_005": "추가 변형 f1_72_04_01_m1_f1h_u5_2_2_005", "f1_72_04_01_m1_f1h_u5_2_2_006": "추가 변형 f1_72_04_01_m1_f1h_u5_2_2_006", "f1_72_04_01_m1_f1h_u5_2_2_007": "추가 변형 f1_72_04_01_m1_f1h_u5_2_2_007", "f1_72_04_01_m1_f1h_u5_2_2_010": "추가 변형 f1_72_04_01_m1_f1h_u5_2_2_010", "f1_72_04_01_m1_f1h_u5_2_3_001": "추가 변형 f1_72_04_01_m1_f1h_u5_2_3_001", "f1_72_04_01_m1_f1h_u5_2_3_002": "추가 변형 f1_72_04_01_m1_f1h_u5_2_3_002", "f1_72_04_01_m1_f1h_u5_2_3_003": "추가 변형 f1_72_04_01_m1_f1h_u5_2_3_003", "f1_72_04_01_m1_f1h_u5_2_3_004": "추가 변형 f1_72_04_01_m1_f1h_u5_2_3_004", "f1_72_04_01_m1_f1h_u5_2_3_005": "추가 변형 f1_72_04_01_m1_f1h_u5_2_3_005", "f1_72_04_01_m1_f1h_u5_2_3_006": "추가 변형 f1_72_04_01_m1_f1h_u5_2_3_006", "f1_72_04_01_m1_f1h_u5_2_3_007": "추가 변형 f1_72_04_01_m1_f1h_u5_2_3_007", "f1_72_04_01_m1_f1h_u5_2_3_008": "추가 변형 f1_72_04_01_m1_f1h_u5_2_3_008", "f1_72_04_01_m1_f1h_u5_2_3_010": "추가 변형 f1_72_04_01_m1_f1h_u5_2_3_010", "f1_72_04_01_m1_f1i_u7_1_1_001": "추가 변형 f1_72_04_01_m1_f1i_u7_1_1_001", "f1_72_04_01_m1_f1i_u7_1_1_002": "추가 변형 f1_72_04_01_m1_f1i_u7_1_1_002", "f1_72_04_01_m1_f1i_u7_1_1_003": "추가 변형 f1_72_04_01_m1_f1i_u7_1_1_003", "f1_72_04_01_m1_f1i_u7_1_1_004": "추가 변형 f1_72_04_01_m1_f1i_u7_1_1_004", "f1_72_04_01_m1_f1i_u7_1_1_006": "추가 변형 f1_72_04_01_m1_f1i_u7_1_1_006", "f1_72_04_01_m1_f1i_u7_1_1_007": "추가 변형 f1_72_04_01_m1_f1i_u7_1_1_007", "f1_72_04_01_m1_f1i_u7_1_1_009": "추가 변형 f1_72_04_01_m1_f1i_u7_1_1_009", "f1_72_04_01_m1_f1i_u7_1_1_020": "추가 변형 f1_72_04_01_m1_f1i_u7_1_1_020", "f1_72_04_01_m1_f1i_u7_1_2_001": "추가 변형 f1_72_04_01_m1_f1i_u7_1_2_001", "f1_72_04_01_m1_f1i_u7_1_2_002": "추가 변형 f1_72_04_01_m1_f1i_u7_1_2_002", "f1_72_04_01_m1_f1i_u7_1_2_003": "추가 변형 f1_72_04_01_m1_f1i_u7_1_2_003", "f1_72_04_01_m1_f1i_u7_1_2_004": "추가 변형 f1_72_04_01_m1_f1i_u7_1_2_004", "f1_72_04_01_m1_f1i_u7_1_2_005": "추가 변형 f1_72_04_01_m1_f1i_u7_1_2_005", "f1_72_04_01_m1_f1i_u7_1_2_006": "추가 변형 f1_72_04_01_m1_f1i_u7_1_2_006", "f1_72_04_01_m1_f1i_u7_1_2_007": "추가 변형 f1_72_04_01_m1_f1i_u7_1_2_007", "f1_72_04_01_m1_f1i_u7_1_2_008": "추가 변형 f1_72_04_01_m1_f1i_u7_1_2_008", "f1_72_04_01_m1_f1i_u7_1_2_010": "추가 변형 f1_72_04_01_m1_f1i_u7_1_2_010", "f1_72_04_01_m1_f1i_u7_1_3_001": "추가 변형 f1_72_04_01_m1_f1i_u7_1_3_001", "f1_72_04_01_m1_f1i_u7_1_3_002": "추가 변형 f1_72_04_01_m1_f1i_u7_1_3_002", "f1_72_04_01_m1_f1i_u7_1_3_003": "추가 변형 f1_72_04_01_m1_f1i_u7_1_3_003", "f1_72_04_01_m1_f1i_u7_1_3_004": "추가 변형 f1_72_04_01_m1_f1i_u7_1_3_004", "f1_72_04_01_m1_f1i_u7_1_3_005": "추가 변형 f1_72_04_01_m1_f1i_u7_1_3_005", "f1_72_04_01_m1_f1i_u7_1_3_006": "추가 변형 f1_72_04_01_m1_f1i_u7_1_3_006", "f1_72_04_01_m1_f1i_u7_1_3_007": "추가 변형 f1_72_04_01_m1_f1i_u7_1_3_007", "f1_72_04_01_m1_f1i_u7_1_3_008": "추가 변형 f1_72_04_01_m1_f1i_u7_1_3_008", "f1_72_04_01_m1_f1i_u7_1_3_017": "추가 변형 f1_72_04_01_m1_f1i_u7_1_3_017", "f1_72_04_01_m1_f1j_u5_2_1_001": "추가 변형 f1_72_04_01_m1_f1j_u5_2_1_001", "f1_72_04_01_m1_f1j_u5_2_1_002": "추가 변형 f1_72_04_01_m1_f1j_u5_2_1_002", "f1_72_04_01_m1_f1j_u5_2_1_003": "추가 변형 f1_72_04_01_m1_f1j_u5_2_1_003", "f1_72_04_01_m1_f1j_u5_2_1_004": "추가 변형 f1_72_04_01_m1_f1j_u5_2_1_004", "f1_72_04_01_m1_f1j_u5_2_1_005": "추가 변형 f1_72_04_01_m1_f1j_u5_2_1_005", "f1_72_04_01_m1_f1j_u5_2_1_007": "추가 변형 f1_72_04_01_m1_f1j_u5_2_1_007", "f1_72_04_01_m1_f1j_u5_2_1_008": "추가 변형 f1_72_04_01_m1_f1j_u5_2_1_008", "f1_72_04_01_m1_f1j_u5_2_1_009": "추가 변형 f1_72_04_01_m1_f1j_u5_2_1_009", "f1_72_04_01_m1_f1j_u5_2_1_016": "추가 변형 f1_72_04_01_m1_f1j_u5_2_1_016", "f1_72_04_01_m1_f1j_u5_2_2_001": "추가 변형 f1_72_04_01_m1_f1j_u5_2_2_001", "f1_72_04_01_m1_f1j_u5_2_2_002": "추가 변형 f1_72_04_01_m1_f1j_u5_2_2_002", "f1_72_04_01_m1_f1j_u5_2_2_003": "추가 변형 f1_72_04_01_m1_f1j_u5_2_2_003", "f1_72_04_01_m1_f1j_u5_2_2_004": "추가 변형 f1_72_04_01_m1_f1j_u5_2_2_004", "f1_72_04_01_m1_f1j_u5_2_2_005": "추가 변형 f1_72_04_01_m1_f1j_u5_2_2_005", "f1_72_04_01_m1_f1j_u5_2_2_006": "추가 변형 f1_72_04_01_m1_f1j_u5_2_2_006", "f1_72_04_01_m1_f1j_u5_2_2_007": "추가 변형 f1_72_04_01_m1_f1j_u5_2_2_007", "f1_72_04_01_m1_f1j_u5_2_2_008": "추가 변형 f1_72_04_01_m1_f1j_u5_2_2_008", "f1_72_04_01_m1_f1j_u5_2_2_009": "추가 변형 f1_72_04_01_m1_f1j_u5_2_2_009"};
const __F1_IDS=["f1_72_04_01_m1_f11a_u5_2_1_001", "f1_72_04_01_m1_f11a_u5_2_1_002", "f1_72_04_01_m1_f11a_u5_2_1_003", "f1_72_04_01_m1_f11a_u5_2_1_004", "f1_72_04_01_m1_f11a_u5_2_1_005", "f1_72_04_01_m1_f11a_u5_2_1_006", "f1_72_04_01_m1_f11a_u5_2_1_007", "f1_72_04_01_m1_f11a_u5_2_1_008", "f1_72_04_01_m1_f11a_u5_2_1_009", "f1_72_04_01_m1_f11a_u5_2_1_010", "f1_72_04_01_m1_f11a_u5_2_1_011", "f1_72_04_01_m1_f11a_u5_2_2_001", "f1_72_04_01_m1_f11a_u5_2_2_002", "f1_72_04_01_m1_f11a_u5_2_2_003", "f1_72_04_01_m1_f11a_u5_2_2_004", "f1_72_04_01_m1_f11a_u5_2_2_005", "f1_72_04_01_m1_f11a_u5_2_2_007", "f1_72_04_01_m1_f11a_u5_2_2_008", "f1_72_04_01_m1_f11a_u5_2_2_009", "f1_72_04_01_m1_f11a_u5_2_2_010", "f1_72_04_01_m1_f11a_u5_2_3_001", "f1_72_04_01_m1_f11a_u5_2_3_002", "f1_72_04_01_m1_f11a_u5_2_3_003", "f1_72_04_01_m1_f11a_u5_2_3_004", "f1_72_04_01_m1_f11a_u5_2_3_005", "f1_72_04_01_m1_f11a_u5_2_3_007", "f1_72_04_01_m1_f11a_u5_2_3_008", "f1_72_04_01_m1_f11a_u5_2_3_010", "f1_72_04_01_m1_f1b_u5_2_1_001", "f1_72_04_01_m1_f1b_u5_2_1_002", "f1_72_04_01_m1_f1b_u5_2_1_003", "f1_72_04_01_m1_f1b_u5_2_1_004", "f1_72_04_01_m1_f1b_u5_2_1_005", "f1_72_04_01_m1_f1b_u5_2_1_007", "f1_72_04_01_m1_f1b_u5_2_1_010", "f1_72_04_01_m1_f1b_u5_2_1_011", "f1_72_04_01_m1_f1b_u5_2_1_016", "f1_72_04_01_m1_f1b_u5_2_2_001", "f1_72_04_01_m1_f1b_u5_2_2_002", "f1_72_04_01_m1_f1b_u5_2_2_003", "f1_72_04_01_m1_f1b_u5_2_2_004", "f1_72_04_01_m1_f1b_u5_2_2_006", "f1_72_04_01_m1_f1b_u5_2_2_007", "f1_72_04_01_m1_f1b_u5_2_2_008", "f1_72_04_01_m1_f1b_u5_2_2_009", "f1_72_04_01_m1_f1b_u5_2_2_010", "f1_72_04_01_m1_f1b_u5_2_3_001", "f1_72_04_01_m1_f1b_u5_2_3_002", "f1_72_04_01_m1_f1b_u5_2_3_003", "f1_72_04_01_m1_f1b_u5_2_3_004", "f1_72_04_01_m1_f1b_u5_2_3_005", "f1_72_04_01_m1_f1b_u5_2_3_009", "f1_72_04_01_m1_f1b_u5_2_3_011", "f1_72_04_01_m1_f1c_u7_1_1_001", "f1_72_04_01_m1_f1c_u7_1_1_002", "f1_72_04_01_m1_f1c_u7_1_1_003", "f1_72_04_01_m1_f1c_u7_1_1_004", "f1_72_04_01_m1_f1c_u7_1_1_005", "f1_72_04_01_m1_f1c_u7_1_1_006", "f1_72_04_01_m1_f1c_u7_1_1_007", "f1_72_04_01_m1_f1c_u7_1_1_008", "f1_72_04_01_m1_f1c_u7_1_1_018", "f1_72_04_01_m1_f1c_u7_1_2_001", "f1_72_04_01_m1_f1c_u7_1_2_002", "f1_72_04_01_m1_f1c_u7_1_2_003", "f1_72_04_01_m1_f1c_u7_1_2_004", "f1_72_04_01_m1_f1c_u7_1_2_005", "f1_72_04_01_m1_f1c_u7_1_3_001", "f1_72_04_01_m1_f1c_u7_1_3_008", "f1_72_04_01_m1_f1c_u7_1_3_013", "f1_72_04_01_m1_f1d_u5_2_1_001", "f1_72_04_01_m1_f1d_u5_2_1_002", "f1_72_04_01_m1_f1d_u5_2_1_003", "f1_72_04_01_m1_f1d_u5_2_1_004", "f1_72_04_01_m1_f1d_u5_2_1_005", "f1_72_04_01_m1_f1d_u5_2_1_006", "f1_72_04_01_m1_f1d_u5_2_1_007", "f1_72_04_01_m1_f1d_u5_2_1_008", "f1_72_04_01_m1_f1d_u5_2_1_020", "f1_72_04_01_m1_f1d_u5_2_2_001", "f1_72_04_01_m1_f1d_u5_2_2_002", "f1_72_04_01_m1_f1d_u5_2_2_003", "f1_72_04_01_m1_f1d_u5_2_2_004", "f1_72_04_01_m1_f1d_u5_2_2_006", "f1_72_04_01_m1_f1d_u5_2_2_007", "f1_72_04_01_m1_f1d_u5_2_2_008", "f1_72_04_01_m1_f1d_u5_2_3_001", "f1_72_04_01_m1_f1d_u5_2_3_002", "f1_72_04_01_m1_f1d_u5_2_3_003", "f1_72_04_01_m1_f1d_u5_2_3_005", "f1_72_04_01_m1_f1d_u5_2_3_007", "f1_72_04_01_m1_f1d_u5_2_3_008", "f1_72_04_01_m1_f1d_u5_2_3_020", "f1_72_04_01_m1_f1e_u5_2_1_001", "f1_72_04_01_m1_f1e_u5_2_1_002", "f1_72_04_01_m1_f1e_u5_2_1_003", "f1_72_04_01_m1_f1e_u5_2_1_004", "f1_72_04_01_m1_f1e_u5_2_1_005", "f1_72_04_01_m1_f1e_u5_2_1_006", "f1_72_04_01_m1_f1e_u5_2_1_007", "f1_72_04_01_m1_f1e_u5_2_1_008", "f1_72_04_01_m1_f1e_u5_2_1_014", "f1_72_04_01_m1_f1e_u5_2_2_001", "f1_72_04_01_m1_f1e_u5_2_2_002", "f1_72_04_01_m1_f1e_u5_2_2_004", "f1_72_04_01_m1_f1e_u5_2_2_005", "f1_72_04_01_m1_f1e_u5_2_2_006", "f1_72_04_01_m1_f1e_u5_2_2_007", "f1_72_04_01_m1_f1e_u5_2_2_008", "f1_72_04_01_m1_f1e_u5_2_2_009", "f1_72_04_01_m1_f1e_u5_2_2_011", "f1_72_04_01_m1_f1e_u5_2_3_001", "f1_72_04_01_m1_f1e_u5_2_3_002", "f1_72_04_01_m1_f1e_u5_2_3_003", "f1_72_04_01_m1_f1e_u5_2_3_004", "f1_72_04_01_m1_f1e_u5_2_3_005", "f1_72_04_01_m1_f1e_u5_2_3_006", "f1_72_04_01_m1_f1e_u5_2_3_007", "f1_72_04_01_m1_f1e_u5_2_3_009", "f1_72_04_01_m1_f1e_u5_2_3_016", "f1_72_04_01_m1_f1f_u5_2_1_001", "f1_72_04_01_m1_f1f_u5_2_1_002", "f1_72_04_01_m1_f1f_u5_2_1_003", "f1_72_04_01_m1_f1f_u5_2_1_004", "f1_72_04_01_m1_f1f_u5_2_1_005", "f1_72_04_01_m1_f1f_u5_2_1_007", "f1_72_04_01_m1_f1f_u5_2_1_019", "f1_72_04_01_m1_f1f_u5_2_2_001", "f1_72_04_01_m1_f1f_u5_2_2_003", "f1_72_04_01_m1_f1f_u5_2_2_004", "f1_72_04_01_m1_f1f_u5_2_2_005", "f1_72_04_01_m1_f1f_u5_2_2_006", "f1_72_04_01_m1_f1f_u5_2_2_008", "f1_72_04_01_m1_f1f_u5_2_2_019", "f1_72_04_01_m1_f1f_u5_2_3_001", "f1_72_04_01_m1_f1f_u5_2_3_002", "f1_72_04_01_m1_f1f_u5_2_3_003", "f1_72_04_01_m1_f1f_u5_2_3_004", "f1_72_04_01_m1_f1f_u5_2_3_005", "f1_72_04_01_m1_f1f_u5_2_3_007", "f1_72_04_01_m1_f1f_u5_2_3_013", "f1_72_04_01_m1_f1f_u5_2_3_016", "f1_72_04_01_m1_f1f_u5_2_3_017", "f1_72_04_01_m1_f1f_u5_2_3_019", "f1_72_04_01_m1_f1g_u6_1_1_001", "f1_72_04_01_m1_f1g_u6_1_1_002", "f1_72_04_01_m1_f1g_u6_1_1_003", "f1_72_04_01_m1_f1g_u6_1_1_004", "f1_72_04_01_m1_f1g_u6_1_1_006", "f1_72_04_01_m1_f1g_u6_1_1_007", "f1_72_04_01_m1_f1g_u6_1_1_008", "f1_72_04_01_m1_f1g_u6_1_1_009", "f1_72_04_01_m1_f1g_u6_1_2_001", "f1_72_04_01_m1_f1g_u6_1_2_002", "f1_72_04_01_m1_f1g_u6_1_2_004", "f1_72_04_01_m1_f1g_u6_1_2_005", "f1_72_04_01_m1_f1g_u6_1_2_006", "f1_72_04_01_m1_f1g_u6_1_2_007", "f1_72_04_01_m1_f1g_u6_1_2_008", "f1_72_04_01_m1_f1g_u6_1_2_009", "f1_72_04_01_m1_f1g_u6_1_2_010", "f1_72_04_01_m1_f1g_u6_1_3_002", "f1_72_04_01_m1_f1g_u6_1_3_003", "f1_72_04_01_m1_f1g_u6_1_3_004", "f1_72_04_01_m1_f1g_u6_1_3_006", "f1_72_04_01_m1_f1g_u6_1_3_007", "f1_72_04_01_m1_f1g_u6_1_3_012", "f1_72_04_01_m1_f1g_u6_1_3_019", "f1_72_04_01_m1_f1h_u5_2_1_002", "f1_72_04_01_m1_f1h_u5_2_1_003", "f1_72_04_01_m1_f1h_u5_2_1_004", "f1_72_04_01_m1_f1h_u5_2_1_005", "f1_72_04_01_m1_f1h_u5_2_1_007", "f1_72_04_01_m1_f1h_u5_2_1_008", "f1_72_04_01_m1_f1h_u5_2_1_010", "f1_72_04_01_m1_f1h_u5_2_2_002", "f1_72_04_01_m1_f1h_u5_2_2_003", "f1_72_04_01_m1_f1h_u5_2_2_004", "f1_72_04_01_m1_f1h_u5_2_2_005", "f1_72_04_01_m1_f1h_u5_2_2_006", "f1_72_04_01_m1_f1h_u5_2_2_007", "f1_72_04_01_m1_f1h_u5_2_2_010", "f1_72_04_01_m1_f1h_u5_2_3_001", "f1_72_04_01_m1_f1h_u5_2_3_002", "f1_72_04_01_m1_f1h_u5_2_3_003", "f1_72_04_01_m1_f1h_u5_2_3_004", "f1_72_04_01_m1_f1h_u5_2_3_005", "f1_72_04_01_m1_f1h_u5_2_3_006", "f1_72_04_01_m1_f1h_u5_2_3_007", "f1_72_04_01_m1_f1h_u5_2_3_008", "f1_72_04_01_m1_f1h_u5_2_3_010", "f1_72_04_01_m1_f1i_u7_1_1_001", "f1_72_04_01_m1_f1i_u7_1_1_002", "f1_72_04_01_m1_f1i_u7_1_1_003", "f1_72_04_01_m1_f1i_u7_1_1_004", "f1_72_04_01_m1_f1i_u7_1_1_006", "f1_72_04_01_m1_f1i_u7_1_1_007", "f1_72_04_01_m1_f1i_u7_1_1_009", "f1_72_04_01_m1_f1i_u7_1_1_020", "f1_72_04_01_m1_f1i_u7_1_2_001", "f1_72_04_01_m1_f1i_u7_1_2_002", "f1_72_04_01_m1_f1i_u7_1_2_003", "f1_72_04_01_m1_f1i_u7_1_2_004", "f1_72_04_01_m1_f1i_u7_1_2_005", "f1_72_04_01_m1_f1i_u7_1_2_006", "f1_72_04_01_m1_f1i_u7_1_2_007", "f1_72_04_01_m1_f1i_u7_1_2_008", "f1_72_04_01_m1_f1i_u7_1_2_010", "f1_72_04_01_m1_f1i_u7_1_3_001", "f1_72_04_01_m1_f1i_u7_1_3_002", "f1_72_04_01_m1_f1i_u7_1_3_003", "f1_72_04_01_m1_f1i_u7_1_3_004", "f1_72_04_01_m1_f1i_u7_1_3_005", "f1_72_04_01_m1_f1i_u7_1_3_006", "f1_72_04_01_m1_f1i_u7_1_3_007", "f1_72_04_01_m1_f1i_u7_1_3_008", "f1_72_04_01_m1_f1i_u7_1_3_017", "f1_72_04_01_m1_f1j_u5_2_1_001", "f1_72_04_01_m1_f1j_u5_2_1_002", "f1_72_04_01_m1_f1j_u5_2_1_003", "f1_72_04_01_m1_f1j_u5_2_1_004", "f1_72_04_01_m1_f1j_u5_2_1_005", "f1_72_04_01_m1_f1j_u5_2_1_007", "f1_72_04_01_m1_f1j_u5_2_1_008", "f1_72_04_01_m1_f1j_u5_2_1_009", "f1_72_04_01_m1_f1j_u5_2_1_016", "f1_72_04_01_m1_f1j_u5_2_2_001", "f1_72_04_01_m1_f1j_u5_2_2_002", "f1_72_04_01_m1_f1j_u5_2_2_003", "f1_72_04_01_m1_f1j_u5_2_2_004", "f1_72_04_01_m1_f1j_u5_2_2_005", "f1_72_04_01_m1_f1j_u5_2_2_006", "f1_72_04_01_m1_f1j_u5_2_2_007", "f1_72_04_01_m1_f1j_u5_2_2_008", "f1_72_04_01_m1_f1j_u5_2_2_009"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m1_polyhedron",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();

})(R,H);
})(REGISTER,H);

/* TASK_F9_ATTACH_BEGIN */
(()=>{const P="middle_code_6e94780174e73ba718b6",A=window.TASK_CODE_PARTS&&window.TASK_CODE_PARTS[P];if(!A)throw Error('middle shared code not loaded: '+P);try{new Function('REGISTER',A.join(''))(REGISTER);}finally{delete window.TASK_CODE_PARTS[P];}})();
/* TASK_F9_ATTACH_END */

// ==BLOCK B-start==
// dynamic class adapter
(function(REGISTER){
  const __source=(window.__FB_HELPERS||Object.create(null))["2a52f6f5cc7a3a264f12f01fc0f534f9e66e203301f1476ca9c6cd48728b68b8"];if(typeof __source!=="string")throw Error("shared helper missing");
  const __entries = {"fb_2656":"return (function() {\n                         \nconst _p_res = (function() {\nconst n1 = pick([3,4,5,6]), n2 = pick([3,4,5,6]), n3 = pick([3,4,5]);\n      const p1 = polyProps(n1, 'prism'), p2 = polyProps(n2, 'pyr'), p3 = polyProps(n3, 'frustum');\n      const s1 = svgNGonPrism(n1, {W:130, H:120});\n      const s2 = svgNGonPyramid(n2, {W:130, H:120});\n      const s3 = svgNGonFrustum(n3, {W:130, H:120});\n      const fig = svgPanelRow([s1, s2, s3], ['', '', ''], {cellW:130, cellH:125});\n      const ans = p1.f + p2.f + p3.f;\n      return {\n        stem: `다음 그림에서 세 입체도형의 면의 개수의 합을 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `세 입체도형은 순서대로 ${p1.name}, ${p2.name}, ${p3.name}이다.\\n면의 개수는 각각 $${p1.f}$, $${p2.f}$, $${p3.f}$이므로 합은 $${p1.f}+${p2.f}+${p3.f}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2657":"return (function() {\n                         \nconst _p_res = (function() {\nconst polys = shuffle(['오각뿔','삼각기둥','육각뿔대','사각기둥','칠각뿔','정팔면체','사각뿔대']);\n      const nonPolys = shuffle(['원기둥','구','원뿔','원뿔대','반구']);\n      const k = randInt(2, 4);\n      const items = shuffle([...polys.slice(0, k).map(x=>({name:x, ok:true})), ...nonPolys.slice(0, 6-k).map(x=>({name:x, ok:false}))]);\n      const listStr = items.map((it, i) => `${KOR_MARKS[i]} ${it.name}`).join('　');\n      const okNames = items.filter(x=>x.ok).map(x=>x.name).join(', ');\n      const mc = mcFrom(k, [1,2,3,4,5].filter(x=>x!==k), x=>`$${x}$개`);\n      return {\n        stem: `다음 도형 중 평면으로만 둘러싸인 다면체는 모두 몇 개인지 고르시오.\\n${listStr}`,\n        ...mc,\n        solution: `다면체는 다각형인 면으로만 둘러싸인 입체도형이다.\\n해당하는 도형은 ${okNames}으로 모두 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2658":"return (function() {\n                         \nconst _p_res = (function() {\nconst nF = pick([3,4,5,6,7]);\n      const correct = kPolyName(nF, 'frustum');\n      const wrongs = [kPolyName(pick([4,5,6,7]), 'prism'), kPolyName(pick([4,5,6,7]), 'pyr'), '원기둥', '반구', '원뿔대'];\n      const mc = mcFrom(correct, wrongs);\n      return {\n        stem: `다음 중 옆면의 모양이 사다리꼴인 입체도형을 고르시오.`,\n        ...mc,\n        solution: `각뿔대의 옆면은 모두 사다리꼴이다.\\n따라서 옆면의 모양이 사다리꼴인 다면체는 ${correct}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2659":"return (function() {\n                         \nconst _p_res = (function() {\nconst n1 = pick([3,4,5]);\n      const trues = [\n        '각기둥의 두 밑면은 서로 평행하고 합동이다.',\n        '각뿔대의 두 밑면은 서로 평행하다.',\n        '각뿔의 옆면의 모양은 모두 삼각형이다.',\n        `${kPolyName(n1, 'prism')}의 면은 $${n1+2}$개이다.`\n      ];\n      const falses = [\n        '각뿔의 밑면은 두 개이다.',\n        '각뿔대의 옆면은 삼각형이다.',\n        '각뿔대의 두 밑면은 합동이다.',\n        `${kPolyName(n1, 'prism')}의 면은 $${n1+3}$개이다.`,\n        '각기둥의 옆면의 모양은 삼각형이다.'\n      ];\n      const c = pick(trues);\n      const mc = mcFrom(c, shuffle(falses).slice(0,4));\n      return {\n        stem: `다면체의 성질에 대한 다음 설명 중 옳은 것을 고르시오.`,\n        ...mc,\n        solution: `각기둥의 두 밑면은 평행하고 합동이며, 각뿔의 옆면은 삼각형, 각뿔대의 옆면은 사다리꼴이다.\\n따라서 옳은 설명은 '${c}'이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2660":"return (function() {\n                         \nconst _p_res = (function() {\nconst c = '정삼각형, 정사각형, 정오각형';\n      const w = ['정삼각형, 정사각형', '정삼각형, 정오각형', '정사각형, 정육각형', '정삼각형, 정사각형, 정육각형', '정삼각형, 정오각형, 정육각형'];\n      const mc = mcFrom(c, w);\n      return {\n        stem: `정다면체의 한 면이 될 수 있는 정다각형을 빠짐없이 나열한 것을 고르시오.`,\n        ...mc,\n        solution: `한 꼭짓점에 모이는 정다각형의 내각의 합은 $360^\\\\circ$보다 작아야 한다.\\n따라서 정삼각형($60^\\\\circ$), 정사각형($90^\\\\circ$), 정오각형($108^\\\\circ$)만 가능하다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2661":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA);\n      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));\n      return {\n        stem: `면이 ${p.shape}이고 한 꼭짓점에 면이 $${p.deg}$개 모이는 정다면체를 고르시오.`,\n        ...mc,\n        solution: `면의 모양이 ${p.shape}이고 한 꼭짓점에 $${p.deg}$개의 면이 모이는 정다면체는 ${p.name}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2662":"return (function() {\n                         \nconst _p_res = (function() {\nconst revs = shuffle(['원기둥','원뿔','원뿔대','구','반구']);\n      const nonRevs = shuffle(['사각기둥','오각뿔','삼각형','정십이면체','육각뿔대','사각형','정팔면체']);\n      const k = randInt(2, 5);\n      const total = 8;\n      const items = shuffle([...revs.slice(0, k).map(x=>({name:x, ok:true})), ...nonRevs.slice(0, total-k).map(x=>({name:x, ok:false}))]);\n      const listStr = items.map((it, i) => `${KOR_MARKS[i]} ${it.name}`).join('　');\n      const okNames = items.filter(x=>x.ok).map(x=>x.name).join(', ');\n      const mc = mcFrom(k, [1,2,3,4,5,6].filter(x=>x!==k), x=>`$${x}$개`);\n      return {\n        stem: `다음 도형 중 평면도형을 회전시켜 만들 수 있는 회전체는 모두 몇 개인지 고르시오.\\n${listStr}`,\n        ...mc,\n        solution: `회전체는 원기둥, 원뿔, 원뿔대, 구, 반구 등 평면도형을 회전축을 중심으로 한 바퀴 돌려 만든 입체도형이다.\\n해당하는 도형은 ${okNames}으로 모두 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2663":"return (function() {\n                         \nconst _p_res = (function() {\nconst pairs = [\n        { s3: 'cyl', p2: 'rect', name: '원기둥', desc: '직사각형' },\n        { s3: 'cone', p2: 'rt_tri', name: '원뿔', desc: '직각삼각형' },\n        { s3: 'frustum', p2: 'trap', name: '원뿔대', desc: '사다리꼴' },\n        { s3: 'sphere', p2: 'semi', name: '구', desc: '반원' },\n        { s3: 'cyl_cone', p2: 'tri_rect', name: '원기둥과 원뿔이 붙은 도형', desc: '직각삼각형과 직사각형이 붙은 도형' },\n        { s3: 'hollow_cyl', p2: 'rect_offset', name: '속이 빈 원기둥', desc: '회전축에서 떨어진 직사각형' }\n      ];\n      const target = pick(pairs);\n      const others = shuffle(pairs.filter(x=>x.s3!==target.s3)).slice(0,4);\n      const all5 = shuffle([target, ...others]);\n      const ansIdx = all5.indexOf(target);\n      const topSvg = svg3DRev(target.s3);\n      const botRow = svgPanelRow(all5.map(x=>svgRev2D(x.p2)), CIRCLED, {cellW:110, cellH:120});\n      const fig = svgPanelRow([topSvg, botRow], ['[회전체]', ''], {cols:1, cellW:560, cellH:145});\n      return {\n        stem: `다음 그림에서 각 평면도형을 직선 $l$을 회전축으로 하여 한 바퀴 돌린다. 위의 회전체를 만드는 평면도형을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `주어진 회전체는 ${target.name} 모양이므로 ${target.desc}을 회전축 $l$을 기준으로 돌린 ${CIRCLED[ansIdx]}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2664":"return (function() {\n                         \nconst _p_res = (function() {\nconst pairs = [\n        { s3: 'cyl', p2: 'rect', name: '원기둥' },\n        { s3: 'cone', p2: 'rt_tri', name: '원뿔' },\n        { s3: 'frustum', p2: 'trap', name: '원뿔대' },\n        { s3: 'sphere', p2: 'semi', name: '구' },\n        { s3: 'double_cone', p2: 'rt_tri_hyp', name: '두 원뿔을 붙인 도형' },\n        { s3: 'cyl_cone', p2: 'tri_rect', name: '원기둥과 원뿔' }\n      ];\n      const chosen = shuffle(pairs).slice(0,5);\n      const badIdx = randInt(0,4);\n      const wrong3D = pick(pairs.filter(x=>x.s3!==chosen[badIdx].s3));\n      const cells = chosen.map((it, i) => {\n        const s3d = i === badIdx ? wrong3D.s3 : it.s3;\n        return svgPanelRow([svgRev2D(it.p2, {W:110, H:110}), svg3DRev(s3d)], ['', ''], {cols:1, cellW:115, cellH:105});\n      });\n      const fig = svgPanelRow(cells, CIRCLED, {cols:5, cellW:120, cellH:235});\n      return {\n        stem: `다음 그림에서 평면도형을 직선 $l$을 축으로 한 바퀴 돌릴 때 생기는 회전체의 모양이 서로 맞지 않는 것을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[badIdx],\n        solution: `${CIRCLED[badIdx]}의 평면도형을 직선 $l$을 축으로 회전하면 ${chosen[badIdx].name}이 생기므로 제시된 ${wrong3D.name}과 맞지 않는다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2665":"return (function() {\n                         \nconst _p_res = (function() {\nconst mc = mcFrom('구', ['원기둥', '원뿔', '원뿔대', '반구']);\n      return {\n        stem: `어떤 평면으로 잘라도 생기는 단면의 모양이 항상 원인 회전체를 고르시오.`,\n        ...mc,\n        solution: `구는 어느 방향의 평면으로 잘라도 단면의 모양이 항상 원이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2666":"return (function() {\n                         \nconst _p_res = (function() {\nconst cases = [\n        { solid: '원뿔', cut: '회전축과 수직인 평면', ans: '원', w: ['이등변삼각형','사다리꼴','부채꼴','직사각형'] },\n        { solid: '원뿔', cut: '회전축을 포함하는 평면', ans: '이등변삼각형', w: ['원','사다리꼴','부채꼴','직사각형'] },\n        { solid: '원기둥', cut: '회전축을 포함하는 평면', ans: '직사각형', w: ['원','이등변삼각형','사다리꼴','타원'] },\n        { solid: '원뿔대', cut: '회전축을 포함하는 평면', ans: '등변사다리꼴', w: ['원','이등변삼각형','직사각형','부채꼴'] }\n      ];\n      const c = pick(cases);\n      const mc = mcFrom(c.ans, c.w);\n      return {\n        stem: `${c.solid}을 ${c.cut}으로 잘랐다. 잘린 단면의 모양을 고르시오.`,\n        ...mc,\n        solution: `${c.solid}을 ${c.cut}으로 자르면 단면의 모양은 ${c.ans}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2667":"return (function() {\n                         \nconst _p_res = (function() {\nconst polys = shuffle(['육각기둥','사각뿔','정팔면체','오각뿔대','삼각기둥','칠각뿔','사각뿔대']);\n      const nonPolys = shuffle(['반구','원기둥','원뿔','원뿔대','구']);\n      const k = randInt(3, 5);\n      const items = shuffle([...polys.slice(0, k).map(x=>({n:x, ok:true})), ...nonPolys.slice(0, 8-k).map(x=>({n:x, ok:false}))]);\n      return {\n        stem: `다음 입체도형 중 다면체의 개수를 구하시오.\\n${items.map(x=>x.n).join(', ')}`,\n        answer: String(k),\n        solution: `다면체는 다각형인 면으로만 이루어진 입체도형이므로 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}의 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2668":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([3,4,5,6]);\n      const p = polyProps(n, 'frustum');\n      const fig = svgNGonFrustum(n);\n      const correct = `${p.name}이고 면은 $${p.f}$개이다`;\n      const wrongs = [\n        `${p.name}이고 면은 $${p.f-1}$개이다`,\n        `${kPolyName(n+1,'frustum')}이고 면은 $${n+3}$개이다`,\n        `${kPolyName(n,'prism')}이고 면은 $${n+1}$개이다`,\n        `${kPolyName(n,'pyr')}이고 면은 $${n+1}$개이다`\n      ];\n      const mc = mcFrom(correct, wrongs);\n      return {\n        stem: `다음 그림에서 입체도형의 이름과 면의 개수를 바르게 설명한 것을 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `두 밑면이 평행한 ${p.base}이고 옆면이 사다리꼴이므로 ${p.name}이다.\\n면의 개수는 밑면 $2$개와 옆면 $${n}$개를 합해 $${p.f}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2669":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([4,5,6,7]);\n      const c = `${kPolyName(n,'frustum')}의 옆면은 사다리꼴이다`;\n      const w = [\n        `${kPolyName(n,'prism')}의 옆면은 ${K_NUM_FACE[n]}각형이다`,\n        `${kPolyName(n,'pyr')}의 옆면은 사다리꼴이다`,\n        `${kPolyName(n-1,'prism')}의 옆면은 삼각형이다`,\n        `${kPolyName(n-1,'pyr')}의 옆면은 직사각형이다`\n      ];\n      const mc = mcFrom(c, w);\n      return {\n        stem: `다음 중 다면체와 그 옆면의 모양이 바르게 짝지어진 것을 고르시오.`,\n        ...mc,\n        solution: `각기둥의 옆면은 직사각형, 각뿔의 옆면은 삼각형, 각뿔대의 옆면은 사다리꼴이다.\\n따라서 옳은 것은 '${c}'이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2670":"return (function() {\n                         \nconst _p_res = (function() {\nconst n1 = pick([3,4,5]), n2 = pick([6,7,8]);\n      const p1 = polyProps(n1, 'prism'), p2 = polyProps(n2, 'frustum');\n      const ans = p2.e - p1.e;\n      return {\n        stem: `${p1.name}의 모서리의 개수를 $a$개, ${p2.name}의 모서리의 개수를 $b$개라 할 때, $b-a$의 값을 구하시오.`,\n        answer: String(ans),\n        solution: `${p1.name}의 모서리는 $a=3\\\\times${n1}=${p1.e}$, ${p2.name}의 모서리는 $b=3\\\\times${n2}=${p2.e}$이다.\\n따라서 $b-a=${p2.e}-${p1.e}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2671":"return (function() {\n                         \nconst _p_res = (function() {\nconst targetDeg = pick([3, 4, 5]);\n      const cntNot = PLATONIC_DATA.filter(x => x.deg !== targetDeg).length;\n      return {\n        stem: `정사면체, 정육면체, 정팔면체, 정십이면체, 정이십면체 중에서 한 꼭짓점에 모인 면의 개수가 $${targetDeg}$개가 아닌 정다면체의 개수를 구하시오.`,\n        answer: String(cntNot),\n        solution: `한 꼭짓점에 모이는 면의 개수는 정사면체·정육면체·정십이면체가 $3$개, 정팔면체가 $4$개, 정이십면체가 $5$개이다.\\n따라서 $${targetDeg}$개가 아닌 정다면체는 $${cntNot}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2672":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA);\n      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));\n      return {\n        stem: `면의 모양이 ${p.shape}이고 한 꼭짓점에 모인 면의 개수가 $${p.deg}$개인 정다면체를 고르시오.`,\n        ...mc,\n        solution: `모든 면이 ${p.shape}이고 한 꼭짓점에 $${p.deg}$개의 면이 모이는 정다면체는 ${p.name}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2673":"return (function() {\n                         \nconst _p_res = (function() {\nconst revs = shuffle(['반구','원뿔대','원기둥','원뿔','구']);\n      const nonRevs = shuffle(['삼각기둥','정육면체','사각뿔대','오각뿔','정사면체']);\n      const k = randInt(3, 5);\n      const items = shuffle([...revs.slice(0, k).map(x=>({n:x, ok:true})), ...nonRevs.slice(0, 7-k).map(x=>({n:x, ok:false}))]);\n      return {\n        stem: `다음 입체도형 중 회전체의 개수를 구하시오.\\n${items.map(x=>x.n).join(', ')}`,\n        answer: String(k),\n        solution: `회전체는 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}으로 모두 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2674":"return (function() {\n                         \nconst _p_res = (function() {\nconst pairs = [\n        { p2: 'rect_offset', s3: 'hollow_cyl', name: '속이 빈 원기둥' },\n        { p2: 'trap', s3: 'frustum', name: '원뿔대' },\n        { p2: 'tri_rect', s3: 'cyl_cone', name: '원기둥과 원뿔' },\n        { p2: 'rt_tri_hyp', s3: 'double_cone', name: '두 원뿔을 맞댄 도형' },\n        { p2: 'semi', s3: 'sphere', name: '구' },\n        { p2: 'step_L', s3: 'step_cyl', name: '크기가 다른 두 원기둥' }\n      ];\n      const target = pick(pairs);\n      const others = shuffle(pairs.filter(x=>x.s3!==target.s3)).slice(0,4);\n      const all5 = shuffle([target, ...others]);\n      const ansIdx = all5.indexOf(target);\n      const topSvg = svgRev2D(target.p2);\n      const botRow = svgPanelRow(all5.map(x=>svg3DRev(x.s3)), CIRCLED, {cellW:115, cellH:120});\n      const fig = svgPanelRow([topSvg, botRow], ['[평면도형]', ''], {cols:1, cellW:580, cellH:145});\n      return {\n        stem: `다음 그림에서 색칠한 평면도형을 직선 $l$을 회전축으로 하여 한 바퀴 돌릴 때 생기는 입체도형을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `주어진 평면도형을 직선 $l$을 회전축으로 하여 한 바퀴 돌리면 ${target.name} 모양이 되므로 정답은 ${CIRCLED[ansIdx]}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2675":"return (function() {\n                         \nconst _p_res = (function() {\nconst rights = ['원기둥 - 직사각형', '원뿔대 - 사다리꼴', '구 - 원', '원뿔 - 이등변삼각형'];\n      const wrong = pick(['반구 - 원', '원뿔 - 직각삼각형', '원기둥 - 원', '원뿔대 - 삼각형']);\n      const mc = mcFrom(wrong, rights);\n      return {\n        stem: `다음 중 회전체와 그 회전체를 회전축을 포함하는 평면으로 잘랐을 때 생기는 단면의 모양이 잘못 짝지어진 것을 고르시오.`,\n        ...mc,\n        solution: `회전축을 포함하는 평면으로 자른 단면은 원기둥은 직사각형, 원뿔은 이등변삼각형, 원뿔대는 등변사다리꼴, 구는 원, 반구는 반원이다.\\n따라서 옳지 않은 것은 '${wrong}'이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2676":"return (function() {\n                         \nconst _p_res = (function() {\nconst polys = shuffle(['정이십면체','사각뿔','육각기둥','삼각뿔대','구각뿔','정팔면체']);\n      const revs = shuffle(['원기둥','원뿔','구','원뿔대','반구']);\n      const flats = shuffle(['정삼각형','정오각형','반원','직사각형']);\n      const a = randInt(3, 5), b = randInt(3, 4), c = 12 - a - b;\n      const items = shuffle([\n        ...polys.slice(0,a).map(x=>({n:x, t:'p'})),\n        ...revs.slice(0,b).map(x=>({n:x, t:'r'})),\n        ...flats.slice(0,c).map(x=>({n:x, t:'f'}))\n      ]);\n      const ans = a + b;\n      const mc = mcFrom(ans, [ans-2, ans-1, ans+1, ans+2], x=>`$${x}$`);\n      return {\n        stem: `다음 도형 중 다면체인 것의 개수를 $a$개, 회전체인 것의 개수를 $b$개라 할 때, $a+b$의 값을 고르시오.\\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join('　')}`,\n        ...mc,\n        solution: `평면도형(${items.filter(x=>x.t==='f').map(x=>x.n).join(', ')})은 입체도형이 아니다.\\n다면체는 $${a}$개, 회전체는 $${b}$개이므로 $a+b=${a}+${b}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2677":"return (function() {\n                         \nconst _p_res = (function() {\nconst n1 = pick([3,4,5]), n2 = pick([4,5,6]), n3 = pick([4,5,6]);\n      const p1 = polyProps(n1, 'prism'), p2 = polyProps(n2, 'pyr'), p3 = polyProps(n3, 'frustum');\n      const headers = ['다면체', '면의 개수', '꼭짓점의 개수', '모서리의 개수'];\n      const rows = [\n        [p1.name, '(가)', String(p1.v), String(p1.e)],\n        [p2.name, String(p2.f), '(나)', '(다)'],\n        [p3.name, '(라)', String(p3.v), '(마)']\n      ];\n      const fig = svgTable(headers, rows, [96, 76, 86, 86]);\n      const vals = [p1.f, p2.v, p2.e, p3.f, p3.e];\n      const bad = p3.e + pick([2, 4, -2]);\n      const mc = mcFrom(bad, shuffle(vals).slice(0,4), x=>`$${x}$`);\n      return {\n        stem: `다음 그림의 표에서 빈칸에 들어갈 수 중 옳지 않은 것을 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `(가)$=${p1.f}$, (나)$=${p2.v}$, (다)$=${p2.e}$, (라)$=${p3.f}$, (마)$=${p3.e}$이다.\\n따라서 빈칸에 들어갈 수 없는 수는 $${bad}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2678":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([5,6,7,8,9]);\n      const kind = pick(['pyr', 'prism', 'frustum']);\n      const p = polyProps(n, kind);\n      const wrongs = [kPolyName(n-1,kind), kPolyName(n, kind==='pyr'?'prism':'pyr'), kPolyName(n+1,kind), kPolyName(n,'frustum'===kind?'prism':'frustum')];\n      const mc = mcFrom(p.name, wrongs);\n      return {\n        stem: `다음 조건을 모두 만족하는 입체도형을 고르시오.\\n㈎ 다면체이다.　㈏ 옆면은 ${p.lat}이다.　㈐ 밑면의 모서리는 $${n}$개이다.`,\n        ...mc,\n        solution: `옆면이 ${p.lat}이고 밑면의 모서리가 $${n}$개(밑면이 ${p.base})인 다면체는 ${p.name}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2679":"return (function() {\n                         \nconst _p_res = (function() {\nconst trues = [\n        '정다면체는 모두 $5$가지이다.',\n        '각 꼭짓점에 모인 면의 개수는 같다.',\n        '정십이면체의 꼭짓점은 $20$개이다.',\n        '정삼각형이 한 꼭짓점에 $4$개 모이는 정다면체는 정팔면체이다.',\n        '정이십면체의 면은 정삼각형이다.'\n      ];\n      const bad = pick([\n        '모든 정다면체의 면은 정육각형이다.',\n        '정사면체의 모서리는 $8$개이다.',\n        '정육면체의 한 꼭짓점에 모이는 면은 $4$개이다.'\n      ]);\n      const mc = mcFrom(bad, shuffle(trues).slice(0,4));\n      return {\n        stem: `정다면체에 대한 다음 설명 중 옳지 않은 것을 고르시오.`,\n        ...mc,\n        solution: `정다면체의 면은 정삼각형, 정사각형, 정오각형뿐이며 각 정다면체마다 고유한 면·꼭짓점·모서리 수를 가진다.\\n따라서 옳지 않은 것은 '${bad}'이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2680":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA);\n      const c = `${p.name}-${p.shape}, $${p.deg}$개`;\n      const wrongs = PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>`${x.name}-${x.shape}, $${x.deg===3?4:3}$개`);\n      const mc = mcFrom(c, wrongs);\n      return {\n        stem: `다음 중 정다면체와 면의 모양, 한 꼭짓점에 모인 면의 개수를 바르게 짝지은 것을 고르시오.`,\n        ...mc,\n        solution: `${p.name}은 면의 모양이 ${p.shape}이고 한 꼭짓점에 $${p.deg}$개의 면이 모인다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2681":"return (function() {\n                         \nconst _p_res = (function() {\nconst pairs = [\n        { s3: 'cyl_frustum', p2: 'trap_offset', name: '원뿔대 모양의 윗부분' },\n        { s3: 'cyl_cone', p2: 'tri_rect', name: '원기둥과 원뿔' },\n        { s3: 'hemi_cyl', p2: 'tri_qtr', name: '반구와 원기둥' },\n        { s3: 'double_frustum', p2: 'step_L', name: '단차가 있는 회전체' },\n        { s3: 'frustum', p2: 'trap', name: '원뿔대' },\n        { s3: 'hollow_cyl', p2: 'rect_offset', name: '속이 빈 원기둥' }\n      ];\n      const target = pairs[randInt(1, 5)];\n      const others = shuffle(pairs.filter(x=>x.s3!==target.s3)).slice(0,4);\n      const all5 = shuffle([target, ...others]);\n      const ansIdx = all5.indexOf(target);\n      const topSvg = svg3DRev(target.s3);\n      const botRow = svgPanelRow(all5.map(x=>svgRev2D(x.p2)), CIRCLED, {cellW:110, cellH:120});\n      const fig = svgPanelRow([topSvg, botRow], ['[회전체]', ''], {cols:1, cellW:560, cellH:145});\n      return {\n        stem: `다음 그림에서 위쪽 회전체가 되도록 직선 $l$을 회전축으로 하여 $1$회전 시킬 평면도형을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `회전축 $l$에 수직인 단면의 반지름 변화를 비교하면 위쪽 회전체를 만드는 평면도형은 ${CIRCLED[ansIdx]}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2682":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = randInt(2, 4), b = a * 2;\n      const valid = ['frustum', 'cyl_cone', 'cyl_frustum', 'double_cone'];\n      const bad = 'double_frustum';\n      const all5 = shuffle([...valid, bad]);\n      const ansIdx = all5.indexOf(bad);\n      const trapSvg = svgRev2D('trap', {topLbl:`${a} cm`, botLbl:`${b} cm`, hLbl:`${b} cm`});\n      const botRow = svgPanelRow(all5.map(k=>svg3DRev(k)), CIRCLED, {cellW:110, cellH:120});\n      const fig = svgPanelRow([trapSvg, botRow], ['[사다리꼴]', ''], {cols:1, cellW:560, cellH:145});\n      return {\n        stem: `다음 그림에서 $AB=${a}\\\\,\\\\mathrm{cm}$, $BC=CD=${b}\\\\,\\\\mathrm{cm}$인 사다리꼴의 한 변을 회전축으로 하여 $1$회전 시킬 때, 생기는 회전체의 겨냥도가 아닌 것을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `사다리꼴의 각 변을 회전축으로 돌리면 원뿔대 또는 원기둥·원뿔 조합이 생긴다.\\n양 끝이 넓고 가운데가 오목하게 잘록한 ${CIRCLED[ansIdx]}의 모양은 어느 변을 축으로 해도 생기지 않는다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2683":"return (function() {\n                         \nconst _p_res = (function() {\nconst valids = ['circle', 'ellipse', 'rect', 'parabola'];\n      const bad = 'tri';\n      const all5 = shuffle([...valids, bad]);\n      const ansIdx = all5.indexOf(bad);\n      const fig = svgPanelRow([svgCylinder('', '', {W:130, H:115}), svgPanelRow(all5.map(k=>svgShape2D(k)), CIRCLED, {cellW:105, cellH:105})], ['[원기둥]', ''], {cols:1, cellW:540, cellH:130});\n      return {\n        stem: `다음 그림에서 원기둥을 한 평면으로 자를 때 생길 수 없는 단면을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `원기둥을 평면으로 자르면 원, 타원, 직사각형 등의 단면이 생길 수 있지만 삼각형(${CIRCLED[ansIdx]})은 생길 수 없다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2684":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([4,5,6]);\n      const kind = pick(['prism', 'pyr', 'frustum']);\n      const p = polyProps(n, kind);\n      const fig = kind==='prism' ? svgNGonPrism(n) : (kind==='pyr' ? svgNGonPyramid(n) : svgNGonFrustum(n));\n      const fName = kFaceName(p.f);\n      const wrongs = [kFaceName(p.f-1), kFaceName(p.f+1), kFaceName(p.f+2), kFaceName(p.f+3)];\n      const mc = mcFrom(fName, wrongs);\n      return {\n        stem: `다음 그림에서 입체도형은 몇 면체인지 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `주어진 입체도형은 ${p.name}이므로 면이 $${p.f}$개인 ${fName}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2685":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([4,5,6,7]);\n      const p = polyProps(n, 'prism');\n      const c = `${p.name}-${kFaceName(p.f)}`;\n      const w = [\n        `${kPolyName(n+1,'prism')}-${kFaceName(n+1)}`,\n        `${kPolyName(n,'pyr')}-${kFaceName(n)}`,\n        `${kPolyName(n,'frustum')}-${kFaceName(n+3)}`,\n        `${kPolyName(n-1,'prism')}-${kFaceName(n+3)}`\n      ];\n      const mc = mcFrom(c, w);\n      return {\n        stem: `다음 중 입체도형과 그 다면체의 이름을 바르게 짝지은 것을 고르시오.`,\n        ...mc,\n        solution: `${p.name}은 밑면이 $2$개, 옆면이 $${n}$개이므로 면이 $${p.f}$개인 ${kFaceName(p.f)}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2686":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([4,5,6,7]);\n      const c = `${kPolyName(n,'prism')}-직사각형`;\n      const w = [\n        `${kPolyName(n-1,'pyr')}-직사각형`,\n        `직육면체-삼각형`,\n        `${kPolyName(n+1,'frustum')}-삼각형`,\n        `${kPolyName(n+1,'pyr')}-정사각형`\n      ];\n      const mc = mcFrom(c, w);\n      return {\n        stem: `다음 중 다면체와 옆면의 모양을 바르게 짝지은 것을 고르시오.`,\n        ...mc,\n        solution: `각기둥의 옆면은 직사각형이므로 '${c}'이 옳다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2687":"return (function() {\n                         \nconst _p_res = (function() {\nconst bad = pick(['정십면체', '정팔각기둥', '정사각뿔', '정육각뿔', '정십사면체']);\n      const mc = mcFrom(bad, shuffle(PLATONIC_DATA.map(x=>x.name)).slice(0,4));\n      return {\n        stem: `다음 중 정다면체가 아닌 것을 고르시오.`,\n        ...mc,\n        solution: `정다면체는 정사면체, 정육면체, 정팔면체, 정십이면체, 정이십면체의 $5$가지뿐이다.\\n따라서 정다면체가 아닌 것은 ${bad}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2688":"return (function() {\n                         \nconst _p_res = (function() {\nconst trues = [\n        '정다면체의 각 면은 서로 합동인 정다각형이다.',\n        '한 꼭짓점에 모이는 면의 수는 모두 같다.',\n        '정이십면체의 각 면은 정삼각형이다.',\n        '정다면체는 모두 다섯 종류이다.'\n      ];\n      const bad = pick([\n        '한 꼭짓점에 모이는 면의 수가 가장 많은 정다면체는 정십이면체이다.',\n        '정팔면체의 한 꼭짓점에 모이는 면의 수는 $3$개이다.',\n        '정사면체와 정육면체는 모서리의 개수가 같다.'\n      ]);\n      const mc = mcFrom(bad, trues);\n      return {\n        stem: `다음 중 정다면체에 대한 설명으로 옳지 않은 것을 고르시오.`,\n        ...mc,\n        solution: `한 꼭짓점에 모이는 면이 가장 많은 정다면체는 정이십면체($5$개)이며, 정팔면체는 $4$개, 정사면체·정육면체·정십이면체는 $3$개이다.\\n따라서 옳지 않은 것은 '${bad}'이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2689":"return (function() {\n                         \nconst _p_res = (function() {\nconst revs = shuffle(['원기둥','반구','원뿔대','원뿔','구']);\n      const nonRevs = shuffle(['육각기둥','삼각뿔','정십이면체','사각뿔대','오각기둥']);\n      const k = randInt(2, 4);\n      const items = shuffle([...revs.slice(0,k).map(x=>({n:x,ok:true})), ...nonRevs.slice(0,6-k).map(x=>({n:x,ok:false}))]);\n      return {\n        stem: `다음 입체도형 중 회전체인 것의 개수를 구하시오.\\n${items.map(x=>x.n).join(', ')}`,\n        answer: String(k),\n        solution: `회전체는 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}으로 모두 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2690":"return (function() {\n                         \nconst _p_res = (function() {\nconst rights = ['구-원', '원뿔-이등변삼각형', '원기둥-직사각형', '원뿔대-사다리꼴'];\n      const wrongPool = [\n        ['반구-원', '반구를 회전축을 포함하는 평면으로 자르면 단면은 반원이다.'],\n        ['원뿔-삼각뿔', '회전체를 평면으로 자른 단면은 평면도형이므로 원뿔의 단면은 이등변삼각형이다.'],\n        ['원기둥-정사각형', '원기둥을 회전축을 포함하는 평면으로 자른 단면은 일반적으로 직사각형이다.'],\n        ['원뿔대-직사각형', '원뿔대를 회전축을 포함하는 평면으로 자른 단면은 등변사다리꼴이다.']\n      ];\n      const [wrong, reason] = pick(wrongPool);\n      const mc = mcFrom(wrong, rights);\n      return {\n        stem: `다음 중 회전체와 회전축을 포함하는 평면으로 자른 단면의 모양을 짝지은 것 중 옳지 않은 것을 고르시오.`,\n        ...mc,\n        solution: `${reason}\\n따라서 옳지 않은 것은 '${wrong}'이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2691":"return (function() {\n                         \nconst _p_res = (function() {\nconst mc = mcFrom('구', ['원기둥', '원뿔', '반구', '원뿔대']);\n      return {\n        stem: `어떤 평면으로 잘라도 단면이 항상 원인 회전체를 고르시오.`,\n        ...mc,\n        solution: `구는 어떤 방향의 평면으로 잘라도 단면이 항상 원이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2692":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([2,3,4,5]), b = pick([3,4,6]), len = pick([4,5,6,8]);\n      const vol = (a * b * len) / 2;\n      const fig = svgRectPrism(`${b} cm`, `${len} cm`, `${a} cm`, {water:'prism'});\n      const mc = mcFrom(vol, [vol/2, vol*2, vol+6, vol*3], x=>`$${x}\\\\,\\\\mathrm{cm}^{3}$`);\n      return {\n        stem: `다음 그림에서 직육면체 모양의 그릇에 들어 있는 물의 양을 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `물의 단면은 밑변 $${b}\\\\,\\\\mathrm{cm}$, 높이 $${a}\\\\,\\\\mathrm{cm}$인 직각삼각형이므로 넓이는 $\\\\dfrac{1}{2}\\\\times${b}\\\\times${a}=${a*b/2}\\\\,\\\\mathrm{cm}^2$이다.\\n길이가 $${len}\\\\,\\\\mathrm{cm}$인 삼각기둥이므로 부피는 $${a*b/2}\\\\times${len}=${vol}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2693":"return (function() {\n                         \nconst _p_res = (function() {\nconst n1 = pick([4,5,6,7]), n2 = pick([3,4,5,6]);\n      const p1 = polyProps(n1, 'prism'), p2 = polyProps(n2, 'pyr');\n      const ans = p1.f + p2.f;\n      return {\n        stem: `${p1.name}의 면의 개수를 $a$, ${p2.name}의 면의 개수를 $b$라 할 때, $a+b$의 값을 구하시오.`,\n        answer: String(ans),\n        solution: `${p1.name}의 면은 $a=${n1}+2=${p1.f}$개, ${p2.name}의 면은 $b=${n2}+1=${p2.f}$개이다.\\n따라서 $a+b=${p1.f}+${p2.f}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2694":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([4,5,6]);\n      const kind = pick(['prism', 'pyr', 'frustum']);\n      const p = polyProps(n, kind);\n      const fig = kind==='prism' ? svgNGonPrism(n) : (kind==='pyr' ? svgNGonPyramid(n) : svgNGonFrustum(n));\n      const c = kFaceName(p.f);\n      const mc = mcFrom(c, [kFaceName(p.f-1), kFaceName(p.f+1), kFaceName(p.f+2), kFaceName(p.f+4)]);\n      return {\n        stem: `다음 그림에서 주어진 입체도형이 몇 면체인지 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `주어진 도형은 ${p.name}이므로 면이 모두 $${p.f}$개인 ${c}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2695":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([4,5,6]);\n      const p = polyProps(n, 'pyr');\n      const c = `${p.name}$-${p.v}$`;\n      const w = [\n        `${kPolyName(3,'prism')}$-5$`,\n        `${kPolyName(5,'prism')}$-12$`,\n        `${kPolyName(6,'pyr')}$-6$`,\n        `${kPolyName(3,'pyr')}$-5$`\n      ];\n      const mc = mcFrom(c, w);\n      return {\n        stem: `다음 중 다면체와 꼭짓점의 개수를 바르게 짝지은 것을 고르시오.`,\n        ...mc,\n        solution: `${n}각뿔의 꼭짓점은 밑면 $${n}$개와 각뿔의 꼭짓점 $1$개를 합쳐 $${p.v}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2696":"return (function() {\n                         \nconst _p_res = (function() {\nconst trues = [\n        '정팔면체의 꼭짓점은 $6$개이다.',\n        '정사면체와 정팔면체의 한 면은 정삼각형이다.',\n        '정이십면체의 한 면은 정삼각형이다.',\n        '정다면체에는 정십이면체가 포함된다.'\n      ];\n      const bad = pick([\n        '정십이면체의 한 꼭짓점에 모이는 면은 $5$개이다.',\n        '정이십면체의 한 꼭짓점에 모이는 면은 $4$개이다.',\n        '정팔면체의 모서리는 $10$개이다.'\n      ]);\n      const mc = mcFrom(bad, trues);\n      return {\n        stem: `다음 정다면체에 대한 설명 중 옳지 않은 것을 고르시오.`,\n        ...mc,\n        solution: `정십이면체는 한 꼭짓점에 정오각형 $3$개가 모이고, 정이십면체는 정삼각형 $5$개가 모인다.\\n따라서 옳지 않은 것은 '${bad}'이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2697":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA.filter(x=>x.net==='dodeca'||x.net==='icosa'||x.net==='octa'));\n      const fig = svgPlatonicNet(p.net);\n      const trues = [\n        `${p.name}이다.`,\n        `모든 면은 ${p.shape}이다.`,\n        `모서리의 개수는 $${p.e}$개이다.`,\n        `꼭짓점의 개수는 $${p.v}$개이다.`\n      ];\n      const badDeg = p.deg === 3 ? 4 : 3;\n      const bad = `한 꼭짓점에 모이는 면은 $${badDeg}$개이다.`;\n      const mc = mcFrom(bad, trues);\n      return {\n        stem: `다음 그림에서 주어진 전개도로 만든 정다면체에 대한 설명으로 옳지 않은 것을 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `전개도를 접으면 ${p.name}가 되며, 한 꼭짓점에 모이는 면은 $${p.deg}$개이다.\\n따라서 옳지 않은 것은 '${bad}'이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2698":"return (function() {\n                         \nconst _p_res = (function() {\nconst revs = shuffle(['원기둥','구','원뿔','원뿔대','반구']);\n      const nonRevs = shuffle(['사각뿔','오각기둥','삼각기둥','사각기둥','사각뿔대','정사면체']);\n      const k = randInt(3, 5);\n      const items = shuffle([...revs.slice(0,k).map(x=>({n:x,ok:true})), ...nonRevs.slice(0,9-k).map(x=>({n:x,ok:false}))]);\n      return {\n        stem: `다음 입체도형 중에서 회전체의 개수를 구하시오.\\n${items.map(x=>x.n).join(', ')}`,\n        answer: String(k),\n        solution: `회전체는 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}으로 모두 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2699":"return (function() {\n                         \nconst _p_res = (function() {\nconst pairs = [\n        { p2: 'rect', s3: 'cyl', name: '원기둥' },\n        { p2: 'rt_tri', s3: 'cone', name: '원뿔' },\n        { p2: 'trap', s3: 'frustum', name: '원뿔대' },\n        { p2: 'semi', s3: 'sphere', name: '구' },\n        { p2: 'rect_offset', s3: 'hollow_cyl', name: '속이 빈 원기둥' },\n        { p2: 'tri_rect', s3: 'cyl_cone', name: '원기둥과 원뿔' }\n      ];\n      const chosen = shuffle(pairs).slice(0,5);\n      const badIdx = randInt(0,4);\n      const wrong3D = pick(pairs.filter(x=>x.s3!==chosen[badIdx].s3));\n      const cells = chosen.map((it, i) => svgPanelRow([svgRev2D(it.p2,{W:110,H:110}), svg3DRev(i===badIdx?wrong3D.s3:it.s3)], ['',''], {cols:1, cellW:115, cellH:105}));\n      const fig = svgPanelRow(cells, CIRCLED, {cols:5, cellW:120, cellH:235});\n      return {\n        stem: `다음 그림에서 평면도형을 회전시켜 만든 입체도형의 연결이 옳지 않은 것을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[badIdx],\n        solution: `${CIRCLED[badIdx]}의 평면도형을 회전축 $l$로 돌리면 ${chosen[badIdx].name}이 만들어지므로 옳지 않다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2700":"return (function() {\n                         \nconst _p_res = (function() {\nconst pairs = [\n        { s3: 'frustum', p2: 'trap', name: '원뿔대' },\n        { s3: 'cyl_cone', p2: 'tri_rect', name: '원기둥+원뿔' },\n        { s3: 'hemi_cyl', p2: 'tri_qtr', name: '반구+원뿔' },\n        { s3: 'hollow_cyl', p2: 'rect_offset', name: '속이 빈 원기둥' },\n        { s3: 'double_cone', p2: 'rt_tri_hyp', name: '두 원뿔' }\n      ];\n      const target = pick(pairs);\n      const all5 = shuffle(pairs);\n      const ansIdx = all5.indexOf(target);\n      const topSvg = svg3DRev(target.s3);\n      const botRow = svgPanelRow(all5.map(x=>svgRev2D(x.p2)), CIRCLED, {cellW:110, cellH:120});\n      const fig = svgPanelRow([topSvg, botRow], ['[입체도형]', ''], {cols:1, cellW:560, cellH:145});\n      return {\n        stem: `다음 그림에서 주어진 입체도형은 어느 평면도형을 직선 $l$을 축으로 한 바퀴 회전시켜 만든 것인지 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `주어진 회전체의 단면 모양과 일치하는 평면도형은 ${CIRCLED[ansIdx]}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2701":"return (function() {\n                         \nconst _p_res = (function() {\nconst valids = ['circle', 'ellipse', 'tri', 'parabola'];\n      const bad = pick(['rect', 'ring']);\n      const all5 = shuffle([...valids, bad]);\n      const ansIdx = all5.indexOf(bad);\n      const fig = svgPanelRow([svgCone('','','',{W:130,H:115}), svgPanelRow(all5.map(k=>svgShape2D(k)), CIRCLED, {cellW:105, cellH:105})], ['[원뿔]', ''], {cols:1, cellW:540, cellH:130});\n      return {\n        stem: `다음 그림에서 원뿔을 여러 평면으로 잘랐을 때 나오는 단면이 아닌 것을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `원뿔을 평면으로 자르면 원, 타원, 이등변삼각형, 포물선 모양이 생길 수 있으나 ${CIRCLED[ansIdx]} 모양은 나오지 않는다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2702":"return (function() {\n                         \nconst _p_res = (function() {\nconst pSvgs = [()=>svgNGonPrism(4,{W:110,H:100}), ()=>svgNGonPyramid(4,{W:110,H:100}), ()=>svgNGonFrustum(3,{W:110,H:100}), ()=>svgPlatonic('octa')];\n      const rSvgs = [()=>svgCylinder('','',{W:110,H:100,rx:28,ry:9}), ()=>svgCone('','','',{W:110,H:100}), ()=>svgSphere('','',{W:110,H:100,rPx:32})];\n      const k = randInt(2, 4);\n      const list = shuffle([...pSvgs.slice(0,k).map(fn=>({svg:fn(), ok:true})), ...rSvgs.slice(0,5-k).map(fn=>({svg:fn(), ok:false}))]);\n      const fig = svgPanelRow(list.map(x=>x.svg), ['ㄱ','ㄴ','ㄷ','ㄹ','ㅁ'], {cellW:115, cellH:115});\n      const mc = mcFrom(k, [1,2,3,4,5].filter(x=>x!==k), x=>`$${x}$개`);\n      return {\n        stem: `다음 그림에서 제시한 입체도형 중 다면체의 개수를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `다면체는 다각형인 면으로만 둘러싸인 입체도형이므로 그림에서 모두 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2703":"return (function() {\n                         \nconst _p_res = (function() {\nconst n1 = pick([3,4,5]), n2 = pick([4,5,6]), n3 = pick([4,5,6]);\n      const p1 = polyProps(n1,'prism'), p2 = polyProps(n2,'pyr'), p3 = polyProps(n3,'frustum');\n      const fig = svgPanelRow([svgNGonPrism(n1,{W:130,H:120}), svgNGonPyramid(n2,{W:130,H:120}), svgNGonFrustum(n3,{W:130,H:120})], ['','',''], {cellW:130, cellH:125});\n      const ans = p1.f + p2.f + p3.f;\n      const mc = numChoices(ans, [-3, -2, -1, 1, 2]);\n      return {\n        stem: `다음 그림에서 제시한 세 입체도형의 면의 개수의 합을 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `세 도형은 ${p1.name}(${p1.f}면), ${p2.name}(${p2.f}면), ${p3.name}(${p3.f}면)이므로 합은 $${p1.f}+${p2.f}+${p3.f}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2704":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([3,4,5]);\n      const vTarget = 2 * n;                                                     \n      const same4 = [`${kPolyName(2*n-1,'pyr')}`, `${kPolyName(n,'frustum')}`, `${kPolyName(n,'prism')}`, `${n===4?'정육면체':kPolyName(n,'prism')}`];\n      const unique4 = same4[3] === same4[2] ? [same4[0], same4[1], same4[2], '정팔면체'] : same4;\n                                                \n      const sets = [\n        { same: ['칠각뿔','사각뿔대','정육면체','사각기둥'], diff: '육각뿔', vS: 8, vD: 7 },\n        { same: ['오각뿔','삼각뿔대','삼각기둥','정팔면체'], diff: '오각기둥', vS: 6, vD: 10 },\n        { same: ['구각뿔','오각뿔대','오각기둥','십각뿔대'.replace('십각뿔대','구각기둥').slice(0,0)+'구각뿔'.slice(0,0)], diff: '육각기둥', vS: 10, vD: 12 }\n      ];\n      const s = sets[randInt(0,1)];\n      const mc = mcFrom(s.diff, s.same);\n      return {\n        stem: `다음 입체도형 중 꼭짓점의 개수가 나머지 넷과 다른 하나를 고르시오.`,\n        ...mc,\n        solution: `네 도형의 꼭짓점은 모두 $${s.vS}$개이고, ${s.diff}만 꼭짓점이 $${s.vD}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2705":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA);\n      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));\n      return {\n        stem: `어떤 정다면체는 모든 면이 서로 합동인 ${p.shape}이고, 각 꼭짓점에 $${p.deg}$개의 면이 모인다. 이 정다면체를 고르시오.`,\n        ...mc,\n        solution: `한 면이 ${p.shape}이고 한 꼭짓점에 $${p.deg}$개의 면이 모이는 정다면체는 ${p.name}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2706":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([1, 2]);\n      const valids = shuffle([0, 1]).slice(0, k);\n      const invalids = Array(3 - k).fill(2);\n      const all3 = shuffle([...valids, ...invalids]);\n      const fig = svgPanelRow(all3.map(x=>svgTetNet(x)), ['ㄱ', 'ㄴ', 'ㄷ'], {cellW:140, cellH:115});\n      return {\n        stem: `다음 그림에서 정사면체의 전개도가 될 수 있는 것의 개수를 구하시오.`,\n        figure: fig,\n        answer: String(k),\n        solution: `네 정삼각형을 접었을 때 한 꼭짓점에 $4$개의 면이 모이지 않고 면이 겹치지 않아야 정사면체가 된다.\\n전개도가 될 수 있는 것은 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2707":"return (function() {\n                         \nconst _p_res = (function() {\nconst mc = mcFrom('원기둥', ['구', '반구', '원뿔', '원뿔대']);\n      return {\n        stem: `회전축과 직각으로 만나는 평면으로 잘랐을 때, 자르는 위치가 달라도 단면의 모양과 크기가 같은 회전체를 고르시오.`,\n        ...mc,\n        solution: `원기둥을 회전축에 수직인 평면으로 자르면 자르는 위치에 관계없이 항상 밑면과 합동인 원이 나온다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2708":"return (function() {\n                         \nconst _p_res = (function() {\nconst trues = [\n        '회전축을 포함하는 평면으로 자른 단면은 회전축에 대하여 선대칭이다.',\n        '회전축에 수직인 평면으로 자른 단면의 경계는 원이다.',\n        '회전체의 옆면을 이루는 선분을 모선이라 한다.',\n        '회전축을 포함하도록 서로 다른 방향으로 잘라도 단면의 모양과 크기는 같다.'\n      ];\n      const badPool = [\n        ['회전축에 수직인 평면으로 자른 단면은 자르는 위치와 관계없이 모두 합동이다.', '원뿔, 원뿔대, 구 등은 회전축에 수직인 평면으로 자르는 위치에 따라 단면인 원의 반지름이 달라지므로 항상 합동인 것은 아니다.'],\n        ['원뿔의 회전축을 포함하는 단면은 직각삼각형이다.', '원뿔을 회전축을 포함하는 평면으로 자른 단면은 이등변삼각형이다.'],\n        ['구의 회전축은 $1$개뿐이다.', '구는 중심을 지나는 모든 직선이 회전축이 되므로 회전축이 무수히 많다.']\n      ];\n      const [bad, reason] = pick(badPool);\n      const mc = mcFrom(bad, trues);\n      return {\n        stem: `회전체의 성질을 설명한 문장 중 틀린 것을 고르시오.`,\n        ...mc,\n        solution: reason\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2709":"return (function() {\n                         \nconst _p_res = (function() {\nconst polys = shuffle(['오각기둥','삼각뿔','오각뿔대','정육면체','사각기둥']);\n      const others = shuffle(['원뿔','육각형','구','원기둥','반원']);\n      const k = pick([3, 4]);\n      const items = shuffle([...polys.slice(0,k).map(x=>({n:x,ok:true})), ...others.slice(0,6-k).map(x=>({n:x,ok:false}))]);\n      const okMarks = items.map((x,i)=>x.ok?KOR_PLAIN[i]:null).filter(Boolean).join(', ');\n      const wrongs = [];\n      for (let t=0; t<10; t++) {\n        const sub = shuffle(KOR_PLAIN.slice(0,6)).slice(0, pick([2,3,4])).sort((a,b)=>KOR_PLAIN.indexOf(a)-KOR_PLAIN.indexOf(b)).join(', ');\n        if (sub !== okMarks && !wrongs.includes(sub)) wrongs.push(sub);\n      }\n      const mc = mcFrom(okMarks, wrongs.slice(0,4));\n      return {\n        stem: `다음 도형 중에서 다면체에 해당하는 것만을 빠짐없이 묶은 것을 고르시오.\\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join('　')}`,\n        ...mc,\n        solution: `다각형인 면으로만 둘러싸인 입체도형은 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}이므로 ${okMarks}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2710":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([4,5,6]);\n      const kind = pick(['prism','pyr','frustum']);\n      const p = polyProps(n, kind);\n      const fig = kind==='prism'?svgNGonPrism(n):(kind==='pyr'?svgNGonPyramid(n):svgNGonFrustum(n));\n      const c = kFaceName(p.f);\n      const mc = mcFrom(c, [kFaceName(p.f-1), kFaceName(p.f+1), kFaceName(p.f+2), kFaceName(p.f+3)]);\n      return {\n        stem: `다음 그림의 입체도형은 몇 면체인지 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `주어진 도형은 ${p.name}으로 면의 개수가 $${p.f}$개이므로 ${c}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2711":"return (function() {\n                         \nconst _p_res = (function() {\nconst targetF = pick([7, 8, 9]);\n      const pool = [\n        polyProps(targetF-2, 'prism'), polyProps(targetF-1, 'pyr'), polyProps(targetF-2, 'frustum'),\n        polyProps(targetF-3, 'frustum'), polyProps(targetF, 'prism'),\n        ...(targetF===8 ? [PLATONIC_DATA[2]] : [PLATONIC_DATA[3]])\n      ];\n      const items = shuffle(pool);\n      const a = items.filter(x=>x.f===targetF).length;\n      const b = items.filter(x=>x.lat==='사다리꼴').length;\n      const ans = 2 * a - b;\n      return {\n        stem: `다음 여섯 다면체 중 면의 개수가 $${targetF}$인 다면체의 개수를 $a$, 옆면이 직사각형이 아닌 사다리꼴인 다면체의 개수를 $b$라 할 때, $2a-b$의 값을 구하시오.\\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.name}`).join('　')}`,\n        answer: String(ans),\n        solution: `면이 $${targetF}$개인 다면체는 $${a}$개($a=${a}$), 옆면이 사다리꼴인 각뿔대는 $${b}$개($b=${b}$)이다.\\n따라서 $2a-b=2\\\\times${a}-${b}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2712":"return (function() {\n                         \nconst _p_res = (function() {\nconst rights = ['칠각뿔-삼각형', '오각기둥-직사각형', '육각뿔대-사다리꼴', '팔각기둥-직사각형'];\n      const wrong = pick(['육각뿔-사각형', '사각뿔대-삼각형', '오각기둥-정사각형', '칠각기둥-삼각형']);\n      const mc = mcFrom(wrong, rights);\n      return {\n        stem: `다면체와 옆면의 모양을 잘못 짝 지은 것을 고르시오.`,\n        ...mc,\n        solution: `각기둥의 옆면은 직사각형, 각뿔의 옆면은 삼각형, 각뿔대의 옆면은 사다리꼴이다.\\n따라서 옳지 않은 것은 '${wrong}'이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2713":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA);\n      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));\n      return {\n        stem: `각 면이 모두 합동인 ${p.shape}이고 각 꼭짓점에 모인 면의 수가 $${p.deg}$인 정다면체의 이름을 고르시오.`,\n        ...mc,\n        solution: `각 면이 ${p.shape}이고 한 꼭짓점에 면이 $${p.deg}$개 모이는 정다면체는 ${p.name}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2714":"return (function() {\n                         \nconst _p_res = (function() {\nconst revs = shuffle(['원뿔','구','원뿔대','원기둥','반구']);\n      const nonRevs = shuffle(['오각기둥','정팔면체','육각뿔','사각뿔대','정사면체']);\n      const k = pick([3, 4]);\n      const items = shuffle([...revs.slice(0,k).map(x=>({n:x,ok:true})), ...nonRevs.slice(0,6-k).map(x=>({n:x,ok:false}))]);\n      const okMarks = items.map((x,i)=>x.ok?KOR_PLAIN[i]:null).filter(Boolean).join(', ');\n      const wrongs = [];\n      for (let t=0; t<12; t++) {\n        const sub = shuffle(KOR_PLAIN.slice(0,6)).slice(0, pick([2,3,4])).sort((a,b)=>KOR_PLAIN.indexOf(a)-KOR_PLAIN.indexOf(b)).join(', ');\n        if (sub !== okMarks && !wrongs.includes(sub)) wrongs.push(sub);\n      }\n      const mc = mcFrom(okMarks, wrongs.slice(0,4));\n      return {\n        stem: `다음 입체도형 중에서 회전체를 빠짐없이 묶은 것을 고르시오.\\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join('　')}`,\n        ...mc,\n        solution: `회전체는 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}이므로 ${okMarks}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2715":"return (function() {\n                         \nconst _p_res = (function() {\nconst pairs = [\n        { s3: 'cone', p2: 'rt_tri', name: '원뿔' },\n        { s3: 'cyl', p2: 'rect', name: '원기둥' },\n        { s3: 'frustum', p2: 'trap', name: '원뿔대' },\n        { s3: 'sphere', p2: 'semi', name: '구' },\n        { s3: 'cyl_cone', p2: 'tri_rect', name: '원기둥과 원뿔' }\n      ];\n      const target = pick(pairs);\n      const all5 = shuffle(pairs);\n      const ansIdx = all5.indexOf(target);\n      const fig = svgPanelRow([svg3DRev(target.s3), svgPanelRow(all5.map(x=>svgRev2D(x.p2)), CIRCLED, {cellW:110, cellH:120})], ['[입체도형]', ''], {cols:1, cellW:560, cellH:145});\n      return {\n        stem: `다음 그림의 입체도형은 평면도형을 한 바퀴 회전시켜 만든 것이다. 각 보기에 표시된 직선을 회전축으로 할 때, 이 입체도형이 만들어지는 평면도형을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `주어진 입체도형은 ${target.name}이므로 이를 만드는 평면도형은 ${CIRCLED[ansIdx]}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2716":"return (function() {\n                         \nconst _p_res = (function() {\nconst pairs = [\n        { p2: 'trap', s3: 'frustum', name: '원뿔대' },\n        { p2: 'rt_tri', s3: 'cone', name: '원뿔' },\n        { p2: 'rect', s3: 'cyl', name: '원기둥' },\n        { p2: 'semi', s3: 'sphere', name: '구' },\n        { p2: 'tri_rect', s3: 'cyl_cone', name: '원기둥과 원뿔' }\n      ];\n      const target = pick(pairs);\n      const all5 = shuffle(pairs);\n      const ansIdx = all5.indexOf(target);\n      const fig = svgPanelRow([svgRev2D(target.p2), svgPanelRow(all5.map(x=>svg3DRev(x.s3)), CIRCLED, {cellW:115, cellH:120})], ['[평면도형]', ''], {cols:1, cellW:580, cellH:145});\n      return {\n        stem: `다음 그림의 평면도형을 직선 $l$을 축으로 한 바퀴 회전시킬 때 생기는 입체도형을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `평면도형을 직선 $l$을 축으로 회전시키면 ${target.name} 모양인 ${CIRCLED[ansIdx]}이 생긴다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2717":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([4, 5, 6]);\n      const hPyr = pick([6, 9, 12]);\n      const nTimes = randInt(3, 6);\n      const hPrism = (hPyr / 3) * nTimes;\n      const s1 = svgNGonPyramid(4, {baseLbl:`${a} cm`, hLbl:`${hPyr} cm`, W:165, H:155});\n      const s2 = svgRectPrism(`${a} cm`, `${a} cm`, `${hPrism} cm`, {W:175, H:155, bw:65, bd:34, bh:74, cx:45, cy:125});\n      const fig = svgPanelRow([s1, s2], ['사각뿔 그릇', '사각기둥 그릇'], {cellW:180, cellH:170});\n      return {\n        stem: `다음 그림과 같은 사각뿔 모양의 그릇에 물을 가득 채운 후 사각기둥 모양의 그릇을 가득 채우려고 한다. 물을 몇 번 부어야 하는지 구하시오.`,\n        figure: fig,\n        answer: String(nTimes),\n        solution: `사각뿔의 부피는 $\\\\dfrac{1}{3}\\\\times${a}^2\\\\times${hPyr}=${a*a*hPyr/3}\\\\,\\\\mathrm{cm}^3$, 사각기둥의 부피는 $${a}^2\\\\times${hPrism}=${a*a*hPrism}\\\\,\\\\mathrm{cm}^3$이다.\\n따라서 $${a*a*hPrism}\\\\div${a*a*hPyr/3}=${nTimes}$번 부어야 한다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2718":"return (function() {\n                         \nconst _p_res = (function() {\nconst targetF = pick([6, 7, 8]);\n      const allPool = [\n        polyProps(4,'prism'), polyProps(5,'pyr'), polyProps(4,'frustum'),\n        polyProps(5,'prism'), polyProps(6,'pyr'), polyProps(5,'frustum'),\n        polyProps(6,'prism'), polyProps(7,'pyr'), polyProps(6,'frustum'),\n        polyProps(3,'frustum'), polyProps(3,'prism')\n      ];\n      const goods = shuffle(allPool.filter(x=>x.f===targetF)).slice(0, 2);\n      const bads = shuffle(allPool.filter(x=>x.f!==targetF)).slice(0, 4);\n      const items = shuffle([...goods, ...bads]);\n      const okMarks = items.map((x,i)=>x.f===targetF?KOR_PLAIN[i]:null).filter(Boolean).join(', ');\n      const wrongs = [];\n      for (let t=0; t<15; t++) {\n        const sub = shuffle(KOR_PLAIN.slice(0,6)).slice(0, pick([2,3])).sort((a,b)=>KOR_PLAIN.indexOf(a)-KOR_PLAIN.indexOf(b)).join(', ');\n        if (sub !== okMarks && !wrongs.includes(sub)) wrongs.push(sub);\n      }\n      const mc = mcFrom(okMarks, wrongs.slice(0,4));\n      return {\n        stem: `다음 도형 중 ${kFaceName(targetF)}인 것만으로 묶인 것을 고르시오.\\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.name}`).join('　')}`,\n        ...mc,\n        solution: `${kFaceName(targetF)}는 면의 개수가 $${targetF}$개인 다면체이므로 ${goods.map(x=>x.name).join(', ')}, 즉 ${okMarks}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2719":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([4,5,6,7,8]);\n      const p = polyProps(n, 'pyr');\n      const wrongs = [kPolyName(n-1,'pyr'), kPolyName(n+1,'pyr'), kPolyName(n,'prism'), kPolyName(n-1,'frustum')];\n      const mc = mcFrom(p.name, wrongs);\n      return {\n        stem: `어떤 다면체는 밑면이 하나이고 옆면의 모양이 모두 삼각형이며, 면의 수가 $${p.f}$개이다. 이 다면체의 이름을 고르시오.`,\n        ...mc,\n        solution: `밑면이 $1$개이고 옆면이 삼각형이면 각뿔이다.\\n면의 수가 $${p.f}$개이므로 밑면은 $${n}$각형이고, 이름은 ${p.name}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2720":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA);\n      const ans = p.f + p.v - p.deg;\n      const mc = numChoices(ans, [-3,-2,-1,1,2,3]);\n      return {\n        stem: `${p.name}의 면의 수를 $a$, 꼭짓점의 수를 $b$, 한 꼭짓점에 모이는 면의 수를 $c$라 할 때, $a+b-c$의 값을 고르시오.`,\n        ...mc,\n        solution: `${p.name}은 $a=${p.f}$, $b=${p.v}$, $c=${p.deg}$이므로 $a+b-c=${p.f}+${p.v}-${p.deg}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2721":"return (function() {\n                         \nconst _p_res = (function() {\nconst trues = [\n        '원기둥을 축을 포함하는 평면으로 자르면 직사각형이다.',\n        '구의 회전축은 무수히 많다.',\n        '원뿔을 축에 수직인 평면으로 자르면 원이 생긴다.',\n        '회전체를 축에 수직인 평면으로 자르면 단면의 경계는 원이다.'\n      ];\n      const badPool = [\n        ['구를 중심을 지나는 평면으로 자르면 항상 반원이다.', '구를 중심을 지나는 평면으로 자르면 단면은 반원이 아니라 원이다.'],\n        ['원뿔대를 축을 포함하는 평면으로 자르면 직사각형이다.', '원뿔대를 축을 포함하는 평면으로 자르면 단면은 등변사다리꼴이다.'],\n        ['원뿔의 회전축은 무수히 많다.', '원뿔의 회전축은 꼭짓점과 밑면의 중심을 지나는 직선 $1$개뿐이다.']\n      ];\n      const [bad, reason] = pick(badPool);\n      const mc = mcFrom(bad, trues);\n      return {\n        stem: `다음 중 회전체에 대한 설명으로 옳지 않은 것을 고르시오.`,\n        ...mc,\n        solution: `${reason}\\n따라서 옳지 않은 것은 '${bad}'이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2722":"return (function() {\n                         \nconst _p_res = (function() {\nconst fig = svgWrap(210, 145,\n        `<polygon points=\"55,40 120,40 155,110 55,110\" fill=\"#e2e8f0\" stroke=\"#1e293b\" stroke-width=\"1.6\"/>` +\n        `<polyline points=\"55,48 63,48 63,40\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>` +\n        `<polyline points=\"55,102 63,102 63,110\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>` +\n        svgText(46,38,'A',{italic:true}) + svgText(46,116,'B',{italic:true}) + svgText(162,116,'C',{italic:true}) + svgText(128,38,'D',{italic:true})\n      );\n      const mc = mcFrom('$AB$', ['$BC$', '$CD$', '$DA$', '어느 변을 회전축으로 해도 원뿔대가 되지 않는다']);\n      return {\n        stem: `다음 그림에서 사다리꼴 $ABCD$를 한 바퀴 돌려 원뿔대를 만들 때, 회전축으로 알맞은 변을 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `사다리꼴 $ABCD$에서 $AD \\\\parallel BC$이고 변 $AB$가 두 평행한 변에 수직이므로 변 $AB$를 회전축으로 돌리면 원뿔대가 생긴다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2723":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA);\n      const ans = p.f + p.e + p.deg;\n      const mc = numChoices(ans, [-4,-2,-1,2,4,5]);\n      return {\n        stem: `${p.name}에서 면의 개수를 $a$, 모서리의 개수를 $b$, 한 꼭짓점에 모인 면의 개수를 $c$라 할 때, $a+b+c$의 값을 고르시오.`,\n        ...mc,\n        solution: `${p.name}에서 $a=${p.f}$, $b=${p.e}$, $c=${p.deg}$이므로 $a+b+c=${p.f}+${p.e}+${p.deg}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2724":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = pick([2, 3, 4]), r2 = r1 * 2;\n      const h2 = randInt(3, 6);\n      const h1 = h2 * 4;\n      const s1 = svgCylinder(`${r1} cm`, `${h1} cm`, {W:150, H:155, rx:32, ry:10});\n      const s2 = svgCylinder(`${r2} cm`, `x cm`, {W:170, H:155, rx:46, ry:13});\n      const fig = svgPanelRow([s1, s2], ['(가)', '(나)'], {cellW:175, cellH:170});\n      return {\n        stem: `다음 그림에서 원기둥 모양의 음료수 캔 (가)에 가득 담긴 음료수를 원기둥 모양의 컵 (나)에 모두 부었다. (가)의 반지름은 $${r1}\\\\,\\\\mathrm{cm}$, 높이는 $${h1}\\\\,\\\\mathrm{cm}$이고 (나)의 반지름은 $${r2}\\\\,\\\\mathrm{cm}$일 때, (나)에 담긴 음료수의 높이를 구하시오.`,\n        figure: fig,\n        answer: String(h2),\n        solution: `부피가 같으므로 $\\\\pi\\\\times${r1}^2\\\\times${h1}=\\\\pi\\\\times${r2}^2\\\\times h$이다.\\n$${r1*r1*h1}=${r2*r2}h$이므로 높이는 $h=${h2}\\\\,\\\\mathrm{cm}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2725":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = pick([2, 3, 4]), r2 = r1 * 2;\n      const h = pick([9, 12, 15]);\n      const ans = 12;                                                \n      const s1 = svgCone(`${r1} cm`, `${h} cm`, '', {inverted:true, W:155, H:155});\n      const s2 = svgCylinder(`${r2} cm`, `${h} cm`, {W:170, H:155, rx:44, ry:12});\n      const fig = svgPanelRow([s1, s2], ['원뿔 그릇', '원기둥 그릇'], {cellW:180, cellH:170});\n      return {\n        stem: `다음 그림에서 밑면의 반지름이 $${r1}\\\\,\\\\mathrm{cm}$이고 높이가 $${h}\\\\,\\\\mathrm{cm}$인 원뿔 모양의 그릇에 물을 가득 채운 후, 밑면의 반지름이 $${r2}\\\\,\\\\mathrm{cm}$이고 높이가 $${h}\\\\,\\\\mathrm{cm}$인 원기둥 모양의 그릇에 물을 부어 가득 채우려고 한다. 몇 번 부어야 하는지 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `원뿔의 부피는 $\\\\dfrac{1}{3}\\\\pi\\\\times${r1}^2\\\\times${h}=${r1*r1*h/3}\\\\pi$, 원기둥의 부피는 $\\\\pi\\\\times${r2}^2\\\\times${h}=${r2*r2*h}\\\\pi$이다.\\n따라서 $${r2*r2*h}\\\\pi\\\\div${r1*r1*h/3}\\\\pi=${ans}$번 부어야 한다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2726":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([5,6,7]);\n      const kind = pick(['prism','pyr','frustum']);\n      const p = polyProps(n, kind);\n      const fig = kind==='prism'?svgNGonPrism(n):(kind==='pyr'?svgNGonPyramid(n):svgNGonFrustum(n));\n      const c = kFaceName(p.f);\n      const mc = mcFrom(c, [kFaceName(p.f-1), kFaceName(p.f+1), kFaceName(p.f+2), kFaceName(p.f-2)]);\n      return {\n        stem: `다음 다면체는 몇 면체인지 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `주어진 도형은 ${p.name}이므로 면이 $${p.f}$개인 ${c}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2727":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([3,4,5,6]);\n      const c = kPolyName(n, 'pyr');\n      const w = ['직육면체', kPolyName(n+2,'prism'), kPolyName(n+1,'frustum'), kPolyName(n,'frustum')];\n      const mc = mcFrom(c, w);\n      return {\n        stem: `다음 입체도형 중 꼭짓점의 개수와 면의 개수가 같은 것을 고르시오.`,\n        ...mc,\n        solution: `각뿔은 밑면이 $n$각형일 때 꼭짓점과 면의 개수가 모두 $n+1$개로 서로 같다.\\n따라서 정답은 ${c}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2728":"return (function() {\n                         \nconst _p_res = (function() {\nconst q = pick([\n        { ask: '꼭짓점의 개수가 가장 많은', ans: '정십이면체' },\n        { ask: '면의 개수가 가장 많은', ans: '정이십면체' },\n        { ask: '모서리의 개수가 가장 적은', ans: '정사면체' },\n        { ask: '한 꼭짓점에 모이는 면의 개수가 가장 많은', ans: '정이십면체' }\n      ]);\n      const mc = mcFrom(q.ans, PLATONIC_DATA.filter(x=>x.name!==q.ans).map(x=>x.name));\n      return {\n        stem: `다음 정다면체 중 ${q.ask} 것을 고르시오.`,\n        ...mc,\n        solution: `다섯 정다면체의 면·꼭짓점·모서리 수를 비교하면 ${q.ask} 정다면체는 ${q.ans}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2729":"return (function() {\n                         \nconst _p_res = (function() {\nconst list = shuffle(PLATONIC_DATA);\n      const okMarks = list.map((x,i)=>x.shape==='정삼각형'?KOR_PLAIN[i]:null).filter(Boolean).join(', ');\n      const wrongs = [];\n      for (let t=0; t<15; t++) {\n        const sub = shuffle(KOR_PLAIN.slice(0,5)).slice(0, pick([2,3])).sort((a,b)=>KOR_PLAIN.indexOf(a)-KOR_PLAIN.indexOf(b)).join(', ');\n        if (sub !== okMarks && !wrongs.includes(sub)) wrongs.push(sub);\n      }\n      const mc = mcFrom(okMarks, wrongs.slice(0,4));\n      return {\n        stem: `다음 정다면체 중 정삼각형으로 이루어진 것을 모두 고르시오.\\n${list.map((x,i)=>`${KOR_MARKS[i]} ${x.name}`).join('　')}`,\n        ...mc,\n        solution: `각 면이 정삼각형인 정다면체는 정사면체, 정팔면체, 정이십면체이므로 ${okMarks}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2730":"return (function() {\n                         \nconst _p_res = (function() {\nconst revs = shuffle(['원뿔','원뿔대','구','원기둥','반구']);\n      const nonRevs = shuffle(['삼각뿔','정팔면체','사각기둥','육각뿔대']);\n      const items = shuffle([...revs.slice(0,3).map(x=>({n:x,ok:true})), ...nonRevs.slice(0,3).map(x=>({n:x,ok:false}))]);\n      const okMarks = items.map((x,i)=>x.ok?KOR_PLAIN[i]:null).filter(Boolean).join(', ');\n      const wrongs = [];\n      for (let t=0; t<15; t++) {\n        const sub = shuffle(KOR_PLAIN.slice(0,6)).slice(0, pick([2,3])).sort((a,b)=>KOR_PLAIN.indexOf(a)-KOR_PLAIN.indexOf(b)).join(', ');\n        if (sub !== okMarks && !wrongs.includes(sub)) wrongs.push(sub);\n      }\n      const mc = mcFrom(okMarks, wrongs.slice(0,4));\n      return {\n        stem: `다음 중 회전체를 모두 고르시오.\\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join('　')}`,\n        ...mc,\n        solution: `회전체는 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}이므로 ${okMarks}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2731":"return (function() {\n                         \nconst _p_res = (function() {\nconst mc = mcFrom('원기둥', ['원뿔', '원뿔대', '반구', '구']);\n      return {\n        stem: `다음 중 회전축에 수직인 평면으로 자른 면이 항상 합동이 되는 회전체를 고르시오.`,\n        ...mc,\n        solution: `원기둥을 회전축에 수직인 평면으로 자르면 항상 밑면과 합동인 원이 나온다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2732":"return (function() {\n                         \nconst _p_res = (function() {\nconst cases = [\n        { net: 'cone_frustum', c: '원뿔대-사다리꼴', w: ['원뿔대-원','원뿔-원','원기둥-원','원뿔-이등변삼각형'], desc: '부채꼴의 일부와 크기가 다른 두 원이므로 원뿔대이고, 축을 포함하는 단면은 사다리꼴' },\n        { net: 'cone', c: '원뿔-이등변삼각형', w: ['원뿔-원','원뿔대-사다리꼴','원기둥-직사각형','원뿔대-원'], desc: '부채꼴과 한 원이므로 원뿔이고, 축을 포함하는 단면은 이등변삼각형' },\n        { net: 'cyl', c: '원기둥-직사각형', w: ['원기둥-원','원뿔-이등변삼각형','원뿔대-사다리꼴','구-원'], desc: '직사각형과 합동인 두 원이므로 원기둥이고, 축을 포함하는 단면은 직사각형' }\n      ];\n      const cs = pick(cases);\n      const fig = svgSolidNet(cs.net);\n      const mc = mcFrom(cs.c, cs.w);\n      return {\n        stem: `다음 그림과 같은 전개도로 만든 입체도형의 이름과 이 입체도형을 회전축을 포함하는 평면으로 자를 때 생기는 단면의 모양을 짝지은 것으로 옳은 것을 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `전개도는 ${cs.desc}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2733":"return (function() {\n                         \nconst _p_res = (function() {\nconst valids = ['circle', 'ellipse', 'tri', 'parabola'];\n      const bad = 'rect';\n      const all5 = shuffle([...valids, bad]);\n      const ansIdx = all5.indexOf(bad);\n      const fig = svgPanelRow([svgCone('','','',{W:130,H:115}), svgPanelRow(all5.map(k=>svgShape2D(k)), CIRCLED, {cellW:105, cellH:105})], ['[원뿔]', ''], {cols:1, cellW:540, cellH:130});\n      return {\n        stem: `다음 그림과 같은 원뿔을 한 평면으로 자를 때 생기는 단면의 모양이 될 수 없는 것을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `원뿔을 평면으로 잘랐을 때 원, 타원, 이등변삼각형, 포물선은 생길 수 있으나 직사각형(${CIRCLED[ansIdx]})은 생길 수 없다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2735":"return (function() {\n                         \nconst _p_res = (function() {\nconst same4 = ['사각기둥','사각뿔대','오각뿔','정육면체'];\n      const diff = pick(['오각기둥','육각뿔','삼각기둥','칠각뿔']);\n      const mc = mcFrom(diff, same4);\n      return {\n        stem: `다음 다면체 중 육면체가 아닌 것을 고르시오.`,\n        ...mc,\n        solution: `사각기둥, 사각뿔대, 오각뿔, 정육면체는 모두 면이 $6$개이지만 ${diff}는 면이 $6$개가 아니다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2736":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([10, 12, 13, 14, 15]);\n      const e = 2 * n;\n      const c = (K_NUM_FACE[n] || n) + '각형';\n      const w = [n-2, n-1, n+1, n+2].map(k=>(K_NUM_FACE[k]||k)+'각형');\n      const mc = mcFrom(c, w);\n      return {\n        stem: `모서리의 개수가 $${e}$개인 각뿔의 밑면은 몇 각형인지 고르시오.`,\n        ...mc,\n        solution: `밑면이 $n$각형인 각뿔의 모서리는 $2n$개이므로 $2n=${e}$에서 $n=${n}$이다.\\n따라서 밑면은 ${c}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2737":"return (function() {\n                         \nconst _p_res = (function() {\nconst trues = [\n        '정다면체는 모두 다섯 가지이다.',\n        '모든 모서리의 길이는 같다.',\n        '각 꼭짓점에 모인 면의 개수는 같다.',\n        '각 면은 정다각형이다.'\n      ];\n      const bad = pick([\n        '정삼각형으로 이루어진 정다면체는 $2$가지이다.',\n        '정오각형으로 이루어진 정다면체는 $2$가지이다.',\n        '정육각형으로 이루어진 정다면체가 있다.'\n      ]);\n      const mc = mcFrom(bad, trues);\n      return {\n        stem: `다음 중 정다면체에 대한 설명으로 옳지 않은 것을 고르시오.`,\n        ...mc,\n        solution: `정삼각형으로 이루어진 정다면체는 정사면체·정팔면체·정이십면체의 $3$가지이고, 정오각형은 정십이면체 $1$가지뿐이다.\\n따라서 옳지 않은 것은 '${bad}'이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2738":"return (function() {\n                         \nconst _p_res = (function() {\nconst valids = shuffle([0,1,2,3]);\n      const badIdx = randInt(0,4);\n      let vi = 0;\n      const svgs = [];\n      for (let i=0; i<5; i++) {\n        if (i === badIdx) svgs.push(svgCubeNet('bad'));\n        else svgs.push(svgCubeNet(valids[vi++]));\n      }\n      const fig = svgPanelRow(svgs, CIRCLED, {cellW:125, cellH:115});\n      return {\n        stem: `다음 그림에서 정육면체의 전개도가 될 수 없는 것을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[badIdx],\n        solution: `${CIRCLED[badIdx]}는 정사각형 $4$개가 $2\\\\times2$ 모양으로 모여 있어 접으면 면이 겹치므로 정육면체의 전개도가 될 수 없다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2739":"return (function() {\n                         \nconst _p_res = (function() {\nconst rights = ['원기둥-직사각형', '구-원', '원뿔대-등변사다리꼴', '원뿔-이등변삼각형'];\n      const wrongPool = [\n        ['반구-원', '반구를 회전축을 포함하는 평면으로 자르면 단면은 반원이다.'],\n        ['원기둥-삼각형', '원기둥을 회전축을 포함하는 평면으로 자르면 단면은 직사각형이다.'],\n        ['원뿔-직각삼각형', '원뿔을 회전축을 포함하는 평면으로 자르면 단면은 이등변삼각형이다.'],\n        ['원뿔대-직사각형', '원뿔대를 회전축을 포함하는 평면으로 자르면 단면은 등변사다리꼴이다.']\n      ];\n      const [wrong, reason] = pick(wrongPool);\n      const mc = mcFrom(wrong, rights);\n      return {\n        stem: `다음 중 회전체를 회전축을 포함하는 평면으로 자른 단면의 모양이 바르게 연결되지 않은 것을 고르시오.`,\n        ...mc,\n        solution: `${reason}\\n따라서 옳지 않은 것은 '${wrong}'이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2740":"return (function() {\n                         \nconst _p_res = (function() {\nconst W=340, H=160;\n                                                                                      \n      const cuts = [\n        { ok: true, desc: '회전축을 포함하는 평면', line: (cx)=>`<line x1=\"${cx}\" y1=\"18\" x2=\"${cx}\" y2=\"122\" stroke=\"#dc2626\" stroke-width=\"2\"/>` },\n        { ok: false, desc: '밑면에 평행한 평면', line: (cx)=>`<line x1=\"${cx-44}\" y1=\"70\" x2=\"${cx+44}\" y2=\"70\" stroke=\"#dc2626\" stroke-width=\"2\"/>` },\n        { ok: false, desc: '비스듬히 자른 평면', line: (cx)=>`<line x1=\"${cx-40}\" y1=\"50\" x2=\"${cx+42}\" y2=\"92\" stroke=\"#dc2626\" stroke-width=\"2\"/>` },\n        { ok: false, desc: '모선과 만나는 비스듬한 평면', line: (cx)=>`<line x1=\"${cx-30}\" y1=\"95\" x2=\"${cx+36}\" y2=\"44\" stroke=\"#dc2626\" stroke-width=\"2\"/>` },\n        { ok: false, desc: '윗면 부근을 비스듬히 자른 평면', line: (cx)=>`<line x1=\"${cx-24}\" y1=\"36\" x2=\"${cx+32}\" y2=\"62\" stroke=\"#dc2626\" stroke-width=\"2\"/>` }\n      ];\n      const all5 = shuffle(cuts);\n      const ansIdx = all5.findIndex(x=>x.ok);\n      const svgs = all5.map(c => {\n        const base = svgConeFrustum('','','','',{W:130, H:130});\n        return base.replace('</svg>', c.line(65) + '</svg>');\n      });\n      const fig = svgPanelRow([svgShape2D('trap'), svgPanelRow(svgs, CIRCLED, {cellW:115, cellH:125})], ['[단면]', ''], {cols:1, cellW:580, cellH:140});\n      return {\n        stem: `다음 그림과 같은 원뿔대를 잘라 사다리꼴 모양의 단면이 나오게 하려고 한다. 어느 방향으로 잘라야 하는지 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `원뿔대를 잘라 등변사다리꼴 모양의 단면을 얻으려면 회전축을 포함하는 평면으로 잘라야 하므로 ${CIRCLED[ansIdx]}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2741":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(4, 12);\n      const h = randInt(6, 15);\n      const fig = svgSolidNet('cyl', {rLbl:'r cm', wLbl:`${2*r}π cm`, hLbl:`${h} cm`});\n      return {\n        stem: `다음 그림과 같은 전개도로 만들어지는 원기둥에서 밑면인 원의 반지름의 길이를 구하시오.`,\n        figure: fig,\n        answer: String(r),\n        solution: `옆면 직사각형의 가로 길이는 밑면의 둘레와 같으므로 $2\\\\pi r=${2*r}\\\\pi$에서 $r=${r}\\\\,\\\\mathrm{cm}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2742":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([5,6,7,8]);\n      const c = `${kPolyName(n,'frustum')}－사다리꼴`;\n      const w = [\n        `${kPolyName(3,'prism')}－사다리꼴`,\n        `${kPolyName(4,'pyr')}－직사각형`,\n        `${kPolyName(4,'frustum')}－삼각형`,\n        `${kPolyName(5,'pyr')}－오각형`\n      ];\n      const mc = mcFrom(c, w);\n      return {\n        stem: `다음 중 다면체와 그 옆면의 모양을 바르게 짝 지은 것을 고르시오.`,\n        ...mc,\n        solution: `각뿔대의 옆면은 모두 사다리꼴이므로 '${c}'이 옳다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2743":"return (function() {\n                         \nconst _p_res = (function() {\nconst n1 = pick([5,6]), n2 = pick([3,4]), n3 = pick([7,8]);\n      const stmts = shuffle([\n        { t: `${kPolyName(n1,'prism')}은 ${kFaceName(n1+2)}이다.`, ok: true },\n        { t: `${kPolyName(n2,'prism')}의 면의 개수는 $${n2+2}$개이다.`, ok: true },\n        { t: `${kPolyName(n3,'frustum')}의 모서리의 개수는 $${3*n3}$개이다.`, ok: true },\n        { t: `${kPolyName(n2+1,'pyr')}의 옆면의 모양은 사각형이다.`, ok: false },\n        { t: `${kPolyName(n3,'pyr')}의 꼭짓점의 개수는 $${2*n3}$개이다.`, ok: false }\n      ]);\n      const k = randInt(2, 3);\n                                                               \n      const trues = stmts.filter(x=>x.ok);\n      const falses = stmts.filter(x=>!x.ok);\n      const chosen = shuffle([...trues.slice(0, k), ...falses.slice(0, 5-k)]);\n      if (chosen.length < 5) {\n        chosen.push({ t: '오각뿔대의 옆면은 삼각형이다.', ok: false });\n      }\n      const list5 = chosen.slice(0,5);\n      const ans = list5.filter(x=>x.ok).length;\n      return {\n        stem: `다면체에 대한 다음 설명 중 옳은 것은 모두 몇 개인지 구하시오.\\n${list5.map((x,i)=>`${CIRCLED[i]} ${x.t}`).join(' ')}`,\n        answer: String(ans),\n        solution: `각기둥의 면은 $n+2$개, 각뿔대의 모서리는 $3n$개이고 각뿔의 옆면은 삼각형, 꼭짓점은 $n+1$개이다.\\n따라서 옳은 설명은 $${ans}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2744":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA);\n      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));\n      return {\n        stem: `모든 면이 합동인 ${p.shape}이고 한 꼭짓점에 모인 면의 개수가 $${p.deg}$개인 정다면체의 이름을 고르시오.`,\n        ...mc,\n        solution: `모든 면이 ${p.shape}이고 한 꼭짓점에 $${p.deg}$개의 면이 모이는 정다면체는 ${p.name}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2745":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA.filter(x=>x.net==='octa'||x.net==='dodeca'||x.net==='icosa'));\n      const fig = svgPlatonicNet(p.net);\n      const ans = p.v + p.f;\n      return {\n        stem: `다음 그림에서 전개도로 만들어지는 정다면체의 꼭짓점의 개수를 $a$개, 면의 개수를 $b$개라 할 때, $a+b$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `전개도를 접으면 ${p.name}가 되므로 꼭짓점은 $a=${p.v}$개, 면은 $b=${p.f}$개이다.\\n따라서 $a+b=${p.v}+${p.f}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2746":"return (function() {\n                         \nconst _p_res = (function() {\nconst ang = pick([90, 120, 180, 240]);\n      const r = randInt(2, 6);\n      const l = (r * 360) / ang;\n      const fig = svgSolidNet('cone', {lLbl:`${l} cm`, angLbl:`${ang}°`, rLbl:'r cm'});\n      return {\n        stem: `다음 그림에서 전개도로 만들어지는 원뿔의 밑면인 원의 반지름의 길이를 구하시오.`,\n        figure: fig,\n        answer: String(r),\n        solution: `부채꼴의 호의 길이가 밑면의 둘레와 같으므로 $2\\\\pi\\\\times${l}\\\\times\\\\dfrac{${ang}}{360}=2\\\\pi r$이다.\\n따라서 $r=${l}\\\\times\\\\dfrac{${ang}}{360}=${r}\\\\,\\\\mathrm{cm}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2747":"return (function() {\n                         \nconst _p_res = (function() {\nconst fig = svgRev2D('trap', {topLbl:'A', botLbl:'B'});\n      const trues = [\n        '회전하여 생긴 입체도형은 원뿔대이다.',\n        '회전축을 포함하는 평면으로 자른 단면은 등변사다리꼴이다.',\n        '회전축을 포함하는 평면으로 자른 단면은 모두 합동이다.',\n        '회전축에 수직인 평면으로 자른 단면의 경계는 원이다.'\n      ];\n      const bad = '회전축에 수직인 평면으로 자른 단면은 모두 합동이다.';\n      const mc = mcFrom(bad, trues);\n      return {\n        stem: `다음 그림에서 사다리꼴을 직선 $l$을 회전축으로 하여 $2$회전 시킬 때 생기는 입체도형에 대한 설명으로 옳지 않은 것을 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `생기는 입체도형은 원뿔대이며, 회전축에 수직인 단면은 자르는 위치에 따라 반지름이 달라지므로 합동이 아니다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2748":"return (function() {\n                         \nconst _p_res = (function() {\nconst rSmall = pick([2, 3]);\n      const ratio = pick([2, 3, 4, 5]);\n      const rBig = rSmall * ratio;\n      const ans = ratio * ratio * ratio;\n      const fig = svgPanelRow([svgSphere(`${rBig} cm`, {W:150,H:140,rPx:44}), svgSphere(`${rSmall} cm`, {W:130,H:140,rPx:24})], ['큰 쇠구슬','작은 쇠구슬'], {cellW:160, cellH:155});\n      return {\n        stem: `다음 그림에서 반지름의 길이가 $${rBig}\\\\,\\\\mathrm{cm}$인 쇠구슬을 녹여 반지름의 길이가 $${rSmall}\\\\,\\\\mathrm{cm}$인 쇠구슬을 만들려고 할 때, 만들 수 있는 쇠구슬의 개수를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `반지름의 비가 $${rBig}:${rSmall}=${ratio}:1$이므로 부피의 비는 $${ratio}^3:1^3=${ans}:1$이다.\\n따라서 작은 쇠구슬을 $${ans}$개 만들 수 있다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2749":"return (function() {\n                         \nconst _p_res = (function() {\nconst same4 = ['사각기둥','오각뿔','사각뿔대','정육면체'];\n      const diff = pick(['칠각뿔','오각기둥','육각뿔','삼각기둥']);\n      const mc = mcFrom(diff, same4);\n      return {\n        stem: `다음 중 육면체가 아닌 것을 고르시오.`,\n        ...mc,\n        solution: `사각기둥, 오각뿔, 사각뿔대, 정육면체는 모두 $6$면체이지만 ${diff}는 $6$면체가 아니다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2750":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([6, 7, 8, 9]);\n      const p = polyProps(n, 'frustum');\n      const mc = mcFrom(p.name, [kPolyName(n-1,'prism'), kPolyName(n,'prism'), kPolyName(n-1,'pyr'), kPolyName(n,'pyr')]);\n      return {\n        stem: `다음 조건을 모두 만족하는 다면체를 고르시오.\\n㈎ ${kFaceName(p.f)}이다. ㈏ 옆면은 사다리꼴이다. ㈐ 두 밑면은 서로 평행하다.`,\n        ...mc,\n        solution: `옆면이 사다리꼴이고 두 밑면이 평행한 것은 각뿔대이며, 면이 $${p.f}$개이므로 밑면은 $${n}$각형인 ${p.name}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2751":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([5,6,7]);\n      const c = `${kPolyName(n,'prism')}-직사각형`;\n      const w = [`${kPolyName(3,'prism')}-직각삼각형`, `${kPolyName(4,'pyr')}-사다리꼴`, `${kPolyName(3,'frustum')}-삼각형`, `${kPolyName(5,'pyr')}-사다리꼴`];\n      const mc = mcFrom(c, w);\n      return {\n        stem: `다음 중 다면체와 그 옆면의 모양을 바르게 연결한 것을 고르시오.`,\n        ...mc,\n        solution: `각기둥의 옆면은 직사각형이므로 '${c}'이 옳다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2752":"return (function() {\n                         \nconst _p_res = (function() {\nconst trues = [\n        '정다면체의 종류는 $5$가지이다.',\n        '정사면체의 각 면은 정삼각형이다.',\n        '한 꼭짓점에 모이는 면의 개수는 모두 같다.',\n        '각 면은 서로 합동인 정다각형이다.'\n      ];\n      const bad = '한 꼭짓점에 모이는 면의 개수는 $2$개 또는 $4$개이다.';\n      const mc = mcFrom(bad, trues);\n      return {\n        stem: `다음 중 정다면체에 대한 설명으로 옳지 않은 것을 고르시오.`,\n        ...mc,\n        solution: `입체도형의 한 꼭짓점에는 최소 $3$개 이상의 면이 모여야 하며, 정다면체는 $3$개, $4$개 또는 $5$개의 면이 모인다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2753":"return (function() {\n                         \nconst _p_res = (function() {\nconst revs = shuffle(['원기둥','구','원뿔','원뿔대','반구']);\n      const others = shuffle(['삼각뿔','직사각형','오각기둥','사각뿔','정팔면체']);\n      const k = randInt(2, 4);\n      const items = shuffle([...revs.slice(0,k).map(x=>({n:x,ok:true})), ...others.slice(0,7-k).map(x=>({n:x,ok:false}))]);\n      return {\n        stem: `다음 도형 중 회전체인 것의 개수를 구하시오.\\n${items.map((x,i)=>`${KOR_PLAIN[i]} ${x.n}`).join(' ')}`,\n        answer: String(k),\n        solution: `회전체는 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}으로 모두 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2754":"return (function() {\n                         \nconst _p_res = (function() {\nconst rights = ['구-원', '반구-반원', '원뿔-이등변삼각형', '원뿔대-등변사다리꼴'];\n      const wrong = '원기둥-정사각형';\n      const mc = mcFrom(wrong, rights);\n      return {\n        stem: `다음 중 회전체와 그 회전체의 축을 포함하는 평면으로 자른 단면의 모양을 바르게 연결하지 않은 것을 고르시오.`,\n        ...mc,\n        solution: `원기둥을 회전축을 포함하는 평면으로 자른 단면은 직사각형이지 항상 정사각형인 것은 아니다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2755":"return (function() {\n                         \nconst _p_res = (function() {\nconst trues = [\n        '회전축에 수직인 평면으로 자른 단면의 경계는 원이다.',\n        '회전축을 포함하는 평면으로 자른 원기둥 단면은 서로 합동이다.',\n        '원뿔대를 축을 포함하는 평면으로 자른 단면은 사다리꼴이다.',\n        '원기둥을 축을 포함하는 평면으로 자르면 직사각형이 생긴다.'\n      ];\n      const bad = '구는 어떤 방향으로 잘라도 단면의 크기가 같다.';\n      const mc = mcFrom(bad, trues);\n      return {\n        stem: `다음 중 회전체에 대한 설명으로 옳지 않은 것을 고르시오.`,\n        ...mc,\n        solution: `구를 평면으로 자른 단면은 항상 원이지만 구의 중심에서 멀어질수록 원의 크기가 작아지므로 크기가 항상 같지는 않다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2756":"return (function() {\n                         \nconst _p_res = (function() {\nconst pairs = [\n        { s3: 'cyl', p2: 'rect', name: '원기둥' },\n        { s3: 'cone', p2: 'rt_tri', name: '원뿔' },\n        { s3: 'frustum', p2: 'trap', name: '원뿔대' },\n        { s3: 'hollow_cyl', p2: 'rect_offset', name: '속이 빈 원기둥' },\n        { s3: 'cyl_cone', p2: 'tri_rect', name: '원기둥과 원뿔' }\n      ];\n      const target = pick(pairs);\n      const all5 = shuffle(pairs);\n      const ansIdx = all5.indexOf(target);\n      const fig = svgPanelRow([svg3DRev(target.s3), svgPanelRow(all5.map(x=>svgRev2D(x.p2)), CIRCLED, {cellW:110, cellH:120})], ['[입체도형]', ''], {cols:1, cellW:560, cellH:145});\n      return {\n        stem: `다음 그림에서 위의 입체도형이 되도록 직선 $l$을 축으로 하여 $360^\\\\circ$ 회전시킨 평면도형을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `주어진 ${target.name} 모양을 만드는 평면도형은 ${CIRCLED[ansIdx]}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2757":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([6, 8, 12]), b = pick([6, 8, 12]), c = pick([4, 6, 8]);\n      if ((a * b * c) % 6 !== 0) return null;\n      const vol = (a * b * c) / 6;\n      const fig = svgRectPrism(`${a} cm`, `${b} cm`, `${c} cm`, {water:'tetra'});\n      const mc = mcFrom(vol, [vol/2, vol*2, vol*3, vol*6], x=>`$${x}\\\\,\\\\mathrm{cm}^{3}$`);\n      return {\n        stem: `직육면체 모양의 그릇에 물을 가득 넣고 그릇을 기울였더니 다음 그림과 같이 물이 남았다. 남은 물의 양을 고르시오. (단, 그릇의 두께는 생각하지 않는다.)`,\n        figure: fig,\n        ...mc,\n        solution: `남은 물은 세 모서리가 서로 수직인 삼각뿔(사면체)이므로 부피는 $\\\\dfrac{1}{3}\\\\times\\\\left(\\\\dfrac{1}{2}\\\\times${a}\\\\times${b}\\\\right)\\\\times${c}=${vol}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2758":"return (function() {\n                         \nconst _p_res = (function() {\nconst kind = pick(['tri_prism', 'sq_pyr']);\n      let x, y, z, name, fig;\n      if (kind === 'tri_prism') {\n        name = '삼각기둥'; x = 5; y = 6; z = 9;\n        fig = svgSolidNet('tri_prism');\n      } else {\n        name = '사각뿔'; x = 5; y = 5; z = 8;\n        fig = svgSolidNet('sq_pyr');\n      }\n      const ans = x - y + z;\n      return {\n        stem: `다음 전개도로 만들 수 있는 입체도형의 면의 개수를 $x$, 꼭짓점의 개수를 $y$, 모서리의 개수를 $z$라 할 때, $x-y+z$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `전개도를 접으면 ${name}이므로 면 $x=${x}$, 꼭짓점 $y=${y}$, 모서리 $z=${z}$이다.\\n따라서 $x-y+z=${x}-${y}+${z}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2759":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([10, 12, 13, 14]);\n      const p = polyProps(n, 'pyr');\n      const mc = mcFrom(p.name, [kPolyName(n-1,'pyr'), kPolyName(n+1,'pyr'), kPolyName(n,'prism'), kPolyName(n+1,'prism')]);\n      return {\n        stem: `입체도형이 다음 조건을 모두 만족시킨다.\\n(가) 옆면의 모양은 모두 삼각형이다. (나) 밑면은 ${p.base}이다. (다) ${kFaceName(p.f)}이다.\\n이 입체도형의 이름을 고르시오.`,\n        ...mc,\n        solution: `옆면이 모두 삼각형이고 밑면이 ${p.base}인 ${kFaceName(p.f)}는 ${p.name}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2760":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([5,6,7]);\n      const wrong = `${kPolyName(n,'frustum')}-${K_NUM_FACE[n]}각형`;\n      const rights = ['삼각뿔대-사다리꼴', '사각뿔-삼각형', '오각기둥-직사각형', '육각기둥-직사각형'];\n      const mc = mcFrom(wrong, rights);\n      return {\n        stem: `다음 중 다면체와 그 옆면의 모양이 잘못 짝지어진 것을 고르시오.`,\n        ...mc,\n        solution: `각뿔대의 옆면의 모양은 사다리꼴이므로 '${wrong}'은 옳지 않다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2761":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([2, 3]);\n      const trues = [\n        '한 꼭짓점에 모이는 면의 개수는 모두 같다.',\n        '각 면은 서로 합동이다.',\n        '각 면의 모양은 정삼각형, 정사각형, 정오각형뿐이다.'\n      ];\n      const falses = [\n        '각 면이 정오각형인 정다면체는 정이십면체이다.',\n        '한 꼭짓점에 모인 면이 $7$개인 정다면체가 있다.',\n        '정다면체는 모두 여섯 가지이다.'\n      ];\n      const items = shuffle([...trues.slice(0, 5-k).map(t=>({t,ok:true})), ...falses.slice(0, k).map(t=>({t,ok:false}))]);\n      return {\n        stem: `다음 중 정다면체에 대한 설명으로 옳지 않은 것의 개수를 구하시오.\\n${items.map((x,i)=>`${CIRCLED[i]} ${x.t}`).join(' ')}`,\n        answer: String(k),\n        solution: `정오각형으로 이루어진 정다면체는 정십이면체이고, 정다면체는 $5$가지뿐이며 한 꼭짓점에 최대 $5$개의 면이 모인다.\\n따라서 옳지 않은 것은 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2762":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA);\n      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));\n      return {\n        stem: `각 면이 모두 합동인 ${p.shape}이고 꼭짓점의 개수가 $${p.v}$개인 정다면체를 고르시오.`,\n        ...mc,\n        solution: `각 면이 ${p.shape}이고 꼭짓점이 $${p.v}$개인 정다면체는 ${p.name}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2763":"return (function() {\n                         \nconst _p_res = (function() {\nconst revs = shuffle(['원기둥','원뿔','원뿔대','구','반구']);\n      const nonRevs = shuffle(['원','오각기둥','정사면체','정사각뿔','사각뿔대','오각뿔','반원','직육면체']);\n      const k = randInt(3, 5);\n      const items = shuffle([...revs.slice(0,k), ...nonRevs.slice(0, 12-k)]);\n      const mc = mcFrom(k, [2,3,4,5,6,7].filter(x=>x!==k), x=>`$${x}$`);\n      return {\n        stem: `다음 입체도형 중 회전체의 개수를 고르시오.\\n${items.join(', ')}`,\n        ...mc,\n        solution: `평면도형(원, 반원)과 다면체를 제외한 회전체는 ${revs.slice(0,k).join(', ')}으로 모두 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2764":"return (function() {\n                         \nconst _p_res = (function() {\nconst rights = ['구-원', '원뿔-이등변삼각형', '원뿔대-사다리꼴', '반구-반원'];\n      const wrong = pick(['원기둥-삼각형', '반구-원', '원뿔-부채꼴', '원뿔대-직사각형']);\n      const mc = mcFrom(wrong, rights);\n      return {\n        stem: `다음 중 회전체와 그 회전체의 회전축을 포함하는 평면으로 자를 때 생기는 단면의 모양이 바르게 짝지어지지 않은 것을 고르시오.`,\n        ...mc,\n        solution: `원기둥은 직사각형, 구는 원, 반구는 반원, 원뿔은 이등변삼각형, 원뿔대는 사다리꼴이 단면이므로 옳지 않은 것은 '${wrong}'이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2765":"return (function() {\n                         \nconst _p_res = (function() {\nconst pairs = [\n        { p2: 'trap_offset', s3: 'cyl_frustum', name: '원기둥과 원뿔대' },\n        { p2: 'tri_rect', s3: 'cyl_cone', name: '원기둥과 원뿔' },\n        { p2: 'rect_offset', s3: 'hollow_cyl', name: '속이 빈 원기둥' },\n        { p2: 'trap', s3: 'frustum', name: '원뿔대' },\n        { p2: 'rt_tri_hyp', s3: 'double_cone', name: '두 원뿔' }\n      ];\n      const target = pick(pairs);\n      const all5 = shuffle(pairs);\n      const ansIdx = all5.indexOf(target);\n      const fig = svgPanelRow([svgRev2D(target.p2), svgPanelRow(all5.map(x=>svg3DRev(x.s3)), CIRCLED, {cellW:115, cellH:120})], ['[평면도형]', ''], {cols:1, cellW:580, cellH:145});\n      return {\n        stem: `다음 그림과 같이 주어진 평면도형을 직선 $l$을 회전축으로 하여 $360^\\\\circ$만큼 회전시킬 때 생기는 회전체를 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `주어진 평면도형을 직선 $l$을 축으로 $360^\\\\circ$ 회전하면 ${CIRCLED[ansIdx]}와 같은 회전체가 생긴다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2766":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = randInt(3, 8), b = randInt(5, 12);\n      const fig = svgSolidNet('cyl', {rLbl:'a cm', wLbl:`${2*a}π cm`, hLbl:'b cm', });\n                                                                                                                                                 \n      const sCyl = svgCylinder('a cm', `${b} cm`, {W:135, H:145, rx:30, ry:9});\n      const sNet = svgSolidNet('cyl', {rLbl:'a cm', wLbl:`${2*a}π cm`, hLbl:'b cm', W:220, H:155});\n      const fig2 = svgPanelRow([sCyl, sNet], ['원기둥', '전개도'], {cellW:210, cellH:165});\n      return {\n        stem: `다음 그림과 같이 주어진 원기둥과 그 전개도에서 $a+b$의 값을 구하시오.`,\n        figure: fig2,\n        answer: String(a + b),\n        solution: `밑면의 둘레가 $2\\\\pi a=${2*a}\\\\pi$이므로 $a=${a}$이고, 높이는 $b=${b}$이다.\\n따라서 $a+b=${a}+${b}=${a+b}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2767":"return (function() {\n                         \nconst _p_res = (function() {\nconst targetF = pick([8, 9, 10]);\n      const goods = [polyProps(targetF-2,'prism'), polyProps(targetF-2,'frustum'), polyProps(targetF-1,'pyr')];\n      const bads = shuffle([polyProps(targetF,'pyr'), polyProps(targetF-1,'prism'), polyProps(targetF-3,'frustum'), polyProps(targetF,'frustum'), polyProps(targetF-2,'pyr')]);\n      const items = shuffle([...goods, ...bads]);\n      const okMarks = items.map((x,i)=>x.f===targetF?KOR_PLAIN[i]:null).filter(Boolean).join(', ');\n      const wrongs = [];\n      for (let t=0; t<20; t++) {\n        const sub = shuffle(KOR_PLAIN.slice(0,8)).slice(0,3).sort((a,b)=>KOR_PLAIN.indexOf(a)-KOR_PLAIN.indexOf(b)).join(', ');\n        if (sub !== okMarks && !wrongs.includes(sub)) wrongs.push(sub);\n      }\n      const mc = mcFrom(okMarks, wrongs.slice(0,4));\n      return {\n        stem: `다음 입체도형 중 $${targetF}$면체만 모두 골라 묶은 것을 고르시오.\\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.name}`).join(' ')}`,\n        ...mc,\n        solution: `면이 $${targetF}$개인 입체도형은 ${goods.map(x=>x.name).join(', ')}이므로 ${okMarks}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2768":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([5,6,7,8]);\n      const p = polyProps(n, 'frustum');\n      const mc = mcFrom(p.name, [kPolyName(n-1,'frustum'), kPolyName(n+1,'frustum'), kPolyName(n,'prism'), '원뿔대']);\n      return {\n        stem: `다음을 모두 만족시키는 입체도형의 이름을 고르시오.\\n(가) 옆면의 모양은 모두 사다리꼴이다. (나) 밑면은 ${p.base}이다. (다) ${kFaceName(p.f)}이다.`,\n        ...mc,\n        solution: `옆면이 사다리꼴이고 밑면이 ${p.base}인 ${kFaceName(p.f)}는 ${p.name}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2769":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([2, 3]);\n      const goods = [\n        '칠각기둥-직사각형',\n        '팔각뿔-삼각형',\n        '사각뿔대-사다리꼴'\n      ];\n      const bads = [\n        '오각뿔-정삼각형',\n        '오각뿔대-직사각형',\n        '육각뿔대-육각형'\n      ];\n      const items = shuffle([...goods.slice(0,k).map(t=>({t,ok:true})), ...bads.slice(0,5-k).map(t=>({t,ok:false}))]);\n      return {\n        stem: `다음 다면체와 그 옆면의 모양이 바르게 짝 지어진 것의 개수를 구하시오.\\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.t}`).join(' ')}`,\n        answer: String(k),\n        solution: `각기둥은 직사각형, 각뿔은 삼각형(항상 정삼각형은 아님), 각뿔대는 사다리꼴이므로 바르게 짝 지어진 것은 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2770":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA);\n      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));\n      return {\n        stem: `다음을 모두 만족시키는 입체도형의 이름을 고르시오.\\n(가) 다면체이다. (나) 모든 면이 합동인 ${p.shape}이다. (다) 한 꼭짓점에 모인 면이 $${p.deg}$개이다.`,\n        ...mc,\n        solution: `모든 면이 합동인 ${p.shape}이고 한 꼭짓점에 면이 $${p.deg}$개 모이는 정다면체는 ${p.name}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2771":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA);\n      const c = `${p.name}의 모서리의 개수는 $${p.e}$이다.`;\n      const w = [\n        '정다면체는 정사면체, 정팔면체, 정십이면체, 정이십면체뿐이다.',\n        '정다면체 중 각 면이 정육각형인 정다면체는 정십이면체이다.',\n        '한 꼭짓점에 정삼각형이 $4$개씩 모인 정다면체는 정이십면체이다.',\n        '정다면체의 각 면의 모양은 정삼각형, 정사각형, 정육각형뿐이다.'\n      ];\n      const mc = mcFrom(c, w);\n      return {\n        stem: `다음 정다면체에 대한 설명 중 옳은 것을 고르시오.`,\n        ...mc,\n        solution: `정다면체는 $5$가지이며 ${p.name}의 모서리는 $${p.e}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2772":"return (function() {\n                         \nconst _p_res = (function() {\nconst revs = shuffle(['원뿔대','구','반구','원기둥','원뿔']);\n      const others = shuffle(['원','사각기둥','정육면체','삼각뿔대','직사각형','오각뿔']);\n      const k = randInt(3, 5);\n      const items = shuffle([...revs.slice(0,k).map(x=>({n:x,ok:true})), ...others.slice(0,9-k).map(x=>({n:x,ok:false}))]);\n      return {\n        stem: `다음 도형 중에서 회전체를 모두 찾아 개수를 구하시오.\\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join(' ')}`,\n        answer: String(k),\n        solution: `원, 직사각형 같은 평면도형과 다면체를 제외한 회전체는 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}의 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2773":"return (function() {\n                         \nconst _p_res = (function() {\nconst c = pick(['원뿔-이등변삼각형', '원기둥-직사각형', '원뿔대-등변사다리꼴']);\n      const w = ['원뿔대-정사각형', '원뿔대-직사각형', '구-반원', '반구-원'];\n      const mc = mcFrom(c, w);\n      return {\n        stem: `다음 중 회전체와 그 회전체를 회전축을 포함하는 평면으로 자를 때 생기는 단면의 모양을 바르게 연결한 것을 고르시오.`,\n        ...mc,\n        solution: `회전축을 포함하는 평면으로 자르면 원뿔은 이등변삼각형, 원기둥은 직사각형, 원뿔대는 등변사다리꼴, 구는 원, 반구는 반원이 된다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2774":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([1, 2, 3, 4]);\n      const a = 3 * k, b = 4 * k, c = 5 * k;\n      const num = a * b, den = c;\n      const g = gcd(num, den);\n      const ansTex = fracTex(num, den);\n      const fig = svgRev2D('rt_tri_hyp', {});\n                                       \n      const W=165, H=145, ax=48, y1=32, y2=118;\n      const fig2 = svgWrap(W, H,\n        drawLine([ax,12],[ax,H-10]) + svgText(ax,10,'l',{italic:true}) +\n        `<polygon points=\"${ax},${y1} ${ax},${y2} ${ax+48},${(y1+y2)/2}\" fill=\"#cbd5e1\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>` +\n        svgText(ax-18,(y1+y2)/2,`${c} cm`,{size:11}) +\n        svgText(ax+36,y1+20,`${a} cm`,{size:11}) +\n        svgText(ax+36,y2-14,`${b} cm`,{size:11})\n      );\n      const wrongs = [fracTex(num, den+2), fracTex(num-2, den), String(a), String(b)];\n      const mc = mcFrom(ansTex, wrongs, x=>`$${x}\\\\,\\\\mathrm{cm}$`);\n      return {\n        stem: `다음 그림의 직각삼각형을 직선 $l$을 회전축으로 하여 $1$회전 시킬 때 생기는 회전체를 회전축에 수직인 평면으로 자를 때 생기는 단면 중 가장 긴 반지름의 길이를 고르시오.`,\n        figure: fig2,\n        ...mc,\n        solution: `가장 긴 반지름은 빗변에 내린 수선의 길이 $h$와 같다.\\n넓이 관계 $\\\\dfrac{1}{2}\\\\times${a}\\\\times${b}=\\\\dfrac{1}{2}\\\\times${c}\\\\times h$에서 $h=${ansTex}\\\\,\\\\mathrm{cm}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2775":"return (function() {\n                         \nconst _p_res = (function() {\nconst m = pick([1, 2, 3]), n = pick([1, 2, 3]);\n      const a = 4 * m, x = 3 * n, h1 = 6 * m, h2 = 2 * n;\n      const s1 = svgRectPrism(`${a} cm`, ` `, `${x} cm`, {water:'prism', W:175, H:150, bw:70, bd:34, bh:60, cx:40, cy:120});\n      const s2 = svgRectPrism(`${h1} cm`, ` `, `${h2} cm`, {water:'prism', W:175, H:150, bw:70, bd:34, bh:60, cx:40, cy:120});\n      const fig = svgPanelRow([s1, s2], ['(가)', '(나)'], {cellW:180, cellH:165});\n      const mc = numChoices(x, [-1.5, -1, 1, 2, 3]).choices ? mcFrom(x, [x-1, x+1, x+2, x*2].filter(v=>v>0), v=>`$${v}$`) : mcFrom(x, [1,6,7,8]);\n      return {\n        stem: `다음 그림은 일정한 양의 물이 들어 있는 직육면체 모양의 그릇을 서로 다른 방향으로 기울인 두 모습을 나타낸 것이다. 이때 $x$의 값을 고르시오. (단, 그릇의 두께는 생각하지 않는다.)`,\n        figure: fig,\n        ...mc,\n        solution: `두 경우 모두 폭이 같은 삼각기둥 모양의 물이므로 단면인 직각삼각형의 넓이가 같다.\\n$\\\\dfrac{1}{2}\\\\times${a}\\\\times x=\\\\dfrac{1}{2}\\\\times${h1}\\\\times${h2}$이므로 $x=${x}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2776":"return (function() {\n                         \nconst _p_res = (function() {\nconst targetF = pick([6, 7, 8]);\n      const pool = [\n        polyProps(4,'prism'), polyProps(4,'pyr'), polyProps(5,'prism'), polyProps(5,'pyr'),\n        polyProps(6,'frustum'), polyProps(7,'prism'), polyProps(7,'pyr'), polyProps(8,'frustum')\n      ];\n      const k = pool.filter(x=>x.f===targetF).length;\n      const mc = mcFrom(k, [1,2,3,4,5,6].filter(x=>x!==k), x=>`$${x}$개`);\n      return {\n        stem: `다음 입체도형 중에서 ${kFaceName(targetF)}인 것의 개수를 고르시오.\\n${pool.map(x=>x.name).join(', ')}`,\n        ...mc,\n        solution: `면의 개수가 $${targetF}$개인 입체도형은 ${pool.filter(x=>x.f===targetF).map(x=>x.name).join(', ')}으로 모두 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2777":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([3,4,5,6]);\n      const c = kPolyName(n, 'pyr');\n      const w = ['직육면체', kPolyName(n,'frustum'), kPolyName(n+2,'prism'), kPolyName(n+1,'frustum')];\n      const mc = mcFrom(c, w);\n      return {\n        stem: `다음 다면체 중에서 꼭짓점의 개수와 면의 개수가 같은 것을 고르시오.`,\n        ...mc,\n        solution: `각뿔은 면의 개수와 꼭짓점의 개수가 모두 $n+1$개로 같으므로 정답은 ${c}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2778":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA.filter(x=>x.shape==='정삼각형'));\n      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));\n      return {\n        stem: `모든 면이 합동인 정삼각형이고 한 꼭짓점에 모이는 면의 개수가 $${p.deg}$인 정다면체를 고르시오.`,\n        ...mc,\n        solution: `모든 면이 정삼각형이고 한 꼭짓점에 $${p.deg}$개의 면이 모이는 정다면체는 ${p.name}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2779":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA.filter(x=>x.net==='octa'||x.net==='dodeca'||x.net==='icosa'));\n      const fig = svgPlatonicNet(p.net);\n      const ans = p.e - p.deg;\n      const mc = numChoices(ans, [-5,-3,-2,2,4,5]);\n      return {\n        stem: `전개도가 다음 그림과 같은 정다면체에서 모서리의 개수를 $a$, 한 꼭짓점에 모인 면의 개수를 $b$라 할 때, $a-b$의 값을 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `전개도로 만들어지는 정다면체는 ${p.name}이므로 $a=${p.e}$, $b=${p.deg}$이다.\\n따라서 $a-b=${p.e}-${p.deg}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2780":"return (function() {\n                         \nconst _p_res = (function() {\nconst pairs = [\n        { s3: 'cyl', p2: 'rect', name: '원기둥' },\n        { s3: 'cone', p2: 'rt_tri', name: '원뿔' },\n        { s3: 'frustum', p2: 'trap', name: '원뿔대' },\n        { s3: 'sphere', p2: 'semi', name: '구' },\n        { s3: 'hollow_cyl', p2: 'rect_offset', name: '속이 빈 원기둥' }\n      ];\n      const target = pick(pairs);\n      const all5 = shuffle(pairs);\n      const ansIdx = all5.indexOf(target);\n      const fig = svgPanelRow([svg3DRev(target.s3), svgPanelRow(all5.map(x=>svgRev2D(x.p2)), CIRCLED, {cellW:110, cellH:120})], ['[입체도형]', ''], {cols:1, cellW:560, cellH:145});\n      return {\n        stem: `다음 그림과 같은 입체도형은 어느 평면도형을 회전시켜 만든 것인지 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `주어진 ${target.name}을 만드는 평면도형은 ${CIRCLED[ansIdx]}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2781":"return (function() {\n                         \nconst _p_res = (function() {\nconst trues = [\n        '원기둥, 원뿔, 원뿔대, 구는 모두 회전체이다.',\n        '회전축을 포함하는 평면으로 자른 단면은 선대칭도형이다.',\n        '원뿔을 밑면에 평행한 평면으로 자르면 원뿔과 원뿔대가 생긴다.',\n        '원뿔대를 회전축을 포함하는 평면으로 자른 단면은 등변사다리꼴이다.'\n      ];\n      const bad = '회전축에 수직인 평면으로 자른 단면은 원이 아니다.';\n      const mc = mcFrom(bad, trues);\n      return {\n        stem: `다음 중 회전체에 대한 설명으로 옳지 않은 것을 고르시오.`,\n        ...mc,\n        solution: `회전체를 회전축에 수직인 평면으로 자른 단면의 경계는 항상 원이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2782":"return (function() {\n                         \nconst _p_res = (function() {\nconst rS = pick([2, 3]);\n      const ratio = pick([2, 3, 4]);\n      const rB = rS * ratio;\n      const ans = ratio * ratio * ratio;\n      const fig = svgPanelRow([svgSphere(`${rB} cm`,{W:150,H:140,rPx:44}), svgSphere(`${rS} cm`,{W:130,H:140,rPx:24})], ['큰 초콜릿','작은 초콜릿'], {cellW:160, cellH:155});\n      const mc = mcFrom(ans, [ratio, ratio*ratio, ans+9, ans*3], x=>`$${x}$개`);\n      return {\n        stem: `다음 그림에서 반지름의 길이가 $${rB}\\\\,\\\\mathrm{cm}$인 구 모양의 초콜릿 한 개를 녹여 반지름의 길이가 $${rS}\\\\,\\\\mathrm{cm}$인 구 모양의 초콜릿 여러 개를 만들려고 한다. 만들 수 있는 초콜릿의 개수를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `반지름의 비가 $${rB}:${rS}=${ratio}:1$이므로 부피의 비는 $${ratio}^3:1=${ans}:1$이다.\\n따라서 $${ans}$개를 만들 수 있다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2783":"return (function() {\n                         \nconst _p_res = (function() {\nconst targetF = 6;\n      const goods = [()=>svgNGonPrism(4,{W:110,H:100}), ()=>svgNGonPyramid(5,{W:110,H:100}), ()=>svgNGonFrustum(4,{W:110,H:100})];\n      const bads = [()=>svgNGonPrism(3,{W:110,H:100}), ()=>svgNGonPyramid(4,{W:110,H:100}), ()=>svgNGonPrism(5,{W:110,H:100})];\n      const k = pick([2, 3]);\n      const list = shuffle([...goods.slice(0,k), ...bads.slice(0,5-k)]);\n      const fig = svgPanelRow(list.map(f=>f()), ['ㄱ','ㄴ','ㄷ','ㄹ','ㅁ'], {cellW:115, cellH:115});\n      const mc = mcFrom(k, [1,2,3,4,5].filter(x=>x!==k), x=>`$${x}$개`);\n      return {\n        stem: `다음 그림에서 면이 $6$개인 입체도형은 모두 몇 개인지 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `각 도형의 면의 개수를 세면 육면체(사각기둥, 오각뿔, 사각뿔대)는 모두 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2784":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA.filter(x=>x.net==='octa'||x.net==='dodeca'||x.net==='icosa'));\n      const fig = svgPlatonicNet(p.net);\n      const ans = p.deg + p.e;\n      return {\n        stem: `다음 그림에서 전개도로 나타낸 정다면체의 한 꼭짓점에 모인 면의 개수와 모서리의 개수의 합을 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `전개도가 나타내는 정다면체는 ${p.name}이므로 한 꼭짓점에 모이는 면은 $${p.deg}$개, 모서리는 $${p.e}$개이다.\\n따라서 합은 $${p.deg}+${p.e}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2785":"return (function() {\n                         \nconst _p_res = (function() {\nconst revs = [()=>svgCylinder('','',{W:100,H:95,rx:26,ry:9}), ()=>svgCone('','','',{W:100,H:95}), ()=>svgConeFrustum('','','','',{W:100,H:95}), ()=>svgSphere('','',{W:100,H:95,rPx:28}), ()=>svgSphere('','',{W:100,H:95,rPx:28,hemi:true})];\n      const nonRevs = [()=>svgNGonPrism(4,{W:100,H:95}), ()=>svgNGonPyramid(4,{W:100,H:95}), ()=>svgPlatonic('octa')];\n      const k = randInt(3, 5);\n      const list = shuffle([...revs.slice(0,k), ...nonRevs.slice(0,7-k)]);\n      const fig = svgPanelRow(list.map(f=>f()), ['ㄱ','ㄴ','ㄷ','ㄹ','ㅁ','ㅂ','ㅅ'], {cols:4, cellW:110, cellH:110});\n      return {\n        stem: `다음 그림에서 회전체인 입체도형의 개수를 구하시오.`,\n        figure: fig,\n        answer: String(k),\n        solution: `다면체를 제외한 원기둥, 원뿔, 원뿔대, 구, 반구 등은 회전체이므로 그림에서 모두 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2786":"return (function() {\n                         \nconst _p_res = (function() {\nconst pairs = [\n        { p2: 'rect', s3: 'cyl' },\n        { p2: 'rt_tri', s3: 'cone' },\n        { p2: 'trap', s3: 'frustum' },\n        { p2: 'semi', s3: 'sphere' },\n        { p2: 'rect_offset', s3: 'hollow_cyl' }\n      ];\n      const target = pick(pairs);\n      const all5 = shuffle(pairs);\n      const ansIdx = all5.indexOf(target);\n      const fig = svgPanelRow([svgRev2D(target.p2), svgPanelRow(all5.map(x=>svg3DRev(x.s3)), CIRCLED, {cellW:115, cellH:120})], ['[평면도형]', ''], {cols:1, cellW:580, cellH:145});\n      return {\n        stem: `다음 그림에서 평면도형을 직선 $l$을 회전축으로 하여 $360^\\\\circ$ 회전시킬 때 생기는 회전체로 알맞은 것을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `평면도형을 직선 $l$을 축으로 $360^\\\\circ$ 회전시킨 입체도형은 ${CIRCLED[ansIdx]}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2787":"return (function() {\n                         \nconst _p_res = (function() {\nconst triples = [[3,4,5],[6,8,10],[5,12,13]];\n      const [dr, h, l] = pick(triples);\n      const r1 = randInt(2, 5), r2 = r1 + dr;\n      const ans = l + h;\n      const fig = svgRev2D('trap', {topLbl:`${r1} cm`, botLbl:`${r2} cm`, hLbl:`${h} cm`, lLbl:`${l} cm`});\n      const mc = numChoices(ans, [-2,-1,1,2,3]);\n      return {\n        stem: `다음 그림에서 사다리꼴 $ABCD$를 직선 $l$을 회전축으로 하여 $1$회전 시킬 때 생기는 회전체의 모선의 길이를 $a\\\\,\\\\mathrm{cm}$, 높이를 $b\\\\,\\\\mathrm{cm}$라 할 때, $a+b$의 값을 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `모선의 길이는 $a=${l}\\\\,\\\\mathrm{cm}$, 회전축에 접한 변의 길이가 높이이므로 $b=${h}\\\\,\\\\mathrm{cm}$이다.\\n따라서 $a+b=${l}+${h}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2788":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([2,3,4,5]);\n      const k = pick([2, 3, 4, 6]);\n      const l = r * k;\n      const ang = 360 / k;\n      const fig = svgCone(`${r} cm`, '', `${l} cm`);\n      const mc = mcFrom(ang, [90,120,135,150,180,240].filter(x=>x!==ang).slice(0,4), x=>`$${x}^\\\\circ$`);\n      return {\n        stem: `다음 그림에서 원뿔의 전개도를 그렸을 때, 옆면인 부채꼴의 중심각의 크기를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `중심각의 크기를 $x^\\\\circ$라 하면 $2\\\\pi\\\\times${l}\\\\times\\\\dfrac{x}{360}=2\\\\pi\\\\times${r}$이므로 $x=360\\\\times\\\\dfrac{${r}}{${l}}=${ang}^\\\\circ$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2789":"return (function() {\n                         \nconst _p_res = (function() {\nconst rS = pick([2, 3, 4]);\n      const ratio = pick([2, 3]);\n      const rB = rS * ratio;\n      const ans = ratio * ratio * ratio;\n      return {\n        stem: `반지름의 길이가 $${rB}\\\\,\\\\mathrm{cm}$인 구 모양의 쇠공 한 개를 녹여 반지름의 길이가 $${rS}\\\\,\\\\mathrm{cm}$인 구 모양의 쇠공 여러 개를 만들려고 한다. 만들 수 있는 쇠공의 최대 개수를 구하시오.`,\n        answer: String(ans),\n        solution: `구의 부피는 반지름의 세제곱에 비례하므로 $\\\\left(\\\\dfrac{${rB}}{${rS}}\\\\right)^3=${ratio}^3=${ans}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2790":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([5,6,7,8]);\n      const c = `${kPolyName(n,'prism')}, ${kPolyName(n,'frustum')}`;\n      const w = [\n        `${kPolyName(3,'pyr')}, ${kPolyName(3,'prism')}`,\n        `${kPolyName(5,'pyr')}, ${kPolyName(5,'prism')}`,\n        `${kPolyName(6,'pyr')}, ${kPolyName(6,'frustum')}`,\n        `${kPolyName(6,'pyr')}, ${kPolyName(7,'pyr')}`\n      ];\n      const mc = mcFrom(c, w);\n      return {\n        stem: `다음 중 면의 개수가 같은 것끼리 짝 지은 것을 고르시오.`,\n        ...mc,\n        solution: `${kPolyName(n,'prism')}과 ${kPolyName(n,'frustum')}은 모두 면의 개수가 $${n}+2=${n+2}$개로 같다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2791":"return (function() {\n                         \nconst _p_res = (function() {\nconst polys = shuffle(['사각뿔','오각기둥','정팔면체','육각뿔대']);\n      const revs = shuffle(['구','원뿔대','원뿔']);\n      const flats = shuffle(['원','직사각형']);\n      const items = shuffle([\n        ...polys.map(n=>({n,t:'p'})),\n        ...revs.map(n=>({n,t:'r'})),\n        ...flats.map(n=>({n,t:'f'}))\n      ]);\n      const pMarks = items.map((x,i)=>x.t==='p'?KOR_PLAIN[i]:null).filter(Boolean).join(', ');\n      const rMarks = items.map((x,i)=>x.t==='r'?KOR_PLAIN[i]:null).filter(Boolean).join(', ');\n      const c = `다면체 ${pMarks} / 회전체 ${rMarks}`;\n      const w = [];\n      for (let t=0; t<20; t++) {\n        const pm = shuffle(KOR_PLAIN.slice(0,9)).slice(0,4).sort((a,b)=>KOR_PLAIN.indexOf(a)-KOR_PLAIN.indexOf(b)).join(', ');\n        const rm = shuffle(KOR_PLAIN.slice(0,9)).slice(0,3).sort((a,b)=>KOR_PLAIN.indexOf(a)-KOR_PLAIN.indexOf(b)).join(', ');\n        const s = `다면체 ${pm} / 회전체 ${rm}`;\n        if (s !== c && !w.includes(s)) w.push(s);\n      }\n      const mc = mcFrom(c, w.slice(0,4));\n      return {\n        stem: `다음 입체도형을 다면체와 회전체로 바르게 구분한 것을 고르시오.\\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join(' ')}`,\n        ...mc,\n        solution: `평면도형을 제외한 다면체는 ${pMarks}, 회전체는 ${rMarks}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2792":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA.filter(x=>x.shape==='정삼각형'));\n      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));\n      return {\n        stem: `모든 면이 정삼각형이고 한 꼭짓점에 모이는 면이 $${p.deg}$개인 정다면체를 고르시오.`,\n        ...mc,\n        solution: `모든 면이 정삼각형이고 한 꼭짓점에 $${p.deg}$개의 면이 모이는 정다면체는 ${p.name}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2793":"return (function() {\n                         \nconst _p_res = (function() {\nconst trues = [\n        '정다면체의 한 면은 정삼각형, 정사각형, 정오각형 중 하나이다.',\n        '한 꼭짓점에 정삼각형이 $5$개 모인 정다면체는 정이십면체이다.',\n        '정십이면체의 한 꼭짓점에 모이는 면은 $3$개이다.',\n        '정팔면체의 모서리는 $12$개이다.'\n      ];\n      const bad = pick(['정사면체의 꼭짓점은 $8$개이다.', '정육면체의 꼭짓점은 $6$개이다.', '정팔면체의 면은 $6$개이다.']);\n      const mc = mcFrom(bad, trues);\n      return {\n        stem: `다음 중 정다면체에 대한 설명으로 옳지 않은 것을 고르시오.`,\n        ...mc,\n        solution: `정사면체의 꼭짓점은 $4$개, 정육면체는 $8$개, 정팔면체의 면은 $8$개이므로 '${bad}'는 옳지 않다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2794":"return (function() {\n                         \nconst _p_res = (function() {\nconst trues = [\n        '회전체를 회전축을 포함하는 평면으로 자른 단면은 항상 합동이다.',\n        '원기둥을 회전축에 수직인 평면으로 자른 단면은 항상 합동인 원이다.',\n        '원뿔을 밑면에 평행한 평면으로 자르면 원뿔과 원뿔대가 생긴다.',\n        '평면으로 자른 단면이 항상 원인 회전체는 구이다.'\n      ];\n      const bad = '원기둥, 원뿔대, 정사각형은 모두 회전체이다.';\n      const mc = mcFrom(bad, trues);\n      return {\n        stem: `다음 중 회전체에 대한 설명으로 옳지 않은 것을 고르시오.`,\n        ...mc,\n        solution: `정사각형은 평면도형이므로 회전체가 아니다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2795":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([2,3,4,5]);\n      const k = pick([2,3,4,5,6]);\n      const l = r * k;\n      const ang = 360 / k;\n      const fig = svgCone(`${r} cm`, '', `${l} cm`);\n      return {\n        stem: `다음 그림과 같은 원뿔의 전개도를 그렸을 때, 옆면인 부채꼴의 중심각의 크기를 구하시오.`,\n        figure: fig,\n        answer: String(ang),\n        solution: `중심각의 크기는 $360^\\\\circ\\\\times\\\\dfrac{${r}}{${l}}=${ang}^\\\\circ$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2796":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 4, 6]);\n      const h = pick([6, 8, 9]);\n      const vHemi = (2 * Math.pow(r, 3)) / 3;\n      const vCyl = r * r * h;\n      const vCone = (r * r * h) / 3;\n      const s1 = svgSphere(`${r} cm`, {W:135, H:135, rPx:38, hemi:true});\n      const s2 = svgCylinder(`${r} cm`, `${h} cm`, {W:135, H:135, rx:34, ry:10});\n      const s3 = svgCone(`${r} cm`, `${h} cm`, '', {W:135, H:135});\n      const fig = svgPanelRow([s1, s2, s3], ['반구', '원기둥', '원뿔'], {cellW:145, cellH:150});\n      const mc = mcFrom('원기둥 모양 용기에 가장 많이 들어간다.', [\n        '반구 모양 용기에 가장 많이 들어간다.',\n        '원뿔 모양 용기에 가장 많이 들어간다.',\n        '반구 모양 용기와 원기둥 모양 용기에 들어가는 양이 같다.',\n        '원기둥 모양 용기와 원뿔 모양 용기에 들어가는 양이 같다.'\n      ]);\n      return {\n        stem: `다음 그림과 같이 반구, 원기둥, 원뿔 모양의 용기가 있다. 세 용기에 향수를 가득 채울 때, 들어가는 향수의 양을 비교한 설명으로 옳은 것을 고르시오. (단, 용기의 두께는 생각하지 않는다.)`,\n        figure: fig,\n        ...mc,\n        solution: `부피는 반구 $\\\\dfrac{2}{3}\\\\pi\\\\times${r}^3$, 원기둥 $\\\\pi\\\\times${r}^2\\\\times${h}$, 원뿔 $\\\\dfrac{1}{3}\\\\pi\\\\times${r}^2\\\\times${h}$이므로 원기둥 용기에 가장 많이 들어간다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2798":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([2, 3, 4]);\n      const hWater = pick([3, 4, 5]);\n      const hTot = hWater * k;\n      const t1 = pick([1, 2]);\n      const ans = t1 * (k * k * k - 1);\n      const fig = svgCone('', `${hTot} cm`, '', {inverted:true, waterFrac:1/k});\n      return {\n        stem: `다음 그림과 같이 높이가 $${hTot}\\\\,\\\\mathrm{cm}$인 원뿔 모양의 그릇에 일정하게 물을 넣고 있다. 물의 높이가 $${hWater}\\\\,\\\\mathrm{cm}$가 될 때까지 물을 채우는 데 $${t1}$분 걸렸다면 앞으로 몇 분 후에 물이 가득 차는지 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `높이의 비가 $1:${k}$이므로 부피의 비는 $1:${k*k*k}$이다.\\n전체 채우는 데 $${t1*k*k*k}$분이 걸리므로 앞으로 $${t1*k*k*k}-${t1}=${ans}$분 더 걸린다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2800":"return (function() {\n                         \nconst _p_res = (function() {\nconst rights = ['사각기둥-육면체', '오각뿔-육면체', '육각뿔대-팔면체', '팔각기둥-십면체'];\n      const wrongPool = [\n        ['칠각뿔대-십면체', '칠각뿔대는 면이 $7+2=9$개이므로 구면체이다.'],\n        ['오각뿔대-육면체', '오각뿔대는 면이 $5+2=7$개이므로 칠면체이다.'],\n        ['육각기둥-칠면체', '육각기둥은 면이 $6+2=8$개이므로 팔면체이다.']\n      ];\n      const [wrong, reason] = pick(wrongPool);\n      const mc = mcFrom(wrong, rights);\n      return {\n        stem: `다음 중 입체도형과 면의 개수를 잘못 짝 지은 것을 고르시오.`,\n        ...mc,\n        solution: `${reason}\\n따라서 옳지 않은 것은 '${wrong}'이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2801":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([6, 7, 8, 9]);\n      const p = polyProps(n, 'prism');\n      const mc = mcFrom(p.name, [kPolyName(n-3,'prism'), kPolyName(n-2,'prism'), kPolyName(n-1,'prism'), kPolyName(n+1,'prism')]);\n      return {\n        stem: `다음 조건을 모두 만족시키는 입체도형을 고르시오.\\n(가) ${kFaceName(p.f)}이다. (나) 옆면의 모양은 직사각형이다. (다) 두 밑면은 합동인 다각형이고 서로 평행하다.`,\n        ...mc,\n        solution: `각기둥의 면의 수는 밑면의 변의 수에 $2$를 더한 값이므로 $${p.f}-2=${n}$각형인 ${p.name}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2802":"return (function() {\n                         \nconst _p_res = (function() {\nconst rights = ['구면체인 각기둥-칠각형', '팔면체인 각뿔-칠각형', '구면체인 각뿔-팔각형', '십사면체인 각뿔대-십이각형'];\n      const wrongPool = [\n        ['십면체인 각뿔대-구각형', '십면체인 각뿔대는 밑면이 $10-2=8$각형이므로 팔각형이다.'],\n        ['십면체인 각기둥-십각형', '십면체인 각기둥은 밑면이 $10-2=8$각형이므로 팔각형이다.'],\n        ['칠면체인 각뿔-칠각형', '칠면체인 각뿔은 밑면이 $7-1=6$각형이므로 육각형이다.']\n      ];\n      const [wrong, reason] = pick(wrongPool);\n      const mc = mcFrom(wrong, rights);\n      return {\n        stem: `다음 중 입체도형과 밑면의 모양을 잘못 짝 지은 것을 고르시오.`,\n        ...mc,\n        solution: `${reason}\\n따라서 옳지 않은 것은 '${wrong}'이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2803":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA);\n      return {\n        stem: `다음 조건을 모두 만족시키는 정다면체의 모서리의 개수를 구하시오.\\n(가) 각 면의 모양은 모두 합동인 ${p.shape}이다. (나) 한 꼭짓점에 모인 면의 개수는 $${p.deg}$이다.`,\n        answer: String(p.e),\n        solution: `조건을 만족하는 정다면체는 ${p.name}이므로 모서리의 개수는 $${p.e}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2804":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA);\n      const ans = p.deg + p.e;\n      return {\n        stem: `${p.name}의 한 꼭짓점에 모이는 면은 $a$개이고, 모서리는 $b$개이다. 이때 $a+b$의 값을 구하시오.`,\n        answer: String(ans),\n        solution: `${p.name}에서 $a=${p.deg}$, $b=${p.e}$이므로 $a+b=${p.deg}+${p.e}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2805":"return (function() {\n                         \nconst _p_res = (function() {\nconst revs = shuffle(['원기둥','원뿔','구','원뿔대','반구']);\n      const nonRevs = shuffle(['육각기둥','육각뿔대','삼각뿔','팔각뿔','정육면체']);\n      const k = randInt(2, 4);\n      const items = shuffle([...revs.slice(0,k), ...nonRevs.slice(0,8-k)]);\n      const mc = mcFrom(k, [1,2,3,4,5,6].filter(x=>x!==k).slice(0,4), x=>`$${x}$`);\n      return {\n        stem: `다음 입체도형 중에서 회전체의 개수를 고르시오.\\n${items.join(', ')}`,\n        ...mc,\n        solution: `회전체는 ${revs.slice(0,k).join(', ')}으로 모두 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2806":"return (function() {\n                         \nconst _p_res = (function() {\nconst pairs = [\n        { p2: 'rect', s3: 'cyl', name: '원기둥' },\n        { p2: 'rt_tri', s3: 'cone', name: '원뿔' },\n        { p2: 'trap', s3: 'frustum', name: '원뿔대' },\n        { p2: 'semi', s3: 'sphere', name: '구' },\n        { p2: 'rect_offset', s3: 'hollow_cyl', name: '속이 빈 원기둥' }\n      ];\n      const chosen = shuffle(pairs);\n      const badIdx = randInt(0,4);\n      const wrong3D = pick(pairs.filter(x=>x.s3!==chosen[badIdx].s3));\n      const cells = chosen.map((it, i)=>svgPanelRow([svgRev2D(it.p2,{W:110,H:110}), svg3DRev(i===badIdx?wrong3D.s3:it.s3)], ['',''], {cols:1, cellW:115, cellH:105}));\n      const fig = svgPanelRow(cells, CIRCLED, {cols:5, cellW:120, cellH:235});\n      return {\n        stem: `다음 그림에서 평면도형을 표시된 직선 주위로 한 바퀴 회전시켜 만든 입체도형으로 옳지 않은 것을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[badIdx],\n        solution: `${CIRCLED[badIdx]}의 평면도형을 회전하면 ${chosen[badIdx].name}이 생기므로 제시된 입체도형과 맞지 않는다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2807":"return (function() {\n                         \nconst _p_res = (function() {\nconst rights = ['원기둥-직사각형', '원뿔대-등변사다리꼴', '반구-반원', '구-원'];\n      const wrongPool = [\n        ['원뿔-직각삼각형', '원뿔을 회전축을 지나는 평면으로 자르면 직각삼각형이 아니라 이등변삼각형이 된다.'],\n        ['원기둥-원', '원기둥을 회전축을 지나는 평면으로 자르면 직사각형이 된다.'],\n        ['반구-원', '반구를 회전축을 지나는 평면으로 자르면 반원이 된다.']\n      ];\n      const [wrong, reason] = pick(wrongPool);\n      const mc = mcFrom(wrong, rights);\n      return {\n        stem: `회전체를 회전축을 지나는 평면으로 잘랐다. 다음 중 회전체와 단면의 모양을 잘못 짝 지은 것을 고르시오.`,\n        ...mc,\n        solution: reason\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2808":"return (function() {\n                         \nconst _p_res = (function() {\nconst targetF = pick([8, 9]);\n      const pool = [\n        polyProps(6,'prism'), polyProps(7,'prism'), polyProps(8,'prism'),\n        polyProps(6,'pyr'), polyProps(7,'pyr'), polyProps(8,'pyr'),\n        polyProps(6,'frustum'), polyProps(7,'frustum'), polyProps(8,'frustum')\n      ];\n      const ans = pool.filter(x=>x.f===targetF).length;\n      return {\n        stem: `다음 입체도형은 ${pool.map(x=>x.name).join(', ')}이다. 이 중 면의 개수가 $${targetF}$인 것의 개수를 구하시오.`,\n        answer: String(ans),\n        solution: `면의 개수가 $${targetF}$인 도형은 ${pool.filter(x=>x.f===targetF).map(x=>x.name).join(', ')}의 $${ans}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2809":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([5,6,7,8]);\n      const p = polyProps(n, 'frustum');\n      const mc = mcFrom(p.name, [kPolyName(n-1,'prism'), kPolyName(n+1,'pyr'), kPolyName(n+1,'prism'), kPolyName(n,'pyr')]);\n      return {\n        stem: `다음 조건을 모두 만족하는 입체도형을 고르시오.\\nㆍ다면체이다. ㆍ옆면의 모양은 모두 사다리꼴이다. ㆍ두 밑면은 서로 평행하다. ㆍ면은 $${p.f}$개이다.`,\n        ...mc,\n        solution: `옆면이 사다리꼴이고 두 밑면이 평행한 것은 각뿔대이며, 면이 $${p.f}$개이므로 ${p.name}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2810":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([5,6,7,8,9]);\n      const e = 2 * n;\n      const ans = (n + 1) + (n + 1);\n      const mc = numChoices(ans, [-4,-2,2,4]);\n      return {\n        stem: `모서리의 개수가 $${e}$인 각뿔의 면의 개수를 $x$, 꼭짓점의 개수를 $y$라 할 때, $x+y$의 값을 고르시오.`,\n        ...mc,\n        solution: `밑면이 $n$각형인 각뿔의 모서리는 $2n=${e}$이므로 $n=${n}$이다.\\n따라서 $x=${n+1}$, $y=${n+1}$이므로 $x+y=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2811":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([5,6,7,8,9]);\n      const sumEF = 2 * n + (n + 1);\n      const ans = n + 1;\n      const mc = numChoices(ans, [-2,-1,1,2]);\n      return {\n        stem: `어떤 각뿔의 모서리와 면의 개수의 합이 $${sumEF}$일 때, 이 각뿔의 꼭짓점의 개수를 고르시오.`,\n        ...mc,\n        solution: `밑면이 $n$각형인 각뿔에서 $2n+(n+1)=${sumEF}$이므로 $3n=${sumEF-1}$, $n=${n}$이다.\\n따라서 꼭짓점의 개수는 $n+1=${ans}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2812":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA);\n      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));\n      return {\n        stem: `다음 조건을 모두 만족하는 입체도형을 고르시오.\\nㆍ다면체이다. ㆍ각 면은 합동인 ${p.shape}이다. ㆍ각 꼭짓점에 모이는 면의 개수가 같다. ㆍ한 꼭짓점에 $${p.deg}$개의 모서리가 모인다.`,\n        ...mc,\n        solution: `각 면이 합동인 ${p.shape}이고 한 꼭짓점에 모서리가 $${p.deg}$개 모이는 정다면체는 ${p.name}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2813":"return (function() {\n                         \nconst _p_res = (function() {\nconst trues = [\n        '각 꼭짓점에 모인 면의 개수는 모두 같다.',\n        '한 꼭짓점에 모인 면이 $4$개인 정다면체는 정팔면체이다.',\n        '각 면이 정사각형인 정다면체는 정육면체뿐이다.',\n        '각 면은 서로 합동인 정다각형이다.'\n      ];\n      const bad = pick(['정다면체의 면의 모양은 정삼각형, 정사각형, 정칠각형뿐이다.', '정다면체의 면의 모양은 정삼각형, 정사각형, 정육각형뿐이다.']);\n      const mc = mcFrom(bad, trues);\n      return {\n        stem: `다음 중 정다면체에 대한 설명으로 옳지 않은 것을 고르시오.`,\n        ...mc,\n        solution: `정다면체의 면이 될 수 있는 정다각형은 정삼각형, 정사각형, 정오각형뿐이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2814":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA.filter(x=>x.net==='octa'||x.net==='icosa'));\n      const fig = svgPlatonicNet(p.net);\n      return {\n        stem: `다음 그림과 같이 전개도가 합동인 정삼각형으로 이루어진 정다면체의 모서리의 개수를 구하시오.`,\n        figure: fig,\n        answer: String(p.e),\n        solution: `전개도의 정삼각형 개수를 세면 $${p.f}$개이므로 ${p.name}이다.\\n따라서 모서리의 개수는 $${p.e}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2815":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 6), l = randInt(7, 12);\n      const ans = l + 2 * r;\n      const s1 = svgCone(`${r} cm`, '', `${l} cm`, {W:150, H:155});\n      const s2 = svgSolidNet('cone', {lLbl:'a cm', arcLbl:'bπ cm', W:200, H:155});\n      const fig = svgPanelRow([s1, s2], ['원뿔', '전개도'], {cellW:190, cellH:165});\n      return {\n        stem: `다음 그림은 원뿔과 그 전개도이다. 이때 $a+b$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `부채꼴의 반지름은 모선의 길이와 같으므로 $a=${l}$이고, 호의 길이는 밑면의 둘레 $2\\\\pi\\\\times${r}=${2*r}\\\\pi$이므로 $b=${2*r}$이다.\\n따라서 $a+b=${l}+${2*r}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2817":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([6,7,8,9,10]);\n      const e = 2 * n;\n      const ans = 2 * (n + 1);\n      const mc = numChoices(ans, [-3,-2,-1,1,2]);\n      return {\n        stem: `모서리의 개수가 $${e}$인 각뿔의 면의 개수가 $x$, 꼭짓점의 개수가 $y$일 때, $x+y$의 값을 고르시오.`,\n        ...mc,\n        solution: `밑면이 $n$각형이면 $2n=${e}$에서 $n=${n}$이므로 $x=y=${n+1}$이다.\\n따라서 $x+y=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2818":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([8,9,10,11,12,13]);\n      const diff = 3 * n - (n + 2);\n      const ans = 2 * n;\n      return {\n        stem: `모서리와 면의 개수의 차가 $${diff}$인 각뿔대의 꼭짓점의 개수를 구하시오.`,\n        answer: String(ans),\n        solution: `밑면이 $n$각형인 각뿔대의 모서리는 $3n$, 면은 $n+2$개이므로 $3n-(n+2)=${diff}$에서 $2n-2=${diff}$, $n=${n}$이다.\\n따라서 꼭짓점의 개수는 $2n=${ans}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2819":"return (function() {\n                         \nconst _p_res = (function() {\nconst allTri = shuffle(['삼각뿔','정사면체','정팔면체','정이십면체']);\n      const trapLat = shuffle(['삼각뿔대','사각뿔대','오각뿔대','육각뿔대']);\n      const others = shuffle(['사각기둥','사각뿔','오각뿔','오각기둥']);\n      const a = randInt(2, 3), b = randInt(2, 3);\n      const items = shuffle([\n        ...allTri.slice(0,a).map(n=>({n,t:'a'})),\n        ...trapLat.slice(0,b).map(n=>({n,t:'b'})),\n        ...others.slice(0, 9-a-b).map(n=>({n,t:'o'}))\n      ]);\n      const ans = 3 * a - b;\n      return {\n        stem: `다음 입체도형 중 모든 면의 모양이 삼각형인 다면체의 개수를 $a$, 옆면의 모양이 직사각형이 아닌 사다리꼴인 다면체의 개수를 $b$라 할 때, $3a-b$의 값을 구하시오.\\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join(' ')}`,\n        answer: String(ans),\n        solution: `모든 면이 삼각형인 다면체는 $${a}$개($a=${a}$), 옆면이 사다리꼴인 각뿔대는 $${b}$개($b=${b}$)이다.\\n따라서 $3a-b=3\\\\times${a}-${b}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2820":"return (function() {\n                         \nconst _p_res = (function() {\nconst revs = shuffle(['구','원뿔','원뿔대','원기둥','반구']);\n      const others = shuffle(['원','오각뿔','정사면체','직육면체','정이십면체','사각기둥']);\n      const k = randInt(2, 5);\n      const items = shuffle([...revs.slice(0,k), ...others.slice(0,9-k)]);\n      const mc = mcFrom(k, [1,2,3,4,5,6].filter(x=>x!==k).slice(0,4), x=>`$${x}$`);\n      return {\n        stem: `다음 도형 중에서 회전체의 개수를 고르시오.\\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x}`).join(' ')}`,\n        ...mc,\n        solution: `회전체는 ${revs.slice(0,k).join(', ')}으로 모두 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2821":"return (function() {\n                         \nconst _p_res = (function() {\nconst pairs = [\n        { s3: 'frustum', p2: 'trap' },\n        { s3: 'cone', p2: 'rt_tri' },\n        { s3: 'cyl', p2: 'rect' },\n        { s3: 'hollow_cyl', p2: 'rect_offset' },\n        { s3: 'double_cone', p2: 'rt_tri_hyp' }\n      ];\n      const target = pick(pairs);\n      const all5 = shuffle(pairs);\n      const ansIdx = all5.indexOf(target);\n      const fig = svgPanelRow([svg3DRev(target.s3), svgPanelRow(all5.map(x=>svgRev2D(x.p2)), CIRCLED, {cellW:110, cellH:120})], ['[회전체]', ''], {cols:1, cellW:560, cellH:145});\n      return {\n        stem: `다음 그림에서 회전체를 만들기 위해 직선 $l$을 회전축으로 하여 회전시킨 도형을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `주어진 회전체를 만드는 평면도형은 ${CIRCLED[ansIdx]}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2822":"return (function() {\n                         \nconst _p_res = (function() {\nconst top = pick([4, 6, 8]), bot = pick([2, 4]), h = pick([3, 4, 5]);\n      const area = ((top + bot) * h) / 2;\n      const spd = pick([12, 15, 18, 20]), t = pick([3, 4, 5]);\n      const ans = area * spd * t;\n      const fig = svgTrapPrism(`${top} m`, `${bot} m`, `${h} m`, '', '', '');\n      const mc = mcFrom(ans, [ans/2, area*spd, ans+120, ans*2], x=>`$${x}\\\\,\\\\mathrm{m}^{3}$`);\n      return {\n        stem: `다음 그림에서 수로의 단면 모양은 일정하다. 이 수로에 물이 분속 $${spd}\\\\,\\\\mathrm{m}$의 속력으로 흐를 때, $${t}$분 동안 흐른 물의 양을 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `수로 단면의 넓이는 $\\\\dfrac{(${top}+${bot})\\\\times${h}}{2}=${area}\\\\,\\\\mathrm{m}^2$이고, $${t}$분 동안 흐른 길이는 $${spd}\\\\times${t}=${spd*t}\\\\,\\\\mathrm{m}$이다.\\n따라서 물의 양은 $${area}\\\\times${spd*t}=${ans}\\\\,\\\\mathrm{m}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2823":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([4, 6, 8]);\n      const k = pick([2, 3, 4]);\n      const hCone = (2 * r) / k;\n      if (!Number.isInteger(hCone) || hCone < 2) return null;\n      const s1 = svgCone(`${r} cm`, `${hCone} cm`, '', {inverted:true, W:155, H:150});\n      const s2 = svgSphere(`${r} cm`, {W:155, H:150, rPx:42, hemi:true});\n      const fig = svgPanelRow([s1, s2], ['원뿔 잔', '반구 잔'], {cellW:165, cellH:165});\n      return {\n        stem: `다음 그림에서 원뿔 모양의 유리잔에 물을 가득 채워 반구 모양의 유리잔에 부으려고 한다. 유리잔의 두께는 생각하지 않을 때, 몇 번을 부으면 반구 모양의 유리잔이 가득 차는지 구하시오.`,\n        figure: fig,\n        answer: String(k),\n        solution: `원뿔의 부피는 $\\\\dfrac{1}{3}\\\\pi\\\\times${r}^2\\\\times${hCone}$, 반구의 부피는 $\\\\dfrac{2}{3}\\\\pi\\\\times${r}^3$이다.\\n따라서 필요한 횟수는 $\\\\dfrac{2r}{h}=\\\\dfrac{${2*r}}{${hCone}}=${k}$번이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2824":"return (function() {\n                         \nconst _p_res = (function() {\nconst rights = ['삼각뿔 → 삼각형', '사각기둥 → 직사각형', '육각뿔대 → 사다리꼴', '팔각뿔 → 삼각형'];\n      const wrong = pick(['오각뿔대 → 직사각형', '사각기둥 → 사다리꼴', '칠각뿔 → 사각형']);\n      const mc = mcFrom(wrong, rights);\n      return {\n        stem: `다음 중에서 다면체와 그 옆면의 모양을 짝 지은 것으로 옳지 않은 것을 고르시오.`,\n        ...mc,\n        solution: `각뿔대의 옆면은 사다리꼴, 각기둥은 직사각형, 각뿔은 삼각형이므로 옳지 않은 것은 '${wrong}'이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2825":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA);\n      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));\n      return {\n        stem: `한 면의 모양이 ${p.shape}이고 꼭짓점의 개수가 $${p.v}$인 정다면체를 고르시오.`,\n        ...mc,\n        solution: `한 면이 ${p.shape}이고 꼭짓점이 $${p.v}$개인 정다면체는 ${p.name}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2826":"return (function() {\n                         \nconst _p_res = (function() {\nconst c = pick(['정사면체', '정팔면체', '정이십면체']);\n      const mc = mcFrom(c, ['삼각기둥', '정육면체', '오각뿔대', '육각뿔']);\n      return {\n        stem: `다음 중 모든 면이 정삼각형인 다면체를 고르시오.`,\n        ...mc,\n        solution: `모든 면이 합동인 정삼각형으로 이루어진 다면체는 ${c}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2827":"return (function() {\n                         \nconst _p_res = (function() {\nconst trues = [\n        '정사면체의 꼭짓점의 개수는 $4$이다.',\n        '정오각형을 한 면으로 하는 정다면체는 정십이면체이다.',\n        '정사면체, 정육면체, 정십이면체는 한 꼭짓점에 모이는 면의 개수가 서로 같다.',\n        '정다면체는 모두 다섯 종류뿐이다.'\n      ];\n      const bad = pick(['정이십면체에서 한 꼭짓점에 모이는 면의 개수는 $6$이다.', '정팔면체에서 한 꼭짓점에 모이는 면의 개수는 $3$이다.']);\n      const mc = mcFrom(bad, trues);\n      return {\n        stem: `다음 중에서 정다면체에 대한 설명으로 옳지 않은 것을 고르시오.`,\n        ...mc,\n        solution: `정이십면체의 한 꼭짓점에 모이는 면은 $5$개이고, 정팔면체는 $4$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2828":"return (function() {\n                         \nconst _p_res = (function() {\nconst pairs = [\n        { s3: 'cone', p2: 'rt_tri' },\n        { s3: 'cyl', p2: 'rect' },\n        { s3: 'frustum', p2: 'trap' },\n        { s3: 'hemi_cyl', p2: 'tri_qtr' },\n        { s3: 'cyl_cone', p2: 'tri_rect' }\n      ];\n      const target = pick(pairs);\n      const all5 = shuffle(pairs);\n      const ansIdx = all5.indexOf(target);\n      const fig = svgPanelRow([svg3DRev(target.s3), svgPanelRow(all5.map(x=>svgRev2D(x.p2)), CIRCLED, {cellW:110, cellH:120})], ['[회전체]', ''], {cols:1, cellW:560, cellH:145});\n      return {\n        stem: `다음 그림과 같은 회전체는 다음 중 어느 평면도형을 $360^\\\\circ$ 회전시킨 것인지 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `주어진 회전체를 만드는 평면도형은 ${CIRCLED[ansIdx]}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2829":"return (function() {\n                         \nconst _p_res = (function() {\nconst rights = ['원기둥 - 직사각형', '원뿔대 - 등변사다리꼴', '구 - 원', '반구 - 반원'];\n      const wrongPool = [\n        ['원뿔 - 직각삼각형', '원뿔을 회전축을 포함하는 평면으로 자른 단면은 이등변삼각형이다.'],\n        ['원뿔대 - 직사각형', '원뿔대를 회전축을 포함하는 평면으로 자른 단면은 등변사다리꼴이다.'],\n        ['반구 - 원', '반구를 회전축을 포함하는 평면으로 자른 단면은 반원이다.']\n      ];\n      const [wrong, reason] = pick(wrongPool);\n      const mc = mcFrom(wrong, rights);\n      return {\n        stem: `다음 중에서 회전체와 그 회전체를 회전축을 포함하는 평면으로 잘랐을 때 생기는 단면의 모양을 짝지은 것으로 옳지 않은 것을 고르시오.`,\n        ...mc,\n        solution: `${reason}\\n따라서 옳지 않은 것은 '${wrong}'이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2830":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([1, 2]);\n      const trues = [\n        '구를 평면으로 자를 때, 그 단면의 모양은 항상 원이다.',\n        '구의 회전축은 무수히 많다.'\n      ];\n      const falses = [\n        '회전축은 $1$개뿐이다.',\n        '구를 회전축에 수직인 평면으로 자를 때, 그 단면은 모두 합동이다.'\n      ];\n      const list = shuffle([...trues.slice(0,k), ...falses.slice(0, 3-k)]);\n      return {\n        stem: `구에 대한 다음 설명 중 옳은 것은 몇 개인지 구하시오.\\n${list.map((t,i)=>`${KOR_MARKS[i]} ${t}`).join(' ')}`,\n        answer: String(k),\n        solution: `구는 회전축이 무수히 많고 어느 평면으로 잘라도 단면은 원이지만, 자르는 위치에 따라 단면의 크기가 다르므로 옳은 것은 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2831":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([3,4,5,6]);\n      const kind = pick(['pyr', 'prism', 'frustum']);\n      const p = polyProps(n, kind);\n      const fig = kind==='pyr'?svgNGonPyramid(n):(kind==='prism'?svgNGonPrism(n):svgNGonFrustum(n));\n      const ans = p.v + p.e;\n      return {\n        stem: `다음 그림에서 ${p.name}의 꼭짓점의 개수를 $a$개, 모서리의 개수를 $b$개라고 할 때, $a+b$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `${p.name}의 꼭짓점은 $a=${p.v}$개, 모서리는 $b=${p.e}$개이므로 $a+b=${p.v}+${p.e}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2832":"return (function() {\n                         \nconst _p_res = (function() {\nconst targetE = pick([10, 12]);\n      const pool = targetE === 10\n        ? [{n:'정육면체',e:12},{n:'오각뿔',e:10},{n:'정팔면체',e:12},{n:'삼각기둥',e:9}]\n        : [{n:'오각기둥',e:15},{n:'육각뿔',e:12},{n:'사각기둥',e:12},{n:'삼각뿔',e:6}];\n      const items = shuffle(pool);\n      const okMarks = items.map((x,i)=>x.e===targetE?KOR_PLAIN[i]:null).filter(Boolean).join(', ');\n      const wrongs = [];\n      for (let t=0; t<15; t++) {\n        const sub = shuffle(KOR_PLAIN.slice(0,4)).slice(0, pick([1,2])).sort((a,b)=>KOR_PLAIN.indexOf(a)-KOR_PLAIN.indexOf(b)).join(', ');\n        if (sub !== okMarks && !wrongs.includes(sub)) wrongs.push(sub);\n      }\n      const mc = mcFrom(okMarks, wrongs.slice(0,4));\n      return {\n        stem: `다음 다면체 중 모서리가 $${targetE}$개인 것을 빠짐없이 고르시오.\\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join(' ')}`,\n        ...mc,\n        solution: `모서리가 $${targetE}$개인 다면체는 ${items.filter(x=>x.e===targetE).map(x=>x.n).join(', ')}이므로 ${okMarks}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2833":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA);\n      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));\n      return {\n        stem: `각 면이 모두 합동인 ${p.shape}이고 한 꼭짓점에 모인 면의 개수가 $${p.deg}$인 정다면체의 이름을 고르시오.`,\n        ...mc,\n        solution: `한 꼭짓점에 ${p.shape} 면이 $${p.deg}$개 모이는 정다면체는 ${p.name}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2834":"return (function() {\n                         \nconst _p_res = (function() {\nconst pairs = [\n        { p2: 'trap', name: '원뿔대' },\n        { p2: 'rect', name: '원기둥' },\n        { p2: 'rt_tri', name: '원뿔' },\n        { p2: 'semi', name: '구' }\n      ];\n      const t = pick(pairs);\n      const fig = svgRev2D(t.p2);\n      const mc = mcFrom(t.name, ['원기둥','원뿔','원뿔대','구','사각뿔'].filter(x=>x!==t.name));\n      return {\n        stem: `다음 그림에서 도형을 직선 $l$을 회전축으로 하여 $360^\\\\circ$만큼 회전시킨 회전체의 이름을 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `주어진 평면도형을 직선 $l$을 축으로 한 바퀴 회전시키면 ${t.name}이 생긴다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2835":"return (function() {\n                         \nconst _p_res = (function() {\nconst pairs = [\n        { s3: 'cyl_cone', p2: 'tri_rect' },\n        { s3: 'frustum', p2: 'trap' },\n        { s3: 'hollow_cyl', p2: 'rect_offset' },\n        { s3: 'cone', p2: 'rt_tri' },\n        { s3: 'cyl', p2: 'rect' }\n      ];\n      const target = pick(pairs);\n      const all5 = shuffle(pairs);\n      const ansIdx = all5.indexOf(target);\n      const fig = svgPanelRow([svg3DRev(target.s3), svgPanelRow(all5.map(x=>svgRev2D(x.p2)), CIRCLED, {cellW:110, cellH:120})], ['[입체도형]', ''], {cols:1, cellW:560, cellH:145});\n      return {\n        stem: `다음 그림에서 입체도형을 만들기 위해 회전시킨 평면도형을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `주어진 입체도형을 만드는 평면도형은 ${CIRCLED[ansIdx]}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2836":"return (function() {\n                         \nconst _p_res = (function() {\nconst cases = [\n        { svg: svgConeFrustum('','','',''), name: '원뿔대', ans: '사다리꼴' },\n        { svg: svgCone('','',''), name: '원뿔', ans: '이등변삼각형' },\n        { svg: svgCylinder('',''), name: '원기둥', ans: '직사각형' }\n      ];\n      const c = pick(cases);\n      const mc = mcFrom(c.ans, ['원','사다리꼴','이등변삼각형','직사각형','정삼각형'].filter(x=>x!==c.ans));\n      return {\n        stem: `다음 그림에서 ${c.name}을 회전축을 포함하는 평면으로 자를 때 생기는 단면의 모양을 고르시오.`,\n        figure: c.svg,\n        ...mc,\n        solution: `${c.name}을 회전축을 포함하는 평면으로 자르면 단면의 모양은 ${c.ans}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2837":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([2, 3]);\n      const trues = [\n        '사각기둥의 두 밑면은 서로 합동이다.',\n        '오각뿔대의 옆면은 사다리꼴이다.',\n        '삼각뿔의 옆면은 삼각형이다.'\n      ];\n      const falses = [\n        '원기둥의 옆면은 원이다.',\n        '오각뿔의 옆면은 모두 정삼각형이다.',\n        '각뿔대의 두 밑면은 서로 합동이다.'\n      ];\n      const items = shuffle([...trues.slice(0,k), ...falses.slice(0,5-k)]);\n      return {\n        stem: `다음 설명 중 옳은 설명은 모두 몇 개인지 구하시오.\\n${items.map((t,i)=>`${KOR_MARKS[i]} ${t}`).join(' ')}`,\n        answer: String(k),\n        solution: `각기둥의 두 밑면은 합동, 각뿔대의 옆면은 사다리꼴, 각뿔의 옆면은 삼각형이므로 옳은 것은 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2838":"return (function() {\n                         \nconst _p_res = (function() {\nconst targetF = pick([6, 7]);\n      const pool = [\n        polyProps(4,'pyr'), polyProps(6,'pyr'), polyProps(5,'pyr'),\n        polyProps(6,'prism'), polyProps(4,'prism'), polyProps(3,'prism'),\n        polyProps(5,'prism'), polyProps(4,'frustum')\n      ];\n      const chosen = shuffle(pool).slice(0, 6);\n      const ans = chosen.filter(x=>x.f===targetF).length;\n      return {\n        stem: `다음 중에서 ${kFaceName(targetF)}인 도형의 개수를 구하시오.\\n${chosen.map((x,i)=>`${KOR_MARKS[i]} ${x.name}`).join(' ')}`,\n        answer: String(ans),\n        solution: `면의 개수가 $${targetF}$개인 도형은 ${chosen.filter(x=>x.f===targetF).map(x=>x.name).join(', ')}으로 모두 $${ans}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2839":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([4,5,6,7]);\n      const kind = pick(['prism','pyr','frustum']);\n      const p = polyProps(n, kind);\n      return {\n        stem: `${p.name}의 면의 개수를 $a$개, 꼭짓점의 개수를 $b$개, 모서리의 개수를 $c$개라고 할 때, $a+b-c$의 값을 구하시오.`,\n        answer: '2',\n        solution: `${p.name}에서 $a=${p.f}$, $b=${p.v}$, $c=${p.e}$이므로 $a+b-c=${p.f}+${p.v}-${p.e}=2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2840":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([6,7,8,9,10]);\n      const f = n + 2;\n      const ans = 3 * n + 2 * n;\n      return {\n        stem: `면의 개수가 $${f}$인 각뿔대의 모서리의 개수와 꼭짓점의 개수의 합을 구하시오.`,\n        answer: String(ans),\n        solution: `면이 $${f}$개인 각뿔대는 밑면이 $${n}$각형이므로 모서리는 $3\\\\times${n}=${3*n}$개, 꼭짓점은 $2\\\\times${n}=${2*n}$개이다.\\n따라서 합은 $${3*n}+${2*n}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2841":"return (function() {\n                         \nconst _p_res = (function() {\nconst sumFace = pick([7, 9, 10]);\n      const a = randInt(1, 3), b = randInt(4, 6);\n      const oppA = sumFace - a, oppB = sumFace - b;\n      const ans = oppA + oppB;\n      const cells = [[1,0,String(a)],[1,1,'2'],[0,1,String(b)],[2,1,'㉠'],[1,2,'4'],[1,3,'㉡']];\n                                                                                                                                     \n      const cells2 = [[1,0,'5'],[1,1,String(a)],[0,1,String(b)],[2,1,'㉠'],[1,2,'4'],[1,3,'㉡']];\n      const fig = svgPlatonicNet('cube_dice', {cells: cells2});\n      return {\n        stem: `다음 그림과 같은 전개도로 정육면체를 만들었다. 마주 보는 두 면의 수의 합이 모두 $${sumFace}$로 같을 때, ㉠과 ㉡에 들어갈 수의 합을 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `전개도를 접었을 때 ㉠은 $${b}$와 마주 보므로 $㉠=${sumFace}-${b}=${oppB}$이고, ㉡은 $${a}$와 마주 보므로 $㉡=${sumFace}-${a}=${oppA}$이다.\\n따라서 $㉠+㉡=${oppB}+${oppA}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2842":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA);\n      const mc = mcFrom(p.name, PLATONIC_DATA.filter(x=>x.name!==p.name).map(x=>x.name));\n      return {\n        stem: `다음 조건을 모두 만족하는 정다면체를 고르시오.\\n한 꼭짓점에 모인 면의 개수는 $${p.deg}$이고, 꼭짓점의 개수는 $${p.v}$이며, 면은 ${p.shape}이다.`,\n        ...mc,\n        solution: `조건을 만족하는 정다면체는 ${p.name}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2843":"return (function() {\n                         \nconst _p_res = (function() {\nconst pairs = [\n        { p2: 'trap_offset', s3: 'cyl_frustum' },\n        { p2: 'rect_offset', s3: 'hollow_cyl' },\n        { p2: 'tri_rect', s3: 'cyl_cone' },\n        { p2: 'trap', s3: 'frustum' },\n        { p2: 'rt_tri_hyp', s3: 'double_cone' }\n      ];\n      const target = pick(pairs);\n      const all5 = shuffle(pairs);\n      const ansIdx = all5.indexOf(target);\n      const fig = svgPanelRow([svgRev2D(target.p2), svgPanelRow(all5.map(x=>svg3DRev(x.s3)), CIRCLED, {cellW:115, cellH:120})], ['[평면도형]', ''], {cols:1, cellW:580, cellH:145});\n      return {\n        stem: `다음 그림에서 평면도형을 직선 $l$을 축으로 하여 한 바퀴 회전시킬 때 생기는 입체도형을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `평면도형을 직선 $l$을 축으로 한 바퀴 회전시키면 ${CIRCLED[ansIdx]}와 같은 입체도형이 생긴다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2844":"return (function() {\n                         \nconst _p_res = (function() {\nconst pairs = [\n        { s3: 'hollow_cyl', p2: 'rect_offset', name: '속이 빈 원기둥' },\n        { s3: 'cyl_frustum', p2: 'trap_offset', name: '가운데가 뚫린 원뿔대' },\n        { s3: 'frustum', p2: 'trap', name: '원뿔대' },\n        { s3: 'cyl_cone', p2: 'tri_rect', name: '원기둥과 원뿔' },\n        { s3: 'cone', p2: 'rt_tri', name: '원뿔' }\n      ];\n      const target = pairs[1];\n      const all5 = shuffle(pairs);\n      const ansIdx = all5.indexOf(target);\n      const fig = svgPanelRow([svg3DRev(target.s3), svgPanelRow(all5.map(x=>svgRev2D(x.p2)), CIRCLED, {cellW:110, cellH:120})], ['[회전체]', ''], {cols:1, cellW:560, cellH:145});\n      return {\n        stem: `다음 그림과 같은 회전체를 만들기 위해 직선 $l$을 축으로 하여 평면도형을 한 바퀴 회전시키려고 한다. 이때 회전시킬 평면도형을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `회전축에서 떨어진 도형을 회전해야 안쪽이 빈 형태가 생기므로 알맞은 평면도형은 ${CIRCLED[ansIdx]}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2845":"return (function() {\n                         \nconst _p_res = (function() {\nconst rights = ['원기둥-직사각형', '구-원', '원뿔-이등변삼각형', '원뿔대-사다리꼴'];\n      const wrongPool = [\n        ['반구-원', '반구를 회전축을 포함하는 평면으로 자른 단면은 반원이다.'],\n        ['원뿔-삼각뿔', '원뿔을 회전축을 포함하는 평면으로 자른 단면은 이등변삼각형이다.'],\n        ['원기둥-원', '원기둥을 회전축을 포함하는 평면으로 자른 단면은 직사각형이다.']\n      ];\n      const [wrong, reason] = pick(wrongPool);\n      const mc = mcFrom(wrong, rights);\n      return {\n        stem: `다음 중 회전체와 회전축을 포함하는 평면으로 자를 때 생기는 단면의 모양을 잘못 짝 지은 것을 고르시오.`,\n        ...mc,\n        solution: `${reason}\\n따라서 '${wrong}'은 옳지 않다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2846":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([2, 3]);\n      const trues = [\n        '회전축을 포함하는 평면으로 자른 단면은 항상 서로 합동이다.',\n        '회전축에 수직인 평면으로 자른 단면의 경계는 항상 원이다.'\n      ];\n      const falses = [\n        '회전체의 회전축은 한 개뿐이다.',\n        '원기둥을 회전축을 포함하는 평면으로 자른 단면은 원이다.',\n        '원뿔을 회전축에 수직인 평면으로 자른 단면은 항상 합동이다.'\n      ];\n      const items = shuffle([...trues.slice(0,4-k), ...falses.slice(0,k)]);\n      return {\n        stem: `회전체에 대한 설명 중 옳지 않은 것의 개수를 구하시오.\\n${items.map((t,i)=>`${KOR_MARKS[i]} ${t}`).join(' ')}`,\n        answer: String(k),\n        solution: `구의 회전축은 무수히 많고, 원기둥의 축 포함 단면은 직사각형이므로 옳지 않은 것은 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2847":"return (function() {\n                         \nconst _p_res = (function() {\nconst polys = shuffle(['육각기둥','직육면체','삼각뿔대','정팔면체','오각뿔']);\n      const nonPolys = shuffle(['구','원뿔대','원기둥','원뿔','반구']);\n      const k = randInt(3, 5);\n      const items = shuffle([...polys.slice(0,k).map(x=>({n:x,ok:true})), ...nonPolys.slice(0,6-k).map(x=>({n:x,ok:false}))]);\n      return {\n        stem: `다음 도형 중에서 다면체인 것의 개수를 구하시오.\\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join(' ')}`,\n        answer: String(k),\n        solution: `다면체는 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}으로 모두 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2848":"return (function() {\n                         \nconst _p_res = (function() {\nconst rights = ['정육면체 - 정사각형', '정육각뿔대 - 사다리꼴', '정사면체 - 정삼각형', '정삼각뿔 - 이등변삼각형'];\n      const wrong = '정사각기둥 - 정사각형';\n      const mc = mcFrom(wrong, rights);\n      return {\n        stem: `다음 중 입체도형과 그 도형의 옆면 모양을 짝지은 것으로 옳지 않은 것을 고르시오.`,\n        ...mc,\n        solution: `정사각기둥의 옆면은 직사각형이지 항상 정사각형인 것은 아니다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2849":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([10, 12, 14, 15, 16]);\n      const e = 2 * n;\n      const ans = 2 * (n + 1);\n      const mc = numChoices(ans, [-4,-2,2,4]);\n      return {\n        stem: `모서리의 개수가 $${e}$개인 각뿔의 면의 개수를 $a$개, 꼭짓점의 개수를 $b$개라 할 때, $a+b$의 값을 고르시오.`,\n        ...mc,\n        solution: `밑면이 $n$각형인 각뿔에서 $2n=${e}$이므로 $n=${n}$이다.\\n따라서 $a=b=${n+1}$이므로 $a+b=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2850":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([6,7,8]);\n      const trues = [\n        '삼각뿔대는 오면체이다.',\n        '사각뿔의 옆면의 모양은 삼각형이다.',\n        '오각뿔대의 옆면의 모양은 사다리꼴이다.',\n        '팔각뿔은 면의 개수와 꼭짓점의 개수가 같다.'\n      ];\n      const bad = `${kPolyName(n,'prism')}의 모서리의 개수는 $${3*n+1}$개이다.`;\n      const mc = mcFrom(bad, trues);\n      return {\n        stem: `다음 중 다면체에 대한 설명으로 옳지 않은 것을 고르시오.`,\n        ...mc,\n        solution: `${kPolyName(n,'prism')}의 모서리의 개수는 $3\\\\times${n}=${3*n}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2851":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([3, 4, 5]);\n      const ans = PLATONIC_DATA.filter(x=>x.deg!==k).length;\n      return {\n        stem: `다음 정다면체 중 한 꼭짓점에 모이는 면의 개수가 $${k}$개가 아닌 것의 개수를 구하시오.\\n정사면체, 정육면체, 정팔면체, 정십이면체, 정이십면체`,\n        answer: String(ans),\n        solution: `한 꼭짓점에 모이는 면의 개수가 $${k}$개인 정다면체는 $${5-ans}$개이므로 아닌 것은 $${ans}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2852":"return (function() {\n                         \nconst _p_res = (function() {\nconst revs = shuffle(['구','원뿔대','원기둥','원뿔']);\n      const nonRevs = shuffle(['사각뿔대','정육면체','육각기둥','오각뿔']);\n      const items = shuffle([...revs.slice(0,3).map(x=>({n:x,ok:true})), ...nonRevs.slice(0,3).map(x=>({n:x,ok:false}))]);\n      const okMarks = items.map((x,i)=>x.ok?KOR_PLAIN[i]:null).filter(Boolean).join(', ');\n      const wrongs = [];\n      for (let t=0; t<15; t++) {\n        const sub = shuffle(KOR_PLAIN.slice(0,6)).slice(0, pick([2,3])).sort((a,b)=>KOR_PLAIN.indexOf(a)-KOR_PLAIN.indexOf(b)).join(', ');\n        if (sub !== okMarks && !wrongs.includes(sub)) wrongs.push(sub);\n      }\n      const mc = mcFrom(okMarks, wrongs.slice(0,4));\n      return {\n        stem: `다음 도형 중에서 회전체인 도형만을 모두 나열한 것을 고르시오.\\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join(' ')}`,\n        ...mc,\n        solution: `회전체는 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}이므로 ${okMarks}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2853":"return (function() {\n                         \nconst _p_res = (function() {\nconst kind = pick(['rect_offset', 'rect']);\n      const okShape = kind === 'rect_offset' ? 'ring' : 'circle';\n      const shapes = shuffle([okShape, 'rect', 'tri', 'trap', okShape==='ring'?'circle':'ring']);\n      const ansIdx = shapes.indexOf(okShape);\n      const fig = svgPanelRow([svgRev2D(kind), svgPanelRow(shapes.map(k=>svgShape2D(k)), CIRCLED, {cellW:105, cellH:105})], ['[평면도형]', ''], {cols:1, cellW:540, cellH:130});\n      return {\n        stem: `다음 그림과 같은 평면도형을 직선 $l$을 축으로 하여 $360^\\\\circ$ 회전시킬 때 생기는 입체도형을 회전축에 수직인 평면으로 자른 단면을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `회전축에 수직인 평면으로 자른 단면은 ${kind==='rect_offset'?'도넛(고리)':'원'} 모양이므로 ${CIRCLED[ansIdx]}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2854":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 6]);\n      const nSph = pick([2, 3]);\n      const h = 2 * r * nSph;\n      const vCyl = r * r * h;\n      const vSphs = (nSph * 4 * Math.pow(r, 3)) / 3;\n      const ans = vCyl - vSphs;\n      const fig = svgCylinder(`${r} cm`, `${h} cm`, {spheres: nSph, W:170, H:170});\n      return {\n        stem: `다음 그림과 같이 물이 가득 찬 원기둥 모양의 물통 안에 반지름의 길이가 $${r}\\\\,\\\\mathrm{cm}$인 구 모양의 구슬 $${nSph}$개를 꼭 맞도록 넣었다. 구슬을 뺐을 때 물통에 남아 있는 물의 양이 $a\\\\pi\\\\,\\\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `원기둥의 부피는 $\\\\pi\\\\times${r}^2\\\\times${h}=${vCyl}\\\\pi$, 구슬 $${nSph}$개의 부피는 $${nSph}\\\\times\\\\dfrac{4}{3}\\\\pi\\\\times${r}^3=${vSphs}\\\\pi$이다.\\n따라서 남은 물의 양은 $${vCyl}\\\\pi-${vSphs}\\\\pi=${ans}\\\\pi$이므로 $a=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2855":"return (function() {\n                         \nconst _p_res = (function() {\nconst nonPoly = pick(['원뿔대', '원기둥', '원뿔', '구', '반구']);\n      const mc = mcFrom(nonPoly, ['삼각기둥', '정사면체', '육각뿔', '직육면체']);\n      return {\n        stem: `다음 중 다면체가 아닌 입체도형을 고르시오.`,\n        ...mc,\n        solution: `${nonPoly}는 곡면을 포함하므로 다면체가 아니다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2856":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([2, 3]);\n      const trues = ['삼각기둥-직사각형', '사각뿔-삼각형', '사각뿔대-사다리꼴'];\n      const falses = ['삼각뿔-사각형', '오각기둥-오각형', '육각뿔대-삼각형'];\n      const items = shuffle([...trues.slice(0,k), ...falses.slice(0,5-k)]);\n      return {\n        stem: `다음 중 각 다면체와 옆면의 모양이 옳게 짝지어진 것의 개수를 구하시오.\\n${items.map((t,i)=>`${CIRCLED[i]} ${t}`).join(' ')}`,\n        answer: String(k),\n        solution: `기둥의 옆면은 직사각형, 뿔은 삼각형, 뿔대는 사다리꼴이므로 옳은 것은 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2857":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([5,6,7,8]);\n      const p = polyProps(n, 'prism');\n      const ans = p.e - p.f;\n      return {\n        stem: `꼭짓점의 개수가 $${p.v}$개인 각기둥의 면의 개수를 $a$개, 모서리의 개수를 $b$개라 할 때, $b-a$의 값을 구하시오.`,\n        answer: String(ans),\n        solution: `꼭짓점이 $2n=${p.v}$이므로 $n=${n}$각기둥이다.\\n면은 $a=${p.f}$개, 모서리는 $b=${p.e}$개이므로 $b-a=${p.e}-${p.f}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2858":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([2, 3]);\n      const trues = [\n        '두 밑면은 서로 평행하다.',\n        '삼각뿔대는 삼각뿔보다 꼭짓점의 개수가 $2$개 더 많다.',\n        '사각뿔대는 사각뿔보다 면의 개수가 $1$개 더 많다.'\n      ];\n      const falses = [\n        '두 밑면은 합동이다.',\n        '옆면은 삼각형이다.',\n        '옆면은 직사각형이다.'\n      ];\n      const items = shuffle([...trues.slice(0,k), ...falses.slice(0,5-k)]);\n      return {\n        stem: `다음 중 각뿔대에 대한 설명 중 옳은 것의 개수를 구하시오.\\n${items.map((t,i)=>`${CIRCLED[i]} ${t}`).join(' ')}`,\n        answer: String(k),\n        solution: `각뿔대의 두 밑면은 평행하지만 합동은 아니며 옆면은 사다리꼴이다.\\n따라서 옳은 설명은 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2859":"return (function() {\n                         \nconst _p_res = (function() {\nconst trues = [\n        '정다면체의 각 면은 항상 합동이다.',\n        '각 꼭짓점에 모이는 면의 개수는 모두 같다.',\n        '정다면체 중에는 평행한 면을 가진 것도 있다.',\n        '정다면체의 면이 될 수 있는 다각형은 정삼각형, 정사각형, 정오각형뿐이다.'\n      ];\n      const bad = pick(['정다면체의 종류는 모두 여섯 가지뿐이다.', '모든 정다면체에는 서로 평행한 면이 있다.']);\n      const mc = mcFrom(bad, trues);\n      return {\n        stem: `다음 중 정다면체에 대한 설명으로 옳지 않은 것을 고르시오.`,\n        ...mc,\n        solution: `정다면체는 $5$가지뿐이며, 정사면체에는 서로 평행한 면이 없다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2860":"return (function() {\n                         \nconst _p_res = (function() {\nconst fig = svgPlatonicNet('octa');\n      const mc = mcFrom('정육면체와 모서리의 개수가 같다.', [\n        '꼭짓점의 개수는 $7$개이다.',\n        '모서리의 개수는 $8$개이다.',\n        '평행한 면이 $3$쌍이다.',\n        '한 꼭짓점에 정삼각형이 $3$개 모여 만들어지는 정다면체이다.'\n      ]);\n      return {\n        stem: `다음 그림과 같은 전개도를 접어서 만들 수 있는 정다면체에 대한 설명으로 옳은 것을 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `전개도는 정팔면체를 나타내며, 정팔면체와 정육면체는 모두 모서리의 개수가 $12$개로 같다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2861":"return (function() {\n                         \nconst _p_res = (function() {\nconst revs = shuffle(['원기둥','원뿔','원뿔대','구','반구']);\n      const nonRevs = shuffle(['육각뿔대','직육면체','정팔면체','삼각기둥']);\n      const k = randInt(2, 4);\n      const items = shuffle([...revs.slice(0,k).map(x=>({n:x,ok:true})), ...nonRevs.slice(0,6-k).map(x=>({n:x,ok:false}))]);\n      return {\n        stem: `다음 입체도형 중 회전체의 개수를 구하시오.\\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join(' ')}`,\n        answer: String(k),\n        solution: `회전체는 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}의 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2862":"return (function() {\n                         \nconst _p_res = (function() {\nconst c = pick(['원뿔-이등변삼각형', '원기둥-직사각형', '원뿔대-등변사다리꼴']);\n      const w = ['원기둥-사다리꼴', '원뿔대-직사각형', '반구-원', '구-직사각형'];\n      const mc = mcFrom(c, w);\n      return {\n        stem: `다음 중 회전체와 회전축을 포함하는 평면으로 잘랐을 때의 단면을 바르게 짝지은 것을 고르시오.`,\n        ...mc,\n        solution: `회전축을 포함하는 평면으로 자르면 '${c}'이 바르게 짝지어진 것이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2863":"return (function() {\n                         \nconst _p_res = (function() {\nconst pairs = [\n        { p2: 'rt_tri_hyp', s3: 'double_cone' },\n        { p2: 'trap', s3: 'frustum' },\n        { p2: 'tri_rect', s3: 'cyl_cone' },\n        { p2: 'rect_offset', s3: 'hollow_cyl' },\n        { p2: 'semi', s3: 'sphere' }\n      ];\n      const target = pairs[0];\n      const all5 = shuffle(pairs);\n      const ansIdx = all5.indexOf(target);\n      const fig = svgPanelRow([svgRev2D(target.p2), svgPanelRow(all5.map(x=>svg3DRev(x.s3)), CIRCLED, {cellW:115, cellH:120})], ['[평면도형]', ''], {cols:1, cellW:580, cellH:145});\n      return {\n        stem: `다음 그림과 같은 평면도형을 직선 $l$을 축으로 하여 $360^\\\\circ$만큼 회전시킬 때 생기는 입체도형을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `빗변을 회전축으로 돌리면 밑면을 맞댄 두 원뿔 모양인 ${CIRCLED[ansIdx]}이 생긴다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2864":"return (function() {\n                         \nconst _p_res = (function() {\nconst polys = shuffle(['사각뿔','오각기둥','정육면체','삼각뿔대','팔각뿔']);\n      const others = shuffle(['원뿔','육각형','원기둥','오각형','구']);\n      const items = shuffle([...polys.slice(0,4).map(x=>({n:x,ok:true})), ...others.slice(0,4).map(x=>({n:x,ok:false}))]);\n      const okMarks = items.map((x,i)=>x.ok?KOR_PLAIN[i]:null).filter(Boolean).join(', ');\n      const wrongs = [];\n      for (let t=0; t<20; t++) {\n        const sub = shuffle(KOR_PLAIN.slice(0,8)).slice(0,4).sort((a,b)=>KOR_PLAIN.indexOf(a)-KOR_PLAIN.indexOf(b)).join(', ');\n        if (sub !== okMarks && !wrongs.includes(sub)) wrongs.push(sub);\n      }\n      const mc = mcFrom(okMarks, wrongs.slice(0,4));\n      return {\n        stem: `다음 도형 중 다면체인 것만 모은 것을 고르시오.\\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.n}`).join(' ')}`,\n        ...mc,\n        solution: `다각형인 면으로만 이루어진 입체도형은 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}이므로 ${okMarks}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2865":"return (function() {\n                         \nconst _p_res = (function() {\nconst f = pick([7, 8, 9]);\n      const c = `${kPolyName(f-1,'pyr')}, ${kPolyName(f-2,'prism')}`;\n      const w = [\n        `${kPolyName(4,'pyr')}, ${kPolyName(6,'prism')}`,\n        `${kPolyName(5,'pyr')}, ${kPolyName(3,'prism')}`,\n        `${kPolyName(6,'frustum')}, ${kPolyName(5,'prism')}`,\n        `${kPolyName(3,'frustum')}, ${kPolyName(4,'prism')}`\n      ];\n      const mc = mcFrom(c, w);\n      return {\n        stem: `다음 중 ${kFaceName(f)}끼리 짝지어진 것을 고르시오.`,\n        ...mc,\n        solution: `${kPolyName(f-1,'pyr')}과 ${kPolyName(f-2,'prism')}은 모두 면의 개수가 $${f}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2866":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([5,6,7,8,9]);\n      const diag = (n * (n - 3)) / 2;\n      const p = polyProps(n, 'prism');\n      const ans = p.v + p.f;\n      const mc = numChoices(ans, [-3,-1,1,3]);\n      return {\n        stem: `대각선의 총 개수가 $${diag}$개인 다각형을 밑면으로 하는 각기둥의 꼭짓점 수를 $a$, 면의 수를 $b$라 할 때, $a+b$의 값을 고르시오.`,\n        ...mc,\n        solution: `$\\\\dfrac{n(n-3)}{2}=${diag}$이므로 밑면은 $${n}$각형이다.\\n${p.name}의 꼭짓점은 $a=${p.v}$, 면은 $b=${p.f}$이므로 $a+b=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2867":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([4,5,6,7]);\n      const p = polyProps(n, 'pyr');\n      const mc = mcFrom(p.name, [kPolyName(n-1,'pyr'), kPolyName(n+1,'pyr'), kPolyName(n,'prism'), kPolyName(n-1,'prism')]);\n      return {\n        stem: `면의 개수가 $${p.f}$개이고, 옆면의 모양이 이등변삼각형이며, 모서리의 개수가 $${p.e}$개인 다면체가 있다. 이 다면체의 이름을 고르시오.`,\n        ...mc,\n        solution: `옆면이 삼각형이고 모서리가 $2n=${p.e}$개인 각뿔은 밑면이 $${n}$각형인 ${p.name}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2868":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([2, 3, 4]);\n      const trues = ['정육면체-정사각형', '정팔면체-정삼각형', '정십이면체-정오각형', '정사면체-정삼각형'];\n      const falses = ['정사면체-정사각형', '정이십면체-정팔각형', '정십이면체-정육각형'];\n      const items = shuffle([...trues.slice(0,k), ...falses.slice(0,5-k)]);\n      return {\n        stem: `다음은 정다면체와 그 다면체의 각 면의 모양을 짝지은 것이다. 옳게 짝지은 것의 개수를 구하시오.\\n${items.map((t,i)=>`${KOR_MARKS[i]} ${t}`).join(' ')}`,\n        answer: String(k),\n        solution: `정사면체·정팔면체·정이십면체는 정삼각형, 정육면체는 정사각형, 정십이면체는 정오각형이므로 옳은 것은 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2869":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA.filter(x=>x.net==='octa'||x.net==='dodeca'||x.net==='icosa'));\n      const fig = svgPlatonicNet(p.net);\n      const ans = p.v + p.e + p.deg;\n      return {\n        stem: `다음 그림에서 전개도를 접어 만들 수 있는 정다면체의 꼭짓점 수를 $a$, 모서리 수를 $b$, 한 꼭짓점에 모이는 면의 수를 $c$라 할 때, $a+b+c$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `전개도는 ${p.name}이므로 $a=${p.v}$, $b=${p.e}$, $c=${p.deg}$이다.\\n따라서 $a+b+c=${p.v}+${p.e}+${p.deg}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2870":"return (function() {\n                         \nconst _p_res = (function() {\nconst pairs = [\n        { p2: 'rect', s3: 'cyl', name: '원기둥' },\n        { p2: 'rt_tri', s3: 'cone', name: '원뿔' },\n        { p2: 'trap', s3: 'frustum', name: '원뿔대' },\n        { p2: 'rt_tri_hyp', s3: 'double_cone', name: '두 원뿔을 맞댄 도형' },\n        { p2: 'semi', s3: 'sphere', name: '구' }\n      ];\n      const chosen = shuffle(pairs);\n      const badIdx = randInt(0,4);\n      const wrong3D = pick(pairs.filter(x=>x.s3!==chosen[badIdx].s3));\n      const cells = chosen.map((it,i)=>svgPanelRow([svgRev2D(it.p2,{W:110,H:110}), svg3DRev(i===badIdx?wrong3D.s3:it.s3)], ['',''], {cols:1, cellW:115, cellH:105}));\n      const fig = svgPanelRow(cells, CIRCLED, {cols:5, cellW:120, cellH:235});\n      return {\n        stem: `다음 그림에서 각 평면도형을 직선 $l$을 축으로 하여 $360^\\\\circ$ 회전시킨 회전체의 겨냥도가 잘못 짝지어진 것을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[badIdx],\n        solution: `${CIRCLED[badIdx]}의 평면도형을 회전하면 ${chosen[badIdx].name} 모양이 되어야 하므로 옳지 않다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2871":"return (function() {\n                         \nconst _p_res = (function() {\nconst valids = ['circle', 'ellipse', 'tri', 'parabola'];\n      const bad = 'rect';\n      const all5 = shuffle([...valids, bad]);\n      const ansIdx = all5.indexOf(bad);\n      const fig = svgPanelRow([svgCone('','','',{W:130,H:115}), svgPanelRow(all5.map(k=>svgShape2D(k)), CIRCLED, {cellW:105, cellH:105})], ['[원뿔]', ''], {cols:1, cellW:540, cellH:130});\n      return {\n        stem: `다음 그림에서 원뿔을 한 평면으로 잘랐을 때 생기는 단면으로 알맞지 않은 것을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `원뿔의 단면은 원, 타원, 이등변삼각형, 포물선이 될 수 있으며 직사각형(${CIRCLED[ansIdx]})은 될 수 없다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2872":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([2, 4]);\n      const hW = pick([3, 4]);\n      const hTot = hW * k;\n      const rTot = pick([6, 8]);\n      const sec1 = k === 2 ? 30 : 15;\n      const totSec = sec1 * Math.pow(k, 3);\n      const ansMin = totSec / 60;\n      if (!Number.isInteger(ansMin)) return null;\n      const fig = svgCone(`${rTot} cm`, `${hTot} cm`, '', {inverted:true, waterFrac:1/k});\n      return {\n        stem: `다음 그림에서 높이가 $${hTot}\\\\,\\\\mathrm{cm}$이고 윗면 반지름의 길이가 $${rTot}\\\\,\\\\mathrm{cm}$인 원뿔 모양의 그릇에 일정한 속도로 물을 넣는다. 물의 높이가 $${hW}\\\\,\\\\mathrm{cm}$가 되는 데 $${sec1}$초 걸릴 때, 빈 그릇에 물을 가득 채우는 데 걸리는 시간을 분 단위로 구하시오.`,\n        figure: fig,\n        answer: String(ansMin),\n        solution: `높이의 비가 $1:${k}$이므로 부피의 비는 $1:${Math.pow(k,3)}$이다.\\n따라서 전체를 채우는 데 $${sec1}\\\\times${Math.pow(k,3)}=${totSec}$초, 즉 $${ansMin}$분이 걸린다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2873":"return (function() {\n                         \nconst _p_res = (function() {\nconst f = pick([6, 7, 8]);\n      const goods = [polyProps(f-2,'prism'), polyProps(f-1,'pyr')];\n      const bads = [polyProps(f-3,'frustum'), polyProps(f-2,'pyr')];\n      const items = shuffle([...goods, ...bads]);\n      const okMarks = items.map((x,i)=>x.f===f?KOR_PLAIN[i]:null).filter(Boolean).join(', ');\n      const allPairs = ['ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄱ, ㄹ', 'ㄴ, ㄷ', 'ㄴ, ㄹ', 'ㄷ, ㄹ'].filter(p => p !== okMarks);\n      const wrongs = shuffle(allPairs).slice(0, 4);\n      const mc = mcFrom(okMarks, wrongs);\n      return {\n        stem: `다음 입체도형 중 면의 개수가 $${f}$개인 것을 고르시오.\\n${items.map((x,i)=>`${KOR_MARKS[i]} ${x.name}`).join(' ')}`,\n        ...mc,\n        solution: `면이 $${f}$개인 도형은 ${goods.map(x=>x.name).join(', ')}이므로 ${okMarks}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2874":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([4, 5, 6]);\n      const p = polyProps(n, 'frustum');\n      const trues = [\n        `${kFaceName(p.f)}이다.`,\n        `밑면의 모양은 ${p.base}이다.`,\n        '옆면의 모양은 사다리꼴이다.',\n        `면, 꼭짓점, 모서리의 개수의 합은 $${p.f+p.v+p.e}$개이다.`\n      ];\n      const bad = `${kPolyName(n,'pyr')}보다 면의 개수가 $3$개 더 많다.`;\n      const mc = mcFrom(bad, trues);\n      return {\n        stem: `${p.name}에 대한 다음 설명 중 옳지 않은 것을 고르시오.`,\n        ...mc,\n        solution: `${p.name}는 ${kPolyName(n,'pyr')}보다 밑면이 $1$개 더 많아 면의 개수가 $1$개 더 많다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2875":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([4,5,6,7]);\n      const p = polyProps(n, 'pyr');\n      const mc = mcFrom(p.name, [kPolyName(n-1,'pyr'), '직육면체', kPolyName(n+1,'prism'), kPolyName(n,'frustum')]);\n      return {\n        stem: `다음 조건을 모두 만족시키는 입체도형을 고르시오.\\n㈎ 다면체이다. ㈏ 옆면의 모양은 삼각형이다. ㈐ 밑면은 ${p.base}이다.`,\n        ...mc,\n        solution: `옆면이 삼각형이고 밑면이 ${p.base}인 다면체는 ${p.name}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2876":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA);\n      const c = `${p.name}은 한 꼭짓점에 모인 면의 개수가 $${p.deg}$개이다.`;\n      const w = [\n        '정십이면체는 모든 면이 정육각형이다.',\n        '정삼각형으로 만들 수 있는 정다면체는 $5$가지이다.',\n        '합동인 정사각형으로 정팔면체를 만들 수 있다.',\n        '평행한 두 면을 갖는 정다면체는 정육면체, 정십이면체의 $2$개이다.'\n      ];\n      const mc = mcFrom(c, w);\n      return {\n        stem: `다음 중 정다면체에 대한 설명으로 옳은 것을 고르시오.`,\n        ...mc,\n        solution: `${p.name}은 각 면이 ${p.shape}이고 한 꼭짓점에 $${p.deg}$개의 면이 모인다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2877":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([3, 4, 5]);\n      const ans = PLATONIC_DATA.filter(x=>x.deg!==k).length;\n      return {\n        stem: `다음 정다면체 중 한 꼭짓점에 모이는 면의 개수가 $${k}$개가 아닌 것의 개수를 구하시오.\\n① 정사면체 ② 정육면체 ③ 정팔면체 ④ 정십이면체 ⑤ 정이십면체`,\n        answer: String(ans),\n        solution: `한 꼭짓점에 $${k}$개의 면이 모이는 정다면체는 $${5-ans}$개이므로 아닌 것은 $${ans}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2878":"return (function() {\n                         \nconst _p_res = (function() {\nconst revs = shuffle(['반구','원뿔','원기둥','원뿔대','구']);\n      const nonRevs = shuffle(['정육면체','정사면체','삼각뿔','오각뿔대','사각기둥']);\n      const k = randInt(3, 5);\n      const items = shuffle([...revs.slice(0,k).map(x=>({n:x,ok:true})), ...nonRevs.slice(0,8-k).map(x=>({n:x,ok:false}))]);\n      return {\n        stem: `다음 입체도형 중 회전체의 개수를 구하시오.\\n${items.map(x=>x.n).join(' ')}`,\n        answer: String(k),\n        solution: `회전체는 ${items.filter(x=>x.ok).map(x=>x.n).join(', ')}으로 모두 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2879":"return (function() {\n                         \nconst _p_res = (function() {\nconst pairs = [\n        { p2: 'rect', s3: 'cyl', name: '원기둥' },\n        { p2: 'rt_tri', s3: 'cone', name: '원뿔' },\n        { p2: 'semi', s3: 'sphere', name: '구' },\n        { p2: 'trap', s3: 'frustum', name: '원뿔대' },\n        { p2: 'circle_offset', s3: 'torus', name: '도넛 모양 회전체' }\n      ];\n      const badIdx = randInt(0,4);\n      const chosen = shuffle(pairs);\n      const wrong3D = pick(pairs.filter(x=>x.s3!==chosen[badIdx].s3));\n      const cells = chosen.map((it,i)=>svgPanelRow([svgRev2D(it.p2,{W:110,H:110}), svg3DRev(i===badIdx?wrong3D.s3:it.s3)], ['',''], {cols:1, cellW:115, cellH:105}));\n      const fig = svgPanelRow(cells, CIRCLED, {cols:5, cellW:120, cellH:235});\n      return {\n        stem: `다음 그림에서 직선 $l$을 회전축으로 하여 한 바퀴 돌릴 때 생기는 입체도형을 서로 짝지은 것이다. 옳지 않은 것을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[badIdx],\n        solution: `${CIRCLED[badIdx]}의 평면도형을 회전하면 ${chosen[badIdx].name}이 생기므로 제시된 입체도형과 맞지 않는다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2880":"return (function() {\n                         \nconst _p_res = (function() {\nconst valids = ['circle', 'ellipse', 'trap', 'parabola'];\n      const bad = 'tri';\n      const all5 = shuffle([...valids, bad]);\n      const ansIdx = all5.indexOf(bad);\n      const fig = svgPanelRow([svgConeFrustum('','','','',{W:130,H:115}), svgPanelRow(all5.map(k=>svgShape2D(k)), CIRCLED, {cellW:105, cellH:105})], ['[원뿔대]', ''], {cols:1, cellW:540, cellH:130});\n      return {\n        stem: `다음 그림에서 원뿔대를 평면으로 잘랐을 때 나올 수 있는 단면의 모양이 아닌 것을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `원뿔대를 평면으로 자르면 원, 타원, 사다리꼴 등은 생길 수 있으나 삼각형(${CIRCLED[ansIdx]})은 생길 수 없다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2881":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 4, 5]);\n      const ans = randInt(2, 5);\n      const hCyl = randInt(6, 12);\n      const hCone = (3 * hCyl) / ans;\n      if (!Number.isInteger(hCone) || hCone < 3) return null;\n      const s1 = svgCone(`${r} cm`, `${hCone} cm`, '', {inverted:true, W:155, H:150});\n      const s2 = svgCylinder(`${r} cm`, `${hCyl} cm`, {W:155, H:150, rx:38, ry:11});\n      const fig = svgPanelRow([s1, s2], ['원뿔 그릇', '원기둥 그릇'], {cellW:165, cellH:165});\n      return {\n        stem: `다음 그림에서 원뿔 모양의 그릇에 물을 가득 부어 원기둥 모양의 그릇을 채우려고 한다. 원기둥 모양의 그릇을 가득 채우려면 원뿔 모양의 그릇으로 최소한 몇 번 부어야 하는지 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `원뿔의 부피는 $\\\\dfrac{1}{3}\\\\pi\\\\times${r}^2\\\\times${hCone}$, 원기둥의 부피는 $\\\\pi\\\\times${r}^2\\\\times${hCyl}$이다.\\n따라서 필요한 횟수는 $\\\\dfrac{${hCyl}}{${hCone}/3}=${ans}$번이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2882":"return (function() {\n                         \nconst _p_res = (function() {\nconst polys = shuffle(['오각뿔','사각기둥','사각뿔','정사면체','육각뿔대']);\n      const nonPolys = shuffle(['구','원기둥','원뿔','원뿔대','반구']);\n      const k = randInt(3, 5);\n      const items = shuffle([...polys.slice(0,k), ...nonPolys.slice(0,8-k)]);\n      return {\n        stem: `${items.join(', ')} 중 다면체인 것의 개수를 구하시오.`,\n        answer: String(k),\n        solution: `다면체는 ${polys.slice(0,k).join(', ')}의 $${k}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2883":"return (function() {\n                         \nconst _p_res = (function() {\nconst targetF = pick([7, 8]);\n      const pool = [\n        polyProps(6,'pyr'), polyProps(6,'frustum'), polyProps(5,'pyr'), polyProps(5,'prism'),\n        polyProps(7,'pyr'), polyProps(7,'frustum'), polyProps(6,'prism'), polyProps(8,'pyr')\n      ];\n      const chosen = shuffle(pool).slice(0, 5);\n      const ans = chosen.filter(x=>x.f===targetF).length;\n      return {\n        stem: `${chosen.map(x=>x.name).join(', ')} 중 ${kFaceName(targetF)}인 것의 개수를 구하시오.`,\n        answer: String(ans),\n        solution: `면이 $${targetF}$개인 입체도형은 ${chosen.filter(x=>x.f===targetF).map(x=>x.name).join(', ')}으로 $${ans}$개이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2884":"return (function() {\n                         \nconst _p_res = (function() {\nconst n = pick([5, 6]);\n      const kind = pick(['prism', 'pyr', 'frustum']);\n      const p = polyProps(n, kind);\n      const fig = kind==='prism'?svgNGonPrism(n):(kind==='pyr'?svgNGonPyramid(n):svgNGonFrustum(n));\n      const wrongs = [kPolyName(n,'prism'), kPolyName(n,'pyr'), kPolyName(n,'frustum'), kPolyName(n-1,'prism'), kPolyName(n+1,'pyr')].filter(x=>x!==p.name);\n      const mc = mcFrom(p.name, wrongs);\n      return {\n        stem: `다음 그림과 같은 입체도형의 이름을 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `밑면의 모양과 옆면의 형태를 보면 주어진 입체도형은 ${p.name}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2885":"return (function() {\n                         \nconst _p_res = (function() {\nconst trues = [\n        '면의 개수는 $6$개이다.',\n        '꼭짓점의 개수는 $8$개이다.',\n        '모든 면은 서로 합동이다.',\n        '모든 면은 정사각형이다.'\n      ];\n      const bad = pick(['모서리의 개수는 $10$개이다.', '한 꼭짓점에 모이는 면은 $4$개이다.']);\n      const mc = mcFrom(bad, trues);\n      return {\n        stem: `정육면체에 대한 다음 설명 중 옳지 않은 것을 고르시오.`,\n        ...mc,\n        solution: `정육면체는 면 $6$개, 꼭짓점 $8$개, 모서리 $12$개이며 한 꼭짓점에 $3$개의 정사각형이 모인다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2886":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick(PLATONIC_DATA);\n      const ans = p.v - p.deg;\n      const mc = numChoices(ans, [-2,-1,1,2]);\n      return {\n        stem: `${p.name}의 꼭짓점의 개수를 $a$, 한 꼭짓점에 모이는 면의 개수를 $b$라고 할 때, $a-b$의 값을 고르시오.`,\n        ...mc,\n        solution: `${p.name}에서 $a=${p.v}$, $b=${p.deg}$이므로 $a-b=${p.v}-${p.deg}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2887":"return (function() {\n                         \nconst _p_res = (function() {\nconst q = pick([\n        { ask: '한 꼭짓점에 모이는 면의 개수를 모두 더한 값', vals: [3,3,4,3,5], ans: 18 },\n        { ask: '면의 개수를 모두 더한 값', vals: [4,6,8,12,20], ans: 50 },\n        { ask: '꼭짓점의 개수를 모두 더한 값', vals: [4,8,6,20,12], ans: 50 }\n      ]);\n      const mc = numChoices(q.ans, [-4,-2,2,4]);\n      return {\n        stem: `다섯 정다면체에서 ${q.ask}을 고르시오.`,\n        ...mc,\n        solution: `다섯 정다면체(정사면체, 정육면체, 정팔면체, 정십이면체, 정이십면체)의 값을 모두 더하면 $${q.vals.join('+')}=${q.ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2888":"return (function() {\n                         \nconst _p_res = (function() {\nconst pairs = [\n        { p2: 'trap', name: '원뿔대' },\n        { p2: 'rt_tri', name: '원뿔' },\n        { p2: 'rect', name: '원기둥' },\n        { p2: 'semi', name: '구' },\n        { p2: 'rect_offset', name: '속이 빈 원기둥' }\n      ];\n      const all5 = shuffle(pairs);\n      const ansIdx = all5.findIndex(x=>x.p2==='trap');\n      const fig = svgPanelRow(all5.map(x=>svgRev2D(x.p2)), CIRCLED, {cellW:110, cellH:120});\n      return {\n        stem: `다음 그림에서 평면도형을 직선 $l$을 회전축으로 하여 한 바퀴 돌릴 때 생기는 입체도형이 원뿔대인 것을 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `원뿔대를 만들려면 회전축에 수직인 두 밑변을 가진 사다리꼴을 돌려야 하므로 ${CIRCLED[ansIdx]}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2889":"return (function() {\n                         \nconst _p_res = (function() {\nconst c = pick(['원뿔대-사다리꼴', '원기둥-직사각형', '원뿔-이등변삼각형']);\n      const w = ['원기둥-타원', '원뿔-부채꼴', '반구-원', '구-반원'];\n      const mc = mcFrom(c, w);\n      return {\n        stem: `다음 중 회전체와 그 회전체를 회전축을 포함하는 평면으로 자른 단면을 짝지은 것으로 옳은 것을 고르시오.`,\n        ...mc,\n        solution: `회전축을 포함하는 평면으로 자르면 원뿔대는 등변사다리꼴, 원기둥은 직사각형, 원뿔은 이등변삼각형, 구는 원, 반구는 반원이 된다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2890":"return (function() {\n                         \nconst _p_res = (function() {\nconst nets = ['cone_frustum', 'cone', 'cyl', 'tri_prism', 'sq_pyr'];\n      const all5 = shuffle(nets);\n      const ansIdx = all5.indexOf('cone_frustum');\n      const fig = svgPanelRow(all5.map(k=>svgSolidNet(k, {W:130, H:115})), CIRCLED, {cellW:115, cellH:125});\n      return {\n        stem: `다음 그림에서 원뿔대의 전개도를 고르시오.`,\n        figure: fig,\n        answer: CIRCLED[ansIdx],\n        solution: `원뿔대의 전개도는 부채꼴의 일부인 옆면과 크기가 다른 두 원으로 이루어져 있으므로 ${CIRCLED[ansIdx]}이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();"};
  const __M = Object.create(Math);
  const __UID_META = {};
  const __taskUidInfo = value => __UID_META[String(value)] || null;
  const __taskUidStarts = (value,testIndex) => { const m=__taskUidInfo(value); return !!m && m.s.includes(testIndex); };
  const __taskUidEnds = (value,testIndex) => { const m=__taskUidInfo(value); return !!m && m.e.includes(testIndex); };
  const __taskUidIncludes = (value,testIndex) => { const m=__taskUidInfo(value); return !!m && m.i.includes(testIndex); };
  const __taskUidNumber = value => { const m=__taskUidInfo(value); return m&&m.n ? m.n : String(value).split('#').pop(); };
  const __root = {Math:__M,G:{}}; __root.globalThis=__root; __root.window=__root; __root.self=__root;
  __root.__taskUidStarts=__taskUidStarts; __root.__taskUidEnds=__taskUidEnds; __root.__taskUidIncludes=__taskUidIncludes; __root.__taskUidNumber=__taskUidNumber;
  const __ids = Object.keys(__entries);
  const __fns = (new Function('root','globalThis','window','self','Math','__entries','__ids','__taskUidStarts','__taskUidEnds','__taskUidIncludes','__taskUidNumber', 'with(root){\n'+__source+'\nreturn (function(){ const __taskBoundFns=Object.create(null); for(const __taskId of __ids){ __taskBoundFns[__taskId]=eval("(function(seed){"+String.fromCharCode(10)+(((__entries[__taskId].trimStart().startsWith("(")?__entries[__taskId].trimStart().slice(1).trimStart():"").startsWith("function")||(__entries[__taskId].trimStart().startsWith("(")?__entries[__taskId].trimStart().slice(1).trimStart():"").startsWith("async function"))?"return ":"")+__entries[__taskId]+String.fromCharCode(10)+"})"); } return __taskBoundFns; })();\n}'))(__root,__root,__root,__root,__M,__entries,__ids,__taskUidStarts,__taskUidEnds,__taskUidIncludes,__taskUidNumber);
  const __PT = __root.PT, __H = __root.H, __G = __root.G;
  const __rng = seed => { let x = seed >>> 0; return () => { x = (x + 0x6D2B79F5) | 0; let t = x; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const __SH = {"fb_2656":1922455134,"fb_2657":1114903291,"fb_2658":360093586,"fb_2659":3347194173,"fb_2660":4152892914,"fb_2661":3920154134,"fb_2662":3068335825,"fb_2663":2489521570,"fb_2664":3113066494,"fb_2665":3563096173,"fb_2666":2557270131,"fb_2667":4092725648,"fb_2668":183861111,"fb_2669":2127763540,"fb_2670":34730024,"fb_2671":992484593,"fb_2672":2917365234,"fb_2673":3232999204,"fb_2674":3252252601,"fb_2675":1247942037,"fb_2676":2217463320,"fb_2677":2560090740,"fb_2678":2362574583,"fb_2679":2010235068,"fb_2680":3717891188,"fb_2681":532580176,"fb_2682":2668886505,"fb_2683":3923811789,"fb_2684":1888981103,"fb_2685":2014612059,"fb_2686":85549276,"fb_2687":4203602764,"fb_2688":1835941839,"fb_2689":2651110778,"fb_2690":3017639998,"fb_2691":237042172,"fb_2692":3426720666,"fb_2693":3516449677,"fb_2694":849616355,"fb_2695":2497190200,"fb_2696":1445060163,"fb_2697":2825719617,"fb_2698":77786556,"fb_2699":2171120316,"fb_2700":326628058,"fb_2701":199052010,"fb_2702":1718899328,"fb_2703":2050027915,"fb_2704":360589810,"fb_2705":3563764773,"fb_2706":709499457,"fb_2707":1643101260,"fb_2708":2307723534,"fb_2709":1043052436,"fb_2710":2345891217,"fb_2711":3392209255,"fb_2712":2214415876,"fb_2713":777074600,"fb_2714":48632604,"fb_2715":619010577,"fb_2716":288634071,"fb_2717":119603523,"fb_2718":817748436,"fb_2719":887616788,"fb_2720":1266724898,"fb_2721":2762918982,"fb_2722":216971567,"fb_2723":2257358374,"fb_2724":515432195,"fb_2725":906702814,"fb_2726":1876144038,"fb_2727":2315851430,"fb_2728":1999719937,"fb_2729":1502536910,"fb_2730":949927470,"fb_2731":2940202962,"fb_2732":2305445595,"fb_2733":1545394238,"fb_2735":2129568606,"fb_2736":2170382700,"fb_2737":1942335717,"fb_2738":496106274,"fb_2739":1954351288,"fb_2740":3291053227,"fb_2741":2525003812,"fb_2742":4146898824,"fb_2743":1315567317,"fb_2744":2862217404,"fb_2745":417779400,"fb_2746":536994155,"fb_2747":3128039295,"fb_2748":1533854660,"fb_2749":1060478687,"fb_2750":3004359069,"fb_2751":3596240784,"fb_2752":1752545428,"fb_2753":3636059165,"fb_2754":4065423432,"fb_2755":3410420902,"fb_2756":4011502103,"fb_2757":2001275148,"fb_2758":1508977304,"fb_2759":143717363,"fb_2760":963426169,"fb_2761":4009409803,"fb_2762":3535504234,"fb_2763":1469619888,"fb_2764":2193638366,"fb_2765":1486204526,"fb_2766":3998220567,"fb_2767":799868423,"fb_2768":3487420339,"fb_2769":3533952933,"fb_2770":278331191,"fb_2771":767707982,"fb_2772":893117893,"fb_2773":1086472475,"fb_2774":1513757388,"fb_2775":4106210323,"fb_2776":2654693214,"fb_2777":11742481,"fb_2778":3795985551,"fb_2779":543416595,"fb_2780":3179063272,"fb_2781":788973861,"fb_2782":573386472,"fb_2783":1483635964,"fb_2784":3788811636,"fb_2785":3314176226,"fb_2786":223463929,"fb_2787":2407875422,"fb_2788":1132738937,"fb_2789":2595956432,"fb_2790":824935975,"fb_2791":2231062371,"fb_2792":736477392,"fb_2793":260615257,"fb_2794":4241788406,"fb_2795":3153104413,"fb_2796":815011471,"fb_2798":4133783738,"fb_2800":1497862988,"fb_2801":2432753203,"fb_2802":966540613,"fb_2803":1588002608,"fb_2804":4047671705,"fb_2805":3262262274,"fb_2806":1827226766,"fb_2807":3820325473,"fb_2808":3669667165,"fb_2809":4018679164,"fb_2810":255260561,"fb_2811":245166454,"fb_2812":772879727,"fb_2813":637042349,"fb_2814":215394825,"fb_2815":1571903187,"fb_2817":4203575581,"fb_2818":2246883642,"fb_2819":3349330679,"fb_2820":3619861608,"fb_2821":3770399234,"fb_2822":3029168112,"fb_2823":2849161319,"fb_2824":587225645,"fb_2825":819147209,"fb_2826":2380067837,"fb_2827":3219633461,"fb_2828":809469130,"fb_2829":1988569194,"fb_2830":2820248880,"fb_2831":2351919653,"fb_2832":619398377,"fb_2833":673939629,"fb_2834":1485175133,"fb_2835":2057081423,"fb_2836":1508821726,"fb_2837":2545988004,"fb_2838":1903748051,"fb_2839":2327729092,"fb_2840":947255859,"fb_2841":2340844341,"fb_2842":3301871165,"fb_2843":2161694657,"fb_2844":2402627046,"fb_2845":3320157219,"fb_2846":1956251002,"fb_2847":3852203412,"fb_2848":2509114362,"fb_2849":1402012785,"fb_2850":788965950,"fb_2851":1951027333,"fb_2852":966353073,"fb_2853":3745983912,"fb_2854":1912408935,"fb_2855":2087534726,"fb_2856":3783106457,"fb_2857":3957793582,"fb_2858":3325225358,"fb_2859":3971242804,"fb_2860":4142921865,"fb_2861":3649967147,"fb_2862":2705557034,"fb_2863":592906999,"fb_2864":1367222374,"fb_2865":4080427460,"fb_2866":1733045337,"fb_2867":1433873864,"fb_2868":3103006554,"fb_2869":7532511,"fb_2870":956355697,"fb_2871":4245610495,"fb_2872":1003104430,"fb_2873":189042938,"fb_2874":3462526641,"fb_2875":2951049712,"fb_2876":3144065992,"fb_2877":2528283392,"fb_2878":2114310351,"fb_2879":2399082749,"fb_2880":1222940646,"fb_2881":3089129582,"fb_2882":3561737762,"fb_2883":1783435668,"fb_2884":3987614148,"fb_2885":3441952411,"fb_2886":2894093277,"fb_2887":2205200014,"fb_2888":3966307902,"fb_2889":858096900,"fb_2890":342497271};
  REGISTER({unit:"m1_polyhedron", types:__ids.map(id=>({id})), make(id,seed){ const key=String(id); if(!__fns[key]) throw Error('unknown class type '+key); const __callSeed=((Math.imul(seed>>>0,0x9e3779b1)^(__SH[key]>>>0))>>>0); __M.random=__rng(__callSeed); if(__H&&typeof __H.setSeed==='function')__H.setSeed(__callSeed); const raw=__fns[key](__PT,__H,__G,seed); if(!raw) throw Error('empty class output '+key); const make=()=>{const c0=raw.c??raw.choices??null,c=Array.isArray(c0)&&c0.length?c0.map(String):null;let a=raw.a??raw.answer;if(c){const s=String(a??'').trim(),ix='①②③④⑤'.indexOf(s);if(ix>=0)a=ix+1;else if(Number.isInteger(Number(a))&&Number(a)>=1&&Number(a)<=c.length)a=Number(a);else{const j=c.findIndex(x=>x.trim()===s);a=j>=0?j+1:a;}}else a=String(a??'');const f=raw.figure??raw.figure_svg??raw.svg??null;return {question:String(raw.q??raw.stem??raw.question??''),choices:c,answer:a,solution:String(raw.e??raw.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(f):f)};}; const g=__H&&typeof __H.guard==='function'?__H.guard({make:()=>make()}):null; return g?g.make(key,seed):make(); }});
}) (REGISTER);

// ==BLOCK B-end==
