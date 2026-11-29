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

