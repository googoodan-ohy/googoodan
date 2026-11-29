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
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  T.push({
    id: 'solidvol07',
    gen(R) {
      const style = R.int(0, 3);
      if (style === 0) {
        const a = R.int(3, 12);
        const b = R.int(2, 7) * 2;
        const h = R.int(5, 15);
        const base = (a * b) / 2;
        const ans = base * h;
        const figure = {
          tool: 'drawPolyhedron',
          input: {
            kind: 'prism',
            baseOffsets: [{ x: -46, y: 16 }, { x: 46, y: 16 }, { x: -10, y: -18 }],
            height: 82,
            rightAngles: [{ vertex: 'T3', from: 'T1', to: 'T2' }],
            dimensions: [
              { from: 'T1', to: 'T3', label: `${a} cm`, curveOffset: -12, labelOffset: -10 },
              { from: 'T3', to: 'T2', label: `${b} cm`, curveOffset: -12, labelOffset: -10 },
              { from: 'T2', to: 'B2', label: `${h} cm`, curveOffset: -14, labelOffset: -12 }
            ]
          }
        };
        const question = `다음 그림과 같이 밑면이 직각삼각형인 삼각기둥의 부피는 몇 $cm^{3}$인지 구하세요.`;
        const solution = `(밑넓이)$=\\frac{1}{2}\\times ${a}\\times ${b}=${base}$($cm^{2}$)이므로 (부피)$=${base}\\times ${h}=${ans}$($cm^{3}$)이다.`;
        return { question, figure, answer: ans, solution };
      } else if (style === 1 || style === 2) {
        const a = R.int(2, 12);
        const b = style === 1 ? a : R.int(2, 12);
        const h = style === 1 ? a : R.int(3, 14);
        const base = a * b;
        const ans = base * h;
        const figure = {
          tool: 'drawPolyhedron',
          input: {
            kind: 'cuboid', width: 88, height: 82, depthX: 32, depthY: -22,
            rightAngles: [{ vertex: 'F', from: 'E', to: 'G' }, { vertex: 'G', from: 'F', to: 'H' }],
            dimensions: [
              { from: 'F', to: 'G', label: `${a} cm`, curveOffset: 14, labelOffset: 12 },
              { from: 'G', to: 'H', label: `${b} cm`, curveOffset: 12, labelOffset: 12 },
              { from: 'C', to: 'G', label: `${h} cm`, curveOffset: -14, labelOffset: -12 }
            ]
          }
        };
        const question = `다음 그림과 같은 사각기둥의 부피는 몇 $cm^{3}$인지 구하세요.`;
        const solution = `(밑넓이)$=${a}\\times ${b}=${base}$($cm^{2}$), (높이)$=${h}$ cm이므로 (부피)$=${base}\\times ${h}=${ans}$($cm^{3}$)이다.`;
        return { question, figure, answer: ans, solution };
      } else {
        const names = ['삼각기둥', '사각기둥', '오각기둥', '육각기둥'];
        const pName = R.pick(names);
        const base = R.int(12, 45);
        const h = R.int(4, 15);
        const vol = base * h;
        const question = `부피가 $${vol}$ $cm^{3}$이고 밑넓이가 $${base}$ $cm^{2}$인 ${pName}의 높이는 몇 cm인지 구하세요.`;
        const solution = `${pName}의 높이를 $h$ cm라 하면 (부피)$=$(밑넓이)$\\times$(높이)이므로 $${base}\\times h=${vol}$에서 $h=${h}$이다. 따라서 높이는 $${h}$ cm이다.`;
        return { question, answer: h, solution };
      }
    }
  });
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  return {
    unit: 'm1_solidvol',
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

  ;
  ;
  ;
  ;

  ;

  ;

  ;

  ;

  ;

  ;


  ;


  ;


  ;


  ;


  ;


  ;


  ;


  T.push({
    id: 'solidvolb08',
    gen(R) {
      const giveDiam = R.int(0, 1) === 1;
      const r = R.int(2, 11);
      const h = R.int(3, 15);
      const k = r * r * h;
      const correct = `$${k}\\pi$ $cm^{3}$`;
      const wrongs = [
        `$${2 * r * h}\\pi$ $cm^{3}$`,
        `$${2 * r * r + 2 * r * h}\\pi$ $cm^{3}$`,
        `$${r * h * h}\\pi$ $cm^{3}$`,
        `$${2 * k}\\pi$ $cm^{3}$`,
        `$${4 * k}\\pi$ $cm^{3}$`,
        `$${r * r + r * h}\\pi$ $cm^{3}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      const fig = giveDiam
        ? { tool: 'drawRevolutionSolid', input: { shape: 'cylinder', diameterLabel: (2 * r) + ' cm', heightLabel: h + ' cm', diameterOnTop: true } }
        : { tool: 'drawRevolutionSolid', input: { shape: 'cylinder', radiusLabel: r + ' cm', heightLabel: h + ' cm', radiusOnTop: R.int(0, 1) === 1 } };
      return {
        question: '다음 그림과 같은 원기둥의 부피를 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: `밑면인 원의 반지름의 길이가 $${r}$ $cm$이고 높이가 $${h}$ $cm$이므로 부피는 $$\\pi\\times ${r}^{2}\\times ${h}=${k}\\pi$$($cm^{3}$)이다.`
      };
    }
  });


  ;


  ;


  ;


  ;


  ;


  ;


  ;


  ;


  ;

  return {
    unit: 'm1_solidvol',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["solidvolb08"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); R(g); }; })(REGISTER), H);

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

  function drawPyramidScene(aLabel, bLabel, hLabel, slantLabel) {
    const points = {
      O: { x: 140, y: 34 },
      B1: { x: 64, y: 156 },
      B2: { x: 162, y: 156 },
      B3: { x: 208, y: 122 },
      B4: { x: 110, y: 122 },
      H: { x: 136, y: 139 },
      M: { x: 185, y: 139 }
    };
    const polygons = [
      { points: ['O', 'B1', 'B2'], shade: 'gray' },
      { points: ['O', 'B2', 'B3'], shade: 'gray' }
    ];
    const lines = [
      { from: 'B1', to: 'B4', dashed: true },
      { from: 'B4', to: 'B3', dashed: true },
      { from: 'O', to: 'B4', dashed: true }
    ];
    const rightAngles = [];
    const dimensions = [
      { from: 'B1', to: 'B2', label: aLabel, curveOffset: 18, labelOffset: 14 },
      { from: 'B2', to: 'B3', label: bLabel, curveOffset: 18, labelOffset: 16 }
    ];
    const texts = [];
    if (hLabel) {
      lines.push({ from: 'O', to: 'H', dashed: true });
      lines.push({ from: 'H', to: 'M', dashed: true });
      rightAngles.push({ vertex: 'H', from: 'O', to: 'M', size: 7 });
      texts.push({ x: 120, y: 94, text: hLabel, fontSize: 13 });
    }
    if (slantLabel) {
      lines.push({ from: 'O', to: 'M', dashed: true });
      rightAngles.push({ vertex: 'M', from: 'O', to: 'B2', size: 7 });
      dimensions.push({ from: 'O', to: 'M', label: slantLabel, curveOffset: -20, labelOffset: -14 });
    }
    return {
      tool: 'drawSolidScene',
      input: { points, polygons, lines, rightAngles, dimensions, texts }
    };
  }

  ;

  ;

  function drawCylinderNetScene(rLabel, hLabel, showWidthPi, rVal) {
    const points = {
      TL: { x: 65, y: 66 },
      TR: { x: 195, y: 66 },
      BR: { x: 195, y: 134 },
      BL: { x: 65, y: 134 },
      CT: { x: 130, y: 42 },
      RT: { x: 154, y: 42 },
      CB: { x: 130, y: 158 }
    };
    const polygons = [
      { points: ['TL', 'TR', 'BR', 'BL'], shade: 'gray' }
    ];
    const circles = [
      { center: 'CT', r: 24, shade: 'gray' },
      { center: 'CB', r: 24, shade: 'gray' }
    ];
    const lines = [
      { from: 'CT', to: 'RT', dashed: true }
    ];
    const dimensions = [
      { from: 'TR', to: 'BR', label: hLabel, curveOffset: -18, labelOffset: -16 }
    ];
    const texts = [
      { x: 142, y: 33, text: rLabel, fontSize: 12 }
    ];
    if (showWidthPi) {
      dimensions.push({ from: 'BL', to: 'BR', label: (2 * rVal) + 'π cm', curveOffset: 18, labelOffset: 14 });
    }
    return {
      tool: 'drawSolidScene',
      input: { points, polygons, circles, lines, dimensions, texts }
    };
  }

  T.push({
    id: 'h14solidvol01',
    gen(R) {
      const mode = R.int(1, 2);
      const a = R.int(3, 16);
      const h = R.int(a + 1, a + 14);
      const base = a * a;
      const side = 2 * a * h;
      const ans = base + side;
      if (mode === 1) {
        return {
          question: `다음 그림과 같이 밑면의 한 변의 길이가 $${a}$ cm이고 옆면의 높이가 $${h}$ cm인 정사각뿔의 겉넓이를 구하세요. (단, 사각뿔의 옆면은 모두 합동이고, 단위는 $\\text{cm}^{2}$입니다.)`.replace('\\text{cm}', 'cm'),
          figure: drawPyramidScene(a + ' cm', a + ' cm', null, h + ' cm'),
          answer: ans,
          solution: `밑넓이는 $${a}\\times ${a}=${base}$($cm^{2}$)이고 옆넓이는 $\\left(\\frac{1}{2}\\times ${a}\\times ${h}\\right)\\times 4=${side}$($cm^{2}$)이므로 겉넓이는 $${base}+${side}=${ans}$($cm^{2}$)이다.`
        };
      }
      return {
        question: `다음 그림은 밑면의 한 변의 길이가 $${a}$ cm이고 옆면인 이등변삼각형의 높이가 $${h}$ cm인 정사각뿔의 전개도입니다. 이 정사각뿔의 겉넓이를 구하세요. (단위: $cm^{2}$)`,
        figure: {
          tool: 'drawNet',
          input: {
            solid: 'pyramid',
            baseSize: 48,
            slantHeight: 54,
            baseLabel: a + ' cm',
            slantLabel: h + ' cm',
            ticks: 1
          }
        },
        answer: ans,
        solution: `전개도에서 밑면인 정사각형의 넓이는 $${a}\\times ${a}=${base}$($cm^{2}$)이고 옆면인 이등변삼각형 $4$개의 넓이의 합은 $\\left(\\frac{1}{2}\\times ${a}\\times ${h}\\right)\\times 4=${side}$($cm^{2}$)이므로 겉넓이는 $${base}+${side}=${ans}$($cm^{2}$)이다.`
      };
    }
  });

  T.push({
    id: 'h14solidvol02',
    gen(R) {
      const mode = R.int(1, 3);
      const r = R.int(2, 12);
      const h = R.int(4, 18);
      const base2 = 2 * r * r;
      const side = 2 * r * h;
      const k = base2 + side;
      const correct = `$${k}\\pi$ $cm^{2}$`;
      const wrongs = [
        `$${r * r + side}\\pi$ $cm^{2}$`,
        `$${base2 + r * h}\\pi$ $cm^{2}$`,
        `$${r * r * h}\\pi$ $cm^{2}$`,
        `$${2 * base2 + side}\\pi$ $cm^{2}$`,
        `$${base2 + 2 * side}\\pi$ $cm^{2}$`,
        `$${(r + h) * 2}\\pi$ $cm^{2}$`,
        `$${k + 2 * r}\\pi$ $cm^{2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      let fig, q;
      if (mode === 1) {
        q = `다음 그림과 같이 밑면의 반지름의 길이가 $${r}$ cm이고 높이가 $${h}$ cm인 원기둥의 겉넓이를 고르세요.`;
        fig = { tool: 'drawRevolutionSolid', input: { shape: 'cylinder', radiusLabel: r + ' cm', heightLabel: h + ' cm', radiusOnTop: R.int(0, 1) === 1 } };
      } else if (mode === 2) {
        q = `다음 그림과 같이 밑면의 지름의 길이가 $${2 * r}$ cm이고 높이가 $${h}$ cm인 원기둥의 겉넓이를 고르세요.`;
        fig = { tool: 'drawRevolutionSolid', input: { shape: 'cylinder', diameterLabel: (2 * r) + ' cm', heightLabel: h + ' cm', diameterOnTop: true } };
      } else {
        const showW = R.int(0, 1) === 1;
        q = `다음 그림은 밑면인 원의 반지름의 길이가 $${r}$ cm이고 옆면인 직사각형의 세로의 길이가 $${h}$ cm인 원기둥의 전개도입니다. 이 전개도로 만들어지는 원기둥의 겉넓이를 고르세요.`;
        fig = drawCylinderNetScene(r + ' cm', h + ' cm', showW, r);
      }
      return {
        question: q,
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: `밑면의 반지름의 길이가 $${r}$ cm이므로 두 밑넓이의 합은 $\\pi\\times ${r}^{2}\\times 2=${base2}\\pi$($cm^{2}$)이고 옆넓이는 $2\\pi\\times ${r}\\times ${h}=${side}\\pi$($cm^{2}$)이다. 따라서 겉넓이는 $${base2}\\pi+${side}\\pi=${k}\\pi$($cm^{2}$)이다.`
      };
    }
  });

  ;

  ;

  return {
    unit: 'm1_solidvol',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h14solidvol01","h14solidvol02"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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


  ;


  ;


  ;


  ;


  ;


  ;


  ;


  ;


  T.push({
    id: 'solidvolx09',
    gen(R) {
      const mode = R.int(0, 2);
      const r = 3 * R.int(1, 4);
      const coneV = 2 * r * r * r / 3;
      const sphV = 2 * coneV;
      const cylV = 3 * coneV;

      if (mode === 0) {
        const diff = sphV - coneV;
        const figure = {
          tool: 'drawRevolutionSolid',
          input: { shape: 'cylinderWithSphere', radius: 48, heightLabel: '2r cm' }
        };
        const question = `다음 그림과 같이 밑면의 반지름의 길이가 $r$ cm이고 높이가 $2r$ cm인 원기둥에 구와 원뿔이 꼭 맞게 들어 있습니다. 구의 부피와 원뿔의 부피의 차가 $${diff}\\pi$ $\\text{cm}^3$일 때, 원기둥의 부피를 $k\\pi$ $\\text{cm}^3$라 합니다. $k$의 값을 구하세요.`;
        const solution = `원뿔, 구, 원기둥의 부피의 비는 $1:2:3$이다. 구와 원뿔의 부피의 차는 원뿔의 부피와 같으므로 원뿔의 부피는 $${diff}\\pi$ $\\text{cm}^3$이고, 원기둥의 부피는 원뿔의 부피의 $3$배인 $${cylV}\\pi$ $\\text{cm}^3$이다. 따라서 $k=${cylV}$이다.`;
        return { question, figure, answer: cylV, solution };
      } else if (mode === 1) {
        const sumV = coneV + sphV + cylV;
        const figure = {
          tool: 'drawRevolutionSolid',
          input: { shape: 'cylinderWithSphere', radius: 48, heightLabel: (2 * r) + ' cm' }
        };
        const question = `다음 그림과 같이 높이가 $${2 * r}$ cm인 원기둥에 구와 원뿔이 꼭 맞게 들어 있을 때, 세 입체도형에 대한 설명으로 옳지 않은 것을 고르세요.`;
        const cObj = H.choices(R,
          `구의 겉넓이와 원기둥의 전체 겉넓이는 서로 같다.`,
          [
            `원뿔, 구, 원기둥의 부피의 비는 $1:2:3$이다.`,
            `원뿔의 부피는 $${coneV}\\pi$ $\\text{cm}^3$이다.`,
            `구의 겉넓이와 원기둥의 옆넓이는 $${4 * r * r}\\pi$ $\\text{cm}^2$로 서로 같다.`,
            `원뿔, 구, 원기둥의 부피의 합은 $${sumV}\\pi$ $\\text{cm}^3$이다.`
          ]
        );
        const solution = `구의 반지름은 $${r}$ cm이므로 구의 겉넓이는 $4\\pi\\times ${r}^2=${4 * r * r}\\pi$($\\text{cm}^2$)이고, 원기둥의 옆넓이는 $2\\pi\\times ${r}\\times ${2 * r}=${4 * r * r}\\pi$($\\text{cm}^2$), 원기둥의 전체 겉넓이는 $${6 * r * r}\\pi$ $\\text{cm}^2$이다. 따라서 구의 겉넓이는 원기둥의 옆넓이와 같고 전체 겉넓이와는 다르다.`;
        return { question, figure, choices: cObj.choices, answer: cObj.answer, solution };
      } else {
        const figure = {
          tool: 'drawRevolutionSolid',
          input: { shape: 'cylinderWithSphere', radius: 48 }
        };
        const question = `다음 그림과 같이 원기둥 안에 구와 원뿔이 꼭 맞게 들어 있습니다. 원기둥의 부피에서 구의 부피를 뺀 값이 $${coneV}\\pi$ $\\text{cm}^3$일 때, 구의 반지름의 길이는 몇 cm인지 구하세요.`;
        const solution = `원뿔, 구, 원기둥의 부피의 비가 $1:2:3$이므로 (원기둥의 부피)$-$(구의 부피)는 원뿔의 부피와 같다. 구의 반지름의 길이를 $r$ cm라 하면 원뿔의 부피는 $\\frac{1}{3}\\pi r^2\\times 2r=\\frac{2}{3}\\pi r^3=${coneV}\\pi$이므로 $r^3=${r * r * r}$, $r=${r}$이다.`;
        return { question, figure, answer: r, solution };
      }
    }
  });


  ;


  ;


  ;


  ;


  T.push({
    id: 'solidvolx14',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const r1 = R.int(2, 5);
        const r2 = r1 + R.int(2, 4);
        const h1 = R.int(3, 8);
        const h2 = R.int(4, 10);
        const v1 = r1 * r1 * h1;
        const v2 = r2 * r2 * h2;
        const totV = v1 + v2;
        const figure = {
          tool: 'drawRevolutionSolid',
          input: { shape: 'stackedCylinders', botRadius: 56, botHeight: 54, topRadius: 30, topHeight: 38, topRadiusLabel: r1 + ' cm', botRadiusLabel: r2 + ' cm', topHeightLabel: h1 + ' cm', botHeightLabel: 'h cm' }
        };
        const question = `다음 그림과 같이 위쪽 원기둥의 밑면의 반지름의 길이가 $${r1}$ cm, 높이가 $${h1}$ cm이고 아래쪽 원기둥의 밑면의 반지름의 길이가 $${r2}$ cm, 높이가 $h$ cm인 입체도형의 전체 부피가 $${totV}\\pi$ $\\text{cm}^3$일 때, $h$의 값을 구하세요.`;
        const solution = `위쪽 원기둥의 부피는 $\\pi\\times ${r1}^2\\times ${h1}=${v1}\\pi$($\\text{cm}^3$)이고 아래쪽 원기둥의 부피는 $\\pi\\times ${r2}^2\\times h=${r2 * r2}\\pi h$($\\text{cm}^3$)이다. 따라서 $${v1}\\pi+${r2 * r2}\\pi h=${totV}\\pi$이므로 $h=${h2}$이다.`;
        return { question, figure, answer: h2, solution };
      } else if (mode === 1) {
        const diag = 2 * R.int(3, 7);
        const h1 = R.int(2, 6);
        const h2 = R.int(3, 7);
        const baseA = diag * (h1 + h2) / 2;
        const H_prism = R.int(5, 14);
        const vol = baseA * H_prism;
        const question = `밑면이 한 대각선의 길이가 $${diag}$ cm이고 그 대각선에 내린 두 꼭짓점으로부터의 수선의 길이가 각각 $${h1}$ cm, $${h2}$ cm인 사각형인 사각기둥이 있습니다. 이 사각기둥의 부피가 $${vol}$ $\\text{cm}^3$일 때, 사각기둥의 높이는 몇 cm인지 구하세요.`;
        const solution = `밑면인 사각형의 넓이는 $\\frac{1}{2}\\times ${diag}\\times ${h1}+\\frac{1}{2}\\times ${diag}\\times ${h2}=${baseA}$($\\text{cm}^2$)이다. 사각기둥의 높이를 $h$ cm라 하면 $${baseA}\\times h=${vol}$이므로 $h=${H_prism}$이다.`;
        return { question, answer: H_prism, solution };
      } else {
        const rA = R.int(2, 6), hA = R.int(4, 12);
        let rB = R.int(2, 6), hB = R.int(4, 12);
        if (rA * rA * hA === rB * rB * hB) hB += 1;
        const vA = rA * rA * hA;
        const vB = rB * rB * hB;
        const diff = Math.abs(vA - vB);
        const question = `밑면의 반지름의 길이가 $${rA}$ cm이고 높이가 $${hA}$ cm인 원기둥 $\\text{A}$와 밑면의 지름의 길이가 $${2 * rB}$ cm이고 높이가 $${hB}$ cm인 원기둥 $\\text{B}$의 부피의 차를 $k\\pi$ $\\text{cm}^3$라 할 때, $k$의 값을 구하세요.`;
        const solution = `원기둥 $\\text{A}$의 부피는 $\\pi\\times ${rA}^2\\times ${hA}=${vA}\\pi$($\\text{cm}^3$)이고, 원기둥 $\\text{B}$의 밑면의 반지름은 $${rB}$ cm이므로 부피는 $\\pi\\times ${rB}^2\\times ${hB}=${vB}\\pi$($\\text{cm}^3$)이다. 따라서 두 부피의 차는 $${diff}\\pi$ $\\text{cm}^3$이므로 $k=${diff}$이다.`;
        return { question, answer: diff, solution };
      }
    }
  });

  return {
    unit: 'm1_solidvol',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["solidvolx14"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); R(g); }; })(REGISTER), H);

