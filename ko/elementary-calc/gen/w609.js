// ---- w609
if(!CALLS['w609']){CALLS['w609']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 3단계): 세 자릿수 소수 한 자리 수 ÷ 두 자리 자연수 세로셈 (몫이 두 자릿수 소수 한 자리 수)
  T.push({
    id: 'w60901',
    name: '(소수 한 자리 수)÷(두 자리 자연수) 세로셈',
    pages: [1],
    level: 3,
    gen(R) {
      let d, q10, prod;
      while (true) {
        d = R.int(12, 39);
        q10 = R.int(111, 349);
        if (q10 % 10 === 0) continue;
        prod = d * q10;
        if (prod >= 1000 && prod < 10000) break;
      }
      const dividend = (prod / 10).toFixed(1);
      const ans = q10 / 10;
      return {
        question: '나눗셈을 하세요.',
        figure: {
          tool: 'drawDecLongDivE202H',
          input: { mode: 'simple', d: d, dividend: dividend }
        },
        answer: ans,
        solution: `$${dividend} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 2 (번호 2, 3, 4단계): 직사각형의 넓이와 가로가 주어질 때 세로 구하기 (몫이 소수 두 자리 수)
  T.push({
    id: 'w60902',
    name: '직사각형의 넓이와 가로로 세로 구하기',
    pages: [2, 3],
    level: 4,
    gen(R) {
      const pairs = [
        [8, 25], [8, 75], [12, 25], [12, 75],
        [16, 25], [16, 75], [24, 25], [24, 75],
        [28, 25], [28, 75], [32, 25], [32, 75],
        [36, 25], [36, 75], [16, 15], [16, 35],
        [16, 45], [16, 65], [16, 85], [24, 15],
        [24, 35], [24, 45], [24, 65], [24, 85],
        [12, 15], [12, 35], [12, 45], [12, 65],
        [12, 85], [28, 15], [28, 35], [28, 45]
      ];
      const [w, frac] = R.pick(pairs);
      const hInt = R.int(4, Math.min(14, w - 3));
      const h100 = hInt * 100 + frac;
      const area = (w * h100) / 100;
      const ans = h100 / 100;
      const fill = R.pick(['하늘', '파랑', '초록', '노랑', '분홍', '보라', '주황']);

      return {
        question: `직사각형의 넓이가 $${area}\\text{ cm}^2$일 때, 세로는 몇 $\\text{cm}$인지 구하세요.`,
        figure: {
          tool: 'drawGeoAreaE174H',
          input: {
            w: 360,
            h: 175,
            polys: [{ pts: [[70, 25], [290, 25], [290, 120], [70, 120]], fill: fill }],
            dims: [{ p1: [70, 120], p2: [290, 120], label: `${w} cm`, bulge: 26 }]
          }
        },
        answer: ans,
        solution: `(세로)$=$ (넓이)$\\div$(가로)$= ${area} \\div ${w} = ${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 3-1 (번호 4, 4단계): 자동차 연비 (몫의 소수 첫째 자리에 0이 있는 소수 나눗셈)
  T.push({
    id: 'w60903',
    name: '자동차가 휘발유 1 L로 갈 수 있는 거리 구하기',
    pages: [4],
    level: 4,
    gen(R) {
      const pairs = [
        [12, 5], [14, 5], [16, 5], [18, 5],
        [22, 5], [24, 5], [26, 5], [28, 5],
        [32, 5], [34, 5], [36, 5],
        [15, 2], [15, 4], [15, 6], [15, 8],
        [25, 2], [25, 4], [25, 6], [25, 8],
        [35, 2], [35, 4], [35, 6], [35, 8]
      ];
      const [L, c] = R.pick(pairs);
      const qInt = R.int(11, 19);
      const q100 = qInt * 100 + c;
      const dist = (L * q100) / 100;
      const ans = q100 / 100;
      const color = R.pick(['빨강', '파랑', '초록', '노랑', '주황', '보라']);

      return {
        question: `어느 자동차 회사에서 새로 개발한 친환경 자동차의 성능을 검사해 보니 휘발유 $${L}\\text{ L}$로 $${dist}\\text{ km}$를 간다고 합니다. 이 자동차가 휘발유 $1\\text{ L}$로 갈 수 있는 거리는 몇 $\\text{km}$인지 구하세요.`,
        figure: {
          tool: 'drawDecDivSceneE202H',
          input: { mode: 'car', color: color }
        },
        answer: ans,
        solution: `(휘발유 $1\\text{ L}$로 갈 수 있는 거리)$= ${dist} \\div ${L} = ${ans}(\\text{km})$이다.`
      };
    }
  });

  // 묶음 3-2 (번호 5, 4단계): 몫의 소수 첫째 자리에 0이 있는 (소수 두 자리 수)÷(한 자리 자연수) 문장제
  T.push({
    id: 'w60904',
    name: '몫에 0이 있는 (소수)÷(자연수) 실생활 문제',
    pages: [5],
    level: 4,
    gen(R) {
      const items = [
        { item: '설탕', container: '봉지', unit: '개' },
        { item: '밀가루', container: '봉지', unit: '개' },
        { item: '소금', container: '봉지', unit: '개' },
        { item: '쌀', container: '자루', unit: '개' },
        { item: '콩', container: '주머니', unit: '개' },
        { item: '찰흙', container: '상자', unit: '개' },
        { item: '감자', container: '상자', unit: '개' },
        { item: '고구마', container: '상자', unit: '개' }
      ];
      const sc = R.pick(items);
      const d = R.int(2, 9);
      const a = R.int(1, 9);
      const b = R.int(1, 9);
      const q100 = a * 100 + b;
      const total100 = q100 * d;
      const totalStr = (total100 / 100).toFixed(2);
      const ans = q100 / 100;

      return {
        question: `${sc.item} $${totalStr}\\text{ kg}$을 ${sc.container} $${d}$${sc.unit}에 똑같이 나누어 담았습니다. ${sc.container} 한 ${sc.unit}에 담은 ${sc.item}${H.josa(sc.item, '은는')} 몇 $\\text{kg}$인지 구하세요.`,
        answer: ans,
        solution: `(${sc.container} 한 ${sc.unit}에 담은 ${sc.item}의 양)$= ${totalStr} \\div ${d} = ${ans}(\\text{kg})$이다.`
      };
    }
  });

  return {
    unit: 'w609',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w609',e)}}
