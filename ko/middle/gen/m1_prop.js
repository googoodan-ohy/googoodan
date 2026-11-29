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
  const dirEq = (n, d = 1) => 'y=' + H.poly([[[n, d], 'x']]);
  const invEq = (n, d = 1) => {
    const g = H.gcd(n, d) || 1;
    let nn = n / g, dd = d / g;
    if (dd < 0) { nn = -nn; dd = -dd; }
    const s = nn < 0 ? '-' : '';
    const an = Math.abs(nn);
    const den = dd === 1 ? 'x' : dd + 'x';
    return 'y=' + s + '\\frac{' + an + '}{' + den + '}';
  };
  const xOverEq = (n, d = 1) => {
    const g = H.gcd(n, d) || 1;
    let nn = n / g, dd = d / g;
    if (dd < 0) { nn = -nn; dd = -dd; }
    if (dd === 1) return dirEq(nn, 1);
    const s = nn < 0 ? '-' : '';
    const an = Math.abs(nn);
    const num = an === 1 ? 'x' : an + 'x';
    return 'y=' + s + '\\frac{' + num + '}{' + dd + '}';
  };
  const SCENES_DIR_YES = [
    { sc: 'dy01', item: '놀이공원 입장권', unit: '장', p: [15000, 20000, 25000, 27000, 30000], tpl: (p) => `한 장에 $${p}$원인 놀이공원 입장권 $x$장의 가격이 $y$원이다.` },
    { sc: 'dy02', item: '지우개', unit: '개', p: [400, 500, 600, 700, 800], tpl: (p) => `$1$개에 $${p}$원 하는 지우개 $x$개를 사고 지불한 금액이 $y$원이다.` },
    { sc: 'dy03', item: '음료수', unit: '병', p: [200, 250, 300, 350, 500], tpl: (p) => `한 병에 $${p}$mL가 들어 있는 음료수 $x$병의 총량이 $y$mL이다.` },
    { sc: 'dy04', item: '우유', unit: '팩', p: [200, 500, 900, 1000], tpl: (p) => `한 팩에 $${p}$mL가 들어 있는 우유 $x$팩의 총량이 $y$mL이다.` },
    { sc: 'dy05', item: '공책', unit: '권', p: [800, 1000, 1200, 1500], tpl: (p) => `한 권에 $${p}$원인 공책 $x$권의 값이 $y$원이다.` },
    { sc: 'dy06', item: '사과', unit: '개', p: [1200, 1500, 1800, 2000], tpl: (p) => `한 개에 $${p}$원인 사과 $x$개의 가격이 $y$원이다.` },
    { sc: 'dy07', item: '연필', unit: '자루', p: [300, 400, 500, 600], tpl: (p) => `한 자루에 $${p}$원인 연필 $x$자루의 값이 $y$원이다.` },
    { sc: 'dy08', item: '정삼각형', unit: 'cm', p: [3], tpl: () => `한 변의 길이가 $x$cm인 정삼각형의 둘레의 길이가 $y$cm이다.` },
    { sc: 'dy09', item: '정사각형둘레', unit: 'cm', p: [4], tpl: () => `한 변의 길이가 $x$cm인 정사각형의 둘레의 길이가 $y$cm이다.` },
    { sc: 'dy10', item: '정오각형', unit: 'cm', p: [5], tpl: () => `한 변의 길이가 $x$cm인 정오각형의 둘레의 길이가 $y$cm이다.` },
    { sc: 'dy11', item: '정육각형', unit: 'cm', p: [6], tpl: () => `한 변의 길이가 $x$cm인 정육각형의 둘레의 길이가 $y$cm이다.` },
    { sc: 'dy12', item: '달리기', unit: 'm', p: [4, 5, 6, 7], tpl: (p) => `초속 $${p}$m로 $x$초 동안 달린 거리가 $y$m이다.` },
    { sc: 'dy13', item: '자전거', unit: 'km', p: [12, 15, 18, 20], tpl: (p) => `시속 $${p}$km로 $x$시간 동안 자전거를 타고 간 거리가 $y$km이다.` },
    { sc: 'dy14', item: '수도꼭지', unit: 'L', p: [3, 4, 5, 6], tpl: (p) => `$1$분에 $${p}$L씩 물이 나오는 수도꼭지에서 $x$분 동안 나온 물의 양이 $y$L이다.` },
    { sc: 'dy15', item: '과자', unit: '봉지', p: [1200, 1500, 1800], tpl: (p) => `한 봉지에 $${p}$원인 과자 $x$봉지의 가격이 $y$원이다.` },
    { sc: 'dy16', item: '구슬', unit: '개', p: [12, 15, 20, 25], tpl: (p) => `한 개의 무게가 $${p}$g인 구슬 $x$개의 전체 무게가 $y$g이다.` },
    { sc: 'dy17', item: '책두께', unit: 'mm', p: [8, 12, 15, 20], tpl: (p) => `한 권의 두께가 $${p}$mm인 똑같은 책 $x$권을 쌓았을 때 전체 높이가 $y$mm이다.` },
    { sc: 'dy18', item: '계단', unit: 'cm', p: [15, 16, 18, 20], tpl: (p) => `한 칸의 높이가 $${p}$cm인 계단을 $x$칸 올라갔을 때의 높이가 $y$cm이다.` },
    { sc: 'dy19', item: '타자', unit: '자', p: [150, 200, 250, 300], tpl: (p) => `$1$분에 $${p}$자씩 타자를 칠 때 $x$분 동안 친 전체 글자 수가 $y$자이다.` },
    { sc: 'dy20', item: '칼로리', unit: 'kcal', p: [6, 7, 8, 9], tpl: (p) => `$1$분에 $${p}$kcal씩 열량이 소모되는 운동을 $x$분 동안 했을 때 소모된 열량이 $y$kcal이다.` },
    { sc: 'dy21', item: '색종이', unit: '장', p: [10, 12, 15, 20], tpl: (p) => `한 묶음에 $${p}$장씩 들어 있는 색종이 $x$묶음의 전체 색종이 수가 $y$장이다.` },
    { sc: 'dy22', item: '사탕봉지', unit: '개', p: [6, 8, 10, 12], tpl: (p) => `한 봉지에 $${p}$개씩 들어 있는 사탕 $x$봉지의 전체 사탕 개수가 $y$개이다.` }
  ];
  ;
  const SCENES_DIR_APP = [
    { sc: 'da01', rate: [3, 4, 5, 6], xUnit: '시간', yUnit: 'L', q1: (a) => `매시간 $${a}$L의 물이 나오는 정수기가 있습니다. $x$시간 동안 정수기에서 나온 물의 양을 $y$L라 할 때`, q2: (a, x, y) => `매시간 $${a}$L씩 물이 나오는 정수기에서 $x$시간 동안 나온 물의 양을 $y$L라 할 때, $${y}$L의 물을 받으려면 몇 시간 동안 물을 받아야 하는지 구하세요.`, q3: (a, x) => `매시간 $${a}$L씩 물이 나오는 정수기에서 $x$시간 동안 나온 물의 양을 $y$L라 할 때, $${x}$시간 동안 나온 물의 양은 몇 L인지 구하세요.` },
    { sc: 'da02', rate: [60, 80, 100, 120], xUnit: '시간', yUnit: 'L', q1: (a) => `매시간 $${a}$L의 물이 나오는 호스가 있습니다. $x$시간 후에 호스에서 나온 물의 양을 $y$L라 할 때`, q2: (a, x, y) => `매시간 $${a}$L의 물이 나오는 호스에서 $x$시간 동안 나온 물의 양을 $y$L라 할 때, 물통에 $${y}$L의 물을 채우려면 몇 시간 동안 물을 받아야 하는지 구하세요.`, q3: (a, x) => `매시간 $${a}$L의 물이 나오는 호스에서 $x$시간 동안 나온 물의 양을 $y$L라 할 때, $${x}$시간 동안 나온 물의 양은 몇 L인지 구하세요.` },
    { sc: 'da03', rate: [2, 3, 4, 5, 6], xUnit: '분', yUnit: 'L', q1: (a) => `매분 $${a}$L의 물이 나오는 수도꼭지가 있습니다. $x$분 후에 나온 물의 양을 $y$L라 할 때`, q2: (a, x, y) => `빈 물통에 매분 $${a}$L씩 물을 채우려고 합니다. $x$분 후에 채워진 물의 양을 $y$L라 할 때, 물통에 $${y}$L의 물을 채우려면 몇 분 동안 물을 받아야 하는지 구하세요.`, q3: (a, x) => `빈 물통에 매분 $${a}$L씩 물을 채울 때 $x$분 후에 채워진 물의 양을 $y$L라 하면, $${x}$분 후에 채워진 물의 양은 몇 L인지 구하세요.` },
    { sc: 'da04', rate: [300, 400, 500, 600, 700, 800], xUnit: '자루', yUnit: '원', q1: (a) => `한 자루에 $${a}$원인 연필 $x$자루의 가격을 $y$원이라 할 때`, q2: (a, x, y) => `한 자루에 $${a}$원인 연필 $x$자루의 가격을 $y$원이라 할 때, $${y}$원으로 살 수 있는 연필은 몇 자루인지 구하세요.`, q3: (a, x) => `한 자루에 $${a}$원인 연필 $x$자루의 가격을 $y$원이라 할 때, 연필 $${x}$자루의 가격은 몇 원인지 구하세요.` },
    { sc: 'da05', rate: [800, 1000, 1200, 1500], xUnit: '권', yUnit: '원', q1: (a) => `한 권에 $${a}$원인 공책 $x$권의 가격을 $y$원이라 할 때`, q2: (a, x, y) => `한 권에 $${a}$원인 공책 $x$권의 가격을 $y$원이라 할 때, 공책 값이 $${y}$원이었다면 산 공책은 몇 권인지 구하세요.`, q3: (a, x) => `한 권에 $${a}$원인 공책 $x$권의 가격을 $y$원이라 할 때, 공책 $${x}$권의 가격은 몇 원인지 구하세요.` },
    { sc: 'da06', rate: [3, 4, 5, 6, 8], xUnit: 'cm', yUnit: 'cm', polyName: { 3: '정삼각형', 4: '정사각형', 5: '정오각형', 6: '정육각형', 8: '정팔각형' }, q1: (a, s) => `한 변의 길이가 $x$cm인 ${s.polyName[a]}의 둘레의 길이를 $y$cm라 할 때`, q2: (a, x, y, s) => `한 변의 길이가 $x$cm인 ${s.polyName[a]}의 둘레의 길이를 $y$cm라 할 때, 둘레의 길이가 $${y}$cm이면 한 변의 길이는 몇 cm인지 구하세요.`, q3: (a, x, s) => `한 변의 길이가 $x$cm인 ${s.polyName[a]}의 둘레의 길이를 $y$cm라 할 때, 한 변의 길이가 $${x}$cm이면 둘레의 길이는 몇 cm인지 구하세요.` },
    { sc: 'da07', rate: [4, 5, 6, 8], xUnit: '시간', yUnit: 'km', q1: (a) => `민수가 시속 $${a}$km의 속력으로 $x$시간 동안 걸은 거리를 $y$km라 할 때`, q2: (a, x, y) => `민수가 시속 $${a}$km의 속력으로 $x$시간 동안 걸은 거리를 $y$km라 할 때, $${y}$km를 걸으려면 몇 시간이 걸리는지 구하세요.`, q3: (a, x) => `민수가 시속 $${a}$km의 속력으로 $x$시간 동안 걸은 거리를 $y$km라 할 때, $${x}$시간 동안 걸은 거리는 몇 km인지 구하세요.` },
    { sc: 'da08', rate: [10, 12, 14, 15, 16], xUnit: 'L', yUnit: 'km', q1: (a) => `$5$L의 휘발유로 $${5 * a}$km를 달리는 자동차가 있습니다. $x$L의 휘발유로 갈 수 있는 거리를 $y$km라 할 때`, q2: (a, x, y) => `휘발유 $1$L로 $${a}$km를 달리는 자동차가 있습니다. 이 자동차가 $x$L의 휘발유로 갈 수 있는 거리를 $y$km라 할 때, $${y}$km를 가려면 몇 L의 휘발유가 필요한지 구하세요.`, q3: (a, x) => `휘발유 $1$L로 $${a}$km를 달리는 자동차가 $x$L의 휘발유로 갈 수 있는 거리를 $y$km라 할 때, $${x}$L의 휘발유로 갈 수 있는 거리는 몇 km인지 구하세요.` },
    { sc: 'da09', rate: [60, 70, 80, 90], xUnit: '분', yUnit: 'm', q1: (a) => `지영이가 분속 $${a}$m의 속력으로 $x$분 동안 걸어간 거리를 $y$m라 할 때`, q2: (a, x, y) => `지영이가 분속 $${a}$m의 속력으로 $x$분 동안 걸어간 거리를 $y$m라 할 때, $${y}$m를 가려면 몇 분 동안 걸어야 하는지 구하세요.`, q3: (a, x) => `지영이가 분속 $${a}$m의 속력으로 $x$분 동안 걸어간 거리를 $y$m라 할 때, $${x}$분 동안 걸어간 거리는 몇 m인지 구하세요.` },
    { sc: 'da10', rate: [15, 20, 25, 30], xUnit: '개', yUnit: 'g', q1: (a) => `한 개에 $${a}$g인 추 $x$개의 전체 무게를 $y$g이라 할 때`, q2: (a, x, y) => `한 개에 $${a}$g인 추 $x$개의 전체 무게를 $y$g이라 할 때, 전체 무게가 $${y}$g이면 추는 몇 개인지 구하세요.`, q3: (a, x) => `한 개에 $${a}$g인 추 $x$개의 전체 무게를 $y$g이라 할 때, 추 $${x}$개의 전체 무게는 몇 g인지 구하세요.` },
    { sc: 'da11', rate: [150, 200, 250, 300], xUnit: '개', yUnit: 'mL', q1: (a) => `한 컵에 $${a}$mL씩 주스를 담아 $x$컵을 만들었을 때 전체 주스의 양을 $y$mL라 할 때`, q2: (a, x, y) => `한 컵에 $${a}$mL씩 주스를 담아 $x$컵을 만들었을 때 전체 주스의 양을 $y$mL라 하면, $${y}$mL의 주스로는 몇 컵을 만들 수 있는지 구하세요.`, q3: (a, x) => `한 컵에 $${a}$mL씩 주스를 담아 $x$컵을 만들었을 때 전체 주스의 양을 $y$mL라 하면, $${x}$컵의 전체 주스 양은 몇 mL인지 구하세요.` },
    { sc: 'da12', rate: [12, 15, 18, 20], xUnit: '장', yUnit: '분', q1: (a) => `$1$분에 $${a}$장씩 인쇄하는 프린터로 $x$분 동안 인쇄한 종이의 수를 $y$장이라 할 때`, q2: (a, x, y) => `$1$분에 $${a}$장씩 인쇄하는 프린터로 $x$분 동안 인쇄한 종이의 수를 $y$장이라 할 때, $${y}$장을 인쇄하려면 몇 분이 걸리는지 구하세요.`, q3: (a, x) => `$1$분에 $${a}$장씩 인쇄하는 프린터로 $x$분 동안 인쇄한 종이의 수를 $y$장이라 할 때, $${x}$분 동안 인쇄한 종이는 몇 장인지 구하세요.` },
    { sc: 'da13', rate: [500, 600, 700, 900], xUnit: '개', yUnit: '원', q1: (a) => `한 개에 $${a}$원인 사탕 $x$개의 값을 $y$원이라 할 때`, q2: (a, x, y) => `한 개에 $${a}$원인 사탕 $x$개의 값을 $y$원이라 할 때, $${y}$원으로 살 수 있는 사탕은 몇 개인지 구하세요.`, q3: (a, x) => `한 개에 $${a}$원인 사탕 $x$개의 값을 $y$원이라 할 때, 사탕 $${x}$개의 값은 몇 원인지 구하세요.` },
    { sc: 'da14', rate: [1200, 1500, 1800, 2000], xUnit: '개', yUnit: '원', q1: (a) => `한 개에 $${a}$원인 빵 $x$개의 가격을 $y$원이라 할 때`, q2: (a, x, y) => `한 개에 $${a}$원인 빵 $x$개의 가격을 $y$원이라 할 때, 빵값이 $${y}$원이면 빵을 몇 개 샀는지 구하세요.`, q3: (a, x) => `한 개에 $${a}$원인 빵 $x$개의 가격을 $y$원이라 할 때, 빵 $${x}$개의 가격은 몇 원인지 구하세요.` },
    { sc: 'da15', rate: [40, 50, 60, 80], xUnit: '시간', yUnit: 'km', q1: (a) => `시속 $${a}$km로 달리는 열차가 $x$시간 동안 달린 거리를 $y$km라 할 때`, q2: (a, x, y) => `시속 $${a}$km로 달리는 열차가 $x$시간 동안 달린 거리를 $y$km라 할 때, $${y}$km를 달리려면 몇 시간이 걸리는지 구하세요.`, q3: (a, x) => `시속 $${a}$km로 달리는 열차가 $x$시간 동안 달린 거리를 $y$km라 할 때, $${x}$시간 동안 달린 거리는 몇 km인지 구하세요.` },
    { sc: 'da16', rate: [6, 8, 10, 12], xUnit: '상자', yUnit: '개', q1: (a) => `한 상자에 $${a}$개씩 들어 있는 귤 $x$상자의 전체 귤의 개수를 $y$개라 할 때`, q2: (a, x, y) => `한 상자에 $${a}$개씩 들어 있는 귤 $x$상자의 전체 귤의 개수를 $y$개라 할 때, 귤이 모두 $${y}$개이면 몇 상자인지 구하세요.`, q3: (a, x) => `한 상자에 $${a}$개씩 들어 있는 귤 $x$상자의 전체 귤의 개수를 $y$개라 할 때, $${x}$상자에 들어 있는 귤은 모두 몇 개인지 구하세요.` },
    { sc: 'da17', rate: [2, 3, 4, 5], xUnit: '분', yUnit: 'cm', q1: (a) => `수면의 높이가 매분 $${a}$cm씩 올라가는 수조에서 $x$분 동안 올라간 수면의 높이를 $y$cm라 할 때`, q2: (a, x, y) => `수면의 높이가 매분 $${a}$cm씩 올라가는 수조에서 $x$분 동안 올라간 수면의 높이를 $y$cm라 할 때, 수면의 높이가 $${y}$cm 올라가려면 몇 분이 걸리는지 구하세요.`, q3: (a, x) => `수면의 높이가 매분 $${a}$cm씩 올라가는 수조에서 $x$분 동안 올라간 수면의 높이를 $y$cm라 할 때, $${x}$분 동안 올라간 수면의 높이는 몇 cm인지 구하세요.` },
    { sc: 'da18', rate: [5, 6, 8, 9], xUnit: '분', yUnit: 'kcal', q1: (a) => `$1$분에 $${a}$kcal가 소모되는 줄넘기를 $x$분 동안 했을 때 소모되는 열량을 $y$kcal라 할 때`, q2: (a, x, y) => `$1$분에 $${a}$kcal가 소모되는 줄넘기를 $x$분 동안 했을 때 소모되는 열량을 $y$kcal라 할 때, $${y}$kcal를 소모하려면 몇 분 동안 줄넘기를 해야 하는지 구하세요.`, q3: (a, x) => `$1$분에 $${a}$kcal가 소모되는 줄넘기를 $x$분 동안 했을 때 소모되는 열량을 $y$kcal라 할 때, $${x}$분 동안 소모되는 열량은 몇 kcal인지 구하세요.` },
    { sc: 'da19', rate: [7, 8, 9, 10], xUnit: '㎡', yUnit: 'L', q1: (a) => `벽면 $1\\text{m}^{2}$를 칠하는 데 $${a}$dL의 페인트가 필요합니다. $x\\text{m}^{2}$의 벽면을 칠하는 데 필요한 페인트의 양을 $y$dL라 할 때`, q2: (a, x, y) => `벽면 $1\\text{m}^{2}$를 칠하는 데 $${a}$dL의 페인트가 필요합니다. $x\\text{m}^{2}$를 칠하는 데 필요한 페인트의 양을 $y$dL라 할 때, $${y}$dL의 페인트로는 몇 $\\text{m}^{2}$의 벽면을 칠할 수 있는지 구하세요.`, q3: (a, x) => `벽면 $1\\text{m}^{2}$를 칠하는 데 $${a}$dL의 페인트가 필요합니다. $x\\text{m}^{2}$를 칠하는 데 필요한 페인트의 양을 $y$dL라 할 때, $${x}\\text{m}^{2}$를 칠하는 데 필요한 페인트는 몇 dL인지 구하세요.` },
    { sc: 'da20', rate: [20, 25, 30, 40], xUnit: '묶음', yUnit: '장', q1: (a) => `한 묶음에 $${a}$장씩 들어 있는 도화지 $x$묶음의 전체 장수를 $y$장이라 할 때`, q2: (a, x, y) => `한 묶음에 $${a}$장씩 들어 있는 도화지 $x$묶음의 전체 장수를 $y$장이라 할 때, 도화지가 $${y}$장 필요하면 몇 묶음을 사야 하는지 구하세요.`, q3: (a, x) => `한 묶음에 $${a}$장씩 들어 있는 도화지 $x$묶음의 전체 장수를 $y$장이라 할 때, $${x}$묶음의 전체 도화지는 몇 장인지 구하세요.` }
  ];
  const SCENES_INV_APP = [
    { sc: 'ia01', k: [120, 180, 240, 300, 400, 500], q0: (k) => `길이가 $${k}$cm인 밧줄을 $x$명이 똑같이 나누어 가질 때, $1$명이 갖는 밧줄의 길이를 $y$cm라 합니다.`, q1: (k) => `길이가 $${k}$cm인 밧줄을 $x$명이 똑같이 나누어 가질 때, $1$명이 갖는 밧줄의 길이를 $y$cm라 할 때`, q2: (k, x, y) => `길이가 $${k}$cm인 밧줄을 $x$명이 똑같이 나누어 가질 때 $1$명이 갖는 밧줄의 길이를 $y$cm라 합니다. $${x}$명이 나누어 가지면 $1$명이 갖는 밧줄의 길이는 몇 cm인지 구하세요.` },
    { sc: 'ia02', k: [300, 400, 500, 600], q0: (k) => `길이가 $${k}$cm인 끈을 $x$명이 똑같이 나누어 가질 때, $1$명이 갖는 끈의 길이를 $y$cm라 합니다.`, q1: (k) => `길이가 $${k}$cm인 끈을 $x$명이 똑같이 나누어 가질 때, $1$명이 갖는 끈의 길이를 $y$cm라 할 때`, q2: (k, x, y) => `길이가 $${k}$cm인 끈을 $x$명이 똑같이 나누어 가질 때 $1$명이 갖는 끈의 길이를 $y$cm라 합니다. $1$명이 $${y}$cm씩 가지려면 몇 명이 나누어 가져야 하는지 구하세요.` },
    { sc: 'ia03', k: [360, 420, 480, 540, 600], q0: (k) => `무게가 $${k}$g인 빵을 똑같이 나누려고 합니다. $x$조각으로 나누면 한 조각의 무게가 $y$g이라 합니다.`, q1: (k) => `무게가 $${k}$g인 빵을 똑같이 $x$조각으로 나눌 때 한 조각의 무게를 $y$g이라 할 때`, q2: (k, x, y) => `무게가 $${k}$g인 빵을 똑같이 $x$조각으로 나눌 때 한 조각의 무게를 $y$g이라 합니다. $${x}$조각으로 나누면 한 조각의 무게는 몇 g인지 구하세요.` },
    { sc: 'ia04', k: [480, 600, 720, 800, 900], q0: (k) => `무게가 $${k}$g인 케이크를 똑같이 나누려고 합니다. $x$조각으로 나누면 한 조각의 무게가 $y$g이라 합니다.`, q1: (k) => `무게가 $${k}$g인 케이크를 똑같이 $x$조각으로 나눌 때 한 조각의 무게를 $y$g이라 할 때`, q2: (k, x, y) => `무게가 $${k}$g인 케이크를 똑같이 $x$조각으로 나눌 때 한 조각의 무게를 $y$g이라 합니다. 한 조각의 무게가 $${y}$g이 되게 하려면 몇 조각으로 나누어야 하는지 구하세요.` },
    { sc: 'ia05', k: [48, 60, 72, 80, 96, 100, 120], q0: (k) => `넓이가 $${k}\\text{cm}^{2}$인 직사각형의 가로의 길이를 $x$cm, 세로의 길이를 $y$cm라 합니다.`, q1: (k) => `넓이가 $${k}\\text{cm}^{2}$인 직사각형의 가로의 길이를 $x$cm, 세로의 길이를 $y$cm라 할 때`, q2: (k, x, y) => `넓이가 $${k}\\text{cm}^{2}$인 직사각형의 가로의 길이를 $x$cm, 세로의 길이를 $y$cm라 할 때, 가로의 길이가 $${x}$cm이면 세로의 길이는 몇 cm인지 구하세요.` },
    { sc: 'ia06', k: [120, 180, 240, 300, 360], q0: (k) => `$${k}$km 떨어진 두 도시 사이를 시속 $x$km로 가는 데 걸린 시간을 $y$시간이라 합니다.`, q1: (k) => `$${k}$km 떨어진 두 도시 사이를 시속 $x$km로 가는 데 걸린 시간을 $y$시간이라 할 때`, q2: (k, x, y) => `$${k}$km 떨어진 두 도시 사이를 시속 $x$km로 가는 데 걸린 시간을 $y$시간이라 할 때, 걸린 시간이 $${y}$시간이려면 시속 몇 km로 가야 하는지 구하세요.` },
    { sc: 'ia07', k: [1800, 2400, 3000, 3600, 4500, 5000], q0: (k) => `집에서 $${k}$m 떨어진 학교까지 분속 $x$m의 속력으로 가면 $y$분이 걸립니다.`, q1: (k) => `집에서 $${k}$m 떨어진 학교까지 자전거를 타고 분속 $x$m의 속력으로 가면 $y$분이 걸린다고 할 때`, q2: (k, x, y) => `집에서 $${k}$m 떨어진 학교까지 자전거를 타고 분속 $${x}$m의 속력으로 갈 때, 도착하는 데 걸리는 시간은 몇 분인지 구하세요.` },
    { sc: 'ia08', k: [120, 180, 240, 300, 360], q0: (k) => `용량이 $${k}$L인 수조에 매분 $x$L씩 일정하게 물을 받을 때, 수조에 물을 가득 채울 때까지 걸리는 시간을 $y$분이라 합니다.`, q1: (k) => `용량이 $${k}$L인 수조에 매분 $x$L씩 일정하게 물을 받을 때 가득 채우는 데 걸리는 시간을 $y$분이라 할 때`, q2: (k, x, y) => `용량이 $${k}$L인 수조에 매분 $x$L씩 일정하게 물을 받을 때, 수조에 물을 가득 채울 때까지 걸리는 시간을 $y$분이라 합니다. 매분 $${x}$L씩 물을 받을 때, 수조에 물이 가득 찰 때까지 걸리는 시간은 몇 분인지 구하세요.` },
    { sc: 'ia09', k: [36, 48, 60, 72, 90], q0: (k) => `사탕 $${k}$개를 $x$명의 학생에게 남김없이 똑같이 나누어 줄 때 한 학생이 받는 사탕의 개수를 $y$개라 합니다.`, q1: (k) => `사탕 $${k}$개를 $x$명에게 똑같이 나누어 줄 때 한 사람이 받는 사탕의 수를 $y$개라 할 때`, q2: (k, x, y) => `사탕 $${k}$개를 $x$명에게 똑같이 나누어 줄 때 한 사람이 받는 사탕의 수를 $y$개라 합니다. $${x}$명에게 나누어 주면 한 사람이 몇 개씩 받는지 구하세요.` },
    { sc: 'ia10', k: [1200, 1500, 1800, 2000], q0: (k) => `$${k}$mL의 주스를 $x$개의 컵에 똑같이 나누어 담을 때 한 컵에 담기는 주스의 양을 $y$mL라 합니다.`, q1: (k) => `$${k}$mL의 주스를 $x$개의 컵에 똑같이 나누어 담을 때 한 컵의 양을 $y$mL라 할 때`, q2: (k, x, y) => `$${k}$mL의 주스를 $x$개의 컵에 똑같이 나누어 담을 때 한 컵의 양을 $y$mL라 합니다. $${x}$개의 컵에 나누어 담으면 한 컵에 몇 mL씩 담기는지 구하세요.` },
    { sc: 'ia11', k: [180, 240, 300, 360], q0: (k) => `전체 쪽수가 $${k}$쪽인 소설책을 매일 $x$쪽씩 읽을 때 다 읽는 데 걸리는 날수를 $y$일이라 합니다.`, q1: (k) => `전체 $${k}$쪽인 책을 하루에 $x$쪽씩 읽을 때 다 읽는 데 걸리는 날수를 $y$일이라 할 때`, q2: (k, x, y) => `전체 $${k}$쪽인 책을 하루에 $x$쪽씩 읽을 때 다 읽는 데 걸리는 날수를 $y$일이라 합니다. 하루에 $${x}$쪽씩 읽으면 다 읽는 데 며칠이 걸리는지 구하세요.` },
    { sc: 'ia12', k: [24, 36, 48, 60, 72], q0: (k) => `귤 $${k}$개를 한 봉지에 $x$개씩 담을 때 필요한 봉지의 수를 $y$개라 합니다.`, q1: (k) => `귤 $${k}$개를 한 봉지에 $x$개씩 담을 때 필요한 봉지의 수를 $y$개라 할 때`, q2: (k, x, y) => `귤 $${k}$개를 한 봉지에 $x$개씩 담을 때 필요한 봉지의 수를 $y$개라 합니다. 한 봉지에 $${x}$개씩 담으면 필요한 봉지는 몇 개인지 구하세요.` },
    { sc: 'ia13', k: [60000, 120000, 180000, 240000], q0: (k) => `선물 비용 $${k}$원을 $x$명이 똑같이 나누어 낼 때 한 사람이 내야 하는 금액을 $y$원이라 합니다.`, q1: (k) => `비용 $${k}$원을 $x$명이 똑같이 나누어 낼 때 한 사람이 내는 금액을 $y$원이라 할 때`, q2: (k, x, y) => `비용 $${k}$원을 $x$명이 똑같이 나누어 낼 때 한 사람이 내는 금액을 $y$원이라 합니다. $${x}$명이 나누어 내면 한 사람이 몇 원씩 내야 하는지 구하세요.` },
    { sc: 'ia14', k: [30, 40, 50, 60, 80], q0: (k) => `넓이가 $${k}\\text{cm}^{2}$인 삼각형의 밑변의 길이를 $x$cm, 높이를 $y$cm라 합니다.`, q1: (k) => `넓이가 $${k}\\text{cm}^{2}$인 삼각형의 밑변의 길이를 $x$cm, 높이를 $y$cm라 할 때`, q2: (k, x, y) => `넓이가 $${k / 2}\\text{cm}^{2}$인 삼각형의 밑변의 길이를 $x$cm, 높이를 $y$cm라 할 때, 밑변의 길이가 $${x}$cm이면 높이는 몇 cm인지 구하세요.` },
    { sc: 'ia15', k: [40, 60, 80, 100, 120], q0: (k) => `넓이가 $${k}\\text{cm}^{2}$인 평행사변형의 밑변의 길이를 $x$cm, 높이를 $y$cm라 합니다.`, q1: (k) => `넓이가 $${k}\\text{cm}^{2}$인 평행사변형의 밑변의 길이를 $x$cm, 높이를 $y$cm라 할 때`, q2: (k, x, y) => `넓이가 $${k}\\text{cm}^{2}$인 평행사변형의 밑변의 길이를 $x$cm, 높이를 $y$cm라 할 때, 밑변의 길이가 $${x}$cm이면 높이는 몇 cm인지 구하세요.` },
    { sc: 'ia16', k: [24, 30, 36, 48, 60], q0: (k) => `혼자서 하면 $${k}$시간이 걸리는 일을 $x$명이 같은 빠르기로 함께 할 때 걸리는 시간을 $y$시간이라 합니다.`, q1: (k) => `혼자서 하면 $${k}$시간이 걸리는 일을 $x$명이 함께 할 때 걸리는 시간을 $y$시간이라 할 때`, q2: (k, x, y) => `혼자서 하면 $${k}$시간이 걸리는 일을 $x$명이 함께 할 때 걸리는 시간을 $y$시간이라 합니다. $${x}$명이 함께 하면 몇 시간이 걸리는지 구하세요.` },
    { sc: 'ia17', k: [120, 150, 180, 240], q0: (k) => `사과 $${k}$개를 한 상자에 $x$개씩 포장할 때 필요한 상자의 수를 $y$상자라 합니다.`, q1: (k) => `사과 $${k}$개를 한 상자에 $x$개씩 포장할 때 필요한 상자의 수를 $y$상자라 할 때`, q2: (k, x, y) => `사과 $${k}$개를 한 상자에 $x$개씩 포장할 때 필요한 상자의 수를 $y$상자라 합니다. 한 상자에 $${x}$개씩 포장하면 몇 상자가 필요한지 구하세요.` },
    { sc: 'ia18', k: [36, 45, 60, 72, 90], q0: (k) => `일정한 온도에서 압력이 $3$기압일 때 부피가 $${k / 3}\\text{cm}^{3}$인 기체가 있습니다. 압력 $x$기압과 부피 $y\\text{cm}^{3}$는 반비례합니다.`, q1: (k) => `온도가 일정할 때 압력이 $3$기압이면 부피가 $${k / 3}\\text{cm}^{3}$인 기체가 있습니다. 압력 $x$기압에 반비례하는 기체의 부피를 $y\\text{cm}^{3}$라 할 때`, q2: (k, x, y) => `온도가 일정할 때 기체의 부피 $y\\text{cm}^{3}$는 압력 $x$기압에 반비례합니다. 압력이 $3$기압일 때 부피가 $${k / 3}\\text{cm}^{3}$인 기체의 압력이 $${x}$기압일 때 부피는 몇 $\\text{cm}^{3}$인지 구하세요.` },
    { sc: 'ia19', k: [200, 300, 400, 600], q0: (k) => `길이가 $${k}$m인 철사를 똑같은 길이로 잘라 $x$개의 조각을 만들 때 한 조각의 길이를 $y$m라 합니다.`, q1: (k) => `길이가 $${k}$m인 철사를 똑같이 $x$조각으로 자를 때 한 조각의 길이를 $y$m라 할 때`, q2: (k, x, y) => `길이가 $${k}$m인 철사를 똑같이 $x$조각으로 자를 때 한 조각의 길이를 $y$m라 합니다. $${x}$조각으로 자르면 한 조각의 길이는 몇 m인지 구하세요.` },
    { sc: 'ia20', k: [48, 60, 72, 96, 120], q0: (k) => `연필 $${k}$자루를 $x$명의 학생에게 똑같이 나누어 줄 때 한 학생이 받는 연필의 수를 $y$자루라 합니다.`, q1: (k) => `연필 $${k}$자루를 $x$명에게 똑같이 나누어 줄 때 한 사람이 받는 연필을 $y$자루라 할 때`, q2: (k, x, y) => `연필 $${k}$자루를 $x$명에게 똑같이 나누어 줄 때 한 사람이 받는 연필을 $y$자루라 합니다. 한 사람이 $${y}$자루씩 받으려면 학생은 몇 명이어야 하는지 구하세요.` }
  ];
  T.push({
    id: 'prop01',
    gen(R) {
      const form = R.int(0, 2);
      const aInt = R.nz(-12, 12);
      const d = R.int(2, 12);
      const c = R.nz(-15, 15);
      const k = R.nz(-15, 15);
      const mkDir = (v) => {
        if (v === 0) return '$' + dirEq(aInt === 1 ? 2 : aInt === -1 ? -2 : aInt, 1) + '$';
        if (v === 1) return '$y=' + (R.int(0, 1) ? '' : '-') + '\\frac{x}{' + d + '}$';
        const n = R.pick([2, 3, 4, 5, 7]);
        const dd = R.pick([3, 5, 7, 11]);
        const g = H.gcd(n, dd);
        return '$' + dirEq((R.int(0, 1) ? 1 : -1) * (n / g), dd / g) + '$';
      };
      const mkNon = (v) => {
        if (v === 0) return '$y=' + H.poly([[aInt, 'x'], [c, '']]) + '$';
        if (v === 1) return '$y=' + Math.abs(c) + H.poly([[aInt, 'x']]) + '$';
        if (v === 2) return '$xy=' + k + '$';
        if (v === 3) return '$' + invEq(k, 1) + '$';
        return '$y=x^{2}' + (R.int(0, 1) ? '' : H.sign(c)) + '$';
      };
      if (form < 2) {
        const askDir = form === 0;
        const correct = askDir ? mkDir(R.int(0, 2)) : mkNon(R.int(0, 4));
        const wrongs = askDir
          ? [0, 1, 2, 3, 4].map(mkNon)
          : [mkDir(0), mkDir(1), mkDir(2), '$' + dirEq(R.pick([3, -4, 5, -7]), 1) + '$'];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: askDir
            ? `다음 중 $y$가 $x$에 정비례하는 관계식을 고르세요.`
            : `다음 중 $y$가 $x$에 정비례하지 않는 관계식을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$y$가 $x$에 정비례하면 $y=ax$ ($a \\ne 0$) 꼴이어야 하므로 조건에 맞는 식은 ${correct}이다.`
        };
      } else {
        const cnt = R.int(1, 4);
        const dirPool = [
          '$' + dirEq(R.pick([2, 3, 4, 5, 6, 7, 8, 9]), 1) + '$',
          '$' + dirEq(R.pick([-2, -3, -4, -5, -6, -7, -8]), 1) + '$',
          '$y=\\frac{x}{' + R.pick([2, 3, 4, 5, 6, 8, 10, 12]) + '}$',
          '$y=-\\frac{x}{' + R.pick([3, 5, 7, 9, 11]) + '}$'
        ];
        const nonPool = [
          '$y=' + R.int(5, 15) + '-' + R.int(2, 6) + 'x$',
          '$y=' + R.int(2, 7) + 'x-' + R.int(1, 9) + '$',
          '$xy=' + R.int(2, 15) + '$',
          '$' + invEq(R.nz(-12, 12), 1) + '$'
        ];
        const items = R.shuffle([...R.sample(dirPool, cnt), ...R.sample(nonPool, 4 - cnt)]);
        const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
        const box = items.map((s, i) => `${labels[i]}. ${s}`).join('\n');
        const ansLabels = items.map((s, i) => (dirPool.includes(s) ? labels[i] : null)).filter(Boolean);
        return {
          question: `다음 보기 중 $y$가 $x$에 정비례하는 것은 모두 몇 개인지 구하세요.\n${box}`,
          answer: cnt,
          solution: `$y=ax$ ($a \\ne 0$) 꼴인 것은 ${ansLabels.join(', ')}이므로 모두 $${cnt}$개이다.`
        };
      }
    }
  });
  ;
  T.push({
    id: 'prop03',
    gen(R) {
      const form = R.int(0, 1);
      const isDec = R.int(0, 2) === 0;
      let aTex, aPos;
      if (isDec) {
        const d = R.pick([2, 4, 5, 6, 8, 12, 15]);
        const s = R.int(0, 1) ? 1 : -1;
        aPos = s > 0;
        aTex = (s < 0 ? '-' : '') + (d / 10).toFixed(1) + 'x';
      } else {
        const n = R.nz(-15, 15);
        const d = R.pick([1, 1, 2, 3, 5, 7, 11, 12]);
        aPos = n > 0;
        aTex = H.poly([[[n, d], 'x']]);
      }
      if (form === 0) {
        const correct = aPos ? '제$1$사분면, 제$3$사분면' : '제$2$사분면, 제$4$사분면';
        const wrongs = [
          aPos ? '제$2$사분면, 제$4$사분면' : '제$1$사분면, 제$3$사분면',
          '제$1$사분면, 제$2$사분면',
          '제$3$사분면, 제$4$사분면',
          '제$1$사분면, 제$4$사분면'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `정비례 관계 $y=${aTex}$의 그래프가 지나는 사분면을 모두 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `비례상수가 ${aPos ? '양수' : '음수'}이므로 그래프는 ${correct}을 지난다.`
        };
      } else {
        const correct = aPos
          ? '$x$의 값이 증가하면 $y$의 값도 증가한다.'
          : '$x$의 값이 증가하면 $y$의 값은 감소한다.';
        const wrongs = [
          aPos ? '$x$의 값이 증가하면 $y$의 값은 감소한다.' : '$x$의 값이 증가하면 $y$의 값도 증가한다.',
          aPos ? '제$2$사분면과 제$4$사분면을 지난다.' : '제$1$사분면과 제$3$사분면을 지난다.',
          aPos ? '오른쪽 아래로 향하는 직선이다.' : '오른쪽 위로 향하는 직선이다.',
          '원점을 지나지 않는 한 쌍의 곡선이다.'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `정비례 관계 $y=${aTex}$의 그래프에 대한 설명으로 옳은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$y=ax$에서 $a${aPos ? '>0' : '<0'}$이므로 그래프는 원점을 지나고 ${correct}`
        };
      }
    }
  });
  ;
  T.push({
    id: 'prop05',
    gen(R) {
      const form = R.int(0, 2);
      if (form === 0) {
        const a = R.nz(-11, 11);
        const eq = dirEq(a, 1);
        const x0 = R.nz(-6, 6);
        const y0 = a * x0;
        const correct = `$\\left(${x0}, ${y0}\\right)$`;
        const wrongs = [
          `$\\left(${x0}, ${-y0}\\right)$`,
          `$\\left(${-x0}, ${y0}\\right)$`,
          `$\\left(${x0}, ${y0 + (a > 0 ? 1 : -1)}\\right)$`,
          `$\\left(${y0}, ${x0}\\right)$`,
          `$\\left(${x0 + 1}, ${y0}\\right)$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 중 정비례 관계 $${eq}$의 그래프 위의 점을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${eq}$에 $x=${x0}$${H.josa(String(x0), '을를')} 대입하면 $y=${y0}$이므로 점 ${correct}${H.josa(correct, '은는')} 그래프 위의 점이다.`
        };
      } else if (form === 1) {
        const n = R.nz(-5, 5);
        const d = R.pick([1, 2, 3, 4, 5]);
        const g = H.gcd(n, d);
        const an = n / g, ad = d / g;
        const k = R.nz(-5, 5);
        const xVal = k * ad;
        const yVal = k * an;
        const eq = ad === 1 ? dirEq(an, 1) : (Math.abs(an) === 1 ? xOverEq(an, ad) : dirEq(an, ad));
        const askX = R.int(0, 1) === 0;
        const ptTex = askX ? `\\left(a, ${yVal}\\right)` : `\\left(${xVal}, a\\right)`;
        const ans = askX ? xVal : yVal;
        return {
          question: `정비례 관계 $${eq}$의 그래프가 점 $${ptTex}$${H.josa(ptTex, '을를')} 지날 때, $a$의 값을 구하세요.`,
          answer: ans,
          solution: `$${eq}$에 $x=${askX ? 'a' : xVal}$, $y=${askX ? yVal : 'a'}$${H.josa(String(askX ? yVal : 'a'), '을를')} 대입하면 $a=${ans}$이다.`
        };
      } else {
        const n = R.nz(-6, 6);
        const d = R.pick([1, 2, 3, 5]);
        const g = H.gcd(n, d);
        const an = n / g, ad = d / g;
        const k = R.nz(-3, 3);
        const xVal = k * ad;
        const yVal = k * an;
        const askX = R.int(0, 1) === 0;
        const eq = dirEq(an, ad);
        const maxX = Math.max(Math.abs(xVal) + 2, 5);
        const maxY = Math.max(Math.abs(yVal) + 2, 5);
        const ans = askX ? xVal : yVal;
        return {
          question: `정비례 관계 $${eq}$의 그래프가 다음 그림과 같을 때, $b$의 값을 구하세요.`,
          figure: {
            tool: 'drawCoordPlaneK12',
            input: {
              xRange: [-maxX, maxX],
              yRange: [-maxY, maxY],
              axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
              lines: [{ m: an / ad, b: 0 }],
              dropLines: [{ x: xVal, y: yVal, toX: true, toY: true }],
              ticks: {
                x: [askX ? { val: xVal, label: 'b' } : xVal],
                y: [askX ? yVal : { val: yVal, label: 'b' }]
              }
            }
          },
          answer: ans,
          solution: `$${eq}$의 그래프가 점 $\\left(${askX ? 'b' : xVal}, ${askX ? yVal : 'b'}\\right)$${H.josa(String(askX ? yVal : 'b'), '을를')} 지나므로 대입하면 $b=${ans}$이다.`
        };
      }
    }
  });
  ;
  ;
  T.push({
    id: 'prop08',
    gen(R) {
      const form = R.int(0, 2);
      const aInt = R.nz(-15, 15);
      const d = R.int(2, 12);
      const c = R.nz(-12, 12);
      const mkInv = (v) => {
        if (v === 0) return '$' + invEq(aInt, 1) + '$';
        if (v === 1) return '$' + invEq(R.int(0, 1) ? 1 : -1, d) + '$';
        return '$xy=' + aInt + '$';
      };
      const mkNon = (v) => {
        if (v === 0) return '$' + dirEq(aInt === 1 ? 2 : aInt === -1 ? -2 : aInt, 1) + '$';
        if (v === 1) return '$y=' + (R.int(0, 1) ? '' : '-') + '\\frac{x}{' + d + '}$';
        if (v === 2) return '$y=' + H.poly([[aInt, 'x'], [c, '']]) + '$';
        const n = R.pick([3, 5, 7]), dd = R.pick([2, 4, 8]);
        return '$' + dirEq((R.int(0, 1) ? 1 : -1) * n, dd) + '$';
      };
      if (form < 2) {
        const askInv = form === 0;
        const correct = askInv ? mkInv(R.int(0, 2)) : mkNon(R.int(0, 3));
        const wrongs = askInv
          ? [0, 1, 2, 3].map(mkNon)
          : [mkInv(0), mkInv(1), mkInv(2), '$' + invEq(R.pick([5, -8, 12, -15]), 1) + '$'];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: askInv
            ? `다음 중 $y$가 $x$에 반비례하는 관계식을 고르세요.`
            : `다음 중 $y$가 $x$에 반비례하지 않는 관계식을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$y$가 $x$에 반비례하면 $y=\\frac{a}{x}$ ($a \\ne 0$) 또는 $xy=a$ 꼴이어야 하므로 조건에 맞는 식은 ${correct}이다.`
        };
      } else {
        const cnt = R.int(1, 4);
        const invPool = [
          '$' + invEq(R.pick([3, 5, 8, 12, 15]), 1) + '$',
          '$' + invEq(R.pick([-2, -4, -6, -9, -14]), 1) + '$',
          '$' + invEq(-1, R.pick([2, 3, 4, 5])) + '$',
          '$xy=' + R.pick([-10, -6, 6, 12]) + '$'
        ];
        const nonPool = [
          '$y=-\\frac{x}{' + R.pick([2, 3, 4, 5]) + '}$',
          '$y=\\frac{x}{' + R.pick([6, 7, 8, 9]) + '}$',
          '$y=' + R.pick([-5, -3, 2, 4]) + 'x+' + R.int(2, 9) + '$',
          '$' + dirEq(R.pick([-14, -9, -5, 4, 7]), 1) + '$'
        ];
        const items = R.shuffle([...R.sample(invPool, cnt), ...R.sample(nonPool, 4 - cnt)]);
        const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
        const box = items.map((s, i) => `${labels[i]}. ${s}`).join('\n');
        const ansLabels = items.map((s, i) => (invPool.includes(s) ? labels[i] : null)).filter(Boolean);
        return {
          question: `다음 보기 중 $y$가 $x$에 반비례하는 것은 모두 몇 개인지 구하세요.\n${box}`,
          answer: cnt,
          solution: `$y=\\frac{a}{x}$ ($a \\ne 0$) 꼴인 것은 ${ansLabels.join(', ')}이므로 모두 $${cnt}$개이다.`
        };
      }
    }
  });
  ;
  T.push({
    id: 'prop10',
    gen(R) {
      const form = R.int(0, 2);
      const a = R.nz(-20, 20);
      const aPos = a > 0;
      const eq = invEq(a, 1);
      if (form === 0) {
        const correct = aPos ? '제$1$사분면, 제$3$사분면' : '제$2$사분면, 제$4$사분면';
        const wrongs = [
          aPos ? '제$2$사분면, 제$4$사분면' : '제$1$사분면, 제$3$사분면',
          '제$1$사분면, 제$2$사분면',
          '제$3$사분면, 제$4$사분면',
          '제$1$사분면, 제$4$사분면'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `반비례 관계 $${eq}$의 그래프가 지나는 사분면을 모두 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$a=${a}${aPos ? '>0' : '<0'}$이므로 그래프는 ${correct}을 지나는 한 쌍의 매끄러운 곡선이다.`
        };
      } else if (form === 1) {
        const dom = R.int(0, 1) ? 'x>0' : 'x<0';
        const correct = aPos
          ? `$${dom}$인 범위에서 $x$의 값이 증가하면 $y$의 값은 감소한다.`
          : `$${dom}$인 범위에서 $x$의 값이 증가하면 $y$의 값도 증가한다.`;
        const wrongs = [
          aPos
            ? `$${dom}$인 범위에서 $x$의 값이 증가하면 $y$의 값도 증가한다.`
            : `$${dom}$인 범위에서 $x$의 값이 증가하면 $y$의 값은 감소한다.`,
          aPos ? '제$2$사분면과 제$4$사분면을 지난다.' : '제$1$사분면과 제$3$사분면을 지난다.',
          '원점을 지나는 한 쌍의 곡선이다.',
          '$x$축과 $y$축에 각각 한 점에서 만난다.'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `반비례 관계 $${eq}$의 그래프에 대한 설명으로 옳은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$a=${a}${aPos ? '>0' : '<0'}$이므로 그래프는 좌표축과 만나지 않는 한 쌍의 곡선이고, ${correct}`
        };
      } else {
        const cond = aPos ? 'a>0' : 'a<0';
        const baseP = {
          xRange: [-4, 4],
          yRange: [-4, 4],
          axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
          ticks: { x: [], y: [] }
        };
        const candPanels = [
          { ...baseP, hyperbolas: [{ k: 3 }] },
          { ...baseP, hyperbolas: [{ k: -3 }] },
          { ...baseP, lines: [{ m: 1, b: 0 }] },
          { ...baseP, lines: [{ m: -1, b: 0 }] }
        ];
        const order = R.shuffle([0, 1, 2, 3]);
        const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
        const panels = order.map((idx, i) => ({ title: labels[i], ...candPanels[idx] }));
        const targetIdx = aPos ? 0 : 1;
        const ansLabel = labels[order.indexOf(targetIdx)];
        const ch = H.choices(R, ansLabel, [...labels.filter(l => l !== ansLabel), '없음']);
        return {
          question: `다음 보기 중 반비례 관계 $y=\\frac{a}{x}$ ($${cond}$)의 그래프의 개형으로 알맞은 것을 고르세요.`,
          figure: {
            tool: 'drawCoordPlaneK07',
            input: { panels }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `반비례 관계 $y=\\frac{a}{x}$에서 $${cond}$이면 ${aPos ? '제$1$, $3$사분면' : '제$2$, $4$사분면'}을 지나는 한 쌍의 매끄러운 곡선이므로 ${ansLabel}이다.`
        };
      }
    }
  });
  ;
  T.push({
    id: 'prop12',
    gen(R) {
      const form = R.int(0, 1);
      if (form === 0) {
        const a = R.pick([-24, -18, -16, -15, -12, -9, -8, 8, 9, 12, 15, 16, 18, 24]);
        const divs = H.divisors(Math.abs(a));
        const x0 = R.pick(divs) * (R.int(0, 1) ? 1 : -1);
        const y0 = a / x0;
        const eq = invEq(a, 1);
        const correct = `$\\left(${x0}, ${y0}\\right)$`;
        const wrongs = [
          `$\\left(${x0}, ${-y0}\\right)$`,
          `$\\left(${-x0}, ${y0}\\right)$`,
          `$\\left(${x0}, ${y0 + 1}\\right)$`,
          `$\\left(${x0 + 1}, ${y0}\\right)$`,
          `$\\left(${x0}, ${a}\\right)$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 중 반비례 관계 $${eq}$의 그래프 위의 점을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${eq}$에서 $xy=${a}$이므로 $x$좌표와 $y$좌표의 곱이 $${a}$인 점은 ${correct}이다.`
        };
      } else {
        const k = R.pick([-24, -20, -18, -16, -15, -12, -10, 10, 12, 15, 16, 18, 20, 24]);
        const divs = H.divisors(Math.abs(k));
        const x0 = R.pick(divs) * (R.int(0, 1) ? 1 : -1);
        const y0 = k / x0;
        const eq = invEq(k, 1);
        const askX = R.int(0, 1) === 0;
        const negSign = R.int(0, 1) === 0;
        const ans = negSign ? -(askX ? x0 : y0) : (askX ? x0 : y0);
        const aExpr = negSign ? '-a' : 'a';
        const ptTex = askX ? `\\left(${aExpr}, ${y0}\\right)` : `\\left(${x0}, ${aExpr}\\right)`;
        return {
          question: `반비례 관계 $${eq}$의 그래프가 점 $${ptTex}$${H.josa(ptTex, '을를')} 지날 때, $a$의 값을 구하세요.`,
          answer: ans,
          solution: `$${eq}$에 점 $${ptTex}$의 좌표를 대입하면 $${aExpr} \\times ${H.par(askX ? y0 : x0)}=${k}$이므로 $a=${ans}$이다.`
        };
      }
    }
  });
  T.push({
    id: 'prop13',
    gen(R) {
      const form = R.int(0, 2);
      if (form === 0) {
        const x0 = R.nz(-9, 9);
        const y0 = R.nz(-9, 9);
        const a = x0 * y0;
        return {
          question: `반비례 관계 $y=\\frac{a}{x}$의 그래프가 점 $\\left(${x0}, ${y0}\\right)$${H.josa(String(y0), '을를')} 지날 때, 상수 $a$의 값을 구하세요.`,
          answer: a,
          solution: `$y=\\frac{a}{x}$에 $x=${x0}$, $y=${y0}$${H.josa(String(y0), '을를')} 대입하면 $a=${x0} \\times ${H.par(y0)}=${a}$이다.`
        };
      } else if (form === 1) {
        const a = R.pick([-24, -18, -12, -8, -6, 6, 8, 12, 18, 24]);
        const divs = H.divisors(Math.abs(a));
        const x1 = R.pick(divs) * (R.int(0, 1) ? 1 : -1);
        const y1 = a / x1;
        const otherDivs = divs.filter(d => d !== Math.abs(x1));
        const x2 = R.pick(otherDivs) * (R.int(0, 1) ? 1 : -1);
        const y2 = a / x2;
        const bIsX = R.int(0, 1) === 0;
        const bVal = bIsX ? x2 : y2;
        const pt2Tex = bIsX ? `\\left(b, ${y2}\\right)` : `\\left(${x2}, b\\right)`;
        const ans = a + bVal;
        return {
          question: `반비례 관계 $y=\\frac{a}{x}$의 그래프가 두 점 $\\left(${x1}, ${y1}\\right)$, $${pt2Tex}$${H.josa(pt2Tex, '을를')} 지날 때, $a+b$의 값을 구하세요. (단, $a$는 상수)`,
          answer: ans,
          solution: `점 $\\left(${x1}, ${y1}\\right)$${H.josa(String(y1), '을를')} 지나므로 $a=${x1} \\times ${H.par(y1)}=${a}$이고, 점 $${pt2Tex}$${H.josa(pt2Tex, '을를')} 대입하면 $b=${bVal}$이다. 따라서 $a+b=${ans}$이다.`
        };
      } else {
        const a = R.pick([-36, -24, -18, -12, 12, 18, 24, 36]);
        const pairs = {
          12: [[2, 6], [-3, -4]],
          18: [[3, 6], [-2, -9]],
          24: [[4, 6], [-3, -8]],
          36: [[4, 9], [-6, -6]]
        }[Math.abs(a)];
        const [[px1, py1], [px2, py2]] = pairs;
        const sgn = a > 0 ? 1 : -1;
        const x1 = px1, y1 = py1 * sgn;
        const x2 = px2, y2 = py2 * sgn;
        const askX = R.int(0, 1) === 0;
        const ans = askX ? x2 : y2;
        const mx = Math.max(Math.abs(x1), Math.abs(x2)) + 3;
        const my = Math.max(Math.abs(y1), Math.abs(y2)) + 3;
        return {
          question: `반비례 관계 $y=\\frac{a}{x}$ ($a \\ne 0$)의 그래프가 다음 그림과 같을 때, 점 $\\text{P}$의 $${askX ? 'x' : 'y'}$좌표를 구하세요. (단, $a$는 상수)`,
          figure: {
            tool: 'drawCoordPlaneK12',
            input: {
              xRange: [-mx, mx],
              yRange: [-my, my],
              axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
              hyperbolas: [{ k: a }],
              dropLines: [
                { x: x1, y: y1, toX: true, toY: true },
                { x: x2, y: y2, toX: !askX, toY: askX }
              ],
              ticks: {
                x: askX ? [x1] : [x1, x2],
                y: askX ? [y1, y2] : [y1]
              },
              points: [{ x: x2, y: y2, r: 2.5, label: 'P' }]
            }
          },
          answer: ans,
          solution: `그래프가 점 $\\left(${x1}, ${y1}\\right)$${H.josa(String(y1), '을를')} 지나므로 $a=${x1} \\times ${H.par(y1)}=${a}$이다. 따라서 $y=\\frac{${a}}{x}$에서 점 $\\text{P}$의 $${askX ? 'x' : 'y'}$좌표는 $${ans}$이다.`
        };
      }
    }
  });
  T.push({
    id: 'prop14',
    gen(R) {
      const form = R.int(0, 2);
      if (form < 2) {
        let xTex, yTex, a;
        if (form === 0) {
          const x0 = R.nz(-8, 8);
          const y0 = R.nz(-8, 8);
          xTex = String(x0);
          yTex = String(y0);
          a = x0 * y0;
        } else {
          const d = R.pick([2, 3, 4, 5]);
          const k = R.nz(-5, 5);
          const x0 = d * k;
          const yn = R.pick([-3, -2, -1, 1, 2, 3].filter(v => H.gcd(v, d) === 1));
          xTex = String(x0);
          yTex = H.frac(yn, d);
          a = k * yn;
        }
        const correct = '$' + invEq(a, 1) + '$';
        const wrongs = [
          '$' + invEq(-a, 1) + '$',
          '$' + dirEq(a, 1) + '$',
          '$' + dirEq(-a, 1) + '$',
          '$' + invEq(a + (a > 0 ? 2 : -2), 1) + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `$y$가 $x$에 반비례하고 그래프가 점 $\\left(${xTex}, ${yTex}\\right)$${H.josa(yTex, '을를')} 지날 때, $x$와 $y$ 사이의 관계식을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$y=\\frac{a}{x}$에서 $a=xy=${xTex} \\times ${H.par(yTex)}=${a}$이므로 관계식은 ${correct}이다.`
        };
      } else {
        const x0 = R.nz(-6, 6);
        const y0 = R.nz(-6, 6);
        const a = x0 * y0;
        const correct = '$' + invEq(a, 1) + '$';
        const wrongs = [
          '$' + invEq(-a, 1) + '$',
          '$' + dirEq(a, 1) + '$',
          '$' + dirEq(-a, 1) + '$',
          '$' + invEq(a + (a > 0 ? 3 : -3), 1) + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        const mx = Math.max(Math.abs(x0) + 3, 6);
        const my = Math.max(Math.abs(y0) + 3, 6);
        return {
          question: `다음 그래프가 나타내는 $x$와 $y$ 사이의 관계식을 고르세요.`,
          figure: {
            tool: 'drawCoordPlaneK12',
            input: {
              xRange: [-mx, mx],
              yRange: [-my, my],
              axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
              hyperbolas: [{ k: a }],
              dropLines: [{ x: x0, y: y0, toX: true, toY: true }],
              ticks: { x: [x0], y: [y0] }
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `원점에 대하여 대칭인 한 쌍의 곡선이므로 $y=\\frac{a}{x}$라 하고 점 $\\left(${x0}, ${y0}\\right)$${H.josa(String(y0), '을를')} 대입하면 $a=${a}$이다. 따라서 관계식은 ${correct}이다.`
        };
      }
    }
  });
  ;
  ;
  T.push({
    id: 'prop17',
    gen(R) {
      const s = R.pick(SCENES_DIR_APP);
      const a = R.pick(s.rate);
      const form = R.int(0, 2);
      if (form === 0) {
        const correct = '$' + dirEq(a, 1) + '$';
        const wrongs = [
          '$' + invEq(a, 1) + '$',
          '$y=x+' + a + '$',
          '$' + dirEq(a + 2, 1) + '$',
          '$' + dirEq(-a, 1) + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `${s.q1(a, s)}, $x$와 $y$ 사이의 관계식을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          scene: s.sc,
          solution: `$y$는 $x$에 정비례하고 비례상수가 $${a}$이므로 관계식은 ${correct}이다.`
        };
      } else if (form === 1) {
        const xVal = R.int(4, 25);
        const yVal = a * xVal;
        return {
          question: s.q2(a, xVal, yVal, s),
          answer: xVal,
          scene: s.sc,
          solution: `$x$와 $y$ 사이의 관계식은 $y=${a}x$이므로 $y=${yVal}$${H.josa(String(yVal), '을를')} 대입하면 $${yVal}=${a}x$에서 $x=${xVal}$이다.`
        };
      } else {
        const xVal = R.int(5, 20);
        const yVal = a * xVal;
        return {
          question: s.q3(a, xVal, s),
          answer: yVal,
          scene: s.sc,
          solution: `$x$와 $y$ 사이의 관계식은 $y=${a}x$이므로 $x=${xVal}$${H.josa(String(xVal), '을를')} 대입하면 $y=${a} \\times ${xVal}=${yVal}$이다.`
        };
      }
    }
  });
  ;
  ;
  T.push({
    id: 'prop20',
    gen(R) {
      const askInv = R.int(0, 1) === 0;
      const mkInv = (s) => {
        const k = R.pick(s.k);
        return { text: s.q0(k), sc: s.sc };
      };
      const mkDir = (s) => {
        const p = s.p ? R.pick(s.p) : 0;
        return { text: s.tpl(p), sc: s.sc };
      };
      if (askInv) {
        const sInv = R.pick(SCENES_INV_APP);
        const sDirs = R.sample(SCENES_DIR_YES, 4);
        const cObj = mkInv(sInv);
        const wObjs = sDirs.map(mkDir);
        const ch = H.choices(R, cObj.text, wObjs.map(o => o.text));
        return {
          question: `다음 중 두 변수 $x$와 $y$ 사이의 관계가 반비례인 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          scene: cObj.sc,
          solution: `$xy=a$ ($a \\ne 0$), 즉 $y=\\frac{a}{x}$ 꼴로 나타낼 수 있는 것은 「${cObj.text}」이다.`
        };
      } else {
        const sDir = R.pick(SCENES_DIR_YES);
        const sInvs = R.sample(SCENES_INV_APP, 4);
        const cObj = mkDir(sDir);
        const wObjs = sInvs.map(mkInv);
        const ch = H.choices(R, cObj.text, wObjs.map(o => o.text));
        return {
          question: `다음 중 두 변수 $x$와 $y$ 사이의 관계가 반비례가 아닌 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          scene: cObj.sc,
          solution: `「${cObj.text}」에서 $y$는 $x$에 정비례하므로 반비례 관계가 아니다.`
        };
      }
    }
  });
  ;
  ;
  return {
    unit: 'm1_prop',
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

  function dirEq(n, d = 1) {
    return 'y=' + H.poly([[[n, d], 'x']]);
  }
  function invEq(n, d = 1) {
    if (d < 0) { n = -n; d = -d; }
    const g = H.gcd(n, d) || 1;
    n /= g; d /= g;
    const sign = n < 0 ? '-' : '';
    const absN = Math.abs(n);
    const den = d === 1 ? 'x' : d + 'x';
    return 'y=' + sign + '\\frac{' + absN + '}{' + den + '}';
  }
  function ptTex(x, y) {
    return '\\left(' + x + ', ' + y + '\\right)';
  }

  ;

  ;

  ;

  ;


  ;


  ;


  ;


  T.push({
    id: 'h6prop04',
    gen(R) {
      const mode = R.int(0, 2);
      const aPool = [-48, -36, -24, -18, -16, -12, 12, 16, 18, 24, 36, 48];
      const a = R.pick(aPool);
      const divs = H.divisors(Math.abs(a));
      const xs = [];
      for (const d of divs) xs.push(d, -d);
      if (mode === 0) {
        const onCurve = R.pick([true, false]);
        const pick5 = R.sample(xs, 5);
        const ptsOn = pick5.map(x => ptTex(x, a / x));
        const ptsOff = pick5.map((x, i) => ptTex(x, i % 2 === 0 ? -(a / x) : a / x + 2));
        const eq = invEq(a, 1);
        const correct = '$' + (onCurve ? ptsOn[0] : ptsOff[0]) + '$';
        const wrongs = (onCurve ? ptsOff.slice(0, 4) : ptsOn.slice(0, 4)).map(s => '$' + s + '$');
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 중 반비례 관계 $${eq}$의 그래프 위의 점${onCurve ? '인' : '이 아닌'} 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `반비례 관계 $${eq}$의 그래프 위의 점은 $x$좌표와 $y$좌표의 곱이 $${a}$이어야 한다. 따라서 조건에 맞는 점은 ${correct}이다.`
        };
      }
      if (mode === 1) {
        const [x1, x2, x3] = R.sample(xs, 3);
        const y1 = a / x1, y2 = a / x2, y3 = a / x3;
        const ans = a + y2 + x3;
        const p1 = ptTex(x1, y1), p2 = `\\left(${x2}, b\\right)`, p3 = `\\left(c, ${y3}\\right)`;
        return {
          question: `반비례 관계 $y=\\frac{a}{x}$의 그래프가 세 점 $${p1}$, $${p2}$, ${H.m(p3, '을를')} 지날 때, $a+b+c$의 값을 구하세요. (단, $a$는 상수)`,
          answer: ans,
          solution: `점 ${H.m(p1, '을를')} 지나므로 $a=${x1}\\times${H.par(y1)}=${a}$이다. 따라서 $b=\\frac{${a}}{${x2}}=${y2}$, $c=\\frac{${a}}{${y3}}=${x3}$이므로 $a+b+c=${ans}$이다.`
        };
      }
      const k = R.int(1, 5);
      const c1 = R.int(1, 4);
      const c2 = R.nz(-4, 4);
      const aVal = c1 * c2 * k * k;
      const pt = `\\left(${H.poly([[c1, 'k']])}, ${H.poly([[c2, 'k']])}\\right)`;
      const prodCoeff = c1 * c2;
      const lhsTex = prodCoeff === 1 ? 'k^{2}' : prodCoeff === -1 ? '-k^{2}' : `${prodCoeff}k^{2}`;
      return {
        question: `$x>0$일 때, 반비례 관계 $${invEq(aVal, 1)}$의 그래프가 점 ${H.m(pt, '을를')} 지날 때, 양수 $k$의 값을 구하세요.`,
        answer: k,
        solution: `반비례 관계 $${invEq(aVal, 1)}$에서 $xy=${aVal}$이므로 $\\left(${H.poly([[c1, 'k']])}\\right)\\times\\left(${H.poly([[c2, 'k']])}\\right)=${aVal}$, 즉 $${lhsTex}=${aVal}$이다. 따라서 $k^{2}=${k * k}$이고 $k>0$이므로 $k=${k}$이다.`
      };
    }
  });


  ;


  T.push({
    id: 'h6prop06',
    gen(R) {
      const scPool = [
        ['직사각형의 넓이', '직사각형의 넓이', '제곱센티미터', '가로의 길이', 'cm', '세로의 길이', 'cm', [24, 36, 48, 60, 72, 96, 120, 144]],
        ['사탕 나누기', '사탕의 전체 개수', '개', '학생 수', '명', '한 명이 받는 사탕의 수', '개', [36, 48, 60, 72, 90, 120, 180]],
        ['물통 채우기', '물통의 용량', 'L', '매분 넣는 물의 양', 'L', '가득 채우는 데 걸리는 시간', '분', [60, 90, 120, 180, 240, 300, 360]],
        ['책 읽기', '책의 전체 쪽수', '쪽', '하루에 읽는 쪽수', '쪽', '다 읽는 데 걸리는 날수', '일', [120, 150, 180, 240, 300, 360]],
        ['거리와 시간', '두 지점 사이의 거리', 'km', '시속', 'km', '걸리는 시간', '시간', [60, 80, 120, 180, 240, 300]],
        ['리본 자르기', '리본의 전체 길이', 'cm', '자른 조각의 수', '개', '한 조각의 길이', 'cm', [60, 72, 90, 120, 180, 240]]
      ];
      const sc = R.pick(scPool);
      const [title, totName, totUnit, xName, xUnit, yName, yUnit, totals] = sc;
      const A = R.pick(totals);
      const divs = H.divisors(A).filter(d => d > 1 && d < A);
      const x1 = R.pick(divs);
      const y1 = A / x1;
      const otherDivs = divs.filter(d => d !== x1);
      const x2 = R.pick(otherDivs);
      const y2 = A / x2;
      const mode = R.int(0, 2);
      if (mode === 0) {
        return {
          scene: title,
          question: `${totName}${H.josa(totName, '이가')} 일정할 때, ${xName} $x$${xUnit}${H.josa(xUnit, '과와')} ${yName} $y$${yUnit}${H.josa(yUnit, '은는')} 반비례한다. $x=${x1}$일 때 $y=${y1}$이라면, $x=${x2}$일 때 $y$의 값을 구하세요.`,
          answer: y2,
          solution: `$x$와 $y$가 반비례하므로 $xy=${x1}\\times ${y1}=${A}$이다. 따라서 $x=${x2}$일 때 $y=\\frac{${A}}{${x2}}=${y2}$이다.`
        };
      }
      if (mode === 1) {
        return {
          scene: title,
          question: `${totName}${H.josa(totName, '이가')} $${A}$${totUnit}일 때, ${xName} $x$${xUnit}${H.josa(xUnit, '과와')} ${yName} $y$${yUnit} 사이의 관계에서 ${yName}${H.josa(yName, '이가')} $${y2}$${yUnit}${H.josa(yUnit, '이가')} 되려면 $x$의 값은 얼마이어야 하는지 구하세요.`,
          answer: x2,
          solution: `$x$와 $y$ 사이의 관계식은 $y=\\frac{${A}}{x}$이다. ${H.m('y=' + y2, '을를')} 대입하면 $${y2}=\\frac{${A}}{x}$이므로 $x=${x2}$이다.`
        };
      }
      const diffY = Math.abs(y1 - y2);
      const sumY = y1 + y2;
      const askSum = R.pick([true, false]);
      const ans = askSum ? sumY : diffY;
      return {
        scene: title,
        question: `${totName}${H.josa(totName, '이가')} $${A}$${totUnit}${H.josa(totUnit, '으로')} 일정할 때, ${xName} $x$${xUnit}에 대한 ${yName} $y$${yUnit}${H.josa(yUnit, '은는')} 반비례한다. $x=${x1}$일 때의 $y$의 값을 $p$, $x=${x2}$일 때의 $y$의 값을 $q$라 할 때, $${askSum ? 'p+q' : '\\left|p-q\\right|'}$의 값을 구하세요.`,
        answer: ans,
        solution: `관계식 $y=\\frac{${A}}{x}$에서 $x=${x1}$일 때 $p=${y1}$이고, $x=${x2}$일 때 $q=${y2}$이다. 따라서 $${askSum ? 'p+q' : '\\left|p-q\\right|'}=${ans}$이다.`
      };
    }
  });


  T.push({
    id: 'h6prop07',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const pairs = [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7], [3, 7], [4, 7], [5, 6], [5, 7]];
        const [p0, q0] = R.pick(pairs);
        const swap = R.pick([true, false]);
        const p = swap ? q0 : p0, q = swap ? p0 : q0;
        const g = R.int(4, 12);
        const tA = g * p, tB = g * q;
        const m = R.int(2, 6);
        const xRot = q * m, yRot = p * m;
        const askB = R.pick([true, false]);
        return {
          scene: '맞물려 도는 톱니바퀴',
          question: `톱니의 수가 각각 $${tA}$개, $${tB}$개인 두 톱니바퀴 $A$, $B$가 서로 맞물려 돌고 있다. $A$가 $x$바퀴 회전할 때 $B$는 $y$바퀴 회전한다고 하자. ${askB ? `$A$가 $${xRot}$바퀴 회전할 때, $B$는 몇 바퀴 회전하는지` : `$B$가 $${yRot}$바퀴 회전할 때, $A$는 몇 바퀴 회전하는지`} 구하세요.`,
          answer: askB ? yRot : xRot,
          solution: `맞물려 돌아간 톱니의 수가 같으므로 $${tA}x=${tB}y$, 즉 $${dirEq(p, q)}$이다. 따라서 ${askB ? `${H.m('x=' + xRot, '을를')} 대입하면 $y=${yRot}$` : `${H.m('y=' + yRot, '을를')} 대입하면 $x=${xRot}$`}이다.`
        };
      }
      const scPool = [
        ['수도꼭지 물 받기', '물을 받는 시간', '분', '받은 물의 양', 'L', 3, 9, 1, '매분', '씩 일정하게 물을 받는 물통'],
        ['자동차 주행', '달린 시간', '시간', '달린 거리', 'km', 50, 90, 10, '시속', '로 일정하게 달리는 자동차'],
        ['철사 무게', '철사의 길이', 'm', '철사의 무게', 'g', 15, 45, 5, '$1$m의 무게가', '인 철사'],
        ['양초 타기', '양초가 탄 시간', '분', '줄어든 양초의 길이', 'mm', 2, 8, 1, '$1$분에', '씩 일정하게 타서 줄어드는 양초'],
        ['페인트 칠하기', '칠한 벽의 넓이', '제곱미터', '사용한 페인트의 양', 'mL', 150, 400, 50, '$1$제곱미터의 벽을 칠하는 데 페인트', '가 필요한 작업'],
        ['사과 구매', '사과의 개수', '개', '사과의 전체 가격', '원', 800, 1500, 100, '$1$개에', '인 사과를 사는 가게']
      ];
      const sc = R.pick(scPool);
      const [title, xName, xUnit, yName, yUnit, aMin, aMax, aStep, pre, post] = sc;
      const a = aMin === aMax ? aMin : R.int(Math.ceil(aMin / aStep), Math.floor(aMax / aStep)) * aStep;
      const x1 = R.int(4, 18);
      const y1 = a * x1;
      if (mode === 1) {
        return {
          scene: title,
          question: `${pre} $${a}$${yUnit}${post}에서 ${xName} $x$${xUnit}에 대한 ${yName}${H.josa(yName, '을를')} $y$${yUnit}라 할 때, ${yName}${H.josa(yName, '이가')} $${y1}$${yUnit}일 때의 $x$의 값을 구하세요.`,
          answer: x1,
          solution: `$x$와 $y$ 사이의 관계식은 $y=${a}x$이다. ${H.m('y=' + y1, '을를')} 대입하면 $${y1}=${a}x$에서 $x=${x1}$이다.`
        };
      }
      const x2 = x1 + R.int(2, 7);
      const y2 = a * x2;
      return {
        scene: title,
        question: `${pre} $${a}$${yUnit}${post}에서 ${xName} $x$${xUnit}에 대한 ${yName}${H.josa(yName, '을를')} $y$${yUnit}라 하자. $x=${x1}$일 때의 $y$의 값과 $x=${x2}$일 때의 $y$의 값의 차는 몇 ${yUnit}인지 구하세요.`,
        answer: y2 - y1,
        solution: `관계식 $y=${a}x$에서 $x=${x1}$일 때 $y=${y1}$이고, $x=${x2}$일 때 $y=${y2}$이므로 두 값의 차는 $${y2}-${y1}=${y2 - y1}$${yUnit}이다.`
      };
    }
  });

  return {
    unit: 'm1_prop',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h6prop04","h6prop06","h6prop07"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  const dirEq = (n, d = 1) => 'y=' + H.poly([[[n, d], 'x']]);
  const invEq = (n, d = 1) => {
    if (d < 0) { n = -n; d = -d; }
    const g = H.gcd(n, d) || 1; n /= g; d /= g;
    const den = d === 1 ? 'x' : d + 'x';
    return 'y=' + (n < 0 ? '-' : '') + '\\frac{' + Math.abs(n) + '}{' + den + '}';
  };
  const ptTex = (x, y) => '\\left(' + x + ', ' + y + '\\right)';

  ;

  const SC_DIR = [
    ['연필 구매', '연필', '자루', '가격', '원', 400, 900, 100, '한 자루에', '인 연필'],
    ['공책 구매', '공책', '권', '가격', '원', 800, 1500, 100, '한 권에', '인 공책'],
    ['지우개 구매', '지우개', '개', '가격', '원', 300, 700, 100, '한 개에', '인 지우개'],
    ['음료수 총량', '음료수', '병', '총량', 'mL', 200, 500, 50, '한 병에', '가 들어 있는 음료수'],
    ['우유 총량', '우유', '팩', '총량', 'mL', 200, 1000, 100, '한 팩에', '가 들어 있는 우유'],
    ['생수 총량', '생수', '병', '총량', 'L', 1, 3, 1, '한 병에', '가 들어 있는 생수'],
    ['정수기 물', '시간', '분', '물의 양', 'L', 2, 8, 1, '매분', '의 물이 나오는 정수기에서'],
    ['호스 물', '시간', '분', '물의 양', 'L', 15, 45, 5, '매분', '의 물이 나오는 호스에서'],
    ['수조 채우기', '시간', '분', '채워진 물의 양', 'L', 4, 12, 1, '매분', '씩 물을 넣을 때'],
    ['걷기 이동', '시간', '시간', '달린 거리', 'km', 4, 8, 1, '시속', '의 속력으로 걸을 때'],
    ['자전거 이동', '시간', '시간', '달린 거리', 'km', 12, 24, 2, '시속', '의 속력으로 자전거를 탈 때'],
    ['자동차 연비', '휘발유', 'L', '달리는 거리', 'km', 10, 18, 1, '휘발유 $1$L로', '를 달리는 자동차에서'],
    ['정삼각형 둘레', '한 변의 길이', 'cm', '둘레의 길이', 'cm', 3, 3, 1, '한 변의 길이가 $1$cm일 때 둘레가', '인 정삼각형에서'],
    ['정사각형 둘레', '한 변의 길이', 'cm', '둘레의 길이', 'cm', 4, 4, 1, '한 변의 길이가 $1$cm일 때 둘레가', '인 정사각형에서'],
    ['정오각형 둘레', '한 변의 길이', 'cm', '둘레의 길이', 'cm', 5, 5, 1, '한 변의 길이가 $1$cm일 때 둘레가', '인 정오각형에서'],
    ['정육각형 둘레', '한 변의 길이', 'cm', '둘레의 길이', 'cm', 6, 6, 1, '한 변의 길이가 $1$cm일 때 둘레가', '인 정육각형에서'],
    ['정팔각형 둘레', '한 변의 길이', 'cm', '둘레의 길이', 'cm', 8, 8, 1, '한 변의 길이가 $1$cm일 때 둘레가', '인 정팔각형에서'],
    ['사과 상자 무게', '사과 상자', '상자', '전체 무게', 'kg', 3, 10, 1, '한 상자에', '인 사과 상자'],
    ['귤 상자 무게', '귤 상자', '상자', '전체 무게', 'kg', 2, 8, 1, '한 상자에', '인 귤 상자'],
    ['쌀 포대 무게', '쌀 포대', '포대', '전체 무게', 'kg', 10, 20, 5, '한 포대에', '인 쌀'],
    ['입장권 구매', '입장권', '장', '금액', '원', 2000, 6000, 500, '한 장에', '인 입장권'],
    ['영화표 구매', '영화표', '장', '금액', '원', 8000, 12000, 1000, '한 장에', '인 영화표'],
    ['버스 요금', '탑승 인원', '명', '요금', '원', 1000, 1500, 100, '한 명당', '인 버스에서'],
    ['색종이 묶음', '색종이', '묶음', '장수', '장', 15, 30, 5, '한 묶음에', '인 색종이'],
    ['초콜릿 열량', '초콜릿', '개', '열량', 'kcal', 40, 80, 10, '한 개에', '인 초콜릿'],
    ['사탕 봉지', '사탕', '봉지', '개수', '개', 12, 24, 2, '한 봉지에', '씩 들어 있는 사탕'],
    ['페인트 넓이', '페인트', 'L', '칠하는 넓이', 'm^{2}', 5, 12, 1, '$1$L로', '를 칠할 수 있는 페인트'],
    ['프린터 인쇄', '시간', '분', '인쇄 매수', '장', 15, 35, 5, '$1$분에', '을 인쇄하는 프린터에서'],
    ['철사 무게', '길이', 'm', '무게', 'g', 20, 60, 5, '$1$m의 무게가', '인 철사에서'],
    ['리본 가격', '길이', 'm', '가격', '원', 500, 1200, 100, '$1$m에', '인 리본에서'],
    ['볼펜 구매', '볼펜', '자루', '가격', '원', 600, 1200, 100, '한 자루에', '인 볼펜'],
    ['파일 구매', '파일', '개', '가격', '원', 500, 1000, 100, '한 개에', '인 파일']
  ];

  const SC_INV = [
    ['밧줄 나누기', '밧줄의 길이', 'cm', '사람 수', '명', '한 명이 갖는 길이', 'cm', [120, 180, 240, 300, 360, 420]],
    ['끈 나누기', '끈의 길이', 'cm', '도막 수', '도막', '한 도막의 길이', 'cm', [100, 150, 200, 250, 300, 400]],
    ['리본 나누기', '리본의 길이', 'cm', '조각 수', '조각', '한 조각의 길이', 'cm', [90, 120, 160, 180, 240, 320]],
    ['빵 나누기', '빵의 무게', 'g', '조각 수', '조각', '한 조각의 무게', 'g', [240, 300, 360, 420, 480, 600]],
    ['케이크 나누기', '케이크의 무게', 'g', '사람 수', '명', '한 명이 먹는 무게', 'g', [360, 450, 540, 600, 720, 900]],
    ['수박 나누기', '수박의 무게', 'g', '조각 수', '조각', '한 조각의 무게', 'g', [1200, 1500, 1800, 2400, 3000]],
    ['직사각형 넓이', '넓이', 'cm^{2}', '가로의 길이', 'cm', '세로의 길이', 'cm', [36, 48, 60, 72, 90, 120]],
    ['텃밭 넓이', '넓이', 'm^{2}', '가로의 길이', 'm', '세로의 길이', 'm', [24, 36, 48, 60, 80, 100]],
    ['꽃밭 넓이', '넓이', 'm^{2}', '가로의 길이', 'm', '세로의 길이', 'm', [30, 40, 50, 60, 75, 90]],
    ['수조 채우기', '수조의 용량', 'L', '매분 넣는 물의 양', 'L', '걸리는 시간', '분', [120, 160, 180, 200, 240, 300]],
    ['물탱크 채우기', '물탱크의 용량', 'L', '매분 넣는 물의 양', 'L', '걸리는 시간', '분', [200, 240, 300, 360, 400, 480]],
    ['수영장 물 채우기', '수영장의 용량', 'L', '매분 넣는 물의 양', 'L', '걸리는 시간', '분', [300, 360, 450, 500, 600]],
    ['자전거 등교', '집에서 학교까지의 거리', 'm', '속력', 'm/분', '걸리는 시간', '분', [1200, 1500, 1800, 2000, 2400, 3000]],
    ['도보 이동', '공원까지의 거리', 'm', '속력', 'm/분', '걸리는 시간', '분', [600, 800, 900, 1200, 1500]],
    ['기차 이동', '두 역 사이의 거리', 'km', '시속', 'km', '걸리는 시간', '시간', [120, 180, 240, 300, 360, 420]],
    ['자동차 여행', '두 도시 사이의 거리', 'km', '시속', 'km', '걸리는 시간', '시간', [100, 120, 150, 180, 200, 240]],
    ['기체의 부피', '압력과 부피의 곱', '', '압력', '기압', '부피', 'cm^{3}', [60, 90, 120, 150, 180, 240]],
    ['사탕 나누기', '사탕의 개수', '개', '학생 수', '명', '한 명이 받는 개수', '개', [48, 60, 72, 84, 96, 120]],
    ['초콜릿 나누기', '초콜릿의 개수', '개', '상자 수', '상자', '한 상자에 담는 개수', '개', [36, 48, 60, 72, 90, 108]],
    ['쿠키 포장', '쿠키의 개수', '개', '봉지 수', '봉지', '한 봉지에 담는 개수', '개', [40, 60, 80, 100, 120]],
    ['귤 나누기', '귤의 개수', '개', '바구니 수', '바구니', '한 바구니에 담는 개수', '개', [50, 60, 80, 90, 120]],
    ['공책 나누기', '공책의 권수', '권', '모둠 수', '모둠', '한 모둠이 받는 권수', '권', [30, 36, 48, 60, 72]],
    ['책 읽기', '책의 전체 쪽수', '쪽', '하루에 읽는 쪽수', '쪽', '다 읽는 데 걸리는 날수', '일', [120, 150, 180, 200, 240, 300]],
    ['문제집 풀기', '전체 문제 수', '문제', '하루에 푸는 문제 수', '문제', '다 푸는 데 걸리는 날수', '일', [90, 120, 150, 180, 240]],
    ['음료수 나누기', '음료수의 양', 'mL', '컵의 수', '개', '한 컵에 담는 양', 'mL', [600, 800, 1000, 1200, 1500, 1800]],
    ['주스 나누기', '주스의 양', 'mL', '사람 수', '명', '한 명이 마시는 양', 'mL', [500, 600, 900, 1000, 1200]],
    ['페인트 분담', '칠할 벽의 넓이', 'm^{2}', '사람 수', '명', '한 명이 칠하는 넓이', 'm^{2}', [36, 48, 60, 72, 90]],
    ['사과 수확', '수확할 사과의 수', '개', '일하는 시간', '시간', '한 시간에 수확하는 개수', '개', [120, 150, 180, 240, 300]],
    ['종이 학 접기', '접을 종이학의 수', '개', '사람 수', '명', '한 명이 접는 개수', '개', [60, 80, 100, 120, 150]],
    ['회비 분담', '모아야 할 금액', '원', '참여 인원', '명', '한 명이 내는 금액', '원', [12000, 18000, 24000, 30000, 36000]],
    ['선물 비용 분담', '선물 가격', '원', '친구 수', '명', '한 명이 내는 금액', '원', [15000, 20000, 24000, 30000]],
    ['타일 붙이기', '붙일 타일의 수', '장', '하루에 붙이는 장수', '장', '걸리는 날수', '일', [80, 100, 120, 150, 180]]
  ];


  ;


  ;


  ;


  ;


  ;


  T.push({
    id: 'propx06',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const p = R.nz(-5, 5), q = R.int(1, 3);
        if (H.gcd(p, q) !== 1) return this.gen(R);
        const eq = dirEq(p, q);
        const onCurve = R.pick([true, false]);
        const ms = R.sample([-4, -3, -2, -1, 1, 2, 3, 4], 5);
        const ptsOn = ms.map(m => ptTex(q * m, p * m));
        const ptsOff = ms.map((m, i) => ptTex(q * m, p * m + (i % 2 === 0 ? 1 : -2)));
        const correct = '$' + (onCurve ? ptsOn[0] : ptsOff[0]) + '$';
        const wrongs = (onCurve ? ptsOff.slice(0, 4) : ptsOn.slice(0, 4)).map(s => '$' + s + '$');
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 중 정비례 관계 $${eq}$의 그래프 위의 점${onCurve ? '인' : '이 아닌'} 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${eq}$에 각 점의 $x$좌표와 $y$좌표를 대입했을 때 등식이 성립${onCurve ? '하는' : '하지 않는'} 점은 ${correct}이다.`
        };
      }
      if (mode === 1) {
        const a = R.nz(-6, 6);
        const k = R.nz(-5, 5);
        const c = (a - 1) * k;
        const pt = `\\left(k, ${H.poly([[1, 'k'], [c, '']])}\\right)`;
        return {
          question: `정비례 관계 $${dirEq(a)}$의 그래프가 점 $${pt}$${H.josa(pt, '을를')} 지날 때, 수 $k$의 값을 구하세요.`,
          answer: k,
          solution: `$${dirEq(a)}$에 $x=k$, $y=${H.poly([[1, 'k'], [c, '']])}$${H.josa(c, '을를')} 대입하면 $${H.poly([[1, 'k'], [c, '']])}=${H.poly([[a, 'k']])}$이므로 $${a - 1}k=${c}$에서 $k=${k}$이다.`
        };
      }
      const p = R.nz(-5, 5), q = R.int(2, 5);
      if (H.gcd(p, q) !== 1) return this.gen(R);
      const m1 = R.nz(-3, 3);
      const x0 = m1, y0 = p * m1;
      const ans = p;
      return {
        question: `정비례 관계 $y=ax$의 그래프가 점 $\\left(${x0}, \\frac{${y0}}{${q}}\\right)$${H.josa(q, '을를')} 지날 때, $${q}a$의 값을 구하세요. (단, $a$는 상수)`,
        answer: ans,
        solution: `$y=ax$에 $x=${x0}$, $y=\\frac{${y0}}{${q}}$${H.josa(q, '을를')} 대입하면 $\\frac{${y0}}{${q}}=${x0}a$이므로 $a=${H.frac(p, q)}$이다. 따라서 $${q}a=${ans}$이다.`
      };
    }
  });


  T.push({
    id: 'propx07',
    gen(R) {
      const sc = R.pick(SC_INV);
      const [title, totName, totUnit, xName, xUnit, yName, yUnit, totals] = sc;
      const A = R.pick(totals);
      const divs = H.divisors(A).filter(d => d > 1 && d < A);
      const x1 = R.pick(divs);
      const y1 = A / x1;
      const otherDivs = divs.filter(d => d !== x1);
      const x2 = R.pick(otherDivs);
      const y2 = A / x2;
      const mode = R.int(0, 2);
      if (mode === 0) {
        return {
          scene: title,
          question: `${totName}${H.josa(totName, '이가')} 일정할 때, ${xName} $x$${xUnit}${H.josa(xUnit, '과와')} ${yName} $y$${yUnit}는 반비례한다. $x=${x1}$일 때 $y=${y1}$이라면, $x=${x2}$일 때 $y$의 값을 구하세요.`,
          answer: y2,
          solution: `$x$와 $y$가 반비례하므로 $xy=${x1}\\times ${y1}=${A}$이다. 따라서 $x=${x2}$일 때 $y=\\frac{${A}}{${x2}}=${y2}$이다.`
        };
      }
      if (mode === 1) {
        return {
          scene: title,
          question: `${totName}${H.josa(totName, '이가')} $${A}$${totUnit}일 때, ${xName} $x$${xUnit}${H.josa(xUnit, '과와')} ${yName} $y$${yUnit} 사이의 관계에서 ${yName}${H.josa(yName, '이가')} $${y2}$${yUnit}가 되려면 ${xName}${H.josa(xName, '은는')} 몇 ${xUnit}이어야 하는지 구하세요.`,
          answer: x2,
          solution: `$x$와 $y$ 사이의 관계식은 $y=\\frac{${A}}{x}$이다. $y=${y2}$${H.josa(y2, '을를')} 대입하면 $${y2}=\\frac{${A}}{x}$이므로 $x=${x2}$이다.`
        };
      }
      const diffY = Math.abs(y1 - y2);
      const sumY = y1 + y2;
      const askSum = R.pick([true, false]);
      const ans = askSum ? sumY : diffY;
      return {
        scene: title,
        question: `${totName}${H.josa(totName, '이가')} $${A}$${totUnit}로 일정할 때, ${xName} $x$${xUnit}에 대한 ${yName} $y$${yUnit}는 반비례한다. $x=${x1}$일 때의 $y$의 값을 $p$, $x=${x2}$일 때의 $y$의 값을 $q$라 할 때, $${askSum ? 'p+q' : '\\left|p-q\\right|'}$의 값을 구하세요.`,
        answer: ans,
        solution: `관계식 $y=\\frac{${A}}{x}$에서 $x=${x1}$일 때 $p=${y1}$이고, $x=${x2}$일 때 $q=${y2}$이다. 따라서 $${askSum ? 'p+q' : '\\left|p-q\\right|'}=${ans}$이다.`
      };
    }
  });


  T.push({
    id: 'propx08',
    gen(R) {
      const mode = R.int(0, 2);
      const aPool = [-48, -36, -30, -24, -20, -18, -16, -12, 12, 16, 18, 20, 24, 30, 36, 48];
      const a = R.pick(aPool);
      const divs = H.divisors(Math.abs(a));
      const xs = [];
      for (const d of divs) { xs.push(d, -d); }
      const pick3 = R.sample(xs, 3);
      const [x1, x2, x3] = pick3;
      const y1 = a / x1, y2 = a / x2, y3 = a / x3;
      if (mode === 0) {
        const ans = y2 + x3;
        return {
          question: `$y$가 $x$에 반비례할 때, $x=${x1}$이면 $y=${y1}$이다. $x=${x2}$일 때의 $y$의 값을 $p$, $y=${y3}$일 때의 $x$의 값을 $q$라 할 때, $p+q$의 값을 구하세요.`,
          answer: ans,
          solution: `반비례 관계식을 $y=\\frac{a}{x}$라 하면 $a=xy=${x1}\\times${H.par(y1)}=${a}$이다. $x=${x2}$일 때 $p=\\frac{${a}}{${x2}}=${y2}$이고, $y=${y3}$일 때 $q=\\frac{${a}}{${y3}}=${x3}$이므로 $p+q=${ans}$이다.`
        };
      }
      if (mode === 1) {
        const ans = a + y2;
        return {
          question: `반비례 관계 $y=\\frac{a}{x}$의 그래프가 두 점 $${ptTex(x1, y1)}$, $\\left(${x2}, b\\right)$${H.josa(ptTex(x2, 'b'), '을를')} 지날 때, $a+b$의 값을 구하세요. (단, $a$는 상수)`,
          answer: ans,
          solution: `그래프가 점 $${ptTex(x1, y1)}$${H.josa(ptTex(x1, y1), '을를')} 지나므로 $a=${x1}\\times${H.par(y1)}=${a}$이다. 또한 점 $\\left(${x2}, b\\right)$${H.josa(ptTex(x2, 'b'), '을를')} 지나므로 $b=\\frac{${a}}{${x2}}=${y2}$이다. 따라서 $a+b=${ans}$이다.`
        };
      }
      const p = R.nz(-5, 5), q = R.int(2, 5);
      if (H.gcd(p, q) !== 1) return this.gen(R);
      const x0 = q * R.nz(-4, 4);
      const aFrac = (x0 / q) * p;
      const xTarget = R.pick(H.divisors(Math.abs(aFrac))) * R.pick([1, -1]);
      const yTarget = aFrac / xTarget;
      return {
        question: `$y$가 $x$에 반비례하고 그 그래프가 점 $\\left(${x0}, ${H.frac(p, q)}\\right)$${H.josa(q, '을를')} 지날 때, 이 그래프 위의 점 $\\left(${xTarget}, k\\right)$에서 $k$의 값을 구하세요.`,
        answer: yTarget,
        solution: `$y=\\frac{a}{x}$에 $x=${x0}$, $y=${H.frac(p, q)}$${H.josa(q, '을를')} 대입하면 $a=${x0}\\times${H.par(H.frac(p, q))}=${aFrac}$이다. 따라서 $y=${invEq(aFrac)}$에 $x=${xTarget}$${H.josa(xTarget, '을를')} 대입하면 $k=${yTarget}$이다.`
      };
    }
  });


  ;


  T.push({
    id: 'propx10',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const g = R.int(4, 12);
        const p = R.int(2, 7), q = R.int(2, 7);
        if (p === q || H.gcd(p, q) !== 1) return this.gen(R);
        const tA = g * p, tB = g * q;
        const m = R.int(2, 6);
        const xRot = q * m, yRot = p * m;
        const askB = R.pick([true, false]);
        return {
          scene: '맞물려 도는 톱니바퀴',
          question: `톱니의 수가 각각 $${tA}$, $${tB}$인 두 톱니바퀴 $\\text{A}$, $\\text{B}$가 서로 맞물려 돌고 있다. $\\text{A}$가 $x$바퀴 회전할 때 $\\text{B}$는 $y$바퀴 회전한다고 하자. ${askB ? `$\\text{A}$가 $${xRot}$바퀴 회전할 때, $\\text{B}$는 몇 바퀴 회전하는지` : `$\\text{B}$가 $${yRot}$바퀴 회전할 때, $\\text{A}$는 몇 바퀴 회전하는지`} 구하세요.`,
          answer: askB ? yRot : xRot,
          solution: `맞물려 돌아간 톱니의 수가 같으므로 $${tA}x=${tB}y$, 즉 $${dirEq(p, q)}$이다. 따라서 ${askB ? `$x=${xRot}$을 대입하면 $y=${yRot}$` : `$y=${yRot}$을 대입하면 $x=${xRot}$`}이다.`
        };
      }
      const sc = R.pick(SC_DIR);
      const [title, xName, xUnit, yName, yUnit, aMin, aMax, aStep, pre, post] = sc;
      const a = aMin === aMax ? aMin : R.int(Math.ceil(aMin / aStep), Math.floor(aMax / aStep)) * aStep;
      const x1 = R.int(4, 18);
      const y1 = a * x1;
      if (mode === 1) {
        return {
          scene: title,
          question: `${pre} $${a}$${yUnit}${post}에서 ${xName} $x$${xUnit}에 대한 ${yName}${H.josa(yName, '을를')} $y$${yUnit}라 할 때, ${yName}${H.josa(yName, '이가')} $${y1}$${yUnit}일 때의 $x$의 값을 구하세요.`,
          answer: x1,
          solution: `$x$와 $y$ 사이의 관계식은 $y=${a}x$이다. $y=${y1}$${H.josa(y1, '을를')} 대입하면 $${y1}=${a}x$에서 $x=${x1}$이다.`
        };
      }
      const x2 = x1 + R.int(2, 7);
      const y2 = a * x2;
      return {
        scene: title,
        question: `${pre} $${a}$${yUnit}${post}에서 ${xName} $x$${xUnit}에 대한 ${yName}${H.josa(yName, '을를')} $y$${yUnit}라 하자. $x=${x1}$일 때의 $y$의 값과 $x=${x2}$일 때의 $y$의 값의 차는 몇 ${yUnit}인지 구하세요.`,
        answer: y2 - y1,
        solution: `관계식 $y=${a}x$에서 $x=${x1}$일 때 $y=${y1}$이고, $x=${x2}$일 때 $y=${y2}$이므로 두 값의 차는 $${y2}-${y1}=${y2 - y1}$${yUnit}이다.`
      };
    }
  });


  T.push({
    id: 'propx11',
    gen(R) {
      const c1 = R.int(3, 9) * 100, c2 = R.int(2, 8) * 10, c3 = R.int(4, 12) * 10, c4 = R.int(2, 9);
      const dirStmts = [
        `한 개에 $${c1}$원인 과자 $x$개의 가격은 $y$원이다.`,
        `한 변의 길이가 $x$cm인 정${R.pick(['삼', '사', '오', '육'])}각형의 둘레의 길이는 $y$cm이다.`,
        `시속 $${c4}$km로 $x$시간 동안 이동한 거리는 $y$km이다.`,
        `매분 $${c4}$L씩 물이 나오는 호스로 $x$분 동안 받은 물의 양은 $y$L이다.`,
        `한 병에 $${c1}$mL가 들어 있는 음료수 $x$병의 총량은 $y$mL이다.`,
        `$1$m의 무게가 $${c2}$g인 철사 $x$m의 무게는 $y$g이다.`,
        `한 상자에 $${c4}$kg인 사과 $x$상자의 전체 무게는 $y$kg이다.`
      ];
      const invStmts = [
        `넓이가 $${c3}$cm$^{2}$인 직사각형의 가로의 길이가 $x$cm일 때 세로의 길이는 $y$cm이다.`,
        `길이가 $${c1}$cm인 끈을 $x$명에게 똑같이 나누어 줄 때 한 명이 갖는 끈의 길이는 $y$cm이다.`,
        `무게가 $${c1}$g인 케이크를 $x$조각으로 똑같이 나눌 때 한 조각의 무게는 $y$g이다.`,
        `$${c3}$km 떨어진 두 도시를 시속 $x$km로 갈 때 걸리는 시간은 $y$시간이다.`,
        `용량이 $${c1}$L인 물통에 매분 $x$L씩 물을 넣을 때 가득 채우는 데 걸리는 시간은 $y$분이다.`,
        `사탕 $${c3}$개를 $x$명에게 똑같이 나누어 줄 때 한 명이 받는 사탕은 $y$개이다.`,
        `전체 $${c1}$쪽인 책을 하루에 $x$쪽씩 읽을 때 다 읽는 데 걸리는 날수는 $y$일이다.`
      ];
      const nonStmts = [
        `한 변의 길이가 $x$cm인 정사각형의 넓이는 $y$cm$^{2}$이다.`,
        `$${c2}$개가 들어 있는 상자에서 사탕을 $x$개 먹고 남은 사탕의 개수는 $y$개이다.`,
        `둘레의 길이가 $${c3}$cm인 직사각형의 가로의 길이가 $x$cm일 때 세로의 길이는 $y$cm이다.`,
        `하루 중 낮의 길이가 $x$시간일 때 밤의 길이는 $y$시간이다.`,
        `현재 $${c2}$살인 형보다 $${c4}$살 적은 동생이 $x$년 후에 $y$살이 된다.`,
        `$${c1}$원짜리 필통에 한 자루에 $${c2}$원인 연필 $x$자루를 넣었을 때 전체 가격은 $y$원이다.`
      ];
      const mode = R.int(0, 2);
      if (mode === 0) {
        const askDir = R.pick([true, false]);
        const targetPool = askDir ? dirStmts : invStmts;
        const otherPool = (askDir ? invStmts : dirStmts).concat(nonStmts);
        const correct = R.pick(targetPool);
        const wrongs = R.sample(otherPool, 4);
        const ch = H.choices(R, correct, wrongs);
        return {
          scene: '비례 관계 판별',
          question: `다음 중 두 변수 $x$와 $y$ 사이의 관계가 ${askDir ? '정비례' : '반비례'}하는 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$x$와 $y$ 사이의 관계식을 세웠을 때 $${askDir ? 'y=ax' : 'y=\\frac{a}{x}'}$ ($a\\ne 0$) 꼴이 되는 것은 '${correct}'이다.`
        };
      }
      if (mode === 1) {
        const askDir = R.pick([true, false]);
        const targetPool = askDir ? dirStmts : invStmts;
        const otherPool = (askDir ? invStmts : dirStmts).concat(nonStmts);
        const correct = R.pick(otherPool);
        const wrongs = R.sample(targetPool, 4);
        const ch = H.choices(R, correct, wrongs);
        return {
          scene: '비례 관계 판별',
          question: `다음 중 $y$가 $x$에 ${askDir ? '정비례' : '반비례'}하지 않는 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `'${correct}'은 관계식이 $${askDir ? 'y=ax' : 'y=\\frac{a}{x}'}$ ($a\\ne 0$) 꼴이 아니므로 ${askDir ? '정비례' : '반비례'}하지 않는다.`
        };
      }
      const askDir = R.pick([true, false]);
      const k = R.int(1, 3);
      const tItems = R.sample(askDir ? dirStmts : invStmts, k);
      const fItems = R.sample((askDir ? invStmts : dirStmts).concat(nonStmts), 4 - k);
      const all = R.shuffle(tItems.concat(fItems));
      const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
      const box = all.map((s, i) => `${labels[i]}. ${s}`).join('\n');
      return {
        scene: '비례 관계 개수',
        question: `다음 보기 중 $y$가 $x$에 ${askDir ? '정비례' : '반비례'}하는 것은 모두 몇 개인지 구하세요.\n${box}`,
        answer: k,
        solution: `$y$가 $x$에 ${askDir ? '정비례($y=ax$)' : '반비례($y=\\frac{a}{x}$)'}하는 것은 ${all.map((s, i) => tItems.includes(s) ? labels[i] : '').filter(Boolean).join(', ')}이므로 모두 $${k}$개이다.`
      };
    }
  });


  ;


  T.push({
    id: 'propx13',
    gen(R) {
      const c1 = R.int(2, 12), c2 = R.int(2, 11), c3 = R.int(2, 9), c4 = R.int(1, 8);
      const dirEqs = [
        dirEq(c1),
        dirEq(-c2),
        `y=\\frac{x}{${c1}}`,
        `y=-\\frac{x}{${c2}}`,
        dirEq(c3, c2),
        `\\frac{y}{x}=${c3}`
      ];
      const invEqs = [
        invEq(c1),
        invEq(-c2),
        invEq(1, c3),
        invEq(-1, c4 + 1),
        `xy=${c1}`,
        `xy=-${c2}`
      ];
      const nonEqs = [
        `y=${H.poly([[c1, 'x'], [-c4, '']])}`,
        `y=${H.poly([[c2, ''], [-c3, 'x']])}`,
        `x+y=${c1}`,
        `y=x^{2}`,
        `y=\\frac{${c1}}{x}+${c4}`,
        `x-y=${c2}`
      ];
      const mode = R.int(0, 2);
      if (mode === 0) {
        const askDir = R.pick([true, false]);
        const correct = '$' + R.pick(askDir ? dirEqs : invEqs) + '$';
        const wrongs = R.sample((askDir ? invEqs : dirEqs).concat(nonEqs), 4).map(s => '$' + s + '$');
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 중 $y$가 $x$에 ${askDir ? '정비례' : '반비례'}하는 관계식을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$y$가 $x$에 ${askDir ? '정비례하면 $y=ax$ ($a\\ne 0$)' : '반비례하면 $y=\\frac{a}{x}$ ($a\\ne 0$)'} 꼴이어야 하므로 알맞은 식은 ${correct}이다.`
        };
      }
      if (mode === 1) {
        const askDir = R.pick([true, false]);
        const correct = '$' + R.pick((askDir ? invEqs : dirEqs).concat(nonEqs)) + '$';
        const wrongs = R.sample(askDir ? dirEqs : invEqs, 4).map(s => '$' + s + '$');
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 중 $y$가 $x$에 ${askDir ? '정비례' : '반비례'}하지 않는 관계식을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${correct}${H.josa(correct, '은는')} $${askDir ? 'y=ax' : 'y=\\frac{a}{x}'}$ ($a\\ne 0$) 꼴로 나타낼 수 없으므로 ${askDir ? '정비례' : '반비례'} 관계식이 아니다.`
        };
      }
      const nDir = R.int(1, 3), nInv = R.int(1, 3);
      const nNon = 6 - nDir - nInv;
      const items = R.shuffle([
        ...R.sample(dirEqs, nDir),
        ...R.sample(invEqs, nInv),
        ...R.sample(nonEqs, nNon)
      ]);
      const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'];
      const box = items.map((s, i) => `${labels[i]}. $${s}$`).join('\n');
      const op = R.pick(['+', '-']);
      const ans = op === '+' ? nDir + nInv : nDir * 10 + nInv;
      if (op === '+') {
        const askWhich = R.pick(['정비례', '반비례']);
        const targetCnt = askWhich === '정비례' ? nDir : nInv;
        return {
          question: `다음 보기 중 $y$가 $x$에 ${askWhich}하는 관계식은 모두 몇 개인지 구하세요.\n${box}`,
          answer: targetCnt,
          solution: `${askWhich} 관계식은 $${askWhich === '정비례' ? 'y=ax' : 'y=\\frac{a}{x}'}$ ($a\\ne 0$) 꼴이므로 모두 $${targetCnt}$개이다.`
        };
      }
      return {
        question: `다음 보기에서 $y$가 $x$에 정비례하는 것의 개수를 $A$, 반비례하는 것의 개수를 $B$라 할 때, $10A+B$의 값을 구하세요.\n${box}`,
        answer: ans,
        solution: `정비례하는 식은 $A=${nDir}$개이고, 반비례하는 식은 $B=${nInv}$개이므로 $10A+B=${ans}$이다.`
      };
    }
  });


  T.push({
    id: 'propx14',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const isDir = R.pick([true, false]);
        const sgn = R.pick([1, -1]);
        const aVal = sgn * R.int(2, 12);
        const eq = isDir ? dirEq(aVal) : invEq(aVal);
        const qPass = sgn > 0 ? '제$1$사분면과 제$3$사분면' : '제$2$사분면과 제$4$사분면';
        const qNot = sgn > 0 ? '제$2$사분면과 제$4$사분면' : '제$1$사분면과 제$3$사분면';
        const incStr = isDir
          ? (sgn > 0 ? '$x$의 값이 증가하면 $y$의 값도 증가한다.' : '$x$의 값이 증가하면 $y$의 값은 감소한다.')
          : (sgn > 0 ? '$x>0$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다.' : '$x>0$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.');
        const incWrong = isDir
          ? (sgn > 0 ? '$x$의 값이 증가하면 $y$의 값은 감소한다.' : '$x$의 값이 증가하면 $y$의 값도 증가한다.')
          : (sgn > 0 ? '$x>0$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.' : '$x>0$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다.');
        const shapeTrue = isDir ? '원점을 지나는 직선이다.' : '좌표축과 만나지 않는 한 쌍의 매끄러운 곡선이다.';
        const shapeFalse = isDir ? '원점을 지나지 않는 직선이다.' : '원점을 지나는 한 쌍의 곡선이다.';
        const xTest = R.pick([1, 2, -1, -2]);
        const yTrue = isDir ? aVal * xTest : H.frac(aVal, xTest);
        const yFalse = isDir ? -aVal * xTest : H.frac(-aVal, xTest);

        const wantTrue = R.pick([true, false]);
        const trues = [
          `${qPass}을 지난다.`,
          incStr,
          shapeTrue,
          `점 $\\left(${xTest}, ${yTrue}\\right)$${H.josa(yTrue, '을를')} 지난다.`,
          isDir ? `점 $\\left(1, ${aVal}\\right)$${H.josa(aVal, '을를')} 지난다.` : `그래프 위의 점에서 $x$좌표와 $y$좌표의 곱은 항상 $${aVal}$이다.`
        ];
        const falses = [
          `${qNot}을 지난다.`,
          incWrong,
          shapeFalse,
          `점 $\\left(${xTest}, ${yFalse}\\right)$${H.josa(yFalse, '을를')} 지난다.`,
          isDir ? '좌표축과 만나지 않는다.' : '제$1$사분면과 제$2$사분면을 지난다.'
        ];
        const correct = R.pick(wantTrue ? trues : falses);
        const wrongs = R.sample(wantTrue ? falses : trues, 4);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `${isDir ? '정비례' : '반비례'} 관계 $${eq}$의 그래프에 대한 설명으로 ${wantTrue ? '옳은' : '옳지 않은'} 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${eq}$의 그래프는 ${shapeTrue.replace('이다.', '이고,')} ${qPass}을 지나며, ${incStr} 따라서 ${wantTrue ? '옳은' : '옳지 않은'} 것은 '${correct}'이다.`
        };
      }
      if (mode === 1) {
        const sgn1 = R.pick([1, -1]);
        const a1 = sgn1 * R.int(2, 9);
        const a2 = sgn1 * R.int(2, 15);
        const eq1 = dirEq(a1), eq2 = invEq(a2);
        const wEqs = [
          dirEq(-a1),
          invEq(-a2),
          dirEq(-sgn1 * R.int(2, 8)),
          invEq(-sgn1 * R.int(3, 12)),
          dirEq(-sgn1, 3)
        ].map(s => '$' + s + '$');
        const ch = H.choices(R, '$' + eq2 + '$', wEqs);
        return {
          question: `다음 중 정비례 관계 $${eq1}$의 그래프와 같은 사분면을 지나는 그래프의 식을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${eq1}$의 그래프는 제$${sgn1 > 0 ? '1, 3' : '2, 4'}$사분면을 지나므로, 같은 사분면을 지나는 것은 비례상수의 부호가 같은 $${eq2}$이다.`
        };
      }
      const isDir = R.pick([true, false]);
      const inc = R.pick([true, false]);
      const wantPos = isDir ? inc : !inc;
      const posList = [dirEq(R.int(2, 8)), invEq(R.int(2, 12)), dirEq(R.int(1, 5), 2), invEq(R.int(3, 9))];
      const negList = [dirEq(-R.int(2, 8)), invEq(-R.int(2, 12)), dirEq(-R.int(1, 5), 3), invEq(-R.int(3, 9))];
      const poolTrue = isDir ? [dirEq(wantPos ? R.int(2, 9) : -R.int(2, 9))] : [invEq(wantPos ? R.int(2, 12) : -R.int(2, 12))];
      const poolFalse = isDir
        ? [dirEq(wantPos ? -R.int(2, 5) : R.int(2, 5)), dirEq(wantPos ? -R.int(6, 9) : R.int(6, 9)), dirEq(wantPos ? -1 : 1, 2), dirEq(wantPos ? -3 : 3, 4)]
        : [invEq(wantPos ? -R.int(2, 5) : R.int(2, 5)), invEq(wantPos ? -R.int(6, 9) : R.int(6, 9)), invEq(wantPos ? -10 : 10), invEq(wantPos ? -15 : 15)];
      const correct = '$' + poolTrue[0] + '$';
      const wrongs = poolFalse.map(s => '$' + s + '$');
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음 ${isDir ? '정비례' : '반비례'} 관계의 그래프 중 ${isDir ? '' : '$x>0$인 범위에서 '}$x$의 값이 증가할 때 $y$의 값이 ${inc ? '증가' : '감소'}하는 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${isDir ? '정비례 관계 $y=ax$' : '반비례 관계 $y=\\frac{a}{x}$'}에서 ${isDir ? '' : '$x>0$일 때 '}$x$의 값이 증가하면 $y$의 값이 ${inc ? '증가' : '감소'}하려면 $a${wantPos ? '>0' : '<0'}$이어야 한다. 따라서 알맞은 것은 ${correct}이다.`
      };
    }
  });

  return H.guard({
    unit: 'm1_prop',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  });
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["propx06","propx08","propx11","propx13","propx14"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); R(g); }; })(REGISTER), H);

