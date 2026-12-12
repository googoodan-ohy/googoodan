;(function(R0,H){const keep=new Set(["f1_92_01_01_m3_f3a_u4_1_1_001", "f1_92_01_01_m3_f3a_u4_1_1_002", "f1_92_01_01_m3_f3a_u4_1_1_003", "f1_92_01_01_m3_f3a_u4_1_2_002", "f1_92_01_02_m3_f3a_u4_1_1_007", "f1_92_01_02_m3_f3b_u4_1_1_004", "f1_92_01_03_m3_f3a_u4_1_1_011", "f1_92_01_03_m3_f3a_u4_1_1_012", "f1_92_01_03_m3_f3a_u4_1_1_016", "f1_92_01_03_m3_f3a_u4_1_1_020"]);const R=g=>{g.types=g.types.filter(t=>keep.has(t.id));if(g.types.length)R0(g)};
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
"f1_92_01_01_m3_f3a_u4_1_1_001":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_1_002":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_1_003":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_1_004":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_1_005":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_1_006":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_1_008":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_1_009":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_1_013":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_2_001":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_2_002":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_2_003":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_2_004":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_2_005":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_2_006":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_2_007":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_2_009":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_2_010":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_3_001":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_3_002":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_3_003":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_3_004":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_3_005":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_3_006":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_3_007":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3a_u4_1_3_009":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3b_u4_1_1_001":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3b_u4_1_1_002":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3b_u4_1_1_003":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3b_u4_1_1_006":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3b_u4_1_1_008":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3b_u4_1_1_011":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3b_u4_1_2_001":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3b_u4_1_2_002":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3b_u4_1_2_003":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3b_u4_1_2_005":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3b_u4_1_2_006":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3b_u4_1_2_007":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3b_u4_1_2_009":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3b_u4_1_2_016":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3b_u4_1_3_002":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3b_u4_1_3_004":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3b_u4_1_3_005":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3b_u4_1_3_007":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_1_001":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_1_003":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_1_006":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_1_007":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_1_009":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_1_011":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_1_012":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_1_013":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_1_015":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_2_001":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_2_002":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_2_004":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_2_006":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_2_007":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_2_011":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_2_012":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_2_013":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_2_014":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_3_001":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_3_003":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_3_004":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_3_006":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_3_007":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_3_008":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_3_009":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_3_011":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_3_012":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3c_u5_1_3_013":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3d_u4_1_1_002":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3d_u4_1_1_004":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3d_u4_1_1_005":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3d_u4_1_1_006":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3d_u4_1_1_010":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3d_u4_1_1_011":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3d_u4_1_2_002":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3d_u4_1_2_004":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3d_u4_1_2_005":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3d_u4_1_2_006":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3d_u4_1_2_008":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3d_u4_1_2_009":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3d_u4_1_2_010":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3d_u4_1_2_011":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3d_u4_1_2_013":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3d_u4_1_3_001":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3d_u4_1_3_003":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3d_u4_1_3_005":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3d_u4_1_3_006":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3d_u4_1_3_008":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3d_u4_1_3_009":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3d_u4_1_3_012":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3d_u4_1_3_018":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_1_001":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_1_002":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_1_004":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_1_005":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_1_007":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_1_008":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_2_001":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_2_002":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_2_005":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_2_007":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_2_008":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_2_009":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_2_010":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_2_011":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_2_012":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_2_013":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_3_001":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_3_002":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_3_004":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_3_005":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_3_007":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_3_008":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_3_010":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_3_011":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_3_012":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3e_u4_1_3_013":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3f_u4_1_1_001":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3f_u4_1_1_002":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3f_u4_1_1_005":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3f_u4_1_1_009":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3f_u4_1_2_001":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3f_u4_1_2_005":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3f_u4_1_2_008":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3f_u4_1_3_002":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3f_u4_1_3_004":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3f_u4_1_3_005":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3f_u4_1_3_009":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3g_u5_1_1_001":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3g_u5_1_1_002":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3g_u5_1_1_003":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3g_u5_1_1_007":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3g_u5_1_1_009":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3g_u5_1_2_003":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3g_u5_1_2_004":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3g_u5_1_2_006":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3g_u5_1_2_007":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3g_u5_1_2_010":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3g_u5_1_2_011":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3g_u5_1_3_002":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3g_u5_1_3_003":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3g_u5_1_3_004":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3g_u5_1_3_007":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_1_001":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_1_002":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_1_003":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_1_004":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_1_006":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_1_007":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_1_008":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_1_010":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_1_012":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });
  const ask = pick(['sum', 'diff']);
  const ans = ask === 'sum' ? a + b + c : c;
  return {
    stem: ask === 'sum'
      ? `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`
      : `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}$, $\\overline{BC}=${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `피타고라스 정리로 $\\overline{AB}=\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_1_016":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_2_001":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_2_002":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_2_003":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_2_004":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_2_006":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_2_007":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_2_008":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_2_012":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_3_001":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_3_002":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_3_004":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_3_005":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_3_008":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_3_009":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3h_u4_1_3_011":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3i_u5_1_1_001":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3i_u5_1_1_003":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3i_u5_1_1_006":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3i_u5_1_1_008":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3i_u5_1_2_002":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3i_u5_1_2_007":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3i_u5_1_2_010":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3i_u5_1_3_001":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3i_u5_1_3_005":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3i_u5_1_3_006":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3i_u5_1_3_008":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3i_u5_1_3_014":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3j_u4_1_1_001":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3j_u4_1_1_002":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3j_u4_1_1_003":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3j_u4_1_2_003":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const k = randInt(1, 3);
  const [a0, b0, c0] = pick(triples);
  const a = a0 * k, b = b0 * k, c = c0 * k;
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $\\overline{AC}=${b}\\text{ cm}$, $\\overline{AB}=${c}\\text{ cm}$일 때, $\\overline{BC}$의 길이가 몇 $\\text{cm}$인지 구하시오.`,
    choices: [],
    answer: String(a),
    solution: `피타고라스 정리에 의해 $\\overline{BC}=\\sqrt{${c}^{2}-${b}^{2}}=\\sqrt{${c*c - b*b}}=${a}\\text{ (cm)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3j_u4_1_2_005":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3j_u4_1_2_006":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3j_u4_1_2_010":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
  const [a, b, c] = pick(triples);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);
  let label = '', val = '';
  if (target === 'sinA') { label = '\\sin A'; val = frac(a, c); }
  else if (target === 'cosA') { label = '\\cos A'; val = frac(b, c); }
  else if (target === 'tanA') { label = '\\tan A'; val = frac(a, b); }
  else if (target === 'sinB') { label = '\\sin B'; val = frac(b, c); }
  else { label = '\\cos B'; val = frac(a, c); }
  const ansExpr = `$${val}$`;
  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];
  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${label}$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3j_u4_1_3_002":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3j_u4_1_3_003":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_01_m3_f3j_u4_1_3_009":function() {
  const _l_res = (function() {
  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];
  const [a, b, c] = pick(triples);
  const fnName = pick(['\\sin', '\\cos', '\\tan']);
  const deg = Math.atan2(a, b) * 180 / Math.PI;
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });
  let valStr = '';
  if (fnName === '\\sin') valStr = frac(a, c);
  else if (fnName === '\\cos') valStr = frac(b, c);
  else valStr = frac(a, b);
  const ansExpr = `$${valStr}$`;
  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];
  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));
  return {
    stem: `다음 그림의 직각삼각형 $ABC$($\\angle C=90^\\circ$)에서 $${fnName} A$의 값을 고르시오.`,
    choices,
    answer,
    solution: `직각삼각형 $ABC$에서 $\\overline{AB}=${c}$, $\\overline{BC}=${a}$, $\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_92_01_01_m3_f3a_u4_1_1_001": 2, "f1_92_01_01_m3_f3a_u4_1_1_002": 3, "f1_92_01_01_m3_f3a_u4_1_1_003": 3, "f1_92_01_01_m3_f3a_u4_1_1_004": 3, "f1_92_01_01_m3_f3a_u4_1_1_005": 4, "f1_92_01_01_m3_f3a_u4_1_1_006": 2, "f1_92_01_01_m3_f3a_u4_1_1_008": 2, "f1_92_01_01_m3_f3a_u4_1_1_009": 2, "f1_92_01_01_m3_f3a_u4_1_1_013": 4, "f1_92_01_01_m3_f3a_u4_1_2_001": 3, "f1_92_01_01_m3_f3a_u4_1_2_002": 3, "f1_92_01_01_m3_f3a_u4_1_2_003": 3, "f1_92_01_01_m3_f3a_u4_1_2_004": 4, "f1_92_01_01_m3_f3a_u4_1_2_005": 3, "f1_92_01_01_m3_f3a_u4_1_2_006": 4, "f1_92_01_01_m3_f3a_u4_1_2_007": 3, "f1_92_01_01_m3_f3a_u4_1_2_009": 3, "f1_92_01_01_m3_f3a_u4_1_2_010": 4, "f1_92_01_01_m3_f3a_u4_1_3_001": 3, "f1_92_01_01_m3_f3a_u4_1_3_002": 3, "f1_92_01_01_m3_f3a_u4_1_3_003": 4, "f1_92_01_01_m3_f3a_u4_1_3_004": 3, "f1_92_01_01_m3_f3a_u4_1_3_005": 4, "f1_92_01_01_m3_f3a_u4_1_3_006": 4, "f1_92_01_01_m3_f3a_u4_1_3_007": 3, "f1_92_01_01_m3_f3a_u4_1_3_009": 3, "f1_92_01_01_m3_f3b_u4_1_1_001": 3, "f1_92_01_01_m3_f3b_u4_1_1_002": 3, "f1_92_01_01_m3_f3b_u4_1_1_003": 3, "f1_92_01_01_m3_f3b_u4_1_1_006": 3, "f1_92_01_01_m3_f3b_u4_1_1_008": 4, "f1_92_01_01_m3_f3b_u4_1_1_011": 3, "f1_92_01_01_m3_f3b_u4_1_2_001": 3, "f1_92_01_01_m3_f3b_u4_1_2_002": 4, "f1_92_01_01_m3_f3b_u4_1_2_003": 3, "f1_92_01_01_m3_f3b_u4_1_2_005": 4, "f1_92_01_01_m3_f3b_u4_1_2_006": 4, "f1_92_01_01_m3_f3b_u4_1_2_007": 4, "f1_92_01_01_m3_f3b_u4_1_2_009": 4, "f1_92_01_01_m3_f3b_u4_1_2_016": 4, "f1_92_01_01_m3_f3b_u4_1_3_002": 4, "f1_92_01_01_m3_f3b_u4_1_3_004": 4, "f1_92_01_01_m3_f3b_u4_1_3_005": 4, "f1_92_01_01_m3_f3b_u4_1_3_007": 3, "f1_92_01_01_m3_f3c_u5_1_1_001": 3, "f1_92_01_01_m3_f3c_u5_1_1_003": 4, "f1_92_01_01_m3_f3c_u5_1_1_006": 3, "f1_92_01_01_m3_f3c_u5_1_1_007": 3, "f1_92_01_01_m3_f3c_u5_1_1_009": 4, "f1_92_01_01_m3_f3c_u5_1_1_011": 2, "f1_92_01_01_m3_f3c_u5_1_1_012": 3, "f1_92_01_01_m3_f3c_u5_1_1_013": 3, "f1_92_01_01_m3_f3c_u5_1_1_015": 2, "f1_92_01_01_m3_f3c_u5_1_2_001": 3, "f1_92_01_01_m3_f3c_u5_1_2_002": 3, "f1_92_01_01_m3_f3c_u5_1_2_004": 4, "f1_92_01_01_m3_f3c_u5_1_2_006": 3, "f1_92_01_01_m3_f3c_u5_1_2_007": 3, "f1_92_01_01_m3_f3c_u5_1_2_011": 2, "f1_92_01_01_m3_f3c_u5_1_2_012": 3, "f1_92_01_01_m3_f3c_u5_1_2_013": 4, "f1_92_01_01_m3_f3c_u5_1_2_014": 3, "f1_92_01_01_m3_f3c_u5_1_3_001": 3, "f1_92_01_01_m3_f3c_u5_1_3_003": 4, "f1_92_01_01_m3_f3c_u5_1_3_004": 4, "f1_92_01_01_m3_f3c_u5_1_3_006": 4, "f1_92_01_01_m3_f3c_u5_1_3_007": 2, "f1_92_01_01_m3_f3c_u5_1_3_008": 3, "f1_92_01_01_m3_f3c_u5_1_3_009": 4, "f1_92_01_01_m3_f3c_u5_1_3_011": 3, "f1_92_01_01_m3_f3c_u5_1_3_012": 3, "f1_92_01_01_m3_f3c_u5_1_3_013": 4, "f1_92_01_01_m3_f3d_u4_1_1_002": 2, "f1_92_01_01_m3_f3d_u4_1_1_004": 3, "f1_92_01_01_m3_f3d_u4_1_1_005": 2, "f1_92_01_01_m3_f3d_u4_1_1_006": 3, "f1_92_01_01_m3_f3d_u4_1_1_010": 3, "f1_92_01_01_m3_f3d_u4_1_1_011": 2, "f1_92_01_01_m3_f3d_u4_1_2_002": 3, "f1_92_01_01_m3_f3d_u4_1_2_004": 4, "f1_92_01_01_m3_f3d_u4_1_2_005": 3, "f1_92_01_01_m3_f3d_u4_1_2_006": 3, "f1_92_01_01_m3_f3d_u4_1_2_008": 2, "f1_92_01_01_m3_f3d_u4_1_2_009": 3, "f1_92_01_01_m3_f3d_u4_1_2_010": 4, "f1_92_01_01_m3_f3d_u4_1_2_011": 3, "f1_92_01_01_m3_f3d_u4_1_2_013": 3, "f1_92_01_01_m3_f3d_u4_1_3_001": 2, "f1_92_01_01_m3_f3d_u4_1_3_003": 4, "f1_92_01_01_m3_f3d_u4_1_3_005": 3, "f1_92_01_01_m3_f3d_u4_1_3_006": 3, "f1_92_01_01_m3_f3d_u4_1_3_008": 2, "f1_92_01_01_m3_f3d_u4_1_3_009": 3, "f1_92_01_01_m3_f3d_u4_1_3_012": 2, "f1_92_01_01_m3_f3d_u4_1_3_018": 3, "f1_92_01_01_m3_f3e_u4_1_1_001": 2, "f1_92_01_01_m3_f3e_u4_1_1_002": 2, "f1_92_01_01_m3_f3e_u4_1_1_004": 4, "f1_92_01_01_m3_f3e_u4_1_1_005": 3, "f1_92_01_01_m3_f3e_u4_1_1_007": 3, "f1_92_01_01_m3_f3e_u4_1_1_008": 3, "f1_92_01_01_m3_f3e_u4_1_2_001": 2, "f1_92_01_01_m3_f3e_u4_1_2_002": 2, "f1_92_01_01_m3_f3e_u4_1_2_005": 4, "f1_92_01_01_m3_f3e_u4_1_2_007": 4, "f1_92_01_01_m3_f3e_u4_1_2_008": 4, "f1_92_01_01_m3_f3e_u4_1_2_009": 4, "f1_92_01_01_m3_f3e_u4_1_2_010": 3, "f1_92_01_01_m3_f3e_u4_1_2_011": 3, "f1_92_01_01_m3_f3e_u4_1_2_012": 4, "f1_92_01_01_m3_f3e_u4_1_2_013": 4, "f1_92_01_01_m3_f3e_u4_1_3_001": 3, "f1_92_01_01_m3_f3e_u4_1_3_002": 3, "f1_92_01_01_m3_f3e_u4_1_3_004": 4, "f1_92_01_01_m3_f3e_u4_1_3_005": 4, "f1_92_01_01_m3_f3e_u4_1_3_007": 4, "f1_92_01_01_m3_f3e_u4_1_3_008": 3, "f1_92_01_01_m3_f3e_u4_1_3_010": 4, "f1_92_01_01_m3_f3e_u4_1_3_011": 4, "f1_92_01_01_m3_f3e_u4_1_3_012": 4, "f1_92_01_01_m3_f3e_u4_1_3_013": 4, "f1_92_01_01_m3_f3f_u4_1_1_001": 3, "f1_92_01_01_m3_f3f_u4_1_1_002": 3, "f1_92_01_01_m3_f3f_u4_1_1_005": 4, "f1_92_01_01_m3_f3f_u4_1_1_009": 4, "f1_92_01_01_m3_f3f_u4_1_2_001": 3, "f1_92_01_01_m3_f3f_u4_1_2_005": 4, "f1_92_01_01_m3_f3f_u4_1_2_008": 2, "f1_92_01_01_m3_f3f_u4_1_3_002": 4, "f1_92_01_01_m3_f3f_u4_1_3_004": 3, "f1_92_01_01_m3_f3f_u4_1_3_005": 4, "f1_92_01_01_m3_f3f_u4_1_3_009": 4, "f1_92_01_01_m3_f3g_u5_1_1_001": 2, "f1_92_01_01_m3_f3g_u5_1_1_002": 3, "f1_92_01_01_m3_f3g_u5_1_1_003": 4, "f1_92_01_01_m3_f3g_u5_1_1_007": 4, "f1_92_01_01_m3_f3g_u5_1_1_009": 3, "f1_92_01_01_m3_f3g_u5_1_2_003": 3, "f1_92_01_01_m3_f3g_u5_1_2_004": 4, "f1_92_01_01_m3_f3g_u5_1_2_006": 4, "f1_92_01_01_m3_f3g_u5_1_2_007": 4, "f1_92_01_01_m3_f3g_u5_1_2_010": 3, "f1_92_01_01_m3_f3g_u5_1_2_011": 4, "f1_92_01_01_m3_f3g_u5_1_3_002": 4, "f1_92_01_01_m3_f3g_u5_1_3_003": 3, "f1_92_01_01_m3_f3g_u5_1_3_004": 4, "f1_92_01_01_m3_f3g_u5_1_3_007": 4, "f1_92_01_01_m3_f3h_u4_1_1_001": 2, "f1_92_01_01_m3_f3h_u4_1_1_002": 3, "f1_92_01_01_m3_f3h_u4_1_1_003": 3, "f1_92_01_01_m3_f3h_u4_1_1_004": 4, "f1_92_01_01_m3_f3h_u4_1_1_006": 4, "f1_92_01_01_m3_f3h_u4_1_1_007": 3, "f1_92_01_01_m3_f3h_u4_1_1_008": 4, "f1_92_01_01_m3_f3h_u4_1_1_010": 4, "f1_92_01_01_m3_f3h_u4_1_1_012": 2, "f1_92_01_01_m3_f3h_u4_1_1_016": 4, "f1_92_01_01_m3_f3h_u4_1_2_001": 3, "f1_92_01_01_m3_f3h_u4_1_2_002": 4, "f1_92_01_01_m3_f3h_u4_1_2_003": 4, "f1_92_01_01_m3_f3h_u4_1_2_004": 3, "f1_92_01_01_m3_f3h_u4_1_2_006": 4, "f1_92_01_01_m3_f3h_u4_1_2_007": 4, "f1_92_01_01_m3_f3h_u4_1_2_008": 3, "f1_92_01_01_m3_f3h_u4_1_2_012": 2, "f1_92_01_01_m3_f3h_u4_1_3_001": 3, "f1_92_01_01_m3_f3h_u4_1_3_002": 4, "f1_92_01_01_m3_f3h_u4_1_3_004": 4, "f1_92_01_01_m3_f3h_u4_1_3_005": 4, "f1_92_01_01_m3_f3h_u4_1_3_008": 4, "f1_92_01_01_m3_f3h_u4_1_3_009": 4, "f1_92_01_01_m3_f3h_u4_1_3_011": 3, "f1_92_01_01_m3_f3i_u5_1_1_001": 2, "f1_92_01_01_m3_f3i_u5_1_1_003": 3, "f1_92_01_01_m3_f3i_u5_1_1_006": 4, "f1_92_01_01_m3_f3i_u5_1_1_008": 3, "f1_92_01_01_m3_f3i_u5_1_2_002": 3, "f1_92_01_01_m3_f3i_u5_1_2_007": 3, "f1_92_01_01_m3_f3i_u5_1_2_010": 2, "f1_92_01_01_m3_f3i_u5_1_3_001": 3, "f1_92_01_01_m3_f3i_u5_1_3_005": 4, "f1_92_01_01_m3_f3i_u5_1_3_006": 4, "f1_92_01_01_m3_f3i_u5_1_3_008": 3, "f1_92_01_01_m3_f3i_u5_1_3_014": 4, "f1_92_01_01_m3_f3j_u4_1_1_001": 2, "f1_92_01_01_m3_f3j_u4_1_1_002": 3, "f1_92_01_01_m3_f3j_u4_1_1_003": 3, "f1_92_01_01_m3_f3j_u4_1_2_003": 4, "f1_92_01_01_m3_f3j_u4_1_2_005": 4, "f1_92_01_01_m3_f3j_u4_1_2_006": 4, "f1_92_01_01_m3_f3j_u4_1_2_010": 4, "f1_92_01_01_m3_f3j_u4_1_3_002": 3, "f1_92_01_01_m3_f3j_u4_1_3_003": 4, "f1_92_01_01_m3_f3j_u4_1_3_009": 4};
const __F1_NAMES={"f1_92_01_01_m3_f3a_u4_1_1_001": "추가 변형 f1_92_01_01_m3_f3a_u4_1_1_001", "f1_92_01_01_m3_f3a_u4_1_1_002": "추가 변형 f1_92_01_01_m3_f3a_u4_1_1_002", "f1_92_01_01_m3_f3a_u4_1_1_003": "추가 변형 f1_92_01_01_m3_f3a_u4_1_1_003", "f1_92_01_01_m3_f3a_u4_1_1_004": "추가 변형 f1_92_01_01_m3_f3a_u4_1_1_004", "f1_92_01_01_m3_f3a_u4_1_1_005": "추가 변형 f1_92_01_01_m3_f3a_u4_1_1_005", "f1_92_01_01_m3_f3a_u4_1_1_006": "추가 변형 f1_92_01_01_m3_f3a_u4_1_1_006", "f1_92_01_01_m3_f3a_u4_1_1_008": "추가 변형 f1_92_01_01_m3_f3a_u4_1_1_008", "f1_92_01_01_m3_f3a_u4_1_1_009": "추가 변형 f1_92_01_01_m3_f3a_u4_1_1_009", "f1_92_01_01_m3_f3a_u4_1_1_013": "추가 변형 f1_92_01_01_m3_f3a_u4_1_1_013", "f1_92_01_01_m3_f3a_u4_1_2_001": "추가 변형 f1_92_01_01_m3_f3a_u4_1_2_001", "f1_92_01_01_m3_f3a_u4_1_2_002": "추가 변형 f1_92_01_01_m3_f3a_u4_1_2_002", "f1_92_01_01_m3_f3a_u4_1_2_003": "추가 변형 f1_92_01_01_m3_f3a_u4_1_2_003", "f1_92_01_01_m3_f3a_u4_1_2_004": "추가 변형 f1_92_01_01_m3_f3a_u4_1_2_004", "f1_92_01_01_m3_f3a_u4_1_2_005": "추가 변형 f1_92_01_01_m3_f3a_u4_1_2_005", "f1_92_01_01_m3_f3a_u4_1_2_006": "추가 변형 f1_92_01_01_m3_f3a_u4_1_2_006", "f1_92_01_01_m3_f3a_u4_1_2_007": "추가 변형 f1_92_01_01_m3_f3a_u4_1_2_007", "f1_92_01_01_m3_f3a_u4_1_2_009": "추가 변형 f1_92_01_01_m3_f3a_u4_1_2_009", "f1_92_01_01_m3_f3a_u4_1_2_010": "추가 변형 f1_92_01_01_m3_f3a_u4_1_2_010", "f1_92_01_01_m3_f3a_u4_1_3_001": "추가 변형 f1_92_01_01_m3_f3a_u4_1_3_001", "f1_92_01_01_m3_f3a_u4_1_3_002": "추가 변형 f1_92_01_01_m3_f3a_u4_1_3_002", "f1_92_01_01_m3_f3a_u4_1_3_003": "추가 변형 f1_92_01_01_m3_f3a_u4_1_3_003", "f1_92_01_01_m3_f3a_u4_1_3_004": "추가 변형 f1_92_01_01_m3_f3a_u4_1_3_004", "f1_92_01_01_m3_f3a_u4_1_3_005": "추가 변형 f1_92_01_01_m3_f3a_u4_1_3_005", "f1_92_01_01_m3_f3a_u4_1_3_006": "추가 변형 f1_92_01_01_m3_f3a_u4_1_3_006", "f1_92_01_01_m3_f3a_u4_1_3_007": "추가 변형 f1_92_01_01_m3_f3a_u4_1_3_007", "f1_92_01_01_m3_f3a_u4_1_3_009": "추가 변형 f1_92_01_01_m3_f3a_u4_1_3_009", "f1_92_01_01_m3_f3b_u4_1_1_001": "추가 변형 f1_92_01_01_m3_f3b_u4_1_1_001", "f1_92_01_01_m3_f3b_u4_1_1_002": "추가 변형 f1_92_01_01_m3_f3b_u4_1_1_002", "f1_92_01_01_m3_f3b_u4_1_1_003": "추가 변형 f1_92_01_01_m3_f3b_u4_1_1_003", "f1_92_01_01_m3_f3b_u4_1_1_006": "추가 변형 f1_92_01_01_m3_f3b_u4_1_1_006", "f1_92_01_01_m3_f3b_u4_1_1_008": "추가 변형 f1_92_01_01_m3_f3b_u4_1_1_008", "f1_92_01_01_m3_f3b_u4_1_1_011": "추가 변형 f1_92_01_01_m3_f3b_u4_1_1_011", "f1_92_01_01_m3_f3b_u4_1_2_001": "추가 변형 f1_92_01_01_m3_f3b_u4_1_2_001", "f1_92_01_01_m3_f3b_u4_1_2_002": "추가 변형 f1_92_01_01_m3_f3b_u4_1_2_002", "f1_92_01_01_m3_f3b_u4_1_2_003": "추가 변형 f1_92_01_01_m3_f3b_u4_1_2_003", "f1_92_01_01_m3_f3b_u4_1_2_005": "추가 변형 f1_92_01_01_m3_f3b_u4_1_2_005", "f1_92_01_01_m3_f3b_u4_1_2_006": "추가 변형 f1_92_01_01_m3_f3b_u4_1_2_006", "f1_92_01_01_m3_f3b_u4_1_2_007": "추가 변형 f1_92_01_01_m3_f3b_u4_1_2_007", "f1_92_01_01_m3_f3b_u4_1_2_009": "추가 변형 f1_92_01_01_m3_f3b_u4_1_2_009", "f1_92_01_01_m3_f3b_u4_1_2_016": "추가 변형 f1_92_01_01_m3_f3b_u4_1_2_016", "f1_92_01_01_m3_f3b_u4_1_3_002": "추가 변형 f1_92_01_01_m3_f3b_u4_1_3_002", "f1_92_01_01_m3_f3b_u4_1_3_004": "추가 변형 f1_92_01_01_m3_f3b_u4_1_3_004", "f1_92_01_01_m3_f3b_u4_1_3_005": "추가 변형 f1_92_01_01_m3_f3b_u4_1_3_005", "f1_92_01_01_m3_f3b_u4_1_3_007": "추가 변형 f1_92_01_01_m3_f3b_u4_1_3_007", "f1_92_01_01_m3_f3c_u5_1_1_001": "추가 변형 f1_92_01_01_m3_f3c_u5_1_1_001", "f1_92_01_01_m3_f3c_u5_1_1_003": "추가 변형 f1_92_01_01_m3_f3c_u5_1_1_003", "f1_92_01_01_m3_f3c_u5_1_1_006": "추가 변형 f1_92_01_01_m3_f3c_u5_1_1_006", "f1_92_01_01_m3_f3c_u5_1_1_007": "추가 변형 f1_92_01_01_m3_f3c_u5_1_1_007", "f1_92_01_01_m3_f3c_u5_1_1_009": "추가 변형 f1_92_01_01_m3_f3c_u5_1_1_009", "f1_92_01_01_m3_f3c_u5_1_1_011": "추가 변형 f1_92_01_01_m3_f3c_u5_1_1_011", "f1_92_01_01_m3_f3c_u5_1_1_012": "추가 변형 f1_92_01_01_m3_f3c_u5_1_1_012", "f1_92_01_01_m3_f3c_u5_1_1_013": "추가 변형 f1_92_01_01_m3_f3c_u5_1_1_013", "f1_92_01_01_m3_f3c_u5_1_1_015": "추가 변형 f1_92_01_01_m3_f3c_u5_1_1_015", "f1_92_01_01_m3_f3c_u5_1_2_001": "추가 변형 f1_92_01_01_m3_f3c_u5_1_2_001", "f1_92_01_01_m3_f3c_u5_1_2_002": "추가 변형 f1_92_01_01_m3_f3c_u5_1_2_002", "f1_92_01_01_m3_f3c_u5_1_2_004": "추가 변형 f1_92_01_01_m3_f3c_u5_1_2_004", "f1_92_01_01_m3_f3c_u5_1_2_006": "추가 변형 f1_92_01_01_m3_f3c_u5_1_2_006", "f1_92_01_01_m3_f3c_u5_1_2_007": "추가 변형 f1_92_01_01_m3_f3c_u5_1_2_007", "f1_92_01_01_m3_f3c_u5_1_2_011": "추가 변형 f1_92_01_01_m3_f3c_u5_1_2_011", "f1_92_01_01_m3_f3c_u5_1_2_012": "추가 변형 f1_92_01_01_m3_f3c_u5_1_2_012", "f1_92_01_01_m3_f3c_u5_1_2_013": "추가 변형 f1_92_01_01_m3_f3c_u5_1_2_013", "f1_92_01_01_m3_f3c_u5_1_2_014": "추가 변형 f1_92_01_01_m3_f3c_u5_1_2_014", "f1_92_01_01_m3_f3c_u5_1_3_001": "추가 변형 f1_92_01_01_m3_f3c_u5_1_3_001", "f1_92_01_01_m3_f3c_u5_1_3_003": "추가 변형 f1_92_01_01_m3_f3c_u5_1_3_003", "f1_92_01_01_m3_f3c_u5_1_3_004": "추가 변형 f1_92_01_01_m3_f3c_u5_1_3_004", "f1_92_01_01_m3_f3c_u5_1_3_006": "추가 변형 f1_92_01_01_m3_f3c_u5_1_3_006", "f1_92_01_01_m3_f3c_u5_1_3_007": "추가 변형 f1_92_01_01_m3_f3c_u5_1_3_007", "f1_92_01_01_m3_f3c_u5_1_3_008": "추가 변형 f1_92_01_01_m3_f3c_u5_1_3_008", "f1_92_01_01_m3_f3c_u5_1_3_009": "추가 변형 f1_92_01_01_m3_f3c_u5_1_3_009", "f1_92_01_01_m3_f3c_u5_1_3_011": "추가 변형 f1_92_01_01_m3_f3c_u5_1_3_011", "f1_92_01_01_m3_f3c_u5_1_3_012": "추가 변형 f1_92_01_01_m3_f3c_u5_1_3_012", "f1_92_01_01_m3_f3c_u5_1_3_013": "추가 변형 f1_92_01_01_m3_f3c_u5_1_3_013", "f1_92_01_01_m3_f3d_u4_1_1_002": "추가 변형 f1_92_01_01_m3_f3d_u4_1_1_002", "f1_92_01_01_m3_f3d_u4_1_1_004": "추가 변형 f1_92_01_01_m3_f3d_u4_1_1_004", "f1_92_01_01_m3_f3d_u4_1_1_005": "추가 변형 f1_92_01_01_m3_f3d_u4_1_1_005", "f1_92_01_01_m3_f3d_u4_1_1_006": "추가 변형 f1_92_01_01_m3_f3d_u4_1_1_006", "f1_92_01_01_m3_f3d_u4_1_1_010": "추가 변형 f1_92_01_01_m3_f3d_u4_1_1_010", "f1_92_01_01_m3_f3d_u4_1_1_011": "추가 변형 f1_92_01_01_m3_f3d_u4_1_1_011", "f1_92_01_01_m3_f3d_u4_1_2_002": "추가 변형 f1_92_01_01_m3_f3d_u4_1_2_002", "f1_92_01_01_m3_f3d_u4_1_2_004": "추가 변형 f1_92_01_01_m3_f3d_u4_1_2_004", "f1_92_01_01_m3_f3d_u4_1_2_005": "추가 변형 f1_92_01_01_m3_f3d_u4_1_2_005", "f1_92_01_01_m3_f3d_u4_1_2_006": "추가 변형 f1_92_01_01_m3_f3d_u4_1_2_006", "f1_92_01_01_m3_f3d_u4_1_2_008": "추가 변형 f1_92_01_01_m3_f3d_u4_1_2_008", "f1_92_01_01_m3_f3d_u4_1_2_009": "추가 변형 f1_92_01_01_m3_f3d_u4_1_2_009", "f1_92_01_01_m3_f3d_u4_1_2_010": "추가 변형 f1_92_01_01_m3_f3d_u4_1_2_010", "f1_92_01_01_m3_f3d_u4_1_2_011": "추가 변형 f1_92_01_01_m3_f3d_u4_1_2_011", "f1_92_01_01_m3_f3d_u4_1_2_013": "추가 변형 f1_92_01_01_m3_f3d_u4_1_2_013", "f1_92_01_01_m3_f3d_u4_1_3_001": "추가 변형 f1_92_01_01_m3_f3d_u4_1_3_001", "f1_92_01_01_m3_f3d_u4_1_3_003": "추가 변형 f1_92_01_01_m3_f3d_u4_1_3_003", "f1_92_01_01_m3_f3d_u4_1_3_005": "추가 변형 f1_92_01_01_m3_f3d_u4_1_3_005", "f1_92_01_01_m3_f3d_u4_1_3_006": "추가 변형 f1_92_01_01_m3_f3d_u4_1_3_006", "f1_92_01_01_m3_f3d_u4_1_3_008": "추가 변형 f1_92_01_01_m3_f3d_u4_1_3_008", "f1_92_01_01_m3_f3d_u4_1_3_009": "추가 변형 f1_92_01_01_m3_f3d_u4_1_3_009", "f1_92_01_01_m3_f3d_u4_1_3_012": "추가 변형 f1_92_01_01_m3_f3d_u4_1_3_012", "f1_92_01_01_m3_f3d_u4_1_3_018": "추가 변형 f1_92_01_01_m3_f3d_u4_1_3_018", "f1_92_01_01_m3_f3e_u4_1_1_001": "추가 변형 f1_92_01_01_m3_f3e_u4_1_1_001", "f1_92_01_01_m3_f3e_u4_1_1_002": "추가 변형 f1_92_01_01_m3_f3e_u4_1_1_002", "f1_92_01_01_m3_f3e_u4_1_1_004": "추가 변형 f1_92_01_01_m3_f3e_u4_1_1_004", "f1_92_01_01_m3_f3e_u4_1_1_005": "추가 변형 f1_92_01_01_m3_f3e_u4_1_1_005", "f1_92_01_01_m3_f3e_u4_1_1_007": "추가 변형 f1_92_01_01_m3_f3e_u4_1_1_007", "f1_92_01_01_m3_f3e_u4_1_1_008": "추가 변형 f1_92_01_01_m3_f3e_u4_1_1_008", "f1_92_01_01_m3_f3e_u4_1_2_001": "추가 변형 f1_92_01_01_m3_f3e_u4_1_2_001", "f1_92_01_01_m3_f3e_u4_1_2_002": "추가 변형 f1_92_01_01_m3_f3e_u4_1_2_002", "f1_92_01_01_m3_f3e_u4_1_2_005": "추가 변형 f1_92_01_01_m3_f3e_u4_1_2_005", "f1_92_01_01_m3_f3e_u4_1_2_007": "추가 변형 f1_92_01_01_m3_f3e_u4_1_2_007", "f1_92_01_01_m3_f3e_u4_1_2_008": "추가 변형 f1_92_01_01_m3_f3e_u4_1_2_008", "f1_92_01_01_m3_f3e_u4_1_2_009": "추가 변형 f1_92_01_01_m3_f3e_u4_1_2_009", "f1_92_01_01_m3_f3e_u4_1_2_010": "추가 변형 f1_92_01_01_m3_f3e_u4_1_2_010", "f1_92_01_01_m3_f3e_u4_1_2_011": "추가 변형 f1_92_01_01_m3_f3e_u4_1_2_011", "f1_92_01_01_m3_f3e_u4_1_2_012": "추가 변형 f1_92_01_01_m3_f3e_u4_1_2_012", "f1_92_01_01_m3_f3e_u4_1_2_013": "추가 변형 f1_92_01_01_m3_f3e_u4_1_2_013", "f1_92_01_01_m3_f3e_u4_1_3_001": "추가 변형 f1_92_01_01_m3_f3e_u4_1_3_001", "f1_92_01_01_m3_f3e_u4_1_3_002": "추가 변형 f1_92_01_01_m3_f3e_u4_1_3_002", "f1_92_01_01_m3_f3e_u4_1_3_004": "추가 변형 f1_92_01_01_m3_f3e_u4_1_3_004", "f1_92_01_01_m3_f3e_u4_1_3_005": "추가 변형 f1_92_01_01_m3_f3e_u4_1_3_005", "f1_92_01_01_m3_f3e_u4_1_3_007": "추가 변형 f1_92_01_01_m3_f3e_u4_1_3_007", "f1_92_01_01_m3_f3e_u4_1_3_008": "추가 변형 f1_92_01_01_m3_f3e_u4_1_3_008", "f1_92_01_01_m3_f3e_u4_1_3_010": "추가 변형 f1_92_01_01_m3_f3e_u4_1_3_010", "f1_92_01_01_m3_f3e_u4_1_3_011": "추가 변형 f1_92_01_01_m3_f3e_u4_1_3_011", "f1_92_01_01_m3_f3e_u4_1_3_012": "추가 변형 f1_92_01_01_m3_f3e_u4_1_3_012", "f1_92_01_01_m3_f3e_u4_1_3_013": "추가 변형 f1_92_01_01_m3_f3e_u4_1_3_013", "f1_92_01_01_m3_f3f_u4_1_1_001": "추가 변형 f1_92_01_01_m3_f3f_u4_1_1_001", "f1_92_01_01_m3_f3f_u4_1_1_002": "추가 변형 f1_92_01_01_m3_f3f_u4_1_1_002", "f1_92_01_01_m3_f3f_u4_1_1_005": "추가 변형 f1_92_01_01_m3_f3f_u4_1_1_005", "f1_92_01_01_m3_f3f_u4_1_1_009": "추가 변형 f1_92_01_01_m3_f3f_u4_1_1_009", "f1_92_01_01_m3_f3f_u4_1_2_001": "추가 변형 f1_92_01_01_m3_f3f_u4_1_2_001", "f1_92_01_01_m3_f3f_u4_1_2_005": "추가 변형 f1_92_01_01_m3_f3f_u4_1_2_005", "f1_92_01_01_m3_f3f_u4_1_2_008": "추가 변형 f1_92_01_01_m3_f3f_u4_1_2_008", "f1_92_01_01_m3_f3f_u4_1_3_002": "추가 변형 f1_92_01_01_m3_f3f_u4_1_3_002", "f1_92_01_01_m3_f3f_u4_1_3_004": "추가 변형 f1_92_01_01_m3_f3f_u4_1_3_004", "f1_92_01_01_m3_f3f_u4_1_3_005": "추가 변형 f1_92_01_01_m3_f3f_u4_1_3_005", "f1_92_01_01_m3_f3f_u4_1_3_009": "추가 변형 f1_92_01_01_m3_f3f_u4_1_3_009", "f1_92_01_01_m3_f3g_u5_1_1_001": "추가 변형 f1_92_01_01_m3_f3g_u5_1_1_001", "f1_92_01_01_m3_f3g_u5_1_1_002": "추가 변형 f1_92_01_01_m3_f3g_u5_1_1_002", "f1_92_01_01_m3_f3g_u5_1_1_003": "추가 변형 f1_92_01_01_m3_f3g_u5_1_1_003", "f1_92_01_01_m3_f3g_u5_1_1_007": "추가 변형 f1_92_01_01_m3_f3g_u5_1_1_007", "f1_92_01_01_m3_f3g_u5_1_1_009": "추가 변형 f1_92_01_01_m3_f3g_u5_1_1_009", "f1_92_01_01_m3_f3g_u5_1_2_003": "추가 변형 f1_92_01_01_m3_f3g_u5_1_2_003", "f1_92_01_01_m3_f3g_u5_1_2_004": "추가 변형 f1_92_01_01_m3_f3g_u5_1_2_004", "f1_92_01_01_m3_f3g_u5_1_2_006": "추가 변형 f1_92_01_01_m3_f3g_u5_1_2_006", "f1_92_01_01_m3_f3g_u5_1_2_007": "추가 변형 f1_92_01_01_m3_f3g_u5_1_2_007", "f1_92_01_01_m3_f3g_u5_1_2_010": "추가 변형 f1_92_01_01_m3_f3g_u5_1_2_010", "f1_92_01_01_m3_f3g_u5_1_2_011": "추가 변형 f1_92_01_01_m3_f3g_u5_1_2_011", "f1_92_01_01_m3_f3g_u5_1_3_002": "추가 변형 f1_92_01_01_m3_f3g_u5_1_3_002", "f1_92_01_01_m3_f3g_u5_1_3_003": "추가 변형 f1_92_01_01_m3_f3g_u5_1_3_003", "f1_92_01_01_m3_f3g_u5_1_3_004": "추가 변형 f1_92_01_01_m3_f3g_u5_1_3_004", "f1_92_01_01_m3_f3g_u5_1_3_007": "추가 변형 f1_92_01_01_m3_f3g_u5_1_3_007", "f1_92_01_01_m3_f3h_u4_1_1_001": "추가 변형 f1_92_01_01_m3_f3h_u4_1_1_001", "f1_92_01_01_m3_f3h_u4_1_1_002": "추가 변형 f1_92_01_01_m3_f3h_u4_1_1_002", "f1_92_01_01_m3_f3h_u4_1_1_003": "추가 변형 f1_92_01_01_m3_f3h_u4_1_1_003", "f1_92_01_01_m3_f3h_u4_1_1_004": "추가 변형 f1_92_01_01_m3_f3h_u4_1_1_004", "f1_92_01_01_m3_f3h_u4_1_1_006": "추가 변형 f1_92_01_01_m3_f3h_u4_1_1_006", "f1_92_01_01_m3_f3h_u4_1_1_007": "추가 변형 f1_92_01_01_m3_f3h_u4_1_1_007", "f1_92_01_01_m3_f3h_u4_1_1_008": "추가 변형 f1_92_01_01_m3_f3h_u4_1_1_008", "f1_92_01_01_m3_f3h_u4_1_1_010": "추가 변형 f1_92_01_01_m3_f3h_u4_1_1_010", "f1_92_01_01_m3_f3h_u4_1_1_012": "추가 변형 f1_92_01_01_m3_f3h_u4_1_1_012", "f1_92_01_01_m3_f3h_u4_1_1_016": "추가 변형 f1_92_01_01_m3_f3h_u4_1_1_016", "f1_92_01_01_m3_f3h_u4_1_2_001": "추가 변형 f1_92_01_01_m3_f3h_u4_1_2_001", "f1_92_01_01_m3_f3h_u4_1_2_002": "추가 변형 f1_92_01_01_m3_f3h_u4_1_2_002", "f1_92_01_01_m3_f3h_u4_1_2_003": "추가 변형 f1_92_01_01_m3_f3h_u4_1_2_003", "f1_92_01_01_m3_f3h_u4_1_2_004": "추가 변형 f1_92_01_01_m3_f3h_u4_1_2_004", "f1_92_01_01_m3_f3h_u4_1_2_006": "추가 변형 f1_92_01_01_m3_f3h_u4_1_2_006", "f1_92_01_01_m3_f3h_u4_1_2_007": "추가 변형 f1_92_01_01_m3_f3h_u4_1_2_007", "f1_92_01_01_m3_f3h_u4_1_2_008": "추가 변형 f1_92_01_01_m3_f3h_u4_1_2_008", "f1_92_01_01_m3_f3h_u4_1_2_012": "추가 변형 f1_92_01_01_m3_f3h_u4_1_2_012", "f1_92_01_01_m3_f3h_u4_1_3_001": "추가 변형 f1_92_01_01_m3_f3h_u4_1_3_001", "f1_92_01_01_m3_f3h_u4_1_3_002": "추가 변형 f1_92_01_01_m3_f3h_u4_1_3_002", "f1_92_01_01_m3_f3h_u4_1_3_004": "추가 변형 f1_92_01_01_m3_f3h_u4_1_3_004", "f1_92_01_01_m3_f3h_u4_1_3_005": "추가 변형 f1_92_01_01_m3_f3h_u4_1_3_005", "f1_92_01_01_m3_f3h_u4_1_3_008": "추가 변형 f1_92_01_01_m3_f3h_u4_1_3_008", "f1_92_01_01_m3_f3h_u4_1_3_009": "추가 변형 f1_92_01_01_m3_f3h_u4_1_3_009", "f1_92_01_01_m3_f3h_u4_1_3_011": "추가 변형 f1_92_01_01_m3_f3h_u4_1_3_011", "f1_92_01_01_m3_f3i_u5_1_1_001": "추가 변형 f1_92_01_01_m3_f3i_u5_1_1_001", "f1_92_01_01_m3_f3i_u5_1_1_003": "추가 변형 f1_92_01_01_m3_f3i_u5_1_1_003", "f1_92_01_01_m3_f3i_u5_1_1_006": "추가 변형 f1_92_01_01_m3_f3i_u5_1_1_006", "f1_92_01_01_m3_f3i_u5_1_1_008": "추가 변형 f1_92_01_01_m3_f3i_u5_1_1_008", "f1_92_01_01_m3_f3i_u5_1_2_002": "추가 변형 f1_92_01_01_m3_f3i_u5_1_2_002", "f1_92_01_01_m3_f3i_u5_1_2_007": "추가 변형 f1_92_01_01_m3_f3i_u5_1_2_007", "f1_92_01_01_m3_f3i_u5_1_2_010": "추가 변형 f1_92_01_01_m3_f3i_u5_1_2_010", "f1_92_01_01_m3_f3i_u5_1_3_001": "추가 변형 f1_92_01_01_m3_f3i_u5_1_3_001", "f1_92_01_01_m3_f3i_u5_1_3_005": "추가 변형 f1_92_01_01_m3_f3i_u5_1_3_005", "f1_92_01_01_m3_f3i_u5_1_3_006": "추가 변형 f1_92_01_01_m3_f3i_u5_1_3_006", "f1_92_01_01_m3_f3i_u5_1_3_008": "추가 변형 f1_92_01_01_m3_f3i_u5_1_3_008", "f1_92_01_01_m3_f3i_u5_1_3_014": "추가 변형 f1_92_01_01_m3_f3i_u5_1_3_014", "f1_92_01_01_m3_f3j_u4_1_1_001": "추가 변형 f1_92_01_01_m3_f3j_u4_1_1_001", "f1_92_01_01_m3_f3j_u4_1_1_002": "추가 변형 f1_92_01_01_m3_f3j_u4_1_1_002", "f1_92_01_01_m3_f3j_u4_1_1_003": "추가 변형 f1_92_01_01_m3_f3j_u4_1_1_003", "f1_92_01_01_m3_f3j_u4_1_2_003": "추가 변형 f1_92_01_01_m3_f3j_u4_1_2_003", "f1_92_01_01_m3_f3j_u4_1_2_005": "추가 변형 f1_92_01_01_m3_f3j_u4_1_2_005", "f1_92_01_01_m3_f3j_u4_1_2_006": "추가 변형 f1_92_01_01_m3_f3j_u4_1_2_006", "f1_92_01_01_m3_f3j_u4_1_2_010": "추가 변형 f1_92_01_01_m3_f3j_u4_1_2_010", "f1_92_01_01_m3_f3j_u4_1_3_002": "추가 변형 f1_92_01_01_m3_f3j_u4_1_3_002", "f1_92_01_01_m3_f3j_u4_1_3_003": "추가 변형 f1_92_01_01_m3_f3j_u4_1_3_003", "f1_92_01_01_m3_f3j_u4_1_3_009": "추가 변형 f1_92_01_01_m3_f3j_u4_1_3_009"};
const __F1_IDS=["f1_92_01_01_m3_f3a_u4_1_1_001", "f1_92_01_01_m3_f3a_u4_1_1_002", "f1_92_01_01_m3_f3a_u4_1_1_003", "f1_92_01_01_m3_f3a_u4_1_1_004", "f1_92_01_01_m3_f3a_u4_1_1_005", "f1_92_01_01_m3_f3a_u4_1_1_006", "f1_92_01_01_m3_f3a_u4_1_1_008", "f1_92_01_01_m3_f3a_u4_1_1_009", "f1_92_01_01_m3_f3a_u4_1_1_013", "f1_92_01_01_m3_f3a_u4_1_2_001", "f1_92_01_01_m3_f3a_u4_1_2_002", "f1_92_01_01_m3_f3a_u4_1_2_003", "f1_92_01_01_m3_f3a_u4_1_2_004", "f1_92_01_01_m3_f3a_u4_1_2_005", "f1_92_01_01_m3_f3a_u4_1_2_006", "f1_92_01_01_m3_f3a_u4_1_2_007", "f1_92_01_01_m3_f3a_u4_1_2_009", "f1_92_01_01_m3_f3a_u4_1_2_010", "f1_92_01_01_m3_f3a_u4_1_3_001", "f1_92_01_01_m3_f3a_u4_1_3_002", "f1_92_01_01_m3_f3a_u4_1_3_003", "f1_92_01_01_m3_f3a_u4_1_3_004", "f1_92_01_01_m3_f3a_u4_1_3_005", "f1_92_01_01_m3_f3a_u4_1_3_006", "f1_92_01_01_m3_f3a_u4_1_3_007", "f1_92_01_01_m3_f3a_u4_1_3_009", "f1_92_01_01_m3_f3b_u4_1_1_001", "f1_92_01_01_m3_f3b_u4_1_1_002", "f1_92_01_01_m3_f3b_u4_1_1_003", "f1_92_01_01_m3_f3b_u4_1_1_006", "f1_92_01_01_m3_f3b_u4_1_1_008", "f1_92_01_01_m3_f3b_u4_1_1_011", "f1_92_01_01_m3_f3b_u4_1_2_001", "f1_92_01_01_m3_f3b_u4_1_2_002", "f1_92_01_01_m3_f3b_u4_1_2_003", "f1_92_01_01_m3_f3b_u4_1_2_005", "f1_92_01_01_m3_f3b_u4_1_2_006", "f1_92_01_01_m3_f3b_u4_1_2_007", "f1_92_01_01_m3_f3b_u4_1_2_009", "f1_92_01_01_m3_f3b_u4_1_2_016", "f1_92_01_01_m3_f3b_u4_1_3_002", "f1_92_01_01_m3_f3b_u4_1_3_004", "f1_92_01_01_m3_f3b_u4_1_3_005", "f1_92_01_01_m3_f3b_u4_1_3_007", "f1_92_01_01_m3_f3c_u5_1_1_001", "f1_92_01_01_m3_f3c_u5_1_1_003", "f1_92_01_01_m3_f3c_u5_1_1_006", "f1_92_01_01_m3_f3c_u5_1_1_007", "f1_92_01_01_m3_f3c_u5_1_1_009", "f1_92_01_01_m3_f3c_u5_1_1_011", "f1_92_01_01_m3_f3c_u5_1_1_012", "f1_92_01_01_m3_f3c_u5_1_1_013", "f1_92_01_01_m3_f3c_u5_1_1_015", "f1_92_01_01_m3_f3c_u5_1_2_001", "f1_92_01_01_m3_f3c_u5_1_2_002", "f1_92_01_01_m3_f3c_u5_1_2_004", "f1_92_01_01_m3_f3c_u5_1_2_006", "f1_92_01_01_m3_f3c_u5_1_2_007", "f1_92_01_01_m3_f3c_u5_1_2_011", "f1_92_01_01_m3_f3c_u5_1_2_012", "f1_92_01_01_m3_f3c_u5_1_2_013", "f1_92_01_01_m3_f3c_u5_1_2_014", "f1_92_01_01_m3_f3c_u5_1_3_001", "f1_92_01_01_m3_f3c_u5_1_3_003", "f1_92_01_01_m3_f3c_u5_1_3_004", "f1_92_01_01_m3_f3c_u5_1_3_006", "f1_92_01_01_m3_f3c_u5_1_3_007", "f1_92_01_01_m3_f3c_u5_1_3_008", "f1_92_01_01_m3_f3c_u5_1_3_009", "f1_92_01_01_m3_f3c_u5_1_3_011", "f1_92_01_01_m3_f3c_u5_1_3_012", "f1_92_01_01_m3_f3c_u5_1_3_013", "f1_92_01_01_m3_f3d_u4_1_1_002", "f1_92_01_01_m3_f3d_u4_1_1_004", "f1_92_01_01_m3_f3d_u4_1_1_005", "f1_92_01_01_m3_f3d_u4_1_1_006", "f1_92_01_01_m3_f3d_u4_1_1_010", "f1_92_01_01_m3_f3d_u4_1_1_011", "f1_92_01_01_m3_f3d_u4_1_2_002", "f1_92_01_01_m3_f3d_u4_1_2_004", "f1_92_01_01_m3_f3d_u4_1_2_005", "f1_92_01_01_m3_f3d_u4_1_2_006", "f1_92_01_01_m3_f3d_u4_1_2_008", "f1_92_01_01_m3_f3d_u4_1_2_009", "f1_92_01_01_m3_f3d_u4_1_2_010", "f1_92_01_01_m3_f3d_u4_1_2_011", "f1_92_01_01_m3_f3d_u4_1_2_013", "f1_92_01_01_m3_f3d_u4_1_3_001", "f1_92_01_01_m3_f3d_u4_1_3_003", "f1_92_01_01_m3_f3d_u4_1_3_005", "f1_92_01_01_m3_f3d_u4_1_3_006", "f1_92_01_01_m3_f3d_u4_1_3_008", "f1_92_01_01_m3_f3d_u4_1_3_009", "f1_92_01_01_m3_f3d_u4_1_3_012", "f1_92_01_01_m3_f3d_u4_1_3_018", "f1_92_01_01_m3_f3e_u4_1_1_001", "f1_92_01_01_m3_f3e_u4_1_1_002", "f1_92_01_01_m3_f3e_u4_1_1_004", "f1_92_01_01_m3_f3e_u4_1_1_005", "f1_92_01_01_m3_f3e_u4_1_1_007", "f1_92_01_01_m3_f3e_u4_1_1_008", "f1_92_01_01_m3_f3e_u4_1_2_001", "f1_92_01_01_m3_f3e_u4_1_2_002", "f1_92_01_01_m3_f3e_u4_1_2_005", "f1_92_01_01_m3_f3e_u4_1_2_007", "f1_92_01_01_m3_f3e_u4_1_2_008", "f1_92_01_01_m3_f3e_u4_1_2_009", "f1_92_01_01_m3_f3e_u4_1_2_010", "f1_92_01_01_m3_f3e_u4_1_2_011", "f1_92_01_01_m3_f3e_u4_1_2_012", "f1_92_01_01_m3_f3e_u4_1_2_013", "f1_92_01_01_m3_f3e_u4_1_3_001", "f1_92_01_01_m3_f3e_u4_1_3_002", "f1_92_01_01_m3_f3e_u4_1_3_004", "f1_92_01_01_m3_f3e_u4_1_3_005", "f1_92_01_01_m3_f3e_u4_1_3_007", "f1_92_01_01_m3_f3e_u4_1_3_008", "f1_92_01_01_m3_f3e_u4_1_3_010", "f1_92_01_01_m3_f3e_u4_1_3_011", "f1_92_01_01_m3_f3e_u4_1_3_012", "f1_92_01_01_m3_f3e_u4_1_3_013", "f1_92_01_01_m3_f3f_u4_1_1_001", "f1_92_01_01_m3_f3f_u4_1_1_002", "f1_92_01_01_m3_f3f_u4_1_1_005", "f1_92_01_01_m3_f3f_u4_1_1_009", "f1_92_01_01_m3_f3f_u4_1_2_001", "f1_92_01_01_m3_f3f_u4_1_2_005", "f1_92_01_01_m3_f3f_u4_1_2_008", "f1_92_01_01_m3_f3f_u4_1_3_002", "f1_92_01_01_m3_f3f_u4_1_3_004", "f1_92_01_01_m3_f3f_u4_1_3_005", "f1_92_01_01_m3_f3f_u4_1_3_009", "f1_92_01_01_m3_f3g_u5_1_1_001", "f1_92_01_01_m3_f3g_u5_1_1_002", "f1_92_01_01_m3_f3g_u5_1_1_003", "f1_92_01_01_m3_f3g_u5_1_1_007", "f1_92_01_01_m3_f3g_u5_1_1_009", "f1_92_01_01_m3_f3g_u5_1_2_003", "f1_92_01_01_m3_f3g_u5_1_2_004", "f1_92_01_01_m3_f3g_u5_1_2_006", "f1_92_01_01_m3_f3g_u5_1_2_007", "f1_92_01_01_m3_f3g_u5_1_2_010", "f1_92_01_01_m3_f3g_u5_1_2_011", "f1_92_01_01_m3_f3g_u5_1_3_002", "f1_92_01_01_m3_f3g_u5_1_3_003", "f1_92_01_01_m3_f3g_u5_1_3_004", "f1_92_01_01_m3_f3g_u5_1_3_007", "f1_92_01_01_m3_f3h_u4_1_1_001", "f1_92_01_01_m3_f3h_u4_1_1_002", "f1_92_01_01_m3_f3h_u4_1_1_003", "f1_92_01_01_m3_f3h_u4_1_1_004", "f1_92_01_01_m3_f3h_u4_1_1_006", "f1_92_01_01_m3_f3h_u4_1_1_007", "f1_92_01_01_m3_f3h_u4_1_1_008", "f1_92_01_01_m3_f3h_u4_1_1_010", "f1_92_01_01_m3_f3h_u4_1_1_012", "f1_92_01_01_m3_f3h_u4_1_1_016", "f1_92_01_01_m3_f3h_u4_1_2_001", "f1_92_01_01_m3_f3h_u4_1_2_002", "f1_92_01_01_m3_f3h_u4_1_2_003", "f1_92_01_01_m3_f3h_u4_1_2_004", "f1_92_01_01_m3_f3h_u4_1_2_006", "f1_92_01_01_m3_f3h_u4_1_2_007", "f1_92_01_01_m3_f3h_u4_1_2_008", "f1_92_01_01_m3_f3h_u4_1_2_012", "f1_92_01_01_m3_f3h_u4_1_3_001", "f1_92_01_01_m3_f3h_u4_1_3_002", "f1_92_01_01_m3_f3h_u4_1_3_004", "f1_92_01_01_m3_f3h_u4_1_3_005", "f1_92_01_01_m3_f3h_u4_1_3_008", "f1_92_01_01_m3_f3h_u4_1_3_009", "f1_92_01_01_m3_f3h_u4_1_3_011", "f1_92_01_01_m3_f3i_u5_1_1_001", "f1_92_01_01_m3_f3i_u5_1_1_003", "f1_92_01_01_m3_f3i_u5_1_1_006", "f1_92_01_01_m3_f3i_u5_1_1_008", "f1_92_01_01_m3_f3i_u5_1_2_002", "f1_92_01_01_m3_f3i_u5_1_2_007", "f1_92_01_01_m3_f3i_u5_1_2_010", "f1_92_01_01_m3_f3i_u5_1_3_001", "f1_92_01_01_m3_f3i_u5_1_3_005", "f1_92_01_01_m3_f3i_u5_1_3_006", "f1_92_01_01_m3_f3i_u5_1_3_008", "f1_92_01_01_m3_f3i_u5_1_3_014", "f1_92_01_01_m3_f3j_u4_1_1_001", "f1_92_01_01_m3_f3j_u4_1_1_002", "f1_92_01_01_m3_f3j_u4_1_1_003", "f1_92_01_01_m3_f3j_u4_1_2_003", "f1_92_01_01_m3_f3j_u4_1_2_005", "f1_92_01_01_m3_f3j_u4_1_2_006", "f1_92_01_01_m3_f3j_u4_1_2_010", "f1_92_01_01_m3_f3j_u4_1_3_002", "f1_92_01_01_m3_f3j_u4_1_3_003", "f1_92_01_01_m3_f3j_u4_1_3_009"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m3_trig",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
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
"f1_92_01_02_m3_f3a_u4_1_1_007":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3a_u4_1_2_008":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3a_u4_1_3_008":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3b_u4_1_1_004":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const type = pick(['a', 'b', 'c']);
  if (type === 'a') {
    const ans = k * 2;
    return {
      stem: `$${k}\\sin 30^\\circ + ${k}\\cos 60^\\circ + ${k}\\tan 45^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$${k}\\times\\dfrac{1}{2}+${k}\\times\\dfrac{1}{2}+${k}\\times 1=${k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else if (type === 'b') {
    const ans = k * 3;
    return {
      stem: `$2${k === 1 ? '' : '\\times ' + k}\\sin 90^\\circ + ${k}\\tan 45^\\circ - ${k}\\cos 90^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$2\\times ${k}\\times 1+${k}\\times 1-${k}\\times 0=${2*k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else {
    const x = pick([30, 45, 60]);
    const rhs = x === 30 ? '\\dfrac{1}{2}' : (x === 45 ? '\\dfrac{\\sqrt{2}}{2}' : '\\dfrac{\\sqrt{3}}{2}');
    const offset = randInt(5, 15);
    const ans = x + offset;
    return {
      stem: `$0^\\circ < x < 90^\\circ$이고 $\\sin(x-${offset}^\\circ)=${rhs}$일 때, $x$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$\\sin ${x}^\\circ=${rhs}$이므로 $x-${offset}=${x}$, 즉 $x=${ans}$이다.`,
      figure: ""
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3b_u4_1_1_005":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3b_u4_1_1_007":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const type = pick(['a', 'b', 'c']);
  if (type === 'a') {
    const ans = k * 2;
    return {
      stem: `$${k}\\sin 30^\\circ + ${k}\\cos 60^\\circ + ${k}\\tan 45^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$${k}\\times\\dfrac{1}{2}+${k}\\times\\dfrac{1}{2}+${k}\\times 1=${k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else if (type === 'b') {
    const ans = k * 3;
    return {
      stem: `$2${k === 1 ? '' : '\\times ' + k}\\sin 90^\\circ + ${k}\\tan 45^\\circ - ${k}\\cos 90^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$2\\times ${k}\\times 1+${k}\\times 1-${k}\\times 0=${2*k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else {
    const x = pick([30, 45, 60]);
    const rhs = x === 30 ? '\\dfrac{1}{2}' : (x === 45 ? '\\dfrac{\\sqrt{2}}{2}' : '\\dfrac{\\sqrt{3}}{2}');
    const offset = randInt(5, 15);
    const ans = x + offset;
    return {
      stem: `$0^\\circ < x < 90^\\circ$이고 $\\sin(x-${offset}^\\circ)=${rhs}$일 때, $x$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$\\sin ${x}^\\circ=${rhs}$이므로 $x-${offset}=${x}$, 즉 $x=${ans}$이다.`,
      figure: ""
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3b_u4_1_1_009":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3b_u4_1_2_008":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3b_u4_1_2_010":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3c_u5_1_1_002":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3c_u5_1_1_005":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3c_u5_1_1_010":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3c_u5_1_1_014":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const type = pick(['a', 'b', 'c']);
  if (type === 'a') {
    const ans = k * 2;
    return {
      stem: `$${k}\\sin 30^\\circ + ${k}\\cos 60^\\circ + ${k}\\tan 45^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$${k}\\times\\dfrac{1}{2}+${k}\\times\\dfrac{1}{2}+${k}\\times 1=${k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else if (type === 'b') {
    const ans = k * 3;
    return {
      stem: `$2${k === 1 ? '' : '\\times ' + k}\\sin 90^\\circ + ${k}\\tan 45^\\circ - ${k}\\cos 90^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$2\\times ${k}\\times 1+${k}\\times 1-${k}\\times 0=${2*k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else {
    const x = pick([30, 45, 60]);
    const rhs = x === 30 ? '\\dfrac{1}{2}' : (x === 45 ? '\\dfrac{\\sqrt{2}}{2}' : '\\dfrac{\\sqrt{3}}{2}');
    const offset = randInt(5, 15);
    const ans = x + offset;
    return {
      stem: `$0^\\circ < x < 90^\\circ$이고 $\\sin(x-${offset}^\\circ)=${rhs}$일 때, $x$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$\\sin ${x}^\\circ=${rhs}$이므로 $x-${offset}=${x}$, 즉 $x=${ans}$이다.`,
      figure: ""
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3c_u5_1_2_003":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const type = pick(['a', 'b', 'c']);
  if (type === 'a') {
    const ans = k * 2;
    return {
      stem: `$${k}\\sin 30^\\circ + ${k}\\cos 60^\\circ + ${k}\\tan 45^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$${k}\\times\\dfrac{1}{2}+${k}\\times\\dfrac{1}{2}+${k}\\times 1=${k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else if (type === 'b') {
    const ans = k * 3;
    return {
      stem: `$2${k === 1 ? '' : '\\times ' + k}\\sin 90^\\circ + ${k}\\tan 45^\\circ - ${k}\\cos 90^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$2\\times ${k}\\times 1+${k}\\times 1-${k}\\times 0=${2*k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else {
    const x = pick([30, 45, 60]);
    const rhs = x === 30 ? '\\dfrac{1}{2}' : (x === 45 ? '\\dfrac{\\sqrt{2}}{2}' : '\\dfrac{\\sqrt{3}}{2}');
    const offset = randInt(5, 15);
    const ans = x + offset;
    return {
      stem: `$0^\\circ < x < 90^\\circ$이고 $\\sin(x-${offset}^\\circ)=${rhs}$일 때, $x$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$\\sin ${x}^\\circ=${rhs}$이므로 $x-${offset}=${x}$, 즉 $x=${ans}$이다.`,
      figure: ""
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3c_u5_1_2_005":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3c_u5_1_2_010":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3c_u5_1_3_005":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3c_u5_1_3_010":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3c_u5_1_3_014":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const type = pick(['a', 'b', 'c']);
  if (type === 'a') {
    const ans = k * 2;
    return {
      stem: `$${k}\\sin 30^\\circ + ${k}\\cos 60^\\circ + ${k}\\tan 45^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$${k}\\times\\dfrac{1}{2}+${k}\\times\\dfrac{1}{2}+${k}\\times 1=${k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else if (type === 'b') {
    const ans = k * 3;
    return {
      stem: `$2${k === 1 ? '' : '\\times ' + k}\\sin 90^\\circ + ${k}\\tan 45^\\circ - ${k}\\cos 90^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$2\\times ${k}\\times 1+${k}\\times 1-${k}\\times 0=${2*k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else {
    const x = pick([30, 45, 60]);
    const rhs = x === 30 ? '\\dfrac{1}{2}' : (x === 45 ? '\\dfrac{\\sqrt{2}}{2}' : '\\dfrac{\\sqrt{3}}{2}');
    const offset = randInt(5, 15);
    const ans = x + offset;
    return {
      stem: `$0^\\circ < x < 90^\\circ$이고 $\\sin(x-${offset}^\\circ)=${rhs}$일 때, $x$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$\\sin ${x}^\\circ=${rhs}$이므로 $x-${offset}=${x}$, 즉 $x=${ans}$이다.`,
      figure: ""
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3d_u4_1_1_001":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3d_u4_1_1_003":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3d_u4_1_1_007":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3d_u4_1_1_008":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const type = pick(['a', 'b', 'c']);
  if (type === 'a') {
    const ans = k * 2;
    return {
      stem: `$${k}\\sin 30^\\circ + ${k}\\cos 60^\\circ + ${k}\\tan 45^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$${k}\\times\\dfrac{1}{2}+${k}\\times\\dfrac{1}{2}+${k}\\times 1=${k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else if (type === 'b') {
    const ans = k * 3;
    return {
      stem: `$2${k === 1 ? '' : '\\times ' + k}\\sin 90^\\circ + ${k}\\tan 45^\\circ - ${k}\\cos 90^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$2\\times ${k}\\times 1+${k}\\times 1-${k}\\times 0=${2*k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else {
    const x = pick([30, 45, 60]);
    const rhs = x === 30 ? '\\dfrac{1}{2}' : (x === 45 ? '\\dfrac{\\sqrt{2}}{2}' : '\\dfrac{\\sqrt{3}}{2}');
    const offset = randInt(5, 15);
    const ans = x + offset;
    return {
      stem: `$0^\\circ < x < 90^\\circ$이고 $\\sin(x-${offset}^\\circ)=${rhs}$일 때, $x$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$\\sin ${x}^\\circ=${rhs}$이므로 $x-${offset}=${x}$, 즉 $x=${ans}$이다.`,
      figure: ""
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3d_u4_1_1_009":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const type = pick(['a', 'b', 'c']);
  if (type === 'a') {
    const ans = k * 2;
    return {
      stem: `$${k}\\sin 30^\\circ + ${k}\\cos 60^\\circ + ${k}\\tan 45^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$${k}\\times\\dfrac{1}{2}+${k}\\times\\dfrac{1}{2}+${k}\\times 1=${k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else if (type === 'b') {
    const ans = k * 3;
    return {
      stem: `$2${k === 1 ? '' : '\\times ' + k}\\sin 90^\\circ + ${k}\\tan 45^\\circ - ${k}\\cos 90^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$2\\times ${k}\\times 1+${k}\\times 1-${k}\\times 0=${2*k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else {
    const x = pick([30, 45, 60]);
    const rhs = x === 30 ? '\\dfrac{1}{2}' : (x === 45 ? '\\dfrac{\\sqrt{2}}{2}' : '\\dfrac{\\sqrt{3}}{2}');
    const offset = randInt(5, 15);
    const ans = x + offset;
    return {
      stem: `$0^\\circ < x < 90^\\circ$이고 $\\sin(x-${offset}^\\circ)=${rhs}$일 때, $x$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$\\sin ${x}^\\circ=${rhs}$이므로 $x-${offset}=${x}$, 즉 $x=${ans}$이다.`,
      figure: ""
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3d_u4_1_2_001":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3d_u4_1_2_003":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3d_u4_1_2_007":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3d_u4_1_3_004":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3d_u4_1_3_007":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3d_u4_1_3_010":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const type = pick(['a', 'b', 'c']);
  if (type === 'a') {
    const ans = k * 2;
    return {
      stem: `$${k}\\sin 30^\\circ + ${k}\\cos 60^\\circ + ${k}\\tan 45^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$${k}\\times\\dfrac{1}{2}+${k}\\times\\dfrac{1}{2}+${k}\\times 1=${k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else if (type === 'b') {
    const ans = k * 3;
    return {
      stem: `$2${k === 1 ? '' : '\\times ' + k}\\sin 90^\\circ + ${k}\\tan 45^\\circ - ${k}\\cos 90^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$2\\times ${k}\\times 1+${k}\\times 1-${k}\\times 0=${2*k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else {
    const x = pick([30, 45, 60]);
    const rhs = x === 30 ? '\\dfrac{1}{2}' : (x === 45 ? '\\dfrac{\\sqrt{2}}{2}' : '\\dfrac{\\sqrt{3}}{2}');
    const offset = randInt(5, 15);
    const ans = x + offset;
    return {
      stem: `$0^\\circ < x < 90^\\circ$이고 $\\sin(x-${offset}^\\circ)=${rhs}$일 때, $x$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$\\sin ${x}^\\circ=${rhs}$이므로 $x-${offset}=${x}$, 즉 $x=${ans}$이다.`,
      figure: ""
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3e_u4_1_1_003":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3e_u4_1_1_006":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3e_u4_1_1_009":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3e_u4_1_1_010":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3e_u4_1_2_003":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3e_u4_1_2_006":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const type = pick(['a', 'b', 'c']);
  if (type === 'a') {
    const ans = k * 2;
    return {
      stem: `$${k}\\sin 30^\\circ + ${k}\\cos 60^\\circ + ${k}\\tan 45^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$${k}\\times\\dfrac{1}{2}+${k}\\times\\dfrac{1}{2}+${k}\\times 1=${k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else if (type === 'b') {
    const ans = k * 3;
    return {
      stem: `$2${k === 1 ? '' : '\\times ' + k}\\sin 90^\\circ + ${k}\\tan 45^\\circ - ${k}\\cos 90^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$2\\times ${k}\\times 1+${k}\\times 1-${k}\\times 0=${2*k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else {
    const x = pick([30, 45, 60]);
    const rhs = x === 30 ? '\\dfrac{1}{2}' : (x === 45 ? '\\dfrac{\\sqrt{2}}{2}' : '\\dfrac{\\sqrt{3}}{2}');
    const offset = randInt(5, 15);
    const ans = x + offset;
    return {
      stem: `$0^\\circ < x < 90^\\circ$이고 $\\sin(x-${offset}^\\circ)=${rhs}$일 때, $x$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$\\sin ${x}^\\circ=${rhs}$이므로 $x-${offset}=${x}$, 즉 $x=${ans}$이다.`,
      figure: ""
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3e_u4_1_3_003":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const type = pick(['a', 'b', 'c']);
  if (type === 'a') {
    const ans = k * 2;
    return {
      stem: `$${k}\\sin 30^\\circ + ${k}\\cos 60^\\circ + ${k}\\tan 45^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$${k}\\times\\dfrac{1}{2}+${k}\\times\\dfrac{1}{2}+${k}\\times 1=${k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else if (type === 'b') {
    const ans = k * 3;
    return {
      stem: `$2${k === 1 ? '' : '\\times ' + k}\\sin 90^\\circ + ${k}\\tan 45^\\circ - ${k}\\cos 90^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$2\\times ${k}\\times 1+${k}\\times 1-${k}\\times 0=${2*k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else {
    const x = pick([30, 45, 60]);
    const rhs = x === 30 ? '\\dfrac{1}{2}' : (x === 45 ? '\\dfrac{\\sqrt{2}}{2}' : '\\dfrac{\\sqrt{3}}{2}');
    const offset = randInt(5, 15);
    const ans = x + offset;
    return {
      stem: `$0^\\circ < x < 90^\\circ$이고 $\\sin(x-${offset}^\\circ)=${rhs}$일 때, $x$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$\\sin ${x}^\\circ=${rhs}$이므로 $x-${offset}=${x}$, 즉 $x=${ans}$이다.`,
      figure: ""
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3e_u4_1_3_017":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const type = pick(['a', 'b', 'c']);
  if (type === 'a') {
    const ans = k * 2;
    return {
      stem: `$${k}\\sin 30^\\circ + ${k}\\cos 60^\\circ + ${k}\\tan 45^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$${k}\\times\\dfrac{1}{2}+${k}\\times\\dfrac{1}{2}+${k}\\times 1=${k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else if (type === 'b') {
    const ans = k * 3;
    return {
      stem: `$2${k === 1 ? '' : '\\times ' + k}\\sin 90^\\circ + ${k}\\tan 45^\\circ - ${k}\\cos 90^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$2\\times ${k}\\times 1+${k}\\times 1-${k}\\times 0=${2*k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else {
    const x = pick([30, 45, 60]);
    const rhs = x === 30 ? '\\dfrac{1}{2}' : (x === 45 ? '\\dfrac{\\sqrt{2}}{2}' : '\\dfrac{\\sqrt{3}}{2}');
    const offset = randInt(5, 15);
    const ans = x + offset;
    return {
      stem: `$0^\\circ < x < 90^\\circ$이고 $\\sin(x-${offset}^\\circ)=${rhs}$일 때, $x$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$\\sin ${x}^\\circ=${rhs}$이므로 $x-${offset}=${x}$, 즉 $x=${ans}$이다.`,
      figure: ""
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3f_u4_1_1_004":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const type = pick(['a', 'b', 'c']);
  if (type === 'a') {
    const ans = k * 2;
    return {
      stem: `$${k}\\sin 30^\\circ + ${k}\\cos 60^\\circ + ${k}\\tan 45^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$${k}\\times\\dfrac{1}{2}+${k}\\times\\dfrac{1}{2}+${k}\\times 1=${k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else if (type === 'b') {
    const ans = k * 3;
    return {
      stem: `$2${k === 1 ? '' : '\\times ' + k}\\sin 90^\\circ + ${k}\\tan 45^\\circ - ${k}\\cos 90^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$2\\times ${k}\\times 1+${k}\\times 1-${k}\\times 0=${2*k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else {
    const x = pick([30, 45, 60]);
    const rhs = x === 30 ? '\\dfrac{1}{2}' : (x === 45 ? '\\dfrac{\\sqrt{2}}{2}' : '\\dfrac{\\sqrt{3}}{2}');
    const offset = randInt(5, 15);
    const ans = x + offset;
    return {
      stem: `$0^\\circ < x < 90^\\circ$이고 $\\sin(x-${offset}^\\circ)=${rhs}$일 때, $x$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$\\sin ${x}^\\circ=${rhs}$이므로 $x-${offset}=${x}$, 즉 $x=${ans}$이다.`,
      figure: ""
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3f_u4_1_1_006":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3f_u4_1_1_007":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3f_u4_1_2_002":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3f_u4_1_2_004":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3g_u5_1_1_006":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const type = pick(['a', 'b', 'c']);
  if (type === 'a') {
    const ans = k * 2;
    return {
      stem: `$${k}\\sin 30^\\circ + ${k}\\cos 60^\\circ + ${k}\\tan 45^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$${k}\\times\\dfrac{1}{2}+${k}\\times\\dfrac{1}{2}+${k}\\times 1=${k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else if (type === 'b') {
    const ans = k * 3;
    return {
      stem: `$2${k === 1 ? '' : '\\times ' + k}\\sin 90^\\circ + ${k}\\tan 45^\\circ - ${k}\\cos 90^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$2\\times ${k}\\times 1+${k}\\times 1-${k}\\times 0=${2*k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else {
    const x = pick([30, 45, 60]);
    const rhs = x === 30 ? '\\dfrac{1}{2}' : (x === 45 ? '\\dfrac{\\sqrt{2}}{2}' : '\\dfrac{\\sqrt{3}}{2}');
    const offset = randInt(5, 15);
    const ans = x + offset;
    return {
      stem: `$0^\\circ < x < 90^\\circ$이고 $\\sin(x-${offset}^\\circ)=${rhs}$일 때, $x$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$\\sin ${x}^\\circ=${rhs}$이므로 $x-${offset}=${x}$, 즉 $x=${ans}$이다.`,
      figure: ""
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3g_u5_1_1_010":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3g_u5_1_1_011":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const type = pick(['a', 'b', 'c']);
  if (type === 'a') {
    const ans = k * 2;
    return {
      stem: `$${k}\\sin 30^\\circ + ${k}\\cos 60^\\circ + ${k}\\tan 45^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$${k}\\times\\dfrac{1}{2}+${k}\\times\\dfrac{1}{2}+${k}\\times 1=${k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else if (type === 'b') {
    const ans = k * 3;
    return {
      stem: `$2${k === 1 ? '' : '\\times ' + k}\\sin 90^\\circ + ${k}\\tan 45^\\circ - ${k}\\cos 90^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$2\\times ${k}\\times 1+${k}\\times 1-${k}\\times 0=${2*k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else {
    const x = pick([30, 45, 60]);
    const rhs = x === 30 ? '\\dfrac{1}{2}' : (x === 45 ? '\\dfrac{\\sqrt{2}}{2}' : '\\dfrac{\\sqrt{3}}{2}');
    const offset = randInt(5, 15);
    const ans = x + offset;
    return {
      stem: `$0^\\circ < x < 90^\\circ$이고 $\\sin(x-${offset}^\\circ)=${rhs}$일 때, $x$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$\\sin ${x}^\\circ=${rhs}$이므로 $x-${offset}=${x}$, 즉 $x=${ans}$이다.`,
      figure: ""
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3g_u5_1_2_008":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3g_u5_1_3_006":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3h_u4_1_1_005":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3h_u4_1_1_009":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3h_u4_1_1_011":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const type = pick(['a', 'b', 'c']);
  if (type === 'a') {
    const ans = k * 2;
    return {
      stem: `$${k}\\sin 30^\\circ + ${k}\\cos 60^\\circ + ${k}\\tan 45^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$${k}\\times\\dfrac{1}{2}+${k}\\times\\dfrac{1}{2}+${k}\\times 1=${k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else if (type === 'b') {
    const ans = k * 3;
    return {
      stem: `$2${k === 1 ? '' : '\\times ' + k}\\sin 90^\\circ + ${k}\\tan 45^\\circ - ${k}\\cos 90^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$2\\times ${k}\\times 1+${k}\\times 1-${k}\\times 0=${2*k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else {
    const x = pick([30, 45, 60]);
    const rhs = x === 30 ? '\\dfrac{1}{2}' : (x === 45 ? '\\dfrac{\\sqrt{2}}{2}' : '\\dfrac{\\sqrt{3}}{2}');
    const offset = randInt(5, 15);
    const ans = x + offset;
    return {
      stem: `$0^\\circ < x < 90^\\circ$이고 $\\sin(x-${offset}^\\circ)=${rhs}$일 때, $x$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$\\sin ${x}^\\circ=${rhs}$이므로 $x-${offset}=${x}$, 즉 $x=${ans}$이다.`,
      figure: ""
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3h_u4_1_2_005":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3h_u4_1_2_010":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3h_u4_1_2_011":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3h_u4_1_3_003":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3h_u4_1_3_010":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3i_u5_1_1_002":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3i_u5_1_1_007":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3i_u5_1_1_009":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3i_u5_1_1_010":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3i_u5_1_1_015":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3i_u5_1_2_001":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3i_u5_1_2_003":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3i_u5_1_2_004":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const type = pick(['a', 'b', 'c']);
  if (type === 'a') {
    const ans = k * 2;
    return {
      stem: `$${k}\\sin 30^\\circ + ${k}\\cos 60^\\circ + ${k}\\tan 45^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$${k}\\times\\dfrac{1}{2}+${k}\\times\\dfrac{1}{2}+${k}\\times 1=${k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else if (type === 'b') {
    const ans = k * 3;
    return {
      stem: `$2${k === 1 ? '' : '\\times ' + k}\\sin 90^\\circ + ${k}\\tan 45^\\circ - ${k}\\cos 90^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$2\\times ${k}\\times 1+${k}\\times 1-${k}\\times 0=${2*k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else {
    const x = pick([30, 45, 60]);
    const rhs = x === 30 ? '\\dfrac{1}{2}' : (x === 45 ? '\\dfrac{\\sqrt{2}}{2}' : '\\dfrac{\\sqrt{3}}{2}');
    const offset = randInt(5, 15);
    const ans = x + offset;
    return {
      stem: `$0^\\circ < x < 90^\\circ$이고 $\\sin(x-${offset}^\\circ)=${rhs}$일 때, $x$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$\\sin ${x}^\\circ=${rhs}$이므로 $x-${offset}=${x}$, 즉 $x=${ans}$이다.`,
      figure: ""
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3i_u5_1_2_005":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3i_u5_1_2_006":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3i_u5_1_2_008":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3i_u5_1_2_009":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3j_u4_1_1_005":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3j_u4_1_1_006":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3j_u4_1_1_007":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const type = pick(['a', 'b', 'c']);
  if (type === 'a') {
    const ans = k * 2;
    return {
      stem: `$${k}\\sin 30^\\circ + ${k}\\cos 60^\\circ + ${k}\\tan 45^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$${k}\\times\\dfrac{1}{2}+${k}\\times\\dfrac{1}{2}+${k}\\times 1=${k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else if (type === 'b') {
    const ans = k * 3;
    return {
      stem: `$2${k === 1 ? '' : '\\times ' + k}\\sin 90^\\circ + ${k}\\tan 45^\\circ - ${k}\\cos 90^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$2\\times ${k}\\times 1+${k}\\times 1-${k}\\times 0=${2*k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else {
    const x = pick([30, 45, 60]);
    const rhs = x === 30 ? '\\dfrac{1}{2}' : (x === 45 ? '\\dfrac{\\sqrt{2}}{2}' : '\\dfrac{\\sqrt{3}}{2}');
    const offset = randInt(5, 15);
    const ans = x + offset;
    return {
      stem: `$0^\\circ < x < 90^\\circ$이고 $\\sin(x-${offset}^\\circ)=${rhs}$일 때, $x$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$\\sin ${x}^\\circ=${rhs}$이므로 $x-${offset}=${x}$, 즉 $x=${ans}$이다.`,
      figure: ""
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3j_u4_1_1_008":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3j_u4_1_1_009":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3j_u4_1_1_010":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3j_u4_1_2_002":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3j_u4_1_2_004":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const type = pick(['a', 'b', 'c']);
  if (type === 'a') {
    const ans = k * 2;
    return {
      stem: `$${k}\\sin 30^\\circ + ${k}\\cos 60^\\circ + ${k}\\tan 45^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$${k}\\times\\dfrac{1}{2}+${k}\\times\\dfrac{1}{2}+${k}\\times 1=${k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else if (type === 'b') {
    const ans = k * 3;
    return {
      stem: `$2${k === 1 ? '' : '\\times ' + k}\\sin 90^\\circ + ${k}\\tan 45^\\circ - ${k}\\cos 90^\\circ$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$2\\times ${k}\\times 1+${k}\\times 1-${k}\\times 0=${2*k}+${k}=${ans}$이다.`,
      figure: ""
    };
  } else {
    const x = pick([30, 45, 60]);
    const rhs = x === 30 ? '\\dfrac{1}{2}' : (x === 45 ? '\\dfrac{\\sqrt{2}}{2}' : '\\dfrac{\\sqrt{3}}{2}');
    const offset = randInt(5, 15);
    const ans = x + offset;
    return {
      stem: `$0^\\circ < x < 90^\\circ$이고 $\\sin(x-${offset}^\\circ)=${rhs}$일 때, $x$의 값을 구하시오.`,
      choices: [],
      answer: String(ans),
      solution: `$\\sin ${x}^\\circ=${rhs}$이므로 $x-${offset}=${x}$, 즉 $x=${ans}$이다.`,
      figure: ""
    };
  }
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3j_u4_1_2_008":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3j_u4_1_3_008":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3j_u4_1_3_010":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_02_m3_f3j_u4_1_3_012":function() {
  const _l_res = (function() {
  const cases = [
    { stem: `$\\sin 30^\\circ + \\cos 60^\\circ$`, ans: `$1$`, sol: `$\\sin 30^\\circ=\\dfrac{1}{2}$, $\\cos 60^\\circ=\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\dfrac{1}{2}$`, `$\\sqrt{3}$`, `$2$`] },
    { stem: `$\\sin 60^\\circ \\times \\tan 30^\\circ$`, ans: `$\\dfrac{1}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\dfrac{\\sqrt{3}}{3}=\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{3}{2}$`, `$2$`] },
    { stem: `$\\tan 45^\\circ + \\sin 90^\\circ - \\cos 0^\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\dfrac{1}{2}$`] },
    { stem: `$\\cos 30^\\circ \\times \\tan 60^\\circ$`, ans: `$\\dfrac{3}{2}$`, sol: `$\\dfrac{\\sqrt{3}}{2}\\times\\sqrt{3}=\\dfrac{3}{2}$이다.`, dist: [`$\\dfrac{1}{2}$`, `$1$`, `$\\sqrt{3}$`, `$3$`] },
    { stem: `$2\\sin 45^\\circ \\times \\cos 45^\\circ$`, ans: `$1$`, sol: `$2\\times\\dfrac{\\sqrt{2}}{2}\\times\\dfrac{\\sqrt{2}}{2}=1$이다.`, dist: [`$\\dfrac{1}{2}$`, `$\\sqrt{2}$`, `$2$`, `$0$`] }
  ];
  const c = pick(cases);
  const k = randInt(1, 4);
  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);
  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\dfrac{${k}}{2}$`];
  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);
  return {
    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,
    choices,
    answer,
    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_92_01_02_m3_f3a_u4_1_1_007": 2, "f1_92_01_02_m3_f3a_u4_1_2_008": 3, "f1_92_01_02_m3_f3a_u4_1_3_008": 3, "f1_92_01_02_m3_f3b_u4_1_1_004": 3, "f1_92_01_02_m3_f3b_u4_1_1_005": 3, "f1_92_01_02_m3_f3b_u4_1_1_007": 3, "f1_92_01_02_m3_f3b_u4_1_1_009": 2, "f1_92_01_02_m3_f3b_u4_1_2_008": 3, "f1_92_01_02_m3_f3b_u4_1_2_010": 4, "f1_92_01_02_m3_f3c_u5_1_1_002": 3, "f1_92_01_02_m3_f3c_u5_1_1_005": 3, "f1_92_01_02_m3_f3c_u5_1_1_010": 2, "f1_92_01_02_m3_f3c_u5_1_1_014": 3, "f1_92_01_02_m3_f3c_u5_1_2_003": 4, "f1_92_01_02_m3_f3c_u5_1_2_005": 2, "f1_92_01_02_m3_f3c_u5_1_2_010": 2, "f1_92_01_02_m3_f3c_u5_1_3_005": 3, "f1_92_01_02_m3_f3c_u5_1_3_010": 2, "f1_92_01_02_m3_f3c_u5_1_3_014": 3, "f1_92_01_02_m3_f3d_u4_1_1_001": 2, "f1_92_01_02_m3_f3d_u4_1_1_003": 2, "f1_92_01_02_m3_f3d_u4_1_1_007": 3, "f1_92_01_02_m3_f3d_u4_1_1_008": 2, "f1_92_01_02_m3_f3d_u4_1_1_009": 2, "f1_92_01_02_m3_f3d_u4_1_2_001": 2, "f1_92_01_02_m3_f3d_u4_1_2_003": 3, "f1_92_01_02_m3_f3d_u4_1_2_007": 3, "f1_92_01_02_m3_f3d_u4_1_3_004": 2, "f1_92_01_02_m3_f3d_u4_1_3_007": 3, "f1_92_01_02_m3_f3d_u4_1_3_010": 2, "f1_92_01_02_m3_f3e_u4_1_1_003": 3, "f1_92_01_02_m3_f3e_u4_1_1_006": 2, "f1_92_01_02_m3_f3e_u4_1_1_009": 3, "f1_92_01_02_m3_f3e_u4_1_1_010": 3, "f1_92_01_02_m3_f3e_u4_1_2_003": 3, "f1_92_01_02_m3_f3e_u4_1_2_006": 2, "f1_92_01_02_m3_f3e_u4_1_3_003": 3, "f1_92_01_02_m3_f3e_u4_1_3_017": 4, "f1_92_01_02_m3_f3f_u4_1_1_004": 4, "f1_92_01_02_m3_f3f_u4_1_1_006": 4, "f1_92_01_02_m3_f3f_u4_1_1_007": 2, "f1_92_01_02_m3_f3f_u4_1_2_002": 3, "f1_92_01_02_m3_f3f_u4_1_2_004": 3, "f1_92_01_02_m3_f3g_u5_1_1_006": 2, "f1_92_01_02_m3_f3g_u5_1_1_010": 3, "f1_92_01_02_m3_f3g_u5_1_1_011": 4, "f1_92_01_02_m3_f3g_u5_1_2_008": 3, "f1_92_01_02_m3_f3g_u5_1_3_006": 4, "f1_92_01_02_m3_f3h_u4_1_1_005": 4, "f1_92_01_02_m3_f3h_u4_1_1_009": 3, "f1_92_01_02_m3_f3h_u4_1_1_011": 3, "f1_92_01_02_m3_f3h_u4_1_2_005": 3, "f1_92_01_02_m3_f3h_u4_1_2_010": 3, "f1_92_01_02_m3_f3h_u4_1_2_011": 3, "f1_92_01_02_m3_f3h_u4_1_3_003": 3, "f1_92_01_02_m3_f3h_u4_1_3_010": 3, "f1_92_01_02_m3_f3i_u5_1_1_002": 3, "f1_92_01_02_m3_f3i_u5_1_1_007": 4, "f1_92_01_02_m3_f3i_u5_1_1_009": 2, "f1_92_01_02_m3_f3i_u5_1_1_010": 3, "f1_92_01_02_m3_f3i_u5_1_1_015": 3, "f1_92_01_02_m3_f3i_u5_1_2_001": 2, "f1_92_01_02_m3_f3i_u5_1_2_003": 4, "f1_92_01_02_m3_f3i_u5_1_2_004": 4, "f1_92_01_02_m3_f3i_u5_1_2_005": 3, "f1_92_01_02_m3_f3i_u5_1_2_006": 4, "f1_92_01_02_m3_f3i_u5_1_2_008": 2, "f1_92_01_02_m3_f3i_u5_1_2_009": 4, "f1_92_01_02_m3_f3j_u4_1_1_005": 3, "f1_92_01_02_m3_f3j_u4_1_1_006": 4, "f1_92_01_02_m3_f3j_u4_1_1_007": 3, "f1_92_01_02_m3_f3j_u4_1_1_008": 2, "f1_92_01_02_m3_f3j_u4_1_1_009": 3, "f1_92_01_02_m3_f3j_u4_1_1_010": 2, "f1_92_01_02_m3_f3j_u4_1_2_002": 3, "f1_92_01_02_m3_f3j_u4_1_2_004": 3, "f1_92_01_02_m3_f3j_u4_1_2_008": 2, "f1_92_01_02_m3_f3j_u4_1_3_008": 4, "f1_92_01_02_m3_f3j_u4_1_3_010": 4, "f1_92_01_02_m3_f3j_u4_1_3_012": 3};
const __F1_NAMES={"f1_92_01_02_m3_f3a_u4_1_1_007": "추가 변형 f1_92_01_02_m3_f3a_u4_1_1_007", "f1_92_01_02_m3_f3a_u4_1_2_008": "추가 변형 f1_92_01_02_m3_f3a_u4_1_2_008", "f1_92_01_02_m3_f3a_u4_1_3_008": "추가 변형 f1_92_01_02_m3_f3a_u4_1_3_008", "f1_92_01_02_m3_f3b_u4_1_1_004": "추가 변형 f1_92_01_02_m3_f3b_u4_1_1_004", "f1_92_01_02_m3_f3b_u4_1_1_005": "추가 변형 f1_92_01_02_m3_f3b_u4_1_1_005", "f1_92_01_02_m3_f3b_u4_1_1_007": "추가 변형 f1_92_01_02_m3_f3b_u4_1_1_007", "f1_92_01_02_m3_f3b_u4_1_1_009": "추가 변형 f1_92_01_02_m3_f3b_u4_1_1_009", "f1_92_01_02_m3_f3b_u4_1_2_008": "추가 변형 f1_92_01_02_m3_f3b_u4_1_2_008", "f1_92_01_02_m3_f3b_u4_1_2_010": "추가 변형 f1_92_01_02_m3_f3b_u4_1_2_010", "f1_92_01_02_m3_f3c_u5_1_1_002": "추가 변형 f1_92_01_02_m3_f3c_u5_1_1_002", "f1_92_01_02_m3_f3c_u5_1_1_005": "추가 변형 f1_92_01_02_m3_f3c_u5_1_1_005", "f1_92_01_02_m3_f3c_u5_1_1_010": "추가 변형 f1_92_01_02_m3_f3c_u5_1_1_010", "f1_92_01_02_m3_f3c_u5_1_1_014": "추가 변형 f1_92_01_02_m3_f3c_u5_1_1_014", "f1_92_01_02_m3_f3c_u5_1_2_003": "추가 변형 f1_92_01_02_m3_f3c_u5_1_2_003", "f1_92_01_02_m3_f3c_u5_1_2_005": "추가 변형 f1_92_01_02_m3_f3c_u5_1_2_005", "f1_92_01_02_m3_f3c_u5_1_2_010": "추가 변형 f1_92_01_02_m3_f3c_u5_1_2_010", "f1_92_01_02_m3_f3c_u5_1_3_005": "추가 변형 f1_92_01_02_m3_f3c_u5_1_3_005", "f1_92_01_02_m3_f3c_u5_1_3_010": "추가 변형 f1_92_01_02_m3_f3c_u5_1_3_010", "f1_92_01_02_m3_f3c_u5_1_3_014": "추가 변형 f1_92_01_02_m3_f3c_u5_1_3_014", "f1_92_01_02_m3_f3d_u4_1_1_001": "추가 변형 f1_92_01_02_m3_f3d_u4_1_1_001", "f1_92_01_02_m3_f3d_u4_1_1_003": "추가 변형 f1_92_01_02_m3_f3d_u4_1_1_003", "f1_92_01_02_m3_f3d_u4_1_1_007": "추가 변형 f1_92_01_02_m3_f3d_u4_1_1_007", "f1_92_01_02_m3_f3d_u4_1_1_008": "추가 변형 f1_92_01_02_m3_f3d_u4_1_1_008", "f1_92_01_02_m3_f3d_u4_1_1_009": "추가 변형 f1_92_01_02_m3_f3d_u4_1_1_009", "f1_92_01_02_m3_f3d_u4_1_2_001": "추가 변형 f1_92_01_02_m3_f3d_u4_1_2_001", "f1_92_01_02_m3_f3d_u4_1_2_003": "추가 변형 f1_92_01_02_m3_f3d_u4_1_2_003", "f1_92_01_02_m3_f3d_u4_1_2_007": "추가 변형 f1_92_01_02_m3_f3d_u4_1_2_007", "f1_92_01_02_m3_f3d_u4_1_3_004": "추가 변형 f1_92_01_02_m3_f3d_u4_1_3_004", "f1_92_01_02_m3_f3d_u4_1_3_007": "추가 변형 f1_92_01_02_m3_f3d_u4_1_3_007", "f1_92_01_02_m3_f3d_u4_1_3_010": "추가 변형 f1_92_01_02_m3_f3d_u4_1_3_010", "f1_92_01_02_m3_f3e_u4_1_1_003": "추가 변형 f1_92_01_02_m3_f3e_u4_1_1_003", "f1_92_01_02_m3_f3e_u4_1_1_006": "추가 변형 f1_92_01_02_m3_f3e_u4_1_1_006", "f1_92_01_02_m3_f3e_u4_1_1_009": "추가 변형 f1_92_01_02_m3_f3e_u4_1_1_009", "f1_92_01_02_m3_f3e_u4_1_1_010": "추가 변형 f1_92_01_02_m3_f3e_u4_1_1_010", "f1_92_01_02_m3_f3e_u4_1_2_003": "추가 변형 f1_92_01_02_m3_f3e_u4_1_2_003", "f1_92_01_02_m3_f3e_u4_1_2_006": "추가 변형 f1_92_01_02_m3_f3e_u4_1_2_006", "f1_92_01_02_m3_f3e_u4_1_3_003": "추가 변형 f1_92_01_02_m3_f3e_u4_1_3_003", "f1_92_01_02_m3_f3e_u4_1_3_017": "추가 변형 f1_92_01_02_m3_f3e_u4_1_3_017", "f1_92_01_02_m3_f3f_u4_1_1_004": "추가 변형 f1_92_01_02_m3_f3f_u4_1_1_004", "f1_92_01_02_m3_f3f_u4_1_1_006": "추가 변형 f1_92_01_02_m3_f3f_u4_1_1_006", "f1_92_01_02_m3_f3f_u4_1_1_007": "추가 변형 f1_92_01_02_m3_f3f_u4_1_1_007", "f1_92_01_02_m3_f3f_u4_1_2_002": "추가 변형 f1_92_01_02_m3_f3f_u4_1_2_002", "f1_92_01_02_m3_f3f_u4_1_2_004": "추가 변형 f1_92_01_02_m3_f3f_u4_1_2_004", "f1_92_01_02_m3_f3g_u5_1_1_006": "추가 변형 f1_92_01_02_m3_f3g_u5_1_1_006", "f1_92_01_02_m3_f3g_u5_1_1_010": "추가 변형 f1_92_01_02_m3_f3g_u5_1_1_010", "f1_92_01_02_m3_f3g_u5_1_1_011": "추가 변형 f1_92_01_02_m3_f3g_u5_1_1_011", "f1_92_01_02_m3_f3g_u5_1_2_008": "추가 변형 f1_92_01_02_m3_f3g_u5_1_2_008", "f1_92_01_02_m3_f3g_u5_1_3_006": "추가 변형 f1_92_01_02_m3_f3g_u5_1_3_006", "f1_92_01_02_m3_f3h_u4_1_1_005": "추가 변형 f1_92_01_02_m3_f3h_u4_1_1_005", "f1_92_01_02_m3_f3h_u4_1_1_009": "추가 변형 f1_92_01_02_m3_f3h_u4_1_1_009", "f1_92_01_02_m3_f3h_u4_1_1_011": "추가 변형 f1_92_01_02_m3_f3h_u4_1_1_011", "f1_92_01_02_m3_f3h_u4_1_2_005": "추가 변형 f1_92_01_02_m3_f3h_u4_1_2_005", "f1_92_01_02_m3_f3h_u4_1_2_010": "추가 변형 f1_92_01_02_m3_f3h_u4_1_2_010", "f1_92_01_02_m3_f3h_u4_1_2_011": "추가 변형 f1_92_01_02_m3_f3h_u4_1_2_011", "f1_92_01_02_m3_f3h_u4_1_3_003": "추가 변형 f1_92_01_02_m3_f3h_u4_1_3_003", "f1_92_01_02_m3_f3h_u4_1_3_010": "추가 변형 f1_92_01_02_m3_f3h_u4_1_3_010", "f1_92_01_02_m3_f3i_u5_1_1_002": "추가 변형 f1_92_01_02_m3_f3i_u5_1_1_002", "f1_92_01_02_m3_f3i_u5_1_1_007": "추가 변형 f1_92_01_02_m3_f3i_u5_1_1_007", "f1_92_01_02_m3_f3i_u5_1_1_009": "추가 변형 f1_92_01_02_m3_f3i_u5_1_1_009", "f1_92_01_02_m3_f3i_u5_1_1_010": "추가 변형 f1_92_01_02_m3_f3i_u5_1_1_010", "f1_92_01_02_m3_f3i_u5_1_1_015": "추가 변형 f1_92_01_02_m3_f3i_u5_1_1_015", "f1_92_01_02_m3_f3i_u5_1_2_001": "추가 변형 f1_92_01_02_m3_f3i_u5_1_2_001", "f1_92_01_02_m3_f3i_u5_1_2_003": "추가 변형 f1_92_01_02_m3_f3i_u5_1_2_003", "f1_92_01_02_m3_f3i_u5_1_2_004": "추가 변형 f1_92_01_02_m3_f3i_u5_1_2_004", "f1_92_01_02_m3_f3i_u5_1_2_005": "추가 변형 f1_92_01_02_m3_f3i_u5_1_2_005", "f1_92_01_02_m3_f3i_u5_1_2_006": "추가 변형 f1_92_01_02_m3_f3i_u5_1_2_006", "f1_92_01_02_m3_f3i_u5_1_2_008": "추가 변형 f1_92_01_02_m3_f3i_u5_1_2_008", "f1_92_01_02_m3_f3i_u5_1_2_009": "추가 변형 f1_92_01_02_m3_f3i_u5_1_2_009", "f1_92_01_02_m3_f3j_u4_1_1_005": "추가 변형 f1_92_01_02_m3_f3j_u4_1_1_005", "f1_92_01_02_m3_f3j_u4_1_1_006": "추가 변형 f1_92_01_02_m3_f3j_u4_1_1_006", "f1_92_01_02_m3_f3j_u4_1_1_007": "추가 변형 f1_92_01_02_m3_f3j_u4_1_1_007", "f1_92_01_02_m3_f3j_u4_1_1_008": "추가 변형 f1_92_01_02_m3_f3j_u4_1_1_008", "f1_92_01_02_m3_f3j_u4_1_1_009": "추가 변형 f1_92_01_02_m3_f3j_u4_1_1_009", "f1_92_01_02_m3_f3j_u4_1_1_010": "추가 변형 f1_92_01_02_m3_f3j_u4_1_1_010", "f1_92_01_02_m3_f3j_u4_1_2_002": "추가 변형 f1_92_01_02_m3_f3j_u4_1_2_002", "f1_92_01_02_m3_f3j_u4_1_2_004": "추가 변형 f1_92_01_02_m3_f3j_u4_1_2_004", "f1_92_01_02_m3_f3j_u4_1_2_008": "추가 변형 f1_92_01_02_m3_f3j_u4_1_2_008", "f1_92_01_02_m3_f3j_u4_1_3_008": "추가 변형 f1_92_01_02_m3_f3j_u4_1_3_008", "f1_92_01_02_m3_f3j_u4_1_3_010": "추가 변형 f1_92_01_02_m3_f3j_u4_1_3_010", "f1_92_01_02_m3_f3j_u4_1_3_012": "추가 변형 f1_92_01_02_m3_f3j_u4_1_3_012"};
const __F1_IDS=["f1_92_01_02_m3_f3a_u4_1_1_007", "f1_92_01_02_m3_f3a_u4_1_2_008", "f1_92_01_02_m3_f3a_u4_1_3_008", "f1_92_01_02_m3_f3b_u4_1_1_004", "f1_92_01_02_m3_f3b_u4_1_1_005", "f1_92_01_02_m3_f3b_u4_1_1_007", "f1_92_01_02_m3_f3b_u4_1_1_009", "f1_92_01_02_m3_f3b_u4_1_2_008", "f1_92_01_02_m3_f3b_u4_1_2_010", "f1_92_01_02_m3_f3c_u5_1_1_002", "f1_92_01_02_m3_f3c_u5_1_1_005", "f1_92_01_02_m3_f3c_u5_1_1_010", "f1_92_01_02_m3_f3c_u5_1_1_014", "f1_92_01_02_m3_f3c_u5_1_2_003", "f1_92_01_02_m3_f3c_u5_1_2_005", "f1_92_01_02_m3_f3c_u5_1_2_010", "f1_92_01_02_m3_f3c_u5_1_3_005", "f1_92_01_02_m3_f3c_u5_1_3_010", "f1_92_01_02_m3_f3c_u5_1_3_014", "f1_92_01_02_m3_f3d_u4_1_1_001", "f1_92_01_02_m3_f3d_u4_1_1_003", "f1_92_01_02_m3_f3d_u4_1_1_007", "f1_92_01_02_m3_f3d_u4_1_1_008", "f1_92_01_02_m3_f3d_u4_1_1_009", "f1_92_01_02_m3_f3d_u4_1_2_001", "f1_92_01_02_m3_f3d_u4_1_2_003", "f1_92_01_02_m3_f3d_u4_1_2_007", "f1_92_01_02_m3_f3d_u4_1_3_004", "f1_92_01_02_m3_f3d_u4_1_3_007", "f1_92_01_02_m3_f3d_u4_1_3_010", "f1_92_01_02_m3_f3e_u4_1_1_003", "f1_92_01_02_m3_f3e_u4_1_1_006", "f1_92_01_02_m3_f3e_u4_1_1_009", "f1_92_01_02_m3_f3e_u4_1_1_010", "f1_92_01_02_m3_f3e_u4_1_2_003", "f1_92_01_02_m3_f3e_u4_1_2_006", "f1_92_01_02_m3_f3e_u4_1_3_003", "f1_92_01_02_m3_f3e_u4_1_3_017", "f1_92_01_02_m3_f3f_u4_1_1_004", "f1_92_01_02_m3_f3f_u4_1_1_006", "f1_92_01_02_m3_f3f_u4_1_1_007", "f1_92_01_02_m3_f3f_u4_1_2_002", "f1_92_01_02_m3_f3f_u4_1_2_004", "f1_92_01_02_m3_f3g_u5_1_1_006", "f1_92_01_02_m3_f3g_u5_1_1_010", "f1_92_01_02_m3_f3g_u5_1_1_011", "f1_92_01_02_m3_f3g_u5_1_2_008", "f1_92_01_02_m3_f3g_u5_1_3_006", "f1_92_01_02_m3_f3h_u4_1_1_005", "f1_92_01_02_m3_f3h_u4_1_1_009", "f1_92_01_02_m3_f3h_u4_1_1_011", "f1_92_01_02_m3_f3h_u4_1_2_005", "f1_92_01_02_m3_f3h_u4_1_2_010", "f1_92_01_02_m3_f3h_u4_1_2_011", "f1_92_01_02_m3_f3h_u4_1_3_003", "f1_92_01_02_m3_f3h_u4_1_3_010", "f1_92_01_02_m3_f3i_u5_1_1_002", "f1_92_01_02_m3_f3i_u5_1_1_007", "f1_92_01_02_m3_f3i_u5_1_1_009", "f1_92_01_02_m3_f3i_u5_1_1_010", "f1_92_01_02_m3_f3i_u5_1_1_015", "f1_92_01_02_m3_f3i_u5_1_2_001", "f1_92_01_02_m3_f3i_u5_1_2_003", "f1_92_01_02_m3_f3i_u5_1_2_004", "f1_92_01_02_m3_f3i_u5_1_2_005", "f1_92_01_02_m3_f3i_u5_1_2_006", "f1_92_01_02_m3_f3i_u5_1_2_008", "f1_92_01_02_m3_f3i_u5_1_2_009", "f1_92_01_02_m3_f3j_u4_1_1_005", "f1_92_01_02_m3_f3j_u4_1_1_006", "f1_92_01_02_m3_f3j_u4_1_1_007", "f1_92_01_02_m3_f3j_u4_1_1_008", "f1_92_01_02_m3_f3j_u4_1_1_009", "f1_92_01_02_m3_f3j_u4_1_1_010", "f1_92_01_02_m3_f3j_u4_1_2_002", "f1_92_01_02_m3_f3j_u4_1_2_004", "f1_92_01_02_m3_f3j_u4_1_2_008", "f1_92_01_02_m3_f3j_u4_1_3_008", "f1_92_01_02_m3_f3j_u4_1_3_010", "f1_92_01_02_m3_f3j_u4_1_3_012"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m3_trig",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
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
  drawIncludedArea(opts) {
    const w = opts.w || 240, h = opts.h || 185;
    const a = Number(opts.a), b = Number(opts.b), deg = Number(opts.deg);
    const isPara = !!opts.parallelogram;
    const rad = deg * Math.PI / 180;
    const ux = a, vx = b * Math.cos(rad), vy = -b * Math.sin(rad);
    const pts0 = isPara ? [[0,0],[ux,0],[ux+vx,vy],[vx,vy]] : [[0,0],[ux,0],[vx,vy]];
    const minX = Math.min(...pts0.map(p=>p[0])), maxX = Math.max(...pts0.map(p=>p[0]));
    const minY = Math.min(...pts0.map(p=>p[1])), maxY = Math.max(...pts0.map(p=>p[1]));
    const scale = Math.min((w-72)/Math.max(1,maxX-minX),(h-70)/Math.max(1,maxY-minY));
    const X = x => 38 + (x-minX)*scale, Y = y => 30 + (y-minY)*scale;
    const pts = pts0.map(p=>[X(p[0]),Y(p[1])]);
    const [A,B,C,D] = pts;
    let body = `<polygon points="${pts.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="#111" stroke-width="1.6"/>`;
    const names = isPara ? ['A','B','C','D'] : ['A','B','C'];
    pts.forEach((p,i)=>{body+=PT.dot(p[0],p[1],2.8)+PT.text(p[0]+(i===0?-10:i===2?9:8),p[1]+(i===0?10:i===1?10:-10),names[i],{fs:12});});
    body += PT.angleArc(A[0],A[1],B[0],B[1],isPara?D[0]:C[0],isPara?D[1]:C[1],20,`${deg}\u00b0`);
    const sideLabel=(p,q,txt,sign)=>{const dx=q[0]-p[0],dy=q[1]-p[1],len=Math.hypot(dx,dy)||1;return PT.text((p[0]+q[0])/2-sign*dy/len*13,(p[1]+q[1])/2+sign*dx/len*13,txt,{fs:12});};
    body+=sideLabel(A,B,String(opts.a),1)+sideLabel(A,isPara?D:C,String(opts.b),-1);
    return PT.svg(w,h,body);
  },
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
"f1_92_01_03_m3_f3a_u4_1_1_011":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3a_u4_1_1_012":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3a_u4_1_1_014":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3a_u4_1_1_015":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3a_u4_1_1_016":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3a_u4_1_1_017":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3a_u4_1_1_018":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3a_u4_1_1_019":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3a_u4_1_1_020":function() {
  const _l_res = (function() {
  const a = pick([4, 6, 8, 10, 12]);
  const b = pick([4, 6, 8, 10]);
  const isPara = randInt(0, 1) === 0;
  const area = isPara ? (a * b) / 2 : (a * b) / 4;
  const deg = 30;
  const fig = PT.drawIncludedArea({ a, b, deg, parallelogram: isPara });
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 평행사변형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`
      : `두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 삼각형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\sin 30^\\circ=\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\times ${b}\\times \\dfrac{1}{2}=${area}` : `$\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\dfrac{1}{2}=${area}`}\\text{ cm}^{2}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3a_u4_1_2_011":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3a_u4_1_2_012":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3a_u4_1_2_014":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3a_u4_1_2_015":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3a_u4_1_2_017":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3a_u4_1_2_019":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3a_u4_1_3_011":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3a_u4_1_3_014":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3a_u4_1_3_015":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3a_u4_1_3_016":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3a_u4_1_3_017":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3a_u4_1_3_019":function() {
  const _l_res = (function() {
  const a = pick([4, 6, 8, 10, 12]);
  const b = pick([4, 6, 8, 10]);
  const isPara = randInt(0, 1) === 0;
  const area = isPara ? (a * b) / 2 : (a * b) / 4;
  const deg = 30;
  const fig = PT.drawIncludedArea({ a, b, deg, parallelogram: isPara });
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 평행사변형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`
      : `두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 삼각형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\sin 30^\\circ=\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\times ${b}\\times \\dfrac{1}{2}=${area}` : `$\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\dfrac{1}{2}=${area}`}\\text{ cm}^{2}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3b_u4_1_1_012":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3b_u4_1_1_013":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3b_u4_1_1_017":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3b_u4_1_1_018":function() {
  const _l_res = (function() {
  const a = pick([4, 6, 8, 10, 12]);
  const b = pick([4, 6, 8, 10]);
  const isPara = randInt(0, 1) === 0;
  const area = isPara ? (a * b) / 2 : (a * b) / 4;
  const deg = 30;
  const fig = PT.drawIncludedArea({ a, b, deg, parallelogram: isPara });
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 평행사변형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`
      : `두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 삼각형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\sin 30^\\circ=\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\times ${b}\\times \\dfrac{1}{2}=${area}` : `$\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\dfrac{1}{2}=${area}`}\\text{ cm}^{2}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3b_u4_1_1_019":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3b_u4_1_2_011":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3b_u4_1_2_012":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3b_u4_1_2_017":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3b_u4_1_2_018":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3b_u4_1_2_019":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3b_u4_1_2_020":function() {
  const _l_res = (function() {
  const a = pick([4, 6, 8, 10, 12]);
  const b = pick([4, 6, 8, 10]);
  const isPara = randInt(0, 1) === 0;
  const area = isPara ? (a * b) / 2 : (a * b) / 4;
  const deg = 30;
  const fig = PT.drawIncludedArea({ a, b, deg, parallelogram: isPara });
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 평행사변형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`
      : `두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 삼각형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\sin 30^\\circ=\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\times ${b}\\times \\dfrac{1}{2}=${area}` : `$\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\dfrac{1}{2}=${area}`}\\text{ cm}^{2}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3b_u4_1_3_006":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3b_u4_1_3_009":function() {
  const _l_res = (function() {
  const a = pick([4, 6, 8, 10, 12]);
  const b = pick([4, 6, 8, 10]);
  const isPara = randInt(0, 1) === 0;
  const area = isPara ? (a * b) / 2 : (a * b) / 4;
  const deg = 30;
  const fig = PT.drawIncludedArea({ a, b, deg, parallelogram: isPara });
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 평행사변형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`
      : `두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 삼각형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\sin 30^\\circ=\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\times ${b}\\times \\dfrac{1}{2}=${area}` : `$\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\dfrac{1}{2}=${area}`}\\text{ cm}^{2}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3b_u4_1_3_012":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3b_u4_1_3_013":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3b_u4_1_3_014":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3b_u4_1_3_015":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3b_u4_1_3_016":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3b_u4_1_3_018":function() {
  const _l_res = (function() {
  const a = pick([4, 6, 8, 10, 12]);
  const b = pick([4, 6, 8, 10]);
  const isPara = randInt(0, 1) === 0;
  const area = isPara ? (a * b) / 2 : (a * b) / 4;
  const deg = 30;
  const fig = PT.drawIncludedArea({ a, b, deg, parallelogram: isPara });
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 평행사변형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`
      : `두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 삼각형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\sin 30^\\circ=\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\times ${b}\\times \\dfrac{1}{2}=${area}` : `$\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\dfrac{1}{2}=${area}`}\\text{ cm}^{2}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3b_u4_1_3_019":function() {
  const _l_res = (function() {
  const a = pick([4, 6, 8, 10, 12]);
  const b = pick([4, 6, 8, 10]);
  const isPara = randInt(0, 1) === 0;
  const area = isPara ? (a * b) / 2 : (a * b) / 4;
  const deg = 30;
  const fig = PT.drawIncludedArea({ a, b, deg, parallelogram: isPara });
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 평행사변형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`
      : `두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 삼각형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\sin 30^\\circ=\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\times ${b}\\times \\dfrac{1}{2}=${area}` : `$\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\dfrac{1}{2}=${area}`}\\text{ cm}^{2}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3b_u4_1_3_020":function() {
  const _l_res = (function() {
  const a = pick([4, 6, 8, 10, 12]);
  const b = pick([4, 6, 8, 10]);
  const isPara = randInt(0, 1) === 0;
  const area = isPara ? (a * b) / 2 : (a * b) / 4;
  const deg = 30;
  const fig = PT.drawIncludedArea({ a, b, deg, parallelogram: isPara });
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 평행사변형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`
      : `두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 삼각형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\sin 30^\\circ=\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\times ${b}\\times \\dfrac{1}{2}=${area}` : `$\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\dfrac{1}{2}=${area}`}\\text{ cm}^{2}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3c_u5_1_1_004":function() {
  const _l_res = (function() {
  const a = pick([4, 6, 8, 10, 12]);
  const b = pick([4, 6, 8, 10]);
  const isPara = randInt(0, 1) === 0;
  const area = isPara ? (a * b) / 2 : (a * b) / 4;
  const deg = 30;
  const fig = PT.drawIncludedArea({ a, b, deg, parallelogram: isPara });
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 평행사변형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`
      : `두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 삼각형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\sin 30^\\circ=\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\times ${b}\\times \\dfrac{1}{2}=${area}` : `$\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\dfrac{1}{2}=${area}`}\\text{ cm}^{2}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3c_u5_1_1_016":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3c_u5_1_1_018":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3c_u5_1_1_019":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3c_u5_1_1_020":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3c_u5_1_2_015":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3c_u5_1_2_016":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3c_u5_1_2_019":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3c_u5_1_3_002":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3c_u5_1_3_016":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3c_u5_1_3_017":function() {
  const _l_res = (function() {
  const a = pick([4, 6, 8, 10, 12]);
  const b = pick([4, 6, 8, 10]);
  const isPara = randInt(0, 1) === 0;
  const area = isPara ? (a * b) / 2 : (a * b) / 4;
  const deg = 30;
  const fig = PT.drawIncludedArea({ a, b, deg, parallelogram: isPara });
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 평행사변형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`
      : `두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 삼각형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\sin 30^\\circ=\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\times ${b}\\times \\dfrac{1}{2}=${area}` : `$\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\dfrac{1}{2}=${area}`}\\text{ cm}^{2}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3d_u4_1_1_012":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3d_u4_1_1_013":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3d_u4_1_1_014":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3d_u4_1_1_018":function() {
  const _l_res = (function() {
  const a = pick([4, 6, 8, 10, 12]);
  const b = pick([4, 6, 8, 10]);
  const isPara = randInt(0, 1) === 0;
  const area = isPara ? (a * b) / 2 : (a * b) / 4;
  const deg = 30;
  const fig = PT.drawIncludedArea({ a, b, deg, parallelogram: isPara });
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 평행사변형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`
      : `두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 삼각형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\sin 30^\\circ=\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\times ${b}\\times \\dfrac{1}{2}=${area}` : `$\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\dfrac{1}{2}=${area}`}\\text{ cm}^{2}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3d_u4_1_1_019":function() {
  const _l_res = (function() {
  const a = pick([4, 6, 8, 10, 12]);
  const b = pick([4, 6, 8, 10]);
  const isPara = randInt(0, 1) === 0;
  const area = isPara ? (a * b) / 2 : (a * b) / 4;
  const deg = 30;
  const fig = PT.drawIncludedArea({ a, b, deg, parallelogram: isPara });
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 평행사변형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`
      : `두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 삼각형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\sin 30^\\circ=\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\times ${b}\\times \\dfrac{1}{2}=${area}` : `$\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\dfrac{1}{2}=${area}`}\\text{ cm}^{2}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3d_u4_1_2_012":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3d_u4_1_2_014":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3d_u4_1_2_017":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3d_u4_1_2_018":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3d_u4_1_2_019":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3d_u4_1_3_002":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3d_u4_1_3_011":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3d_u4_1_3_013":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3d_u4_1_3_014":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3d_u4_1_3_017":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3d_u4_1_3_019":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3d_u4_1_3_020":function() {
  const _l_res = (function() {
  const a = pick([4, 6, 8, 10, 12]);
  const b = pick([4, 6, 8, 10]);
  const isPara = randInt(0, 1) === 0;
  const area = isPara ? (a * b) / 2 : (a * b) / 4;
  const deg = 30;
  const fig = PT.drawIncludedArea({ a, b, deg, parallelogram: isPara });
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 평행사변형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`
      : `두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 삼각형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\sin 30^\\circ=\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\times ${b}\\times \\dfrac{1}{2}=${area}` : `$\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\dfrac{1}{2}=${area}`}\\text{ cm}^{2}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3e_u4_1_1_011":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3e_u4_1_1_012":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3e_u4_1_1_013":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3e_u4_1_1_016":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3e_u4_1_1_017":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3e_u4_1_1_018":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3e_u4_1_1_020":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3e_u4_1_2_004":function() {
  const _l_res = (function() {
  const a = pick([4, 6, 8, 10, 12]);
  const b = pick([4, 6, 8, 10]);
  const isPara = randInt(0, 1) === 0;
  const area = isPara ? (a * b) / 2 : (a * b) / 4;
  const deg = 30;
  const fig = PT.drawIncludedArea({ a, b, deg, parallelogram: isPara });
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 평행사변형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`
      : `두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 삼각형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\sin 30^\\circ=\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\times ${b}\\times \\dfrac{1}{2}=${area}` : `$\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\dfrac{1}{2}=${area}`}\\text{ cm}^{2}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3e_u4_1_2_014":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3e_u4_1_2_015":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3e_u4_1_2_017":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3e_u4_1_2_018":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3e_u4_1_2_019":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3e_u4_1_3_009":function() {
  const _l_res = (function() {
  const a = pick([4, 6, 8, 10, 12]);
  const b = pick([4, 6, 8, 10]);
  const isPara = randInt(0, 1) === 0;
  const area = isPara ? (a * b) / 2 : (a * b) / 4;
  const deg = 30;
  const fig = PT.drawIncludedArea({ a, b, deg, parallelogram: isPara });
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 평행사변형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`
      : `두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 삼각형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\sin 30^\\circ=\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\times ${b}\\times \\dfrac{1}{2}=${area}` : `$\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\dfrac{1}{2}=${area}`}\\text{ cm}^{2}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3e_u4_1_3_014":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3e_u4_1_3_020":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3f_u4_1_1_010":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3f_u4_1_1_012":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3f_u4_1_1_017":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3f_u4_1_2_010":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3f_u4_1_2_011":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3f_u4_1_2_012":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3f_u4_1_2_017":function() {
  const _l_res = (function() {
  const a = pick([4, 6, 8, 10, 12]);
  const b = pick([4, 6, 8, 10]);
  const isPara = randInt(0, 1) === 0;
  const area = isPara ? (a * b) / 2 : (a * b) / 4;
  const deg = 30;
  const fig = PT.drawIncludedArea({ a, b, deg, parallelogram: isPara });
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 평행사변형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`
      : `두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 삼각형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\sin 30^\\circ=\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\times ${b}\\times \\dfrac{1}{2}=${area}` : `$\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\dfrac{1}{2}=${area}`}\\text{ cm}^{2}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3f_u4_1_2_019":function() {
  const _l_res = (function() {
  const a = pick([4, 6, 8, 10, 12]);
  const b = pick([4, 6, 8, 10]);
  const isPara = randInt(0, 1) === 0;
  const area = isPara ? (a * b) / 2 : (a * b) / 4;
  const deg = 30;
  const fig = PT.drawIncludedArea({ a, b, deg, parallelogram: isPara });
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 평행사변형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`
      : `두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 삼각형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\sin 30^\\circ=\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\times ${b}\\times \\dfrac{1}{2}=${area}` : `$\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\dfrac{1}{2}=${area}`}\\text{ cm}^{2}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3f_u4_1_2_020":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3f_u4_1_3_012":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3f_u4_1_3_016":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3f_u4_1_3_020":function() {
  const _l_res = (function() {
  const a = pick([4, 6, 8, 10, 12]);
  const b = pick([4, 6, 8, 10]);
  const isPara = randInt(0, 1) === 0;
  const area = isPara ? (a * b) / 2 : (a * b) / 4;
  const deg = 30;
  const fig = PT.drawIncludedArea({ a, b, deg, parallelogram: isPara });
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 평행사변형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`
      : `두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 삼각형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\sin 30^\\circ=\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\times ${b}\\times \\dfrac{1}{2}=${area}` : `$\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\dfrac{1}{2}=${area}`}\\text{ cm}^{2}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3g_u5_1_1_012":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3g_u5_1_1_017":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3g_u5_1_1_020":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3g_u5_1_2_002":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3g_u5_1_2_018":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3g_u5_1_2_019":function() {
  const _l_res = (function() {
  const a = pick([4, 6, 8, 10, 12]);
  const b = pick([4, 6, 8, 10]);
  const isPara = randInt(0, 1) === 0;
  const area = isPara ? (a * b) / 2 : (a * b) / 4;
  const deg = 30;
  const fig = PT.drawIncludedArea({ a, b, deg, parallelogram: isPara });
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 평행사변형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`
      : `두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 삼각형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\sin 30^\\circ=\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\times ${b}\\times \\dfrac{1}{2}=${area}` : `$\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\dfrac{1}{2}=${area}`}\\text{ cm}^{2}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3g_u5_1_2_020":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3g_u5_1_3_016":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3g_u5_1_3_020":function() {
  const _l_res = (function() {
  const a = pick([4, 6, 8, 10, 12]);
  const b = pick([4, 6, 8, 10]);
  const isPara = randInt(0, 1) === 0;
  const area = isPara ? (a * b) / 2 : (a * b) / 4;
  const deg = 30;
  const fig = PT.drawIncludedArea({ a, b, deg, parallelogram: isPara });
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 평행사변형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`
      : `두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 삼각형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\sin 30^\\circ=\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\times ${b}\\times \\dfrac{1}{2}=${area}` : `$\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\dfrac{1}{2}=${area}`}\\text{ cm}^{2}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3h_u4_1_1_014":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3h_u4_1_1_015":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3h_u4_1_1_017":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3h_u4_1_1_018":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3h_u4_1_2_014":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3h_u4_1_2_015":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3h_u4_1_3_017":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3h_u4_1_3_018":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3h_u4_1_3_019":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3i_u5_1_1_012":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3i_u5_1_1_013":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3i_u5_1_1_014":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3i_u5_1_1_016":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3i_u5_1_1_018":function() {
  const _l_res = (function() {
  const a = pick([4, 6, 8, 10, 12]);
  const b = pick([4, 6, 8, 10]);
  const isPara = randInt(0, 1) === 0;
  const area = isPara ? (a * b) / 2 : (a * b) / 4;
  const deg = 30;
  const fig = PT.drawIncludedArea({ a, b, deg, parallelogram: isPara });
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 평행사변형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`
      : `두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 삼각형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\sin 30^\\circ=\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\times ${b}\\times \\dfrac{1}{2}=${area}` : `$\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\dfrac{1}{2}=${area}`}\\text{ cm}^{2}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3i_u5_1_2_011":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3i_u5_1_2_012":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3i_u5_1_2_013":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3i_u5_1_2_017":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3i_u5_1_2_018":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3i_u5_1_2_019":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3i_u5_1_2_020":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3i_u5_1_3_003":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3i_u5_1_3_015":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3i_u5_1_3_017":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3i_u5_1_3_020":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3j_u4_1_1_011":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3j_u4_1_1_012":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3j_u4_1_1_013":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3j_u4_1_1_014":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '전봇대', '건물', '등대']);
  const base = pick([6, 8, 10, 12, 15, 20]);
  const deg = pick([30, 45, 60]);
  const ansExpr = deg === 45 ? `$${base}\\text{ m}$` : (deg === 60 ? `$${base}\\sqrt{3}\\text{ m}$` : `$\\dfrac{${base}\\sqrt{3}}{3}\\text{ m}$`);
  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });
  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\sqrt{2}\\text{ m}$`, `$${base*2}\\text{ m}$`, `$${Math.floor(base/2)}\\sqrt{3}\\text{ m}$`, `$${base+4}\\text{ m}$`]);
  return {
    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\circ$일 때, ${obj}의 높이를 고르시오.`,
    choices,
    answer,
    solution: `$\\overline{BC}=${base}\\tan ${deg}^\\circ$이므로 높이는 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3j_u4_1_1_017":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3j_u4_1_1_020":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3j_u4_1_2_011":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3j_u4_1_2_013":function() {
  const _l_res = (function() {
  const obj = pick(['나무', '건물', '깃대', '탑']);
  const base = randInt(8, 25);
  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });
  return {
    stem: `다음 그림과 같이 ${obj}에서 $${base}\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\circ$일 때, ${obj}의 높이가 몇 $\\text{m}$인지 구하시오.`,
    choices: [],
    answer: String(base),
    solution: `$\\overline{BC}=${base}\\tan 45^\\circ=${base}\\times 1=${base}\\text{ (m)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3j_u4_1_2_017":function() {
  const _l_res = (function() {
  const a = pick([4, 6, 8, 10, 12]);
  const b = pick([4, 6, 8, 10]);
  const isPara = randInt(0, 1) === 0;
  const area = isPara ? (a * b) / 2 : (a * b) / 4;
  const deg = 30;
  const fig = PT.drawIncludedArea({ a, b, deg, parallelogram: isPara });
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 평행사변형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`
      : `두 변의 길이가 각각 $${a}\\text{ cm}$, $${b}\\text{ cm}$이고 그 끼인각의 크기가 $30^\\circ$인 삼각형의 넓이가 몇 $\\text{cm}^{2}$인지 구하시오.`,
    choices: [],
    answer: String(area),
    solution: `$\\sin 30^\\circ=\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\times ${b}\\times \\dfrac{1}{2}=${area}` : `$\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\dfrac{1}{2}=${area}`}\\text{ cm}^{2}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_92_01_03_m3_f3j_u4_1_3_018":function() {
  const _l_res = (function() {
  const a = randInt(4, 10);
  const b = randInt(4, 10);
  const ang = pick([30, 45, 60]);
  const isPara = randInt(0, 1) === 0;
  const sinMap = { 30: ['1', 2, ''], 45: ['\\sqrt{2}', 2, '\\sqrt{2}'], 60: ['\\sqrt{3}', 2, '\\sqrt{3}'] };
  const num = isPara ? a * b : (a * b);
  const den = isPara ? 2 : 4;
  const radStr = ang === 30 ? '' : (ang === 45 ? '\\sqrt{2}' : '\\sqrt{3}');
  const g = gcd(num, den);
  const n2 = num / g, d2 = den / g;
  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;
  const ansExpr = `$${ansStr}$`;
  const fig = PT.drawIncludedArea({ a, b, deg: ang, parallelogram: isPara });
  const distractors = [1, 2, 3, 4].map(k => {
    const n = n2 + k;
    const value = d2 === 1 ? `${n}${radStr}` : `\\dfrac{${n}${radStr}}{${d2}}`;
    return `$${value}$`;
  });
  const { choices, answer } = makeChoices(ansExpr, distractors);
  return {
    stem: isPara
      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 평행사변형의 넓이를 고르시오.`
      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,
    choices,
    answer,
    solution: isPara
      ? `평행사변형의 넓이는 $${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`
      : `삼각형의 넓이는 $\\dfrac{1}{2}\\times ${a}\\times ${b}\\times \\sin ${ang}^\\circ=${ansStr}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_92_01_03_m3_f3a_u4_1_1_011": 3, "f1_92_01_03_m3_f3a_u4_1_1_012": 3, "f1_92_01_03_m3_f3a_u4_1_1_014": 4, "f1_92_01_03_m3_f3a_u4_1_1_015": 4, "f1_92_01_03_m3_f3a_u4_1_1_016": 3, "f1_92_01_03_m3_f3a_u4_1_1_017": 3, "f1_92_01_03_m3_f3a_u4_1_1_018": 3, "f1_92_01_03_m3_f3a_u4_1_1_019": 4, "f1_92_01_03_m3_f3a_u4_1_1_020": 4, "f1_92_01_03_m3_f3a_u4_1_2_011": 3, "f1_92_01_03_m3_f3a_u4_1_2_012": 3, "f1_92_01_03_m3_f3a_u4_1_2_014": 3, "f1_92_01_03_m3_f3a_u4_1_2_015": 4, "f1_92_01_03_m3_f3a_u4_1_2_017": 4, "f1_92_01_03_m3_f3a_u4_1_2_019": 3, "f1_92_01_03_m3_f3a_u4_1_3_011": 3, "f1_92_01_03_m3_f3a_u4_1_3_014": 4, "f1_92_01_03_m3_f3a_u4_1_3_015": 3, "f1_92_01_03_m3_f3a_u4_1_3_016": 4, "f1_92_01_03_m3_f3a_u4_1_3_017": 4, "f1_92_01_03_m3_f3a_u4_1_3_019": 4, "f1_92_01_03_m3_f3b_u4_1_1_012": 3, "f1_92_01_03_m3_f3b_u4_1_1_013": 3, "f1_92_01_03_m3_f3b_u4_1_1_017": 3, "f1_92_01_03_m3_f3b_u4_1_1_018": 4, "f1_92_01_03_m3_f3b_u4_1_1_019": 4, "f1_92_01_03_m3_f3b_u4_1_2_011": 3, "f1_92_01_03_m3_f3b_u4_1_2_012": 4, "f1_92_01_03_m3_f3b_u4_1_2_017": 3, "f1_92_01_03_m3_f3b_u4_1_2_018": 4, "f1_92_01_03_m3_f3b_u4_1_2_019": 3, "f1_92_01_03_m3_f3b_u4_1_2_020": 4, "f1_92_01_03_m3_f3b_u4_1_3_006": 4, "f1_92_01_03_m3_f3b_u4_1_3_009": 3, "f1_92_01_03_m3_f3b_u4_1_3_012": 4, "f1_92_01_03_m3_f3b_u4_1_3_013": 4, "f1_92_01_03_m3_f3b_u4_1_3_014": 3, "f1_92_01_03_m3_f3b_u4_1_3_015": 3, "f1_92_01_03_m3_f3b_u4_1_3_016": 3, "f1_92_01_03_m3_f3b_u4_1_3_018": 3, "f1_92_01_03_m3_f3b_u4_1_3_019": 4, "f1_92_01_03_m3_f3b_u4_1_3_020": 4, "f1_92_01_03_m3_f3c_u5_1_1_004": 4, "f1_92_01_03_m3_f3c_u5_1_1_016": 3, "f1_92_01_03_m3_f3c_u5_1_1_018": 4, "f1_92_01_03_m3_f3c_u5_1_1_019": 3, "f1_92_01_03_m3_f3c_u5_1_1_020": 4, "f1_92_01_03_m3_f3c_u5_1_2_015": 4, "f1_92_01_03_m3_f3c_u5_1_2_016": 4, "f1_92_01_03_m3_f3c_u5_1_2_019": 3, "f1_92_01_03_m3_f3c_u5_1_3_002": 3, "f1_92_01_03_m3_f3c_u5_1_3_016": 4, "f1_92_01_03_m3_f3c_u5_1_3_017": 4, "f1_92_01_03_m3_f3d_u4_1_1_012": 3, "f1_92_01_03_m3_f3d_u4_1_1_013": 4, "f1_92_01_03_m3_f3d_u4_1_1_014": 4, "f1_92_01_03_m3_f3d_u4_1_1_018": 3, "f1_92_01_03_m3_f3d_u4_1_1_019": 3, "f1_92_01_03_m3_f3d_u4_1_2_012": 3, "f1_92_01_03_m3_f3d_u4_1_2_014": 4, "f1_92_01_03_m3_f3d_u4_1_2_017": 4, "f1_92_01_03_m3_f3d_u4_1_2_018": 4, "f1_92_01_03_m3_f3d_u4_1_2_019": 3, "f1_92_01_03_m3_f3d_u4_1_3_002": 3, "f1_92_01_03_m3_f3d_u4_1_3_011": 2, "f1_92_01_03_m3_f3d_u4_1_3_013": 4, "f1_92_01_03_m3_f3d_u4_1_3_014": 4, "f1_92_01_03_m3_f3d_u4_1_3_017": 4, "f1_92_01_03_m3_f3d_u4_1_3_019": 3, "f1_92_01_03_m3_f3d_u4_1_3_020": 4, "f1_92_01_03_m3_f3e_u4_1_1_011": 3, "f1_92_01_03_m3_f3e_u4_1_1_012": 4, "f1_92_01_03_m3_f3e_u4_1_1_013": 4, "f1_92_01_03_m3_f3e_u4_1_1_016": 4, "f1_92_01_03_m3_f3e_u4_1_1_017": 4, "f1_92_01_03_m3_f3e_u4_1_1_018": 3, "f1_92_01_03_m3_f3e_u4_1_1_020": 3, "f1_92_01_03_m3_f3e_u4_1_2_004": 3, "f1_92_01_03_m3_f3e_u4_1_2_014": 4, "f1_92_01_03_m3_f3e_u4_1_2_015": 4, "f1_92_01_03_m3_f3e_u4_1_2_017": 3, "f1_92_01_03_m3_f3e_u4_1_2_018": 3, "f1_92_01_03_m3_f3e_u4_1_2_019": 4, "f1_92_01_03_m3_f3e_u4_1_3_009": 4, "f1_92_01_03_m3_f3e_u4_1_3_014": 4, "f1_92_01_03_m3_f3e_u4_1_3_020": 4, "f1_92_01_03_m3_f3f_u4_1_1_010": 3, "f1_92_01_03_m3_f3f_u4_1_1_012": 4, "f1_92_01_03_m3_f3f_u4_1_1_017": 3, "f1_92_01_03_m3_f3f_u4_1_2_010": 4, "f1_92_01_03_m3_f3f_u4_1_2_011": 4, "f1_92_01_03_m3_f3f_u4_1_2_012": 4, "f1_92_01_03_m3_f3f_u4_1_2_017": 4, "f1_92_01_03_m3_f3f_u4_1_2_019": 4, "f1_92_01_03_m3_f3f_u4_1_2_020": 4, "f1_92_01_03_m3_f3f_u4_1_3_012": 4, "f1_92_01_03_m3_f3f_u4_1_3_016": 4, "f1_92_01_03_m3_f3f_u4_1_3_020": 4, "f1_92_01_03_m3_f3g_u5_1_1_012": 4, "f1_92_01_03_m3_f3g_u5_1_1_017": 4, "f1_92_01_03_m3_f3g_u5_1_1_020": 4, "f1_92_01_03_m3_f3g_u5_1_2_002": 3, "f1_92_01_03_m3_f3g_u5_1_2_018": 4, "f1_92_01_03_m3_f3g_u5_1_2_019": 4, "f1_92_01_03_m3_f3g_u5_1_2_020": 4, "f1_92_01_03_m3_f3g_u5_1_3_016": 4, "f1_92_01_03_m3_f3g_u5_1_3_020": 4, "f1_92_01_03_m3_f3h_u4_1_1_014": 3, "f1_92_01_03_m3_f3h_u4_1_1_015": 4, "f1_92_01_03_m3_f3h_u4_1_1_017": 3, "f1_92_01_03_m3_f3h_u4_1_1_018": 4, "f1_92_01_03_m3_f3h_u4_1_2_014": 3, "f1_92_01_03_m3_f3h_u4_1_2_015": 4, "f1_92_01_03_m3_f3h_u4_1_3_017": 3, "f1_92_01_03_m3_f3h_u4_1_3_018": 4, "f1_92_01_03_m3_f3h_u4_1_3_019": 4, "f1_92_01_03_m3_f3i_u5_1_1_012": 4, "f1_92_01_03_m3_f3i_u5_1_1_013": 3, "f1_92_01_03_m3_f3i_u5_1_1_014": 4, "f1_92_01_03_m3_f3i_u5_1_1_016": 4, "f1_92_01_03_m3_f3i_u5_1_1_018": 4, "f1_92_01_03_m3_f3i_u5_1_2_011": 4, "f1_92_01_03_m3_f3i_u5_1_2_012": 4, "f1_92_01_03_m3_f3i_u5_1_2_013": 4, "f1_92_01_03_m3_f3i_u5_1_2_017": 3, "f1_92_01_03_m3_f3i_u5_1_2_018": 4, "f1_92_01_03_m3_f3i_u5_1_2_019": 4, "f1_92_01_03_m3_f3i_u5_1_2_020": 3, "f1_92_01_03_m3_f3i_u5_1_3_003": 3, "f1_92_01_03_m3_f3i_u5_1_3_015": 4, "f1_92_01_03_m3_f3i_u5_1_3_017": 4, "f1_92_01_03_m3_f3i_u5_1_3_020": 4, "f1_92_01_03_m3_f3j_u4_1_1_011": 3, "f1_92_01_03_m3_f3j_u4_1_1_012": 4, "f1_92_01_03_m3_f3j_u4_1_1_013": 4, "f1_92_01_03_m3_f3j_u4_1_1_014": 4, "f1_92_01_03_m3_f3j_u4_1_1_017": 3, "f1_92_01_03_m3_f3j_u4_1_1_020": 4, "f1_92_01_03_m3_f3j_u4_1_2_011": 3, "f1_92_01_03_m3_f3j_u4_1_2_013": 4, "f1_92_01_03_m3_f3j_u4_1_2_017": 4, "f1_92_01_03_m3_f3j_u4_1_3_018": 4};
const __F1_NAMES={"f1_92_01_03_m3_f3a_u4_1_1_011": "추가 변형 f1_92_01_03_m3_f3a_u4_1_1_011", "f1_92_01_03_m3_f3a_u4_1_1_012": "추가 변형 f1_92_01_03_m3_f3a_u4_1_1_012", "f1_92_01_03_m3_f3a_u4_1_1_014": "추가 변형 f1_92_01_03_m3_f3a_u4_1_1_014", "f1_92_01_03_m3_f3a_u4_1_1_015": "추가 변형 f1_92_01_03_m3_f3a_u4_1_1_015", "f1_92_01_03_m3_f3a_u4_1_1_016": "추가 변형 f1_92_01_03_m3_f3a_u4_1_1_016", "f1_92_01_03_m3_f3a_u4_1_1_017": "추가 변형 f1_92_01_03_m3_f3a_u4_1_1_017", "f1_92_01_03_m3_f3a_u4_1_1_018": "추가 변형 f1_92_01_03_m3_f3a_u4_1_1_018", "f1_92_01_03_m3_f3a_u4_1_1_019": "추가 변형 f1_92_01_03_m3_f3a_u4_1_1_019", "f1_92_01_03_m3_f3a_u4_1_1_020": "추가 변형 f1_92_01_03_m3_f3a_u4_1_1_020", "f1_92_01_03_m3_f3a_u4_1_2_011": "추가 변형 f1_92_01_03_m3_f3a_u4_1_2_011", "f1_92_01_03_m3_f3a_u4_1_2_012": "추가 변형 f1_92_01_03_m3_f3a_u4_1_2_012", "f1_92_01_03_m3_f3a_u4_1_2_014": "추가 변형 f1_92_01_03_m3_f3a_u4_1_2_014", "f1_92_01_03_m3_f3a_u4_1_2_015": "추가 변형 f1_92_01_03_m3_f3a_u4_1_2_015", "f1_92_01_03_m3_f3a_u4_1_2_017": "추가 변형 f1_92_01_03_m3_f3a_u4_1_2_017", "f1_92_01_03_m3_f3a_u4_1_2_019": "추가 변형 f1_92_01_03_m3_f3a_u4_1_2_019", "f1_92_01_03_m3_f3a_u4_1_3_011": "추가 변형 f1_92_01_03_m3_f3a_u4_1_3_011", "f1_92_01_03_m3_f3a_u4_1_3_014": "추가 변형 f1_92_01_03_m3_f3a_u4_1_3_014", "f1_92_01_03_m3_f3a_u4_1_3_015": "추가 변형 f1_92_01_03_m3_f3a_u4_1_3_015", "f1_92_01_03_m3_f3a_u4_1_3_016": "추가 변형 f1_92_01_03_m3_f3a_u4_1_3_016", "f1_92_01_03_m3_f3a_u4_1_3_017": "추가 변형 f1_92_01_03_m3_f3a_u4_1_3_017", "f1_92_01_03_m3_f3a_u4_1_3_019": "추가 변형 f1_92_01_03_m3_f3a_u4_1_3_019", "f1_92_01_03_m3_f3b_u4_1_1_012": "추가 변형 f1_92_01_03_m3_f3b_u4_1_1_012", "f1_92_01_03_m3_f3b_u4_1_1_013": "추가 변형 f1_92_01_03_m3_f3b_u4_1_1_013", "f1_92_01_03_m3_f3b_u4_1_1_017": "추가 변형 f1_92_01_03_m3_f3b_u4_1_1_017", "f1_92_01_03_m3_f3b_u4_1_1_018": "추가 변형 f1_92_01_03_m3_f3b_u4_1_1_018", "f1_92_01_03_m3_f3b_u4_1_1_019": "추가 변형 f1_92_01_03_m3_f3b_u4_1_1_019", "f1_92_01_03_m3_f3b_u4_1_2_011": "추가 변형 f1_92_01_03_m3_f3b_u4_1_2_011", "f1_92_01_03_m3_f3b_u4_1_2_012": "추가 변형 f1_92_01_03_m3_f3b_u4_1_2_012", "f1_92_01_03_m3_f3b_u4_1_2_017": "추가 변형 f1_92_01_03_m3_f3b_u4_1_2_017", "f1_92_01_03_m3_f3b_u4_1_2_018": "추가 변형 f1_92_01_03_m3_f3b_u4_1_2_018", "f1_92_01_03_m3_f3b_u4_1_2_019": "추가 변형 f1_92_01_03_m3_f3b_u4_1_2_019", "f1_92_01_03_m3_f3b_u4_1_2_020": "추가 변형 f1_92_01_03_m3_f3b_u4_1_2_020", "f1_92_01_03_m3_f3b_u4_1_3_006": "추가 변형 f1_92_01_03_m3_f3b_u4_1_3_006", "f1_92_01_03_m3_f3b_u4_1_3_009": "추가 변형 f1_92_01_03_m3_f3b_u4_1_3_009", "f1_92_01_03_m3_f3b_u4_1_3_012": "추가 변형 f1_92_01_03_m3_f3b_u4_1_3_012", "f1_92_01_03_m3_f3b_u4_1_3_013": "추가 변형 f1_92_01_03_m3_f3b_u4_1_3_013", "f1_92_01_03_m3_f3b_u4_1_3_014": "추가 변형 f1_92_01_03_m3_f3b_u4_1_3_014", "f1_92_01_03_m3_f3b_u4_1_3_015": "추가 변형 f1_92_01_03_m3_f3b_u4_1_3_015", "f1_92_01_03_m3_f3b_u4_1_3_016": "추가 변형 f1_92_01_03_m3_f3b_u4_1_3_016", "f1_92_01_03_m3_f3b_u4_1_3_018": "추가 변형 f1_92_01_03_m3_f3b_u4_1_3_018", "f1_92_01_03_m3_f3b_u4_1_3_019": "추가 변형 f1_92_01_03_m3_f3b_u4_1_3_019", "f1_92_01_03_m3_f3b_u4_1_3_020": "추가 변형 f1_92_01_03_m3_f3b_u4_1_3_020", "f1_92_01_03_m3_f3c_u5_1_1_004": "추가 변형 f1_92_01_03_m3_f3c_u5_1_1_004", "f1_92_01_03_m3_f3c_u5_1_1_016": "추가 변형 f1_92_01_03_m3_f3c_u5_1_1_016", "f1_92_01_03_m3_f3c_u5_1_1_018": "추가 변형 f1_92_01_03_m3_f3c_u5_1_1_018", "f1_92_01_03_m3_f3c_u5_1_1_019": "추가 변형 f1_92_01_03_m3_f3c_u5_1_1_019", "f1_92_01_03_m3_f3c_u5_1_1_020": "추가 변형 f1_92_01_03_m3_f3c_u5_1_1_020", "f1_92_01_03_m3_f3c_u5_1_2_015": "추가 변형 f1_92_01_03_m3_f3c_u5_1_2_015", "f1_92_01_03_m3_f3c_u5_1_2_016": "추가 변형 f1_92_01_03_m3_f3c_u5_1_2_016", "f1_92_01_03_m3_f3c_u5_1_2_019": "추가 변형 f1_92_01_03_m3_f3c_u5_1_2_019", "f1_92_01_03_m3_f3c_u5_1_3_002": "추가 변형 f1_92_01_03_m3_f3c_u5_1_3_002", "f1_92_01_03_m3_f3c_u5_1_3_016": "추가 변형 f1_92_01_03_m3_f3c_u5_1_3_016", "f1_92_01_03_m3_f3c_u5_1_3_017": "추가 변형 f1_92_01_03_m3_f3c_u5_1_3_017", "f1_92_01_03_m3_f3d_u4_1_1_012": "추가 변형 f1_92_01_03_m3_f3d_u4_1_1_012", "f1_92_01_03_m3_f3d_u4_1_1_013": "추가 변형 f1_92_01_03_m3_f3d_u4_1_1_013", "f1_92_01_03_m3_f3d_u4_1_1_014": "추가 변형 f1_92_01_03_m3_f3d_u4_1_1_014", "f1_92_01_03_m3_f3d_u4_1_1_018": "추가 변형 f1_92_01_03_m3_f3d_u4_1_1_018", "f1_92_01_03_m3_f3d_u4_1_1_019": "추가 변형 f1_92_01_03_m3_f3d_u4_1_1_019", "f1_92_01_03_m3_f3d_u4_1_2_012": "추가 변형 f1_92_01_03_m3_f3d_u4_1_2_012", "f1_92_01_03_m3_f3d_u4_1_2_014": "추가 변형 f1_92_01_03_m3_f3d_u4_1_2_014", "f1_92_01_03_m3_f3d_u4_1_2_017": "추가 변형 f1_92_01_03_m3_f3d_u4_1_2_017", "f1_92_01_03_m3_f3d_u4_1_2_018": "추가 변형 f1_92_01_03_m3_f3d_u4_1_2_018", "f1_92_01_03_m3_f3d_u4_1_2_019": "추가 변형 f1_92_01_03_m3_f3d_u4_1_2_019", "f1_92_01_03_m3_f3d_u4_1_3_002": "추가 변형 f1_92_01_03_m3_f3d_u4_1_3_002", "f1_92_01_03_m3_f3d_u4_1_3_011": "추가 변형 f1_92_01_03_m3_f3d_u4_1_3_011", "f1_92_01_03_m3_f3d_u4_1_3_013": "추가 변형 f1_92_01_03_m3_f3d_u4_1_3_013", "f1_92_01_03_m3_f3d_u4_1_3_014": "추가 변형 f1_92_01_03_m3_f3d_u4_1_3_014", "f1_92_01_03_m3_f3d_u4_1_3_017": "추가 변형 f1_92_01_03_m3_f3d_u4_1_3_017", "f1_92_01_03_m3_f3d_u4_1_3_019": "추가 변형 f1_92_01_03_m3_f3d_u4_1_3_019", "f1_92_01_03_m3_f3d_u4_1_3_020": "추가 변형 f1_92_01_03_m3_f3d_u4_1_3_020", "f1_92_01_03_m3_f3e_u4_1_1_011": "추가 변형 f1_92_01_03_m3_f3e_u4_1_1_011", "f1_92_01_03_m3_f3e_u4_1_1_012": "추가 변형 f1_92_01_03_m3_f3e_u4_1_1_012", "f1_92_01_03_m3_f3e_u4_1_1_013": "추가 변형 f1_92_01_03_m3_f3e_u4_1_1_013", "f1_92_01_03_m3_f3e_u4_1_1_016": "추가 변형 f1_92_01_03_m3_f3e_u4_1_1_016", "f1_92_01_03_m3_f3e_u4_1_1_017": "추가 변형 f1_92_01_03_m3_f3e_u4_1_1_017", "f1_92_01_03_m3_f3e_u4_1_1_018": "추가 변형 f1_92_01_03_m3_f3e_u4_1_1_018", "f1_92_01_03_m3_f3e_u4_1_1_020": "추가 변형 f1_92_01_03_m3_f3e_u4_1_1_020", "f1_92_01_03_m3_f3e_u4_1_2_004": "추가 변형 f1_92_01_03_m3_f3e_u4_1_2_004", "f1_92_01_03_m3_f3e_u4_1_2_014": "추가 변형 f1_92_01_03_m3_f3e_u4_1_2_014", "f1_92_01_03_m3_f3e_u4_1_2_015": "추가 변형 f1_92_01_03_m3_f3e_u4_1_2_015", "f1_92_01_03_m3_f3e_u4_1_2_017": "추가 변형 f1_92_01_03_m3_f3e_u4_1_2_017", "f1_92_01_03_m3_f3e_u4_1_2_018": "추가 변형 f1_92_01_03_m3_f3e_u4_1_2_018", "f1_92_01_03_m3_f3e_u4_1_2_019": "추가 변형 f1_92_01_03_m3_f3e_u4_1_2_019", "f1_92_01_03_m3_f3e_u4_1_3_009": "추가 변형 f1_92_01_03_m3_f3e_u4_1_3_009", "f1_92_01_03_m3_f3e_u4_1_3_014": "추가 변형 f1_92_01_03_m3_f3e_u4_1_3_014", "f1_92_01_03_m3_f3e_u4_1_3_020": "추가 변형 f1_92_01_03_m3_f3e_u4_1_3_020", "f1_92_01_03_m3_f3f_u4_1_1_010": "추가 변형 f1_92_01_03_m3_f3f_u4_1_1_010", "f1_92_01_03_m3_f3f_u4_1_1_012": "추가 변형 f1_92_01_03_m3_f3f_u4_1_1_012", "f1_92_01_03_m3_f3f_u4_1_1_017": "추가 변형 f1_92_01_03_m3_f3f_u4_1_1_017", "f1_92_01_03_m3_f3f_u4_1_2_010": "추가 변형 f1_92_01_03_m3_f3f_u4_1_2_010", "f1_92_01_03_m3_f3f_u4_1_2_011": "추가 변형 f1_92_01_03_m3_f3f_u4_1_2_011", "f1_92_01_03_m3_f3f_u4_1_2_012": "추가 변형 f1_92_01_03_m3_f3f_u4_1_2_012", "f1_92_01_03_m3_f3f_u4_1_2_017": "추가 변형 f1_92_01_03_m3_f3f_u4_1_2_017", "f1_92_01_03_m3_f3f_u4_1_2_019": "추가 변형 f1_92_01_03_m3_f3f_u4_1_2_019", "f1_92_01_03_m3_f3f_u4_1_2_020": "추가 변형 f1_92_01_03_m3_f3f_u4_1_2_020", "f1_92_01_03_m3_f3f_u4_1_3_012": "추가 변형 f1_92_01_03_m3_f3f_u4_1_3_012", "f1_92_01_03_m3_f3f_u4_1_3_016": "추가 변형 f1_92_01_03_m3_f3f_u4_1_3_016", "f1_92_01_03_m3_f3f_u4_1_3_020": "추가 변형 f1_92_01_03_m3_f3f_u4_1_3_020", "f1_92_01_03_m3_f3g_u5_1_1_012": "추가 변형 f1_92_01_03_m3_f3g_u5_1_1_012", "f1_92_01_03_m3_f3g_u5_1_1_017": "추가 변형 f1_92_01_03_m3_f3g_u5_1_1_017", "f1_92_01_03_m3_f3g_u5_1_1_020": "추가 변형 f1_92_01_03_m3_f3g_u5_1_1_020", "f1_92_01_03_m3_f3g_u5_1_2_002": "추가 변형 f1_92_01_03_m3_f3g_u5_1_2_002", "f1_92_01_03_m3_f3g_u5_1_2_018": "추가 변형 f1_92_01_03_m3_f3g_u5_1_2_018", "f1_92_01_03_m3_f3g_u5_1_2_019": "추가 변형 f1_92_01_03_m3_f3g_u5_1_2_019", "f1_92_01_03_m3_f3g_u5_1_2_020": "추가 변형 f1_92_01_03_m3_f3g_u5_1_2_020", "f1_92_01_03_m3_f3g_u5_1_3_016": "추가 변형 f1_92_01_03_m3_f3g_u5_1_3_016", "f1_92_01_03_m3_f3g_u5_1_3_020": "추가 변형 f1_92_01_03_m3_f3g_u5_1_3_020", "f1_92_01_03_m3_f3h_u4_1_1_014": "추가 변형 f1_92_01_03_m3_f3h_u4_1_1_014", "f1_92_01_03_m3_f3h_u4_1_1_015": "추가 변형 f1_92_01_03_m3_f3h_u4_1_1_015", "f1_92_01_03_m3_f3h_u4_1_1_017": "추가 변형 f1_92_01_03_m3_f3h_u4_1_1_017", "f1_92_01_03_m3_f3h_u4_1_1_018": "추가 변형 f1_92_01_03_m3_f3h_u4_1_1_018", "f1_92_01_03_m3_f3h_u4_1_2_014": "추가 변형 f1_92_01_03_m3_f3h_u4_1_2_014", "f1_92_01_03_m3_f3h_u4_1_2_015": "추가 변형 f1_92_01_03_m3_f3h_u4_1_2_015", "f1_92_01_03_m3_f3h_u4_1_3_017": "추가 변형 f1_92_01_03_m3_f3h_u4_1_3_017", "f1_92_01_03_m3_f3h_u4_1_3_018": "추가 변형 f1_92_01_03_m3_f3h_u4_1_3_018", "f1_92_01_03_m3_f3h_u4_1_3_019": "추가 변형 f1_92_01_03_m3_f3h_u4_1_3_019", "f1_92_01_03_m3_f3i_u5_1_1_012": "추가 변형 f1_92_01_03_m3_f3i_u5_1_1_012", "f1_92_01_03_m3_f3i_u5_1_1_013": "추가 변형 f1_92_01_03_m3_f3i_u5_1_1_013", "f1_92_01_03_m3_f3i_u5_1_1_014": "추가 변형 f1_92_01_03_m3_f3i_u5_1_1_014", "f1_92_01_03_m3_f3i_u5_1_1_016": "추가 변형 f1_92_01_03_m3_f3i_u5_1_1_016", "f1_92_01_03_m3_f3i_u5_1_1_018": "추가 변형 f1_92_01_03_m3_f3i_u5_1_1_018", "f1_92_01_03_m3_f3i_u5_1_2_011": "추가 변형 f1_92_01_03_m3_f3i_u5_1_2_011", "f1_92_01_03_m3_f3i_u5_1_2_012": "추가 변형 f1_92_01_03_m3_f3i_u5_1_2_012", "f1_92_01_03_m3_f3i_u5_1_2_013": "추가 변형 f1_92_01_03_m3_f3i_u5_1_2_013", "f1_92_01_03_m3_f3i_u5_1_2_017": "추가 변형 f1_92_01_03_m3_f3i_u5_1_2_017", "f1_92_01_03_m3_f3i_u5_1_2_018": "추가 변형 f1_92_01_03_m3_f3i_u5_1_2_018", "f1_92_01_03_m3_f3i_u5_1_2_019": "추가 변형 f1_92_01_03_m3_f3i_u5_1_2_019", "f1_92_01_03_m3_f3i_u5_1_2_020": "추가 변형 f1_92_01_03_m3_f3i_u5_1_2_020", "f1_92_01_03_m3_f3i_u5_1_3_003": "추가 변형 f1_92_01_03_m3_f3i_u5_1_3_003", "f1_92_01_03_m3_f3i_u5_1_3_015": "추가 변형 f1_92_01_03_m3_f3i_u5_1_3_015", "f1_92_01_03_m3_f3i_u5_1_3_017": "추가 변형 f1_92_01_03_m3_f3i_u5_1_3_017", "f1_92_01_03_m3_f3i_u5_1_3_020": "추가 변형 f1_92_01_03_m3_f3i_u5_1_3_020", "f1_92_01_03_m3_f3j_u4_1_1_011": "추가 변형 f1_92_01_03_m3_f3j_u4_1_1_011", "f1_92_01_03_m3_f3j_u4_1_1_012": "추가 변형 f1_92_01_03_m3_f3j_u4_1_1_012", "f1_92_01_03_m3_f3j_u4_1_1_013": "추가 변형 f1_92_01_03_m3_f3j_u4_1_1_013", "f1_92_01_03_m3_f3j_u4_1_1_014": "추가 변형 f1_92_01_03_m3_f3j_u4_1_1_014", "f1_92_01_03_m3_f3j_u4_1_1_017": "추가 변형 f1_92_01_03_m3_f3j_u4_1_1_017", "f1_92_01_03_m3_f3j_u4_1_1_020": "추가 변형 f1_92_01_03_m3_f3j_u4_1_1_020", "f1_92_01_03_m3_f3j_u4_1_2_011": "추가 변형 f1_92_01_03_m3_f3j_u4_1_2_011", "f1_92_01_03_m3_f3j_u4_1_2_013": "추가 변형 f1_92_01_03_m3_f3j_u4_1_2_013", "f1_92_01_03_m3_f3j_u4_1_2_017": "추가 변형 f1_92_01_03_m3_f3j_u4_1_2_017", "f1_92_01_03_m3_f3j_u4_1_3_018": "추가 변형 f1_92_01_03_m3_f3j_u4_1_3_018"};
const __F1_IDS=["f1_92_01_03_m3_f3a_u4_1_1_011", "f1_92_01_03_m3_f3a_u4_1_1_012", "f1_92_01_03_m3_f3a_u4_1_1_014", "f1_92_01_03_m3_f3a_u4_1_1_015", "f1_92_01_03_m3_f3a_u4_1_1_016", "f1_92_01_03_m3_f3a_u4_1_1_017", "f1_92_01_03_m3_f3a_u4_1_1_018", "f1_92_01_03_m3_f3a_u4_1_1_019", "f1_92_01_03_m3_f3a_u4_1_1_020", "f1_92_01_03_m3_f3a_u4_1_2_011", "f1_92_01_03_m3_f3a_u4_1_2_012", "f1_92_01_03_m3_f3a_u4_1_2_014", "f1_92_01_03_m3_f3a_u4_1_2_015", "f1_92_01_03_m3_f3a_u4_1_2_017", "f1_92_01_03_m3_f3a_u4_1_2_019", "f1_92_01_03_m3_f3a_u4_1_3_011", "f1_92_01_03_m3_f3a_u4_1_3_014", "f1_92_01_03_m3_f3a_u4_1_3_015", "f1_92_01_03_m3_f3a_u4_1_3_016", "f1_92_01_03_m3_f3a_u4_1_3_017", "f1_92_01_03_m3_f3a_u4_1_3_019", "f1_92_01_03_m3_f3b_u4_1_1_012", "f1_92_01_03_m3_f3b_u4_1_1_013", "f1_92_01_03_m3_f3b_u4_1_1_017", "f1_92_01_03_m3_f3b_u4_1_1_018", "f1_92_01_03_m3_f3b_u4_1_1_019", "f1_92_01_03_m3_f3b_u4_1_2_011", "f1_92_01_03_m3_f3b_u4_1_2_012", "f1_92_01_03_m3_f3b_u4_1_2_017", "f1_92_01_03_m3_f3b_u4_1_2_018", "f1_92_01_03_m3_f3b_u4_1_2_019", "f1_92_01_03_m3_f3b_u4_1_2_020", "f1_92_01_03_m3_f3b_u4_1_3_006", "f1_92_01_03_m3_f3b_u4_1_3_009", "f1_92_01_03_m3_f3b_u4_1_3_012", "f1_92_01_03_m3_f3b_u4_1_3_013", "f1_92_01_03_m3_f3b_u4_1_3_014", "f1_92_01_03_m3_f3b_u4_1_3_015", "f1_92_01_03_m3_f3b_u4_1_3_016", "f1_92_01_03_m3_f3b_u4_1_3_018", "f1_92_01_03_m3_f3b_u4_1_3_019", "f1_92_01_03_m3_f3b_u4_1_3_020", "f1_92_01_03_m3_f3c_u5_1_1_004", "f1_92_01_03_m3_f3c_u5_1_1_016", "f1_92_01_03_m3_f3c_u5_1_1_018", "f1_92_01_03_m3_f3c_u5_1_1_019", "f1_92_01_03_m3_f3c_u5_1_1_020", "f1_92_01_03_m3_f3c_u5_1_2_015", "f1_92_01_03_m3_f3c_u5_1_2_016", "f1_92_01_03_m3_f3c_u5_1_2_019", "f1_92_01_03_m3_f3c_u5_1_3_002", "f1_92_01_03_m3_f3c_u5_1_3_016", "f1_92_01_03_m3_f3c_u5_1_3_017", "f1_92_01_03_m3_f3d_u4_1_1_012", "f1_92_01_03_m3_f3d_u4_1_1_013", "f1_92_01_03_m3_f3d_u4_1_1_014", "f1_92_01_03_m3_f3d_u4_1_1_018", "f1_92_01_03_m3_f3d_u4_1_1_019", "f1_92_01_03_m3_f3d_u4_1_2_012", "f1_92_01_03_m3_f3d_u4_1_2_014", "f1_92_01_03_m3_f3d_u4_1_2_017", "f1_92_01_03_m3_f3d_u4_1_2_018", "f1_92_01_03_m3_f3d_u4_1_2_019", "f1_92_01_03_m3_f3d_u4_1_3_002", "f1_92_01_03_m3_f3d_u4_1_3_011", "f1_92_01_03_m3_f3d_u4_1_3_013", "f1_92_01_03_m3_f3d_u4_1_3_014", "f1_92_01_03_m3_f3d_u4_1_3_017", "f1_92_01_03_m3_f3d_u4_1_3_019", "f1_92_01_03_m3_f3d_u4_1_3_020", "f1_92_01_03_m3_f3e_u4_1_1_011", "f1_92_01_03_m3_f3e_u4_1_1_012", "f1_92_01_03_m3_f3e_u4_1_1_013", "f1_92_01_03_m3_f3e_u4_1_1_016", "f1_92_01_03_m3_f3e_u4_1_1_017", "f1_92_01_03_m3_f3e_u4_1_1_018", "f1_92_01_03_m3_f3e_u4_1_1_020", "f1_92_01_03_m3_f3e_u4_1_2_004", "f1_92_01_03_m3_f3e_u4_1_2_014", "f1_92_01_03_m3_f3e_u4_1_2_015", "f1_92_01_03_m3_f3e_u4_1_2_017", "f1_92_01_03_m3_f3e_u4_1_2_018", "f1_92_01_03_m3_f3e_u4_1_2_019", "f1_92_01_03_m3_f3e_u4_1_3_009", "f1_92_01_03_m3_f3e_u4_1_3_014", "f1_92_01_03_m3_f3e_u4_1_3_020", "f1_92_01_03_m3_f3f_u4_1_1_010", "f1_92_01_03_m3_f3f_u4_1_1_012", "f1_92_01_03_m3_f3f_u4_1_1_017", "f1_92_01_03_m3_f3f_u4_1_2_010", "f1_92_01_03_m3_f3f_u4_1_2_011", "f1_92_01_03_m3_f3f_u4_1_2_012", "f1_92_01_03_m3_f3f_u4_1_2_017", "f1_92_01_03_m3_f3f_u4_1_2_019", "f1_92_01_03_m3_f3f_u4_1_2_020", "f1_92_01_03_m3_f3f_u4_1_3_012", "f1_92_01_03_m3_f3f_u4_1_3_016", "f1_92_01_03_m3_f3f_u4_1_3_020", "f1_92_01_03_m3_f3g_u5_1_1_012", "f1_92_01_03_m3_f3g_u5_1_1_017", "f1_92_01_03_m3_f3g_u5_1_1_020", "f1_92_01_03_m3_f3g_u5_1_2_002", "f1_92_01_03_m3_f3g_u5_1_2_018", "f1_92_01_03_m3_f3g_u5_1_2_019", "f1_92_01_03_m3_f3g_u5_1_2_020", "f1_92_01_03_m3_f3g_u5_1_3_016", "f1_92_01_03_m3_f3g_u5_1_3_020", "f1_92_01_03_m3_f3h_u4_1_1_014", "f1_92_01_03_m3_f3h_u4_1_1_015", "f1_92_01_03_m3_f3h_u4_1_1_017", "f1_92_01_03_m3_f3h_u4_1_1_018", "f1_92_01_03_m3_f3h_u4_1_2_014", "f1_92_01_03_m3_f3h_u4_1_2_015", "f1_92_01_03_m3_f3h_u4_1_3_017", "f1_92_01_03_m3_f3h_u4_1_3_018", "f1_92_01_03_m3_f3h_u4_1_3_019", "f1_92_01_03_m3_f3i_u5_1_1_012", "f1_92_01_03_m3_f3i_u5_1_1_013", "f1_92_01_03_m3_f3i_u5_1_1_014", "f1_92_01_03_m3_f3i_u5_1_1_016", "f1_92_01_03_m3_f3i_u5_1_1_018", "f1_92_01_03_m3_f3i_u5_1_2_011", "f1_92_01_03_m3_f3i_u5_1_2_012", "f1_92_01_03_m3_f3i_u5_1_2_013", "f1_92_01_03_m3_f3i_u5_1_2_017", "f1_92_01_03_m3_f3i_u5_1_2_018", "f1_92_01_03_m3_f3i_u5_1_2_019", "f1_92_01_03_m3_f3i_u5_1_2_020", "f1_92_01_03_m3_f3i_u5_1_3_003", "f1_92_01_03_m3_f3i_u5_1_3_015", "f1_92_01_03_m3_f3i_u5_1_3_017", "f1_92_01_03_m3_f3i_u5_1_3_020", "f1_92_01_03_m3_f3j_u4_1_1_011", "f1_92_01_03_m3_f3j_u4_1_1_012", "f1_92_01_03_m3_f3j_u4_1_1_013", "f1_92_01_03_m3_f3j_u4_1_1_014", "f1_92_01_03_m3_f3j_u4_1_1_017", "f1_92_01_03_m3_f3j_u4_1_1_020", "f1_92_01_03_m3_f3j_u4_1_2_011", "f1_92_01_03_m3_f3j_u4_1_2_013", "f1_92_01_03_m3_f3j_u4_1_2_017", "f1_92_01_03_m3_f3j_u4_1_3_018"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m3_trig",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();

})(R,H);
})(REGISTER,H);

/* TASK_F9_ATTACH_BEGIN */
(()=>{const P="middle_code_4627afea00f8c7f6f2eb",A=window.TASK_CODE_PARTS&&window.TASK_CODE_PARTS[P];if(!A)throw Error('middle shared code not loaded: '+P);try{new Function('REGISTER',A.join(''))(REGISTER);}finally{delete window.TASK_CODE_PARTS[P];}})();
/* TASK_F9_ATTACH_END */

// ==BLOCK C3-시작==
// dynamic class adapter
(function(REGISTER){
  const __source=(window.__FC3_HELPERS||Object.create(null))["e80de24801c756ff647018241c37e3cbc7e1732566a1f0cb53442ae5568430f6"];if(typeof __source!=="string")throw Error("shared helper missing");
  const __entries = {"fc3_1":"return (function() {\n  const _l_res = (function() {\n  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];\n  const [a, b, c] = pick(triples);\n  const deg = Math.atan2(a, b) * 180 / Math.PI;\n  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });\n  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);\n  let label = '', val = '';\n  if (target === 'sinA') { label = '\\\\sin A'; val = frac(a, c); }\n  else if (target === 'cosA') { label = '\\\\cos A'; val = frac(b, c); }\n  else if (target === 'tanA') { label = '\\\\tan A'; val = frac(a, b); }\n  else if (target === 'sinB') { label = '\\\\sin B'; val = frac(b, c); }\n  else { label = '\\\\cos B'; val = frac(a, c); }\n  const ansExpr = `$${val}$`;\n  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];\n  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));\n  return {\n    stem: `다음 그림의 직각삼각형 $ABC$($\\\\angle C=90^\\\\circ$)에서 $${label}$의 값을 고르시오.`,\n    choices,\n    answer,\n    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_2":"return (function() {\n  const _l_res = (function() {\n  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];\n  const [a, b, c] = pick(triples);\n  const fnName = pick(['\\\\sin', '\\\\cos', '\\\\tan']);\n  const deg = Math.atan2(a, b) * 180 / Math.PI;\n  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });\n  let valStr = '';\n  if (fnName === '\\\\sin') valStr = frac(a, c);\n  else if (fnName === '\\\\cos') valStr = frac(b, c);\n  else valStr = frac(a, b);\n  const ansExpr = `$${valStr}$`;\n  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];\n  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));\n  return {\n    stem: `다음 그림의 직각삼각형 $ABC$($\\\\angle C=90^\\\\circ$)에서 $${fnName} A$의 값을 고르시오.`,\n    choices,\n    answer,\n    solution: `직각삼각형 $ABC$에서 $\\\\overline{AB}=${c}$, $\\\\overline{BC}=${a}$, $\\\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_3":"return (function() {\n  const _l_res = (function() {\n  const triples = [[3,4,5],[5,12,13],[8,15,17]];\n  const k = randInt(1, 3);\n  const [a0, b0, c0] = pick(triples);\n  const a = a0 * k, b = b0 * k, c = c0 * k;\n  const deg = Math.atan2(a, b) * 180 / Math.PI;\n  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });\n  const ask = pick(['sum', 'diff']);\n  const ans = ask === 'sum' ? a + b + c : c;\n  return {\n    stem: ask === 'sum'\n      ? `다음 그림의 직각삼각형 $ABC$($\\\\angle C=90^\\\\circ$)에서 $\\\\overline{AC}=${b}$, $\\\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`\n      : `다음 그림의 직각삼각형 $ABC$($\\\\angle C=90^\\\\circ$)에서 $\\\\overline{AC}=${b}$, $\\\\overline{BC}=${a}$일 때, 빗변 $\\\\overline{AB}$의 길이를 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `피타고라스 정리로 $\\\\overline{AB}=\\\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_5":"return (function() {\n  const _l_res = (function() {\n  const triples = [[3,4,5],[5,12,13],[8,15,17]];\n  const k = randInt(1, 3);\n  const [a0, b0, c0] = pick(triples);\n  const a = a0 * k, b = b0 * k, c = c0 * k;\n  const deg = Math.atan2(a, b) * 180 / Math.PI;\n  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: '?', angleA: 'A' });\n  const ask = pick(['sum', 'diff']);\n  const ans = ask === 'sum' ? a + b + c : c;\n  return {\n    stem: ask === 'sum'\n      ? `다음 그림의 직각삼각형 $ABC$($\\\\angle C=90^\\\\circ$)에서 $\\\\overline{AC}=${b}$, $\\\\overline{BC}=${a}$일 때, 삼각형 $ABC$의 둘레의 길이를 구하시오.`\n      : `다음 그림의 직각삼각형 $ABC$($\\\\angle C=90^\\\\circ$)에서 $\\\\overline{AC}=${b}$, $\\\\overline{BC}=${a}$일 때, 빗변 $\\\\overline{AB}$의 길이를 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `피타고라스 정리로 $\\\\overline{AB}=\\\\sqrt{${b}^{2}+${a}^{2}}=${c}$이다. ${ask === 'sum' ? `따라서 둘레는 $${a}+${b}+${c}=${ans}$이다.` : ''}`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_8":"return (function() {\n  const _l_res = (function() {\n  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];\n  const [a, b, c] = pick(triples);\n  const fnName = pick(['\\\\sin', '\\\\cos', '\\\\tan']);\n  const deg = Math.atan2(a, b) * 180 / Math.PI;\n  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });\n  let valStr = '';\n  if (fnName === '\\\\sin') valStr = frac(a, c);\n  else if (fnName === '\\\\cos') valStr = frac(b, c);\n  else valStr = frac(a, b);\n  const ansExpr = `$${valStr}$`;\n  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];\n  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));\n  return {\n    stem: `다음 그림의 직각삼각형 $ABC$($\\\\angle C=90^\\\\circ$)에서 $${fnName} A$의 값을 고르시오.`,\n    choices,\n    answer,\n    solution: `직각삼각형 $ABC$에서 $\\\\overline{AB}=${c}$, $\\\\overline{BC}=${a}$, $\\\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_11":"return (function() {\n  const _l_res = (function() {\n  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];\n  const k = randInt(1, 3);\n  const [a0, b0, c0] = pick(triples);\n  const a = a0 * k, b = b0 * k, c = c0 * k;\n  const deg = Math.atan2(a, b) * 180 / Math.PI;\n  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });\n  return {\n    stem: `다음 그림의 직각삼각형 $ABC$($\\\\angle C=90^\\\\circ$)에서 $\\\\overline{AC}=${b}\\\\text{ cm}$, $\\\\overline{AB}=${c}\\\\text{ cm}$일 때, $\\\\overline{BC}$의 길이가 몇 $\\\\text{cm}$인지 구하시오.`,\n    choices: [],\n    answer: String(a),\n    solution: `피타고라스 정리에 의해 $\\\\overline{BC}=\\\\sqrt{${c}^{2}-${b}^{2}}=\\\\sqrt{${c*c - b*b}}=${a}\\\\text{ (cm)}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_13":"return (function() {\n  const _l_res = (function() {\n  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[10,24,26]];\n  const [a, b, c] = pick(triples);\n  const fnName = pick(['\\\\sin', '\\\\cos', '\\\\tan']);\n  const deg = Math.atan2(a, b) * 180 / Math.PI;\n  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });\n  let valStr = '';\n  if (fnName === '\\\\sin') valStr = frac(a, c);\n  else if (fnName === '\\\\cos') valStr = frac(b, c);\n  else valStr = frac(a, b);\n  const ansExpr = `$${valStr}$`;\n  const pool = [`$${frac(b, c)}$`, `$${frac(a, c)}$`, `$${frac(a, b)}$`, `$${frac(b, a)}$`, `$${frac(c, a)}$`, `$${frac(c, b)}$`];\n  const { choices, answer } = makeChoices(ansExpr, pool.filter(x => x !== ansExpr));\n  return {\n    stem: `다음 그림의 직각삼각형 $ABC$($\\\\angle C=90^\\\\circ$)에서 $${fnName} A$의 값을 고르시오.`,\n    choices,\n    answer,\n    solution: `직각삼각형 $ABC$에서 $\\\\overline{AB}=${c}$, $\\\\overline{BC}=${a}$, $\\\\overline{AC}=${b}$이므로 $${fnName} A=${valStr}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_21":"return (function() {\n  const _l_res = (function() {\n  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];\n  const k = randInt(1, 3);\n  const [a0, b0, c0] = pick(triples);\n  const a = a0 * k, b = b0 * k, c = c0 * k;\n  const deg = Math.atan2(a, b) * 180 / Math.PI;\n  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: 'x', abLabel: String(c), angleA: 'A' });\n  return {\n    stem: `다음 그림의 직각삼각형 $ABC$($\\\\angle C=90^\\\\circ$)에서 $\\\\overline{AC}=${b}\\\\text{ cm}$, $\\\\overline{AB}=${c}\\\\text{ cm}$일 때, $\\\\overline{BC}$의 길이가 몇 $\\\\text{cm}$인지 구하시오.`,\n    choices: [],\n    answer: String(a),\n    solution: `피타고라스 정리에 의해 $\\\\overline{BC}=\\\\sqrt{${c}^{2}-${b}^{2}}=\\\\sqrt{${c*c - b*b}}=${a}\\\\text{ (cm)}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_23":"return (function() {\n  const _l_res = (function() {\n  const triples = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]];\n  const [a, b, c] = pick(triples);\n  const deg = Math.atan2(a, b) * 180 / Math.PI;\n  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), bcLabel: String(a), abLabel: String(c), angleA: 'A' });\n  const target = pick(['sinA', 'cosA', 'tanA', 'sinB', 'cosB']);\n  let label = '', val = '';\n  if (target === 'sinA') { label = '\\\\sin A'; val = frac(a, c); }\n  else if (target === 'cosA') { label = '\\\\cos A'; val = frac(b, c); }\n  else if (target === 'tanA') { label = '\\\\tan A'; val = frac(a, b); }\n  else if (target === 'sinB') { label = '\\\\sin B'; val = frac(b, c); }\n  else { label = '\\\\cos B'; val = frac(a, c); }\n  const ansExpr = `$${val}$`;\n  const cands = [`$${frac(a,c)}$`, `$${frac(b,c)}$`, `$${frac(a,b)}$`, `$${frac(b,a)}$`, `$${frac(c,a)}$`, `$${frac(c,b)}$`];\n  const { choices, answer } = makeChoices(ansExpr, cands.filter(x => x !== ansExpr));\n  return {\n    stem: `다음 그림의 직각삼각형 $ABC$($\\\\angle C=90^\\\\circ$)에서 $${label}$의 값을 고르시오.`,\n    choices,\n    answer,\n    solution: `직각삼각형 $ABC$의 세 변의 길이가 $${a}, ${b}, ${c}$이므로 삼각비의 정의에 의해 $${label}=${val}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_195":"return (function() {\n  const _l_res = (function() {\n  const cases = [\n    { stem: `$\\\\sin 30^\\\\circ + \\\\cos 60^\\\\circ$`, ans: `$1$`, sol: `$\\\\sin 30^\\\\circ=\\\\dfrac{1}{2}$, $\\\\cos 60^\\\\circ=\\\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\\\dfrac{1}{2}$`, `$\\\\sqrt{3}$`, `$2$`] },\n    { stem: `$\\\\sin 60^\\\\circ \\\\times \\\\tan 30^\\\\circ$`, ans: `$\\\\dfrac{1}{2}$`, sol: `$\\\\dfrac{\\\\sqrt{3}}{2}\\\\times\\\\dfrac{\\\\sqrt{3}}{3}=\\\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\\\dfrac{\\\\sqrt{3}}{2}$`, `$\\\\dfrac{3}{2}$`, `$2$`] },\n    { stem: `$\\\\tan 45^\\\\circ + \\\\sin 90^\\\\circ - \\\\cos 0^\\\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\\\dfrac{1}{2}$`] },\n    { stem: `$\\\\cos 30^\\\\circ \\\\times \\\\tan 60^\\\\circ$`, ans: `$\\\\dfrac{3}{2}$`, sol: `$\\\\dfrac{\\\\sqrt{3}}{2}\\\\times\\\\sqrt{3}=\\\\dfrac{3}{2}$이다.`, dist: [`$\\\\dfrac{1}{2}$`, `$1$`, `$\\\\sqrt{3}$`, `$3$`] },\n    { stem: `$2\\\\sin 45^\\\\circ \\\\times \\\\cos 45^\\\\circ$`, ans: `$1$`, sol: `$2\\\\times\\\\dfrac{\\\\sqrt{2}}{2}\\\\times\\\\dfrac{\\\\sqrt{2}}{2}=1$이다.`, dist: [`$\\\\dfrac{1}{2}$`, `$\\\\sqrt{2}$`, `$2$`, `$0$`] }\n  ];\n  const c = pick(cases);\n  const k = randInt(1, 4);\n  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);\n  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\\\dfrac{${k}}{2}$`];\n  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);\n  return {\n    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,\n    choices,\n    answer,\n    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_196":"return (function() {\n  const _l_res = (function() {\n  const cases = [\n    { stem: `$\\\\sin 30^\\\\circ + \\\\cos 60^\\\\circ$`, ans: `$1$`, sol: `$\\\\sin 30^\\\\circ=\\\\dfrac{1}{2}$, $\\\\cos 60^\\\\circ=\\\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\\\dfrac{1}{2}$`, `$\\\\sqrt{3}$`, `$2$`] },\n    { stem: `$\\\\sin 60^\\\\circ \\\\times \\\\tan 30^\\\\circ$`, ans: `$\\\\dfrac{1}{2}$`, sol: `$\\\\dfrac{\\\\sqrt{3}}{2}\\\\times\\\\dfrac{\\\\sqrt{3}}{3}=\\\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\\\dfrac{\\\\sqrt{3}}{2}$`, `$\\\\dfrac{3}{2}$`, `$2$`] },\n    { stem: `$\\\\tan 45^\\\\circ + \\\\sin 90^\\\\circ - \\\\cos 0^\\\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\\\dfrac{1}{2}$`] },\n    { stem: `$\\\\cos 30^\\\\circ \\\\times \\\\tan 60^\\\\circ$`, ans: `$\\\\dfrac{3}{2}$`, sol: `$\\\\dfrac{\\\\sqrt{3}}{2}\\\\times\\\\sqrt{3}=\\\\dfrac{3}{2}$이다.`, dist: [`$\\\\dfrac{1}{2}$`, `$1$`, `$\\\\sqrt{3}$`, `$3$`] },\n    { stem: `$2\\\\sin 45^\\\\circ \\\\times \\\\cos 45^\\\\circ$`, ans: `$1$`, sol: `$2\\\\times\\\\dfrac{\\\\sqrt{2}}{2}\\\\times\\\\dfrac{\\\\sqrt{2}}{2}=1$이다.`, dist: [`$\\\\dfrac{1}{2}$`, `$\\\\sqrt{2}$`, `$2$`, `$0$`] }\n  ];\n  const c = pick(cases);\n  const k = randInt(1, 4);\n  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);\n  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\\\dfrac{${k}}{2}$`];\n  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);\n  return {\n    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,\n    choices,\n    answer,\n    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_198":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 6);\n  const type = pick(['a', 'b', 'c']);\n  if (type === 'a') {\n    const ans = k * 2;\n    return {\n      stem: `$${k}\\\\sin 30^\\\\circ + ${k}\\\\cos 60^\\\\circ + ${k}\\\\tan 45^\\\\circ$의 값을 구하시오.`,\n      choices: [],\n      answer: String(ans),\n      solution: `$${k}\\\\times\\\\dfrac{1}{2}+${k}\\\\times\\\\dfrac{1}{2}+${k}\\\\times 1=${k}+${k}=${ans}$이다.`,\n      figure: \"\"\n    };\n  } else if (type === 'b') {\n    const ans = k * 3;\n    return {\n      stem: `$2${k === 1 ? '' : '\\\\times ' + k}\\\\sin 90^\\\\circ + ${k}\\\\tan 45^\\\\circ - ${k}\\\\cos 90^\\\\circ$의 값을 구하시오.`,\n      choices: [],\n      answer: String(ans),\n      solution: `$2\\\\times ${k}\\\\times 1+${k}\\\\times 1-${k}\\\\times 0=${2*k}+${k}=${ans}$이다.`,\n      figure: \"\"\n    };\n  } else {\n    const x = pick([30, 45, 60]);\n    const rhs = x === 30 ? '\\\\dfrac{1}{2}' : (x === 45 ? '\\\\dfrac{\\\\sqrt{2}}{2}' : '\\\\dfrac{\\\\sqrt{3}}{2}');\n    const offset = randInt(5, 15);\n    const ans = x + offset;\n    return {\n      stem: `$0^\\\\circ < x < 90^\\\\circ$이고 $\\\\sin(x-${offset}^\\\\circ)=${rhs}$일 때, $x$의 값을 구하시오.`,\n      choices: [],\n      answer: String(ans),\n      solution: `$\\\\sin ${x}^\\\\circ=${rhs}$이므로 $x-${offset}=${x}$, 즉 $x=${ans}$이다.`,\n      figure: \"\"\n    };\n  }\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_203":"return (function() {\n  const _l_res = (function() {\n  const cases = [\n    { stem: `$\\\\sin 30^\\\\circ + \\\\cos 60^\\\\circ$`, ans: `$1$`, sol: `$\\\\sin 30^\\\\circ=\\\\dfrac{1}{2}$, $\\\\cos 60^\\\\circ=\\\\dfrac{1}{2}$이므로 합은 $1$이다.`, dist: [`$0$`, `$\\\\dfrac{1}{2}$`, `$\\\\sqrt{3}$`, `$2$`] },\n    { stem: `$\\\\sin 60^\\\\circ \\\\times \\\\tan 30^\\\\circ$`, ans: `$\\\\dfrac{1}{2}$`, sol: `$\\\\dfrac{\\\\sqrt{3}}{2}\\\\times\\\\dfrac{\\\\sqrt{3}}{3}=\\\\dfrac{1}{2}$이다.`, dist: [`$1$`, `$\\\\dfrac{\\\\sqrt{3}}{2}$`, `$\\\\dfrac{3}{2}$`, `$2$`] },\n    { stem: `$\\\\tan 45^\\\\circ + \\\\sin 90^\\\\circ - \\\\cos 0^\\\\circ$`, ans: `$1$`, sol: `$1+1-1=1$이다.`, dist: [`$0$`, `$2$`, `$-1$`, `$\\\\dfrac{1}{2}$`] },\n    { stem: `$\\\\cos 30^\\\\circ \\\\times \\\\tan 60^\\\\circ$`, ans: `$\\\\dfrac{3}{2}$`, sol: `$\\\\dfrac{\\\\sqrt{3}}{2}\\\\times\\\\sqrt{3}=\\\\dfrac{3}{2}$이다.`, dist: [`$\\\\dfrac{1}{2}$`, `$1$`, `$\\\\sqrt{3}$`, `$3$`] },\n    { stem: `$2\\\\sin 45^\\\\circ \\\\times \\\\cos 45^\\\\circ$`, ans: `$1$`, sol: `$2\\\\times\\\\dfrac{\\\\sqrt{2}}{2}\\\\times\\\\dfrac{\\\\sqrt{2}}{2}=1$이다.`, dist: [`$\\\\dfrac{1}{2}$`, `$\\\\sqrt{2}$`, `$2$`, `$0$`] }\n  ];\n  const c = pick(cases);\n  const k = randInt(1, 4);\n  const numAns = k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans);\n  const dist = k === 1 ? c.dist : [`$${k+1}$`, `$${k-1}$`, `$${k+2}$`, `$\\\\dfrac{${k}}{2}$`];\n  const { choices, answer } = makeChoices(k === 1 ? c.ans : (c.ans === `$1$` ? `$${k}$` : c.ans), dist);\n  return {\n    stem: k === 1 || c.ans !== `$1$` ? `${c.stem}의 값을 고르시오.` : `$${k}(${c.stem.slice(1,-1)})$의 값을 고르시오.`,\n    choices,\n    answer,\n    solution: c.sol + (k > 1 && c.ans === `$1$` ? ` 여기에 $${k}$를 곱하면 $${k}$이다.` : ''),\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_217":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 6);\n  const type = pick(['a', 'b', 'c']);\n  if (type === 'a') {\n    const ans = k * 2;\n    return {\n      stem: `$${k}\\\\sin 30^\\\\circ + ${k}\\\\cos 60^\\\\circ + ${k}\\\\tan 45^\\\\circ$의 값을 구하시오.`,\n      choices: [],\n      answer: String(ans),\n      solution: `$${k}\\\\times\\\\dfrac{1}{2}+${k}\\\\times\\\\dfrac{1}{2}+${k}\\\\times 1=${k}+${k}=${ans}$이다.`,\n      figure: \"\"\n    };\n  } else if (type === 'b') {\n    const ans = k * 3;\n    return {\n      stem: `$2${k === 1 ? '' : '\\\\times ' + k}\\\\sin 90^\\\\circ + ${k}\\\\tan 45^\\\\circ - ${k}\\\\cos 90^\\\\circ$의 값을 구하시오.`,\n      choices: [],\n      answer: String(ans),\n      solution: `$2\\\\times ${k}\\\\times 1+${k}\\\\times 1-${k}\\\\times 0=${2*k}+${k}=${ans}$이다.`,\n      figure: \"\"\n    };\n  } else {\n    const x = pick([30, 45, 60]);\n    const rhs = x === 30 ? '\\\\dfrac{1}{2}' : (x === 45 ? '\\\\dfrac{\\\\sqrt{2}}{2}' : '\\\\dfrac{\\\\sqrt{3}}{2}');\n    const offset = randInt(5, 15);\n    const ans = x + offset;\n    return {\n      stem: `$0^\\\\circ < x < 90^\\\\circ$이고 $\\\\sin(x-${offset}^\\\\circ)=${rhs}$일 때, $x$의 값을 구하시오.`,\n      choices: [],\n      answer: String(ans),\n      solution: `$\\\\sin ${x}^\\\\circ=${rhs}$이므로 $x-${offset}=${x}$, 즉 $x=${ans}$이다.`,\n      figure: \"\"\n    };\n  }\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_232":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 6);\n  const type = pick(['a', 'b', 'c']);\n  if (type === 'a') {\n    const ans = k * 2;\n    return {\n      stem: `$${k}\\\\sin 30^\\\\circ + ${k}\\\\cos 60^\\\\circ + ${k}\\\\tan 45^\\\\circ$의 값을 구하시오.`,\n      choices: [],\n      answer: String(ans),\n      solution: `$${k}\\\\times\\\\dfrac{1}{2}+${k}\\\\times\\\\dfrac{1}{2}+${k}\\\\times 1=${k}+${k}=${ans}$이다.`,\n      figure: \"\"\n    };\n  } else if (type === 'b') {\n    const ans = k * 3;\n    return {\n      stem: `$2${k === 1 ? '' : '\\\\times ' + k}\\\\sin 90^\\\\circ + ${k}\\\\tan 45^\\\\circ - ${k}\\\\cos 90^\\\\circ$의 값을 구하시오.`,\n      choices: [],\n      answer: String(ans),\n      solution: `$2\\\\times ${k}\\\\times 1+${k}\\\\times 1-${k}\\\\times 0=${2*k}+${k}=${ans}$이다.`,\n      figure: \"\"\n    };\n  } else {\n    const x = pick([30, 45, 60]);\n    const rhs = x === 30 ? '\\\\dfrac{1}{2}' : (x === 45 ? '\\\\dfrac{\\\\sqrt{2}}{2}' : '\\\\dfrac{\\\\sqrt{3}}{2}');\n    const offset = randInt(5, 15);\n    const ans = x + offset;\n    return {\n      stem: `$0^\\\\circ < x < 90^\\\\circ$이고 $\\\\sin(x-${offset}^\\\\circ)=${rhs}$일 때, $x$의 값을 구하시오.`,\n      choices: [],\n      answer: String(ans),\n      solution: `$\\\\sin ${x}^\\\\circ=${rhs}$이므로 $x-${offset}=${x}$, 즉 $x=${ans}$이다.`,\n      figure: \"\"\n    };\n  }\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_275":"return (function() {\n  const _l_res = (function() {\n  const obj = pick(['나무', '전봇대', '건물', '등대']);\n  const base = pick([6, 8, 10, 12, 15, 20]);\n  const deg = pick([30, 45, 60]);\n  const ansExpr = deg === 45 ? `$${base}\\\\text{ m}$` : (deg === 60 ? `$${base}\\\\sqrt{3}\\\\text{ m}$` : `$\\\\dfrac{${base}\\\\sqrt{3}}{3}\\\\text{ m}$`);\n  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });\n  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\\\sqrt{2}\\\\text{ m}$`, `$${base*2}\\\\text{ m}$`, `$${Math.floor(base/2)}\\\\sqrt{3}\\\\text{ m}$`, `$${base+4}\\\\text{ m}$`]);\n  return {\n    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\\\circ$일 때, ${obj}의 높이를 고르시오.`,\n    choices,\n    answer,\n    solution: `$\\\\overline{BC}=${base}\\\\tan ${deg}^\\\\circ$이므로 높이는 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_276":"return (function() {\n  const _l_res = (function() {\n  const obj = pick(['나무', '건물', '깃대', '탑']);\n  const base = randInt(8, 25);\n  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });\n  return {\n    stem: `다음 그림과 같이 ${obj}에서 $${base}\\\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\\\circ$일 때, ${obj}의 높이가 몇 $\\\\text{m}$인지 구하시오.`,\n    choices: [],\n    answer: String(base),\n    solution: `$\\\\overline{BC}=${base}\\\\tan 45^\\\\circ=${base}\\\\times 1=${base}\\\\text{ (m)}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_277":"return (function() {\n  const _l_res = (function() {\n  const obj = pick(['나무', '건물', '깃대', '탑']);\n  const base = randInt(8, 25);\n  const fig = PT.drawRightTri({ deg: 45, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'x', angleA: '45°' });\n  return {\n    stem: `다음 그림과 같이 ${obj}에서 $${base}\\\\text{ m}$ 떨어진 지점 $A$에서 꼭대기 $B$를 올려다본 각의 크기가 $45^\\\\circ$일 때, ${obj}의 높이가 몇 $\\\\text{m}$인지 구하시오.`,\n    choices: [],\n    answer: String(base),\n    solution: `$\\\\overline{BC}=${base}\\\\tan 45^\\\\circ=${base}\\\\times 1=${base}\\\\text{ (m)}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_279":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(4, 10);\n  const b = randInt(4, 10);\n  const ang = pick([30, 45, 60]);\n  const isPara = randInt(0, 1) === 0;\n  const sinMap = { 30: ['1', 2, ''], 45: ['\\\\sqrt{2}', 2, '\\\\sqrt{2}'], 60: ['\\\\sqrt{3}', 2, '\\\\sqrt{3}'] };\n  const num = isPara ? a * b : (a * b);\n  const den = isPara ? 2 : 4;\n  const radStr = ang === 30 ? '' : (ang === 45 ? '\\\\sqrt{2}' : '\\\\sqrt{3}');\n  const g = gcd(num, den);\n  const n2 = num / g, d2 = den / g;\n  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;\n  const ansExpr = `$${ansStr}$`;\n  const fig = PT.drawRightTri({ deg: ang, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), abLabel: String(a), angleA: `${ang}°` });\n  const { choices, answer } = makeChoices(ansExpr, [`$${n2+1}${radStr}$`, `$${n2+2}${radStr}$`, `$${Math.max(1,n2-1)}${radStr}$`, `$\\\\dfrac{${n2+3}${radStr}}{2}$`]);\n  return {\n    stem: isPara\n      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\\\circ$인 평행사변형의 넓이를 고르시오.`\n      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,\n    choices,\n    answer,\n    solution: isPara\n      ? `평행사변형의 넓이는 $${a}\\\\times ${b}\\\\times \\\\sin ${ang}^\\\\circ=${ansStr}$이다.`\n      : `삼각형의 넓이는 $\\\\dfrac{1}{2}\\\\times ${a}\\\\times ${b}\\\\times \\\\sin ${ang}^\\\\circ=${ansStr}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_282":"return (function() {\n  const _l_res = (function() {\n  const obj = pick(['나무', '전봇대', '건물', '등대']);\n  const base = pick([6, 8, 10, 12, 15, 20]);\n  const deg = pick([30, 45, 60]);\n  const ansExpr = deg === 45 ? `$${base}\\\\text{ m}$` : (deg === 60 ? `$${base}\\\\sqrt{3}\\\\text{ m}$` : `$\\\\dfrac{${base}\\\\sqrt{3}}{3}\\\\text{ m}$`);\n  const fig = PT.drawRightTri({ deg, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: `${base} m`, bcLabel: 'h', angleA: `${deg}°` });\n  const { choices, answer } = makeChoices(ansExpr, [`$${base}\\\\sqrt{2}\\\\text{ m}$`, `$${base*2}\\\\text{ m}$`, `$${Math.floor(base/2)}\\\\sqrt{3}\\\\text{ m}$`, `$${base+4}\\\\text{ m}$`]);\n  return {\n    stem: `다음 그림과 같이 ${obj}의 밑동 $C$에서 $${base}\\\\text{ m}$ 떨어진 지점 $A$에서 ${obj}의 꼭대기 $B$를 올려다본 각의 크기가 $${deg}^\\\\circ$일 때, ${obj}의 높이를 고르시오.`,\n    choices,\n    answer,\n    solution: `$\\\\overline{BC}=${base}\\\\tan ${deg}^\\\\circ$이므로 높이는 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_283":"return (function() {\n  const _l_res = (function() {\n  const a = pick([4, 6, 8, 10, 12]);\n  const b = pick([4, 6, 8, 10]);\n  const isPara = randInt(0, 1) === 0;\n  const area = isPara ? (a * b) / 2 : (a * b) / 4;\n  const deg = 30;\n  const fig = PT.drawRightTri({ deg, aLabel: 'B', bLabel: 'A', cLabel: 'H', acLabel: String(b), abLabel: String(a), angleA: '30°' });\n  return {\n    stem: isPara\n      ? `이웃하는 두 변의 길이가 각각 $${a}\\\\text{ cm}$, $${b}\\\\text{ cm}$이고 그 끼인각의 크기가 $30^\\\\circ$인 평행사변형의 넓이가 몇 $\\\\text{cm}^{2}$인지 구하시오.`\n      : `두 변의 길이가 각각 $${a}\\\\text{ cm}$, $${b}\\\\text{ cm}$이고 그 끼인각의 크기가 $30^\\\\circ$인 삼각형의 넓이가 몇 $\\\\text{cm}^{2}$인지 구하시오.`,\n    choices: [],\n    answer: String(area),\n    solution: `$\\\\sin 30^\\\\circ=\\\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\\\times ${b}\\\\times \\\\dfrac{1}{2}=${area}$` : `$\\\\dfrac{1}{2}\\\\times ${a}\\\\times ${b}\\\\times \\\\dfrac{1}{2}=${area}$`}$(\\\\text{cm}^{2})$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_287":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(4, 10);\n  const b = randInt(4, 10);\n  const ang = pick([30, 45, 60]);\n  const isPara = randInt(0, 1) === 0;\n  const sinMap = { 30: ['1', 2, ''], 45: ['\\\\sqrt{2}', 2, '\\\\sqrt{2}'], 60: ['\\\\sqrt{3}', 2, '\\\\sqrt{3}'] };\n  const num = isPara ? a * b : (a * b);\n  const den = isPara ? 2 : 4;\n  const radStr = ang === 30 ? '' : (ang === 45 ? '\\\\sqrt{2}' : '\\\\sqrt{3}');\n  const g = gcd(num, den);\n  const n2 = num / g, d2 = den / g;\n  const ansStr = d2 === 1 ? (radStr ? `${n2}${radStr}` : String(n2)) : `\\\\dfrac{${n2 === 1 && radStr ? '' : n2}${radStr}}{${d2}}`;\n  const ansExpr = `$${ansStr}$`;\n  const fig = PT.drawRightTri({ deg: ang, aLabel: 'A', bLabel: 'B', cLabel: 'C', acLabel: String(b), abLabel: String(a), angleA: `${ang}°` });\n  const { choices, answer } = makeChoices(ansExpr, [`$${n2+1}${radStr}$`, `$${n2+2}${radStr}$`, `$${Math.max(1,n2-1)}${radStr}$`, `$\\\\dfrac{${n2+3}${radStr}}{2}$`]);\n  return {\n    stem: isPara\n      ? `이웃하는 두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\\\circ$인 평행사변형의 넓이를 고르시오.`\n      : `두 변의 길이가 각각 $${a}$, $${b}$이고 그 끼인각의 크기가 $${ang}^\\\\circ$인 삼각형 $ABC$의 넓이를 고르시오.`,\n    choices,\n    answer,\n    solution: isPara\n      ? `평행사변형의 넓이는 $${a}\\\\times ${b}\\\\times \\\\sin ${ang}^\\\\circ=${ansStr}$이다.`\n      : `삼각형의 넓이는 $\\\\dfrac{1}{2}\\\\times ${a}\\\\times ${b}\\\\times \\\\sin ${ang}^\\\\circ=${ansStr}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc3_308":"return (function() {\n  const _l_res = (function() {\n  const a = pick([4, 6, 8, 10, 12]);\n  const b = pick([4, 6, 8, 10]);\n  const isPara = randInt(0, 1) === 0;\n  const area = isPara ? (a * b) / 2 : (a * b) / 4;\n  const deg = 30;\n  const fig = PT.drawRightTri({ deg, aLabel: 'B', bLabel: 'A', cLabel: 'H', acLabel: String(b), abLabel: String(a), angleA: '30°' });\n  return {\n    stem: isPara\n      ? `이웃하는 두 변의 길이가 각각 $${a}\\\\text{ cm}$, $${b}\\\\text{ cm}$이고 그 끼인각의 크기가 $30^\\\\circ$인 평행사변형의 넓이가 몇 $\\\\text{cm}^{2}$인지 구하시오.`\n      : `두 변의 길이가 각각 $${a}\\\\text{ cm}$, $${b}\\\\text{ cm}$이고 그 끼인각의 크기가 $30^\\\\circ$인 삼각형의 넓이가 몇 $\\\\text{cm}^{2}$인지 구하시오.`,\n    choices: [],\n    answer: String(area),\n    solution: `$\\\\sin 30^\\\\circ=\\\\dfrac{1}{2}$이므로 넓이는 ${isPara ? `$${a}\\\\times ${b}\\\\times \\\\dfrac{1}{2}=${area}$` : `$\\\\dfrac{1}{2}\\\\times ${a}\\\\times ${b}\\\\times \\\\dfrac{1}{2}=${area}$`}$(\\\\text{cm}^{2})$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();"};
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
  const __SH = {"fc3_1":1608523349,"fc3_2":1267381499,"fc3_3":2444205033,"fc3_5":1643547230,"fc3_8":1453775463,"fc3_11":1870809203,"fc3_13":4179282802,"fc3_21":1999282582,"fc3_23":3737529728,"fc3_195":513563006,"fc3_196":4054431558,"fc3_198":533116440,"fc3_203":2091157801,"fc3_217":1220239917,"fc3_232":3746763634,"fc3_275":1298161833,"fc3_276":1328378264,"fc3_277":1654053136,"fc3_279":1703340945,"fc3_282":2115112599,"fc3_283":1660710695,"fc3_287":3561490964,"fc3_308":869396508};
  REGISTER({unit:"m3_trig", types:__ids.map(id=>({id})), make(id,seed){ const key=String(id); if(!__fns[key]) throw Error('unknown class type '+key); const __callSeed=((Math.imul(seed>>>0,0x9e3779b1)^(__SH[key]>>>0))>>>0); __M.random=__rng(__callSeed); if(__H&&typeof __H.setSeed==='function')__H.setSeed(__callSeed); const raw=__fns[key](__PT,__H,__G,seed); if(!raw) throw Error('empty class output '+key); const make=()=>{const c0=raw.c??raw.choices??null,c=Array.isArray(c0)&&c0.length?c0.map(String):null;let a=raw.a??raw.answer;if(c){const s=String(a??'').trim(),ix='①②③④⑤'.indexOf(s);if(ix>=0)a=ix+1;else if(Number.isInteger(Number(a))&&Number(a)>=1&&Number(a)<=c.length)a=Number(a);else{const j=c.findIndex(x=>x.trim()===s);a=j>=0?j+1:a;}}else a=String(a??'');const f=raw.figure??raw.figure_svg??raw.svg??null;return {question:String(raw.q??raw.stem??raw.question??''),choices:c,answer:a,solution:String(raw.e??raw.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(f):f)};}; const g=__H&&typeof __H.guard==='function'?__H.guard({make:()=>make()}):null; return g?g.make(key,seed):make(); }});
}) (REGISTER);

// ==BLOCK C3-끝==
