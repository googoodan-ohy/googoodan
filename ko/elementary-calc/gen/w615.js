// ---- w615
if(!CALLS['w615']){CALLS['w615']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1, 13 (3단계): 1, 2, 3, 4, 27
  T.push({
    id: 'w61501',
    name: '부피의 단위 변환 (3단계)',
    pages: [1, 2, 3, 4, 27],
    level: 3,
    gen(R) {
      const mode = R.int(1, 3);
      let a1, a2, line1, line2, w1, w2;
      if (mode === 1) {
        const v1 = R.int(11, 99);
        const v2 = R.int(11, 99);
        const cm1 = v1 * 100000;
        const m1 = (v1 / 10).toFixed(1);
        const m2 = (v2 / 10).toFixed(1);
        const cm2 = v2 * 100000;
        a1 = m1;
        a2 = String(cm2);
        line1 = `(1) $${cm1}\\text{ cm}^3 = $ ㉠ $\\text{m}^3$`;
        line2 = `(2) $${m2}\\text{ m}^3 = $ ㉡ $\\text{cm}^3$`;
        w1 = [(v1 / 100).toFixed(2), String(v1), (v1 / 10).toFixed(1)];
        w2 = [String(v2 * 10000), String(v2 * 1000000), String(v2 * 1000)];
      } else if (mode === 2) {
        const v1 = R.int(2, 35);
        const v2 = R.int(2, 35);
        const cm1 = v1 * 1000000;
        const cm2 = v2 * 1000000;
        a1 = String(cm1);
        a2 = String(v2);
        line1 = `(1) $${v1}\\text{ m}^3 = $ ㉠ $\\text{cm}^3$`;
        line2 = `(2) $${cm2}\\text{ cm}^3 = $ ㉡ $\\text{m}^3$`;
        w1 = [String(v1 * 100000), String(v1 * 10000), String(v1 * 10000000)];
        w2 = [String(v2 * 10), (v2 / 10).toFixed(1), String(v2 * 100)];
      } else {
        const v1 = R.int(11, 99);
        const v2 = R.int(101, 999);
        if (v2 % 10 === 0) return this.gen(R);
        const m1 = (v1 / 10).toFixed(1);
        const cm1 = v1 * 100000;
        const cm2 = v2 * 10000;
        const m2 = (v2 / 100).toFixed(2);
        a1 = String(cm1);
        a2 = m2;
        line1 = `(1) $${m1}\\text{ m}^3 = $ ㉠ $\\text{cm}^3$`;
        line2 = `(2) $${cm2}\\text{ cm}^3 = $ ㉡ $\\text{m}^3$`;
        w1 = [String(v1 * 10000), String(v1 * 1000000), String(v1 * 1000)];
        w2 = [(v2 / 10).toFixed(1), (v2 / 1000).toFixed(3), String(v2)];
      }
      const correct = `㉠ $${a1}$, ㉡ $${a2}$`;
      const wrongs = [
        `㉠ $${w1[0]}$, ㉡ $${a2}$`,
        `㉠ $${a1}$, ㉡ $${w2[0]}$`,
        `㉠ $${w1[0]}$, ㉡ $${w2[0]}$`,
        `㉠ $${w1[1]}$, ㉡ $${a2}$`,
        `㉠ $${a1}$, ㉡ $${w2[1]}$`,
        `㉠ $${w1[1]}$, ㉡ $${w2[1]}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n${line1}\n${line2}`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1\\text{ m}^3 = 1000000\\text{ cm}^3$이므로 ㉠에는 $${a1}$, ㉡에는 $${a2}$${H.josa(a2, '이가')} 들어간다.`
      };
    }
  });

  // 묶음 2 (2단계): 5
  T.push({
    id: 'w61502',
    name: '부피의 단위 변환 - 단답 (2단계)',
    pages: [5],
    level: 2,
    gen(R) {
      const m = R.int(2, 59);
      const ans = m * 1000000;
      return {
        question: `□ 안에 알맞은 수를 쓰세요.\n$${m}\\text{ m}^3 = $ □ $\\text{cm}^3$`,
        answer: ans,
        solution: `$1\\text{ m}^3 = 1000000\\text{ cm}^3$이므로 $${m}\\text{ m}^3 = ${ans}\\text{ cm}^3$이다.`
      };
    }
  });

  // 묶음 3, 4 (4단계): 6, 7
  T.push({
    id: 'w61503',
    name: '단위가 다른 직육면체의 부피 (m³와 cm³)',
    pages: [6, 7],
    level: 4,
    gen(R) {
      const color = R.pick(['노랑', '초록', '파랑', '분홍']);
      const mode = R.int(1, 2);
      let wM, dM, hM, dims;
      if (mode === 1) {
        wM = R.int(2, 8);
        dM = R.int(11, 59) / 10;
        if (Number.isInteger(dM)) dM += 0.5;
        hM = R.int(2, 8);
        const pos = R.int(1, 3);
        if (pos === 1) {
          dims = { front: `${wM} m`, right: `${dM} m`, height: `${hM * 100} cm` };
        } else if (pos === 2) {
          dims = { front: `${wM * 100} cm`, right: `${dM} m`, height: `${hM} m` };
        } else {
          dims = { front: `${wM} m`, right: `${Math.round(dM * 100)} cm`, height: `${hM} m` };
        }
      } else {
        wM = R.int(15, 75) / 10;
        if (Number.isInteger(wM)) wM += 0.5;
        dM = R.int(21, 95) / 10;
        if (Number.isInteger(dM)) dM += 0.2;
        hM = R.int(2, 6);
        dims = { front: `${wM} m`, right: `${Math.round(dM * 100)} cm`, height: `${hM} m` };
      }
      const volCm3 = Math.round(wM * 100) * Math.round(dM * 100) * Math.round(hM * 100);
      const r8 = v => Math.round(v * 1e6) / 1e6;
      const volM3 = r8(volCm3 / 1000000);
      const sM3 = String(volM3);
      const sCm3 = String(volCm3);

      const correct = `㉠ $${sM3}$, ㉡ $${sCm3}$`;
      const wrongs = [
        `㉠ $${sM3}$, ㉡ $${volCm3 / 10}$`,
        `㉠ $${r8(volM3 * 10)}$, ㉡ $${sCm3}$`,
        `㉠ $${r8(volM3 / 10)}$, ㉡ $${volCm3 / 10}$`,
        `㉠ $${sM3}$, ㉡ $${volCm3 * 10}$`,
        `㉠ $${r8(volM3 * 100)}$, ㉡ $${sCm3}$`,
        `㉠ $${volM3 + 1}$, ㉡ $${volCm3 + 1000000}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `직육면체의 부피를 구하여 $\\text{m}^3$와 $\\text{cm}^3$로 각각 나타낼 때, ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n부피: ㉠ $\\text{m}^3 =$ ㉡ $\\text{cm}^3$`,
        figure: {
          tool: 'drawCuboidE208H',
          input: {
            items: [{ w: Math.max(3, Math.round(wM)), d: Math.max(3, Math.round(dM)), h: Math.max(3, Math.round(hM)), color, dims }]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `길이를 $\\text{m}$ 단위로 바꾸어 계산하면 $${wM} \\times ${dM} \\times ${hM} = ${sM3}(\\text{m}^3)$이고, 이를 $\\text{cm}^3$로 나타내면 $${sCm3}\\text{ cm}^3$이다.`
      };
    }
  });

  // 묶음 5 (4단계): 8, 9, 10, 11, 12, 13
  T.push({
    id: 'w61504',
    name: '직육면체의 부피를 m³로 구하기 (cm 단위 포함)',
    pages: [8, 9, 10, 11, 12, 13],
    level: 4,
    gen(R) {
      const color = R.pick(['분홍', '초록', '노랑', '파랑']);
      const pairs = [
        [250, 400], [200, 500], [150, 200], [250, 200], [120, 500], [150, 400], [250, 800], [125, 800]
      ];
      const [wCm, dCm] = R.pick(pairs);
      const prodM2 = (wCm * dCm) / 10000; // 1, 1, 0.3, 0.5, 0.6, 0.6, 2, 1
      let hCm;
      if (prodM2 === 1 || prodM2 === 2) {
        hCm = R.int(2, 15) * 100;
      } else if (prodM2 === 0.5) {
        hCm = R.int(1, 9) * 200;
      } else {
        hCm = R.int(1, 5) * 500;
      }
      const volM3 = (wCm * dCm * hCm) / 1000000;
      const useM = R.int(0, 1) === 1;
      const dims = {
        front: useM && wCm % 100 === 0 ? `${wCm / 100} m` : `${wCm} cm`,
        right: `${dCm} cm`,
        height: `${hCm} cm`
      };
      return {
        question: `직육면체의 부피는 몇 $\\text{m}^3$인지 구하세요.`,
        figure: {
          tool: 'drawCuboidE208H',
          input: {
            items: [{ w: Math.max(3, Math.round(wCm / 50)), d: Math.max(3, Math.round(dCm / 50)), h: Math.max(3, Math.round(hCm / 50)), color, dims }]
          }
        },
        answer: volM3,
        solution: `길이를 $\\text{m}$ 단위로 바꾸면 가로 $${wCm / 100}\\text{ m}$, 세로 $${dCm / 100}\\text{ m}$, 높이 $${hCm / 100}\\text{ m}$이므로 부피는 $${wCm / 100} \\times ${dCm / 100} \\times ${hCm / 100} = ${volM3}(\\text{m}^3)$이다.`
      };
    }
  });

  // 묶음 6 (2단계): 14, 15, 16, 17
  T.push({
    id: 'w61505',
    name: '실제 물건의 부피 어림하기',
    pages: [14, 15, 16, 17],
    level: 2,
    gen(R) {
      const items = [
        { name: '벽돌', ans: '1000\\text{ cm}^3', w: ['1\\text{ cm}^3', '10\\text{ cm}^3', '100\\text{ cm}^3', '1\\text{ m}^3', '10\\text{ m}^3'] },
        { name: '버스', ans: '20\\text{ m}^3', w: ['200\\text{ cm}^3', '2000\\text{ cm}^3', '2\\text{ m}^3', '200\\text{ m}^3', '2000\\text{ m}^3'] },
        { name: '교실', ans: '200\\text{ m}^3', w: ['200\\text{ cm}^3', '2000\\text{ cm}^3', '2\\text{ m}^3', '20\\text{ m}^3', '2000\\text{ m}^3'] },
        { name: '지우개', ans: '10\\text{ cm}^3', w: ['100\\text{ cm}^3', '1000\\text{ cm}^3', '1\\text{ m}^3', '10\\text{ m}^3', '100\\text{ m}^3'] },
        { name: '필통', ans: '400\\text{ cm}^3', w: ['4\\text{ cm}^3', '40\\text{ cm}^3', '4\\text{ m}^3', '40\\text{ m}^3', '400\\text{ m}^3'] },
        { name: '우유갑(1 L)', ans: '1000\\text{ cm}^3', w: ['10\\text{ cm}^3', '100\\text{ cm}^3', '1\\text{ m}^3', '10\\text{ m}^3', '100\\text{ m}^3'] },
        { name: '냉장고', ans: '1\\text{ m}^3', w: ['10\\text{ cm}^3', '100\\text{ cm}^3', '1000\\text{ cm}^3', '10\\text{ m}^3', '100\\text{ m}^3'] },
        { name: '컨테이너 상자', ans: '30\\text{ m}^3', w: ['30\\text{ cm}^3', '300\\text{ cm}^3', '3000\\text{ cm}^3', '3\\text{ m}^3', '300\\text{ m}^3'] },
        { name: '휴지 상자', ans: '2000\\text{ cm}^3', w: ['20\\text{ cm}^3', '200\\text{ cm}^3', '2\\text{ m}^3', '20\\text{ m}^3', '200\\text{ m}^3'] },
        { name: '야구공', ans: '200\\text{ cm}^3', w: ['2\\text{ cm}^3', '20\\text{ cm}^3', '2\\text{ m}^3', '20\\text{ m}^3', '200\\text{ m}^3'] }
      ];
      const item = R.pick(items);
      const scale = R.pick([1, 1.5]);
      let ansStr = item.ans;
      let wArr = item.w.slice();
      if (scale === 1.5 && item.name === '교실') {
        ansStr = '300\\text{ m}^3';
        wArr = ['300\\text{ cm}^3', '3000\\text{ cm}^3', '3\\text{ m}^3', '30\\text{ m}^3', '3000\\text{ m}^3'];
      }
      const ch = H.choices(R, `$${ansStr}$`, wArr.map(x => `$${x}$`));
      return {
        question: `다음 중 ${item.name}의 실제 부피에 가장 가까운 것을 고르세요.`,
        figure: {
          tool: 'drawVolumeBoxE208H',
          input: {
            mode: 'listBox',
            lines: [`${item.name}의 부피`],
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${item.name}의 실제 부피에 가장 가까운 것은 $${ansStr}$이다.`
      };
    }
  });

  // 묶음 7 (4단계): 18, 19, 20
  T.push({
    id: 'w61506',
    name: '쌓기나무로 만든 직육면체의 부피 비교 (4단계)',
    pages: [18, 19, 20],
    level: 4,
    gen(R) {
      let ax = R.int(2, 5), ay = R.int(2, 4), az = R.int(2, 6);
      let bx = R.int(2, 5), by = R.int(2, 5), bz = R.int(2, 5);
      const va = ax * ay * az;
      const vb = bx * by * bz;
      if (va === vb) return this.gen(R);
      const askGreater = R.int(0, 1) === 1;
      const ansCount = askGreater ? Math.max(va, vb) : Math.min(va, vb);
      const ansLabel = (askGreater ? va > vb : va < vb) ? '가' : '나';
      const word = askGreater ? '더 큰' : '더 작은';
      return {
        question: `크기가 같은 정육면체 모양의 쌓기나무로 만든 두 직육면체 가와 나 중에서 부피가 ${word} 직육면체의 쌓기나무는 모두 몇 개인지 구하세요.`,
        figure: {
          tool: 'drawCubePrismE211H',
          input: {
            items: [
              { label: '가', nx: ax, ny: ay, nz: az, color: '나무' },
              { label: '나', nx: bx, ny: by, nz: bz, color: '나무' }
            ]
          }
        },
        answer: ansCount,
        solution: `가의 쌓기나무는 $${ax} \\times ${ay} \\times ${az} = ${va}$(개), 나의 쌓기나무는 $${bx} \\times ${by} \\times ${bz} = ${vb}$(개)이므로 부피가 ${word} 직육면체는 ${ansLabel}이고 쌓기나무는 $${ansCount}$개이다.`
      };
    }
  });

  // 묶음 8 (3단계): 21
  T.push({
    id: 'w61507',
    name: '쌓기나무로 만든 직육면체의 부피 비교 (3단계)',
    pages: [21],
    level: 3,
    gen(R) {
      let ax = R.int(2, 4), ay = R.int(2, 4), az = R.int(2, 4);
      let bx = R.int(2, 4), by = R.int(2, 4), bz = R.int(2, 4);
      const va = ax * ay * az;
      const vb = bx * by * bz;
      if (va === vb) return this.gen(R);
      const askGreater = R.int(0, 1) === 1;
      const ansCount = askGreater ? Math.max(va, vb) : Math.min(va, vb);
      const ansLabel = (askGreater ? va > vb : va < vb) ? '가' : '나';
      const word = askGreater ? '더 큰' : '더 작은';
      return {
        question: `크기가 같은 쌓기나무를 사용하여 쌓은 직육면체입니다. 부피가 ${word} 직육면체에 사용된 쌓기나무는 몇 개인지 구하세요.`,
        figure: {
          tool: 'drawCubePrismE211H',
          input: {
            items: [
              { label: '가', nx: ax, ny: ay, nz: az, color: '나무' },
              { label: '나', nx: bx, ny: by, nz: bz, color: '나무' }
            ]
          }
        },
        answer: ansCount,
        solution: `가는 $${ax} \\times ${ay} \\times ${az} = ${va}$(개), 나는 $${bx} \\times ${by} \\times ${bz} = ${vb}$(개)이므로 부피가 ${word} 직육면체는 ${ansLabel}이고 쌓기나무는 $${ansCount}$개이다.`
      };
    }
  });

  // 묶음 9 (3단계): 22
  T.push({
    id: 'w61508',
    name: '직육면체의 겉넓이 구하기 (3단계)',
    pages: [22],
    level: 3,
    gen(R) {
      const w = R.int(2, 12);
      const d = R.int(2, 12);
      const h = R.int(2, 12);
      const color = R.pick(['초록', '파랑', '노랑', '분홍']);
      const ans = (w * d + d * h + w * h) * 2;
      return {
        question: `직육면체의 겉넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
        figure: {
          tool: 'drawCuboidE208H',
          input: {
            items: [{
              w, d, h, color,
              dims: { front: `${w} cm`, right: `${d} cm`, leftHeight: `${h} cm` }
            }]
          }
        },
        answer: ans,
        solution: `한 꼭짓점에서 만나는 세 면의 넓이의 합은 $${w} \\times ${d} + ${d} \\times ${h} + ${w} \\times ${h} = ${w * d + d * h + w * h}(\\text{cm}^2)$이므로 겉넓이는 $${w * d + d * h + w * h} \\times 2 = ${ans}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 10 (4단계): 23
  T.push({
    id: 'w61509',
    name: '생활 속 직육면체 상자의 겉넓이 (4단계)',
    pages: [23],
    level: 4,
    gen(R) {
      const names = ['지후', '서연', '민준', '하은', '도윤', '지민', '수아', '시우'];
      const places = [
        { place: '장난감 가게', obj: '장난감 상자' },
        { place: '문구점', obj: '선물 상자' },
        { place: '제과점', obj: '과자 상자' },
        { place: '신발 가게', obj: '신발 상자' },
        { place: '서점', obj: '책 상자' }
      ];
      const name = R.pick(names);
      const { place, obj } = R.pick(places);
      const w = R.int(4, 15);
      const d = R.int(4, 15);
      const h = R.int(3, 12);
      const color = R.pick(['분홍', '노랑', '파랑', '초록']);
      const ans = (w * d + d * h + w * h) * 2;
      return {
        question: `${place}에 간 ${name}${H.josa(name, '은는')} 직육면체 모양의 ${obj}${H.josa(obj, '을를')} 발견했습니다. ${obj}의 겉넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
        figure: {
          tool: 'drawCuboidE208H',
          input: {
            items: [{
              w, d, h, color,
              dims: { front: `${w} cm`, right: `${d} cm`, height: `${h} cm` }
            }]
          }
        },
        answer: ans,
        solution: `(${obj}의 겉넓이) $= (${w} \\times ${d} + ${d} \\times ${h} + ${w} \\times ${h}) \\times 2 = ${ans}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 11 (3단계): 24, 25
  T.push({
    id: 'w61510',
    name: '직육면체와 정육면체의 부피 구하기 (3단계)',
    pages: [24, 25],
    level: 3,
    gen(R) {
      const isCube = R.int(1, 3) === 1;
      const color = R.pick(['파랑', '초록', '노랑', '분홍']);
      let w, d, h;
      if (isCube) {
        w = d = h = R.int(4, 15);
      } else {
        w = R.int(5, 20);
        d = R.int(4, 20);
        h = R.int(4, 18);
      }
      const ans = w * d * h;
      const shapeName = isCube ? '정육면체' : '직육면체';
      return {
        question: `${shapeName}의 부피는 몇 $\\text{cm}^3$인지 구하세요.`,
        figure: {
          tool: 'drawCuboidE208H',
          input: {
            items: [{
              w, d, h, color,
              dims: { front: `${w} cm`, right: `${d} cm`, leftHeight: `${h} cm` }
            }]
          }
        },
        answer: ans,
        solution: `(${shapeName}의 부피) $= ${w} \\times ${d} \\times ${h} = ${ans}(\\text{cm}^3)$이다.`
      };
    }
  });

  // 묶음 12 (2단계): 26
  T.push({
    id: 'w61511',
    name: '부피의 단위 변환 (2단계)',
    pages: [26],
    level: 2,
    gen(R) {
      const v1 = R.int(11, 99);
      const v2 = R.int(11, 99);
      if (v1 % 10 === 0 || v2 % 10 === 0) return this.gen(R);
      const cm1 = v1 * 100000;
      const m1 = (v1 / 10).toFixed(1);
      const m2 = (v2 / 10).toFixed(1);
      const cm2 = v2 * 100000;

      const correct = `㉠ $${m1}$, ㉡ $${cm2}$`;
      const wrongs = [
        `㉠ $${(v1 / 100).toFixed(2)}$, ㉡ $${cm2}$`,
        `㉠ $${m1}$, ㉡ $${v2 * 10000}$`,
        `㉠ $${v1}$, ㉡ $${v2 * 10000}$`,
        `㉠ $${m1}$, ㉡ $${v2 * 1000000}$`,
        `㉠ $${(v1 / 100).toFixed(2)}$, ㉡ $${v2 * 1000000}$`,
        `㉠ $${v1}$, ㉡ $${cm2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) $${cm1}\\text{ cm}^3 = $ ㉠ $\\text{m}^3$\n(2) $${m2}\\text{ m}^3 = $ ㉡ $\\text{cm}^3$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1000000\\text{ cm}^3 = 1\\text{ m}^3$이므로 $${cm1}\\text{ cm}^3 = ${m1}\\text{ m}^3$이고, $${m2}\\text{ m}^3 = ${cm2}\\text{ cm}^3$이다.`
      };
    }
  });

  // 묶음 14 (3단계): 28, 29
  T.push({
    id: 'w61512',
    name: '정육면체의 부피와 겉넓이 각각 구하기',
    pages: [28, 29],
    level: 3,
    gen(R) {
      const a = R.int(3, 16);
      const color = R.pick(['파랑', '초록', '노랑', '분홍']);
      const vol = a * a * a;
      const surf = a * a * 6;
      const orderVolFirst = R.int(0, 1) === 1;
      let qText, correct, wrongs;
      if (orderVolFirst) {
        qText = `정육면체의 부피와 겉넓이를 각각 구할 때, ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n부피: ㉠ $\\text{cm}^3$, 겉넓이: ㉡ $\\text{cm}^2$`;
        correct = `㉠ $${vol}$, ㉡ $${surf}$`;
        wrongs = [
          `㉠ $${surf}$, ㉡ $${vol}$`,
          `㉠ $${vol}$, ㉡ $${a * a * 4}$`,
          `㉠ $${a * a}$, ㉡ $${surf}$`,
          `㉠ $${a * 12}$, ㉡ $${surf}$`,
          `㉠ $${vol}$, ㉡ $${a * 12}$`,
          `㉠ $${a * a * 4}$, ㉡ $${a * a * 6}$`
        ];
      } else {
        qText = `정육면체의 겉넓이와 부피를 각각 구할 때, ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n겉넓이: ㉠ $\\text{cm}^2$, 부피: ㉡ $\\text{cm}^3$`;
        correct = `㉠ $${surf}$, ㉡ $${vol}$`;
        wrongs = [
          `㉠ $${vol}$, ㉡ $${surf}$`,
          `㉠ $${a * a * 4}$, ㉡ $${vol}$`,
          `㉠ $${surf}$, ㉡ $${a * a}$`,
          `㉠ $${surf}$, ㉡ $${a * 12}$`,
          `㉠ $${a * 12}$, ㉡ $${vol}$`,
          `㉠ $${a * a * 6}$, ㉡ $${a * a * 4}$`
        ];
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: qText,
        figure: {
          tool: 'drawCuboidE208H',
          input: {
            items: [{
              w: a, d: a, h: a, color,
              dims: { front: `${a} cm`, right: `${a} cm`, height: `${a} cm` }
            }]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `(정육면체의 부피) $= ${a} \\times ${a} \\times ${a} = ${vol}(\\text{cm}^3)$, (정육면체의 겉넓이) $= ${a} \\times ${a} \\times 6 = ${surf}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 15 (4단계): 30
  T.push({
    id: 'w61513',
    name: '정육면체와 직육면체의 겉넓이의 합 (그림)',
    pages: [30],
    level: 4,
    gen(R) {
      const a = R.int(3, 12);
      const w = R.int(3, 10);
      const d = R.int(3, 10);
      const h = R.int(4, 12);
      if (w === a && d === a && h === a) return this.gen(R);
      const s1 = a * a * 6;
      const s2 = (w * d + d * h + w * h) * 2;
      const ans = s1 + s2;
      const c1 = R.pick(['분홍', '노랑', '초록', '파랑']);
      const c2 = R.pick(['초록', '파랑', '노랑', '분홍']);
      return {
        question: `정육면체의 겉넓이와 직육면체의 겉넓이를 더하면 몇 $\\text{cm}^2$인지 구하세요.`,
        figure: {
          tool: 'drawCuboidE208H',
          input: {
            items: [
              { w: a, d: a, h: a, color: c1, dims: { front: `${a} cm`, right: `${a} cm`, leftHeight: `${a} cm` } },
              { w, d, h, color: c2, dims: { front: `${w} cm`, right: `${d} cm`, height: `${h} cm` } }
            ]
          }
        },
        answer: ans,
        solution: `정육면체의 겉넓이는 $${a} \\times ${a} \\times 6 = ${s1}(\\text{cm}^2)$이고, 직육면체의 겉넓이는 $(${w} \\times ${d} + ${d} \\times ${h} + ${w} \\times ${h}) \\times 2 = ${s2}(\\text{cm}^2)$이므로 합은 $${s1} + ${s2} = ${ans}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 16 (3단계): 31
  T.push({
    id: 'w61514',
    name: '두 정육면체의 겉넓이의 합',
    pages: [31],
    level: 3,
    gen(R) {
      const a = R.int(8, 20);
      const b = R.int(2, 12);
      if (a === b) return this.gen(R);
      const s1 = a * a * 6;
      const s2 = b * b * 6;
      const ans = s1 + s2;
      return {
        question: `한 모서리가 $${a}\\text{ cm}$인 정육면체의 겉넓이와 한 모서리가 $${b}\\text{ cm}$인 정육면체의 겉넓이의 합은 몇 $\\text{cm}^2$인지 구하세요.`,
        answer: ans,
        solution: `두 정육면체의 겉넓이는 각각 $${a} \\times ${a} \\times 6 = ${s1}(\\text{cm}^2)$, $${b} \\times ${b} \\times 6 = ${s2}(\\text{cm}^2)$이므로 합은 $${s1} + ${s2} = ${ans}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 17 (2단계): 32
  T.push({
    id: 'w61515',
    name: '알맞은 부피의 단위 고르기 (2단계)',
    pages: [32],
    level: 2,
    gen(R) {
      const smalls = ['피자 상자', '필통', '지우개', '사전', '휴지 상자', '우유갑', '야구공', '벽돌'];
      const larges = ['방', '교실', '버스', '수영장', '컨테이너', '체육관', '거실', '기차 칸'];
      const s = R.pick(smalls);
      const l = R.pick(larges);
      const swap = R.int(0, 1) === 1;
      const ga = swap ? l : s;
      const na = swap ? s : l;
      const ansCm = swap ? '나' : '가';
      const ansM = swap ? '가' : '나';

      const correct = `$\\text{cm}^3$: ${ansCm}, $\\text{m}^3$: ${ansM}`;
      const wrongs = [
        `$\\text{cm}^3$: ${ansM}, $\\text{m}^3$: ${ansCm}`,
        `$\\text{cm}^3$: 가, 나, $\\text{m}^3$: 없음`,
        `$\\text{cm}^3$: 없음, $\\text{m}^3$: 가, 나`,
        `$\\text{cm}^3$: 가, $\\text{m}^3$: 가`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `부피를 나타내는 데 $\\text{cm}^3$나 $\\text{m}^3$ 중 알맞은 부피의 단위를 정하여 기호를 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawVolumeBoxE208H',
          input: {
            mode: 'listBox',
            lines: [`가. ${ga}          나. ${na}`],
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${s}의 부피는 $\\text{cm}^3$, ${l}의 부피는 $\\text{m}^3$ 단위로 나타내는 것이 알맞다.`
      };
    }
  });

  // 묶음 18 (3단계): 33
  T.push({
    id: 'w61516',
    name: '물건에 알맞은 부피의 단위 고르기 (3단계)',
    pages: [33],
    level: 3,
    gen(R) {
      const smalls = ['과자 상자', '휴지 상자', '필통', '지우개', '소설책', '도시락통', '야구공', '사과'];
      const larges = ['냉장고', '옷장', '교실', '버스', '컨테이너', '수영장', '방', '트럭 짐칸'];
      const targetIsCm = R.int(0, 1) === 1;
      let ansItem, wrongItems;
      if (targetIsCm) {
        ansItem = R.pick(smalls);
        wrongItems = R.sample(larges, 4);
      } else {
        ansItem = R.pick(larges);
        wrongItems = R.sample(smalls, 4);
      }
      const unitStr = targetIsCm ? '\\text{cm}^3' : '\\text{m}^3';
      const ch = H.choices(R, ansItem, wrongItems);
      return {
        question: `다음 물건의 부피를 나타내는 데 $\\text{cm}^3$나 $\\text{m}^3$ 중 알맞은 부피의 단위가 $${unitStr}$인 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${ansItem}의 부피를 나타내는 데에는 $${unitStr}$ 단위가 알맞다.`
      };
    }
  });

  // 묶음 19 (2단계): 34
  T.push({
    id: 'w61517',
    name: '직육면체와 정육면체의 부피 구하기 (m³ 단위, 2단계)',
    pages: [34],
    level: 2,
    gen(R) {
      const isCube = R.int(1, 3) === 1;
      const color = R.pick(['파랑', '초록', '노랑', '분홍']);
      let w, d, h;
      if (isCube) {
        w = d = h = R.int(2, 10);
      } else {
        w = R.int(2, 10);
        d = R.int(2, 10);
        h = R.int(2, 10);
      }
      const ans = w * d * h;
      return {
        question: `직육면체의 부피는 몇 $\\text{m}^3$인지 구하세요.`,
        figure: {
          tool: 'drawCuboidE208H',
          input: {
            items: [{
              w, d, h, color,
              dims: { front: `${w} m`, right: `${d} m`, height: `${h} m` }
            }]
          }
        },
        answer: ans,
        solution: `(직육면체의 부피) $= ${w} \\times ${d} \\times ${h} = ${ans}(\\text{m}^3)$이다.`
      };
    }
  });

  // 묶음 20 (3단계): 35, 36
  T.push({
    id: 'w61518',
    name: '부피가 같은 것 찾기 (m³와 cm³)',
    pages: [35, 36],
    level: 3,
    gen(R) {
      const base = R.int(2, 49);
      if (base % 10 === 0) return this.gen(R);
      const scale = R.pick([0.01, 0.1, 1, 10]);
      const mVal = Number((base * scale).toFixed(2));
      const cmVal = Math.round(mVal * 1000000);

      const correct = `$${mVal}\\text{ m}^3$ - $${cmVal}\\text{ cm}^3$`;
      const wrongs = [
        `$${mVal}\\text{ m}^3$ - $${cmVal * 10}\\text{ cm}^3$`,
        `$${mVal}\\text{ m}^3$ - $${Math.round(cmVal / 10)}\\text{ cm}^3$`,
        `$${Number((mVal * 10).toFixed(2))}\\text{ m}^3$ - $${cmVal}\\text{ cm}^3$`,
        `$${Number((mVal / 10).toFixed(3))}\\text{ m}^3$ - $${cmVal}\\text{ cm}^3$`,
        `$${mVal}\\text{ m}^3$ - $${Math.round(cmVal / 100)}\\text{ cm}^3$`
      ];
      const uniqueWrongs = [...new Set(wrongs)].filter(value => value !== correct);
      let offset = 1;
      while (uniqueWrongs.length < 5) {
        const candidate = `$${Number((mVal + offset / 100).toFixed(2))}\\text{ m}^3$ - $${cmVal}\\text{ cm}^3$`;
        if (candidate !== correct && !uniqueWrongs.includes(candidate)) uniqueWrongs.push(candidate);
        offset++;
      }
      const ch = H.choices(R, correct, uniqueWrongs);
      return {
        question: `다음 중 부피가 같은 것끼리 바르게 짝 지은 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1\\text{ m}^3 = 1000000\\text{ cm}^3$이므로 $${mVal}\\text{ m}^3 = ${cmVal}\\text{ cm}^3$이다.`
      };
    }
  });

  // 묶음 21 (4단계): 37, 38
  T.push({
    id: 'w61519',
    name: '전개도를 보고 직육면체의 겉넓이 구하기',
    pages: [37, 38],
    level: 4,
    gen(R) {
      const color = R.pick(['분홍', '초록', '파랑', '노랑']);
      const mode = R.int(1, 2);
      const w = R.int(4, 9);
      const d = R.int(3, 7);
      const h = R.int(4, 10);
      const ans = (w * d + d * h + w * h) * 2;
      let rects, dims;
      if (mode === 1) {
        rects = [
          { x: d, y: 0, w: w, h: d },
          { x: 0, y: d, w: d, h: h },
          { x: d, y: d, w: w, h: h },
          { x: d + w, y: d, w: d, h: h },
          { x: 2 * d + w, y: d, w: w, h: h },
          { x: d, y: d + h, w: w, h: d }
        ];
        dims = [
          { x1: d, y1: 0, x2: d + w, y2: 0, label: `${w} cm`, side: 'top' },
          { x1: d + w, y1: 0, x2: d + w, y2: d, label: `${d} cm`, side: 'right' },
          { x1: 0, y1: d, x2: 0, y2: d + h, label: `${h} cm`, side: 'left' }
        ];
      } else {
        rects = [
          { x: d, y: 0, w: w, h: d },
          { x: 0, y: d, w: d, h: h },
          { x: d, y: d, w: w, h: h },
          { x: d + w, y: d, w: d, h: h },
          { x: 2 * d + w, y: d, w: w, h: h },
          { x: 2 * d + w, y: d + h, w: w, h: d }
        ];
        dims = [
          { x1: d + w, y1: 0, x2: d + w, y2: d, label: `${d} cm`, side: 'right' },
          { x1: 2 * d + w, y1: d, x2: 2 * d + 2 * w, y2: d, label: `${w} cm`, side: 'top' },
          { x1: 2 * d + 2 * w, y1: d, x2: 2 * d + 2 * w, y2: d + h, label: `${h} cm`, side: 'right' }
        ];
      }
      return {
        question: `직육면체의 전개도를 보고 겉넓이는 몇 $\\text{cm}^2$인지 구하세요.`,
        figure: {
          tool: 'drawNetE208H',
          input: { rects, color, dims }
        },
        answer: ans,
        solution: `전개도를 접었을 때 가로가 $${w}\\text{ cm}$, 세로가 $${d}\\text{ cm}$, 높이가 $${h}\\text{ cm}$인 직육면체가 되므로 겉넓이는 $(${w} \\times ${d} + ${d} \\times ${h} + ${w} \\times ${h}) \\times 2 = ${ans}(\\text{cm}^2)$이다.`
      };
    }
  });

  return {
    unit: 'w615',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w615',e)}}
