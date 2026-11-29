(()=>{})();
REGISTER(H.guard((function (H) {
  const T = [];

  ;

  ;

  T.push({
    id: 'eqapp03',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const mid = 2 * R.int(6, 25);
        const sum = 3 * mid;
        const cor = `$\\left(x-2\\right)+x+\\left(x+2\\right)=${sum}$`;
        const wr = [
          `$\\left(x-1\\right)+x+\\left(x+1\\right)=${sum}$`,
          `$x+\\left(x+2\\right)+\\left(x+4\\right)=${sum}$`,
          `$3x+2=${sum}$`,
          `$\\left(x-2\\right)+\\left(x+2\\right)=${sum}$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `연속하는 세 짝수의 합이 ${H.m(sum)}일 때, 가운데 자연수를 $x$라 하여 세운 방정식으로 옳은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `가운데 짝수를 $x$라 하면 연속하는 세 짝수는 $x-2$, $x$, $x+2$이므로 합에 대한 방정식은 ${cor}이다.`
        };
      } else if (mode === 1) {
        const mid = R.int(10, 80);
        const sum = 3 * mid;
        const askWhich = R.int(0, 2);
        const label = ['가장 작은 수', '가운데 수', '가장 큰 수'][askWhich];
        const ans = mid + (askWhich - 1);
        return {
          question: `연속하는 세 자연수의 합이 ${H.m(sum)}일 때, 세 자연수 중 ${label}를 구하세요.`,
          answer: ans,
          solution: `가운데 자연수를 $x$라 하면 $\\left(x-1\\right)+x+\\left(x+1\\right)=${sum}$에서 $3x=${sum}$, $x=${mid}$이다. 따라서 ${label}는 $${ans}$이다.`
        };
      } else {
        const isOdd = R.int(0, 1) === 0;
        const mid = isOdd ? 2 * R.int(7, 45) + 1 : 2 * R.int(7, 45);
        const sum = 3 * mid;
        const askWhich = R.int(0, 2);
        const label = ['가장 작은 수', '가운데 수', '가장 큰 수'][askWhich];
        const ans = mid + 2 * (askWhich - 1);
        const kind = isOdd ? '홀수' : '짝수';
        return {
          question: `연속하는 세 ${kind}의 합이 ${H.m(sum)}일 때, 세 ${kind} 중 ${label}를 구하세요.`,
          answer: ans,
          solution: `가운데 ${kind}를 $x$라 하면 $\\left(x-2\\right)+x+\\left(x+2\\right)=${sum}$에서 $x=${mid}$이므로 ${label}는 $${ans}$이다.`
        };
      }
    }
  });

  ;

  T.push({
    id: 'eqapp05',
    gen(R) {
      const [p1, p2] = R.pick([
        ['아버지', '아들'],
        ['어머니', '딸'],
        ['삼촌', '조카'],
        ['할머니', '손자']
      ]);
      const ans = R.int(2, 16);
      const k = R.int(2, 4);
      const cAge = R.int(4, 18);
      const pAge = k * (cAge + ans) - ans;
      if (R.int(0, 1) === 0) {
        const cor = `$${pAge}+x=${k}\\left(${cAge}+x\\right)$`;
        const wr = [
          `$${pAge}+x=${k}\\times ${cAge}+x$`,
          `$${k}\\left(${pAge}+x\\right)=${cAge}+x$`,
          `$${pAge}=${k}\\left(${cAge}+x\\right)$`,
          `$${pAge}-x=${k}\\left(${cAge}-x\\right)$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `현재 ${p1}의 나이는 $${pAge}$세, ${p2}의 나이는 $${cAge}$세입니다. $x$년 후 ${p1}의 나이가 ${p2}의 나이의 $${k}$배가 된다고 할 때, $x$에 대한 방정식으로 옳은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$x$년 후 ${p1}의 나이는 $\\left(${pAge}+x\\right)$세, ${p2}의 나이는 $\\left(${cAge}+x\\right)$세이므로 방정식을 세우면 ${cor}이다.`
        };
      } else {
        return {
          question: `현재 ${p1}의 나이는 $${pAge}$세이고, ${p2}의 나이는 $${cAge}$세입니다. ${p1}의 나이가 ${p2}의 나이의 $${k}$배가 되는 것은 몇 년 후인지 구하세요.`,
          answer: ans,
          solution: `$x$년 후에 ${p1}의 나이가 ${p2}의 나이의 $${k}$배가 된다고 하면 $${pAge}+x=${k}\\left(${cAge}+x\\right)$이므로 이를 풀면 $x=${ans}$이다.`
        };
      }
    }
  });

  ;

  ;

  T.push({
    id: 'eqapp08',
    gen(R) {
      const [item, unit] = R.pick([
        ['사탕', '개'],
        ['공책', '권'],
        ['볼펜', '자루'],
        ['사과', '개'],
        ['과자', '개']
      ]);
      const stu = R.int(5, 25);
      const a = R.int(2, 6), c = a + R.int(1, 3);
      const d = R.int(2, c * stu - a * stu - 2);
      const b = (c - a) * stu - d;
      const tot = a * stu + b;
      if (R.int(0, 1) === 0) {
        const cor = `$${a}x+${b}=${c}x-${d}$`;
        const wr = [
          `$${a}x-${b}=${c}x+${d}$`,
          `$${a}x+${b}=${c}x+${d}$`,
          `$${a}\\left(x+${b}\\right)=${c}\\left(x-${d}\\right)$`,
          `$${a}x-${b}=${c}x-${d}$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `학생들에게 ${H.m(item, '을를')} 나누어 주는데 $${a}$${unit}씩 나누어 주면 $${b}$${unit}가 남고, $${c}$${unit}씩 나누어 주면 $${d}$${unit}가 부족하다고 합니다. 학생 수를 $x$명이라 할 때, 방정식으로 옳은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${item}의 수는 $\\left(${a}x+${b}\\right)$${unit} 또는 $\\left(${c}x-${d}\\right)$${unit}로 나타낼 수 있으므로 ${cor}이다.`
        };
      } else {
        const askTot = R.int(0, 1) === 0;
        const ans = askTot ? tot : stu;
        return {
          question: `학생들에게 ${H.m(item, '을를')} 나누어 주는데 한 사람에게 $${a}$${unit}씩 나누어 주면 $${b}$${unit}가 남고, $${c}$${unit}씩 나누어 주면 $${d}$${unit}가 부족하다고 할 때, ${askTot ? item + '의 수' : '학생 수'}를 구하세요.`,
          answer: ans,
          solution: `학생 수를 $x$명이라 하면 $${a}x+${b}=${c}x-${d}$에서 $x=${stu}$이다. 따라서 학생 수는 $${stu}$명이고, ${item}의 수는 $${a}\\times ${stu}+${b}=${tot}$이다.`
        };
      }
    }
  });

  ;

  ;

  ;

  ;

  ;

  ;

  return {
    unit: 'm1_eqapp',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H)));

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

  const S_BRINE = [
    ['소금물', '소금'], ['설탕물', '설탕'], ['소금물', '천일염'], ['설탕물', '황설탕'], ['소금물', '구운 소금'],
    ['설탕물', '흑설탕'], ['소금물', '죽염'], ['설탕물', '백설탕'], ['소금물', '꽃소금'], ['소금물', '맛소금'],
    ['비커 A의 소금물', '소금'], ['비커 B의 소금물', '소금'], ['용기 A의 설탕물', '설탕'], ['용기 B의 설탕물', '설탕'], ['실험용 소금물', '소금'],
    ['실험용 설탕물', '설탕'], ['김장용 소금물', '소금'], ['절임용 소금물', '소금'], ['요리용 설탕물', '설탕'], ['시럽용 설탕물', '설탕'],
    ['플라스크의 소금물', '소금'], ['플라스크의 설탕물', '설탕'], ['유리병의 소금물', '소금'], ['유리병의 설탕물', '설탕'], ['수조의 소금물', '소금'],
    ['냄비의 소금물', '소금'], ['냄비의 설탕물', '설탕'], ['대야의 소금물', '소금'], ['통의 소금물', '소금'], ['통의 설탕물', '설탕'],
    ['컵 A의 소금물', '소금'], ['컵 B의 설탕물', '설탕'], ['그릇의 소금물', '소금'], ['그릇의 설탕물', '설탕']
  ];

  const S_DIST = [
    ['집', '학교', '걸어서', '뛰어서'], ['집', '도서관', '걸어서', '자전거를 타고'], ['집', '공원', '걸어서', '달려서'], ['집', '서점', '걸어서', '자전거를 타고'], ['학교', '도서관', '걸어서', '뛰어서'],
    ['집', '할머니 댁', '자전거를 타고', '버스를 타고'], ['집', '이모 댁', '걸어서', '자전거를 타고'], ['A 지점', 'B 지점', '걸어서', '뛰어서'], ['A 역', 'B 역', '자전거를 타고', '버스를 타고'], ['A 도시', 'B 도시', '버스를 타고', '열차를 타고'],
    ['출발점', '정상', '걸어서', '뛰어서'], ['산 입구', '약수터', '걸어서', '뛰어서'], ['마을', '읍내', '걸어서', '자전거를 타고'], ['숙소', '전망대', '걸어서', '자전거를 타고'], ['기숙사', '체육관', '걸어서', '뛰어서'],
    ['집', '문구점', '걸어서', '뛰어서'], ['집', '우체국', '걸어서', '자전거를 타고'], ['집', '수영장', '걸어서', '자전거를 타고'], ['학교', '박물관', '자전거를 타고', '버스를 타고'], ['집', '미술관', '자전거를 타고', '버스를 타고'],
    ['캠핑장', '계곡', '걸어서', '뛰어서'], ['선착장', '섬', '배를 타고', '보트를 타고'], ['입구', '대피소', '걸어서', '뛰어서'], ['광장', '분수대', '걸어서', '달려서'], ['본관', '별관', '걸어서', '뛰어서'],
    ['집', '할아버지 댁', '걸어서', '자전거를 타고'], ['집', '삼촌 댁', '자전거를 타고', '버스를 타고'], ['매표소', '휴게소', '걸어서', '뛰어서'], ['주차장', '전시관', '걸어서', '뛰어서'], ['정문', '후문', '걸어서', '달려서'],
    ['A 마을', 'B 마을', '걸어서', '자전거를 타고'], ['강변', '언덕', '걸어서', '자전거를 타고']
  ];

  ;

  ;

  ;

  const S_SHARE = [
    ['학생', '명', '볼펜', '자루'], ['학생', '명', '사탕', '개'], ['학생', '명', '공책', '권'], ['사람', '명', '사과', '개'],
    ['친구', '명', '과자', '개'], ['학생', '명', '연필', '자루'], ['아이', '명', '초콜릿', '개'], ['학생', '명', '지우개', '개'],
    ['조원', '명', '색연필', '자루'], ['회원', '명', '배지', '개'], ['학생', '명', '스티커', '장'], ['어린이', '명', '풍선', '개'],
    ['참가자', '명', '기념품', '개'], ['학생', '명', '도화지', '장'], ['사람', '명', '귤', '개'], ['친구', '명', '젤리', '개'],
    ['학생', '명', '색종이', '장'], ['원생', '명', '크레파스', '자루'], ['대원', '명', '손수건', '장'], ['학생', '명', '형광펜', '자루'],
    ['사람', '명', '배', '개'], ['친구', '명', '쿠키', '개'], ['학생', '명', '클립', '개'], ['아이', '명', '구슬', '개'],
    ['참가자', '명', '음료수', '병'], ['학생', '명', '연습장', '권'], ['사람', '명', '감', '개'], ['친구', '명', '사탕', '개'],
    ['학생', '명', '사인펜', '자루'], ['어린이', '명', '장난감', '개'], ['회원', '명', '수첩', '권'], ['조원', '명', '파일', '개']
  ];

  const S_AGE = [
    ['아버지', '아들'], ['어머니', '딸'], ['삼촌', '조카'], ['할머니', '손자'], ['할아버지', '손녀'], ['이모', '조카'], ['고모', '조카'],
    ['외삼촌', '조카'], ['큰아버지', '조카'], ['작은아버지', '조카'], ['아버지', '딸'], ['어머니', '아들'], ['할머니', '손녀'], ['할아버지', '손자'],
    ['외할머니', '외손자'], ['외할아버지', '외손녀'], ['외할머니', '외손녀'], ['외할아버지', '외손자'], ['큰어머니', '조카'], ['작은어머니', '조카'],
    ['선생님', '학생'], ['코치님', '선수'], ['관장님', '관원'], ['원장님', '원생'], ['경훈이의 할머니', '경훈이'], ['민수의 아버지', '민수'],
    ['지영이의 어머니', '지영이'], ['준호의 삼촌', '준호'], ['수진이의 이모', '수진이'], ['태호의 할아버지', '태호'], ['유리의 고모', '유리'], ['현우의 아버지', '현우']
  ];


  ;


  ;


  ;


  T.push({
    id: 'eqappx04',
    gen(R) {
      const sc = R.pick(S_BRINE);
      const [liquid, solid] = sc;
      const scene = liquid + '_' + solid;
      const pairs = [
        [320, 18, 16, 40], [280, 17, 14, 60], [300, 15, 6, 450], [150, 5, 3, 100], [450, 7, 21, -300],
        [300, 6, 12, -150], [500, 9, 15, -200], [400, 8, 20, -240], [600, 12, 15, -120], [100, 4, 10, -60],
        [600, 10, 12, -100], [300, 5, 6, -50], [450, 6, 9, -150], [200, 12, 8, 100], [400, 15, 12, 100],
        [500, 12, 10, 100], [250, 12, 10, 50], [360, 15, 12, 90]
      ];
      const [W1, c1, c2, dw] = R.pick(pairs);
      const W2 = W1 + dw;
      const salt = (W1 * c1) / 100;
      const isAdd = dw > 0;
      const absDw = Math.abs(dw);
      const form = R.int(0, 2);

      if (form === 0) {
        return {
          scene,
          question: `$${c1}\\%$의 ${liquid} $${W1}$ g에서 물을 ${isAdd ? '더 넣었더니' : '증발시켰더니'} $${c2}\\%$의 ${liquid}이 되었습니다. 변화 후의 ${liquid}의 총량은 몇 g인지 구하세요.`,
          answer: W2,
          solution: `${isAdd ? '더 넣은' : '증발시킨'} 물의 양을 $x$ g이라 하면 ${solid}의 양은 변하지 않으므로 $\\frac{${c1}}{100}\\times ${W1}=\\frac{${c2}}{100}\\left(${W1}${isAdd ? '+' : '-'}x\\right)$에서 $x=${absDw}$이다. 따라서 변화 후 ${liquid}의 양은 $${W1}${isAdd ? '+' : '-'}${absDw}=${W2}$(g)이다.`
        };
      } else if (form === 1) {
        const ans = c1 + salt;
        return {
          scene,
          question: `${liquid} $${W1}$ g에서 물 $${absDw}$ g을 ${isAdd ? '더 넣었더니' : '증발시켰더니'} $${c2}\\%$의 ${liquid}이 되었습니다. 처음 ${liquid}의 농도를 $a\\%$, 들어 있는 ${solid}의 양을 $b$ g이라 할 때, $a+b$의 값을 구하세요.`,
          answer: ans,
          solution: `변화 후 ${liquid}의 양은 $${W2}$ g이므로 들어 있는 ${solid}의 양은 $b=\\frac{${c2}}{100}\\times ${W2}=${salt}$이다. 처음 농도 $a=\\frac{${salt}}{${W1}}\\times 100=${c1}$이므로 $a+b=${ans}$이다.`
        };
      } else {
        const correct = `변화 전후 ${liquid}에 들어 있는 ${solid}의 양은 $${salt}$ g으로 일정하다.`;
        const wrongs = [
          `${isAdd ? '더 넣은' : '증발시킨'} 물의 양은 $${absDw + 20}$ g이다.`,
          `변화 후 ${liquid}의 전체 양은 $${W2 + 30}$ g이다.`,
          `변화 후 ${solid}의 양은 처음보다 $${Math.abs(c2 - c1)}$ g만큼 변한다.`,
          `처음 ${liquid}에 들어 있던 물의 양은 $${W1 - salt - 10}$ g이다.`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          scene,
          question: `농도가 $${c1}\\%$인 ${liquid} $${W1}$ g에서 물을 ${isAdd ? '더 넣어' : '증발시켜'} $${c2}\\%$의 ${liquid}을 만들었습니다. 다음 설명 중 옳은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `물만 이동하므로 ${solid}의 양은 $\\frac{${c1}}{100}\\times ${W1}=${salt}$(g)으로 일정하며, 변화 후 ${liquid}의 양은 $${W2}$ g, ${isAdd ? '더 넣은' : '증발시킨'} 물의 양은 $${absDw}$ g이다.`
        };
      }
    }
  });


  ;


  ;


  T.push({
    id: 'eqappx07',
    gen(R) {
      const sc = R.pick(S_DIST);
      const [p1, p2] = sc;
      const scene = p1 + '_' + p2;
      const form = R.int(0, 2);

      if (form === 0) {
        const pairs = [
          [5000, 100, 60, 60, 3000, 2000], [4000, 60, 80, 60, 1600, 2400], [860, 50, 80, 13, 300, 560],
          [1200, 60, 90, 16, 480, 720], [1500, 50, 100, 20, 500, 1000], [2000, 80, 120, 20, 800, 1200],
          [1000, 40, 60, 20, 400, 600], [1800, 60, 100, 22, 600, 1200]
        ];
        const [totD, v1, v2, totT, d1, d2] = R.pick(pairs);
        const t2 = d2 / v2;
        return {
          scene,
          question: `${p1}에서 ${p2}까지의 거리가 총 $${totD}$ m입니다. 처음에는 분속 $${v1}$ m로 걷다가 도중에 분속 $${v2}$ m로 이동하였더니 총 $${totT}$분이 걸렸습니다. 분속 $${v2}$ m로 이동한 시간은 몇 분인지 구하세요.`,
          answer: t2,
          solution: `분속 $${v2}$ m로 이동한 거리를 $x$ m라 하면 $\\frac{${totD}-x}{${v1}}+\\frac{x}{${v2}}=${totT}$에서 $x=${d2}$이다. 따라서 분속 $${v2}$ m로 이동한 시간은 $\\frac{${d2}}{${v2}}=${t2}$(분)이다.`
        };
      } else if (form === 1) {
        const pairs = [
          [2, 4, 2, 210, 4], [3, 4, 2, 240, 6], [3, 5, 2, 120, 3], [2, 3, 1, 140, 2],
          [4, 6, 3, 150, 4], [3, 6, 3, 150, 4], [4, 5, 1, 120, 4], [2, 5, 3, 180, 3]
        ];
        const [v1, v2, diffD, totMin, upD] = R.pick(pairs);
        const downD = upD + diffD;
        const totWalk = upD + downD;
        const hStr = totMin % 60 === 0 ? `$${totMin / 60}$시간` : `$${Math.floor(totMin / 60)}$시간 $${totMin % 60}$분`;
        return {
          scene,
          question: `등산을 하는데 올라갈 때는 시속 $${v1}$ km로 걷고, 내려올 때는 올라갈 때보다 $${diffD}$ km 더 먼 등산로를 시속 $${v2}$ km로 걸어서 총 ${hStr}${H.josa(hStr, '이가')} 걸렸습니다. 올라갈 때와 내려올 때 걸은 전체 거리는 몇 km인지 구하세요.`,
          answer: totWalk,
          solution: `올라간 거리를 $x$ km라 하면 내려온 거리는 $\\left(x+${diffD}\\right)$ km이므로 $\\frac{x}{${v1}}+\\frac{x+${diffD}}{${v2}}=\\frac{${totMin}}{60}$에서 $x=${upD}$이다. 따라서 걸은 전체 거리는 $${upD}+\\left(${upD}+${diffD}\\right)=${totWalk}$(km)이다.`
        };
      } else {
        const pairs = [
          [5000, 100, 60, 60, 3000, 2000], [4000, 60, 80, 60, 1600, 2400], [860, 50, 80, 13, 300, 560],
          [1200, 60, 90, 16, 480, 720], [1500, 50, 100, 20, 500, 1000], [2000, 80, 120, 20, 800, 1200]
        ];
        const [totD, v1, v2, totT, d1, d2] = R.pick(pairs);
        const diffDist = Math.abs(d1 - d2);
        return {
          scene,
          question: `${p1}에서 $${totD}$ m 떨어진 ${p2}에 가는데 처음에는 분속 $${v1}$ m로 이동하다가 중간에 분속 $${v2}$ m로 이동하여 총 $${totT}$분이 걸렸습니다. 분속 $${v1}$ m로 이동한 거리와 분속 $${v2}$ m로 이동한 거리의 차는 몇 m인지 구하세요.`,
          answer: diffDist,
          solution: `분속 $${v1}$ m로 간 거리를 $x$ m라 하면 $\\frac{x}{${v1}}+\\frac{${totD}-x}{${v2}}=${totT}$에서 $x=${d1}$이고, 분속 $${v2}$ m로 간 거리는 $${d2}$ m이다. 따라서 두 거리의 차는 $${diffDist}$ m이다.`
        };
      }
    }
  });


  ;


  ;


  ;


  T.push({
    id: 'eqappx11',
    gen(R) {
      const x = R.int(3, 18);
      const a = R.int(2, 5);
      const b = R.int(a + 1, 7);
      const c = R.int(2, 15);
      const d = (b - a) * x - c;
      const scene = 'num_' + x + '_' + a + '_' + b + '_' + c;
      const form = R.int(0, 2);

      if (form === 0) {
        const k = R.int(2, 4);
        const m = R.int(1, 10);
        const ans = k * x + m;
        return {
          scene,
          question: `어떤 수의 $${a}$배에 $${c}${H.josa(c, '을를')} 더한 수는 그 수의 $${b}$배보다 $${d}$만큼 작다고 합니다. 이 어떤 수의 $${k}$배에 $${m}${H.josa(m, '을를')} 더한 값을 구하세요.`,
          answer: ans,
          solution: `어떤 수를 $x$라 하면 $${a}x+${c}=${b}x-${d}$에서 $${b - a}x=${c + d}$, $x=${x}$이다. 따라서 어떤 수의 $${k}$배에 $${m}${H.josa(m, '을를')} 더한 값은 $${k}\\times ${x}+${m}=${ans}$이다.`
        };
      } else if (form === 1) {
        const p = R.int(1, 9);
        const q = R.int(2, 5);
        const r = R.int(q + 1, 7);
        const kVal = r * x - q * (x - p);
        return {
          scene,
          question: `어떤 수 $x$에서 $${p}${H.josa(p, '을를')} 뺀 후 $${q}$배 한 수는 $x$의 $${r}$배에서 상수 $k$를 뺀 수와 같습니다. 이 조건을 만족하는 어떤 수 $x$가 $${x}$일 때, 상수 $k$의 값을 구하세요.`,
          answer: kVal,
          solution: `문제의 뜻을 방정식으로 나타내면 $${q}\\left(x-${p}\\right)=${r}x-k$이다. 여기에 $x=${x}${H.josa(x, '을를')} 대입하면 $${q}\\times ${x - p}=${r * x}-k$이므로 $k=${r * x}-${q * (x - p)}=${kVal}$이다.`
        };
      } else {
        const m = R.pick([2, 3, 4]);
        const mult = R.int(2, 5);
        const numX = m * mult;
        const sub = R.int(2, 12);
        const k = R.int(2, 4);
        const diff = k * numX - numX / m - sub;
        const ans = numX / m;
        return {
          scene,
          question: `어떤 수의 $${k}$배에서 $${diff}${H.josa(diff, '을를')} 뺀 수는 어떤 수의 $\\frac{1}{${m}}$배보다 $${sub}$만큼 큽니다. 이 어떤 수의 $\\frac{1}{${m}}$배의 값을 구하세요.`,
          answer: ans,
          solution: `어떤 수를 $x$라 하면 $${k}x-${diff}=\\frac{1}{${m}}x+${sub}$에서 양변에 $${m}${H.josa(m, '을를')} 곱하여 풀면 $x=${numX}$이다. 따라서 구하는 값은 $\\frac{1}{${m}}\\times ${numX}=${ans}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'eqappx12',
    gen(R) {
      const kind = R.int(0, 2);
      const step = kind === 0 ? 1 : 2;
      const mid = kind === 0 ? R.int(10, 60) : (kind === 1 ? R.int(6, 40) * 2 : R.int(5, 39) * 2 + 1);
      const n1 = mid - step, n2 = mid, n3 = mid + step;
      const sum = n1 + n2 + n3;
      const label = ['자연수', '짝수', '홀수'][kind];
      const scene = label + '_' + mid;
      const form = R.int(0, 2);

      if (form === 0) {
        const ans = n1 * n3;
        return {
          scene,
          question: `연속하는 세 ${label}의 합이 $${sum}$일 때, 세 수 중 가장 작은 수와 가장 큰 수의 곱을 구하세요.`,
          answer: ans,
          solution: `가운데 ${label}를 $x$라 하면 세 수는 $x-${step}$, $x$, $x+${step}$이므로 합은 $3x=${sum}$에서 $x=${mid}$이다. 따라서 가장 작은 수는 $${n1}$, 가장 큰 수는 $${n3}$이므로 두 수의 곱은 $${n1}\\times ${n3}=${ans}$이다.`
        };
      } else if (form === 1) {
        const ans = 2 * n3 - n1;
        return {
          scene,
          question: `연속하는 세 ${label}의 합이 $${sum}$입니다. 가장 큰 수의 $2$배에서 가장 작은 수를 뺀 값을 구하세요.`,
          answer: ans,
          solution: `가운데 수를 $x$라 하면 $\\left(x-${step}\\right)+x+\\left(x+${step}\\right)=${sum}$에서 $x=${mid}$이므로 세 수는 $${n1}$, $${n2}$, $${n3}$이다. 따라서 구하는 값은 $2\\times ${n3}-${n1}=${ans}$이다.`
        };
      } else {
        const n4 = n3 + step;
        const sum4 = n1 + n2 + n3 + n4;
        const ans = n1 + n4;
        return {
          scene,
          question: `연속하는 네 ${label}의 합이 $${sum4}$일 때, 네 수 중 가장 작은 수와 가장 큰 수의 합을 구하세요.`,
          answer: ans,
          solution: `가장 작은 수를 $x$라 하면 $x+\\left(x+${step}\\right)+\\left(x+${2 * step}\\right)+\\left(x+${3 * step}\\right)=${sum4}$에서 $4x+${6 * step}=${sum4}$, $x=${n1}$이다. 가장 큰 수는 $${n4}$이므로 두 수의 합은 $${n1}+${n4}=${ans}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'eqappx13',
    gen(R) {
      const sc = R.pick(S_SHARE);
      const [pName, pUnit, iName, iUnit] = sc;
      const x = R.int(6, 25);
      const a = R.int(2, 6);
      const b = a + R.int(1, 3);
      const rem = R.int(2, 15);
      const totItem = a * x + rem;
      const lack = b * x - totItem;
      if (lack <= 0) {

      }
      const realB = Math.max(b, Math.floor(totItem / x) + 1);
      const realLack = realB * x - totItem;
      const scene = pName + '_' + iName + '_' + x;
      const form = R.int(0, 2);

      if (form === 0) {
        const ans = x + totItem;
        return {
          scene,
          question: `${pName}들에게 ${iName}${H.josa(iName, '을를')} 나누어 주는데 한 ${pName}에게 $${a}$${iUnit}씩 나누어 주면 $${rem}$${iUnit}${H.josa(iUnit, '이가')} 남고, $${realB}$${iUnit}씩 나누어 주면 $${realLack}$${iUnit}${H.josa(iUnit, '이가')} 부족합니다. ${pName}의 수를 $A$${pUnit}, ${iName}의 총개수를 $B$${iUnit}라 할 때, $A+B$의 값을 구하세요.`,
          answer: ans,
          solution: `${pName} 수를 $A$${pUnit}이라 하면 ${iName}의 수는 $${a}A+${rem}=${realB}A-${realLack}$이므로 $${realB - a}A=${rem + realLack}$에서 $A=${x}$이다. ${iName}의 수는 $B=${a}\\times ${x}+${rem}=${totItem}$이므로 $A+B=${ans}$이다.`
        };
      } else if (form === 1) {
        const ans = totItem - x;
        return {
          scene,
          question: `${pName}들에게 ${iName}${H.josa(iName, '을를')} 똑같이 나누어 주려고 합니다. $${a}$${iUnit}씩 나누어 주면 $${rem}$${iUnit}${H.josa(iUnit, '이가')} 남고, $${realB}$${iUnit}씩 나누어 주면 $${realLack}$${iUnit}${H.josa(iUnit, '이가')} 모자랍니다. ${iName}의 수에서 ${pName}의 수를 뺀 값을 구하세요.`,
          answer: ans,
          solution: `${pName} 수를 $x$${pUnit}이라 하면 $${a}x+${rem}=${realB}x-${realLack}$에서 $x=${x}$이고, ${iName}의 수는 $${a}\\times ${x}+${rem}=${totItem}$(${iUnit})이다. 따라서 두 수의 차는 $${totItem}-${x}=${ans}$이다.`
        };
      } else {
        const correct = `${pName}의 수는 $${x}$${pUnit}이고, ${iName}의 총수는 $${totItem}$${iUnit}이다.`;
        const wrongs = [
          `${pName}의 수는 $${x + 2}$${pUnit}이다.`,
          `${iName}의 총수는 $${totItem + a}$${iUnit}이다.`,
          `${pName} 수를 $x$${pUnit}이라 하면 방정식은 $${a}x-${rem}=${realB}x+${realLack}$이다.`,
          `한 ${pName}에게 $${a + 1}$${iUnit}씩 나누어 주면 정확히 나누어떨어진다.`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          scene,
          question: `${pName}들에게 ${iName}${H.josa(iName, '을를')} 나누어 주는데 $${a}$${iUnit}씩 주면 $${rem}$${iUnit}${H.josa(iUnit, '이가')} 남고, $${realB}$${iUnit}씩 주면 $${realLack}$${iUnit}${H.josa(iUnit, '이가')} 부족합니다. 다음 중 옳은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${pName} 수를 $x$${pUnit}이라 하면 방정식은 $${a}x+${rem}=${realB}x-${realLack}$이고, 이를 풀면 $x=${x}$이므로 ${iName}의 총수는 $${totItem}$${iUnit}이다.`
        };
      }
    }
  });


  T.push({
    id: 'eqappx14',
    gen(R) {
      const sc = R.pick(S_AGE);
      const [p1, p2] = sc;
      const k = R.int(2, 4);
      const y = R.int(3, 15);
      const childNow = R.int(4, 18);
      const childThen = childNow + y;
      const adultThen = k * childThen;
      const adultNow = adultThen - y;
      const scene = p1 + '_' + p2 + '_' + adultNow + '_' + childNow;
      const form = R.int(0, 2);

      if (form === 0) {
        return {
          scene,
          question: `현재 ${p1}의 나이는 $${adultNow}$세, ${p2}의 나이는 $${childNow}$세입니다. 앞으로 ${p1}의 나이가 ${p2}의 나이의 $${k}$배가 되는 해의 ${p2}의 나이는 몇 세인지 구하세요.`,
          answer: childThen,
          solution: `$x$년 후에 ${p1}의 나이가 ${p2}의 나이의 $${k}$배가 된다고 하면 $${adultNow}+x=${k}\\left(${childNow}+x\\right)$에서 $x=${y}$이다. 따라서 그때의 ${p2}의 나이는 $${childNow}+${y}=${childThen}$(세)이다.`
        };
      } else if (form === 1) {
        const sumThen = adultThen + childThen;
        return {
          scene,
          question: `올해 ${p1}의 나이는 $${adultNow}$세이고, ${p2}의 나이는 $${childNow}$세입니다. ${p1}의 나이가 ${p2}의 나이의 $${k}$배가 되는 해에 두 사람의 나이의 합은 몇 세인지 구하세요.`,
          answer: sumThen,
          solution: `$x$년 후라 하면 $${adultNow}+x=${k}\\left(${childNow}+x\\right)$에서 $x=${y}$이다. $${y}$년 후 두 사람의 나이는 각각 $${adultThen}$세, $${childThen}$세이므로 합은 $${adultThen}+${childThen}=${sumThen}$(세)이다.`
        };
      } else {
        return {
          scene,
          question: `현재 ${p1}의 나이는 $${adultNow}$세, ${p2}의 나이는 $${childNow}$세입니다. ${p1}의 나이가 ${p2}의 나이의 $${k}$배보다 $${k}$세 더 많아지는 것은 몇 년 후인지 구하세요.`,
          answer: y - 1,
          solution: `$x$년 후라 하면 $${adultNow}+x=${k}\\left(${childNow}+x\\right)+${k}$이므로 $${adultNow}+x=${k * childNow + k}+${k}x$에서 $${k - 1}x=${adultNow - k * childNow - k}$, $x=${y - 1}$이다.`
        };
      }
    }
  });

  return {
    unit: 'm1_eqapp',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["eqappx12","eqappx13","eqappx14"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); R(g); }; })(REGISTER), H);

