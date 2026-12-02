// ---- w101
if(!CALLS['w101']){CALLS['w101']=1;try{
REGISTER((function (H) {
  const T = [];

  const COLORS = ['빨강', '파랑', '초록', '노랑', '분홍', '보라', '주황'];
  const BOX_ITEMS = [
    { kind: '주사위', hasColor: true },
    { kind: '선물상자', hasColor: true },
    { kind: '지우개', hasColor: true },
    { kind: '책', hasColor: true },
    { kind: '휴지상자', hasColor: true }
  ];
  const CYL_ITEMS = [
    { kind: '음료수캔', hasColor: true },
    { kind: '두루마리휴지', hasColor: false },
    { kind: '케이크', hasColor: false },
    { kind: '물병', hasColor: true }
  ];
  const SPH_ITEMS = [
    { kind: '축구공', hasColor: false },
    { kind: '농구공', hasColor: false },
    { kind: '수박', hasColor: false },
    { kind: '오렌지', hasColor: false },
    { kind: '귤', hasColor: false },
    { kind: '구슬', hasColor: true }
  ];

  const POOL_BY_SHAPE = {
    '상자': BOX_ITEMS,
    '둥근기둥': CYL_ITEMS,
    '공': SPH_ITEMS
  };

  function makeItem(R, spec, colorOverride) {
    const it = { kind: spec.kind };
    if (spec.hasColor) it.color = colorOverride || R.pick(COLORS);
    return it;
  }

  function sampleShapeItems(R, shape, k) {
    return R.sample(POOL_BY_SHAPE[shape], k).map(s => makeItem(R, s));
  }

  // 묶음 1 - 문항 1: 주어진 모양인 물건 고르기
  T.push({
    id: 'w10101',
    name: '주어진 모양과 같은 물건 찾기',
    pages: [1],
    level: 2,
    gen(R) {
      const shapes = ['상자', '둥근기둥', '공'];
      const targetShape = R.pick(shapes);
      const otherShapes = shapes.filter(s => s !== targetShape);
      const targetItem = sampleShapeItems(R, targetShape, 1)[0];
      const wrongItems = [
        ...sampleShapeItems(R, otherShapes[0], 2),
        ...sampleShapeItems(R, otherShapes[1], 2)
      ];
      const all = R.shuffle([
        { item: targetItem, isAns: true },
        ...wrongItems.map(it => ({ item: it, isAns: false }))
      ]);
      const ansIdx = all.findIndex(x => x.isAns);
      const circles = ['①', '②', '③', '④', '⑤'];

      return {
        question: `위쪽의 모양과 같은 모양의 물건은 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawShapeChoicesE04H',
          input: {
            mode: 'shapeToObjects',
            targetShape,
            choices: all.map(x => x.item)
          }
        },
        choices: circles,
        answer: ansIdx + 1,
        solution: `${targetShape} 모양인 물건은 ${circles[ansIdx]} (${targetItem.kind})이다.`
      };
    }
  });

  // 묶음 1 - 문항 2: 주어진 모양이 아닌 물건 고르기
  T.push({
    id: 'w10102',
    name: '주어진 모양이 아닌 물건 찾기',
    pages: [2],
    level: 2,
    gen(R) {
      const shapes = ['상자', '둥근기둥', '공'];
      const targetShape = R.pick(shapes);
      const otherShape = R.pick(shapes.filter(s => s !== targetShape));
      const sameItems = sampleShapeItems(R, targetShape, 4);
      const diffItem = sampleShapeItems(R, otherShape, 1)[0];

      const all = R.shuffle([
        { item: diffItem, isAns: true },
        ...sameItems.map(it => ({ item: it, isAns: false }))
      ]);
      const ansIdx = all.findIndex(x => x.isAns);
      const circles = ['①', '②', '③', '④', '⑤'];

      return {
        question: `위쪽의 모양이 아닌 것을 찾아 고르세요.`,
        figure: {
          tool: 'drawShapeChoicesE04H',
          input: {
            mode: 'shapeToObjects',
            targetShape,
            choices: all.map(x => x.item)
          }
        },
        choices: circles,
        answer: ansIdx + 1,
        solution: `${circles[ansIdx]} (${diffItem.kind})${H.josa(diffItem.kind, '은는')} ${otherShape} 모양이므로 ${targetShape} 모양이 아니다.`
      };
    }
  });

  // 묶음 2 - 문항 3: 모양이 같은 것끼리 모은 것 중 잘못 모은 것 찾기
  T.push({
    id: 'w10103',
    name: '잘못 모은 모둠 찾기',
    pages: [3],
    level: 3,
    gen(R) {
      const shapes = R.shuffle(['상자', '둥근기둥', '공']);
      const badIdx = R.int(0, 2);
      const labels = ['가', '나', '다'];
      const groups = [];
      let badIntruder = null;
      let badBaseShape = '';

      for (let i = 0; i < 3; i++) {
        const s = shapes[i];
        if (i !== badIdx) {
          groups.push({ label: labels[i], items: sampleShapeItems(R, s, 3) });
        } else {
          badBaseShape = s;
          const otherS = shapes[(i + 1) % 3];
          const two = sampleShapeItems(R, s, 2);
          badIntruder = sampleShapeItems(R, otherS, 1)[0];
          groups.push({ label: labels[i], items: R.shuffle([...two, badIntruder]) });
        }
      }

      const correctLabel = labels[badIdx];
      const wrongs = ['가', '나', '다', '라', '마'].filter(x => x !== correctLabel);
      const ch = H.choices(R, correctLabel, wrongs);

      return {
        question: `모양이 같은 것끼리 모은 것입니다. 잘못 모은 것을 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawObjectCollectionE04H',
          input: {
            mode: 'groupCompare',
            groups
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${correctLabel}에는 ${badBaseShape} 모양이 아닌 ${badIntruder.kind}${H.josa(badIntruder.kind, '이가')} 섞여 있으므로 잘못 모은 것이다.`
      };
    }
  });

  // 묶음 3 - 문항 4: 같은 모양끼리 바르게 모은 것 찾기
  T.push({
    id: 'w10104',
    name: '같은 모양끼리 모은 모둠 찾기',
    pages: [4],
    level: 2,
    gen(R) {
      const shapes = R.shuffle(['상자', '둥근기둥', '공']);
      const goodIdx = R.int(0, 2);
      const labels = ['가', '나', '다'];
      const groups = [];
      const goodShape = shapes[goodIdx];

      for (let i = 0; i < 3; i++) {
        if (i === goodIdx) {
          groups.push({ label: labels[i], items: sampleShapeItems(R, goodShape, 2) });
        } else {
          const s1 = shapes[i];
          const s2 = shapes[(i + 1) % 3];
          groups.push({
            label: labels[i],
            items: R.shuffle([sampleShapeItems(R, s1, 1)[0], sampleShapeItems(R, s2, 1)[0]])
          });
        }
      }

      const correctLabel = labels[goodIdx];
      const wrongs = ['가', '나', '다', '라', '마'].filter(x => x !== correctLabel);
      const ch = H.choices(R, correctLabel, wrongs);

      return {
        question: `같은 모양끼리 모은 것을 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawObjectCollectionE04H',
          input: {
            mode: 'groupCompare',
            groups
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${correctLabel}는 모두 ${goodShape} 모양인 물건끼리 모은 것이다.`
      };
    }
  });

  // 묶음 4, 6 - 문항 5, 6, 9, 10: 기준 물건과 같은 모양의 물건 찾기
  T.push({
    id: 'w10105',
    name: '주어진 물건과 같은 모양의 물건 찾기',
    pages: [5, 6, 9, 10],
    level: 2,
    gen(R) {
      const shapes = ['상자', '둥근기둥', '공'];
      const targetShape = R.pick(shapes);
      const otherShapes = shapes.filter(s => s !== targetShape);
      const pair = sampleShapeItems(R, targetShape, 2);
      const targetObject = pair[0];
      const ansObject = pair[1];
      const wrongItems = [
        ...sampleShapeItems(R, otherShapes[0], 2),
        ...sampleShapeItems(R, otherShapes[1], 2)
      ];

      const all = R.shuffle([
        { item: ansObject, isAns: true },
        ...wrongItems.map(it => ({ item: it, isAns: false }))
      ]);
      const ansIdx = all.findIndex(x => x.isAns);
      const circles = ['①', '②', '③', '④', '⑤'];
      const useCompareLeft = R.int(0, 1) === 0;

      const figInput = useCompareLeft
        ? {
            mode: 'compareLeftToChoices',
            leftObject: targetObject,
            choices: all.map(x => x.item)
          }
        : {
            mode: 'objectToObjects',
            targetObject,
            choices: all.map(x => x.item)
          };

      const qText = useCompareLeft
        ? `왼쪽 물건과 같은 모양의 물건은 어느 것인지 고르세요.`
        : `위쪽의 ${targetObject.kind}${H.josa(targetObject.kind, '과와')} 같은 모양의 물건은 어느 것인지 고르세요.`;

      return {
        question: qText,
        figure: {
          tool: 'drawShapeChoicesE04H',
          input: figInput
        },
        choices: circles,
        answer: ansIdx + 1,
        solution: `${targetObject.kind}${H.josa(targetObject.kind, '은는')} ${targetShape} 모양이므로 같은 모양의 물건은 ${circles[ansIdx]} (${ansObject.kind})이다.`
      };
    }
  });

  // 묶음 5 - 문항 7, 8: 물건과 같은 모양, 다른 물건 짝 짓기
  T.push({
    id: 'w10106',
    name: '물건과 같은 모양 찾아 짝 짓기',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const shapes = R.shuffle(['상자', '둥근기둥', '공']);
      const targetShape = shapes[0];
      const pair = sampleShapeItems(R, targetShape, 2);
      const targetObj = pair[0];
      const matchObj = pair[1];
      const otherObj1 = sampleShapeItems(R, shapes[1], 1)[0];
      const otherObj2 = sampleShapeItems(R, shapes[2], 1)[0];

      const groupLabels = ['가', '나', '다'];
      const rightItems = R.shuffle([
        { item: matchObj, shape: targetShape },
        { item: otherObj1, shape: shapes[1] },
        { item: otherObj2, shape: shapes[2] }
      ]);

      const groups = rightItems.map((x, idx) => ({
        label: groupLabels[idx],
        items: [x.item]
      }));

      const correctGroupLabel = groupLabels[rightItems.findIndex(x => x.shape === targetShape)];
      const correctStr = `${targetShape} 모양, ${correctGroupLabel}`;

      const wrongPool = [];
      for (const s of ['상자', '둥근기둥', '공']) {
        for (const g of groupLabels) {
          const cand = `${s} 모양, ${g}`;
          if (cand !== correctStr) wrongPool.push(cand);
        }
      }
      const ch = H.choices(R, correctStr, R.shuffle(wrongPool));

      return {
        question: `위쪽의 ${targetObj.kind}${H.josa(targetObj.kind, '은는')} 어떤 모양인지 찾고, 아래에서 같은 모양의 물건 기호를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawShapeObjectsE12H',
          input: {
            mode: 'labeledGroups',
            top: targetObj,
            groups
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${targetObj.kind}${H.josa(targetObj.kind, '은는')} ${targetShape} 모양이고, 같은 모양의 물건은 ${correctGroupLabel} (${matchObj.kind})이다.`
      };
    }
  });

  // 묶음 7 - 문항 11, 13, 14: 모양의 특징에 알맞은 물건 고르기
  T.push({
    id: 'w10107',
    name: '특징에 알맞은 물건 찾기',
    pages: [11, 13, 14],
    level: 3,
    gen(R) {
      const featureTypes = [
        {
          q: '모든 부분이 평평해서 어느 쪽으로 놓아도 잘 쌓을 수 있는 물건은 어느 것인지 고르세요.',
          targetShape: '상자',
          solDesc: '모든 부분이 평평해서 잘 쌓을 수 있는 모양은 상자 모양'
        },
        {
          q: '뾰족한 부분이 있는 물건은 어느 것인지 고르세요.',
          targetShape: '상자',
          solDesc: '뾰족한 부분이 있는 모양은 상자 모양'
        },
        {
          q: '평평한 부분과 둥근 부분이 모두 있는 물건은 어느 것인지 고르세요.',
          targetShape: '둥근기둥',
          solDesc: '평평한 부분과 둥근 부분이 모두 있는 모양은 둥근기둥 모양'
        },
        {
          q: '세우면 쌓을 수 있고 눕히면 잘 굴러가는 물건은 어느 것인지 고르세요.',
          targetShape: '둥근기둥',
          solDesc: '세우면 쌓을 수 있고 눕히면 굴러가는 모양은 둥근기둥 모양'
        },
        {
          q: '모든 부분이 둥글어서 어느 방향으로나 잘 굴러가는 물건은 어느 것인지 고르세요.',
          targetShape: '공',
          solDesc: '모든 부분이 둥글어서 어느 방향으로나 잘 굴러가는 모양은 공 모양'
        },
        {
          q: '평평한 부분이 없어서 쌓을 수 없는 물건은 어느 것인지 고르세요.',
          targetShape: '공',
          solDesc: '평평한 부분이 없어서 쌓을 수 없는 모양은 공 모양'
        }
      ];

      const feat = R.pick(featureTypes);
      const shapes = ['상자', '둥근기둥', '공'];
      const otherShapes = shapes.filter(s => s !== feat.targetShape);

      const targetItem = sampleShapeItems(R, feat.targetShape, 1)[0];
      const wrongItems = [
        ...sampleShapeItems(R, otherShapes[0], 2),
        ...sampleShapeItems(R, otherShapes[1], 2)
      ];

      const all = R.shuffle([
        { item: targetItem, isAns: true },
        ...wrongItems.map(it => ({ item: it, isAns: false }))
      ]);
      const ansIdx = all.findIndex(x => x.isAns);
      const circles = ['①', '②', '③', '④', '⑤'];

      return {
        question: feat.q,
        figure: {
          tool: 'drawShapeChoicesE04H',
          input: {
            mode: 'objectChoices',
            choices: all.map(x => x.item)
          }
        },
        choices: circles,
        answer: ansIdx + 1,
        solution: `${feat.solDesc}이므로 알맞은 물건은 ${circles[ansIdx]} (${targetItem.kind})이다.`
      };
    }
  });

  // 묶음 7 - 문항 12: 상자 속에 손을 넣어 만져 보고 말한 물건 찾기
  T.push({
    id: 'w10108',
    name: '상자 속 물건의 특징을 보고 물건 찾기',
    pages: [12],
    level: 3,
    gen(R) {
      const speeches = [
        { text: '뾰족한 부분이 있어.', shape: '상자' },
        { text: '모두 평평해.', shape: '상자' },
        { text: '평평하고 둥글어.', shape: '둥근기둥' },
        { text: '눕히면 굴러가.', shape: '둥근기둥' },
        { text: '어디로나 굴러가.', shape: '공' },
        { text: '모두 둥글어.', shape: '공' }
      ];

      const sp = R.pick(speeches);
      const boxItem = sampleShapeItems(R, '상자', 1)[0];
      const cylItem = sampleShapeItems(R, '둥근기둥', 1)[0];
      const sphItem = sampleShapeItems(R, '공', 1)[0];

      const threeItems = R.shuffle([
        { item: boxItem, shape: '상자' },
        { item: cylItem, shape: '둥근기둥' },
        { item: sphItem, shape: '공' }
      ]);

      const ansObj = threeItems.find(x => x.shape === sp.shape).item;
      const otherPool = [
        ...BOX_ITEMS,
        ...CYL_ITEMS,
        ...SPH_ITEMS
      ].map(x => x.kind).filter(k => k !== ansObj.kind);

      const ch = H.choices(R, ansObj.kind, R.shuffle(otherPool));

      return {
        question: `책상 위에 있는 물건과 같은 물건이 상자 안에 들어 있습니다. 친구가 말한 물건은 무엇인지 고르세요.`,
        figure: {
          tool: 'drawShapeFeatureE04H',
          input: {
            mode: 'mysteryBox',
            speech: sp.text,
            choices: threeItems.map(x => x.item)
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `친구가 말한 특징은 ${sp.shape} 모양의 특징이므로 상자 안의 물건은 ${ansObj.kind}이다.`
      };
    }
  });

  // 묶음 8 - 문항 15, 16: 모양의 특징 설명과 알맞은 모양 짝 짓기
  T.push({
    id: 'w10109',
    name: '설명에 알맞은 모양 찾기',
    pages: [15, 16],
    level: 3,
    gen(R) {
      const descSets = [
        {
          '상자': '모두 평평해서 잘 쌓여요.',
          '둥근기둥': '평평하고 둥근 곳이 있어요.',
          '공': '모두 둥글어서 잘 굴러요.'
        },
        {
          '상자': '뾰족하고 잘 안 굴러요.',
          '둥근기둥': '둥글지만 세우면 쌓여요.',
          '공': '못 쌓고 어디로나 굴러요.'
        },
        {
          '상자': '평평하고 뾰족해요.',
          '둥근기둥': '평평한 곳이 2개예요.',
          '공': '평평한 곳이 없어요.'
        }
      ];

      const set = R.pick(descSets);
      const shapeOrder = R.shuffle(['상자', '둥근기둥', '공']);
      const kidsNames = R.sample(['민수', '지영', '준호', '서연', '하은', '도윤'], 3);

      const kids = shapeOrder.map((sh, i) => ({
        name: kidsNames[i],
        shape: sh,
        text: set[sh]
      }));

      const askIdx = R.int(0, 2);
      const targetKid = kids[askIdx];

      const correctStr = `${targetKid.name}: ${targetKid.shape} 모양`;
      const wrongPool = [];
      for (const k of kids) {
        for (const s of ['상자', '둥근기둥', '공']) {
          const str = `${k.name}: ${s} 모양`;
          if (str !== correctStr && (k.name === targetKid.name || s !== k.shape)) {
            wrongPool.push(str);
          }
        }
      }
      // targetKid에 대한 다른 모양 및 다른 친구 오답 보강
      const allCombs = [];
      for (const s1 of ['상자', '둥근기둥', '공']) {
        for (const s2 of ['상자', '둥근기둥', '공']) {
          for (const s3 of ['상자', '둥근기둥', '공']) {
            if (s1 !== s2 && s2 !== s3 && s1 !== s3) {
              allCombs.push(`${kids[0].name}-${s1}, ${kids[1].name}-${s2}, ${kids[2].name}-${s3}`);
            }
          }
        }
      }
      const correctComb = `${kids[0].name}-${kids[0].shape}, ${kids[1].name}-${kids[1].shape}, ${kids[2].name}-${kids[2].shape}`;
      const wrongCombs = allCombs.filter(c => c !== correctComb);
      const ch = H.choices(R, correctComb, wrongCombs);

      return {
        question: `세 친구가 설명하는 모양을 차례로 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawShapeFeatureE04H',
          input: {
            mode: 'kidsSay',
            kids: kids.map(k => ({ name: k.name, shape: '상자', text: k.text }))
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${kids[0].name}${H.josa(kids[0].name,'은는')} ${kids[0].shape} 모양, ${kids[1].name}${H.josa(kids[1].name,'은는')} ${kids[1].shape} 모양, ${kids[2].name}${H.josa(kids[2].name,'은는')} ${kids[2].shape} 모양을 설명하고 있다.`
      };
    }
  });

  // 묶음 9, 10 - 문항 17, 18: 여러 가지 모양으로 만든 모형에서 특정 부분의 모양 찾기
  T.push({
    id: 'w10110',
    name: '모형의 일부분을 만든 모양 찾기',
    pages: [17, 18],
    level: 4,
    gen(R) {
      const c1 = R.pick(['보라', '파랑', '초록']);
      const c2 = R.pick(['노랑', '주황', '분홍']);
      const c3 = R.pick(['빨강', '초록', '노랑']);

      const templates = [
        {
          title: '미끄럼틀',
          height: 170,
          parts: [
            { type: 'box', x: 220, y: 136, w: 100, h: 16, d: 36, color: c1 },
            { type: 'box', x: 220, y: 120, w: 80, h: 16, d: 36, color: c1 },
            { type: 'box', x: 220, y: 104, w: 60, h: 16, d: 36, color: c1 },
            { type: 'box', x: 220, y: 88, w: 40, h: 16, d: 36, color: c1 },
            { type: 'box', x: 148, y: 136, w: 40, h: 64, d: 28, color: c2 }
          ],
          questions: [
            { partName: '미끄럼틀의 계단과 내려오는 판', ansShape: '상자', wrongPart: '바퀴' }
          ]
        },
        {
          title: '강아지',
          height: 190,
          parts: [
            { type: 'cylV', x: 145, y: 165, r: 9, h: 42, color: c2 },
            { type: 'cylV', x: 175, y: 165, r: 9, h: 42, color: c2 },
            { type: 'cylV', x: 225, y: 165, r: 9, h: 42, color: c2 },
            { type: 'cylV', x: 255, y: 165, r: 9, h: 42, color: c2 },
            { type: 'box', x: 200, y: 125, w: 120, h: 20, d: 35, color: c1 },
            { type: 'box', x: 155, y: 105, w: 22, h: 22, d: 22, color: c3 },
            { type: 'cylV', x: 155, y: 78, r: 22, h: 20, color: c2 },
            { type: 'sphere', x: 140, y: 52, r: 9, color: c1 },
            { type: 'sphere', x: 170, y: 52, r: 9, color: c1 },
            { type: 'box', x: 245, y: 105, w: 14, h: 24, d: 14, color: c3 }
          ],
          questions: [
            { partName: '강아지의 얼굴과 다리', ansShape: '둥근기둥' },
            { partName: '강아지의 몸통과 목, 꼬리', ansShape: '상자' },
            { partName: '강아지의 양쪽 귀', ansShape: '공' }
          ]
        },
        {
          title: '로봇',
          height: 200,
          parts: [
            { type: 'cylV', x: 175, y: 175, r: 11, h: 45, color: c2 },
            { type: 'cylV', x: 225, y: 175, r: 11, h: 45, color: c2 },
            { type: 'box', x: 200, y: 130, w: 76, h: 56, d: 24, color: c1 },
            { type: 'cylH', x: 162, y: 96, r: 10, len: 36, dir: 'left', color: c3 },
            { type: 'cylH', x: 238, y: 96, r: 10, len: 36, dir: 'right', color: c3 },
            { type: 'sphere', x: 200, y: 54, r: 20, color: c2 }
          ],
          questions: [
            { partName: '로봇의 머리', ansShape: '공' },
            { type: 'arm', partName: '로봇의 팔과 다리', ansShape: '둥근기둥' },
            { type: 'body', partName: '로봇의 몸통', ansShape: '상자' }
          ]
        },
        {
          title: '자동차',
          height: 175,
          parts: [
            { type: 'cylH', x: 155, y: 145, r: 14, len: 35, color: c3 },
            { type: 'cylH', x: 225, y: 145, r: 14, len: 35, color: c3 },
            { type: 'box', x: 190, y: 125, w: 120, h: 28, d: 45, color: c1 },
            { type: 'box', x: 180, y: 97, w: 68, h: 28, d: 40, color: c2 },
            { type: 'sphere', x: 135, y: 115, r: 9, color: c2 },
            { type: 'sphere', x: 152, y: 115, r: 9, color: c2 }
          ],
          questions: [
            { partName: '자동차의 바퀴', ansShape: '둥근기둥' },
            { partName: '자동차의 몸체', ansShape: '상자' },
            { partName: '자동차의 앞부분 손잡이(장식)', ansShape: '공' }
          ]
        }
      ];

      const tpl = R.pick(templates);
      const qItem = R.pick(tpl.questions);

      const correctStr = `${qItem.ansShape} 모양`;
      const wrongShapes = ['상자 모양', '둥근기둥 모양', '공 모양', '세모 모양', '네모 모양'].filter(s => s !== correctStr);
      const ch = H.choices(R, correctStr, wrongShapes);

      return {
        question: `여러 가지 모양을 사용하여 만든 ${tpl.title} 모양입니다. ${qItem.partName}${H.josa(qItem.partName, '을를')} 만든 모양은 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawBlockModelE04H',
          input: {
            mode: 'single',
            height: tpl.height,
            models: [{ parts: tpl.parts }]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${qItem.partName}${H.josa(qItem.partName, '은는')} ${qItem.ansShape} 모양으로 만들었다.`
      };
    }
  });

  // 묶음 11 - 문항 19: 모형에 사용된 상자, 둥근기둥, 공 모양의 개수 세기
  T.push({
    id: 'w10111',
    name: '모형에 사용된 여러 가지 모양의 개수 세기',
    pages: [19],
    level: 4,
    gen(R) {
      const c1 = R.pick(['분홍', '파랑', '초록', '보라']);
      const c2 = R.pick(['노랑', '주황', '빨강']);
      const c3 = R.pick(['초록', '파랑', '분홍']);

      const modelsList = [
        {
          // 자동차형: 상자 3, 둥근기둥 2, 공 2
          box: 3, cyl: 2, sph: 2,
          parts: [
            { type: 'cylH', x: 165, y: 148, r: 13, len: 30, color: c3 },
            { type: 'cylH', x: 225, y: 148, r: 13, len: 30, color: c3 },
            { type: 'box', x: 215, y: 132, w: 80, h: 24, d: 45, color: c1 },
            { type: 'box', x: 165, y: 132, w: 56, h: 48, d: 45, color: c2 },
            { type: 'box', x: 165, y: 84, w: 38, h: 16, d: 35, color: c3 },
            { type: 'sphere', x: 150, y: 120, r: 9, color: c1 },
            { type: 'sphere', x: 174, y: 120, r: 9, color: c1 }
          ]
        },
        {
          // 로봇형: 상자 1, 둥근기둥 4, 공 1
          box: 1, cyl: 4, sph: 1,
          parts: [
            { type: 'cylV', x: 175, y: 175, r: 11, h: 42, color: c2 },
            { type: 'cylV', x: 225, y: 175, r: 11, h: 42, color: c2 },
            { type: 'box', x: 200, y: 132, w: 74, h: 52, d: 24, color: c1 },
            { type: 'cylH', x: 163, y: 100, r: 10, len: 34, dir: 'left', color: c3 },
            { type: 'cylH', x: 237, y: 100, r: 10, len: 34, dir: 'right', color: c3 },
            { type: 'sphere', x: 200, y: 58, r: 20, color: c2 }
          ]
        },
        {
          // 기차/트럭형: 상자 2, 둥근기둥 3, 공 2
          box: 2, cyl: 3, sph: 2,
          parts: [
            { type: 'cylH', x: 155, y: 150, r: 13, len: 30, color: c3 },
            { type: 'cylH', x: 230, y: 150, r: 13, len: 30, color: c3 },
            { type: 'box', x: 195, y: 132, w: 120, h: 24, d: 42, color: c1 },
            { type: 'box', x: 220, y: 108, w: 56, h: 32, d: 38, color: c2 },
            { type: 'cylV', x: 158, y: 108, r: 12, h: 30, color: c3 },
            { type: 'sphere', x: 208, y: 64, r: 10, color: c1 },
            { type: 'sphere', x: 232, y: 64, r: 10, color: c1 }
          ]
        },
        {
          // 탑과 나무형: 상자 2, 둥근기둥 2, 공 3
          box: 2, cyl: 2, sph: 3,
          parts: [
            { type: 'box', x: 200, y: 155, w: 120, h: 20, d: 45, color: c1 },
            { type: 'box', x: 200, y: 135, w: 80, h: 20, d: 35, color: c2 },
            { type: 'cylV', x: 175, y: 115, r: 11, h: 32, color: c3 },
            { type: 'cylV', x: 225, y: 115, r: 11, h: 32, color: c3 },
            { type: 'sphere', x: 175, y: 72, r: 12, color: c2 },
            { type: 'sphere', x: 200, y: 102, r: 11, color: c1 },
            { type: 'sphere', x: 225, y: 72, r: 12, color: c2 }
          ]
        },
        {
          // 강아지형: 상자 2, 둥근기둥 3, 공 2
          box: 2, cyl: 3, sph: 2,
          parts: [
            { type: 'cylV', x: 165, y: 165, r: 10, h: 38, color: c2 },
            { type: 'cylV', x: 235, y: 165, r: 10, h: 38, color: c2 },
            { type: 'box', x: 200, y: 127, w: 110, h: 22, d: 35, color: c1 },
            { type: 'box', x: 242, y: 105, w: 16, h: 22, d: 16, color: c3 },
            { type: 'cylV', x: 162, y: 105, r: 20, h: 22, color: c2 },
            { type: 'sphere', x: 148, y: 74, r: 9, color: c3 },
            { type: 'sphere', x: 176, y: 74, r: 9, color: c3 }
          ]
        }
      ];

      const m = R.pick(modelsList);
      const correctStr = `㉠ ${m.box}개, ㉡ ${m.cyl}개, ㉢ ${m.sph}개`;

      const deltas = [
        [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0],
        [0, 0, 1], [0, 0, -1], [1, -1, 0], [-1, 1, 0], [0, 1, -1]
      ];
      const wrongs = [];
      for (const [da, db, dc] of deltas) {
        const na = m.box + da;
        const nb = m.cyl + db;
        const nc = m.sph + dc;
        if (na >= 1 && nb >= 1 && nc >= 1) {
          wrongs.push(`㉠ ${na}개, ㉡ ${nb}개, ㉢ ${nc}개`);
        }
      }
      const ch = H.choices(R, correctStr, wrongs);

      return {
        question: `모형을 만드는 데 상자 모양은 ㉠개, 둥근기둥 모양은 ㉡개, 공 모양은 ㉢개 사용했습니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawBlockModelE04H',
          input: {
            mode: 'single',
            height: 195,
            models: [{ parts: m.parts }]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `모형에서 상자 모양은 ${m.box}개, 둥근기둥 모양은 ${m.cyl}개, 공 모양은 ${m.sph}개 사용했다.`
      };
    }
  });

  // 묶음 12 - 문항 20: 주어진 모양 조각들로 만든 모형 찾기
  T.push({
    id: 'w10112',
    name: '주어진 모양으로 만든 모형 찾기',
    pages: [20],
    level: 4,
    gen(R) {
      const cFlat = R.pick(['노랑', '주황', '초록']);
      const cPillar = R.pick(['초록', '파랑', '보라']);
      const cSmall = R.pick(['분홍', '빨강', '주황']);

      // 세 가지 모형:
      // M1: 납작한 둥근기둥 1, 긴 둥근기둥 3, 작은 상자 2, 공 3
      const M1 = {
        desc: '납작한 둥근기둥 모양 $1$개, 긴 둥근기둥 모양 $3$개, 상자 모양 $2$개, 공 모양 $3$개',
        parts: [
          { type: 'cylV', x: 75, y: 145, r: 42, h: 14, color: cFlat },
          { type: 'box', x: 55, y: 128, w: 14, h: 18, d: 14, color: cSmall },
          { type: 'box', x: 95, y: 128, w: 14, h: 18, d: 14, color: cSmall },
          { type: 'cylV', x: 52, y: 112, r: 7, h: 32, color: cPillar },
          { type: 'cylV', x: 75, y: 112, r: 7, h: 32, color: cPillar },
          { type: 'cylV', x: 98, y: 112, r: 7, h: 32, color: cPillar },
          { type: 'sphere', x: 52, y: 72, r: 7, color: cSmall },
          { type: 'sphere', x: 75, y: 72, r: 7, color: cSmall },
          { type: 'sphere', x: 98, y: 72, r: 7, color: cSmall }
        ]
      };

      // M2: 납작한 상자 1, 작은 상자 4(다리), 긴 둥근기둥 2
      const M2 = {
        desc: '납작한 상자 모양 $1$개, 작은 상자 모양 $4$개, 긴 둥근기둥 모양 $2$개',
        parts: [
          { type: 'box', x: 48, y: 150, w: 12, h: 24, d: 12, color: cSmall },
          { type: 'box', x: 66, y: 150, w: 12, h: 24, d: 12, color: cSmall },
          { type: 'box', x: 84, y: 150, w: 12, h: 24, d: 12, color: cSmall },
          { type: 'box', x: 102, y: 150, w: 12, h: 24, d: 12, color: cSmall },
          { type: 'box', x: 75, y: 126, w: 78, h: 14, d: 34, color: cFlat },
          { type: 'cylV', x: 60, y: 112, r: 7, h: 34, color: cPillar },
          { type: 'cylV', x: 90, y: 112, r: 7, h: 34, color: cPillar }
        ]
      };

      // M3: 납작한 상자 2, 작은 상자 2, 작은 둥근기둥 2
      const M3 = {
        desc: '납작한 상자 모양 $2$개, 작은 상자 모양 $2$개, 둥근기둥 모양 $2$개',
        parts: [
          { type: 'box', x: 75, y: 148, w: 78, h: 14, d: 34, color: cFlat },
          { type: 'box', x: 75, y: 134, w: 56, h: 14, d: 28, color: cFlat },
          { type: 'box', x: 55, y: 120, w: 14, h: 20, d: 14, color: cSmall },
          { type: 'box', x: 95, y: 120, w: 14, h: 20, d: 14, color: cSmall },
          { type: 'cylV', x: 68, y: 120, r: 6, h: 24, color: cPillar },
          { type: 'cylV', x: 82, y: 120, r: 6, h: 24, color: cPillar }
        ]
      };

      const allModels = R.shuffle([M1, M2, M3]);
      const labels = ['가', '나', '다'];
      const targetIdx = R.int(0, 2);
      const targetModel = allModels[targetIdx];
      const correctLabel = labels[targetIdx];

      const modelsInput = allModels.map((m, i) => ({
        label: labels[i],
        parts: m.parts.map(p => Object.assign({}, p, { x: p.x - 75 }))
      }));

      const wrongs = ['가', '나', '다', '라', '마'].filter(l => l !== correctLabel);
      const ch = H.choices(R, correctLabel, wrongs);

      return {
        question: `${targetModel.desc}를 사용하여 만든 모양을 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawBlockSceneE12H',
          input: {
            mode: 'multiModels',
            models: modelsInput
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `주어진 모양과 개수대로 만든 것은 ${correctLabel}이다.`
      };
    }
  });

    T.forEach(t => { const g = t.gen; t.gen = R => { const q = g(R); const f = q.figure; if (!f) return q;
    const M = /E12H/.test(f.tool) ? { '케이크': '음료수캔', '귤': '오렌지', '구슬': '비치볼', '휴지상자': '선물상자', '필통': '우유팩', '휴지': '두루마리휴지' } : { '두루마리휴지': '휴지', '우유팩': '과자상자', '탬버린': '북', '비치볼': '축구공' };
    const used = Object.keys(M).filter(k => JSON.stringify(f).includes('"kind":"' + k + '"'));
    const fix = v => used.reduce((x, k) => x.split(k).join(M[k]), v);
    return JSON.parse(JSON.stringify(q, (k, v) => typeof v === 'string' && k !== 'tool' ? ((k === 'kind' && M[v]) ? M[v] : fix(v).replace(/(두루마리휴지|선물상자|음료수캔|비치볼|오렌지|우유팩|휴지|과자상자|북|축구공)(는|은)(?= )/g, (m, w) => w + H.josa(w, '은는'))) : v)); }; });
  { const a = T.find(t => t.id === 'w10110'); a.pages = a.pages.filter(n => n !== 17); T.push(Object.assign({}, a, { id: 'w10113', pages: [17], level: 2 })); }
  return {
    unit: 'w101',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w101',e)}}
