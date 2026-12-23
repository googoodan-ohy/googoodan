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


/*F1_LINKED*/;(function(R0,H){const keep=new Set(["f1_71_05_03_m1_f1b_u3_1_1_009", "f1_71_05_03_m1_f1c_u4_1_1_011", "f1_71_05_03_m1_f1c_u4_1_1_012", "f1_71_05_03_m1_f1c_u4_1_2_015", "f1_71_05_03_m1_f1d_u3_1_1_013", "f1_71_05_03_m1_f1d_u3_1_1_015", "f1_71_05_03_m1_f1d_u3_1_2_009", "f1_71_05_03_m1_f1d_u3_1_3_015", "f1_71_05_03_m1_f1e_u3_1_1_013", "f1_71_05_03_m1_f1e_u3_1_2_015", "f1_71_05_03_m1_f1f_u3_1_3_016", "f1_71_05_03_m1_f1g_u3_1_2_019", "f1_71_05_03_m1_f1h_u3_1_1_015", "f1_71_05_03_m1_f1h_u3_1_2_015", "f1_71_05_03_m1_f1h_u3_1_3_015", "f1_71_05_03_m1_f1j_u3_1_1_010", "f1_71_05_03_m1_f1j_u3_1_1_018"]);const R=g=>{g.types=g.types.filter(t=>keep.has(t.id));if(g.types.length)R0(g)};
(function(REGISTER,H){
(function(){
let __F1_R;
const __F1_RESETS=[];
const Math=Object.create(globalThis.Math);Object.defineProperty(Math,"random",{value:()=>__F1_R.next()});
const PT = (function() {
  const module = { exports: {} };
  const exports = module.exports;
  function require(p) {
    if (p && p.indexOf('figstyle') >= 0 && typeof FIGSTYLE !== 'undefined') return FIGSTYLE;
    if (p && p.indexOf('people') >= 0 && typeof PEOPLE !== 'undefined') return PEOPLE;
    return {};
  }
/**
 * figure_tools.js
 * 중학교 1학년 수학 평면도형 SVG 도형 생성 도구 (의존성 없음, Node.js CommonJS 지원)
 * 스타일 기본값: 흑백(#000000 / #FFFFFF), 선 굵기 2, 점 이름 이탤릭 serif,
 * 직각 표시 · 같은 각 표시 · 같은 길이 표시 · 평행 표시 지원
 */

'use strict';
// ===== FIGSTYLE_BEGIN (자동 삽입: 원본 common/figstyle.js, 여기서 고치지 말 것) =====
/**
 * common/figstyle.js — 그림 도구 책 공통 그림 규칙 (단일 원본, 2026-11-28)
 * 고칠 때는 이 파일만 고친다. common/inject.py 가 units/<단원>/figure_tools.js 의 FIGSTYLE 블록을 갈아 끼운다
 * (compose.py, build_book.py 가 자동 호출). figure_tools.js 안의 블록은 직접 고치지 않는다.
 * 사용법: common/figstyle_spec.md
 */
var FIGSTYLE = (function () {
// ---------- 1. 디자인 값 ----------
const FONT = "'Times New Roman', Georgia, 'Noto Serif KR', 'Malgun Gothic', serif";
const SIZE = { label: 13, side: 13, point: 16, min: 11, max: 19 };          // min/max 는 화면(width) 기준 px
const STROKE = { main: 2, mark: 1.5, dim: 0.9 };                            // 장면 도구(도형 좌표) 단위
const SCREEN_STROKE = [[0.55, 0.85, 0.75], [0.85, 1.2, 1.0], [1.2, 1.6, 1.35], [1.6, 2.75, 1.9]]; // 화면 px [이상, 미만, 맞출 값]
const DASH = { dim: '3,2.4', hidden: '4,3.3' };                             // 장면 도구 단위 (화면 4,3.2 / 5.5,4.5)
const SCREEN_DASH = { dim: [4, 3.2], hidden: [5.5, 4.5] };
const SCALE = { figure: 1.35, text: 0.8, stroke: 0.85 };
const SERIF_FONT = FONT;
const DEFAULT_STROKE = '#000000';
const MARK_STROKE_WIDTH = STROKE.mark;
const TEXT_K = SCALE.text;
const BW = { mode: 'bw', isColor: false, outline: '#000000', unknown: '#000000', given: '#000000', pointText: '#000000',
  rightAngle: '#000000', shade: '#D4D4D8', getGroupColor: () => '#000000', classifyLabel: () => '#000000' };
const createTheme = () => BW;
let __LABEL_BOXES = [];
__F1_RESETS.push(()=>{__LABEL_BOXES=[];});
let __HAS_DOT = false;

// ---------- 2. 그리기 함수 (기본 도구에서 옮김) ----------
function renderFraction(num, den, x, y, options) {
  const o = options || {}, fs = o.fontSize || SIZE.label, fill = o.fill || DEFAULT_STROKE;
  const w = Math.max(String(num).length, String(den).length) * fs * 0.55 + 2;
  const one = (t, yy) => `<text x="${fmt(x)}" y="${fmt(yy)}" font-family="${FONT}" font-size="${fs}" fill="${fill}" text-anchor="middle" dominant-baseline="central"${/^[a-z]$/.test(t) ? ' font-style="italic"' : ''}>${escapeXml(t)}</text>`;
  const sign = o.sign ? `<text x="${fmt(x - w / 2 - fs * 0.4)}" y="${fmt(y)}" font-family="${FONT}" font-size="${fs}" fill="${fill}" text-anchor="middle" dominant-baseline="central">−</text>` : '';
  return sign + one(String(num), y - fs * 0.58) + `<line x1="${fmt(x - w / 2)}" y1="${fmt(y)}" x2="${fmt(x + w / 2)}" y2="${fmt(y)}" stroke="${fill}" stroke-width="${STROKE.dim}" />` + one(String(den), y + fs * 0.62);
}

function rad(deg) {
  return (deg * Math.PI) / 180;
}

function deg(radVal) {
  return (radVal * 180) / Math.PI;
}

function fmt(n) {
  return Number(n.toFixed(2));
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function vecSub(a, b) {
  return { x: a.x - b.x, y: a.y - b.y };
}

function vecLen(v) {
  return Math.hypot(v.x, v.y);
}

function vecUnit(v) {
  const l = vecLen(v) || 1;
  return { x: v.x / l, y: v.y / l };
}

function vecAdd(a, b) {
  return { x: a.x + b.x, y: a.y + b.y };
}

function vecScale(v, s) {
  return { x: v.x * s, y: v.y * s };
}

function dist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function normalizeAngle(a) {
  const twoPi = Math.PI * 2;
  return ((a % twoPi) + twoPi) % twoPi;
}
/**
 * 수학 표기용 리치 텍스트 렌더링:
 * 영문자 변수/점 이름(단, cm, mm, m 제외)은 이탤릭 serif, 숫자·기호·단위는 정체 serif
 */
function renderMathText(text, x, y, options) {
  const opts = options || {};
  const fontSize = opts.fontSize || 16;
  const anchor = opts.anchor || 'middle';
  const baseline = opts.baseline || 'central';
  const forceItalic = Boolean(opts.italic);
  const fill = opts.fill || DEFAULT_STROKE;
  const fr = /^\s*([-−]?)\s*(?:\((\d+|[a-z])\)|(\d+))\s*\/\s*(?:\((\d+|[a-z])\)|(\d+))\s*$/.exec(String(text));
  if (fr && !opts.rotate) return renderFraction(fr[2] || fr[3], fr[4] || fr[5], x, y, { fontSize, fill, sign: fr[1] });
  const raw = String(text).replace(/ /g, String.fromCharCode(160)); // 띄어쓰기가 사라지지 않게

  let inner = '';
  if (forceItalic) {
    inner = `<tspan font-style="italic">${escapeXml(raw)}</tspan>`;
  } else {
    const tokenRegex = /(cm|mm|[A-Za-z]+|[^A-Za-z]+)/g;
    const tokens = raw.match(tokenRegex) || [raw];
    inner = tokens
      .map((tok) => {
        if (tok === 'cm' || tok === 'mm' || tok === 'm') {
          return `<tspan font-style="normal">${escapeXml(tok)}</tspan>`;
        }
        if (/^[A-Za-z]+$/.test(tok)) {
          return `<tspan font-style="italic">${escapeXml(tok)}</tspan>`;
        }
        return `<tspan font-style="normal">${escapeXml(tok)}</tspan>`;
      })
      .join('');
  }
  // 이탤릭이 필요 없는 글자(예: 3 cm)는 tspan 없이 한 덩어리로 써서 어떤 변환기에서도 겹치지 않게 한다
  if (inner.indexOf('font-style="italic"') < 0) inner = escapeXml(raw);

  // 이탤릭과 보통 글자가 섞이면(x cm) 가운데 정렬 대신 시작 위치를 직접 계산한다 (일부 변환기에서 겹치는 것 방지)
  let tx = x, ta = anchor;
  if (anchor === 'middle' && inner.indexOf('<tspan') >= 0 && /[^A-Za-z]/.test(raw)) {
    const W = { ' ': 0.25, c: 0.44, m: 0.78, i: 0.28, l: 0.28, r: 0.35, t: 0.28 };
    let w = 0;
    for (const ch of raw) w += ch.charCodeAt(0) === 160 ? 0.25 : W[ch] != null ? W[ch] : /[A-Z]/.test(ch) ? 0.66 : 0.5;
    tx = x - (w * fontSize) / 2; ta = 'start';
  }
  return `<text x="${fmt(tx)}" y="${fmt(y)}" font-family="${SERIF_FONT}" font-size="${fontSize}" fill="${fill}" text-anchor="${ta}" dominant-baseline="${baseline}"${opts.rotate ? ` transform="rotate(${fmt(opts.rotate)} ${fmt(x)} ${fmt(y)})"` : ''}>${inner}</text>`;
}
function resolvePoint(pt, pointMap) {
  if (typeof pt === 'string') {
    if (!pointMap[pt]) {
      throw new Error(`알 수 없는 점 이름입니다: "${pt}"`);
    }
    return pointMap[pt];
  }
  if (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {
    return pt;
  }
  throw new Error('점 좌표 또는 점 이름이 올바르지 않습니다.');
}
/**
 * 같은 길이 표시 (tick marks) 렌더링
 */
function renderTicks(p1, p2, count, tickLen, color) {
  const n = count || 1;
  const half = (tickLen || 10) / 2;
  const strokeCol = color || DEFAULT_STROKE;
  const dir = vecUnit(vecSub(p2, p1));
  const perp = { x: -dir.y, y: dir.x };
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const spacing = 4.5;
  const out = [];
  for (let i = 0; i < n; i++) {
    const offset = (i - (n - 1) / 2) * spacing;
    const c = vecAdd(mid, vecScale(dir, offset));
    const a = vecAdd(c, vecScale(perp, half));
    const b = vecAdd(c, vecScale(perp, -half));
    out.push(
      `<line x1="${fmt(a.x)}" y1="${fmt(a.y)}" x2="${fmt(b.x)}" y2="${fmt(b.y)}" stroke="${strokeCol}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linecap="round" />`
    );
  }
  return out.join('\n  ');
}

/**
 * 평행선 표시 (화살촉 모양) 렌더링
 */
function renderParallelMarks(p1, p2, count, reverse, color) {
  const n = count || 1;
  const strokeCol = color || DEFAULT_STROKE;
  let dir = vecUnit(vecSub(p2, p1));
  if (reverse) dir = vecScale(dir, -1);
  const perp = { x: -dir.y, y: dir.x };
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const spacing = 6;
  const size = 6;
  const out = [];
  for (let i = 0; i < n; i++) {
    const offset = (i - (n - 1) / 2) * spacing;
    const tip = vecAdd(mid, vecScale(dir, offset + size * 0.4));
    const left = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, size * 0.75));
    const right = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, -size * 0.75));
    out.push(
      `<polyline points="${fmt(left.x)},${fmt(left.y)} ${fmt(tip.x)},${fmt(tip.y)} ${fmt(right.x)},${fmt(right.y)}" fill="none" stroke="${strokeCol}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linecap="round" stroke-linejoin="round" />`
    );
  }
  return out.join('\n  ');
}

/** 이미 그려진 요소 문자열에서 선분을 모은다 (line, polygon, polyline) */
function collectSegments(els) {
  const segs = [];
  const flat = [].concat(els).join('\n');
  let m;
  const reL = /<line [^>]*?x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/g;
  while ((m = reL.exec(flat))) segs.push([+m[1], +m[2], +m[3], +m[4]]);
  const reC = /<circle cx="([-\d.]+)" cy="([-\d.]+)" r="([-\d.]+)"/g;
  while ((m = reC.exec(flat))) {
    const cx0 = +m[1], cy0 = +m[2], rr = +m[3];
    if (rr > 6) for (let k = 0; k < 48; k++) { const t1 = (k * Math.PI) / 24, t2 = ((k + 1) * Math.PI) / 24; segs.push([cx0 + rr * Math.cos(t1), cy0 + rr * Math.sin(t1), cx0 + rr * Math.cos(t2), cy0 + rr * Math.sin(t2)]); }
  }
  const reP = /<(polygon|polyline) [^>]*?points="([^"]+)"/g;
  while ((m = reP.exec(flat))) {
    const pts = m[2].trim().split(/\s+/).map((t) => t.split(',').map(Number));
    for (let i = 0; i + 1 < pts.length; i++) segs.push([pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]]);
    if (m[1] === 'polygon' && pts.length > 2) segs.push([pts[pts.length - 1][0], pts[pts.length - 1][1], pts[0][0], pts[0][1]]);
  }
  return segs;
}
function boxHits(x0, y0, x1, y1) {
  return __LABEL_BOXES.some((q) => x0 < q.x1 && x1 > q.x0 && y0 < q.y1 && y1 > q.y0);
}
function segHitsRect(sg, x0, y0, x1, y1) {
  const n = Math.max(2, Math.ceil(Math.hypot(sg[2] - sg[0], sg[3] - sg[1]) / 2));
  for (let i = 0; i <= n; i++) {
    const x = sg[0] + ((sg[2] - sg[0]) * i) / n, y = sg[1] + ((sg[3] - sg[1]) * i) / n;
    if (x >= x0 && x <= x1 && y >= y0 && y <= y1) return true;
  }
  return false;
}
/**
 * 각 표시 (직각, 호, 같은 각 기호, 각도 라벨) 렌더링
 */
function renderAngle(vertex, pFrom, pTo, angleSpec, bounds, theme, allEls) {
  const spec = Object.assign({}, angleSpec || {});
  const th = theme || createTheme();
  const u1 = vecUnit(vecSub(pFrom, vertex));
  const u2 = vecUnit(vecSub(pTo, vertex));

  if (spec.type === 'right') {
    const s = spec.size || 12;
    const c1 = vecAdd(vertex, vecScale(u1, s));
    const c2 = vecAdd(c1, vecScale(u2, s));
    const c3 = vecAdd(vertex, vecScale(u2, s));
    return `<polyline points="${fmt(c1.x)},${fmt(c1.y)} ${fmt(c2.x)},${fmt(c2.y)} ${fmt(c3.x)},${fmt(c3.y)}" fill="none" stroke="${th.rightAngle}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linejoin="miter" />`;
  }

  let a1 = Math.atan2(u1.y, u1.x);
  let a2 = Math.atan2(u2.y, u2.x);
  let diff = normalizeAngle(a2 - a1);

  if (!spec.reflex && diff > Math.PI) {
    const tmp = a1;
    a1 = a2;
    a2 = tmp;
    diff = normalizeAngle(a2 - a1);
  } else if (spec.reflex && diff <= Math.PI) {
    const tmp = a1;
    a1 = a2;
    a2 = tmp;
    diff = normalizeAngle(a2 - a1);
  }

  // 호 반지름은 두 변 중 짧은 변의 35%를 넘지 않게 줄인다 (작은 삼각형에서 호가 겹치는 것 방지)
  const sideMin = Math.min(Math.hypot(pFrom.x - vertex.x, pFrom.y - vertex.y), Math.hypot(pTo.x - vertex.x, pTo.y - vertex.y));
  const r = Math.max(6, Math.min((spec.radius || 20) * 0.72, sideMin * 0.28));
  const markCount = spec.markCount || 1;
  const out = [];
  const largeArc = diff > Math.PI ? 1 : 0;

  const labelColor = spec.label ? th.classifyLabel(spec.label) : null;
  let markColor = null;
  if (spec.mark) {
    const groupKey =
      spec.colorGroup != null
        ? `angle-custom-${spec.colorGroup}`
        : spec.mark === 'arc' && markCount > 1
          ? `angle-arc-${markCount}`
          : `angle-${spec.mark}`;
    markColor = th.getGroupColor(groupKey);
  }
  const arcColor = markColor || labelColor || th.outline;
  const symColor = markColor || th.outline;

  if (spec.showArc !== false) {
    const arcs = spec.mark === 'double-arc' ? 2 : spec.mark === 'triple-arc' ? 3 : spec.mark === 'arc' ? markCount : 1;
    for (let i = 0; i < arcs; i++) {
      const ri = r - i * 4;
      if (ri <= 4) continue;
      const sx = vertex.x + ri * Math.cos(a1);
      const sy = vertex.y + ri * Math.sin(a1);
      const ex = vertex.x + ri * Math.cos(a1 + diff);
      const ey = vertex.y + ri * Math.sin(a1 + diff);
      out.push(
        `<path d="M ${fmt(sx)} ${fmt(sy)} A ${fmt(ri)} ${fmt(ri)} 0 ${largeArc} 1 ${fmt(ex)} ${fmt(ey)}" fill="none" stroke="${arcColor}" stroke-width="${MARK_STROKE_WIDTH}" />`
      );
    }
  }

  const midAngle = a1 + diff / 2;
  const many = markCount > 1 && spec.mark && spec.mark !== 'arc';
  const markR = spec.markRadius || (many ? r + 7 : r * 0.65);

  if (spec.mark === 'circle' && !__HAS_DOT) spec.mark = 'dot';
  if (spec.mark === 'dot' || spec.mark === 'circle' || spec.mark === 'cross' || spec.mark === 'triangle') {
    const spread = many ? Math.min(6.5 / markR, diff / (markCount + 0.3)) : diff > 0.45 ? 0.22 : 0.16;
    for (let i = 0; i < markCount; i++) {
      const ang = midAngle + (i - (markCount - 1) / 2) * spread;
      const mx = vertex.x + markR * Math.cos(ang);
      const my = vertex.y + markR * Math.sin(ang);
      if (spec.mark === 'dot') {
        out.push(`<circle cx="${fmt(mx)}" cy="${fmt(my)}" r="2.3" fill="${symColor}" />`);
      } else if (spec.mark === 'circle') {
        out.push(
          `<circle cx="${fmt(mx)}" cy="${fmt(my)}" r="2.6" fill="#FFFFFF" stroke="${symColor}" stroke-width="1.3" />`
        );
      } else if (spec.mark === 'cross') {
        const d = 2.6;
        out.push(
          `<line x1="${fmt(mx - d)}" y1="${fmt(my - d)}" x2="${fmt(mx + d)}" y2="${fmt(my + d)}" stroke="${symColor}" stroke-width="1.3" />`,
          `<line x1="${fmt(mx - d)}" y1="${fmt(my + d)}" x2="${fmt(mx + d)}" y2="${fmt(my - d)}" stroke="${symColor}" stroke-width="1.3" />`
        );
      } else if (spec.mark === 'triangle') {
        const sz = 3.2;
        const pA = { x: mx, y: my - sz };
        const pB = { x: mx - sz * 0.87, y: my + sz * 0.6 };
        const pC = { x: mx + sz * 0.87, y: my + sz * 0.6 };
        out.push(
          `<polygon points="${fmt(pA.x)},${fmt(pA.y)} ${fmt(pB.x)},${fmt(pB.y)} ${fmt(pC.x)},${fmt(pC.y)}" fill="#FFFFFF" stroke="${symColor}" stroke-width="1.2" />`
        );
      }
    }
  }

  if (spec.label) {
    const labelDist = Math.min(spec.labelDistance || r + 14, r + 16);
    let lx = vertex.x + labelDist * Math.cos(midAngle) + (spec.dx || 0);
    let ly = vertex.y + labelDist * Math.sin(midAngle) + (spec.dy || 0);
    let leader = null;
    let smallFs = null;
    // 글자가 선에 걸리지 않게: 후보 위치를 시험해 겹침 없는 곳을 고르고, 안쪽에 없으면 바깥에 놓고 지시선(화살표)을 그린다
    if (allEls && spec.dx == null && spec.dy == null) {
      const segs = collectSegments(allEls);
      const fs = Math.min(spec.fontSize || 13, 13);
      let bw = Math.max(14, String(spec.label).length * fs * 0.6) / 2 + 3;
      let bh = fs * 0.55 + 2.5;
      const hit = (x, y) => segs.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);
      const tryList = (dists, offs) => {
        for (const d of dists) for (const o of offs) {
          const a = midAngle + o;
          const x = vertex.x + d * Math.cos(a), y = vertex.y + d * Math.sin(a);
          if (!hit(x, y)) return { x, y, a, d };
        }
        return null;
      };
      let best = null;
      // 먼저 호에 가장 가까운 자리를 찾는다 (글자 실제 크기로 검사, 자기 각 안에서)
      // 1차: 여유 있게 호 바로 곁, 2차: 좁은 각은 여백을 최소로 해서 최대한 당긴다
      for (const [wk, hk, pad, gap, far] of [[0.5, 0.4, 2.8, 5, 20], [0.48, 0.34, 2, 3.5, 42], [0.43, 0.32, 0.6, 3, 46]]) {
        if (best) break;
        const hw = (Math.max(1.4, String(spec.label).length) * fs * TEXT_K * wk) / 2, hh = fs * TEXT_K * hk;
        const offs = [0, 0.05, -0.05, 0.1, -0.1, 0.16, -0.16, 0.22, -0.22, 0.28, -0.28].filter((o) => Math.abs(o) < diff / 2 - 0.1);
        for (let d = r + 7; d <= Math.min(r + far, sideMin - 9) && !best; d += 1) {
          for (const o of offs) {
            const a = midAngle + o;
            if (d - r < Math.abs(Math.cos(a)) * hw + Math.abs(Math.sin(a)) * hh + gap) continue;
            const x = vertex.x + d * Math.cos(a), y = vertex.y + d * Math.sin(a);
            const W = hw + pad, H = hh + pad;
            if (segs.some((sg) => segHitsRect(sg, x - W, y - H, x + W, y + H)) || boxHits(x - W, y - H, x + W, y + H)) continue;
            best = { x, y, a, d };
            break;
          }
        }
      }
      if (!best && hit(lx, ly)) {
        const inside = [];
        for (let d = r + 10; d <= Math.min(r + 46, sideMin - 11); d += 4) inside.push(d);
        best = tryList(inside, [0, 0.12, -0.12, 0.25, -0.25, 0.4, -0.4].filter((o) => Math.abs(o) < diff / 2 + 0.01));
 // 호에서 멀어졌으면 화살표로 이어 준다
        if (!best) {
          // 좁은 각: 여백을 줄여서 한 번 더 자기 각(부채꼴) 안에서 찾는다. 각 밖에는 화살표 없이 두지 않는다
          const bw0 = bw, bh0 = bh; bw -= 1.5; bh -= 1;
          const deeper = [];
          for (let d = r + 10; d <= Math.min(r + 62, sideMin - 11); d += 2) deeper.push(d);
          best = tryList(deeper, [0, 0.04, -0.04, 0.08, -0.08, 0.14, -0.14, 0.22, -0.22].filter((o) => Math.abs(o) < diff / 2 - 0.02));
          bw = bw0; bh = bh0;
        }
        if (!best) {
          // 화살표보다 먼저: 글자를 조금 줄여 자기 각 안에 넣는다
          const bw1 = bw, bh1 = bh, len = Math.max(1.4, String(spec.label).length);
          for (const f of [11, 10, 9]) {
            bw = (len * f * 0.55) / 2 + 0.5; bh = f * 0.42 + 0.3;
            const ds = [];
            for (let d = r + 4; d <= Math.min(r + 55, sideMin - 5); d += 1) ds.push(d);
            best = tryList(ds, [0, 0.03, -0.03, 0.07, -0.07, 0.12, -0.12, 0.18, -0.18, 0.26, -0.26].filter((o) => Math.abs(o) < diff / 2 - 0.02));
            if (best) { smallFs = f; break; }
          }
          bw = bw1; bh = bh1;
        }
        if (!best) {
          const far = [];
          for (let d = r + 16; d <= r + 70; d += 4) far.push(d);
          best = tryList(far, [0, 0.3, -0.3, 0.6, -0.6, 0.9, -0.9, 1.2, -1.2, 1.6, -1.6, 2.2, -2.2, Math.PI]);
          if (best) leader = best;
        }
      }
      if (best) { lx = best.x; ly = best.y; }
    }
    if (allEls) {
      const fs3 = Math.min(spec.fontSize || 13, 13);
      const bw3 = Math.max(14, String(spec.label).length * fs3 * 0.62) / 2 + 3, bh3 = fs3 * 0.55 + 3;
      __LABEL_BOXES.push({ x0: lx - bw3, y0: ly - bh3, x1: lx + bw3, y1: ly + bh3 });
    }
    if (bounds) {
      expandBounds(bounds, lx, ly, 18);
    }
    if (leader) {
      const ux = Math.cos(leader.a), uy = Math.sin(leader.a);
      const sx = vertex.x + r * 0.55 * Math.cos(midAngle), sy = vertex.y + r * 0.55 * Math.sin(midAngle);
      const ex = lx - ux * 12, ey = ly - uy * 9;
      const lc = labelColor || th.outline;
      out.push(`<line data-leader="1" x1="${fmt(ex)}" y1="${fmt(ey)}" x2="${fmt(sx)}" y2="${fmt(sy)}" stroke="${lc}" stroke-width="1" />`);
      const g = Math.atan2(sy - ey, sx - ex);
      const hx = (t) => sx - 6 * Math.cos(g + t), hy = (t) => sy - 6 * Math.sin(g + t);
      out.push(`<polyline points="${fmt(hx(0.4))},${fmt(hy(0.4))} ${fmt(sx)},${fmt(sy)} ${fmt(hx(-0.4))},${fmt(hy(-0.4))}" fill="none" stroke="${lc}" stroke-width="1" />`);
    }
    out.push(renderMathText(spec.label, lx, ly, { fontSize: smallFs || Math.min(spec.fontSize || 13, 13), fill: labelColor }));
  }

  return out.join('\n  ');
}
function createBounds() {
  return { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
}

function expandBounds(b, x, y, pad) {
  const p = pad || 0;
  if (x - p < b.minX) b.minX = x - p;
  if (y - p < b.minY) b.minY = y - p;
  if (x + p > b.maxX) b.maxX = x + p;
  if (y + p > b.maxY) b.maxY = y + p;
}

function wrapSvg(elements, bounds, options) {
  const opts = options || {};
  const pad = opts.padding != null ? opts.padding : 28;
  const minX = isFinite(bounds.minX) ? bounds.minX - pad : 0;
  const minY = isFinite(bounds.minY) ? bounds.minY - pad : 0;
  const maxX = isFinite(bounds.maxX) ? bounds.maxX + pad : 260;
  const maxY = isFinite(bounds.maxY) ? bounds.maxY + pad : 220;
  const vbW = Math.max(80, fmt(maxX - minX));
  const vbH = Math.max(80, fmt(maxY - minY));
  const width = opts.width || vbW;
  const height = opts.height || vbH;
  const bg = opts.background ? `<rect x="${fmt(minX)}" y="${fmt(minY)}" width="${vbW}" height="${vbH}" fill="${opts.background}" />` : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fmt(minX)} ${fmt(minY)} ${vbW} ${vbH}" width="${width}" height="${height}">
  ${bg}
  ${elements.filter(Boolean).join('\n  ')}
</svg>`;
}
/**
 * 점 라벨 배치: 중심(또는 지정 오프셋) 바깥 방향으로 자동 배치
 */
// 길이 표시 (11/28): 바깥 변 = 점선 호 + 호 가운데 글자, 안쪽 선·짧은 선 = 선에 나란한 글자
function renderSideLength(p1, p2, label, pts, bounds, th, opt) {
  const o = opt || {}, out = [], t = String(label);
  const dx = p2.x - p1.x, dy = p2.y - p1.y, L = Math.hypot(dx, dy) || 1;
  const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
  let nx = -dy / L, ny = dx / L;
  const side = pts.map((q) => (q.x - mx) * nx + (q.y - my) * ny);
  const pos = side.filter((v) => v > 4).length, neg = side.filter((v) => v < -4).length;
  if (pos > neg) { nx = -nx; ny = -ny; }
  const outer = pos === 0 || neg === 0;
  const half = Math.max(8, t.length * 3.4);
  if (outer && L >= half * 2 + 18) {
    const b = o.bulge || Math.max(14, Math.min(24, L * 0.15));
    const cx = mx + nx * b * 2, cy = my + ny * b * 2, lx = mx + nx * b + (o.dx || 0), ly = my + ny * b + (o.dy || 0);
    out.push(`<path d="M ${fmt(p1.x)} ${fmt(p1.y)} Q ${fmt(cx)} ${fmt(cy)} ${fmt(p2.x)} ${fmt(p2.y)}" fill="none" stroke="${th.outline}" stroke-width="0.9" stroke-dasharray="${DASH.dim}" />`);
    out.push(`<rect x="${fmt(lx - half)}" y="${fmt(ly - 7.5)}" width="${fmt(half * 2)}" height="15" fill="#FFFFFF" stroke="none" />`);
    out.push(renderMathText(t, lx, ly, { fontSize: 13, fill: th.pointText }));
    __LABEL_BOXES.push({ x0: lx - half, y0: ly - 9, x1: lx + half, y1: ly + 9 });
    expandBounds(bounds, lx, ly, half + 4);
  } else {
    let ang = (Math.atan2(dy, dx) * 180) / Math.PI;
    if (ang > 90) ang -= 180;
    if (ang <= -90) ang += 180;
    const d = o.ticks ? 12 : 9, lx = mx + nx * d + (o.dx || 0), ly = my + ny * d + (o.dy || 0);
    out.push(renderMathText(t, lx, ly, { fontSize: 13, fill: th.pointText, rotate: ang }));
    __LABEL_BOXES.push({ x0: lx - 9, y0: ly - 9, x1: lx + 9, y1: ly + 9 });
    expandBounds(bounds, lx, ly, half);
  }
  return out.join('\n  ');
}

function renderPointLabels(pointMap, labelSpecs, center, bounds, theme, allEls) {
  const th = theme || createTheme();
  const out = [];
  const specs = labelSpecs || [];
  const seen = {};
  const segs = allEls ? collectSegments(allEls) : null;
  for (let i = 0; i < specs.length; i++) {
    const item = typeof specs[i] === 'string' ? { point: specs[i] } : specs[i];
    const nameKey = String(item.text || item.label || item.point) + '@' + item.point;
    if (seen[nameKey]) continue;
    seen[nameKey] = true;
    const pt = !pointMap[item.point] && item.x != null && item.y != null ? { x: item.x, y: item.y } : resolvePoint(item.point, pointMap); // 직선 이름처럼 좌표만 있는 글자 허용
    const dir = vecUnit(vecSub(pt, center));
    const offset = item.distance != null ? item.distance : 15;
    let lx = item.x != null ? item.x : pt.x + dir.x * offset + (item.dx || 0);
    let ly = item.y != null ? item.y : pt.y + dir.y * offset + (item.dy || 0);
    // 점 이름이 선이나 다른 글자에 닿으면, 점 둘레의 다른 방향·거리를 시험해 빈 곳으로 옮긴다
    if (segs && item.auto) {
      // 중심 O 같은 점 이름: 선·각도 글자가 없는 빈 곳을 점 둘레에서 찾는다
      lx = item.ax; ly = item.ay;
      const bwA = 11, bhA = 10;
      const badA = (x, y) => segs.some((sg) => segHitsRect(sg, x - bwA, y - bhA, x + bwA, y + bhA)) || boxHits(x - bwA, y - bhA, x + bwA, y + bhA);
      if (badA(lx, ly)) {
        const baseA = Math.atan2(item.ay - pt.y, item.ax - pt.x);
        let foundA = null;
        for (const d of [14, 18, 23, 29]) {
          for (let k = 0; k < 16 && !foundA; k++) {
            const o = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (Math.PI / 8);
            const x = pt.x + d * Math.cos(baseA + o), y = pt.y + d * Math.sin(baseA + o);
            if (!badA(x, y)) foundA = { x, y };
          }
          if (foundA) break;
        }
        if (foundA) { lx = foundA.x; ly = foundA.y; }
      }
      __LABEL_BOXES.push({ x0: lx - bwA, y0: ly - bhA, x1: lx + bwA, y1: ly + bhA });
    } else if (segs && item.x == null && item.y == null && item.dx == null && item.dy == null) {
      const txt = String(item.text || item.label || item.point);
      const bw = Math.max(8, txt.length * 9) / 2 + 2, bh = 10;
      const bad = (x, y) => segs.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);
      if (bad(lx, ly)) {
        const base = Math.atan2(dir.y, dir.x);
        let found = null;
        // 좁은 틈에 끼우지 않는다: 먼저 여백이 넉넉한 자리를 찾고, 좌우가 모두 되면 다른 점에서 더 먼 쪽을 고른다
        const others = Object.keys(pointMap).filter((k) => k !== item.point).map((k) => pointMap[k]);
        const farness = (c) => Math.min(...others.map((q) => Math.hypot(q.x - c.x, q.y - c.y)), 999);
        const roomy = (x, y, m) => !segs.some((sg) => segHitsRect(sg, x - bw - m, y - bh - m, x + bw + m, y + bh + m)) && !boxHits(x - bw - m, y - bh - m, x + bw + m, y + bh + m);
        // 점 이름은 도형 바깥쪽 자리를 먼저 찾고, 없을 때만 안쪽을 쓴다
        const dist0 = Math.hypot(pt.x - center.x, pt.y - center.y);
        const outward = (c) => Math.hypot(c.x - center.x, c.y - center.y) >= dist0 + 4;
        for (const [margin, onlyOut] of [[4, true], [0, true], [4, false], [0, false]]) {
          for (const o of [0.4, 0.7, 1.0, 1.3, 1.7, 2.2]) {
            const cands = [];
            for (const d of onlyOut ? [offset, offset + 4, offset + 8, offset + 13, offset + 18] : [offset, offset + 4, offset + 8]) {
              for (const sg of [1, -1]) {
                const c = { x: pt.x + d * Math.cos(base + sg * o), y: pt.y + d * Math.sin(base + sg * o) };
                if (roomy(c.x, c.y, margin) && (!onlyOut || outward(c))) cands.push(c);
              }
              if (cands.length) break;
            }
            if (cands.length) { found = cands.sort((u, v) => farness(v) - farness(u))[0]; break; }
          }
          if (found) break;
        }
        if (found) { lx = found.x; ly = found.y; }
      }
      __LABEL_BOXES.push({ x0: lx - bw, y0: ly - bh, x1: lx + bw, y1: ly + bh });
    }
    expandBounds(bounds, lx, ly, 12);
    out.push(
      renderMathText(item.text || item.label || item.point, lx, ly, {
        fontSize: item.fontSize || 16,
        italic: item.italic != null ? item.italic : /^[A-Za-z]$/.test(item.text || item.label || item.point),
        fill: item.fill || th.pointText
      })
    );
  }
  return out.join('\n  ');
}

// ---------- 3. 새 생성기용 장면 도구 ----------
function enlarge(svg) {
  const k = SCALE.figure, n = (v) => String(Math.round(v * 100) / 100);
  return svg
    .replace(/(<svg [^>]*?width=")([0-9.]+)(" height=")([0-9.]+)"/, (m, a, w, b, h) => a + n(w * k) + b + n(h * k) + '"')
    .replace(/font-size="([0-9.]+)"/g, (m, v) => `font-size="${n(v * SCALE.text)}"`)
    .replace(/stroke-width="([0-9.]+)"/g, (m, v) => `stroke-width="${n(v * SCALE.stroke)}"`);
}
function scene(options) {
  const so = options || {}, els = [], boxes = [], bounds = createBounds(), seenNames = {}, used = [];
  const use = () => { __LABEL_BOXES = boxes; };
  const grow = (...ps) => ps.forEach((p) => expandBounds(bounds, p.x, p.y, 6));
  const keep = (...ps) => { grow(...ps); used.push(...ps); };
  const dash = (o) => (o && o.dashed ? ` stroke-dasharray="${DASH.hidden}"` : '');
  const fill = (o) => (o && o.shade ? BW.shade : 'none');
  const S = {
    els, boxes, bounds,
    raw(svgText, ...extent) { els.push(svgText); grow(...extent); return S; },
    line(p, q, o) { keep(p, q); els.push(`<line x1="${fmt(p.x)}" y1="${fmt(p.y)}" x2="${fmt(q.x)}" y2="${fmt(q.y)}" stroke="#000000" stroke-width="${(o && o.width) || STROKE.main}" stroke-linecap="round"${dash(o)} />`); return S; },
    polygon(pts, o) { keep(...pts); els.push(`<polygon points="${pts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ')}" fill="${fill(o)}" stroke="#000000" stroke-width="${STROKE.main}" stroke-linejoin="round"${dash(o)} />`); return S; },
    circle(c, r, o) { grow({ x: c.x - r, y: c.y - r }, { x: c.x + r, y: c.y + r }); els.push(`<circle cx="${fmt(c.x)}" cy="${fmt(c.y)}" r="${fmt(r)}" fill="${fill(o)}" stroke="#000000" stroke-width="${STROKE.main}"${dash(o)} />`); return S; },
    dot(p) { keep(p); els.push(`<circle cx="${fmt(p.x)}" cy="${fmt(p.y)}" r="2.6" fill="#000000" />`); return S; },
    ticks(p, q, count) { els.push(renderTicks(p, q, count)); return S; },
    parallel(p, q, count, reverse) { els.push(renderParallelMarks(p, q, count, reverse)); return S; },
    rightAngle(v, p, q, size) { use(); els.push(renderAngle(v, p, q, { type: 'right', size }, bounds, BW, els)); return S; },
    angle(v, p, q, spec) { use(); __HAS_DOT = Boolean(spec && spec.mark === 'dot'); els.push(renderAngle(v, p, q, Object.assign({}, spec), bounds, BW, els)); return S; },
    sideLength(p, q, label, o) { use(); grow(p, q); els.push(renderSideLength(p, q, label, (o && o.points) || used.slice(), bounds, BW, o)); return S; },
    pointNames(map, o) {
      use();
      const list = ((o && o.labels) || Object.keys(map)).map((s) => (typeof s === 'string' ? { point: s } : s))
        .filter((s) => { const k = s.text || s.point; if (seenNames[k]) return false; seenNames[k] = true; return true; });
      const pts = Object.keys(map).map((k) => map[k]);
      const center = (o && o.center) || { x: pts.reduce((a, p) => a + p.x, 0) / (pts.length || 1), y: pts.reduce((a, p) => a + p.y, 0) / (pts.length || 1) };
      els.push(renderPointLabels(map, list, center, bounds, BW, els)); return S;
    },
    text(t, x, y, o) { expandBounds(bounds, x, y, 14); els.push(renderMathText(t, x, y, Object.assign({ fontSize: SIZE.side }, o))); boxes.push({ x0: x - 9, y0: y - 9, x1: x + 9, y1: y + 9 }); return S; },
    fraction(num, den, x, y, o) { expandBounds(bounds, x, y, 16); els.push(renderFraction(num, den, x, y, o)); boxes.push({ x0: x - 9, y0: y - 14, x1: x + 9, y1: y + 14 }); return S; },
    svg() { return enlarge(wrapSvg(els, bounds, so)); }
  };
  return S;
}

// ---------- 4. 자동 일관화 층: 모든 renderFigure 결과에 적용 ----------
function normalize(svg) {
  svg = String(svg);
  const root = /<svg\b[^>]*>/.exec(svg);
  if (!root || root[0].indexOf('data-figstyle') >= 0) return svg;
  const vb = /viewBox=["']\s*[-\d.]+[ ,]+[-\d.]+[ ,]+([\d.]+)/.exec(root[0]), w = /\swidth=["']([\d.]+)(?:px)?["']/.exec(root[0]);
  const k = vb && w && +vb[1] > 0 && +w[1] > 0 ? w[1] / vb[1] : 1;
  const n = (v) => String(Math.round(v * 100) / 100);
  const attr = (s, name) => { const m = new RegExp('(?:^|\\s)' + name + '=(["\'])(.*?)\\1').exec(s); return m ? m[2] : null; };
  svg = svg.replace(/<([a-zA-Z][\w-]*)((?:\s+[^\s<>=\/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?)*)(\s*\/?)>/g, (all, tag, a, end) => {
    if (!a) return all;
    // 글꼴 (고정폭 글꼴은 자리 맞춤용이라 그대로)
    a = a.replace(/(\sfont-family=)(?:"([^"]*)"|'([^']*)')/g, (m, p, v1, v2) => (/mono|courier|consolas/i.test(v1 || v2) ? m : `${p}"${FONT}"`));
    a = a.replace(/(font-family:\s*)(?![^;"]*(?:mono|ourier|onsolas))[^;"]+/g, '$1Times New Roman, Georgia, Malgun Gothic, serif');
    // 글자 크기 하한·상한 (키울 때는 1.2배까지만: 겹침 방지)
    a = a.replace(/(\sfont-size=["']|font-size:\s*)([\d.]+)(?=(?:px)?\s*["';])/g, (m, p, v) => {
      const e = v * k;
      if (e < SIZE.min - 0.05) return p + n(Math.min(SIZE.min / k, v * 1.2));
      if (e > SIZE.max + 0.05) return p + n(SIZE.max / k);
      return m;
    });
    // 선 굵기 (글자의 흰 테두리와 흰 선은 그대로)
    if (tag !== 'text' && tag !== 'tspan' && !/^(#fff(fff)?|white)$/i.test(attr(a, 'stroke') || '')) {
      a = a.replace(/(\sstroke-width=["']|stroke-width:\s*)([\d.]+)(?=(?:px)?\s*["';])/g, (m, p, v) => {
        const e = v * k, b = SCREEN_STROKE.find((r) => e >= r[0] && e < r[1]);
        return b ? p + n(b[2] / k) : m;
      });
    }
    // 점선 간격: 치수용 / 가려진 선용 두 가지 (아주 촘촘한 점선과 긴 간격은 그대로)
    a = a.replace(/(\sstroke-dasharray=["']|stroke-dasharray:\s*)([\d.]+)[ ,]+([\d.]+)(?=\s*["';])/g, (m, p, d1, d2) => {
      const e = d1 * k;
      if (e <= 2.2 || e > 7.5 || d2 * k > 10) return m;
      const t = e <= 4.7 ? SCREEN_DASH.dim : SCREEN_DASH.hidden;
      return p + n(t[0] / k) + ',' + n(t[1] / k);
    });
    // 거의 검정은 검정으로
    a = a.replace(/(\s(?:fill|stroke)=["'])#(?:000|111|111111|111827|222|222222)(?=["'])/g, '$1#000000');
    // 눈금처럼 아주 짧은 선에는 화살표를 달지 않는다
    if (tag === 'line' && /marker-(start|mid|end)=/.test(a) && attr(a, 'data-leader') == null) {
      const len = Math.hypot(attr(a, 'x2') - attr(a, 'x1'), attr(a, 'y2') - attr(a, 'y1')) * k;
      if (len < 14) a = a.replace(/\smarker-(start|mid|end)=(?:"[^"]*"|'[^']*')/g, '');
    }
    return '<' + tag + a + end + '>';
  });
  const hasFamily = /(?:^|\s)font-family=/.test(root[0]);
  return svg.replace(/<svg\b/, `<svg data-figstyle="1"${hasFamily ? '' : ` font-family="${FONT}"`}`);
}
// ---------- 5. 글자 비키기 (11/28 Flash 2차: 선이 길이·각 글자를 가로지름). 중등 단원만 켠다 ----------
// 실선이 지나가는 글자는 가장 가까운 빈자리로 조금(최대 18px) 옮기고, 점선(치수선)만 지나가면 글자에 흰 테두리를 둘러 선을 끊는다.
// 옛 자리에서 새 자리까지 다른 선을 넘지 않으므로 각 글자가 옆 각으로 넘어가지 않는다. 옮길 곳이 없으면 그대로 둔다(검사기 L32 가 잡음).
function declutter(svg) {
  if (/transform=\s*["'](?!rotate)|<pattern\b|<mask|clip-path/.test(svg) || svg.indexOf('<svg', 5) > 0) return svg;
  const at = (s, k) => { const m = new RegExp('(?:^|[ \\t\\n])' + k + '="([^"]*)"').exec(s); return m ? m[1] : null; };
  const root = /<svg\b[^>]*>/.exec(svg)[0];
  const vb = (at(root, 'viewBox') || '').split(/[ ,]+/).map(Number);
  if (vb.length !== 4) return svg;
  const k = parseFloat(at(root, 'width')) / vb[2] || 1;
  const blank = svg.replace(/<(defs|marker)\b[\s\S]*?<\/\1>/g, (m) => ' '.repeat(m.length));
  const T = [], twins = []; // twins: 흰 테두리용으로 따로 깐 같은 글자(본 글자와 함께 움직인다)
  for (const m of blank.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const a = m[1], t = m[2].replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, 'x').trim();
    const fs = +(at(a, 'font-size') || 13), x = +at(a, 'x'), y = +at(a, 'y');
    if (!t || at(a, 'x') == null || !isFinite(x) || !isFinite(y)) continue;
    if (/stroke(="|:\s*)#fff/i.test(a) && /fill(="|:\s*)#fff/i.test(a)) { twins.push({ i: m.index, all: m[0], key: x + ',' + y + t }); continue; }
    const w = [...t].reduce((s, ch) => s + (/[ .,°()\-+−]/.test(ch) ? 0.36 : /[가-힣]/.test(ch) ? 0.95 : 0.52), 0) * fs;
    const an = at(a, 'text-anchor') || 'start';
    const cx = an === 'middle' ? x : an === 'end' ? x - w / 2 : x + w / 2;
    const cy = /central|middle/.test(a) ? y : y - fs * 0.33;
    const r = /rotate\(\s*(-?[\d.]+)(?:[ ,]+(-?[\d.]+)[ ,]+(-?[\d.]+))?/.exec(a);
    const th = r ? (r[1] * Math.PI) / 180 : 0, ox = r ? +(r[2] || 0) : 0, oy = r ? +(r[3] || 0) : 0;
    const wx = r ? ox + (cx - ox) * Math.cos(th) - (cy - oy) * Math.sin(th) : cx;
    const wy = r ? oy + (cx - ox) * Math.sin(th) + (cy - oy) * Math.cos(th) : cy;
    // 길이·각·미지수 식만 옮긴다(눈금 숫자·점 이름 제외)
    const target = /\d.*(°|cm|(?<![a-z])m(?![a-z]))|[xy]\s*°|°\s*[+\-−]/.test(t);
    T.push({ i: m.index, all: m[0], key: x + ',' + y + t, t,x: wx, y: wy, hw: w / 2, hh: fs * 0.3, th, target });
  }
  if (!T.some((b) => b.target)) return svg;
  const seg = [];
  const push = (p, q, dash) => { if (p.concat(q).every(isFinite)) seg.push({ p, q, dash }); };
  for (const m of blank.matchAll(/<(line|polygon|polyline|path|circle)\b([^>]*)>/g)) {
    const tag = m[1], a = m[2], st = at(a, 'stroke');
    if (!st || st === 'none' || /^(#fff(fff)?|white)$/i.test(st) || /transform=/.test(a)) continue;
    const d = /dasharray/.test(a);
    if (tag === 'line') push([+at(a, 'x1'), +at(a, 'y1')], [+at(a, 'x2'), +at(a, 'y2')], d);
    else if (tag === 'circle') {
      const c = [+at(a, 'cx'), +at(a, 'cy')], r = +at(a, 'r');
      for (let j = 0; j < 36; j++) push([c[0] + r * Math.cos(j / 36 * 2 * Math.PI), c[1] + r * Math.sin(j / 36 * 2 * Math.PI)], [c[0] + r * Math.cos((j + 1) / 36 * 2 * Math.PI), c[1] + r * Math.sin((j + 1) / 36 * 2 * Math.PI)], d);
    } else if (tag !== 'path') {
      const P = (at(a, 'points') || '').trim().split(/\s+/).map((s) => s.split(',').map(Number));
      for (let i = 0; i + 1 < P.length; i++) push(P[i], P[i + 1], d);
      if (tag === 'polygon' && P.length > 2) push(P[P.length - 1], P[0], d);
    } else {
      let cur = null, start = null;
      for (const c of (at(a, 'd') || '').matchAll(/([MLQAZHVCmlqazhvc])([^MLQAZHVCmlqazhvc]*)/g)) {
        const v = (c[2].match(/-?[\d.]+/g) || []).map(Number), op = c[1];
        if (op === 'M') { cur = [v[0], v[1]]; start = cur; for (let i = 2; i + 1 < v.length; i += 2) { push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; } }
        else if (op === 'L') for (let i = 0; i + 1 < v.length; i += 2) { if (cur) push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; }
        else if (op === 'Q' && cur) { const s = cur; for (let j = 1; j <= 12; j++) { const u = j / 12, n = [0, 1].map((e) => (1 - u) * (1 - u) * s[e] + 2 * u * (1 - u) * v[e] + u * u * v[2 + e]); push(cur, n, d); cur = n; } }
        else if (op === 'Z' && cur && start) { push(cur, start, d); cur = start; }
        else cur = v.length >= 2 ? [v[v.length - 2], v[v.length - 1]] : null;
      }
    }
  }
  // 선분이 (cx,cy) 중심, 각 th 로 돌아간 상자 안을 지나는 길이
  const inside = (s, cx, cy, hw, hh, th) => {
    const f = (p) => { const dx = p[0] - cx, dy = p[1] - cy; return [dx * Math.cos(th) + dy * Math.sin(th), -dx * Math.sin(th) + dy * Math.cos(th)]; };
    const A = f(s.p), B = f(s.q); let lo = 0, hi = 1;
    for (const e of [0, 1]) {
      const h = e ? hh : hw, v = B[e] - A[e];
      if (Math.abs(v) < 1e-9) { if (Math.abs(A[e]) > h) return 0; continue; }
      let t0 = (-h - A[e]) / v, t1 = (h - A[e]) / v; if (t0 > t1) [t0, t1] = [t1, t0];
      lo = Math.max(lo, t0); hi = Math.min(hi, t1);
    }
    return hi > lo ? (hi - lo) * Math.hypot(B[0] - A[0], B[1] - A[1]) : 0;
  };
  const cross = (a, b, c, d) => {
    const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
    return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0;
  };
  const edits = [];
  for (const b of T) {
    if (!b.target) continue;
    const hit = seg.filter((s) => inside(s, b.x, b.y, b.hw, b.hh, b.th) > 1.5 / k);
    if (!hit.length) continue;
    if (hit.every((s) => s.dash)) {
      if (!/paint-order/.test(b.all) && !twins.some((w) => w.key === b.key)) edits.push({ b, halo: true });
      continue;
    }
    const g = 1 / k;
    let best = null;
    for (let d = 2; d <= 18 && !best; d += 1) {
      for (let j = 0; j < 24 && !best; j++) {
        const x = b.x + d * g * Math.cos(j / 24 * 2 * Math.PI), y = b.y + d * g * Math.sin(j / 24 * 2 * Math.PI);
        if (x - b.hw < vb[0] || x + b.hw > vb[0] + vb[2] || y - b.hh < vb[1] || y + b.hh > vb[1] + vb[3]) continue;
        if (seg.some((s) => inside(s, x, y, b.hw + g, b.hh + g, b.th) > 0)) continue;
        if (T.some((o) => o !== b && Math.abs(o.x - x) < o.hw + b.hw && Math.abs(o.y - y) < o.hh + b.hh + 2 * g)) continue;
        // 글자 가운데를 스치지 않던 선은 넘지 않는다
        if (seg.some((s) => inside(s, b.x, b.y, 1.5 * g, 1.5 * g, 0) === 0 && cross([b.x, b.y], [x, y], s.p, s.q))) continue;
        best = { x, y };
      }
    }
    if (best) { edits.push({ b, dx: best.x - b.x, dy: best.y - b.y }); b.x = best.x; b.y = best.y; }
  }
  const n = (v) => String(Math.round(v * 100) / 100);
  const whites = [];
  for (const e of edits.slice()) if (!e.halo) for (const w of twins) if (w.key === e.b.key) edits.push({ b: w, dx: e.dx, dy: e.dy, twin: true });
  for (const e of edits.sort((p, q) => q.b.i - p.b.i)) {
    const b = e.b;
    let s = b.all;
    if (e.halo) {
      const css = `paint-order:stroke;stroke:#ffffff;stroke-width:${n(5 / k)}px;stroke-linejoin:round;`;
      s = /^<text\b[^>]*\sstyle="/.test(s) ? s.replace(/(\sstyle=")/, '$1' + css) : s.replace('<text', `<text style="${css}"`);
    } else {
      s = s.replace(/(<(?:text|tspan)\b[^>]*?\sx=")(-?[\d.]+)/g, (m, p, v) => p + n(+v + e.dx))
        .replace(/(<(?:text|tspan)\b[^>]*?\sy=")(-?[\d.]+)/g, (m, p, v) => p + n(+v + e.dy))
        .replace(/rotate\(\s*(-?[\d.]+)[ ,]+(-?[\d.]+)[ ,]+(-?[\d.]+)/, (m, r, ox, oy) => `rotate(${r} ${n(+ox + e.dx)} ${n(+oy + e.dy)}`);
      if (!e.twin) whites.push({ x: b.x - e.dx, y: b.y - e.dy, dx: e.dx, dy: e.dy });
    }
    svg = svg.slice(0, b.i) + s + svg.slice(b.i + b.all.length);
  }
  // 옮긴 글자 밑에 깔던 흰 네모도 함께 옮긴다
  if (whites.length) svg = svg.replace(/<rect\b[^>]*>/g, (r) => {
    if (!/fill="(#fff(fff)?|white)"/i.test(r)) return r;
    const x = +at(r, 'x'), y = +at(r, 'y'), w = +at(r, 'width'), h = +at(r, 'height');
    const m = whites.find((q) => h < 30 && Math.abs(x + w / 2 - q.x) < 3 && Math.abs(y + h / 2 - q.y) < 4);
    return m ? r.replace(/(\sx=")[^"]*/, '$1' + n(x + m.dx)).replace(/(\sy=")[^"]*/, '$1' + n(y + m.dy)) : r;
  });
  return svg;
}
function install(mod) {
  const base = mod.exports && mod.exports.renderFigure;
  if (!base || base.__figstyle) return;
  const wrapped = function () { const s = normalize(base.apply(this, arguments)); return api.declutterOn ? declutter(s) : s; };
  wrapped.__figstyle = true;
  mod.exports.renderFigure = wrapped;
}
const using = (boxes, fn) => { __LABEL_BOXES = boxes || []; return fn(); };
// 기본 도구가 자기 글자칸(boxes)을 넘겨 부르는 통로
const core = {
  text: renderMathText, ticks: renderTicks, parallel: renderParallelMarks, segments: collectSegments, segHitsRect, createBounds, expandBounds, wrapSvg,
  angle: (b, hasDot, ...args) => { __HAS_DOT = hasDot; return using(b, () => renderAngle(...args)); },
  sideLength: (b, ...args) => using(b, () => renderSideLength(...args)),
  pointLabels: (b, ...args) => using(b, () => renderPointLabels(...args))
};
const api = { VERSION: '1128', FONT, SIZE, STROKE, DASH, SCALE, scene, normalize, declutter, install, enlarge, fraction: renderFraction, text: renderMathText, core };
return api;
})();
if (typeof module === 'object' && module && /figstyle\.js$/.test(module.filename || '')) module.exports = FIGSTYLE;
/**
 * common/people.js — 초등 문제 그림용 사람 그리기 공통 부품 (단일 원본, 2026-11-28)
 * 순수 SVG 문자열 함수. 외부 이미지·글꼴 없음. 브라우저와 node 둘 다 동작.
 * common/inject.py 가 units/<단원>/figure_tools.js 의 FIGSTYLE 블록 바로 뒤에 넣는다(전역 PEOPLE).
 * 사용법: common/people_spec.md
 *
 *   PEOPLE.person(cx, by, {role, pose, seed, height, facing, item, ...})  -> SVG 조각 (발바닥이 by)
 *   PEOPLE.draw(cx, by, opts)  -> {svg, box:{x0,y0,x1,y1}, attrs}
 *   PEOPLE.row(n 또는 [opts...], {x0, x1, by, height, gap, pose, seed, labels, ...}) -> {svg, xs, height, scale, boxes}
 *   PEOPLE.svg(opts, {height, pad})  -> 사람 한 명 독립 <svg>
 *   PEOPLE.queueScene({count, seed, pose, height, labels, ground}) -> 한 줄 장면 독립 <svg>
 *   PEOPLE.hand(cx, cy, {angle, skin, size, fingers, open}) / PEOPLE.reachArm(p0, p1, {...}) -> 손·팔 조각
 */
var PEOPLE = (function () {
const INK = '#2e2f3e';
const NAMED = { '빨강': '#f05454', '주황': '#ff9933', '노랑': '#ffd43b', '초록': '#5cc46a', '파랑': '#4d94f0', '보라': '#a070e8',
  '분홍': '#ff85b8', '하늘': '#7cc4f2', '청록': '#3fbfae', '남색': '#3d5a99', '검정': '#3a3b48', '하양': '#ffffff', '회색': '#a8aebc',
  '갈색': '#b87d4b', '베이지': '#e9d3a8' };
const SKINS = ['#ffe4cf', '#fcd8bb', '#f6caa5', '#ecb992', '#dda57d'];
const HAIRC = { black: '#2b2523', dark: '#45302a', brown: '#6e4a33', gray: '#a3a2a8', white: '#dcdbe0' };
const TOPS = ['#f05454', '#ff9933', '#ffd43b', '#5cc46a', '#4d94f0', '#a070e8', '#ff85b8', '#3fbfae', '#7cc4f2', '#ffffff', '#3d5a99', '#f6a5c0'];
const PANTS = ['#3d5a99', '#5677b3', '#5b5f6b', '#c9a873', '#3a3b48', '#8a5830'];
const SHOES = ['#3a3b48', '#ffffff', '#f05454', '#4d94f0', '#8a5830', '#ff85b8', '#5cc46a'];
const BAGS = ['#f05454', '#4d94f0', '#ffd43b', '#5cc46a', '#a070e8', '#ff9933', '#ff85b8'];

// 몸 비율(머리 높이 h 단위). heads = 등신
const ROLE = {
  boy:     { heads: 3.9, kid: 1, sex: 'm', cy: .56, R: .42, T: .46, B: .44, chin: 0,   neck: .11, shY: 1.08, sw: .50, waist: 1.85, hipY: 2.30, hipX: .16, legW: .26, armW: .19, hand: .12, up: .60, fore: .55, thigh: .78, shin: .70 },
  girl:    { heads: 3.9, kid: 1, sex: 'f', cy: .56, R: .42, T: .46, B: .44, chin: 0,   neck: .105, shY: 1.08, sw: .47, waist: 1.85, hipY: 2.30, hipX: .155, legW: .245, armW: .18, hand: .115, up: .60, fore: .55, thigh: .78, shin: .70 },
  man:     { heads: 4.9, kid: 0, sex: 'm', cy: .55, R: .37, T: .47, B: .46, chin: .14, neck: .125, shY: 1.15, sw: .66, waist: 2.10, hipY: 2.60, hipX: .16, legW: .285, armW: .21, hand: .13, up: .86, fore: .76, thigh: 1.12, shin: 1.06 },
  woman:   { heads: 4.8, kid: 0, sex: 'f', cy: .55, R: .355, T: .46, B: .45, chin: .16, neck: .11, shY: 1.13, sw: .54, waist: 2.00, hipY: 2.55, hipX: .15, legW: .245, armW: .18, hand: .118, up: .82, fore: .74, thigh: 1.10, shin: 1.05 },
  grandpa: { heads: 4.7, kid: 0, sex: 'm', cy: .55, R: .37, T: .47, B: .46, chin: .12, neck: .125, shY: 1.15, sw: .62, waist: 2.05, hipY: 2.50, hipX: .16, legW: .27, armW: .2, hand: .125, up: .84, fore: .74, thigh: 1.06, shin: 1.02 },
  grandma: { heads: 4.5, kid: 0, sex: 'f', cy: .55, R: .36, T: .46, B: .45, chin: .14, neck: .11, shY: 1.13, sw: .55, waist: 1.95, hipY: 2.40, hipX: .155, legW: .24, armW: .175, hand: .115, up: .78, fore: .70, thigh: 1.00, shin: .98 }
};
const ROLE_KO = { '남자아이': 'boy', '여자아이': 'girl', '아빠': 'man', '남자': 'man', '엄마': 'woman', '여자': 'woman', '할아버지': 'grandpa', '할머니': 'grandma', '선생님': 'woman' };
// 아이 키를 1로 볼 때 어른 키 (row 에서 같은 줄에 섞을 때)
const REL = { boy: 1, girl: 1, man: 1.32, woman: 1.26, grandpa: 1.24, grandma: 1.16 };
const HAIRS = ['short', 'sidepart', 'buzz', 'spiky', 'curly', 'bob', 'ponytail', 'pigtails', 'long', 'bun', 'bald'];
const HAIR_BY_ROLE = {
  boy: ['short', 'sidepart', 'buzz', 'spiky', 'curly', 'short', 'sidepart'],
  girl: ['bob', 'ponytail', 'pigtails', 'long', 'bun', 'ponytail', 'bob', 'curly'],
  man: ['short', 'sidepart', 'buzz', 'curly', 'short'],
  woman: ['bob', 'long', 'ponytail', 'bun', 'curly'],
  grandpa: ['bald', 'buzz', 'sidepart'],
  grandma: ['bun', 'curly', 'bob']
};
// 자세: 각도는 아래쪽 기준, + 는 보는 쪽(facing). [위팔, 아래팔], [넓적다리, 정강이]
const POSE = {
  stand: { armF: [9, 4], armB: [-9, -4], legF: [2, 0], legB: [-2, 0] },
  wave:  { armF: [162, 174], armB: [-9, -4], legF: [2, 0], legB: [-2, 0], open: 1 },
  walk:  { armF: [10, 18], armB: [-16, -8], legF: [19, 8], legB: [-15, -30], side: 1 },
  run:   { armF: [34, 118], armB: [-46, 18], legF: [58, -18], legB: [-24, -42], side: 1, lean: .16 },
  sit:   { armF: [20, 76], armB: [14, 72], legF: [88, 1], legB: [84, -3], side: 1, seat: 1 },
  hold:  { armF: [14, -112], armB: [-14, 112], legF: [2, 0], legB: [-2, 0] },
  back:  { armF: [9, 4], armB: [-9, -4], legF: [2, 0], legB: [-2, 0], back: 1 }
};
const POSES = ['stand', 'wave', 'walk', 'run', 'sit', 'hold', 'back'];
const POSE_KO = { '서기': 'stand', '손들기': 'wave', '손 들기': 'wave', '걷기': 'walk', '달리기': 'run', '앉기': 'sit', '들기': 'hold', '뒷모습': 'back' };
const ITEMS = ['book', 'ball', 'box', 'balloon', 'flag', 'bag'];

const fmt = (v) => String(Math.round(v * 10) / 10);
const rad = (d) => d * Math.PI / 180;
function color(c, def) { if (!c) return def; if (NAMED[c]) return NAMED[c]; return /^(#[0-9a-fA-F]{3,8}|rgb|hsl)/.test(String(c)) ? c : def; }
function rng(seed) {
  let a = 0;
  if (typeof seed === 'string') { for (let i = 0; i < seed.length; i++) a = (a * 31 + seed.charCodeAt(i)) >>> 0; } else a = (Number(seed) || 1) >>> 0;
  a = (a * 2654435761 + 12345) >>> 0;
  const next = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  next(); next();
  return { next, pick: (L) => L[Math.floor(next() * L.length) % L.length], chance: (p) => next() < p };
}
function mix(c1, c2, t) {
  const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const a = p(c1), b = p(c2);
  return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

// 문제에 자주 나오는 이름으로 남녀 짐작 (모르는 이름은 seed 로)
const GIRL_NAMES = '서연 하윤 수아 지아 하은 서윤 민서 예린 유나 채원 소희 은지 지현 수빈 다은 예은 서현 나연 유진 혜원 미나 영희 지혜 수진 은서 지은 가은 윤서 소율 아린 하린 예나 서아 채은 지유 다인 수연 민지 보람 소연 지수 은비 혜진 미소 선아 수지 아영 나은 세아 예서 시은 주아 하율 이서 혜인 유리 해린 다현 소윤 민주 나래 슬기 진아 경희 정희 순희 지은이 지윤'.split(' ');
const BOY_NAMES = '민준 도윤 지훈 예준 태오 도현 지호 민수 준서 시우 하준 주원 건우 현우 우진 선우 서준 철수 태민 준호 동현 승민 재민 지성 민호 성민 준우 은우 유준 정우 승우 지환 승현 시윤 준혁 도훈 민재 현준 지후 이준 태윤 우현 진우 영수 상우 동민 준영 민규 태양 한결 시후 로운 지섭 기현 재윤 윤호 경민 형준 석진 영호 동수 길동 진호 승호 태현 민혁 도진 준수 영민 재현 성훈 대한'.split(' ');
function roleFromName(n) {
  if (!n) return null;
  n = String(n).trim();
  const F = { '엄마': 'woman', '어머니': 'woman', '이모': 'woman', '고모': 'woman', '선생님': 'woman', '할머니': 'grandma', '누나': 'girl', '언니': 'girl',
    '아빠': 'man', '아버지': 'man', '삼촌': 'man', '할아버지': 'grandpa', '형': 'boy', '오빠': 'boy' };
  if (F[n]) return F[n];
  if (GIRL_NAMES.indexOf(n) >= 0) return 'girl';
  if (BOY_NAMES.indexOf(n) >= 0) return 'boy';
  return null;
}

// ---------- 1. 속성 정하기 (seed 로 고정) ----------
function resolve(o) {
  o = o || {};
  const r = rng(o.seed == null ? 1 : o.seed);
  let role = ROLE_KO[o.role] || o.role || roleFromName(o.name) || (r.chance(0.5) ? 'boy' : 'girl');
  if (!ROLE[role]) throw new Error('PEOPLE: 모르는 role ' + role);
  const RO = ROLE[role];
  let pose = POSE_KO[o.pose] || o.pose || 'stand';
  if (!POSE[pose]) throw new Error('PEOPLE: 모르는 pose ' + pose);
  const hair = o.hair || r.pick(HAIR_BY_ROLE[role]);
  if (HAIRS.indexOf(hair) < 0) throw new Error('PEOPLE: 모르는 hair ' + hair);
  const old = role === 'grandpa' || role === 'grandma';
  const hairColor = color(o.hairColor, old ? HAIRC[r.pick(['gray', 'white', 'gray'])] : HAIRC[r.pick(['black', 'black', 'dark', 'dark', 'brown'])]);
  const skin = o.skin != null ? (typeof o.skin === 'number' ? SKINS[o.skin % SKINS.length] : o.skin) : SKINS[r.pick([0, 1, 1, 2, 2, 3, 4])];
  // 옷
  let top, sleeve, bottom;
  const tk = r.next();
  if (role === 'boy') { top = 'tee'; sleeve = tk < .6 ? 'short' : 'long'; bottom = r.chance(.6) ? 'pants' : 'shorts'; }
  else if (role === 'girl') { const k = r.next(); top = k < .3 ? 'dress' : 'tee'; sleeve = tk < .6 ? 'short' : 'long'; bottom = top === 'dress' ? 'none' : (k < .62 ? 'skirt' : k < .85 ? 'pants' : 'shorts'); }
  else if (role === 'man') { top = r.chance(.6) ? 'collar' : 'tee'; sleeve = top === 'collar' ? 'long' : (tk < .5 ? 'short' : 'long'); bottom = 'pants'; }
  else if (role === 'woman') { const k = r.next(); top = k < .3 ? 'dress' : k < .65 ? 'collar' : 'tee'; sleeve = tk < .5 ? 'short' : 'long'; bottom = top === 'dress' ? 'none' : (r.chance(.5) ? 'skirt' : 'pants'); }
  else if (role === 'grandpa') { top = 'cardigan'; sleeve = 'long'; bottom = 'pants'; }
  else { top = 'cardigan'; sleeve = 'long'; bottom = 'longskirt'; }
  if (o.top) top = o.top; if (o.sleeve) sleeve = o.sleeve; if (o.bottom) bottom = o.bottom;
  if (top === 'dress') bottom = 'none';
  const topColor = color(o.shirt, r.pick(TOPS));
  let botColor = color(o.pants, (bottom === 'skirt' || bottom === 'longskirt') ? r.pick(old ? ['#8a5830', '#5b5f6b', '#3d5a99', '#a070e8'] : TOPS) : r.pick(PANTS));
  if (botColor === topColor) botColor = bottom === 'pants' || bottom === 'shorts' ? '#3d5a99' : '#5b5f6b';
  const shoes = color(o.shoes, r.pick(old ? ['#3a3b48', '#8a5830'] : SHOES));
  const bag = o.bag != null ? o.bag : (RO.kid && r.chance(.35));
  const bagColor = color(o.bagColor, r.pick(BAGS));
  const glasses = o.glasses != null ? o.glasses : r.chance({ boy: .08, girl: .06, man: .3, woman: .15, grandpa: .65, grandma: .45 }[role]);
  const facing = o.facing === -1 || o.facing === 'left' ? -1 : 1;
  const item = o.item || (pose === 'hold' ? r.pick(['book', 'ball', 'box', 'balloon']) : null);
  if (item && ITEMS.indexOf(item) < 0) throw new Error('PEOPLE: 모르는 item ' + item);
  const itemColor = color(o.itemColor, r.pick(BAGS));
  const back = !!(o.back || POSE[pose].back);
  const hat = !!o.hat, hatColor = color(typeof o.hat === 'string' ? o.hat : o.hatColor, '#f05454');
  return { hat, hatColor, role, pose, hair, hairColor, skin, top, sleeve, bottom, topColor, botColor, shoes, bag, bagColor, glasses, facing, item, itemColor, back,
    tie: r.pick(['#f05454', '#ff85b8', '#ffd43b', '#4d94f0', '#a070e8']), sock: r.chance(.7) ? '#ffffff' : null };
}

// ---------- 2. 그리기 바탕 ----------
function canvas(cx, by, h, f, footY, ow) {
  const out = [];
  const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  const boxes = {}; let sec = 'ground';
  const X = (x) => cx + f * x * h, Y = (y) => by + (y - footY) * h;
  const grow1 = (b, px, py, r) => { b.x0 = Math.min(b.x0, px - r); b.x1 = Math.max(b.x1, px + r); b.y0 = Math.min(b.y0, py - r); b.y1 = Math.max(b.y1, py + r); };
  const grow = (px, py, r) => { grow1(box, px, py, r); grow1(boxes[sec] = boxes[sec] || { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity }, px, py, r); };
  const P = (x, y, r) => { const a = X(x), b = Y(y); grow(a, b, (r || 0) * h + ow / 2); return fmt(a) + ',' + fmt(b); };
  const st = (o, fill) => {
    o = o || {};
    let s = ` fill="${fill || 'none'}"`;
    if (o.stroke !== false) s += ` stroke="${o.stroke || INK}" stroke-width="${fmt(o.sw || ow)}" stroke-linejoin="round" stroke-linecap="round"`;
    if (o.opacity != null) s += ` opacity="${o.opacity}"`;
    return s;
  };
  const C = {
    out, box, boxes, X, Y, h, ow,
    section(name) { sec = name; out.push('\u0001' + name); },
    d(cmds) {
      return cmds.map((c) => {
        if (c[0] === 'Z') return 'Z';
        const ps = []; for (let i = 1; i < c.length; i += 2) ps.push(P(c[i], c[i + 1]));
        return c[0] + ps.join(' ');
      }).join(' ');
    },
    path(cmds, fill, o) { out.push(`<path d="${C.d(cmds)}"${st(o, fill)}/>`); },
    poly(pts, fill, o) { C.path(pts.map((p, i) => [i ? 'L' : 'M', p[0], p[1]]).concat([['Z']]), fill, o); },
    blob(pts, fill, o) { C.path(smooth(pts), fill, o); },
    ellipse(x, y, rx, ry, fill, o) {
      o = o || {};
      const rot = (o.rot || 0) * f;
      const a = X(x), b = Y(y), RX = rx * h, RY = ry * h;
      grow(a, b, Math.max(RX, RY) + ow / 2);
      out.push(`<ellipse cx="${fmt(a)}" cy="${fmt(b)}" rx="${fmt(RX)}" ry="${fmt(RY)}"${rot ? ` transform="rotate(${fmt(rot)} ${fmt(a)} ${fmt(b)})"` : ''}${st(o, fill)}/>`);
    },
    // 굵은 외곽선 + 평면색 팔다리 (관절은 둥글게)
    limb(pts, w, fill, o) {
      o = o || {};
      const pp = pts.map((p) => P(p[0], p[1], w / 2)).join(' ');
      if (o.stroke !== false) out.push(`<polyline points="${pp}" fill="none" stroke="${INK}" stroke-width="${fmt(w * h + 2 * ow)}" stroke-linecap="round" stroke-linejoin="round"/>`);
      out.push(`<polyline points="${pp}" fill="none" stroke="${fill}" stroke-width="${fmt(w * h)}" stroke-linecap="round" stroke-linejoin="round"/>`);
    },
    line(pts, w, col) { out.push(`<polyline points="${pts.map((p) => P(p[0], p[1])).join(' ')}" fill="none" stroke="${col || INK}" stroke-width="${fmt(w)}" stroke-linecap="round" stroke-linejoin="round"/>`); },
    raw(s) { out.push(s); }
  };
  return C;
}
// 닫힌 매끈한 곡선(Catmull-Rom → 베지에)
function smooth(pts) {
  const n = pts.length, cmds = [['M', pts[0][0], pts[0][1]]];
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    cmds.push(['C', p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]]);
  }
  cmds.push(['Z']);
  return cmds;
}
const arcPts = (cx, cy, rx, ry, a0, a1, n, wob) => {   // 수학 각도(위가 +), y 는 아래가 +
  const L = [];
  for (let i = 0; i <= n; i++) {
    const a = rad(a0 + (a1 - a0) * i / n), k = wob ? (i % 2 ? 1 + wob : 1) : 1;
    L.push([cx + rx * k * Math.cos(a), cy - ry * k * Math.sin(a)]);
  }
  return L;
};
const tr = (L, dx, dy) => L.map((p) => [p[0] + dx, p[1] + dy]);
const mirror = (L) => L.map((p) => [-p[0], p[1]]).reverse();

// ---------- 3. 머리카락 ----------
// 반환: {back: [모양...], front: [모양...]}  모양 = {pts, sharp} 또는 {ell:[x,y,rx,ry,rot], fill}
function hairShapes(A, RO, backView) {
  const R = RO.R, T = RO.T, hc = A.hairColor, st = A.hair;
  const skull = (ex, ey, wob, n) => arcPts(0, -.02, R + ex, T + ey, 192, -12, n || 12, wob);
  const back = [], front = [];
  const add = (L, pts, extra) => L.push(Object.assign({ pts, fill: hc }, extra || {}));
  if (backView) {
    if (st === 'bald') {
      add(front, [[-R - .01, -.12], [-R * .7, .1], [0, .16], [R * .7, .1], [R + .01, -.12], [R + .03, .2], [R * .6, .36], [0, .4], [-R * .6, .36], [-R - .03, .2]]);
      return { back, front };
    }
    const wob = st === 'curly' ? .06 : 0, spiky = st === 'spiky';
    let nape = [[R + .03, .26], [R * .55, .36], [0, .38], [-R * .55, .36], [-R - .03, .26]];
    if (st === 'bob') nape = [[R + .1, .38], [R * .5, .44], [-R * .5, .44], [-R - .1, .38]];
    if (st === 'long') nape = [[R + .14, .95], [R * .4, 1.02], [-R * .4, 1.02], [-R - .14, .95]];
    const top = skull(st === 'buzz' ? .02 : .05, st === 'buzz' ? .03 : .07, wob || (spiky ? .14 : 0), spiky ? 14 : 16);
    add(front, top.concat(nape), { sharp: spiky });
    if (st === 'ponytail') add(front, [[-.1, -.1], [.1, -.1], [.14, .35], [.06, .82], [-.06, .82], [-.14, .35]]);
    if (st === 'pigtails') { add(front, [[R - .05, .0], [R + .3, .25], [R + .16, .66], [R + .02, .3]]); add(front, mirror([[R - .05, .0], [R + .3, .25], [R + .16, .66], [R + .02, .3]])); }
    if (st === 'bun') front.push({ ell: [0, -T + .02, .2, .19], fill: hc });
    if (st === 'ponytail') front.push({ ell: [0, -.1, .07, .05], fill: A.tie });
    return { back, front };
  }
  // 앞모습
  switch (st) {
    case 'short': {
      const u = RO.kid ? 0 : .08;   // 어른은 이마를 더 드러낸다
      add(front, skull(.05, .07).concat([[R + .03, .1 - u * 1.5], [R - .03, .1 - u * 1.5], [R - .04, -.12 - u], [R * .6, -.22 - u], [R * .2, -.18 - u], [-R * .2, -.23 - u], [-R * .6, -.19 - u], [-R + .04, -.12 - u], [-R + .03, .1 - u * 1.5], [-R - .03, .1 - u * 1.5]]));
      break;
    }
    case 'sidepart': {
      const u = RO.kid ? 0 : .06;
      add(front, skull(.06, .08).concat([[R + .03, .08 - u], [R - .03, .08 - u], [R - .05, -.16 - u], [R * .55, -.3 - u * .5], [R * .1, -.3 - u * .5], [-R * .3, -.2 - u], [-R * .7, -.1 - u], [-R + .03, .0 - u], [-R + .03, .08 - u], [-R - .03, .08 - u]]));
      break;
    }
    case 'buzz':
      add(front, skull(.02, .035).concat([[R + .01, -.02], [R - .03, -.02], [R - .06, -.2], [R * .5, -.31], [-R * .5, -.31], [-R + .06, -.2], [-R + .03, -.02], [-R - .01, -.02]]));
      break;
    case 'spiky':
      add(front, skull(.04, .06, .16, 14).concat([[R + .03, .06], [R - .03, .06], [R - .04, -.12], [R * .6, -.24], [R * .38, -.13], [R * .12, -.25], [-R * .14, -.14], [-R * .4, -.25], [-R * .66, -.15], [-R + .04, -.12], [-R + .03, .06], [-R - .03, .06]]), { sharp: true });
      break;
    case 'curly':
      add(front, skull(.08, .09, .07, 18).concat([[R + .07, .14], [R - .02, .1], [R - .04, -.1], [R * .55, -.2], [0, -.17], [-R * .55, -.2], [-R + .04, -.1], [-R + .02, .1], [-R - .07, .14]]));
      break;
    case 'bob':
      add(back, arcPts(0, -.02, R + .11, T + .1, 200, -20, 12).concat([[R + .12, .4], [R * .45, .44], [-R * .45, .44], [-R - .12, .4]]));
      add(front, skull(.07, .09).concat([[R + .1, .34], [R - .01, .34], [R - .03, .0], [R * .6, -.13], [0, -.12], [-R * .6, -.13], [-R + .03, .0], [-R + .01, .34], [-R - .1, .34]]));
      break;
    case 'long':
      add(back, arcPts(0, -.02, R + .12, T + .1, 205, -25, 12).concat([[R + .2, .95], [R * .3, 1.02], [-R * .3, 1.02], [-R - .2, .95]]));
      add(front, skull(.07, .09).concat([[R + .1, .5], [R - .01, .45], [R - .02, .02], [R * .6, -.22], [R * .15, -.36], [0, -T + .1], [-R * .15, -.36], [-R * .6, -.22], [-R + .02, .02], [-R + .01, .45], [-R - .1, .5]]));
      break;
    case 'ponytail':
      add(back, [[-R * .3, -T + .02], [-R - .14, -.3], [-R - .34, .05], [-R - .3, .5], [-R - .2, .66], [-R - .12, .3], [-R * .5, -.1]]);
      add(front, skull(.06, .08).concat([[R + .03, .1], [R - .03, .1], [R - .04, -.12], [R * .45, -.25], [-R * .05, -.17], [-R * .5, -.22], [-R + .04, -.1], [-R + .03, .1], [-R - .03, .1]]));
      front.push({ ell: [-R - .08, -.3, .07, .05, -40], fill: A.tie, late: true });
      break;
    case 'pigtails': {
      const tail = [[R - .04, -.08], [R + .3, .18], [R + .2, .62], [R + .1, .58], [R + .02, .25]];
      add(back, tail); add(back, mirror(tail));
      add(front, skull(.06, .08).concat([[R + .04, .08], [R - .03, .08], [R - .03, -.08], [R * .5, -.2], [R * .1, -.3], [0, -T + .12], [-R * .1, -.3], [-R * .5, -.2], [-R + .03, -.08], [-R + .03, .08], [-R - .04, .08]]));
      front.push({ ell: [R + .06, -.06, .06, .06], fill: A.tie, late: true });
      front.push({ ell: [-R - .06, -.06, .06, .06], fill: A.tie, late: true });
      break;
    }
    case 'bun':
      back.push({ ell: [0, -T - .1, .19, .17], fill: hc });
      add(front, skull(.03, .045).concat([[R + .02, .02], [R - .03, .02], [R - .06, -.18], [R * .5, -.31], [.04, -.28], [-.04, -.28], [-R * .5, -.31], [-R + .06, -.18], [-R + .03, .02], [-R - .02, .02]]));
      break;
    case 'bald':
      front.push({ ell: [R - .02, -.0, .085, .19, 8], fill: hc });
      front.push({ ell: [-R + .02, -.0, .085, .19, -8], fill: hc });
      break;
  }
  return { back, front };
}
function drawShapes(C, L, hx, cy) {
  L.forEach((s) => {
    if (s.ell) { const e = s.ell; C.ellipse(hx + e[0], cy + e[1], e[2], e[3], s.fill, { rot: e[4] || 0 }); return; }
    const pts = tr(s.pts, hx, cy);
    if (s.sharp) C.poly(pts, s.fill); else C.blob(pts, s.fill);
  });
}

// ---------- 4. 물건 ----------
function drawItem(C, A, kind, x, y, s) {
  const ic = A.itemColor;
  if (kind === 'book') {
    C.poly([[x - .32 * s, y - .25 * s], [x + .32 * s, y - .25 * s], [x + .32 * s, y + .25 * s], [x - .32 * s, y + .25 * s]], ic);
    C.poly([[x - .26 * s, y - .19 * s], [x + .02 * s, y - .19 * s], [x + .02 * s, y - .03 * s], [x - .26 * s, y - .03 * s]], '#ffffff', { sw: C.ow * .7 });
    C.line([[x + .22 * s, y - .25 * s], [x + .22 * s, y + .25 * s]], C.ow * .8);
  } else if (kind === 'ball') {
    C.ellipse(x, y, .3 * s, .3 * s, ic);
    C.path([['M', x - .3 * s, y], ['Q', x, y + .12 * s, x + .3 * s, y]], 'none', { sw: C.ow * .8 });
    C.path([['M', x, y - .3 * s], ['Q', x - .1 * s, y, x, y + .3 * s]], 'none', { sw: C.ow * .8 });
  } else if (kind === 'box') {
    C.poly([[x - .3 * s, y - .28 * s], [x + .3 * s, y - .28 * s], [x + .3 * s, y + .28 * s], [x - .3 * s, y + .28 * s]], ic);
    C.poly([[x - .06 * s, y - .28 * s], [x + .06 * s, y - .28 * s], [x + .06 * s, y + .28 * s], [x - .06 * s, y + .28 * s]], '#ffffff', { sw: C.ow * .7 });
  } else if (kind === 'balloon') {
    C.line([[x, y], [x + .05, y - .45], [x - .03, y - .85]], C.ow * .7);
    C.ellipse(x - .03, y - 1.2, .3, .36, ic);
    C.ellipse(x - .12, y - 1.32, .06, .09, '#ffffff', { stroke: false, opacity: .55 });
    C.poly([[x - .07, y - .82], [x + .01, y - .82], [x - .03, y - .87]], ic, { sw: C.ow * .7 });
  } else if (kind === 'flag') {
    C.line([[x, y + .2], [x, y - .95]], C.ow * 1.3, '#8a5830');
    C.poly([[x, y - .95], [x + .5, y - .8], [x, y - .62]], ic);
  } else if (kind === 'bag') {
    C.path([['M', x - .12, y + .02], ['Q', x, y - .16, x + .12, y + .02]], 'none', { sw: C.ow * 1.2 });
    C.poly([[x - .22, y + .02], [x + .22, y + .02], [x + .25, y + .38], [x - .25, y + .38]], ic);
  }
}

// ---------- 5. 사람 한 명 ----------
function draw(cx, by, opts) {
  opts = opts || {};
  const A = resolve(opts);
  const RO = ROLE[A.role];
  const PS = Object.assign({}, POSE[A.pose]);
  if (A.pose === 'hold' && (A.item === 'balloon' || A.item === 'flag')) { PS.armF = [160, 172]; PS.armB = [-9, -4]; }
  if (A.pose === 'hold' && A.item === 'bag') { PS.armF = [8, 3]; PS.armB = [-9, -4]; }
  const H = +(opts.height || 100), h = H / RO.heads, f = A.facing;
  const ow = Math.max(1.1, Math.min(2.3, h * .075));
  const side = !!PS.side, lean = PS.lean || 0;
  const { cy, R, T, B, shY, hipY, hipX: hx0, legW, armW } = RO;
  const hipX = side ? hx0 * .6 : hx0;
  const sw = side ? RO.sw * .9 : RO.sw;
  const LN = (x, y) => [x + lean * (hipY - y), y];         // 상체 기울이기
  // 다리
  const leg = (hip, a) => {
    const k = [hip[0] + RO.thigh * Math.sin(rad(a[0])), hip[1] + RO.thigh * Math.cos(rad(a[0]))];
    const an = [k[0] + RO.shin * Math.sin(rad(a[1])), k[1] + RO.shin * Math.cos(rad(a[1]))];
    return { hip, k, an, a2: a[1] };
  };
  const legB = leg([-hipX, hipY], PS.legB), legF = leg([hipX, hipY], PS.legF);
  const shoeRx = legW * (RO.kid ? .66 : .74), shoeRy = legW * (RO.kid ? .36 : .34);
  const shoe = (L, outward) => {
    if (!side) return { x: L.an[0] + outward * .025, y: L.an[1] + .06, rot: 0, bot: L.an[1] + .06 + shoeRy };
    const t = rad(L.a2), d = [Math.sin(t), Math.cos(t)], toe = [Math.cos(t), -Math.sin(t)];
    const x = L.an[0] + toe[0] * shoeRx * .45 + d[0] * .05, y = L.an[1] + toe[1] * shoeRx * .45 + d[1] * .05;
    const rot = Math.atan2(toe[1], toe[0]) * 180 / Math.PI;
    const ext = Math.sqrt(Math.pow(shoeRx * Math.sin(rad(rot)), 2) + Math.pow(shoeRy * Math.cos(rad(rot)), 2));
    return { x, y, rot, bot: y + ext };
  };
  const shB = shoe(legB, -1), shF = shoe(legF, 1);
  const footY = Math.max(shB.bot, shF.bot);
  const C = canvas(cx, by, h, f, footY, ow);
  const sk = A.skin, skLine = mix(sk, '#8a4a2a', .45);
  C.section('ground');
  // 그림자
  C.ellipse((legB.an[0] + legF.an[0]) / 2, footY, Math.max(.5, Math.abs(legF.an[0] - legB.an[0]) / 2 + .35), .09, '#000', { stroke: false, opacity: .08 });
  // 의자(앉기)
  if (PS.seat && opts.seat !== false) {
    const sy = hipY + legW * .5, sx0 = -.45, sx1 = .5;
    C.limb([[sx0 + .08, sy], [sx0 + .12, footY]], .09, '#b87d4b');
    C.limb([[sx1 - .08, sy], [sx1 - .12, footY]], .09, '#b87d4b');
    C.poly([[sx0, sy], [sx1, sy], [sx1, sy + .13], [sx0, sy + .13]], '#e0b088');
  }
  // 머리 위치
  const head = LN(0, cy), hxp = head[0], hyp = head[1];
  const HS = hairShapes(A, RO, A.back);
  C.section('hairback');
  if (!A.back) drawShapes(C, HS.back, hxp, hyp);
  // 팔 계산
  const shJ = (s) => { const p = LN(s * (sw - .11), shY + .13); return p; };
  const arm = (s, a) => {
    const sp = shJ(s), e = [sp[0] + RO.up * Math.sin(rad(a[0])), sp[1] + RO.up * Math.cos(rad(a[0]))];
    const w = [e[0] + RO.fore * Math.sin(rad(a[1])), e[1] + RO.fore * Math.cos(rad(a[1]))];
    return { sp, e, w, a2: a[1] };
  };
  const aB = arm(-1, PS.armB), aF = arm(1, PS.armF);
  const drawArm = (a) => {
    const pts = [a.sp, a.e, a.w];
    if (A.sleeve === 'long' || A.top === 'cardigan') {
      C.limb(pts, armW * 1.12, A.top === 'cardigan' ? A.topColor : A.topColor);
    } else {
      C.limb(pts, armW, sk);
      const t = .42, m = [a.sp[0] + (a.e[0] - a.sp[0]) * t, a.sp[1] + (a.e[1] - a.sp[1]) * t];
      C.limb([a.sp, m], armW * 1.38, A.top === 'dress' ? A.topColor : A.topColor);
    }
  };
  const drawHand = (a, open) => {
    const t = rad(a.a2), d = [Math.sin(t), Math.cos(t)];
    const hr = RO.hand * (open ? 1.15 : 1);
    const x = a.w[0] + d[0] * hr * .55, y = a.w[1] + d[1] * hr * .55;
    const rot = -a.a2;
    if (open) C.ellipse(x - d[1] * hr * .7 * -1, y + d[0] * hr * .7 * -1, hr * .35, hr * .55, sk, { rot: rot + 35 });
    C.ellipse(x, y, hr * .9, hr * 1.12, sk, { rot });
  };
  // 뒤쪽 팔(옆 자세에서 몸 뒤)
  const noArms = !!opts.noArms;
  C.section('arms');
  if (side && !noArms) { drawArm(aB); drawHand(aB); }
  C.section('legs');
  // 엉덩이(바지)
  const hw = hipX + legW / 2 + (RO.sex === 'f' && !RO.kid ? .07 : .04);
  const pantsLike = A.bottom === 'pants' || A.bottom === 'shorts';
  if (pantsLike) C.path([['M', -hw, hipY - .22], ['L', hw, hipY - .22], ['L', hw + .01, hipY + .06], ['Q', hipX * .4, hipY + .2, 0, hipY + .2], ['Q', -hipX * .4, hipY + .2, -hw - .01, hipY + .06], ['Z']], A.botColor);
  // 다리
  [legB, legF].forEach((L) => {
    const pts = [L.hip, L.k, L.an];
    const along = (t) => t <= .5 ? [L.hip[0] + (L.k[0] - L.hip[0]) * t * 2, L.hip[1] + (L.k[1] - L.hip[1]) * t * 2] : [L.k[0] + (L.an[0] - L.k[0]) * (t - .5) * 2, L.k[1] + (L.an[1] - L.k[1]) * (t - .5) * 2];
    if (A.bottom === 'pants') C.limb(pts, legW * 1.05, A.botColor);
    else {
      C.limb(pts, legW * .92, sk);
      if (A.sock && RO.kid) C.limb([along(.86), L.an], legW * .96, A.sock);
      if (A.bottom === 'shorts') C.limb([L.hip, along(.3)], legW * 1.25, A.botColor);
    }
  });
  // 신발
  [[shB, legB], [shF, legF]].forEach(([s]) => C.ellipse(s.x, s.y, shoeRx, shoeRy, A.shoes, { rot: s.rot }));
  // 치마
  const skirtTop = hipY - .28;
  if (A.bottom === 'skirt' || A.bottom === 'longskirt' || A.top === 'dress') {
    const len = A.bottom === 'longskirt' ? RO.thigh + RO.shin * .7 : (RO.kid ? .62 : RO.thigh * .85);
    const bot = hipY + len - (side ? .05 : 0), top = A.top === 'dress' ? RO.waist : skirtTop;
    const wTop = hw - .02, wBot = hw + .1 + len * .22;
    const sc = A.top === 'dress' ? A.topColor : A.botColor;
    if (PS.seat) {
      // 앉으면 치마가 넓적다리 위를 덮는다
      const kx = Math.max(legF.k[0], legB.k[0]) + legW * .55, ky = hipY - legW * .6;
      const drop = A.bottom === 'longskirt' ? RO.shin * .75 : (RO.kid ? .08 : .2);
      C.path([['M', -wTop, top], ['L', wTop, top], ['Q', kx * .6, ky - .05, kx, ky], ['L', kx + .06, hipY + legW * .5 + drop], ['Q', kx * .5, hipY + legW * .7 + drop, -hw - .06, hipY + .3], ['Z']], sc);
    } else C.path([['M', -wTop, top], ['L', wTop, top], ['L', wBot, bot - .04], ['Q', 0, bot + .06, -wBot, bot - .04], ['Z']], sc);
  }
  C.section('body');
  // 목
  const nw = RO.neck;
  C.poly([LN(-nw, cy + .3), LN(nw, cy + .3), LN(nw, shY + .08), LN(-nw, shY + .08)], sk);
  // 몸통
  const ww = RO.sex === 'f' && !RO.kid ? sw * .74 : sw * .88;
  const hem = A.top === 'dress' ? RO.waist + .06 : hipY + (pantsLike ? .08 : .04);
  const hwT = A.top === 'dress' ? ww : Math.max(hw + .02, RO.sex === 'm' ? sw * .7 : 0);
  const top = shY;
  const tp = [['M', ...LN(-nw - .05, top)], ['L', ...LN(nw + .05, top)], ['C', ...LN(sw - .14, top), ...LN(sw, top + .02), ...LN(sw + .01, top + .2)],
    ['L', ...LN(ww, RO.waist)], ['L', ...LN(hwT, hem)], ['Q', ...LN(0, hem + .04), ...LN(-hwT, hem)], ['L', ...LN(-ww, RO.waist)],
    ['L', ...LN(-sw - .01, top + .2)], ['C', ...LN(-sw, top + .02), ...LN(-sw + .14, top), ...LN(-nw - .05, top)], ['Z']];
  C.path(tp, A.topColor);
  // 옷 세부
  if (!A.back) {
    if (A.top === 'collar') {
      C.path([['M', ...LN(-nw - .03, top - .005)], ['L', ...LN(0, top + .2)], ['L', ...LN(nw + .03, top - .005)], ['Z']], sk, { stroke: false });
      const fl = mix(A.topColor, '#ffffff', .55);
      C.poly([LN(-nw - .06, top - .03), LN(-.015, top + .2), LN(-nw - .15, top + .13)], fl, { sw: ow * .8 });
      C.poly([LN(nw + .06, top - .03), LN(.015, top + .2), LN(nw + .15, top + .13)], fl, { sw: ow * .8 });
      C.line([LN(0, top + .22), LN(0, hem - .05)].map((p) => p), ow * .6, mix(A.topColor, INK, .45));
    } else if (A.top === 'cardigan') {
      C.path([['M', ...LN(-nw - .06, top - .005)], ['L', ...LN(0, top + .42)], ['L', ...LN(nw + .06, top - .005)], ['Z']], '#ffffff', { sw: ow * .8 });
      C.path([['M', ...LN(-nw - .01, top - .005)], ['Q', ...LN(0, top + .12), ...LN(nw + .01, top - .005)], ['Z']], sk, { stroke: false });
      C.line([LN(0, top + .42), LN(0, hem)], ow * .8);
      [.55, .8, 1.05].forEach((t) => { const p = LN(.06, top + t); if (p[1] < hem - .05) C.ellipse(p[0], p[1], .035, .035, mix(A.topColor, INK, .5), { stroke: false }); });
    } else {
      C.path([['M', ...LN(-nw - .03, top - .005)], ['Q', ...LN(0, top + .15), ...LN(nw + .03, top - .005)], ['Z']], sk, { stroke: false });
      C.path([['M', ...LN(-nw - .03, top)], ['Q', ...LN(0, top + .15), ...LN(nw + .03, top)]], 'none', { sw: ow * .85 });
    }
    if (A.top === 'dress') C.line([LN(-ww + .02, RO.waist), LN(ww - .02, RO.waist)], ow * .7, mix(A.topColor, INK, .35));
    if (A.bag) {
      C.limb([LN(-(sw - .2), top + .02), LN(-(sw - .22), top + .62)], .07, A.bagColor);
      C.limb([LN(sw - .2, top + .02), LN(sw - .22, top + .62)], .07, A.bagColor);
    }
  } else {
    if (A.bag) {
      const p0 = LN(-sw * .72, top + .16), p1 = LN(sw * .72, hipY - .12);
      C.path([['M', p0[0] + .1, p0[1]], ['L', p1[0] - .1, p0[1]], ['Q', p1[0], p0[1], p1[0], p0[1] + .1], ['L', p1[0], p1[1] - .08], ['Q', p1[0], p1[1], p1[0] - .1, p1[1]],
        ['L', p0[0] + .1, p1[1]], ['Q', p0[0], p1[1], p0[0], p1[1] - .08], ['L', p0[0], p0[1] + .1], ['Q', p0[0], p0[1], p0[0] + .1, p0[1]], ['Z']], A.bagColor);
      const q0 = LN(-sw * .45, (top + hipY) / 2 + .12), q1 = LN(sw * .45, hipY - .22);
      C.poly([[q0[0], q0[1]], [q1[0], q0[1]], [q1[0], q1[1]], [q0[0], q1[1]]], mix(A.bagColor, '#ffffff', .3), { sw: ow * .8 });
    }
  }
  C.section('arms');
  // 앞 팔
  const fronts = side ? [aF] : [aB, aF];
  if (!noArms) fronts.forEach(drawArm);
  // 물건
  if (A.item) {
    if (A.item === 'balloon' || A.item === 'flag') drawItem(C, A, A.item, aF.w[0], aF.w[1] - .02, 1);
    else if (A.item === 'bag') drawItem(C, A, 'bag', aF.w[0] + .02, aF.w[1] + .06, 1);
    else { const mx = (aB.w[0] + aF.w[0]) / 2, my = (aB.w[1] + aF.w[1]) / 2; drawItem(C, A, A.item, mx, my + .02, RO.kid ? 1 : 1.1); }
  }
  if (!noArms) fronts.forEach((a) => drawHand(a, PS.open && a === aF));
  C.section('head');
  // 머리
  const ear = (s) => C.ellipse(hxp + s * (R - .015), hyp + .07, .075, .105, sk);
  if (side && !A.back) ear(-1); else { ear(-1); ear(1); }
  // 얼굴 윤곽(턱이 조금 좁은 달걀꼴)
  const face = [];
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2, s = Math.sin(a);
    const x = R * Math.cos(a) * (s > 0 ? 1 - RO.chin * s * s : 1), y = s > 0 ? B * s : T * s;
    face.push([hxp + x, hyp + y]);
  }
  C.blob(face, sk);
  if (A.back) {
    drawShapes(C, HS.front, hxp, hyp);
    if (A.hat) C.blob(tr(arcPts(0, -.04, R + .07, T + .11, 186, -6, 10).concat([[R + .07, -.06], [0, -.1], [-R - .07, -.06]]), hxp, hyp), A.hatColor);
  } else {
    const dx = side ? .07 : 0, big = h >= 14;
    const ex = RO.kid ? .155 : .135, ey = RO.kid ? .06 : .05, er = RO.kid ? .048 : .04;
    [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * ex, hyp + ey, er, er * 1.25, INK, { stroke: false }));
    if (big) [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * ex + .015, hyp + ey - .02, er * .35, er * .35, '#ffffff', { stroke: false }));
    if (h >= 18) [-1, 1].forEach((s) => C.path([['M', hxp + dx + s * (ex - .07), hyp + ey - .13], ['Q', hxp + dx + s * ex, hyp + ey - .17, hxp + dx + s * (ex + .07), hyp + ey - .12]], 'none', { sw: Math.max(.8, h * .032), stroke: mix(A.hairColor, INK, .3) }));
    if (big) C.path([['M', hxp + dx + .005, hyp + .14], ['Q', hxp + dx + .04, hyp + .2, hxp + dx - .01, hyp + .215]], 'none', { sw: Math.max(.8, h * .028), stroke: skLine });
    C.path([['M', hxp + dx - .075, hyp + .285], ['Q', hxp + dx, hyp + .34, hxp + dx + .075, hyp + .285]], 'none', { sw: Math.max(.9, h * .034), stroke: '#a3463c' });
    if (RO.kid) [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * .25, hyp + .2, .07, .045, '#ff8f8f', { stroke: false, opacity: .3 }));
    if (A.role === 'grandpa' || A.role === 'grandma') [-1, 1].forEach((s) => C.path([['M', hxp + dx + s * .2, hyp + .2], ['Q', hxp + dx + s * .17, hyp + .25, hxp + dx + s * .12, hyp + .3]], 'none', { sw: Math.max(.7, h * .022), stroke: skLine }));
    drawShapes(C, HS.front.filter((s) => !s.late), hxp, hyp);
    drawShapes(C, HS.front.filter((s) => s.late), hxp, hyp);
    if (A.hat) {
      const hc = A.hatColor;
      C.blob(tr(arcPts(0, -.04, R + .07, T + .11, 186, -6, 10).concat([[R + .07, -.1], [R * .4, -.16], [-R * .4, -.16], [-R - .07, -.1]]), hxp, hyp), hc);
      C.ellipse(hxp + (side ? .2 : 0), hyp - .15, side ? R * .8 : R * .92, .075, mix(hc, INK, .25));
      C.ellipse(hxp, hyp - T - .1, .05, .04, mix(hc, INK, .25), { stroke: false });
    }
    if (A.glasses && h >= 10) {
      const gr = RO.kid ? .11 : .1;
      [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * ex, hyp + ey, gr, gr * .85, 'none', { sw: Math.max(.9, h * .03) }));
      C.line([[hxp + dx - ex + gr, hyp + ey], [hxp + dx + ex - gr, hyp + ey]], Math.max(.9, h * .03));
    }
  }
  // 부분만 그리기: part = 'full'(기본) | 'bust'(머리+몸통) | 'head'(머리만)
  const part = opts.part || 'full';
  const allow = { full: null, bust: { hairback: 1, body: 1, arms: 1, head: 1 }, head: { hairback: 1, head: 1 } }[part];
  let cur = 'ground', body = '';
  C.out.forEach((e) => { if (e.charCodeAt(0) === 1) { cur = e.slice(1); return; } if (!allow || allow[cur]) body += e; });
  let box = C.box;
  if (allow) {
    box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    Object.keys(allow).forEach((k) => { const b = C.boxes[k]; if (b) { box.x0 = Math.min(box.x0, b.x0); box.y0 = Math.min(box.y0, b.y0); box.x1 = Math.max(box.x1, b.x1); box.y1 = Math.max(box.y1, b.y1); } });
  }
  return { svg: `<g class="person" data-role="${A.role}" data-pose="${A.pose}">${body}</g>`, box, attrs: A, height: H,
    joints: { shoulderF: [C.X(aF.sp[0]), C.Y(aF.sp[1])], shoulderB: [C.X(aB.sp[0]), C.Y(aB.sp[1])], handF: [C.X(aF.w[0]), C.Y(aF.w[1])], handB: [C.X(aB.w[0]), C.Y(aB.w[1])],
      head: [C.X(hxp), C.Y(hyp)], armWidth: armW * h, outline: ow } };
}
function person(cx, by, opts) { return draw(cx, by, opts).svg; }
// 머리(얼굴)만 또는 상반신만: (cx, cy) = 얼굴 가운데, size = 얼굴 높이(px)
function head(cx, cy, opts) {
  opts = opts || {};
  const A = resolve(opts), RO = ROLE[A.role];
  const o = Object.assign({ part: 'head' }, opts, { height: (opts.size || 36) / (RO.T + RO.B) * RO.heads });
  const d0 = draw(0, 0, o);
  return draw(cx - d0.joints.head[0], cy - d0.joints.head[1], o).svg;
}
function describe(opts) {
  const A = resolve(opts);
  return { role: A.role, pose: A.pose, hair: A.hair, top: A.top, bottom: A.bottom, glasses: A.glasses, bag: A.bag, item: A.item, back: A.back };
}
function heightFor(role, childPx) { return childPx * (REL[ROLE_KO[role] || role] || 1); }

// ---------- 6. 글자 ----------
function label(t, x, y, size) {
  if (typeof FIGSTYLE !== 'undefined' && FIGSTYLE.text) return FIGSTYLE.text(String(t), x, y, { fontSize: size });
  const e = String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<text x="${fmt(x)}" y="${fmt(y)}" font-size="${size}" text-anchor="middle" dominant-baseline="central" fill="#000000" font-family="'Malgun Gothic', sans-serif">${e}</text>`;
}

// ---------- 7. 한 줄 배치(겹치지 않게) ----------
function row(list, o) {
  o = o || {};
  const n = typeof list === 'number' ? list : list.length;
  const H0 = o.height || 90, roles = o.roles;
  const items = [];
  let prev = [];
  for (let i = 0; i < n; i++) {
    const base = typeof list === 'number' ? {} : (list[i] || {});
    let it, A;
    // 이웃(앞 두 명)과 머리 모양·윗옷 색·역할이 겹치지 않게 seed 를 골라 다양하게
    for (let t = 0; t < 12; t++) {
      it = Object.assign({ seed: 'r' + (o.seed == null ? 1 : o.seed) + '-' + i + '-' + t }, o.pose ? { pose: o.pose } : {}, o.facing != null ? { facing: o.facing } : {},
        roles ? { role: roles[i % roles.length] } : {}, o.item ? { item: o.item } : {}, o.labels && o.labels[i] != null ? { name: o.labels[i] } : {}, base);
      A = resolve(it);
      if (base.seed != null) break;
      if (!prev.some((p) => p.hair === A.hair || p.topColor === A.topColor) && !(prev[0] && prev[0].role === A.role && t < 4 && !roles)) break;
    }
    items.push(it); prev = [A].concat(prev).slice(0, 2);
  }
  const relH = (it) => it.height || H0 * (o.sameHeight ? 1 : (REL[ROLE_KO[it.role] || it.role] || 1));
  const measure = (k) => items.map((it) => { const d = draw(0, 0, Object.assign({}, it, { height: relH(it) * k })); return d.box; });
  let k = 1, B = measure(1);
  const wsum = (bx) => bx.reduce((s, b) => s + (b.x1 - b.x0), 0);
  const avail = o.x1 != null && o.x0 != null ? o.x1 - o.x0 : Infinity;
  const fsL = o.labelSize || Math.max(12, Math.min(18, H0 * .2));
  // 이름표가 서로 닿지 않을 만큼 사이를 둔다(한글 한 자 ≈ 글자 크기)
  const labelGap = (bx) => {
    if (!o.labels) return 0;
    let g = 0;
    for (let i = 0; i + 1 < n; i++) {
      const need = (String(o.labels[i] || '').length + String(o.labels[i + 1] || '').length) * fsL * .5 + fsL * .4;
      g = Math.max(g, need - ((bx[i].x1 - bx[i].x0) + (bx[i + 1].x1 - bx[i + 1].x0)) / 2);
    }
    return g;
  };
  let gap0 = Math.max(o.gap != null ? o.gap : H0 * .06, labelGap(B));
  let total = wsum(B) + gap0 * (n - 1);
  for (let it = 0; it < 3 && total > avail; it++) {
    k *= (avail - gap0 * (n - 1)) / wsum(B); B = measure(k);
    gap0 = Math.max(o.gap != null ? o.gap : H0 * .06, labelGap(B)); total = wsum(B) + gap0 * (n - 1);
  }
  let gap = gap0;
  if (isFinite(avail) && total < avail && n > 1 && o.spread !== false) {
    const extra = Math.min((avail - total) / (n - 1), (o.maxGap != null ? o.maxGap : H0 * .45) - gap0);
    if (extra > 0) { gap += extra; total += extra * (n - 1); }
  }
  let x = isFinite(avail) ? o.x0 + (o.align === 'left' ? 0 : (avail - total) / 2) : (o.x0 || 0);
  const by = o.by || 0, xs = [], boxes = [];
  let out = '';
  items.forEach((it, i) => {
    const cxp = x - B[i].x0;
    const d = draw(cxp, by, Object.assign({}, it, { height: relH(it) * k }));
    out += d.svg; xs.push(cxp); boxes.push(d.box);
    x += (B[i].x1 - B[i].x0) + gap;
  });
  if (o.labels) {
    const fs = fsL;
    const top = Math.min.apply(null, boxes.map((b) => b.y0));
    o.labels.forEach((t, i) => { if (t != null && t !== '' && i < n) out += label(t, xs[i], o.labelPos === 'above' ? top - fs * .75 : by + fs * .95, fs); });
  }
  return { svg: out, xs, height: H0 * k, scale: k, boxes, width: total, gap };
}

// ---------- 8. 독립 svg ----------
function wrap(inner, box, pad) {
  const x0 = box.x0 - pad, y0 = box.y0 - pad, w = box.x1 - box.x0 + 2 * pad, hh = box.y1 - box.y0 + 2 * pad;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fmt(x0)} ${fmt(y0)} ${fmt(w)} ${fmt(hh)}" width="${fmt(w)}" height="${fmt(hh)}"><rect x="${fmt(x0)}" y="${fmt(y0)}" width="${fmt(w)}" height="${fmt(hh)}" fill="#ffffff"/>${inner}</svg>`;
}
function svg(opts, o) {
  o = o || {};
  const d = draw(0, 0, Object.assign({}, opts, { height: o.height || opts.height || 160 }));
  return wrap(d.svg, d.box, o.pad != null ? o.pad : 8);
}
function queueScene(o) {
  o = o || {};
  const H = o.height || 100, n = o.count || 5;
  const r = row(n, Object.assign({}, o, { by: 0, x0: 0 }));
  const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  r.boxes.forEach((b) => { box.x0 = Math.min(box.x0, b.x0); box.y0 = Math.min(box.y0, b.y0); box.x1 = Math.max(box.x1, b.x1); box.y1 = Math.max(box.y1, b.y1); });
  if (o.labels) box.y1 = Math.max(box.y1, H * .45);
  let bg = '';
  if (o.ground) bg = `<rect x="${fmt(box.x0 - 14)}" y="${fmt(-H * .08)}" width="${fmt(box.x1 - box.x0 + 28)}" height="${fmt(H * .2)}" rx="8" fill="#a6e3a1"/>`;
  return wrap(bg + r.svg, box, 12);
}

// ---------- 9. 손·팔 조각 (식탁 장면 등) ----------
function hand(x, y, o) {
  o = o || {};
  // size = 손바닥 폭(px). (x,y) = 손목. angle 0 이면 손가락이 위로.
  const sz = o.size || 14, sk = o.skin || SKINS[1], ow = o.sw || Math.max(1.1, Math.min(2.2, sz * .07)), a = o.angle || 0;
  const tf = (px, py) => { const c = Math.cos(rad(a)), s = Math.sin(rad(a)); return [x + px * c - py * s, y + px * s + py * c]; };
  const P = (px, py) => { const p = tf(px, py); return fmt(p[0]) + ',' + fmt(p[1]); };
  const finger = (p0, p1, w) => `<polyline points="${P(...p0)} ${P(...p1)}" fill="none" stroke="${INK}" stroke-width="${fmt(w + 2 * ow)}" stroke-linecap="round"/><polyline points="${P(...p0)} ${P(...p1)}" fill="none" stroke="${sk}" stroke-width="${fmt(w)}" stroke-linecap="round"/>`;
  const palm = (w, hgt) => `<path d="M${P(-w / 2, -hgt * .55)} Q${P(-w / 2, -hgt * .78)} ${P(-w * .2, -hgt * .78)} L${P(w * .25, -hgt * .78)} Q${P(w / 2, -hgt * .78)} ${P(w / 2, -hgt * .5)} L${P(w * .42, hgt * .05)} Q${P(w * .35, hgt * .25)} ${P(0, hgt * .25)} Q${P(-w * .38, hgt * .25)} ${P(-w * .45, hgt * .02)} Z" fill="${sk}" stroke="${INK}" stroke-width="${fmt(ow)}" stroke-linejoin="round"/>`;
  const fw = sz * .2, W = sz, Hh = sz * .95;
  let s = '';
  if (o.fingers != null) {
    // 손바닥이 보이게 세운 손, fingers = 편 손가락 수(0~5). 검지·중지·약지·새끼·엄지 순으로 편다.
    const up = Math.max(0, Math.min(5, Math.round(o.fingers)));
    const open = new Set([1, 2, 3, 4, 0].slice(0, up));
    const fx = [0, -W * .3, -W * .1, W * .1, W * .3], fl = [0, .95, 1.05, .95, .78];
    for (let i = 1; i < 5; i++) {
      const base = [fx[i], -Hh * .6];
      s += finger(base, open.has(i) ? [fx[i] * 1.08, -Hh * .6 - sz * fl[i] * .72] : [fx[i], -Hh * .72], fw);
    }
    s += palm(W, Hh);
    if (open.has(0)) s += finger([-W * .38, -Hh * .05], [-W * .78, -Hh * .45], fw * 1.05);
    else s += finger([-W * .36, -Hh * .02], [W * .05, -Hh * .3], fw * 1.05);   // 접은 엄지는 손바닥을 가로지른다
    return s;
  }
  // 손등이 보이는 손(물건을 잡거나 뻗은 손)
  for (let i = 1; i < 5; i++) s += finger([(-W * .3 + (i - 1) * W * .2), -Hh * .55], [(-W * .3 + (i - 1) * W * .2) * 1.05, -Hh * .55 - sz * .32], fw);
  s += palm(W, Hh * .9);
  s += finger([-W * .38, -Hh * .1], [-W * .62, -Hh * .45], fw * 1.05);
  return s;
}
function reachArm(p0, p1, o) {
  o = o || {};
  const w = o.width || 16, ow = o.sw || 2, sl = color(o.sleeve, '#4d94f0'), sk = o.skin || SKINS[1];
  const pp = (a, b) => `${fmt(a[0])},${fmt(a[1])} ${fmt(b[0])},${fmt(b[1])}`;
  const m = [p0[0] + (p1[0] - p0[0]) * (o.sleeveRatio || .78), p0[1] + (p1[1] - p0[1]) * (o.sleeveRatio || .78)];
  let s = `<polyline points="${pp(p0, p1)}" fill="none" stroke="${INK}" stroke-width="${fmt(w * .8 + 2 * ow)}" stroke-linecap="round"/><polyline points="${pp(p0, p1)}" fill="none" stroke="${sk}" stroke-width="${fmt(w * .8)}" stroke-linecap="round"/>`;
  s += `<polyline points="${pp(p0, m)}" fill="none" stroke="${INK}" stroke-width="${fmt(w + 2 * ow)}" stroke-linecap="round"/><polyline points="${pp(p0, m)}" fill="none" stroke="${sl}" stroke-width="${fmt(w)}" stroke-linecap="round"/>`;
  const ang = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) * 180 / Math.PI;
  s += hand(p1[0], p1[1], { size: w * 1.1, skin: sk, sw: ow, angle: ang + 90 });
  return s;
}

return { VERSION: '1128', INK, SKINS, HAIRS, POSES, ITEMS, ROLES: Object.keys(ROLE), REL, draw, person, head, describe, row, svg, queueScene, hand, reachArm, heightFor, label, resolve };
})();
if (typeof module === 'object' && module && /people\.js$/.test(module.filename || '')) module.exports = PEOPLE;
FIGSTYLE.declutterOn = true;
// ===== FIGSTYLE_END =====

const DEFAULT_STROKE = '#000000';
const DEFAULT_STROKE_WIDTH = 2;
const MARK_STROKE_WIDTH = 1.5;
const SHADE_GRAY = '#D4D4D8';
const SERIF_FONT = "'Times New Roman', Georgia, 'Noto Serif KR', serif";

const COLOR_PALETTE = {
  outline: '#1e3a8a',
  unknown: '#dc2626',
  given: '#2563eb',
  pointText: '#000000',
  shade: '#bfdbfe',
  groups: ['#16a34a', '#ea580c', '#7c3aed']
};

function createTheme(spec) {
  const mode = spec && spec.theme === 'color' ? 'color' : 'bw';
  const isColor = mode === 'color';
  const groupMap = {};
  let groupIndex = 0;

  return {
    mode,
    isColor,
    outline: isColor ? COLOR_PALETTE.outline : DEFAULT_STROKE,
    unknown: isColor ? COLOR_PALETTE.unknown : DEFAULT_STROKE,
    given: isColor ? COLOR_PALETTE.given : DEFAULT_STROKE,
    pointText: isColor ? COLOR_PALETTE.pointText : DEFAULT_STROKE,
    rightAngle: isColor ? COLOR_PALETTE.outline : DEFAULT_STROKE,
    shade: isColor ? COLOR_PALETTE.shade : SHADE_GRAY,
    getGroupColor(key) {
      if (!isColor) return DEFAULT_STROKE;
      if (!groupMap[key]) {
        groupMap[key] = COLOR_PALETTE.groups[groupIndex % COLOR_PALETTE.groups.length];
        groupIndex += 1;
      }
      return groupMap[key];
    },
    resolveShadeFill(shade, fill) {
      if (shade === 'gray' || shade === true) {
        return isColor ? COLOR_PALETTE.shade : SHADE_GRAY;
      }
      if (isColor && (fill === SHADE_GRAY || fill === 'gray' || fill === 'lightgray')) {
        return COLOR_PALETTE.shade;
      }
      return fill || 'none';
    },
    classifyLabel(label) {
      if (!isColor) return DEFAULT_STROKE;
      const s = String(label == null ? '' : label).trim();
      if (!s) return DEFAULT_STROKE;
      const stripped = s
        .replace(/(?:^|[\d\s.])(cm²|mm²|m²|cm|mm|m)(?![A-Za-z])/g, '')
        .replace(/π/g, '');
      return /[A-Za-z]/.test(stripped) ? COLOR_PALETTE.unknown : COLOR_PALETTE.given;
    }
  };
}

function rad(deg) {
  return (deg * Math.PI) / 180;
}

function deg(radVal) {
  return (radVal * 180) / Math.PI;
}

function fmt(n) {
  return Number(n.toFixed(2));
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function vecSub(a, b) {
  return { x: a.x - b.x, y: a.y - b.y };
}

function vecLen(v) {
  return Math.hypot(v.x, v.y);
}

function vecUnit(v) {
  const l = vecLen(v) || 1;
  return { x: v.x / l, y: v.y / l };
}

function vecAdd(a, b) {
  return { x: a.x + b.x, y: a.y + b.y };
}

function vecScale(v, s) {
  return { x: v.x * s, y: v.y * s };
}

function dist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function normalizeAngle(a) {
  const twoPi = Math.PI * 2;
  return ((a % twoPi) + twoPi) % twoPi;
}

/**
 * 수학 표기용 리치 텍스트 렌더링:
 * 영문자 변수/점 이름(단, cm, mm, m 제외)은 이탤릭 serif, 숫자·기호·단위는 정체 serif
 */
function renderMathText(text, x, y, options) { return FIGSTYLE.core.text(text, x, y, options); }

/**
 * 두 점이 정의된 맵에서 좌표 추출
 */
function resolvePoint(pt, pointMap) {
  if (typeof pt === 'string') {
    if (!pointMap[pt]) {
      throw new Error(`알 수 없는 점 이름입니다: "${pt}"`);
    }
    return pointMap[pt];
  }
  if (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {
    return pt;
  }
  throw new Error('점 좌표 또는 점 이름이 올바르지 않습니다.');
}

/**
 * 꼭짓점 배열에서 다각형의 바깥쪽 법선/외곽 방향 단위 벡터 계산
 */
function centroidOf(pts) {
  if (!pts.length) return { x: 0, y: 0 };
  let sx = 0;
  let sy = 0;
  for (let i = 0; i < pts.length; i++) {
    sx += pts[i].x;
    sy += pts[i].y;
  }
  return { x: sx / pts.length, y: sy / pts.length };
}

/**
 * 같은 길이 표시 (tick marks) 렌더링
 */
function renderTicks(p1, p2, count, tickLen, color) { return FIGSTYLE.core.ticks(p1, p2, count, tickLen, color); }

/**
 * 평행선 표시 (화살촉 모양) 렌더링
 */
function renderParallelMarks(p1, p2, count, reverse, color) { return FIGSTYLE.core.parallel(p1, p2, count, reverse, color); }

/** 이미 그려진 요소 문자열에서 선분을 모은다 (line, polygon, polyline) */
function collectSegments(els) { return FIGSTYLE.core.segments(els); }
let __LABEL_BOXES = [];
__F1_RESETS.push(()=>{__LABEL_BOXES=[];});
let __HAS_DOT = false;
function boxHits(x0, y0, x1, y1) {
  return __LABEL_BOXES.some((q) => x0 < q.x1 && x1 > q.x0 && y0 < q.y1 && y1 > q.y0);
}
function segHitsRect(sg, x0, y0, x1, y1) { return FIGSTYLE.core.segHitsRect(sg, x0, y0, x1, y1); }

/**
 * 각 표시 (직각, 호, 같은 각 기호, 각도 라벨) 렌더링
 */
function renderAngle(vertex, pFrom, pTo, angleSpec, bounds, theme, allEls) { return FIGSTYLE.core.angle(__LABEL_BOXES, __HAS_DOT, vertex, pFrom, pTo, angleSpec, bounds, theme || createTheme(), allEls); }

function createBounds() { return FIGSTYLE.core.createBounds(); }

function expandBounds(b, x, y, pad) { return FIGSTYLE.core.expandBounds(b, x, y, pad); }

function wrapSvg(elements, bounds, options) { return FIGSTYLE.core.wrapSvg(elements, bounds, options); }

/**
 * 점 라벨 배치: 중심(또는 지정 오프셋) 바깥 방향으로 자동 배치
 */
// 길이 표시 (11/28): 바깥 변 = 점선 호 + 호 가운데 글자, 안쪽 선·짧은 선 = 선에 나란한 글자
function renderSideLength(p1, p2, label, pts, bounds, th, opt) { return FIGSTYLE.core.sideLength(__LABEL_BOXES, p1, p2, label, pts, bounds, th, opt); }

function renderPointLabels(pointMap, labelSpecs, center, bounds, theme, allEls) { return FIGSTYLE.core.pointLabels(__LABEL_BOXES, pointMap, labelSpecs, center, bounds, theme || createTheme(), allEls); }

/**
 * 1. 범용 기하 씬 렌더러 (좌표 기반 완전 제어)
 */
function drawGeometryScene(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const pointMap = Object.assign({}, spec.points || {});
  const bounds = createBounds();
  const els = [];

  const keys = Object.keys(pointMap);
  for (let i = 0; i < keys.length; i++) {
    const p = pointMap[keys[i]];
    expandBounds(bounds, p.x, p.y, 4);
  }

  // 채워진 다각형
  const fills = spec.polygons || [];
  for (let i = 0; i < fills.length; i++) {
    const poly = fills[i];
    const pts = (poly.points || []).map((pt) => resolvePoint(pt, pointMap));
    const ptStr = pts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ');
    const fillCol = th.resolveShadeFill(poly.shade, poly.fill);
    const dash = poly.dashed ? ' stroke-dasharray="5,4"' : '';
    els.push(
      `<polygon points="${ptStr}" fill="${fillCol}" stroke="${th.outline}" stroke-width="${poly.strokeWidth || sw}" stroke-linejoin="round"${dash} />`
    );
  }

  // 원 / 부채꼴
  const circles = spec.circles || [];
  for (let i = 0; i < circles.length; i++) {
    const c = circles[i];
    const center = c.center ? resolvePoint(c.center, pointMap) : { x: c.cx, y: c.cy };
    expandBounds(bounds, center.x - c.r, center.y - c.r, 4);
    expandBounds(bounds, center.x + c.r, center.y + c.r, 4);
    const fillCol = th.resolveShadeFill(c.shade, c.fill);
    const dash = c.dashed ? ' stroke-dasharray="5,4"' : '';
    els.push(
      `<circle cx="${fmt(center.x)}" cy="${fmt(center.y)}" r="${fmt(c.r)}" fill="${fillCol}" stroke="${th.outline}" stroke-width="${c.strokeWidth || sw}"${dash} />`
    );
  }

  // 선분
  const lines = spec.lines || [];
  for (let i = 0; i < lines.length; i++) {
    const ln = lines[i];
    const p1 = resolvePoint(ln.from, pointMap);
    const p2 = resolvePoint(ln.to, pointMap);
    expandBounds(bounds, p1.x, p1.y, 4);
    expandBounds(bounds, p2.x, p2.y, 4);
    const dash = ln.dashed ? ' stroke-dasharray="5,4"' : '';
    els.push(
      `<line x1="${fmt(p1.x)}" y1="${fmt(p1.y)}" x2="${fmt(p2.x)}" y2="${fmt(p2.y)}" stroke="${th.outline}" stroke-width="${ln.strokeWidth || sw}" stroke-linecap="round"${dash} />`
    );
    if (ln.ticks) {
      els.push(renderTicks(p1, p2, ln.ticks, undefined, th.getGroupColor(`ticks-${ln.ticks}`)));
    }
    if (ln.parallel) {
      els.push(renderParallelMarks(p1, p2, ln.parallel, ln.parallelReverse, th.getGroupColor(`parallel-${ln.parallel}`)));
    }
    if (ln.label) {
      els.push(renderSideLength(resolvePoint(ln.from, pointMap), resolvePoint(ln.to, pointMap), ln.label, Object.keys(pointMap).map((q) => pointMap[q]), bounds, th, { bulge: ln.bulge, dx: ln.labelDx, dy: ln.labelDy, ticks: ln.ticks }));
    }
  }

  // 점 마커
  const dots = spec.dots || [];
  for (let i = 0; i < dots.length; i++) {
    const p = resolvePoint(dots[i], pointMap);
    els.push(`<circle cx="${fmt(p.x)}" cy="${fmt(p.y)}" r="2.6" fill="${th.pointText}" />`);
  }

  // 각도 표시
  const angles = spec.angles || [];
  for (let i = 0; i < angles.length; i++) {
    const ang = angles[i];
    const v = resolvePoint(ang.vertex, pointMap);
    const p1 = resolvePoint(ang.from, pointMap);
    const p2 = resolvePoint(ang.to, pointMap);
    els.push(renderAngle(v, p1, p2, ang, bounds, th, els));
  }

  // 라벨
  if (spec.labels && spec.labels.length) {
    const center = centroidOf(keys.map((k) => pointMap[k]));
    els.push(renderPointLabels(pointMap, spec.labels, center, bounds, th, els));
  }

  const extraTexts = spec.texts || [];
  for (let i = 0; i < extraTexts.length; i++) {
    const t = extraTexts[i];
    expandBounds(bounds, t.x, t.y, 14);
    els.push(renderMathText(t.text, t.x, t.y, { fontSize: t.fontSize || 15, fill: t.fill || th.classifyLabel(t.text) }));
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 2. 다각형 도형 도구 (정다각형 / 일반 다각형 / 연장선 / 내부 선분 / 각도 / 길이 표시)
 */
function drawPolygon(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const r = spec.radius || 75;
  const pointMap = Object.assign({}, spec.points || {});
  const orderedNames = [];

  if (spec.sides && (!spec.vertices || !spec.vertices.length)) {
    const n = spec.sides;
    const startDeg = spec.startAngle != null ? spec.startAngle : -90 - 180 / n;
    const names = spec.vertexNames || [];
    for (let i = 0; i < n; i++) {
      const a = rad(startDeg + (360 * i) / n);
      const name = names[i] || `P${i + 1}`;
      pointMap[name] = { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
      orderedNames.push(name);
    }
  } else if (Array.isArray(spec.vertices)) {
    for (let i = 0; i < spec.vertices.length; i++) {
      const v = spec.vertices[i];
      if (typeof v === 'string') {
        orderedNames.push(v);
      } else {
        const name = v.name || `P${i + 1}`;
        pointMap[name] = { x: v.x, y: v.y };
        orderedNames.push(name);
      }
    }
  }

  const polyPts = orderedNames.map((n) => resolvePoint(n, pointMap));
  const center = centroidOf(polyPts);
  const bounds = createBounds();
  for (let i = 0; i < polyPts.length; i++) {
    expandBounds(bounds, polyPts[i].x, polyPts[i].y, 6);
  }

  const els = [];

  // 다각형 채우기 (필요 시)
  if (spec.shade === 'gray' || spec.shade === true || spec.fill) {
    const ptStr = polyPts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ');
    els.push(
      `<polygon points="${ptStr}" fill="${th.resolveShadeFill(spec.shade, spec.fill)}" stroke="none" />`
    );
  }

  // 변 그리기 (개별 변에 ticks / parallel / dashed 지원)
  const edgeMap = {};
  // segments 에 준 길이 글자도 같은 방식으로 그린다 (11/28)
  const edgeList = (spec.edges || []).concat((spec.segments || []).filter((g) => g.label != null && !(spec.edges || []).some((e) => (e.from === g.from && e.to === g.to) || (e.from === g.to && e.to === g.from))).map((g) => ({ from: g.from, to: g.to, label: g.label })));
  edgeList.forEach((e) => {
    edgeMap[`${e.from}-${e.to}`] = e;
    edgeMap[`${e.to}-${e.from}`] = e;
  });

  if (polyPts.length >= 2) {
    const pairs = orderedNames.map((a, i) => [a, orderedNames[(i + 1) % orderedNames.length], false]);
    // 변이 아닌 두 점 사이에 준 길이·표시도 그린다 (선은 다시 긋지 않음, 11/28)
    edgeList.forEach((e) => {
      if (pointMap[e.from] && pointMap[e.to] && !pairs.some(([a, b]) => (a === e.from && b === e.to) || (a === e.to && b === e.from))) pairs.push([e.from, e.to, true]);
    });
    for (const [aName, bName, extra] of pairs) {
      const p1 = pointMap[aName];
      const p2 = pointMap[bName];
      const edgeSpec = edgeMap[`${aName}-${bName}`] || {};
      if (edgeSpec.hidden) continue;
      const dash = edgeSpec.dashed ? ' stroke-dasharray="5,4"' : '';
      if (!extra) els.push(
        `<line x1="${fmt(p1.x)}" y1="${fmt(p1.y)}" x2="${fmt(p2.x)}" y2="${fmt(p2.y)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round"${dash} />`
      );
      if (edgeSpec.ticks) {
        els.push(renderTicks(p1, p2, edgeSpec.ticks, undefined, th.getGroupColor(`ticks-${edgeSpec.ticks}`)));
      }
      if (edgeSpec.parallel) {
        els.push(renderParallelMarks(p1, p2, edgeSpec.parallel, edgeSpec.parallelReverse, th.getGroupColor(`parallel-${edgeSpec.parallel}`)));
      }
      if (edgeSpec.label != null && String(edgeSpec.label) !== '') {
        els.push(renderSideLength(p1, p2, edgeSpec.label, Object.keys(pointMap).map((k) => pointMap[k]), bounds, th, edgeSpec));
      }
    }
  }

  // 변 연장선 (extensions: [{ from, through, length, name, dashed, showDot, labelOffset }])
  const exts = spec.extensions || [];
  for (let i = 0; i < exts.length; i++) {
    const ext = exts[i];
    const pFrom = resolvePoint(ext.from, pointMap);
    const pThrough = resolvePoint(ext.through, pointMap);
    const dir = vecUnit(vecSub(pThrough, pFrom));
    const len = ext.length != null ? ext.length : 45;
    const endPt = vecAdd(pThrough, vecScale(dir, len));
    if (ext.name) {
      pointMap[ext.name] = endPt;
    }
    expandBounds(bounds, endPt.x, endPt.y, 8);
    const dash = ext.dashed ? ' stroke-dasharray="5,4"' : '';
    els.push(
      `<line x1="${fmt(pThrough.x)}" y1="${fmt(pThrough.y)}" x2="${fmt(endPt.x)}" y2="${fmt(endPt.y)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round"${dash} />`
    );
    if (ext.showDot) {
      const dotPt = vecAdd(pThrough, vecScale(dir, len * 0.65));
      els.push(`<circle cx="${fmt(dotPt.x)}" cy="${fmt(dotPt.y)}" r="2.3" fill="${th.pointText}" />`);
    }
  }

  // 교점 자동 계산 (intersections: [{ name, line1: [A, B], line2: [C, D], extendLines: true }])
  const intersections = spec.intersections || [];
  for (let i = 0; i < intersections.length; i++) {
    const inter = intersections[i];
    const a1 = resolvePoint(inter.line1[0], pointMap);
    const a2 = resolvePoint(inter.line1[1], pointMap);
    const b1 = resolvePoint(inter.line2[0], pointMap);
    const b2 = resolvePoint(inter.line2[1], pointMap);
    const denom = (a1.x - a2.x) * (b1.y - b2.y) - (a1.y - a2.y) * (b1.x - b2.x);
    if (Math.abs(denom) > 1e-6) {
      const px =
        ((a1.x * a2.y - a1.y * a2.x) * (b1.x - b2.x) - (a1.x - a2.x) * (b1.x * b2.y - b1.y * b2.x)) / denom;
      const py =
        ((a1.x * a2.y - a1.y * a2.x) * (b1.y - b2.y) - (a1.y - a2.y) * (b1.x * b2.y - b1.y * b2.x)) / denom;
      const ipt = { x: px, y: py };
      pointMap[inter.name] = ipt;
      expandBounds(bounds, px, py, 8);
      if (inter.drawExtensions !== false) {
        const dash = inter.dashed ? ' stroke-dasharray="5,4"' : '';
        els.push(
          `<line x1="${fmt(a2.x)}" y1="${fmt(a2.y)}" x2="${fmt(px)}" y2="${fmt(py)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round"${dash} />`,
          `<line x1="${fmt(b2.x)}" y1="${fmt(b2.y)}" x2="${fmt(px)}" y2="${fmt(py)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round"${dash} />`
        );
        if (inter.overshoot) {
          const d1 = vecUnit(vecSub(ipt, a1));
          const d2 = vecUnit(vecSub(ipt, b1));
          const o1 = vecAdd(ipt, vecScale(d1, inter.overshoot));
          const o2 = vecAdd(ipt, vecScale(d2, inter.overshoot));
          expandBounds(bounds, o1.x, o1.y, 4);
          expandBounds(bounds, o2.x, o2.y, 4);
          els.push(
            `<line x1="${fmt(px)}" y1="${fmt(py)}" x2="${fmt(o1.x)}" y2="${fmt(o1.y)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round" />`,
            `<line x1="${fmt(px)}" y1="${fmt(py)}" x2="${fmt(o2.x)}" y2="${fmt(o2.y)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round" />`
          );
        }
      }
    }
  }

  // 추가 선분 (segments)
  const segments = spec.segments || [];
  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    const p1 = resolvePoint(seg.from, pointMap);
    const p2 = resolvePoint(seg.to, pointMap);
    expandBounds(bounds, p1.x, p1.y, 4);
    expandBounds(bounds, p2.x, p2.y, 4);
    const dash = seg.dashed ? ' stroke-dasharray="5,4"' : '';
    els.push(
      `<line x1="${fmt(p1.x)}" y1="${fmt(p1.y)}" x2="${fmt(p2.x)}" y2="${fmt(p2.y)}" stroke="${th.outline}" stroke-width="${seg.strokeWidth || sw}" stroke-linecap="round"${dash} />`
    );
    if (seg.ticks) {
      els.push(renderTicks(p1, p2, seg.ticks, undefined, th.getGroupColor(`ticks-${seg.ticks}`)));
    }
    if (seg.parallel) {
      els.push(renderParallelMarks(p1, p2, seg.parallel, seg.parallelReverse, th.getGroupColor(`parallel-${seg.parallel}`)));
    }
    // 연장선 끝점·교점처럼 뒤에 생기는 점을 잇는 선분의 길이 글자 (11/28 lint)
    if (seg.label != null && String(seg.label) !== '' && [seg.from, seg.to].some((n) => exts.some((e) => e.name === n) || intersections.some((e) => e.name === n))) {
      els.push(renderSideLength(p1, p2, seg.label, Object.keys(pointMap).map((k) => pointMap[k]), bounds, th, seg));
    }
  }

  // 각 표시
  const angles = spec.angles || [];
  for (let i = 0; i < angles.length; i++) {
    const ang = angles[i];
    const v = resolvePoint(ang.vertex, pointMap);
    const p1 = resolvePoint(ang.from, pointMap);
    const p2 = resolvePoint(ang.to, pointMap);
    els.push(renderAngle(v, p1, p2, ang, bounds, th, els));
  }

  // 점 라벨
  if (spec.labels || (spec.vertexNames && spec.vertexNames.length)) {
    els.push(renderPointLabels(pointMap, spec.labels || spec.vertexNames, center, bounds, th, els));
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 3. 삼각형 특화 도형 도구
 */
function drawTriangle(data) {
  const spec = data || {};
  const merged = Object.assign({}, spec);
  if (!merged.vertices && !merged.points) {
    if (spec.preset === 'right') {
      merged.vertices = [
        { name: spec.vertexNames ? spec.vertexNames[0] : 'A', x: 70, y: 50 },
        { name: spec.vertexNames ? spec.vertexNames[1] : 'B', x: 70, y: 165 },
        { name: spec.vertexNames ? spec.vertexNames[2] : 'C', x: 225, y: 165 }
      ];
    } else if (spec.preset === 'isosceles') {
      merged.vertices = [
        { name: spec.vertexNames ? spec.vertexNames[0] : 'A', x: 140, y: 45 },
        { name: spec.vertexNames ? spec.vertexNames[1] : 'B', x: 70, y: 170 },
        { name: spec.vertexNames ? spec.vertexNames[2] : 'C', x: 210, y: 170 }
      ];
    } else if (spec.preset === 'equilateral') {
      const side = 130;
      const h = (side * Math.sqrt(3)) / 2;
      merged.vertices = [
        { name: spec.vertexNames ? spec.vertexNames[0] : 'A', x: 140, y: 175 - h },
        { name: spec.vertexNames ? spec.vertexNames[1] : 'B', x: 140 - side / 2, y: 175 },
        { name: spec.vertexNames ? spec.vertexNames[2] : 'C', x: 140 + side / 2, y: 175 }
      ];
    } else {
      merged.vertices = [
        { name: spec.vertexNames ? spec.vertexNames[0] : 'A', x: 130, y: 48 },
        { name: spec.vertexNames ? spec.vertexNames[1] : 'B', x: 65, y: 170 },
        { name: spec.vertexNames ? spec.vertexNames[2] : 'C', x: 215, y: 170 }
      ];
    }
  }
  return drawPolygon(merged);
}

/**
 * 4. 교차 선분 / 나비모양 / 육망성 도구
 */
function drawIntersectingLines(data) {
  const spec = data || {};
  if (spec.preset === 'hexagram') {
    const cx = spec.cx || 140;
    const cy = spec.cy || 120;
    const r = spec.radius || 80;
    const rot = spec.rotation != null ? spec.rotation : 12;
    const upPts = [];
    const downPts = [];
    for (let i = 0; i < 3; i++) {
      const a1 = rad(-90 + rot + i * 120);
      const a2 = rad(90 + rot + i * 120);
      upPts.push({ x: cx + r * Math.cos(a1), y: cy + r * Math.sin(a1) });
      downPts.push({ x: cx + r * Math.cos(a2), y: cy + r * Math.sin(a2) });
    }
    const pointMap = {
      A: upPts[0],
      C: upPts[2],
      E: upPts[1],
      D: downPts[0],
      F: downPts[2],
      B: downPts[1]
    };
    const angleLabels = spec.angleLabels || ['a', 'b', 'c', 'd', 'e', 'f'];
    const order = ['A', 'B', 'C', 'D', 'E', 'F'];
    const tri1 = ['A', 'C', 'E'];
    const tri2 = ['D', 'F', 'B'];
    const lines = [
      { from: 'A', to: 'C' },
      { from: 'C', to: 'E' },
      { from: 'E', to: 'A' },
      { from: 'D', to: 'F' },
      { from: 'F', to: 'B' },
      { from: 'B', to: 'D' }
    ];
    const angles = [
      { vertex: 'A', from: 'C', to: 'E', label: angleLabels[0], radius: 16, labelDistance: 27 },
      { vertex: 'B', from: 'D', to: 'F', label: angleLabels[1], radius: 16, labelDistance: 27 },
      { vertex: 'C', from: 'E', to: 'A', label: angleLabels[2], radius: 16, labelDistance: 27 },
      { vertex: 'D', from: 'F', to: 'B', label: angleLabels[3], radius: 16, labelDistance: 27 },
      { vertex: 'E', from: 'A', to: 'C', label: angleLabels[4], radius: 16, labelDistance: 27 },
      { vertex: 'F', from: 'B', to: 'D', label: angleLabels[5], radius: 16, labelDistance: 27 }
    ];
    void tri1;
    void tri2;
    void order;
    return drawGeometryScene({
      theme: spec.theme,
      padding: spec.padding,
      width: spec.width,
      height: spec.height,
      background: spec.background,
      points: pointMap,
      lines: lines,
      angles: angles,
      strokeWidth: spec.strokeWidth || DEFAULT_STROKE_WIDTH
    });
  }
  return drawGeometryScene(spec);
}

/**
 * 5. 복합 정다각형 도구 (변을 맞대어 붙인 두 정다각형 등)
 */
function drawCompositePolygons(data) {
  const spec = data || {};
  const sideLen = spec.sideLength || 70;
  const startA = spec.anchorA || { x: 155, y: 75 };
  const startB = spec.anchorB || { x: 155, y: 75 + sideLen };
  const leftSides = spec.leftSides || 5;
  const rightSides = spec.rightSides || 4;

  // 왼쪽 다각형: A -> B를 한 변으로 반시계방향(왼쪽으로) 전개
  function buildRegularFromEdge(p1, p2, n, sideSign) {
    const edgeVec = vecSub(p2, p1);
    const L = vecLen(edgeVec);
    let cur = p2;
    let curDir = vecUnit(edgeVec);
    const turn = ((2 * Math.PI) / n) * sideSign;
    const pts = [p1, p2];
    for (let i = 0; i < n - 2; i++) {
      const cosT = Math.cos(turn);
      const sinT = Math.sin(turn);
      curDir = {
        x: curDir.x * cosT - curDir.y * sinT,
        y: curDir.x * sinT + curDir.y * cosT
      };
      cur = vecAdd(cur, vecScale(curDir, L));
      pts.push(cur);
    }
    return pts;
  }

  const leftPts = buildRegularFromEdge(startA, startB, leftSides, 1);
  const rightPts = buildRegularFromEdge(startA, startB, rightSides, -1);

  const th = createTheme(spec);
  const bounds = createBounds();
  const els = [];
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;

  const leftStr = leftPts.map((p) => {
    expandBounds(bounds, p.x, p.y, 6);
    return `${fmt(p.x)},${fmt(p.y)}`;
  }).join(' ');
  const rightStr = rightPts.map((p) => {
    expandBounds(bounds, p.x, p.y, 6);
    return `${fmt(p.x)},${fmt(p.y)}`;
  }).join(' ');

  els.push(`<polygon points="${leftStr}" fill="none" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`);
  els.push(`<polygon points="${rightStr}" fill="none" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`);

  if (spec.gapAngleLabel) {
    const pLeftNeighbor = leftPts[2];
    const pRightNeighbor = rightPts[2];
    els.push(
      renderAngle(
        startB,
        pLeftNeighbor,
        pRightNeighbor,
        {
          label: spec.gapAngleLabel,
          radius: 16,
          labelDistance: 27
        },
        bounds,
        th
      )
    );
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 6. 원과 부채꼴 도구 (원, 현, 지름, 반지름, 부채꼴 음영, 호 치수 화살표, 평행/길이/각 표시)
 */
/** 현과 원 사이가 너무 붙으면(7px 미만) 원을 키우고, 그래도 좁으면 두 끝점을 벌려 현과 호 사이가 보이게 한다 (각도 글자 값은 그대로) */
function widenThinChords(data) {
  // 중심각 글자가 꼭짓점과 현 사이에 들어가도록 원을 키운다
  if (data && !data.preset && data.pointsOnCircle) {
    const at = {};
    data.pointsOnCircle.forEach((q) => { at[q.name] = q.angle; });
    const segs = (data.chords || []).concat(data.lines || []);
    let need = data.radius || 70;
    (data.angles || []).forEach((g) => {
      if (!g.label || g.reflex || at[g.from] == null || at[g.to] == null) return;
      if (!segs.some((c) => (c.from === g.from && c.to === g.to) || (c.from === g.to && c.to === g.from))) return;
      const h = (Math.abs(((at[g.to] - at[g.from]) % 360 + 540) % 360 - 180) / 2) * Math.PI / 180;
      if (h < 1.3) need = Math.max(need, Math.min(100, 40 / Math.cos(h)));
    });
    if (need > (data.radius || 70)) data = Object.assign({}, data, { radius: need });
  }
  if (data.preset || !data.chords || !data.pointsOnCircle) return data;
  const MIN_GAP = 9, MAX_R = 105, LABEL_GAP = 25;
  const pts = data.pointsOnCircle.map((q) => Object.assign({}, q));
  const byName = {};
  pts.forEach((q) => { byName[q.name] = q; });
  const thin = [];
  let r = data.radius || 70;
  data.chords.forEach((c) => {
    const a0 = byName[c.from], b0 = byName[c.to];
    if (!c.label || !a0 || !b0) return;
    const h = (Math.abs(((b0.angle - a0.angle) % 360 + 540) % 360 - 180) / 2) * Math.PI / 180;
    if (h > 0.3 && h < 1.2) r = Math.max(r, Math.min(115, LABEL_GAP / (1 - Math.cos(h))));
  });
  data.chords.forEach((c) => {
    const a = byName[c.from], b = byName[c.to];
    if (!a || !b) return;
    let d = ((b.angle - a.angle) % 360 + 540) % 360 - 180; // -180~180
    const half = (Math.abs(d) / 2) * Math.PI / 180;
    if (half > 0.01 && r * (1 - Math.cos(half)) < MIN_GAP) thin.push({ a, b, d });
  });
  if (!thin.length) return r !== (data.radius || 70) ? Object.assign({}, data, { radius: r }) : data;
  thin.forEach((t) => { const half = (Math.abs(t.d) / 2) * Math.PI / 180; r = Math.max(r, Math.min(MAX_R, MIN_GAP / (1 - Math.cos(half)))); });
  const used = {};
  (data.chords || []).concat(data.lines || []).forEach((c) => { used[c.from] = (used[c.from] || 0) + 1; used[c.to] = (used[c.to] || 0) + 1; });
  thin.forEach((t) => {
    if (used[t.a.name] > 1 || used[t.b.name] > 1) return; // 지름 등 다른 선과 함께 쓰는 점은 옮기지 않는다
    const need = (Math.acos(1 - MIN_GAP / r) * 180) / Math.PI;
    if (Math.abs(t.d) / 2 < need) {
      const mid = t.a.angle + t.d / 2, sg = t.d >= 0 ? 1 : -1;
      t.a.angle = mid - sg * need;
      t.b.angle = mid + sg * need;
    }
  });
  return Object.assign({}, data, { radius: r, pointsOnCircle: pts });
}

function drawCircleFigure(data) {
  let spec = widenThinChords(data || {});
  const sameSec = (sec) => (spec.angles || []).some((g) => g.label && ((g.from === sec.from && g.to === sec.to) || (g.from === sec.to && g.to === sec.from)));
  if (!spec.preset && (spec.sectors || []).some((q) => q.label && sameSec(q))) spec = Object.assign({}, spec, { radius: Math.max(spec.radius || 70, 105) });
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const r = spec.radius || 70;
  const bounds = createBounds();
  const els = [];

  // 다중 원 지원 (No.147 합동인 두 원, No.150 큰 원 안 두 내접원)
  if (spec.preset === 'congruentPair') {
    const rPair = spec.radius || 42;
    const gap = spec.gap || 10;
    const c1 = { x: cx - rPair - gap / 2, y: cy };
    const c2 = { x: cx + rPair + gap / 2, y: cy };
    expandBounds(bounds, c1.x - rPair, c1.y - rPair, 8);
    expandBounds(bounds, c2.x + rPair, c2.y + rPair, 8);
    els.push(
      `<circle cx="${fmt(c1.x)}" cy="${fmt(c1.y)}" r="${fmt(rPair)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(c1.x)}" cy="${fmt(c1.y)}" r="2.5" fill="${th.pointText}" />`,
      renderMathText((spec.names && spec.names[0]) || 'A', c1.x, c1.y + 15, { fontSize: 16, italic: true, fill: th.pointText }),
      `<circle cx="${fmt(c2.x)}" cy="${fmt(c2.y)}" r="${fmt(rPair)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(c2.x)}" cy="${fmt(c2.y)}" r="2.5" fill="${th.pointText}" />`,
      renderMathText((spec.names && spec.names[1]) || 'B', c2.x, c2.y + 15, { fontSize: 16, italic: true, fill: th.pointText })
    );
    return wrapSvg(els, bounds, spec);
  }

  if (spec.preset === 'twoInnerCircles') {
    const rBig = spec.radius || 72;
    const rSmall = rBig / 2;
    const cLeft = { x: cx - rSmall, y: cy };
    const cRight = { x: cx + rSmall, y: cy };
    expandBounds(bounds, cx - rBig, cy - rBig, 8);
    expandBounds(bounds, cx + rBig, cy + rBig, 8);
    els.push(
      `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(rBig)}" fill="${spec.shade === false ? 'none' : th.shade}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(cLeft.x)}" cy="${fmt(cLeft.y)}" r="${fmt(rSmall)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(cRight.x)}" cy="${fmt(cRight.y)}" r="${fmt(rSmall)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<line x1="${fmt(cx - rBig)}" y1="${fmt(cy)}" x2="${fmt(cx + rBig)}" y2="${fmt(cy)}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
    if (spec.diameterLabel) {
      const arcY = cy - 12;
      const dCol = th.classifyLabel(spec.diameterLabel);
      els.push(
        `<path d="M ${fmt(cx - rBig)} ${fmt(cy)} Q ${fmt(cLeft.x)} ${fmt(arcY - 8)} ${fmt(cx)} ${fmt(cy)}" fill="none" stroke="${dCol}" stroke-width="1.2" stroke-dasharray="3,3" />`,
        renderMathText(spec.diameterLabel, cLeft.x, cy - 16, { fontSize: 14, fill: dCol })
      );
    }
    return wrapSvg(els, bounds, spec);
  }

  const pointMap = { O: { x: cx, y: cy } };
  const angleMap = {};
  const pts = spec.pointsOnCircle || [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const a = rad(p.angle);
    pointMap[p.name] = { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
    angleMap[p.name] = p.angle;
  }

  const isSemicircle = Boolean(spec.semicircle);
  if (isSemicircle) {
    const startA = spec.semiStartAngle != null ? spec.semiStartAngle : 180;
    const endA = spec.semiEndAngle != null ? spec.semiEndAngle : 0;
    expandBounds(bounds, cx - r, cy - r, 8);
    expandBounds(bounds, cx + r, cy + 16, 8);
    const pStart = { x: cx + r * Math.cos(rad(startA)), y: cy + r * Math.sin(rad(startA)) };
    const pEnd = { x: cx + r * Math.cos(rad(endA)), y: cy + r * Math.sin(rad(endA)) };
    // 부채꼴 음영 (반원 위)
    const sectors = spec.sectors || [];
    for (let i = 0; i < sectors.length; i++) {
      const sec = sectors[i];
      const a1 = rad(angleMap[sec.from]);
      const a2 = rad(angleMap[sec.to]);
      const diff = normalizeAngle(a2 - a1);
      const large = diff > Math.PI ? 1 : 0;
      const p1 = pointMap[sec.from];
      const p2 = pointMap[sec.to];
      els.push(
        `<path d="M ${fmt(cx)} ${fmt(cy)} L ${fmt(p1.x)} ${fmt(p1.y)} A ${fmt(r)} ${fmt(r)} 0 ${large} 1 ${fmt(p2.x)} ${fmt(p2.y)} Z" fill="${sec.shade === false ? 'none' : th.shade}" stroke="none" />`
      );
    }
    els.push(
      `<path d="M ${fmt(pStart.x)} ${fmt(pStart.y)} A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(pEnd.x)} ${fmt(pEnd.y)} Z" fill="none" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`
    );
  } else {
    expandBounds(bounds, cx - r, cy - r, 8);
    expandBounds(bounds, cx + r, cy + r, 8);
    // 부채꼴 음영 (원 내부)
    const sectors = spec.sectors || [];
    for (let i = 0; i < sectors.length; i++) {
      const sec = sectors[i];
      const a1 = rad(angleMap[sec.from] != null ? angleMap[sec.from] : sec.startAngle);
      const a2 = rad(angleMap[sec.to] != null ? angleMap[sec.to] : sec.endAngle);
      const diff = normalizeAngle(a2 - a1);
      const large = diff > Math.PI ? 1 : 0;
      const p1 = { x: cx + r * Math.cos(a1), y: cy + r * Math.sin(a1) };
      const p2 = { x: cx + r * Math.cos(a2), y: cy + r * Math.sin(a2) };
      els.push(
        `<path d="M ${fmt(cx)} ${fmt(cy)} L ${fmt(p1.x)} ${fmt(p1.y)} A ${fmt(r)} ${fmt(r)} 0 ${large} 1 ${fmt(p2.x)} ${fmt(p2.y)} Z" fill="${sec.shade === false ? 'none' : th.shade}" stroke="none" />`
      );
      if (sec.label) {
        const mid = a1 + diff / 2;
        const lr = r * (diff < 0.75 ? 0.78 : sameSec(sec) ? 0.7 : 0.62);
        els.push(renderMathText(sec.label, cx + lr * Math.cos(mid), cy + lr * Math.sin(mid), { fontSize: 14, fill: th.classifyLabel(sec.label) }));
      }
    }
    els.push(
      `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`
    );
  }

  // 중심점 O 표시
  if (spec.showCenter !== false) {
    els.push(`<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.5" fill="${th.pointText}" />`);
  }

  // 반지름 그리기
  const pendingRadius = [];
  const radii = spec.radii || [];
  for (let i = 0; i < radii.length; i++) {
    const item = typeof radii[i] === 'string' ? { to: radii[i] } : radii[i];
    const pTo = resolvePoint(item.to, pointMap);
    const dash = item.dashed ? ' stroke-dasharray="4,3"' : '';
    els.push(
      `<line x1="${fmt(cx)}" y1="${fmt(cy)}" x2="${fmt(pTo.x)}" y2="${fmt(pTo.y)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round"${dash} />`
    );
    if (item.parallel) {
      els.push(renderParallelMarks({ x: cx, y: cy }, pTo, item.parallel, item.parallelReverse, th.getGroupColor(`parallel-${item.parallel}`)));
    }
    if (item.label) {
      pendingRadius.push({ item, pTo });
    }
  }

  // 현 / 지름 그리기
  const chords = spec.chords || [];
  for (let i = 0; i < chords.length; i++) {
    const ch = chords[i];
    const p1 = resolvePoint(ch.from, pointMap);
    const p2 = resolvePoint(ch.to, pointMap);
    const dash = ch.dashed ? ' stroke-dasharray="4,3"' : '';
    let drawP1 = p1;
    let drawP2 = p2;
    if (ch.extend) {
      const d = vecUnit(vecSub(p2, p1));
      drawP1 = vecAdd(p1, vecScale(d, -ch.extend));
      drawP2 = vecAdd(p2, vecScale(d, ch.extend));
      expandBounds(bounds, drawP1.x, drawP1.y, 8);
      expandBounds(bounds, drawP2.x, drawP2.y, 8);
    }
    els.push(
      `<line x1="${fmt(drawP1.x)}" y1="${fmt(drawP1.y)}" x2="${fmt(drawP2.x)}" y2="${fmt(drawP2.y)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round"${dash} />`
    );
    if (ch.ticks) {
      els.push(renderTicks(p1, p2, ch.ticks, undefined, th.getGroupColor(`ticks-${ch.ticks}`)));
    }
    if (ch.parallel) {
      els.push(renderParallelMarks(p1, p2, ch.parallel, ch.parallelReverse, th.getGroupColor(`parallel-${ch.parallel}`)));
    }
    if (ch.label) {
      const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
      const d = vecUnit(vecSub(p2, p1));
      const perp = { x: -d.y, y: d.x };
      let nx = perp.x, ny = perp.y;
      const vx = mid.x - cx, vy = mid.y - cy, vd = Math.hypot(vx, vy);
      if (vd > 2) { if (vx * nx + vy * ny < 0) { nx = -nx; ny = -ny; } }
      else if ((ch.labelOffset || 0) < 0) { nx = -nx; ny = -ny; }
      const gapC = r - vd; // 현 가운데에서 원까지의 거리
      // 현과 원 사이가 넓으면 그 사이에, 좁으면 원 바로 바깥에 쓴다
      const dist = vd > r * 0.45 && gapC < 22 ? gapC + 11 : 12;
      let rotC = (Math.atan2(d.y, d.x) * 180) / Math.PI;
      while (rotC > 90) rotC -= 180;
      while (rotC <= -90) rotC += 180;
      // 세로에 가까운 현은 글자를 가로로 쓴다 (글자 폭만큼 옆으로 띄움)
      let off = dist;
      if (Math.abs(rotC) > 65) {
        const hw = Math.max(16, String(ch.label).length * 7) / 2 + 1;
        const side = hw * Math.abs(nx) + 8 * Math.abs(ny) + 4;
        off = gapC >= 2 * side + 2 ? side : Math.max(0, gapC) + side;
        rotC = 0;
      }
      const lx = mid.x + nx * off, ly = mid.y + ny * off;
      expandBounds(bounds, lx, ly, 22);
      __LABEL_BOXES.push({ x0: lx - 12, y0: ly - 12, x1: lx + 12, y1: ly + 12 });
      els.push(renderMathText(ch.label, lx, ly, { fontSize: 14, fill: th.classifyLabel(ch.label), rotate: rotC }));
    }
  }

  // 중심각 및 원주/현 각도 표시
  const angles = spec.angles || [];
  for (let i = 0; i < angles.length; i++) {
    const ang = angles[i];
    const v = resolvePoint(ang.vertex || 'O', pointMap);
    const p1 = resolvePoint(ang.from, pointMap);
    const p2 = resolvePoint(ang.to, pointMap);
    els.push(renderAngle(v, p1, p2, ang, bounds, th, els));
  }

  // 반지름 길이: 선에 붙지 않도록 선 옆의 빈 자리를 찾는다
  pendingRadius.forEach(({ item, pTo }) => {
    const d = vecUnit(vecSub(pTo, { x: cx, y: cy }));
    const perp = { x: -d.y, y: d.x };
    const prefer = (item.labelOffset || -12) < 0 ? -1 : 1;
    const hw = Math.max(16, String(item.label).length * 7) / 2 + 1, hh = 8;
    let rot = (Math.atan2(d.y, d.x) * 180) / Math.PI;
    while (rot > 90) rot -= 180;
    while (rot <= -90) rot += 180;
    const segs = collectSegments(els);
    const c0 = Math.cos((-rot * Math.PI) / 180), s0 = Math.sin((-rot * Math.PI) / 180);
    const hitRot = (x, y) => segs.some((q) => {
      const tr = (px, py) => [x + (px - x) * c0 - (py - y) * s0, y + (px - x) * s0 + (py - y) * c0];
      const p1 = tr(q[0], q[1]), p2 = tr(q[2], q[3]);
      return segHitsRect([p1[0], p1[1], p2[0], p2[1]], x - hw, y - hh, x + hw, y + hh);
    }) || boxHits(x - 8, y - 8, x + 8, y + 8);
    let best = null;
    for (const off of [11, 13]) {
      for (const t of [0.58, 0.66, 0.5, 0.74, 0.42]) {
        for (const sg of [prefer, -prefer]) {
          const x = cx + (pTo.x - cx) * t + perp.x * sg * off, y = cy + (pTo.y - cy) * t + perp.y * sg * off;
          if (!best && !hitRot(x, y)) best = { x, y };
        }
      }
    }
    if (!best) best = { x: (cx + pTo.x) / 2 + perp.x * prefer * 12, y: (cy + pTo.y) / 2 + perp.y * prefer * 12 };
    __LABEL_BOXES.push({ x0: best.x - 12, y0: best.y - 12, x1: best.x + 12, y1: best.y + 12 });
    els.push(renderMathText(item.label, best.x, best.y, { fontSize: 14, fill: th.classifyLabel(item.label), rotate: rot }));
  });

  // 원 바깥쪽 호 길이 치수선 (arcDimensions: [{ from, to, label, offset }])
  const arcDims = spec.arcDimensions || [];
  const dimRange = (dim) => {
    const a1Deg = dim.startAngle != null ? dim.startAngle : angleMap[dim.from];
    const a2Deg = dim.endAngle != null ? dim.endAngle : angleMap[dim.to];
    let a1 = rad(a1Deg);
    let a2 = rad(a2Deg);
    let diff = normalizeAngle(a2 - a1);
    if (dim.ccw) {
      const tmp = a1;
      a1 = a2;
      a2 = tmp;
      diff = normalizeAngle(a2 - a1);
    }
    // 끝점이 같은 각도 표시가 있으면 그 각도가 가리키는 호(보통 작은 쪽)를 쓴다 (ccw 지정이 없을 때)
    if (!dim.ccw && dim.startAngle == null) {
      const angSpec = (spec.angles || []).find((a) => (a.from === dim.from && a.to === dim.to) || (a.from === dim.to && a.to === dim.from));
      if (angSpec) {
        const wantMajor = Boolean(angSpec.reflex);
        if ((diff > Math.PI) !== wantMajor) {
          const tmp2 = a1; a1 = a2; a2 = tmp2;
          diff = normalizeAngle(a2 - a1);
        }
      }
    }
    return { a1, diff };
  };
  const arcLabelPlaced = [];
  for (let i = 0; i < arcDims.length; i++) {
    const dim = arcDims[i];
    let { a1, diff } = dimRange(dim);
    // 이웃한 호와 끝점이 맞닿아 있으면 그 쪽 끝을 안쪽으로 조금 물려서 서로 이어져 보이지 않게 한다
    {
      const ends = [];
      arcDims.forEach((o, k) => { if (k !== i) { const rg = dimRange(o); ends.push(rg.a1, rg.a1 + rg.diff); } });
      const near = (x) => ends.some((e) => Math.abs(normalizeAngle(e - x + Math.PI) - Math.PI) < 0.12);
      const inset = Math.min(5 / (r + (dim.offset || 12)), diff / 4);
      const shS = near(a1), shE = near(a1 + diff);
      if (shS) { a1 += inset; diff -= inset; }
      if (shE) { diff -= inset; }
    }
    const rOut = r + (dim.offset || 12);
    const sPt = { x: cx + rOut * Math.cos(a1), y: cy + rOut * Math.sin(a1) };
    const ePt = { x: cx + rOut * Math.cos(a1 + diff), y: cy + rOut * Math.sin(a1 + diff) };
    const sIn = { x: cx + r * Math.cos(a1), y: cy + r * Math.sin(a1) };
    const eIn = { x: cx + r * Math.cos(a1 + diff), y: cy + r * Math.sin(a1 + diff) };
    // 호 길이 표시: 점선으로 통일하고, 글자는 점선이 끊긴 틈 안(호 위)에 넣는다. 호가 너무 짧으면 바깥에 놓는다.
    const mid0 = a1 + diff / 2;
    const lwFull = Math.max(16, String(dim.label).length * 8.6);
    const lw = lwFull / 2 + 2;
    // 기본은 가로로 쓰고, 가로로 쓰면 선·원에 닿을 때만 호를 따라 눕힌다
    const segsAll = collectSegments(els);
    let horiz = true;
    const gapHalf = (ang) => (horiz ? (Math.abs(Math.sin(ang)) * lwFull / 2 + Math.abs(Math.cos(ang)) * 8 + 4) : lwFull / 2 + 5) / rOut;
    const hitHoriz = (ang) => {
      const x = cx + rOut * Math.cos(ang), y = cy + rOut * Math.sin(ang), bw = lwFull / 2 + 3, bh = 10;
      return segsAll.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);
    };
    const fits = (ang) => ang - gapHalf(ang) > a1 + 0.04 && ang + gapHalf(ang) < a1 + diff - 0.04;
    // 순서: ① 점선 틈에 가로 ② 호 바깥에 가로 ③ 그래도 닿으면 호를 따라 눕힘
    const rH = rOut + 7 + Math.abs(Math.cos(mid0)) * lwFull / 2 + Math.abs(Math.sin(mid0)) * 9;
    const hitOut = () => {
      const x = cx + rH * Math.cos(mid0), y = cy + rH * Math.sin(mid0), bw = lwFull / 2 + 2, bh = 9;
      const own = [[sIn.x, sIn.y, sPt.x, sPt.y], [eIn.x, eIn.y, ePt.x, ePt.y]];
      return segsAll.concat(own).some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);
    };
    let outH = false;
    let slot = null;
    {
      const bw = lwFull * 0.43 + 1, bh = 7;
      for (const k of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5]) {
        const ang = mid0 + k * 0.07;
        if (!fits(ang)) continue;
        const need = Math.max(0, Math.abs(Math.cos(ang)) * (lwFull * 0.43 + 1) + Math.abs(Math.sin(ang)) * 7 + 3 - (rOut - r));
        // 원의 옆쪽에서는 글자가 점선에 걸치도록 바깥으로 옮겨 틈에 가로로 넣는다
        for (const sh of [need, need + 2, need + 4]) {
          const x = cx + (rOut + sh) * Math.cos(ang), y = cy + (rOut + sh) * Math.sin(ang);
          if (segsAll.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh)) continue;
          slot = { ang, sh };
          break;
        }
        if (slot) break;
      }
    }
    if (!slot && (hitHoriz(mid0) || !fits(mid0))) {
      if (!hitOut()) outH = true;
      else horiz = false;
    }
    const clashAt = (ang, rl) => {
      const x = cx + rl * Math.cos(ang), y = cy + rl * Math.sin(ang);
      return arcLabelPlaced.some((q) => Math.abs(q.x - x) < lw + q.w && Math.abs(q.y - y) < 18);
    };
    let mid = slot ? slot.ang : mid0;
    let onArc = Boolean(slot) || (!outH && fits(mid0));
    if (onArc && clashAt(mid, rOut)) {
      const step = Math.max(0.12, 24 / rOut);
      let moved = false;
      for (let k = 1; k <= 8 && !moved; k++) {
        for (const c of [mid0 + k * step, mid0 - k * step]) {
          if (fits(c) && !clashAt(c, rOut)) { mid = c; moved = true; break; }
        }
      }
      if (!moved) onArc = false;
    }
    // 바깥에 놓을 때는 글자 상자의 가까운 모서리가 점선에서 떨어지도록 중심을 더 밖으로 민다
    const rLab = onArc ? rOut + (slot ? slot.sh : 0) : outH ? rH : rOut + 13 + (dim.labelGap ? dim.labelGap - 12 : 0);
    if (!onArc && !outH && clashAt(mid, rLab)) {
      const step = Math.max(0.12, 22 / rLab);
      for (let k = 1; k <= 8; k++) {
        const cand = [mid0 + k * step, mid0 - k * step].filter((c) => Math.abs(c - mid0) < diff / 2 + 0.05);
        const ok = cand.find((c) => !clashAt(c, rLab));
        if (ok != null) { mid = ok; break; }
      }
    }
    const lx = cx + rLab * Math.cos(mid);
    const ly = cy + rLab * Math.sin(mid);
    arcLabelPlaced.push({ x: lx, y: ly, w: lw });
    expandBounds(bounds, sPt.x, sPt.y, 12);
    expandBounds(bounds, ePt.x, ePt.y, 12);
    expandBounds(bounds, lx, ly, 18);

    const dimCol = th.classifyLabel(dim.label);
    const arcPath = (b1, b2) => {
      const p1 = { x: cx + rOut * Math.cos(b1), y: cy + rOut * Math.sin(b1) };
      const p2 = { x: cx + rOut * Math.cos(b2), y: cy + rOut * Math.sin(b2) };
      return `<path d="M ${fmt(p1.x)} ${fmt(p1.y)} A ${fmt(rOut)} ${fmt(rOut)} 0 ${b2 - b1 > Math.PI ? 1 : 0} 1 ${fmt(p2.x)} ${fmt(p2.y)}" fill="none" stroke="${dimCol}" stroke-width="1.2" stroke-dasharray="3,3" />`;
    };
    els.push(
      `<line x1="${fmt(sIn.x)}" y1="${fmt(sIn.y)}" x2="${fmt(sPt.x)}" y2="${fmt(sPt.y)}" stroke="${dimCol}" stroke-width="1" />`,
      `<line x1="${fmt(eIn.x)}" y1="${fmt(eIn.y)}" x2="${fmt(ePt.x)}" y2="${fmt(ePt.y)}" stroke="${dimCol}" stroke-width="1" />`
    );
    if (onArc) {
      const gh = gapHalf(mid);
      els.push(arcPath(a1, mid - gh), arcPath(mid + gh, a1 + diff));
    } else {
      els.push(arcPath(a1, a1 + diff));
    }
    // 호를 따라 읽히도록 접선 방향으로 돌린다 (뒤집혀 보이지 않게 -90~90도로 맞춤)
    let rot = (mid * 180) / Math.PI + 90;
    while (rot > 90) rot -= 180;
    while (rot <= -90) rot += 180;
    els.push(renderMathText(dim.label, lx, ly, { fontSize: 14, fill: dimCol, rotate: outH || (onArc && horiz) ? 0 : rot }));
    // 점 이름 등이 피하도록 호 점선과 호 글자 자리를 기록한다
    for (let t = a1; t <= a1 + diff; t += 0.08) {
      const x = cx + rOut * Math.cos(t), y = cy + rOut * Math.sin(t);
      __LABEL_BOXES.push({ x0: x - 2, y0: y - 2, x1: x + 2, y1: y + 2 });
    }
    const half = outH || (onArc && horiz) ? { w: lw, h: 9 } : { w: 12, h: 12 };
    __LABEL_BOXES.push({ x0: lx - half.w, y0: ly - half.h, x1: lx + half.w, y1: ly + half.h });
  }

  // 점 라벨
  if (spec.labels) {
    const labelList = spec.labels.map((item) => {
      if (typeof item === 'string' && item === 'O') {
        return { point: 'O', auto: true, ax: cx + (spec.centerLabelDx || 0), ay: cy + (spec.centerLabelDy != null ? spec.centerLabelDy : 14) };
      }
      return item;
    });
    els.push(renderPointLabels(pointMap, labelList, { x: cx, y: cy }, bounds, th, els));
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 7. 독립 부채꼴 도구 (No.148, 149 등 부채꼴 AOB + 현 + 반지름 점선 + 호 길이 치수)
 */
function drawSector(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const ox = spec.ox != null ? spec.ox : 85;
  const oy = spec.oy != null ? spec.oy : 175;
  const r = spec.radius || 110;
  const angleDeg = spec.angle != null ? spec.angle : 60;
  const startDeg = spec.startAngle != null ? spec.startAngle : -angleDeg;
  const a1 = rad(startDeg);
  const a2 = rad(startDeg + angleDeg);

  const O = { x: ox, y: oy };
  const A = { x: ox + r * Math.cos(a1), y: oy + r * Math.sin(a1) };
  const B = { x: ox + r * Math.cos(a2), y: oy + r * Math.sin(a2) };
  const bounds = createBounds();
  expandBounds(bounds, O.x, O.y, 12);
  expandBounds(bounds, A.x, A.y, 12);
  expandBounds(bounds, B.x, B.y, 12);
  // 호 전체를 그림 범위에 넣는다(양 끝점만 넣으면 호가 잘림, 11/28)
  for (let t = 0; t <= 36; t++) { const a = a1 + (a2 - a1) * t / 36, rr = r + (spec.arcLabel ? 30 : 6); expandBounds(bounds, ox + rr * Math.cos(a), oy + rr * Math.sin(a), 4); }

  const els = [];
  const fillCol = th.resolveShadeFill(spec.shade, spec.fill);
  const large = angleDeg > 180 ? 1 : 0;

  els.push(
    `<path d="M ${fmt(O.x)} ${fmt(O.y)} L ${fmt(A.x)} ${fmt(A.y)} A ${fmt(r)} ${fmt(r)} 0 ${large} 1 ${fmt(B.x)} ${fmt(B.y)} Z" fill="${fillCol}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`
  );

  if (spec.showChord) {
    els.push(
      `<line x1="${fmt(A.x)}" y1="${fmt(A.y)}" x2="${fmt(B.x)}" y2="${fmt(B.y)}" stroke="${th.outline}" stroke-width="${sw}" stroke-linecap="round" />`
    );
  }

  if (spec.radiusLabel) {
    const midOA = { x: (O.x + A.x) / 2, y: (O.y + A.y) / 2 };
    const dOA = vecUnit(vecSub(A, O));
    const perpOA = { x: dOA.y, y: -dOA.x };
    const lx = midOA.x + perpOA.x * 16;
    const ly = midOA.y + perpOA.y * 16;
    const half = String(spec.radiusLabel).length * 3.6, far = 18 + half * Math.abs(perpOA.x);
    const tx = midOA.x + perpOA.x * far, ty = midOA.y + perpOA.y * far;
    expandBounds(bounds, tx - half, ty, 10); expandBounds(bounds, tx + half, ty, 10);
    const rCol = th.classifyLabel(spec.radiusLabel);
    els.push(
      `<path d="M ${fmt(O.x)} ${fmt(O.y)} Q ${fmt(lx)} ${fmt(ly)} ${fmt(A.x)} ${fmt(A.y)}" fill="none" stroke="${rCol}" stroke-width="1.2" stroke-dasharray="3,3" />`,
      renderMathText(spec.radiusLabel, tx, ty, { fontSize: 14, fill: rCol })
    );
  }

  if (spec.arcLabel) {
    const rOut = r + 14;
    const sPt = { x: ox + rOut * Math.cos(a1), y: oy + rOut * Math.sin(a1) };
    const ePt = { x: ox + rOut * Math.cos(a2), y: oy + rOut * Math.sin(a2) };
    const mid = (a1 + a2) / 2;
    const dA = a2 - a1;
    // 점선으로 통일하고 글자는 점선 틈 안(호 위)에 넣는다. 호가 짧으면 바깥에 놓는다.
    const lwF = Math.max(16, String(spec.arcLabel).length * 8.6);
    const gh = (lwF / 2 + 5) / rOut;
    const onArc = mid - gh > a1 + 0.04 && mid + gh < a2 - 0.04;
    const rL = onArc ? rOut : rOut + 13;
    const lx = ox + rL * Math.cos(mid);
    const ly = oy + rL * Math.sin(mid);
    expandBounds(bounds, sPt.x, sPt.y, 14);
    expandBounds(bounds, ePt.x, ePt.y, 14);
    expandBounds(bounds, lx, ly, 20);
    const aCol = th.classifyLabel(spec.arcLabel);
    const ap = (b1, b2) => {
      const p1 = { x: ox + rOut * Math.cos(b1), y: oy + rOut * Math.sin(b1) };
      const p2 = { x: ox + rOut * Math.cos(b2), y: oy + rOut * Math.sin(b2) };
      return `<path d="M ${fmt(p1.x)} ${fmt(p1.y)} A ${fmt(rOut)} ${fmt(rOut)} 0 ${b2 - b1 > Math.PI ? 1 : 0} 1 ${fmt(p2.x)} ${fmt(p2.y)}" fill="none" stroke="${aCol}" stroke-width="1.2" stroke-dasharray="3,3" />`;
    };
    els.push(
      `<line x1="${fmt(A.x)}" y1="${fmt(A.y)}" x2="${fmt(sPt.x)}" y2="${fmt(sPt.y)}" stroke="${aCol}" stroke-width="1" />`,
      `<line x1="${fmt(B.x)}" y1="${fmt(B.y)}" x2="${fmt(ePt.x)}" y2="${fmt(ePt.y)}" stroke="${aCol}" stroke-width="1" />`
    );
    if (onArc) els.push(ap(a1, mid - gh), ap(mid + gh, a2)); else els.push(ap(a1, a2));
    let rotS = (mid * 180) / Math.PI + 90;
    while (rotS > 90) rotS -= 180;
    while (rotS <= -90) rotS += 180;
    els.push(renderMathText(spec.arcLabel, lx, ly, { fontSize: 14, fill: aCol, rotate: rotS }));
  }

  const names = spec.vertexNames || ['O', 'A', 'B'];
  const pointMap = { [names[0]]: O, [names[1]]: A, [names[2]]: B };
  const side = spec.arcLabel ? 1.1 : 0.35, mid0 = (a1 + a2) / 2, at = (P, a, d) => ({ x: P.x + d * Math.cos(a), y: P.y + d * Math.sin(a) });
  const pO = at(O, mid0 + Math.PI, 15), pA = at(A, a1 - side, 15), pB = at(B, a2 + side, 15);
  els.push(
    renderPointLabels(
      pointMap,
      [
        { point: names[0], x: pO.x, y: pO.y },
        { point: names[1], x: pA.x, y: pA.y },
        { point: names[2], x: pB.x, y: pB.y }
      ],
      O,
      bounds,
      th
    )
  );

  return wrapSvg(els, bounds, spec);
}

/**
 * 8. 입체도형 도구 (구, 사각뿔, 원뿔, 원기둥, 삼각기둥 — 선 굵기 2, 뒷면 점선)
 */
function drawSolid3D(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx || 120;
  const cy = spec.cy || 110;
  const r = spec.radius || 65;
  const bounds = createBounds();
  const els = [];
  const shaded = spec.shade === 'gray' || spec.shade === true;

  if (spec.shape === 'sphere') {
    const ry = r * 0.34;
    expandBounds(bounds, cx - r, cy - r, 8);
    expandBounds(bounds, cx + r, cy + r, 8);
    els.push(
      `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${shaded ? th.shade : '#FFFFFF'}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<path d="M ${fmt(cx - r)} ${fmt(cy)} A ${fmt(r)} ${fmt(ry)} 0 0 1 ${fmt(cx + r)} ${fmt(cy)}" fill="none" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<path d="M ${fmt(cx - r)} ${fmt(cy)} A ${fmt(r)} ${fmt(ry)} 0 0 0 ${fmt(cx + r)} ${fmt(cy)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`
    );
  } else if (spec.shape === 'square_pyramid') {
    const apex = { x: cx, y: cy - r * 0.95 };
    const pLeft = { x: cx - r * 0.9, y: cy + r * 0.35 };
    const pFront = { x: cx + r * 0.05, y: cy + r * 0.85 };
    const pRight = { x: cx + r * 0.9, y: cy + r * 0.28 };
    const pBack = { x: cx - r * 0.05, y: cy - r * 0.05 };
    [apex, pLeft, pFront, pRight, pBack].forEach((p) => expandBounds(bounds, p.x, p.y, 8));
    els.push(
      `<polygon points="${fmt(apex.x)},${fmt(apex.y)} ${fmt(pLeft.x)},${fmt(pLeft.y)} ${fmt(pFront.x)},${fmt(pFront.y)} ${fmt(pRight.x)},${fmt(pRight.y)}" fill="${shaded ? th.shade : '#FFFFFF'}" stroke="none" />`,
      `<line x1="${fmt(pLeft.x)}" y1="${fmt(pLeft.y)}" x2="${fmt(pBack.x)}" y2="${fmt(pBack.y)}" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<line x1="${fmt(pBack.x)}" y1="${fmt(pBack.y)}" x2="${fmt(pRight.x)}" y2="${fmt(pRight.y)}" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<line x1="${fmt(apex.x)}" y1="${fmt(apex.y)}" x2="${fmt(pBack.x)}" y2="${fmt(pBack.y)}" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<polygon points="${fmt(apex.x)},${fmt(apex.y)} ${fmt(pLeft.x)},${fmt(pLeft.y)} ${fmt(pFront.x)},${fmt(pFront.y)} ${fmt(pRight.x)},${fmt(pRight.y)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      `<line x1="${fmt(apex.x)}" y1="${fmt(apex.y)}" x2="${fmt(pFront.x)}" y2="${fmt(pFront.y)}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
  } else if (spec.shape === 'cone') {
    const apex = { x: cx, y: cy - r * 0.95 };
    const baseY = cy + r * 0.65;
    const rx = r * 0.85;
    const ry = r * 0.28;
    expandBounds(bounds, cx - rx, apex.y, 8);
    expandBounds(bounds, cx + rx, baseY + ry, 8);
    els.push(
      `<path d="M ${fmt(cx - rx)} ${fmt(baseY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx + rx)} ${fmt(baseY)}" fill="none" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<path d="M ${fmt(cx - rx)} ${fmt(baseY)} A ${fmt(rx)} ${fmt(ry)} 0 0 0 ${fmt(cx + rx)} ${fmt(baseY)} L ${fmt(apex.x)} ${fmt(apex.y)} Z" fill="${shaded ? th.shade : 'none'}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`
    );
  } else if (spec.shape === 'cylinder') {
    const topY = cy - r * 0.65;
    const botY = cy + r * 0.65;
    const rx = r * 0.78;
    const ry = r * 0.26;
    expandBounds(bounds, cx - rx, topY - ry, 8);
    expandBounds(bounds, cx + rx, botY + ry, 8);
    els.push(
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="${shaded ? th.shade : 'none'}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<path d="M ${fmt(cx - rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx + rx)} ${fmt(botY)}" fill="none" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<path d="M ${fmt(cx - rx)} ${fmt(topY)} L ${fmt(cx - rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 0 ${fmt(cx + rx)} ${fmt(botY)} L ${fmt(cx + rx)} ${fmt(topY)}" fill="${shaded ? th.shade : 'none'}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
  } else {
    // triangular_prism
    const t1 = [
      { x: cx, y: cy - r * 0.9 },
      { x: cx - r * 0.7, y: cy - r * 0.35 },
      { x: cx + r * 0.7, y: cy - r * 0.35 }
    ];
    const dy = r * 1.1;
    const b1 = t1.map((p) => ({ x: p.x, y: p.y + dy }));
    t1.concat(b1).forEach((p) => expandBounds(bounds, p.x, p.y, 8));
    els.push(
      `<polygon points="${t1.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ')}" fill="${shaded ? th.shade : 'none'}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      `<line x1="${fmt(t1[1].x)}" y1="${fmt(t1[1].y)}" x2="${fmt(b1[1].x)}" y2="${fmt(b1[1].y)}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<line x1="${fmt(t1[2].x)}" y1="${fmt(t1[2].y)}" x2="${fmt(b1[2].x)}" y2="${fmt(b1[2].y)}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<line x1="${fmt(b1[1].x)}" y1="${fmt(b1[1].y)}" x2="${fmt(b1[2].x)}" y2="${fmt(b1[2].y)}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<line x1="${fmt(t1[0].x)}" y1="${fmt(t1[0].y)}" x2="${fmt(b1[0].x)}" y2="${fmt(b1[0].y)}" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<line x1="${fmt(b1[1].x)}" y1="${fmt(b1[1].y)}" x2="${fmt(b1[0].x)}" y2="${fmt(b1[0].y)}" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`,
      `<line x1="${fmt(b1[2].x)}" y1="${fmt(b1[2].y)}" x2="${fmt(b1[0].x)}" y2="${fmt(b1[0].y)}" stroke="${th.outline}" stroke-width="1.5" stroke-dasharray="4,4" />`
    );
  }

  return wrapSvg(els, bounds, spec);
}

/**
 * 도구 이름에 따라 동적으로 실행하는 통합 디스패처
 */
// 그림은 크게, 글자는 작게: 도형을 1.35배로 키우고 글자 크기는 0.8배로 줄인다
const TEXT_K = 0.8;
function enlargeFigure(svg) {
  const k = 1.35, lk = 0.85;
  const n = (v) => String(Math.round(v * 100) / 100);
  return svg
    .replace(/(<svg [^>]*?width=")([0-9.]+)(" height=")([0-9.]+)"/, (m, a, w, b, h) => a + n(w * k) + b + n(h * k) + '"')
    .replace(/font-size="([0-9.]+)"/g, (m, v) => `font-size="${n(v * TEXT_K)}"`)
    .replace(/stroke-width="([0-9.]+)"/g, (m, v) => `stroke-width="${n(v * lk)}"`);
}

function renderFigure(toolName, data) {
  __HAS_DOT = JSON.stringify(arguments[1] || '').includes('"mark":"dot"');
  __LABEL_BOXES = [];
  const map = {
    drawTriangle,
    drawPolygon,
    drawIntersectingLines,
    drawCompositePolygons,
    drawCircleFigure,
    drawSector,
    drawSolid3D,
    drawGeometryScene
  };
  if (!map[toolName]) {
    throw new Error(`존재하지 않는 그림 도구입니다: "${toolName}"`);
  }
  return enlargeFigure(map[toolName](data));
}

module.exports = {
  drawTriangle,
  drawPolygon,
  drawIntersectingLines,
  drawCompositePolygons,
  drawCircleFigure,
  drawSector,
  drawSolid3D,
  drawGeometryScene,
  renderFigure
};


// ===== NEW_TOOLS ===== a_h_coord20.js
;(function(){const box={exports:{}};(function(module,exports){
/**
 * 중학교 수학 좌표평면·함수·다중패널 흑백 SVG 생성기 (K20A)
 *
 * [도구] drawCoordPlaneK20A(input)
 * - 단일 좌표평면, 3열 5지선다 다중 패널(panels), 또는 상단 대표 그래프 + 하단 3열 다중 패널(main + panels)을 그린다.
 * - 세로 분수((분자)/(분모) 또는 a/b), 위첨자(²), 직각 표시, 같은 길이 빗금(tickMarks), 점선 수선, 다각형 음영을 지원한다.
 * - 식 이름표는 해당 직선/곡선의 끝점에 자동 부착하며, 모든 글자는 사각형-선분 교차 검사를 통해 겹침이 없는 후보 위치에 배치한다.
 *
 * input JSON 형식:
 * {
 *   xRange: [number, number],          // x축 범위 [xmin, xmax] (단일 패널일 때 필수)
 *   yRange: [number, number],          // y축 범위 [ymin, ymax] (단일 패널일 때 필수)
 *   width?: number,                    // SVG 너비 (기본 380, 다중 패널은 420 고정)
 *   height?: number,                   // SVG 높이 (기본 340)
 *   grid?: { xStep?: number, yStep?: number }, // 모눈 간격
 *   axes?: {
 *     xLabel?: string,                 // x축 이름 (기본 "x", 한글 가능)
 *     yLabel?: string,                 // y축 이름 (기본 "y", 한글 가능)
 *     showOrigin?: boolean,            // 원점 O 표시 여부 (기본 true)
 *     originLabel?: string             // 원점 글자 (기본 "O")
 *   },
 *   ticks?: {
 *     x?: (number | { val: number, label: string })[],
 *     y?: (number | { val: number, label: string })[]
 *   },
 *   polygons?: [{ points: [number, number][], fill?: string, stroke?: boolean }],
 *   lines?: [{ m?: number, b?: number, xVert?: number, label?: string, strokeWidth?: number, dash?: boolean }],
 *   quadratics?: [{ a: number, h: number, k: number, label?: string, strokeWidth?: number, dash?: boolean }],
 *   hyperbolas?: [{ k: number, positiveOnly?: boolean, label?: string, strokeWidth?: number, dash?: boolean }],
 *   polylines?: [{ points: [number, number][], strokeWidth?: number, dash?: boolean }],
 *   segments?: [{ x1: number, y1: number, x2: number, y2: number, strokeWidth?: number, dash?: boolean, label?: string }],
 *   dropLines?: [{ x: number, y: number, toX?: boolean, toY?: boolean }],
 *   rightAngles?: [{ vertex: [number, number], p1: [number, number], p2: [number, number], size?: number }],
 *   tickMarks?: [{ x1: number, y1: number, x2: number, y2: number, count?: number }],
 *   points?: [{ x: number, y: number, r?: number, dot?: boolean, label?: string, dx?: number, dy?: number }],
 *   labels?: [{ x: number, y: number, text: string, italic?: boolean, dx?: number, dy?: number }],
 *   main?: PanelObject,                // 상단 대표 그래프 (No.8 유형)
 *   panels?: [PanelObject, ...]        // 3열 격자 보기 그래프 배열 (①~⑤)
 * }
 *
 * 입력 예시 (drawCoordPlaneK20A):
 * {
 *   "xRange": [-3, 5],
 *   "yRange": [-2, 10],
 *   "axes": { "xLabel": "x", "yLabel": "y", "showOrigin": true },
 *   "polygons": [{ "points": [[1.5, 0.75], [3, 0.75], [3, 3], [1.5, 3]], "fill": "#e5e5e5", "stroke": true }],
 *   "quadratics": [{ "a": 0.333333, "h": 0, "k": 0, "label": "y=(1)/(3)x²" }],
 *   "segments": [
 *     { "x1": 0, "y1": 0.75, "x2": 1.5, "y2": 0.75, "dash": true },
 *     { "x1": 1.5, "y1": 0, "x2": 1.5, "y2": 0.75, "dash": true }
 *   ],
 *   "tickMarks": [
 *     { "x1": 0, "y1": 0.75, "x2": 1.5, "y2": 0.75, "count": 2 },
 *     { "x1": 1.5, "y1": 0, "x2": 1.5, "y2": 0.75, "count": 2 },
 *     { "x1": 1.5, "y1": 0.75, "x2": 3, "y2": 0.75, "count": 2 }
 *   ],
 *   "points": [
 *     { "x": 1.5, "y": 3, "dot": false, "label": "A" },
 *     { "x": 1.5, "y": 0.75, "dot": false, "label": "B" },
 *     { "x": 0, "y": 0.75, "dot": false, "label": "C" },
 *     { "x": 1.5, "y": 0, "dot": false, "label": "D" },
 *     { "x": 3, "y": 0.75, "dot": false, "label": "E" },
 *     { "x": 3, "y": 3, "dot": false, "label": "F" }
 *   ]
 * }
 */

function escXmlK20A(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isPureMathTokenK20A(s) {
  return /^[A-Za-z]$/.test(s);
}

function parseMathTokensK20A(str) {
  const s = String(str).trim();
  const tokens = [];
  let i = 0;
  while (i < s.length) {
    if (s[i] === "(") {
      let depth = 0;
      let j = i;
      while (j < s.length) {
        if (s[j] === "(") depth++;
        else if (s[j] === ")") {
          depth--;
          if (depth === 0) break;
        }
        j++;
      }
      if (j < s.length && s[j + 1] === "/" && s[j + 2] === "(") {
        let depth2 = 0;
        let k = j + 2;
        while (k < s.length) {
          if (s[k] === "(") depth2++;
          else if (s[k] === ")") {
            depth2--;
            if (depth2 === 0) break;
          }
          k++;
        }
        if (k < s.length) {
          const num = s.slice(i + 1, j);
          const den = s.slice(j + 3, k);
          tokens.push({ type: "frac", num, den });
          i = k + 1;
          continue;
        }
      }
    }
    const rest = s.slice(i);
    const mSimple = rest.match(/^([0-9A-Za-z]+)\/([0-9A-Za-z]+)/);
    if (mSimple && !rest.startsWith("m/")) {
      tokens.push({ type: "frac", num: mSimple[1], den: mSimple[2] });
      i += mSimple[0].length;
      continue;
    }
    tokens.push({ type: "char", ch: s[i] });
    i++;
  }
  const merged = [];
  for (const t of tokens) {
    if (t.type === "char" && merged.length > 0 && merged[merged.length - 1].type === "text") {
      merged[merged.length - 1].text += t.ch;
    } else if (t.type === "char") {
      merged.push({ type: "text", text: t.ch });
    } else {
      merged.push(t);
    }
  }
  return merged;
}

function measureMathLabelK20A(str, fontSize) {
  const tokens = parseMathTokensK20A(str);
  let w = 0;
  let hasFrac = false;
  for (const t of tokens) {
    if (t.type === "text") {
      for (const ch of t.text) {
        if (/[가-힣]/.test(ch)) w += fontSize * 0.95;
        else if (ch === "²" || ch === "³") w += fontSize * 0.45;
        else if (ch === "-" || ch === "+" || ch === "=") w += fontSize * 0.62;
        else w += fontSize * 0.58;
      }
    } else if (t.type === "frac") {
      hasFrac = true;
      const nw = t.num.length * fontSize * 0.58;
      const dw = t.den.length * fontSize * 0.58;
      w += Math.max(nw, dw) + 8;
    }
  }
  const h = hasFrac ? fontSize * 2.35 : fontSize * 1.25;
  return { w: Math.max(w, fontSize * 0.65), h, hasFrac, tokens };
}

function formatTextSpansK20A(text, defaultItalic, fontSize) {
  let out = "";
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "²" || ch === "³") {
      const sup = ch === "²" ? "2" : "3";
      out += `<tspan dy="${(-fontSize * 0.38).toFixed(1)}" font-size="${Math.round(fontSize * 0.76)}" font-style="normal">${sup}</tspan><tspan dy="${(fontSize * 0.38).toFixed(1)}"></tspan>`;
    } else if (/[A-Za-z]/.test(ch)) {
      const st = defaultItalic !== false ? "italic" : "normal";
      out += `<tspan font-style="${st}" font-family="Times New Roman, serif">${escXmlK20A(ch)}</tspan>`;
    } else if (ch === "-") {
      out += `<tspan font-style="normal">−</tspan>`;
    } else {
      out += `<tspan font-style="normal">${escXmlK20A(ch)}</tspan>`;
    }
  }
  return out;
}

function renderMathLabelK20A(cx, cy, str, opts) {
  const fontSize = (opts && opts.fontSize) || 13.5;
  const defaultItalic = opts && opts.italic !== undefined ? opts.italic : true;
  const info = measureMathLabelK20A(str, fontSize);
  if (!info.hasFrac) {
    const isKorean = /[가-힣]/.test(str);
    const ff = isKorean ? "sans-serif" : "Times New Roman, serif";
    return `<text x="${cx.toFixed(2)}" y="${(cy + fontSize * 0.35).toFixed(2)}" text-anchor="middle" font-size="${fontSize}" font-family="${ff}" fill="#000">${formatTextSpansK20A(str, defaultItalic && !isKorean, fontSize)}</text>`;
  }
  let curX = cx - info.w / 2;
  let svg = "";
  for (const t of info.tokens) {
    if (t.type === "text") {
      let tw = 0;
      for (const ch of t.text) {
        if (/[가-힣]/.test(ch)) tw += fontSize * 0.95;
        else if (ch === "²" || ch === "³") tw += fontSize * 0.45;
        else tw += fontSize * 0.6;
      }
      const tx = curX + tw / 2;
      svg += `<text x="${tx.toFixed(2)}" y="${(cy + fontSize * 0.35).toFixed(2)}" text-anchor="middle" font-size="${fontSize}" font-family="Times New Roman, serif" fill="#000">${formatTextSpansK20A(t.text, defaultItalic, fontSize)}</text>`;
      curX += tw;
    } else if (t.type === "frac") {
      const fSize = Math.max(11, Math.round(fontSize * 0.88));
      const nw = t.num.length * fSize * 0.6;
      const dw = t.den.length * fSize * 0.6;
      const fw = Math.max(nw, dw) + 6;
      const fx = curX + fw / 2;
      const barY = cy;
      svg += `<text x="${fx.toFixed(2)}" y="${(barY - 4).toFixed(2)}" text-anchor="middle" font-size="${fSize}" font-family="Times New Roman, serif" fill="#000">${formatTextSpansK20A(t.num, defaultItalic, fSize)}</text>`;
      svg += `<line x1="${(fx - fw / 2 + 1).toFixed(2)}" y1="${barY.toFixed(2)}" x2="${(fx + fw / 2 - 1).toFixed(2)}" y2="${barY.toFixed(2)}" stroke="#000" stroke-width="1.1"/>`;
      svg += `<text x="${fx.toFixed(2)}" y="${(barY + fSize + 1).toFixed(2)}" text-anchor="middle" font-size="${fSize}" font-family="Times New Roman, serif" fill="#000">${formatTextSpansK20A(t.den, defaultItalic, fSize)}</text>`;
      curX += fw;
    }
  }
  return `<g>${svg}</g>`;
}

function distPointToSegK20A(px, py, x1, y1, x2, y2) {
  const vx = x2 - x1;
  const vy = y2 - y1;
  const l2 = vx * vx + vy * vy;
  if (l2 < 1e-9) return Math.hypot(px - x1, py - y1);
  let t = ((px - x1) * vx + (py - y1) * vy) / l2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * vx), py - (y1 + t * vy));
}

function ccwK20A(ax, ay, bx, by, cx, cy) {
  return (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
}

function segsIntersectK20A(x1, y1, x2, y2, x3, y3, x4, y4) {
  const d1 = ccwK20A(x1, y1, x2, y2, x3, y3);
  const d2 = ccwK20A(x1, y1, x2, y2, x4, y4);
  const d3 = ccwK20A(x3, y3, x4, y4, x1, y1);
  const d4 = ccwK20A(x3, y3, x4, y4, x2, y2);
  if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) {
    return true;
  }
  return false;
}

function rectIntersectsSegK20A(rx, ry, rw, rh, x1, y1, x2, y2, pad) {
  const p = pad || 2;
  const left = rx - rw / 2 - p;
  const right = rx + rw / 2 + p;
  const top = ry - rh / 2 - p;
  const bottom = ry + rh / 2 + p;
  if (x1 >= left && x1 <= right && y1 >= top && y1 <= bottom) return true;
  if (x2 >= left && x2 <= right && y2 >= top && y2 <= bottom) return true;
  if (segsIntersectK20A(left, top, right, top, x1, y1, x2, y2)) return true;
  if (segsIntersectK20A(right, top, right, bottom, x1, y1, x2, y2)) return true;
  if (segsIntersectK20A(right, bottom, left, bottom, x1, y1, x2, y2)) return true;
  if (segsIntersectK20A(left, bottom, left, top, x1, y1, x2, y2)) return true;
  return false;
}

function rectsOverlapK20A(a, b, pad) {
  const p = pad !== undefined ? pad : 2;
  return !(
    a.cx + a.w / 2 + p < b.cx - b.w / 2 ||
    a.cx - a.w / 2 - p > b.cx + b.w / 2 ||
    a.cy + a.h / 2 + p < b.cy - b.h / 2 ||
    a.cy - a.h / 2 - p > b.cy + b.h / 2
  );
}

function chooseLabelPosK20A(anchorX, anchorY, w, h, obstacles, placedRects, candidates, prefDx, prefDy) {
  const list = [];
  if (prefDx !== undefined || prefDy !== undefined) {
    list.push([prefDx || 0, prefDy || 0]);
  }
  for (const c of candidates) list.push(c);

  let bestPos = [anchorX + list[0][0], anchorY + list[0][1]];
  let bestScore = Infinity;

  for (let idx = 0; idx < list.length; idx++) {
    const [dx, dy] = list[idx];
    const cx = anchorX + dx;
    const cy = anchorY + dy;
    const box = { cx, cy, w, h };
    let penalty = idx * 1.5;

    for (const seg of obstacles.segments) {
      if (rectIntersectsSegK20A(cx, cy, w, h, seg.x1, seg.y1, seg.x2, seg.y2, 2.5)) {
        penalty += 500;
      } else {
        const d = distPointToSegK20A(cx, cy, seg.x1, seg.y1, seg.x2, seg.y2);
        const minClear = Math.hypot(w, h) * 0.45 + 3;
        if (d < minClear) penalty += (minClear - d) * 12;
      }
    }
    for (const pt of obstacles.points) {
      const d = Math.hypot(cx - pt.x, cy - pt.y);
      const minD = Math.max(w, h) * 0.45 + 4;
      if (d < minD) penalty += 250;
    }
    for (const r of placedRects) {
      if (rectsOverlapK20A(box, r, 3)) {
        penalty += 900;
      }
    }
    if (penalty < bestScore) {
      bestScore = penalty;
      bestPos = [cx, cy];
      if (penalty < 2) break;
    }
  }
  placedRects.push({ cx: bestPos[0], cy: bestPos[1], w, h });
  return bestPos;
}

function clipLineK20A(m, b, xMin, xMax, yMin, yMax) {
  const pts = [];
  const yAtMin = m * xMin + b;
  if (yAtMin >= yMin - 1e-6 && yAtMin <= yMax + 1e-6) pts.push([xMin, yAtMin]);
  const yAtMax = m * xMax + b;
  if (yAtMax >= yMin - 1e-6 && yAtMax <= yMax + 1e-6) pts.push([xMax, yAtMax]);
  if (Math.abs(m) > 1e-9) {
    const xAtMin = (yMin - b) / m;
    if (xAtMin > xMin + 1e-6 && xAtMin < xMax - 1e-6) pts.push([xAtMin, yMin]);
    const xAtMax = (yMax - b) / m;
    if (xAtMax > xMin + 1e-6 && xAtMax < xMax - 1e-6) pts.push([xAtMax, yMax]);
  }
  if (pts.length < 2) return null;
  pts.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  const p1 = pts[0];
  const p2 = pts[pts.length - 1];
  if (Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) < 1e-6) return null;
  return [p1, p2];
}

function renderPanelK20A(panel, offsetX, offsetY, pWidth, pHeight, fontSize) {
  if (!panel || !Array.isArray(panel.xRange) || !Array.isArray(panel.yRange)) {
    throw new Error("drawCoordPlaneK20A: xRange and yRange are required.");
  }
  const [xMin, xMax] = panel.xRange;
  const [yMin, yMax] = panel.yRange;
  if (!(xMin < xMax && yMin < yMax)) {
    throw new Error("drawCoordPlaneK20A: invalid xRange or yRange.");
  }

  const padL = panel.padL !== undefined ? panel.padL : 26;
  const padR = panel.padR !== undefined ? panel.padR : 32;
  const padT = panel.padT !== undefined ? panel.padT : 24;
  const padB = panel.padB !== undefined ? panel.padB : 26;

  const plotX = offsetX + padL;
  const plotY = offsetY + padT;
  const plotW = pWidth - padL - padR;
  const plotH = pHeight - padT - padB;

  const toX = (x) => plotX + ((x - xMin) / (xMax - xMin)) * plotW;
  const toY = (y) => plotY + plotH - ((y - yMin) / (yMax - yMin)) * plotH;

  let svg = "";
  const obstacles = { segments: [], points: [] };
  const placedRects = [];
  const bbox = {
    minX: plotX - 10,
    minY: plotY - 10,
    maxX: plotX + plotW + 10,
    maxY: plotY + plotH + 10
  };
  const expandBox = (x, y, r = 0) => {
    if (x - r < bbox.minX) bbox.minX = x - r;
    if (x + r > bbox.maxX) bbox.maxX = x + r;
    if (y - r < bbox.minY) bbox.minY = y - r;
    if (y + r > bbox.maxY) bbox.maxY = y + r;
  };

  if (panel.title) {
    const tx = offsetX + 10;
    const ty = offsetY + 14;
    svg += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" font-size="${Math.max(13.5, fontSize)}" font-family="sans-serif" fill="#000">${escXmlK20A(panel.title)}</text>`;
    placedRects.push({ cx: tx + 8, cy: ty - 5, w: 20, h: 18 });
    expandBox(tx, ty, 12);
  }

  // 1. 다각형 색칠
  if (Array.isArray(panel.polygons)) {
    for (const poly of panel.polygons) {
      if (!Array.isArray(poly.points) || poly.points.length < 3) continue;
      const ptsStr = poly.points.map(([x, y]) => `${toX(x).toFixed(2)},${toY(y).toFixed(2)}`).join(" ");
      const fill = poly.fill || "#e2e2e2";
      const stroke = poly.stroke ? `stroke="#000" stroke-width="1.3"` : `stroke="none"`;
      svg += `<polygon points="${ptsStr}" fill="${fill}" ${stroke}/>`;
      if (poly.stroke) {
        for (let i = 0; i < poly.points.length; i++) {
          const a = poly.points[i];
          const b = poly.points[(i + 1) % poly.points.length];
          obstacles.segments.push({ x1: toX(a[0]), y1: toY(a[1]), x2: toX(b[0]), y2: toY(b[1]) });
        }
      }
    }
  }

  // 2. 모눈 (grid)
  if (panel.grid) {
    const xs = panel.grid.xStep || 1;
    const ys = panel.grid.yStep || 1;
    for (let x = Math.ceil(xMin / xs) * xs; x <= xMax + 1e-9; x += xs) {
      const sx = toX(x);
      svg += `<line x1="${sx.toFixed(2)}" y1="${toY(yMin).toFixed(2)}" x2="${sx.toFixed(2)}" y2="${toY(yMax).toFixed(2)}" stroke="#d4d4d4" stroke-width="0.7"/>`;
    }
    for (let y = Math.ceil(yMin / ys) * ys; y <= yMax + 1e-9; y += ys) {
      const sy = toY(y);
      svg += `<line x1="${toX(xMin).toFixed(2)}" y1="${sy.toFixed(2)}" x2="${toX(xMax).toFixed(2)}" y2="${sy.toFixed(2)}" stroke="#d4d4d4" stroke-width="0.7"/>`;
    }
  }

  // 3. 좌표축과 화살표
  const axes = panel.axes || {};
  const ox = toX(0);
  const oy = toY(0);
  const xAxisY = Math.max(plotY, Math.min(plotY + plotH, oy));
  const yAxisX = Math.max(plotX, Math.min(plotX + plotW, ox));

  const xStart = plotX;
  const xEnd = plotX + plotW;
  const yStart = plotY + plotH;
  const yEnd = plotY;

  svg += `<line x1="${xStart.toFixed(2)}" y1="${xAxisY.toFixed(2)}" x2="${xEnd.toFixed(2)}" y2="${xAxisY.toFixed(2)}" stroke="#000" stroke-width="1.2"/>`;
  svg += `<polygon points="${(xEnd + 6).toFixed(2)},${xAxisY.toFixed(2)} ${(xEnd - 2).toFixed(2)},${(xAxisY - 3.2).toFixed(2)} ${(xEnd - 2).toFixed(2)},${(xAxisY + 3.2).toFixed(2)}" fill="#000"/>`;
  obstacles.segments.push({ x1: xStart, y1: xAxisY, x2: xEnd + 6, y2: xAxisY });

  svg += `<line x1="${yAxisX.toFixed(2)}" y1="${yStart.toFixed(2)}" x2="${yAxisX.toFixed(2)}" y2="${yEnd.toFixed(2)}" stroke="#000" stroke-width="1.2"/>`;
  svg += `<polygon points="${yAxisX.toFixed(2)},${(yEnd - 6).toFixed(2)} ${(yAxisX - 3.2).toFixed(2)},${(yEnd + 2).toFixed(2)} ${(yAxisX + 3.2).toFixed(2)},${(yEnd + 2).toFixed(2)}" fill="#000"/>`;
  obstacles.segments.push({ x1: yAxisX, y1: yStart, x2: yAxisX, y2: yEnd - 6 });

  // 4. 점선 수선 (dropLines)
  if (Array.isArray(panel.dropLines)) {
    for (const dl of panel.dropLines) {
      const px = toX(dl.x);
      const py = toY(dl.y);
      if (dl.toX !== false) {
        svg += `<line x1="${px.toFixed(2)}" y1="${py.toFixed(2)}" x2="${px.toFixed(2)}" y2="${xAxisY.toFixed(2)}" stroke="#000" stroke-width="1.1" stroke-dasharray="3.5,3"/>`;
        obstacles.segments.push({ x1: px, y1: py, x2: px, y2: xAxisY });
      }
      if (dl.toY !== false) {
        svg += `<line x1="${px.toFixed(2)}" y1="${py.toFixed(2)}" x2="${yAxisX.toFixed(2)}" y2="${py.toFixed(2)}" stroke="#000" stroke-width="1.1" stroke-dasharray="3.5,3"/>`;
        obstacles.segments.push({ x1: px, y1: py, x2: yAxisX, y2: py });
      }
    }
  }

  // 5. 직각 표시 (rightAngles)
  if (Array.isArray(panel.rightAngles)) {
    for (const ra of panel.rightAngles) {
      const vx = toX(ra.vertex[0]);
      const vy = toY(ra.vertex[1]);
      const p1x = toX(ra.p1[0]);
      const p1y = toY(ra.p1[1]);
      const p2x = toX(ra.p2[0]);
      const p2y = toY(ra.p2[1]);
      const sz = ra.size || 7.5;
      const d1 = Math.hypot(p1x - vx, p1y - vy) || 1;
      const d2 = Math.hypot(p2x - vx, p2y - vy) || 1;
      const u1x = ((p1x - vx) / d1) * sz;
      const u1y = ((p1y - vy) / d1) * sz;
      const u2x = ((p2x - vx) / d2) * sz;
      const u2y = ((p2y - vy) / d2) * sz;
      const q1x = vx + u1x;
      const q1y = vy + u1y;
      const q2x = vx + u1x + u2x;
      const q2y = vy + u1y + u2y;
      const q3x = vx + u2x;
      const q3y = vy + u2y;
      svg += `<polyline points="${q1x.toFixed(2)},${q1y.toFixed(2)} ${q2x.toFixed(2)},${q2y.toFixed(2)} ${q3x.toFixed(2)},${q3y.toFixed(2)}" fill="none" stroke="#000" stroke-width="1"/>`;
      obstacles.segments.push({ x1: q1x, y1: q1y, x2: q2x, y2: q2y });
      obstacles.segments.push({ x1: q2x, y1: q2y, x2: q3x, y2: q3y });
    }
  }

  const curveLabelsToPlace = [];

  // 6. 직선 (lines)
  if (Array.isArray(panel.lines)) {
    for (const ln of panel.lines) {
      const sw = ln.strokeWidth || 1.6;
      const dash = ln.dash ? ` stroke-dasharray="4,3"` : "";
      if (ln.xVert !== undefined) {
        const sx = toX(ln.xVert);
        const sy1 = toY(yMin);
        const sy2 = toY(yMax);
        svg += `<line x1="${sx.toFixed(2)}" y1="${sy1.toFixed(2)}" x2="${sx.toFixed(2)}" y2="${sy2.toFixed(2)}" stroke="#000" stroke-width="${sw}"${dash}/>`;
        obstacles.segments.push({ x1: sx, y1: sy1, x2: sx, y2: sy2 });
        if (ln.label) {
          curveLabelsToPlace.push({
            text: ln.label,
            anchors: [
              [sx, sy2],
              [sx, sy1]
            ],
            dx: ln.labelDx,
            dy: ln.labelDy
          });
        }
      } else {
        const m = ln.m !== undefined ? ln.m : 0;
        const b = ln.b !== undefined ? ln.b : 0;
        const clipped = clipLineK20A(m, b, xMin, xMax, yMin, yMax);
        if (clipped) {
          const [p1, p2] = clipped;
          const sx1 = toX(p1[0]);
          const sy1 = toY(p1[1]);
          const sx2 = toX(p2[0]);
          const sy2 = toY(p2[1]);
          svg += `<line x1="${sx1.toFixed(2)}" y1="${sy1.toFixed(2)}" x2="${sx2.toFixed(2)}" y2="${sy2.toFixed(2)}" stroke="#000" stroke-width="${sw}"${dash}/>`;
          obstacles.segments.push({ x1: sx1, y1: sy1, x2: sx2, y2: sy2 });
          if (ln.label) {
            const preferFirst = ln.labelEnd === "start";
            const a1 = preferFirst ? [sx1, sy1] : [sx2, sy2];
            const a2 = preferFirst ? [sx2, sy2] : [sx1, sy1];
            curveLabelsToPlace.push({
              text: ln.label,
              anchors: [a1, a2],
              dx: ln.labelDx,
              dy: ln.labelDy
            });
          }
        }
      }
    }
  }

  // 7. 이차함수 (quadratics)
  if (Array.isArray(panel.quadratics)) {
    for (const q of panel.quadratics) {
      const a = q.a;
      const h = q.h || 0;
      const k = q.k || 0;
      const sw = q.strokeWidth || 1.6;
      const dash = q.dash ? ` stroke-dasharray="4,3"` : "";
      const steps = 120;
      let current = [];
      const segmentsList = [];
      for (let i = 0; i <= steps; i++) {
        const x = xMin + ((xMax - xMin) * i) / steps;
        const y = a * (x - h) * (x - h) + k;
        if (y >= yMin - 1e-5 && y <= yMax + 1e-5) {
          current.push([toX(x), toY(y)]);
        } else if (current.length > 0) {
          if (current.length >= 2) segmentsList.push(current);
          current = [];
        }
      }
      if (current.length >= 2) segmentsList.push(current);
      for (const pts of segmentsList) {
        const d = pts.map((p, idx) => `${idx === 0 ? "M" : "L"}${p[0].toFixed(2)},${p[1].toFixed(2)}`).join(" ");
        svg += `<path d="${d}" fill="none" stroke="#000" stroke-width="${sw}"${dash}/>`;
        for (let i = 0; i < pts.length - 1; i += 2) {
          const pA = pts[i];
          const pB = pts[Math.min(pts.length - 1, i + 2)];
          obstacles.segments.push({ x1: pA[0], y1: pA[1], x2: pB[0], y2: pB[1] });
        }
      }
      if (q.label && segmentsList.length > 0) {
        const seg = segmentsList[0];
        const pStart = seg[0];
        const pEnd = seg[seg.length - 1];
        const preferLeft = q.labelSide === "left";
        curveLabelsToPlace.push({
          text: q.label,
          anchors: preferLeft ? [pStart, pEnd] : [pEnd, pStart],
          dx: q.labelDx,
          dy: q.labelDy
        });
      }
    }
  }

  // 8. 반비례 곡선 (hyperbolas)
  if (Array.isArray(panel.hyperbolas)) {
    for (const hyp of panel.hyperbolas) {
      const k = hyp.k;
      const sw = hyp.strokeWidth || 1.6;
      const dash = hyp.dash ? ` stroke-dasharray="4,3"` : "";
      const branches = hyp.positiveOnly ? [[1e-4, xMax]] : [[xMin, -1e-4], [1e-4, xMax]];
      const branchEnds = [];
      for (const [bMin, bMax] of branches) {
        if (bMax <= bMin) continue;
        const steps = 100;
        let current = [];
        for (let i = 0; i <= steps; i++) {
          const x = bMin + ((bMax - bMin) * i) / steps;
          if (Math.abs(x) < 1e-4) continue;
          const y = k / x;
          if (y >= yMin && y <= yMax) {
            current.push([toX(x), toY(y)]);
          } else if (current.length > 0) {
            if (current.length >= 2) {
              const d = current.map((p, idx) => `${idx === 0 ? "M" : "L"}${p[0].toFixed(2)},${p[1].toFixed(2)}`).join(" ");
              svg += `<path d="${d}" fill="none" stroke="#000" stroke-width="${sw}"${dash}/>`;
              for (let j = 0; j < current.length - 1; j += 2) {
                const pA = current[j];
                const pB = current[Math.min(current.length - 1, j + 2)];
                obstacles.segments.push({ x1: pA[0], y1: pA[1], x2: pB[0], y2: pB[1] });
              }
              branchEnds.push(current[current.length - 1], current[0]);
            }
            current = [];
          }
        }
        if (current.length >= 2) {
          const d = current.map((p, idx) => `${idx === 0 ? "M" : "L"}${p[0].toFixed(2)},${p[1].toFixed(2)}`).join(" ");
          svg += `<path d="${d}" fill="none" stroke="#000" stroke-width="${sw}"${dash}/>`;
          for (let j = 0; j < current.length - 1; j += 2) {
            const pA = current[j];
            const pB = current[Math.min(current.length - 1, j + 2)];
            obstacles.segments.push({ x1: pA[0], y1: pA[1], x2: pB[0], y2: pB[1] });
          }
          branchEnds.push(current[current.length - 1], current[0]);
        }
      }
      if (hyp.label && branchEnds.length > 0) {
        curveLabelsToPlace.push({
          text: hyp.label,
          anchors: branchEnds,
          dx: hyp.labelDx,
          dy: hyp.labelDy
        });
      }
    }
  }

  // 9. 꺾은선 (polylines)
  if (Array.isArray(panel.polylines)) {
    for (const pl of panel.polylines) {
      if (!Array.isArray(pl.points) || pl.points.length < 2) continue;
      const sw = pl.strokeWidth || 1.8;
      const dash = pl.dash ? ` stroke-dasharray="4,3"` : "";
      const pts = pl.points.map(([x, y]) => [toX(x), toY(y)]);
      const ptsStr = pts.map((p) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`).join(" ");
      svg += `<polyline points="${ptsStr}" fill="none" stroke="#000" stroke-width="${sw}"${dash}/>`;
      for (let i = 0; i < pts.length - 1; i++) {
        obstacles.segments.push({ x1: pts[i][0], y1: pts[i][1], x2: pts[i + 1][0], y2: pts[i + 1][1] });
      }
    }
  }

  // 10. 선분 (segments)
  if (Array.isArray(panel.segments)) {
    for (const seg of panel.segments) {
      const sx1 = toX(seg.x1);
      const sy1 = toY(seg.y1);
      const sx2 = toX(seg.x2);
      const sy2 = toY(seg.y2);
      const sw = seg.strokeWidth || 1.3;
      const dash = seg.dash ? ` stroke-dasharray="3.5,3"` : "";
      svg += `<line x1="${sx1.toFixed(2)}" y1="${sy1.toFixed(2)}" x2="${sx2.toFixed(2)}" y2="${sy2.toFixed(2)}" stroke="#000" stroke-width="${sw}"${dash}/>`;
      obstacles.segments.push({ x1: sx1, y1: sy1, x2: sx2, y2: sy2 });
      if (seg.label) {
        curveLabelsToPlace.push({
          text: seg.label,
          anchors: [[sx2, sy2], [sx1, sy1]],
          dx: seg.labelDx,
          dy: seg.labelDy
        });
      }
    }
  }

  // 11. 같은 길이 빗금 (tickMarks)
  if (Array.isArray(panel.tickMarks)) {
    for (const tm of panel.tickMarks) {
      const sx1 = toX(tm.x1);
      const sy1 = toY(tm.y1);
      const sx2 = toX(tm.x2);
      const sy2 = toY(tm.y2);
      const mx = (sx1 + sx2) / 2;
      const my = (sy1 + sy2) / 2;
      const dx = sx2 - sx1;
      const dy = sy2 - sy1;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len;
      const uy = dy / len;
      const nx = -uy;
      const ny = ux;
      const count = tm.count || 2;
      const gap = 3.2;
      const halfTick = 4.2;
      for (let i = 0; i < count; i++) {
        const offset = (i - (count - 1) / 2) * gap;
        const cx = mx + ux * offset;
        const cy = my + uy * offset;
        const tx1 = cx - nx * halfTick;
        const ty1 = cy - ny * halfTick;
        const tx2 = cx + nx * halfTick;
        const ty2 = cy + ny * halfTick;
        svg += `<line x1="${tx1.toFixed(2)}" y1="${ty1.toFixed(2)}" x2="${tx2.toFixed(2)}" y2="${ty2.toFixed(2)}" stroke="#000" stroke-width="1.1"/>`;
        obstacles.segments.push({ x1: tx1, y1: ty1, x2: tx2, y2: ty2 });
      }
    }
  }

  // 12. 점 (points)
  if (Array.isArray(panel.points)) {
    for (const pt of panel.points) {
      const px = toX(pt.x);
      const py = toY(pt.y);
      obstacles.points.push({ x: px, y: py });
      if (pt.dot !== false) {
        const r = pt.r || 2.8;
        svg += `<circle cx="${px.toFixed(2)}" cy="${py.toFixed(2)}" r="${r}" fill="#000"/>`;
      }
    }
  }

  // 13. 축 이름 배치
  const xLabel = axes.xLabel !== undefined ? axes.xLabel : "x";
  const yLabel = axes.yLabel !== undefined ? axes.yLabel : "y";
  if (xLabel) {
    const m = measureMathLabelK20A(xLabel, fontSize);
    const isKor = /[가-힣]/.test(xLabel);
    const cands = isKor
      ? [[10, 18], [0, 20], [-14, 20], [18, 14]]
      : [[2, 16], [10, 14], [-6, 16], [12, -10]];
    const [lx, ly] = chooseLabelPosK20A(xEnd + 2, xAxisY, m.w, m.h, obstacles, placedRects, cands);
    svg += renderMathLabelK20A(lx, ly, xLabel, { fontSize, italic: !isKor });
    expandBox(lx, ly, Math.max(m.w, m.h) / 2 + 4);
  }
  if (yLabel) {
    const m = measureMathLabelK20A(yLabel, fontSize);
    const isKor = /[가-힣]/.test(yLabel);
    const cands = isKor
      ? [[-18, -14], [0, -16], [-28, -10], [18, -14]]
      : [[-13, 0], [13, 0], [-14, 8], [14, 8]];
    const [lx, ly] = chooseLabelPosK20A(yAxisX, yEnd - 2, m.w, m.h, obstacles, placedRects, cands);
    svg += renderMathLabelK20A(lx, ly, yLabel, { fontSize, italic: !isKor });
    expandBox(lx, ly, Math.max(m.w, m.h) / 2 + 4);
  }

  // 14. 원점 O 배치
  if (axes.showOrigin !== false && xMin <= 0 && xMax >= 0 && yMin <= 0 && yMax >= 0) {
    const oText = axes.originLabel || "O";
    const m = measureMathLabelK20A(oText, fontSize);
    const cands = [
      [-11, 13],
      [11, 13],
      [-12, -11],
      [12, -11],
      [-15, 15],
      [15, 15]
    ];
    const [lx, ly] = chooseLabelPosK20A(yAxisX, xAxisY, m.w, m.h, obstacles, placedRects, cands);
    svg += renderMathLabelK20A(lx, ly, oText, { fontSize, italic: false });
    expandBox(lx, ly, 10);
  }

  // 15. 눈금 숫자 (ticks)
  if (panel.ticks) {
    if (Array.isArray(panel.ticks.x)) {
      for (const item of panel.ticks.x) {
        const val = typeof item === "object" ? item.val : item;
        const lbl = typeof item === "object" ? item.label : String(val);
        const tx = toX(val);
        if (!panel.grid) {
          svg += `<line x1="${tx.toFixed(2)}" y1="${(xAxisY - 3).toFixed(2)}" x2="${tx.toFixed(2)}" y2="${(xAxisY + 3).toFixed(2)}" stroke="#000" stroke-width="1"/>`;
        }
        const m = measureMathLabelK20A(lbl, fontSize - 0.5);
        const cands = [
          [0, 14],
          [0, -13],
          [8, 14],
          [-8, 14],
          [8, -13],
          [-8, -13]
        ];
        const [lx, ly] = chooseLabelPosK20A(tx, xAxisY, m.w, m.h, obstacles, placedRects, cands);
        svg += renderMathLabelK20A(lx, ly, lbl, { fontSize: fontSize - 0.5, italic: false });
        expandBox(lx, ly, Math.max(m.w, m.h) / 2 + 2);
      }
    }
    if (Array.isArray(panel.ticks.y)) {
      for (const item of panel.ticks.y) {
        const val = typeof item === "object" ? item.val : item;
        const lbl = typeof item === "object" ? item.label : String(val);
        const ty = toY(val);
        if (!panel.grid) {
          svg += `<line x1="${(yAxisX - 3).toFixed(2)}" y1="${ty.toFixed(2)}" x2="${(yAxisX + 3).toFixed(2)}" y2="${ty.toFixed(2)}" stroke="#000" stroke-width="1"/>`;
        }
        const m = measureMathLabelK20A(lbl, fontSize - 0.5);
        const cands = [
          [-m.w / 2 - 7, 0],
          [m.w / 2 + 7, 0],
          [-m.w / 2 - 7, -8],
          [-m.w / 2 - 7, 8],
          [m.w / 2 + 7, -8],
          [m.w / 2 + 7, 8]
        ];
        const [lx, ly] = chooseLabelPosK20A(yAxisX, ty, m.w, m.h, obstacles, placedRects, cands);
        svg += renderMathLabelK20A(lx, ly, lbl, { fontSize: fontSize - 0.5, italic: false });
        expandBox(lx, ly, Math.max(m.w, m.h) / 2 + 2);
      }
    }
  }

  // 16. 점 이름 배치
  if (Array.isArray(panel.points)) {
    for (const pt of panel.points) {
      if (!pt.label) continue;
      const px = toX(pt.x);
      const py = toY(pt.y);
      const m = measureMathLabelK20A(pt.label, fontSize);
      const cands = [
        [0, -13],
        [12, -10],
        [-12, -10],
        [12, 11],
        [-12, 11],
        [0, 14],
        [15, 0],
        [-15, 0],
        [16, -14],
        [-16, -14]
      ];
      const [lx, ly] = chooseLabelPosK20A(px, py, m.w, m.h, obstacles, placedRects, cands, pt.dx, pt.dy);
      svg += renderMathLabelK20A(lx, ly, pt.label, { fontSize, italic: true });
      expandBox(lx, ly, Math.max(m.w, m.h) / 2 + 3);
    }
  }

  // 17. 직선·곡선 식 이름표 자동 부착
  for (const cl of curveLabelsToPlace) {
    const m = measureMathLabelK20A(cl.text, fontSize);
    const hw = m.w / 2 + 6;
    const hh = m.h / 2 + 4;
    let bestAnchor = cl.anchors[0];
    let bestCand = [bestAnchor[0] + (cl.dx || 0), bestAnchor[1] + (cl.dy || 0)];
    let bestScore = Infinity;

    const offsets = [];
    if (cl.dx !== undefined || cl.dy !== undefined) {
      offsets.push([cl.dx || 0, cl.dy || 0]);
    }
    offsets.push(
      [hw, -6],
      [-hw, -6],
      [hw, 8],
      [-hw, 8],
      [0, -hh - 2],
      [0, hh + 2],
      [hw + 6, 0],
      [-hw - 6, 0],
      [hw + 4, -hh],
      [-hw - 4, -hh],
      [hw + 4, hh],
      [-hw - 4, hh]
    );

    for (let aIdx = 0; aIdx < cl.anchors.length; aIdx++) {
      const [ax, ay] = cl.anchors[aIdx];
      for (let oIdx = 0; oIdx < offsets.length; oIdx++) {
        const [ox, oy] = offsets[oIdx];
        const cx = ax + ox;
        const cy = ay + oy;
        const box = { cx, cy, w: m.w, h: m.h };
        let penalty = aIdx * 10 + oIdx * 1.5;

        for (const seg of obstacles.segments) {
          if (rectIntersectsSegK20A(cx, cy, m.w, m.h, seg.x1, seg.y1, seg.x2, seg.y2, 2)) {
            penalty += 600;
          }
        }
        for (const pt of obstacles.points) {
          if (Math.hypot(cx - pt.x, cy - pt.y) < Math.max(m.w, m.h) * 0.45 + 4) {
            penalty += 250;
          }
        }
        for (const r of placedRects) {
          if (rectsOverlapK20A(box, r, 3)) {
            penalty += 900;
          }
        }
        if (penalty < bestScore) {
          bestScore = penalty;
          bestCand = [cx, cy];
          if (penalty < 3) break;
        }
      }
      if (bestScore < 3) break;
    }
    placedRects.push({ cx: bestCand[0], cy: bestCand[1], w: m.w, h: m.h });
    svg += renderMathLabelK20A(bestCand[0], bestCand[1], cl.text, { fontSize, italic: true });
    expandBox(bestCand[0], bestCand[1], Math.max(m.w, m.h) / 2 + 4);
  }

  // 18. 추가 자유 라벨 (labels)
  if (Array.isArray(panel.labels)) {
    for (const lb of panel.labels) {
      const px = toX(lb.x);
      const py = toY(lb.y);
      const m = measureMathLabelK20A(lb.text, fontSize);
      const cands = [
        [0, 0],
        [10, -10],
        [-10, -10],
        [10, 10],
        [-10, 10]
      ];
      const [lx, ly] = chooseLabelPosK20A(px, py, m.w, m.h, obstacles, placedRects, cands, lb.dx, lb.dy);
      svg += renderMathLabelK20A(lx, ly, lb.text, { fontSize, italic: lb.italic !== false });
      expandBox(lx, ly, Math.max(m.w, m.h) / 2 + 3);
    }
  }

  return { svg, bbox };
}

const NEW_TOOLS = {
  drawCoordPlaneK20A: function (input) {
    if (!input || typeof input !== "object") {
      throw new Error("drawCoordPlaneK20A: input object is required.");
    }

    // 1. 상단 대표 그래프 + 하단 3열 5지선다 패널 (main + panels)
    if (input.main && Array.isArray(input.panels)) {
      const totalW = 420;
      const mainW = 210;
      const mainH = 175;
      const mainX = (totalW - mainW) / 2;
      const mainY = 4;

      let allSvg = "";
      const globalBox = { minX: 0, minY: 0, maxX: totalW, maxY: 300 };
      const mergeBox = (b) => {
        if (b.minX < globalBox.minX) globalBox.minX = b.minX;
        if (b.minY < globalBox.minY) globalBox.minY = b.minY;
        if (b.maxX > globalBox.maxX) globalBox.maxX = b.maxX;
        if (b.maxY > globalBox.maxY) globalBox.maxY = b.maxY;
      };

      const mainRes = renderPanelK20A(input.main, mainX, mainY, mainW, mainH, 13.5);
      allSvg += mainRes.svg;
      mergeBox(mainRes.bbox);

      const cols = 3;
      const cellW = 136;
      const cellH = 140;
      const gapX = 6;
      const gapY = 12;
      const startY = mainY + mainH + 14;

      for (let i = 0; i < input.panels.length; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const ox = col * (cellW + gapX);
        const oy = startY + row * (cellH + gapY);
        const p = Object.assign({ padL: 22, padR: 22, padT: 22, padB: 22 }, input.panels[i]);
        const res = renderPanelK20A(p, ox, oy, cellW, cellH, 13);
        allSvg += res.svg;
        mergeBox(res.bbox);
      }

      const vbX = Math.floor(globalBox.minX - 6);
      const vbY = Math.floor(globalBox.minY - 6);
      const vbW = Math.ceil(globalBox.maxX - globalBox.minX + 12);
      const vbH = Math.ceil(globalBox.maxY - globalBox.minY + 12);
      return `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="${vbH}" viewBox="${vbX} ${vbY} ${vbW} ${vbH}" style="background:#fff">${allSvg}</svg>`;
    }

    // 2. 3열 5지선다 다중 패널 (panels)
    if (Array.isArray(input.panels)) {
      const cols = 3;
      const cellW = 136;
      const cellH = 144;
      const gapX = 6;
      const gapY = 12;
      let allSvg = "";
      const globalBox = { minX: 0, minY: 0, maxX: 420, maxY: 200 };
      const mergeBox = (b) => {
        if (b.minX < globalBox.minX) globalBox.minX = b.minX;
        if (b.minY < globalBox.minY) globalBox.minY = b.minY;
        if (b.maxX > globalBox.maxX) globalBox.maxX = b.maxX;
        if (b.maxY > globalBox.maxY) globalBox.maxY = b.maxY;
      };

      for (let i = 0; i < input.panels.length; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const ox = col * (cellW + gapX);
        const oy = row * (cellH + gapY);
        const p = Object.assign({ padL: 22, padR: 22, padT: 22, padB: 22 }, input.panels[i]);
        const res = renderPanelK20A(p, ox, oy, cellW, cellH, 13);
        allSvg += res.svg;
        mergeBox(res.bbox);
      }

      const vbX = Math.floor(globalBox.minX - 6);
      const vbY = Math.floor(globalBox.minY - 6);
      const vbW = Math.ceil(globalBox.maxX - globalBox.minX + 12);
      const vbH = Math.ceil(globalBox.maxY - globalBox.minY + 12);
      return `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="${vbH}" viewBox="${vbX} ${vbY} ${vbW} ${vbH}" style="background:#fff">${allSvg}</svg>`;
    }

    // 3. 단일 좌표평면
    const w = input.width || 370;
    const h = input.height || 340;
    const res = renderPanelK20A(input, 0, 0, w, h, 13.5);
    const vbX = Math.floor(res.bbox.minX - 8);
    const vbY = Math.floor(res.bbox.minY - 8);
    const vbW = Math.ceil(res.bbox.maxX - res.bbox.minX + 16);
    const vbH = Math.ceil(res.bbox.maxY - res.bbox.minY + 16);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vbX} ${vbY} ${vbW} ${vbH}" style="background:#fff">${res.svg}</svg>`;
  }
};

module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();


// ===== NEW_TOOLS ===== a_h_coord22.js
;(function(){const box={exports:{}};(function(module,exports){
/**
 * 중학교 수학 좌표평면·함수·그릇 물 높이 변화 5지선다 흑백 SVG 생성기 (K22A)
 *
 * [도구 1] drawCoordPlaneK22A(input)
 * - 단일 좌표평면, 모눈, 축 이름(한글/세로쓰기 지원), 원점, 직선, 이차함수, 반비례 곡선, 꺾은선, 선분,
 *   점선 수선, 다각형 색칠, 점, 눈금 숫자, 세로 분수 및 지수(²) 식 이름표(자신의 선/곡선 끝에 자동 부착 또는 지시선 부착)를 그린다.
 * - 모든 글자 사각형과 모든 선분(축, 직선, 곡선, 점선, 다각형 변)의 교차를 검사해 겹침이 없는 후보 위치를 고른다.
 *
 * input JSON 형식 (drawCoordPlaneK22A):
 * {
 *   xRange: [number, number],          // x축 범위 [xmin, xmax] (필수, xmin < xmax)
 *   yRange: [number, number],          // y축 범위 [ymin, ymax] (필수, ymin < ymax)
 *   width?: number,                    // SVG 너비 (기본 380, 긴 변 340~420)
 *   height?: number,                   // SVG 높이 (기본 330)
 *   equalAspect?: boolean,             // 가로·세로 1:1 비율 유지 여부
 *   grid?: { xStep?: number, yStep?: number }, // 모눈 간격
 *   axes?: {
 *     xLabel?: string,                 // x축 이름 (기본 "x", 한글 가능)
 *     yLabel?: string,                 // y축 이름 (기본 "y", 한글 가능)
 *     yLabelVertical?: boolean,        // y축 한글 이름을 세로로 한 글자씩 배치할지 여부 (기본 false)
 *     showOrigin?: boolean,            // 원점 O 표시 여부 (기본 true)
 *     originLabel?: string             // 원점 글자 (기본 "O")
 *   },
 *   ticks?: {
 *     x?: (number | { val: number, label: string })[],
 *     y?: (number | { val: number, label: string })[]
 *   },
 *   polygons?: [{ points: [number, number][], fill?: string, stroke?: boolean }],
 *   lines?: [{
 *     m?: number, b?: number,          // y = m*x + b
 *     xVert?: number,                  // 수직선 x = xVert
 *     xMin?: number, xMax?: number,
 *     label?: string,                  // 식 이름표 (선 끝에 자동 부착)
 *     labelAt?: "start" | "end",       // 이름표를 붙일 끝점 선택
 *     strokeWidth?: number, dash?: boolean
 *   }],
 *   quadratics?: [{
 *     a: number, h: number, k: number, // y = a(x - h)^2 + k
 *     xMin?: number, xMax?: number,
 *     label?: string,                  // 식 이름표
 *     labelAt?: "start" | "end",
 *     leaderTo?: [number, number],     // 곡선 위의 한 점 [x, y]로 곡선 화살표 지시선을 연결할 때 사용
 *     labelPos?: [number, number],     // 지시선 사용 시 이름표 중심 좌표 [x, y]
 *     strokeWidth?: number, dash?: boolean
 *   }],
 *   hyperbolas?: [{ k: number, positiveOnly?: boolean, label?: string, strokeWidth?: number, dash?: boolean }],
 *   polylines?: [{ points: [number, number][], strokeWidth?: number, dash?: boolean, label?: string }],
 *   segments?: [{ x1: number, y1: number, x2: number, y2: number, strokeWidth?: number, dash?: boolean, label?: string }],
 *   dropLines?: [{ x: number, y: number, toX?: boolean, toY?: boolean }],
 *   points?: [{ x: number, y: number, r?: number, dot?: boolean, label?: string, dx?: number, dy?: number, leader?: boolean }],
 *   labels?: [{ x: number, y: number, text: string, italic?: boolean, dx?: number, dy?: number }]
 * }
 *
 * 입력 예시 1 (drawCoordPlaneK22A):
 * {
 *   "xRange": [-3, 6],
 *   "yRange": [-2.5, 6],
 *   "axes": { "xLabel": "x", "yLabel": "y", "showOrigin": true },
 *   "lines": [{ "xVert": 1, "label": "x=1", "labelAt": "start" }],
 *   "quadratics": [
 *     { "a": -0.333333, "h": 0, "k": 3, "leaderTo": [-1.8, 1.92], "labelPos": [-1.4, -1.6], "label": "y=f(x)" },
 *     { "a": 0.333333, "h": 3, "k": 0, "leaderTo": [4.8, 1.08], "labelPos": [3.5, 4.8], "label": "y=g(x)" }
 *   ],
 *   "ticks": { "x": [1, 3], "y": [3] },
 *   "points": [
 *     { "x": 0, "y": 3, "dot": false, "label": "P", "dx": 9, "dy": -9 },
 *     { "x": 3, "y": 0, "dot": false, "label": "Q", "dx": 3, "dy": -12 },
 *     { "x": 1, "y": 2.666667, "dot": false, "label": "A", "dx": 11, "dy": -4 },
 *     { "x": 1, "y": 1.333333, "dot": false, "label": "B", "dx": 22, "dy": -8, "leader": true }
 *   ]
 * }
 *
 * [도구 2] drawContainerChoicesK22A(input)
 * - 상단에 단면 반지름이 계단식으로 변하거나 연속으로 변하는 회전 입체 그릇(원기둥 적층/원뿔대)을 입체감 있게 그리고,
 *   하단에 5지선다 그래프(①~⑤)를 전체 폭 420 고정, 3열 격자(글자 크기 13 이상, scale 미사용)로 배치한다.
 *
 * input JSON 형식 (drawContainerChoicesK22A):
 * {
 *   container: {
 *     cylinders?: [{ r: number, h: number }], // 아래에서 위로 쌓은 원기둥 배열 (예: [{r: 0.45, h: 0.42}, {r: 1.0, h: 0.58}])
 *     profile?: [number, number][]            // 또는 연속 [반지름, 높이] 배열
 *   },
 *   graphs: [{
 *     label?: string,                         // 보기 번호 (기본 "①"~"⑤")
 *     curve: [number, number][],              // [x, y] 정규화 좌표 (0~1 범위, 2개 이상)
 *     smooth?: boolean,                       // 곡선 보간 여부 (기본 false: 꺾은선, true: 매끄러운 곡선)
 *     xLabel?: string,                        // 가로축 이름 (기본 "x")
 *     yLabel?: string                         // 세로축 이름 (기본 "y")
 *   }]                                        // 5개 배열
 * }
 *
 * 입력 예시 2 (drawContainerChoicesK22A):
 * {
 *   "container": { "cylinders": [{ "r": 0.42, "h": 0.42 }, { "r": 1.0, "h": 0.58 }] },
 *   "graphs": [
 *     { "label": "①", "curve": [[0, 0.88], [0.22, 0.22], [0.88, 0]] },
 *     { "label": "②", "curve": [[0, 0.88], [0.68, 0.62], [0.88, 0]] },
 *     { "label": "③", "curve": [[0, 0.88], [0.25, 0.62], [0.65, 0.44], [0.88, 0]], "smooth": true },
 *     { "label": "④", "curve": [[0, 0.88], [0.22, 0.82], [0.5, 0.18], [0.88, 0]], "smooth": true },
 *     { "label": "⑤", "curve": [[0, 0.88], [0.38, 0.46], [0.68, 0.35], [0.88, 0]] }
 *   ]
 * }
 */

function escK22A(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtK22A(n) {
  return Number(Number(n).toFixed(2));
}

function isKorK22A(ch) {
  return /[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(ch);
}

function segIntersectK22A(ax, ay, bx, by, cx, cy, dx, dy) {
  function ccw(px, py, qx, qy, rx, ry) {
    return (qx - px) * (ry - py) - (qy - py) * (rx - px);
  }
  const d1 = ccw(ax, ay, bx, by, cx, cy);
  const d2 = ccw(ax, ay, bx, by, dx, dy);
  const d3 = ccw(cx, cy, dx, dy, ax, ay);
  const d4 = ccw(cx, cy, dx, dy, bx, by);
  if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) {
    return true;
  }
  return false;
}

function distPtSegK22A(px, py, ax, ay, bx, by) {
  const vx = bx - ax;
  const vy = by - ay;
  const l2 = vx * vx + vy * vy;
  if (l2 < 1e-9) return Math.hypot(px - ax, py - ay);
  let t = ((px - ax) * vx + (py - ay) * vy) / l2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (ax + t * vx), py - (ay + t * vy));
}

function boxHitsSegK22A(box, seg, pad) {
  const p = pad == null ? 2 : pad;
  const x1 = box.x - p;
  const y1 = box.y - p;
  const x2 = box.x + box.w + p;
  const y2 = box.y + box.h + p;
  if (Math.max(seg.x1, seg.x2) < x1 || Math.min(seg.x1, seg.x2) > x2) return false;
  if (Math.max(seg.y1, seg.y2) < y1 || Math.min(seg.y1, seg.y2) > y2) return false;
  if (seg.x1 >= x1 && seg.x1 <= x2 && seg.y1 >= y1 && seg.y1 <= y2) return true;
  if (seg.x2 >= x1 && seg.x2 <= x2 && seg.y2 >= y1 && seg.y2 <= y2) return true;
  if (segIntersectK22A(x1, y1, x2, y1, seg.x1, seg.y1, seg.x2, seg.y2)) return true;
  if (segIntersectK22A(x2, y1, x2, y2, seg.x1, seg.y1, seg.x2, seg.y2)) return true;
  if (segIntersectK22A(x2, y2, x1, y2, seg.x1, seg.y1, seg.x2, seg.y2)) return true;
  if (segIntersectK22A(x1, y2, x1, y1, seg.x1, seg.y1, seg.x2, seg.y2)) return true;
  return false;
}

function boxHitsBoxK22A(a, b, pad) {
  const p = pad == null ? 2 : pad;
  return !(
    a.x + a.w + p < b.x ||
    b.x + b.w + p < a.x ||
    a.y + a.h + p < b.y ||
    b.y + b.h + p < a.y
  );
}

function parseMathTokensK22A(text) {
  const s = String(text == null ? '' : text).trim();
  const tokens = [];
  let i = 0;
  while (i < s.length) {
    if (s[i] === '(') {
      const m = s.slice(i).match(/^\(([^()]+)\)\/\(([^()]+)\)/);
      if (m) {
        tokens.push({ type: 'frac', num: m[1].trim(), den: m[2].trim() });
        i += m[0].length;
        continue;
      }
    }
    const m2 = s.slice(i).match(/^([0-9a-zA-Z]+)\/([0-9a-zA-Z]+)/);
    if (m2) {
      tokens.push({ type: 'frac', num: m2[1], den: m2[2] });
      i += m2[0].length;
      continue;
    }
    const mRoot = s.slice(i).match(/^√([0-9a-zA-Z]+)/);
    if (mRoot) {
      tokens.push({ type: 'sqrt', arg: mRoot[1] });
      i += mRoot[0].length;
      continue;
    }
    if (s[i] === '²') {
      tokens.push({ type: 'sup', text: '2' });
      i += 1;
      continue;
    }
    if (s[i] === '^' && i + 1 < s.length) {
      tokens.push({ type: 'sup', text: s[i + 1] });
      i += 2;
      continue;
    }
    tokens.push({ type: 'char', ch: s[i] });
    i += 1;
  }
  return tokens;
}

function charWidthK22A(ch, fontSize) {
  if (isKorK22A(ch) || /[㉠-㉯①-⑤]/.test(ch)) return fontSize * 0.96;
  if (/[A-Z]/.test(ch)) return fontSize * 0.68;
  if (/[a-z]/.test(ch)) return fontSize * 0.56;
  if (/[0-9]/.test(ch)) return fontSize * 0.58;
  if (ch === '-' || ch === '+' || ch === '=') return fontSize * 0.62;
  if (ch === ' ') return fontSize * 0.3;
  return fontSize * 0.52;
}

function measurePlainK22A(str, fontSize) {
  let w = 0;
  for (const ch of String(str)) w += charWidthK22A(ch, fontSize);
  return Math.max(w, fontSize * 0.45);
}

function measureMathLabelK22A(text, fontSize) {
  const fs = fontSize || 13.5;
  const tokens = parseMathTokensK22A(text);
  let w = 0;
  let hasFrac = false;
  let hasSup = false;
  for (const tk of tokens) {
    if (tk.type === 'frac') {
      hasFrac = true;
      const nw = measurePlainK22A(tk.num, fs * 0.84);
      const dw = measurePlainK22A(tk.den, fs * 0.84);
      w += Math.max(nw, dw) + 7;
    } else if (tk.type === 'sqrt') {
      w += fs * 0.62 + measurePlainK22A(tk.arg, fs) + 3;
    } else if (tk.type === 'sup') {
      hasSup = true;
      w += fs * 0.45;
    } else {
      w += charWidthK22A(tk.ch, fs);
    }
  }
  const h = hasFrac ? fs * 2.15 : (hasSup ? fs * 1.28 : fs * 1.12);
  return { w: Math.max(w + 2, 10), h };
}

function renderPlainCharsK22A(str, x, y, fontSize, defaultItalic) {
  let curX = x;
  let out = '';
  for (const ch of String(str)) {
    const cw = charWidthK22A(ch, fontSize);
    if (ch !== ' ') {
      const isAlpha = /[a-zA-Z]/.test(ch);
      const isK = isKorK22A(ch);
      const italic = defaultItalic != null ? (defaultItalic && isAlpha) : isAlpha;
      const fam = isK ? 'sans-serif' : 'serif';
      const st = italic ? ' font-style="italic"' : '';
      const disp = ch === '-' ? '−' : escK22A(ch);
      out += `<text x="${fmtK22A(curX + cw / 2)}" y="${fmtK22A(y)}" font-family="${fam}" font-size="${fmtK22A(fontSize)}"${st} text-anchor="middle" dominant-baseline="central" fill="#000">${disp}</text>`;
    }
    curX += cw;
  }
  return { svg: out, width: curX - x };
}

function renderMathLabelK22A(text, cx, cy, fontSize, defaultItalic) {
  const fs = fontSize || 13.5;
  const dim = measureMathLabelK22A(text, fs);
  const tokens = parseMathTokensK22A(text);
  let curX = cx - dim.w / 2 + 1;
  let out = '';
  for (const tk of tokens) {
    if (tk.type === 'frac') {
      const ffs = fs * 0.84;
      const nw = measurePlainK22A(tk.num, ffs);
      const dw = measurePlainK22A(tk.den, ffs);
      const fw = Math.max(nw, dw) + 5;
      const midX = curX + fw / 2;
      const numR = renderPlainCharsK22A(tk.num, midX - nw / 2, cy - fs * 0.56, ffs, defaultItalic);
      const denR = renderPlainCharsK22A(tk.den, midX - dw / 2, cy + fs * 0.58, ffs, defaultItalic);
      out += numR.svg + denR.svg;
      out += `<line x1="${fmtK22A(curX + 1.5)}" y1="${fmtK22A(cy)}" x2="${fmtK22A(curX + fw - 1.5)}" y2="${fmtK22A(cy)}" stroke="#000" stroke-width="1.1"/>`;
      curX += fw + 2;
    } else if (tk.type === 'sqrt') {
      const aw = measurePlainK22A(tk.arg, fs);
      const rw = fs * 0.55;
      const topY = cy - fs * 0.54;
      const botY = cy + fs * 0.44;
      const midY = cy + fs * 0.05;
      out += `<polyline points="${fmtK22A(curX)},${fmtK22A(midY)} ${fmtK22A(curX + rw * 0.35)},${fmtK22A(midY - 1.5)} ${fmtK22A(curX + rw * 0.65)},${fmtK22A(botY)} ${fmtK22A(curX + rw)},${fmtK22A(topY)} ${fmtK22A(curX + rw + aw + 2)},${fmtK22A(topY)}" fill="none" stroke="#000" stroke-width="1.15"/>`;
      const argR = renderPlainCharsK22A(tk.arg, curX + rw + 1, cy + 0.5, fs, defaultItalic);
      out += argR.svg;
      curX += rw + aw + 3;
    } else if (tk.type === 'sup') {
      const sfs = fs * 0.72;
      const sw = fs * 0.45;
      out += `<text x="${fmtK22A(curX + sw / 2)}" y="${fmtK22A(cy - fs * 0.38)}" font-family="serif" font-size="${fmtK22A(sfs)}" text-anchor="middle" dominant-baseline="central" fill="#000">${escK22A(tk.text)}</text>`;
      curX += sw;
    } else {
      const r = renderPlainCharsK22A(tk.ch, curX, cy, fs, defaultItalic);
      out += r.svg;
      curX += r.width;
    }
  }
  return {
    svg: out,
    box: { x: cx - dim.w / 2, y: cy - dim.h / 2, w: dim.w, h: dim.h }
  };
}

function chooseLabelPlacementK22A(anchorX, anchorY, text, fontSize, obstacles, boxes, prefDx, prefDy, extraCandidates) {
  const dim = measureMathLabelK22A(text, fontSize);
  const candidates = [];
  if (prefDx != null || prefDy != null) {
    candidates.push([anchorX + (prefDx || 0), anchorY + (prefDy || 0), 0]);
  }
  if (Array.isArray(extraCandidates)) {
    for (let i = 0; i < extraCandidates.length; i++) {
      candidates.push([extraCandidates[i][0], extraCandidates[i][1], (i + 1) * 0.4]);
    }
  }
  const angles = [-45, 45, -135, 135, -90, 90, 0, 180, -25, 25, -65, 65, -115, 115, -155, 155];
  const radii = [12, 16, 21, 27, 34, 42];
  for (const r of radii) {
    for (const deg of angles) {
      const rad = (deg * Math.PI) / 180;
      const cx = anchorX + Math.cos(rad) * (r + dim.w * 0.32);
      const cy = anchorY + Math.sin(rad) * (r + dim.h * 0.32);
      let bias = r * 0.15;
      if (prefDx != null || prefDy != null) {
        bias += Math.hypot(cx - (anchorX + (prefDx || 0)), cy - (anchorY + (prefDy || 0))) * 0.35;
      }
      candidates.push([cx, cy, bias]);
    }
  }

  let best = candidates[0];
  let bestScore = Infinity;

  for (const cand of candidates) {
    const cx = cand[0];
    const cy = cand[1];
    const bias = cand[2];
    const box = { x: cx - dim.w / 2, y: cy - dim.h / 2, w: dim.w, h: dim.h };
    let penalty = bias;
    for (const seg of obstacles.segments) {
      if (boxHitsSegK22A(box, seg, 2.5)) {
        penalty += 500;
      } else {
        const d = distPtSegK22A(cx, cy, seg.x1, seg.y1, seg.x2, seg.y2);
        if (d < Math.max(dim.w, dim.h) * 0.55 + 4) {
          penalty += 18;
        }
      }
    }
    for (const pt of obstacles.points) {
      if (pt.x >= box.x - 3 && pt.x <= box.x + box.w + 3 && pt.y >= box.y - 3 && pt.y <= box.y + box.h + 3) {
        penalty += 450;
      }
    }
    for (const ob of boxes) {
      if (boxHitsBoxK22A(box, ob, 3)) {
        penalty += 900;
      }
    }
    if (penalty < bestScore) {
      bestScore = penalty;
      best = cand;
      if (penalty < 1.5) break;
    }
  }
  return { cx: best[0], cy: best[1], dim };
}

function clipLineToRectK22A(m, b, xVert, xmin, xmax, ymin, ymax) {
  const pts = [];
  if (xVert != null) {
    if (xVert >= xmin - 1e-9 && xVert <= xmax + 1e-9) {
      return [[xVert, ymin], [xVert, ymax]];
    }
    return [];
  }
  const yAtXmin = m * xmin + b;
  if (yAtXmin >= ymin - 1e-7 && yAtXmin <= ymax + 1e-7) pts.push([xmin, yAtXmin]);
  const yAtXmax = m * xmax + b;
  if (yAtXmax >= ymin - 1e-7 && yAtXmax <= ymax + 1e-7) pts.push([xmax, yAtXmax]);
  if (Math.abs(m) > 1e-9) {
    const xAtYmin = (ymin - b) / m;
    if (xAtYmin > xmin + 1e-7 && xAtYmin < xmax - 1e-7) pts.push([xAtYmin, ymin]);
    const xAtYmax = (ymax - b) / m;
    if (xAtYmax > xmin + 1e-7 && xAtYmax < xmax - 1e-7) pts.push([xAtYmax, ymax]);
  }
  const uniq = [];
  for (const p of pts) {
    if (!uniq.some(u => Math.hypot(u[0] - p[0], u[1] - p[1]) < 1e-5)) {
      uniq.push(p);
    }
  }
  if (uniq.length < 2) return [];
  uniq.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  return [uniq[0], uniq[uniq.length - 1]];
}

const NEW_TOOLS = {
  drawCoordPlaneK22A: function(input) {
    if (!input || !Array.isArray(input.xRange) || !Array.isArray(input.yRange)) {
      throw new Error('drawCoordPlaneK22A requires xRange and yRange arrays.');
    }
    const xmin = Number(input.xRange[0]);
    const xmax = Number(input.xRange[1]);
    const ymin = Number(input.yRange[0]);
    const ymax = Number(input.yRange[1]);
    if (!(xmin < xmax) || !(ymin < ymax)) {
      throw new Error('Invalid xRange or yRange in drawCoordPlaneK22A.');
    }

    const svgW = Number(input.width) || 380;
    const svgH = Number(input.height) || 330;
    const padL = input.axes && input.axes.yLabelVertical ? 60 : 42;
    const padR = 46;
    const padT = 36;
    const padB = 42;

    let plotW = svgW - padL - padR;
    let plotH = svgH - padT - padB;
    let scaleX = plotW / (xmax - xmin);
    let scaleY = plotH / (ymax - ymin);
    if (input.equalAspect) {
      const s = Math.min(scaleX, scaleY);
      scaleX = s;
      scaleY = s;
      plotW = s * (xmax - xmin);
      plotH = s * (ymax - ymin);
    }
    const ox = padL + (svgW - padL - padR - plotW) / 2;
    const oy = padT + (svgH - padT - padB - plotH) / 2;

    const toX = x => ox + (x - xmin) * scaleX;
    const toY = y => oy + (ymax - y) * scaleY;

    const obstacles = { segments: [], points: [] };
    const boxes = [];
    const bounds = {
      minX: ox - 16,
      minY: oy - 16,
      maxX: ox + plotW + 16,
      maxY: oy + plotH + 16
    };
    function expandBounds(x, y, w, h) {
      bounds.minX = Math.min(bounds.minX, x);
      bounds.minY = Math.min(bounds.minY, y);
      bounds.maxX = Math.max(bounds.maxX, x + (w || 0));
      bounds.maxY = Math.max(bounds.maxY, y + (h || 0));
    }
    function addSegObstacle(x1, y1, x2, y2) {
      obstacles.segments.push({ x1, y1, x2, y2 });
      expandBounds(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1));
    }

    let bgSvg = '';
    let fgSvg = '';
    let labelSvg = '';

    // 1. Polygons (shaded regions)
    if (Array.isArray(input.polygons)) {
      for (const poly of input.polygons) {
        if (!Array.isArray(poly.points) || poly.points.length < 3) {
          throw new Error('Polygon requires at least 3 points.');
        }
        const ptsStr = poly.points.map(p => `${fmtK22A(toX(p[0]))},${fmtK22A(toY(p[1]))}`).join(' ');
        const fill = poly.fill || '#e4e4e4';
        const strokeAttr = poly.stroke ? ' stroke="#000" stroke-width="1.3"' : ' stroke="none"';
        bgSvg += `<polygon points="${ptsStr}" fill="${fill}"${strokeAttr}/>`;
        if (poly.stroke) {
          for (let i = 0; i < poly.points.length; i++) {
            const p1 = poly.points[i];
            const p2 = poly.points[(i + 1) % poly.points.length];
            addSegObstacle(toX(p1[0]), toY(p1[1]), toX(p2[0]), toY(p2[1]));
          }
        }
      }
    }

    // 2. Grid
    if (input.grid) {
      const gx = Number(input.grid.xStep);
      const gy = Number(input.grid.yStep);
      if (gx > 0) {
        const startX = Math.ceil(xmin / gx) * gx;
        for (let x = startX; x <= xmax + 1e-9; x += gx) {
          const sx = toX(x);
          bgSvg += `<line x1="${fmtK22A(sx)}" y1="${fmtK22A(toY(ymax))}" x2="${fmtK22A(sx)}" y2="${fmtK22A(toY(ymin))}" stroke="#cccccc" stroke-width="0.8"/>`;
        }
      }
      if (gy > 0) {
        const startY = Math.ceil(ymin / gy) * gy;
        for (let y = startY; y <= ymax + 1e-9; y += gy) {
          const sy = toY(y);
          bgSvg += `<line x1="${fmtK22A(toX(xmin))}" y1="${fmtK22A(sy)}" x2="${fmtK22A(toX(xmax))}" y2="${fmtK22A(sy)}" stroke="#cccccc" stroke-width="0.8"/>`;
        }
      }
    }

    // 3. Axes
    const axesCfg = input.axes || {};
    const hasXAxis = ymin <= 0 && ymax >= 0;
    const hasYAxis = xmin <= 0 && xmax >= 0;
    const xAxisY = hasXAxis ? toY(0) : toY(ymin);
    const yAxisX = hasYAxis ? toX(0) : toX(xmin);

    const xAx1 = toX(xmin);
    const xAx2 = toX(xmax);
    const yAy1 = toY(ymin);
    const yAy2 = toY(ymax);

    fgSvg += `<line x1="${fmtK22A(xAx1)}" y1="${fmtK22A(xAxisY)}" x2="${fmtK22A(xAx2)}" y2="${fmtK22A(xAxisY)}" stroke="#000" stroke-width="1.3"/>`;
    fgSvg += `<polygon points="${fmtK22A(xAx2 + 6)},${fmtK22A(xAxisY)} ${fmtK22A(xAx2 - 3)},${fmtK22A(xAxisY - 3.6)} ${fmtK22A(xAx2 - 3)},${fmtK22A(xAxisY + 3.6)}" fill="#000"/>`;
    addSegObstacle(xAx1, xAxisY, xAx2 + 6, xAxisY);

    fgSvg += `<line x1="${fmtK22A(yAxisX)}" y1="${fmtK22A(yAy1)}" x2="${fmtK22A(yAxisX)}" y2="${fmtK22A(yAy2)}" stroke="#000" stroke-width="1.3"/>`;
    fgSvg += `<polygon points="${fmtK22A(yAxisX)},${fmtK22A(yAy2 - 6)} ${fmtK22A(yAxisX - 3.6)},${fmtK22A(yAy2 + 3)} ${fmtK22A(yAxisX + 3.6)},${fmtK22A(yAy2 + 3)}" fill="#000"/>`;
    addSegObstacle(yAxisX, yAy1, yAxisX, yAy2 - 6);

    // 4. DropLines
    if (Array.isArray(input.dropLines)) {
      for (const dl of input.dropLines) {
        const sx = toX(dl.x);
        const sy = toY(dl.y);
        if (dl.toX !== false) {
          fgSvg += `<line x1="${fmtK22A(sx)}" y1="${fmtK22A(sy)}" x2="${fmtK22A(sx)}" y2="${fmtK22A(xAxisY)}" stroke="#000" stroke-width="1" stroke-dasharray="3.5,3"/>`;
          addSegObstacle(sx, sy, sx, xAxisY);
        }
        if (dl.toY !== false) {
          fgSvg += `<line x1="${fmtK22A(sx)}" y1="${fmtK22A(sy)}" x2="${fmtK22A(yAxisX)}" y2="${fmtK22A(sy)}" stroke="#000" stroke-width="1" stroke-dasharray="3.5,3"/>`;
          addSegObstacle(sx, sy, yAxisX, sy);
        }
      }
    }

    // 5. Segments
    const pendingCurveLabels = [];
    if (Array.isArray(input.segments)) {
      for (const seg of input.segments) {
        const sx1 = toX(seg.x1);
        const sy1 = toY(seg.y1);
        const sx2 = toX(seg.x2);
        const sy2 = toY(seg.y2);
        const sw = seg.strokeWidth || 1.4;
        const dash = seg.dash ? ' stroke-dasharray="4,3"' : '';
        fgSvg += `<line x1="${fmtK22A(sx1)}" y1="${fmtK22A(sy1)}" x2="${fmtK22A(sx2)}" y2="${fmtK22A(sy2)}" stroke="#000" stroke-width="${sw}"${dash}/>`;
        addSegObstacle(sx1, sy1, sx2, sy2);
        if (seg.label) {
          pendingCurveLabels.push({
            text: seg.label,
            ax: (sx1 + sx2) / 2,
            ay: (sy1 + sy2) / 2
          });
        }
      }
    }

    // 6. Polylines
    if (Array.isArray(input.polylines)) {
      for (const pl of input.polylines) {
        if (!Array.isArray(pl.points) || pl.points.length < 2) {
          throw new Error('Polyline requires at least 2 points.');
        }
        const sw = pl.strokeWidth || 1.8;
        const dash = pl.dash ? ' stroke-dasharray="4.5,3.5"' : '';
        const ptsStr = pl.points.map(p => `${fmtK22A(toX(p[0]))},${fmtK22A(toY(p[1]))}`).join(' ');
        fgSvg += `<polyline points="${ptsStr}" fill="none" stroke="#000" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"${dash}/>`;
        for (let i = 0; i < pl.points.length - 1; i++) {
          addSegObstacle(toX(pl.points[i][0]), toY(pl.points[i][1]), toX(pl.points[i + 1][0]), toY(pl.points[i + 1][1]));
        }
      }
    }

    // 7. Lines
    if (Array.isArray(input.lines)) {
      for (const ln of input.lines) {
        const lxmin = ln.xMin != null ? ln.xMin : xmin;
        const lxmax = ln.xMax != null ? ln.xMax : xmax;
        const clipped = clipLineToRectK22A(ln.m, ln.b, ln.xVert, lxmin, lxmax, ymin, ymax);
        if (clipped.length === 2) {
          const sx1 = toX(clipped[0][0]);
          const sy1 = toY(clipped[0][1]);
          const sx2 = toX(clipped[1][0]);
          const sy2 = toY(clipped[1][1]);
          const sw = ln.strokeWidth || 1.65;
          const dash = ln.dash ? ' stroke-dasharray="4.5,3.5"' : '';
          fgSvg += `<line x1="${fmtK22A(sx1)}" y1="${fmtK22A(sy1)}" x2="${fmtK22A(sx2)}" y2="${fmtK22A(sy2)}" stroke="#000" stroke-width="${sw}"${dash}/>`;
          addSegObstacle(sx1, sy1, sx2, sy2);
          if (ln.label) {
            const useStart = ln.labelAt === 'start';
            const endX = useStart ? sx1 : sx2;
            const endY = useStart ? sy1 : sy2;
            const otherX = useStart ? sx2 : sx1;
            const otherY = useStart ? sy2 : sy1;
            const dx = endX - otherX;
            const dy = endY - otherY;
            const len = Math.hypot(dx, dy) || 1;
            const ux = dx / len;
            const uy = dy / len;
            const nx = -uy;
            const ny = ux;
            const dim = measureMathLabelK22A(ln.label, 13.5);
            const ext = Math.max(dim.w * 0.45, 16);
            pendingCurveLabels.push({
              text: ln.label,
              ax: endX,
              ay: endY,
              extra: [
                [endX + ux * ext, endY + uy * 12],
                [endX + nx * (dim.w * 0.55 + 8), endY + ny * (dim.h * 0.55 + 6)],
                [endX - nx * (dim.w * 0.55 + 8), endY - ny * (dim.h * 0.55 + 6)],
                [endX - ux * 16 + nx * (dim.w * 0.55 + 10), endY - uy * 16 + ny * (dim.h * 0.55 + 8)],
                [endX - ux * 16 - nx * (dim.w * 0.55 + 10), endY - uy * 16 - ny * (dim.h * 0.55 + 8)]
              ]
            });
          }
        }
      }
    }

    // 8. Quadratics
    if (Array.isArray(input.quadratics)) {
      for (const q of input.quadratics) {
        const qxmin = q.xMin != null ? q.xMin : xmin;
        const qxmax = q.xMax != null ? q.xMax : xmax;
        const steps = 120;
        const dx = (qxmax - qxmin) / steps;
        let current = [];
        const segmentsList = [];
        for (let i = 0; i <= steps; i++) {
          const x = qxmin + i * dx;
          const y = q.a * (x - q.h) * (x - q.h) + q.k;
          if (y >= ymin - 0.05 && y <= ymax + 0.05) {
            const cy = Math.max(ymin, Math.min(ymax, y));
            current.push([toX(x), toY(cy)]);
          } else if (current.length > 0) {
            if (current.length >= 2) segmentsList.push(current);
            current = [];
          }
        }
        if (current.length >= 2) segmentsList.push(current);
        const sw = q.strokeWidth || 1.7;
        const dash = q.dash ? ' stroke-dasharray="4.5,3.5"' : '';
        for (const pts of segmentsList) {
          const d = pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'}${fmtK22A(p[0])},${fmtK22A(p[1])}`).join(' ');
          fgSvg += `<path d="${d}" fill="none" stroke="#000" stroke-width="${sw}"${dash}/>`;
          for (let i = 0; i < pts.length - 1; i += 3) {
            const j = Math.min(i + 3, pts.length - 1);
            addSegObstacle(pts[i][0], pts[i][1], pts[j][0], pts[j][1]);
          }
        }
        if (q.label && segmentsList.length > 0) {
          if (Array.isArray(q.leaderTo) && Array.isArray(q.labelPos)) {
            const tx = toX(q.leaderTo[0]);
            const ty = toY(q.leaderTo[1]);
            const lx = toX(q.labelPos[0]);
            const ly = toY(q.labelPos[1]);
            pendingCurveLabels.push({
              text: q.label,
              ax: lx,
              ay: ly,
              fixed: true,
              leaderTarget: [tx, ty]
            });
          } else {
            const pts = segmentsList[0];
            const endPt = q.labelAt === 'start' ? pts[0] : pts[pts.length - 1];
            pendingCurveLabels.push({
              text: q.label,
              ax: endPt[0],
              ay: endPt[1]
            });
          }
        }
      }
    }

    // 9. Hyperbolas
    if (Array.isArray(input.hyperbolas)) {
      for (const hyp of input.hyperbolas) {
        const k = Number(hyp.k);
        const branches = hyp.positiveOnly ? [[0.02, xmax]] : [[xmin, -0.02], [0.02, xmax]];
        const sw = hyp.strokeWidth || 1.65;
        const dash = hyp.dash ? ' stroke-dasharray="4.5,3.5"' : '';
        let lastPt = null;
        for (const br of branches) {
          if (br[1] <= br[0]) continue;
          const steps = 100;
          const dx = (br[1] - br[0]) / steps;
          let current = [];
          for (let i = 0; i <= steps; i++) {
            const x = br[0] + i * dx;
            if (Math.abs(x) < 1e-4) continue;
            const y = k / x;
            if (y >= ymin && y <= ymax) {
              const pt = [toX(x), toY(y)];
              current.push(pt);
              lastPt = pt;
            } else if (current.length >= 2) {
              const d = current.map((p, idx) => `${idx === 0 ? 'M' : 'L'}${fmtK22A(p[0])},${fmtK22A(p[1])}`).join(' ');
              fgSvg += `<path d="${d}" fill="none" stroke="#000" stroke-width="${sw}"${dash}/>`;
              for (let j = 0; j < current.length - 1; j += 3) {
                const j2 = Math.min(j + 3, current.length - 1);
                addSegObstacle(current[j][0], current[j][1], current[j2][0], current[j2][1]);
              }
              current = [];
            } else {
              current = [];
            }
          }
          if (current.length >= 2) {
            const d = current.map((p, idx) => `${idx === 0 ? 'M' : 'L'}${fmtK22A(p[0])},${fmtK22A(p[1])}`).join(' ');
            fgSvg += `<path d="${d}" fill="none" stroke="#000" stroke-width="${sw}"${dash}/>`;
            for (let j = 0; j < current.length - 1; j += 3) {
              const j2 = Math.min(j + 3, current.length - 1);
              addSegObstacle(current[j][0], current[j][1], current[j2][0], current[j2][1]);
            }
          }
        }
        if (hyp.label && lastPt) {
          pendingCurveLabels.push({ text: hyp.label, ax: lastPt[0], ay: lastPt[1] });
        }
      }
    }

    // 10. Points (dots first so labels avoid them)
    if (Array.isArray(input.points)) {
      for (const pt of input.points) {
        const sx = toX(pt.x);
        const sy = toY(pt.y);
        obstacles.points.push({ x: sx, y: sy });
        if (pt.dot !== false) {
          const r = pt.r || 2.8;
          fgSvg += `<circle cx="${fmtK22A(sx)}" cy="${fmtK22A(sy)}" r="${fmtK22A(r)}" fill="#000"/>`;
        }
      }
    }

    // 11. Axis labels & Origin O
    const xLabel = axesCfg.xLabel !== undefined ? axesCfg.xLabel : 'x';
    const yLabel = axesCfg.yLabel !== undefined ? axesCfg.yLabel : 'y';
    if (xLabel) {
      const isK = isKorK22A(xLabel);
      const pos = chooseLabelPlacementK22A(xAx2, xAxisY, xLabel, 13.5, obstacles, boxes, isK ? -10 : 4, 17, [
        [xAx2 - (isK ? 8 : -2), xAxisY + 17],
        [xAx2 + 12, xAxisY + 10],
        [xAx2, xAxisY - 16]
      ]);
      const r = renderMathLabelK22A(xLabel, pos.cx, pos.cy, 13.5, !isK);
      labelSvg += r.svg;
      boxes.push(r.box);
      expandBounds(r.box.x, r.box.y, r.box.w, r.box.h);
    }
    if (yLabel) {
      if (axesCfg.yLabelVertical) {
        const chars = Array.from(String(yLabel));
        const vx = yAxisX - 18;
        const startVy = yAy2 + 10;
        const stepVy = 17;
        for (let i = 0; i < chars.length; i++) {
          const cy = startVy + i * stepVy;
          const r = renderMathLabelK22A(chars[i], vx, cy, 13.5, false);
          labelSvg += r.svg;
          boxes.push(r.box);
          expandBounds(r.box.x, r.box.y, r.box.w, r.box.h);
        }
      } else {
        const isK = isKorK22A(yLabel);
        const pos = chooseLabelPlacementK22A(yAxisX, yAy2 - 2, yLabel, 13.5, obstacles, boxes, -13, 4, [
          [yAxisX - 13, yAy2 + 2],
          [yAxisX + 14, yAy2 + 2],
          [yAxisX, yAy2 - 16]
        ]);
        const r = renderMathLabelK22A(yLabel, pos.cx, pos.cy, 13.5, !isK);
        labelSvg += r.svg;
        boxes.push(r.box);
        expandBounds(r.box.x, r.box.y, r.box.w, r.box.h);
      }
    }

    if (axesCfg.showOrigin !== false && hasXAxis && hasYAxis) {
      const oText = axesCfg.originLabel || 'O';
      const pos = chooseLabelPlacementK22A(yAxisX, xAxisY, oText, 13.5, obstacles, boxes, -11, 13, [
        [yAxisX - 11, xAxisY + 13],
        [yAxisX + 11, xAxisY + 13],
        [yAxisX - 11, xAxisY - 12],
        [yAxisX + 11, xAxisY - 12]
      ]);
      const r = renderMathLabelK22A(oText, pos.cx, pos.cy, 13.5, false);
      labelSvg += r.svg;
      boxes.push(r.box);
      expandBounds(r.box.x, r.box.y, r.box.w, r.box.h);
    }

    // 12. Ticks
    if (input.ticks) {
      if (Array.isArray(input.ticks.x)) {
        for (const tk of input.ticks.x) {
          const val = typeof tk === 'object' ? tk.val : tk;
          const txt = typeof tk === 'object' ? tk.label : String(tk);
          const sx = toX(val);
          const pos = chooseLabelPlacementK22A(sx, xAxisY, txt, 13, obstacles, boxes, 0, 14, [
            [sx, xAxisY + 14],
            [sx, xAxisY - 14],
            [sx - 10, xAxisY + 14],
            [sx + 10, xAxisY + 14]
          ]);
          const r = renderMathLabelK22A(txt, pos.cx, pos.cy, 13, false);
          labelSvg += r.svg;
          boxes.push(r.box);
          expandBounds(r.box.x, r.box.y, r.box.w, r.box.h);
        }
      }
      if (Array.isArray(input.ticks.y)) {
        for (const tk of input.ticks.y) {
          const val = typeof tk === 'object' ? tk.val : tk;
          const txt = typeof tk === 'object' ? tk.label : String(tk);
          const sy = toY(val);
          const pos = chooseLabelPlacementK22A(yAxisX, sy, txt, 13, obstacles, boxes, -13, 0, [
            [yAxisX - 13, sy],
            [yAxisX + 13, sy],
            [yAxisX - 13, sy - 10],
            [yAxisX - 13, sy + 10]
          ]);
          const r = renderMathLabelK22A(txt, pos.cx, pos.cy, 13, false);
          labelSvg += r.svg;
          boxes.push(r.box);
          expandBounds(r.box.x, r.box.y, r.box.w, r.box.h);
        }
      }
    }

    // 13. Point Labels
    if (Array.isArray(input.points)) {
      for (const pt of input.points) {
        if (!pt.label) continue;
        const sx = toX(pt.x);
        const sy = toY(pt.y);
        const pos = chooseLabelPlacementK22A(sx, sy, pt.label, 13.5, obstacles, boxes, pt.dx, pt.dy);
        const r = renderMathLabelK22A(pt.label, pos.cx, pos.cy, 13.5, false);
        if (pt.leader) {
          const vx = sx - pos.cx;
          const vy = sy - pos.cy;
          const dist = Math.hypot(vx, vy) || 1;
          const startX = pos.cx + (vx / dist) * (r.box.w * 0.55 + 2);
          const startY = pos.cy + (vy / dist) * (r.box.h * 0.55 + 2);
          const endX = sx - (vx / dist) * 3;
          const endY = sy - (vy / dist) * 3;
          const ux = vx / dist;
          const uy = vy / dist;
          const px = -uy;
          const py = ux;
          fgSvg += `<line x1="${fmtK22A(startX)}" y1="${fmtK22A(startY)}" x2="${fmtK22A(endX)}" y2="${fmtK22A(endY)}" stroke="#000" stroke-width="0.9"/>`;
          fgSvg += `<polygon points="${fmtK22A(endX)},${fmtK22A(endY)} ${fmtK22A(endX - ux * 5 + px * 2.2)},${fmtK22A(endY - uy * 5 + py * 2.2)} ${fmtK22A(endX - ux * 5 - px * 2.2)},${fmtK22A(endY - uy * 5 - py * 2.2)}" fill="#000"/>`;
        }
        labelSvg += r.svg;
        boxes.push(r.box);
        expandBounds(r.box.x, r.box.y, r.box.w, r.box.h);
      }
    }

    // 14. Equation / Curve Labels
    for (const cl of pendingCurveLabels) {
      if (cl.fixed && cl.leaderTarget) {
        const r = renderMathLabelK22A(cl.text, cl.ax, cl.ay, 13.5, true);
        labelSvg += r.svg;
        boxes.push(r.box);
        expandBounds(r.box.x, r.box.y, r.box.w, r.box.h);

        const tx = cl.leaderTarget[0];
        const ty = cl.leaderTarget[1];
        const sy = ty < cl.ay ? r.box.y - 2 : r.box.y + r.box.h + 2;
        const sx = cl.ax;
        const ctrlX = (sx + tx) / 2 + (ty < cl.ay ? -8 : 8);
        const ctrlY = (sy + ty) / 2;
        fgSvg += `<path d="M${fmtK22A(sx)},${fmtK22A(sy)} Q${fmtK22A(ctrlX)},${fmtK22A(ctrlY)} ${fmtK22A(tx)},${fmtK22A(ty)}" fill="none" stroke="#000" stroke-width="0.9"/>`;
        const vx = tx - ctrlX;
        const vy = ty - ctrlY;
        const vl = Math.hypot(vx, vy) || 1;
        const ux = vx / vl;
        const uy = vy / vl;
        const px = -uy;
        const py = ux;
        fgSvg += `<polygon points="${fmtK22A(tx)},${fmtK22A(ty)} ${fmtK22A(tx - ux * 5.5 + px * 2.3)},${fmtK22A(ty - uy * 5.5 + py * 2.3)} ${fmtK22A(tx - ux * 5.5 - px * 2.3)},${fmtK22A(ty - uy * 5.5 - py * 2.3)}" fill="#000"/>`;
      } else {
        const pos = chooseLabelPlacementK22A(cl.ax, cl.ay, cl.text, 13.5, obstacles, boxes, null, null, cl.extra);
        const r = renderMathLabelK22A(cl.text, pos.cx, pos.cy, 13.5, true);
        labelSvg += r.svg;
        boxes.push(r.box);
        expandBounds(r.box.x, r.box.y, r.box.w, r.box.h);
      }
    }

    // 15. Arbitrary Labels
    {
      // 꺾은선(곡선)에 준 이름은 끝점 옆에 쓴다 (11/28 lint)
      const plLabels = (input.polylines || []).filter(p => p.label).map(p => { const e = p.points[p.points.length - 1]; return { x: e[0], y: e[1], text: p.label, italic: true }; });
      for (const lb of (input.labels || []).concat(plLabels)) {
        const sx = toX(lb.x);
        const sy = toY(lb.y);
        const pos = chooseLabelPlacementK22A(sx, sy, lb.text, 13.5, obstacles, boxes, lb.dx, lb.dy);
        const r = renderMathLabelK22A(lb.text, pos.cx, pos.cy, 13.5, lb.italic);
        labelSvg += r.svg;
        boxes.push(r.box);
        expandBounds(r.box.x, r.box.y, r.box.w, r.box.h);
      }
    }

    const vbX = Math.floor(bounds.minX - 6);
    const vbY = Math.floor(bounds.minY - 6);
    const vbW = Math.ceil(bounds.maxX - bounds.minX + 12);
    const vbH = Math.ceil(bounds.maxY - bounds.minY + 12);

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${vbW}" height="${vbH}" viewBox="${vbX} ${vbY} ${vbW} ${vbH}"><rect x="${vbX}" y="${vbY}" width="${vbW}" height="${vbH}" fill="#ffffff"/>${bgSvg}${fgSvg}${labelSvg}</svg>`;
  },

  drawContainerChoicesK22A: function(input) {
    if (!input || !input.container || !Array.isArray(input.graphs) || input.graphs.length !== 5) {
      throw new Error('drawContainerChoicesK22A requires container and 5 graphs.');
    }

    const totalW = 420;
    let svgBody = '';

    // 1. Top Container Drawing
    const cx = 210;
    const topBaseY = 18;
    const totalH = 112;
    const maxR = 54;
    const ryFactor = 0.25;

    if (Array.isArray(input.container.cylinders) && input.container.cylinders.length >= 2) {
      const cyls = input.container.cylinders;
      const sumH = cyls.reduce((s, c) => s + Number(c.h), 0) || 1;
      const maxCylR = Math.max(...cyls.map(c => Number(c.r))) || 1;
      let curBottomY = topBaseY + totalH;

      // Draw from bottom to top
      const geom = [];
      for (let i = 0; i < cyls.length; i++) {
        const rPx = (Number(cyls[i].r) / maxCylR) * maxR;
        const hPx = (Number(cyls[i].h) / sumH) * (totalH - 18);
        const yBot = curBottomY;
        const yTop = curBottomY - hPx;
        const ry = Math.max(5, rPx * ryFactor);
        geom.push({ rPx, hPx, yBot, yTop, ry });
        curBottomY = yTop;
      }

      // Shade and draw each cylinder
      for (let i = 0; i < geom.length; i++) {
        const g = geom[i];
        // Light gray body fill
        svgBody += `<path d="M${fmtK22A(cx - g.rPx)},${fmtK22A(g.yTop)} L${fmtK22A(cx - g.rPx)},${fmtK22A(g.yBot)} A${fmtK22A(g.rPx)},${fmtK22A(g.ry)} 0 0 0 ${fmtK22A(cx + g.rPx)},${fmtK22A(g.yBot)} L${fmtK22A(cx + g.rPx)},${fmtK22A(g.yTop)} Z" fill="#efefef" stroke="none"/>`;
      }

      for (let i = 0; i < geom.length; i++) {
        const g = geom[i];
        // Side vertical walls
        svgBody += `<line x1="${fmtK22A(cx - g.rPx)}" y1="${fmtK22A(g.yTop)}" x2="${fmtK22A(cx - g.rPx)}" y2="${fmtK22A(g.yBot)}" stroke="#000" stroke-width="1.6"/>`;
        svgBody += `<line x1="${fmtK22A(cx + g.rPx)}" y1="${fmtK22A(g.yTop)}" x2="${fmtK22A(cx + g.rPx)}" y2="${fmtK22A(g.yBot)}" stroke="#000" stroke-width="1.6"/>`;

        // Bottom ellipse: front half solid, back half dashed
        svgBody += `<path d="M${fmtK22A(cx - g.rPx)},${fmtK22A(g.yBot)} A${fmtK22A(g.rPx)},${fmtK22A(g.ry)} 0 0 0 ${fmtK22A(cx + g.rPx)},${fmtK22A(g.yBot)}" fill="none" stroke="#000" stroke-width="1.6"/>`;
        svgBody += `<path d="M${fmtK22A(cx - g.rPx)},${fmtK22A(g.yBot)} A${fmtK22A(g.rPx)},${fmtK22A(g.ry)} 0 0 1 ${fmtK22A(cx + g.rPx)},${fmtK22A(g.yBot)}" fill="none" stroke="#000" stroke-width="1.1" stroke-dasharray="3.5,3"/>`;

        // Top ellipse
        if (i === geom.length - 1) {
          // Rim of top cylinder
          svgBody += `<ellipse cx="${fmtK22A(cx)}" cy="${fmtK22A(g.yTop)}" rx="${fmtK22A(g.rPx)}" ry="${fmtK22A(g.ry)}" fill="#f8f8f8" stroke="#000" stroke-width="1.6"/>`;
          const irx = Math.max(4, g.rPx - 4.5);
          const iry = Math.max(2.5, g.ry - 2.2);
          svgBody += `<ellipse cx="${fmtK22A(cx)}" cy="${fmtK22A(g.yTop)}" rx="${fmtK22A(irx)}" ry="${fmtK22A(iry)}" fill="#efefef" stroke="#000" stroke-width="1.0"/>`;
        } else {
          // Hidden top of lower cylinder inside upper cylinder
          svgBody += `<ellipse cx="${fmtK22A(cx)}" cy="${fmtK22A(g.yTop)}" rx="${fmtK22A(g.rPx)}" ry="${fmtK22A(g.ry)}" fill="none" stroke="#000" stroke-width="1.1" stroke-dasharray="3.5,3"/>`;
        }
      }
    } else if (Array.isArray(input.container.profile) && input.container.profile.length >= 2) {
      const prof = input.container.profile;
      const maxPR = Math.max(...prof.map(p => p[0])) || 1;
      const yBot = topBaseY + totalH;
      const yTop = topBaseY + 18;
      const ptsL = prof.map(p => [cx - (p[0] / maxPR) * maxR, yBot - p[1] * (yBot - yTop)]);
      const ptsR = prof.slice().reverse().map(p => [cx + (p[0] / maxPR) * maxR, yBot - p[1] * (yBot - yTop)]);
      const rBot = (prof[0][0] / maxPR) * maxR;
      const ryBot = Math.max(4, rBot * ryFactor);
      const rTop = (prof[prof.length - 1][0] / maxPR) * maxR;
      const ryTop = Math.max(4, rTop * ryFactor);

      const dFill = ptsL.map((p, idx) => `${idx === 0 ? 'M' : 'L'}${fmtK22A(p[0])},${fmtK22A(p[1])}`).join(' ') +
        ' ' + ptsR.map(p => `L${fmtK22A(p[0])},${fmtK22A(p[1])}`).join(' ') +
        ` A${fmtK22A(rBot)},${fmtK22A(ryBot)} 0 0 1 ${fmtK22A(ptsL[0][0])},${fmtK22A(ptsL[0][1])} Z`;
      svgBody += `<path d="${dFill}" fill="#efefef" stroke="none"/>`;
      svgBody += `<polyline points="${ptsL.map(p => `${fmtK22A(p[0])},${fmtK22A(p[1])}`).join(' ')}" fill="none" stroke="#000" stroke-width="1.6"/>`;
      svgBody += `<polyline points="${ptsR.map(p => `${fmtK22A(p[0])},${fmtK22A(p[1])}`).join(' ')}" fill="none" stroke="#000" stroke-width="1.6"/>`;
      svgBody += `<path d="M${fmtK22A(cx - rBot)},${fmtK22A(yBot)} A${fmtK22A(rBot)},${fmtK22A(ryBot)} 0 0 0 ${fmtK22A(cx + rBot)},${fmtK22A(yBot)}" fill="none" stroke="#000" stroke-width="1.6"/>`;
      svgBody += `<path d="M${fmtK22A(cx - rBot)},${fmtK22A(yBot)} A${fmtK22A(rBot)},${fmtK22A(ryBot)} 0 0 1 ${fmtK22A(cx + rBot)},${fmtK22A(yBot)}" fill="none" stroke="#000" stroke-width="1.1" stroke-dasharray="3.5,3"/>`;
      svgBody += `<ellipse cx="${fmtK22A(cx)}" cy="${fmtK22A(yTop)}" rx="${fmtK22A(rTop)}" ry="${fmtK22A(ryTop)}" fill="#f8f8f8" stroke="#000" stroke-width="1.6"/>`;
    }

    // 2. 5-Choice Graph Panels (3 columns, total width 420, font-size >= 13)
    const defaultLabels = ['①', '②', '③', '④', '⑤'];
    const colW = 138;
    const rowH = 142;
    const startY = 152;

    for (let i = 0; i < 5; i++) {
      const g = input.graphs[i];
      const col = i % 3;
      const row = Math.floor(i / 3);
      const cellX = 4 + col * colW;
      const cellY = startY + row * rowH;

      const title = g.label || defaultLabels[i];
      svgBody += `<text x="${fmtK22A(cellX + 12)}" y="${fmtK22A(cellY + 16)}" font-family="sans-serif" font-size="14" fill="#000">${escK22A(title)}</text>`;

      const ox = cellX + 28;
      const oy = cellY + 114;
      const axW = 86;
      const axH = 82;

      // Y axis & arrow
      svgBody += `<line x1="${fmtK22A(ox)}" y1="${fmtK22A(oy)}" x2="${fmtK22A(ox)}" y2="${fmtK22A(oy - axH)}" stroke="#000" stroke-width="1.25"/>`;
      svgBody += `<polygon points="${fmtK22A(ox)},${fmtK22A(oy - axH - 5)} ${fmtK22A(ox - 3)},${fmtK22A(oy - axH + 2.5)} ${fmtK22A(ox + 3)},${fmtK22A(oy - axH + 2.5)}" fill="#000"/>`;

      // X axis & arrow
      svgBody += `<line x1="${fmtK22A(ox)}" y1="${fmtK22A(oy)}" x2="${fmtK22A(ox + axW)}" y2="${fmtK22A(oy)}" stroke="#000" stroke-width="1.25"/>`;
      svgBody += `<polygon points="${fmtK22A(ox + axW + 5)},${fmtK22A(oy)} ${fmtK22A(ox + axW - 2.5)},${fmtK22A(oy - 3)} ${fmtK22A(ox + axW - 2.5)},${fmtK22A(oy + 3)}" fill="#000"/>`;

      // Axis labels (O, x, y) - font-size 13.5
      const xLab = g.xLabel || 'x';
      const yLab = g.yLabel || 'y';
      svgBody += `<text x="${fmtK22A(ox - 10)}" y="${fmtK22A(oy + 14)}" font-family="serif" font-size="13.5" text-anchor="middle" fill="#000">O</text>`;
      svgBody += `<text x="${fmtK22A(ox - 11)}" y="${fmtK22A(oy - axH + 4)}" font-family="${isKorK22A(yLab) ? 'sans-serif' : 'serif'}" font-style="${isKorK22A(yLab) ? 'normal' : 'italic'}" font-size="13.5" text-anchor="middle" fill="#000">${escK22A(yLab)}</text>`;
      svgBody += `<text x="${fmtK22A(ox + axW + 1)}" y="${fmtK22A(oy + 15)}" font-family="${isKorK22A(xLab) ? 'sans-serif' : 'serif'}" font-style="${isKorK22A(xLab) ? 'normal' : 'italic'}" font-size="13.5" text-anchor="middle" fill="#000">${escK22A(xLab)}</text>`;

      if (!Array.isArray(g.curve) || g.curve.length < 2) {
        throw new Error('Each graph in drawContainerChoicesK22A requires curve array with >= 2 points.');
      }
      const pts = g.curve.map(p => [ox + p[0] * (axW - 6), oy - p[1] * (axH - 6)]);
      if (g.smooth && pts.length >= 3) {
        let d = `M${fmtK22A(pts[0][0])},${fmtK22A(pts[0][1])}`;
        for (let k = 0; k < pts.length - 1; k++) {
          const p0 = pts[Math.max(0, k - 1)];
          const p1 = pts[k];
          const p2 = pts[k + 1];
          const p3 = pts[Math.min(pts.length - 1, k + 2)];
          const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
          const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
          const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
          const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
          d += ` C${fmtK22A(cp1x)},${fmtK22A(cp1y)} ${fmtK22A(cp2x)},${fmtK22A(cp2y)} ${fmtK22A(p2[0])},${fmtK22A(p2[1])}`;
        }
        svgBody += `<path d="${d}" fill="none" stroke="#000" stroke-width="1.65"/>`;
      } else {
        const pStr = pts.map(p => `${fmtK22A(p[0])},${fmtK22A(p[1])}`).join(' ');
        svgBody += `<polyline points="${pStr}" fill="none" stroke="#000" stroke-width="1.65" stroke-linejoin="round"/>`;
      }
    }

    const totalHCanvas = startY + 2 * rowH + 6;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${totalW}" height="${totalHCanvas}" viewBox="0 0 ${totalW} ${totalHCanvas}"><rect x="0" y="0" width="${totalW}" height="${totalHCanvas}" fill="#ffffff"/>${svgBody}</svg>`;
  }
};

module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();


// ===== NEW_TOOLS ===== a_h_coord28.js
;(function(){const box={exports:{}};(function(module,exports){
/**
 * 중학교 수학 좌표평면·수직선 등분·포물선 터널 흑백 SVG 생성기 (K28A)
 *
 * [도구 1] drawCoordPlaneK28A(input)
 * - 단일 좌표평면, 3열 5지선다 다중 패널(panels), 상단 대표 그래프 + 하단 3열 5지선다(main + panels),
 *   또는 하단 <보기> 박스(bogiBox)가 포함된 좌표평면을 그린다.
 * - x, y 범위와 눈금, 모눈, 축 이름(한글 가능), 원점, 직선, 반직선/구간 직선(xMin, xMax), 이차함수,
 *   반비례 곡선(positiveOnly, negativeOnly 지원), 꺾은선, 점, 점선 수선, 직각 표시, 눈금 숫자(지시선 leader 지원),
 *   다각형 색칠, 세로 분수 및 위첨자(²) 식 이름표(자신의 선/곡선 끝에 자동 부착 또는 지시선 leaderTo 지원)를 그린다.
 * - 모든 글자(식 이름표, 점 이름, 눈금 숫자, 축 이름, 원점)는 사각형-선분 교차 검사를 통해 겹침이 없는 후보 위치에 놓는다.
 *
 * input JSON 형식 (drawCoordPlaneK28A):
 * {
 *   xRange?: [number, number],         // x축 범위 [xmin, xmax] (단일 패널일 때 필수)
 *   yRange?: [number, number],         // y축 범위 [ymin, ymax] (단일 패널일 때 필수)
 *   width?: number,                    // SVG 너비 (기본 380, 다중 패널은 420 고정)
 *   height?: number,                   // SVG 높이 (기본 330)
 *   equalAspect?: boolean,             // 가로·세로 1:1 비율 유지 여부
 *   grid?: { xStep?: number, yStep?: number },
 *   axes?: {
 *     xLabel?: string,                 // x축 이름 (기본 "x", 한글 가능)
 *     yLabel?: string,                 // y축 이름 (기본 "y", 한글 가능)
 *     showOrigin?: boolean,            // 원점 O 표시 여부 (기본 true)
 *     originLabel?: string             // 원점 글자 (기본 "O")
 *   },
 *   ticks?: {
 *     x?: (number | { val: number, label: string, dx?: number, dy?: number })[],
 *     y?: (number | { val: number, label: string, dx?: number, dy?: number, leader?: boolean })[]
 *   },
 *   polygons?: [{ points: [number, number][], fill?: string, stroke?: boolean }],
 *   lines?: [{
 *     m?: number, b?: number,          // y = m*x + b
 *     xVert?: number,                  // 수직선 x = xVert
 *     xMin?: number, xMax?: number,    // 정의역 제한 (예: x > 0 이면 xMin: 0)
 *     label?: string,                  // 식 이름표 (선 끝에 자동 부착)
 *     labelAt?: "start" | "end",
 *     dx?: number, dy?: number,
 *     strokeWidth?: number, dash?: boolean
 *   }],
 *   quadratics?: [{
 *     a: number, h: number, k: number, // y = a(x - h)^2 + k
 *     xMin?: number, xMax?: number,
 *     label?: string,
 *     labelAt?: "start" | "end",
 *     dx?: number, dy?: number,
 *     strokeWidth?: number, dash?: boolean
 *   }],
 *   hyperbolas?: [{
 *     k: number,                       // y = k / x
 *     positiveOnly?: boolean,          // x > 0 만 그리기
 *     negativeOnly?: boolean,          // x < 0 만 그리기
 *     label?: string,
 *     labelPos?: string,               // "q1_top"|"q1_right"|"q2_top"|"q2_left"|"q3_bottom"|"q3_left"|"q4_bottom"|"q4_right"
 *     leaderTo?: [number, number],     // 곡선 위의 한 점 [x, y]로 지시선 화살표 연결
 *     labelCoord?: [number, number],   // leaderTo 사용 시 이름표 좌표 [x, y]
 *     dx?: number, dy?: number,
 *     strokeWidth?: number, dash?: boolean
 *   }],
 *   polylines?: [{ points: [number, number][], strokeWidth?: number, dash?: boolean, label?: string }],
 *   segments?: [{ x1: number, y1: number, x2: number, y2: number, strokeWidth?: number, dash?: boolean, label?: string }],
 *   dropLines?: [{ x: number, y: number, toX?: boolean, toY?: boolean }],
 *   rightAngles?: [{ vertex: [number, number], p1: [number, number], p2: [number, number], size?: number }],
 *   points?: [{ x: number, y: number, r?: number, dot?: boolean, label?: string, italic?: boolean, leaderTo?: [number, number], dx?: number, dy?: number }],
 *   labels?: [{ x: number, y: number, text: string, italic?: boolean, dx?: number, dy?: number }],
 *   bogiBox?: {                        // 하단 <보기> 상자 (No.3 유형)
 *     title?: string,                  // 기본 "<보기>"
 *     items: [{ mark: string, expr: string }] // 2열 배치되는 식 목록 (세로 분수 자동 렌더링)
 *   },
 *   main?: PanelObject,                // 상단 대표 그래프 (No.10 유형)
 *   panels?: [PanelObject, ...]        // 3열 격자 보기 그래프 배열 (①~⑤, 전체 폭 420 고정)
 * }
 *
 * 입력 예시 1 (drawCoordPlaneK28A):
 * {
 *   "xRange": [-5, 5],
 *   "yRange": [-5, 5],
 *   "axes": { "xLabel": "x", "yLabel": "y", "showOrigin": true },
 *   "hyperbolas": [
 *     { "k": 3, "label": "y=(3)/(x)", "leaderTo": [1.5, 2], "labelCoord": [-2.6, 2.2] },
 *     { "k": 6, "label": "㉠", "labelPos": "q3_left", "strokeWidth": 1.8 }
 *   ],
 *   "bogiBox": {
 *     "title": "<보기>",
 *     "items": [
 *       { "mark": "(ㄱ)", "expr": "y=(6)/(x)" },
 *       { "mark": "(ㄴ)", "expr": "y=(1)/(2x)" },
 *       { "mark": "(ㄷ)", "expr": "xy=(3)/(2)" },
 *       { "mark": "(ㄹ)", "expr": "xy=5" }
 *     ]
 *   }
 * }
 *
 * [도구 2] drawNumberLineSubdivK28A(input)
 * - 양쪽 화살표가 있는 수직선, 정수 눈금과 숫자, 단위 구간을 n등분하는 호와 등분 빗금(subdivisions),
 *   그리고 수직선 위의 점과 이름표를 흑백 SVG로 그린다 (No.2 유형).
 *
 * input JSON 형식 (drawNumberLineSubdivK28A):
 * {
 *   range: [number, number],           // [최솟값, 최댓값] (예: [-5, 5])
 *   step?: number,                     // 정수 눈금 간격 (기본 1)
 *   subdivisions?: [{
 *     from: number,                    // 등분 시작 정수 (예: -1)
 *     to: number,                      // 등분 끝 정수 (예: 0)
 *     parts: number,                   // 등분 개수 (예: 2 또는 3)
 *     tickCount?: number               // 호 위의 같은 길이 빗금 개수 (기본 2)
 *   }],
 *   points: [{
 *     value: number,                   // 점의 수직선 좌표
 *     label: string,                   // 점 이름 (예: "A")
 *     dx?: number, dy?: number
 *   }],
 *   width?: number                     // SVG 너비 (기본 400)
 * }
 *
 * 입력 예시 2 (drawNumberLineSubdivK28A):
 * {
 *   "range": [-5, 5],
 *   "subdivisions": [
 *     { "from": -1, "to": 0, "parts": 2, "tickCount": 2 },
 *     { "from": 1, "to": 2, "parts": 3, "tickCount": 2 },
 *     { "from": 4, "to": 5, "parts": 2, "tickCount": 2 }
 *   ],
 *   "points": [
 *     { "value": -5, "label": "A" },
 *     { "value": -3, "label": "B" },
 *     { "value": -0.5, "label": "C" },
 *     { "value": 1.666667, "label": "D" },
 *     { "value": 4.5, "label": "E" }
 *   ]
 * }
 *
 * [도구 3] drawParabolaTunnelK28A(input)
 * - 폭과 중앙 높이가 주어진 포물선 모양의 아치형 터널(격자 무늬 아치 테두리, 중앙 높이 수선 및 점선 치수 호,
 *   밑면 폭 점선 치수 호, 중앙에서 일정 거리 떨어진 지점의 높이 수선 및 지시 화살표 치수)을 그린다 (No.12 유형).
 *
 * input JSON 형식 (drawParabolaTunnelK28A):
 * {
 *   span: number,                      // 터널 바닥 전체 폭 (> 0, 예: 24)
 *   centerHeight: number,              // 바닥 중앙에서 터널 높이 (> 0, 예: 8)
 *   offsetX: number,                   // 중앙으로부터 떨어진 거리 (0 < offsetX < span/2, 예: 6)
 *   spanLabel: string,                 // 전체 폭 치수 문자열 (예: "24 m")
 *   centerHeightLabel: string,         // 중앙 높이 치수 문자열 (예: "8 m")
 *   offsetXLabel: string,              // 떨어진 거리 치수 문자열 (예: "6 m")
 *   targetHeightLabel: string,         // 구하는 높이 치수 문자열 (예: "h m")
 *   width?: number                     // SVG 너비 (기본 390)
 * }
 *
 * 입력 예시 3 (drawParabolaTunnelK28A):
 * {
 *   "span": 24, "centerHeight": 8, "offsetX": 6,
 *   "spanLabel": "24 m", "centerHeightLabel": "8 m",
 *   "offsetXLabel": "6 m", "targetHeightLabel": "h m"
 * }
 */

function escXml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fmtNum(n) {
  return Number(Number(n).toFixed(2));
}

function distPtSeg(px, py, x1, y1, x2, y2) {
  const vx = x2 - x1;
  const vy = y2 - y1;
  const l2 = vx * vx + vy * vy;
  if (l2 === 0) return Math.hypot(px - x1, py - y1);
  let t = ((px - x1) * vx + (py - y1) * vy) / l2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * vx), py - (y1 + t * vy));
}

function orient2d(ax, ay, bx, by, cx, cy) {
  return (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
}

function onSeg(ax, ay, bx, by, px, py) {
  return (
    px >= Math.min(ax, bx) - 1e-7 &&
    px <= Math.max(ax, bx) + 1e-7 &&
    py >= Math.min(ay, by) - 1e-7 &&
    py <= Math.max(ay, by) + 1e-7
  );
}

function segsIntersect(x1, y1, x2, y2, x3, y3, x4, y4) {
  const o1 = orient2d(x1, y1, x2, y2, x3, y3);
  const o2 = orient2d(x1, y1, x2, y2, x4, y4);
  const o3 = orient2d(x3, y3, x4, y4, x1, y1);
  const o4 = orient2d(x3, y3, x4, y4, x2, y2);
  if (((o1 > 0 && o2 < 0) || (o1 < 0 && o2 > 0)) && ((o3 > 0 && o4 < 0) || (o3 < 0 && o4 > 0))) {
    return true;
  }
  if (Math.abs(o1) < 1e-7 && onSeg(x1, y1, x2, y2, x3, y3)) return true;
  if (Math.abs(o2) < 1e-7 && onSeg(x1, y1, x2, y2, x4, y4)) return true;
  if (Math.abs(o3) < 1e-7 && onSeg(x3, y3, x4, y4, x1, y1)) return true;
  if (Math.abs(o4) < 1e-7 && onSeg(x3, y3, x4, y4, x2, y2)) return true;
  return false;
}

function rectIntersectsSeg(rx, ry, rw, rh, x1, y1, x2, y2, pad) {
  const p = pad || 0;
  const left = rx - p;
  const right = rx + rw + p;
  const top = ry - p;
  const bottom = ry + rh + p;
  if (
    (x1 >= left && x1 <= right && y1 >= top && y1 <= bottom) ||
    (x2 >= left && x2 <= right && y2 >= top && y2 <= bottom)
  ) {
    return true;
  }
  if (segsIntersect(left, top, right, top, x1, y1, x2, y2)) return true;
  if (segsIntersect(right, top, right, bottom, x1, y1, x2, y2)) return true;
  if (segsIntersect(right, bottom, left, bottom, x1, y1, x2, y2)) return true;
  if (segsIntersect(left, bottom, left, top, x1, y1, x2, y2)) return true;
  return false;
}

function rectsOverlap(a, b, pad) {
  const p = pad || 0;
  return !(
    a.x + a.w + p <= b.x ||
    b.x + b.w + p <= a.x ||
    a.y + a.h + p <= b.y ||
    b.y + b.h + p <= a.y
  );
}

function parseMathTokens(str) {
  const s = String(str).trim();
  const tokens = [];
  let i = 0;
  while (i < s.length) {
    const fracMatch = s.slice(i).match(/^\(([^()]+)\)\/\(([^()]+)\)/);
    if (fracMatch) {
      tokens.push({ type: "frac", num: fracMatch[1], den: fracMatch[2] });
      i += fracMatch[0].length;
      continue;
    }
    const simpleFrac = s.slice(i).match(/^([0-9a-zA-Z]+)\/([0-9a-zA-Z]+)/);
    if (simpleFrac) {
      tokens.push({ type: "frac", num: simpleFrac[1], den: simpleFrac[2] });
      i += simpleFrac[0].length;
      continue;
    }
    let j = i;
    while (j < s.length) {
      if (s.slice(j).match(/^\(([^()]+)\)\/\(([^()]+)\)/)) break;
      if (j > i && s.slice(j).match(/^([0-9a-zA-Z]+)\/([0-9a-zA-Z]+)/)) break;
      j++;
    }
    if (j === i) j++;
    tokens.push({ type: "text", val: s.slice(i, j) });
    i = j;
  }
  return tokens;
}

function charWidth(ch, fontSize) {
  if (/[가-힣]/.test(ch)) return fontSize * 0.95;
  if (/[①-⑤㉠-㉤]/.test(ch)) return fontSize * 1.0;
  if (/[A-Z]/.test(ch)) return fontSize * 0.72;
  if (/[a-z0-9]/.test(ch)) return fontSize * 0.56;
  if (ch === "²" || ch === "³") return fontSize * 0.45;
  if (ch === "-" || ch === "+" || ch === "=") return fontSize * 0.62;
  if (ch === " ") return fontSize * 0.32;
  return fontSize * 0.55;
}

function measurePlainText(str, fontSize) {
  let w = 0;
  for (const ch of String(str)) w += charWidth(ch, fontSize);
  return Math.max(w, fontSize * 0.4);
}

function measureRichLabel(str, fontSize) {
  const tokens = parseMathTokens(str);
  let totalW = 0;
  let hasFrac = false;
  for (const tk of tokens) {
    if (tk.type === "text") {
      totalW += measurePlainText(tk.val, fontSize);
    } else if (tk.type === "frac") {
      hasFrac = true;
      const nw = measurePlainText(tk.num, fontSize * 0.85);
      const dw = measurePlainText(tk.den, fontSize * 0.85);
      totalW += Math.max(nw, dw) + 8;
    }
  }
  const totalH = hasFrac ? fontSize * 2.35 : fontSize * 1.25;
  return { w: totalW + 4, h: totalH, hasFrac, tokens };
}

function renderPlainSpans(str, fontSize, defaultItalic) {
  let out = "";
  const s = String(str);
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === "²") {
      out += `<tspan dy="${fmtNum(-fontSize * 0.38)}" font-size="${fmtNum(fontSize * 0.75)}" font-style="normal">2</tspan><tspan dy="${fmtNum(fontSize * 0.38)}"></tspan>`;
    } else if (/[a-zA-Z]/.test(ch)) {
      const st = defaultItalic !== false ? "italic" : "normal";
      out += `<tspan font-family="Times New Roman, serif" font-style="${st}">${escXml(ch)}</tspan>`;
    } else if (ch === "-") {
      out += `<tspan font-family="Times New Roman, serif" font-style="normal">−</tspan>`;
    } else {
      out += `<tspan font-style="normal">${escXml(ch)}</tspan>`;
    }
  }
  return out;
}

function renderRichLabelSVG(cx, cy, str, fontSize, defaultItalic) {
  const info = measureRichLabel(str, fontSize);
  if (!info.hasFrac) {
    return {
      svg: `<text x="${fmtNum(cx)}" y="${fmtNum(cy + fontSize * 0.35)}" text-anchor="middle" font-family="Times New Roman, Malgun Gothic, serif" font-size="${fontSize}" fill="#000">${renderPlainSpans(str, fontSize, defaultItalic)}</text>`,
      box: { x: cx - info.w / 2, y: cy - info.h / 2, w: info.w, h: info.h }
    };
  }
  let curX = cx - (info.w - 4) / 2;
  let parts = [];
  const fSize = Math.round(fontSize * 0.88);
  for (const tk of info.tokens) {
    if (tk.type === "text") {
      const tw = measurePlainText(tk.val, fontSize);
      const tx = curX + tw / 2;
      parts.push(
        `<text x="${fmtNum(tx)}" y="${fmtNum(cy + fontSize * 0.34)}" text-anchor="middle" font-family="Times New Roman, Malgun Gothic, serif" font-size="${fontSize}" fill="#000">${renderPlainSpans(tk.val, fontSize, defaultItalic)}</text>`
      );
      curX += tw;
    } else if (tk.type === "frac") {
      const nw = measurePlainText(tk.num, fSize);
      const dw = measurePlainText(tk.den, fSize);
      const fw = Math.max(nw, dw) + 6;
      const fx = curX + fw / 2;
      const barY = cy - 1;
      parts.push(
        `<text x="${fmtNum(fx)}" y="${fmtNum(barY - 4)}" text-anchor="middle" font-family="Times New Roman, Malgun Gothic, serif" font-size="${fSize}" fill="#000">${renderPlainSpans(tk.num, fSize, defaultItalic)}</text>`
      );
      parts.push(
        `<line x1="${fmtNum(curX + 1)}" y1="${fmtNum(barY)}" x2="${fmtNum(curX + fw - 1)}" y2="${fmtNum(barY)}" stroke="#000" stroke-width="1.1"/>`
      );
      parts.push(
        `<text x="${fmtNum(fx)}" y="${fmtNum(barY + fSize + 1)}" text-anchor="middle" font-family="Times New Roman, Malgun Gothic, serif" font-size="${fSize}" fill="#000">${renderPlainSpans(tk.den, fSize, defaultItalic)}</text>`
      );
      curX += fw + 2;
    }
  }
  return {
    svg: `<g>${parts.join("")}</g>`,
    box: { x: cx - info.w / 2, y: cy - info.h / 2, w: info.w, h: info.h }
  };
}

function chooseBestLabelPos(anchorX, anchorY, text, fontSize, defaultItalic, obstacles, prefDx, prefDy, bounds) {
  const info = measureRichLabel(text, fontSize);
  const w = info.w;
  const h = info.h;
  const candidates = [];
  if (typeof prefDx === "number" || typeof prefDy === "number") {
    const dx0 = prefDx || 0;
    const dy0 = prefDy || 0;
    candidates.push({ cx: anchorX + dx0, cy: anchorY + dy0, prefBoost: -500 });
  }
  const dirs = [
    [1, -1], [-1, -1], [1, 1], [-1, 1],
    [0, -1], [0, 1], [1, 0], [-1, 0],
    [1.3, -0.6], [-1.3, -0.6], [1.3, 0.6], [-1.3, 0.6],
    [0.6, -1.3], [-0.6, -1.3], [0.6, 1.3], [-0.6, 1.3]
  ];
  const dists = [11, 15, 20, 26, 33];
  for (const d of dists) {
    for (const [ux, uy] of dirs) {
      const len = Math.hypot(ux, uy);
      const nx = ux / len;
      const ny = uy / len;
      const cx = anchorX + nx * (d + w * 0.32 * Math.abs(nx));
      const cy = anchorY + ny * (d + h * 0.32 * Math.abs(ny));
      candidates.push({ cx, cy, prefBoost: d * 0.8 });
    }
  }

  let best = candidates[0];
  let bestScore = Infinity;

  for (const c of candidates) {
    const rx = c.cx - w / 2;
    const ry = c.cy - h / 2;
    let penalty = c.prefBoost;

    if (typeof prefDx === "number" || typeof prefDy === "number") {
      const tx = anchorX + (prefDx || 0);
      const ty = anchorY + (prefDy || 0);
      penalty += Math.hypot(c.cx - tx, c.cy - ty) * 1.8;
    }

    if (bounds) {
      if (rx < bounds.minX) penalty += (bounds.minX - rx) * 40;
      if (ry < bounds.minY) penalty += (bounds.minY - ry) * 40;
      if (rx + w > bounds.maxX) penalty += (rx + w - bounds.maxX) * 40;
      if (ry + h > bounds.maxY) penalty += (ry + h - bounds.maxY) * 40;
    }

    for (const seg of obstacles.segments) {
      if (rectIntersectsSeg(rx, ry, w, h, seg.x1, seg.y1, seg.x2, seg.y2, 2)) {
        penalty += 2500;
      } else {
        const dSeg = distPtSeg(c.cx, c.cy, seg.x1, seg.y1, seg.x2, seg.y2);
        if (dSeg < Math.max(w, h) * 0.55) {
          penalty += (Math.max(w, h) * 0.55 - dSeg) * 18;
        }
      }
    }

    for (const pt of obstacles.points) {
      const box = { x: rx, y: ry, w, h };
      const pBox = { x: pt.x - (pt.r || 3) - 2, y: pt.y - (pt.r || 3) - 2, w: (pt.r || 3) * 2 + 4, h: (pt.r || 3) * 2 + 4 };
      if (rectsOverlap(box, pBox, 1)) penalty += 3000;
    }

    for (const b of obstacles.boxes) {
      if (rectsOverlap({ x: rx, y: ry, w, h }, b, 2)) {
        penalty += 4000;
      }
    }

    if (penalty < bestScore) {
      bestScore = penalty;
      best = c;
    }
  }

  const rendered = renderRichLabelSVG(best.cx, best.cy, text, fontSize, defaultItalic);
  obstacles.boxes.push(rendered.box);
  return { svg: rendered.svg, box: rendered.box, cx: best.cx, cy: best.cy };
}

function renderPanelK28A(panel, px0, py0, pw, ph, isSmall) {
  if (!Array.isArray(panel.xRange) || !Array.isArray(panel.yRange)) {
    throw new Error("xRange and yRange are required for drawCoordPlaneK28A panel.");
  }
  const [xMin, xMax] = panel.xRange;
  const [yMin, yMax] = panel.yRange;
  if (!(xMin < xMax && yMin < yMax)) {
    throw new Error("Invalid xRange or yRange.");
  }

  const fontSize = isSmall ? 13 : 14;
  const padL = isSmall ? 18 : 28;
  const padR = isSmall ? 20 : 32;
  const padT = isSmall ? 22 : 28;
  const padB = isSmall ? 18 : 26;

  let plotW = pw - padL - padR;
  let plotH = ph - padT - padB;
  let plotX = px0 + padL;
  let plotY = py0 + padT;

  if (panel.equalAspect) {
    const scale = Math.min(plotW / (xMax - xMin), plotH / (yMax - yMin));
    const nw = scale * (xMax - xMin);
    const nh = scale * (yMax - yMin);
    plotX += (plotW - nw) / 2;
    plotY += (plotH - nh) / 2;
    plotW = nw;
    plotH = nh;
  }

  const toX = (x) => plotX + ((x - xMin) / (xMax - xMin)) * plotW;
  const toY = (y) => plotY + ((yMax - y) / (yMax - yMin)) * plotH;

  const obstacles = { segments: [], points: [], boxes: [] };
  const svgParts = [];
  const labelSvgParts = [];

  const addSegObstacle = (x1, y1, x2, y2) => {
    obstacles.segments.push({ x1, y1, x2, y2 });
  };

  if (panel.title) {
    const tx = px0 + 12;
    const ty = py0 + 16;
    labelSvgParts.push(
      `<text x="${fmtNum(tx)}" y="${fmtNum(ty)}" font-family="Malgun Gothic, sans-serif" font-size="${isSmall ? 14 : 15}" fill="#000">${escXml(panel.title)}</text>`
    );
    obstacles.boxes.push({ x: tx - 2, y: ty - 14, w: 20, h: 18 });
  }

  // Polygons (shading)
  if (Array.isArray(panel.polygons)) {
    for (const poly of panel.polygons) {
      if (!Array.isArray(poly.points) || poly.points.length < 3) continue;
      const pts = poly.points.map(([x, y]) => `${fmtNum(toX(x))},${fmtNum(toY(y))}`).join(" ");
      const fill = poly.fill || "#e5e5e5";
      const stroke = poly.stroke ? `stroke="#000" stroke-width="1.3"` : `stroke="none"`;
      svgParts.push(`<polygon points="${pts}" fill="${fill}" ${stroke}/>`);
      if (poly.stroke) {
        for (let i = 0; i < poly.points.length; i++) {
          const p1 = poly.points[i];
          const p2 = poly.points[(i + 1) % poly.points.length];
          addSegObstacle(toX(p1[0]), toY(p1[1]), toX(p2[0]), toY(p2[1]));
        }
      }
    }
  }

  // Grid
  if (panel.grid) {
    const xs = panel.grid.xStep || 1;
    const ys = panel.grid.yStep || 1;
    for (let x = Math.ceil(xMin / xs) * xs; x <= xMax + 1e-9; x += xs) {
      const sx = toX(x);
      svgParts.push(`<line x1="${fmtNum(sx)}" y1="${fmtNum(plotY)}" x2="${fmtNum(sx)}" y2="${fmtNum(plotY + plotH)}" stroke="#ddd" stroke-width="0.8"/>`);
    }
    for (let y = Math.ceil(yMin / ys) * ys; y <= yMax + 1e-9; y += ys) {
      const sy = toY(y);
      svgParts.push(`<line x1="${fmtNum(plotX)}" y1="${fmtNum(sy)}" x2="${fmtNum(plotX + plotW)}" y2="${fmtNum(sy)}" stroke="#ddd" stroke-width="0.8"/>`);
    }
  }

  // Axes
  const axes = panel.axes || {};
  const ox = toX(0);
  const oy = toY(0);
  const xAxisVisible = yMin <= 0 && yMax >= 0;
  const yAxisVisible = xMin <= 0 && xMax >= 0;

  if (xAxisVisible) {
    const x1 = plotX;
    const x2 = plotX + plotW;
    svgParts.push(`<line x1="${fmtNum(x1)}" y1="${fmtNum(oy)}" x2="${fmtNum(x2)}" y2="${fmtNum(oy)}" stroke="#000" stroke-width="1.2"/>`);
    svgParts.push(`<polygon points="${fmtNum(x2 + 5)},${fmtNum(oy)} ${fmtNum(x2 - 3)},${fmtNum(oy - 3.2)} ${fmtNum(x2 - 3)},${fmtNum(oy + 3.2)}" fill="#000"/>`);
    addSegObstacle(x1, oy, x2 + 5, oy);
  }
  if (yAxisVisible) {
    const y1 = plotY + plotH;
    const y2 = plotY;
    svgParts.push(`<line x1="${fmtNum(ox)}" y1="${fmtNum(y1)}" x2="${fmtNum(ox)}" y2="${fmtNum(y2)}" stroke="#000" stroke-width="1.2"/>`);
    svgParts.push(`<polygon points="${fmtNum(ox)},${fmtNum(y2 - 5)} ${fmtNum(ox - 3.2)},${fmtNum(y2 + 3)} ${fmtNum(ox + 3.2)},${fmtNum(y2 + 3)}" fill="#000"/>`);
    addSegObstacle(ox, y1, ox, y2 - 5);
  }

  // Right angles
  if (Array.isArray(panel.rightAngles)) {
    for (const ra of panel.rightAngles) {
      const vx = toX(ra.vertex[0]);
      const vy = toY(ra.vertex[1]);
      const p1x = toX(ra.p1[0]);
      const p1y = toY(ra.p1[1]);
      const p2x = toX(ra.p2[0]);
      const p2y = toY(ra.p2[1]);
      const sz = ra.size || 8;
      const d1 = Math.hypot(p1x - vx, p1y - vy) || 1;
      const d2 = Math.hypot(p2x - vx, p2y - vy) || 1;
      const u1x = ((p1x - vx) / d1) * sz;
      const u1y = ((p1y - vy) / d1) * sz;
      const u2x = ((p2x - vx) / d2) * sz;
      const u2y = ((p2y - vy) / d2) * sz;
      const c1x = vx + u1x;
      const c1y = vy + u1y;
      const c2x = vx + u1x + u2x;
      const c2y = vy + u1y + u2y;
      const c3x = vx + u2x;
      const c3y = vy + u2y;
      svgParts.push(`<polyline points="${fmtNum(c1x)},${fmtNum(c1y)} ${fmtNum(c2x)},${fmtNum(c2y)} ${fmtNum(c3x)},${fmtNum(c3y)}" fill="none" stroke="#000" stroke-width="1.1"/>`);
      addSegObstacle(c1x, c1y, c2x, c2y);
      addSegObstacle(c2x, c2y, c3x, c3y);
    }
  }

  // DropLines
  if (Array.isArray(panel.dropLines)) {
    for (const dl of panel.dropLines) {
      const sx = toX(dl.x);
      const sy = toY(dl.y);
      if (dl.toX !== false) {
        svgParts.push(`<line x1="${fmtNum(sx)}" y1="${fmtNum(sy)}" x2="${fmtNum(sx)}" y2="${fmtNum(oy)}" stroke="#000" stroke-width="1.1" stroke-dasharray="3,3"/>`);
        addSegObstacle(sx, sy, sx, oy);
      }
      if (dl.toY !== false) {
        svgParts.push(`<line x1="${fmtNum(sx)}" y1="${fmtNum(sy)}" x2="${fmtNum(ox)}" y2="${fmtNum(sy)}" stroke="#000" stroke-width="1.1" stroke-dasharray="3,3"/>`);
        addSegObstacle(sx, sy, ox, sy);
      }
    }
  }

  // Segments
  const pendingCurveLabels = [];
  if (Array.isArray(panel.segments)) {
    for (const seg of panel.segments) {
      const sx1 = toX(seg.x1);
      const sy1 = toY(seg.y1);
      const sx2 = toX(seg.x2);
      const sy2 = toY(seg.y2);
      const sw = seg.strokeWidth || 1.5;
      const dash = seg.dash ? ` stroke-dasharray="4,3"` : "";
      svgParts.push(`<line x1="${fmtNum(sx1)}" y1="${fmtNum(sy1)}" x2="${fmtNum(sx2)}" y2="${fmtNum(sy2)}" stroke="#000" stroke-width="${sw}"${dash}/>`);
      addSegObstacle(sx1, sy1, sx2, sy2);
      if (seg.label) {
        pendingCurveLabels.push({ x: (sx1 + sx2) / 2, y: (sy1 + sy2) / 2, text: seg.label, dx: seg.dx, dy: seg.dy });
      }
    }
  }

  // Lines
  if (Array.isArray(panel.lines)) {
    for (const ln of panel.lines) {
      const sw = ln.strokeWidth || 1.6;
      const dash = ln.dash ? ` stroke-dasharray="4,3"` : "";
      let pts = [];
      if (typeof ln.xVert === "number") {
        const xv = ln.xVert;
        if (xv >= xMin && xv <= xMax) {
          pts = [[xv, yMin], [xv, yMax]];
        }
      } else {
        const m = ln.m !== undefined ? ln.m : 0;
        const b = ln.b !== undefined ? ln.b : 0;
        const lxMin = ln.xMin !== undefined ? Math.max(xMin, ln.xMin) : xMin;
        const lxMax = ln.xMax !== undefined ? Math.min(xMax, ln.xMax) : xMax;
        const candidates = [];
        const yAtMin = m * lxMin + b;
        if (yAtMin >= yMin - 1e-7 && yAtMin <= yMax + 1e-7) candidates.push([lxMin, yAtMin]);
        const yAtMax = m * lxMax + b;
        if (yAtMax >= yMin - 1e-7 && yAtMax <= yMax + 1e-7) candidates.push([lxMax, yAtMax]);
        if (Math.abs(m) > 1e-9) {
          const xAtYMin = (yMin - b) / m;
          if (xAtYMin > lxMin + 1e-7 && xAtYMin < lxMax - 1e-7) candidates.push([xAtYMin, yMin]);
          const xAtYMax = (yMax - b) / m;
          if (xAtYMax > lxMin + 1e-7 && xAtYMax < lxMax - 1e-7) candidates.push([xAtYMax, yMax]);
        }
        candidates.sort((a, c) => a[0] - c[0]);
        if (candidates.length >= 2) {
          pts = [candidates[0], candidates[candidates.length - 1]];
        }
      }
      if (pts.length === 2) {
        const sx1 = toX(pts[0][0]);
        const sy1 = toY(pts[0][1]);
        const sx2 = toX(pts[1][0]);
        const sy2 = toY(pts[1][1]);
        svgParts.push(`<line x1="${fmtNum(sx1)}" y1="${fmtNum(sy1)}" x2="${fmtNum(sx2)}" y2="${fmtNum(sy2)}" stroke="#000" stroke-width="${sw}"${dash}/>`);
        addSegObstacle(sx1, sy1, sx2, sy2);
        if (ln.label) {
          const atStart = ln.labelAt === "start";
          const ax = atStart ? sx1 : sx2;
          const ay = atStart ? sy1 : sy2;
          pendingCurveLabels.push({ x: ax, y: ay, text: ln.label, dx: ln.dx, dy: ln.dy });
        }
      }
    }
  }

  // Quadratics
  if (Array.isArray(panel.quadratics)) {
    for (const q of panel.quadratics) {
      const a = q.a;
      const h = q.h || 0;
      const k = q.k || 0;
      const qxMin = q.xMin !== undefined ? Math.max(xMin, q.xMin) : xMin;
      const qxMax = q.xMax !== undefined ? Math.min(xMax, q.xMax) : xMax;
      const N = 120;
      let segPts = [];
      const segmentsList = [];
      for (let i = 0; i <= N; i++) {
        const x = qxMin + ((qxMax - qxMin) * i) / N;
        const y = a * (x - h) * (x - h) + k;
        if (y >= yMin && y <= yMax) {
          segPts.push([toX(x), toY(y)]);
        } else if (segPts.length > 0) {
          segmentsList.push(segPts);
          segPts = [];
        }
      }
      if (segPts.length > 0) segmentsList.push(segPts);
      const sw = q.strokeWidth || 1.6;
      const dash = q.dash ? ` stroke-dasharray="4,3"` : "";
      let firstPt = null;
      let lastPt = null;
      for (const sp of segmentsList) {
        if (sp.length < 2) continue;
        if (!firstPt) firstPt = sp[0];
        lastPt = sp[sp.length - 1];
        const dStr = sp.map((p, idx) => `${idx === 0 ? "M" : "L"}${fmtNum(p[0])},${fmtNum(p[1])}`).join(" ");
        svgParts.push(`<path d="${dStr}" fill="none" stroke="#000" stroke-width="${sw}"${dash}/>`);
        for (let i = 0; i < sp.length - 1; i += 2) {
          const p1 = sp[i];
          const p2 = sp[Math.min(i + 2, sp.length - 1)];
          addSegObstacle(p1[0], p1[1], p2[0], p2[1]);
        }
      }
      if (q.label && (firstPt || lastPt)) {
        const pt = q.labelAt === "start" ? firstPt : lastPt;
        pendingCurveLabels.push({ x: pt[0], y: pt[1], text: q.label, dx: q.dx, dy: q.dy });
      }
    }
  }

  // Hyperbolas
  if (Array.isArray(panel.hyperbolas)) {
    for (const hyp of panel.hyperbolas) {
      const k = hyp.k;
      const sw = hyp.strokeWidth || 1.6;
      const dash = hyp.dash ? ` stroke-dasharray="4,3"` : "";
      const branches = [];
      if (!hyp.positiveOnly && xMin < -1e-4) {
        branches.push([xMin, Math.min(xMax, -1e-4), "neg"]);
      }
      if (!hyp.negativeOnly && xMax > 1e-4) {
        branches.push([Math.max(xMin, 1e-4), xMax, "pos"]);
      }
      const branchEnds = {};
      for (const [bMin, bMax, bTag] of branches) {
        const N = 100;
        let pts = [];
        for (let i = 0; i <= N; i++) {
          const x = bMin + ((bMax - bMin) * i) / N;
          const y = k / x;
          if (y >= yMin && y <= yMax) {
            pts.push([toX(x), toY(y)]);
          }
        }
        if (pts.length >= 2) {
          branchEnds[bTag] = { start: pts[0], end: pts[pts.length - 1], mid: pts[Math.floor(pts.length / 2)] };
          const dStr = pts.map((p, idx) => `${idx === 0 ? "M" : "L"}${fmtNum(p[0])},${fmtNum(p[1])}`).join(" ");
          svgParts.push(`<path d="${dStr}" fill="none" stroke="#000" stroke-width="${sw}"${dash}/>`);
          for (let i = 0; i < pts.length - 1; i += 2) {
            const p1 = pts[i];
            const p2 = pts[Math.min(i + 2, pts.length - 1)];
            addSegObstacle(p1[0], p1[1], p2[0], p2[1]);
          }
        }
      }
      if (hyp.label) {
        if (Array.isArray(hyp.leaderTo) && Array.isArray(hyp.labelCoord)) {
          const tx = toX(hyp.leaderTo[0]);
          const ty = toY(hyp.leaderTo[1]);
          const lx = toX(hyp.labelCoord[0]);
          const ly = toY(hyp.labelCoord[1]);
          const rendered = renderRichLabelSVG(lx, ly, hyp.label, fontSize, true);
          obstacles.boxes.push(rendered.box);
          labelSvgParts.push(rendered.svg);
          const startX = lx + rendered.box.w / 2 + 2;
          const startY = ly + 2;
          const ctrlX = (startX + tx) / 2 + 4;
          const ctrlY = Math.max(startY, ty) + 10;
          svgParts.push(`<path d="M${fmtNum(startX)},${fmtNum(startY)} Q${fmtNum(ctrlX)},${fmtNum(ctrlY)} ${fmtNum(tx)},${fmtNum(ty)}" fill="none" stroke="#000" stroke-width="1"/>`);
          const ang = Math.atan2(ty - ctrlY, tx - ctrlX);
          const a1x = tx - 6 * Math.cos(ang - 0.45);
          const a1y = ty - 6 * Math.sin(ang - 0.45);
          const a2x = tx - 6 * Math.cos(ang + 0.45);
          const a2y = ty - 6 * Math.sin(ang + 0.45);
          svgParts.push(`<polygon points="${fmtNum(tx)},${fmtNum(ty)} ${fmtNum(a1x)},${fmtNum(a1y)} ${fmtNum(a2x)},${fmtNum(a2y)}" fill="#000"/>`);
          addSegObstacle(startX, startY, tx, ty);
        } else {
          let anchor = null;
          if (hyp.labelPos === "q3_left" && branchEnds.neg) anchor = branchEnds.neg.mid;
          else if (hyp.labelPos === "q3_bottom" && branchEnds.neg) anchor = branchEnds.neg.end;
          else if (branchEnds.pos) anchor = branchEnds.pos.start;
          else if (branchEnds.neg) anchor = branchEnds.neg.start;
          if (anchor) {
            pendingCurveLabels.push({ x: anchor[0], y: anchor[1], text: hyp.label, dx: hyp.dx, dy: hyp.dy });
          }
        }
      }
    }
  }

  // Polylines
  if (Array.isArray(panel.polylines)) {
    for (const pl of panel.polylines) {
      if (!Array.isArray(pl.points) || pl.points.length < 2) continue;
      const sw = pl.strokeWidth || 1.6;
      const dash = pl.dash ? ` stroke-dasharray="4,3"` : "";
      const pts = pl.points.map(([x, y]) => [toX(x), toY(y)]);
      const dStr = pts.map((p, idx) => `${idx === 0 ? "M" : "L"}${fmtNum(p[0])},${fmtNum(p[1])}`).join(" ");
      svgParts.push(`<path d="${dStr}" fill="none" stroke="#000" stroke-width="${sw}"${dash}/>`);
      for (let i = 0; i < pts.length - 1; i++) {
        addSegObstacle(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
      }
    }
  }

  // Points (dots first)
  if (Array.isArray(panel.points)) {
    for (const pt of panel.points) {
      const sx = toX(pt.x);
      const sy = toY(pt.y);
      const r = pt.r || 3;
      if (pt.dot !== false) {
        svgParts.push(`<circle cx="${fmtNum(sx)}" cy="${fmtNum(sy)}" r="${r}" fill="#000"/>`);
        obstacles.points.push({ x: sx, y: sy, r });
      } else {
        obstacles.points.push({ x: sx, y: sy, r: 1.5 });
      }
    }
  }

  const bounds = { minX: px0 + 2, minY: py0 + 2, maxX: px0 + pw - 2, maxY: py0 + ph - 2 };

  // Axis labels x, y, O
  if (xAxisVisible && axes.xLabel !== "") {
    const xl = axes.xLabel || "x";
    const res = chooseBestLabelPos(plotX + plotW + 2, oy + 14, xl, fontSize, true, obstacles, 0, 0, bounds);
    labelSvgParts.push(res.svg);
  }
  if (yAxisVisible && axes.yLabel !== "") {
    const yl = axes.yLabel || "y";
    const res = chooseBestLabelPos(ox - 13, plotY - 2, yl, fontSize, true, obstacles, 0, 0, bounds);
    labelSvgParts.push(res.svg);
  }
  if (axes.showOrigin !== false && xAxisVisible && yAxisVisible) {
    const ol = axes.originLabel || "O";
    const res = chooseBestLabelPos(ox, oy, ol, fontSize, false, obstacles, -11, 13, bounds);
    labelSvgParts.push(res.svg);
  }

  // Ticks
  if (panel.ticks) {
    if (Array.isArray(panel.ticks.x)) {
      for (const tk of panel.ticks.x) {
        const val = typeof tk === "object" ? tk.val : tk;
        const lbl = typeof tk === "object" && tk.label !== undefined ? tk.label : String(val);
        const dx = typeof tk === "object" ? tk.dx : undefined;
        const dy = typeof tk === "object" ? tk.dy : undefined;
        const sx = toX(val);
        svgParts.push(`<line x1="${fmtNum(sx)}" y1="${fmtNum(oy - 3)}" x2="${fmtNum(sx)}" y2="${fmtNum(oy + 3)}" stroke="#000" stroke-width="1"/>`);
        const res = chooseBestLabelPos(sx, oy, lbl, fontSize - 1, false, obstacles, dx !== undefined ? dx : 0, dy !== undefined ? dy : 14, bounds);
        labelSvgParts.push(res.svg);
      }
    }
    if (Array.isArray(panel.ticks.y)) {
      for (const tk of panel.ticks.y) {
        const val = typeof tk === "object" ? tk.val : tk;
        const lbl = typeof tk === "object" && tk.label !== undefined ? tk.label : String(val);
        const dx = typeof tk === "object" ? tk.dx : undefined;
        const dy = typeof tk === "object" ? tk.dy : undefined;
        const sy = toY(val);
        svgParts.push(`<line x1="${fmtNum(ox - 3)}" y1="${fmtNum(sy)}" x2="${fmtNum(ox + 3)}" y2="${fmtNum(sy)}" stroke="#000" stroke-width="1"/>`);
        if (typeof tk === "object" && tk.leader) {
          const lx = ox + (dx !== undefined ? dx : -28);
          const ly = sy + (dy !== undefined ? dy : 14);
          const rendered = renderRichLabelSVG(lx, ly, lbl, fontSize - 1, /[a-zA-Z]/.test(lbl));
          obstacles.boxes.push(rendered.box);
          labelSvgParts.push(rendered.svg);
          const sX = lx + rendered.box.w / 2 + 1;
          const sY = ly - 2;
          const cX = (sX + ox) / 2;
          const cY = (sY + sy) / 2 + 4;
          svgParts.push(`<path d="M${fmtNum(sX)},${fmtNum(sY)} Q${fmtNum(cX)},${fmtNum(cY)} ${fmtNum(ox - 2)},${fmtNum(sy + 1)}" fill="none" stroke="#000" stroke-width="0.9"/>`);
          const ang = Math.atan2(sy + 1 - cY, ox - 2 - cX);
          svgParts.push(`<polygon points="${fmtNum(ox - 2)},${fmtNum(sy + 1)} ${fmtNum(ox - 2 - 5 * Math.cos(ang - 0.45))},${fmtNum(sy + 1 - 5 * Math.sin(ang - 0.45))} ${fmtNum(ox - 2 - 5 * Math.cos(ang + 0.45))},${fmtNum(sy + 1 - 5 * Math.sin(ang + 0.45))}" fill="#000"/>`);
        } else {
          const res = chooseBestLabelPos(ox, sy, lbl, fontSize - 1, /[a-zA-Z]/.test(lbl), obstacles, dx !== undefined ? dx : -14, dy !== undefined ? dy : 0, bounds);
          labelSvgParts.push(res.svg);
        }
      }
    }
  }

  // Point labels
  if (Array.isArray(panel.points)) {
    for (const pt of panel.points) {
      if (!pt.label) continue;
      const sx = toX(pt.x);
      const sy = toY(pt.y);
      if (Array.isArray(pt.leaderTo)) {
        const lx = toX(pt.leaderTo[0]);
        const ly = toY(pt.leaderTo[1]);
        const rendered = renderRichLabelSVG(lx, ly, pt.label, fontSize, pt.italic !== false);
        obstacles.boxes.push(rendered.box);
        labelSvgParts.push(rendered.svg);
        const sX = lx;
        const sY = ly + rendered.box.h / 2 + 1;
        svgParts.push(`<line x1="${fmtNum(sX)}" y1="${fmtNum(sY)}" x2="${fmtNum(sx - 2)}" y2="${fmtNum(sy - 2)}" stroke="#000" stroke-width="0.9"/>`);
        const ang = Math.atan2(sy - 2 - sY, sx - 2 - sX);
        svgParts.push(`<polygon points="${fmtNum(sx - 2)},${fmtNum(sy - 2)} ${fmtNum(sx - 2 - 5 * Math.cos(ang - 0.45))},${fmtNum(sy - 2 - 5 * Math.sin(ang - 0.45))} ${fmtNum(sx - 2 - 5 * Math.cos(ang + 0.45))},${fmtNum(sy - 2 - 5 * Math.sin(ang + 0.45))}" fill="#000"/>`);
      } else {
        const res = chooseBestLabelPos(sx, sy, pt.label, fontSize, pt.italic !== false, obstacles, pt.dx, pt.dy, bounds);
        labelSvgParts.push(res.svg);
      }
    }
  }

  // Curve equation labels
  for (const cl of pendingCurveLabels) {
    const res = chooseBestLabelPos(cl.x, cl.y, cl.text, fontSize, true, obstacles, cl.dx, cl.dy, bounds);
    labelSvgParts.push(res.svg);
  }

  // Extra free labels
  if (Array.isArray(panel.labels)) {
    for (const lb of panel.labels) {
      const sx = toX(lb.x);
      const sy = toY(lb.y);
      const res = chooseBestLabelPos(sx, sy, lb.text, fontSize, lb.italic !== false, obstacles, lb.dx, lb.dy, bounds);
      labelSvgParts.push(res.svg);
    }
  }

  return svgParts.join("\n") + "\n" + labelSvgParts.join("\n");
}

function drawCoordPlaneK28A(input) {
  if (!input || typeof input !== "object") {
    throw new Error("Invalid input for drawCoordPlaneK28A.");
  }

  // Multi-panel 5-choice grid (with optional top main graph)
  if (Array.isArray(input.panels) && input.panels.length > 0) {
    const totalW = 420;
    const cols = 3;
    const cellW = 136;
    const cellH = 138;
    const gapX = 6;
    const gapY = 10;
    let curY = 6;
    const out = [];

    if (input.main) {
      const mainW = 210;
      const mainH = 175;
      const mainX = (totalW - mainW) / 2;
      out.push(renderPanelK28A(input.main, mainX, curY, mainW, mainH, false));
      curY += mainH + 10;
    }

    const titles = ["①", "②", "③", "④", "⑤"];
    for (let i = 0; i < input.panels.length; i++) {
      const p = Object.assign({}, input.panels[i]);
      if (!p.title) p.title = titles[i] || `(${i + 1})`;
      const r = Math.floor(i / cols);
      const c = i % cols;
      const px = c * (cellW + gapX);
      const py = curY + r * (cellH + gapY);
      out.push(renderPanelK28A(p, px, py, cellW, cellH, true));
    }
    const rows = Math.ceil(input.panels.length / cols);
    const totalH = curY + rows * cellH + (rows - 1) * gapY + 8;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${totalW}" height="${totalH}" viewBox="0 0 ${totalW} ${totalH}"><rect width="100%" height="100%" fill="#fff"/>${out.join("\n")}</svg>`;
  }

  // Single panel (with optional bogiBox below)
  const w = input.width || 380;
  const graphH = input.height || (input.bogiBox ? 250 : 320);
  const out = [];
  out.push(renderPanelK28A(input, 20, 6, w - 40, graphH, false));

  let totalH = graphH + 14;
  if (input.bogiBox && Array.isArray(input.bogiBox.items)) {
    const boxX = 16;
    const boxY = graphH + 16;
    const boxW = w - 32;
    const items = input.bogiBox.items;
    const rows = Math.ceil(items.length / 2);
    const rowH = 44;
    const boxH = 34 + rows * rowH + 10;
    const title = input.bogiBox.title || "<보기>";
    out.push(`<rect x="${boxX}" y="${boxY}" width="${boxW}" height="${boxH}" fill="none" stroke="#000" stroke-width="1.1"/>`);
    out.push(`<text x="${boxX + 18}" y="${boxY + 24}" font-family="Malgun Gothic, sans-serif" font-size="14" fill="#000">${escXml(title)}</text>`);
    for (let i = 0; i < items.length; i++) {
      const r = Math.floor(i / 2);
      const c = i % 2;
      const cellX = boxX + 20 + c * (boxW / 2 - 10);
      const cellY = boxY + 52 + r * rowH;
      const it = items[i];
      out.push(`<text x="${cellX}" y="${cellY + 5}" font-family="Malgun Gothic, serif" font-size="14" fill="#000">${escXml(it.mark)}</text>`);
      const exprInfo = measureRichLabel(it.expr, 14);
      const exprRendered = renderRichLabelSVG(cellX + 36 + exprInfo.w / 2, cellY, it.expr, 14, true);
      out.push(exprRendered.svg);
    }
    totalH = boxY + boxH + 10;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${totalH}" viewBox="0 0 ${w} ${totalH}"><rect width="100%" height="100%" fill="#fff"/>${out.join("\n")}</svg>`;
}

function drawNumberLineSubdivK28A(input) {
  if (!input || !Array.isArray(input.range) || input.range.length !== 2) {
    throw new Error("range [min, max] is required for drawNumberLineSubdivK28A.");
  }
  const [minVal, maxVal] = input.range;
  if (!(minVal < maxVal)) throw new Error("Invalid range in drawNumberLineSubdivK28A.");
  const step = input.step || 1;
  const w = input.width || 410;
  const h = 115;
  const padL = 34;
  const padR = 34;
  const lineY = 58;
  const usableW = w - padL - padR;
  const toX = (v) => padL + ((v - minVal) / (maxVal - minVal)) * usableW;

  const svg = [];
  // Main axis line with both arrows
  const xStart = padL - 16;
  const xEnd = w - padR + 16;
  svg.push(`<line x1="${fmtNum(xStart)}" y1="${lineY}" x2="${fmtNum(xEnd)}" y2="${lineY}" stroke="#000" stroke-width="1.6"/>`);
  svg.push(`<polygon points="${fmtNum(xStart - 5)},${lineY} ${fmtNum(xStart + 5)},${lineY - 3.6} ${fmtNum(xStart + 5)},${lineY + 3.6}" fill="#000"/>`);
  svg.push(`<polygon points="${fmtNum(xEnd + 5)},${lineY} ${fmtNum(xEnd - 5)},${lineY - 3.6} ${fmtNum(xEnd - 5)},${lineY + 3.6}" fill="#000"/>`);

  // Integer ticks and numbers
  for (let v = minVal; v <= maxVal + 1e-9; v += step) {
    const sx = toX(v);
    svg.push(`<line x1="${fmtNum(sx)}" y1="${lineY - 6}" x2="${fmtNum(sx)}" y2="${lineY + 6}" stroke="#000" stroke-width="1.2"/>`);
    const labelStr = v < 0 ? `−${Math.abs(v)}` : String(v);
    svg.push(`<text x="${fmtNum(sx)}" y="${lineY + 25}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#000">${labelStr}</text>`);
  }

  // Subdivisions with equal-part arcs and tick marks
  if (Array.isArray(input.subdivisions)) {
    for (const sub of input.subdivisions) {
      const parts = sub.parts || 2;
      const tCount = sub.tickCount || 2;
      for (let k = 0; k < parts; k++) {
        const v1 = sub.from + ((sub.to - sub.from) * k) / parts;
        const v2 = sub.from + ((sub.to - sub.from) * (k + 1)) / parts;
        const x1 = toX(v1);
        const x2 = toX(v2);
        const xm = (x1 + x2) / 2;
        const arcH = 9;
        if (k > 0) {
          svg.push(`<line x1="${fmtNum(x1)}" y1="${lineY - 3.5}" x2="${fmtNum(x1)}" y2="${lineY + 3.5}" stroke="#000" stroke-width="1"/>`);
        }
        svg.push(`<path d="M${fmtNum(x1)},${lineY} Q${fmtNum(xm)},${fmtNum(lineY - arcH * 1.8)} ${fmtNum(x2)},${lineY}" fill="none" stroke="#000" stroke-width="0.9"/>`);
        // Equal length tick marks on top of the arc
        const topY = lineY - arcH * 0.9;
        const spacing = 2.4;
        for (let t = 0; t < tCount; t++) {
          const offset = (t - (tCount - 1) / 2) * spacing;
          svg.push(`<line x1="${fmtNum(xm + offset)}" y1="${fmtNum(topY - 3.5)}" x2="${fmtNum(xm + offset)}" y2="${fmtNum(topY + 3.5)}" stroke="#000" stroke-width="0.9"/>`);
        }
      }
    }
  }

  // Points and point labels
  if (Array.isArray(input.points)) {
    for (const pt of input.points) {
      const sx = toX(pt.value);
      svg.push(`<circle cx="${fmtNum(sx)}" cy="${lineY}" r="3.4" fill="#000"/>`);
      if (pt.label) {
        const ly = lineY - 20 + (pt.dy || 0);
        const lx = sx + (pt.dx || 0);
        svg.push(`<text x="${fmtNum(lx)}" y="${fmtNum(ly)}" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="15" fill="#000">${escXml(pt.label)}</text>`);
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="#fff"/>${svg.join("\n")}</svg>`;
}

function drawParabolaTunnelK28A(input) {
  if (!input || !(input.span > 0) || !(input.centerHeight > 0)) {
    throw new Error("Valid span and centerHeight are required for drawParabolaTunnelK28A.");
  }
  const span = input.span;
  const H = input.centerHeight;
  const xOff = input.offsetX;
  const half = span / 2;
  if (!(xOff > 0 && xOff < half)) {
    throw new Error("offsetX must be between 0 and span/2.");
  }

  const w = input.width || 390;
  const h = 235;
  const baseY = 158;
  const cx = w / 2 - 8;
  const archHalfPx = 132;
  const archHeightPx = 92;

  const toX = (x) => cx + (x / half) * archHalfPx;
  const toY = (y) => baseY - (y / H) * archHeightPx;
  const parabolaY = (x) => H * (1 - (x * x) / (half * half));

  const svg = [];

  // Background ground line
  svg.push(`<line x1="${fmtNum(cx - archHalfPx - 22)}" y1="${baseY}" x2="${fmtNum(cx + archHalfPx + 22)}" y2="${baseY}" stroke="#000" stroke-width="1.2"/>`);

  // Outer and inner arch curves (tunnel cross-hatched rim)
  const N = 80;
  const innerPts = [];
  const outerPts = [];
  const rimThick = 9;
  for (let i = 0; i <= N; i++) {
    const x = -half + (span * i) / N;
    const y = parabolaY(x);
    const sx = toX(x);
    const sy = toY(y);
    innerPts.push([sx, sy]);
    // Normal outward approximation
    const dydx = (-2 * H * x) / (half * half);
    const slopePx = -dydx * (archHeightPx / H) / (archHalfPx / half);
    const nx = -slopePx;
    const ny = -1;
    const nLen = Math.hypot(nx, ny) || 1;
    outerPts.push([sx + (nx / nLen) * rimThick, sy + (ny / nLen) * rimThick]);
  }

  // Rim polygon with light gray fill and cross-hatch ticks
  const rimPoly = innerPts.concat(outerPts.slice().reverse()).map((p) => `${fmtNum(p[0])},${fmtNum(p[1])}`).join(" ");
  svg.push(`<polygon points="${rimPoly}" fill="#d9d9d9" stroke="#000" stroke-width="1.4"/>`);
  for (let i = 2; i < N; i += 3) {
    svg.push(`<line x1="${fmtNum(innerPts[i][0])}" y1="${fmtNum(innerPts[i][1])}" x2="${fmtNum(outerPts[i + 1][0])}" y2="${fmtNum(outerPts[i + 1][1])}" stroke="#000" stroke-width="0.8"/>`);
    svg.push(`<line x1="${fmtNum(innerPts[i + 1][0])}" y1="${fmtNum(innerPts[i + 1][1])}" x2="${fmtNum(outerPts[i][0])}" y2="${fmtNum(outerPts[i][1])}" stroke="#000" stroke-width="0.8"/>`);
  }

  // Center height vertical segment & dashed dimension arc
  const topY = toY(H);
  svg.push(`<line x1="${fmtNum(cx)}" y1="${fmtNum(topY)}" x2="${fmtNum(cx)}" y2="${baseY}" stroke="#000" stroke-width="1.2"/>`);
  const chMidY = (topY + baseY) / 2;
  svg.push(`<path d="M${fmtNum(cx)},${fmtNum(topY)} Q${fmtNum(cx + 28)},${fmtNum(chMidY)} ${fmtNum(cx)},${baseY}" fill="none" stroke="#000" stroke-width="1" stroke-dasharray="3,3"/>`);
  const chLabel = input.centerHeightLabel || `${H} m`;
  const chW = measurePlainText(chLabel, 14) + 6;
  svg.push(`<rect x="${fmtNum(cx + 15 - chW / 2)}" y="${fmtNum(chMidY - 9)}" width="${fmtNum(chW)}" height="18" fill="#fff"/>`);
  svg.push(`<text x="${fmtNum(cx + 17)}" y="${fmtNum(chMidY + 5)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#000">${escXml(chLabel)}</text>`);

  // Target height at offsetX
  const yTarget = parabolaY(xOff);
  const sxOff = toX(xOff);
  const syTarget = toY(yTarget);
  svg.push(`<line x1="${fmtNum(sxOff)}" y1="${fmtNum(syTarget)}" x2="${fmtNum(sxOff)}" y2="${baseY}" stroke="#000" stroke-width="1.2"/>`);
  const thMidY = (syTarget + baseY) / 2;
  svg.push(`<path d="M${fmtNum(sxOff)},${fmtNum(syTarget)} Q${fmtNum(sxOff + 14)},${fmtNum(thMidY)} ${fmtNum(sxOff)},${baseY}" fill="none" stroke="#000" stroke-width="1" stroke-dasharray="3,3"/>`);

  // Target height label with curved leader arrow
  const thLabel = input.targetHeightLabel || "h m";
  const thLabelX = sxOff + 36;
  const thLabelY = syTarget - 26;
  const thRendered = renderRichLabelSVG(thLabelX, thLabelY, thLabel, 14, true);
  svg.push(thRendered.svg);
  const arrowEndX = sxOff + 8;
  const arrowEndY = thMidY + 2;
  const ctrlX = thLabelX + 4;
  const ctrlY = thMidY - 4;
  svg.push(`<path d="M${fmtNum(thLabelX + 2)},${fmtNum(thLabelY + 9)} Q${fmtNum(ctrlX)},${fmtNum(ctrlY)} ${fmtNum(arrowEndX)},${fmtNum(arrowEndY)}" fill="none" stroke="#000" stroke-width="1"/>`);
  const ang = Math.atan2(arrowEndY - ctrlY, arrowEndX - ctrlX);
  svg.push(`<polygon points="${fmtNum(arrowEndX)},${fmtNum(arrowEndY)} ${fmtNum(arrowEndX - 5.5 * Math.cos(ang - 0.45))},${fmtNum(arrowEndY - 5.5 * Math.sin(ang - 0.45))} ${fmtNum(arrowEndX - 5.5 * Math.cos(ang + 0.45))},${fmtNum(arrowEndY - 5.5 * Math.sin(ang + 0.45))}" fill="#000"/>`);

  // Horizontal offsetX dimension arc (from center to sxOff)
  const offMidX = (cx + sxOff) / 2;
  svg.push(`<path d="M${fmtNum(cx)},${baseY} Q${fmtNum(offMidX)},${fmtNum(baseY + 28)} ${fmtNum(sxOff)},${baseY}" fill="none" stroke="#000" stroke-width="1" stroke-dasharray="3,3"/>`);
  const offLabel = input.offsetXLabel || `${xOff} m`;
  const offW = measurePlainText(offLabel, 14) + 6;
  svg.push(`<rect x="${fmtNum(offMidX - offW / 2)}" y="${fmtNum(baseY + 6)}" width="${fmtNum(offW)}" height="18" fill="#fff"/>`);
  svg.push(`<text x="${fmtNum(offMidX)}" y="${fmtNum(baseY + 20)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#000">${escXml(offLabel)}</text>`);

  // Full span dimension arc (from left foot to right foot)
  const leftFootX = toX(-half);
  const rightFootX = toX(half);
  svg.push(`<path d="M${fmtNum(leftFootX)},${baseY} Q${fmtNum(cx)},${fmtNum(baseY + 78)} ${fmtNum(rightFootX)},${baseY}" fill="none" stroke="#000" stroke-width="1" stroke-dasharray="3,3"/>`);
  const spanLabel = input.spanLabel || `${span} m`;
  const spanW = measurePlainText(spanLabel, 14) + 8;
  svg.push(`<rect x="${fmtNum(cx - spanW / 2)}" y="${fmtNum(baseY + 32)}" width="${fmtNum(spanW)}" height="18" fill="#fff"/>`);
  svg.push(`<text x="${fmtNum(cx)}" y="${fmtNum(baseY + 46)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#000">${escXml(spanLabel)}</text>`);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="#fff"/>${svg.join("\n")}</svg>`;
}

const NEW_TOOLS = {
  drawCoordPlaneK28A,
  drawNumberLineSubdivK28A,
  drawParabolaTunnelK28A
};

module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();


  return module.exports;
})();

const CIRCLED = ['①', '②', '③', '④', '⑤'];

function randInt(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a || 1; }
function lcm(a, b) { return Math.abs(a * b) / gcd(a, b); }
function fmtNum(n) { return Number.isInteger(n) ? String(n) : String(Number(n.toFixed(4))); }
function fmtSigned(n) { return n === 0 ? '' : (n > 0 ? '+' + n : String(n)); }
function fracTex(n, d) {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(Math.abs(n), d);
  n /= g; d /= g;
  if (d === 1) return String(n);
  return (n < 0 ? '-' : '') + `\\dfrac{${Math.abs(n)}}{${d}}`;
}
function makeMC(correct, pool) {
  const uniq = [];
  const seen = new Set([String(correct)]);
  for (const item of pool) {
    const s = String(item);
    if (!seen.has(s)) { seen.add(s); uniq.push(s); if (uniq.length === 4) break; }
  }
  if (uniq.length < 4) {
    const mNum = String(correct).match(/^\$(-?\d+)\$$/);
    if (mNum) {
      const base = Number(mNum[1]);
      for (const off of [1, -1, 2, -2, 3, -3, 4, -4]) {
        const cand = `$${base + off}$`;
        if (!seen.has(cand)) { seen.add(cand); uniq.push(cand); if (uniq.length === 4) break; }
      }
    }
  }
  const all = shuffle([String(correct), ...uniq]);
  return { choices: all, answer: CIRCLED[all.indexOf(String(correct))] };
}
function makeMcChoices(ans, cands, wrapDollar) {
  const fmt = x => wrapDollar ? `$${x}$` : String(x);
  return makeMC(fmt(ans), cands.map(fmt));
}


function figTwoLinesOneTrans(angDeg, labels8, opts = {}) {
  const rad = (angDeg * Math.PI) / 180;
  const cx = 100, cy = 47.5;
  const lLabel = opts.lLabel !== undefined ? opts.lLabel : 'l';
  const mLabel = opts.mLabel !== undefined ? opts.mLabel : 'm';
  const nLabel = opts.nLabel !== undefined ? opts.nLabel : 'n';
  const lAng = opts.lAng || 0;
  const mAng = opts.mAng || 0;
  const angles = [];
  const addAng = (v, r1, r2, lbl) => {
    if (lbl) angles.push({ vertex: v, ray1: r1, ray2: r2, label: lbl, radius: 22 });
  };
  addAng('P', lAng, angDeg, labels8[0]);
  addAng('P', angDeg, 180 + lAng, labels8[1]);
  addAng('P', 180 + lAng, 180 + angDeg, labels8[2]);
  addAng('P', 180 + angDeg, 360 + lAng, labels8[3]);
  addAng('Q', mAng, angDeg, labels8[4]);
  addAng('Q', angDeg, 180 + mAng, labels8[5]);
  addAng('Q', 180 + mAng, 180 + angDeg, labels8[6]);
  addAng('Q', 180 + angDeg, 360 + mAng, labels8[7]);
  return drawParallelSceneP22({
    lines: [
      { id: 'l', p1: [0, 95], angle: lAng, extend: [15, 215], label: lLabel, labelSide: 'right' },
      { id: 'm', p1: [0, 0], angle: mAng, extend: [15, 215], label: mLabel, labelSide: 'right' },
      { id: 't', p1: [cx, cy], angle: angDeg, extend: [82, 82], label: nLabel, labelSide: 'right' }
    ],
    points: { P: { type: 'intersect', l1: 'l', l2: 't' }, Q: { type: 'intersect', l1: 'm', l2: 't' } },
    angles
  });
}

function figZigzag1(aDeg, bDeg, lblA, lblB, lblC, opts = {}) {
  const h1 = 48, h2 = 47;
  const xB = 120;
  const xA = xB - h1 / Math.tan((aDeg * Math.PI) / 180);
  const xC = xB - h2 / Math.tan((bDeg * Math.PI) / 180);
  const A = [xA, 95], B = [xB, 47], C = [xC, 0];
  const angles = [];
  if (lblA) angles.push({ vertex: 'A', ray1: rayDeg(A, B), ray2: 0, label: lblA, radius: 22 });
  if (lblC) angles.push({ vertex: 'C', ray1: 0, ray2: rayDeg(C, B), label: lblC, radius: 22 });
  if (lblB) angles.push({ vertex: 'B', ray1: rayDeg(B, A), ray2: 360 + rayDeg(B, C), label: lblB, radius: 20 });
  return drawParallelSceneP22({
    lines: [
      { id: 'l', p1: [0, 95], angle: 0, extend: [15, 215], label: 'l', labelSide: 'right' },
      { id: 'm', p1: [0, 0], angle: 0, extend: [15, 215], label: 'm', labelSide: 'right' }
    ],
    points: { A, B, C },
    segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }],
    angles
  });
}

function figZigzag2(aTop, aMid, aBot, lblA, lblB, lblC, lblD, opts = {}) {
  const B = [125, 70];
  const A = [B[0] - 35 / Math.tan((aTop * Math.PI) / 180), 105];
  const C = [B[0] - 35 / Math.tan((aMid * Math.PI) / 180), 35];
  const D = [C[0] + 35 / Math.tan((aBot * Math.PI) / 180), 0];
  const angles = [];
  if (lblA) {
    if (opts.aObt) angles.push({ vertex: 'A', ray1: 180, ray2: 360 + rayDeg(A, B), label: lblA, radius: 22 });
    else angles.push({ vertex: 'A', ray1: rayDeg(A, B), ray2: 0, label: lblA, radius: 22 });
  }
  if (lblB) angles.push({ vertex: 'B', ray1: rayDeg(B, A), ray2: 360 + rayDeg(B, C), label: lblB, radius: 20 });
  if (lblC) angles.push({ vertex: 'C', ray1: rayDeg(C, D), ray2: rayDeg(C, B), label: lblC, radius: 20 });
  if (lblD) angles.push({ vertex: 'D', ray1: rayDeg(D, C), ray2: 180, label: lblD, radius: 22 });
  return drawParallelSceneP22({
    lines: [
      { id: 'l', p1: [0, 105], angle: 0, extend: [15, 220], label: 'l', labelSide: 'right' },
      { id: 'm', p1: [0, 0], angle: 0, extend: [15, 220], label: 'm', labelSide: 'right' }
    ],
    points: { A, B, C, D },
    segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'D' }],
    angles
  });
}

function figNumberLine(minV, maxV, pts) {
  const W = 340, H = 74, pad = 28;
  const xOf = v => pad + ((v - minV) / (maxV - minV)) * (W - 2 * pad);
  let ticks = '';
  for (let v = minV; v <= maxV; v++) {
    const x = xOf(v).toFixed(1);
    ticks += `<line x1="${x}" y1="32" x2="${x}" y2="42" stroke="#111" stroke-width="1.3"/>`;
    ticks += `<text x="${x}" y="58" text-anchor="middle" font-family="Times New Roman,serif" font-size="13" fill="#111">${v}</text>`;
  }
  let dots = '';
  (pts || []).forEach(p => {
    const x = xOf(p.val).toFixed(1);
    dots += `<circle cx="${x}" cy="37" r="4" fill="${p.open ? '#fff' : '#111'}" stroke="#111" stroke-width="1.5"/>`;
    if (p.label) dots += `<text x="${x}" y="22" text-anchor="middle" font-family="Times New Roman,serif" font-style="italic" font-size="14" fill="#111">${p.label}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/><line x1="12" y1="37" x2="${W-12}" y2="37" stroke="#111" stroke-width="1.6"/><polygon points="8,37 16,33 16,41" fill="#111"/><polygon points="${W-8},37 ${W-16},33 ${W-16},41" fill="#111"/>${ticks}${dots}</svg>`;
}

function figCoordPlane(range, items) {
  const W = 250, H = 250, pad = 24;
  const mapX = x => pad + ((x + range) / (2 * range)) * (W - 2 * pad);
  const mapY = y => H - pad - ((y + range) / (2 * range)) * (H - 2 * pad);
  let g = '';
  for (let i = -range; i <= range; i++) {
    const px = mapX(i).toFixed(1), py = mapY(i).toFixed(1);
    g += `<line x1="${px}" y1="${pad}" x2="${px}" y2="${H-pad}" stroke="#e2e8f0" stroke-width="1"/>`;
    g += `<line x1="${pad}" y1="${py}" x2="${W-pad}" y2="${py}" stroke="#e2e8f0" stroke-width="1"/>`;
  }
  const ox = mapX(0).toFixed(1), oy = mapY(0).toFixed(1);
  g += `<line x1="${pad-8}" y1="${oy}" x2="${W-pad+8}" y2="${oy}" stroke="#111" stroke-width="1.6"/>`;
  g += `<line x1="${ox}" y1="${H-pad+8}" x2="${ox}" y2="${pad-8}" stroke="#111" stroke-width="1.6"/>`;
  g += `<text x="${W-pad+12}" y="${oy+4}" font-family="Times New Roman,serif" font-style="italic" font-size="13">x</text>`;
  g += `<text x="${ox+4}" y="${pad-10}" font-family="Times New Roman,serif" font-style="italic" font-size="13">y</text>`;
  g += `<text x="${ox-9}" y="${oy+13}" font-family="Times New Roman,serif" font-size="12">O</text>`;
  (items || []).forEach(it => {
    if (it.type === 'point') {
      const px = mapX(it.x).toFixed(1), py = mapY(it.y).toFixed(1);
      g += `<circle cx="${px}" cy="${py}" r="4" fill="#111"/>`;
      if (it.label) g += `<text x="${Number(px)+7}" y="${Number(py)-6}" font-family="Times New Roman,serif" font-style="italic" font-size="13">${it.label}</text>`;
    } else if (it.type === 'line') {
      const x1 = -range, x2 = range;
      g += `<line x1="${mapX(x1).toFixed(1)}" y1="${mapY(it.a * x1).toFixed(1)}" x2="${mapX(x2).toFixed(1)}" y2="${mapY(it.a * x2).toFixed(1)}" stroke="#2563eb" stroke-width="2"/>`;
    } else if (it.type === 'poly') {
      const pts = it.pts.map(p => `${mapX(p[0]).toFixed(1)},${mapY(p[1]).toFixed(1)}`).join(' ');
      g += `<polygon points="${pts}" fill="rgba(37,99,235,0.12)" stroke="#111" stroke-width="1.6"/>`;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${g}</svg>`;
}

function figHistogram(bins, counts, title) {
  const W = 330, H = 200, ox = 44, oy = 165, cw = 42, maxC = Math.max(...counts, 5) + 2;
  const sy = 130 / maxC;
  let s = `<line x1="${ox}" y1="${oy}" x2="${ox + bins.length * cw + 14}" y2="${oy}" stroke="#111" stroke-width="1.6"/>`;
  s += `<line x1="${ox}" y1="${oy}" x2="${ox}" y2="20" stroke="#111" stroke-width="1.6"/>`;
  counts.forEach((c, i) => {
    const x = ox + i * cw, h = c * sy, y = oy - h;
    s += `<rect x="${x}" y="${y.toFixed(1)}" width="${cw}" height="${h.toFixed(1)}" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.4"/>`;
    s += `<text x="${x + cw/2}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="11" fill="#111">${c}</text>`;
  });
  bins.forEach((b, i) => {
    s += `<text x="${ox + i * cw + cw/2}" y="${oy + 16}" text-anchor="middle" font-size="11" fill="#111">${b}</text>`;
  });
  if (title) s += `<text x="${W/2}" y="14" text-anchor="middle" font-size="12" font-weight="bold" fill="#111">${title}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${s}</svg>`;
}


function fmtNum(n) {
  if (Math.abs(n - Math.round(n)) < 1e-9) return String(Math.round(n));
  return String(Number(n.toFixed(2)));
}
function fmtCoeff(a, v = 'x') {
  if (a === 1) return v;
  if (a === -1) return '-' + v;
  return a + v;
}
function fmtFracCoeff(num, den, v = 'x') {
  if (den < 0) { num = -num; den = -den; }
  const g = gcd(num, den);
  num /= g; den /= g;
  if (den === 1) return fmtCoeff(num, v);
  const sign = num < 0 ? '-' : '';
  return `${sign}\\dfrac{${Math.abs(num)}}{${den}}${v}`;
}
function _orig_figNumLineSub(minV, maxV, pts, subDiv = 1) {
  const W = 360, H = 78, pad = 26;
  const xOf = v => pad + ((v - minV) / (maxV - minV)) * (W - 2 * pad);
  let ticks = '';
  const totalSub = (maxV - minV) * subDiv;
  for (let s = 0; s <= totalSub; s++) {
    const v = minV + s / subDiv;
    const x = xOf(v).toFixed(1);
    const isInt = (s % subDiv === 0);
    ticks += `<line x1="${x}" y1="${isInt ? 32 : 34}" x2="${x}" y2="${isInt ? 43 : 40}" stroke="#111" stroke-width="${isInt ? 1.4 : 0.9}"/>`;
    if (isInt) {
      ticks += `<text x="${x}" y="58" text-anchor="middle" font-family="Times New Roman,serif" font-size="12" fill="#111">${Math.round(v)}</text>`;
    }
  }
  let dots = '';
  (pts || []).forEach(p => {
    const x = xOf(p.val).toFixed(1);
    dots += `<circle cx="${x}" cy="37" r="4" fill="${p.open ? '#fff' : '#2563eb'}" stroke="#111" stroke-width="1.4"/>`;
    if (p.label) dots += `<text x="${x}" y="22" text-anchor="middle" font-family="Times New Roman,serif" font-style="italic" font-size="13" fill="#111">${p.label}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/><line x1="12" y1="37" x2="${W-12}" y2="37" stroke="#111" stroke-width="1.6"/><polygon points="8,37 16,33 16,41" fill="#111"/><polygon points="${W-8},37 ${W-16},33 ${W-16},41" fill="#111"/>${ticks}${dots}</svg>`;
}

function _orig_figCoord(range, items, opts = {}) {
  const W = opts.W || 260, H = opts.H || 260, pad = 26;
  const step = opts.step || (range >= 8 ? 2 : 1);
  const mapX = x => pad + ((x + range) / (2 * range)) * (W - 2 * pad);
  const mapY = y => H - pad - ((y + range) / (2 * range)) * (H - 2 * pad);
  let g = '';
  for (let i = -range; i <= range; i++) {
    const px = mapX(i).toFixed(1), py = mapY(i).toFixed(1);
    g += `<line x1="${px}" y1="${pad}" x2="${px}" y2="${H-pad}" stroke="#e2e8f0" stroke-width="0.9"/>`;
    g += `<line x1="${pad}" y1="${py}" x2="${W-pad}" y2="${py}" stroke="#e2e8f0" stroke-width="0.9"/>`;
  }
  const ox = mapX(0), oy = mapY(0);
  g += `<line x1="${pad-8}" y1="${oy.toFixed(1)}" x2="${W-pad+8}" y2="${oy.toFixed(1)}" stroke="#111" stroke-width="1.5"/>`;
  g += `<line x1="${ox.toFixed(1)}" y1="${H-pad+8}" x2="${ox.toFixed(1)}" y2="${pad-8}" stroke="#111" stroke-width="1.5"/>`;
  g += `<text x="${W-pad+12}" y="${(oy+4).toFixed(1)}" font-family="Times New Roman,serif" font-style="italic" font-size="13">x</text>`;
  g += `<text x="${(ox+4).toFixed(1)}" y="${pad-10}" font-family="Times New Roman,serif" font-style="italic" font-size="13">y</text>`;
  g += `<text x="${(ox-10).toFixed(1)}" y="${(oy+13).toFixed(1)}" font-family="Times New Roman,serif" font-size="11">O</text>`;
  if (!opts.noNumbers) {
    for (let i = -range; i <= range; i += step) {
      if (i === 0) continue;
      const px = mapX(i), py = mapY(i);
      g += `<text x="${px.toFixed(1)}" y="${(oy+13).toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="10" fill="#475569">${i}</text>`;
      g += `<text x="${(ox-7).toFixed(1)}" y="${(py+3).toFixed(1)}" text-anchor="end" font-family="Times New Roman,serif" font-size="10" fill="#475569">${i}</text>`;
    }
  }
  (items || []).forEach(it => {
    if (it.type === 'poly') {
      const pts = it.pts.map(p => `${mapX(p[0]).toFixed(1)},${mapY(p[1]).toFixed(1)}`).join(' ');
      g += `<polygon points="${pts}" fill="${it.fill || 'rgba(37,99,235,0.12)'}" stroke="${it.stroke || '#111'}" stroke-width="1.6"/>`;
    } else if (it.type === 'seg') {
      g += `<line x1="${mapX(it.p1[0]).toFixed(1)}" y1="${mapY(it.p1[1]).toFixed(1)}" x2="${mapX(it.p2[0]).toFixed(1)}" y2="${mapY(it.p2[1]).toFixed(1)}" stroke="${it.color || '#2563eb'}" stroke-width="${it.width || 2}" ${it.dash ? 'stroke-dasharray="4,3"' : ''}/>`;
    } else if (it.type === 'line') {
      const pts = [];
      for (const x of [-range, range]) {
        const y = it.a * x + (it.b || 0);
        if (Math.abs(y) <= range) pts.push([x, y]);
      }
      if (Math.abs(it.a) > 1e-9) {
        for (const y of [-range, range]) {
          const x = (y - (it.b || 0)) / it.a;
          if (Math.abs(x) < range - 1e-6) pts.push([x, y]);
        }
      }
      if (pts.length >= 2) {
        pts.sort((u, v) => u[0] - v[0]);
        const p1 = pts[0], p2 = pts[pts.length - 1];
        g += `<line x1="${mapX(p1[0]).toFixed(1)}" y1="${mapY(p1[1]).toFixed(1)}" x2="${mapX(p2[0]).toFixed(1)}" y2="${mapY(p2[1]).toFixed(1)}" stroke="${it.color || '#2563eb'}" stroke-width="2"/>`;
      }
    } else if (it.type === 'hyper') {
      const k = it.k;
      const drawBranch = (xStart, xEnd) => {
        let d = '';
        const N = 60;
        for (let i = 0; i <= N; i++) {
          const x = xStart + (xEnd - xStart) * (i / N);
          if (Math.abs(x) < 1e-4) continue;
          const y = k / x;
          if (Math.abs(y) > range) continue;
          d += (d ? ' L ' : 'M ') + `${mapX(x).toFixed(1)} ${mapY(y).toFixed(1)}`;
        }
        if (d) g += `<path d="${d}" fill="none" stroke="${it.color || '#2563eb'}" stroke-width="2"/>`;
      };
      const minPos = Math.max(0.15, Math.abs(k) / range);
      if (minPos < range) {
        drawBranch(minPos, range);
        drawBranch(-range, -minPos);
      }
    }
  });
  (items || []).forEach(it => {
    if (it.type === 'point') {
      const px = mapX(it.x), py = mapY(it.y);
      if (it.proj) {
        g += `<line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${px.toFixed(1)}" y2="${oy.toFixed(1)}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>`;
        g += `<line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${ox.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>`;
      }
      g += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4" fill="${it.color || '#111'}"/>`;
      if (it.label) {
        const dx = it.dx !== undefined ? it.dx : 7;
        const dy = it.dy !== undefined ? it.dy : -6;
        g += `<text x="${(px+dx).toFixed(1)}" y="${(py+dy).toFixed(1)}" font-family="Times New Roman,serif" font-style="italic" font-size="13" fill="#111">${it.label}</text>`;
      }
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${g}</svg>`;
}

function _orig_figFiveCoordPanels(panels) {
  const pw = 140, ph = 140, pad = 18;
  const cols = 3, gap = 10;
  const W = cols * pw + (cols - 1) * gap, H = 2 * ph + gap;
  let out = '';
  panels.forEach((p, idx) => {
    const col = idx % cols, row = Math.floor(idx / cols);
    const ox0 = col * (pw + gap), oy0 = row * (ph + gap);
    const range = p.range || 5;
    const mapX = x => ox0 + pad + ((x + range) / (2 * range)) * (pw - 2 * pad);
    const mapY = y => oy0 + ph - pad - ((y + range) / (2 * range)) * (ph - 2 * pad);
    const ox = mapX(0), oy = mapY(0);
    out += `<rect x="${ox0}" y="${oy0}" width="${pw}" height="${ph}" rx="6" fill="#fff" stroke="#cbd5e1" stroke-width="1"/>`;
    out += `<text x="${ox0+8}" y="${oy0+15}" font-size="12" font-weight="bold" fill="#1e293b">${CIRCLED[idx]}</text>`;
    out += `<line x1="${ox0+pad-4}" y1="${oy.toFixed(1)}" x2="${ox0+pw-pad+4}" y2="${oy.toFixed(1)}" stroke="#334155" stroke-width="1.2"/>`;
    out += `<line x1="${ox.toFixed(1)}" y1="${oy0+ph-pad+4}" x2="${ox.toFixed(1)}" y2="${oy0+pad-4}" stroke="#334155" stroke-width="1.2"/>`;
    (p.items || []).forEach(it => {
      if (it.type === 'line') {
        const pts = [];
        for (const x of [-range, range]) {
          const y = it.a * x + (it.b || 0);
          if (Math.abs(y) <= range) pts.push([x, y]);
        }
        if (Math.abs(it.a) > 1e-9) {
          for (const y of [-range, range]) {
            const x = (y - (it.b || 0)) / it.a;
            if (Math.abs(x) < range - 1e-6) pts.push([x, y]);
          }
        }
        if (pts.length >= 2) {
          pts.sort((u, v) => u[0] - v[0]);
          out += `<line x1="${mapX(pts[0][0]).toFixed(1)}" y1="${mapY(pts[0][1]).toFixed(1)}" x2="${mapX(pts[pts.length-1][0]).toFixed(1)}" y2="${mapY(pts[pts.length-1][1]).toFixed(1)}" stroke="#2563eb" stroke-width="1.8"/>`;
        }
      } else if (it.type === 'hyper') {
        const k = it.k;
        const minPos = Math.max(0.2, Math.abs(k) / range);
        const drawB = (xs, xe) => {
          let d = '';
          for (let i = 0; i <= 40; i++) {
            const x = xs + (xe - xs) * (i / 40);
            const y = k / x;
            if (Math.abs(y) > range) continue;
            d += (d ? ' L ' : 'M ') + `${mapX(x).toFixed(1)} ${mapY(y).toFixed(1)}`;
          }
          if (d) out += `<path d="${d}" fill="none" stroke="#2563eb" stroke-width="1.8"/>`;
        };
        if (minPos < range) { drawB(minPos, range); drawB(-range, -minPos); }
      } else if (it.type === 'point') {
        const px = mapX(it.x), py = mapY(it.y);
        out += `<line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${px.toFixed(1)}" y2="${oy.toFixed(1)}" stroke="#94a3b8" stroke-width="0.9" stroke-dasharray="2,2"/>`;
        out += `<line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${ox.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#94a3b8" stroke-width="0.9" stroke-dasharray="2,2"/>`;
        out += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="3" fill="#111"/>`;
        if (it.label) out += `<text x="${(px+4).toFixed(1)}" y="${(py-4).toFixed(1)}" font-size="9" fill="#111">${it.label}</text>`;
      }
    });
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${out}</svg>`;
}

function _orig_figStoryGraph(xMax, yMax, xStep, yStep, xLabel, yLabel, curves, opts = {}) {
  const W = opts.W || 310, H = opts.H || 210, ox = 46, oy = H - 34, rx = W - 24, ty = 22;
  const mapX = x => ox + (x / xMax) * (rx - ox);
  const mapY = y => oy - (y / yMax) * (oy - ty);
  let g = '';
  for (let x = xStep; x <= xMax + 1e-9; x += xStep) {
    const px = mapX(x).toFixed(1);
    g += `<line x1="${px}" y1="${ty}" x2="${px}" y2="${oy}" stroke="#e2e8f0" stroke-width="0.9"/>`;
    g += `<text x="${px}" y="${oy+14}" text-anchor="middle" font-size="10" fill="#475569">${fmtNum(x)}</text>`;
  }
  for (let y = yStep; y <= yMax + 1e-9; y += yStep) {
    const py = mapY(y).toFixed(1);
    g += `<line x1="${ox}" y1="${py}" x2="${rx}" y2="${py}" stroke="#e2e8f0" stroke-width="0.9"/>`;
    g += `<text x="${ox-6}" y="${Number(py)+3}" text-anchor="end" font-size="10" fill="#475569">${fmtNum(y)}</text>`;
  }
  g += `<line x1="${ox}" y1="${oy}" x2="${rx+8}" y2="${oy}" stroke="#111" stroke-width="1.5"/>`;
  g += `<line x1="${ox}" y1="${oy}" x2="${ox}" y2="${ty-8}" stroke="#111" stroke-width="1.5"/>`;
  g += `<text x="${ox-6}" y="${oy+13}" text-anchor="end" font-size="10" fill="#111">0</text>`;
  g += `<text x="${rx}" y="${oy+28}" text-anchor="end" font-size="11" fill="#111">${xLabel}</text>`;
  g += `<text x="${ox+4}" y="${ty-10}" text-anchor="start" font-size="11" fill="#111">${yLabel}</text>`;
  (curves || []).forEach(c => {
    if (c.type === 'polyline') {
      const pts = c.pts.map(p => `${mapX(p[0]).toFixed(1)},${mapY(p[1]).toFixed(1)}`).join(' ');
      g += `<polyline points="${pts}" fill="none" stroke="${c.color || '#2563eb'}" stroke-width="2.2" ${c.dash ? 'stroke-dasharray="5,3"' : ''}/>`;
      if (c.label) {
        const last = c.pts[c.pts.length - 1];
        g += `<text x="${(mapX(last[0])+4).toFixed(1)}" y="${(mapY(last[1])-4).toFixed(1)}" font-size="11" font-weight="bold" fill="${c.color || '#2563eb'}">${c.label}</text>`;
      }
    } else if (c.type === 'point') {
      const px = mapX(c.x).toFixed(1), py = mapY(c.y).toFixed(1);
      g += `<circle cx="${px}" cy="${py}" r="3.5" fill="${c.color || '#111'}"/>`;
      if (c.label) g += `<text x="${Number(px)+5}" y="${Number(py)-5}" font-size="11" fill="#111">${c.label}</text>`;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${g}</svg>`;
}

function _orig_figFiveStoryPanels(panels, xLabel, yLabel) {
  const pw = 140, ph = 116, ox0 = 22, oy0 = 92, rx0 = 128, ty0 = 20;
  const cols = 3, gap = 10;
  const W = cols * pw + (cols - 1) * gap, H = 2 * ph + gap;
  let out = '';
  panels.forEach((p, idx) => {
    const col = idx % cols, row = Math.floor(idx / cols);
    const dx = col * (pw + gap), dy = row * (ph + gap);
    const mapX = t => dx + ox0 + t * (rx0 - ox0);
    const mapY = v => dy + oy0 - v * (oy0 - ty0);
    out += `<rect x="${dx}" y="${dy}" width="${pw}" height="${ph}" rx="6" fill="#fff" stroke="#cbd5e1" stroke-width="1"/>`;
    out += `<text x="${dx+8}" y="${dy+15}" font-size="12" font-weight="bold" fill="#1e293b">${CIRCLED[idx]}</text>`;
    out += `<line x1="${dx+ox0}" y1="${dy+oy0}" x2="${dx+rx0+4}" y2="${dy+oy0}" stroke="#334155" stroke-width="1.3"/>`;
    out += `<line x1="${dx+ox0}" y1="${dy+oy0}" x2="${dx+ox0}" y2="${dy+ty0-4}" stroke="#334155" stroke-width="1.3"/>`;
    out += `<text x="${dx+rx0}" y="${dy+oy0+13}" text-anchor="end" font-size="9" fill="#475569">${xLabel}</text>`;
    out += `<text x="${dx+ox0+4}" y="${dy+ty0-6}" text-anchor="start" font-size="9" fill="#475569">${yLabel}</text>`;
    if (p.path) {
      let d = '';
      p.path.forEach((pt, i) => {
        d += (i === 0 ? 'M ' : ' L ') + `${mapX(pt[0]).toFixed(1)} ${mapY(pt[1]).toFixed(1)}`;
      });
      out += `<path d="${d}" fill="none" stroke="#2563eb" stroke-width="2"/>`;
    }
    if (p.quad) {
      let d = '';
      for (let i = 0; i <= 30; i++) {
        const t = i / 30;
        const v = p.quad(t);
        d += (i === 0 ? 'M ' : ' L ') + `${mapX(t).toFixed(1)} ${mapY(v).toFixed(1)}`;
      }
      out += `<path d="${d}" fill="none" stroke="#2563eb" stroke-width="2"/>`;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${out}</svg>`;
}

function figTableHTML(headers, rows) {
  let h = `<table style="border-collapse:collapse;font-size:13px;text-align:center;margin:2px auto;"><tr>`;
  headers.forEach(c => { h += `<th style="border:1px solid #94a3b8;padding:4px 10px;background:#f1f5f9;">${c}</th>`; });
  h += `</tr>`;
  rows.forEach(r => {
    h += `<tr>`;
    r.forEach((c, i) => { h += `<td style="border:1px solid #94a3b8;padding:4px 10px;${i===0?'background:#f8fafc;font-weight:600;':''}">${c}</td>`; });
    h += `</tr>`;
  });
  h += `</table>`;
  return h;
}

function _orig_figVesselSVG(shape) {
  let inner = '';
  if (shape === 'cyl') {
    inner = `<rect x="26" y="16" width="48" height="84" fill="#e0f2fe" stroke="#0f172a" stroke-width="2"/>`;
  } else if (shape === 'wideTop') {
    inner = `<polygon points="38,100 62,100 84,16 16,16" fill="#e0f2fe" stroke="#0f172a" stroke-width="2"/>`;
  } else if (shape === 'narrowTop') {
    inner = `<polygon points="18,100 82,100 82,56 62,56 62,16 38,16 38,56 18,56" fill="#e0f2fe" stroke="#0f172a" stroke-width="2"/>`;
  } else if (shape === 'blockTank') {
    inner = `<rect x="14" y="16" width="72" height="84" fill="#e0f2fe" stroke="#0f172a" stroke-width="2"/><rect x="30" y="64" width="40" height="36" fill="#94a3b8" stroke="#0f172a" stroke-width="1.5"/>`;
  } else if (shape === 'hourglass') {
    inner = `<polygon points="16,100 84,100 64,58 84,16 16,16 36,58" fill="#e0f2fe" stroke="#0f172a" stroke-width="2"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="116" viewBox="0 0 100 116"><rect width="100" height="116" fill="#fff"/>${inner}</svg>`;
}

function _orig_figGridMap(colLabels, rowLabels, stones) {
  const cw = 20, rh = 18, pad = 26;
  const W = pad * 2 + (colLabels.length - 1) * cw;
  const H = pad * 2 + (rowLabels.length - 1) * rh;
  let g = '';
  for (let i = 0; i < colLabels.length; i++) {
    const x = pad + i * cw;
    g += `<line x1="${x}" y1="${pad}" x2="${x}" y2="${pad + (rowLabels.length - 1) * rh}" stroke="#94a3b8" stroke-width="1"/>`;
    g += `<text x="${x}" y="${pad + (rowLabels.length - 1) * rh + 15}" text-anchor="middle" font-size="10" fill="#111">${colLabels[i]}</text>`;
  }
  for (let j = 0; j < rowLabels.length; j++) {
    const y = pad + (rowLabels.length - 1 - j) * rh;
    g += `<line x1="${pad}" y1="${y}" x2="${pad + (colLabels.length - 1) * cw}" y2="${y}" stroke="#94a3b8" stroke-width="1"/>`;
    g += `<text x="${pad - 12}" y="${y + 3}" text-anchor="middle" font-size="10" fill="#111">${rowLabels[j]}</text>`;
  }
  (stones || []).forEach(s => {
    const x = pad + (s.c !== undefined ? s.c : s.col) * cw;
    const y = pad + (rowLabels.length - 1 - (s.r !== undefined ? s.r : s.row)) * rh;
    g += `<circle cx="${x}" cy="${y}" r="6.5" fill="${s.black ? '#111' : '#fff'}" stroke="#111" stroke-width="1.4"/>`;
    if (s.label) g += `<text x="${x}" y="${y+3}" text-anchor="middle" font-size="8.5" fill="${s.black ? '#fff' : '#111'}">${s.label}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${g}</svg>`;
}




function figNumLineSub(minV, maxV, pts, subDiv = 1) {
  const ticks = [];
  for (let i = minV; i <= maxV; i++) ticks.push(i);
  const ptObjs = (pts || []).map(p => ({
    val: p.v,
    label: p.label || '',
    dot: true,
    pos: p.pos === 'below' ? 'below' : 'above'
  }));
  return PT.drawNumberLineSubdivK28A({
    range: [minV, maxV],
    ticks,
    subdiv: subDiv > 1 ? { from: minV, to: maxV, parts: subDiv } : undefined,
    points: ptObjs
  });
}

function _toK22APanel(range, items, title) {
  const r = range || 5;
  const lines = [], hyperbolas = [], points = [], dropLines = [], segments = [], polygons = [];
  (items || []).forEach(it => {
    if (it.type === 'line') {
      lines.push({ m: it.a, b: it.b || 0, label: it.label || undefined });
    } else if (it.type === 'ray') {
      lines.push({ m: it.a, b: it.b || 0, xMin: it.xMin != null ? it.xMin : 0, xMax: it.xMax != null ? it.xMax : r, label: it.label || undefined });
    } else if (it.type === 'hyper') {
      hyperbolas.push({ k: it.k, positiveOnly: !!it.posOnly, label: it.label || undefined });
    } else if (it.type === 'point') {
      points.push({ x: it.x, y: it.y, label: it.label || undefined, dot: it.dot !== false });
      if (it.proj) dropLines.push({ x: it.x, y: it.y, toX: true, toY: true });
    } else if (it.type === 'segment') {
      segments.push({ x1: it.x1, y1: it.y1, x2: it.x2, y2: it.y2, dash: !!it.dash, label: it.label || undefined });
    } else if (it.type === 'polygon') {
      polygons.push({ points: it.points, fill: it.fill || '#e2e8f0', stroke: true });
    }
  });
  return {
    title: title || undefined,
    xRange: [-r, r],
    yRange: [-r, r],
    grid: { xStep: 1, yStep: 1 },
    axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
    lines, hyperbolas, points, dropLines, segments, polygons
  };
}

function figCoordPlane(range, items) {
  const p = _toK22APanel(range, items);
  p.width = 300;
  p.height = 280;
  return PT.drawCoordPlaneK22A(p);
}
function figCoord(range, items) { return figCoordPlane(range, items); }

function figFiveCoordPanels(panels) {
  return PT.drawCoordPlaneK20A({
    panels: panels.map((p, idx) => _toK22APanel(p.range || 5, p.items || [], CIRCLED[idx]))
  });
}

function figStoryGraph(xMax, yMax, xStep, yStep, xLabel, yLabel, curves, opts = {}) {
  const tx = [], ty = [];
  for (let x = xStep; x <= xMax + 1e-9; x += xStep) tx.push(Number(x.toFixed(4)));
  for (let y = yStep; y <= yMax + 1e-9; y += yStep) ty.push(Number(y.toFixed(4)));
  const polylines = [], points = [], hyperbolas = [], dropLines = [];
  (curves || []).forEach(c => {
    if (c.type === 'point') {
      points.push({ x: c.x, y: c.y, label: c.label || undefined, dot: true });
    } else if (c.type === 'hyperbola') {
      hyperbolas.push({ k: c.k, positiveOnly: c.positiveOnly !== false, label: c.label });
    } else if (c.type === 'dropLine') {
      dropLines.push({ x: c.x, y: c.y, toX: c.toX !== false, toY: c.toY !== false });
    } else if (c.pts && c.pts.length >= 2) {
      polylines.push({ points: c.pts, dash: !!c.dash, label: c.label || undefined });
    }
  });
  return PT.drawCoordPlaneK22A({
    xRange: [0, xMax],
    yRange: [0, yMax],
    width: opts.W || 340,
    height: opts.H || 230,
    grid: { xStep, yStep },
    axes: { xLabel: xLabel || 'x', yLabel: yLabel || 'y', showOrigin: true, originLabel: 'O' },
    ticks: { x: tx, y: ty },
    polylines,
    points,
    hyperbolas,
    dropLines
  });
}

function figFiveStoryPanels(panels, xLabel, yLabel) {
  return PT.drawCoordPlaneK20A({
    panels: panels.map((p, idx) => {
      let pts = p.path || [];
      if (p.quad) {
        pts = [];
        for (let i = 0; i <= 20; i++) {
          const t = i / 20;
          pts.push([t, p.quad(t)]);
        }
      }
      return {
        title: CIRCLED[idx],
        xRange: [0, 1],
        yRange: [0, 1],
        axes: { xLabel: xLabel || 'x', yLabel: yLabel || 'y', showOrigin: true, originLabel: 'O' },
        polylines: pts.length >= 2 ? [{ points: pts }] : []
      };
    })
  });
}

function figVesselSVG(shape) {
  if (shape === 'cyl') {
    return PT.drawSolid3D({ shape: 'cylinder', radius: 48, cx: 110, cy: 105, shade: false });
  }
  const pts = shape === 'wideTop'
    ? [{ x: 35, y: 20 }, { x: 145, y: 20 }, { x: 115, y: 120 }, { x: 65, y: 120 }]
    : shape === 'narrowTop'
    ? [{ x: 70, y: 20 }, { x: 110, y: 20 }, { x: 110, y: 65 }, { x: 140, y: 65 }, { x: 140, y: 120 }, { x: 40, y: 120 }, { x: 40, y: 65 }, { x: 70, y: 65 }]
    : shape === 'hourglass'
    ? [{ x: 40, y: 20 }, { x: 140, y: 20 }, { x: 110, y: 70 }, { x: 140, y: 120 }, { x: 40, y: 120 }, { x: 70, y: 70 }]
    : [{ x: 35, y: 20 }, { x: 145, y: 20 }, { x: 145, y: 120 }, { x: 35, y: 120 }];
  const ptMap = {}, lines = [];
  pts.forEach((p, i) => { ptMap['P' + i] = p; });
  for (let i = 0; i < pts.length; i++) lines.push({ from: 'P' + i, to: 'P' + ((i + 1) % pts.length) });
  const polygons = [{ points: pts.map((_, i) => 'P' + i), shade: true }];
  if (shape === 'blockTank') {
    ptMap.B0 = { x: 65, y: 80 }; ptMap.B1 = { x: 115, y: 80 };
    ptMap.B2 = { x: 115, y: 120 }; ptMap.B3 = { x: 65, y: 120 };
    polygons.push({ points: ['B0', 'B1', 'B2', 'B3'], fill: '#a1a1aa' });
  }
  return PT.drawGeometryScene({ points: ptMap, lines, polygons });
}

function figGridMap(colLabels, rowLabels, stones) {
  const nX = colLabels.length, nY = rowLabels.length;
  return PT.drawCoordPlaneK22A({
    xRange: [0, nX - 1],
    yRange: [0, nY - 1],
    width: 300,
    height: 260,
    grid: { xStep: 1, yStep: 1 },
    axes: { xLabel: '', yLabel: '', showOrigin: false },
    ticks: {
      x: colLabels.map((lbl, i) => ({ val: i, label: String(lbl) })),
      y: rowLabels.map((lbl, j) => ({ val: j, label: String(lbl) }))
    },
    points: (stones || []).map(st => ({
      x: st.col != null ? st.col : colLabels.indexOf(st.c),
      y: st.row != null ? st.row : rowLabels.indexOf(st.r),
      label: st.label || '',
      r: 4.5
    }))
  });
}

function escapeXml(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function escapeXmlS09(s) { return escapeXml(s); }
function escapeXmlS06(s) { return escapeXml(s); }
function escXmlS13(s) { return escapeXml(s); }
function escXmlK04(s) { return escapeXml(s); }
function formatSvgNumberS06(n) { return String(n); }
function isItalicVarS06(s) { return /^[a-zA-Z]$/.test(String(s).trim()); }
function isItalicVarS13(s) { return /^[a-zA-Z]$/.test(String(s).trim()); }
function makeSvgEnvelopeS06(w, h, els) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:100%;height:auto;background:#fff">${Array.isArray(els) ? els.join('') : els}</svg>`;
}
function formatMathTextK04(s) { return escapeXml(s); }
function fmtQ06N(n) { return Number(n).toFixed(2); }
function formatMathTextQ06N(s) { return escapeXml(s); }
function buildBallRowsQ06N(w, b, cx, topY, r) {
  const els = [];
  const total = w + b;
  const cols = Math.min(4, total || 1);
  for (let i = 0; i < total; i++) {
    const col = i % cols, row = Math.floor(i / cols);
    const bx = cx + (col - (cols - 1) / 2) * (r * 2.2);
    const by = topY - row * (r * 2.1);
    const fill = i < w ? '#ffffff' : '#111111';
    els.push(`<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${r}" fill="${fill}" stroke="#111111" stroke-width="1.3"/>`);
  }
  return els;
}
function expandBoundsS13(b, x, y) {
  if (x < b.minX) b.minX = x; if (x > b.maxX) b.maxX = x;
  if (y < b.minY) b.minY = y; if (y > b.maxY) b.maxY = y;
}
function expandBoundsBoxS13(b, box) {
  expandBoundsS13(b, box.x0, box.y0);
  expandBoundsS13(b, box.x1, box.y1);
}
function estimateTextBoxS13(x, y, txt, sz, anchor) {
  const w = String(txt).length * sz * 0.6;
  const h = sz * 1.2;
  const x0 = anchor === 'middle' ? x - w / 2 : (anchor === 'end' ? x - w : x);
  return { x0, y0: y - h * 0.8, x1: x0 + w, y1: y + h * 0.2 };
}
function boxesOverlapS13(a, b, pad) {
  const p = pad || 0;
  return !(a.x1 + p < b.x0 || b.x1 + p < a.x0 || a.y1 + p < b.y0 || b.y1 + p < a.y0);
}
function buildSvgS13(els, b, maxW) {
  const x0 = Math.floor(b.minX - 10), y0 = Math.floor(b.minY - 10);
  const w = Math.ceil((b.maxX - b.minX) + 20), h = Math.ceil((b.maxY - b.minY) + 20);
  const vw = Math.max(w, 200), vh = Math.max(h, 140);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${vw} ${vh}" width="${Math.min(maxW || vw, vw)}" style="max-width:100%;height:auto;background:#fff">${Array.isArray(els) ? els.join('') : els}</svg>`;
}

function escXml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function isNum(v) {
  return typeof v === 'number' && Number.isFinite(v);
}

function distPt(a, b) {
  return Math.hypot(a[0] - b[0], a[1] - b[1]);
}

function ptSegDist(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return Math.hypot(px - x1, py - y1);
  let t = ((px - x1) * dx + (py - y1) * dy) / len2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function formatMathText(txt) {
  // Italicize single Latin letters (point/variable names) when standalone or in simple tokens
  const s = String(txt);
  if (/^[A-Za-z]'?$/.test(s)) {
    return `<tspan font-family="serif" font-style="italic">${escXml(s)}</tspan>`;
  }
  return escXml(s);
}

function createSvgBuilder() {
  const shapes = [];
  const segsForAvoid = [];
  const placedBoxes = [];
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;

  function expand(x, y) {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }

  function expandBox(x1, y1, x2, y2) {
    expand(x1, y1);
    expand(x2, y2);
  }

  function addRaw(str) {
    shapes.push(str);
  }

  function addLine(x1, y1, x2, y2, opts = {}) {
    const sw = opts.sw || 1.6;
    const dash = opts.dashed ? ' stroke-dasharray="4,3"' : '';
    const stroke = opts.stroke || '#111111';
    shapes.push(`<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="${stroke}" stroke-width="${sw}"${dash} stroke-linecap="round"/>`);
    expandBox(x1, y1, x2, y2);
    if (!opts.ignoreAvoid) segsForAvoid.push([x1, y1, x2, y2]);
  }

  function addPath(d, opts = {}, bboxPts = []) {
    const sw = opts.sw !== undefined ? opts.sw : 1.6;
    const fill = opts.fill || 'none';
    const stroke = opts.stroke || '#111111';
    const dash = opts.dashed ? ' stroke-dasharray="4,3"' : '';
    const clip = opts.clip ? ` clip-path="url(#${opts.clip})"` : '';
    shapes.push(`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash}${clip} stroke-linejoin="round" stroke-linecap="round"/>`);
    for (const [x, y] of bboxPts) expand(x, y);
  }

  function addCircle(cx, cy, r, opts = {}) {
    const sw = opts.sw !== undefined ? opts.sw : 1.6;
    const fill = opts.fill || 'none';
    const stroke = opts.stroke || '#111111';
    const dash = opts.dashed ? ' stroke-dasharray="4,3"' : '';
    shapes.push(`<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${r.toFixed(2)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash}/>`);
    expandBox(cx - r, cy - r, cx + r, cy + r);
  }

  function addEllipse(cx, cy, rx, ry, opts = {}) {
    const sw = opts.sw !== undefined ? opts.sw : 1.5;
    const fill = opts.fill || 'none';
    const stroke = opts.stroke || '#111111';
    const dash = opts.dashed ? ' stroke-dasharray="4,3"' : '';
    shapes.push(`<ellipse cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" rx="${rx.toFixed(2)}" ry="${ry.toFixed(2)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash}/>`);
    expandBox(cx - rx, cy - ry, cx + rx, cy + ry);
  }

  function addDot(x, y, r = 2.6) {
    shapes.push(`<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${r}" fill="#111111"/>`);
    expandBox(x - r, y - r, x + r, y + r);
  }

  function addRightAngle(vx, vy, p1x, p1y, p2x, p2y, size = 9) {
    const u1x = p1x - vx, u1y = p1y - vy;
    const l1 = Math.hypot(u1x, u1y);
    const u2x = p2x - vx, u2y = p2y - vy;
    const l2 = Math.hypot(u2x, u2y);
    if (l1 < 1e-6 || l2 < 1e-6) return;
    const a1x = (u1x / l1) * size, a1y = (u1y / l1) * size;
    const a2x = (u2x / l2) * size, a2y = (u2y / l2) * size;
    const d = `M ${(vx + a1x).toFixed(2)} ${(vy + a1y).toFixed(2)} L ${(vx + a1x + a2x).toFixed(2)} ${(vy + a1y + a2y).toFixed(2)} L ${(vx + a2x).toFixed(2)} ${(vy + a2y).toFixed(2)}`;
    addPath(d, { sw: 1.1 }, [[vx + a1x, vy + a1y], [vx + a1x + a2x, vy + a1y + a2y], [vx + a2x, vy + a2y]]);
  }

  function addDimArc(x1, y1, x2, y2, label, bulge = 14, side = 1) {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 1e-6) return;
    const nx = (-dy / len) * side, ny = (dx / len) * side;
    const cx = mx + nx * bulge * 1.6, cy = my + ny * bulge * 1.6;
    const arcMidX = 0.25 * x1 + 0.5 * cx + 0.25 * x2;
    const arcMidY = 0.25 * y1 + 0.5 * cy + 0.25 * y2;
    const d = `M ${x1.toFixed(2)} ${y1.toFixed(2)} Q ${cx.toFixed(2)} ${cy.toFixed(2)} ${x2.toFixed(2)} ${y2.toFixed(2)}`;
    addPath(d, { sw: 1.0, dashed: true }, [[x1, y1], [arcMidX, arcMidY], [x2, y2]]);
    const tx = arcMidX + nx * 10, ty = arcMidY + ny * 10;
    addText(tx, ty, label, { size: 13, italic: /^[A-Za-z]$/.test(label), avoid: true });
  }

  function textBBox(x, y, txt, size) {
    const w = Math.max(10, String(txt).length * size * 0.62);
    const h = size * 1.1;
    return [x - w / 2, y - h / 2, x + w / 2, y + h / 2];
  }

  function overlapsAny(box) {
    for (const b of placedBoxes) {
      if (box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1]) return true;
    }
    return false;
  }

  function segPenalty(x, y) {
    let p = 0;
    for (const [x1, y1, x2, y2] of segsForAvoid) {
      const d = ptSegDist(x, y, x1, y1, x2, y2);
      if (d < 9) p += (9 - d) * 10;
    }
    return p;
  }

  function addText(x, y, txt, opts = {}) {
    const size = opts.size || 13.5;
    const italic = opts.italic !== undefined ? opts.italic : /^[A-Za-z]'?$/.test(String(txt));
    let bx = x + (opts.dx || 0);
    let by = y + (opts.dy || 0);

    if (opts.avoid && opts.dx === undefined && opts.dy === undefined) {
      const candidates = [[0, 0], [0, -10], [0, 10], [10, 0], [-10, 0], [9, -9], [-9, -9], [9, 9], [-9, 9]];
      let bestScore = Infinity;
      for (const [ox, oy] of candidates) {
        const cx = x + ox, cy = y + oy;
        const box = textBBox(cx, cy, txt, size);
        let score = Math.hypot(ox, oy) * 0.5 + segPenalty(cx, cy);
        if (overlapsAny(box)) score += 200;
        if (score < bestScore) {
          bestScore = score;
          bx = cx;
          by = cy;
        }
      }
    }

    const box = textBBox(bx, by, txt, size);
    placedBoxes.push(box);
    expandBox(box[0] - 2, box[1] - 2, box[2] + 2, box[3] + 2);

    const ff = italic ? 'serif' : 'sans-serif';
    const fs = italic ? 'italic' : 'normal';
    const fill = opts.bg ? `<rect x="${(box[0]).toFixed(1)}" y="${(box[1]).toFixed(1)}" width="${(box[2] - box[0]).toFixed(1)}" height="${(box[3] - box[1]).toFixed(1)}" fill="#ffffff" fill-opacity="0.85"/>` : '';
    shapes.push(`${fill}<text x="${bx.toFixed(2)}" y="${by.toFixed(2)}" font-family="${ff}" font-style="${fs}" font-size="${size}" fill="#111111" text-anchor="middle" dominant-baseline="central">${escXml(txt)}</text>`);
  }

  function addPointLabel(x, y, name, dx, dy, outwardDir = [0, -1]) {
    const size = 14;
    let bx = x, by = y;
    if (dx !== undefined || dy !== undefined) {
      bx = x + (dx || 0);
      by = y + (dy || 0);
    } else {
      const [ox, oy] = outwardDir;
      const ol = Math.hypot(ox, oy) || 1;
      const ux = ox / ol, uy = oy / ol;
      const r = 13;
      const cands = [
        [ux * r, uy * r],
        [0, -r], [0, r], [-r, 0], [r, 0],
        [r * 0.75, -r * 0.75], [-r * 0.75, -r * 0.75],
        [r * 0.75, r * 0.75], [-r * 0.75, r * 0.75]
      ];
      let best = Infinity;
      for (const [cxo, cyo] of cands) {
        const cx = x + cxo, cy = y + cyo;
        const box = textBBox(cx, cy, name, size);
        let score = segPenalty(cx, cy);
        if (overlapsAny(box)) score += 250;
        if (score < best) {
          best = score;
          bx = cx;
          by = cy;
        }
      }
    }
    const box = textBBox(bx, by, name, size);
    placedBoxes.push(box);
    expandBox(box[0] - 2, box[1] - 2, box[2] + 2, box[3] + 2);
    shapes.push(`<text x="${bx.toFixed(2)}" y="${by.toFixed(2)}" font-family="serif" font-style="italic" font-size="${size}" fill="#111111" text-anchor="middle" dominant-baseline="central">${escXml(name)}</text>`);
  }

  function build(targetLongest = 380) {
    if (!Number.isFinite(minX)) { minX = 0; minY = 0; maxX = 100; maxY = 100; }
    const pad = 14;
    const vx = minX - pad, vy = minY - pad;
    const vw = (maxX - minX) + 2 * pad;
    const vh = (maxY - minY) + 2 * pad;
    const scale = targetLongest / Math.max(vw, vh);
    const width = Math.round(vw * scale);
    const height = Math.round(vh * scale);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}" width="${width}" height="${height}"><rect x="${vx.toFixed(1)}" y="${vy.toFixed(1)}" width="${vw.toFixed(1)}" height="${vh.toFixed(1)}" fill="#ffffff"/>${shapes.join('')}</svg>`;
  }

  return { addRaw, addLine, addPath, addCircle, addEllipse, addDot, addRightAngle, addDimArc, addText, addPointLabel, expand, build };
}

function drawSolidExtraH3(input) {
  if (!input || !input.kind) throw new Error('drawSolidExtraH3: kind is required');
  const svg = createSvgBuilder();

  if (input.kind === 'sphereCone') {
    const { R, r, labels = {}, dims = {} } = input;
    if (!isNum(R) || !isNum(r) || r <= 0 || r >= R) throw new Error('sphereCone: invalid R or r');
    const scale = 120 / R;
    const Rs = R * scale;
    const rs = r * scale;
    const op = Math.sqrt(R * R - r * r) * scale;
    const cx = 0, cy = 0;
    const topY = -Rs, baseY = op;
    const ry = rs * 0.28;

    // Sphere
    svg.addCircle(cx, cy, Rs, { sw: 1.7 });
    // Cone base back (dashed) and front (solid)
    svg.addPath(`M ${(-rs).toFixed(2)} ${baseY.toFixed(2)} A ${rs.toFixed(2)} ${ry.toFixed(2)} 0 0 1 ${rs.toFixed(2)} ${baseY.toFixed(2)}`, { sw: 1.3, dashed: true }, [[-rs, baseY - ry], [rs, baseY]]);
    svg.addPath(`M ${(-rs).toFixed(2)} ${baseY.toFixed(2)} A ${rs.toFixed(2)} ${ry.toFixed(2)} 0 0 0 ${rs.toFixed(2)} ${baseY.toFixed(2)}`, { sw: 1.5 }, [[-rs, baseY], [rs, baseY + ry]]);
    // Cone slant edges
    svg.addLine(0, topY, -rs, baseY, { sw: 1.6 });
    svg.addLine(0, topY, rs, baseY, { sw: 1.6 });
    // Axis A-O-P, radius P-B, radius O-B
    svg.addLine(0, topY, 0, baseY, { sw: 1.2 });
    svg.addLine(0, baseY, rs, baseY, { sw: 1.2 });
    svg.addLine(0, 0, rs, baseY, { sw: 1.2 });
    svg.addRightAngle(0, baseY, 0, topY, rs, baseY, 8);
    svg.addDot(0, 0, 2.8);

    // Labels
    svg.addPointLabel(0, topY, labels.top || 'A', 0, -14);
    svg.addPointLabel(0, 0, labels.center || 'O', -13, 0);
    svg.addPointLabel(0, baseY, labels.baseCenter || 'P', -12, 6);
    svg.addPointLabel(rs, baseY, labels.rim || 'B', 13, 6);

    if (dims.R) svg.addDimArc(0, 0, rs, baseY, dims.R, 14, -1);
    if (dims.r) svg.addDimArc(0, baseY, rs, baseY, dims.r, 13, 1);
    return svg.build(370);
  }

  if (input.kind === 'rotateTriangle') {
    const { r, slant, labels = {}, dims = {} } = input;
    if (!isNum(r) || !isNum(slant) || r <= 0 || slant <= r) throw new Error('rotateTriangle: invalid r or slant');
    const h = Math.sqrt(slant * slant - r * r);
    const scale = 160 / Math.max(r, h);
    const rw = r * scale, hw = h * scale;
    // Axis l along x=0 from y=-hw-36 to y=32
    svg.addLine(0, -hw - 34, 0, 30, { sw: 1.4 });
    // Rotation arrow at top
    svg.addPath(`M -14 ${(-hw - 20).toFixed(1)} A 14 5 0 1 0 14 ${(-hw - 20).toFixed(1)}`, { sw: 1.1 }, [[-14, -hw - 25], [14, -hw - 15]]);
    svg.addPath(`M 10 ${(-hw - 23).toFixed(1)} L 14 ${(-hw - 20).toFixed(1)} L 10 ${(-hw - 17).toFixed(1)}`, { sw: 1.1 });

    // Triangle A(0, -hw), B(-rw, 0), C(0, 0)
    svg.addLine(0, -hw, -rw, 0, { sw: 1.7 });
    svg.addLine(-rw, 0, 0, 0, { sw: 1.7 });
    svg.addLine(0, -hw, 0, 0, { sw: 1.7 });
    svg.addRightAngle(0, 0, 0, -hw, -rw, 0, 9);

    svg.addPointLabel(0, -hw - 44, labels.axis || 'l', 0, 0);
    svg.addPointLabel(0, -hw, labels.top || 'A', 12, -2);
    svg.addPointLabel(-rw, 0, labels.left || 'B', -13, 4);
    svg.addPointLabel(0, 0, labels.right || 'C', 13, 4);

    if (dims.slant) svg.addDimArc(-rw, 0, 0, -hw, dims.slant, 14, -1);
    if (dims.r) svg.addDimArc(-rw, 0, 0, 0, dims.r, 13, 1);
    return svg.build(360);
  }

  throw new Error('drawSolidExtraH3: unknown kind ' + input.kind);
}

function drawShortestPath3DH3(input) {
  if (!input || !input.kind) throw new Error('drawShortestPath3DH3: kind is required');
  const svg = createSvgBuilder();

  if (input.kind === 'cylinder') {
    const { r, h, turns = 2, labels = {}, dims = {} } = input;
    if (!isNum(r) || !isNum(h) || r <= 0 || h <= 0 || !isNum(turns) || turns < 1) throw new Error('cylinder: invalid params');
    const rw = 65;
    const hw = Math.max(120, Math.min(200, (h / (2 * r)) * 130));
    const ry = rw * 0.24;

    // Top ellipse
    svg.addEllipse(0, -hw, rw, ry, { sw: 1.6 });
    // Bottom ellipse (back dashed, front solid)
    svg.addPath(`M ${-rw} 0 A ${rw} ${ry} 0 0 1 ${rw} 0`, { sw: 1.3, dashed: true }, [[-rw, -ry], [rw, 0]]);
    svg.addPath(`M ${-rw} 0 A ${rw} ${ry} 0 0 0 ${rw} 0`, { sw: 1.6 }, [[-rw, 0], [rw, ry]]);
    // Side vertical lines
    svg.addLine(-rw, -hw, -rw, 0, { sw: 1.6 });
    svg.addLine(rw, -hw, rw, 0, { sw: 1.6 });
    // Radius line
    svg.addDot(0, 0, 2.6);
    svg.addLine(0, 0, rw, 0, { sw: 1.2 });

    // Spiral path from (-rw, 0) to (-rw, -hw) over `turns` revolutions
    const steps = 120 * turns;
    let frontPts = [], backPts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const theta = Math.PI + t * turns * 2 * Math.PI; // starts at left (-rw, 0)
      const x = rw * Math.cos(theta);
      const y = -hw * t + ry * Math.sin(theta);
      const isFront = Math.sin(theta) >= 0;
      if (isFront) {
        if (backPts.length > 1) {
          svg.addPath(backPts.map((p, k) => `${k === 0 ? 'M' : 'L'} ${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(' '), { sw: 1.5, dashed: true });
          backPts = [];
        }
        frontPts.push([x, y]);
      } else {
        if (frontPts.length > 1) {
          svg.addPath(frontPts.map((p, k) => `${k === 0 ? 'M' : 'L'} ${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(' '), { sw: 1.8 });
          frontPts = [];
        }
        backPts.push([x, y]);
      }
    }
    if (frontPts.length > 1) svg.addPath(frontPts.map((p, k) => `${k === 0 ? 'M' : 'L'} ${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(' '), { sw: 1.8 });
    if (backPts.length > 1) svg.addPath(backPts.map((p, k) => `${k === 0 ? 'M' : 'L'} ${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(' '), { sw: 1.5, dashed: true });

    svg.addPointLabel(-rw, 0, labels.start || 'A', -13, 3);
    svg.addPointLabel(-rw, -hw, labels.end || 'B', -13, -3);
    if (dims.h) svg.addDimArc(rw, -hw, rw, 0, dims.h, 15, 1);
    if (dims.r) svg.addDimArc(0, 0, rw, 0, dims.r, 12, 1);
    return svg.build(380);
  }

  if (input.kind === 'frustum') {
    const { rTop, rBot, slant, turns = 1, toMid = true, labels = {}, dims = {} } = input;
    if (!isNum(rTop) || !isNum(rBot) || !isNum(slant) || rTop <= 0 || rBot <= rTop || slant <= (rBot - rTop)) {
      throw new Error('frustum: invalid dimensions');
    }
    const hFrustum = Math.sqrt(slant * slant - (rBot - rTop) * (rBot - rTop));
    const hTotal = hFrustum * (rBot / (rBot - rTop));
    const scale = 190 / hTotal;
    const rb = rBot * scale, rt = rTop * scale, hf = hFrustum * scale, ht = hTotal * scale;
    const ryb = rb * 0.24, ryt = rt * 0.24;

    // Apex O at (0, -ht)
    svg.addLine(0, -ht, -rt, -hf, { sw: 1.2, dashed: true });
    svg.addLine(0, -ht, rt, -hf, { sw: 1.2, dashed: true });
    svg.addLine(0, -ht, 0, 0, { sw: 1.1, dashed: true });

    // Top & bottom ellipses
    svg.addEllipse(0, -hf, rt, ryt, { sw: 1.5 });
    svg.addPath(`M ${-rb} 0 A ${rb} ${ryb} 0 0 1 ${rb} 0`, { sw: 1.2, dashed: true }, [[-rb, -ryb], [rb, 0]]);
    svg.addPath(`M ${-rb} 0 A ${rb} ${ryb} 0 0 0 ${rb} 0`, { sw: 1.6 }, [[-rb, 0], [rb, ryb]]);
    svg.addLine(-rt, -hf, -rb, 0, { sw: 1.6 });
    svg.addLine(rt, -hf, rb, 0, { sw: 1.6 });

    // Front slant line AB at angle slightly left of center
    const phi0 = Math.PI * 0.62;
    const ax = rb * Math.cos(phi0), ay = ryb * Math.sin(phi0);
    const bx = rt * Math.cos(phi0), by = -hf + ryt * Math.sin(phi0);
    svg.addLine(0, -ht, bx, by, { sw: 1.1, dashed: true });
    svg.addLine(bx, by, ax, ay, { sw: 1.5 });

    // Radii
    svg.addLine(0, -hf, rt, -hf, { sw: 1.1 });
    svg.addLine(0, 0, rb, 0, { sw: 1.1 });
    svg.addRightAngle(0, 0, 0, -hf, rb, 0, 7);

    // Spiral from A (t=0) to M (t=0.5) or B (t=1)
    const targetFrac = toMid ? 0.5 : 1.0;
    const steps = 100;
    let frontPts = [], backPts = [];
    for (let i = 0; i <= steps; i++) {
      const s = i / steps;
      const t = s * targetFrac;
      const theta = phi0 - s * turns * 2 * Math.PI;
      const rad = rb * (1 - t) + rt * t;
      const ry = ryb * (1 - t) + ryt * t;
      const yBase = -hf * t;
      const x = rad * Math.cos(theta);
      const y = yBase + ry * Math.sin(theta);
      const isFront = Math.sin(theta) >= 0;
      if (isFront) {
        if (backPts.length > 1) {
          svg.addPath(backPts.map((p, k) => `${k === 0 ? 'M' : 'L'} ${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(' '), { sw: 1.4, dashed: true });
          backPts = [];
        }
        frontPts.push([x, y]);
      } else {
        if (frontPts.length > 1) {
          svg.addPath(frontPts.map((p, k) => `${k === 0 ? 'M' : 'L'} ${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(' '), { sw: 1.8 });
          frontPts = [];
        }
        backPts.push([x, y]);
      }
    }
    if (frontPts.length > 1) svg.addPath(frontPts.map((p, k) => `${k === 0 ? 'M' : 'L'} ${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(' '), { sw: 1.8 });
    if (backPts.length > 1) svg.addPath(backPts.map((p, k) => `${k === 0 ? 'M' : 'L'} ${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(' '), { sw: 1.4, dashed: true });

    svg.addPointLabel(0, -ht, labels.apex || 'O', 0, -13);
    svg.addPointLabel(ax, ay, labels.bot || 'A', -8, 14);
    svg.addPointLabel(bx, by, labels.top || 'B', -14, -2);
    if (toMid) svg.addPointLabel((ax + bx) / 2, (ay + by) / 2, labels.mid || 'M', -14, 0);

    if (dims.rTop) svg.addText(rt + 18, -hf, dims.rTop, { size: 13, italic: false });
    if (dims.rBot) svg.addText(rb + 18, 4, dims.rBot, { size: 13, italic: false });
    return svg.build(390);
  }

  if (input.kind === 'rectPrism') {
    const { w, d, h, labels = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], dims = {} } = input;
    if (!isNum(w) || !isNum(d) || !isNum(h) || w <= 0 || d <= 0 || h <= 0) throw new Error('rectPrism: invalid dims');
    const maxD = Math.max(w, d, h);
    const sc = 130 / maxD;
    const W = w * sc, D = d * sc * 0.55, H = h * sc;
    const ox = D * 0.65, oy = -D * 0.65;
    // Front bottom: F(0,0), G(W,0); Front top: B(0,-H), C(W,-H)
    // Back bottom: E(ox,oy), H(W+ox,oy); Back top: A(ox,-H+oy), D(W+ox,-H+oy)
    const P = {
      F: [0, 0], G: [W, 0], B: [0, -H], C: [W, -H],
      E: [ox, oy], H: [W + ox, oy], A: [ox, -H + oy], D: [W + ox, -H + oy]
    };
    const visible = [['B', 'C'], ['C', 'G'], ['G', 'F'], ['F', 'B'], ['B', 'A'], ['A', 'D'], ['D', 'C'], ['D', 'H'], ['H', 'G']];
    const hidden = [['A', 'E'], ['E', 'F'], ['E', 'H']];
    for (const [u, v] of visible) svg.addLine(P[u][0], P[u][1], P[v][0], P[v][1], { sw: 1.6 });
    for (const [u, v] of hidden) svg.addLine(P[u][0], P[u][1], P[v][0], P[v][1], { sw: 1.2, dashed: true });

    // Shortest path B -> CG -> DH -> E: fraction w/(2w+d) and (w+d)/(2w+d)
    const f1 = w / (w + d + w);
    const f2 = (w + d) / (w + d + w);
    const M1 = [W, -H * (1 - f1)];
    const M2 = [W + ox, -H * (1 - f2) + oy];
    svg.addLine(P.B[0], P.B[1], M1[0], M1[1], { sw: 1.8 });
    svg.addLine(M1[0], M1[1], M2[0], M2[1], { sw: 1.8 });
    svg.addLine(M2[0], M2[1], P.E[0], P.E[1], { sw: 1.4, dashed: true });

    svg.addPointLabel(P.A[0], P.A[1], labels[0], -10, -10);
    svg.addPointLabel(P.B[0], P.B[1], labels[1], -13, -3);
    svg.addPointLabel(P.C[0], P.C[1], labels[2], 12, -4);
    svg.addPointLabel(P.D[0], P.D[1], labels[3], 11, -10);
    svg.addPointLabel(P.E[0], P.E[1], labels[4], -11, -5);
    svg.addPointLabel(P.F[0], P.F[1], labels[5], -13, 6);
    svg.addPointLabel(P.G[0], P.G[1], labels[6], 8, 12);
    svg.addPointLabel(P.H[0], P.H[1], labels[7], 13, 4);

    if (dims.w) svg.addDimArc(P.F[0], P.F[1], P.G[0], P.G[1], dims.w, 12, 1);
    if (dims.d) svg.addDimArc(P.G[0], P.G[1], P.H[0], P.H[1], dims.d, 12, 1);
    if (dims.h) svg.addDimArc(P.D[0], P.D[1], P.H[0], P.H[1], dims.h, 14, 1);
    return svg.build(380);
  }

  throw new Error('drawShortestPath3DH3: unknown kind ' + input.kind);
}

function drawCoordPlaneH3(input) {
  if (!input || !Array.isArray(input.xRange) || !Array.isArray(input.yRange)) {
    throw new Error('drawCoordPlaneH3: xRange and yRange are required');
  }
  const [xmin, xmax] = input.xRange;
  const [ymin, ymax] = input.yRange;
  if (!isNum(xmin) || !isNum(xmax) || !isNum(ymin) || !isNum(ymax) || xmin >= xmax || ymin >= ymax) {
    throw new Error('drawCoordPlaneH3: invalid ranges');
  }
  const svg = createSvgBuilder();
  const plotSize = 260;
  const sc = plotSize / Math.max(xmax - xmin, ymax - ymin);
  const toX = x => x * sc;
  const toY = y => -y * sc;

  // Grid
  if (input.grid) {
    for (let gx = Math.ceil(xmin); gx <= Math.floor(xmax); gx++) {
      svg.addLine(toX(gx), toY(ymin), toX(gx), toY(ymax), { sw: 0.7, stroke: '#cccccc', ignoreAvoid: true });
    }
    for (let gy = Math.ceil(ymin); gy <= Math.floor(ymax); gy++) {
      svg.addLine(toX(xmin), toY(gy), toX(xmax), toY(gy), { sw: 0.7, stroke: '#cccccc', ignoreAvoid: true });
    }
  }

  // Axes with arrows
  svg.addLine(toX(xmin), 0, toX(xmax), 0, { sw: 1.4, ignoreAvoid: true });
  svg.addLine(0, toY(ymin), 0, toY(ymax), { sw: 1.4, ignoreAvoid: true });
  svg.addPath(`M ${(toX(xmax) - 6).toFixed(1)} -3.5 L ${toX(xmax).toFixed(1)} 0 L ${(toX(xmax) - 6).toFixed(1)} 3.5`, { sw: 1.3 });
  svg.addPath(`M -3.5 ${(toY(ymax) + 6).toFixed(1)} L 0 ${toY(ymax).toFixed(1)} L 3.5 ${(toY(ymax) + 6).toFixed(1)}`, { sw: 1.3 });
  svg.addText(toX(xmax) + 10, 0, 'x', { size: 14, italic: true });
  svg.addText(0, toY(ymax) - 11, 'y', { size: 14, italic: true });

  // Ticks
  if (input.ticks) {
    for (const tx of (input.ticks.x || [])) {
      svg.addLine(toX(tx), -3, toX(tx), 3, { sw: 1.1, ignoreAvoid: true });
      svg.addText(toX(tx), 12, String(tx), { size: 12, italic: false, bg: true });
    }
    for (const ty of (input.ticks.y || [])) {
      svg.addLine(-3, toY(ty), 3, toY(ty), { sw: 1.1, ignoreAvoid: true });
      svg.addText(-13, toY(ty), String(ty), { size: 12, italic: false, bg: true });
    }
  }

  // Lines ax + by = c clipped to [xmin, xmax] x [ymin, ymax]
  for (const ln of (input.lines || [])) {
    const { a, b, c, label } = ln;
    if (!isNum(a) || !isNum(b) || !isNum(c) || (a === 0 && b === 0)) throw new Error('invalid line');
    const pts = [];
    if (b !== 0) {
      for (const x of [xmin, xmax]) {
        const y = (c - a * x) / b;
        if (y >= ymin - 1e-6 && y <= ymax + 1e-6) pts.push([x, y]);
      }
    }
    if (a !== 0) {
      for (const y of [ymin, ymax]) {
        const x = (c - b * y) / a;
        if (x > xmin + 1e-6 && x < xmax - 1e-6) pts.push([x, y]);
      }
    }
    if (pts.length >= 2) {
      pts.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
      const p1 = pts[0], p2 = pts[pts.length - 1];
      svg.addLine(toX(p1[0]), toY(p1[1]), toX(p2[0]), toY(p2[1]), { sw: 1.7 });
      if (label) {
        svg.addText(toX(p2[0]) + 16, toY(p2[1]) + 14, label, { size: 13, italic: false, bg: true });
      }
    }
  }

  const ptMap = {};
  for (const p of (input.points || [])) {
    if (!p.name || !isNum(p.x) || !isNum(p.y)) throw new Error('invalid point');
    ptMap[p.name] = [toX(p.x), toY(p.y)];
  }

  for (const [u, v] of (input.segments || [])) {
    if (!ptMap[u] || !ptMap[v]) throw new Error('unknown segment point');
    svg.addLine(ptMap[u][0], ptMap[u][1], ptMap[v][0], ptMap[v][1], { sw: 1.7 });
  }

  for (const ra of (input.rightAngles || [])) {
    const v = ptMap[ra.vertex], p1 = ptMap[ra.p1], p2 = ptMap[ra.p2];
    if (!v || !p1 || !p2) throw new Error('unknown rightAngle point');
    svg.addRightAngle(v[0], v[1], p1[0], p1[1], p2[0], p2[1], 8);
  }

  for (const p of (input.points || [])) {
    const [px, py] = ptMap[p.name];
    if (p.dot) svg.addDot(px, py, 2.8);
    if (p.name === 'O') {
      svg.addPointLabel(px, py, 'O', p.dx !== undefined ? p.dx : -11, p.dy !== undefined ? p.dy : 12);
    } else {
      svg.addPointLabel(px, py, p.name, p.dx, p.dy, [0, -1]);
    }
  }

  return svg.build(370);
}


function drawNumberLineK04(input) {
    if (!input || !Array.isArray(input.range) || input.range.length !== 2) {
      throw new Error("drawNumberLineK04: range [min, max]가 필요합니다.");
    }
    const minV = Number(input.range[0]);
    const maxV = Number(input.range[1]);
    const step = input.step === undefined ? 1 : Number(input.step);
    if (!Number.isFinite(minV) || !Number.isFinite(maxV) || minV >= maxV || !Number.isFinite(step) || step <= 0) {
      throw new Error("drawNumberLineK04: 올바른 range와 step이 필요합니다.");
    }

    const points = Array.isArray(input.points) ? input.points : [];
    for (const pt of points) {
      const v = Number(pt.value);
      if (!Number.isFinite(v) || v < minV || v > maxV) {
        throw new Error("drawNumberLineK04: 점의 값이 range 범위 밖입니다.");
      }
    }

    const targetW = Math.max(340, Math.min(420, Number(input.width) || 380));
    const totalH = 96;
    const axisY = 50;
    const leftArrowX = 16;
    const rightArrowX = targetW - 16;
    const spanLeft = 44;
    const spanRight = targetW - 44;
    const mapX = (v) => spanLeft + ((v - minV) / (maxV - minV)) * (spanRight - spanLeft);

    const parts = [];
    parts.push(`<rect x="0" y="0" width="${targetW}" height="${totalH}" fill="#ffffff"/>`);
    parts.push(`<line x1="${leftArrowX}" y1="${axisY}" x2="${rightArrowX}" y2="${axisY}" stroke="#000000" stroke-width="1.5"/>`);
    parts.push(`<polygon points="${leftArrowX},${axisY} ${leftArrowX + 8},${axisY - 4} ${leftArrowX + 8},${axisY + 4}" fill="#000000"/>`);
    parts.push(`<polygon points="${rightArrowX},${axisY} ${rightArrowX - 8},${axisY - 4} ${rightArrowX - 8},${axisY + 4}" fill="#000000"/>`);

    const count = Math.round((maxV - minV) / step);
    for (let i = 0; i <= count; i++) {
      const v = Math.round((minV + i * step) * 1e9) / 1e9;
      if (v > maxV + 1e-9) break;
      const x = mapX(v);
      parts.push(`<line x1="${x.toFixed(2)}" y1="${axisY - 5}" x2="${x.toFixed(2)}" y2="${axisY + 5}" stroke="#000000" stroke-width="1.2"/>`);
      const labelTxt = formatMathTextK04(v);
      parts.push(
        `<text x="${x.toFixed(2)}" y="${axisY + 23}" text-anchor="middle" font-family="serif" font-size="14" fill="#000000">${escXmlK04(labelTxt)}</text>`
      );
    }

    for (const pt of points) {
      const x = mapX(Number(pt.value));
      parts.push(`<circle cx="${x.toFixed(2)}" cy="${axisY}" r="4" fill="#000000"/>`);
      if (pt.label) {
        const isVar = /^[A-Za-z]$/.test(String(pt.label).trim());
        const styleAttr = isVar ? ` font-style="italic"` : "";
        parts.push(
          `<text x="${x.toFixed(2)}" y="${axisY - 14}" text-anchor="middle" font-family="serif" font-size="14"${styleAttr} fill="#000000">${escXmlK04(pt.label)}</text>`
        );
      }
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${targetW}" height="${totalH}" viewBox="0 0 ${targetW} ${totalH}">${parts.join("")}</svg>`;
  }


/* unmasked PT: figCoord */
/* unmasked PT: figStoryGraph */
/* unmasked PT: figNumLineSub */
/* unmasked PT: figVesselSVG */
/* unmasked PT: figGridMap */
/* unmasked PT: figFiveCoordPanels */
/* unmasked PT: figFiveStoryPanels */
// === _paraphraseStem ===

function _paraphraseStem(stem) {
  if (!stem || typeof stem !== 'string') return stem;
  const tokens = [];
  let s = stem.replace(/(\$[^$]*\$|<[^>]*>)/g, (m) => {
    tokens.push(m);
    return `\uE000${tokens.length - 1}\uE001`;
  });
  const rules = [["모든 변의 길이가 같고 모든 내각의 크기가 같은 ", "변의 길이가 전부 같고 내각의 크기가 모두 동일한 "], ["이 다각형의 이름을 ", "이 정다각형의 명칭을 "], ["중 어느 것으로 나누어도 ", "가운데 어느 수로 나누더라도 "], ["에 가장 가까운 수를 ", "과 제일 가까운 자연수를 "], ["다음 네 일차방정식 ㄱ~ㄹ 중 ", "아래에 제시된 네 개의 일차방정식 ㄱ~ㄹ 가운데 "], ["해가 같은 두 방정식의 짝을 ", "해가 서로 일치하는 두 방정식을 짝지은 것을 "], ["서로 맞물려 도는 두 톱니바퀴 ", "맞물려서 함께 회전하는 두 톱니바퀴 "], ["이와 맞물려 도는 ", "함께 맞물려 회전하는 "], ["회전한다고 한다.", "회전한다."], ["아버지와 삼촌의 나이의 합은 ", "두 사람의 나이를 더한 값은 "], ["아버지의 나이를 구하시오.", "아버지가 몇 세인지 구하여라."], ["더 많고, ", "많으며, "], ["을 간단히 하여 ", "을 정리하여 "], ["로 나타낼 때, ", " 꼴로 고칠 때, "], ["를 간단히 하였을 때, ", "을 정리하여 간단히 한 식에서 "], ["의 계수와 상수항의 합을 ", "의 계수와 상수항을 더한 값을 "], ["진열장 선반 위에 줄을 맞추어 ", "진열대 선반에 나란히 줄지어 "], ["같게 하려고 할 때, ", "동일하게 맞추고자 할 때, "], ["최대 몇 개의 선반이 필요한지 ", "필요한 선반은 최대 몇 개인지 "], ["서로 맞물려 돌아간다.", "서로 맞물려서 회전한다."], ["회전하기 시작하여 ", "돌아가기 시작한 뒤 "], ["몇 바퀴 회전하는지 ", "총 몇 바퀴를 도는지 "], ["배가 되는 때는 몇 년 후인지 ", "배가 되는 시점은 몇 년 뒤인지 "], ["올해 ", "현재 "], ["어머니의 나이는 ", "어머니 나이는 "], ["소수이다.)", "소수로 정한다.)"], ["다음 식 ", "아래에 제시된 식 "], ["홀수일 때의 식을 ", "홀수인 경우의 식을 "], ["짝수일 때의 식을 ", "짝수인 경우의 식을 "], ["라 하자. ", "라고 할 때, "], ["세 변의 길이가 각각 ", "세 변 길이가 차례대로 "], ["삼각형을 그리려고 한다.", "삼각형을 만들고자 한다."], ["가능한 자연수 ", "조건을 만족하는 자연수 "], ["의 약수는 ", "의 모든 약수는 "], ["그중 ", "이 가운데 "], ["의 소인수의 합을 구하시오.", "의 소인수를 모두 더한 값을 계산하여라."], ["최소공배수를 고르시오.", "최소공배수가 무엇인지 선택하시오."], ["최대공약수를 고르시오.", "최대공약수가 무엇인지 선택하시오."], ["다음 계산식 중 옳은 식의 개수를 구하시오.", "아래에 제시된 계산식 가운데 계산 결과가 바른 식이 모두 몇 개인지 답하여라."], ["다음 중 좌표평면에 대한 옳은 설명의 개수를 구하시오.", "아래에서 좌표평면에 관한 바른 설명이 모두 몇 개인지 답하여라."], ["어느 사분면에도 속하지 않는다.", "어떤 사분면에도 포함되지 않는다."], ["어떤 다면체는 밑면이 하나이고 옆면의 모양이 모두 삼각형이며,", "어느 다면체는 밑면이 1개뿐이고 옆면이 전부 삼각형 모양이며,"], ["이 다면체의 이름을 ", "이 입체도형의 명칭을 "], ["탁구 동호회와 사진 동호회에 ", "탁구 동아리와 사진 동아리에 "], ["탁구 동호회는 ", "탁구 동아리는 "], ["사진 동호회는 ", "사진 동아리는 "], ["정기 모임을 한다.", "정기 모임을 가진다."], ["정기 모임을 하는 것은 며칠 후인지 ", "모임을 함께 여는 날은 며칠 뒤인지 "], ["한 꼭짓점에서 대각선을 그어 나눈 삼각형이 ", "하나의 꼭짓점에서 대각선을 그어 분할한 삼각형이 "], ["다각형이 있다. 이 다각형의 대각선은 ", "다각형에서 전체 대각선은 "], ["직육면체 모양의 그릇에 물을 가득 채운 후, 그릇을 기울여 물을 흘려 보냈더니 ", "직육면체 형태의 용기에 물을 끝까지 채운 뒤 기울여서 물을 쏟아내었더니 "], ["흘려 보낸 물의 양을 ", "쏟아낸 물의 부피를 "], ["왼쪽에 있는 수와 오른쪽에 있는 수의 합이 가운데 수가 되도록 계속해서 수를 적었다.", "양옆에 놓인 두 수의 합이 가운데 수가 되는 규칙으로 수를 차례대로 나열했다."], ["첫 번째의 수 ", "첫 번째 수 "], ["두 번째의 수 ", "두 번째 수 "], ["세 번째의 수 ", "세 번째 수 "], ["번째에 나오는 수를 ", "번째 위치에 오는 수를 "], ["다음 설명 중에서 ", "아래에 제시된 설명 가운데 "], ["다음 설명 중 ", "제시된 내용 가운데 "], ["다음 그림에서 ", "아래에 제시된 그림에서 "], ["다음 그림과 같이 ", "아래 그림에 나타난 것처럼 "], ["다음 그림과 같은 ", "아래 그림에 주어진 것과 같은 "], ["다음 그림은 ", "아래에 제시된 그림은 "], ["다음 바둑판에서 ", "아래 바둑판 모양에서 "], ["다음 표는 ", "아래에 정리된 표는 "], ["다음 표에서 ", "아래의 표를 보고 "], ["다음 표의 ", "아래에 제시된 표에서 "], ["다음 수 중에서 ", "제시된 수들 가운데 "], ["다음 수 중 ", "주어진 수 가운데 "], ["다음 수를 ", "아래에 주어진 수들을 "], ["다음 중에서 ", "아래의 항목 가운데 "], ["다음 중 ", "아래에서 "], ["다음 식을 ", "주어진 식을 "], ["다음 식의 값을 ", "주어진 식을 계산한 값을 "], ["다음 식의 계산 결과를 ", "아래 식을 계산한 결과를 "], ["다음 식의 그래프 중 ", "아래 식들의 그래프 가운데 "], ["다음 식 중 ", "아래에 제시된 식 가운데 "], ["다음 관계식 중에서 ", "아래에 주어진 관계식 가운데 "], ["그 그래프가 ", "그래프가 "], ["사분면을 지나는 것의 개수를 구하시오.", "사분면을 통과하는 식이 몇 개인지 답하여라."], ["사이의 관계를 나타내는 식의 그래프가 ", "간의 관계식을 그린 그래프가 "], ["여러 주머니에 나누어 담으려고 한다.", "여러 개의 주머니에 나누어 담고자 한다."], ["마지막 주머니를 제외한 모든 주머니에는 ", "맨 마지막 주머니를 뺀 나머지 주머니에는 "], ["구슬을 남기지 않고 담을 수 있는 주머니의 개수의 최댓값을 ", "구슬이 남지 않도록 담을 때 주머니 수의 최댓값을 "], ["어떤 구의 반지름의 길이를 ", "한 구에서 반지름 길이를 "], ["배 늘이면 겉넓이는 몇 배가 되는지 구하시오.", "배로 늘릴 경우 겉넓이는 몇 배로 커지는지 구하여라."], ["다음 관계식 중 ", "아래의 관계식 가운데 "], ["다음 문장 중 ", "아래의 문장 가운데 "], ["다음 ㄱ~ㅁ 중 ", "아래의 ㄱ~ㅁ 가운데 "], ["다음은 ", "아래에 제시된 내용은 "], ["다음 계산 과정에서 ", "아래의 계산 과정을 보고 "], ["다음 계산 과정의 ", "아래에 제시된 계산 과정의 "], ["다음 계산 결과를 ", "아래 식을 계산한 결과를 "], ["다음 일차방정식의 해를 ", "주어진 일차방정식을 만족하는 해를 "], ["다음 일차방정식 ", "주어진 일차방정식 "], ["다음 일차방정식을 ", "주어진 일차방정식을 "], ["다음 부등식을 ", "주어진 부등식을 "], ["다음 그래프는 ", "아래의 그래프는 "], ["다음 자료는 ", "아래에 주어진 자료는 "], ["다음 전개도를 ", "제시된 전개도를 "], ["다음 입체도형 중 ", "아래의 입체도형 가운데 "], ["다음 다각형에 대한 ", "주어진 다각형의 "], ["다음 조건을 ", "아래의 조건을 "], ["오른쪽 그림과 같이 ", "제시된 그림과 같이 "], ["오른쪽 그림에서 ", "제시된 그림에서 "], ["옳지 않은 것을 고르시오.", "바르지 않은 것을 선택하시오."], ["옳지 않은 설명을 고르시오.", "틀린 설명을 선택하시오."], ["틀린 것을 고르시오.", "올바르지 않은 것을 선택하시오."], ["옳은 것을 고르시오.", "올바른 것을 선택하시오."], ["옳은 설명을 고르시오.", "바른 설명을 선택하시오."], ["옳은 설명을 모두 고르시오.", "바른 설명을 전부 선택하시오."], ["옳은 설명 두 개를 짝지은 것을 고르시오.", "올바른 설명 2가지를 묶은 것을 선택하시오."], ["옳은 문장만으로 짝지은 것을 고르시오.", "바른 문장끼리 짝을 지은 것을 선택하시오."], ["바르게 나타낸 것을 고르시오.", "알맞게 표현한 것을 선택하시오."], ["바르게 짝 지은 것을 고르시오.", "올바르게 연결한 것을 선택하시오."], ["바르게 짝지어진 것을 고르시오.", "올바르게 연결된 것을 선택하시오."], ["바르게 묶은 것을 고르시오.", "올바르게 묶어 놓은 것을 선택하시오."], ["모두 묶은 것을 고르시오.", "전부 묶어 놓은 것을 선택하시오."], ["짝지은 것 중 옳지 않은 것을 고르시오.", "연결한 것 가운데 틀린 것을 선택하시오."], ["작은 것부터 차례대로 나열한 것을 고르시오.", "크기가 작은 순서대로 나열한 것을 선택하시오."], ["작은 수부터 차례대로 나열한 것을 고르시오.", "크기가 작은 순서대로 배열한 것을 선택하시오."], ["큰 수부터 차례대로 나열할 때 ", "크기가 큰 순서대로 배열할 때 "], ["작은 것부터 차례로 나열하면 ", "크기가 작은 순서대로 배열할 때 "], ["작은 수부터 차례대로 나열할 때의 ", "크기가 작은 순서대로 배열할 때의 "], ["가장 큰 것을 고르시오.", "제일 큰 것을 선택하시오."], ["가장 작은 것을 고르시오.", "제일 작은 것을 선택하시오."], ["모두 몇 개인지 구하시오.", "전체 몇 개인지 답하시오."], ["몇 개인지 구하시오.", "총 몇 개가 있는지 구하여라."], ["의 개수를 구하시오.", "의 총 개수를 구하여라."], ["개수를 구하시오.", "개수가 몇 개인지 구하여라."], ["크기를 구하시오.", "크기가 얼마인지 구하여라."], ["길이를 구하시오.", "길이가 얼마인지 구하여라."], ["넓이를 구하시오.", "넓이가 얼마인지 구하여라."], ["부피를 구하시오.", "부피가 얼마인지 구하여라."], ["겉넓이를 구하시오.", "겉넓이가 얼마인지 구하여라."], ["좌표를 고르시오.", "좌표를 바르게 선택하시오."], ["값을 구하시오.", "값을 계산하여라."], ["값을 고르시오.", "값을 선택하여라."], [" 구하시오.", " 구하여라."], [" 고르시오.", " 선택하시오."], [" 나타내시오.", " 표현하시오."], [" 찾으시오.", " 찾아 쓰시오."], ["색칠한 부분의 ", "어둡게 칠한 영역의 "], ["어두운 부분의 ", "색칠된 영역의 "], ["빗금 친 부분의 ", "어둡게 표시된 영역의 "], ["남는 부분 없이 ", "자투리가 남지 않게 "], ["빈틈없이 ", "빈 공간 없이 "], ["정기 점검을 한다.", "정기적인 점검을 진행한다."], ["정기 점검을 ", "시설 점검을 "], ["함께 열렸다면", "동시에 개최되었다면"], ["처음으로 다시 ", "최초로 다시 "], ["나타낸 것이다.", "그려 놓은 것이다."], ["조사하여 나타낸 ", "조사해 정리한 "], ["소인수분해하여 ", "소인수분해한 결과 "], ["소인수분해한 결과가 ", "소인수분해하였을 때 "], ["어떤 자연수의 제곱이 되도록", "자연수의 제곱수가 되게"], ["어떤 자연수의 제곱이 되게", "자연수의 제곱수가 되도록"], ["가장 작은 자연수", "제일 작은 자연수"], ["가장 큰 자연수", "제일 큰 자연수"], ["가장 작은 수", "제일 작은 수"], ["가장 큰 수", "제일 큰 수"], ["가장 높은 ", "제일 높은 "], ["가장 낮은 ", "제일 낮은 "], ["가장 많은 ", "제일 많은 "], ["가장 적은 ", "제일 적은 "], ["회전축을 포함하는 평면으로 자른 단면", "회전축을 지나도록 평면으로 자른 단면"], ["회전축에 수직인 평면으로 자른 단면", "회전축과 수직을 이루는 평면으로 자른 단면"], ["서로 평행할 때", "평행한 상태일 때"], ["서로 합동일 때", "합동인 관계일 때"], ["전개도를 접어 ", "주어진 전개도를 접어서 "], ["계산 결과가 ", "계산한 값이 "], ["알맞은 수를 ", "들어갈 수를 "], ["알맞은 것은?", "적절한 것은?"], ["알맞은 것을 ", "적절한 것을 "], ["알맞은 그래프를 ", "가장 적절한 그래프를 "], ["에 대한 설명으로 ", "에 관한 설명 가운데 "], ["에 대한 설명 중 ", "에 관한 내용 가운데 "], ["에 대한 설명이다.", "을 설명한 것이다."], ["에 대한 ", "에 관한 "], ["의 개수를 ", "의 수를 "], ["둘레의 ", "테두리 전체의 "], ["차례로 나타낸 것을 ", "순서대로 짝지은 것을 "], ["단, 단위 ", "단위는 제외하며 "], [" 하려고 한다.", " 하고자 한다."], [" 만들려고 한다.", " 만들고자 한다."], [" 놓으려고 한다.", " 배치하고자 한다."], [" 나누어 주려고 한다.", " 배분하고자 한다."], ["남김없이 ", "하나도 남기지 않고 "], ["남는 사람 없이 ", "빠지는 인원 없이 "], ["똑같이 나누어 주", "동일한 수로 배분해 주"], ["나누어 담", "분배해 담"], ["나누어 주", "배분해 주"], ["구성된 ", "이루어진 "], [" 중에서 ", " 가운데 "], ["보다 크고 ", "초과이며 "], ["보다 작은 ", "미만인 "], ["이 중 ", "이 가운데 "], ["그 뒤 ", "그 이후 "], ["이때 ", "이 경우 "], ["가능한 한 ", "최대한 "], ["되도록 많은 ", "가장 많은 "], ["되도록 하는 ", "만족시키는 "], ["걸린다고 한다.", "소요된다."], ["동시에 ", "한꺼번에 "], ["함께 ", "같이 "], ["같은 크기의 ", "동일한 크기의 "], ["일정한 간격으로 ", "정해진 간격마다 "], ["반복된다.", "되풀이된다."], ["조건을 만족하는 ", "주어진 조건에 맞는 "], ["어떤 자연수", "어느 자연수"], [" 가 되었다.", " 가 나왔다."], ["몇 명에게 ", "몇 사람에게 "], ["수들의 합을 ", "수들을 모두 더한 값을 "], ["합은 얼마인지 ", "합이 몇인지 "], ["하였다.", "했다."], ["되었다.", "됐다."], [" 사이에 있는 ", " 사이의 "], [" 사이의 거리가 ", " 간 거리가 "], [" 절댓값이 같을 때,", " 절댓값이 동일할 때,"], [" 마주 보는 면에 ", " 서로 마주 보는 면에 "], [" 두 수의 곱은 ", " 두 수의 곱이 "], [" 두 수의 합은 ", " 두 수의 합이 "], [" 두 수의 곱을 ", " 두 수를 곱한 값을 "], ["세 수 ", "주어진 세 개의 수 "], ["두 자연수 중 ", "두 개의 자연수 가운데 "], ["두 일차방정식 ", "주어진 두 일차방정식 "], ["두 정수 ", "두 개의 정수 "], ["두 유리수 ", "두 개의 유리수 "], ["원에 샀다.", "원에 구입했다."], ["할인을 받았을 때", "할인을 적용받았을 때"], ["비기는 경우 없이 ", "무승부 없이 "], ["올라가고 ", "올라가며 "], ["내려가고 ", "내려가며 "], ["온도를 나타낼 때 ", "기온을 표기할 때 "], ["사용하고 ", "쓰며 "], ["사용한다.", "쓴다."], ["기구를 탔다.", "놀이기구에 탑승했다."], ["놀이공원에 가서 ", "테마파크에 방문해 "], ["의 해가 같을 때,", "의 해가 서로 일치할 때,"], ["가득 찬다.", "완전히 채워진다."], ["할인하여 판매한다.", "할인해 판매 중이다."], ["거스름돈을 나타내는 식을 ", "거스름돈을 표현한 식을 "], ["나타내는 식을 ", "표현한 식을 "], ["표준 체중은 ", "적정 몸무게는 "], ["작다고 할 때,", "작은 수라고 하면,"], ["크다고 할 때,", "큰 수라고 하면,"], ["이동한다.", "움직인다."], ["기약분수로 나타내면 ", "기약분수 꼴로 고치면 "], ["최대공약수가 ", "최대공약수의 값이 "], ["최소공배수가 ", "최소공배수의 값이 "], ["최대공약수와 최소공배수", "두 수의 최대공약수 및 최소공배수"], ["기록 내용을 ", "측정 기록을 "], ["양의 부호 ", "플러스 부호 "], ["음의 부호 ", "마이너스 부호 "], ["사용하여 수로 ", "이용해 숫자로 "], ["사용하여 나타낼 ", "이용해 표현할 "], ["걸린 시간과 ", "소요된 시간과 "], ["하나의 숫자를 생각하여 ", "임의의 수 하나를 정한 뒤 "], ["처음 생각한 수를 ", "맨 처음 정한 수를 "], ["가로, 세로, 대각선에 놓인 ", "가로와 세로 및 대각선 방향의 "], ["빈칸을 채울 때,", "빈칸에 수를 채워 넣을 때,"], ["다음 순서에 따라 ", "아래의 절차대로 "], ["계산했을 때 나오는 결과를 ", "연산한 뒤 얻어지는 값을 "], ["정비례 관계 ", "정비례하는 관계식 "], ["반비례 관계 ", "반비례하는 관계식 "], ["사이의 관계식을 ", "간의 관계식을 "], ["지나는 식의 개수를 구하시오.", "통과하는 식이 모두 몇 개인지 구하여라."], ["지나는 식은 ", "통과하는 식은 "], ["지나는 것을 ", "통과하는 것을 "], ["지날 때,", "통과할 때,"], ["위에 있고 ", "위에 놓여 있으며 "], ["위에 있는 ", "위에 놓인 "], ["몇 사분면 위의 점인지 ", "어느 사분면에 속하는 점인지 "], ["이야기가 실려 있다.", "문제가 수록되어 있다."], ["작년에 비하여 ", "전년도와 비교해 "], ["증가하여 ", "늘어나서 "], ["감소하고 ", "줄어들고 "], ["유리수 중 ", "유리수 가운데 "], ["기구", "놀이기구"], ["자전거 운동을 한 후 ", "자전거를 탄 직후 "], ["맥박 수는 ", "심박수는 "], ["섭씨온도로 나타내면 ", "섭씨온도로 환산하면 "], ["산업용 로봇 ", "자동화 로봇 "], ["자동차를 완성한다.", "차량 한 대를 조립한다."], ["완성한다.", "마친다."], ["한동안 급격히 오르다가 ", "일정 시간 가파르게 상승하다가 "], ["잠시 변화가 없었고, ", "잠깐 유지된 뒤 "], ["다시 올랐다.", "재차 상승했다."], ["다음 그림의 ", "아래에 제시된 그림의 "], ["다음 계산식 중 옳은 식의 개수를 구하시오.", "아래에 제시된 계산식 가운데 계산 결과가 바른 식이 모두 몇 개인지 답하여라."], ["다음 계산식 중 ", "아래 계산식 가운데 "], ["다음 조건 중 ", "아래의 조건 가운데 "], ["다음 조건이 ", "아래의 조건이 "], ["반지름의 길이가 ", "반지름이 "], ["모든 면이 합동인 ", "각 면이 모두 합동인 "], ["한 꼭짓점에 모인 면의 개수가 ", "한 꼭짓점에 모이는 면의 수가 "], ["내부의 한 점에서 ", "안쪽에 위치한 한 점으로부터 "], ["각 꼭짓점을 잇는 선분을 그었더니 ", "모든 꼭짓점을 선분으로 연결했더니 "], ["한 꼭짓점에서 그을 수 있는 대각선의 개수와 ", "한 꼭짓점에서 그은 대각선의 수와 "], ["생기는 삼각형의 개수의 합이 ", "만들어지는 삼각형의 수의 합이 "], ["세 음의 정수의 곱이 ", "세 개의 음의 정수를 곱한 값이 "], ["두 변수 ", "두 개의 변수 "], ["정비례하고 ", "정비례 관계이고 "], ["같은 방향으로 ", "동일한 방향으로 "], ["주사위를 던져 짝수의 눈이 나오면 ", "주사위 한 개를 굴려 짝수가 나오면 "], ["홀수의 눈이 나오면 ", "홀수가 나오면 "], ["매일 문을 여는 도서관에 ", "연중무휴로 운영하는 도서관에 "], ["서로 만났다고 한다.", "마주쳤다고 한다."], ["둥근 탁자에 둘러앉았다.", "원형 탁자에 둘러앉아 있다."], ["악수하는 총횟수를 ", "악수가 이루어지는 전체 횟수를 "], ["회전축과 직각으로 만나는 평면으로 잘랐을 때,", "회전축에 수직인 평면으로 자를 경우,"], ["자르는 위치가 달라도 ", "자르는 위치에 상관없이 "], ["한 바퀴 회전시켜 만든 것이다.", "일회전하여 얻은 도형이다."], ["각 보기에 표시된 직선을 회전축으로 할 때,", "보기에 나타낸 직선을 축으로 하여 회전시킬 때,"], ["삼각형을 하나로 작도할 수 있는 조건을 ", "단 하나의 삼각형으로 정해지는 조건을 "], ["합동인 삼각형을 작도하기에 필요한 조건이 아닌 것을 ", "합동인 삼각형을 그릴 때 불필요한 조건을 "], ["반드시 합동이라고 할 수 없는 것을 ", "항상 합동이 되지는 않는 것을 "], ["문자를 사용한 식으로 ", "문자가 포함된 식으로 "], ["할인해서 구입한 가격을 ", "할인받아 구매한 금액을 "], ["적립해 준다.", "적립해 주고 있다."], ["몇 잔 사야 하는지 ", "최소 몇 잔을 구매해야 하는지 "], ["만큼 큰 수와 ", "만큼 더 큰 수와 "], ["만큼 큰 수의 곱을 ", "만큼 더 큰 수를 곱한 값을 "], ["길이가 $", "각 변의 길이가 $"], ["정다면체의 이름을 ", "정다면체가 무엇인지 "], ["나누어졌다.", "분할되었다."], ["주어진 ", "제시된 "], ["두 분수 ", "두 개의 분수 "], ["어느 것에 곱해도 그 결과가 자연수가 되는 ", "어느 쪽에 곱하더라도 자연수가 되도록 하는 "], ["의 어느 것에 곱하여도 자연수가 되는 ", " 가운데 어느 수에 곱해도 자연수가 되게 하는 "], ["모두 자연수가 되게 하는 ", "전부 자연수가 되도록 만드는 "], ["값이 아닌 것을 ", "값이 될 수 없는 것을 "], ["소인수분해 할 때,", "소인수분해를 할 때,"], ["소인수분해할 때,", "소인수분해를 할 때,"], ["지수를 ", "지수 값을 "], ["가장 가까운 정수를 ", "제일 가까이 위치한 정수를 "], ["의 역수와 ", "의 역수에 대하여 "], ["의 역수의 곱을 ", "의 역수를 곱한 결과를 "], ["두 자리 자연수가 있다.", "두 자리로 이루어진 자연수가 존재한다."], ["십의 자리 숫자와 일의 자리 숫자를 바꾸면 ", "십의 자리와 일의 자리 숫자를 서로 맞바꾸면 "], ["처음 수보다 ", "원래의 수보다 "], ["좌표평면 위의 ", "좌표평면상에 위치한 "], ["꼭짓점으로 하는 ", "꼭짓점으로 삼는 "], ["올리기로 했다.", "게시하기로 약속했다."], ["구하였더니 ", "계산하였더니 "], ["이었다.", "으로 나왔다."], ["의 총수를 구하여라.", "의 총 개수를 구하여라."], ["로 가는 데 소요된 시간과 ", "로 이동할 때 걸리는 시간과 "], ["는 각각 ", "가 차례대로 "], [" 위의 점이다.", " 위에 놓인 점이다."], [" 중 한 수에 ", " 가운데 한 개의 수에 "], ["을 모두 자연수가 ", "이 모두 자연수가 "], ["자연수 $n$의 ", "자연수 $n$이 가질 수 있는 "], ["양수를 ", "양의 유리수를 "], ["분수를 ", "기약분수를 "], ["다음 도수분포표는 ", "아래에 정리된 도수분포표는 "], ["다음을 모두 만족시키는 ", "아래의 세 조건을 전부 만족하는 "], ["입체도형의 이름을 ", "입체도형이 무엇인지 "], ["수학 점수를 조사하였더니 ", "수학 성적을 집계한 결과 "], ["상대도수의 비를 ", "상대도수의 비율을 "], ["어느 중학교의 ", "한 중학교의 "], ["남학생과 여학생은 각각 ", "남학생 수와 여학생 수가 차례대로 "], ["항상 옳은 등식을 ", "언제나 성립하는 등식을 "], ["면의 개수가 ", "전체 면의 수가 "], ["모서리의 개수와 꼭짓점의 개수의 합을 ", "모서리 수와 꼭짓점 수를 합한 값을 "], ["도수분포다각형을 보고, ", "도수분포다각형에서 "], ["다음 보기에서 ", "제시된 보기 가운데 "], ["상대도수다각형으로 나타내었다.", "상대도수다각형 형태로 그렸다."], ["상대도수 분포를 나타내었다.", "상대도수 분포 그래프를 그렸다."], ["하루 평균 동영상 시청 시간 분포를 ", "일일 평균 영상 시청 시간의 분포를 "], ["전체 학생 수가 서로 다른 두 학급 ", "전체 인원이 각기 다른 두 반 "], ["전체 도수의 비는 ", "총 도수의 비율이 "], ["같은 계급에서 도수의 비는 ", "동일한 계급에 속한 도수의 비율이 "], ["가장 간단한 자연수의 비로 ", "가장 작은 자연수의 비율로 "], ["몸무게를 조사한 결과,", "체중을 조사해 보니"], ["계급의 학생 수가 ", "계급에 속하는 학생이 "], ["회원 수는 모두 ", "전체 회원이 총 "], ["더 많다. 남자 회원 수를 ", "많을 때, 남자 회원이 몇 명인지 "], ["환경 정화 활동을 하면 ", "봉사 활동을 진행하면 "], ["걸리는 날수를 ", "소요되는 일수를 "], ["압력 $x$기압에 반비례한다.", "압력 $x$기압과 반비례 관계를 이룬다."], ["두 반 ", "두 개의 반 "], ["에 관한 상대도수 분포표이다.", "을 정리한 상대도수 분포표이다."], ["조사한 것이다.", "조사해 정리한 표이다."], ["도수분포다각형의 일부가 찢어져 보이지 않는다.", "도수분포다각형 가운데 일부 구간이 훼손되어 가려져 있다."], ["컴퓨터 한글 타수를 ", "한글 타자 속도를 "], ["선분의 길이가 $", "주어진 선분 중 길이가 $"], ["모두 짝 지은 것을 ", "전부 짝지은 것을 "], ["으로 나타낸 것을 ", " 꼴로 표현한 것을 "], ["을 소인수분해하여 ", "을 소인수들의 곱으로 분해하여 "], ["다음 일차방정식의 해 ", "아래에 주어진 일차방정식을 푸는 해 "], ["다음 방정식 ㄱ~ㅁ 중 ", "아래에 제시된 방정식 ㄱ~ㅁ 가운데 "], ["어느 교회에서 ", "한 교회에서 "], ["주민들에게 선물을 전달하는데 ", "이웃들에게 선물 상자를 나누어 줄 때 "], ["다항식 ", "주어진 다항식 "], ["상수항을 ", "상수항의 값을 "], ["정가가 $x$만 원인 전자제품의 ", "정가가 $x$만 원으로 책정된 전자제품의 "], ["판매 가격을 선택하시오.", "실제 판매 금액이 얼마인지 선택하시오."], ["밑면의 반지름이 ", "밑면 반지름의 길이가 "], ["원뿔 모양의 그릇에 ", "원뿔 형태로 된 용기에 "], ["일주일 동안 운동 시간을 ", "주간 운동 시간을 "], ["상대도수의 분포를 나타낸 그래프를 보고,", "상대도수 분포 그래프를 바탕으로"], ["상대도수 그래프를 보고,", "상대도수 분포 그래프를 바탕으로"], ["길이가 $", "네 선분의 길이가 각각 $"], ["인 네 선분 중 ", "인 네 개의 선분 가운데 "], ["서로 다른 세 선분으로 만들 수 있는 삼각형은 ", "서로 다른 세 개의 선분을 골라 만들 수 있는 삼각형이 "], ["같은 온도에서 기체의 부피 ", "일정한 온도에서 기체의 부피 "], ["기압에 반비례한다.", "기압과 반비례 관계를 이룬다."], ["어떤 기체의 부피가 ", "어느 기체의 부피가 "], ["일 때 압력은 ", "인 경우 압력은 "], ["일 때 압력을 ", "인 경우의 압력을 "], ["어떤 정다면체는 ", "어느 정다면체는 "], ["모든 면이 서로 합동인 정삼각형이고,", "각 면이 전부 합동인 정삼각형으로 이루어져 있으며,"], ["각 꼭짓점에 ", "한 꼭짓점마다 "], ["이 정다면체를 ", "이 입체도형을 "], ["한 꼭짓점에서 그을 수 있는 대각선의 개수가 ", "하나의 꼭짓점에서 그을 수 있는 대각선 수가 "], ["다각형의 전체 대각선 수를 ", "다각형에서 대각선의 총 개수를 "], ["다음 계산식 중 옳은 식의 ", "아래에 제시된 계산식 가운데 계산 결과가 바른 식의 "], ["어느 다각형의 꼭짓점 수를 ", "어떤 다각형에서 꼭짓점의 개수를 "], ["한 꼭짓점에서 그을 수 있는 대각선 수를 ", "한 꼭짓점에서 그은 대각선의 개수를 "], ["생기는 삼각형 수를 ", "만들어지는 삼각형의 개수를 "], ["만족하는 다각형을 ", "만족시키는 다각형이 무엇인지 "], ["사흘 동안 학습지 한 묶음의 문제를 모두 풀었다.", "3일 동안 문제집 한 권의 문항을 전부 풀었다."], ["첫째 날에는 전체 문제의 ", "첫날에는 전체 문항의 "], ["둘째 날에는 전체 문제의 ", "둘째 날에는 전체 문항의 "], ["이 학습지의 전체 문제 수를 ", "이 문제집의 전체 문항 수를 "]];
  for (let i = 0; i < rules.length; i++) {
    const [a, b] = rules[i];
    if (s.includes(a)) s = s.split(a).join(b);
  }
  s = s.replace(/일 때,/g, '인 경우,');
  s = s.replace(/이라 할 때,/g, '이라고 하면,');
  s = s.replace(/라고 할 때,/g, '라 하면,');
  s = s.replace(/에 대하여 /g, '에 관하여 ');
  s = s.replace(/에 대해 /g, '에 관해 ');
  s = s.replace(/으로 나눈 나머지/g, '로 나누었을 때의 나머지');
  s = s.replace(/\uE000(\d+)\uE001/g, (_, idx) => tokens[Number(idx)]);
  return s;
}

// === _localizeProblem START ===
function _localizeProblem(res) {
  if (!res || typeof res !== 'object') return res;
  const NAMES_NB = ["수아", "현우", "민수", "윤호", "민지", "지우", "지호", "민서", "민호", "준호", "준희", "지유", "민재", "태호", "시우", "혜수", "지혜", "태희", "민규", "서아", "주희", "윤서", "미희", "은서", "유나", "현서", "승우", "정우", "현수", "지희", "경수", "예지", "준우", "은지", "주호", "은주", "진희", "찬우", "선아", "지아", "예나", "서우", "연우", "건우", "선우", "진우", "시후", "동하", "규하", "서하", "철수", "영희", "영수", "수지", "세아", "채아", "다혜", "예서", "소희", "보미", "소미", "재희", "도희", "도하", "연서", "동규", "가희", "나래", "다해", "라희", "아라", "하리", "수하", "유하", "시하", "태하", "규리", "다희", "건희", "찬희", "승희", "경희", "영서", "민하", "준하", "태우", "재우"];
  const NAMES_B = ["도윤", "지민", "하은", "서준", "예진", "태현", "채원", "서연", "예준", "찬솔", "민준", "재훈", "수진", "지안", "지성", "한빛", "상민", "지연", "지훈", "혜진", "동진", "수빈", "원준", "미란", "태민", "정민", "서진", "성진", "다현", "세영", "하린", "수민", "태성", "미진", "서윤", "재석", "영민", "혜정", "민성", "승현", "경민", "준영", "미영", "나은", "하진", "주형", "지윤", "현진", "소민", "현민", "민정", "하준", "주원", "우진", "현준", "승민", "지환", "도현", "태윤", "재현", "재민", "성민", "성현", "성훈", "동현", "강민", "찬영", "민혁", "민석", "준혁", "승훈", "하윤", "서현", "예은", "예린", "소윤", "유진", "수현", "지원", "나연", "다은", "소연", "채윤", "시은", "가은", "세은", "주은", "아린", "아윤", "지율", "소율", "다인", "한솔", "한결", "라온", "유준", "시윤", "은빈", "가빈", "다빈", "하람", "가람", "나윤"];
  const NOUN_GROUPS = [["도서관", "체육관", "박물관", "미술관", "과학관", "수영장", "운동장", "식물원", "동물원", "영화관", "수족관", "캠핑장", "공연장", "전시장", "복지관", "학원", "공원"], ["문구점", "편의점", "서점", "빵집", "식당", "시장", "화방", "약국"], ["수박", "레몬", "멜론", "자몽"], ["연필", "볼펜", "공책", "형광펜", "필통", "색연필", "수첩", "사인펜"], ["사탕", "초콜릿", "도넛", "머핀", "푸딩", "마카롱", "와플", "베이글"], ["튤립", "카네이션", "백합", "목련", "연꽃", "동백", "벚꽃"], ["소설책", "만화책", "동화책", "위인전", "수필집", "과학책", "역사책"], ["구슬", "바둑돌", "조약돌"], ["마트", "카페", "놀이터", "약수터", "휴게소", "보건소"], ["사과", "포도", "딸기", "복숭아", "바나나", "오렌지", "키위", "망고", "자두", "체리", "참외"], ["지우개", "노트", "색종이", "스티커", "메모지"], ["과자", "쿠키", "젤리", "케이크", "파이", "타르트", "카스텔라", "크래커"], ["우유", "주스", "음료수", "두유", "코코아", "식혜", "보리차"], ["장미", "국화", "개나리", "진달래", "코스모스", "해바라기", "라벤더"]];
  const HOME_BASE_B = ['자택', '별장', '민박'];
  const HOME_BASE_ALL = ['자택', '숙소', '본가'];
  const ELDER_HOME = ['외할머니 댁', '이모 댁', '고모 댁', '삼촌 댁'];

  const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pickRand = arr => arr[Math.floor(Math.random() * arr.length)];

  // Extract visible text from SVG including 1-char <text> sequences
  function extractSvgText(svg) {
    if (typeof svg !== 'string') return '';
    let out = '';
    const re = /<text\b[^>]*>([^<]*)<\/text>/g;
    let m;
    while ((m = re.exec(svg)) !== null) {
      out += m[1];
    }
    return out + ' ' + svg.replace(/<[^>]+>/g, ' ');
  }

  // Collect all text to build a single consistent mapping per problem
  const parts = [];
  for (const k of ['stem', 'question', 'solution', 'explanation', 'answer']) {
    if (typeof res[k] === 'string') parts.push(res[k]);
  }
  if (Array.isArray(res.choices)) {
    for (const c of res.choices) {
      if (typeof c === 'string') parts.push(c);
      else if (c && typeof c.text === 'string') parts.push(c.text);
    }
  }
  for (const k of ['figure', 'svg']) {
    if (typeof res[k] === 'string') parts.push(extractSvgText(res[k]));
  }
  const corpus = parts.join('\n');
  if (!corpus) return res;

  // Mask LaTeX math $...$ before scanning
  const corpusNoMath = corpus.replace(/\$[^$]*\$/g, ' ');

  // Particle suffix regex for Korean word boundary matching
  const NAME_TAIL = '(?=(?:이?(?:는|은|가|와|과|의|를|을|에게|한테|보다|도|만|랑|이랑|네|씨|군|양|야|아|께|께서|처럼|부터|까지|마저|조차|밖에)(?![가-힣])|이(?=[^가-힣]|$)|[^가-힣]|$))';
  const NOUN_TAIL = '(?=(?:은|는|이|가|을|를|의|에|에서|에게|으로|로|와|과|도|만|까지|부터|보다|처럼|마다|이나|나|이라도|라도|랑|이랑|하고|쪽|앞|뒤|옆|안|밖|속|위|아래|값|수|개|원|명|권|송이|자루|봉지|상자|병|잔|통|판|묶음|세트|들){0,3}(?:[^가-힣]|$))';

  const map = new Map();
  const used = new Set();

  // 1. Scan & map names (2-char -> 2-char, same batchim, no collisions)
  const foundNB = [];
  for (const name of NAMES_NB) {
    if (corpusNoMath.includes(name)) { used.add(name);
      const re = new RegExp('(?<![가-힣])' + escRe(name) + NAME_TAIL);
      if (re.test(corpusNoMath) && corpusNoMath.split(name).length - 1 === (corpusNoMath.match(new RegExp(re.source, 'g')) || []).length) {
        foundNB.push(name);
        used.add(name);
      }
    }
  }
  const foundB = [];
  for (const name of NAMES_B) {
    if (corpusNoMath.includes(name)) { used.add(name);
      const re = new RegExp('(?<![가-힣])' + escRe(name) + NAME_TAIL);
      if (re.test(corpusNoMath) && corpusNoMath.split(name).length - 1 === (corpusNoMath.match(new RegExp(re.source, 'g')) || []).length) {
        foundB.push(name);
        used.add(name);
      }
    }
  }

  for (const name of foundNB) {
    const pool = NAMES_NB.filter(x => !used.has(x));
    if (pool.length > 0) {
      const repl = pickRand(pool);
      map.set(name, { repl, isName: true });
      used.add(repl);
    }
  }
  for (const name of foundB) {
    const pool = NAMES_B.filter(x => !used.has(x));
    if (pool.length > 0) {
      const repl = pickRand(pool);
      map.set(name, { repl, isName: true });
      used.add(repl);
    }
  }

  // 2. Scan & map category nouns (same category & same batchim, no collisions)
  for (const grp of NOUN_GROUPS) {
    const found = [];
    for (const w of grp) {
      if (corpusNoMath.includes(w)) { used.add(w);
        const re = new RegExp('(?<![가-힣])' + escRe(w) + NOUN_TAIL);
        if (re.test(corpusNoMath) && corpusNoMath.split(w).length - 1 === (corpusNoMath.match(new RegExp(re.source, 'g')) || []).length) {
          found.push(w);
          used.add(w);
        }
      }
    }
    for (const w of found) {
      const pool = grp.filter(x => !used.has(x));
      if (pool.length > 0) {
        const repl = pickRand(pool);
        map.set(w, { repl, isName: false });
        used.add(repl);
      }
    }
  }

  // 3. Contextual home phrases (never bare '집'!)
  const hasJibeuro = /(?<![가-힣])집으로(?![가-힣])/.test(corpusNoMath);
  const hasHomeCtx = hasJibeuro || /(?<![가-힣])집(?:에서|까지| 앞)(?![가-힣])/.test(corpusNoMath);
  const homeBase = hasHomeCtx ? pickRand(hasJibeuro ? HOME_BASE_B : HOME_BASE_ALL) : null;
  const hasHalmeoni = corpusNoMath.includes('할머니 댁');
  const elderRepl = hasHalmeoni ? pickRand(ELDER_HOME) : null;

  if (map.size === 0 && !homeBase && !elderRepl) return res;

  // Precompile replacement regexes (longest first)
  const entries = Array.from(map.entries()).sort((a, b) => b[0].length - a[0].length);
  const compiled = entries.map(([orig, info]) => ({
    orig,
    repl: info.repl,
    re: new RegExp('(?<![가-힣])' + escRe(orig) + (info.isName ? NAME_TAIL : NOUN_TAIL), 'g')
  }));

  function replacePlainText(str) {
    if (typeof str !== 'string' || !str) return str;
    // Protect LaTeX $...$ and HTML tags
    const tokens = [];
    let s = str.replace(/(\$[^$]*\$|<[^>]*>)/g, m => {
      tokens.push(m);
      return `\uE010${tokens.length - 1}\uE011`;
    });
    // Single-pass token substitution to prevent chain-replacement (A->B then B->C)
    const ph = [];
    for (const item of compiled) {
      if (s.includes(item.orig)) {
        s = s.replace(item.re, () => {
          ph.push(item.repl);
          return `\uE012${ph.length - 1}\uE013`;
        });
      }
    }
    if (homeBase) {
      s = s.replace(/(?<![가-힣])집(에서|까지|으로| 앞)(?![가-힣])/g, (_, tail) => {
        ph.push(homeBase + tail);
        return `\uE012${ph.length - 1}\uE013`;
      });
    }
    if (elderRepl) {
      s = s.replace(/할머니 댁/g, () => {
        ph.push(elderRepl);
        return `\uE012${ph.length - 1}\uE013`;
      });
    }
    if (ph.length > 0) {
      s = s.replace(/\uE012(\d+)\uE013/g, (_, i) => ph[Number(i)]);
    }
    if (tokens.length > 0) {
      s = s.replace(/\uE010(\d+)\uE011/g, (_, i) => tokens[Number(i)]);
    }
    return s;
  }

  function replaceSvg(svg) {
    if (typeof svg !== 'string' || !svg) return svg;
    // 1. Replace normal text nodes inside tags (e.g. <text>민서</text>)
    let s = svg.replace(/>([^<]+)</g, (m, txt) => {
      if (!/[가-힣]/.test(txt)) return m;
      return '>' + replacePlainText(txt) + '<';
    });
    // 2. Replace consecutive 1-char <text ...>c</text> sequences (PT.drawCoordPlaneK22A)
    const textTagRe = /(<text\b[^>]*>)([가-힣])(<\/text>)/g;
    const nodes = [];
    let m;
    while ((m = textTagRe.exec(s)) !== null) {
      const xm = m[1].match(/\bx="([^"]+)"/);
      const ym = m[1].match(/\by="([^"]+)"/);
      nodes.push({
        start: m.index,
        end: m.index + m[0].length,
        open: m[1],
        ch: m[2],
        close: m[3],
        x: xm ? parseFloat(xm[1]) : NaN,
        y: ym ? parseFloat(ym[1]) : NaN
      });
    }
    if (nodes.length >= 2) {
      // Group strictly adjacent <text> tags on the same line (same y, close x)
      const runs = [];
      let cur = [nodes[0]];
      for (let i = 1; i < nodes.length; i++) {
        const prev = nodes[i - 1], nxt = nodes[i];
        const gap = s.slice(prev.end, nxt.start);
        const sameLine = (isNaN(prev.x) || isNaN(nxt.x) || isNaN(prev.y) || isNaN(nxt.y))
          ? true
          : (Math.abs(nxt.y - prev.y) < 2.5 && (nxt.x - prev.x) > 0 && (nxt.x - prev.x) < 28);
        if (/^\s*$/.test(gap) && sameLine) {
          cur.push(nxt);
        } else {
          if (cur.length >= 2) runs.push(cur);
          cur = [nxt];
        }
      }
      if (cur.length >= 2) runs.push(cur);

      // Apply replacements right-to-left on char runs (same-length words only so x coords stay exact)
      const edits = [];
      for (const run of runs) {
        const word = run.map(n => n.ch).join('');
        for (const item of compiled) {
          if (item.orig.length === item.repl.length && word.includes(item.orig)) {
            let pos = 0;
            while ((pos = word.indexOf(item.orig, pos)) !== -1) {
              // Check boundary within the run
              const beforeOk = (pos === 0);
              const afterOk = (pos + item.orig.length === word.length) || /^(?:이|는|은|가|와|과|의|를|을|도|만)$/.test(word.slice(pos + item.orig.length));
              if (beforeOk && afterOk) {
                for (let k = 0; k < item.orig.length; k++) {
                  const nd = run[pos + k];
                  edits.push({ start: nd.start, end: nd.end, rep: nd.open + item.repl[k] + nd.close });
                }
              }
              pos += item.orig.length;
            }
          }
        }
      }
      if (edits.length > 0) {
        edits.sort((a, b) => b.start - a.start);
        for (const e of edits) {
          s = s.slice(0, e.start) + e.rep + s.slice(e.end);
        }
      }
    }
    return s;
  }

  for (const k of ['stem', 'question', 'solution', 'explanation', 'answer']) {
    if (typeof res[k] === 'string') res[k] = replacePlainText(res[k]);
  }
  if (Array.isArray(res.choices)) {
    res.choices = res.choices.map(c => {
      if (typeof c === 'string') return replacePlainText(c);
      if (c && typeof c.text === 'string') return { ...c, text: replacePlainText(c.text) };
      return c;
    });
  }
  for (const k of ['figure', 'svg']) {
    if (typeof res[k] === 'string') res[k] = replaceSvg(res[k]);
  }
  return res;
}
// === _localizeProblem END ===

const __F1_F={
"f1_71_05_03_m1_f11a_u3_1_1_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -pick([2, 3, 4, 5]);
      const items = shuffle([
        { txt: `ㄱ`, ok: false },
        { txt: `ㄱ, ㄴ`, ok: false },
        { txt: `ㄱ, ㄷ`, ok: true },
        { txt: `ㄴ, ㄷ`, ok: false },
        { txt: `ㄱ, ㄴ, ㄷ`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `정비례 관계 $y=${a}x$에 대하여 옳은 설명을 모두 고르시오. ㄱ. 원점을 지난다. ㄴ. 한 쌍의 매끄러운 곡선이다. ㄷ. 제$2$사분면과 제$4$사분면을 지난다.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$y=${a}x$는 원점을 지나는 직선이고 $${a}<0$이므로 제$2$사분면과 제$4$사분면을 지난다. 따라서 옳은 것은 ㄱ, ㄷ이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f11a_u3_1_1_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([6, 8, 12]);
      const items = shuffle([
        { txt: `두 갈래 곡선이다.`, ok: false },
        { txt: `점 $(${k/2}, -2)$를 지난다.`, ok: false },
        { txt: `원점을 지난다.`, ok: true },
        { txt: `제$2$사분면과 제$4$사분면을 지난다.`, ok: false },
        { txt: `$x>0$일 때 $x$가 증가하면 $y$도 증가한다.`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `반비례 관계 $y=-\\dfrac{${k}}{x}$의 그래프에 대한 설명으로 옳지 않은 것을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `반비례 관계의 그래프는 원점을 지나지 않으므로 옳지 않은 것은 ${CIRCLED[ansIdx]}이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f11a_u3_1_1_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x1 = pick([2, 3]), y1 = pick([2, 3, 4]);
      const a = x1 * y1;
      const x2 = pick([2, 3]);
      const b = a * x2;
      return {
        stem: `반비례 관계 $y=\\dfrac{a}{x}$의 그래프가 점 $(${x1}, ${y1})$을 지나고, 정비례 관계 $y=ax$의 그래프가 점 $(${x2}, b)$를 지난다. $a+b$의 값을 구하시오.`,
        choices: [],
        answer: String(a + b),
        solution: `$a=${x1}\\times ${y1}=${a}$이고 $b=${a}\\times ${x2}=${b}$이므로 $a+b=${a + b}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f11a_u3_1_2_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = 12;
      const items = shuffle([
        { txt: `ㄱ`, ok: false },
        { txt: `ㄴ`, ok: false },
        { txt: `ㄱ, ㄴ`, ok: true },
        { txt: `ㄴ, ㄷ`, ok: false },
        { txt: `ㄱ, ㄴ, ㄷ`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `반비례 관계 $y=\\dfrac{${k}}{x}$의 그래프에 대한 설명으로 옳은 것을 바르게 묶은 것을 고르시오. ㄱ. 점 $(3, 4)$를 지난다. ㄴ. 두 갈래의 매끄러운 곡선이다. ㄷ. 제$2$사분면과 제$4$사분면을 지난다.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$y=\\dfrac{12}{x}$는 제$1, 3$사분면을 지나므로 ㄷ은 거짓이고 ㄱ, ㄴ이 옳다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f11a_u3_1_3_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([8, 12, 16]);
      const items = shuffle([
        { txt: `ㄱ`, ok: false },
        { txt: `ㄱ, ㄴ`, ok: false },
        { txt: `ㄱ, ㄷ`, ok: false },
        { txt: `ㄴ, ㄷ`, ok: false },
        { txt: `ㄱ, ㄴ, ㄷ`, ok: true }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `반비례 관계 $y=-\\dfrac{${k}}{x}$의 그래프에 대한 설명 중 옳은 것을 모두 묶은 보기를 고르시오. ㄱ. 점 $(-4, ${k/4})$를 지난다. ㄴ. 두 갈래의 매끄러운 곡선으로 이루어진다. ㄷ. 제$2$사분면과 제$4$사분면을 지난다.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `ㄱ, ㄴ, ㄷ 모두 옳은 설명이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1b_u3_1_1_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const t1 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '3', '6', '9', '12']]);
      const t2 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '2', '5', '8', '11']]);
      const t3 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '-2', '-4', '-6', '-8']]);
      const t4 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '12', '6', '4', '3']]);
      const t5 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '1', '4', '9', '16']]);
      const fig = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;"><div>① ${t1}</div><div>② ${t2}</div><div>③ ${t3}</div><div>④ ${t4}</div><div>⑤ ${t5}</div></div>`;
      return {
        stem: `다음 그림에서 다섯 표 가운데 $x$와 $y$가 정비례하는 표는 몇 개인지 구하시오.`,
        choices: [],
        answer: '2',
        solution: `$y=ax$ 꼴인 ①($y=3x$)과 ③($y=-2x$)의 $2$개이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1b_u3_1_1_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -pick([2, 3]);
      const panels = [
        { ok: true, range: 5, items: [{ type: 'line', a }, { type: 'point', x: 1, y: a, label: `(1,${a})` }] },
        { ok: false, range: 5, items: [{ type: 'line', a: -a }, { type: 'point', x: 1, y: -a, label: `(1,${-a})` }] },
        { ok: false, range: 5, items: [{ type: 'line', a: 1/a }] },
        { ok: false, range: 5, items: [{ type: 'line', a: -1/a }] },
        { ok: false, range: 5, items: [{ type: 'hyper', k: a }] }
      ];
      const sh = shuffle(panels);
      const ansIdx = sh.findIndex(p => p.ok);
      const fig = figFiveCoordPanels(sh);
      return {
        stem: `다음 그림에서 정비례 관계 $y=${a}x$의 그래프를 고르시오.`,
        choices: ['그래프 ①', '그래프 ②', '그래프 ③', '그래프 ④', '그래프 ⑤'],
        answer: CIRCLED[ansIdx],
        solution: `원점과 점 $(1, ${a})$를 지나는 직선은 ${CIRCLED[ansIdx]}이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1b_u3_1_1_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = pick([3, 4, 5]), a = -pick([2, 3, 4]);
      const y = a * x;
      return {
        stem: `정비례 관계 $y=ax$의 그래프가 점 $(${x}, ${y})$를 지날 때, $a$의 값을 구하시오.`,
        choices: [],
        answer: String(a),
        solution: `$${y}=${x}a$이므로 $a=${a}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1b_u3_1_1_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([3, 4, 5]);
      const a = 2 * k;
      const b = -3;
      const y2 = k * b;
      return {
        stem: `정비례 관계 $y=${k}x$의 그래프가 점 $(2, a)$, $(b, ${y2})$를 지날 때, $a-b$의 값을 구하시오.`,
        choices: [],
        answer: String(a - b),
        solution: `$a=${k}\\times 2=${a}$, $${y2}=${k}b$에서 $b=${b}$이므로 $a-b=${a}-(${b})=${a - b}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1b_u3_1_1_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const yQ = pick([16, 20, 24]);
      const xP = pick([3, 4, 6]);
      const area = (xP * yQ) / 2;
      const a = yQ / xP;
      if (a !== Math.floor(a)) return null;
      const fig = figCoord(6, [
        { type: 'line', a: 1.5 },
        { type: 'poly', pts: [[0, 0], [0, 4], [2.5, 4]] },
        { type: 'point', x: 2.5, y: 4, label: 'P' },
        { type: 'point', x: 0, y: 4, label: 'Q' }
      ], { noNumbers: true });
      return {
        stem: `다음 그림에서 정비례 관계 $y=ax$의 그래프가 제$1$사분면 위의 점 $P$를 지난다. $P$에서 $y$축에 내린 수선의 발을 $Q$라 하고 $Q$의 $y$좌표가 $${yQ}$라고 하자. 삼각형 $POQ$의 넓이가 $${area}$일 때, $a$의 값을 구하시오.`,
        choices: [],
        answer: String(a),
        solution: `$\\dfrac{1}{2}\\times ${yQ}\\times PQ=${area}$에서 $PQ=${xP}$이므로 $P(${xP}, ${yQ})$이다. 따라서 $a=\\dfrac{${yQ}}{${xP}}=${a}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1b_u3_1_1_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `한 봉지에 $900$원인 씨앗 $x$봉지의 값 $y$원`, ok: false },
        { txt: `$x$원인 공책을 사고 $10000$원을 냈을 때의 거스름돈 $y$원`, ok: false },
        { txt: `가로가 $x\\,\\mathrm{cm}$, 세로가 $9\\,\\mathrm{cm}$인 직사각형의 넓이 $y\\,\\mathrm{cm}^{2}$`, ok: false },
        { txt: `$360\\,\\mathrm{L}$의 물을 분당 $x\\,\\mathrm{L}$씩 빼낼 때 걸리는 시간 $y$분`, ok: true },
        { txt: `시속 $x\\,\\mathrm{km}$로 $3$시간 동안 걸은 거리 $y\\,\\mathrm{km}$`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 중 $x$와 $y$가 반비례하는 상황을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$xy=360$, 즉 $y=\\dfrac{360}{x}$이므로 반비례하는 상황은 ${CIRCLED[ansIdx]}이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1b_u3_1_1_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = -pick([12, 24]);
      const a = k / -4, b = k / -3;
      const fig = figTableHTML(['$x$', '-4', '-2', 'b', '6'], [['$y$', 'a', String(k/-2), '-3', String(k/6)]]);
      return {
        stem: `다음 그림에서 표와 같이 $x$와 $y$가 반비례할 때, $a+b$의 값을 구하시오.`,
        choices: [],
        answer: String(a + b),
        solution: `$xy=${k}$이므로 $a=${a}, b=${b}$이고 $a+b=${a + b}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1b_u3_1_1_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([4, 6, 8]);
      const items = shuffle([
        { txt: `원점을 지난다.`, ok: false },
        { txt: `그래프는 직선이다.`, ok: false },
        { txt: `점 $(2, ${k/2})$를 지난다.`, ok: false },
        { txt: `제$2$사분면과 제$4$사분면을 지난다.`, ok: true },
        { txt: `각 사분면에서 $x$가 증가하면 $y$는 감소한다.`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `반비례 관계 $y=-\\dfrac{${k}}{x}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `-$${k}<0$이므로 그래프는 제$2$사분면과 제$4$사분면을 지난다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1b_u3_1_1_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([6, 12]);
      const x1 = 3, y1 = a / x1;
      const y2 = -3, k = a / y2;
      const fig = figCoord(6, [
        { type: 'hyper', k: a },
        { type: 'point', x: x1, y: y1, label: `(${x1}, ${y1})`, proj: true },
        { type: 'point', x: k, y: y2, label: `(k, ${y2})`, proj: true }
      ]);
      return {
        stem: `다음 그림에서 반비례 관계 $y=\\dfrac{a}{x}$의 그래프가 두 점 $(${x1}, ${y1})$과 $(k, ${y2})$를 지날 때, $k$의 값을 구하시오.`,
        choices: [],
        answer: String(k),
        solution: `$a=${x1}\\times ${y1}=${a}$이므로 $k=\\dfrac{${a}}{${y2}}=${k}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1b_u3_1_1_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([12, 24]);
      const x1 = 4, a = k / x1;
      const y2 = -6, b = k / y2;
      const fig = figCoord(8, [
        { type: 'hyper', k },
        { type: 'point', x: x1, y: a, label: `(${x1}, a)`, proj: true },
        { type: 'point', x: b, y: y2, label: `(b, ${y2})`, proj: true }
      ]);
      return {
        stem: `다음 그림에서 반비례 관계 $y=\\dfrac{${k}}{x}$의 그래프가 두 점 $(${x1}, a)$와 $(b, ${y2})$를 지날 때, $a+b$의 값을 구하시오.`,
        choices: [],
        answer: String(a + b),
        solution: `$a=\\dfrac{${k}}{${x1}}=${a}$, $b=\\dfrac{${k}}{${y2}}=${b}$이므로 $a+b=${a + b}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1b_u3_1_1_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const area = pick([18, 24, 30, 36]);
      const fig = figCoord(6, [
        { type: 'hyper', k: 6 },
        { type: 'poly', pts: [[0, 0], [3, 0], [3, 2], [0, 2]] },
        { type: 'point', x: 3, y: 2, label: 'P' },
        { type: 'point', x: 3, y: 0, label: 'A', dx: 4, dy: 12 },
        { type: 'point', x: 0, y: 2, label: 'B', dx: -14, dy: 4 }
      ], { noNumbers: true });
      return {
        stem: `다음 그림에서 반비례 관계 $y=\\dfrac{a}{x}$의 그래프 위의 제$1$사분면 점 $P$에서 $x$축과 $y$축에 각각 수선을 내려 직사각형 $OAPB$를 만들었다. 직사각형의 넓이가 $${area}$일 때, $a$의 값을 구하시오.`,
        choices: [],
        answer: String(area),
        solution: `제$1$사분면 위의 점 $P(x, y)$에 대하여 직사각형의 넓이는 $xy=a$이므로 $a=${area}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1b_u3_1_2_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `ㄱ, ㄴ`, ok: false },
        { txt: `ㄱ, ㄷ`, ok: true },
        { txt: `ㄴ, ㄹ`, ok: false },
        { txt: `ㄱ, ㄴ, ㄷ`, ok: false },
        { txt: `ㄱ, ㄷ, ㄹ`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 식 중 $x$와 $y$가 정비례하는 것의 조합을 고르시오. ㄱ. $y=4x$ ㄴ. $y=x+2$ ㄷ. $y=-3x$ ㄹ. $xy=2$`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$y=ax\\,(a\\neq 0)$ 꼴인 것은 ㄱ과 ㄷ이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1b_u3_1_2_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -pick([2, 3, 4]);
      const x0 = 1, y0 = a;
      const fig = figCoord(6, [
        { type: 'line', a },
        { type: 'point', x: x0, y: y0, label: `P(${x0}, ${y0})`, proj: true }
      ]);
      return {
        stem: `다음 그림에서 정비례 관계 $y=ax$의 그래프가 점 $P(${x0}, ${y0})$을 지날 때, $a$의 값을 구하시오.`,
        choices: [],
        answer: String(a),
        solution: `$${y0}=${x0}a$이므로 $a=${a}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1b_u3_1_2_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([2, 3]);
      const x1 = 2, y1 = a * x1;
      const b = -pick([1, 2, 3]), y2 = a * b;
      const fig = figCoord(8, [
        { type: 'line', a },
        { type: 'point', x: x1, y: y1, label: `P(${x1}, ${y1})`, proj: true },
        { type: 'point', x: b, y: y2, label: `Q(b, ${y2})`, proj: true }
      ]);
      return {
        stem: `다음 그림에서 정비례 관계 $y=ax$의 그래프가 점 $P(${x1}, ${y1})$과 점 $Q(b, ${y2})$를 지날 때, $b$의 값을 구하시오.`,
        choices: [],
        answer: String(b),
        solution: `$a=${a}$이므로 $${y2}=${a}b$에서 $b=${b}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1b_u3_1_2_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const xQ = pick([8, 10, 12]);
      const a = pick([1, 2]);
      const yP = a * xQ;
      const area = (xQ * yP) / 2;
      const fig = figCoord(6, [
        { type: 'line', a: 1 },
        { type: 'poly', pts: [[0, 0], [4, 0], [4, 4]] },
        { type: 'point', x: 4, y: 4, label: 'P' },
        { type: 'point', x: 4, y: 0, label: `Q(${xQ},0)`, dx: -10, dy: 14 }
      ], { noNumbers: true });
      return {
        stem: `다음 그림에서 정비례 관계 $y=ax$의 그래프가 제$1$사분면 위의 점 $P$를 지나고, 점 $P$에서 $x$축에 내린 수선의 발은 $Q(${xQ}, 0)$이다. 삼각형 $POQ$의 넓이가 $${area}$일 때, $a$의 값을 구하시오.`,
        choices: [],
        answer: String(a),
        solution: `$\\dfrac{1}{2}\\times ${xQ}\\times y_P=${area}$에서 $y_P=${yP}$이므로 $a=\\dfrac{${yP}}{${xQ}}=${a}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1b_u3_1_3_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([2, 3, 4]);
      const b = 2 * k, c = 3 * k;
      const fig = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', String(k), 'b', 'c', String(4*k)]]);
      return {
        stem: `$x$와 $y$ 사이에 정비례 관계가 있을 때, 다음 표에서 $b+c$의 값을 구하시오.`,
        choices: [],
        answer: String(b + c),
        solution: `$y=${k}x$이므로 $b=${b}, c=${c}$이고 $b+c=${b + c}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1b_u3_1_3_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `$(0, 0)$`, ok: false },
        { txt: `$(5, 2)$`, ok: false },
        { txt: `$(-10, -4)$`, ok: false },
        { txt: `$(5, 3)$`, ok: true },
        { txt: `$(-15, -6)$`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 중 정비례 관계 $y=\\dfrac{2}{5}x$의 그래프 위에 있지 않은 점을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$x=5$일 때 $y=2\\neq 3$이므로 $(5, 3)$은 그래프 위에 있지 않다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1b_u3_1_3_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([3, 4, 5]);
      const items = shuffle([
        { txt: `원점을 지나지 않는다.`, ok: false },
        { txt: `두 곡선으로 이루어진다.`, ok: false },
        { txt: `점 $(2, ${a})$를 지난다.`, ok: false },
        { txt: `$x$가 증가하면 $y$는 감소한다.`, ok: false },
        { txt: `제$1$사분면과 제$3$사분면을 지난다.`, ok: true }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `정비례 관계 $y=${a}x$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$${a}>0$이므로 원점을 지나고 제$1$사분면과 제$3$사분면을 지나는 직선이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1b_u3_1_3_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x0 = -pick([2, 4, 6]);
      const yA = -2 * x0, yB = x0 / 2;
      const area = ((yA - yB) * (-x0)) / 2;
      const fig = figCoord(10, [
        { type: 'line', a: -2 },
        { type: 'line', a: 0.5, color: '#dc2626' },
        { type: 'poly', pts: [[0, 0], [x0, yA], [x0, yB]] },
        { type: 'point', x: x0, y: yA, label: 'A' },
        { type: 'point', x: x0, y: yB, label: 'B' }
      ]);
      return {
        stem: `다음 그림에서 점 $A$, $B$는 각각 정비례 관계 $y=-2x$, $y=\\dfrac{1}{2}x$의 그래프 위에 있고, 두 점의 $x$좌표는 모두 $${x0}$이다. 삼각형 $ABO$의 넓이를 구하시오.`,
        choices: [],
        answer: String(area),
        solution: `$A(${x0}, ${yA}), B(${x0}, ${yB})$이므로 $AB=${yA - yB}$, 높이 $${-x0}$이다. 넓이는 $\\dfrac{1}{2}\\times ${yA - yB}\\times ${-x0}=${area}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1b_u3_1_3_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([15, 20, 25]);
      return {
        stem: `반비례 관계 $y=-\\dfrac{${k}}{x}$의 그래프에 대한 설명 중 옳은 것의 개수를 구하시오. ㄱ. 그래프는 원점을 지난다. ㄴ. 그래프는 점 $(-3, \\dfrac{${k}}{3})$를 지난다. ㄷ. 그래프는 제$2$사분면과 제$4$사분면을 지난다. ㄹ. 각 사분면에서 $x$의 값이 증가하면 $y$의 값도 증가한다.`,
        choices: [],
        answer: '3',
        solution: `ㄱ만 거짓이고 ㄴ, ㄷ, ㄹ이 모두 옳으므로 $3$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1b_u3_1_3_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = -30, x0 = -5, y0 = 6;
      const fig = figCoord(8, [
        { type: 'hyper', k },
        { type: 'line', a: y0 / x0, color: '#dc2626' },
        { type: 'point', x: x0, y: y0, label: `A(${x0}, y)`, proj: true }
      ]);
      const items = shuffle([
        { txt: `$y=-\\dfrac{6}{5}x$`, ok: true },
        { txt: `$y=-\\dfrac{5}{6}x$`, ok: false },
        { txt: `$y=\\dfrac{6}{5}x$`, ok: false },
        { txt: `$y=\\dfrac{5}{6}x$`, ok: false },
        { txt: `$y=-30x$`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 그림에서 반비례 관계 $y=-\\dfrac{30}{x}$의 그래프 위의 점 $A$의 $x$좌표는 $-5$이다. 원점과 $A$를 지나는 직선의 식을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$A(-5, 6)$이므로 원점과 $A$를 지나는 직선은 $y=-\\dfrac{6}{5}x$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1b_u3_1_3_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([24, 48]);
      const x1 = 6, a = k / x1;
      const y2 = -4, b = k / y2;
      const fig = figCoord(14, [
        { type: 'hyper', k },
        { type: 'point', x: x1, y: a, label: `(${x1}, a)`, proj: true },
        { type: 'point', x: b, y: y2, label: `(b, ${y2})`, proj: true }
      ]);
      return {
        stem: `다음 그림에서 반비례 관계 $y=\\dfrac{${k}}{x}$의 그래프가 두 점 $(${x1}, a)$, $(b, ${y2})$를 지날 때, $a+b$의 값을 구하시오.`,
        choices: [],
        answer: String(a + b),
        solution: `$a=\\dfrac{${k}}{${x1}}=${a}$, $b=\\dfrac{${k}}{${y2}}=${b}$이므로 $a+b=${a + b}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1c_u4_1_1_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([2, 3, 4]);
      const good = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', String(k), String(2*k), String(3*k), String(4*k)]]);
      const b1 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '2', '3', '4', '5']]);
      const b2 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '12', '6', '4', '3']]);
      const b3 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '1', '4', '9', '16']]);
      const b4 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '5', '4', '3', '2']]);
      const all = shuffle([{ t: good, ok: true }, { t: b1, ok: false }, { t: b2, ok: false }, { t: b3, ok: false }, { t: b4, ok: false }]);
      const ansIdx = all.findIndex(x => x.ok);
      const fig = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">${all.map((x, i) => `<div>${CIRCLED[i]} ${x.t}</div>`).join('')}</div>`;
      return {
        stem: `다음 그림에서 표로 나타낸 관계 중 $x$와 $y$가 정비례하는 것을 고르시오.`,
        choices: ['표 ①', '표 ②', '표 ③', '표 ④', '표 ⑤'],
        answer: CIRCLED[ansIdx],
        solution: `$\\dfrac{y}{x}=${k}$로 일정한 표는 ${CIRCLED[ansIdx]}이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1c_u4_1_1_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
return {
        stem: `다음 중 $x$와 $y$가 정비례하는 관계의 개수를 구하시오. ㄱ. 한 변의 길이가 $x\\,\\mathrm{cm}$인 정사각형의 넓이는 $y\\,\\mathrm{cm}^{2}$이다. ㄴ. 밑변의 길이가 $x\\,\\mathrm{cm}$이고 높이가 $8\\,\\mathrm{cm}$인 삼각형의 넓이는 $y\\,\\mathrm{cm}^{2}$이다. ㄷ. 전체 $30$분 중 작업 시간이 $x$분이면 쉬는 시간은 $y$분이다. ㄹ. 한 개에 $700$원인 지우개 $x$개의 값은 $y$원이다. ㅁ. $10000$원으로 $1500$원짜리 공책 $x$권을 살 때 거스름돈은 $y$원이다.`,
        choices: [],
        answer: '2',
        solution: `ㄴ($y=4x$), ㄹ($y=700x$)만 정비례 관계이므로 $2$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1c_u4_1_1_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([-3, -2, 2, 3]);
      const x0 = 2, y0 = a * x0;
      const fig = figCoord(7, [
        { type: 'line', a },
        { type: 'point', x: x0, y: y0, label: `(${x0}, ${y0})`, proj: true }
      ]);
      return {
        stem: `다음 그림에서 정비례 관계 $y=ax$의 그래프가 주어져 있다. 상수 $a$의 값을 구하시오.`,
        choices: [],
        answer: String(a),
        solution: `점 $(${x0}, ${y0})$을 지나므로 $a=\\dfrac{${y0}}{${x0}}=${a}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1c_u4_1_2_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `초콜릿 $40$개 중 $x$개를 나누어 주고 남은 개수 $y$개`, ok: false },
        { txt: `한 개에 $x$원인 연필 $y$자루의 가격이 $1200$원`, ok: true },
        { txt: `밑변 $x\\,\\mathrm{cm}$, 높이 $8\\,\\mathrm{cm}$인 삼각형의 넓이 $y\\,\\mathrm{cm}^{2}$`, ok: false },
        { txt: `수조의 물 $500\\,\\mathrm{mL}$ 중 $x\\,\\mathrm{mL}$를 덜어낸 뒤 남은 물의 양 $y\\,\\mathrm{mL}$`, ok: false },
        { txt: `길이 $30\\,\\mathrm{cm}$ 리본에서 $x\\,\\mathrm{cm}$를 잘라 낸 뒤 남은 리본 길이 $y\\,\\mathrm{cm}$`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 중 $x$와 $y$가 반비례하는 상황을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$xy=1200$이므로 반비례하는 상황은 ${CIRCLED[ansIdx]}이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1c_u4_1_3_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
return {
        stem: `다음 관계 중 $x$와 $y$가 정비례하는 관계는 모두 몇 개인지 구하시오. ㄱ. 밑변이 $10\\,\\mathrm{cm}$이고 높이가 $x\\,\\mathrm{cm}$인 삼각형의 넓이는 $y\\,\\mathrm{cm}^{2}$이다. ㄴ. $y$는 $x$보다 $4$만큼 큰 수이다. ㄷ. 한 개에 $700$원인 차 $x$잔의 값은 $y$원이다. ㄹ. 시속 $x\\,\\mathrm{km}$로 $y$시간 동안 간 거리는 $180\\,\\mathrm{km}$이다.`,
        choices: [],
        answer: '2',
        solution: `ㄱ($y=5x$), ㄷ($y=700x$)의 $2$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1c_u4_1_3_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = 4, y = -6;
      const items = shuffle([
        { txt: `$y=-6x$`, ok: false },
        { txt: `$y=-\\dfrac{2}{3}x$`, ok: false },
        { txt: `$y=\\dfrac{3}{2}x$`, ok: false },
        { txt: `$y=-\\dfrac{3}{2}x$`, ok: true },
        { txt: `$y=\\dfrac{2}{3}x$`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `$x$와 $y$가 정비례하고 $x=${x}$일 때 $y=${y}$이다. $x$와 $y$ 사이의 관계식을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$y=ax$에 $x=${x}, y=${y}$를 대입하면 $a=-\\dfrac{3}{2}$이므로 $y=-\\dfrac{3}{2}x$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1c_u4_1_3_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `점 $(4, 3)$을 지난다.`, ok: true },
        { txt: `제$2$사분면과 제$4$사분면을 지난다.`, ok: false },
        { txt: `한 쌍의 곡선이다.`, ok: false },
        { txt: `반비례 관계를 나타낸다.`, ok: false },
        { txt: `원점을 지나지 않는다.`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 중 $y=\\dfrac{3}{4}x$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$x=4$일 때 $y=3$이므로 점 $(4, 3)$을 지난다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1c_u4_1_3_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = 2.4;
      const x2 = pick([3, 4, 6]);
      const ans = Number((k / x2).toFixed(1));
      const wrongs = shuffle([0.3, 0.4, 0.5, 0.6, 0.8, 1.0].filter(v => v !== ans)).slice(0, 4);
      const items = shuffle([{ v: ans, ok: true }, ...wrongs.map(v => ({ v, ok: false }))]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `어떤 시력 검사에서 틈 폭이 $2\\,\\mathrm{mm}$인 고리를 $5\\,\\mathrm{m}$ 떨어진 곳에서 보고 판별할 수 있으면 시력을 $1.2$로 정하였다. 판별할 수 있는 고리의 틈 폭 $x\\,\\mathrm{mm}$와 시력 $y$는 반비례한다. 틈 폭이 $${x2}\\,\\mathrm{mm}$인 고리의 틈까지 판별할 수 있는 사람의 시력을 고르시오.`,
        choices: items.map(x => `$${x.v}$`),
        answer: CIRCLED[ansIdx],
        solution: `$xy=2\\times 1.2=2.4$이므로 $x=${x2}$일 때 $y=2.4\\div ${x2}=${ans}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1d_u3_1_1_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
return {
        stem: `다음 식 중 $y$가 $x$에 정비례하는 식은 모두 몇 개인지 구하시오. ㄱ. $y=4x$ ㄴ. $y=-\\dfrac{2}{3}x$ ㄷ. $y=3x+2$ ㄹ. $y=0.4x$ ㅁ. $y=\\dfrac{3}{x}$ ㅂ. $y=-\\dfrac{4}{x}$`,
        choices: [],
        answer: '3',
        solution: `ㄱ, ㄴ, ㄹ이 $y=ax$ 꼴이므로 $3$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1d_u3_1_1_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
return {
        stem: `다음 중 $y$가 $x$에 정비례하는 것은 모두 몇 개인지 구하시오. ① 휘발유 $1\\,\\mathrm{L}$의 가격이 $1300$원일 때, 휘발유 $x\\,\\mathrm{L}$의 가격 $y$원 ② 넓이가 $24\\,\\mathrm{cm}^{2}$인 직사각형의 세로의 길이가 $x\\,\\mathrm{cm}$일 때, 가로의 길이 $y\\,\\mathrm{cm}$ ③ 시속 $x\\,\\mathrm{km}$로 달리는 자동차가 $72\\,\\mathrm{km}$를 가는 데 걸린 시간 $y$시간 ④ $360\\,\\mathrm{g}$의 빵을 $x$명이 똑같이 나누어 먹을 때, 한 명이 먹는 빵의 양 $y\\,\\mathrm{g}$ ⑤ $600$원짜리 볼펜 $x$자루의 가격 $y$원`,
        choices: [],
        answer: '2',
        solution: `①($y=1300x$), ⑤($y=600x$)의 $2$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1d_u3_1_1_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const panels = [
        { ok: true, range: 5, items: [{ type: 'line', a: 4/3 }, { type: 'point', x: 3, y: 4, label: '(3,4)' }] },
        { ok: false, range: 5, items: [{ type: 'line', a: -4/3 }, { type: 'point', x: 3, y: -4, label: '(3,-4)' }] },
        { ok: false, range: 5, items: [{ type: 'line', a: 3/4 }, { type: 'point', x: 4, y: 3, label: '(4,3)' }] },
        { ok: false, range: 5, items: [{ type: 'line', a: -3/4 }] },
        { ok: false, range: 5, items: [{ type: 'hyper', k: 4 }] }
      ];
      const sh = shuffle(panels);
      const ansIdx = sh.findIndex(p => p.ok);
      const fig = figFiveCoordPanels(sh);
      return {
        stem: `다음 그림 중 정비례 관계 $y=\\dfrac{4}{3}x$의 그래프를 고르시오.`,
        choices: ['그래프 ①', '그래프 ②', '그래프 ③', '그래프 ④', '그래프 ⑤'],
        answer: CIRCLED[ansIdx],
        solution: `원점과 점 $(3, 4)$를 지나는 직선은 ${CIRCLED[ansIdx]}이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1d_u3_1_1_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const good = figTableHTML(['$x$', '1', '3', '6', '12'], [['$y$', '24', '8', '4', '2']]);
      const b1 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '3', '6', '9', '12']]);
      const b2 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '1', '4', '9', '16']]);
      const b3 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '10', '8', '6', '4']]);
      const b4 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '2', '5', '8', '11']]);
      const all = shuffle([{ t: good, ok: true }, { t: b1, ok: false }, { t: b2, ok: false }, { t: b3, ok: false }, { t: b4, ok: false }]);
      const ansIdx = all.findIndex(x => x.ok);
      const fig = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">${all.map((x, i) => `<div>${CIRCLED[i]} ${x.t}</div>`).join('')}</div>`;
      return {
        stem: `다음 그림의 표 중 $y$가 $x$에 반비례하는 것을 고르시오.`,
        choices: ['표 ①', '표 ②', '표 ③', '표 ④', '표 ⑤'],
        answer: CIRCLED[ansIdx],
        solution: `모든 열에서 $xy=24$로 일정한 표는 ${CIRCLED[ansIdx]}이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1d_u3_1_2_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const good = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '-3', '-6', '-9', '-12']]);
      const b1 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '12', '6', '4', '3']]);
      const b2 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '2', '3', '4', '5']]);
      const b3 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '1', '4', '9', '16']]);
      const b4 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '8', '6', '4', '2']]);
      const all = shuffle([{ t: good, ok: true }, { t: b1, ok: false }, { t: b2, ok: false }, { t: b3, ok: false }, { t: b4, ok: false }]);
      const ansIdx = all.findIndex(x => x.ok);
      const fig = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">${all.map((x, i) => `<div>${CIRCLED[i]} ${x.t}</div>`).join('')}</div>`;
      return {
        stem: `다음 중 $y$가 $x$에 정비례하는 표를 고르시오.`,
        choices: ['표 ①', '표 ②', '표 ③', '표 ④', '표 ⑤'],
        answer: CIRCLED[ansIdx],
        solution: `$y=-3x$의 관계가 성립하는 표는 ${CIRCLED[ansIdx]}이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1d_u3_1_2_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x1 = 5, y1 = 12, k = x1 * y1;
      const x2 = pick([3, 4, 6]), y2 = k / x2;
      const fig = figStoryGraph(10, 20, 2, 5, '압력(기압)', '부피(mL)', [
        { type: 'hyperbola', k: k, positiveOnly: true },
        { type: 'dropLine', x: x1, y: y1, toX: true, toY: true },
        { type: 'point', x: x1, y: y1, label: `(${x1}, ${y1})` }
      ]);
      return {
        stem: `다음 그림은 온도가 일정한 기체의 압력과 부피 사이의 관계를 나타낸 그래프이다. 기체의 부피는 압력에 반비례하고 점 $(${x1}, ${y1})$을 지난다. 압력이 $${x2}$기압일 때의 부피를 구하시오.`,
        choices: [],
        answer: String(y2),
        solution: `$xy=${k}$이므로 $x=${x2}$일 때 $y=\\dfrac{${k}}{${x2}}=${y2}\\,(\\mathrm{mL})$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1d_u3_1_3_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `자연수의 역수 관계식 $y=x$`, ok: false },
        { txt: `줄넘기의 관계식 $y=36x$`, ok: true },
        { txt: `줄넘기의 관계식 $y=108x$`, ok: false },
        { txt: `끈의 관계식 $y=2x$`, ok: false },
        { txt: `끈의 관계식 $y=120x$`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 세 상황 중 $y$가 $x$에 정비례하는 상황과 그 관계식을 바르게 짝 지은 것을 고르시오. ㄱ. 자연수 $x$의 역수 $y$ ㄴ. 줄넘기로 $3$분에 $108\\,\\mathrm{kcal}$를 소모할 때 $x$분 동안 소모되는 열량 $y\\,\\mathrm{kcal}$ ㄷ. 길이가 $120\\,\\mathrm{cm}$인 끈에서 $x\\,\\mathrm{cm}$씩 $2$개를 잘라내고 남은 길이 $y\\,\\mathrm{cm}$`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `줄넘기로 $1$분에 $36\\,\\mathrm{kcal}$를 소모하므로 $y=36x$가 정비례 관계식이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1d_u3_1_3_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `$1$분에 $60$장을 인쇄하는 프린터기로 $x$분 동안 인쇄할 수 있는 장수 $y$장`, ok: false },
        { txt: `사탕 $18$개를 $x$명이 똑같이 나누어 가질 때 한 명이 가질 수 있는 사탕의 개수 $y$개`, ok: true },
        { txt: `탄수화물 $1\\,\\mathrm{g}$의 열량이 $5\\,\\mathrm{kcal}$일 때 탄수화물 $x\\,\\mathrm{g}$의 열량 $y\\,\\mathrm{kcal}$`, ok: false },
        { txt: `한 변의 길이가 $x\\,\\mathrm{cm}$인 정삼각형의 둘레의 길이 $y\\,\\mathrm{cm}$`, ok: false },
        { txt: `$500$원짜리 초콜릿 $x$개를 사고 $10000$원을 냈을 때의 거스름돈 $y$원`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 중 $y$가 $x$에 반비례하는 것을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$xy=18$이므로 반비례하는 것은 ${CIRCLED[ansIdx]}이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_1_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -pick([3, 4, 5]);
      const x0 = 3, y0 = a * x0;
      const items = shuffle([
        { txt: `$y=${-a}x$`, ok: false },
        { txt: `$y=-3x$`, ok: false },
        { txt: `$y=${a}x$`, ok: true },
        { txt: `$y=3x$`, ok: false },
        { txt: `$y=${y0}x$`, ok: false }
      ]);
      if (new Set(items.map(x => x.txt)).size !== 5) return null;
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `두 변수 $x$, $y$에 대하여 $y$가 $x$에 정비례하고, $x=${x0}$일 때 $y=${y0}$이다. $x$와 $y$ 사이의 관계식을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$y=ax$에 $x=${x0}, y=${y0}$을 대입하면 $a=${a}$이므로 $y=${a}x$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_1_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `ㄱ, ㄴ`, ok: false },
        { txt: `ㄱ, ㅂ`, ok: false },
        { txt: `ㄷ, ㄹ`, ok: false },
        { txt: `ㄱ, ㄴ, ㅂ`, ok: true },
        { txt: `ㄷ, ㄹ, ㅁ`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 관계식 중에서 $y$가 $x$에 정비례하는 것만 모두 묶은 것을 고르시오. ㄱ. $y=-3x$ ㄴ. $x+y=0$ ㄷ. $y=\\dfrac{3}{x}$ ㄹ. $xy=6$ ㅁ. $y=x+4$ ㅂ. $y=\\dfrac{1}{5}x$`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `ㄱ, ㄴ($y=-x$), ㅂ이 $y=ax$ 꼴이므로 정비례한다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_1_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = 3, b = 2, c = 2;
      const fig = figTableHTML(['$x$', '-10', '-6', '-4', 'c'], [['$y$', '5', 'a', 'b', '-1']]);
      return {
        stem: `$y$가 $x$에 정비례할 때, 다음 표에서 $a+b-c$의 값을 구하시오.`,
        choices: [],
        answer: String(a + b - c),
        solution: `$y=-\\dfrac{1}{2}x$이므로 $a=3, b=2, c=2$이고 $a+b-c=3$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_1_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const panels = [
        { ok: true, range: 5, items: [{ type: 'line', a: -4/3 }, { type: 'point', x: 3, y: -4, label: '(3,-4)' }] },
        { ok: false, range: 5, items: [{ type: 'line', a: 4/3 }, { type: 'point', x: 3, y: 4, label: '(3,4)' }] },
        { ok: false, range: 5, items: [{ type: 'line', a: -3/4 }, { type: 'point', x: 4, y: -3, label: '(4,-3)' }] },
        { ok: false, range: 5, items: [{ type: 'line', a: 3/4 }] },
        { ok: false, range: 5, items: [{ type: 'hyper', k: -4 }] }
      ];
      const sh = shuffle(panels);
      const ansIdx = sh.findIndex(p => p.ok);
      const fig = figFiveCoordPanels(sh);
      return {
        stem: `다음 그림에서 정비례 관계 $y=-\\dfrac{4}{3}x$의 그래프를 고르시오.`,
        choices: ['그래프 ①', '그래프 ②', '그래프 ③', '그래프 ④', '그래프 ⑤'],
        answer: CIRCLED[ansIdx],
        solution: `원점과 점 $(3, -4)$를 지나는 직선은 ${CIRCLED[ansIdx]}이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_1_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figCoord(6, [
        { type: 'line', a: -3/5 },
        { type: 'point', x: 5, y: -3, label: '(5, -3)', proj: true }
      ]);
      const items = shuffle([
        { txt: `$-15$`, ok: false },
        { txt: `$-\\dfrac{3}{5}$`, ok: true },
        { txt: `$\\dfrac{3}{5}$`, ok: false },
        { txt: `$\\dfrac{5}{3}$`, ok: false },
        { txt: `$15$`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 그림에서 정비례 관계 $y=ax$의 그래프가 점 $(5, -3)$을 지날 때, 상수 $a$의 값을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$-3=5a$이므로 $a=-\\dfrac{3}{5}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_1_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -pick([4, 5]);
      const b = -3 * a;
      const ans = a + b;
      const wrongs = shuffle([ans - 8, ans - 4, ans + 4, ans + 8]);
      const items = shuffle([{ v: ans, ok: true }, ...wrongs.map(v => ({ v, ok: false }))]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `정비례 관계 $y=ax$의 그래프가 두 점 $(2, ${2*a})$, $(-3, b)$를 지난다. 상수 $a$에 대하여 $a+b$의 값을 고르시오.`,
        choices: items.map(x => `$${x.v}$`),
        answer: CIRCLED[ansIdx],
        solution: `$a=${a}, b=${b}$이므로 $a+b=${ans}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_1_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([6, 9]);
      const yA = (5 * a) / 3;
      const area = (a * yA) / 2;
      const fig = figCoord(12, [
        { type: 'line', a: 5/3 },
        { type: 'poly', pts: [[0, 0], [a, 0], [a, yA]] },
        { type: 'point', x: a, y: yA, label: `A(a, ${yA})` },
        { type: 'point', x: a, y: 0, label: 'B' }
      ]);
      return {
        stem: `다음 그림과 같이 정비례 관계 $y=\\dfrac{5}{3}x$의 그래프 위에 점 $A(a, ${yA})$이 있다. 원점 $O$와 점 $B(a, 0)$에 대하여 삼각형 $AOB$의 넓이를 구하시오.`,
        choices: [],
        answer: String(area),
        solution: `$${yA}=\\dfrac{5}{3}a$에서 $a=${a}$이므로 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${yA}=${area}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_1_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x = 2, y = pick([6, 8, 10]);
      const k = x * y;
      const items = shuffle([
        { txt: `$y=${y/2}x$`, ok: false },
        { txt: `$y=-${y/2}x$`, ok: false },
        { txt: `$y=-\\dfrac{${k}}{x}$`, ok: false },
        { txt: `$y=\\dfrac{${k}}{x}$`, ok: true },
        { txt: `$y=\\dfrac{${y}}{x}$`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `두 변수 $x$, $y$에 대하여 $y$가 $x$에 반비례하고, $x=${x}$일 때 $y=${y}$이다. $x$와 $y$ 사이의 관계식으로 옳은 것을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$a=xy=${x}\\times ${y}=${k}$이므로 $y=\\dfrac{${k}}{x}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_1_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x0 = 3, y0 = pick([4, 6]);
      const a = x0 * y0;
      const fig = figCoord(7, [
        { type: 'hyper', k: a },
        { type: 'point', x: x0, y: y0, label: `(${x0}, ${y0})`, proj: true }
      ]);
      return {
        stem: `다음 그림에서 반비례 관계 $y=\\dfrac{a}{x}$의 그래프가 점 $(${x0}, ${y0})$을 지날 때, 상수 $a$의 값을 구하시오.`,
        choices: [],
        answer: String(a),
        solution: `$a=${x0}\\times ${y0}=${a}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_1_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([5, 7, 9]);
      const k = -5 * a;
      return {
        stem: `반비례 관계 $y=\\dfrac{${k}}{x}$의 그래프가 점 $(-a, 5)$를 지날 때, $a$의 값을 구하시오.`,
        choices: [],
        answer: String(a),
        solution: `$(-a)\\times 5=${k}$이므로 $a=${a}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_1_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -24;
      const b = -4;
      return {
        stem: `반비례 관계 $y=\\dfrac{a}{x}$의 그래프가 두 점 $(-8, 3)$, $(b, 6)$을 지난다. 상수 $a$에 대하여 $a+b$의 값을 구하시오.`,
        choices: [],
        answer: String(a + b),
        solution: `$a=(-8)\\times 3=-24$, $b=\\dfrac{-24}{6}=-4$이므로 $a+b=-28$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_2_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = -5;
      const a = -2, b = 4 * k;
      return {
        stem: `두 변수 $x$, $y$에 대하여 $y$가 $x$에 정비례하고 $x=-3$일 때 $y=15$이다. $x=a$일 때 $y=10$이고 $x=4$일 때 $y=b$라 할 때, $a+b$의 값을 구하시오.`,
        choices: [],
        answer: String(a + b),
        solution: `$y=-5x$이므로 $a=-2, b=-20$이고 $a+b=-22$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_2_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -pick([2, 3, 4]);
      const fig = figCoord(6, [
        { type: 'line', a },
        { type: 'point', x: 1, y: a, label: `(1, ${a})`, proj: true }
      ]);
      return {
        stem: `다음 그림에서 정비례 관계 $y=ax$의 그래프가 점 $(1, ${a})$를 지날 때, 상수 $a$의 값을 구하시오.`,
        choices: [],
        answer: String(a),
        solution: `$${a}=1\\cdot a$이므로 $a=${a}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_2_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([2, 3]);
      const fig = figCoord(5, [
        { type: 'line', a },
        { type: 'point', x: 1, y: a, label: `(1, ${a})`, proj: true }
      ]);
      const items = shuffle([
        { txt: `$y=\\dfrac{1}{2}x$`, ok: false },
        { txt: `$y=2x$`, ok: a === 2 },
        { txt: `$y=-2x$`, ok: false },
        { txt: `$y=3x$`, ok: a === 3 },
        { txt: `$y=-3x$`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 그림에서 정비례 관계의 그래프가 나타내는 식을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `원점과 점 $(1, ${a})$를 지나므로 $y=${a}x$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_2_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `$(0, 0)$`, ok: false },
        { txt: `$(3, -4)$`, ok: false },
        { txt: `$(-3, 4)$`, ok: false },
        { txt: `$(-1, \\dfrac{4}{3})$`, ok: false },
        { txt: `$(3, -5)$`, ok: true }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 중 정비례 관계 $y=-\\dfrac{4}{3}x$의 그래프 위에 있지 않은 점을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$x=3$일 때 $y=-4\\neq -5$이므로 $(3, -5)$는 그래프 위에 있지 않다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_2_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -pick([2, 3, 4]);
      const b = -2 * a;
      return {
        stem: `$a$는 상수이다. 정비례 관계 $y=ax$의 그래프가 두 점 $(-2, ${-2*a})$, $(2, -b)$를 지날 때, $a+b$의 값을 구하시오.`,
        choices: [],
        answer: String(a + b),
        solution: `$a=${a}$이고 $-b=2\\times(${a})=${-b}$에서 $b=${b}$이므로 $a+b=${a + b}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_2_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `ㄱ, ㄴ`, ok: false },
        { txt: `ㄴ, ㄷ`, ok: false },
        { txt: `ㄷ, ㄹ`, ok: false },
        { txt: `ㄱ, ㄴ, ㄷ`, ok: false },
        { txt: `ㄴ, ㄷ, ㄹ`, ok: true }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 중 반비례 관계 $y=-\\dfrac{8}{x}$의 그래프에 대한 옳은 설명을 모두 모은 것을 고르시오. ㄱ. 원점을 지난다. ㄴ. 점 $(-1, 8)$을 지난다. ㄷ. 제$2$사분면과 제$4$사분면을 지난다. ㄹ. 그래프는 매끄러운 한 쌍의 곡선이다.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `ㄱ은 거짓이고 ㄴ, ㄷ, ㄹ이 모두 옳다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_2_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const panels = [
        { ok: true, range: 6, items: [{ type: 'hyper', k: -8 }, { type: 'point', x: -2, y: 4, label: '(-2,4)' }] },
        { ok: false, range: 6, items: [{ type: 'hyper', k: 8 }, { type: 'point', x: 2, y: 4, label: '(2,4)' }] },
        { ok: false, range: 6, items: [{ type: 'line', a: -2 }] },
        { ok: false, range: 6, items: [{ type: 'line', a: 2 }] },
        { ok: false, range: 6, items: [{ type: 'hyper', k: -2 }, { type: 'point', x: -1, y: 2, label: '(-1,2)' }] }
      ];
      const sh = shuffle(panels);
      const ansIdx = sh.findIndex(p => p.ok);
      const fig = figFiveCoordPanels(sh);
      return {
        stem: `다음 그림에서 반비례 관계 $y=-\\dfrac{8}{x}$의 그래프로 알맞은 것을 고르시오.`,
        choices: ['그래프 ①', '그래프 ②', '그래프 ③', '그래프 ④', '그래프 ⑤'],
        answer: CIRCLED[ansIdx],
        solution: `제$2, 4$사분면을 지나며 점 $(-2, 4)$를 지나는 쌍곡선은 ${CIRCLED[ansIdx]}이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_2_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const choices = ['$4$', '$6$', '$8$', '$10$', '$12$'];
      return {
        stem: `반비례 관계 $y=-\\dfrac{18}{x}$의 그래프 위의 점 중 $x$좌표와 $y$좌표가 모두 정수인 점의 개수를 고르시오.`,
        choices,
        answer: CIRCLED[4],
        solution: `$18$의 양의 약수가 $6$개, 음의 약수가 $6$개이므로 정수인 점은 모두 $12$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_3_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -pick([2, 3, 4]);
      const x1 = -3, y1 = a * x1;
      const x2 = 4, y2 = a * x2;
      return {
        stem: `두 변수 $x$, $y$에 대하여 $y$가 $x$에 정비례하고, $x=${x1}$일 때 $y=${y1}$이다. $x=${x2}$일 때 $y$의 값을 구하시오.`,
        choices: [],
        answer: String(y2),
        solution: `$y=${a}x$이므로 $x=${x2}$일 때 $y=${y2}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_3_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -pick([2, 3]);
      const b = -10 * a;
      return {
        stem: `관계 $y=ax$의 정비례 그래프가 두 점 $(-3, ${-3*a})$, $(10, -b)$를 지날 때, $a+b$의 값을 구하시오. (단, $a$는 상수)`,
        choices: [],
        answer: String(a + b),
        solution: `$a=${a}$이고 $-b=10\\times(${a})$에서 $b=${b}$이므로 $a+b=${a + b}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_3_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([2, 3]);
      const k = 6 * a;
      const ans = a + k;
      const fig = figCoord(14, [
        { type: 'line', a },
        { type: 'point', x: -3, y: -3 * a, label: `(-3, ${-3*a})`, proj: true },
        { type: 'point', x: 6, y: k, label: '(6, k)', proj: true }
      ], { step: 4 });
      const wrongs = shuffle([ans - 10, ans - 6, ans + 4, ans + 8]);
      const items = shuffle([{ v: ans, ok: true }, ...wrongs.map(v => ({ v, ok: false }))]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 그림은 점 $(-3, ${-3*a})$과 점 $(6, k)$를 지나는 정비례 관계 $y=ax$의 그래프이다. $a+k$의 값을 고르시오. (단, $a$는 상수)`,
        choices: items.map(x => `$${x.v}$`),
        answer: CIRCLED[ansIdx],
        solution: `$a=${a}, k=${k}$이므로 $a+k=${ans}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_3_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -24;
      const b = 8;
      return {
        stem: `반비례 관계 $y=\\dfrac{a}{x}$의 그래프가 두 점 $(-6, 4)$, $(b, -3)$을 지날 때, $a+b$의 값을 구하시오.`,
        choices: [],
        answer: String(a + b),
        solution: `$a=(-6)\\times 4=-24$, $b=\\dfrac{-24}{-3}=8$이므로 $a+b=-16$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_3_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([10, 14, 16]);
      return {
        stem: `반비례 관계 $y=-\\dfrac{${k}}{x}$의 그래프에 대한 다음 설명 중 옳은 문장의 개수를 구하시오. ㄱ. 원점을 지난다. ㄴ. 두 좌표축에 점점 가까워지는 한 쌍의 매끄러운 곡선이다. ㄷ. 점 $(-2, ${k/2})$를 지난다. ㄹ. 제$1$사분면과 제$3$사분면을 지난다.`,
        choices: [],
        answer: '2',
        solution: `ㄴ과 ㄷ만 참이므로 옳은 문장은 $2$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_3_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const area = pick([6, 8, 12]);
      const fig = figCoord(5, [
        { type: 'hyper', k: 4 },
        { type: 'poly', pts: [[0, 0], [2, 0], [2, 2], [0, 2]] },
        { type: 'point', x: 2, y: 2, label: 'P' }
      ], { noNumbers: true });
      const wrongs = shuffle([4, 6, 8, 12, 16, 20].filter(v => v !== area)).slice(0, 4);
      const items = shuffle([{ v: area, ok: true }, ...wrongs.map(v => ({ v, ok: false }))]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 그림은 반비례 관계 $y=\\dfrac{${area}}{x}$의 그래프이다. 그래프 위의 점과 두 좌표축으로 둘러싸인 색칠한 직사각형의 넓이를 고르시오.`,
        choices: items.map(x => `$${x.v}$`),
        answer: CIRCLED[ansIdx],
        solution: `직사각형의 넓이는 $xy=${area}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_3_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figCoord(7, [
        { type: 'line', a: -1 },
        { type: 'hyper', k: -25 },
        { type: 'point', x: -5, y: 5, label: '(-5, 5)', proj: true }
      ]);
      const items = shuffle([
        { txt: `$-\\dfrac{5}{4}$`, ok: false },
        { txt: `$-\\dfrac{4}{5}$`, ok: false },
        { txt: `$-1$`, ok: true },
        { txt: `$\\dfrac{4}{5}$`, ok: false },
        { txt: `$\\dfrac{5}{4}$`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 그림은 정비례 관계 $y=ax$와 반비례 관계 $y=-\\dfrac{25}{x}$의 그래프가 점 $(-5, 5)$에서 만나는 모습이다. 상수 $a$의 값을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$5=-5a$이므로 $a=-1$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1e_u3_1_3_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x0 = pick([4, 6]);
      const y0 = (3 * x0) / 2;
      const a = x0 * y0;
      const fig = figCoord(10, [
        { type: 'line', a: 1.5 },
        { type: 'hyper', k: a },
        { type: 'point', x: x0, y: y0, label: `(${x0}, y)`, proj: true }
      ]);
      const wrongs = shuffle([12, 18, 24, 36, 54].filter(v => v !== a)).slice(0, 4);
      const items = shuffle([{ v: a, ok: true }, ...wrongs.map(v => ({ v, ok: false }))]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `정비례 관계 $y=\\dfrac{3}{2}x$와 반비례 관계 $y=\\dfrac{a}{x}$의 그래프가 $x$좌표가 $${x0}$인 점에서 만날 때, 상수 $a$의 값을 고르시오.`,
        choices: items.map(x => `$${x.v}$`),
        answer: CIRCLED[ansIdx],
        solution: `교점의 좌표가 $(${x0}, ${y0})$이므로 $a=${x0}\\times ${y0}=${a}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1f_u3_1_1_009":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
return {
        stem: `다음 중 $y$가 $x$에 정비례하는 것은 몇 개인지 구하시오. ① 한 권에 $1300$원인 공책 $x$권의 가격 $y$원 ② 자연수 $x$를 $3$배 한 수보다 $2$만큼 큰 수 $y$ ③ 하루 중 낮의 길이 $x$시간과 밤의 길이 $y$시간 ④ 자동차가 시속 $x\\,\\mathrm{km}$로 $y$시간 동안 달린 거리 $90\\,\\mathrm{km}$ ⑤ 한 걸음에 $5\\,\\mathrm{cm}$씩 이동하는 장난감 로봇이 $x$걸음 걸었을 때 걸은 거리 $y\\,\\mathrm{cm}$`,
        choices: [],
        answer: '2',
        solution: `①($y=1300x$)과 ⑤($y=5x$)만 정비례 관계이므로 $2$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1f_u3_1_1_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([1, 2]);
      const x0 = 4, y0 = a * x0;
      const fig = figCoord(9, [
        { type: 'line', a },
        { type: 'point', x: x0, y: y0, label: `(${x0}, ${y0})`, proj: true }
      ]);
      return {
        stem: `다음 그림에서 점 $(${x0}, ${y0})$을 지나는 정비례 관계 $y=ax$의 상수 $a$의 값을 구하시오.`,
        choices: [],
        answer: String(a),
        solution: `$${y0}=${x0}a$이므로 $a=${a}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1f_u3_1_2_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
return {
        stem: `다음 중 $y$가 $x$에 정비례하는 것의 개수를 구하시오. ① 내 나이 $x$살과 $2$살 어린 동생의 나이 $y$살 ② 길이가 $24\\,\\mathrm{cm}$인 양초가 $1$분에 $0.5\\,\\mathrm{cm}$씩 탈 때, 경과된 시간 $x$분과 남은 양초의 길이 $y\\,\\mathrm{cm}$ ③ 어느 음악 사이트에서 한 곡에 $500$원인 음악 $x$곡을 내려받을 때 지불 금액 $y$원 ④ 길이가 $80\\,\\mathrm{cm}$인 끈을 $x$개로 똑같이 나누었을 때 끈 한 개의 길이 $y\\,\\mathrm{cm}$ ⑤ 한 변의 길이가 $x\\,\\mathrm{cm}$인 정사각형의 둘레의 길이 $y\\,\\mathrm{cm}$`,
        choices: [],
        answer: '2',
        solution: `③($y=500x$)과 ⑤($y=4x$)의 $2$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1f_u3_1_2_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `원점을 지난다.`, ok: false },
        { txt: `점 $(-3, -2)$를 지난다.`, ok: true },
        { txt: `제$2$사분면과 제$4$사분면을 지난다.`, ok: false },
        { txt: `$x$의 값이 커지면 $y$의 값은 작아진다.`, ok: false },
        { txt: `그래프의 모양은 직선이다.`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 중 정비례 관계 $y=-\\dfrac{2}{3}x$의 그래프에 대한 설명으로 옳지 않은 것을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$x=-3$일 때 $y=2\\neq -2$이므로 점 $(-3, -2)$를 지나지 않는다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1f_u3_1_2_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -pick([1, 2, 3]);
      const x0 = 2, y0 = a * x0;
      const fig = figCoord(7, [
        { type: 'line', a },
        { type: 'point', x: x0, y: y0, label: `(${x0}, ${y0})`, proj: true }
      ]);
      return {
        stem: `다음 그림에서 점 $(${x0}, ${y0})$을 지나는 정비례 관계 $y=ax$의 그래프가 나타내는 상수 $a$의 값을 구하시오.`,
        choices: [],
        answer: String(a),
        solution: `$${y0}=${x0}a$이므로 $a=${a}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1f_u3_1_2_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -pick([1, 2]);
      const b = 4 * a;
      return {
        stem: `정비례 관계 $y=ax$의 그래프가 두 점 $(8, ${8*a})$, $(4, b)$를 지날 때, $ab$의 값을 구하시오. (단, $a$는 상수)`,
        choices: [],
        answer: String(a * b),
        solution: `$a=${a}, b=${b}$이므로 $ab=${a * b}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1f_u3_1_2_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x1 = 24, y1 = 100, k = x1 * y1;
      const x2 = pick([12, 16, 20]), y2 = k / x2;
      return {
        stem: `하프 소리의 주파수 $y\\,\\mathrm{Hz}$는 하프 줄의 길이 $x\\,\\mathrm{cm}$에 반비례한다. 하프 줄의 길이가 $${x1}\\,\\mathrm{cm}$일 때 주파수는 $${y1}\\,\\mathrm{Hz}$이다. 하프 줄의 길이가 $${x2}\\,\\mathrm{cm}$일 때 주파수를 구하시오.`,
        choices: [],
        answer: String(y2),
        solution: `$xy=${k}$이므로 $x=${x2}$일 때 $y=\\dfrac{${k}}{${x2}}=${y2}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1f_u3_1_2_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x1 = -4, y1 = pick([2, 3]);
      const a = x1 * y1;
      const y2 = 4;
      const b = a / y2;
      if (b !== Math.floor(b)) return null;
      return {
        stem: `반비례 관계 $y=\\dfrac{a}{x}$의 그래프가 두 점 $(${x1}, ${y1})$, $(b, ${y2})$를 지날 때, $a+b$의 값을 구하시오. (단, $a$는 상수)`,
        choices: [],
        answer: String(a + b),
        solution: `$a=${x1}\\times ${y1}=${a}$, $b=\\dfrac{${a}}{${y2}}=${b}$이므로 $a+b=${a + b}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1f_u3_1_3_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const v1 = 36, p1 = 4, k = v1 * p1;
      const v2 = pick([18, 24]), p2 = k / v2;
      return {
        stem: `같은 온도에서 기체의 부피 $y\\,\\mathrm{cm}^{3}$는 압력 $x$기압에 반비례한다. 어떤 기체의 부피가 $${v1}\\,\\mathrm{cm}^{3}$일 때 압력은 $${p1}$기압이다. 이 기체의 부피가 $${v2}\\,\\mathrm{cm}^{3}$일 때 압력을 구하시오.`,
        choices: [],
        answer: String(p2),
        solution: `$xy=${k}$이므로 $y=${v2}$일 때 $x=\\dfrac{${k}}{${v2}}=${p2}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1f_u3_1_3_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `한 자루에 $800$원인 연필 $x$자루의 가격 $y$원`, ok: false },
        { txt: `자동차가 시속 $x\\,\\mathrm{km}$로 $4$시간 동안 달린 거리 $y\\,\\mathrm{km}$`, ok: false },
        { txt: `자연수 $x$의 $5$배보다 $2$ 작은 수 $y$`, ok: false },
        { txt: `밑변의 길이가 $x\\,\\mathrm{cm}$이고 넓이가 $15\\,\\mathrm{cm}^{2}$인 삼각형의 높이 $y\\,\\mathrm{cm}$`, ok: true },
        { txt: `$12000$원으로 $2000$원짜리 노트 $x$권을 사고 남은 거스름돈 $y$원`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 중 $y$가 $x$에 반비례하는 것을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$\\dfrac{1}{2}xy=15$, 즉 $y=\\dfrac{30}{x}$이므로 반비례하는 것은 ${CIRCLED[ansIdx]}이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1f_u3_1_3_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `㉠, ㉡`, ok: false },
        { txt: `㉠, ㉣`, ok: false },
        { txt: `㉢, ㉤`, ok: true },
        { txt: `㉢, ㉣`, ok: false },
        { txt: `㉣, ㉤`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음은 $y=\\dfrac{a}{x}\\,(a\\neq 0)$의 그래프에 대한 설명이다. 옳은 설명만 묶은 것을 고르시오. ㉠ $y$는 $x$에 정비례한다. ㉡ 원점을 지난다. ㉢ 점 $(4, \\dfrac{a}{4})$를 지난다. ㉣ $a<0$이면 제$1$사분면과 제$3$사분면을 지난다. ㉤ $a>0$이면 각 사분면에서 $x$의 값이 증가할 때 $y$의 값은 감소한다.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `㉢, ㉤만 옳은 설명이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1f_u3_1_3_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([6, 9, 12]);
      const area = 4 * a;
      const fig = figCoord(6, [
        { type: 'hyper', k: 6 },
        { type: 'poly', pts: [[-3, 2], [-3, -2], [3, -2], [3, 2]] },
        { type: 'point', x: 3, y: 2, label: 'A' },
        { type: 'point', x: -3, y: -2, label: 'C' }
      ], { noNumbers: true });
      const wrongs = shuffle([6, 8, 9, 10, 12, 15].filter(v => v !== a)).slice(0, 4);
      const items = shuffle([{ v: a, ok: true }, ...wrongs.map(v => ({ v, ok: false }))]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 그림과 같이 $x$좌표가 각각 $3$, $-3$인 점 $A$, $C$가 반비례 관계 $y=\\dfrac{a}{x}$의 그래프 위에 있다. 각 변이 좌표축과 평행한 직사각형 $ABCD$의 넓이가 $${area}$일 때, 상수 $a$의 값을 고르시오.`,
        choices: items.map(x => `$${x.v}$`),
        answer: CIRCLED[ansIdx],
        solution: `직사각형의 넓이는 $4a$이므로 $4a=${area}$에서 $a=${a}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1g_u3_1_1_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
return {
        stem: `다음 식 중 $y$가 $x$에 정비례하는 식의 개수를 구하시오. $y=-3x$, $xy=6$, $y=2x+1$, $y=\\dfrac{1}{2}x$, $y=-\\dfrac{4}{x}$.`,
        choices: [],
        answer: '2',
        solution: `$y=-3x$와 $y=\\dfrac{1}{2}x$만 정비례하므로 $2$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1g_u3_1_1_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -pick([2, 3, 4]);
      const x1 = 5, y1 = a * x1;
      const x2 = -6, y2 = a * x2;
      return {
        stem: `$y$가 $x$에 정비례하고 $x=${x1}$일 때 $y=${y1}$이다. $x=${x2}$일 때 $y$의 값을 구하시오.`,
        choices: [],
        answer: String(y2),
        solution: `$y=${a}x$이므로 $x=${x2}$일 때 $y=${y2}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1g_u3_1_1_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = 2, b = -6;
      const ans = a - b;
      const wrongs = shuffle([5, 6, 7, 9]);
      const items = shuffle([{ v: ans, ok: true }, ...wrongs.map(v => ({ v, ok: false }))]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `정비례 관계 $y=\\dfrac{1}{2}x$의 그래프가 두 점 $(4, a)$, $(b, -3)$을 지날 때, $a-b$의 값을 고르시오.`,
        choices: items.map(x => `$${x.v}$`),
        answer: CIRCLED[ansIdx],
        solution: `$a=2, b=-6$이므로 $a-b=2-(-6)=8$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1g_u3_1_1_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick([2, 3, 4]), q = pick([3, 5]);
      if (p === q) return null;
      const items = shuffle([
        { txt: `$-2$`, ok: false },
        { txt: `$-1$`, ok: false },
        { txt: `$0$`, ok: true },
        { txt: `$1$`, ok: false },
        { txt: `$2$`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `정비례 관계 $y=\\dfrac{${p}}{${q}}x$의 그래프가 점 $(a, b)$를 지날 때, $${p}a-${q}b$의 값을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$b=\\dfrac{${p}}{${q}}a$이므로 $${p}a-${q}b=0$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1g_u3_1_1_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x0 = -4, y0 = pick([4, 6]);
      const a = x0 * y0;
      const fig = figCoord(7, [
        { type: 'hyper', k: a },
        { type: 'point', x: x0, y: y0, label: `(${x0}, ${y0})`, proj: true }
      ]);
      return {
        stem: `다음 그림에서 점 $(${x0}, ${y0})$을 지나는 반비례 관계 $y=\\dfrac{a}{x}$의 그래프가 나타내는 상수 $a$의 값을 구하시오.`,
        choices: [],
        answer: String(a),
        solution: `$a=${x0}\\times ${y0}=${a}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1g_u3_1_1_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -12, b = 1;
      return {
        stem: `반비례 관계 $y=\\dfrac{a}{x}$의 그래프가 두 점 $(-4, 3)$, $(-12, b)$를 지날 때, $a+b$의 값을 구하시오. (단, $a$는 상수)`,
        choices: [],
        answer: String(a + b),
        solution: `$a=-12, b=1$이므로 $a+b=-11$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1g_u3_1_2_007":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -pick([3, 4, 5]);
      const x0 = 2, y0 = a * x0;
      const items = shuffle([
        { txt: `$y=${y0}x$`, ok: false },
        { txt: `$y=${a}x$`, ok: true },
        { txt: `$y=${-a}x$`, ok: false },
        { txt: `$y=\\dfrac{${-y0}}{x}$`, ok: false },
        { txt: `$y=\\dfrac{${a}}{x}$`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `$y$가 $x$에 정비례하고 $x=${x0}$일 때 $y=${y0}$이다. $y$를 $x$에 대한 식으로 나타낸 것을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$${y0}=${x0}a$에서 $a=${a}$이므로 $y=${a}x$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1g_u3_1_2_008":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `한 개에 $1500$원인 공책 $x$권의 가격 $y$원`, ok: true },
        { txt: `한 변의 길이가 $x\\,\\mathrm{cm}$인 정사각형의 넓이 $y\\,\\mathrm{cm}^{2}$`, ok: false },
        { txt: `자연수 $x$보다 $3$ 더 큰 수 $y$`, ok: false },
        { txt: `가로의 길이가 $x\\,\\mathrm{cm}$, 넓이가 $12\\,\\mathrm{cm}^{2}$인 직사각형의 세로의 길이 $y\\,\\mathrm{cm}$`, ok: false },
        { txt: `물 $6\\,\\mathrm{L}$를 $x$명이 똑같이 나누어 마실 때 $1$명이 마시는 물의 양 $y\\,\\mathrm{L}$`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 중 $y$가 $x$에 정비례하는 것을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$y=1500x$이므로 정비례하는 것은 ${CIRCLED[ansIdx]}이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1g_u3_1_2_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
return {
        stem: `$y=\\dfrac{x}{a}\\,(a\\neq 0)$의 그래프에 대한 다음 설명 중 옳은 설명의 개수를 구하시오. ㄱ. 원점을 지나는 직선이다. ㄴ. 점 $(2, a)$를 지난다. ㄷ. $x$와 $y$는 반비례 관계이다. ㄹ. $a>0$이면 제$1$사분면과 제$3$사분면을 지난다. ㅁ. 그래프 위의 점의 $x$좌표와 $y$좌표의 곱은 항상 $a$이다.`,
        choices: [],
        answer: '2',
        solution: `ㄱ과 ㄹ만 옳으므로 $2$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1g_u3_1_2_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const fig = figCoord(5, [
        { type: 'line', a: 1 },
        { type: 'line', a: 0.75, color: '#dc2626' },
        { type: 'point', x: 3.5, y: 3.5, label: 'y=x' },
        { type: 'point', x: 4, y: 3, label: 'y=ax' }
      ]);
      const items = shuffle([
        { txt: `$-2$`, ok: false },
        { txt: `$-\\dfrac{1}{3}$`, ok: false },
        { txt: `$\\dfrac{3}{4}$`, ok: true },
        { txt: `$\\dfrac{4}{3}$`, ok: false },
        { txt: `$2$`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 그림에서 $y=ax$의 그래프가 제$1, 3$사분면을 지나고 $y=x$보다 $x$축에 더 가까울 때, 상수 $a$의 값이 될 수 있는 것을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$0<a<1$이어야 하므로 가능한 값은 $\\dfrac{3}{4}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1g_u3_1_2_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const y0 = -pick([6, 12]);
      const xA = y0 / 3, xB = y0 / -2;
      const base = xB - xA;
      const area = (base * (-y0)) / 2;
      const fig = figCoord(14, [
        { type: 'line', a: 3 },
        { type: 'line', a: -2, color: '#dc2626' },
        { type: 'poly', pts: [[0, 0], [xA, y0], [xB, y0]] },
        { type: 'point', x: xA, y: y0, label: 'A' },
        { type: 'point', x: xB, y: y0, label: 'B' }
      ], { step: 4 });
      return {
        stem: `다음 그림과 같이 두 점 $A$, $B$가 각각 정비례 관계 $y=3x$, $y=-2x$의 그래프 위의 점이고 두 점의 $y$좌표가 모두 $${y0}$일 때, 삼각형 $OAB$의 넓이를 구하시오. (단, $O$는 원점이다.)`,
        choices: [],
        answer: String(area),
        solution: `$A(${xA}, ${y0}), B(${xB}, ${y0})$이므로 $AB=${base}$, 높이 $${-y0}$이고 넓이는 $\\dfrac{1}{2}\\times ${base}\\times ${-y0}=${area}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1g_u3_1_2_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = 16;
      const a = 16, b = 4;
      const fig = figTableHTML(['$x$', '1', 'b', '8', '16'], [['$y$', 'a', '4', '2', '1']]);
      return {
        stem: `다음 표에서 $y$가 $x$에 반비례할 때, $\\dfrac{a}{b}$의 값을 구하시오.`,
        choices: [],
        answer: String(a / b),
        solution: `$xy=16$이므로 $a=16, b=4$이고 $\\dfrac{a}{b}=4$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1g_u3_1_2_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = 15;
      const fig = figCoord(7, [
        { type: 'hyper', k: a },
        { type: 'point', x: 5, y: 3, label: '(5, 3)', proj: true }
      ]);
      const items = shuffle([
        { txt: `$(-1, 12)$`, ok: false },
        { txt: `$(2, 6)$`, ok: false },
        { txt: `$(3, 5)$`, ok: true },
        { txt: `$(-3, 5)$`, ok: false },
        { txt: `$(-5, 3)$`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 그림에서 점 $(5, 3)$을 지나는 반비례 관계 $y=\\dfrac{a}{x}$의 그래프 위에 있는 점의 좌표를 고르시오. (단, $a$는 상수)`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$a=5\\times 3=15$이므로 $xy=15$를 만족하는 점은 $(3, 5)$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1g_u3_1_2_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const area = pick([10, 12, 16]);
      const fig = figCoord(5, [
        { type: 'hyper', k: 4 },
        { type: 'poly', pts: [[0, 0], [2, 0], [2, 2], [0, 2]] },
        { type: 'point', x: 2, y: 2, label: 'P' },
        { type: 'point', x: 2, y: 0, label: 'Q', dx: 4, dy: 12 },
        { type: 'point', x: 0, y: 2, label: 'R', dx: -14, dy: 4 }
      ], { noNumbers: true });
      const wrongs = shuffle([4, 8, 10, 12, 14, 16, 20].filter(v => v !== area)).slice(0, 4);
      const items = shuffle([{ v: area, ok: true }, ...wrongs.map(v => ({ v, ok: false }))]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 그림과 같이 점 $P$가 반비례 관계 $y=\\dfrac{${area}}{x}$의 그래프 위의 점일 때, 사각형 $OQPR$의 넓이를 고르시오. (단, $O$는 원점이고 점 $P$는 제$1$사분면 위의 점이다.)`,
        choices: items.map(x => `$${x.v}$`),
        answer: CIRCLED[ansIdx],
        solution: `직사각형 $OQPR$의 넓이는 $xy=${area}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1g_u3_1_3_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `$a<0$이면 제$2$사분면과 제$4$사분면을 지난다.`, ok: false },
        { txt: `원점을 지나지 않는다.`, ok: false },
        { txt: `한 쌍의 곡선이다.`, ok: false },
        { txt: `$|a|$가 클수록 좌표축에 가까워진다.`, ok: true },
        { txt: `그래프 위의 점의 $x$좌표와 $y$좌표의 곱은 항상 $a$이다.`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 중 반비례 관계 $y=\\dfrac{a}{x}$의 그래프에 대한 설명으로 옳지 않은 것을 고르시오. (단, $a\\neq 0$)`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$|a|$가 클수록 원점에서 멀어지므로 좌표축에서 멀어진다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1g_u3_1_3_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -32, b = 4;
      const ans = a + b;
      const wrongs = shuffle([-36, -32, -24, -20]);
      const items = shuffle([{ v: ans, ok: true }, ...wrongs.map(v => ({ v, ok: false }))]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `반비례 관계 $y=\\dfrac{a}{x}$의 그래프가 두 점 $(-4, 8)$, $(b, -8)$을 지날 때, $a+b$의 값을 고르시오. (단, $a\\neq 0$)`,
        choices: items.map(x => `$${x.v}$`),
        answer: CIRCLED[ansIdx],
        solution: `$a=(-4)\\times 8=-32$, $b=\\dfrac{-32}{-8}=4$이므로 $a+b=-28$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1g_u3_1_3_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -6;
      const fig = figCoord(6, [
        { type: 'hyper', k: a },
        { type: 'point', x: -2, y: 3, label: '(-2, 3)', proj: true }
      ]);
      const items = shuffle([
        { txt: `$(2, -2)$`, ok: false },
        { txt: `$(3, -2)$`, ok: true },
        { txt: `$(-2, -3)$`, ok: false },
        { txt: `$(-3, 3)$`, ok: false },
        { txt: `$(6, -2)$`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 그림에서 점 $(-2, 3)$을 지나는 반비례 관계 $y=\\dfrac{a}{x}$의 그래프 위에 있는 점의 좌표를 고르시오. (단, $a$는 상수)`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$a=-6$이므로 $xy=-6$을 만족하는 점은 $(3, -2)$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1g_u3_1_3_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const area = pick([15, 20, 25]);
      const fig = figCoord(5, [
        { type: 'hyper', k: 4 },
        { type: 'poly', pts: [[0, 0], [2, 0], [2, 2], [0, 2]] },
        { type: 'point', x: 2, y: 2, label: 'P' },
        { type: 'point', x: 2, y: 0, label: 'Q', dx: 4, dy: 12 },
        { type: 'point', x: 0, y: 2, label: 'R', dx: -14, dy: 4 }
      ], { noNumbers: true });
      return {
        stem: `다음 그림과 같이 점 $P$가 반비례 관계 $y=\\dfrac{${area}}{x}$의 그래프 위에 있을 때, 사각형 $OQPR$의 넓이를 구하시오. (단, $O$는 원점이고 $P$는 제$1$사분면 위의 점이다.)`,
        choices: [],
        answer: String(area),
        solution: `사각형 $OQPR$의 넓이는 $xy=${area}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1h_u3_1_1_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([3, 4]);
      const panels = [
        { ok: true, range: 5, items: [{ type: 'line', a }, { type: 'point', x: 1, y: a, label: `(1,${a})` }] },
        { ok: false, range: 5, items: [{ type: 'line', a: -a }, { type: 'point', x: 1, y: -a, label: `(1,${-a})` }] },
        { ok: false, range: 5, items: [{ type: 'line', a: 1/a }] },
        { ok: false, range: 5, items: [{ type: 'line', a: -1/a }] },
        { ok: false, range: 5, items: [{ type: 'hyper', k: a }] }
      ];
      const sh = shuffle(panels);
      const ansIdx = sh.findIndex(p => p.ok);
      const fig = figFiveCoordPanels(sh);
      return {
        stem: `다음 그림 중 정비례 관계 $y=${a}x$의 그래프를 바르게 나타낸 것을 고르시오.`,
        choices: ['그래프 ①', '그래프 ②', '그래프 ③', '그래프 ④', '그래프 ⑤'],
        answer: CIRCLED[ansIdx],
        solution: `원점과 점 $(1, ${a})$를 지나는 직선은 ${CIRCLED[ansIdx]}이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1h_u3_1_1_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `점 $(2, 2a)$를 지난다.`, ok: false },
        { txt: `한 쌍의 매끄러운 곡선이다.`, ok: true },
        { txt: `$a>0$일 때 제$1$사분면과 제$3$사분면을 지난다.`, ok: false },
        { txt: `$a<0$일 때 제$2$사분면과 제$4$사분면을 지난다.`, ok: false },
        { txt: `$a>0$일 때 $x$의 값이 증가하면 $y$의 값도 증가한다.`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `정비례 관계 $y=ax\\,(a\\neq 0)$의 그래프에 대한 다음 설명 중 옳지 않은 것을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `정비례 관계의 그래프는 원점을 지나는 직선이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1h_u3_1_1_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
return {
        stem: `$1$분마다 $9\\,\\mathrm{L}$의 물을 받을 때 $x$분 동안 받은 물의 양을 $y\\,\\mathrm{L}$라 한다. 초콜릿 $48$개를 학생 $x$명에게 똑같이 나누어 줄 때 한 사람이 받는 초콜릿 수를 $y$개라 한다. 아이스크림 한 개가 $600$원일 때 $x$개의 값을 $y$원이라 한다. $y$가 $x$에 정비례하는 경우는 몇 개인지 구하시오.`,
        choices: [],
        answer: '2',
        solution: `물의 양($y=9x$)과 아이스크림 값($y=600x$)의 $2$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1h_u3_1_1_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `오른쪽 아래로 향하는 직선이다.`, ok: false },
        { txt: `$x$가 증가하면 $y$는 감소한다.`, ok: false },
        { txt: `점 $(4, 1)$을 지난다.`, ok: true },
        { txt: `제$2$사분면과 제$4$사분면을 지난다.`, ok: false },
        { txt: `원점에 대칭인 한 쌍의 매끄러운 곡선이다.`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 중 정비례 관계 $y=\\dfrac{1}{4}x$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$x=4$일 때 $y=1$이므로 점 $(4, 1)$을 지난다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1h_u3_1_2_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = pick([2, 3]);
      const panels = [
        { ok: true, range: 5, items: [{ type: 'line', a }, { type: 'point', x: 1, y: a, label: `(1,${a})` }] },
        { ok: false, range: 5, items: [{ type: 'line', a: -a }, { type: 'point', x: 1, y: -a, label: `(1,${-a})` }] },
        { ok: false, range: 5, items: [{ type: 'line', a: 1/a }] },
        { ok: false, range: 5, items: [{ type: 'line', a: -1/a }] },
        { ok: false, range: 5, items: [{ type: 'hyper', k: a }] }
      ];
      const sh = shuffle(panels);
      const ansIdx = sh.findIndex(p => p.ok);
      const fig = figFiveCoordPanels(sh);
      return {
        stem: `다음 그림에서 정비례 관계 $y=${a}x$의 그래프를 바르게 나타낸 것을 고르시오.`,
        choices: ['그래프 ①', '그래프 ②', '그래프 ③', '그래프 ④', '그래프 ⑤'],
        answer: CIRCLED[ansIdx],
        solution: `원점과 점 $(1, ${a})$를 지나는 직선은 ${CIRCLED[ansIdx]}이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1h_u3_1_2_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `점 $(2, \\dfrac{a}{2})$를 지난다.`, ok: false },
        { txt: `한 쌍의 매끄러운 곡선이다.`, ok: false },
        { txt: `$a>0$일 때 제$1$사분면과 제$3$사분면을 지난다.`, ok: false },
        { txt: `$a<0$일 때 제$2$사분면과 제$4$사분면을 지난다.`, ok: false },
        { txt: `$a>0$일 때 각 사분면에서 $x$의 값이 증가하면 $y$의 값도 증가한다.`, ok: true }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `반비례 관계 $y=\\dfrac{a}{x}\\,(a\\neq 0)$의 그래프에 대한 다음 설명 중 옳지 않은 것을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$a>0$일 때 각 사분면에서 $x$가 증가하면 $y$는 감소한다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1h_u3_1_2_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const p = pick([4, 6, 8]), v = pick([18, 24, 30]);
      const k = p * v;
      const items = shuffle([
        { txt: `$y=${v/p}x$`, ok: false },
        { txt: `$y=${v}x$`, ok: false },
        { txt: `$y=\\dfrac{${k}}{x}$`, ok: true },
        { txt: `$y=\\dfrac{${v}}{x}$`, ok: false },
        { txt: `$y=\\dfrac{${p}}{x}$`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `온도가 일정할 때 기체의 부피는 압력에 반비례한다. 압력이 $${p}$기압일 때 부피가 $${v}\\,\\mathrm{cm}^{3}$인 기체가 있다. 이 기체의 압력을 $x$기압, 부피를 $y\\,\\mathrm{cm}^{3}$라 할 때, $x$와 $y$ 사이의 관계식을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$xy=${p}\\times ${v}=${k}$이므로 $y=\\dfrac{${k}}{x}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1h_u3_1_2_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `ㄱ`, ok: false },
        { txt: `ㄱ, ㄴ`, ok: false },
        { txt: `ㄷ`, ok: true },
        { txt: `ㄱ, ㄷ`, ok: false },
        { txt: `ㄴ, ㄷ`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 중 $y$가 $x$에 반비례하는 것을 고르시오. ㄱ. 책을 하루에 $40$쪽씩 읽을 때 $x$일 동안 읽은 책의 총 쪽수 $y$쪽 ㄴ. $1\\,\\mathrm{L}$의 휘발유로 $15\\,\\mathrm{km}$를 달릴 수 있을 때 $x\\,\\mathrm{L}$로 달릴 수 있는 거리 $y\\,\\mathrm{km}$ ㄷ. 넓이가 $24\\,\\mathrm{cm}^{2}$인 삼각형의 밑변의 길이 $x\\,\\mathrm{cm}$와 높이 $y\\,\\mathrm{cm}$`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `ㄷ은 $\\dfrac{1}{2}xy=24$, 즉 $y=\\dfrac{48}{x}$이므로 반비례한다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1h_u3_1_3_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const panels = [
        { ok: true, range: 5, items: [{ type: 'hyper', k: -6 }, { type: 'point', x: -2, y: 3, label: '(-2,3)' }] },
        { ok: false, range: 5, items: [{ type: 'hyper', k: 6 }, { type: 'point', x: 2, y: 3, label: '(2,3)' }] },
        { ok: false, range: 5, items: [{ type: 'line', a: -1.5 }] },
        { ok: false, range: 5, items: [{ type: 'line', a: 1.5 }] },
        { ok: false, range: 5, items: [{ type: 'hyper', k: -2 }] }
      ];
      const sh = shuffle(panels);
      const ansIdx = sh.findIndex(p => p.ok);
      const fig = figFiveCoordPanels(sh);
      return {
        stem: `다음 중 반비례 관계 $y=-\\dfrac{6}{x}$의 그래프를 바르게 나타낸 것을 고르시오.`,
        choices: ['그래프 ①', '그래프 ②', '그래프 ③', '그래프 ④', '그래프 ⑤'],
        answer: CIRCLED[ansIdx],
        solution: `제$2, 4$사분면을 지나며 점 $(-2, 3)$을 지나는 쌍곡선은 ${CIRCLED[ansIdx]}이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1h_u3_1_3_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x0 = pick([7, 8]), y0 = pick([6, 7]);
      const a = x0 * y0;
      const fig = figCoord(10, [
        { type: 'hyper', k: a },
        { type: 'point', x: x0, y: y0, label: `(${x0}, ${y0})`, proj: true }
      ]);
      return {
        stem: `다음 그림에서 점 $(${x0}, ${y0})$을 지나는 반비례 관계 $y=\\dfrac{a}{x}$의 그래프를 보고, $a$의 값을 구하시오.`,
        choices: [],
        answer: String(a),
        solution: `$a=${x0}\\times ${y0}=${a}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1h_u3_1_3_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `ㄱ`, ok: true },
        { txt: `ㄱ, ㄴ`, ok: false },
        { txt: `ㄷ`, ok: false },
        { txt: `ㄱ, ㄷ`, ok: false },
        { txt: `ㄴ, ㄷ`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 중 $y$가 $x$에 반비례하는 것을 고르시오. ㄱ. $120\\,\\mathrm{m}$의 거리를 분당 $x\\,\\mathrm{m}$의 속력으로 걸을 때 걸리는 시간 $y$분 ㄴ. 미술관 관람료가 한 명당 $2500$원일 때, $x$명의 총 관람료 $y$원 ㄷ. 한 문항의 배점이 $4$점인 시험에서 $x$문제 맞혔을 때의 점수 $y$점`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `ㄱ은 $xy=120$이므로 반비례한다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1i_u4_1_1_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([2, 3]);
      const a = 2 * k, b = 8 * k;
      const fig = figTableHTML(['$x$', '2', '4', '8'], [['$y$', 'a', String(4*k), 'b']]);
      return {
        stem: `다음 표에서 $x$와 $y$가 정비례할 때, $b-a$의 값을 구하시오.`,
        choices: [],
        answer: String(b - a),
        solution: `$y=${k}x$이므로 $a=${a}, b=${b}$이고 $b-a=${b - a}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1i_u4_1_2_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = -32;
      const a = k / 4, b = k / -8;
      return {
        stem: `$x$와 $y$가 반비례하고 $x=2$일 때 $y=-16$이다. $x=4$일 때 $y=a$이고 $x=b$일 때 $y=-8$이라 할 때, $a+b$의 값을 구하시오.`,
        choices: [],
        answer: String(a + b),
        solution: `$xy=-32$이므로 $a=-8, b=4$이고 $a+b=-4$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1i_u4_1_2_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `$y=2x$`, ok: true },
        { txt: `$y=\\dfrac{3}{2}x$`, ok: false },
        { txt: `$y=\\dfrac{2}{3}x$`, ok: false },
        { txt: `$y=\\dfrac{4}{x}$`, ok: false },
        { txt: `$y=-2x$`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `물체의 그림자 길이는 물체의 길이에 정비례한다. 길이가 $1.2\\,\\mathrm{m}$인 막대를 지면과 수직으로 세웠을 때 그림자의 길이가 $2.4\\,\\mathrm{m}$였다. 길이가 $x\\,\\mathrm{m}$인 막대의 그림자 길이를 $y\\,\\mathrm{m}$라 할 때, $x$와 $y$ 사이의 관계식을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `그림자의 길이는 물체 길이의 $2$배이므로 $y=2x$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1i_u4_1_2_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = 24;
      const v2 = pick([3, 4, 6]);
      const ans = k / v2;
      const wrongs = shuffle([5, 6, 7, 9, 10].filter(v => v !== ans)).slice(0, 4);
      const items = shuffle([{ v: ans, ok: true }, ...wrongs.map(v => ({ v, ok: false }))]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `일정한 온도에서 기체의 부피 $y\\,\\mathrm{mL}$와 압력 $x$기압은 반비례한다. 압력이 $12$기압일 때 부피가 $2\\,\\mathrm{mL}$라면 부피가 $${v2}\\,\\mathrm{mL}$일 때 압력을 고르시오.`,
        choices: items.map(x => `$${x.v}$기압`),
        answer: CIRCLED[ansIdx],
        solution: `$xy=24$이므로 $y=${v2}$일 때 $x=\\dfrac{24}{${v2}}=${ans}$(기압)이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1i_u4_1_3_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `$3.1\\,\\mathrm{m}$`, ok: false },
        { txt: `$3.2\\,\\mathrm{m}$`, ok: false },
        { txt: `$3.25\\,\\mathrm{m}$`, ok: true },
        { txt: `$3.3\\,\\mathrm{m}$`, ok: false },
        { txt: `$3.5\\,\\mathrm{m}$`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `물체의 그림자 길이는 물체의 길이에 정비례한다. 길이가 $2\\,\\mathrm{m}$인 막대의 그림자 길이가 $2.6\\,\\mathrm{m}$일 때, 길이가 $2.5\\,\\mathrm{m}$인 막대의 그림자 길이를 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$y=1.3x$이므로 $x=2.5$일 때 $y=1.3\\times 2.5=3.25\\,\\mathrm{m}$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1i_u4_1_3_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `ㄱ, ㄴ`, ok: false },
        { txt: `ㄴ, ㄷ`, ok: false },
        { txt: `ㄱ, ㄹ`, ok: false },
        { txt: `ㄴ, ㄷ, ㄹ`, ok: true },
        { txt: `ㄱ, ㄴ, ㄷ, ㄹ`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 설명 중 $x$와 $y$가 반비례하는 것을 모두 묶은 것을 고르시오. ㄱ. 사슴 $x$마리의 총 다리 수는 $y$개이다. ㄴ. 집에서 $72\\,\\mathrm{km}$ 떨어진 할머니 댁까지 시속 $x\\,\\mathrm{km}$로 갈 때 $y$시간이 걸린다. ㄷ. 넓이가 $90\\,\\mathrm{cm}^{2}$인 평행사변형의 밑변이 $x\\,\\mathrm{cm}$일 때 높이가 $y\\,\\mathrm{cm}$이다. ㄹ. $1$분당 $x$자를 입력할 때 $240$자를 입력하는 데 걸리는 시간이 $y$분이다.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `ㄱ은 $y=4x$(정비례)이고 ㄴ, ㄷ, ㄹ은 $xy=\\text{상수}$이므로 반비례한다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_1_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const panels = [
        { ok: true, range: 5, items: [{ type: 'line', a: 3/2 }, { type: 'point', x: 2, y: 3, label: '(2,3)' }] },
        { ok: false, range: 5, items: [{ type: 'line', a: -3/2 }, { type: 'point', x: 2, y: -3, label: '(2,-3)' }] },
        { ok: false, range: 5, items: [{ type: 'line', a: 2/3 }, { type: 'point', x: 3, y: 2, label: '(3,2)' }] },
        { ok: false, range: 5, items: [{ type: 'line', a: -2/3 }] },
        { ok: false, range: 5, items: [{ type: 'hyper', k: 6 }] }
      ];
      const sh = shuffle(panels);
      const ansIdx = sh.findIndex(p => p.ok);
      const fig = figFiveCoordPanels(sh);
      return {
        stem: `다음 그림에서 정비례 관계 $y=\\dfrac{3}{2}x$의 그래프로 옳은 것을 고르시오.`,
        choices: ['그래프 ①', '그래프 ②', '그래프 ③', '그래프 ④', '그래프 ⑤'],
        answer: CIRCLED[ansIdx],
        solution: `원점과 점 $(2, 3)$을 지나는 직선은 ${CIRCLED[ansIdx]}이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_1_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -pick([2, 3, 4]);
      const fig = figCoord(6, [
        { type: 'line', a },
        { type: 'point', x: 1, y: a, label: `(1, ${a})`, proj: true }
      ]);
      return {
        stem: `다음 그림에서 점 $(1, ${a})$를 지나는 정비례 관계 $y=ax\\,(a\\neq 0)$의 그래프를 나타내었다. 상수 $a$의 값을 구하시오.`,
        choices: [],
        answer: String(a),
        solution: `$${a}=1\\cdot a$이므로 $a=${a}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_1_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
return {
        stem: `다음은 정비례 관계 $y=-\\dfrac{3}{4}x$의 그래프에 대한 설명이다. 옳은 설명의 개수를 구하시오. ㉠ 원점을 지나는 직선이다. ㉡ 점 $(-8, -6)$을 지난다. ㉢ $x$의 값이 증가하면 $y$의 값도 증가한다. ㉣ 제$1$사분면과 제$3$사분면을 지난다. ㉤ 오른쪽 아래로 향하는 직선이다.`,
        choices: [],
        answer: '2',
        solution: `㉠과 ㉤만 옳으므로 $2$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_1_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
return {
        stem: `상수 $a$에 대하여 정비례 관계 $y=ax\\,(a\\neq 0)$의 그래프가 점 $(-3, 18)$을 지난다. 다음 점 중 이 그래프 위에 있지 않은 점의 개수를 구하시오. ㉠ $(1, 6)$ ㉡ $(2, 12)$ ㉢ $(-4, 24)$ ㉣ $(4, -24)$ ㉤ $(-5, 30)$`,
        choices: [],
        answer: '2',
        solution: `$y=-6x$이므로 위에 있지 않은 점은 ㉠, ㉡의 $2$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_1_015":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
return {
        stem: `다음 중 두 변수 $x$와 $y$ 사이에 반비례 관계가 있는 식의 개수를 구하시오. ㉠ $x+y=4$ ㉡ $x-y=3$ ㉢ $y=5x$ ㉣ $y=-\\dfrac{3}{x}$ ㉤ $xy=9$`,
        choices: [],
        answer: '2',
        solution: `㉣, ㉤만 반비례 관계이므로 $2$개이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_1_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const panels = [
        { ok: true, range: 6, items: [{ type: 'hyper', k: 8 }, { type: 'point', x: 2, y: 4, label: '(2,4)' }] },
        { ok: false, range: 6, items: [{ type: 'hyper', k: -8 }, { type: 'point', x: 2, y: -4, label: '(2,-4)' }] },
        { ok: false, range: 6, items: [{ type: 'line', a: 2 }] },
        { ok: false, range: 6, items: [{ type: 'line', a: -2 }] },
        { ok: false, range: 6, items: [{ type: 'hyper', k: 2 }, { type: 'point', x: 2, y: 1, label: '(2,1)' }] }
      ];
      const sh = shuffle(panels);
      const ansIdx = sh.findIndex(p => p.ok);
      const fig = figFiveCoordPanels(sh);
      return {
        stem: `다음 그림에서 반비례 관계 $y=\\dfrac{8}{x}$의 그래프로 옳은 것을 고르시오.`,
        choices: ['그래프 ①', '그래프 ②', '그래프 ③', '그래프 ④', '그래프 ⑤'],
        answer: CIRCLED[ansIdx],
        solution: `제$1, 3$사분면을 지나며 점 $(2, 4)$를 지나는 쌍곡선은 ${CIRCLED[ansIdx]}이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_1_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x0 = 3, y0 = pick([4, 6]);
      const a = x0 * y0;
      const fig = figCoord(7, [
        { type: 'hyper', k: a },
        { type: 'point', x: x0, y: y0, label: `(${x0}, ${y0})`, proj: true }
      ]);
      return {
        stem: `다음 그림에서 점 $(${x0}, ${y0})$을 지나는 반비례 관계 $y=\\dfrac{a}{x}\\,(a\\neq 0)$의 그래프를 나타내었다. 상수 $a$의 값을 구하시오.`,
        choices: [],
        answer: String(a),
        solution: `$a=${x0}\\times ${y0}=${a}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_1_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = 12, b = -4;
      return {
        stem: `반비례 관계 $y=\\dfrac{a}{x}\\,(a\\neq 0)$의 그래프가 두 점 $(4, 3)$, $(b, -3)$을 지난다. $a-b$의 값을 구하시오.`,
        choices: [],
        answer: String(a - b),
        solution: `$a=12, b=-4$이므로 $a-b=12-(-4)=16$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_2_010":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `$y=-4x$`, ok: false },
        { txt: `$y=-\\dfrac{1}{4}x$`, ok: false },
        { txt: `$y=2x$`, ok: false },
        { txt: `$y=4x$`, ok: false },
        { txt: `$y=5x$`, ok: true }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 중 정비례 관계를 그래프로 나타내었을 때 $y$축에 가장 가까운 것을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$|a|$가 가장 큰 $y=5x$의 그래프가 $y$축에 가장 가깝다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_2_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -pick([2, 3]);
      const x0 = -2, y0 = a * x0;
      const fig = figCoord(7, [
        { type: 'line', a },
        { type: 'point', x: x0, y: y0, label: `(${x0}, ${y0})`, proj: true }
      ]);
      return {
        stem: `다음 그림에서 점 $(${x0}, ${y0})$을 지나는 정비례 관계 $y=ax\\,(a\\neq 0)$의 그래프가 주어질 때, 상수 $a$의 값을 구하시오.`,
        choices: [],
        answer: String(a),
        solution: `$a=\\dfrac{${y0}}{${x0}}=${a}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_2_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `오른쪽 위로 향하는 직선이다.`, ok: false },
        { txt: `원점을 지나는 직선이다.`, ok: false },
        { txt: `점 $(-3, -1)$을 지난다.`, ok: false },
        { txt: `제$2$사분면과 제$4$사분면을 지난다.`, ok: true },
        { txt: `$x$의 값이 증가하면 $y$의 값도 증가한다.`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 중 정비례 관계 $y=\\dfrac{1}{3}x$의 그래프에 대한 설명으로 옳지 않은 것을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$\\dfrac{1}{3}>0$이므로 제$1$사분면과 제$3$사분면을 지난다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_2_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const items = shuffle([
        { txt: `$(3, 2)$`, ok: false },
        { txt: `$(9, 6)$`, ok: false },
        { txt: `$(-6, -4)$`, ok: false },
        { txt: `$(12, 8)$`, ok: false },
        { txt: `$(-12, 9)$`, ok: true }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `정비례 관계 $y=ax\\,(a\\neq 0)$의 그래프가 점 $(6, 4)$를 지날 때, 이 그래프 위의 점이 아닌 것을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$y=\\dfrac{2}{3}x$이므로 $x=-12$일 때 $y=-8\\neq 9$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_2_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = -2, b = -6;
      const fig = figCoord(7, [
        { type: 'line', a },
        { type: 'point', x: -2, y: 4, label: '(-2, 4)', proj: true },
        { type: 'point', x: 3, y: b, label: '(3, b)', proj: true }
      ]);
      return {
        stem: `다음 그림에서 점 $(-2, 4)$와 $(3, b)$를 지나는 정비례 관계 $y=ax\\,(a\\neq 0)$의 그래프가 주어질 때, $a+b$의 값을 구하시오.`,
        choices: [],
        answer: String(a + b),
        solution: `$a=-2$, $b=-6$이므로 $a+b=-8$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_2_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = -18;
      const fig = figCoord(8, [
        { type: 'hyper', k },
        { type: 'point', x: -3, y: 6, label: '(-3, 6)', proj: true }
      ]);
      const items = shuffle([
        { txt: `$y=-\\dfrac{12}{x}$`, ok: false },
        { txt: `$y=-\\dfrac{15}{x}$`, ok: false },
        { txt: `$y=-\\dfrac{18}{x}$`, ok: true },
        { txt: `$y=\\dfrac{18}{x}$`, ok: false },
        { txt: `$y=\\dfrac{15}{x}$`, ok: false }
      ]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 그림에서 점 $(-3, 6)$을 지나는 반비례 관계 그래프가 나타내는 식으로 알맞은 것을 고르시오.`,
        choices: items.map(x => x.txt),
        answer: CIRCLED[ansIdx],
        solution: `$a=(-3)\\times 6=-18$이므로 $y=-\\dfrac{18}{x}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_2_018":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x0 = -pick([4, 6]);
      const y0 = x0 / 2;
      const a = x0 * y0;
      const fig = figCoord(8, [
        { type: 'line', a: 0.5 },
        { type: 'hyper', k: a },
        { type: 'point', x: x0, y: y0, label: `P(${x0}, ${y0})`, proj: true }
      ]);
      return {
        stem: `다음 그림에서 정비례 관계 $y=\\dfrac{1}{2}x$의 그래프와 반비례 관계 $y=\\dfrac{a}{x}\\,(a\\neq 0)$의 그래프가 점 $P(${x0}, ${y0})$에서 만날 때, 상수 $a$의 값을 구하시오.`,
        choices: [],
        answer: String(a),
        solution: `$a=${x0}\\times(${y0})=${a}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_2_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const area = pick([10, 14, 18]);
      const fig = figCoord(5, [
        { type: 'hyper', k: 4 },
        { type: 'poly', pts: [[0, 0], [2, 0], [2, 2], [0, 2]] },
        { type: 'point', x: 2, y: 2, label: 'C' },
        { type: 'point', x: 2, y: 0, label: 'A', dx: 4, dy: 12 },
        { type: 'point', x: 0, y: 2, label: 'B', dx: -14, dy: 4 }
      ], { noNumbers: true });
      return {
        stem: `다음 그림에서 반비례 관계 $y=\\dfrac{${area}}{x}$의 그래프 위의 점 $C$에서 $x$축, $y$축에 수선을 그어 $x$축과 만나는 점을 $A$, $y$축과 만나는 점을 $B$라고 한다. 직사각형 $OACB$의 넓이를 구하시오.`,
        choices: [],
        answer: String(area),
        solution: `직사각형 $OACB$의 넓이는 $xy=${area}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_3_011":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = pick([4, 5]);
      const a = 2 * k, b = 6 * k;
      const fig = figTableHTML(['$x$', '1', '2', '4', '6'], [['$y$', String(k), 'a', String(4*k), 'b']]);
      return {
        stem: `다음 표는 정비례 관계를 나타낸다. $b-a$의 값을 구하시오.`,
        choices: [],
        answer: String(b - a),
        solution: `$y=${k}x$이므로 $a=${a}, b=${b}$이고 $b-a=${b - a}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_3_012":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const y0 = pick([4, 5, 6]);
      const a = -y0;
      const fig = figCoord(7, [
        { type: 'line', a },
        { type: 'point', x: -1, y: y0, label: `(-1, ${y0})`, proj: true }
      ]);
      return {
        stem: `다음 그림에서 정비례 관계 $y=ax\\,(a\\neq 0)$의 그래프가 점 $(-1, ${y0})$을 지날 때, $a$의 값을 구하시오.`,
        choices: [],
        answer: String(a),
        solution: `$${y0}=-a$이므로 $a=${a}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_3_013":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const a = 3, b = -2;
      const ans = a - b;
      const fig = figCoord(10, [
        { type: 'line', a },
        { type: 'point', x: 3, y: 9, label: '(3, 9)', proj: true },
        { type: 'point', x: b, y: -6, label: '(b, -6)', proj: true }
      ]);
      const wrongs = shuffle([-3, 0, 1, 3]);
      const items = shuffle([{ v: ans, ok: true }, ...wrongs.map(v => ({ v, ok: false }))]);
      const ansIdx = items.findIndex(x => x.ok);
      return {
        stem: `다음 그림에서 정비례 관계 $y=ax\\,(a\\neq 0)$의 그래프가 점 $(3, 9)$와 점 $(b, -6)$을 지날 때, $a-b$의 값을 고르시오.`,
        choices: items.map(x => `$${x.v}$`),
        answer: CIRCLED[ansIdx],
        solution: `$a=3, b=-2$이므로 $a-b=3-(-2)=5$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_3_014":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const k = 24;
      const a = 12, b = 6;
      const fig = figTableHTML(['$x$', '2', 'b', '8', '12'], [['$y$', 'a', '4', '3', '2']]);
      return {
        stem: `다음 표는 반비례 관계를 나타낸다. $\\dfrac{a}{b}$의 값을 구하시오.`,
        choices: [],
        answer: String(a / b),
        solution: `$xy=24$이므로 $a=12, b=6$이고 $\\dfrac{a}{b}=2$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_3_016":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x0 = 3, y0 = -pick([4, 5, 6]);
      const a = x0 * y0;
      const fig = figCoord(7, [
        { type: 'hyper', k: a },
        { type: 'point', x: x0, y: y0, label: `(${x0}, ${y0})`, proj: true }
      ]);
      return {
        stem: `다음 그림에서 반비례 관계 $y=\\dfrac{a}{x}\\,(a\\neq 0)$의 그래프가 점 $(${x0}, ${y0})$을 지날 때, $a$의 값을 구하시오.`,
        choices: [],
        answer: String(a),
        solution: `$a=${x0}\\times(${y0})=${a}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_3_017":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x1 = 4, y1 = -pick([3, 5]);
      const a = x1 * y1;
      const b = a;
      return {
        stem: `반비례 관계 $y=\\dfrac{a}{x}$의 그래프가 두 점 $(${x1}, ${y1})$, $(b, 1)$을 지날 때, $\\dfrac{a}{b}$의 값을 구하시오.`,
        choices: [],
        answer: '1',
        solution: `$a=${a}$이고 $b\\times 1=${a}$에서 $b=${a}$이므로 $\\dfrac{a}{b}=1$이다.`,
        figure: ""
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_3_019":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const x0 = pick([2, 4]);
      const y0 = (-5 * x0) / 2;
      const a = x0 * y0;
      const fig = figCoord(12, [
        { type: 'line', a: -2.5 },
        { type: 'hyper', k: a },
        { type: 'point', x: x0, y: y0, label: `P(${x0}, y)`, proj: true }
      ]);
      return {
        stem: `다음 그림과 같이 정비례 관계 $y=-\\dfrac{5}{2}x$의 그래프와 반비례 관계 $y=\\dfrac{a}{x}\\,(a\\neq 0)$의 그래프가 $x$좌표가 $${x0}$인 점 $P$에서 만날 때, $a$의 값을 구하시오.`,
        choices: [],
        answer: String(a),
        solution: `$P(${x0}, ${y0})$이므로 $a=${x0}\\times(${y0})=${a}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
"f1_71_05_03_m1_f1j_u3_1_3_020":function() {
/* _paraphrase_wrapped */
const _p_res = (function() {
const area = pick([16, 20, 24]);
      const fig = figCoord(5, [
        { type: 'hyper', k: -4 },
        { type: 'poly', pts: [[0, 0], [2, 0], [2, -2], [0, -2]] },
        { type: 'point', x: 2, y: -2, label: 'B' },
        { type: 'point', x: 2, y: 0, label: 'A', dx: 4, dy: -6 },
        { type: 'point', x: 0, y: -2, label: 'C', dx: -14, dy: 4 }
      ], { noNumbers: true });
      return {
        stem: `다음 그림과 같이 반비례 관계 $y=-\\dfrac{${area}}{x}$의 그래프 위의 제$4$사분면 한 점 $B$에서 $x$축, $y$축에 수선을 그어 $x$축과 만나는 점을 $A$, $y$축과 만나는 점을 $C$라 할 때, 직사각형 $OCBA$의 넓이를 구하시오.`,
        choices: [],
        answer: String(area),
        solution: `직사각형 $OCBA$의 넓이는 $|-\\dfrac{${area}}{x}\\cdot x|=${area}$이다.`,
        figure: fig
      };
})();
if (_p_res && typeof _p_res === 'object') {
  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);
  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);
}
return _localizeProblem(_p_res);
},
};
const __F1_LEVEL={"f1_71_05_03_m1_f11a_u3_1_1_016": 3, "f1_71_05_03_m1_f11a_u3_1_1_018": 3, "f1_71_05_03_m1_f11a_u3_1_1_020": 4, "f1_71_05_03_m1_f11a_u3_1_2_016": 3, "f1_71_05_03_m1_f11a_u3_1_3_016": 3, "f1_71_05_03_m1_f1b_u3_1_1_007": 3, "f1_71_05_03_m1_f1b_u3_1_1_009": 3, "f1_71_05_03_m1_f1b_u3_1_1_010": 3, "f1_71_05_03_m1_f1b_u3_1_1_011": 4, "f1_71_05_03_m1_f1b_u3_1_1_013": 4, "f1_71_05_03_m1_f1b_u3_1_1_014": 3, "f1_71_05_03_m1_f1b_u3_1_1_015": 4, "f1_71_05_03_m1_f1b_u3_1_1_016": 3, "f1_71_05_03_m1_f1b_u3_1_1_017": 4, "f1_71_05_03_m1_f1b_u3_1_1_018": 4, "f1_71_05_03_m1_f1b_u3_1_1_020": 3, "f1_71_05_03_m1_f1b_u3_1_2_007": 3, "f1_71_05_03_m1_f1b_u3_1_2_010": 3, "f1_71_05_03_m1_f1b_u3_1_2_011": 3, "f1_71_05_03_m1_f1b_u3_1_2_013": 4, "f1_71_05_03_m1_f1b_u3_1_3_008": 3, "f1_71_05_03_m1_f1b_u3_1_3_010": 2, "f1_71_05_03_m1_f1b_u3_1_3_011": 2, "f1_71_05_03_m1_f1b_u3_1_3_013": 4, "f1_71_05_03_m1_f1b_u3_1_3_016": 4, "f1_71_05_03_m1_f1b_u3_1_3_018": 4, "f1_71_05_03_m1_f1b_u3_1_3_019": 4, "f1_71_05_03_m1_f1c_u4_1_1_011": 3, "f1_71_05_03_m1_f1c_u4_1_1_012": 4, "f1_71_05_03_m1_f1c_u4_1_1_016": 3, "f1_71_05_03_m1_f1c_u4_1_2_015": 4, "f1_71_05_03_m1_f1c_u4_1_3_009": 3, "f1_71_05_03_m1_f1c_u4_1_3_010": 3, "f1_71_05_03_m1_f1c_u4_1_3_012": 2, "f1_71_05_03_m1_f1c_u4_1_3_020": 4, "f1_71_05_03_m1_f1d_u3_1_1_009": 3, "f1_71_05_03_m1_f1d_u3_1_1_010": 4, "f1_71_05_03_m1_f1d_u3_1_1_013": 3, "f1_71_05_03_m1_f1d_u3_1_1_015": 4, "f1_71_05_03_m1_f1d_u3_1_2_009": 3, "f1_71_05_03_m1_f1d_u3_1_2_018": 4, "f1_71_05_03_m1_f1d_u3_1_3_010": 3, "f1_71_05_03_m1_f1d_u3_1_3_015": 2, "f1_71_05_03_m1_f1e_u3_1_1_010": 3, "f1_71_05_03_m1_f1e_u3_1_1_011": 4, "f1_71_05_03_m1_f1e_u3_1_1_012": 4, "f1_71_05_03_m1_f1e_u3_1_1_013": 3, "f1_71_05_03_m1_f1e_u3_1_1_014": 3, "f1_71_05_03_m1_f1e_u3_1_1_015": 4, "f1_71_05_03_m1_f1e_u3_1_1_016": 4, "f1_71_05_03_m1_f1e_u3_1_1_017": 3, "f1_71_05_03_m1_f1e_u3_1_1_018": 3, "f1_71_05_03_m1_f1e_u3_1_1_019": 3, "f1_71_05_03_m1_f1e_u3_1_1_020": 4, "f1_71_05_03_m1_f1e_u3_1_2_007": 3, "f1_71_05_03_m1_f1e_u3_1_2_008": 2, "f1_71_05_03_m1_f1e_u3_1_2_009": 3, "f1_71_05_03_m1_f1e_u3_1_2_010": 3, "f1_71_05_03_m1_f1e_u3_1_2_011": 3, "f1_71_05_03_m1_f1e_u3_1_2_014": 3, "f1_71_05_03_m1_f1e_u3_1_2_015": 3, "f1_71_05_03_m1_f1e_u3_1_2_016": 4, "f1_71_05_03_m1_f1e_u3_1_3_010": 3, "f1_71_05_03_m1_f1e_u3_1_3_011": 4, "f1_71_05_03_m1_f1e_u3_1_3_012": 4, "f1_71_05_03_m1_f1e_u3_1_3_013": 4, "f1_71_05_03_m1_f1e_u3_1_3_014": 4, "f1_71_05_03_m1_f1e_u3_1_3_016": 3, "f1_71_05_03_m1_f1e_u3_1_3_017": 3, "f1_71_05_03_m1_f1e_u3_1_3_018": 3, "f1_71_05_03_m1_f1f_u3_1_1_009": 4, "f1_71_05_03_m1_f1f_u3_1_1_011": 4, "f1_71_05_03_m1_f1f_u3_1_2_011": 4, "f1_71_05_03_m1_f1f_u3_1_2_013": 3, "f1_71_05_03_m1_f1f_u3_1_2_014": 3, "f1_71_05_03_m1_f1f_u3_1_2_015": 3, "f1_71_05_03_m1_f1f_u3_1_2_016": 3, "f1_71_05_03_m1_f1f_u3_1_2_019": 3, "f1_71_05_03_m1_f1f_u3_1_3_015": 3, "f1_71_05_03_m1_f1f_u3_1_3_016": 3, "f1_71_05_03_m1_f1f_u3_1_3_017": 4, "f1_71_05_03_m1_f1f_u3_1_3_020": 4, "f1_71_05_03_m1_f1g_u3_1_1_010": 2, "f1_71_05_03_m1_f1g_u3_1_1_011": 3, "f1_71_05_03_m1_f1g_u3_1_1_014": 3, "f1_71_05_03_m1_f1g_u3_1_1_016": 3, "f1_71_05_03_m1_f1g_u3_1_1_018": 3, "f1_71_05_03_m1_f1g_u3_1_1_020": 4, "f1_71_05_03_m1_f1g_u3_1_2_007": 3, "f1_71_05_03_m1_f1g_u3_1_2_008": 3, "f1_71_05_03_m1_f1g_u3_1_2_010": 4, "f1_71_05_03_m1_f1g_u3_1_2_011": 3, "f1_71_05_03_m1_f1g_u3_1_2_012": 4, "f1_71_05_03_m1_f1g_u3_1_2_013": 4, "f1_71_05_03_m1_f1g_u3_1_2_018": 3, "f1_71_05_03_m1_f1g_u3_1_2_019": 3, "f1_71_05_03_m1_f1g_u3_1_3_014": 3, "f1_71_05_03_m1_f1g_u3_1_3_015": 3, "f1_71_05_03_m1_f1g_u3_1_3_016": 3, "f1_71_05_03_m1_f1g_u3_1_3_018": 3, "f1_71_05_03_m1_f1h_u3_1_1_015": 3, "f1_71_05_03_m1_f1h_u3_1_1_016": 3, "f1_71_05_03_m1_f1h_u3_1_1_018": 3, "f1_71_05_03_m1_f1h_u3_1_1_019": 2, "f1_71_05_03_m1_f1h_u3_1_2_015": 3, "f1_71_05_03_m1_f1h_u3_1_2_016": 4, "f1_71_05_03_m1_f1h_u3_1_2_017": 3, "f1_71_05_03_m1_f1h_u3_1_2_018": 4, "f1_71_05_03_m1_f1h_u3_1_3_015": 2, "f1_71_05_03_m1_f1h_u3_1_3_016": 3, "f1_71_05_03_m1_f1h_u3_1_3_018": 4, "f1_71_05_03_m1_f1i_u4_1_1_011": 3, "f1_71_05_03_m1_f1i_u4_1_2_013": 3, "f1_71_05_03_m1_f1i_u4_1_2_017": 3, "f1_71_05_03_m1_f1i_u4_1_2_018": 3, "f1_71_05_03_m1_f1i_u4_1_3_013": 3, "f1_71_05_03_m1_f1i_u4_1_3_014": 4, "f1_71_05_03_m1_f1j_u3_1_1_010": 3, "f1_71_05_03_m1_f1j_u3_1_1_011": 3, "f1_71_05_03_m1_f1j_u3_1_1_012": 4, "f1_71_05_03_m1_f1j_u3_1_1_013": 4, "f1_71_05_03_m1_f1j_u3_1_1_015": 3, "f1_71_05_03_m1_f1j_u3_1_1_018": 3, "f1_71_05_03_m1_f1j_u3_1_1_019": 3, "f1_71_05_03_m1_f1j_u3_1_1_020": 4, "f1_71_05_03_m1_f1j_u3_1_2_010": 3, "f1_71_05_03_m1_f1j_u3_1_2_011": 3, "f1_71_05_03_m1_f1j_u3_1_2_012": 3, "f1_71_05_03_m1_f1j_u3_1_2_013": 3, "f1_71_05_03_m1_f1j_u3_1_2_014": 4, "f1_71_05_03_m1_f1j_u3_1_2_016": 3, "f1_71_05_03_m1_f1j_u3_1_2_018": 4, "f1_71_05_03_m1_f1j_u3_1_2_020": 3, "f1_71_05_03_m1_f1j_u3_1_3_011": 3, "f1_71_05_03_m1_f1j_u3_1_3_012": 3, "f1_71_05_03_m1_f1j_u3_1_3_013": 4, "f1_71_05_03_m1_f1j_u3_1_3_014": 3, "f1_71_05_03_m1_f1j_u3_1_3_016": 2, "f1_71_05_03_m1_f1j_u3_1_3_017": 4, "f1_71_05_03_m1_f1j_u3_1_3_019": 4, "f1_71_05_03_m1_f1j_u3_1_3_020": 3};
const __F1_NAMES={"f1_71_05_03_m1_f11a_u3_1_1_016": "추가 변형 f1_71_05_03_m1_f11a_u3_1_1_016", "f1_71_05_03_m1_f11a_u3_1_1_018": "추가 변형 f1_71_05_03_m1_f11a_u3_1_1_018", "f1_71_05_03_m1_f11a_u3_1_1_020": "추가 변형 f1_71_05_03_m1_f11a_u3_1_1_020", "f1_71_05_03_m1_f11a_u3_1_2_016": "추가 변형 f1_71_05_03_m1_f11a_u3_1_2_016", "f1_71_05_03_m1_f11a_u3_1_3_016": "추가 변형 f1_71_05_03_m1_f11a_u3_1_3_016", "f1_71_05_03_m1_f1b_u3_1_1_007": "추가 변형 f1_71_05_03_m1_f1b_u3_1_1_007", "f1_71_05_03_m1_f1b_u3_1_1_009": "추가 변형 f1_71_05_03_m1_f1b_u3_1_1_009", "f1_71_05_03_m1_f1b_u3_1_1_010": "추가 변형 f1_71_05_03_m1_f1b_u3_1_1_010", "f1_71_05_03_m1_f1b_u3_1_1_011": "추가 변형 f1_71_05_03_m1_f1b_u3_1_1_011", "f1_71_05_03_m1_f1b_u3_1_1_013": "추가 변형 f1_71_05_03_m1_f1b_u3_1_1_013", "f1_71_05_03_m1_f1b_u3_1_1_014": "추가 변형 f1_71_05_03_m1_f1b_u3_1_1_014", "f1_71_05_03_m1_f1b_u3_1_1_015": "추가 변형 f1_71_05_03_m1_f1b_u3_1_1_015", "f1_71_05_03_m1_f1b_u3_1_1_016": "추가 변형 f1_71_05_03_m1_f1b_u3_1_1_016", "f1_71_05_03_m1_f1b_u3_1_1_017": "추가 변형 f1_71_05_03_m1_f1b_u3_1_1_017", "f1_71_05_03_m1_f1b_u3_1_1_018": "추가 변형 f1_71_05_03_m1_f1b_u3_1_1_018", "f1_71_05_03_m1_f1b_u3_1_1_020": "추가 변형 f1_71_05_03_m1_f1b_u3_1_1_020", "f1_71_05_03_m1_f1b_u3_1_2_007": "추가 변형 f1_71_05_03_m1_f1b_u3_1_2_007", "f1_71_05_03_m1_f1b_u3_1_2_010": "추가 변형 f1_71_05_03_m1_f1b_u3_1_2_010", "f1_71_05_03_m1_f1b_u3_1_2_011": "추가 변형 f1_71_05_03_m1_f1b_u3_1_2_011", "f1_71_05_03_m1_f1b_u3_1_2_013": "추가 변형 f1_71_05_03_m1_f1b_u3_1_2_013", "f1_71_05_03_m1_f1b_u3_1_3_008": "추가 변형 f1_71_05_03_m1_f1b_u3_1_3_008", "f1_71_05_03_m1_f1b_u3_1_3_010": "추가 변형 f1_71_05_03_m1_f1b_u3_1_3_010", "f1_71_05_03_m1_f1b_u3_1_3_011": "추가 변형 f1_71_05_03_m1_f1b_u3_1_3_011", "f1_71_05_03_m1_f1b_u3_1_3_013": "추가 변형 f1_71_05_03_m1_f1b_u3_1_3_013", "f1_71_05_03_m1_f1b_u3_1_3_016": "추가 변형 f1_71_05_03_m1_f1b_u3_1_3_016", "f1_71_05_03_m1_f1b_u3_1_3_018": "추가 변형 f1_71_05_03_m1_f1b_u3_1_3_018", "f1_71_05_03_m1_f1b_u3_1_3_019": "추가 변형 f1_71_05_03_m1_f1b_u3_1_3_019", "f1_71_05_03_m1_f1c_u4_1_1_011": "추가 변형 f1_71_05_03_m1_f1c_u4_1_1_011", "f1_71_05_03_m1_f1c_u4_1_1_012": "추가 변형 f1_71_05_03_m1_f1c_u4_1_1_012", "f1_71_05_03_m1_f1c_u4_1_1_016": "추가 변형 f1_71_05_03_m1_f1c_u4_1_1_016", "f1_71_05_03_m1_f1c_u4_1_2_015": "추가 변형 f1_71_05_03_m1_f1c_u4_1_2_015", "f1_71_05_03_m1_f1c_u4_1_3_009": "추가 변형 f1_71_05_03_m1_f1c_u4_1_3_009", "f1_71_05_03_m1_f1c_u4_1_3_010": "추가 변형 f1_71_05_03_m1_f1c_u4_1_3_010", "f1_71_05_03_m1_f1c_u4_1_3_012": "추가 변형 f1_71_05_03_m1_f1c_u4_1_3_012", "f1_71_05_03_m1_f1c_u4_1_3_020": "추가 변형 f1_71_05_03_m1_f1c_u4_1_3_020", "f1_71_05_03_m1_f1d_u3_1_1_009": "추가 변형 f1_71_05_03_m1_f1d_u3_1_1_009", "f1_71_05_03_m1_f1d_u3_1_1_010": "추가 변형 f1_71_05_03_m1_f1d_u3_1_1_010", "f1_71_05_03_m1_f1d_u3_1_1_013": "추가 변형 f1_71_05_03_m1_f1d_u3_1_1_013", "f1_71_05_03_m1_f1d_u3_1_1_015": "추가 변형 f1_71_05_03_m1_f1d_u3_1_1_015", "f1_71_05_03_m1_f1d_u3_1_2_009": "추가 변형 f1_71_05_03_m1_f1d_u3_1_2_009", "f1_71_05_03_m1_f1d_u3_1_2_018": "추가 변형 f1_71_05_03_m1_f1d_u3_1_2_018", "f1_71_05_03_m1_f1d_u3_1_3_010": "추가 변형 f1_71_05_03_m1_f1d_u3_1_3_010", "f1_71_05_03_m1_f1d_u3_1_3_015": "추가 변형 f1_71_05_03_m1_f1d_u3_1_3_015", "f1_71_05_03_m1_f1e_u3_1_1_010": "추가 변형 f1_71_05_03_m1_f1e_u3_1_1_010", "f1_71_05_03_m1_f1e_u3_1_1_011": "추가 변형 f1_71_05_03_m1_f1e_u3_1_1_011", "f1_71_05_03_m1_f1e_u3_1_1_012": "추가 변형 f1_71_05_03_m1_f1e_u3_1_1_012", "f1_71_05_03_m1_f1e_u3_1_1_013": "추가 변형 f1_71_05_03_m1_f1e_u3_1_1_013", "f1_71_05_03_m1_f1e_u3_1_1_014": "추가 변형 f1_71_05_03_m1_f1e_u3_1_1_014", "f1_71_05_03_m1_f1e_u3_1_1_015": "추가 변형 f1_71_05_03_m1_f1e_u3_1_1_015", "f1_71_05_03_m1_f1e_u3_1_1_016": "추가 변형 f1_71_05_03_m1_f1e_u3_1_1_016", "f1_71_05_03_m1_f1e_u3_1_1_017": "추가 변형 f1_71_05_03_m1_f1e_u3_1_1_017", "f1_71_05_03_m1_f1e_u3_1_1_018": "추가 변형 f1_71_05_03_m1_f1e_u3_1_1_018", "f1_71_05_03_m1_f1e_u3_1_1_019": "추가 변형 f1_71_05_03_m1_f1e_u3_1_1_019", "f1_71_05_03_m1_f1e_u3_1_1_020": "추가 변형 f1_71_05_03_m1_f1e_u3_1_1_020", "f1_71_05_03_m1_f1e_u3_1_2_007": "추가 변형 f1_71_05_03_m1_f1e_u3_1_2_007", "f1_71_05_03_m1_f1e_u3_1_2_008": "추가 변형 f1_71_05_03_m1_f1e_u3_1_2_008", "f1_71_05_03_m1_f1e_u3_1_2_009": "추가 변형 f1_71_05_03_m1_f1e_u3_1_2_009", "f1_71_05_03_m1_f1e_u3_1_2_010": "추가 변형 f1_71_05_03_m1_f1e_u3_1_2_010", "f1_71_05_03_m1_f1e_u3_1_2_011": "추가 변형 f1_71_05_03_m1_f1e_u3_1_2_011", "f1_71_05_03_m1_f1e_u3_1_2_014": "추가 변형 f1_71_05_03_m1_f1e_u3_1_2_014", "f1_71_05_03_m1_f1e_u3_1_2_015": "추가 변형 f1_71_05_03_m1_f1e_u3_1_2_015", "f1_71_05_03_m1_f1e_u3_1_2_016": "추가 변형 f1_71_05_03_m1_f1e_u3_1_2_016", "f1_71_05_03_m1_f1e_u3_1_3_010": "추가 변형 f1_71_05_03_m1_f1e_u3_1_3_010", "f1_71_05_03_m1_f1e_u3_1_3_011": "추가 변형 f1_71_05_03_m1_f1e_u3_1_3_011", "f1_71_05_03_m1_f1e_u3_1_3_012": "추가 변형 f1_71_05_03_m1_f1e_u3_1_3_012", "f1_71_05_03_m1_f1e_u3_1_3_013": "추가 변형 f1_71_05_03_m1_f1e_u3_1_3_013", "f1_71_05_03_m1_f1e_u3_1_3_014": "추가 변형 f1_71_05_03_m1_f1e_u3_1_3_014", "f1_71_05_03_m1_f1e_u3_1_3_016": "추가 변형 f1_71_05_03_m1_f1e_u3_1_3_016", "f1_71_05_03_m1_f1e_u3_1_3_017": "추가 변형 f1_71_05_03_m1_f1e_u3_1_3_017", "f1_71_05_03_m1_f1e_u3_1_3_018": "추가 변형 f1_71_05_03_m1_f1e_u3_1_3_018", "f1_71_05_03_m1_f1f_u3_1_1_009": "추가 변형 f1_71_05_03_m1_f1f_u3_1_1_009", "f1_71_05_03_m1_f1f_u3_1_1_011": "추가 변형 f1_71_05_03_m1_f1f_u3_1_1_011", "f1_71_05_03_m1_f1f_u3_1_2_011": "추가 변형 f1_71_05_03_m1_f1f_u3_1_2_011", "f1_71_05_03_m1_f1f_u3_1_2_013": "추가 변형 f1_71_05_03_m1_f1f_u3_1_2_013", "f1_71_05_03_m1_f1f_u3_1_2_014": "추가 변형 f1_71_05_03_m1_f1f_u3_1_2_014", "f1_71_05_03_m1_f1f_u3_1_2_015": "추가 변형 f1_71_05_03_m1_f1f_u3_1_2_015", "f1_71_05_03_m1_f1f_u3_1_2_016": "추가 변형 f1_71_05_03_m1_f1f_u3_1_2_016", "f1_71_05_03_m1_f1f_u3_1_2_019": "추가 변형 f1_71_05_03_m1_f1f_u3_1_2_019", "f1_71_05_03_m1_f1f_u3_1_3_015": "추가 변형 f1_71_05_03_m1_f1f_u3_1_3_015", "f1_71_05_03_m1_f1f_u3_1_3_016": "추가 변형 f1_71_05_03_m1_f1f_u3_1_3_016", "f1_71_05_03_m1_f1f_u3_1_3_017": "추가 변형 f1_71_05_03_m1_f1f_u3_1_3_017", "f1_71_05_03_m1_f1f_u3_1_3_020": "추가 변형 f1_71_05_03_m1_f1f_u3_1_3_020", "f1_71_05_03_m1_f1g_u3_1_1_010": "추가 변형 f1_71_05_03_m1_f1g_u3_1_1_010", "f1_71_05_03_m1_f1g_u3_1_1_011": "추가 변형 f1_71_05_03_m1_f1g_u3_1_1_011", "f1_71_05_03_m1_f1g_u3_1_1_014": "추가 변형 f1_71_05_03_m1_f1g_u3_1_1_014", "f1_71_05_03_m1_f1g_u3_1_1_016": "추가 변형 f1_71_05_03_m1_f1g_u3_1_1_016", "f1_71_05_03_m1_f1g_u3_1_1_018": "추가 변형 f1_71_05_03_m1_f1g_u3_1_1_018", "f1_71_05_03_m1_f1g_u3_1_1_020": "추가 변형 f1_71_05_03_m1_f1g_u3_1_1_020", "f1_71_05_03_m1_f1g_u3_1_2_007": "추가 변형 f1_71_05_03_m1_f1g_u3_1_2_007", "f1_71_05_03_m1_f1g_u3_1_2_008": "추가 변형 f1_71_05_03_m1_f1g_u3_1_2_008", "f1_71_05_03_m1_f1g_u3_1_2_010": "추가 변형 f1_71_05_03_m1_f1g_u3_1_2_010", "f1_71_05_03_m1_f1g_u3_1_2_011": "추가 변형 f1_71_05_03_m1_f1g_u3_1_2_011", "f1_71_05_03_m1_f1g_u3_1_2_012": "추가 변형 f1_71_05_03_m1_f1g_u3_1_2_012", "f1_71_05_03_m1_f1g_u3_1_2_013": "추가 변형 f1_71_05_03_m1_f1g_u3_1_2_013", "f1_71_05_03_m1_f1g_u3_1_2_018": "추가 변형 f1_71_05_03_m1_f1g_u3_1_2_018", "f1_71_05_03_m1_f1g_u3_1_2_019": "추가 변형 f1_71_05_03_m1_f1g_u3_1_2_019", "f1_71_05_03_m1_f1g_u3_1_3_014": "추가 변형 f1_71_05_03_m1_f1g_u3_1_3_014", "f1_71_05_03_m1_f1g_u3_1_3_015": "추가 변형 f1_71_05_03_m1_f1g_u3_1_3_015", "f1_71_05_03_m1_f1g_u3_1_3_016": "추가 변형 f1_71_05_03_m1_f1g_u3_1_3_016", "f1_71_05_03_m1_f1g_u3_1_3_018": "추가 변형 f1_71_05_03_m1_f1g_u3_1_3_018", "f1_71_05_03_m1_f1h_u3_1_1_015": "추가 변형 f1_71_05_03_m1_f1h_u3_1_1_015", "f1_71_05_03_m1_f1h_u3_1_1_016": "추가 변형 f1_71_05_03_m1_f1h_u3_1_1_016", "f1_71_05_03_m1_f1h_u3_1_1_018": "추가 변형 f1_71_05_03_m1_f1h_u3_1_1_018", "f1_71_05_03_m1_f1h_u3_1_1_019": "추가 변형 f1_71_05_03_m1_f1h_u3_1_1_019", "f1_71_05_03_m1_f1h_u3_1_2_015": "추가 변형 f1_71_05_03_m1_f1h_u3_1_2_015", "f1_71_05_03_m1_f1h_u3_1_2_016": "추가 변형 f1_71_05_03_m1_f1h_u3_1_2_016", "f1_71_05_03_m1_f1h_u3_1_2_017": "추가 변형 f1_71_05_03_m1_f1h_u3_1_2_017", "f1_71_05_03_m1_f1h_u3_1_2_018": "추가 변형 f1_71_05_03_m1_f1h_u3_1_2_018", "f1_71_05_03_m1_f1h_u3_1_3_015": "추가 변형 f1_71_05_03_m1_f1h_u3_1_3_015", "f1_71_05_03_m1_f1h_u3_1_3_016": "추가 변형 f1_71_05_03_m1_f1h_u3_1_3_016", "f1_71_05_03_m1_f1h_u3_1_3_018": "추가 변형 f1_71_05_03_m1_f1h_u3_1_3_018", "f1_71_05_03_m1_f1i_u4_1_1_011": "추가 변형 f1_71_05_03_m1_f1i_u4_1_1_011", "f1_71_05_03_m1_f1i_u4_1_2_013": "추가 변형 f1_71_05_03_m1_f1i_u4_1_2_013", "f1_71_05_03_m1_f1i_u4_1_2_017": "추가 변형 f1_71_05_03_m1_f1i_u4_1_2_017", "f1_71_05_03_m1_f1i_u4_1_2_018": "추가 변형 f1_71_05_03_m1_f1i_u4_1_2_018", "f1_71_05_03_m1_f1i_u4_1_3_013": "추가 변형 f1_71_05_03_m1_f1i_u4_1_3_013", "f1_71_05_03_m1_f1i_u4_1_3_014": "추가 변형 f1_71_05_03_m1_f1i_u4_1_3_014", "f1_71_05_03_m1_f1j_u3_1_1_010": "추가 변형 f1_71_05_03_m1_f1j_u3_1_1_010", "f1_71_05_03_m1_f1j_u3_1_1_011": "추가 변형 f1_71_05_03_m1_f1j_u3_1_1_011", "f1_71_05_03_m1_f1j_u3_1_1_012": "추가 변형 f1_71_05_03_m1_f1j_u3_1_1_012", "f1_71_05_03_m1_f1j_u3_1_1_013": "추가 변형 f1_71_05_03_m1_f1j_u3_1_1_013", "f1_71_05_03_m1_f1j_u3_1_1_015": "추가 변형 f1_71_05_03_m1_f1j_u3_1_1_015", "f1_71_05_03_m1_f1j_u3_1_1_018": "추가 변형 f1_71_05_03_m1_f1j_u3_1_1_018", "f1_71_05_03_m1_f1j_u3_1_1_019": "추가 변형 f1_71_05_03_m1_f1j_u3_1_1_019", "f1_71_05_03_m1_f1j_u3_1_1_020": "추가 변형 f1_71_05_03_m1_f1j_u3_1_1_020", "f1_71_05_03_m1_f1j_u3_1_2_010": "추가 변형 f1_71_05_03_m1_f1j_u3_1_2_010", "f1_71_05_03_m1_f1j_u3_1_2_011": "추가 변형 f1_71_05_03_m1_f1j_u3_1_2_011", "f1_71_05_03_m1_f1j_u3_1_2_012": "추가 변형 f1_71_05_03_m1_f1j_u3_1_2_012", "f1_71_05_03_m1_f1j_u3_1_2_013": "추가 변형 f1_71_05_03_m1_f1j_u3_1_2_013", "f1_71_05_03_m1_f1j_u3_1_2_014": "추가 변형 f1_71_05_03_m1_f1j_u3_1_2_014", "f1_71_05_03_m1_f1j_u3_1_2_016": "추가 변형 f1_71_05_03_m1_f1j_u3_1_2_016", "f1_71_05_03_m1_f1j_u3_1_2_018": "추가 변형 f1_71_05_03_m1_f1j_u3_1_2_018", "f1_71_05_03_m1_f1j_u3_1_2_020": "추가 변형 f1_71_05_03_m1_f1j_u3_1_2_020", "f1_71_05_03_m1_f1j_u3_1_3_011": "추가 변형 f1_71_05_03_m1_f1j_u3_1_3_011", "f1_71_05_03_m1_f1j_u3_1_3_012": "추가 변형 f1_71_05_03_m1_f1j_u3_1_3_012", "f1_71_05_03_m1_f1j_u3_1_3_013": "추가 변형 f1_71_05_03_m1_f1j_u3_1_3_013", "f1_71_05_03_m1_f1j_u3_1_3_014": "추가 변형 f1_71_05_03_m1_f1j_u3_1_3_014", "f1_71_05_03_m1_f1j_u3_1_3_016": "추가 변형 f1_71_05_03_m1_f1j_u3_1_3_016", "f1_71_05_03_m1_f1j_u3_1_3_017": "추가 변형 f1_71_05_03_m1_f1j_u3_1_3_017", "f1_71_05_03_m1_f1j_u3_1_3_019": "추가 변형 f1_71_05_03_m1_f1j_u3_1_3_019", "f1_71_05_03_m1_f1j_u3_1_3_020": "추가 변형 f1_71_05_03_m1_f1j_u3_1_3_020"};
const __F1_IDS=["f1_71_05_03_m1_f11a_u3_1_1_016", "f1_71_05_03_m1_f11a_u3_1_1_018", "f1_71_05_03_m1_f11a_u3_1_1_020", "f1_71_05_03_m1_f11a_u3_1_2_016", "f1_71_05_03_m1_f11a_u3_1_3_016", "f1_71_05_03_m1_f1b_u3_1_1_007", "f1_71_05_03_m1_f1b_u3_1_1_009", "f1_71_05_03_m1_f1b_u3_1_1_010", "f1_71_05_03_m1_f1b_u3_1_1_011", "f1_71_05_03_m1_f1b_u3_1_1_013", "f1_71_05_03_m1_f1b_u3_1_1_014", "f1_71_05_03_m1_f1b_u3_1_1_015", "f1_71_05_03_m1_f1b_u3_1_1_016", "f1_71_05_03_m1_f1b_u3_1_1_017", "f1_71_05_03_m1_f1b_u3_1_1_018", "f1_71_05_03_m1_f1b_u3_1_1_020", "f1_71_05_03_m1_f1b_u3_1_2_007", "f1_71_05_03_m1_f1b_u3_1_2_010", "f1_71_05_03_m1_f1b_u3_1_2_011", "f1_71_05_03_m1_f1b_u3_1_2_013", "f1_71_05_03_m1_f1b_u3_1_3_008", "f1_71_05_03_m1_f1b_u3_1_3_010", "f1_71_05_03_m1_f1b_u3_1_3_011", "f1_71_05_03_m1_f1b_u3_1_3_013", "f1_71_05_03_m1_f1b_u3_1_3_016", "f1_71_05_03_m1_f1b_u3_1_3_018", "f1_71_05_03_m1_f1b_u3_1_3_019", "f1_71_05_03_m1_f1c_u4_1_1_011", "f1_71_05_03_m1_f1c_u4_1_1_012", "f1_71_05_03_m1_f1c_u4_1_1_016", "f1_71_05_03_m1_f1c_u4_1_2_015", "f1_71_05_03_m1_f1c_u4_1_3_009", "f1_71_05_03_m1_f1c_u4_1_3_010", "f1_71_05_03_m1_f1c_u4_1_3_012", "f1_71_05_03_m1_f1c_u4_1_3_020", "f1_71_05_03_m1_f1d_u3_1_1_009", "f1_71_05_03_m1_f1d_u3_1_1_010", "f1_71_05_03_m1_f1d_u3_1_1_013", "f1_71_05_03_m1_f1d_u3_1_1_015", "f1_71_05_03_m1_f1d_u3_1_2_009", "f1_71_05_03_m1_f1d_u3_1_2_018", "f1_71_05_03_m1_f1d_u3_1_3_010", "f1_71_05_03_m1_f1d_u3_1_3_015", "f1_71_05_03_m1_f1e_u3_1_1_010", "f1_71_05_03_m1_f1e_u3_1_1_011", "f1_71_05_03_m1_f1e_u3_1_1_012", "f1_71_05_03_m1_f1e_u3_1_1_013", "f1_71_05_03_m1_f1e_u3_1_1_014", "f1_71_05_03_m1_f1e_u3_1_1_015", "f1_71_05_03_m1_f1e_u3_1_1_016", "f1_71_05_03_m1_f1e_u3_1_1_017", "f1_71_05_03_m1_f1e_u3_1_1_018", "f1_71_05_03_m1_f1e_u3_1_1_019", "f1_71_05_03_m1_f1e_u3_1_1_020", "f1_71_05_03_m1_f1e_u3_1_2_007", "f1_71_05_03_m1_f1e_u3_1_2_008", "f1_71_05_03_m1_f1e_u3_1_2_009", "f1_71_05_03_m1_f1e_u3_1_2_010", "f1_71_05_03_m1_f1e_u3_1_2_011", "f1_71_05_03_m1_f1e_u3_1_2_014", "f1_71_05_03_m1_f1e_u3_1_2_015", "f1_71_05_03_m1_f1e_u3_1_2_016", "f1_71_05_03_m1_f1e_u3_1_3_010", "f1_71_05_03_m1_f1e_u3_1_3_011", "f1_71_05_03_m1_f1e_u3_1_3_012", "f1_71_05_03_m1_f1e_u3_1_3_013", "f1_71_05_03_m1_f1e_u3_1_3_014", "f1_71_05_03_m1_f1e_u3_1_3_016", "f1_71_05_03_m1_f1e_u3_1_3_017", "f1_71_05_03_m1_f1e_u3_1_3_018", "f1_71_05_03_m1_f1f_u3_1_1_009", "f1_71_05_03_m1_f1f_u3_1_1_011", "f1_71_05_03_m1_f1f_u3_1_2_011", "f1_71_05_03_m1_f1f_u3_1_2_013", "f1_71_05_03_m1_f1f_u3_1_2_014", "f1_71_05_03_m1_f1f_u3_1_2_015", "f1_71_05_03_m1_f1f_u3_1_2_016", "f1_71_05_03_m1_f1f_u3_1_2_019", "f1_71_05_03_m1_f1f_u3_1_3_015", "f1_71_05_03_m1_f1f_u3_1_3_016", "f1_71_05_03_m1_f1f_u3_1_3_017", "f1_71_05_03_m1_f1f_u3_1_3_020", "f1_71_05_03_m1_f1g_u3_1_1_010", "f1_71_05_03_m1_f1g_u3_1_1_011", "f1_71_05_03_m1_f1g_u3_1_1_014", "f1_71_05_03_m1_f1g_u3_1_1_016", "f1_71_05_03_m1_f1g_u3_1_1_018", "f1_71_05_03_m1_f1g_u3_1_1_020", "f1_71_05_03_m1_f1g_u3_1_2_007", "f1_71_05_03_m1_f1g_u3_1_2_008", "f1_71_05_03_m1_f1g_u3_1_2_010", "f1_71_05_03_m1_f1g_u3_1_2_011", "f1_71_05_03_m1_f1g_u3_1_2_012", "f1_71_05_03_m1_f1g_u3_1_2_013", "f1_71_05_03_m1_f1g_u3_1_2_018", "f1_71_05_03_m1_f1g_u3_1_2_019", "f1_71_05_03_m1_f1g_u3_1_3_014", "f1_71_05_03_m1_f1g_u3_1_3_015", "f1_71_05_03_m1_f1g_u3_1_3_016", "f1_71_05_03_m1_f1g_u3_1_3_018", "f1_71_05_03_m1_f1h_u3_1_1_015", "f1_71_05_03_m1_f1h_u3_1_1_016", "f1_71_05_03_m1_f1h_u3_1_1_018", "f1_71_05_03_m1_f1h_u3_1_1_019", "f1_71_05_03_m1_f1h_u3_1_2_015", "f1_71_05_03_m1_f1h_u3_1_2_016", "f1_71_05_03_m1_f1h_u3_1_2_017", "f1_71_05_03_m1_f1h_u3_1_2_018", "f1_71_05_03_m1_f1h_u3_1_3_015", "f1_71_05_03_m1_f1h_u3_1_3_016", "f1_71_05_03_m1_f1h_u3_1_3_018", "f1_71_05_03_m1_f1i_u4_1_1_011", "f1_71_05_03_m1_f1i_u4_1_2_013", "f1_71_05_03_m1_f1i_u4_1_2_017", "f1_71_05_03_m1_f1i_u4_1_2_018", "f1_71_05_03_m1_f1i_u4_1_3_013", "f1_71_05_03_m1_f1i_u4_1_3_014", "f1_71_05_03_m1_f1j_u3_1_1_010", "f1_71_05_03_m1_f1j_u3_1_1_011", "f1_71_05_03_m1_f1j_u3_1_1_012", "f1_71_05_03_m1_f1j_u3_1_1_013", "f1_71_05_03_m1_f1j_u3_1_1_015", "f1_71_05_03_m1_f1j_u3_1_1_018", "f1_71_05_03_m1_f1j_u3_1_1_019", "f1_71_05_03_m1_f1j_u3_1_1_020", "f1_71_05_03_m1_f1j_u3_1_2_010", "f1_71_05_03_m1_f1j_u3_1_2_011", "f1_71_05_03_m1_f1j_u3_1_2_012", "f1_71_05_03_m1_f1j_u3_1_2_013", "f1_71_05_03_m1_f1j_u3_1_2_014", "f1_71_05_03_m1_f1j_u3_1_2_016", "f1_71_05_03_m1_f1j_u3_1_2_018", "f1_71_05_03_m1_f1j_u3_1_2_020", "f1_71_05_03_m1_f1j_u3_1_3_011", "f1_71_05_03_m1_f1j_u3_1_3_012", "f1_71_05_03_m1_f1j_u3_1_3_013", "f1_71_05_03_m1_f1j_u3_1_3_014", "f1_71_05_03_m1_f1j_u3_1_3_016", "f1_71_05_03_m1_f1j_u3_1_3_017", "f1_71_05_03_m1_f1j_u3_1_3_019", "f1_71_05_03_m1_f1j_u3_1_3_020"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m1_prop",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();

})(R,H);
})(REGISTER,H);

/* TASK_F9_ATTACH_BEGIN */
(()=>{const P="middle_code_48f5809dccc384122393",A=window.TASK_CODE_PARTS&&window.TASK_CODE_PARTS[P];if(!A)throw Error('middle shared code not loaded: '+P);try{new Function('REGISTER',A.join(''))(REGISTER);}finally{delete window.TASK_CODE_PARTS[P];}})();
/* TASK_F9_ATTACH_END */

// ==BLOCK B-start==
// dynamic class adapter
(function(REGISTER){
  const __source=(window.__FB_HELPERS||Object.create(null))["9af3ed1fbf4dbf391b367c04db33eb08f28b29772d315f7a0ca1a8459426ea80"];if(typeof __source!=="string")throw Error("shared helper missing");
  const __entries = {"fb_1752":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = -pick([2, 3, 4, 5]);\n      const items = shuffle([\n        { txt: `ㄱ`, ok: false },\n        { txt: `ㄱ, ㄴ`, ok: false },\n        { txt: `ㄱ, ㄷ`, ok: true },\n        { txt: `ㄴ, ㄷ`, ok: false },\n        { txt: `ㄱ, ㄴ, ㄷ`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `정비례 관계 $y=${a}x$에 대하여 옳은 설명을 모두 고르시오. ㄱ. 원점을 지난다. ㄴ. 한 쌍의 매끄러운 곡선이다. ㄷ. 제$2$사분면과 제$4$사분면을 지난다.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$y=${a}x$는 원점을 지나는 직선이고 $${a}<0$이므로 제$2$사분면과 제$4$사분면을 지난다. 따라서 옳은 것은 ㄱ, ㄷ이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1753":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([6, 8, 12]);\n      const items = shuffle([\n        { txt: `두 갈래 곡선이다.`, ok: false },\n        { txt: `점 $(${k/2}, -2)$를 지난다.`, ok: false },\n        { txt: `원점을 지난다.`, ok: true },\n        { txt: `제$2$사분면과 제$4$사분면을 지난다.`, ok: false },\n        { txt: `$x>0$일 때 $x$가 증가하면 $y$도 증가한다.`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `반비례 관계 $y=-\\\\dfrac{${k}}{x}$의 그래프에 대한 설명으로 옳지 않은 것을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `반비례 관계의 그래프는 원점을 지나지 않으므로 옳지 않은 것은 ${CIRCLED[ansIdx]}이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1754":"return (function() {\n                         \nconst _p_res = (function() {\nconst x1 = pick([2, 3]), y1 = pick([2, 3, 4]);\n      const a = x1 * y1;\n      const x2 = pick([2, 3]);\n      const b = a * x2;\n      return {\n        stem: `반비례 관계 $y=\\\\dfrac{a}{x}$의 그래프가 점 $(${x1}, ${y1})$을 지나고, 정비례 관계 $y=ax$의 그래프가 점 $(${x2}, b)$를 지난다. $a+b$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a + b),\n        solution: `$a=${x1}\\\\times ${y1}=${a}$이고 $b=${a}\\\\times ${x2}=${b}$이므로 $a+b=${a + b}$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1755":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = 12;\n      const items = shuffle([\n        { txt: `ㄱ`, ok: false },\n        { txt: `ㄴ`, ok: false },\n        { txt: `ㄱ, ㄴ`, ok: true },\n        { txt: `ㄴ, ㄷ`, ok: false },\n        { txt: `ㄱ, ㄴ, ㄷ`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `반비례 관계 $y=\\\\dfrac{${k}}{x}$의 그래프에 대한 설명으로 옳은 것을 바르게 묶은 것을 고르시오. ㄱ. 점 $(3, 4)$를 지난다. ㄴ. 두 갈래의 매끄러운 곡선이다. ㄷ. 제$2$사분면과 제$4$사분면을 지난다.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$y=\\\\dfrac{12}{x}$는 제$1, 3$사분면을 지나므로 ㄷ은 거짓이고 ㄱ, ㄴ이 옳다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1756":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([8, 12, 16]);\n      const items = shuffle([\n        { txt: `ㄱ`, ok: false },\n        { txt: `ㄱ, ㄴ`, ok: false },\n        { txt: `ㄱ, ㄷ`, ok: false },\n        { txt: `ㄴ, ㄷ`, ok: false },\n        { txt: `ㄱ, ㄴ, ㄷ`, ok: true }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `반비례 관계 $y=-\\\\dfrac{${k}}{x}$의 그래프에 대한 설명 중 옳은 것을 모두 묶은 보기를 고르시오. ㄱ. 점 $(-4, ${k/4})$를 지난다. ㄴ. 두 갈래의 매끄러운 곡선으로 이루어진다. ㄷ. 제$2$사분면과 제$4$사분면을 지난다.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `ㄱ, ㄴ, ㄷ 모두 옳은 설명이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1757":"return (function() {\n                         \nconst _p_res = (function() {\nconst t1 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '3', '6', '9', '12']]);\n      const t2 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '2', '5', '8', '11']]);\n      const t3 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '-2', '-4', '-6', '-8']]);\n      const t4 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '12', '6', '4', '3']]);\n      const t5 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '1', '4', '9', '16']]);\n      const fig = `<div style=\"display:grid;grid-template-columns:1fr 1fr;gap:6px;\"><div>① ${t1}</div><div>② ${t2}</div><div>③ ${t3}</div><div>④ ${t4}</div><div>⑤ ${t5}</div></div>`;\n      return {\n        stem: `다음 그림에서 다섯 표 가운데 $x$와 $y$가 정비례하는 표는 몇 개인지 구하시오.`,\n        choices: [],\n        answer: '2',\n        solution: `$y=ax$ 꼴인 ①($y=3x$)과 ③($y=-2x$)의 $2$개이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1758":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = -pick([2, 3]);\n      const panels = [\n        { ok: true, range: 5, items: [{ type: 'line', a }, { type: 'point', x: 1, y: a, label: `(1,${a})` }] },\n        { ok: false, range: 5, items: [{ type: 'line', a: -a }, { type: 'point', x: 1, y: -a, label: `(1,${-a})` }] },\n        { ok: false, range: 5, items: [{ type: 'line', a: 1/a }] },\n        { ok: false, range: 5, items: [{ type: 'line', a: -1/a }] },\n        { ok: false, range: 5, items: [{ type: 'hyper', k: a }] }\n      ];\n      const sh = shuffle(panels);\n      const ansIdx = sh.findIndex(p => p.ok);\n      const fig = figFiveCoordPanels(sh);\n      return {\n        stem: `다음 그림에서 정비례 관계 $y=${a}x$의 그래프를 고르시오.`,\n        choices: ['그래프 ①', '그래프 ②', '그래프 ③', '그래프 ④', '그래프 ⑤'],\n        answer: CIRCLED[ansIdx],\n        solution: `원점과 점 $(1, ${a})$를 지나는 직선은 ${CIRCLED[ansIdx]}이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1759":"return (function() {\n                         \nconst _p_res = (function() {\nconst x = pick([3, 4, 5]), a = -pick([2, 3, 4]);\n      const y = a * x;\n      return {\n        stem: `정비례 관계 $y=ax$의 그래프가 점 $(${x}, ${y})$를 지날 때, $a$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a),\n        solution: `$${y}=${x}a$이므로 $a=${a}$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1760":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([3, 4, 5]);\n      const a = 2 * k;\n      const b = -3;\n      const y2 = k * b;\n      return {\n        stem: `정비례 관계 $y=${k}x$의 그래프가 점 $(2, a)$, $(b, ${y2})$를 지날 때, $a-b$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a - b),\n        solution: `$a=${k}\\\\times 2=${a}$, $${y2}=${k}b$에서 $b=${b}$이므로 $a-b=${a}-(${b})=${a - b}$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1761":"return (function() {\n                         \nconst _p_res = (function() {\nconst yQ = pick([16, 20, 24]);\n      const xP = pick([3, 4, 6]);\n      const area = (xP * yQ) / 2;\n      const a = yQ / xP;\n      if (a !== Math.floor(a)) return null;\n      const fig = figCoord(6, [\n        { type: 'line', a: 1.5 },\n        { type: 'poly', pts: [[0, 0], [0, 4], [2.5, 4]] },\n        { type: 'point', x: 2.5, y: 4, label: 'P' },\n        { type: 'point', x: 0, y: 4, label: 'Q' }\n      ], { noNumbers: true });\n      return {\n        stem: `다음 그림에서 정비례 관계 $y=ax$의 그래프가 제$1$사분면 위의 점 $P$를 지난다. $P$에서 $y$축에 내린 수선의 발을 $Q$라 하고 $Q$의 $y$좌표가 $${yQ}$라고 하자. 삼각형 $POQ$의 넓이가 $${area}$일 때, $a$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a),\n        solution: `$\\\\dfrac{1}{2}\\\\times ${yQ}\\\\times PQ=${area}$에서 $PQ=${xP}$이므로 $P(${xP}, ${yQ})$이다. 따라서 $a=\\\\dfrac{${yQ}}{${xP}}=${a}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1762":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `한 봉지에 $900$원인 씨앗 $x$봉지의 값 $y$원`, ok: false },\n        { txt: `$x$원인 공책을 사고 $10000$원을 냈을 때의 거스름돈 $y$원`, ok: false },\n        { txt: `가로가 $x\\\\,\\\\mathrm{cm}$, 세로가 $9\\\\,\\\\mathrm{cm}$인 직사각형의 넓이 $y\\\\,\\\\mathrm{cm}^{2}$`, ok: false },\n        { txt: `$360\\\\,\\\\mathrm{L}$의 물을 분당 $x\\\\,\\\\mathrm{L}$씩 빼낼 때 걸리는 시간 $y$분`, ok: true },\n        { txt: `시속 $x\\\\,\\\\mathrm{km}$로 $3$시간 동안 걸은 거리 $y\\\\,\\\\mathrm{km}$`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 중 $x$와 $y$가 반비례하는 상황을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$xy=360$, 즉 $y=\\\\dfrac{360}{x}$이므로 반비례하는 상황은 ${CIRCLED[ansIdx]}이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1763":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = -pick([12, 24]);\n      const a = k / -4, b = k / -3;\n      const fig = figTableHTML(['$x$', '-4', '-2', 'b', '6'], [['$y$', 'a', String(k/-2), '-3', String(k/6)]]);\n      return {\n        stem: `다음 그림에서 표와 같이 $x$와 $y$가 반비례할 때, $a+b$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a + b),\n        solution: `$xy=${k}$이므로 $a=${a}, b=${b}$이고 $a+b=${a + b}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1764":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([4, 6, 8]);\n      const items = shuffle([\n        { txt: `원점을 지난다.`, ok: false },\n        { txt: `그래프는 직선이다.`, ok: false },\n        { txt: `점 $(2, ${k/2})$를 지난다.`, ok: false },\n        { txt: `제$2$사분면과 제$4$사분면을 지난다.`, ok: true },\n        { txt: `각 사분면에서 $x$가 증가하면 $y$는 감소한다.`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `반비례 관계 $y=-\\\\dfrac{${k}}{x}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `-$${k}<0$이므로 그래프는 제$2$사분면과 제$4$사분면을 지난다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1765":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([6, 12]);\n      const x1 = 3, y1 = a / x1;\n      const y2 = -3, k = a / y2;\n      const fig = figCoord(6, [\n        { type: 'hyper', k: a },\n        { type: 'point', x: x1, y: y1, label: `(${x1}, ${y1})`, proj: true },\n        { type: 'point', x: k, y: y2, label: `(k, ${y2})`, proj: true }\n      ]);\n      return {\n        stem: `다음 그림에서 반비례 관계 $y=\\\\dfrac{a}{x}$의 그래프가 두 점 $(${x1}, ${y1})$과 $(k, ${y2})$를 지날 때, $k$의 값을 구하시오.`,\n        choices: [],\n        answer: String(k),\n        solution: `$a=${x1}\\\\times ${y1}=${a}$이므로 $k=\\\\dfrac{${a}}{${y2}}=${k}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1766":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([12, 24]);\n      const x1 = 4, a = k / x1;\n      const y2 = -6, b = k / y2;\n      const fig = figCoord(8, [\n        { type: 'hyper', k },\n        { type: 'point', x: x1, y: a, label: `(${x1}, a)`, proj: true },\n        { type: 'point', x: b, y: y2, label: `(b, ${y2})`, proj: true }\n      ]);\n      return {\n        stem: `다음 그림에서 반비례 관계 $y=\\\\dfrac{${k}}{x}$의 그래프가 두 점 $(${x1}, a)$와 $(b, ${y2})$를 지날 때, $a+b$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a + b),\n        solution: `$a=\\\\dfrac{${k}}{${x1}}=${a}$, $b=\\\\dfrac{${k}}{${y2}}=${b}$이므로 $a+b=${a + b}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1767":"return (function() {\n                         \nconst _p_res = (function() {\nconst area = pick([18, 24, 30, 36]);\n      const fig = figCoord(6, [\n        { type: 'hyper', k: 6 },\n        { type: 'poly', pts: [[0, 0], [3, 0], [3, 2], [0, 2]] },\n        { type: 'point', x: 3, y: 2, label: 'P' },\n        { type: 'point', x: 3, y: 0, label: 'A', dx: 4, dy: 12 },\n        { type: 'point', x: 0, y: 2, label: 'B', dx: -14, dy: 4 }\n      ], { noNumbers: true });\n      return {\n        stem: `다음 그림에서 반비례 관계 $y=\\\\dfrac{a}{x}$의 그래프 위의 제$1$사분면 점 $P$에서 $x$축과 $y$축에 각각 수선을 내려 직사각형 $OAPB$를 만들었다. 직사각형의 넓이가 $${area}$일 때, $a$의 값을 구하시오.`,\n        choices: [],\n        answer: String(area),\n        solution: `제$1$사분면 위의 점 $P(x, y)$에 대하여 직사각형의 넓이는 $xy=a$이므로 $a=${area}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1768":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `ㄱ, ㄴ`, ok: false },\n        { txt: `ㄱ, ㄷ`, ok: true },\n        { txt: `ㄴ, ㄹ`, ok: false },\n        { txt: `ㄱ, ㄴ, ㄷ`, ok: false },\n        { txt: `ㄱ, ㄷ, ㄹ`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 식 중 $x$와 $y$가 정비례하는 것의 조합을 고르시오. ㄱ. $y=4x$ ㄴ. $y=x+2$ ㄷ. $y=-3x$ ㄹ. $xy=2$`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$y=ax\\\\,(a\\\\neq 0)$ 꼴인 것은 ㄱ과 ㄷ이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1769":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = -pick([2, 3, 4]);\n      const x0 = 1, y0 = a;\n      const fig = figCoord(6, [\n        { type: 'line', a },\n        { type: 'point', x: x0, y: y0, label: `P(${x0}, ${y0})`, proj: true }\n      ]);\n      return {\n        stem: `다음 그림에서 정비례 관계 $y=ax$의 그래프가 점 $P(${x0}, ${y0})$을 지날 때, $a$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a),\n        solution: `$${y0}=${x0}a$이므로 $a=${a}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1770":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([2, 3]);\n      const x1 = 2, y1 = a * x1;\n      const b = -pick([1, 2, 3]), y2 = a * b;\n      const fig = figCoord(8, [\n        { type: 'line', a },\n        { type: 'point', x: x1, y: y1, label: `P(${x1}, ${y1})`, proj: true },\n        { type: 'point', x: b, y: y2, label: `Q(b, ${y2})`, proj: true }\n      ]);\n      return {\n        stem: `다음 그림에서 정비례 관계 $y=ax$의 그래프가 점 $P(${x1}, ${y1})$과 점 $Q(b, ${y2})$를 지날 때, $b$의 값을 구하시오.`,\n        choices: [],\n        answer: String(b),\n        solution: `$a=${a}$이므로 $${y2}=${a}b$에서 $b=${b}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1771":"return (function() {\n                         \nconst _p_res = (function() {\nconst xQ = pick([8, 10, 12]);\n      const a = pick([1, 2]);\n      const yP = a * xQ;\n      const area = (xQ * yP) / 2;\n      const fig = figCoord(6, [\n        { type: 'line', a: 1 },\n        { type: 'poly', pts: [[0, 0], [4, 0], [4, 4]] },\n        { type: 'point', x: 4, y: 4, label: 'P' },\n        { type: 'point', x: 4, y: 0, label: `Q(${xQ},0)`, dx: -10, dy: 14 }\n      ], { noNumbers: true });\n      return {\n        stem: `다음 그림에서 정비례 관계 $y=ax$의 그래프가 제$1$사분면 위의 점 $P$를 지나고, 점 $P$에서 $x$축에 내린 수선의 발은 $Q(${xQ}, 0)$이다. 삼각형 $POQ$의 넓이가 $${area}$일 때, $a$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a),\n        solution: `$\\\\dfrac{1}{2}\\\\times ${xQ}\\\\times y_P=${area}$에서 $y_P=${yP}$이므로 $a=\\\\dfrac{${yP}}{${xQ}}=${a}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1772":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([2, 3, 4]);\n      const b = 2 * k, c = 3 * k;\n      const fig = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', String(k), 'b', 'c', String(4*k)]]);\n      return {\n        stem: `$x$와 $y$ 사이에 정비례 관계가 있을 때, 다음 표에서 $b+c$의 값을 구하시오.`,\n        choices: [],\n        answer: String(b + c),\n        solution: `$y=${k}x$이므로 $b=${b}, c=${c}$이고 $b+c=${b + c}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1773":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `$(0, 0)$`, ok: false },\n        { txt: `$(5, 2)$`, ok: false },\n        { txt: `$(-10, -4)$`, ok: false },\n        { txt: `$(5, 3)$`, ok: true },\n        { txt: `$(-15, -6)$`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 중 정비례 관계 $y=\\\\dfrac{2}{5}x$의 그래프 위에 있지 않은 점을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$x=5$일 때 $y=2\\\\neq 3$이므로 $(5, 3)$은 그래프 위에 있지 않다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1774":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([3, 4, 5]);\n      const items = shuffle([\n        { txt: `원점을 지나지 않는다.`, ok: false },\n        { txt: `두 곡선으로 이루어진다.`, ok: false },\n        { txt: `점 $(2, ${a})$를 지난다.`, ok: false },\n        { txt: `$x$가 증가하면 $y$는 감소한다.`, ok: false },\n        { txt: `제$1$사분면과 제$3$사분면을 지난다.`, ok: true }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `정비례 관계 $y=${a}x$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$${a}>0$이므로 원점을 지나고 제$1$사분면과 제$3$사분면을 지나는 직선이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1775":"return (function() {\n                         \nconst _p_res = (function() {\nconst x0 = -pick([2, 4, 6]);\n      const yA = -2 * x0, yB = x0 / 2;\n      const area = ((yA - yB) * (-x0)) / 2;\n      const fig = figCoord(10, [\n        { type: 'line', a: -2 },\n        { type: 'line', a: 0.5, color: '#dc2626' },\n        { type: 'poly', pts: [[0, 0], [x0, yA], [x0, yB]] },\n        { type: 'point', x: x0, y: yA, label: 'A' },\n        { type: 'point', x: x0, y: yB, label: 'B' }\n      ]);\n      return {\n        stem: `다음 그림에서 점 $A$, $B$는 각각 정비례 관계 $y=-2x$, $y=\\\\dfrac{1}{2}x$의 그래프 위에 있고, 두 점의 $x$좌표는 모두 $${x0}$이다. 삼각형 $ABO$의 넓이를 구하시오.`,\n        choices: [],\n        answer: String(area),\n        solution: `$A(${x0}, ${yA}), B(${x0}, ${yB})$이므로 $AB=${yA - yB}$, 높이 $${-x0}$이다. 넓이는 $\\\\dfrac{1}{2}\\\\times ${yA - yB}\\\\times ${-x0}=${area}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1776":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([15, 20, 25]);\n      return {\n        stem: `반비례 관계 $y=-\\\\dfrac{${k}}{x}$의 그래프에 대한 설명 중 옳은 것의 개수를 구하시오. ㄱ. 그래프는 원점을 지난다. ㄴ. 그래프는 점 $(-3, \\\\dfrac{${k}}{3})$를 지난다. ㄷ. 그래프는 제$2$사분면과 제$4$사분면을 지난다. ㄹ. 각 사분면에서 $x$의 값이 증가하면 $y$의 값도 증가한다.`,\n        choices: [],\n        answer: '3',\n        solution: `ㄱ만 거짓이고 ㄴ, ㄷ, ㄹ이 모두 옳으므로 $3$개이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1777":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = -30, x0 = -5, y0 = 6;\n      const fig = figCoord(8, [\n        { type: 'hyper', k },\n        { type: 'line', a: y0 / x0, color: '#dc2626' },\n        { type: 'point', x: x0, y: y0, label: `A(${x0}, y)`, proj: true }\n      ]);\n      const items = shuffle([\n        { txt: `$y=-\\\\dfrac{6}{5}x$`, ok: true },\n        { txt: `$y=-\\\\dfrac{5}{6}x$`, ok: false },\n        { txt: `$y=\\\\dfrac{6}{5}x$`, ok: false },\n        { txt: `$y=\\\\dfrac{5}{6}x$`, ok: false },\n        { txt: `$y=-30x$`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 그림에서 반비례 관계 $y=-\\\\dfrac{30}{x}$의 그래프 위의 점 $A$의 $x$좌표는 $-5$이다. 원점과 $A$를 지나는 직선의 식을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$A(-5, 6)$이므로 원점과 $A$를 지나는 직선은 $y=-\\\\dfrac{6}{5}x$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1778":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([24, 48]);\n      const x1 = 6, a = k / x1;\n      const y2 = -4, b = k / y2;\n      const fig = figCoord(14, [\n        { type: 'hyper', k },\n        { type: 'point', x: x1, y: a, label: `(${x1}, a)`, proj: true },\n        { type: 'point', x: b, y: y2, label: `(b, ${y2})`, proj: true }\n      ]);\n      return {\n        stem: `다음 그림에서 반비례 관계 $y=\\\\dfrac{${k}}{x}$의 그래프가 두 점 $(${x1}, a)$, $(b, ${y2})$를 지날 때, $a+b$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a + b),\n        solution: `$a=\\\\dfrac{${k}}{${x1}}=${a}$, $b=\\\\dfrac{${k}}{${y2}}=${b}$이므로 $a+b=${a + b}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1779":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([2, 3, 4]);\n      const good = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', String(k), String(2*k), String(3*k), String(4*k)]]);\n      const b1 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '2', '3', '4', '5']]);\n      const b2 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '12', '6', '4', '3']]);\n      const b3 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '1', '4', '9', '16']]);\n      const b4 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '5', '4', '3', '2']]);\n      const all = shuffle([{ t: good, ok: true }, { t: b1, ok: false }, { t: b2, ok: false }, { t: b3, ok: false }, { t: b4, ok: false }]);\n      const ansIdx = all.findIndex(x => x.ok);\n      const fig = `<div style=\"display:grid;grid-template-columns:1fr 1fr;gap:6px;\">${all.map((x, i) => `<div>${CIRCLED[i]} ${x.t}</div>`).join('')}</div>`;\n      return {\n        stem: `다음 그림에서 표로 나타낸 관계 중 $x$와 $y$가 정비례하는 것을 고르시오.`,\n        choices: ['표 ①', '표 ②', '표 ③', '표 ④', '표 ⑤'],\n        answer: CIRCLED[ansIdx],\n        solution: `$\\\\dfrac{y}{x}=${k}$로 일정한 표는 ${CIRCLED[ansIdx]}이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1780":"return (function() {\n                         \nconst _p_res = (function() {\nreturn {\n        stem: `다음 중 $x$와 $y$가 정비례하는 관계의 개수를 구하시오. ㄱ. 한 변의 길이가 $x\\\\,\\\\mathrm{cm}$인 정사각형의 넓이는 $y\\\\,\\\\mathrm{cm}^{2}$이다. ㄴ. 밑변의 길이가 $x\\\\,\\\\mathrm{cm}$이고 높이가 $8\\\\,\\\\mathrm{cm}$인 삼각형의 넓이는 $y\\\\,\\\\mathrm{cm}^{2}$이다. ㄷ. 전체 $30$분 중 작업 시간이 $x$분이면 쉬는 시간은 $y$분이다. ㄹ. 한 개에 $700$원인 지우개 $x$개의 값은 $y$원이다. ㅁ. $10000$원으로 $1500$원짜리 공책 $x$권을 살 때 거스름돈은 $y$원이다.`,\n        choices: [],\n        answer: '2',\n        solution: `ㄴ($y=4x$), ㄹ($y=700x$)만 정비례 관계이므로 $2$개이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1781":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([-3, -2, 2, 3]);\n      const x0 = 2, y0 = a * x0;\n      const fig = figCoord(7, [\n        { type: 'line', a },\n        { type: 'point', x: x0, y: y0, label: `(${x0}, ${y0})`, proj: true }\n      ]);\n      return {\n        stem: `다음 그림에서 정비례 관계 $y=ax$의 그래프가 주어져 있다. 상수 $a$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a),\n        solution: `점 $(${x0}, ${y0})$을 지나므로 $a=\\\\dfrac{${y0}}{${x0}}=${a}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1782":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `초콜릿 $40$개 중 $x$개를 나누어 주고 남은 개수 $y$개`, ok: false },\n        { txt: `한 개에 $x$원인 연필 $y$자루의 가격이 $1200$원`, ok: true },\n        { txt: `밑변 $x\\\\,\\\\mathrm{cm}$, 높이 $8\\\\,\\\\mathrm{cm}$인 삼각형의 넓이 $y\\\\,\\\\mathrm{cm}^{2}$`, ok: false },\n        { txt: `수조의 물 $500\\\\,\\\\mathrm{mL}$ 중 $x\\\\,\\\\mathrm{mL}$를 덜어낸 뒤 남은 물의 양 $y\\\\,\\\\mathrm{mL}$`, ok: false },\n        { txt: `길이 $30\\\\,\\\\mathrm{cm}$ 리본에서 $x\\\\,\\\\mathrm{cm}$를 잘라 낸 뒤 남은 리본 길이 $y\\\\,\\\\mathrm{cm}$`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 중 $x$와 $y$가 반비례하는 상황을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$xy=1200$이므로 반비례하는 상황은 ${CIRCLED[ansIdx]}이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1783":"return (function() {\n                         \nconst _p_res = (function() {\nreturn {\n        stem: `다음 관계 중 $x$와 $y$가 정비례하는 관계는 모두 몇 개인지 구하시오. ㄱ. 밑변이 $10\\\\,\\\\mathrm{cm}$이고 높이가 $x\\\\,\\\\mathrm{cm}$인 삼각형의 넓이는 $y\\\\,\\\\mathrm{cm}^{2}$이다. ㄴ. $y$는 $x$보다 $4$만큼 큰 수이다. ㄷ. 한 개에 $700$원인 차 $x$잔의 값은 $y$원이다. ㄹ. 시속 $x\\\\,\\\\mathrm{km}$로 $y$시간 동안 간 거리는 $180\\\\,\\\\mathrm{km}$이다.`,\n        choices: [],\n        answer: '2',\n        solution: `ㄱ($y=5x$), ㄷ($y=700x$)의 $2$개이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1784":"return (function() {\n                         \nconst _p_res = (function() {\nconst x = 4, y = -6;\n      const items = shuffle([\n        { txt: `$y=-6x$`, ok: false },\n        { txt: `$y=-\\\\dfrac{2}{3}x$`, ok: false },\n        { txt: `$y=\\\\dfrac{3}{2}x$`, ok: false },\n        { txt: `$y=-\\\\dfrac{3}{2}x$`, ok: true },\n        { txt: `$y=\\\\dfrac{2}{3}x$`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `$x$와 $y$가 정비례하고 $x=${x}$일 때 $y=${y}$이다. $x$와 $y$ 사이의 관계식을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$y=ax$에 $x=${x}, y=${y}$를 대입하면 $a=-\\\\dfrac{3}{2}$이므로 $y=-\\\\dfrac{3}{2}x$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1785":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `점 $(4, 3)$을 지난다.`, ok: true },\n        { txt: `제$2$사분면과 제$4$사분면을 지난다.`, ok: false },\n        { txt: `한 쌍의 곡선이다.`, ok: false },\n        { txt: `반비례 관계를 나타낸다.`, ok: false },\n        { txt: `원점을 지나지 않는다.`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 중 $y=\\\\dfrac{3}{4}x$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$x=4$일 때 $y=3$이므로 점 $(4, 3)$을 지난다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1786":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = 2.4;\n      const x2 = pick([3, 4, 6]);\n      const ans = Number((k / x2).toFixed(1));\n      const wrongs = shuffle([0.3, 0.4, 0.5, 0.6, 0.8, 1.0].filter(v => v !== ans)).slice(0, 4);\n      const items = shuffle([{ v: ans, ok: true }, ...wrongs.map(v => ({ v, ok: false }))]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `어떤 시력 검사에서 틈 폭이 $2\\\\,\\\\mathrm{mm}$인 고리를 $5\\\\,\\\\mathrm{m}$ 떨어진 곳에서 보고 판별할 수 있으면 시력을 $1.2$로 정하였다. 판별할 수 있는 고리의 틈 폭 $x\\\\,\\\\mathrm{mm}$와 시력 $y$는 반비례한다. 틈 폭이 $${x2}\\\\,\\\\mathrm{mm}$인 고리의 틈까지 판별할 수 있는 사람의 시력을 고르시오.`,\n        choices: items.map(x => `$${x.v}$`),\n        answer: CIRCLED[ansIdx],\n        solution: `$xy=2\\\\times 1.2=2.4$이므로 $x=${x2}$일 때 $y=2.4\\\\div ${x2}=${ans}$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1787":"return (function() {\n                         \nconst _p_res = (function() {\nreturn {\n        stem: `다음 식 중 $y$가 $x$에 정비례하는 식은 모두 몇 개인지 구하시오. ㄱ. $y=4x$ ㄴ. $y=-\\\\dfrac{2}{3}x$ ㄷ. $y=3x+2$ ㄹ. $y=0.4x$ ㅁ. $y=\\\\dfrac{3}{x}$ ㅂ. $y=-\\\\dfrac{4}{x}$`,\n        choices: [],\n        answer: '3',\n        solution: `ㄱ, ㄴ, ㄹ이 $y=ax$ 꼴이므로 $3$개이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1788":"return (function() {\n                         \nconst _p_res = (function() {\nreturn {\n        stem: `다음 중 $y$가 $x$에 정비례하는 것은 모두 몇 개인지 구하시오. ① 휘발유 $1\\\\,\\\\mathrm{L}$의 가격이 $1300$원일 때, 휘발유 $x\\\\,\\\\mathrm{L}$의 가격 $y$원 ② 넓이가 $24\\\\,\\\\mathrm{cm}^{2}$인 직사각형의 세로의 길이가 $x\\\\,\\\\mathrm{cm}$일 때, 가로의 길이 $y\\\\,\\\\mathrm{cm}$ ③ 시속 $x\\\\,\\\\mathrm{km}$로 달리는 자동차가 $72\\\\,\\\\mathrm{km}$를 가는 데 걸린 시간 $y$시간 ④ $360\\\\,\\\\mathrm{g}$의 빵을 $x$명이 똑같이 나누어 먹을 때, 한 명이 먹는 빵의 양 $y\\\\,\\\\mathrm{g}$ ⑤ $600$원짜리 볼펜 $x$자루의 가격 $y$원`,\n        choices: [],\n        answer: '2',\n        solution: `①($y=1300x$), ⑤($y=600x$)의 $2$개이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1789":"return (function() {\n                         \nconst _p_res = (function() {\nconst panels = [\n        { ok: true, range: 5, items: [{ type: 'line', a: 4/3 }, { type: 'point', x: 3, y: 4, label: '(3,4)' }] },\n        { ok: false, range: 5, items: [{ type: 'line', a: -4/3 }, { type: 'point', x: 3, y: -4, label: '(3,-4)' }] },\n        { ok: false, range: 5, items: [{ type: 'line', a: 3/4 }, { type: 'point', x: 4, y: 3, label: '(4,3)' }] },\n        { ok: false, range: 5, items: [{ type: 'line', a: -3/4 }] },\n        { ok: false, range: 5, items: [{ type: 'hyper', k: 4 }] }\n      ];\n      const sh = shuffle(panels);\n      const ansIdx = sh.findIndex(p => p.ok);\n      const fig = figFiveCoordPanels(sh);\n      return {\n        stem: `다음 그림 중 정비례 관계 $y=\\\\dfrac{4}{3}x$의 그래프를 고르시오.`,\n        choices: ['그래프 ①', '그래프 ②', '그래프 ③', '그래프 ④', '그래프 ⑤'],\n        answer: CIRCLED[ansIdx],\n        solution: `원점과 점 $(3, 4)$를 지나는 직선은 ${CIRCLED[ansIdx]}이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1790":"return (function() {\n                         \nconst _p_res = (function() {\nconst good = figTableHTML(['$x$', '1', '3', '6', '12'], [['$y$', '24', '8', '4', '2']]);\n      const b1 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '3', '6', '9', '12']]);\n      const b2 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '1', '4', '9', '16']]);\n      const b3 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '10', '8', '6', '4']]);\n      const b4 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '2', '5', '8', '11']]);\n      const all = shuffle([{ t: good, ok: true }, { t: b1, ok: false }, { t: b2, ok: false }, { t: b3, ok: false }, { t: b4, ok: false }]);\n      const ansIdx = all.findIndex(x => x.ok);\n      const fig = `<div style=\"display:grid;grid-template-columns:1fr 1fr;gap:6px;\">${all.map((x, i) => `<div>${CIRCLED[i]} ${x.t}</div>`).join('')}</div>`;\n      return {\n        stem: `다음 그림의 표 중 $y$가 $x$에 반비례하는 것을 고르시오.`,\n        choices: ['표 ①', '표 ②', '표 ③', '표 ④', '표 ⑤'],\n        answer: CIRCLED[ansIdx],\n        solution: `모든 열에서 $xy=24$로 일정한 표는 ${CIRCLED[ansIdx]}이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1791":"return (function() {\n                         \nconst _p_res = (function() {\nconst good = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '-3', '-6', '-9', '-12']]);\n      const b1 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '12', '6', '4', '3']]);\n      const b2 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '2', '3', '4', '5']]);\n      const b3 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '1', '4', '9', '16']]);\n      const b4 = figTableHTML(['$x$', '1', '2', '3', '4'], [['$y$', '8', '6', '4', '2']]);\n      const all = shuffle([{ t: good, ok: true }, { t: b1, ok: false }, { t: b2, ok: false }, { t: b3, ok: false }, { t: b4, ok: false }]);\n      const ansIdx = all.findIndex(x => x.ok);\n      const fig = `<div style=\"display:grid;grid-template-columns:1fr 1fr;gap:6px;\">${all.map((x, i) => `<div>${CIRCLED[i]} ${x.t}</div>`).join('')}</div>`;\n      return {\n        stem: `다음 중 $y$가 $x$에 정비례하는 표를 고르시오.`,\n        choices: ['표 ①', '표 ②', '표 ③', '표 ④', '표 ⑤'],\n        answer: CIRCLED[ansIdx],\n        solution: `$y=-3x$의 관계가 성립하는 표는 ${CIRCLED[ansIdx]}이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1792":"return (function() {\n                         \nconst _p_res = (function() {\nconst x1 = 5, y1 = 12, k = x1 * y1;\n      const x2 = pick([3, 4, 6]), y2 = k / x2;\n      const fig = figStoryGraph(10, 20, 2, 5, '압력(기압)', '부피(mL)', [\n        { type: 'hyperbola', k: k, positiveOnly: true },\n        { type: 'dropLine', x: x1, y: y1, toX: true, toY: true },\n        { type: 'point', x: x1, y: y1, label: `(${x1}, ${y1})` }\n      ]);\n      return {\n        stem: `다음 그림은 온도가 일정한 기체의 압력과 부피 사이의 관계를 나타낸 그래프이다. 기체의 부피는 압력에 반비례하고 점 $(${x1}, ${y1})$을 지난다. 압력이 $${x2}$기압일 때의 부피를 구하시오.`,\n        choices: [],\n        answer: String(y2),\n        solution: `$xy=${k}$이므로 $x=${x2}$일 때 $y=\\\\dfrac{${k}}{${x2}}=${y2}\\\\,(\\\\mathrm{mL})$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1793":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `자연수의 역수 관계식 $y=x$`, ok: false },\n        { txt: `줄넘기의 관계식 $y=36x$`, ok: true },\n        { txt: `줄넘기의 관계식 $y=108x$`, ok: false },\n        { txt: `끈의 관계식 $y=2x$`, ok: false },\n        { txt: `끈의 관계식 $y=120x$`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 세 상황 중 $y$가 $x$에 정비례하는 상황과 그 관계식을 바르게 짝 지은 것을 고르시오. ㄱ. 자연수 $x$의 역수 $y$ ㄴ. 줄넘기로 $3$분에 $108\\\\,\\\\mathrm{kcal}$를 소모할 때 $x$분 동안 소모되는 열량 $y\\\\,\\\\mathrm{kcal}$ ㄷ. 길이가 $120\\\\,\\\\mathrm{cm}$인 끈에서 $x\\\\,\\\\mathrm{cm}$씩 $2$개를 잘라내고 남은 길이 $y\\\\,\\\\mathrm{cm}$`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `줄넘기로 $1$분에 $36\\\\,\\\\mathrm{kcal}$를 소모하므로 $y=36x$가 정비례 관계식이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1794":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `$1$분에 $60$장을 인쇄하는 프린터기로 $x$분 동안 인쇄할 수 있는 장수 $y$장`, ok: false },\n        { txt: `사탕 $18$개를 $x$명이 똑같이 나누어 가질 때 한 명이 가질 수 있는 사탕의 개수 $y$개`, ok: true },\n        { txt: `탄수화물 $1\\\\,\\\\mathrm{g}$의 열량이 $5\\\\,\\\\mathrm{kcal}$일 때 탄수화물 $x\\\\,\\\\mathrm{g}$의 열량 $y\\\\,\\\\mathrm{kcal}$`, ok: false },\n        { txt: `한 변의 길이가 $x\\\\,\\\\mathrm{cm}$인 정삼각형의 둘레의 길이 $y\\\\,\\\\mathrm{cm}$`, ok: false },\n        { txt: `$500$원짜리 초콜릿 $x$개를 사고 $10000$원을 냈을 때의 거스름돈 $y$원`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 중 $y$가 $x$에 반비례하는 것을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$xy=18$이므로 반비례하는 것은 ${CIRCLED[ansIdx]}이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1795":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = -pick([3, 4, 5]);\n      const x0 = 3, y0 = a * x0;\n      const items = shuffle([\n        { txt: `$y=${-a}x$`, ok: false },\n        { txt: `$y=-3x$`, ok: false },\n        { txt: `$y=${a}x$`, ok: true },\n        { txt: `$y=3x$`, ok: false },\n        { txt: `$y=${y0}x$`, ok: false }\n      ]);\n      if (new Set(items.map(x => x.txt)).size !== 5) return null;\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `두 변수 $x$, $y$에 대하여 $y$가 $x$에 정비례하고, $x=${x0}$일 때 $y=${y0}$이다. $x$와 $y$ 사이의 관계식을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$y=ax$에 $x=${x0}, y=${y0}$을 대입하면 $a=${a}$이므로 $y=${a}x$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1796":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `ㄱ, ㄴ`, ok: false },\n        { txt: `ㄱ, ㅂ`, ok: false },\n        { txt: `ㄷ, ㄹ`, ok: false },\n        { txt: `ㄱ, ㄴ, ㅂ`, ok: true },\n        { txt: `ㄷ, ㄹ, ㅁ`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 관계식 중에서 $y$가 $x$에 정비례하는 것만 모두 묶은 것을 고르시오. ㄱ. $y=-3x$ ㄴ. $x+y=0$ ㄷ. $y=\\\\dfrac{3}{x}$ ㄹ. $xy=6$ ㅁ. $y=x+4$ ㅂ. $y=\\\\dfrac{1}{5}x$`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `ㄱ, ㄴ($y=-x$), ㅂ이 $y=ax$ 꼴이므로 정비례한다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1797":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = 3, b = 2, c = 2;\n      const fig = figTableHTML(['$x$', '-10', '-6', '-4', 'c'], [['$y$', '5', 'a', 'b', '-1']]);\n      return {\n        stem: `$y$가 $x$에 정비례할 때, 다음 표에서 $a+b-c$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a + b - c),\n        solution: `$y=-\\\\dfrac{1}{2}x$이므로 $a=3, b=2, c=2$이고 $a+b-c=3$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1798":"return (function() {\n                         \nconst _p_res = (function() {\nconst panels = [\n        { ok: true, range: 5, items: [{ type: 'line', a: -4/3 }, { type: 'point', x: 3, y: -4, label: '(3,-4)' }] },\n        { ok: false, range: 5, items: [{ type: 'line', a: 4/3 }, { type: 'point', x: 3, y: 4, label: '(3,4)' }] },\n        { ok: false, range: 5, items: [{ type: 'line', a: -3/4 }, { type: 'point', x: 4, y: -3, label: '(4,-3)' }] },\n        { ok: false, range: 5, items: [{ type: 'line', a: 3/4 }] },\n        { ok: false, range: 5, items: [{ type: 'hyper', k: -4 }] }\n      ];\n      const sh = shuffle(panels);\n      const ansIdx = sh.findIndex(p => p.ok);\n      const fig = figFiveCoordPanels(sh);\n      return {\n        stem: `다음 그림에서 정비례 관계 $y=-\\\\dfrac{4}{3}x$의 그래프를 고르시오.`,\n        choices: ['그래프 ①', '그래프 ②', '그래프 ③', '그래프 ④', '그래프 ⑤'],\n        answer: CIRCLED[ansIdx],\n        solution: `원점과 점 $(3, -4)$를 지나는 직선은 ${CIRCLED[ansIdx]}이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1799":"return (function() {\n                         \nconst _p_res = (function() {\nconst fig = figCoord(6, [\n        { type: 'line', a: -3/5 },\n        { type: 'point', x: 5, y: -3, label: '(5, -3)', proj: true }\n      ]);\n      const items = shuffle([\n        { txt: `$-15$`, ok: false },\n        { txt: `$-\\\\dfrac{3}{5}$`, ok: true },\n        { txt: `$\\\\dfrac{3}{5}$`, ok: false },\n        { txt: `$\\\\dfrac{5}{3}$`, ok: false },\n        { txt: `$15$`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 그림에서 정비례 관계 $y=ax$의 그래프가 점 $(5, -3)$을 지날 때, 상수 $a$의 값을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$-3=5a$이므로 $a=-\\\\dfrac{3}{5}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1800":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = -pick([4, 5]);\n      const b = -3 * a;\n      const ans = a + b;\n      const wrongs = shuffle([ans - 8, ans - 4, ans + 4, ans + 8]);\n      const items = shuffle([{ v: ans, ok: true }, ...wrongs.map(v => ({ v, ok: false }))]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `정비례 관계 $y=ax$의 그래프가 두 점 $(2, ${2*a})$, $(-3, b)$를 지난다. 상수 $a$에 대하여 $a+b$의 값을 고르시오.`,\n        choices: items.map(x => `$${x.v}$`),\n        answer: CIRCLED[ansIdx],\n        solution: `$a=${a}, b=${b}$이므로 $a+b=${ans}$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1801":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([6, 9]);\n      const yA = (5 * a) / 3;\n      const area = (a * yA) / 2;\n      const fig = figCoord(12, [\n        { type: 'line', a: 5/3 },\n        { type: 'poly', pts: [[0, 0], [a, 0], [a, yA]] },\n        { type: 'point', x: a, y: yA, label: `A(a, ${yA})` },\n        { type: 'point', x: a, y: 0, label: 'B' }\n      ]);\n      return {\n        stem: `다음 그림과 같이 정비례 관계 $y=\\\\dfrac{5}{3}x$의 그래프 위에 점 $A(a, ${yA})$이 있다. 원점 $O$와 점 $B(a, 0)$에 대하여 삼각형 $AOB$의 넓이를 구하시오.`,\n        choices: [],\n        answer: String(area),\n        solution: `$${yA}=\\\\dfrac{5}{3}a$에서 $a=${a}$이므로 넓이는 $\\\\dfrac{1}{2}\\\\times ${a}\\\\times ${yA}=${area}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1802":"return (function() {\n                         \nconst _p_res = (function() {\nconst x = 2, y = pick([6, 8, 10]);\n      const k = x * y;\n      const items = shuffle([\n        { txt: `$y=${y/2}x$`, ok: false },\n        { txt: `$y=-${y/2}x$`, ok: false },\n        { txt: `$y=-\\\\dfrac{${k}}{x}$`, ok: false },\n        { txt: `$y=\\\\dfrac{${k}}{x}$`, ok: true },\n        { txt: `$y=\\\\dfrac{${y}}{x}$`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `두 변수 $x$, $y$에 대하여 $y$가 $x$에 반비례하고, $x=${x}$일 때 $y=${y}$이다. $x$와 $y$ 사이의 관계식으로 옳은 것을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$a=xy=${x}\\\\times ${y}=${k}$이므로 $y=\\\\dfrac{${k}}{x}$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1803":"return (function() {\n                         \nconst _p_res = (function() {\nconst x0 = 3, y0 = pick([4, 6]);\n      const a = x0 * y0;\n      const fig = figCoord(7, [\n        { type: 'hyper', k: a },\n        { type: 'point', x: x0, y: y0, label: `(${x0}, ${y0})`, proj: true }\n      ]);\n      return {\n        stem: `다음 그림에서 반비례 관계 $y=\\\\dfrac{a}{x}$의 그래프가 점 $(${x0}, ${y0})$을 지날 때, 상수 $a$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a),\n        solution: `$a=${x0}\\\\times ${y0}=${a}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1804":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([5, 7, 9]);\n      const k = -5 * a;\n      return {\n        stem: `반비례 관계 $y=\\\\dfrac{${k}}{x}$의 그래프가 점 $(-a, 5)$를 지날 때, $a$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a),\n        solution: `$(-a)\\\\times 5=${k}$이므로 $a=${a}$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1805":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = -24;\n      const b = -4;\n      return {\n        stem: `반비례 관계 $y=\\\\dfrac{a}{x}$의 그래프가 두 점 $(-8, 3)$, $(b, 6)$을 지난다. 상수 $a$에 대하여 $a+b$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a + b),\n        solution: `$a=(-8)\\\\times 3=-24$, $b=\\\\dfrac{-24}{6}=-4$이므로 $a+b=-28$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1806":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = -5;\n      const a = -2, b = 4 * k;\n      return {\n        stem: `두 변수 $x$, $y$에 대하여 $y$가 $x$에 정비례하고 $x=-3$일 때 $y=15$이다. $x=a$일 때 $y=10$이고 $x=4$일 때 $y=b$라 할 때, $a+b$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a + b),\n        solution: `$y=-5x$이므로 $a=-2, b=-20$이고 $a+b=-22$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1807":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = -pick([2, 3, 4]);\n      const fig = figCoord(6, [\n        { type: 'line', a },\n        { type: 'point', x: 1, y: a, label: `(1, ${a})`, proj: true }\n      ]);\n      return {\n        stem: `다음 그림에서 정비례 관계 $y=ax$의 그래프가 점 $(1, ${a})$를 지날 때, 상수 $a$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a),\n        solution: `$${a}=1\\\\cdot a$이므로 $a=${a}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1808":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([2, 3]);\n      const fig = figCoord(5, [\n        { type: 'line', a },\n        { type: 'point', x: 1, y: a, label: `(1, ${a})`, proj: true }\n      ]);\n      const items = shuffle([\n        { txt: `$y=\\\\dfrac{1}{2}x$`, ok: false },\n        { txt: `$y=2x$`, ok: a === 2 },\n        { txt: `$y=-2x$`, ok: false },\n        { txt: `$y=3x$`, ok: a === 3 },\n        { txt: `$y=-3x$`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 그림에서 정비례 관계의 그래프가 나타내는 식을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `원점과 점 $(1, ${a})$를 지나므로 $y=${a}x$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1809":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `$(0, 0)$`, ok: false },\n        { txt: `$(3, -4)$`, ok: false },\n        { txt: `$(-3, 4)$`, ok: false },\n        { txt: `$(-1, \\\\dfrac{4}{3})$`, ok: false },\n        { txt: `$(3, -5)$`, ok: true }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 중 정비례 관계 $y=-\\\\dfrac{4}{3}x$의 그래프 위에 있지 않은 점을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$x=3$일 때 $y=-4\\\\neq -5$이므로 $(3, -5)$는 그래프 위에 있지 않다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1810":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = -pick([2, 3, 4]);\n      const b = -2 * a;\n      return {\n        stem: `$a$는 상수이다. 정비례 관계 $y=ax$의 그래프가 두 점 $(-2, ${-2*a})$, $(2, -b)$를 지날 때, $a+b$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a + b),\n        solution: `$a=${a}$이고 $-b=2\\\\times(${a})=${-b}$에서 $b=${b}$이므로 $a+b=${a + b}$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1811":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `ㄱ, ㄴ`, ok: false },\n        { txt: `ㄴ, ㄷ`, ok: false },\n        { txt: `ㄷ, ㄹ`, ok: false },\n        { txt: `ㄱ, ㄴ, ㄷ`, ok: false },\n        { txt: `ㄴ, ㄷ, ㄹ`, ok: true }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 중 반비례 관계 $y=-\\\\dfrac{8}{x}$의 그래프에 대한 옳은 설명을 모두 모은 것을 고르시오. ㄱ. 원점을 지난다. ㄴ. 점 $(-1, 8)$을 지난다. ㄷ. 제$2$사분면과 제$4$사분면을 지난다. ㄹ. 그래프는 매끄러운 한 쌍의 곡선이다.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `ㄱ은 거짓이고 ㄴ, ㄷ, ㄹ이 모두 옳다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1812":"return (function() {\n                         \nconst _p_res = (function() {\nconst panels = [\n        { ok: true, range: 6, items: [{ type: 'hyper', k: -8 }, { type: 'point', x: -2, y: 4, label: '(-2,4)' }] },\n        { ok: false, range: 6, items: [{ type: 'hyper', k: 8 }, { type: 'point', x: 2, y: 4, label: '(2,4)' }] },\n        { ok: false, range: 6, items: [{ type: 'line', a: -2 }] },\n        { ok: false, range: 6, items: [{ type: 'line', a: 2 }] },\n        { ok: false, range: 6, items: [{ type: 'hyper', k: -2 }, { type: 'point', x: -1, y: 2, label: '(-1,2)' }] }\n      ];\n      const sh = shuffle(panels);\n      const ansIdx = sh.findIndex(p => p.ok);\n      const fig = figFiveCoordPanels(sh);\n      return {\n        stem: `다음 그림에서 반비례 관계 $y=-\\\\dfrac{8}{x}$의 그래프로 알맞은 것을 고르시오.`,\n        choices: ['그래프 ①', '그래프 ②', '그래프 ③', '그래프 ④', '그래프 ⑤'],\n        answer: CIRCLED[ansIdx],\n        solution: `제$2, 4$사분면을 지나며 점 $(-2, 4)$를 지나는 쌍곡선은 ${CIRCLED[ansIdx]}이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1813":"return (function() {\n                         \nconst _p_res = (function() {\nconst choices = ['$4$', '$6$', '$8$', '$10$', '$12$'];\n      return {\n        stem: `반비례 관계 $y=-\\\\dfrac{18}{x}$의 그래프 위의 점 중 $x$좌표와 $y$좌표가 모두 정수인 점의 개수를 고르시오.`,\n        choices,\n        answer: CIRCLED[4],\n        solution: `$18$의 양의 약수가 $6$개, 음의 약수가 $6$개이므로 정수인 점은 모두 $12$개이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1814":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = -pick([2, 3, 4]);\n      const x1 = -3, y1 = a * x1;\n      const x2 = 4, y2 = a * x2;\n      return {\n        stem: `두 변수 $x$, $y$에 대하여 $y$가 $x$에 정비례하고, $x=${x1}$일 때 $y=${y1}$이다. $x=${x2}$일 때 $y$의 값을 구하시오.`,\n        choices: [],\n        answer: String(y2),\n        solution: `$y=${a}x$이므로 $x=${x2}$일 때 $y=${y2}$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1815":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = -pick([2, 3]);\n      const b = -10 * a;\n      return {\n        stem: `관계 $y=ax$의 정비례 그래프가 두 점 $(-3, ${-3*a})$, $(10, -b)$를 지날 때, $a+b$의 값을 구하시오. (단, $a$는 상수)`,\n        choices: [],\n        answer: String(a + b),\n        solution: `$a=${a}$이고 $-b=10\\\\times(${a})$에서 $b=${b}$이므로 $a+b=${a + b}$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1816":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([2, 3]);\n      const k = 6 * a;\n      const ans = a + k;\n      const fig = figCoord(14, [\n        { type: 'line', a },\n        { type: 'point', x: -3, y: -3 * a, label: `(-3, ${-3*a})`, proj: true },\n        { type: 'point', x: 6, y: k, label: '(6, k)', proj: true }\n      ], { step: 4 });\n      const wrongs = shuffle([ans - 10, ans - 6, ans + 4, ans + 8]);\n      const items = shuffle([{ v: ans, ok: true }, ...wrongs.map(v => ({ v, ok: false }))]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 그림은 점 $(-3, ${-3*a})$과 점 $(6, k)$를 지나는 정비례 관계 $y=ax$의 그래프이다. $a+k$의 값을 고르시오. (단, $a$는 상수)`,\n        choices: items.map(x => `$${x.v}$`),\n        answer: CIRCLED[ansIdx],\n        solution: `$a=${a}, k=${k}$이므로 $a+k=${ans}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1817":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = -24;\n      const b = 8;\n      return {\n        stem: `반비례 관계 $y=\\\\dfrac{a}{x}$의 그래프가 두 점 $(-6, 4)$, $(b, -3)$을 지날 때, $a+b$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a + b),\n        solution: `$a=(-6)\\\\times 4=-24$, $b=\\\\dfrac{-24}{-3}=8$이므로 $a+b=-16$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1818":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([10, 14, 16]);\n      return {\n        stem: `반비례 관계 $y=-\\\\dfrac{${k}}{x}$의 그래프에 대한 다음 설명 중 옳은 문장의 개수를 구하시오. ㄱ. 원점을 지난다. ㄴ. 두 좌표축에 점점 가까워지는 한 쌍의 매끄러운 곡선이다. ㄷ. 점 $(-2, ${k/2})$를 지난다. ㄹ. 제$1$사분면과 제$3$사분면을 지난다.`,\n        choices: [],\n        answer: '2',\n        solution: `ㄴ과 ㄷ만 참이므로 옳은 문장은 $2$개이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1819":"return (function() {\n                         \nconst _p_res = (function() {\nconst area = pick([6, 8, 12]);\n      const fig = figCoord(5, [\n        { type: 'hyper', k: 4 },\n        { type: 'poly', pts: [[0, 0], [2, 0], [2, 2], [0, 2]] },\n        { type: 'point', x: 2, y: 2, label: 'P' }\n      ], { noNumbers: true });\n      const wrongs = shuffle([4, 6, 8, 12, 16, 20].filter(v => v !== area)).slice(0, 4);\n      const items = shuffle([{ v: area, ok: true }, ...wrongs.map(v => ({ v, ok: false }))]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 그림은 반비례 관계 $y=\\\\dfrac{${area}}{x}$의 그래프이다. 그래프 위의 점과 두 좌표축으로 둘러싸인 색칠한 직사각형의 넓이를 고르시오.`,\n        choices: items.map(x => `$${x.v}$`),\n        answer: CIRCLED[ansIdx],\n        solution: `직사각형의 넓이는 $xy=${area}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1820":"return (function() {\n                         \nconst _p_res = (function() {\nconst fig = figCoord(7, [\n        { type: 'line', a: -1 },\n        { type: 'hyper', k: -25 },\n        { type: 'point', x: -5, y: 5, label: '(-5, 5)', proj: true }\n      ]);\n      const items = shuffle([\n        { txt: `$-\\\\dfrac{5}{4}$`, ok: false },\n        { txt: `$-\\\\dfrac{4}{5}$`, ok: false },\n        { txt: `$-1$`, ok: true },\n        { txt: `$\\\\dfrac{4}{5}$`, ok: false },\n        { txt: `$\\\\dfrac{5}{4}$`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 그림은 정비례 관계 $y=ax$와 반비례 관계 $y=-\\\\dfrac{25}{x}$의 그래프가 점 $(-5, 5)$에서 만나는 모습이다. 상수 $a$의 값을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$5=-5a$이므로 $a=-1$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1821":"return (function() {\n                         \nconst _p_res = (function() {\nconst x0 = pick([4, 6]);\n      const y0 = (3 * x0) / 2;\n      const a = x0 * y0;\n      const fig = figCoord(10, [\n        { type: 'line', a: 1.5 },\n        { type: 'hyper', k: a },\n        { type: 'point', x: x0, y: y0, label: `(${x0}, y)`, proj: true }\n      ]);\n      const wrongs = shuffle([12, 18, 24, 36, 54].filter(v => v !== a)).slice(0, 4);\n      const items = shuffle([{ v: a, ok: true }, ...wrongs.map(v => ({ v, ok: false }))]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `정비례 관계 $y=\\\\dfrac{3}{2}x$와 반비례 관계 $y=\\\\dfrac{a}{x}$의 그래프가 $x$좌표가 $${x0}$인 점에서 만날 때, 상수 $a$의 값을 고르시오.`,\n        choices: items.map(x => `$${x.v}$`),\n        answer: CIRCLED[ansIdx],\n        solution: `교점의 좌표가 $(${x0}, ${y0})$이므로 $a=${x0}\\\\times ${y0}=${a}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1822":"return (function() {\n                         \nconst _p_res = (function() {\nreturn {\n        stem: `다음 중 $y$가 $x$에 정비례하는 것은 몇 개인지 구하시오. ① 한 권에 $1300$원인 공책 $x$권의 가격 $y$원 ② 자연수 $x$를 $3$배 한 수보다 $2$만큼 큰 수 $y$ ③ 하루 중 낮의 길이 $x$시간과 밤의 길이 $y$시간 ④ 자동차가 시속 $x\\\\,\\\\mathrm{km}$로 $y$시간 동안 달린 거리 $90\\\\,\\\\mathrm{km}$ ⑤ 한 걸음에 $5\\\\,\\\\mathrm{cm}$씩 이동하는 장난감 로봇이 $x$걸음 걸었을 때 걸은 거리 $y\\\\,\\\\mathrm{cm}$`,\n        choices: [],\n        answer: '2',\n        solution: `①($y=1300x$)과 ⑤($y=5x$)만 정비례 관계이므로 $2$개이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1823":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([1, 2]);\n      const x0 = 4, y0 = a * x0;\n      const fig = figCoord(9, [\n        { type: 'line', a },\n        { type: 'point', x: x0, y: y0, label: `(${x0}, ${y0})`, proj: true }\n      ]);\n      return {\n        stem: `다음 그림에서 점 $(${x0}, ${y0})$을 지나는 정비례 관계 $y=ax$의 상수 $a$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a),\n        solution: `$${y0}=${x0}a$이므로 $a=${a}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1824":"return (function() {\n                         \nconst _p_res = (function() {\nreturn {\n        stem: `다음 중 $y$가 $x$에 정비례하는 것의 개수를 구하시오. ① 내 나이 $x$살과 $2$살 어린 동생의 나이 $y$살 ② 길이가 $24\\\\,\\\\mathrm{cm}$인 양초가 $1$분에 $0.5\\\\,\\\\mathrm{cm}$씩 탈 때, 경과된 시간 $x$분과 남은 양초의 길이 $y\\\\,\\\\mathrm{cm}$ ③ 어느 음악 사이트에서 한 곡에 $500$원인 음악 $x$곡을 내려받을 때 지불 금액 $y$원 ④ 길이가 $80\\\\,\\\\mathrm{cm}$인 끈을 $x$개로 똑같이 나누었을 때 끈 한 개의 길이 $y\\\\,\\\\mathrm{cm}$ ⑤ 한 변의 길이가 $x\\\\,\\\\mathrm{cm}$인 정사각형의 둘레의 길이 $y\\\\,\\\\mathrm{cm}$`,\n        choices: [],\n        answer: '2',\n        solution: `③($y=500x$)과 ⑤($y=4x$)의 $2$개이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1825":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `원점을 지난다.`, ok: false },\n        { txt: `점 $(-3, -2)$를 지난다.`, ok: true },\n        { txt: `제$2$사분면과 제$4$사분면을 지난다.`, ok: false },\n        { txt: `$x$의 값이 커지면 $y$의 값은 작아진다.`, ok: false },\n        { txt: `그래프의 모양은 직선이다.`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 중 정비례 관계 $y=-\\\\dfrac{2}{3}x$의 그래프에 대한 설명으로 옳지 않은 것을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$x=-3$일 때 $y=2\\\\neq -2$이므로 점 $(-3, -2)$를 지나지 않는다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1826":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = -pick([1, 2, 3]);\n      const x0 = 2, y0 = a * x0;\n      const fig = figCoord(7, [\n        { type: 'line', a },\n        { type: 'point', x: x0, y: y0, label: `(${x0}, ${y0})`, proj: true }\n      ]);\n      return {\n        stem: `다음 그림에서 점 $(${x0}, ${y0})$을 지나는 정비례 관계 $y=ax$의 그래프가 나타내는 상수 $a$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a),\n        solution: `$${y0}=${x0}a$이므로 $a=${a}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1827":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = -pick([1, 2]);\n      const b = 4 * a;\n      return {\n        stem: `정비례 관계 $y=ax$의 그래프가 두 점 $(8, ${8*a})$, $(4, b)$를 지날 때, $ab$의 값을 구하시오. (단, $a$는 상수)`,\n        choices: [],\n        answer: String(a * b),\n        solution: `$a=${a}, b=${b}$이므로 $ab=${a * b}$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1828":"return (function() {\n                         \nconst _p_res = (function() {\nconst x1 = 24, y1 = 100, k = x1 * y1;\n      const x2 = pick([12, 16, 20]), y2 = k / x2;\n      return {\n        stem: `하프 소리의 주파수 $y\\\\,\\\\mathrm{Hz}$는 하프 줄의 길이 $x\\\\,\\\\mathrm{cm}$에 반비례한다. 하프 줄의 길이가 $${x1}\\\\,\\\\mathrm{cm}$일 때 주파수는 $${y1}\\\\,\\\\mathrm{Hz}$이다. 하프 줄의 길이가 $${x2}\\\\,\\\\mathrm{cm}$일 때 주파수를 구하시오.`,\n        choices: [],\n        answer: String(y2),\n        solution: `$xy=${k}$이므로 $x=${x2}$일 때 $y=\\\\dfrac{${k}}{${x2}}=${y2}$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1829":"return (function() {\n                         \nconst _p_res = (function() {\nconst x1 = -4, y1 = pick([2, 3]);\n      const a = x1 * y1;\n      const y2 = 4;\n      const b = a / y2;\n      if (b !== Math.floor(b)) return null;\n      return {\n        stem: `반비례 관계 $y=\\\\dfrac{a}{x}$의 그래프가 두 점 $(${x1}, ${y1})$, $(b, ${y2})$를 지날 때, $a+b$의 값을 구하시오. (단, $a$는 상수)`,\n        choices: [],\n        answer: String(a + b),\n        solution: `$a=${x1}\\\\times ${y1}=${a}$, $b=\\\\dfrac{${a}}{${y2}}=${b}$이므로 $a+b=${a + b}$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1830":"return (function() {\n                         \nconst _p_res = (function() {\nconst v1 = 36, p1 = 4, k = v1 * p1;\n      const v2 = pick([18, 24]), p2 = k / v2;\n      return {\n        stem: `같은 온도에서 기체의 부피 $y\\\\,\\\\mathrm{cm}^{3}$는 압력 $x$기압에 반비례한다. 어떤 기체의 부피가 $${v1}\\\\,\\\\mathrm{cm}^{3}$일 때 압력은 $${p1}$기압이다. 이 기체의 부피가 $${v2}\\\\,\\\\mathrm{cm}^{3}$일 때 압력을 구하시오.`,\n        choices: [],\n        answer: String(p2),\n        solution: `$xy=${k}$이므로 $y=${v2}$일 때 $x=\\\\dfrac{${k}}{${v2}}=${p2}$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1831":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `한 자루에 $800$원인 연필 $x$자루의 가격 $y$원`, ok: false },\n        { txt: `자동차가 시속 $x\\\\,\\\\mathrm{km}$로 $4$시간 동안 달린 거리 $y\\\\,\\\\mathrm{km}$`, ok: false },\n        { txt: `자연수 $x$의 $5$배보다 $2$ 작은 수 $y$`, ok: false },\n        { txt: `밑변의 길이가 $x\\\\,\\\\mathrm{cm}$이고 넓이가 $15\\\\,\\\\mathrm{cm}^{2}$인 삼각형의 높이 $y\\\\,\\\\mathrm{cm}$`, ok: true },\n        { txt: `$12000$원으로 $2000$원짜리 노트 $x$권을 사고 남은 거스름돈 $y$원`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 중 $y$가 $x$에 반비례하는 것을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$\\\\dfrac{1}{2}xy=15$, 즉 $y=\\\\dfrac{30}{x}$이므로 반비례하는 것은 ${CIRCLED[ansIdx]}이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1832":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `㉠, ㉡`, ok: false },\n        { txt: `㉠, ㉣`, ok: false },\n        { txt: `㉢, ㉤`, ok: true },\n        { txt: `㉢, ㉣`, ok: false },\n        { txt: `㉣, ㉤`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음은 $y=\\\\dfrac{a}{x}\\\\,(a\\\\neq 0)$의 그래프에 대한 설명이다. 옳은 설명만 묶은 것을 고르시오. ㉠ $y$는 $x$에 정비례한다. ㉡ 원점을 지난다. ㉢ 점 $(4, \\\\dfrac{a}{4})$를 지난다. ㉣ $a<0$이면 제$1$사분면과 제$3$사분면을 지난다. ㉤ $a>0$이면 각 사분면에서 $x$의 값이 증가할 때 $y$의 값은 감소한다.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `㉢, ㉤만 옳은 설명이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1833":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([6, 9, 12]);\n      const area = 4 * a;\n      const fig = figCoord(6, [\n        { type: 'hyper', k: 6 },\n        { type: 'poly', pts: [[-3, 2], [-3, -2], [3, -2], [3, 2]] },\n        { type: 'point', x: 3, y: 2, label: 'A' },\n        { type: 'point', x: -3, y: -2, label: 'C' }\n      ], { noNumbers: true });\n      const wrongs = shuffle([6, 8, 9, 10, 12, 15].filter(v => v !== a)).slice(0, 4);\n      const items = shuffle([{ v: a, ok: true }, ...wrongs.map(v => ({ v, ok: false }))]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 그림과 같이 $x$좌표가 각각 $3$, $-3$인 점 $A$, $C$가 반비례 관계 $y=\\\\dfrac{a}{x}$의 그래프 위에 있다. 각 변이 좌표축과 평행한 직사각형 $ABCD$의 넓이가 $${area}$일 때, 상수 $a$의 값을 고르시오.`,\n        choices: items.map(x => `$${x.v}$`),\n        answer: CIRCLED[ansIdx],\n        solution: `직사각형의 넓이는 $4a$이므로 $4a=${area}$에서 $a=${a}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1834":"return (function() {\n                         \nconst _p_res = (function() {\nreturn {\n        stem: `다음 식 중 $y$가 $x$에 정비례하는 식의 개수를 구하시오. $y=-3x$, $xy=6$, $y=2x+1$, $y=\\\\dfrac{1}{2}x$, $y=-\\\\dfrac{4}{x}$.`,\n        choices: [],\n        answer: '2',\n        solution: `$y=-3x$와 $y=\\\\dfrac{1}{2}x$만 정비례하므로 $2$개이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1835":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = -pick([2, 3, 4]);\n      const x1 = 5, y1 = a * x1;\n      const x2 = -6, y2 = a * x2;\n      return {\n        stem: `$y$가 $x$에 정비례하고 $x=${x1}$일 때 $y=${y1}$이다. $x=${x2}$일 때 $y$의 값을 구하시오.`,\n        choices: [],\n        answer: String(y2),\n        solution: `$y=${a}x$이므로 $x=${x2}$일 때 $y=${y2}$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1836":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = 2, b = -6;\n      const ans = a - b;\n      const wrongs = shuffle([5, 6, 7, 9]);\n      const items = shuffle([{ v: ans, ok: true }, ...wrongs.map(v => ({ v, ok: false }))]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `정비례 관계 $y=\\\\dfrac{1}{2}x$의 그래프가 두 점 $(4, a)$, $(b, -3)$을 지날 때, $a-b$의 값을 고르시오.`,\n        choices: items.map(x => `$${x.v}$`),\n        answer: CIRCLED[ansIdx],\n        solution: `$a=2, b=-6$이므로 $a-b=2-(-6)=8$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1837":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick([2, 3, 4]), q = pick([3, 5]);\n      if (p === q) return null;\n      const items = shuffle([\n        { txt: `$-2$`, ok: false },\n        { txt: `$-1$`, ok: false },\n        { txt: `$0$`, ok: true },\n        { txt: `$1$`, ok: false },\n        { txt: `$2$`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `정비례 관계 $y=\\\\dfrac{${p}}{${q}}x$의 그래프가 점 $(a, b)$를 지날 때, $${p}a-${q}b$의 값을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$b=\\\\dfrac{${p}}{${q}}a$이므로 $${p}a-${q}b=0$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1838":"return (function() {\n                         \nconst _p_res = (function() {\nconst x0 = -4, y0 = pick([4, 6]);\n      const a = x0 * y0;\n      const fig = figCoord(7, [\n        { type: 'hyper', k: a },\n        { type: 'point', x: x0, y: y0, label: `(${x0}, ${y0})`, proj: true }\n      ]);\n      return {\n        stem: `다음 그림에서 점 $(${x0}, ${y0})$을 지나는 반비례 관계 $y=\\\\dfrac{a}{x}$의 그래프가 나타내는 상수 $a$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a),\n        solution: `$a=${x0}\\\\times ${y0}=${a}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1839":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = -12, b = 1;\n      return {\n        stem: `반비례 관계 $y=\\\\dfrac{a}{x}$의 그래프가 두 점 $(-4, 3)$, $(-12, b)$를 지날 때, $a+b$의 값을 구하시오. (단, $a$는 상수)`,\n        choices: [],\n        answer: String(a + b),\n        solution: `$a=-12, b=1$이므로 $a+b=-11$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1840":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = -pick([3, 4, 5]);\n      const x0 = 2, y0 = a * x0;\n      const items = shuffle([\n        { txt: `$y=${y0}x$`, ok: false },\n        { txt: `$y=${a}x$`, ok: true },\n        { txt: `$y=${-a}x$`, ok: false },\n        { txt: `$y=\\\\dfrac{${-y0}}{x}$`, ok: false },\n        { txt: `$y=\\\\dfrac{${a}}{x}$`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `$y$가 $x$에 정비례하고 $x=${x0}$일 때 $y=${y0}$이다. $y$를 $x$에 대한 식으로 나타낸 것을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$${y0}=${x0}a$에서 $a=${a}$이므로 $y=${a}x$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1841":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `한 개에 $1500$원인 공책 $x$권의 가격 $y$원`, ok: true },\n        { txt: `한 변의 길이가 $x\\\\,\\\\mathrm{cm}$인 정사각형의 넓이 $y\\\\,\\\\mathrm{cm}^{2}$`, ok: false },\n        { txt: `자연수 $x$보다 $3$ 더 큰 수 $y$`, ok: false },\n        { txt: `가로의 길이가 $x\\\\,\\\\mathrm{cm}$, 넓이가 $12\\\\,\\\\mathrm{cm}^{2}$인 직사각형의 세로의 길이 $y\\\\,\\\\mathrm{cm}$`, ok: false },\n        { txt: `물 $6\\\\,\\\\mathrm{L}$를 $x$명이 똑같이 나누어 마실 때 $1$명이 마시는 물의 양 $y\\\\,\\\\mathrm{L}$`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 중 $y$가 $x$에 정비례하는 것을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$y=1500x$이므로 정비례하는 것은 ${CIRCLED[ansIdx]}이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1842":"return (function() {\n                         \nconst _p_res = (function() {\nreturn {\n        stem: `$y=\\\\dfrac{x}{a}\\\\,(a\\\\neq 0)$의 그래프에 대한 다음 설명 중 옳은 설명의 개수를 구하시오. ㄱ. 원점을 지나는 직선이다. ㄴ. 점 $(2, a)$를 지난다. ㄷ. $x$와 $y$는 반비례 관계이다. ㄹ. $a>0$이면 제$1$사분면과 제$3$사분면을 지난다. ㅁ. 그래프 위의 점의 $x$좌표와 $y$좌표의 곱은 항상 $a$이다.`,\n        choices: [],\n        answer: '2',\n        solution: `ㄱ과 ㄹ만 옳으므로 $2$개이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1843":"return (function() {\n                         \nconst _p_res = (function() {\nconst fig = figCoord(5, [\n        { type: 'line', a: 1 },\n        { type: 'line', a: 0.75, color: '#dc2626' },\n        { type: 'point', x: 3.5, y: 3.5, label: 'y=x' },\n        { type: 'point', x: 4, y: 3, label: 'y=ax' }\n      ]);\n      const items = shuffle([\n        { txt: `$-2$`, ok: false },\n        { txt: `$-\\\\dfrac{1}{3}$`, ok: false },\n        { txt: `$\\\\dfrac{3}{4}$`, ok: true },\n        { txt: `$\\\\dfrac{4}{3}$`, ok: false },\n        { txt: `$2$`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 그림에서 $y=ax$의 그래프가 제$1, 3$사분면을 지나고 $y=x$보다 $x$축에 더 가까울 때, 상수 $a$의 값이 될 수 있는 것을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$0<a<1$이어야 하므로 가능한 값은 $\\\\dfrac{3}{4}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1844":"return (function() {\n                         \nconst _p_res = (function() {\nconst y0 = -pick([6, 12]);\n      const xA = y0 / 3, xB = y0 / -2;\n      const base = xB - xA;\n      const area = (base * (-y0)) / 2;\n      const fig = figCoord(14, [\n        { type: 'line', a: 3 },\n        { type: 'line', a: -2, color: '#dc2626' },\n        { type: 'poly', pts: [[0, 0], [xA, y0], [xB, y0]] },\n        { type: 'point', x: xA, y: y0, label: 'A' },\n        { type: 'point', x: xB, y: y0, label: 'B' }\n      ], { step: 4 });\n      return {\n        stem: `다음 그림과 같이 두 점 $A$, $B$가 각각 정비례 관계 $y=3x$, $y=-2x$의 그래프 위의 점이고 두 점의 $y$좌표가 모두 $${y0}$일 때, 삼각형 $OAB$의 넓이를 구하시오. (단, $O$는 원점이다.)`,\n        choices: [],\n        answer: String(area),\n        solution: `$A(${xA}, ${y0}), B(${xB}, ${y0})$이므로 $AB=${base}$, 높이 $${-y0}$이고 넓이는 $\\\\dfrac{1}{2}\\\\times ${base}\\\\times ${-y0}=${area}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1845":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = 16;\n      const a = 16, b = 4;\n      const fig = figTableHTML(['$x$', '1', 'b', '8', '16'], [['$y$', 'a', '4', '2', '1']]);\n      return {\n        stem: `다음 표에서 $y$가 $x$에 반비례할 때, $\\\\dfrac{a}{b}$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a / b),\n        solution: `$xy=16$이므로 $a=16, b=4$이고 $\\\\dfrac{a}{b}=4$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1846":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = 15;\n      const fig = figCoord(7, [\n        { type: 'hyper', k: a },\n        { type: 'point', x: 5, y: 3, label: '(5, 3)', proj: true }\n      ]);\n      const items = shuffle([\n        { txt: `$(-1, 12)$`, ok: false },\n        { txt: `$(2, 6)$`, ok: false },\n        { txt: `$(3, 5)$`, ok: true },\n        { txt: `$(-3, 5)$`, ok: false },\n        { txt: `$(-5, 3)$`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 그림에서 점 $(5, 3)$을 지나는 반비례 관계 $y=\\\\dfrac{a}{x}$의 그래프 위에 있는 점의 좌표를 고르시오. (단, $a$는 상수)`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$a=5\\\\times 3=15$이므로 $xy=15$를 만족하는 점은 $(3, 5)$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1847":"return (function() {\n                         \nconst _p_res = (function() {\nconst area = pick([10, 12, 16]);\n      const fig = figCoord(5, [\n        { type: 'hyper', k: 4 },\n        { type: 'poly', pts: [[0, 0], [2, 0], [2, 2], [0, 2]] },\n        { type: 'point', x: 2, y: 2, label: 'P' },\n        { type: 'point', x: 2, y: 0, label: 'Q', dx: 4, dy: 12 },\n        { type: 'point', x: 0, y: 2, label: 'R', dx: -14, dy: 4 }\n      ], { noNumbers: true });\n      const wrongs = shuffle([4, 8, 10, 12, 14, 16, 20].filter(v => v !== area)).slice(0, 4);\n      const items = shuffle([{ v: area, ok: true }, ...wrongs.map(v => ({ v, ok: false }))]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 그림과 같이 점 $P$가 반비례 관계 $y=\\\\dfrac{${area}}{x}$의 그래프 위의 점일 때, 사각형 $OQPR$의 넓이를 고르시오. (단, $O$는 원점이고 점 $P$는 제$1$사분면 위의 점이다.)`,\n        choices: items.map(x => `$${x.v}$`),\n        answer: CIRCLED[ansIdx],\n        solution: `직사각형 $OQPR$의 넓이는 $xy=${area}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1848":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `$a<0$이면 제$2$사분면과 제$4$사분면을 지난다.`, ok: false },\n        { txt: `원점을 지나지 않는다.`, ok: false },\n        { txt: `한 쌍의 곡선이다.`, ok: false },\n        { txt: `$|a|$가 클수록 좌표축에 가까워진다.`, ok: true },\n        { txt: `그래프 위의 점의 $x$좌표와 $y$좌표의 곱은 항상 $a$이다.`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 중 반비례 관계 $y=\\\\dfrac{a}{x}$의 그래프에 대한 설명으로 옳지 않은 것을 고르시오. (단, $a\\\\neq 0$)`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$|a|$가 클수록 원점에서 멀어지므로 좌표축에서 멀어진다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1849":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = -32, b = 4;\n      const ans = a + b;\n      const wrongs = shuffle([-36, -32, -24, -20]);\n      const items = shuffle([{ v: ans, ok: true }, ...wrongs.map(v => ({ v, ok: false }))]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `반비례 관계 $y=\\\\dfrac{a}{x}$의 그래프가 두 점 $(-4, 8)$, $(b, -8)$을 지날 때, $a+b$의 값을 고르시오. (단, $a\\\\neq 0$)`,\n        choices: items.map(x => `$${x.v}$`),\n        answer: CIRCLED[ansIdx],\n        solution: `$a=(-4)\\\\times 8=-32$, $b=\\\\dfrac{-32}{-8}=4$이므로 $a+b=-28$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1850":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = -6;\n      const fig = figCoord(6, [\n        { type: 'hyper', k: a },\n        { type: 'point', x: -2, y: 3, label: '(-2, 3)', proj: true }\n      ]);\n      const items = shuffle([\n        { txt: `$(2, -2)$`, ok: false },\n        { txt: `$(3, -2)$`, ok: true },\n        { txt: `$(-2, -3)$`, ok: false },\n        { txt: `$(-3, 3)$`, ok: false },\n        { txt: `$(6, -2)$`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 그림에서 점 $(-2, 3)$을 지나는 반비례 관계 $y=\\\\dfrac{a}{x}$의 그래프 위에 있는 점의 좌표를 고르시오. (단, $a$는 상수)`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$a=-6$이므로 $xy=-6$을 만족하는 점은 $(3, -2)$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1851":"return (function() {\n                         \nconst _p_res = (function() {\nconst area = pick([15, 20, 25]);\n      const fig = figCoord(5, [\n        { type: 'hyper', k: 4 },\n        { type: 'poly', pts: [[0, 0], [2, 0], [2, 2], [0, 2]] },\n        { type: 'point', x: 2, y: 2, label: 'P' },\n        { type: 'point', x: 2, y: 0, label: 'Q', dx: 4, dy: 12 },\n        { type: 'point', x: 0, y: 2, label: 'R', dx: -14, dy: 4 }\n      ], { noNumbers: true });\n      return {\n        stem: `다음 그림과 같이 점 $P$가 반비례 관계 $y=\\\\dfrac{${area}}{x}$의 그래프 위에 있을 때, 사각형 $OQPR$의 넓이를 구하시오. (단, $O$는 원점이고 $P$는 제$1$사분면 위의 점이다.)`,\n        choices: [],\n        answer: String(area),\n        solution: `사각형 $OQPR$의 넓이는 $xy=${area}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1852":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([3, 4]);\n      const panels = [\n        { ok: true, range: 5, items: [{ type: 'line', a }, { type: 'point', x: 1, y: a, label: `(1,${a})` }] },\n        { ok: false, range: 5, items: [{ type: 'line', a: -a }, { type: 'point', x: 1, y: -a, label: `(1,${-a})` }] },\n        { ok: false, range: 5, items: [{ type: 'line', a: 1/a }] },\n        { ok: false, range: 5, items: [{ type: 'line', a: -1/a }] },\n        { ok: false, range: 5, items: [{ type: 'hyper', k: a }] }\n      ];\n      const sh = shuffle(panels);\n      const ansIdx = sh.findIndex(p => p.ok);\n      const fig = figFiveCoordPanels(sh);\n      return {\n        stem: `다음 그림 중 정비례 관계 $y=${a}x$의 그래프를 바르게 나타낸 것을 고르시오.`,\n        choices: ['그래프 ①', '그래프 ②', '그래프 ③', '그래프 ④', '그래프 ⑤'],\n        answer: CIRCLED[ansIdx],\n        solution: `원점과 점 $(1, ${a})$를 지나는 직선은 ${CIRCLED[ansIdx]}이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1853":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `점 $(2, 2a)$를 지난다.`, ok: false },\n        { txt: `한 쌍의 매끄러운 곡선이다.`, ok: true },\n        { txt: `$a>0$일 때 제$1$사분면과 제$3$사분면을 지난다.`, ok: false },\n        { txt: `$a<0$일 때 제$2$사분면과 제$4$사분면을 지난다.`, ok: false },\n        { txt: `$a>0$일 때 $x$의 값이 증가하면 $y$의 값도 증가한다.`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `정비례 관계 $y=ax\\\\,(a\\\\neq 0)$의 그래프에 대한 다음 설명 중 옳지 않은 것을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `정비례 관계의 그래프는 원점을 지나는 직선이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1854":"return (function() {\n                         \nconst _p_res = (function() {\nreturn {\n        stem: `$1$분마다 $9\\\\,\\\\mathrm{L}$의 물을 받을 때 $x$분 동안 받은 물의 양을 $y\\\\,\\\\mathrm{L}$라 한다. 초콜릿 $48$개를 학생 $x$명에게 똑같이 나누어 줄 때 한 사람이 받는 초콜릿 수를 $y$개라 한다. 아이스크림 한 개가 $600$원일 때 $x$개의 값을 $y$원이라 한다. $y$가 $x$에 정비례하는 경우는 몇 개인지 구하시오.`,\n        choices: [],\n        answer: '2',\n        solution: `물의 양($y=9x$)과 아이스크림 값($y=600x$)의 $2$개이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1855":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `오른쪽 아래로 향하는 직선이다.`, ok: false },\n        { txt: `$x$가 증가하면 $y$는 감소한다.`, ok: false },\n        { txt: `점 $(4, 1)$을 지난다.`, ok: true },\n        { txt: `제$2$사분면과 제$4$사분면을 지난다.`, ok: false },\n        { txt: `원점에 대칭인 한 쌍의 매끄러운 곡선이다.`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 중 정비례 관계 $y=\\\\dfrac{1}{4}x$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$x=4$일 때 $y=1$이므로 점 $(4, 1)$을 지난다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1856":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = pick([2, 3]);\n      const panels = [\n        { ok: true, range: 5, items: [{ type: 'line', a }, { type: 'point', x: 1, y: a, label: `(1,${a})` }] },\n        { ok: false, range: 5, items: [{ type: 'line', a: -a }, { type: 'point', x: 1, y: -a, label: `(1,${-a})` }] },\n        { ok: false, range: 5, items: [{ type: 'line', a: 1/a }] },\n        { ok: false, range: 5, items: [{ type: 'line', a: -1/a }] },\n        { ok: false, range: 5, items: [{ type: 'hyper', k: a }] }\n      ];\n      const sh = shuffle(panels);\n      const ansIdx = sh.findIndex(p => p.ok);\n      const fig = figFiveCoordPanels(sh);\n      return {\n        stem: `다음 그림에서 정비례 관계 $y=${a}x$의 그래프를 바르게 나타낸 것을 고르시오.`,\n        choices: ['그래프 ①', '그래프 ②', '그래프 ③', '그래프 ④', '그래프 ⑤'],\n        answer: CIRCLED[ansIdx],\n        solution: `원점과 점 $(1, ${a})$를 지나는 직선은 ${CIRCLED[ansIdx]}이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1857":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `점 $(2, \\\\dfrac{a}{2})$를 지난다.`, ok: false },\n        { txt: `한 쌍의 매끄러운 곡선이다.`, ok: false },\n        { txt: `$a>0$일 때 제$1$사분면과 제$3$사분면을 지난다.`, ok: false },\n        { txt: `$a<0$일 때 제$2$사분면과 제$4$사분면을 지난다.`, ok: false },\n        { txt: `$a>0$일 때 각 사분면에서 $x$의 값이 증가하면 $y$의 값도 증가한다.`, ok: true }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `반비례 관계 $y=\\\\dfrac{a}{x}\\\\,(a\\\\neq 0)$의 그래프에 대한 다음 설명 중 옳지 않은 것을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$a>0$일 때 각 사분면에서 $x$가 증가하면 $y$는 감소한다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1858":"return (function() {\n                         \nconst _p_res = (function() {\nconst p = pick([4, 6, 8]), v = pick([18, 24, 30]);\n      const k = p * v;\n      const items = shuffle([\n        { txt: `$y=${v/p}x$`, ok: false },\n        { txt: `$y=${v}x$`, ok: false },\n        { txt: `$y=\\\\dfrac{${k}}{x}$`, ok: true },\n        { txt: `$y=\\\\dfrac{${v}}{x}$`, ok: false },\n        { txt: `$y=\\\\dfrac{${p}}{x}$`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `온도가 일정할 때 기체의 부피는 압력에 반비례한다. 압력이 $${p}$기압일 때 부피가 $${v}\\\\,\\\\mathrm{cm}^{3}$인 기체가 있다. 이 기체의 압력을 $x$기압, 부피를 $y\\\\,\\\\mathrm{cm}^{3}$라 할 때, $x$와 $y$ 사이의 관계식을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$xy=${p}\\\\times ${v}=${k}$이므로 $y=\\\\dfrac{${k}}{x}$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1859":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `ㄱ`, ok: false },\n        { txt: `ㄱ, ㄴ`, ok: false },\n        { txt: `ㄷ`, ok: true },\n        { txt: `ㄱ, ㄷ`, ok: false },\n        { txt: `ㄴ, ㄷ`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 중 $y$가 $x$에 반비례하는 것을 고르시오. ㄱ. 책을 하루에 $40$쪽씩 읽을 때 $x$일 동안 읽은 책의 총 쪽수 $y$쪽 ㄴ. $1\\\\,\\\\mathrm{L}$의 휘발유로 $15\\\\,\\\\mathrm{km}$를 달릴 수 있을 때 $x\\\\,\\\\mathrm{L}$로 달릴 수 있는 거리 $y\\\\,\\\\mathrm{km}$ ㄷ. 넓이가 $24\\\\,\\\\mathrm{cm}^{2}$인 삼각형의 밑변의 길이 $x\\\\,\\\\mathrm{cm}$와 높이 $y\\\\,\\\\mathrm{cm}$`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `ㄷ은 $\\\\dfrac{1}{2}xy=24$, 즉 $y=\\\\dfrac{48}{x}$이므로 반비례한다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1860":"return (function() {\n                         \nconst _p_res = (function() {\nconst panels = [\n        { ok: true, range: 5, items: [{ type: 'hyper', k: -6 }, { type: 'point', x: -2, y: 3, label: '(-2,3)' }] },\n        { ok: false, range: 5, items: [{ type: 'hyper', k: 6 }, { type: 'point', x: 2, y: 3, label: '(2,3)' }] },\n        { ok: false, range: 5, items: [{ type: 'line', a: -1.5 }] },\n        { ok: false, range: 5, items: [{ type: 'line', a: 1.5 }] },\n        { ok: false, range: 5, items: [{ type: 'hyper', k: -2 }] }\n      ];\n      const sh = shuffle(panels);\n      const ansIdx = sh.findIndex(p => p.ok);\n      const fig = figFiveCoordPanels(sh);\n      return {\n        stem: `다음 중 반비례 관계 $y=-\\\\dfrac{6}{x}$의 그래프를 바르게 나타낸 것을 고르시오.`,\n        choices: ['그래프 ①', '그래프 ②', '그래프 ③', '그래프 ④', '그래프 ⑤'],\n        answer: CIRCLED[ansIdx],\n        solution: `제$2, 4$사분면을 지나며 점 $(-2, 3)$을 지나는 쌍곡선은 ${CIRCLED[ansIdx]}이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1861":"return (function() {\n                         \nconst _p_res = (function() {\nconst x0 = pick([7, 8]), y0 = pick([6, 7]);\n      const a = x0 * y0;\n      const fig = figCoord(10, [\n        { type: 'hyper', k: a },\n        { type: 'point', x: x0, y: y0, label: `(${x0}, ${y0})`, proj: true }\n      ]);\n      return {\n        stem: `다음 그림에서 점 $(${x0}, ${y0})$을 지나는 반비례 관계 $y=\\\\dfrac{a}{x}$의 그래프를 보고, $a$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a),\n        solution: `$a=${x0}\\\\times ${y0}=${a}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1862":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `ㄱ`, ok: true },\n        { txt: `ㄱ, ㄴ`, ok: false },\n        { txt: `ㄷ`, ok: false },\n        { txt: `ㄱ, ㄷ`, ok: false },\n        { txt: `ㄴ, ㄷ`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 중 $y$가 $x$에 반비례하는 것을 고르시오. ㄱ. $120\\\\,\\\\mathrm{m}$의 거리를 분당 $x\\\\,\\\\mathrm{m}$의 속력으로 걸을 때 걸리는 시간 $y$분 ㄴ. 미술관 관람료가 한 명당 $2500$원일 때, $x$명의 총 관람료 $y$원 ㄷ. 한 문항의 배점이 $4$점인 시험에서 $x$문제 맞혔을 때의 점수 $y$점`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `ㄱ은 $xy=120$이므로 반비례한다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1863":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([2, 3]);\n      const a = 2 * k, b = 8 * k;\n      const fig = figTableHTML(['$x$', '2', '4', '8'], [['$y$', 'a', String(4*k), 'b']]);\n      return {\n        stem: `다음 표에서 $x$와 $y$가 정비례할 때, $b-a$의 값을 구하시오.`,\n        choices: [],\n        answer: String(b - a),\n        solution: `$y=${k}x$이므로 $a=${a}, b=${b}$이고 $b-a=${b - a}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1864":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = -32;\n      const a = k / 4, b = k / -8;\n      return {\n        stem: `$x$와 $y$가 반비례하고 $x=2$일 때 $y=-16$이다. $x=4$일 때 $y=a$이고 $x=b$일 때 $y=-8$이라 할 때, $a+b$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a + b),\n        solution: `$xy=-32$이므로 $a=-8, b=4$이고 $a+b=-4$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1865":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `$y=2x$`, ok: true },\n        { txt: `$y=\\\\dfrac{3}{2}x$`, ok: false },\n        { txt: `$y=\\\\dfrac{2}{3}x$`, ok: false },\n        { txt: `$y=\\\\dfrac{4}{x}$`, ok: false },\n        { txt: `$y=-2x$`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `물체의 그림자 길이는 물체의 길이에 정비례한다. 길이가 $1.2\\\\,\\\\mathrm{m}$인 막대를 지면과 수직으로 세웠을 때 그림자의 길이가 $2.4\\\\,\\\\mathrm{m}$였다. 길이가 $x\\\\,\\\\mathrm{m}$인 막대의 그림자 길이를 $y\\\\,\\\\mathrm{m}$라 할 때, $x$와 $y$ 사이의 관계식을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `그림자의 길이는 물체 길이의 $2$배이므로 $y=2x$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1866":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = 24;\n      const v2 = pick([3, 4, 6]);\n      const ans = k / v2;\n      const wrongs = shuffle([5, 6, 7, 9, 10].filter(v => v !== ans)).slice(0, 4);\n      const items = shuffle([{ v: ans, ok: true }, ...wrongs.map(v => ({ v, ok: false }))]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `일정한 온도에서 기체의 부피 $y\\\\,\\\\mathrm{mL}$와 압력 $x$기압은 반비례한다. 압력이 $12$기압일 때 부피가 $2\\\\,\\\\mathrm{mL}$라면 부피가 $${v2}\\\\,\\\\mathrm{mL}$일 때 압력을 고르시오.`,\n        choices: items.map(x => `$${x.v}$기압`),\n        answer: CIRCLED[ansIdx],\n        solution: `$xy=24$이므로 $y=${v2}$일 때 $x=\\\\dfrac{24}{${v2}}=${ans}$(기압)이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1867":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `$3.1\\\\,\\\\mathrm{m}$`, ok: false },\n        { txt: `$3.2\\\\,\\\\mathrm{m}$`, ok: false },\n        { txt: `$3.25\\\\,\\\\mathrm{m}$`, ok: true },\n        { txt: `$3.3\\\\,\\\\mathrm{m}$`, ok: false },\n        { txt: `$3.5\\\\,\\\\mathrm{m}$`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `물체의 그림자 길이는 물체의 길이에 정비례한다. 길이가 $2\\\\,\\\\mathrm{m}$인 막대의 그림자 길이가 $2.6\\\\,\\\\mathrm{m}$일 때, 길이가 $2.5\\\\,\\\\mathrm{m}$인 막대의 그림자 길이를 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$y=1.3x$이므로 $x=2.5$일 때 $y=1.3\\\\times 2.5=3.25\\\\,\\\\mathrm{m}$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1868":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `ㄱ, ㄴ`, ok: false },\n        { txt: `ㄴ, ㄷ`, ok: false },\n        { txt: `ㄱ, ㄹ`, ok: false },\n        { txt: `ㄴ, ㄷ, ㄹ`, ok: true },\n        { txt: `ㄱ, ㄴ, ㄷ, ㄹ`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 설명 중 $x$와 $y$가 반비례하는 것을 모두 묶은 것을 고르시오. ㄱ. 사슴 $x$마리의 총 다리 수는 $y$개이다. ㄴ. 집에서 $72\\\\,\\\\mathrm{km}$ 떨어진 할머니 댁까지 시속 $x\\\\,\\\\mathrm{km}$로 갈 때 $y$시간이 걸린다. ㄷ. 넓이가 $90\\\\,\\\\mathrm{cm}^{2}$인 평행사변형의 밑변이 $x\\\\,\\\\mathrm{cm}$일 때 높이가 $y\\\\,\\\\mathrm{cm}$이다. ㄹ. $1$분당 $x$자를 입력할 때 $240$자를 입력하는 데 걸리는 시간이 $y$분이다.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `ㄱ은 $y=4x$(정비례)이고 ㄴ, ㄷ, ㄹ은 $xy=\\\\text{상수}$이므로 반비례한다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1869":"return (function() {\n                         \nconst _p_res = (function() {\nconst panels = [\n        { ok: true, range: 5, items: [{ type: 'line', a: 3/2 }, { type: 'point', x: 2, y: 3, label: '(2,3)' }] },\n        { ok: false, range: 5, items: [{ type: 'line', a: -3/2 }, { type: 'point', x: 2, y: -3, label: '(2,-3)' }] },\n        { ok: false, range: 5, items: [{ type: 'line', a: 2/3 }, { type: 'point', x: 3, y: 2, label: '(3,2)' }] },\n        { ok: false, range: 5, items: [{ type: 'line', a: -2/3 }] },\n        { ok: false, range: 5, items: [{ type: 'hyper', k: 6 }] }\n      ];\n      const sh = shuffle(panels);\n      const ansIdx = sh.findIndex(p => p.ok);\n      const fig = figFiveCoordPanels(sh);\n      return {\n        stem: `다음 그림에서 정비례 관계 $y=\\\\dfrac{3}{2}x$의 그래프로 옳은 것을 고르시오.`,\n        choices: ['그래프 ①', '그래프 ②', '그래프 ③', '그래프 ④', '그래프 ⑤'],\n        answer: CIRCLED[ansIdx],\n        solution: `원점과 점 $(2, 3)$을 지나는 직선은 ${CIRCLED[ansIdx]}이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1870":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = -pick([2, 3, 4]);\n      const fig = figCoord(6, [\n        { type: 'line', a },\n        { type: 'point', x: 1, y: a, label: `(1, ${a})`, proj: true }\n      ]);\n      return {\n        stem: `다음 그림에서 점 $(1, ${a})$를 지나는 정비례 관계 $y=ax\\\\,(a\\\\neq 0)$의 그래프를 나타내었다. 상수 $a$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a),\n        solution: `$${a}=1\\\\cdot a$이므로 $a=${a}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1871":"return (function() {\n                         \nconst _p_res = (function() {\nreturn {\n        stem: `다음은 정비례 관계 $y=-\\\\dfrac{3}{4}x$의 그래프에 대한 설명이다. 옳은 설명의 개수를 구하시오. ㉠ 원점을 지나는 직선이다. ㉡ 점 $(-8, -6)$을 지난다. ㉢ $x$의 값이 증가하면 $y$의 값도 증가한다. ㉣ 제$1$사분면과 제$3$사분면을 지난다. ㉤ 오른쪽 아래로 향하는 직선이다.`,\n        choices: [],\n        answer: '2',\n        solution: `㉠과 ㉤만 옳으므로 $2$개이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1872":"return (function() {\n                         \nconst _p_res = (function() {\nreturn {\n        stem: `상수 $a$에 대하여 정비례 관계 $y=ax\\\\,(a\\\\neq 0)$의 그래프가 점 $(-3, 18)$을 지난다. 다음 점 중 이 그래프 위에 있지 않은 점의 개수를 구하시오. ㉠ $(1, 6)$ ㉡ $(2, 12)$ ㉢ $(-4, 24)$ ㉣ $(4, -24)$ ㉤ $(-5, 30)$`,\n        choices: [],\n        answer: '2',\n        solution: `$y=-6x$이므로 위에 있지 않은 점은 ㉠, ㉡의 $2$개이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1873":"return (function() {\n                         \nconst _p_res = (function() {\nreturn {\n        stem: `다음 중 두 변수 $x$와 $y$ 사이에 반비례 관계가 있는 식의 개수를 구하시오. ㉠ $x+y=4$ ㉡ $x-y=3$ ㉢ $y=5x$ ㉣ $y=-\\\\dfrac{3}{x}$ ㉤ $xy=9$`,\n        choices: [],\n        answer: '2',\n        solution: `㉣, ㉤만 반비례 관계이므로 $2$개이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1874":"return (function() {\n                         \nconst _p_res = (function() {\nconst panels = [\n        { ok: true, range: 6, items: [{ type: 'hyper', k: 8 }, { type: 'point', x: 2, y: 4, label: '(2,4)' }] },\n        { ok: false, range: 6, items: [{ type: 'hyper', k: -8 }, { type: 'point', x: 2, y: -4, label: '(2,-4)' }] },\n        { ok: false, range: 6, items: [{ type: 'line', a: 2 }] },\n        { ok: false, range: 6, items: [{ type: 'line', a: -2 }] },\n        { ok: false, range: 6, items: [{ type: 'hyper', k: 2 }, { type: 'point', x: 2, y: 1, label: '(2,1)' }] }\n      ];\n      const sh = shuffle(panels);\n      const ansIdx = sh.findIndex(p => p.ok);\n      const fig = figFiveCoordPanels(sh);\n      return {\n        stem: `다음 그림에서 반비례 관계 $y=\\\\dfrac{8}{x}$의 그래프로 옳은 것을 고르시오.`,\n        choices: ['그래프 ①', '그래프 ②', '그래프 ③', '그래프 ④', '그래프 ⑤'],\n        answer: CIRCLED[ansIdx],\n        solution: `제$1, 3$사분면을 지나며 점 $(2, 4)$를 지나는 쌍곡선은 ${CIRCLED[ansIdx]}이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1875":"return (function() {\n                         \nconst _p_res = (function() {\nconst x0 = 3, y0 = pick([4, 6]);\n      const a = x0 * y0;\n      const fig = figCoord(7, [\n        { type: 'hyper', k: a },\n        { type: 'point', x: x0, y: y0, label: `(${x0}, ${y0})`, proj: true }\n      ]);\n      return {\n        stem: `다음 그림에서 점 $(${x0}, ${y0})$을 지나는 반비례 관계 $y=\\\\dfrac{a}{x}\\\\,(a\\\\neq 0)$의 그래프를 나타내었다. 상수 $a$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a),\n        solution: `$a=${x0}\\\\times ${y0}=${a}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1876":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = 12, b = -4;\n      return {\n        stem: `반비례 관계 $y=\\\\dfrac{a}{x}\\\\,(a\\\\neq 0)$의 그래프가 두 점 $(4, 3)$, $(b, -3)$을 지난다. $a-b$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a - b),\n        solution: `$a=12, b=-4$이므로 $a-b=12-(-4)=16$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1877":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `$y=-4x$`, ok: false },\n        { txt: `$y=-\\\\dfrac{1}{4}x$`, ok: false },\n        { txt: `$y=2x$`, ok: false },\n        { txt: `$y=4x$`, ok: false },\n        { txt: `$y=5x$`, ok: true }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 중 정비례 관계를 그래프로 나타내었을 때 $y$축에 가장 가까운 것을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$|a|$가 가장 큰 $y=5x$의 그래프가 $y$축에 가장 가깝다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1878":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = -pick([2, 3]);\n      const x0 = -2, y0 = a * x0;\n      const fig = figCoord(7, [\n        { type: 'line', a },\n        { type: 'point', x: x0, y: y0, label: `(${x0}, ${y0})`, proj: true }\n      ]);\n      return {\n        stem: `다음 그림에서 점 $(${x0}, ${y0})$을 지나는 정비례 관계 $y=ax\\\\,(a\\\\neq 0)$의 그래프가 주어질 때, 상수 $a$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a),\n        solution: `$a=\\\\dfrac{${y0}}{${x0}}=${a}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1879":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `오른쪽 위로 향하는 직선이다.`, ok: false },\n        { txt: `원점을 지나는 직선이다.`, ok: false },\n        { txt: `점 $(-3, -1)$을 지난다.`, ok: false },\n        { txt: `제$2$사분면과 제$4$사분면을 지난다.`, ok: true },\n        { txt: `$x$의 값이 증가하면 $y$의 값도 증가한다.`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 중 정비례 관계 $y=\\\\dfrac{1}{3}x$의 그래프에 대한 설명으로 옳지 않은 것을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$\\\\dfrac{1}{3}>0$이므로 제$1$사분면과 제$3$사분면을 지난다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1880":"return (function() {\n                         \nconst _p_res = (function() {\nconst items = shuffle([\n        { txt: `$(3, 2)$`, ok: false },\n        { txt: `$(9, 6)$`, ok: false },\n        { txt: `$(-6, -4)$`, ok: false },\n        { txt: `$(12, 8)$`, ok: false },\n        { txt: `$(-12, 9)$`, ok: true }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `정비례 관계 $y=ax\\\\,(a\\\\neq 0)$의 그래프가 점 $(6, 4)$를 지날 때, 이 그래프 위의 점이 아닌 것을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$y=\\\\dfrac{2}{3}x$이므로 $x=-12$일 때 $y=-8\\\\neq 9$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1881":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = -2, b = -6;\n      const fig = figCoord(7, [\n        { type: 'line', a },\n        { type: 'point', x: -2, y: 4, label: '(-2, 4)', proj: true },\n        { type: 'point', x: 3, y: b, label: '(3, b)', proj: true }\n      ]);\n      return {\n        stem: `다음 그림에서 점 $(-2, 4)$와 $(3, b)$를 지나는 정비례 관계 $y=ax\\\\,(a\\\\neq 0)$의 그래프가 주어질 때, $a+b$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a + b),\n        solution: `$a=-2$, $b=-6$이므로 $a+b=-8$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1882":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = -18;\n      const fig = figCoord(8, [\n        { type: 'hyper', k },\n        { type: 'point', x: -3, y: 6, label: '(-3, 6)', proj: true }\n      ]);\n      const items = shuffle([\n        { txt: `$y=-\\\\dfrac{12}{x}$`, ok: false },\n        { txt: `$y=-\\\\dfrac{15}{x}$`, ok: false },\n        { txt: `$y=-\\\\dfrac{18}{x}$`, ok: true },\n        { txt: `$y=\\\\dfrac{18}{x}$`, ok: false },\n        { txt: `$y=\\\\dfrac{15}{x}$`, ok: false }\n      ]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 그림에서 점 $(-3, 6)$을 지나는 반비례 관계 그래프가 나타내는 식으로 알맞은 것을 고르시오.`,\n        choices: items.map(x => x.txt),\n        answer: CIRCLED[ansIdx],\n        solution: `$a=(-3)\\\\times 6=-18$이므로 $y=-\\\\dfrac{18}{x}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1883":"return (function() {\n                         \nconst _p_res = (function() {\nconst x0 = -pick([4, 6]);\n      const y0 = x0 / 2;\n      const a = x0 * y0;\n      const fig = figCoord(8, [\n        { type: 'line', a: 0.5 },\n        { type: 'hyper', k: a },\n        { type: 'point', x: x0, y: y0, label: `P(${x0}, ${y0})`, proj: true }\n      ]);\n      return {\n        stem: `다음 그림에서 정비례 관계 $y=\\\\dfrac{1}{2}x$의 그래프와 반비례 관계 $y=\\\\dfrac{a}{x}\\\\,(a\\\\neq 0)$의 그래프가 점 $P(${x0}, ${y0})$에서 만날 때, 상수 $a$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a),\n        solution: `$a=${x0}\\\\times(${y0})=${a}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1884":"return (function() {\n                         \nconst _p_res = (function() {\nconst area = pick([10, 14, 18]);\n      const fig = figCoord(5, [\n        { type: 'hyper', k: 4 },\n        { type: 'poly', pts: [[0, 0], [2, 0], [2, 2], [0, 2]] },\n        { type: 'point', x: 2, y: 2, label: 'C' },\n        { type: 'point', x: 2, y: 0, label: 'A', dx: 4, dy: 12 },\n        { type: 'point', x: 0, y: 2, label: 'B', dx: -14, dy: 4 }\n      ], { noNumbers: true });\n      return {\n        stem: `다음 그림에서 반비례 관계 $y=\\\\dfrac{${area}}{x}$의 그래프 위의 점 $C$에서 $x$축, $y$축에 수선을 그어 $x$축과 만나는 점을 $A$, $y$축과 만나는 점을 $B$라고 한다. 직사각형 $OACB$의 넓이를 구하시오.`,\n        choices: [],\n        answer: String(area),\n        solution: `직사각형 $OACB$의 넓이는 $xy=${area}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1885":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = pick([4, 5]);\n      const a = 2 * k, b = 6 * k;\n      const fig = figTableHTML(['$x$', '1', '2', '4', '6'], [['$y$', String(k), 'a', String(4*k), 'b']]);\n      return {\n        stem: `다음 표는 정비례 관계를 나타낸다. $b-a$의 값을 구하시오.`,\n        choices: [],\n        answer: String(b - a),\n        solution: `$y=${k}x$이므로 $a=${a}, b=${b}$이고 $b-a=${b - a}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1886":"return (function() {\n                         \nconst _p_res = (function() {\nconst y0 = pick([4, 5, 6]);\n      const a = -y0;\n      const fig = figCoord(7, [\n        { type: 'line', a },\n        { type: 'point', x: -1, y: y0, label: `(-1, ${y0})`, proj: true }\n      ]);\n      return {\n        stem: `다음 그림에서 정비례 관계 $y=ax\\\\,(a\\\\neq 0)$의 그래프가 점 $(-1, ${y0})$을 지날 때, $a$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a),\n        solution: `$${y0}=-a$이므로 $a=${a}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1887":"return (function() {\n                         \nconst _p_res = (function() {\nconst a = 3, b = -2;\n      const ans = a - b;\n      const fig = figCoord(10, [\n        { type: 'line', a },\n        { type: 'point', x: 3, y: 9, label: '(3, 9)', proj: true },\n        { type: 'point', x: b, y: -6, label: '(b, -6)', proj: true }\n      ]);\n      const wrongs = shuffle([-3, 0, 1, 3]);\n      const items = shuffle([{ v: ans, ok: true }, ...wrongs.map(v => ({ v, ok: false }))]);\n      const ansIdx = items.findIndex(x => x.ok);\n      return {\n        stem: `다음 그림에서 정비례 관계 $y=ax\\\\,(a\\\\neq 0)$의 그래프가 점 $(3, 9)$와 점 $(b, -6)$을 지날 때, $a-b$의 값을 고르시오.`,\n        choices: items.map(x => `$${x.v}$`),\n        answer: CIRCLED[ansIdx],\n        solution: `$a=3, b=-2$이므로 $a-b=3-(-2)=5$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1888":"return (function() {\n                         \nconst _p_res = (function() {\nconst k = 24;\n      const a = 12, b = 6;\n      const fig = figTableHTML(['$x$', '2', 'b', '8', '12'], [['$y$', 'a', '4', '3', '2']]);\n      return {\n        stem: `다음 표는 반비례 관계를 나타낸다. $\\\\dfrac{a}{b}$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a / b),\n        solution: `$xy=24$이므로 $a=12, b=6$이고 $\\\\dfrac{a}{b}=2$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1889":"return (function() {\n                         \nconst _p_res = (function() {\nconst x0 = 3, y0 = -pick([4, 5, 6]);\n      const a = x0 * y0;\n      const fig = figCoord(7, [\n        { type: 'hyper', k: a },\n        { type: 'point', x: x0, y: y0, label: `(${x0}, ${y0})`, proj: true }\n      ]);\n      return {\n        stem: `다음 그림에서 반비례 관계 $y=\\\\dfrac{a}{x}\\\\,(a\\\\neq 0)$의 그래프가 점 $(${x0}, ${y0})$을 지날 때, $a$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a),\n        solution: `$a=${x0}\\\\times(${y0})=${a}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1890":"return (function() {\n                         \nconst _p_res = (function() {\nconst x1 = 4, y1 = -pick([3, 5]);\n      const a = x1 * y1;\n      const b = a;\n      return {\n        stem: `반비례 관계 $y=\\\\dfrac{a}{x}$의 그래프가 두 점 $(${x1}, ${y1})$, $(b, 1)$을 지날 때, $\\\\dfrac{a}{b}$의 값을 구하시오.`,\n        choices: [],\n        answer: '1',\n        solution: `$a=${a}$이고 $b\\\\times 1=${a}$에서 $b=${a}$이므로 $\\\\dfrac{a}{b}=1$이다.`,\n        figure: \"\"\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1891":"return (function() {\n                         \nconst _p_res = (function() {\nconst x0 = pick([2, 4]);\n      const y0 = (-5 * x0) / 2;\n      const a = x0 * y0;\n      const fig = figCoord(12, [\n        { type: 'line', a: -2.5 },\n        { type: 'hyper', k: a },\n        { type: 'point', x: x0, y: y0, label: `P(${x0}, y)`, proj: true }\n      ]);\n      return {\n        stem: `다음 그림과 같이 정비례 관계 $y=-\\\\dfrac{5}{2}x$의 그래프와 반비례 관계 $y=\\\\dfrac{a}{x}\\\\,(a\\\\neq 0)$의 그래프가 $x$좌표가 $${x0}$인 점 $P$에서 만날 때, $a$의 값을 구하시오.`,\n        choices: [],\n        answer: String(a),\n        solution: `$P(${x0}, ${y0})$이므로 $a=${x0}\\\\times(${y0})=${a}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();","fb_1892":"return (function() {\n                         \nconst _p_res = (function() {\nconst area = pick([16, 20, 24]);\n      const fig = figCoord(5, [\n        { type: 'hyper', k: -4 },\n        { type: 'poly', pts: [[0, 0], [2, 0], [2, -2], [0, -2]] },\n        { type: 'point', x: 2, y: -2, label: 'B' },\n        { type: 'point', x: 2, y: 0, label: 'A', dx: 4, dy: -6 },\n        { type: 'point', x: 0, y: -2, label: 'C', dx: -14, dy: 4 }\n      ], { noNumbers: true });\n      return {\n        stem: `다음 그림과 같이 반비례 관계 $y=-\\\\dfrac{${area}}{x}$의 그래프 위의 제$4$사분면 한 점 $B$에서 $x$축, $y$축에 수선을 그어 $x$축과 만나는 점을 $A$, $y$축과 만나는 점을 $C$라 할 때, 직사각형 $OCBA$의 넓이를 구하시오.`,\n        choices: [],\n        answer: String(area),\n        solution: `직사각형 $OCBA$의 넓이는 $|-\\\\dfrac{${area}}{x}\\\\cdot x|=${area}$이다.`,\n        figure: fig\n      };\n})();\nif (_p_res && typeof _p_res === 'object') {\n  if (typeof _p_res.stem === 'string') _p_res.stem = _paraphraseStem(_p_res.stem);\n  if (typeof _p_res.question === 'string') _p_res.question = _paraphraseStem(_p_res.question);\n}\nreturn _localizeProblem(_p_res);\n})();"};
  const __M = Object.create(Math);
  const __UID_META = {};
  const __taskUidInfo = value => __UID_META[String(value)] || null;
  const __taskUidStarts = (value,testIndex) => { const m=__taskUidInfo(value); return !!m && m.s.includes(testIndex); };
  const __taskUidEnds = (value,testIndex) => { const m=__taskUidInfo(value); return !!m && m.e.includes(testIndex); };
  const __taskUidIncludes = (value,testIndex) => { const m=__taskUidInfo(value); return !!m && m.i.includes(testIndex); };
  const __taskUidNumber = value => { const m=__taskUidInfo(value); return m&&m.n ? m.n : String(value).split('#').pop(); };
  const __root = {Math:__M,G:{}}; __root.globalThis=__root; __root.window=__root; __root.self=__root;
  __root.__taskUidStarts=__taskUidStarts; __root.__taskUidEnds=__taskUidEnds; __root.__taskUidIncludes=__taskUidIncludes; __root.__taskUidNumber=__taskUidNumber;
  const __ids = Object.keys(__entries);
  const __fns = (new Function('root','globalThis','window','self','Math','__entries','__ids','__taskUidStarts','__taskUidEnds','__taskUidIncludes','__taskUidNumber', 'with(root){\n'+__source+'\nreturn (function(){ const __taskBoundFns=Object.create(null); for(const __taskId of __ids){ __taskBoundFns[__taskId]=eval("(function(seed){"+String.fromCharCode(10)+(((__entries[__taskId].trimStart().startsWith("(")?__entries[__taskId].trimStart().slice(1).trimStart():"").startsWith("function")||(__entries[__taskId].trimStart().startsWith("(")?__entries[__taskId].trimStart().slice(1).trimStart():"").startsWith("async function"))?"return ":"")+__entries[__taskId]+String.fromCharCode(10)+"})"); } return __taskBoundFns; })();\n}'))(__root,__root,__root,__root,__M,__entries,__ids,__taskUidStarts,__taskUidEnds,__taskUidIncludes,__taskUidNumber);
  const __PT = __root.PT, __H = __root.H, __G = __root.G;
  const __rng = seed => { let x = seed >>> 0; return () => { x = (x + 0x6D2B79F5) | 0; let t = x; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const __SH = {"fb_1752":1319197483,"fb_1753":2188560374,"fb_1754":1672624075,"fb_1755":980308575,"fb_1756":2672879470,"fb_1757":2675545602,"fb_1758":4132342619,"fb_1759":736774588,"fb_1760":1780935520,"fb_1761":391530969,"fb_1762":1759721519,"fb_1763":4033029527,"fb_1764":1056785736,"fb_1765":3461673749,"fb_1766":2999933325,"fb_1767":3126597402,"fb_1768":4039914301,"fb_1769":4080905334,"fb_1770":3067151343,"fb_1771":2869740520,"fb_1772":1126966932,"fb_1773":880493803,"fb_1774":843828326,"fb_1775":362178643,"fb_1776":717201819,"fb_1777":2823322016,"fb_1778":897513780,"fb_1779":2385001710,"fb_1780":966241565,"fb_1781":3408740494,"fb_1782":1792413928,"fb_1783":3578680252,"fb_1784":1155024094,"fb_1785":3316691699,"fb_1786":286742561,"fb_1787":3955958778,"fb_1788":118116004,"fb_1789":814540406,"fb_1790":113989577,"fb_1791":3540411978,"fb_1792":1934911191,"fb_1793":2606844739,"fb_1794":2299244664,"fb_1795":3256446603,"fb_1796":2018077168,"fb_1797":1096518483,"fb_1798":3141003707,"fb_1799":1130079190,"fb_1800":3524454335,"fb_1801":2632917936,"fb_1802":2500433935,"fb_1803":762661474,"fb_1804":3101837145,"fb_1805":3424537699,"fb_1806":2765821464,"fb_1807":339207299,"fb_1808":874196085,"fb_1809":4196246267,"fb_1810":627289638,"fb_1811":1705444499,"fb_1812":2650345049,"fb_1813":2286044589,"fb_1814":1793234982,"fb_1815":2199537895,"fb_1816":2262592858,"fb_1817":4153102652,"fb_1818":4059621409,"fb_1819":986729019,"fb_1820":2431532096,"fb_1821":596896181,"fb_1822":1805919841,"fb_1823":2117678675,"fb_1824":3054658011,"fb_1825":4167297277,"fb_1826":1925280991,"fb_1827":912232999,"fb_1828":260584057,"fb_1829":3770769558,"fb_1830":294277985,"fb_1831":2322637781,"fb_1832":1495434249,"fb_1833":2935314501,"fb_1834":3126744556,"fb_1835":952347255,"fb_1836":2337145259,"fb_1837":2711352246,"fb_1838":2433025294,"fb_1839":1744192598,"fb_1840":623270354,"fb_1841":1339230557,"fb_1842":568627492,"fb_1843":4106536692,"fb_1844":1032272927,"fb_1845":384288941,"fb_1846":361805925,"fb_1847":993989245,"fb_1848":3362314478,"fb_1849":2329427146,"fb_1850":2380440739,"fb_1851":3508361917,"fb_1852":1643095867,"fb_1853":269136744,"fb_1854":3387451076,"fb_1855":3675144388,"fb_1856":1158824813,"fb_1857":934199463,"fb_1858":3747726060,"fb_1859":1673225707,"fb_1860":3619110668,"fb_1861":3489589750,"fb_1862":2041746406,"fb_1863":1641391493,"fb_1864":1159140169,"fb_1865":3241943445,"fb_1866":1708228388,"fb_1867":4172030428,"fb_1868":548069597,"fb_1869":3066624055,"fb_1870":3094467175,"fb_1871":2670490697,"fb_1872":54203630,"fb_1873":252632630,"fb_1874":3721883838,"fb_1875":4040774371,"fb_1876":524429979,"fb_1877":4053742179,"fb_1878":680562841,"fb_1879":3444285818,"fb_1880":3392675351,"fb_1881":2127597983,"fb_1882":2309811999,"fb_1883":2405883251,"fb_1884":473882914,"fb_1885":1097137315,"fb_1886":2653638757,"fb_1887":3352200755,"fb_1888":1304757640,"fb_1889":2610898439,"fb_1890":2013853432,"fb_1891":1745283307,"fb_1892":1085089842};
  REGISTER({unit:"m1_prop", types:__ids.map(id=>({id})), make(id,seed){ const key=String(id); if(!__fns[key]) throw Error('unknown class type '+key); const __callSeed=((Math.imul(seed>>>0,0x9e3779b1)^(__SH[key]>>>0))>>>0); __M.random=__rng(__callSeed); if(__H&&typeof __H.setSeed==='function')__H.setSeed(__callSeed); let raw=null; for(let attempt=0;attempt<20;attempt++){raw=__fns[key](__PT,__H,__G,seed);if(raw)break;} if(!raw) throw Error('empty class output after 20 attempts '+key); const make=()=>{const c0=raw.c??raw.choices??null,c=Array.isArray(c0)&&c0.length?c0.map(String):null;let a=raw.a??raw.answer;if(c){const s=String(a??'').trim(),ix='①②③④⑤'.indexOf(s);if(ix>=0)a=ix+1;else if(Number.isInteger(Number(a))&&Number(a)>=1&&Number(a)<=c.length)a=Number(a);else{const j=c.findIndex(x=>x.trim()===s);a=j>=0?j+1:a;}}else a=String(a??'');const f=raw.figure??raw.figure_svg??raw.svg??null;return {question:String(raw.q??raw.stem??raw.question??''),choices:c,answer:a,solution:String(raw.e??raw.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(f):f)};}; const g=__H&&typeof __H.guard==='function'?__H.guard({make:()=>make()}):null; return g?g.make(key,seed):make(); }});
}) (REGISTER);

// ==BLOCK B-end==
