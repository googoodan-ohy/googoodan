;(function(R0,H){const keep=new Set(["f1_92_02_01_m3_f3a_u5_1_1_001", "f1_92_02_01_m3_f3a_u5_1_1_005", "f1_92_02_01_m3_f3a_u5_1_1_010", "f1_92_02_01_m3_f3a_u5_1_2_007", "f1_92_02_02_m3_f3a_u5_1_1_003", "f1_92_02_02_m3_f3a_u5_1_1_015", "f1_92_02_03_m3_f3b_u5_1_1_019"]);const R=g=>{g.types=g.types.filter(t=>keep.has(t.id));if(g.types.length)R0(g)};
(function(REGISTER,H){
(function(){
let __F1_R;
const __F1_RESETS=[];
const Math=Object.create(globalThis.Math);Object.defineProperty(Math,"random",{value:()=>__F1_R.next()});


function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function gcd(a, b) {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) { [a, b] = [b, a % b]; }
  return a || 1;
}
function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}
function frac(n, d) {
  if (d < 0) { n = -n; d = -d; }
  if (n === 0) return "0";
  const g = gcd(n, d);
  n /= g; d /= g;
  if (d === 1) return String(n);
  return n < 0 ? `-\\dfrac{${-n}}{${d}}` : `\\dfrac{${n}}{${d}}`;
}
function simplifySqrt(n) {
  n = Math.round(n);
  if (n <= 0) return [0, 1];
  let coef = 1, rad = n;
  for (let i = 2; i * i <= rad; i++) {
    while (rad % (i * i) === 0) {
      coef *= i;
      rad /= i * i;
    }
  }
  return [coef, rad];
}
function fmtSqrt(coef, rad) {
  if (coef === 0) return "0";
  if (rad === 1) return String(coef);
  if (coef === 1) return `\\sqrt{${rad}}`;
  if (coef === -1) return `-\\sqrt{${rad}}`;
  return `${coef}\\sqrt{${rad}}`;
}
function fmtSqrtN(n) {
  const [c, r] = simplifySqrt(n);
  return fmtSqrt(c, r);
}
function makeChoices(correct, distractors) {
  const marks = ['①', '②', '③', '④', '⑤'];
  const pool = [String(correct)];
  for (const d of distractors) {
    const s = String(d);
    if (s && !pool.includes(s)) pool.push(s);
    if (pool.length === 5) break;
  }
  let guard = 0;
  while (pool.length < 5 && guard < 50) {
    guard++;
    const cand = `$${guard + 10}$`;
    if (!pool.includes(cand)) pool.push(cand);
  }
  const shuffled = shuffle(pool);
  const idx = shuffled.indexOf(String(correct));
  return { choices: shuffled, answer: marks[idx] };
}
function escHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Picture_Tool SVG helpers (기하-수치 동기화 & 인접 각 호 어긋남 처리)
const PT = {
  svg(w, h, body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="max-width:100%;height:auto;"><rect width="100%" height="100%" fill="white"/>${body}</svg>`;
  },
  line(x1, y1, x2, y2, opts = {}) {
    const dash = opts.dash ? ` stroke-dasharray="${opts.dash}"` : '';
    const sw = opts.sw || 1.5;
    const col = opts.col || '#111';
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="${sw}"${dash}/>`;
  },
  text(x, y, txt, opts = {}) {
    const fs = opts.fs || 13;
    const anchor = opts.anchor || 'middle';
    const col = opts.col || '#111';
    const italic = opts.italic ? ' font-style="italic"' : '';
    return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" dominant-baseline="middle" font-size="${fs}" font-family="Times New Roman, serif" fill="${col}" stroke="white" stroke-width="3" paint-order="stroke"${italic}>${escHtml(txt)}</text>`;
  },
  dot(x, y, r = 3, col = '#111') {
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${col}"/>`;
  },
  rightAngle(vx, vy, p1x, p1y, p2x, p2y, sz = 9) {
    const d1 = Math.hypot(p1x - vx, p1y - vy) || 1;
    const d2 = Math.hypot(p2x - vx, p2y - vy) || 1;
    const u1x = (p1x - vx) / d1 * sz, u1y = (p1y - vy) / d1 * sz;
    const u2x = (p2x - vx) / d2 * sz, u2y = (p2y - vy) / d2 * sz;
    return `<path d="M ${(vx + u1x).toFixed(1)},${(vy + u1y).toFixed(1)} L ${(vx + u1x + u2x).toFixed(1)},${(vy + u1y + u2y).toFixed(1)} L ${(vx + u2x).toFixed(1)},${(vy + u2y).toFixed(1)}" fill="none" stroke="#111" stroke-width="1.1"/>`;
  },
  angleArc(vx, vy, p1x, p1y, p2x, p2y, r = 20, label = '', col = '#2563eb') {
    let a1 = Math.atan2(p1y - vy, p1x - vx);
    let a2 = Math.atan2(p2y - vy, p2x - vx);
    let diff = a2 - a1;
    while (diff <= -Math.PI) diff += 2 * Math.PI;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    const sweep = diff >= 0 ? 1 : 0;
    const sx = vx + r * Math.cos(a1), sy = vy + r * Math.sin(a1);
    const ex = vx + r * Math.cos(a2), ey = vy + r * Math.sin(a2);
    let out = `<path d="M ${sx.toFixed(1)},${sy.toFixed(1)} A ${r},${r} 0 0,${sweep} ${ex.toFixed(1)},${ey.toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.3"/>`;
    if (label) {
      const mid = a1 + diff / 2;
      const lr = r + 13;
      out += PT.text(vx + lr * Math.cos(mid), vy + lr * Math.sin(mid), label, { fs: 12, col });
    }
    return out;
  },
  // 인접 각 호 어긋남 처리용 반지름 배열
  staggerRadii: [18, 27, 21, 30],
  drawRightTri(opts) {
    // opts: { aLabel, bLabel, cLabel, abLabel, bcLabel, acLabel, angleA, angleB, w, h }
    const w = opts.w || 220, h = opts.h || 180;
    const deg = opts.deg || 38;
    const rad = deg * Math.PI / 180;
    const base = 120;
    const height = Math.min(115, Math.max(45, base * Math.tan(rad)));
    const Cx = 165, Cy = 140;
    const Ax = Cx - base, Ay = Cy;
    const Bx = Cx, By = Cy - height;
    let body = `<polygon points="${Ax.toFixed(1)},${Ay.toFixed(1)} ${Cx.toFixed(1)},${Cy.toFixed(1)} ${Bx.toFixed(1)},${By.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.6"/>`;
    body += PT.rightAngle(Cx, Cy, Ax, Ay, Bx, By, 9);
    if (opts.angleA) body += PT.angleArc(Ax, Ay, Bx, By, Cx, Cy, 22, opts.angleA);
    if (opts.angleB) body += PT.angleArc(Bx, By, Cx, Cy, Ax, Ay, 22, opts.angleB);
    body += PT.text(Ax - 12, Ay + 6, opts.aLabel || 'A');
    body += PT.text(Bx + 6, By - 12, opts.bLabel || 'B');
    body += PT.text(Cx + 12, Cy + 6, opts.cLabel || 'C');
    if (opts.acLabel) body += PT.text((Ax + Cx) / 2, Cy + 16, opts.acLabel, { fs: 12 });
    if (opts.bcLabel) body += PT.text(Cx + 20, (By + Cy) / 2, opts.bcLabel, { fs: 12 });
    if (opts.abLabel) body += PT.text((Ax + Bx) / 2 - 16, (Ay + By) / 2 - 10, opts.abLabel, { fs: 12 });
    return PT.svg(w, h, body);
  },
  drawNumberLine(opts) {
    const w = opts.w || 280, h = opts.h || 70;
    const min = opts.min ?? -3, max = opts.max ?? 5;
    const pad = 25, y = 38;
    const scale = (w - 2 * pad) / (max - min);
    const toX = v => pad + (v - min) * scale;
    let body = PT.line(pad - 10, y, w - pad + 10, y, { sw: 1.4 });
    body += `<polygon points="${w - pad + 12},${y} ${w - pad + 5},${y - 4} ${w - pad + 5},${y + 4}" fill="#111"/>`;
    for (let v = min; v <= max; v++) {
      const x = toX(v);
      body += PT.line(x, y - 4, x, y + 4, { sw: 1.2 });
      body += PT.text(x, y + 16, String(v), { fs: 11 });
    }
    for (const pt of (opts.points || [])) {
      const x = toX(pt.x);
      body += PT.dot(x, y, 4, pt.col || '#dc2626');
      if (pt.label) body += PT.text(x, y - 16, pt.label, { fs: 12, col: pt.col || '#dc2626' });
    }
    return PT.svg(w, h, body);
  },
  drawCoordPlane(opts) {
    const w = opts.w || 220, h = opts.h || 220;
    const xr = opts.xRange || [-5, 5], yr = opts.yRange || [-5, 5];
    const pad = 22;
    const sx = (w - 2 * pad) / (xr[1] - xr[0]);
    const sy = (h - 2 * pad) / (yr[1] - yr[0]);
    const toX = x => pad + (x - xr[0]) * sx;
    const toY = y => h - pad - (y - yr[0]) * sy;
    const ox = toX(0), oy = toY(0);
    let body = '';
    if (opts.grid !== false) {
      for (let x = xr[0]; x <= xr[1]; x++) body += PT.line(toX(x), pad, toX(x), h - pad, { sw: 0.5, col: '#e5e7eb' });
      for (let y = yr[0]; y <= yr[1]; y++) body += PT.line(pad, toY(y), w - pad, toY(y), { sw: 0.5, col: '#e5e7eb' });
    }
    body += PT.line(pad - 6, oy, w - pad + 6, oy, { sw: 1.3 });
    body += PT.line(ox, h - pad + 6, ox, pad - 6, { sw: 1.3 });
    body += PT.text(w - pad + 12, oy, 'x', { fs: 12, italic: true });
    body += PT.text(ox, pad - 12, 'y', { fs: 12, italic: true });
    body += PT.text(ox - 9, oy + 10, 'O', { fs: 11 });
    for (const fn of (opts.curves || [])) {
      let d = '';
      const steps = 80;
      for (let i = 0; i <= steps; i++) {
        const x = xr[0] + (xr[1] - xr[0]) * i / steps;
        const y = fn.fn(x);
        if (y >= yr[0] - 0.5 && y <= yr[1] + 0.5) {
          const px = toX(x), py = toY(y);
          d += (d === '' ? `M ${px.toFixed(1)},${py.toFixed(1)}` : ` L ${px.toFixed(1)},${py.toFixed(1)}`);
        } else if (d !== '') {
          body += `<path d="${d}" fill="none" stroke="${fn.col || '#2563eb'}" stroke-width="1.8"/>`;
          d = '';
        }
      }
      if (d !== '') body += `<path d="${d}" fill="none" stroke="${fn.col || '#2563eb'}" stroke-width="1.8"/>`;
    }
    for (const pt of (opts.points || [])) {
      const px = toX(pt.x), py = toY(pt.y);
      body += PT.dot(px, py, 3.5, pt.col || '#dc2626');
      if (pt.label) body += PT.text(px + (pt.dx || 10), py + (pt.dy || -10), pt.label, { fs: 11, col: pt.col || '#dc2626' });
    }
    return PT.svg(w, h, body);
  },
  drawCircleScene(opts) {
    // opts: { r, cx, cy, w, h, lines: [[x1,y1,x2,y2,dash]], points: [{x,y,label,dx,dy}], arcs: [{vx,vy,p1x,p1y,p2x,p2y,r,label}], texts: [{x,y,t}] }
    const w = opts.w || 220, h = opts.h || 200;
    const cx = opts.cx || w / 2, cy = opts.cy || h / 2, r = opts.r || 68;
    let body = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#111" stroke-width="1.6"/>`;
    if (opts.showCenter !== false) {
      body += PT.dot(cx, cy, 2.5, '#111');
      body += PT.text(cx - 10, cy + 10, 'O', { fs: 12 });
    }
    for (const l of (opts.lines || [])) {
      body += PT.line(l[0], l[1], l[2], l[3], { dash: l[4] || '' });
    }
    for (const a of (opts.arcs || [])) {
      body += PT.angleArc(a.vx, a.vy, a.p1x, a.p1y, a.p2x, a.p2y, a.r || 20, a.label || '');
    }
    for (const ra of (opts.rightAngles || [])) {
      body += PT.rightAngle(ra.vx, ra.vy, ra.p1x, ra.p1y, ra.p2x, ra.p2y, ra.sz || 8);
    }
    for (const p of (opts.points || [])) {
      body += PT.dot(p.x, p.y, 2.8, '#111');
      if (p.label) body += PT.text(p.x + (p.dx || 0), p.y + (p.dy || -12), p.label, { fs: 12 });
    }
    for (const t of (opts.texts || [])) {
      body += PT.text(t.x, t.y, t.t, { fs: t.fs || 12 });
    }
    return PT.svg(w, h, body);
  }
};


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
  const NOUN_TAIL = '(?=(?:은|는|이|가|을|를|의|에|에서|에게|으로|로|와|과|도|만|까지|부터|보다|처럼|마다|이나|나|이라도|라도|랑|이랑|하고|쪽|앞|뒤|옆|안|밖|속|위|아래|값|수|개|원|명|권|송이|자루|봉지|상자|병|잔|통|판|묶음|세트|들)?(?:[^가-힣]|$))';

  const map = new Map();
  const used = new Set();

  // 1. Scan & map names (2-char -> 2-char, same batchim, no collisions)
  const foundNB = [];
  for (const name of NAMES_NB) {
    if (corpusNoMath.includes(name)) {
      const re = new RegExp('(?<![가-힣])' + escRe(name) + NAME_TAIL);
      if (re.test(corpusNoMath)) {
        foundNB.push(name);
        used.add(name);
      }
    }
  }
  const foundB = [];
  for (const name of NAMES_B) {
    if (corpusNoMath.includes(name)) {
      const re = new RegExp('(?<![가-힣])' + escRe(name) + NAME_TAIL);
      if (re.test(corpusNoMath)) {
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
      if (corpusNoMath.includes(w)) {
        const re = new RegExp('(?<![가-힣])' + escRe(w) + NOUN_TAIL);
        if (re.test(corpusNoMath)) {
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
"f1_92_02_01_m3_f3a_u5_1_1_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3a_u5_1_1_002":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3a_u5_1_1_005":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3a_u5_1_1_007":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3a_u5_1_1_008":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3a_u5_1_1_010":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3a_u5_1_2_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3a_u5_1_2_002":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3a_u5_1_2_004":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3a_u5_1_2_005":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3a_u5_1_2_007":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3a_u5_1_3_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3a_u5_1_3_002":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3a_u5_1_3_005":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3a_u5_1_3_008":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3b_u5_1_1_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3b_u5_1_1_002":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3b_u5_1_1_003":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3b_u5_1_1_007":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3b_u5_1_1_011":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3b_u5_1_2_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3b_u5_1_2_003":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3b_u5_1_2_007":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3b_u5_1_2_014":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3b_u5_1_3_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3b_u5_1_3_002":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3b_u5_1_3_003":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3b_u5_1_3_007":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3b_u5_1_3_009":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3c_u6_1_1_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3c_u6_1_1_002":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3c_u6_1_1_003":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3c_u6_1_1_004":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3c_u6_1_1_005":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3c_u6_1_1_007":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3c_u6_1_1_008":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3c_u6_1_1_010":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3c_u6_1_2_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3c_u6_1_2_002":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3c_u6_1_2_004":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3c_u6_1_2_005":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3c_u6_1_2_007":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3c_u6_1_2_010":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3c_u6_1_2_011":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3c_u6_1_3_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3c_u6_1_3_003":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3c_u6_1_3_004":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3c_u6_1_3_006":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3c_u6_1_3_009":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3d_u5_1_1_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3d_u5_1_1_002":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3d_u5_1_1_003":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3d_u5_1_1_005":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3d_u5_1_1_006":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3d_u5_1_1_009":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3d_u5_1_1_011":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3d_u5_1_1_013":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3d_u5_1_2_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3d_u5_1_2_002":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3d_u5_1_2_003":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3d_u5_1_2_005":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3d_u5_1_2_008":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3d_u5_1_2_011":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3d_u5_1_3_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3d_u5_1_3_002":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3d_u5_1_3_006":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3d_u5_1_3_007":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3d_u5_1_3_008":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3d_u5_1_3_011":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3d_u5_1_3_018":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3e_u5_1_1_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3e_u5_1_1_002":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3e_u5_1_1_003":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3e_u5_1_1_006":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3e_u5_1_1_008":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3e_u5_1_1_009":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3e_u5_1_2_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3e_u5_1_2_002":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3e_u5_1_2_004":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3e_u5_1_2_009":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3e_u5_1_3_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3e_u5_1_3_009":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3f_u5_1_1_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3f_u5_1_1_002":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3f_u5_1_1_003":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3f_u5_1_1_006":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3f_u5_1_1_007":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3f_u5_1_1_008":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3f_u5_1_1_010":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3f_u5_1_2_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3f_u5_1_2_003":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3f_u5_1_2_006":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3f_u5_1_2_007":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3f_u5_1_2_008":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3f_u5_1_2_010":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3g_u6_1_1_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3g_u6_1_1_003":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3g_u6_1_1_005":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3g_u6_1_1_007":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3g_u6_1_2_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3g_u6_1_2_002":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3g_u6_1_2_003":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3g_u6_1_2_006":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3g_u6_1_3_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3g_u6_1_3_008":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3h_u5_1_1_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3h_u5_1_1_002":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3h_u5_1_1_004":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3h_u5_1_1_006":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3h_u5_1_1_008":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3h_u5_1_1_015":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3h_u5_1_2_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3h_u5_1_2_002":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3h_u5_1_2_003":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3h_u5_1_2_006":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3h_u5_1_3_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3h_u5_1_3_009":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3i_u6_1_1_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3i_u6_1_1_002":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3i_u6_1_1_003":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3i_u6_1_1_006":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3i_u6_1_1_008":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3i_u6_1_1_010":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3i_u6_1_2_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3i_u6_1_2_002":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3i_u6_1_2_006":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3i_u6_1_2_007":function() {
  const _l_res = (function() {
  const r = randInt(3, 8);
  const t = randInt(4, 12);
  const pt = Math.round(Math.hypot(r, t) * 10) / 10;
  const cx = 80, cy = 100, R = 50;
  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);
  const Px = 190, Py = 100;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]
  });
  const ansExpr = `$${r * r + t * t}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\overline{OT}=${r}\\text{ cm}$, $\\overline{PT}=${t}\\text{ cm}$일 때, $\\overline{OP}^{2}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$\\angle OTP=90^\\circ$이므로 피타고라스 정리에 의해 $\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3j_u4_2_1_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3j_u4_2_1_002":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  const ansExpr = `$${ab}\\text{ cm}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\text{ cm}$`, `$${ab + 2}\\text{ cm}$`, `$${ab - 2}\\text{ cm}$`, `$${ab + 4}\\text{ cm}$`]);
  return {
    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\overline{OM}=${d}\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\overline{AB}=2\\times ${ab / 2}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3j_u4_2_1_003":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3j_u4_2_1_008":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3j_u4_2_2_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3j_u4_2_2_005":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3j_u4_2_2_008":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3j_u4_2_3_001":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3j_u4_2_3_002":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3j_u4_2_3_003":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3j_u4_2_3_004":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [r, t, op] = pick(triples);
  const cx = 80, cy = 100, R = 50;
  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));
  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);
  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 190,
    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],
    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],
    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],
    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]
  });
  return {
    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\overline{OT}=${r}\\text{ cm}$, $\\overline{OP}=${op}\\text{ cm}$일 때, $\\overline{PT}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(t),
    solution: `$\\angle OTP=90^\\circ$이므로 $\\overline{PT}=\\sqrt{${op}^{2}-${r}^{2}}=${t}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3j_u4_2_3_006":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3j_u4_2_3_007":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_01_m3_f3j_u4_2_3_014":function() {
  const _l_res = (function() {
  const { r, d, ab, fig } = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
  const [d, half, r] = pick(triples);
  const ab = 2 * half;
  const cx = 110, cy = 100, R = 64;
  const ang = Math.acos(d / r);
  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);
  const Bx = cx + R * Math.sin(ang), By = Ay;
  const Mx = cx, My = Ay;
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],
    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],
    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]
  });
  return { r, d, ab, fig };
})();
  return {
    stem: `다음 그림의 원 $O$에서 $\\overline{OA}=${r}\\text{ cm}$, $\\overline{OM}=${d}\\text{ cm}$이고 $\\overline{OM}\\perp\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(ab),
    solution: `$\\overline{AM}=\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\text{ (cm)}$이므로 $\\overline{AB}=2\\overline{AM}=${ab}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_92_02_01_m3_f3a_u5_1_1_001": 3, "f1_92_02_01_m3_f3a_u5_1_1_002": 4, "f1_92_02_01_m3_f3a_u5_1_1_005": 3, "f1_92_02_01_m3_f3a_u5_1_1_007": 4, "f1_92_02_01_m3_f3a_u5_1_1_008": 4, "f1_92_02_01_m3_f3a_u5_1_1_010": 4, "f1_92_02_01_m3_f3a_u5_1_2_001": 3, "f1_92_02_01_m3_f3a_u5_1_2_002": 4, "f1_92_02_01_m3_f3a_u5_1_2_004": 3, "f1_92_02_01_m3_f3a_u5_1_2_005": 4, "f1_92_02_01_m3_f3a_u5_1_2_007": 4, "f1_92_02_01_m3_f3a_u5_1_3_001": 3, "f1_92_02_01_m3_f3a_u5_1_3_002": 4, "f1_92_02_01_m3_f3a_u5_1_3_005": 4, "f1_92_02_01_m3_f3a_u5_1_3_008": 3, "f1_92_02_01_m3_f3b_u5_1_1_001": 3, "f1_92_02_01_m3_f3b_u5_1_1_002": 4, "f1_92_02_01_m3_f3b_u5_1_1_003": 4, "f1_92_02_01_m3_f3b_u5_1_1_007": 4, "f1_92_02_01_m3_f3b_u5_1_1_011": 3, "f1_92_02_01_m3_f3b_u5_1_2_001": 3, "f1_92_02_01_m3_f3b_u5_1_2_003": 3, "f1_92_02_01_m3_f3b_u5_1_2_007": 4, "f1_92_02_01_m3_f3b_u5_1_2_014": 3, "f1_92_02_01_m3_f3b_u5_1_3_001": 4, "f1_92_02_01_m3_f3b_u5_1_3_002": 4, "f1_92_02_01_m3_f3b_u5_1_3_003": 4, "f1_92_02_01_m3_f3b_u5_1_3_007": 4, "f1_92_02_01_m3_f3b_u5_1_3_009": 4, "f1_92_02_01_m3_f3c_u6_1_1_001": 2, "f1_92_02_01_m3_f3c_u6_1_1_002": 3, "f1_92_02_01_m3_f3c_u6_1_1_003": 4, "f1_92_02_01_m3_f3c_u6_1_1_004": 3, "f1_92_02_01_m3_f3c_u6_1_1_005": 2, "f1_92_02_01_m3_f3c_u6_1_1_007": 3, "f1_92_02_01_m3_f3c_u6_1_1_008": 3, "f1_92_02_01_m3_f3c_u6_1_1_010": 4, "f1_92_02_01_m3_f3c_u6_1_2_001": 2, "f1_92_02_01_m3_f3c_u6_1_2_002": 3, "f1_92_02_01_m3_f3c_u6_1_2_004": 4, "f1_92_02_01_m3_f3c_u6_1_2_005": 3, "f1_92_02_01_m3_f3c_u6_1_2_007": 3, "f1_92_02_01_m3_f3c_u6_1_2_010": 3, "f1_92_02_01_m3_f3c_u6_1_2_011": 4, "f1_92_02_01_m3_f3c_u6_1_3_001": 3, "f1_92_02_01_m3_f3c_u6_1_3_003": 4, "f1_92_02_01_m3_f3c_u6_1_3_004": 4, "f1_92_02_01_m3_f3c_u6_1_3_006": 4, "f1_92_02_01_m3_f3c_u6_1_3_009": 3, "f1_92_02_01_m3_f3d_u5_1_1_001": 2, "f1_92_02_01_m3_f3d_u5_1_1_002": 3, "f1_92_02_01_m3_f3d_u5_1_1_003": 3, "f1_92_02_01_m3_f3d_u5_1_1_005": 2, "f1_92_02_01_m3_f3d_u5_1_1_006": 3, "f1_92_02_01_m3_f3d_u5_1_1_009": 4, "f1_92_02_01_m3_f3d_u5_1_1_011": 3, "f1_92_02_01_m3_f3d_u5_1_1_013": 2, "f1_92_02_01_m3_f3d_u5_1_2_001": 3, "f1_92_02_01_m3_f3d_u5_1_2_002": 3, "f1_92_02_01_m3_f3d_u5_1_2_003": 4, "f1_92_02_01_m3_f3d_u5_1_2_005": 3, "f1_92_02_01_m3_f3d_u5_1_2_008": 4, "f1_92_02_01_m3_f3d_u5_1_2_011": 4, "f1_92_02_01_m3_f3d_u5_1_3_001": 3, "f1_92_02_01_m3_f3d_u5_1_3_002": 3, "f1_92_02_01_m3_f3d_u5_1_3_006": 3, "f1_92_02_01_m3_f3d_u5_1_3_007": 4, "f1_92_02_01_m3_f3d_u5_1_3_008": 4, "f1_92_02_01_m3_f3d_u5_1_3_011": 4, "f1_92_02_01_m3_f3d_u5_1_3_018": 4, "f1_92_02_01_m3_f3e_u5_1_1_001": 3, "f1_92_02_01_m3_f3e_u5_1_1_002": 4, "f1_92_02_01_m3_f3e_u5_1_1_003": 3, "f1_92_02_01_m3_f3e_u5_1_1_006": 4, "f1_92_02_01_m3_f3e_u5_1_1_008": 4, "f1_92_02_01_m3_f3e_u5_1_1_009": 4, "f1_92_02_01_m3_f3e_u5_1_2_001": 3, "f1_92_02_01_m3_f3e_u5_1_2_002": 4, "f1_92_02_01_m3_f3e_u5_1_2_004": 4, "f1_92_02_01_m3_f3e_u5_1_2_009": 3, "f1_92_02_01_m3_f3e_u5_1_3_001": 3, "f1_92_02_01_m3_f3e_u5_1_3_009": 4, "f1_92_02_01_m3_f3f_u5_1_1_001": 4, "f1_92_02_01_m3_f3f_u5_1_1_002": 4, "f1_92_02_01_m3_f3f_u5_1_1_003": 4, "f1_92_02_01_m3_f3f_u5_1_1_006": 3, "f1_92_02_01_m3_f3f_u5_1_1_007": 4, "f1_92_02_01_m3_f3f_u5_1_1_008": 4, "f1_92_02_01_m3_f3f_u5_1_1_010": 3, "f1_92_02_01_m3_f3f_u5_1_2_001": 4, "f1_92_02_01_m3_f3f_u5_1_2_003": 4, "f1_92_02_01_m3_f3f_u5_1_2_006": 4, "f1_92_02_01_m3_f3f_u5_1_2_007": 4, "f1_92_02_01_m3_f3f_u5_1_2_008": 4, "f1_92_02_01_m3_f3f_u5_1_2_010": 3, "f1_92_02_01_m3_f3g_u6_1_1_001": 4, "f1_92_02_01_m3_f3g_u6_1_1_003": 3, "f1_92_02_01_m3_f3g_u6_1_1_005": 3, "f1_92_02_01_m3_f3g_u6_1_1_007": 4, "f1_92_02_01_m3_f3g_u6_1_2_001": 3, "f1_92_02_01_m3_f3g_u6_1_2_002": 4, "f1_92_02_01_m3_f3g_u6_1_2_003": 4, "f1_92_02_01_m3_f3g_u6_1_2_006": 3, "f1_92_02_01_m3_f3g_u6_1_3_001": 3, "f1_92_02_01_m3_f3g_u6_1_3_008": 4, "f1_92_02_01_m3_f3h_u5_1_1_001": 3, "f1_92_02_01_m3_f3h_u5_1_1_002": 4, "f1_92_02_01_m3_f3h_u5_1_1_004": 3, "f1_92_02_01_m3_f3h_u5_1_1_006": 2, "f1_92_02_01_m3_f3h_u5_1_1_008": 4, "f1_92_02_01_m3_f3h_u5_1_1_015": 3, "f1_92_02_01_m3_f3h_u5_1_2_001": 4, "f1_92_02_01_m3_f3h_u5_1_2_002": 3, "f1_92_02_01_m3_f3h_u5_1_2_003": 4, "f1_92_02_01_m3_f3h_u5_1_2_006": 2, "f1_92_02_01_m3_f3h_u5_1_3_001": 4, "f1_92_02_01_m3_f3h_u5_1_3_009": 4, "f1_92_02_01_m3_f3i_u6_1_1_001": 3, "f1_92_02_01_m3_f3i_u6_1_1_002": 4, "f1_92_02_01_m3_f3i_u6_1_1_003": 3, "f1_92_02_01_m3_f3i_u6_1_1_006": 4, "f1_92_02_01_m3_f3i_u6_1_1_008": 4, "f1_92_02_01_m3_f3i_u6_1_1_010": 4, "f1_92_02_01_m3_f3i_u6_1_2_001": 2, "f1_92_02_01_m3_f3i_u6_1_2_002": 3, "f1_92_02_01_m3_f3i_u6_1_2_006": 4, "f1_92_02_01_m3_f3i_u6_1_2_007": 4, "f1_92_02_01_m3_f3j_u4_2_1_001": 3, "f1_92_02_01_m3_f3j_u4_2_1_002": 3, "f1_92_02_01_m3_f3j_u4_2_1_003": 4, "f1_92_02_01_m3_f3j_u4_2_1_008": 4, "f1_92_02_01_m3_f3j_u4_2_2_001": 4, "f1_92_02_01_m3_f3j_u4_2_2_005": 4, "f1_92_02_01_m3_f3j_u4_2_2_008": 3, "f1_92_02_01_m3_f3j_u4_2_3_001": 4, "f1_92_02_01_m3_f3j_u4_2_3_002": 4, "f1_92_02_01_m3_f3j_u4_2_3_003": 4, "f1_92_02_01_m3_f3j_u4_2_3_004": 4, "f1_92_02_01_m3_f3j_u4_2_3_006": 4, "f1_92_02_01_m3_f3j_u4_2_3_007": 4, "f1_92_02_01_m3_f3j_u4_2_3_014": 4};
const __F1_NAMES={"f1_92_02_01_m3_f3a_u5_1_1_001": "추가 변형 f1_92_02_01_m3_f3a_u5_1_1_001", "f1_92_02_01_m3_f3a_u5_1_1_002": "추가 변형 f1_92_02_01_m3_f3a_u5_1_1_002", "f1_92_02_01_m3_f3a_u5_1_1_005": "추가 변형 f1_92_02_01_m3_f3a_u5_1_1_005", "f1_92_02_01_m3_f3a_u5_1_1_007": "추가 변형 f1_92_02_01_m3_f3a_u5_1_1_007", "f1_92_02_01_m3_f3a_u5_1_1_008": "추가 변형 f1_92_02_01_m3_f3a_u5_1_1_008", "f1_92_02_01_m3_f3a_u5_1_1_010": "추가 변형 f1_92_02_01_m3_f3a_u5_1_1_010", "f1_92_02_01_m3_f3a_u5_1_2_001": "추가 변형 f1_92_02_01_m3_f3a_u5_1_2_001", "f1_92_02_01_m3_f3a_u5_1_2_002": "추가 변형 f1_92_02_01_m3_f3a_u5_1_2_002", "f1_92_02_01_m3_f3a_u5_1_2_004": "추가 변형 f1_92_02_01_m3_f3a_u5_1_2_004", "f1_92_02_01_m3_f3a_u5_1_2_005": "추가 변형 f1_92_02_01_m3_f3a_u5_1_2_005", "f1_92_02_01_m3_f3a_u5_1_2_007": "추가 변형 f1_92_02_01_m3_f3a_u5_1_2_007", "f1_92_02_01_m3_f3a_u5_1_3_001": "추가 변형 f1_92_02_01_m3_f3a_u5_1_3_001", "f1_92_02_01_m3_f3a_u5_1_3_002": "추가 변형 f1_92_02_01_m3_f3a_u5_1_3_002", "f1_92_02_01_m3_f3a_u5_1_3_005": "추가 변형 f1_92_02_01_m3_f3a_u5_1_3_005", "f1_92_02_01_m3_f3a_u5_1_3_008": "추가 변형 f1_92_02_01_m3_f3a_u5_1_3_008", "f1_92_02_01_m3_f3b_u5_1_1_001": "추가 변형 f1_92_02_01_m3_f3b_u5_1_1_001", "f1_92_02_01_m3_f3b_u5_1_1_002": "추가 변형 f1_92_02_01_m3_f3b_u5_1_1_002", "f1_92_02_01_m3_f3b_u5_1_1_003": "추가 변형 f1_92_02_01_m3_f3b_u5_1_1_003", "f1_92_02_01_m3_f3b_u5_1_1_007": "추가 변형 f1_92_02_01_m3_f3b_u5_1_1_007", "f1_92_02_01_m3_f3b_u5_1_1_011": "추가 변형 f1_92_02_01_m3_f3b_u5_1_1_011", "f1_92_02_01_m3_f3b_u5_1_2_001": "추가 변형 f1_92_02_01_m3_f3b_u5_1_2_001", "f1_92_02_01_m3_f3b_u5_1_2_003": "추가 변형 f1_92_02_01_m3_f3b_u5_1_2_003", "f1_92_02_01_m3_f3b_u5_1_2_007": "추가 변형 f1_92_02_01_m3_f3b_u5_1_2_007", "f1_92_02_01_m3_f3b_u5_1_2_014": "추가 변형 f1_92_02_01_m3_f3b_u5_1_2_014", "f1_92_02_01_m3_f3b_u5_1_3_001": "추가 변형 f1_92_02_01_m3_f3b_u5_1_3_001", "f1_92_02_01_m3_f3b_u5_1_3_002": "추가 변형 f1_92_02_01_m3_f3b_u5_1_3_002", "f1_92_02_01_m3_f3b_u5_1_3_003": "추가 변형 f1_92_02_01_m3_f3b_u5_1_3_003", "f1_92_02_01_m3_f3b_u5_1_3_007": "추가 변형 f1_92_02_01_m3_f3b_u5_1_3_007", "f1_92_02_01_m3_f3b_u5_1_3_009": "추가 변형 f1_92_02_01_m3_f3b_u5_1_3_009", "f1_92_02_01_m3_f3c_u6_1_1_001": "추가 변형 f1_92_02_01_m3_f3c_u6_1_1_001", "f1_92_02_01_m3_f3c_u6_1_1_002": "추가 변형 f1_92_02_01_m3_f3c_u6_1_1_002", "f1_92_02_01_m3_f3c_u6_1_1_003": "추가 변형 f1_92_02_01_m3_f3c_u6_1_1_003", "f1_92_02_01_m3_f3c_u6_1_1_004": "추가 변형 f1_92_02_01_m3_f3c_u6_1_1_004", "f1_92_02_01_m3_f3c_u6_1_1_005": "추가 변형 f1_92_02_01_m3_f3c_u6_1_1_005", "f1_92_02_01_m3_f3c_u6_1_1_007": "추가 변형 f1_92_02_01_m3_f3c_u6_1_1_007", "f1_92_02_01_m3_f3c_u6_1_1_008": "추가 변형 f1_92_02_01_m3_f3c_u6_1_1_008", "f1_92_02_01_m3_f3c_u6_1_1_010": "추가 변형 f1_92_02_01_m3_f3c_u6_1_1_010", "f1_92_02_01_m3_f3c_u6_1_2_001": "추가 변형 f1_92_02_01_m3_f3c_u6_1_2_001", "f1_92_02_01_m3_f3c_u6_1_2_002": "추가 변형 f1_92_02_01_m3_f3c_u6_1_2_002", "f1_92_02_01_m3_f3c_u6_1_2_004": "추가 변형 f1_92_02_01_m3_f3c_u6_1_2_004", "f1_92_02_01_m3_f3c_u6_1_2_005": "추가 변형 f1_92_02_01_m3_f3c_u6_1_2_005", "f1_92_02_01_m3_f3c_u6_1_2_007": "추가 변형 f1_92_02_01_m3_f3c_u6_1_2_007", "f1_92_02_01_m3_f3c_u6_1_2_010": "추가 변형 f1_92_02_01_m3_f3c_u6_1_2_010", "f1_92_02_01_m3_f3c_u6_1_2_011": "추가 변형 f1_92_02_01_m3_f3c_u6_1_2_011", "f1_92_02_01_m3_f3c_u6_1_3_001": "추가 변형 f1_92_02_01_m3_f3c_u6_1_3_001", "f1_92_02_01_m3_f3c_u6_1_3_003": "추가 변형 f1_92_02_01_m3_f3c_u6_1_3_003", "f1_92_02_01_m3_f3c_u6_1_3_004": "추가 변형 f1_92_02_01_m3_f3c_u6_1_3_004", "f1_92_02_01_m3_f3c_u6_1_3_006": "추가 변형 f1_92_02_01_m3_f3c_u6_1_3_006", "f1_92_02_01_m3_f3c_u6_1_3_009": "추가 변형 f1_92_02_01_m3_f3c_u6_1_3_009", "f1_92_02_01_m3_f3d_u5_1_1_001": "추가 변형 f1_92_02_01_m3_f3d_u5_1_1_001", "f1_92_02_01_m3_f3d_u5_1_1_002": "추가 변형 f1_92_02_01_m3_f3d_u5_1_1_002", "f1_92_02_01_m3_f3d_u5_1_1_003": "추가 변형 f1_92_02_01_m3_f3d_u5_1_1_003", "f1_92_02_01_m3_f3d_u5_1_1_005": "추가 변형 f1_92_02_01_m3_f3d_u5_1_1_005", "f1_92_02_01_m3_f3d_u5_1_1_006": "추가 변형 f1_92_02_01_m3_f3d_u5_1_1_006", "f1_92_02_01_m3_f3d_u5_1_1_009": "추가 변형 f1_92_02_01_m3_f3d_u5_1_1_009", "f1_92_02_01_m3_f3d_u5_1_1_011": "추가 변형 f1_92_02_01_m3_f3d_u5_1_1_011", "f1_92_02_01_m3_f3d_u5_1_1_013": "추가 변형 f1_92_02_01_m3_f3d_u5_1_1_013", "f1_92_02_01_m3_f3d_u5_1_2_001": "추가 변형 f1_92_02_01_m3_f3d_u5_1_2_001", "f1_92_02_01_m3_f3d_u5_1_2_002": "추가 변형 f1_92_02_01_m3_f3d_u5_1_2_002", "f1_92_02_01_m3_f3d_u5_1_2_003": "추가 변형 f1_92_02_01_m3_f3d_u5_1_2_003", "f1_92_02_01_m3_f3d_u5_1_2_005": "추가 변형 f1_92_02_01_m3_f3d_u5_1_2_005", "f1_92_02_01_m3_f3d_u5_1_2_008": "추가 변형 f1_92_02_01_m3_f3d_u5_1_2_008", "f1_92_02_01_m3_f3d_u5_1_2_011": "추가 변형 f1_92_02_01_m3_f3d_u5_1_2_011", "f1_92_02_01_m3_f3d_u5_1_3_001": "추가 변형 f1_92_02_01_m3_f3d_u5_1_3_001", "f1_92_02_01_m3_f3d_u5_1_3_002": "추가 변형 f1_92_02_01_m3_f3d_u5_1_3_002", "f1_92_02_01_m3_f3d_u5_1_3_006": "추가 변형 f1_92_02_01_m3_f3d_u5_1_3_006", "f1_92_02_01_m3_f3d_u5_1_3_007": "추가 변형 f1_92_02_01_m3_f3d_u5_1_3_007", "f1_92_02_01_m3_f3d_u5_1_3_008": "추가 변형 f1_92_02_01_m3_f3d_u5_1_3_008", "f1_92_02_01_m3_f3d_u5_1_3_011": "추가 변형 f1_92_02_01_m3_f3d_u5_1_3_011", "f1_92_02_01_m3_f3d_u5_1_3_018": "추가 변형 f1_92_02_01_m3_f3d_u5_1_3_018", "f1_92_02_01_m3_f3e_u5_1_1_001": "추가 변형 f1_92_02_01_m3_f3e_u5_1_1_001", "f1_92_02_01_m3_f3e_u5_1_1_002": "추가 변형 f1_92_02_01_m3_f3e_u5_1_1_002", "f1_92_02_01_m3_f3e_u5_1_1_003": "추가 변형 f1_92_02_01_m3_f3e_u5_1_1_003", "f1_92_02_01_m3_f3e_u5_1_1_006": "추가 변형 f1_92_02_01_m3_f3e_u5_1_1_006", "f1_92_02_01_m3_f3e_u5_1_1_008": "추가 변형 f1_92_02_01_m3_f3e_u5_1_1_008", "f1_92_02_01_m3_f3e_u5_1_1_009": "추가 변형 f1_92_02_01_m3_f3e_u5_1_1_009", "f1_92_02_01_m3_f3e_u5_1_2_001": "추가 변형 f1_92_02_01_m3_f3e_u5_1_2_001", "f1_92_02_01_m3_f3e_u5_1_2_002": "추가 변형 f1_92_02_01_m3_f3e_u5_1_2_002", "f1_92_02_01_m3_f3e_u5_1_2_004": "추가 변형 f1_92_02_01_m3_f3e_u5_1_2_004", "f1_92_02_01_m3_f3e_u5_1_2_009": "추가 변형 f1_92_02_01_m3_f3e_u5_1_2_009", "f1_92_02_01_m3_f3e_u5_1_3_001": "추가 변형 f1_92_02_01_m3_f3e_u5_1_3_001", "f1_92_02_01_m3_f3e_u5_1_3_009": "추가 변형 f1_92_02_01_m3_f3e_u5_1_3_009", "f1_92_02_01_m3_f3f_u5_1_1_001": "추가 변형 f1_92_02_01_m3_f3f_u5_1_1_001", "f1_92_02_01_m3_f3f_u5_1_1_002": "추가 변형 f1_92_02_01_m3_f3f_u5_1_1_002", "f1_92_02_01_m3_f3f_u5_1_1_003": "추가 변형 f1_92_02_01_m3_f3f_u5_1_1_003", "f1_92_02_01_m3_f3f_u5_1_1_006": "추가 변형 f1_92_02_01_m3_f3f_u5_1_1_006", "f1_92_02_01_m3_f3f_u5_1_1_007": "추가 변형 f1_92_02_01_m3_f3f_u5_1_1_007", "f1_92_02_01_m3_f3f_u5_1_1_008": "추가 변형 f1_92_02_01_m3_f3f_u5_1_1_008", "f1_92_02_01_m3_f3f_u5_1_1_010": "추가 변형 f1_92_02_01_m3_f3f_u5_1_1_010", "f1_92_02_01_m3_f3f_u5_1_2_001": "추가 변형 f1_92_02_01_m3_f3f_u5_1_2_001", "f1_92_02_01_m3_f3f_u5_1_2_003": "추가 변형 f1_92_02_01_m3_f3f_u5_1_2_003", "f1_92_02_01_m3_f3f_u5_1_2_006": "추가 변형 f1_92_02_01_m3_f3f_u5_1_2_006", "f1_92_02_01_m3_f3f_u5_1_2_007": "추가 변형 f1_92_02_01_m3_f3f_u5_1_2_007", "f1_92_02_01_m3_f3f_u5_1_2_008": "추가 변형 f1_92_02_01_m3_f3f_u5_1_2_008", "f1_92_02_01_m3_f3f_u5_1_2_010": "추가 변형 f1_92_02_01_m3_f3f_u5_1_2_010", "f1_92_02_01_m3_f3g_u6_1_1_001": "추가 변형 f1_92_02_01_m3_f3g_u6_1_1_001", "f1_92_02_01_m3_f3g_u6_1_1_003": "추가 변형 f1_92_02_01_m3_f3g_u6_1_1_003", "f1_92_02_01_m3_f3g_u6_1_1_005": "추가 변형 f1_92_02_01_m3_f3g_u6_1_1_005", "f1_92_02_01_m3_f3g_u6_1_1_007": "추가 변형 f1_92_02_01_m3_f3g_u6_1_1_007", "f1_92_02_01_m3_f3g_u6_1_2_001": "추가 변형 f1_92_02_01_m3_f3g_u6_1_2_001", "f1_92_02_01_m3_f3g_u6_1_2_002": "추가 변형 f1_92_02_01_m3_f3g_u6_1_2_002", "f1_92_02_01_m3_f3g_u6_1_2_003": "추가 변형 f1_92_02_01_m3_f3g_u6_1_2_003", "f1_92_02_01_m3_f3g_u6_1_2_006": "추가 변형 f1_92_02_01_m3_f3g_u6_1_2_006", "f1_92_02_01_m3_f3g_u6_1_3_001": "추가 변형 f1_92_02_01_m3_f3g_u6_1_3_001", "f1_92_02_01_m3_f3g_u6_1_3_008": "추가 변형 f1_92_02_01_m3_f3g_u6_1_3_008", "f1_92_02_01_m3_f3h_u5_1_1_001": "추가 변형 f1_92_02_01_m3_f3h_u5_1_1_001", "f1_92_02_01_m3_f3h_u5_1_1_002": "추가 변형 f1_92_02_01_m3_f3h_u5_1_1_002", "f1_92_02_01_m3_f3h_u5_1_1_004": "추가 변형 f1_92_02_01_m3_f3h_u5_1_1_004", "f1_92_02_01_m3_f3h_u5_1_1_006": "추가 변형 f1_92_02_01_m3_f3h_u5_1_1_006", "f1_92_02_01_m3_f3h_u5_1_1_008": "추가 변형 f1_92_02_01_m3_f3h_u5_1_1_008", "f1_92_02_01_m3_f3h_u5_1_1_015": "추가 변형 f1_92_02_01_m3_f3h_u5_1_1_015", "f1_92_02_01_m3_f3h_u5_1_2_001": "추가 변형 f1_92_02_01_m3_f3h_u5_1_2_001", "f1_92_02_01_m3_f3h_u5_1_2_002": "추가 변형 f1_92_02_01_m3_f3h_u5_1_2_002", "f1_92_02_01_m3_f3h_u5_1_2_003": "추가 변형 f1_92_02_01_m3_f3h_u5_1_2_003", "f1_92_02_01_m3_f3h_u5_1_2_006": "추가 변형 f1_92_02_01_m3_f3h_u5_1_2_006", "f1_92_02_01_m3_f3h_u5_1_3_001": "추가 변형 f1_92_02_01_m3_f3h_u5_1_3_001", "f1_92_02_01_m3_f3h_u5_1_3_009": "추가 변형 f1_92_02_01_m3_f3h_u5_1_3_009", "f1_92_02_01_m3_f3i_u6_1_1_001": "추가 변형 f1_92_02_01_m3_f3i_u6_1_1_001", "f1_92_02_01_m3_f3i_u6_1_1_002": "추가 변형 f1_92_02_01_m3_f3i_u6_1_1_002", "f1_92_02_01_m3_f3i_u6_1_1_003": "추가 변형 f1_92_02_01_m3_f3i_u6_1_1_003", "f1_92_02_01_m3_f3i_u6_1_1_006": "추가 변형 f1_92_02_01_m3_f3i_u6_1_1_006", "f1_92_02_01_m3_f3i_u6_1_1_008": "추가 변형 f1_92_02_01_m3_f3i_u6_1_1_008", "f1_92_02_01_m3_f3i_u6_1_1_010": "추가 변형 f1_92_02_01_m3_f3i_u6_1_1_010", "f1_92_02_01_m3_f3i_u6_1_2_001": "추가 변형 f1_92_02_01_m3_f3i_u6_1_2_001", "f1_92_02_01_m3_f3i_u6_1_2_002": "추가 변형 f1_92_02_01_m3_f3i_u6_1_2_002", "f1_92_02_01_m3_f3i_u6_1_2_006": "추가 변형 f1_92_02_01_m3_f3i_u6_1_2_006", "f1_92_02_01_m3_f3i_u6_1_2_007": "추가 변형 f1_92_02_01_m3_f3i_u6_1_2_007", "f1_92_02_01_m3_f3j_u4_2_1_001": "추가 변형 f1_92_02_01_m3_f3j_u4_2_1_001", "f1_92_02_01_m3_f3j_u4_2_1_002": "추가 변형 f1_92_02_01_m3_f3j_u4_2_1_002", "f1_92_02_01_m3_f3j_u4_2_1_003": "추가 변형 f1_92_02_01_m3_f3j_u4_2_1_003", "f1_92_02_01_m3_f3j_u4_2_1_008": "추가 변형 f1_92_02_01_m3_f3j_u4_2_1_008", "f1_92_02_01_m3_f3j_u4_2_2_001": "추가 변형 f1_92_02_01_m3_f3j_u4_2_2_001", "f1_92_02_01_m3_f3j_u4_2_2_005": "추가 변형 f1_92_02_01_m3_f3j_u4_2_2_005", "f1_92_02_01_m3_f3j_u4_2_2_008": "추가 변형 f1_92_02_01_m3_f3j_u4_2_2_008", "f1_92_02_01_m3_f3j_u4_2_3_001": "추가 변형 f1_92_02_01_m3_f3j_u4_2_3_001", "f1_92_02_01_m3_f3j_u4_2_3_002": "추가 변형 f1_92_02_01_m3_f3j_u4_2_3_002", "f1_92_02_01_m3_f3j_u4_2_3_003": "추가 변형 f1_92_02_01_m3_f3j_u4_2_3_003", "f1_92_02_01_m3_f3j_u4_2_3_004": "추가 변형 f1_92_02_01_m3_f3j_u4_2_3_004", "f1_92_02_01_m3_f3j_u4_2_3_006": "추가 변형 f1_92_02_01_m3_f3j_u4_2_3_006", "f1_92_02_01_m3_f3j_u4_2_3_007": "추가 변형 f1_92_02_01_m3_f3j_u4_2_3_007", "f1_92_02_01_m3_f3j_u4_2_3_014": "추가 변형 f1_92_02_01_m3_f3j_u4_2_3_014"};
const __F1_IDS=["f1_92_02_01_m3_f3a_u5_1_1_001", "f1_92_02_01_m3_f3a_u5_1_1_002", "f1_92_02_01_m3_f3a_u5_1_1_005", "f1_92_02_01_m3_f3a_u5_1_1_007", "f1_92_02_01_m3_f3a_u5_1_1_008", "f1_92_02_01_m3_f3a_u5_1_1_010", "f1_92_02_01_m3_f3a_u5_1_2_001", "f1_92_02_01_m3_f3a_u5_1_2_002", "f1_92_02_01_m3_f3a_u5_1_2_004", "f1_92_02_01_m3_f3a_u5_1_2_005", "f1_92_02_01_m3_f3a_u5_1_2_007", "f1_92_02_01_m3_f3a_u5_1_3_001", "f1_92_02_01_m3_f3a_u5_1_3_002", "f1_92_02_01_m3_f3a_u5_1_3_005", "f1_92_02_01_m3_f3a_u5_1_3_008", "f1_92_02_01_m3_f3b_u5_1_1_001", "f1_92_02_01_m3_f3b_u5_1_1_002", "f1_92_02_01_m3_f3b_u5_1_1_003", "f1_92_02_01_m3_f3b_u5_1_1_007", "f1_92_02_01_m3_f3b_u5_1_1_011", "f1_92_02_01_m3_f3b_u5_1_2_001", "f1_92_02_01_m3_f3b_u5_1_2_003", "f1_92_02_01_m3_f3b_u5_1_2_007", "f1_92_02_01_m3_f3b_u5_1_2_014", "f1_92_02_01_m3_f3b_u5_1_3_001", "f1_92_02_01_m3_f3b_u5_1_3_002", "f1_92_02_01_m3_f3b_u5_1_3_003", "f1_92_02_01_m3_f3b_u5_1_3_007", "f1_92_02_01_m3_f3b_u5_1_3_009", "f1_92_02_01_m3_f3c_u6_1_1_001", "f1_92_02_01_m3_f3c_u6_1_1_002", "f1_92_02_01_m3_f3c_u6_1_1_003", "f1_92_02_01_m3_f3c_u6_1_1_004", "f1_92_02_01_m3_f3c_u6_1_1_005", "f1_92_02_01_m3_f3c_u6_1_1_007", "f1_92_02_01_m3_f3c_u6_1_1_008", "f1_92_02_01_m3_f3c_u6_1_1_010", "f1_92_02_01_m3_f3c_u6_1_2_001", "f1_92_02_01_m3_f3c_u6_1_2_002", "f1_92_02_01_m3_f3c_u6_1_2_004", "f1_92_02_01_m3_f3c_u6_1_2_005", "f1_92_02_01_m3_f3c_u6_1_2_007", "f1_92_02_01_m3_f3c_u6_1_2_010", "f1_92_02_01_m3_f3c_u6_1_2_011", "f1_92_02_01_m3_f3c_u6_1_3_001", "f1_92_02_01_m3_f3c_u6_1_3_003", "f1_92_02_01_m3_f3c_u6_1_3_004", "f1_92_02_01_m3_f3c_u6_1_3_006", "f1_92_02_01_m3_f3c_u6_1_3_009", "f1_92_02_01_m3_f3d_u5_1_1_001", "f1_92_02_01_m3_f3d_u5_1_1_002", "f1_92_02_01_m3_f3d_u5_1_1_003", "f1_92_02_01_m3_f3d_u5_1_1_005", "f1_92_02_01_m3_f3d_u5_1_1_006", "f1_92_02_01_m3_f3d_u5_1_1_009", "f1_92_02_01_m3_f3d_u5_1_1_011", "f1_92_02_01_m3_f3d_u5_1_1_013", "f1_92_02_01_m3_f3d_u5_1_2_001", "f1_92_02_01_m3_f3d_u5_1_2_002", "f1_92_02_01_m3_f3d_u5_1_2_003", "f1_92_02_01_m3_f3d_u5_1_2_005", "f1_92_02_01_m3_f3d_u5_1_2_008", "f1_92_02_01_m3_f3d_u5_1_2_011", "f1_92_02_01_m3_f3d_u5_1_3_001", "f1_92_02_01_m3_f3d_u5_1_3_002", "f1_92_02_01_m3_f3d_u5_1_3_006", "f1_92_02_01_m3_f3d_u5_1_3_007", "f1_92_02_01_m3_f3d_u5_1_3_008", "f1_92_02_01_m3_f3d_u5_1_3_011", "f1_92_02_01_m3_f3d_u5_1_3_018", "f1_92_02_01_m3_f3e_u5_1_1_001", "f1_92_02_01_m3_f3e_u5_1_1_002", "f1_92_02_01_m3_f3e_u5_1_1_003", "f1_92_02_01_m3_f3e_u5_1_1_006", "f1_92_02_01_m3_f3e_u5_1_1_008", "f1_92_02_01_m3_f3e_u5_1_1_009", "f1_92_02_01_m3_f3e_u5_1_2_001", "f1_92_02_01_m3_f3e_u5_1_2_002", "f1_92_02_01_m3_f3e_u5_1_2_004", "f1_92_02_01_m3_f3e_u5_1_2_009", "f1_92_02_01_m3_f3e_u5_1_3_001", "f1_92_02_01_m3_f3e_u5_1_3_009", "f1_92_02_01_m3_f3f_u5_1_1_001", "f1_92_02_01_m3_f3f_u5_1_1_002", "f1_92_02_01_m3_f3f_u5_1_1_003", "f1_92_02_01_m3_f3f_u5_1_1_006", "f1_92_02_01_m3_f3f_u5_1_1_007", "f1_92_02_01_m3_f3f_u5_1_1_008", "f1_92_02_01_m3_f3f_u5_1_1_010", "f1_92_02_01_m3_f3f_u5_1_2_001", "f1_92_02_01_m3_f3f_u5_1_2_003", "f1_92_02_01_m3_f3f_u5_1_2_006", "f1_92_02_01_m3_f3f_u5_1_2_007", "f1_92_02_01_m3_f3f_u5_1_2_008", "f1_92_02_01_m3_f3f_u5_1_2_010", "f1_92_02_01_m3_f3g_u6_1_1_001", "f1_92_02_01_m3_f3g_u6_1_1_003", "f1_92_02_01_m3_f3g_u6_1_1_005", "f1_92_02_01_m3_f3g_u6_1_1_007", "f1_92_02_01_m3_f3g_u6_1_2_001", "f1_92_02_01_m3_f3g_u6_1_2_002", "f1_92_02_01_m3_f3g_u6_1_2_003", "f1_92_02_01_m3_f3g_u6_1_2_006", "f1_92_02_01_m3_f3g_u6_1_3_001", "f1_92_02_01_m3_f3g_u6_1_3_008", "f1_92_02_01_m3_f3h_u5_1_1_001", "f1_92_02_01_m3_f3h_u5_1_1_002", "f1_92_02_01_m3_f3h_u5_1_1_004", "f1_92_02_01_m3_f3h_u5_1_1_006", "f1_92_02_01_m3_f3h_u5_1_1_008", "f1_92_02_01_m3_f3h_u5_1_1_015", "f1_92_02_01_m3_f3h_u5_1_2_001", "f1_92_02_01_m3_f3h_u5_1_2_002", "f1_92_02_01_m3_f3h_u5_1_2_003", "f1_92_02_01_m3_f3h_u5_1_2_006", "f1_92_02_01_m3_f3h_u5_1_3_001", "f1_92_02_01_m3_f3h_u5_1_3_009", "f1_92_02_01_m3_f3i_u6_1_1_001", "f1_92_02_01_m3_f3i_u6_1_1_002", "f1_92_02_01_m3_f3i_u6_1_1_003", "f1_92_02_01_m3_f3i_u6_1_1_006", "f1_92_02_01_m3_f3i_u6_1_1_008", "f1_92_02_01_m3_f3i_u6_1_1_010", "f1_92_02_01_m3_f3i_u6_1_2_001", "f1_92_02_01_m3_f3i_u6_1_2_002", "f1_92_02_01_m3_f3i_u6_1_2_006", "f1_92_02_01_m3_f3i_u6_1_2_007", "f1_92_02_01_m3_f3j_u4_2_1_001", "f1_92_02_01_m3_f3j_u4_2_1_002", "f1_92_02_01_m3_f3j_u4_2_1_003", "f1_92_02_01_m3_f3j_u4_2_1_008", "f1_92_02_01_m3_f3j_u4_2_2_001", "f1_92_02_01_m3_f3j_u4_2_2_005", "f1_92_02_01_m3_f3j_u4_2_2_008", "f1_92_02_01_m3_f3j_u4_2_3_001", "f1_92_02_01_m3_f3j_u4_2_3_002", "f1_92_02_01_m3_f3j_u4_2_3_003", "f1_92_02_01_m3_f3j_u4_2_3_004", "f1_92_02_01_m3_f3j_u4_2_3_006", "f1_92_02_01_m3_f3j_u4_2_3_007", "f1_92_02_01_m3_f3j_u4_2_3_014"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m3_circle2",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();
(function(){
let __F1_R;
const __F1_RESETS=[];
const Math=Object.create(globalThis.Math);Object.defineProperty(Math,"random",{value:()=>__F1_R.next()});


function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function gcd(a, b) {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) { [a, b] = [b, a % b]; }
  return a || 1;
}
function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}
function frac(n, d) {
  if (d < 0) { n = -n; d = -d; }
  if (n === 0) return "0";
  const g = gcd(n, d);
  n /= g; d /= g;
  if (d === 1) return String(n);
  return n < 0 ? `-\\dfrac{${-n}}{${d}}` : `\\dfrac{${n}}{${d}}`;
}
function simplifySqrt(n) {
  n = Math.round(n);
  if (n <= 0) return [0, 1];
  let coef = 1, rad = n;
  for (let i = 2; i * i <= rad; i++) {
    while (rad % (i * i) === 0) {
      coef *= i;
      rad /= i * i;
    }
  }
  return [coef, rad];
}
function fmtSqrt(coef, rad) {
  if (coef === 0) return "0";
  if (rad === 1) return String(coef);
  if (coef === 1) return `\\sqrt{${rad}}`;
  if (coef === -1) return `-\\sqrt{${rad}}`;
  return `${coef}\\sqrt{${rad}}`;
}
function fmtSqrtN(n) {
  const [c, r] = simplifySqrt(n);
  return fmtSqrt(c, r);
}
function makeChoices(correct, distractors) {
  const marks = ['①', '②', '③', '④', '⑤'];
  const pool = [String(correct)];
  for (const d of distractors) {
    const s = String(d);
    if (s && !pool.includes(s)) pool.push(s);
    if (pool.length === 5) break;
  }
  let guard = 0;
  while (pool.length < 5 && guard < 50) {
    guard++;
    const cand = `$${guard + 10}$`;
    if (!pool.includes(cand)) pool.push(cand);
  }
  const shuffled = shuffle(pool);
  const idx = shuffled.indexOf(String(correct));
  return { choices: shuffled, answer: marks[idx] };
}
function escHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Picture_Tool SVG helpers (기하-수치 동기화 & 인접 각 호 어긋남 처리)
const PT = {
  svg(w, h, body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="max-width:100%;height:auto;"><rect width="100%" height="100%" fill="white"/>${body}</svg>`;
  },
  line(x1, y1, x2, y2, opts = {}) {
    const dash = opts.dash ? ` stroke-dasharray="${opts.dash}"` : '';
    const sw = opts.sw || 1.5;
    const col = opts.col || '#111';
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="${sw}"${dash}/>`;
  },
  text(x, y, txt, opts = {}) {
    const fs = opts.fs || 13;
    const anchor = opts.anchor || 'middle';
    const col = opts.col || '#111';
    const italic = opts.italic ? ' font-style="italic"' : '';
    return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" dominant-baseline="middle" font-size="${fs}" font-family="Times New Roman, serif" fill="${col}" stroke="white" stroke-width="3" paint-order="stroke"${italic}>${escHtml(txt)}</text>`;
  },
  dot(x, y, r = 3, col = '#111') {
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${col}"/>`;
  },
  rightAngle(vx, vy, p1x, p1y, p2x, p2y, sz = 9) {
    const d1 = Math.hypot(p1x - vx, p1y - vy) || 1;
    const d2 = Math.hypot(p2x - vx, p2y - vy) || 1;
    const u1x = (p1x - vx) / d1 * sz, u1y = (p1y - vy) / d1 * sz;
    const u2x = (p2x - vx) / d2 * sz, u2y = (p2y - vy) / d2 * sz;
    return `<path d="M ${(vx + u1x).toFixed(1)},${(vy + u1y).toFixed(1)} L ${(vx + u1x + u2x).toFixed(1)},${(vy + u1y + u2y).toFixed(1)} L ${(vx + u2x).toFixed(1)},${(vy + u2y).toFixed(1)}" fill="none" stroke="#111" stroke-width="1.1"/>`;
  },
  angleArc(vx, vy, p1x, p1y, p2x, p2y, r = 20, label = '', col = '#2563eb') {
    let a1 = Math.atan2(p1y - vy, p1x - vx);
    let a2 = Math.atan2(p2y - vy, p2x - vx);
    let diff = a2 - a1;
    while (diff <= -Math.PI) diff += 2 * Math.PI;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    const sweep = diff >= 0 ? 1 : 0;
    const sx = vx + r * Math.cos(a1), sy = vy + r * Math.sin(a1);
    const ex = vx + r * Math.cos(a2), ey = vy + r * Math.sin(a2);
    let out = `<path d="M ${sx.toFixed(1)},${sy.toFixed(1)} A ${r},${r} 0 0,${sweep} ${ex.toFixed(1)},${ey.toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.3"/>`;
    if (label) {
      const mid = a1 + diff / 2;
      const lr = r + 13;
      out += PT.text(vx + lr * Math.cos(mid), vy + lr * Math.sin(mid), label, { fs: 12, col });
    }
    return out;
  },
  // 인접 각 호 어긋남 처리용 반지름 배열
  staggerRadii: [18, 27, 21, 30],
  drawRightTri(opts) {
    // opts: { aLabel, bLabel, cLabel, abLabel, bcLabel, acLabel, angleA, angleB, w, h }
    const w = opts.w || 220, h = opts.h || 180;
    const deg = opts.deg || 38;
    const rad = deg * Math.PI / 180;
    const base = 120;
    const height = Math.min(115, Math.max(45, base * Math.tan(rad)));
    const Cx = 165, Cy = 140;
    const Ax = Cx - base, Ay = Cy;
    const Bx = Cx, By = Cy - height;
    let body = `<polygon points="${Ax.toFixed(1)},${Ay.toFixed(1)} ${Cx.toFixed(1)},${Cy.toFixed(1)} ${Bx.toFixed(1)},${By.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.6"/>`;
    body += PT.rightAngle(Cx, Cy, Ax, Ay, Bx, By, 9);
    if (opts.angleA) body += PT.angleArc(Ax, Ay, Bx, By, Cx, Cy, 22, opts.angleA);
    if (opts.angleB) body += PT.angleArc(Bx, By, Cx, Cy, Ax, Ay, 22, opts.angleB);
    body += PT.text(Ax - 12, Ay + 6, opts.aLabel || 'A');
    body += PT.text(Bx + 6, By - 12, opts.bLabel || 'B');
    body += PT.text(Cx + 12, Cy + 6, opts.cLabel || 'C');
    if (opts.acLabel) body += PT.text((Ax + Cx) / 2, Cy + 16, opts.acLabel, { fs: 12 });
    if (opts.bcLabel) body += PT.text(Cx + 20, (By + Cy) / 2, opts.bcLabel, { fs: 12 });
    if (opts.abLabel) body += PT.text((Ax + Bx) / 2 - 16, (Ay + By) / 2 - 10, opts.abLabel, { fs: 12 });
    return PT.svg(w, h, body);
  },
  drawNumberLine(opts) {
    const w = opts.w || 280, h = opts.h || 70;
    const min = opts.min ?? -3, max = opts.max ?? 5;
    const pad = 25, y = 38;
    const scale = (w - 2 * pad) / (max - min);
    const toX = v => pad + (v - min) * scale;
    let body = PT.line(pad - 10, y, w - pad + 10, y, { sw: 1.4 });
    body += `<polygon points="${w - pad + 12},${y} ${w - pad + 5},${y - 4} ${w - pad + 5},${y + 4}" fill="#111"/>`;
    for (let v = min; v <= max; v++) {
      const x = toX(v);
      body += PT.line(x, y - 4, x, y + 4, { sw: 1.2 });
      body += PT.text(x, y + 16, String(v), { fs: 11 });
    }
    for (const pt of (opts.points || [])) {
      const x = toX(pt.x);
      body += PT.dot(x, y, 4, pt.col || '#dc2626');
      if (pt.label) body += PT.text(x, y - 16, pt.label, { fs: 12, col: pt.col || '#dc2626' });
    }
    return PT.svg(w, h, body);
  },
  drawCoordPlane(opts) {
    const w = opts.w || 220, h = opts.h || 220;
    const xr = opts.xRange || [-5, 5], yr = opts.yRange || [-5, 5];
    const pad = 22;
    const sx = (w - 2 * pad) / (xr[1] - xr[0]);
    const sy = (h - 2 * pad) / (yr[1] - yr[0]);
    const toX = x => pad + (x - xr[0]) * sx;
    const toY = y => h - pad - (y - yr[0]) * sy;
    const ox = toX(0), oy = toY(0);
    let body = '';
    if (opts.grid !== false) {
      for (let x = xr[0]; x <= xr[1]; x++) body += PT.line(toX(x), pad, toX(x), h - pad, { sw: 0.5, col: '#e5e7eb' });
      for (let y = yr[0]; y <= yr[1]; y++) body += PT.line(pad, toY(y), w - pad, toY(y), { sw: 0.5, col: '#e5e7eb' });
    }
    body += PT.line(pad - 6, oy, w - pad + 6, oy, { sw: 1.3 });
    body += PT.line(ox, h - pad + 6, ox, pad - 6, { sw: 1.3 });
    body += PT.text(w - pad + 12, oy, 'x', { fs: 12, italic: true });
    body += PT.text(ox, pad - 12, 'y', { fs: 12, italic: true });
    body += PT.text(ox - 9, oy + 10, 'O', { fs: 11 });
    for (const fn of (opts.curves || [])) {
      let d = '';
      const steps = 80;
      for (let i = 0; i <= steps; i++) {
        const x = xr[0] + (xr[1] - xr[0]) * i / steps;
        const y = fn.fn(x);
        if (y >= yr[0] - 0.5 && y <= yr[1] + 0.5) {
          const px = toX(x), py = toY(y);
          d += (d === '' ? `M ${px.toFixed(1)},${py.toFixed(1)}` : ` L ${px.toFixed(1)},${py.toFixed(1)}`);
        } else if (d !== '') {
          body += `<path d="${d}" fill="none" stroke="${fn.col || '#2563eb'}" stroke-width="1.8"/>`;
          d = '';
        }
      }
      if (d !== '') body += `<path d="${d}" fill="none" stroke="${fn.col || '#2563eb'}" stroke-width="1.8"/>`;
    }
    for (const pt of (opts.points || [])) {
      const px = toX(pt.x), py = toY(pt.y);
      body += PT.dot(px, py, 3.5, pt.col || '#dc2626');
      if (pt.label) body += PT.text(px + (pt.dx || 10), py + (pt.dy || -10), pt.label, { fs: 11, col: pt.col || '#dc2626' });
    }
    return PT.svg(w, h, body);
  },
  drawCircleScene(opts) {
    // opts: { r, cx, cy, w, h, lines: [[x1,y1,x2,y2,dash]], points: [{x,y,label,dx,dy}], arcs: [{vx,vy,p1x,p1y,p2x,p2y,r,label}], texts: [{x,y,t}] }
    const w = opts.w || 220, h = opts.h || 200;
    const cx = opts.cx || w / 2, cy = opts.cy || h / 2, r = opts.r || 68;
    let body = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#111" stroke-width="1.6"/>`;
    if (opts.showCenter !== false) {
      body += PT.dot(cx, cy, 2.5, '#111');
      body += PT.text(cx - 10, cy + 10, 'O', { fs: 12 });
    }
    for (const l of (opts.lines || [])) {
      body += PT.line(l[0], l[1], l[2], l[3], { dash: l[4] || '' });
    }
    for (const a of (opts.arcs || [])) {
      body += PT.angleArc(a.vx, a.vy, a.p1x, a.p1y, a.p2x, a.p2y, a.r || 20, a.label || '');
    }
    for (const ra of (opts.rightAngles || [])) {
      body += PT.rightAngle(ra.vx, ra.vy, ra.p1x, ra.p1y, ra.p2x, ra.p2y, ra.sz || 8);
    }
    for (const p of (opts.points || [])) {
      body += PT.dot(p.x, p.y, 2.8, '#111');
      if (p.label) body += PT.text(p.x + (p.dx || 0), p.y + (p.dy || -12), p.label, { fs: 12 });
    }
    for (const t of (opts.texts || [])) {
      body += PT.text(t.x, t.y, t.t, { fs: t.fs || 12 });
    }
    return PT.svg(w, h, body);
  }
};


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
  const NOUN_TAIL = '(?=(?:은|는|이|가|을|를|의|에|에서|에게|으로|로|와|과|도|만|까지|부터|보다|처럼|마다|이나|나|이라도|라도|랑|이랑|하고|쪽|앞|뒤|옆|안|밖|속|위|아래|값|수|개|원|명|권|송이|자루|봉지|상자|병|잔|통|판|묶음|세트|들)?(?:[^가-힣]|$))';

  const map = new Map();
  const used = new Set();

  // 1. Scan & map names (2-char -> 2-char, same batchim, no collisions)
  const foundNB = [];
  for (const name of NAMES_NB) {
    if (corpusNoMath.includes(name)) {
      const re = new RegExp('(?<![가-힣])' + escRe(name) + NAME_TAIL);
      if (re.test(corpusNoMath)) {
        foundNB.push(name);
        used.add(name);
      }
    }
  }
  const foundB = [];
  for (const name of NAMES_B) {
    if (corpusNoMath.includes(name)) {
      const re = new RegExp('(?<![가-힣])' + escRe(name) + NAME_TAIL);
      if (re.test(corpusNoMath)) {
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
      if (corpusNoMath.includes(w)) {
        const re = new RegExp('(?<![가-힣])' + escRe(w) + NOUN_TAIL);
        if (re.test(corpusNoMath)) {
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
"f1_92_02_02_m3_f3a_u5_1_1_003":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3a_u5_1_1_006":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3a_u5_1_1_011":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3a_u5_1_1_015":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3a_u5_1_1_016":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3a_u5_1_1_017":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3a_u5_1_1_019":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3a_u5_1_2_006":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3a_u5_1_2_011":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3a_u5_1_2_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3a_u5_1_2_015":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3a_u5_1_2_017":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3a_u5_1_3_003":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3a_u5_1_3_014":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3a_u5_1_3_015":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_1_005":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_1_008":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_1_009":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_1_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_1_014":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_1_015":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_1_017":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_1_018":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_2_002":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_2_004":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_2_005":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_2_008":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_2_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_2_013":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_2_015":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_2_016":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_2_017":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_2_018":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_3_004":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_3_005":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_3_006":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_3_012":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_3_014":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_3_017":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3b_u5_1_3_018":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3c_u6_1_1_006":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3c_u6_1_1_009":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3c_u6_1_1_013":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3c_u6_1_1_014":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3c_u6_1_1_015":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3c_u6_1_1_016":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3c_u6_1_1_017":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3c_u6_1_1_019":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3c_u6_1_1_020":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3c_u6_1_2_003":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3c_u6_1_2_006":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3c_u6_1_2_008":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3c_u6_1_2_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3c_u6_1_2_014":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3c_u6_1_2_015":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3c_u6_1_2_016":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3c_u6_1_2_017":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3c_u6_1_2_019":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3c_u6_1_2_020":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3c_u6_1_3_002":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3c_u6_1_3_005":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3c_u6_1_3_007":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3c_u6_1_3_016":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_1_004":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_1_007":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_1_008":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_1_010":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_1_014":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_1_015":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_1_016":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_1_017":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_1_018":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_1_019":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_1_020":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_2_004":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_2_006":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_2_007":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_2_009":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_2_010":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_2_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_2_013":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_2_014":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_2_015":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_2_016":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_2_019":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_2_020":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_3_003":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_3_004":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_3_005":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_3_009":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_3_010":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_3_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_3_013":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_3_014":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_3_015":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_3_016":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_3_019":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3d_u5_1_3_020":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3e_u5_1_1_004":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3e_u5_1_1_005":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3e_u5_1_1_007":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3e_u5_1_1_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3e_u5_1_1_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3e_u5_1_2_003":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3e_u5_1_2_005":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3e_u5_1_2_006":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3e_u5_1_2_010":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3e_u5_1_2_011":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3e_u5_1_2_012":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3e_u5_1_2_015":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3e_u5_1_3_002":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3e_u5_1_3_003":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3e_u5_1_3_006":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3e_u5_1_3_007":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3e_u5_1_3_011":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3e_u5_1_3_012":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3e_u5_1_3_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3e_u5_1_3_014":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3e_u5_1_3_015":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3f_u5_1_1_005":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3f_u5_1_1_009":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3f_u5_1_1_011":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3f_u5_1_1_012":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3f_u5_1_1_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3f_u5_1_1_014":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3f_u5_1_1_015":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3f_u5_1_1_017":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3f_u5_1_1_019":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3f_u5_1_2_004":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3f_u5_1_2_005":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3f_u5_1_2_009":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3f_u5_1_2_011":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3f_u5_1_2_012":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3f_u5_1_2_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3f_u5_1_2_018":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3f_u5_1_3_005":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3f_u5_1_3_010":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3f_u5_1_3_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3f_u5_1_3_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3g_u6_1_1_002":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3g_u6_1_1_004":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3g_u6_1_1_009":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3g_u6_1_1_010":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3g_u6_1_1_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3g_u6_1_1_018":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3g_u6_1_1_019":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3g_u6_1_2_007":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3g_u6_1_2_008":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3g_u6_1_2_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3g_u6_1_2_013":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3g_u6_1_3_002":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3g_u6_1_3_003":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3g_u6_1_3_006":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3g_u6_1_3_009":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3g_u6_1_3_015":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_1_005":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_1_007":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_1_010":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_1_011":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_1_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_1_014":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_1_016":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_1_017":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_1_018":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_2_004":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_2_008":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_2_011":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_2_012":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_2_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_2_014":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_2_016":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_2_018":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_3_003":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_3_006":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_3_011":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_3_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_3_014":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_3_017":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3h_u5_1_3_019":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_1_004":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_1_005":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_1_009":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_1_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_1_013":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_1_019":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_2_003":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_2_004":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_2_005":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_2_008":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_2_011":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_2_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_2_013":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_2_014":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_2_015":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_2_016":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_2_017":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_2_018":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_2_019":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_2_020":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_3_001":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_3_004":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_3_005":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_3_011":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3i_u6_1_3_015":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_1_004":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_1_005":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_1_006":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_1_007":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_1_010":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_1_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_1_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_1_014":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_1_015":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_1_017":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_1_018":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_1_019":function() {
  const _l_res = (function() {
  const x = randInt(24, 58);
  const central = 2 * x;
  const cx = 110, cy = 100, R = 64;
  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;
  const aP = -95 * Math.PI / 180;
  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200,
    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
    arcs: [
      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  const ansExpr = `$${x}^\\circ$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\circ$`, `$${x + 5}^\\circ$`, `$${x + 10}^\\circ$`, `$${central}^\\circ$`]);
  return {
    stem: `다음 그림의 원 $O$에서 $\\angle AOB=${central}^\\circ$일 때, $\\angle APB=\\angle x$의 크기를 고르시오.`,
    choices,
    answer,
    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\dfrac{1}{2}$이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_1_020":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_2_003":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_2_006":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_2_007":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_2_009":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_2_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_2_012":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_2_013":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_2_015":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_2_017":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_3_011":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_3_016":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_3_017":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_3_018":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_02_m3_f3j_u4_2_3_020":function() {
  const _l_res = (function() {
  const mode = randInt(0, 1);
  const cx = 110, cy = 100, R = 64;
  if (mode === 0) {
    const x = randInt(22, 56);
    const central = 2 * x;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],
      arcs: [
        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },
        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림의 원 $O$에서 중심각 $\\angle AOB=${central}^\\circ$일 때, 원주각 $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `원주각은 중심각의 절반이므로 $\\angle x=\\dfrac{1}{2}\\times ${central}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  } else {
    const a = randInt(25, 58);
    const x = 90 - a;
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);
    const fig = PT.drawCircleScene({
      cx, cy, r: R, w: 220, h: 200,
      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],
      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],
      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],
      arcs: [
        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },
        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }
      ]
    });
    return {
      stem: `다음 그림에서 $\\overline{AB}$는 원 $O$의 지름이고 $\\angle PAB=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
      choices: [],
      answer: String(x),
      solution: `지름에 대한 원주각 $\\angle APB=90^\\circ$이므로 $\\angle x=90^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
      figure: fig
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_92_02_02_m3_f3a_u5_1_1_003": 4, "f1_92_02_02_m3_f3a_u5_1_1_006": 4, "f1_92_02_02_m3_f3a_u5_1_1_011": 3, "f1_92_02_02_m3_f3a_u5_1_1_015": 4, "f1_92_02_02_m3_f3a_u5_1_1_016": 4, "f1_92_02_02_m3_f3a_u5_1_1_017": 4, "f1_92_02_02_m3_f3a_u5_1_1_019": 4, "f1_92_02_02_m3_f3a_u5_1_2_006": 4, "f1_92_02_02_m3_f3a_u5_1_2_011": 3, "f1_92_02_02_m3_f3a_u5_1_2_012": 4, "f1_92_02_02_m3_f3a_u5_1_2_015": 4, "f1_92_02_02_m3_f3a_u5_1_2_017": 4, "f1_92_02_02_m3_f3a_u5_1_3_003": 4, "f1_92_02_02_m3_f3a_u5_1_3_014": 4, "f1_92_02_02_m3_f3a_u5_1_3_015": 4, "f1_92_02_02_m3_f3b_u5_1_1_005": 4, "f1_92_02_02_m3_f3b_u5_1_1_008": 3, "f1_92_02_02_m3_f3b_u5_1_1_009": 3, "f1_92_02_02_m3_f3b_u5_1_1_013": 3, "f1_92_02_02_m3_f3b_u5_1_1_014": 3, "f1_92_02_02_m3_f3b_u5_1_1_015": 4, "f1_92_02_02_m3_f3b_u5_1_1_017": 4, "f1_92_02_02_m3_f3b_u5_1_1_018": 4, "f1_92_02_02_m3_f3b_u5_1_2_002": 4, "f1_92_02_02_m3_f3b_u5_1_2_004": 4, "f1_92_02_02_m3_f3b_u5_1_2_005": 3, "f1_92_02_02_m3_f3b_u5_1_2_008": 3, "f1_92_02_02_m3_f3b_u5_1_2_012": 3, "f1_92_02_02_m3_f3b_u5_1_2_013": 4, "f1_92_02_02_m3_f3b_u5_1_2_015": 4, "f1_92_02_02_m3_f3b_u5_1_2_016": 4, "f1_92_02_02_m3_f3b_u5_1_2_017": 4, "f1_92_02_02_m3_f3b_u5_1_2_018": 4, "f1_92_02_02_m3_f3b_u5_1_3_004": 4, "f1_92_02_02_m3_f3b_u5_1_3_005": 4, "f1_92_02_02_m3_f3b_u5_1_3_006": 3, "f1_92_02_02_m3_f3b_u5_1_3_012": 3, "f1_92_02_02_m3_f3b_u5_1_3_014": 3, "f1_92_02_02_m3_f3b_u5_1_3_017": 4, "f1_92_02_02_m3_f3b_u5_1_3_018": 4, "f1_92_02_02_m3_f3c_u6_1_1_006": 2, "f1_92_02_02_m3_f3c_u6_1_1_009": 3, "f1_92_02_02_m3_f3c_u6_1_1_013": 2, "f1_92_02_02_m3_f3c_u6_1_1_014": 4, "f1_92_02_02_m3_f3c_u6_1_1_015": 4, "f1_92_02_02_m3_f3c_u6_1_1_016": 3, "f1_92_02_02_m3_f3c_u6_1_1_017": 3, "f1_92_02_02_m3_f3c_u6_1_1_019": 3, "f1_92_02_02_m3_f3c_u6_1_1_020": 4, "f1_92_02_02_m3_f3c_u6_1_2_003": 3, "f1_92_02_02_m3_f3c_u6_1_2_006": 3, "f1_92_02_02_m3_f3c_u6_1_2_008": 3, "f1_92_02_02_m3_f3c_u6_1_2_013": 3, "f1_92_02_02_m3_f3c_u6_1_2_014": 4, "f1_92_02_02_m3_f3c_u6_1_2_015": 3, "f1_92_02_02_m3_f3c_u6_1_2_016": 4, "f1_92_02_02_m3_f3c_u6_1_2_017": 4, "f1_92_02_02_m3_f3c_u6_1_2_019": 4, "f1_92_02_02_m3_f3c_u6_1_2_020": 3, "f1_92_02_02_m3_f3c_u6_1_3_002": 3, "f1_92_02_02_m3_f3c_u6_1_3_005": 4, "f1_92_02_02_m3_f3c_u6_1_3_007": 4, "f1_92_02_02_m3_f3c_u6_1_3_016": 4, "f1_92_02_02_m3_f3d_u5_1_1_004": 3, "f1_92_02_02_m3_f3d_u5_1_1_007": 3, "f1_92_02_02_m3_f3d_u5_1_1_008": 2, "f1_92_02_02_m3_f3d_u5_1_1_010": 3, "f1_92_02_02_m3_f3d_u5_1_1_014": 4, "f1_92_02_02_m3_f3d_u5_1_1_015": 3, "f1_92_02_02_m3_f3d_u5_1_1_016": 4, "f1_92_02_02_m3_f3d_u5_1_1_017": 3, "f1_92_02_02_m3_f3d_u5_1_1_018": 4, "f1_92_02_02_m3_f3d_u5_1_1_019": 3, "f1_92_02_02_m3_f3d_u5_1_1_020": 4, "f1_92_02_02_m3_f3d_u5_1_2_004": 4, "f1_92_02_02_m3_f3d_u5_1_2_006": 3, "f1_92_02_02_m3_f3d_u5_1_2_007": 3, "f1_92_02_02_m3_f3d_u5_1_2_009": 3, "f1_92_02_02_m3_f3d_u5_1_2_010": 4, "f1_92_02_02_m3_f3d_u5_1_2_012": 3, "f1_92_02_02_m3_f3d_u5_1_2_013": 3, "f1_92_02_02_m3_f3d_u5_1_2_014": 3, "f1_92_02_02_m3_f3d_u5_1_2_015": 3, "f1_92_02_02_m3_f3d_u5_1_2_016": 4, "f1_92_02_02_m3_f3d_u5_1_2_019": 3, "f1_92_02_02_m3_f3d_u5_1_2_020": 3, "f1_92_02_02_m3_f3d_u5_1_3_003": 4, "f1_92_02_02_m3_f3d_u5_1_3_004": 4, "f1_92_02_02_m3_f3d_u5_1_3_005": 3, "f1_92_02_02_m3_f3d_u5_1_3_009": 3, "f1_92_02_02_m3_f3d_u5_1_3_010": 4, "f1_92_02_02_m3_f3d_u5_1_3_012": 4, "f1_92_02_02_m3_f3d_u5_1_3_013": 3, "f1_92_02_02_m3_f3d_u5_1_3_014": 3, "f1_92_02_02_m3_f3d_u5_1_3_015": 4, "f1_92_02_02_m3_f3d_u5_1_3_016": 3, "f1_92_02_02_m3_f3d_u5_1_3_019": 4, "f1_92_02_02_m3_f3d_u5_1_3_020": 4, "f1_92_02_02_m3_f3e_u5_1_1_004": 4, "f1_92_02_02_m3_f3e_u5_1_1_005": 3, "f1_92_02_02_m3_f3e_u5_1_1_007": 4, "f1_92_02_02_m3_f3e_u5_1_1_011": 3, "f1_92_02_02_m3_f3e_u5_1_1_012": 4, "f1_92_02_02_m3_f3e_u5_1_2_003": 4, "f1_92_02_02_m3_f3e_u5_1_2_005": 4, "f1_92_02_02_m3_f3e_u5_1_2_006": 4, "f1_92_02_02_m3_f3e_u5_1_2_010": 4, "f1_92_02_02_m3_f3e_u5_1_2_011": 4, "f1_92_02_02_m3_f3e_u5_1_2_012": 4, "f1_92_02_02_m3_f3e_u5_1_2_015": 4, "f1_92_02_02_m3_f3e_u5_1_3_002": 4, "f1_92_02_02_m3_f3e_u5_1_3_003": 4, "f1_92_02_02_m3_f3e_u5_1_3_006": 3, "f1_92_02_02_m3_f3e_u5_1_3_007": 4, "f1_92_02_02_m3_f3e_u5_1_3_011": 4, "f1_92_02_02_m3_f3e_u5_1_3_012": 4, "f1_92_02_02_m3_f3e_u5_1_3_013": 4, "f1_92_02_02_m3_f3e_u5_1_3_014": 4, "f1_92_02_02_m3_f3e_u5_1_3_015": 4, "f1_92_02_02_m3_f3f_u5_1_1_005": 3, "f1_92_02_02_m3_f3f_u5_1_1_009": 3, "f1_92_02_02_m3_f3f_u5_1_1_011": 4, "f1_92_02_02_m3_f3f_u5_1_1_012": 4, "f1_92_02_02_m3_f3f_u5_1_1_013": 4, "f1_92_02_02_m3_f3f_u5_1_1_014": 4, "f1_92_02_02_m3_f3f_u5_1_1_015": 4, "f1_92_02_02_m3_f3f_u5_1_1_017": 4, "f1_92_02_02_m3_f3f_u5_1_1_019": 4, "f1_92_02_02_m3_f3f_u5_1_2_004": 4, "f1_92_02_02_m3_f3f_u5_1_2_005": 4, "f1_92_02_02_m3_f3f_u5_1_2_009": 3, "f1_92_02_02_m3_f3f_u5_1_2_011": 4, "f1_92_02_02_m3_f3f_u5_1_2_012": 3, "f1_92_02_02_m3_f3f_u5_1_2_013": 4, "f1_92_02_02_m3_f3f_u5_1_2_018": 4, "f1_92_02_02_m3_f3f_u5_1_3_005": 4, "f1_92_02_02_m3_f3f_u5_1_3_010": 4, "f1_92_02_02_m3_f3f_u5_1_3_011": 4, "f1_92_02_02_m3_f3f_u5_1_3_013": 4, "f1_92_02_02_m3_f3g_u6_1_1_002": 3, "f1_92_02_02_m3_f3g_u6_1_1_004": 4, "f1_92_02_02_m3_f3g_u6_1_1_009": 4, "f1_92_02_02_m3_f3g_u6_1_1_010": 3, "f1_92_02_02_m3_f3g_u6_1_1_011": 3, "f1_92_02_02_m3_f3g_u6_1_1_018": 4, "f1_92_02_02_m3_f3g_u6_1_1_019": 4, "f1_92_02_02_m3_f3g_u6_1_2_007": 3, "f1_92_02_02_m3_f3g_u6_1_2_008": 3, "f1_92_02_02_m3_f3g_u6_1_2_012": 4, "f1_92_02_02_m3_f3g_u6_1_2_013": 4, "f1_92_02_02_m3_f3g_u6_1_3_002": 4, "f1_92_02_02_m3_f3g_u6_1_3_003": 4, "f1_92_02_02_m3_f3g_u6_1_3_006": 4, "f1_92_02_02_m3_f3g_u6_1_3_009": 3, "f1_92_02_02_m3_f3g_u6_1_3_015": 4, "f1_92_02_02_m3_f3h_u5_1_1_005": 4, "f1_92_02_02_m3_f3h_u5_1_1_007": 3, "f1_92_02_02_m3_f3h_u5_1_1_010": 4, "f1_92_02_02_m3_f3h_u5_1_1_011": 3, "f1_92_02_02_m3_f3h_u5_1_1_012": 4, "f1_92_02_02_m3_f3h_u5_1_1_014": 4, "f1_92_02_02_m3_f3h_u5_1_1_016": 4, "f1_92_02_02_m3_f3h_u5_1_1_017": 4, "f1_92_02_02_m3_f3h_u5_1_1_018": 4, "f1_92_02_02_m3_f3h_u5_1_2_004": 3, "f1_92_02_02_m3_f3h_u5_1_2_008": 4, "f1_92_02_02_m3_f3h_u5_1_2_011": 3, "f1_92_02_02_m3_f3h_u5_1_2_012": 3, "f1_92_02_02_m3_f3h_u5_1_2_013": 4, "f1_92_02_02_m3_f3h_u5_1_2_014": 4, "f1_92_02_02_m3_f3h_u5_1_2_016": 4, "f1_92_02_02_m3_f3h_u5_1_2_018": 4, "f1_92_02_02_m3_f3h_u5_1_3_003": 3, "f1_92_02_02_m3_f3h_u5_1_3_006": 3, "f1_92_02_02_m3_f3h_u5_1_3_011": 4, "f1_92_02_02_m3_f3h_u5_1_3_012": 4, "f1_92_02_02_m3_f3h_u5_1_3_014": 4, "f1_92_02_02_m3_f3h_u5_1_3_017": 4, "f1_92_02_02_m3_f3h_u5_1_3_019": 4, "f1_92_02_02_m3_f3i_u6_1_1_004": 4, "f1_92_02_02_m3_f3i_u6_1_1_005": 3, "f1_92_02_02_m3_f3i_u6_1_1_009": 3, "f1_92_02_02_m3_f3i_u6_1_1_012": 4, "f1_92_02_02_m3_f3i_u6_1_1_013": 4, "f1_92_02_02_m3_f3i_u6_1_1_019": 4, "f1_92_02_02_m3_f3i_u6_1_2_003": 4, "f1_92_02_02_m3_f3i_u6_1_2_004": 3, "f1_92_02_02_m3_f3i_u6_1_2_005": 3, "f1_92_02_02_m3_f3i_u6_1_2_008": 3, "f1_92_02_02_m3_f3i_u6_1_2_011": 4, "f1_92_02_02_m3_f3i_u6_1_2_012": 3, "f1_92_02_02_m3_f3i_u6_1_2_013": 3, "f1_92_02_02_m3_f3i_u6_1_2_014": 3, "f1_92_02_02_m3_f3i_u6_1_2_015": 4, "f1_92_02_02_m3_f3i_u6_1_2_016": 3, "f1_92_02_02_m3_f3i_u6_1_2_017": 3, "f1_92_02_02_m3_f3i_u6_1_2_018": 4, "f1_92_02_02_m3_f3i_u6_1_2_019": 4, "f1_92_02_02_m3_f3i_u6_1_2_020": 3, "f1_92_02_02_m3_f3i_u6_1_3_001": 4, "f1_92_02_02_m3_f3i_u6_1_3_004": 4, "f1_92_02_02_m3_f3i_u6_1_3_005": 4, "f1_92_02_02_m3_f3i_u6_1_3_011": 4, "f1_92_02_02_m3_f3i_u6_1_3_015": 4, "f1_92_02_02_m3_f3j_u4_2_1_004": 3, "f1_92_02_02_m3_f3j_u4_2_1_005": 4, "f1_92_02_02_m3_f3j_u4_2_1_006": 3, "f1_92_02_02_m3_f3j_u4_2_1_007": 3, "f1_92_02_02_m3_f3j_u4_2_1_010": 3, "f1_92_02_02_m3_f3j_u4_2_1_011": 3, "f1_92_02_02_m3_f3j_u4_2_1_012": 3, "f1_92_02_02_m3_f3j_u4_2_1_014": 3, "f1_92_02_02_m3_f3j_u4_2_1_015": 3, "f1_92_02_02_m3_f3j_u4_2_1_017": 4, "f1_92_02_02_m3_f3j_u4_2_1_018": 3, "f1_92_02_02_m3_f3j_u4_2_1_019": 4, "f1_92_02_02_m3_f3j_u4_2_1_020": 3, "f1_92_02_02_m3_f3j_u4_2_2_003": 4, "f1_92_02_02_m3_f3j_u4_2_2_006": 4, "f1_92_02_02_m3_f3j_u4_2_2_007": 4, "f1_92_02_02_m3_f3j_u4_2_2_009": 4, "f1_92_02_02_m3_f3j_u4_2_2_011": 4, "f1_92_02_02_m3_f3j_u4_2_2_012": 4, "f1_92_02_02_m3_f3j_u4_2_2_013": 4, "f1_92_02_02_m3_f3j_u4_2_2_015": 4, "f1_92_02_02_m3_f3j_u4_2_2_017": 4, "f1_92_02_02_m3_f3j_u4_2_3_011": 3, "f1_92_02_02_m3_f3j_u4_2_3_016": 4, "f1_92_02_02_m3_f3j_u4_2_3_017": 3, "f1_92_02_02_m3_f3j_u4_2_3_018": 3, "f1_92_02_02_m3_f3j_u4_2_3_020": 4};
const __F1_NAMES={"f1_92_02_02_m3_f3a_u5_1_1_003": "추가 변형 f1_92_02_02_m3_f3a_u5_1_1_003", "f1_92_02_02_m3_f3a_u5_1_1_006": "추가 변형 f1_92_02_02_m3_f3a_u5_1_1_006", "f1_92_02_02_m3_f3a_u5_1_1_011": "추가 변형 f1_92_02_02_m3_f3a_u5_1_1_011", "f1_92_02_02_m3_f3a_u5_1_1_015": "추가 변형 f1_92_02_02_m3_f3a_u5_1_1_015", "f1_92_02_02_m3_f3a_u5_1_1_016": "추가 변형 f1_92_02_02_m3_f3a_u5_1_1_016", "f1_92_02_02_m3_f3a_u5_1_1_017": "추가 변형 f1_92_02_02_m3_f3a_u5_1_1_017", "f1_92_02_02_m3_f3a_u5_1_1_019": "추가 변형 f1_92_02_02_m3_f3a_u5_1_1_019", "f1_92_02_02_m3_f3a_u5_1_2_006": "추가 변형 f1_92_02_02_m3_f3a_u5_1_2_006", "f1_92_02_02_m3_f3a_u5_1_2_011": "추가 변형 f1_92_02_02_m3_f3a_u5_1_2_011", "f1_92_02_02_m3_f3a_u5_1_2_012": "추가 변형 f1_92_02_02_m3_f3a_u5_1_2_012", "f1_92_02_02_m3_f3a_u5_1_2_015": "추가 변형 f1_92_02_02_m3_f3a_u5_1_2_015", "f1_92_02_02_m3_f3a_u5_1_2_017": "추가 변형 f1_92_02_02_m3_f3a_u5_1_2_017", "f1_92_02_02_m3_f3a_u5_1_3_003": "추가 변형 f1_92_02_02_m3_f3a_u5_1_3_003", "f1_92_02_02_m3_f3a_u5_1_3_014": "추가 변형 f1_92_02_02_m3_f3a_u5_1_3_014", "f1_92_02_02_m3_f3a_u5_1_3_015": "추가 변형 f1_92_02_02_m3_f3a_u5_1_3_015", "f1_92_02_02_m3_f3b_u5_1_1_005": "추가 변형 f1_92_02_02_m3_f3b_u5_1_1_005", "f1_92_02_02_m3_f3b_u5_1_1_008": "추가 변형 f1_92_02_02_m3_f3b_u5_1_1_008", "f1_92_02_02_m3_f3b_u5_1_1_009": "추가 변형 f1_92_02_02_m3_f3b_u5_1_1_009", "f1_92_02_02_m3_f3b_u5_1_1_013": "추가 변형 f1_92_02_02_m3_f3b_u5_1_1_013", "f1_92_02_02_m3_f3b_u5_1_1_014": "추가 변형 f1_92_02_02_m3_f3b_u5_1_1_014", "f1_92_02_02_m3_f3b_u5_1_1_015": "추가 변형 f1_92_02_02_m3_f3b_u5_1_1_015", "f1_92_02_02_m3_f3b_u5_1_1_017": "추가 변형 f1_92_02_02_m3_f3b_u5_1_1_017", "f1_92_02_02_m3_f3b_u5_1_1_018": "추가 변형 f1_92_02_02_m3_f3b_u5_1_1_018", "f1_92_02_02_m3_f3b_u5_1_2_002": "추가 변형 f1_92_02_02_m3_f3b_u5_1_2_002", "f1_92_02_02_m3_f3b_u5_1_2_004": "추가 변형 f1_92_02_02_m3_f3b_u5_1_2_004", "f1_92_02_02_m3_f3b_u5_1_2_005": "추가 변형 f1_92_02_02_m3_f3b_u5_1_2_005", "f1_92_02_02_m3_f3b_u5_1_2_008": "추가 변형 f1_92_02_02_m3_f3b_u5_1_2_008", "f1_92_02_02_m3_f3b_u5_1_2_012": "추가 변형 f1_92_02_02_m3_f3b_u5_1_2_012", "f1_92_02_02_m3_f3b_u5_1_2_013": "추가 변형 f1_92_02_02_m3_f3b_u5_1_2_013", "f1_92_02_02_m3_f3b_u5_1_2_015": "추가 변형 f1_92_02_02_m3_f3b_u5_1_2_015", "f1_92_02_02_m3_f3b_u5_1_2_016": "추가 변형 f1_92_02_02_m3_f3b_u5_1_2_016", "f1_92_02_02_m3_f3b_u5_1_2_017": "추가 변형 f1_92_02_02_m3_f3b_u5_1_2_017", "f1_92_02_02_m3_f3b_u5_1_2_018": "추가 변형 f1_92_02_02_m3_f3b_u5_1_2_018", "f1_92_02_02_m3_f3b_u5_1_3_004": "추가 변형 f1_92_02_02_m3_f3b_u5_1_3_004", "f1_92_02_02_m3_f3b_u5_1_3_005": "추가 변형 f1_92_02_02_m3_f3b_u5_1_3_005", "f1_92_02_02_m3_f3b_u5_1_3_006": "추가 변형 f1_92_02_02_m3_f3b_u5_1_3_006", "f1_92_02_02_m3_f3b_u5_1_3_012": "추가 변형 f1_92_02_02_m3_f3b_u5_1_3_012", "f1_92_02_02_m3_f3b_u5_1_3_014": "추가 변형 f1_92_02_02_m3_f3b_u5_1_3_014", "f1_92_02_02_m3_f3b_u5_1_3_017": "추가 변형 f1_92_02_02_m3_f3b_u5_1_3_017", "f1_92_02_02_m3_f3b_u5_1_3_018": "추가 변형 f1_92_02_02_m3_f3b_u5_1_3_018", "f1_92_02_02_m3_f3c_u6_1_1_006": "추가 변형 f1_92_02_02_m3_f3c_u6_1_1_006", "f1_92_02_02_m3_f3c_u6_1_1_009": "추가 변형 f1_92_02_02_m3_f3c_u6_1_1_009", "f1_92_02_02_m3_f3c_u6_1_1_013": "추가 변형 f1_92_02_02_m3_f3c_u6_1_1_013", "f1_92_02_02_m3_f3c_u6_1_1_014": "추가 변형 f1_92_02_02_m3_f3c_u6_1_1_014", "f1_92_02_02_m3_f3c_u6_1_1_015": "추가 변형 f1_92_02_02_m3_f3c_u6_1_1_015", "f1_92_02_02_m3_f3c_u6_1_1_016": "추가 변형 f1_92_02_02_m3_f3c_u6_1_1_016", "f1_92_02_02_m3_f3c_u6_1_1_017": "추가 변형 f1_92_02_02_m3_f3c_u6_1_1_017", "f1_92_02_02_m3_f3c_u6_1_1_019": "추가 변형 f1_92_02_02_m3_f3c_u6_1_1_019", "f1_92_02_02_m3_f3c_u6_1_1_020": "추가 변형 f1_92_02_02_m3_f3c_u6_1_1_020", "f1_92_02_02_m3_f3c_u6_1_2_003": "추가 변형 f1_92_02_02_m3_f3c_u6_1_2_003", "f1_92_02_02_m3_f3c_u6_1_2_006": "추가 변형 f1_92_02_02_m3_f3c_u6_1_2_006", "f1_92_02_02_m3_f3c_u6_1_2_008": "추가 변형 f1_92_02_02_m3_f3c_u6_1_2_008", "f1_92_02_02_m3_f3c_u6_1_2_013": "추가 변형 f1_92_02_02_m3_f3c_u6_1_2_013", "f1_92_02_02_m3_f3c_u6_1_2_014": "추가 변형 f1_92_02_02_m3_f3c_u6_1_2_014", "f1_92_02_02_m3_f3c_u6_1_2_015": "추가 변형 f1_92_02_02_m3_f3c_u6_1_2_015", "f1_92_02_02_m3_f3c_u6_1_2_016": "추가 변형 f1_92_02_02_m3_f3c_u6_1_2_016", "f1_92_02_02_m3_f3c_u6_1_2_017": "추가 변형 f1_92_02_02_m3_f3c_u6_1_2_017", "f1_92_02_02_m3_f3c_u6_1_2_019": "추가 변형 f1_92_02_02_m3_f3c_u6_1_2_019", "f1_92_02_02_m3_f3c_u6_1_2_020": "추가 변형 f1_92_02_02_m3_f3c_u6_1_2_020", "f1_92_02_02_m3_f3c_u6_1_3_002": "추가 변형 f1_92_02_02_m3_f3c_u6_1_3_002", "f1_92_02_02_m3_f3c_u6_1_3_005": "추가 변형 f1_92_02_02_m3_f3c_u6_1_3_005", "f1_92_02_02_m3_f3c_u6_1_3_007": "추가 변형 f1_92_02_02_m3_f3c_u6_1_3_007", "f1_92_02_02_m3_f3c_u6_1_3_016": "추가 변형 f1_92_02_02_m3_f3c_u6_1_3_016", "f1_92_02_02_m3_f3d_u5_1_1_004": "추가 변형 f1_92_02_02_m3_f3d_u5_1_1_004", "f1_92_02_02_m3_f3d_u5_1_1_007": "추가 변형 f1_92_02_02_m3_f3d_u5_1_1_007", "f1_92_02_02_m3_f3d_u5_1_1_008": "추가 변형 f1_92_02_02_m3_f3d_u5_1_1_008", "f1_92_02_02_m3_f3d_u5_1_1_010": "추가 변형 f1_92_02_02_m3_f3d_u5_1_1_010", "f1_92_02_02_m3_f3d_u5_1_1_014": "추가 변형 f1_92_02_02_m3_f3d_u5_1_1_014", "f1_92_02_02_m3_f3d_u5_1_1_015": "추가 변형 f1_92_02_02_m3_f3d_u5_1_1_015", "f1_92_02_02_m3_f3d_u5_1_1_016": "추가 변형 f1_92_02_02_m3_f3d_u5_1_1_016", "f1_92_02_02_m3_f3d_u5_1_1_017": "추가 변형 f1_92_02_02_m3_f3d_u5_1_1_017", "f1_92_02_02_m3_f3d_u5_1_1_018": "추가 변형 f1_92_02_02_m3_f3d_u5_1_1_018", "f1_92_02_02_m3_f3d_u5_1_1_019": "추가 변형 f1_92_02_02_m3_f3d_u5_1_1_019", "f1_92_02_02_m3_f3d_u5_1_1_020": "추가 변형 f1_92_02_02_m3_f3d_u5_1_1_020", "f1_92_02_02_m3_f3d_u5_1_2_004": "추가 변형 f1_92_02_02_m3_f3d_u5_1_2_004", "f1_92_02_02_m3_f3d_u5_1_2_006": "추가 변형 f1_92_02_02_m3_f3d_u5_1_2_006", "f1_92_02_02_m3_f3d_u5_1_2_007": "추가 변형 f1_92_02_02_m3_f3d_u5_1_2_007", "f1_92_02_02_m3_f3d_u5_1_2_009": "추가 변형 f1_92_02_02_m3_f3d_u5_1_2_009", "f1_92_02_02_m3_f3d_u5_1_2_010": "추가 변형 f1_92_02_02_m3_f3d_u5_1_2_010", "f1_92_02_02_m3_f3d_u5_1_2_012": "추가 변형 f1_92_02_02_m3_f3d_u5_1_2_012", "f1_92_02_02_m3_f3d_u5_1_2_013": "추가 변형 f1_92_02_02_m3_f3d_u5_1_2_013", "f1_92_02_02_m3_f3d_u5_1_2_014": "추가 변형 f1_92_02_02_m3_f3d_u5_1_2_014", "f1_92_02_02_m3_f3d_u5_1_2_015": "추가 변형 f1_92_02_02_m3_f3d_u5_1_2_015", "f1_92_02_02_m3_f3d_u5_1_2_016": "추가 변형 f1_92_02_02_m3_f3d_u5_1_2_016", "f1_92_02_02_m3_f3d_u5_1_2_019": "추가 변형 f1_92_02_02_m3_f3d_u5_1_2_019", "f1_92_02_02_m3_f3d_u5_1_2_020": "추가 변형 f1_92_02_02_m3_f3d_u5_1_2_020", "f1_92_02_02_m3_f3d_u5_1_3_003": "추가 변형 f1_92_02_02_m3_f3d_u5_1_3_003", "f1_92_02_02_m3_f3d_u5_1_3_004": "추가 변형 f1_92_02_02_m3_f3d_u5_1_3_004", "f1_92_02_02_m3_f3d_u5_1_3_005": "추가 변형 f1_92_02_02_m3_f3d_u5_1_3_005", "f1_92_02_02_m3_f3d_u5_1_3_009": "추가 변형 f1_92_02_02_m3_f3d_u5_1_3_009", "f1_92_02_02_m3_f3d_u5_1_3_010": "추가 변형 f1_92_02_02_m3_f3d_u5_1_3_010", "f1_92_02_02_m3_f3d_u5_1_3_012": "추가 변형 f1_92_02_02_m3_f3d_u5_1_3_012", "f1_92_02_02_m3_f3d_u5_1_3_013": "추가 변형 f1_92_02_02_m3_f3d_u5_1_3_013", "f1_92_02_02_m3_f3d_u5_1_3_014": "추가 변형 f1_92_02_02_m3_f3d_u5_1_3_014", "f1_92_02_02_m3_f3d_u5_1_3_015": "추가 변형 f1_92_02_02_m3_f3d_u5_1_3_015", "f1_92_02_02_m3_f3d_u5_1_3_016": "추가 변형 f1_92_02_02_m3_f3d_u5_1_3_016", "f1_92_02_02_m3_f3d_u5_1_3_019": "추가 변형 f1_92_02_02_m3_f3d_u5_1_3_019", "f1_92_02_02_m3_f3d_u5_1_3_020": "추가 변형 f1_92_02_02_m3_f3d_u5_1_3_020", "f1_92_02_02_m3_f3e_u5_1_1_004": "추가 변형 f1_92_02_02_m3_f3e_u5_1_1_004", "f1_92_02_02_m3_f3e_u5_1_1_005": "추가 변형 f1_92_02_02_m3_f3e_u5_1_1_005", "f1_92_02_02_m3_f3e_u5_1_1_007": "추가 변형 f1_92_02_02_m3_f3e_u5_1_1_007", "f1_92_02_02_m3_f3e_u5_1_1_011": "추가 변형 f1_92_02_02_m3_f3e_u5_1_1_011", "f1_92_02_02_m3_f3e_u5_1_1_012": "추가 변형 f1_92_02_02_m3_f3e_u5_1_1_012", "f1_92_02_02_m3_f3e_u5_1_2_003": "추가 변형 f1_92_02_02_m3_f3e_u5_1_2_003", "f1_92_02_02_m3_f3e_u5_1_2_005": "추가 변형 f1_92_02_02_m3_f3e_u5_1_2_005", "f1_92_02_02_m3_f3e_u5_1_2_006": "추가 변형 f1_92_02_02_m3_f3e_u5_1_2_006", "f1_92_02_02_m3_f3e_u5_1_2_010": "추가 변형 f1_92_02_02_m3_f3e_u5_1_2_010", "f1_92_02_02_m3_f3e_u5_1_2_011": "추가 변형 f1_92_02_02_m3_f3e_u5_1_2_011", "f1_92_02_02_m3_f3e_u5_1_2_012": "추가 변형 f1_92_02_02_m3_f3e_u5_1_2_012", "f1_92_02_02_m3_f3e_u5_1_2_015": "추가 변형 f1_92_02_02_m3_f3e_u5_1_2_015", "f1_92_02_02_m3_f3e_u5_1_3_002": "추가 변형 f1_92_02_02_m3_f3e_u5_1_3_002", "f1_92_02_02_m3_f3e_u5_1_3_003": "추가 변형 f1_92_02_02_m3_f3e_u5_1_3_003", "f1_92_02_02_m3_f3e_u5_1_3_006": "추가 변형 f1_92_02_02_m3_f3e_u5_1_3_006", "f1_92_02_02_m3_f3e_u5_1_3_007": "추가 변형 f1_92_02_02_m3_f3e_u5_1_3_007", "f1_92_02_02_m3_f3e_u5_1_3_011": "추가 변형 f1_92_02_02_m3_f3e_u5_1_3_011", "f1_92_02_02_m3_f3e_u5_1_3_012": "추가 변형 f1_92_02_02_m3_f3e_u5_1_3_012", "f1_92_02_02_m3_f3e_u5_1_3_013": "추가 변형 f1_92_02_02_m3_f3e_u5_1_3_013", "f1_92_02_02_m3_f3e_u5_1_3_014": "추가 변형 f1_92_02_02_m3_f3e_u5_1_3_014", "f1_92_02_02_m3_f3e_u5_1_3_015": "추가 변형 f1_92_02_02_m3_f3e_u5_1_3_015", "f1_92_02_02_m3_f3f_u5_1_1_005": "추가 변형 f1_92_02_02_m3_f3f_u5_1_1_005", "f1_92_02_02_m3_f3f_u5_1_1_009": "추가 변형 f1_92_02_02_m3_f3f_u5_1_1_009", "f1_92_02_02_m3_f3f_u5_1_1_011": "추가 변형 f1_92_02_02_m3_f3f_u5_1_1_011", "f1_92_02_02_m3_f3f_u5_1_1_012": "추가 변형 f1_92_02_02_m3_f3f_u5_1_1_012", "f1_92_02_02_m3_f3f_u5_1_1_013": "추가 변형 f1_92_02_02_m3_f3f_u5_1_1_013", "f1_92_02_02_m3_f3f_u5_1_1_014": "추가 변형 f1_92_02_02_m3_f3f_u5_1_1_014", "f1_92_02_02_m3_f3f_u5_1_1_015": "추가 변형 f1_92_02_02_m3_f3f_u5_1_1_015", "f1_92_02_02_m3_f3f_u5_1_1_017": "추가 변형 f1_92_02_02_m3_f3f_u5_1_1_017", "f1_92_02_02_m3_f3f_u5_1_1_019": "추가 변형 f1_92_02_02_m3_f3f_u5_1_1_019", "f1_92_02_02_m3_f3f_u5_1_2_004": "추가 변형 f1_92_02_02_m3_f3f_u5_1_2_004", "f1_92_02_02_m3_f3f_u5_1_2_005": "추가 변형 f1_92_02_02_m3_f3f_u5_1_2_005", "f1_92_02_02_m3_f3f_u5_1_2_009": "추가 변형 f1_92_02_02_m3_f3f_u5_1_2_009", "f1_92_02_02_m3_f3f_u5_1_2_011": "추가 변형 f1_92_02_02_m3_f3f_u5_1_2_011", "f1_92_02_02_m3_f3f_u5_1_2_012": "추가 변형 f1_92_02_02_m3_f3f_u5_1_2_012", "f1_92_02_02_m3_f3f_u5_1_2_013": "추가 변형 f1_92_02_02_m3_f3f_u5_1_2_013", "f1_92_02_02_m3_f3f_u5_1_2_018": "추가 변형 f1_92_02_02_m3_f3f_u5_1_2_018", "f1_92_02_02_m3_f3f_u5_1_3_005": "추가 변형 f1_92_02_02_m3_f3f_u5_1_3_005", "f1_92_02_02_m3_f3f_u5_1_3_010": "추가 변형 f1_92_02_02_m3_f3f_u5_1_3_010", "f1_92_02_02_m3_f3f_u5_1_3_011": "추가 변형 f1_92_02_02_m3_f3f_u5_1_3_011", "f1_92_02_02_m3_f3f_u5_1_3_013": "추가 변형 f1_92_02_02_m3_f3f_u5_1_3_013", "f1_92_02_02_m3_f3g_u6_1_1_002": "추가 변형 f1_92_02_02_m3_f3g_u6_1_1_002", "f1_92_02_02_m3_f3g_u6_1_1_004": "추가 변형 f1_92_02_02_m3_f3g_u6_1_1_004", "f1_92_02_02_m3_f3g_u6_1_1_009": "추가 변형 f1_92_02_02_m3_f3g_u6_1_1_009", "f1_92_02_02_m3_f3g_u6_1_1_010": "추가 변형 f1_92_02_02_m3_f3g_u6_1_1_010", "f1_92_02_02_m3_f3g_u6_1_1_011": "추가 변형 f1_92_02_02_m3_f3g_u6_1_1_011", "f1_92_02_02_m3_f3g_u6_1_1_018": "추가 변형 f1_92_02_02_m3_f3g_u6_1_1_018", "f1_92_02_02_m3_f3g_u6_1_1_019": "추가 변형 f1_92_02_02_m3_f3g_u6_1_1_019", "f1_92_02_02_m3_f3g_u6_1_2_007": "추가 변형 f1_92_02_02_m3_f3g_u6_1_2_007", "f1_92_02_02_m3_f3g_u6_1_2_008": "추가 변형 f1_92_02_02_m3_f3g_u6_1_2_008", "f1_92_02_02_m3_f3g_u6_1_2_012": "추가 변형 f1_92_02_02_m3_f3g_u6_1_2_012", "f1_92_02_02_m3_f3g_u6_1_2_013": "추가 변형 f1_92_02_02_m3_f3g_u6_1_2_013", "f1_92_02_02_m3_f3g_u6_1_3_002": "추가 변형 f1_92_02_02_m3_f3g_u6_1_3_002", "f1_92_02_02_m3_f3g_u6_1_3_003": "추가 변형 f1_92_02_02_m3_f3g_u6_1_3_003", "f1_92_02_02_m3_f3g_u6_1_3_006": "추가 변형 f1_92_02_02_m3_f3g_u6_1_3_006", "f1_92_02_02_m3_f3g_u6_1_3_009": "추가 변형 f1_92_02_02_m3_f3g_u6_1_3_009", "f1_92_02_02_m3_f3g_u6_1_3_015": "추가 변형 f1_92_02_02_m3_f3g_u6_1_3_015", "f1_92_02_02_m3_f3h_u5_1_1_005": "추가 변형 f1_92_02_02_m3_f3h_u5_1_1_005", "f1_92_02_02_m3_f3h_u5_1_1_007": "추가 변형 f1_92_02_02_m3_f3h_u5_1_1_007", "f1_92_02_02_m3_f3h_u5_1_1_010": "추가 변형 f1_92_02_02_m3_f3h_u5_1_1_010", "f1_92_02_02_m3_f3h_u5_1_1_011": "추가 변형 f1_92_02_02_m3_f3h_u5_1_1_011", "f1_92_02_02_m3_f3h_u5_1_1_012": "추가 변형 f1_92_02_02_m3_f3h_u5_1_1_012", "f1_92_02_02_m3_f3h_u5_1_1_014": "추가 변형 f1_92_02_02_m3_f3h_u5_1_1_014", "f1_92_02_02_m3_f3h_u5_1_1_016": "추가 변형 f1_92_02_02_m3_f3h_u5_1_1_016", "f1_92_02_02_m3_f3h_u5_1_1_017": "추가 변형 f1_92_02_02_m3_f3h_u5_1_1_017", "f1_92_02_02_m3_f3h_u5_1_1_018": "추가 변형 f1_92_02_02_m3_f3h_u5_1_1_018", "f1_92_02_02_m3_f3h_u5_1_2_004": "추가 변형 f1_92_02_02_m3_f3h_u5_1_2_004", "f1_92_02_02_m3_f3h_u5_1_2_008": "추가 변형 f1_92_02_02_m3_f3h_u5_1_2_008", "f1_92_02_02_m3_f3h_u5_1_2_011": "추가 변형 f1_92_02_02_m3_f3h_u5_1_2_011", "f1_92_02_02_m3_f3h_u5_1_2_012": "추가 변형 f1_92_02_02_m3_f3h_u5_1_2_012", "f1_92_02_02_m3_f3h_u5_1_2_013": "추가 변형 f1_92_02_02_m3_f3h_u5_1_2_013", "f1_92_02_02_m3_f3h_u5_1_2_014": "추가 변형 f1_92_02_02_m3_f3h_u5_1_2_014", "f1_92_02_02_m3_f3h_u5_1_2_016": "추가 변형 f1_92_02_02_m3_f3h_u5_1_2_016", "f1_92_02_02_m3_f3h_u5_1_2_018": "추가 변형 f1_92_02_02_m3_f3h_u5_1_2_018", "f1_92_02_02_m3_f3h_u5_1_3_003": "추가 변형 f1_92_02_02_m3_f3h_u5_1_3_003", "f1_92_02_02_m3_f3h_u5_1_3_006": "추가 변형 f1_92_02_02_m3_f3h_u5_1_3_006", "f1_92_02_02_m3_f3h_u5_1_3_011": "추가 변형 f1_92_02_02_m3_f3h_u5_1_3_011", "f1_92_02_02_m3_f3h_u5_1_3_012": "추가 변형 f1_92_02_02_m3_f3h_u5_1_3_012", "f1_92_02_02_m3_f3h_u5_1_3_014": "추가 변형 f1_92_02_02_m3_f3h_u5_1_3_014", "f1_92_02_02_m3_f3h_u5_1_3_017": "추가 변형 f1_92_02_02_m3_f3h_u5_1_3_017", "f1_92_02_02_m3_f3h_u5_1_3_019": "추가 변형 f1_92_02_02_m3_f3h_u5_1_3_019", "f1_92_02_02_m3_f3i_u6_1_1_004": "추가 변형 f1_92_02_02_m3_f3i_u6_1_1_004", "f1_92_02_02_m3_f3i_u6_1_1_005": "추가 변형 f1_92_02_02_m3_f3i_u6_1_1_005", "f1_92_02_02_m3_f3i_u6_1_1_009": "추가 변형 f1_92_02_02_m3_f3i_u6_1_1_009", "f1_92_02_02_m3_f3i_u6_1_1_012": "추가 변형 f1_92_02_02_m3_f3i_u6_1_1_012", "f1_92_02_02_m3_f3i_u6_1_1_013": "추가 변형 f1_92_02_02_m3_f3i_u6_1_1_013", "f1_92_02_02_m3_f3i_u6_1_1_019": "추가 변형 f1_92_02_02_m3_f3i_u6_1_1_019", "f1_92_02_02_m3_f3i_u6_1_2_003": "추가 변형 f1_92_02_02_m3_f3i_u6_1_2_003", "f1_92_02_02_m3_f3i_u6_1_2_004": "추가 변형 f1_92_02_02_m3_f3i_u6_1_2_004", "f1_92_02_02_m3_f3i_u6_1_2_005": "추가 변형 f1_92_02_02_m3_f3i_u6_1_2_005", "f1_92_02_02_m3_f3i_u6_1_2_008": "추가 변형 f1_92_02_02_m3_f3i_u6_1_2_008", "f1_92_02_02_m3_f3i_u6_1_2_011": "추가 변형 f1_92_02_02_m3_f3i_u6_1_2_011", "f1_92_02_02_m3_f3i_u6_1_2_012": "추가 변형 f1_92_02_02_m3_f3i_u6_1_2_012", "f1_92_02_02_m3_f3i_u6_1_2_013": "추가 변형 f1_92_02_02_m3_f3i_u6_1_2_013", "f1_92_02_02_m3_f3i_u6_1_2_014": "추가 변형 f1_92_02_02_m3_f3i_u6_1_2_014", "f1_92_02_02_m3_f3i_u6_1_2_015": "추가 변형 f1_92_02_02_m3_f3i_u6_1_2_015", "f1_92_02_02_m3_f3i_u6_1_2_016": "추가 변형 f1_92_02_02_m3_f3i_u6_1_2_016", "f1_92_02_02_m3_f3i_u6_1_2_017": "추가 변형 f1_92_02_02_m3_f3i_u6_1_2_017", "f1_92_02_02_m3_f3i_u6_1_2_018": "추가 변형 f1_92_02_02_m3_f3i_u6_1_2_018", "f1_92_02_02_m3_f3i_u6_1_2_019": "추가 변형 f1_92_02_02_m3_f3i_u6_1_2_019", "f1_92_02_02_m3_f3i_u6_1_2_020": "추가 변형 f1_92_02_02_m3_f3i_u6_1_2_020", "f1_92_02_02_m3_f3i_u6_1_3_001": "추가 변형 f1_92_02_02_m3_f3i_u6_1_3_001", "f1_92_02_02_m3_f3i_u6_1_3_004": "추가 변형 f1_92_02_02_m3_f3i_u6_1_3_004", "f1_92_02_02_m3_f3i_u6_1_3_005": "추가 변형 f1_92_02_02_m3_f3i_u6_1_3_005", "f1_92_02_02_m3_f3i_u6_1_3_011": "추가 변형 f1_92_02_02_m3_f3i_u6_1_3_011", "f1_92_02_02_m3_f3i_u6_1_3_015": "추가 변형 f1_92_02_02_m3_f3i_u6_1_3_015", "f1_92_02_02_m3_f3j_u4_2_1_004": "추가 변형 f1_92_02_02_m3_f3j_u4_2_1_004", "f1_92_02_02_m3_f3j_u4_2_1_005": "추가 변형 f1_92_02_02_m3_f3j_u4_2_1_005", "f1_92_02_02_m3_f3j_u4_2_1_006": "추가 변형 f1_92_02_02_m3_f3j_u4_2_1_006", "f1_92_02_02_m3_f3j_u4_2_1_007": "추가 변형 f1_92_02_02_m3_f3j_u4_2_1_007", "f1_92_02_02_m3_f3j_u4_2_1_010": "추가 변형 f1_92_02_02_m3_f3j_u4_2_1_010", "f1_92_02_02_m3_f3j_u4_2_1_011": "추가 변형 f1_92_02_02_m3_f3j_u4_2_1_011", "f1_92_02_02_m3_f3j_u4_2_1_012": "추가 변형 f1_92_02_02_m3_f3j_u4_2_1_012", "f1_92_02_02_m3_f3j_u4_2_1_014": "추가 변형 f1_92_02_02_m3_f3j_u4_2_1_014", "f1_92_02_02_m3_f3j_u4_2_1_015": "추가 변형 f1_92_02_02_m3_f3j_u4_2_1_015", "f1_92_02_02_m3_f3j_u4_2_1_017": "추가 변형 f1_92_02_02_m3_f3j_u4_2_1_017", "f1_92_02_02_m3_f3j_u4_2_1_018": "추가 변형 f1_92_02_02_m3_f3j_u4_2_1_018", "f1_92_02_02_m3_f3j_u4_2_1_019": "추가 변형 f1_92_02_02_m3_f3j_u4_2_1_019", "f1_92_02_02_m3_f3j_u4_2_1_020": "추가 변형 f1_92_02_02_m3_f3j_u4_2_1_020", "f1_92_02_02_m3_f3j_u4_2_2_003": "추가 변형 f1_92_02_02_m3_f3j_u4_2_2_003", "f1_92_02_02_m3_f3j_u4_2_2_006": "추가 변형 f1_92_02_02_m3_f3j_u4_2_2_006", "f1_92_02_02_m3_f3j_u4_2_2_007": "추가 변형 f1_92_02_02_m3_f3j_u4_2_2_007", "f1_92_02_02_m3_f3j_u4_2_2_009": "추가 변형 f1_92_02_02_m3_f3j_u4_2_2_009", "f1_92_02_02_m3_f3j_u4_2_2_011": "추가 변형 f1_92_02_02_m3_f3j_u4_2_2_011", "f1_92_02_02_m3_f3j_u4_2_2_012": "추가 변형 f1_92_02_02_m3_f3j_u4_2_2_012", "f1_92_02_02_m3_f3j_u4_2_2_013": "추가 변형 f1_92_02_02_m3_f3j_u4_2_2_013", "f1_92_02_02_m3_f3j_u4_2_2_015": "추가 변형 f1_92_02_02_m3_f3j_u4_2_2_015", "f1_92_02_02_m3_f3j_u4_2_2_017": "추가 변형 f1_92_02_02_m3_f3j_u4_2_2_017", "f1_92_02_02_m3_f3j_u4_2_3_011": "추가 변형 f1_92_02_02_m3_f3j_u4_2_3_011", "f1_92_02_02_m3_f3j_u4_2_3_016": "추가 변형 f1_92_02_02_m3_f3j_u4_2_3_016", "f1_92_02_02_m3_f3j_u4_2_3_017": "추가 변형 f1_92_02_02_m3_f3j_u4_2_3_017", "f1_92_02_02_m3_f3j_u4_2_3_018": "추가 변형 f1_92_02_02_m3_f3j_u4_2_3_018", "f1_92_02_02_m3_f3j_u4_2_3_020": "추가 변형 f1_92_02_02_m3_f3j_u4_2_3_020"};
const __F1_IDS=["f1_92_02_02_m3_f3a_u5_1_1_003", "f1_92_02_02_m3_f3a_u5_1_1_006", "f1_92_02_02_m3_f3a_u5_1_1_011", "f1_92_02_02_m3_f3a_u5_1_1_015", "f1_92_02_02_m3_f3a_u5_1_1_016", "f1_92_02_02_m3_f3a_u5_1_1_017", "f1_92_02_02_m3_f3a_u5_1_1_019", "f1_92_02_02_m3_f3a_u5_1_2_006", "f1_92_02_02_m3_f3a_u5_1_2_011", "f1_92_02_02_m3_f3a_u5_1_2_012", "f1_92_02_02_m3_f3a_u5_1_2_015", "f1_92_02_02_m3_f3a_u5_1_2_017", "f1_92_02_02_m3_f3a_u5_1_3_003", "f1_92_02_02_m3_f3a_u5_1_3_014", "f1_92_02_02_m3_f3a_u5_1_3_015", "f1_92_02_02_m3_f3b_u5_1_1_005", "f1_92_02_02_m3_f3b_u5_1_1_008", "f1_92_02_02_m3_f3b_u5_1_1_009", "f1_92_02_02_m3_f3b_u5_1_1_013", "f1_92_02_02_m3_f3b_u5_1_1_014", "f1_92_02_02_m3_f3b_u5_1_1_015", "f1_92_02_02_m3_f3b_u5_1_1_017", "f1_92_02_02_m3_f3b_u5_1_1_018", "f1_92_02_02_m3_f3b_u5_1_2_002", "f1_92_02_02_m3_f3b_u5_1_2_004", "f1_92_02_02_m3_f3b_u5_1_2_005", "f1_92_02_02_m3_f3b_u5_1_2_008", "f1_92_02_02_m3_f3b_u5_1_2_012", "f1_92_02_02_m3_f3b_u5_1_2_013", "f1_92_02_02_m3_f3b_u5_1_2_015", "f1_92_02_02_m3_f3b_u5_1_2_016", "f1_92_02_02_m3_f3b_u5_1_2_017", "f1_92_02_02_m3_f3b_u5_1_2_018", "f1_92_02_02_m3_f3b_u5_1_3_004", "f1_92_02_02_m3_f3b_u5_1_3_005", "f1_92_02_02_m3_f3b_u5_1_3_006", "f1_92_02_02_m3_f3b_u5_1_3_012", "f1_92_02_02_m3_f3b_u5_1_3_014", "f1_92_02_02_m3_f3b_u5_1_3_017", "f1_92_02_02_m3_f3b_u5_1_3_018", "f1_92_02_02_m3_f3c_u6_1_1_006", "f1_92_02_02_m3_f3c_u6_1_1_009", "f1_92_02_02_m3_f3c_u6_1_1_013", "f1_92_02_02_m3_f3c_u6_1_1_014", "f1_92_02_02_m3_f3c_u6_1_1_015", "f1_92_02_02_m3_f3c_u6_1_1_016", "f1_92_02_02_m3_f3c_u6_1_1_017", "f1_92_02_02_m3_f3c_u6_1_1_019", "f1_92_02_02_m3_f3c_u6_1_1_020", "f1_92_02_02_m3_f3c_u6_1_2_003", "f1_92_02_02_m3_f3c_u6_1_2_006", "f1_92_02_02_m3_f3c_u6_1_2_008", "f1_92_02_02_m3_f3c_u6_1_2_013", "f1_92_02_02_m3_f3c_u6_1_2_014", "f1_92_02_02_m3_f3c_u6_1_2_015", "f1_92_02_02_m3_f3c_u6_1_2_016", "f1_92_02_02_m3_f3c_u6_1_2_017", "f1_92_02_02_m3_f3c_u6_1_2_019", "f1_92_02_02_m3_f3c_u6_1_2_020", "f1_92_02_02_m3_f3c_u6_1_3_002", "f1_92_02_02_m3_f3c_u6_1_3_005", "f1_92_02_02_m3_f3c_u6_1_3_007", "f1_92_02_02_m3_f3c_u6_1_3_016", "f1_92_02_02_m3_f3d_u5_1_1_004", "f1_92_02_02_m3_f3d_u5_1_1_007", "f1_92_02_02_m3_f3d_u5_1_1_008", "f1_92_02_02_m3_f3d_u5_1_1_010", "f1_92_02_02_m3_f3d_u5_1_1_014", "f1_92_02_02_m3_f3d_u5_1_1_015", "f1_92_02_02_m3_f3d_u5_1_1_016", "f1_92_02_02_m3_f3d_u5_1_1_017", "f1_92_02_02_m3_f3d_u5_1_1_018", "f1_92_02_02_m3_f3d_u5_1_1_019", "f1_92_02_02_m3_f3d_u5_1_1_020", "f1_92_02_02_m3_f3d_u5_1_2_004", "f1_92_02_02_m3_f3d_u5_1_2_006", "f1_92_02_02_m3_f3d_u5_1_2_007", "f1_92_02_02_m3_f3d_u5_1_2_009", "f1_92_02_02_m3_f3d_u5_1_2_010", "f1_92_02_02_m3_f3d_u5_1_2_012", "f1_92_02_02_m3_f3d_u5_1_2_013", "f1_92_02_02_m3_f3d_u5_1_2_014", "f1_92_02_02_m3_f3d_u5_1_2_015", "f1_92_02_02_m3_f3d_u5_1_2_016", "f1_92_02_02_m3_f3d_u5_1_2_019", "f1_92_02_02_m3_f3d_u5_1_2_020", "f1_92_02_02_m3_f3d_u5_1_3_003", "f1_92_02_02_m3_f3d_u5_1_3_004", "f1_92_02_02_m3_f3d_u5_1_3_005", "f1_92_02_02_m3_f3d_u5_1_3_009", "f1_92_02_02_m3_f3d_u5_1_3_010", "f1_92_02_02_m3_f3d_u5_1_3_012", "f1_92_02_02_m3_f3d_u5_1_3_013", "f1_92_02_02_m3_f3d_u5_1_3_014", "f1_92_02_02_m3_f3d_u5_1_3_015", "f1_92_02_02_m3_f3d_u5_1_3_016", "f1_92_02_02_m3_f3d_u5_1_3_019", "f1_92_02_02_m3_f3d_u5_1_3_020", "f1_92_02_02_m3_f3e_u5_1_1_004", "f1_92_02_02_m3_f3e_u5_1_1_005", "f1_92_02_02_m3_f3e_u5_1_1_007", "f1_92_02_02_m3_f3e_u5_1_1_011", "f1_92_02_02_m3_f3e_u5_1_1_012", "f1_92_02_02_m3_f3e_u5_1_2_003", "f1_92_02_02_m3_f3e_u5_1_2_005", "f1_92_02_02_m3_f3e_u5_1_2_006", "f1_92_02_02_m3_f3e_u5_1_2_010", "f1_92_02_02_m3_f3e_u5_1_2_011", "f1_92_02_02_m3_f3e_u5_1_2_012", "f1_92_02_02_m3_f3e_u5_1_2_015", "f1_92_02_02_m3_f3e_u5_1_3_002", "f1_92_02_02_m3_f3e_u5_1_3_003", "f1_92_02_02_m3_f3e_u5_1_3_006", "f1_92_02_02_m3_f3e_u5_1_3_007", "f1_92_02_02_m3_f3e_u5_1_3_011", "f1_92_02_02_m3_f3e_u5_1_3_012", "f1_92_02_02_m3_f3e_u5_1_3_013", "f1_92_02_02_m3_f3e_u5_1_3_014", "f1_92_02_02_m3_f3e_u5_1_3_015", "f1_92_02_02_m3_f3f_u5_1_1_005", "f1_92_02_02_m3_f3f_u5_1_1_009", "f1_92_02_02_m3_f3f_u5_1_1_011", "f1_92_02_02_m3_f3f_u5_1_1_012", "f1_92_02_02_m3_f3f_u5_1_1_013", "f1_92_02_02_m3_f3f_u5_1_1_014", "f1_92_02_02_m3_f3f_u5_1_1_015", "f1_92_02_02_m3_f3f_u5_1_1_017", "f1_92_02_02_m3_f3f_u5_1_1_019", "f1_92_02_02_m3_f3f_u5_1_2_004", "f1_92_02_02_m3_f3f_u5_1_2_005", "f1_92_02_02_m3_f3f_u5_1_2_009", "f1_92_02_02_m3_f3f_u5_1_2_011", "f1_92_02_02_m3_f3f_u5_1_2_012", "f1_92_02_02_m3_f3f_u5_1_2_013", "f1_92_02_02_m3_f3f_u5_1_2_018", "f1_92_02_02_m3_f3f_u5_1_3_005", "f1_92_02_02_m3_f3f_u5_1_3_010", "f1_92_02_02_m3_f3f_u5_1_3_011", "f1_92_02_02_m3_f3f_u5_1_3_013", "f1_92_02_02_m3_f3g_u6_1_1_002", "f1_92_02_02_m3_f3g_u6_1_1_004", "f1_92_02_02_m3_f3g_u6_1_1_009", "f1_92_02_02_m3_f3g_u6_1_1_010", "f1_92_02_02_m3_f3g_u6_1_1_011", "f1_92_02_02_m3_f3g_u6_1_1_018", "f1_92_02_02_m3_f3g_u6_1_1_019", "f1_92_02_02_m3_f3g_u6_1_2_007", "f1_92_02_02_m3_f3g_u6_1_2_008", "f1_92_02_02_m3_f3g_u6_1_2_012", "f1_92_02_02_m3_f3g_u6_1_2_013", "f1_92_02_02_m3_f3g_u6_1_3_002", "f1_92_02_02_m3_f3g_u6_1_3_003", "f1_92_02_02_m3_f3g_u6_1_3_006", "f1_92_02_02_m3_f3g_u6_1_3_009", "f1_92_02_02_m3_f3g_u6_1_3_015", "f1_92_02_02_m3_f3h_u5_1_1_005", "f1_92_02_02_m3_f3h_u5_1_1_007", "f1_92_02_02_m3_f3h_u5_1_1_010", "f1_92_02_02_m3_f3h_u5_1_1_011", "f1_92_02_02_m3_f3h_u5_1_1_012", "f1_92_02_02_m3_f3h_u5_1_1_014", "f1_92_02_02_m3_f3h_u5_1_1_016", "f1_92_02_02_m3_f3h_u5_1_1_017", "f1_92_02_02_m3_f3h_u5_1_1_018", "f1_92_02_02_m3_f3h_u5_1_2_004", "f1_92_02_02_m3_f3h_u5_1_2_008", "f1_92_02_02_m3_f3h_u5_1_2_011", "f1_92_02_02_m3_f3h_u5_1_2_012", "f1_92_02_02_m3_f3h_u5_1_2_013", "f1_92_02_02_m3_f3h_u5_1_2_014", "f1_92_02_02_m3_f3h_u5_1_2_016", "f1_92_02_02_m3_f3h_u5_1_2_018", "f1_92_02_02_m3_f3h_u5_1_3_003", "f1_92_02_02_m3_f3h_u5_1_3_006", "f1_92_02_02_m3_f3h_u5_1_3_011", "f1_92_02_02_m3_f3h_u5_1_3_012", "f1_92_02_02_m3_f3h_u5_1_3_014", "f1_92_02_02_m3_f3h_u5_1_3_017", "f1_92_02_02_m3_f3h_u5_1_3_019", "f1_92_02_02_m3_f3i_u6_1_1_004", "f1_92_02_02_m3_f3i_u6_1_1_005", "f1_92_02_02_m3_f3i_u6_1_1_009", "f1_92_02_02_m3_f3i_u6_1_1_012", "f1_92_02_02_m3_f3i_u6_1_1_013", "f1_92_02_02_m3_f3i_u6_1_1_019", "f1_92_02_02_m3_f3i_u6_1_2_003", "f1_92_02_02_m3_f3i_u6_1_2_004", "f1_92_02_02_m3_f3i_u6_1_2_005", "f1_92_02_02_m3_f3i_u6_1_2_008", "f1_92_02_02_m3_f3i_u6_1_2_011", "f1_92_02_02_m3_f3i_u6_1_2_012", "f1_92_02_02_m3_f3i_u6_1_2_013", "f1_92_02_02_m3_f3i_u6_1_2_014", "f1_92_02_02_m3_f3i_u6_1_2_015", "f1_92_02_02_m3_f3i_u6_1_2_016", "f1_92_02_02_m3_f3i_u6_1_2_017", "f1_92_02_02_m3_f3i_u6_1_2_018", "f1_92_02_02_m3_f3i_u6_1_2_019", "f1_92_02_02_m3_f3i_u6_1_2_020", "f1_92_02_02_m3_f3i_u6_1_3_001", "f1_92_02_02_m3_f3i_u6_1_3_004", "f1_92_02_02_m3_f3i_u6_1_3_005", "f1_92_02_02_m3_f3i_u6_1_3_011", "f1_92_02_02_m3_f3i_u6_1_3_015", "f1_92_02_02_m3_f3j_u4_2_1_004", "f1_92_02_02_m3_f3j_u4_2_1_005", "f1_92_02_02_m3_f3j_u4_2_1_006", "f1_92_02_02_m3_f3j_u4_2_1_007", "f1_92_02_02_m3_f3j_u4_2_1_010", "f1_92_02_02_m3_f3j_u4_2_1_011", "f1_92_02_02_m3_f3j_u4_2_1_012", "f1_92_02_02_m3_f3j_u4_2_1_014", "f1_92_02_02_m3_f3j_u4_2_1_015", "f1_92_02_02_m3_f3j_u4_2_1_017", "f1_92_02_02_m3_f3j_u4_2_1_018", "f1_92_02_02_m3_f3j_u4_2_1_019", "f1_92_02_02_m3_f3j_u4_2_1_020", "f1_92_02_02_m3_f3j_u4_2_2_003", "f1_92_02_02_m3_f3j_u4_2_2_006", "f1_92_02_02_m3_f3j_u4_2_2_007", "f1_92_02_02_m3_f3j_u4_2_2_009", "f1_92_02_02_m3_f3j_u4_2_2_011", "f1_92_02_02_m3_f3j_u4_2_2_012", "f1_92_02_02_m3_f3j_u4_2_2_013", "f1_92_02_02_m3_f3j_u4_2_2_015", "f1_92_02_02_m3_f3j_u4_2_2_017", "f1_92_02_02_m3_f3j_u4_2_3_011", "f1_92_02_02_m3_f3j_u4_2_3_016", "f1_92_02_02_m3_f3j_u4_2_3_017", "f1_92_02_02_m3_f3j_u4_2_3_018", "f1_92_02_02_m3_f3j_u4_2_3_020"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m3_circle2",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();
(function(){
let __F1_R;
const __F1_RESETS=[];
const Math=Object.create(globalThis.Math);Object.defineProperty(Math,"random",{value:()=>__F1_R.next()});


function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function gcd(a, b) {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) { [a, b] = [b, a % b]; }
  return a || 1;
}
function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}
function frac(n, d) {
  if (d < 0) { n = -n; d = -d; }
  if (n === 0) return "0";
  const g = gcd(n, d);
  n /= g; d /= g;
  if (d === 1) return String(n);
  return n < 0 ? `-\\dfrac{${-n}}{${d}}` : `\\dfrac{${n}}{${d}}`;
}
function simplifySqrt(n) {
  n = Math.round(n);
  if (n <= 0) return [0, 1];
  let coef = 1, rad = n;
  for (let i = 2; i * i <= rad; i++) {
    while (rad % (i * i) === 0) {
      coef *= i;
      rad /= i * i;
    }
  }
  return [coef, rad];
}
function fmtSqrt(coef, rad) {
  if (coef === 0) return "0";
  if (rad === 1) return String(coef);
  if (coef === 1) return `\\sqrt{${rad}}`;
  if (coef === -1) return `-\\sqrt{${rad}}`;
  return `${coef}\\sqrt{${rad}}`;
}
function fmtSqrtN(n) {
  const [c, r] = simplifySqrt(n);
  return fmtSqrt(c, r);
}
function makeChoices(correct, distractors) {
  const marks = ['①', '②', '③', '④', '⑤'];
  const pool = [String(correct)];
  for (const d of distractors) {
    const s = String(d);
    if (s && !pool.includes(s)) pool.push(s);
    if (pool.length === 5) break;
  }
  let guard = 0;
  while (pool.length < 5 && guard < 50) {
    guard++;
    const cand = `$${guard + 10}$`;
    if (!pool.includes(cand)) pool.push(cand);
  }
  const shuffled = shuffle(pool);
  const idx = shuffled.indexOf(String(correct));
  return { choices: shuffled, answer: marks[idx] };
}
function escHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Picture_Tool SVG helpers (기하-수치 동기화 & 인접 각 호 어긋남 처리)
const PT = {
  svg(w, h, body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="max-width:100%;height:auto;"><rect width="100%" height="100%" fill="white"/>${body}</svg>`;
  },
  line(x1, y1, x2, y2, opts = {}) {
    const dash = opts.dash ? ` stroke-dasharray="${opts.dash}"` : '';
    const sw = opts.sw || 1.5;
    const col = opts.col || '#111';
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="${sw}"${dash}/>`;
  },
  text(x, y, txt, opts = {}) {
    const fs = opts.fs || 13;
    const anchor = opts.anchor || 'middle';
    const col = opts.col || '#111';
    const italic = opts.italic ? ' font-style="italic"' : '';
    return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" dominant-baseline="middle" font-size="${fs}" font-family="Times New Roman, serif" fill="${col}" stroke="white" stroke-width="3" paint-order="stroke"${italic}>${escHtml(txt)}</text>`;
  },
  dot(x, y, r = 3, col = '#111') {
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${col}"/>`;
  },
  rightAngle(vx, vy, p1x, p1y, p2x, p2y, sz = 9) {
    const d1 = Math.hypot(p1x - vx, p1y - vy) || 1;
    const d2 = Math.hypot(p2x - vx, p2y - vy) || 1;
    const u1x = (p1x - vx) / d1 * sz, u1y = (p1y - vy) / d1 * sz;
    const u2x = (p2x - vx) / d2 * sz, u2y = (p2y - vy) / d2 * sz;
    return `<path d="M ${(vx + u1x).toFixed(1)},${(vy + u1y).toFixed(1)} L ${(vx + u1x + u2x).toFixed(1)},${(vy + u1y + u2y).toFixed(1)} L ${(vx + u2x).toFixed(1)},${(vy + u2y).toFixed(1)}" fill="none" stroke="#111" stroke-width="1.1"/>`;
  },
  angleArc(vx, vy, p1x, p1y, p2x, p2y, r = 20, label = '', col = '#2563eb') {
    let a1 = Math.atan2(p1y - vy, p1x - vx);
    let a2 = Math.atan2(p2y - vy, p2x - vx);
    let diff = a2 - a1;
    while (diff <= -Math.PI) diff += 2 * Math.PI;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    const sweep = diff >= 0 ? 1 : 0;
    const sx = vx + r * Math.cos(a1), sy = vy + r * Math.sin(a1);
    const ex = vx + r * Math.cos(a2), ey = vy + r * Math.sin(a2);
    let out = `<path d="M ${sx.toFixed(1)},${sy.toFixed(1)} A ${r},${r} 0 0,${sweep} ${ex.toFixed(1)},${ey.toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.3"/>`;
    if (label) {
      const mid = a1 + diff / 2;
      const lr = r + 13;
      out += PT.text(vx + lr * Math.cos(mid), vy + lr * Math.sin(mid), label, { fs: 12, col });
    }
    return out;
  },
  // 인접 각 호 어긋남 처리용 반지름 배열
  staggerRadii: [18, 27, 21, 30],
  drawRightTri(opts) {
    // opts: { aLabel, bLabel, cLabel, abLabel, bcLabel, acLabel, angleA, angleB, w, h }
    const w = opts.w || 220, h = opts.h || 180;
    const deg = opts.deg || 38;
    const rad = deg * Math.PI / 180;
    const base = 120;
    const height = Math.min(115, Math.max(45, base * Math.tan(rad)));
    const Cx = 165, Cy = 140;
    const Ax = Cx - base, Ay = Cy;
    const Bx = Cx, By = Cy - height;
    let body = `<polygon points="${Ax.toFixed(1)},${Ay.toFixed(1)} ${Cx.toFixed(1)},${Cy.toFixed(1)} ${Bx.toFixed(1)},${By.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.6"/>`;
    body += PT.rightAngle(Cx, Cy, Ax, Ay, Bx, By, 9);
    if (opts.angleA) body += PT.angleArc(Ax, Ay, Bx, By, Cx, Cy, 22, opts.angleA);
    if (opts.angleB) body += PT.angleArc(Bx, By, Cx, Cy, Ax, Ay, 22, opts.angleB);
    body += PT.text(Ax - 12, Ay + 6, opts.aLabel || 'A');
    body += PT.text(Bx + 6, By - 12, opts.bLabel || 'B');
    body += PT.text(Cx + 12, Cy + 6, opts.cLabel || 'C');
    if (opts.acLabel) body += PT.text((Ax + Cx) / 2, Cy + 16, opts.acLabel, { fs: 12 });
    if (opts.bcLabel) body += PT.text(Cx + 20, (By + Cy) / 2, opts.bcLabel, { fs: 12 });
    if (opts.abLabel) body += PT.text((Ax + Bx) / 2 - 16, (Ay + By) / 2 - 10, opts.abLabel, { fs: 12 });
    return PT.svg(w, h, body);
  },
  drawNumberLine(opts) {
    const w = opts.w || 280, h = opts.h || 70;
    const min = opts.min ?? -3, max = opts.max ?? 5;
    const pad = 25, y = 38;
    const scale = (w - 2 * pad) / (max - min);
    const toX = v => pad + (v - min) * scale;
    let body = PT.line(pad - 10, y, w - pad + 10, y, { sw: 1.4 });
    body += `<polygon points="${w - pad + 12},${y} ${w - pad + 5},${y - 4} ${w - pad + 5},${y + 4}" fill="#111"/>`;
    for (let v = min; v <= max; v++) {
      const x = toX(v);
      body += PT.line(x, y - 4, x, y + 4, { sw: 1.2 });
      body += PT.text(x, y + 16, String(v), { fs: 11 });
    }
    for (const pt of (opts.points || [])) {
      const x = toX(pt.x);
      body += PT.dot(x, y, 4, pt.col || '#dc2626');
      if (pt.label) body += PT.text(x, y - 16, pt.label, { fs: 12, col: pt.col || '#dc2626' });
    }
    return PT.svg(w, h, body);
  },
  drawCoordPlane(opts) {
    const w = opts.w || 220, h = opts.h || 220;
    const xr = opts.xRange || [-5, 5], yr = opts.yRange || [-5, 5];
    const pad = 22;
    const sx = (w - 2 * pad) / (xr[1] - xr[0]);
    const sy = (h - 2 * pad) / (yr[1] - yr[0]);
    const toX = x => pad + (x - xr[0]) * sx;
    const toY = y => h - pad - (y - yr[0]) * sy;
    const ox = toX(0), oy = toY(0);
    let body = '';
    if (opts.grid !== false) {
      for (let x = xr[0]; x <= xr[1]; x++) body += PT.line(toX(x), pad, toX(x), h - pad, { sw: 0.5, col: '#e5e7eb' });
      for (let y = yr[0]; y <= yr[1]; y++) body += PT.line(pad, toY(y), w - pad, toY(y), { sw: 0.5, col: '#e5e7eb' });
    }
    body += PT.line(pad - 6, oy, w - pad + 6, oy, { sw: 1.3 });
    body += PT.line(ox, h - pad + 6, ox, pad - 6, { sw: 1.3 });
    body += PT.text(w - pad + 12, oy, 'x', { fs: 12, italic: true });
    body += PT.text(ox, pad - 12, 'y', { fs: 12, italic: true });
    body += PT.text(ox - 9, oy + 10, 'O', { fs: 11 });
    for (const fn of (opts.curves || [])) {
      let d = '';
      const steps = 80;
      for (let i = 0; i <= steps; i++) {
        const x = xr[0] + (xr[1] - xr[0]) * i / steps;
        const y = fn.fn(x);
        if (y >= yr[0] - 0.5 && y <= yr[1] + 0.5) {
          const px = toX(x), py = toY(y);
          d += (d === '' ? `M ${px.toFixed(1)},${py.toFixed(1)}` : ` L ${px.toFixed(1)},${py.toFixed(1)}`);
        } else if (d !== '') {
          body += `<path d="${d}" fill="none" stroke="${fn.col || '#2563eb'}" stroke-width="1.8"/>`;
          d = '';
        }
      }
      if (d !== '') body += `<path d="${d}" fill="none" stroke="${fn.col || '#2563eb'}" stroke-width="1.8"/>`;
    }
    for (const pt of (opts.points || [])) {
      const px = toX(pt.x), py = toY(pt.y);
      body += PT.dot(px, py, 3.5, pt.col || '#dc2626');
      if (pt.label) body += PT.text(px + (pt.dx || 10), py + (pt.dy || -10), pt.label, { fs: 11, col: pt.col || '#dc2626' });
    }
    return PT.svg(w, h, body);
  },
  drawCircleScene(opts) {
    // opts: { r, cx, cy, w, h, lines: [[x1,y1,x2,y2,dash]], points: [{x,y,label,dx,dy}], arcs: [{vx,vy,p1x,p1y,p2x,p2y,r,label}], texts: [{x,y,t}] }
    const w = opts.w || 220, h = opts.h || 200;
    const cx = opts.cx || w / 2, cy = opts.cy || h / 2, r = opts.r || 68;
    let body = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#111" stroke-width="1.6"/>`;
    if (opts.showCenter !== false) {
      body += PT.dot(cx, cy, 2.5, '#111');
      body += PT.text(cx - 10, cy + 10, 'O', { fs: 12 });
    }
    for (const l of (opts.lines || [])) {
      body += PT.line(l[0], l[1], l[2], l[3], { dash: l[4] || '' });
    }
    for (const a of (opts.arcs || [])) {
      body += PT.angleArc(a.vx, a.vy, a.p1x, a.p1y, a.p2x, a.p2y, a.r || 20, a.label || '');
    }
    for (const ra of (opts.rightAngles || [])) {
      body += PT.rightAngle(ra.vx, ra.vy, ra.p1x, ra.p1y, ra.p2x, ra.p2y, ra.sz || 8);
    }
    for (const p of (opts.points || [])) {
      body += PT.dot(p.x, p.y, 2.8, '#111');
      if (p.label) body += PT.text(p.x + (p.dx || 0), p.y + (p.dy || -12), p.label, { fs: 12 });
    }
    for (const t of (opts.texts || [])) {
      body += PT.text(t.x, t.y, t.t, { fs: t.fs || 12 });
    }
    return PT.svg(w, h, body);
  }
};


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
  const NOUN_TAIL = '(?=(?:은|는|이|가|을|를|의|에|에서|에게|으로|로|와|과|도|만|까지|부터|보다|처럼|마다|이나|나|이라도|라도|랑|이랑|하고|쪽|앞|뒤|옆|안|밖|속|위|아래|값|수|개|원|명|권|송이|자루|봉지|상자|병|잔|통|판|묶음|세트|들)?(?:[^가-힣]|$))';

  const map = new Map();
  const used = new Set();

  // 1. Scan & map names (2-char -> 2-char, same batchim, no collisions)
  const foundNB = [];
  for (const name of NAMES_NB) {
    if (corpusNoMath.includes(name)) {
      const re = new RegExp('(?<![가-힣])' + escRe(name) + NAME_TAIL);
      if (re.test(corpusNoMath)) {
        foundNB.push(name);
        used.add(name);
      }
    }
  }
  const foundB = [];
  for (const name of NAMES_B) {
    if (corpusNoMath.includes(name)) {
      const re = new RegExp('(?<![가-힣])' + escRe(name) + NAME_TAIL);
      if (re.test(corpusNoMath)) {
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
      if (corpusNoMath.includes(w)) {
        const re = new RegExp('(?<![가-힣])' + escRe(w) + NOUN_TAIL);
        if (re.test(corpusNoMath)) {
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
"f1_92_02_03_m3_f3b_u5_1_1_019":function() {
  const _l_res = (function() {
  const a = randInt(62, 118);
  const x = 180 - a;
  const cx = 110, cy = 100, R = 64;
  const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
  const _halfArc = Math.max(48, Math.min(132, a));
  const [Ax, Ay] = pt(-125), [Bx, By] = pt(45 + _halfArc), [Cx, Cy] = pt(45), [Dx, Dy] = pt(45 - _halfArc);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200, showCenter: false,
    lines: [[Ax, Ay, Bx, By], [Bx, By, Cx, Cy], [Cx, Cy, Dx, Dy], [Dx, Dy, Ax, Ay]],
    points: [
      { x: Ax, y: Ay, label: 'A', dx: -10, dy: -10 },
      { x: Bx, y: By, label: 'B', dx: -12, dy: 6 },
      { x: Cx, y: Cy, label: 'C', dx: 12, dy: 6 },
      { x: Dx, y: Dy, label: 'D', dx: 10, dy: -10 }
    ],
    arcs: [
      { vx: Ax, vy: Ay, p1x: Bx, p1y: By, p2x: Dx, p2y: Dy, r: PT.staggerRadii[0], label: `${a}°` },
      { vx: Cx, vy: Cy, p1x: Dx, p1y: Dy, p2x: Bx, p2y: By, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  return {
    stem: `다음 그림과 같이 사각형 $ABCD$가 원에 내접하고 $\\angle A=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
    choices: [],
    answer: String(x),
    solution: `원에 내접하는 사각형에서 마주 보는 두 내각의 크기의 합은 $180^\\circ$이므로 $\\angle x=180^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_03_m3_f3b_u5_1_2_010":function() {
  const _l_res = (function() {
  const a = randInt(62, 118);
  const x = 180 - a;
  const cx = 110, cy = 100, R = 64;
  const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
  const _halfArc = Math.max(48, Math.min(132, a));
  const [Ax, Ay] = pt(-125), [Bx, By] = pt(45 + _halfArc), [Cx, Cy] = pt(45), [Dx, Dy] = pt(45 - _halfArc);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200, showCenter: false,
    lines: [[Ax, Ay, Bx, By], [Bx, By, Cx, Cy], [Cx, Cy, Dx, Dy], [Dx, Dy, Ax, Ay]],
    points: [
      { x: Ax, y: Ay, label: 'A', dx: -10, dy: -10 },
      { x: Bx, y: By, label: 'B', dx: -12, dy: 6 },
      { x: Cx, y: Cy, label: 'C', dx: 12, dy: 6 },
      { x: Dx, y: Dy, label: 'D', dx: 10, dy: -10 }
    ],
    arcs: [
      { vx: Ax, vy: Ay, p1x: Bx, p1y: By, p2x: Dx, p2y: Dy, r: PT.staggerRadii[0], label: `${a}°` },
      { vx: Cx, vy: Cy, p1x: Dx, p1y: Dy, p2x: Bx, p2y: By, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  return {
    stem: `다음 그림과 같이 사각형 $ABCD$가 원에 내접하고 $\\angle A=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
    choices: [],
    answer: String(x),
    solution: `원에 내접하는 사각형에서 마주 보는 두 내각의 크기의 합은 $180^\\circ$이므로 $\\angle x=180^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_03_m3_f3c_u6_1_1_018":function() {
  const _l_res = (function() {
  const a = randInt(62, 118);
  const x = 180 - a;
  const cx = 110, cy = 100, R = 64;
  const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
  const _halfArc = Math.max(48, Math.min(132, a));
  const [Ax, Ay] = pt(-125), [Bx, By] = pt(45 + _halfArc), [Cx, Cy] = pt(45), [Dx, Dy] = pt(45 - _halfArc);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200, showCenter: false,
    lines: [[Ax, Ay, Bx, By], [Bx, By, Cx, Cy], [Cx, Cy, Dx, Dy], [Dx, Dy, Ax, Ay]],
    points: [
      { x: Ax, y: Ay, label: 'A', dx: -10, dy: -10 },
      { x: Bx, y: By, label: 'B', dx: -12, dy: 6 },
      { x: Cx, y: Cy, label: 'C', dx: 12, dy: 6 },
      { x: Dx, y: Dy, label: 'D', dx: 10, dy: -10 }
    ],
    arcs: [
      { vx: Ax, vy: Ay, p1x: Bx, p1y: By, p2x: Dx, p2y: Dy, r: PT.staggerRadii[0], label: `${a}°` },
      { vx: Cx, vy: Cy, p1x: Dx, p1y: Dy, p2x: Bx, p2y: By, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  return {
    stem: `다음 그림과 같이 사각형 $ABCD$가 원에 내접하고 $\\angle A=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
    choices: [],
    answer: String(x),
    solution: `원에 내접하는 사각형에서 마주 보는 두 내각의 크기의 합은 $180^\\circ$이므로 $\\angle x=180^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_03_m3_f3c_u6_1_2_018":function() {
  const _l_res = (function() {
  const a = randInt(62, 118);
  const x = 180 - a;
  const cx = 110, cy = 100, R = 64;
  const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
  const _halfArc = Math.max(48, Math.min(132, a));
  const [Ax, Ay] = pt(-125), [Bx, By] = pt(45 + _halfArc), [Cx, Cy] = pt(45), [Dx, Dy] = pt(45 - _halfArc);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200, showCenter: false,
    lines: [[Ax, Ay, Bx, By], [Bx, By, Cx, Cy], [Cx, Cy, Dx, Dy], [Dx, Dy, Ax, Ay]],
    points: [
      { x: Ax, y: Ay, label: 'A', dx: -10, dy: -10 },
      { x: Bx, y: By, label: 'B', dx: -12, dy: 6 },
      { x: Cx, y: Cy, label: 'C', dx: 12, dy: 6 },
      { x: Dx, y: Dy, label: 'D', dx: 10, dy: -10 }
    ],
    arcs: [
      { vx: Ax, vy: Ay, p1x: Bx, p1y: By, p2x: Dx, p2y: Dy, r: PT.staggerRadii[0], label: `${a}°` },
      { vx: Cx, vy: Cy, p1x: Dx, p1y: Dy, p2x: Bx, p2y: By, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  return {
    stem: `다음 그림과 같이 사각형 $ABCD$가 원에 내접하고 $\\angle A=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
    choices: [],
    answer: String(x),
    solution: `원에 내접하는 사각형에서 마주 보는 두 내각의 크기의 합은 $180^\\circ$이므로 $\\angle x=180^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_03_m3_f3c_u6_1_3_018":function() {
  const _l_res = (function() {
  const a = randInt(62, 118);
  const x = 180 - a;
  const cx = 110, cy = 100, R = 64;
  const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
  const _halfArc = Math.max(48, Math.min(132, a));
  const [Ax, Ay] = pt(-125), [Bx, By] = pt(45 + _halfArc), [Cx, Cy] = pt(45), [Dx, Dy] = pt(45 - _halfArc);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200, showCenter: false,
    lines: [[Ax, Ay, Bx, By], [Bx, By, Cx, Cy], [Cx, Cy, Dx, Dy], [Dx, Dy, Ax, Ay]],
    points: [
      { x: Ax, y: Ay, label: 'A', dx: -10, dy: -10 },
      { x: Bx, y: By, label: 'B', dx: -12, dy: 6 },
      { x: Cx, y: Cy, label: 'C', dx: 12, dy: 6 },
      { x: Dx, y: Dy, label: 'D', dx: 10, dy: -10 }
    ],
    arcs: [
      { vx: Ax, vy: Ay, p1x: Bx, p1y: By, p2x: Dx, p2y: Dy, r: PT.staggerRadii[0], label: `${a}°` },
      { vx: Cx, vy: Cy, p1x: Dx, p1y: Dy, p2x: Bx, p2y: By, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  return {
    stem: `다음 그림과 같이 사각형 $ABCD$가 원에 내접하고 $\\angle A=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
    choices: [],
    answer: String(x),
    solution: `원에 내접하는 사각형에서 마주 보는 두 내각의 크기의 합은 $180^\\circ$이므로 $\\angle x=180^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_03_m3_f3d_u5_1_2_017":function() {
  const _l_res = (function() {
  const a = randInt(62, 118);
  const x = 180 - a;
  const cx = 110, cy = 100, R = 64;
  const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
  const _halfArc = Math.max(48, Math.min(132, a));
  const [Ax, Ay] = pt(-125), [Bx, By] = pt(45 + _halfArc), [Cx, Cy] = pt(45), [Dx, Dy] = pt(45 - _halfArc);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200, showCenter: false,
    lines: [[Ax, Ay, Bx, By], [Bx, By, Cx, Cy], [Cx, Cy, Dx, Dy], [Dx, Dy, Ax, Ay]],
    points: [
      { x: Ax, y: Ay, label: 'A', dx: -10, dy: -10 },
      { x: Bx, y: By, label: 'B', dx: -12, dy: 6 },
      { x: Cx, y: Cy, label: 'C', dx: 12, dy: 6 },
      { x: Dx, y: Dy, label: 'D', dx: 10, dy: -10 }
    ],
    arcs: [
      { vx: Ax, vy: Ay, p1x: Bx, p1y: By, p2x: Dx, p2y: Dy, r: PT.staggerRadii[0], label: `${a}°` },
      { vx: Cx, vy: Cy, p1x: Dx, p1y: Dy, p2x: Bx, p2y: By, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  return {
    stem: `다음 그림과 같이 사각형 $ABCD$가 원에 내접하고 $\\angle A=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
    choices: [],
    answer: String(x),
    solution: `원에 내접하는 사각형에서 마주 보는 두 내각의 크기의 합은 $180^\\circ$이므로 $\\angle x=180^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_03_m3_f3d_u5_1_2_018":function() {
  const _l_res = (function() {
  const a = randInt(62, 118);
  const x = 180 - a;
  const cx = 110, cy = 100, R = 64;
  const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
  const _halfArc = Math.max(48, Math.min(132, a));
  const [Ax, Ay] = pt(-125), [Bx, By] = pt(45 + _halfArc), [Cx, Cy] = pt(45), [Dx, Dy] = pt(45 - _halfArc);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200, showCenter: false,
    lines: [[Ax, Ay, Bx, By], [Bx, By, Cx, Cy], [Cx, Cy, Dx, Dy], [Dx, Dy, Ax, Ay]],
    points: [
      { x: Ax, y: Ay, label: 'A', dx: -10, dy: -10 },
      { x: Bx, y: By, label: 'B', dx: -12, dy: 6 },
      { x: Cx, y: Cy, label: 'C', dx: 12, dy: 6 },
      { x: Dx, y: Dy, label: 'D', dx: 10, dy: -10 }
    ],
    arcs: [
      { vx: Ax, vy: Ay, p1x: Bx, p1y: By, p2x: Dx, p2y: Dy, r: PT.staggerRadii[0], label: `${a}°` },
      { vx: Cx, vy: Cy, p1x: Dx, p1y: Dy, p2x: Bx, p2y: By, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  return {
    stem: `다음 그림과 같이 사각형 $ABCD$가 원에 내접하고 $\\angle A=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
    choices: [],
    answer: String(x),
    solution: `원에 내접하는 사각형에서 마주 보는 두 내각의 크기의 합은 $180^\\circ$이므로 $\\angle x=180^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_03_m3_f3d_u5_1_3_017":function() {
  const _l_res = (function() {
  const a = randInt(62, 118);
  const x = 180 - a;
  const cx = 110, cy = 100, R = 64;
  const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
  const _halfArc = Math.max(48, Math.min(132, a));
  const [Ax, Ay] = pt(-125), [Bx, By] = pt(45 + _halfArc), [Cx, Cy] = pt(45), [Dx, Dy] = pt(45 - _halfArc);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200, showCenter: false,
    lines: [[Ax, Ay, Bx, By], [Bx, By, Cx, Cy], [Cx, Cy, Dx, Dy], [Dx, Dy, Ax, Ay]],
    points: [
      { x: Ax, y: Ay, label: 'A', dx: -10, dy: -10 },
      { x: Bx, y: By, label: 'B', dx: -12, dy: 6 },
      { x: Cx, y: Cy, label: 'C', dx: 12, dy: 6 },
      { x: Dx, y: Dy, label: 'D', dx: 10, dy: -10 }
    ],
    arcs: [
      { vx: Ax, vy: Ay, p1x: Bx, p1y: By, p2x: Dx, p2y: Dy, r: PT.staggerRadii[0], label: `${a}°` },
      { vx: Cx, vy: Cy, p1x: Dx, p1y: Dy, p2x: Bx, p2y: By, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  return {
    stem: `다음 그림과 같이 사각형 $ABCD$가 원에 내접하고 $\\angle A=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
    choices: [],
    answer: String(x),
    solution: `원에 내접하는 사각형에서 마주 보는 두 내각의 크기의 합은 $180^\\circ$이므로 $\\angle x=180^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_03_m3_f3e_u5_1_2_016":function() {
  const _l_res = (function() {
  const a = randInt(62, 118);
  const x = 180 - a;
  const cx = 110, cy = 100, R = 64;
  const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
  const _halfArc = Math.max(48, Math.min(132, a));
  const [Ax, Ay] = pt(-125), [Bx, By] = pt(45 + _halfArc), [Cx, Cy] = pt(45), [Dx, Dy] = pt(45 - _halfArc);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200, showCenter: false,
    lines: [[Ax, Ay, Bx, By], [Bx, By, Cx, Cy], [Cx, Cy, Dx, Dy], [Dx, Dy, Ax, Ay]],
    points: [
      { x: Ax, y: Ay, label: 'A', dx: -10, dy: -10 },
      { x: Bx, y: By, label: 'B', dx: -12, dy: 6 },
      { x: Cx, y: Cy, label: 'C', dx: 12, dy: 6 },
      { x: Dx, y: Dy, label: 'D', dx: 10, dy: -10 }
    ],
    arcs: [
      { vx: Ax, vy: Ay, p1x: Bx, p1y: By, p2x: Dx, p2y: Dy, r: PT.staggerRadii[0], label: `${a}°` },
      { vx: Cx, vy: Cy, p1x: Dx, p1y: Dy, p2x: Bx, p2y: By, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  return {
    stem: `다음 그림과 같이 사각형 $ABCD$가 원에 내접하고 $\\angle A=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
    choices: [],
    answer: String(x),
    solution: `원에 내접하는 사각형에서 마주 보는 두 내각의 크기의 합은 $180^\\circ$이므로 $\\angle x=180^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_03_m3_f3e_u5_1_2_018":function() {
  const _l_res = (function() {
  const a = randInt(62, 118);
  const x = 180 - a;
  const cx = 110, cy = 100, R = 64;
  const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
  const _halfArc = Math.max(48, Math.min(132, a));
  const [Ax, Ay] = pt(-125), [Bx, By] = pt(45 + _halfArc), [Cx, Cy] = pt(45), [Dx, Dy] = pt(45 - _halfArc);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200, showCenter: false,
    lines: [[Ax, Ay, Bx, By], [Bx, By, Cx, Cy], [Cx, Cy, Dx, Dy], [Dx, Dy, Ax, Ay]],
    points: [
      { x: Ax, y: Ay, label: 'A', dx: -10, dy: -10 },
      { x: Bx, y: By, label: 'B', dx: -12, dy: 6 },
      { x: Cx, y: Cy, label: 'C', dx: 12, dy: 6 },
      { x: Dx, y: Dy, label: 'D', dx: 10, dy: -10 }
    ],
    arcs: [
      { vx: Ax, vy: Ay, p1x: Bx, p1y: By, p2x: Dx, p2y: Dy, r: PT.staggerRadii[0], label: `${a}°` },
      { vx: Cx, vy: Cy, p1x: Dx, p1y: Dy, p2x: Bx, p2y: By, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  return {
    stem: `다음 그림과 같이 사각형 $ABCD$가 원에 내접하고 $\\angle A=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
    choices: [],
    answer: String(x),
    solution: `원에 내접하는 사각형에서 마주 보는 두 내각의 크기의 합은 $180^\\circ$이므로 $\\angle x=180^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_03_m3_f3f_u5_1_2_015":function() {
  const _l_res = (function() {
  const a = randInt(62, 118);
  const x = 180 - a;
  const cx = 110, cy = 100, R = 64;
  const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
  const _halfArc = Math.max(48, Math.min(132, a));
  const [Ax, Ay] = pt(-125), [Bx, By] = pt(45 + _halfArc), [Cx, Cy] = pt(45), [Dx, Dy] = pt(45 - _halfArc);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200, showCenter: false,
    lines: [[Ax, Ay, Bx, By], [Bx, By, Cx, Cy], [Cx, Cy, Dx, Dy], [Dx, Dy, Ax, Ay]],
    points: [
      { x: Ax, y: Ay, label: 'A', dx: -10, dy: -10 },
      { x: Bx, y: By, label: 'B', dx: -12, dy: 6 },
      { x: Cx, y: Cy, label: 'C', dx: 12, dy: 6 },
      { x: Dx, y: Dy, label: 'D', dx: 10, dy: -10 }
    ],
    arcs: [
      { vx: Ax, vy: Ay, p1x: Bx, p1y: By, p2x: Dx, p2y: Dy, r: PT.staggerRadii[0], label: `${a}°` },
      { vx: Cx, vy: Cy, p1x: Dx, p1y: Dy, p2x: Bx, p2y: By, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  return {
    stem: `다음 그림과 같이 사각형 $ABCD$가 원에 내접하고 $\\angle A=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
    choices: [],
    answer: String(x),
    solution: `원에 내접하는 사각형에서 마주 보는 두 내각의 크기의 합은 $180^\\circ$이므로 $\\angle x=180^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_03_m3_f3g_u6_1_2_017":function() {
  const _l_res = (function() {
  const a = randInt(62, 118);
  const x = 180 - a;
  const cx = 110, cy = 100, R = 64;
  const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
  const _halfArc = Math.max(48, Math.min(132, a));
  const [Ax, Ay] = pt(-125), [Bx, By] = pt(45 + _halfArc), [Cx, Cy] = pt(45), [Dx, Dy] = pt(45 - _halfArc);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200, showCenter: false,
    lines: [[Ax, Ay, Bx, By], [Bx, By, Cx, Cy], [Cx, Cy, Dx, Dy], [Dx, Dy, Ax, Ay]],
    points: [
      { x: Ax, y: Ay, label: 'A', dx: -10, dy: -10 },
      { x: Bx, y: By, label: 'B', dx: -12, dy: 6 },
      { x: Cx, y: Cy, label: 'C', dx: 12, dy: 6 },
      { x: Dx, y: Dy, label: 'D', dx: 10, dy: -10 }
    ],
    arcs: [
      { vx: Ax, vy: Ay, p1x: Bx, p1y: By, p2x: Dx, p2y: Dy, r: PT.staggerRadii[0], label: `${a}°` },
      { vx: Cx, vy: Cy, p1x: Dx, p1y: Dy, p2x: Bx, p2y: By, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  return {
    stem: `다음 그림과 같이 사각형 $ABCD$가 원에 내접하고 $\\angle A=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
    choices: [],
    answer: String(x),
    solution: `원에 내접하는 사각형에서 마주 보는 두 내각의 크기의 합은 $180^\\circ$이므로 $\\angle x=180^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_02_03_m3_f3g_u6_1_2_018":function() {
  const _l_res = (function() {
  const a = randInt(62, 118);
  const x = 180 - a;
  const cx = 110, cy = 100, R = 64;
  const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
  const _halfArc = Math.max(48, Math.min(132, a));
  const [Ax, Ay] = pt(-125), [Bx, By] = pt(45 + _halfArc), [Cx, Cy] = pt(45), [Dx, Dy] = pt(45 - _halfArc);
  const fig = PT.drawCircleScene({
    cx, cy, r: R, w: 220, h: 200, showCenter: false,
    lines: [[Ax, Ay, Bx, By], [Bx, By, Cx, Cy], [Cx, Cy, Dx, Dy], [Dx, Dy, Ax, Ay]],
    points: [
      { x: Ax, y: Ay, label: 'A', dx: -10, dy: -10 },
      { x: Bx, y: By, label: 'B', dx: -12, dy: 6 },
      { x: Cx, y: Cy, label: 'C', dx: 12, dy: 6 },
      { x: Dx, y: Dy, label: 'D', dx: 10, dy: -10 }
    ],
    arcs: [
      { vx: Ax, vy: Ay, p1x: Bx, p1y: By, p2x: Dx, p2y: Dy, r: PT.staggerRadii[0], label: `${a}°` },
      { vx: Cx, vy: Cy, p1x: Dx, p1y: Dy, p2x: Bx, p2y: By, r: PT.staggerRadii[1], label: 'x' }
    ]
  });
  return {
    stem: `다음 그림과 같이 사각형 $ABCD$가 원에 내접하고 $\\angle A=${a}^\\circ$일 때, $\\angle x$의 크기를 구하시오. (단, 단위 $^\\circ$ 제외)`,
    choices: [],
    answer: String(x),
    solution: `원에 내접하는 사각형에서 마주 보는 두 내각의 크기의 합은 $180^\\circ$이므로 $\\angle x=180^\\circ-${a}^\\circ=${x}^\\circ$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_92_02_03_m3_f3b_u5_1_1_019": 4, "f1_92_02_03_m3_f3b_u5_1_2_010": 3, "f1_92_02_03_m3_f3c_u6_1_1_018": 3, "f1_92_02_03_m3_f3c_u6_1_2_018": 3, "f1_92_02_03_m3_f3c_u6_1_3_018": 4, "f1_92_02_03_m3_f3d_u5_1_2_017": 3, "f1_92_02_03_m3_f3d_u5_1_2_018": 4, "f1_92_02_03_m3_f3d_u5_1_3_017": 3, "f1_92_02_03_m3_f3e_u5_1_2_016": 4, "f1_92_02_03_m3_f3e_u5_1_2_018": 4, "f1_92_02_03_m3_f3f_u5_1_2_015": 4, "f1_92_02_03_m3_f3g_u6_1_2_017": 2, "f1_92_02_03_m3_f3g_u6_1_2_018": 3};
const __F1_NAMES={"f1_92_02_03_m3_f3b_u5_1_1_019": "추가 변형 f1_92_02_03_m3_f3b_u5_1_1_019", "f1_92_02_03_m3_f3b_u5_1_2_010": "추가 변형 f1_92_02_03_m3_f3b_u5_1_2_010", "f1_92_02_03_m3_f3c_u6_1_1_018": "추가 변형 f1_92_02_03_m3_f3c_u6_1_1_018", "f1_92_02_03_m3_f3c_u6_1_2_018": "추가 변형 f1_92_02_03_m3_f3c_u6_1_2_018", "f1_92_02_03_m3_f3c_u6_1_3_018": "추가 변형 f1_92_02_03_m3_f3c_u6_1_3_018", "f1_92_02_03_m3_f3d_u5_1_2_017": "추가 변형 f1_92_02_03_m3_f3d_u5_1_2_017", "f1_92_02_03_m3_f3d_u5_1_2_018": "추가 변형 f1_92_02_03_m3_f3d_u5_1_2_018", "f1_92_02_03_m3_f3d_u5_1_3_017": "추가 변형 f1_92_02_03_m3_f3d_u5_1_3_017", "f1_92_02_03_m3_f3e_u5_1_2_016": "추가 변형 f1_92_02_03_m3_f3e_u5_1_2_016", "f1_92_02_03_m3_f3e_u5_1_2_018": "추가 변형 f1_92_02_03_m3_f3e_u5_1_2_018", "f1_92_02_03_m3_f3f_u5_1_2_015": "추가 변형 f1_92_02_03_m3_f3f_u5_1_2_015", "f1_92_02_03_m3_f3g_u6_1_2_017": "추가 변형 f1_92_02_03_m3_f3g_u6_1_2_017", "f1_92_02_03_m3_f3g_u6_1_2_018": "추가 변형 f1_92_02_03_m3_f3g_u6_1_2_018"};
const __F1_IDS=["f1_92_02_03_m3_f3b_u5_1_1_019", "f1_92_02_03_m3_f3b_u5_1_2_010", "f1_92_02_03_m3_f3c_u6_1_1_018", "f1_92_02_03_m3_f3c_u6_1_2_018", "f1_92_02_03_m3_f3c_u6_1_3_018", "f1_92_02_03_m3_f3d_u5_1_2_017", "f1_92_02_03_m3_f3d_u5_1_2_018", "f1_92_02_03_m3_f3d_u5_1_3_017", "f1_92_02_03_m3_f3e_u5_1_2_016", "f1_92_02_03_m3_f3e_u5_1_2_018", "f1_92_02_03_m3_f3f_u5_1_2_015", "f1_92_02_03_m3_f3g_u6_1_2_017", "f1_92_02_03_m3_f3g_u6_1_2_018"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m3_circle2",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();

})(R,H);
})(REGISTER,H);

/* TASK_F9_ATTACH_BEGIN */
(()=>{const P="middle_code_a56a18c5f5374d6343af",A=window.TASK_CODE_PARTS&&window.TASK_CODE_PARTS[P];if(!A)throw Error('middle shared code not loaded: '+P);try{new Function('REGISTER',A.join(''))(REGISTER);}finally{delete window.TASK_CODE_PARTS[P];}})();
/* TASK_F9_ATTACH_END */

// ==BLOCK C3-시작==
// dynamic class adapter
(function(REGISTER){
  const __source=(window.__FC3_HELPERS||Object.create(null))["e80de24801c756ff647018241c37e3cbc7e1732566a1f0cb53442ae5568430f6"];if(typeof __source!=="string")throw Error("shared helper missing");
  const __entries = {"fc3_417":"return (function() {\n  const _l_res = (function() {\n  const { r, d, ab, fig } = (function() {\n  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];\n  const [d, half, r] = pick(triples);\n  const ab = 2 * half;\n  const cx = 110, cy = 100, R = 64;\n  const ang = Math.acos(d / r);\n  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);\n  const Bx = cx + R * Math.sin(ang), By = Ay;\n  const Mx = cx, My = Ay;\n  const fig = PT.drawCircleScene({\n    cx, cy, r: R, w: 220, h: 200,\n    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],\n    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],\n    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],\n    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]\n  });\n  return { r, d, ab, fig };\n})();\n  const ansExpr = `$${ab}\\\\text{ cm}$`;\n  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\\\text{ cm}$`, `$${ab + 2}\\\\text{ cm}$`, `$${ab - 2}\\\\text{ cm}$`, `$${ab + 4}\\\\text{ cm}$`]);\n  return {\n    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\\\overline{OM}=${d}\\\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,\n    choices,\n    answer,\n    solution: `$\\\\overline{AM}=\\\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\\\overline{AB}=2\\\\times ${ab / 2}=${ab}\\\\text{ (cm)}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_418":"return (function() {\n  const _l_res = (function() {\n  const { r, d, ab, fig } = (function() {\n  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];\n  const [d, half, r] = pick(triples);\n  const ab = 2 * half;\n  const cx = 110, cy = 100, R = 64;\n  const ang = Math.acos(d / r);\n  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);\n  const Bx = cx + R * Math.sin(ang), By = Ay;\n  const Mx = cx, My = Ay;\n  const fig = PT.drawCircleScene({\n    cx, cy, r: R, w: 220, h: 200,\n    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],\n    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],\n    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],\n    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]\n  });\n  return { r, d, ab, fig };\n})();\n  const ansExpr = `$${ab}\\\\text{ cm}$`;\n  const { choices, answer } = makeChoices(ansExpr, [`$${ab / 2}\\\\text{ cm}$`, `$${ab + 2}\\\\text{ cm}$`, `$${ab - 2}\\\\text{ cm}$`, `$${ab + 4}\\\\text{ cm}$`]);\n  return {\n    stem: `다음 그림의 원 $O$에서 반지름의 길이가 $${r}\\\\text{ cm}$이고, 중심 $O$에서 현 $AB$에 내린 수선의 발 $M$에 대하여 $\\\\overline{OM}=${d}\\\\text{ cm}$일 때, 현 $AB$의 길이를 고르시오.`,\n    choices,\n    answer,\n    solution: `$\\\\overline{AM}=\\\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\\\text{ (cm)}$이고 수선은 현을 이등분하므로 $\\\\overline{AB}=2\\\\times ${ab / 2}=${ab}\\\\text{ (cm)}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_419":"return (function() {\n  const _l_res = (function() {\n  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];\n  const [r, t, op] = pick(triples);\n  const cx = 80, cy = 100, R = 50;\n  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));\n  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);\n  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;\n  const fig = PT.drawCircleScene({\n    cx, cy, r: R, w: 220, h: 190,\n    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],\n    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],\n    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],\n    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]\n  });\n  return {\n    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\\\overline{OT}=${r}\\\\text{ cm}$, $\\\\overline{OP}=${op}\\\\text{ cm}$일 때, $\\\\overline{PT}$의 길이가 몇 $\\\\text{cm}$인지 구하시오.`,\n    choices: [],\n    answer: String(t),\n    solution: `$\\\\angle OTP=90^\\\\circ$이므로 $\\\\overline{PT}=\\\\sqrt{${op}^{2}-${r}^{2}}=${t}\\\\text{ (cm)}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_422":"return (function() {\n  const _l_res = (function() {\n  const r = randInt(3, 8);\n  const t = randInt(4, 12);\n  const pt = Math.round(Math.hypot(r, t) * 10) / 10;\n  const cx = 80, cy = 100, R = 50;\n  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);\n  const Px = 190, Py = 100;\n  const fig = PT.drawCircleScene({\n    cx, cy, r: R, w: 220, h: 190,\n    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],\n    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],\n    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],\n    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]\n  });\n  const ansExpr = `$${r * r + t * t}$`;\n  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);\n  return {\n    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\\\overline{OT}=${r}\\\\text{ cm}$, $\\\\overline{PT}=${t}\\\\text{ cm}$일 때, $\\\\overline{OP}^{2}$의 값을 고르시오.`,\n    choices,\n    answer,\n    solution: `$\\\\angle OTP=90^\\\\circ$이므로 피타고라스 정리에 의해 $\\\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_427":"return (function() {\n  const _l_res = (function() {\n  const { r, d, ab, fig } = (function() {\n  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];\n  const [d, half, r] = pick(triples);\n  const ab = 2 * half;\n  const cx = 110, cy = 100, R = 64;\n  const ang = Math.acos(d / r);\n  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);\n  const Bx = cx + R * Math.sin(ang), By = Ay;\n  const Mx = cx, My = Ay;\n  const fig = PT.drawCircleScene({\n    cx, cy, r: R, w: 220, h: 200,\n    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],\n    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],\n    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],\n    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]\n  });\n  return { r, d, ab, fig };\n})();\n  return {\n    stem: `다음 그림의 원 $O$에서 $\\\\overline{OA}=${r}\\\\text{ cm}$, $\\\\overline{OM}=${d}\\\\text{ cm}$이고 $\\\\overline{OM}\\\\perp\\\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\\\text{cm}$인지 구하시오.`,\n    choices: [],\n    answer: String(ab),\n    solution: `$\\\\overline{AM}=\\\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\\\text{ (cm)}$이므로 $\\\\overline{AB}=2\\\\overline{AM}=${ab}\\\\text{ (cm)}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_430":"return (function() {\n  const _l_res = (function() {\n  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];\n  const [r, t, op] = pick(triples);\n  const cx = 80, cy = 100, R = 50;\n  const _th = Math.acos(Math.max(0.28, Math.min(0.85, r / op)));\n  const Tx = cx + R * Math.cos(-_th), Ty = cy + R * Math.sin(-_th);\n  const Px = cx + Math.min(126, Math.round(R / Math.cos(_th))), Py = cy;\n  const fig = PT.drawCircleScene({\n    cx, cy, r: R, w: 220, h: 190,\n    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],\n    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],\n    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],\n    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (cx + Px) / 2, y: cy + 14, t: `${op}` }]\n  });\n  return {\n    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. 반지름 $\\\\overline{OT}=${r}\\\\text{ cm}$, $\\\\overline{OP}=${op}\\\\text{ cm}$일 때, $\\\\overline{PT}$의 길이가 몇 $\\\\text{cm}$인지 구하시오.`,\n    choices: [],\n    answer: String(t),\n    solution: `$\\\\angle OTP=90^\\\\circ$이므로 $\\\\overline{PT}=\\\\sqrt{${op}^{2}-${r}^{2}}=${t}\\\\text{ (cm)}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_437":"return (function() {\n  const _l_res = (function() {\n  const { r, d, ab, fig } = (function() {\n  const triples = [[3,4,5],[5,12,13],[8,15,17],[6,8,10]];\n  const [d, half, r] = pick(triples);\n  const ab = 2 * half;\n  const cx = 110, cy = 100, R = 64;\n  const ang = Math.acos(d / r);\n  const Ax = cx - R * Math.sin(ang), Ay = cy + R * Math.cos(ang);\n  const Bx = cx + R * Math.sin(ang), By = Ay;\n  const Mx = cx, My = Ay;\n  const fig = PT.drawCircleScene({\n    cx, cy, r: R, w: 220, h: 200,\n    lines: [[Ax, Ay, Bx, By], [cx, cy, Mx, My], [cx, cy, Ax, Ay]],\n    rightAngles: [{ vx: Mx, vy: My, p1x: Bx, p1y: By, p2x: cx, p2y: cy, sz: 8 }],\n    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 6 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 6 }, { x: Mx, y: My, label: 'M', dx: 0, dy: 14 }],\n    texts: [{ x: (cx + Ax) / 2 - 14, y: (cy + Ay) / 2, t: `${r}` }, { x: cx + 12, y: (cy + My) / 2, t: `${d}` }]\n  });\n  return { r, d, ab, fig };\n})();\n  return {\n    stem: `다음 그림의 원 $O$에서 $\\\\overline{OA}=${r}\\\\text{ cm}$, $\\\\overline{OM}=${d}\\\\text{ cm}$이고 $\\\\overline{OM}\\\\perp\\\\overline{AB}$일 때, 현 $AB$의 길이가 몇 $\\\\text{cm}$인지 구하시오.`,\n    choices: [],\n    answer: String(ab),\n    solution: `$\\\\overline{AM}=\\\\sqrt{${r}^{2}-${d}^{2}}=${ab / 2}\\\\text{ (cm)}$이므로 $\\\\overline{AB}=2\\\\overline{AM}=${ab}\\\\text{ (cm)}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_438":"return (function() {\n  const _l_res = (function() {\n  const r = randInt(3, 8);\n  const t = randInt(4, 12);\n  const pt = Math.round(Math.hypot(r, t) * 10) / 10;\n  const cx = 80, cy = 100, R = 50;\n  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);\n  const Px = 190, Py = 100;\n  const fig = PT.drawCircleScene({\n    cx, cy, r: R, w: 220, h: 190,\n    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],\n    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],\n    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],\n    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]\n  });\n  const ansExpr = `$${r * r + t * t}$`;\n  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);\n  return {\n    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\\\overline{OT}=${r}\\\\text{ cm}$, $\\\\overline{PT}=${t}\\\\text{ cm}$일 때, $\\\\overline{OP}^{2}$의 값을 고르시오.`,\n    choices,\n    answer,\n    solution: `$\\\\angle OTP=90^\\\\circ$이므로 피타고라스 정리에 의해 $\\\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_525":"return (function() {\n  const _l_res = (function() {\n  const r = randInt(3, 8);\n  const t = randInt(4, 12);\n  const pt = Math.round(Math.hypot(r, t) * 10) / 10;\n  const cx = 80, cy = 100, R = 50;\n  const Tx = cx + R * Math.cos(-Math.PI / 4), Ty = cy + R * Math.sin(-Math.PI / 4);\n  const Px = 190, Py = 100;\n  const fig = PT.drawCircleScene({\n    cx, cy, r: R, w: 220, h: 190,\n    lines: [[cx, cy, Tx, Ty], [Tx, Ty, Px, Py], [cx, cy, Px, Py]],\n    rightAngles: [{ vx: Tx, vy: Ty, p1x: cx, p1y: cy, p2x: Px, p2y: Py, sz: 8 }],\n    points: [{ x: Tx, y: Ty, label: 'T', dx: 4, dy: -12 }, { x: Px, y: Py, label: 'P', dx: 10, dy: 4 }],\n    texts: [{ x: (cx + Tx) / 2 - 12, y: (cy + Ty) / 2 - 8, t: `${r}` }, { x: (Tx + Px) / 2 + 12, y: (Ty + Py) / 2 - 10, t: `${t}` }]\n  });\n  const ansExpr = `$${r * r + t * t}$`;\n  const { choices, answer } = makeChoices(ansExpr, [`$${r * r + t * t + 4}$`, `$${Math.abs(t * t - r * r)}$`, `$${r + t}$`, `$${r * t}$`]);\n  return {\n    stem: `다음 그림에서 직선 $PT$는 원 $O$의 접선이고 점 $T$는 접점이다. $\\\\overline{OT}=${r}\\\\text{ cm}$, $\\\\overline{PT}=${t}\\\\text{ cm}$일 때, $\\\\overline{OP}^{2}$의 값을 고르시오.`,\n    choices,\n    answer,\n    solution: `$\\\\angle OTP=90^\\\\circ$이므로 피타고라스 정리에 의해 $\\\\overline{OP}^{2}=${r}^{2}+${t}^{2}=${r * r + t * t}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_558":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(24, 58);\n  const central = 2 * x;\n  const cx = 110, cy = 100, R = 64;\n  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;\n  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;\n  const aP = -95 * Math.PI / 180;\n  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];\n  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);\n  const fig = PT.drawCircleScene({\n    cx, cy, r: R, w: 220, h: 200,\n    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],\n    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],\n    arcs: [\n      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },\n      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }\n    ]\n  });\n  const ansExpr = `$${x}^\\\\circ$`;\n  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\\\circ$`, `$${x + 5}^\\\\circ$`, `$${x + 10}^\\\\circ$`, `$${central}^\\\\circ$`]);\n  return {\n    stem: `다음 그림의 원 $O$에서 $\\\\angle AOB=${central}^\\\\circ$일 때, $\\\\angle APB=\\\\angle x$의 크기를 고르시오.`,\n    choices,\n    answer,\n    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\\\dfrac{1}{2}$이므로 $\\\\angle x=\\\\dfrac{1}{2}\\\\times ${central}^\\\\circ=${x}^\\\\circ$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_560":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(24, 58);\n  const central = 2 * x;\n  const cx = 110, cy = 100, R = 64;\n  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;\n  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;\n  const aP = -95 * Math.PI / 180;\n  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];\n  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);\n  const fig = PT.drawCircleScene({\n    cx, cy, r: R, w: 220, h: 200,\n    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],\n    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],\n    arcs: [\n      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },\n      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }\n    ]\n  });\n  const ansExpr = `$${x}^\\\\circ$`;\n  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\\\circ$`, `$${x + 5}^\\\\circ$`, `$${x + 10}^\\\\circ$`, `$${central}^\\\\circ$`]);\n  return {\n    stem: `다음 그림의 원 $O$에서 $\\\\angle AOB=${central}^\\\\circ$일 때, $\\\\angle APB=\\\\angle x$의 크기를 고르시오.`,\n    choices,\n    answer,\n    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\\\dfrac{1}{2}$이므로 $\\\\angle x=\\\\dfrac{1}{2}\\\\times ${central}^\\\\circ=${x}^\\\\circ$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_561":"return (function() {\n  const _l_res = (function() {\n  const mode = randInt(0, 1);\n  const cx = 110, cy = 100, R = 64;\n  if (mode === 0) {\n    const x = randInt(22, 56);\n    const central = 2 * x;\n    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];\n    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);\n    const fig = PT.drawCircleScene({\n      cx, cy, r: R, w: 220, h: 200,\n      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],\n      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],\n      arcs: [\n        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },\n        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }\n      ]\n    });\n    return {\n      stem: `다음 그림의 원 $O$에서 중심각 $\\\\angle AOB=${central}^\\\\circ$일 때, 원주각 $\\\\angle x$의 크기를 구하시오. (단, 단위 $^\\\\circ$ 제외)`,\n      choices: [],\n      answer: String(x),\n      solution: `원주각은 중심각의 절반이므로 $\\\\angle x=\\\\dfrac{1}{2}\\\\times ${central}^\\\\circ=${x}^\\\\circ$이다.`,\n      figure: fig\n    };\n  } else {\n    const a = randInt(25, 58);\n    const x = 90 - a;\n    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];\n    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);\n    const fig = PT.drawCircleScene({\n      cx, cy, r: R, w: 220, h: 200,\n      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],\n      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],\n      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],\n      arcs: [\n        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },\n        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }\n      ]\n    });\n    return {\n      stem: `다음 그림에서 $\\\\overline{AB}$는 원 $O$의 지름이고 $\\\\angle PAB=${a}^\\\\circ$일 때, $\\\\angle x$의 크기를 구하시오. (단, 단위 $^\\\\circ$ 제외)`,\n      choices: [],\n      answer: String(x),\n      solution: `지름에 대한 원주각 $\\\\angle APB=90^\\\\circ$이므로 $\\\\angle x=90^\\\\circ-${a}^\\\\circ=${x}^\\\\circ$이다.`,\n      figure: fig\n    };\n  }\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_576":"return (function() {\n  const _l_res = (function() {\n  const mode = randInt(0, 1);\n  const cx = 110, cy = 100, R = 64;\n  if (mode === 0) {\n    const x = randInt(22, 56);\n    const central = 2 * x;\n    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];\n    const [Ax, Ay] = pt(145), [Bx, By] = pt(35), [Px, Py] = pt(-95);\n    const fig = PT.drawCircleScene({\n      cx, cy, r: R, w: 220, h: 200,\n      lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],\n      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],\n      arcs: [\n        { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },\n        { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }\n      ]\n    });\n    return {\n      stem: `다음 그림의 원 $O$에서 중심각 $\\\\angle AOB=${central}^\\\\circ$일 때, 원주각 $\\\\angle x$의 크기를 구하시오. (단, 단위 $^\\\\circ$ 제외)`,\n      choices: [],\n      answer: String(x),\n      solution: `원주각은 중심각의 절반이므로 $\\\\angle x=\\\\dfrac{1}{2}\\\\times ${central}^\\\\circ=${x}^\\\\circ$이다.`,\n      figure: fig\n    };\n  } else {\n    const a = randInt(25, 58);\n    const x = 90 - a;\n    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];\n    const [Ax, Ay] = pt(180), [Bx, By] = pt(0), [Px, Py] = pt(-65);\n    const fig = PT.drawCircleScene({\n      cx, cy, r: R, w: 220, h: 200,\n      lines: [[Ax, Ay, Bx, By], [Ax, Ay, Px, Py], [Bx, By, Px, Py]],\n      rightAngles: [{ vx: Px, vy: Py, p1x: Ax, p1y: Ay, p2x: Bx, p2y: By, sz: 8 }],\n      points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 4, dy: -12 }],\n      arcs: [\n        { vx: Ax, vy: Ay, p1x: Px, p1y: Py, p2x: Bx, p2y: By, r: PT.staggerRadii[0], label: `${a}°` },\n        { vx: Bx, vy: By, p1x: Ax, p1y: Ay, p2x: Px, p2y: Py, r: PT.staggerRadii[1], label: 'x' }\n      ]\n    });\n    return {\n      stem: `다음 그림에서 $\\\\overline{AB}$는 원 $O$의 지름이고 $\\\\angle PAB=${a}^\\\\circ$일 때, $\\\\angle x$의 크기를 구하시오. (단, 단위 $^\\\\circ$ 제외)`,\n      choices: [],\n      answer: String(x),\n      solution: `지름에 대한 원주각 $\\\\angle APB=90^\\\\circ$이므로 $\\\\angle x=90^\\\\circ-${a}^\\\\circ=${x}^\\\\circ$이다.`,\n      figure: fig\n    };\n  }\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_598":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(24, 58);\n  const central = 2 * x;\n  const cx = 110, cy = 100, R = 64;\n  const aA = (90 + Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;\n  const aB = (90 - Math.max(40, Math.min(156, central)) / 2) * Math.PI / 180;\n  const aP = -95 * Math.PI / 180;\n  const pt = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)];\n  const [Ax, Ay] = pt(aA), [Bx, By] = pt(aB), [Px, Py] = pt(aP);\n  const fig = PT.drawCircleScene({\n    cx, cy, r: R, w: 220, h: 200,\n    lines: [[cx, cy, Ax, Ay], [cx, cy, Bx, By], [Px, Py, Ax, Ay], [Px, Py, Bx, By]],\n    points: [{ x: Ax, y: Ay, label: 'A', dx: -12, dy: 4 }, { x: Bx, y: By, label: 'B', dx: 12, dy: 4 }, { x: Px, y: Py, label: 'P', dx: 0, dy: -12 }],\n    arcs: [\n      { vx: cx, vy: cy, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[0], label: `${central}°` },\n      { vx: Px, vy: Py, p1x: Bx, p1y: By, p2x: Ax, p2y: Ay, r: PT.staggerRadii[1], label: 'x' }\n    ]\n  });\n  const ansExpr = `$${x}^\\\\circ$`;\n  const { choices, answer } = makeChoices(ansExpr, [`$${x - 5}^\\\\circ$`, `$${x + 5}^\\\\circ$`, `$${x + 10}^\\\\circ$`, `$${central}^\\\\circ$`]);\n  return {\n    stem: `다음 그림의 원 $O$에서 $\\\\angle AOB=${central}^\\\\circ$일 때, $\\\\angle APB=\\\\angle x$의 크기를 고르시오.`,\n    choices,\n    answer,\n    solution: `한 호에 대한 원주각의 크기는 중심각의 크기의 $\\\\dfrac{1}{2}$이므로 $\\\\angle x=\\\\dfrac{1}{2}\\\\times ${central}^\\\\circ=${x}^\\\\circ$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_789":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(62, 118);\n  const x = 180 - a;\n  const cx = 110, cy = 100, R = 64;\n  const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];\n  const _halfArc = Math.max(48, Math.min(132, a));\n  const [Ax, Ay] = pt(-125), [Bx, By] = pt(45 + _halfArc), [Cx, Cy] = pt(45), [Dx, Dy] = pt(45 - _halfArc);\n  const fig = PT.drawCircleScene({\n    cx, cy, r: R, w: 220, h: 200, showCenter: false,\n    lines: [[Ax, Ay, Bx, By], [Bx, By, Cx, Cy], [Cx, Cy, Dx, Dy], [Dx, Dy, Ax, Ay]],\n    points: [\n      { x: Ax, y: Ay, label: 'A', dx: -10, dy: -10 },\n      { x: Bx, y: By, label: 'B', dx: -12, dy: 6 },\n      { x: Cx, y: Cy, label: 'C', dx: 12, dy: 6 },\n      { x: Dx, y: Dy, label: 'D', dx: 10, dy: -10 }\n    ],\n    arcs: [\n      { vx: Ax, vy: Ay, p1x: Bx, p1y: By, p2x: Dx, p2y: Dy, r: PT.staggerRadii[0], label: `${a}°` },\n      { vx: Cx, vy: Cy, p1x: Dx, p1y: Dy, p2x: Bx, p2y: By, r: PT.staggerRadii[1], label: 'x' }\n    ]\n  });\n  return {\n    stem: `다음 그림과 같이 사각형 $ABCD$가 원에 내접하고 $\\\\angle A=${a}^\\\\circ$일 때, $\\\\angle x$의 크기를 구하시오. (단, 단위 $^\\\\circ$ 제외)`,\n    choices: [],\n    answer: String(x),\n    solution: `원에 내접하는 사각형에서 마주 보는 두 내각의 크기의 합은 $180^\\\\circ$이므로 $\\\\angle x=180^\\\\circ-${a}^\\\\circ=${x}^\\\\circ$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_790":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(62, 118);\n  const x = 180 - a;\n  const cx = 110, cy = 100, R = 64;\n  const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];\n  const _halfArc = Math.max(48, Math.min(132, a));\n  const [Ax, Ay] = pt(-125), [Bx, By] = pt(45 + _halfArc), [Cx, Cy] = pt(45), [Dx, Dy] = pt(45 - _halfArc);\n  const fig = PT.drawCircleScene({\n    cx, cy, r: R, w: 220, h: 200, showCenter: false,\n    lines: [[Ax, Ay, Bx, By], [Bx, By, Cx, Cy], [Cx, Cy, Dx, Dy], [Dx, Dy, Ax, Ay]],\n    points: [\n      { x: Ax, y: Ay, label: 'A', dx: -10, dy: -10 },\n      { x: Bx, y: By, label: 'B', dx: -12, dy: 6 },\n      { x: Cx, y: Cy, label: 'C', dx: 12, dy: 6 },\n      { x: Dx, y: Dy, label: 'D', dx: 10, dy: -10 }\n    ],\n    arcs: [\n      { vx: Ax, vy: Ay, p1x: Bx, p1y: By, p2x: Dx, p2y: Dy, r: PT.staggerRadii[0], label: `${a}°` },\n      { vx: Cx, vy: Cy, p1x: Dx, p1y: Dy, p2x: Bx, p2y: By, r: PT.staggerRadii[1], label: 'x' }\n    ]\n  });\n  return {\n    stem: `다음 그림과 같이 사각형 $ABCD$가 원에 내접하고 $\\\\angle A=${a}^\\\\circ$일 때, $\\\\angle x$의 크기를 구하시오. (단, 단위 $^\\\\circ$ 제외)`,\n    choices: [],\n    answer: String(x),\n    solution: `원에 내접하는 사각형에서 마주 보는 두 내각의 크기의 합은 $180^\\\\circ$이므로 $\\\\angle x=180^\\\\circ-${a}^\\\\circ=${x}^\\\\circ$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_800":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(62, 118);\n  const x = 180 - a;\n  const cx = 110, cy = 100, R = 64;\n  const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];\n  const _halfArc = Math.max(48, Math.min(132, a));\n  const [Ax, Ay] = pt(-125), [Bx, By] = pt(45 + _halfArc), [Cx, Cy] = pt(45), [Dx, Dy] = pt(45 - _halfArc);\n  const fig = PT.drawCircleScene({\n    cx, cy, r: R, w: 220, h: 200, showCenter: false,\n    lines: [[Ax, Ay, Bx, By], [Bx, By, Cx, Cy], [Cx, Cy, Dx, Dy], [Dx, Dy, Ax, Ay]],\n    points: [\n      { x: Ax, y: Ay, label: 'A', dx: -10, dy: -10 },\n      { x: Bx, y: By, label: 'B', dx: -12, dy: 6 },\n      { x: Cx, y: Cy, label: 'C', dx: 12, dy: 6 },\n      { x: Dx, y: Dy, label: 'D', dx: 10, dy: -10 }\n    ],\n    arcs: [\n      { vx: Ax, vy: Ay, p1x: Bx, p1y: By, p2x: Dx, p2y: Dy, r: PT.staggerRadii[0], label: `${a}°` },\n      { vx: Cx, vy: Cy, p1x: Dx, p1y: Dy, p2x: Bx, p2y: By, r: PT.staggerRadii[1], label: 'x' }\n    ]\n  });\n  return {\n    stem: `다음 그림과 같이 사각형 $ABCD$가 원에 내접하고 $\\\\angle A=${a}^\\\\circ$일 때, $\\\\angle x$의 크기를 구하시오. (단, 단위 $^\\\\circ$ 제외)`,\n    choices: [],\n    answer: String(x),\n    solution: `원에 내접하는 사각형에서 마주 보는 두 내각의 크기의 합은 $180^\\\\circ$이므로 $\\\\angle x=180^\\\\circ-${a}^\\\\circ=${x}^\\\\circ$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();"};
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
  const __SH = {"fc3_417":577502324,"fc3_418":268997193,"fc3_419":1996865580,"fc3_422":3937073544,"fc3_427":2337242813,"fc3_430":2320317742,"fc3_437":3963998066,"fc3_438":2373588286,"fc3_525":2682461862,"fc3_558":2266437506,"fc3_560":4110337570,"fc3_561":727922151,"fc3_576":351619349,"fc3_598":371781720,"fc3_789":882431000,"fc3_790":3004977847,"fc3_800":2640677182};
  REGISTER({unit:"m3_circle2", types:__ids.map(id=>({id})), make(id,seed){ const key=String(id); if(!__fns[key]) throw Error('unknown class type '+key); const __callSeed=((Math.imul(seed>>>0,0x9e3779b1)^(__SH[key]>>>0))>>>0); __M.random=__rng(__callSeed); if(__H&&typeof __H.setSeed==='function')__H.setSeed(__callSeed); const raw=__fns[key](__PT,__H,__G,seed); if(!raw) throw Error('empty class output '+key); const make=()=>{const c0=raw.c??raw.choices??null,c=Array.isArray(c0)&&c0.length?c0.map(String):null;let a=raw.a??raw.answer;if(c){const s=String(a??'').trim(),ix='①②③④⑤'.indexOf(s);if(ix>=0)a=ix+1;else if(Number.isInteger(Number(a))&&Number(a)>=1&&Number(a)<=c.length)a=Number(a);else{const j=c.findIndex(x=>x.trim()===s);a=j>=0?j+1:a;}}else a=String(a??'');const f=raw.figure??raw.figure_svg??raw.svg??null;return {question:String(raw.q??raw.stem??raw.question??''),choices:c,answer:a,solution:String(raw.e??raw.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(f):f)};}; const g=__H&&typeof __H.guard==='function'?__H.guard({make:()=>make()}):null; return g?g.make(key,seed):make(); }});
}) (REGISTER);

// ==BLOCK C3-끝==
