// ---- w538
if(!CALLS['w538']){CALLS['w538']=1;try{
/**
 * drawPouchNumLinesw538(input) : 구슬 주머니 모음과 가능성 수직선(0, 1/2, 1) 보기를 그린다.
 * 필드:
 *   - pouches: [{ label: string, balls: ('빨강'|'파랑'|'노랑'|'초록'|'보라')[] }]
 *   - lines: [{ label: string, pos: 0 | 0.5 | 1 }]
 * 예시: { "pouches": [{"label":"㉠","balls":["빨강","빨강","빨강","빨강"]},{"label":"㉡","balls":["파랑","파랑","파랑","파랑"]},{"label":"㉢","balls":["파랑","빨강","파랑","빨강"]}], "lines": [{"label":"가","pos":0},{"label":"나","pos":0.5},{"label":"다","pos":1}] }
 */
function drawPouchNumLinesw538(input) {
  const pouches = input.pouches || [];
  const lines = input.lines || [];
  const W = 330;
  const H = 310;
  const COLORS = {
    '빨강': '#E2553A',
    '파랑': '#3B7DDD',
    '노랑': '#F4C430',
    '초록': '#3DA862',
    '보라': '#8A56C2'
  };
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  const n = pouches.length || 1;
  const stepX = (W - 30) / n;
  for (let i = 0; i < n; i++) {
    const p = pouches[i];
    const cx = 15 + stepX * (i + 0.5);
    const cy = 62;
    s += `<text x="${cx - 38}" y="22" font-size="16" font-family="sans-serif" fill="#1B3A5B">${p.label || ''}</text>`;
    s += `<path d="M ${cx - 14} ${cy - 34} L ${cx - 22} ${cy - 46} Q ${cx} ${cy - 41} ${cx + 22} ${cy - 46} L ${cx + 14} ${cy - 34} Z" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<circle cx="${cx}" cy="${cy + 4}" r="33" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
    s += `<rect x="${cx - 16}" y="${cy - 35}" width="32" height="5" rx="2.5" fill="#ED764B"/>`;
    const balls = p.balls || [];
    const pos = [[-13, -4], [13, -4], [-11, 16], [11, 16], [0, 6]];
    for (let j = 0; j < balls.length && j < pos.length; j++) {
      const bx = cx + pos[j][0];
      const by = cy + pos[j][1];
      const col = COLORS[balls[j]] || '#E2553A';
      s += `<circle cx="${bx}" cy="${by}" r="8.5" fill="${col}" stroke="#1B3A5B" stroke-width="1"/>`;
      s += `<circle cx="${bx - 2.5}" cy="${by - 2.5}" r="2.2" fill="#FFFFFF" opacity="0.7"/>`;
    }
  }
  const x0 = 64, x1 = 290, xm = (x0 + x1) / 2;
  for (let i = 0; i < lines.length; i++) {
    const ln = lines[i];
    const y = 148 + i * 56;
    s += `<text x="32" y="${y + 5}" font-size="15" font-family="sans-serif" text-anchor="middle" fill="#1B3A5B">${ln.label}</text>`;
    s += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="#1B3A5B" stroke-width="1.8"/>`;
    for (const tx of [x0, xm, x1]) {
      s += `<line x1="${tx}" y1="${y - 6}" x2="${tx}" y2="${y + 6}" stroke="#1B3A5B" stroke-width="1.8"/>`;
    }
    s += `<text x="${x0}" y="${y + 22}" font-size="15" font-family="sans-serif" text-anchor="middle" fill="#1B3A5B">0</text>`;
    s += `<text x="${x1}" y="${y + 22}" font-size="15" font-family="sans-serif" text-anchor="middle" fill="#1B3A5B">1</text>`;
    s += `<text x="${xm}" y="${y + 18}" font-size="13" font-family="sans-serif" text-anchor="middle" fill="#1B3A5B">1</text>`;
    s += `<line x1="${xm - 7}" y1="${y + 21}" x2="${xm + 7}" y2="${y + 21}" stroke="#1B3A5B" stroke-width="1.3"/>`;
    s += `<text x="${xm}" y="${y + 34}" font-size="13" font-family="sans-serif" text-anchor="middle" fill="#1B3A5B">2</text>`;
    const ax = x0 + (x1 - x0) * ln.pos;
    s += `<line x1="${ax}" y1="${y - 24}" x2="${ax}" y2="${y - 9}" stroke="#E2553A" stroke-width="2"/>`;
    s += `<polygon points="${ax},${y - 7} ${ax - 4},${y - 14} ${ax + 4},${y - 14}" fill="#E2553A"/>`;
  }
  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawPouchNumLinesw538: function (input) { return drawPouchNumLinesw538(input); }
};

REGISTER((function (H) {
  const T = [];
  const NAMES = ['은철', '주희', '경훈', '민아', '하영', '지원', '세민', '경준', '승호', '예솔', '승환', '효정', '미현', '태영', '하율', '채린', '태경', '준호', '보라', '지민', '은혜', '선우', '민서', '은수', '지호', '예서', '지수', '현우', '한별', '정식', '동규', '지희', '준기', '민하', '경민', '인준', '정민', '지영', '세훈', '지윤', '승현', '영민', '정우', '희수', '준성', '지우'];

  // 묶음 1 (1, 2, 3, 4번) - 3단계: 표를 보고 평균 구하기
  T.push({
    id: 'w53801',
    name: '표를 보고 평균 구하기',
    pages: [1, 2, 3, 4],
    level: 3,
    gen(R) {
      const mode = R.int(0, 2);
      const avg = R.int(16, 45);
      const offs = R.shuffle([-6, -4, -3, -2, -1, 1, 2, 3, 4, 6]).slice(0, 3);
      const d4 = -(offs[0] + offs[1] + offs[2]);
      const vals = R.shuffle([avg + offs[0], avg + offs[1], avg + offs[2], avg + d4]);
      const sum = avg * 4;
      if (mode === 0) {
        const kids = R.sample(NAMES, 4);
        const subj = R.pick([
          { title: '학생별 몸무게', label: '몸무게(kg)', unit: 'kg', name: '몸무게' },
          { title: '학생별 줄넘기 기록', label: '기록(회)', unit: '회', name: '줄넘기 기록' },
          { title: '학생별 독서량', label: '권수(권)', unit: '권', name: '독서량' }
        ]);
        return {
          question: `${kids[0]}${H.josa(kids[0], '이') === '이' ? '이' : ''}네 모둠 학생들의 ${subj.name}${H.josa(subj.name, '을를')} 조사하여 나타낸 표입니다. ${kids[0]}${H.josa(kids[0], '이') === '이' ? '이' : ''}네 모둠 학생들의 ${subj.name}의 평균은 몇 ${subj.unit}인지 구하세요.`,
          figure: {
            tool: 'drawRangeTableE176H',
            input: {
              mode: 'table',
              title: subj.title,
              rowHeader: true,
              rows: [['이름', ...kids], [subj.label, ...vals]]
            }
          },
          answer: avg,
          solution: `(${subj.name}의 평균)$=(${vals.join('+')})\\div 4=${sum}\\div 4=${avg}$(${subj.unit})이다.`
        };
      } else if (mode === 1) {
        const city = R.pick(['서울', '부산', '대전', '대구', '광주', '인천']);
        return {
          question: `다음은 어느 날 ${city}의 기온을 오전 $4$시부터 $5$시간마다 측정하여 나타낸 표입니다. 이 날의 평균 기온은 몇 $°\\text{C}$인지 구하세요.`,
          figure: {
            tool: 'drawRangeTableE176H',
            input: {
              mode: 'table',
              title: `${city}의 기온`,
              rowHeader: true,
              rows: [['시각', '오전 4시', '오전 9시', '오후 2시', '오후 7시'], ['온도(°C)', ...vals]]
            }
          },
          answer: avg,
          solution: `(평균 기온)$=(${vals.join('+')})\\div 4=${sum}\\div 4=${avg}(°\\text{C})$이다.`
        };
      } else {
        const who = R.pick(NAMES);
        const tAvg = R.int(110, 180);
        const tVals = R.shuffle([tAvg + offs[0], tAvg + offs[1], tAvg + offs[2], tAvg + d4]);
        const tSum = tAvg * 4;
        return {
          question: `다음은 ${who}의 타자 수를 조사하여 나타낸 표입니다. ${who}의 타자 수의 평균은 몇 타인지 구하세요.`,
          figure: {
            tool: 'drawRangeTableE176H',
            input: {
              mode: 'table',
              title: `${who}의 타자 수`,
              rowHeader: true,
              rows: [['회', '1회', '2회', '3회', '4회'], ['타자 수(타)', ...tVals]]
            }
          },
          answer: tAvg,
          solution: `(타자 수의 평균)$=(${tVals.join('+')})\\div 4=${tSum}\\div 4=${tAvg}$(타)이다.`
        };
      }
    }
  });

  // 묶음 2 (5, 6, 7, 8번) - 3단계: 평균의 의미를 바르게 말한 사람 찾기
  T.push({
    id: 'w53802',
    name: '평균을 가장 적절하게 말한 사람 고르기',
    pages: [5, 6, 7, 8],
    level: 3,
    gen(R) {
      const subjs = [
        { title: '윗몸 말아 올리기 기록', col1: '이름', col2: '기록(번)', unit: '번', desc: '윗몸 말아 올리기 기록', minA: 12, maxA: 25, isClass: false },
        { title: '학생별 줄넘기 기록', col1: '이름', col2: '기록(개)', unit: '개', desc: '줄넘기 기록', minA: 70, maxA: 95, isClass: false },
        { title: '반별 안경을 쓴 학생 수', col1: '반', col2: '학생 수(명)', unit: '명', desc: '반별 안경을 쓴 학생 수', minA: 8, maxA: 15, isClass: true }
      ];
      const subj = R.pick(subjs);
      const avg = R.int(subj.minA, subj.maxA);
      const offs = [-3, -1, 0, 1, 3];
      const shift = R.pick([-1, 1]);
      offs[0] -= shift;
      offs[4] += shift;
      const vals = R.shuffle(offs.map(d => avg + d));
      const maxV = Math.max(...vals);
      const minV = Math.min(...vals);

      const pool = R.sample(NAMES, 8);
      const row1 = subj.isClass ? ['1반', '2반', '3반', '4반', '5반'] : pool.slice(0, 5);
      const speakers = pool.slice(5, 8);
      const roles = [R.pick(['boy', 'girl']), R.pick(['boy', 'girl']), R.pick(['boy', 'girl'])];

      const statements = [
        {
          ok: true,
          lines: [`${subj.desc}${H.josa(subj.desc, '을를')} 고르게 하여`, `구하면 ${avg}${subj.unit}이야.`]
        },
        {
          ok: false,
          lines: [subj.isClass ? `${subj.desc}가` : `한 명당 ${subj.desc}이`, `${maxV}${subj.unit} 정도라고 할 수 있어.`]
        },
        {
          ok: false,
          lines: [subj.isClass ? `${subj.desc}가` : `한 명당 ${subj.desc}이`, `${minV}${subj.unit} 정도라고 할 수 있어.`]
        }
      ];
      const ord = R.shuffle([0, 1, 2]);
      const kids = ord.map((idx, i) => ({
        name: speakers[i],
        role: roles[i],
        lines: statements[idx].lines
      }));
      const ansIdx = ord.indexOf(0);
      const correctName = speakers[ansIdx];
      const choices = R.shuffle(speakers);
      const answer = choices.indexOf(correctName) + 1;

      const intro = subj.isClass
        ? `${pool[0]}${H.josa(pool[0], '이') === '이' ? '이' : ''}네 학교 $5$학년 학생들 중 ${subj.desc}${H.josa(subj.desc, '을를')} 나타낸 표입니다. 가장 적절하게 말한 사람은 누구인지 고르세요.`
        : `${row1[0]}${H.josa(row1[0], '이') === '이' ? '이' : ''}네 모둠 학생들의 ${subj.desc}${H.josa(subj.desc, '을를')} 나타낸 표입니다. ${subj.desc}${H.josa(subj.desc, '을를')} 학생별로 고르게 하여 구한 수를 가장 적절하게 말한 사람은 누구인지 고르세요.`;

      return {
        question: intro,
        figure: {
          tool: 'drawAvgTableE195H',
          input: {
            mode: 'tables',
            tables: [{
              title: subj.title,
              rowHeader: true,
              rows: [[subj.col1, ...row1], [subj.col2, ...vals]]
            }],
            kids
          }
        },
        choices,
        answer,
        solution: `자료를 고르게 한 값인 평균은 $(${vals.join('+')})\\div 5=${avg}$(${subj.unit})이므로 가장 적절하게 말한 사람은 ${correctName}이다.`
      };
    }
  });

  // 묶음 3 (9번) - 3단계: 두 양계장의 평균 판매량 비교하기
  T.push({
    id: 'w53803',
    name: '두 곳의 평균 비교하기 (표)',
    pages: [9],
    level: 3,
    gen(R) {
      const avgA = R.int(22, 48);
      const diff = R.pick([-4, -3, -2, 2, 3, 4]);
      const avgB = avgA + diff;
      const make4 = (m) => {
        const d = R.pick([[1, 2, -1, -2], [2, 3, -1, -4], [1, 3, -2, -2]]);
        return R.shuffle(d.map(x => m + x));
      };
      const valsA = make4(avgA);
      const valsB = make4(avgB);
      const askLess = R.int(0, 1) === 0;
      const subj = R.pick([
        { place: '양계장', item: '달걀 판매량', col: '판매량(상자)', unit: '상자', head: ['월', '1월', '2월', '3월', '4월'] },
        { place: '농장', item: '사과 수확량', col: '수확량(상자)', unit: '상자', head: ['월', '9월', '10월', '11월', '12월'] },
        { place: '문구점', item: '공책 판매량', col: '판매량(권)', unit: '권', head: ['요일', '월', '화', '수', '목'] }
      ]);
      const correct = askLess
        ? (avgA < avgB ? `가 ${subj.place}` : `나 ${subj.place}`)
        : (avgA > avgB ? `가 ${subj.place}` : `나 ${subj.place}`);
      const wrongs = [
        `가 ${subj.place}`,
        `나 ${subj.place}`,
        `두 ${subj.place}의 평균이 같습니다`,
        `가 ${subj.place}이 $${Math.abs(diff) + 2}$${subj.unit} 더 ${askLess ? '적습니다' : '많습니다'}`,
        `비교할 수 없습니다`
      ].filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음은 가와 나 ${subj.place}의 ${subj.item}${H.josa(subj.item, '을를')} 나타낸 표입니다. 가와 나 ${subj.place} 중 평균 ${subj.item}이 더 ${askLess ? '적은' : '많은'} 곳은 어디인지 고르세요.`,
        figure: {
          tool: 'drawTableBoxE177H',
          input: {
            mode: 'table',
            tables: [
              { title: `가 ${subj.place}의 ${subj.item}`, rowHeader: true, rows: [subj.head, [subj.col, ...valsA]] },
              { title: `나 ${subj.place}의 ${subj.item}`, rowHeader: true, rows: [subj.head, [subj.col, ...valsB]] }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `가 ${subj.place}의 평균은 $(${valsA.join('+')})\\div 4=${avgA}$(${subj.unit})이고, 나 ${subj.place}의 평균은 $(${valsB.join('+')})\\div 4=${avgB}$(${subj.unit})이므로 더 ${askLess ? '적은' : '많은'} 곳은 ${correct}이다.`
      };
    }
  });

  // 묶음 4 (10번) - 4단계: 두 사람의 평균 타자 속도 비교하기
  T.push({
    id: 'w53804',
    name: '두 사람의 기록 표에서 평균 비교하기',
    pages: [10],
    level: 4,
    gen(R) {
      const [p1, p2] = R.sample(NAMES, 2);
      const avg1 = R.int(145, 190);
      const diff = R.pick([-6, -4, -3, -2, 2, 3, 4, 6]);
      const avg2 = avg1 + diff;
      const make4 = (m) => {
        const d = R.pick([[-7, 7, 1, -1], [-5, 8, -2, -1], [-6, 9, -4, 1], [-8, 6, 5, -3]]);
        return R.shuffle(d.map(x => m + x));
      };
      const v1 = make4(avg1);
      const v2 = make4(avg2);
      const askFaster = R.int(0, 1) === 0;
      const win = askFaster ? (avg1 > avg2 ? p1 : p2) : (avg1 < avg2 ? p1 : p2);
      const lose = win === p1 ? p2 : p1;
      const ch = H.choices(R, win, [
        lose,
        `${p1}${H.josa(p1, '과와')} ${p2}의 평균이 같습니다`,
        `${lose}${H.josa(lose, '이가')} $${Math.abs(diff)}$타 더 ${askFaster ? '빠릅니다' : '느립니다'}`,
        `알 수 없습니다`
      ]);
      return {
        question: `다음은 ${p1}${H.josa(p1, '과와')} ${p2}의 $1$분간 타자 속도를 나타낸 표입니다. 평균 타자 속도가 더 ${askFaster ? '빠른' : '느린'} 사람은 누구인지 고르세요.`,
        figure: {
          tool: 'drawTableBoxE177H',
          input: {
            mode: 'table',
            tables: [
              { title: `${p1}의 1분간 타자 속도`, rowHeader: true, rows: [['횟수', 1, 2, 3, 4], ['타자 속도(타)', ...v1]] },
              { title: `${p2}의 1분간 타자 속도`, rowHeader: true, rows: [['횟수', 1, 2, 3, 4], ['타자 속도(타)', ...v2]] }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${p1}의 평균 타자 속도는 $(${v1.join('+')})\\div 4=${avg1}$(타)이고, ${p2}의 평균 타자 속도는 $(${v2.join('+')})\\div 4=${avg2}$(타)이므로 더 ${askFaster ? '빠른' : '느린'} 사람은 ${win}이다.`
      };
    }
  });

  // 묶음 5 (11, 12, 13, 14, 15, 16번) - 3단계: 상자 안의 자료 값의 평균 구하기
  T.push({
    id: 'w53805',
    name: '상자 속 수들의 평균 구하기',
    pages: [11, 12, 13, 14, 15, 16],
    level: 3,
    gen(R) {
      const item = R.pick([
        { box: '상자', name: '클립', unit: '개' },
        { box: '주머니', name: '구슬', unit: '개' },
        { box: '상자', name: '토마토', unit: '개' },
        { box: '상자', name: '집게', unit: '개' },
        { box: '바구니', name: '밤', unit: '개' }
      ]);
      const avg = R.int(20, 58);
      const offs = R.pick([
        [-12, -5, 1, 4, 12],
        [-9, -4, 0, 5, 8],
        [-15, -3, 2, 6, 10],
        [-6, -4, -2, 4, 8]
      ]);
      const vals = R.shuffle(offs.map(d => avg + d));
      const withUnit = R.int(0, 1) === 0;
      const items = vals.map(v => withUnit ? `${v}${item.unit}` : String(v));
      const sum = avg * 5;
      return {
        question: `${item.box} $5$개에 들어 있는 ${item.name}의 수는 다음과 같습니다. 한 ${item.box}에 들어 있는 ${item.name}${H.josa(item.name, '은는')} 평균 몇 ${item.unit}인지 구하세요.`,
        figure: {
          tool: 'drawRangeBoxE176H',
          input: {
            mode: 'numBox',
            cols: 5,
            items
          }
        },
        answer: avg,
        solution: `(평균)$=(${vals.join('+')})\\div 5=${sum}\\div 5=${avg}$(${item.unit})이다.`
      };
    }
  });

  // 묶음 6 (17, 18번) - 4단계: 자료 수가 다른 두 모둠의 평균 비교하기
  T.push({
    id: 'w53806',
    name: '자료 수가 다른 두 모둠의 평균 비교하기',
    pages: [17, 18],
    level: 4,
    gen(R) {
      const [g1, g2] = R.sample(NAMES, 2);
      const avg1 = R.int(22, 38);
      const diff = R.pick([-4, -3, -2, 2, 3, 4]);
      const avg2 = avg1 + diff;
      const offs6 = R.shuffle([-9, -4, -3, -1, 4, 13]);
      const offs5 = R.shuffle([-8, -4, -1, 5, 8]);
      const v1 = offs6.map(d => avg1 + d);
      const v2 = offs5.map(d => avg2 + d);
      const subj = R.pick([
        { name: '윗몸일으키기 기록', unit: '회' },
        { name: '줄넘기 기록', unit: '회' },
        { name: '턱걸이 기록', unit: '회' },
        { name: '제기차기 기록', unit: '번' }
      ]);
      const askBetter = R.int(0, 1) === 0;
      const win = askBetter
        ? (avg1 > avg2 ? `${g1}${H.josa(g1, '이') === '이' ? '이' : ''}네 모둠` : `${g2}${H.josa(g2, '이') === '이' ? '이' : ''}네 모둠`)
        : (avg1 < avg2 ? `${g1}${H.josa(g1, '이') === '이' ? '이' : ''}네 모둠` : `${g2}${H.josa(g2, '이') === '이' ? '이' : ''}네 모둠`);
      const lose = win.startsWith(g1) ? `${g2}${H.josa(g2, '이') === '이' ? '이' : ''}네 모둠` : `${g1}${H.josa(g1, '이') === '이' ? '이' : ''}네 모둠`;
      const ch = H.choices(R, win, [
        lose,
        `두 모둠의 평균이 같습니다`,
        `학생 수가 더 많은 ${g1}${H.josa(g1, '이') === '이' ? '이' : ''}네 모둠이 항상 높습니다`,
        `학생 수가 달라 비교할 수 없습니다`
      ]);
      return {
        question: `다음은 ${g1}${H.josa(g1, '이') === '이' ? '이' : ''}네 모둠과 ${g2}${H.josa(g2, '이') === '이' ? '이' : ''}네 모둠 학생들의 ${subj.name}${H.josa(subj.name, '을를')} 나타낸 것입니다. 어느 모둠 학생들의 평균 기록이 더 ${askBetter ? '높은지' : '낮은지'} 고르세요.`,
        figure: {
          tool: 'drawTableBoxE177H',
          input: {
            mode: 'box',
            lines: [
              `${g1}${H.josa(g1, '이') === '이' ? '이' : ''}네 모둠 (단위: ${subj.unit})`,
              v1.join('   '),
              `${g2}${H.josa(g2, '이') === '이' ? '이' : ''}네 모둠 (단위: ${subj.unit})`,
              v2.join('   ')
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${g1}${H.josa(g1, '이') === '이' ? '이' : ''}네 모둠의 평균은 $(${v1.join('+')})\\div 6=${avg1}$(${subj.unit})이고, ${g2}${H.josa(g2, '이') === '이' ? '이' : ''}네 모둠의 평균은 $(${v2.join('+')})\\div 5=${avg2}$(${subj.unit})이므로 평균 기록이 더 ${askBetter ? '높은' : '낮은'} 모둠은 ${win}이다.`
      };
    }
  });

  // 묶음 7 (19, 20번) - 2단계: 일어날 가능성이 확실한/불가능한 사건 찾기
  T.push({
    id: 'w53807',
    name: '일어날 가능성이 확실한 사건 고르기',
    pages: [19, 20],
    level: 2,
    gen(R) {
      const mode = R.int(0, 1);
      const sureEvents = [
        '내일 아침에 동쪽에서 해가 뜰 가능성',
        '1년은 12달일 가능성',
        '주사위 1개를 굴릴 때 1 이상 6 이하의 눈이 나올 가능성',
        '빨간색 공만 5개 들어 있는 주머니에서 빨간색 공을 꺼낼 가능성',
        '오늘이 화요일이면 내일은 수요일일 가능성',
        '계산기로 1+1=을 누르면 2가 나올 가능성'
      ];
      const otherEvents = [
        '친구의 생일과 내 생일이 같을 가능성',
        '동전을 던졌을 때 숫자 면이 나올 가능성',
        '한 명의 아이가 태어날 때 여자아이일 가능성',
        '빨간색 공 4개가 있는 주머니에서 파란색 공을 꺼낼 가능성',
        '내일 비가 올 가능성',
        '주사위 1개를 굴릴 때 짝수 눈이 나올 가능성',
        '횡단보도 신호등에서 초록불이 켜질 가능성',
        '주사위 1개를 굴릴 때 7의 눈이 나올 가능성'
      ];
      if (mode === 0) {
        const correct = R.pick(sureEvents);
        const wrongs = R.sample(otherEvents, 5);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `사건이 일어날 가능성이 확실한 것은 어느 것인지 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `반드시 일어나는 확실한 사건은 '${correct}'이다.`
        };
      } else {
        const kids = R.sample(NAMES, 3);
        const sureTalk = R.pick([
          '오늘이 화요일이니까 내일은 수요일일 거야.',
          '오늘이 금요일이니까 내일은 토요일일 거야.',
          '내일 아침에는 동쪽에서 해가 뜰 거야.',
          '파란색 구슬만 들어 있는 상자에서 구슬을 꺼내면 파란색일 거야.',
          '주사위 1개를 굴리면 6 이하의 눈이 나올 거야.'
        ]);
        const otherTalks = R.sample([
          '내일은 비가 올 거야.',
          '100원짜리 동전을 던지면 그림 면이 나올 거야.',
          '500원짜리 동전을 던지면 숫자 면이 나올 거야.',
          '주사위 1개를 굴리면 3의 눈이 나올 거야.',
          '내일 전학 오는 친구는 남학생일 거야.',
          '강아지가 날개를 달고 하늘을 날 거야.'
        ], 2);
        const talks = [sureTalk, otherTalks[0], otherTalks[1]];
        const ord = R.shuffle([0, 1, 2]);
        const lines = ord.map((idx, i) => `· ${kids[i]} : ${talks[idx]}`);
        const ansKid = kids[ord.indexOf(0)];
        const wrongKids = kids.filter(k => k !== ansKid).concat(R.sample(NAMES.filter(n => !kids.includes(n)), 3));
        const ch = H.choices(R, ansKid, wrongKids);
        return {
          question: `일어날 가능성이 확실한 사건을 이야기한 사람은 누구인지 고르세요.`,
          figure: {
            tool: 'drawTableBoxE177H',
            input: {
              mode: 'box',
              align: 'left',
              lines
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `반드시 일어나는 확실한 사건을 이야기한 사람은 ${ansKid}이다.`
        };
      }
    }
  });

  // 묶음 8 (21, 22번) - 2단계: 사건이 일어날 가능성을 말로 나타내기
  T.push({
    id: 'w53808',
    name: '사건이 일어날 가능성 짝 짓기',
    pages: [21, 22],
    level: 2,
    gen(R) {
      const impList = [
        '강아지가 날개를 달고 하늘을 날 가능성',
        '동물원에 살아 있는 공룡이 있을 가능성',
        '주사위 1개를 굴려 7의 눈이 나올 가능성',
        '빨간 공만 든 주머니에서 파란 공을 꺼낼 가능성'
      ];
      const sureList = [
        '흰색 공만 들어 있는 주머니에서 흰색 공을 꺼낼 가능성',
        '계산기로 1+1=을 누르면 2가 나올 가능성',
        '내일 아침에 동쪽에서 해가 뜰 가능성',
        '1년이 12달일 가능성'
      ];
      const halfList = [
        '500원짜리 동전을 던져 숫자 면이 나올 가능성',
        '100원짜리 동전을 던져 그림 면이 나올 가능성',
        '주사위 1개를 굴려 홀수의 눈이 나올 가능성',
        '주사위 1개를 굴려 짝수의 눈이 나올 가능성'
      ];
      const evs = [
        { type: '불가능하다', text: R.pick(impList) },
        { type: '확실하다', text: R.pick(sureList) },
        { type: '반반이다', text: R.pick(halfList) }
      ];
      const ord = R.shuffle([0, 1, 2]);
      const picked = ord.map(i => evs[i]);
      const correct = `(1) ${picked[0].type}, (2) ${picked[1].type}, (3) ${picked[2].type}`;
      const perms = [
        ['확실하다', '불가능하다', '반반이다'],
        ['확실하다', '반반이다', '불가능하다'],
        ['불가능하다', '확실하다', '반반이다'],
        ['불가능하다', '반반이다', '확실하다'],
        ['반반이다', '확실하다', '불가능하다'],
        ['반반이다', '불가능하다', '확실하다']
      ];
      const wrongs = perms.map(p => `(1) ${p[0]}, (2) ${p[1]}, (3) ${p[2]}`).filter(s => s !== correct);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음 (1), (2), (3)의 사건이 일어날 가능성을 차례로 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawTableBoxE177H',
          input: {
            mode: 'box',
            align: 'left',
            lines: [
              `(1) ${picked[0].text}`,
              `(2) ${picked[1].text}`,
              `(3) ${picked[2].text}`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1)은 '${picked[0].type}', (2)는 '${picked[1].type}', (3)은 '${picked[2].type}'이다.`
      };
    }
  });

  // 묶음 9 (23, 24, 25, 26번) - 2단계: 주사위를 굴릴 때 일이 일어날 가능성 고르기
  T.push({
    id: 'w53809',
    name: '주사위 눈이 나올 가능성 고르기',
    pages: [23, 24, 25, 26],
    level: 2,
    gen(R) {
      const cases = [
        { cond: '주사위 눈의 수가 $0$ 초과로 나올', ans: '확실하다', reason: '주사위 눈의 수는 $1$부터 $6$까지이므로 모두 $0$ 초과이다.' },
        { cond: '주사위 눈의 수가 $1$ 이상 $6$ 이하로 나올', ans: '확실하다', reason: '주사위 눈의 수는 항상 $1$ 이상 $6$ 이하이다.' },
        { cond: '주사위 눈의 수가 $7$ 미만으로 나올', ans: '확실하다', reason: '주사위 눈의 수는 $1$부터 $6$까지이므로 모두 $7$ 미만이다.' },
        { cond: '주사위 눈의 수가 $6$ 초과로 나올', ans: '불가능하다', reason: '주사위 눈의 수는 $6$ 이하이므로 $6$ 초과인 눈은 나올 수 없다.' },
        { cond: '주사위 눈의 수가 $7$ 이상으로 나올', ans: '불가능하다', reason: '주사위 눈의 수는 $1$부터 $6$까지이므로 $7$ 이상은 나올 수 없다.' },
        { cond: '주사위 눈의 수가 홀수로 나올', ans: '반반이다', reason: '홀수 눈은 $1, 3, 5$의 $3$가지이고 짝수 눈도 $2, 4, 6$의 $3$가지이므로 반반이다.' },
        { cond: '주사위 눈의 수가 짝수로 나올', ans: '반반이다', reason: '짝수 눈은 $2, 4, 6$의 $3$가지이고 홀수 눈도 $1, 3, 5$의 $3$가지이므로 반반이다.' },
        { cond: '주사위 눈의 수가 $3$ 이하로 나올', ans: '반반이다', reason: '$3$ 이하의 눈은 $1, 2, 3$의 $3$가지이므로 전체 $6$가지 중 절반이다.' },
        { cond: '주사위 눈의 수가 $4$ 이상으로 나올', ans: '반반이다', reason: '$4$ 이상의 눈은 $4, 5, 6$의 $3$가지이므로 전체 $6$가지 중 절반이다.' }
      ];
      const c = R.pick(cases);
      const ord = R.shuffle(['불가능하다', '반반이다', '확실하다']);
      const labels = ['가', '나', '다'];
      const ansSym = labels[ord.indexOf(c.ans)];
      const ansText = `${ansSym}. ${c.ans}`;
      const wrongs = labels.map((l, i) => `${l}. ${ord[i]}`).filter(x => x !== ansText).concat([
        '라. 거의 일어나지 않는다',
        '마. 매우 높다',
        '바. 알 수 없다'
      ]);
      const ch = H.choices(R, ansText, wrongs);
      return {
        question: `주사위 한 개를 굴릴 때 ${c.cond} 일이 일어날 가능성을 찾아 고르세요.`,
        figure: {
          tool: 'drawTableBoxE177H',
          input: {
            mode: 'box',
            align: 'center',
            lines: [`가. ${ord[0]}   나. ${ord[1]}   다. ${ord[2]}`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${c.reason} 따라서 가능성은 '${ansText}'이다.`
      };
    }
  });

  // 묶음 10 (27, 28번) - 3단계: 주사위를 굴릴 때 가능성 순서 비교하기
  T.push({
    id: 'w53810',
    name: '주사위 사건의 가능성 크기 순서 비교하기',
    pages: [27, 28],
    level: 3,
    gen(R) {
      const halfText = R.pick([
        '눈의 수가 짝수로 나올 가능성',
        '눈의 수가 홀수로 나올 가능성',
        '눈의 수가 2의 배수로 나올 가능성',
        '눈의 수가 3 이하로 나올 가능성'
      ]);
      const highText = R.pick([
        '눈의 수가 6 이하로 나올 가능성',
        '눈의 수가 1 이상 6 이하로 나올 가능성',
        '눈의 수가 2 이상 6 이하로 나올 가능성',
        '눈의 수가 5 이하로 나올 가능성'
      ]);
      const zeroText = R.pick([
        '눈의 수가 7이 나올 가능성',
        '눈의 수가 7 이상으로 나올 가능성',
        '눈의 수가 6 초과로 나올 가능성',
        '눈의 수가 8이 나올 가능성'
      ]);
      const items = [
        { rank: 1, text: zeroText },
        { rank: 2, text: halfText },
        { rank: 3, text: highText }
      ];
      const sh = R.shuffle(items);
      const syms = ['가', '나', '다'];
      const lines = sh.map((it, i) => `${syms[i]}. ${it.text}`);
      const askHigh = R.int(0, 1) === 0;
      const sortedSyms = [0, 1, 2]
        .sort((a, b) => askHigh ? (sh[b].rank - sh[a].rank) : (sh[a].rank - sh[b].rank))
        .map(i => syms[i]);
      const correct = sortedSyms.join(', ');
      const perms = [
        '가, 나, 다', '가, 다, 나', '나, 가, 다',
        '나, 다, 가', '다, 가, 나', '다, 나, 가'
      ].filter(p => p !== correct);
      const ch = H.choices(R, correct, perms);
      return {
        question: `$1$부터 $6$까지의 눈이 그려진 주사위를 한 번 굴릴 때, 일이 일어날 가능성이 ${askHigh ? '높은' : '낮은'} 순서대로 기호를 바르게 나열한 것을 고르세요.`,
        figure: {
          tool: 'drawTableBoxE177H',
          input: {
            mode: 'box',
            align: 'left',
            lines
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `일어날 가능성이 ${askHigh ? '높은' : '낮은'} 순서대로 나열하면 ${correct}이다.`
      };
    }
  });

  // 묶음 11 (29, 30번) - 3단계: 회전판에서 화살이 멈출 가능성 비교하기
  T.push({
    id: 'w53811',
    name: '회전판에서 특정 색에 멈출 가능성 비교하기',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const kids = R.sample(NAMES, 3);
      const pair = R.pick([
        ['파랑', '빨강', '파란색', '빨간색'],
        ['초록', '노랑', '초록색', '노란색'],
        ['보라', '노랑', '보라색', '노란색'],
        ['파랑', '노랑', '파란색', '노란색']
      ]);
      const [c1, c2, c1Name, c2Name] = pair;
      const ratios = [
        [c1, c1, c1, c2], // c2: 1/4
        [c1, c1, c2, c2], // c2: 2/4
        [c2, c2, c2, c1], // c2: 3/4
        [c2, c2, c2, c2]  // c2: 4/4
      ];
      const pickedIdx = R.sample([0, 1, 2, 3], 3);
      const spinners = pickedIdx.map((rIdx, i) => ({
        label: kids[i],
        colors: ratios[rIdx],
        arrowDeg: 0
      }));
      const cmpPair = R.sample([0, 1, 2], 2).sort((a, b) => a - b);
      const iA = cmpPair[0], iB = cmpPair[1];
      const askHigher = R.int(0, 1) === 0;
      const winIdx = askHigher
        ? (pickedIdx[iA] > pickedIdx[iB] ? iA : iB)
        : (pickedIdx[iA] < pickedIdx[iB] ? iA : iB);
      const correct = kids[winIdx];
      const wrongs = kids.filter(k => k !== correct).concat([
        `${kids[iA]}${H.josa(kids[iA], '과와')} ${kids[iB]}의 가능성이 같습니다`,
        `세 사람의 가능성이 모두 같습니다`
      ]);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${kids[0]}, ${kids[1]}, ${kids[2]}${H.josa(kids[2], '은는')} ${c1Name}과 ${c2Name}을 사용하여 회전판을 만들었습니다. ${kids[iA]}${H.josa(kids[iA], '이가')} 만든 회전판과 ${kids[iB]}${H.josa(kids[iB], '이가')} 만든 회전판 중 화살이 ${c2Name}에 멈출 가능성이 더 ${askHigher ? '높은' : '낮은'} 회전판은 누가 만든 회전판인지 고르세요.`,
        figure: {
          tool: 'drawSpinnerProbE196H',
          input: {
            mode: 'row',
            spinners
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${c2Name}으로 칠해진 부분이 더 ${askHigher ? '넓을수록' : '좁을수록'} 화살이 ${c2Name}에 멈출 가능성이 더 ${askHigher ? '높으므로' : '낮으므로'} ${correct}${H.josa(correct, '이가')} 만든 회전판이다.`
      };
    }
  });

  // 묶음 12 (31번) - 4단계: 표와 연결 모형으로 평균 구하기
  T.push({
    id: 'w53812',
    name: '표와 연결 모형을 보고 평균 구하기',
    pages: [31],
    level: 4,
    gen(R) {
      const who = R.pick(NAMES);
      const avg = R.int(7, 13);
      const d = R.int(1, 3);
      const v1 = avg - d, v2 = avg, v3 = avg + d;
      const subj = R.pick([
        { title: '턱걸이 기록', col: '턱걸이 기록(개)', unit: '개' },
        { title: '제기차기 기록', col: '제기차기 기록(번)', unit: '번' },
        { title: '고리 던지기 기록', col: '성공한 수(개)', unit: '개' }
      ]);
      return {
        question: `${who}의 ${subj.title}을 나타낸 표와 모형입니다. $3$회에서 모형 $${d}$개를 $1$회로 옮겨 모형의 수를 고르게 할 때, ${who}의 ${subj.title}의 평균은 몇 ${subj.unit}인지 구하세요.`,
        figure: {
          tool: 'drawAvgVisualE195H',
          input: {
            mode: 'cubes',
            topTable: {
              title: `${who}의 ${subj.title}`,
              rowHeader: true,
              rows: [['회', '1회', '2회', '3회'], [subj.col, v1, v2, v3]]
            },
            rows: [
              { label: '1회', count: v1, color: '보라' },
              { label: '2회', count: v2, color: '초록' },
              { label: '3회', count: v3, color: '주황' }
            ],
            move: { fromRow: 2, toRow: 0, count: d }
          }
        },
        answer: avg,
        solution: `$3$회에서 모형 $${d}$개를 $1$회로 옮기면 모형은 모두 $${avg}$개씩 연결되므로 평균은 $${avg}$${subj.unit}이다.`
      };
    }
  });

  // 묶음 13 (32번) - 3단계: 연결 모형을 옮겨 평균 구하기
  T.push({
    id: 'w53813',
    name: '연결 모형을 고르게 하여 평균 구하기',
    pages: [32],
    level: 3,
    gen(R) {
      const who = R.pick(NAMES);
      const avg = R.int(6, 12);
      const d1 = R.int(1, 2);
      // One transfer arrow is drawn, so make the second row already equal to
      // the mean; then the single transfer completes the balancing.
      const d2 = 0;
      const c1 = avg - d1;
      const c2 = avg - d2;
      const c3 = avg + d1 + d2;
      return {
        question: `${who}${H.josa(who, '이') === '이' ? '이' : ''}네 모둠 친구들이 가지고 있는 모형입니다. 그림을 보고 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawAvgVisualE195H',
          input: {
            mode: 'cubes',
            rows: [
              { label: '', count: c1, color: '초록' },
              { label: '', count: c2, color: '분홍' },
              { label: '', count: c3, color: '주황' }
            ],
            move: { fromRow: 2, toRow: 0, count: d1 },
            footerBox: [
              '모형을 옮겨 연결된 모형의 수를 고르게 하면',
              '모형은 모두 같은 수로 연결되므로 평균은 □개입니다.'
            ]
          }
        },
        answer: avg,
        solution: `모형의 수는 각각 $${c1}$개, $${c2}$개, $${c3}$개이므로 고르게 하면 $(${c1}+${c2}+${c3})\\div 3=${avg}$(개)씩 연결되어 평균은 $${avg}$개이다.`
      };
    }
  });

  // 묶음 14 (33, 34번) - 3단계: 평균을 정하는 올바른 방법 고르기
  T.push({
    id: 'w53814',
    name: '상자당 물건 수의 평균을 정하는 올바른 방법과 평균 고르기',
    pages: [33, 34],
    level: 3,
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const avg = R.int(12, 24);
        const d = R.int(1, 3);
        const counts = R.shuffle([avg, avg - d, avg + d, avg]);
        const maxV = avg + d, minV = avg - d;
        const item = R.pick(['구슬', '바둑돌', '공깃돌', '블록']);
        const mList = [
          {
            ok: false,
            lines: [`각 상자의 ${item} 수 ${counts.join(', ')} 중`, `가장 큰 수인 ${maxV}${H.josa(maxV, '으로')} 정합니다.`]
          },
          {
            ok: false,
            lines: [`각 상자의 ${item} 수 ${counts.join(', ')} 중`, `가장 작은 수인 ${minV}${H.josa(minV, '으로')} 정합니다.`]
          },
          {
            ok: true,
            lines: [`각 상자의 ${item} 수 ${counts.join(', ')}${H.josa(counts[3], '을를')}`, `고르게 하면 모두 ${avg}이므로 ${avg}${H.josa(avg, '으로')} 정합니다.`]
          }
        ];
        const ord = R.shuffle([0, 1, 2]);
        const syms = ['가', '나', '다'];
        const methods = ord.map((idx, i) => ({
          label: syms[i],
          lines: mList[idx].lines
        }));
        const ansSym = syms[ord.indexOf(2)];
        const correct = `${ansSym} (${avg}개)`;
        const wrongs = [];
        for (const s of syms) {
          for (const v of [avg, maxV, minV]) {
            const cand = `${s} (${v}개)`;
            if (cand !== correct) wrongs.push(cand);
          }
        }
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `$4$개의 상자 각각에 들어 있는 ${item} 수를 세어 보았습니다. 한 상자당 들어 있는 ${item} 수를 정하는 올바른 방법의 기호와 그 수를 바르게 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawAvgVisualE195H',
            input: {
              mode: 'containers',
              style: 'box',
              item,
              counts,
              color: R.pick(['파랑', '노랑', '초록']),
              methods
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `각 상자의 ${item} 수를 고르게 하면 모두 $${avg}$개가 되므로 올바른 방법은 ${ansSym}이고, 평균은 $${avg}$개이다.`
        };
      } else {
        const avg = R.int(9, 18);
        const counts = R.shuffle([avg - 2, avg - 1, avg, avg + 1, avg + 2]);
        const minV = avg - 2, maxV = avg + 2;
        const item = R.pick(['공깃돌', '구슬', '바둑돌', '사탕']);
        const mList = [
          {
            ok: false,
            lines: [`${item} 수 중 가장 작은 수인 ${minV}${H.josa(minV, '으로')} 정합니다.`]
          },
          {
            ok: true,
            lines: [`${item} 수를 고르게 하면 ${avg}${H.josa(avg, '이가')} 되므로 ${avg}${H.josa(avg, '으로')} 정합니다.`]
          },
          {
            ok: false,
            lines: [`${item} 수 중 가장 큰 수인 ${maxV}${H.josa(maxV, '으로')} 정합니다.`]
          }
        ];
        const ord = R.shuffle([0, 1, 2]);
        const syms = ['가', '나', '다'];
        const boxLines = ord.map((idx, i) => `${syms[i]}. ${mList[idx].lines[0]}`);
        const ansSym = syms[ord.indexOf(1)];
        const correct = `${ansSym}, ${avg}개`;
        const wrongs = [];
        for (const s of syms) {
          for (const v of [avg, minV, maxV]) {
            const cand = `${s}, ${v}개`;
            if (cand !== correct) wrongs.push(cand);
          }
        }
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `상자 $5$개에 들어 있는 ${item}의 수를 나타낸 표입니다. 한 상자당 들어 있는 ${item}의 수를 정하는 올바른 방법의 기호와 평균을 차례로 바르게 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawAvgTableE195H',
            input: {
              mode: 'tables',
              tables: [{
                title: `상자별 ${item}의 수`,
                rowHeader: true,
                rows: [['상자', '가', '나', '다', '라', '마'], [`${item} 수(개)`, ...counts]]
              }],
              footerBox: { lines: boxLines }
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `각 상자의 ${item} 수를 고르게 하여 정하는 방법인 ${ansSym}가 올바르고, 평균은 $(${counts.join('+')})\\div 5=${avg}$(개)이다.`
        };
      }
    }
  });

  // 묶음 15 (35번) - 3단계: 일주일 동안의 기록 표를 보고 평균 구하는 식 완성하기
  T.push({
    id: 'w53815',
    name: '일주일 기록 표로 평균 구하는 식 완성하기',
    pages: [35],
    level: 3,
    gen(R) {
      const who = R.pick(NAMES);
      const avg = R.int(20, 42);
      const offs = R.shuffle([-7, -4, -3, -1, 2, 5, 8]);
      const vals = offs.map(d => avg + d);
      const sum = avg * 7;
      const subj = R.pick([
        { title: '팔굽혀펴기 기록', col: '횟수(회)', unit: '회' },
        { title: '줄넘기 기록', col: '횟수(회)', unit: '회' },
        { title: '윗몸일으키기 기록', col: '횟수(회)', unit: '회' }
      ]);
      const correct = `㉠ $${sum}$, ㉡ $7$, ㉢ $${avg}$`;
      const wrongs = [
        `㉠ $${sum + 7}$, ㉡ $7$, ㉢ $${avg + 1}$`,
        `㉠ $${sum - 7}$, ㉡ $7$, ㉢ $${avg - 1}$`,
        `㉠ $${sum}$, ㉡ $6$, ㉢ $${avg}$`,
        `㉠ $${sum}$, ㉡ $7$, ㉢ $${avg + 2}$`,
        `㉠ $${sum + 14}$, ㉡ $7$, ㉢ $${avg + 2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음 표는 일주일 동안 ${who}의 ${subj.title}을 나타낸 것입니다. 평균을 구하는 식에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(평균)$=$㉠$\\div$㉡$=$㉢(${subj.unit})`,
        figure: {
          tool: 'drawRangeTableE176H',
          input: {
            mode: 'table',
            title: subj.title,
            rowHeader: true,
            rows: [
              ['요일', '월', '화', '수', '목', '금', '토', '일'],
              [subj.col, ...vals]
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `자료의 값의 합은 $${vals.join('+')}=${sum}$이고 자료의 수는 $7$이므로 (평균)$=${sum}\\div 7=${avg}$(${subj.unit})이다.`
      };
    }
  });

  // 묶음 16 (36번) - 2단계: 자료의 값을 모두 더해 자료의 수로 나누어 평균 구하기
  T.push({
    id: 'w53816',
    name: '자료의 합을 자료의 수로 나누어 평균 구하기',
    pages: [36],
    level: 2,
    gen(R) {
      const avg = R.int(3, 12);
      const offs = R.shuffle([-2, -1, 0, 1, 2]);
      const vals = offs.map(d => avg + d);
      const sum = avg * 5;
      const kids = R.sample(NAMES, 5);
      const subj = R.pick([
        { title: '독서한 책의 수', col: '권수(권)', unit: '권' },
        { title: '칭찬 스티커 수', col: '개수(개)', unit: '개' },
        { title: '만든 종이학 수', col: '개수(개)', unit: '개' }
      ]);
      const correct = `㉠ $${vals[2]}$, ㉡ $${vals[3]}$, ㉢ $${vals[4]}$, ㉣ $5$, ㉤ $${avg}$`;
      const wrongs = [
        `㉠ $${vals[2]}$, ㉡ $${vals[3]}$, ㉢ $${vals[4]}$, ㉣ $5$, ㉤ $${sum}$`,
        `㉠ $${vals[2]}$, ㉡ $${vals[3]}$, ㉢ $${vals[4]}$, ㉣ $4$, ㉤ $${avg}$`,
        `㉠ $${vals[2] + 1}$, ㉡ $${vals[3]}$, ㉢ $${vals[4]}$, ㉣ $5$, ㉤ $${avg + 1}$`,
        `㉠ $${vals[2]}$, ㉡ $${vals[3] + 1}$, ㉢ $${vals[4]}$, ㉣ $5$, ㉤ $${avg - 1}$`,
        `㉠ $${vals[3]}$, ㉡ $${vals[2]}$, ㉢ $${vals[4]}$, ㉣ $5$, ㉤ $${avg + 2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음 표의 자료의 값을 모두 더해 자료의 수로 나누어 평균을 구하려고 합니다. ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$(${vals[0]}+${vals[1]}+$㉠$+$㉡$+$㉢$)\\div$㉣$=$㉤(${subj.unit})`,
        figure: {
          tool: 'drawRangeTableE176H',
          input: {
            mode: 'table',
            title: subj.title,
            rowHeader: true,
            rows: [['이름', ...kids], [subj.col, ...vals]]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `나머지 자료의 값 $${vals[2]}, ${vals[3]}, ${vals[4]}$를 더하고 자료의 수 $5$로 나누면 $(${vals.join('+')})\\div 5=${sum}\\div 5=${avg}$(${subj.unit})이다.`
      };
    }
  });

  // 묶음 17 (37, 38, 39, 40번) - 4단계: 두 집단이나 두 사람의 평균을 구하여 비교하기
  T.push({
    id: 'w53817',
    name: '두 집단 또는 두 사람의 평균 비교하기',
    pages: [37, 38, 39, 40],
    level: 4,
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const avgA = R.int(24, 40);
        const diff = R.pick([-3, -2, -1, 1, 2, 3]);
        const avgB = avgA + diff;
        const make4 = (m) => R.shuffle([m - 3, m - 1, m + 1, m + 3]);
        const vA = make4(avgA);
        const vB = make4(avgB);
        const win = avgA > avgB ? '가 학교' : '나 학교';
        const lose = avgA > avgB ? '나 학교' : '가 학교';
        const correct = `(1) $${avgA}$명, (2) $${avgB}$명, (3) ${win}`;
        const wrongs = [
          `(1) $${avgA}$명, (2) $${avgB}$명, (3) ${lose}`,
          `(1) $${avgB}$명, (2) $${avgA}$명, (3) ${win}`,
          `(1) $${avgB}$명, (2) $${avgA}$명, (3) ${lose}`,
          `(1) $${avgA + 1}$명, (2) $${avgB}$명, (3) ${win}`,
          `(1) $${avgA}$명, (2) $${avgB + 1}$명, (3) ${lose}`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `가 학교와 나 학교의 $5$학년 반별 학생 수를 나타낸 표입니다. (1) 가 학교의 반별 평균 학생 수, (2) 나 학교의 반별 평균 학생 수, (3) 반별 평균 학생 수가 더 많은 학교를 차례로 바르게 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawRangeTableE176H',
            input: {
              mode: 'table',
              rowHeader: true,
              rows: [
                ['학교 \\ 반', '1반', '2반', '3반', '4반'],
                ['가 학교(명)', ...vA],
                ['나 학교(명)', ...vB]
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `가 학교의 평균은 $(${vA.join('+')})\\div 4=${avgA}$(명)이고, 나 학교의 평균은 $(${vB.join('+')})\\div 4=${avgB}$(명)이므로 반별 평균 학생 수가 더 많은 학교는 ${win}이다.`
        };
      } else if (mode === 1) {
        const [p1, p2] = R.sample(NAMES, 2);
        const avg1 = R.int(6, 15);
        const diff = R.pick([-3, -2, -1, 1, 2, 3]);
        const avg2 = avg1 + diff;
        const v1 = R.shuffle([avg1 - 2, avg1 - 1, avg1, avg1 + 1, avg1 + 2]);
        const v2 = R.shuffle([avg2 - 1, avg2, avg2, avg2 + 1]);
        const win = avg1 > avg2 ? p1 : p2;
        const lose = win === p1 ? p2 : p1;
        const ch = H.choices(R, win, [
          lose,
          `두 사람의 평균이 같습니다`,
          `횟수가 많은 ${p1}이가 항상 높습니다`,
          `횟수가 달라 비교할 수 없습니다`
        ]);
        return {
          question: `${p1}${H.josa(p1, '과와')} ${p2}${H.josa(p2, '이가')} 고리 던지기 게임을 한 결과입니다. ${p1}${H.josa(p1, '과와')} ${p2} 중 누구의 평균이 더 높은지 고르세요.`,
          figure: {
            tool: 'drawTableBoxE177H',
            input: {
              mode: 'table',
              tables: [
                { title: `${p1}${H.josa(p1, '이가')} 걸은 고리 수`, rowHeader: true, rows: [['회', '1회', '2회', '3회', '4회', '5회'], ['수(개)', ...v1]] },
                { title: `${p2}${H.josa(p2, '이가')} 걸은 고리 수`, rowHeader: true, rows: [['회', '1회', '2회', '3회', '4회'], ['수(개)', ...v2]] }
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `${p1}의 평균은 $(${v1.join('+')})\\div 5=${avg1}$(개)이고, ${p2}의 평균은 $(${v2.join('+')})\\div 4=${avg2}$(개)이므로 ${win}의 평균이 더 높다.`
        };
      } else {
        const pool = R.sample(NAMES, 10);
        const g1 = pool.slice(0, 5), g2 = pool.slice(5, 10);
        const avg1 = R.int(75, 90);
        const diff = R.pick([-5, -4, -3, 3, 4, 5]);
        const avg2 = avg1 + diff;
        const make5 = (m) => R.shuffle([m - 8, m - 3, m, m + 4, m + 7]);
        const v1 = make5(avg1);
        const v2 = make5(avg2);
        const subj = R.pick(['과학 점수', '수학 점수', '국어 점수', '사회 점수']);
        const n1 = `${g1[0]}${H.josa(g1[0], '이') === '이' ? '이' : ''}네 모둠`;
        const n2 = `${g2[0]}${H.josa(g2[0], '이') === '이' ? '이' : ''}네 모둠`;
        const win = avg1 > avg2 ? `㉠ ${n1}` : `㉡ ${n2}`;
        const lose = avg1 > avg2 ? `㉡ ${n2}` : `㉠ ${n1}`;
        const ch = H.choices(R, win, [
          lose,
          `두 모둠의 평균이 같습니다`,
          `최고 점수가 높은 모둠이 항상 높습니다`,
          `알 수 없습니다`
        ]);
        return {
          question: `${n1}과 ${n2}의 ${subj}를 나타낸 표입니다. 어느 모둠의 ${subj}의 평균이 더 높은지 고르세요.`,
          figure: {
            tool: 'drawTableBoxE177H',
            input: {
              mode: 'table',
              tables: [
                { title: `${n1}의 ${subj}`, rowHeader: true, rows: [['이름', ...g1], ['점수(점)', ...v1]] },
                { title: `${n2}의 ${subj}`, rowHeader: true, rows: [['이름', ...g2], ['점수(점)', ...v2]] }
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `${n1}의 평균은 $(${v1.join('+')})\\div 5=${avg1}$(점)이고, ${n2}의 평균은 $(${v2.join('+')})\\div 5=${avg2}$(점)이므로 평균이 더 높은 모둠은 ${win}이다.`
        };
      }
    }
  });

  // 묶음 18 (41, 42번) - 4단계: 기록이 평균보다 좋은 학생 모두 찾기
  T.push({
    id: 'w53818',
    name: '기록이 평균보다 좋은 학생 모두 고르기',
    pages: [41, 42],
    level: 4,
    gen(R) {
      const kids = R.sample(NAMES, 5);
      const avg = R.int(18, 42);
      const offs = R.pick([
        [-7, -5, -2, 3, 11],
        [-6, -4, -1, 4, 7],
        [-8, -3, -1, 5, 7],
        [-5, -4, 0, 3, 6]
      ]);
      const perm = R.shuffle([0, 1, 2, 3, 4]);
      const vals = perm.map(i => avg + offs[i]);
      const subj = R.pick([
        { title: '훌라후프 돌리기 기록', col: '기록(번)', unit: '번' },
        { title: '공 던지기 기록', col: '기록(m)', unit: 'm' },
        { title: '제자리멀리뛰기 기록', col: '기록(cm)', unit: 'cm' },
        { title: '윗몸말아올리기 기록', col: '기록(회)', unit: '회' }
      ]);
      const betterIdx = [0, 1, 2, 3, 4].filter(i => vals[i] > avg);
      const correct = `${kids[betterIdx[0]]}, ${kids[betterIdx[1]]}`;
      const pairs = [];
      for (let i = 0; i < 5; i++) {
        for (let j = i + 1; j < 5; j++) {
          const s = `${kids[i]}, ${kids[j]}`;
          if (s !== correct) pairs.push(s);
        }
      }
      const ch = H.choices(R, correct, R.sample(pairs, 5));
      return {
        question: `${kids[0]}${H.josa(kids[0], '이') === '이' ? '이' : ''}네 모둠 학생들의 ${subj.title}을 나타낸 표입니다. ${subj.title}이 평균보다 좋은 학생을 모두 찾아 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawRangeTableE176H',
          input: {
            mode: 'table',
            title: subj.title,
            rowHeader: true,
            rows: [['이름', ...kids], [subj.col, ...vals]]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `평균은 $(${vals.join('+')})\\div 5=${avg}$(${subj.unit})이므로 기록이 평균인 $${avg}$${subj.unit}보다 좋은 학생은 ${correct}이다.`
      };
    }
  });

  // 묶음 19 (43, 44번) - 3단계: 회전판에서 화살이 멈출 가능성을 수(0 또는 1)로 나타내기
  T.push({
    id: 'w53819',
    name: '회전판에서 확실하거나 불가능한 가능성을 수로 나타내기',
    pages: [43, 44],
    level: 3,
    gen(R) {
      const pair = R.pick([
        ['초록', '노랑', '초록색', '노란색'],
        ['빨강', '파랑', '빨간색', '파란색'],
        ['보라', '노랑', '보라색', '노란색'],
        ['파랑', '초록', '파란색', '초록색']
      ]);
      const [c1, c2, c1Name, c2Name] = pair;
      const configs = [
        { colors: [c1], p1: 1, p2: 0 },
        { colors: [c1, c2], p1: 0.5, p2: 0.5 },
        { colors: [c2], p1: 0, p2: 1 }
      ];
      const ord = R.shuffle([0, 1, 2]);
      const labels = ['가', '나', '다'];
      const spinners = ord.map((idx, i) => ({
        label: labels[i],
        colors: configs[idx].colors,
        arrowDeg: 45
      }));
      const targetIdx = R.pick([0, 2]); // 100% or 0%
      const spPos = ord.indexOf(targetIdx);
      const spLabel = labels[spPos];
      const askC1 = R.int(0, 1) === 0;
      const ans = askC1 ? configs[targetIdx].p1 : configs[targetIdx].p2;
      const targetColorName = askC1 ? c1Name : c2Name;
      return {
        question: `회전판을 돌렸을 때 일이 일어날 가능성을 알아보려고 합니다. 회전판 ${spLabel}를 돌릴 때 화살이 ${targetColorName}에 멈출 가능성을 수로 쓰세요.`,
        figure: {
          tool: 'drawSpinnerProbE196H',
          input: {
            mode: 'row',
            spinners
          }
        },
        answer: ans,
        solution: `회전판 ${spLabel}는 전체가 ${configs[targetIdx].colors[0]}색이므로 화살이 ${targetColorName}에 멈출 가능성은 ${ans === 1 ? '확실하여 $1$' : '불가능하여 $0$'}이다.`
      };
    }
  });

  // 묶음 20 (45번) - 2단계: 회전판에서 화살이 멈출 가능성을 수(0, 1/2, 1 등)로 고르기
  T.push({
    id: 'w53820',
    name: '회전판에서 화살이 멈출 가능성을 수로 고르기',
    pages: [45],
    level: 2,
    gen(R) {
      const pair = R.pick([
        ['초록', '노랑', '초록색', '노란색'],
        ['파랑', '빨강', '파란색', '빨간색'],
        ['보라', '노랑', '보라색', '노란색'],
        ['초록', '파랑', '초록색', '파란색']
      ]);
      const [c1, c2, c1Name, c2Name] = pair;
      const configs = [
        { colors: [c1], val: '$1$' },
        { colors: [c1, c2], val: '$\\frac{1}{2}$' },
        { colors: [c2], val: '$0$' }
      ];
      const ord = R.shuffle([0, 1, 2]);
      const labels = ['가', '나', '다'];
      const spinners = ord.map((idx, i) => ({
        label: labels[i],
        colors: configs[idx].colors,
        arrowDeg: 45
      }));
      const pickI = R.int(0, 2);
      const spLabel = labels[pickI];
      const cfg = configs[ord[pickI]];
      const ch = H.choices(R, cfg.val, ['$0$', '$\\frac{1}{4}$', '$\\frac{1}{2}$', '$\\frac{3}{4}$', '$1$', '$2$']);
      return {
        question: `회전판 ${spLabel}에서 화살이 ${c1Name}에 멈출 가능성을 수로 나타낸 것은 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawSpinnerProbE196H',
          input: {
            mode: 'row',
            spinners
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `회전판 ${spLabel}에서 화살이 ${c1Name}에 멈출 가능성을 수로 나타내면 ${cfg.val}이다.`
      };
    }
  });

  // 묶음 21 (46, 47, 48, 49번) - 3단계: 회전판이나 주머니의 가능성을 수직선에 나타낸 것 찾기
  T.push({
    id: 'w53821',
    name: '가능성을 수직선에 바르게 나타낸 것 고르기',
    pages: [46, 47, 48, 49],
    level: 3,
    gen(R) {
      const mode = R.int(0, 1);
      const lineOrd = R.shuffle([0, 0.5, 1]);
      const lineSyms = ['가', '나', '다'];
      const lines = lineOrd.map((pos, i) => ({ label: lineSyms[i], pos }));

      if (mode === 0) {
        const who = R.pick(NAMES);
        const pair = R.pick([
          ['빨강', '파랑', '빨간색', '파란색'],
          ['초록', '노랑', '초록색', '노란색'],
          ['보라', '노랑', '보라색', '노란색']
        ]);
        const [c1, c2, c1Name, c2Name] = pair;
        const spCfgs = [
          { colors: [c1], pos1: 1, pos2: 0 },
          { colors: [c1, c2], pos1: 0.5, pos2: 0.5 },
          { colors: [c2], pos1: 0, pos2: 1 }
        ];
        const pairIdx = R.sample([0, 1, 2], 2);
        const spLabels = ['㉠', '㉡'];
        const spinners = pairIdx.map((idx, i) => ({
          label: spLabels[i],
          colors: spCfgs[idx].colors,
          arrowDeg: 45
        }));
        const askSp = R.int(0, 1);
        const askC1 = R.int(0, 1) === 0;
        const targetColor = askC1 ? c1Name : c2Name;
        const targetPos = askC1 ? spCfgs[pairIdx[askSp]].pos1 : spCfgs[pairIdx[askSp]].pos2;
        const ansSym = lineSyms[lineOrd.indexOf(targetPos)];
        const ch = H.choices(R, ansSym, ['가', '나', '다', '가와 나', '나와 다', '가와 다']);
        return {
          question: `${who}${H.josa(who, '이가')} 회전판 돌리기를 하고 있습니다. 일이 일어날 가능성이 '불가능하다'이면 $0$, '반반이다'이면 $\\frac{1}{2}$, '확실하다'이면 $1$로 표현할 때, 회전판 ${spLabels[askSp]}을 돌릴 때 화살이 ${targetColor}에 멈출 가능성을 수직선에 바르게 나타낸 것을 고르세요.`,
          figure: {
            tool: 'drawSpinnerProbE196H',
            input: {
              mode: 'numLines',
              spinners,
              lines
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `회전판 ${spLabels[askSp]}에서 화살이 ${targetColor}에 멈출 가능성은 $${targetPos === 0.5 ? '\\frac{1}{2}' : targetPos}$이므로 바르게 나타낸 것은 ${ansSym}이다.`
        };
      } else {
        const pair = R.pick([
          ['빨강', '파랑', '빨간색', '파란색'],
          ['노랑', '초록', '노란색', '초록색'],
          ['보라', '노랑', '보라색', '노란색']
        ]);
        const [c1, c2, c1Name, c2Name] = pair;
        const pCfgs = [
          { balls: [c1, c1, c1, c1], pos1: 1, pos2: 0 },
          { balls: [c2, c2, c2, c2], pos1: 0, pos2: 1 },
          { balls: [c1, c2, c1, c2], pos1: 0.5, pos2: 0.5 }
        ];
        const pOrd = R.shuffle([0, 1, 2]);
        const pLabels = ['㉠', '㉡', '㉢'];
        const pouches = pOrd.map((idx, i) => ({
          label: pLabels[i],
          balls: pCfgs[idx].balls
        }));
        const askP = R.int(0, 2);
        const askC1 = R.int(0, 1) === 0;
        const targetColor = askC1 ? c1Name : c2Name;
        const targetPos = askC1 ? pCfgs[pOrd[askP]].pos1 : pCfgs[pOrd[askP]].pos2;
        const ansSym = lineSyms[lineOrd.indexOf(targetPos)];
        const ch = H.choices(R, ansSym, ['가', '나', '다', '가와 나', '나와 다', '가와 다']);
        return {
          question: `일이 일어날 가능성이 '불가능하다'이면 $0$, '반반이다'이면 $\\frac{1}{2}$, '확실하다'이면 $1$로 표현할 때, ${pLabels[askP]} 주머니에서 공 $1$개를 꺼낼 때 꺼낸 공이 ${targetColor}일 가능성을 수직선에 바르게 나타낸 것을 고르세요.`,
          figure: {
            tool: 'drawPouchNumLinesw538',
            input: {
              pouches,
              lines
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `${pLabels[askP]} 주머니에서 꺼낸 공이 ${targetColor}일 가능성은 $${targetPos === 0.5 ? '\\frac{1}{2}' : targetPos}$이므로 바르게 나타낸 것은 ${ansSym}이다.`
        };
      }
    }
  });

  return {
    unit: 'w538',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w538',e)}}
