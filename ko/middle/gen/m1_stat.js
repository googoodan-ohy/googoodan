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

  const SCENES = [
    { id: 'math', title: '수학 성적', item: '수학 점수', unit: '점', pUnit: '명', pName: '학생', start: 40, step: 10 },
    { id: 'eng', title: '영어 성적', item: '영어 점수', unit: '점', pUnit: '명', pName: '학생', start: 50, step: 10 },
    { id: 'kor', title: '국어 성적', item: '국어 점수', unit: '점', pUnit: '명', pName: '학생', start: 50, step: 10 },
    { id: 'sci', title: '과학 성적', item: '과학 점수', unit: '점', pUnit: '명', pName: '학생', start: 40, step: 10 },
    { id: 'soc', title: '사회 성적', item: '사회 점수', unit: '점', pUnit: '명', pName: '학생', start: 50, step: 10 },
    { id: 'art', title: '미술 성적', item: '미술 점수', unit: '점', pUnit: '명', pName: '학생', start: 60, step: 10 },
    { id: 'pe', title: '체육 실기 점수', item: '실기 점수', unit: '점', pUnit: '명', pName: '학생', start: 40, step: 5 },
    { id: 'height', title: '학생들의 키', item: '키', unit: 'cm', pUnit: '명', pName: '학생', start: 140, step: 5 },
    { id: 'weight', title: '학생들의 몸무게', item: '몸무게', unit: 'kg', pUnit: '명', pName: '학생', start: 35, step: 5 },
    { id: 'age', title: '동호회 회원의 나이', item: '나이', unit: '세', pUnit: '명', pName: '회원', start: 10, step: 10 },
    { id: 'book', title: '한 달 독서량', item: '읽은 책의 수', unit: '권', pUnit: '명', pName: '학생', start: 0, step: 3 },
    { id: 'read_t', title: '일주일 독서 시간', item: '독서 시간', unit: '시간', pUnit: '명', pName: '학생', start: 0, step: 2 },
    { id: 'sleep', title: '하루 수면 시간', item: '수면 시간', unit: '시간', pUnit: '명', pName: '학생', start: 4, step: 1 },
    { id: 'exer', title: '일주일 운동 시간', item: '운동 시간', unit: '시간', pUnit: '명', pName: '학생', start: 0, step: 2 },
    { id: 'vol', title: '봉사 활동 시간', item: '봉사 시간', unit: '시간', pUnit: '명', pName: '학생', start: 0, step: 4 },
    { id: 'tv', title: '일주일 TV 시청 시간', item: '시청 시간', unit: '시간', pUnit: '명', pName: '학생', start: 0, step: 2 },
    { id: 'pc', title: '하루 컴퓨터 사용 시간', item: '사용 시간', unit: '시간', pUnit: '명', pName: '학생', start: 0, step: 1 },
    { id: 'sns', title: '일주일 SNS 사용 시간', item: '사용 시간', unit: '시간', pUnit: '명', pName: '학생', start: 0, step: 3 },
    { id: 'comm', title: '통학 시간', item: '통학 시간', unit: '분', pUnit: '명', pName: '학생', start: 0, step: 10 },
    { id: 'walk', title: '하루 걷는 시간', item: '걷는 시간', unit: '분', pUnit: '명', pName: '학생', start: 20, step: 10 },
    { id: 'call', title: '한 달 통화 시간', item: '통화 시간', unit: '분', pUnit: '명', pName: '학생', start: 0, step: 30 },
    { id: 'situp', title: '윗몸 일으키기 기록', item: '기록', unit: '회', pUnit: '명', pName: '학생', start: 10, step: 10 },
    { id: 'jump', title: '줄넘기 기록', item: '기록', unit: '회', pUnit: '명', pName: '학생', start: 20, step: 10 },
    { id: 'pullup', title: '턱걸이 횟수', item: '횟수', unit: '회', pUnit: '명', pName: '학생', start: 0, step: 3 },
    { id: 'hang', title: '철봉 매달리기 기록', item: '매달린 시간', unit: '초', pUnit: '명', pName: '학생', start: 0, step: 5 },
    { id: 'run', title: '100 m 달리기 기록', item: '기록', unit: '초', pUnit: '명', pName: '학생', start: 13, step: 1 },
    { id: 'throw', title: '공 던지기 기록', item: '기록', unit: 'm', pUnit: '명', pName: '학생', start: 10, step: 5 },
    { id: 'lib', title: '방학 동안 도서관 이용 횟수', item: '이용 횟수', unit: '회', pUnit: '명', pName: '학생', start: 0, step: 4 },
    { id: 'bus', title: '한 달 버스 탑승 횟수', item: '탑승 횟수', unit: '회', pUnit: '명', pName: '학생', start: 0, step: 10 },
    { id: 'type', title: '1분간 한글 타자 수', item: '타자 수', unit: '타', pUnit: '명', pName: '학생', start: 100, step: 100 }
  ];

  const NAMES = ['지호', '도영', '상은', '철수', '소정', '재성', '진수', '예지', '찬호', '하늘', '선우', '희연', '수진', '소은', '준영', '서진', '승윤', '주현', '동완', '연주', '기영', '영주', '민지', '세은', '현중', '선아', '준형', '기주', '세화', '규종', '순영', '지선', '승미', '윤상', '연우', '유정', '영미', '시영', '수현', '지수', '형돈', '형준', '은우', '재민', '수영', '유진', '혜수', '서우', '대형', '기안', '송이', '진주', '지혜', '소영', '윤기', '정은', '광현', '태영', '민주', '준호', '우승', '진오', '수정'];

  function makeFreqs(R, k, total, minF = 1) {
    const f = Array(k).fill(minF);
    let rem = total - k * minF;
    while (rem > 0) {
      const idx = R.int(0, k - 1);
      if (f[idx] - minF < Math.ceil(total * 0.45)) {
        f[idx]++;
        rem--;
      }
    }
    return f;
  }

  ;

  ;

  ;

  ;


  T.push({
    id: 'stat01',
    gen(R) {
      const n = R.pick([5, 6, 8, 10]);
      const style = R.int(0, 2);
      let mean = style === 0 ? R.int(3, 12) : style === 1 ? R.int(2, 9) * 10 : R.int(65, 88);
      const arr = Array(n).fill(mean);
      const pairs = R.int(3, 6);
      for (let i = 0; i < pairs; i++) {
        const a = R.int(0, n - 1);
        const b = (a + R.int(1, n - 1)) % n;
        const d = style === 1 ? R.int(1, 3) * 10 : R.int(1, 8);
        if (arr[a] - d > 0) {
          arr[a] -= d;
          arr[b] += d;
        }
      }
      const data = R.shuffle(arr);
      const sum = mean * n;
      const qForm = R.pick(['다음 자료의 평균을 구하세요.', '다음 자료에 대하여 평균을 구하세요.']);
      return {
        question: `${qForm}\n$${data.join(', ')}$`,
        answer: mean,
        solution: `변량 $${n}$개의 총합은 $${data.join('+')} = ${sum}$이므로 평균은 $\\frac{${sum}}{${n}} = ${mean}$이다.`
      };
    }
  });


  ;


  T.push({
    id: 'stat03',
    gen(R) {
      const isOdd = R.int(0, 1) === 0;
      const n = isOdd ? R.pick([5, 7, 9]) : R.pick([6, 8]);
      const sorted = [];
      let cur = R.int(0, 5);
      for (let i = 0; i < n; i++) {
        cur += R.int(i === 0 ? 0 : 1, 6);
        sorted.push(cur);
      }
      if (!isOdd && (sorted[n / 2 - 1] + sorted[n / 2]) % 2 !== 0 && R.int(0, 1) === 0) {
        sorted[n / 2]++;
        for (let i = n / 2 + 1; i < n; i++) if (sorted[i] <= sorted[i - 1]) sorted[i] = sorted[i - 1] + R.int(1, 4);
      }
      const data = R.shuffle(sorted);
      const ans = isOdd ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
      const sol = isOdd
        ? `변량을 작은 값부터 크기순으로 나열하면 $${sorted.join(', ')}$이므로 한가운데 있는 값인 $${(n + 1) / 2}$번째 변량 ${H.m(ans, '이가')} 중앙값이다.`
        : `변량을 작은 값부터 크기순으로 나열하면 $${sorted.join(', ')}$이므로 중앙에 있는 두 값의 평균인 $\\frac{${sorted[n / 2 - 1]}+${sorted[n / 2]}}{2} = ${ans}$${H.josa(ans, '이가')} 중앙값이다.`;
      return {
        question: `다음 자료의 중앙값을 구하세요.\n$${data.join(', ')}$`,
        answer: ans,
        solution: sol
      };
    }
  });


  T.push({
    id: 'stat04',
    gen(R) {
      const form = R.int(0, 1);
      const pool = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], 6);
      if (form === 0) {
        const mode = pool[0];
        const arr = [mode, mode, mode, pool[1], pool[1], pool[2], pool[3], pool[4]];
        if (R.int(0, 1) === 1) arr.push(mode);
        const data = R.shuffle(arr);
        return {
          question: `다음 자료의 최빈값을 구하세요.\n$${data.join(', ')}$`,
          answer: mode,
          solution: `변량 중 ${H.m(mode, '이가')} 가장 많이 나타나므로 최빈값은 ${H.m(mode, '이다')}`
        };
      } else {
        const m1 = Math.min(pool[0], pool[1]);
        const m2 = Math.max(pool[0], pool[1]);
        const arr = [m1, m1, m1, m2, m2, m2, pool[2], pool[3], pool[4]];
        const data = R.shuffle(arr);
        const askSum = R.int(0, 1) === 0;
        if (askSum) {
          return {
            question: `다음 자료의 모든 최빈값의 합을 구하세요.\n$${data.join(', ')}$`,
            answer: m1 + m2,
            solution: `가장 많이 나타나는 변량은 $${m1}$과 $${m2}$이므로 최빈값은 $${m1}$, $${m2}$이고 그 합은 $${m1}+${m2} = ${m1 + m2}$이다.`
          };
        } else {
          const correct = `$${m1}$, $${m2}$`;
          const p2 = [pool[2], pool[3]].sort((a, b) => a - b);
          const p3 = [m1, pool[2]].sort((a, b) => a - b);
          const p4 = [m2, pool[3]].sort((a, b) => a - b);
          const ch = H.choices(R, correct, [
            `$${m1}$`,
            `$${m2}$`,
            `$${p2[0]}$, $${p2[1]}$`,
            `$${p3[0]}$, $${p3[1]}$`,
            `$${p4[0]}$, $${p4[1]}$`
          ]);
          return {
            question: `다음 자료의 최빈값을 고르세요.\n$${data.join(', ')}$`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `변량 중 $${m1}$과 ${H.m(m2, '이가')} 각각 $3$번으로 가장 많이 나타나므로 최빈값은 $${m1}$, ${H.m(m2, '이다')}`
          };
        }
      }
    }
  });


  ;


  T.push({
    id: 'stat06',
    gen(R) {
      const n = R.pick([4, 5, 6]);
      const mean = R.int(8, 25);
      const vName = R.pick(['x', 'a']);
      const arr = [];
      let sumOther = 0;
      for (let i = 0; i < n - 1; i++) {
        const v = mean + R.int(-6, 6);
        arr.push(v);
        sumOther += v;
      }
      const ans = n * mean - sumOther;
      if (ans <= 0) return this.gen(R);
      const display = arr.slice();
      display.splice(R.int(1, n - 1), 0, vName);
      return {
        question: `다음 $${n}$개의 자료의 평균이 $${mean}$일 때, $${vName}$의 값을 구하세요.\n$${display.join(', ')}$`,
        answer: ans,
        solution: `$\\frac{${arr.join('+')}+${vName}}{${n}} = ${mean}$에서 $${sumOther}+${vName} = ${n * mean}$이므로 $${vName} = ${ans}$이다.`
      };
    }
  });


  T.push({
    id: 'stat07',
    gen(R) {
      const n = R.pick([6, 8]);
      const half = n / 2;
      const vName = R.pick(['x', 'a']);
      const knownMid = R.int(6, 18);
      const diff = R.int(1, 4) * 2;
      const isLeftVar = R.int(0, 1) === 0;
      const ans = isLeftVar ? knownMid - diff : knownMid + diff;
      const med = (knownMid + ans) / 2;
      const lefts = [];
      let cur = Math.min(knownMid, ans);
      for (let i = 0; i < half - 1; i++) {
        cur -= R.int(1, 4);
        lefts.unshift(cur);
      }
      if (lefts[0] <= 0) return this.gen(R);
      const rights = [];
      cur = Math.max(knownMid, ans);
      for (let i = 0; i < half - 1; i++) {
        cur += R.int(1, 6);
        rights.push(cur);
      }
      const midPair = isLeftVar ? [vName, knownMid] : [knownMid, vName];
      const fullList = [...lefts, ...midPair, ...rights];
      const qForm = R.pick([
        `다음은 $${n}$개의 자료를 크기순으로 나열한 것입니다. 이 자료의 중앙값이 $${med}$일 때, $${vName}$의 값을 구하세요.`,
        `다음과 같이 작은 값부터 차례로 나열한 자료의 중앙값이 $${med}$일 때, 상수 $${vName}$의 값을 구하세요.`
      ]);
      return {
        question: `${qForm}\n$${fullList.join(', ')}$`,
        answer: ans,
        solution: `변량이 $${n}$개이므로 중앙값은 가운데 두 변량의 평균이다. $\\frac{${midPair[0]}+${midPair[1]}}{2} = ${med}$에서 $${vName} = ${ans}$이다.`
      };
    }
  });


  ;


  ;


  T.push({
    id: 'stat10',
    gen(R) {
      const sc = R.pick(SCENES.filter(s => ['math', 'eng', 'weight', 'height', 'situp'].includes(s.id)));
      const name = R.pick(NAMES);
      const k = 4;
      const total = R.pick([16, 20]);
      const freqs = makeFreqs(R, k, total, 2);
      const raw = [];
      for (let i = 0; i < k; i++) {
        const a = sc.start + i * sc.step;
        const b = a + sc.step;
        for (let j = 0; j < freqs[i]; j++) raw.push(R.int(a, b - 1));
      }
      const shuffled = R.shuffle(raw);
      const half = total / 2;
      const line1 = shuffled.slice(0, half).join(', ');
      const line2 = shuffled.slice(half).join(', ');
      const idxA = R.int(1, 2);
      const idxB = idxA + 1;
      const rows = freqs.map((v, i) => [
        i === 0 ? { from: sc.start + i * sc.step, to: sc.start + (i + 1) * sc.step, showLabels: true } : { from: sc.start + i * sc.step, to: sc.start + (i + 1) * sc.step },
        i === idxA ? 'A' : i === idxB ? 'B' : v
      ]);
      rows.push(['합계', total]);
      const cA = R.int(1, 3);
      const cB = cA === 1 ? 2 : 1;
      const expr = H.poly([[cA, 'A'], [cB, 'B']]);
      const ans = cA * freqs[idxA] + cB * freqs[idxB];
      return {
        scene: sc.id,
        question: `다음은 ${name}네 반 ${sc.pName} $${total}$명의 ${sc.title.replace(/^학생들의 /, '')}${H.josa(sc.title, '을를')} 조사한 자료와 도수분포표입니다. $${expr}$의 값을 구하세요. (단위: ${sc.unit})\n$${line1}$\n$${line2}$`,
        figure: {
          tool: 'drawStatTableS18',
          input: {
            headers: [`${sc.item}(${sc.unit})`, `${sc.pName} 수(${sc.pUnit})`],
            rows,
            headerShaded: true,
            footerShaded: true
          }
        },
        answer: ans,
        solution: `$${sc.start + idxA * sc.step}$${sc.unit} 이상 $${sc.start + (idxA + 1) * sc.step}$${sc.unit} 미만인 계급의 도수는 $A = ${freqs[idxA]}$이고, $B = ${freqs[idxB]}$이므로 $${expr} = ${ans}$이다.`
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


  T.push({
    id: 'stat20',
    gen(R) {
      const sc = R.pick(SCENES);
      const name = R.pick(NAMES);
      const total = R.pick([20, 25, 40, 50, 80, 100, 200, 250]);
      const freq = R.int(2, Math.floor(total * 0.6));
      const rel = Number((freq / total).toFixed(4));
      if (String(rel).length > 5) return this.gen(R);
      const form = R.int(0, 2);
      const a = sc.start + sc.step;
      const b = a + sc.step;

      if (form === 0) {

        return {
          scene: sc.id,
          question: `어떤 계급의 상대도수가 $${rel}$이고 전체 도수가 $${total}$일 때, 이 계급의 도수를 구하세요.`,
          answer: freq,
          solution: `그 계급의 도수는 $($전체 도수$) \\times ($상대도수$) = ${total} \\times ${rel} = ${freq}$이다.`
        };
      } else if (form === 1) {

        return {
          scene: sc.id,
          question: `어떤 계급의 상대도수가 $${rel}$이고 도수가 $${freq}$일 때, 전체 도수를 구하세요.`,
          answer: total,
          solution: `전체 도수는 $\\frac{(\\text{그 계급의 도수})}{(\\text{상대도수})}$에서 $${freq} \\div ${rel} = ${total}$이다.`
        };
      } else {

        const askTotal = R.int(0, 1) === 0;
        if (askTotal) {
          return {
            scene: sc.id,
            question: `${name}네 반 ${sc.pName}들의 ${sc.title}${H.josa(sc.title, '을를')} 조사한 표에서 $${a}$${sc.unit} 이상 $${b}$${sc.unit} 미만인 계급의 ${sc.pName} 수는 $${freq}$${sc.pUnit}이고 상대도수는 $${rel}$입니다. 전체 ${sc.pName} 수를 구하세요.`,
            answer: total,
            solution: `전체 ${sc.pName} 수는 $${freq} \\div ${rel} = ${total}$(${sc.pUnit})이다.`
          };
        } else {
          return {
            scene: sc.id,
            question: `${name}네 반 ${sc.pName} $${total}$명의 ${sc.title.replace(/^학생들의 /, '')}${H.josa(sc.title, '을를')} 조사한 표에서 $${a}$${sc.unit} 이상 $${b}$${sc.unit} 미만인 계급의 상대도수가 $${rel}$일 때, 이 계급의 ${sc.pName} 수를 구하세요.`,
            answer: freq,
            solution: `구하는 계급의 ${sc.pName} 수는 $${total} \\times ${rel} = ${freq}$(${sc.pUnit})이다.`
          };
        }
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

  return {
    unit: 'm1_stat',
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
const SP = (q) => typeof q !== 'string' ? q : q.split(String.fromCharCode(92,32)).join(' ').replace(new RegExp(String.fromCharCode(92,92)+'(times|div|le|ge|pm|angle|triangle)(?=[a-su-zA-Z0-9]{1}(?![a-z]))','g'), String.fromCharCode(92)+'$1 ');
const END = (q) => typeof q !== 'string' ? q : q.replace(/(나타내|써넣으|고치)세요/g, (m, v) => v === '써넣으' ? m : v === '고치' ? '고쳐 보세요' : '나타내어 보세요').replace(/푸세요/g, '풀어 보세요');
const REG = (g) => { const orig = g.make; const gd = H0.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = SP(END(TX(r.question))); r.solution = SP(r.solution); if (r.choices) r.choices = r.choices.map(SP); r.solution = TX(r.solution); if (r.choices) r.choices = r.choices.map(c => TX(typeof c === 'string' && !c.includes('$') && new RegExp(String.fromCharCode(92,92)+'(frac|sqrt|times|overline|angle|pi)').test(c) && !/[가-힣]/.test(c) ? '$' + c + '$' : c)); if (r.figure && /[0-9]\/[0-9]/.test(JSON.stringify(r.figure.input))) throw new Error('그림 슬래시 분수'); const I = r.figure && r.figure.input; if (I) { const same = (x, y) => x !== undefined && x === y; if ([...[].concat(I.dims || []), ...[].concat(I.ticks || []), ...[].concat(I.segments || [])].some(d => same(d.from, d.to) || same(d[0], d[1])) || [].concat(I.angles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2)) || [].concat(I.rightAngles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2))) throw new Error('점 이름 겹침'); const L = (I.pointLabels || []).map(x => typeof x === 'string' ? x : x.point); if (I.points && new Set(L).size !== L.length) throw new Error('점 이름 겹침'); } if (/undefined|NaN|\[object/.test(JSON.stringify(r))) throw new Error('값없음'); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER, H) {
REGISTER((function (H) {
  const T = [];

  const NAMES = ['지호', '상은', '기영', '민준', '서연', '도윤', '하은', '지우', '수아', '시우', '예은', '현우'];
  const SCENES = [
    { id: 'height', title: '키', item: '키', unit: 'cm', pName: '학생', pUnit: '명', start: 140, step: 5 },
    { id: 'weight', title: '몸무게', item: '몸무게', unit: 'kg', pName: '학생', pUnit: '명', start: 35, step: 5 },
    { id: 'math', title: '수학 성적', item: '성적', unit: '점', pName: '학생', pUnit: '명', start: 50, step: 10 },
    { id: 'eng', title: '영어 성적', item: '성적', unit: '점', pName: '학생', pUnit: '명', start: 50, step: 10 },
    { id: 'kor', title: '국어 성적', item: '성적', unit: '점', pName: '학생', pUnit: '명', start: 50, step: 10 },
    { id: 'sci', title: '과학 성적', item: '성적', unit: '점', pName: '학생', pUnit: '명', start: 50, step: 10 },
    { id: 'situp', title: '윗몸 일으키기 기록', item: '기록', unit: '회', pName: '학생', pUnit: '명', start: 20, step: 10 },
    { id: 'jump', title: '줄넘기 기록', item: '기록', unit: '회', pName: '학생', pUnit: '명', start: 40, step: 10 },
    { id: 'book', title: '독서량', item: '독서량', unit: '권', pName: '학생', pUnit: '명', start: 0, step: 5 },
    { id: 'commute', title: '통학 시간', item: '통학 시간', unit: '분', pName: '학생', pUnit: '명', start: 10, step: 10 },
    { id: 'run', title: '달리기 기록', item: '기록', unit: '초', pName: '학생', pUnit: '명', start: 12, step: 2 },
    { id: 'throw', title: '던지기 기록', item: '기록', unit: 'm', pName: '학생', pUnit: '명', start: 15, step: 5 },
    { id: 'hang', title: '오래 매달리기 기록', item: '기록', unit: '초', pName: '학생', pUnit: '명', start: 10, step: 10 }
  ];

  function makeFreqs(R, k, total, minVal = 1) {
    const arr = Array(k).fill(minVal);
    let rem = total - k * minVal;
    for (let i = 0; i < rem; i++) {
      arr[R.int(0, k - 1)]++;
    }
    return R.shuffle(arr);
  }

  function makeUniqueMaxFreqs(R, k, total, minVal = 1) {
    for (let t = 0; t < 30; t++) {
      const f = makeFreqs(R, k, total, minVal);
      const maxV = Math.max(...f);
      if (f.filter(v => v === maxV).length === 1) return f;
    }
    const f = Array(k).fill(minVal);
    const rem = total - k * minVal;
    const half = Math.floor(rem / 2) + 1;
    f[0] += half;
    let left = rem - half;
    for (let i = 1; i < k && left > 0; i++) {
      const add = Math.min(left, half - 1);
      f[i] += add;
      left -= add;
    }
    if (left > 0) f[0] += left;
    return R.shuffle(f);
  }

  function buildTableRows(start, step, freqs, total) {
    const rows = freqs.map((v, i) => [
      i === 0
        ? { from: start + i * step, to: start + (i + 1) * step, showLabels: true }
        : { from: start + i * step, to: start + (i + 1) * step },
      v
    ]);
    rows.push(['합계', total]);
    return rows;
  }

  function yScale(maxF) {
    if (maxF <= 8) return { yMax: 10, yStep: 2, yGridStep: 1 };
    if (maxF <= 12) return { yMax: 14, yStep: 2, yGridStep: 1 };
    if (maxF <= 16) return { yMax: 18, yStep: 2, yGridStep: 1 };
    return { yMax: Math.ceil((maxF + 2) / 4) * 4, yStep: 4, yGridStep: 2 };
  }

  function yRelScale(maxR) {
    if (maxR <= 0.3) return { yMax: 0.35, yStep: 0.1, yGridStep: 0.05 };
    if (maxR <= 0.4) return { yMax: 0.45, yStep: 0.1, yGridStep: 0.05 };
    if (maxR <= 0.5) return { yMax: 0.55, yStep: 0.1, yGridStep: 0.05 };
    return { yMax: 0.65, yStep: 0.1, yGridStep: 0.05 };
  }


  T.push({
    id: 'h7stat01',
    gen(R) {
      const sc = R.pick(SCENES.filter(s => ['math', 'eng', 'weight', 'throw', 'hang', 'situp', 'jump'].includes(s.id)));
      const name = R.pick(NAMES);
      const form = R.int(0, 4);
      const startStem = R.int(1, 5);
      const numStems = 4;

      if (form === 0) {
        const counts = makeUniqueMaxFreqs(R, numStems, 20, 3);
        const maxCount = Math.max(...counts);
        const maxIdx = counts.indexOf(maxCount);
        const ansStem = startStem + maxIdx;
        const raw = [];
        counts.forEach((cnt, idx) => {
          const st = startStem + idx;
          for (let j = 0; j < cnt; j++) raw.push(st * 10 + R.int(0, 9));
        });
        const shuffled = R.shuffle(raw);
        const line1 = shuffled.slice(0, 10).join(', ');
        const line2 = shuffled.slice(10, 20).join(', ');
        return {
          scene: sc.id,
          question: `다음은 ${name}네 반 ${sc.pName}들의 ${sc.title}${H.josa(sc.title, '을를')} 조사한 자료입니다. 줄기와 잎 그림으로 나타낼 때, 잎이 가장 많은 줄기를 구하세요. (단위: ${sc.unit})\n$${line1}$\n$${line2}$`,
          answer: ansStem,
          solution: `줄기 $${startStem}$부터 $${startStem + 3}$까지의 잎의 개수는 차례대로 ${counts.map(c => `$${c}$개`).join(', ')}이므로 잎이 가장 많은 줄기는 ${H.m(ansStem, '이다')}.`
        };
      }

      const total = R.int(16, 22);
      const counts = makeUniqueMaxFreqs(R, numStems, total, 3);
      const rows = [];
      const allVals = [];
      for (let i = 0; i < numStems; i++) {
        const st = startStem + i;
        const leaves = [];
        for (let j = 0; j < counts[i]; j++) leaves.push(R.int(0, 9));
        leaves.sort((a, b) => a - b);
        rows.push({ stem: st, leaves });
        leaves.forEach(lf => allVals.push(st * 10 + lf));
      }
      allVals.sort((a, b) => a - b);
      const fig = {
        tool: 'drawStemLeafS09',
        input: {
          legend: `(${startStem}|${rows[0].leaves[0]}${H.josa(rows[0].leaves[0], '은는')} ${startStem * 10 + rows[0].leaves[0]}${sc.unit})`,
          stemHeader: '줄기',
          leafHeader: '잎',
          rows
        }
      };

      if (form === 1) {
        return {
          scene: sc.id,
          question: `다음은 ${name}네 반 ${sc.pName}들의 ${sc.title}${H.josa(sc.title, '을를')} 조사하여 나타낸 줄기와 잎 그림입니다. 전체 ${sc.pName} 수를 구하세요.`,
          figure: fig,
          answer: total,
          solution: `잎의 전체 개수가 $${counts.join('+')} = ${total}$이므로 전체 ${sc.pName} 수는 $${total}$${sc.pUnit}이다.`
        };
      } else if (form === 2) {
        const maxVal = allVals[allVals.length - 1];
        const minVal = allVals[0];
        const askSum = R.int(0, 1) === 0;
        const word = askSum ? '합' : '차';
        const ans = askSum ? maxVal + minVal : maxVal - minVal;
        return {
          scene: sc.id,
          question: `다음은 ${name}네 반 ${sc.pName}들의 ${sc.title}${H.josa(sc.title, '을를')} 조사하여 나타낸 줄기와 잎 그림입니다. 가장 높은 ${sc.item}${H.josa(sc.item, '과와')} 가장 낮은 ${sc.item}의 ${word}${H.josa(word, '을를')} 구하세요.`,
          figure: fig,
          answer: ans,
          solution: `가장 높은 ${sc.item}${H.josa(sc.item, '은는')} $${maxVal}$${sc.unit}이고 가장 낮은 ${sc.item}${H.josa(sc.item, '은는')} $${minVal}$${sc.unit}이므로 두 값의 ${word}${H.josa(word, '은는')} $${maxVal} ${askSum ? '+' : '-'} ${minVal} = ${ans}$이다.`
        };
      } else if (form === 3) {
        const cutStem = startStem + R.int(1, 2);
        const cutVal = cutStem * 10 + R.pick([0, 5]);
        const isOver = R.int(0, 1) === 0;
        const ans = isOver
          ? allVals.filter(v => v >= cutVal).length
          : allVals.filter(v => v < cutVal).length;
        const cond = isOver ? `$${cutVal}$${sc.unit} 이상` : `$${cutVal}$${sc.unit} 미만`;
        return {
          scene: sc.id,
          question: `다음은 ${name}네 반 ${sc.pName}들의 ${sc.title}${H.josa(sc.title, '을를')} 조사하여 나타낸 줄기와 잎 그림입니다. ${sc.item}${H.josa(sc.item, '이가')} ${cond}인 ${sc.pName} 수를 구하세요.`,
          figure: fig,
          answer: ans,
          solution: `${sc.item}${H.josa(sc.item, '이가')} ${cond}인 ${sc.pName} 수는 잎의 개수를 세면 $${ans}$${sc.pUnit}이다.`
        };
      } else {
        const kRank = R.int(2, 5);
        const isHigh = R.int(0, 1) === 0;
        const ans = isHigh ? allVals[allVals.length - kRank] : allVals[kRank - 1];
        const dirStr = isHigh ? '높은' : '낮은';
        return {
          scene: sc.id,
          question: `다음은 ${name}네 반 ${sc.pName}들의 ${sc.title}${H.josa(sc.title, '을를')} 조사하여 나타낸 줄기와 잎 그림입니다. ${sc.item}${H.josa(sc.item, '이가')} ${dirStr} 쪽에서 $${kRank}$번째인 ${sc.pName}의 ${sc.item}${H.josa(sc.item, '을를')} 구하세요. (단위: ${sc.unit})`,
          figure: fig,
          answer: ans,
          solution: `${sc.item}${H.josa(sc.item, '이가')} ${dirStr} 쪽에서부터 차례대로 세면 $${kRank}$번째인 ${sc.pName}의 ${sc.item}${H.josa(sc.item, '은는')} $${ans}$${sc.unit}이다.`
        };
      }
    }
  });


  T.push({
    id: 'h7stat02',
    gen(R) {
      const sc = R.pick(SCENES);
      const name = R.pick(NAMES);
      const form = R.int(0, 3);
      const k = R.int(4, 6);
      const total = R.pick([20, 25, 30, 32, 40]);

      if (form === 0) {
        const freqs = makeFreqs(R, k, total, 2);
        const askSize = R.int(0, 1) === 0;
        const ans = askSize ? sc.step : k;
        return {
          scene: sc.id,
          question: `다음은 ${name}네 반 ${sc.pName}들의 ${sc.title}${H.josa(sc.title, '을를')} 조사하여 나타낸 도수분포표입니다. 계급의 ${askSize ? `크기를 구하세요. (단위: ${sc.unit})` : '개수를 구하세요.'}`,
          figure: {
            tool: 'drawStatTableS18',
            input: {
              headers: [`${sc.item}(${sc.unit})`, `${sc.pName} 수(${sc.pUnit})`],
              rows: buildTableRows(sc.start, sc.step, freqs, total),
              headerShaded: true,
              footerShaded: true
            }
          },
          answer: ans,
          solution: askSize
            ? `각 계급의 구간의 너비가 $${sc.start + sc.step} - ${sc.start} = ${sc.step}$이므로 계급의 크기는 $${sc.step}$${sc.unit}이다.`
            : `표에 나타난 계급은 모두 $${k}$개이다.`
        };
      } else if (form === 1) {
        const freqs = makeUniqueMaxFreqs(R, k, total, 2);
        const maxVal = Math.max(...freqs);
        const maxIdx = freqs.indexOf(maxVal);
        const hideMax = R.int(0, 1) === 0;
        const hideIdx = hideMax ? maxIdx : (maxIdx + 1) % k;
        const rows = freqs.map((v, i) => [
          i === 0 ? { from: sc.start + i * sc.step, to: sc.start + (i + 1) * sc.step, showLabels: true } : { from: sc.start + i * sc.step, to: sc.start + (i + 1) * sc.step },
          i === hideIdx ? 'A' : v
        ]);
        rows.push(['합계', total]);
        const otherSum = total - freqs[hideIdx];
        const askMax = R.int(0, 1) === 0;
        const ans = askMax ? maxVal : freqs[hideIdx];
        return {
          scene: sc.id,
          question: `다음은 ${name}네 반 ${sc.pName} $${total}$명의 ${sc.title}${H.josa(sc.title, '을를')} 조사하여 나타낸 도수분포표입니다. ${askMax ? '도수가 가장 큰 계급의 도수를' : '$A$의 값을'} 구하세요.`,
          figure: {
            tool: 'drawStatTableS18',
            input: {
              headers: [`${sc.item}(${sc.unit})`, `도수(${sc.pUnit})`],
              rows,
              headerShaded: true,
              footerShaded: true
            }
          },
          answer: ans,
          solution: `도수의 총합이 $${total}$이므로 $A = ${total} - ${otherSum} = ${freqs[hideIdx]}$이다.` + (askMax ? ` 따라서 도수가 가장 큰 계급의 도수는 $${maxVal}$이다.` : '')
        };
      } else if (form === 2) {
        const freqs = makeFreqs(R, 5, total, 2);
        const i1 = 1, i2 = 3;
        const b1 = sc.start + i1 * sc.step;
        const b2 = sc.start + i2 * sc.step;
        const ans = freqs[1] + freqs[2];
        return {
          scene: sc.id,
          question: `다음은 ${name}네 반 ${sc.pName}들의 ${sc.title}${H.josa(sc.title, '을를')} 조사하여 나타낸 도수분포표입니다. ${sc.item}${H.josa(sc.item, '이가')} $${b1}$${sc.unit} 이상 $${b2}$${sc.unit} 미만인 ${sc.pName} 수를 구하세요.`,
          figure: {
            tool: 'drawStatTableS18',
            input: {
              headers: [`${sc.item}(${sc.unit})`, `도수(${sc.pUnit})`],
              rows: buildTableRows(sc.start, sc.step, freqs, total),
              headerShaded: true,
              footerShaded: true
            }
          },
          answer: ans,
          solution: `$${b1}$${sc.unit} 이상 $${b2}$${sc.unit} 미만인 계급의 도수의 합은 $${freqs[1]} + ${freqs[2]} = ${ans}$(${sc.pUnit})이다.`
        };
      } else {
        const freqs = makeFreqs(R, 5, total, 2);
        const tIdx = R.int(1, 3);
        const sampleVal = sc.start + tIdx * sc.step + Math.floor(sc.step / 2);
        const ans = freqs[tIdx];
        return {
          scene: sc.id,
          question: `다음은 ${name}네 반 ${sc.pName}들의 ${sc.title}${H.josa(sc.title, '을를')} 조사하여 나타낸 도수분포표입니다. ${sc.item}${H.josa(sc.item, '이가')} $${sampleVal}$${sc.unit}인 ${sc.pName}${H.josa(sc.pName, '이가')} 속하는 계급의 도수를 구하세요.`,
          figure: {
            tool: 'drawStatTableS18',
            input: {
              headers: [`${sc.item}(${sc.unit})`, `도수(${sc.pUnit})`],
              rows: buildTableRows(sc.start, sc.step, freqs, total),
              headerShaded: true,
              footerShaded: true
            }
          },
          answer: ans,
          solution: `$${sampleVal}$${sc.unit}${H.josa(sc.unit, '이가')} 속하는 계급은 $${sc.start + tIdx * sc.step}$${sc.unit} 이상 $${sc.start + (tIdx + 1) * sc.step}$${sc.unit} 미만이므로 그 계급의 도수는 $${ans}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'h7stat03',
    gen(R) {
      const sc = R.pick(SCENES);
      const name = R.pick(NAMES);
      const form = R.int(0, 2);
      const k = R.int(5, 6);
      const total = R.pick([20, 25, 30, 35]);
      const freqs = makeFreqs(R, k, total, 2);
      const bounds = [];
      for (let i = -1; i <= k + 1; i++) bounds.push(sc.start + i * sc.step);
      const ys = yScale(Math.max(...freqs));
      const fig = {
        tool: 'drawStatGraphS18',
        input: {
          kind: 'polygon',
          xLabel: `(${sc.unit})`,
          yLabel: `(${sc.pUnit})`,
          xBoundaries: bounds,
          xBreak: bounds[0] > 0,
          yMax: ys.yMax,
          yStep: ys.yStep,
          yGridStep: ys.yGridStep,
          series: [{ values: [0, ...freqs, 0] }]
        }
      };

      if (form === 0) {
        const askSize = R.int(0, 1) === 0;
        const ans = askSize ? sc.step : k;
        return {
          scene: sc.id,
          question: `다음은 ${name}네 반 ${sc.pName}들의 ${sc.title}${H.josa(sc.title, '을를')} 조사하여 나타낸 도수분포다각형입니다. 계급의 ${askSize ? `크기를 구하세요. (단위: ${sc.unit})` : '개수를 구하세요.'}`,
          figure: fig,
          answer: ans,
          solution: askSize
            ? `가로축의 한 칸의 크기가 $${bounds[2]} - ${bounds[1]} = ${sc.step}$이므로 계급의 크기는 $${sc.step}$${sc.unit}이다.`
            : `양 끝의 도수가 $0$인 두 점을 제외하면 점이 $${k}$개이므로 계급의 개수는 $${k}$개이다.`
        };
      } else if (form === 1) {
        return {
          scene: sc.id,
          question: `다음 그래프는 ${name}네 반 ${sc.pName}들의 ${sc.title}${H.josa(sc.title, '을를')} 조사하여 나타낸 도수분포다각형입니다. 전체 ${sc.pName} 수는 모두 몇 ${sc.pUnit}인지 구하세요.`,
          figure: fig,
          answer: total,
          solution: `각 계급의 도수의 총합은 $${freqs.join('+')} = ${total}$(${sc.pUnit})이다.`
        };
      } else {
        const tIdx = R.int(1, 2);
        let prev = 0;
        for (let i = 0; i < tIdx; i++) prev += freqs[i];
        const kRank = prev + R.int(1, freqs[tIdx]);
        return {
          scene: sc.id,
          question: `다음 그림은 ${name}네 반 ${sc.pName}들의 ${sc.title}${H.josa(sc.title, '을를')} 조사하여 나타낸 도수분포다각형입니다. ${sc.item}${H.josa(sc.item, '이가')} 낮은 쪽에서 $${kRank}$번째인 ${sc.pName}${H.josa(sc.pName, '이가')} 속하는 계급의 도수를 구하세요.`,
          figure: fig,
          answer: freqs[tIdx],
          solution: `낮은 쪽 계급부터 도수를 더하면 $${kRank}$번째 ${sc.pName}${H.josa(sc.pName, '은는')} $${bounds[tIdx + 1]}$${sc.unit} 이상 $${bounds[tIdx + 2]}$${sc.unit} 미만인 계급에 속하므로 그 계급의 도수는 $${freqs[tIdx]}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'h7stat04',
    gen(R) {
      const sc = R.pick(SCENES.filter(s => ['math', 'eng', 'kor', 'sci', 'situp', 'jump'].includes(s.id)));
      const name = R.pick(NAMES);
      const startStem = R.int(3, 5);
      const numStems = 5;
      const rows = [];
      const allVals = [];
      for (let i = 0; i < numStems; i++) {
        const st = startStem + i;
        const cnt = R.int(3, 6);
        const leaves = [];
        for (let j = 0; j < cnt; j++) leaves.push(R.int(0, 9));
        leaves.sort((a, b) => a - b);
        rows.push({ stem: st, leaves });
        leaves.forEach(lf => allVals.push(st * 10 + lf));
      }
      const lowStem = startStem + R.int(1, 2);
      const lowVal = lowStem * 10 + R.int(0, 4);
      const highVal = (lowStem + 1) * 10 + R.int(4, 8);
      const matched = allVals.filter(v => v >= lowVal && v <= highVal);
      const ans = matched.length;

      return {
        scene: sc.id,
        question: `다음은 ${name}네 반 ${sc.pName}들의 ${sc.title}${H.josa(sc.title, '을를')} 조사하여 나타낸 줄기와 잎 그림입니다. ${sc.item}${H.josa(sc.item, '이가')} $${lowVal}$${sc.unit} 이상 $${highVal}$${sc.unit} 이하인 ${sc.pName} 수를 구하세요.`,
        figure: {
          tool: 'drawStemLeafS09',
          input: {
            legend: `(${startStem}|${rows[0].leaves[0]}${H.josa(rows[0].leaves[0], '은는')} ${startStem * 10 + rows[0].leaves[0]}${sc.unit})`,
            stemHeader: '줄기',
            leafHeader: '잎',
            rows
          }
        },
        answer: ans,
        solution: `${sc.item}${H.josa(sc.item, '이가')} $${lowVal}$${sc.unit} 이상 $${highVal}$${sc.unit} 이하인 자료는 ${matched.map(v => `$${v}$`).join(', ')}이므로 모두 $${ans}$${sc.pUnit}이다.`
      };
    }
  });


  T.push({
    id: 'h7stat05',
    gen(R) {
      const form = R.int(0, 2);
      if (form === 0) {
        const m1 = R.int(3, 15);
        const ans = R.int(4, 18);
        const c = 3 * ans - 2 * m1;
        if (c <= 0) return this.gen(R);
        const pos = R.int(0, 1);
        const listStr = pos === 0 ? `a, ${c}, b` : `a, b, ${c}`;
        return {
          question: `두 변량 $a$, $b$의 평균이 $${m1}$일 때, $3$개의 변량 $${listStr}$의 평균을 구하세요.`,
          answer: ans,
          solution: `$\\frac{a+b}{2} = ${m1}$에서 $a+b = ${2 * m1}$이므로 $3$개의 변량의 평균은 $\\frac{a+b+${c}}{3} = \\frac{${2 * m1}+${c}}{3} = ${ans}$이다.`
        };
      } else if (form === 1) {
        const m1 = R.int(4, 15);
        const ans = R.int(5, 18);
        const sum2 = 5 * ans - 3 * m1;
        if (sum2 < 4) return this.gen(R);
        const x = R.int(1, Math.min(20, sum2 - 2));
        const y = sum2 - x;
        const word = R.pick(['$3$개의 변량', '세 변량']);
        return {
          question: `${word} $a$, $b$, $c$의 평균이 $${m1}$일 때, $5$개의 변량 $${x}$, $a$, $b$, $c$, $${y}$의 평균을 구하세요.`,
          answer: ans,
          solution: `$a+b+c = 3 \\times ${m1} = ${3 * m1}$이므로 $5$개의 변량의 평균은 $\\frac{${x}+a+b+c+${y}}{5} = \\frac{${x}+${3 * m1}+${y}}{5} = ${ans}$이다.`
        };
      } else {
        const m1 = R.int(6, 20);
        const ans = R.int(7, 22);
        const sum4 = 7 * ans - 3 * m1;
        if (sum4 < 10) return this.gen(R);
        const n1 = R.int(1, Math.floor(sum4 / 4));
        const n2 = R.int(1, Math.floor((sum4 - n1) / 3));
        const n3 = R.int(1, Math.floor((sum4 - n1 - n2) / 2));
        const n4 = sum4 - n1 - n2 - n3;
        return {
          question: `세 변량 $a$, $b$, $c$의 평균이 $${m1}$일 때, 다음 자료의 평균을 구하세요.\n$${n1}, a, b, c, ${n2}, ${n3}, ${n4}$`,
          answer: ans,
          solution: `$a+b+c = 3 \\times ${m1} = ${3 * m1}$이므로 $7$개의 변량의 평균은 $\\frac{${n1}+${3 * m1}+${n2}+${n3}+${n4}}{7} = \\frac{${7 * ans}}{7} = ${ans}$이다.`
        };
      }
    }
  });


  ;


  T.push({
    id: 'h7stat07',
    gen(R) {
      const sc = R.pick(SCENES);
      const name = R.pick(NAMES);
      const form = R.int(0, 2);
      const total = R.pick([20, 25, 40, 50]);
      const freqs = makeFreqs(R, 4, total, 2);
      const rels = freqs.map(f => Number((f / total).toFixed(3)));

      if (form === 0) {
        const rows = [
          [{ from: sc.start, to: sc.start + sc.step, showLabels: true }, freqs[0], rels[0]],
          [{ from: sc.start + sc.step, to: sc.start + 2 * sc.step }, 'A', rels[1]],
          [{ from: sc.start + 2 * sc.step, to: sc.start + 3 * sc.step }, freqs[2], 'B'],
          [{ from: sc.start + 3 * sc.step, to: sc.start + 4 * sc.step }, freqs[3], rels[3]],
          ['합계', 'C', 1]
        ];
        return {
          scene: sc.id,
          question: `다음 표는 ${name}네 반 ${sc.pName}들의 ${sc.title}에 대한 상대도수의 분포표입니다. $${sc.start + sc.step}$${sc.unit} 이상 $${sc.start + 2 * sc.step}$${sc.unit} 미만인 계급의 도수 $A$의 값을 구하세요.`,
          figure: {
            tool: 'drawStatTableS18',
            input: {
              headers: [`${sc.item}(${sc.unit})`, `도수(${sc.pUnit})`, '상대도수'],
              rows,
              headerShaded: true,
              footerShaded: true
            }
          },
          answer: freqs[1],
          solution: `전체 도수는 $${freqs[0]} \\div ${rels[0]} = ${total}$이므로 $A = ${total} \\times ${rels[1]} = ${freqs[1]}$이다.`
        };
      } else if (form === 1) {
        const rows = [
          [{ from: sc.start, to: sc.start + sc.step, showLabels: true }, freqs[0], rels[0]],
          [{ from: sc.start + sc.step, to: sc.start + 2 * sc.step }, freqs[1], 'A'],
          [{ from: sc.start + 2 * sc.step, to: sc.start + 3 * sc.step }, 'B', rels[2]],
          [{ from: sc.start + 3 * sc.step, to: sc.start + 4 * sc.step }, freqs[3], rels[3]],
          ['합계', 'C', 1]
        ];
        return {
          scene: sc.id,
          question: `다음 표는 ${name}네 반 ${sc.pName}들의 ${sc.title}${H.josa(sc.title, '을를')} 조사하여 나타낸 상대도수의 분포표입니다. $${sc.start + sc.step}$${sc.unit} 이상 $${sc.start + 2 * sc.step}$${sc.unit} 미만인 계급의 상대도수 $A$의 값을 구하세요.`,
          figure: {
            tool: 'drawStatTableS18',
            input: {
              headers: [`${sc.item}(${sc.unit})`, `도수(${sc.pUnit})`, '상대도수'],
              rows,
              headerShaded: true,
              footerShaded: true
            }
          },
          answer: rels[1],
          solution: `전체 도수는 $${freqs[0]} \\div ${rels[0]} = ${total}$이므로 $A = \\frac{${freqs[1]}}{${total}} = ${rels[1]}$이다.`
        };
      } else {
        const rows = [
          [{ from: sc.start, to: sc.start + sc.step, showLabels: true }, 'A', rels[0]],
          [{ from: sc.start + sc.step, to: sc.start + 2 * sc.step }, freqs[1], rels[1]],
          [{ from: sc.start + 2 * sc.step, to: sc.start + 3 * sc.step }, 'B', rels[2]],
          [{ from: sc.start + 3 * sc.step, to: sc.start + 4 * sc.step }, freqs[3], 'C'],
          ['합계', 'D', 1]
        ];
        return {
          scene: sc.id,
          question: `다음 표는 ${name}네 반 ${sc.pName}들의 ${sc.title}에 대한 상대도수의 분포표입니다. 전체 ${sc.pName} 수 $D$의 값을 구하세요.`,
          figure: {
            tool: 'drawStatTableS18',
            input: {
              headers: [`${sc.item}(${sc.unit})`, `도수(${sc.pUnit})`, '상대도수'],
              rows,
              headerShaded: true,
              footerShaded: true
            }
          },
          answer: total,
          solution: `$${sc.start + sc.step}$${sc.unit} 이상 $${sc.start + 2 * sc.step}$${sc.unit} 미만인 계급의 도수가 $${freqs[1]}$이고 상대도수가 $${rels[1]}$이므로 전체 도수 $D = ${freqs[1]} \\div ${rels[1]} = ${total}$이다.`
        };
      }
    }
  });


  ;


  T.push({
    id: 'h7stat09',
    gen(R) {
      const sc = R.pick(SCENES.filter(s => ['math', 'eng', 'kor', 'sci', 'height', 'weight', 'book'].includes(s.id)));
      const gPair = R.pick([['1반', '2반'], ['A중학교', 'B중학교'], ['남학생', '여학생']]);
      const k = 5;
      const bounds = [];
      for (let i = -1; i <= k + 1; i++) bounds.push(sc.start + i * sc.step);
      const rA = [0.1, 0.25, 0.35, 0.2, 0.1];
      const rB = [0.05, 0.15, 0.3, 0.35, 0.15];
      const swap = R.int(0, 1) === 1;
      const serA = swap ? rB : rA;
      const serB = swap ? rA : rB;
      const ys = yRelScale(0.35);
      const fig = {
        tool: 'drawStatGraphS18',
        input: {
          kind: 'multiPolygon',
          xLabel: `(${sc.unit})`,
          yLabel: '(상대도수)',
          xBoundaries: bounds,
          xBreak: bounds[0] > 0,
          yMax: ys.yMax,
          yStep: ys.yStep,
          yGridStep: ys.yGridStep,
          series: [
            { name: gPair[0], values: [0, ...serA, 0] },
            { name: gPair[1], values: [0, ...serB, 0] }
          ]
        }
      };

      const form = R.int(0, 1);
      if (form === 0) {
        const totA = R.pick([100, 200]);
        const totB = R.pick([60, 80, 120]);
        const tIdx = R.int(1, 3);
        const cntA = Math.round(totA * serA[tIdx]);
        const cntB = Math.round(totB * serB[tIdx]);
        const askSum = R.int(0, 1) === 0;
        const ans = askSum ? cntA + cntB : Math.abs(cntA - cntB);
        const pLabelA = gPair[0].endsWith('학생') ? gPair[0] : `${gPair[0]} 학생`;
        const pLabelB = gPair[1].endsWith('학생') ? gPair[1] : `${gPair[1]} 학생`;
        return {
          scene: sc.id,
          question: `다음은 ${pLabelA} $${totA}$명과 ${pLabelB} $${totB}$명의 ${sc.title}에 대한 상대도수의 분포를 나타낸 그래프입니다. ${sc.item}${H.josa(sc.item, '이가')} $${bounds[tIdx + 1]}$${sc.unit} 이상 $${bounds[tIdx + 2]}$${sc.unit} 미만인 계급의 ${pLabelA} 수와 ${pLabelB} 수의 ${askSum ? '합을' : '차를'} 구하세요.`,
          figure: fig,
          answer: ans,
          solution: `$${bounds[tIdx + 1]}$${sc.unit} 이상 $${bounds[tIdx + 2]}$${sc.unit} 미만인 계급에서 ${pLabelA} 수는 $${totA} \\times ${serA[tIdx]} = ${cntA}$(명), ${pLabelB} 수는 $${totB} \\times ${serB[tIdx]} = ${cntB}$(명)이므로 두 집단의 학생 수의 ${askSum ? '합은' : '차는'} $${ans}$명이다.`
        };
      } else {
        const higherG = swap ? gPair[0] : gPair[1];
        const lowerG = swap ? gPair[1] : gPair[0];
        const subLowA = Math.round((serA[0] + serA[1]) * 100);
        const correct = `${higherG}${H.josa(higherG, '이가')} ${lowerG}보다 대체로 ${sc.item}${H.josa(sc.item, '이가')} 더 높은 편이다.`;
        const wrongs = [
          `${lowerG}${H.josa(lowerG, '이가')} ${higherG}보다 대체로 ${sc.item}${H.josa(sc.item, '이가')} 더 높은 편이다.`,
          `계급의 크기는 $${sc.step * 2}$${sc.unit}이다.`,
          `${gPair[0]}의 전체 인원수가 ${gPair[1]}의 전체 인원수보다 항상 많다.`,
          `${gPair[0]}에서 ${sc.item}${H.josa(sc.item, '이가')} $${bounds[3]}$${sc.unit} 미만인 비율은 $${subLowA + 15}$%이다.`
        ];
        const ch = H.choices(R, correct, wrongs);
        const groupDesc = gPair[0].endsWith('학생') ? `어느 중학교 ${gPair[0]}과 ${gPair[1]}의` : `어느 중학교 ${gPair[0]}과 ${gPair[1]} 학생들의`;
        return {
          scene: sc.id,
          question: `다음은 ${groupDesc} ${sc.title}에 대한 상대도수의 분포를 나타낸 그래프입니다. 다음 설명 중 옳은 것을 고르세요.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${higherG}의 그래프가 ${lowerG}의 그래프보다 오른쪽으로 치우쳐 있으므로 ${higherG}${H.josa(higherG, '이가')} ${lowerG}보다 대체로 ${sc.item}${H.josa(sc.item, '이가')} 더 높은 편이다.`
        };
      }
    }
  });


  ;


  T.push({
    id: 'h7stat11',
    gen(R) {
      const sc = R.pick(SCENES);
      const name = R.pick(NAMES);
      const k = 5;
      const total = R.pick([20, 25, 40, 50]);
      const freqs = makeFreqs(R, k, total, 2);
      const hasBlank = R.int(0, 1) === 0;
      const blankIdx = R.int(1, 3);
      const rows = freqs.map((v, i) => [
        i === 0 ? { from: sc.start + i * sc.step, to: sc.start + (i + 1) * sc.step, showLabels: true } : { from: sc.start + i * sc.step, to: sc.start + (i + 1) * sc.step },
        hasBlank && i === blankIdx ? 'A' : v
      ]);
      rows.push(['합계', total]);

      const mode = R.int(0, 2);
      let condStr, subSum;
      if (mode === 0) {
        const cutIdx = R.int(2, 3);
        const cutVal = sc.start + cutIdx * sc.step;
        condStr = `$${cutVal}$${sc.unit} 이상`;
        subSum = freqs.slice(cutIdx).reduce((a, b) => a + b, 0);
      } else if (mode === 1) {
        const cutIdx = R.int(2, 3);
        const cutVal = sc.start + cutIdx * sc.step;
        condStr = `$${cutVal}$${sc.unit} 미만`;
        subSum = freqs.slice(0, cutIdx).reduce((a, b) => a + b, 0);
      } else {
        const i1 = 1, i2 = 3;
        condStr = `$${sc.start + i1 * sc.step}$${sc.unit} 이상 $${sc.start + i2 * sc.step}$${sc.unit} 미만`;
        subSum = freqs[1] + freqs[2];
      }
      const ans = +((subSum / total) * 100).toFixed(4);
      const blankExplain = hasBlank ? `도수의 총합이 $${total}$이므로 $A = ${freqs[blankIdx]}$이다. ` : '';
      return {
        scene: sc.id,
        question: `다음은 ${name}네 반 ${sc.pName}들의 ${sc.title}${H.josa(sc.title, '을를')} 조사하여 나타낸 도수분포표입니다. ${sc.item}${H.josa(sc.item, '이가')} ${condStr}인 ${sc.pName}${H.josa(sc.pName, '은는')} 전체의 몇 %인지 구하세요.`,
        figure: {
          tool: 'drawStatTableS18',
          input: {
            headers: [`${sc.item}(${sc.unit})`, `도수(${sc.pUnit})`],
            rows,
            headerShaded: true,
            footerShaded: true
          }
        },
        answer: ans,
        solution: `${blankExplain}${condStr}인 ${sc.pName} 수는 $${subSum}$명이므로 전체의 $\\frac{${subSum}}{${total}} \\times 100 = ${ans}$(%)이다.`
      };
    }
  });


  T.push({
    id: 'h7stat12',
    gen(R) {
      const sc = R.pick(SCENES.filter(s => ['math', 'eng', 'sci', 'weight', 'height', 'run', 'situp'].includes(s.id)));
      const gPair = R.pick([['남학생', '여학생'], ['1반', '2반'], ['A모둠', 'B모둠']]);
      const k = 5;
      const bounds = [];
      for (let i = -1; i <= k + 1; i++) bounds.push(sc.start + i * sc.step);
      const fA = [R.int(2, 4), R.int(5, 8), R.int(6, 9), R.int(2, 4), R.int(1, 2)];
      const fB = [R.int(1, 2), R.int(2, 4), R.int(5, 8), R.int(6, 9), R.int(3, 5)];
      const sumA = fA.reduce((a, b) => a + b, 0);
      const sumB = fB.reduce((a, b) => a + b, 0);
      const ys = yScale(Math.max(...fA, ...fB));
      const fig = {
        tool: 'drawStatGraphS18',
        input: {
          kind: 'multiPolygon',
          xLabel: `(${sc.unit})`,
          yLabel: `(${sc.pUnit})`,
          xBoundaries: bounds,
          xBreak: bounds[0] > 0,
          yMax: ys.yMax,
          yStep: ys.yStep,
          yGridStep: ys.yGridStep,
          series: [
            { name: gPair[0], values: [0, ...fA, 0] },
            { name: gPair[1], values: [0, ...fB, 0] }
          ]
        }
      };

      const pLabelA = gPair[0].endsWith('학생') ? gPair[0] : `${gPair[0]} 학생`;
      const pLabelB = gPair[1].endsWith('학생') ? gPair[1] : `${gPair[1]} 학생`;
      const groupTitle = gPair[0].endsWith('학생') ? `어느 중학교 ${gPair[0]}과 ${gPair[1]}의` : `어느 중학교 ${gPair[0]}과 ${gPair[1]} 학생들의`;

      const subType = R.int(0, 2);
      if (subType === 0) {
        const pickG = R.int(0, 1);
        const ans = pickG === 0 ? sumA : sumB;
        const arr = pickG === 0 ? fA : fB;
        const pLabel = pickG === 0 ? pLabelA : pLabelB;
        return {
          scene: sc.id,
          question: `다음 그림은 ${groupTitle} ${sc.title}${H.josa(sc.title, '을를')} 조사하여 나타낸 도수분포다각형입니다. ${pLabel} 수는 모두 몇 명인지 구하세요.`,
          figure: fig,
          answer: ans,
          solution: `${pLabel}의 각 계급의 도수의 합은 $${arr.join('+')} = ${ans}$(명)이다.`
        };
      } else if (subType === 1) {
        const cntA = fA[3] + fA[4];
        const cntB = fB[3] + fB[4];
        return {
          scene: sc.id,
          question: `다음 그림은 ${groupTitle} ${sc.title}${H.josa(sc.title, '을를')} 조사하여 나타낸 도수분포다각형입니다. ${sc.item}${H.josa(sc.item, '이가')} $${bounds[4]}$${sc.unit} 이상인 학생은 두 집단을 합하여 모두 몇 명인지 구하세요.`,
          figure: fig,
          answer: cntA + cntB,
          solution: `$${bounds[4]}$${sc.unit} 이상인 계급에서 ${pLabelA} 수는 $${fA[3]}+${fA[4]} = ${cntA}$(명), ${pLabelB} 수는 $${fB[3]}+${fB[4]} = ${cntB}$(명)이므로 합하면 $${cntA}+${cntB} = ${cntA + cntB}$(명)이다.`
        };
      } else {
        const tIdx = R.int(1, 3);
        const diff = Math.abs(fA[tIdx] - fB[tIdx]);
        return {
          scene: sc.id,
          question: `다음 그림은 ${groupTitle} ${sc.title}${H.josa(sc.title, '을를')} 조사하여 나타낸 도수분포다각형입니다. ${sc.item}${H.josa(sc.item, '이가')} $${bounds[tIdx + 1]}$${sc.unit} 이상 $${bounds[tIdx + 2]}$${sc.unit} 미만인 계급에서 두 집단의 학생 수의 차를 구하세요.`,
          figure: fig,
          answer: diff,
          solution: `$${bounds[tIdx + 1]}$${sc.unit} 이상 $${bounds[tIdx + 2]}$${sc.unit} 미만인 계급의 도수는 각각 $${fA[tIdx]}$명, $${fB[tIdx]}$명이므로 그 차는 $${diff}$명이다.`
        };
      }
    }
  });


  ;


  ;

  return {
    unit: 'm1_stat',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h7stat01","h7stat02","h7stat03","h7stat04","h7stat05","h7stat07","h7stat09","h7stat11","h7stat12"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  ;
  ;

  const SC = [
    ['일주일 컴퓨터 사용 시간', '시간', '학생', '명', 0, 2, 5],
    ['수학 성적', '점', '학생', '명', 50, 10, 5],
    ['사과 무게', 'g', '사과', '개', 200, 20, 5],
    ['통학 시간', '분', '학생', '명', 10, 10, 5],
    ['한 달 독서량', '권', '학생', '명', 0, 3, 5],
    ['봉사 활동 시간', '시간', '학생', '명', 5, 5, 5],
    ['윗몸 일으키기 기록', '회', '학생', '명', 20, 10, 5]
  ];

  const GRP = [
    ['남학생', '여학생'],
    ['1반 학생', '2반 학생'],
    ['A중학교 학생', 'B중학교 학생'],
    ['1학년 학생', '2학년 학생']
  ];

  function clsStr(a, b, u) {
    return '$' + a + '$' + u + ' 이상 $' + b + '$' + u + ' 미만';
  }

  ;

  function pickWeights(R, k, sum) {
    const arr = new Array(k).fill(1);
    let rem = sum - k;
    for (let i = 0; i < rem; i++) {
      const idx = R.pick(k === 5 ? [0, 1, 1, 2, 2, 2, 3, 3, 4] : [0, 1, 1, 2, 2, 3]);
      arr[idx]++;
    }
    return arr;
  }

  ;

  ;


  ;


  ;


  ;


  ;


  ;


  T.push({
    id: 'h8stat06',
    gen(R) {
      const sc = R.pick(SC), [topic] = sc;
      const mode = R.int(0, 2);
      if (mode === 0) {
        const m1 = R.int(6, 20);
        const c1 = R.int(1, 15), c2 = R.int(1, 15);
        const k = R.int(2, 3);
        const k1 = R.int(1, k - 1), k2 = R.int(1, k - 1), k3 = R.int(1, k - 1);
        const sumABC = 3 * m1;
        const rawSum = k * sumABC + c1 + c2;
        const rem = rawSum % 5;
        const adjC2 = rem === 0 ? c2 : c2 + (5 - rem);
        const totSum = k * sumABC + c1 + adjC2;
        const ans = totSum / 5;
        const t1 = H.poly([[k1, 'a'], [c1, '']]);
        const t2 = H.poly([[k2, 'b'], [adjC2, '']]);
        const t3 = H.poly([[k3, 'c']]);
        const t4 = H.poly([[k - k1, 'a']]);
        const t5 = H.poly([[k - k2, 'b'], [k - k3, 'c']]);
        const q = `세 변량 $a, b, c$의 평균이 $${m1}$일 때, $5$개의 변량 $${t1}, ${t2}, ${t3}, ${t4}, ${t5}$의 평균을 구하세요.`;
        const sol = `$a+b+c = 3 \\times ${m1} = ${sumABC}$이다. 주어진 $5$개의 변량의 총합은 $${k}(a+b+c) + ${c1} + ${adjC2} = ${k} \\times ${sumABC} + ${c1 + adjC2} = ${totSum}$이므로 평균은 $${totSum} \\div 5 = ${ans}$이다.`;
        return { question: q, answer: ans, solution: sol, scene: topic };
      } else if (mode === 1) {
        const n = R.pick([4, 5, 6, 8]);
        const wrongMean = R.int(15, 50);
        const diff = R.pick([-3, -2, -1, 1, 2, 3]) * n;
        const rightVal = R.int(25, 65);
        const wrongVal = rightVal - diff;
        const ans = wrongMean + diff / n;
        const q = `$${n}$개의 ${topic} 자료의 평균을 구하는데, 변량 중 ${H.m(rightVal, '을를')} ${H.m(wrongVal, '으로')} 잘못 보아 평균이 ${H.m(wrongMean, '이가')} 되었습니다. 실제 평균을 구하세요.`;
        const sol = `잘못 구한 변량의 총합은 $${n} \\times ${wrongMean} = ${n * wrongMean}$이다. 실제 총합은 $${n * wrongMean} - ${wrongVal} + ${rightVal} = ${n * ans}$이므로 실제 평균은 $${n * ans} \\div ${n} = ${ans}$이다.`;
        return { question: q, answer: ans, solution: sol, scene: topic };
      } else {
        const m = R.int(12, 30);
        const v1 = m - R.int(2, 6), v2 = m + R.int(1, 5), v3 = m - R.int(1, 4);
        const sumXY = 5 * m - (v1 + v2 + v3);
        const diffXY = (sumXY % 2 === 0) ? R.pick([2, 4, 6]) : R.pick([1, 3, 5]);
        const x = (sumXY + diffXY) / 2, y = (sumXY - diffXY) / 2;
        const q = `다음 $5$개의 ${topic} 자료의 평균이 $${m}$이고 $x-y=${diffXY}$일 때, $x$의 값을 구하세요.\n$${v1}, ${v2}, x, ${v3}, y$`;
        const sol = `$5$개의 변량의 총합은 $5 \\times ${m} = ${5 * m}$이므로 $x+y = ${5 * m} - (${v1}+${v2}+${v3}) = ${sumXY}$이다. $x-y=${diffXY}$와 연립하여 풀면 $x=${x}$, $y=${y}$이다.`;
        return { question: q, answer: x, solution: sol, scene: topic };
      }
    }
  });


  T.push({
    id: 'h8stat07',
    gen(R) {
      const sc = R.pick(SC), [topic, u, pName, pU, s0, w, k] = sc;
      const N = R.pick([20, 40]);
      const wg = pickWeights(R, k, 20);
      const freqs = wg.map(x => (x * N) / 20);
      const list = freqs.map((v, i) => `${clsStr(s0 + i * w, s0 + (i + 1) * w, u)}: $${v}$${pU}`).join(', ');
      const mode = R.int(0, 2);
      if (mode === 0) {
        const maxF = Math.max(...freqs);
        const ans = w + k + maxF + N;
        const q = `다음은 ${topic}${H.josa(topic, '을를')} 조사하여 나타낸 도수분포다각형의 계급별 도수입니다. 계급의 크기를 $a$, 계급의 개수를 $b$, 도수가 가장 큰 계급의 도수를 $c$, 전체 ${pName} 수를 $d$라 할 때, $a+b+c+d$의 값을 구하세요.\n${list}`;
        const sol = `계급의 크기 $a=${w}$, 계급의 개수 $b=${k}$, 가장 큰 도수 $c=${maxF}$, 전체 도수 $d=${N}$이므로 $a+b+c+d=${ans}$이다.`;
        return { question: q, answer: ans, solution: sol, scene: topic };
      } else if (mode === 1) {
        const rank = freqs[0] + R.int(1, freqs[1]);
        const ans = freqs[1];
        const q = `다음은 ${topic}${H.josa(topic, '을를')} 나타낸 히스토그램의 각 계급의 도수입니다. ${topic}${H.josa(topic, '이가')} 작은 쪽에서 $${rank}$번째인 ${pName}${H.josa(pName, '이가')} 속하는 계급의 도수를 구하세요.\n${list}`;
        const sol = `작은 쪽 첫째 계급의 도수가 $${freqs[0]}$${pU}이고 둘째 계급까지의 누적 도수가 $${freqs[0] + freqs[1]}$${pU}이므로 $${rank}$번째 ${pName}${H.josa(pName, '은는')} 둘째 계급에 속한다. 따라서 그 계급의 도수는 $${ans}$${pU}이다.`;
        return { question: q, answer: ans, solution: sol, scene: topic };
      } else {
        const cut = R.int(2, 3);
        const sum = freqs.slice(cut).reduce((a, b) => a + b, 0);
        const pct = Math.round((sum / N) * 100);
        const q = `다음은 ${topic}${H.josa(topic, '을를')} 나타낸 히스토그램의 계급별 도수입니다. $${s0 + cut * w}$${u} 이상인 ${pName}${H.josa(pName, '은는')} 전체의 몇 $\\%$인지 구하세요.\n${list}`;
        const sol = `전체 도수는 $${N}$${pU}이고 $${s0 + cut * w}$${u} 이상인 도수의 합은 $${sum}$${pU}이므로 전체의 $\\frac{${sum}}{${N}} \\times 100 = ${pct}(\\%)$이다.`;
        return { question: q, answer: pct, solution: sol, scene: topic };
      }
    }
  });


  T.push({
    id: 'h8stat08',
    gen(R) {
      const sc = R.pick(SC), [topic, u, pName, pU, s0, w] = sc;
      const N = R.pick([20, 40]);
      const wg = pickWeights(R, 4, 20);
      const freqs = wg.map(x => (x * N) / 20);
      const mode = R.int(0, 2);
      if (mode === 0) {
        const rows = [
          `${clsStr(s0, s0 + w, u)} : $${freqs[0]}$${pU}`,
          `${clsStr(s0 + w, s0 + 2 * w, u)} : $A$${pU}`,
          `${clsStr(s0 + 2 * w, s0 + 3 * w, u)} : $${freqs[2]}$${pU}`,
          `${clsStr(s0 + 3 * w, s0 + 4 * w, u)} : $${freqs[3]}$${pU}`,
          `합계 : $${N}$${pU}`
        ];
        const pct = Math.round(((freqs[0] + freqs[1]) / N) * 100);
        const q = `다음은 ${topic}${H.josa(topic, '을를')} 조사하여 나타낸 도수분포표입니다. $${s0 + 2 * w}$${u} 미만인 ${pName}${H.josa(pName, '은는')} 전체의 몇 $\\%$인지 구하세요.\n${rows.join('\n')}`;
        const sol = `$A = ${N} - (${freqs[0]} + ${freqs[2]} + ${freqs[3]}) = ${freqs[1]}$이다. $${s0 + 2 * w}$${u} 미만인 ${pName} 수는 $${freqs[0]} + ${freqs[1]} = ${freqs[0] + freqs[1]}$(${pU})이므로 전체의 $\\frac{${freqs[0] + freqs[1]}}{${N}} \\times 100 = ${pct}(\\%)$이다.`;
        return { question: q, answer: pct, solution: sol, scene: topic };
      } else if (mode === 1) {
        const pct = Math.round(((freqs[2] + freqs[3]) / N) * 100);
        const ans = freqs[2];
        const rows = [
          `${clsStr(s0, s0 + w, u)} : $${freqs[0]}$${pU}`,
          `${clsStr(s0 + w, s0 + 2 * w, u)} : $${freqs[1]}$${pU}`,
          `${clsStr(s0 + 2 * w, s0 + 3 * w, u)} : $x$${pU}`,
          `${clsStr(s0 + 3 * w, s0 + 4 * w, u)} : $${freqs[3]}$${pU}`
        ];
        const q = `다음 도수분포표에서 $${s0 + 2 * w}$${u} 이상인 ${pName}${H.josa(pName, '이가')} 전체의 $${pct}\\%$일 때, $x$의 값을 구하세요.\n${rows.join('\n')}`;
        const sol = `$${s0 + 2 * w}$${u} 미만인 ${pName} 수가 $${freqs[0] + freqs[1]}$${pU}이고 전체의 $${100 - pct}\\%$이므로 전체 도수는 $${N}$${pU}이다. 따라서 $x = ${N} - (${freqs[0]} + ${freqs[1]} + ${freqs[3]}) = ${ans}$이다.`;
        return { question: q, answer: ans, solution: sol, scene: topic };
      } else {
        const rank = freqs[3] + R.int(1, freqs[2]);
        const ans = freqs[2];
        const rows = freqs.map((v, i) => `${clsStr(s0 + i * w, s0 + (i + 1) * w, u)} : $${v}$${pU}`);
        const q = `다음은 ${topic}${H.josa(topic, '을를')} 조사한 도수분포표입니다. ${topic}${H.josa(topic, '이가')} 큰 쪽에서 $${rank}$번째인 ${pName}${H.josa(pName, '이가')} 속하는 계급의 도수를 구하세요.\n${rows.join('\n')}`;
        const sol = `큰 쪽에서 첫째 계급인 $${s0 + 3 * w}$${u} 이상 $${s0 + 4 * w}$${u} 미만의 도수가 $${freqs[3]}$${pU}이고, 그 아래 계급까지의 합이 $${freqs[3] + freqs[2]}$${pU}이므로 $${rank}$번째 ${pName}${H.josa(pName, '은는')} $${s0 + 2 * w}$${u} 이상 $${s0 + 3 * w}$${u} 미만인 계급에 속하며 그 도수는 $${ans}$${pU}이다.`;
        return { question: q, answer: ans, solution: sol, scene: topic };
      }
    }
  });


  T.push({
    id: 'h8stat09',
    gen(R) {
      const sc = R.pick(SC), [topic, u, pName, pU, s0, w] = sc;
      const N = R.pick([20, 40, 60, 80, 100]);
      const wg = pickWeights(R, 4, 20);
      const freqs = wg.map(x => (x * N) / 20), rfs = wg.map(x => Number((x / 20).toFixed(2)));
      const mode = R.int(0, 2);
      if (mode === 0) {
        const A = rfs[1], B = freqs[2], C = N;
        const ans = Math.round(100 * A + B + C);
        const rows = [
          `${clsStr(s0, s0 + w, u)} | 도수: $${freqs[0]}$ | 상대도수: $${rfs[0]}$`,
          `${clsStr(s0 + w, s0 + 2 * w, u)} | 도수: $${freqs[1]}$ | 상대도수: $A$`,
          `${clsStr(s0 + 2 * w, s0 + 3 * w, u)} | 도수: $B$ | 상대도수: $${rfs[2]}$`,
          `${clsStr(s0 + 3 * w, s0 + 4 * w, u)} | 도수: $${freqs[3]}$ | 상대도수: $${rfs[3]}$`,
          `합계 | 도수: $C$ | 상대도수: $1$`
        ];
        const q = `다음은 ${topic}${H.josa(topic, '을를')} 조사하여 나타낸 상대도수의 분포표입니다. $100A+B+C$의 값을 구하세요.\n${rows.join('\n')}`;
        const sol = `첫째 계급에서 전체 도수 $C = ${freqs[0]} \\div ${rfs[0]} = ${N}$이다. $A = ${freqs[1]} \\div ${N} = ${A}$이고, $B = ${N} \\times ${rfs[2]} = ${B}$이다. 따라서 $100A+B+C = ${Math.round(100 * A)} + ${B} + ${C} = ${ans}$이다.`;
        return { question: q, answer: ans, solution: sol, scene: topic };
      } else if (mode === 1) {
        const ans = freqs[2] + freqs[3];
        const rows = [
          `${clsStr(s0, s0 + w, u)} | 도수: $${freqs[0]}$ | 상대도수: $${rfs[0]}$`,
          `${clsStr(s0 + w, s0 + 2 * w, u)} | 도수: $${freqs[1]}$ | 상대도수: (찢어짐)`,
          `${clsStr(s0 + 2 * w, s0 + 3 * w, u)} | 도수: (찢어짐) | 상대도수: $${rfs[2]}$`,
          `${clsStr(s0 + 3 * w, s0 + 4 * w, u)} | 도수: (찢어짐) | 상대도수: (찢어짐)`
        ];
        const q = `다음은 ${topic}${H.josa(topic, '을를')} 조사하여 나타낸 상대도수의 분포표인데 일부가 찢어져 보이지 않습니다. $${s0 + 2 * w}$${u} 이상인 ${pName}${H.josa(pName, '은는')} 모두 몇 ${pU}인지 구하세요.\n${rows.join('\n')}`;
        const sol = `첫째 계급에서 전체 도수는 $${freqs[0]} \\div ${rfs[0]} = ${N}$(${pU})이다. $${s0 + 2 * w}$${u} 미만인 두 계급의 도수의 합이 $${freqs[0]} + ${freqs[1]} = ${freqs[0] + freqs[1]}$(${pU})이므로 $${s0 + 2 * w}$${u} 이상인 ${pName} 수는 $${N} - ${freqs[0] + freqs[1]} = ${ans}$(${pU})이다.`;
        return { question: q, answer: ans, solution: sol, scene: topic };
      } else {
        const g = H.gcd(wg[1], wg[2]);
        const r1 = wg[1] / g, r2 = wg[2] / g;
        const pct = Math.round(rfs[2] * 100);
        const q = `전체 도수가 $${N}$${pU}인 상대도수의 분포표에서 계급이 $4$개일 때, 첫째 계급과 넷째 계급의 상대도수가 각각 $${rfs[0]}$, $${rfs[3]}$입니다. 둘째 계급과 셋째 계급의 상대도수의 비가 $${r1}:${r2}$일 때, 셋째 계급에 속하는 ${pName}${H.josa(pName, '은는')} 전체의 몇 $\\%$인지 구하세요.`;
        const remRf = Number((1 - rfs[0] - rfs[3]).toFixed(2));
        const sol = `상대도수의 총합은 $1$이므로 둘째 계급과 셋째 계급의 상대도수의 합은 $1 - (${rfs[0]} + ${rfs[3]}) = ${remRf}$이다. 비가 $${r1}:${r2}$이므로 셋째 계급의 상대도수는 $${remRf} \\times \\frac{${r2}}{${r1 + r2}} = ${rfs[2]}$이다. 따라서 전체의 $${pct}\\%$이다.`;
        return { question: q, answer: pct, solution: sol, scene: topic };
      }
    }
  });


  ;


  T.push({
    id: 'h8stat11',
    gen(R) {
      const sc = R.pick(SC), [topic, u, pName, pU, s0, w] = sc;
      const N = R.pick([40, 60, 80, 100, 200]);
      const wg = pickWeights(R, 5, 20);
      const freqs = wg.map(x => (x * N) / 20), rfs = wg.map(x => Number((x / 20).toFixed(2)));
      const list = rfs.map((v, i) => `${clsStr(s0 + i * w, s0 + (i + 1) * w, u)}: $${v}$`).join(', ');
      const mode = R.int(0, 2);
      if (mode === 0) {
        const gIdx = R.int(0, 1), tIdx = 3;
        const gFreq = freqs[gIdx], ans = freqs[tIdx] + freqs[tIdx + 1];
        const sumRf = Number(((wg[tIdx] + wg[tIdx + 1]) / 20).toFixed(2));
        const q = `다음은 어느 자료의 ${topic}${H.josa(topic, '을를')} 조사하여 나타낸 상대도수의 그래프에서 각 계급의 상대도수를 읽은 것입니다. ${clsStr(s0 + gIdx * w, s0 + (gIdx + 1) * w, u)}인 계급의 도수가 $${gFreq}$${pU}일 때, $${s0 + tIdx * w}$${u} 이상인 ${pName} 수를 구하세요.\n[계급별 상대도수] ${list}`;
        const sol = `전체 도수는 $${gFreq} \\div ${rfs[gIdx]} = ${N}$(${pU})이다. $${s0 + tIdx * w}$${u} 이상인 계급의 상대도수의 합은 $${rfs[tIdx]} + ${rfs[tIdx + 1]} = ${sumRf}$이므로 구하는 ${pName} 수는 $${N} \\times ${sumRf} = ${ans}$(${pU})이다.`;
        return { question: q, answer: ans, solution: sol, scene: topic };
      } else if (mode === 1) {
        const maxRf = Math.max(...rfs), minRf = Math.min(...rfs);
        const maxF = Math.max(...freqs), minF = Math.min(...freqs);
        const ans = maxF - minF;
        const q = `전체 ${pName} 수가 $${N}$${pU}인 집단의 ${topic}에 대한 상대도수의 그래프에서 각 계급의 상대도수가 다음과 같을 때, 도수가 가장 큰 계급과 도수가 가장 작은 계급의 도수의 차를 구하세요.\n[계급별 상대도수] ${list}`;
        const sol = `상대도수가 가장 큰 값은 $${maxRf}$이고 가장 작은 값은 $${minRf}$이다. 따라서 두 계급의 도수의 차는 $${N} \\times (${maxRf} - ${minRf}) = ${maxF} - ${minF} = ${ans}$(${pU})이다.`;
        return { question: q, answer: ans, solution: sol, scene: topic };
      } else {
        const gFreq = freqs[2], ans = w * N;
        const q = `${topic}에 대한 상대도수의 분포다각형을 그렸더니 계급의 크기가 $${w}$${u}이고 각 계급의 상대도수가 다음과 같았습니다. ${clsStr(s0 + 2 * w, s0 + 3 * w, u)}인 계급의 도수가 $${gFreq}$${pU}일 때, 이 자료를 도수분포다각형으로 나타내었을 때 가로축과 둘러싸인 부분의 넓이를 구하세요.\n[계급별 상대도수] ${list}`;
        const sol = `전체 도수는 $${gFreq} \\div ${rfs[2]} = ${N}$(${pU})이다. 도수분포다각형과 가로축으로 둘러싸인 부분의 넓이는 $($계급의 크기$) \\times ($전체 도수$) = ${w} \\times ${N} = ${ans}$이다.`;
        return { question: q, answer: ans, solution: sol, scene: topic };
      }
    }
  });


  T.push({
    id: 'h8stat12',
    gen(R) {
      const sc = R.pick(SC), [topic, u, pName, pU, s0, w] = sc;
      const [gA, gB] = R.pick(GRP);
      const pairs = [[100, 200], [60, 100], [80, 100], [40, 60], [80, 120], [100, 160]];
      const [NA, NB] = R.pick(pairs);
      const wgA = pickWeights(R, 4, 20), wgB = pickWeights(R, 4, 20);
      if (wgA[1] === wgB[1]) {
        wgA[1] = wgA[1] < 10 ? wgA[1] + 1 : wgA[1] - 1;
        wgA[0] = 20 - wgA[1] - wgA[2] - wgA[3];
      }
      const rfsA = wgA.map(x => Number((x / 20).toFixed(2))), rfsB = wgB.map(x => Number((x / 20).toFixed(2)));
      const fA = wgA.map(x => (x * NA) / 20), fB = wgB.map(x => (x * NB) / 20);
      const mode = R.int(0, 2);
      if (mode === 0) {
        const idx = R.int(1, 2);
        const ans = fA[idx] + fB[idx];
        const q = `${gA} $${NA}$${pU}과 ${gB} $${NB}$${pU}의 ${topic}에 대한 상대도수의 그래프에서 ${clsStr(s0 + idx * w, s0 + (idx + 1) * w, u)}인 계급의 상대도수가 ${gA}${H.josa(gA, '은는')} $${rfsA[idx]}$, ${gB}${H.josa(gB, '은는')} $${rfsB[idx]}$입니다. 이 계급에 속하는 ${gA} 수와 ${gB} 수의 합을 구하세요.`;
        const sol = `이 계급에 속하는 ${gA} 수는 $${NA} \\times ${rfsA[idx]} = ${fA[idx]}$(${pU})이고, ${gB} 수는 $${NB} \\times ${rfsB[idx]} = ${fB[idx]}$(${pU})이다. 따라서 합은 $${fA[idx]} + ${fB[idx]} = ${ans}$(${pU})이다.`;
        return { question: q, answer: ans, solution: sol, scene: topic };
      } else if (mode === 1) {
        const A = rfsA[0], B = rfsA[1], C = fB[1], D = fA[2];
        const ans = Math.round(100 * A + 100 * B + C + D);
        const rows = [
          `${clsStr(s0, s0 + w, u)} | ${gA} 도수: $${fA[0]}$, 상대도수: $A$ | ${gB} 도수: $${fB[0]}$, 상대도수: $${rfsB[0]}$`,
          `${clsStr(s0 + w, s0 + 2 * w, u)} | ${gA} 도수: $${fA[1]}$, 상대도수: $B$ | ${gB} 도수: $C$, 상대도수: $${rfsB[1]}$`,
          `${clsStr(s0 + 2 * w, s0 + 3 * w, u)} | ${gA} 도수: $D$, 상대도수: $${rfsA[2]}$ | ${gB} 도수: $${fB[2]}$, 상대도수: $${rfsB[2]}$`,
          `합계 | ${gA} 도수: $${NA}$, 상대도수: $1$ | ${gB} 도수: $${NB}$, 상대도수: $1$`
        ];
        const q = `다음은 ${gA}${H.josa(gA, '과와')} ${gB}의 ${topic}${H.josa(topic, '을를')} 조사하여 나타낸 상대도수의 분포표의 일부입니다. $100A+100B+C+D$의 값을 구하세요.\n${rows.join('\n')}`;
        const sol = `$A = ${fA[0]} \\div ${NA} = ${A}$, $B = ${fA[1]} \\div ${NA} = ${B}$, $C = ${NB} \\times ${rfsB[1]} = ${C}$, $D = ${NA} \\times ${rfsA[2]} = ${D}$이므로 $100A+100B+C+D = ${Math.round(100 * A)} + ${Math.round(100 * B)} + ${C} + ${D} = ${ans}$이다.`;
        return { question: q, answer: ans, solution: sol, scene: topic };
      } else {
        const idx = 1;
        const higherGrp = rfsA[idx] > rfsB[idx] ? gA : gB;
        const lowerGrp = rfsA[idx] > rfsB[idx] ? gB : gA;
        const correct = `이 계급의 비율은 ${higherGrp}${H.josa(higherGrp, '이가')} ${lowerGrp}보다 더 높다.`;
        const wrongs = [
          `이 계급의 비율은 ${lowerGrp}${H.josa(lowerGrp, '이가')} ${higherGrp}보다 더 높다.`,
          `${gA}의 이 계급의 상대도수는 $${Number((rfsA[idx] + 0.05).toFixed(2))}$이다.`,
          `${gB}의 이 계급의 상대도수는 $${Number((rfsB[idx] + 0.05).toFixed(2))}$이다.`,
          `전체 ${gA}과 ${gB}을 합친 전체에 대한 이 계급의 도수의 합은 $${fA[idx] + fB[idx] + 4}$${pU}이다.`
        ];
        const ch = H.choices(R, correct, wrongs);
        const q = `${gA} $${NA}$${pU}과 ${gB} $${NB}$${pU}의 ${topic}에 대한 상대도수의 분포에서 ${clsStr(s0 + idx * w, s0 + (idx + 1) * w, u)}인 계급의 도수가 ${gA}${H.josa(gA, '은는')} $${fA[idx]}$${pU}, ${gB}${H.josa(gB, '은는')} $${fB[idx]}$${pU}입니다. 다음 중 옳은 것을 고르세요.`;
        const sol = `이 계급의 상대도수는 ${gA}${H.josa(gA, '이가')} $\\frac{${fA[idx]}}{${NA}} = ${rfsA[idx]}$, ${gB}${H.josa(gB, '이가')} $\\frac{${fB[idx]}}{${NB}} = ${rfsB[idx]}$이므로 비율은 ${higherGrp}${H.josa(higherGrp, '이가')} 더 높다.`;
        return { question: q, choices: ch.choices, answer: ch.answer, solution: sol, scene: topic };
      }
    }
  });


  ;


  T.push({
    id: 'h8stat14',
    gen(R) {
      const sc = R.pick(SC), [topic, u, pName, pU] = sc;
      const st0 = R.int(1, 6);
      const shift = R.int(0, 4);
      const l0 = [1, 3, 5, 8], l1 = [0, 2, 4, 4, 7, 9], l2 = [1, 2, 5, 6, 6, 6, 8], l3 = [0, 3, 5];
      const leaves = [
        l0.map(x => (x + shift) % 10).sort((a, b) => a - b),
        l1.map(x => (x + shift) % 10).sort((a, b) => a - b),
        l2.map(x => (x + shift) % 10).sort((a, b) => a - b),
        l3.map(x => (x + shift) % 10).sort((a, b) => a - b)
      ];
      const all = [];
      for (let i = 0; i < 4; i++) {
        for (const lf of leaves[i]) all.push((st0 + i) * 10 + lf);
      }
      const fig = {
        tool: 'drawStemLeafS09',
        input: {
          title: topic,
          legend: `(${st0}|${leaves[0][0]}${H.josa(leaves[0][0], '은는')} ${all[0]}${u})`,
          stemHeader: '줄기',
          leafHeader: '잎',
          rows: leaves.map((arr, i) => ({ stem: st0 + i, leaves: arr }))
        }
      };
      const mode = R.int(0, 2);
      if (mode === 0) {
        const range = all[all.length - 1] - all[0];
        const mo = (st0 + 2) * 10 + ((6 + shift) % 10);
        const ans = range + mo;
        const q = `다음은 ${pName} $20$${pU}의 ${topic}${H.josa(topic, '을를')} 조사하여 나타낸 줄기와 잎 그림입니다. 가장 큰 값과 가장 작은 값의 차를 $a$, 이 자료의 최빈값을 $b$라 할 때, $a+b$의 값을 구하세요.`;
        const sol = `가장 큰 값은 $${all[all.length - 1]}$이고 가장 작은 값은 $${all[0]}$이므로 차는 $a = ${range}$이다. 가장 많이 나타나는 값인 최빈값은 $b = ${mo}$이므로 $a+b = ${range} + ${mo} = ${ans}$이다.`;
        return { question: q, figure: fig, answer: ans, solution: sol, scene: topic };
      } else if (mode === 1) {
        const cut1 = (st0 + 1) * 10 + 5, cut2 = (st0 + 3) * 10;
        const cnt = all.filter(x => x >= cut1 && x < cut2).length;
        const pct = cnt * 5;
        const q = `다음은 ${pName} $20$${pU}의 ${topic}${H.josa(topic, '을를')} 나타낸 줄기와 잎 그림입니다. ${topic}${H.josa(topic, '이가')} $${cut1}$${u} 이상 $${cut2}$${u} 미만인 ${pName}${H.josa(pName, '은는')} 전체의 몇 $\\%$인지 구하세요.`;
        const sol = `전체 도수는 $20$${pU}이고 $${cut1}$${u} 이상 $${cut2}$${u} 미만인 ${pName}${H.josa(pName, '은는')} $${cnt}$${pU}이므로 전체의 $\\frac{${cnt}}{20} \\times 100 = ${pct}(\\%)$이다.`;
        return { question: q, figure: fig, answer: pct, solution: sol, scene: topic };
      } else {
        const k = R.int(3, 8);
        const lowK = all[k - 1], highK = all[all.length - k];
        const ans = lowK + highK;
        const q = `다음은 ${pName} $20$${pU}의 ${topic}${H.josa(topic, '을를')} 나타낸 줄기와 잎 그림입니다. 작은 쪽에서 $${k}$번째 값과 큰 쪽에서 $${k}$번째 값의 합을 구하세요.`;
        const sol = `작은 쪽에서 $${k}$번째 값은 $${lowK}$이고, 큰 쪽에서 $${k}$번째 값은 $${highK}$이므로 두 값의 합은 $${lowK} + ${highK} = ${ans}$이다.`;
        return { question: q, figure: fig, answer: ans, solution: sol, scene: topic };
      }
    }
  });


  return { unit:'m1_stat', types:T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h8stat06","h8stat07","h8stat08","h8stat09","h8stat11","h8stat12","h8stat14"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const SC = [
    ['수학 성적', '점', '학생', '명', 40, 10, 5], ['과학 점수', '점', '학생', '명', 50, 10, 5],
    ['영어 점수', '점', '학생', '명', 40, 10, 6], ['국어 성적', '점', '학생', '명', 50, 10, 5],
    ['사회 점수', '점', '학생', '명', 40, 10, 5], ['역사 성적', '점', '학생', '명', 50, 10, 5],
    ['도덕 점수', '점', '학생', '명', 60, 10, 4], ['미술 실기 점수', '점', '학생', '명', 50, 10, 5],
    ['음악 수행 점수', '점', '학생', '명', 60, 10, 4], ['체육 실기 점수', '점', '학생', '명', 40, 10, 5],
    ['키', 'cm', '학생', '명', 140, 5, 6], ['앉은키', 'cm', '학생', '명', 70, 3, 6],
    ['몸무게', 'kg', '학생', '명', 35, 5, 6], ['발 길이', 'mm', '학생', '명', 220, 10, 5],
    ['한 뼘 길이', 'cm', '학생', '명', 16, 1, 6], ['멀리뛰기 기록', 'cm', '학생', '명', 150, 10, 6],
    ['던지기 기록', 'm', '학생', '명', 10, 5, 6], ['오래매달리기 기록', '초', '학생', '명', 10, 10, 5],
    ['잠수 기록', '초', '학생', '명', 10, 10, 5], ['윗몸일으키기 기록', '회', '학생', '명', 20, 10, 5],
    ['턱걸이 횟수', '회', '학생', '명', 0, 3, 6], ['줄넘기 기록', '회', '학생', '명', 40, 20, 5],
    ['팔굽혀펴기 횟수', '회', '학생', '명', 10, 5, 5], ['한 달 독서량', '권', '학생', '명', 0, 2, 6],
    ['방학 동안 읽은 책 수', '권', '학생', '명', 2, 2, 5], ['도서관 방문 횟수', '회', '학생', '명', 0, 4, 6],
    ['교무실 방문 횟수', '회', '학생', '명', 0, 4, 5], ['일주일 운동 시간', '시간', '학생', '명', 0, 2, 6],
    ['하루 수면 시간', '시간', '학생', '명', 5, 1, 5], ['일주일 독서 시간', '시간', '학생', '명', 0, 2, 5],
    ['일주일 컴퓨터 사용 시간', '시간', '학생', '명', 0, 2, 5], ['하루 걷는 시간', '분', '학생', '명', 20, 10, 6],
    ['통학 시간', '분', '학생', '명', 10, 10, 5], ['버스 대기 시간', '분', '노선', '개', 0, 3, 5],
    ['봉사 활동 시간', '시간', '학생', '명', 4, 4, 6], ['한글 타자 속도', '타', '학생', '명', 200, 100, 5],
    ['동호회 회원 나이', '세', '회원', '명', 20, 10, 5], ['관람객 나이', '세', '관람객', '명', 10, 10, 5],
    ['사과 무게', 'g', '사과', '개', 200, 20, 5], ['배 무게', 'g', '배', '개', 300, 50, 5],
    ['감귤 당도', '브릭스', '감귤', '개', 8, 1, 5], ['일일 최고 기온', '도', '날', '일', 15, 5, 5]
  ];
  const GRP = [
    ['남학생', '여학생'], ['1반', '2반'], ['A중학교', 'B중학교'], ['A과수원', 'B과수원'],
    ['1학년', '2학년'], ['A동호회', 'B동호회'], ['오전반', '오후반'], ['A모둠', 'B모둠']
  ];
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
    id: 'statx08',
    gen(R) {
      const sc = R.pick(SC), [topic, u] = sc;
      const mode = R.int(0, 2);
      if (mode === 0) {
        const base = R.int(5, 20);
        const d1 = R.int(1, 3), d2 = R.int(4, 6);
        const arr = [base - d2, base - d1, base, base, base, base + d1, base + d2];
        const shift = R.pick([-7, 7]);
        arr[6] += shift;
        const mean = arr.reduce((a, b) => a + b, 0) / 7;
        const sorted = arr.slice().sort((a, b) => a - b);
        const med = sorted[3], mo = base;
        const shown = R.shuffle(arr).join(', ');
        const ans = mean + med + mo;
        const q = '다음은 $7$개의 ' + topic + ' 자료입니다. 이 자료의 평균을 $a$, 중앙값을 $b$, 최빈값을 $c$라 할 때, $a+b+c$의 값을 구하세요.\n' +
          '$' + shown + '$';
        const sol = '자료를 크기순으로 나열하면 $' + sorted.join(', ') + '$이므로 중앙값 $b=' + med + '$이고 최빈값 $c=' + mo + '$이다. ' +
          '변량의 총합이 $' + (mean * 7) + '$이므로 평균 $a=' + mean + '$이다. 따라서 $a+b+c=' + mean + '+' + med + '+' + mo + '=' + ans + '$이다.';
        return { question: q, answer: ans, solution: sol, scene: topic };
      } else if (mode === 1) {
        const a = R.int(10, 25), b = a + R.int(2, 5), c = b + R.int(2, 5), d = c + R.int(2, 5);
        const ans = b + c;
        const arr = R.shuffle([a, b, b, c, c, d]);
        const q = '다음 $6$개의 ' + topic + ' 자료에서 최빈값이 두 개일 때, 두 최빈값의 합을 구하세요.\n' +
          '$' + arr.join(', ') + '$';
        const sol = '$6$개의 변량 중 $' + b + '$' + H.josa(b, '과와') + ' $' + c + '$' + H.josa(c, '이가') + ' 각각 $2$번씩 가장 많이 나타나므로 최빈값은 $' + b + '$, $' + c + '$이다. 따라서 합은 $' + b + '+' + c + '=' + ans + '$이다.';
        return { question: q, answer: ans, solution: sol, scene: topic };
      } else {
        const v1 = R.int(4, 12), v2 = v1 + R.int(2, 4), v3 = v2 + R.int(2, 4), v4 = v3 + R.int(2, 4);
        const x = R.pick([v1, v2, v3, v4]);
        const arr = R.shuffle([v1, v1, v2, v2, v3, v3, v4]);
        const q = '다음 $8$개의 ' + topic + ' 자료의 최빈값이 $' + x + '$ 하나뿐일 때, 자연수 $x$의 값을 구하세요.\n' +
          '$' + arr.join(', ') + ', x$';
        const sol = '$x$를 제외한 자료에서 $' + v1 + ', ' + v2 + ', ' + v3 + '$' + H.josa(v3, '이가') + ' 각각 $2$번씩 나타난다. 최빈값이 $' + x + '$ 하나뿐이려면 $x=' + x + '$이어야 한다.';
        return { question: q, answer: x, solution: sol, scene: topic };
      }
    }
  });


  ;


  ;


  ;


  T.push({
    id: 'statx12',
    gen(R) {
      const sc = R.pick(SC), [topic] = sc;
      const mode = R.int(0, 2);
      if (mode === 0) {
        const a1 = R.int(5, 15), a2 = a1 + R.int(2, 5), a3 = a2 + R.int(2, 5);
        const med = a3 + R.int(1, 4);
        const x = 2 * med - a3;
        const a5 = x + R.int(2, 5), a6 = a5 + R.int(2, 5);
        const k = R.int(1, 4);
        const ans = x - k;
        const expr = H.poly([[1, 'x'], [k, '']]);
        const q = '크기순으로 나열한 $6$개의 ' + topic + ' 자료 $' + a1 + ', ' + a2 + ', ' + a3 + ', ' + expr + ', ' + a5 + ', ' + a6 + '$의 중앙값이 $' + med + '$일 때, 상수 $x$의 값을 구하세요.';
        const sol = '변량이 $6$개이므로 중앙값은 가운데 두 수의 평균이다. $\\frac{' + a3 + '+' + expr + '}{2}=' + med + '$에서 $' + expr + '=' + x + '$이므로 $x=' + ans + '$이다.';
        return { question: q, answer: ans, solution: sol, scene: topic };
      } else if (mode === 1) {
        const a1 = R.int(10, 20), a2 = a1 + R.int(3, 6), a3 = a2 + R.int(4, 8), a4 = a3 + R.int(3, 6), a5 = a4 + R.int(3, 6);
        const med = a2 + R.int(1, 3);
        const x = 2 * med - a3;
        const shuffled = R.shuffle([a1, a2, a3, a4, a5]);
        const q = '다음 $5$개의 ' + topic + ' 자료에 변량 $x$를 추가한 $6$개의 변량의 중앙값이 $' + med + '$일 때, $x$의 값을 구하세요.\n' +
          '$' + shuffled.join(', ') + '$';
        const sol = '주어진 $5$개의 변량을 크기순으로 나열하면 $' + [a1, a2, a3, a4, a5].join(', ') + '$이다. ' +
          '$x$를 추가한 $6$개의 중앙값이 $' + med + '$이므로 가운데 두 수는 $x$와 $' + a3 + '$이다. 따라서 $\\frac{x+' + a3 + '}{2}=' + med + '$에서 $x=' + x + '$이다.';
        return { question: q, answer: x, solution: sol, scene: topic };
      } else {
        const a = R.int(4, 15);
        const arrOdd = [a, a + 3, a + 5, a + 8, a + 12];
        const arrEven = [a + 1, a + 2, a + 4, a + 6, a + 9, a + 11];
        const medA = arrOdd[2], medB = (arrEven[2] + arrEven[3]) / 2;
        const ans = medA + medB;
        const sA = R.shuffle(arrOdd).join(', '), sB = R.shuffle(arrEven).join(', ');
        const q = '두 자료 $A$, $B$의 중앙값을 각각 $m, n$이라 할 때, $m+n$의 값을 구하세요.\n' +
          '[자료 $A$] $' + sA + '$\n[자료 $B$] $' + sB + '$';
        const sol = '자료 $A$를 크기순으로 나열하면 가운데 값인 중앙값은 $m=' + medA + '$이다. ' +
          '자료 $B$를 크기순으로 나열하면 가운데 두 수 $' + arrEven[2] + ', ' + arrEven[3] + '$의 평균인 중앙값은 $n=' + medB + '$이다. 따라서 $m+n=' + ans + '$이다.';
        return { question: q, answer: ans, solution: sol, scene: topic };
      }
    }
  });


  T.push({
    id: 'statx13',
    gen(R) {
      const sc = R.pick(SC), [topic, u, pName, pU] = sc;
      const st0 = R.int(2, 6);
      const l0 = [1, 3, 5, 8], l1 = [0, 2, 4, 4, 7, 9], l2 = [1, 2, 5, 6, 6, 6, 8], l3 = [0, 3, 5];
      const shift = R.int(0, 1);
      const leaves = [
        l0.map(x => (x + shift) % 10).sort((a, b) => a - b),
        l1.map(x => (x + shift) % 10).sort((a, b) => a - b),
        l2.map(x => (x + shift) % 10).sort((a, b) => a - b),
        l3.map(x => (x + shift) % 10).sort((a, b) => a - b)
      ];
      const all = [];
      for (let i = 0; i < 4; i++) for (const lf of leaves[i]) all.push((st0 + i) * 10 + lf);
      const rows = leaves.map((arr, i) => '줄기 $' + (st0 + i) + '$ | 잎 ' + arr.map(x => '$' + x + '$').join(' ')).join('\n');
      const mode = R.int(0, 2);
      if (mode === 0) {
        const range = all[all.length - 1] - all[0];
        const mo = (st0 + 2) * 10 + ((6 + shift) % 10);
        const ans = range + mo;
        const q = '다음은 ' + pName + ' $20$' + pU + '의 ' + topic + H.josa(topic, '을를') + ' 조사하여 나타낸 줄기와 잎 그림입니다 ($' + st0 + ' \\mid ' + leaves[0][0] + '$은 $' + all[0] + '$' + u + '). ' +
          '가장 큰 값과 가장 작은 값의 차를 $a$, 이 자료의 최빈값을 $b$라 할 때, $a+b$의 값을 구하세요.\n' + rows;
        const sol = '가장 큰 값은 $' + all[all.length - 1] + '$이고 가장 작은 값은 $' + all[0] + '$이므로 차는 $a=' + range + '$이다. ' +
          '가장 많이 나타나는 값인 최빈값은 $b=' + mo + '$이므로 $a+b=' + range + '+' + mo + '=' + ans + '$이다.';
        return { question: q, answer: ans, solution: sol, scene: topic };
      } else if (mode === 1) {
        const cut1 = (st0 + 1) * 10 + 5, cut2 = (st0 + 3) * 10;
        const cnt = all.filter(x => x >= cut1 && x < cut2).length;
        const pct = cnt * 5;
        const q = '다음은 ' + pName + ' $20$' + pU + '의 ' + topic + H.josa(topic, '을를') + ' 나타낸 줄기와 잎 그림입니다 ($' + st0 + ' \\mid ' + leaves[0][0] + '$은 $' + all[0] + '$' + u + '). ' +
          topic + H.josa(topic, '이가') + ' $' + cut1 + '$' + u + ' 이상 $' + cut2 + '$' + u + ' 미만인 ' + pName + '은 전체의 몇 $\\%$인지 구하세요.\n' + rows;
        const sol = '전체 도수는 $20$' + pU + '이고 $' + cut1 + '$' + u + ' 이상 $' + cut2 + '$' + u + ' 미만인 ' + pName + '은 $' + cnt + '$' + pU + '이므로 ' +
          '전체의 $\\frac{' + cnt + '}{20}\\times 100=' + pct + '(\\%)$이다.';
        return { question: q, answer: pct, solution: sol, scene: topic };
      } else {
        const k = R.int(3, 7);
        const lowK = all[k - 1], highK = all[all.length - k];
        const ans = highK - lowK;
        const q = '다음 줄기와 잎 그림은 ' + pName + ' $20$' + pU + '의 ' + topic + H.josa(topic, '을를') + ' 나타낸 것입니다 ($' + st0 + ' \\mid ' + leaves[0][0] + '$은 $' + all[0] + '$' + u + '). ' +
          '큰 쪽에서 $' + k + '$번째인 값에서 작은 쪽에서 $' + k + '$번째인 값을 뺀 값을 구하세요.\n' + rows;
        const sol = '큰 쪽에서 $' + k + '$번째인 값은 $' + highK + '$이고 작은 쪽에서 $' + k + '$번째인 값은 $' + lowK + '$이므로 차는 $' + highK + '-' + lowK + '=' + ans + '$이다.';
        return { question: q, answer: ans, solution: sol, scene: topic };
      }
    }
  });


  T.push({
    id: 'statx14',
    gen(R) {
      const sc = R.pick(SC), [topic, u, pName, pU] = sc;
      const [gA, gB] = R.pick(GRP);
      const st0 = R.int(4, 7);
      const sft = R.int(0, 2);
      const lA = [[2, 5, 8], [1, 3, 4, 7], [0, 2, 5]].map(arr => arr.map(x => (x + sft) % 10).sort((a, b) => a - b));
      const lB = [[4, 7], [0, 2, 5, 6, 8], [1, 3, 6]].map(arr => arr.map(x => (x + sft) % 10).sort((a, b) => a - b));
      const valA = [], valB = [];
      for (let i = 0; i < 3; i++) {
        for (const x of lA[i]) valA.push((st0 + i) * 10 + x);
        for (const x of lB[i]) valB.push((st0 + i) * 10 + x);
      }
      const rows = [0, 1, 2].map(i =>
        '잎(' + gA + ') ' + lA[i].slice().reverse().map(x => '$' + x + '$').join(' ') +
        ' | 줄기 $' + (st0 + i) + '$ | 잎(' + gB + ') ' + lB[i].map(x => '$' + x + '$').join(' ')
      ).join('\n');
      const mode = R.int(0, 1);
      if (mode === 0) {
        const c1 = (st0 + 1) * 10, c2 = (st0 + 2) * 10 + 3;
        const cntA = valA.filter(x => x >= c1 && x <= c2).length;
        const cntB = valB.filter(x => x >= c1 && x <= c2).length;
        const ans = cntA + cntB;
        const q = '다음은 ' + gA + '과 ' + gB + '의 ' + topic + H.josa(topic, '을를') + ' 조사하여 나타낸 양쪽 줄기와 잎 그림입니다 ($' + st0 + ' \\mid ' + lB[0][0] + '$은 $' + valB[0] + '$' + u + '). ' +
          topic + H.josa(topic, '이가') + ' $' + c1 + '$' + u + ' 이상 $' + c2 + '$' + u + ' 이하인 ' + pName + '은 전체 몇 ' + pU + '인지 구하세요.\n' + rows;
        const sol = '$' + c1 + '$' + u + ' 이상 $' + c2 + '$' + u + ' 이하인 ' + gA + '은 $' + cntA + '$' + pU + '이고 ' + gB + '은 $' + cntB + '$' + pU + '이므로 모두 $' + cntA + '+' + cntB + '=' + ans + '$(' + pU + ')이다.';
        return { question: q, answer: ans, solution: sol, scene: topic };
      } else {
        const medA = (valA[4] + valA[5]) / 2, medB = (valB[4] + valB[5]) / 2;
        const ans = medA + medB;
        const q = '다음은 ' + gA + ' $10$' + pU + '과 ' + gB + ' $10$' + pU + '의 ' + topic + H.josa(topic, '을를') + ' 나타낸 양쪽 줄기와 잎 그림입니다 ($' + st0 + ' \\mid ' + lB[0][0] + '$은 $' + valB[0] + '$' + u + '). ' +
          gA + '의 중앙값을 $a$, ' + gB + '의 중앙값을 $b$라 할 때, $a+b$의 값을 구하세요.\n' + rows;
        const sol = gA + ' $10$' + pU + '의 중앙값은 $5$번째와 $6$번째 변량의 평균인 $a=' + medA + '$이고, ' +
          gB + ' $10$' + pU + '의 중앙값은 $b=' + medB + '$이므로 $a+b=' + ans + '$이다.';
        return { question: q, answer: ans, solution: sol, scene: topic };
      }
    }
  });

  return {
    unit: 'm1_stat',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["statx08","statx12"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); R(g); }; })(REGISTER), H);

