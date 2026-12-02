// ---- e404c
if(!CALLS['e404c']){CALLS['e404c']=1;try{
REGISTER((function (H) {
  const T = [];

  T.push({
    id: 'e404c01',
    name: '받아내림이 없는 대분수의 뺄셈',
    pages: [1],
    level: 1,
    gen(R) {
      const d = R.int(4, 20);
      const w1 = R.int(2, 7);
      const w2 = R.int(1, w1 - 1);
      const n1 = R.int(2, d - 1);
      const n2 = R.int(1, n1 - 1);
      const wAns = w1 - w2;
      const nAns = n1 - n2;
      const borderColor = R.pick(['보라', '초록', '파랑', '검정']);

      const correct = `$${wAns}\\frac{${nAns}}{${d}}$`;
      const wrongs = [
        `$${wAns + 1}\\frac{${nAns}}{${d}}$`,
        `$${w1 + w2}\\frac{${nAns}}{${d}}$`,
        `$${wAns}\\frac{${Math.min(d - 1, n1 + n2)}}{${d}}$`,
        `$\\frac{${nAns}}{${d}}$`
      ];
      if (wAns > 1) wrongs.push(`$${wAns - 1}\\frac{${nAns}}{${d}}$`);
      if (nAns > 1) wrongs.push(`$${wAns}\\frac{${nAns - 1}}{${d}}$`);
      if (nAns + 1 < d) wrongs.push(`$${wAns}\\frac{${nAns + 1}}{${d}}$`);

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음을 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracDiagramE135H',
          input: {
            mode: 'box',
            expr: `${w1} ${n1}/${d} - ${w2} ${n2}/${d}`,
            borderColor: borderColor
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${w1}\\frac{${n1}}{${d}} - ${w2}\\frac{${n2}}{${d}} = (${w1} - ${w2}) + \\left(\\frac{${n1}}{${d}} - \\frac{${n2}}{${d}}\\right) = ${wAns}\\frac{${nAns}}{${d}}$이다.`
      };
    }
  });

  return {
    unit: 'e404c',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e404c',e)}}
