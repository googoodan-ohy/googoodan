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


/*F1_LINKED*/;(function(R0,H){const keep=new Set(["f1_72_04_02_m1_f11a_u5_2_1_012", "f1_72_04_02_m1_f11a_u5_2_1_013", "f1_72_04_02_m1_f11a_u5_2_1_015", "f1_72_04_02_m1_f11a_u5_2_1_016", "f1_72_04_02_m1_f11a_u5_2_1_018", "f1_72_04_02_m1_f11a_u5_2_2_012", "f1_72_04_02_m1_f11a_u5_2_2_013", "f1_72_04_02_m1_f11a_u5_2_2_014", "f1_72_04_02_m1_f11a_u5_2_2_015", "f1_72_04_02_m1_f11a_u5_2_2_016", "f1_72_04_02_m1_f11a_u5_2_3_009", "f1_72_04_02_m1_f11a_u5_2_3_011", "f1_72_04_02_m1_f11a_u5_2_3_015", "f1_72_04_02_m1_f1b_u5_2_1_013", "f1_72_04_02_m1_f1b_u5_2_1_014", "f1_72_04_02_m1_f1b_u5_2_2_012", "f1_72_04_02_m1_f1b_u5_2_2_015", "f1_72_04_02_m1_f1b_u5_2_2_016", "f1_72_04_02_m1_f1b_u5_2_2_017", "f1_72_04_02_m1_f1b_u5_2_3_018", "f1_72_04_02_m1_f1c_u7_1_1_009", "f1_72_04_02_m1_f1c_u7_1_1_010", "f1_72_04_02_m1_f1c_u7_1_1_012", "f1_72_04_02_m1_f1c_u7_1_2_009", "f1_72_04_02_m1_f1c_u7_1_2_011", "f1_72_04_02_m1_f1c_u7_1_2_012", "f1_72_04_02_m1_f1c_u7_1_2_013", "f1_72_04_02_m1_f1c_u7_1_2_014", "f1_72_04_02_m1_f1c_u7_1_2_015", "f1_72_04_02_m1_f1c_u7_1_3_003", "f1_72_04_02_m1_f1c_u7_1_3_004", "f1_72_04_02_m1_f1c_u7_1_3_005", "f1_72_04_02_m1_f1d_u5_2_1_011", "f1_72_04_02_m1_f1d_u5_2_1_012", "f1_72_04_02_m1_f1d_u5_2_1_014", "f1_72_04_02_m1_f1d_u5_2_1_015", "f1_72_04_02_m1_f1d_u5_2_2_011", "f1_72_04_02_m1_f1d_u5_2_3_006", "f1_72_04_02_m1_f1d_u5_2_3_009", "f1_72_04_02_m1_f1d_u5_2_3_010", "f1_72_04_02_m1_f1d_u5_2_3_013", "f1_72_04_02_m1_f1d_u5_2_3_014", "f1_72_04_02_m1_f1e_u5_2_1_009", "f1_72_04_02_m1_f1e_u5_2_1_010", "f1_72_04_02_m1_f1e_u5_2_2_012", "f1_72_04_02_m1_f1e_u5_2_2_013", "f1_72_04_02_m1_f1e_u5_2_2_014", "f1_72_04_02_m1_f1e_u5_2_2_017", "f1_72_04_02_m1_f1e_u5_2_3_008", "f1_72_04_02_m1_f1f_u5_2_1_006", "f1_72_04_02_m1_f1f_u5_2_1_009", "f1_72_04_02_m1_f1f_u5_2_1_010", "f1_72_04_02_m1_f1f_u5_2_2_009", "f1_72_04_02_m1_f1f_u5_2_2_011", "f1_72_04_02_m1_f1f_u5_2_2_012", "f1_72_04_02_m1_f1f_u5_2_2_014", "f1_72_04_02_m1_f1f_u5_2_2_018", "f1_72_04_02_m1_f1f_u5_2_3_006", "f1_72_04_02_m1_f1g_u6_1_2_013", "f1_72_04_02_m1_f1g_u6_1_2_014", "f1_72_04_02_m1_f1g_u6_1_3_009", "f1_72_04_02_m1_f1g_u6_1_3_010", "f1_72_04_02_m1_f1g_u6_1_3_014", "f1_72_04_02_m1_f1h_u5_2_1_012", "f1_72_04_02_m1_f1h_u5_2_1_013", "f1_72_04_02_m1_f1h_u5_2_1_016", "f1_72_04_02_m1_f1h_u5_2_1_017", "f1_72_04_02_m1_f1h_u5_2_2_008", "f1_72_04_02_m1_f1h_u5_2_2_011", "f1_72_04_02_m1_f1h_u5_2_2_012", "f1_72_04_02_m1_f1h_u5_2_2_013", "f1_72_04_02_m1_f1h_u5_2_2_014", "f1_72_04_02_m1_f1h_u5_2_2_015", "f1_72_04_02_m1_f1h_u5_2_2_017", "f1_72_04_02_m1_f1h_u5_2_3_011", "f1_72_04_02_m1_f1h_u5_2_3_012", "f1_72_04_02_m1_f1h_u5_2_3_014", "f1_72_04_02_m1_f1i_u7_1_1_017", "f1_72_04_02_m1_f1i_u7_1_2_009", "f1_72_04_02_m1_f1i_u7_1_2_012", "f1_72_04_02_m1_f1i_u7_1_2_013", "f1_72_04_02_m1_f1i_u7_1_2_015", "f1_72_04_02_m1_f1i_u7_1_3_009", "f1_72_04_02_m1_f1i_u7_1_3_012", "f1_72_04_02_m1_f1i_u7_1_3_014", "f1_72_04_02_m1_f1i_u7_1_3_015", "f1_72_04_02_m1_f1j_u5_2_1_010", "f1_72_04_02_m1_f1j_u5_2_1_011", "f1_72_04_02_m1_f1j_u5_2_1_012", "f1_72_04_02_m1_f1j_u5_2_1_013", "f1_72_04_02_m1_f1j_u5_2_2_011", "f1_72_04_02_m1_f1j_u5_2_2_012", "f1_72_04_02_m1_f1j_u5_2_2_013", "f1_72_04_02_m1_f1j_u5_2_2_014"]);const R=g=>{g.types=g.types.filter(t=>keep.has(t.id));if(g.types.length)R0(g)};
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
"f1_72_04_02_m1_f11a_u5_2_1_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const w = randInt(5, 8), d = randInt(4, 7), h1 = randInt(3, 6);
      const sa1 = 2 * (w * d + w * h1 + d * h1);
      const k = pick([1, 2]);
      const a = 3 * k, b = 4 * k, c = 5 * k, h2 = randInt(4, 8);
      const sa2 = a * b + (a + b + c) * h2;
      const ans = sa1 + sa2;
      const s1 = svgRectPrism(`${w} cm`, `${d} cm`, `${h1} cm`, {W:175, H:150, bw:66, bd:32, bh:54, cx:40, cy:120});
      const s2 = svgTriPrism(`${a} cm`, `${b} cm`, `${c} cm`, `${h2} cm`, {W:175, H:150});
      const fig = svgPanelRow([s1, s2], ['', ''], {cellW:185, cellH:160});
      return {
        stem: `다음 그림에서 두 기둥의 겉넓이의 합을 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `직사각기둥의 겉넓이는 $2(${w}\\times${d}+${w}\\times${h1}+${d}\\times${h1})=${sa1}\\,\\mathrm{cm}^2$이다.\n삼각기둥의 겉넓이는 $2\\times\\dfrac{1}{2}\\times${a}\\times${b}+(${a}+${b}+${c})\\times${h2}=${sa2}\\,\\mathrm{cm}^2$이므로 합은 $${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f11a_u5_2_1_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = randInt(2, 5), h1 = randInt(4, 9);
      const r2 = randInt(3, 6), h2 = randInt(4, 8);
      const a = 2 * r1 * r1 + 2 * r1 * h1;
      const b = 2 * r2 * r2 + 2 * r2 * h2;
      const ans = a + b;
      const s1 = svgCylinder(`${r1} cm`, `${h1} cm`, {W:165, H:150, rx:36, ry:11});
      const s2 = svgCylinder(`${r2} cm`, `${h2} cm`, {W:165, H:150, rx:40, ry:12});
      const fig = svgPanelRow([s1, s2], ['(가)', '(나)'], {cellW:175, cellH:165});
      return {
        stem: `다음 그림에서 왼쪽 원기둥의 겉넓이를 $a\\pi\\,\\mathrm{cm}^{2}$, 오른쪽 원기둥의 겉넓이를 $b\\pi\\,\\mathrm{cm}^{2}$라 할 때, $a+b$의 값을 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `$a=2\\times${r1}^2+2\\times${r1}\\times${h1}=${a}$, $b=2\\times${r2}^2+2\\times${r2}\\times${h2}=${b}$이다.\n따라서 $a+b=${a}+${b}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f11a_u5_2_1_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(7, 11), b = randInt(2, a - 3), h = randInt(5, 10);
      const ans = (a * a - b * b) * h;
      const fig = svgRectPrism(`${a} cm`, `${a} cm`, `${h} cm`, {hole:'square', hwLbl:`${b} cm`});
      return {
        stem: `다음 그림에서 정사각기둥 안에 정사각기둥 모양의 구멍을 뚫었을 때, 남은 입체도형의 부피를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `남은 밑면의 넓이는 $${a}^2-${b}^2=${a*a-b*b}\\,\\mathrm{cm}^2$이고 높이는 $${h}\\,\\mathrm{cm}$이다.\n따라서 부피는 $${a*a-b*b}\\times${h}=${ans}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f11a_u5_2_1_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 7), l = randInt(r + 2, 14);
      const a = r * r + r * l;
      const fig = svgCone(`${r} cm`, '', `${l} cm`);
      return {
        stem: `다음 그림에서 원뿔의 겉넓이를 $a\\pi\\,\\mathrm{cm}^{2}$라 할 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `원뿔의 겉넓이는 $\\pi\\times${r}^2+\\pi\\times${r}\\times${l}=${r*r}\\pi+${r*l}\\pi=${a}\\pi\\,\\mathrm{cm}^2$이다.\n따라서 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f11a_u5_2_1_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const b1 = randInt(2, 5), b2 = randInt(b1 + 2, 10), s = randInt(4, 9);
      const ans = b1 * b1 + b2 * b2 + 4 * ((b1 + b2) * s) / 2;
      const fig = svgNGonFrustum(4, {topLbl:`${b1} cm`, botLbl:`${b2} cm`, slantLbl:`${s} cm`});
      return {
        stem: `다음 그림에서 두 밑면이 정사각형이고 옆면이 모두 합동인 사각뿔대의 겉넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `두 밑면의 넓이 합은 $${b1}^2+${b2}^2=${b1*b1+b2*b2}\\,\\mathrm{cm}^2$, 옆면 $4$개의 넓이 합은 $4\\times\\dfrac{(${b1}+${b2})\\times${s}}{2}=${2*(b1+b2)*s}\\,\\mathrm{cm}^2$이다.\n따라서 겉넓이는 $${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f11a_u5_2_1_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([3, 6, 9]), h = randInt(5, 14);
      const vol = (a * a * h) / 3;
      const fig = svgNGonPyramid(4, {baseLbl:`${a} cm`, hLbl:'h cm'});
      return {
        stem: `다음 그림에서 밑면의 한 변의 길이가 $${a}\\,\\mathrm{cm}$인 정사각뿔의 부피가 $${vol}\\,\\mathrm{cm}^{3}$일 때, 이 정사각뿔의 높이를 구하시오.`,
        figure: fig,
        answer: String(h),
        solution: `$\\dfrac{1}{3}\\times${a}^2\\times h=${vol}$이므로 $${a*a/3}h=${vol}$, $h=${h}\\,\\mathrm{cm}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f11a_u5_2_1_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 6, 9]);
      const a = 3 * r * r;
      const b = (2 * Math.pow(r, 3)) / 3;
      const ans = a + b;
      const fig = svgSphere(`${r} cm`, {hemi:true});
      return {
        stem: `다음 그림에서 반지름의 길이가 $${r}\\,\\mathrm{cm}$인 반구의 겉넓이를 $a\\pi\\,\\mathrm{cm}^{2}$, 부피를 $b\\pi\\,\\mathrm{cm}^{3}$라 할 때, $a+b$의 값을 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `반구의 겉넓이는 $3\\pi\\times${r}^2=${a}\\pi$, 부피는 $\\dfrac{2}{3}\\pi\\times${r}^3=${b}\\pi$이다.\n따라서 $a+b=${a}+${b}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f11a_u5_2_1_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 6]);
      const h = 4 * r;
      const vCyl = r * r * h;
      const vSph = (8 * Math.pow(r, 3)) / 3;
      const a = vCyl - vSph;
      const fig = svgCylinder(`${r} cm`, `${h} cm`, {spheres:2, W:170, H:170});
      return {
        stem: `다음 그림에서 원기둥 모양의 보관함에 반지름의 길이가 $${r}\\,\\mathrm{cm}$인 구형 장식 두 개가 꼭 맞게 들어 있다. 보관함에서 비어 있는 부분의 부피를 $a\\pi\\,\\mathrm{cm}^{3}$라 할 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `원기둥의 부피는 $\\pi\\times${r}^2\\times${h}=${vCyl}\\pi$, 구 $2$개의 부피는 $2\\times\\dfrac{4}{3}\\pi\\times${r}^3=${vSph}\\pi$이다.\n따라서 빈 부분의 부피는 $${vCyl}\\pi-${vSph}\\pi=${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f11a_u5_2_2_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a1 = 6, b1 = 8, c1 = 10, h1 = randInt(5, 9);
      const a2 = 3, b2 = 4, c2 = 5, h2 = randInt(4, 8);
      const sa1 = a1 * b1 + (a1 + b1 + c1) * h1;
      const sa2 = a2 * b2 + (a2 + b2 + c2) * h2;
      const ans = sa1 + sa2;
      const s1 = svgTriPrism(`${a1}`, `${b1}`, `${c1}`, `${h1}`, {W:175, H:150});
      const s2 = svgTriPrism(`${a2}`, `${b2}`, `${c2}`, `${h2}`, {W:175, H:150});
      const fig = svgPanelRow([s1, s2], ['', ''], {cellW:185, cellH:160});
      return {
        stem: `다음 그림에서 길이의 단위가 $\\mathrm{cm}$일 때, 두 기둥의 겉넓이의 합을 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `첫째 기둥의 겉넓이는 $${a1}\\times${b1}+(${a1}+${b1}+${c1})\\times${h1}=${sa1}$, 둘째 기둥은 $${a2}\\times${b2}+(${a2}+${b2}+${c2})\\times${h2}=${sa2}$이다.\n따라서 합은 $${sa1}+${sa2}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f11a_u5_2_2_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rIn = randInt(2, 4), rOut = randInt(rIn + 2, 7), h = randInt(4, 8);
      const sa = 2 * (rOut * rOut - rIn * rIn) + 2 * (rOut + rIn) * h;
      const fig = svgCylinder(`${rOut} cm`, `${h} cm`, {rIn:`${rIn} cm`});
      const mc = piChoices(sa, [-24, -12, 16, 36], '\\mathrm{cm}^{2}');
      return {
        stem: `다음 그림에서 관의 바깥 반지름은 $${rOut}\\,\\mathrm{cm}$, 안쪽 반지름은 $${rIn}\\,\\mathrm{cm}$이다. 이 입체도형의 겉넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `바깥과 안쪽 옆넓이의 합은 $2\\pi(${rOut}+${rIn})\\times${h}=${2*(rOut+rIn)*h}\\pi$, 양 끝 고리 두 개의 넓이는 $2\\pi(${rOut}^2-${rIn}^2)=${2*(rOut*rOut-rIn*rIn)}\\pi$이다.\n따라서 겉넓이는 $${sa}\\pi\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f11a_u5_2_2_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const deg = pick([60, 90, 120, 180]);
      const r = pick([3, 4, 6]), h = randInt(4, 9);
      const vol = (r * r * h * deg) / 360;
      if (!Number.isInteger(vol)) return null;
      const fig = svgCylinder(`${r} cm`, `${h} cm`, {sectorDeg: deg});
      const mc = piChoices(vol, [-vol/2, vol, vol*2, vol+10].map(x=>x-vol), '\\mathrm{cm}^{3}');
      return {
        stem: `다음 그림에서 밑면이 부채꼴인 기둥의 부피를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `밑면 부채꼴의 넓이는 $\\pi\\times${r}^2\\times\\dfrac{${deg}}{360}$이므로 부피는 $\\pi\\times${r}^2\\times\\dfrac{${deg}}{360}\\times${h}=${vol}\\pi\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f11a_u5_2_2_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([4, 6, 8, 9]), b = randInt(4, 8), h = randInt(5, 10);
      const vol = (a * b * h) / 2;
      const fig = svgTriPrism(`${a} cm`, `x cm`, '', `${h} cm`);
      return {
        stem: `다음 그림에서 삼각기둥의 부피가 $${vol}\\,\\mathrm{cm}^{3}$일 때, $x$의 값을 구하시오.`,
        figure: fig,
        answer: String(b),
        solution: `$\\left(\\dfrac{1}{2}\\times${a}\\times x\\right)\\times${h}=${vol}$이므로 $${a*h/2}x=${vol}$, $x=${b}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f11a_u5_2_2_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = randInt(2, 4), r2 = randInt(r1 + 2, 7), l = randInt(4, 8);
      const sa = r1 * r1 + r2 * r2 + (r1 + r2) * l;
      const fig = svgConeFrustum(`${r1} cm`, `${r2} cm`, '', `${l} cm`);
      const mc = piChoices(sa, [-20, -10, 10, 20], '\\mathrm{cm}^{2}');
      return {
        stem: `다음 그림에서 원뿔대의 겉넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `두 밑면의 넓이 합은 $\\pi(${r1}^2+${r2}^2)=${r1*r1+r2*r2}\\pi$, 옆넓이는 $\\pi(${r1}+${r2})\\times${l}=${(r1+r2)*l}\\pi$이다.\n따라서 겉넓이는 $${sa}\\pi\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f11a_u5_2_2_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = pick([2, 3, 4]), r2 = r1 * 2;
      const h1 = pick([4, 8, 12]);
      const h2 = (3 * r1 * r1 * h1) / (r2 * r2);
      const s1 = svgCylinder(`${r1} cm`, `${h1} cm`, {W:155, H:150, rx:32, ry:10});
      const s2 = svgCone(`${r2} cm`, `h cm`, '', {W:165, H:150});
      const fig = svgPanelRow([s1, s2], ['원기둥', '원뿔'], {cellW:170, cellH:165});
      return {
        stem: `다음 그림에서 원기둥과 원뿔의 부피가 같고 원뿔의 밑면 반지름이 $${r2}\\,\\mathrm{cm}$일 때, 원뿔의 높이 $h$의 값을 구하시오.`,
        figure: fig,
        answer: String(h2),
        solution: `두 부피가 같으므로 $\\pi\\times${r1}^2\\times${h1}=\\dfrac{1}{3}\\pi\\times${r2}^2\\times h$이다.\n따라서 $${r1*r1*h1}=\\dfrac{${r2*r2}}{3}h$이므로 $h=${h2}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f11a_u5_2_2_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 6]), h = randInt(4, 9);
      const vHemi = (2 * Math.pow(r, 3)) / 3;
      const vCone = (r * r * h) / 3;
      const ans = vHemi + vCone;
      const fig = svgComposite('hemi_cone', {rLbl:`${r} cm`, hLbl:`${h} cm`});
      const mc = piChoices(ans, [-vCone, -6, 12, 18], '\\mathrm{cm}^{3}');
      return {
        stem: `다음 그림에서 반구와 원뿔을 밑면끼리 붙였을 때, 이 입체도형의 부피를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `반구의 부피는 $\\dfrac{2}{3}\\pi\\times${r}^3=${vHemi}\\pi$, 원뿔의 부피는 $\\dfrac{1}{3}\\pi\\times${r}^2\\times${h}=${vCone}\\pi$이다.\n따라서 합은 $${vHemi}\\pi+${vCone}\\pi=${ans}\\pi\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f11a_u5_2_3_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 7), h = randInt(5, 11);
      const ans = 2 * r * h;
      const fig = svgCylinder(`${r} cm`, `${h} cm`);
      return {
        stem: `다음 그림에서 원기둥을 회전축을 포함하는 평면으로 자를 때 생기는 단면의 넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `회전축을 포함하는 단면은 가로가 지름 $${2*r}\\,\\mathrm{cm}$, 세로가 $${h}\\,\\mathrm{cm}$인 직사각형이다.\n따라서 넓이는 $${2*r}\\times${h}=${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f11a_u5_2_3_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const top = pick([3, 4, 5]), bot = top + pick([3, 4]), hB = 4, side = 5;
      // right trapezoid with vertical side=4 and slanted side=5 when bot-top=3, or isosceles when bot-top=6
      const s1 = bot - top === 3 ? 4 : 5;
      const s2 = 5;
      const areaB = ((top + bot) * hB) / 2;
      const perim = top + bot + s1 + s2;
      const len = randInt(5, 10);
      const ans = 2 * areaB + perim * len;
      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, `${s1} cm`, `${s2} cm`);
      return {
        stem: `다음 그림에서 밑면이 사다리꼴인 사각기둥의 겉넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `사다리꼴 밑면의 넓이는 $\\dfrac{(${top}+${bot})\\times${hB}}{2}=${areaB}$, 둘레는 $${top}+${bot}+${s1}+${s2}=${perim}$이다.\n따라서 겉넓이는 $2\\times${areaB}+${perim}\\times${len}=${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f11a_u5_2_3_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = pick([4, 6, 8]), r2 = r1 / 2;
      const h1 = randInt(2, 5), h2 = h1 * 4;
      const s1 = svgCylinder(`${r1} cm`, `h cm`, {W:170, H:150, rx:44, ry:12});
      const s2 = svgCylinder(`${r2} cm`, `${h2} cm`, {W:150, H:150, rx:30, ry:10});
      const fig = svgPanelRow([s1, s2], ['A', 'B'], {cellW:175, cellH:165});
      return {
        stem: `다음 그림에서 원기둥 $A$와 $B$의 부피가 같을 때, $h$의 값을 구하시오.`,
        figure: fig,
        answer: String(h1),
        solution: `$\\pi\\times${r1}^2\\times h=\\pi\\times${r2}^2\\times${h2}$이므로 $${r1*r1}h=${r2*r2*h2}$에서 $h=${h1}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f11a_u5_2_3_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(4, 8), x = randInt(5, 11);
      const sa = a * a + 2 * a * x;
      const fig = svgNGonPyramid(4, {baseLbl:`${a} cm`, slantLbl:`x cm`});
      return {
        stem: `다음 그림에서 밑면이 한 변의 길이가 $${a}\\,\\mathrm{cm}$인 정사각형이고 네 옆면의 높이가 모두 $x\\,\\mathrm{cm}$인 사각뿔의 겉넓이가 $${sa}\\,\\mathrm{cm}^{2}$일 때, $x$의 값을 구하시오.`,
        figure: fig,
        answer: String(x),
        solution: `밑면의 넓이는 $${a}^2=${a*a}$, 네 옆면의 넓이 합은 $4\\times\\dfrac{${a}x}{2}=${2*a}x$이다.\n$${a*a}+${2*a}x=${sa}$이므로 $x=${x}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1b_u5_2_1_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([1, 2]);
      const a = 3 * k, b = 4 * k, c = 5 * k, h = randInt(5, 10);
      const ans = a * b + (a + b + c) * h;
      const fig = svgTriPrism(`${a} cm`, `${b} cm`, `${c} cm`, `${h} cm`);
      return {
        stem: `다음 그림에서 삼각기둥의 겉넓이가 몇 $\\mathrm{cm}^{2}$인지 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `두 밑면의 넓이 합은 $${a}\\times${b}=${a*b}$, 옆넓이는 $(${a}+${b}+${c})\\times${h}=${(a+b+c)*h}$이다.\n따라서 겉넓이는 $${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1b_u5_2_1_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(2, 5), h = randInt(4, 9);
      const sa = 2 * r * r + 2 * r * h;
      const fig = svgRev2D('rect', {wLbl:`${r} cm`, hLbl:`${h} cm`});
      const mc = piChoices(sa, [-18, -12, 12, 24], '\\mathrm{cm}^{2}');
      return {
        stem: `다음 그림에서 직사각형을 직선 $l$을 축으로 하여 $1$회전 시킬 때 생기는 회전체의 겉넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `반지름 $${r}\\,\\mathrm{cm}$, 높이 $${h}\\,\\mathrm{cm}$인 원기둥이 생기므로 겉넓이는 $2\\pi\\times${r}^2+2\\pi\\times${r}\\times${h}=${sa}\\pi\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1b_u5_2_1_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(2, 6), h = randInt(4, 10);
      const vol = r * r * h;
      const fig = svgCylinder(`${r} cm`, `${h} cm`);
      const mc = piChoices(vol, [-12, -6, 12, 24], '\\mathrm{cm}^{3}');
      return {
        stem: `다음 그림에서 원기둥의 부피를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `원기둥의 부피는 $\\pi\\times${r}^2\\times${h}=${vol}\\pi\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1b_u5_2_1_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const deg = pick([60, 90, 120, 180]);
      const r = pick([6, 9, 12]), h = randInt(3, 8);
      const a = (r * r * h * deg) / 360;
      if (!Number.isInteger(a)) return null;
      const fig = svgCylinder(`${r} cm`, `${h} cm`, {sectorDeg: deg});
      return {
        stem: `다음 그림에서 전시용 나무 블록의 부피가 $a\\pi\\,\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `부채꼴 밑면의 넓이는 $\\pi\\times${r}^2\\times\\dfrac{${deg}}{360}=${r*r*deg/360}\\pi$이고 높이는 $${h}\\,\\mathrm{cm}$이다.\n따라서 부피는 $${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1b_u5_2_1_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(4, 8), s = randInt(5, 11);
      const ans = a * a + 2 * a * s;
      const fig = svgNGonPyramid(4, {baseLbl:`${a} cm`, slantLbl:`${s} cm`});
      return {
        stem: `다음 그림에서 사각뿔의 밑면은 정사각형이고 네 옆면의 높이는 모두 같다. 이 사각뿔의 겉넓이가 몇 $\\mathrm{cm}^{2}$인지 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `밑면의 넓이는 $${a}^2=${a*a}$, 옆면 $4$개의 넓이는 $4\\times\\dfrac{${a}\\times${s}}{2}=${2*a*s}$이다.\n따라서 겉넓이는 $${a*a}+${2*a*s}=${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1b_u5_2_1_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ang = pick([90, 120, 180, 216]);
      const r = ang === 216 ? 9 : randInt(3, 6);
      const l = (r * 360) / ang;
      if (!Number.isInteger(l)) return null;
      const a = r * l + r * r;
      const fig = svgSolidNet('cone', {lLbl:`${l} cm`, angLbl:`${ang}°`});
      return {
        stem: `다음 그림에서 전개도로 만든 원뿔의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `밑면의 반지름은 $r=${l}\\times\\dfrac{${ang}}{360}=${r}\\,\\mathrm{cm}$이다.\n겉넓이는 $\\pi\\times${r}\\times${l}+\\pi\\times${r}^2=${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1b_u5_2_1_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([4, 6, 8]), b = pick([3, 4, 6]), h = pick([6, 9, 12]);
      const ans = (a * b * h) / 6;
      const fig = svgTriPyramid(`${a} cm`, `${b} cm`, `${h} cm`);
      return {
        stem: `다음 그림에서 삼각뿔의 부피가 몇 $\\mathrm{cm}^{3}$인지 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `밑면의 넓이는 $\\dfrac{1}{2}\\times${a}\\times${b}=${a*b/2}\\,\\mathrm{cm}^2$이므로 부피는 $\\dfrac{1}{3}\\times${a*b/2}\\times${h}=${ans}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1b_u5_2_1_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 9);
      const a = 4 * r * r;
      const fig = svgSphere(`${r} cm`);
      return {
        stem: `다음 그림에서 구의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `구의 겉넓이는 $4\\pi\\times${r}^2=${a}\\pi\\,\\mathrm{cm}^2$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1b_u5_2_2_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = randInt(2, 5), r2 = randInt(r1 + 2, 9), h = randInt(3, 7);
      const ans = (r1 + r2) * h;
      const fig = svgRev2D('trap', {topLbl:`${r1} cm`, botLbl:`${r2} cm`, hLbl:`${h} cm`});
      return {
        stem: `다음 그림에서 사다리꼴을 직선 $l$을 회전축으로 하여 한 바퀴 회전시킨 입체도형을 $l$을 포함하는 평면으로 자를 때 생기는 단면의 넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `단면은 윗변 $2\\times${r1}=${2*r1}\\,\\mathrm{cm}$, 아랫변 $2\\times${r2}=${2*r2}\\,\\mathrm{cm}$, 높이 $${h}\\,\\mathrm{cm}$인 사다리꼴이다.\n넓이는 $\\dfrac{(${2*r1}+${2*r2})\\times${h}}{2}=${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1b_u5_2_2_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 7), h = randInt(4, 10);
      const a = 2 * r * r + 2 * r * h;
      const fig = svgCylinder(`${r} cm`, `${h} cm`);
      return {
        stem: `다음 그림에서 원기둥의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `원기둥의 겉넓이는 $2\\pi\\times${r}^2+2\\pi\\times${r}\\times${h}=${a}\\pi\\,\\mathrm{cm}^2$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1b_u5_2_2_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 6), h = randInt(5, 11);
      const a = 2 * r * r + 2 * r * h;
      const fig = svgSolidNet('cyl', {rLbl:`${r} cm`, hLbl:`${h} cm`});
      return {
        stem: `다음 그림에서 전개도로 만든 원기둥의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `반지름이 $${r}\\,\\mathrm{cm}$, 높이가 $${h}\\,\\mathrm{cm}$이므로 겉넓이는 $2\\pi\\times${r}^2+2\\pi\\times${r}\\times${h}=${a}\\pi\\,\\mathrm{cm}^2$이다.\n따라서 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1b_u5_2_2_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([4, 6, 8, 10]), b = randInt(3, 7), h = randInt(5, 11);
      const ans = (a * b * h) / 2;
      const fig = svgTriPrism(`${a} cm`, `${b} cm`, '', `${h} cm`);
      return {
        stem: `다음 그림에서 삼각기둥의 부피를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `밑면의 넓이는 $\\dfrac{1}{2}\\times${a}\\times${b}=${a*b/2}\\,\\mathrm{cm}^2$이므로 부피는 $${a*b/2}\\times${h}=${ans}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1b_u5_2_2_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const top = randInt(3, 6), bot = randInt(top + 2, 11), hB = pick([4, 6, 8]), len = randInt(4, 9);
      const ans = ((top + bot) * hB * len) / 2;
      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, '', '');
      return {
        stem: `다음 그림에서 사각기둥의 부피를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `사다리꼴 밑면의 넓이는 $\\dfrac{(${top}+${bot})\\times${hB}}{2}=${(top+bot)*hB/2}\\,\\mathrm{cm}^2$이다.\n따라서 부피는 $${(top+bot)*hB/2}\\times${len}=${ans}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1b_u5_2_2_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(4, 8), h = randInt(5, 11);
      const sa = 2 * a * a + 4 * a * h;
      const vol = a * a * h;
      return {
        stem: `한 변의 길이가 $${a}\\,\\mathrm{cm}$인 정사각형을 밑면으로 하는 직육면체의 겉넓이가 $${sa}\\,\\mathrm{cm}^{2}$일 때, 이 직육면체의 부피를 구하시오.`,
        answer: String(vol),
        solution: `높이를 $h$라 하면 $2\\times${a}^2+4\\times${a}h=${sa}$에서 $h=${h}\\,\\mathrm{cm}$이다.\n따라서 부피는 $${a}^2\\times${h}=${vol}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1b_u5_2_2_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 6), l = randInt(r + 3, 12);
      const a = r * r + r * l;
      const fig = svgCone(`${r} cm`, '', `${l} cm`);
      const mc = numChoices(a, [-16, -8, 12, 24]);
      return {
        stem: `다음 그림에서 원뿔의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$의 값을 고르시오.`,
        figure: fig,
        ...mc,
        solution: `원뿔의 겉넓이는 $\\pi\\times${r}^2+\\pi\\times${r}\\times${l}=${a}\\pi\\,\\mathrm{cm}^2$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1b_u5_2_2_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 8);
      const a = 3 * r * r;
      const fig = svgSphere(`${r} cm`, {hemi:true});
      return {
        stem: `다음 그림에서 반구의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `반구의 겉넓이는 $2\\pi\\times${r}^2+\\pi\\times${r}^2=3\\pi\\times${r}^2=${a}\\pi\\,\\mathrm{cm}^2$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1b_u5_2_3_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 8), d = 2 * r;
      const a = r * r;
      const fig = svgRev2D('semi', {dLbl:`${d} cm`});
      return {
        stem: `다음 그림에서 지름의 길이가 $${d}\\,\\mathrm{cm}$인 반원을 직선 $l$을 회전축으로 하여 한 바퀴 회전시킨다. 생긴 회전체를 한 평면으로 자를 때, 단면의 넓이의 최댓값이 $a\\pi\\,\\mathrm{cm}^{2}$이다. $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `반원을 회전하면 반지름 $${r}\\,\\mathrm{cm}$인 구가 생기며, 단면의 넓이는 중심을 지날 때 최대이므로 $\\pi\\times${r}^2=${a}\\pi$에서 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1b_u5_2_3_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = 5, b = 12, c = 13, h = randInt(5, 10);
      const sa = a * b + (a + b + c) * h;
      const fig = svgSolidNet('tri_prism', {aLbl:`${a}`, bLbl:`${b}`, cLbl:`${c}`, hLbl:`${h}`});
      const mc = mcFrom(sa, [sa-60, sa-30, sa+30, sa+60], x=>`$${x}\\,\\mathrm{cm}^{2}$`);
      return {
        stem: `다음 그림에서 전개도를 접어 만든 삼각기둥의 겉넓이를 고르시오. (단, 단위는 $\\mathrm{cm}$)`,
        figure: fig,
        ...mc,
        solution: `두 밑면의 넓이 합은 $${a}\\times${b}=${a*b}$, 옆넓이는 $(${a}+${b}+${c})\\times${h}=${(a+b+c)*h}$이므로 겉넓이는 $${sa}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1b_u5_2_3_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = 5, b = 12, c = 13, h = randInt(10, 18);
      const sa = a * b + (a + b + c) * h;
      const fig = svgSolidNet('tri_prism', {aLbl:`${a}`, bLbl:`${b}`, cLbl:`${c}`, hLbl:`${h}`});
      return {
        stem: `다음 그림에서 전개도를 접어 만든 삼각기둥의 겉넓이를 구하시오. (단, 단위는 $\\mathrm{cm}$)`,
        figure: fig,
        answer: String(sa),
        solution: `두 밑면의 넓이 합은 $${a}\\times${b}=${a*b}\\,\\mathrm{cm}^2$, 옆넓이는 $(${a}+${b}+${c})\\times${h}=${(a+b+c)*h}\\,\\mathrm{cm}^2$이다.\n따라서 겉넓이는 $${sa}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1b_u5_2_3_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = pick([4, 5, 6]), r2 = pick([2, 3]);
      if (r1 === r2) return null;
      const k = randInt(2, 4);
      const h1 = r2 * r2 * k, h2 = r1 * r1 * k;
      const s1 = svgCylinder(`${r1} cm`, `${h1} cm`, {W:165, H:150, rx:40, ry:11});
      const s2 = svgCylinder(`${r2} cm`, `h cm`, {W:155, H:150, rx:30, ry:10});
      const fig = svgPanelRow([s1, s2], ['A', 'B'], {cellW:170, cellH:165});
      return {
        stem: `다음 그림에서 두 원기둥 $A$, $B$의 부피가 같다. 원기둥 $B$의 높이를 구하시오.`,
        figure: fig,
        answer: String(h2),
        solution: `$\\pi\\times${r1}^2\\times${h1}=\\pi\\times${r2}^2\\times h$이므로 $h=\\dfrac{${r1*r1*h1}}{${r2*r2}}=${h2}\\,\\mathrm{cm}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1b_u5_2_3_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 6), l = randInt(7, 14);
      const sa = r * r + r * l;
      const fig = svgCone(`${r} cm`, '', 'l cm');
      return {
        stem: `다음 그림에서 밑면의 반지름의 길이가 $${r}\\,\\mathrm{cm}$인 원뿔의 겉넓이는 $${sa}\\pi\\,\\mathrm{cm}^{2}$이다. 이 원뿔의 모선의 길이를 구하시오.`,
        figure: fig,
        answer: String(l),
        solution: `$\\pi\\times${r}^2+\\pi\\times${r}\\times l=${sa}\\pi$이므로 $${r}l=${sa-r*r}$, $l=${l}\\,\\mathrm{cm}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1b_u5_2_3_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 8);
      const a = 3 * r * r + r * r; // (3/4)*4r^2 + 2*(1/2)r^2 = 4r^2! Wait: 2*(1/2)*pi*r^2 = pi*r^2, total 4*pi*r^2!
      const fig = svgSphere(`${r} cm`, {cut:'1/4'});
      return {
        stem: `다음 그림에서 반지름의 길이가 $${r}\\,\\mathrm{cm}$인 구의 $\\dfrac{1}{4}$을 잘라낸 입체도형의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `남은 구면의 넓이는 $\\dfrac{3}{4}\\times4\\pi\\times${r}^2=${3*r*r}\\pi$, 두 반원 절단면의 넓이 합은 $2\\times\\dfrac{1}{2}\\pi\\times${r}^2=${r*r}\\pi$이다.\n따라서 겉넓이는 $${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1b_u5_2_3_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 6]), h = randInt(6, 12);
      const a = (2 * Math.pow(r, 3)) / 3 + r * r * h;
      const fig = svgComposite('hemi_cyl', {rLbl:`${r} cm`, hLbl:`${h} cm`});
      return {
        stem: `다음 그림에서 입체도형의 부피가 $a\\pi\\,\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `반구의 부피는 $\\dfrac{2}{3}\\pi\\times${r}^3=${2*Math.pow(r,3)/3}\\pi$, 원기둥의 부피는 $\\pi\\times${r}^2\\times${h}=${r*r*h}\\pi$이다.\n합은 $${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_1_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const m = randInt(2, 5);
      // Pick w,d,h so 2(wd+wh+dh) is divisible by 6, i.e., wd+wh+dh divisible by 3
      const w = 3 * m, d = randInt(4, 8), h = 3 * randInt(2, 5);
      const sa = 2 * (w * d + w * h + d * h);
      const faceArea = sa / 6;
      if (!Number.isInteger(faceArea)) return null;
      const fig = svgRectPrism(`${w} cm`, `${d} cm`, `${h} cm`);
      return {
        stem: `다음 그림에서 직육면체와 겉넓이가 같은 정육면체의 한 면의 넓이를 구하시오.`,
        figure: fig,
        answer: String(faceArea),
        solution: `직육면체의 겉넓이는 $2(${w}\\times${d}+${w}\\times${h}+${d}\\times${h})=${sa}\\,\\mathrm{cm}^2$이다.\n정육면체의 한 면의 넓이는 $${sa}\\div6=${faceArea}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_1_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const top = randInt(3, 6), bot = top + 6, hB = 4, side = 5, len = randInt(6, 11);
      const areaB = ((top + bot) * hB) / 2;
      const perim = top + bot + side * 2;
      const ans = 2 * areaB + perim * len;
      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, `${side} cm`, `${side} cm`);
      return {
        stem: `다음 그림에서 사각기둥의 겉넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `밑면 사다리꼴의 넓이는 $\\dfrac{(${top}+${bot})\\times${hB}}{2}=${areaB}$, 둘레는 $${perim}\\,\\mathrm{cm}$이다.\n겉넓이는 $2\\times${areaB}+${perim}\\times${len}=${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_1_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 7), h = randInt(5, 11);
      const a = 2 * r * r + 2 * r * h;
      const fig = svgSolidNet('cyl', {rLbl:`${r} cm`, hLbl:`${h} cm`});
      return {
        stem: `다음 그림과 같은 전개도로 만들어지는 원기둥의 겉넓이가 $a\\pi\\,\\mathrm{cm}^2$일 때, $a$를 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `원기둥의 겉넓이는 $2\\pi\\times${r}^2+2\\pi\\times${r}\\times${h}=${a}\\pi\\,\\mathrm{cm}^2$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_1_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const top = randInt(3, 6), bot = randInt(top + 2, 10), hB = pick([4, 6]), len = randInt(4, 9);
      const ans = ((top + bot) * hB * len) / 2;
      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, '', '');
      return {
        stem: `다음 그림과 같은 사각기둥의 부피를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `사다리꼴 밑면의 넓이는 $\\dfrac{(${top}+${bot})\\times${hB}}{2}=${(top+bot)*hB/2}$이므로 부피는 $${(top+bot)*hB/2}\\times${len}=${ans}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_1_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([6, 8, 10, 12]), cut = a / 2;
      const vCube = a * a * a;
      const vCut = (a * cut * a) / 2;
      const ans = vCube - vCut;
      const fig = svgRectPrism(`${a} cm`, `${a} cm`, `${a} cm`, {obliqueCut:true, cutLbl:`${cut} cm`});
      return {
        stem: `다음 그림은 한 모서리의 길이가 $${a}\\,\\mathrm{cm}$인 정육면체를 평면으로 비스듬히 잘라 내고 남은 부분이다. 이 입체도형의 부피를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `정육면체의 부피는 $${a}^3=${vCube}$, 잘려 나간 삼각기둥의 부피는 $\\dfrac{${a}\\times${cut}}{2}\\times${a}=${vCut}$이다.\n따라서 남은 부피는 $${vCube}-${vCut}=${ans}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_1_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const triples = [[3,4,5],[5,12,13]];
      const [r, hCone, l] = pick(triples);
      const hCyl = randInt(4, 8);
      const a = r * r + 2 * r * hCyl + r * l;
      const fig = svgRev2D('tri_rect', {wLbl:`${r} cm`, h1Lbl:`${hCyl} cm`, h2Lbl:`${hCone} cm`});
      return {
        stem: `다음 그림과 같은 평면도형을 직선 $l$을 회전축으로 한 바퀴 회전시킬 때 생기는 입체도형의 겉넓이가 $a\\pi\\,\\mathrm{cm}^2$일 때, $a$를 구하시오. (단, 원뿔의 모선 길이는 $${l}\\,\\mathrm{cm}$이다.)`,
        figure: fig,
        answer: String(a),
        solution: `원기둥 밑면($${r}^2\\pi$), 원기둥 옆면($2\\pi\\times${r}\\times${hCyl}=${2*r*hCyl}\\pi$), 원뿔 옆면($\\pi\\times${r}\\times${l}=${r*l}\\pi$)의 합은 $${a}\\pi$이다.\n따라서 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_1_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([4, 6, 8]), h = pick([6, 8, 10, 12]);
      const vBig = (r * r * h) / 3;
      const vSmall = ((r/2) * (r/2) * (h/2)) / 3;
      const a = vBig - vSmall;
      if (!Number.isInteger(a)) return null;
      const fig = svgCone(`${r} cm`, `${h} cm`, '', {cutFrac:0.5});
      return {
        stem: `다음 그림은 밑면의 반지름이 $${r}\\,\\mathrm{cm}$이고 높이가 $${h}\\,\\mathrm{cm}$인 원뿔을 높이의 절반인 위치에서 밑면에 평행한 평면으로 잘라 내고 남은 부분이다. 이 입체도형의 부피가 $a\\pi\\,\\mathrm{cm}^3$일 때, $a$를 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `큰 원뿔의 부피는 $${vBig}\\pi$, 닮음비가 $1:2$인 위쪽 작은 원뿔의 부피는 $\\dfrac{1}{8}\\times${vBig}\\pi=${vSmall}\\pi$이다.\n남은 부피는 $${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_1_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([6, 9, 12]), b = pick([8, 12, 16]), h = pick([4, 6]);
      const vTot = a * b * h;
      const vRem = vTot / 6;
      const vOut = vTot - vRem;
      const fig = svgRectPrism(`${a} cm`, `${b} cm`, `${h} cm`, {water:'tetra'});
      const mc = mcFrom(vOut, [vRem, vTot/3, vTot/2, vTot], x=>`$${x}\\,\\mathrm{cm}^3$`);
      return {
        stem: `다음 그림에서 직육면체 모양의 수조에 물을 가득 채운 뒤 수조를 기울여 물을 흘려 보냈다. 그림과 같이 물이 남았을 때, 흘려 보낸 물의 부피를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `전체 물의 부피는 $${a}\\times${b}\\times${h}=${vTot}\\,\\mathrm{cm}^3$, 남은 삼각뿔의 부피는 $\\dfrac{1}{6}\\times${vTot}=${vRem}\\,\\mathrm{cm}^3$이다.\n따라서 흘려 보낸 물의 부피는 $${vTot}-${vRem}=${vOut}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_1_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 6, 9]), d = 2 * r;
      const h = 2 * d;
      const a = r * r * h - (8 * Math.pow(r, 3)) / 3;
      const fig = svgCylinder('', `${h} cm`, {dLbl:`${d} cm`, spheres:2, W:170, H:170});
      return {
        stem: `다음 그림에서 지름 $${d}\\,\\mathrm{cm}$인 장식용 구 두 개가 원기둥 모양의 보관함에 꼭 맞게 들어 있다. 보관함에서 두 구를 제외한 부분의 부피가 $a\\pi\\,\\mathrm{cm}^3$일 때, $a$를 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `원기둥의 반지름은 $${r}\\,\\mathrm{cm}$, 높이는 $${h}\\,\\mathrm{cm}$이므로 부피는 $${r*r*h}\\pi$이다.\n구 $2$개의 부피는 $${8*Math.pow(r,3)/3}\\pi$이므로 차는 $${a}\\pi$에서 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_2_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = randInt(2, 5), r2 = randInt(r1 + 2, 8);
      const a = r1 * r1 + r2 * r2;
      const fig = svgRev2D('trap', {topLbl:`${r1} cm`, botLbl:`${r2} cm`, hLbl:`${randInt(4,7)} cm`});
      return {
        stem: `다음 그림에서 사다리꼴을 직선 $l$을 축으로 한 바퀴 돌렸다. 생기는 회전체의 두 밑면 넓이의 합이 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$를 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `두 밑면의 반지름은 각각 $${r1}\\,\\mathrm{cm}$, $${r2}\\,\\mathrm{cm}$이므로 넓이의 합은 $\\pi\\times${r1}^2+\\pi\\times${r2}^2=${a}\\pi$에서 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_2_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(2, 6), r = 2 * a;
      const fig = svgCylinder(`${r} cm`, 'h cm');
      return {
        stem: `다음 그림에서 원기둥의 밑면 반지름은 $${r}\\,\\mathrm{cm}$이다. 밑면에 평행한 단면의 넓이와 축을 포함하는 단면의 넓이가 같을 때, 원기둥의 높이가 $a\\pi\\,\\mathrm{cm}$일 경우 $a$를 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `밑면의 넓이는 $${r}^2\\pi=${r*r}\\pi$, 축을 포함하는 단면의 넓이는 $${2*r}h$이다.\n$${2*r}h=${r*r}\\pi$이므로 $h=${a}\\pi$, 즉 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_2_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = 3, b = 4, c = 5, h = randInt(5, 10);
      const sa = a * b + (a + b + c) * h;
      const fig = svgSolidNet('tri_prism', {aLbl:`${a}`, bLbl:`${b}`, cLbl:`${c}`, hLbl:`${h}`});
      const mc = mcFrom(sa, [sa-12, sa-6, sa+6, sa+12], x=>`$${x}\\,\\mathrm{cm}^{2}$`);
      return {
        stem: `다음 그림에서 전개도로 만든 삼각기둥의 겉넓이를 고르시오. (단, 단위는 $\\mathrm{cm}$)`,
        figure: fig,
        ...mc,
        solution: `두 밑면의 넓이 합은 $${a}\\times${b}=${a*b}$, 옆넓이는 $(${a}+${b}+${c})\\times${h}=${(a+b+c)*h}$이므로 겉넓이는 $${sa}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_2_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(4, 8), h = randInt(4, 10);
      const sa = 2 * a * a + 4 * a * h;
      const mc = mcFrom(h, [h-1, h+1, h+2, h+3].filter(v=>v>0), x=>`$${x}\\,\\mathrm{cm}$`);
      return {
        stem: `밑면이 한 변의 길이 $${a}\\,\\mathrm{cm}$인 정사각형인 직육면체의 겉넓이가 $${sa}\\,\\mathrm{cm}^{2}$일 때, 높이를 고르시오.`,
        ...mc,
        solution: `$2\\times${a}^2+4\\times${a}\\times h=${sa}$이므로 $${4*a}h=${sa-2*a*a}$, $h=${h}\\,\\mathrm{cm}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_2_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(2, 6), h = randInt(8, 16);
      const a = 2 * r * h;
      const fig = svgCylinder(`${r} cm`, `${h} cm`, {horizontal:true});
      return {
        stem: `다음 그림에서 반지름 $${r}\\,\\mathrm{cm}$, 길이 $${h}\\,\\mathrm{cm}$인 원기둥 모양의 인쇄용 롤러에 잉크를 묻혀 종이 위로 한 바퀴 굴렸다. 잉크가 묻은 부분의 넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때 $a$를 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `한 바퀴 굴린 넓이는 원기둥의 옆넓이와 같으므로 $2\\pi\\times${r}\\times${h}=${a}\\pi\\,\\mathrm{cm}^2$이다.\n따라서 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_2_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(2, 6), h = randInt(6, 14);
      const w = 2 * r;
      const a = r * r * h;
      const fig = svgWrap(220, 120, `<rect x="35" y="20" width="140" height="72" fill="#f1f5f9" stroke="#1e293b" stroke-width="1.5"/>` + svgText(105, 108, `${w}π cm`) + svgText(195, 60, `${h} cm`));
      return {
        stem: `다음 그림에서 직사각형은 원기둥의 옆면을 펼친 것이다. 직사각형의 가로가 $${w}\\pi\\,\\mathrm{cm}$, 세로가 $${h}\\,\\mathrm{cm}$일 때, 원기둥의 부피가 $a\\pi\\,\\mathrm{cm}^{3}$이면 $a$를 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `밑면의 둘레가 $2\\pi r=${w}\\pi$이므로 $r=${r}\\,\\mathrm{cm}$이다.\n따라서 부피는 $\\pi\\times${r}^2\\times${h}=${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_2_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rIn = randInt(2, 4), rOut = randInt(rIn + 2, 8), h = randInt(4, 9);
      const a = (rOut * rOut - rIn * rIn) * h;
      const fig = svgCylinder(`${rOut} cm`, `${h} cm`, {rIn:`${rIn} cm`});
      return {
        stem: `다음 그림에서 바깥 반지름 $${rOut}\\,\\mathrm{cm}$, 안쪽 반지름 $${rIn}\\,\\mathrm{cm}$, 높이 $${h}\\,\\mathrm{cm}$인 원기둥 모양 관의 부피가 $a\\pi\\,\\mathrm{cm}^{3}$일 때 $a$를 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `관의 부피는 $\\pi(${rOut}^2-${rIn}^2)\\times${h}=${a}\\pi\\,\\mathrm{cm}^3$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_2_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const b = randInt(4, 8), h = randInt(4, 9);
      const ans = b * b + 2 * b * h;
      const fig = svgSolidNet('sq_pyr', {bLbl:`${b} cm`, hLbl:`${h} cm`});
      return {
        stem: `다음 그림에서 전개도로 나타낸 사각뿔의 옆면은 모두 합동인 삼각형이다. 밑면 한 변이 $${b}\\,\\mathrm{cm}$이고 각 옆면 삼각형의 높이가 $${h}\\,\\mathrm{cm}$일 때, 사각뿔의 겉넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `밑면의 넓이는 $${b}^2=${b*b}$, 네 옆면의 넓이 합은 $4\\times\\dfrac{${b}\\times${h}}{2}=${2*b*h}$이다.\n따라서 겉넓이는 $${b*b}+${2*b*h}=${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_2_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 6), x = randInt(6, 12);
      const sa = r * r + r * x;
      const fig = svgSolidNet('cone', {rLbl:`${r} cm`, lLbl:'x cm'});
      const mc = mcFrom(x, [x-3, x-2, x+2, x+4].filter(v=>v>0), v=>`$${v}\\,\\mathrm{cm}$`);
      return {
        stem: `다음 그림에서 전개도로 나타낸 원뿔의 밑면 반지름이 $${r}\\,\\mathrm{cm}$이고 겉넓이가 $${sa}\\pi\\,\\mathrm{cm}^{2}$일 때, 모선의 길이 $x$의 값을 고르시오.`,
        figure: fig,
        ...mc,
        solution: `$\\pi\\times${r}^2+\\pi\\times${r}\\times x=${sa}\\pi$이므로 $${r}x=${sa-r*r}$, $x=${x}\\,\\mathrm{cm}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_2_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 6, 9]);
      const a = 3 * r * r, b = (2 * Math.pow(r, 3)) / 3;
      const ans = a + b;
      const fig = svgSphere(`${r} cm`, {hemi:true});
      return {
        stem: `다음 그림에서 반지름이 $${r}\\,\\mathrm{cm}$인 반구의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$, 부피가 $b\\pi\\,\\mathrm{cm}^{3}$일 때, $a+b$를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `반구의 겉넓이는 $3\\pi\\times${r}^2=${a}\\pi$, 부피는 $\\dfrac{2}{3}\\pi\\times${r}^3=${b}\\pi$이므로 $a+b=${a}+${b}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_3_002":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([2, 3, 4]), r = 2 * a;
      const fig = svgCylinder(`${r} cm`, 'h cm');
      const mc = mcFrom(`${a}\\pi`, [`\\pi`, `${a+1}\\pi`, `${2*a}\\pi`, `${a}`], x=>`$${x}\\,\\mathrm{cm}$`);
      return {
        stem: `다음 그림에서 원기둥의 밑면 반지름은 $${r}\\,\\mathrm{cm}$이다. 밑면에 평행한 단면의 넓이와 회전축을 포함하는 단면의 넓이가 같을 때, 원기둥의 높이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `$\\pi\\times${r}^2=${2*r}h$이므로 $h=${a}\\pi\\,\\mathrm{cm}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_3_003":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(2, 5), h = randInt(6, 13);
      const w = 2 * r;
      const a = 2 * r * r + w * h;
      const fig = svgWrap(220, 120, `<rect x="35" y="20" width="140" height="72" fill="#f1f5f9" stroke="#1e293b" stroke-width="1.5"/>` + svgText(105, 108, `${w}π cm`) + svgText(195, 60, `${h} cm`));
      return {
        stem: `다음 그림에서 원기둥의 옆면을 펼친 직사각형의 가로는 $${w}\\pi\\,\\mathrm{cm}$이고 세로는 $${h}\\,\\mathrm{cm}$이다. 이 원기둥의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$를 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `밑면의 반지름이 $${r}\\,\\mathrm{cm}$이므로 두 밑면의 넓이는 $2\\pi\\times${r}^2=${2*r*r}\\pi$, 옆넓이는 $${w}\\pi\\times${h}=${w*h}\\pi$이다.\n따라서 겉넓이는 $${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_3_004":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 6), h = randInt(8, 15);
      const a = 2 * r * h;
      const fig = svgCylinder(`${r} cm`, `${h} cm`, {horizontal:true});
      return {
        stem: `다음 그림에서 밑면인 원의 반지름이 $${r}\\,\\mathrm{cm}$이고 높이가 $${h}\\,\\mathrm{cm}$인 원기둥 모양의 롤러에 페인트를 묻혀 벽면에 한 바퀴 굴렸다. 페인트가 칠해진 부분의 넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$를 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `칠해진 부분의 넓이는 원기둥의 옆넓이 $2\\pi\\times${r}\\times${h}=${a}\\pi\\,\\mathrm{cm}^2$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_3_005":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const w = randInt(4, 7), d = randInt(4, 7), h = randInt(5, 9);
      const ans = 2 * (w * d + w * h + d * h);
      const fig = svgRectPrism(`${w} cm`, `${d} cm`, `${h} cm`, {cutCorner:true, cwLbl:'2', cdLbl:'2', chLbl:'2'});
      return {
        stem: `다음 그림에서 가로 $${w}\\,\\mathrm{cm}$, 세로 $${d}\\,\\mathrm{cm}$, 높이 $${h}\\,\\mathrm{cm}$인 직육면체의 한쪽 꼭짓점에서 작은 직육면체를 잘라 냈다. 이 입체도형의 겉넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `작은 직육면체를 잘라 내어도 겉넓이는 원래 직육면체의 겉넓이와 같다.\n따라서 $2(${w}\\times${d}+${w}\\times${h}+${d}\\times${h})=${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_3_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = 5, b = 12, c = 13, h = randInt(6, 12);
      const vol = (a * b * h) / 2;
      const fig = svgSolidNet('tri_prism', {aLbl:`${a}`, bLbl:`${b}`, cLbl:`${c}`, hLbl:`${h}`});
      const mc = mcFrom(vol, [vol-30, vol+30, vol*2, vol+60], x=>`$${x}\\,\\mathrm{cm}^{3}$`);
      return {
        stem: `다음 그림에서 전개도로 만들어지는 삼각기둥의 부피를 고르시오. (단, 단위는 $\\mathrm{cm}$)`,
        figure: fig,
        ...mc,
        solution: `밑면 직각삼각형의 넓이는 $\\dfrac{1}{2}\\times${a}\\times${b}=30\\,\\mathrm{cm}^2$이고 높이는 $${h}\\,\\mathrm{cm}$이므로 부피는 $30\\times${h}=${vol}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_3_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(4, 9), d = 2 * r;
      const a = 2 * r * r;
      const fig = svgSphere('', {dLbl:`${d} cm`, seam:true});
      const mc = numChoices(a, [-25, -10, 25, 50].filter(v=>a+v>0));
      return {
        stem: `다음 그림에서 지름의 길이가 $${d}\\,\\mathrm{cm}$인 공의 겉면은 합동인 두 조각으로 되어 있다. 한 조각의 넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `반지름이 $${r}\\,\\mathrm{cm}$인 구의 겉넓이는 $4\\pi\\times${r}^2=${4*r*r}\\pi$이므로 한 조각의 넓이는 $${a}\\pi$에서 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_3_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = pick([2, 3, 4]), r2 = pick([3, 5, 6]);
      if (r1 >= r2) return null;
      const g = gcd(r1, r2);
      const a = r1 / g, b = r2 / g;
      const c = `${a*a*a}:${b*b*b}`;
      const w = [...new Set([`${a}:${b}`, `${a*a}:${b*b}`, `${a*a}:${b*b*b}`, `${a*a*a}:${b*b}`, `${a}:${b*b}`, `${a*a*a}:${b*b*b+1}`, `${a*a}:${b*b*b+1}`, `${a}:${b*b*b}`, `${a}:${b*b*b}`, `${a*a*a}:${b*b*b+2}`].filter(x => x !== c))].slice(0, 4);
      const mc = mcFrom(c, w, x=>`$${x}$`);
      return {
        stem: `반지름의 길이가 $${r1}\\,\\mathrm{cm}$인 구의 부피를 $A$라 하고, 반지름의 길이가 $${r2}\\,\\mathrm{cm}$인 구의 부피를 $B$라 할 때, $A:B$를 가장 간단한 정수의 비로 나타낸 것을 고르시오.`,
        ...mc,
        solution: `반지름의 비가 $${r1}:${r2}=${a}:${b}$이므로 부피의 비는 $${a}^3:${b}^3=${c}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1c_u7_1_3_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 6]), d = 2 * r;
      const h = 3 * d;
      const a = r * r * h - 4 * Math.pow(r, 3);
      const fig = svgCylinder('', `${h} cm`, {dLbl:`${d} cm`, spheres:3, W:170, H:175});
      const mc = numChoices(a, [-108, 108, 216, 432].filter(v=>a+v>0));
      return {
        stem: `다음 그림에서 지름이 $${d}\\,\\mathrm{cm}$인 테니스공 $3$개가 원기둥 모양의 통 안에 꼭 맞게 들어 있다. 통에서 비어 있는 부분의 부피가 $a\\pi\\,\\mathrm{cm}^{3}$일 때, $a$를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `통의 부피는 $\\pi\\times${r}^2\\times${h}=${r*r*h}\\pi$, 공 $3$개의 부피는 $3\\times\\dfrac{4}{3}\\pi\\times${r}^3=${4*Math.pow(r,3)}\\pi$이다.\n따라서 빈 부분의 부피는 $${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1d_u5_2_1_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = 5, b = 12, c = 13, h = randInt(4, 9);
      const ans = a * b + (a + b + c) * h;
      const fig = svgTriPrism(`${a} cm`, `${b} cm`, `${c} cm`, `${h} cm`);
      return {
        stem: `다음 그림과 같은 삼각기둥의 겉넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `두 밑면의 넓이 합은 $${a}\\times${b}=${a*b}$, 옆넓이는 $(${a}+${b}+${c})\\times${h}=${(a+b+c)*h}$이므로 겉넓이는 $${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1d_u5_2_1_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = 5, b = 12, c = 13, h = randInt(7, 13);
      const sa = a * b + (a + b + c) * h;
      const fig = svgSolidNet('tri_prism', {aLbl:`${a}`, bLbl:`${b}`, cLbl:`${c}`, hLbl:`${h}`});
      const mc = mcFrom(sa, [sa-60, sa-30, sa+30, sa+60], x=>`$${x}\\,\\mathrm{cm}^{2}$`);
      return {
        stem: `다음 그림에서 전개도로 나타낸 삼각기둥의 겉넓이를 고르시오. (단, 단위는 $\\mathrm{cm}$)`,
        figure: fig,
        ...mc,
        solution: `두 밑면의 넓이 합은 $${a}\\times${b}=${a*b}$, 옆넓이는 $30\\times${h}=${30*h}$이므로 겉넓이는 $${sa}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1d_u5_2_1_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const d1 = pick([6, 8, 10]), d2 = pick([4, 6, 8]), h = randInt(5, 10);
      const area = (d1 * d2) / 2;
      const ans = area * h;
      const fig = svgWrap(210, 145,
        `<polygon points="105,22 165,58 105,94 45,58" fill="#f1f5f9" stroke="#1e293b" stroke-width="1.6"/>` +
        drawLine([45,58],[165,58],true,'#2563eb',1.2) + drawLine([105,22],[105,94],true,'#2563eb',1.2) +
        svgText(138,53,`${d1} cm`,{size:11}) + svgText(120,76,`${d2} cm`,{size:11}) +
        svgText(105,126,`높이: ${h} cm`,{size:12})
      );
      return {
        stem: `다음 그림에서 두 대각선의 길이가 각각 $${d1}\\,\\mathrm{cm}$, $${d2}\\,\\mathrm{cm}$인 마름모를 밑면으로 하는 각기둥의 높이가 $${h}\\,\\mathrm{cm}$일 때, 부피를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `마름모 밑면의 넓이는 $\\dfrac{${d1}\\times${d2}}{2}=${area}\\,\\mathrm{cm}^2$이므로 부피는 $${area}\\times${h}=${ans}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1d_u5_2_1_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(2, 6), h = randInt(4, 10);
      const a = r * r * h;
      const fig = svgCylinder(`${r} cm`, `${h} cm`);
      return {
        stem: `다음 그림에서 원기둥의 부피가 $a\\pi\\,\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `원기둥의 부피는 $\\pi\\times${r}^2\\times${h}=${a}\\pi\\,\\mathrm{cm}^3$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1d_u5_2_1_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 6), l = randInt(r + 2, 11);
      const a = r * r + r * l;
      const fig = svgCone(`${r} cm`, '', `${l} cm`);
      return {
        stem: `다음 그림과 같은 원뿔의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `원뿔의 겉넓이는 $\\pi\\times${r}^2+\\pi\\times${r}\\times${l}=${a}\\pi\\,\\mathrm{cm}^2$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1d_u5_2_1_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const b1 = randInt(2, 5), b2 = randInt(b1 + 2, 9), s = randInt(3, 7);
      const sa = b1 * b1 + b2 * b2 + 2 * (b1 + b2) * s;
      const fig = svgNGonFrustum(4, {topLbl:`${b1} cm`, botLbl:`${b2} cm`, slantLbl:`${s} cm`});
      const mc = mcFrom(sa, [sa-20, sa-10, sa+10, sa+20], x=>`$${x}\\,\\mathrm{cm}^{2}$`);
      return {
        stem: `다음 그림과 같이 밑면이 정사각형이고 옆면은 모두 합동인 사다리꼴로 이루어진 사각뿔대의 겉넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `두 밑면의 넓이 합은 $${b1}^2+${b2}^2=${b1*b1+b2*b2}$, 네 옆면의 넓이 합은 $4\\times\\dfrac{(${b1}+${b2})\\times${s}}{2}=${2*(b1+b2)*s}$이므로 겉넓이는 $${sa}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1d_u5_2_1_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([4, 6, 8]), b = pick([3, 5, 6]), h = pick([6, 9, 12]);
      const ans = (a * b * h) / 6;
      const fig = svgTriPyramid(`${a} cm`, `${b} cm`, `${h} cm`);
      return {
        stem: `다음 그림과 같은 삼각뿔의 부피를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `밑면의 넓이는 $\\dfrac{1}{2}\\times${a}\\times${b}=${a*b/2}$이므로 부피는 $\\dfrac{1}{3}\\times${a*b/2}\\times${h}=${ans}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1d_u5_2_1_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 9);
      const a = 4 * r * r;
      const fig = svgSphere(`${r} cm`);
      return {
        stem: `다음 그림과 같은 구의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `구의 겉넓이는 $4\\pi\\times${r}^2=${a}\\pi\\,\\mathrm{cm}^2$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1d_u5_2_1_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 6, 9]), d = 2 * r;
      const a = (4 * Math.pow(r, 3)) / 3;
      const fig = svgSphere('', {dLbl:`${d} cm`});
      return {
        stem: `다음 그림과 같은 구의 부피가 $a\\pi\\,\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `지름이 $${d}\\,\\mathrm{cm}$이므로 반지름은 $${r}\\,\\mathrm{cm}$이다.\n부피는 $\\dfrac{4}{3}\\pi\\times${r}^3=${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1d_u5_2_2_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const top = randInt(2, 5), bot = randInt(top + 2, 9), hB = pick([4, 6]), len = randInt(3, 8);
      const ans = ((top + bot) * hB * len) / 2;
      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, '', '');
      return {
        stem: `다음 그림과 같은 사각기둥의 부피를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `밑면 사다리꼴의 넓이는 $\\dfrac{(${top}+${bot})\\times${hB}}{2}=${(top+bot)*hB/2}$이므로 부피는 $${(top+bot)*hB/2}\\times${len}=${ans}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1d_u5_2_3_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(2, 6), h = randInt(4, 9);
      const ans = r * h;
      const fig = svgRev2D('rt_tri', {wLbl:`${r} cm`, hLbl:`${h} cm`});
      const mc = mcFrom(ans, [ans/2, ans*2, ans+4, ans+6].filter(v=>Number.isInteger(v)&&v>0), x=>`$${x}\\,\\mathrm{cm}^{2}$`);
      return {
        stem: `다음 그림에서 직각삼각형을 직선 $l$을 회전축으로 하여 $1$회전 시킬 때 만들어지는 회전체를 회전축을 포함하는 평면으로 자를 때 생기는 단면의 넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `단면은 밑변이 $2\\times${r}=${2*r}\\,\\mathrm{cm}$, 높이가 $${h}\\,\\mathrm{cm}$인 이등변삼각형이므로 넓이는 $\\dfrac{1}{2}\\times${2*r}\\times${h}=${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1d_u5_2_3_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const b1 = randInt(3, 5), b2 = randInt(b1 + 2, 9), s = randInt(4, 8);
      const sa = b1 * b1 + b2 * b2 + 2 * (b1 + b2) * s;
      const fig = svgNGonFrustum(4, {topLbl:`${b1} cm`, botLbl:`${b2} cm`, slantLbl:`${s} cm`});
      const mc = mcFrom(sa, [sa-30, sa-18, sa+15, sa+30], x=>`$${x}\\,\\mathrm{cm}^{2}$`);
      return {
        stem: `다음 그림에서 사각뿔대의 겉넓이를 고르시오. (단, 두 밑면은 정사각형이고 옆면은 모두 합동이다.)`,
        figure: fig,
        ...mc,
        solution: `두 밑면의 넓이 합은 $${b1}^2+${b2}^2=${b1*b1+b2*b2}$, 옆면 $4$개의 넓이 합은 $4\\times\\dfrac{(${b1}+${b2})\\times${s}}{2}=${2*(b1+b2)*s}$이므로 겉넓이는 $${sa}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1d_u5_2_3_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 6), d = 2 * r, h = randInt(10, 18), nRev = pick([2, 3, 4]);
      const a = 2 * r * h * nRev;
      const fig = svgCylinder('', `${h} cm`, {horizontal:true, rLbl:`지름 ${d} cm`});
      return {
        stem: `다음 그림에서 밑면의 지름의 길이가 $${d}\\,\\mathrm{cm}$, 높이가 $${h}\\,\\mathrm{cm}$인 원기둥 모양의 롤러로 벽에 페인트칠을 하려고 한다. 롤러를 멈추지 않고 $${nRev}$바퀴 연속하여 굴렸을 때, 페인트가 칠해진 벽면의 넓이를 $a\\pi\\,\\mathrm{cm}^{2}$라 하자. $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `한 바퀴 굴릴 때 칠해지는 넓이는 $\\pi\\times${d}\\times${h}=${d*h}\\pi$이므로 $${nRev}$바퀴 굴리면 $${a}\\pi$이다.\n따라서 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1d_u5_2_3_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rIn = randInt(1, 3), w = randInt(2, 4), rOut = rIn + w, h = randInt(5, 9);
      const vol = (rOut * rOut - rIn * rIn) * h;
      const fig = svgRev2D('rect_offset', {gLbl:`${rIn} cm`, wLbl:`${w} cm`, hLbl:`${h} cm`});
      const mc = piChoices(vol, [-24, -12, 12, 24], '\\mathrm{cm}^{3}');
      return {
        stem: `다음 그림에서 직사각형을 직선 $l$을 축으로 하여 $1$회전 시켜 만든 회전체의 부피를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `바깥 반지름 $${rOut}\\,\\mathrm{cm}$, 안쪽 반지름 $${rIn}\\,\\mathrm{cm}$, 높이 $${h}\\,\\mathrm{cm}$이므로 부피는 $\\pi(${rOut}^2-${rIn}^2)\\times${h}=${vol}\\pi\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1d_u5_2_3_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const l = randInt(12, 20), c = pick([30, 40, 50, 60]);
      const ans = (l * c) / 2;
      const fig = svgCone('', '', `${l} cm`);
      return {
        stem: `원뿔 모양의 고깔모자를 만들려고 한다. 고깔모자의 모선의 길이를 $${l}\\,\\mathrm{cm}$, 밑면의 원주를 $${c}\\,\\mathrm{cm}$가 되게 하고 색 도화지가 겹치는 부분은 없다고 할 때, 고깔모자를 만드는 데 필요한 색 도화지의 넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `부채꼴의 넓이는 $\\dfrac{1}{2}\\times(\\text{모선})\\times(\\text{호의 길이})=\\dfrac{1}{2}\\times${l}\\times${c}=${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1d_u5_2_3_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([1, 2]);
      const r = 3 * k, h = 4 * k, l = 5 * k;
      const a = r * r + r * l;
      const fig = svgRev2D('rt_tri', {wLbl:`${r} cm`, lLbl:`${l} cm`});
      return {
        stem: `다음 그림에서 직각삼각형을 직선 $l$을 회전축으로 하여 $2$회전 시킬 때 생기는 입체도형의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때 $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `반지름 $${r}\\,\\mathrm{cm}$, 모선 $${l}\\,\\mathrm{cm}$인 원뿔이 생기므로 겉넓이는 $\\pi\\times${r}^2+\\pi\\times${r}\\times${l}=${a}\\pi$에서 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1d_u5_2_3_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([3, 5, 6]), h = pick([9, 12, 15, 18]);
      const vol = (a * a * h) / 3;
      const mc = mcFrom(h, [h/3, h/2, h+6, h*2].filter(v=>Number.isInteger(v)&&v>0), x=>`$${x}\\,\\mathrm{cm}$`);
      return {
        stem: `밑면이 한 변의 길이가 $${a}\\,\\mathrm{cm}$인 정사각형인 사각뿔의 부피가 $${vol}\\,\\mathrm{cm}^{3}$일 때, 이 사각뿔의 높이를 고르시오.`,
        ...mc,
        solution: `$\\dfrac{1}{3}\\times${a}^2\\times h=${vol}$이므로 $h=${h}\\,\\mathrm{cm}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1d_u5_2_3_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = randInt(2, 7);
      return {
        stem: `어떤 구의 반지름의 길이를 $${k}$배 늘이면 겉넓이는 몇 배가 되는지 구하시오.`,
        answer: String(k * k),
        solution: `구의 겉넓이는 반지름의 제곱에 비례하므로 $${k}^2=${k*k}$배가 된다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1d_u5_2_3_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 6]), h = randInt(5, 10);
      const vol = r * r * h + (4 * Math.pow(r, 3)) / 3;
      const fig = svgComposite('capsule', {rLbl:`${r} cm`, hLbl:`${h} cm`});
      const mc = piChoices(vol, [-18, -9, 18, 36], '\\mathrm{cm}^{3}');
      return {
        stem: `다음 그림에서 입체도형의 부피를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `양 끝의 두 반구를 합하면 반지름 $${r}\\,\\mathrm{cm}$인 구 하나가 되므로 부피는 $\\pi\\times${r}^2\\times${h}+\\dfrac{4}{3}\\pi\\times${r}^3=${vol}\\pi\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1e_u5_2_1_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const top = randInt(2, 5), bot = randInt(top + 2, 9), hB = pick([4, 6]), len = randInt(5, 10);
      const ans = ((top + bot) * hB * len) / 2;
      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, '', '');
      return {
        stem: `다음 그림과 같은 사각기둥의 부피를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `사다리꼴 밑면의 넓이는 $\\dfrac{(${top}+${bot})\\times${hB}}{2}=${(top+bot)*hB/2}$이므로 부피는 $${(top+bot)*hB/2}\\times${len}=${ans}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1e_u5_2_1_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const top = randInt(3, 6), bot = top + 6, hB = 4, side = 5, len = randInt(5, 10);
      const areaB = ((top + bot) * hB) / 2;
      const perim = top + bot + side * 2;
      const sa = 2 * areaB + perim * len;
      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, `${side} cm`, `${side} cm`);
      const mc = mcFrom(sa, [sa-24, sa-12, sa+12, sa+24], x=>`$${x}\\,\\mathrm{cm}^{2}$`);
      return {
        stem: `다음 그림과 같은 입체도형의 겉넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `밑면의 넓이는 $${areaB}$, 둘레는 $${perim}$이므로 겉넓이는 $2\\times${areaB}+${perim}\\times${len}=${sa}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1e_u5_2_1_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = pick([2, 3, 4]), r2 = r1 * 2, h = pick([3, 6]);
      const k = (h * (r2 * r2 + r2 * r1 + r1 * r1)) / 3;
      const fig = svgRev2D('trap', {topLbl:`${r1} cm`, botLbl:`${r2} cm`, hLbl:`${h} cm`});
      const mc = numChoices(k, [-36, -18, 18, 36]);
      return {
        stem: `다음 그림과 같은 평면도형을 직선 $l$을 회전축으로 하여 $1$회전 시킬 때 생기는 회전체의 부피가 $k\\pi\\,\\mathrm{cm}^{3}$일 때 $k$의 값을 고르시오.`,
        figure: fig,
        ...mc,
        solution: `원뿔대의 부피는 $\\dfrac{1}{3}\\pi\\times${h}\\times(${r2}^2+${r2}\\times${r1}+${r1}^2)=${k}\\pi$이므로 $k=${k}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1e_u5_2_1_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(2, 6), d = 2 * r;
      const k = 3 * r * r;
      const fig = svgSphere('', {dLbl:`${d} cm`, hemi:true});
      const mc = numChoices(k, [-8, -4, 4, 8]);
      return {
        stem: `다음 그림과 같은 반구의 겉넓이가 $k\\pi\\,\\mathrm{cm}^{2}$일 때 $k$의 값을 고르시오.`,
        figure: fig,
        ...mc,
        solution: `반지름이 $${r}\\,\\mathrm{cm}$이므로 반구의 겉넓이는 $3\\pi\\times${r}^2=${k}\\pi$에서 $k=${k}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1e_u5_2_2_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const area = randInt(12, 28), h = randInt(6, 14);
      const ans = area * h;
      const fig = svgNGonPrism(5, {hLbl:`${h} cm`, baseLbl:`밑넓이: ${area} cm²`});
      return {
        stem: `다음 그림에서 밑넓이가 $${area}\\,\\mathrm{cm}^{2}$이고 높이가 $${h}\\,\\mathrm{cm}$인 기둥의 부피를 $\\mathrm{cm}^{3}$ 단위로 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `기둥의 부피는 $(\\text{밑넓이})\\times(\\text{높이})=${area}\\times${h}=${ans}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1e_u5_2_2_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rIn = randInt(2, 4), rOut = randInt(rIn + 2, 7), h = randInt(4, 9);
      const a = (rOut * rOut - rIn * rIn) * h;
      const fig = svgCylinder(`${rOut} cm`, `${h} cm`, {rIn:`${rIn} cm`});
      return {
        stem: `다음 그림과 같이 구멍이 뚫린 입체도형의 부피가 $a\\pi\\,\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `부피는 $\\pi(${rOut}^2-${rIn}^2)\\times${h}=${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1e_u5_2_2_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(2, 6), h = randInt(5, 11);
      const a = 2 * r * r + 2 * r * h;
      const fig = svgCylinder(`${r} cm`, `${h} cm`);
      return {
        stem: `다음 그림에서 기둥의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `원기둥의 겉넓이는 $2\\pi\\times${r}^2+2\\pi\\times${r}\\times${h}=${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1e_u5_2_2_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 6), l = randInt(r + 2, 11);
      const a = r * r + r * l;
      const fig = svgCone(`${r} cm`, '', `${l} cm`);
      return {
        stem: `다음 그림에서 뿔의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `원뿔의 겉넓이는 $\\pi\\times${r}^2+\\pi\\times${r}\\times${l}=${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1e_u5_2_2_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 8);
      const a = 3 * r * r;
      const fig = svgSphere(`${r} cm`, {hemi:true});
      return {
        stem: `다음 그림에서 입체도형의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `반구의 겉넓이는 $3\\pi\\times${r}^2=${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1e_u5_2_3_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = randInt(3, 5), r2 = randInt(r1 + 2, 8), h = randInt(3, 6);
      const ans = (r1 + r2) * h;
      const fig = svgRev2D('trap', {topLbl:`${r1} cm`, botLbl:`${r2} cm`, hLbl:`${h} cm`});
      const mc = mcFrom(ans, [ans/2, ans*2, ans+12, ans-12].filter(v=>Number.isInteger(v)&&v>0), x=>`$${x}\\,\\mathrm{cm}^{2}$`);
      return {
        stem: `다음 그림의 회전체를 회전축을 포함하는 평면으로 자를 때 생기는 단면의 넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `단면은 평행한 두 변이 $${2*r1}\\,\\mathrm{cm}$, $${2*r2}\\,\\mathrm{cm}$이고 높이가 $${h}\\,\\mathrm{cm}$인 사다리꼴이므로 넓이는 $\\dfrac{(${2*r1}+${2*r2})\\times${h}}{2}=${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1e_u5_2_3_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const b = randInt(4, 8), s = randInt(5, 11);
      const ans = b * b + 2 * b * s;
      const fig = svgNGonPyramid(4, {baseLbl:`${b} cm`, slantLbl:`${s} cm`});
      return {
        stem: `다음 그림에서 정사각뿔의 겉넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `밑면의 넓이는 $${b}^2=${b*b}$, 옆면 $4$개의 넓이 합은 $4\\times\\dfrac{${b}\\times${s}}{2}=${2*b*s}$이므로 겉넓이는 $${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1e_u5_2_3_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 9);
      const a = 3 * r * r;
      const fig = svgSphere(`${r} cm`, {hemi:true});
      return {
        stem: `다음 그림에서 반지름의 길이가 $${r}\\,\\mathrm{cm}$인 반구의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `반구의 겉넓이는 $3\\pi\\times${r}^2=${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1e_u5_2_3_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(4, 8), d = 2 * r;
      const a = 2 * r * r;
      const fig = svgSphere('', {dLbl:`${d} cm`, seam:true});
      const mc = mcFrom(a, [r*r, 4*r*r, 8*r*r, a-12].filter(v=>v>0), x=>`$${x}$`);
      return {
        stem: `지름의 길이가 $${d}\\,\\mathrm{cm}$인 구 모양의 공이 있다. 공의 겉면이 다음 그림과 같이 합동인 두 조각으로 이루어져 있을 때, 한 조각의 넓이가 $a\\pi\\,\\mathrm{cm}^{2}$이면 $a$의 값을 고르시오.`,
        figure: fig,
        ...mc,
        solution: `반지름이 $${r}\\,\\mathrm{cm}$이므로 구의 겉넓이는 $4\\pi\\times${r}^2=${4*r*r}\\pi$이고 한 조각의 넓이는 $${a}\\pi$에서 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1f_u5_2_1_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 8), h = randInt(5, 11);
      const a = r * r;
      const fig = svgRev2D('rect', {wLbl:`${r} cm`, hLbl:`${h} cm`});
      return {
        stem: `다음 그림에서 직사각형을 직선 $l$을 회전축으로 하여 $1$회전 시킬 때 생기는 회전체를 회전축에 수직인 평면으로 잘랐다. 단면의 넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$를 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `회전축에 수직인 단면은 반지름이 $${r}\\,\\mathrm{cm}$인 원이므로 넓이는 $\\pi\\times${r}^2=${a}\\pi$에서 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1f_u5_2_1_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const top = randInt(3, 6), bot = top + 3, hB = 4, side = 5, len = randInt(6, 10);
      const areaB = ((top + bot) * hB) / 2;
      const perim = top + bot + hB + side;
      const sa = 2 * areaB + perim * len;
      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, `${hB} cm`, `${side} cm`);
      const mc = mcFrom(sa, [sa-30, sa-12, sa+12, sa+24], x=>`$${x}\\,\\mathrm{cm}^{2}$`);
      return {
        stem: `다음 그림에서 사각기둥의 겉넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `사다리꼴 밑면의 넓이는 $${areaB}$, 둘레는 $${perim}$이므로 겉넓이는 $2\\times${areaB}+${perim}\\times${len}=${sa}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1f_u5_2_1_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(2, 6), h = randInt(4, 9);
      const a = 2 * r * r + 2 * r * h;
      const fig = svgCylinder(`${r} cm`, `${h} cm`);
      return {
        stem: `다음 그림에서 기둥의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$를 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `원기둥의 겉넓이는 $2\\pi\\times${r}^2+2\\pi\\times${r}\\times${h}=${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1f_u5_2_1_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const b1 = randInt(4, 6), b2 = randInt(b1 + 2, 11), s = randInt(5, 9);
      const ans = b1 * b1 + b2 * b2 + 2 * (b1 + b2) * s;
      const fig = svgNGonFrustum(4, {topLbl:`${b1} cm`, botLbl:`${b2} cm`, slantLbl:`${s} cm`});
      return {
        stem: `다음 그림에서 옆면이 모두 합동인 정사각뿔대의 겉넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `두 밑면의 넓이 합은 $${b1}^2+${b2}^2=${b1*b1+b2*b2}$, 옆면 $4$개의 넓이 합은 $4\\times\\dfrac{(${b1}+${b2})\\times${s}}{2}=${2*(b1+b2)*s}$이므로 겉넓이는 $${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1f_u5_2_1_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = 5, b = 12, c = 13, h = randInt(3, 8);
      const ans = a * b + (a + b + c) * h;
      const fig = svgSolidNet('tri_prism', {aLbl:`${a}`, bLbl:`${b}`, cLbl:`${c}`, hLbl:`${h}`});
      return {
        stem: `다음 그림에서 전개도로 만든 입체도형의 겉넓이를 구하시오. (단, 단위는 $\\mathrm{cm}$)`,
        figure: fig,
        answer: String(ans),
        solution: `삼각기둥의 겉넓이는 $2\\times\\dfrac{1}{2}\\times${a}\\times${b}+(${a}+${b}+${c})\\times${h}=${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1f_u5_2_1_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 6), ang = pick([90, 120, 180]);
      const l = (r * 360) / ang;
      const a = r * l + r * r;
      const fig = svgSolidNet('cone', {rLbl:`${r} cm`, lLbl:`${l} cm`, angLbl:`${ang}°`});
      return {
        stem: `다음 그림에서 원뿔의 전개도로 만든 원뿔의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$를 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `겉넓이는 $\\pi\\times${r}^2+\\pi\\times${r}\\times${l}=${a}\\pi\\,\\mathrm{cm}^2$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1f_u5_2_1_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([3, 4, 6]), b = randInt(3, 7), h = randInt(4, 9);
      const ans = (a * b * h) / 2;
      const fig = svgTriPrism(`${a} cm`, `${b} cm`, '', `${h} cm`);
      return {
        stem: `다음 그림에서 기둥의 부피를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `밑면의 넓이는 $\\dfrac{1}{2}\\times${a}\\times${b}=${a*b/2}$이므로 부피는 $${a*b/2}\\times${h}=${ans}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1f_u5_2_1_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 6, 9]);
      const a = 3 * r * r, b = (2 * Math.pow(r, 3)) / 3;
      const ans = a + b;
      const fig = svgSphere(`${r} cm`, {hemi:true});
      return {
        stem: `다음 그림에서 반구의 겉넓이를 $a\\pi\\,\\mathrm{cm}^{2}$, 부피를 $b\\pi\\,\\mathrm{cm}^{3}$라고 할 때, $a+b$의 값을 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `반구의 겉넓이는 $3\\pi\\times${r}^2=${a}\\pi$, 부피는 $\\dfrac{2}{3}\\pi\\times${r}^3=${b}\\pi$이므로 $a+b=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1f_u5_2_1_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = pick([2, 3, 4]), r2 = r1 * 2, h = pick([3, 6]);
      const a = (h * (r2 * r2 + r2 * r1 + r1 * r1)) / 3;
      const fig = svgConeFrustum(`${r1} cm`, `${r2} cm`, `${h} cm`, '');
      return {
        stem: `다음 그림에서 입체도형의 부피가 $a\\pi\\,\\mathrm{cm}^{3}$일 때, $a$를 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `원뿔대의 부피는 $\\dfrac{1}{3}\\pi\\times${h}\\times(${r2}^2+${r2}\\times${r1}+${r1}^2)=${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1f_u5_2_2_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const w = randInt(5, 9), d = randInt(4, 8), h = randInt(4, 8);
      const ans = 2 * (w * d + w * h + d * h);
      const fig = svgRectPrism(`${w} cm`, `${d} cm`, `${h} cm`);
      return {
        stem: `다음 그림에서 기둥의 겉넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `겉넓이는 $2(${w}\\times${d}+${w}\\times${h}+${d}\\times${h})=${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1f_u5_2_2_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(4, 8);
      const sa = 4 * r * r;
      const fig = svgSphere(`${r} cm`);
      const mc = piChoices(sa, [-25, -10, 25, 50].filter(v=>sa+v>0), '\\mathrm{cm}^{2}');
      return {
        stem: `다음 그림에서 입체도형의 겉넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `구의 겉넓이는 $4\\pi\\times${r}^2=${sa}\\pi\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1f_u5_2_2_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 7), l = randInt(r + 2, 12);
      const a = r * r + r * l;
      const fig = svgCone(`${r} cm`, '', `${l} cm`);
      return {
        stem: `다음 그림에서 원뿔의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `원뿔의 겉넓이는 $\\pi\\times${r}^2+\\pi\\times${r}\\times${l}=${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1f_u5_2_2_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = randInt(3, 5), r2 = randInt(r1 + 3, 10), l = randInt(6, 13);
      const sa = r1 * r1 + r2 * r2 + (r1 + r2) * l;
      const fig = svgConeFrustum(`${r1} cm`, `${r2} cm`, '', `${l} cm`);
      const mc = piChoices(sa, [-40, -25, 25, 45], '\\mathrm{cm}^{2}');
      return {
        stem: `다음 그림에서 원뿔대의 겉넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `옆넓이 $\\pi(${r2}+${r1})\\times${l}=${(r1+r2)*l}\\pi$와 두 밑면 넓이 $(${r2}^2+${r1}^2)\\pi=${r1*r1+r2*r2}\\pi$를 더하면 $${sa}\\pi\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1f_u5_2_2_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const w = randInt(7, 10), d = randInt(6, 9), h = randInt(6, 9);
      const cw = randInt(2, 4), cd = randInt(2, 4), ch = randInt(2, 4);
      const vol = w * d * h - cw * cd * ch;
      const fig = svgRectPrism(`${w} cm`, `${d} cm`, `${h} cm`, {cutCorner:true, cwLbl:`${cw}`, cdLbl:`${cd}`, chLbl:`${ch}`});
      const mc = mcFrom(vol, [vol-30, vol-15, vol+15, vol+30], x=>`$${x}\\,\\mathrm{cm}^{3}$`);
      return {
        stem: `다음 그림에서 입체도형의 부피를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `전체 부피 $${w}\\times${d}\\times${h}=${w*d*h}$에서 잘라 낸 부분 $${cw}\\times${cd}\\times${ch}=${cw*cd*ch}$을 빼면 $${vol}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1f_u5_2_2_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 5), hCyl = randInt(4, 7), hCone = pick([3, 6]);
      const vol = r * r * hCyl + (r * r * hCone) / 3;
      const fig = svgRev2D('tri_rect', {wLbl:`${r} cm`, h1Lbl:`${hCyl} cm`, h2Lbl:`${hCone} cm`});
      const mc = piChoices(vol, [-16, -8, 16, 32], '\\mathrm{cm}^{3}');
      return {
        stem: `다음 그림에서 도형을 직선 $l$을 축으로 하여 $1$회전 시킬 때 생기는 입체도형의 부피를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `원기둥($\\pi\\times${r}^2\\times${hCyl}=${r*r*hCyl}\\pi$)과 원뿔($\\dfrac{1}{3}\\pi\\times${r}^2\\times${hCone}=${r*r*hCone/3}\\pi$)의 부피 합은 $${vol}\\pi\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1f_u5_2_2_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const b1 = pick([2, 3, 4]), b2 = b1 * 2, h = pick([3, 6]);
      const ans = (h * (b2 * b2 + b2 * b1 + b1 * b1)) / 3;
      const fig = svgNGonFrustum(4, {topLbl:`${b1} cm`, botLbl:`${b2} cm`, hLbl:`${h} cm`});
      return {
        stem: `다음 그림에서 뿔대의 부피를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `사각뿔대의 부피는 $\\dfrac{${h}}{3}(${b2}^2+${b2}\\times${b1}+${b1}^2)=${ans}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1f_u5_2_2_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = pick([2, 3, 4]), r2 = r1 * 3, h = pick([3, 6, 9]);
      const a = (h * (r2 * r2 + r2 * r1 + r1 * r1)) / 3;
      const fig = svgConeFrustum(`${r1} cm`, `${r2} cm`, `${h} cm`, '');
      return {
        stem: `다음 그림에서 원뿔대의 부피가 $a\\pi\\,\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `원뿔대의 부피는 $\\dfrac{1}{3}\\pi\\times${h}\\times(${r2}^2+${r2}\\times${r1}+${r1}^2)=${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1f_u5_2_2_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const w = randInt(7, 10), d = randInt(6, 9), h = randInt(6, 9);
      const cw = randInt(2, 4), cd = randInt(2, 4), ch = randInt(2, 4);
      const vol = w * d * h - cw * cd * ch;
      const fig = svgRectPrism(`${w} cm`, `${d} cm`, `${h} cm`, {cutCorner:true, cwLbl:`${cw}`, cdLbl:`${cd}`, chLbl:`${ch}`});
      const mc = mcFrom(vol, [vol-12, vol-6, vol+6, vol+12], x=>`$${x}\\,\\mathrm{cm}^{3}$`);
      return {
        stem: `다음 그림에서 직육면체의 일부를 잘라 내어 만든 입체도형의 부피를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `전체 부피 $${w*d*h}$에서 잘라 낸 부분 $${cw*cd*ch}$을 빼면 $${vol}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1f_u5_2_3_006":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(2, 6), h = randInt(4, 9);
      const a = 2 * r * r + 2 * r * h;
      const s1 = svgShape2D('circle').replace('</svg>', svgText(55, 48, `반지름 ${r}`, {size:11}) + '</svg>');
      const s2 = svgShape2D('rect').replace('</svg>', svgText(55, 86, `${2*r} cm`, {size:11}) + svgText(92, 48, `${h} cm`, {size:11}) + '</svg>');
      const fig = svgPanelRow([s1, s2], ['수직 단면', '축 포함 단면'], {cellW:150, cellH:120});
      return {
        stem: `다음 그림은 회전체를 회전축에 수직인 평면과 회전축을 포함하는 평면으로 자른 단면을 나타낸다. 이 회전체의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `반지름 $${r}\\,\\mathrm{cm}$, 높이 $${h}\\,\\mathrm{cm}$인 원기둥이므로 겉넓이는 $2\\pi\\times${r}^2+2\\pi\\times${r}\\times${h}=${a}\\pi$에서 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1f_u5_2_3_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const ang = pick([90, 120, 180]);
      const r = randInt(3, 6);
      const l = (r * 360) / ang;
      const a = r * r + r * l;
      const fig = svgSolidNet('cone', {rLbl:`${r} cm`, angLbl:`${ang}°`});
      return {
        stem: `다음 그림은 원뿔의 전개도이다. 이 원뿔의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `모선 $l$은 $2\\pi l\\times\\dfrac{${ang}}{360}=2\\pi\\times${r}$에서 $l=${l}\\,\\mathrm{cm}$이다.\n따라서 겉넓이는 $\\pi\\times${r}^2+\\pi\\times${r}\\times${l}=${a}\\pi$에서 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1f_u5_2_3_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const b1 = randInt(4, 7), b2 = randInt(b1 + 2, 11), s = randInt(4, 8);
      const ans = b1 * b1 + b2 * b2 + 2 * (b1 + b2) * s;
      const fig = svgNGonFrustum(4, {topLbl:`${b1} cm`, botLbl:`${b2} cm`, slantLbl:`${s} cm`});
      return {
        stem: `다음 그림과 같이 옆면이 모두 합동인 정사각뿔대의 겉넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `두 밑면의 넓이 합은 $${b1}^2+${b2}^2=${b1*b1+b2*b2}$, 네 옆면의 넓이 합은 $4\\times\\dfrac{(${b1}+${b2})\\times${s}}{2}=${2*(b1+b2)*s}$이므로 겉넓이는 $${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1f_u5_2_3_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 7);
      const sa = 4 * r * r;
      const fig = svgSphere(`${r} cm`, {cut:'1/4'});
      const mc = piChoices(sa, [-25, -15, -5, 15].filter(v=>sa+v>0), '\\mathrm{cm}^{2}');
      return {
        stem: `다음 그림에서 반지름의 길이가 $${r}\\,\\mathrm{cm}$인 구의 $\\dfrac{1}{4}$을 잘라냈다. 이 입체도형의 겉넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `남은 구면 $\\dfrac{3}{4}\\times4\\pi\\times${r}^2=${3*r*r}\\pi$와 두 반원 절단면 $\\pi\\times${r}^2$을 더하면 $${sa}\\pi\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1f_u5_2_3_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([6, 9, 12]);
      const vCube = a * a * a;
      const ans = vCube / 3;
      const fig = svgRectPrism(`${a} cm`, `${a} cm`, `${a} cm`, {cornerTriCut:true, verts:true});
      const mc = mcFrom(ans, [ans-24, ans-12, ans+12, ans+24], x=>`$${x}\\,\\mathrm{cm}^{3}$`);
      return {
        stem: `다음 그림과 같이 한 모서리의 길이가 $${a}\\,\\mathrm{cm}$인 정육면체의 네 꼭짓점 $A$, $C$, $F$, $H$를 네 꼭짓점으로 하는 사면체를 만들 때, 이 사면체의 부피를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `정육면체의 부피 $${a}^3=${vCube}$에서 합동인 네 귀퉁이 삼각뿔($\\dfrac{1}{6}\\times${vCube}$)을 빼면 $\\dfrac{1}{3}\\times${vCube}=${ans}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1g_u6_1_1_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const top = randInt(3, 5), bot = top + 3, hB = 4, side = 5, len = randInt(5, 10);
      const areaB = ((top + bot) * hB) / 2;
      const perim = top + bot + hB + side;
      const ans = 2 * areaB + perim * len;
      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, `${hB} cm`, `${side} cm`);
      return {
        stem: `다음 그림에서 기둥의 겉넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `밑면 사다리꼴의 넓이는 $${areaB}$, 둘레는 $${perim}$이므로 겉넓이는 $2\\times${areaB}+${perim}\\times${len}=${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1g_u6_1_1_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(6, 11), s = randInt(7, 13);
      const ans = a * a + 2 * a * s;
      const fig = svgNGonPyramid(4, {baseLbl:`${a} cm`, slantLbl:`${s} cm`});
      return {
        stem: `다음 그림에서 뿔의 겉넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `밑면 넓이 $${a}^2=${a*a}$과 옆면 $4$개의 넓이 $4\\times\\dfrac{${a}\\times${s}}{2}=${2*a*s}$을 더하면 $${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1g_u6_1_2_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const b1 = randInt(3, 5), b2 = randInt(b1 + 2, 9), s = randInt(4, 7);
      const sa = b1 * b1 + b2 * b2 + 2 * (b1 + b2) * s;
      const fig = svgNGonFrustum(4, {topLbl:`${b1} cm`, botLbl:`${b2} cm`, slantLbl:`${s} cm`});
      const mc = mcFrom(sa, [sa-24, sa-16, sa+8, sa+16], x=>`$${x}\\,\\mathrm{cm}^2$`);
      return {
        stem: `다음 그림에서 밑면이 정사각형인 사각뿔대의 겉넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `두 밑면 넓이 합 $${b1}^2+${b2}^2=${b1*b1+b2*b2}$와 옆면 $4$개의 넓이 합 $${2*(b1+b2)*s}$을 더하면 $${sa}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1g_u6_1_2_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 6), l = randInt(5, 11);
      const sa = r * r + r * l;
      const fig = svgCone(`${r} cm`, '', 'l cm');
      return {
        stem: `다음 그림에서 원뿔의 겉넓이가 $${sa}\\pi\\,\\mathrm{cm}^2$이고 밑면의 반지름이 $${r}\\,\\mathrm{cm}$일 때, 모선의 길이를 구하시오.`,
        figure: fig,
        answer: String(l),
        solution: `$\\pi\\times${r}^2+\\pi\\times${r}\\times l=${sa}\\pi$에서 $${r}l=${sa-r*r}$이므로 $l=${l}\\,\\mathrm{cm}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1g_u6_1_2_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([2, 4, 6]);
      const vol = r * r * r; // (3/4)*(4/3)*pi*r^3 = pi*r^3!
      const fig = svgSphere(`${r} cm`, {cut:'1/4'});
      const mc = piChoices(vol, [-16, -8, 8, 16].filter(v=>vol+v>0), '\\mathrm{cm}^{3}');
      return {
        stem: `다음 그림은 반지름이 $${r}\\,\\mathrm{cm}$인 구의 $\\dfrac{1}{4}$을 잘라 낸 입체도형이다. 이 입체도형의 부피를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `남은 부피는 구 전체 부피의 $\\dfrac{3}{4}$이므로 $\\dfrac{3}{4}\\times\\dfrac{4}{3}\\pi\\times${r}^3=${vol}\\pi\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1g_u6_1_2_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 7);
      const fig = svgSphere(`${r} cm`, {inscribedCone:true});
      const mc = mcFrom('1:4', ['1:2', '1:3', '2:3', '3:4'], x=>`$${x}$`);
      return {
        stem: `다음 그림과 같이 밑면의 반지름이 $${r}\\,\\mathrm{cm}$인 원뿔이 반지름 $${r}\\,\\mathrm{cm}$인 구의 내부에 꼭 맞게 들어 있을 때, 원뿔과 구의 부피의 비를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `원뿔의 부피는 $\\dfrac{1}{3}\\pi r^3$, 구의 부피는 $\\dfrac{4}{3}\\pi r^3$이므로 부피의 비는 $1:4$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1g_u6_1_3_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const A = randInt(5, 10);
      const ans = 6 * A * A;
      const fig = svgRectPrism(`${A} cm`, `${A} cm`, `${A} cm`, {cutCorner:true, cwLbl:'a', cdLbl:'a', chLbl:'a'});
      return {
        stem: `다음 그림에서 한 모서리의 길이가 $${A}\\,\\mathrm{cm}$인 정육면체의 한 꼭짓점 부분에서 한 모서리의 길이가 $a\\,\\mathrm{cm}$인 정육면체를 잘라 냈다. 남은 입체도형의 겉넓이를 구하시오. (단, $a<${A}$)`,
        figure: fig,
        answer: String(ans),
        solution: `잘라 내기 전후의 겉넓이가 같으므로 $6\\times${A}^2=${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1g_u6_1_3_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([3, 4, 5, 6]), b = pick([4, 5, 6]), h = randInt(3, 8);
      const vol = (a * b * h) / 2;
      const fig = svgTriPrism(`${a} cm`, `${b} cm`, '', 'h cm');
      return {
        stem: `다음 그림에서 삼각기둥의 부피가 $${vol}\\,\\mathrm{cm}^{3}$일 때, 이 각기둥의 높이를 구하시오.`,
        figure: fig,
        answer: String(h),
        solution: `$\\left(\\dfrac{1}{2}\\times${a}\\times${b}\\right)\\times h=${vol}$이므로 $${a*b/2}h=${vol}$, $h=${h}\\,\\mathrm{cm}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1g_u6_1_3_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(5, 8), b = randInt(4, 7), h1 = randInt(3, 5), h2 = randInt(3, 6);
      const ans = a * b * (h1 + h2);
      const fig = svgMilkCarton(`${a} cm`, `${b} cm`, `물 ${h1} cm`, `빈 ${h2} cm`);
      return {
        stem: `다음 그림에서 [그림 $1$]과 같이 밑면이 가로 $${a}\\,\\mathrm{cm}$, 세로 $${b}\\,\\mathrm{cm}$인 우유갑 안에 높이가 $${h1}\\,\\mathrm{cm}$만큼 우유가 남아 있다. 우유갑을 거꾸로 하면 [그림 $2$]와 같이 우유가 없는 부분의 높이가 $${h2}\\,\\mathrm{cm}$가 된다. 우유갑 전체의 부피를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `우유갑 전체 높이는 $${h1}+${h2}=${h1+h2}\\,\\mathrm{cm}$와 같으므로 전체 부피는 $${a}\\times${b}\\times(${h1}+${h2})=${ans}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1g_u6_1_3_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 4, 5]), k = pick([2, 3, 4]);
      const l = r * k;
      const ang = 360 / k;
      const badAng = ang === 90 ? 120 : 90;
      const sa = r * r + r * l;
      const s1 = svgCone(`${r} cm`, '', `${l} cm`, {W:150, H:145});
      const s2 = svgSolidNet('cone', {rLbl:'c cm', lLbl:'a cm', angLbl:'∠b', W:190, H:145});
      const fig = svgPanelRow([s1, s2], ['원뿔', '전개도'], {cellW:185, cellH:160});
      const bad = `$\\angle b$의 크기는 $${badAng}^\\circ$이다.`;
      const trues = [
        `$a$의 길이는 $${l}\\,\\mathrm{cm}$이다.`,
        `$c$의 길이는 $${r}\\,\\mathrm{cm}$이다.`,
        `전개도에서 부채꼴의 호의 길이는 $${2*r}\\pi\\,\\mathrm{cm}$이다.`,
        `원뿔의 겉넓이는 $${sa}\\pi\\,\\mathrm{cm}^2$이다.`
      ];
      const mc = mcFrom(bad, trues);
      return {
        stem: `다음 그림에서 원뿔과 그 전개도에 대한 설명으로 옳지 않은 것을 고르시오.`,
        figure: fig,
        ...mc,
        solution: `$\\angle b=360^\\circ\\times\\dfrac{${r}}{${l}}=${ang}^\\circ$이므로 '${bad}'가 옳지 않다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1g_u6_1_3_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(2, 5), l = randInt(r + 3, 12);
      const sa = r * r + r * l;
      const fig = svgRev2D('rt_tri', {wLbl:`${r} cm`, lLbl:`${l} cm`});
      const mc = piChoices(sa, [-18, -9, 9, 18], '\\mathrm{cm}^{2}');
      return {
        stem: `다음 그림에서 평면도형을 직선 $l$을 회전축으로 하여 $1$회전 시킬 때 생기는 회전체의 겉넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `반지름 $${r}\\,\\mathrm{cm}$, 모선 $${l}\\,\\mathrm{cm}$인 원뿔이므로 겉넓이는 $\\pi\\times${r}^2+\\pi\\times${r}\\times${l}=${sa}\\pi\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1g_u6_1_3_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([2, 3, 4, 5]);
      const vol = a * a * a;
      const fig = svgCubeNet(0);
      const mc = mcFrom(vol, [vol+9, vol*2, vol*3, a*a*6].filter(v=>v!==vol), x=>`$${x}\\,\\mathrm{cm}^{3}$`);
      return {
        stem: `다음 그림에서 한 정사각형의 한 변의 길이가 $${a}\\,\\mathrm{cm}$인 전개도를 접어 만든 입체도형의 부피를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `접으면 한 모서리가 $${a}\\,\\mathrm{cm}$인 정육면체가 되므로 부피는 $${a}^3=${vol}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1g_u6_1_3_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([6, 9, 12]);
      const baseArea = (a * a) / 2;
      const vol = (baseArea * a) / 3;
      const fig = svgRectPrism(`${a} cm`, `${a} cm`, `${a} cm`, {innerPyramid:true, verts:true});
      const mc = mcFrom(vol, [baseArea, vol*2, vol*3, a*a*a], x=>`$${x}\\,\\mathrm{cm}^{3}$`);
      return {
        stem: `다음 그림에서 한 모서리의 길이가 $${a}\\,\\mathrm{cm}$인 정육면체의 면 $EFGH$의 네 모서리의 중점을 연결한 사각형을 밑면으로 하고, 면 $ABCD$의 두 대각선의 교점을 꼭짓점으로 하는 입체도형의 부피를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `밑면의 넓이는 정사각형 넓이의 절반인 $\\dfrac{${a}^2}{2}=${baseArea}\\,\\mathrm{cm}^2$, 높이는 $${a}\\,\\mathrm{cm}$이다.\n따라서 부피는 $\\dfrac{1}{3}\\times${baseArea}\\times${a}=${vol}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1g_u6_1_3_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(4, 10);
      const a = 2 * r * r;
      const fig = svgSphere(`${r} cm`, {seam:true});
      return {
        stem: `다음 그림에서 야구공의 겉면은 합동인 두 개의 조각으로 이루어져 있다. 야구공을 반지름의 길이가 $${r}\\,\\mathrm{cm}$인 구로 생각할 때, 겉면을 이루는 조각 한 개의 넓이가 $a\\pi\\,\\mathrm{cm}^{2}$이면 $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `구의 겉넓이는 $4\\pi\\times${r}^2=${4*r*r}\\pi$이므로 한 조각의 넓이는 $2\\pi\\times${r}^2=${a}\\pi$에서 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1g_u6_1_3_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([2, 4, 6, 8]);
      const a = (7 * 4 * r * r) / 8 + (3 * r * r) / 4;
      const fig = svgSphere(`${r} cm`, {cut:'1/8'});
      return {
        stem: `다음 그림에서 입체도형은 반지름의 길이가 $${r}\\,\\mathrm{cm}$인 구의 $\\dfrac{1}{8}$을 구의 중심을 지나도록 잘라 낸 것이다. 이 입체도형의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `남은 구면 $\\dfrac{7}{8}\\times4\\pi\\times${r}^2=${3.5*r*r}\\pi$와 사분원 절단면 $3$개의 넓이 합 $${0.75*r*r}\\pi$를 더하면 $${a}\\pi$에서 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1g_u6_1_3_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rCyl = pick([6, 9, 12]), hCyl = randInt(7, 12), rSph = pick([3, 6]);
      if (2 * rSph >= hCyl || rSph >= rCyl) return null;
      const vCyl = rCyl * rCyl * hCyl;
      const vSph = (8 * Math.pow(rSph, 3)) / 3;
      const ans = vCyl - vSph;
      const s1 = svgCylinder(`${rCyl} cm`, `${hCyl} cm`, {W:155, H:150});
      const s2 = svgSphere(`${rSph} cm`, {W:135, H:150, rPx:30});
      const fig = svgPanelRow([s1, s2], ['원기둥 그릇', '쇠구슬 2개'], {cellW:165, cellH:165});
      const mc = piChoices(ans, [-72, -36, 36, 72], '\\mathrm{cm}^{3}');
      return {
        stem: `다음 그림에서 높이가 $${hCyl}\\,\\mathrm{cm}$, 밑면의 반지름의 길이가 $${rCyl}\\,\\mathrm{cm}$인 원기둥 모양의 그릇에 반지름의 길이가 $${rSph}\\,\\mathrm{cm}$인 쇠구슬 $2$개를 넣은 상태에서 물을 가득 채우려고 한다. 필요한 물의 부피를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `원기둥 부피 $${vCyl}\\pi$에서 쇠구슬 $2$개의 부피 $${vSph}\\pi$를 빼면 $${ans}\\pi\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_1_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 8), d = 2 * r;
      const ans = r * r;
      const fig = svgRev2D('semi', {dLbl:`${d} cm`});
      const mc = piChoices(ans, [-ans/2, ans, ans*3, ans*7].map(v=>Math.round(v)).filter(v=>v>0&&v!==ans).map(v=>v-ans), '\\mathrm{cm}^{2}');
      return {
        stem: `다음 그림과 같이 지름의 길이가 $${d}\\,\\mathrm{cm}$인 반원을 직선 $l$을 회전축으로 하여 $1$회전 시킨 회전체를 평면으로 자르려고 한다. 그 단면의 넓이가 최대가 될 때의 넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `반지름이 $${r}\\,\\mathrm{cm}$인 구의 중심을 지나는 단면이 최대이므로 넓이는 $\\pi\\times${r}^2=${ans}\\pi\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_1_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = 6, b = 8, c = 10, h = randInt(4, 9);
      const ans = a * b + (a + b + c) * h;
      const fig = svgTriPrism(`${a} cm`, `${b} cm`, `${c} cm`, `${h} cm`);
      return {
        stem: `다음 그림과 같은 삼각기둥의 겉넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `두 밑면의 넓이 합은 $${a}\\times${b}=${a*b}$, 옆넓이는 $(${a}+${b}+${c})\\times${h}=${(a+b+c)*h}$이므로 겉넓이는 $${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_1_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 6), h = randInt(5, 11);
      const sa = 2 * r * r + 2 * r * h;
      const fig = svgCylinder(`${r} cm`, `${h} cm`);
      const mc = piChoices(sa, [-32, -16, 16, 40], '\\mathrm{cm}^{2}');
      return {
        stem: `다음 그림과 같은 원기둥의 겉넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `원기둥의 겉넓이는 $2\\pi\\times${r}^2+2\\pi\\times${r}\\times${h}=${sa}\\pi\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_1_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const top = randInt(4, 8), bot = randInt(top + 2, 12), hB = pick([4, 6]), len = randInt(5, 10);
      const ans = ((top + bot) * hB * len) / 2;
      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, '', '');
      return {
        stem: `다음 그림과 같은 사각기둥의 부피를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `사다리꼴 밑면의 넓이는 $\\dfrac{(${top}+${bot})\\times${hB}}{2}=${(top+bot)*hB/2}$이므로 부피는 $${(top+bot)*hB/2}\\times${len}=${ans}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_1_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(4, 8), s = randInt(5, 10);
      const ans = a * a + 2 * a * s;
      const fig = svgNGonPyramid(4, {baseLbl:`${a} cm`, slantLbl:`${s} cm`});
      return {
        stem: `다음 그림과 같은 사각뿔의 겉넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `밑면 넓이 $${a}^2=${a*a}$과 옆면 $4$개의 넓이 합 $${2*a*s}$을 더하면 $${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_1_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(5, 10), l = randInt(12, 25);
      const lat = r * l;
      const fig = svgCone(`${r} cm`, '', `${l} cm`);
      const mc = piChoices(lat, [-30, -15, 25, 50], '\\mathrm{cm}^{2}');
      return {
        stem: `다음 그림과 같은 원뿔의 옆넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `원뿔의 옆넓이는 $\\pi\\times${r}\\times${l}=${lat}\\pi\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_1_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([3, 4, 6]), b = pick([4, 5, 6]), h = pick([6, 9, 12]);
      const vol = (a * b * h) / 6;
      const fig = svgTriPyramid(`${a} cm`, `${b} cm`, `${h} cm`);
      const mc = mcFrom(vol, [vol/2, vol*2, vol+6, vol*3].filter(v=>Number.isInteger(v)&&v>0), x=>`$${x}\\,\\mathrm{cm}^{3}$`);
      return {
        stem: `다음 그림과 같은 삼각뿔의 부피를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `밑면의 넓이는 $\\dfrac{1}{2}\\times${a}\\times${b}=${a*b/2}$이므로 부피는 $\\dfrac{1}{3}\\times${a*b/2}\\times${h}=${vol}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_1_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(4, 9);
      const sa = 4 * r * r;
      const fig = svgSphere(`${r} cm`);
      const mc = piChoices(sa, [-128, -64, 64, 128].filter(v=>sa+v>0), '\\mathrm{cm}^{2}');
      return {
        stem: `다음 그림과 같은 구의 겉넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `구의 겉넓이는 $4\\pi\\times${r}^2=${sa}\\pi\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_1_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 6, 9]);
      const vol = (2 * Math.pow(r, 3)) / 3;
      const fig = svgSphere(`${r} cm`, {hemi:true});
      const mc = piChoices(vol, [-72, -36, 36, 72].filter(v=>vol+v>0), '\\mathrm{cm}^{3}');
      return {
        stem: `다음 그림과 같은 반구의 부피를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `반구의 부피는 $\\dfrac{2}{3}\\pi\\times${r}^3=${vol}\\pi\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_2_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = randInt(2, 5), r2 = randInt(r1 + 2, 8), h = randInt(4, 8);
      const ans = (r1 + r2) * h;
      const fig = svgRev2D('trap', {topLbl:`${r1} cm`, botLbl:`${r2} cm`, hLbl:`${h} cm`});
      const mc = mcFrom(ans, [ans-10, ans-6, ans+6, ans+10], x=>`$${x}\\,\\mathrm{cm}^{2}$`);
      return {
        stem: `다음 그림에서 평면도형을 직선 $l$을 회전축으로 하여 $1$회전 시킨 회전체를 회전축을 포함하는 평면으로 자를 때, 그 단면의 넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `단면은 평행한 변이 $${2*r1}\\,\\mathrm{cm}$, $${2*r2}\\,\\mathrm{cm}$이고 높이가 $${h}\\,\\mathrm{cm}$인 사다리꼴이므로 넓이는 $${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_2_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const w = randInt(4, 8), d = randInt(3, 7), h = randInt(4, 8);
      const ans = 2 * (w * d + w * h + d * h);
      const fig = svgRectPrism(`${w} cm`, `${d} cm`, `${h} cm`);
      return {
        stem: `다음 그림에서 사각기둥의 겉넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `겉넓이는 $2(${w}\\times${d}+${w}\\times${h}+${d}\\times${h})=${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_2_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(2, 5), h = randInt(4, 9);
      const a = 2 * r * r + 2 * r * h;
      const fig = svgRev2D('rect', {wLbl:`${r} cm`, hLbl:`${h} cm`});
      return {
        stem: `다음 그림에서 직사각형을 직선 $l$을 축으로 하여 $1$회전 시킬 때 생기는 회전체의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `원기둥의 반지름은 $${r}\\,\\mathrm{cm}$, 높이는 $${h}\\,\\mathrm{cm}$이므로 겉넓이는 $2\\pi\\times${r}^2+2\\pi\\times${r}\\times${h}=${a}\\pi$에서 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_2_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const w = randInt(6, 10), d = randInt(5, 9), h = randInt(6, 10);
      const cw = randInt(2, 4), cd = randInt(2, 4);
      const ans = (w * d - cw * cd) * h;
      const fig = svgRectPrism(`${w} cm`, `${d} cm`, `${h} cm`, {cutCorner:true, cwLbl:`${cw}`, cdLbl:`${cd}`, chLbl:`${h}`});
      return {
        stem: `다음 그림에서 직육면체를 밑면에 수직인 평면으로 잘라내고 남은 입체도형의 부피를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `남은 밑면의 넓이는 $${w}\\times${d}-${cw}\\times${cd}=${w*d-cw*cd}\\,\\mathrm{cm}^2$이므로 부피는 $${w*d-cw*cd}\\times${h}=${ans}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_2_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = randInt(2, 3), h1 = randInt(2, 5), r2 = randInt(r1 + 1, 6), h2 = randInt(4, 8);
      const vol = r1 * r1 * h1 + r2 * r2 * h2;
      const fig = svgComposite('step_cyl', {r1Lbl:`${r1} cm`, h1Lbl:`${h1} cm`, r2Lbl:`${r2} cm`, h2Lbl:`${h2} cm`});
      const mc = piChoices(vol, [-16, -8, 8, 16], '\\mathrm{cm}^{3}');
      return {
        stem: `다음 그림에서 입체도형의 부피를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `큰 원기둥($\\pi\\times${r2}^2\\times${h2}=${r2*r2*h2}\\pi$)과 작은 원기둥($\\pi\\times${r1}^2\\times${h1}=${r1*r1*h1}\\pi$)의 부피 합은 $${vol}\\pi\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_2_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(5, 9), s = randInt(6, 12);
      const sa = a * a + 2 * a * s;
      const fig = svgNGonPyramid(4, {baseLbl:`${a} cm`, slantLbl:`${s} cm`});
      const mc = mcFrom(sa, [sa-24, sa-16, sa+16, sa+32], x=>`$${x}\\,\\mathrm{cm}^{2}$`);
      return {
        stem: `다음 그림에서 정사각뿔의 겉넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `밑면 넓이 $${a}^2=${a*a}$과 옆면 $4$개의 넓이 합 $${2*a*s}$을 더하면 $${sa}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_2_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(2, 5), l = randInt(6, 12);
      const a = r * r + r * l;
      const fig = svgSolidNet('cone', {lLbl:`${l} cm`, arcLbl:`${2*r}π cm`});
      return {
        stem: `다음 그림에서 전개도로 만들어지는 원뿔의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `부채꼴의 호 길이가 $${2*r}\\pi\\,\\mathrm{cm}$이므로 밑면의 반지름은 $${r}\\,\\mathrm{cm}$이다.\n겉넓이는 $\\pi\\times${r}^2+\\pi\\times${r}\\times${l}=${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_2_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = randInt(2, 4), r2 = randInt(r1 + 2, 8), l = randInt(4, 8);
      const sa = r1 * r1 + r2 * r2 + (r1 + r2) * l;
      const fig = svgConeFrustum(`${r1} cm`, `${r2} cm`, '', `${l} cm`);
      const mc = piChoices(sa, [-12, -6, 6, 12], '\\mathrm{cm}^{2}');
      return {
        stem: `다음 그림에서 원뿔대의 겉넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `두 밑면 넓이 합 $(${r1}^2+${r2}^2)\\pi=${r1*r1+r2*r2}\\pi$와 옆넓이 $\\pi(${r1}+${r2})\\times${l}=${(r1+r2)*l}\\pi$를 더하면 $${sa}\\pi\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_2_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 6), h = pick([3, 6, 9, 12]);
      const a = (r * r * h) / 3;
      const fig = svgCone(`${r} cm`, `${h} cm`, '');
      return {
        stem: `다음 그림에서 원뿔의 부피가 $a\\pi\\,\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `원뿔의 부피는 $\\dfrac{1}{3}\\pi\\times${r}^2\\times${h}=${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_2_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = pick([4, 6]), r2 = r1 / 2, h1 = pick([3, 6, 9]);
      const x = (r1 * r1 * h1) / (3 * r2 * r2);
      const s1 = svgCone(`${r1} cm`, `${h1} cm`, '', {W:160, H:150});
      const s2 = svgCylinder(`${r2} cm`, 'x cm', {W:150, H:150, rx:30, ry:10});
      const fig = svgPanelRow([s1, s2], ['원뿔', '원기둥'], {cellW:165, cellH:165});
      return {
        stem: `다음 그림에서 두 입체도형의 부피가 같을 때, $x$의 값을 구하시오.`,
        figure: fig,
        answer: String(x),
        solution: `$\\dfrac{1}{3}\\pi\\times${r1}^2\\times${h1}=\\pi\\times${r2}^2\\times x$이므로 $${r1*r1*h1/3}=${r2*r2}x$, $x=${x}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_3_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = randInt(2, 5), r2 = randInt(r1 + 1, 8), h = randInt(4, 8);
      const ans = (r1 + r2) * h;
      const fig = svgRev2D('trap', {topLbl:`${r1} cm`, botLbl:`${r2} cm`, hLbl:`${h} cm`});
      return {
        stem: `다음 그림에서 평면도형을 직선 $l$을 축으로 $1$회전시켜 만든 입체도형을 회전축을 포함하는 평면으로 자를 때 생기는 단면의 넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `단면은 평행한 두 변이 $${2*r1}\\,\\mathrm{cm}$, $${2*r2}\\,\\mathrm{cm}$이고 높이가 $${h}\\,\\mathrm{cm}$인 사다리꼴이므로 넓이는 $${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_3_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const w = randInt(5, 9), d = randInt(4, 8), h = randInt(4, 8);
      const ans = 2 * (w * d + w * h + d * h);
      const fig = svgRectPrism(`${w} cm`, `${d} cm`, `${h} cm`);
      return {
        stem: `다음 그림과 같은 사각기둥의 겉넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `겉넓이는 $2(${w}\\times${d}+${w}\\times${h}+${d}\\times${h})=${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_3_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 6), h = randInt(4, 9);
      const sa = 2 * r * r + 2 * r * h;
      const fig = svgCylinder(`${r} cm`, `${h} cm`);
      const mc = piChoices(sa, [-24, -12, 12, 24], '\\mathrm{cm}^{2}');
      return {
        stem: `다음 그림과 같은 원기둥의 겉넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `원기둥의 겉넓이는 $2\\pi\\times${r}^2+2\\pi\\times${r}\\times${h}=${sa}\\pi\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_3_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = 5, b = 12, c = 13, h = randInt(6, 13);
      const ans = (a * b * h) / 2;
      const fig = svgSolidNet('tri_prism', {aLbl:`${a}`, bLbl:`${b}`, cLbl:`${c}`, hLbl:`${h}`});
      return {
        stem: `다음 그림과 같은 전개도로 만들어지는 삼각기둥의 부피를 구하시오. (단, 단위는 $\\mathrm{cm}$)`,
        figure: fig,
        answer: String(ans),
        solution: `밑면 직각삼각형의 넓이는 $\\dfrac{1}{2}\\times${a}\\times${b}=30\\,\\mathrm{cm}^2$이므로 부피는 $30\\times${h}=${ans}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_3_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const b1 = randInt(2, 4), b2 = randInt(b1 + 2, 7), s = randInt(3, 6);
      const sa = b1 * b1 + b2 * b2 + 2 * (b1 + b2) * s;
      const fig = svgNGonFrustum(4, {topLbl:`${b1} cm`, botLbl:`${b2} cm`, slantLbl:`${s} cm`});
      const mc = mcFrom(sa, [sa-25, sa-9, sa+16, sa+34], x=>`$${x}\\,\\mathrm{cm}^{2}$`);
      return {
        stem: `다음 그림과 같은 사각뿔대의 겉넓이를 고르시오. (단, 옆면은 모두 합동이다.)`,
        figure: fig,
        ...mc,
        solution: `두 밑면 넓이 합 $${b1}^2+${b2}^2=${b1*b1+b2*b2}$와 네 옆면 넓이 합 $${2*(b1+b2)*s}$을 더하면 $${sa}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_3_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([3, 5, 6]), h = pick([9, 12, 15]);
      const vol = (a * a * h) / 3;
      const fig = svgNGonPyramid(4, {baseLbl:`${a} cm`, hLbl:'h cm'});
      const mc = mcFrom(h, [h-2, h-1, h+1, h+2], x=>`$${x}\\,\\mathrm{cm}$`);
      return {
        stem: `다음 그림과 같이 밑면이 한 변의 길이가 $${a}\\,\\mathrm{cm}$인 정사각형이고 부피가 $${vol}\\,\\mathrm{cm}^{3}$인 사각뿔의 높이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `$\\dfrac{1}{3}\\times${a}^2\\times h=${vol}$이므로 $h=${h}\\,\\mathrm{cm}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_3_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 6, 9]);
      const a = (4 * Math.pow(r, 3)) / 3;
      const fig = svgSphere(`${r} cm`);
      return {
        stem: `다음 그림과 같은 구의 부피가 $a\\pi\\,\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `구의 부피는 $\\dfrac{4}{3}\\pi\\times${r}^3=${a}\\pi\\,\\mathrm{cm}^3$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_3_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = pick([2, 3, 4]), k = pick([2, 3, 4]);
      const r2 = r1 * k;
      const c = `1:${k*k*k}`;
      const w = [...new Set([`1:${k}`, `1:${k*k}`, `1:${2*k*k}`, `1:${k*k*k+9}`, `1:${k*k+2}`].filter(x => x !== c))].slice(0, 4);
      const fig = svgPanelRow([svgSphere(`${r1} cm`,{W:135,H:135,rPx:24}), svgSphere(`${r2} cm`,{W:150,H:135,rPx:44})], ['작은 구','큰 구'], {cellW:155, cellH:150});
      const mc = mcFrom(c, w, x=>`$${x}$`);
      return {
        stem: `다음 그림과 같이 구의 반지름이 각각 $${r1}\\,\\mathrm{cm}$, $${r2}\\,\\mathrm{cm}$인 두 구의 부피의 비를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `반지름의 비가 $${r1}:${r2}=1:${k}$이므로 부피의 비는 $1^3:${k}^3=1:${k*k*k}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1h_u5_2_3_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(4, 8);
      const sa = 3 * r * r;
      const fig = svgSphere(`${r} cm`, {hemi:true});
      const mc = piChoices(sa, [-12, -6, 6, 12], '\\mathrm{cm}^{2}');
      return {
        stem: `다음 그림과 같은 반구의 겉넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `반구의 겉넓이는 $3\\pi\\times${r}^2=${sa}\\pi\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_1_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = randInt(3, 6), r2 = randInt(r1 + 2, 9), h = randInt(5, 9);
      const ans = (r1 + r2) * h;
      const fig = svgRev2D('trap', {topLbl:`${r1} cm`, botLbl:`${r2} cm`, hLbl:`${h} cm`});
      return {
        stem: `다음 그림과 같은 평면도형을 직선 $l$을 축으로 하여 $1$회전시킬 때 생기는 입체도형을 회전축을 포함하는 평면으로 잘랐다. 잘린 단면의 넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `단면은 밑변이 $${2*r1}\\,\\mathrm{cm}$, $${2*r2}\\,\\mathrm{cm}$이고 높이가 $${h}\\,\\mathrm{cm}$인 사다리꼴이므로 넓이는 $${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_1_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const deg = pick([120, 216, 240]);
      const r = deg === 216 ? 5 : 6;
      const h = randInt(5, 10);
      const vol = (r * r * h * deg) / 360;
      if (!Number.isInteger(vol)) return null;
      const fig = svgCylinder(`${r} cm`, `${h} cm`, {sectorDeg: deg});
      const mc = piChoices(vol, [-50, -30, 50, 100].filter(v=>vol+v>0), '\\mathrm{cm}^{3}');
      return {
        stem: `다음 그림과 같은 입체도형의 부피를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `부채꼴 밑면의 넓이는 $\\pi\\times${r}^2\\times\\dfrac{${deg}}{360}$이므로 부피는 $\\pi\\times${r}^2\\times\\dfrac{${deg}}{360}\\times${h}=${vol}\\pi\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_1_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = pick([2, 3, 4]), r2 = r1 * 2, h = pick([3, 6]);
      const vol = (h * (r2 * r2 + r2 * r1 + r1 * r1)) / 3;
      const fig = svgConeFrustum(`${r1} cm`, `${r2} cm`, `${h} cm`, '');
      const mc = piChoices(vol, [-56, -28, 36, 72].filter(v=>vol+v>0), '\\mathrm{cm}^{3}');
      return {
        stem: `다음 그림과 같은 입체도형의 부피를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `원뿔대의 부피는 $\\dfrac{1}{3}\\pi\\times${h}\\times(${r2}^2+${r2}\\times${r1}+${r1}^2)=${vol}\\pi\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_1_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const b = randInt(4, 8), h = randInt(5, 10);
      const ans = b * b + 2 * b * h;
      const fig = svgSolidNet('sq_pyr', {bLbl:`${b} cm`, hLbl:`${h} cm`});
      return {
        stem: `다음 그림은 밑면이 정사각형이고 옆면은 모두 이등변삼각형으로 이루어진 정사각뿔의 전개도이다. 이 전개도로 만들어지는 정사각뿔의 겉넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `밑면의 넓이는 $${b}^2=${b*b}$, 네 옆면의 넓이 합은 $4\\times\\dfrac{${b}\\times${h}}{2}=${2*b*h}$이므로 겉넓이는 $${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_1_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 6]), h1 = randInt(3, 6), h2 = randInt(2, 4);
      const a = (r * r * (h1 + h2)) / 3 - (r * r * h2) / 3;
      const W=165, H=145, ax=48, y1=26, y2=88, y3=118;
      const fig = svgWrap(W, H,
        drawLine([ax,12],[ax,H-10]) + svgText(ax,10,'l',{italic:true}) +
        `<polygon points="${ax},${y1} ${ax+48},${y2} ${ax},${y3}" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.5"/>` +
        drawLine([ax,y2],[ax+48,y2],true,'#475569',1.1) +
        svgText(ax+24,y2-5,`${r} cm`,{size:11}) + svgText(ax-15,(y1+y2)/2,`${h1} cm`,{size:11}) + svgText(ax-15,(y2+y3)/2,`${h2} cm`,{size:11})
      );
      return {
        stem: `다음 그림과 같은 평면도형을 직선 $l$을 축으로 하여 $1$회전시킬 때 생기는 회전체의 부피가 $a\\pi\\,\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `바깥 원뿔(높이 $${h1+h2}\\,\\mathrm{cm}$)에서 안쪽 원뿔(높이 $${h2}\\,\\mathrm{cm}$)을 뺀 부피이므로 $\\dfrac{1}{3}\\pi\\times${r}^2\\times(${h1+h2}-${h2})=${a}\\pi$에서 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_1_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([4, 6, 8]);
      const a = (7 * 4 * r * r) / 8 + (3 * r * r) / 4;
      const fig = svgSphere(`${r} cm`, {cut:'1/8'});
      return {
        stem: `다음 그림은 반지름의 길이가 $${r}\\,\\mathrm{cm}$인 구의 $\\dfrac{1}{8}$을 잘라 낸 입체도형이다. 이 입체도형의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `남은 구면 $\\dfrac{7}{8}\\times4\\pi\\times${r}^2=${3.5*r*r}\\pi$와 사분원 절단면 $3$개의 넓이 합 $${0.75*r*r}\\pi$를 더하면 $${a}\\pi$에서 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_1_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 6]), h = pick([4, 6, 8, 9]);
      const a = (2 * Math.pow(r, 3)) / 3 + (r * r * h) / 3;
      const fig = svgComposite('hemi_cone', {rLbl:`${r} cm`, hLbl:`${h} cm`});
      return {
        stem: `다음 그림과 같이 반구와 원뿔을 붙여 놓은 입체도형의 부피가 $a\\pi\\,\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `반구의 부피 $\\dfrac{2}{3}\\pi\\times${r}^3=${2*Math.pow(r,3)/3}\\pi$와 원뿔의 부피 $\\dfrac{1}{3}\\pi\\times${r}^2\\times${h}=${r*r*h/3}\\pi$를 더하면 $${a}\\pi$에서 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_2_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = randInt(2, 4), h1 = randInt(3, 5), r2 = randInt(r1 + 2, 7), h2 = randInt(2, 4);
      const ans = 2 * (r1 * h1 + r2 * h2);
      const fig = svgRev2D('step_L', {});
      const W=165, H=145, ax=48, y1=26, ym=72, y2=118;
      const fig2 = svgWrap(W, H,
        drawLine([ax,12],[ax,H-10]) + svgText(ax,10,'l',{italic:true}) +
        `<polygon points="${ax},${y1} ${ax+26},${y1} ${ax+26},${ym} ${ax+50},${ym} ${ax+50},${y2} ${ax},${y2}" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.5"/>` +
        svgText(ax+13,y1-5,`${r1} cm`,{size:11}) + svgText(ax+25,y2+15,`${r2} cm`,{size:11}) +
        svgText(ax+40,(y1+ym)/2,`${h1} cm`,{size:11}) + svgText(ax+65,(ym+y2)/2,`${h2} cm`,{size:11})
      );
      const mc = mcFrom(ans, [ans-4, ans-2, ans+2, ans+4], x=>`$${x}\\,\\mathrm{cm}^{2}$`);
      return {
        stem: `다음 그림의 회전체를 회전축을 포함하는 평면으로 잘랐을 때 생기는 단면의 넓이를 고르시오.`,
        figure: fig2,
        ...mc,
        solution: `단면은 가로 $${2*r1}\\,\\mathrm{cm}$, 세로 $${h1}\\,\\mathrm{cm}$인 직사각형과 가로 $${2*r2}\\,\\mathrm{cm}$, 세로 $${h2}\\,\\mathrm{cm}$인 직사각형의 합이므로 $${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_2_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const w = randInt(4, 7), d = randInt(3, 6), h1 = randInt(3, 6);
      const v1 = w * d * h1;
      const a = pick([4, 6, 8]), b = pick([5, 6, 8]), h2 = randInt(8, 15);
      const v2 = (a * b * h2) / 2;
      const ans = v1 + v2;
      const s1 = svgRectPrism(`${w} cm`, `${d} cm`, `${h1} cm`, {W:175,H:150,bw:64,bd:30,bh:54,cx:40,cy:120});
      const s2 = svgTriPrism(`${a} cm`, `${b} cm`, '', `${h2} cm`, {W:175,H:150});
      const fig = svgPanelRow([s1, s2], ['(1)', '(2)'], {cellW:185, cellH:160});
      return {
        stem: `다음 그림과 같은 두 기둥의 부피의 합을 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `직육면체의 부피는 $${w}\\times${d}\\times${h1}=${v1}$, 삼각기둥의 부피는 $\\dfrac{1}{2}\\times${a}\\times${b}\\times${h2}=${v2}$이다.\n따라서 합은 $${v1}+${v2}=${ans}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_2_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const A = randInt(7, 10), cw = randInt(2, 4), cd = randInt(2, 4);
      const ans = A * A * A - cw * cd * A;
      const fig = svgRectPrism(`${A} cm`, `${A} cm`, `${A} cm`, {cutCorner:true, cwLbl:`${cw}`, cdLbl:`${cd}`, chLbl:`${A}`});
      return {
        stem: `다음 그림은 한 모서리의 길이가 $${A}\\,\\mathrm{cm}$인 정육면체에서 밑면이 가로 $${cw}\\,\\mathrm{cm}$, 세로 $${cd}\\,\\mathrm{cm}$이고 높이가 $${A}\\,\\mathrm{cm}$인 직육면체를 잘라낸 입체도형이다. 이 입체도형의 부피를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `정육면체의 부피 $${A}^3=${A*A*A}$에서 잘라낸 직육면체의 부피 $${cw}\\times${cd}\\times${A}=${cw*cd*A}$을 빼면 $${ans}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_2_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const A = randInt(6, 10), r = pick([2, 3]);
      if (2 * r >= A) return null;
      const a = A * A * A, b = r * r * A;
      const ans = a + b;
      const fig = svgRectPrism(`${A} cm`, `${A} cm`, `${A} cm`, {hole:'cyl', hrLbl:`${r} cm`});
      return {
        stem: `다음 그림은 한 모서리의 길이가 $${A}\\,\\mathrm{cm}$인 정육면체에서 밑면의 반지름의 길이가 $${r}\\,\\mathrm{cm}$이고 높이가 $${A}\\,\\mathrm{cm}$인 원기둥을 뚫은 입체도형이다. 이 입체도형의 부피가 $(a-b\\pi)\\,\\mathrm{cm}^{3}$이고 $a$, $b$가 자연수일 때, $a+b$의 값을 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `부피는 $${A}^3-\\pi\\times${r}^2\\times${A}=${a}-${b}\\pi$이므로 $a=${a}$, $b=${b}$이다.\n따라서 $a+b=${a}+${b}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_2_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(4, 7), x = randInt(6, 11);
      const sa = a * a + 2 * a * x;
      const fig = svgNGonPyramid(4, {baseLbl:`${a} cm`, slantLbl:'x cm'});
      const mc = numChoices(x, [-2,-1,1,2]);
      return {
        stem: `다음 그림과 같이 밑면은 한 변의 길이가 $${a}\\,\\mathrm{cm}$인 정사각형이고 옆면은 모두 이등변삼각형으로 이루어진 정사각뿔의 겉넓이가 $${sa}\\,\\mathrm{cm}^{2}$일 때, $x$의 값을 고르시오.`,
        figure: fig,
        ...mc,
        solution: `$${a}^2+4\\times\\dfrac{${a}x}{2}=${sa}$이므로 $${2*a}x=${sa-a*a}$, $x=${x}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_2_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const b1 = randInt(4, 6), b2 = randInt(b1 + 2, 10), s = randInt(4, 8);
      const ans = b1 * b1 + b2 * b2 + 2 * (b1 + b2) * s;
      const fig = svgNGonFrustum(4, {topLbl:`${b1} cm`, botLbl:`${b2} cm`, slantLbl:`${s} cm`});
      return {
        stem: `다음 그림과 같은 사각뿔대의 겉넓이를 구하시오. (단, 옆면은 모두 합동이다.)`,
        figure: fig,
        answer: String(ans),
        solution: `두 밑면 넓이의 합 $${b1}^2+${b2}^2=${b1*b1+b2*b2}$와 네 옆면 넓이의 합 $4\\times\\dfrac{(${b1}+${b2})\\times${s}}{2}=${2*(b1+b2)*s}$을 더하면 $${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_2_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(4, 9);
      const a = 3 * r * r;
      const fig = svgSphere(`${r} cm`, {hemi:true});
      return {
        stem: `다음 그림과 같은 반구의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `반구의 겉넓이는 $3\\pi\\times${r}^2=${a}\\pi\\,\\mathrm{cm}^2$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_3_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 7), h = randInt(5, 11);
      const ans = r * h;
      const fig = svgCone(`${r} cm`, `${h} cm`, '');
      const mc = mcFrom(ans, [ans-6, ans-3, ans+3, ans+6], x=>`$${x}\\,\\mathrm{cm}^{2}$`);
      return {
        stem: `다음 그림에서 원뿔을 회전축을 포함하는 평면으로 잘랐을 때 생기는 단면의 넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `단면은 밑변 $${2*r}\\,\\mathrm{cm}$, 높이 $${h}\\,\\mathrm{cm}$인 이등변삼각형이므로 넓이는 $\\dfrac{1}{2}\\times${2*r}\\times${h}=${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_3_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = randInt(3, 6), r2 = randInt(r1 + 2, 10), h = randInt(4, 8);
      const ans = (r1 + r2) * h;
      const fig = svgRev2D('trap', {topLbl:`${r1} cm`, botLbl:`${r2} cm`, hLbl:`${h} cm`});
      return {
        stem: `다음 그림에서 사다리꼴을 직선 $l$을 축으로 하여 $1$회전시켰다. 생기는 회전체를 회전축을 포함하는 평면으로 자를 때, 그 단면의 넓이를 $\\mathrm{cm}^{2}$ 단위로 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `단면은 평행한 두 변이 $${2*r1}\\,\\mathrm{cm}$, $${2*r2}\\,\\mathrm{cm}$이고 높이가 $${h}\\,\\mathrm{cm}$인 사다리꼴이므로 넓이는 $${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_3_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 6), h = randInt(6, 11);
      const a = r * h + r * r;
      const b = 2 * r * h;
      const ans = a + b;
      const fig = svgCylinder(`${r} cm`, `${h} cm`, {half:true});
      return {
        stem: `다음 그림에서 $a$, $b$가 자연수이고 반원기둥의 겉넓이가 $(a\\pi+b)\\,\\mathrm{cm}^{2}$일 때, $a+b$의 값을 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `곡면과 양 끝 반원의 넓이 합은 $(${r}\\times${h}+${r}^2)\\pi=${a}\\pi$, 평평한 직사각형 면의 넓이는 $${2*r}\\times${h}=${b}$이다.\n따라서 $a+b=${a}+${b}=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_3_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const top = randInt(3, 6), bot = randInt(top + 2, 11), hB = pick([4, 6]), len = randInt(4, 8);
      const a = ((top + bot) * hB * len) / 2;
      const r = randInt(2, 5), hCyl = randInt(4, 8);
      const b = r * r * hCyl;
      const ans = a + b;
      const s1 = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, '', '', {W:185, H:150});
      const s2 = svgCylinder(`${r} cm`, `${hCyl} cm`, {W:155, H:150, rx:34, ry:10});
      const fig = svgPanelRow([s1, s2], ['(가)', '(나)'], {cellW:185, cellH:165});
      return {
        stem: `다음 그림에서 (가)의 부피는 $a\\,\\mathrm{cm}^{3}$, (나)의 부피는 $b\\pi\\,\\mathrm{cm}^{3}$이다. $a$, $b$가 자연수일 때, $a+b$의 값을 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `$a=\\dfrac{(${top}+${bot})\\times${hB}}{2}\\times${len}=${a}$, $b=${r}^2\\times${hCyl}=${b}$이므로 $a+b=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_3_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = pick([4, 6, 8]), r2 = pick([3, 4]);
      if (r1 === r2) return null;
      const k = randInt(1, 3);
      const h1 = r2 * r2 * k, h2 = r1 * r1 * k;
      const s1 = svgCylinder(`${r1} cm`, `${h1} cm`, {W:165, H:150, rx:40, ry:11});
      const s2 = svgCylinder(`${r2} cm`, `h cm`, {W:155, H:150, rx:32, ry:10});
      const fig = svgPanelRow([s1, s2], ['A', 'B'], {cellW:170, cellH:165});
      return {
        stem: `다음 그림에서 두 원기둥 $A$, $B$의 부피가 같을 때, $h$의 값을 구하시오.`,
        figure: fig,
        answer: String(h2),
        solution: `$\\pi\\times${r1}^2\\times${h1}=\\pi\\times${r2}^2\\times h$이므로 $h=${h2}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_3_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r2 = randInt(7, 10), d = randInt(2, 3), r1 = r2 - d;
      const h2 = randInt(5, 8), h1 = randInt(4, 7);
      const vol = r2 * r2 * h2 + r1 * r1 * h1;
      const fig = svgComposite('step_cyl', {r1Lbl:`${r1} cm`, h1Lbl:`${h1} cm`, r2Lbl:`${r2} cm`, h2Lbl:`${h2} cm`});
      const mc = piChoices(vol, [-25, -10, 15, 35], '\\mathrm{cm}^{3}');
      return {
        stem: `다음 그림에서 입체도형의 부피를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `아래 원기둥($\\pi\\times${r2}^2\\times${h2}=${r2*r2*h2}\\pi$)과 위 원기둥($\\pi\\times${r1}^2\\times${h1}=${r1*r1*h1}\\pi$)의 부피 합은 $${vol}\\pi\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_3_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 6), l = randInt(r + 3, 12);
      const sa = r * r + r * l;
      const fig = svgSolidNet('cone', {rLbl:`${r} cm`, lLbl:`${l} cm`});
      const mc = piChoices(sa, [-10, -5, 5, 10], '\\mathrm{cm}^{2}');
      return {
        stem: `다음 그림에서 전개도로 만든 입체도형의 겉넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `원뿔의 겉넓이는 $\\pi\\times${r}^2+\\pi\\times${r}\\times${l}=${sa}\\pi\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_3_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a1 = pick([2, 3, 4]), b1 = pick([2, 3]), a2 = a1 * 2, b2 = b1 * 2;
      const hSmall = pick([3, 6]), hBig = hSmall * 2;
      const vBig = (a2 * b2 * hBig) / 3, vSmall = (a1 * b1 * hSmall) / 3;
      const ans = vBig - vSmall;
      const fig = svgNGonFrustum(4, {topLbl:`${a1}×${b1}`, botLbl:`${a2}×${b2}`, hLbl:`${hSmall} cm`});
      return {
        stem: `다음 그림에서 밑면이 직사각형이고 두 밑면의 가로·세로가 각각 $(${a1}\\,\\mathrm{cm}, ${b1}\\,\\mathrm{cm})$와 $(${a2}\\,\\mathrm{cm}, ${b2}\\,\\mathrm{cm})$이며 닮음비가 $1:2$인 사각뿔대의 높이가 $${hSmall}\\,\\mathrm{cm}$일 때, 부피를 $\\mathrm{cm}^{3}$ 단위로 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `큰 사각뿔(높이 $${hBig}\\,\\mathrm{cm}$)의 부피 $${vBig}$에서 작은 사각뿔(높이 $${hSmall}\\,\\mathrm{cm}$)의 부피 $${vSmall}$을 빼면 $${ans}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_3_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(4, 8);
      const vol = r * r * r;
      const fig = svgSphere('r cm', {cut:'1/4'});
      const mc = mcFrom(r, [r-2, r-1, r+1, r+2], x=>`$${x}\\,\\mathrm{cm}$`);
      return {
        stem: `다음 그림에서 구의 $\\dfrac{1}{4}$을 잘라낸 입체도형의 부피가 $${vol}\\pi\\,\\mathrm{cm}^{3}$일 때, 구의 반지름의 길이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `남은 부피는 $\\dfrac{3}{4}\\times\\dfrac{4}{3}\\pi r^3=\\pi r^3=${vol}\\pi$이므로 $r=${r}\\,\\mathrm{cm}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1i_u7_1_3_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 6]);
      const vCyl = 6 * r * r * r;
      const vOne = (4 * Math.pow(r, 3)) / 3;
      const fig = svgCylinder('', '', {spheres:3, W:170, H:170});
      const mc = piChoices(vOne, [-72, -36, 36, 72], '\\mathrm{cm}^{3}');
      return {
        stem: `다음 그림에서 부피가 $${vCyl}\\pi\\,\\mathrm{cm}^{3}$인 원기둥 안에 크기가 같은 $3$개의 구가 꼭 맞게 들어 있다. 구 $1$개의 부피를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `원기둥의 높이는 $6r$이므로 $6\\pi r^3=${vCyl}\\pi$에서 $r=${r}\\,\\mathrm{cm}$이다.\n구 $1$개의 부피는 $\\dfrac{4}{3}\\pi\\times${r}^3=${vOne}\\pi\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1j_u5_2_1_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = randInt(3, 6), r2 = randInt(r1 + 2, 9), h = randInt(6, 14);
      const ans = (r1 + r2) * h;
      const fig = svgRev2D('trap', {topLbl:`${r1} cm`, botLbl:`${r2} cm`, hLbl:`${h} cm`});
      const mc = mcFrom(ans, [ans/2, ans*2, ans-42, ans+42].filter(v=>Number.isInteger(v)&&v>0), x=>`$${x}\\,\\mathrm{cm}^{2}$`);
      return {
        stem: `다음 그림에서 평면도형을 직선 $l$을 회전축으로 하여 한 바퀴 돌릴 때 생기는 회전체를 회전축을 포함하는 평면으로 잘랐을 때 생기는 단면의 넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `단면은 평행한 변이 $${2*r1}\\,\\mathrm{cm}$, $${2*r2}\\,\\mathrm{cm}$이고 높이가 $${h}\\,\\mathrm{cm}$인 사다리꼴이므로 넓이는 $${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1j_u5_2_1_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 7), h = randInt(4, 10);
      const a = 2 * r * r + 2 * r * h;
      const fig = svgCylinder(`${r} cm`, `${h} cm`);
      return {
        stem: `다음 그림에서 밑면의 반지름의 길이가 $${r}\\,\\mathrm{cm}$이고 높이가 $${h}\\,\\mathrm{cm}$인 원기둥의 겉넓이를 $a\\pi\\,\\mathrm{cm}^{2}$라 할 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `원기둥의 겉넓이는 $2\\pi\\times${r}^2+2\\pi\\times${r}\\times${h}=${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1j_u5_2_1_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const top = randInt(2, 5), bot = top + 3, hB = 4, side = 5, len = randInt(5, 10);
      const areaB = ((top + bot) * hB) / 2;
      const perim = top + bot + hB + side;
      const ans = 2 * areaB + perim * len;
      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, `${hB} cm`, `${side} cm`);
      return {
        stem: `다음 그림에서 밑면이 사다리꼴인 사각기둥의 겉넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `밑면의 넓이는 $${areaB}$, 둘레는 $${perim}$이므로 겉넓이는 $2\\times${areaB}+${perim}\\times${len}=${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1j_u5_2_1_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rIn = randInt(2, 4), w = randInt(2, 4), rOut = rIn + w, h = randInt(5, 10);
      const a = (rOut * rOut - rIn * rIn) * h;
      const fig = svgRev2D('rect_offset', {gLbl:`${rIn} cm`, wLbl:`${w} cm`, hLbl:`${h} cm`});
      const mc = numChoices(a, [-120, -60, 60, 120].filter(v=>a+v>0));
      return {
        stem: `다음 그림에서 직사각형을 직선 $l$을 회전축으로 하여 한 바퀴 돌릴 때 생기는 회전체의 부피를 $a\\pi\\,\\mathrm{cm}^{3}$라 할 때, $a$의 값을 고르시오.`,
        figure: fig,
        ...mc,
        solution: `바깥 반지름 $${rOut}\\,\\mathrm{cm}$, 안쪽 반지름 $${rIn}\\,\\mathrm{cm}$, 높이 $${h}\\,\\mathrm{cm}$이므로 $a=${h}(${rOut}^2-${rIn}^2)=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1j_u5_2_1_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = randInt(6, 12), s = randInt(8, 15);
      const ans = a * a + 2 * a * s;
      const fig = svgNGonPyramid(4, {baseLbl:`${a} cm`, slantLbl:`${s} cm`});
      return {
        stem: `다음 그림에서 정사각뿔의 겉넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `밑면 넓이 $${a}^2=${a*a}$과 옆면 $4$개의 넓이 합 $${2*a*s}$을 더하면 $${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1j_u5_2_1_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r1 = randInt(2, 5), r2 = randInt(r1 + 1, 7);
      const a = 4 * (r1 * r1 + r2 * r2);
      const fig = svgPanelRow([svgSphere(`${r1} cm`,{W:135,H:135,rPx:28}), svgSphere(`${r2} cm`,{W:150,H:135,rPx:40})], ['(가)','(나)'], {cellW:155, cellH:150});
      return {
        stem: `다음 그림에서 두 구의 겉넓이를 합한 값이 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `두 구의 겉넓이 합은 $4\\pi(${r1}^2+${r2}^2)=${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1j_u5_2_1_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 6, 9]);
      const a = (2 * Math.pow(r, 3)) / 3;
      const fig = svgSphere(`${r} cm`, {hemi:true});
      return {
        stem: `다음 그림에서 반구의 부피를 $a\\pi\\,\\mathrm{cm}^{3}$라 할 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `반구의 부피는 $\\dfrac{2}{3}\\pi\\times${r}^3=${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1j_u5_2_1_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 6]);
      const vCone = (2 * Math.pow(r, 3)) / 3;
      const a = 2 * vCone;
      const fig = svgCylinder('', '', {archimedes:true, W:170, H:165});
      return {
        stem: `다음 그림에서 원기둥 안에 구와 원뿔이 꼭 맞게 들어 있다. 원뿔의 부피가 $${vCone}\\pi\\,\\mathrm{cm}^{3}$일 때, 구의 부피를 $a\\pi\\,\\mathrm{cm}^{3}$라 하고 $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `원뿔과 구의 부피비는 $1:2$이므로 구의 부피는 $2\\times${vCone}\\pi=${a}\\pi$에서 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1j_u5_2_2_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(4, 10);
      const a = r * r;
      return {
        stem: `반지름의 길이가 $${r}\\,\\mathrm{cm}$인 구를 평면으로 자를 때 생기는 단면 중 가장 큰 단면의 넓이가 $a\\pi\\,\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,
        answer: String(a),
        solution: `가장 큰 단면은 구의 중심을 지나는 반지름 $${r}\\,\\mathrm{cm}$인 원이므로 넓이는 $\\pi\\times${r}^2=${a}\\pi$에서 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1j_u5_2_2_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const top = randInt(3, 6), bot = top + 3, hB = 4, side = 5, len = randInt(6, 11);
      const areaB = ((top + bot) * hB) / 2;
      const perim = top + bot + hB + side;
      const ans = 2 * areaB + perim * len;
      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, `${hB} cm`, `${side} cm`);
      return {
        stem: `다음 그림에서 사각기둥의 겉넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `밑면의 넓이는 $${areaB}$, 둘레는 $${perim}$이므로 겉넓이는 $2\\times${areaB}+${perim}\\times${len}=${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1j_u5_2_2_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const area = randInt(18, 42), h = randInt(5, 10);
      const ans = area * h;
      const fig = svgNGonPrism(5, {hLbl:`${h} cm`, baseLbl:`밑넓이: ${area} cm²`});
      return {
        stem: `다음 그림에서 밑넓이가 $${area}\\,\\mathrm{cm}^{2}$인 오각형을 밑면으로 하고 높이가 $${h}\\,\\mathrm{cm}$인 기둥의 부피를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `기둥의 부피는 $(\\text{밑넓이})\\times(\\text{높이})=${area}\\times${h}=${ans}\\,\\mathrm{cm}^3$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1j_u5_2_2_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rIn = randInt(2, 4), w = randInt(2, 4), rOut = rIn + w, h = randInt(5, 9);
      const sa = 2 * (rOut * rOut - rIn * rIn) + 2 * (rOut + rIn) * h;
      const fig = svgRev2D('rect_offset', {gLbl:`${rIn} cm`, wLbl:`${w} cm`, hLbl:`${h} cm`});
      const mc = piChoices(sa, [-20, -10, 10, 20], '\\mathrm{cm}^{2}');
      return {
        stem: `다음 그림에서 평면도형을 직선 $l$을 회전축으로 하여 한 바퀴 돌릴 때 생기는 회전체의 겉넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `바깥·안쪽 옆넓이 $2\\pi(${rOut}+${rIn})\\times${h}$와 두 고리 면 $2\\pi(${rOut}^2-${rIn}^2)$을 더하면 $${sa}\\pi\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1j_u5_2_2_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = randInt(3, 6), l = randInt(r + 2, 11);
      const sa = r * r + r * l;
      const fig = svgCone(`${r} cm`, '', `${l} cm`);
      const mc = piChoices(sa, [-4, -2, 2, 4], '\\mathrm{cm}^{2}');
      return {
        stem: `다음 그림에서 원뿔의 겉넓이를 고르시오.`,
        figure: fig,
        ...mc,
        solution: `원뿔의 겉넓이는 $\\pi\\times${r}^2+\\pi\\times${r}\\times${l}=${sa}\\pi\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1j_u5_2_2_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([3, 4, 6]), b = pick([3, 4, 5]), h = pick([9, 12, 15]);
      const vol = (a * b * h) / 6;
      const fig = svgTriPyramid(`${a} cm`, `${b} cm`, 'h cm');
      return {
        stem: `다음 그림에서 밑면이 직각삼각형인 삼각뿔의 부피가 $${vol}\\,\\mathrm{cm}^{3}$일 때, 삼각뿔의 높이를 구하시오.`,
        figure: fig,
        answer: String(h),
        solution: `$\\dfrac{1}{3}\\times\\left(\\dfrac{1}{2}\\times${a}\\times${b}\\right)\\times h=${vol}$이므로 $h=${h}\\,\\mathrm{cm}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1j_u5_2_2_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const b = randInt(4, 8), h = randInt(5, 10);
      const ans = b * b + 2 * b * h;
      const fig = svgSolidNet('sq_pyr', {bLbl:`${b} cm`, hLbl:`${h} cm`});
      return {
        stem: `다음 그림에서 전개도의 모든 삼각형이 합동인 이등변삼각형일 때, 이 전개도로 만든 입체도형의 겉넓이를 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `밑면의 넓이 $${b}^2=${b*b}$과 네 옆면의 넓이 합 $4\\times\\dfrac{${b}\\times${h}}{2}=${2*b*h}$을 더하면 $${ans}\\,\\mathrm{cm}^2$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1j_u5_2_2_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 6, 9]);
      const a = 3 * r * r, b = (2 * Math.pow(r, 3)) / 3;
      const ans = a + b;
      const fig = svgSphere(`${r} cm`, {hemi:true});
      return {
        stem: `다음 그림에서 반지름의 길이가 $${r}\\,\\mathrm{cm}$인 구를 반으로 자른 입체도형의 겉넓이가 $a\\pi\\,\\mathrm{cm}^{2}$이고 부피가 $b\\pi\\,\\mathrm{cm}^{3}$일 때, $a+b$의 값을 구하시오.`,
        figure: fig,
        answer: String(ans),
        solution: `반구의 겉넓이는 $3\\pi\\times${r}^2=${a}\\pi$, 부피는 $\\dfrac{2}{3}\\pi\\times${r}^3=${b}\\pi$이므로 $a+b=${ans}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1j_u5_2_2_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 6]), h = randInt(6, 12);
      const a = (2 * Math.pow(r, 3)) / 3 + r * r * h;
      const fig = svgComposite('hemi_cyl', {rLbl:`${r} cm`, hLbl:`${h} cm`});
      return {
        stem: `다음 그림에서 반구와 원기둥을 붙여 놓은 입체도형의 부피가 $a\\pi\\,\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `반구 $\\dfrac{2}{3}\\pi\\times${r}^3$과 원기둥 $\\pi\\times${r}^2\\times${h}$의 부피 합은 $${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1j_u5_2_2_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const r = pick([3, 6, 9]);
      const sa = 4 * r * r;
      const a = (4 * Math.pow(r, 3)) / 3;
      return {
        stem: `겉넓이가 $${sa}\\pi\\,\\mathrm{cm}^{2}$인 구의 부피가 $a\\pi\\,\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,
        answer: String(a),
        solution: `$4\\pi r^2=${sa}\\pi$이므로 반지름은 $r=${r}\\,\\mathrm{cm}$이다.\n부피는 $\\dfrac{4}{3}\\pi\\times${r}^3=${a}\\pi$이므로 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_72_04_02_m1_f1j_u5_2_2_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const rIn = pick([2, 3]), d = pick([3, 6]);
      const rOut = rIn + d;
      const a = (4 * (Math.pow(rOut, 3) - Math.pow(rIn, 3))) / 3;
      if (!Number.isInteger(a)) return null;
      const fig = svgRev2D('semi_hollow', {r1Lbl:`${rIn} cm`, r2Lbl:`${rOut} cm`});
      return {
        stem: `다음 그림에서 속이 빈 반원을 직선 $l$을 회전축으로 하여 한 바퀴 돌릴 때 생기는 회전체의 부피가 $a\\pi\\,\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,
        figure: fig,
        answer: String(a),
        solution: `큰 구(반지름 $${rOut}\\,\\mathrm{cm}$)에서 작은 구(반지름 $${rIn}\\,\\mathrm{cm}$)를 뺀 부피이므로 $\\dfrac{4}{3}\\pi(${rOut}^3-${rIn}^3)=${a}\\pi$에서 $a=${a}$이다.`
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
};
const __F1_LEVEL={"f1_72_04_02_m1_f11a_u5_2_1_012": 4, "f1_72_04_02_m1_f11a_u5_2_1_013": 3, "f1_72_04_02_m1_f11a_u5_2_1_015": 4, "f1_72_04_02_m1_f11a_u5_2_1_016": 3, "f1_72_04_02_m1_f11a_u5_2_1_017": 4, "f1_72_04_02_m1_f11a_u5_2_1_018": 3, "f1_72_04_02_m1_f11a_u5_2_1_019": 4, "f1_72_04_02_m1_f11a_u5_2_1_020": 4, "f1_72_04_02_m1_f11a_u5_2_2_012": 4, "f1_72_04_02_m1_f11a_u5_2_2_013": 4, "f1_72_04_02_m1_f11a_u5_2_2_014": 3, "f1_72_04_02_m1_f11a_u5_2_2_015": 3, "f1_72_04_02_m1_f11a_u5_2_2_016": 4, "f1_72_04_02_m1_f11a_u5_2_2_017": 3, "f1_72_04_02_m1_f11a_u5_2_2_020": 4, "f1_72_04_02_m1_f11a_u5_2_3_009": 4, "f1_72_04_02_m1_f11a_u5_2_3_011": 4, "f1_72_04_02_m1_f11a_u5_2_3_014": 4, "f1_72_04_02_m1_f11a_u5_2_3_015": 4, "f1_72_04_02_m1_f1b_u5_2_1_012": 3, "f1_72_04_02_m1_f1b_u5_2_1_013": 3, "f1_72_04_02_m1_f1b_u5_2_1_014": 3, "f1_72_04_02_m1_f1b_u5_2_1_015": 4, "f1_72_04_02_m1_f1b_u5_2_1_017": 3, "f1_72_04_02_m1_f1b_u5_2_1_018": 4, "f1_72_04_02_m1_f1b_u5_2_1_019": 3, "f1_72_04_02_m1_f1b_u5_2_1_020": 2, "f1_72_04_02_m1_f1b_u5_2_2_011": 4, "f1_72_04_02_m1_f1b_u5_2_2_012": 4, "f1_72_04_02_m1_f1b_u5_2_2_013": 4, "f1_72_04_02_m1_f1b_u5_2_2_014": 4, "f1_72_04_02_m1_f1b_u5_2_2_015": 4, "f1_72_04_02_m1_f1b_u5_2_2_016": 4, "f1_72_04_02_m1_f1b_u5_2_2_017": 4, "f1_72_04_02_m1_f1b_u5_2_2_019": 4, "f1_72_04_02_m1_f1b_u5_2_3_010": 4, "f1_72_04_02_m1_f1b_u5_2_3_013": 4, "f1_72_04_02_m1_f1b_u5_2_3_014": 4, "f1_72_04_02_m1_f1b_u5_2_3_016": 4, "f1_72_04_02_m1_f1b_u5_2_3_018": 4, "f1_72_04_02_m1_f1b_u5_2_3_019": 4, "f1_72_04_02_m1_f1b_u5_2_3_020": 4, "f1_72_04_02_m1_f1c_u7_1_1_009": 3, "f1_72_04_02_m1_f1c_u7_1_1_010": 4, "f1_72_04_02_m1_f1c_u7_1_1_011": 3, "f1_72_04_02_m1_f1c_u7_1_1_012": 4, "f1_72_04_02_m1_f1c_u7_1_1_013": 4, "f1_72_04_02_m1_f1c_u7_1_1_015": 4, "f1_72_04_02_m1_f1c_u7_1_1_016": 4, "f1_72_04_02_m1_f1c_u7_1_1_017": 4, "f1_72_04_02_m1_f1c_u7_1_1_020": 4, "f1_72_04_02_m1_f1c_u7_1_2_006": 3, "f1_72_04_02_m1_f1c_u7_1_2_007": 4, "f1_72_04_02_m1_f1c_u7_1_2_008": 4, "f1_72_04_02_m1_f1c_u7_1_2_009": 3, "f1_72_04_02_m1_f1c_u7_1_2_011": 3, "f1_72_04_02_m1_f1c_u7_1_2_012": 4, "f1_72_04_02_m1_f1c_u7_1_2_013": 4, "f1_72_04_02_m1_f1c_u7_1_2_014": 3, "f1_72_04_02_m1_f1c_u7_1_2_015": 4, "f1_72_04_02_m1_f1c_u7_1_2_020": 4, "f1_72_04_02_m1_f1c_u7_1_3_002": 4, "f1_72_04_02_m1_f1c_u7_1_3_003": 4, "f1_72_04_02_m1_f1c_u7_1_3_004": 4, "f1_72_04_02_m1_f1c_u7_1_3_005": 4, "f1_72_04_02_m1_f1c_u7_1_3_006": 4, "f1_72_04_02_m1_f1c_u7_1_3_014": 3, "f1_72_04_02_m1_f1c_u7_1_3_016": 3, "f1_72_04_02_m1_f1c_u7_1_3_019": 4, "f1_72_04_02_m1_f1d_u5_2_1_009": 4, "f1_72_04_02_m1_f1d_u5_2_1_010": 4, "f1_72_04_02_m1_f1d_u5_2_1_011": 4, "f1_72_04_02_m1_f1d_u5_2_1_012": 3, "f1_72_04_02_m1_f1d_u5_2_1_014": 4, "f1_72_04_02_m1_f1d_u5_2_1_015": 4, "f1_72_04_02_m1_f1d_u5_2_1_016": 4, "f1_72_04_02_m1_f1d_u5_2_1_018": 3, "f1_72_04_02_m1_f1d_u5_2_1_019": 4, "f1_72_04_02_m1_f1d_u5_2_2_011": 4, "f1_72_04_02_m1_f1d_u5_2_3_006": 3, "f1_72_04_02_m1_f1d_u5_2_3_009": 3, "f1_72_04_02_m1_f1d_u5_2_3_010": 4, "f1_72_04_02_m1_f1d_u5_2_3_013": 4, "f1_72_04_02_m1_f1d_u5_2_3_014": 3, "f1_72_04_02_m1_f1d_u5_2_3_015": 4, "f1_72_04_02_m1_f1d_u5_2_3_017": 3, "f1_72_04_02_m1_f1d_u5_2_3_018": 2, "f1_72_04_02_m1_f1d_u5_2_3_019": 4, "f1_72_04_02_m1_f1e_u5_2_1_009": 4, "f1_72_04_02_m1_f1e_u5_2_1_010": 4, "f1_72_04_02_m1_f1e_u5_2_1_015": 4, "f1_72_04_02_m1_f1e_u5_2_1_019": 4, "f1_72_04_02_m1_f1e_u5_2_2_012": 4, "f1_72_04_02_m1_f1e_u5_2_2_013": 4, "f1_72_04_02_m1_f1e_u5_2_2_014": 3, "f1_72_04_02_m1_f1e_u5_2_2_017": 3, "f1_72_04_02_m1_f1e_u5_2_2_018": 3, "f1_72_04_02_m1_f1e_u5_2_3_008": 4, "f1_72_04_02_m1_f1e_u5_2_3_014": 4, "f1_72_04_02_m1_f1e_u5_2_3_019": 3, "f1_72_04_02_m1_f1e_u5_2_3_020": 3, "f1_72_04_02_m1_f1f_u5_2_1_006": 3, "f1_72_04_02_m1_f1f_u5_2_1_009": 4, "f1_72_04_02_m1_f1f_u5_2_1_010": 3, "f1_72_04_02_m1_f1f_u5_2_1_012": 4, "f1_72_04_02_m1_f1f_u5_2_1_013": 4, "f1_72_04_02_m1_f1f_u5_2_1_014": 4, "f1_72_04_02_m1_f1f_u5_2_1_015": 3, "f1_72_04_02_m1_f1f_u5_2_1_016": 4, "f1_72_04_02_m1_f1f_u5_2_1_018": 4, "f1_72_04_02_m1_f1f_u5_2_2_009": 3, "f1_72_04_02_m1_f1f_u5_2_2_010": 3, "f1_72_04_02_m1_f1f_u5_2_2_011": 3, "f1_72_04_02_m1_f1f_u5_2_2_012": 4, "f1_72_04_02_m1_f1f_u5_2_2_014": 3, "f1_72_04_02_m1_f1f_u5_2_2_015": 4, "f1_72_04_02_m1_f1f_u5_2_2_016": 3, "f1_72_04_02_m1_f1f_u5_2_2_017": 4, "f1_72_04_02_m1_f1f_u5_2_2_018": 3, "f1_72_04_02_m1_f1f_u5_2_3_006": 4, "f1_72_04_02_m1_f1f_u5_2_3_008": 4, "f1_72_04_02_m1_f1f_u5_2_3_009": 4, "f1_72_04_02_m1_f1f_u5_2_3_010": 4, "f1_72_04_02_m1_f1f_u5_2_3_012": 4, "f1_72_04_02_m1_f1g_u6_1_1_010": 4, "f1_72_04_02_m1_f1g_u6_1_1_015": 4, "f1_72_04_02_m1_f1g_u6_1_2_013": 4, "f1_72_04_02_m1_f1g_u6_1_2_014": 3, "f1_72_04_02_m1_f1g_u6_1_2_017": 3, "f1_72_04_02_m1_f1g_u6_1_2_018": 4, "f1_72_04_02_m1_f1g_u6_1_3_008": 3, "f1_72_04_02_m1_f1g_u6_1_3_009": 3, "f1_72_04_02_m1_f1g_u6_1_3_010": 3, "f1_72_04_02_m1_f1g_u6_1_3_013": 3, "f1_72_04_02_m1_f1g_u6_1_3_014": 3, "f1_72_04_02_m1_f1g_u6_1_3_015": 3, "f1_72_04_02_m1_f1g_u6_1_3_016": 4, "f1_72_04_02_m1_f1g_u6_1_3_017": 3, "f1_72_04_02_m1_f1g_u6_1_3_018": 4, "f1_72_04_02_m1_f1g_u6_1_3_020": 3, "f1_72_04_02_m1_f1h_u5_2_1_009": 3, "f1_72_04_02_m1_f1h_u5_2_1_011": 4, "f1_72_04_02_m1_f1h_u5_2_1_012": 3, "f1_72_04_02_m1_f1h_u5_2_1_013": 4, "f1_72_04_02_m1_f1h_u5_2_1_015": 4, "f1_72_04_02_m1_f1h_u5_2_1_016": 3, "f1_72_04_02_m1_f1h_u5_2_1_017": 4, "f1_72_04_02_m1_f1h_u5_2_1_019": 3, "f1_72_04_02_m1_f1h_u5_2_1_020": 3, "f1_72_04_02_m1_f1h_u5_2_2_008": 3, "f1_72_04_02_m1_f1h_u5_2_2_011": 3, "f1_72_04_02_m1_f1h_u5_2_2_012": 4, "f1_72_04_02_m1_f1h_u5_2_2_013": 3, "f1_72_04_02_m1_f1h_u5_2_2_014": 4, "f1_72_04_02_m1_f1h_u5_2_2_015": 4, "f1_72_04_02_m1_f1h_u5_2_2_016": 4, "f1_72_04_02_m1_f1h_u5_2_2_017": 4, "f1_72_04_02_m1_f1h_u5_2_2_018": 3, "f1_72_04_02_m1_f1h_u5_2_2_020": 4, "f1_72_04_02_m1_f1h_u5_2_3_009": 4, "f1_72_04_02_m1_f1h_u5_2_3_011": 3, "f1_72_04_02_m1_f1h_u5_2_3_012": 3, "f1_72_04_02_m1_f1h_u5_2_3_013": 3, "f1_72_04_02_m1_f1h_u5_2_3_014": 4, "f1_72_04_02_m1_f1h_u5_2_3_016": 3, "f1_72_04_02_m1_f1h_u5_2_3_017": 3, "f1_72_04_02_m1_f1h_u5_2_3_018": 2, "f1_72_04_02_m1_f1h_u5_2_3_019": 3, "f1_72_04_02_m1_f1i_u7_1_1_010": 4, "f1_72_04_02_m1_f1i_u7_1_1_013": 4, "f1_72_04_02_m1_f1i_u7_1_1_014": 3, "f1_72_04_02_m1_f1i_u7_1_1_015": 4, "f1_72_04_02_m1_f1i_u7_1_1_017": 4, "f1_72_04_02_m1_f1i_u7_1_1_018": 4, "f1_72_04_02_m1_f1i_u7_1_1_019": 4, "f1_72_04_02_m1_f1i_u7_1_2_009": 4, "f1_72_04_02_m1_f1i_u7_1_2_012": 4, "f1_72_04_02_m1_f1i_u7_1_2_013": 4, "f1_72_04_02_m1_f1i_u7_1_2_014": 4, "f1_72_04_02_m1_f1i_u7_1_2_015": 4, "f1_72_04_02_m1_f1i_u7_1_2_016": 4, "f1_72_04_02_m1_f1i_u7_1_2_018": 4, "f1_72_04_02_m1_f1i_u7_1_3_009": 3, "f1_72_04_02_m1_f1i_u7_1_3_010": 4, "f1_72_04_02_m1_f1i_u7_1_3_011": 4, "f1_72_04_02_m1_f1i_u7_1_3_012": 4, "f1_72_04_02_m1_f1i_u7_1_3_013": 4, "f1_72_04_02_m1_f1i_u7_1_3_014": 4, "f1_72_04_02_m1_f1i_u7_1_3_015": 3, "f1_72_04_02_m1_f1i_u7_1_3_016": 4, "f1_72_04_02_m1_f1i_u7_1_3_018": 4, "f1_72_04_02_m1_f1i_u7_1_3_020": 4, "f1_72_04_02_m1_f1j_u5_2_1_010": 4, "f1_72_04_02_m1_f1j_u5_2_1_011": 2, "f1_72_04_02_m1_f1j_u5_2_1_012": 4, "f1_72_04_02_m1_f1j_u5_2_1_013": 4, "f1_72_04_02_m1_f1j_u5_2_1_014": 3, "f1_72_04_02_m1_f1j_u5_2_1_017": 3, "f1_72_04_02_m1_f1j_u5_2_1_018": 2, "f1_72_04_02_m1_f1j_u5_2_1_020": 4, "f1_72_04_02_m1_f1j_u5_2_2_010": 3, "f1_72_04_02_m1_f1j_u5_2_2_011": 4, "f1_72_04_02_m1_f1j_u5_2_2_012": 4, "f1_72_04_02_m1_f1j_u5_2_2_013": 4, "f1_72_04_02_m1_f1j_u5_2_2_014": 3, "f1_72_04_02_m1_f1j_u5_2_2_015": 3, "f1_72_04_02_m1_f1j_u5_2_2_016": 4, "f1_72_04_02_m1_f1j_u5_2_2_017": 4, "f1_72_04_02_m1_f1j_u5_2_2_018": 4, "f1_72_04_02_m1_f1j_u5_2_2_019": 3, "f1_72_04_02_m1_f1j_u5_2_2_020": 4};
const __F1_NAMES={"f1_72_04_02_m1_f11a_u5_2_1_012": "추가 변형 f1_72_04_02_m1_f11a_u5_2_1_012", "f1_72_04_02_m1_f11a_u5_2_1_013": "추가 변형 f1_72_04_02_m1_f11a_u5_2_1_013", "f1_72_04_02_m1_f11a_u5_2_1_015": "추가 변형 f1_72_04_02_m1_f11a_u5_2_1_015", "f1_72_04_02_m1_f11a_u5_2_1_016": "추가 변형 f1_72_04_02_m1_f11a_u5_2_1_016", "f1_72_04_02_m1_f11a_u5_2_1_017": "추가 변형 f1_72_04_02_m1_f11a_u5_2_1_017", "f1_72_04_02_m1_f11a_u5_2_1_018": "추가 변형 f1_72_04_02_m1_f11a_u5_2_1_018", "f1_72_04_02_m1_f11a_u5_2_1_019": "추가 변형 f1_72_04_02_m1_f11a_u5_2_1_019", "f1_72_04_02_m1_f11a_u5_2_1_020": "추가 변형 f1_72_04_02_m1_f11a_u5_2_1_020", "f1_72_04_02_m1_f11a_u5_2_2_012": "추가 변형 f1_72_04_02_m1_f11a_u5_2_2_012", "f1_72_04_02_m1_f11a_u5_2_2_013": "추가 변형 f1_72_04_02_m1_f11a_u5_2_2_013", "f1_72_04_02_m1_f11a_u5_2_2_014": "추가 변형 f1_72_04_02_m1_f11a_u5_2_2_014", "f1_72_04_02_m1_f11a_u5_2_2_015": "추가 변형 f1_72_04_02_m1_f11a_u5_2_2_015", "f1_72_04_02_m1_f11a_u5_2_2_016": "추가 변형 f1_72_04_02_m1_f11a_u5_2_2_016", "f1_72_04_02_m1_f11a_u5_2_2_017": "추가 변형 f1_72_04_02_m1_f11a_u5_2_2_017", "f1_72_04_02_m1_f11a_u5_2_2_020": "추가 변형 f1_72_04_02_m1_f11a_u5_2_2_020", "f1_72_04_02_m1_f11a_u5_2_3_009": "추가 변형 f1_72_04_02_m1_f11a_u5_2_3_009", "f1_72_04_02_m1_f11a_u5_2_3_011": "추가 변형 f1_72_04_02_m1_f11a_u5_2_3_011", "f1_72_04_02_m1_f11a_u5_2_3_014": "추가 변형 f1_72_04_02_m1_f11a_u5_2_3_014", "f1_72_04_02_m1_f11a_u5_2_3_015": "추가 변형 f1_72_04_02_m1_f11a_u5_2_3_015", "f1_72_04_02_m1_f1b_u5_2_1_012": "추가 변형 f1_72_04_02_m1_f1b_u5_2_1_012", "f1_72_04_02_m1_f1b_u5_2_1_013": "추가 변형 f1_72_04_02_m1_f1b_u5_2_1_013", "f1_72_04_02_m1_f1b_u5_2_1_014": "추가 변형 f1_72_04_02_m1_f1b_u5_2_1_014", "f1_72_04_02_m1_f1b_u5_2_1_015": "추가 변형 f1_72_04_02_m1_f1b_u5_2_1_015", "f1_72_04_02_m1_f1b_u5_2_1_017": "추가 변형 f1_72_04_02_m1_f1b_u5_2_1_017", "f1_72_04_02_m1_f1b_u5_2_1_018": "추가 변형 f1_72_04_02_m1_f1b_u5_2_1_018", "f1_72_04_02_m1_f1b_u5_2_1_019": "추가 변형 f1_72_04_02_m1_f1b_u5_2_1_019", "f1_72_04_02_m1_f1b_u5_2_1_020": "추가 변형 f1_72_04_02_m1_f1b_u5_2_1_020", "f1_72_04_02_m1_f1b_u5_2_2_011": "추가 변형 f1_72_04_02_m1_f1b_u5_2_2_011", "f1_72_04_02_m1_f1b_u5_2_2_012": "추가 변형 f1_72_04_02_m1_f1b_u5_2_2_012", "f1_72_04_02_m1_f1b_u5_2_2_013": "추가 변형 f1_72_04_02_m1_f1b_u5_2_2_013", "f1_72_04_02_m1_f1b_u5_2_2_014": "추가 변형 f1_72_04_02_m1_f1b_u5_2_2_014", "f1_72_04_02_m1_f1b_u5_2_2_015": "추가 변형 f1_72_04_02_m1_f1b_u5_2_2_015", "f1_72_04_02_m1_f1b_u5_2_2_016": "추가 변형 f1_72_04_02_m1_f1b_u5_2_2_016", "f1_72_04_02_m1_f1b_u5_2_2_017": "추가 변형 f1_72_04_02_m1_f1b_u5_2_2_017", "f1_72_04_02_m1_f1b_u5_2_2_019": "추가 변형 f1_72_04_02_m1_f1b_u5_2_2_019", "f1_72_04_02_m1_f1b_u5_2_3_010": "추가 변형 f1_72_04_02_m1_f1b_u5_2_3_010", "f1_72_04_02_m1_f1b_u5_2_3_013": "추가 변형 f1_72_04_02_m1_f1b_u5_2_3_013", "f1_72_04_02_m1_f1b_u5_2_3_014": "추가 변형 f1_72_04_02_m1_f1b_u5_2_3_014", "f1_72_04_02_m1_f1b_u5_2_3_016": "추가 변형 f1_72_04_02_m1_f1b_u5_2_3_016", "f1_72_04_02_m1_f1b_u5_2_3_018": "추가 변형 f1_72_04_02_m1_f1b_u5_2_3_018", "f1_72_04_02_m1_f1b_u5_2_3_019": "추가 변형 f1_72_04_02_m1_f1b_u5_2_3_019", "f1_72_04_02_m1_f1b_u5_2_3_020": "추가 변형 f1_72_04_02_m1_f1b_u5_2_3_020", "f1_72_04_02_m1_f1c_u7_1_1_009": "추가 변형 f1_72_04_02_m1_f1c_u7_1_1_009", "f1_72_04_02_m1_f1c_u7_1_1_010": "추가 변형 f1_72_04_02_m1_f1c_u7_1_1_010", "f1_72_04_02_m1_f1c_u7_1_1_011": "추가 변형 f1_72_04_02_m1_f1c_u7_1_1_011", "f1_72_04_02_m1_f1c_u7_1_1_012": "추가 변형 f1_72_04_02_m1_f1c_u7_1_1_012", "f1_72_04_02_m1_f1c_u7_1_1_013": "추가 변형 f1_72_04_02_m1_f1c_u7_1_1_013", "f1_72_04_02_m1_f1c_u7_1_1_015": "추가 변형 f1_72_04_02_m1_f1c_u7_1_1_015", "f1_72_04_02_m1_f1c_u7_1_1_016": "추가 변형 f1_72_04_02_m1_f1c_u7_1_1_016", "f1_72_04_02_m1_f1c_u7_1_1_017": "추가 변형 f1_72_04_02_m1_f1c_u7_1_1_017", "f1_72_04_02_m1_f1c_u7_1_1_020": "추가 변형 f1_72_04_02_m1_f1c_u7_1_1_020", "f1_72_04_02_m1_f1c_u7_1_2_006": "추가 변형 f1_72_04_02_m1_f1c_u7_1_2_006", "f1_72_04_02_m1_f1c_u7_1_2_007": "추가 변형 f1_72_04_02_m1_f1c_u7_1_2_007", "f1_72_04_02_m1_f1c_u7_1_2_008": "추가 변형 f1_72_04_02_m1_f1c_u7_1_2_008", "f1_72_04_02_m1_f1c_u7_1_2_009": "추가 변형 f1_72_04_02_m1_f1c_u7_1_2_009", "f1_72_04_02_m1_f1c_u7_1_2_011": "추가 변형 f1_72_04_02_m1_f1c_u7_1_2_011", "f1_72_04_02_m1_f1c_u7_1_2_012": "추가 변형 f1_72_04_02_m1_f1c_u7_1_2_012", "f1_72_04_02_m1_f1c_u7_1_2_013": "추가 변형 f1_72_04_02_m1_f1c_u7_1_2_013", "f1_72_04_02_m1_f1c_u7_1_2_014": "추가 변형 f1_72_04_02_m1_f1c_u7_1_2_014", "f1_72_04_02_m1_f1c_u7_1_2_015": "추가 변형 f1_72_04_02_m1_f1c_u7_1_2_015", "f1_72_04_02_m1_f1c_u7_1_2_020": "추가 변형 f1_72_04_02_m1_f1c_u7_1_2_020", "f1_72_04_02_m1_f1c_u7_1_3_002": "추가 변형 f1_72_04_02_m1_f1c_u7_1_3_002", "f1_72_04_02_m1_f1c_u7_1_3_003": "추가 변형 f1_72_04_02_m1_f1c_u7_1_3_003", "f1_72_04_02_m1_f1c_u7_1_3_004": "추가 변형 f1_72_04_02_m1_f1c_u7_1_3_004", "f1_72_04_02_m1_f1c_u7_1_3_005": "추가 변형 f1_72_04_02_m1_f1c_u7_1_3_005", "f1_72_04_02_m1_f1c_u7_1_3_006": "추가 변형 f1_72_04_02_m1_f1c_u7_1_3_006", "f1_72_04_02_m1_f1c_u7_1_3_014": "추가 변형 f1_72_04_02_m1_f1c_u7_1_3_014", "f1_72_04_02_m1_f1c_u7_1_3_016": "추가 변형 f1_72_04_02_m1_f1c_u7_1_3_016", "f1_72_04_02_m1_f1c_u7_1_3_019": "추가 변형 f1_72_04_02_m1_f1c_u7_1_3_019", "f1_72_04_02_m1_f1d_u5_2_1_009": "추가 변형 f1_72_04_02_m1_f1d_u5_2_1_009", "f1_72_04_02_m1_f1d_u5_2_1_010": "추가 변형 f1_72_04_02_m1_f1d_u5_2_1_010", "f1_72_04_02_m1_f1d_u5_2_1_011": "추가 변형 f1_72_04_02_m1_f1d_u5_2_1_011", "f1_72_04_02_m1_f1d_u5_2_1_012": "추가 변형 f1_72_04_02_m1_f1d_u5_2_1_012", "f1_72_04_02_m1_f1d_u5_2_1_014": "추가 변형 f1_72_04_02_m1_f1d_u5_2_1_014", "f1_72_04_02_m1_f1d_u5_2_1_015": "추가 변형 f1_72_04_02_m1_f1d_u5_2_1_015", "f1_72_04_02_m1_f1d_u5_2_1_016": "추가 변형 f1_72_04_02_m1_f1d_u5_2_1_016", "f1_72_04_02_m1_f1d_u5_2_1_018": "추가 변형 f1_72_04_02_m1_f1d_u5_2_1_018", "f1_72_04_02_m1_f1d_u5_2_1_019": "추가 변형 f1_72_04_02_m1_f1d_u5_2_1_019", "f1_72_04_02_m1_f1d_u5_2_2_011": "추가 변형 f1_72_04_02_m1_f1d_u5_2_2_011", "f1_72_04_02_m1_f1d_u5_2_3_006": "추가 변형 f1_72_04_02_m1_f1d_u5_2_3_006", "f1_72_04_02_m1_f1d_u5_2_3_009": "추가 변형 f1_72_04_02_m1_f1d_u5_2_3_009", "f1_72_04_02_m1_f1d_u5_2_3_010": "추가 변형 f1_72_04_02_m1_f1d_u5_2_3_010", "f1_72_04_02_m1_f1d_u5_2_3_013": "추가 변형 f1_72_04_02_m1_f1d_u5_2_3_013", "f1_72_04_02_m1_f1d_u5_2_3_014": "추가 변형 f1_72_04_02_m1_f1d_u5_2_3_014", "f1_72_04_02_m1_f1d_u5_2_3_015": "추가 변형 f1_72_04_02_m1_f1d_u5_2_3_015", "f1_72_04_02_m1_f1d_u5_2_3_017": "추가 변형 f1_72_04_02_m1_f1d_u5_2_3_017", "f1_72_04_02_m1_f1d_u5_2_3_018": "추가 변형 f1_72_04_02_m1_f1d_u5_2_3_018", "f1_72_04_02_m1_f1d_u5_2_3_019": "추가 변형 f1_72_04_02_m1_f1d_u5_2_3_019", "f1_72_04_02_m1_f1e_u5_2_1_009": "추가 변형 f1_72_04_02_m1_f1e_u5_2_1_009", "f1_72_04_02_m1_f1e_u5_2_1_010": "추가 변형 f1_72_04_02_m1_f1e_u5_2_1_010", "f1_72_04_02_m1_f1e_u5_2_1_015": "추가 변형 f1_72_04_02_m1_f1e_u5_2_1_015", "f1_72_04_02_m1_f1e_u5_2_1_019": "추가 변형 f1_72_04_02_m1_f1e_u5_2_1_019", "f1_72_04_02_m1_f1e_u5_2_2_012": "추가 변형 f1_72_04_02_m1_f1e_u5_2_2_012", "f1_72_04_02_m1_f1e_u5_2_2_013": "추가 변형 f1_72_04_02_m1_f1e_u5_2_2_013", "f1_72_04_02_m1_f1e_u5_2_2_014": "추가 변형 f1_72_04_02_m1_f1e_u5_2_2_014", "f1_72_04_02_m1_f1e_u5_2_2_017": "추가 변형 f1_72_04_02_m1_f1e_u5_2_2_017", "f1_72_04_02_m1_f1e_u5_2_2_018": "추가 변형 f1_72_04_02_m1_f1e_u5_2_2_018", "f1_72_04_02_m1_f1e_u5_2_3_008": "추가 변형 f1_72_04_02_m1_f1e_u5_2_3_008", "f1_72_04_02_m1_f1e_u5_2_3_014": "추가 변형 f1_72_04_02_m1_f1e_u5_2_3_014", "f1_72_04_02_m1_f1e_u5_2_3_019": "추가 변형 f1_72_04_02_m1_f1e_u5_2_3_019", "f1_72_04_02_m1_f1e_u5_2_3_020": "추가 변형 f1_72_04_02_m1_f1e_u5_2_3_020", "f1_72_04_02_m1_f1f_u5_2_1_006": "추가 변형 f1_72_04_02_m1_f1f_u5_2_1_006", "f1_72_04_02_m1_f1f_u5_2_1_009": "추가 변형 f1_72_04_02_m1_f1f_u5_2_1_009", "f1_72_04_02_m1_f1f_u5_2_1_010": "추가 변형 f1_72_04_02_m1_f1f_u5_2_1_010", "f1_72_04_02_m1_f1f_u5_2_1_012": "추가 변형 f1_72_04_02_m1_f1f_u5_2_1_012", "f1_72_04_02_m1_f1f_u5_2_1_013": "추가 변형 f1_72_04_02_m1_f1f_u5_2_1_013", "f1_72_04_02_m1_f1f_u5_2_1_014": "추가 변형 f1_72_04_02_m1_f1f_u5_2_1_014", "f1_72_04_02_m1_f1f_u5_2_1_015": "추가 변형 f1_72_04_02_m1_f1f_u5_2_1_015", "f1_72_04_02_m1_f1f_u5_2_1_016": "추가 변형 f1_72_04_02_m1_f1f_u5_2_1_016", "f1_72_04_02_m1_f1f_u5_2_1_018": "추가 변형 f1_72_04_02_m1_f1f_u5_2_1_018", "f1_72_04_02_m1_f1f_u5_2_2_009": "추가 변형 f1_72_04_02_m1_f1f_u5_2_2_009", "f1_72_04_02_m1_f1f_u5_2_2_010": "추가 변형 f1_72_04_02_m1_f1f_u5_2_2_010", "f1_72_04_02_m1_f1f_u5_2_2_011": "추가 변형 f1_72_04_02_m1_f1f_u5_2_2_011", "f1_72_04_02_m1_f1f_u5_2_2_012": "추가 변형 f1_72_04_02_m1_f1f_u5_2_2_012", "f1_72_04_02_m1_f1f_u5_2_2_014": "추가 변형 f1_72_04_02_m1_f1f_u5_2_2_014", "f1_72_04_02_m1_f1f_u5_2_2_015": "추가 변형 f1_72_04_02_m1_f1f_u5_2_2_015", "f1_72_04_02_m1_f1f_u5_2_2_016": "추가 변형 f1_72_04_02_m1_f1f_u5_2_2_016", "f1_72_04_02_m1_f1f_u5_2_2_017": "추가 변형 f1_72_04_02_m1_f1f_u5_2_2_017", "f1_72_04_02_m1_f1f_u5_2_2_018": "추가 변형 f1_72_04_02_m1_f1f_u5_2_2_018", "f1_72_04_02_m1_f1f_u5_2_3_006": "추가 변형 f1_72_04_02_m1_f1f_u5_2_3_006", "f1_72_04_02_m1_f1f_u5_2_3_008": "추가 변형 f1_72_04_02_m1_f1f_u5_2_3_008", "f1_72_04_02_m1_f1f_u5_2_3_009": "추가 변형 f1_72_04_02_m1_f1f_u5_2_3_009", "f1_72_04_02_m1_f1f_u5_2_3_010": "추가 변형 f1_72_04_02_m1_f1f_u5_2_3_010", "f1_72_04_02_m1_f1f_u5_2_3_012": "추가 변형 f1_72_04_02_m1_f1f_u5_2_3_012", "f1_72_04_02_m1_f1g_u6_1_1_010": "추가 변형 f1_72_04_02_m1_f1g_u6_1_1_010", "f1_72_04_02_m1_f1g_u6_1_1_015": "추가 변형 f1_72_04_02_m1_f1g_u6_1_1_015", "f1_72_04_02_m1_f1g_u6_1_2_013": "추가 변형 f1_72_04_02_m1_f1g_u6_1_2_013", "f1_72_04_02_m1_f1g_u6_1_2_014": "추가 변형 f1_72_04_02_m1_f1g_u6_1_2_014", "f1_72_04_02_m1_f1g_u6_1_2_017": "추가 변형 f1_72_04_02_m1_f1g_u6_1_2_017", "f1_72_04_02_m1_f1g_u6_1_2_018": "추가 변형 f1_72_04_02_m1_f1g_u6_1_2_018", "f1_72_04_02_m1_f1g_u6_1_3_008": "추가 변형 f1_72_04_02_m1_f1g_u6_1_3_008", "f1_72_04_02_m1_f1g_u6_1_3_009": "추가 변형 f1_72_04_02_m1_f1g_u6_1_3_009", "f1_72_04_02_m1_f1g_u6_1_3_010": "추가 변형 f1_72_04_02_m1_f1g_u6_1_3_010", "f1_72_04_02_m1_f1g_u6_1_3_013": "추가 변형 f1_72_04_02_m1_f1g_u6_1_3_013", "f1_72_04_02_m1_f1g_u6_1_3_014": "추가 변형 f1_72_04_02_m1_f1g_u6_1_3_014", "f1_72_04_02_m1_f1g_u6_1_3_015": "추가 변형 f1_72_04_02_m1_f1g_u6_1_3_015", "f1_72_04_02_m1_f1g_u6_1_3_016": "추가 변형 f1_72_04_02_m1_f1g_u6_1_3_016", "f1_72_04_02_m1_f1g_u6_1_3_017": "추가 변형 f1_72_04_02_m1_f1g_u6_1_3_017", "f1_72_04_02_m1_f1g_u6_1_3_018": "추가 변형 f1_72_04_02_m1_f1g_u6_1_3_018", "f1_72_04_02_m1_f1g_u6_1_3_020": "추가 변형 f1_72_04_02_m1_f1g_u6_1_3_020", "f1_72_04_02_m1_f1h_u5_2_1_009": "추가 변형 f1_72_04_02_m1_f1h_u5_2_1_009", "f1_72_04_02_m1_f1h_u5_2_1_011": "추가 변형 f1_72_04_02_m1_f1h_u5_2_1_011", "f1_72_04_02_m1_f1h_u5_2_1_012": "추가 변형 f1_72_04_02_m1_f1h_u5_2_1_012", "f1_72_04_02_m1_f1h_u5_2_1_013": "추가 변형 f1_72_04_02_m1_f1h_u5_2_1_013", "f1_72_04_02_m1_f1h_u5_2_1_015": "추가 변형 f1_72_04_02_m1_f1h_u5_2_1_015", "f1_72_04_02_m1_f1h_u5_2_1_016": "추가 변형 f1_72_04_02_m1_f1h_u5_2_1_016", "f1_72_04_02_m1_f1h_u5_2_1_017": "추가 변형 f1_72_04_02_m1_f1h_u5_2_1_017", "f1_72_04_02_m1_f1h_u5_2_1_019": "추가 변형 f1_72_04_02_m1_f1h_u5_2_1_019", "f1_72_04_02_m1_f1h_u5_2_1_020": "추가 변형 f1_72_04_02_m1_f1h_u5_2_1_020", "f1_72_04_02_m1_f1h_u5_2_2_008": "추가 변형 f1_72_04_02_m1_f1h_u5_2_2_008", "f1_72_04_02_m1_f1h_u5_2_2_011": "추가 변형 f1_72_04_02_m1_f1h_u5_2_2_011", "f1_72_04_02_m1_f1h_u5_2_2_012": "추가 변형 f1_72_04_02_m1_f1h_u5_2_2_012", "f1_72_04_02_m1_f1h_u5_2_2_013": "추가 변형 f1_72_04_02_m1_f1h_u5_2_2_013", "f1_72_04_02_m1_f1h_u5_2_2_014": "추가 변형 f1_72_04_02_m1_f1h_u5_2_2_014", "f1_72_04_02_m1_f1h_u5_2_2_015": "추가 변형 f1_72_04_02_m1_f1h_u5_2_2_015", "f1_72_04_02_m1_f1h_u5_2_2_016": "추가 변형 f1_72_04_02_m1_f1h_u5_2_2_016", "f1_72_04_02_m1_f1h_u5_2_2_017": "추가 변형 f1_72_04_02_m1_f1h_u5_2_2_017", "f1_72_04_02_m1_f1h_u5_2_2_018": "추가 변형 f1_72_04_02_m1_f1h_u5_2_2_018", "f1_72_04_02_m1_f1h_u5_2_2_020": "추가 변형 f1_72_04_02_m1_f1h_u5_2_2_020", "f1_72_04_02_m1_f1h_u5_2_3_009": "추가 변형 f1_72_04_02_m1_f1h_u5_2_3_009", "f1_72_04_02_m1_f1h_u5_2_3_011": "추가 변형 f1_72_04_02_m1_f1h_u5_2_3_011", "f1_72_04_02_m1_f1h_u5_2_3_012": "추가 변형 f1_72_04_02_m1_f1h_u5_2_3_012", "f1_72_04_02_m1_f1h_u5_2_3_013": "추가 변형 f1_72_04_02_m1_f1h_u5_2_3_013", "f1_72_04_02_m1_f1h_u5_2_3_014": "추가 변형 f1_72_04_02_m1_f1h_u5_2_3_014", "f1_72_04_02_m1_f1h_u5_2_3_016": "추가 변형 f1_72_04_02_m1_f1h_u5_2_3_016", "f1_72_04_02_m1_f1h_u5_2_3_017": "추가 변형 f1_72_04_02_m1_f1h_u5_2_3_017", "f1_72_04_02_m1_f1h_u5_2_3_018": "추가 변형 f1_72_04_02_m1_f1h_u5_2_3_018", "f1_72_04_02_m1_f1h_u5_2_3_019": "추가 변형 f1_72_04_02_m1_f1h_u5_2_3_019", "f1_72_04_02_m1_f1i_u7_1_1_010": "추가 변형 f1_72_04_02_m1_f1i_u7_1_1_010", "f1_72_04_02_m1_f1i_u7_1_1_013": "추가 변형 f1_72_04_02_m1_f1i_u7_1_1_013", "f1_72_04_02_m1_f1i_u7_1_1_014": "추가 변형 f1_72_04_02_m1_f1i_u7_1_1_014", "f1_72_04_02_m1_f1i_u7_1_1_015": "추가 변형 f1_72_04_02_m1_f1i_u7_1_1_015", "f1_72_04_02_m1_f1i_u7_1_1_017": "추가 변형 f1_72_04_02_m1_f1i_u7_1_1_017", "f1_72_04_02_m1_f1i_u7_1_1_018": "추가 변형 f1_72_04_02_m1_f1i_u7_1_1_018", "f1_72_04_02_m1_f1i_u7_1_1_019": "추가 변형 f1_72_04_02_m1_f1i_u7_1_1_019", "f1_72_04_02_m1_f1i_u7_1_2_009": "추가 변형 f1_72_04_02_m1_f1i_u7_1_2_009", "f1_72_04_02_m1_f1i_u7_1_2_012": "추가 변형 f1_72_04_02_m1_f1i_u7_1_2_012", "f1_72_04_02_m1_f1i_u7_1_2_013": "추가 변형 f1_72_04_02_m1_f1i_u7_1_2_013", "f1_72_04_02_m1_f1i_u7_1_2_014": "추가 변형 f1_72_04_02_m1_f1i_u7_1_2_014", "f1_72_04_02_m1_f1i_u7_1_2_015": "추가 변형 f1_72_04_02_m1_f1i_u7_1_2_015", "f1_72_04_02_m1_f1i_u7_1_2_016": "추가 변형 f1_72_04_02_m1_f1i_u7_1_2_016", "f1_72_04_02_m1_f1i_u7_1_2_018": "추가 변형 f1_72_04_02_m1_f1i_u7_1_2_018", "f1_72_04_02_m1_f1i_u7_1_3_009": "추가 변형 f1_72_04_02_m1_f1i_u7_1_3_009", "f1_72_04_02_m1_f1i_u7_1_3_010": "추가 변형 f1_72_04_02_m1_f1i_u7_1_3_010", "f1_72_04_02_m1_f1i_u7_1_3_011": "추가 변형 f1_72_04_02_m1_f1i_u7_1_3_011", "f1_72_04_02_m1_f1i_u7_1_3_012": "추가 변형 f1_72_04_02_m1_f1i_u7_1_3_012", "f1_72_04_02_m1_f1i_u7_1_3_013": "추가 변형 f1_72_04_02_m1_f1i_u7_1_3_013", "f1_72_04_02_m1_f1i_u7_1_3_014": "추가 변형 f1_72_04_02_m1_f1i_u7_1_3_014", "f1_72_04_02_m1_f1i_u7_1_3_015": "추가 변형 f1_72_04_02_m1_f1i_u7_1_3_015", "f1_72_04_02_m1_f1i_u7_1_3_016": "추가 변형 f1_72_04_02_m1_f1i_u7_1_3_016", "f1_72_04_02_m1_f1i_u7_1_3_018": "추가 변형 f1_72_04_02_m1_f1i_u7_1_3_018", "f1_72_04_02_m1_f1i_u7_1_3_020": "추가 변형 f1_72_04_02_m1_f1i_u7_1_3_020", "f1_72_04_02_m1_f1j_u5_2_1_010": "추가 변형 f1_72_04_02_m1_f1j_u5_2_1_010", "f1_72_04_02_m1_f1j_u5_2_1_011": "추가 변형 f1_72_04_02_m1_f1j_u5_2_1_011", "f1_72_04_02_m1_f1j_u5_2_1_012": "추가 변형 f1_72_04_02_m1_f1j_u5_2_1_012", "f1_72_04_02_m1_f1j_u5_2_1_013": "추가 변형 f1_72_04_02_m1_f1j_u5_2_1_013", "f1_72_04_02_m1_f1j_u5_2_1_014": "추가 변형 f1_72_04_02_m1_f1j_u5_2_1_014", "f1_72_04_02_m1_f1j_u5_2_1_017": "추가 변형 f1_72_04_02_m1_f1j_u5_2_1_017", "f1_72_04_02_m1_f1j_u5_2_1_018": "추가 변형 f1_72_04_02_m1_f1j_u5_2_1_018", "f1_72_04_02_m1_f1j_u5_2_1_020": "추가 변형 f1_72_04_02_m1_f1j_u5_2_1_020", "f1_72_04_02_m1_f1j_u5_2_2_010": "추가 변형 f1_72_04_02_m1_f1j_u5_2_2_010", "f1_72_04_02_m1_f1j_u5_2_2_011": "추가 변형 f1_72_04_02_m1_f1j_u5_2_2_011", "f1_72_04_02_m1_f1j_u5_2_2_012": "추가 변형 f1_72_04_02_m1_f1j_u5_2_2_012", "f1_72_04_02_m1_f1j_u5_2_2_013": "추가 변형 f1_72_04_02_m1_f1j_u5_2_2_013", "f1_72_04_02_m1_f1j_u5_2_2_014": "추가 변형 f1_72_04_02_m1_f1j_u5_2_2_014", "f1_72_04_02_m1_f1j_u5_2_2_015": "추가 변형 f1_72_04_02_m1_f1j_u5_2_2_015", "f1_72_04_02_m1_f1j_u5_2_2_016": "추가 변형 f1_72_04_02_m1_f1j_u5_2_2_016", "f1_72_04_02_m1_f1j_u5_2_2_017": "추가 변형 f1_72_04_02_m1_f1j_u5_2_2_017", "f1_72_04_02_m1_f1j_u5_2_2_018": "추가 변형 f1_72_04_02_m1_f1j_u5_2_2_018", "f1_72_04_02_m1_f1j_u5_2_2_019": "추가 변형 f1_72_04_02_m1_f1j_u5_2_2_019", "f1_72_04_02_m1_f1j_u5_2_2_020": "추가 변형 f1_72_04_02_m1_f1j_u5_2_2_020"};
const __F1_IDS=["f1_72_04_02_m1_f11a_u5_2_1_012", "f1_72_04_02_m1_f11a_u5_2_1_013", "f1_72_04_02_m1_f11a_u5_2_1_015", "f1_72_04_02_m1_f11a_u5_2_1_016", "f1_72_04_02_m1_f11a_u5_2_1_017", "f1_72_04_02_m1_f11a_u5_2_1_018", "f1_72_04_02_m1_f11a_u5_2_1_019", "f1_72_04_02_m1_f11a_u5_2_1_020", "f1_72_04_02_m1_f11a_u5_2_2_012", "f1_72_04_02_m1_f11a_u5_2_2_013", "f1_72_04_02_m1_f11a_u5_2_2_014", "f1_72_04_02_m1_f11a_u5_2_2_015", "f1_72_04_02_m1_f11a_u5_2_2_016", "f1_72_04_02_m1_f11a_u5_2_2_017", "f1_72_04_02_m1_f11a_u5_2_2_020", "f1_72_04_02_m1_f11a_u5_2_3_009", "f1_72_04_02_m1_f11a_u5_2_3_011", "f1_72_04_02_m1_f11a_u5_2_3_014", "f1_72_04_02_m1_f11a_u5_2_3_015", "f1_72_04_02_m1_f1b_u5_2_1_012", "f1_72_04_02_m1_f1b_u5_2_1_013", "f1_72_04_02_m1_f1b_u5_2_1_014", "f1_72_04_02_m1_f1b_u5_2_1_015", "f1_72_04_02_m1_f1b_u5_2_1_017", "f1_72_04_02_m1_f1b_u5_2_1_018", "f1_72_04_02_m1_f1b_u5_2_1_019", "f1_72_04_02_m1_f1b_u5_2_1_020", "f1_72_04_02_m1_f1b_u5_2_2_011", "f1_72_04_02_m1_f1b_u5_2_2_012", "f1_72_04_02_m1_f1b_u5_2_2_013", "f1_72_04_02_m1_f1b_u5_2_2_014", "f1_72_04_02_m1_f1b_u5_2_2_015", "f1_72_04_02_m1_f1b_u5_2_2_016", "f1_72_04_02_m1_f1b_u5_2_2_017", "f1_72_04_02_m1_f1b_u5_2_2_019", "f1_72_04_02_m1_f1b_u5_2_3_010", "f1_72_04_02_m1_f1b_u5_2_3_013", "f1_72_04_02_m1_f1b_u5_2_3_014", "f1_72_04_02_m1_f1b_u5_2_3_016", "f1_72_04_02_m1_f1b_u5_2_3_018", "f1_72_04_02_m1_f1b_u5_2_3_019", "f1_72_04_02_m1_f1b_u5_2_3_020", "f1_72_04_02_m1_f1c_u7_1_1_009", "f1_72_04_02_m1_f1c_u7_1_1_010", "f1_72_04_02_m1_f1c_u7_1_1_011", "f1_72_04_02_m1_f1c_u7_1_1_012", "f1_72_04_02_m1_f1c_u7_1_1_013", "f1_72_04_02_m1_f1c_u7_1_1_015", "f1_72_04_02_m1_f1c_u7_1_1_016", "f1_72_04_02_m1_f1c_u7_1_1_017", "f1_72_04_02_m1_f1c_u7_1_1_020", "f1_72_04_02_m1_f1c_u7_1_2_006", "f1_72_04_02_m1_f1c_u7_1_2_007", "f1_72_04_02_m1_f1c_u7_1_2_008", "f1_72_04_02_m1_f1c_u7_1_2_009", "f1_72_04_02_m1_f1c_u7_1_2_011", "f1_72_04_02_m1_f1c_u7_1_2_012", "f1_72_04_02_m1_f1c_u7_1_2_013", "f1_72_04_02_m1_f1c_u7_1_2_014", "f1_72_04_02_m1_f1c_u7_1_2_015", "f1_72_04_02_m1_f1c_u7_1_2_020", "f1_72_04_02_m1_f1c_u7_1_3_002", "f1_72_04_02_m1_f1c_u7_1_3_003", "f1_72_04_02_m1_f1c_u7_1_3_004", "f1_72_04_02_m1_f1c_u7_1_3_005", "f1_72_04_02_m1_f1c_u7_1_3_006", "f1_72_04_02_m1_f1c_u7_1_3_014", "f1_72_04_02_m1_f1c_u7_1_3_016", "f1_72_04_02_m1_f1c_u7_1_3_019", "f1_72_04_02_m1_f1d_u5_2_1_009", "f1_72_04_02_m1_f1d_u5_2_1_010", "f1_72_04_02_m1_f1d_u5_2_1_011", "f1_72_04_02_m1_f1d_u5_2_1_012", "f1_72_04_02_m1_f1d_u5_2_1_014", "f1_72_04_02_m1_f1d_u5_2_1_015", "f1_72_04_02_m1_f1d_u5_2_1_016", "f1_72_04_02_m1_f1d_u5_2_1_018", "f1_72_04_02_m1_f1d_u5_2_1_019", "f1_72_04_02_m1_f1d_u5_2_2_011", "f1_72_04_02_m1_f1d_u5_2_3_006", "f1_72_04_02_m1_f1d_u5_2_3_009", "f1_72_04_02_m1_f1d_u5_2_3_010", "f1_72_04_02_m1_f1d_u5_2_3_013", "f1_72_04_02_m1_f1d_u5_2_3_014", "f1_72_04_02_m1_f1d_u5_2_3_015", "f1_72_04_02_m1_f1d_u5_2_3_017", "f1_72_04_02_m1_f1d_u5_2_3_018", "f1_72_04_02_m1_f1d_u5_2_3_019", "f1_72_04_02_m1_f1e_u5_2_1_009", "f1_72_04_02_m1_f1e_u5_2_1_010", "f1_72_04_02_m1_f1e_u5_2_1_015", "f1_72_04_02_m1_f1e_u5_2_1_019", "f1_72_04_02_m1_f1e_u5_2_2_012", "f1_72_04_02_m1_f1e_u5_2_2_013", "f1_72_04_02_m1_f1e_u5_2_2_014", "f1_72_04_02_m1_f1e_u5_2_2_017", "f1_72_04_02_m1_f1e_u5_2_2_018", "f1_72_04_02_m1_f1e_u5_2_3_008", "f1_72_04_02_m1_f1e_u5_2_3_014", "f1_72_04_02_m1_f1e_u5_2_3_019", "f1_72_04_02_m1_f1e_u5_2_3_020", "f1_72_04_02_m1_f1f_u5_2_1_006", "f1_72_04_02_m1_f1f_u5_2_1_009", "f1_72_04_02_m1_f1f_u5_2_1_010", "f1_72_04_02_m1_f1f_u5_2_1_012", "f1_72_04_02_m1_f1f_u5_2_1_013", "f1_72_04_02_m1_f1f_u5_2_1_014", "f1_72_04_02_m1_f1f_u5_2_1_015", "f1_72_04_02_m1_f1f_u5_2_1_016", "f1_72_04_02_m1_f1f_u5_2_1_018", "f1_72_04_02_m1_f1f_u5_2_2_009", "f1_72_04_02_m1_f1f_u5_2_2_010", "f1_72_04_02_m1_f1f_u5_2_2_011", "f1_72_04_02_m1_f1f_u5_2_2_012", "f1_72_04_02_m1_f1f_u5_2_2_014", "f1_72_04_02_m1_f1f_u5_2_2_015", "f1_72_04_02_m1_f1f_u5_2_2_016", "f1_72_04_02_m1_f1f_u5_2_2_017", "f1_72_04_02_m1_f1f_u5_2_2_018", "f1_72_04_02_m1_f1f_u5_2_3_006", "f1_72_04_02_m1_f1f_u5_2_3_008", "f1_72_04_02_m1_f1f_u5_2_3_009", "f1_72_04_02_m1_f1f_u5_2_3_010", "f1_72_04_02_m1_f1f_u5_2_3_012", "f1_72_04_02_m1_f1g_u6_1_1_010", "f1_72_04_02_m1_f1g_u6_1_1_015", "f1_72_04_02_m1_f1g_u6_1_2_013", "f1_72_04_02_m1_f1g_u6_1_2_014", "f1_72_04_02_m1_f1g_u6_1_2_017", "f1_72_04_02_m1_f1g_u6_1_2_018", "f1_72_04_02_m1_f1g_u6_1_3_008", "f1_72_04_02_m1_f1g_u6_1_3_009", "f1_72_04_02_m1_f1g_u6_1_3_010", "f1_72_04_02_m1_f1g_u6_1_3_013", "f1_72_04_02_m1_f1g_u6_1_3_014", "f1_72_04_02_m1_f1g_u6_1_3_015", "f1_72_04_02_m1_f1g_u6_1_3_016", "f1_72_04_02_m1_f1g_u6_1_3_017", "f1_72_04_02_m1_f1g_u6_1_3_018", "f1_72_04_02_m1_f1g_u6_1_3_020", "f1_72_04_02_m1_f1h_u5_2_1_009", "f1_72_04_02_m1_f1h_u5_2_1_011", "f1_72_04_02_m1_f1h_u5_2_1_012", "f1_72_04_02_m1_f1h_u5_2_1_013", "f1_72_04_02_m1_f1h_u5_2_1_015", "f1_72_04_02_m1_f1h_u5_2_1_016", "f1_72_04_02_m1_f1h_u5_2_1_017", "f1_72_04_02_m1_f1h_u5_2_1_019", "f1_72_04_02_m1_f1h_u5_2_1_020", "f1_72_04_02_m1_f1h_u5_2_2_008", "f1_72_04_02_m1_f1h_u5_2_2_011", "f1_72_04_02_m1_f1h_u5_2_2_012", "f1_72_04_02_m1_f1h_u5_2_2_013", "f1_72_04_02_m1_f1h_u5_2_2_014", "f1_72_04_02_m1_f1h_u5_2_2_015", "f1_72_04_02_m1_f1h_u5_2_2_016", "f1_72_04_02_m1_f1h_u5_2_2_017", "f1_72_04_02_m1_f1h_u5_2_2_018", "f1_72_04_02_m1_f1h_u5_2_2_020", "f1_72_04_02_m1_f1h_u5_2_3_009", "f1_72_04_02_m1_f1h_u5_2_3_011", "f1_72_04_02_m1_f1h_u5_2_3_012", "f1_72_04_02_m1_f1h_u5_2_3_013", "f1_72_04_02_m1_f1h_u5_2_3_014", "f1_72_04_02_m1_f1h_u5_2_3_016", "f1_72_04_02_m1_f1h_u5_2_3_017", "f1_72_04_02_m1_f1h_u5_2_3_018", "f1_72_04_02_m1_f1h_u5_2_3_019", "f1_72_04_02_m1_f1i_u7_1_1_010", "f1_72_04_02_m1_f1i_u7_1_1_013", "f1_72_04_02_m1_f1i_u7_1_1_014", "f1_72_04_02_m1_f1i_u7_1_1_015", "f1_72_04_02_m1_f1i_u7_1_1_017", "f1_72_04_02_m1_f1i_u7_1_1_018", "f1_72_04_02_m1_f1i_u7_1_1_019", "f1_72_04_02_m1_f1i_u7_1_2_009", "f1_72_04_02_m1_f1i_u7_1_2_012", "f1_72_04_02_m1_f1i_u7_1_2_013", "f1_72_04_02_m1_f1i_u7_1_2_014", "f1_72_04_02_m1_f1i_u7_1_2_015", "f1_72_04_02_m1_f1i_u7_1_2_016", "f1_72_04_02_m1_f1i_u7_1_2_018", "f1_72_04_02_m1_f1i_u7_1_3_009", "f1_72_04_02_m1_f1i_u7_1_3_010", "f1_72_04_02_m1_f1i_u7_1_3_011", "f1_72_04_02_m1_f1i_u7_1_3_012", "f1_72_04_02_m1_f1i_u7_1_3_013", "f1_72_04_02_m1_f1i_u7_1_3_014", "f1_72_04_02_m1_f1i_u7_1_3_015", "f1_72_04_02_m1_f1i_u7_1_3_016", "f1_72_04_02_m1_f1i_u7_1_3_018", "f1_72_04_02_m1_f1i_u7_1_3_020", "f1_72_04_02_m1_f1j_u5_2_1_010", "f1_72_04_02_m1_f1j_u5_2_1_011", "f1_72_04_02_m1_f1j_u5_2_1_012", "f1_72_04_02_m1_f1j_u5_2_1_013", "f1_72_04_02_m1_f1j_u5_2_1_014", "f1_72_04_02_m1_f1j_u5_2_1_017", "f1_72_04_02_m1_f1j_u5_2_1_018", "f1_72_04_02_m1_f1j_u5_2_1_020", "f1_72_04_02_m1_f1j_u5_2_2_010", "f1_72_04_02_m1_f1j_u5_2_2_011", "f1_72_04_02_m1_f1j_u5_2_2_012", "f1_72_04_02_m1_f1j_u5_2_2_013", "f1_72_04_02_m1_f1j_u5_2_2_014", "f1_72_04_02_m1_f1j_u5_2_2_015", "f1_72_04_02_m1_f1j_u5_2_2_016", "f1_72_04_02_m1_f1j_u5_2_2_017", "f1_72_04_02_m1_f1j_u5_2_2_018", "f1_72_04_02_m1_f1j_u5_2_2_019", "f1_72_04_02_m1_f1j_u5_2_2_020"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m1_solidvol",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();

})(R,H);
})(REGISTER,H);

/* TASK_F9_ATTACH_BEGIN */
(()=>{const P="middle_code_e1fd14ff234a21d25500",A=window.TASK_CODE_PARTS&&window.TASK_CODE_PARTS[P];if(!A)throw Error('middle shared code not loaded: '+P);try{new Function('REGISTER',A.join(''))(REGISTER);}finally{delete window.TASK_CODE_PARTS[P];}})();
/* TASK_F9_ATTACH_END */

// ==BLOCK B-start==
// dynamic class adapter
(function(REGISTER){
  const __source=(window.__FB_HELPERS||Object.create(null))["2a52f6f5cc7a3a264f12f01fc0f534f9e66e203301f1476ca9c6cd48728b68b8"];if(typeof __source!=="string")throw Error("shared helper missing");
  const __entries = {"fb_2891":"return (function() {\n                         \nconst _p_res = (function() {\nconst w = randInt(5, 8), d = randInt(4, 7), h1 = randInt(3, 6);\n      const sa1 = 2 * (w * d + w * h1 + d * h1);\n      const k = pick([1, 2]);\n      const a = 3 * k, b = 4 * k, c = 5 * k, h2 = randInt(4, 8);\n      const sa2 = a * b + (a + b + c) * h2;\n      const ans = sa1 + sa2;\n      const s1 = svgRectPrism(`${w} cm`, `${d} cm`, `${h1} cm`, {W:175, H:150, bw:66, bd:32, bh:54, cx:40, cy:120});\n      const s2 = svgTriPrism(`${a} cm`, `${b} cm`, `${c} cm`, `${h2} cm`, {W:175, H:150});\n      const fig = svgPanelRow([s1, s2], ['', ''], {cellW:185, cellH:160});\n      return {\n        stem: `다음 그림에서 두 기둥의 겉넓이의 합을 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `직사각기둥의 겉넓이는 $2(${w}\\\\times${d}+${w}\\\\times${h1}+${d}\\\\times${h1})=${sa1}\\\\,\\\\mathrm{cm}^2$이다.\\n삼각기둥의 겉넓이는 $2\\\\times\\\\dfrac{1}{2}\\\\times${a}\\\\times${b}+(${a}+${b}+${c})\\\\times${h2}=${sa2}\\\\,\\\\mathrm{cm}^2$이므로 합은 $${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2892":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = randInt(2, 5), h1 = randInt(4, 9);\n      const r2 = randInt(3, 6), h2 = randInt(4, 8);\n      const a = 2 * r1 * r1 + 2 * r1 * h1;\n      const b = 2 * r2 * r2 + 2 * r2 * h2;\n      const ans = a + b;\n      const s1 = svgCylinder(`${r1} cm`, `${h1} cm`, {W:165, H:150, rx:36, ry:11});\n      const s2 = svgCylinder(`${r2} cm`, `${h2} cm`, {W:165, H:150, rx:40, ry:12});\n      const fig = svgPanelRow([s1, s2], ['(가)', '(나)'], {cellW:175, cellH:165});\n      return {\n        stem: `다음 그림에서 왼쪽 원기둥의 겉넓이를 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$, 오른쪽 원기둥의 겉넓이를 $b\\\\pi\\\\,\\\\mathrm{cm}^{2}$라 할 때, $a+b$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `$a=2\\\\times${r1}^2+2\\\\times${r1}\\\\times${h1}=${a}$, $b=2\\\\times${r2}^2+2\\\\times${r2}\\\\times${h2}=${b}$이다.\\n따라서 $a+b=${a}+${b}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2893":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = randInt(7, 11), b = randInt(2, a - 3), h = randInt(5, 10);\n      const ans = (a * a - b * b) * h;\n      const fig = svgRectPrism(`${a} cm`, `${a} cm`, `${h} cm`, {hole:'square', hwLbl:`${b} cm`});\n      return {\n        stem: `다음 그림에서 정사각기둥 안에 정사각기둥 모양의 구멍을 뚫었을 때, 남은 입체도형의 부피를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `남은 밑면의 넓이는 $${a}^2-${b}^2=${a*a-b*b}\\\\,\\\\mathrm{cm}^2$이고 높이는 $${h}\\\\,\\\\mathrm{cm}$이다.\\n따라서 부피는 $${a*a-b*b}\\\\times${h}=${ans}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2894":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 7), l = randInt(r + 2, 14);\n      const a = r * r + r * l;\n      const fig = svgCone(`${r} cm`, '', `${l} cm`);\n      return {\n        stem: `다음 그림에서 원뿔의 겉넓이를 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$라 할 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `원뿔의 겉넓이는 $\\\\pi\\\\times${r}^2+\\\\pi\\\\times${r}\\\\times${l}=${r*r}\\\\pi+${r*l}\\\\pi=${a}\\\\pi\\\\,\\\\mathrm{cm}^2$이다.\\n따라서 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2895":"return (function() {\n                         \nconst _p_res = (function() {\nconst b1 = randInt(2, 5), b2 = randInt(b1 + 2, 10), s = randInt(4, 9);\n      const ans = b1 * b1 + b2 * b2 + 4 * ((b1 + b2) * s) / 2;\n      const fig = svgNGonFrustum(4, {topLbl:`${b1} cm`, botLbl:`${b2} cm`, slantLbl:`${s} cm`});\n      return {\n        stem: `다음 그림에서 두 밑면이 정사각형이고 옆면이 모두 합동인 사각뿔대의 겉넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `두 밑면의 넓이 합은 $${b1}^2+${b2}^2=${b1*b1+b2*b2}\\\\,\\\\mathrm{cm}^2$, 옆면 $4$개의 넓이 합은 $4\\\\times\\\\dfrac{(${b1}+${b2})\\\\times${s}}{2}=${2*(b1+b2)*s}\\\\,\\\\mathrm{cm}^2$이다.\\n따라서 겉넓이는 $${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2896":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([3, 6, 9]), h = randInt(5, 14);\n      const vol = (a * a * h) / 3;\n      const fig = svgNGonPyramid(4, {baseLbl:`${a} cm`, hLbl:'h cm'});\n      return {\n        stem: `다음 그림에서 밑면의 한 변의 길이가 $${a}\\\\,\\\\mathrm{cm}$인 정사각뿔의 부피가 $${vol}\\\\,\\\\mathrm{cm}^{3}$일 때, 이 정사각뿔의 높이를 구하시오.`,\n        figure: fig,\n        answer: String(h),\n        solution: `$\\\\dfrac{1}{3}\\\\times${a}^2\\\\times h=${vol}$이므로 $${a*a/3}h=${vol}$, $h=${h}\\\\,\\\\mathrm{cm}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2897":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 6, 9]);\n      const a = 3 * r * r;\n      const b = (2 * Math.pow(r, 3)) / 3;\n      const ans = a + b;\n      const fig = svgSphere(`${r} cm`, {hemi:true});\n      return {\n        stem: `다음 그림에서 반지름의 길이가 $${r}\\\\,\\\\mathrm{cm}$인 반구의 겉넓이를 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$, 부피를 $b\\\\pi\\\\,\\\\mathrm{cm}^{3}$라 할 때, $a+b$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `반구의 겉넓이는 $3\\\\pi\\\\times${r}^2=${a}\\\\pi$, 부피는 $\\\\dfrac{2}{3}\\\\pi\\\\times${r}^3=${b}\\\\pi$이다.\\n따라서 $a+b=${a}+${b}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2898":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 6]);\n      const h = 4 * r;\n      const vCyl = r * r * h;\n      const vSph = (8 * Math.pow(r, 3)) / 3;\n      const a = vCyl - vSph;\n      const fig = svgCylinder(`${r} cm`, `${h} cm`, {spheres:2, W:170, H:170});\n      return {\n        stem: `다음 그림에서 원기둥 모양의 보관함에 반지름의 길이가 $${r}\\\\,\\\\mathrm{cm}$인 구형 장식 두 개가 꼭 맞게 들어 있다. 보관함에서 비어 있는 부분의 부피를 $a\\\\pi\\\\,\\\\mathrm{cm}^{3}$라 할 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `원기둥의 부피는 $\\\\pi\\\\times${r}^2\\\\times${h}=${vCyl}\\\\pi$, 구 $2$개의 부피는 $2\\\\times\\\\dfrac{4}{3}\\\\pi\\\\times${r}^3=${vSph}\\\\pi$이다.\\n따라서 빈 부분의 부피는 $${vCyl}\\\\pi-${vSph}\\\\pi=${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2899":"return (function() {\n                         \nconst _p_res = (function() {\nconst a1 = 6, b1 = 8, c1 = 10, h1 = randInt(5, 9);\n      const a2 = 3, b2 = 4, c2 = 5, h2 = randInt(4, 8);\n      const sa1 = a1 * b1 + (a1 + b1 + c1) * h1;\n      const sa2 = a2 * b2 + (a2 + b2 + c2) * h2;\n      const ans = sa1 + sa2;\n      const s1 = svgTriPrism(`${a1}`, `${b1}`, `${c1}`, `${h1}`, {W:175, H:150});\n      const s2 = svgTriPrism(`${a2}`, `${b2}`, `${c2}`, `${h2}`, {W:175, H:150});\n      const fig = svgPanelRow([s1, s2], ['', ''], {cellW:185, cellH:160});\n      return {\n        stem: `다음 그림에서 길이의 단위가 $\\\\mathrm{cm}$일 때, 두 기둥의 겉넓이의 합을 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `첫째 기둥의 겉넓이는 $${a1}\\\\times${b1}+(${a1}+${b1}+${c1})\\\\times${h1}=${sa1}$, 둘째 기둥은 $${a2}\\\\times${b2}+(${a2}+${b2}+${c2})\\\\times${h2}=${sa2}$이다.\\n따라서 합은 $${sa1}+${sa2}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2900":"return (function() {\n                         \nconst _p_res = (function() {\nconst rIn = randInt(2, 4), rOut = randInt(rIn + 2, 7), h = randInt(4, 8);\n      const sa = 2 * (rOut * rOut - rIn * rIn) + 2 * (rOut + rIn) * h;\n      const fig = svgCylinder(`${rOut} cm`, `${h} cm`, {rIn:`${rIn} cm`});\n      const mc = piChoices(sa, [-24, -12, 16, 36], '\\\\mathrm{cm}^{2}');\n      return {\n        stem: `다음 그림에서 관의 바깥 반지름은 $${rOut}\\\\,\\\\mathrm{cm}$, 안쪽 반지름은 $${rIn}\\\\,\\\\mathrm{cm}$이다. 이 입체도형의 겉넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `바깥과 안쪽 옆넓이의 합은 $2\\\\pi(${rOut}+${rIn})\\\\times${h}=${2*(rOut+rIn)*h}\\\\pi$, 양 끝 고리 두 개의 넓이는 $2\\\\pi(${rOut}^2-${rIn}^2)=${2*(rOut*rOut-rIn*rIn)}\\\\pi$이다.\\n따라서 겉넓이는 $${sa}\\\\pi\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2901":"return (function() {\n                         \nconst _p_res = (function() {\nconst deg = pick([60, 90, 120, 180]);\n      const r = pick([3, 4, 6]), h = randInt(4, 9);\n      const vol = (r * r * h * deg) / 360;\n      if (!Number.isInteger(vol)) return null;\n      const fig = svgCylinder(`${r} cm`, `${h} cm`, {sectorDeg: deg});\n      const mc = piChoices(vol, [-vol/2, vol, vol*2, vol+10].map(x=>x-vol), '\\\\mathrm{cm}^{3}');\n      return {\n        stem: `다음 그림에서 밑면이 부채꼴인 기둥의 부피를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `밑면 부채꼴의 넓이는 $\\\\pi\\\\times${r}^2\\\\times\\\\dfrac{${deg}}{360}$이므로 부피는 $\\\\pi\\\\times${r}^2\\\\times\\\\dfrac{${deg}}{360}\\\\times${h}=${vol}\\\\pi\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2902":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([4, 6, 8, 9]), b = randInt(4, 8), h = randInt(5, 10);\n      const vol = (a * b * h) / 2;\n      const fig = svgTriPrism(`${a} cm`, `x cm`, '', `${h} cm`);\n      return {\n        stem: `다음 그림에서 삼각기둥의 부피가 $${vol}\\\\,\\\\mathrm{cm}^{3}$일 때, $x$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(b),\n        solution: `$\\\\left(\\\\dfrac{1}{2}\\\\times${a}\\\\times x\\\\right)\\\\times${h}=${vol}$이므로 $${a*h/2}x=${vol}$, $x=${b}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2903":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = randInt(2, 4), r2 = randInt(r1 + 2, 7), l = randInt(4, 8);\n      const sa = r1 * r1 + r2 * r2 + (r1 + r2) * l;\n      const fig = svgConeFrustum(`${r1} cm`, `${r2} cm`, '', `${l} cm`);\n      const mc = piChoices(sa, [-20, -10, 10, 20], '\\\\mathrm{cm}^{2}');\n      return {\n        stem: `다음 그림에서 원뿔대의 겉넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `두 밑면의 넓이 합은 $\\\\pi(${r1}^2+${r2}^2)=${r1*r1+r2*r2}\\\\pi$, 옆넓이는 $\\\\pi(${r1}+${r2})\\\\times${l}=${(r1+r2)*l}\\\\pi$이다.\\n따라서 겉넓이는 $${sa}\\\\pi\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2904":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = pick([2, 3, 4]), r2 = r1 * 2;\n      const h1 = pick([4, 8, 12]);\n      const h2 = (3 * r1 * r1 * h1) / (r2 * r2);\n      const s1 = svgCylinder(`${r1} cm`, `${h1} cm`, {W:155, H:150, rx:32, ry:10});\n      const s2 = svgCone(`${r2} cm`, `h cm`, '', {W:165, H:150});\n      const fig = svgPanelRow([s1, s2], ['원기둥', '원뿔'], {cellW:170, cellH:165});\n      return {\n        stem: `다음 그림에서 원기둥과 원뿔의 부피가 같고 원뿔의 밑면 반지름이 $${r2}\\\\,\\\\mathrm{cm}$일 때, 원뿔의 높이 $h$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(h2),\n        solution: `두 부피가 같으므로 $\\\\pi\\\\times${r1}^2\\\\times${h1}=\\\\dfrac{1}{3}\\\\pi\\\\times${r2}^2\\\\times h$이다.\\n따라서 $${r1*r1*h1}=\\\\dfrac{${r2*r2}}{3}h$이므로 $h=${h2}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2905":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 6]), h = randInt(4, 9);\n      const vHemi = (2 * Math.pow(r, 3)) / 3;\n      const vCone = (r * r * h) / 3;\n      const ans = vHemi + vCone;\n      const fig = svgComposite('hemi_cone', {rLbl:`${r} cm`, hLbl:`${h} cm`});\n      const mc = piChoices(ans, [-vCone, -6, 12, 18], '\\\\mathrm{cm}^{3}');\n      return {\n        stem: `다음 그림에서 반구와 원뿔을 밑면끼리 붙였을 때, 이 입체도형의 부피를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `반구의 부피는 $\\\\dfrac{2}{3}\\\\pi\\\\times${r}^3=${vHemi}\\\\pi$, 원뿔의 부피는 $\\\\dfrac{1}{3}\\\\pi\\\\times${r}^2\\\\times${h}=${vCone}\\\\pi$이다.\\n따라서 합은 $${vHemi}\\\\pi+${vCone}\\\\pi=${ans}\\\\pi\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2906":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 7), h = randInt(5, 11);\n      const ans = 2 * r * h;\n      const fig = svgCylinder(`${r} cm`, `${h} cm`);\n      return {\n        stem: `다음 그림에서 원기둥을 회전축을 포함하는 평면으로 자를 때 생기는 단면의 넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `회전축을 포함하는 단면은 가로가 지름 $${2*r}\\\\,\\\\mathrm{cm}$, 세로가 $${h}\\\\,\\\\mathrm{cm}$인 직사각형이다.\\n따라서 넓이는 $${2*r}\\\\times${h}=${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2907":"return (function() {\n                         \nconst _p_res = (function() {\nconst top = pick([3, 4, 5]), bot = top + pick([3, 4]), hB = 4, side = 5;\n                                                                                                            \n      const s1 = bot - top === 3 ? 4 : 5;\n      const s2 = 5;\n      const areaB = ((top + bot) * hB) / 2;\n      const perim = top + bot + s1 + s2;\n      const len = randInt(5, 10);\n      const ans = 2 * areaB + perim * len;\n      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, `${s1} cm`, `${s2} cm`);\n      return {\n        stem: `다음 그림에서 밑면이 사다리꼴인 사각기둥의 겉넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `사다리꼴 밑면의 넓이는 $\\\\dfrac{(${top}+${bot})\\\\times${hB}}{2}=${areaB}$, 둘레는 $${top}+${bot}+${s1}+${s2}=${perim}$이다.\\n따라서 겉넓이는 $2\\\\times${areaB}+${perim}\\\\times${len}=${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2908":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = pick([4, 6, 8]), r2 = r1 / 2;\n      const h1 = randInt(2, 5), h2 = h1 * 4;\n      const s1 = svgCylinder(`${r1} cm`, `h cm`, {W:170, H:150, rx:44, ry:12});\n      const s2 = svgCylinder(`${r2} cm`, `${h2} cm`, {W:150, H:150, rx:30, ry:10});\n      const fig = svgPanelRow([s1, s2], ['A', 'B'], {cellW:175, cellH:165});\n      return {\n        stem: `다음 그림에서 원기둥 $A$와 $B$의 부피가 같을 때, $h$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(h1),\n        solution: `$\\\\pi\\\\times${r1}^2\\\\times h=\\\\pi\\\\times${r2}^2\\\\times${h2}$이므로 $${r1*r1}h=${r2*r2*h2}$에서 $h=${h1}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2909":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = randInt(4, 8), x = randInt(5, 11);\n      const sa = a * a + 2 * a * x;\n      const fig = svgNGonPyramid(4, {baseLbl:`${a} cm`, slantLbl:`x cm`});\n      return {\n        stem: `다음 그림에서 밑면이 한 변의 길이가 $${a}\\\\,\\\\mathrm{cm}$인 정사각형이고 네 옆면의 높이가 모두 $x\\\\,\\\\mathrm{cm}$인 사각뿔의 겉넓이가 $${sa}\\\\,\\\\mathrm{cm}^{2}$일 때, $x$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(x),\n        solution: `밑면의 넓이는 $${a}^2=${a*a}$, 네 옆면의 넓이 합은 $4\\\\times\\\\dfrac{${a}x}{2}=${2*a}x$이다.\\n$${a*a}+${2*a}x=${sa}$이므로 $x=${x}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2910":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([1, 2]);\n      const a = 3 * k, b = 4 * k, c = 5 * k, h = randInt(5, 10);\n      const ans = a * b + (a + b + c) * h;\n      const fig = svgTriPrism(`${a} cm`, `${b} cm`, `${c} cm`, `${h} cm`);\n      return {\n        stem: `다음 그림에서 삼각기둥의 겉넓이가 몇 $\\\\mathrm{cm}^{2}$인지 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `두 밑면의 넓이 합은 $${a}\\\\times${b}=${a*b}$, 옆넓이는 $(${a}+${b}+${c})\\\\times${h}=${(a+b+c)*h}$이다.\\n따라서 겉넓이는 $${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2911":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(2, 5), h = randInt(4, 9);\n      const sa = 2 * r * r + 2 * r * h;\n      const fig = svgRev2D('rect', {wLbl:`${r} cm`, hLbl:`${h} cm`});\n      const mc = piChoices(sa, [-18, -12, 12, 24], '\\\\mathrm{cm}^{2}');\n      return {\n        stem: `다음 그림에서 직사각형을 직선 $l$을 축으로 하여 $1$회전 시킬 때 생기는 회전체의 겉넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `반지름 $${r}\\\\,\\\\mathrm{cm}$, 높이 $${h}\\\\,\\\\mathrm{cm}$인 원기둥이 생기므로 겉넓이는 $2\\\\pi\\\\times${r}^2+2\\\\pi\\\\times${r}\\\\times${h}=${sa}\\\\pi\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2912":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(2, 6), h = randInt(4, 10);\n      const vol = r * r * h;\n      const fig = svgCylinder(`${r} cm`, `${h} cm`);\n      const mc = piChoices(vol, [-12, -6, 12, 24], '\\\\mathrm{cm}^{3}');\n      return {\n        stem: `다음 그림에서 원기둥의 부피를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `원기둥의 부피는 $\\\\pi\\\\times${r}^2\\\\times${h}=${vol}\\\\pi\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2914":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = randInt(4, 8), s = randInt(5, 11);\n      const ans = a * a + 2 * a * s;\n      const fig = svgNGonPyramid(4, {baseLbl:`${a} cm`, slantLbl:`${s} cm`});\n      return {\n        stem: `다음 그림에서 사각뿔의 밑면은 정사각형이고 네 옆면의 높이는 모두 같다. 이 사각뿔의 겉넓이가 몇 $\\\\mathrm{cm}^{2}$인지 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `밑면의 넓이는 $${a}^2=${a*a}$, 옆면 $4$개의 넓이는 $4\\\\times\\\\dfrac{${a}\\\\times${s}}{2}=${2*a*s}$이다.\\n따라서 겉넓이는 $${a*a}+${2*a*s}=${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2915":"return (function() {\n                         \nconst _p_res = (function() {\nconst ang = pick([90, 120, 180, 216]);\n      const r = ang === 216 ? 9 : randInt(3, 6);\n      const l = (r * 360) / ang;\n      if (!Number.isInteger(l)) return null;\n      const a = r * l + r * r;\n      const fig = svgSolidNet('cone', {lLbl:`${l} cm`, angLbl:`${ang}°`});\n      return {\n        stem: `다음 그림에서 전개도로 만든 원뿔의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `밑면의 반지름은 $r=${l}\\\\times\\\\dfrac{${ang}}{360}=${r}\\\\,\\\\mathrm{cm}$이다.\\n겉넓이는 $\\\\pi\\\\times${r}\\\\times${l}+\\\\pi\\\\times${r}^2=${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2916":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([4, 6, 8]), b = pick([3, 4, 6]), h = pick([6, 9, 12]);\n      const ans = (a * b * h) / 6;\n      const fig = svgTriPyramid(`${a} cm`, `${b} cm`, `${h} cm`);\n      return {\n        stem: `다음 그림에서 삼각뿔의 부피가 몇 $\\\\mathrm{cm}^{3}$인지 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `밑면의 넓이는 $\\\\dfrac{1}{2}\\\\times${a}\\\\times${b}=${a*b/2}\\\\,\\\\mathrm{cm}^2$이므로 부피는 $\\\\dfrac{1}{3}\\\\times${a*b/2}\\\\times${h}=${ans}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2917":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 9);\n      const a = 4 * r * r;\n      const fig = svgSphere(`${r} cm`);\n      return {\n        stem: `다음 그림에서 구의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `구의 겉넓이는 $4\\\\pi\\\\times${r}^2=${a}\\\\pi\\\\,\\\\mathrm{cm}^2$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2918":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = randInt(2, 5), r2 = randInt(r1 + 2, 9), h = randInt(3, 7);\n      const ans = (r1 + r2) * h;\n      const fig = svgRev2D('trap', {topLbl:`${r1} cm`, botLbl:`${r2} cm`, hLbl:`${h} cm`});\n      return {\n        stem: `다음 그림에서 사다리꼴을 직선 $l$을 회전축으로 하여 한 바퀴 회전시킨 입체도형을 $l$을 포함하는 평면으로 자를 때 생기는 단면의 넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `단면은 윗변 $2\\\\times${r1}=${2*r1}\\\\,\\\\mathrm{cm}$, 아랫변 $2\\\\times${r2}=${2*r2}\\\\,\\\\mathrm{cm}$, 높이 $${h}\\\\,\\\\mathrm{cm}$인 사다리꼴이다.\\n넓이는 $\\\\dfrac{(${2*r1}+${2*r2})\\\\times${h}}{2}=${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2919":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 7), h = randInt(4, 10);\n      const a = 2 * r * r + 2 * r * h;\n      const fig = svgCylinder(`${r} cm`, `${h} cm`);\n      return {\n        stem: `다음 그림에서 원기둥의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `원기둥의 겉넓이는 $2\\\\pi\\\\times${r}^2+2\\\\pi\\\\times${r}\\\\times${h}=${a}\\\\pi\\\\,\\\\mathrm{cm}^2$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2920":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 6), h = randInt(5, 11);\n      const a = 2 * r * r + 2 * r * h;\n      const fig = svgSolidNet('cyl', {rLbl:`${r} cm`, hLbl:`${h} cm`});\n      return {\n        stem: `다음 그림에서 전개도로 만든 원기둥의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `반지름이 $${r}\\\\,\\\\mathrm{cm}$, 높이가 $${h}\\\\,\\\\mathrm{cm}$이므로 겉넓이는 $2\\\\pi\\\\times${r}^2+2\\\\pi\\\\times${r}\\\\times${h}=${a}\\\\pi\\\\,\\\\mathrm{cm}^2$이다.\\n따라서 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2921":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([4, 6, 8, 10]), b = randInt(3, 7), h = randInt(5, 11);\n      const ans = (a * b * h) / 2;\n      const fig = svgTriPrism(`${a} cm`, `${b} cm`, '', `${h} cm`);\n      return {\n        stem: `다음 그림에서 삼각기둥의 부피를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `밑면의 넓이는 $\\\\dfrac{1}{2}\\\\times${a}\\\\times${b}=${a*b/2}\\\\,\\\\mathrm{cm}^2$이므로 부피는 $${a*b/2}\\\\times${h}=${ans}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2922":"return (function() {\n                         \nconst _p_res = (function() {\nconst top = randInt(3, 6), bot = randInt(top + 2, 11), hB = pick([4, 6, 8]), len = randInt(4, 9);\n      const ans = ((top + bot) * hB * len) / 2;\n      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, '', '');\n      return {\n        stem: `다음 그림에서 사각기둥의 부피를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `사다리꼴 밑면의 넓이는 $\\\\dfrac{(${top}+${bot})\\\\times${hB}}{2}=${(top+bot)*hB/2}\\\\,\\\\mathrm{cm}^2$이다.\\n따라서 부피는 $${(top+bot)*hB/2}\\\\times${len}=${ans}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2923":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = randInt(4, 8), h = randInt(5, 11);\n      const sa = 2 * a * a + 4 * a * h;\n      const vol = a * a * h;\n      return {\n        stem: `한 변의 길이가 $${a}\\\\,\\\\mathrm{cm}$인 정사각형을 밑면으로 하는 직육면체의 겉넓이가 $${sa}\\\\,\\\\mathrm{cm}^{2}$일 때, 이 직육면체의 부피를 구하시오.`,\n        answer: String(vol),\n        solution: `높이를 $h$라 하면 $2\\\\times${a}^2+4\\\\times${a}h=${sa}$에서 $h=${h}\\\\,\\\\mathrm{cm}$이다.\\n따라서 부피는 $${a}^2\\\\times${h}=${vol}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2924":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 6), l = randInt(r + 3, 12);\n      const a = r * r + r * l;\n      const fig = svgCone(`${r} cm`, '', `${l} cm`);\n      const mc = numChoices(a, [-16, -8, 12, 24]);\n      return {\n        stem: `다음 그림에서 원뿔의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$의 값을 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `원뿔의 겉넓이는 $\\\\pi\\\\times${r}^2+\\\\pi\\\\times${r}\\\\times${l}=${a}\\\\pi\\\\,\\\\mathrm{cm}^2$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2925":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 8);\n      const a = 3 * r * r;\n      const fig = svgSphere(`${r} cm`, {hemi:true});\n      return {\n        stem: `다음 그림에서 반구의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `반구의 겉넓이는 $2\\\\pi\\\\times${r}^2+\\\\pi\\\\times${r}^2=3\\\\pi\\\\times${r}^2=${a}\\\\pi\\\\,\\\\mathrm{cm}^2$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2926":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 8), d = 2 * r;\n      const a = r * r;\n      const fig = svgRev2D('semi', {dLbl:`${d} cm`});\n      return {\n        stem: `다음 그림에서 지름의 길이가 $${d}\\\\,\\\\mathrm{cm}$인 반원을 직선 $l$을 회전축으로 하여 한 바퀴 회전시킨다. 생긴 회전체를 한 평면으로 자를 때, 단면의 넓이의 최댓값이 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$이다. $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `반원을 회전하면 반지름 $${r}\\\\,\\\\mathrm{cm}$인 구가 생기며, 단면의 넓이는 중심을 지날 때 최대이므로 $\\\\pi\\\\times${r}^2=${a}\\\\pi$에서 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2927":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = 5, b = 12, c = 13, h = randInt(5, 10);\n      const sa = a * b + (a + b + c) * h;\n      const fig = svgSolidNet('tri_prism', {aLbl:`${a}`, bLbl:`${b}`, cLbl:`${c}`, hLbl:`${h}`});\n      const mc = mcFrom(sa, [sa-60, sa-30, sa+30, sa+60], x=>`$${x}\\\\,\\\\mathrm{cm}^{2}$`);\n      return {\n        stem: `다음 그림에서 전개도를 접어 만든 삼각기둥의 겉넓이를 고르시오. (단, 단위는 $\\\\mathrm{cm}$)`,\n        figure: fig,\n        ...mc,\n        solution: `두 밑면의 넓이 합은 $${a}\\\\times${b}=${a*b}$, 옆넓이는 $(${a}+${b}+${c})\\\\times${h}=${(a+b+c)*h}$이므로 겉넓이는 $${sa}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2928":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = 5, b = 12, c = 13, h = randInt(10, 18);\n      const sa = a * b + (a + b + c) * h;\n      const fig = svgSolidNet('tri_prism', {aLbl:`${a}`, bLbl:`${b}`, cLbl:`${c}`, hLbl:`${h}`});\n      return {\n        stem: `다음 그림에서 전개도를 접어 만든 삼각기둥의 겉넓이를 구하시오. (단, 단위는 $\\\\mathrm{cm}$)`,\n        figure: fig,\n        answer: String(sa),\n        solution: `두 밑면의 넓이 합은 $${a}\\\\times${b}=${a*b}\\\\,\\\\mathrm{cm}^2$, 옆넓이는 $(${a}+${b}+${c})\\\\times${h}=${(a+b+c)*h}\\\\,\\\\mathrm{cm}^2$이다.\\n따라서 겉넓이는 $${sa}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2929":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = pick([4, 5, 6]), r2 = pick([2, 3]);\n      if (r1 === r2) return null;\n      const k = randInt(2, 4);\n      const h1 = r2 * r2 * k, h2 = r1 * r1 * k;\n      const s1 = svgCylinder(`${r1} cm`, `${h1} cm`, {W:165, H:150, rx:40, ry:11});\n      const s2 = svgCylinder(`${r2} cm`, `h cm`, {W:155, H:150, rx:30, ry:10});\n      const fig = svgPanelRow([s1, s2], ['A', 'B'], {cellW:170, cellH:165});\n      return {\n        stem: `다음 그림에서 두 원기둥 $A$, $B$의 부피가 같다. 원기둥 $B$의 높이를 구하시오.`,\n        figure: fig,\n        answer: String(h2),\n        solution: `$\\\\pi\\\\times${r1}^2\\\\times${h1}=\\\\pi\\\\times${r2}^2\\\\times h$이므로 $h=\\\\dfrac{${r1*r1*h1}}{${r2*r2}}=${h2}\\\\,\\\\mathrm{cm}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2930":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 6), l = randInt(7, 14);\n      const sa = r * r + r * l;\n      const fig = svgCone(`${r} cm`, '', 'l cm');\n      return {\n        stem: `다음 그림에서 밑면의 반지름의 길이가 $${r}\\\\,\\\\mathrm{cm}$인 원뿔의 겉넓이는 $${sa}\\\\pi\\\\,\\\\mathrm{cm}^{2}$이다. 이 원뿔의 모선의 길이를 구하시오.`,\n        figure: fig,\n        answer: String(l),\n        solution: `$\\\\pi\\\\times${r}^2+\\\\pi\\\\times${r}\\\\times l=${sa}\\\\pi$이므로 $${r}l=${sa-r*r}$, $l=${l}\\\\,\\\\mathrm{cm}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2931":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 8);\n      const a = 3 * r * r + r * r;                                                                                  \n      const fig = svgSphere(`${r} cm`, {cut:'1/4'});\n      return {\n        stem: `다음 그림에서 반지름의 길이가 $${r}\\\\,\\\\mathrm{cm}$인 구의 $\\\\dfrac{1}{4}$을 잘라낸 입체도형의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `남은 구면의 넓이는 $\\\\dfrac{3}{4}\\\\times4\\\\pi\\\\times${r}^2=${3*r*r}\\\\pi$, 두 반원 절단면의 넓이 합은 $2\\\\times\\\\dfrac{1}{2}\\\\pi\\\\times${r}^2=${r*r}\\\\pi$이다.\\n따라서 겉넓이는 $${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2932":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 6]), h = randInt(6, 12);\n      const a = (2 * Math.pow(r, 3)) / 3 + r * r * h;\n      const fig = svgComposite('hemi_cyl', {rLbl:`${r} cm`, hLbl:`${h} cm`});\n      return {\n        stem: `다음 그림에서 입체도형의 부피가 $a\\\\pi\\\\,\\\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `반구의 부피는 $\\\\dfrac{2}{3}\\\\pi\\\\times${r}^3=${2*Math.pow(r,3)/3}\\\\pi$, 원기둥의 부피는 $\\\\pi\\\\times${r}^2\\\\times${h}=${r*r*h}\\\\pi$이다.\\n합은 $${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2933":"return (function() {\n                         \nconst _p_res = (function() {\nconst m = randInt(2, 5);\n                                                                                   \n      const w = 3 * m, d = randInt(4, 8), h = 3 * randInt(2, 5);\n      const sa = 2 * (w * d + w * h + d * h);\n      const faceArea = sa / 6;\n      if (!Number.isInteger(faceArea)) return null;\n      const fig = svgRectPrism(`${w} cm`, `${d} cm`, `${h} cm`);\n      return {\n        stem: `다음 그림에서 직육면체와 겉넓이가 같은 정육면체의 한 면의 넓이를 구하시오.`,\n        figure: fig,\n        answer: String(faceArea),\n        solution: `직육면체의 겉넓이는 $2(${w}\\\\times${d}+${w}\\\\times${h}+${d}\\\\times${h})=${sa}\\\\,\\\\mathrm{cm}^2$이다.\\n정육면체의 한 면의 넓이는 $${sa}\\\\div6=${faceArea}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2934":"return (function() {\n                         \nconst _p_res = (function() {\nconst top = randInt(3, 6), bot = top + 6, hB = 4, side = 5, len = randInt(6, 11);\n      const areaB = ((top + bot) * hB) / 2;\n      const perim = top + bot + side * 2;\n      const ans = 2 * areaB + perim * len;\n      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, `${side} cm`, `${side} cm`);\n      return {\n        stem: `다음 그림에서 사각기둥의 겉넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `밑면 사다리꼴의 넓이는 $\\\\dfrac{(${top}+${bot})\\\\times${hB}}{2}=${areaB}$, 둘레는 $${perim}\\\\,\\\\mathrm{cm}$이다.\\n겉넓이는 $2\\\\times${areaB}+${perim}\\\\times${len}=${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2935":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 7), h = randInt(5, 11);\n      const a = 2 * r * r + 2 * r * h;\n      const fig = svgSolidNet('cyl', {rLbl:`${r} cm`, hLbl:`${h} cm`});\n      return {\n        stem: `다음 그림과 같은 전개도로 만들어지는 원기둥의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^2$일 때, $a$를 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `원기둥의 겉넓이는 $2\\\\pi\\\\times${r}^2+2\\\\pi\\\\times${r}\\\\times${h}=${a}\\\\pi\\\\,\\\\mathrm{cm}^2$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2936":"return (function() {\n                         \nconst _p_res = (function() {\nconst top = randInt(3, 6), bot = randInt(top + 2, 10), hB = pick([4, 6]), len = randInt(4, 9);\n      const ans = ((top + bot) * hB * len) / 2;\n      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, '', '');\n      return {\n        stem: `다음 그림과 같은 사각기둥의 부피를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `사다리꼴 밑면의 넓이는 $\\\\dfrac{(${top}+${bot})\\\\times${hB}}{2}=${(top+bot)*hB/2}$이므로 부피는 $${(top+bot)*hB/2}\\\\times${len}=${ans}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2937":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([6, 8, 10, 12]), cut = a / 2;\n      const vCube = a * a * a;\n      const vCut = (a * cut * a) / 2;\n      const ans = vCube - vCut;\n      const fig = svgRectPrism(`${a} cm`, `${a} cm`, `${a} cm`, {obliqueCut:true, cutLbl:`${cut} cm`});\n      return {\n        stem: `다음 그림은 한 모서리의 길이가 $${a}\\\\,\\\\mathrm{cm}$인 정육면체를 평면으로 비스듬히 잘라 내고 남은 부분이다. 이 입체도형의 부피를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `정육면체의 부피는 $${a}^3=${vCube}$, 잘려 나간 삼각기둥의 부피는 $\\\\dfrac{${a}\\\\times${cut}}{2}\\\\times${a}=${vCut}$이다.\\n따라서 남은 부피는 $${vCube}-${vCut}=${ans}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2938":"return (function() {\n                         \nconst _p_res = (function() {\nconst triples = [[3,4,5],[5,12,13]];\n      const [r, hCone, l] = pick(triples);\n      const hCyl = randInt(4, 8);\n      const a = r * r + 2 * r * hCyl + r * l;\n      const fig = svgRev2D('tri_rect', {wLbl:`${r} cm`, h1Lbl:`${hCyl} cm`, h2Lbl:`${hCone} cm`});\n      return {\n        stem: `다음 그림과 같은 평면도형을 직선 $l$을 회전축으로 한 바퀴 회전시킬 때 생기는 입체도형의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^2$일 때, $a$를 구하시오. (단, 원뿔의 모선 길이는 $${l}\\\\,\\\\mathrm{cm}$이다.)`,\n        figure: fig,\n        answer: String(a),\n        solution: `원기둥 밑면($${r}^2\\\\pi$), 원기둥 옆면($2\\\\pi\\\\times${r}\\\\times${hCyl}=${2*r*hCyl}\\\\pi$), 원뿔 옆면($\\\\pi\\\\times${r}\\\\times${l}=${r*l}\\\\pi$)의 합은 $${a}\\\\pi$이다.\\n따라서 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2939":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([4, 6, 8]), h = pick([6, 8, 10, 12]);\n      const vBig = (r * r * h) / 3;\n      const vSmall = ((r/2) * (r/2) * (h/2)) / 3;\n      const a = vBig - vSmall;\n      if (!Number.isInteger(a)) return null;\n      const fig = svgCone(`${r} cm`, `${h} cm`, '', {cutFrac:0.5});\n      return {\n        stem: `다음 그림은 밑면의 반지름이 $${r}\\\\,\\\\mathrm{cm}$이고 높이가 $${h}\\\\,\\\\mathrm{cm}$인 원뿔을 높이의 절반인 위치에서 밑면에 평행한 평면으로 잘라 내고 남은 부분이다. 이 입체도형의 부피가 $a\\\\pi\\\\,\\\\mathrm{cm}^3$일 때, $a$를 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `큰 원뿔의 부피는 $${vBig}\\\\pi$, 닮음비가 $1:2$인 위쪽 작은 원뿔의 부피는 $\\\\dfrac{1}{8}\\\\times${vBig}\\\\pi=${vSmall}\\\\pi$이다.\\n남은 부피는 $${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2940":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([6, 9, 12]), b = pick([8, 12, 16]), h = pick([4, 6]);\n      const vTot = a * b * h;\n      const vRem = vTot / 6;\n      const vOut = vTot - vRem;\n      const fig = svgRectPrism(`${a} cm`, `${b} cm`, `${h} cm`, {water:'tetra'});\n      const mc = mcFrom(vOut, [vRem, vTot/3, vTot/2, vTot], x=>`$${x}\\\\,\\\\mathrm{cm}^3$`);\n      return {\n        stem: `다음 그림에서 직육면체 모양의 수조에 물을 가득 채운 뒤 수조를 기울여 물을 흘려 보냈다. 그림과 같이 물이 남았을 때, 흘려 보낸 물의 부피를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `전체 물의 부피는 $${a}\\\\times${b}\\\\times${h}=${vTot}\\\\,\\\\mathrm{cm}^3$, 남은 삼각뿔의 부피는 $\\\\dfrac{1}{6}\\\\times${vTot}=${vRem}\\\\,\\\\mathrm{cm}^3$이다.\\n따라서 흘려 보낸 물의 부피는 $${vTot}-${vRem}=${vOut}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2941":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 6, 9]), d = 2 * r;\n      const h = 2 * d;\n      const a = r * r * h - (8 * Math.pow(r, 3)) / 3;\n      const fig = svgCylinder('', `${h} cm`, {dLbl:`${d} cm`, spheres:2, W:170, H:170});\n      return {\n        stem: `다음 그림에서 지름 $${d}\\\\,\\\\mathrm{cm}$인 장식용 구 두 개가 원기둥 모양의 보관함에 꼭 맞게 들어 있다. 보관함에서 두 구를 제외한 부분의 부피가 $a\\\\pi\\\\,\\\\mathrm{cm}^3$일 때, $a$를 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `원기둥의 반지름은 $${r}\\\\,\\\\mathrm{cm}$, 높이는 $${h}\\\\,\\\\mathrm{cm}$이므로 부피는 $${r*r*h}\\\\pi$이다.\\n구 $2$개의 부피는 $${8*Math.pow(r,3)/3}\\\\pi$이므로 차는 $${a}\\\\pi$에서 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2942":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = randInt(2, 5), r2 = randInt(r1 + 2, 8);\n      const a = r1 * r1 + r2 * r2;\n      const fig = svgRev2D('trap', {topLbl:`${r1} cm`, botLbl:`${r2} cm`, hLbl:`${randInt(4,7)} cm`});\n      return {\n        stem: `다음 그림에서 사다리꼴을 직선 $l$을 축으로 한 바퀴 돌렸다. 생기는 회전체의 두 밑면 넓이의 합이 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$를 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `두 밑면의 반지름은 각각 $${r1}\\\\,\\\\mathrm{cm}$, $${r2}\\\\,\\\\mathrm{cm}$이므로 넓이의 합은 $\\\\pi\\\\times${r1}^2+\\\\pi\\\\times${r2}^2=${a}\\\\pi$에서 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2943":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = randInt(2, 6), r = 2 * a;\n      const fig = svgCylinder(`${r} cm`, 'h cm');\n      return {\n        stem: `다음 그림에서 원기둥의 밑면 반지름은 $${r}\\\\,\\\\mathrm{cm}$이다. 밑면에 평행한 단면의 넓이와 축을 포함하는 단면의 넓이가 같을 때, 원기둥의 높이가 $a\\\\pi\\\\,\\\\mathrm{cm}$일 경우 $a$를 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `밑면의 넓이는 $${r}^2\\\\pi=${r*r}\\\\pi$, 축을 포함하는 단면의 넓이는 $${2*r}h$이다.\\n$${2*r}h=${r*r}\\\\pi$이므로 $h=${a}\\\\pi$, 즉 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2944":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = 3, b = 4, c = 5, h = randInt(5, 10);\n      const sa = a * b + (a + b + c) * h;\n      const fig = svgSolidNet('tri_prism', {aLbl:`${a}`, bLbl:`${b}`, cLbl:`${c}`, hLbl:`${h}`});\n      const mc = mcFrom(sa, [sa-12, sa-6, sa+6, sa+12], x=>`$${x}\\\\,\\\\mathrm{cm}^{2}$`);\n      return {\n        stem: `다음 그림에서 전개도로 만든 삼각기둥의 겉넓이를 고르시오. (단, 단위는 $\\\\mathrm{cm}$)`,\n        figure: fig,\n        ...mc,\n        solution: `두 밑면의 넓이 합은 $${a}\\\\times${b}=${a*b}$, 옆넓이는 $(${a}+${b}+${c})\\\\times${h}=${(a+b+c)*h}$이므로 겉넓이는 $${sa}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2945":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = randInt(4, 8), h = randInt(4, 10);\n      const sa = 2 * a * a + 4 * a * h;\n      const mc = mcFrom(h, [h-1, h+1, h+2, h+3].filter(v=>v>0), x=>`$${x}\\\\,\\\\mathrm{cm}$`);\n      return {\n        stem: `밑면이 한 변의 길이 $${a}\\\\,\\\\mathrm{cm}$인 정사각형인 직육면체의 겉넓이가 $${sa}\\\\,\\\\mathrm{cm}^{2}$일 때, 높이를 고르시오.`,\n        ...mc,\n        solution: `$2\\\\times${a}^2+4\\\\times${a}\\\\times h=${sa}$이므로 $${4*a}h=${sa-2*a*a}$, $h=${h}\\\\,\\\\mathrm{cm}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2946":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(2, 6), h = randInt(8, 16);\n      const a = 2 * r * h;\n      const fig = svgCylinder(`${r} cm`, `${h} cm`, {horizontal:true});\n      return {\n        stem: `다음 그림에서 반지름 $${r}\\\\,\\\\mathrm{cm}$, 길이 $${h}\\\\,\\\\mathrm{cm}$인 원기둥 모양의 인쇄용 롤러에 잉크를 묻혀 종이 위로 한 바퀴 굴렸다. 잉크가 묻은 부분의 넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때 $a$를 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `한 바퀴 굴린 넓이는 원기둥의 옆넓이와 같으므로 $2\\\\pi\\\\times${r}\\\\times${h}=${a}\\\\pi\\\\,\\\\mathrm{cm}^2$이다.\\n따라서 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2947":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(2, 6), h = randInt(6, 14);\n      const w = 2 * r;\n      const a = r * r * h;\n      const fig = svgWrap(220, 120, `<rect x=\"35\" y=\"20\" width=\"140\" height=\"72\" fill=\"#f1f5f9\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>` + svgText(105, 108, `${w}π cm`) + svgText(195, 60, `${h} cm`));\n      return {\n        stem: `다음 그림에서 직사각형은 원기둥의 옆면을 펼친 것이다. 직사각형의 가로가 $${w}\\\\pi\\\\,\\\\mathrm{cm}$, 세로가 $${h}\\\\,\\\\mathrm{cm}$일 때, 원기둥의 부피가 $a\\\\pi\\\\,\\\\mathrm{cm}^{3}$이면 $a$를 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `밑면의 둘레가 $2\\\\pi r=${w}\\\\pi$이므로 $r=${r}\\\\,\\\\mathrm{cm}$이다.\\n따라서 부피는 $\\\\pi\\\\times${r}^2\\\\times${h}=${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2948":"return (function() {\n                         \nconst _p_res = (function() {\nconst rIn = randInt(2, 4), rOut = randInt(rIn + 2, 8), h = randInt(4, 9);\n      const a = (rOut * rOut - rIn * rIn) * h;\n      const fig = svgCylinder(`${rOut} cm`, `${h} cm`, {rIn:`${rIn} cm`});\n      return {\n        stem: `다음 그림에서 바깥 반지름 $${rOut}\\\\,\\\\mathrm{cm}$, 안쪽 반지름 $${rIn}\\\\,\\\\mathrm{cm}$, 높이 $${h}\\\\,\\\\mathrm{cm}$인 원기둥 모양 관의 부피가 $a\\\\pi\\\\,\\\\mathrm{cm}^{3}$일 때 $a$를 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `관의 부피는 $\\\\pi(${rOut}^2-${rIn}^2)\\\\times${h}=${a}\\\\pi\\\\,\\\\mathrm{cm}^3$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2949":"return (function() {\n                         \nconst _p_res = (function() {\nconst b = randInt(4, 8), h = randInt(4, 9);\n      const ans = b * b + 2 * b * h;\n      const fig = svgSolidNet('sq_pyr', {bLbl:`${b} cm`, hLbl:`${h} cm`});\n      return {\n        stem: `다음 그림에서 전개도로 나타낸 사각뿔의 옆면은 모두 합동인 삼각형이다. 밑면 한 변이 $${b}\\\\,\\\\mathrm{cm}$이고 각 옆면 삼각형의 높이가 $${h}\\\\,\\\\mathrm{cm}$일 때, 사각뿔의 겉넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `밑면의 넓이는 $${b}^2=${b*b}$, 네 옆면의 넓이 합은 $4\\\\times\\\\dfrac{${b}\\\\times${h}}{2}=${2*b*h}$이다.\\n따라서 겉넓이는 $${b*b}+${2*b*h}=${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2950":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 6), x = randInt(6, 12);\n      const sa = r * r + r * x;\n      const fig = svgSolidNet('cone', {rLbl:`${r} cm`, lLbl:'x cm'});\n      const mc = mcFrom(x, [x-3, x-2, x+2, x+4].filter(v=>v>0), v=>`$${v}\\\\,\\\\mathrm{cm}$`);\n      return {\n        stem: `다음 그림에서 전개도로 나타낸 원뿔의 밑면 반지름이 $${r}\\\\,\\\\mathrm{cm}$이고 겉넓이가 $${sa}\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, 모선의 길이 $x$의 값을 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `$\\\\pi\\\\times${r}^2+\\\\pi\\\\times${r}\\\\times x=${sa}\\\\pi$이므로 $${r}x=${sa-r*r}$, $x=${x}\\\\,\\\\mathrm{cm}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2951":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 6, 9]);\n      const a = 3 * r * r, b = (2 * Math.pow(r, 3)) / 3;\n      const ans = a + b;\n      const fig = svgSphere(`${r} cm`, {hemi:true});\n      return {\n        stem: `다음 그림에서 반지름이 $${r}\\\\,\\\\mathrm{cm}$인 반구의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$, 부피가 $b\\\\pi\\\\,\\\\mathrm{cm}^{3}$일 때, $a+b$를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `반구의 겉넓이는 $3\\\\pi\\\\times${r}^2=${a}\\\\pi$, 부피는 $\\\\dfrac{2}{3}\\\\pi\\\\times${r}^3=${b}\\\\pi$이므로 $a+b=${a}+${b}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2952":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([2, 3, 4]), r = 2 * a;\n      const fig = svgCylinder(`${r} cm`, 'h cm');\n      const mc = mcFrom(`${a}\\\\pi`, [`\\\\pi`, `${a+1}\\\\pi`, `${2*a}\\\\pi`, `${a}`], x=>`$${x}\\\\,\\\\mathrm{cm}$`);\n      return {\n        stem: `다음 그림에서 원기둥의 밑면 반지름은 $${r}\\\\,\\\\mathrm{cm}$이다. 밑면에 평행한 단면의 넓이와 회전축을 포함하는 단면의 넓이가 같을 때, 원기둥의 높이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `$\\\\pi\\\\times${r}^2=${2*r}h$이므로 $h=${a}\\\\pi\\\\,\\\\mathrm{cm}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2953":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(2, 5), h = randInt(6, 13);\n      const w = 2 * r;\n      const a = 2 * r * r + w * h;\n      const fig = svgWrap(220, 120, `<rect x=\"35\" y=\"20\" width=\"140\" height=\"72\" fill=\"#f1f5f9\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>` + svgText(105, 108, `${w}π cm`) + svgText(195, 60, `${h} cm`));\n      return {\n        stem: `다음 그림에서 원기둥의 옆면을 펼친 직사각형의 가로는 $${w}\\\\pi\\\\,\\\\mathrm{cm}$이고 세로는 $${h}\\\\,\\\\mathrm{cm}$이다. 이 원기둥의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$를 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `밑면의 반지름이 $${r}\\\\,\\\\mathrm{cm}$이므로 두 밑면의 넓이는 $2\\\\pi\\\\times${r}^2=${2*r*r}\\\\pi$, 옆넓이는 $${w}\\\\pi\\\\times${h}=${w*h}\\\\pi$이다.\\n따라서 겉넓이는 $${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2954":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 6), h = randInt(8, 15);\n      const a = 2 * r * h;\n      const fig = svgCylinder(`${r} cm`, `${h} cm`, {horizontal:true});\n      return {\n        stem: `다음 그림에서 밑면인 원의 반지름이 $${r}\\\\,\\\\mathrm{cm}$이고 높이가 $${h}\\\\,\\\\mathrm{cm}$인 원기둥 모양의 롤러에 페인트를 묻혀 벽면에 한 바퀴 굴렸다. 페인트가 칠해진 부분의 넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$를 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `칠해진 부분의 넓이는 원기둥의 옆넓이 $2\\\\pi\\\\times${r}\\\\times${h}=${a}\\\\pi\\\\,\\\\mathrm{cm}^2$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2955":"return (function() {\n                         \nconst _p_res = (function() {\nconst w = randInt(4, 7), d = randInt(4, 7), h = randInt(5, 9);\n      const ans = 2 * (w * d + w * h + d * h);\n      const fig = svgRectPrism(`${w} cm`, `${d} cm`, `${h} cm`, {cutCorner:true, cwLbl:'2', cdLbl:'2', chLbl:'2'});\n      return {\n        stem: `다음 그림에서 가로 $${w}\\\\,\\\\mathrm{cm}$, 세로 $${d}\\\\,\\\\mathrm{cm}$, 높이 $${h}\\\\,\\\\mathrm{cm}$인 직육면체의 한쪽 꼭짓점에서 작은 직육면체를 잘라 냈다. 이 입체도형의 겉넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `작은 직육면체를 잘라 내어도 겉넓이는 원래 직육면체의 겉넓이와 같다.\\n따라서 $2(${w}\\\\times${d}+${w}\\\\times${h}+${d}\\\\times${h})=${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2956":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = 5, b = 12, c = 13, h = randInt(6, 12);\n      const vol = (a * b * h) / 2;\n      const fig = svgSolidNet('tri_prism', {aLbl:`${a}`, bLbl:`${b}`, cLbl:`${c}`, hLbl:`${h}`});\n      const mc = mcFrom(vol, [vol-30, vol+30, vol*2, vol+60], x=>`$${x}\\\\,\\\\mathrm{cm}^{3}$`);\n      return {\n        stem: `다음 그림에서 전개도로 만들어지는 삼각기둥의 부피를 고르시오. (단, 단위는 $\\\\mathrm{cm}$)`,\n        figure: fig,\n        ...mc,\n        solution: `밑면 직각삼각형의 넓이는 $\\\\dfrac{1}{2}\\\\times${a}\\\\times${b}=30\\\\,\\\\mathrm{cm}^2$이고 높이는 $${h}\\\\,\\\\mathrm{cm}$이므로 부피는 $30\\\\times${h}=${vol}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2957":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(4, 9), d = 2 * r;\n      const a = 2 * r * r;\n      const fig = svgSphere('', {dLbl:`${d} cm`, seam:true});\n      const mc = numChoices(a, [-25, -10, 25, 50].filter(v=>a+v>0));\n      return {\n        stem: `다음 그림에서 지름의 길이가 $${d}\\\\,\\\\mathrm{cm}$인 공의 겉면은 합동인 두 조각으로 되어 있다. 한 조각의 넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `반지름이 $${r}\\\\,\\\\mathrm{cm}$인 구의 겉넓이는 $4\\\\pi\\\\times${r}^2=${4*r*r}\\\\pi$이므로 한 조각의 넓이는 $${a}\\\\pi$에서 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2959":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 6]), d = 2 * r;\n      const h = 3 * d;\n      const a = r * r * h - 4 * Math.pow(r, 3);\n      const fig = svgCylinder('', `${h} cm`, {dLbl:`${d} cm`, spheres:3, W:170, H:175});\n      const mc = numChoices(a, [-108, 108, 216, 432].filter(v=>a+v>0));\n      return {\n        stem: `다음 그림에서 지름이 $${d}\\\\,\\\\mathrm{cm}$인 테니스공 $3$개가 원기둥 모양의 통 안에 꼭 맞게 들어 있다. 통에서 비어 있는 부분의 부피가 $a\\\\pi\\\\,\\\\mathrm{cm}^{3}$일 때, $a$를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `통의 부피는 $\\\\pi\\\\times${r}^2\\\\times${h}=${r*r*h}\\\\pi$, 공 $3$개의 부피는 $3\\\\times\\\\dfrac{4}{3}\\\\pi\\\\times${r}^3=${4*Math.pow(r,3)}\\\\pi$이다.\\n따라서 빈 부분의 부피는 $${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2960":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = 5, b = 12, c = 13, h = randInt(4, 9);\n      const ans = a * b + (a + b + c) * h;\n      const fig = svgTriPrism(`${a} cm`, `${b} cm`, `${c} cm`, `${h} cm`);\n      return {\n        stem: `다음 그림과 같은 삼각기둥의 겉넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `두 밑면의 넓이 합은 $${a}\\\\times${b}=${a*b}$, 옆넓이는 $(${a}+${b}+${c})\\\\times${h}=${(a+b+c)*h}$이므로 겉넓이는 $${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2961":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = 5, b = 12, c = 13, h = randInt(7, 13);\n      const sa = a * b + (a + b + c) * h;\n      const fig = svgSolidNet('tri_prism', {aLbl:`${a}`, bLbl:`${b}`, cLbl:`${c}`, hLbl:`${h}`});\n      const mc = mcFrom(sa, [sa-60, sa-30, sa+30, sa+60], x=>`$${x}\\\\,\\\\mathrm{cm}^{2}$`);\n      return {\n        stem: `다음 그림에서 전개도로 나타낸 삼각기둥의 겉넓이를 고르시오. (단, 단위는 $\\\\mathrm{cm}$)`,\n        figure: fig,\n        ...mc,\n        solution: `두 밑면의 넓이 합은 $${a}\\\\times${b}=${a*b}$, 옆넓이는 $30\\\\times${h}=${30*h}$이므로 겉넓이는 $${sa}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2962":"return (function() {\n                         \nconst _p_res = (function() {\nconst d1 = pick([6, 8, 10]), d2 = pick([4, 6, 8]), h = randInt(5, 10);\n      const area = (d1 * d2) / 2;\n      const ans = area * h;\n      const fig = svgWrap(210, 145,\n        `<polygon points=\"105,22 165,58 105,94 45,58\" fill=\"#f1f5f9\" stroke=\"#1e293b\" stroke-width=\"1.6\"/>` +\n        drawLine([45,58],[165,58],true,'#2563eb',1.2) + drawLine([105,22],[105,94],true,'#2563eb',1.2) +\n        svgText(138,53,`${d1} cm`,{size:11}) + svgText(120,76,`${d2} cm`,{size:11}) +\n        svgText(105,126,`높이: ${h} cm`,{size:12})\n      );\n      return {\n        stem: `다음 그림에서 두 대각선의 길이가 각각 $${d1}\\\\,\\\\mathrm{cm}$, $${d2}\\\\,\\\\mathrm{cm}$인 마름모를 밑면으로 하는 각기둥의 높이가 $${h}\\\\,\\\\mathrm{cm}$일 때, 부피를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `마름모 밑면의 넓이는 $\\\\dfrac{${d1}\\\\times${d2}}{2}=${area}\\\\,\\\\mathrm{cm}^2$이므로 부피는 $${area}\\\\times${h}=${ans}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2963":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(2, 6), h = randInt(4, 10);\n      const a = r * r * h;\n      const fig = svgCylinder(`${r} cm`, `${h} cm`);\n      return {\n        stem: `다음 그림에서 원기둥의 부피가 $a\\\\pi\\\\,\\\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `원기둥의 부피는 $\\\\pi\\\\times${r}^2\\\\times${h}=${a}\\\\pi\\\\,\\\\mathrm{cm}^3$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2964":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 6), l = randInt(r + 2, 11);\n      const a = r * r + r * l;\n      const fig = svgCone(`${r} cm`, '', `${l} cm`);\n      return {\n        stem: `다음 그림과 같은 원뿔의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `원뿔의 겉넓이는 $\\\\pi\\\\times${r}^2+\\\\pi\\\\times${r}\\\\times${l}=${a}\\\\pi\\\\,\\\\mathrm{cm}^2$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2965":"return (function() {\n                         \nconst _p_res = (function() {\nconst b1 = randInt(2, 5), b2 = randInt(b1 + 2, 9), s = randInt(3, 7);\n      const sa = b1 * b1 + b2 * b2 + 2 * (b1 + b2) * s;\n      const fig = svgNGonFrustum(4, {topLbl:`${b1} cm`, botLbl:`${b2} cm`, slantLbl:`${s} cm`});\n      const mc = mcFrom(sa, [sa-20, sa-10, sa+10, sa+20], x=>`$${x}\\\\,\\\\mathrm{cm}^{2}$`);\n      return {\n        stem: `다음 그림과 같이 밑면이 정사각형이고 옆면은 모두 합동인 사다리꼴로 이루어진 사각뿔대의 겉넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `두 밑면의 넓이 합은 $${b1}^2+${b2}^2=${b1*b1+b2*b2}$, 네 옆면의 넓이 합은 $4\\\\times\\\\dfrac{(${b1}+${b2})\\\\times${s}}{2}=${2*(b1+b2)*s}$이므로 겉넓이는 $${sa}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2966":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([4, 6, 8]), b = pick([3, 5, 6]), h = pick([6, 9, 12]);\n      const ans = (a * b * h) / 6;\n      const fig = svgTriPyramid(`${a} cm`, `${b} cm`, `${h} cm`);\n      return {\n        stem: `다음 그림과 같은 삼각뿔의 부피를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `밑면의 넓이는 $\\\\dfrac{1}{2}\\\\times${a}\\\\times${b}=${a*b/2}$이므로 부피는 $\\\\dfrac{1}{3}\\\\times${a*b/2}\\\\times${h}=${ans}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2967":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 9);\n      const a = 4 * r * r;\n      const fig = svgSphere(`${r} cm`);\n      return {\n        stem: `다음 그림과 같은 구의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `구의 겉넓이는 $4\\\\pi\\\\times${r}^2=${a}\\\\pi\\\\,\\\\mathrm{cm}^2$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2968":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 6, 9]), d = 2 * r;\n      const a = (4 * Math.pow(r, 3)) / 3;\n      const fig = svgSphere('', {dLbl:`${d} cm`});\n      return {\n        stem: `다음 그림과 같은 구의 부피가 $a\\\\pi\\\\,\\\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `지름이 $${d}\\\\,\\\\mathrm{cm}$이므로 반지름은 $${r}\\\\,\\\\mathrm{cm}$이다.\\n부피는 $\\\\dfrac{4}{3}\\\\pi\\\\times${r}^3=${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2969":"return (function() {\n                         \nconst _p_res = (function() {\nconst top = randInt(2, 5), bot = randInt(top + 2, 9), hB = pick([4, 6]), len = randInt(3, 8);\n      const ans = ((top + bot) * hB * len) / 2;\n      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, '', '');\n      return {\n        stem: `다음 그림과 같은 사각기둥의 부피를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `밑면 사다리꼴의 넓이는 $\\\\dfrac{(${top}+${bot})\\\\times${hB}}{2}=${(top+bot)*hB/2}$이므로 부피는 $${(top+bot)*hB/2}\\\\times${len}=${ans}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2970":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(2, 6), h = randInt(4, 9);\n      const ans = r * h;\n      const fig = svgRev2D('rt_tri', {wLbl:`${r} cm`, hLbl:`${h} cm`});\n      const mc = mcFrom(ans, [ans/2, ans*2, ans+4, ans+6].filter(v=>Number.isInteger(v)&&v>0), x=>`$${x}\\\\,\\\\mathrm{cm}^{2}$`);\n      return {\n        stem: `다음 그림에서 직각삼각형을 직선 $l$을 회전축으로 하여 $1$회전 시킬 때 만들어지는 회전체를 회전축을 포함하는 평면으로 자를 때 생기는 단면의 넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `단면은 밑변이 $2\\\\times${r}=${2*r}\\\\,\\\\mathrm{cm}$, 높이가 $${h}\\\\,\\\\mathrm{cm}$인 이등변삼각형이므로 넓이는 $\\\\dfrac{1}{2}\\\\times${2*r}\\\\times${h}=${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2971":"return (function() {\n                         \nconst _p_res = (function() {\nconst b1 = randInt(3, 5), b2 = randInt(b1 + 2, 9), s = randInt(4, 8);\n      const sa = b1 * b1 + b2 * b2 + 2 * (b1 + b2) * s;\n      const fig = svgNGonFrustum(4, {topLbl:`${b1} cm`, botLbl:`${b2} cm`, slantLbl:`${s} cm`});\n      const mc = mcFrom(sa, [sa-30, sa-18, sa+15, sa+30], x=>`$${x}\\\\,\\\\mathrm{cm}^{2}$`);\n      return {\n        stem: `다음 그림에서 사각뿔대의 겉넓이를 고르시오. (단, 두 밑면은 정사각형이고 옆면은 모두 합동이다.)`,\n        figure: fig,\n        ...mc,\n        solution: `두 밑면의 넓이 합은 $${b1}^2+${b2}^2=${b1*b1+b2*b2}$, 옆면 $4$개의 넓이 합은 $4\\\\times\\\\dfrac{(${b1}+${b2})\\\\times${s}}{2}=${2*(b1+b2)*s}$이므로 겉넓이는 $${sa}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2972":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 6), d = 2 * r, h = randInt(10, 18), nRev = pick([2, 3, 4]);\n      const a = 2 * r * h * nRev;\n      const fig = svgCylinder('', `${h} cm`, {horizontal:true, rLbl:`지름 ${d} cm`});\n      return {\n        stem: `다음 그림에서 밑면의 지름의 길이가 $${d}\\\\,\\\\mathrm{cm}$, 높이가 $${h}\\\\,\\\\mathrm{cm}$인 원기둥 모양의 롤러로 벽에 페인트칠을 하려고 한다. 롤러를 멈추지 않고 $${nRev}$바퀴 연속하여 굴렸을 때, 페인트가 칠해진 벽면의 넓이를 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$라 하자. $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `한 바퀴 굴릴 때 칠해지는 넓이는 $\\\\pi\\\\times${d}\\\\times${h}=${d*h}\\\\pi$이므로 $${nRev}$바퀴 굴리면 $${a}\\\\pi$이다.\\n따라서 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2973":"return (function() {\n                         \nconst _p_res = (function() {\nconst rIn = randInt(1, 3), w = randInt(2, 4), rOut = rIn + w, h = randInt(5, 9);\n      const vol = (rOut * rOut - rIn * rIn) * h;\n      const fig = svgRev2D('rect_offset', {gLbl:`${rIn} cm`, wLbl:`${w} cm`, hLbl:`${h} cm`});\n      const mc = piChoices(vol, [-24, -12, 12, 24], '\\\\mathrm{cm}^{3}');\n      return {\n        stem: `다음 그림에서 직사각형을 직선 $l$을 축으로 하여 $1$회전 시켜 만든 회전체의 부피를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `바깥 반지름 $${rOut}\\\\,\\\\mathrm{cm}$, 안쪽 반지름 $${rIn}\\\\,\\\\mathrm{cm}$, 높이 $${h}\\\\,\\\\mathrm{cm}$이므로 부피는 $\\\\pi(${rOut}^2-${rIn}^2)\\\\times${h}=${vol}\\\\pi\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2974":"return (function() {\n                         \nconst _p_res = (function() {\nconst l = randInt(12, 20), c = pick([30, 40, 50, 60]);\n      const ans = (l * c) / 2;\n      const fig = svgCone('', '', `${l} cm`);\n      return {\n        stem: `원뿔 모양의 고깔모자를 만들려고 한다. 고깔모자의 모선의 길이를 $${l}\\\\,\\\\mathrm{cm}$, 밑면의 원주를 $${c}\\\\,\\\\mathrm{cm}$가 되게 하고 색 도화지가 겹치는 부분은 없다고 할 때, 고깔모자를 만드는 데 필요한 색 도화지의 넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `부채꼴의 넓이는 $\\\\dfrac{1}{2}\\\\times(\\\\text{모선})\\\\times(\\\\text{호의 길이})=\\\\dfrac{1}{2}\\\\times${l}\\\\times${c}=${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2975":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([1, 2]);\n      const r = 3 * k, h = 4 * k, l = 5 * k;\n      const a = r * r + r * l;\n      const fig = svgRev2D('rt_tri', {wLbl:`${r} cm`, lLbl:`${l} cm`});\n      return {\n        stem: `다음 그림에서 직각삼각형을 직선 $l$을 회전축으로 하여 $2$회전 시킬 때 생기는 입체도형의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때 $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `반지름 $${r}\\\\,\\\\mathrm{cm}$, 모선 $${l}\\\\,\\\\mathrm{cm}$인 원뿔이 생기므로 겉넓이는 $\\\\pi\\\\times${r}^2+\\\\pi\\\\times${r}\\\\times${l}=${a}\\\\pi$에서 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2976":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([3, 5, 6]), h = pick([9, 12, 15, 18]);\n      const vol = (a * a * h) / 3;\n      const mc = mcFrom(h, [h/3, h/2, h+6, h*2].filter(v=>Number.isInteger(v)&&v>0), x=>`$${x}\\\\,\\\\mathrm{cm}$`);\n      return {\n        stem: `밑면이 한 변의 길이가 $${a}\\\\,\\\\mathrm{cm}$인 정사각형인 사각뿔의 부피가 $${vol}\\\\,\\\\mathrm{cm}^{3}$일 때, 이 사각뿔의 높이를 고르시오.`,\n        ...mc,\n        solution: `$\\\\dfrac{1}{3}\\\\times${a}^2\\\\times h=${vol}$이므로 $h=${h}\\\\,\\\\mathrm{cm}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2977":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = randInt(2, 7);\n      return {\n        stem: `어떤 구의 반지름의 길이를 $${k}$배 늘이면 겉넓이는 몇 배가 되는지 구하시오.`,\n        answer: String(k * k),\n        solution: `구의 겉넓이는 반지름의 제곱에 비례하므로 $${k}^2=${k*k}$배가 된다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2978":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 6]), h = randInt(5, 10);\n      const vol = r * r * h + (4 * Math.pow(r, 3)) / 3;\n      const fig = svgComposite('capsule', {rLbl:`${r} cm`, hLbl:`${h} cm`});\n      const mc = piChoices(vol, [-18, -9, 18, 36], '\\\\mathrm{cm}^{3}');\n      return {\n        stem: `다음 그림에서 입체도형의 부피를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `양 끝의 두 반구를 합하면 반지름 $${r}\\\\,\\\\mathrm{cm}$인 구 하나가 되므로 부피는 $\\\\pi\\\\times${r}^2\\\\times${h}+\\\\dfrac{4}{3}\\\\pi\\\\times${r}^3=${vol}\\\\pi\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2979":"return (function() {\n                         \nconst _p_res = (function() {\nconst top = randInt(2, 5), bot = randInt(top + 2, 9), hB = pick([4, 6]), len = randInt(5, 10);\n      const ans = ((top + bot) * hB * len) / 2;\n      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, '', '');\n      return {\n        stem: `다음 그림과 같은 사각기둥의 부피를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `사다리꼴 밑면의 넓이는 $\\\\dfrac{(${top}+${bot})\\\\times${hB}}{2}=${(top+bot)*hB/2}$이므로 부피는 $${(top+bot)*hB/2}\\\\times${len}=${ans}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2980":"return (function() {\n                         \nconst _p_res = (function() {\nconst top = randInt(3, 6), bot = top + 6, hB = 4, side = 5, len = randInt(5, 10);\n      const areaB = ((top + bot) * hB) / 2;\n      const perim = top + bot + side * 2;\n      const sa = 2 * areaB + perim * len;\n      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, `${side} cm`, `${side} cm`);\n      const mc = mcFrom(sa, [sa-24, sa-12, sa+12, sa+24], x=>`$${x}\\\\,\\\\mathrm{cm}^{2}$`);\n      return {\n        stem: `다음 그림과 같은 입체도형의 겉넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `밑면의 넓이는 $${areaB}$, 둘레는 $${perim}$이므로 겉넓이는 $2\\\\times${areaB}+${perim}\\\\times${len}=${sa}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2981":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = pick([2, 3, 4]), r2 = r1 * 2, h = pick([3, 6]);\n      const k = (h * (r2 * r2 + r2 * r1 + r1 * r1)) / 3;\n      const fig = svgRev2D('trap', {topLbl:`${r1} cm`, botLbl:`${r2} cm`, hLbl:`${h} cm`});\n      const mc = numChoices(k, [-36, -18, 18, 36]);\n      return {\n        stem: `다음 그림과 같은 평면도형을 직선 $l$을 회전축으로 하여 $1$회전 시킬 때 생기는 회전체의 부피가 $k\\\\pi\\\\,\\\\mathrm{cm}^{3}$일 때 $k$의 값을 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `원뿔대의 부피는 $\\\\dfrac{1}{3}\\\\pi\\\\times${h}\\\\times(${r2}^2+${r2}\\\\times${r1}+${r1}^2)=${k}\\\\pi$이므로 $k=${k}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2982":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(2, 6), d = 2 * r;\n      const k = 3 * r * r;\n      const fig = svgSphere('', {dLbl:`${d} cm`, hemi:true});\n      const mc = numChoices(k, [-8, -4, 4, 8]);\n      return {\n        stem: `다음 그림과 같은 반구의 겉넓이가 $k\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때 $k$의 값을 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `반지름이 $${r}\\\\,\\\\mathrm{cm}$이므로 반구의 겉넓이는 $3\\\\pi\\\\times${r}^2=${k}\\\\pi$에서 $k=${k}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2983":"return (function() {\n                         \nconst _p_res = (function() {\nconst area = randInt(12, 28), h = randInt(6, 14);\n      const ans = area * h;\n      const fig = svgNGonPrism(5, {hLbl:`${h} cm`, baseLbl:`밑넓이: ${area} cm²`});\n      return {\n        stem: `다음 그림에서 밑넓이가 $${area}\\\\,\\\\mathrm{cm}^{2}$이고 높이가 $${h}\\\\,\\\\mathrm{cm}$인 기둥의 부피를 $\\\\mathrm{cm}^{3}$ 단위로 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `기둥의 부피는 $(\\\\text{밑넓이})\\\\times(\\\\text{높이})=${area}\\\\times${h}=${ans}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2984":"return (function() {\n                         \nconst _p_res = (function() {\nconst rIn = randInt(2, 4), rOut = randInt(rIn + 2, 7), h = randInt(4, 9);\n      const a = (rOut * rOut - rIn * rIn) * h;\n      const fig = svgCylinder(`${rOut} cm`, `${h} cm`, {rIn:`${rIn} cm`});\n      return {\n        stem: `다음 그림과 같이 구멍이 뚫린 입체도형의 부피가 $a\\\\pi\\\\,\\\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `부피는 $\\\\pi(${rOut}^2-${rIn}^2)\\\\times${h}=${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2985":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(2, 6), h = randInt(5, 11);\n      const a = 2 * r * r + 2 * r * h;\n      const fig = svgCylinder(`${r} cm`, `${h} cm`);\n      return {\n        stem: `다음 그림에서 기둥의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `원기둥의 겉넓이는 $2\\\\pi\\\\times${r}^2+2\\\\pi\\\\times${r}\\\\times${h}=${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2986":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 6), l = randInt(r + 2, 11);\n      const a = r * r + r * l;\n      const fig = svgCone(`${r} cm`, '', `${l} cm`);\n      return {\n        stem: `다음 그림에서 뿔의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `원뿔의 겉넓이는 $\\\\pi\\\\times${r}^2+\\\\pi\\\\times${r}\\\\times${l}=${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2987":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 8);\n      const a = 3 * r * r;\n      const fig = svgSphere(`${r} cm`, {hemi:true});\n      return {\n        stem: `다음 그림에서 입체도형의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `반구의 겉넓이는 $3\\\\pi\\\\times${r}^2=${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2988":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = randInt(3, 5), r2 = randInt(r1 + 2, 8), h = randInt(3, 6);\n      const ans = (r1 + r2) * h;\n      const fig = svgRev2D('trap', {topLbl:`${r1} cm`, botLbl:`${r2} cm`, hLbl:`${h} cm`});\n      const mc = mcFrom(ans, [ans/2, ans*2, ans+12, ans-12].filter(v=>Number.isInteger(v)&&v>0), x=>`$${x}\\\\,\\\\mathrm{cm}^{2}$`);\n      return {\n        stem: `다음 그림의 회전체를 회전축을 포함하는 평면으로 자를 때 생기는 단면의 넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `단면은 평행한 두 변이 $${2*r1}\\\\,\\\\mathrm{cm}$, $${2*r2}\\\\,\\\\mathrm{cm}$이고 높이가 $${h}\\\\,\\\\mathrm{cm}$인 사다리꼴이므로 넓이는 $\\\\dfrac{(${2*r1}+${2*r2})\\\\times${h}}{2}=${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2989":"return (function() {\n                         \nconst _p_res = (function() {\nconst b = randInt(4, 8), s = randInt(5, 11);\n      const ans = b * b + 2 * b * s;\n      const fig = svgNGonPyramid(4, {baseLbl:`${b} cm`, slantLbl:`${s} cm`});\n      return {\n        stem: `다음 그림에서 정사각뿔의 겉넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `밑면의 넓이는 $${b}^2=${b*b}$, 옆면 $4$개의 넓이 합은 $4\\\\times\\\\dfrac{${b}\\\\times${s}}{2}=${2*b*s}$이므로 겉넓이는 $${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2990":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 9);\n      const a = 3 * r * r;\n      const fig = svgSphere(`${r} cm`, {hemi:true});\n      return {\n        stem: `다음 그림에서 반지름의 길이가 $${r}\\\\,\\\\mathrm{cm}$인 반구의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `반구의 겉넓이는 $3\\\\pi\\\\times${r}^2=${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2991":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(4, 8), d = 2 * r;\n      const a = 2 * r * r;\n      const fig = svgSphere('', {dLbl:`${d} cm`, seam:true});\n      const mc = mcFrom(a, [r*r, 4*r*r, 8*r*r, a-12].filter(v=>v>0), x=>`$${x}$`);\n      return {\n        stem: `지름의 길이가 $${d}\\\\,\\\\mathrm{cm}$인 구 모양의 공이 있다. 공의 겉면이 다음 그림과 같이 합동인 두 조각으로 이루어져 있을 때, 한 조각의 넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$이면 $a$의 값을 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `반지름이 $${r}\\\\,\\\\mathrm{cm}$이므로 구의 겉넓이는 $4\\\\pi\\\\times${r}^2=${4*r*r}\\\\pi$이고 한 조각의 넓이는 $${a}\\\\pi$에서 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2992":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 8), h = randInt(5, 11);\n      const a = r * r;\n      const fig = svgRev2D('rect', {wLbl:`${r} cm`, hLbl:`${h} cm`});\n      return {\n        stem: `다음 그림에서 직사각형을 직선 $l$을 회전축으로 하여 $1$회전 시킬 때 생기는 회전체를 회전축에 수직인 평면으로 잘랐다. 단면의 넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$를 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `회전축에 수직인 단면은 반지름이 $${r}\\\\,\\\\mathrm{cm}$인 원이므로 넓이는 $\\\\pi\\\\times${r}^2=${a}\\\\pi$에서 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2993":"return (function() {\n                         \nconst _p_res = (function() {\nconst top = randInt(3, 6), bot = top + 3, hB = 4, side = 5, len = randInt(6, 10);\n      const areaB = ((top + bot) * hB) / 2;\n      const perim = top + bot + hB + side;\n      const sa = 2 * areaB + perim * len;\n      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, `${hB} cm`, `${side} cm`);\n      const mc = mcFrom(sa, [sa-30, sa-12, sa+12, sa+24], x=>`$${x}\\\\,\\\\mathrm{cm}^{2}$`);\n      return {\n        stem: `다음 그림에서 사각기둥의 겉넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `사다리꼴 밑면의 넓이는 $${areaB}$, 둘레는 $${perim}$이므로 겉넓이는 $2\\\\times${areaB}+${perim}\\\\times${len}=${sa}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2994":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(2, 6), h = randInt(4, 9);\n      const a = 2 * r * r + 2 * r * h;\n      const fig = svgCylinder(`${r} cm`, `${h} cm`);\n      return {\n        stem: `다음 그림에서 기둥의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$를 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `원기둥의 겉넓이는 $2\\\\pi\\\\times${r}^2+2\\\\pi\\\\times${r}\\\\times${h}=${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2995":"return (function() {\n                         \nconst _p_res = (function() {\nconst b1 = randInt(4, 6), b2 = randInt(b1 + 2, 11), s = randInt(5, 9);\n      const ans = b1 * b1 + b2 * b2 + 2 * (b1 + b2) * s;\n      const fig = svgNGonFrustum(4, {topLbl:`${b1} cm`, botLbl:`${b2} cm`, slantLbl:`${s} cm`});\n      return {\n        stem: `다음 그림에서 옆면이 모두 합동인 정사각뿔대의 겉넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `두 밑면의 넓이 합은 $${b1}^2+${b2}^2=${b1*b1+b2*b2}$, 옆면 $4$개의 넓이 합은 $4\\\\times\\\\dfrac{(${b1}+${b2})\\\\times${s}}{2}=${2*(b1+b2)*s}$이므로 겉넓이는 $${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2996":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = 5, b = 12, c = 13, h = randInt(3, 8);\n      const ans = a * b + (a + b + c) * h;\n      const fig = svgSolidNet('tri_prism', {aLbl:`${a}`, bLbl:`${b}`, cLbl:`${c}`, hLbl:`${h}`});\n      return {\n        stem: `다음 그림에서 전개도로 만든 입체도형의 겉넓이를 구하시오. (단, 단위는 $\\\\mathrm{cm}$)`,\n        figure: fig,\n        answer: String(ans),\n        solution: `삼각기둥의 겉넓이는 $2\\\\times\\\\dfrac{1}{2}\\\\times${a}\\\\times${b}+(${a}+${b}+${c})\\\\times${h}=${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2997":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 6), ang = pick([90, 120, 180]);\n      const l = (r * 360) / ang;\n      const a = r * l + r * r;\n      const fig = svgSolidNet('cone', {rLbl:`${r} cm`, lLbl:`${l} cm`, angLbl:`${ang}°`});\n      return {\n        stem: `다음 그림에서 원뿔의 전개도로 만든 원뿔의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$를 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `겉넓이는 $\\\\pi\\\\times${r}^2+\\\\pi\\\\times${r}\\\\times${l}=${a}\\\\pi\\\\,\\\\mathrm{cm}^2$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2998":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([3, 4, 6]), b = randInt(3, 7), h = randInt(4, 9);\n      const ans = (a * b * h) / 2;\n      const fig = svgTriPrism(`${a} cm`, `${b} cm`, '', `${h} cm`);\n      return {\n        stem: `다음 그림에서 기둥의 부피를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `밑면의 넓이는 $\\\\dfrac{1}{2}\\\\times${a}\\\\times${b}=${a*b/2}$이므로 부피는 $${a*b/2}\\\\times${h}=${ans}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_2999":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 6, 9]);\n      const a = 3 * r * r, b = (2 * Math.pow(r, 3)) / 3;\n      const ans = a + b;\n      const fig = svgSphere(`${r} cm`, {hemi:true});\n      return {\n        stem: `다음 그림에서 반구의 겉넓이를 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$, 부피를 $b\\\\pi\\\\,\\\\mathrm{cm}^{3}$라고 할 때, $a+b$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `반구의 겉넓이는 $3\\\\pi\\\\times${r}^2=${a}\\\\pi$, 부피는 $\\\\dfrac{2}{3}\\\\pi\\\\times${r}^3=${b}\\\\pi$이므로 $a+b=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3000":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = pick([2, 3, 4]), r2 = r1 * 2, h = pick([3, 6]);\n      const a = (h * (r2 * r2 + r2 * r1 + r1 * r1)) / 3;\n      const fig = svgConeFrustum(`${r1} cm`, `${r2} cm`, `${h} cm`, '');\n      return {\n        stem: `다음 그림에서 입체도형의 부피가 $a\\\\pi\\\\,\\\\mathrm{cm}^{3}$일 때, $a$를 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `원뿔대의 부피는 $\\\\dfrac{1}{3}\\\\pi\\\\times${h}\\\\times(${r2}^2+${r2}\\\\times${r1}+${r1}^2)=${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3001":"return (function() {\n                         \nconst _p_res = (function() {\nconst w = randInt(5, 9), d = randInt(4, 8), h = randInt(4, 8);\n      const ans = 2 * (w * d + w * h + d * h);\n      const fig = svgRectPrism(`${w} cm`, `${d} cm`, `${h} cm`);\n      return {\n        stem: `다음 그림에서 기둥의 겉넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `겉넓이는 $2(${w}\\\\times${d}+${w}\\\\times${h}+${d}\\\\times${h})=${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3002":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(4, 8);\n      const sa = 4 * r * r;\n      const fig = svgSphere(`${r} cm`);\n      const mc = piChoices(sa, [-25, -10, 25, 50].filter(v=>sa+v>0), '\\\\mathrm{cm}^{2}');\n      return {\n        stem: `다음 그림에서 입체도형의 겉넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `구의 겉넓이는 $4\\\\pi\\\\times${r}^2=${sa}\\\\pi\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3003":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 7), l = randInt(r + 2, 12);\n      const a = r * r + r * l;\n      const fig = svgCone(`${r} cm`, '', `${l} cm`);\n      return {\n        stem: `다음 그림에서 원뿔의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `원뿔의 겉넓이는 $\\\\pi\\\\times${r}^2+\\\\pi\\\\times${r}\\\\times${l}=${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3004":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = randInt(3, 5), r2 = randInt(r1 + 3, 10), l = randInt(6, 13);\n      const sa = r1 * r1 + r2 * r2 + (r1 + r2) * l;\n      const fig = svgConeFrustum(`${r1} cm`, `${r2} cm`, '', `${l} cm`);\n      const mc = piChoices(sa, [-40, -25, 25, 45], '\\\\mathrm{cm}^{2}');\n      return {\n        stem: `다음 그림에서 원뿔대의 겉넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `옆넓이 $\\\\pi(${r2}+${r1})\\\\times${l}=${(r1+r2)*l}\\\\pi$와 두 밑면 넓이 $(${r2}^2+${r1}^2)\\\\pi=${r1*r1+r2*r2}\\\\pi$를 더하면 $${sa}\\\\pi\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3005":"return (function() {\n                         \nconst _p_res = (function() {\nconst w = randInt(7, 10), d = randInt(6, 9), h = randInt(6, 9);\n      const cw = randInt(2, 4), cd = randInt(2, 4), ch = randInt(2, 4);\n      const vol = w * d * h - cw * cd * ch;\n      const fig = svgRectPrism(`${w} cm`, `${d} cm`, `${h} cm`, {cutCorner:true, cwLbl:`${cw}`, cdLbl:`${cd}`, chLbl:`${ch}`});\n      const mc = mcFrom(vol, [vol-30, vol-15, vol+15, vol+30], x=>`$${x}\\\\,\\\\mathrm{cm}^{3}$`);\n      return {\n        stem: `다음 그림에서 입체도형의 부피를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `전체 부피 $${w}\\\\times${d}\\\\times${h}=${w*d*h}$에서 잘라 낸 부분 $${cw}\\\\times${cd}\\\\times${ch}=${cw*cd*ch}$을 빼면 $${vol}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3006":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 5), hCyl = randInt(4, 7), hCone = pick([3, 6]);\n      const vol = r * r * hCyl + (r * r * hCone) / 3;\n      const fig = svgRev2D('tri_rect', {wLbl:`${r} cm`, h1Lbl:`${hCyl} cm`, h2Lbl:`${hCone} cm`});\n      const mc = piChoices(vol, [-16, -8, 16, 32], '\\\\mathrm{cm}^{3}');\n      return {\n        stem: `다음 그림에서 도형을 직선 $l$을 축으로 하여 $1$회전 시킬 때 생기는 입체도형의 부피를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `원기둥($\\\\pi\\\\times${r}^2\\\\times${hCyl}=${r*r*hCyl}\\\\pi$)과 원뿔($\\\\dfrac{1}{3}\\\\pi\\\\times${r}^2\\\\times${hCone}=${r*r*hCone/3}\\\\pi$)의 부피 합은 $${vol}\\\\pi\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3007":"return (function() {\n                         \nconst _p_res = (function() {\nconst b1 = pick([2, 3, 4]), b2 = b1 * 2, h = pick([3, 6]);\n      const ans = (h * (b2 * b2 + b2 * b1 + b1 * b1)) / 3;\n      const fig = svgNGonFrustum(4, {topLbl:`${b1} cm`, botLbl:`${b2} cm`, hLbl:`${h} cm`});\n      return {\n        stem: `다음 그림에서 뿔대의 부피를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `사각뿔대의 부피는 $\\\\dfrac{${h}}{3}(${b2}^2+${b2}\\\\times${b1}+${b1}^2)=${ans}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3008":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = pick([2, 3, 4]), r2 = r1 * 3, h = pick([3, 6, 9]);\n      const a = (h * (r2 * r2 + r2 * r1 + r1 * r1)) / 3;\n      const fig = svgConeFrustum(`${r1} cm`, `${r2} cm`, `${h} cm`, '');\n      return {\n        stem: `다음 그림에서 원뿔대의 부피가 $a\\\\pi\\\\,\\\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `원뿔대의 부피는 $\\\\dfrac{1}{3}\\\\pi\\\\times${h}\\\\times(${r2}^2+${r2}\\\\times${r1}+${r1}^2)=${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3009":"return (function() {\n                         \nconst _p_res = (function() {\nconst w = randInt(7, 10), d = randInt(6, 9), h = randInt(6, 9);\n      const cw = randInt(2, 4), cd = randInt(2, 4), ch = randInt(2, 4);\n      const vol = w * d * h - cw * cd * ch;\n      const fig = svgRectPrism(`${w} cm`, `${d} cm`, `${h} cm`, {cutCorner:true, cwLbl:`${cw}`, cdLbl:`${cd}`, chLbl:`${ch}`});\n      const mc = mcFrom(vol, [vol-12, vol-6, vol+6, vol+12], x=>`$${x}\\\\,\\\\mathrm{cm}^{3}$`);\n      return {\n        stem: `다음 그림에서 직육면체의 일부를 잘라 내어 만든 입체도형의 부피를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `전체 부피 $${w*d*h}$에서 잘라 낸 부분 $${cw*cd*ch}$을 빼면 $${vol}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3010":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(2, 6), h = randInt(4, 9);\n      const a = 2 * r * r + 2 * r * h;\n      const s1 = svgShape2D('circle').replace('</svg>', svgText(55, 48, `반지름 ${r}`, {size:11}) + '</svg>');\n      const s2 = svgShape2D('rect').replace('</svg>', svgText(55, 86, `${2*r} cm`, {size:11}) + svgText(92, 48, `${h} cm`, {size:11}) + '</svg>');\n      const fig = svgPanelRow([s1, s2], ['수직 단면', '축 포함 단면'], {cellW:150, cellH:120});\n      return {\n        stem: `다음 그림은 회전체를 회전축에 수직인 평면과 회전축을 포함하는 평면으로 자른 단면을 나타낸다. 이 회전체의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `반지름 $${r}\\\\,\\\\mathrm{cm}$, 높이 $${h}\\\\,\\\\mathrm{cm}$인 원기둥이므로 겉넓이는 $2\\\\pi\\\\times${r}^2+2\\\\pi\\\\times${r}\\\\times${h}=${a}\\\\pi$에서 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3011":"return (function() {\n                         \nconst _p_res = (function() {\nconst ang = pick([90, 120, 180]);\n      const r = randInt(3, 6);\n      const l = (r * 360) / ang;\n      const a = r * r + r * l;\n      const fig = svgSolidNet('cone', {rLbl:`${r} cm`, angLbl:`${ang}°`});\n      return {\n        stem: `다음 그림은 원뿔의 전개도이다. 이 원뿔의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `모선 $l$은 $2\\\\pi l\\\\times\\\\dfrac{${ang}}{360}=2\\\\pi\\\\times${r}$에서 $l=${l}\\\\,\\\\mathrm{cm}$이다.\\n따라서 겉넓이는 $\\\\pi\\\\times${r}^2+\\\\pi\\\\times${r}\\\\times${l}=${a}\\\\pi$에서 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3012":"return (function() {\n                         \nconst _p_res = (function() {\nconst b1 = randInt(4, 7), b2 = randInt(b1 + 2, 11), s = randInt(4, 8);\n      const ans = b1 * b1 + b2 * b2 + 2 * (b1 + b2) * s;\n      const fig = svgNGonFrustum(4, {topLbl:`${b1} cm`, botLbl:`${b2} cm`, slantLbl:`${s} cm`});\n      return {\n        stem: `다음 그림과 같이 옆면이 모두 합동인 정사각뿔대의 겉넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `두 밑면의 넓이 합은 $${b1}^2+${b2}^2=${b1*b1+b2*b2}$, 네 옆면의 넓이 합은 $4\\\\times\\\\dfrac{(${b1}+${b2})\\\\times${s}}{2}=${2*(b1+b2)*s}$이므로 겉넓이는 $${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3013":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 7);\n      const sa = 4 * r * r;\n      const fig = svgSphere(`${r} cm`, {cut:'1/4'});\n      const mc = piChoices(sa, [-25, -15, -5, 15].filter(v=>sa+v>0), '\\\\mathrm{cm}^{2}');\n      return {\n        stem: `다음 그림에서 반지름의 길이가 $${r}\\\\,\\\\mathrm{cm}$인 구의 $\\\\dfrac{1}{4}$을 잘라냈다. 이 입체도형의 겉넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `남은 구면 $\\\\dfrac{3}{4}\\\\times4\\\\pi\\\\times${r}^2=${3*r*r}\\\\pi$와 두 반원 절단면 $\\\\pi\\\\times${r}^2$을 더하면 $${sa}\\\\pi\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3014":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([6, 9, 12]);\n      const vCube = a * a * a;\n      const ans = vCube / 3;\n      const fig = svgRectPrism(`${a} cm`, `${a} cm`, `${a} cm`, {cornerTriCut:true, verts:true});\n      const mc = mcFrom(ans, [ans-24, ans-12, ans+12, ans+24], x=>`$${x}\\\\,\\\\mathrm{cm}^{3}$`);\n      return {\n        stem: `다음 그림과 같이 한 모서리의 길이가 $${a}\\\\,\\\\mathrm{cm}$인 정육면체의 네 꼭짓점 $A$, $C$, $F$, $H$를 네 꼭짓점으로 하는 사면체를 만들 때, 이 사면체의 부피를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `정육면체의 부피 $${a}^3=${vCube}$에서 합동인 네 귀퉁이 삼각뿔($\\\\dfrac{1}{6}\\\\times${vCube}$)을 빼면 $\\\\dfrac{1}{3}\\\\times${vCube}=${ans}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3015":"return (function() {\n                         \nconst _p_res = (function() {\nconst top = randInt(3, 5), bot = top + 3, hB = 4, side = 5, len = randInt(5, 10);\n      const areaB = ((top + bot) * hB) / 2;\n      const perim = top + bot + hB + side;\n      const ans = 2 * areaB + perim * len;\n      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, `${hB} cm`, `${side} cm`);\n      return {\n        stem: `다음 그림에서 기둥의 겉넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `밑면 사다리꼴의 넓이는 $${areaB}$, 둘레는 $${perim}$이므로 겉넓이는 $2\\\\times${areaB}+${perim}\\\\times${len}=${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3016":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = randInt(6, 11), s = randInt(7, 13);\n      const ans = a * a + 2 * a * s;\n      const fig = svgNGonPyramid(4, {baseLbl:`${a} cm`, slantLbl:`${s} cm`});\n      return {\n        stem: `다음 그림에서 뿔의 겉넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `밑면 넓이 $${a}^2=${a*a}$과 옆면 $4$개의 넓이 $4\\\\times\\\\dfrac{${a}\\\\times${s}}{2}=${2*a*s}$을 더하면 $${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3017":"return (function() {\n                         \nconst _p_res = (function() {\nconst b1 = randInt(3, 5), b2 = randInt(b1 + 2, 9), s = randInt(4, 7);\n      const sa = b1 * b1 + b2 * b2 + 2 * (b1 + b2) * s;\n      const fig = svgNGonFrustum(4, {topLbl:`${b1} cm`, botLbl:`${b2} cm`, slantLbl:`${s} cm`});\n      const mc = mcFrom(sa, [sa-24, sa-16, sa+8, sa+16], x=>`$${x}\\\\,\\\\mathrm{cm}^2$`);\n      return {\n        stem: `다음 그림에서 밑면이 정사각형인 사각뿔대의 겉넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `두 밑면 넓이 합 $${b1}^2+${b2}^2=${b1*b1+b2*b2}$와 옆면 $4$개의 넓이 합 $${2*(b1+b2)*s}$을 더하면 $${sa}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3018":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 6), l = randInt(5, 11);\n      const sa = r * r + r * l;\n      const fig = svgCone(`${r} cm`, '', 'l cm');\n      return {\n        stem: `다음 그림에서 원뿔의 겉넓이가 $${sa}\\\\pi\\\\,\\\\mathrm{cm}^2$이고 밑면의 반지름이 $${r}\\\\,\\\\mathrm{cm}$일 때, 모선의 길이를 구하시오.`,\n        figure: fig,\n        answer: String(l),\n        solution: `$\\\\pi\\\\times${r}^2+\\\\pi\\\\times${r}\\\\times l=${sa}\\\\pi$에서 $${r}l=${sa-r*r}$이므로 $l=${l}\\\\,\\\\mathrm{cm}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3019":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([2, 4, 6]);\n      const vol = r * r * r;                                \n      const fig = svgSphere(`${r} cm`, {cut:'1/4'});\n      const mc = piChoices(vol, [-16, -8, 8, 16].filter(v=>vol+v>0), '\\\\mathrm{cm}^{3}');\n      return {\n        stem: `다음 그림은 반지름이 $${r}\\\\,\\\\mathrm{cm}$인 구의 $\\\\dfrac{1}{4}$을 잘라 낸 입체도형이다. 이 입체도형의 부피를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `남은 부피는 구 전체 부피의 $\\\\dfrac{3}{4}$이므로 $\\\\dfrac{3}{4}\\\\times\\\\dfrac{4}{3}\\\\pi\\\\times${r}^3=${vol}\\\\pi\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3020":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 7);\n      const fig = svgSphere(`${r} cm`, {inscribedCone:true});\n      const mc = mcFrom('1:4', ['1:2', '1:3', '2:3', '3:4'], x=>`$${x}$`);\n      return {\n        stem: `다음 그림과 같이 밑면의 반지름이 $${r}\\\\,\\\\mathrm{cm}$인 원뿔이 반지름 $${r}\\\\,\\\\mathrm{cm}$인 구의 내부에 꼭 맞게 들어 있을 때, 원뿔과 구의 부피의 비를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `원뿔의 부피는 $\\\\dfrac{1}{3}\\\\pi r^3$, 구의 부피는 $\\\\dfrac{4}{3}\\\\pi r^3$이므로 부피의 비는 $1:4$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3021":"return (function() {\n                         \nconst _p_res = (function() {\nconst A = randInt(5, 10);\n      const ans = 6 * A * A;\n      const fig = svgRectPrism(`${A} cm`, `${A} cm`, `${A} cm`, {cutCorner:true, cwLbl:'a', cdLbl:'a', chLbl:'a'});\n      return {\n        stem: `다음 그림에서 한 모서리의 길이가 $${A}\\\\,\\\\mathrm{cm}$인 정육면체의 한 꼭짓점 부분에서 한 모서리의 길이가 $a\\\\,\\\\mathrm{cm}$인 정육면체를 잘라 냈다. 남은 입체도형의 겉넓이를 구하시오. (단, $a<${A}$)`,\n        figure: fig,\n        answer: String(ans),\n        solution: `잘라 내기 전후의 겉넓이가 같으므로 $6\\\\times${A}^2=${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3022":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([3, 4, 5, 6]), b = pick([4, 5, 6]), h = randInt(3, 8);\n      const vol = (a * b * h) / 2;\n      const fig = svgTriPrism(`${a} cm`, `${b} cm`, '', 'h cm');\n      return {\n        stem: `다음 그림에서 삼각기둥의 부피가 $${vol}\\\\,\\\\mathrm{cm}^{3}$일 때, 이 각기둥의 높이를 구하시오.`,\n        figure: fig,\n        answer: String(h),\n        solution: `$\\\\left(\\\\dfrac{1}{2}\\\\times${a}\\\\times${b}\\\\right)\\\\times h=${vol}$이므로 $${a*b/2}h=${vol}$, $h=${h}\\\\,\\\\mathrm{cm}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3023":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = randInt(5, 8), b = randInt(4, 7), h1 = randInt(3, 5), h2 = randInt(3, 6);\n      const ans = a * b * (h1 + h2);\n      const fig = svgMilkCarton(`${a} cm`, `${b} cm`, `물 ${h1} cm`, `빈 ${h2} cm`);\n      return {\n        stem: `다음 그림에서 [그림 $1$]과 같이 밑면이 가로 $${a}\\\\,\\\\mathrm{cm}$, 세로 $${b}\\\\,\\\\mathrm{cm}$인 우유갑 안에 높이가 $${h1}\\\\,\\\\mathrm{cm}$만큼 우유가 남아 있다. 우유갑을 거꾸로 하면 [그림 $2$]와 같이 우유가 없는 부분의 높이가 $${h2}\\\\,\\\\mathrm{cm}$가 된다. 우유갑 전체의 부피를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `우유갑 전체 높이는 $${h1}+${h2}=${h1+h2}\\\\,\\\\mathrm{cm}$와 같으므로 전체 부피는 $${a}\\\\times${b}\\\\times(${h1}+${h2})=${ans}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3024":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 4, 5]), k = pick([2, 3, 4]);\n      const l = r * k;\n      const ang = 360 / k;\n      const badAng = ang === 90 ? 120 : 90;\n      const sa = r * r + r * l;\n      const s1 = svgCone(`${r} cm`, '', `${l} cm`, {W:150, H:145});\n      const s2 = svgSolidNet('cone', {rLbl:'c cm', lLbl:'a cm', angLbl:'∠b', W:190, H:145});\n      const fig = svgPanelRow([s1, s2], ['원뿔', '전개도'], {cellW:185, cellH:160});\n      const bad = `$\\\\angle b$의 크기는 $${badAng}^\\\\circ$이다.`;\n      const trues = [\n        `$a$의 길이는 $${l}\\\\,\\\\mathrm{cm}$이다.`,\n        `$c$의 길이는 $${r}\\\\,\\\\mathrm{cm}$이다.`,\n        `전개도에서 부채꼴의 호의 길이는 $${2*r}\\\\pi\\\\,\\\\mathrm{cm}$이다.`,\n        `원뿔의 겉넓이는 $${sa}\\\\pi\\\\,\\\\mathrm{cm}^2$이다.`\n      ];\n      const mc = mcFrom(bad, trues);\n      return {\n        stem: `다음 그림에서 원뿔과 그 전개도에 대한 설명으로 옳지 않은 것을 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `$\\\\angle b=360^\\\\circ\\\\times\\\\dfrac{${r}}{${l}}=${ang}^\\\\circ$이므로 '${bad}'가 옳지 않다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3025":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(2, 5), l = randInt(r + 3, 12);\n      const sa = r * r + r * l;\n      const fig = svgRev2D('rt_tri', {wLbl:`${r} cm`, lLbl:`${l} cm`});\n      const mc = piChoices(sa, [-18, -9, 9, 18], '\\\\mathrm{cm}^{2}');\n      return {\n        stem: `다음 그림에서 평면도형을 직선 $l$을 회전축으로 하여 $1$회전 시킬 때 생기는 회전체의 겉넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `반지름 $${r}\\\\,\\\\mathrm{cm}$, 모선 $${l}\\\\,\\\\mathrm{cm}$인 원뿔이므로 겉넓이는 $\\\\pi\\\\times${r}^2+\\\\pi\\\\times${r}\\\\times${l}=${sa}\\\\pi\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3026":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([2, 3, 4, 5]);\n      const vol = a * a * a;\n      const fig = svgCubeNet(0);\n      const mc = mcFrom(vol, [vol+9, vol*2, vol*3, a*a*6].filter(v=>v!==vol), x=>`$${x}\\\\,\\\\mathrm{cm}^{3}$`);\n      return {\n        stem: `다음 그림에서 한 정사각형의 한 변의 길이가 $${a}\\\\,\\\\mathrm{cm}$인 전개도를 접어 만든 입체도형의 부피를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `접으면 한 모서리가 $${a}\\\\,\\\\mathrm{cm}$인 정육면체가 되므로 부피는 $${a}^3=${vol}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3027":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([6, 9, 12]);\n      const baseArea = (a * a) / 2;\n      const vol = (baseArea * a) / 3;\n      const fig = svgRectPrism(`${a} cm`, `${a} cm`, `${a} cm`, {innerPyramid:true, verts:true});\n      const mc = mcFrom(vol, [baseArea, vol*2, vol*3, a*a*a], x=>`$${x}\\\\,\\\\mathrm{cm}^{3}$`);\n      return {\n        stem: `다음 그림에서 한 모서리의 길이가 $${a}\\\\,\\\\mathrm{cm}$인 정육면체의 면 $EFGH$의 네 모서리의 중점을 연결한 사각형을 밑면으로 하고, 면 $ABCD$의 두 대각선의 교점을 꼭짓점으로 하는 입체도형의 부피를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `밑면의 넓이는 정사각형 넓이의 절반인 $\\\\dfrac{${a}^2}{2}=${baseArea}\\\\,\\\\mathrm{cm}^2$, 높이는 $${a}\\\\,\\\\mathrm{cm}$이다.\\n따라서 부피는 $\\\\dfrac{1}{3}\\\\times${baseArea}\\\\times${a}=${vol}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3028":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(4, 10);\n      const a = 2 * r * r;\n      const fig = svgSphere(`${r} cm`, {seam:true});\n      return {\n        stem: `다음 그림에서 야구공의 겉면은 합동인 두 개의 조각으로 이루어져 있다. 야구공을 반지름의 길이가 $${r}\\\\,\\\\mathrm{cm}$인 구로 생각할 때, 겉면을 이루는 조각 한 개의 넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$이면 $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `구의 겉넓이는 $4\\\\pi\\\\times${r}^2=${4*r*r}\\\\pi$이므로 한 조각의 넓이는 $2\\\\pi\\\\times${r}^2=${a}\\\\pi$에서 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3029":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([2, 4, 6, 8]);\n      const a = (7 * 4 * r * r) / 8 + (3 * r * r) / 4;\n      const fig = svgSphere(`${r} cm`, {cut:'1/8'});\n      return {\n        stem: `다음 그림에서 입체도형은 반지름의 길이가 $${r}\\\\,\\\\mathrm{cm}$인 구의 $\\\\dfrac{1}{8}$을 구의 중심을 지나도록 잘라 낸 것이다. 이 입체도형의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `남은 구면 $\\\\dfrac{7}{8}\\\\times4\\\\pi\\\\times${r}^2=${3.5*r*r}\\\\pi$와 사분원 절단면 $3$개의 넓이 합 $${0.75*r*r}\\\\pi$를 더하면 $${a}\\\\pi$에서 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3031":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 8), d = 2 * r;\n      const ans = r * r;\n      const fig = svgRev2D('semi', {dLbl:`${d} cm`});\n      const mc = piChoices(ans, [-ans/2, ans, ans*3, ans*7].map(v=>Math.round(v)).filter(v=>v>0&&v!==ans).map(v=>v-ans), '\\\\mathrm{cm}^{2}');\n      return {\n        stem: `다음 그림과 같이 지름의 길이가 $${d}\\\\,\\\\mathrm{cm}$인 반원을 직선 $l$을 회전축으로 하여 $1$회전 시킨 회전체를 평면으로 자르려고 한다. 그 단면의 넓이가 최대가 될 때의 넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `반지름이 $${r}\\\\,\\\\mathrm{cm}$인 구의 중심을 지나는 단면이 최대이므로 넓이는 $\\\\pi\\\\times${r}^2=${ans}\\\\pi\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3032":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = 6, b = 8, c = 10, h = randInt(4, 9);\n      const ans = a * b + (a + b + c) * h;\n      const fig = svgTriPrism(`${a} cm`, `${b} cm`, `${c} cm`, `${h} cm`);\n      return {\n        stem: `다음 그림과 같은 삼각기둥의 겉넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `두 밑면의 넓이 합은 $${a}\\\\times${b}=${a*b}$, 옆넓이는 $(${a}+${b}+${c})\\\\times${h}=${(a+b+c)*h}$이므로 겉넓이는 $${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3033":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 6), h = randInt(5, 11);\n      const sa = 2 * r * r + 2 * r * h;\n      const fig = svgCylinder(`${r} cm`, `${h} cm`);\n      const mc = piChoices(sa, [-32, -16, 16, 40], '\\\\mathrm{cm}^{2}');\n      return {\n        stem: `다음 그림과 같은 원기둥의 겉넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `원기둥의 겉넓이는 $2\\\\pi\\\\times${r}^2+2\\\\pi\\\\times${r}\\\\times${h}=${sa}\\\\pi\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3034":"return (function() {\n                         \nconst _p_res = (function() {\nconst top = randInt(4, 8), bot = randInt(top + 2, 12), hB = pick([4, 6]), len = randInt(5, 10);\n      const ans = ((top + bot) * hB * len) / 2;\n      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, '', '');\n      return {\n        stem: `다음 그림과 같은 사각기둥의 부피를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `사다리꼴 밑면의 넓이는 $\\\\dfrac{(${top}+${bot})\\\\times${hB}}{2}=${(top+bot)*hB/2}$이므로 부피는 $${(top+bot)*hB/2}\\\\times${len}=${ans}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3035":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = randInt(4, 8), s = randInt(5, 10);\n      const ans = a * a + 2 * a * s;\n      const fig = svgNGonPyramid(4, {baseLbl:`${a} cm`, slantLbl:`${s} cm`});\n      return {\n        stem: `다음 그림과 같은 사각뿔의 겉넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `밑면 넓이 $${a}^2=${a*a}$과 옆면 $4$개의 넓이 합 $${2*a*s}$을 더하면 $${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3036":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(5, 10), l = randInt(12, 25);\n      const lat = r * l;\n      const fig = svgCone(`${r} cm`, '', `${l} cm`);\n      const mc = piChoices(lat, [-30, -15, 25, 50], '\\\\mathrm{cm}^{2}');\n      return {\n        stem: `다음 그림과 같은 원뿔의 옆넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `원뿔의 옆넓이는 $\\\\pi\\\\times${r}\\\\times${l}=${lat}\\\\pi\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3037":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([3, 4, 6]), b = pick([4, 5, 6]), h = pick([6, 9, 12]);\n      const vol = (a * b * h) / 6;\n      const fig = svgTriPyramid(`${a} cm`, `${b} cm`, `${h} cm`);\n      const mc = mcFrom(vol, [vol/2, vol*2, vol+6, vol*3].filter(v=>Number.isInteger(v)&&v>0), x=>`$${x}\\\\,\\\\mathrm{cm}^{3}$`);\n      return {\n        stem: `다음 그림과 같은 삼각뿔의 부피를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `밑면의 넓이는 $\\\\dfrac{1}{2}\\\\times${a}\\\\times${b}=${a*b/2}$이므로 부피는 $\\\\dfrac{1}{3}\\\\times${a*b/2}\\\\times${h}=${vol}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3038":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(4, 9);\n      const sa = 4 * r * r;\n      const fig = svgSphere(`${r} cm`);\n      const mc = piChoices(sa, [-128, -64, 64, 128].filter(v=>sa+v>0), '\\\\mathrm{cm}^{2}');\n      return {\n        stem: `다음 그림과 같은 구의 겉넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `구의 겉넓이는 $4\\\\pi\\\\times${r}^2=${sa}\\\\pi\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3039":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 6, 9]);\n      const vol = (2 * Math.pow(r, 3)) / 3;\n      const fig = svgSphere(`${r} cm`, {hemi:true});\n      const mc = piChoices(vol, [-72, -36, 36, 72].filter(v=>vol+v>0), '\\\\mathrm{cm}^{3}');\n      return {\n        stem: `다음 그림과 같은 반구의 부피를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `반구의 부피는 $\\\\dfrac{2}{3}\\\\pi\\\\times${r}^3=${vol}\\\\pi\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3040":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = randInt(2, 5), r2 = randInt(r1 + 2, 8), h = randInt(4, 8);\n      const ans = (r1 + r2) * h;\n      const fig = svgRev2D('trap', {topLbl:`${r1} cm`, botLbl:`${r2} cm`, hLbl:`${h} cm`});\n      const mc = mcFrom(ans, [ans-10, ans-6, ans+6, ans+10], x=>`$${x}\\\\,\\\\mathrm{cm}^{2}$`);\n      return {\n        stem: `다음 그림에서 평면도형을 직선 $l$을 회전축으로 하여 $1$회전 시킨 회전체를 회전축을 포함하는 평면으로 자를 때, 그 단면의 넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `단면은 평행한 변이 $${2*r1}\\\\,\\\\mathrm{cm}$, $${2*r2}\\\\,\\\\mathrm{cm}$이고 높이가 $${h}\\\\,\\\\mathrm{cm}$인 사다리꼴이므로 넓이는 $${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3041":"return (function() {\n                         \nconst _p_res = (function() {\nconst w = randInt(4, 8), d = randInt(3, 7), h = randInt(4, 8);\n      const ans = 2 * (w * d + w * h + d * h);\n      const fig = svgRectPrism(`${w} cm`, `${d} cm`, `${h} cm`);\n      return {\n        stem: `다음 그림에서 사각기둥의 겉넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `겉넓이는 $2(${w}\\\\times${d}+${w}\\\\times${h}+${d}\\\\times${h})=${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3042":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(2, 5), h = randInt(4, 9);\n      const a = 2 * r * r + 2 * r * h;\n      const fig = svgRev2D('rect', {wLbl:`${r} cm`, hLbl:`${h} cm`});\n      return {\n        stem: `다음 그림에서 직사각형을 직선 $l$을 축으로 하여 $1$회전 시킬 때 생기는 회전체의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `원기둥의 반지름은 $${r}\\\\,\\\\mathrm{cm}$, 높이는 $${h}\\\\,\\\\mathrm{cm}$이므로 겉넓이는 $2\\\\pi\\\\times${r}^2+2\\\\pi\\\\times${r}\\\\times${h}=${a}\\\\pi$에서 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3043":"return (function() {\n                         \nconst _p_res = (function() {\nconst w = randInt(6, 10), d = randInt(5, 9), h = randInt(6, 10);\n      const cw = randInt(2, 4), cd = randInt(2, 4);\n      const ans = (w * d - cw * cd) * h;\n      const fig = svgRectPrism(`${w} cm`, `${d} cm`, `${h} cm`, {cutCorner:true, cwLbl:`${cw}`, cdLbl:`${cd}`, chLbl:`${h}`});\n      return {\n        stem: `다음 그림에서 직육면체를 밑면에 수직인 평면으로 잘라내고 남은 입체도형의 부피를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `남은 밑면의 넓이는 $${w}\\\\times${d}-${cw}\\\\times${cd}=${w*d-cw*cd}\\\\,\\\\mathrm{cm}^2$이므로 부피는 $${w*d-cw*cd}\\\\times${h}=${ans}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3044":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = randInt(2, 3), h1 = randInt(2, 5), r2 = randInt(r1 + 1, 6), h2 = randInt(4, 8);\n      const vol = r1 * r1 * h1 + r2 * r2 * h2;\n      const fig = svgComposite('step_cyl', {r1Lbl:`${r1} cm`, h1Lbl:`${h1} cm`, r2Lbl:`${r2} cm`, h2Lbl:`${h2} cm`});\n      const mc = piChoices(vol, [-16, -8, 8, 16], '\\\\mathrm{cm}^{3}');\n      return {\n        stem: `다음 그림에서 입체도형의 부피를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `큰 원기둥($\\\\pi\\\\times${r2}^2\\\\times${h2}=${r2*r2*h2}\\\\pi$)과 작은 원기둥($\\\\pi\\\\times${r1}^2\\\\times${h1}=${r1*r1*h1}\\\\pi$)의 부피 합은 $${vol}\\\\pi\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3045":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = randInt(5, 9), s = randInt(6, 12);\n      const sa = a * a + 2 * a * s;\n      const fig = svgNGonPyramid(4, {baseLbl:`${a} cm`, slantLbl:`${s} cm`});\n      const mc = mcFrom(sa, [sa-24, sa-16, sa+16, sa+32], x=>`$${x}\\\\,\\\\mathrm{cm}^{2}$`);\n      return {\n        stem: `다음 그림에서 정사각뿔의 겉넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `밑면 넓이 $${a}^2=${a*a}$과 옆면 $4$개의 넓이 합 $${2*a*s}$을 더하면 $${sa}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3046":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(2, 5), l = randInt(6, 12);\n      const a = r * r + r * l;\n      const fig = svgSolidNet('cone', {lLbl:`${l} cm`, arcLbl:`${2*r}π cm`});\n      return {\n        stem: `다음 그림에서 전개도로 만들어지는 원뿔의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `부채꼴의 호 길이가 $${2*r}\\\\pi\\\\,\\\\mathrm{cm}$이므로 밑면의 반지름은 $${r}\\\\,\\\\mathrm{cm}$이다.\\n겉넓이는 $\\\\pi\\\\times${r}^2+\\\\pi\\\\times${r}\\\\times${l}=${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3047":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = randInt(2, 4), r2 = randInt(r1 + 2, 8), l = randInt(4, 8);\n      const sa = r1 * r1 + r2 * r2 + (r1 + r2) * l;\n      const fig = svgConeFrustum(`${r1} cm`, `${r2} cm`, '', `${l} cm`);\n      const mc = piChoices(sa, [-12, -6, 6, 12], '\\\\mathrm{cm}^{2}');\n      return {\n        stem: `다음 그림에서 원뿔대의 겉넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `두 밑면 넓이 합 $(${r1}^2+${r2}^2)\\\\pi=${r1*r1+r2*r2}\\\\pi$와 옆넓이 $\\\\pi(${r1}+${r2})\\\\times${l}=${(r1+r2)*l}\\\\pi$를 더하면 $${sa}\\\\pi\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3048":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 6), h = pick([3, 6, 9, 12]);\n      const a = (r * r * h) / 3;\n      const fig = svgCone(`${r} cm`, `${h} cm`, '');\n      return {\n        stem: `다음 그림에서 원뿔의 부피가 $a\\\\pi\\\\,\\\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `원뿔의 부피는 $\\\\dfrac{1}{3}\\\\pi\\\\times${r}^2\\\\times${h}=${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3049":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = pick([4, 6]), r2 = r1 / 2, h1 = pick([3, 6, 9]);\n      const x = (r1 * r1 * h1) / (3 * r2 * r2);\n      const s1 = svgCone(`${r1} cm`, `${h1} cm`, '', {W:160, H:150});\n      const s2 = svgCylinder(`${r2} cm`, 'x cm', {W:150, H:150, rx:30, ry:10});\n      const fig = svgPanelRow([s1, s2], ['원뿔', '원기둥'], {cellW:165, cellH:165});\n      return {\n        stem: `다음 그림에서 두 입체도형의 부피가 같을 때, $x$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(x),\n        solution: `$\\\\dfrac{1}{3}\\\\pi\\\\times${r1}^2\\\\times${h1}=\\\\pi\\\\times${r2}^2\\\\times x$이므로 $${r1*r1*h1/3}=${r2*r2}x$, $x=${x}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3050":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = randInt(2, 5), r2 = randInt(r1 + 1, 8), h = randInt(4, 8);\n      const ans = (r1 + r2) * h;\n      const fig = svgRev2D('trap', {topLbl:`${r1} cm`, botLbl:`${r2} cm`, hLbl:`${h} cm`});\n      return {\n        stem: `다음 그림에서 평면도형을 직선 $l$을 축으로 $1$회전시켜 만든 입체도형을 회전축을 포함하는 평면으로 자를 때 생기는 단면의 넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `단면은 평행한 두 변이 $${2*r1}\\\\,\\\\mathrm{cm}$, $${2*r2}\\\\,\\\\mathrm{cm}$이고 높이가 $${h}\\\\,\\\\mathrm{cm}$인 사다리꼴이므로 넓이는 $${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3052":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 6), h = randInt(4, 9);\n      const sa = 2 * r * r + 2 * r * h;\n      const fig = svgCylinder(`${r} cm`, `${h} cm`);\n      const mc = piChoices(sa, [-24, -12, 12, 24], '\\\\mathrm{cm}^{2}');\n      return {\n        stem: `다음 그림과 같은 원기둥의 겉넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `원기둥의 겉넓이는 $2\\\\pi\\\\times${r}^2+2\\\\pi\\\\times${r}\\\\times${h}=${sa}\\\\pi\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3053":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = 5, b = 12, c = 13, h = randInt(6, 13);\n      const ans = (a * b * h) / 2;\n      const fig = svgSolidNet('tri_prism', {aLbl:`${a}`, bLbl:`${b}`, cLbl:`${c}`, hLbl:`${h}`});\n      return {\n        stem: `다음 그림과 같은 전개도로 만들어지는 삼각기둥의 부피를 구하시오. (단, 단위는 $\\\\mathrm{cm}$)`,\n        figure: fig,\n        answer: String(ans),\n        solution: `밑면 직각삼각형의 넓이는 $\\\\dfrac{1}{2}\\\\times${a}\\\\times${b}=30\\\\,\\\\mathrm{cm}^2$이므로 부피는 $30\\\\times${h}=${ans}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3054":"return (function() {\n                         \nconst _p_res = (function() {\nconst b1 = randInt(2, 4), b2 = randInt(b1 + 2, 7), s = randInt(3, 6);\n      const sa = b1 * b1 + b2 * b2 + 2 * (b1 + b2) * s;\n      const fig = svgNGonFrustum(4, {topLbl:`${b1} cm`, botLbl:`${b2} cm`, slantLbl:`${s} cm`});\n      const mc = mcFrom(sa, [sa-25, sa-9, sa+16, sa+34], x=>`$${x}\\\\,\\\\mathrm{cm}^{2}$`);\n      return {\n        stem: `다음 그림과 같은 사각뿔대의 겉넓이를 고르시오. (단, 옆면은 모두 합동이다.)`,\n        figure: fig,\n        ...mc,\n        solution: `두 밑면 넓이 합 $${b1}^2+${b2}^2=${b1*b1+b2*b2}$와 네 옆면 넓이 합 $${2*(b1+b2)*s}$을 더하면 $${sa}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3055":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([3, 5, 6]), h = pick([9, 12, 15]);\n      const vol = (a * a * h) / 3;\n      const fig = svgNGonPyramid(4, {baseLbl:`${a} cm`, hLbl:'h cm'});\n      const mc = mcFrom(h, [h-2, h-1, h+1, h+2], x=>`$${x}\\\\,\\\\mathrm{cm}$`);\n      return {\n        stem: `다음 그림과 같이 밑면이 한 변의 길이가 $${a}\\\\,\\\\mathrm{cm}$인 정사각형이고 부피가 $${vol}\\\\,\\\\mathrm{cm}^{3}$인 사각뿔의 높이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `$\\\\dfrac{1}{3}\\\\times${a}^2\\\\times h=${vol}$이므로 $h=${h}\\\\,\\\\mathrm{cm}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3056":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 6, 9]);\n      const a = (4 * Math.pow(r, 3)) / 3;\n      const fig = svgSphere(`${r} cm`);\n      return {\n        stem: `다음 그림과 같은 구의 부피가 $a\\\\pi\\\\,\\\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `구의 부피는 $\\\\dfrac{4}{3}\\\\pi\\\\times${r}^3=${a}\\\\pi\\\\,\\\\mathrm{cm}^3$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3057":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = pick([2, 3, 4]), k = pick([2, 3, 4]);\n      const r2 = r1 * k;\n      const c = `1:${k*k*k}`;\n      const w = [...new Set([`1:${k}`, `1:${k*k}`, `1:${2*k*k}`, `1:${k*k*k+9}`, `1:${k*k+2}`].filter(x => x !== c))].slice(0, 4);\n      const fig = svgPanelRow([svgSphere(`${r1} cm`,{W:135,H:135,rPx:24}), svgSphere(`${r2} cm`,{W:150,H:135,rPx:44})], ['작은 구','큰 구'], {cellW:155, cellH:150});\n      const mc = mcFrom(c, w, x=>`$${x}$`);\n      return {\n        stem: `다음 그림과 같이 구의 반지름이 각각 $${r1}\\\\,\\\\mathrm{cm}$, $${r2}\\\\,\\\\mathrm{cm}$인 두 구의 부피의 비를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `반지름의 비가 $${r1}:${r2}=1:${k}$이므로 부피의 비는 $1^3:${k}^3=1:${k*k*k}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3058":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(4, 8);\n      const sa = 3 * r * r;\n      const fig = svgSphere(`${r} cm`, {hemi:true});\n      const mc = piChoices(sa, [-12, -6, 6, 12], '\\\\mathrm{cm}^{2}');\n      return {\n        stem: `다음 그림과 같은 반구의 겉넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `반구의 겉넓이는 $3\\\\pi\\\\times${r}^2=${sa}\\\\pi\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3059":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = randInt(3, 6), r2 = randInt(r1 + 2, 9), h = randInt(5, 9);\n      const ans = (r1 + r2) * h;\n      const fig = svgRev2D('trap', {topLbl:`${r1} cm`, botLbl:`${r2} cm`, hLbl:`${h} cm`});\n      return {\n        stem: `다음 그림과 같은 평면도형을 직선 $l$을 축으로 하여 $1$회전시킬 때 생기는 입체도형을 회전축을 포함하는 평면으로 잘랐다. 잘린 단면의 넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `단면은 밑변이 $${2*r1}\\\\,\\\\mathrm{cm}$, $${2*r2}\\\\,\\\\mathrm{cm}$이고 높이가 $${h}\\\\,\\\\mathrm{cm}$인 사다리꼴이므로 넓이는 $${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3060":"return (function() {\n                         \nconst _p_res = (function() {\nconst deg = pick([120, 216, 240]);\n      const r = deg === 216 ? 5 : 6;\n      const h = randInt(5, 10);\n      const vol = (r * r * h * deg) / 360;\n      if (!Number.isInteger(vol)) return null;\n      const fig = svgCylinder(`${r} cm`, `${h} cm`, {sectorDeg: deg});\n      const mc = piChoices(vol, [-50, -30, 50, 100].filter(v=>vol+v>0), '\\\\mathrm{cm}^{3}');\n      return {\n        stem: `다음 그림과 같은 입체도형의 부피를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `부채꼴 밑면의 넓이는 $\\\\pi\\\\times${r}^2\\\\times\\\\dfrac{${deg}}{360}$이므로 부피는 $\\\\pi\\\\times${r}^2\\\\times\\\\dfrac{${deg}}{360}\\\\times${h}=${vol}\\\\pi\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3061":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = pick([2, 3, 4]), r2 = r1 * 2, h = pick([3, 6]);\n      const vol = (h * (r2 * r2 + r2 * r1 + r1 * r1)) / 3;\n      const fig = svgConeFrustum(`${r1} cm`, `${r2} cm`, `${h} cm`, '');\n      const mc = piChoices(vol, [-56, -28, 36, 72].filter(v=>vol+v>0), '\\\\mathrm{cm}^{3}');\n      return {\n        stem: `다음 그림과 같은 입체도형의 부피를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `원뿔대의 부피는 $\\\\dfrac{1}{3}\\\\pi\\\\times${h}\\\\times(${r2}^2+${r2}\\\\times${r1}+${r1}^2)=${vol}\\\\pi\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3062":"return (function() {\n                         \nconst _p_res = (function() {\nconst b = randInt(4, 8), h = randInt(5, 10);\n      const ans = b * b + 2 * b * h;\n      const fig = svgSolidNet('sq_pyr', {bLbl:`${b} cm`, hLbl:`${h} cm`});\n      return {\n        stem: `다음 그림은 밑면이 정사각형이고 옆면은 모두 이등변삼각형으로 이루어진 정사각뿔의 전개도이다. 이 전개도로 만들어지는 정사각뿔의 겉넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `밑면의 넓이는 $${b}^2=${b*b}$, 네 옆면의 넓이 합은 $4\\\\times\\\\dfrac{${b}\\\\times${h}}{2}=${2*b*h}$이므로 겉넓이는 $${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3063":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 6]), h1 = randInt(3, 6), h2 = randInt(2, 4);\n      const a = (r * r * (h1 + h2)) / 3 - (r * r * h2) / 3;\n      const W=165, H=145, ax=48, y1=26, y2=88, y3=118;\n      const fig = svgWrap(W, H,\n        drawLine([ax,12],[ax,H-10]) + svgText(ax,10,'l',{italic:true}) +\n        `<polygon points=\"${ax},${y1} ${ax+48},${y2} ${ax},${y3}\" fill=\"#cbd5e1\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>` +\n        drawLine([ax,y2],[ax+48,y2],true,'#475569',1.1) +\n        svgText(ax+24,y2-5,`${r} cm`,{size:11}) + svgText(ax-15,(y1+y2)/2,`${h1} cm`,{size:11}) + svgText(ax-15,(y2+y3)/2,`${h2} cm`,{size:11})\n      );\n      return {\n        stem: `다음 그림과 같은 평면도형을 직선 $l$을 축으로 하여 $1$회전시킬 때 생기는 회전체의 부피가 $a\\\\pi\\\\,\\\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `바깥 원뿔(높이 $${h1+h2}\\\\,\\\\mathrm{cm}$)에서 안쪽 원뿔(높이 $${h2}\\\\,\\\\mathrm{cm}$)을 뺀 부피이므로 $\\\\dfrac{1}{3}\\\\pi\\\\times${r}^2\\\\times(${h1+h2}-${h2})=${a}\\\\pi$에서 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3064":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([4, 6, 8]);\n      const a = (7 * 4 * r * r) / 8 + (3 * r * r) / 4;\n      const fig = svgSphere(`${r} cm`, {cut:'1/8'});\n      return {\n        stem: `다음 그림은 반지름의 길이가 $${r}\\\\,\\\\mathrm{cm}$인 구의 $\\\\dfrac{1}{8}$을 잘라 낸 입체도형이다. 이 입체도형의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `남은 구면 $\\\\dfrac{7}{8}\\\\times4\\\\pi\\\\times${r}^2=${3.5*r*r}\\\\pi$와 사분원 절단면 $3$개의 넓이 합 $${0.75*r*r}\\\\pi$를 더하면 $${a}\\\\pi$에서 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3065":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 6]), h = pick([4, 6, 8, 9]);\n      const a = (2 * Math.pow(r, 3)) / 3 + (r * r * h) / 3;\n      const fig = svgComposite('hemi_cone', {rLbl:`${r} cm`, hLbl:`${h} cm`});\n      return {\n        stem: `다음 그림과 같이 반구와 원뿔을 붙여 놓은 입체도형의 부피가 $a\\\\pi\\\\,\\\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `반구의 부피 $\\\\dfrac{2}{3}\\\\pi\\\\times${r}^3=${2*Math.pow(r,3)/3}\\\\pi$와 원뿔의 부피 $\\\\dfrac{1}{3}\\\\pi\\\\times${r}^2\\\\times${h}=${r*r*h/3}\\\\pi$를 더하면 $${a}\\\\pi$에서 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3066":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = randInt(2, 4), h1 = randInt(3, 5), r2 = randInt(r1 + 2, 7), h2 = randInt(2, 4);\n      const ans = 2 * (r1 * h1 + r2 * h2);\n      const fig = svgRev2D('step_L', {});\n      const W=165, H=145, ax=48, y1=26, ym=72, y2=118;\n      const fig2 = svgWrap(W, H,\n        drawLine([ax,12],[ax,H-10]) + svgText(ax,10,'l',{italic:true}) +\n        `<polygon points=\"${ax},${y1} ${ax+26},${y1} ${ax+26},${ym} ${ax+50},${ym} ${ax+50},${y2} ${ax},${y2}\" fill=\"#cbd5e1\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>` +\n        svgText(ax+13,y1-5,`${r1} cm`,{size:11}) + svgText(ax+25,y2+15,`${r2} cm`,{size:11}) +\n        svgText(ax+40,(y1+ym)/2,`${h1} cm`,{size:11}) + svgText(ax+65,(ym+y2)/2,`${h2} cm`,{size:11})\n      );\n      const mc = mcFrom(ans, [ans-4, ans-2, ans+2, ans+4], x=>`$${x}\\\\,\\\\mathrm{cm}^{2}$`);\n      return {\n        stem: `다음 그림의 회전체를 회전축을 포함하는 평면으로 잘랐을 때 생기는 단면의 넓이를 고르시오.`,\n        figure: fig2,\n        ...mc,\n        solution: `단면은 가로 $${2*r1}\\\\,\\\\mathrm{cm}$, 세로 $${h1}\\\\,\\\\mathrm{cm}$인 직사각형과 가로 $${2*r2}\\\\,\\\\mathrm{cm}$, 세로 $${h2}\\\\,\\\\mathrm{cm}$인 직사각형의 합이므로 $${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3067":"return (function() {\n                         \nconst _p_res = (function() {\nconst w = randInt(4, 7), d = randInt(3, 6), h1 = randInt(3, 6);\n      const v1 = w * d * h1;\n      const a = pick([4, 6, 8]), b = pick([5, 6, 8]), h2 = randInt(8, 15);\n      const v2 = (a * b * h2) / 2;\n      const ans = v1 + v2;\n      const s1 = svgRectPrism(`${w} cm`, `${d} cm`, `${h1} cm`, {W:175,H:150,bw:64,bd:30,bh:54,cx:40,cy:120});\n      const s2 = svgTriPrism(`${a} cm`, `${b} cm`, '', `${h2} cm`, {W:175,H:150});\n      const fig = svgPanelRow([s1, s2], ['(1)', '(2)'], {cellW:185, cellH:160});\n      return {\n        stem: `다음 그림과 같은 두 기둥의 부피의 합을 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `직육면체의 부피는 $${w}\\\\times${d}\\\\times${h1}=${v1}$, 삼각기둥의 부피는 $\\\\dfrac{1}{2}\\\\times${a}\\\\times${b}\\\\times${h2}=${v2}$이다.\\n따라서 합은 $${v1}+${v2}=${ans}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3068":"return (function() {\n                         \nconst _p_res = (function() {\nconst A = randInt(7, 10), cw = randInt(2, 4), cd = randInt(2, 4);\n      const ans = A * A * A - cw * cd * A;\n      const fig = svgRectPrism(`${A} cm`, `${A} cm`, `${A} cm`, {cutCorner:true, cwLbl:`${cw}`, cdLbl:`${cd}`, chLbl:`${A}`});\n      return {\n        stem: `다음 그림은 한 모서리의 길이가 $${A}\\\\,\\\\mathrm{cm}$인 정육면체에서 밑면이 가로 $${cw}\\\\,\\\\mathrm{cm}$, 세로 $${cd}\\\\,\\\\mathrm{cm}$이고 높이가 $${A}\\\\,\\\\mathrm{cm}$인 직육면체를 잘라낸 입체도형이다. 이 입체도형의 부피를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `정육면체의 부피 $${A}^3=${A*A*A}$에서 잘라낸 직육면체의 부피 $${cw}\\\\times${cd}\\\\times${A}=${cw*cd*A}$을 빼면 $${ans}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3069":"return (function() {\n                         \nconst _p_res = (function() {\nconst A = randInt(6, 10), r = pick([2, 3]);\n      if (2 * r >= A) return null;\n      const a = A * A * A, b = r * r * A;\n      const ans = a + b;\n      const fig = svgRectPrism(`${A} cm`, `${A} cm`, `${A} cm`, {hole:'cyl', hrLbl:`${r} cm`});\n      return {\n        stem: `다음 그림은 한 모서리의 길이가 $${A}\\\\,\\\\mathrm{cm}$인 정육면체에서 밑면의 반지름의 길이가 $${r}\\\\,\\\\mathrm{cm}$이고 높이가 $${A}\\\\,\\\\mathrm{cm}$인 원기둥을 뚫은 입체도형이다. 이 입체도형의 부피가 $(a-b\\\\pi)\\\\,\\\\mathrm{cm}^{3}$이고 $a$, $b$가 자연수일 때, $a+b$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `부피는 $${A}^3-\\\\pi\\\\times${r}^2\\\\times${A}=${a}-${b}\\\\pi$이므로 $a=${a}$, $b=${b}$이다.\\n따라서 $a+b=${a}+${b}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3070":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = randInt(4, 7), x = randInt(6, 11);\n      const sa = a * a + 2 * a * x;\n      const fig = svgNGonPyramid(4, {baseLbl:`${a} cm`, slantLbl:'x cm'});\n      const mc = numChoices(x, [-2,-1,1,2]);\n      return {\n        stem: `다음 그림과 같이 밑면은 한 변의 길이가 $${a}\\\\,\\\\mathrm{cm}$인 정사각형이고 옆면은 모두 이등변삼각형으로 이루어진 정사각뿔의 겉넓이가 $${sa}\\\\,\\\\mathrm{cm}^{2}$일 때, $x$의 값을 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `$${a}^2+4\\\\times\\\\dfrac{${a}x}{2}=${sa}$이므로 $${2*a}x=${sa-a*a}$, $x=${x}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3071":"return (function() {\n                         \nconst _p_res = (function() {\nconst b1 = randInt(4, 6), b2 = randInt(b1 + 2, 10), s = randInt(4, 8);\n      const ans = b1 * b1 + b2 * b2 + 2 * (b1 + b2) * s;\n      const fig = svgNGonFrustum(4, {topLbl:`${b1} cm`, botLbl:`${b2} cm`, slantLbl:`${s} cm`});\n      return {\n        stem: `다음 그림과 같은 사각뿔대의 겉넓이를 구하시오. (단, 옆면은 모두 합동이다.)`,\n        figure: fig,\n        answer: String(ans),\n        solution: `두 밑면 넓이의 합 $${b1}^2+${b2}^2=${b1*b1+b2*b2}$와 네 옆면 넓이의 합 $4\\\\times\\\\dfrac{(${b1}+${b2})\\\\times${s}}{2}=${2*(b1+b2)*s}$을 더하면 $${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3072":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(4, 9);\n      const a = 3 * r * r;\n      const fig = svgSphere(`${r} cm`, {hemi:true});\n      return {\n        stem: `다음 그림과 같은 반구의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `반구의 겉넓이는 $3\\\\pi\\\\times${r}^2=${a}\\\\pi\\\\,\\\\mathrm{cm}^2$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3073":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 7), h = randInt(5, 11);\n      const ans = r * h;\n      const fig = svgCone(`${r} cm`, `${h} cm`, '');\n      const mc = mcFrom(ans, [ans-6, ans-3, ans+3, ans+6], x=>`$${x}\\\\,\\\\mathrm{cm}^{2}$`);\n      return {\n        stem: `다음 그림에서 원뿔을 회전축을 포함하는 평면으로 잘랐을 때 생기는 단면의 넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `단면은 밑변 $${2*r}\\\\,\\\\mathrm{cm}$, 높이 $${h}\\\\,\\\\mathrm{cm}$인 이등변삼각형이므로 넓이는 $\\\\dfrac{1}{2}\\\\times${2*r}\\\\times${h}=${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3074":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = randInt(3, 6), r2 = randInt(r1 + 2, 10), h = randInt(4, 8);\n      const ans = (r1 + r2) * h;\n      const fig = svgRev2D('trap', {topLbl:`${r1} cm`, botLbl:`${r2} cm`, hLbl:`${h} cm`});\n      return {\n        stem: `다음 그림에서 사다리꼴을 직선 $l$을 축으로 하여 $1$회전시켰다. 생기는 회전체를 회전축을 포함하는 평면으로 자를 때, 그 단면의 넓이를 $\\\\mathrm{cm}^{2}$ 단위로 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `단면은 평행한 두 변이 $${2*r1}\\\\,\\\\mathrm{cm}$, $${2*r2}\\\\,\\\\mathrm{cm}$이고 높이가 $${h}\\\\,\\\\mathrm{cm}$인 사다리꼴이므로 넓이는 $${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3075":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 6), h = randInt(6, 11);\n      const a = r * h + r * r;\n      const b = 2 * r * h;\n      const ans = a + b;\n      const fig = svgCylinder(`${r} cm`, `${h} cm`, {half:true});\n      return {\n        stem: `다음 그림에서 $a$, $b$가 자연수이고 반원기둥의 겉넓이가 $(a\\\\pi+b)\\\\,\\\\mathrm{cm}^{2}$일 때, $a+b$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `곡면과 양 끝 반원의 넓이 합은 $(${r}\\\\times${h}+${r}^2)\\\\pi=${a}\\\\pi$, 평평한 직사각형 면의 넓이는 $${2*r}\\\\times${h}=${b}$이다.\\n따라서 $a+b=${a}+${b}=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3076":"return (function() {\n                         \nconst _p_res = (function() {\nconst top = randInt(3, 6), bot = randInt(top + 2, 11), hB = pick([4, 6]), len = randInt(4, 8);\n      const a = ((top + bot) * hB * len) / 2;\n      const r = randInt(2, 5), hCyl = randInt(4, 8);\n      const b = r * r * hCyl;\n      const ans = a + b;\n      const s1 = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, '', '', {W:185, H:150});\n      const s2 = svgCylinder(`${r} cm`, `${hCyl} cm`, {W:155, H:150, rx:34, ry:10});\n      const fig = svgPanelRow([s1, s2], ['(가)', '(나)'], {cellW:185, cellH:165});\n      return {\n        stem: `다음 그림에서 (가)의 부피는 $a\\\\,\\\\mathrm{cm}^{3}$, (나)의 부피는 $b\\\\pi\\\\,\\\\mathrm{cm}^{3}$이다. $a$, $b$가 자연수일 때, $a+b$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `$a=\\\\dfrac{(${top}+${bot})\\\\times${hB}}{2}\\\\times${len}=${a}$, $b=${r}^2\\\\times${hCyl}=${b}$이므로 $a+b=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3077":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = pick([4, 6, 8]), r2 = pick([3, 4]);\n      if (r1 === r2) return null;\n      const k = randInt(1, 3);\n      const h1 = r2 * r2 * k, h2 = r1 * r1 * k;\n      const s1 = svgCylinder(`${r1} cm`, `${h1} cm`, {W:165, H:150, rx:40, ry:11});\n      const s2 = svgCylinder(`${r2} cm`, `h cm`, {W:155, H:150, rx:32, ry:10});\n      const fig = svgPanelRow([s1, s2], ['A', 'B'], {cellW:170, cellH:165});\n      return {\n        stem: `다음 그림에서 두 원기둥 $A$, $B$의 부피가 같을 때, $h$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(h2),\n        solution: `$\\\\pi\\\\times${r1}^2\\\\times${h1}=\\\\pi\\\\times${r2}^2\\\\times h$이므로 $h=${h2}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3078":"return (function() {\n                         \nconst _p_res = (function() {\nconst r2 = randInt(7, 10), d = randInt(2, 3), r1 = r2 - d;\n      const h2 = randInt(5, 8), h1 = randInt(4, 7);\n      const vol = r2 * r2 * h2 + r1 * r1 * h1;\n      const fig = svgComposite('step_cyl', {r1Lbl:`${r1} cm`, h1Lbl:`${h1} cm`, r2Lbl:`${r2} cm`, h2Lbl:`${h2} cm`});\n      const mc = piChoices(vol, [-25, -10, 15, 35], '\\\\mathrm{cm}^{3}');\n      return {\n        stem: `다음 그림에서 입체도형의 부피를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `아래 원기둥($\\\\pi\\\\times${r2}^2\\\\times${h2}=${r2*r2*h2}\\\\pi$)과 위 원기둥($\\\\pi\\\\times${r1}^2\\\\times${h1}=${r1*r1*h1}\\\\pi$)의 부피 합은 $${vol}\\\\pi\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3079":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 6), l = randInt(r + 3, 12);\n      const sa = r * r + r * l;\n      const fig = svgSolidNet('cone', {rLbl:`${r} cm`, lLbl:`${l} cm`});\n      const mc = piChoices(sa, [-10, -5, 5, 10], '\\\\mathrm{cm}^{2}');\n      return {\n        stem: `다음 그림에서 전개도로 만든 입체도형의 겉넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `원뿔의 겉넓이는 $\\\\pi\\\\times${r}^2+\\\\pi\\\\times${r}\\\\times${l}=${sa}\\\\pi\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3080":"return (function() {\n                         \nconst _p_res = (function() {\nconst a1 = pick([2, 3, 4]), b1 = pick([2, 3]), a2 = a1 * 2, b2 = b1 * 2;\n      const hSmall = pick([3, 6]), hBig = hSmall * 2;\n      const vBig = (a2 * b2 * hBig) / 3, vSmall = (a1 * b1 * hSmall) / 3;\n      const ans = vBig - vSmall;\n      const fig = svgNGonFrustum(4, {topLbl:`${a1}×${b1}`, botLbl:`${a2}×${b2}`, hLbl:`${hSmall} cm`});\n      return {\n        stem: `다음 그림에서 밑면이 직사각형이고 두 밑면의 가로·세로가 각각 $(${a1}\\\\,\\\\mathrm{cm}, ${b1}\\\\,\\\\mathrm{cm})$와 $(${a2}\\\\,\\\\mathrm{cm}, ${b2}\\\\,\\\\mathrm{cm})$이며 닮음비가 $1:2$인 사각뿔대의 높이가 $${hSmall}\\\\,\\\\mathrm{cm}$일 때, 부피를 $\\\\mathrm{cm}^{3}$ 단위로 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `큰 사각뿔(높이 $${hBig}\\\\,\\\\mathrm{cm}$)의 부피 $${vBig}$에서 작은 사각뿔(높이 $${hSmall}\\\\,\\\\mathrm{cm}$)의 부피 $${vSmall}$을 빼면 $${ans}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3081":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(4, 8);\n      const vol = r * r * r;\n      const fig = svgSphere('r cm', {cut:'1/4'});\n      const mc = mcFrom(r, [r-2, r-1, r+1, r+2], x=>`$${x}\\\\,\\\\mathrm{cm}$`);\n      return {\n        stem: `다음 그림에서 구의 $\\\\dfrac{1}{4}$을 잘라낸 입체도형의 부피가 $${vol}\\\\pi\\\\,\\\\mathrm{cm}^{3}$일 때, 구의 반지름의 길이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `남은 부피는 $\\\\dfrac{3}{4}\\\\times\\\\dfrac{4}{3}\\\\pi r^3=\\\\pi r^3=${vol}\\\\pi$이므로 $r=${r}\\\\,\\\\mathrm{cm}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3082":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 6]);\n      const vCyl = 6 * r * r * r;\n      const vOne = (4 * Math.pow(r, 3)) / 3;\n      const fig = svgCylinder('', '', {spheres:3, W:170, H:170});\n      const mc = piChoices(vOne, [-72, -36, 36, 72], '\\\\mathrm{cm}^{3}');\n      return {\n        stem: `다음 그림에서 부피가 $${vCyl}\\\\pi\\\\,\\\\mathrm{cm}^{3}$인 원기둥 안에 크기가 같은 $3$개의 구가 꼭 맞게 들어 있다. 구 $1$개의 부피를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `원기둥의 높이는 $6r$이므로 $6\\\\pi r^3=${vCyl}\\\\pi$에서 $r=${r}\\\\,\\\\mathrm{cm}$이다.\\n구 $1$개의 부피는 $\\\\dfrac{4}{3}\\\\pi\\\\times${r}^3=${vOne}\\\\pi\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3083":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = randInt(3, 6), r2 = randInt(r1 + 2, 9), h = randInt(6, 14);\n      const ans = (r1 + r2) * h;\n      const fig = svgRev2D('trap', {topLbl:`${r1} cm`, botLbl:`${r2} cm`, hLbl:`${h} cm`});\n      const mc = mcFrom(ans, [ans/2, ans*2, ans-42, ans+42].filter(v=>Number.isInteger(v)&&v>0), x=>`$${x}\\\\,\\\\mathrm{cm}^{2}$`);\n      return {\n        stem: `다음 그림에서 평면도형을 직선 $l$을 회전축으로 하여 한 바퀴 돌릴 때 생기는 회전체를 회전축을 포함하는 평면으로 잘랐을 때 생기는 단면의 넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `단면은 평행한 변이 $${2*r1}\\\\,\\\\mathrm{cm}$, $${2*r2}\\\\,\\\\mathrm{cm}$이고 높이가 $${h}\\\\,\\\\mathrm{cm}$인 사다리꼴이므로 넓이는 $${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3084":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 7), h = randInt(4, 10);\n      const a = 2 * r * r + 2 * r * h;\n      const fig = svgCylinder(`${r} cm`, `${h} cm`);\n      return {\n        stem: `다음 그림에서 밑면의 반지름의 길이가 $${r}\\\\,\\\\mathrm{cm}$이고 높이가 $${h}\\\\,\\\\mathrm{cm}$인 원기둥의 겉넓이를 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$라 할 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `원기둥의 겉넓이는 $2\\\\pi\\\\times${r}^2+2\\\\pi\\\\times${r}\\\\times${h}=${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3085":"return (function() {\n                         \nconst _p_res = (function() {\nconst top = randInt(2, 5), bot = top + 3, hB = 4, side = 5, len = randInt(5, 10);\n      const areaB = ((top + bot) * hB) / 2;\n      const perim = top + bot + hB + side;\n      const ans = 2 * areaB + perim * len;\n      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, `${hB} cm`, `${side} cm`);\n      return {\n        stem: `다음 그림에서 밑면이 사다리꼴인 사각기둥의 겉넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `밑면의 넓이는 $${areaB}$, 둘레는 $${perim}$이므로 겉넓이는 $2\\\\times${areaB}+${perim}\\\\times${len}=${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3086":"return (function() {\n                         \nconst _p_res = (function() {\nconst rIn = randInt(2, 4), w = randInt(2, 4), rOut = rIn + w, h = randInt(5, 10);\n      const a = (rOut * rOut - rIn * rIn) * h;\n      const fig = svgRev2D('rect_offset', {gLbl:`${rIn} cm`, wLbl:`${w} cm`, hLbl:`${h} cm`});\n      const mc = numChoices(a, [-120, -60, 60, 120].filter(v=>a+v>0));\n      return {\n        stem: `다음 그림에서 직사각형을 직선 $l$을 회전축으로 하여 한 바퀴 돌릴 때 생기는 회전체의 부피를 $a\\\\pi\\\\,\\\\mathrm{cm}^{3}$라 할 때, $a$의 값을 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `바깥 반지름 $${rOut}\\\\,\\\\mathrm{cm}$, 안쪽 반지름 $${rIn}\\\\,\\\\mathrm{cm}$, 높이 $${h}\\\\,\\\\mathrm{cm}$이므로 $a=${h}(${rOut}^2-${rIn}^2)=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3088":"return (function() {\n                         \nconst _p_res = (function() {\nconst r1 = randInt(2, 5), r2 = randInt(r1 + 1, 7);\n      const a = 4 * (r1 * r1 + r2 * r2);\n      const fig = svgPanelRow([svgSphere(`${r1} cm`,{W:135,H:135,rPx:28}), svgSphere(`${r2} cm`,{W:150,H:135,rPx:40})], ['(가)','(나)'], {cellW:155, cellH:150});\n      return {\n        stem: `다음 그림에서 두 구의 겉넓이를 합한 값이 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `두 구의 겉넓이 합은 $4\\\\pi(${r1}^2+${r2}^2)=${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3089":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 6, 9]);\n      const a = (2 * Math.pow(r, 3)) / 3;\n      const fig = svgSphere(`${r} cm`, {hemi:true});\n      return {\n        stem: `다음 그림에서 반구의 부피를 $a\\\\pi\\\\,\\\\mathrm{cm}^{3}$라 할 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `반구의 부피는 $\\\\dfrac{2}{3}\\\\pi\\\\times${r}^3=${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3090":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 6]);\n      const vCone = (2 * Math.pow(r, 3)) / 3;\n      const a = 2 * vCone;\n      const fig = svgCylinder('', '', {archimedes:true, W:170, H:165});\n      return {\n        stem: `다음 그림에서 원기둥 안에 구와 원뿔이 꼭 맞게 들어 있다. 원뿔의 부피가 $${vCone}\\\\pi\\\\,\\\\mathrm{cm}^{3}$일 때, 구의 부피를 $a\\\\pi\\\\,\\\\mathrm{cm}^{3}$라 하고 $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `원뿔과 구의 부피비는 $1:2$이므로 구의 부피는 $2\\\\times${vCone}\\\\pi=${a}\\\\pi$에서 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3091":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(4, 10);\n      const a = r * r;\n      return {\n        stem: `반지름의 길이가 $${r}\\\\,\\\\mathrm{cm}$인 구를 평면으로 자를 때 생기는 단면 중 가장 큰 단면의 넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$일 때, $a$의 값을 구하시오.`,\n        answer: String(a),\n        solution: `가장 큰 단면은 구의 중심을 지나는 반지름 $${r}\\\\,\\\\mathrm{cm}$인 원이므로 넓이는 $\\\\pi\\\\times${r}^2=${a}\\\\pi$에서 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3092":"return (function() {\n                         \nconst _p_res = (function() {\nconst top = randInt(3, 6), bot = top + 3, hB = 4, side = 5, len = randInt(6, 11);\n      const areaB = ((top + bot) * hB) / 2;\n      const perim = top + bot + hB + side;\n      const ans = 2 * areaB + perim * len;\n      const fig = svgTrapPrism(`${top} cm`, `${bot} cm`, `${hB} cm`, `${len} cm`, `${hB} cm`, `${side} cm`);\n      return {\n        stem: `다음 그림에서 사각기둥의 겉넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `밑면의 넓이는 $${areaB}$, 둘레는 $${perim}$이므로 겉넓이는 $2\\\\times${areaB}+${perim}\\\\times${len}=${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3093":"return (function() {\n                         \nconst _p_res = (function() {\nconst area = randInt(18, 42), h = randInt(5, 10);\n      const ans = area * h;\n      const fig = svgNGonPrism(5, {hLbl:`${h} cm`, baseLbl:`밑넓이: ${area} cm²`});\n      return {\n        stem: `다음 그림에서 밑넓이가 $${area}\\\\,\\\\mathrm{cm}^{2}$인 오각형을 밑면으로 하고 높이가 $${h}\\\\,\\\\mathrm{cm}$인 기둥의 부피를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `기둥의 부피는 $(\\\\text{밑넓이})\\\\times(\\\\text{높이})=${area}\\\\times${h}=${ans}\\\\,\\\\mathrm{cm}^3$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3094":"return (function() {\n                         \nconst _p_res = (function() {\nconst rIn = randInt(2, 4), w = randInt(2, 4), rOut = rIn + w, h = randInt(5, 9);\n      const sa = 2 * (rOut * rOut - rIn * rIn) + 2 * (rOut + rIn) * h;\n      const fig = svgRev2D('rect_offset', {gLbl:`${rIn} cm`, wLbl:`${w} cm`, hLbl:`${h} cm`});\n      const mc = piChoices(sa, [-20, -10, 10, 20], '\\\\mathrm{cm}^{2}');\n      return {\n        stem: `다음 그림에서 평면도형을 직선 $l$을 회전축으로 하여 한 바퀴 돌릴 때 생기는 회전체의 겉넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `바깥·안쪽 옆넓이 $2\\\\pi(${rOut}+${rIn})\\\\times${h}$와 두 고리 면 $2\\\\pi(${rOut}^2-${rIn}^2)$을 더하면 $${sa}\\\\pi\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3095":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = randInt(3, 6), l = randInt(r + 2, 11);\n      const sa = r * r + r * l;\n      const fig = svgCone(`${r} cm`, '', `${l} cm`);\n      const mc = piChoices(sa, [-4, -2, 2, 4], '\\\\mathrm{cm}^{2}');\n      return {\n        stem: `다음 그림에서 원뿔의 겉넓이를 고르시오.`,\n        figure: fig,\n        ...mc,\n        solution: `원뿔의 겉넓이는 $\\\\pi\\\\times${r}^2+\\\\pi\\\\times${r}\\\\times${l}=${sa}\\\\pi\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3096":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([3, 4, 6]), b = pick([3, 4, 5]), h = pick([9, 12, 15]);\n      const vol = (a * b * h) / 6;\n      const fig = svgTriPyramid(`${a} cm`, `${b} cm`, 'h cm');\n      return {\n        stem: `다음 그림에서 밑면이 직각삼각형인 삼각뿔의 부피가 $${vol}\\\\,\\\\mathrm{cm}^{3}$일 때, 삼각뿔의 높이를 구하시오.`,\n        figure: fig,\n        answer: String(h),\n        solution: `$\\\\dfrac{1}{3}\\\\times\\\\left(\\\\dfrac{1}{2}\\\\times${a}\\\\times${b}\\\\right)\\\\times h=${vol}$이므로 $h=${h}\\\\,\\\\mathrm{cm}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3097":"return (function() {\n                         \nconst _p_res = (function() {\nconst b = randInt(4, 8), h = randInt(5, 10);\n      const ans = b * b + 2 * b * h;\n      const fig = svgSolidNet('sq_pyr', {bLbl:`${b} cm`, hLbl:`${h} cm`});\n      return {\n        stem: `다음 그림에서 전개도의 모든 삼각형이 합동인 이등변삼각형일 때, 이 전개도로 만든 입체도형의 겉넓이를 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `밑면의 넓이 $${b}^2=${b*b}$과 네 옆면의 넓이 합 $4\\\\times\\\\dfrac{${b}\\\\times${h}}{2}=${2*b*h}$을 더하면 $${ans}\\\\,\\\\mathrm{cm}^2$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3098":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 6, 9]);\n      const a = 3 * r * r, b = (2 * Math.pow(r, 3)) / 3;\n      const ans = a + b;\n      const fig = svgSphere(`${r} cm`, {hemi:true});\n      return {\n        stem: `다음 그림에서 반지름의 길이가 $${r}\\\\,\\\\mathrm{cm}$인 구를 반으로 자른 입체도형의 겉넓이가 $a\\\\pi\\\\,\\\\mathrm{cm}^{2}$이고 부피가 $b\\\\pi\\\\,\\\\mathrm{cm}^{3}$일 때, $a+b$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(ans),\n        solution: `반구의 겉넓이는 $3\\\\pi\\\\times${r}^2=${a}\\\\pi$, 부피는 $\\\\dfrac{2}{3}\\\\pi\\\\times${r}^3=${b}\\\\pi$이므로 $a+b=${ans}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3099":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 6]), h = randInt(6, 12);\n      const a = (2 * Math.pow(r, 3)) / 3 + r * r * h;\n      const fig = svgComposite('hemi_cyl', {rLbl:`${r} cm`, hLbl:`${h} cm`});\n      return {\n        stem: `다음 그림에서 반구와 원기둥을 붙여 놓은 입체도형의 부피가 $a\\\\pi\\\\,\\\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `반구 $\\\\dfrac{2}{3}\\\\pi\\\\times${r}^3$과 원기둥 $\\\\pi\\\\times${r}^2\\\\times${h}$의 부피 합은 $${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3100":"return (function() {\n                         \nconst _p_res = (function() {\nconst r = pick([3, 6, 9]);\n      const sa = 4 * r * r;\n      const a = (4 * Math.pow(r, 3)) / 3;\n      return {\n        stem: `겉넓이가 $${sa}\\\\pi\\\\,\\\\mathrm{cm}^{2}$인 구의 부피가 $a\\\\pi\\\\,\\\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,\n        answer: String(a),\n        solution: `$4\\\\pi r^2=${sa}\\\\pi$이므로 반지름은 $r=${r}\\\\,\\\\mathrm{cm}$이다.\\n부피는 $\\\\dfrac{4}{3}\\\\pi\\\\times${r}^3=${a}\\\\pi$이므로 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_3101":"return (function() {\n                         \nconst _p_res = (function() {\nconst rIn = pick([2, 3]), d = pick([3, 6]);\n      const rOut = rIn + d;\n      const a = (4 * (Math.pow(rOut, 3) - Math.pow(rIn, 3))) / 3;\n      if (!Number.isInteger(a)) return null;\n      const fig = svgRev2D('semi_hollow', {r1Lbl:`${rIn} cm`, r2Lbl:`${rOut} cm`});\n      return {\n        stem: `다음 그림에서 속이 빈 반원을 직선 $l$을 회전축으로 하여 한 바퀴 돌릴 때 생기는 회전체의 부피가 $a\\\\pi\\\\,\\\\mathrm{cm}^{3}$일 때, $a$의 값을 구하시오.`,\n        figure: fig,\n        answer: String(a),\n        solution: `큰 구(반지름 $${rOut}\\\\,\\\\mathrm{cm}$)에서 작은 구(반지름 $${rIn}\\\\,\\\\mathrm{cm}$)를 뺀 부피이므로 $\\\\dfrac{4}{3}\\\\pi(${rOut}^3-${rIn}^3)=${a}\\\\pi$에서 $a=${a}$이다.`\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();"};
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
  const __SH = {"fb_2891":4017469659,"fb_2892":1605153762,"fb_2893":630000825,"fb_2894":650611115,"fb_2895":2666859335,"fb_2896":2975817191,"fb_2897":3529263860,"fb_2898":1578885246,"fb_2899":4097193453,"fb_2900":3569648416,"fb_2901":344201739,"fb_2902":2120040502,"fb_2903":1937425600,"fb_2904":1635773107,"fb_2905":2757200185,"fb_2906":2455854566,"fb_2907":2199049701,"fb_2908":253894050,"fb_2909":3481454461,"fb_2910":1198860246,"fb_2911":3740407669,"fb_2912":2155334619,"fb_2914":3268986582,"fb_2915":1910732773,"fb_2916":4125872889,"fb_2917":810018926,"fb_2918":1129216213,"fb_2919":613045921,"fb_2920":3975184391,"fb_2921":1018549966,"fb_2922":4209307512,"fb_2923":1923099320,"fb_2924":498356246,"fb_2925":2162933663,"fb_2926":3354645021,"fb_2927":151250243,"fb_2928":92756030,"fb_2929":2623585437,"fb_2930":2026100810,"fb_2931":1683521881,"fb_2932":4259909088,"fb_2933":1695516361,"fb_2934":1895044055,"fb_2935":539519939,"fb_2936":4214381817,"fb_2937":2863975732,"fb_2938":4176591895,"fb_2939":4138091582,"fb_2940":894042665,"fb_2941":2487110188,"fb_2942":627163390,"fb_2943":2588811445,"fb_2944":2125389817,"fb_2945":3064380235,"fb_2946":3003476774,"fb_2947":207222762,"fb_2948":1163775430,"fb_2949":268324972,"fb_2950":4236733343,"fb_2951":3635249284,"fb_2952":855617131,"fb_2953":846469034,"fb_2954":4267669645,"fb_2955":1193339759,"fb_2956":2227828041,"fb_2957":263441107,"fb_2959":519788651,"fb_2960":2447197332,"fb_2961":3422102870,"fb_2962":3500976434,"fb_2963":3631950909,"fb_2964":2540921185,"fb_2965":773937530,"fb_2966":2327442231,"fb_2967":2894591637,"fb_2968":1476160554,"fb_2969":660141858,"fb_2970":3266236781,"fb_2971":1970046835,"fb_2972":286885191,"fb_2973":839432851,"fb_2974":571652175,"fb_2975":3041252610,"fb_2976":3862337752,"fb_2977":2656951097,"fb_2978":2490060651,"fb_2979":3225028113,"fb_2980":2406285833,"fb_2981":2869923525,"fb_2982":2316146992,"fb_2983":59682415,"fb_2984":1609446316,"fb_2985":2680289334,"fb_2986":1085180908,"fb_2987":3299624702,"fb_2988":637788559,"fb_2989":1340642340,"fb_2990":2427207328,"fb_2991":49463620,"fb_2992":438180887,"fb_2993":1860704948,"fb_2994":2718584204,"fb_2995":3360093363,"fb_2996":3369506295,"fb_2997":2240827988,"fb_2998":516586040,"fb_2999":2809973841,"fb_3000":617401230,"fb_3001":208663606,"fb_3002":4214476152,"fb_3003":255781404,"fb_3004":3204806780,"fb_3005":1122036224,"fb_3006":1334063414,"fb_3007":2441955508,"fb_3008":748988699,"fb_3009":4261266740,"fb_3010":4083713534,"fb_3011":3711862967,"fb_3012":1488001989,"fb_3013":4277491207,"fb_3014":3241602708,"fb_3015":1121489937,"fb_3016":2010194088,"fb_3017":2329997860,"fb_3018":2371690254,"fb_3019":428838825,"fb_3020":2472260629,"fb_3021":1374097754,"fb_3022":550155970,"fb_3023":2974636378,"fb_3024":728843472,"fb_3025":1191968124,"fb_3026":4206952385,"fb_3027":2354703089,"fb_3028":1863605168,"fb_3029":210101987,"fb_3031":3229390574,"fb_3032":4191034685,"fb_3033":996591228,"fb_3034":1853003886,"fb_3035":26418914,"fb_3036":2067437623,"fb_3037":2584590368,"fb_3038":2845756139,"fb_3039":3901522718,"fb_3040":2515483428,"fb_3041":1203940962,"fb_3042":3853554316,"fb_3043":702429146,"fb_3044":1139466613,"fb_3045":411679305,"fb_3046":3829472421,"fb_3047":838391694,"fb_3048":3197581414,"fb_3049":2762870586,"fb_3050":1237440718,"fb_3052":3446366016,"fb_3053":3249466359,"fb_3054":3228275772,"fb_3055":1768607001,"fb_3056":358557197,"fb_3057":1488605335,"fb_3058":4012646930,"fb_3059":1920349973,"fb_3060":3606401289,"fb_3061":2931508069,"fb_3062":2254772385,"fb_3063":516054635,"fb_3064":2247823786,"fb_3065":2416433190,"fb_3066":1107341403,"fb_3067":3746505851,"fb_3068":996305013,"fb_3069":3598320524,"fb_3070":1109067551,"fb_3071":1116388872,"fb_3072":1041076012,"fb_3073":1559055710,"fb_3074":2552587848,"fb_3075":3401493197,"fb_3076":4126848733,"fb_3077":3807426309,"fb_3078":799869670,"fb_3079":3807445129,"fb_3080":3608697684,"fb_3081":3472405350,"fb_3082":1444077121,"fb_3083":1339395776,"fb_3084":2662406641,"fb_3085":537315834,"fb_3086":3450747016,"fb_3088":2463474626,"fb_3089":3448388600,"fb_3090":1675184389,"fb_3091":2632108524,"fb_3092":1734803697,"fb_3093":3106177636,"fb_3094":206397506,"fb_3095":2041626888,"fb_3096":1179910724,"fb_3097":3940610160,"fb_3098":874293440,"fb_3099":3182195115,"fb_3100":3111890316,"fb_3101":2274299246};
  REGISTER({unit:"m1_solidvol", types:__ids.map(id=>({id})), make(id,seed){ const key=String(id); if(!__fns[key]) throw Error('unknown class type '+key); const __callSeed=((Math.imul(seed>>>0,0x9e3779b1)^(__SH[key]>>>0))>>>0); __M.random=__rng(__callSeed); if(__H&&typeof __H.setSeed==='function')__H.setSeed(__callSeed); let raw=null; for(let attempt=0;attempt<20;attempt++){raw=__fns[key](__PT,__H,__G,seed);if(raw)break;} if(!raw) throw Error('empty class output after 20 attempts '+key); const make=()=>{const c0=raw.c??raw.choices??null,c=Array.isArray(c0)&&c0.length?c0.map(String):null;let a=raw.a??raw.answer;if(c){const s=String(a??'').trim(),ix='①②③④⑤'.indexOf(s);if(ix>=0)a=ix+1;else if(Number.isInteger(Number(a))&&Number(a)>=1&&Number(a)<=c.length)a=Number(a);else{const j=c.findIndex(x=>x.trim()===s);a=j>=0?j+1:a;}}else a=String(a??'');const f=raw.figure??raw.figure_svg??raw.svg??null;return {question:String(raw.q??raw.stem??raw.question??''),choices:c,answer:a,solution:String(raw.e??raw.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(f):f)};}; const g=__H&&typeof __H.guard==='function'?__H.guard({make:()=>make()}):null; return g?g.make(key,seed):make(); }});
}) (REGISTER);

// ==BLOCK B-end==
