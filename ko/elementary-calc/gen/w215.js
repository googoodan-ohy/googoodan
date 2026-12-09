// ---- w215
if(!CALLS['w215']){CALLS['w215']=1;try{
REGISTER((function (H) {
  const T = [];
  const COLORS = ['초록', '파랑', '주황', '보라', '분홍'];

  // 묶음 1 (문항 1, 2) - 4단계
  T.push({
    id: 'w21501',
    name: '1시간 동안 활동할 때 남은 시간 구하기',
    pages: [1, 2],
    level: 4,
    gen(R) {
      const name = R.pick(['우진', '지민', '민준', '서연', '하은', '도윤', '수민', '유진']);
      const act = R.pick([
        { text: '친구들과 $1$시간 동안 놀이터에서 놀기로 했습니다. 몇 분 더 놀 수 있는지 구하세요.', word: '놀 수 있는' },
        { text: '$1$시간 동안 청소를 하기로 했습니다. 청소를 몇 분 더 해야 하는지 구하세요.', word: '청소를 더 해야 하는' },
        { text: '$1$시간 동안 책을 읽기로 했습니다. 책을 몇 분 더 읽어야 하는지 구하세요.', word: '책을 더 읽어야 하는' },
        { text: '$1$시간 동안 피아노 연습을 하기로 했습니다. 연습을 몇 분 더 해야 하는지 구하세요.', word: '연습을 더 해야 하는' },
        { text: '$1$시간 동안 줄넘기를 하기로 했습니다. 줄넘기를 몇 분 더 해야 하는지 구하세요.', word: '줄넘기를 더 해야 하는' }
      ]);
      const h1 = R.int(1, 11);
      const m1 = R.pick([0, 5, 10, 15]);
      const remain = R.int(2, 12);
      const elapsed = 60 - remain;
      const totalM = m1 + elapsed;
      const h2 = totalM >= 60 ? (h1 % 12) + 1 : h1;
      const m2 = totalM % 60;
      const color = R.pick(COLORS);

      const ansStr = `$${remain}$분`;
      const wrongs = [];
      for (const d of [-3, -2, -1, 1, 2, 3, 4, 5, 10]) {
        const v = remain + d;
        if (v > 0 && v < 60 && v !== remain) wrongs.push(`$${v}$분`);
      }
      const { choices, answer } = H.choices(R, ansStr, wrongs);
      const startStr = m1 === 0 ? `$${h1}$시` : `$${h1}$시 $${m1}$분`;
      const curStr = m2 === 0 ? `$${h2}$시` : `$${h2}$시 $${m2}$분`;

      return {
        question: `${name}${H.josa(name, '은는') === '은' ? '이는' : '는'} ${act.text}`,
        figure: {
          tool: 'drawClockTimeE53H',
          input: {
            mode: 'twoClocks',
            c1: { hour: h1, min: m1, badge: '시작한 시각' },
            c2: { hour: h2, min: m2, badge: '현재 시각' },
            arrow: true,
            color
          }
        },
        choices,
        answer,
        solution: `시작한 시각은 ${startStr}이고 현재 시각은 ${curStr}이므로 지금까지 $${elapsed}$분 동안 했다. $1$시간은 $60$분이므로 더 ${act.word} 시간은 $60-${elapsed}=${remain}$(분)이다.`
      };
    }
  });

  // 묶음 2 (문항 3, 4) - 3단계
  T.push({
    id: 'w21502',
    name: '시계의 긴바늘이 돌아야 하는 바퀴 수 구하기',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const h1 = R.int(1, 7);
      const m = R.pick([10, 15, 20, 25, 30, 35, 40, 45, 50]);
      const turns = R.int(2, 5);
      const h2 = h1 + turns;
      const color = R.pick(COLORS);

      return {
        question: `다음 시계는 지금 시각을 나타냅니다. 지금부터 $${h2}$시 $${m}$분이 되려면 시계의 긴바늘은 몇 바퀴를 돌아야 하는지 수를 쓰세요.`,
        figure: {
          tool: 'drawClockTimeE53H',
          input: {
            mode: 'single',
            hour: h1,
            min: m,
            color
          }
        },
        answer: turns,
        solution: `지금 시각은 $${h1}$시 $${m}$분이고, $${h2}$시 $${m}$분은 지금부터 $${turns}$시간 후이다. 시계의 긴바늘은 $1$시간에 한 바퀴씩 돌므로 $${turns}$바퀴를 돌아야 한다.`
      };
    }
  });

  // 묶음 3 (문항 5, 6) - 4단계
  T.push({
    id: 'w21503',
    name: '시작한 시각과 걸린 시간으로 끝난 시각 구하기',
    pages: [5, 6],
    level: 4,
    gen(R) {
      const name = R.pick(['세아', '미나', '지우', '하준', '서윤', '도현', '채원', '시우']);
      const place = R.pick(['공연을 관람했습니다. 공연이', '체험 활동을 했습니다. 체험 활동이', '전시회를 구경했습니다. 구경이', '영화를 보았습니다. 영화가']);
      const h1 = R.int(1, 8);
      const m1 = R.pick([0, 10, 20, 30]);
      const unitMin = R.pick([20, 30, 40, 50]);
      const cnt = R.pick([2, 3]);
      const totalElapsed = unitMin * cnt;
      const totalM = h1 * 60 + m1 + totalElapsed;
      const h2 = Math.floor(totalM / 60);
      const m2 = totalM % 60;
      const color = R.pick(COLORS);

      const fmt = (h, m) => (m === 0 ? `$${h}$시` : `$${h}$시 $${m}$분`);
      const ansStr = fmt(h2, m2);
      const wrongs = [];
      for (const dm of [-60, -40, -30, -20, 20, 30, 40, 60, 80]) {
        const tm = totalM + dm;
        const wh = Math.floor(tm / 60);
        const wm = tm % 60;
        if (wh >= 1 && wh <= 12) wrongs.push(fmt(wh, wm));
      }
      const { choices, answer } = H.choices(R, ansStr, wrongs);

      const elH = Math.floor(totalElapsed / 60);
      const elM = totalElapsed % 60;
      const elStr = elH > 0 ? (elM > 0 ? `$${elH}$시간 $${elM}$분` : `$${elH}$시간`) : `$${elM}$분`;

      return {
        question: `${name}${H.josa(name, '은는') === '은' ? '이는' : '는'} $${unitMin}$분씩 $${cnt}$가지 ${place} 끝난 시각을 고르세요.`,
        figure: {
          tool: 'drawClockE24H',
          input: {
            mode: 'multi',
            clocks: [{ hour: h1, min: m1, color, topLabel: '시작한 시각' }]
          }
        },
        choices,
        answer,
        solution: `시작한 시각은 ${fmt(h1, m1)}이고, $${unitMin}$분씩 $${cnt}$번이므로 걸린 시간은 모두 $${totalElapsed}$분(${elStr})이다. 따라서 끝난 시각은 ${ansStr}이다.`
      };
    }
  });

  // 묶음 4 (문항 7) - 2단계
  T.push({
    id: 'w21504',
    name: '시간과 분의 관계 (1)',
    pages: [7],
    level: 2,
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const h = R.int(1, 4);
        const m = h * 60;
        const askH = R.int(0, 1) === 0;
        if (askH) {
          return {
            question: `□ 안에 알맞은 수를 쓰세요.\n$${m}\\text{분}=$ □$\\text{시간}$`,
            answer: h,
            solution: `$60$분$=1$시간이므로 $${m}$분$=${h}$시간이다.`
          };
        }
        return {
          question: `□ 안에 알맞은 수를 쓰세요.\n$${h}\\text{시간}=$ □$\\text{분}$`,
          answer: m,
          solution: `$1$시간$=60$분이므로 $${h}$시간$=${m}$분이다.`
        };
      }
      if (mode === 2) {
        const h = R.int(1, 3);
        const r = R.pick([10, 15, 20, 25, 30, 35, 40, 45, 50]);
        const total = h * 60 + r;
        return {
          question: `□ 안에 알맞은 수를 쓰세요.\n$${h}\\text{시간 } ${r}\\text{분}=$ □$\\text{분}$`,
          answer: total,
          solution: `$${h}$시간$=${h * 60}$분이므로 $${h}$시간 $${r}$분$=${h * 60}+${r}=${total}$(분)이다.`
        };
      }
      const h = R.int(1, 2);
      const r = R.int(11, 55);
      const total = h * 60 + r;
      const ansStr = `㉠ $${h}$, ㉡ $${r}$`;
      const wrongs = [
        `㉠ $${h}$, ㉡ $${total - h * 50}$`,
        `㉠ $${h + 1}$, ㉡ $${r}$`,
        `㉠ $${h}$, ㉡ $${r + 10 <= 59 ? r + 10 : r - 10}$`,
        `㉠ $${h + 1}$, ㉡ $${r + 10 <= 59 ? r + 10 : r - 10}$`,
        `㉠ $${h}$, ㉡ $${r + 4 <= 59 ? r + 4 : r - 4}$`
      ];
      const { choices, answer } = H.choices(R, ansStr, wrongs);
      return {
        question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$${total}\\text{분}=$ ㉠$\\text{시간}$ ㉡$\\text{분}$`,
        choices,
        answer,
        solution: `$60$분$=1$시간이므로 $${total}$분$=${h * 60}$분$+${r}$분$=${h}$시간 $${r}$분이다.`
      };
    }
  });

  // 묶음 5 (문항 8) - 3단계
  T.push({
    id: 'w21505',
    name: '시간과 분의 관계 (2)',
    pages: [8],
    level: 3,
    gen(R) {
      const h1 = R.int(2, 4);
      const m1 = h1 * 60;
      const h2 = R.int(1, 2);
      const r2 = R.pick([15, 20, 25, 35, 40, 45, 50]);
      const total2 = h2 * 60 + r2;

      const ansStr = `㉠ $${m1}$, ㉡ $${h2}$, ㉢ $${r2}$`;
      const wrongs = [
        `㉠ $${h1 * 100}$, ㉡ $${h2}$, ㉢ $${r2}$`,
        `㉠ $${m1}$, ㉡ $${h2}$, ㉢ $${total2 - h2 * 50}$`,
        `㉠ $${m1}$, ㉡ $${h2 + 1}$, ㉢ $${r2}$`,
        `㉠ $${m1 + 20}$, ㉡ $${h2}$, ㉢ $${r2}$`,
        `㉠ $${m1 - 20}$, ㉡ $${h2 + 1}$, ㉢ $${r2}$`
      ];
      const { choices, answer } = H.choices(R, ansStr, wrongs);

      return {
        question: `㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) $${h1}\\text{시간}=$ ㉠$\\text{분}$\n(2) $${total2}\\text{분}=$ ㉡$\\text{시간}$ ㉢$\\text{분}$`,
        choices,
        answer,
        solution: `(1) $1$시간$=60$분이므로 $${h1}$시간$=${m1}$분이다.\n(2) $${total2}$분$=${h2 * 60}$분$+${r2}$분$=${h2}$시간 $${r2}$분이다.`
      };
    }
  });

  // 묶음 6 (문항 9) - 3단계
  T.push({
    id: 'w21506',
    name: '시간 띠를 보고 걸린 시간 구하기 (1시간 이내)',
    pages: [9],
    level: 3,
    gen(R) {
      const h = R.int(1, 11);
      const m1 = R.pick([5, 10, 15, 20]);
      const diff = R.pick([20, 30, 40]);
      const m2 = m1 + diff;
      const color = R.pick(COLORS);

      return {
        question: `두 시계를 보고 시간이 얼마나 지났는지 시간 띠에 나타내어 구하려고 합니다. □ 안에 알맞은 수를 쓰세요.\n□$\\text{분}$`,
        figure: {
          tool: 'drawClockTimeE53H',
          input: {
            mode: 'twoClocks',
            c1: { hour: h, min: m1 },
            c2: { hour: h, min: m2 },
            arrow: true,
            color,
            strip: { startH: h, hours: 1 }
          }
        },
        answer: diff,
        solution: `$${h}$시 $${m1}$분부터 $${h}$시 $${m2}$분까지 지난 시간은 $${m2}-${m1}=${diff}$(분)이다.`
      };
    }
  });

  // 묶음 7 (문항 10) - 4단계
  T.push({
    id: 'w21507',
    name: '시간 띠를 보고 걸린 시간 구하기 (시각이 바뀔 때)',
    pages: [10],
    level: 4,
    gen(R) {
      const name = R.pick(['호재', '민서', '지훈', '예나', '도윤', '수빈', '태민', '유나']);
      const act = R.pick(['운동을', '독서를', '그림 그리기를', '자전거 타기를', '공부를']);
      const h1 = R.int(1, 9);
      const m1 = R.pick([30, 40, 50]);
      const m2 = R.pick([10, 20, 30]);
      const h2 = h1 + 1;
      const diff = (60 - m1) + m2;
      const color = R.pick(COLORS);

      return {
        question: `${name}${H.josa(name, '은는') === '은' ? '이가' : '가'} ${act} 시작한 시각과 끝난 시각입니다. ${name}${H.josa(name, '은는') === '은' ? '이가' : '가'} ${act} 하는 데 걸린 시간은 몇 분인지 시간 띠에 나타내어 구하려고 합니다. □ 안에 알맞은 수를 쓰세요.\n□$\\text{분}$`,
        figure: {
          tool: 'drawClockTimeE53H',
          input: {
            mode: 'twoClocks',
            c1: { hour: h1, min: m1, label: '시작한 시각' },
            c2: { hour: h2, min: m2, label: '끝난 시각' },
            arrow: true,
            color,
            strip: { startH: h1, hours: 2 }
          }
        },
        answer: diff,
        solution: `$${h1}$시 $${m1}$분부터 $${h2}$시까지 $${60 - m1}$분이고, $${h2}$시부터 $${h2}$시 $${m2}$분까지 $${m2}$분이므로 걸린 시간은 $${60 - m1}+${m2}=${diff}$(분)이다.`
      };
    }
  });

  // 묶음 8 (문항 11, 12) - 4단계
  T.push({
    id: 'w21508',
    name: '걸린 시간이 같은 활동 찾기',
    pages: [11, 12],
    level: 4,
    gen(R) {
      const acts = R.sample([
        '책 읽기', '음악 감상', '그림 그리기', '산책하기', '색종이 접기',
        '저녁 식사', '피아노 연주', '축구하기', '숙제하기', '줄넘기'
      ], 6);
      const durs = R.sample([40, 50, 60, 70, 80, 90], 5);
      const targetDur = durs[0];

      const makeSpan = (dur) => {
        const h1 = R.int(1, 10);
        const m1 = R.pick([0, 10, 20, 30]);
        const total = h1 * 60 + m1 + dur;
        const h2 = Math.floor(total / 60);
        const m2 = total % 60;
        const pad = (n) => (n < 10 ? '0' + n : String(n));
        return `${h1}:${pad(m1)} ~ ${h2}:${pad(m2)}`;
      };

      const targetSpan = makeSpan(targetDur);
      const pool = [
        { act: acts[1], dur: targetDur, span: makeSpan(targetDur), ok: true },
        { act: acts[2], dur: durs[1], span: makeSpan(durs[1]), ok: false },
        { act: acts[3], dur: durs[2], span: makeSpan(durs[2]), ok: false },
        { act: acts[4], dur: durs[3], span: makeSpan(durs[3]), ok: false },
        { act: acts[5], dur: durs[4], span: makeSpan(durs[4]), ok: false }
      ];
      const shuffled = R.shuffle(pool);
      const choices = shuffled.map(x => `${x.act} ($${x.span}$)`);
      const answer = shuffled.findIndex(x => x.ok) + 1;
      const ansItem = shuffled[answer - 1];
      const durStr = targetDur >= 60
        ? (targetDur % 60 === 0 ? `$1$시간($60$분)` : `$1$시간 $${targetDur - 60}$분($${targetDur}$분)`)
        : `$${targetDur}$분`;

      return {
        question: `<보기>의 활동과 걸린 시간이 같은 것을 고르세요.`,
        figure: {
          tool: 'drawTimeInfoE53H',
          input: {
            mode: 'box',
            sub: 'list',
            title: '<보기>',
            lines: [`${acts[0]}  ${targetSpan}`]
          }
        },
        choices,
        answer,
        solution: `<보기>의 ${acts[0]}에 걸린 시간은 ${durStr}이고, ${ansItem.act}에 걸린 시간도 ${durStr}으로 같다.`
      };
    }
  });

  // 묶음 9 (문항 13, 14) - 4단계
  T.push({
    id: 'w21509',
    name: '표를 보고 활동을 더 오래(짧게) 한 사람 찾기',
    pages: [13, 14],
    level: 4,
    gen(R) {
      const names = R.sample(['현우', '미희', '원영', '지호', '민준', '서연', '도윤', '하은'], 3);
      const act = R.pick(['공부를', '그림 그리기를', '책 읽기를', '운동을', '피아노 연습을']);
      const durs = R.sample([65, 75, 80, 90, 95, 105, 110], 3);
      const askLonger = R.int(0, 1) === 0;

      const fmt = (h, m) => (m === 0 ? `${h}시` : `${h}시 ${m}분`);
      const rows = [];
      const info = [];
      for (let i = 0; i < 3; i++) {
        const h1 = R.int(1, 7);
        const m1 = R.pick([10, 15, 20, 25, 30, 40]);
        const tot = h1 * 60 + m1 + durs[i];
        const h2 = Math.floor(tot / 60);
        const m2 = tot % 60;
        rows.push([names[i], fmt(h1, m1), fmt(h2, m2)]);
        const dh = Math.floor(durs[i] / 60);
        const dm = durs[i] % 60;
        info.push({ name: names[i], dur: durs[i], str: `$${dh}$시간 $${dm}$분($${durs[i]}$분)` });
      }

      const sorted = info.slice().sort((a, b) => (askLonger ? b.dur - a.dur : a.dur - b.dur));
      const correctName = sorted[0].name;
      const otherNames = ['수아', '태민', '유진', '시우', '채원'].filter(n => !names.includes(n));
      const wrongs = [sorted[1].name, sorted[2].name, ...otherNames];
      const { choices, answer } = H.choices(R, correctName, wrongs);

      return {
        question: `세 친구가 ${act} 시작한 시각과 끝난 시각입니다. ${act} 가장 ${askLonger ? '오래' : '짧게'} 한 사람을 고르세요.`,
        figure: {
          tool: 'drawTimeInfoE53H',
          input: {
            mode: 'table',
            headers: ['', '시작한 시각', '끝난 시각'],
            rows
          }
        },
        choices,
        answer,
        solution: `걸린 시간은 ${info.map(x => `${x.name}: ${x.str}`).join(', ')}이므로 가장 ${askLonger ? '오래' : '짧게'} 한 사람은 ${correctName}이다.`
      };
    }
  });

  // 묶음 10 (문항 15, 16) - 3단계
  T.push({
    id: 'w21510',
    name: '일정표를 보고 걸리는 시간 구하기',
    pages: [15, 16],
    level: 3,
    gen(R) {
      const theme = R.pick([
        {
          title: '여행 일정표',
          headers: ['시간', '할 일'],
          acts: ['계곡으로 이동', '다슬기 잡기', '점심 식사', '산책하기']
        },
        {
          title: '축제 시간표',
          headers: ['시간', '행사 이름'],
          acts: ['활쏘기 체험', '전통 음식 체험', '점심 시간', '연날리기 체험']
        },
        {
          title: '현장 학습 일정표',
          headers: ['시간', '활동 내용'],
          acts: ['과학관 이동', '로봇 체험', '점심 식사', '우주관 관람']
        }
      ]);

      const durs = [
        R.pick([70, 80, 90, 100]),
        R.pick([80, 90, 100, 110]),
        60,
        R.pick([70, 80, 90, 100, 110])
      ];
      let cur = R.pick([8 * 60, 8 * 60 + 30, 9 * 60]);
      const pad = (n) => (n < 10 ? '0' + n : String(n));
      const fmt = (m) => {
        let h = Math.floor(m / 60);
        if (h > 12) h -= 12;
        return `${h}:${pad(m % 60)}`;
      };

      const rows = [];
      for (let i = 0; i < 4; i++) {
        const next = cur + durs[i];
        rows.push([`${fmt(cur)} ~ ${fmt(next)}`, theme.acts[i]]);
        cur = next;
      }

      const idx = R.pick([0, 1, 3]);
      const targetAct = theme.acts[idx];
      const targetDur = durs[idx];
      const ansH = Math.floor(targetDur / 60);
      const ansM = targetDur % 60;

      const ansStr = `㉠ $${ansH}$, ㉡ $${ansM}$`;
      const wrongs = [];
      for (const dm of [-30, -20, -10, 10, 20, 30, 40]) {
        const d = targetDur + dm;
        if (d > 60 && d !== targetDur && d % 60 !== 0) {
          wrongs.push(`㉠ $${Math.floor(d / 60)}$, ㉡ $${d % 60}$`);
        }
      }
      wrongs.push(`㉠ $${ansH + 1}$, ㉡ $${ansM}$`);
      const { choices, answer } = H.choices(R, ansStr, wrongs);

      return {
        question: `${theme.title}를 보고 ${targetAct}${H.josa(targetAct, '을를')} 하는 데 걸리는 시간은 몇 시간 몇 분인지 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n㉠$\\text{시간}$ ㉡$\\text{분}$`,
        figure: {
          tool: 'drawTimeInfoE53H',
          input: {
            mode: 'table',
            headers: theme.headers,
            rows
          }
        },
        choices,
        answer,
        solution: `${targetAct} 시간은 $${rows[idx][0]}$이므로 걸리는 시간은 $${ansH}$시간 $${ansM}$분이다.`
      };
    }
  });

  // 묶음 11 (문항 17) - 2단계
  T.push({
    id: 'w21511',
    name: '일과 시간의 관계 (1)',
    pages: [17],
    level: 2,
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const d = R.int(1, 4);
        const h = d * 24;
        const askD = R.int(0, 1) === 0;
        if (askD) {
          return {
            question: `□ 안에 알맞은 수를 쓰세요.\n$${h}\\text{시간}=$ □$\\text{일}$`,
            answer: d,
            solution: `$24$시간$=1$일이므로 $${h}$시간$=${d}$일이다.`
          };
        }
        return {
          question: `□ 안에 알맞은 수를 쓰세요.\n$${d}\\text{일}=$ □$\\text{시간}$`,
          answer: h,
          solution: `$1$일$=24$시간이므로 $${d}$일$=${h}$시간이다.`
        };
      }
      if (mode === 2) {
        const d = R.int(1, 3);
        const r = R.int(1, 15);
        const total = d * 24 + r;
        return {
          question: `□ 안에 알맞은 수를 쓰세요.\n$${d}\\text{일 } ${r}\\text{시간}=$ □$\\text{시간}$`,
          answer: total,
          solution: `$${d}$일$=${d * 24}$시간이므로 $${d}$일 $${r}$시간$=${d * 24}+${r}=${total}$(시간)이다.`
        };
      }
      const d = R.int(1, 2);
      const r = R.int(2, 20);
      const total = d * 24 + r;
      const ansStr = `㉠ $${d}$, ㉡ $${r}$`;
      const wrongs = [
        `㉠ $${d}$, ㉡ $${r + 2}$`,
        `㉠ $${d}$, ㉡ $${r > 4 ? r - 4 : r + 4}$`,
        `㉠ $${d + 1}$, ㉡ $${r}$`,
        `㉠ $${d + 1}$, ㉡ $${r + 2}$`,
        `㉠ $${d}$, ㉡ $${r + 6 <= 23 ? r + 6 : r - 6}$`
      ];
      const { choices, answer } = H.choices(R, ansStr, wrongs);
      return {
        question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$${total}\\text{시간}=$ ㉠$\\text{일}$ ㉡$\\text{시간}$`,
        choices,
        answer,
        solution: `$24$시간$=1$일이므로 $${total}$시간$=${d * 24}$시간$+${r}$시간$=${d}$일 $${r}$시간이다.`
      };
    }
  });

  // 묶음 12 (문항 18) - 3단계
  T.push({
    id: 'w21512',
    name: '일과 시간의 관계 (2)',
    pages: [18],
    level: 3,
    gen(R) {
      const d1 = R.int(2, 3);
      const r1 = R.int(2, 15);
      const tot1 = d1 * 24 + r1;

      const d2 = R.int(1, 3);
      const r2 = R.int(3, 22);
      const tot2 = d2 * 24 + r2;

      const ansStr = `㉠ $${tot1}$, ㉡ $${d2}$, ㉢ $${r2}$`;
      const wrongs = [
        `㉠ $${tot1 + 10}$, ㉡ $${d2}$, ㉢ $${r2}$`,
        `㉠ $${tot1}$, ㉡ $${d2}$, ㉢ $${r2 > 4 ? r2 - 4 : r2 + 4}$`,
        `㉠ $${tot1}$, ㉡ $${d2 + 1}$, ㉢ $${r2}$`,
        `㉠ $${d1 * 20 + r1}$, ㉡ $${d2}$, ㉢ $${r2}$`,
        `㉠ $${tot1 - 4}$, ㉡ $${d2 + 1}$, ㉢ $${r2}$`
      ];
      const { choices, answer } = H.choices(R, ansStr, wrongs);

      return {
        question: `㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) $${d1}\\text{일 } ${r1}\\text{시간}=$ ㉠$\\text{시간}$\n(2) $${tot2}\\text{시간}=$ ㉡$\\text{일}$ ㉢$\\text{시간}$`,
        choices,
        answer,
        solution: `(1) $${d1}$일$=${d1 * 24}$시간이므로 $${d1}$일 $${r1}$시간$=${tot1}$시간이다.\n(2) $${tot2}$시간$=${d2 * 24}$시간$+${r2}$시간$=${d2}$일 $${r2}$시간이다.`
      };
    }
  });

  // 묶음 13 (문항 19, 20) - 2단계
  T.push({
    id: 'w21513',
    name: '오전과 오후 알맞게 고르기',
    pages: [19, 20],
    level: 2,
    gen(R) {
      const amList = [
        '아침 $6$시', '아침 $7$시', '아침 $8$시', '새벽 $5$시', '오전 수업이 시작하는 $9$시'
      ];
      const pmList = [
        '저녁 $7$시', '저녁 $8$시', '저녁 $6$시', '낮 $2$시', '간식을 먹는 낮 $3$시', '밤 $9$시'
      ];
      const firstIsAm = R.int(0, 1) === 0;
      const secondIsAm = R.int(0, 1) === 0;
      const item1 = firstIsAm ? R.pick(amList) : R.pick(pmList);
      let item2 = secondIsAm ? R.pick(amList) : R.pick(pmList);
      while (item2 === item1) item2 = secondIsAm ? R.pick(amList) : R.pick(pmList);

      const ans1 = firstIsAm ? '오전' : '오후';
      const ans2 = secondIsAm ? '오전' : '오후';

      const thirdIsAm = R.int(0, 1) === 0;
      let item3 = thirdIsAm ? R.pick(amList) : R.pick(pmList);
      while (item3 === item1 || item3 === item2) item3 = thirdIsAm ? R.pick(amList) : R.pick(pmList);
      const ans3 = thirdIsAm ? '오전' : '오후';

      const ansStr = `(1) ${ans1}, (2) ${ans2}, (3) ${ans3}`;
      const allCombos = [];
      for (const a of ['오전', '오후']) {
        for (const b of ['오전', '오후']) {
          for (const c of ['오전', '오후']) {
            const s = `(1) ${a}, (2) ${b}, (3) ${c}`;
            if (s !== ansStr) allCombos.push(s);
          }
        }
      }
      const { choices, answer } = H.choices(R, ansStr, allCombos);

      return {
        question: `(1), (2), (3)의 시각을 오전과 오후로 알맞게 짝 지은 것을 고르세요.\n(1) ${item1}\n(2) ${item2}\n(3) ${item3}`,
        choices,
        answer,
        solution: `밤 $12$시부터 낮 $12$시까지는 오전이고, 낮 $12$시부터 밤 $12$시까지는 오후이다. 따라서 (1) ${ans1}, (2) ${ans2}, (3) ${ans3}이다.`
      };
    }
  });

  // 묶음 14-1 (문항 21) - 4단계 (시간 띠 포함)
  T.push({
    id: 'w21514',
    name: '오전과 오후 시계와 시간 띠를 보고 걸린 시간 구하기',
    pages: [21],
    level: 4,
    gen(R) {
      const name = R.pick(['시후', '민준', '서연', '지호', '하은', '도윤', '수아', '유진']);
      const place = R.pick([
        { inLabel: '학교에 들어간 시각', outLabel: '학교에서 나온 시각', word: '학교에 있었던' },
        { inLabel: '도서관에 들어간 시각', outLabel: '도서관에서 나온 시각', word: '도서관에 있었던' },
        { inLabel: '할머니 댁에 도착한 시각', outLabel: '할머니 댁에서 출발한 시각', word: '할머니 댁에 머무른' }
      ]);
      const h1 = R.int(8, 11);
      const h2 = R.int(1, 5);
      const diff = (12 - h1) + h2;
      const color = R.pick(COLORS);

      return {
        question: `${name}${H.josa(name, '은는') === '은' ? '이가' : '가'} ${place.word} 시간은 몇 시간인지 시간 띠에 나타내어 구하세요.`,
        figure: {
          tool: 'drawClockTimeE53H',
          input: {
            mode: 'twoClocks',
            c1: { hour: h1, min: 0, label: place.inLabel, badge: '오전' },
            c2: { hour: h2, min: 0, label: place.outLabel, badge: '오후' },
            color,
            strip: { startH: 12, hours: 12, stepMin: 60, ampm: true }
          }
        },
        answer: diff,
        solution: `오전 $${h1}$시부터 낮 $12$시까지 $${12 - h1}$시간이고, 낮 $12$시부터 오후 $${h2}$시까지 $${h2}$시간이므로 모두 $${12 - h1}+${h2}=${diff}$(시간)이다.`
      };
    }
  });

  // 묶음 14-2 (문항 22) - 4단계 (시계 2개만)
  T.push({
    id: 'w21515',
    name: '오전과 오후 시계를 보고 걸린 시간 구하기',
    pages: [22],
    level: 4,
    gen(R) {
      const name = R.pick(['경준', '하준', '서윤', '지우', '도현', '채원', '태민', '예나']);
      const place = R.pick([
        { inLabel: '학교에 들어간 시각', outLabel: '학교에서 나온 시각', word: '학교에 있었던' },
        { inLabel: '박물관에 들어간 시각', outLabel: '박물관에서 나온 시각', word: '박물관에 있었던' },
        { inLabel: '수영장에 들어간 시각', outLabel: '수영장에서 나온 시각', word: '수영장에 있었던' }
      ]);
      const h1 = R.int(8, 11);
      const h2 = R.int(1, 6);
      const diff = (12 - h1) + h2;
      const color = R.pick(COLORS);

      return {
        question: `${name}${H.josa(name, '은는') === '은' ? '이가' : '가'} ${place.inLabel}과 ${place.outLabel}입니다. ${name}${H.josa(name, '은는') === '은' ? '이가' : '가'} ${place.word} 시간은 몇 시간인지 구하세요.`,
        figure: {
          tool: 'drawClockTimeE53H',
          input: {
            mode: 'twoClocks',
            c1: { hour: h1, min: 0, label: place.inLabel, badge: '오전' },
            c2: { hour: h2, min: 0, label: place.outLabel, badge: '오후' },
            color
          }
        },
        answer: diff,
        solution: `오전 $${h1}$시부터 낮 $12$시까지 $${12 - h1}$시간이고, 낮 $12$시부터 오후 $${h2}$시까지 $${h2}$시간이므로 모두 $${12 - h1}+${h2}=${diff}$(시간)이다.`
      };
    }
  });

  // 묶음 15 (문항 23, 24) - 3단계
  T.push({
    id: 'w21516',
    name: '여행 일정표를 보고 오전과 오후 구분하기',
    pages: [23, 24],
    level: 3,
    gen(R) {
      const name = R.pick(['태수', '민호', '지민', '수현', '도윤', '하은', '준서', '유나']);
      const amActs = [
        { time: '9:30~11:00', act: '생태 공원 관람', short: '생태 공원 관람' },
        { time: '10:00~11:30', act: '다슬기 잡기', short: '다슬기 잡기' },
        { time: '9:30~11:00', act: '수목원 산책', short: '수목원 산책' },
        { time: '11:00~12:00', act: '미술관 구경', short: '미술관 구경' }
      ];
      const pmActs = [
        { time: '1:00~3:30', act: '동물원 구경', short: '동물원 구경' },
        { time: '1:30~4:00', act: '물놀이', short: '물놀이' },
        { time: '1:30~3:40', act: '놀이공원 방문', short: '놀이공원 방문' },
        { time: '2:00~4:00', act: '박물관 체험', short: '박물관 체험' }
      ];
      const pm2Acts = [
        { time: '4:00~5:30', act: '기념품 사기', short: '기념품 사기' },
        { time: '4:00~5:30', act: '케이블카 타기', short: '케이블카 타기' }
      ];

      const a1 = R.pick(amActs);
      const p1 = R.pick(pmActs);
      const p2 = R.pick(pm2Acts);

      const rows = [
        ['8:30~9:30', '이동'],
        [a1.time, a1.act],
        ['12:00~1:00', '점심 식사'],
        [p1.time, p1.act],
        [p2.time, p2.act],
        ['5:30~6:30', '집으로 이동']
      ];

      const pool = [
        { act: a1.short, ans: '오전' },
        { act: p1.short, ans: '오후' },
        { act: p2.short, ans: '오후' }
      ];
      const order = R.shuffle([0, 1, 2]);
      const q1 = pool[order[0]];
      const q2 = pool[order[1]];
      const q3 = pool[order[2]];

      const ansStr = `㉠ ${q1.ans}, ㉡ ${q2.ans}, ㉢ ${q3.ans}`;
      const allCombos = [];
      for (const x of ['오전', '오후']) {
        for (const y of ['오전', '오후']) {
          for (const z of ['오전', '오후']) {
            const s = `㉠ ${x}, ㉡ ${y}, ㉢ ${z}`;
            if (s !== ansStr) allCombos.push(s);
          }
        }
      }
      const { choices, answer } = H.choices(R, ansStr, allCombos);

      return {
        question: `${name}${H.josa(name, '은는') === '은' ? '이네' : '네'} 가족의 여행 일정표입니다. ㉠, ㉡, ㉢에 알맞은 말을 차례로 짝 지은 것을 고르세요.\n• ( ㉠ )에는 ${q1.act}${H.josa(q1.act, '을를')} 했습니다.\n• ( ㉡ )에는 ${q2.act}${H.josa(q2.act, '을를')} 했습니다.\n• ( ㉢ )에는 ${q3.act}${H.josa(q3.act, '을를')} 했습니다.`,
        figure: {
          tool: 'drawTimeInfoE53H',
          input: {
            mode: 'table',
            title: '여행 일정표',
            headers: ['시간', '할 일'],
            rows
          }
        },
        choices,
        answer,
        solution: `점심 식사($12$시부터 $1$시까지) 전인 ${a1.short}${H.josa(a1.short, '은는')} 오전이고, 점심 식사 후인 ${p1.short}, ${p2.short}${H.josa(p2.short, '은는')} 오후이다.`
      };
    }
  });

  // 묶음 16 (문항 25, 26) - 2단계
  T.push({
    id: 'w21517',
    name: '주일과 일, 년과 개월의 관계',
    pages: [25, 26],
    level: 2,
    gen(R) {
      const mode = R.int(1, 4);
      if (mode === 1) {
        const w = R.int(1, 8);
        return {
          question: `□ 안에 알맞은 수를 쓰세요.\n$${w}\\text{주일}=$ □$\\text{일}$`,
          answer: w * 7,
          solution: `$1$주일은 $7$일이므로 $${w}$주일은 $${w * 7}$일이다.`
        };
      }
      if (mode === 2) {
        const w = R.int(1, 8);
        const d = w * 7;
        return {
          question: `□ 안에 알맞은 수를 쓰세요.\n$${d}\\text{일}=$ □$\\text{주일}$`,
          answer: w,
          solution: `$7$일은 $1$주일이므로 $${d}$일은 $${w}$주일이다.`
        };
      }
      if (mode === 3) {
        const y = R.int(1, 5);
        return {
          question: `□ 안에 알맞은 수를 쓰세요.\n$${y}\\text{년}=$ □$\\text{개월}$`,
          answer: y * 12,
          solution: `$1$년은 $12$개월이므로 $${y}$년은 $${y * 12}$개월이다.`
        };
      }
      const y = R.int(1, 5);
      const m = y * 12;
      return {
        question: `□ 안에 알맞은 수를 쓰세요.\n$${m}\\text{개월}=$ □$\\text{년}$`,
        answer: y,
        solution: `$12$개월은 $1$년이므로 $${m}$개월은 $${y}$년이다.`
      };
    }
  });

  // 묶음 17 (문항 27, 28) - 2단계
  T.push({
    id: 'w21518',
    name: '달력을 보고 특정 날짜의 요일 찾기',
    pages: [27, 28],
    level: 2,
    gen(R) {
      const monthInfo = R.pick([
        { month: 3, days: 31 },
        { month: 4, days: 30 },
        { month: 5, days: 31 },
        { month: 6, days: 30 },
        { month: 7, days: 31 },
        { month: 8, days: 31 },
        { month: 9, days: 30 },
        { month: 10, days: 31 },
        { month: 11, days: 30 },
        { month: 12, days: 31 }
      ]);
      const startDay = R.int(0, 6);
      const targetDate = R.int(3, 28);
      const dowNames = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
      const dowIdx = (startDay + targetDate - 1) % 7;
      const ansStr = dowNames[dowIdx];
      const wrongs = dowNames.filter(d => d !== ansStr);
      const { choices, answer } = H.choices(R, ansStr, wrongs);

      const name = R.pick(['도영', '민준', '서연', '지호', '하은', '수아', '태민']);
      const event = R.pick([`${name}${H.josa(name, '은는') === '은' ? '이의' : '의'} 생일`, '현장 체험 학습 날', '학예회 날', '운동회 날', '가족 여행 날']);
      const color = R.pick(COLORS);

      return {
        question: `어느 해 $${monthInfo.month}$월 달력입니다. ${event}은 $${monthInfo.month}$월 $${targetDate}$일입니다. ${event}은 무슨 요일인지 고르세요.`,
        figure: {
          tool: 'drawCalendarE53H',
          input: {
            month: monthInfo.month,
            startDay,
            days: monthInfo.days,
            color
          }
        },
        choices,
        answer,
        solution: `달력에서 $${monthInfo.month}$월 $${targetDate}$일의 요일을 찾으면 ${ansStr}이다.`
      };
    }
  });

  // 묶음 18 (문항 29, 30) - 3단계
  T.push({
    id: 'w21519',
    name: '달력을 보고 1주일 후(전)의 날짜 구하기',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const monthInfo = R.pick([
        { month: 4, days: 30 },
        { month: 5, days: 31 },
        { month: 6, days: 30 },
        { month: 7, days: 31 },
        { month: 9, days: 30 },
        { month: 10, days: 31 }
      ]);
      const startDay = R.int(0, 6);
      const isAfter = R.int(0, 1) === 0;
      const weeks = R.pick([1, 2]);
      const baseDate = isAfter ? R.int(2, 15) : R.int(16, 28);
      const targetDate = isAfter ? baseDate + weeks * 7 : baseDate - weeks * 7;
      const color = R.pick(COLORS);

      return {
        question: `어느 해 $${monthInfo.month}$월 달력입니다. $${monthInfo.month}$월 $${baseDate}$일을 기준으로 $${weeks}$주일 ${isAfter ? '후' : '전'}는 며칠인지 수를 쓰세요.\n□$\\text{일}$`,
        figure: {
          tool: 'drawCalendarE53H',
          input: {
            month: monthInfo.month,
            startDay,
            days: monthInfo.days,
            color
          }
        },
        answer: targetDate,
        solution: `$1$주일은 $7$일이므로 $${weeks}$주일 ${isAfter ? '후는' : '전은'} $${baseDate}${isAfter ? '+' : '-'}${weeks * 7}=${targetDate}$(일)이다.`
      };
    }
  });

  // 묶음 19 (문항 31) - 3단계
  T.push({
    id: 'w21520',
    name: '날수가 30일인 달 찾기',
    pages: [31],
    level: 3,
    gen(R) {
      const months30 = [4, 6, 9, 11];
      const shownIdx = R.int(0, 3);
      const shown = months30[shownIdx];
      const hidden = months30.filter(m => m !== shown);
      const syms = ['㉠', '㉡', '㉢'];
      let hi = 0;
      const parts = months30.map(m => (m === shown ? `${m}월` : `${syms[hi++]}월`));

      const ansStr = `㉠ $${hidden[0]}$, ㉡ $${hidden[1]}$, ㉢ $${hidden[2]}$`;
      const wrongs = [
        `㉠ $${hidden[0] - 1}$, ㉡ $${hidden[1]}$, ㉢ $${hidden[2]}$`,
        `㉠ $${hidden[0]}$, ㉡ $${hidden[1] - 1}$, ㉢ $${hidden[2]}$`,
        `㉠ $${hidden[0]}$, ㉡ $${hidden[1]}$, ㉢ $${hidden[2] + 1}$`,
        `㉠ $${hidden[0] + 1}$, ㉡ $${hidden[1] + 1}$, ㉢ $${hidden[2]}$`,
        `㉠ $5$, ㉡ $7$, ㉢ $10$`
      ];
      const { choices, answer } = H.choices(R, ansStr, wrongs);

      return {
        question: `㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요. (단, ㉠$<$㉡$<$㉢입니다.)`,
        figure: {
          tool: 'drawTimeInfoE53H',
          input: {
            mode: 'box',
            sub: 'list',
            lines: [`날수가 30일인 달은 ${parts.join(', ')}입니다.`]
          }
        },
        choices,
        answer,
        solution: `일년 중 날수가 $30$일인 달은 $4$월, $6$월, $9$월, $11$월이다.`
      };
    }
  });

  // 묶음 20 (문항 32) - 4단계
  T.push({
    id: 'w21521',
    name: '날수가 31일인 달 찾기',
    pages: [32],
    level: 4,
    gen(R) {
      const months31 = [1, 3, 5, 7, 8, 10, 12];
      const hideIndices = R.sample([0, 1, 2, 3, 4, 5, 6], 4).sort((a, b) => a - b);
      const hidden = hideIndices.map(i => months31[i]);
      const syms = ['㉠', '㉡', '㉢', '㉣'];
      let hi = 0;
      const parts = months31.map((m, idx) => (hideIndices.includes(idx) ? `${syms[hi++]}월` : `${m}월`));

      const ansStr = `㉠ $${hidden[0]}$, ㉡ $${hidden[1]}$, ㉢ $${hidden[2]}$, ㉣ $${hidden[3]}$`;
      const wrongs = [
        `㉠ $${hidden[0]}$, ㉡ $${hidden[1]}$, ㉢ $${hidden[2] + 1}$, ㉣ $${hidden[3]}$`,
        `㉠ $${hidden[0] + 1}$, ㉡ $${hidden[1]}$, ㉢ $${hidden[2]}$, ㉣ $${hidden[3]}$`,
        `㉠ $${hidden[0]}$, ㉡ $${hidden[1] - 1 || 2}$, ㉢ $${hidden[2]}$, ㉣ $${hidden[3]}$`,
        `㉠ $${hidden[0]}$, ㉡ $${hidden[1]}$, ㉢ $${hidden[2]}$, ㉣ $${hidden[3] === 12 ? 11 : hidden[3] + 1}$`,
        `㉠ $2$, ㉡ $4$, ㉢ $6$, ㉣ $9$`
      ];
      const { choices, answer } = H.choices(R, ansStr, wrongs);

      return {
        question: `㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요. (단, ㉠$<$㉡$<$㉢$<$㉣입니다.)`,
        figure: {
          tool: 'drawTimeInfoE53H',
          input: {
            mode: 'box',
            sub: 'list',
            lines: [`날수가 31일인 달은 ${parts.slice(0, 4).join(', ')},`, `${parts.slice(4).join(', ')}입니다.`]
          }
        },
        choices,
        answer,
        solution: `일년 중 날수가 $31$일인 달은 $1$월, $3$월, $5$월, $7$월, $8$월, $10$월, $12$월이다.`
      };
    }
  });

  // 묶음 21 (문항 33, 34) - 3단계
  T.push({
    id: 'w21522',
    name: '달력을 보고 몇째 요일의 날짜 구하기',
    pages: [33, 34],
    level: 3,
    gen(R) {
      const monthInfo = R.pick([
        { month: 3, days: 31 },
        { month: 5, days: 31 },
        { month: 7, days: 31 },
        { month: 8, days: 31 },
        { month: 10, days: 31 },
        { month: 12, days: 31 }
      ]);
      const startDay = R.int(0, 6);
      const dowIdx = R.int(0, 6);
      const dowNames = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
      const weekOrdNames = ['첫째', '둘째', '셋째', '넷째'];
      const weekIdx = R.int(1, 3); // 둘째, 셋째, 넷째

      const firstDateOfDow = 1 + ((dowIdx - startDay + 7) % 7);
      const targetDate = firstDateOfDow + weekIdx * 7;

      const name = R.pick(['진희', '재연', '민준', '서연', '도윤', '하은', '지호']);
      const act = R.pick([
        { desc: `${name}${H.josa(name, '은는') === '은' ? '이는' : '는'} $${monthInfo.month}$월 ${weekOrdNames[weekIdx]} ${dowNames[dowIdx]}에 피아노 연주회를 합니다. 피아노 연주회는`, short: '피아노 연주회' },
        { desc: `${name}${H.josa(name, '은는') === '은' ? '이네' : '네'} 학교에서는 $${monthInfo.month}$월 ${weekOrdNames[weekIdx]} ${dowNames[dowIdx]}에 방학을 합니다. 방학은`, short: '방학' },
        { desc: `${name}${H.josa(name, '은는') === '은' ? '이는' : '는'} $${monthInfo.month}$월 ${weekOrdNames[weekIdx]} ${dowNames[dowIdx]}에 가족 여행을 갑니다. 가족 여행을 가는 날은`, short: '가족 여행을 가는 날' },
        { desc: `${name}${H.josa(name, '은는') === '은' ? '이네' : '네'} 반은 $${monthInfo.month}$월 ${weekOrdNames[weekIdx]} ${dowNames[dowIdx]}에 현장 체험 학습을 갑니다. 현장 체험 학습 날은`, short: '현장 체험 학습 날' }
      ]);
      const color = R.pick(COLORS);

      const ansStr = `㉠ $${monthInfo.month}$, ㉡ $${targetDate}$`;
      const wrongs = [];
      for (const dd of [-7, -1, 1, 7, 2]) {
        const d = targetDate + dd;
        if (d >= 1 && d <= monthInfo.days && d !== targetDate) {
          wrongs.push(`㉠ $${monthInfo.month}$, ㉡ $${d}$`);
        }
      }
      const { choices, answer } = H.choices(R, ansStr, wrongs);

      return {
        question: `어느 해 $${monthInfo.month}$월 달력입니다. ${act.desc} 몇 월 며칠인지 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n㉠$\\text{월}$ ㉡$\\text{일}$`,
        figure: {
          tool: 'drawCalendarE53H',
          input: {
            month: monthInfo.month,
            startDay,
            days: monthInfo.days,
            color
          }
        },
        choices,
        answer,
        solution: `$${monthInfo.month}$월 달력에서 ${weekOrdNames[weekIdx]} ${dowNames[dowIdx]}을 찾으면 $${monthInfo.month}$월 $${targetDate}$일이다.`
      };
    }
  });

  return {
    unit: 'w215',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w215',e)}}
