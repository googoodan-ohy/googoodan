// ---- w109
if(!CALLS['w109']){CALLS['w109']=1;try{
REGISTER((function (H) {
  const T = [];
  const COLORS = ['초록', '주황'];
  const NAMES = ['준서', '서아', '지호', '시우', '수아', '재호', '지우', '도하', '유나', '민서'];
  const PLACES = ['교실', '거실', '방', '도서관', '음악실', '체육관'];
  const CIRCLED = ['①', '②', '③', '④', '⑤'];
  const LABELS = ['가', '나', '다', '라', '마'];
  const KOR_H = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열', '열한', '열두'];
  const SINO_H = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구', '십', '십일', '십이'];

  const prevHour = (h) => (h === 1 ? 12 : h - 1);
  const nextHour = (h) => (h === 12 ? 1 : h + 1);
  const clockKey = (c) => c.hour + ':' + c.min + ':' + (c.exactHourHand ? 1 : 0);

  function buildClockChoices(R, target, priorityWrongs, extraPool) {
    const seen = new Set([clockKey(target)]);
    const pri = [];
    for (const c of priorityWrongs) {
      const k = clockKey(c);
      if (!seen.has(k)) { seen.add(k); pri.push(c); }
    }
    const ext = [];
    for (const c of R.shuffle(extraPool)) {
      const k = clockKey(c);
      if (!seen.has(k)) { seen.add(k); ext.push(c); }
    }
    const pickedPri = pri.length > 3 ? R.sample(pri, 3) : pri;
    const wrongs = [...pickedPri, ...ext.slice(0, 4 - pickedPri.length)];
    const items = R.shuffle(wrongs);
    const ansIdx = R.int(0, 4);
    items.splice(ansIdx, 0, target);
    return { items, choices: CIRCLED.slice(), answer: ansIdx + 1, mark: CIRCLED[ansIdx] };
  }

  function allClocks() {
    const L = [];
    for (let h = 1; h <= 12; h++) {
      L.push({ hour: h, min: 0 });
      L.push({ hour: h, min: 30 });
    }
    return L;
  }

  // 묶음 1 (문항 1, 2) - 1단계: 몇 시 읽기
  T.push({
    id: 'w10901',
    name: '몇 시 읽기',
    pages: [1, 2],
    level: 1,
    gen(R) {
      const h = R.int(1, 12);
      const color = R.pick(COLORS);
      const place = R.pick(PLACES);
      return {
        question: `${place}에 걸려 있는 시계를 보고 □ 안에 알맞은 수를 쓰세요.\n□시`,
        figure: { tool: 'drawClockE24H', input: { mode: 'single', hour: h, min: 0, color } },
        answer: h,
        solution: `시계의 짧은바늘이 ${H.m(h, '을를')} 가리키고 긴바늘이 ${H.m(12, '을를')} 가리키므로 ${H.m(h)}시이다.`
      };
    }
  });

  // 묶음 2 (문항 3, 4) - 2단계: 같은 시각 찾기 (몇 시)
  T.push({
    id: 'w10902',
    name: '같은 시각 찾기 - 몇 시',
    pages: [3, 4],
    level: 2,
    gen(R) {
      const h = R.int(1, 12);
      const color = R.pick(COLORS);
      const target = `${h}:00`;
      const pri = [`${prevHour(h)}:00`, `${nextHour(h)}:00`, '12:00', `${h}:30`];
      const ext = [];
      for (let i = 1; i <= 12; i++) ext.push(`${i}:00`);
      const seen = new Set([target]);
      const wrongs = [];
      for (const s of [...R.shuffle(pri), ...R.shuffle(ext)]) {
        if (!seen.has(s)) { seen.add(s); wrongs.push(s); }
        if (wrongs.length === 4) break;
      }
      const ansIdx = R.int(0, 4);
      const list = R.shuffle(wrongs);
      list.splice(ansIdx, 0, target);
      const figChoices = list.map((t, i) => ({ label: LABELS[i], text: t }));
      return {
        question: '시계를 보고 시각이 같은 것을 찾아 기호를 고르세요.',
        figure: { tool: 'drawClockSceneE24H', input: { mode: 'labelChoices', hour: h, min: 0, color, choices: figChoices } },
        choices: LABELS.slice(),
        answer: ansIdx + 1,
        solution: `짧은바늘이 ${H.m(h, '을를')}, 긴바늘이 ${H.m(12, '을를')} 가리키므로 ${H.m(h)}시이다. 따라서 시각이 같은 것은 ${LABELS[ansIdx]}이다.`
      };
    }
  });

  // 묶음 3 (문항 5) - 3단계: 생활 장면에서 몇 시를 시계에 나타내기
  T.push({
    id: 'w10903',
    name: '생활 장면의 몇 시를 시계에 나타내기',
    pages: [5],
    level: 3,
    gen(R) {
      const scenes = [
        { scene: 'walk', act: '산책하는', hours: [9, 10, 11, 2, 3, 4, 5] },
        { scene: 'wake', act: '일어나는', hours: [6, 7, 8] },
        { scene: 'breakfast', act: '아침밥을 먹는', hours: [7, 8, 9] },
        { scene: 'piano', act: '피아노를 치는', hours: [1, 2, 3, 4, 5] }
      ];
      const sc = R.pick(scenes);
      const h = R.pick(sc.hours);
      const name = R.pick(NAMES);
      const color = R.pick(COLORS);
      const target = { hour: h, min: 0 };
      const pri = [
        { hour: prevHour(h), min: 0 },
        { hour: nextHour(h), min: 0 },
        { hour: 12, min: 0 },
        { hour: h, min: 30 }
      ];
      const c = buildClockChoices(R, target, pri, allClocks());
      return {
        question: `${name}${H.josa(name, '이가')} ${sc.act} 시각을 시계에 나타내려고 합니다. 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawClockSceneE24H',
          input: {
            mode: 'kidAndClock',
            scene: sc.scene,
            kids: [{ name }],
            clock: { digital: `${h}:00`, color },
            choices: c.items
          }
        },
        choices: c.choices,
        answer: c.answer,
        solution: `${H.m(h)}시는 짧은바늘이 ${H.m(h, '을를')}, 긴바늘이 ${H.m(12, '을를')} 가리키도록 나타낸다. 따라서 바르게 나타낸 것은 ${c.mark}이다.`
      };
    }
  });

  // 묶음 4 (문항 6) - 2단계: 디지털 시계의 몇 시를 바늘시계에 나타내기
  T.push({
    id: 'w10904',
    name: '디지털 시계의 몇 시를 바늘시계에 나타내기',
    pages: [6],
    level: 2,
    gen(R) {
      const h = R.int(1, 12);
      const color = R.pick(COLORS);
      const target = { hour: h, min: 0 };
      const pri = [
        { hour: prevHour(h), min: 0 },
        { hour: nextHour(h), min: 0 },
        { hour: 12, min: 0 },
        { hour: h, min: 30 }
      ];
      const c = buildClockChoices(R, target, pri, allClocks());
      return {
        question: '왼쪽 시계가 나타내는 시각을 오른쪽 시계에 나타내려고 합니다. 바르게 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawClockE24H',
          input: {
            mode: 'choices',
            topDigital: `${h}:00`,
            topClock: { hour: h, min: 0, color, hideHour: true, hideMin: true },
            arrow: true,
            choices: c.items
          }
        },
        choices: c.choices,
        answer: c.answer,
        solution: `왼쪽 시계의 시각은 ${H.m(h)}시이므로 짧은바늘이 ${H.m(h, '을를')}, 긴바늘이 ${H.m(12, '을를')} 가리켜야 한다. 따라서 바르게 나타낸 것은 ${c.mark}이다.`
      };
    }
  });

  // 묶음 5 (문항 7) - 2단계: 몇 시의 긴바늘 바르게 나타내기
  T.push({
    id: 'w10905',
    name: '몇 시의 긴바늘 바르게 나타내기',
    pages: [7],
    level: 2,
    gen(R) {
      const h = R.int(1, 12);
      const color = R.pick(COLORS);
      const target = { hour: h, min: 0 };
      const pri = R.sample([15, 30, 45, 20, 40, 10], 4).map(m => ({ hour: h, min: m }));
      const c = buildClockChoices(R, target, [], pri);
      return {
        question: `시계에 ${H.m(h)}시를 나타내려고 합니다. 시각에 알맞게 긴바늘을 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawClockE24H',
          input: {
            mode: 'choices',
            topClock: { hour: h, min: 0, color, hideMin: true },
            choices: c.items
          }
        },
        choices: c.choices,
        answer: c.answer,
        solution: `${H.m(h)}시일 때 긴바늘은 ${H.m(12, '을를')} 가리킨다. 따라서 긴바늘을 바르게 나타낸 것은 ${c.mark}이다.`
      };
    }
  });

  // 묶음 5 (문항 8) - 2단계: 몇 시의 시곗바늘 바르게 나타내기
  T.push({
    id: 'w10906',
    name: '몇 시의 시곗바늘 바르게 나타내기',
    pages: [8],
    level: 2,
    gen(R) {
      const h = R.int(1, 12);
      const color = R.pick(COLORS);
      const target = { hour: h, min: 0 };
      const pri = [
        { hour: h, min: 30 },
        { hour: 12, min: 0 },
        { hour: prevHour(h), min: 0 },
        { hour: nextHour(h), min: 0 }
      ];
      const c = buildClockChoices(R, target, pri, allClocks());
      return {
        question: `시계에 ${H.m(h)}시를 나타내려고 합니다. 시각에 알맞게 바늘을 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawClockE24H',
          input: {
            mode: 'choices',
            topClock: { hour: h, min: 0, color, hideHour: true, hideMin: true },
            choices: c.items
          }
        },
        choices: c.choices,
        answer: c.answer,
        solution: `${H.m(h)}시일 때 짧은바늘은 ${H.m(h, '을를')} 가리키고, 긴바늘은 ${H.m(12, '을를')} 가리킨다. 따라서 바르게 나타낸 것은 ${c.mark}이다.`
      };
    }
  });

  // 묶음 6 (문항 9, 10) - 2단계: 몇 시 30분을 말로 읽기
  T.push({
    id: 'w10907',
    name: '몇 시 30분을 말로 읽기',
    pages: [9, 10],
    level: 2,
    gen(R) {
      const h = R.int(1, 12);
      const color = R.pick(COLORS);
      const name = R.pick(NAMES);
      const nh = nextHour(h);
      const ph = prevHour(h);
      const correct = `${KOR_H[h]}, 삼십`;
      const wrongs = [
        `${KOR_H[nh]}, 삼십`,
        `${KOR_H[h]}, 육`,
        `${SINO_H[h]}, 삼십`,
        `${KOR_H[ph]}, 삼십`,
        `${KOR_H[h]}, 서른`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${name}${H.josa(name, '이가')} 시계를 보고 시각을 읽으려고 합니다. ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.\n㉠시 ㉡분`,
        figure: { tool: 'drawClockE24H', input: { mode: 'single', hour: h, min: 30, color } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `짧은바늘이 ${H.m(h, '과와')} ${H.m(nh)} 사이를 가리키고 긴바늘이 ${H.m(6, '을를')} 가리키므로 ${KOR_H[h]} 시 삼십 분이다.`
      };
    }
  });

  // 묶음 7 (문항 11) - 3단계: 이야기 속 몇 시 30분을 시계에 나타내기 (활동 장면)
  T.push({
    id: 'w10908',
    name: '이야기 속 몇 시 30분을 시계에 나타내기 - 활동',
    pages: [11],
    level: 3,
    gen(R) {
      const scenes = [
        { scene: 'art', text: '그림을 그렸습니다.', speech: '그림을 그렸어요.', hours: [1, 2, 3, 4, 5] },
        { scene: 'piano', text: '피아노를 쳤습니다.', speech: '피아노를 쳤어요.', hours: [1, 2, 3, 4, 5] },
        { scene: 'snack', text: '간식을 먹었습니다.', speech: '간식을 먹었어요.', hours: [2, 3, 4] },
        { scene: 'breakfast', text: '아침밥을 먹었습니다.', speech: '아침밥을 먹었어요.', hours: [7, 8] },
        { scene: 'wake', text: '잠에서 깼습니다.', speech: '잠에서 깼어요.', hours: [6, 7, 8] }
      ];
      const sc = R.pick(scenes);
      const h = R.pick(sc.hours);
      const nh = nextHour(h);
      const name = R.pick(NAMES);
      const color = R.pick(COLORS);
      const target = { hour: h, min: 30 };
      const pri = [
        { hour: prevHour(h), min: 30 },
        { hour: nh, min: 30 },
        { hour: h, min: 0 },
        { hour: nh, min: 0 }
      ];
      const c = buildClockChoices(R, target, pri, allClocks());
      return {
        question: `${name}${H.josa(name, '은는')} ${H.m(h)}시 ${H.m(30)}분에 ${sc.text} 이 시각을 시계에 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawClockSceneE24H',
          input: {
            mode: 'kidAndClock',
            scene: sc.scene,
            kids: [{ name, speech: `${h}시 30분에 ${sc.speech}` }],
            clock: { hour: h, min: 30, color, hideHour: true, hideMin: true },
            choices: c.items
          }
        },
        choices: c.choices,
        answer: c.answer,
        solution: `${H.m(h)}시 ${H.m(30)}분은 짧은바늘이 ${H.m(h, '과와')} ${H.m(nh)} 사이를 가리키고, 긴바늘이 ${H.m(6, '을를')} 가리킨다. 따라서 바르게 나타낸 것은 ${c.mark}이다.`
      };
    }
  });

  // 묶음 7 (문항 12) - 3단계: 말풍선 속 몇 시 30분을 시계에 나타내기
  T.push({
    id: 'w10909',
    name: '말풍선 속 몇 시 30분을 시계에 나타내기',
    pages: [12],
    level: 3,
    gen(R) {
      const meetPlaces = ['도서관', '놀이터', '공원', '운동장', '미술관'];
      const place = R.pick(meetPlaces);
      const h = R.pick([9, 10, 11, 12, 1, 2, 3, 4, 5]);
      const nh = nextHour(h);
      const name = R.pick(NAMES);
      const color = R.pick(COLORS);
      const target = { hour: h, min: 30 };
      const pri = [
        { hour: nh, min: 30 },
        { hour: prevHour(h), min: 30 },
        { hour: h, min: 0 },
        { hour: 6, min: 0 }
      ];
      const c = buildClockChoices(R, target, pri, allClocks());
      return {
        question: `${name}${H.josa(name, '이가')} 친구들과 ${place}에서 만나기로 한 시각을 시계에 나타내려고 합니다. 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawClockSceneE24H',
          input: {
            mode: 'kidAndClock',
            scene: 'speech',
            kids: [{ name, speech: `${h}시 30분에 만나!` }],
            clock: { hour: h, min: 30, color, hideHour: true, hideMin: true },
            choices: c.items
          }
        },
        choices: c.choices,
        answer: c.answer,
        solution: `${H.m(h)}시 ${H.m(30)}분은 짧은바늘이 ${H.m(h, '과와')} ${H.m(nh)} 사이를 가리키고, 긴바늘이 ${H.m(6, '을를')} 가리킨다. 따라서 바르게 나타낸 것은 ${c.mark}이다.`
      };
    }
  });

  // 묶음 8 (문항 13, 14) - 3단계: 같은 시각 찾기 (몇 시 30분)
  T.push({
    id: 'w10910',
    name: '같은 시각 찾기 - 몇 시 30분',
    pages: [13, 14],
    level: 3,
    gen(R) {
      const h = R.int(1, 12);
      const nh = nextHour(h);
      const color = R.pick(COLORS);
      const target = `${h}:30`;
      const pri = [`${nh}:30`, `${prevHour(h)}:30`, `${h}:00`, '6:00'];
      const ext = [];
      for (let i = 1; i <= 12; i++) ext.push(`${i}:30`);
      const seen = new Set([target]);
      const wrongs = [];
      for (const s of [...R.shuffle(pri), ...R.shuffle(ext)]) {
        if (!seen.has(s)) { seen.add(s); wrongs.push(s); }
        if (wrongs.length === 4) break;
      }
      const ansIdx = R.int(0, 4);
      const list = R.shuffle(wrongs);
      list.splice(ansIdx, 0, target);
      const figChoices = list.map((t, i) => ({ label: LABELS[i], text: t }));
      return {
        question: '시계를 보고 시각이 같은 것을 찾아 기호를 고르세요.',
        figure: { tool: 'drawClockSceneE24H', input: { mode: 'labelChoices', hour: h, min: 30, color, choices: figChoices } },
        choices: LABELS.slice(),
        answer: ansIdx + 1,
        solution: `짧은바늘이 ${H.m(h, '과와')} ${H.m(nh)} 사이를 가리키고 긴바늘이 ${H.m(6, '을를')} 가리키므로 ${H.m(h)}시 ${H.m(30)}분이다. 따라서 시각이 같은 것은 ${LABELS[ansIdx]}이다.`
      };
    }
  });

  // 묶음 9 (문항 15) - 2단계: 몇 시 30분의 긴바늘 바르게 나타내기
  T.push({
    id: 'w10911',
    name: '몇 시 30분의 긴바늘 바르게 나타내기',
    pages: [15],
    level: 2,
    gen(R) {
      const h = R.int(1, 12);
      const color = R.pick(COLORS);
      const target = { hour: h, min: 30 };
      const pri = R.sample([0, 15, 45, 10, 50, 20], 4).map(m => ({ hour: h, min: m }));
      const c = buildClockChoices(R, target, [], pri);
      return {
        question: `시계에 ${H.m(h)}시 ${H.m(30)}분을 나타내려고 합니다. 시각에 알맞게 긴바늘을 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawClockE24H',
          input: {
            mode: 'choices',
            topClock: { hour: h, min: 30, color, hideMin: true },
            choices: c.items
          }
        },
        choices: c.choices,
        answer: c.answer,
        solution: `${H.m(h)}시 ${H.m(30)}분일 때 긴바늘은 ${H.m(6, '을를')} 가리킨다. 따라서 긴바늘을 바르게 나타낸 것은 ${c.mark}이다.`
      };
    }
  });

  // 묶음 9 (문항 16) - 2단계: 몇 시 30분의 시곗바늘 바르게 나타내기
  T.push({
    id: 'w10912',
    name: '몇 시 30분의 시곗바늘 바르게 나타내기',
    pages: [16],
    level: 2,
    gen(R) {
      const h = R.int(1, 12);
      const nh = nextHour(h);
      const ph = prevHour(h);
      const color = R.pick(COLORS);
      const target = { hour: h, min: 30 };
      const wrongs = [
        { hour: h, min: 30, exactHourHand: true },
        { hour: h, min: 0 },
        { hour: nh, min: 30 },
        { hour: ph, min: 30 }
      ];
      const items = R.shuffle(wrongs);
      const ansIdx = R.int(0, 4);
      items.splice(ansIdx, 0, target);
      return {
        question: `시계에 ${H.m(h)}시 ${H.m(30)}분을 나타내려고 합니다. 시각에 알맞게 바늘을 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawClockE24H',
          input: {
            mode: 'choices',
            topClock: { hour: h, min: 30, color, hideHour: true, hideMin: true },
            choices: items
          }
        },
        choices: CIRCLED.slice(),
        answer: ansIdx + 1,
        solution: `${H.m(h)}시 ${H.m(30)}분일 때 짧은바늘은 ${H.m(h, '과와')} ${H.m(nh)} 사이를 가리키고, 긴바늘은 ${H.m(6, '을를')} 가리킨다. 따라서 바르게 나타낸 것은 ${CIRCLED[ansIdx]}이다.`
      };
    }
  });

  return {
    unit: 'w109',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w109',e)}}
