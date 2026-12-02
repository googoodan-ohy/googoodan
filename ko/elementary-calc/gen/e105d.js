// ---- e105d
if(!CALLS['e105d']){CALLS['e105d']=1;try{
REGISTER((function (H) {
  const T = [];

  // 1쪽: 수 띠와 화살표로 1 작은 수, 1 큰 수 알아보기 (51~99)
  T.push({
    id: 'e105d01',
    name: '1 작은 수와 1 큰 수 (수 띠와 화살표)',
    pages: [1],
    level: 2,
    gen(R) {
      const n = R.int(51, 99);
      const prev = n - 1;
      const next = n + 1;
      const correct = `${prev}, ${next}, ${prev}, ${next}`;
      const wrongs = [
        `${next}, ${prev}, ${next}, ${prev}`,
        `${prev}, ${next}, ${next}, ${prev}`,
        `${next}, ${prev}, ${prev}, ${next}`,
        `${n - 2}, ${next}, ${n - 2}, ${next}`,
        `${prev}, ${n + 2}, ${prev}, ${n + 2}`,
        `${n - 10}, ${n + 10}, ${n - 10}, ${n + 10}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepOneFlowe103b',
          input: {
            mode: 'stripAndFlow',
            n: n,
            labels: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices,
        answer,
        solution: `$${n}$보다 $1$ 작은 수는 $${prev}$이고, $1$ 큰 수는 $${next}$이다. 따라서 ㉠과 ㉢에는 $${prev}$, ㉡과 ㉣에는 $${next}${H.josa(next, '이가')}$ 들어간다.`
      };
    }
  });

  // 2~3쪽: 1 작은 수와 1 큰 수를 화살표와 덧셈·뺄셈식으로 나타내기 (51~99)
  T.push({
    id: 'e105d02',
    name: '1 작은 수와 1 큰 수 (덧셈식과 뺄셈식)',
    pages: [2, 3],
    level: 2,
    gen(R) {
      const n = R.int(51, 99);
      const prev = n - 1;
      const next = n + 1;
      const correct = `${prev}, ${next}, ${next}, ${prev}`;
      const wrongs = [
        `${prev}, ${next}, ${prev}, ${next}`,
        `${next}, ${prev}, ${next}, ${prev}`,
        `${next}, ${prev}, ${prev}, ${next}`,
        `${n - 2}, ${next}, ${next}, ${n - 2}`,
        `${prev}, ${n + 2}, ${n + 2}, ${prev}`,
        `${n - 10}, ${n + 10}, ${n + 10}, ${n - 10}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepOneFlowe103b',
          input: {
            mode: 'bothWithEq',
            n: n,
            labels: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices,
        answer,
        solution: `$${n}$보다 $1$ 작은 수(㉠)는 $${n}-1=${prev}$(㉣)이고, $1$ 큰 수(㉡)는 $${n}+1=${next}$(㉢)이다.`
      };
    }
  });

  return {
    unit: 'e105d',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e105d',e)}}
