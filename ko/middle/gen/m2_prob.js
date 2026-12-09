(()=>{})();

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

  const S_POLY = [
    ['정사면체', 4], ['정육면체', 6], ['정팔면체', 8], ['정십이면체', 12], ['정이십면체', 20]
  ];
  const S_ROUTE = [
    ['예진이네 집', '삼촌 댁', '버스', '지하철'], ['경수네 집', '학교', '전철', '버스'], ['채린이네 집', 'A대학', '버스', '지하철'],
    ['A도시', 'B도시', 'KTX', '새마을호'], ['A지점', 'B지점', '버스', '도보'], ['민수네 집', '도서관', '시내버스', '마을버스'],
    ['서울', '부산', '고속버스', '기차'], ['학교', '박물관', '지하철', '셔틀버스'], ['집', '체육관', '자전거', '버스'],
    ['터미널', '유원지', '직행버스', '일반버스'], ['기차역', '미술관', '택시', '전철'], ['A마을', 'B마을', '시외버스', '기차'],
    ['집', '할머니 댁', '고속열차', '고속버스'], ['도청', '시청', '지하철', '급행버스'], ['본관', '별관', '연결통로', '산책로'],
    ['수영장', '문화센터', '마을버스', '도보'], ['공원', '식물원', '모노레일', '산책길'], ['입구', '전망대', '케이블카', '등산로'],
    ['선착장', '섬', '여객선', '쾌속선'], ['공항', '도심', '공항철도', '리무진버스'], ['기숙사', '강의동', '셔틀버스', '자전거'],
    ['야영장', '계곡', '오솔길', '나무다리'], ['연구실', '도서관', '구름다리', '지하통로'], ['캠프장', '정상', '서쪽 등산로', '동쪽 등산로'],
    ['복지관', '보건소', '순환버스', '전철'], ['과학관', '천문대', '셔틀열차', '도보'], ['체육관', '운동장', '중앙계단', '비탈길'],
    ['박람회장', '주차장', '셔틀버스', '무빙워크'], ['수목원', '호수공원', '자전거길', '산책길'], ['마을회관', '읍내', '군내버스', '택시']
  ];
  ;
  const S_PAIR_ITEMS = [
    ['책상', '의자', '종류', '책상과 의자를 한 개씩 짝 지어'], ['상의', '하의', '벌', '상의와 하의를 한 벌씩 짝 지어'],
    ['햄버거', '음료수', '종류', '햄버거와 음료수를 한 가지씩 골라'], ['김밥', '라면', '종류', '김밥과 라면을 한 가지씩 골라'],
    ['샌드위치', '주스', '종류', '샌드위치와 주스를 한 가지씩 골라'], ['케이크', '홍차', '종류', '케이크와 홍차를 한 가지씩 골라'],
    ['공책', '볼펜', '종류', '공책과 볼펜을 한 개씩 골라'], ['필통', '샤프', '종류', '필통과 샤프를 한 개씩 골라'],
    ['모자', '티셔츠', '종류', '모자와 티셔츠를 한 개씩 골라'], ['바지', '운동화', '종류', '바지와 운동화를 한 개씩 골라'],
    ['안경테', '안경집', '종류', '안경테와 안경집을 한 개씩 골라'], ['스마트폰 케이스', '키링', '종류', '케이스와 키링을 한 개씩 골라'],
    ['꽃병', '꽃다발', '종류', '꽃병과 꽃다발을 한 개씩 골라'], ['액자', '엽서', '종류', '액자와 엽서를 한 개씩 골라'],
    ['선물 상자', '리본', '종류', '선물 상자와 리본을 한 개씩 골라'], ['도자기 컵', '컵받침', '종류', '컵과 컵받침을 한 개씩 골라'],
    ['쿠션', '담요', '종류', '쿠션과 담요를 한 개씩 골라'], ['키보드', '마우스', '종류', '키보드와 마우스를 한 개씩 골라'],
    ['텐트', '침낭', '종류', '텐트와 침낭을 한 개씩 골라'], ['자전거', '헬멧', '종류', '자전거와 헬멧을 한 개씩 골라'],
    ['테니스 라켓', '테니스공', '종류', '라켓과 공을 한 개씩 골라'], ['배드민턴 라켓', '셔틀콕', '종류', '라켓과 셔틀콕을 한 개씩 골라'],
    ['스케치북', '크레파스', '종류', '스케치북과 크레파스를 한 개씩 골라'], ['수첩', '만년필', '종류', '수첩과 만년필을 한 개씩 골라'],
    ['밥', '국', '종류', '밥과 국을 한 가지씩 골라'], ['파스타', '샐러드', '종류', '파스타와 샐러드를 한 가지씩 골라'],
    ['피자', '탄산음료', '종류', '피자와 탄산음료를 한 가지씩 골라'], ['빵', '우유', '종류', '빵과 우유를 한 가지씩 골라'],
    ['떡', '식혜', '종류', '떡과 식혜를 한 가지씩 골라'], ['과일', '요거트', '종류', '과일과 요거트를 한 가지씩 골라']
  ];
  const S_NAMES = ['민수', '보영', '민하', '서윤', '성진', '인아', '예진', '경수', '채린', '태지', '소영', '지훈', '현우', '수빈', '도윤', '하은', '준서', '지유', '시우', '서연', '유진', '승현', '다은', '주원', '예은', '건우', '지원', '선우', '윤서', '우진'];
  const S_PLACES3 = [
    ['집', '서점', '학교'], ['학교', '집', '도서관'], ['집', '우체국', '은행'], ['역', '시청', '박물관'],
    ['집', '문구점', '독서실'], ['터미널', '휴게소', '유원지'], ['학교', '분식집', '학원'], ['집', '편의점', '체육관'],
    ['공원', '식물원', '전망대'], ['입구', '전시관', '체험관'], ['기숙사', '식당', '강의실'], ['집', '약국', '할머니 댁'],
    ['마을', '장터', '읍내'], ['선착장', '등대', '해수욕장'], ['주차장', '매표소', '공연장'], ['야영장', '약수터', '정상'],
    ['도서관', '서점', '카페'], ['집', '세탁소', '마트'], ['학교', '과학관', '천문대'], ['집', '빵집', '친구 집'],
    ['운동장', '강당', '교실'], ['본관', '도서실', '음악실'], ['시청', '도청', '법원'], ['공항', '호텔', '전시장'],
    ['기차역', '버스터미널', '항구'], ['집', '주민센터', '보건소'], ['박물관', '미술관', '기념관'], ['집', '꽃집', '병문안 장소'],
    ['수목원', '호수', '휴양림'], ['베이스캠프', '대피소', '산봉우리']
  ];
  const S_LINEUP = [
    ['학생', '명', '일렬로 세우는'], ['이어달리기 주자', '명', '달리는 순서를 정하는'], ['발표자', '명', '발표 순서를 정하는'],
    ['전시관', '개', '관람하는 순서를 정하는'], ['청소 당번', '명', '청소 구역 순서를 정하는'], ['가수', '팀', '공연 순서를 정하는'],
    ['동아리', '팀', '무대 발표 순서를 정하는'], ['면접자', '명', '면접 순서를 정하는'], ['선수', '명', '출전 순서를 정하는'],
    ['여행지', '곳', '방문하는 순서를 정하는'], ['화분', '개', '창가에 한 줄로 진열하는'], ['소설책', '권', '책꽂이에 일렬로 꽂는'],
    ['인형', '개', '선반에 한 줄로 나열하는'], ['사진', '장', '게시판에 한 줄로 붙이는'], ['깃발', '개', '일렬로 꽂는'],
    ['트로피', '개', '진열장에 일렬로 놓는'], ['과목', '과목', '공부할 순서를 정하는'], ['영화', '편', '상영 순서를 정하는'],
    ['노래', '곡', '재생 순서를 정하는'], ['요리', '가지', '만드는 순서를 정하는'], ['버스 정류장', '곳', '점검 순서를 정하는'],
    ['실험 조', '조', '실험 발표 순서를 정하는'], ['피아노 연주자', '명', '연주 순서를 정하는'], ['합창단원', '명', '앞줄에 한 줄로 세우는'],
    ['체험 부스', '곳', '체험할 순서를 정하는'], ['미술 작품', '점', '복도에 일렬로 걸어 두는'], ['상자', '개', '한 줄로 쌓는'],
    ['의자', '개', '한 줄로 배치하는'], ['단어 카드', '장', '일렬로 배열하는'], ['기차 모형', '개', '한 줄로 연결하는']
  ];


  T.push({
    id: 'm2proba101',
    gen(R) {
      const mode = R.int(1, 4);
      if (mode === 1) {
        const [polyName, n] = R.pick(S_POLY);
        const condType = R.int(0, 3);
        let condText, ans, list;
        if (condType === 0) {
          condText = '일어날 수 있는 모든 경우의 수를 구하세요.';
          ans = n;
          list = Array.from({ length: n }, (_, i) => i + 1);
        } else if (condType === 1) {
          const k = R.int(2, Math.min(5, Math.floor(n / 2)));
          condText = `${H.m(k, '의')} 배수가 나오는 경우의 수를 구하세요.`;
          list = [];
          for (let i = 1; i <= n; i++) if (i % k === 0) list.push(i);
          ans = list.length;
        } else if (condType === 2) {
          const isOdd = R.int(0, 1);
          condText = `${isOdd ? '홀수' : '짝수'}가 나오는 경우의 수를 구하세요.`;
          list = [];
          for (let i = 1; i <= n; i++) if (i % 2 === isOdd) list.push(i);
          ans = list.length;
        } else {
          const cut = R.int(2, n - 1);
          condText = `${cut} 이상인 수가 나오는 경우의 수를 구하세요.`;
          list = [];
          for (let i = cut; i <= n; i++) list.push(i);
          ans = list.length;
        }
        return {
          scene: polyName,
          question: `각 면에 $1$부터 ${H.m(n, '')}까지의 자연수가 각각 하나씩 적혀 있는 ${polyName} 한 개를 던져 바닥에 닿은 면에 적힌 수를 기록할 때, ${condText}`,
          answer: ans,
          solution: `나올 수 있는 수는 $${list.join(', ')}$이므로 구하는 경우의 수는 $${ans}$이다.`
        };
      }
      if (mode === 2) {
        const n = R.int(10, 25);
        const sub = R.int(0, 2);
        const container = R.pick(['상자', '주머니', '바구니', '통']);
        const item = R.pick(['공', '구슬', '카드', '제비']);
        const unit = item === '카드' ? '장' : '개';
        let cond, list = [];
        if (sub === 0) {
          const cut = R.int(Math.floor(n / 2), n - 2);
          cond = `$${cut}$ 이상의 수가 적힌 ${item}${H.josa(item, '이가')}`;
          for (let i = cut; i <= n; i++) list.push(i);
        } else if (sub === 1) {
          const cut = R.int(3, Math.floor(n / 2) + 2);
          cond = `$${cut}$ 이하의 수가 적힌 ${item}${H.josa(item, '이가')}`;
          for (let i = 1; i <= cut; i++) list.push(i);
        } else {
          const k = R.int(3, 6);
          cond = `${H.m(k, '의')} 배수가 적힌 ${item}${H.josa(item, '이가')}`;
          for (let i = 1; i <= n; i++) if (i % k === 0) list.push(i);
        }
        const ans = list.length;
        return {
          scene: container + '_' + item,
          question: `$1$부터 ${H.m(n, '')}까지의 자연수가 각각 적힌 $${n}$${unit}의 ${item}${H.josa(item, '이가')} 들어 있는 ${container}${H.josa(container, '이가')} 있습니다. 이 ${container}에서 한 ${unit}의 ${item}${H.josa(item, '을를')} 꺼낼 때, ${cond} 나오는 경우의 수를 구하세요.`,
          answer: ans,
          solution: `조건을 만족하는 수는 $${list.join(', ')}$이므로 경우의 수는 $${ans}$이다.`
        };
      }
      if (mode === 3) {
        const faces = R.pick([6, 8, 12, 20]);
        const target = R.pick([4, 6, 8, 9, 10, 12, 15, 16, 18, 20].filter(x => x <= faces));
        const divs = H.divisors(target).filter(x => x <= faces);
        const ans = divs.length;
        const diceName = faces === 6 ? '한 개의 주사위' : `$1$부터 $${faces}$까지의 자연수가 적힌 정${faces === 8 ? '팔' : faces === 12 ? '십이' : '이십'}면체 주사위 한 개`;
        return {
          scene: '약수의눈_' + faces,
          question: `${diceName}를 던질 때, 다음 사건이 일어나는 경우의 수를 구하세요.\n$${target}$의 약수의 눈이 나온다.`,
          answer: ans,
          solution: `$${target}$의 약수의 눈은 $${divs.join(', ')}$이므로 구하는 경우의 수는 $${ans}$이다.`
        };
      }
      const [p1, p2, t1, t2] = R.pick(S_ROUTE);
      const a = R.int(2, 6), b = R.int(2, 6);
      const pickFirst = R.int(0, 1) === 0;
      const chosen = pickFirst ? t1 : t2;
      const ans = pickFirst ? a : b;
      return {
        scene: p1 + '_' + p2,
        question: `${p1}에서 ${p2}까지 가는 ${t1} 노선은 $${a}$가지, ${t2} 노선은 $${b}$가지가 있습니다. ${chosen}${H.josa(chosen, '을를')} 이용하여 ${p2}에 가는 방법의 수를 구하세요.`,
        answer: ans,
        solution: `${chosen} 노선이 $${ans}$가지이므로 구하는 방법의 수는 $${ans}$이다.`
      };
    }
  });


  ;


  T.push({
    id: 'm2proba103',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const n = R.int(10, 25);
        const pairs = [[3, 4], [3, 5], [3, 7], [4, 5], [4, 7], [5, 6], [5, 7], [6, 7], [4, 9], [5, 8]];
        let [a, b] = R.pick(pairs);
        while (a * b <= n) [a, b] = R.pick(pairs);
        const listA = [], listB = [];
        for (let i = 1; i <= n; i++) {
          if (i % a === 0) listA.push(i);
          if (i % b === 0) listB.push(i);
        }
        const ans = listA.length + listB.length;
        return {
          scene: `카드배수합_${n}_${a}_${b}`,
          question: `$1$부터 ${H.m(n, '')}까지의 자연수가 각각 적힌 $${n}$장의 카드 중에서 한 장의 카드를 뽑을 때, ${H.m(a, '의')} 배수 또는 ${H.m(b, '의')} 배수가 적힌 카드를 뽑는 경우의 수를 구하세요.`,
          answer: ans,
          solution: `$${a}$의 배수는 $${listA.join(', ')}$의 $${listA.length}$가지이고, $${b}$의 배수는 $${listB.join(', ')}$의 $${listB.length}$가지이다. 두 사건은 동시에 일어나지 않으므로 구하는 경우의 수는 $${listA.length} + ${listB.length} = ${ans}$이다.`
        };
      }
      if (mode === 2) {
        const faces = R.pick([6, 8, 12, 20]);
        const a = R.int(2, Math.floor(faces / 2));
        const b = R.int(a, faces - 1);
        const c1 = a - 1, c2 = faces - b;
        const ans = c1 + c2;
        const diceText = faces === 6 ? '한 개의 주사위' : `$1$부터 $${faces}$까지의 자연수가 적힌 정${faces === 8 ? '팔' : faces === 12 ? '십이' : '이십'}면체 주사위 한 개`;
        const cond = a === b ? `$${a}$보다 작거나 $${a}$보다 큰 눈이` : `$${a}$보다 작거나 $${b}$보다 큰 눈이`;
        return {
          scene: `주사위합_${faces}_${a}_${b}`,
          question: `${diceText}를 던질 때, ${cond} 나오는 경우의 수를 구하세요.`,
          answer: ans,
          solution: `$${a}$보다 작은 눈은 $${c1}$가지이고, $${b}$보다 큰 눈은 $${c2}$가지이므로 구하는 경우의 수는 $${c1} + ${c2} = ${ans}$이다.`
        };
      }
      const sub = R.int(0, 1);
      if (sub === 0) {
        const cut = R.int(9, 11);
        const counts = [];
        let ans = 0;
        for (let s = cut; s <= 12; s++) {
          let c = 0;
          for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j === s) c++;
          counts.push(`합이 $${s}$인 경우 $${c}$가지`);
          ans += c;
        }
        return {
          scene: '두주사위합이상_' + cut,
          question: `$A$, $B$ 두 개의 주사위를 동시에 던질 때, 두 눈의 수의 합이 $${cut}$ 이상인 경우의 수를 구하세요.`,
          answer: ans,
          solution: `${counts.join(', ')}이므로 구하는 경우의 수는 $${ans}$이다.`
        };
      } else {
        const cut = R.int(3, 5);
        const counts = [];
        let ans = 0;
        for (let s = 2; s <= cut; s++) {
          let c = 0;
          for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j === s) c++;
          counts.push(`합이 $${s}$인 경우 $${c}$가지`);
          ans += c;
        }
        return {
          scene: '두주사위합이하_' + cut,
          question: `서로 다른 두 개의 주사위를 동시에 던질 때, 두 눈의 수의 합이 $${cut}$ 이하인 경우의 수를 구하세요.`,
          answer: ans,
          solution: `${counts.join(', ')}이므로 구하는 경우의 수는 $${ans}$이다.`
        };
      }
    }
  });


  ;


  ;


  T.push({
    id: 'm2proba106',
    gen(R) {
      const mode = R.int(1, 5);
      if (mode === 1) {
        const [p1, p2, p3] = R.pick(S_PLACES3);
        const a = R.int(2, 6), b = R.int(2, 6);
        const ans = a * b;
        const useFig = R.int(0, 1) === 0;
        let figure;
        if (useFig) {
          const edges = [];
          for (let i = 0; i < a; i++) edges.push({ from: 'A', to: 'B', bulge: ((i - (a - 1) / 2) * 0.16) });
          for (let j = 0; j < b; j++) edges.push({ from: 'B', to: 'C', bulge: ((j - (b - 1) / 2) * 0.16) });
          figure = {
            tool: 'drawCombFigureS13',
            input: {
              kind: 'routeGraph',
              nodes: [
                { id: 'A', x: 0, y: 0.5, label: p1, dx: -16, dy: -12 },
                { id: 'B', x: 0.5, y: 0.5, label: p2, dx: 0, dy: -18 },
                { id: 'C', x: 1, y: 0.5, label: p3, dx: 16, dy: -12 }
              ],
              edges
            }
          };
        }
        return {
          scene: `경유_${p1}_${p2}_${p3}`,
          question: `${useFig ? '다음 그림과 같이 ' : ''}${p1}에서 ${p2}까지 가는 길이 $${a}$가지이고, ${p2}에서 ${p3}까지 가는 길이 $${b}$가지일 때, ${p1}에서 ${p2}${H.josa(p2, '을를')} 거쳐 ${p3}까지 가는 경우의 수를 구하세요.`,
          ...(figure ? { figure } : {}),
          answer: ans,
          solution: `${p1}에서 ${p2}까지 가는 경우가 $${a}$가지, 그 각각에 대하여 ${p2}에서 ${p3}까지 가는 경우가 $${b}$가지이므로 구하는 경우의 수는 $${a} \\times ${b} = ${ans}$이다.`
        };
      }
      if (mode === 2) {
        const sub = R.int(0, 1);
        const [p1, p2, t1, t2] = R.pick(S_ROUTE);
        const a = R.int(2, 7), b = R.int(2, 7);
        if (sub === 0) {
          const ans = a * b;
          return {
            scene: `왕복_${p1}_${p2}`,
            question: `${p1}과 ${p2} 사이를 오가는 교통편으로 ${t1} 노선은 $${a}$가지, ${t2} 노선은 $${b}$가지가 있다고 할 때, 갈 때는 ${t1}${H.josa(t1, '을를')} 이용하고 올 때는 ${t2}${H.josa(t2, '을를')} 이용하여 왕복하는 경우의 수를 구하세요.`,
            answer: ans,
            solution: `갈 때 $${a}$가지, 올 때 $${b}$가지이므로 구하는 경우의 수는 $${a} \\times ${b} = ${ans}$이다.`
          };
        } else {
          const p3 = '목적지';
          const c = R.int(2, 6), d = R.int(2, 6);
          const ans = a * d;
          return {
            scene: `선택이동_${p1}_${p2}`,
            question: `${p1}에서 ${p2}까지 가는 ${t1} 노선은 $${a}$가지, ${t2} 노선은 $${b}$가지가 있고, ${p2}에서 ${p3}까지 가는 ${t1} 노선은 $${c}$가지, ${t2} 노선은 $${d}$가지가 있습니다. ${p1}에서 ${p2}까지는 ${t1}${H.josa(t1, '을를')} 이용하고, ${p2}에서 ${p3}까지는 ${t2}${H.josa(t2, '을를')} 이용하여 가는 방법의 수를 구하세요.`,
            answer: ans,
            solution: `${p1}에서 ${p2}까지 ${t1}로 가는 경우가 $${a}$가지이고, ${p2}에서 ${p3}까지 ${t2}로 가는 경우가 $${d}$가지이므로 구하는 방법의 수는 $${a} \\times ${d} = ${ans}$이다.`
          };
        }
      }
      if (mode === 3) {
        const sub = R.int(0, 1);
        if (sub === 0) {
          const C_ALL = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
          const V_ALL = ['ㅏ', 'ㅑ', 'ㅓ', 'ㅕ', 'ㅗ', 'ㅛ', 'ㅜ', 'ㅠ', 'ㅡ', 'ㅣ', 'ㅐ', 'ㅔ'];
          const a = R.int(3, 7), b = R.int(3, 7);
          const cs = R.sample(C_ALL, a), vs = R.sample(V_ALL, b);
          const ans = a * b;
          return {
            scene: `자음모음_${a}_${b}`,
            question: `${cs.join(', ')}의 $${a}$개의 자음 카드와 ${vs.join(', ')}의 $${b}$개의 모음 카드가 있습니다. 자음 $1$개와 모음 $1$개를 짝 지어 만들 수 있는 글자는 모두 몇 가지인지 구하세요.`,
            answer: ans,
            solution: `자음 $1$개를 고르는 경우가 $${a}$가지, 모음 $1$개를 고르는 경우가 $${b}$가지이므로 만들 수 있는 글자는 $${a} \\times ${b} = ${ans}$(가지)이다.`
          };
        } else {
          const [i1, i2, unit, action] = R.pick(S_PAIR_ITEMS);
          const a = R.int(3, 9), b = R.int(3, 9);
          const ans = a * b;
          return {
            scene: `짝짓기_${i1}_${i2}`,
            question: `가게에 $${a}$${unit}의 ${i1}${H.josa(i1, '과와')} $${b}$${unit}의 ${i2}${H.josa(i2, '이가')} 있습니다. ${action} 세트로 구성할 때, 만들 수 있는 모든 방법의 수를 구하세요.`,
            answer: ans,
            solution: `${i1}${H.josa(i1, '을를')} 고르는 경우가 $${a}$가지, ${i2}${H.josa(i2, '을를')} 고르는 경우가 $${b}$가지이므로 구하는 방법의 수는 $${a} \\times ${b} = ${ans}$이다.`
          };
        }
      }
      if (mode === 4) {
        const k = R.int(2, 4);
        const names = R.sample(S_NAMES, k);
        const ans = Math.pow(3, k);
        const multStr = Array(k).fill(3).join(' \\times ');
        const nameText = names.slice(0, -1).join(', ') + H.josa(names[names.length - 2], '과와') + ' ' + names[names.length - 1] + H.josa(names[names.length - 1], '이가');
        return {
          scene: `가위바위보_${k}명`,
          question: `${nameText} 가위바위보를 한 번 할 때, 일어나는 모든 경우의 수를 구하세요.`,
          answer: ans,
          solution: `$${k}$명이 각각 가위, 바위, 보의 $3$가지씩을 낼 수 있으므로 모든 경우의 수는 $${multStr} = ${ans}$이다.`
        };
      }
      const n = R.int(3, 6);
      const includeAllOff = R.int(0, 1) === 1;
      const ans = includeAllOff ? Math.pow(2, n) : Math.pow(2, n) - 1;
      const multStr = Array(n).fill(2).join(' \\times ');
      const colors = ['빨강', '파랑', '노랑', '초록', '보라', '주황'].slice(0, n);
      const cond = includeAllOff ? '(단, 전구가 모두 꺼진 경우도 신호로 생각한다.)' : '(단, 전구가 모두 꺼진 경우는 신호로 생각하지 않는다.)';
      return {
        scene: `전구신호_${n}_${includeAllOff ? 1 : 0}`,
        question: `한 줄에 ${colors.join(', ')}의 전구 $${n}$개가 순서대로 하나씩 있습니다. 각각의 전구를 켜거나 끄면서 신호를 보낼 때, 만들 수 있는 모든 신호의 개수를 구하세요. ${cond}`,
        answer: ans,
        solution: includeAllOff
          ? `각 전구는 켜거나 끄는 $2$가지 경우가 있으므로 만들 수 있는 신호의 개수는 $${multStr} = ${ans}$이다.`
          : `각 전구는 켜거나 끄는 $2$가지 경우가 있고 모두 꺼진 $1$가지 경우를 제외하므로 만들 수 있는 신호의 개수는 $${multStr} - 1 = ${ans}$이다.`
      };
    }
  });


  ;


  T.push({
    id: 'm2proba108',
    gen(R) {
      const mode = R.int(1, 2);
      const [item, unit, act] = R.pick(S_LINEUP);
      if (mode === 1) {
        const n = R.int(3, 6);
        let ans = 1;
        const factors = [];
        for (let i = n; i >= 1; i--) { ans *= i; factors.push(i); }
        return {
          scene: `전부나열_${item}_${n}`,
          question: `서로 다른 ${item} $${n}$${unit}${H.josa(unit, '이가')} 있을 때, $${n}$${unit}${H.josa(unit, '을를')} ${act} 경우의 수를 구하세요.`,
          answer: ans,
          solution: `$${n}$${unit}${H.josa(unit, '을를')} 일렬로 나열하는 경우의 수는 $${factors.join(' \\times ')} = ${ans}$이다.`
        };
      }
      const n = R.int(5, 10);
      const r = R.int(2, Math.min(4, n - 1));
      let ans = 1;
      const factors = [];
      for (let i = 0; i < r; i++) { ans *= (n - i); factors.push(n - i); }
      return {
        scene: `뽑아나열_${item}_${n}_${r}`,
        question: `서로 다른 ${item} $${n}$${unit} 중에서 $${r}$${unit}${H.josa(unit, '을를')} 뽑아 ${act} 경우의 수를 구하세요.`,
        answer: ans,
        solution: `$${n}$${unit} 중에서 $${r}$${unit}${H.josa(unit, '을를')} 뽑아 순서대로 나열하는 경우의 수는 $${factors.join(' \\times ')} = ${ans}$이다.`
      };
    }
  });

  return {
    unit: 'm2_prob',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2proba101","m2proba103","m2proba106","m2proba108"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const F = [1, 1, 2, 6, 24, 120, 720, 5040];
  const C = (n, r) => (r < 0 || r > n) ? 0 : F[n] / (F[r] * F[n - r]);
  ;
  ;
  ;
  ;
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
    id: 'm2proba5107',
    gen(R) {
      const mode = R.int(1, 5);
      let q = '', sol = '', num = 1, den = 2;
      if (mode === 1) {

        const n = R.int(2, 4);
        const sub = R.int(1, 3);
        den = 1 << n;
        if (sub === 1) {
          const side = R.pick(['앞면', '뒷면']);
          num = 1;
          q = `서로 다른 ${H.m(n, '')}개의 동전을 동시에 던질 때, 모두 ${side}이 나오는 확률을 고르세요.`;
          sol = `모든 경우의 수는 $${den}$이고, 모두 ${side}이 나오는 경우의 수는 $1$이므로 구하는 확률은 $${H.frac(num, den)}$이다.`;
        } else if (sub === 2) {
          const k = R.int(1, n - 1);
          num = C(n, k);
          q = `서로 다른 ${H.m(n, '')}개의 동전을 동시에 던질 때, 앞면이 ${H.m(k, '')}개, 뒷면이 ${H.m(n - k, '')}개 나오는 확률을 고르세요.`;
          sol = `모든 경우의 수는 $${den}$이고, 앞면이 ${H.m(k, '')}개 나오는 경우의 수는 $${num}$이므로 구하는 확률은 $${H.frac(num, den)}$이다.`;
        } else {
          num = den - 1;
          const side = R.pick(['앞면', '뒷면']);
          q = `서로 다른 ${H.m(n, '')}개의 동전을 동시에 던질 때, ${side}이 적어도 $1$개 나오는 확률을 고르세요.`;
          sol = `모든 경우의 수는 $${den}$이고, ${side}이 적어도 $1$개 나오는 경우의 수는 $${den} - 1 = ${num}$이므로 구하는 확률은 $${H.frac(num, den)}$이다.`;
        }
      } else if (mode === 2) {

        const n = R.int(5, 7);
        const k = R.int(2, n - 1);
        den = n * (n - 1);
        num = (k - 1) * (n - 1);
        q = `$1$부터 ${H.m(n, '')}까지의 자연수가 각각 하나씩 적힌 ${H.m(n, '')}장의 카드 중에서 $2$장을 차례대로 뽑아 두 자리 자연수를 만들 때, ${H.m(k * 10, '')} 미만일 확률을 고르세요.`;
        sol = `만들 수 있는 두 자리 자연수는 모두 $${n} \\times ${n - 1} = ${den}$개이고, ${H.m(k * 10, '')} 미만인 자연수는 십의 자리에 $1$부터 $${k - 1}$까지 올 수 있으므로 $${k - 1} \\times ${n - 1} = ${num}$개이다. 따라서 구하는 확률은 $${H.frac(num, den)}$이다.`;
      } else if (mode === 3) {

        const faces = R.pick([['정육면체', 6], ['정팔면체', 8], ['정십이면체', 12], ['정이십면체', 20]]);
        const n = faces[1];
        const a = R.int(2, Math.floor(n / 2));
        const b = R.int(a + 2, n - 1);
        den = n;
        num = b - a + 1;
        q = `$1$부터 ${H.m(n, '')}까지의 자연수가 각 면에 하나씩 적힌 ${faces[0]} 모양의 주사위 한 개를 던질 때, ${H.m(a, '')} 이상 ${H.m(b, '')} 이하의 수가 나올 확률을 고르세요.`;
        sol = `모든 경우의 수는 $${den}$이고, ${H.m(a, '')} 이상 ${H.m(b, '')} 이하의 눈이 나오는 경우의 수는 $${num}$이므로 구하는 확률은 $${H.frac(num, den)}$이다.`;
      } else if (mode === 4) {

        den = 36;
        const isDiff = R.int(0, 1) === 1;
        if (isDiff) {
          const d = R.int(1, 5);
          num = 2 * (6 - d);
          q = `서로 다른 두 개의 주사위를 동시에 던질 때, 나온 눈의 수의 차가 ${H.m(d, '')}일 확률을 고르세요.`;
          sol = `모든 경우의 수는 $6 \\times 6 = 36$이고, 두 눈의 수의 차가 ${H.m(d, '')}인 경우의 수는 $${num}$이므로 구하는 확률은 $${H.frac(num, den)}$이다.`;
        } else {
          const s = R.int(4, 10);
          num = 6 - Math.abs(7 - s);
          q = `서로 다른 두 개의 주사위를 동시에 던질 때, 나온 눈의 수의 합이 ${H.m(s, '')}일 확률을 고르세요.`;
          sol = `모든 경우의 수는 $6 \\times 6 = 36$이고, 두 눈의 수의 합이 ${H.m(s, '')}인 경우의 수는 $${num}$이므로 구하는 확률은 $${H.frac(num, den)}$이다.`;
        }
      } else {

        const c1 = R.pick(['흰', '빨간', '노란']);
        const c2 = R.pick(['검은', '파란', '초록']);
        const a = R.int(2, 7), b = R.int(2, 7);
        const pickFirst = R.int(0, 1) === 1;
        den = a + b;
        num = pickFirst ? a : b;
        const targetColor = pickFirst ? c1 : c2;
        q = `주머니 속에 크기와 모양이 같은 ${c1} 공 ${H.m(a, '')}개, ${c2} 공 ${H.m(b, '')}개가 들어 있습니다. 이 주머니에서 한 개의 공을 꺼낼 때, ${targetColor} 공이 나올 확률을 고르세요.`;
        sol = `전체 공의 개수는 $${a} + ${b} = ${den}$이고, ${targetColor} 공은 ${H.m(num, '')}개이므로 구하는 확률은 $${H.frac(num, den)}$이다.`;
      }
      const g = H.gcd(num, den);
      const rn = num / g, rd = den / g;
      const cor = `$${H.frac(rn, rd)}$`;
      const cand = [
        [rn, rd + 1], [Math.max(1, rn - 1), rd], [rn + 1, rd + 1], [rn + 1, rd + 2],
        [rn + 2, rd + 3], [1, rd], [rd - rn, rd], [rn, rd + 2], [rn + 1, rd + 3], [1, rd + 1], [2, rd + 3], [3, rd + 4]
      ];
      const wrongs = [];
      for (const [wn, wd] of cand) {
        if (wn > 0 && wn < wd) wrongs.push(`$${H.frac(wn, wd)}$`);
      }
      for (let k = 2; k <= 15; k++) wrongs.push(`$${H.frac(1, rd + k)}$`);
      const ch = H.choices(R, cor, wrongs);
      return {
        scene: '간단한 확률',
        question: q,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });


  ;

  return {
    unit: 'm2_prob',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2proba5107"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const NAMES = ['지우', '서연', '민준', '하은', '도윤', '수아', '시우', '지아', '예준', '서윤', '현우', '수민', '동현', '지은', '수지', '경미', '소민', '지원', '승민', '영진', '혜미', '준수', '창민', '예람', '은성', '우영', '시원', '정국', '태현', '유나', '다은', '주원', '채원', '건우', '소율', '연우'];
  const COLORS = ['흰', '검은', '빨간', '파란', '노란', '초록', '보라', '주황'];
  const ITEMS = ['공', '구슬', '바둑돌', '블록', '비즈', '캡슐'];
  const CONT = ['주머니', '상자', '바구니', '통', '주머니'];
  const DICE = [[4, '정사면체'], [6, '정육면체'], [8, '정팔면체'], [10, '정십면체'], [12, '정십이면체'], [20, '정이십면체']];
  const SPORTS = ['야구부', '축구부', '농구부', '배구부', '탁구부', '배드민턴부', '족구부', '피구부', '핸드볼부', '테니스부'];
  const SCHOOLS = [['A중학교', 'B중학교'], ['가람중학교', '나래중학교'], ['청운중학교', '백호중학교'], ['한빛중학교', '새별중학교'], ['푸른중학교', '하늘중학교'], ['대한중학교', '민국중학교']];

  function fracChoices(R, n, d, extra = []) {
    const g = H.gcd(n, d) || 1;
    const cn = n / g, cd = d / g;
    const ans = H.frac(cn, cd);
    const cand = [];
    const add = (x, y) => {
      if (y > 0 && x >= 0 && x <= y) cand.push(H.frac(x, y));
    };
    for (const [x, y] of extra) add(x, y);
    add(cd - cn, cd);
    add(cn + 1, cd);
    add(cn - 1, cd);
    add(cn, cd + 1);
    add(cn, cd + 2);
    add(cn + 2, cd);
    add(cn + 1, cd + 1);
    add(cn + 3, cd + 4);
    for (let k = 1; k <= 15; k++) {
      add(k, cd + k);
      add(1, cd + k);
      add(k, cd + k + 1);
    }
    return H.choices(R, ans, cand);
  }


  T.push({
    id: 'm2probb10001',
    gen(R) {
      const mode = R.int(0, 5);
      if (mode === 0) {
        const [n, dname] = R.pick(DICE);
        const isOne = R.int(0, 1) === 1;
        const lim = isOne ? 2 * n + R.int(0, 3) : R.int(0, 2);
        const cmp = isOne ? '이하' : '미만';
        const ans = isOne ? 1 : 0;
        const scene = `${dname}_${lim}${cmp}`;
        const question = `각 면에 $1$부터 ${H.m(n, '은는').slice(0, -1)}까지의 자연수가 각각 적힌 서로 다른 ${dname} 모양의 주사위 두 개를 동시에 던질 때, 바닥에 닿지 않은 윗면에 적힌 두 수의 합이 ${H.m(lim, '')} ${cmp}일 확률을 구하세요.`;
        const solution = `두 수의 합은 항상 $2$ 이상 ${H.m(2 * n, '')} 이하이므로 합이 ${H.m(lim, '')} ${cmp}일 확률은 $${ans}$이다.`;
        return { question, answer: ans, solution, scene };
      }
      if (mode === 1) {
        const [c1, c2, c3] = R.sample(COLORS, 3);
        const item = R.pick(ITEMS), box = R.pick(CONT);
        const a = R.int(2, 9), b = R.int(2, 9);
        const isOne = R.int(0, 1) === 1;
        const ans = isOne ? 1 : 0;
        const target = isOne ? `${c1} ${item} 또는 ${c2} ${item}` : `${c3} ${item}`;
        const scene = `${box}_${c1}${a}_${c2}${b}_${isOne}`;
        const question = `${box} 속에 크기와 모양이 같은 ${c1} ${item} ${H.m(a, '')}개, ${c2} ${item} ${H.m(b, '')}개가 들어 있습니다. 이 ${box}에서 한 개의 ${item}${H.josa(item, '을를')} 꺼낼 때, ${target}${H.josa(item, '이가')} 나올 확률을 구하세요.`;
        const solution = isOne
          ? `${box} 속에는 ${c1} ${item}과 ${c2} ${item}만 들어 있으므로 ${target}${H.josa(item, '이가')} 나올 확률은 $1$이다.`
          : `${box} 속에 ${c3} ${item}${H.josa(item, '은는')} 들어 있지 않으므로 나올 확률은 $0$이다.`;
        return { question, answer: ans, solution, scene };
      }
      if (mode === 2) {
        const [s1, s2] = R.pick(SCHOOLS);
        const sp = R.pick(SPORTS);
        const d = R.int(5, 15), n = R.int(1, d - 1);
        if (H.gcd(n, d) !== 1) return this.gen(R);
        const ch = fracChoices(R, d - n, d, [[n, d], [1, d], [d - n - 1, d]]);
        const scene = `${s1}_${s2}_${sp}_${n}_${d}`;
        const question = `${s1} ${sp}와 ${s2} ${sp}의 시합에서 ${s1}가 이길 확률이 $${H.frac(n, d)}$일 때, ${s2}가 이길 확률을 고르세요. (단, 무승부는 없습니다.)`;
        const solution = `무승부가 없으므로 ${s2}가 이길 확률은 $1-${H.frac(n, d)}=${H.frac(d - n, d)}$이다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution, scene };
      }
      if (mode === 3) {
        const name = R.pick(NAMES);
        const probName = R.pick(['A', 'B', 'C', '수학', '퀴즈', '과학', '역사']);
        const d = R.int(4, 13), n = R.int(1, d - 1);
        if (H.gcd(n, d) !== 1) return this.gen(R);
        const ch = fracChoices(R, d - n, d, [[n, d], [1, d]]);
        const scene = `${name}_${probName}_${n}_${d}`;
        const question = `${name}${H.josa(name, '이가')} ${probName} 문제를 맞힐 확률이 $${H.frac(n, d)}$일 때, 이 문제를 맞히지 못할 확률을 고르세요.`;
        const solution = `문제를 맞히지 못할 확률은 $1-${H.frac(n, d)}=${H.frac(d - n, d)}$이다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution, scene };
      }
      if (mode === 4) {
        const [n, dname] = R.pick(DICE.slice(1));
        const k = R.int(2, 5);
        const cnt = Math.floor(n / k);
        const ch = fracChoices(R, n - cnt, n, [[cnt, n], [cnt + 1, n], [n - cnt - 1, n]]);
        const scene = `${dname}_배수_${k}`;
        const question = `각 면에 $1$에서 ${H.m(n, '')}까지의 자연수가 각각 적힌 ${dname} 모양의 주사위 한 개를 던질 때, ${H.m(k, '')}의 배수가 나오지 않을 확률을 고르세요.`;
        const solution = `${H.m(k, '')}의 배수가 나오는 경우는 ${H.m(cnt, '')}가지이므로 나오지 않을 확률은 $1-${H.frac(cnt, n)}=${H.frac(n - cnt, n)}$이다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution, scene };
      }
      const n = R.int(6, 9);
      const tens = R.int(5, n - 1);
      const cut = tens * 10 + R.int(2, tens - 1);
      const total = n * (n - 1);
      let over = 0;
      for (let a = 1; a <= n; a++) for (let b = 1; b <= n; b++) if (a !== b && a * 10 + b > cut) over++;
      const ch = fracChoices(R, total - over, total, [[over, total], [total - over - 1, total], [total - over + 1, total]]);
      const scene = `카드_${n}_${cut}`;
      const question = `$1$부터 ${H.m(n, '')}까지의 자연수가 각각 적힌 ${H.m(n, '')}장의 카드에서 $2$장을 뽑아 두 자리 자연수를 만들 때, ${H.m(cut, '')} 이하의 수가 될 확률을 고르세요.`;
      const solution = `전체 경우의 수는 $${n}\\times ${n - 1}=${total}$이고 ${H.m(cut, '')}보다 큰 수는 ${H.m(over, '')}개이므로 확률은 $1-${H.frac(over, total)}=${H.frac(total - over, total)}$이다.`;
      return { question, choices: ch.choices, answer: ch.answer, solution, scene };
    }
  });


  ;


  ;


  ;


  ;


  ;


  T.push({
    id: 'm2probb10007',
    gen(R) {
      const [n1, n2, n3] = R.sample(NAMES, 3);
      const mode = R.int(0, 4);
      if (mode === 0) {
        const outcome = R.pick([
          [`${n1}${H.josa(n1, '이가')} 이길`, 1, 3, '전체 $9$가지 경우 중 이기는 경우는 $3$가지'],
          [`${n2}${H.josa(n2, '이가')} 질`, 1, 3, '전체 $9$가지 경우 중 지는 경우는 $3$가지'],
          ['비길', 1, 3, '전체 $9$가지 경우 중 비기는 경우는 $3$가지'],
          ['승부가 결정될', 2, 3, '전체 $9$가지 경우 중 승부가 나는 경우는 $6$가지']
        ]);
        const [text, num, den, exp] = outcome;
        const ch = fracChoices(R, num, den, [[1, 9], [2, 9], [4, 9], [1, 2], [2, 3], [1, 3]]);
        const scene = `가위바위보_2명_1회_${n1}_${n2}_${text}`;
        const question = `${n1}${H.josa(n1, '과와')} ${n2}${H.josa(n2, '이가')} 가위바위보를 한 번 할 때, ${text} 확률을 고르세요.`;
        const solution = `${exp}이므로 구하는 확률은 $${H.frac(num, den)}$이다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution, scene };
      }
      if (mode === 1) {
        const k = R.int(2, 3);
        const den = Math.pow(3, k);
        const act = R.pick(['모두 비길', `${n1}${H.josa(n1, '이가')} 연속해서 이길`]);
        const ch = fracChoices(R, 1, den, [[2, den], [den - 1, den], [1, den * 3], [k, den]]);
        const scene = `가위바위보_2명_${k}회_${n1}_${n2}_${act}`;
        const question = `${n1}${H.josa(n1, '과와')} ${n2}${H.josa(n2, '이가')} 가위바위보를 ${H.m(k, '')}번 할 때, ${H.m(k, '')}번 ${act} 확률을 고르세요.`;
        const solution = `매번 일어날 확률이 $${H.frac(1, 3)}$이므로 ${H.m(k, '')}번 연속 일어날 확률은 $\\left(${H.frac(1, 3)}\\right)^{${k}}=${H.frac(1, den)}$이다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution, scene };
      }
      if (mode === 2) {
        const ch = fracChoices(R, 2, 9, [[1, 9], [4, 9], [1, 3], [2, 3]]);
        const scene = `가위바위보_2번째승_${n1}_${n2}`;
        const question = `${n1}${H.josa(n1, '과와')} ${n2}${H.josa(n2, '이가')} 가위바위보를 두 번 할 때, 첫 번째에는 비기고 두 번째에 승부가 결정될 확률을 고르세요.`;
        const solution = `첫 번째에 비길 확률은 $${H.frac(1, 3)}$이고 두 번째에 승부가 결정될 확률은 $${H.frac(2, 3)}$이므로 확률은 $${H.frac(1, 3)}\\times ${H.frac(2, 3)}=${H.frac(2, 9)}$이다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution, scene };
      }
      if (mode === 3) {
        const ch = fracChoices(R, 1, 9, [[2, 9], [1, 3], [1, 27], [2, 27]]);
        const scene = `가위바위보_3명_단독승_${n1}_${n2}_${n3}`;
        const question = `${n1}, ${n2}, ${n3} 세 사람이 가위바위보를 한 번 할 때, ${n1}만 이길 확률을 고르세요.`;
        const solution = `전체 $3\\times 3\\times 3=27$가지 중 ${n1}만 이기는 경우는 $3$가지이므로 확률은 $${H.frac(3, 27)}=${H.frac(1, 9)}$이다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution, scene };
      }
      const ch = fracChoices(R, 1, 3, [[1, 9], [2, 9], [2, 3], [4, 9]]);
      const scene = `가위바위보_3명_무승부_${n1}_${n2}_${n3}`;
      const question = `${n1}, ${n2}, ${n3} 세 사람이 가위바위보를 한 번 할 때, 비길 확률을 고르세요.`;
      const solution = `전체 $27$가지 중 세 사람이 같은 것을 내는 $3$가지와 서로 다른 것을 내는 $6$가지를 합한 $9$가지가 비기는 경우이므로 확률은 $\\frac{9}{27}=${H.frac(1, 3)}$이다.`;
      return { question, choices: ch.choices, answer: ch.answer, solution, scene };
    }
  });


  ;

  return {
    unit: 'm2_prob',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2probb10001","m2probb10007"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

