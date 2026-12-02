// 생성기 공용 도우미 H (지시문에 설명, 검사기·화면에 같이 주입)
const H = (function () {
  function mulberry32(a) {
    return function () {
      let t = (a += 0x6D2B79F5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function rng(seed) {
    const next = mulberry32(seed >>> 0);
    const R = {
      next,
      int: (a, b) => a + Math.floor(next() * (b - a + 1)),
      pick: (arr) => arr[Math.floor(next() * arr.length)],
      shuffle: (arr) => { const c = arr.slice(); for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); const t = c[i]; c[i] = c[j]; c[j] = t; } return c; },
      sample: (arr, k) => R.shuffle(arr).slice(0, k),
      nz: (a, b) => { const L = []; for (let i = a; i <= b; i++) if (i !== 0) L.push(i); return R.pick(L); }
    };
    return R;
  }
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a; };
  const lcm = (a, b) => Math.abs(a / gcd(a, b) * b);
  const isPrime = (n) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  const factor = (n) => { const r = []; for (let p = 2; n > 1; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) r.push([p, e]); } return r; };
  const divisors = (n) => { const d = []; for (let i = 1; i <= n; i++) if (n % i === 0) d.push(i); return d; };
  const factorTex = (pairs) => pairs.map(([p, e]) => (e === 1 ? String(p) : p + '^{' + e + '}')).join(' \\times ');
  // 기약분수 TeX (정수면 정수). 음수는 앞에 -
  function frac(n, d = 1) {
    if (d === 0) throw new Error('분모 0');
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d) || 1; n /= g; d /= g;
    if (d === 1) return String(n);
    return (n < 0 ? '-' : '') + '\\frac{' + Math.abs(n) + '}{' + d + '}';
  }
  // 음수(또는 -, + 로 시작하는 식)를 괄호로
  const par = (x) => { const s = String(x); return /^[-+]/.test(s) ? '\\left(' + s + '\\right)' : s; };
  const sign = (x) => { const s = String(x); return s.startsWith('-') ? s : '+' + s; };
  // 다항식: poly([[2,'x'],[-1,'y'],[3,'']]) -> 2x-y+3. 계수는 정수 또는 [분자,분모]
  function poly(terms) {
    let out = '';
    for (const [c, v] of terms) {
      const n = Array.isArray(c) ? c[0] : c, d = Array.isArray(c) ? c[1] : 1;
      if (n === 0) continue;
      let s = frac(n, d);
      if (v && (s === '1' || s === '-1')) s = s.slice(0, -1);
      s += v || '';
      out += out && !s.startsWith('-') ? '+' + s : s;
    }
    return out || '0';
  }
  // 조사: josa(값, '을를'|'은는'|'이가'|'과와'|'으로') -> 조사만 돌려준다
  const LETTER_BATCHIM = { l: 'ㄹ', m: 'ㅁ', n: 'ㄴ', r: 'ㄹ', L: 'ㄹ', M: 'ㅁ', N: 'ㄴ', R: 'ㄹ' };
  function finalSound(x) { // '' 받침 없음, 'ㄹ', 또는 기타 받침 'o'
    let s = String(x).replace(/\$/g, '').trim();
    const u = s.match(/(\\text\{\s*([^{}]*?)\s*\}|\\%|%)$/); // 단위
    if (u) return /^(g|kg|점|명|원|개씩|km\/h)$/.test(u[2] || '') ? (u[2] === '원' || u[2] === '개씩' ? finalSound(u[2]) : 'o') : u[2] && /[가-힣]$/.test(u[2]) ? finalSound(u[2]) : '';
    s = s.split(/=|<|>|\\le|\\ge/).pop().trim();
    s = s.replace(/(\\right\s*(\\rbrace|[)\]|])|\\rbrace|[)\]|}\s])+$/, (m) => (m.includes('}') ? m.replace(/[^}]/g, '') : ''));
    if (/\^\{[^{}]*\}$/.test(s)) return 'o'; // 제곱
    const f = s.lastIndexOf('\\frac');
    if (f >= 0 && /^\\frac\{(?:[^{}]|\{[^{}]*\})*\}\{(?:[^{}]|\{[^{}]*\})*\}$/.test(s.slice(f))) {
      let i = f + 5, d = 0, j = i; for (; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) break; }
      return finalSound(s.slice(i + 1, j)); // b분의 a
    }
    s = s.replace(/\}+$/, '');
    const ch = s[s.length - 1] || '';
    if (/\d/.test(ch)) return { 0: 'o', 1: 'ㄹ', 3: 'o', 6: 'o', 7: 'ㄹ', 8: 'ㄹ' }[ch] || '';
    const k = ch.charCodeAt(0);
    if (k >= 0xac00 && k <= 0xd7a3) { const j = (k - 0xac00) % 28; return j === 0 ? '' : j === 8 ? 'ㄹ' : 'o'; }
    if (ch === '%') return '';
    return LETTER_BATCHIM[ch] ? (LETTER_BATCHIM[ch] === 'ㄹ' ? 'ㄹ' : 'o') : '';
  }
  function josa(x, pair) {
    const f = finalSound(x);
    if (pair === '으로' || pair === '로') return f && f !== 'ㄹ' ? '으로' : '로';
    const ALIAS = { 을: '을를', 를: '을를', 은: '은는', 는: '은는', 이: '이가', 가: '이가', 과: '과와', 와: '과와', 로: '으로' };
    if (ALIAS[pair]) return josa(x, ALIAS[pair]);
    if (pair === '보다' || pair === '부터' || pair === '까지' || pair === '의' || pair === '에' || pair === '만큼') return pair;
    const P = { '을를': ['을', '를'], '은는': ['은', '는'], '이가': ['이', '가'], '과와': ['과', '와'], '이다': ['이다', '다'], '이고': ['이고', '고'], '이며': ['이며', '며'], '이면': ['이면', '면'], '이는': ['이는', '는'], '의': ['의', '의'] }[pair];
    if (!P) throw new Error('josa pair ' + pair);
    return P[f ? 0 : 1];
  }
  // 수식 + 조사: m(12,'을를') -> '$12$를'
  const m = (x, pair) => '$' + x + '$' + (pair ? josa(x, pair) : '');
  // 5지선다: 정답 1개 + 오답 후보(5개 이상 넘겨도 됨). 같은 글은 버린다
  function choices(R, correct, wrongs) {
    // 정답에 홀로 쓰인 0 이 없으면 오답에도 0 을 쓰지 않는다(학습지 수 범위). 오답이 모자라면 정답의 수를 조금 바꿔 채운다
    const zero = (x) => /(^|[^0-9.])0(?![0-9.])/.test(String(x));
    const num = /[0-9]+(?![^{]*[}])/g;
    const near = [];
    for (const d of [1, -1, 2, -2, 10, -10, 3]) {
      const c = String(correct), n = (c.match(num) || []).length;
      for (let at = n - 1; at >= 0; at--) { let k = 0; near.push(c.replace(num, (v) => (k++ === at && +v + d > 0 ? String(+v + d) : v))); }
    }
    const seen = new Set([String(correct)]), w = [];
    // 분수 보기는 값이 같은 것(2/14 와 1/7 등)을 함께 넣지 않는다
    const fv = (x) => { let t = String(x).trim(); if (/^[$][0-9]+[$]$/.test(t)) return +t.slice(1, -1); if (!/^\$[^$]*\\frac[^$]*\$$/.test(t)) return null; t = t.slice(1, -1).replace(/(\d*)\s*\\frac\{(\d+)\}\{(\d+)\}/g, (m, k, n, d) => '(' + (k || 0) + '+' + n + '/' + d + ')'); if (!/^[\d\s.+\-*\/()]+$/.test(t)) return null; try { return Function('return ' + t)(); } catch (e) { return null; } };
    const vals = [fv(correct)].filter((v) => v !== null);
    for (const x of [...wrongs, ...(typeof correct === 'number' ? near.map(Number) : near)]) { const s = String(x); const v = fv(s); if (!seen.has(s) && (zero(correct) || !zero(s)) && !(v !== null && vals.some((u) => Math.abs(u - v) < 1e-9))) { if (v !== null) vals.push(v); seen.add(s); w.push(s); } if (w.length === 4) break; }
    if (w.length < 4) throw new Error('오답 부족');
    const at = R.int(0, 4);
    const c = R.shuffle(w); c.splice(at, 0, String(correct));
    return { choices: c, answer: at + 1 };
  }
  // 사본(*_fixed.js)용: 조사를 바로잡고, 오류·계수 1·0인 항·겹부호가 나오는 seed 는 정해진 다음 seed 로 바꾼다(같은 seed 는 늘 같은 결과)
  const PAIR = { 을: '을를', 를: '을를', 은: '은는', 는: '은는', 과: '과와', 와: '과와', 이: '이가', 가: '이가', 으로: '으로', 로: '으로' };
  const fixJosa = (x) => x.replace(/\$([^$]*)\$(으로|로|을|를|은|는|과|와|이|가)(?=[\s,.?)]|$)/g, (a, v, j) => '$' + v + '$' + josa(v, PAIR[j]));
  const badTex = (x) => x.split('$').some((y, i) => i % 2 && (/(^|[=+\-(\s])1(?=[a-z])/.test(y) || /(^|[=(+\-])\s*0[a-z]|[+\-]\s*0(?![\d.])(?=\s*($|\\right|[+\-=]))/.test(y) || /\+\s*-|-\s*-|\+\s*\+|-\s*\+/.test(y)));
  function guard(G) {
    const make = G.make;
    return Object.assign({}, G, { make(t, seed) {
      let err;
      for (let k = 0; k < 40; k++) {
        try {
          const r = make.call(G, t, k ? (seed + Math.imul(k, 2654435761)) >>> 0 : seed);
          r.question = fixJosa(r.question); r.solution = fixJosa(r.solution); if (r.choices) r.choices = r.choices.map(fixJosa);
          if (![r.question, r.solution, ...(r.choices || [])].some(badTex)) return r;
          err = new Error('식 표기 불량');
        } catch (e) { err = e; }
      }
      throw err;
    } });
  }
  // 「식에서 □ 안에…」처럼 식을 문장에 끼운 발문은 한 문장 + 식 줄로
  const plain = (q) => String(q).replace(/^그림을 보고 [$][^$]*[$](?: ?□)?(?: ?[$][^$]*[$])?에서 □ 안에/, '그림을 보고 □ 안에').replace(/^((?:□ ?)?[$][^$]*[$](?: ?□)?(?: ?[$][^$]*[$])?)에서 □ 안에 알맞은 수를 (?:구하세요|쓰세요)[.]/, (m, e) => '□ 안에 알맞은 수를 쓰세요.' + String.fromCharCode(10) + e);
  const norm = (r) => { r.question = plain(r.question); if (r.figure && r.figure.tool === 'drawLinesWS' && /□|[㉠-㉭]/.test(r.question)) r.question = r.question.split(String.fromCharCode(10)).filter((l, i) => !i || !/^[$0-9□ +−=×÷-]+$/.test(l.trim())).join(String.fromCharCode(10)); const kr = (x) => x.replace(/(민서|지우|민지|서아|지아|하나|수아|민아|서우|지수|민호|지호|준서|은서|예서|연우|현우|영희|철수|은지|유나|하리|도하)이(는|가|네|의|와|에게|도)/g, (m, n, j) => n + ({ 와: '와' }[j] || j)).replace(/[$](\d+)((?!은|는|이|가|을|를|과|와)[가-힣]+)[$]/g, (m, v, w) => '$' + v + '$' + w); const out = (x) => x.replace(/\$(\d+)(은|는|이|가|을|를|과|와)\$/g, (m, v, j) => '$' + v + '$' + josa(v, j)); const f = (x) => typeof x === 'string' ? out(kr(x.replace(/\$\$/g, '$'))) : x; r.question = fixJosa(f(r.question)); r.solution = fixJosa(f(r.solution)); if (r.choices) r.choices = r.choices.map((x) => fixJosa(f(x))); return r; };
  // 크기 비교(○ 안 기호) 유형을 「바르게 비교한 것」 5지선다로 바꾼다. pair(r) = [왼쪽, 오른쪽]. 부등호 ≥ ≤ 는 초등에서 쓰지 않는다
  function compare(T, ids, pair) {
    T.forEach((t) => {
      if (!ids.includes(t.id)) return;
      const g = t.gen;
      t.gen = (R) => {
        const items = [], seen = new Set();
        for (let k = 0; k < 60 && items.length < 5; k++) {
          const r = g(R), p = pair(r), s = String(r.choices[r.answer - 1]).replace(/[$ ]/g, '');
          if (seen.has(p.join('|')) || seen.has(p[1] + '|' + p[0])) continue;
          seen.add(p.join('|')); items.push({ p, s, solution: r.solution });
        }
        if (items.length < 5) throw new Error('비교 보기 부족');
        const at = R.int(0, 4);
        const ch = items.map((x, i) => '$' + x.p[0] + ' ' + (i === at ? x.s : R.pick(['>', '<', '='].filter((c) => c !== x.s))) + ' ' + x.p[1] + '$');
        return { question: '두 값의 크기를 바르게 비교한 것을 고르세요.', choices: ch, answer: at + 1, solution: items[at].solution };
      };
    });
  }
  return { compare, norm, guard,rng, gcd, lcm, isPrime, factor, divisors, factorTex, frac, par, sign, poly, josa, m, choices };
})();


window.__err=0;const WS={},WSW={},CALLS={};{
function drawItemIcone102a(kind, cx, cy, s, color) {
  const C = {
    '빨강': ['#ff5a5a', '#c92a2a'],
    '주황': ['#ff922b', '#d9480f'],
    '노랑': ['#ffd43b', '#f08c00'],
    '초록': ['#51cf66', '#2b8a3e'],
    '파랑': ['#4dabf7', '#1864ab'],
    '분홍': ['#f783ac', '#a61e4d'],
    '보라': ['#cc5de8', '#862e9c'],
    '갈색': ['#c08552', '#7f4f24']
  }[color] || ['#ff6b6b', '#c92a2a'];
  const f = C[0], st = C[1];
  if (kind === '사과') {
    return `<circle cx="${cx}" cy="${cy + 1}" r="${s}" fill="${f}" stroke="${st}" stroke-width="1.2"/>` +
      `<path d="M${cx} ${cy - s + 2} Q${cx + 3} ${cy - s - 4} ${cx + 6} ${cy - s - 1}" stroke="#2b8a3e" stroke-width="1.5" fill="none"/>`;
  }
  if (kind === '귤') {
    return `<ellipse cx="${cx}" cy="${cy + 1}" rx="${s * 1.1}" ry="${s * 0.9}" fill="#ff922b" stroke="#d9480f" stroke-width="1.2"/>` +
      `<circle cx="${cx}" cy="${cy - s * 0.7}" r="2.2" fill="#51cf66"/>`;
  }
  if (kind === '풍선') {
    return `<path d="M${cx - s} ${cy - s * 0.4} Q${cx} ${cy - s} ${cx + s} ${cy - s * 0.4} Q${cx + s * 0.8} ${cy + s} ${cx} ${cy + s * 1.1} Q${cx - s * 0.8} ${cy + s} ${cx - s} ${cy - s * 0.4} Z" fill="#ff5a5a" stroke="#c92a2a" stroke-width="1.2"/>` +
      `<ellipse cx="${cx}" cy="${cy - s * 0.7}" rx="${s * 0.6}" ry="2.2" fill="#40c057"/>`;
  }
  if (kind === '별') {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? s * 1.15 : s * 0.5;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
    }
    return `<polygon points="${pts.join(' ')}" fill="#ffd43b" stroke="#f08c00" stroke-width="1.2"/>`;
  }
  if (kind === '클로버') {
    const r = s * 0.52;
    return `<circle cx="${cx - r * 0.8}" cy="${cy - r * 0.5}" r="${r}" fill="#51cf66" stroke="#2b8a3e" stroke-width="1"/>` +
      `<circle cx="${cx + r * 0.8}" cy="${cy - r * 0.5}" r="${r}" fill="#51cf66" stroke="#2b8a3e" stroke-width="1"/>` +
      `<circle cx="${cx}" cy="${cy + r * 0.6}" r="${r}" fill="#51cf66" stroke="#2b8a3e" stroke-width="1"/>` +
      `<path d="M${cx} ${cy + r * 0.9} L${cx + 2} ${cy + s * 1.2}" stroke="#2b8a3e" stroke-width="1.5"/>`;
  }
  if (kind === '달') {
    return `<path d="M${cx + s * 0.3} ${cy - s} A${s} ${s} 0 1 0 ${cx + s * 0.3} ${cy + s} A${s * 0.75} ${s * 0.75} 0 1 1 ${cx + s * 0.3} ${cy - s} Z" fill="#ffe066" stroke="#f08c00" stroke-width="1.2"/>`;
  }
  if (kind === '도넛') {
    return `<circle cx="${cx}" cy="${cy}" r="${s}" fill="#e6a15c" stroke="#9c5a25" stroke-width="1.2"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${s * 0.38}" fill="#ffffff" stroke="#9c5a25" stroke-width="1.1"/>`;
  }
  if (kind === '풍선') {
    return `<ellipse cx="${cx}" cy="${cy - 1}" rx="${s * 0.85}" ry="${s}" fill="${f}" stroke="${st}" stroke-width="1.2"/>` +
      `<path d="M${cx} ${cy + s - 1} L${cx - 2} ${cy + s + 5}" stroke="${st}" stroke-width="1.1"/>`;
  }
  if (kind === '자동차') {
    return `<rect x="${cx - s * 1.1}" y="${cy - s * 0.35}" width="${s * 2.2}" height="${s * 0.85}" rx="3" fill="${f}" stroke="${st}" stroke-width="1.1"/>` +
      `<path d="M${cx - s * 0.7} ${cy - s * 0.35} L${cx - s * 0.4} ${cy - s * 0.85} L${cx + s * 0.4} ${cy - s * 0.85} L${cx + s * 0.7} ${cy - s * 0.35} Z" fill="#a5d8ff" stroke="${st}" stroke-width="1"/>` +
      `<circle cx="${cx - s * 0.6}" cy="${cy + s * 0.55}" r="${s * 0.3}" fill="#495057"/>` +
      `<circle cx="${cx + s * 0.6}" cy="${cy + s * 0.55}" r="${s * 0.3}" fill="#495057"/>`;
  }
  if (kind === '컵케이크') {
    return `<path d="M${cx - s * 0.7} ${cy} L${cx - s * 0.5} ${cy + s * 0.9} L${cx + s * 0.5} ${cy + s * 0.9} L${cx + s * 0.7} ${cy} Z" fill="#e6a15c" stroke="#8d5524" stroke-width="1.1"/>` +
      `<path d="M${cx - s * 0.85} ${cy} Q${cx} ${cy - s * 1.15} ${cx + s * 0.85} ${cy} Z" fill="${f}" stroke="${st}" stroke-width="1.1"/>`;
  }
  if (kind === '아이스크림') {
    return `<polygon points="${cx - s * 0.55},${cy - 1} ${cx + s * 0.55},${cy - 1} ${cx},${cy + s * 1.15}" fill="#e6a15c" stroke="#9c5a25" stroke-width="1.1"/>` +
      `<circle cx="${cx}" cy="${cy - s * 0.35}" r="${s * 0.62}" fill="#f783ac" stroke="#a61e4d" stroke-width="1.1"/>`;
  }
  if (kind === '햄버거') {
    return `<path d="M${cx - s} ${cy - 1} Q${cx} ${cy - s * 1.1} ${cx + s} ${cy - 1} Z" fill="#e6a15c" stroke="#8d5524" stroke-width="1.1"/>` +
      `<rect x="${cx - s}" y="${cy - 1}" width="${s * 2}" height="${s * 0.38}" rx="1.5" fill="#51cf66"/>` +
      `<rect x="${cx - s * 0.95}" y="${cy + s * 0.25}" width="${s * 1.9}" height="${s * 0.45}" rx="2" fill="#e6a15c" stroke="#8d5524" stroke-width="1.1"/>`;
  }
  if (kind === '피자') {
    return `<polygon points="${cx},${cy - s * 0.95} ${cx - s * 0.85},${cy + s * 0.85} ${cx + s * 0.85},${cy + s * 0.85}" fill="#ffd43b" stroke="#d9480f" stroke-width="1.1"/>` +
      `<circle cx="${cx}" cy="${cy + 2}" r="2.2" fill="#e03131"/>`;
  }
  if (kind === '자전거') {
    return `<circle cx="${cx - s * 0.55}" cy="${cy + s * 0.3}" r="${s * 0.42}" fill="none" stroke="#495057" stroke-width="1.4"/>` +
      `<circle cx="${cx + s * 0.55}" cy="${cy + s * 0.3}" r="${s * 0.42}" fill="none" stroke="#495057" stroke-width="1.4"/>` +
      `<path d="M${cx - s * 0.55} ${cy + s * 0.3} L${cx} ${cy - s * 0.35} L${cx + s * 0.55} ${cy + s * 0.3}" fill="none" stroke="${st}" stroke-width="1.4"/>`;
  }
  if (kind === '숟가락') {
    return `<ellipse cx="${cx}" cy="${cy - s * 0.45}" rx="${s * 0.45}" ry="${s * 0.6}" fill="#74c0fc" stroke="#1c7ed6" stroke-width="1.1"/>` +
      `<rect x="${cx - 1.6}" y="${cy + 1}" width="3.2" height="${s * 0.95}" rx="1.2" fill="#74c0fc" stroke="#1c7ed6" stroke-width="1"/>`;
  }
  if (kind === '피망') {
    return `<rect x="${cx - s * 0.75}" y="${cy - s * 0.55}" width="${s * 1.5}" height="${s * 1.4}" rx="4" fill="#51cf66" stroke="#2b8a3e" stroke-width="1.2"/>` +
      `<path d="M${cx} ${cy - s * 0.55} L${cx} ${cy - s * 0.95}" stroke="#2b8a3e" stroke-width="1.8"/>`;
  }
  return `<circle cx="${cx}" cy="${cy}" r="${s}" fill="${f}" stroke="${st}" stroke-width="1.2"/>`;
}

function layoutGridPos102a(count, x, y, w, h) {
  const cols = count <= 3 ? count : count === 4 ? 2 : 3;
  const rows = Math.ceil(count / cols);
  const pts = [];
  for (let i = 0; i < count; i++) {
    const r = Math.floor(i / cols);
    const c = i % cols;
    const colsInRow = r === rows - 1 && count % cols !== 0 ? count % cols : cols;
    const px = x + ((c + 1) * w) / (colsInRow + 1);
    const py = y + ((r + 1) * h) / (rows + 1);
    pts.push([px, py]);
  }
  return pts;
}

/** drawAddTwoBoxesWS102a(input) : 왼쪽·오른쪽 두 묶음 상자와 아래 덧셈식을 그린다 (1쪽)
 *  input: { kind:'사과', color:'빨강', left:2, right:1, eq:['2','+','1','=','□'] } */
function drawAddTwoBoxesWS102a(input) {
  const { kind = '사과', color = '빨강', left = 2, right = 1, eq = [] } = input;
  const W = 300, H = 152;
  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  out += `<rect x="14" y="10" width="272" height="92" rx="14" fill="#fffdf9" stroke="#e5a97c" stroke-width="2"/>`;
  out += `<rect x="26" y="20" width="118" height="72" rx="8" fill="#fdebd0"/>`;
  out += `<rect x="156" y="20" width="118" height="72" rx="8" fill="#fdebd0"/>`;
  for (const [px, py] of layoutGridPos102a(left, 26, 20, 118, 72)) {
    out += drawItemIcone102a(kind, px, py, 10, color);
  }
  for (const [px, py] of layoutGridPos102a(right, 156, 20, 118, 72)) {
    out += drawItemIcone102a(kind, px, py, 10, color);
  }
  if (eq.length === 5) {
    const xs = [90, 118, 146, 174, 208];
    for (let i = 0; i < 5; i++) {
      const tok = String(eq[i]);
      if (tok === '□' || tok === '' || /^[㉠-㉭]$/.test(tok)) {
        out += `<rect x="${xs[i] - 16}" y="110" width="32" height="32" rx="4" fill="#ffffff" stroke="#f0b04a" stroke-width="2"/>`;
        if (/^[㉠-㉭]$/.test(tok)) {
          out += `<text x="${xs[i]}" y="132" font-size="17" font-family="sans-serif" text-anchor="middle" fill="#333">${tok}</text>`;
        }
      } else {
        out += `<text x="${xs[i]}" y="132" font-size="19" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#222">${tok}</text>`;
      }
    }
  }
  out += `</svg>`;
  return out;
}

/** drawAddTableArrowWS102a(input) : 위쪽에 +k 화살표가 달린 2열 덧셈 표를 그린다 (4쪽)
 *  input: { add:3, rows:[['4','㉠'],['6','㉡'],['3','㉢'],['1','㉣']] } */
function drawAddTableArrowWS102a(input) {
  const { add = 1, rows = [] } = input;
  const W = 220, rowH = 34, topY = 54;
  const H = topY + rows.length * rowH + 14;
  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  out += `<path d="M 66 52 Q 110 8 152 48" fill="none" stroke="#f0b04a" stroke-width="3.5"/>`;
  out += `<polygon points="155,52 145,48 153,40" fill="#f0b04a"/>`;
  out += `<ellipse cx="110" cy="26" rx="22" ry="13" fill="#ffffff" stroke="#a8c97f" stroke-width="1.8"/>`;
  out += `<text x="110" y="32" font-size="16" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#222">+${add}</text>`;
  for (let r = 0; r < rows.length; r++) {
    const y = topY + r * rowH;
    const leftVal = String(rows[r][0]);
    const rightVal = String(rows[r][1]);
    out += `<rect x="30" y="${y}" width="80" height="${rowH}" fill="#d8e6eb" stroke="#6aa5b8" stroke-width="1.5"/>`;
    out += `<rect x="110" y="${y}" width="80" height="${rowH}" fill="#ffffff" stroke="#6aa5b8" stroke-width="1.5"/>`;
    out += `<text x="70" y="${y + 23}" font-size="17" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#222">${leftVal}</text>`;
    if (rightVal && rightVal !== '□') {
      out += `<text x="150" y="${y + 23}" font-size="17" font-family="sans-serif" text-anchor="middle" fill="#333">${rightVal}</text>`;
    }
  }
  out += `</svg>`;
  return out;
}

/** drawMissingAddPictureWS102a(input) : 빈 상자가 포함된 왼쪽 상자 → 오른쪽 전체 상자와 덧셈식을 그린다 (7쪽)
 *  input: { kind:'클로버', color:'초록', given:3, total:4, blankPos:'right'|'left', eq:['3','+','□','=','4'] } */
function drawMissingAddPictureWS102a(input) {
  const { kind = '클로버', color = '초록', given = 3, total = 4, blankPos = 'right', eq = [] } = input;
  const W = 320, H = 152;
  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  out += `<rect x="12" y="10" width="132" height="92" rx="10" fill="#fdebd0" stroke="#e5a97c" stroke-width="2"/>`;
  if (blankPos === 'right') {
    for (const [px, py] of layoutGridPos102a(given, 16, 16, 74, 80)) {
      out += drawItemIcone102a(kind, px, py, 9, color);
    }
    out += `<rect x="92" y="20" width="44" height="72" rx="7" fill="#ffffff" stroke="#e5a97c" stroke-width="1.8"/>`;
  } else {
    out += `<rect x="20" y="20" width="44" height="72" rx="7" fill="#ffffff" stroke="#e5a97c" stroke-width="1.8"/>`;
    for (const [px, py] of layoutGridPos102a(given, 66, 16, 74, 80)) {
      out += drawItemIcone102a(kind, px, py, 9, color);
    }
  }
  out += `<path d="M 149 56 L 167 56" stroke="#6aa5b8" stroke-width="3.5" stroke-linecap="round"/>`;
  out += `<polygon points="171,56 162,50 162,62" fill="#6aa5b8"/>`;
  out += `<rect x="176" y="10" width="132" height="92" rx="10" fill="#fdebd0" stroke="#e5a97c" stroke-width="2"/>`;
  for (const [px, py] of layoutGridPos102a(total, 182, 16, 120, 80)) {
    out += drawItemIcone102a(kind, px, py, 9, color);
  }
  if (eq.length === 5) {
    const xs = [98, 128, 158, 188, 218];
    for (let i = 0; i < 5; i++) {
      const tok = String(eq[i]);
      if (tok === '□' || tok === '' || /^[㉠-㉭]$/.test(tok)) {
        out += `<rect x="${xs[i] - 16}" y="110" width="32" height="32" rx="4" fill="#ffffff" stroke="#f0b04a" stroke-width="2"/>`;
        if (/^[㉠-㉭]$/.test(tok)) {
          out += `<text x="${xs[i]}" y="132" font-size="17" font-family="sans-serif" text-anchor="middle" fill="#333">${tok}</text>`;
        }
      } else {
        out += `<text x="${xs[i]}" y="132" font-size="19" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#222">${tok}</text>`;
      }
    }
  }
  out += `</svg>`;
  return out;
}

/** drawJumpArrowAddWS102a(input) : 두 수 상자와 위쪽 휜 덧셈 화살표를 그린다 (10쪽)
 *  input: { left:'5', right:'7', top:'+□' } */
function drawJumpArrowAddWS102a(input) {
  const { left = '', right = '', top = '+' } = input;
  const W = 240, H = 112;
  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  out += `<path d="M 65 56 Q 120 8 173 52" fill="none" stroke="#9cc4cc" stroke-width="4"/>`;
  out += `<polygon points="177,56 165,52 174,43" fill="#9cc4cc"/>`;
  out += `<ellipse cx="120" cy="27" rx="30" ry="15" fill="#ffffff" stroke="#b2d8a3" stroke-width="1.8"/>`;
  out += `<text x="120" y="33" font-size="17" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#222">${top}</text>`;
  const drawBox = (x, val) => {
    const isBlank = val === '' || val === '□' || /^[㉠-㉭]$/.test(String(val));
    out += `<rect x="${x}" y="58" width="66" height="40" rx="9" fill="${isBlank ? '#ffffff' : '#fdebd0'}" stroke="#f0b04a" stroke-width="2"/>`;
    if (val && val !== '□') {
      out += `<text x="${x + 33}" y="84" font-size="18" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#222">${val}</text>`;
    }
  };
  drawBox(32, String(left));
  drawBox(142, String(right));
  out += `</svg>`;
  return out;
}

/** drawSubPictureWS102a(input) : 덜어내기·지우기·짝짓기 뺄셈 그림과 아래 뺄셈식을 그린다 (13쪽)
 *  input: { mode:'takeAway'|'crossOut'|'compare', kind:'사과', color:'빨강', kind2?:'피자', total:5, sub:4, eq:['5','-','4','=','□'] } */
function drawSubPictureWS102a(input) {
  const { mode = 'takeAway', kind = '사과', color = '빨강', kind2 = '피자', total = 5, sub = 2, eq = [] } = input;
  const W = 310, H = 162;
  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  out += `<rect x="14" y="18" width="282" height="90" rx="12" fill="#fffdf9" stroke="#9cc4cc" stroke-width="2"/>`;
  if (mode === 'takeAway') {
    const remain = total - sub;
    const step = 250 / (total + 0.5);
    const boxX = 28 + remain * step;
    const boxW = sub * step + 10;
    out += `<rect x="${boxX}" y="28" width="${boxW}" height="70" rx="8" fill="#d9edf7"/>`;
    out += `<path d="M ${boxX + boxW / 2} 28 Q ${boxX + boxW / 2 + 14} 8 ${boxX + boxW / 2 + 34} 10" fill="none" stroke="#d6336c" stroke-width="3"/>`;
    out += `<polygon points="${boxX + boxW / 2 + 38},10 ${boxX + boxW / 2 + 29},5 ${boxX + boxW / 2 + 30},16" fill="#d6336c"/>`;
    for (let i = 0; i < total; i++) {
      const cx = 42 + i * step;
      out += drawItemIcone102a(kind, cx, 63, 10, color);
    }
  } else if (mode === 'crossOut') {
    const pts = layoutGridPos102a(total, 22, 24, 266, 78);
    for (let i = 0; i < total; i++) {
      const [px, py] = pts[i];
      out += drawItemIcone102a(kind, px, py, 10, color);
      if (i >= total - sub) {
        out += `<line x1="${px + 10}" y1="${py - 12}" x2="${px - 10}" y2="${py + 12}" stroke="#e03131" stroke-width="2.4"/>`;
      }
    }
  } else {
    const step = 252 / (total + 0.5);
    for (let i = 0; i < total; i++) {
      const cx = 38 + i * step;
      out += drawItemIcone102a(kind, cx, 42, 9, color);
      if (i < sub) {
        out += `<line x1="${cx}" y1="54" x2="${cx}" y2="70" stroke="#adb5bd" stroke-width="1.5" stroke-dasharray="2,2"/>`;
        out += drawItemIcone102a(kind2, cx, 84, 9, '노랑');
      }
    }
  }
  if (eq.length === 5) {
    const xs = [95, 123, 151, 179, 213];
    for (let i = 0; i < 5; i++) {
      const tok = String(eq[i]);
      if (tok === '□' || tok === '' || /^[㉠-㉭]$/.test(tok)) {
        out += `<rect x="${xs[i] - 16}" y="118" width="32" height="32" rx="4" fill="#ffffff" stroke="#f0b04a" stroke-width="2"/>`;
        if (/^[㉠-㉭]$/.test(tok)) {
          out += `<text x="${xs[i]}" y="140" font-size="17" font-family="sans-serif" text-anchor="middle" fill="#333">${tok}</text>`;
        }
      } else {
        out += `<text x="${xs[i]}" y="140" font-size="19" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#222">${tok}</text>`;
      }
    }
  }
  out += `</svg>`;
  return out;
}

const NEW_TOOLS = {
  drawAddTwoBoxesWS102a,
  drawAddTableArrowWS102a,
  drawMissingAddPictureWS102a,
  drawJumpArrowAddWS102a,
  drawSubPictureWS102a
};


Object.assign(WS,NEW_TOOLS);}
{
function drawItemIconE102b(kind, cx, cy) {
  if (kind === '바나나') {
    return '<path d="M ' + (cx - 7) + ' ' + (cy + 7) + ' Q ' + (cx + 9) + ' ' + (cy + 4) + ' ' + (cx + 5) + ' ' + (cy - 9) + ' Q ' + (cx + 1) + ' ' + (cy + 1) + ' ' + (cx - 7) + ' ' + (cy + 7) + ' Z" fill="#f7dc6f" stroke="#d4ac0d" stroke-width="1.4"/>';
  }
  if (kind === '수박') {
    return '<path d="M ' + (cx - 9) + ' ' + (cy + 6) + ' L ' + cx + ' ' + (cy - 9) + ' L ' + (cx + 9) + ' ' + (cy + 6) + ' Z" fill="#ec7063" stroke="#27ae60" stroke-width="2"/>' +
      '<circle cx="' + (cx - 2) + '" cy="' + (cy + 1) + '" r="1.2" fill="#2c3e50"/><circle cx="' + (cx + 2) + '" cy="' + (cy + 2) + '" r="1.2" fill="#2c3e50"/><circle cx="' + cx + '" cy="' + (cy - 2) + '" r="1.2" fill="#2c3e50"/>';
  }
  if (kind === '별') {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 10 : 4.5;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      pts.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1));
    }
    return '<polygon points="' + pts.join(' ') + '" fill="#f8c471" stroke="#d68910" stroke-width="1.3"/>';
  }
  if (kind === '당근') {
    return '<path d="M ' + (cx - 4) + ' ' + (cy - 4) + ' L ' + (cx + 4) + ' ' + (cy - 4) + ' L ' + cx + ' ' + (cy + 9) + ' Z" fill="#eb984e" stroke="#ca6f1e" stroke-width="1.3"/>' +
      '<path d="M ' + (cx - 3) + ' ' + (cy - 4) + ' Q ' + cx + ' ' + (cy - 10) + ' ' + (cx + 3) + ' ' + (cy - 4) + '" fill="#52be80" stroke="#27ae60" stroke-width="1.2"/>';
  }
  if (kind === '도토리') {
    return '<ellipse cx="' + cx + '" cy="' + (cy + 2) + '" rx="6" ry="7" fill="#d39e6c" stroke="#875a33" stroke-width="1.3"/>' +
      '<path d="M ' + (cx - 7) + ' ' + (cy - 1) + ' Q ' + cx + ' ' + (cy - 9) + ' ' + (cx + 7) + ' ' + (cy - 1) + ' Z" fill="#875a33"/>';
  }
  if (kind === '책') {
    return '<rect x="' + (cx - 7) + '" y="' + (cy - 8) + '" width="14" height="16" rx="2" fill="#48c9b0" stroke="#148f77" stroke-width="1.4"/>' +
      '<line x1="' + (cx - 4) + '" y1="' + (cy - 8) + '" x2="' + (cx - 4) + '" y2="' + (cy + 8) + '" stroke="#148f77" stroke-width="1.2"/>';
  }
  if (kind === '사과') {
    return '<circle cx="' + cx + '" cy="' + (cy + 1) + '" r="8" fill="#f1948a" stroke="#c0392b" stroke-width="1.3"/>' +
      '<path d="M ' + cx + ' ' + (cy - 7) + ' Q ' + (cx + 4) + ' ' + (cy - 11) + ' ' + (cx + 6) + ' ' + (cy - 7) + '" fill="none" stroke="#27ae60" stroke-width="1.6"/>';
  }
  return '<circle cx="' + cx + '" cy="' + cy + '" r="8" fill="#85c1e9" stroke="#2874a6" stroke-width="1.3"/>';
}

/** drawSubTableArce102b(input) : 위쪽 휜 화살표 연산과 2열 세로 표 (2쪽)
 *  { op:'-4', rows:[[6,'㉠'],[5,'㉡'],[7,'㉢'],[4,'㉣']] } */
function drawSubTableArce102b(input) {
  const op = String(input.op || '-1');
  const rows = input.rows || [];
  const W = 240, rowH = 34, topY = 58, H = topY + rows.length * rowH + 14;
  const x0 = 40, colW = 80;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<path d="M ' + (x0 + 40) + ' ' + (topY - 4) + ' Q ' + (x0 + colW) + ' 8 ' + (x0 + colW + 40) + ' ' + (topY - 6) + '" fill="none" stroke="#e6a817" stroke-width="3.5"/>';
  s += '<polygon points="' + (x0 + colW + 40) + ',' + (topY - 2) + ' ' + (x0 + colW + 31) + ',' + (topY - 12) + ' ' + (x0 + colW + 45) + ',' + (topY - 14) + '" fill="#e6a817"/>';
  s += '<ellipse cx="' + (x0 + colW) + '" cy="25" rx="23" ry="15" fill="#ffffff" stroke="#c8d6a1" stroke-width="1.8"/>';
  s += '<text x="' + (x0 + colW) + '" y="31" font-size="16" font-family="sans-serif" text-anchor="middle" fill="#222">' + op + '</text>';
  for (let i = 0; i < rows.length; i++) {
    const y = topY + i * rowH;
    const leftVal = String(rows[i][0]);
    const rightVal = String(rows[i][1]);
    s += '<rect x="' + x0 + '" y="' + y + '" width="' + colW + '" height="' + rowH + '" fill="#d6e6ea" stroke="#5b9aa9" stroke-width="1.5"/>';
    s += '<rect x="' + (x0 + colW) + '" y="' + y + '" width="' + colW + '" height="' + rowH + '" fill="#ffffff" stroke="#5b9aa9" stroke-width="1.5"/>';
    s += '<text x="' + (x0 + colW / 2) + '" y="' + (y + 23) + '" font-size="17" font-family="sans-serif" text-anchor="middle" fill="#222">' + leftVal + '</text>';
    if (rightVal) {
      s += '<text x="' + (x0 + colW + colW / 2) + '" y="' + (y + 23) + '" font-size="17" font-family="sans-serif" text-anchor="middle" fill="#222">' + rightVal + '</text>';
    }
  }
  s += '</svg>';
  return s;
}

/** drawEqualizeSubBoxe102b(input) : 양쪽 수가 같아지게 만드는 그림 상자 2개와 아래 뺄셈식 (5쪽)
 *  { kind:'바나나'|'수박'|'별'|'당근'|'도토리'|'책'|'사과', left:5, right:2, blank:'□' } */
function drawEqualizeSubBoxe102b(input) {
  const kind = input.kind || '바나나';
  const left = Number(input.left) || 5;
  const right = Number(input.right) || 2;
  const blank = input.blank == null ? '□' : String(input.blank);
  const W = 310, H = 138;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="14" y="12" width="150" height="72" rx="8" fill="#ffffff" stroke="#85c1e9" stroke-width="2"/>';
  s += '<rect x="190" y="12" width="106" height="72" rx="8" fill="#ffffff" stroke="#85c1e9" stroke-width="2"/>';
  s += '<path d="M 169 48 L 182 48" stroke="#f5b041" stroke-width="3.5" stroke-linecap="round"/>';
  s += '<polygon points="185,48 177,42 177,54" fill="#f5b041"/>';

  function placeItems(x, y, w, h, cnt) {
    let out = '';
    if (cnt <= 5) {
      const step = w / (cnt + 1);
      for (let i = 0; i < cnt; i++) out += drawItemIconE102b(kind, x + step * (i + 1), y + h / 2);
    } else {
      const topCnt = Math.ceil(cnt / 2);
      const botCnt = cnt - topCnt;
      const step1 = w / (topCnt + 1);
      const step2 = w / (botCnt + 1);
      for (let i = 0; i < topCnt; i++) out += drawItemIconE102b(kind, x + step1 * (i + 1), y + 22);
      for (let i = 0; i < botCnt; i++) out += drawItemIconE102b(kind, x + step2 * (i + 1), y + 50);
    }
    return out;
  }
  s += placeItems(14, 12, 150, 72, left);
  s += placeItems(190, 12, 106, 72, right);

  s += '<text x="103" y="117" font-size="19" font-family="sans-serif" text-anchor="middle" fill="#222">' + left + '  −</text>';
  s += '<rect x="131" y="94" width="32" height="32" fill="#ffffff" stroke="#888888" stroke-width="1.5"/>';
  if (blank && blank !== '□') {
    s += '<text x="147" y="117" font-size="18" font-family="sans-serif" text-anchor="middle" fill="#222">' + blank + '</text>';
  }
  s += '<text x="193" y="117" font-size="19" font-family="sans-serif" text-anchor="middle" fill="#222">=  ' + right + '</text>';
  s += '</svg>';
  return s;
}

/** drawArcJumpBoxese102b(input) : 휜 화살표로 연결된 두 상자 (8쪽)
 *  { left:'6'|'', right:'4', op:'-□'|'-4' } */
function drawArcJumpBoxese102b(input) {
  const left = input.left == null ? '' : String(input.left);
  const right = input.right == null ? '' : String(input.right);
  const op = input.op == null ? '-' : String(input.op);
  const W = 230, H = 96;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<path d="M 55 50 Q 115 4 172 48" fill="none" stroke="#9cc4cc" stroke-width="3.5"/>';
  s += '<polygon points="175,50 165,43 175,37" fill="#9cc4cc"/>';
  s += '<ellipse cx="115" cy="23" rx="26" ry="15" fill="#ffffff" stroke="#a9cba4" stroke-width="1.6"/>';
  s += '<text x="115" y="29" font-size="16" font-family="sans-serif" text-anchor="middle" fill="#222">' + op + '</text>';

  const leftFill = left === '' ? '#ffffff' : '#fdebd0';
  const rightFill = right === '' ? '#ffffff' : '#fdebd0';
  s += '<rect x="28" y="50" width="56" height="34" rx="7" fill="' + leftFill + '" stroke="#f0b04a" stroke-width="2"/>';
  s += '<rect x="146" y="50" width="56" height="34" rx="7" fill="' + rightFill + '" stroke="#f0b04a" stroke-width="2"/>';
  if (left !== '') s += '<text x="56" y="73" font-size="18" font-family="sans-serif" text-anchor="middle" fill="#222">' + left + '</text>';
  if (right !== '') s += '<text x="174" y="73" font-size="18" font-family="sans-serif" text-anchor="middle" fill="#222">' + right + '</text>';
  s += '</svg>';
  return s;
}

/** drawColorGridPuzzlee102b(input) : 5×5 격자 안의 □가 있는 뺄셈식 색칠 퍼즐 (10쪽)
 *  { cells: string[25] } */
function drawColorGridPuzzlee102b(input) {
  const cells = input.cells || [];
  const W = 336, H = 266;
  const x0 = 8, y0 = 8, cw = 64, ch = 50;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="' + (x0 - 3) + '" y="' + (y0 - 3) + '" width="' + (cw * 5 + 6) + '" height="' + (ch * 5 + 6) + '" rx="6" fill="#d7bde2" stroke="#a569bd" stroke-width="2"/>';
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      const x = x0 + c * cw, y = y0 + r * ch;
      const expr = String(cells[r * 5 + c] || '');
      s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="#fdfefe" stroke="#c39bd3" stroke-width="1.5"/>';
      s += '<text x="' + (x + cw / 2) + '" y="' + (y + 31) + '" font-size="15" font-family="sans-serif" text-anchor="middle" fill="#222">' + expr + '</text>';
    }
  }
  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawSubTableArce102b: drawSubTableArce102b,
  drawEqualizeSubBoxe102b: drawEqualizeSubBoxe102b,
  drawArcJumpBoxese102b: drawArcJumpBoxese102b,
  drawColorGridPuzzlee102b: drawColorGridPuzzlee102b
};


Object.assign(WS,NEW_TOOLS);}
{
/** drawBeadRingsAdde103b(input) : 10개씩 꿴 구슬 고리 묶음과 낱개 구슬 상자 및 아래 덧셈식을 그린다 (1쪽)
 *  input: { tens:4, ones:5, eq:'40 + 5 = □' } */
function drawBeadRingsAdde103b(input) {
  const tens = input.tens || 4;
  const ones = input.ones || 1;
  const eq = input.eq || (tens * 10 + ' + ' + ones + ' = □');
  const W = 320, H = 135;
  const ringColors = ['#f4a7b9', '#a8d8b9', '#f9d27d', '#a0c4e2', '#d2b4de', '#f5b082', '#a8d8b9', '#f4a7b9', '#f9d27d', '#a0c4e2'];
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  svg += '<rect x="14" y="10" width="292" height="68" rx="6" fill="#ffffff" stroke="#888888" stroke-width="1.5"/>';
  const startX = 48, gapX = 52, cy = 44, R = 17;
  for (let t = 0; t < tens; t++) {
    const cx = startX + t * gapX;
    svg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#666666" stroke-width="1.2"/>';
    for (let k = 0; k < 10; k++) {
      const ang = (k * 36 - 90) * Math.PI / 180;
      const bx = (cx + R * Math.cos(ang)).toFixed(1);
      const by = (cy + R * Math.sin(ang)).toFixed(1);
      svg += '<circle cx="' + bx + '" cy="' + by + '" r="4.8" fill="' + ringColors[k] + '" stroke="#444444" stroke-width="1"/>';
    }
  }
  const ox = startX + tens * gapX + 12;
  if (ones === 10) {
    for (let k = 0; k < 10; k++) {
      const ang = (k * 36 - 90) * Math.PI / 180;
      const bx = (ox + 4 + R * Math.cos(ang)).toFixed(1);
      const by = (cy + R * Math.sin(ang)).toFixed(1);
      svg += '<circle cx="' + bx + '" cy="' + by + '" r="4.8" fill="' + ringColors[k] + '" stroke="#444444" stroke-width="1"/>';
    }
  } else {
    const pos = [
      [0, -14], [14, -10], [-12, 2], [2, 2], [16, 4],
      [-10, 15], [4, 16], [18, 15], [-14, -11]
    ];
    for (let i = 0; i < ones; i++) {
      const p = pos[i % pos.length];
      const bx = ox + 4 + p[0];
      const by = cy + p[1];
      svg += '<circle cx="' + bx + '" cy="' + by + '" r="4.8" fill="' + ringColors[i % 10] + '" stroke="#444444" stroke-width="1"/>';
    }
  }
  const parts = eq.split('□');
  if (parts.length === 2) {
    svg += '<text x="148" y="112" font-family="sans-serif" font-size="20" font-weight="bold" fill="#222222" text-anchor="end">' + parts[0] + '</text>';
    svg += '<rect x="156" y="90" width="38" height="32" rx="4" fill="#ffffff" stroke="#f0b04a" stroke-width="2"/>';
  } else {
    svg += '<text x="160" y="112" font-family="sans-serif" font-size="20" font-weight="bold" fill="#222222" text-anchor="middle">' + eq + '</text>';
  }
  svg += '</svg>';
  return svg;
}

/** drawStepOneFlowe103b(input) : 이전 수·다음 수 화살표 흐름과 아래 +1/-1 식을 그린다 (3, 4, 5, 6, 7, 8쪽)
 *  input: { mode:'next'|'prev'|'stripAndFlow'|'bothWithEq', n:12, labels:['㉠','㉡','㉢','㉣'] } */
function drawStepOneFlowe103b(input) {
  const mode = input.mode || 'next';
  const n = input.n;
  const L = input.labels || ['㉠', '㉡', '㉢', '㉣'];
  const drawBox = (x, y, w, h, txt, round) => {
    const r = round ? 8 : 3;
    let s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="#ffffff" stroke="#f0b04a" stroke-width="2"/>';
    if (txt) s += '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 6) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#222222" text-anchor="middle">' + txt + '</text>';
    return s;
  };
  const drawArrow = (x1, x2, y, topTxt) => {
    const dir = x2 > x1 ? 1 : -1;
    const tip = x2;
    const base = x2 - dir * 10;
    let s = '<line x1="' + x1 + '" y1="' + y + '" x2="' + base + '" y2="' + y + '" stroke="#9cc4cc" stroke-width="4"/>';
    s += '<polygon points="' + tip + ',' + y + ' ' + base + ',' + (y - 6) + ' ' + base + ',' + (y + 6) + '" fill="#9cc4cc"/>';
    if (topTxt) {
      s += '<text x="' + ((x1 + x2) / 2) + '" y="' + (y - 10) + '" font-family="sans-serif" font-size="15" fill="#222222" text-anchor="middle">' + topTxt + '</text>';
    }
    return s;
  };
  if (mode === 'next' || mode === 'prev') {
    const W = 280, H = 125;
    let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    if (mode === 'next') {
      svg += '<text x="55" y="44" font-family="sans-serif" font-size="20" font-weight="bold" fill="#222222" text-anchor="middle">' + n + '</text>';
      svg += drawArrow(80, 175, 38, '다음 수');
      svg += drawBox(185, 18, 44, 40, L[0], true);
    } else {
      svg += drawBox(50, 18, 44, 40, L[0], true);
      svg += drawArrow(195, 102, 38, '이전 수');
      svg += '<text x="220" y="44" font-family="sans-serif" font-size="20" font-weight="bold" fill="#222222" text-anchor="middle">' + n + '</text>';
    }
    const op = mode === 'next' ? '+' : '-';
    svg += '<text x="155" y="102" font-family="sans-serif" font-size="20" font-weight="bold" fill="#222222" text-anchor="end">' + n + ' ' + op + ' 1 =</text>';
    svg += drawBox(166, 80, 44, 34, L[1], false);
    svg += '</svg>';
    return svg;
  }
  if (mode === 'stripAndFlow') {
    const W = 336, H = 105;
    let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    svg += '<rect x="10" y="20" width="40" height="36" rx="6" fill="#ffffff" stroke="#f0b04a" stroke-width="2"/>';
    svg += '<text x="30" y="44" font-family="sans-serif" font-size="17" font-weight="bold" fill="#222222" text-anchor="middle">' + L[0] + '</text>';
    svg += '<rect x="50" y="20" width="40" height="36" fill="#fdebd0" stroke="#f0b04a" stroke-width="2"/>';
    svg += '<text x="70" y="44" font-family="sans-serif" font-size="18" font-weight="bold" fill="#222222" text-anchor="middle">' + n + '</text>';
    svg += '<rect x="90" y="20" width="40" height="36" rx="6" fill="#ffffff" stroke="#f0b04a" stroke-width="2"/>';
    svg += '<text x="110" y="44" font-family="sans-serif" font-size="17" font-weight="bold" fill="#222222" text-anchor="middle">' + L[1] + '</text>';
    svg += '<path d="M 66 58 Q 48 74 32 60" fill="none" stroke="#9cc4cc" stroke-width="2"/>';
    svg += '<polygon points="30,58 37,60 33,65" fill="#9cc4cc"/>';
    svg += '<path d="M 74 58 Q 92 74 108 60" fill="none" stroke="#9cc4cc" stroke-width="2"/>';
    svg += '<polygon points="110,58 107,65 103,60" fill="#9cc4cc"/>';
    svg += '<text x="45" y="88" font-family="sans-serif" font-size="13" fill="#222222" text-anchor="middle">이전 수</text>';
    svg += '<text x="95" y="88" font-family="sans-serif" font-size="13" fill="#222222" text-anchor="middle">다음 수</text>';
    svg += drawBox(152, 20, 38, 36, L[2], true);
    svg += drawArrow(226, 196, 38, '-1');
    svg += '<text x="242" y="44" font-family="sans-serif" font-size="18" font-weight="bold" fill="#222222" text-anchor="middle">' + n + '</text>';
    svg += drawArrow(258, 288, 38, '+1');
    svg += drawBox(292, 20, 38, 36, L[3], true);
    svg += '</svg>';
    return svg;
  }
  const W = 300, H = 160;
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  svg += drawBox(20, 18, 42, 38, L[0], true);
  svg += drawArrow(126, 68, 37, '이전 수');
  svg += '<text x="150" y="44" font-family="sans-serif" font-size="19" font-weight="bold" fill="#222222" text-anchor="middle">' + n + '</text>';
  svg += drawArrow(174, 232, 37, '다음 수');
  svg += drawBox(238, 18, 42, 38, L[1], true);
  svg += '<text x="155" y="96" font-family="sans-serif" font-size="19" font-weight="bold" fill="#222222" text-anchor="end">' + n + ' + 1 =</text>';
  svg += drawBox(165, 74, 42, 32, L[2], false);
  svg += '<text x="155" y="138" font-family="sans-serif" font-size="19" font-weight="bold" fill="#222222" text-anchor="end">' + n + ' - 1 =</text>';
  svg += drawBox(165, 116, 42, 32, L[3], false);
  svg += '</svg>';
  return svg;
}

/** drawBetweenBoxArrowe103b(input) : 두 수 상자와 화살표, 괄호 빈칸을 그린다 (12쪽)
 *  input: { pairText:'42와 44', blank:'□' } */
function drawBetweenBoxArrowe103b(input) {
  const pairText = input.pairText || '42와 44';
  const blank = input.blank || '□';
  const W = 310, H = 64;
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  svg += '<rect x="14" y="12" width="110" height="40" rx="6" fill="#fdebd0" stroke="#f0b04a" stroke-width="2"/>';
  svg += '<text x="69" y="38" font-family="sans-serif" font-size="18" font-weight="bold" fill="#222222" text-anchor="middle">' + pairText + '</text>';
  svg += '<line x1="138" y1="32" x2="156" y2="32" stroke="#a3c9a8" stroke-width="4" stroke-linecap="round"/>';
  svg += '<polygon points="164,32 153,25 153,39" fill="#a3c9a8"/>';
  svg += '<text x="176" y="38" font-family="sans-serif" font-size="20" fill="#222222">(</text>';
  svg += '<text x="235" y="38" font-family="sans-serif" font-size="18" font-weight="bold" fill="#222222" text-anchor="middle">' + blank + '</text>';
  svg += '<text x="288" y="38" font-family="sans-serif" font-size="20" fill="#222222">)</text>';
  svg += '</svg>';
  return svg;
}

/** drawCompareBundlesAndCubese103b(input) : 막대 묶음 또는 수 모형 두 상자와 아래 비교 문장을 그린다 (13, 14쪽)
 *  input: { kind:'sticks'|'bars'|'cubes', left:26, right:32, lines:['26은 32보다 ( 큽니다, 작습니다 ).'] } */
function drawCompareBundlesAndCubese103b(input) {
  const kind = input.kind || 'sticks';
  const left = input.left || 26;
  const right = input.right || 32;
  const lines = input.lines || [];
  const W = 336, boxH = 96, H = boxH + 22 + lines.length * 28;
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  const drawSide = (x0, y0, w, h, val, isRight) => {
    let s = '<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" rx="8" fill="#ffffff" stroke="#d9b38c" stroke-width="2"/>';
    const tens = Math.floor(val / 10);
    const ones = val % 10;
    if (kind === 'sticks') {
      const cMain = isRight ? '#e06688' : '#7eb85c';
      const cDark = isRight ? '#b33c5e' : '#568c38';
      const startX = x0 + 10;
      for (let t = 0; t < tens; t++) {
        const bx = startX + t * 23;
        const by = y0 + 16;
        for (let k = 0; k < 4; k++) {
          s += '<rect x="' + (bx + k * 4) + '" y="' + by + '" width="3.5" height="60" rx="1" fill="' + cMain + '" stroke="' + cDark + '" stroke-width="0.7"/>';
        }
        s += '<rect x="' + (bx - 1) + '" y="' + (by + 24) + '" width="18" height="13" rx="2" fill="#f5d76e" stroke="#c9a536" stroke-width="0.8"/>';
        s += '<text x="' + (bx + 8) + '" y="' + (by + 34) + '" font-family="sans-serif" font-size="9.5" font-weight="bold" fill="#222222" text-anchor="middle">10</text>';
      }
      const ox = startX + tens * 23 + 3;
      for (let i = 0; i < ones; i++) {
        const sx = ox + i * 5.2;
        s += '<rect x="' + sx + '" y="' + (y0 + 20) + '" width="3.5" height="56" rx="1" fill="' + cMain + '" stroke="' + cDark + '" stroke-width="0.7"/>';
      }
    } else if (kind === 'bars') {
      const bx = x0 + 14;
      for (let t = 0; t < tens; t++) {
        const by = y0 + 10 + t * 14;
        s += '<rect x="' + bx + '" y="' + by + '" width="110" height="10" fill="#2b3e99" stroke="#1a2666" stroke-width="0.8"/>';
        for (let k = 1; k < 10; k++) {
          s += '<line x1="' + (bx + k * 11) + '" y1="' + by + '" x2="' + (bx + k * 11) + '" y2="' + (by + 10) + '" stroke="#7c8fe0" stroke-width="0.7"/>';
        }
      }
      const oy = y0 + 12 + tens * 14;
      for (let i = 0; i < ones; i++) {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const cx = bx + col * 22;
        const cy = oy + row * 13;
        s += '<rect x="' + cx + '" y="' + cy + '" width="11" height="10" fill="#2b3e99" stroke="#1a2666" stroke-width="0.8"/>';
      }
    } else {
      const bx = x0 + 14;
      for (let t = 0; t < tens; t++) {
        const by = y0 + 10 + t * 14;
        s += '<rect x="' + bx + '" y="' + by + '" width="110" height="10" fill="#5b8bd9" stroke="#365d9e" stroke-width="0.8"/>';
        for (let k = 1; k < 10; k++) {
          s += '<line x1="' + (bx + k * 11) + '" y1="' + by + '" x2="' + (bx + k * 11) + '" y2="' + (by + 10) + '" stroke="#a6c4f2" stroke-width="0.7"/>';
        }
      }
      const oy = y0 + 12 + tens * 14;
      for (let i = 0; i < ones; i++) {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const cx = bx + col * 22;
        const cy = oy + row * 13;
        s += '<rect x="' + cx + '" y="' + cy + '" width="11" height="10" fill="#e66c55" stroke="#b34430" stroke-width="0.8"/>';
      }
    }
    return s;
  };

  svg += drawSide(10, 8, 154, boxH, left, false);
  svg += drawSide(172, 8, 154, boxH, right, true);
  for (let i = 0; i < lines.length; i++) {
    svg += '<text x="168" y="' + (boxH + 34 + i * 26) + '" font-family="sans-serif" font-size="16" font-weight="bold" fill="#222222" text-anchor="middle">' + lines[i] + '</text>';
  }
  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawBeadRingsAdde103b,
  drawStepOneFlowe103b,
  drawBetweenBoxArrowe103b,
  drawCompareBundlesAndCubese103b
};


Object.assign(WS,NEW_TOOLS);}
{
function escXml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** drawPouchAndThreeBoxese103c(input) : 왼쪽 주머니 속 수와 오른쪽 3칸 수 상자를 그린다 (7쪽)
 *  input: { target: 38, nums: [24, 32, 40] } */
function drawPouchAndThreeBoxese103c(input) {
  const target = input.target;
  const nums = input.nums || [];
  const W = 280, H = 90;
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  // 주머니
  svg += '<path d="M 45 26 C 35 16, 65 16, 55 26 Z" fill="#cde6f5" stroke="#5da0c8" stroke-width="1.5"/>';
  svg += '<ellipse cx="50" cy="54" rx="28" ry="22" fill="#e8f4fa" stroke="#5da0c8" stroke-width="1.8"/>';
  svg += '<path d="M 41 27 Q 50 31 59 27" fill="none" stroke="#d4a048" stroke-width="2.5" stroke-linecap="round"/>';
  svg += '<text x="50" y="60" font-family="sans-serif" font-size="18" font-weight="bold" fill="#222" text-anchor="middle">' + escXml(target) + '</text>';
  // 오른쪽 3칸 상자
  const bx = 105, by = 32, cw = 50, ch = 44;
  for (let i = 0; i < 3; i++) {
    const x = bx + i * cw;
    svg += '<rect x="' + x + '" y="' + by + '" width="' + cw + '" height="' + ch + '" fill="#d7cce6" stroke="#7c6896" stroke-width="1.5"/>';
    svg += '<text x="' + (x + cw / 2) + '" y="' + (by + 28) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#222" text-anchor="middle">' + escXml(nums[i]) + '</text>';
  }
  svg += '</svg>';
  return svg;
}

/** drawPinkOrderBoxe103c(input) : 분홍색 둥근 상자 안에 3개 또는 4개의 수를 나란히 그린다 (10, 11쪽)
 *  input: { nums: [17, 37, 27] } */
function drawPinkOrderBoxe103c(input) {
  const nums = input.nums || [];
  const n = nums.length;
  const W = n <= 3 ? 240 : 280, H = 74;
  const bx = 16, by = 12, bw = W - 32, bh = 50;
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  svg += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="10" ry="10" fill="#eccfe2" stroke="#d4a6c4" stroke-width="1.5"/>';
  const step = bw / n;
  for (let i = 0; i < n; i++) {
    const cx = bx + step * (i + 0.5);
    svg += '<text x="' + cx + '" y="' + (by + 31) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#222" text-anchor="middle">' + escXml(nums[i]) + '</text>';
  }
  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawPouchAndThreeBoxese103c: drawPouchAndThreeBoxese103c,
  drawPinkOrderBoxe103c: drawPinkOrderBoxe103c
};


Object.assign(WS,NEW_TOOLS);}
{
/** drawBlocksTwoReadse105a(input) : 왼쪽 십 모형 상자와 오른쪽 수 빈칸 및 두 가지 읽기 빈칸을 그린다 (3쪽)
 *  input: { tens:8, labels:['㉠','㉡','㉢'] } */
function drawBlocksTwoReadse105a(input) {
  const tens = Math.max(1, Math.min(9, Number(input && input.tens) || 6));
  const labels = (input && input.labels) || ['㉠', '㉡', '㉢'];
  const W = 330, H = 136;
  const boxX = 12, boxY = 14, boxW = 148, boxH = 108;
  const barW = 9, segH = 7.4, barH = segH * 10;
  const gap = Math.min(15, (boxW - 24) / tens);
  const totalBarsW = (tens - 1) * gap + barW;
  const startX = boxX + (boxW - totalBarsW) / 2;
  const startY = boxY + (boxH - barH) / 2 + 2;

  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="' + boxX + '" y="' + boxY + '" width="' + boxW + '" height="' + boxH + '" rx="8" fill="#ffffff" stroke="#a6cee8" stroke-width="2"/>';

  for (let i = 0; i < tens; i++) {
    const x = startX + i * gap;
    for (let k = 0; k < 10; k++) {
      const y = startY + k * segH;
      s += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + (barW - 2) + '" height="' + segH.toFixed(1) + '" fill="#5c93c4" stroke="#ffffff" stroke-width="0.6"/>';
      s += '<polygon points="' + (x + barW - 2).toFixed(1) + ',' + y.toFixed(1) + ' ' + (x + barW).toFixed(1) + ',' + (y - 1.8).toFixed(1) + ' ' + (x + barW).toFixed(1) + ',' + (y + segH - 1.8).toFixed(1) + ' ' + (x + barW - 2).toFixed(1) + ',' + (y + segH).toFixed(1) + '" fill="#3d6fa0" stroke="#ffffff" stroke-width="0.4"/>';
    }
    s += '<polygon points="' + x.toFixed(1) + ',' + startY.toFixed(1) + ' ' + (x + 2).toFixed(1) + ',' + (startY - 1.8).toFixed(1) + ' ' + (x + barW).toFixed(1) + ',' + (startY - 1.8).toFixed(1) + ' ' + (x + barW - 2).toFixed(1) + ',' + startY.toFixed(1) + '" fill="#8bb9e0" stroke="#ffffff" stroke-width="0.4"/>';
  }

  const numBoxX = 222, numBoxY = 30, numBoxW = 44, numBoxH = 34;
  s += '<rect x="' + numBoxX + '" y="' + numBoxY + '" width="' + numBoxW + '" height="' + numBoxH + '" rx="4" fill="#ffffff" stroke="#b0b0b0" stroke-width="1.5"/>';
  s += '<text x="' + (numBoxX + numBoxW / 2) + '" y="' + (numBoxY + 23) + '" text-anchor="middle" font-size="16" font-family="sans-serif" fill="#333">' + labels[0] + '</text>';

  const rY = 92;
  s += '<text x="172" y="' + rY + '" font-size="16" font-family="sans-serif" fill="#333">(</text>';
  s += '<text x="198" y="' + rY + '" text-anchor="middle" font-size="16" font-family="sans-serif" fill="#333">' + labels[1] + '</text>';
  s += '<text x="222" y="' + rY + '" font-size="16" font-family="sans-serif" fill="#333">), (</text>';
  s += '<text x="275" y="' + rY + '" text-anchor="middle" font-size="16" font-family="sans-serif" fill="#333">' + labels[2] + '</text>';
  s += '<text x="303" y="' + rY + '" font-size="16" font-family="sans-serif" fill="#333">)</text>';

  s += '</svg>';
  return s;
}

/** drawMatchBeadGridse105a(input) : 왼쪽 10×n 구슬 격자, 가운데 수 육각형, 오른쪽 읽기 말 3열 선 잇기 그림을 그린다 (2쪽 (3))
 *  input: { left:[{label:'(1)',tens:9,color:'초록'},...], mid:[{label:'가',text:'90'},...], right:[{label:'ㄱ',text:'예순'},...] } */
function drawMatchBeadGridse105a(input) {
  const left = (input && input.left) || [];
  const mid = (input && input.mid) || [];
  const right = (input && input.right) || [];
  const n = Math.max(left.length, mid.length, right.length, 3);
  const rowH = 66;
  const W = 336, H = n * rowH + 16;
  const COLORS = {
    '초록': ['#b8e186', '#4d9221'],
    '파랑': ['#a6cee3', '#1f78b4'],
    '주황': ['#fdbf6f', '#e66101'],
    '보라': ['#cab2d6', '#6a3d9a'],
    '분홍': ['#fbb4ae', '#c51b7d'],
    '노랑': ['#fff2ae', '#d99b00']
  };
  const HEX_FILLS = ['#f9d5e5', '#fdebd0', '#d4e6f1', '#e8daef'];

  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  for (let i = 0; i < left.length; i++) {
    const item = left[i];
    const tens = Math.max(1, Math.min(9, Number(item.tens) || 6));
    const cy = 12 + i * rowH + rowH / 2;
    const pal = COLORS[item.color] || COLORS['초록'];
    s += '<text x="10" y="' + (cy + 5) + '" font-size="15" font-family="sans-serif" fill="#333">' + (item.label || '') + '</text>';
    const gx = 38, r = 2.6, dx = 6.2, dy = 5.8;
    const totalH = (tens - 1) * dy;
    const gy0 = cy - totalH / 2;
    for (let row = 0; row < tens; row++) {
      for (let col = 0; col < 10; col++) {
        const bx = gx + col * dx;
        const by = gy0 + row * dy;
        s += '<circle cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" r="' + r + '" fill="' + pal[0] + '" stroke="' + pal[1] + '" stroke-width="0.8"/>';
      }
    }
    s += '<circle cx="114" cy="' + cy.toFixed(1) + '" r="2.5" fill="#333"/>';
  }

  for (let i = 0; i < mid.length; i++) {
    const item = mid[i];
    const cy = 12 + i * rowH + rowH / 2;
    s += '<circle cx="146" cy="' + cy.toFixed(1) + '" r="2.5" fill="#333"/>';
    s += '<text x="156" y="' + (cy + 5) + '" font-size="15" font-family="sans-serif" fill="#333">' + (item.label || '') + '</text>';
    const hx = 194, hw = 18, hh = 15;
    const pts = [
      (hx - hw) + ',' + cy,
      (hx - hw * 0.55) + ',' + (cy - hh),
      (hx + hw * 0.55) + ',' + (cy - hh),
      (hx + hw) + ',' + cy,
      (hx + hw * 0.55) + ',' + (cy + hh),
      (hx - hw * 0.55) + ',' + (cy + hh)
    ].join(' ');
    s += '<polygon points="' + pts + '" fill="' + HEX_FILLS[i % HEX_FILLS.length] + '"/>';
    s += '<text x="' + hx + '" y="' + (cy + 5) + '" text-anchor="middle" font-size="15" font-weight="bold" font-family="sans-serif" fill="#333">' + item.text + '</text>';
    s += '<circle cx="222" cy="' + cy.toFixed(1) + '" r="2.5" fill="#333"/>';
  }

  for (let i = 0; i < right.length; i++) {
    const item = right[i];
    const cy = 12 + i * rowH + rowH / 2;
    s += '<circle cx="254" cy="' + cy.toFixed(1) + '" r="2.5" fill="#333"/>';
    s += '<text x="264" y="' + (cy + 5) + '" font-size="15" font-family="sans-serif" fill="#333">' + (item.label || '') + '</text>';
    s += '<rect x="284" y="' + (cy - 15).toFixed(1) + '" width="42" height="30" fill="#c9d9ee"/>';
    s += '<text x="305" y="' + (cy + 5) + '" text-anchor="middle" font-size="15" font-family="sans-serif" fill="#333">' + item.text + '</text>';
  }

  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawBlocksTwoReadse105a: drawBlocksTwoReadse105a,
  drawMatchBeadGridse105a: drawMatchBeadGridse105a
};


Object.assign(WS,NEW_TOOLS);}
{
/** drawCompareBundlesAndRingse105b(input) : 10개씩 묶음(막대/구슬고리/수모형) 두 상자와 아래 비교 문장을 그린다 (5쪽)
 *  input: { kind:'sticks'|'rings'|'cubes', left:54, right:51, line:'54는 51보다 ( 큽니다, 작습니다 ).' } */
function drawCompareBundlesAndRingse105b(input) {
  const kind = input.kind || 'sticks';
  const left = Number(input.left);
  const right = Number(input.right);
  const line = String(input.line || '');
  const W = 340, H = 136;
  const boxW = 148, boxH = 82, boxY = 10, leftX = 14, rightX = 178;

  function drawSticks(x0, y0, num, isRight) {
    const tens = Math.floor(num / 10);
    const ones = num % 10;
    const fill = isRight ? '#e85d75' : '#6ab04c';
    const stroke = isRight ? '#b83b52' : '#4a8530';
    let s = '';
    const totalUnits = tens + (ones > 0 ? 1 : 0);
    const step = Math.min(15, 130 / Math.max(totalUnits, 7));
    const startX = x0 + 10;
    for (let t = 0; t < tens; t++) {
      const bx = startX + t * step;
      const by = y0 + 16;
      for (let k = 0; k < 4; k++) {
        s += '<rect x="' + (bx + k * 2.4).toFixed(1) + '" y="' + by + '" width="2.2" height="48" rx="1" fill="' + fill + '" stroke="' + stroke + '" stroke-width="0.5"/>';
      }
      s += '<rect x="' + (bx - 0.5).toFixed(1) + '" y="' + (by + 20) + '" width="10.5" height="11" fill="#fdebd0" stroke="#d49a3a" stroke-width="0.7"/>';
      s += '<text x="' + (bx + 4.7).toFixed(1) + '" y="' + (by + 28.5) + '" font-size="7.5" font-family="sans-serif" fill="#b83b52" text-anchor="middle">10</text>';
    }
    const oneStartX = startX + tens * step + 2;
    const oneGap = ones > 5 ? 2.1 : 2.6;
    for (let o = 0; o < ones; o++) {
      const ox = oneStartX + o * oneGap;
      s += '<rect x="' + ox.toFixed(1) + '" y="' + (y0 + 16) + '" width="1.8" height="48" rx="0.8" fill="' + fill + '" stroke="' + stroke + '" stroke-width="0.4"/>';
    }
    return s;
  }

  function drawRings(x0, y0, num) {
    const tens = Math.floor(num / 10);
    const ones = num % 10;
    const cols = tens > 6 ? 4 : 3;
    const gapX = cols === 4 ? 32 : 40;
    const startX = x0 + (cols === 4 ? 25 : 32);
    const colors = ['#f6b93b', '#78e08f', '#f8a5c2', '#82ccdd', '#b8e994'];
    let s = '';
    for (let t = 0; t < tens; t++) {
      const r = Math.floor(t / cols);
      const c = t % cols;
      const cx = startX + c * gapX;
      const cy = y0 + 21 + r * 26;
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="10" fill="none" stroke="#888" stroke-width="0.8"/>';
      for (let b = 0; b < 10; b++) {
        const ang = (b / 10) * Math.PI * 2 - Math.PI / 2;
        const bx = cx + Math.cos(ang) * 10;
        const by = cy + Math.sin(ang) * 10;
        const col = colors[b % colors.length];
        s += '<circle cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" r="2.7" fill="' + col + '" stroke="#444" stroke-width="0.6"/>';
      }
    }
    for (let o = 0; o < ones; o++) {
      const bx = x0 + 16 + o * 7.2;
      const by = y0 + 71;
      const col = colors[o % colors.length];
      s += '<circle cx="' + bx.toFixed(1) + '" cy="' + by + '" r="2.6" fill="' + col + '" stroke="#444" stroke-width="0.6"/>';
    }
    return s;
  }

  function drawCubes(x0, y0, num) {
    const tens = Math.floor(num / 10);
    const ones = num % 10;
    let s = '';
    const startX = x0 + 10;
    const step = 12;
    for (let t = 0; t < tens; t++) {
      const bx = startX + t * step;
      for (let k = 0; k < 10; k++) {
        const by = y0 + 14 + k * 5.2;
        s += '<rect x="' + bx + '" y="' + by.toFixed(1) + '" width="8" height="5.2" fill="#74b9ff" stroke="#2980b9" stroke-width="0.6"/>';
      }
    }
    const oneX = startX + tens * step + 3;
    for (let o = 0; o < ones; o++) {
      const col = Math.floor(o / 5);
      const row = o % 5;
      const bx = oneX + col * 10;
      const by = y0 + 60.8 - row * 10.4;
      s += '<rect x="' + bx + '" y="' + by.toFixed(1) + '" width="8" height="5.2" fill="#74b9ff" stroke="#2980b9" stroke-width="0.6"/>';
    }
    return s;
  }

  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<rect x="' + leftX + '" y="' + boxY + '" width="' + boxW + '" height="' + boxH + '" rx="8" fill="#ffffff" stroke="#f0b04a" stroke-width="1.8"/>';
  out += '<rect x="' + rightX + '" y="' + boxY + '" width="' + boxW + '" height="' + boxH + '" rx="8" fill="#ffffff" stroke="#f0b04a" stroke-width="1.8"/>';

  if (kind === 'sticks') {
    out += drawSticks(leftX, boxY, left, false);
    out += drawSticks(rightX, boxY, right, true);
  } else if (kind === 'rings') {
    out += drawRings(leftX, boxY, left);
    out += drawRings(rightX, boxY, right);
  } else {
    out += drawCubes(leftX, boxY, left);
    out += drawCubes(rightX, boxY, right);
  }

  out += '<text x="' + (W / 2) + '" y="118" font-size="16" font-family="sans-serif" fill="#222" text-anchor="middle">' + line + '</text>';
  out += '</svg>';
  return out;
}

/** drawPouchAndStripse105b(input) : 왼쪽 주머니 속 기준 수와 오른쪽 3칸 수 띠를 그린다 (9쪽)
 *  input: { target:54, choices:[52,45,59] } */
function drawPouchAndStripse105b(input) {
  const target = String(input.target);
  const choices = input.choices || [];
  const W = 280, H = 76;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  const cx = 48, cy = 44;
  out += '<path d="M 41 14 L 55 14 L 50 22 L 46 22 Z" fill="#82ccdd" stroke="#3c6382" stroke-width="1.2"/>';
  out += '<ellipse cx="48" cy="22" rx="6" ry="2.2" fill="#f6b93b" stroke="#b78115" stroke-width="1"/>';
  out += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="26" ry="21" fill="#dff9fb" stroke="#60a3bc" stroke-width="1.8"/>';
  out += '<text x="' + cx + '" y="' + (cy + 6) + '" font-size="18" font-family="sans-serif" font-weight="bold" fill="#222" text-anchor="middle">' + target + '</text>';

  const sx = 100, sy = 21, cw = 50, ch = 42;
  for (let i = 0; i < choices.length; i++) {
    const x = sx + i * cw;
    out += '<rect x="' + x + '" y="' + sy + '" width="' + cw + '" height="' + ch + '" fill="#e8daef" stroke="#8e44ad" stroke-width="1.5"/>';
    out += '<text x="' + (x + cw / 2) + '" y="' + (sy + 27) + '" font-size="18" font-family="sans-serif" fill="#222" text-anchor="middle">' + choices[i] + '</text>';
  }
  out += '</svg>';
  return out;
}

/** drawStripChoicese105b(input) : 보라색 2칸 또는 3칸 수 띠를 그린다 (7, 11, 12쪽)
 *  input: { nums:[54,70] } */
function drawStripChoicese105b(input) {
  const nums = input.nums || [];
  const n = nums.length;
  const cw = 56, ch = 44;
  const totalW = n * cw;
  const W = Math.max(180, totalW + 40), H = 68;
  const sx = (W - totalW) / 2, sy = 12;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  for (let i = 0; i < n; i++) {
    const x = sx + i * cw;
    out += '<rect x="' + x + '" y="' + sy + '" width="' + cw + '" height="' + ch + '" fill="#e8daef" stroke="#8e44ad" stroke-width="1.5"/>';
    out += '<text x="' + (x + cw / 2) + '" y="' + (sy + 28) + '" font-size="18" font-family="sans-serif" fill="#222" text-anchor="middle">' + nums[i] + '</text>';
  }
  out += '</svg>';
  return out;
}

const NEW_TOOLS = {
  drawCompareBundlesAndRingse105b,
  drawPouchAndStripse105b,
  drawStripChoicese105b
};


Object.assign(WS,NEW_TOOLS);}
{
/** drawNumberBoxAndParense105c(input) : 수 상자와 옆의 괄호 빈칸을 그린다 (1쪽)
 *  input: { num:62, blank:'㉠' } */
function drawNumberBoxAndParense105c(input) {
  const num = input && input.num != null ? String(input.num) : '62';
  const blank = input && input.blank != null ? String(input.blank) : '';
  const W = 230, H = 56;
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="16" y="10" width="56" height="36" rx="8" fill="#d9ead3" stroke="#93c47d" stroke-width="1.5"/>' +
    '<text x="44" y="34" font-family="sans-serif" font-size="18" font-weight="bold" fill="#222" text-anchor="middle">' + num + '</text>' +
    '<text x="100" y="34" font-family="sans-serif" font-size="18" fill="#555" text-anchor="middle">(</text>' +
    '<text x="150" y="34" font-family="sans-serif" font-size="17" fill="#333" text-anchor="middle">' + blank + '</text>' +
    '<text x="200" y="34" font-family="sans-serif" font-size="18" fill="#555" text-anchor="middle">)</text>' +
    '</svg>';
}

/** drawCircledNumberGride105c(input) : 5×10 수 배열표와 동그라미 표시된 칸을 그린다 (2쪽)
 *  input: { start:51, circled:[51,53,55] } */
function drawCircledNumberGride105c(input) {
  const start = (input && input.start != null) ? Number(input.start) : 51;
  const circledSet = new Set((input && input.circled) ? input.circled.map(Number) : []);
  const cols = 10, rows = 5;
  const cw = 32, ch = 28;
  const x0 = 10, y0 = 10;
  const W = x0 * 2 + cols * cw;
  const H = y0 * 2 + rows * ch;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + (cols * cw) + '" height="' + (rows * ch) + '" fill="#fff" stroke="#888" stroke-width="1.2"/>';
  for (let r = 1; r < rows; r++) {
    const y = y0 + r * ch;
    s += '<line x1="' + x0 + '" y1="' + y + '" x2="' + (x0 + cols * cw) + '" y2="' + y + '" stroke="#aaa" stroke-width="1"/>';
  }
  for (let c = 1; c < cols; c++) {
    const x = x0 + c * cw;
    s += '<line x1="' + x + '" y1="' + y0 + '" x2="' + x + '" y2="' + (y0 + rows * ch) + '" stroke="#aaa" stroke-width="1"/>';
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const val = start + r * 10 + c;
      const cx = x0 + c * cw + cw / 2;
      const cy = y0 + r * ch + ch / 2;
      s += '<text x="' + cx + '" y="' + (cy + 5) + '" font-family="sans-serif" font-size="15" fill="#222" text-anchor="middle">' + val + '</text>';
      if (circledSet.has(val)) {
        s += '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="none" stroke="#c23b78" stroke-width="1.8"/>';
      }
    }
  }
  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawNumberBoxAndParense105c: drawNumberBoxAndParense105c,
  drawCircledNumberGride105c: drawCircledNumberGride105c
};


Object.assign(WS,NEW_TOOLS);}
{
function _palettee106a(color) {
  const M = {
    '빨강': { fill: '#f26d6d', stroke: '#b83232', hi: '#fab1b1' },
    '주황': { fill: '#f79c42', stroke: '#c26510', hi: '#fcd09b' },
    '노랑': { fill: '#f7d147', stroke: '#c49b12', hi: '#fcee9f' },
    '초록': { fill: '#63c76a', stroke: '#2c8a32', hi: '#b5ebb8' },
    '파랑': { fill: '#5ea5f5', stroke: '#2668b5', hi: '#b4d6fc' },
    '보라': { fill: '#a975f5', stroke: '#6934b5', hi: '#dac2fc' },
    '분홍': { fill: '#f57eb6', stroke: '#b83d76', hi: '#fcc2de' },
    '갈색': { fill: '#b88256', stroke: '#7a4f2b', hi: '#dfc2a8' }
  };
  return M[color] || M['빨강'];
}

function _drawIteme106a(kind, cx, cy, r, color) {
  const P = _palettee106a(color);
  if (kind === '사과') {
    return `<path d="M${cx - 1},${cy - r * 0.65} C${cx - r * 0.8},${cy - r * 0.9} ${cx - r},${cy + r * 0.6} ${cx},${cy + r * 0.85} C${cx + r},${cy + r * 0.6} ${cx + r * 0.8},${cy - r * 0.9} ${cx + 1},${cy - r * 0.65} Z" fill="${P.fill}" stroke="${P.stroke}" stroke-width="1.3"/>` +
      `<path d="M${cx},${cy - r * 0.65} Q${cx + 2},${cy - r * 1.05} ${cx + 4},${cy - r * 0.95}" fill="none" stroke="#6b4423" stroke-width="1.6" stroke-linecap="round"/>` +
      `<path d="M${cx + 1},${cy - r * 0.82} Q${cx + r * 0.55},${cy - r * 1.05} ${cx + r * 0.45},${cy - r * 0.65} Z" fill="#5dbb63"/>`;
  }
  if (kind === '도넛') {
    return `<circle cx="${cx}" cy="${cy}" r="${r * 0.88}" fill="#f5c37e" stroke="#b37b34" stroke-width="1.4"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${r * 0.68}" fill="${P.fill}" opacity="0.85"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${r * 0.28}" fill="#fff" stroke="#b37b34" stroke-width="1.2"/>` +
      `<circle cx="${cx - r * 0.35}" cy="${cy - r * 0.35}" r="1.3" fill="#fff"/>` +
      `<circle cx="${cx + r * 0.35}" cy="${cy - r * 0.25}" r="1.3" fill="#fff36b"/>` +
      `<circle cx="${cx + r * 0.2}" cy="${cy + r * 0.4}" r="1.3" fill="#7ce8ff"/>`;
  }
  if (kind === '머핀') {
    return `<path d="M${cx - r * 0.65},${cy} L${cx - r * 0.48},${cy + r * 0.8} L${cx + r * 0.48},${cy + r * 0.8} L${cx + r * 0.65},${cy} Z" fill="#e6b88a" stroke="#9c6c3b" stroke-width="1.3"/>` +
      `<path d="M${cx - r * 0.78},${cy + 1} C${cx - r * 0.85},${cy - r * 0.65} ${cx - r * 0.25},${cy - r * 0.85} ${cx},${cy - r * 0.75} C${cx + r * 0.25},${cy - r * 0.85} ${cx + r * 0.85},${cy - r * 0.65} ${cx + r * 0.78},${cy + 1} Z" fill="${P.fill}" stroke="${P.stroke}" stroke-width="1.3"/>`;
  }
  if (kind === '물감') {
    return `<rect x="${cx - r * 0.32}" y="${cy - r * 0.9}" width="${r * 0.64}" height="${r * 0.24}" rx="1.5" fill="#777"/>` +
      `<polygon points="${cx - r * 0.48},${cy - r * 0.62} ${cx + r * 0.48},${cy - r * 0.62} ${cx + r * 0.6},${cy + r * 0.85} ${cx - r * 0.6},${cy + r * 0.85}" fill="#f4f4f4" stroke="#888" stroke-width="1.2"/>` +
      `<rect x="${cx - r * 0.52}" y="${cy - r * 0.25}" width="${r * 1.04}" height="${r * 0.65}" fill="${P.fill}"/>`;
  }
  if (kind === '별') {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + i * Math.PI / 5;
      const rad = (i % 2 === 0) ? r * 0.9 : r * 0.42;
      pts.push(`${(cx + rad * Math.cos(ang)).toFixed(1)},${(cy + rad * Math.sin(ang)).toFixed(1)}`);
    }
    return `<polygon points="${pts.join(' ')}" fill="${P.fill}" stroke="${P.stroke}" stroke-width="1.2"/>`;
  }
  if (kind === '하트') {
    const s = r * 0.85;
    return `<path d="M${cx},${cy + s * 0.85} C${cx - s * 1.2},${cy + s * 0.1} ${cx - s * 0.95},${cy - s * 0.85} ${cx},${cy - s * 0.3} C${cx + s * 0.95},${cy - s * 0.85} ${cx + s * 1.2},${cy + s * 0.1} ${cx},${cy + s * 0.85} Z" fill="${P.fill}" stroke="${P.stroke}" stroke-width="1.3"/>`;
  }
  if (kind === '마름모') {
    const s = r * 0.85;
    return `<polygon points="${cx},${cy - s} ${cx + s},${cy} ${cx},${cy + s} ${cx - s},${cy}" fill="${P.fill}" stroke="${P.stroke}" stroke-width="1.3"/>`;
  }
  if (kind === '세모') {
    const s = r * 0.85;
    return `<polygon points="${cx},${cy - s * 0.9} ${cx + s * 0.95},${cy + s * 0.78} ${cx - s * 0.95},${cy + s * 0.78}" fill="${P.fill}" stroke="${P.stroke}" stroke-width="1.3"/>`;
  }
  if (kind === '네모') {
    const s = r * 0.72;
    return `<rect x="${cx - s}" y="${cy - s}" width="${s * 2}" height="${s * 2}" rx="2" fill="${P.fill}" stroke="${P.stroke}" stroke-width="1.3"/>`;
  }
  if (kind === '꽃') {
    let g = '';
    for (let i = 0; i < 5; i++) {
      const a = i * 2 * Math.PI / 5 - Math.PI / 2;
      const px = (cx + Math.cos(a) * r * 0.48).toFixed(1);
      const py = (cy + Math.sin(a) * r * 0.48).toFixed(1);
      g += `<circle cx="${px}" cy="${py}" r="${r * 0.36}" fill="${P.fill}" stroke="${P.stroke}" stroke-width="1"/>`;
    }
    g += `<circle cx="${cx}" cy="${cy}" r="${r * 0.28}" fill="#ffdf4d" stroke="#c49b12" stroke-width="1"/>`;
    return g;
  }
  return `<circle cx="${cx}" cy="${cy}" r="${r * 0.8}" fill="${P.fill}" stroke="${P.stroke}" stroke-width="1.3"/>` +
    `<path d="M${cx - r * 0.35},${cy - r * 0.25} A${r * 0.45},${r * 0.45} 0 0 1 ${cx + r * 0.15},${cy - r * 0.48}" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>`;
}

function _drawBlankBoxe106a(x, y, w, h, label) {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#fff" stroke="#777" stroke-width="1.3"/>`;
  if (label && label !== '□') {
    s += `<text x="${x + w / 2}" y="${y + h / 2 + 6}" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#333">${label}</text>`;
  }
  return s;
}

/** drawThreeNumStepse106a(input) : 세 수의 덧셈·뺄셈 단계별 가로식과 두 단계 세로셈을 나란히 그린다 (1, 3, 5, 7쪽)
 *  input: { a:3, b:2, c:4, op:'+'|'-', blanks:['㉠','㉡','㉢','㉣','㉤','㉥'] } */
function drawThreeNumStepse106a(input) {
  const a = input.a, b = input.b, c = input.c, op = input.op || '+';
  const B = input.blanks || ['㉠', '㉡', '㉢', '㉣', '㉤', '㉥'];
  const W = 336, H = 152;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<defs><marker id="arr" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#c73285"/></marker></defs>`;

  // 왼쪽 가로식: a op b op c = [B2]
  const yEq = 32;
  const xA = 18, xOp1 = 34, xB = 50, xOp2 = 67, xC = 84, xEq = 102;
  svg += `<text x="${xA}" y="${yEq}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${a}</text>`;
  svg += `<text x="${xOp1}" y="${yEq}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${op}</text>`;
  svg += `<text x="${xB}" y="${yEq}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${b}</text>`;
  svg += `<text x="${xOp2}" y="${yEq}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${op}</text>`;
  svg += `<text x="${xC}" y="${yEq}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${c}</text>`;
  svg += `<text x="${xEq}" y="${yEq}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">=</text>`;
  svg += _drawBlankBoxe106a(114, yEq - 20, 30, 30, B[2]);

  // 첫 번째 묶음선 (a와 b 아래) -> B[0] 상자
  svg += `<path d="M${xA},${yEq + 6} L${xA},${yEq + 12} L${xB},${yEq + 12} L${xB},${yEq + 6}" fill="none" stroke="#444" stroke-width="1.2"/>`;
  svg += _drawBlankBoxe106a(19, yEq + 17, 30, 30, B[0]);

  // 두 번째 묶음선 (B[0]와 c 연결) -> B[1] 상자
  svg += `<path d="M34,${yEq + 47} L34,${yEq + 56} L${xC},${yEq + 56} L${xC},${yEq + 6}" fill="none" stroke="#444" stroke-width="1.2"/>`;
  svg += _drawBlankBoxe106a(44, yEq + 61, 30, 30, B[1]);

  // B[1] -> B[2] 분홍 화살표
  svg += `<path d="M74,${yEq + 76} L129,${yEq + 76} L129,${yEq + 14}" fill="none" stroke="#c73285" stroke-width="1.3" marker-end="url(#arr)"/>`;

  // 오른쪽 첫 번째 세로셈: a / op b / [B3]
  const v1x = 205;
  svg += `<text x="${v1x}" y="${yEq}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${a}</text>`;
  svg += `<text x="${v1x - 24}" y="${yEq + 28}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${op}</text>`;
  svg += `<text x="${v1x}" y="${yEq + 28}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${b}</text>`;
  svg += `<line x1="${v1x - 36}" y1="${yEq + 36}" x2="${v1x + 18}" y2="${yEq + 36}" stroke="#333" stroke-width="1.3"/>`;
  svg += _drawBlankBoxe106a(v1x - 15, yEq + 43, 30, 30, B[3]);

  // 오른쪽 두 번째 세로셈: [B4] / op c / [B5]
  const v2x = 295;
  svg += _drawBlankBoxe106a(v2x - 15, yEq - 20, 30, 30, B[4]);
  svg += `<text x="${v2x - 24}" y="${yEq + 28}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${op}</text>`;
  svg += `<text x="${v2x}" y="${yEq + 28}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${c}</text>`;
  svg += `<line x1="${v2x - 36}" y1="${yEq + 36}" x2="${v2x + 18}" y2="${yEq + 36}" stroke="#333" stroke-width="1.3"/>`;
  svg += _drawBlankBoxe106a(v2x - 15, yEq + 43, 30, 30, B[5]);

  // B[3] -> B[4] 휜 분홍 화살표
  svg += `<path d="M${v1x + 15},${yEq + 58} C${v1x + 42},${yEq + 58} ${v2x - 45},${yEq - 5} ${v2x - 18},${yEq - 5}" fill="none" stroke="#c73285" stroke-width="1.3" marker-end="url(#arr)"/>`;

  svg += `</svg>`;
  return svg;
}

/** drawMakeTenPicse106a(input) : 10이 되는 더하기 그림(두 칸 상자, 10칸 배열판, 10칸 판으로 옮겨 담기)과 아래 덧셈식을 그린다 (9쪽)
 *  input: { mode:'twoBoxes'|'tenFrame'|'moveIntoFrame', a:4, b:6, kind1:'사과', color1:'빨강', kind2:'사과', color2:'초록', eq:['4','+','□','=','10'] } */
function drawMakeTenPicse106a(input) {
  const mode = input.mode || 'twoBoxes';
  const a = input.a, b = input.b !== undefined ? input.b : (10 - a);
  const kind1 = input.kind1 || '사과', color1 = input.color1 || '빨강';
  const kind2 = input.kind2 || kind1, color2 = input.color2 || '초록';
  const eq = input.eq || [String(a), '+', '□', '=', '10'];

  function renderEq(cx, y) {
    const gap = 28;
    const startX = cx - ((eq.length - 1) * gap) / 2;
    let out = '';
    for (let i = 0; i < eq.length; i++) {
      const tok = String(eq[i]);
      const tx = startX + i * gap;
      if (tok === '□' || /^[㉠-㉭]$/.test(tok)) {
        out += _drawBlankBoxe106a(tx - 15, y - 20, 30, 30, tok);
      } else {
        out += `<text x="${tx}" y="${y}" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${tok}</text>`;
      }
    }
    return out;
  }

  if (mode === 'twoBoxes') {
    const W = 320, H = 148;
    let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    const bx = 16, by = 12, bw = 288, bh = 84;
    const splitX = bx + Math.max(54, Math.min(bw - 54, Math.round((a / 10) * bw)));
    svg += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="8" fill="#fff" stroke="#6d9eeb" stroke-width="1.6"/>`;
    svg += `<line x1="${splitX}" y1="${by}" x2="${splitX}" y2="${by + bh}" stroke="#6d9eeb" stroke-width="1.4"/>`;

    function placeItems(x0, x1, cnt, knd, clr) {
      const w = x1 - x0;
      const cols = cnt <= 3 ? cnt : Math.ceil(cnt / 2);
      const rows = cnt <= 3 ? 1 : 2;
      let g = '';
      for (let i = 0; i < cnt; i++) {
        const r = rows === 1 ? 0 : Math.floor(i / cols);
        const c = rows === 1 ? i : (i % cols);
        const rowCols = (rows === 2 && r === 1) ? (cnt - cols) : cols;
        const cx = x0 + (w / (rowCols + 1)) * (c + 1);
        const cy = rows === 1 ? (by + bh / 2) : (by + 24 + r * 36);
        g += _drawIteme106a(knd, cx, cy, 13, clr);
      }
      return g;
    }
    svg += placeItems(bx, splitX, a, kind1, color1);
    svg += placeItems(splitX, bx + bw, b, kind2, color2);
    svg += renderEq(W / 2, 130);
    svg += `</svg>`;
    return svg;
  }

  if (mode === 'tenFrame') {
    const W = 300, H = 148;
    let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    const fx = 30, fy = 12, cw = 48, ch = 38;
    svg += `<rect x="${fx}" y="${fy}" width="${cw * 5}" height="${ch * 2}" fill="#fff" stroke="#5b92e5" stroke-width="1.6"/>`;
    for (let c = 1; c < 5; c++) {
      svg += `<line x1="${fx + c * cw}" y1="${fy}" x2="${fx + c * cw}" y2="${fy + ch * 2}" stroke="#5b92e5" stroke-width="1.3"/>`;
    }
    svg += `<line x1="${fx}" y1="${fy + ch}" x2="${fx + cw * 5}" y2="${fy + ch}" stroke="#5b92e5" stroke-width="1.3"/>`;
    for (let i = 0; i < 10; i++) {
      const r = Math.floor(i / 5), c = i % 5;
      const cx = fx + c * cw + cw / 2, cy = fy + r * ch + ch / 2;
      if (i < a) svg += _drawIteme106a(kind1, cx, cy, 13, color1);
      else svg += _drawIteme106a(kind2, cx, cy, 13, color2);
    }
    svg += renderEq(W / 2, 130);
    svg += `</svg>`;
    return svg;
  }

  // mode === 'moveIntoFrame'
  const W = 310, H = 188;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  // 위쪽 작은 상자 (b개)
  const colsTop = Math.ceil(b / 2);
  const tw = Math.max(84, colsTop * 24 + 16), th = 50;
  const tx = 175, ty = 8;
  svg += `<rect x="${tx}" y="${ty}" width="${tw}" height="${th}" rx="6" fill="#fff" stroke="#888" stroke-width="1.3"/>`;
  for (let i = 0; i < b; i++) {
    const r = i < colsTop ? 0 : 1;
    const c = i < colsTop ? i : (i - colsTop);
    const cx = tx + 16 + c * 22;
    const cy = ty + (b <= 3 ? 25 : (15 + r * 21));
    svg += _drawIteme106a(kind1, cx, cy, 9, color1);
  }
  // 화살표 (작은 상자 -> 10칸 배열판)
  svg += `<path d="M${tx - 4},${ty + 26} Q${tx - 30},${ty + 28} ${tx - 32},${ty + 54}" fill="none" stroke="#9ab3d9" stroke-width="2.2"/>`;
  svg += `<polygon points="${tx - 32},${ty + 58} ${tx - 37},${ty + 49} ${tx - 27},${ty + 49}" fill="#9ab3d9"/>`;

  // 아래 10칸 배열판 (a개만 채워짐)
  const fx = 35, fy = 66, cw = 46, ch = 35;
  svg += `<rect x="${fx}" y="${fy}" width="${cw * 5}" height="${ch * 2}" fill="#fff" stroke="#5b92e5" stroke-width="1.6"/>`;
  for (let c = 1; c < 5; c++) {
    svg += `<line x1="${fx + c * cw}" y1="${fy}" x2="${fx + c * cw}" y2="${fy + ch * 2}" stroke="#5b92e5" stroke-width="1.3"/>`;
  }
  svg += `<line x1="${fx}" y1="${fy + ch}" x2="${fx + cw * 5}" y2="${fy + ch}" stroke="#5b92e5" stroke-width="1.3"/>`;
  for (let i = 0; i < a; i++) {
    const r = (i < Math.ceil(a / 2)) ? 0 : 1;
    const c = (i < Math.ceil(a / 2)) ? i : (i - Math.ceil(a / 2));
    const cx = fx + c * cw + cw / 2, cy = fy + r * ch + ch / 2;
    svg += _drawIteme106a(kind1, cx, cy, 12, color1);
  }
  svg += renderEq(W / 2, 172);
  svg += `</svg>`;
  return svg;
}

/** drawMakeTenNumLinee106a(input) : 0~10 수직선 위 두 번의 점선 호 화살표와 아래 10이 되는 덧셈식을 그린다 (11쪽)
 *  input: { a:3, blankWhich:'second'|'first', labels:['㉠','㉡'] } */
function drawMakeTenNumLinee106a(input) {
  const a = input.a, b = 10 - a;
  const blankWhich = input.blankWhich || 'second';
  const L = input.labels || ['㉠', '㉡'];
  const W = 320, H = 138;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  const x0 = 25, x10 = 295, step = (x10 - x0) / 10, yLine = 62;
  svg += `<line x1="${x0 - 8}" y1="${yLine}" x2="${x10 + 8}" y2="${yLine}" stroke="#333" stroke-width="1.4"/>`;
  for (let i = 0; i <= 10; i++) {
    const x = x0 + i * step;
    svg += `<line x1="${x}" y1="${yLine - 6}" x2="${x}" y2="${yLine + 6}" stroke="#333" stroke-width="1.3"/>`;
    svg += `<text x="${x}" y="${yLine + 22}" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#222">${i}</text>`;
  }

  const xa = x0 + a * step;
  const mid1 = (x0 + xa) / 2, mid2 = (xa + x10) / 2;
  // 첫 번째 호: 0 -> a
  svg += `<path d="M${x0},${yLine - 4} Q${mid1},${yLine - 42} ${xa - 2},${yLine - 5}" fill="none" stroke="#4ba3e3" stroke-width="1.4" stroke-dasharray="3,2"/>`;
  svg += `<polygon points="${xa},${yLine - 3} ${xa - 7},${yLine - 8} ${xa - 2},${yLine - 12}" fill="#4ba3e3"/>`;
  // 두 번째 호: a -> 10
  svg += `<path d="M${xa},${yLine - 4} Q${mid2},${yLine - 42} ${x10 - 2},${yLine - 5}" fill="none" stroke="#4ba3e3" stroke-width="1.4" stroke-dasharray="3,2"/>`;
  svg += `<polygon points="${x10},${yLine - 3} ${x10 - 7},${yLine - 8} ${x10 - 2},${yLine - 12}" fill="#4ba3e3"/>`;

  if (blankWhich === 'second') {
    svg += `<rect x="${mid1 - 12}" y="${yLine - 36}" width="24" height="20" fill="#fff"/>`;
    svg += `<text x="${mid1}" y="${yLine - 21}" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#222">${a}</text>`;
    svg += _drawBlankBoxe106a(mid2 - 14, yLine - 46, 28, 28, L[0]);
    // 아래 식: a + [L1] = 10
    svg += `<text x="112" y="122" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${a}</text>`;
    svg += `<text x="132" y="122" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">+</text>`;
    svg += _drawBlankBoxe106a(144, 102, 28, 28, L[1]);
    svg += `<text x="186" y="122" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">=</text>`;
    svg += `<text x="210" y="122" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">10</text>`;
  } else {
    svg += _drawBlankBoxe106a(mid1 - 14, yLine - 46, 28, 28, L[0]);
    svg += `<rect x="${mid2 - 12}" y="${yLine - 36}" width="24" height="20" fill="#fff"/>`;
    svg += `<text x="${mid2}" y="${yLine - 21}" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#222">${b}</text>`;
    // 아래 식: [L1] + b = 10
    svg += _drawBlankBoxe106a(100, 102, 28, 28, L[1]);
    svg += `<text x="142" y="122" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">+</text>`;
    svg += `<text x="162" y="122" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">${b}</text>`;
    svg += `<text x="184" y="122" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">=</text>`;
    svg += `<text x="208" y="122" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#222">10</text>`;
  }

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawThreeNumStepse106a: function (input) { return drawThreeNumStepse106a(input); },
  drawMakeTenPicse106a: function (input) { return drawMakeTenPicse106a(input); },
  drawMakeTenNumLinee106a: function (input) { return drawMakeTenNumLinee106a(input); }
};


Object.assign(WS,NEW_TOOLS);}
{
/** drawNumberLineSub10e106b(input) : 0~10 수직선 위에서 10에서 빼는 점선 호 화살표와 아래 뺄셈식을 그린다 (1쪽)
 *  input: { sub:3, blank:'□' } */
function drawNumberLineSub10e106b(input) {
  const sub = Number(input.sub);
  const blank = input.blank || '□';
  const W = 320, H = 135;
  const x0 = 25, dx = 27, yLine = 42;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<line x1="' + (x0 - 10) + '" y1="' + yLine + '" x2="' + (x0 + 10 * dx + 10) + '" y2="' + yLine + '" stroke="#1B3A5B" stroke-width="2"/>';
  for (let i = 0; i <= 10; i++) {
    const x = x0 + i * dx;
    s += '<line x1="' + x + '" y1="' + (yLine - 7) + '" x2="' + x + '" y2="' + (yLine + 7) + '" stroke="#1B3A5B" stroke-width="2"/>';
    s += '<text x="' + x + '" y="' + (yLine + 24) + '" text-anchor="middle" font-size="15" font-family="sans-serif" fill="#1B3A5B">' + i + '</text>';
  }
  const xStart = x0, x10 = x0 + 10 * dx;
  s += '<path d="M ' + xStart + ' ' + (yLine - 2) + ' Q ' + ((xStart + x10) / 2) + ' ' + (yLine - 36) + ' ' + (x10 - 2) + ' ' + (yLine - 4) + '" fill="none" stroke="#176E5C" stroke-width="2" stroke-dasharray="3,3"/>';
  s += '<polygon points="' + x10 + ',' + (yLine - 2) + ' ' + (x10 - 8) + ',' + (yLine - 8) + ' ' + (x10 - 5) + ',' + (yLine - 1) + '" fill="#176E5C"/>';

  const res = 10 - sub;
  const xEnd = x0 + res * dx;
  const arcH = Math.min(26, 10 + sub * 1.5);
  s += '<path d="M ' + x10 + ' ' + (yLine + 2) + ' Q ' + ((x10 + xEnd) / 2) + ' ' + (yLine + arcH) + ' ' + (xEnd + 3) + ' ' + (yLine + 4) + '" fill="none" stroke="#ED764B" stroke-width="2" stroke-dasharray="3,3"/>';
  s += '<polygon points="' + xEnd + ',' + (yLine + 2) + ' ' + (xEnd + 8) + ',' + (yLine + 1) + ' ' + (xEnd + 6) + ',' + (yLine + 8) + '" fill="#ED764B"/>';

  const eqY = 112;
  s += '<text x="148" y="' + eqY + '" text-anchor="end" font-size="20" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">10 − ' + sub + ' =</text>';
  s += '<rect x="156" y="' + (eqY - 22) + '" width="32" height="30" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
  s += '<text x="172" y="' + eqY + '" text-anchor="middle" font-size="18" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">' + blank + '</text>';
  s += '</svg>';
  return s;
}

/** drawMakeTenVisualStepse106b(input) : 위·아래 두 줄의 도형 묶음으로 10을 만들어 세 수를 더하는 그림과 오른쪽 단계 식을 그린다 (3쪽)
 *  input: { a:4, b:6, c:2, shape:'circle'|'tri'|'star', pairMode:'front'|'ends'|'back', b1:'㉠', b2:'㉡' } */
function drawMakeTenVisualStepse106b(input) {
  const a = Number(input.a), b = Number(input.b), c = Number(input.c);
  const shape = input.shape || 'circle';
  const pairMode = input.pairMode || 'front';
  const b1 = input.b1 || '㉠', b2 = input.b2 || '㉡';
  const total = a + b + c;
  const W = 336, H = 140;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  const boxX = 8, boxW = 212, boxH = 44;
  const y1 = 14, y2 = 82;
  const step = 13.2;
  const startX = boxX + (boxW - (total - 1) * step) / 2;

  function drawItem(cx, cy) {
    if (shape === 'circle') {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
    } else if (shape === 'tri') {
      return '<polygon points="' + cx + ',' + (cy - 5.5) + ' ' + (cx - 5.5) + ',' + (cy + 5) + ' ' + (cx + 5.5) + ',' + (cy + 5) + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.3"/>';
    } else {
      const pts = [];
      for (let k = 0; k < 10; k++) {
        const r = k % 2 === 0 ? 6 : 2.6;
        const ang = -Math.PI / 2 + (k * Math.PI) / 5;
        pts.push((cx + r * Math.cos(ang)).toFixed(1) + ',' + (cy + r * Math.sin(ang)).toFixed(1));
      }
      return '<polygon points="' + pts.join(' ') + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.2"/>';
    }
  }

  function groupRect(iStart, count, yCenter) {
    const xL = startX + iStart * step - 7.5;
    const xR = startX + (iStart + count - 1) * step + 7.5;
    return '<rect x="' + xL + '" y="' + (yCenter - 13) + '" width="' + (xR - xL) + '" height="26" rx="5" fill="none" stroke="#176E5C" stroke-width="1.5"/>';
  }

  s += '<rect x="' + boxX + '" y="' + y1 + '" width="' + boxW + '" height="' + boxH + '" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
  const cy1 = y1 + boxH / 2;
  if (pairMode === 'front') {
    s += groupRect(0, a, cy1);
    s += groupRect(a, b, cy1);
  } else if (pairMode === 'ends') {
    s += groupRect(0, a, cy1);
    s += groupRect(a + b, c, cy1);
  } else {
    s += groupRect(a, b, cy1);
    s += groupRect(a + b, c, cy1);
  }
  for (let i = 0; i < total; i++) {
    s += drawItem(startX + i * step, cy1);
  }

  const midX = boxX + boxW / 2;
  s += '<line x1="' + midX + '" y1="62" x2="' + midX + '" y2="74" stroke="#ED764B" stroke-width="2.5"/>';
  s += '<polygon points="' + midX + ',79 ' + (midX - 5) + ',72 ' + (midX + 5) + ',72" fill="#ED764B"/>';

  s += '<rect x="' + boxX + '" y="' + y2 + '" width="' + boxW + '" height="' + boxH + '" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
  const cy2 = y2 + boxH / 2;
  if (pairMode === 'back') {
    s += groupRect(total - 10, 10, cy2);
  } else {
    s += groupRect(0, 10, cy2);
  }
  for (let i = 0; i < total; i++) {
    s += drawItem(startX + i * step, cy2);
  }

  const rx = 230;
  const xA = rx + 12, xP1 = rx + 26, xB = rx + 40, xP2 = rx + 54, xC = rx + 68;
  const yEq1 = 36;
  s += '<text x="' + xA + '" y="' + yEq1 + '" text-anchor="middle" font-size="17" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">' + a + '</text>';
  s += '<text x="' + xP1 + '" y="' + yEq1 + '" text-anchor="middle" font-size="17" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">+</text>';
  s += '<text x="' + xB + '" y="' + yEq1 + '" text-anchor="middle" font-size="17" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">' + b + '</text>';
  s += '<text x="' + xP2 + '" y="' + yEq1 + '" text-anchor="middle" font-size="17" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">+</text>';
  s += '<text x="' + xC + '" y="' + yEq1 + '" text-anchor="middle" font-size="17" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">' + c + '</text>';

  const yVTop = 42, yVBot = 64;
  const yEq2 = 88;
  if (pairMode === 'front') {
    const xm = (xA + xB) / 2;
    s += '<polyline points="' + xA + ',' + yVTop + ' ' + xm + ',' + yVBot + ' ' + xB + ',' + yVTop + '" fill="none" stroke="#ED764B" stroke-width="2"/>';
    s += '<rect x="' + (xm - 12) + '" y="' + (yEq2 - 19) + '" width="24" height="24" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="' + xm + '" y="' + yEq2 + '" text-anchor="middle" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">' + b1 + '</text>';
    s += '<text x="' + (xm + 30) + '" y="' + yEq2 + '" text-anchor="middle" font-size="17" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">+' + c + '=</text>';
    s += '<rect x="' + (xm + 48) + '" y="' + (yEq2 - 19) + '" width="24" height="24" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="' + (xm + 60) + '" y="' + yEq2 + '" text-anchor="middle" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">' + b2 + '</text>';
  } else if (pairMode === 'ends') {
    const xm = xB;
    s += '<polyline points="' + xA + ',' + yVTop + ' ' + xm + ',' + yVBot + ' ' + xC + ',' + yVTop + '" fill="none" stroke="#ED764B" stroke-width="2"/>';
    s += '<rect x="' + (xm - 24) + '" y="' + (yEq2 - 19) + '" width="24" height="24" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="' + (xm - 12) + '" y="' + yEq2 + '" text-anchor="middle" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">' + b1 + '</text>';
    s += '<text x="' + (xm + 18) + '" y="' + yEq2 + '" text-anchor="middle" font-size="17" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">+' + b + '=</text>';
    s += '<rect x="' + (xm + 36) + '" y="' + (yEq2 - 19) + '" width="24" height="24" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="' + (xm + 48) + '" y="' + yEq2 + '" text-anchor="middle" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">' + b2 + '</text>';
  } else {
    const xm = (xB + xC) / 2;
    s += '<polyline points="' + xB + ',' + yVTop + ' ' + xm + ',' + yVBot + ' ' + xC + ',' + yVTop + '" fill="none" stroke="#ED764B" stroke-width="2"/>';
    s += '<text x="' + (xm - 28) + '" y="' + yEq2 + '" text-anchor="middle" font-size="17" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">' + a + '+</text>';
    s += '<rect x="' + (xm - 12) + '" y="' + (yEq2 - 19) + '" width="24" height="24" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="' + xm + '" y="' + yEq2 + '" text-anchor="middle" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">' + b1 + '</text>';
    s += '<text x="' + (xm + 19) + '" y="' + yEq2 + '" text-anchor="middle" font-size="17" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">=</text>';
    s += '<rect x="' + (xm + 26) + '" y="' + (yEq2 - 19) + '" width="24" height="24" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="' + (xm + 38) + '" y="' + yEq2 + '" text-anchor="middle" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">' + b2 + '</text>';
  }

  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawNumberLineSub10e106b: drawNumberLineSub10e106b,
  drawMakeTenVisualStepse106b: drawMakeTenVisualStepse106b
};


Object.assign(WS,NEW_TOOLS);}
{
/** drawMergeSplit10e107a(input) : 10을 이용한 모으기와 가르기 도식(선택적으로 왼쪽에 10칸 배열판 2쌍 포함)을 그린다 (1, 2, 3, 4쪽)
 *  input: { a:7, b:4, labels:['㉠','㉡','㉢'], showFrames:true } */
function drawMergeSplit10e107a(input) {
  const a = Number(input.a), b = Number(input.b);
  const labels = input.labels || ['㉠', '㉡', '㉢'];
  const showFrames = !!input.showFrames;
  const W = showFrames ? 340 : 210;
  const H = 120;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  function frame(x, y, c1, c2, hi) {
    let g = '';
    if (hi) {
      g += `<rect x="${x - 3}" y="${y - 3}" width="76" height="34" rx="4" fill="#AEDDCF" opacity="0.5"/>`;
    }
    g += `<rect x="${x}" y="${y}" width="70" height="28" fill="#FFFFFF" stroke="#176E5C" stroke-width="1"/>`;
    for (let i = 1; i < 5; i++) {
      g += `<line x1="${x + i * 14}" y1="${y}" x2="${x + i * 14}" y2="${y + 28}" stroke="#176E5C" stroke-width="0.8"/>`;
    }
    g += `<line x1="${x}" y1="${y + 14}" x2="${x + 70}" y2="${y + 14}" stroke="#176E5C" stroke-width="0.8"/>`;
    for (let i = 0; i < 10; i++) {
      const cx = x + (i % 5) * 14 + 7;
      const cy = y + Math.floor(i / 5) * 14 + 7;
      if (i < c1) {
        g += `<circle cx="${cx}" cy="${cy}" r="4.5" fill="#E2553A" stroke="#1B3A5B" stroke-width="0.8"/>`;
      } else if (i < c1 + c2) {
        g += `<circle cx="${cx}" cy="${cy}" r="4.5" fill="#ED764B" stroke="#1B3A5B" stroke-width="0.8"/>`;
      }
    }
    return g;
  }

  if (showFrames) {
    s += frame(10, 14, a, 0, false);
    s += frame(88, 14, 0, b, false);
    s += `<path d="M 84 46 L 84 56 M 80 52 L 84 56 L 88 52" fill="none" stroke="#ED764B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += frame(10, 64, a, 10 - a, true);
    s += frame(88, 64, 0, a + b - 10, false);
  }

  const dx = showFrames ? 174 : 20;
  function box(x, y, txt, isBlank) {
    const fill = isBlank ? '#FFFFFF' : '#D9F0E9';
    const col = isBlank ? '#E2553A' : '#1B3A5B';
    return `<rect x="${x}" y="${y}" width="34" height="28" rx="5" fill="${fill}" stroke="#176E5C" stroke-width="1.5"/>` +
           `<text x="${x + 17}" y="${y + 20}" font-family="sans-serif" font-size="16" font-weight="bold" fill="${col}" text-anchor="middle">${txt}</text>`;
  }
  function arrow(x1, y1, x2, y2) {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const h1x = (x2 - 5 * Math.cos(ang - 0.5)).toFixed(1), h1y = (y2 - 5 * Math.sin(ang - 0.5)).toFixed(1);
    const h2x = (x2 - 5 * Math.cos(ang + 0.5)).toFixed(1), h2y = (y2 - 5 * Math.sin(ang + 0.5)).toFixed(1);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#176E5C" stroke-width="1.3"/>` +
           `<path d="M ${h1x} ${h1y} L ${x2} ${y2} L ${h2x} ${h2y}" fill="none" stroke="#176E5C" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  s += box(dx, 14, String(a), false);
  s += box(dx + 44, 14, String(b), false);
  s += arrow(dx + 17, 42, dx + 34, 62);
  s += arrow(dx + 61, 42, dx + 44, 62);
  s += box(dx + 22, 64, labels[0], true);

  s += `<path d="M ${dx + 56} 78 C ${dx + 82} 78, ${dx + 72} 28, ${dx + 100} 28" fill="none" stroke="#ED764B" stroke-width="1.6"/>`;
  s += `<path d="M ${dx + 96} 24 L ${dx + 101} 28 L ${dx + 96} 32" fill="none" stroke="#ED764B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`;

  s += box(dx + 104, 14, labels[1], true);
  s += arrow(dx + 121, 42, dx + 104, 62);
  s += arrow(dx + 121, 42, dx + 138, 62);
  s += box(dx + 82, 64, '10', false);
  s += box(dx + 126, 64, labels[2], true);

  s += `</svg>`;
  return s;
}

/** drawAddMake10Stepse107a(input) : 10을 만들어 더하는 위아래 묶음 그림과 가르기 덧셈식을 그린다 (5, 7쪽)
 *  input: { a:7, b:6, split:'right'|'left', kind:'spade'|'ball'|'star'|'heart', blank:'□' } */
function drawAddMake10Stepse107a(input) {
  const a = Number(input.a), b = Number(input.b);
  const split = input.split || 'right';
  const kind = input.kind || 'ball';
  const blank = input.blank || '□';
  const W = 280, H = 195;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  function icon(cx, cy, c) {
    const fill = c === 1 ? '#176E5C' : '#ED764B';
    if (kind === 'star') {
      const pts = [];
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 6.5 : 3;
        const ang = -Math.PI / 2 + (i * Math.PI) / 5;
        pts.push(`${(cx + r * Math.cos(ang)).toFixed(1)},${(cy + r * Math.sin(ang)).toFixed(1)}`);
      }
      return `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="#1B3A5B" stroke-width="0.7"/>`;
    }
    if (kind === 'heart') {
      return `<path d="M ${cx} ${cy + 5.5} C ${cx - 8} ${cy + 1}, ${cx - 7} ${cy - 6}, ${cx} ${cy - 2} C ${cx + 7} ${cy - 6}, ${cx + 8} ${cy + 1}, ${cx} ${cy + 5.5} Z" fill="${fill}" stroke="#1B3A5B" stroke-width="0.7"/>`;
    }
    if (kind === 'spade') {
      return `<path d="M ${cx} ${cy - 6} C ${cx - 7} ${cy - 1}, ${cx - 6} ${cy + 4}, ${cx - 1.5} ${cy + 3} L ${cx - 3} ${cy + 6} L ${cx + 3} ${cy + 6} L ${cx + 1.5} ${cy + 3} C ${cx + 6} ${cy + 4}, ${cx + 7} ${cy - 1}, ${cx} ${cy - 6} Z" fill="${fill}" stroke="#1B3A5B" stroke-width="0.7"/>`;
    }
    return `<circle cx="${cx}" cy="${cy}" r="5.8" fill="${fill}" stroke="#1B3A5B" stroke-width="0.8"/>`;
  }

  function rowBox(y, leftItems, rightItems) {
    let g = `<rect x="12" y="${y}" width="256" height="32" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.3"/>`;
    const total = leftItems.length + rightItems.length;
    const step = 16;
    const w1 = leftItems.length * step + 10;
    const w2 = rightItems.length * step + 10;
    const gap = 8;
    const startX = 140 - (w1 + w2 + gap) / 2;
    g += `<rect x="${startX}" y="${y + 4}" width="${w1}" height="24" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1"/>`;
    for (let i = 0; i < leftItems.length; i++) {
      g += icon(startX + 5 + i * step + step / 2, y + 16, leftItems[i]);
    }
    const x2 = startX + w1 + gap;
    g += `<rect x="${x2}" y="${y + 4}" width="${w2}" height="24" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1"/>`;
    for (let i = 0; i < rightItems.length; i++) {
      g += icon(x2 + 5 + i * step + step / 2, y + 16, rightItems[i]);
    }
    return g;
  }

  const top1 = Array(a).fill(1);
  const top2 = Array(b).fill(2);
  let bot1, bot2;
  if (split === 'right') {
    const need = 10 - a;
    bot1 = Array(a).fill(1).concat(Array(need).fill(2));
    bot2 = Array(b - need).fill(2);
  } else {
    const need = 10 - b;
    bot1 = Array(a - need).fill(1);
    bot2 = Array(need).fill(1).concat(Array(b).fill(2));
  }

  s += rowBox(10, top1, top2);
  s += `<path d="M 140 45 L 140 55 M 136 51 L 140 55 L 144 51" fill="none" stroke="#ED764B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += rowBox(58, bot1, bot2);

  if (split === 'right') {
    const s1 = 10 - a, s2 = b - s1;
    s += `<text x="100" y="114" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${a}</text>`;
    s += `<text x="120" y="114" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">+</text>`;
    s += `<text x="140" y="114" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${b}</text>`;

    s += `<line x1="140" y1="119" x2="125" y2="144" stroke="#176E5C" stroke-width="1.3"/>`;
    s += `<line x1="140" y1="119" x2="160" y2="144" stroke="#176E5C" stroke-width="1.3"/>`;

    s += `<rect x="73" y="145" width="62" height="24" rx="10" fill="#AEDDCF" stroke="#ED764B" stroke-width="1.3"/>`;
    s += `<text x="85" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${a}</text>`;
    s += `<text x="104" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">+</text>`;
    s += `<text x="123" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A" text-anchor="middle">${s1}</text>`;
    s += `<text x="144" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">+</text>`;
    s += `<text x="162" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${s2}</text>`;
    s += `<text x="180" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">=</text>`;
    s += `<rect x="192" y="141" width="34" height="30" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="209" y="162" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A" text-anchor="middle">${blank}</text>`;
  } else {
    const s2 = 10 - b, s1 = a - s2;
    s += `<text x="95" y="114" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${a}</text>`;
    s += `<text x="118" y="114" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">+</text>`;
    s += `<text x="141" y="114" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${b}</text>`;

    s += `<line x1="95" y1="119" x2="77" y2="144" stroke="#176E5C" stroke-width="1.3"/>`;
    s += `<line x1="95" y1="119" x2="113" y2="144" stroke="#176E5C" stroke-width="1.3"/>`;

    s += `<rect x="103" y="145" width="62" height="24" rx="10" fill="#AEDDCF" stroke="#ED764B" stroke-width="1.3"/>`;
    s += `<text x="75" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${s1}</text>`;
    s += `<text x="94" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">+</text>`;
    s += `<text x="115" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A" text-anchor="middle">${s2}</text>`;
    s += `<text x="134" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">+</text>`;
    s += `<text x="153" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${b}</text>`;
    s += `<text x="176" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">=</text>`;
    s += `<rect x="188" y="141" width="34" height="30" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="205" y="162" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A" text-anchor="middle">${blank}</text>`;
  }

  s += `</svg>`;
  return s;
}

/** drawSubMake10Stepse107a(input) : 10을 이용한 두 가지 뺄셈(덜어내기/지우기) 그림과 가르기 뺄셈식을 그린다 (11, 13쪽)
 *  input: { a:12, b:5, method:'subSplit'|'minuendSplit', style:'box'|'row', kind:'ball'|'heart'|'star', labels:['㉠','㉡'] } */
function drawSubMake10Stepse107a(input) {
  const a = Number(input.a), b = Number(input.b);
  const ones = a - 10;
  const method = input.method || 'subSplit';
  const style = input.style || 'box';
  const kind = input.kind || 'ball';
  const labels = input.labels || ['㉠', '㉡'];
  const W = 280, H = 225;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  function icon(cx, cy, crossed) {
    let g = '';
    if (kind === 'star') {
      const pts = [];
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 6 : 2.8;
        const ang = -Math.PI / 2 + (i * Math.PI) / 5;
        pts.push(`${(cx + r * Math.cos(ang)).toFixed(1)},${(cy + r * Math.sin(ang)).toFixed(1)}`);
      }
      g += `<polygon points="${pts.join(' ')}" fill="#ED764B" stroke="#1B3A5B" stroke-width="0.7"/>`;
    } else if (kind === 'heart') {
      g += `<path d="M ${cx} ${cy + 5} C ${cx - 7.5} ${cy + 1}, ${cx - 6.5} ${cy - 5.5}, ${cx} ${cy - 2} C ${cx + 6.5} ${cy - 5.5}, ${cx + 7.5} ${cy + 1}, ${cx} ${cy + 5} Z" fill="#ED764B" stroke="#1B3A5B" stroke-width="0.7"/>`;
    } else {
      g += `<circle cx="${cx}" cy="${cy}" r="5.2" fill="#ED764B" stroke="#1B3A5B" stroke-width="0.8"/>`;
    }
    if (crossed) {
      g += `<line x1="${cx - 6}" y1="${cy + 6}" x2="${cx + 6}" y2="${cy - 6}" stroke="#E2553A" stroke-width="1.8"/>`;
    }
    return g;
  }

  if (style === 'box') {
    if (method === 'subSplit') {
      const rem2 = b - ones;
      s += `<rect x="46" y="14" width="96" height="38" rx="5" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.2"/>`;
      for (let i = 0; i < 10; i++) {
        const cx = 57 + (i % 5) * 18;
        const cy = 24 + Math.floor(i / 5) * 17;
        s += icon(cx, cy, false);
      }
      const wRight = Math.max(2, Math.ceil(ones / 2)) * 18 + 10;
      s += `<rect x="152" y="14" width="${wRight}" height="38" rx="5" fill="#FFFFFF" stroke="#E2553A" stroke-width="1.3"/>`;
      for (let i = 0; i < ones; i++) {
        const cx = 163 + Math.floor(i / 2) * 18;
        const cy = 24 + (i % 2) * 17;
        s += icon(cx, cy, false);
      }
      s += `<path d="M ${152 + wRight / 2} 14 Q ${162 + wRight / 2} 4, ${176 + wRight / 2} 7" fill="none" stroke="#1B3A5B" stroke-width="1.4"/>`;
      s += `<path d="M ${172 + wRight / 2} 4 L ${177 + wRight / 2} 7 L ${172 + wRight / 2} 10" fill="none" stroke="#1B3A5B" stroke-width="1.4"/>`;

      s += `<rect x="46" y="62" width="96" height="38" rx="5" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.2"/>`;
      for (let i = 0; i < 10; i++) {
        const col = Math.floor(i / 2);
        const row = i % 2;
        const cx = 57 + col * 18;
        const cy = 72 + row * 17;
        s += icon(cx, cy, false);
      }
      const boxCols = Math.ceil(rem2 / 2);
      const bx = 46 + (5 - boxCols) * 18 + 2;
      const bw = boxCols * 18 + 6;
      s += `<rect x="${bx}" y="65" width="${bw}" height="32" rx="4" fill="none" stroke="#E2553A" stroke-width="1.4"/>`;
      s += `<path d="M ${bx + bw / 2} 65 Q ${bx + bw / 2 + 10} 54, ${bx + bw / 2 + 22} 57" fill="none" stroke="#1B3A5B" stroke-width="1.4"/>`;
      s += `<path d="M ${bx + bw / 2 + 18} 54 L ${bx + bw / 2 + 23} 57 L ${bx + bw / 2 + 18} 60" fill="none" stroke="#1B3A5B" stroke-width="1.4"/>`;
    } else {
      const remFrom10 = 10 - b;
      s += `<rect x="46" y="14" width="96" height="38" rx="5" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.2"/>`;
      for (let i = 0; i < 10; i++) {
        const cx = 57 + (i % 5) * 18;
        const cy = 24 + Math.floor(i / 5) * 17;
        s += icon(cx, cy, false);
      }
      s += `<rect x="49" y="17" width="74" height="32" rx="4" fill="none" stroke="#E2553A" stroke-width="1.4"/>`;
      s += `<path d="M 86 17 Q 96 5, 112 8" fill="none" stroke="#1B3A5B" stroke-width="1.4"/>`;
      s += `<path d="M 108 5 L 113 8 L 108 11" fill="none" stroke="#1B3A5B" stroke-width="1.4"/>`;
      for (let i = 0; i < ones; i++) {
        const cx = 160 + Math.floor(i / 2) * 18;
        const cy = 24 + (i % 2) * 17;
        s += icon(cx, cy, false);
      }

      s += `<rect x="46" y="62" width="96" height="38" rx="5" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.2"/>`;
      for (let i = 0; i < remFrom10; i++) {
        const cx = 129 - Math.floor(i / 2) * 18;
        const cy = 89 - (i % 2) * 17;
        s += icon(cx, cy, false);
      }
      for (let i = 0; i < ones; i++) {
        const cx = 160 + Math.floor(i / 2) * 18;
        const cy = 72 + (i % 2) * 17;
        s += icon(cx, cy, false);
      }
    }
  } else {
    const step = 15.5;
    s += `<rect x="12" y="12" width="256" height="30" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.2"/>`;
    for (let i = 0; i < 10; i++) {
      const crossed = method === 'minuendSplit' ? (i >= 10 - b) : false;
      s += icon(25 + i * step, 27, crossed);
    }
    for (let i = 0; i < ones; i++) {
      const crossed = method === 'subSplit' ? true : false;
      s += icon(192 + i * step, 27, crossed);
    }
    s += `<path d="M 140 45 L 140 55 M 136 51 L 140 55 L 144 51" fill="none" stroke="#ED764B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += `<rect x="12" y="58" width="256" height="30" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.2"/>`;
    if (method === 'subSplit') {
      const rem2 = b - ones;
      for (let i = 0; i < 10; i++) {
        s += icon(25 + i * step, 73, i >= 10 - rem2);
      }
    } else {
      const rem10 = 10 - b;
      for (let i = 0; i < rem10; i++) {
        s += icon(25 + i * step, 73, false);
      }
      for (let i = 0; i < ones; i++) {
        s += icon(192 + i * step, 73, false);
      }
    }
  }

  if (method === 'subSplit') {
    const s1 = ones, s2 = b - ones;
    s += `<text x="115" y="120" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${a}</text>`;
    s += `<text x="137" y="120" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">−</text>`;
    s += `<text x="155" y="120" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${b}</text>`;

    s += `<line x1="155" y1="124" x2="140" y2="143" stroke="#176E5C" stroke-width="1.3"/>`;
    s += `<line x1="155" y1="124" x2="173" y2="143" stroke="#176E5C" stroke-width="1.3"/>`;

    s += `<text x="98" y="160" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${a}</text>`;
    s += `<text x="119" y="160" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">−</text>`;
    s += `<text x="138" y="160" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${s1}</text>`;
    s += `<text x="156" y="160" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">−</text>`;
    s += `<text x="174" y="160" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${s2}</text>`;

    s += `<line x1="100" y1="165" x2="118" y2="184" stroke="#176E5C" stroke-width="1.3"/>`;
    s += `<line x1="136" y1="165" x2="118" y2="184" stroke="#176E5C" stroke-width="1.3"/>`;

    s += `<rect x="101" y="186" width="34" height="30" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="118" y="207" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A" text-anchor="middle">${labels[0]}</text>`;
    s += `<text x="148" y="207" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">−</text>`;
    s += `<text x="166" y="207" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${s2}</text>`;
    s += `<text x="184" y="207" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">=</text>`;
    s += `<rect x="196" y="186" width="34" height="30" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="213" y="207" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A" text-anchor="middle">${labels[1]}</text>`;
  } else {
    s += `<text x="118" y="120" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${a}</text>`;
    s += `<text x="140" y="120" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">−</text>`;
    s += `<text x="158" y="120" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${b}</text>`;

    s += `<line x1="118" y1="124" x2="98" y2="143" stroke="#176E5C" stroke-width="1.3"/>`;
    s += `<line x1="118" y1="124" x2="173" y2="143" stroke="#176E5C" stroke-width="1.3"/>`;

    s += `<text x="98" y="160" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">10</text>`;
    s += `<text x="119" y="160" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">−</text>`;
    s += `<text x="138" y="160" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${b}</text>`;
    s += `<text x="156" y="160" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">+</text>`;
    s += `<text x="174" y="160" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${ones}</text>`;

    s += `<line x1="100" y1="165" x2="118" y2="184" stroke="#176E5C" stroke-width="1.3"/>`;
    s += `<line x1="136" y1="165" x2="118" y2="184" stroke="#176E5C" stroke-width="1.3"/>`;

    s += `<rect x="101" y="186" width="34" height="30" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="118" y="207" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A" text-anchor="middle">${labels[0]}</text>`;
    s += `<text x="148" y="207" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">+</text>`;
    s += `<text x="166" y="207" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${ones}</text>`;
    s += `<text x="184" y="207" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">=</text>`;
    s += `<rect x="196" y="186" width="34" height="30" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="213" y="207" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A" text-anchor="middle">${labels[1]}</text>`;
  }

  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawMergeSplit10e107a,
  drawAddMake10Stepse107a,
  drawSubMake10Stepse107a
};


Object.assign(WS,NEW_TOOLS);}
{

/** drawDigitComparee201a(input) : 두 세 자리 수의 자릿값 비교 선과 위·아래 빈칸 동그라미를 그린다 (7쪽)
 *  input: { a:350, b:420, pos:0|1|2, topLabel:'㉠', botLabel:'㉡' } */
function drawDigitComparee201a(input) {
  const aStr = String(input.a || 350);
  const bStr = String(input.b || 420);
  const pos = input.pos != null ? input.pos : 0;
  const topLabel = input.topLabel || '㉠';
  const botLabel = input.botLabel || '㉡';
  const W = 250, H = 98;
  const ax = [46, 63, 80];
  const bx = [170, 187, 204];
  const da = aStr[pos];
  const db = bStr[pos];
  const x1 = ax[pos];
  const x2 = bx[pos];
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  for (let i = 0; i < 3; i++) {
    const colA = i === pos ? '#E2553A' : '#1B3A5B';
    const colB = i === pos ? '#E2553A' : '#1B3A5B';
    s += `<text x="${ax[i]}" y="34" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="${colA}">${aStr[i]}</text>`;
    s += `<text x="${bx[i]}" y="34" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="${colB}">${bStr[i]}</text>`;
  }
  s += `<circle cx="125" cy="26" r="16" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
  s += `<text x="125" y="32" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#E2553A">${topLabel}</text>`;

  s += `<line x1="${x1 - 7}" y1="40" x2="${x1 + 7}" y2="40" stroke="#ED764B" stroke-width="2"/>`;
  s += `<line x1="${x2 - 7}" y1="40" x2="${x2 + 7}" y2="40" stroke="#ED764B" stroke-width="2"/>`;
  s += `<polyline points="${x1},40 ${x1},74 96,74" fill="none" stroke="#ED764B" stroke-width="1.6"/>`;
  s += `<polyline points="${x2},40 ${x2},74 154,74" fill="none" stroke="#ED764B" stroke-width="1.6"/>`;

  s += `<text x="104" y="80" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">${da}</text>`;
  s += `<circle cx="125" cy="74" r="12" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<text x="125" y="79" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#E2553A">${botLabel}</text>`;
  s += `<text x="146" y="80" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">${db}</text>`;
  s += `</svg>`;
  return s;
}

/** drawTwoNumCircleComparee201a(input) : 두 수와 가운데 비교 동그라미 빈칸을 그린다 (8, 9, 11쪽)
 *  input: { a:246, b:249, blank:'□' } */
function drawTwoNumCircleComparee201a(input) {
  const a = input.a != null ? input.a : 246;
  const b = input.b != null ? input.b : 249;
  const blank = input.blank || '□';
  const W = 220, H = 56;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<text x="72" y="36" text-anchor="end" font-family="sans-serif" font-size="22" font-weight="bold" fill="#1B3A5B">${a}</text>`;
  s += `<circle cx="110" cy="28" r="17" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
  s += `<text x="110" y="34" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#E2553A">${blank}</text>`;
  s += `<text x="148" y="36" text-anchor="start" font-family="sans-serif" font-size="22" font-weight="bold" fill="#1B3A5B">${b}</text>`;
  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawDigitComparee201a,
  drawTwoNumCircleComparee201a
};


Object.assign(WS,NEW_TOOLS);}
{
/** drawBorrowSubBoxese202a(input) : 십의 자리 빗금과 받아내림 위쪽 빈칸 두 개, 아래 결과 빈칸 두 개가 있는 뺄셈 세로셈 (7쪽)
 *  input: { top:'34', bottom:'7', topBlanks:['㉠','㉡'], resBlanks:['㉢','㉣'] } */
function drawBorrowSubBoxese202a(input) {
  const top = String(input.top || '34');
  const bottom = String(input.bottom || '7');
  const tb = input.topBlanks || ['㉠', '㉡'];
  const rb = input.resBlanks || ['㉢', '㉣'];
  const t1 = top[0] || '', t0 = top[1] || '';
  const b0 = bottom[0] || '';
  const W = 200, H = 190;
  const xOp = 42, xT = 88, xO = 136;
  function box(cx, cy, w, h, label) {
    return '<rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>' +
      (label ? '<text x="' + cx + '" y="' + (cy + 6) + '" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + label + '</text>' : '');
  }
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  svg += box(xT, 28, 34, 30, tb[0]);
  svg += box(xO, 28, 34, 30, tb[1]);
  svg += '<text x="' + xT + '" y="82" font-family="sans-serif" font-size="24" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + t1 + '</text>';
  svg += '<line x1="' + (xT - 11) + '" y1="87" x2="' + (xT + 11) + '" y2="61" stroke="#E2553A" stroke-width="2.4" stroke-linecap="round"/>';
  svg += '<text x="' + xO + '" y="82" font-family="sans-serif" font-size="24" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + t0 + '</text>';
  svg += '<text x="' + xOp + '" y="118" font-family="sans-serif" font-size="24" font-weight="bold" fill="#1B3A5B" text-anchor="middle">\u2212</text>';
  svg += '<text x="' + xO + '" y="118" font-family="sans-serif" font-size="24" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + b0 + '</text>';
  svg += '<line x1="26" y1="132" x2="168" y2="132" stroke="#1B3A5B" stroke-width="2.2"/>';
  svg += box(xT, 158, 38, 36, rb[0]);
  svg += box(xO, 158, 38, 36, rb[1]);
  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawBorrowSubBoxese202a: drawBorrowSubBoxese202a
};


Object.assign(WS,NEW_TOOLS);}
{
/** drawCrossAddTablee202b(input) : 가로·세로 방향으로 두 수를 더하는 2×2 격자와 오른쪽·아래쪽 합계 빈칸 표를 그린다 (14쪽)
 *  input: { nums:[[64,59],[78,42]], right:['㉠','㉡'], bottom:['㉢','㉣'] } */
function drawCrossAddTablee202b(input) {
  const nums = (input && input.nums) || [[64, 59], [78, 42]];
  const right = (input && input.right) || ['㉠', '㉡'];
  const bottom = (input && input.bottom) || ['㉢', '㉣'];
  const W = 280, H = 200;
  const x0 = 60, y0 = 46, cw = 64, ch = 44;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // 위쪽 가로 화살표와 + 동그라미
  const ax1 = x0 + 6, ax2 = x0 + cw * 2 - 6, ay = 22, amx = (ax1 + ax2) / 2;
  s += '<line x1="' + ax1 + '" y1="' + ay + '" x2="' + (ax2 - 10) + '" y2="' + ay + '" stroke="#AEDDCF" stroke-width="5" stroke-linecap="round"/>';
  s += '<polygon points="' + ax2 + ',' + ay + ' ' + (ax2 - 14) + ',' + (ay - 7) + ' ' + (ax2 - 14) + ',' + (ay + 7) + '" fill="#AEDDCF"/>';
  s += '<circle cx="' + amx + '" cy="' + ay + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  s += '<text x="' + amx + '" y="' + (ay + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">+</text>';

  // 왼쪽 세로 화살표와 + 동그라미
  const vx = 28, vy1 = y0 + 6, vy2 = y0 + ch * 2 - 6, vmy = (vy1 + vy2) / 2;
  s += '<line x1="' + vx + '" y1="' + vy1 + '" x2="' + vx + '" y2="' + (vy2 - 10) + '" stroke="#AEDDCF" stroke-width="5" stroke-linecap="round"/>';
  s += '<polygon points="' + vx + ',' + vy2 + ' ' + (vx - 7) + ',' + (vy2 - 14) + ' ' + (vx + 7) + ',' + (vy2 - 14) + '" fill="#AEDDCF"/>';
  s += '<circle cx="' + vx + '" cy="' + vmy + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  s += '<text x="' + vx + '" y="' + (vmy + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">+</text>';

  // 2x2 수 칸 (채움 #D9F0E9)
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const cx = x0 + c * cw, cy = y0 + r * ch;
      s += '<rect x="' + cx + '" y="' + cy + '" width="' + cw + '" height="' + ch + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
      s += '<text x="' + (cx + cw / 2) + '" y="' + (cy + ch / 2 + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">' + nums[r][c] + '</text>';
    }
  }

  // 오른쪽 합계 2칸 (흰 바탕)
  for (let r = 0; r < 2; r++) {
    const cx = x0 + 2 * cw, cy = y0 + r * ch;
    s += '<rect x="' + cx + '" y="' + cy + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
    s += '<text x="' + (cx + cw / 2) + '" y="' + (cy + ch / 2 + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#E2553A">' + (right[r] || '') + '</text>';
  }

  // 아래쪽 합계 2칸 (흰 바탕)
  for (let c = 0; c < 2; c++) {
    const cx = x0 + c * cw, cy = y0 + 2 * ch;
    s += '<rect x="' + cx + '" y="' + cy + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
    s += '<text x="' + (cx + cw / 2) + '" y="' + (cy + ch / 2 + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#E2553A">' + (bottom[c] || '') + '</text>';
  }

  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawCrossAddTablee202b: drawCrossAddTablee202b
};


Object.assign(WS,NEW_TOOLS);}
{
/** drawBorrowVertStepe202c(input) : 십의 자리 사선 지움과 받아내림 빈칸이 있는 두 자리 수 세로 뺄셈을 그린다 (1쪽)
 *  input: { a:50, b:14, top:['㉠','㉡'], res:['㉢','㉣'] } */
function drawBorrowVertStepe202c(input) {
  const a = String(input.a), b = String(input.b);
  const top = input.top || ['㉠', '㉡'], res = input.res || ['㉢', '㉣'];
  const W = 200, H = 190, cx1 = 92, cx2 = 136;
  function box(cx, cy, txt) {
    const x = cx - 18, y = cy - 17;
    return '<rect x="' + x + '" y="' + y + '" width="36" height="34" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>' +
      (txt ? '<text x="' + cx + '" y="' + (cy + 6) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + txt + '</text>' : '');
  }
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' +
    box(cx1, 30, top[0]) + box(cx2, 30, top[1]) +
    '<text x="' + cx1 + '" y="84" font-family="sans-serif" font-size="22" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + a[0] + '</text>' +
    '<line x1="' + (cx1 - 10) + '" y1="88" x2="' + (cx1 + 10) + '" y2="64" stroke="#E2553A" stroke-width="2.4" stroke-linecap="round"/>' +
    '<text x="' + cx2 + '" y="84" font-family="sans-serif" font-size="22" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + a[1] + '</text>' +
    '<text x="54" y="122" font-family="sans-serif" font-size="22" font-weight="bold" fill="#1B3A5B" text-anchor="middle">−</text>' +
    '<text x="' + cx1 + '" y="122" font-family="sans-serif" font-size="22" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + b[0] + '</text>' +
    '<text x="' + cx2 + '" y="122" font-family="sans-serif" font-size="22" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + b[1] + '</text>' +
    '<line x1="42" y1="136" x2="162" y2="136" stroke="#1B3A5B" stroke-width="2"/>' +
    box(cx1, 162, res[0]) + box(cx2, 162, res[1]) +
    '</svg>';
}

/** drawSubGridArrows2x2e202c(input) : 가로·세로 뺄셈 화살표가 있는 3×3 뺄셈 격자 표를 그린다 (8쪽)
 *  input: { nums:[[74,28],[55,19]], right:['㉠','㉡'], bottom:['㉢','㉣'] } */
function drawSubGridArrows2x2e202c(input) {
  const nums = input.nums || [[74, 28], [55, 19]];
  const right = input.right || ['㉠', '㉡'], bottom = input.bottom || ['㉢', '㉣'];
  const W = 250, H = 195, x0 = 56, y0 = 44, cw = 58, ch = 42;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  // 위쪽 가로 화살표
  const ax1 = x0 + 6, ax2 = x0 + 2 * cw - 8, ay = 22, am = (ax1 + ax2) / 2;
  s += '<line x1="' + ax1 + '" y1="' + ay + '" x2="' + (ax2 - 6) + '" y2="' + ay + '" stroke="#AEDDCF" stroke-width="5" stroke-linecap="round"/>';
  s += '<polygon points="' + ax2 + ',' + ay + ' ' + (ax2 - 12) + ',' + (ay - 7) + ' ' + (ax2 - 12) + ',' + (ay + 7) + '" fill="#AEDDCF"/>';
  s += '<circle cx="' + am + '" cy="' + ay + '" r="11" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  s += '<text x="' + am + '" y="' + (ay + 6) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">−</text>';
  // 왼쪽 세로 화살표
  const vx = 26, vy1 = y0 + 6, vy2 = y0 + 2 * ch - 6, vm = (vy1 + vy2) / 2;
  s += '<line x1="' + vx + '" y1="' + vy1 + '" x2="' + vx + '" y2="' + (vy2 - 6) + '" stroke="#AEDDCF" stroke-width="5" stroke-linecap="round"/>';
  s += '<polygon points="' + vx + ',' + vy2 + ' ' + (vx - 7) + ',' + (vy2 - 12) + ' ' + (vx + 7) + ',' + (vy2 - 12) + '" fill="#AEDDCF"/>';
  s += '<circle cx="' + vx + '" cy="' + vm + '" r="11" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  s += '<text x="' + vx + '" y="' + (vm + 6) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">−</text>';
  // 2x2 숫자 칸
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const x = x0 + c * cw, y = y0 + r * ch;
      s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
      s += '<text x="' + (x + cw / 2) + '" y="' + (y + 27) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + nums[r][c] + '</text>';
    }
  }
  // 오른쪽 빈칸 2개
  for (let r = 0; r < 2; r++) {
    const x = x0 + 2 * cw, y = y0 + r * ch;
    s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
    s += '<text x="' + (x + cw / 2) + '" y="' + (y + 27) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + right[r] + '</text>';
  }
  // 아래쪽 빈칸 2개
  for (let c = 0; c < 2; c++) {
    const x = x0 + c * cw, y = y0 + 2 * ch;
    s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
    s += '<text x="' + (x + cw / 2) + '" y="' + (y + 27) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + bottom[c] + '</text>';
  }
  s += '</svg>';
  return s;
}

/** drawStarSolveFlowe202c(input) : ★가 들어간 덧셈식과 뺄셈으로 ★를 구하는 화살표 식을 그린다 (13쪽)
 *  input: { topEq:'36 + ★ = 52', subLeft:'52', subRight:'㉠', starVal:'㉡' } */
function drawStarSolveFlowe202c(input) {
  const topEq = input.topEq || '36 + ★ = 52';
  const L = String(input.subLeft || ''), R = String(input.subRight || ''), V = String(input.starVal || '');
  const isBoxL = /^[□㉠-㉭]$/.test(L), isBoxR = /^[□㉠-㉭]$/.test(R);
  const W = 290, H = 96;
  function token(x, y, txt, boxed) {
    if (boxed) {
      return '<rect x="' + (x - 18) + '" y="' + (y - 16) + '" width="36" height="32" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>' +
        '<text x="' + x + '" y="' + (y + 6) + '" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + txt + '</text>';
    }
    return '<text x="' + x + '" y="' + (y + 6) + '" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + txt + '</text>';
  }
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="14" y="8" width="150" height="32" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
  s += '<text x="89" y="30" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + topEq + '</text>';
  // 화살표
  s += '<line x1="18" y1="68" x2="32" y2="68" stroke="#ED764B" stroke-width="3" stroke-linecap="round"/>';
  s += '<polygon points="36,68 28,62 28,74" fill="#ED764B"/>';
  s += token(62, 68, L, isBoxL);
  s += '<text x="90" y="74" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B" text-anchor="middle">−</text>';
  s += token(118, 68, R, isBoxR);
  s += '<text x="162" y="74" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">= ★,  ★ =</text>';
  s += token(258, 68, V, true);
  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawBorrowVertStepe202c: function (input) { return drawBorrowVertStepe202c(input); },
  drawSubGridArrows2x2e202c: function (input) { return drawSubGridArrows2x2e202c(input); },
  drawStarSolveFlowe202c: function (input) { return drawStarSolveFlowe202c(input); }
};


Object.assign(WS,NEW_TOOLS);}
{
function escXe202d(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function drawBoxe202d(x, y, w, h, label, rx) {
  const r = rx || 4;
  const s = String(label == null ? '' : label);
  const isBlank = !s || s === '□';
  const fill = isBlank ? '#FFFFFF' : '#D9F0E9';
  let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="#176E5C" stroke-width="1.8"/>`;
  if (s && s !== '□') {
    out += `<text x="${x + w / 2}" y="${y + h / 2 + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(s)}</text>`;
  }
  return out;
}

/** drawArcPartWholee202d(input) : 수직선 위아래 점선 호로 부분-전체를 나타내고 아래 덧셈·뺄셈식을 그린다 (2, 8쪽)
 *  input: { mode:'add'|'sub', total:65|'[㉠]', left:28|'[㉠]', right:'[㉠]'|15, eq:'28 + [㉡] = 65' } */
function drawArcPartWholee202d(input) {
  const mode = input.mode || 'add';
  const W = 280, H = 148;
  const xL = 30, xR = 250, xM = 145;
  const yLine = 54;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  const renderLabel = (val, cx, cy) => {
    const s = String(val);
    const m = s.match(/^\[(.*)\]$/);
    if (m) return drawBoxe202d(cx - 21, cy - 15, 42, 30, m[1], 4);
    if (s === '□' || s === '') return drawBoxe202d(cx - 21, cy - 15, 42, 30, '□', 4);
    return `<rect x="${cx - 18}" y="${cy - 12}" width="36" height="24" fill="#FFFFFF"/>` +
      `<text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(s)}</text>`;
  };

  if (mode === 'add') {
    svg += `<path d="M ${xL} ${yLine} Q ${(xL + xM) / 2} 14 ${xM} ${yLine}" fill="none" stroke="#176E5C" stroke-width="1.6" stroke-dasharray="3,3"/>`;
    svg += `<path d="M ${xM} ${yLine} Q ${(xM + xR) / 2} 14 ${xR} ${yLine}" fill="none" stroke="#176E5C" stroke-width="1.6" stroke-dasharray="3,3"/>`;
    svg += `<path d="M ${xL} ${yLine} Q ${(xL + xR) / 2} 96 ${xR} ${yLine}" fill="none" stroke="#176E5C" stroke-width="1.6" stroke-dasharray="3,3"/>`;
    svg += `<polygon points="${xR},${yLine} ${xR - 8},${yLine - 6} ${xR - 5},${yLine - 1}" fill="#176E5C"/>`;
    svg += `<polygon points="${xR},${yLine} ${xR - 8},${yLine + 6} ${xR - 5},${yLine + 1}" fill="#176E5C"/>`;
    svg += renderLabel(input.left, (xL + xM) / 2, 26);
    svg += renderLabel(input.right, (xM + xR) / 2, 26);
    svg += renderLabel(input.total, (xL + xR) / 2, 78);
  } else {
    svg += `<path d="M ${xL} ${yLine} Q ${(xL + xR) / 2} 12 ${xR} ${yLine}" fill="none" stroke="#176E5C" stroke-width="1.6" stroke-dasharray="3,3"/>`;
    svg += `<path d="M ${xL} ${yLine} Q ${(xL + xM) / 2} 94 ${xM} ${yLine}" fill="none" stroke="#176E5C" stroke-width="1.6" stroke-dasharray="3,3"/>`;
    svg += `<path d="M ${xR} ${yLine} Q ${(xM + xR) / 2} 94 ${xM} ${yLine}" fill="none" stroke="#ED764B" stroke-width="1.6" stroke-dasharray="3,3"/>`;
    svg += `<polygon points="${xM},${yLine} ${xM + 8},${yLine + 6} ${xM + 5},${yLine + 1}" fill="#ED764B"/>`;
    svg += renderLabel(input.total, (xL + xR) / 2, 24);
    svg += renderLabel(input.left, (xL + xM) / 2, 78);
    svg += renderLabel(input.right, (xM + xR) / 2, 78);
  }

  svg += `<line x1="${xL}" y1="${yLine}" x2="${xR}" y2="${yLine}" stroke="#1B3A5B" stroke-width="2"/>`;
  svg += `<line x1="${xL}" y1="${yLine - 8}" x2="${xL}" y2="${yLine + 8}" stroke="#1B3A5B" stroke-width="2"/>`;
  svg += `<line x1="${xM}" y1="${yLine - 6}" x2="${xM}" y2="${yLine + 6}" stroke="#1B3A5B" stroke-width="2"/>`;
  svg += `<line x1="${xR}" y1="${yLine - 8}" x2="${xR}" y2="${yLine + 8}" stroke="#1B3A5B" stroke-width="2"/>`;

  if (input.eq) {
    const tokens = String(input.eq).trim().split(/\s+/);
    const items = tokens.map(t => {
      const m = t.match(/^\[(.*)\]$/);
      if (m) return { box: true, label: m[1], w: 40 };
      if (t === '□') return { box: true, label: '□', w: 40 };
      return { box: false, text: t, w: t.length * 11 + 8 };
    });
    const totalW = items.reduce((s, it) => s + it.w, 0) + (items.length - 1) * 4;
    let curX = (W - totalW) / 2;
    const eqY = 122;
    for (const it of items) {
      if (it.box) {
        svg += drawBoxe202d(curX, eqY - 16, it.w, 30, it.label, 4);
      } else {
        svg += `<text x="${curX + it.w / 2}" y="${eqY + 5}" text-anchor="middle" font-size="17" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(it.text)}</text>`;
      }
      curX += it.w + 4;
    }
  }

  svg += `</svg>`;
  return svg;
}

/** drawFunnelMachinee202d(input) : 위 입구와 아래 출구가 달린 연산 상자 그림을 그린다 (4, 10쪽)
 *  input: { top:42, op:'+', blank:'□', bottom:60 } */
function drawFunnelMachinee202d(input) {
  const W = 210, H = 144;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<text x="77" y="22" text-anchor="middle" font-size="17" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(input.top)}</text>`;
  svg += `<path d="M 77 27 L 77 41 M 72 36 L 77 42 L 82 36" fill="none" stroke="#ED764B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  svg += `<path d="M 63 32 L 67 44 L 46 44 Q 36 44 36 54 L 36 86 Q 36 96 46 96 L 122 96 L 118 108 M 140 108 L 136 96 L 164 96 Q 174 96 174 86 L 174 54 Q 174 44 164 44 L 87 44 L 91 32" fill="#D9F0E9" stroke="#176E5C" stroke-width="2" stroke-linejoin="round"/>`;
  svg += `<text x="80" y="76" text-anchor="middle" font-size="20" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(input.op)}</text>`;
  svg += drawBoxe202d(94, 54, 44, 32, input.blank || '□', 4);
  svg += `<path d="M 129 98 L 129 112 M 124 107 L 129 113 L 134 107" fill="none" stroke="#ED764B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  svg += `<text x="129" y="133" text-anchor="middle" font-size="17" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(input.bottom)}</text>`;
  svg += `</svg>`;
  return svg;
}

/** drawHeartRelStepse202d(input) : 하트(♥) 기호가 들어간 뺄셈식과 관계식 빈칸을 그린다 (5쪽)
 *  input: { line1:'54 − ♥ = 35', line2:'54 − [㉠] = ♥ , ♥ = [㉡]' } */
function drawHeartRelStepse202d(input) {
  const W = 290, H = 92;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<rect x="10" y="8" width="${W - 20}" height="${H - 16}" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;

  const renderTokens = (str, startX, y, withArrow) => {
    let x = startX;
    if (withArrow) {
      svg += `<path d="M ${x} ${y} L ${x + 12} ${y} M ${x + 8} ${y - 4} L ${x + 13} ${y} L ${x + 8} ${y + 4}" fill="none" stroke="#176E5C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
      x += 20;
    }
    const tokens = String(str).trim().split(/\s+/);
    for (const t of tokens) {
      const m = t.match(/^\[(.*)\]$/);
      if (m || t === '□') {
        const lbl = m ? m[1] : '□';
        svg += drawBoxe202d(x, y - 15, 38, 28, lbl, 4);
        x += 43;
      } else if (t === '♥') {
        svg += `<text x="${x + 9}" y="${y + 6}" text-anchor="middle" font-size="18" font-weight="700" fill="#ED764B" font-family="sans-serif">♥</text>`;
        x += 22;
      } else {
        const w = t === ',' ? 10 : t.length * 10 + 8;
        svg += `<text x="${x + w / 2}" y="${y + 6}" text-anchor="middle" font-size="17" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(t)}</text>`;
        x += w + 2;
      }
    }
  };

  renderTokens(input.line1, 24, 32, false);
  renderTokens(input.line2, 24, 66, true);
  svg += `</svg>`;
  return svg;
}

/** drawMixStepTreee202d(input) : 세 수의 혼합 계산 순서 화살표와 단계별 빈칸 3개를 그린다 (11쪽)
 *  input: { a:28, op1:'+', b:42, op2:'−', c:33, blanks:['㉠','㉡','㉢'] } */
function drawMixStepTreee202d(input) {
  const W = 270, H = 142;
  const b = input.blanks || ['㉠', '㉡', '㉢'];
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  const xA = 34, xOp1 = 57, xB = 80, xOp2 = 105, xC = 130, xEq = 154, xBox3 = 168;
  const yEq = 28;

  svg += `<text x="${xA}" y="${yEq}" text-anchor="middle" font-size="18" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(input.a)}</text>`;
  svg += `<text x="${xOp1}" y="${yEq}" text-anchor="middle" font-size="18" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(input.op1)}</text>`;
  svg += `<text x="${xB}" y="${yEq}" text-anchor="middle" font-size="18" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(input.b)}</text>`;
  svg += `<text x="${xOp2}" y="${yEq}" text-anchor="middle" font-size="18" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(input.op2)}</text>`;
  svg += `<text x="${xC}" y="${yEq}" text-anchor="middle" font-size="18" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(input.c)}</text>`;
  svg += `<text x="${xEq}" y="${yEq}" text-anchor="middle" font-size="18" font-weight="700" fill="#1B3A5B" font-family="sans-serif">=</text>`;
  svg += drawBoxe202d(xBox3, 10, 44, 30, b[2], 4);

  svg += `<path d="M ${xA} 36 L ${xA} 44 L ${xB} 44 L ${xB} 36" fill="none" stroke="#ED764B" stroke-width="1.6"/>`;
  svg += `<line x1="${(xA + xB) / 2}" y1="44" x2="${(xA + xB) / 2}" y2="54" stroke="#ED764B" stroke-width="1.6"/>`;
  svg += drawBoxe202d(35, 54, 44, 30, b[0], 4);

  svg += `<path d="M 57 84 L 57 94 L ${xC} 94 L ${xC} 36" fill="none" stroke="#176E5C" stroke-width="1.6"/>`;
  svg += `<line x1="93" y1="94" x2="93" y2="104" stroke="#176E5C" stroke-width="1.6"/>`;
  svg += drawBoxe202d(71, 104, 44, 30, b[1], 4);

  svg += `<path d="M 115 119 L 190 119 L 190 45" fill="none" stroke="#ED764B" stroke-width="1.6"/>`;
  svg += `<polygon points="190,41 186,48 194,48" fill="#ED764B"/>`;

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawArcPartWholee202d,
  drawFunnelMachinee202d,
  drawHeartRelStepse202d,
  drawMixStepTreee202d
};


Object.assign(WS,NEW_TOOLS);}
{
function escXe202e(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** drawWaveStripCalce202e(input) : 4칸 물결 띠 안에 시작 수, 두 연산, 결과 빈칸을 그린다 (2쪽)
 *  input: { cells:['59','+25','−36','□'] } */
function drawWaveStripCalce202e(input) {
  const cells = (input && input.cells) || ['59', '+25', '−36', '□'];
  const W = 280, H = 76;
  const x0 = 16, cw = 62;
  const x1 = x0 + cw, x2 = x0 + cw * 2, x3 = x0 + cw * 3, x4 = x0 + cw * 4;
  const yBaseTop = 18, h = 40;
  function yTop(x) {
    if (x === x0) return yBaseTop + 6;
    if (x === x1) return yBaseTop;
    if (x === x2) return yBaseTop + 3;
    if (x === x3) return yBaseTop + 8;
    return yBaseTop + 4;
  }
  function yBot(x) { return yTop(x) + h; }

  const seg0 = `M ${x0} ${yTop(x0)} Q ${(x0 + x1) / 2} ${yBaseTop - 2} ${x1} ${yTop(x1)} L ${x1} ${yBot(x1)} Q ${(x0 + x1) / 2} ${yBaseTop + h - 2} ${x0} ${yBot(x0)} Z`;
  const seg1 = `M ${x1} ${yTop(x1)} Q ${(x1 + x2) / 2} ${yBaseTop - 1} ${x2} ${yTop(x2)} L ${x2} ${yBot(x2)} Q ${(x1 + x2) / 2} ${yBaseTop + h - 1} ${x1} ${yBot(x1)} Z`;
  const seg2 = `M ${x2} ${yTop(x2)} Q ${(x2 + x3) / 2} ${yBaseTop + 8} ${x3} ${yTop(x3)} L ${x3} ${yBot(x3)} Q ${(x2 + x3) / 2} ${yBaseTop + h + 8} ${x2} ${yBot(x2)} Z`;
  const seg3 = `M ${x3} ${yTop(x3)} Q ${(x3 + x4) / 2} ${yBaseTop + 9} ${x4} ${yTop(x4)} L ${x4} ${yBot(x4)} Q ${(x3 + x4) / 2} ${yBaseTop + h + 9} ${x3} ${yBot(x3)} Z`;

  const cy = [yBaseTop + 2 + h / 2, yBaseTop + 1 + h / 2, yBaseTop + 6 + h / 2, yBaseTop + 7 + h / 2];
  const cx = [x0 + cw / 2, x1 + cw / 2, x2 + cw / 2, x3 + cw / 2];

  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  out += `<path d="${seg0}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8" stroke-linejoin="round"/>`;
  out += `<path d="${seg1}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8" stroke-linejoin="round"/>`;
  out += `<path d="${seg2}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8" stroke-linejoin="round"/>`;
  out += `<path d="${seg3}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8" stroke-linejoin="round"/>`;

  for (let i = 0; i < 4; i++) {
    const t = String(cells[i] == null ? '' : cells[i]).replace(/-/g, '−');
    if (t === '□' || t === '') {
      const bx = cx[i] - 12, by = cy[i] - 12;
      out += `<rect x="${bx}" y="${by}" width="24" height="24" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>`;
    } else {
      out += `<text x="${cx[i]}" y="${cy[i] + 6}" text-anchor="middle" font-size="18" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202e(t)}</text>`;
    }
  }
  out += `</svg>`;
  return out;
}

const NEW_TOOLS = {
  drawWaveStripCalce202e: drawWaveStripCalce202e
};


Object.assign(WS,NEW_TOOLS);}
{
/** drawBakeryAndMatche204b(input) : 위쪽 2×3 가격표와 아래쪽 지폐 묶음 보기(가, 나, 다)를 그린다 (4쪽 (1))
 *  input: { items:[{name:'소보로빵',price:'1500원'},...], groups:[{label:'가',c1000:4},{label:'나',c1000:2},{label:'다',c1000:3}] } */
function drawBakeryAndMatche204b(input) {
  const items = input.items || [];
  const groups = input.groups || [];
  const W = 330;
  const hasGroups = groups.length > 0;
  const H = hasGroups ? 286 : 120;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  const x0 = 15, y0 = 10, cw = 100, ch = 48;
  out += `<rect x="${x0}" y="${y0}" width="${cw * 3}" height="${ch * 2}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
  out += `<line x1="${x0 + cw}" y1="${y0}" x2="${x0 + cw}" y2="${y0 + ch * 2}" stroke="#176E5C" stroke-width="1.2"/>`;
  out += `<line x1="${x0 + cw * 2}" y1="${y0}" x2="${x0 + cw * 2}" y2="${y0 + ch * 2}" stroke="#176E5C" stroke-width="1.2"/>`;
  out += `<line x1="${x0}" y1="${y0 + ch}" x2="${x0 + cw * 3}" y2="${y0 + ch}" stroke="#176E5C" stroke-width="1.2"/>`;

  for (let i = 0; i < Math.min(6, items.length); i++) {
    const r = Math.floor(i / 3), c = i % 3;
    const cx = x0 + c * cw + cw / 2;
    const cy = y0 + r * ch;
    const it = items[i];
    out += `<rect x="${x0 + c * cw + 6}" y="${cy + 5}" width="${cw - 12}" height="18" rx="4" fill="#D9F0E9"/>`;
    out += `<text x="${cx}" y="${cy + 19}" font-size="13.5" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${esc(it.name)}</text>`;
    if (it.price) {
      out += `<text x="${cx}" y="${cy + 40}" font-size="14" font-weight="bold" fill="#E2553A" text-anchor="middle">${esc(it.price)}</text>`;
    } else {
      out += `<text x="${cx}" y="${cy + 40}" font-size="13" fill="#176E5C" text-anchor="middle">-</text>`;
    }
  }

  if (hasGroups) {
    let gy = 122;
    for (let g = 0; g < groups.length; g++) {
      const grp = groups[g];
      out += `<rect x="15" y="${gy}" width="300" height="46" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.3"/>`;
      out += `<circle cx="36" cy="${gy + 23}" r="13" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.2"/>`;
      out += `<text x="36" y="${gy + 28}" font-size="14" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${esc(grp.label)}</text>`;
      const cnt = grp.c1000 || 1;
      for (let b = 0; b < cnt; b++) {
        const bx = 60 + b * 60;
        const by = gy + 9;
        out += `<rect x="${bx}" y="${by}" width="54" height="28" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.2"/>`;
        out += `<rect x="${bx + 3}" y="${by + 3}" width="48" height="22" fill="none" stroke="#AEDDCF" stroke-width="1"/>`;
        out += `<text x="${bx + 27}" y="${by + 19}" font-size="13.5" font-weight="bold" fill="#1B3A5B" text-anchor="middle">1000</text>`;
      }
      gy += 54;
    }
  }

  out += `</svg>`;
  return out;
}

/** drawReceipte204b(input) : 가게 영수증 표를 그린다 (6쪽)
 *  input: { shop:'행복 가게', items:[{no:'01',name:'콩나물',qty:'1봉지',price:'2000'},...] } */
function drawReceipte204b(input) {
  const shop = input.shop || '행복 가게';
  const items = input.items || [];
  const W = 280;
  const H = 104 + items.length * 26;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  out += `<rect x="14" y="10" width="${W - 28}" height="${H - 20}" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>`;
  out += `<rect x="14" y="10" width="${W - 28}" height="34" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
  out += `<text x="${W / 2}" y="33" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${esc(shop)}</text>`;

  out += `<line x1="24" y1="52" x2="${W - 24}" y2="52" stroke="#176E5C" stroke-width="1" stroke-dasharray="3,3"/>`;
  out += `<text x="32" y="70" font-size="13.5" font-weight="bold" fill="#176E5C">상품명</text>`;
  out += `<text x="155" y="70" font-size="13.5" font-weight="bold" fill="#176E5C" text-anchor="middle">수량</text>`;
  out += `<text x="${W - 32}" y="70" font-size="13.5" font-weight="bold" fill="#176E5C" text-anchor="end">금액</text>`;
  out += `<line x1="24" y1="78" x2="${W - 24}" y2="78" stroke="#176E5C" stroke-width="1.2"/>`;

  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const ry = 100 + i * 26;
    out += `<text x="30" y="${ry}" font-size="14.5" font-weight="bold" fill="#1B3A5B">${esc(it.no)} ${esc(it.name)}</text>`;
    out += `<text x="155" y="${ry}" font-size="14.5" fill="#1B3A5B" text-anchor="middle">${esc(it.qty)}</text>`;
    out += `<text x="${W - 30}" y="${ry}" font-size="15" font-weight="bold" fill="#E2553A" text-anchor="end">${esc(it.price)}</text>`;
  }

  out += `</svg>`;
  return out;
}

const NEW_TOOLS = {
  drawBakeryAndMatche204b: function (input) { return drawBakeryAndMatche204b(input); },
  drawReceipte204b: function (input) { return drawReceipte204b(input); }
};


Object.assign(WS,NEW_TOOLS);}
{
const NEW_TOOLS = (function () {
  function drawRuleBoxAndFlowe201a(input) {
    const given = input.given || [200, 300, 400, 500, 600];
    const blanks = input.blanks || ['㉠', '㉡', '㉢'];
    const ruleBlank = input.ruleBlank || '㉣';
    const dir = input.dir === 'down' ? '작아집니다.' : '커집니다.';
    const W = 340, H = 110;
    let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    s += `<rect x="4" y="8" width="332" height="44" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
    const gText = given.join(', ') + ',';
    s += `<text x="14" y="36" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">${gText}</text>`;
    const bx = [212, 254, 296];
    for (let i = 0; i < 3; i++) {
      s += `<rect x="${bx[i]}" y="15" width="30" height="30" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
      s += `<text x="${bx[i] + 15}" y="36" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#E2553A">${blanks[i]}</text>`;
      if (i < 2) {
        s += `<text x="${bx[i] + 33}" y="38" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">,</text>`;
      }
    }
    s += `<path d="M 55 54 C 55 76, 70 80, 84 80" fill="none" stroke="#ED764B" stroke-width="1.8"/>`;
    s += `<polygon points="87,80 80,76 80,84" fill="#ED764B"/>`;
    s += `<text x="93" y="86" font-family="sans-serif" font-size="15" font-weight="bold" fill="#E2553A">규칙!</text>`;
    s += `<text x="134" y="86" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">${given[0]}부터</text>`;
    s += `<rect x="210" y="65" width="30" height="30" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="225" y="86" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#E2553A">${ruleBlank}</text>`;
    s += `<text x="245" y="86" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">씩 ${dir}</text>`;
    s += `</svg>`;
    return s;
  }

  function drawMoneyBoxe204fix(input) {
    const c1000 = input.c1000 || 0;
    const c100 = input.c100 || 0;
    const c10 = input.c10 || 0;
    const W = 336;
    const rows1000 = Math.ceil(c1000 / 3);
    const rows100 = Math.ceil(c100 / 5);
    const rows10 = Math.ceil(c10 / 5);

    let y = 18;
    let body = '';

    function bill1000(x, by, w = 88, h = 40) {
      let b = `<rect x="${x}" y="${by}" width="${w}" height="${h}" rx="3" fill="#dceeff" stroke="#4d94f0" stroke-width="2"/>`;
      b += `<circle cx="${x + w * 0.68}" cy="${by + h / 2}" r="${h * 0.32}" fill="#9cc8ff" stroke="#2f6fc4" stroke-width="1.2"/>`;
      b += `<text x="${x + w * 0.28}" y="${by + h * 0.52}" text-anchor="middle" dominant-baseline="central" font-family="sans-serif" font-size="15" font-weight="bold" fill="#2e2f3e">1000</text>`;
      return b;
    }

    function realCoin(cx, cy, val) {
      const is100 = val === 100;
      const r = is100 ? 18 : 16;
      const fill = is100 ? '#eef1f6' : '#f7c58e';
      const stroke = is100 ? '#7e8494' : '#b86b24';
      let b = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
      b += `<text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central" font-family="sans-serif" font-size="15" font-weight="bold" fill="#2e2f3e">${val}</text>`;
      return b;
    }

    if (rows1000 > 0) {
      for (let i = 0; i < c1000; i++) {
        const col = i % 3;
        const row = Math.floor(i / 3);
        body += bill1000(26 + col * 98, y + row * 46, 88, 40);
      }
      y += rows1000 * 46 + 6;
    }

    if (rows100 > 0) {
      for (let i = 0; i < c100; i++) {
        const col = i % 5;
        const row = Math.floor(i / 5);
        body += realCoin(46 + col * 52, y + 20 + row * 42, 100);
      }
      y += rows100 * 42 + 6;
    }

    if (rows10 > 0) {
      for (let i = 0; i < c10; i++) {
        const col = i % 5;
        const row = Math.floor(i / 5);
        body += realCoin(46 + col * 52, y + 18 + row * 38, 10);
      }
      y += rows10 * 38 + 6;
    }

    const H = Math.max(80, y + 10);
    const box = `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="10" fill="#fff" stroke="#8d91a0" stroke-width="2"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${box}${body}</svg>`;
  }

  return { drawRuleBoxAndFlowe201a, drawMoneyBoxe204fix };
})();


Object.assign(WS,NEW_TOOLS);}
{
/** drawMulStepBranche205a(input) : 왼쪽 단 원, 가운데 곱하는 수 4칸, 오른쪽 곱 4칸과 사이사이에 +□ 화살표가 달린 곱셈구구 규칙 그림을 그린다 (13쪽)
 *  input: { dan:2, mids:['4','5','6','7'], rights:['8','㉠','㉡','㉢'], diffs:['㉣','㉣','㉣'] } */
function drawMulStepBranche205a(input) {
  const dan = String(input.dan);
  const mids = input.mids || ['4', '5', '6', '7'];
  const rights = input.rights || ['8', '㉠', '㉡', '㉢'];
  const diffs = input.diffs || ['㉣', '㉣', '㉣'];
  const W = 280, H = 200;
  const ys = [30, 74, 118, 162];
  const isBlank = (s) => s === '' || s === '□' || /^[㉠-㉭]$/.test(String(s));
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  // 왼쪽 단 동그라미와 ×
  s += '<circle cx="30" cy="96" r="18" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>';
  s += '<text x="30" y="102" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">' + dan + '</text>';
  s += '<text x="61" y="102" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">×</text>';

  // 가운데 세로로 붙은 4칸 둥근 상자
  s += '<rect x="76" y="10" width="38" height="172" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>';
  for (let i = 1; i < 4; i++) {
    const ly = 10 + i * 43;
    s += '<line x1="76" y1="' + ly + '" x2="114" y2="' + ly + '" stroke="#176E5C" stroke-width="1.5"/>';
  }
  for (let i = 0; i < 4; i++) {
    const m = String(mids[i]);
    const cy = ys[i];
    if (isBlank(m)) {
      s += '<rect x="81" y="' + (cy - 15) + '" width="28" height="30" rx="5" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
      if (m !== '' && m !== '□') {
        s += '<text x="95" y="' + (cy + 6) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + m + '</text>';
      }
    } else {
      s += '<text x="95" y="' + (cy + 6) + '" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">' + m + '</text>';
    }
  }

  // 가운데 -> 오른쪽 화살표와 오른쪽 4칸 상자
  for (let i = 0; i < 4; i++) {
    const cy = ys[i];
    s += '<line x1="120" y1="' + cy + '" x2="146" y2="' + cy + '" stroke="#176E5C" stroke-width="2"/>';
    s += '<polygon points="151,' + cy + ' 143,' + (cy - 4) + ' 143,' + (cy + 4) + '" fill="#176E5C"/>';

    const r = String(rights[i]);
    const blank = isBlank(r);
    s += '<rect x="155" y="' + (cy - 18) + '" width="52" height="36" rx="9" fill="' + (blank ? '#FFFFFF' : '#D9F0E9') + '" stroke="#176E5C" stroke-width="2"/>';
    if (r !== '' && r !== '□') {
      s += '<text x="181" y="' + (cy + 6) + '" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">' + r + '</text>';
    }
  }

  // 오른쪽 휜 화살표와 +□
  for (let i = 0; i < 3; i++) {
    const y1 = ys[i] + 5;
    const y2 = ys[i + 1] - 5;
    const my = (ys[i] + ys[i + 1]) / 2;
    s += '<path d="M 209 ' + y1 + ' Q 223 ' + my + ' 211 ' + y2 + '" fill="none" stroke="#ED764B" stroke-width="2"/>';
    s += '<polygon points="208,' + (y2 + 2) + ' 216,' + (y2 - 1) + ' 211,' + (y2 - 6) + '" fill="#ED764B"/>';
    s += '<text x="228" y="' + (my + 5) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">+</text>';

    const d = String(diffs[i]);
    const dBlank = isBlank(d);
    s += '<rect x="238" y="' + (my - 14) + '" width="30" height="28" rx="4" fill="' + (dBlank ? '#FFFFFF' : '#D9F0E9') + '" stroke="#176E5C" stroke-width="1.8"/>';
    if (d !== '' && d !== '□') {
      s += '<text x="253" y="' + (my + 6) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + d + '</text>';
    }
  }

  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawMulStepBranche205a: drawMulStepBranche205a
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawMulCrossGride205b(input) : 가로·세로 곱셈 격자(2×2 수와 가로·세로 곱 빈칸)를 그린다.
 * 필드:
 *   cells: (number|string)[][] (3×3 배열: [[a,b,r1],[c,d,r2],[c1,c2,'']])
 * 예시: { cells: [[2, 5, 10], [4, 3, '㉠'], ['㉡', '㉢', '']] }
 */
function drawMulCrossGride205b(input) {
  const cells = input.cells || [[2, 5, 10], [4, 3, '㉠'], ['㉡', '㉢', '']];
  const W = 250, H = 225;
  const x0 = 64, y0 = 46, cw = 54, ch = 48;
  const out = [];
  out.push('<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">');

  // 위쪽 가로 화살표와 ×
  const ay = 22, ax1 = x0 + 6, ax2 = x0 + cw * 2 - 4;
  out.push('<line x1="' + ax1 + '" y1="' + ay + '" x2="' + (ax2 - 8) + '" y2="' + ay + '" stroke="#ED764B" stroke-width="3.5" stroke-linecap="round"/>');
  out.push('<polygon points="' + ax2 + ',' + ay + ' ' + (ax2 - 11) + ',' + (ay - 6) + ' ' + (ax2 - 11) + ',' + (ay + 6) + '" fill="#ED764B"/>');
  const tcx = x0 + cw;
  out.push('<circle cx="' + tcx + '" cy="' + ay + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>');
  out.push('<text x="' + tcx + '" y="' + (ay + 5) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">×</text>');

  // 왼쪽 세로 화살표와 ×
  const lx = 30, ly1 = y0 + 6, ly2 = y0 + ch * 2 - 4;
  out.push('<line x1="' + lx + '" y1="' + ly1 + '" x2="' + lx + '" y2="' + (ly2 - 8) + '" stroke="#ED764B" stroke-width="3.5" stroke-linecap="round"/>');
  out.push('<polygon points="' + lx + ',' + ly2 + ' ' + (lx - 6) + ',' + (ly2 - 11) + ' ' + (lx + 6) + ',' + (ly2 - 11) + '" fill="#ED764B"/>');
  const lcy = y0 + ch;
  out.push('<circle cx="' + lx + '" cy="' + lcy + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>');
  out.push('<text x="' + lx + '" y="' + (lcy + 5) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">×</text>');

  // 격자 칸 (2×2 기본 칸 + 오른쪽 2칸 + 아래쪽 2칸)
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (r === 2 && c === 2) continue;
      const x = x0 + c * cw, y = y0 + r * ch;
      const isInner = r < 2 && c < 2;
      const fill = isInner ? '#D9F0E9' : '#FFFFFF';
      out.push('<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.8"/>');
      const v = cells[r] && cells[r][c] !== undefined ? String(cells[r][c]) : '';
      if (v === '□') {
        out.push('<rect x="' + (x + 13) + '" y="' + (y + 10) + '" width="' + (cw - 26) + '" height="' + (ch - 20) + '" rx="4" fill="#FFFFFF" stroke="#E2553A" stroke-width="2"/>');
      } else if (v) {
        const isSym = /^[㉠㉡㉢㉣㉤]$/.test(v);
        const col = isSym ? '#E2553A' : '#1B3A5B';
        out.push('<text x="' + (x + cw / 2) + '" y="' + (y + ch / 2 + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="' + col + '">' + v + '</text>');
      }
    }
  }

  out.push('</svg>');
  return out.join('');
}

const NEW_TOOLS = {
  drawMulCrossGride205b: drawMulCrossGride205b
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawStepMulDiagramE205C(input) : 단의 곱셈구구가 몇씩 커지는지 나타내는 계단식 화살표 곱셈 그림(5쪽)을 그린다.
 * 필드:
 *   - dan: number (왼쪽 원 안의 단 수, 예: 6~9)
 *   - mults: (number|string)[] (가운데 세로로 놓인 곱하는 수 4개, 예: [2, 3, 4, 5] 또는 [5, 6, 7, '㉠'])
 *   - prods: (number|string)[] (오른쪽 곱 결과 칸 4개, 예: [12, '㉠', '㉡', '㉢'])
 *   - steps: (number|string)[] (오른쪽 '+ □' 칸 3개, 예: ['㉣', '㉣', '㉣'] 또는 [6, 6, 6])
 * 예시: { "dan": 6, "mults": [2, 3, 4, 5], "prods": [12, "㉠", "㉡", "㉢"], "steps": ["㉣", "㉣", "㉣"] }
 */
function drawStepMulDiagramE205C(input) {
  const dan = input.dan;
  const mults = input.mults || [];
  const prods = input.prods || [];
  const steps = input.steps || [];
  const W = 310, H = 224;
  const ys = [34, 84, 134, 184];
  const cy = 109;
  const isBlank = (v) => v === '' || v === '□' || /^[㉠-㉭]$/.test(String(v));
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // 왼쪽 단 원과 × 기호
  s += '<circle cx="30" cy="' + cy + '" r="18" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>';
  s += '<text x="30" y="' + (cy + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">' + dan + '</text>';
  s += '<text x="61" y="' + (cy + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">×</text>';

  // 곱하는 수 감싸는 배경 틀
  s += '<rect x="76" y="10" width="44" height="198" rx="14" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';
  // 곱 결과 감싸는 배경 틀
  s += '<rect x="158" y="10" width="64" height="198" rx="14" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';

  for (let i = 0; i < 4; i++) {
    const y = ys[i];
    const m = mults[i];
    const p = prods[i];
    const mBlank = isBlank(m);
    const pBlank = isBlank(p);

    // 곱하는 수 칸
    s += '<rect x="81" y="' + (y - 18) + '" width="34" height="36" rx="10" fill="' + (mBlank ? '#FFFFFF' : '#D9F0E9') + '" stroke="#176E5C" stroke-width="1.8"/>';
    if (m !== '' && m !== '□') {
      s += '<text x="98" y="' + (y + 6) + '" text-anchor="middle" font-size="17" font-weight="bold" fill="' + (mBlank ? '#E2553A' : '#1B3A5B') + '">' + m + '</text>';
    }

    // 가운데 화살표
    s += '<line x1="126" y1="' + y + '" x2="147" y2="' + y + '" stroke="#ED764B" stroke-width="2.2"/>';
    s += '<polygon points="153,' + y + ' 145,' + (y - 4.5) + ' 145,' + (y + 4.5) + '" fill="#ED764B"/>';

    // 곱 결과 칸
    s += '<rect x="163" y="' + (y - 18) + '" width="54" height="36" rx="10" fill="' + (pBlank ? '#FFFFFF' : '#D9F0E9') + '" stroke="#176E5C" stroke-width="1.8"/>';
    if (p !== '' && p !== '□') {
      s += '<text x="190" y="' + (y + 6) + '" text-anchor="middle" font-size="17" font-weight="bold" fill="' + (pBlank ? '#E2553A' : '#1B3A5B') + '">' + p + '</text>';
    }
  }

  // 오른쪽 곡선 화살표와 + □ 칸
  for (let i = 0; i < 3; i++) {
    const y1 = ys[i] + 6;
    const y2 = ys[i + 1] - 6;
    const ym = (ys[i] + ys[i + 1]) / 2;
    const st = steps[i];
    const stBlank = isBlank(st);

    s += '<path d="M 218 ' + y1 + ' Q 238 ' + ym + ' 220 ' + y2 + '" fill="none" stroke="#ED764B" stroke-width="2"/>';
    s += '<polygon points="218,' + (y2 + 2) + ' 226,' + (y2 - 1) + ' 221,' + (y2 - 6) + '" fill="#ED764B"/>';

    s += '<text x="247" y="' + (ym + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">+</text>';
    s += '<rect x="260" y="' + (ym - 16) + '" width="36" height="32" rx="6" fill="' + (stBlank ? '#FFFFFF' : '#D9F0E9') + '" stroke="#176E5C" stroke-width="1.8"/>';
    if (st !== '' && st !== '□') {
      s += '<text x="278" y="' + (ym + 6) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="' + (stBlank ? '#E2553A' : '#1B3A5B') + '">' + st + '</text>';
    }
  }

  s += '</svg>';
  return s;
}

/**
 * drawCrossGridMulE205C(input) : 가로·세로 방향으로 곱하는 3×3 격자 곱셈 퍼즐(12쪽)을 그린다.
 * 필드:
 *   - grid: [ [a, b, r1], [c, d, r2], [c1, c2, null] ] (3×3 배열, 오른쪽 아래 칸은 비움)
 * 예시: { "grid": [[6, 9, 54], [7, 2, "㉠"], ["㉡", "㉢", null]] }
 */
function drawCrossGridMulE205C(input) {
  const g = input.grid || [[6, 9, 54], [7, 2, '㉠'], ['㉡', '㉢', null]];
  const W = 250, H = 205;
  const x0 = 56, y0 = 46, cw = 56, ch = 46;
  const isBlank = (v) => v === '' || v === '□' || /^[㉠-㉭]$/.test(String(v));
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // 위쪽 가로 화살표와 × 원
  const ax1 = x0 + 6, ax2 = x0 + cw * 2 - 6, ay = 22, amx = (ax1 + ax2) / 2;
  s += '<line x1="' + ax1 + '" y1="' + ay + '" x2="' + (ax2 - 6) + '" y2="' + ay + '" stroke="#AEDDCF" stroke-width="4"/>';
  s += '<polygon points="' + (ax2 + 2) + ',' + ay + ' ' + (ax2 - 10) + ',' + (ay - 7) + ' ' + (ax2 - 10) + ',' + (ay + 7) + '" fill="#AEDDCF"/>';
  s += '<circle cx="' + amx + '" cy="' + ay + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  s += '<text x="' + amx + '" y="' + (ay + 5) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">×</text>';

  // 왼쪽 세로 화살표와 × 원
  const vy1 = y0 + 6, vy2 = y0 + ch * 2 - 6, vx = 26, vmy = (vy1 + vy2) / 2;
  s += '<line x1="' + vx + '" y1="' + vy1 + '" x2="' + vx + '" y2="' + (vy2 - 6) + '" stroke="#AEDDCF" stroke-width="4"/>';
  s += '<polygon points="' + vx + ',' + (vy2 + 2) + ' ' + (vx - 7) + ',' + (vy2 - 10) + ' ' + (vx + 7) + ',' + (vy2 - 10) + '" fill="#AEDDCF"/>';
  s += '<circle cx="' + vx + '" cy="' + vmy + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  s += '<text x="' + vx + '" y="' + (vmy + 5) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">×</text>';

  // 격자 칸 그리기
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (r === 2 && c === 2) continue;
      const x = x0 + c * cw;
      const y = y0 + r * ch;
      const val = g[r][c];
      const inner = r < 2 && c < 2;
      const bl = isBlank(val);
      const fill = bl ? '#FFFFFF' : (inner ? '#D9F0E9' : '#F4FBF8');
      s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.8"/>';
      if (val !== '' && val !== '□' && val !== null && val !== undefined) {
        s += '<text x="' + (x + cw / 2) + '" y="' + (y + ch / 2 + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="' + (bl ? '#E2553A' : '#1B3A5B') + '">' + val + '</text>';
      }
    }
  }

  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawStepMulDiagramE205C: drawStepMulDiagramE205C,
  drawCrossGridMulE205C: drawCrossGridMulE205C
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawPairFlowe205d(input) : 위칸 두 수의 곱을 아래칸에 쓰는 표(twoBox) 또는 왼쪽 두 수에 각각 같은 수를 곱해 오른쪽 두 칸에 쓰는 화살표 연산(doubleFlow)을 그린다.
 * - mode: 'twoBox' | 'doubleFlow'
 * - twoBox: { a: number|string, b: number|string, out: number|string }
 *   예시: { mode: 'twoBox', a: 1, b: 8, out: '□' }
 * - doubleFlow: { op: string, pairs: [{ left: number|string, right: number|string }, { left: number|string, right: number|string }] }
 *   예시: { mode: 'doubleFlow', op: '× 2', pairs: [{ left: 5, right: '㉠' }, { left: 7, right: '㉡' }] }
 */
function drawPairFlowe205d(input) {
  const esc = (v) => String(v === undefined || v === null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const cellText = (x, y, val, size = 18) => {
    const s = String(val === undefined || val === null ? '' : val);
    if (s === '□') {
      return '<rect x="' + (x - 13) + '" y="' + (y - 13) + '" width="26" height="26" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
    }
    const isMark = /^[㉠㉡㉢㉣]$/.test(s);
    const col = isMark ? '#E2553A' : '#1B3A5B';
    return '<text x="' + x + '" y="' + y + '" font-family="sans-serif" font-size="' + size + '" font-weight="bold" fill="' + col + '" text-anchor="middle" dominant-baseline="central">' + esc(s) + '</text>';
  };
  if (input && input.mode === 'twoBox') {
    const W = 220, H = 96;
    const x0 = 20, y0 = 12, w = 180, h = 36;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">'
      + '<rect x="' + x0 + '" y="' + y0 + '" width="' + (w / 2) + '" height="' + h + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>'
      + '<rect x="' + (x0 + w / 2) + '" y="' + y0 + '" width="' + (w / 2) + '" height="' + h + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>'
      + '<rect x="' + x0 + '" y="' + (y0 + h) + '" width="' + w + '" height="' + h + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>'
      + cellText(x0 + w / 4, y0 + h / 2, input.a, 18)
      + cellText(x0 + (w * 3) / 4, y0 + h / 2, input.b, 18)
      + cellText(x0 + w / 2, y0 + h + h / 2, input.out, 18)
      + '</svg>';
  }
  const W = 240, H = 136;
  const pairs = (input && input.pairs) || [{ left: 5, right: '㉠' }, { left: 7, right: '㉡' }];
  const p0 = pairs[0] || { left: '', right: '' };
  const p1 = pairs[1] || { left: '', right: '' };
  const lx = 22, rx = 154, bw = 64, bh = 36, yTop = 50, yBot = 86;
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">'
    + '<path d="M ' + (lx + bw / 2) + ' ' + yTop + ' Q 120 2 ' + (rx + bw / 2 - 4) + ' ' + (yTop - 4) + '" fill="none" stroke="#ED764B" stroke-width="2.4" stroke-linecap="round"/>'
    + '<polygon points="' + (rx + bw / 2) + ',' + yTop + ' ' + (rx + bw / 2 - 11) + ',' + (yTop - 5) + ' ' + (rx + bw / 2 - 4) + ',' + (yTop - 12) + '" fill="#ED764B"/>'
    + '<rect x="88" y="10" width="64" height="28" rx="14" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>'
    + cellText(120, 24, (input && input.op) || '× 2', 16)
    + '<rect x="' + lx + '" y="' + yTop + '" width="' + bw + '" height="' + bh + '" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>'
    + '<rect x="' + lx + '" y="' + yBot + '" width="' + bw + '" height="' + bh + '" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>'
    + '<rect x="' + rx + '" y="' + yTop + '" width="' + bw + '" height="' + bh + '" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>'
    + '<rect x="' + rx + '" y="' + yBot + '" width="' + bw + '" height="' + bh + '" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>'
    + cellText(lx + bw / 2, yTop + bh / 2, p0.left, 18)
    + cellText(lx + bw / 2, yBot + bh / 2, p1.left, 18)
    + cellText(rx + bw / 2, yTop + bh / 2, p0.right, 18)
    + cellText(rx + bw / 2, yBot + bh / 2, p1.right, 18)
    + '</svg>';
}

const NEW_TOOLS = {
  drawPairFlowe205d: function (input) { return drawPairFlowe205d(input); }
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawCrossMulGridE205e(input)
 * 가로·세로 화살표가 있는 2×2 곱셈 격자표를 그린다.
 * 필드:
 *   - cells: [[a, b], [c, d]] (색칠된 2×2 숫자 칸)
 *   - right: [r0, r1] (오른쪽 결과 칸 2개, 예: ['㉠', '㉡'])
 *   - bottom: [b0, b1] (아래쪽 결과 칸 2개, 예: ['㉢', '㉣'])
 * 예시: { "cells": [[2, 8], [6, 9]], "right": ["㉠", "㉡"], "bottom": ["㉢", "㉣"] }
 */
function drawCrossMulGridE205e(input) {
  const cells = input.cells || [[2, 8], [6, 9]];
  const right = input.right || ['㉠', '㉡'];
  const bottom = input.bottom || ['㉢', '㉣'];
  const W = 250, H = 220;
  const x0 = 64, y0 = 50, cw = 54, ch = 48;
  const out = [];
  out.push('<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">');

  // 위쪽 가로 화살표와 × 원
  const ax1 = x0 + 6, ax2 = x0 + cw * 2 - 4, ay = 24, acx = (ax1 + ax2) / 2;
  out.push('<line x1="' + ax1 + '" y1="' + ay + '" x2="' + (ax2 - 10) + '" y2="' + ay + '" stroke="#ED764B" stroke-width="5" stroke-linecap="round"/>');
  out.push('<polygon points="' + ax2 + ',' + ay + ' ' + (ax2 - 14) + ',' + (ay - 8) + ' ' + (ax2 - 14) + ',' + (ay + 8) + '" fill="#ED764B"/>');
  out.push('<circle cx="' + acx + '" cy="' + ay + '" r="13" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>');
  out.push('<text x="' + acx + '" y="' + (ay + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">×</text>');

  // 왼쪽 세로 화살표와 × 원
  const vx = 32, vy1 = y0 + 6, vy2 = y0 + ch * 2 - 4, vcy = (vy1 + vy2) / 2;
  out.push('<line x1="' + vx + '" y1="' + vy1 + '" x2="' + vx + '" y2="' + (vy2 - 10) + '" stroke="#ED764B" stroke-width="5" stroke-linecap="round"/>');
  out.push('<polygon points="' + vx + ',' + vy2 + ' ' + (vx - 8) + ',' + (vy2 - 14) + ' ' + (vx + 8) + ',' + (vy2 - 14) + '" fill="#ED764B"/>');
  out.push('<circle cx="' + vx + '" cy="' + vcy + '" r="13" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>');
  out.push('<text x="' + vx + '" y="' + (vcy + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">×</text>');

  // 2×2 숫자 칸
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const rx = x0 + c * cw, ry = y0 + r * ch;
      out.push('<rect x="' + rx + '" y="' + ry + '" width="' + cw + '" height="' + ch + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>');
      out.push('<text x="' + (rx + cw / 2) + '" y="' + (ry + ch / 2 + 7) + '" text-anchor="middle" font-size="20" font-weight="bold" fill="#1B3A5B">' + cells[r][c] + '</text>');
    }
  }

  // 오른쪽 빈칸 2개
  for (let r = 0; r < 2; r++) {
    const rx = x0 + 2 * cw, ry = y0 + r * ch;
    const val = String(right[r] !== undefined ? right[r] : '');
    out.push('<rect x="' + rx + '" y="' + ry + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>');
    if (val && val !== '□') {
      out.push('<text x="' + (rx + cw / 2) + '" y="' + (ry + ch / 2 + 7) + '" text-anchor="middle" font-size="19" font-weight="bold" fill="#E2553A">' + val + '</text>');
    }
  }

  // 아래쪽 빈칸 2개
  for (let c = 0; c < 2; c++) {
    const rx = x0 + c * cw, ry = y0 + 2 * ch;
    const val = String(bottom[c] !== undefined ? bottom[c] : '');
    out.push('<rect x="' + rx + '" y="' + ry + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>');
    if (val && val !== '□') {
      out.push('<text x="' + (rx + cw / 2) + '" y="' + (ry + ch / 2 + 7) + '" text-anchor="middle" font-size="19" font-weight="bold" fill="#E2553A">' + val + '</text>');
    }
  }

  out.push('</svg>');
  return out.join('');
}

const NEW_TOOLS = {
  drawCrossMulGridE205e: drawCrossMulGridE205e
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawVertAdd4e301a(input) : 세 자리 수 덧셈에서 합이 네 자리 수(또는 세 자리 수)가 되는 세로셈(자리 점선, 받아올림 상자, 빈칸 ㉠~㉤)을 그린다.
 * 필드:
 *   - a: (number|string)[] (길이 3, [백, 십, 일])
 *   - b: (number|string)[] (길이 3, [백, 십, 일])
 *   - res: (number|string)[] (길이 3 또는 4, [천, 백, 십, 일] 또는 [백, 십, 일])
 *   - carries?: (number|string|null)[] (길이 2, [백의 자리 위 받아올림, 십의 자리 위 받아올림])
 *   - dashed?: boolean (자리 구분 점선 표시 여부)
 * 예시: { a: [4, 9, 6], b: [9, 6, 8], res: ["㉢", "㉣", "㉤", "★"], carries: ["㉠", "㉡"], dashed: true }
 */
function drawVertAdd4e301a(input) {
  const a = input.a || [0, 0, 0];
  const b = input.b || [0, 0, 0];
  const res = input.res || [];
  const carries = input.carries || null;
  const dashed = !!input.dashed;

  const is4 = res.length === 4;
  const colW = 42;
  const x0 = 56;
  const hasCarry = carries && carries.some((c) => c !== null && c !== undefined && c !== '');
  const yTop = 16;
  const yCarry = yTop + 18;
  const yA = hasCarry ? yCarry + 40 : yTop + 26;
  const yB = yA + 40;
  const yLine = yB + 16;
  const yRes = yLine + 32;
  const W = 250;
  const H = yRes + 26;

  const cx = (col) => x0 + col * colW + colW / 2;
  const isSym = (v) => typeof v === 'string' && /^[㉠-㉯□★]$/.test(v);

  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  if (dashed) {
    const dashTop = hasCarry ? yCarry - 16 : yA - 22;
    const dashBot = yRes + 16;
    for (let c = 1; c <= 4; c++) {
      const lx = x0 + c * colW;
      out += `<line x1="${lx}" y1="${dashTop}" x2="${lx}" y2="${dashBot}" stroke="#AEDDCF" stroke-width="1.3" stroke-dasharray="3,3"/>`;
    }
  }

  function drawCell(col, y, val, small) {
    if (val === null || val === undefined || val === '') return;
    const x = cx(col);
    const s = String(val);
    if (isSym(s)) {
      const bw = small ? 26 : 32;
      const bh = small ? 26 : 32;
      const fs = small ? 15 : 17;
      out += `<rect x="${x - bw / 2}" y="${y - bh / 2 - 1}" width="${bw}" height="${bh}" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
      if (s !== '□') {
        out += `<text x="${x}" y="${y + 5}" text-anchor="middle" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="#1B3A5B">${s}</text>`;
      }
    } else {
      const fs = small ? 16 : 21;
      out += `<text x="${x}" y="${y + 7}" text-anchor="middle" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="#1B3A5B">${s}</text>`;
    }
  }

  if (hasCarry) {
    if (carries[0] !== null && carries[0] !== undefined) drawCell(1, yCarry, carries[0], true);
    if (carries[1] !== null && carries[1] !== undefined) drawCell(2, yCarry, carries[1], true);
  }

  for (let i = 0; i < 3; i++) {
    drawCell(i + 1, yA, a[i], false);
    drawCell(i + 1, yB, b[i], false);
  }

  out += `<text x="${cx(0) - 4}" y="${yB + 7}" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#1B3A5B">+</text>`;
  out += `<line x1="${x0 - 10}" y1="${yLine}" x2="${x0 + 4 * colW + 6}" y2="${yLine}" stroke="#1B3A5B" stroke-width="2"/>`;

  if (is4) {
    for (let i = 0; i < 4; i++) drawCell(i, yRes, res[i], false);
  } else {
    for (let i = 0; i < 3; i++) drawCell(i + 1, yRes, res[i], false);
  }

  out += `</svg>`;
  return out;
}

/**
 * drawMachineAdde301a(input) : 위에서 수가 들어가고 가운데 연산 상자(+수)를 거쳐 아래 빈칸으로 나오는 연산 기계를 그린다.
 * 필드:
 *   - inVal: number|string (들어가는 수)
 *   - opText: string (가운데 상자 안의 연산, 예: '+ 858')
 *   - outVal: number|string (나오는 칸 표시, 예: '□' 또는 '㉠')
 * 예시: { inVal: 377, opText: "+ 858", outVal: "□" }
 */
function drawMachineAdde301a(input) {
  const inVal = input.inVal !== undefined ? String(input.inVal) : '';
  const opText = input.opText || '';
  const outVal = input.outVal !== undefined ? String(input.outVal) : '□';
  const W = 230;
  const H = 172;

  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  out += `<text x="68" y="26" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B">${inVal}</text>`;

  out += `<path d="M 48 34 L 53 54 L 36 54 Q 24 54 24 66 L 24 98 Q 24 110 36 110 L 138 110 L 133 128 M 169 128 L 164 110 L 194 110 Q 206 110 206 98 L 206 66 Q 206 54 194 54 L 83 54 L 88 34" fill="#D9F0E9" stroke="#176E5C" stroke-width="2" stroke-linejoin="round"/>`;

  out += `<line x1="68" y1="33" x2="68" y2="48" stroke="#ED764B" stroke-width="3.2" stroke-linecap="round"/>`;
  out += `<polygon points="61,45 75,45 68,53" fill="#ED764B"/>`;

  out += `<text x="115" y="89" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">${opText}</text>`;

  out += `<line x1="151" y1="112" x2="151" y2="126" stroke="#ED764B" stroke-width="3.2" stroke-linecap="round"/>`;
  out += `<polygon points="144,123 158,123 151,131" fill="#ED764B"/>`;

  out += `<rect x="113" y="134" width="76" height="30" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
  if (outVal && outVal !== '□') {
    out += `<text x="151" y="155" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">${outVal}</text>`;
  }

  out += `</svg>`;
  return out;
}

const NEW_TOOLS = {
  drawVertAdd4e301a: function (input) { return drawVertAdd4e301a(input); },
  drawMachineAdde301a: function (input) { return drawMachineAdde301a(input); }
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawVertSub4e301b(input)
 * 세 자리 또는 네 자리 수의 세로셈(자리 구분선, 받아내림 빈칸, 빗금 표시, 일반 빈칸)을 그린다.
 * input: {
 *   cols?: 3|4 (기본 a.length),
 *   dashed?: boolean,
 *   borrows?: (string|number|null)[],
 *   slashes?: boolean[],
 *   a: (string|number)[],
 *   b: (string|number)[],
 *   res?: (string|number)[]
 * }
 * 예시: { cols: 4, dashed: true, borrows: [null, '㉠', '㉡', '㉢'], slashes: [true, true, true, false], a: [1, 1, 0, 2], b: ['', 4, 6, 9], res: ['', '㉣', '㉤', '㉥'] }
 */
function drawVertSub4e301b(input) {
  const cols = input.cols || (input.a ? input.a.length : 3);
  const dashed = !!input.dashed;
  const borrows = input.borrows || null;
  const slashes = input.slashes || [];
  const a = input.a || [];
  const b = input.b || [];
  const res = input.res || null;

  const cw = 38;
  const opW = 30;
  const padX = 24;
  const W = padX * 2 + opW + cols * cw;

  const hasBorrows = Array.isArray(borrows) && borrows.some(x => x !== null && x !== undefined && x !== '');
  const hasRes = Array.isArray(res) && res.length > 0;

  let curY = 14;
  const borrowY = hasBorrows ? curY : -1;
  if (hasBorrows) curY += 38;
  const aY = curY;
  curY += 38;
  const bY = curY;
  curY += 38;
  const lineY = curY;
  const resY = hasRes ? lineY + 8 : -1;
  const H = hasRes ? resY + 42 : lineY + 14;

  const isBlankSym = (v) => typeof v === 'string' && /^[□㉠㉡㉢㉣㉤㉥㉦]$/.test(v);
  const colX = (i) => padX + opW + i * cw + cw / 2;

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  if (dashed) {
    const topD = hasBorrows ? borrowY + 2 : aY;
    const botD = hasRes ? resY + 34 : lineY;
    for (let i = 0; i <= cols; i++) {
      const x = padX + opW + i * cw;
      svg += `<line x1="${x}" y1="${topD}" x2="${x}" y2="${botD}" stroke="#AEDDCF" stroke-width="1.5" stroke-dasharray="3,3"/>`;
    }
  }

  const drawCell = (val, cx, cy, small) => {
    if (val === null || val === undefined || val === '') return;
    const s = String(val);
    if (isBlankSym(s)) {
      const bw = small ? 30 : 32;
      const bh = small ? 28 : 30;
      const bx = cx - bw / 2;
      const by = cy + (32 - bh) / 2;
      svg += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
      if (s !== '□') {
        svg += `<text x="${cx}" y="${cy + 22}" font-family="sans-serif" font-size="${small ? 16 : 18}" font-weight="bold" fill="#176E5C" text-anchor="middle">${s}</text>`;
      }
    } else {
      svg += `<text x="${cx}" y="${cy + 23}" font-family="sans-serif" font-size="${small ? 17 : 21}" font-weight="bold" fill="${small ? '#E2553A' : '#1B3A5B'}" text-anchor="middle">${s}</text>`;
    }
  };

  if (hasBorrows) {
    for (let i = 0; i < cols; i++) {
      drawCell(borrows[i], colX(i), borrowY, true);
    }
  }

  for (let i = 0; i < cols; i++) {
    const cx = colX(i);
    drawCell(a[i], cx, aY, false);
    if (slashes[i]) {
      svg += `<line x1="${cx - 10}" y1="${aY + 27}" x2="${cx + 10}" y2="${aY + 5}" stroke="#E2553A" stroke-width="2.2"/>`;
    }
  }

  svg += `<text x="${padX + opW / 2}" y="${bY + 23}" font-family="sans-serif" font-size="22" font-weight="bold" fill="#1B3A5B" text-anchor="middle">−</text>`;
  for (let i = 0; i < cols; i++) {
    drawCell(b[i], colX(i), bY, false);
  }

  svg += `<line x1="${padX}" y1="${lineY}" x2="${W - padX}" y2="${lineY}" stroke="#1B3A5B" stroke-width="2.2"/>`;

  if (hasRes) {
    for (let i = 0; i < cols; i++) {
      drawCell(res[i], colX(i), resY, false);
    }
  }

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawVertSub4e301b: drawVertSub4e301b
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawAddMachinee301c(input) : 위에서 수가 들어가고 상자 안의 수를 더해 아래 빈칸으로 나오는 덧셈 상자를 그린다.
 * input: { top: number, add: number, bottom: string|number }
 * 예시: { "top": 377, "add": 858, "bottom": "□" }
 */
function drawAddMachinee301c(input) {
  const top = String(input.top);
  const add = '+ ' + String(input.add);
  const bot = String(input.bottom == null ? '□' : input.bottom);
  const isBlank = bot === '□' || bot === '';
  let s = '<svg viewBox="0 0 240 165" width="240" height="165" xmlns="http://www.w3.org/2000/svg">';
  s += '<text x="72" y="24" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">' + top + '</text>';
  s += '<path d="M 40 50 L 58 50 L 54 34 L 58 34 L 62 50 L 82 50 L 86 34 L 90 34 L 86 50 L 200 50 Q 212 50 212 62 L 212 94 Q 212 106 200 106 L 166 106 L 170 122 L 166 122 L 162 106 L 142 106 L 138 122 L 134 122 L 138 106 L 40 106 Q 28 106 28 94 L 28 62 Q 28 50 40 50 Z" fill="#D9F0E9" stroke="#176E5C" stroke-width="2" stroke-linejoin="round"/>';
  s += '<path d="M 60 50 L 84 50" stroke="#D9F0E9" stroke-width="3"/>';
  s += '<path d="M 140 106 L 164 106" stroke="#D9F0E9" stroke-width="3"/>';
  s += '<path d="M 72 30 L 72 44 M 65 37 L 72 45 L 79 37" fill="none" stroke="#ED764B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
  s += '<text x="120" y="85" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + add + '</text>';
  s += '<path d="M 152 108 L 152 122 M 145 115 L 152 123 L 159 115" fill="none" stroke="#ED764B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
  s += '<rect x="112" y="128" width="80" height="30" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
  if (!isBlank) {
    s += '<text x="152" y="149" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">' + bot + '</text>';
  }
  s += '</svg>';
  return s;
}

/**
 * drawAddGrid2x2e301c(input) : 가로·세로 화살표(+)가 있는 2×2 덧셈 격자표를 그린다.
 * input: { a11: number, a12: number, a21: number, a22: number, r1: string|number, r2: string|number, c1: string|number, c2: string|number }
 * 예시: { "a11": 417, "a12": 252, "a21": 157, "a22": 836, "r1": "㉠", "r2": "㉡", "c1": "㉢", "c2": "㉣" }
 */
function drawAddGrid2x2e301c(input) {
  const x0 = 58, y0 = 42, cw = 84, ch = 44;
  let s = '<svg viewBox="0 0 324 186" width="324" height="186" xmlns="http://www.w3.org/2000/svg">';
  s += '<line x1="' + x0 + '" y1="18" x2="' + (x0 + cw * 2 - 10) + '" y2="18" stroke="#ED764B" stroke-width="4" stroke-linecap="round"/>';
  s += '<polygon points="' + (x0 + cw * 2) + ',18 ' + (x0 + cw * 2 - 14) + ',11 ' + (x0 + cw * 2 - 14) + ',25" fill="#ED764B"/>';
  s += '<circle cx="' + (x0 + cw) + '" cy="18" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  s += '<text x="' + (x0 + cw) + '" y="24" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">+</text>';

  s += '<line x1="26" y1="' + y0 + '" x2="26" y2="' + (y0 + ch * 2 - 10) + '" stroke="#ED764B" stroke-width="4" stroke-linecap="round"/>';
  s += '<polygon points="26,' + (y0 + ch * 2) + ' 19,' + (y0 + ch * 2 - 14) + ' 33,' + (y0 + ch * 2 - 14) + '" fill="#ED764B"/>';
  s += '<circle cx="26" cy="' + (y0 + ch) + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  s += '<text x="26" y="' + (y0 + ch + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">+</text>';

  const cells = [
    [0, 0, input.a11, true],
    [0, 1, input.a12, true],
    [0, 2, input.r1, false],
    [1, 0, input.a21, true],
    [1, 1, input.a22, true],
    [1, 2, input.r2, false],
    [2, 0, input.c1, false],
    [2, 1, input.c2, false]
  ];
  for (let i = 0; i < cells.length; i++) {
    const r = cells[i][0], c = cells[i][1], val = String(cells[i][2]), shaded = cells[i][3];
    const rx = x0 + c * cw, ry = y0 + r * ch;
    const isBlank = val === '□' || val === '';
    s += '<rect x="' + rx + '" y="' + ry + '" width="' + cw + '" height="' + ch + '" fill="' + (shaded ? '#D9F0E9' : '#FFFFFF') + '" stroke="#176E5C" stroke-width="1.8"/>';
    if (!isBlank) {
      const isSym = /^[㉠㉡㉢㉣]$/.test(val);
      s += '<text x="' + (rx + cw / 2) + '" y="' + (ry + ch / 2 + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="' + (isSym ? '#E2553A' : '#1B3A5B') + '">' + val + '</text>';
    }
  }
  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawAddMachinee301c: drawAddMachinee301c,
  drawAddGrid2x2e301c: drawAddGrid2x2e301c
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawChuteOpE302a(input) : 위쪽 수에서 깔때기 모양 연산 상자(÷ 등)를 거쳐 아래쪽 빈칸으로 내려가는 세로 연산 도식을 그린다.
 * 필드: { top: number|string, op: string, bot?: number|string }
 * 예시: { "top": 14, "op": "÷ 2", "bot": "□" }
 */
function drawChuteOpE302a(input) {
  const top = input && input.top !== undefined ? String(input.top) : '';
  const op = input && input.op !== undefined ? String(input.op) : '';
  const bot = input && input.bot !== undefined ? String(input.bot) : '□';
  const W = 220, H = 176;
  const isBlank = bot === '□' || bot === '';
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<text x="74" y="25" text-anchor="middle" font-size="19" font-weight="bold" fill="#1B3A5B">' + top + '</text>';
  s += '<path d="M 60 32 L 64 46 L 44 46 Q 32 46 32 58 L 32 88 Q 32 100 44 100 L 132 100 L 128 114 L 164 114 L 160 100 L 176 100 Q 188 100 188 88 L 188 58 Q 188 46 176 46 L 84 46 L 88 32 Z" fill="#D9F0E9" stroke="none"/>';
  s += '<path d="M 60 32 L 64 46 L 44 46 Q 32 46 32 58 L 32 88 Q 32 100 44 100 L 132 100 L 128 114" fill="none" stroke="#176E5C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
  s += '<path d="M 164 114 L 160 100 L 176 100 Q 188 100 188 88 L 188 58 Q 188 46 176 46 L 84 46 L 88 32" fill="none" stroke="#176E5C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
  s += '<line x1="74" y1="30" x2="74" y2="42" stroke="#ED764B" stroke-width="3" stroke-linecap="round"/>';
  s += '<path d="M 68 37 L 74 44 L 80 37" fill="none" stroke="#ED764B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
  s += '<text x="110" y="79" text-anchor="middle" font-size="20" font-weight="bold" fill="#1B3A5B">' + op + '</text>';
  s += '<line x1="146" y1="103" x2="146" y2="115" stroke="#ED764B" stroke-width="3" stroke-linecap="round"/>';
  s += '<path d="M 140 110 L 146 117 L 152 110" fill="none" stroke="#ED764B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
  s += '<rect x="116" y="124" width="60" height="36" rx="5" fill="#FFFFFF" stroke="#176E5C" stroke-width="2.2"/>';
  if (!isBlank) {
    s += '<text x="146" y="148" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">' + bot + '</text>';
  }
  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawChuteOpE302a: drawChuteOpE302a
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawFracDecShapeBoxe304a(input)
 * 10등분한 도형(원, 정오각형, 별 모양)에 색칠하고 오른쪽에 화살표와 분수·소수 빈칸 상자를 그린다.
 * input: {
 *   type: 'circle' | 'pentagon' | 'star',
 *   shaded: number, // 1~9 (색칠된 칸 수)
 *   color?: '빨강'|'주황'|'노랑'|'초록'|'파랑'|'보라'|'분홍',
 *   blank1?: string, // 분수 빈칸 기호 (기본 '㉠')
 *   blank2?: string  // 소수 빈칸 기호 (기본 '㉡')
 * }
 * 예시: { type: 'pentagon', shaded: 6, color: '보라', blank1: '㉠', blank2: '㉡' }
 */
function drawFracDecShapeBoxe304a(input) {
  const type = input.type || 'circle';
  const shaded = Math.max(1, Math.min(9, Number(input.shaded) || 3));
  const blank1 = input.blank1 || '㉠';
  const blank2 = input.blank2 || '㉡';
  const fillMap = {
    '빨강': '#F5B7B1', '주황': '#FAD7A0', '노랑': '#F9E79F',
    '초록': '#AEDDCF', '파랑': '#AED6F1', '보라': '#D7BDE2', '분홍': '#F5CBA7'
  };
  const shadeColor = fillMap[input.color] || '#AEDDCF';
  const strokeColor = '#176E5C';
  const textColor = '#1B3A5B';
  const arrowColor = '#ED764B';

  const W = 300, H = 140;
  const cx = 75, cy = 70, R = 52;
  let paths = [];

  if (type === 'circle') {
    for (let i = 0; i < 10; i++) {
      const a1 = (-90 + i * 36) * Math.PI / 180;
      const a2 = (-90 + (i + 1) * 36) * Math.PI / 180;
      const x1 = (cx + R * Math.cos(a1)).toFixed(2);
      const y1 = (cy + R * Math.sin(a1)).toFixed(2);
      const x2 = (cx + R * Math.cos(a2)).toFixed(2);
      const y2 = (cy + R * Math.sin(a2)).toFixed(2);
      const fill = i < shaded ? shadeColor : '#FFFFFF';
      paths.push('<path d="M ' + cx + ' ' + cy + ' L ' + x1 + ' ' + y1 + ' A ' + R + ' ' + R + ' 0 0 1 ' + x2 + ' ' + y2 + ' Z" fill="' + fill + '" stroke="none"/>');
    }
    paths.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="' + strokeColor + '" stroke-width="1.8"/>');
    for (let i = 0; i < 10; i++) {
      const a = (-90 + i * 36) * Math.PI / 180;
      const x = (cx + R * Math.cos(a)).toFixed(2);
      const y = (cy + R * Math.sin(a)).toFixed(2);
      paths.push('<line x1="' + cx + '" y1="' + cy + '" x2="' + x + '" y2="' + y + '" stroke="' + strokeColor + '" stroke-width="1.2" stroke-dasharray="3,2"/>');
    }
  } else {
    const rInner = type === 'star' ? R * 0.42 : R * Math.cos(36 * Math.PI / 180);
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = (-90 + i * 36) * Math.PI / 180;
      const rad = (i % 2 === 0) ? R : rInner;
      pts.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a)]);
    }
    for (let i = 0; i < 10; i++) {
      const p1 = pts[i];
      const p2 = pts[(i + 1) % 10];
      const fill = i < shaded ? shadeColor : '#FFFFFF';
      paths.push('<polygon points="' + cx + ',' + cy + ' ' + p1[0].toFixed(2) + ',' + p1[1].toFixed(2) + ' ' + p2[0].toFixed(2) + ',' + p2[1].toFixed(2) + '" fill="' + fill + '" stroke="none"/>');
    }
    for (let i = 0; i < 10; i++) {
      const p = pts[i];
      paths.push('<line x1="' + cx + '" y1="' + cy + '" x2="' + p[0].toFixed(2) + '" y2="' + p[1].toFixed(2) + '" stroke="' + strokeColor + '" stroke-width="1.2" stroke-dasharray="3,2"/>');
    }
    if (type === 'pentagon') {
      const outer = [0, 2, 4, 6, 8].map(i => pts[i][0].toFixed(2) + ',' + pts[i][1].toFixed(2)).join(' ');
      paths.push('<polygon points="' + outer + '" fill="none" stroke="' + strokeColor + '" stroke-width="1.8"/>');
    } else {
      const starPts = pts.map(p => p[0].toFixed(2) + ',' + p[1].toFixed(2)).join(' ');
      paths.push('<polygon points="' + starPts + '" fill="none" stroke="' + strokeColor + '" stroke-width="1.8"/>');
    }
  }

  const arrowSvg = '<path d="M 142 70 L 158 70 M 152 64 L 159 70 L 152 76" fill="none" stroke="' + arrowColor + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
  const box1 = '<rect x="170" y="38" width="46" height="64" rx="4" fill="#FFFFFF" stroke="' + strokeColor + '" stroke-width="1.8"/>' +
               '<text x="193" y="76" font-family="sans-serif" font-size="18" font-weight="bold" fill="' + textColor + '" text-anchor="middle">' + blank1 + '</text>';
  const comma = '<text x="225" y="96" font-family="sans-serif" font-size="20" font-weight="bold" fill="' + textColor + '" text-anchor="middle">,</text>';
  const box2 = '<rect x="235" y="50" width="46" height="40" rx="4" fill="#FFFFFF" stroke="' + strokeColor + '" stroke-width="1.8"/>' +
               '<text x="258" y="76" font-family="sans-serif" font-size="18" font-weight="bold" fill="' + textColor + '" text-anchor="middle">' + blank2 + '</text>';

  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' +
    paths.join('') + arrowSvg + box1 + comma + box2 + '</svg>';
}

/**
 * drawDecCompareModelse304a(input)
 * 10등분한 도형(사각형, 원, 정오각형) 묶음 두 개를 나란히 색칠하고 아래에 소수 크기 비교 식을 그린다.
 * input: {
 *   shape: 'grid' | 'circle' | 'pentagon',
 *   units: number, // 한쪽에 그릴 전체 도형 개수 (1~3)
 *   leftTenths: number, // 왼쪽 색칠 칸 수 (0.1 단위 개수)
 *   rightTenths: number, // 오른쪽 색칠 칸 수 (0.1 단위 개수)
 *   color?: '빨강'|'주황'|'노랑'|'초록'|'파랑'|'보라'|'분홍',
 *   blank?: string // 비교 원 안의 기호 (기본 '㉠')
 * }
 * 예시: { shape: 'circle', units: 2, leftTenths: 16, rightTenths: 14, color: '파랑', blank: '㉠' }
 */
function drawDecCompareModelse304a(input) {
  const shape = input.shape || 'circle';
  const units = Math.max(1, Math.min(3, Number(input.units) || 1));
  const leftTenths = Number(input.leftTenths) || 5;
  const rightTenths = Number(input.rightTenths) || 7;
  const blank = input.blank || '㉠';
  const fillMap = {
    '빨강': '#F5B7B1', '주황': '#FAD7A0', '노랑': '#F9E79F',
    '초록': '#AEDDCF', '파랑': '#AED6F1', '보라': '#D7BDE2', '분홍': '#F5CBA7'
  };
  const shadeColor = fillMap[input.color] || '#AEDDCF';
  const strokeColor = '#176E5C';
  const textColor = '#1B3A5B';

  const W = 336, H = 148;
  const parts = [];

  function drawOneUnit(cx, cy, r, shadedCount) {
    const k = Math.max(0, Math.min(10, shadedCount));
    if (shape === 'grid') {
      const gw = r * 2.1, gh = r * 1.5;
      const x0 = cx - gw / 2, y0 = cy - gh / 2;
      const cw = gw / 5, ch = gh / 2;
      for (let i = 0; i < 10; i++) {
        const col = Math.floor(i / 2);
        const row = i % 2;
        const rx = (x0 + col * cw).toFixed(2);
        const ry = (y0 + row * ch).toFixed(2);
        const fill = i < k ? shadeColor : '#FFFFFF';
        parts.push('<rect x="' + rx + '" y="' + ry + '" width="' + cw.toFixed(2) + '" height="' + ch.toFixed(2) + '" fill="' + fill + '" stroke="none"/>');
      }
      for (let c = 1; c < 5; c++) {
        const lx = (x0 + c * cw).toFixed(2);
        parts.push('<line x1="' + lx + '" y1="' + y0.toFixed(2) + '" x2="' + lx + '" y2="' + (y0 + gh).toFixed(2) + '" stroke="' + strokeColor + '" stroke-width="1.1" stroke-dasharray="3,2"/>');
      }
      parts.push('<line x1="' + x0.toFixed(2) + '" y1="' + cy.toFixed(2) + '" x2="' + (x0 + gw).toFixed(2) + '" y2="' + cy.toFixed(2) + '" stroke="' + strokeColor + '" stroke-width="1.1" stroke-dasharray="3,2"/>');
      parts.push('<rect x="' + x0.toFixed(2) + '" y="' + y0.toFixed(2) + '" width="' + gw.toFixed(2) + '" height="' + gh.toFixed(2) + '" fill="none" stroke="' + strokeColor + '" stroke-width="1.6"/>');
    } else if (shape === 'circle') {
      for (let i = 0; i < 10; i++) {
        const a1 = (-90 + i * 36) * Math.PI / 180;
        const a2 = (-90 + (i + 1) * 36) * Math.PI / 180;
        const x1 = (cx + r * Math.cos(a1)).toFixed(2);
        const y1 = (cy + r * Math.sin(a1)).toFixed(2);
        const x2 = (cx + r * Math.cos(a2)).toFixed(2);
        const y2 = (cy + r * Math.sin(a2)).toFixed(2);
        const fill = i < k ? shadeColor : '#FFFFFF';
        parts.push('<path d="M ' + cx.toFixed(2) + ' ' + cy.toFixed(2) + ' L ' + x1 + ' ' + y1 + ' A ' + r + ' ' + r + ' 0 0 1 ' + x2 + ' ' + y2 + ' Z" fill="' + fill + '" stroke="none"/>');
      }
      parts.push('<circle cx="' + cx.toFixed(2) + '" cy="' + cy.toFixed(2) + '" r="' + r + '" fill="none" stroke="' + strokeColor + '" stroke-width="1.6"/>');
      for (let i = 0; i < 10; i++) {
        const a = (-90 + i * 36) * Math.PI / 180;
        const x = (cx + r * Math.cos(a)).toFixed(2);
        const y = (cy + r * Math.sin(a)).toFixed(2);
        parts.push('<line x1="' + cx.toFixed(2) + '" y1="' + cy.toFixed(2) + '" x2="' + x + '" y2="' + y + '" stroke="' + strokeColor + '" stroke-width="1.1" stroke-dasharray="3,2"/>');
      }
    } else {
      const rInner = r * Math.cos(36 * Math.PI / 180);
      const pts = [];
      for (let i = 0; i < 10; i++) {
        const a = (-90 + i * 36) * Math.PI / 180;
        const rad = (i % 2 === 0) ? r : rInner;
        pts.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a)]);
      }
      for (let i = 0; i < 10; i++) {
        const p1 = pts[i];
        const p2 = pts[(i + 1) % 10];
        const fill = i < k ? shadeColor : '#FFFFFF';
        parts.push('<polygon points="' + cx.toFixed(2) + ',' + cy.toFixed(2) + ' ' + p1[0].toFixed(2) + ',' + p1[1].toFixed(2) + ' ' + p2[0].toFixed(2) + ',' + p2[1].toFixed(2) + '" fill="' + fill + '" stroke="none"/>');
      }
      for (let i = 0; i < 10; i++) {
        const p = pts[i];
        parts.push('<line x1="' + cx.toFixed(2) + '" y1="' + cy.toFixed(2) + '" x2="' + p[0].toFixed(2) + '" y2="' + p[1].toFixed(2) + '" stroke="' + strokeColor + '" stroke-width="1.1" stroke-dasharray="3,2"/>');
      }
      const outer = [0, 2, 4, 6, 8].map(i => pts[i][0].toFixed(2) + ',' + pts[i][1].toFixed(2)).join(' ');
      parts.push('<polygon points="' + outer + '" fill="none" stroke="' + strokeColor + '" stroke-width="1.6"/>');
    }
  }

  const r = units === 1 ? 38 : units === 2 ? 29 : 21;
  const gap = units === 1 ? 0 : units === 2 ? 64 : 45;
  const leftCenter = 82, rightCenter = 254, cy = 48;

  for (let u = 0; u < units; u++) {
    const offset = (u - (units - 1) / 2) * gap;
    drawOneUnit(leftCenter + offset, cy, r, leftTenths - u * 10);
    drawOneUnit(rightCenter + offset, cy, r, rightTenths - u * 10);
  }

  const leftStr = (leftTenths / 10).toFixed(1);
  const rightStr = (rightTenths / 10).toFixed(1);
  parts.push('<text x="' + leftCenter + '" y="126" font-family="sans-serif" font-size="19" font-weight="bold" fill="' + textColor + '" text-anchor="middle">' + leftStr + '</text>');
  parts.push('<circle cx="168" cy="120" r="15" fill="#FFFFFF" stroke="' + strokeColor + '" stroke-width="1.8"/>');
  parts.push('<text x="168" y="126" font-family="sans-serif" font-size="16" font-weight="bold" fill="' + textColor + '" text-anchor="middle">' + blank + '</text>');
  parts.push('<text x="' + rightCenter + '" y="126" font-family="sans-serif" font-size="19" font-weight="bold" fill="' + textColor + '" text-anchor="middle">' + rightStr + '</text>');

  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + parts.join('') + '</svg>';
}

const NEW_TOOLS = {
  drawFracDecShapeBoxe304a: function (input) { return drawFracDecShapeBoxe304a(input); },
  drawDecCompareModelse304a: function (input) { return drawDecCompareModelse304a(input); }
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawExamplePartialCarrye305a(input) : <보기>의 부분곱 세로셈과 올림 세로셈, 그리고 오른쪽 문제의 부분곱·올림 빈칸 세로셈을 그린다.
 * 필드:
 *   - ex: { a: number, b: number } (<보기>의 세 자리 수 a와 한 자리 수 b)
 *   - prob: { a: number, b: number, blanks: [string, string, string, string, string] }
 *     (blanks: [일의 자리 부분곱, 십의 자리 부분곱, 백의 자리 부분곱, 전체 곱, 올림수 표기])
 * 예시: { ex: { a: 328, b: 6 }, prob: { a: 548, b: 5, blanks: ['㉠', '㉡', '㉢', '㉣', '2, 4'] } }
 */
function drawExamplePartialCarrye305a(input) {
  const ex = input.ex || { a: 328, b: 6 };
  const prob = input.prob || { a: 548, b: 5, blanks: ['㉠', '㉡', '㉢', '㉣'] };
  const W = 340, H = 216;
  const C_BORDER = '#176E5C', C_FILL = '#D9F0E9', C_DARK = '#AEDDCF', C_ARROW = '#ED764B', C_ACC = '#E2553A', C_TEXT = '#1B3A5B';

  const exH = Math.floor(ex.a / 100), exT = Math.floor((ex.a % 100) / 10), exO = ex.a % 10;
  const exP1 = exO * ex.b, exP2 = exT * 10 * ex.b, exP3 = exH * 100 * ex.b, exRes = ex.a * ex.b;
  const exC1 = Math.floor((exO * ex.b) / 10);
  const exC2 = Math.floor((exT * ex.b + exC1) / 10);

  const prH = Math.floor(prob.a / 100), prT = Math.floor((prob.a % 100) / 10), prO = prob.a % 10;
  const b1 = (prob.blanks && prob.blanks[0]) || '㉠';
  const b2 = (prob.blanks && prob.blanks[1]) || '㉡';
  const b3 = (prob.blanks && prob.blanks[2]) || '㉢';
  const b4 = (prob.blanks && prob.blanks[3]) || '㉣';
  const prC1 = Math.floor((prO * prob.b) / 10);
  const prC2 = Math.floor((prT * prob.b + prC1) / 10);

  function digits4(n) {
    const s = String(n);
    const out = ['', '', '', ''];
    for (let i = 0; i < s.length; i++) out[4 - s.length + i] = s[i];
    return out;
  }

  function drawRowDigits(x0, y, arr, dx, color, size) {
    let s = '';
    for (let i = 0; i < 4; i++) {
      if (arr[i] !== '' && arr[i] !== undefined) {
        s += `<text x="${x0 + i * dx}" y="${y}" font-size="${size || 15}" font-family="sans-serif" font-weight="bold" fill="${color || C_TEXT}" text-anchor="middle">${arr[i]}</text>`;
      }
    }
    return s;
  }

  function drawBox(x, y, w, h, label, fill, stroke) {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill || C_FILL}" stroke="${stroke || C_BORDER}" stroke-width="1.5"/>`;
    if (label) {
      s += `<text x="${x + w / 2}" y="${y + h / 2 + 5}" font-size="15" font-family="sans-serif" font-weight="bold" fill="${C_ACC}" text-anchor="middle">${label}</text>`;
    }
    return s;
  }

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // Left <보기> box
  svg += `<rect x="8" y="18" width="154" height="190" rx="8" fill="#FFFFFF" stroke="${C_BORDER}" stroke-width="1.5"/>`;
  svg += `<rect x="16" y="8" width="44" height="20" rx="5" fill="${C_DARK}" stroke="${C_BORDER}" stroke-width="1.2"/>`;
  svg += `<text x="38" y="23" font-size="15" font-family="sans-serif" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">보기</text>`;

  // Example top: partial product vertical (left inside box) & short vertical with carries (right inside box)
  const exX1 = 22, dx1 = 15;
  svg += drawRowDigits(exX1, 52, ['', exH, exT, exO], dx1);
  svg += `<text x="${exX1 - 2}" y="72" font-size="15" font-family="sans-serif" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">×</text>`;
  svg += drawRowDigits(exX1, 72, ['', '', '', ex.b], dx1);
  svg += `<line x1="${exX1 - 8}" y1="79" x2="${exX1 + 3 * dx1 + 8}" y2="79" stroke="${C_TEXT}" stroke-width="1.5"/>`;

  svg += drawRowDigits(exX1, 98, digits4(exP1), dx1, C_BORDER);
  svg += drawRowDigits(exX1, 118, digits4(exP2), dx1, C_BORDER);
  svg += drawRowDigits(exX1, 138, digits4(exP3), dx1, C_BORDER);
  svg += `<line x1="${exX1 - 8}" y1="145" x2="${exX1 + 3 * dx1 + 8}" y2="145" stroke="${C_TEXT}" stroke-width="1.5"/>`;
  svg += drawRowDigits(exX1, 165, digits4(exRes), dx1, C_TEXT);

  // Example compact vertical below/right in <보기>
  const exX2 = 104, dx2 = 14;
  if (exC2 > 0) svg += `<text x="${exX2 + dx2}" y="35" font-size="15" font-family="sans-serif" font-weight="bold" fill="${C_ACC}" text-anchor="middle">${exC2}</text>`;
  if (exC1 > 0) svg += `<text x="${exX2 + 2 * dx2}" y="35" font-size="15" font-family="sans-serif" font-weight="bold" fill="${C_ACC}" text-anchor="middle">${exC1}</text>`;
  svg += drawRowDigits(exX2, 52, ['', exH, exT, exO], dx2);
  svg += `<text x="${exX2}" y="72" font-size="15" font-family="sans-serif" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">×</text>`;
  svg += drawRowDigits(exX2, 72, ['', '', '', ex.b], dx2);
  svg += `<line x1="${exX2 - 6}" y1="79" x2="${exX2 + 3 * dx2 + 8}" y2="79" stroke="${C_TEXT}" stroke-width="1.5"/>`;
  svg += drawRowDigits(exX2, 98, digits4(exRes), dx2, C_TEXT);

  // Problem on the right side
  const prX1 = 184, pdx = 17;
  svg += drawRowDigits(prX1, 52, ['', prH, prT, prO], pdx);
  svg += `<text x="${prX1 - 2}" y="72" font-size="15" font-family="sans-serif" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">×</text>`;
  svg += drawRowDigits(prX1, 72, ['', '', '', prob.b], pdx);
  svg += `<line x1="${prX1 - 8}" y1="79" x2="${prX1 + 3 * pdx + 10}" y2="79" stroke="${C_TEXT}" stroke-width="1.5"/>`;

  // 3 partial boxes + 1 total box
  const rightEdge = prX1 + 3 * pdx + 8;
  svg += drawBox(rightEdge - 42, 84, 42, 22, b1);
  svg += drawBox(rightEdge - 56, 110, 56, 22, b2);
  svg += drawBox(rightEdge - 70, 136, 70, 22, b3);
  svg += `<line x1="${prX1 - 8}" y1="163" x2="${rightEdge + 2}" y2="163" stroke="${C_TEXT}" stroke-width="1.5"/>`;
  svg += drawBox(rightEdge - 70, 169, 70, 24, b4);

  // Problem compact vertical on far right
  const prX2 = 276, pdx2 = 16;
  svg += drawBox(prX2 + pdx2 - 8, 16, 16, 20, prC2 > 0 ? String(prC2) : '');
  svg += drawBox(prX2 + 2 * pdx2 - 8, 16, 16, 20, prC1 > 0 ? String(prC1) : '');
  svg += drawRowDigits(prX2, 52, ['', prH, prT, prO], pdx2);
  svg += `<text x="${prX2}" y="72" font-size="15" font-family="sans-serif" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">×</text>`;
  svg += drawRowDigits(prX2, 72, ['', '', '', prob.b], pdx2);
  svg += `<line x1="${prX2 - 6}" y1="79" x2="${prX2 + 3 * pdx2 + 10}" y2="79" stroke="${C_TEXT}" stroke-width="1.5"/>`;
  svg += drawBox(prX2 - 4, 84, 3 * pdx2 + 12, 24, b4);

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawExamplePartialCarrye305a: function (input) {
    return drawExamplePartialCarrye305a(input);
  }
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawTensMulBoxe305b(input) : (몇십)×(몇십)에서 앞자리 수끼리 곱하는 화살표와 0 2개 연결 화살표가 있는 가로셈 빈칸 그림을 그린다.
 * - 필드: a (2~9, 첫째 몇십의 십의 자리), b (2~9, 둘째 몇십의 십의 자리), blank ('□'|'㉠' 등, 기본 '□')
 * - 예시: { "a": 2, "b": 7, "blank": "□" }
 */
function drawTensMulBoxe305b(input) {
  const a = Number(input && input.a) || 2;
  const b = Number(input && input.b) || 7;
  const blank = (input && input.blank) != null ? String(input.blank) : '□';
  const W = 250, H = 96;
  const yText = 50;
  const xA = 26, xA0 = 40, xMul = 57, xB = 74, xB0 = 88, xEq = 106;
  const boxX = 122, boxY = 26, boxW = 48, boxH = 34;
  const xR01 = 180, xR02 = 194, xR0Mid = 187;
  const yTopLine = 14, yBotLine = 78;

  const isBlank = blank === '□' || blank === '';
  const boxFill = isBlank ? '#FFFFFF' : '#D9F0E9';

  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<g font-family="Pretendard, Malgun Gothic, sans-serif" font-weight="700" fill="#1B3A5B" text-anchor="middle">';

  // 위쪽 화살표: 0 두 개 -> 오른쪽 00 위
  s += '<path d="M ' + xA0 + ' 28 L ' + xA0 + ' ' + yTopLine + ' L ' + xR0Mid + ' ' + yTopLine + ' L ' + xR0Mid + ' 25" fill="none" stroke="#176E5C" stroke-width="1.8"/>';
  s += '<line x1="' + xB0 + '" y1="28" x2="' + xB0 + '" y2="' + yTopLine + '" stroke="#176E5C" stroke-width="1.8"/>';
  s += '<polygon points="' + xR0Mid + ',30 ' + (xR0Mid - 4) + ',22 ' + (xR0Mid + 4) + ',22" fill="#176E5C"/>';

  // 아래쪽 화살표: 앞자리 두 수 -> 빈칸 아래
  const boxMidX = boxX + boxW / 2;
  s += '<path d="M ' + xA + ' 58 L ' + xA + ' ' + yBotLine + ' L ' + boxMidX + ' ' + yBotLine + ' L ' + boxMidX + ' 66" fill="none" stroke="#ED764B" stroke-width="1.8"/>';
  s += '<line x1="' + xB + '" y1="58" x2="' + xB + '" y2="' + yBotLine + '" stroke="#ED764B" stroke-width="1.8"/>';
  s += '<polygon points="' + boxMidX + ',61 ' + (boxMidX - 4) + ',69 ' + (boxMidX + 4) + ',69" fill="#ED764B"/>';

  // 수식 글자
  s += '<text x="' + xA + '" y="' + yText + '" font-size="21">' + a + '</text>';
  s += '<text x="' + xA0 + '" y="' + yText + '" font-size="21">0</text>';
  s += '<text x="' + xMul + '" y="' + yText + '" font-size="20">×</text>';
  s += '<text x="' + xB + '" y="' + yText + '" font-size="21">' + b + '</text>';
  s += '<text x="' + xB0 + '" y="' + yText + '" font-size="21">0</text>';
  s += '<text x="' + xEq + '" y="' + yText + '" font-size="21">=</text>';

  // 빈칸 상자
  s += '<rect x="' + boxX + '" y="' + boxY + '" width="' + boxW + '" height="' + boxH + '" rx="5" fill="' + boxFill + '" stroke="#176E5C" stroke-width="2"/>';
  if (!isBlank) {
    s += '<text x="' + boxMidX + '" y="' + (boxY + 24) + '" font-size="19" fill="#E2553A">' + blank + '</text>';
  }

  // 뒤쪽 00
  s += '<text x="' + xR01 + '" y="' + yText + '" font-size="21">0</text>';
  s += '<text x="' + xR02 + '" y="' + yText + '" font-size="21">0</text>';

  s += '</g></svg>';
  return s;
}

/**
 * drawColMulFlowe305b(input) : 왼쪽 세로 4칸의 수에 위쪽 호 화살표의 수를 곱해 오른쪽 세로 4칸에 적는 표를 그린다.
 * - 필드: op (예: '× 20'), left (길이 4 배열), right (길이 4 배열, '□' 또는 '㉠' 등)
 * - 예시: { "op": "× 20", "left": [60, 70, 90, 50], "right": ["㉠", "㉡", "㉢", "㉣"] }
 */
function drawColMulFlowe305b(input) {
  const op = (input && input.op) != null ? String(input.op) : '× 20';
  const left = (input && Array.isArray(input.left)) ? input.left : [60, 70, 90, 50];
  const right = (input && Array.isArray(input.right)) ? input.right : ['㉠', '㉡', '㉢', '㉣'];
  const W = 250, H = 224;
  const lx = 30, rx = 142, bw = 76, bh = 36, y0 = 56, gap = 40;

  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<g font-family="Pretendard, Malgun Gothic, sans-serif" font-weight="700" fill="#1B3A5B" text-anchor="middle">';

  // 위쪽 호 화살표와 연산 배지
  const lMid = lx + bw / 2, rMid = rx + bw / 2, cMid = (lMid + rMid) / 2;
  s += '<path d="M ' + lMid + ' 48 Q ' + cMid + ' 6 ' + (rMid - 4) + ' 44" fill="none" stroke="#AEDDCF" stroke-width="5" stroke-linecap="round"/>';
  s += '<polygon points="' + rMid + ',50 ' + (rMid - 11) + ',38 ' + (rMid + 3) + ',36" fill="#176E5C"/>';
  s += '<rect x="' + (cMid - 34) + '" y="12" width="68" height="28" rx="14" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>';
  s += '<text x="' + cMid + '" y="32" font-size="17">' + op + '</text>';

  for (let i = 0; i < 4; i++) {
    const y = y0 + i * gap;
    const lv = left[i] != null ? String(left[i]) : '';
    const rv = right[i] != null ? String(right[i]) : '';
    const rBlank = rv === '□' || rv === '';

    s += '<rect x="' + lx + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>';
    s += '<text x="' + lMid + '" y="' + (y + 24) + '" font-size="18">' + lv + '</text>';

    s += '<rect x="' + rx + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
    if (!rBlank) {
      const isSym = /^[㉠-㉭]$/.test(rv);
      s += '<text x="' + rMid + '" y="' + (y + 24) + '" font-size="18" fill="' + (isSym ? '#E2553A' : '#1B3A5B') + '">' + rv + '</text>';
    }
  }

  s += '</g></svg>';
  return s;
}

/**
 * drawGridCrossMule305b(input) : 2×2 수 격자의 가로 곱(오른쪽 2칸)과 세로 곱(아래쪽 2칸)을 구하는 표를 그린다.
 * - 필드: grid ([[a,b],[c,d]]), right ([r1,r2]), bot ([b1,b2])
 * - 예시: { "grid": [[37, 20], [80, 76]], "right": ["㉠", "㉡"], "bot": ["㉢", "㉣"] }
 */
function drawGridCrossMule305b(input) {
  const g = (input && input.grid) || [[37, 20], [80, 76]];
  const right = (input && input.right) || ['㉠', '㉡'];
  const bot = (input && input.bot) || ['㉢', '㉣'];
  const W = 280, H = 206;
  const x0 = 56, y0 = 46, cw = 68, ch = 46;

  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<g font-family="Pretendard, Malgun Gothic, sans-serif" font-weight="700" fill="#1B3A5B" text-anchor="middle">';

  // 위쪽 가로 화살표와 ×
  const topY = 22;
  s += '<line x1="' + (x0 + 8) + '" y1="' + topY + '" x2="' + (x0 + cw * 2 - 14) + '" y2="' + topY + '" stroke="#AEDDCF" stroke-width="5" stroke-linecap="round"/>';
  s += '<polygon points="' + (x0 + cw * 2 - 4) + ',' + topY + ' ' + (x0 + cw * 2 - 18) + ',' + (topY - 7) + ' ' + (x0 + cw * 2 - 18) + ',' + (topY + 7) + '" fill="#176E5C"/>';
  s += '<circle cx="' + (x0 + cw) + '" cy="' + topY + '" r="12" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
  s += '<text x="' + (x0 + cw) + '" y="' + (topY + 6) + '" font-size="17">×</text>';

  // 왼쪽 세로 화살표와 ×
  const leftX = 28;
  s += '<line x1="' + leftX + '" y1="' + (y0 + 8) + '" x2="' + leftX + '" y2="' + (y0 + ch * 2 - 14) + '" stroke="#AEDDCF" stroke-width="5" stroke-linecap="round"/>';
  s += '<polygon points="' + leftX + ',' + (y0 + ch * 2 - 4) + ' ' + (leftX - 7) + ',' + (y0 + ch * 2 - 18) + ' ' + (leftX + 7) + ',' + (y0 + ch * 2 - 18) + '" fill="#176E5C"/>';
  s += '<circle cx="' + leftX + '" cy="' + (y0 + ch) + '" r="12" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
  s += '<text x="' + leftX + '" y="' + (y0 + ch + 6) + '" font-size="17">×</text>';

  // 2x2 수 칸
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const x = x0 + c * cw, y = y0 + r * ch;
      s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>';
      s += '<text x="' + (x + cw / 2) + '" y="' + (y + 30) + '" font-size="19">' + g[r][c] + '</text>';
    }
  }

  // 오른쪽 결과 2칸
  for (let r = 0; r < 2; r++) {
    const x = x0 + 2 * cw, y = y0 + r * ch;
    const rv = right[r] != null ? String(right[r]) : '';
    const isBlank = rv === '□' || rv === '';
    s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
    if (!isBlank) {
      const isSym = /^[㉠-㉭]$/.test(rv);
      s += '<text x="' + (x + cw / 2) + '" y="' + (y + 30) + '" font-size="18" fill="' + (isSym ? '#E2553A' : '#1B3A5B') + '">' + rv + '</text>';
    }
  }

  // 아래쪽 결과 2칸
  for (let c = 0; c < 2; c++) {
    const x = x0 + c * cw, y = y0 + 2 * ch;
    const bv = bot[c] != null ? String(bot[c]) : '';
    const isBlank = bv === '□' || bv === '';
    s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
    if (!isBlank) {
      const isSym = /^[㉠-㉭]$/.test(bv);
      s += '<text x="' + (x + cw / 2) + '" y="' + (y + 30) + '" font-size="18" fill="' + (isSym ? '#E2553A' : '#1B3A5B') + '">' + bv + '</text>';
    }
  }

  s += '</g></svg>';
  return s;
}

/**
 * drawPartialVertStepsE305b(input) : 부분곱 2줄과 합계 1줄, 오른쪽 화살표 설명(고정 또는 빈칸)이 있는 세로셈 그림을 그린다.
 * - 필드:
 *   - top: 위쪽 수 (한 자리 수 또는 두 자리 수, 예: 2 또는 13)
 *   - bot: 아래쪽 두 자리 수 (예: 76 또는 25)
 *   - p1: 첫째 부분곱 문자열/기호 (예: '㉠')
 *   - p2: 둘째 부분곱 문자열/기호 (예: '㉡')
 *   - sum: 합계 문자열/기호 (예: '㉢')
 *   - hintMode: 'given' | 'blank' ('given'이면 (top×일), (top×십0) 표시, 'blank'이면 (top×[h1]), (top×[h2]) 표시)
 *   - h1, h2: hintMode가 'blank'일 때 괄호 안 빈칸 기호 (예: '㉠', '㉡')
 * - 예시: { "top": 2, "bot": 76, "p1": "㉠", "p2": "㉡", "sum": "㉢", "hintMode": "given" }
 */
function drawPartialVertStepsE305b(input) {
  const top = Number(input && input.top) || 2;
  const bot = Number(input && input.bot) || 76;
  const p1 = (input && input.p1) != null ? String(input.p1) : '㉠';
  const p2 = (input && input.p2) != null ? String(input.p2) : '㉡';
  const sum = (input && input.sum) != null ? String(input.sum) : '㉢';
  const hintMode = (input && input.hintMode) || 'given';
  const h1 = (input && input.h1) != null ? String(input.h1) : '㉠';
  const h2 = (input && input.h2) != null ? String(input.h2) : '㉡';

  const topT = top >= 10 ? Math.floor(top / 10) : '';
  const topO = top % 10;
  const botT = Math.floor(bot / 10);
  const botO = bot % 10;

  const W = 286, H = 222;
  const x0 = 28, cw = 32;
  const yTop = 34, yBot = 66, yLine1 = 78;
  const yBox1 = 86, yBox2 = 126, yLine2 = 168, yBox3 = 176;
  const boxW = cw * 3 - 4, boxH = 32;

  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<g font-family="Pretendard, Malgun Gothic, sans-serif" font-weight="700" fill="#1B3A5B" text-anchor="middle">';

  // 위쪽 두 줄 (피승수, 승수)
  if (topT !== '') {
    s += '<text x="' + (x0 + cw * 1.5) + '" y="' + yTop + '" font-size="21">' + topT + '</text>';
  }
  s += '<text x="' + (x0 + cw * 2.5) + '" y="' + yTop + '" font-size="21">' + topO + '</text>';
  s += '<text x="' + (x0 + cw * 0.5) + '" y="' + yBot + '" font-size="20">×</text>';
  s += '<text x="' + (x0 + cw * 1.5) + '" y="' + yBot + '" font-size="21">' + botT + '</text>';
  s += '<text x="' + (x0 + cw * 2.5) + '" y="' + yBot + '" font-size="21">' + botO + '</text>';

  s += '<line x1="' + x0 + '" y1="' + yLine1 + '" x2="' + (x0 + cw * 3) + '" y2="' + yLine1 + '" stroke="#1B3A5B" stroke-width="2"/>';

  // 부분곱 및 합계 상자 3줄
  function drawRowBox(y, label) {
    const isBlank = label === '□' || label === '';
    s += '<rect x="' + (x0 + 2) + '" y="' + y + '" width="' + boxW + '" height="' + boxH + '" rx="5" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
    if (!isBlank) {
      const isSym = /^[㉠-㉭]$/.test(label);
      s += '<text x="' + (x0 + 2 + boxW / 2) + '" y="' + (y + 23) + '" font-size="18" fill="' + (isSym ? '#E2553A' : '#1B3A5B') + '">' + label + '</text>';
    }
  }

  drawRowBox(yBox1, p1);
  drawRowBox(yBox2, p2);
  s += '<line x1="' + x0 + '" y1="' + yLine2 + '" x2="' + (x0 + cw * 3) + '" y2="' + yLine2 + '" stroke="#1B3A5B" stroke-width="2"/>';
  drawRowBox(yBox3, sum);

  // 오른쪽 화살표와 힌트 식
  const ax1 = x0 + cw * 3 + 6, ax2 = ax1 + 18;
  function drawHint(yCenter, factorVal, symLabel) {
    s += '<line x1="' + ax2 + '" y1="' + yCenter + '" x2="' + (ax1 + 4) + '" y2="' + yCenter + '" stroke="#ED764B" stroke-width="1.8"/>';
    s += '<polygon points="' + ax1 + ',' + yCenter + ' ' + (ax1 + 7) + ',' + (yCenter - 4) + ' ' + (ax1 + 7) + ',' + (yCenter + 4) + '" fill="#ED764B"/>';
    if (hintMode === 'given') {
      s += '<text x="' + (ax2 + 4) + '" y="' + (yCenter + 6) + '" font-size="18" text-anchor="start">(' + top + ' × ' + factorVal + ')</text>';
    } else {
      const prefix = '(' + top + ' × ';
      const px = ax2 + 4;
      s += '<text x="' + px + '" y="' + (yCenter + 6) + '" font-size="18" text-anchor="start">' + prefix + '</text>';
      const bx = px + (top >= 10 ? 54 : 44);
      const bw = 34, bh = 28;
      const isBlank = symLabel === '□' || symLabel === '';
      s += '<rect x="' + bx + '" y="' + (yCenter - 14) + '" width="' + bw + '" height="' + bh + '" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
      if (!isBlank) {
        s += '<text x="' + (bx + bw / 2) + '" y="' + (yCenter + 6) + '" font-size="17" fill="#E2553A">' + symLabel + '</text>';
      }
      s += '<text x="' + (bx + bw + 3) + '" y="' + (yCenter + 6) + '" font-size="18" text-anchor="start">)</text>';
    }
  }

  drawHint(yBox1 + boxH / 2, botO, h1);
  drawHint(yBox2 + boxH / 2, botT * 10, h2);

  s += '</g></svg>';
  return s;
}

const NEW_TOOLS = {
  drawTensMulBoxe305b: function (input) { return drawTensMulBoxe305b(input); },
  drawColMulFlowe305b: function (input) { return drawColMulFlowe305b(input); },
  drawGridCrossMule305b: function (input) { return drawGridCrossMule305b(input); },
  drawPartialVertStepsE305b: function (input) { return drawPartialVertStepsE305b(input); }
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawMulTable2x2e305c(input) : 가로·세로 곱셈 화살표가 있는 2×2 수의 곱셈 표를 그린다.
 * - 필드:
 *   - cells: [[a11, a12], [a21, a22]] (2×2 입력 수)
 *   - right: [r1, r2] (오른쪽 가로 곱 빈칸/수)
 *   - bottom: [b1, b2] (아래쪽 세로 곱 빈칸/수)
 * - 예시: { "cells": [[27, 46], [35, 22]], "right": ["㉠", "㉡"], "bottom": ["㉢", "㉣"] }
 */
function drawMulTable2x2e305c(input) {
  const cells = input.cells || [[27, 46], [35, 22]];
  const right = input.right || ['㉠', '㉡'];
  const bottom = input.bottom || ['㉢', '㉣'];
  const W = 280, H = 205;
  const x0 = 54, y0 = 42, cw = 68, ch = 44;

  function esc(v) {
    return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function isBlank(v) {
    const s = String(v);
    return s === '□' || /^[㉠-㉭]$/.test(s);
  }
  function drawCellContent(cx, cy, val, isRes) {
    const s = String(val);
    if (isBlank(s)) {
      const bw = 32, bh = 28;
      let out = '<rect x="' + (cx - bw / 2) + '" y="' + (cy - bh / 2) + '" width="' + bw + '" height="' + bh + '" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
      if (s !== '□') {
        out += '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">' + esc(s) + '</text>';
      }
      return out;
    }
    return '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="' + (isRes ? 'normal' : 'bold') + '" fill="#1B3A5B">' + esc(s) + '</text>';
  }

  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // 상단 가로 화살표 및 × 기호
  const hArrowX1 = x0 + 10, hArrowX2 = x0 + cw * 2 - 12, hArrowY = 20, hMidX = x0 + cw;
  svg += '<line x1="' + hArrowX1 + '" y1="' + hArrowY + '" x2="' + (hArrowX2 - 8) + '" y2="' + hArrowY + '" stroke="#ED764B" stroke-width="4" stroke-linecap="round"/>';
  svg += '<polygon points="' + hArrowX2 + ',' + hArrowY + ' ' + (hArrowX2 - 12) + ',' + (hArrowY - 7) + ' ' + (hArrowX2 - 12) + ',' + (hArrowY + 7) + '" fill="#ED764B"/>';
  svg += '<circle cx="' + hMidX + '" cy="' + hArrowY + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  svg += '<text x="' + hMidX + '" y="' + (hArrowY + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">×</text>';

  // 좌측 세로 화살표 및 × 기호
  const vArrowY1 = y0 + 8, vArrowY2 = y0 + ch * 2 - 8, vArrowX = 26, vMidY = y0 + ch;
  svg += '<line x1="' + vArrowX + '" y1="' + vArrowY1 + '" x2="' + vArrowX + '" y2="' + (vArrowY2 - 8) + '" stroke="#ED764B" stroke-width="4" stroke-linecap="round"/>';
  svg += '<polygon points="' + vArrowX + ',' + vArrowY2 + ' ' + (vArrowX - 7) + ',' + (vArrowY2 - 12) + ' ' + (vArrowX + 7) + ',' + (vArrowY2 - 12) + '" fill="#ED764B"/>';
  svg += '<circle cx="' + vArrowX + '" cy="' + vMidY + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  svg += '<text x="' + vArrowX + '" y="' + (vMidY + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">×</text>';

  // 2×2 수 칸
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const x = x0 + c * cw, y = y0 + r * ch;
      svg += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
      svg += drawCellContent(x + cw / 2, y + ch / 2, cells[r][c], false);
    }
  }

  // 오른쪽 결과 2칸
  for (let r = 0; r < 2; r++) {
    const x = x0 + 2 * cw, y = y0 + r * ch;
    svg += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
    svg += drawCellContent(x + cw / 2, y + ch / 2, right[r], true);
  }

  // 아래쪽 결과 2칸
  for (let c = 0; c < 2; c++) {
    const x = x0 + c * cw, y = y0 + 2 * ch;
    svg += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
    svg += drawCellContent(x + cw / 2, y + ch / 2, bottom[c], true);
  }

  svg += '</svg>';
  return svg;
}

/**
 * drawMulWheel6e305c(input) : 중심에 곱하는 식(×수)이 있고 안쪽 6칸의 수와 바깥쪽 6칸의 곱을 나타내는 원형 판을 그린다.
 * - 필드:
 *   - center: 가운데 문자열 (예: '× 24')
 *   - inner: 길이 6의 안쪽 수 배열 (시계 방향: 11시, 1시, 3시, 5시, 7시, 9시)
 *   - outer: 길이 6의 바깥쪽 수 또는 빈칸 기호 배열
 * - 예시: { "center": "× 24", "inner": [53, 77, 36, 68, 94, 82], "outer": [1272, "㉠", 864, "㉡", 2256, 1968] }
 */
function drawMulWheel6e305c(input) {
  const center = input.center || '× 24';
  const inner = input.inner || [53, 77, 36, 68, 94, 82];
  const outer = input.outer || [1272, '㉠', 864, '㉡', 2256, 1968];
  const W = 270, H = 270;
  const cx = 135, cy = 135;
  const r1 = 33, r2 = 68, r3 = 116;

  function esc(v) {
    return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function isBlank(v) {
    const s = String(v);
    return s === '□' || /^[㉠-㉭]$/.test(s);
  }

  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // 바깥 원, 중간 원, 중심 원
  svg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r3 + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
  svg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r2 + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>';

  // 6등분 경계선 (-90°, -30°, 30°, 90°, 150°, 210°)
  for (let i = 0; i < 6; i++) {
    const deg = -90 + i * 60;
    const rad = deg * Math.PI / 180;
    const x1 = cx + r1 * Math.cos(rad);
    const y1 = cy + r1 * Math.sin(rad);
    const x2 = cx + r3 * Math.cos(rad);
    const y2 = cy + r3 * Math.sin(rad);
    svg += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#176E5C" stroke-width="1.5"/>';
  }

  svg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1 + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>';
  svg += '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">' + esc(center) + '</text>';

  // 6개 구역의 중심 각도: -120°(11시), -60°(1시), 0°(3시), 60°(5시), 120°(7시), 180°(9시)
  const sectorAngles = [-120, -60, 0, 60, 120, 180];
  const rMidIn = (r1 + r2) / 2;
  const rMidOut = (r2 + r3) / 2;

  for (let i = 0; i < 6; i++) {
    const rad = sectorAngles[i] * Math.PI / 180;
    const ix = cx + rMidIn * Math.cos(rad);
    const iy = cy + rMidIn * Math.sin(rad);
    svg += '<text x="' + ix.toFixed(1) + '" y="' + (iy + 6).toFixed(1) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">' + esc(inner[i]) + '</text>';

    const ox = cx + rMidOut * Math.cos(rad);
    const oy = cy + rMidOut * Math.sin(rad);
    const ov = String(outer[i]);
    if (isBlank(ov)) {
      const bw = 28, bh = 26;
      svg += '<rect x="' + (ox - bw / 2).toFixed(1) + '" y="' + (oy - bh / 2).toFixed(1) + '" width="' + bw + '" height="' + bh + '" rx="4" fill="#D9F0E9" stroke="#E2553A" stroke-width="1.8"/>';
      if (ov !== '□') {
        svg += '<text x="' + ox.toFixed(1) + '" y="' + (oy + 6).toFixed(1) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">' + esc(ov) + '</text>';
      }
    } else {
      svg += '<text x="' + ox.toFixed(1) + '" y="' + (oy + 6).toFixed(1) + '" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">' + esc(ov) + '</text>';
    }
  }

  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawMulTable2x2e305c: drawMulTable2x2e305c,
  drawMulWheel6e305c: drawMulWheel6e305c
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawLTableDive306a(input)
 * - 가로·세로 나눗셈 ㄱ자 표와 화살표를 그린다 (14쪽 유형).
 * - 필드: { start: number, rightDiv: number, downDiv: number, rightAns: string|number, downAns: string|number }
 * - 예시: { start: 52, rightDiv: 4, downDiv: 2, rightAns: '㉠', downAns: '㉡' }
 */
function drawLTableDive306a(input) {
  const start = input.start, rDiv = input.rightDiv, dDiv = input.downDiv;
  const rAns = input.rightAns !== undefined ? input.rightAns : '㉠';
  const dAns = input.downAns !== undefined ? input.downAns : '㉡';
  const W = 260, H = 190;
  const x0 = 56, y0 = 44, cw = 60, ch = 44;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  // 가로 화살표 (위쪽)
  const ay = y0 - 18, ax1 = x0 + 6, ax2 = x0 + cw * 2 - 6, amx = (ax1 + ax2) / 2;
  s += '<line x1="' + ax1 + '" y1="' + ay + '" x2="' + (ax2 - 8) + '" y2="' + ay + '" stroke="#ED764B" stroke-width="4" stroke-linecap="round"/>';
  s += '<polygon points="' + ax2 + ',' + ay + ' ' + (ax2 - 12) + ',' + (ay - 6) + ' ' + (ax2 - 12) + ',' + (ay + 6) + '" fill="#ED764B"/>';
  s += '<circle cx="' + amx + '" cy="' + ay + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  s += '<text x="' + amx + '" y="' + (ay + 5) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">÷</text>';
  // 세로 화살표 (왼쪽)
  const vx = x0 - 22, vy1 = y0 + 6, vy2 = y0 + ch * 2 - 6, vmy = (vy1 + vy2) / 2;
  s += '<line x1="' + vx + '" y1="' + vy1 + '" x2="' + vx + '" y2="' + (vy2 - 8) + '" stroke="#ED764B" stroke-width="4" stroke-linecap="round"/>';
  s += '<polygon points="' + vx + ',' + vy2 + ' ' + (vx - 6) + ',' + (vy2 - 12) + ' ' + (vx + 6) + ',' + (vy2 - 12) + '" fill="#ED764B"/>';
  s += '<circle cx="' + vx + '" cy="' + vmy + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  s += '<text x="' + vx + '" y="' + (vmy + 5) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">÷</text>';
  // 칸 그리기 도우미
  function cell(gx, gy, val, fill) {
    const x = x0 + gx * cw, y = y0 + gy * ch;
    s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="' + (x + cw / 2) + '" y="' + (y + ch / 2 + 6) + '" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">' + val + '</text>';
  }
  cell(0, 0, start, '#AEDDCF');
  cell(1, 0, rDiv, '#D9F0E9');
  cell(2, 0, rAns, '#FFFFFF');
  cell(0, 1, dDiv, '#D9F0E9');
  cell(0, 2, dAns, '#FFFFFF');
  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawLTableDive306a: drawLTableDive306a
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawDivTableReme306b(input) : 나눗셈 화살표 표(몫 상자 + 나머지 원)를 그린다.
 * 필드: { rows: [{ a: number, b: number, q: string|number, r: string|number }] }
 * 예시: { "rows": [{ "a": 52, "b": 3, "q": "㉠", "r": "㉡" }, { "a": 65, "b": 4, "q": "㉢", "r": "㉣" }] }
 */
function drawDivTableReme306b(input) {
  const rows = input.rows || [];
  const n = rows.length;
  const W = 310;
  const rowH = 44;
  const topY = 48;
  const H = topY + n * rowH + 16;
  const x0 = 22, w1 = 62, w2 = 54, w3 = 66, lineW = 28, cR = 17;
  const cx = x0 + w1 + w2 + w3 + lineW + cR;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  const ay = 24;
  s += `<line x1="${x0 + 10}" y1="${ay}" x2="${x0 + w1 + w2 - 14}" y2="${ay}" stroke="#ED764B" stroke-width="5" stroke-linecap="round"/>`;
  s += `<polygon points="${x0 + w1 + w2 - 4},${ay} ${x0 + w1 + w2 - 18},${ay - 8} ${x0 + w1 + w2 - 18},${ay + 8}" fill="#ED764B"/>`;
  const midX = x0 + w1;
  s += `<circle cx="${midX}" cy="${ay}" r="13" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>`;
  s += `<text x="${midX}" y="${ay + 6}" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">÷</text>`;
  for (let i = 0; i < n; i++) {
    const r = rows[i];
    const y = topY + i * rowH;
    const cy = y + rowH / 2;
    s += `<rect x="${x0}" y="${y}" width="${w1}" height="${rowH}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
    s += `<rect x="${x0 + w1}" y="${y}" width="${w2}" height="${rowH}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
    s += `<rect x="${x0 + w1 + w2}" y="${y}" width="${w3}" height="${rowH}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
    s += `<text x="${x0 + w1 / 2}" y="${cy + 6}" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">${r.a}</text>`;
    s += `<text x="${x0 + w1 + w2 / 2}" y="${cy + 6}" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">${r.b}</text>`;
    s += `<text x="${x0 + w1 + w2 + w3 / 2}" y="${cy + 6}" text-anchor="middle" font-size="17" font-weight="bold" fill="#E2553A">${r.q}</text>`;
    s += `<line x1="${x0 + w1 + w2 + w3}" y1="${cy}" x2="${cx - cR}" y2="${cy}" stroke="#176E5C" stroke-width="1.8"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${cR}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
    s += `<text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="17" font-weight="bold" fill="#E2553A">${r.r}</text>`;
  }
  s += `</svg>`;
  return s;
}

/**
 * drawCompareRemBoxese306b(input) : 두 나눗셈식 상자를 나란히 그린다.
 * 필드: { left: string, right: string }
 * 예시: { "left": "20 ÷ 3", "right": "18 ÷ 7" }
 */
function drawCompareRemBoxese306b(input) {
  const W = 300, H = 68;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  const items = [
    { label: '㉠', expr: input.left, x: 14 },
    { label: '㉡', expr: input.right, x: 162 }
  ];
  for (const it of items) {
    s += `<rect x="${it.x}" y="12" width="124" height="44" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>`;
    s += `<text x="${it.x + 62}" y="40" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">${it.label} ${it.expr}</text>`;
  }
  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawDivTableReme306b,
  drawCompareRemBoxese306b
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawDivChecke306c(input) : 나눗셈과 확인식 화살표 도식 또는 세로셈+확인 도식을 그린다.
 * - mode: 'arrowBox' | 'vertCheck' | 'vertQRemCheck'
 * - arrowBox: { boxed?: boolean, dividend, d, q, r, m1, m2, a1, a2 } (화살표 연결 확인 상자)
 * - vertCheck: { d, dividend, q?, r?, checkLine? } (세로셈 + 확인 빈줄)
 * - vertQRemCheck: { d, dividend, q, r, checkLine? } (세로셈 + 몫/나머지 칸 + 확인 빈줄)
 * - 예시: { mode: 'arrowBox', boxed: true, dividend: 21, d: 4, q: '㉠', r: '㉡', m1: '㉠', m2: 20, a1: 20, a2: '㉡' }
 */
function drawDivChecke306c(input) {
  const C_BORDER = '#176E5C', C_FILL = '#D9F0E9', C_DARK = '#AEDDCF', C_ARROW = '#ED764B', C_ACCENT = '#E2553A', C_TEXT = '#1B3A5B';
  const mode = input.mode || 'arrowBox';

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function isBlank(v) {
    const s = String(v == null ? '' : v).trim();
    return s === '□' || /^[㉠-㉭]$/.test(s);
  }
  function drawBoxVal(x, y, w, h, val, isCircle) {
    const s = String(val == null ? '' : val).trim();
    const show = s === '□' ? '' : s;
    let out = '';
    if (isCircle) {
      const r = Math.min(w, h) / 2;
      out += `<circle cx="${x + w / 2}" cy="${y + h / 2}" r="${r}" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1.8"/>`;
    } else {
      out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1.8"/>`;
    }
    if (show) {
      out += `<text x="${x + w / 2}" y="${y + h / 2 + 6}" text-anchor="middle" font-size="16" font-weight="bold" fill="${C_ACCENT}">${esc(show)}</text>`;
    }
    return out;
  }

  if (mode === 'arrowBox') {
    const W = 320, H = 136;
    const boxed = input.boxed !== false;
    let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    if (boxed) {
      svg += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="12" fill="none" stroke="${C_BORDER}" stroke-width="1.8"/>`;
    }
    // Top equation: dividend ÷ d = [q] … [r]
    const topY = 20, boxH = 28, boxW = 30;
    const qX = 162, rX = 212;
    svg += `<text x="156" y="${topY + 20}" text-anchor="end" font-size="17" font-weight="bold" fill="${C_TEXT}">${esc(input.dividend)} ÷ ${esc(input.d)} =</text>`;
    svg += drawBoxVal(qX, topY, boxW, boxH, input.q, false);
    svg += `<text x="${qX + boxW + 10}" y="${topY + 20}" text-anchor="middle" font-size="17" font-weight="bold" fill="${C_TEXT}">⋯</text>`;
    svg += drawBoxVal(rX, topY, boxW, boxH, input.r, false);

    // Bottom equations: d × [m1] = [m2]  ->  [a1] + [a2] = dividend
    const botY = 84;
    const m1X = 52, m2X = 104, a1X = 166, a2X = 216;
    svg += `<text x="48" y="${botY + 20}" text-anchor="end" font-size="17" font-weight="bold" fill="${C_TEXT}">${esc(input.d)} ×</text>`;
    svg += drawBoxVal(m1X, botY, boxW, boxH, input.m1, false);
    svg += `<text x="${m1X + boxW + 11}" y="${botY + 20}" text-anchor="middle" font-size="17" font-weight="bold" fill="${C_TEXT}">=</text>`;
    svg += drawBoxVal(m2X, botY, boxW, boxH, input.m2, false);

    // Thick right arrow between equations
    const arX = 148, arY = botY + 14;
    svg += `<path d="M ${arX - 6} ${arY} L ${arX + 4} ${arY} M ${arX} ${arY - 5} L ${arX + 5} ${arY} L ${arX} ${arY + 5}" fill="none" stroke="${C_BORDER}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;

    svg += drawBoxVal(a1X, botY, boxW, boxH, input.a1, false);
    svg += `<text x="${a1X + boxW + 10}" y="${botY + 20}" text-anchor="middle" font-size="17" font-weight="bold" fill="${C_TEXT}">+</text>`;
    svg += drawBoxVal(a2X, botY, boxW, boxH, input.a2, false);
    svg += `<text x="${a2X + boxW + 6}" y="${botY + 20}" text-anchor="start" font-size="17" font-weight="bold" fill="${C_TEXT}">= ${esc(input.dividend)}</text>`;

    // Connecting lines with arrows:
    // 1) from q bottom (qX+15, topY+boxH) to m1 top (m1X+15, botY)
    const qCx = qX + boxW / 2, rCx = rX + boxW / 2;
    const m1Cx = m1X + boxW / 2, a2Cx = a2X + boxW / 2;
    const midY1 = 62, midY2 = 70;
    svg += `<path d="M ${qCx} ${topY + boxH + 2} L ${qCx} ${midY1} L ${m1Cx} ${midY1} L ${m1Cx} ${botY - 3}" fill="none" stroke="${C_ARROW}" stroke-width="1.6"/>`;
    svg += `<polygon points="${m1Cx},${botY - 1} ${m1Cx - 4},${botY - 7} ${m1Cx + 4},${botY - 7}" fill="${C_ARROW}"/>`;

    // 2) from r bottom (rX+15, topY+boxH) to a2 top (a2X+15, botY)
    svg += `<path d="M ${rCx} ${topY + boxH + 2} L ${rCx} ${midY2} L ${a2Cx} ${midY2} L ${a2Cx} ${botY - 3}" fill="none" stroke="${C_ARROW}" stroke-width="1.6"/>`;
    svg += `<polygon points="${a2Cx},${botY - 1} ${a2Cx - 4},${botY - 7} ${a2Cx + 4},${botY - 7}" fill="${C_ARROW}"/>`;

    svg += `</svg>`;
    return svg;
  }

  // vertCheck or vertQRemCheck
  const W = 280, H = 135;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="10" fill="none" stroke="${C_BORDER}" stroke-width="1.5"/>`;

  // Left: long division bracket
  const bx = 54, by = 36, bw = 54, bh = 32;
  svg += `<text x="${bx - 12}" y="${by + 23}" text-anchor="end" font-size="19" font-weight="bold" fill="${C_TEXT}">${esc(input.d)}</text>`;
  svg += `<path d="M ${bx - 2} ${by} Q ${bx + 5} ${by + bh / 2} ${bx - 2} ${by + bh} M ${bx - 2} ${by} L ${bx + bw} ${by}" fill="none" stroke="${C_TEXT}" stroke-width="2"/>`;
  const digits = String(input.dividend).split('');
  digits.forEach((ch, i) => {
    svg += `<text x="${bx + 16 + i * 22}" y="${by + 23}" text-anchor="middle" font-size="19" font-weight="bold" fill="${C_TEXT}">${esc(ch)}</text>`;
  });

  if (mode === 'vertQRemCheck') {
    svg += `<text x="155" y="42" text-anchor="end" font-size="16" font-weight="bold" fill="${C_TEXT}">몫</text>`;
    svg += drawBoxVal(164, 22, 44, 28, input.q, false);
    svg += `<text x="155" y="76" text-anchor="end" font-size="16" font-weight="bold" fill="${C_TEXT}">나머지</text>`;
    svg += drawBoxVal(164, 56, 44, 28, input.r, false);
  } else if (input.q != null || input.r != null) {
    svg += `<text x="148" y="54" text-anchor="end" font-size="16" font-weight="bold" fill="${C_TEXT}">몫:</text>`;
    svg += drawBoxVal(154, 34, 38, 28, input.q || '㉠', false);
    svg += `<text x="202" y="54" text-anchor="middle" font-size="16" font-weight="bold" fill="${C_TEXT}">⋯</text>`;
    svg += drawBoxVal(212, 34, 34, 28, input.r || '㉡', false);
  }

  // Bottom: [확인] badge + line
  const cy = 96;
  svg += `<rect x="24" y="${cy - 16}" width="40" height="22" rx="6" fill="${C_DARK}" stroke="${C_BORDER}" stroke-width="1.4"/>`;
  svg += `<text x="44" y="${cy}" text-anchor="middle" font-size="14" font-weight="bold" fill="${C_TEXT}">확인</text>`;
  svg += `<line x1="72" y1="${cy + 4}" x2="${W - 24}" y2="${cy + 4}" stroke="${C_BORDER}" stroke-width="1.4" stroke-dasharray="3,2"/>`;
  if (input.checkLine) {
    svg += `<text x="80" y="${cy}" font-size="16" font-weight="bold" fill="${C_TEXT}">${esc(input.checkLine)}</text>`;
  }

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawDivChecke306c
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawCompareCircleE307a(input) : 두 분수 사이에 크기 비교 동그라미(㉠)가 있는 그림을 그린다.
 * - left: { w?: number, n: number, d: number }
 * - right: { w?: number, n: number, d: number }
 * - mark?: string (기본 '㉠')
 * 예시: { left: { n: 11, d: 4 }, right: { n: 13, d: 4 }, mark: '㉠' }
 */
function drawCompareCircleE307a(input) {
  const mark = input.mark || '㉠';
  const W = 280, H = 76, cy = 38;
  function fracSvg(f, cx) {
    const hasW = f.w !== undefined && f.w !== null && f.w !== '';
    const fx = hasW ? cx + 10 : cx;
    const wx = cx - 14;
    let s = '';
    if (hasW) {
      s += `<text x="${wx}" y="${cy + 6}" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${f.w}</text>`;
    }
    s += `<text x="${fx}" y="${cy - 10}" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${f.n}</text>`;
    s += `<line x1="${fx - 15}" y1="${cy}" x2="${fx + 15}" y2="${cy}" stroke="#1B3A5B" stroke-width="2"/>`;
    s += `<text x="${fx}" y="${cy + 20}" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${f.d}</text>`;
    return s;
  }
  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  out += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="12" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
  out += fracSvg(input.left, 78);
  out += `<circle cx="140" cy="${cy}" r="18" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>`;
  out += `<text x="140" y="${cy + 6}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#E2553A" text-anchor="middle">${mark}</text>`;
  out += fracSvg(input.right, 202);
  out += `</svg>`;
  return out;
}

/**
 * drawTournamentE307a(input) : 4개의 분수를 토너먼트 대진표 모양으로 비교하여 빈칸(㉠, ㉡, ㉢)에 더 큰 분수를 넣는 그림을 그린다.
 * - bottom: { w?: number, n: number, d: number }[] (길이 4)
 * - labels?: string[] (기본 ['㉠', '㉡', '㉢'] : 왼쪽 중간, 오른쪽 중간, 맨 위 순서)
 * 예시: { bottom: [{ n: 11, d: 6 }, { n: 13, d: 6 }, { n: 15, d: 6 }, { n: 10, d: 6 }], labels: ['㉠', '㉡', '㉢'] }
 */
function drawTournamentE307a(input) {
  const W = 310, H = 220;
  const labels = input.labels || ['㉠', '㉡', '㉢'];
  const bot = input.bottom;
  const xs = [44, 114, 196, 266];
  const midXs = [79, 231];
  const topX = 155;

  function drawFracInBox(f, cx, cy) {
    const hasW = f.w !== undefined && f.w !== null && f.w !== '';
    const fx = hasW ? cx + 8 : cx;
    const wx = cx - 12;
    let s = '';
    if (hasW) {
      s += `<text x="${wx}" y="${cy + 6}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${f.w}</text>`;
    }
    s += `<text x="${fx}" y="${cy - 8}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${f.n}</text>`;
    s += `<line x1="${fx - 12}" y1="${cy}" x2="${fx + 12}" y2="${cy}" stroke="#1B3A5B" stroke-width="1.8"/>`;
    s += `<text x="${fx}" y="${cy + 17}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${f.d}</text>`;
    return s;
  }

  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // 연결선 (아래 -> 중간)
  const yBotTop = 156, yMidLine1 = 143, yMidBot = 130;
  out += `<path d="M ${xs[0]} ${yBotTop} L ${xs[0]} ${yMidLine1} L ${xs[1]} ${yMidLine1} L ${xs[1]} ${yBotTop}" fill="none" stroke="#ED764B" stroke-width="2"/>`;
  out += `<line x1="${midXs[0]}" y1="${yMidLine1}" x2="${midXs[0]}" y2="${yMidBot}" stroke="#ED764B" stroke-width="2"/>`;

  out += `<path d="M ${xs[2]} ${yBotTop} L ${xs[2]} ${yMidLine1} L ${xs[3]} ${yMidLine1} L ${xs[3]} ${yBotTop}" fill="none" stroke="#ED764B" stroke-width="2"/>`;
  out += `<line x1="${midXs[1]}" y1="${yMidLine1}" x2="${midXs[1]}" y2="${yMidBot}" stroke="#ED764B" stroke-width="2"/>`;

  // 연결선 (중간 -> 위)
  const yMidTop = 80, yMidLine2 = 67, yTopBot = 54;
  out += `<path d="M ${midXs[0]} ${yMidTop} L ${midXs[0]} ${yMidLine2} L ${midXs[1]} ${yMidLine2} L ${midXs[1]} ${yMidTop}" fill="none" stroke="#ED764B" stroke-width="2"/>`;
  out += `<line x1="${topX}" y1="${yMidLine2}" x2="${topX}" y2="${yTopBot}" stroke="#ED764B" stroke-width="2"/>`;

  // 맨 위 상자 (labels[2])
  out += `<rect x="${topX - 28}" y="8" width="56" height="46" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>`;
  out += `<text x="${topX}" y="37" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A" text-anchor="middle">${labels[2]}</text>`;

  // 중간 상자 2개 (labels[0], labels[1])
  for (let i = 0; i < 2; i++) {
    const cx = midXs[i];
    out += `<rect x="${cx - 28}" y="80" width="56" height="50" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>`;
    out += `<text x="${cx}" y="111" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A" text-anchor="middle">${labels[i]}</text>`;
  }

  // 아래 분수 상자 4개
  for (let i = 0; i < 4; i++) {
    const cx = xs[i];
    out += `<rect x="${cx - 28}" y="156" width="56" height="54" rx="8" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>`;
    out += drawFracInBox(bot[i], cx, 183);
  }

  out += `</svg>`;
  return out;
}

/**
 * drawConvertCompareE307a(input) : 대분수를 가분수로, 또는 가분수를 대분수로 바꾸어 크기를 비교하는 단계 그림을 그린다.
 * - mode: 'toImproper' | 'toMixed'
 * - w: number, n: number, d: number, impN: number
 * - josa1: string ('과' 또는 '와'), josa2: string ('과' 또는 '와')
 * 예시: { mode: 'toImproper', w: 2, n: 1, d: 2, impN: 7, josa1: '와', josa2: '와' }
 */
function drawConvertCompareE307a(input) {
  const W = 336, H = 152;
  const w = input.w, n = input.n, d = input.d, impN = input.impN;
  const j1 = input.josa1 || '과', j2 = input.josa2 || '과';

  function drawFrac(num, den, cx, cy) {
    let s = `<text x="${cx}" y="${cy - 8}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${num}</text>`;
    s += `<line x1="${cx - 11}" y1="${cy}" x2="${cx + 11}" y2="${cy}" stroke="#1B3A5B" stroke-width="1.8"/>`;
    s += `<text x="${cx}" y="${cy + 16}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${den}</text>`;
    return s;
  }

  function drawMix(wh, num, den, cx, cy) {
    let s = `<text x="${cx - 12}" y="${cy + 5}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${wh}</text>`;
    s += drawFrac(num, den, cx + 6, cy);
    return s;
  }

  function drawBox(cx, cy, label, wBox, hBox) {
    const bw = wBox || 26, bh = hBox || 24;
    let s = `<rect x="${cx - bw / 2}" y="${cy - bh / 2}" width="${bw}" height="${bh}" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
    s += `<text x="${cx}" y="${cy + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#E2553A" text-anchor="middle">${label}</text>`;
    return s;
  }

  function drawArrow(x, y) {
    let s = `<line x1="${x - 7}" y1="${y}" x2="${x + 5}" y2="${y}" stroke="#ED764B" stroke-width="2.2"/>`;
    s += `<polygon points="${x + 8},${y} ${x + 1},${y - 5} ${x + 1},${y + 5}" fill="#ED764B"/>`;
    return s;
  }

  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  out += `<rect x="6" y="6" width="${W - 12}" height="${H - 12}" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;

  const y1 = 44;
  if (input.mode === 'toImproper') {
    // • w n/d -> w와 n/d -> [㉠]/d 과 n/d -> [㉡]/[㉢]
    out += `<circle cx="18" cy="${y1}" r="3" fill="#1B3A5B"/>`;
    out += drawMix(w, n, d, 42, y1);
    out += drawArrow(70, y1);
    out += `<text x="96" y="${y1 + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${w}${j1}</text>`;
    out += drawFrac(n, d, 124, y1);
    out += drawArrow(148, y1);
    // [㉠]/d
    out += drawBox(176, y1 - 14, '㉠', 26, 22);
    out += `<line x1="162" y1="${y1 + 1}" x2="190" y2="${y1 + 1}" stroke="#1B3A5B" stroke-width="1.8"/>`;
    out += `<text x="176" y="${y1 + 18}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${d}</text>`;
    out += `<text x="202" y="${y1 + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${j2}</text>`;
    out += drawFrac(n, d, 224, y1);
    out += drawArrow(248, y1);
    // [㉡]/[㉢]
    out += drawBox(282, y1 - 14, '㉡', 28, 22);
    out += `<line x1="266" y1="${y1 + 1}" x2="298" y2="${y1 + 1}" stroke="#1B3A5B" stroke-width="1.8"/>`;
    out += drawBox(282, y1 + 15, '㉢', 28, 22);

    // 둘째 줄: -> w n/d (㉣) impN/d
    const y2 = 110;
    out += drawArrow(62, y2);
    out += drawMix(w, n, d, 100, y2);
    out += `<circle cx="144" cy="${y2}" r="15" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
    out += `<text x="144" y="${y2 + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#E2553A" text-anchor="middle">㉣</text>`;
    out += drawFrac(impN, d, 184, y2);
  } else {
    // mode === 'toMixed'
    // • impN/d -> [㉠]/d 과 rem/d -> [㉡]과 rem/d -> [㉢] [㉣]/d
    const rem = impN % d;
    out += `<circle cx="16" cy="${y1}" r="3" fill="#1B3A5B"/>`;
    out += drawFrac(impN, d, 36, y1);
    out += drawArrow(60, y1);
    // [㉠]/d
    out += drawBox(86, y1 - 14, '㉠', 26, 22);
    out += `<line x1="72" y1="${y1 + 1}" x2="100" y2="${y1 + 1}" stroke="#1B3A5B" stroke-width="1.8"/>`;
    out += `<text x="86" y="${y1 + 18}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${d}</text>`;
    out += `<text x="111" y="${y1 + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${j1}</text>`;
    out += drawFrac(rem, d, 131, y1);
    out += drawArrow(153, y1);
    // [㉡]과 rem/d
    out += drawBox(178, y1, '㉡', 24, 24);
    out += `<text x="199" y="${y1 + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${j2}</text>`;
    out += drawFrac(rem, d, 220, y1);
    out += drawArrow(243, y1);
    // [㉢] [㉣]/d
    out += drawBox(270, y1, '㉢', 24, 24);
    out += drawBox(302, y1 - 14, '㉣', 26, 22);
    out += `<line x1="288" y1="${y1 + 1}" x2="316" y2="${y1 + 1}" stroke="#1B3A5B" stroke-width="1.8"/>`;
    out += `<text x="302" y="${y1 + 18}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${d}</text>`;

    // 둘째 줄: -> w n/d (㉤) impN/d
    const y2 = 110;
    out += drawArrow(62, y2);
    out += drawMix(w, n, d, 100, y2);
    out += `<circle cx="144" cy="${y2}" r="15" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
    out += `<text x="144" y="${y2 + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#E2553A" text-anchor="middle">㉤</text>`;
    out += drawFrac(impN, d, 184, y2);
  }

  out += `</svg>`;
  return out;
}

const NEW_TOOLS = {
  drawCompareCircleE307a: function (input) { return drawCompareCircleE307a(input); },
  drawTournamentE307a: function (input) { return drawTournamentE307a(input); },
  drawConvertCompareE307a: function (input) { return drawConvertCompareE307a(input); }
};


Object.assign(WS,NEW_TOOLS);}
{
function escE401A(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function drawBlankBoxE401A(x, y, w, h, label) {
  const isSq = label === '□' || label === '';
  let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
  if (!isSq) {
    out += `<text x="${x + w / 2}" y="${y + h / 2 + 5.5}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#E2553A" text-anchor="middle">${escE401A(label)}</text>`;
  }
  return out;
}

/**
 * drawPlaceBracketE401A(input) : 자릿값 개수 목록을 오른쪽 괄호로 묶어 빈칸(□)으로 연결하는 그림
 * 필드: { lines: string[], joinText?: string, blank?: string }
 * 예시: { "lines": ["10000이 2개", "1000이 5개", "100이 7개", "10이 4개", "1이 9개"], "joinText": "이면", "blank": "□" }
 */
function drawPlaceBracketE401A(input) {
  const lines = input.lines || [];
  const joinText = input.joinText || '이면';
  const blank = input.blank || '□';
  const rowH = 26;
  const padY = 14;
  const H = Math.max(90, padY * 2 + lines.length * rowH);
  const W = 310;
  const textX = 128;
  const brkX1 = 136;
  const brkX2 = 148;
  const topY = padY + 12;
  const botY = padY + (lines.length - 1) * rowH + 12;
  const midY = (topY + botY) / 2;

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<rect x="8" y="6" width="${W - 16}" height="${H - 12}" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;

  for (let i = 0; i < lines.length; i++) {
    const y = padY + i * rowH + 12;
    svg += `<text x="${textX}" y="${y + 5}" font-family="sans-serif" font-size="15.5" font-weight="bold" fill="#1B3A5B" text-anchor="end">${escE401A(lines[i])}</text>`;
    svg += `<line x1="${brkX1}" y1="${y}" x2="${brkX2}" y2="${y}" stroke="#176E5C" stroke-width="1.6"/>`;
  }
  svg += `<line x1="${brkX2}" y1="${topY}" x2="${brkX2}" y2="${botY}" stroke="#176E5C" stroke-width="1.6"/>`;
  svg += `<line x1="${brkX2}" y1="${midY}" x2="${brkX2 + 10}" y2="${midY}" stroke="#176E5C" stroke-width="1.6"/>`;
  svg += `<text x="${brkX2 + 30}" y="${midY + 5.5}" font-family="sans-serif" font-size="15.5" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${escE401A(joinText)}</text>`;
  svg += drawBlankBoxE401A(brkX2 + 52, midY - 17, 94, 34, blank);
  svg += `</svg>`;
  return svg;
}

/**
 * drawPairPillE401A(input) : 두 둥근 상자를 가로 또는 세로 선으로 연결한 그림 (수 쓰기·읽기 짝)
 * 필드: { dir?: 'h'|'v', first: string, second: string, firstBlank?: boolean, secondBlank?: boolean, fontSize?: number }
 * 예시: { "dir": "h", "first": "43125", "second": "□", "secondBlank": true }
 */
function drawPairPillE401A(input) {
  const dir = input.dir || 'h';
  const first = input.first !== undefined ? String(input.first) : '';
  const second = input.second !== undefined ? String(input.second) : '';
  const fb = !!input.firstBlank;
  const sb = !!input.secondBlank;
  const fs = input.fontSize || 15.5;

  if (dir === 'h') {
    const W = 336, H = 64;
    const w1 = fb ? 96 : Math.min(115, Math.max(88, first.length * 12 + 24));
    const x1 = 10, y = 13, h = 38;
    const x2 = x1 + w1 + 18;
    const w2 = W - x2 - 10;
    let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<line x1="${x1 + w1}" y1="${y + h / 2}" x2="${x2}" y2="${y + h / 2}" stroke="#ED764B" stroke-width="2.2"/>`;
    if (fb) {
      svg += drawBlankBoxE401A(x1, y, w1, h, first);
    } else {
      svg += `<rect x="${x1}" y="${y}" width="${w1}" height="${h}" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
      svg += `<text x="${x1 + w1 / 2}" y="${y + h / 2 + 5.5}" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${escE401A(first)}</text>`;
    }
    if (sb) {
      svg += drawBlankBoxE401A(x2, y, w2, h, second);
    } else {
      svg += `<rect x="${x2}" y="${y}" width="${w2}" height="${h}" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
      svg += `<text x="${x2 + w2 / 2}" y="${y + h / 2 + 5.5}" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${escE401A(second)}</text>`;
    }
    svg += `</svg>`;
    return svg;
  } else {
    const W = 336, H = 106;
    const h = 36;
    const w1 = input.wideTop ? 316 : 168;
    const w2 = 316;
    const x1 = (W - w1) / 2, y1 = 10;
    const x2 = (W - w2) / 2, y2 = 58;
    let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<line x1="${W / 2}" y1="${y1 + h}" x2="${W / 2}" y2="${y2}" stroke="#ED764B" stroke-width="2.2"/>`;
    if (fb) {
      svg += drawBlankBoxE401A(x1, y1, w1, h, first);
    } else {
      svg += `<rect x="${x1}" y="${y1}" width="${w1}" height="${h}" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
      svg += `<text x="${W / 2}" y="${y1 + h / 2 + 5.5}" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${escE401A(first)}</text>`;
    }
    if (sb) {
      svg += drawBlankBoxE401A(x2, y2, w2, h, second);
    } else {
      svg += `<rect x="${x2}" y="${y2}" width="${w2}" height="${h}" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
      svg += `<text x="${W / 2}" y="${y2 + h / 2 + 5.5}" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${escE401A(second)}</text>`;
    }
    svg += `</svg>`;
    return svg;
  }
}

/**
 * drawWriteReadCardE401A(input) : 위쪽 조건/수 상자와 아래쪽 쓰기( ) / 읽기( ) 빈칸 줄을 그리는 도구
 * 필드: { title: string, rows: [{ label: string, blank: string }] }
 * 예시: { "title": "만이 7921개인 수", "rows": [{ "label": "쓰기", "blank": "㉠" }, { "label": "읽기", "blank": "㉡" }] }
 */
function drawWriteReadCardE401A(input) {
  const title = input.title || '';
  const rows = input.rows || [];
  const W = 336;
  const H = 56 + rows.length * 38;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<rect x="12" y="10" width="${W - 24}" height="36" rx="6" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>`;
  const tFs = title.length > 22 ? 14.5 : 15.5;
  svg += `<text x="${W / 2}" y="33.5" font-family="sans-serif" font-size="${tFs}" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${escE401A(title)}</text>`;

  for (let i = 0; i < rows.length; i++) {
    const y = 54 + i * 38;
    const r = rows[i];
    svg += `<text x="34" y="${y + 22}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">${escE401A(r.label)} (</text>`;
    svg += drawBlankBoxE401A(92, y + 2, 200, 30, r.blank || '□');
    svg += `<text x="302" y="${y + 22}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">)</text>`;
  }
  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawPlaceBracketE401A: function (input) { return drawPlaceBracketE401A(input); },
  drawPairPillE401A: function (input) { return drawPairPillE401A(input); },
  drawWriteReadCardE401A: function (input) { return drawWriteReadCardE401A(input); }
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawMulPrinciplee403a(input)
 * (몇백)×(몇십), (세 자리 수)×(몇십)의 원리 도식 및 2단 연산 흐름을 그린다.
 * 필드:
 *  - mode: 'zeroBottom' | 'zeroTop' | 'scale10_1' | 'scale10_2' | 'doubleFlow'
 *  - a: 첫째 수(또는 자릿수), b: 둘째 수(또는 자릿수), c?: 셋째 수
 *  - blanks: 빈칸 기호 배열 (예: ['㉠','㉡'] 또는 ['□'])
 * 예시: { mode: 'zeroBottom', a: 2, b: 8, blanks: ['㉠','㉡'] }
 */
function drawMulPrinciplee403a(input) {
  const mode = input.mode || 'zeroBottom';
  const a = input.a, b = input.b, c = input.c;
  const B = input.blanks || ['□', '□'];

  function box(x, y, w, h, label, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + (fill || '#D9F0E9') + '" stroke="#176E5C" stroke-width="1.8"/>' +
      (label ? '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">' + label + '</text>' : '');
  }

  if (mode === 'zeroBottom') {
    const W = 280, H = 135;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<text x="36" y="42" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + a + '</text>';
    s += '<text x="56" y="42" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">00</text>';
    s += '<text x="80" y="42" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">×</text>';
    s += '<text x="102" y="42" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + b + '</text>';
    s += '<text x="116" y="42" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">0</text>';
    s += '<text x="136" y="42" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">=</text>';
    s += box(150, 18, 46, 32, B[0]);
    s += '<text x="220" y="42" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">000</text>';

    s += '<line x1="30" y1="48" x2="42" y2="48" stroke="#ED764B" stroke-width="2"/>';
    s += '<line x1="96" y1="48" x2="108" y2="48" stroke="#ED764B" stroke-width="2"/>';
    s += '<path d="M 36 48 L 36 64 L 102 64 L 102 48" fill="none" stroke="#ED764B" stroke-width="1.8"/>';
    s += '<line x1="69" y1="64" x2="69" y2="82" stroke="#ED764B" stroke-width="1.8"/>';
    s += '<path d="M 140 100 L 173 100 L 173 55" fill="none" stroke="#ED764B" stroke-width="1.8"/>';
    s += '<polygon points="173,50 169,58 177,58" fill="#ED764B"/>';

    s += '<text x="82" y="106" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B">' + a + ' × ' + b + ' =</text>';
    s += box(122, 84, 46, 32, B[1]);
    s += '</svg>';
    return s;
  }

  if (mode === 'zeroTop') {
    const W = 280, H = 135;
    const p = a * b;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<text x="92" y="34" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">0이</text>';
    s += box(114, 12, 42, 30, B[0]);
    s += '<text x="169" y="34" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">개</text>';

    s += '<path d="M 55 72 L 55 56 L 210 56 L 210 70" fill="none" stroke="#ED764B" stroke-width="1.8"/>';
    s += '<line x1="115" y1="72" x2="115" y2="56" stroke="#ED764B" stroke-width="1.8"/>';
    s += '<line x1="135" y1="42" x2="135" y2="56" stroke="#ED764B" stroke-width="1.8"/>';
    s += '<polygon points="210,74 206,66 214,66" fill="#ED764B"/>';
    s += '<line x1="44" y1="72" x2="66" y2="72" stroke="#ED764B" stroke-width="2"/>';
    s += '<line x1="108" y1="72" x2="122" y2="72" stroke="#ED764B" stroke-width="2"/>';

    s += '<text x="34" y="96" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + a + '</text>';
    s += '<text x="55" y="96" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">00</text>';
    s += '<text x="79" y="96" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">×</text>';
    s += '<text x="101" y="96" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + b + '</text>';
    s += '<text x="115" y="96" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">0</text>';
    s += '<text x="136" y="96" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">=</text>';
    s += '<text x="164" y="96" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + p + '</text>';
    s += box(184, 74, 56, 32, B[1]);
    s += '</svg>';
    return s;
  }

  if (mode === 'scale10_1') {
    const W = 330, H = 70;
    const p1 = a * b;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<text x="75" y="42" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">' + a + ' × ' + b + ' = ' + p1 + '</text>';
    s += '<path d="M 142 36 L 158 36" stroke="#ED764B" stroke-width="3"/>';
    s += '<polygon points="163,36 154,30 154,42" fill="#ED764B"/>';
    s += '<text x="212" y="42" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">' + a + ' × ' + (b * 10) + ' =</text>';
    s += box(258, 19, 62, 34, B[0]);
    s += '</svg>';
    return s;
  }

  if (mode === 'scale10_2') {
    const W = 340, H = 70;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<text x="48" y="42" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">' + a + ' × ' + b + ' =</text>';
    s += box(88, 19, 54, 34, B[0]);
    s += '<path d="M 148 36 L 162 36" stroke="#ED764B" stroke-width="3"/>';
    s += '<polygon points="167,36 158,30 158,42" fill="#ED764B"/>';
    s += '<text x="218" y="42" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">' + a + ' × ' + (b * 10) + ' =</text>';
    s += box(266, 19, 64, 34, B[1]);
    s += '</svg>';
    return s;
  }

  if (mode === 'doubleFlow') {
    const W = 330, H = 96;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect x="14" y="44" width="76" height="38" rx="8" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="52" y="69" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">' + a + '</text>';

    s += '<rect x="127" y="44" width="76" height="38" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="165" y="69" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">' + B[0] + '</text>';

    s += '<rect x="240" y="44" width="76" height="38" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="278" y="69" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">' + B[1] + '</text>';

    s += '<path d="M 52 44 Q 108 4 160 40" fill="none" stroke="#ED764B" stroke-width="2.2"/>';
    s += '<polygon points="164,43 155,41 160,34" fill="#ED764B"/>';
    s += '<rect x="82" y="10" width="52" height="24" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
    s += '<text x="108" y="27" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">×' + b + '</text>';

    s += '<path d="M 168 44 Q 222 4 273 40" fill="none" stroke="#ED764B" stroke-width="2.2"/>';
    s += '<polygon points="277,43 268,41 273,34" fill="#ED764B"/>';
    s += '<rect x="195" y="10" width="54" height="24" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
    s += '<text x="222" y="27" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">×' + c + '</text>';

    s += '</svg>';
    return s;
  }
  return '';
}

const NEW_TOOLS = {
  drawMulPrinciplee403a: function (input) { return drawMulPrinciplee403a(input); }
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawStepMulE403b(input) : 2단계 연속 곱셈 화살표 도식을 그린다.
 * - 필드: start(시작 수), op1(첫째 연산, 예:'× 5'), mid(가운데 칸, 예:'㉠'), op2(둘째 연산, 예:'× 25'), end(끝 칸, 예:'㉡')
 * - 예시: { start: 182, op1: '× 5', mid: '㉠', op2: '× 25', end: '㉡' }
 */
function drawStepMulE403b(input) {
  const start = String(input.start != null ? input.start : '');
  const op1 = String(input.op1 || '');
  const mid = String(input.mid != null ? input.mid : '');
  const op2 = String(input.op2 || '');
  const end = String(input.end != null ? input.end : '');
  return [
    '<svg viewBox="0 0 330 100" width="330" height="100" xmlns="http://www.w3.org/2000/svg">',
    '<rect x="12" y="48" width="84" height="38" rx="8" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>',
    '<text x="54" y="73" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">' + start + '</text>',
    '<rect x="123" y="48" width="84" height="38" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>',
    '<text x="165" y="73" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">' + mid + '</text>',
    '<rect x="234" y="48" width="84" height="38" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>',
    '<text x="276" y="73" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">' + end + '</text>',
    '<path d="M 54 48 Q 109 8 159 44" fill="none" stroke="#ED764B" stroke-width="2.5"/>',
    '<polygon points="163,47 153,45 159,38" fill="#ED764B"/>',
    '<rect x="81" y="10" width="56" height="24" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>',
    '<text x="109" y="27" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">' + op1 + '</text>',
    '<path d="M 168 48 Q 220 8 270 44" fill="none" stroke="#ED764B" stroke-width="2.5"/>',
    '<polygon points="274,47 264,45 270,38" fill="#ED764B"/>',
    '<rect x="192" y="10" width="56" height="24" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>',
    '<text x="220" y="27" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">' + op2 + '</text>',
    '</svg>'
  ].join('');
}

const NEW_TOOLS = {
  drawStepMulE403b: drawStepMulE403b
};


Object.assign(WS,NEW_TOOLS);}
{
function escE403c(s) {
  return String(s === undefined || s === null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * drawWheelReme403c(input) : 가운데 수를 안쪽 원의 4개 수로 나누어 바깥 원에 몫을, 모서리 상자에 나머지를 쓰는 나눗셈 원판을 그린다.
 * 필드: center (가운데 수), inner (길이 4 배열: [좌상, 우상, 우하, 좌하]), outer (길이 4 배열: 몫), rem (길이 4 배열: 나머지)
 * 예시: { center: 85, inner: [21, 36, 16, 42], outer: ['㉠', 2, 5, 2], rem: ['㉡', 13, 5, 1] }
 */
function drawWheelReme403c(input) {
  const center = input.center;
  const inner = input.inner || [21, 36, 16, 42];
  const outer = input.outer || ['', '', '', ''];
  const rem = input.rem || ['', '', '', ''];
  const W = 320, H = 250, cx = 160, cy = 125;
  const rOut = 78, rIn = 46, rDia = 21;

  const inPos = [
    [cx - 21, cy - 21],
    [cx + 21, cy - 21],
    [cx + 21, cy + 21],
    [cx - 21, cy + 21]
  ];
  const outPos = [
    [cx - 44, cy - 44],
    [cx + 44, cy - 44],
    [cx + 44, cy + 44],
    [cx - 44, cy + 44]
  ];
  const arrows = [
    [cx - 57, cy - 57, cx - 72, cy - 72],
    [cx + 57, cy - 57, cx + 72, cy - 72],
    [cx + 57, cy + 57, cx + 72, cy + 72],
    [cx - 57, cy + 57, cx - 72, cy + 72]
  ];
  const boxes = [
    [22, 16, 56, 34],
    [242, 16, 56, 34],
    [242, 200, 56, 34],
    [22, 200, 56, 34]
  ];

  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<circle cx="${cx}" cy="${cy}" r="${rOut}" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>`;
  s += `<path d="M ${cx} ${cy} L ${cx - rIn} ${cy} A ${rIn} ${rIn} 0 0 1 ${cx} ${cy - rIn} Z" fill="#D9F0E9"/>`;
  s += `<path d="M ${cx} ${cy} L ${cx} ${cy - rIn} A ${rIn} ${rIn} 0 0 1 ${cx + rIn} ${cy} Z" fill="#AEDDCF"/>`;
  s += `<path d="M ${cx} ${cy} L ${cx + rIn} ${cy} A ${rIn} ${rIn} 0 0 1 ${cx} ${cy + rIn} Z" fill="#D9F0E9"/>`;
  s += `<path d="M ${cx} ${cy} L ${cx} ${cy + rIn} A ${rIn} ${rIn} 0 0 1 ${cx - rIn} ${cy} Z" fill="#AEDDCF"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${rIn}" fill="none" stroke="#176E5C" stroke-width="1.8"/>`;
  s += `<line x1="${cx - rOut}" y1="${cy}" x2="${cx + rOut}" y2="${cy}" stroke="#176E5C" stroke-width="1.6"/>`;
  s += `<line x1="${cx}" y1="${cy - rOut}" x2="${cx}" y2="${cy + rOut}" stroke="#176E5C" stroke-width="1.6"/>`;
  s += `<polygon points="${cx},${cy - rDia} ${cx + rDia},${cy} ${cx},${cy + rDia} ${cx - rDia},${cy}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>`;
  s += `<text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">${escE403c(center)}</text>`;

  for (let i = 0; i < 4; i++) {
    s += `<text x="${inPos[i][0]}" y="${inPos[i][1] + 6}" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">${escE403c(inner[i])}</text>`;
    const ov = String(outer[i]);
    const oCol = /[㉠㉡㉢㉣□]/.test(ov) ? '#E2553A' : '#1B3A5B';
    s += `<text x="${outPos[i][0]}" y="${outPos[i][1] + 6}" text-anchor="middle" font-size="16" font-weight="bold" fill="${oCol}">${escE403c(ov)}</text>`;

    const [x1, y1, x2, y2] = arrows[i];
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len;
    const px = -uy, py = ux;
    const hx1 = x2 - ux * 8 + px * 5, hy1 = y2 - uy * 8 + py * 5;
    const hx2 = x2 - ux * 8 - px * 5, hy2 = y2 - uy * 8 - py * 5;
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ED764B" stroke-width="2.5" stroke-linecap="round"/>`;
    s += `<polyline points="${hx1.toFixed(1)},${hy1.toFixed(1)} ${x2},${y2} ${hx2.toFixed(1)},${hy2.toFixed(1)}" fill="none" stroke="#ED764B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;

    const [bx, by, bw, bh] = boxes[i];
    const rv = String(rem[i]);
    const rCol = /[㉠㉡㉢㉣□]/.test(rv) ? '#E2553A' : '#1B3A5B';
    s += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
    s += `<text x="${bx + bw / 2}" y="${by + bh / 2 + 6}" text-anchor="middle" font-size="16" font-weight="bold" fill="${rCol}">${escE403c(rv)}</text>`;
  }

  s += `</svg>`;
  return s;
}

/**
 * drawSplitDivTablee403c(input) : 위쪽에 연산 화살표가 있고 왼쪽 두 수를 가운데 수로 나눈 몫을 오른쪽 두 칸에 쓰는 표를 그린다.
 * 필드: top (왼쪽 위 수), bot (왼쪽 아래 수), div (가운데 나누는 수), topAns (오른쪽 위 칸), botAns (오른쪽 아래 칸), op (연산 기호, 기본 '÷')
 * 예시: { top: 408, bot: 884, div: 17, topAns: '㉠', botAns: '㉡' }
 */
function drawSplitDivTablee403c(input) {
  const top = input.top;
  const bot = input.bot;
  const div = input.div;
  const topAns = input.topAns !== undefined ? input.topAns : '㉠';
  const botAns = input.botAns !== undefined ? input.botAns : '㉡';
  const op = input.op || '÷';
  const W = 280, H = 175;
  const tx = 25, ty = 46, cw = 76, ch = 56;

  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<line x1="${tx + 12}" y1="22" x2="${tx + cw * 2 - 14}" y2="22" stroke="#AEDDCF" stroke-width="6" stroke-linecap="round"/>`;
  s += `<polygon points="${tx + cw * 2 - 4},22 ${tx + cw * 2 - 18},14 ${tx + cw * 2 - 18},30" fill="#AEDDCF"/>`;
  s += `<circle cx="${tx + cw}" cy="22" r="13" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>`;
  s += `<text x="${tx + cw}" y="28" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">${escE403c(op)}</text>`;

  s += `<rect x="${tx}" y="${ty}" width="${cw}" height="${ch}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
  s += `<rect x="${tx}" y="${ty + ch}" width="${cw}" height="${ch}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
  s += `<rect x="${tx + cw}" y="${ty}" width="${cw}" height="${ch * 2}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.6"/>`;
  s += `<rect x="${tx + cw * 2}" y="${ty}" width="${cw}" height="${ch}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>`;
  s += `<rect x="${tx + cw * 2}" y="${ty + ch}" width="${cw}" height="${ch}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>`;

  s += `<text x="${tx + cw / 2}" y="${ty + ch / 2 + 6}" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">${escE403c(top)}</text>`;
  s += `<text x="${tx + cw / 2}" y="${ty + ch * 1.5 + 6}" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">${escE403c(bot)}</text>`;
  s += `<text x="${tx + cw * 1.5}" y="${ty + ch + 6}" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">${escE403c(div)}</text>`;

  const c1 = /[㉠㉡㉢㉣□]/.test(String(topAns)) ? '#E2553A' : '#1B3A5B';
  const c2 = /[㉠㉡㉢㉣□]/.test(String(botAns)) ? '#E2553A' : '#1B3A5B';
  s += `<text x="${tx + cw * 2.5}" y="${ty + ch / 2 + 6}" text-anchor="middle" font-size="17" font-weight="bold" fill="${c1}">${escE403c(topAns)}</text>`;
  s += `<text x="${tx + cw * 2.5}" y="${ty + ch * 1.5 + 6}" text-anchor="middle" font-size="17" font-weight="bold" fill="${c2}">${escE403c(botAns)}</text>`;

  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawWheelReme403c,
  drawSplitDivTablee403c
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawDivOrderBoxese403d(input) : 3개의 나눗셈 식 상자와 그 아래에 번호를 써넣는 빈칸 상자를 그린다.
 * 필드: exprs(식 문자열 3개 배열), blanks(아래 상자 표시 문자열 3개 배열)
 * 예시: { exprs: ["368 ÷ 14", "648 ÷ 25", "614 ÷ 32"], blanks: ["㉠", "㉡", "㉢"] }
 */
function drawDivOrderBoxese403d(input) {
  const exprs = input.exprs || [];
  const blanks = input.blanks || ["㉠", "㉡", "㉢"];
  const W = 330, H = 96;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  const xs = [10, 118, 226];
  for (let i = 0; i < 3; i++) {
    const x = xs[i];
    s += `<rect x="${x}" y="10" width="94" height="36" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="${x + 47}" y="34" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${exprs[i] || ""}</text>`;
    const b = blanks[i] || "";
    const isBlank = b === "□" || /[㉠-㉭]/.test(b);
    s += `<rect x="${x + 31}" y="54" width="32" height="32" rx="4" fill="#FFFFFF" stroke="${isBlank ? '#E2553A' : '#176E5C'}" stroke-width="1.8"/>`;
    if (b && b !== "□") {
      s += `<text x="${x + 47}" y="76" font-family="sans-serif" font-size="16" font-weight="bold" fill="#E2553A" text-anchor="middle">${b}</text>`;
    }
  }
  s += `</svg>`;
  return s;
}

/**
 * drawCrossDivGride403d(input) : 가로·세로 방향으로 나누어 몫은 사각형 칸에, 나머지는 타원 칸에 적는 2x2 나눗셈 표를 그린다.
 * 필드: cells([[a,b],[c,d]]), hQ([위몫,아래몫]), hR([위나머지,아래나머지]), vQ([왼몫,오른몫]), vR([왼나머지,오른나머지])
 * 예시: { cells: [[854, 65], [54, 12]], hQ: ["㉠", "14"], hR: ["㉡", "6"], vQ: ["15", "5"], vR: ["44", "5"] }
 */
function drawCrossDivGride403d(input) {
  const cells = input.cells || [[854, 65], [54, 12]];
  const hQ = input.hQ || ["", ""];
  const hR = input.hR || ["", ""];
  const vQ = input.vQ || ["", ""];
  const vR = input.vR || ["", ""];
  const W = 310, H = 225;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // 상단 가로 화살표와 ÷
  s += `<line x1="58" y1="22" x2="155" y2="22" stroke="#ED764B" stroke-width="3"/>`;
  s += `<polygon points="152,16 164,22 152,28" fill="#ED764B"/>`;
  s += `<circle cx="108" cy="22" r="11" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<text x="108" y="27" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">÷</text>`;

  // 좌측 세로 화살표와 ÷
  s += `<line x1="26" y1="52" x2="26" y2="120" stroke="#ED764B" stroke-width="3"/>`;
  s += `<polygon points="20,117 26,129 32,117" fill="#ED764B"/>`;
  s += `<circle cx="26" cy="85" r="11" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<text x="26" y="90" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">÷</text>`;

  const x0 = 50, y0 = 42, cw = 58, ch = 42;
  // 2x2 수 칸
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const x = x0 + c * cw, y = y0 + r * ch;
      s += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
      s += `<text x="${x + cw / 2}" y="${y + 27}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${cells[r][c]}</text>`;
    }
  }

  function drawVal(val, cx, cy) {
    if (!val || val === "□") return "";
    const isSym = /[㉠-㉭]/.test(String(val));
    const col = isSym ? "#E2553A" : "#1B3A5B";
    return `<text x="${cx}" y="${cy}" font-family="sans-serif" font-size="16" font-weight="bold" fill="${col}" text-anchor="middle">${val}</text>`;
  }

  // 오른쪽 몫(사각형) + 나머지(타원)
  for (let r = 0; r < 2; r++) {
    const qx = x0 + 2 * cw, qy = y0 + r * ch;
    const isHQS = hQ[r] === "□" || /[㉠-㉭]/.test(String(hQ[r]));
    s += `<rect x="${qx}" y="${qy}" width="${cw}" height="${ch}" fill="#FFFFFF" stroke="${isHQS ? '#E2553A' : '#176E5C'}" stroke-width="1.5"/>`;
    s += drawVal(hQ[r], qx + cw / 2, qy + 27);

    const rx = qx + cw + 38, ry = qy + ch / 2;
    const isHRS = hR[r] === "□" || /[㉠-㉭]/.test(String(hR[r]));
    s += `<line x1="${qx + cw}" y1="${ry}" x2="${rx - 26}" y2="${ry}" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<ellipse cx="${rx}" cy="${ry}" rx="26" ry="18" fill="#FFFFFF" stroke="${isHRS ? '#E2553A' : '#176E5C'}" stroke-width="1.5"/>`;
    s += drawVal(hR[r], rx, ry + 6);
  }

  // 아래쪽 몫(사각형) + 나머지(타원)
  for (let c = 0; c < 2; c++) {
    const qx = x0 + c * cw, qy = y0 + 2 * ch;
    const isVQS = vQ[c] === "□" || /[㉠-㉭]/.test(String(vQ[c]));
    s += `<rect x="${qx}" y="${qy}" width="${cw}" height="${ch}" fill="#FFFFFF" stroke="${isVQS ? '#E2553A' : '#176E5C'}" stroke-width="1.5"/>`;
    s += drawVal(vQ[c], qx + cw / 2, qy + 27);

    const rx = qx + cw / 2, ry = qy + ch + 30;
    const isVRS = vR[c] === "□" || /[㉠-㉭]/.test(String(vR[c]));
    s += `<line x1="${rx}" y1="${qy + ch}" x2="${rx}" y2="${ry - 18}" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<ellipse cx="${rx}" cy="${ry}" rx="26" ry="18" fill="#FFFFFF" stroke="${isVRS ? '#E2553A' : '#176E5C'}" stroke-width="1.5"/>`;
    s += drawVal(vR[c], rx, ry + 6);
  }

  s += `</svg>`;
  return s;
}

/**
 * drawDivCheckRowe403d(input) : 나눗셈 가로식(A ÷ B = [몫] … [나머지])과 아래의 검산식(검산 B × [몫] + [나머지] = [나누어지는 수])을 그린다.
 * 필드: dividend(나누어지는 수), divisor(나누는 수), q(몫 칸), r(나머지 칸), cq(검산 몫 칸), cr(검산 나머지 칸), cdiv(검산 결과 칸)
 * 예시: { dividend: 244, divisor: 17, q: "㉠", r: "㉡", cq: "㉠", cr: "㉡", cdiv: "㉢" }
 */
function drawDivCheckRowe403d(input) {
  const dividend = input.dividend;
  const divisor = input.divisor;
  const q = input.q || "㉠";
  const r = input.r || "㉡";
  const cq = input.cq || "㉠";
  const cr = input.cr || "㉡";
  const cdiv = input.cdiv || "㉢";
  const W = 330, H = 98;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  function box(x, y, w, h, val) {
    const isSym = val === "□" || /[㉠-㉭]/.test(String(val));
    let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#FFFFFF" stroke="${isSym ? '#E2553A' : '#176E5C'}" stroke-width="1.6"/>`;
    if (val && val !== "□") {
      out += `<text x="${x + w / 2}" y="${y + h / 2 + 6}" font-family="sans-serif" font-size="16" font-weight="bold" fill="${isSym ? '#E2553A' : '#1B3A5B'}" text-anchor="middle">${val}</text>`;
    }
    return out;
  }

  // 첫 줄: 244 ÷ 17 = [q] … [r]
  s += `<text x="16" y="32" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">${dividend} ÷ ${divisor} =</text>`;
  s += box(132, 10, 42, 30, q);
  s += `<text x="184" y="32" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">…</text>`;
  s += box(206, 10, 42, 30, r);

  // 둘째 줄: [검산] 17 × [cq] + [cr] = [cdiv]
  s += `<rect x="16" y="57" width="38" height="24" rx="5" fill="#ED764B"/>`;
  s += `<text x="35" y="74" font-family="sans-serif" font-size="14" font-weight="bold" fill="#FFFFFF" text-anchor="middle">검산</text>`;
  s += `<text x="64" y="76" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">${divisor} ×</text>`;
  s += box(112, 54, 42, 30, cq);
  s += `<text x="162" y="76" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">+</text>`;
  s += box(180, 54, 42, 30, cr);
  s += `<text x="230" y="76" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">=</text>`;
  s += box(248, 54, 54, 30, cdiv);

  s += `</svg>`;
  return s;
}

/**
 * drawWheelDivReme403d(input) : 가운데 마름모 안의 수를 안쪽 원의 4개 수로 나누어 몫은 큰 원의 빈칸에, 나머지는 바깥 둥근 사각형에 적는 도식을 그린다.
 * 필드: center(가운데 세 자리 수), divisors([좌상,우상,좌하,우하]), quotients([좌상,우상,좌하,우하]), remainders([좌상,우상,좌하,우하])
 * 예시: { center: 708, divisors: [63, 29, 55, 34], quotients: ["㉠", "24", "12", "20"], remainders: ["㉡", "12", "48", "28"] }
 */
function drawWheelDivReme403d(input) {
  const center = input.center;
  const d = input.divisors || [63, 29, 55, 34];
  const q = input.quotients || ["", "", "", ""];
  const r = input.remainders || ["", "", "", ""];
  const W = 320, H = 230;
  const cx = 160, cy = 115, R1 = 80, R2 = 48;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // 큰 원과 안쪽 원, 십자선
  s += `<circle cx="${cx}" cy="${cy}" r="${R1}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${R2}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<line x1="${cx - R1}" y1="${cy}" x2="${cx + R1}" y2="${cy}" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<line x1="${cx}" y1="${cy - R1}" x2="${cx}" y2="${cy + R1}" stroke="#176E5C" stroke-width="1.5"/>`;

  // 가운데 마름모
  s += `<polygon points="${cx},${cy - 24} ${cx + 28},${cy} ${cx},${cy + 24} ${cx - 28},${cy}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<text x="${cx}" y="${cy + 6}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${center}</text>`;

  // 안쪽 4개 나누는 수 (좌상, 우상, 좌하, 우하)
  const dPos = [
    [cx - 22, cy - 16],
    [cx + 22, cy - 16],
    [cx - 22, cy + 26],
    [cx + 22, cy + 26]
  ];
  for (let i = 0; i < 4; i++) {
    s += `<text x="${dPos[i][0]}" y="${dPos[i][1]}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${d[i]}</text>`;
  }

  // 큰 원의 4개 몫
  const qPos = [
    [cx - 44, cy - 38],
    [cx + 44, cy - 38],
    [cx - 44, cy + 49],
    [cx + 44, cy + 49]
  ];
  for (let i = 0; i < 4; i++) {
    const val = q[i];
    if (val && val !== "□") {
      const isSym = /[㉠-㉭]/.test(String(val));
      s += `<text x="${qPos[i][0]}" y="${qPos[i][1]}" font-family="sans-serif" font-size="16" font-weight="bold" fill="${isSym ? '#E2553A' : '#1B3A5B'}" text-anchor="middle">${val}</text>`;
    }
  }

  // 네 모서리 화살표와 나머지 상자
  const arrows = [
    [cx - 58, cy - 58, cx - 72, cy - 72],
    [cx + 58, cy - 58, cx + 72, cy - 72],
    [cx - 58, cy + 58, cx - 72, cy + 72],
    [cx + 58, cy + 58, cx + 72, cy + 72]
  ];
  const rBoxes = [
    [16, 12],
    [252, 12],
    [16, 184],
    [252, 184]
  ];
  for (let i = 0; i < 4; i++) {
    const [x1, y1, x2, y2] = arrows[i];
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ED764B" stroke-width="2.5" stroke-linecap="round"/>`;
    const dx = x2 - x1, dy = y2 - y1;
    const ux = dx > 0 ? 1 : -1, uy = dy > 0 ? 1 : -1;
    s += `<polyline points="${x2 - ux * 7},${y2} ${x2},${y2} ${x2},${y2 - uy * 7}" fill="none" stroke="#ED764B" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;

    const [bx, by] = rBoxes[i];
    const val = r[i];
    const isSym = val === "□" || /[㉠-㉭]/.test(String(val));
    s += `<rect x="${bx}" y="${by}" width="52" height="34" rx="7" fill="#FFFFFF" stroke="${isSym ? '#E2553A' : '#176E5C'}" stroke-width="1.6"/>`;
    if (val && val !== "□") {
      s += `<text x="${bx + 26}" y="${by + 23}" font-family="sans-serif" font-size="16" font-weight="bold" fill="${isSym ? '#E2553A' : '#1B3A5B'}" text-anchor="middle">${val}</text>`;
    }
  }

  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawDivOrderBoxese403d: function (input) { return drawDivOrderBoxese403d(input); },
  drawCrossDivGride403d: function (input) { return drawCrossDivGride403d(input); },
  drawDivCheckRowe403d: function (input) { return drawDivCheckRowe403d(input); },
  drawWheelDivReme403d: function (input) { return drawWheelDivReme403d(input); }
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawStepEqe404a(input) : 분수의 덧셈과 뺄셈 단계별 빈칸 계산식을 그린다.
 * - mode: 'p1'(진분수 덧셈1) | 'p3'(진분수 덧셈2) | 'p5a'(진분수 뺄셈) | 'p5b'(1-진분수) | 'p7'(대분수 덧셈1) | 'p9a'(대분수 덧셈2-자연수분수) | 'p9b'(대분수 덧셈2-가분수) | 'p13'(대분수 뺄셈)
 * - d, a, b, w1?, w2?, blanks: string[]
 * - 예시: { mode: 'p1', d: 5, a: 1, b: 2, blanks: ['㉠', '㉡', '㉢'] }
 */
function drawStepEqe404a(input) {
  const C_BORDER = '#176E5C', C_FILL = '#D9F0E9', C_TEXT = '#1B3A5B';
  const mode = input.mode, d = input.d, a = input.a, b = input.b, w1 = input.w1 || 1, w2 = input.w2 || 1, B = input.blanks || [];
  let svg = '';
  const txt = (x, y, s, sz = 16, anchor = 'middle') =>
    `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${sz}" font-weight="bold" fill="${C_TEXT}" text-anchor="${anchor}" dominant-baseline="central">${s}</text>`;
  const line = (x1, y1, x2, y2, w = 1.6) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C_TEXT}" stroke-width="${w}" stroke-linecap="round"/>`;
  const box = (cx, cy, label, bw = 22, bh = 22) => {
    const x = cx - bw / 2, y = cy - bh / 2;
    let r = `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="3" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1.5"/>`;
    if (label && label !== '□') r += txt(cx, cy, label, 14);
    return r;
  };
  const valOrBox = (cx, cy, v, bw = 22, bh = 22, sz = 15) => {
    const s = String(v);
    if (s === '□' || /[㉠-㉭]/.test(s)) return box(cx, cy, s, bw, bh);
    return txt(cx, cy, s, sz);
  };
  const frac = (cx, cy, num, den, bw = 22, bh = 20, sz = 15) => {
    let r = valOrBox(cx, cy - 13, num, bw, bh, sz);
    r += line(cx - 13, cy, cx + 13, cy);
    r += txt(cx, cy + 13, den, sz);
    return r;
  };
  const mfrac = (cx, cy, w, num, den, bw = 20, bh = 20, sz = 15) => {
    let r = valOrBox(cx - 13, cy, w, bw, bh, sz);
    r += frac(cx + 9, cy, num, den, bw, bh, sz);
    return r;
  };
  const combFrac = (cx, cy, n1, op, n2, den, bw = 22, bh = 20) => {
    let r = valOrBox(cx - 18, cy - 13, n1, bw, bh, 15);
    r += txt(cx, cy - 13, op, 15);
    r += valOrBox(cx + 18, cy - 13, n2, bw, bh, 15);
    r += line(cx - 32, cy, cx + 32, cy);
    r += txt(cx, cy + 13, den, 15);
    return r;
  };

  if (mode === 'p1' || mode === 'p5a') {
    const op = mode === 'p1' ? '+' : '−';
    const W = 280, H = 68, cy = 34;
    svg += frac(32, cy, a, d);
    svg += txt(56, cy, op);
    svg += frac(80, cy, b, d);
    svg += txt(106, cy, '=');
    svg += combFrac(152, cy, B[0], op, B[1], d);
    svg += txt(198, cy, '=');
    svg += frac(226, cy, B[2], d);
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
  }
  if (mode === 'p3') {
    const W = 330, H = 68, cy = 34;
    svg += frac(26, cy, a, d);
    svg += txt(48, cy, '+');
    svg += frac(70, cy, b, d);
    svg += txt(94, cy, '=');
    svg += combFrac(136, cy, B[0], '+', B[1], d);
    svg += txt(178, cy, '=');
    svg += frac(202, cy, B[2], d);
    svg += txt(226, cy, '=');
    svg += mfrac(262, cy, B[3], B[4], d);
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
  }
  if (mode === 'p5b') {
    const W = 330, H = 68, cy = 34;
    svg += txt(20, cy, '1');
    svg += txt(38, cy, '−');
    svg += frac(60, cy, a, d);
    svg += txt(84, cy, '=');
    svg += frac(108, cy, B[0], d);
    svg += txt(132, cy, '−');
    svg += frac(156, cy, a, d);
    svg += txt(180, cy, '=');
    svg += combFrac(222, cy, B[1], '−', a, d);
    svg += txt(264, cy, '=');
    svg += frac(290, cy, B[2], d);
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
  }
  if (mode === 'p7' || mode === 'p13') {
    const op = mode === 'p7' ? '+' : '−';
    const W = 340, H = 124, cy1 = 32, cy2 = 92;
    svg += mfrac(28, cy1, w1, a, d);
    svg += txt(60, cy1, op);
    svg += mfrac(90, cy1, w2, b, d);
    svg += txt(122, cy1, '=');
    svg += txt(140, cy1, '(');
    svg += valOrBox(156, cy1, B[0], 20, 20);
    svg += txt(174, cy1, op);
    svg += valOrBox(192, cy1, B[1], 20, 20);
    svg += txt(208, cy1, ')');
    svg += txt(222, cy1, '+');
    svg += txt(236, cy1, '(');
    svg += frac(256, cy1, B[2], d, 20, 18);
    svg += txt(278, cy1, op);
    svg += frac(300, cy1, B[3], d, 20, 18);
    svg += txt(320, cy1, ')');

    svg += txt(94, cy2, '=');
    svg += valOrBox(118, cy2, B[4], 22, 22);
    svg += txt(142, cy2, '+');
    svg += frac(168, cy2, B[5], d, 22, 20);
    svg += txt(196, cy2, '=');
    svg += mfrac(230, cy2, B[6], B[7], d, 22, 20);
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
  }
  if (mode === 'p9a') {
    const W = 340, H = 124, cy1 = 32, cy2 = 92;
    svg += mfrac(28, cy1, w1, a, d);
    svg += txt(60, cy1, '+');
    svg += mfrac(90, cy1, w2, b, d);
    svg += txt(122, cy1, '=');
    svg += txt(140, cy1, '(');
    svg += valOrBox(156, cy1, B[0], 20, 20);
    svg += txt(174, cy1, '+');
    svg += valOrBox(192, cy1, B[1], 20, 20);
    svg += txt(208, cy1, ')');
    svg += txt(222, cy1, '+');
    svg += txt(236, cy1, '(');
    svg += frac(256, cy1, B[2], d, 20, 18);
    svg += txt(278, cy1, '+');
    svg += frac(300, cy1, B[3], d, 20, 18);
    svg += txt(320, cy1, ')');

    svg += txt(42, cy2, '=');
    svg += valOrBox(66, cy2, B[4], 22, 20);
    svg += txt(88, cy2, '+');
    svg += frac(112, cy2, B[5], d, 22, 20);
    svg += txt(138, cy2, '=');
    svg += valOrBox(160, cy2, B[6], 22, 20);
    svg += txt(182, cy2, '+');
    svg += mfrac(214, cy2, B[7], B[8], d, 20, 20);
    svg += txt(246, cy2, '=');
    svg += mfrac(278, cy2, B[9], B[10], d, 20, 20);
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
  }
  if (mode === 'p9b') {
    const W = 310, H = 68, cy = 34;
    svg += mfrac(30, cy, w1, a, d);
    svg += txt(62, cy, '+');
    svg += mfrac(94, cy, w2, b, d);
    svg += txt(126, cy, '=');
    svg += frac(150, cy, w1 * d + a, d);
    svg += txt(174, cy, '+');
    svg += frac(198, cy, B[0], d);
    svg += txt(222, cy, '=');
    svg += frac(246, cy, B[1], d);
    svg += txt(270, cy, '=');
    svg += mfrac(296, cy, B[2], B[3], d, 20, 20);
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
  }
  return `<svg viewBox="0 0 100 40" width="100" height="40" xmlns="http://www.w3.org/2000/svg"></svg>`;
}

/**
 * drawAddGrid2x2e404a(input) : 가로·세로 화살표가 있는 2x2 대분수 덧셈 표를 그린다.
 * - cells: [[r1c1, r1c2], [r2c1, r2c2]] (각 원소는 {w, n, d})
 * - blanks: [우상, 우하, 좌하, 중하] 표기 배열 (예: ['㉠','㉡','㉢','㉣'] 또는 ['□','','',''])
 * - 예시: { cells: [[{w:1,n:4,d:5},{w:3,n:2,d:5}],[{w:2,n:3,d:5},{w:1,n:3,d:5}]], blanks: ['㉠','㉡','㉢','㉣'] }
 */
function drawAddGrid2x2e404a(input) {
  const C_BORDER = '#176E5C', C_FILL = '#D9F0E9', C_DARK = '#AEDDCF', C_ARROW = '#ED764B', C_TEXT = '#1B3A5B';
  const W = 270, H = 226, ox = 56, oy = 46, cw = 64, ch = 54;
  const cells = input.cells, B = input.blanks || ['㉠', '㉡', '㉢', '㉣'];
  const txt = (x, y, s, sz = 16) =>
    `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${sz}" font-weight="bold" fill="${C_TEXT}" text-anchor="middle" dominant-baseline="central">${s}</text>`;
  const mfrac = (cx, cy, m) => {
    let r = txt(cx - 12, cy, m.w, 16);
    r += txt(cx + 6, cy - 11, m.n, 14);
    r += `<line x1="${cx - 3}" y1="${cy}" x2="${cx + 15}" y2="${cy}" stroke="${C_TEXT}" stroke-width="1.5"/>`;
    r += txt(cx + 6, cy + 11, m.d, 14);
    return r;
  };
  let svg = '';
  // 상단 화살표 (+)
  svg += `<line x1="${ox + 6}" y1="${oy - 22}" x2="${ox + cw * 2 - 14}" y2="${oy - 22}" stroke="${C_ARROW}" stroke-width="4" stroke-linecap="round"/>`;
  svg += `<polygon points="${ox + cw * 2 - 4},${oy - 22} ${ox + cw * 2 - 18},${oy - 29} ${ox + cw * 2 - 18},${oy - 15}" fill="${C_ARROW}"/>`;
  svg += `<circle cx="${ox + cw}" cy="${oy - 22}" r="12" fill="#FFFFFF" stroke="${C_ARROW}" stroke-width="2"/>`;
  svg += txt(ox + cw, oy - 22, '+', 16);

  // 좌측 화살표 (+)
  svg += `<line x1="${ox - 24}" y1="${oy + 6}" x2="${ox - 24}" y2="${oy + ch * 2 - 14}" stroke="${C_ARROW}" stroke-width="4" stroke-linecap="round"/>`;
  svg += `<polygon points="${ox - 24},${oy + ch * 2 - 4} ${ox - 31},${oy + ch * 2 - 18} ${ox - 17},${oy + ch * 2 - 18}" fill="${C_ARROW}"/>`;
  svg += `<circle cx="${ox - 24}" cy="${oy + ch}" r="12" fill="#FFFFFF" stroke="${C_ARROW}" stroke-width="2"/>`;
  svg += txt(ox - 24, oy + ch, '+', 16);

  // 2x2 수 칸 + 우측 2칸 + 하단 2칸
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (r === 2 && c === 2) continue;
      const x = ox + c * cw, y = oy + r * ch;
      const isAns = r === 2 || c === 2;
      svg += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="${isAns ? C_DARK : C_FILL}" stroke="${C_BORDER}" stroke-width="1.6"/>`;
      if (!isAns) {
        svg += mfrac(x + cw / 2, y + ch / 2, cells[r][c]);
      }
    }
  }
  const pos = [
    [ox + cw * 2.5, oy + ch * 0.5, B[0]],
    [ox + cw * 2.5, oy + ch * 1.5, B[1]],
    [ox + cw * 0.5, oy + ch * 2.5, B[2]],
    [ox + cw * 1.5, oy + ch * 2.5, B[3]]
  ];
  for (const [cx, cy, label] of pos) {
    if (label && label !== '□') svg += txt(cx, cy, label, 17);
  }
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
}

const NEW_TOOLS = {
  drawStepEqe404a: function (input) { return drawStepEqe404a(input); },
  drawAddGrid2x2e404a: function (input) { return drawAddGrid2x2e404a(input); }
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawCompareStepse405a(input) : 두 소수의 자릿수 비교 도식(위쪽 두 소수와 빈 동그라미, 아래쪽 비교하는 자릿수 연결선과 빈 동그라미)을 그린다.
 * 필드: { left: string, right: string, leftDigit: number|string, rightDigit: number|string, leftIdx: number, rightIdx: number, topBlank?: string, botBlank?: string }
 * 예시: { "left": "0.43", "right": "0.36", "leftDigit": 4, "rightDigit": 3, "leftIdx": 2, "rightIdx": 2, "topBlank": "㉠", "botBlank": "㉡" }
 */
function drawCompareStepse405a(input) {
  const left = String(input.left);
  const right = String(input.right);
  const ld = String(input.leftDigit);
  const rd = String(input.rightDigit);
  const lIdx = Number(input.leftIdx) || 0;
  const rIdx = Number(input.rightIdx) || 0;
  const topB = input.topBlank || '';
  const botB = input.botBlank || '';

  const W = 280, H = 115;
  const charW = 14;
  const leftCenter = 68;
  const rightCenter = 212;
  const midX = 140;

  const leftStartX = leftCenter - ((left.length - 1) * charW) / 2;
  const rightStartX = rightCenter - ((right.length - 1) * charW) / 2;

  const lx = leftStartX + lIdx * charW;
  const rx = rightStartX + rIdx * charW;

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  for (let i = 0; i < left.length; i++) {
    const x = leftStartX + i * charW;
    const isTarget = i === lIdx;
    svg += `<text x="${x}" y="36" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="${isTarget ? 'bold' : 'normal'}" fill="${isTarget ? '#E2553A' : '#1B3A5B'}">${left[i]}</text>`;
  }
  for (let i = 0; i < right.length; i++) {
    const x = rightStartX + i * charW;
    const isTarget = i === rIdx;
    svg += `<text x="${x}" y="36" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="${isTarget ? 'bold' : 'normal'}" fill="${isTarget ? '#E2553A' : '#1B3A5B'}">${right[i]}</text>`;
  }

  svg += `<circle cx="${midX}" cy="29" r="15" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
  if (topB) {
    svg += `<text x="${midX}" y="35" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">${topB}</text>`;
  }

  const botLY = 85;
  const botLX = 104;
  const botRX = 176;

  svg += `<polyline points="${lx},43 ${lx},${botLY} ${botLX - 14},${botLY}" fill="none" stroke="#ED764B" stroke-width="1.8"/>`;
  svg += `<polyline points="${ lx - 4 },48 ${ lx },42 ${ lx + 4 },48" fill="none" stroke="#ED764B" stroke-width="1.8"/>`;

  svg += `<polyline points="${rx},43 ${rx},${botLY} ${botRX + 14},${botLY}" fill="none" stroke="#ED764B" stroke-width="1.8"/>`;
  svg += `<polyline points="${ rx - 4 },48 ${ rx },42 ${ rx + 4 },48" fill="none" stroke="#ED764B" stroke-width="1.8"/>`;

  svg += `<text x="${botLX}" y="${botLY + 6}" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B">${ld}</text>`;
  svg += `<text x="${botRX}" y="${botLY + 6}" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B">${rd}</text>`;

  svg += `<circle cx="${midX}" cy="${botLY}" r="14" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
  if (botB) {
    svg += `<text x="${midX}" y="${botLY + 6}" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">${botB}</text>`;
  }

  svg += `</svg>`;
  return svg;
}

/**
 * drawGridAdd10e405a(input) : 10칸(0.1 단위) 세로 막대 모눈종이 두 개의 덧셈(모눈 + 모눈 -> 합쳐진 모눈)을 그린다.
 * 필드: { a: number, b: number } (a, b는 1~9 자연수, a+b <= 10)
 * 예시: { "a": 2, "b": 4 }
 */
function drawGridAdd10e405a(input) {
  const a = Number(input.a) || 1;
  const b = Number(input.b) || 1;
  const W = 310, H = 96;
  const gw = 70, gh = 70, y0 = 13;
  const colW = gw / 10;

  function drawGrid(x0, c1, c2) {
    let s = '';
    for (let i = 0; i < 10; i++) {
      let fill = '#FFFFFF';
      if (i < c1) fill = '#D9F0E9';
      else if (i < c1 + c2) fill = '#AEDDCF';
      s += `<rect x="${x0 + i * colW}" y="${y0}" width="${colW}" height="${gh}" fill="${fill}" stroke="none"/>`;
    }
    for (let j = 1; j < 10; j++) {
      const y = y0 + (gh / 10) * j;
      s += `<line x1="${x0}" y1="${y}" x2="${x0 + gw}" y2="${y}" stroke="#176E5C" stroke-width="0.5" stroke-dasharray="1.5,1.5"/>`;
    }
    for (let i = 1; i < 10; i++) {
      const x = x0 + i * colW;
      s += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y0 + gh}" stroke="#176E5C" stroke-width="0.9"/>`;
    }
    s += `<rect x="${x0}" y="${y0}" width="${gw}" height="${gh}" fill="none" stroke="#176E5C" stroke-width="1.6"/>`;
    return s;
  }

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += drawGrid(14, a, 0);
  svg += `<text x="99" y="55" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#1B3A5B">+</text>`;
  svg += drawGrid(114, 0, b);
  svg += `<line x1="196" y1="48" x2="212" y2="48" stroke="#ED764B" stroke-width="2.5"/>`;
  svg += `<polyline points="207,43 213,48 207,53" fill="none" stroke="#ED764B" stroke-width="2.5"/>`;
  svg += drawGrid(224, a, b);
  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawCompareStepse405a: function (input) { return drawCompareStepse405a(input); },
  drawGridAdd10e405a: function (input) { return drawGridAdd10e405a(input); }
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawArcAdde405b(input) : 수선 위 두 구간의 소수를 더하는 점선 호와 아래 빈칸 상자를 그린다.
 * 필드: a(왼쪽 소수 문자열), b(오른쪽 소수 문자열), blank(아래 상자 글자, 기본 '□')
 * 예시: { "a": "0.16", "b": "0.61", "blank": "□" }
 */
function drawArcAdde405b(input) {
  const aStr = String(input.a || '0.34');
  const bStr = String(input.b || '0.52');
  const blank = String(input.blank || '□');
  const aVal = parseFloat(aStr) || 0.34;
  const bVal = parseFloat(bStr) || 0.52;
  const tot = aVal + bVal || 1;
  let ratio = aVal / tot;
  if (ratio < 0.22) ratio = 0.22;
  if (ratio > 0.78) ratio = 0.78;

  const W = 320, H = 124;
  const x0 = 28, x2 = 292, yLine = 54;
  const x1 = Math.round(x0 + (x2 - x0) * ratio);
  const m1 = Math.round((x0 + x1) / 2);
  const m2 = Math.round((x1 + x2) / 2);
  const mAll = Math.round((x0 + x2) / 2);

  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  // 위쪽 두 점선 호
  s += `<path d="M ${x0} ${yLine} Q ${m1} ${yLine - 34} ${x1} ${yLine}" fill="none" stroke="#ED764B" stroke-width="1.8" stroke-dasharray="3,3"/>`;
  s += `<path d="M ${x1} ${yLine} Q ${m2} ${yLine - 34} ${x2} ${yLine}" fill="none" stroke="#ED764B" stroke-width="1.8" stroke-dasharray="3,3"/>`;
  // 위쪽 두 소수 글자 배경 및 텍스트
  s += `<rect x="${m1 - 24}" y="${yLine - 34}" width="48" height="20" fill="#FFFFFF"/>`;
  s += `<text x="${m1}" y="${yLine - 19}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${aStr}</text>`;
  s += `<rect x="${m2 - 24}" y="${yLine - 34}" width="48" height="20" fill="#FFFFFF"/>`;
  s += `<text x="${m2}" y="${yLine - 19}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${bStr}</text>`;

  // 아래쪽 전체 점선 호
  s += `<path d="M ${x0} ${yLine} Q ${mAll} ${yLine + 44} ${x2} ${yLine}" fill="none" stroke="#ED764B" stroke-width="1.8" stroke-dasharray="3,3"/>`;

  // 기준 가로선과 눈금
  s += `<line x1="${x0}" y1="${yLine}" x2="${x2}" y2="${yLine}" stroke="#1B3A5B" stroke-width="2"/>`;
  s += `<line x1="${x0}" y1="${yLine - 8}" x2="${x0}" y2="${yLine + 8}" stroke="#1B3A5B" stroke-width="2"/>`;
  s += `<line x1="${x1}" y1="${yLine - 7}" x2="${x1}" y2="${yLine + 7}" stroke="#1B3A5B" stroke-width="2"/>`;
  s += `<line x1="${x2}" y1="${yLine - 8}" x2="${x2}" y2="${yLine + 8}" stroke="#1B3A5B" stroke-width="2"/>`;

  // 아래 빈칸 상자
  const bw = 54, bh = 30;
  const bx = mAll - bw / 2, by = yLine + 24;
  s += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
  if (blank !== '□' && blank !== '') {
    s += `<text x="${mAll}" y="${by + 21}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${blank}</text>`;
  }
  s += `</svg>`;
  return s;
}

/**
 * drawVertCarryGride405b(input) : 자리 구분 점선, 받아올림 빈칸, 결과 자릿값 빈칸이 있는 소수 세로셈을 그린다.
 * 필드: op('+'|'-'), a([일의자리, 소수첫째, 소수둘째]), b([일의자리, 소수첫째, 소수둘째]), carries([위칸1, 위칸2] 또는 null), res([결과일, 결과첫째, 결과둘째])
 * 예시: { "op": "+", "a": ["5","2","8"], "b": ["1","3","4"], "carries": [null, "㉠"], "res": ["㉡","㉢","㉣"] }
 */
function drawVertCarryGride405b(input) {
  const op = String(input.op || '+');
  const a = input.a || ['2', '4', '1'];
  const b = input.b || ['3', '5', '6'];
  const carries = input.carries || [null, null];
  const res = input.res || ['㉠', '㉡', '㉢'];

  const W = 230, H = carries[0] || carries[1] ? 184 : 150;
  const cw = 42;
  const xOp = 34;
  const xCols = [64, 106, 148]; // 각 열 왼쪽 x
  const topY = carries[0] || carries[1] ? 44 : 12;
  const rowH = 34;
  const yA = topY + 24;
  const yB = topY + rowH + 24;
  const yLine = topY + rowH * 2 + 6;
  const yResBox = yLine + 8;

  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // 세로 자리 구분 점선
  const yGridTop = carries[0] || carries[1] ? 10 : 12;
  const yGridBot = yResBox + 34;
  for (let i = 0; i <= 3; i++) {
    const lx = xCols[0] + i * cw;
    s += `<line x1="${lx}" y1="${yGridTop}" x2="${lx}" y2="${yGridBot}" stroke="#AEDDCF" stroke-width="1.4" stroke-dasharray="3,3"/>`;
  }

  // 받아올림 상자
  for (let i = 0; i < 2; i++) {
    const cLabel = carries[i];
    if (cLabel) {
      const cx = xCols[i] + cw / 2;
      const bw = 28, bh = 26;
      s += `<rect x="${cx - bw / 2}" y="12" width="${bw}" height="${bh}" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
      if (cLabel !== '□') {
        s += `<text x="${cx}" y="31" font-family="sans-serif" font-size="15" font-weight="bold" fill="#E2553A" text-anchor="middle">${cLabel}</text>`;
      }
    }
  }

  // 첫째 수, 둘째 수
  for (let i = 0; i < 3; i++) {
    const cx = xCols[i] + cw / 2;
    if (a[i] !== '' && a[i] != null) {
      s += `<text x="${cx}" y="${yA}" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${a[i]}</text>`;
    }
    if (b[i] !== '' && b[i] != null) {
      s += `<text x="${cx}" y="${yB}" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${b[i]}</text>`;
    }
  }

  // 연산 기호 및 소수점
  s += `<text x="${xOp}" y="${yB}" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${op}</text>`;
  const dotX = xCols[1];
  s += `<circle cx="${dotX}" cy="${yA - 4}" r="2.2" fill="#1B3A5B"/>`;
  s += `<circle cx="${dotX}" cy="${yB - 4}" r="2.2" fill="#1B3A5B"/>`;

  // 가로줄
  s += `<line x1="${xOp - 14}" y1="${yLine}" x2="${xCols[2] + cw + 4}" y2="${yLine}" stroke="#1B3A5B" stroke-width="2"/>`;

  // 결과 상자 3개와 소수점
  for (let i = 0; i < 3; i++) {
    const cx = xCols[i] + cw / 2;
    const bw = 32, bh = 32;
    const rLabel = res[i];
    s += `<rect x="${cx - bw / 2}" y="${yResBox}" width="${bw}" height="${bh}" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
    if (rLabel && rLabel !== '□') {
      s += `<text x="${cx}" y="${yResBox + 22}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${rLabel}</text>`;
    }
  }
  s += `<circle cx="${dotX}" cy="${yResBox + 26}" r="2.2" fill="#1B3A5B"/>`;

  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawArcAdde405b: function (input) { return drawArcAdde405b(input); },
  drawVertCarryGride405b: function (input) { return drawVertCarryGride405b(input); }
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawVertMachineE405C(input)
 * - 소수 한 자리 수의 뺄셈 세로 연산 상자 도식(10쪽)을 그린다.
 * - 필드: top(위쪽 시작 수 문자열), op(가운데 연산 문자열, 예: "−0.3"), blank(아래쪽 빈칸 표시, 예: "□")
 * - 예시: { "top": "0.7", "op": "−0.1", "blank": "□" }
 */
function drawVertMachineE405C(input) {
  const top = String(input.top || '0.7');
  const op = String(input.op || '−0.1').replace(/-/g, '−');
  const blank = String(input.blank || '□');
  const W = 220, H = 175;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<text x="72" y="26" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${top}</text>`;
  s += `<path d="M 55 34 L 58 52 L 86 52 L 89 34" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>`;
  s += `<path d="M 72 32 L 72 47 M 66 41 L 72 48 L 78 41" fill="none" stroke="#ED764B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<rect x="30" y="52" width="160" height="52" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>`;
  s += `<text x="110" y="85" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${op}</text>`;
  s += `<path d="M 131 104 L 134 122 L 162 122 L 165 104" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>`;
  s += `<path d="M 148 106 L 148 121 M 142 115 L 148 122 L 154 115" fill="none" stroke="#ED764B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<rect x="122" y="128" width="52" height="36" rx="5" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>`;
  if (blank && blank !== '□') {
    s += `<text x="148" y="152" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A" text-anchor="middle">${blank}</text>`;
  }
  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawVertMachineE405C: drawVertMachineE405C
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawChuteDecE405D(input) : 위에서 수가 들어가 가운데 상자의 연산을 거쳐 아래 빈칸으로 나오는 깔때기 모양 연산 도식을 그린다.
 * 필드: top(위쪽 수 문자열), op(연산 문자열, 예: '− 0.17'), bot(아래쪽 빈칸 표시, 기본 '□')
 * 예시: { "top": "0.48", "op": "− 0.17", "bot": "□" }
 */
function drawChuteDecE405D(input) {
  const top = String(input.top ?? '');
  const op = String(input.op ?? '').replace(/-/g, '−');
  const bot = String(input.bot ?? '□');
  const W = 240, H = 188;
  const s = [];
  s.push(`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`);
  s.push(`<text x="78" y="28" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">${top}</text>`);
  s.push(`<path d="M 30 62 L 60 62 L 54 42 M 96 62 L 102 42 M 96 62 L 204 62 Q 214 62 214 72 L 214 106 Q 214 116 204 116 L 180 116 L 186 136 M 138 136 L 144 116 M 144 116 L 30 116 Q 20 116 20 106 L 20 72 Q 20 62 30 62 Z" fill="#D9F0E9" stroke="none"/>`);
  s.push(`<path d="M 54 42 L 60 62 L 30 62 Q 20 62 20 72 L 20 106 Q 20 116 30 116 L 144 116 L 138 136 M 186 136 L 180 116 L 204 116 Q 214 116 214 106 L 214 72 Q 214 62 204 62 L 96 62 L 102 42" fill="none" stroke="#176E5C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`);
  s.push(`<line x1="78" y1="36" x2="78" y2="54" stroke="#ED764B" stroke-width="3" stroke-linecap="round"/>`);
  s.push(`<polyline points="71,48 78,56 85,48" fill="none" stroke="#ED764B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`);
  s.push(`<text x="117" y="95" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">${op}</text>`);
  s.push(`<line x1="162" y1="118" x2="162" y2="136" stroke="#ED764B" stroke-width="3" stroke-linecap="round"/>`);
  s.push(`<polyline points="155,130 162,138 169,130" fill="none" stroke="#ED764B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`);
  s.push(`<rect x="130" y="144" width="64" height="34" rx="5" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>`);
  if (bot && bot !== '□') {
    s.push(`<text x="162" y="167" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A">${bot}</text>`);
  }
  s.push(`</svg>`);
  return s.join('');
}

const NEW_TOOLS = {
  drawChuteDecE405D: drawChuteDecE405D
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawStepTreee501a(input) : 혼합 계산의 순서 화살표·상자 도식(학습지 1,3,5,7,9,11,13쪽 모양)을 그린다.
 * - input.tokens: string[] (예: ['13', '+', '9', '−', '5'] 또는 ['36', '−', '(11', '+', '7)'] 또는 ['51', '−', '24', '+', '49', '÷', '7'])
 * - input.rhs: string (예: '㉣' 또는 '㉢')
 * - input.pattern: 'left3' | 'right3' | 'mid4' | 'leftPar4' | 'rightPar4' | 'twoBranch4'
 *   - 'left3': 3개 수(5토큰), 앞의 두 수 먼저 -> 셋째 수와 계산 -> 등호 뒤 상자 (상자 3개: b1, b2, rhs)
 *   - 'right3': 3개 수(5토큰), 뒤의 두 수(괄호) 먼저 -> 첫 수와 계산 -> 등호 뒤 상자 (상자 3개: b1, b2, rhs)
 *   - 'mid4': 4개 수(7토큰), 가운데(토큰 2~4) 먼저 -> 첫 수(0)와 계산 -> 마지막 수(6)와 계산 -> 등호 뒤 상자 (상자 4개: b1, b2, b3, rhs)
 *   - 'leftPar4': 4개 수(7토큰), 앞의 두 수(0~2) 먼저 -> 셋째 수(4)와 계산 -> 넷째 수(6)와 계산 -> 등호 뒤 상자 (상자 4개)
 *   - 'rightPar4': 4개 수(7토큰), 뒤의 두 수(4~6) 먼저 -> 둘째 수(2)와 계산 -> 첫 수(0)와 계산 -> 등호 뒤 상자 (상자 4개)
 *   - 'twoBranch4': 4개 수(7토큰), 앞(0~2)과 뒤(4~6)를 각각 상자 b1, b2로 -> 두 상자를 합쳐 b3 -> 등호 뒤 상자 (상자 4개)
 * - input.boxes: string[] (상자 안에 들어갈 기호 배열, 예: ['㉠', '㉡'] 또는 ['㉠', '㉡', '㉢'])
 */
function drawStepTreee501a(input) {
  const tokens = input.tokens || [];
  const pattern = input.pattern || 'left3';
  const boxes = input.boxes || ['㉠', '㉡', '㉢'];
  const rhs = input.rhs || '㉢';

  const C_BORDER = '#176E5C';
  const C_FILL = '#D9F0E9';
  const C_LINE = '#ED764B';
  const C_TEXT = '#1B3A5B';

  const n = tokens.length;
  const W = 330;
  const H = (pattern === 'left3' || pattern === 'right3') ? 175 : 215;

  const eqWidth = n === 5 ? 190 : 230;
  const startX = 24;
  const stepX = eqWidth / (n - 1);
  const xs = [];
  for (let i = 0; i < n; i++) xs.push(Math.round(startX + i * stepX));
  const eqSignX = xs[n - 1] + 28;
  const rhsBoxX = eqSignX + 28;

  const yEq = 30;
  const bw = 34, bh = 28;

  function boxSvg(cx, cy, label) {
    const x = Math.round(cx - bw / 2);
    const y = Math.round(cy - bh / 2);
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="4" fill="' + C_FILL + '" stroke="' + C_BORDER + '" stroke-width="1.6"/>' +
      '<text x="' + Math.round(cx) + '" y="' + (Math.round(cy) + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="' + C_TEXT + '">' + label + '</text>'
    );
  }

  function bracketUnder(x1, x2, yTop, yJoin, cx) {
    return (
      '<path d="M ' + Math.round(x1) + ' ' + yTop + ' L ' + Math.round(x1) + ' ' + yJoin + ' L ' + Math.round(x2) + ' ' + yJoin + ' L ' + Math.round(x2) + ' ' + yTop + '" fill="none" stroke="' + C_LINE + '" stroke-width="1.6"/>' +
      '<line x1="' + Math.round(cx) + '" y1="' + yJoin + '" x2="' + Math.round(cx) + '" y2="' + (yJoin + 8) + '" stroke="' + C_LINE + '" stroke-width="1.6"/>'
    );
  }

  function arrowToRhs(fromX, fromY, toX, toYBottom) {
    const yMid = fromY + 10;
    const tipY = toYBottom + 3;
    return (
      '<path d="M ' + Math.round(fromX) + ' ' + fromY + ' L ' + Math.round(fromX) + ' ' + yMid + ' L ' + Math.round(toX) + ' ' + yMid + ' L ' + Math.round(toX) + ' ' + tipY + '" fill="none" stroke="' + C_LINE + '" stroke-width="1.6"/>' +
      '<polygon points="' + Math.round(toX) + ',' + toYBottom + ' ' + (Math.round(toX) - 4) + ',' + (toYBottom + 7) + ' ' + (Math.round(toX) + 4) + ',' + (toYBottom + 7) + '" fill="' + C_LINE + '"/>'
    );
  }

  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  for (let i = 0; i < n; i++) {
    out += '<text x="' + xs[i] + '" y="' + (yEq + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="' + C_TEXT + '">' + tokens[i] + '</text>';
  }
  out += '<text x="' + eqSignX + '" y="' + (yEq + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="' + C_TEXT + '">=</text>';
  out += boxSvg(rhsBoxX, yEq, rhs);

  const yTop0 = yEq + 14;
  const rhsBottom = yEq + bh / 2 + 2;

  if (pattern === 'left3') {
    const b1x = (xs[0] + xs[2]) / 2;
    const b1y = 78;
    out += bracketUnder(xs[0], xs[2], yTop0, 56, b1x);
    out += boxSvg(b1x, b1y, boxes[0]);

    const b2x = (b1x + xs[4]) / 2;
    const b2y = 128;
    out += '<path d="M ' + Math.round(b1x) + ' ' + (b1y + bh / 2) + ' L ' + Math.round(b1x) + ' 106 L ' + Math.round(xs[4]) + ' 106 L ' + Math.round(xs[4]) + ' ' + yTop0 + '" fill="none" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += '<line x1="' + Math.round(b2x) + '" y1="106" x2="' + Math.round(b2x) + '" y2="114" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += boxSvg(b2x, b2y, boxes[1]);
    out += arrowToRhs(b2x, b2y + bh / 2, rhsBoxX, rhsBottom);
  } else if (pattern === 'right3') {
    const b1x = (xs[2] + xs[4]) / 2;
    const b1y = 78;
    out += bracketUnder(xs[2], xs[4], yTop0, 56, b1x);
    out += boxSvg(b1x, b1y, boxes[0]);

    const b2x = (xs[0] + b1x) / 2;
    const b2y = 128;
    out += '<path d="M ' + Math.round(xs[0]) + ' ' + yTop0 + ' L ' + Math.round(xs[0]) + ' 106 L ' + Math.round(b1x) + ' 106 L ' + Math.round(b1x) + ' ' + (b1y + bh / 2) + '" fill="none" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += '<line x1="' + Math.round(b2x) + '" y1="106" x2="' + Math.round(b2x) + '" y2="114" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += boxSvg(b2x, b2y, boxes[1]);
    out += arrowToRhs(b2x, b2y + bh / 2, rhsBoxX, rhsBottom);
  } else if (pattern === 'mid4') {
    const b1x = (xs[2] + xs[4]) / 2;
    const b1y = 76;
    out += bracketUnder(xs[2], xs[4], yTop0, 54, b1x);
    out += boxSvg(b1x, b1y, boxes[0]);

    const b2x = (xs[0] + b1x) / 2;
    const b2y = 124;
    out += '<path d="M ' + Math.round(xs[0]) + ' ' + yTop0 + ' L ' + Math.round(xs[0]) + ' 102 L ' + Math.round(b1x) + ' 102 L ' + Math.round(b1x) + ' ' + (b1y + bh / 2) + '" fill="none" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += '<line x1="' + Math.round(b2x) + '" y1="102" x2="' + Math.round(b2x) + '" y2="110" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += boxSvg(b2x, b2y, boxes[1]);

    const b3x = (b2x + xs[6]) / 2;
    const b3y = 172;
    out += '<path d="M ' + Math.round(b2x) + ' ' + (b2y + bh / 2) + ' L ' + Math.round(b2x) + ' 150 L ' + Math.round(xs[6]) + ' 150 L ' + Math.round(xs[6]) + ' ' + yTop0 + '" fill="none" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += '<line x1="' + Math.round(b3x) + '" y1="150" x2="' + Math.round(b3x) + '" y2="158" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += boxSvg(b3x, b3y, boxes[2]);
    out += arrowToRhs(b3x, b3y + bh / 2, rhsBoxX, rhsBottom);
  } else if (pattern === 'leftPar4') {
    const b1x = (xs[0] + xs[2]) / 2;
    const b1y = 76;
    out += bracketUnder(xs[0], xs[2], yTop0, 54, b1x);
    out += boxSvg(b1x, b1y, boxes[0]);

    const b2x = (b1x + xs[4]) / 2;
    const b2y = 124;
    out += '<path d="M ' + Math.round(b1x) + ' ' + (b1y + bh / 2) + ' L ' + Math.round(b1x) + ' 102 L ' + Math.round(xs[4]) + ' 102 L ' + Math.round(xs[4]) + ' ' + yTop0 + '" fill="none" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += '<line x1="' + Math.round(b2x) + '" y1="102" x2="' + Math.round(b2x) + '" y2="110" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += boxSvg(b2x, b2y, boxes[1]);

    const b3x = (b2x + xs[6]) / 2;
    const b3y = 172;
    out += '<path d="M ' + Math.round(b2x) + ' ' + (b2y + bh / 2) + ' L ' + Math.round(b2x) + ' 150 L ' + Math.round(xs[6]) + ' 150 L ' + Math.round(xs[6]) + ' ' + yTop0 + '" fill="none" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += '<line x1="' + Math.round(b3x) + '" y1="150" x2="' + Math.round(b3x) + '" y2="158" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += boxSvg(b3x, b3y, boxes[2]);
    out += arrowToRhs(b3x, b3y + bh / 2, rhsBoxX, rhsBottom);
  } else if (pattern === 'rightPar4') {
    const b1x = (xs[4] + xs[6]) / 2;
    const b1y = 76;
    out += bracketUnder(xs[4], xs[6], yTop0, 54, b1x);
    out += boxSvg(b1x, b1y, boxes[0]);

    const b2x = (xs[2] + b1x) / 2;
    const b2y = 124;
    out += '<path d="M ' + Math.round(xs[2]) + ' ' + yTop0 + ' L ' + Math.round(xs[2]) + ' 102 L ' + Math.round(b1x) + ' 102 L ' + Math.round(b1x) + ' ' + (b1y + bh / 2) + '" fill="none" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += '<line x1="' + Math.round(b2x) + '" y1="102" x2="' + Math.round(b2x) + '" y2="110" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += boxSvg(b2x, b2y, boxes[1]);

    const b3x = (xs[0] + b2x) / 2;
    const b3y = 172;
    out += '<path d="M ' + Math.round(xs[0]) + ' ' + yTop0 + ' L ' + Math.round(xs[0]) + ' 150 L ' + Math.round(b2x) + ' 150 L ' + Math.round(b2x) + ' ' + (b2y + bh / 2) + '" fill="none" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += '<line x1="' + Math.round(b3x) + '" y1="150" x2="' + Math.round(b3x) + '" y2="158" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += boxSvg(b3x, b3y, boxes[2]);
    out += arrowToRhs(b3x, b3y + bh / 2, rhsBoxX, rhsBottom);
  } else if (pattern === 'twoBranch4') {
    const b1x = (xs[0] + xs[2]) / 2;
    const b2x = (xs[4] + xs[6]) / 2;
    const b1y = 76;
    out += bracketUnder(xs[0], xs[2], yTop0, 54, b1x);
    out += boxSvg(b1x, b1y, boxes[0]);
    out += bracketUnder(xs[4], xs[6], yTop0, 54, b2x);
    out += boxSvg(b2x, b1y, boxes[1]);

    const b3x = (b1x + b2x) / 2;
    const b3y = 128;
    out += '<path d="M ' + Math.round(b1x) + ' ' + (b1y + bh / 2) + ' L ' + Math.round(b1x) + ' 104 L ' + Math.round(b2x) + ' 104 L ' + Math.round(b2x) + ' ' + (b1y + bh / 2) + '" fill="none" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += '<line x1="' + Math.round(b3x) + '" y1="104" x2="' + Math.round(b3x) + '" y2="114" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += boxSvg(b3x, b3y, boxes[2]);
    out += arrowToRhs(b3x, b3y + bh / 2, rhsBoxX, rhsBottom);
  }

  out += '</svg>';
  return out;
}

const NEW_TOOLS = {
  drawStepTreee501a: drawStepTreee501a
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawStepTreee501b(input) : 혼합 계산의 단계별 순서 가지와 빈칸 상자 및 등호 화살표를 그린다.
 * 필드:
 *   - tokens: string[] (등호 왼쪽의 수·기호·괄호 토큰 배열. 예: ['66','÷','(','15','−','4',')','+','17'])
 *   - steps: { from: number|string, to: number|string, box: string }[]
 *            (from, to는 토큰 인덱스 또는 's0','s1','s2' 같은 이전 단계 참조, box는 상자 안 문자열 '㉠','㉡' 등)
 *   - rhsBox: string (등호 오른쪽 최종 상자 안 문자열. 예: '㉣')
 * 예시:
 *   { tokens:['66','÷','(','15','−','4',')','+','17'],
 *     steps:[{from:3,to:5,box:'㉠'},{from:0,to:'s0',box:'㉡'},{from:'s1',to:8,box:'㉢'}],
 *     rhsBox:'㉣' }
 */
function drawStepTreee501b(input) {
  const tokens = input.tokens || [];
  const steps = input.steps || [];
  const rhsBox = input.rhsBox || '□';

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const charW = (t) => {
    const s = String(t);
    if (s === '(' || s === ')') return 11;
    if (s === '+' || s === '−' || s === '-' || s === '×' || s === '÷' || s === '=') return 18;
    return Math.max(18, s.length * 11 + 6);
  };

  const gap = 3;
  const xs = [];
  let curX = 14;
  for (let i = 0; i < tokens.length; i++) {
    const w = charW(tokens[i]);
    xs.push(curX + w / 2);
    curX += w + gap;
  }
  const eqX = curX + 10;
  const rhsW = 34, rhsH = 26;
  const rhsX = eqX + 14 + rhsW / 2;
  const totalRight = rhsX + rhsW / 2 + 14;

  const W = Math.min(340, Math.max(240, Math.ceil(totalRight)));
  const shiftX = (W - totalRight + 14) / 2 - 7;
  for (let i = 0; i < xs.length; i++) xs[i] += shiftX;
  const eqX2 = eqX + shiftX;
  const rhsX2 = rhsX + shiftX;

  const topY = 26;
  const tokenBottomY = 36;
  const stepH = 44;
  const boxW = 32, boxH = 24;
  const lastStepIdx = steps.length - 1;
  const H = topY + 20 + steps.length * stepH + 14;

  const stepPos = [];
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // Tokens
  for (let i = 0; i < tokens.length; i++) {
    const t = String(tokens[i]).replace(/-/g, '−');
    svg += '<text x="' + xs[i].toFixed(1) + '" y="' + topY + '" text-anchor="middle" dominant-baseline="central" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">' + esc(t) + '</text>';
  }
  svg += '<text x="' + eqX2.toFixed(1) + '" y="' + topY + '" text-anchor="middle" dominant-baseline="central" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">=</text>';

  // RHS box
  const rbx = rhsX2 - rhsW / 2, rby = topY - rhsH / 2;
  svg += '<rect x="' + rbx.toFixed(1) + '" y="' + rby.toFixed(1) + '" width="' + rhsW + '" height="' + rhsH + '" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
  if (rhsBox && rhsBox !== '□') {
    svg += '<text x="' + rhsX2.toFixed(1) + '" y="' + topY + '" text-anchor="middle" dominant-baseline="central" font-family="sans-serif" font-size="15" font-weight="bold" fill="#E2553A">' + esc(rhsBox) + '</text>';
  }

  const getAnchor = (ref) => {
    if (typeof ref === 'string' && ref.startsWith('s')) {
      const idx = parseInt(ref.slice(1), 10);
      return stepPos[idx];
    }
    const idx = Number(ref);
    return { x: xs[idx], y: tokenBottomY };
  };

  for (let i = 0; i < steps.length; i++) {
    const st = steps[i];
    const a1 = getAnchor(st.from);
    const a2 = getAnchor(st.to);
    const joinY = topY + 18 + i * stepH;
    const midX = (a1.x + a2.x) / 2;
    const boxTopY = joinY;
    const boxBotY = boxTopY + boxH;

    // Bracket lines from a1 and a2 down to joinY
    svg += '<path d="M ' + a1.x.toFixed(1) + ' ' + a1.y.toFixed(1) + ' L ' + a1.x.toFixed(1) + ' ' + joinY.toFixed(1) + ' L ' + a2.x.toFixed(1) + ' ' + joinY.toFixed(1) + ' L ' + a2.x.toFixed(1) + ' ' + a2.y.toFixed(1) + '" fill="none" stroke="#ED764B" stroke-width="1.5"/>';

    // Box centered at midX, top at joinY
    const bx = midX - boxW / 2;
    svg += '<rect x="' + bx.toFixed(1) + '" y="' + boxTopY.toFixed(1) + '" width="' + boxW + '" height="' + boxH + '" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
    if (st.box && st.box !== '□') {
      svg += '<text x="' + midX.toFixed(1) + '" y="' + (boxTopY + boxH / 2).toFixed(1) + '" text-anchor="middle" dominant-baseline="central" font-family="sans-serif" font-size="15" font-weight="bold" fill="#E2553A">' + esc(st.box) + '</text>';
    }

    stepPos.push({ x: midX, y: boxBotY });

    // If last step, draw arrow from right of box to bottom of RHS box
    if (i === lastStepIdx) {
      const startX = midX + boxW / 2;
      const startY = boxTopY + boxH / 2;
      const endX = rhsX2;
      const endY = rby + rhsH + 2;
      svg += '<path d="M ' + startX.toFixed(1) + ' ' + startY.toFixed(1) + ' L ' + endX.toFixed(1) + ' ' + startY.toFixed(1) + ' L ' + endX.toFixed(1) + ' ' + (endY + 4).toFixed(1) + '" fill="none" stroke="#ED764B" stroke-width="1.5"/>';
      svg += '<polygon points="' + endX.toFixed(1) + ',' + endY.toFixed(1) + ' ' + (endX - 4).toFixed(1) + ',' + (endY + 7).toFixed(1) + ' ' + (endX + 4).toFixed(1) + ',' + (endY + 7).toFixed(1) + '" fill="#ED764B"/>';
    }
  }

  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawStepTreee501b: function (input) { return drawStepTreee501b(input); }
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawOpGrid2x2e504b(input) : 2×2 분수 덧셈·뺄셈 표(위쪽·왼쪽 화살표에 연산 기호, 2×2 입력 칸과 오른쪽·아래쪽 결과 칸)를 그린다.
 * 필드:
 *   op: '+' | '−' (연산 기호)
 *   cells: [[r1c1, r1c2, r1res], [r2c1, r2c2, r2res], [c1res, c2res]]
 *          각 칸 문자열은 'n/d' (진분수), 'w n/d' (대분수), '㉠'~'㉣' 또는 '□' (빈칸)
 * 예시: { op: '+', cells: [['3/5', '2/3', '㉠'], ['5/6', '8/9', '㉡'], ['㉢', '㉣']] }
 */
function drawOpGrid2x2e504b(input) {
  const op = input.op === '-' ? '−' : (input.op || '+');
  const cells = input.cells || [['1/2', '1/3', '㉠'], ['1/4', '1/5', '㉡'], ['㉢', '㉣']];
  const W = 310, H = 250;
  const x0 = 64, y0 = 48, cw = 74, ch = 60;
  const out = [];
  out.push('<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">');

  // 위쪽 화살표와 연산 기호
  const ax1 = x0 + 8, ax2 = x0 + cw * 2 - 8, ay = 22, amx = (ax1 + ax2) / 2;
  out.push('<line x1="' + ax1 + '" y1="' + ay + '" x2="' + (ax2 - 8) + '" y2="' + ay + '" stroke="#ED764B" stroke-width="4" stroke-linecap="round"/>');
  out.push('<polygon points="' + ax2 + ',' + ay + ' ' + (ax2 - 12) + ',' + (ay - 7) + ' ' + (ax2 - 12) + ',' + (ay + 7) + '" fill="#ED764B"/>');
  out.push('<circle cx="' + amx + '" cy="' + ay + '" r="13" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>');
  out.push('<text x="' + amx + '" y="' + (ay + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">' + op + '</text>');

  // 왼쪽 화살표와 연산 기호
  const ly1 = y0 + 8, ly2 = y0 + ch * 2 - 8, lx = 30, lmy = (ly1 + ly2) / 2;
  out.push('<line x1="' + lx + '" y1="' + ly1 + '" x2="' + lx + '" y2="' + (ly2 - 8) + '" stroke="#ED764B" stroke-width="4" stroke-linecap="round"/>');
  out.push('<polygon points="' + lx + ',' + ly2 + ' ' + (lx - 7) + ',' + (ly2 - 12) + ' ' + (lx + 7) + ',' + (ly2 - 12) + '" fill="#ED764B"/>');
  out.push('<circle cx="' + lx + '" cy="' + lmy + '" r="13" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>');
  out.push('<text x="' + lx + '" y="' + (lmy + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">' + op + '</text>');

  function renderCellContent(str, cx, cy) {
    const s = String(str || '').trim();
    if (!s) return;
    if (s === '□' || /^[㉠-㉭]$/.test(s)) {
      const bw = 32, bh = 32;
      out.push('<rect x="' + (cx - bw / 2) + '" y="' + (cy - bh / 2) + '" width="' + bw + '" height="' + bh + '" rx="5" fill="#FFFFFF" stroke="#E2553A" stroke-width="2"/>');
      if (s !== '□') {
        out.push('<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A">' + s + '</text>');
      }
      return;
    }
    const mMix = s.match(/^(\d+)\s+(\d+)\/(\d+)$/);
    if (mMix) {
      const w = mMix[1], n = mMix[2], d = mMix[3];
      const wx = cx - 14, fx = cx + 6;
      out.push('<text x="' + wx + '" y="' + (cy + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">' + w + '</text>');
      out.push('<text x="' + fx + '" y="' + (cy - 6) + '" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">' + n + '</text>');
      out.push('<line x1="' + (fx - 13) + '" y1="' + (cy - 1) + '" x2="' + (fx + 13) + '" y2="' + (cy - 1) + '" stroke="#1B3A5B" stroke-width="1.6"/>');
      out.push('<text x="' + fx + '" y="' + (cy + 16) + '" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">' + d + '</text>');
      return;
    }
    const mFrac = s.match(/^(\d+)\/(\d+)$/);
    if (mFrac) {
      const n = mFrac[1], d = mFrac[2];
      out.push('<text x="' + cx + '" y="' + (cy - 6) + '" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">' + n + '</text>');
      out.push('<line x1="' + (cx - 13) + '" y1="' + (cy - 1) + '" x2="' + (cx + 13) + '" y2="' + (cy - 1) + '" stroke="#1B3A5B" stroke-width="1.6"/>');
      out.push('<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">' + d + '</text>');
      return;
    }
    out.push('<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">' + s + '</text>');
  }

  for (let r = 0; r < 3; r++) {
    const cols = r < 2 ? 3 : 2;
    for (let c = 0; c < cols; c++) {
      const x = x0 + c * cw, y = y0 + r * ch;
      const isInput = r < 2 && c < 2;
      const fill = isInput ? '#D9F0E9' : '#FFFFFF';
      out.push('<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.8"/>');
      const val = (cells[r] && cells[r][c]) || '';
      renderCellContent(val, x + cw / 2, y + ch / 2);
    }
  }

  out.push('</svg>');
  return out.join('');
}

const NEW_TOOLS = {
  drawOpGrid2x2e504b: drawOpGrid2x2e504b
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawPlaceBlanksE505a(input) : 수와 화살표, 자리별 빈칸 상자(십의 자리, 백의 자리 등)를 그린다.
 * 필드: num(string|number), items([{ place: string, blank: string }])
 * 예시: { num: "438", items: [{ place: "십의 자리", blank: "㉠" }, { place: "백의 자리", blank: "㉡" }] }
 */
function drawPlaceBlanksE505a(input) {
  const num = String(input.num);
  const items = input.items || [];
  const W = 340;
  const isTwo = items.length === 2;
  const H_SVG = isTwo ? 56 : items.length * 42 + 16;
  let svg = `<svg viewBox="0 0 ${W} ${H_SVG}" width="${W}" height="${H_SVG}" xmlns="http://www.w3.org/2000/svg">`;

  function drawArrow(x, y) {
    return `<path d="M ${x} ${y - 3} L ${x + 10} ${y - 3} L ${x + 10} ${y - 8} L ${x + 20} ${y} L ${x + 10} ${y + 8} L ${x + 10} ${y + 3} L ${x} ${y + 3} Z" fill="#ED764B"/>`;
  }

  function drawBox(x, y, w, h, label) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>` +
      `<text x="${x + w / 2}" y="${y + h / 2 + 6}" text-anchor="middle" font-size="16" font-weight="bold" fill="#E2553A" font-family="sans-serif">${label}</text>`;
  }

  if (isTwo && items[0].place.length <= 4) {
    const cy = 28;
    svg += `<text x="12" y="${cy + 6}" font-size="17" font-weight="bold" fill="#1B3A5B" font-family="sans-serif">${num}</text>`;
    svg += drawArrow(54, cy);
    svg += `<text x="82" y="${cy + 6}" font-size="15" fill="#1B3A5B" font-family="sans-serif">${items[0].place}:</text>`;
    svg += drawBox(148, cy - 15, 50, 30, items[0].blank);
    svg += `<text x="202" y="${cy + 6}" font-size="15" fill="#1B3A5B" font-family="sans-serif">, ${items[1].place}:</text>`;
    svg += drawBox(278, cy - 15, 50, 30, items[1].blank);
  } else {
    const numY = H_SVG / 2;
    svg += `<text x="16" y="${numY + 6}" font-size="18" font-weight="bold" fill="#1B3A5B" font-family="sans-serif">${num}</text>`;
    svg += drawArrow(76, numY);
    for (let i = 0; i < items.length; i++) {
      const ry = 26 + i * 40;
      const pText = items[i].place + ':';
      svg += `<text x="112" y="${ry + 6}" font-size="16" fill="#1B3A5B" font-family="sans-serif">${pText}</text>`;
      const boxX = items[i].place.length > 4 ? 225 : 185;
      svg += drawBox(boxX, ry - 15, 64, 30, items[i].blank);
      if (i < items.length - 1) {
        svg += `<text x="${boxX + 70}" y="${ry + 8}" font-size="16" fill="#1B3A5B" font-family="sans-serif">,</text>`;
      }
    }
  }

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawPlaceBlanksE505a: drawPlaceBlanksE505a
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawLGridMule506a(input) : ㄱ자 모양 곱셈 표(왼쪽 위 기준 분수와 가로·세로 곱하는 자연수, 결과 빈칸)를 그린다.
 * 필드: corner({w,n,d} 대분수), rightMul(가로 곱하는 자연수), downMul(세로 곱하는 자연수), rightOut(가로 결과 표기, 예:'㉠'), downOut(세로 결과 표기, 예:'㉡')
 * 예시: { corner:{w:3,n:2,d:3}, rightMul:2, downMul:6, rightOut:'㉠', downOut:'㉡' }
 */
function drawLGridMule506a(input) {
  const c = input.corner || { w: 2, n: 1, d: 3 };
  const rMul = String(input.rightMul);
  const dMul = String(input.downMul);
  const rOut = String(input.rightOut || '㉠');
  const dOut = String(input.downOut || '㉡');

  const W = 280, H = 240;
  const x0 = 56, y0 = 46, cw = 68, ch = 58;

  function box(x, y, w, h, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.8"/>';
  }
  function mixedSvg(cx, cy, w, n, d) {
    const wx = cx - 12, fx = cx + 8;
    let s = '<text x="' + wx + '" y="' + (cy + 6) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + w + '</text>';
    s += '<text x="' + fx + '" y="' + (cy - 7) + '" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + n + '</text>';
    s += '<line x1="' + (fx - 12) + '" y1="' + cy + '" x2="' + (fx + 12) + '" y2="' + cy + '" stroke="#1B3A5B" stroke-width="1.6"/>';
    s += '<text x="' + fx + '" y="' + (cy + 16) + '" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + d + '</text>';
    return s;
  }
  function labelBox(cx, cy, txt) {
    let s = '<rect x="' + (cx - 16) + '" y="' + (cy - 16) + '" width="32" height="32" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
    if (txt !== '□') {
      s += '<text x="' + cx + '" y="' + (cy + 6) + '" font-family="sans-serif" font-size="16" font-weight="bold" fill="#E2553A" text-anchor="middle">' + txt + '</text>';
    }
    return s;
  }

  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // 상단 화살표 (가로 곱셈)
  const ay = y0 - 22;
  svg += '<line x1="' + (x0 + 14) + '" y1="' + ay + '" x2="' + (x0 + cw * 2 - 18) + '" y2="' + ay + '" stroke="#ED764B" stroke-width="3"/>';
  svg += '<polygon points="' + (x0 + cw * 2 - 10) + ',' + ay + ' ' + (x0 + cw * 2 - 22) + ',' + (ay - 6) + ' ' + (x0 + cw * 2 - 22) + ',' + (ay + 6) + '" fill="#ED764B"/>';
  svg += '<circle cx="' + (x0 + cw) + '" cy="' + ay + '" r="11" fill="#FFFFFF" stroke="#ED764B" stroke-width="1.8"/>';
  svg += '<text x="' + (x0 + cw) + '" y="' + (ay + 5) + '" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">×</text>';

  // 좌측 화살표 (세로 곱셈)
  const ax = x0 - 22;
  svg += '<line x1="' + ax + '" y1="' + (y0 + 14) + '" x2="' + ax + '" y2="' + (y0 + ch * 2 - 18) + '" stroke="#ED764B" stroke-width="3"/>';
  svg += '<polygon points="' + ax + ',' + (y0 + ch * 2 - 10) + ' ' + (ax - 6) + ',' + (y0 + ch * 2 - 22) + ' ' + (ax + 6) + ',' + (y0 + ch * 2 - 22) + '" fill="#ED764B"/>';
  svg += '<circle cx="' + ax + '" cy="' + (y0 + ch) + '" r="11" fill="#FFFFFF" stroke="#ED764B" stroke-width="1.8"/>';
  svg += '<text x="' + ax + '" y="' + (y0 + ch + 5) + '" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">×</text>';

  // 5개 칸 (ㄱ자 배열)
  svg += box(x0, y0, cw, ch, '#AEDDCF');
  svg += box(x0 + cw, y0, cw, ch, '#D9F0E9');
  svg += box(x0 + cw * 2, y0, cw, ch, '#FFFFFF');
  svg += box(x0, y0 + ch, cw, ch, '#D9F0E9');
  svg += box(x0, y0 + ch * 2, cw, ch, '#FFFFFF');

  svg += mixedSvg(x0 + cw / 2, y0 + ch / 2, c.w, c.n, c.d);
  svg += '<text x="' + (x0 + cw * 1.5) + '" y="' + (y0 + ch / 2 + 6) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + rMul + '</text>';
  svg += '<text x="' + (x0 + cw / 2) + '" y="' + (y0 + ch * 1.5 + 6) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + dMul + '</text>';

  svg += labelBox(x0 + cw * 2.5, y0 + ch / 2, rOut);
  svg += labelBox(x0 + cw / 2, y0 + ch * 2.5, dOut);

  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawLGridMule506a: function (input) { return drawLGridMule506a(input); }
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawLTablee506b(input) : ㄱ자 모양 곱셈 표(자연수 × 분수 2개)를 그린다.
 * 필드: center(가운데 위 자연수), right(오른쪽 분수 토큰), bottom(아래쪽 분수 토큰),
 *       outRight(오른쪽 결과 토큰), outBottom(아래쪽 결과 토큰)
 * 토큰 표기: '5', 'F(8,25)', 'M(2,1,4)', '㉠', '㉡', '□'
 * 예시: { center: '5', right: 'F(8,25)', bottom: 'F(9,20)', outRight: '㉠', outBottom: '㉡' }
 */
function drawLTablee506b(input) {
  const W = 250, H = 220;
  const x0 = 54, y0 = 44, cw = 62, ch = 56;
  const C_BORDER = '#176E5C', C_FILL = '#D9F0E9', C_DARK = '#AEDDCF', C_ARROW = '#ED764B', C_TEXT = '#1B3A5B';

  function renderToken(tok, cx, cy) {
    const s = String(tok || '').trim();
    const mM = s.match(/^M\(([^,]+),([^,]+),([^)]+)\)$/);
    if (mM) {
      const w = mM[1], n = mM[2], d = mM[3];
      const fw = Math.max(n.length, d.length) * 9 + 6;
      const wx = cx - fw / 2 - 4;
      const fx = cx + 6;
      return `<text x="${wx}" y="${cy + 5}" font-family="sans-serif" font-size="16" font-weight="bold" fill="${C_TEXT}" text-anchor="end">${w}</text>` +
        `<text x="${fx}" y="${cy - 6}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">${n}</text>` +
        `<line x1="${fx - fw / 2}" y1="${cy}" x2="${fx + fw / 2}" y2="${cy}" stroke="${C_TEXT}" stroke-width="1.6"/>` +
        `<text x="${fx}" y="${cy + 16}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">${d}</text>`;
    }
    const mF = s.match(/^F\(([^,]+),([^)]+)\)$/);
    if (mF) {
      const n = mF[1], d = mF[2];
      const fw = Math.max(n.length, d.length) * 9 + 8;
      return `<text x="${cx}" y="${cy - 6}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">${n}</text>` +
        `<line x1="${cx - fw / 2}" y1="${cy}" x2="${cx + fw / 2}" y2="${cy}" stroke="${C_TEXT}" stroke-width="1.6"/>` +
        `<text x="${cx}" y="${cy + 16}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">${d}</text>`;
    }
    return `<text x="${cx}" y="${cy + 6}" font-family="sans-serif" font-size="17" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">${s}</text>`;
  }

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // 위쪽 가로 화살표
  const ay = y0 - 20, ax1 = x0 + 6, ax2 = x0 + cw * 2 - 8, amx = x0 + cw;
  svg += `<line x1="${ax1}" y1="${ay}" x2="${ax2}" y2="${ay}" stroke="${C_ARROW}" stroke-width="3.5" stroke-linecap="round"/>`;
  svg += `<polygon points="${ax2 + 8},${ay} ${ax2 - 4},${ay - 6} ${ax2 - 4},${ay + 6}" fill="${C_ARROW}"/>`;
  svg += `<circle cx="${amx}" cy="${ay}" r="11" fill="#FFFFFF" stroke="${C_ARROW}" stroke-width="2"/>`;
  svg += `<text x="${amx}" y="${ay + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">×</text>`;

  // 왼쪽 세로 화살표
  const vx = x0 - 20, vy1 = y0 + 6, vy2 = y0 + ch * 2 - 8, vmy = y0 + ch;
  svg += `<line x1="${vx}" y1="${vy1}" x2="${vx}" y2="${vy2}" stroke="${C_ARROW}" stroke-width="3.5" stroke-linecap="round"/>`;
  svg += `<polygon points="${vx},${vy2 + 8} ${vx - 6},${vy2 - 4} ${vx + 6},${vy2 - 4}" fill="${C_ARROW}"/>`;
  svg += `<circle cx="${vx}" cy="${vmy}" r="11" fill="#FFFFFF" stroke="${C_ARROW}" stroke-width="2"/>`;
  svg += `<text x="${vx}" y="${vmy + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">×</text>`;

  // 칸 5개 (ㄱ자)
  const cells = [
    { x: x0, y: y0, fill: C_DARK, tok: input.center },
    { x: x0 + cw, y: y0, fill: C_FILL, tok: input.right },
    { x: x0 + cw * 2, y: y0, fill: '#FFFFFF', tok: input.outRight },
    { x: x0, y: y0 + ch, fill: C_FILL, tok: input.bottom },
    { x: x0, y: y0 + ch * 2, fill: '#FFFFFF', tok: input.outBottom }
  ];
  for (const c of cells) {
    svg += `<rect x="${c.x}" y="${c.y}" width="${cw}" height="${ch}" fill="${c.fill}" stroke="${C_BORDER}" stroke-width="1.8"/>`;
    svg += renderToken(c.tok, c.x + cw / 2, c.y + ch / 2);
  }

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawLTablee506b: function (input) { return drawLTablee506b(input); }
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawCrossMulTablee506c(input)
 * 가로·세로 곱셈 화살표가 있는 ㄱ자(1×1) 또는 2×2 분수 곱셈표를 그린다.
 * 필드:
 *   mode: '1x1' | '2x2'
 *   1x1: { center: '3/4', top: '1/6', left: '1/4', rightAns: '㉠', botAns: '㉡' }
 *   2x2: { cells: [['3/5','2/3'],['5/6','1/4']], rowAns: ['㉠','㉡'], colAns: ['㉢','㉣'] }
 * 분수 문자열 표기: 'a/b' (진분수·가분수), 'w&a/b' (대분수), 일반 글자('㉠', '□', 자연수 등)
 */
function drawCrossMulTablee506c(input) {
  const C_BORDER = '#176E5C', C_FILL = '#D9F0E9', C_DARK = '#AEDDCF', C_ARROW = '#ED764B', C_TEXT = '#1B3A5B';
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function drawToken(str, cx, cy, isBlank) {
    const s = String(str).trim();
    if (!s) return '';
    if (isBlank || /^[□㉠㉡㉢㉣㉤]$/.test(s)) {
      const lbl = s === '□' ? '' : s;
      return '<rect x="' + (cx - 18) + '" y="' + (cy - 18) + '" width="36" height="36" rx="5" fill="#FFFFFF" stroke="' + C_BORDER + '" stroke-width="1.6"/>' +
        (lbl ? '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="17" font-weight="bold" fill="' + C_TEXT + '" font-family="sans-serif">' + esc(lbl) + '</text>' : '');
    }
    const mMix = s.match(/^(\d+)&(\d+)\/(\d+)$/);
    if (mMix) {
      const w = mMix[1], n = mMix[2], d = mMix[3];
      const wx = cx - 12, fx = cx + 7;
      return '<text x="' + wx + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="' + C_TEXT + '" font-family="sans-serif">' + esc(w) + '</text>' +
        '<text x="' + fx + '" y="' + (cy - 6) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="' + C_TEXT + '" font-family="sans-serif">' + esc(n) + '</text>' +
        '<line x1="' + (fx - 13) + '" y1="' + cy + '" x2="' + (fx + 13) + '" y2="' + cy + '" stroke="' + C_TEXT + '" stroke-width="1.6"/>' +
        '<text x="' + fx + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="' + C_TEXT + '" font-family="sans-serif">' + esc(d) + '</text>';
    }
    const mFrac = s.match(/^(\d+)\/(\d+)$/);
    if (mFrac) {
      const n = mFrac[1], d = mFrac[2];
      return '<text x="' + cx + '" y="' + (cy - 6) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="' + C_TEXT + '" font-family="sans-serif">' + esc(n) + '</text>' +
        '<line x1="' + (cx - 14) + '" y1="' + cy + '" x2="' + (cx + 14) + '" y2="' + cy + '" stroke="' + C_TEXT + '" stroke-width="1.6"/>' +
        '<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="' + C_TEXT + '" font-family="sans-serif">' + esc(d) + '</text>';
    }
    return '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="' + C_TEXT + '" font-family="sans-serif">' + esc(s) + '</text>';
  }
  function drawTopArrow(x1, x2, y) {
    const mx = (x1 + x2) / 2;
    return '<line x1="' + x1 + '" y1="' + y + '" x2="' + (x2 - 8) + '" y2="' + y + '" stroke="' + C_ARROW + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<polygon points="' + x2 + ',' + y + ' ' + (x2 - 11) + ',' + (y - 6) + ' ' + (x2 - 11) + ',' + (y + 6) + '" fill="' + C_ARROW + '"/>' +
      '<circle cx="' + mx + '" cy="' + y + '" r="11" fill="#FFFFFF" stroke="' + C_ARROW + '" stroke-width="2"/>' +
      '<text x="' + mx + '" y="' + (y + 5) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="' + C_TEXT + '" font-family="sans-serif">×</text>';
  }
  function drawLeftArrow(x, y1, y2) {
    const my = (y1 + y2) / 2;
    return '<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + (y2 - 8) + '" stroke="' + C_ARROW + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<polygon points="' + x + ',' + y2 + ' ' + (x - 6) + ',' + (y2 - 11) + ' ' + (x + 6) + ',' + (y2 - 11) + '" fill="' + C_ARROW + '"/>' +
      '<circle cx="' + x + '" cy="' + my + '" r="11" fill="#FFFFFF" stroke="' + C_ARROW + '" stroke-width="2"/>' +
      '<text x="' + x + '" y="' + (my + 5) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="' + C_TEXT + '" font-family="sans-serif">×</text>';
  }

  const cw = 68, ch = 56, x0 = 54, y0 = 42;
  if (input.mode === '1x1') {
    const W = x0 + cw * 3 + 16, H = y0 + ch * 3 + 14;
    let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    out += drawTopArrow(x0 + 8, x0 + cw * 2 - 4, y0 - 18);
    out += drawLeftArrow(x0 - 20, y0 + 8, y0 + ch * 2 - 4);
    const cells = [
      { r: 0, c: 0, fill: C_DARK, val: input.center, ans: false },
      { r: 0, c: 1, fill: C_FILL, val: input.top, ans: false },
      { r: 0, c: 2, fill: '#FFFFFF', val: input.rightAns, ans: true },
      { r: 1, c: 0, fill: C_FILL, val: input.left, ans: false },
      { r: 2, c: 0, fill: '#FFFFFF', val: input.botAns, ans: true }
    ];
    for (const cell of cells) {
      const x = x0 + cell.c * cw, y = y0 + cell.r * ch;
      out += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + cell.fill + '" stroke="' + C_BORDER + '" stroke-width="1.6"/>';
      out += drawToken(cell.val, x + cw / 2, y + ch / 2, cell.ans);
    }
    out += '</svg>';
    return out;
  }
  const W = x0 + cw * 3 + 16, H = y0 + ch * 3 + 14;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += drawTopArrow(x0 + 8, x0 + cw * 2 - 4, y0 - 18);
  out += drawLeftArrow(x0 - 20, y0 + 8, y0 + ch * 2 - 4);
  const g = input.cells || [['1/2', '1/3'], ['1/4', '1/5']];
  const rA = input.rowAns || ['㉠', '㉡'];
  const cA = input.colAns || ['㉢', '㉣'];
  const cells = [
    { r: 0, c: 0, fill: C_FILL, val: g[0][0], ans: false },
    { r: 0, c: 1, fill: C_FILL, val: g[0][1], ans: false },
    { r: 0, c: 2, fill: '#FFFFFF', val: rA[0], ans: true },
    { r: 1, c: 0, fill: C_FILL, val: g[1][0], ans: false },
    { r: 1, c: 1, fill: C_FILL, val: g[1][1], ans: false },
    { r: 1, c: 2, fill: '#FFFFFF', val: rA[1], ans: true },
    { r: 2, c: 0, fill: '#FFFFFF', val: cA[0], ans: true },
    { r: 2, c: 1, fill: '#FFFFFF', val: cA[1], ans: true }
  ];
  for (const cell of cells) {
    const x = x0 + cell.c * cw, y = y0 + cell.r * ch;
    out += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + cell.fill + '" stroke="' + C_BORDER + '" stroke-width="1.6"/>';
    out += drawToken(cell.val, x + cw / 2, y + ch / 2, cell.ans);
  }
  out += '</svg>';
  return out;
}

const NEW_TOOLS = {
  drawCrossMulTablee506c: drawCrossMulTablee506c
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawThreeFracArce506d(input)
 * 세 분수의 곱셈 호 화살표 연산 그림을 그린다.
 * 필드:
 *   start: 시작 분수 문자열 (예: 'F(1,3)' 또는 'M(1,2,3)')
 *   op1: 첫 번째 곱셈 식 (예: '× F(4,9)')
 *   op2: 두 번째 곱셈 식 (예: '× F(3,4)')
 *   end: 끝 빈칸 문자열 (예: '㉠' 또는 '□')
 * 예시: { "start": "F(1,3)", "op1": "× F(4,9)", "op2": "× F(3,4)", "end": "㉠" }
 */
function drawThreeFracArce506d(input) {
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function parseToken(str) {
    const s = String(str).trim();
    let hasMul = false;
    let body = s;
    if (body.startsWith('×')) {
      hasMul = true;
      body = body.slice(1).trim();
    }
    const mMatch = body.match(/^M\((\d+),(\d+),(\d+)\)$/);
    if (mMatch) {
      return { hasMul, type: 'mixed', w: mMatch[1], n: mMatch[2], d: mMatch[3] };
    }
    const fMatch = body.match(/^F\((\d+),(\d+)\)$/);
    if (fMatch) {
      return { hasMul, type: 'frac', n: fMatch[1], d: fMatch[2] };
    }
    return { hasMul, type: 'text', text: body };
  }

  function renderMath(cx, cy, str, color) {
    const t = parseToken(str);
    let out = '';
    if (t.type === 'frac') {
      const fx = t.hasMul ? cx + 9 : cx;
      if (t.hasMul) {
        out += `<text x="${cx - 14}" y="${cy + 6}" font-family="sans-serif" font-size="16" font-weight="bold" fill="${color}" text-anchor="middle">×</text>`;
      }
      const lineW = Math.max(t.n.length, t.d.length) * 10 + 8;
      out += `<text x="${fx}" y="${cy - 6}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${color}" text-anchor="middle">${esc(t.n)}</text>`;
      out += `<line x1="${fx - lineW / 2}" y1="${cy}" x2="${fx + lineW / 2}" y2="${cy}" stroke="${color}" stroke-width="1.8" />`;
      out += `<text x="${fx}" y="${cy + 16}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${color}" text-anchor="middle">${esc(t.d)}</text>`;
    } else if (t.type === 'mixed') {
      const offset = t.hasMul ? 8 : 0;
      if (t.hasMul) {
        out += `<text x="${cx - 21}" y="${cy + 6}" font-family="sans-serif" font-size="16" font-weight="bold" fill="${color}" text-anchor="middle">×</text>`;
      }
      const wx = cx - 10 + offset;
      const fx = cx + 6 + offset;
      const lineW = Math.max(t.n.length, t.d.length) * 9 + 6;
      out += `<text x="${wx}" y="${cy + 6}" font-family="sans-serif" font-size="16" font-weight="bold" fill="${color}" text-anchor="middle">${esc(t.w)}</text>`;
      out += `<text x="${fx}" y="${cy - 6}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${color}" text-anchor="middle">${esc(t.n)}</text>`;
      out += `<line x1="${fx - lineW / 2}" y1="${cy}" x2="${fx + lineW / 2}" y2="${cy}" stroke="${color}" stroke-width="1.8" />`;
      out += `<text x="${fx}" y="${cy + 16}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${color}" text-anchor="middle">${esc(t.d)}</text>`;
    } else {
      const txt = t. text === '□' ? '' : t.text;
      if (txt) {
        out += `<text x="${cx}" y="${cy + 6}" font-family="sans-serif" font-size="18" font-weight="bold" fill="${color}" text-anchor="middle">${esc(txt)}</text>`;
      }
    }
    return out;
  }

  const W = 300, H = 148;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // 호 화살표 선
  svg += `<path d="M 55 78 A 95 66 0 0 1 241 72" fill="none" stroke="#ED764B" stroke-width="3.5" stroke-linecap="round" />`;
  // 화살촉
  svg += `<polygon points="245,78 232,69 246,62" fill="#ED764B" />`;

  // 위쪽 연산 동그라미 2개
  const c1x = 112, c2x = 188, cy = 40, r = 28;
  svg += `<circle cx="${c1x}" cy="${cy}" r="${r}" fill="#D9F0E9" stroke="#176E5C" stroke-width="2" />`;
  svg += `<circle cx="${c2x}" cy="${cy}" r="${r}" fill="#D9F0E9" stroke="#176E5C" stroke-width="2" />`;

  svg += renderMath(c1x, cy, input.op1 || '× F(1,2)', '#1B3A5B');
  svg += renderMath(c2x, cy, input.op2 || '× F(1,3)', '#1B3A5B');

  // 왼쪽 시작 상자, 오른쪽 결과 상자
  const bW = 70, bH = 56, bY = 80;
  svg += `<rect x="20" y="${bY}" width="${bW}" height="${bH}" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="2" />`;
  svg += `<rect x="210" y="${bY}" width="${bW}" height="${bH}" rx="10" fill="#FFFFFF" stroke="#176E5C" stroke-width="2" />`;

  svg += renderMath(55, bY + bH / 2, input.start || 'F(1,2)', '#1B3A5B');
  svg += renderMath(245, bY + bH / 2, input.end || '㉠', '#E2553A');

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawThreeFracArce506d: function (input) {
    return drawThreeFracArce506d(input);
  }
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawArcMulBoxe507a(input) : 둥근 네모 두 개와 위쪽 곡선 화살표(타원 안 곱하는 수) 도식을 그린다.
 * 필드: { left: string, mult: string, right: string }
 * 예시: { left: '0.4', mult: '3', right: '□' }
 */
function drawArcMulBoxe507a(input) {
  const left = String(input.left ?? '');
  const mult = String(input.mult ?? '');
  const right = String(input.right ?? '');
  const W = 240, H = 132;
  const boxBox = (x, y, text) => {
    if (text === '□' || text === '㉠' || text === '㉡') {
      const lbl = text === '□' ? '' : `<text x="${x + 30}" y="${y + 37}" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${text}</text>`;
      return `<rect x="${x}" y="${y}" width="60" height="60" rx="10" fill="#FFFFFF" stroke="#176E5C" stroke-width="2.2"/>` + lbl;
    }
    return `<rect x="${x}" y="${y}" width="60" height="60" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>` +
      `<text x="${x + 30}" y="${y + 37}" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${text}</text>`;
  };
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">` +
    `<path d="M 65 58 Q 120 4 172 54" fill="none" stroke="#ED764B" stroke-width="3.2" stroke-linecap="round"/>` +
    `<polygon points="175,58 164,53 173,44" fill="#ED764B"/>` +
    `<ellipse cx="120" cy="27" rx="24" ry="15" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>` +
    `<text x="120" y="33" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${mult}</text>` +
    boxBox(35, 60, left) +
    boxBox(145, 60, right) +
    `</svg>`;
}

/**
 * drawArrowEqChaine507a(input) : 화살표(➔)로 이어진 곱셈 단계 식 상자를 그린다.
 * 필드: { steps: { text: string, blank?: string }[] }
 * 예시: { steps: [{ text: '16 × 2 = 32' }, { text: '1.6 × 2 = ', blank: '□' }] }
 */
function drawArrowEqChaine507a(input) {
  const steps = input.steps || [];
  const n = steps.length;
  const W = 336, rowH = 44, H = n * rowH + 20;
  let body = `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="12" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
  for (let i = 0; i < n; i++) {
    const st = steps[i];
    const cy = 20 + i * rowH + 16;
    let x = 24;
    if (i > 0) {
      body += `<path d="M ${x} ${cy - 5} L ${x + 12} ${cy - 5} L ${x + 12} ${cy - 10} L ${x + 22} ${cy - 2} L ${x + 12} ${cy + 6} L ${x + 12} ${cy + 1} L ${x} ${cy + 1} Z" fill="#ED764B"/>`;
      x += 32;
    }
    const t = String(st.text || '');
    body += `<text x="${x}" y="${cy + 4}" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">${t}</text>`;
    if (st.blank) {
      const bx = x + t.length * 10.5 + 6;
      const by = cy - 15;
      const lbl = st.blank === '□' ? '' : `<text x="${bx + 26}" y="${cy + 4}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${st.blank}</text>`;
      body += `<rect x="${bx}" y="${by}" width="52" height="30" rx="5" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>` + lbl;
    }
  }
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

const NEW_TOOLS = {
  drawArcMulBoxe507a,
  drawArrowEqChaine507a
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawFracStepE602a(input) : 소수 나눗셈을 분수의 나눗셈 또는 분수의 곱셈으로 바꾸어 계산하는 빈칸 등식을 그린다.
 * - mode: 'divNum' (a ÷ d = [b1]/den ÷ d = ([b2] ÷ d)/den = [b3]/den = [b4])
 *       | 'mulRecip' (a ÷ d = [b1]/den ÷ d = [b2]/den × 1/d = [b3]/den = [b4])
 * - a: string (나누어지는 소수, 예: "10.23")
 * - d: number|string (나누는 자연수, 예: 3)
 * - den: number|string (분모 10 또는 100)
 * - blanks: string[] (길이가 4인 기호 배열, 예: ["㉠","㉡","㉢","㉣"])
 * 예시: { mode: 'divNum', a: '10.23', d: 3, den: 100, blanks: ['㉠','㉡','㉢','㉣'] }
 */
function drawFracStepE602a(input) {
  const mode = input.mode || 'divNum';
  const a = String(input.a);
  const d = String(input.d);
  const den = String(input.den || 100);
  const B = input.blanks || ['㉠', '㉡', '㉢', '㉣'];
  const W = 340, H = 136;
  const colText = '#1B3A5B', colBorder = '#176E5C', colFill = '#D9F0E9';

  function box(x, y, w, h, label) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="' + colFill + '" stroke="' + colBorder + '" stroke-width="1.5"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 5) + '" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="' + colText + '">' + label + '</text>';
  }
  function txt(x, y, s, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-family="sans-serif" font-size="16" font-weight="bold" fill="' + colText + '">' + s + '</text>';
  }
  function fracBox(cx, cy, bw, label, denom) {
    const hw = Math.max(bw / 2 + 4, 22);
    return box(cx - bw / 2, cy - 30, bw, 24, label) +
      '<line x1="' + (cx - hw) + '" y1="' + cy + '" x2="' + (cx + hw) + '" y2="' + cy + '" stroke="' + colText + '" stroke-width="1.6"/>' +
      txt(cx, cy + 18, denom);
  }

  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  svg += '<rect x="6" y="6" width="' + (W - 12) + '" height="' + (H - 12) + '" rx="10" fill="#FFFFFF" stroke="' + colBorder + '" stroke-width="1.5"/>';

  // 1행: a ÷ d = [B0]/den ÷ d =
  const y1 = 42;
  const lhs = a + ' ÷ ' + d + ' =';
  svg += txt(22, y1 + 5, lhs, 'start');
  const f1x = 165;
  svg += fracBox(f1x, y1, 42, B[0], den);
  svg += txt(222, y1 + 5, '÷ ' + d + ' =');

  // 2행: ([B1] ÷ d)/den = [B2]/den = [B3]   또는   [B1]/den × 1/d = [B2]/den = [B3]
  const y2 = 100;
  if (mode === 'divNum') {
    const cx = 74;
    svg += box(cx - 42, y2 - 30, 38, 24, B[1]);
    svg += txt(cx + 16, y2 - 12, '÷ ' + d);
    svg += '<line x1="' + (cx - 46) + '" y1="' + y2 + '" x2="' + (cx + 42) + '" y2="' + y2 + '" stroke="' + colText + '" stroke-width="1.6"/>';
    svg += txt(cx - 2, y2 + 18, den);
    svg += txt(134, y2 + 5, '=');
  } else {
    const f2x = 54;
    svg += fracBox(f2x, y2, 42, B[1], den);
    svg += txt(94, y2 + 5, '×');
    const rcx = 118;
    svg += txt(rcx, y2 - 8, '1');
    svg += '<line x1="' + (rcx - 14) + '" y1="' + y2 + '" x2="' + (rcx + 14) + '" y2="' + y2 + '" stroke="' + colText + '" stroke-width="1.6"/>';
    svg += txt(rcx, y2 + 18, d);
    svg += txt(146, y2 + 5, '=');
  }

  const f3x = 186;
  svg += fracBox(f3x, y2, 42, B[2], den);
  svg += txt(228, y2 + 5, '=');
  svg += box(244, y2 - 13, 56, 28, B[3]);

  svg += '</svg>';
  return svg;
}

/**
 * drawDivArrowTableE602a(input) : 상단에 ÷ 화살표가 있는 2행 3열 나눗셈 표를 그린다.
 * - rows: [ [dividend1, divisor1, blank1], [dividend2, divisor2, blank2] ]
 * 예시: { rows: [['4.4', '8', '㉠'], ['19.6', '8', '㉡']] }
 */
function drawDivArrowTableE602a(input) {
  const rows = input.rows || [['4.4', '8', '㉠'], ['19.6', '8', '㉡']];
  const W = 280, H = 148;
  const colText = '#1B3A5B', colBorder = '#176E5C', colFill = '#D9F0E9', colDark = '#AEDDCF', colArrow = '#ED764B';

  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // 상단 화살표 + ÷ 원
  const ay = 24;
  svg += '<line x1="36" y1="' + ay + '" x2="178" y2="' + ay + '" stroke="' + colArrow + '" stroke-width="5" stroke-linecap="round"/>';
  svg += '<polygon points="194,' + ay + ' 174,' + (ay - 9) + ' 174,' + (ay + 9) + '" fill="' + colArrow + '"/>';
  svg += '<circle cx="110" cy="' + ay + '" r="14" fill="#FFFFFF" stroke="' + colArrow + '" stroke-width="2.2"/>';
  svg += '<text x="110" y="' + (ay + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="' + colText + '">÷</text>';

  // 2행 3열 표
  const tx = 28, ty = 48, cw = [76, 68, 80], rh = 42;
  const x0 = tx, x1 = tx + cw[0], x2 = x1 + cw[1], x3 = x2 + cw[2];

  for (let r = 0; r < 2; r++) {
    const y = ty + r * rh;
    svg += '<rect x="' + x0 + '" y="' + y + '" width="' + cw[0] + '" height="' + rh + '" fill="' + colFill + '" stroke="' + colBorder + '" stroke-width="1.5"/>';
    svg += '<rect x="' + x1 + '" y="' + y + '" width="' + cw[1] + '" height="' + rh + '" fill="' + colDark + '" stroke="' + colBorder + '" stroke-width="1.5"/>';
    svg += '<rect x="' + x2 + '" y="' + y + '" width="' + cw[2] + '" height="' + rh + '" fill="#FFFFFF" stroke="' + colBorder + '" stroke-width="1.5"/>';

    const row = rows[r];
    svg += '<text x="' + (x0 + cw[0] / 2) + '" y="' + (y + 27) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="' + colText + '">' + row[0] + '</text>';
    svg += '<text x="' + (x1 + cw[1] / 2) + '" y="' + (y + 27) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="' + colText + '">' + row[1] + '</text>';

    const bLabel = String(row[2]);
    if (bLabel === '□' || bLabel === '㉠' || bLabel === '㉡') {
      const bx = x2 + (cw[2] - 44) / 2, by = y + (rh - 26) / 2;
      svg += '<rect x="' + bx + '" y="' + by + '" width="44" height="26" rx="4" fill="' + colFill + '" stroke="' + colBorder + '" stroke-width="1.5"/>';
      if (bLabel !== '□') {
        svg += '<text x="' + (x2 + cw[2] / 2) + '" y="' + (y + 26) + '" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="' + colText + '">' + bLabel + '</text>';
      }
    } else {
      svg += '<text x="' + (x2 + cw[2] / 2) + '" y="' + (y + 27) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="' + colText + '">' + bLabel + '</text>';
    }
  }

  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawFracStepE602a: drawFracStepE602a,
  drawDivArrowTableE602a: drawDivArrowTableE602a
};


Object.assign(WS,NEW_TOOLS);}
{
function escXe602b(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function drawBlankBoxe602b(x, y, w, h, label, fs) {
  const rx = 4;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>` +
    (label && label !== '□' ? `<text x="${x + w / 2}" y="${y + h / 2 + (fs || 15) * 0.35}" font-family="sans-serif" font-size="${fs || 15}" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${escXe602b(label)}</text>` : '');
}

/**
 * drawFracDivZeroStepe602b(input) : 몫의 소수 첫째 자리에 0이 있는 (소수)÷(자연수)의 분수 변환 계산 과정을 그린다.
 * 필드: { a: string, d: number|string, b1: string, b2: string, b3: string, b4: string }
 * 예시: { "a": "8.2", "d": 4, "b1": "㉠", "b2": "㉡", "b3": "㉢", "b4": "㉣" }
 */
function drawFracDivZeroStepe602b(input) {
  const a = String(input.a), d = String(input.d);
  const b1 = input.b1 || '㉠', b2 = input.b2 || '㉡', b3 = input.b3 || '㉢', b4 = input.b4 || '㉣';
  const W = 336, H = 96, cy = 48;
  const lhs = `${a} ÷ ${d} =`;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<text x="10" y="${cy + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">${escXe602b(lhs)}</text>`;

  const x1 = 86, bw1 = 36, bh = 24;
  s += drawBlankBoxe602b(x1, cy - 28, bw1, bh, b1, 14);
  s += `<line x1="${x1 - 2}" y1="${cy}" x2="${x1 + bw1 + 2}" y2="${cy}" stroke="#1B3A5B" stroke-width="1.6"/>`;
  s += `<text x="${x1 + bw1 / 2}" y="${cy + 18}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">100</text>`;

  const xOp = x1 + bw1 + 6;
  s += `<text x="${xOp}" y="${cy + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">÷ ${escXe602b(d)} =</text>`;

  const x2 = xOp + 42, bw2 = 34;
  s += drawBlankBoxe602b(x2, cy - 28, bw2, bh, b2, 14);
  s += `<text x="${x2 + bw2 + 3}" y="${cy - 11}" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1B3A5B">÷ ${escXe602b(d)}</text>`;
  const fw2 = bw2 + 28;
  s += `<line x1="${x2 - 2}" y1="${cy}" x2="${x2 + fw2}" y2="${cy}" stroke="#1B3A5B" stroke-width="1.6"/>`;
  s += `<text x="${x2 + fw2 / 2}" y="${cy + 18}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">100</text>`;

  const xEq2 = x2 + fw2 + 5;
  s += `<text x="${xEq2}" y="${cy + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">=</text>`;

  const x3 = xEq2 + 13, bw3 = 36;
  s += drawBlankBoxe602b(x3, cy - 28, bw3, bh, b3, 14);
  s += `<line x1="${x3 - 2}" y1="${cy}" x2="${x3 + bw3 + 2}" y2="${cy}" stroke="#1B3A5B" stroke-width="1.6"/>`;
  s += `<text x="${x3 + bw3 / 2}" y="${cy + 18}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">100</text>`;

  const xEq3 = x3 + bw3 + 5;
  s += `<text x="${xEq3}" y="${cy + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">=</text>`;

  const x4 = xEq3 + 12, bw4 = 38;
  s += drawBlankBoxe602b(x4, cy - 12, bw4, bh, b4, 14);

  s += `</svg>`;
  return s;
}

/**
 * drawNatDivFracStepe602b(input) : (자연수)÷(자연수)의 몫을 분수를 거쳐 소수로 나타내는 식을 그린다.
 * 필드: { a: number|string, d: number|string, den10: number|string, b1: string, b2: string, b3: string }
 * 예시: { "a": 2, "d": 5, "den10": 10, "b1": "㉠", "b2": "㉡", "b3": "㉢" }
 */
function drawNatDivFracStepe602b(input) {
  const a = String(input.a), d = String(input.d), den10 = String(input.den10 || 10);
  const b1 = input.b1 || '㉠', b2 = input.b2 || '㉡', b3 = input.b3 || '㉢';
  const W = 290, H = 92, cy = 46;
  const lhs = `${a} ÷ ${d} =`;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<text x="16" y="${cy + 5}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">${escXe602b(lhs)}</text>`;

  const x1 = 92, bw = 40, bh = 25;
  s += drawBlankBoxe602b(x1, cy - 29, bw, bh, b1, 15);
  s += `<line x1="${x1 - 2}" y1="${cy}" x2="${x1 + bw + 2}" y2="${cy}" stroke="#1B3A5B" stroke-width="1.6"/>`;
  s += `<text x="${x1 + bw / 2}" y="${cy + 19}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${escXe602b(d)}</text>`;

  const xEq1 = x1 + bw + 10;
  s += `<text x="${xEq1}" y="${cy + 5}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">=</text>`;

  const x2 = xEq1 + 16;
  s += drawBlankBoxe602b(x2, cy - 29, bw, bh, b2, 15);
  s += `<line x1="${x2 - 2}" y1="${cy}" x2="${x2 + bw + 2}" y2="${cy}" stroke="#1B3A5B" stroke-width="1.6"/>`;
  s += `<text x="${x2 + bw / 2}" y="${cy + 19}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${escXe602b(den10)}</text>`;

  const xEq2 = x2 + bw + 10;
  s += `<text x="${xEq2}" y="${cy + 5}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">=</text>`;

  const x3 = xEq2 + 16;
  s += drawBlankBoxe602b(x3, cy - 13, 46, bh, b3, 15);

  s += `</svg>`;
  return s;
}

/**
 * drawEstDotCarde602b(input) : 어림셈 식과 몫의 소수점 위치 찾기 상자를 그린다.
 * 필드: { expr: string, b1: string, b2: string, b3: string, digits: string[], dotLabels: [string, string] }
 * 예시: { "expr": "12.84 ÷ 3", "b1": "㉠", "b2": "㉡", "b3": "㉢", "digits": ["4","2","8"], "dotLabels": ["㉣","㉤"] }
 */
function drawEstDotCarde602b(input) {
  const expr = String(input.expr || '');
  const b1 = input.b1 || '㉠', b2 = input.b2 || '㉡', b3 = input.b3 || '㉢';
  const digits = input.digits || ['4', '2', '8'];
  const dl = input.dotLabels || ['㉣', '㉤'];
  const W = 310, H = 162;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<rect x="10" y="10" width="${W - 20}" height="${H - 20}" rx="12" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
  s += `<text x="${W / 2}" y="38" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${escXe602b(expr)}</text>`;

  s += `<rect x="28" y="54" width="46" height="24" rx="12" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.2"/>`;
  s += `<text x="51" y="71" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1B3A5B" text-anchor="middle">어림</text>`;

  s += drawBlankBoxe602b(86, 53, 38, 26, b1, 15);
  s += `<text x="134" y="71" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">÷</text>`;
  s += drawBlankBoxe602b(144, 53, 34, 26, b2, 15);

  s += `<path d="M 188 66 L 202 66 M 197 61 L 203 66 L 197 71" fill="none" stroke="#ED764B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<text x="217" y="71" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">약</text>`;
  s += drawBlankBoxe602b(230, 53, 42, 26, b3, 15);

  s += `<rect x="28" y="102" width="46" height="24" rx="12" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.2"/>`;
  s += `<text x="51" y="119" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1B3A5B" text-anchor="middle">몫</text>`;

  const x0 = 96, step = 42;
  for (let i = 0; i < digits.length; i++) {
    const dx = x0 + i * step;
    s += `<text x="${dx}" y="118" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${escXe602b(digits[i])}</text>`;
    if (i < digits.length - 1) {
      s += drawBlankBoxe602b(dx + 10, 114, 22, 22, dl[i], 13);
    }
  }

  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawFracDivZeroStepe602b,
  drawNatDivFracStepe602b,
  drawEstDotCarde602b
};


Object.assign(WS,NEW_TOOLS);}
{
function escE603a(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function drawBlankBoxE603a(x, y, w, h, label) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>' +
    (label ? '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 5) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#E2553A">' + escE603a(label) + '</text>' : '');
}

/**
 * drawTapeCompareE603a(input) : 두 수의 크기를 띠 막대 두 줄((가), (나))로 비교하는 그림을 그린다.
 * 필드: { topLabel?: string, bottomLabel?: string, topCount: number, bottomCount: number }
 * 예시: { topLabel: '(가)', bottomLabel: '(나)', topCount: 4, bottomCount: 7 }
 */
function drawTapeCompareE603a(input) {
  var topLabel = input.topLabel || '(가)';
  var bottomLabel = input.bottomLabel || '(나)';
  var a = Math.max(1, Number(input.topCount) || 4);
  var b = Math.max(1, Number(input.bottomCount) || 7);
  var maxN = Math.max(a, b);
  var cellW = Math.min(26, Math.floor(240 / maxN));
  var cellH = 26;
  var x0 = 56;
  var W = Math.min(340, x0 + maxN * cellW + 24);
  var H = 96;
  var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<text x="28" y="34" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + escE603a(topLabel) + '</text>';
  for (var i = 0; i < a; i++) {
    out += '<rect x="' + (x0 + i * cellW) + '" y="16" width="' + cellW + '" height="' + cellH + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';
  }
  out += '<text x="28" y="74" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + escE603a(bottomLabel) + '</text>';
  for (var j = 0; j < b; j++) {
    out += '<rect x="' + (x0 + j * cellW) + '" y="56" width="' + cellW + '" height="' + cellH + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
  }
  out += '</svg>';
  return out;
}

function renderTokensLineE603a(tokens, x, y) {
  var cx = x;
  var svg = '';
  for (var i = 0; i < tokens.length; i++) {
    var tk = String(tokens[i]);
    if (tk.charAt(0) === '[' && tk.charAt(tk.length - 1) === ']') {
      var lbl = tk.slice(1, -1);
      svg += drawBlankBoxE603a(cx, y - 19, 30, 26, lbl);
      cx += 34;
    } else {
      svg += '<text x="' + cx + '" y="' + y + '" font-size="16" fill="#1B3A5B">' + escE603a(tk) + '</text>';
      cx += tk.length * 10 + 4;
    }
  }
  return svg;
}

/**
 * drawRatioReadTreeE603a(input) : 비(a : b)를 읽는 4가지 방법 가지 그림을 그린다.
 * 필드: { ratioText: string, lines: string[][] } (각 줄은 문자열 배열이며 '[㉠]' 형태는 빈칸 상자로 그림)
 * 예시: { ratioText: '3 : 5', lines: [['3 대 ', '[㉠]'], ['[㉡]', '에 대한 3의 비'], ['3의 ', '[㉢]', '에 대한 비'], ['[㉣]', '과 5의 비']] }
 */
function drawRatioReadTreeE603a(input) {
  var ratioText = input.ratioText || '3 : 5';
  var lines = input.lines || [];
  var W = 330;
  var H = 176;
  var ys = [30, 68, 106, 144];
  var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<rect x="12" y="68" width="76" height="38" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
  out += '<text x="50" y="93" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">' + escE603a(ratioText) + '</text>';
  out += '<path d="M 96 87 L 114 87 M 108 81 L 115 87 L 108 93" fill="none" stroke="#ED764B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
  out += '<path d="M 138 30 L 124 30 L 124 144 L 138 144 M 124 68 L 138 68 M 124 106 L 138 106" fill="none" stroke="#176E5C" stroke-width="1.5"/>';
  for (var i = 0; i < lines.length && i < 4; i++) {
    out += renderTokensLineE603a(lines[i], 146, ys[i] + 5);
  }
  out += '</svg>';
  return out;
}

/**
 * drawFractionShapeE603a(input) : 등분된 도형(정사각형 대각선, 삼각형, 평행사변형, 직각삼각형, 정오각형)에 색칠한 그림을 그린다.
 * 필드: { shape: 'diagSquare'|'triCenter'|'paraStrip'|'rightTri9'|'pentagon', shaded: number }
 * 예시: { shape: 'pentagon', shaded: 4 }
 */
function drawFractionShapeE603a(input) {
  var shape = input.shape || 'diagSquare';
  var shaded = Number(input.shaded) || 1;
  var W = 180, H = 150;
  var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  var polys = [];
  if (shape === 'diagSquare') {
    polys = [
      '35,20 145,20 90,75',
      '145,20 145,130 90,75',
      '145,130 35,130 90,75',
      '35,130 35,20 90,75'
    ];
  } else if (shape === 'triCenter') {
    polys = [
      '90,20 30,130 90,93',
      '90,20 90,93 150,130',
      '30,130 150,130 90,93'
    ];
  } else if (shape === 'paraStrip') {
    var x0 = 25, dx = 26, s = 18;
    for (var i = 0; i < 4; i++) {
      var a = x0 + i * dx, b = a + dx;
      polys.push((a + s) + ',25 ' + (b + s) + ',25 ' + b + ',125 ' + a + ',125');
    }
  } else if (shape === 'rightTri9') {
    var ox = 35, oy = 15, u = 36;
    for (var r = 0; r < 3; r++) {
      var y1 = oy + r * u, y2 = y1 + u;
      for (var c = 0; c <= r; c++) {
        var x1 = ox + c * u, x2 = x1 + u;
        polys.push(x1 + ',' + y1 + ' ' + x1 + ',' + y2 + ' ' + x2 + ',' + y2);
        if (c < r) {
          polys.push(x1 + ',' + y1 + ' ' + x2 + ',' + y1 + ' ' + x2 + ',' + y2);
        }
      }
    }
  } else if (shape === 'pentagon') {
    var cx = 90, cy = 78, R = 58;
    var pts = [];
    for (var k = 0; k < 5; k++) {
      var ang = (-90 + k * 72) * Math.PI / 180;
      pts.push([Math.round(cx + R * Math.cos(ang)), Math.round(cy + R * Math.sin(ang))]);
    }
    for (var m = 0; m < 5; m++) {
      var p1 = pts[m], p2 = pts[(m + 1) % 5];
      polys.push(cx + ',' + cy + ' ' + p1[0] + ',' + p1[1] + ' ' + p2[0] + ',' + p2[1]);
    }
  }
  for (var p = 0; p < polys.length; p++) {
    var fill = p < shaded ? '#AEDDCF' : '#FFFFFF';
    out += '<polygon points="' + polys[p] + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.5"/>';
  }
  out += '</svg>';
  return out;
}

const NEW_TOOLS = {
  drawTapeCompareE603a: drawTapeCompareE603a,
  drawRatioReadTreeE603a: drawRatioReadTreeE603a,
  drawFractionShapeE603a: drawFractionShapeE603a
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawPercentShadede603b(input) : 다양한 등분 도형(마름모 4등분, 직사각형 빗선 삼각형 8등분, 육각별 12등분)의 색칠된 부분을 그린다.
 * 필드:
 *   - shape: 'diamond4' | 'rectTri8' | 'hexStar12'
 *   - shaded: number[] (색칠할 영역 인덱스 배열, 0부터 시작)
 * 예시: { "shape": "diamond4", "shaded": [0, 2] }
 */
function drawPercentShadede603b(input) {
  const shape = input.shape || 'diamond4';
  const shaded = new Set(input.shaded || []);
  const W = 220, H = 170;
  const stroke = '#176E5C', fill = '#AEDDCF', bg = '#FFFFFF', dash = '#1B3A5B';
  let body = '';

  if (shape === 'diamond4') {
    const cx = 110, cy = 85, r = 68;
    const pts = [
      `${cx},${cy - r} ${cx - r},${cy} ${cx},${cy}`,
      `${cx},${cy - r} ${cx + r},${cy} ${cx},${cy}`,
      `${cx - r},${cy} ${cx},${cy + r} ${cx},${cy}`,
      `${cx + r},${cy} ${cx},${cy + r} ${cx},${cy}`
    ];
    for (let i = 0; i < 4; i++) {
      body += `<polygon points="${pts[i]}" fill="${shaded.has(i) ? fill : bg}" stroke="none"/>`;
    }
    body += `<polygon points="${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}" fill="none" stroke="${stroke}" stroke-width="2"/>`;
    body += `<line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy + r}" stroke="${dash}" stroke-width="1.3" stroke-dasharray="4,3"/>`;
    body += `<line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${dash}" stroke-width="1.3" stroke-dasharray="4,3"/>`;
  } else if (shape === 'rectTri8') {
    const x0 = 30, y0 = 25, cw = 40, ch = 120;
    for (let k = 0; k < 4; k++) {
      const xL = x0 + k * cw, xR = xL + cw, yT = y0, yB = y0 + ch;
      const triLow = `${xL},${yT} ${xL},${yB} ${xR},${yB}`;
      const triHigh = `${xL},${yT} ${xR},${yT} ${xR},${yB}`;
      body += `<polygon points="${triLow}" fill="${shaded.has(2 * k) ? fill : bg}" stroke="none"/>`;
      body += `<polygon points="${triHigh}" fill="${shaded.has(2 * k + 1) ? fill : bg}" stroke="none"/>`;
      body += `<line x1="${xL}" y1="${yT}" x2="${xR}" y2="${yB}" stroke="${stroke}" stroke-width="1.5"/>`;
      if (k > 0) {
        body += `<line x1="${xL}" y1="${yT}" x2="${xL}" y2="${yB}" stroke="${dash}" stroke-width="1.3" stroke-dasharray="4,3"/>`;
      }
    }
    body += `<rect x="${x0}" y="${y0}" width="${cw * 4}" height="${ch}" fill="none" stroke="${stroke}" stroke-width="2"/>`;
  } else if (shape === 'hexStar12') {
    const cx = 110, cy = 85, s = 38, h = s * Math.sqrt(3) / 2;
    const V = [
      [cx, cy - 2 * h],
      [cx - 1.5 * s, cy - h], [cx - 0.5 * s, cy - h], [cx + 0.5 * s, cy - h], [cx + 1.5 * s, cy - h],
      [cx - s, cy], [cx, cy], [cx + s, cy],
      [cx - 1.5 * s, cy + h], [cx - 0.5 * s, cy + h], [cx + 0.5 * s, cy + h], [cx + 1.5 * s, cy + h],
      [cx, cy + 2 * h]
    ];
    const tris = [
      [0, 2, 3],
      [1, 5, 2], [2, 5, 6], [2, 6, 3], [3, 6, 7], [3, 7, 4],
      [5, 8, 9], [5, 9, 6], [6, 9, 10], [6, 10, 7], [7, 10, 11],
      [9, 12, 10]
    ];
    const pStr = (idxArr) => idxArr.map(i => `${V[i][0].toFixed(1)},${V[i][1].toFixed(1)}`).join(' ');
    for (let i = 0; i < 12; i++) {
      body += `<polygon points="${pStr(tris[i])}" fill="${shaded.has(i) ? fill : bg}" stroke="none"/>`;
    }
    const outerEdges = [
      [0, 2], [2, 1], [1, 5], [5, 8], [8, 9], [9, 12],
      [12, 10], [10, 11], [11, 7], [7, 4], [4, 3], [3, 0]
    ];
    const innerLines = [
      [1, 4], [8, 11], [5, 7],
      [0, 8], [2, 12], [4, 12],
      [0, 11], [1, 12], [3, 12]
    ];
    for (const [a, b] of innerLines) {
      body += `<line x1="${V[a][0].toFixed(1)}" y1="${V[a][1].toFixed(1)}" x2="${V[b][0].toFixed(1)}" y2="${V[b][1].toFixed(1)}" stroke="${dash}" stroke-width="1.2" stroke-dasharray="3,3"/>`;
    }
    for (const [a, b] of outerEdges) {
      body += `<line x1="${V[a][0].toFixed(1)}" y1="${V[a][1].toFixed(1)}" x2="${V[b][0].toFixed(1)}" y2="${V[b][1].toFixed(1)}" stroke="${stroke}" stroke-width="2"/>`;
    }
  }

  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

const NEW_TOOLS = {
  drawPercentShadede603b: function (input) { return drawPercentShadede603b(input); }
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawLongDivBoxe605a(input) : 소수 나눗셈 세로셈과 빈칸 상자를 그린다.
 * 필드:
 *  - divisor: 나누는 수 문자열 또는 '□', '㉠' (예: '0.4', '2.4', '□')
 *  - dividend: 나누어지는 수 토큰 배열 (예: ['2', '.', '8'], ['2', '8', '.', '㉠'])
 *  - q: 몫 토큰 배열 (예: ['[㉠]'], ['□', '2'], ['8'])
 *  - rows: 아래 계산 줄 배열 [{ tokens: 배열, colStart?: 정수, line?: 불리언, mergedBox?: 불리언 }]
 *    - tokens의 원소가 '[□]' 또는 '[㉠]' 이면 빈칸 상자로 그리고, mergedBox:true 이면 토큰 전체를 하나의 긴 빈칸 상자로 그린다.
 * 예시: { divisor: '0.4', dividend: ['2', '.', '8'], q: ['[㉠]'], rows: [{ tokens: ['[㉡]'], colStart: 0, line: true, mergedBox: true }, { tokens: ['0'], colStart: 2 }] }
 */
function drawLongDivBoxe605a(input) {
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const divisor = String(input.divisor || '');
  const dividend = input.dividend || [];
  const q = input.q || [];
  const rows = input.rows || [];

  const isBoxToken = (t) => /^\[.*\]$/.test(String(t)) || t === '□' || t === '㉠' || t === '㉡' || t === '㉢' || t === '㉣' || t === '㉤';
  const boxLabel = (t) => {
    const s = String(t);
    if (s.startsWith('[') && s.endsWith(']')) return s.slice(1, -1);
    return s;
  };

  // 각 열의 x 중심 좌표 계산 (소수점은 좁은 열로 처리)
  const colWidths = dividend.map((t) => (t === '.' ? 14 : 32));
  const divBox = isBoxToken(divisor);
  const divW = divBox ? 44 : Math.max(36, divisor.length * 14 + 10);
  const leftPad = 24;
  const bracketX = leftPad + divW + 8;
  const startX = bracketX + 12;

  const colX = [];
  let curX = startX;
  for (let i = 0; i < colWidths.length; i++) {
    colX.push(curX + colWidths[i] / 2);
    curX += colWidths[i];
  }
  const endX = curX + 8;
  const totalW = Math.min(340, Math.max(180, endX + 24));

  const rowH = 36;
  const qY = 28;
  const divY = 66;
  const totalH = divY + 20 + rows.length * rowH + 16;

  const out = [];
  out.push(`<svg viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" xmlns="http://www.w3.org/2000/svg">`);

  const drawBox = (cx, cy, w, h, label) => {
    const x = cx - w / 2;
    const y = cy - h / 2;
    out.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w}" height="${h}" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`);
    if (label && label !== ' ') {
      out.push(`<text x="${cx.toFixed(1)}" y="${(cy + 6).toFixed(1)}" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">${esc(label)}</text>`);
    }
  };

  const drawText = (cx, cy, txt) => {
    out.push(`<text x="${cx.toFixed(1)}" y="${(cy + 6).toFixed(1)}" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B">${esc(txt)}</text>`);
  };

  // 몫 (q): 오른쪽 정렬로 소수점 아닌 열에 배치하거나, colStart 지정 가능
  const nonDotCols = [];
  for (let i = 0; i < dividend.length; i++) {
    if (dividend[i] !== '.') nonDotCols.push(i);
  }
  const qOffset = Math.max(0, nonDotCols.length - q.length);
  for (let i = 0; i < q.length; i++) {
    const tok = q[i];
    if (tok === '' || tok === null) continue;
    const colIdx = nonDotCols[qOffset + i] !== undefined ? nonDotCols[qOffset + i] : dividend.length - 1;
    const cx = colX[colIdx];
    if (isBoxToken(tok)) {
      drawBox(cx, qY, 28, 28, boxLabel(tok));
    } else {
      drawText(cx, qY, tok);
    }
  }

  // 나눗셈 기호 (괄호와 윗선)
  const topLineY = divY - 20;
  const botCurveY = divY + 12;
  out.push(`<path d="M ${(bracketX - 4).toFixed(1)} ${topLineY} Q ${(bracketX + 5).toFixed(1)} ${((topLineY + botCurveY) / 2).toFixed(1)} ${(bracketX - 4).toFixed(1)} ${botCurveY}" fill="none" stroke="#1B3A5B" stroke-width="2"/>`);
  out.push(`<line x1="${(bracketX - 4).toFixed(1)}" y1="${topLineY}" x2="${endX.toFixed(1)}" y2="${topLineY}" stroke="#1B3A5B" stroke-width="2"/>`);

  // 나누는 수
  const divCx = leftPad + divW / 2;
  if (divBox) {
    drawBox(divCx, divY, 38, 28, boxLabel(divisor));
  } else {
    drawText(divCx, divY, divisor);
  }

  // 나누어지는 수
  for (let i = 0; i < dividend.length; i++) {
    const tok = dividend[i];
    const cx = colX[i];
    if (isBoxToken(tok)) {
      drawBox(cx, divY, 28, 28, boxLabel(tok));
    } else {
      drawText(cx, divY, tok);
    }
  }

  // 아래 계산 줄들
  for (let r = 0; r < rows.length; r++) {
    const row = rows[r];
    const ry = divY + (r + 1) * rowH;
    const tokens = row.tokens || [];
    const cStart = row.colStart !== undefined ? row.colStart : Math.max(0, nonDotCols.length - tokens.length);

    if (row.mergedBox) {
      const firstCol = nonDotCols[cStart] !== undefined ? nonDotCols[cStart] : 0;
      const lastCol = nonDotCols[Math.min(nonDotCols.length - 1, cStart + (row.span || nonDotCols.length) - 1)];
      const x1 = colX[firstCol] - 14;
      const x2 = colX[lastCol] + 14;
      const cx = (x1 + x2) / 2;
      drawBox(cx, ry, Math.max(36, x2 - x1), 28, boxLabel(tokens[0]));
    } else {
      for (let i = 0; i < tokens.length; i++) {
        const tok = tokens[i];
        if (tok === '' || tok === null) continue;
        const colIdx = row.rawCols ? cStart + i : (nonDotCols[cStart + i] !== undefined ? nonDotCols[cStart + i] : dividend.length - 1);
        const cx = colX[colIdx];
        if (isBoxToken(tok)) {
          drawBox(cx, ry, 28, 28, boxLabel(tok));
        } else {
          drawText(cx, ry, tok);
        }
      }
    }

    if (row.line) {
      const lineY = ry + 18;
      out.push(`<line x1="${(bracketX + 2).toFixed(1)}" y1="${lineY}" x2="${endX.toFixed(1)}" y2="${lineY}" stroke="#1B3A5B" stroke-width="1.8"/>`);
    }
  }

  out.push(`</svg>`);
  return out.join('');
}

const NEW_TOOLS = {
  drawLongDivBoxe605a: function (input) {
    return drawLongDivBoxe605a(input);
  }
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawRemGridCrossE605B(input) : 가로·세로 나눗셈의 자연수 몫(네모)과 나머지(타원)를 채우는 ㄱ자 격자 그림을 그린다.
 * 필드:
 *   - dividend: 나누어지는 수 문자열 (예: "32.4")
 *   - hDiv: 가로 나누는 수 문자열 (예: "7")
 *   - vDiv: 세로 나누는 수 문자열 (예: "4")
 *   - hQuot: 가로 몫 표시 문자열 (예: "㉠")
 *   - hRem: 가로 나머지 표시 문자열 (예: "㉡")
 *   - vQuot: 세로 몫 표시 문자열 (예: "㉢")
 *   - vRem: 세로 나머지 표시 문자열 (예: "㉣")
 * 예시: { dividend: "32.4", hDiv: "7", vDiv: "4", hQuot: "㉠", hRem: "㉡", vQuot: "㉢", vRem: "㉣" }
 */
function drawRemGridCrossE605B(input) {
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const dividend = esc(input.dividend);
  const hDiv = esc(input.hDiv);
  const vDiv = esc(input.vDiv);
  const hQuot = esc(input.hQuot || '㉠');
  const hRem = esc(input.hRem || '㉡');
  const vQuot = esc(input.vQuot || '㉢');
  const vRem = esc(input.vRem || '㉣');

  const W = 310, H = 225;
  const x0 = 56, y0 = 42, cw = 64, ch = 36;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // 상단 가로 화살표와 나눗셈 기호
  out += '<line x1="' + (x0 + 6) + '" y1="20" x2="' + (x0 + cw * 2 - 14) + '" y2="20" stroke="#AEDDCF" stroke-width="5" stroke-linecap="round"/>';
  out += '<polygon points="' + (x0 + cw * 2 - 4) + ',20 ' + (x0 + cw * 2 - 18) + ',12 ' + (x0 + cw * 2 - 18) + ',28" fill="#AEDDCF"/>';
  out += '<circle cx="' + (x0 + cw) + '" cy="20" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  out += '<text x="' + (x0 + cw) + '" y="25" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">÷</text>';

  // 좌측 세로 화살표와 나눗셈 기호
  out += '<line x1="26" y1="' + (y0 + 6) + '" x2="26" y2="' + (y0 + ch * 2 - 12) + '" stroke="#AEDDCF" stroke-width="5" stroke-linecap="round"/>';
  out += '<polygon points="26,' + (y0 + ch * 2 - 2) + ' 18,' + (y0 + ch * 2 - 16) + ' 34,' + (y0 + ch * 2 - 16) + '" fill="#AEDDCF"/>';
  out += '<circle cx="26" cy="' + (y0 + ch) + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  out += '<text x="26" y="' + (y0 + ch + 5) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">÷</text>';

  // 격자 칸: (0,0) 나누어지는 수, (1,0) 가로 나누는 수, (2,0) 가로 몫, (0,1) 세로 나누는 수, (0,2) 세로 몫
  out += '<rect x="' + x0 + '" y="' + y0 + '" width="' + cw + '" height="' + ch + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>';
  out += '<text x="' + (x0 + cw / 2) + '" y="' + (y0 + 24) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + dividend + '</text>';

  out += '<rect x="' + (x0 + cw) + '" y="' + y0 + '" width="' + cw + '" height="' + ch + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>';
  out += '<text x="' + (x0 + cw * 1.5) + '" y="' + (y0 + 24) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + hDiv + '</text>';

  out += '<rect x="' + (x0 + cw * 2) + '" y="' + y0 + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
  out += '<text x="' + (x0 + cw * 2.5) + '" y="' + (y0 + 24) + '" font-size="16" font-weight="bold" fill="#E2553A" text-anchor="middle">' + hQuot + '</text>';

  out += '<rect x="' + x0 + '" y="' + (y0 + ch) + '" width="' + cw + '" height="' + ch + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>';
  out += '<text x="' + (x0 + cw / 2) + '" y="' + (y0 + ch + 24) + '" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + vDiv + '</text>';

  out += '<rect x="' + x0 + '" y="' + (y0 + ch * 2) + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
  out += '<text x="' + (x0 + cw / 2) + '" y="' + (y0 + ch * 2 + 24) + '" font-size="16" font-weight="bold" fill="#E2553A" text-anchor="middle">' + vQuot + '</text>';

  // 가로 나머지 타원
  const hCx = x0 + cw * 3 + 38, hCy = y0 + ch / 2;
  out += '<line x1="' + (x0 + cw * 3) + '" y1="' + hCy + '" x2="' + (hCx - 28) + '" y2="' + hCy + '" stroke="#176E5C" stroke-width="1.8"/>';
  out += '<ellipse cx="' + hCx + '" cy="' + hCy + '" rx="28" ry="17" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
  out += '<text x="' + hCx + '" y="' + (hCy + 6) + '" font-size="16" font-weight="bold" fill="#E2553A" text-anchor="middle">' + hRem + '</text>';

  // 세로 나머지 타원
  const vCx = x0 + cw / 2, vCy = y0 + ch * 3 + 27;
  out += '<line x1="' + vCx + '" y1="' + (y0 + ch * 3) + '" x2="' + vCx + '" y2="' + (vCy - 17) + '" stroke="#176E5C" stroke-width="1.8"/>';
  out += '<ellipse cx="' + vCx + '" cy="' + vCy + '" rx="28" ry="17" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
  out += '<text x="' + vCx + '" y="' + (vCy + 6) + '" font-size="16" font-weight="bold" fill="#E2553A" text-anchor="middle">' + vRem + '</text>';

  out += '</svg>';
  return out;
}

const NEW_TOOLS = {
  drawRemGridCrossE605B: function (input) { return drawRemGridCrossE605B(input); }
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawTermTreee606a(input) : 비(a : b)의 전항·후항·항 연결 도식(11쪽 1번)을 그린다.
 * 필드: a(number), b(number), topLabel(string, 위쪽 상자), leftLabel(string, 왼쪽 아래 상자), rightLabel(string, 오른쪽 아래 상자)
 * 예시: { "a": 7, "b": 9, "topLabel": "㉠", "leftLabel": "㉡", "rightLabel": "㉢" }
 */
function drawTermTreee606a(input) {
  const a = input.a, b = input.b;
  const topL = String(input.topLabel || '');
  const leftL = String(input.leftLabel || '');
  const rightL = String(input.rightLabel || '');
  const W = 240, H = 160;
  const xA = 88, xC = 120, xB = 152, yMid = 84;
  function box(cx, cy, w, h, txt) {
    return '<rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>' +
      '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">' + txt + '</text>';
  }
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  // 위쪽 괄호선: xA, xB -> 위 상자
  svg += '<path d="M ' + xA + ' ' + (yMid - 18) + ' L ' + xA + ' 54 L ' + xB + ' 54 L ' + xB + ' ' + (yMid - 18) + '" fill="none" stroke="#ED764B" stroke-width="1.8"/>';
  svg += '<line x1="' + xC + '" y1="54" x2="' + xC + '" y2="42" stroke="#ED764B" stroke-width="1.8"/>';
  svg += box(xC, 25, 54, 30, topL);
  // 중앙 비 a : b
  svg += '<text x="' + xA + '" y="' + (yMid + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + a + '</text>';
  svg += '<text x="' + xC + '" y="' + (yMid + 5) + '" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">:</text>';
  svg += '<text x="' + xB + '" y="' + (yMid + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + b + '</text>';
  // 아래쪽 세로선 및 두 상자
  svg += '<line x1="' + xA + '" y1="' + (yMid + 14) + '" x2="' + xA + '" y2="114" stroke="#ED764B" stroke-width="1.8"/>';
  svg += '<line x1="' + xB + '" y1="' + (yMid + 14) + '" x2="' + xB + '" y2="114" stroke="#ED764B" stroke-width="1.8"/>';
  svg += box(xA, 131, 54, 30, leftL);
  svg += box(xB, 131, 54, 30, rightL);
  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawTermTreee606a: drawTermTreee606a
};


Object.assign(WS,NEW_TOOLS);}
{
/**
 * drawGearPairE606b(input) : 맞물려 돌아가는 두 톱니바퀴 ㉮, ㉯를 그린다.
 * - 필드: leftLabel?(기본 '㉮'), rightLabel?(기본 '㉯')
 * - 예시: { "leftLabel": "㉮", "rightLabel": "㉯" }
 */
function drawGearPairE606b(input) {
  const L = (input && input.leftLabel) || '㉮';
  const R = (input && input.rightLabel) || '㉯';
  function gearPath(cx, cy, rOuter, rInner, teeth, rotDeg) {
    const step = (Math.PI * 2) / teeth;
    const d = [];
    for (let i = 0; i < teeth; i++) {
      const a0 = (rotDeg * Math.PI) / 180 + i * step;
      const a1 = a0 + step * 0.18;
      const a2 = a0 + step * 0.42;
      const a3 = a0 + step * 0.60;
      const a4 = a0 + step;
      const pts = [
        [cx + rInner * Math.cos(a0), cy + rInner * Math.sin(a0)],
        [cx + rOuter * Math.cos(a1), cy + rOuter * Math.sin(a1)],
        [cx + rOuter * Math.cos(a2), cy + rOuter * Math.sin(a2)],
        [cx + rInner * Math.cos(a3), cy + rInner * Math.sin(a3)],
        [cx + rInner * Math.cos(a4), cy + rInner * Math.sin(a4)]
      ];
      for (let j = 0; j < pts.length; j++) {
        d.push((i === 0 && j === 0 ? 'M' : 'L') + pts[j][0].toFixed(1) + ' ' + pts[j][1].toFixed(1));
      }
    }
    return d.join(' ') + ' Z';
  }
  const g1 = gearPath(100, 74, 56, 46, 16, 0);
  const g2 = gearPath(192, 86, 40, 32, 12, 14);
  return (
    '<svg viewBox="0 0 260 150" width="260" height="150" xmlns="http://www.w3.org/2000/svg">' +
    '<path d="' + g1 + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="2" stroke-linejoin="round"/>' +
    '<circle cx="100" cy="74" r="36" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>' +
    '<circle cx="100" cy="74" r="14" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>' +
    '<text x="100" y="80" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + L + '</text>' +
    '<path d="' + g2 + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="2" stroke-linejoin="round"/>' +
    '<circle cx="192" cy="86" r="24" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>' +
    '<circle cx="192" cy="86" r="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>' +
    '<text x="192" y="92" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">' + R + '</text>' +
    '</svg>'
  );
}

const NEW_TOOLS = {
  drawGearPairE606b: drawGearPairE606b
};


Object.assign(WS,NEW_TOOLS);}
{
function drawFunnelMachinee202dFix2(input) {
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const drawBox = (x, y, w, h, label, rx = 4) => {
    let r = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
    if (label && label !== '□') {
      r += `<text x="${x + w / 2}" y="${y + h / 2 + 6}" text-anchor="middle" font-size="17" font-weight="700" fill="#E2553A" font-family="sans-serif">${esc(label)}</text>`;
    }
    return r;
  };
  const W = 210, H = 144;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<text x="77" y="22" text-anchor="middle" font-size="17" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${esc(input.top)}</text>`;
  svg += `<path d="M 63 32 L 91 32 L 87 44 L 164 44 Q 174 44 174 54 L 174 86 Q 174 96 164 96 L 136 96 L 140 108 L 118 108 L 122 96 L 46 96 Q 36 96 36 86 L 36 54 Q 36 44 46 44 L 67 44 Z" fill="#D9F0E9" stroke="none"/>`;
  svg += `<path d="M 63 32 L 67 44 L 46 44 Q 36 44 36 54 L 36 86 Q 36 96 46 96 L 122 96 L 118 108 M 140 108 L 136 96 L 164 96 Q 174 96 174 86 L 174 54 Q 174 44 164 44 L 87 44 L 91 32" fill="none" stroke="#176E5C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
  svg += `<path d="M 77 27 L 77 41 M 72 36 L 77 42 L 82 36" fill="none" stroke="#ED764B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  svg += `<text x="80" y="76" text-anchor="middle" font-size="20" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${esc(input.op)}</text>`;
  svg += drawBox(94, 54, 44, 32, input.blank || '□', 4);
  svg += `<path d="M 129 98 L 129 112 M 124 107 L 129 113 L 134 107" fill="none" stroke="#ED764B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  svg += `<text x="129" y="133" text-anchor="middle" font-size="17" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${esc(input.bottom)}</text>`;
  svg += `</svg>`;
  return svg;
}

function drawChuteDecE405DFix2(input) {
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const top = esc(input.top ?? '');
  const op = esc(String(input.op ?? '').replace(/-/g, '−'));
  const bot = esc(input.bot ?? '□');
  const W = 240, H = 188;
  const s = [];
  s.push(`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`);
  s.push(`<text x="78" y="28" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">${top}</text>`);
  s.push(`<path d="M 54 42 L 102 42 L 96 62 L 204 62 Q 214 62 214 72 L 214 106 Q 214 116 204 116 L 180 116 L 186 136 L 138 136 L 144 116 L 30 116 Q 20 116 20 106 L 20 72 Q 20 62 30 62 L 60 62 Z" fill="#D9F0E9" stroke="none"/>`);
  s.push(`<path d="M 54 42 L 60 62 L 30 62 Q 20 62 20 72 L 20 106 Q 20 116 30 116 L 144 116 L 138 136 M 186 136 L 180 116 L 204 116 Q 214 116 214 106 L 214 72 Q 214 62 204 62 L 96 62 L 102 42" fill="none" stroke="#176E5C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`);
  s.push(`<line x1="78" y1="36" x2="78" y2="54" stroke="#ED764B" stroke-width="3" stroke-linecap="round"/>`);
  s.push(`<polyline points="71,48 78,56 85,48" fill="none" stroke="#ED764B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`);
  s.push(`<text x="117" y="95" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">${op}</text>`);
  s.push(`<line x1="162" y1="118" x2="162" y2="136" stroke="#ED764B" stroke-width="3" stroke-linecap="round"/>`);
  s.push(`<polyline points="155,130 162,138 169,130" fill="none" stroke="#ED764B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`);
  s.push(`<rect x="130" y="144" width="64" height="34" rx="5" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>`);
  if (bot && bot !== '□') {
    s.push(`<text x="162" y="167" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A">${bot}</text>`);
  }
  s.push(`</svg>`);
  return s.join('');
}

function drawLongDivE94HFix2(input) {
  if (!input || !input.mode) throw new Error('drawLongDivE94HFix2: mode required');
  const INK94 = '#2e2f3e';
  const PAL94 = {
    '빨강': ['#ff8a8a', '#f05454', '#c23434'],
    '주황': ['#ffc27a', '#ff9933', '#d9741a'],
    '노랑': ['#fff09a', '#ffd43b', '#d9ab12'],
    '초록': ['#a6e3a1', '#5cc46a', '#3a9a4a'],
    '파랑': ['#9cc8ff', '#4d94f0', '#2f6fc4'],
    '보라': ['#d2b0ff', '#a070e8', '#7a4fc0'],
    '분홍': ['#ffc2dc', '#ff85b8', '#d95f92']
  };
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const fText = (str, x, y, opt = {}) => {
    const fs = opt.fontSize || 18;
    const fill = opt.fill || INK94;
    const anchor = opt.anchor || 'middle';
    const weight = opt.fontWeight || 'bold';
    return `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${fs}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" dominant-baseline="central">${esc(str)}</text>`;
  };
  const wrapSvg94 = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#ffffff"/>${body}</svg>`;

  function drawToken94(txt, x, y, fs) {
    if (/^\[(.+)\]$/.test(txt)) {
      const inner = txt.slice(1, -1);
      const bw = Math.max(26, inner.length * fs * 0.95 + 10);
      return {
        w: bw + 4,
        svg: `<rect x="${x + 2}" y="${y - 15}" width="${bw}" height="30" rx="3" fill="#ffffff" stroke="${INK94}" stroke-width="1.8"/>` +
             fText(inner, x + 2 + bw / 2, y, { fontSize: fs - 2 })
      };
    }
    if (/^\(([ㄱ-ㅎ㉠-㉤])\)$/.test(txt)) {
      const inner = txt.slice(1, -1);
      return {
        w: 32,
        svg: `<circle cx="${x + 16}" cy="${y}" r="14" fill="#ffffff" stroke="${INK94}" stroke-width="1.8"/>` +
             fText(inner, x + 16, y, { fontSize: fs - 2 })
      };
    }
    const tw = [...txt].reduce((a, ch) => a + (/[가-힣]/.test(ch) ? fs * 0.95 : ch === ' ' ? fs * 0.35 : fs * 0.62), 0);
    return { w: tw, svg: fText(txt, x + tw / 2, y, { fontSize: fs }) };
  }

  function drawRichLine94(line, cx, y, fs, alignLeft, startX) {
    const tokens = line.match(/(\[[^\]]+\]|\([ㄱ-ㅎ㉠-㉤]\)|[^\[\(]+|[\[\(])/g) || [line];
    const parts = tokens.map(t => ({ t, ...drawToken94(t, 0, y, fs) }));
    const totalW = parts.reduce((a, p) => a + p.w, 0);
    let x = alignLeft ? startX : cx - totalW / 2;
    let out = '';
    for (const t of tokens) {
      const r = drawToken94(t, x, y, fs);
      out += r.svg;
      x += r.w;
    }
    return { svg: out, w: totalW };
  }

  const drawWideBox = (x0, cw, ry, wideObj) => {
    const start = wideObj.start ?? 0;
    const span = wideObj.span ?? 1;
    const rawLbl = String(wideObj.label ?? wideObj.val ?? '').replace(/[\[\]]/g, '');
    const wx = x0 + start * cw + 2, ww = span * cw - 4;
    return `<rect x="${wx}" y="${ry + 3}" width="${ww}" height="30" rx="3" fill="#ffffff" stroke="${INK94}" stroke-width="1.8"/>` +
           (rawLbl ? fText(rawLbl, wx + ww / 2, ry + 18, { fontSize: 18 }) : '');
  };

  const drawOne = (ox, oy, d, dividend, q = [], rows = []) => {
    const cw = 34, ch = 36;
    const n = dividend.length;
    const x0 = ox + 38, y0 = oy + 44;
    let s = `<path d="M${x0 - 8},${y0 + ch} Q${x0 + 4},${y0 + ch * 0.5} ${x0},${y0} L${x0 + n * cw + 8},${y0}" fill="none" stroke="${INK94}" stroke-width="2.2"/>`;
    s += fText(String(d), x0 - 20, y0 + ch / 2, { fontSize: 22 });
    dividend.forEach((v, i) => {
      s += drawRichLine94(String(v), x0 + i * cw + cw / 2, y0 + ch / 2, 22, false, 0).svg;
    });
    const qy = y0 - ch - 2;
    if (q && !Array.isArray(q) && typeof q === 'object') {
      const wObj = q.wide || q;
      if (wObj.span !== undefined) s += drawWideBox(x0, cw, qy, wObj);
    } else if (Array.isArray(q)) {
      q.forEach((v, i) => {
        if (v !== '' && v != null) {
          if (typeof v === 'object') {
            const wObj = v.wide || v;
            if (wObj.span !== undefined) {
              s += drawWideBox(x0, cw, qy, wObj);
            }
          } else {
            s += drawRichLine94(String(v), x0 + i * cw + cw / 2, y0 - ch / 2 - 2, 20, false, 0).svg;
          }
        }
      });
    }
    rows.forEach((r, ri) => {
      const ry = y0 + (ri + 1) * ch;
      if (r.wide) {
        s += drawWideBox(x0, cw, ry, r.wide);
      } else if (r.span !== undefined) {
        s += drawWideBox(x0, cw, ry, r);
      } else if (r.cells || r.vals) {
        const arr = r.cells || r.vals;
        arr.forEach((v, ci) => {
          if (v !== '' && v != null) {
            if (typeof v === 'object') {
              const wObj = v.wide || v;
              if (wObj.span !== undefined) s += drawWideBox(x0, cw, ry, wObj);
            } else {
              s += drawRichLine94(String(v), x0 + ci * cw + cw / 2, ry + ch / 2, 20, false, 0).svg;
            }
          }
        });
      }
      if (r.line) {
        s += `<line x1="${x0 - 4}" y1="${ry + ch}" x2="${x0 + n * cw + 8}" y2="${ry + ch}" stroke="${INK94}" stroke-width="1.8"/>`;
      }
    });
    return s;
  };

  if (input.mode === 'simple') {
    const w = 360, h = 150;
    const [, base] = PAL94[input.boxColor || '초록'] || PAL94['초록'];
    let body = `<rect x="70" y="14" width="220" height="122" rx="${input.rounded ? 18 : 4}" fill="#ffffff" stroke="${base}" stroke-width="3"/>`;
    const divArr = String(input.dividend).split('');
    body += drawOne(125, 22, input.d, divArr, [], []);
    return wrapSvg94(w, h, body);
  }
  if (input.mode === 'steps') {
    const rows = input.rows || [];
    const w = 360, h = 100 + rows.length * 38;
    const body = drawOne(115, 14, input.d, input.dividend, input.q || [], rows);
    return wrapSvg94(w, h, body);
  }
  if (input.mode === 'wrongFix') {
    const maxR = Math.max((input.wrongRows || []).length, (input.rightRows || []).length);
    const w = 420, h = 110 + maxR * 38;
    let body = `<rect x="12" y="12" width="174" height="${h - 24}" rx="12" fill="#ffffff" stroke="#b0b4c0" stroke-width="2.4"/>`;
    body += drawOne(34, 20, input.d, input.dividend, input.wrongQ || [], input.wrongRows || []);
    body += fText('⇨', 210, h / 2, { fontSize: 24 });
    body += `<rect x="234" y="12" width="174" height="${h - 24}" rx="12" fill="#ffffff" stroke="#b0b4c0" stroke-width="2.4"/>`;
    body += drawOne(256, 20, input.d, input.dividend, input.rightQ || [], input.rightRows || []);
    return wrapSvg94(w, h, body);
  }
  throw new Error('drawLongDivE94HFix2: unknown mode ' + input.mode);
}

function drawStepEqe404aFix2(input) {
  const C_BORDER = '#176E5C', C_FILL = '#D9F0E9', C_TEXT = '#1B3A5B';
  const mode = input.mode, d = input.d, a = input.a, b = input.b, w1 = input.w1 || 1, w2 = input.w2 || 1, B = input.blanks || [];
  let svg = '';
  const txt = (x, y, s, sz = 16, anchor = 'middle') =>
    `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${sz}" font-weight="bold" fill="${C_TEXT}" text-anchor="${anchor}" dominant-baseline="central">${s}</text>`;
  const line = (x1, y1, x2, y2, w = 1.6) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C_TEXT}" stroke-width="${w}" stroke-linecap="round"/>`;
  const box = (cx, cy, label, bw = 22, bh = 22) => {
    const x = cx - bw / 2, y = cy - bh / 2;
    let r = `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="3" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1.5"/>`;
    if (label && label !== '□') r += txt(cx, cy, label, 15);
    return r;
  };
  const valOrBox = (cx, cy, v, bw = 22, bh = 22, sz = 15) => {
    const s = String(v ?? '');
    if (s === '□' || /[㉠-㉭]/.test(s)) return box(cx, cy, s, bw, bh);
    return txt(cx, cy, s, sz);
  };
  const frac = (cx, cy, num, den, bw = 22, bh = 20, sz = 15) => {
    let r = valOrBox(cx, cy - 13, num, bw, bh, sz);
    r += line(cx - 13, cy, cx + 13, cy);
    r += txt(cx, cy + 13, den, sz);
    return r;
  };
  const mfrac = (cx, cy, w, num, den, bw = 20, bh = 20, sz = 15) => {
    let r = valOrBox(cx - 13, cy, w, bw, bh, sz);
    r += frac(cx + 9, cy, num, den, bw, bh, sz);
    return r;
  };
  const combFrac = (cx, cy, n1, op, n2, den, bw = 22, bh = 20) => {
    let r = valOrBox(cx - 18, cy - 13, n1, bw, bh, 15);
    r += txt(cx, cy - 13, op, 15);
    r += valOrBox(cx + 18, cy - 13, n2, bw, bh, 15);
    r += line(cx - 32, cy, cx + 32, cy);
    r += txt(cx, cy + 13, den, 15);
    return r;
  };

  if (mode === 'p1' || mode === 'p5a') {
    const op = mode === 'p1' ? '+' : '−';
    const W = 280, H = 68, cy = 34;
    svg += frac(32, cy, a, d);
    svg += txt(56, cy, op);
    svg += frac(80, cy, b, d);
    svg += txt(106, cy, '=');
    svg += combFrac(152, cy, B[0], op, B[1], d);
    svg += txt(198, cy, '=');
    svg += frac(226, cy, B[2], d);
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
  }
  if (mode === 'p3') {
    const W = 330, H = 68, cy = 34;
    svg += frac(26, cy, a, d);
    svg += txt(48, cy, '+');
    svg += frac(70, cy, b, d);
    svg += txt(94, cy, '=');
    svg += combFrac(136, cy, B[0], '+', B[1], d);
    svg += txt(178, cy, '=');
    svg += frac(202, cy, B[2], d);
    svg += txt(226, cy, '=');
    svg += mfrac(262, cy, B[3], B[4], d);
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
  }
  if (mode === 'p5b') {
    const W = 330, H = 68, cy = 34;
    svg += txt(20, cy, '1');
    svg += txt(38, cy, '−');
    svg += frac(60, cy, a, d);
    svg += txt(84, cy, '=');
    svg += frac(108, cy, B[0], d);
    svg += txt(132, cy, '−');
    svg += frac(156, cy, a, d);
    svg += txt(180, cy, '=');
    svg += combFrac(222, cy, B[1], '−', a, d);
    svg += txt(264, cy, '=');
    svg += frac(290, cy, B[2], d);
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
  }
  if (mode === 'p7' || mode === 'p13') {
    const op = mode === 'p7' ? '+' : '−';
    const W = 344, H = 124, cy1 = 32, cy2 = 92;
    svg += mfrac(28, cy1, w1, a, d);
    svg += txt(60, cy1, op);
    svg += mfrac(90, cy1, w2, b, d);
    svg += txt(122, cy1, '=');
    svg += txt(140, cy1, '(');
    svg += valOrBox(156, cy1, B[0], 20, 20);
    svg += txt(174, cy1, op);
    svg += valOrBox(192, cy1, B[1], 20, 20);
    svg += txt(208, cy1, ')');
    svg += txt(222, cy1, '+');
    svg += txt(236, cy1, '(');
    svg += frac(256, cy1, B[2], d, 20, 18);
    svg += txt(278, cy1, op);
    svg += frac(300, cy1, B[3], d, 20, 18);
    svg += txt(320, cy1, ')');

    svg += txt(94, cy2, '=');
    svg += valOrBox(118, cy2, B[4], 22, 22);
    svg += txt(142, cy2, '+');
    svg += frac(168, cy2, B[5], d, 22, 20);
    svg += txt(196, cy2, '=');
    svg += mfrac(230, cy2, B[6], B[7], d, 22, 20);
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
  }
  if (mode === 'p9a') {
    const W = 344, H = 124, cy1 = 32, cy2 = 92;
    svg += mfrac(28, cy1, w1, a, d);
    svg += txt(60, cy1, '+');
    svg += mfrac(90, cy1, w2, b, d);
    svg += txt(122, cy1, '=');
    svg += txt(140, cy1, '(');
    svg += valOrBox(156, cy1, B[0], 20, 20);
    svg += txt(174, cy1, '+');
    svg += valOrBox(192, cy1, B[1], 20, 20);
    svg += txt(208, cy1, ')');
    svg += txt(222, cy1, '+');
    svg += txt(236, cy1, '(');
    svg += frac(256, cy1, B[2], d, 20, 18);
    svg += txt(278, cy1, '+');
    svg += frac(300, cy1, B[3], d, 20, 18);
    svg += txt(320, cy1, ')');

    svg += txt(42, cy2, '=');
    svg += valOrBox(66, cy2, B[4], 22, 20);
    svg += txt(88, cy2, '+');
    svg += frac(112, cy2, B[5], d, 22, 20);
    svg += txt(138, cy2, '=');
    svg += valOrBox(160, cy2, B[6], 22, 20);
    svg += txt(182, cy2, '+');
    svg += mfrac(214, cy2, B[7], B[8], d, 20, 20);
    svg += txt(246, cy2, '=');
    svg += mfrac(278, cy2, B[9], B[10], d, 20, 20);
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
  }
  if (mode === 'p9b') {
    const W = 340, H = 68, cy = 34;
    svg += mfrac(30, cy, w1, a, d);
    svg += txt(62, cy, '+');
    svg += mfrac(94, cy, w2, b, d);
    svg += txt(126, cy, '=');
    svg += frac(150, cy, w1 * d + a, d);
    svg += txt(174, cy, '+');
    svg += frac(198, cy, B[0], d);
    svg += txt(222, cy, '=');
    svg += frac(246, cy, B[1], d);
    svg += txt(270, cy, '=');
    svg += mfrac(302, cy, B[2], B[3], d, 20, 20);
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
  }
  return `<svg viewBox="0 0 100 40" width="100" height="40" xmlns="http://www.w3.org/2000/svg"></svg>`;
}

function drawFracBoxE134HFix2(input) {
  const INK = '#2e2f3e';
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const fText = (str, x, y, opt = {}) => {
    const fs = Math.max(15, opt.fontSize || 17);
    const fill = opt.fill || INK;
    const anchor = opt.anchor || 'middle';
    return `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="${fill}" text-anchor="${anchor}" dominant-baseline="central">${esc(str)}</text>`;
  };
  function _svg(w, h, body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#fff"/>${body}</svg>`;
  }
  function _tw(s, fs) {
    let w = 0;
    for (const ch of String(s)) w += /[가-힣ㄱ-ㅎㅏ-ㅣ㉠-㉤]/.test(ch) ? fs * 0.95 : fs * 0.56;
    return w;
  }
  function _tok(str) {
    const res = [];
    const re = /F\(([^,]+),([^)]+)\)|\[([^\]]+)\]|\((O|㉠|㉡|㉢|㉣)\)/g;
    let idx = 0, m;
    while ((m = re.exec(str)) !== null) {
      if (m.index > idx) res.push({ t: 'txt', v: str.slice(idx, m.index) });
      if (m[1] !== undefined) res.push({ t: 'frac', n: m[1].trim(), d: m[2].trim() });
      else if (m[3] !== undefined) res.push({ t: 'box', v: m[3] });
      else if (m[4] === 'O') res.push({ t: 'bigO' });
      else res.push({ t: 'cir', v: m[4] });
      idx = re.lastIndex;
    }
    if (idx < str.length) res.push({ t: 'txt', v: str.slice(idx) });
    return res;
  }
  function _richW(str, fs) {
    let w = 0;
    for (const tk of _tok(str)) {
      if (tk.t === 'txt') w += _tw(tk.v, fs);
      else if (tk.t === 'frac') {
        const nw = tk.n.startsWith('[') ? 24 : _tw(tk.n, fs * 0.88);
        const dw = tk.d.startsWith('[') ? 24 : _tw(tk.d, fs * 0.88);
        w += Math.max(nw, dw, 16) + 8;
      } else if (tk.t === 'box') w += Math.max(26, _tw(tk.v, fs * 0.9) + 10) + 4;
      else if (tk.t === 'bigO') w += 30;
      else w += 26;
    }
    return w;
  }
  function _rich(str, x, y, fs, align = 'center') {
    const toks = _tok(str);
    const tot = _richW(str, fs);
    let cx = align === 'center' ? x - tot / 2 : x;
    let s = '';
    const subFs = Math.max(15, Math.round(fs * 0.88));
    for (const tk of toks) {
      if (tk.t === 'txt') {
        const w = _tw(tk.v, fs);
        s += fText(tk.v, cx + w / 2, y, { fontSize: fs });
        cx += w;
      } else if (tk.t === 'frac') {
        const nw = tk.n.startsWith('[') ? 24 : _tw(tk.n, subFs);
        const dw = tk.d.startsWith('[') ? 24 : _tw(tk.d, subFs);
        const fw = Math.max(nw, dw, 16) + 8;
        const mx = cx + fw / 2;
        s += `<line x1="${mx - fw / 2 + 3}" y1="${y}" x2="${mx + fw / 2 - 3}" y2="${y}" stroke="#000" stroke-width="1.6"/>`;
        if (tk.n.startsWith('[')) {
          const inner = tk.n.slice(1, -1);
          s += `<rect x="${mx - 11}" y="${y - 25}" width="22" height="21" fill="#fff" stroke="#666" stroke-width="1.4"/>`;
          s += fText(inner, mx, y - 14.5, { fontSize: 15 });
        } else {
          s += fText(tk.n, mx, y - fs * 0.65, { fontSize: subFs });
        }
        if (tk.d.startsWith('[')) {
          const inner = tk.d.slice(1, -1);
          s += `<rect x="${mx - 11}" y="${y + 4}" width="22" height="21" fill="#fff" stroke="#666" stroke-width="1.4"/>`;
          s += fText(inner, mx, y + 14.5, { fontSize: 15 });
        } else {
          s += fText(tk.d, mx, y + fs * 0.65, { fontSize: subFs });
        }
        cx += fw;
      } else if (tk.t === 'box') {
        const bw = Math.max(26, _tw(tk.v, subFs) + 10);
        const mx = cx + (bw + 4) / 2;
        s += `<rect x="${mx - bw / 2}" y="${y - 13}" width="${bw}" height="26" fill="#fff" stroke="#666" stroke-width="1.5"/>`;
        s += fText(tk.v, mx, y, { fontSize: Math.max(15, subFs) });
        cx += bw + 4;
      } else if (tk.t === 'bigO') {
        s += `<circle cx="${cx + 15}" cy="${y}" r="12" fill="#fff" stroke="#000" stroke-width="1.6"/>`;
        cx += 30;
      } else {
        s += `<circle cx="${cx + 13}" cy="${y}" r="11" fill="#fff" stroke="#666" stroke-width="1.4"/>`;
        s += fText(tk.v, cx + 13, y, { fontSize: 15 });
        cx += 26;
      }
    }
    return s;
  }
  function _hasFrac(str) { return /F\(|\[/.test(str); }

  function splitLongLine(line, maxW, fs) {
    if (_richW(line, fs) <= maxW) return [line];
    const eqParts = String(line).split(' = ');
    if (eqParts.length <= 1) return [line];
    const out = [];
    let cur = eqParts[0];
    for (let i = 1; i < eqParts.length; i++) {
      const candidate = cur + ' = ' + eqParts[i];
      if (_richW(candidate, fs) <= maxW) {
        cur = candidate;
      } else {
        out.push(cur);
        cur = '= ' + eqParts[i];
      }
    }
    if (cur) out.push(cur);
    return out;
  }

  const fs = 17;
  if (input.mode === 'lines' || input.mode === 'eq') {
    const rawLines = input.lines ? input.lines : (input.expr ? [input.expr] : []);
    const cols = input.cols || 1;
    const maxAllowedInnerW = cols === 1 ? 372 : Math.floor((380 - 24) / cols);
    let expandedLines = [];
    if (cols === 1) {
      for (const l of rawLines) {
        const sub = splitLongLine(l, maxAllowedInnerW, fs);
        expandedLines.push(...sub);
      }
    } else {
      expandedLines = rawLines.slice();
    }
    let useFs = fs;
    const maxLineW = Math.max(150, ...expandedLines.map(l => _richW(l, useFs)));
    if (cols * (maxLineW + 24) + 24 > 420 && useFs > 15) {
      useFs = 15.5;
    }
    const rows = Math.ceil(expandedLines.length / cols);
    const rowH = expandedLines.some(_hasFrac) ? 54 : 36;
    const colW = Math.max(140, ...expandedLines.map(l => _richW(l, useFs) + 24));
    const w = Math.min(420, Math.max(320, Math.ceil(cols * colW + 24)));
    const bw = w - 24, bh = rows * rowH + 24;
    let s = `<rect x="12" y="12" width="${bw}" height="${bh}" rx="6" fill="#fff" stroke="${input.borderColor || '#444'}" stroke-width="2"/>`;
    const isMultiSplit = expandedLines.length > rawLines.length;
    expandedLines.forEach((l, i) => {
      const r = Math.floor(i / cols), c = i % cols;
      const cy = 24 + r * rowH + rowH / 2;
      if (input.align === 'left') {
        const offset = (isMultiSplit && l.trim().startsWith('=')) ? 44 : 26;
        s += _rich(l, offset + c * (bw / cols), cy, useFs, 'left');
      } else {
        s += _rich(l, 12 + (c + 0.5) * (bw / cols), cy, useFs, 'center');
      }
    });
    return _svg(w, bh + 24, s);
  }
  if (input.mode === 'table') {
    const cols = input.colHeaders || [], rows = input.rowHeaders || [], cells = input.cells || [];
    const cw = Math.min(92, Math.floor(388 / (cols.length + 1))), rh = 50, x0 = 16, y0 = 16;
    const w = Math.min(420, Math.max(320, x0 * 2 + (cols.length + 1) * cw));
    const h = y0 * 2 + (rows.length + 1) * rh;
    let s = `<rect x="${x0}" y="${y0}" width="${(cols.length + 1) * cw}" height="${(rows.length + 1) * rh}" rx="8" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
    s += `<rect x="${x0}" y="${y0}" width="${(cols.length + 1) * cw}" height="${rh}" fill="#ffd2b3" stroke="${INK}" stroke-width="1.6"/>`;
    s += `<rect x="${x0}" y="${y0}" width="${cw}" height="${(rows.length + 1) * rh}" fill="#ffd2b3" stroke="${INK}" stroke-width="1.6"/>`;
    s += fText(input.op || '+', x0 + cw / 2, y0 + rh / 2, { fontSize: 20 });
    cols.forEach((c, ci) => {
      const cx = x0 + (ci + 1) * cw;
      s += `<line x1="${cx}" y1="${y0}" x2="${cx}" y2="${y0 + (rows.length + 1) * rh}" stroke="${INK}" stroke-width="1.5"/>`;
      s += _rich(c, cx + cw / 2, y0 + rh / 2, fs, 'center');
    });
    rows.forEach((r, ri) => {
      const cy = y0 + (ri + 1) * rh;
      s += `<line x1="${x0}" y1="${cy}" x2="${x0 + (cols.length + 1) * cw}" y2="${cy}" stroke="${INK}" stroke-width="1.5"/>`;
      s += _rich(r, x0 + cw / 2, cy + rh / 2, fs, 'center');
      (cells[ri] || []).forEach((v, ci) => {
        s += _rich(v, x0 + (ci + 1.5) * cw, cy + rh / 2, fs, 'center');
      });
    });
    return _svg(w, h, s);
  }
  if (input.mode === 'kidSpeechBox') {
    const w = 420, h = 230;
    let s = `<circle cx="52" cy="48" r="22" fill="#ffe0bd" stroke="${INK}" stroke-width="2"/>`;
    s += `<circle cx="45" cy="45" r="2.2" fill="${INK}"/><circle cx="59" cy="45" r="2.2" fill="${INK}"/>`;
    s += `<path d="M46,54 Q52,59 58,54" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>`;
    s += fText(input.name || '민지', 52, 88, { fontSize: 16 });
    s += `<rect x="102" y="14" width="304" height="66" rx="18" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
    s += `<polygon points="102,44 88,52 102,58" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
    s += `<line x1="102" y1="45" x2="102" y2="57" stroke="#fff" stroke-width="3"/>`;
    (input.speechLines || []).forEach((l, i) => {
      s += _rich(l, 254, 47 + i * 28 - ((input.speechLines.length - 1) * 14), 16, 'center');
    });
    s += `<rect x="14" y="114" width="392" height="104" rx="8" fill="#f7f9fc" stroke="#889" stroke-width="1.6"/>`;
    (input.ansLines || []).forEach((l, i) => {
      s += _rich(l, 24, 142 + i * 42, 16, 'left');
    });
    return _svg(w, h, s);
  }
  throw new Error('Unknown drawFracBoxE134HFix2 mode');
}

function drawGridAdd10e405aFix2(input) {
  const a = Number(input.a) || 1;
  const b = Number(input.b) || 1;
  const W = 310, H = 96;
  const gw = 70, gh = 70, y0 = 13;
  const colW = gw / 10;

  function drawGrid(x0, c1, c2) {
    let s = '';
    for (let i = 0; i < 10; i++) {
      let fill = 'none';
      if (i < c1) fill = '#34A88E';
      else if (i < c1 + c2) fill = '#F28B50';
      s += `<rect x="${x0 + i * colW}" y="${y0}" width="${colW}" height="${gh}" fill="${fill}" stroke="none"/>`;
    }
    for (let j = 1; j < 10; j++) {
      const y = y0 + (gh / 10) * j;
      s += `<line x1="${x0}" y1="${y}" x2="${x0 + gw}" y2="${y}" stroke="#176E5C" stroke-width="0.6" stroke-dasharray="1.5,1.5"/>`;
    }
    for (let i = 1; i < 10; i++) {
      const x = x0 + i * colW;
      s += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y0 + gh}" stroke="#176E5C" stroke-width="1"/>`;
    }
    s += `<rect x="${x0}" y="${y0}" width="${gw}" height="${gh}" fill="none" stroke="#176E5C" stroke-width="1.8"/>`;
    return s;
  }

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += drawGrid(14, a, 0);
  svg += `<text x="99" y="55" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#1B3A5B">+</text>`;
  svg += drawGrid(114, 0, b);
  svg += `<line x1="196" y1="48" x2="212" y2="48" stroke="#ED764B" stroke-width="2.5"/>`;
  svg += `<polyline points="207,43 213,48 207,53" fill="none" stroke="#ED764B" stroke-width="2.5"/>`;
  svg += drawGrid(224, a, b);
  svg += `</svg>`;
  return svg;
}

function drawDecVertE143HFix2(input) {
  if (!input || !input.mode) throw new Error('mode required');
  const INK = '#2e2f3e';
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const fText = (str, x, y, opt = {}) => {
    const fs = opt.fontSize || 18;
    const fill = opt.fill || INK;
    const anchor = opt.anchor || 'middle';
    return `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="${fill}" text-anchor="${anchor}" dominant-baseline="central">${esc(str)}</text>`;
  };
  function _svg(w, h, body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect x="0" y="0" width="${w}" height="${h}" fill="#fff"/>${body}</svg>`;
  }
  function _box(x, y, w, h, fill = '#fff', rx = 4, stroke = INK, sw = 2) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  }
  function _symBox(x, y, s, sym, fill = '#fff') {
    return _box(x - s / 2, y - s / 2, s, s, fill, 4, INK, 1.8) + (sym ? fText(sym, x, y, { fontSize: 18 }) : '');
  }
  function _arrowR(x1, x2, y, color = INK) {
    return `<line x1="${x1}" y1="${y}" x2="${x2 - 6}" y2="${y}" stroke="${color}" stroke-width="2.4"/><polygon points="${x2},${y} ${x2 - 9},${y - 5} ${x2 - 9},${y + 5}" fill="${color}"/>`;
  }

  const m = input.mode;
  if (m === 'unitSplit') {
    const w = 420, h = 230, ox = input.bar ? 72 : 15;
    let s = '';
    if (input.bar) {
      const bx = 26, by = 20, bw = 30, ch = 19;
      s += fText('1', bx - 14, by + 6, { fontSize: 17 });
      s += fText('0', bx - 14, by + 10 * ch - 4, { fontSize: 17 });
      for (let i = 0; i < 10; i++) {
        const idx = 9 - i;
        const fill = idx < input.bar.blue ? '#9cc8ff' : (idx < input.bar.blue + input.bar.green ? '#c8f09a' : '#fff');
        s += `<rect x="${bx}" y="${by + i * ch}" width="${bw}" height="${ch}" fill="${fill}" stroke="none"/>`;
      }
      s += `<rect x="${bx}" y="${by}" width="${bw}" height="${10 * ch}" fill="none" stroke="${INK}" stroke-width="2"/>`;
      for (let i = 1; i < 10; i++) s += `<line x1="${bx}" y1="${by + i * ch}" x2="${bx + bw}" y2="${by + i * ch}" stroke="${INK}" stroke-width="1.2" stroke-dasharray="3 2"/>`;
    }
    const { op, a, b, unit, blanks } = input;
    if (op === '+') {
      s += fText(a, ox + 50, 34, { fontSize: 19 });
      s += fText('+', ox + 14, 68, { fontSize: 19 });
      s += fText(b, ox + 50, 68, { fontSize: 19 });
      s += `<line x1="${ox + 5}" y1="86" x2="${ox + 80}" y2="86" stroke="${INK}" stroke-width="2"/>`;
      s += _arrowR(ox + 88, ox + 108, 56);
      const rx = ox + 112;
      s += fText(a, rx + 42, 34, { fontSize: 19 });
      s += _arrowR(rx + 74, rx + 96, 34);
      s += fText(`${unit}이`, rx + 132, 34, { fontSize: 18 });
      s += _symBox(rx + 180, 34, 28, blanks[0]);
      s += fText('개', rx + 206, 34, { fontSize: 18 });
      s += fText('+', rx + 10, 68, { fontSize: 19 });
      s += fText(b, rx + 42, 68, { fontSize: 19 });
      s += _arrowR(rx + 74, rx + 96, 68);
      s += fText(`${unit}이`, rx + 132, 68, { fontSize: 18 });
      s += _symBox(rx + 180, 68, 28, blanks[1]);
      s += fText('개', rx + 206, 68, { fontSize: 18 });
      s += `<line x1="${rx + 5}" y1="88" x2="${rx + 220}" y2="88" stroke="${INK}" stroke-width="2"/>`;
      s += fText(`${unit}이`, rx + 132, 110, { fontSize: 18 });
      s += _symBox(rx + 180, 110, 28, blanks[2]);
      s += fText('개', rx + 206, 110, { fontSize: 18 });
      s += _arrowR(ox + 88, ox + 108, 175);
      s += fText(a, ox + 160, 152, { fontSize: 19 });
      s += fText('+', ox + 120, 182, { fontSize: 19 });
      s += fText(b, ox + 160, 182, { fontSize: 19 });
      s += `<line x1="${ox + 112}" y1="198" x2="${ox + 195}" y2="198" stroke="${INK}" stroke-width="2"/>`;
      s += _symBox(ox + 160, 214, 28, blanks[3]);
    } else {
      const rx = ox + 20;
      s += fText(a, rx + 50, 42, { fontSize: 20 });
      s += _arrowR(rx + 95, rx + 125, 42);
      s += fText(`${unit}이`, rx + 165, 42, { fontSize: 19 });
      s += _symBox(rx + 215, 42, 30, blanks[0]);
      s += fText('개', rx + 242, 42, { fontSize: 19 });
      s += fText('−', rx + 12, 86, { fontSize: 20 });
      s += fText(b, rx + 50, 86, { fontSize: 20 });
      s += _arrowR(rx + 95, rx + 125, 86);
      s += fText(`${unit}이`, rx + 165, 86, { fontSize: 19 });
      s += _symBox(rx + 215, 86, 30, blanks[1]);
      s += fText('개', rx + 242, 86, { fontSize: 19 });
      s += `<line x1="${rx}" y1="112" x2="${rx + 260}" y2="112" stroke="${INK}" stroke-width="2"/>`;
      s += _symBox(rx + 50, 145, 36, blanks[3]);
      s += _arrowR(rx + 125, rx + 95, 145);
      s += fText(`${unit}이`, rx + 165, 145, { fontSize: 19 });
      s += _symBox(rx + 215, 145, 30, blanks[2]);
      s += fText('개', rx + 242, 145, { fontSize: 19 });
    }
    return _svg(w, h, s);
  }
  if (m === 'placeVert') {
    const aArr = input.a || [];
    const bArr = input.b || [];
    const tmArr = input.topMarks || [];
    const resArr = input.res || [];
    const cols = Math.max(aArr.length, bArr.length, tmArr.length, resArr.length, 2);
    const cw = 52;
    const totalGridW = cols * cw;
    const w = Math.min(420, Math.max(260, totalGridW + 100));
    const h = 190;
    const x0 = (w - totalGridW) / 2 + 12;
    let s = '';
    for (let i = 0; i <= cols; i++) {
      const lx = x0 + i * cw;
      s += `<line x1="${lx}" y1="45" x2="${lx}" y2="168" stroke="${INK}" stroke-width="1.5" stroke-dasharray="3 3"/>`;
    }
    for (let i = 0; i < cols; i++) {
      const cx = x0 + i * cw + cw / 2;
      const tm = tmArr[i];
      if (tm !== undefined && tm !== null && String(tm) !== '') {
        s += _symBox(cx, 26, 28, String(tm));
      }
      if (aArr[i] !== undefined && aArr[i] !== null && String(aArr[i]) !== '') {
        s += fText(String(aArr[i]), cx, 68, { fontSize: 22 });
        if ((i === 0 && input.slashA0) || (i === 1 && input.slashA1) || (Array.isArray(input.slashA) && input.slashA[i])) {
          s += `<line x1="${cx - 11}" y1="79" x2="${cx + 11}" y2="57" stroke="#d93b5a" stroke-width="2.2"/>`;
        }
        if (i === 1 && input.slashA0 && cols >= 3 && String(tmArr[1] || '') !== '') {
          s += `<line x1="${cx - 11}" y1="79" x2="${cx + 11}" y2="57" stroke="#d93b5a" stroke-width="2.2"/>`;
        }
      }
      if (bArr[i] !== undefined && bArr[i] !== null && String(bArr[i]) !== '') {
        s += fText(String(bArr[i]), cx, 104, { fontSize: 22 });
      }
      const rv = resArr[i];
      if (rv !== undefined && rv !== null && String(rv) !== '') {
        if (/[㉠-㉭□]/.test(String(rv))) {
          s += _symBox(cx, 150, 32, String(rv));
        } else {
          s += fText(String(rv), cx, 150, { fontSize: 22 });
        }
      }
    }
    s += `<circle cx="${x0 + cw}" cy="76" r="2.4" fill="${INK}"/>`;
    s += `<circle cx="${x0 + cw}" cy="112" r="2.4" fill="${INK}"/>`;
    s += `<circle cx="${x0 + cw}" cy="158" r="2.4" fill="${INK}"/>`;
    s += fText(input.op === '+' ? '+' : '−', x0 - 22, 104, { fontSize: 22 });
    s += `<line x1="${x0 - 36}" y1="124" x2="${x0 + totalGridW + 10}" y2="124" stroke="${INK}" stroke-width="2"/>`;
    return _svg(w, h, s);
  }
  if (m === 'puzzleVert') {
    const w = 360, h = 190, rows = input.rows;
    const cols = Math.max(...rows.map(r => r.length));
    const cw = 36, ox = (w - cols * cw) / 2 + 20;
    let s = '';
    rows.forEach((r, ri) => {
      const y = ri === 0 ? 40 : (ri === 1 ? 92 : 148);
      const startC = cols - r.length;
      if (ri === 1) s += fText(input.op === '+' ? '+' : '−', ox - 28, y, { fontSize: 22 });
      r.forEach((tok, ci) => {
        const x = ox + (startC + ci) * cw + cw / 2;
        if (tok === '.') s += `<circle cx="${x}" cy="${y + 8}" r="2.5" fill="${INK}"/>`;
        else if (/[㉠-㉭□]/.test(String(tok))) s += _symBox(x, y, 32, String(tok));
        else s += fText(String(tok), x, y, { fontSize: 22 });
      });
    });
    s += `<line x1="${ox - 42}" y1="120" x2="${ox + cols * cw + 8}" y2="120" stroke="${INK}" stroke-width="2"/>`;
    return _svg(w, h, s);
  }
  if (m === 'wrongFix') {
    if (input.sub === 'twoKids') {
      const w = 420, h = 190;
      let s = '';
      input.kids.forEach((k, i) => {
        const bx = 25 + i * 200;
        s += _box(bx, 42, 170, 130, '#fff', 8, '#8d7cb8', 2);
        s += _box(bx + 45, 16, 80, 34, '#fff', 6, '#8d7cb8', 2);
        s += fText(k.name, bx + 85, 33, { fontSize: 18 });
        s += fText(k.a, bx + 98, 72, { fontSize: 20 });
        s += fText(k.op, bx + 42, 106, { fontSize: 20 });
        s += fText(k.b, i === 0 ? bx + 114 : bx + 92, 106, { fontSize: 20 });
        s += `<line x1="${bx + 25}" y1="124" x2="${bx + 145}" y2="124" stroke="${INK}" stroke-width="2"/>`;
        s += fText(k.res, bx + 98, 148, { fontSize: 20 });
      });
      return _svg(w, h, s);
    }
    const w = 420, h = 165;
    let s = _box(20, 15, 165, 135, '#fff', 0, INK, 2);
    s += fText(input.a, 105, 42, { fontSize: 20 });
    s += fText(input.op, 48, 78, { fontSize: 20 });
    s += fText(input.b, 118, 78, { fontSize: 20 });
    s += `<line x1="35" y1="98" x2="168" y2="98" stroke="${INK}" stroke-width="2"/>`;
    s += fText(input.wrong, 118, 124, { fontSize: 20 });
    s += _arrowR(198, 228, 82);
    s += _box(240, 15, 160, 135, '#fff', 0, INK, 2);
    return _svg(w, h, s);
  }
  throw new Error('unknown mode');
}

function drawDivMachineE120HFix2(input) {
  if (!input || (input.dir !== 'v' && input.dir !== 'h')) {
    throw new Error('drawDivMachineE120HFix2: dir must be "v" or "h"');
  }
  const INK_E120 = '#2e2f3e';
  const PAL_E120 = {
    '빨강': ['#ff8a8a', '#f05454', '#c23434'],
    '주황': ['#ffc27a', '#ff9933', '#d9741a'],
    '노랑': ['#fff09a', '#ffd43b', '#d9ab12'],
    '초록': ['#a6e3a1', '#5cc46a', '#3a9a4a'],
    '파랑': ['#9cc8ff', '#4d94f0', '#2f6fc4'],
    '보라': ['#d2b0ff', '#a070e8', '#7a4fc0'],
    '분홍': ['#ffc2dc', '#ff85b8', '#d95f92']
  };
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const fText = (str, x, y, opt = {}) => {
    const fs = opt.fontSize || 20;
    return `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="${INK_E120}" text-anchor="middle" dominant-baseline="central">${esc(str)}</text>`;
  };
  function wrapSvgE120(w, h, body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect x="0" y="0" width="${w}" height="${h}" fill="#ffffff"/>${body}</svg>`;
  }
  function drawBlankBoxE120(x, y, w, h, sym, fs) {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#ffffff" stroke="${INK_E120}" stroke-width="2"/>`;
    if (sym !== undefined && sym !== '') s += fText(sym, x + w / 2, y + h / 2, { fontSize: fs || 18 });
    return s;
  }
  function drawArrowE120(x1, y1, x2, y2) {
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len, px = -uy, py = ux;
    const ax = x2 - ux * 8, ay = y2 - uy * 8;
    return `<line x1="${x1}" y1="${y1}" x2="${ax}" y2="${ay}" stroke="${INK_E120}" stroke-width="2.4" stroke-linecap="round"/><polygon points="${x2},${y2} ${ax + px * 5},${ay + py * 5} ${ax - px * 5},${ay - py * 5}" fill="${INK_E120}"/>`;
  }

  const pal = PAL_E120[input.color || '주황'] || PAL_E120['주황'];
  const hasRem = input.r !== undefined && input.r !== null && input.r !== '';
  let s = '';
  if (input.dir === 'v') {
    const w = 360, h = 215;
    s += `<rect x="135" y="14" width="90" height="34" rx="17" fill="#fff7e6" stroke="${INK_E120}" stroke-width="2.2"/>`;
    s += fText(String(input.start), 180, 31, { fontSize: 20 });
    s += drawArrowE120(180, 50, 180, 74);
    s += `<line x1="145" y1="62" x2="160" y2="76" stroke="${pal[2]}" stroke-width="2.4" stroke-linecap="round"/>`;
    s += `<line x1="215" y1="62" x2="200" y2="76" stroke="${pal[2]}" stroke-width="2.4" stroke-linecap="round"/>`;
    s += `<rect x="80" y="76" width="200" height="58" rx="14" fill="${pal[0]}" stroke="${pal[2]}" stroke-width="2.4"/>`;
    s += fText(input.op, 180, 105, { fontSize: 22 });
    if (hasRem) {
      s += drawArrowE120(180, 134, 180, 158);
      s += `<line x1="145" y1="148" x2="160" y2="134" stroke="${pal[2]}" stroke-width="2.4" stroke-linecap="round"/>`;
      s += `<line x1="215" y1="148" x2="200" y2="134" stroke="${pal[2]}" stroke-width="2.4" stroke-linecap="round"/>`;
      s += `<rect x="130" y="162" width="76" height="40" rx="8" fill="#ffffff" stroke="${INK_E120}" stroke-width="2.4"/>`;
      if (input.q !== undefined && input.q !== '') {
        s += fText(String(input.q), 168, 182, { fontSize: 20 });
      }
      s += fText('…', 222, 182, { fontSize: 20 });
      s += `<circle cx="258" cy="182" r="20" fill="#ffffff" stroke="${INK_E120}" stroke-width="2.4"/>`;
      s += fText(String(input.r), 258, 182, { fontSize: 20 });
    } else {
      s += drawArrowE120(225, 134, 225, 158);
      s += `<line x1="190" y1="148" x2="205" y2="134" stroke="${pal[2]}" stroke-width="2.4" stroke-linecap="round"/>`;
      s += `<line x1="260" y1="148" x2="245" y2="134" stroke="${pal[2]}" stroke-width="2.4" stroke-linecap="round"/>`;
      s += `<rect x="180" y="162" width="90" height="40" rx="10" fill="#ffffff" stroke="${INK_E120}" stroke-width="2.4"/>`;
      if (input.q !== undefined && input.q !== '') {
        s += fText(String(input.q), 225, 182, { fontSize: 20 });
      }
    }
    return wrapSvgE120(w, h, s);
  }
  const w = hasRem ? 420 : 390, h = 126;
  s += `<ellipse cx="54" cy="63" rx="36" ry="26" fill="#fff3e0" stroke="${INK_E120}" stroke-width="2.2"/>`;
  s += fText(String(input.start), 54, 63, { fontSize: 20 });
  s += drawArrowE120(96, 63, 124, 63);
  s += `<line x1="116" y1="30" x2="130" y2="44" stroke="${pal[2]}" stroke-width="2.4" stroke-linecap="round"/>`;
  s += `<line x1="116" y1="96" x2="130" y2="82" stroke="${pal[2]}" stroke-width="2.4" stroke-linecap="round"/>`;
  s += `<rect x="130" y="27" width="114" height="72" rx="12" fill="${pal[0]}" stroke="${pal[2]}" stroke-width="2.4"/>`;
  s += fText(input.op, 187, 63, { fontSize: 22 });
  s += `<line x1="258" y1="30" x2="244" y2="44" stroke="${pal[2]}" stroke-width="2.4" stroke-linecap="round"/>`;
  s += `<line x1="258" y1="96" x2="244" y2="82" stroke="${pal[2]}" stroke-width="2.4" stroke-linecap="round"/>`;
  s += drawArrowE120(250, 63, 278, 63);
  if (hasRem) {
    s += drawBlankBoxE120(284, 41, 46, 44, input.q, 20);
    s += fText('…', 346, 63, { fontSize: 22 });
    s += `<circle cx="384" cy="63" r="22" fill="#ffffff" stroke="${INK_E120}" stroke-width="2"/>`;
    s += fText(String(input.r), 384, 63, { fontSize: 20 });
  } else {
    s += drawBlankBoxE120(286, 41, 68, 44, input.q, 20);
  }
  return wrapSvgE120(w, h, s);
}

function drawPairPillE401AFix2(input) {
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const drawBlankBox = (x, y, w, h, label) => {
    let r = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
    if (label && label !== '□') {
      r += `<text x="${x + w / 2}" y="${y + h / 2 + 5.5}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#E2553A" text-anchor="middle">${esc(label)}</text>`;
    }
    return r;
  };
  const charW = (ch, fs) => (/[가-힣㉠-㉭]/.test(ch) ? fs * 0.95 : (ch === ' ' ? fs * 0.35 : fs * 0.6));
  const strW = (str, fs) => [...String(str)].reduce((acc, c) => acc + charW(c, fs), 0);

  function wrapLines(str, maxW, fs) {
    const s = String(str).trim();
    if (!s) return [''];
    if (strW(s, fs) <= maxW) return [s];
    const words = s.split(/\s+/);
    const lines = [];
    let cur = '';
    for (const w of words) {
      const cand = cur ? cur + ' ' + w : w;
      if (strW(cand, fs) <= maxW) {
        cur = cand;
      } else {
        if (cur) lines.push(cur);
        if (strW(w, fs) > maxW) {
          let sub = '';
          for (const ch of w) {
            if (strW(sub + ch, fs) > maxW && sub) {
              lines.push(sub);
              sub = ch;
            } else {
              sub += ch;
            }
          }
          cur = sub;
        } else {
          cur = w;
        }
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  const dir = input.dir || 'h';
  const first = input.first !== undefined ? String(input.first) : '';
  const second = input.second !== undefined ? String(input.second) : '';
  const fb = !!input.firstBlank;
  const sb = !!input.secondBlank;
  const fs = Math.max(15, input.fontSize || 15.5);

  if (dir === 'h') {
    const w1 = fb ? 96 : Math.min(130, Math.max(88, strW(first, fs) + 24));
    const maxW2 = 240;
    const lines2 = sb ? [second] : wrapLines(second, maxW2 - 24, fs);
    const neededW2 = sb ? 180 : Math.min(maxW2, Math.max(160, Math.max(...lines2.map(l => strW(l, fs))) + 28));
    const W = Math.min(420, Math.max(336, Math.ceil(10 + w1 + 18 + neededW2 + 10)));
    const x1 = 10, x2 = x1 + w1 + 18, w2 = W - x2 - 10;
    const h = Math.max(38, lines2.length * 22 + 16);
    const H = h + 26, y = 13;
    let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<line x1="${x1 + w1}" y1="${y + h / 2}" x2="${x2}" y2="${y + h / 2}" stroke="#ED764B" stroke-width="2.2"/>`;
    if (fb) {
      svg += drawBlankBox(x1, y, w1, h, first);
    } else {
      svg += `<rect x="${x1}" y="${y}" width="${w1}" height="${h}" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
      svg += `<text x="${x1 + w1 / 2}" y="${y + h / 2 + 5.5}" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${esc(first)}</text>`;
    }
    if (sb) {
      svg += drawBlankBox(x2, y, w2, h, second);
    } else {
      svg += `<rect x="${x2}" y="${y}" width="${w2}" height="${h}" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
      const startY = y + (h - (lines2.length - 1) * 22) / 2 + 5.5;
      lines2.forEach((ln, idx) => {
        svg += `<text x="${x2 + w2 / 2}" y="${startY + idx * 22}" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${esc(ln)}</text>`;
      });
    }
    svg += `</svg>`;
    return svg;
  } else {
    const W = 360;
    const w1 = input.wideTop ? 336 : 180;
    const w2 = 336;
    const lines1 = fb ? [first] : wrapLines(first, w1 - 24, fs);
    const lines2 = sb ? [second] : wrapLines(second, w2 - 24, fs);
    const h1 = Math.max(36, lines1.length * 22 + 16);
    const h2 = Math.max(36, lines2.length * 22 + 16);
    const x1 = (W - w1) / 2, y1 = 10;
    const x2 = (W - w2) / 2, y2 = y1 + h1 + 12;
    const H = y2 + h2 + 10;
    let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<line x1="${W / 2}" y1="${y1 + h1}" x2="${W / 2}" y2="${y2}" stroke="#ED764B" stroke-width="2.2"/>`;
    if (fb) {
      svg += drawBlankBox(x1, y1, w1, h1, first);
    } else {
      svg += `<rect x="${x1}" y="${y1}" width="${w1}" height="${h1}" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
      const startY1 = y1 + (h1 - (lines1.length - 1) * 22) / 2 + 5.5;
      lines1.forEach((ln, idx) => {
        svg += `<text x="${W / 2}" y="${startY1 + idx * 22}" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${esc(ln)}</text>`;
      });
    }
    if (sb) {
      svg += drawBlankBox(x2, y2, w2, h2, second);
    } else {
      svg += `<rect x="${x2}" y="${y2}" width="${w2}" height="${h2}" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
      const startY2 = y2 + (h2 - (lines2.length - 1) * 22) / 2 + 5.5;
      lines2.forEach((ln, idx) => {
        svg += `<text x="${W / 2}" y="${startY2 + idx * 22}" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${esc(ln)}</text>`;
      });
    }
    svg += `</svg>`;
    return svg;
  }
}

function drawBigNumFlowE110HFix2(input) {
  const INK = '#2e2f3e';
  const SW = 2.4;
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const fText = (str, x, y, opt = {}) => {
    const fs = opt.fontSize || 18;
    const fill = opt.fill || INK;
    const anchor = opt.anchor || 'middle';
    return `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="${fill}" text-anchor="${anchor}" dominant-baseline="central">${esc(str)}</text>`;
  };
  function estW(s, fs) {
    let w = 0;
    for (const ch of String(s)) {
      if (/[\uac00-\ud7af\u3131-\u318e]/.test(ch)) w += fs * 0.95;
      else if (/[㉠-㉤①-⑤]/.test(ch)) w += fs * 1.02;
      else if (ch === ' ') w += fs * 0.35;
      else w += fs * 0.58;
    }
    return w;
  }
  function svgWrap(w, h, body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#ffffff"/>${body}</svg>`;
  }
  function inlineWidth(str, fs) {
    const parts = String(str).split(/(\[[^\]]+\])/g);
    let w = 0;
    for (const p of parts) {
      if (!p) continue;
      if (p.startsWith('[') && p.endsWith(']')) {
        const inner = p.slice(1, -1);
        w += Math.max(26, estW(inner, fs) + 12) + 4;
      } else {
        w += estW(p, fs);
      }
    }
    return w;
  }
  function drawInline(str, x, y, fs, align = 'center') {
    const s = String(str);
    if (!s.includes('[')) {
      if (!s.trim()) return '';
      const cx = align === 'left' ? x + estW(s, fs) / 2 : x;
      return fText(s, cx, y, { fontSize: fs });
    }
    const parts = s.split(/(\[[^\]]+\])/g);
    const totalW = inlineWidth(s, fs);
    let cur = align === 'left' ? x : x - totalW / 2;
    let out = '';
    for (const p of parts) {
      if (!p) continue;
      if (p.startsWith('[') && p.endsWith(']')) {
        const inner = p.slice(1, -1);
        const bw = Math.max(26, estW(inner, fs) + 12);
        const bh = fs + 10;
        out += `<rect x="${(cur + 2).toFixed(1)}" y="${(y - bh / 2).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh}" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`;
        if (inner.trim()) out += fText(inner, cur + 2 + bw / 2, y, { fontSize: fs });
        cur += bw + 4;
      } else {
        const tw = estW(p, fs);
        if (p.trim()) out += fText(p, cur + tw / 2, y, { fontSize: fs });
        cur += tw;
      }
    }
    return out;
  }
  function arrowRight(x1, y, x2, color = INK) {
    return `<line x1="${x1}" y1="${y}" x2="${x2 - 6}" y2="${y}" stroke="${color}" stroke-width="2.4"/><polygon points="${x2 - 8},${y - 5} ${x2},${y} ${x2 - 8},${y + 5}" fill="${color}"/>`;
  }

  const W = 420;
  let s = '';
  if (input.mode === 'step2row') {
    const items = input.items || [];
    const lbl = input.stepLabel || '10배';
    const bw = 92, bh = 44;
    const box = (x, y, txt, green) => {
      s += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" fill="${green ? '#dff6d8' : '#fff'}" stroke="#3a9a4a" stroke-width="${SW}"/>`;
      s += fText(txt, x + bw / 2, y + bh / 2, { fontSize: 18 });
    };
    box(30, 32, items[0], true);
    s += arrowRight(122, 54, 164, '#3a9a4a') + fText(lbl, 143, 22, { fontSize: 15 });
    box(164, 32, items[1], false);
    s += arrowRight(256, 54, 298, '#3a9a4a') + fText(lbl, 277, 22, { fontSize: 15 });
    box(298, 32, items[2], false);
    s += arrowRight(42, 124, 84, '#3a9a4a') + fText(lbl, 63, 94, { fontSize: 15 });
    box(84, 102, items[3], false);
    s += arrowRight(176, 124, 218, '#3a9a4a') + fText(lbl, 197, 94, { fontSize: 15 });
    box(218, 102, items[4], false);
    return svgWrap(W, 165, s);
  }
  if (input.mode === 'arcTop') {
    const items = input.items || [];
    const lbl = input.stepLabel || '10배';
    const n = Math.max(1, items.length);
    const gap = 14;
    const bw = Math.min(88, Math.floor((W - 32 - (n - 1) * gap) / n));
    const bh = 46, sx = (W - (n * bw + (n - 1) * gap)) / 2, y = 76;
    for (let i = 0; i < n; i++) {
      const x = sx + i * (bw + gap);
      s += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="10" fill="${i < 2 ? '#e3f4fd' : '#fff'}" stroke="#4d94f0" stroke-width="${SW}"/>`;
      s += fText(items[i], x + bw / 2, y + bh / 2, { fontSize: 18 });
      if (i < n - 1) {
        const ax1 = x + bw / 2 + 10, ax2 = x + bw + gap + bw / 2 - 10, mx = (ax1 + ax2) / 2;
        s += `<path d="M${ax1},${y - 4} Q${mx},${y - 42} ${ax2},${y - 4}" fill="none" stroke="#d95f92" stroke-width="2.4"/>`;
        s += `<polygon points="${ax2 - 8},${y - 10} ${ax2 + 2},${y - 2} ${ax2 - 3},${y - 14}" fill="#d95f92"/>`;
        s += fText(lbl, mx, 20, { fontSize: 16 });
      }
    }
    return svgWrap(W, 140, s);
  }
  if (input.mode === 'ovalTop') {
    const items = input.items || [];
    const n = Math.max(1, items.length);
    const defaultLbl = input.stepLabel || '10배';
    const arrs = input.arrows || Array(Math.max(0, n - 1)).fill(defaultLbl);
    const gap = n >= 4 ? 16 : 36;
    const bw = Math.min(96, Math.floor((W - 28 - (n - 1) * gap) / n));
    const bh = 48;
    const totalW = n * bw + (n - 1) * gap;
    const sx = (W - totalW) / 2, y = 80;
    for (let i = 0; i < n; i++) {
      const x = sx + i * (bw + gap);
      s += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="10" fill="${i === 0 ? '#e2f7d4' : '#fff'}" stroke="#5cc46a" stroke-width="${SW}"/>`;
      s += fText(items[i], x + bw / 2, y + bh / 2, { fontSize: 18 });
      if (i < n - 1) {
        const ax1 = x + bw / 2 + 6, ax2 = x + bw + gap + bw / 2 - 6, mx = (ax1 + ax2) / 2;
        const lbl = arrs[i] !== undefined ? arrs[i] : defaultLbl;
        const rx = Math.max(30, Math.min(42, estW(lbl, 15) / 2 + 10));
        s += `<path d="M${ax1},${y - 4} Q${mx},${y - 55} ${ax2},${y - 4}" fill="none" stroke="#5cc46a" stroke-width="2.6"/>`;
        s += `<polygon points="${ax2 - 8},${y - 10} ${ax2 + 2},${y - 2} ${ax2 - 3},${y - 14}" fill="#5cc46a"/>`;
        s += `<ellipse cx="${mx}" cy="34" rx="${rx}" ry="18" fill="#d2b0ff" stroke="#7a4fc0" stroke-width="2"/>`;
        s += fText(lbl, mx, 34, { fontSize: 15.5 });
      }
    }
    return svgWrap(W, 146, s);
  }
  if (input.mode === 'chain') {
    const items = input.items || [];
    if (items.length <= 4) {
      const bw = 84, bh = 44, gap = 16, sx = (W - (items.length * bw + (items.length - 1) * gap)) / 2, y = 20;
      for (let i = 0; i < items.length; i++) {
        const x = sx + i * (bw + gap);
        if (i < items.length - 1) s += `<line x1="${x + bw}" y1="${y + bh / 2}" x2="${x + bw + gap}" y2="${y + bh / 2}" stroke="${INK}" stroke-width="2"/>`;
        s += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="8" fill="#f3f4f6" stroke="#9aa1b2" stroke-width="2.2"/>`;
        if (String(items[i]).trim()) s += fText(items[i], x + bw / 2, y + bh / 2, { fontSize: 17 });
      }
      return svgWrap(W, 84, s);
    }
    const bw = 116, bh = 44, gap = 14, sx = 20;
    for (let i = 0; i < 3; i++) {
      const x = sx + i * (bw + gap), y = 16;
      if (i < 2) s += `<line x1="${x + bw}" y1="${y + bh / 2}" x2="${x + bw + gap}" y2="${y + bh / 2}" stroke="${INK}" stroke-width="2"/>`;
      s += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="8" fill="#f3f4f6" stroke="#9aa1b2" stroke-width="2.2"/>`;
      if (String(items[i]).trim()) s += fText(items[i], x + bw / 2, y + bh / 2, { fontSize: 16 });
    }
    for (let i = 3; i < items.length; i++) {
      const x = sx + (i - 3) * (bw + gap) + 28, y = 78;
      if (i === 3) s += `<line x1="${x - 16}" y1="${y + bh / 2}" x2="${x}" y2="${y + bh / 2}" stroke="${INK}" stroke-width="2"/>`;
      if (i < items.length - 1) s += `<line x1="${x + bw}" y1="${y + bh / 2}" x2="${x + bw + gap}" y2="${y + bh / 2}" stroke="${INK}" stroke-width="2"/>`;
      s += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="8" fill="#f3f4f6" stroke="#9aa1b2" stroke-width="2.2"/>`;
      if (String(items[i]).trim()) s += fText(items[i], x + bw / 2, y + bh / 2, { fontSize: 16 });
    }
    return svgWrap(W, 138, s);
  }
  if (input.mode === 'bracket') {
    const lines = input.lines || [];
    const side = input.side || 'right';
    const stepY = 44, topY = 30;
    const H = topY * 2 + (lines.length - 1) * stepY;
    const y0 = topY, y1 = topY + (lines.length - 1) * stepY, ym = (y0 + y1) / 2;
    if (side === 'right') {
      for (let i = 0; i < lines.length; i++) s += drawInline(lines[i], 155, topY + i * stepY, 18, 'center');
      s += `<path d="M294,${y0} H310 V${y1} H294 M310,${ym} H324" fill="none" stroke="${INK}" stroke-width="2"/>`;
      s += fText(input.mainText, 370, ym, { fontSize: 18 });
    } else {
      s += fText(input.mainText, 58, ym, { fontSize: 18 });
      s += `<path d="M122,${y0} H106 V${y1} H122 M92,${ym} H106" fill="none" stroke="${INK}" stroke-width="2"/>`;
      for (let i = 0; i < lines.length; i++) s += drawInline(lines[i], 134, topY + i * stepY, 18, 'left');
    }
    return svgWrap(W, H, s);
  }
  if (input.mode === 'numberLine') {
    const divs = input.divisions || 10;
    const x0 = 36, x1 = 384, y = 46, dx = (x1 - x0) / divs;
    s += `<line x1="20" y1="${y}" x2="400" y2="${y}" stroke="${INK}" stroke-width="2.6"/>`;
    for (let i = 0; i <= divs; i++) {
      const x = x0 + i * dx;
      const major = (input.labels || []).some(l => l.idx === i);
      s += `<line x1="${x}" y1="${y - (major ? 10 : 7)}" x2="${x}" y2="${y + (major ? 10 : 7)}" stroke="${INK}" stroke-width="${major ? 2.2 : 1.6}"/>`;
    }
    for (const l of (input.labels || [])) {
      s += fText(l.text, x0 + l.idx * dx, y + 26, { fontSize: 18 });
    }
    for (const a of (input.arrows || [])) {
      const ax = x0 + a.idx * dx;
      s += `<line x1="${ax}" y1="${y + 42}" x2="${ax}" y2="${y + 14}" stroke="#f05454" stroke-width="2"/>`;
      s += `<polygon points="${ax - 4},${y + 20} ${ax},${y + 12} ${ax + 4},${y + 20}" fill="#f05454"/>`;
      s += `<circle cx="${ax}" cy="${y + 62}" r="14" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`;
      s += fText(a.label, ax, y + 62, { fontSize: 17 });
    }
    return svgWrap(W, 138, s);
  }
  throw new Error('Unknown mode in drawBigNumFlowE110HFix2: ' + input.mode);
}

function drawVertCalcE117HFix2(input) {
  const INK = '#2e2f3e';
  const PAL = {
    '빨강': ['#ff8a8a', '#f05454', '#c23434'],
    '주황': ['#ffc27a', '#ff9933', '#d9741a'],
    '노랑': ['#fff09a', '#ffd43b', '#d9ab12'],
    '초록': ['#a6e3a1', '#5cc46a', '#3a9a4a'],
    '파랑': ['#9cc8ff', '#4d94f0', '#2f6fc4'],
    '보라': ['#d2b0ff', '#a070e8', '#7a4fc0'],
    '분홍': ['#ffc2dc', '#ff85b8', '#d95f92']
  };
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  function _svg(w, h, body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
  }
  function _t(t, x, y, fs = 18, extra = {}) {
    const fill = extra.fill || INK;
    const anchor = extra.anchor || 'middle';
    return `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${Math.max(15, fs)}" font-weight="bold" fill="${fill}" text-anchor="${anchor}" dominant-baseline="central">${esc(t)}</text>`;
  }
  function _rect(x, y, w, h, fill = '#fff', stroke = INK, sw = 1.8, rx = 0) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  }
  function _line(x1, y1, x2, y2, stroke = INK, sw = 1.8, dash = '') {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  }
  function _circle(cx, cy, r, fill = '#fff', stroke = INK, sw = 1.6) {
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  }
  function _cSym(cx, cy, ch, fs = 16) {
    return _t(ch, cx, cy, Math.max(15, fs));
  }
  function _arrowHead(x, y, dir = 'right') {
    if (dir === 'up') return `<polygon points="${x},${y} ${x - 5},${y + 8} ${x + 5},${y + 8}" fill="${INK}"/>`;
    if (dir === 'down') return `<polygon points="${x},${y} ${x - 5},${y - 8} ${x + 5},${y - 8}" fill="${INK}"/>`;
    return `<polygon points="${x},${y} ${x - 8},${y - 5} ${x - 8},${y + 5}" fill="${INK}"/>`;
  }
  function _cellVal(v, cx, cy, cw = 22, rh = 26) {
    const sv = String(v ?? '');
    if (/[㉠-㉭□]/.test(sv)) {
      const bw = Math.max(20, cw - 2), bh = Math.max(22, rh - 4);
      let r = _rect(cx - bw / 2, cy - bh / 2, bw, bh, '#fff', INK, 1.4, 3);
      if (sv !== '□') r += _t(sv, cx, cy, 15);
      return r;
    }
    return _t(sv, cx, cy, 18);
  }
  function _longDiv(x, y, d, div, q, rows, cw = 22, rh = 26) {
    let s = '';
    const n = div.length, dx = x, vx = x + 36;
    s += _t(d, dx + 14, y + rh * 1.5, 18);
    s += `<path d="M${vx - 6},${y + rh} Q${vx},${y + rh * 1.5} ${vx - 6},${y + rh * 2}" fill="none" stroke="${INK}" stroke-width="1.8"/>`;
    s += _line(vx - 4, y + rh, vx + n * cw + 6, y + rh, INK, 1.8);
    for (let i = 0; i < n; i++) s += _t(div[i], vx + i * cw + cw / 2, y + rh * 1.5, 18);
    if (q) {
      if (q.wide) {
        s += _rect(vx + q.wide.start * cw + 2, y + 2, q.wide.span * cw - 4, rh - 4, '#fff', INK, 1.4, 3);
        s += _t(q.wide.val ?? q.wide.label ?? '', vx + (q.wide.start + q.wide.span / 2) * cw, y + rh / 2, 16);
      } else {
        for (let i = 0; i < q.length; i++) {
          if (q[i] !== null && q[i] !== '') {
            s += _cellVal(q[i], vx + i * cw + cw / 2, y + rh / 2, cw, rh);
          }
        }
      }
    }
    if (rows) {
      let ry = y + rh * 2;
      for (const r of rows) {
        if (r.wide) {
          s += _rect(vx + r.wide.start * cw + 2, ry + 2, r.wide.span * cw - 4, rh - 4, '#fff', INK, 1.4, 3);
          s += _t(r.wide.val ?? r.wide.label ?? '', vx + (r.wide.start + r.wide.span / 2) * cw, ry + rh / 2, 16);
        } else if (r.vals || r.cells) {
          const arr = r.vals || r.cells;
          const off = arr.length < n ? n - arr.length : 0;
          for (let i = 0; i < arr.length; i++) {
            if (arr[i] !== null && arr[i] !== '') {
              s += _cellVal(arr[i], vx + (off + i) * cw + cw / 2, ry + rh / 2, cw, rh);
            }
          }
        }
        if (r.line) s += _line(vx - 4, ry + rh, vx + n * cw + 6, ry + rh, INK, 1.8);
        ry += rh;
      }
    }
    return s;
  }

  const m = input && input.mode;
  if (m === 'mul') {
    let s = '';
    const a = input.a, b = input.b, cw = 26, rh = 30;
    const cols = Math.max(a.length, b.length, (input.res || []).length, (input.p1 || []).length, (input.p2 || []).length);
    const sx = 210 - (cols * cw) / 2 + 12;
    const putRow = (arr, ry) => {
      const off = cols - arr.length;
      for (let i = 0; i < arr.length; i++) {
        const v = arr[i];
        if (v === '' || v === null) continue;
        const cx = sx + (off + i) * cw + cw / 2;
        if (typeof v === 'string' && /[㉠-㉭□]/.test(v)) {
          s += _rect(cx - 11, ry - 12, 22, 24, '#fff', INK, 1.4, 3);
          if (v !== '□') s += _cSym(cx, ry, v, 15);
        } else {
          s += _t(v, cx, ry, 20);
        }
      }
    };
    putRow(a, 28);
    s += _t('×', sx - 16, 58, 20);
    putRow(b, 58);
    s += _line(sx - 24, 76, sx + cols * cw + 6, 76, INK, 1.8);
    let y = 94;
    if (input.p1) { putRow(input.p1, y); y += rh; }
    if (input.p2) { putRow(input.p2, y); s += _line(sx - 24, y + 16, sx + cols * cw + 6, y + 16, INK, 1.8); y += rh + 4; }
    if (input.res) { putRow(input.res, y); y += rh; }
    if (input.stain) {
      s += `<path d="M${sx - 18},72 C${sx - 24},98 ${sx + 48},128 ${sx + 84},104 C${sx + 70},90 ${sx + 92},74 ${sx + 50},70 Z" fill="#c98878" opacity="0.92"/>`;
      if (input.stainKeep) {
        for (const k of input.stainKeep) s += _t(k.v, sx + k.c * cw + cw / 2, k.y, 19);
      }
    }
    return _svg(420, Math.max(115, y + 14), s);
  }
  if (m === 'mulSteps') {
    let s = '';
    s += _t(input.topEq, 185, 28, 18);
    s += _rect(318, 12, 62, 32, '#fff', INK, 1.5);
    s += _cSym(349, 28, input.topSym, 15);
    const bx = 40, by = 58;
    s += _rect(bx, by, 108, 110, '#e3f3f6', 'none', 0, 8);
    s += _t(input.a, bx + 54, by + 24, 19) + _t('×', bx + 20, by + 48, 19) + _t(input.b, bx + 54, by + 48, 19);
    s += _line(bx + 14, by + 62, bx + 94, by + 62, INK, 1.6);
    s += _t('⇨', bx + 120, by + 56, 20, { fill: PAL['분홍'][2] });
    s += _rect(176, by, 214, 110, '#e3f3f6', 'none', 0, 8);
    s += _t(input.a, 226, by + 24, 19) + _t('×', 194, by + 48, 19) + _t(input.b1, 236, by + 48, 19) + _line(188, by + 62, 266, by + 62, INK, 1.6);
    s += _rect(192, by + 70, 68, 28, '#fff', INK, 1.4, 4) + _cSym(226, by + 84, '㉠', 15);
    s += _t(input.a, 336, by + 24, 19) + _t('×', 298, by + 48, 19) + _t(input.b2, 342, by + 48, 19) + _line(292, by + 62, 376, by + 62, INK, 1.6);
    s += _rect(300, by + 70, 68, 28, '#fff', INK, 1.4, 4) + _cSym(334, by + 84, '㉡', 15);
    const cy = 186;
    s += _t('⇨', 132, cy + 44, 20, { fill: PAL['분홍'][2] });
    s += _rect(152, cy, 128, 152, '#e3f3f6', 'none', 0, 8);
    s += _t(input.a, 224, cy + 22, 19) + _t('×', 178, cy + 44, 19) + _t(input.b, 224, cy + 44, 19);
    s += _line(170, cy + 56, 262, cy + 56, INK, 1.6);
    s += _rect(182, cy + 62, 76, 24, '#fff', INK, 1.3, 4) + _cSym(220, cy + 74, '㉠', 15);
    s += _rect(182, cy + 90, 76, 24, '#fff', INK, 1.3, 4) + _cSym(220, cy + 102, '㉡', 15);
    s += _line(170, cy + 118, 262, cy + 118, INK, 1.6);
    s += _rect(182, cy + 123, 76, 24, '#fff', INK, 1.3, 4) + _cSym(220, cy + 135, '㉢', 15);
    return _svg(420, 352, s);
  }
  if (m === 'mulWrongFix') {
    let s = '';
    s += _t(input.a, 125, 28, 20) + _t('×', 85, 56, 20) + _t(input.b, 128, 56, 20) + _line(76, 72, 154, 72, INK, 1.8);
    s += _t(input.p1, 120, 92, 20) + _t(input.p2, 120, 118, 20) + _line(76, 134, 154, 134, INK, 1.8);
    s += _t(input.wrong, 116, 154, 20);
    s += _t('⇨', 194, 90, 22, { fill: PAL['분홍'][2] });
    s += _rect(226, 14, 150, 156, '#fff', '#aaa', 2, 10);
    s += _t(input.a, 315, 38, 20) + _t('×', 274, 66, 20) + _t(input.b, 318, 66, 20) + _line(264, 82, 344, 82, INK, 1.8);
    return _svg(420, 184, s);
  }
  if (m === 'div') {
    let s = '';
    if (input.box) s += _rect(36, 16, 348, 88, '#fff', INK, 1.5);
    s += _longDiv(input.rows ? 150 : 145, input.box ? 22 : 14, input.d, input.dividend, input.q, input.rows);
    return _svg(420, input.rows ? 168 : 116, s);
  }
  if (m === 'divCheck') {
    let s = '';
    const rows = input.rows || [];
    s += _longDiv(140, 12, input.d, input.dividend, input.q, rows, 24, 28);
    const cy = 12 + (2 + rows.length) * 28 + 26;
    const chk = input.check || { a: input.d, b: '㉠', c: '㉡', res: (input.dividend || []).join('') };
    const drawChkToken = (val, cx) => {
      const sv = String(val ?? '');
      if (/[㉠-㉭□]/.test(sv)) {
        return _rect(cx - 18, cy - 16, 36, 32, '#fff', INK, 1.5, 4) + (sv !== '□' ? _t(sv, cx, cy, 16) : '');
      }
      return _t(sv, cx, cy, 18);
    };
    s += _t('[확인]', 66, cy, 17);
    s += drawChkToken(chk.a, 124);
    s += _t('×', 156, cy, 18);
    s += drawChkToken(chk.b, 188);
    s += _t('+', 224, cy, 18);
    s += drawChkToken(chk.c, 256);
    s += _t('=', 292, cy, 18);
    s += drawChkToken(chk.res, 330);
    return _svg(420, cy + 28, s);
  }
  if (m === 'divAdjust') {
    let s = '', y = 14;
    if (input.est) {
      s += _rect(50, y, 130, 38, '#fff', '#aaa', 1.6, 14) + _t(input.est[0], 115, y + 19, 18);
      s += _rect(230, y, 140, 38, '#fff', '#aaa', 1.6, 14) + _t(input.est[1], 300, y + 19, 18);
      s += _rect(190, y - 8, 40, 22, '#ddd', 'none', 0, 8) + _t('어림', 210, y + 3, 15);
      y += 56;
    }
    s += _longDiv(48, y, input.d, input.dividend, input.wrongQ, input.wrongRows);
    if (input.hint) {
      s += _t('(몫을', 160, y + 20, 16) + _rect(188, y + 6, 28, 28, '#fff', INK, 1.4) + _cSym(202, y + 20, '㉠', 15) + _t('작게 합니다.)', 268, y + 20, 16);
      s += _line(136, y + 38, 300, y + 38, PAL['분홍'][2], 2) + _arrowHead(304, y + 38, 'right');
    }
    if (input.rightTitle) {
      s += _rect(236, y - 6, 140, 26, '#ddd', 'none', 0, 6) + _t(input.rightTitle, 306, y + 7, 15);
    }
    s += _longDiv(254, y + 24, input.d, input.dividend, input.rightQ, input.rightRows);
    return _svg(420, y + 150, s);
  }
  if (m === 'divCards3') {
    let s = '';
    for (let i = 0; i < 3; i++) {
      const x = 22 + i * 134, c = input.cards[i];
      s += _rect(x + 12, 24, 108, 100, '#e3f3f6', PAL['파랑'][1], 2);
      s += _circle(x + 16, 24, 15, '#fff', PAL['파랑'][1], 2) + _t(c.label, x + 16, 24, 16);
      s += _longDiv(x + 16, 40, c.d, c.div, null, null, 20, 24);
    }
    return _svg(420, 140, s);
  }
  if (m === 'divArrows') {
    let s = '';
    s += _longDiv(36, 18, input.d, input.dividend, input.q, input.rows);
    const ys = [96, 122, 148], syms = ['㉠', '㉡', '㉢'];
    for (let i = 0; i < 3; i++) {
      s += _line(174, ys[i], 144, ys[i], PAL['분홍'][2], 1.6);
      s += `<polygon points="140,${ys[i]} 148,${ys[i] - 4} 148,${ys[i] + 4}" fill="${PAL['분홍'][2]}"/>`;
      s += _rect(182, ys[i] - 11, 26, 22, '#fff', INK, 1.3, 3) + _cSym(195, ys[i], syms[i], 15);
    }
    s += _rect(236, 46, 156, 114, '#fff', '#aaa', 1.8, 10);
    for (let i = 0; i < 3; i++) s += _t(input.choices[i], 254, 72 + i * 32, 17, { anchor: 'start' });
    return _svg(420, 198, s);
  }
  throw new Error('Unknown drawVertCalcE117HFix2 mode: ' + m);
}

function drawAngleBasicE114HFix2(inp) {
  const INK = '#2e2f3e';
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const wrap = (w, h, b) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#fff"/>${b}</svg>`;
  const pt = (cx, cy, r, d) => ({ x: cx + r * Math.cos(d * Math.PI / 180), y: cy - r * Math.sin(d * Math.PI / 180) });
  const f1 = n => n.toFixed(1);
  const txt = (t, x, y, fs = 16) => `<text x="${f1(x)}" y="${f1(y)}" font-family="sans-serif" font-size="${Math.max(15, fs)}" font-weight="bold" fill="${INK}" text-anchor="middle" dominant-baseline="central">${esc(t)}</text>`;
  const line = (x1, y1, x2, y2, w = 2.2, dash = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${INK}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const arc = (cx, cy, r, d1, d2, col = '#ff85b8', fill = false) => {
    const p1 = pt(cx, cy, r, d1), p2 = pt(cx, cy, r, d2), lg = Math.abs(d2 - d1) > 180 ? 1 : 0, sw = d2 >= d1 ? 0 : 1;
    if (fill) return `<path d="M${f1(cx)},${f1(cy)} L${f1(p1.x)},${f1(p1.y)} A${r},${r} 0 ${lg} ${sw} ${f1(p2.x)},${f1(p2.y)} Z" fill="${col}" opacity="0.35"/>`;
    return `<path d="M${f1(p1.x)},${f1(p1.y)} A${r},${r} 0 ${lg} ${sw} ${f1(p2.x)},${f1(p2.y)}" fill="none" stroke="${col}" stroke-width="2"/>`;
  };
  const rMark = (cx, cy, d1, s = 12) => {
    const p1 = pt(cx, cy, s, d1), p2 = pt(p1.x, p1.y, s, d1 + 90), p3 = pt(cx, cy, s, d1 + 90);
    return `<polyline points="${f1(p1.x)},${f1(p1.y)} ${f1(p2.x)},${f1(p2.y)} ${f1(p3.x)},${f1(p3.y)}" fill="none" stroke="${INK}" stroke-width="1.8"/>`;
  };
  const drawAng = (cx, cy, len, d1, d2, lbl, r = 24, col = '#ff85b8', lDist = 42) => {
    const p1 = pt(cx, cy, len, d1), p2 = pt(cx, cy, len, d2), mid = (d1 + d2) / 2, lp = pt(cx, cy, lDist, mid);
    return line(cx, cy, p1.x, p1.y) + line(cx, cy, p2.x, p2.y) + arc(cx, cy, r, d1, d2, col, true) + arc(cx, cy, r, d1, d2, col, false) + (lbl ? txt(lbl, lp.x, lp.y, 16) : '');
  };
  const drawProt = (cx, cy, r, deg) => {
    let s = `<path d="M${f1(cx - r)},${f1(cy)} A${r},${r} 0 0 1 ${f1(cx + r)},${f1(cy)} Z" fill="#e6f2ff" fill-opacity="0.55" stroke="${INK}" stroke-width="1.8"/>`;
    for (let d = 0; d <= 180; d += 10) {
      const p1 = pt(cx, cy, r, d), p2 = pt(cx, cy, r - (d % 30 === 0 ? 10 : 5), d);
      s += `<line x1="${f1(p1.x)}" y1="${f1(p1.y)}" x2="${f1(p2.x)}" y2="${f1(p2.y)}" stroke="${INK}" stroke-width="${d % 30 === 0 ? 1.4 : 0.8}"/>`;
    }
    const pEnd = pt(cx, cy, r + 14, deg);
    return s + arc(cx, cy, r * 0.65, 0, deg, '#f05454', true) + line(cx, cy, cx + r + 12, cy, 2.4) + line(cx, cy, pEnd.x, pEnd.y, 2.4);
  };

  const m = inp.mode;
  if (m === 'sum') {
    const cx = 200, cy = 165, len = 130, a1 = inp.a1, a2 = inp.a2;
    const p0 = pt(cx, cy, len, 0), p1 = pt(cx, cy, len, a1), p2 = pt(cx, cy, len, a1 + a2);
    const l1 = pt(cx, cy, 48, a1 / 2), l2 = pt(cx, cy, 78, a1 + a2 / 2);
    let s = arc(cx, cy, 55, 0, a1 + a2, '#ff85b8', true) + arc(cx, cy, 28, 0, a1, '#d95f92', false) + arc(cx, cy, 38, a1, a1 + a2, '#4d94f0', false);
    s += line(cx, cy, p0.x, p0.y) + line(cx, cy, p1.x, p1.y) + line(cx, cy, p2.x, p2.y);
    s += txt(`${a1}°`, l1.x, l1.y, 16) + txt(`${a2}°`, l2.x, l2.y, 16) + txt(inp.expr, 210, 205, 18);
    return wrap(420, 230, s);
  }
  if (m === 'twoAngles') {
    let s = drawAng(70, 130, 115, 0, inp.left.deg, `${inp.left.deg}°`, 26, '#4d94f0', 52);
    s += drawAng(320, 130, 105, 180 - inp.right.deg, 180, `${inp.right.deg}°`, 24, '#f05454', 44);
    return wrap(420, 160, s);
  }
  if (m === 'subArc') {
    const cx = 240, cy = 165, len = 135;
    if (inp.total !== undefined) {
      const p1 = pt(cx, cy, len, inp.part), p2 = pt(cx, cy, len, inp.total);
      const lp1 = pt(cx, cy, 62, inp.part / 2);
      const lp2 = pt(cx, cy, 66, (inp.total + inp.part) / 2);
      const lpt = pt(cx, cy, 114, inp.total * 0.55);
      let s = line(cx - 140, cy, cx + 130, cy) + line(cx, cy, p1.x, p1.y) + line(cx, cy, p2.x, p2.y);
      s += arc(cx, cy, 30, 0, inp.part, '#ff85b8', true) + arc(cx, cy, 44, inp.part, inp.total, '#9cc8ff', true) + arc(cx, cy, 92, 0, inp.total, '#2e2f3e', false);
      s += txt(`${inp.part}°`, lp1.x, lp1.y - 3, 16) + txt('□°', lp2.x, lp2.y, 16) + txt(`${inp.total}°`, lpt.x, lpt.y, 16);
      return wrap(420, 195, s);
    }
    const a1 = inp.a1, a2 = inp.a2, p1 = pt(cx, cy, len, 180 - a1), p2 = pt(cx, cy, len, 180 - a1 - a2);
    const l1 = pt(cx, cy, 62, 180 - a1 / 2), l2 = pt(cx, cy, 64, 180 - a1 - a2 / 2), l3 = pt(cx, cy, 62, (180 - a1 - a2) / 2);
    let s = line(cx - 140, cy, cx + 140, cy) + line(cx, cy, p1.x, p1.y) + line(cx, cy, p2.x, p2.y);
    s += arc(cx, cy, 30, 180 - a1, 180, '#ff85b8', true) + arc(cx, cy, 36, 180 - a1 - a2, 180 - a1, '#ffd43b', true) + arc(cx, cy, 30, 0, 180 - a1 - a2, '#9cc8ff', true);
    s += txt(`${a1}°`, l1.x, l1.y, 16) + txt(`${a2}°`, l2.x, l2.y, 16) + txt('□°', l3.x, l3.y, 16);
    return wrap(420, 195, s);
  }
  if (m === 'cross') {
    const cx = 210, cy = 110, d = inp.deg;
    const p1 = pt(cx, cy, 95, 90 + d), p2 = pt(cx, cy, 95, 270 + d), l1 = pt(cx, cy, 48, 90 + d / 2), l2 = pt(cx, cy, 48, 360 - (90 - d) / 2);
    let s = line(cx - 120, cy, cx + 120, cy) + line(cx, cy - 95, cx, cy + 95) + line(p1.x, p1.y, p2.x, p2.y);
    s += rMark(cx, cy, 180, 14) + arc(cx, cy, 26, 90, 90 + d, '#ff85b8', true) + arc(cx, cy, 28, 270 + d, 360, '#9cc8ff', true);
    s += txt(`${d}°`, l1.x, l1.y, 16) + txt('㉠°', l2.x, l2.y, 16);
    return wrap(420, 220, s);
  }
  if (m === 'crossStar') {
    const cx = 210, cy = 115, tl = inp.topLeft, na = inp.botArc - tl;
    const p1 = pt(cx, cy, 95, 180 - tl), p2 = pt(cx, cy, 95, 360 - tl), p3 = pt(cx, cy, 95, 360 - tl - na);
    let s = line(cx - 120, cy, cx + 120, cy) + line(p1.x, p1.y, p2.x, p2.y) + line(cx, cy, p3.x, p3.y);
    s += arc(cx, cy, 26, 180 - tl, 180, '#ff85b8', true) + arc(cx, cy, 28, 0, 180 - tl, '#9cc8ff', true);
    s += arc(cx, cy, 26, 360 - tl - na, 360 - tl, '#a6e3a1', true) + arc(cx, cy, 38, 360 - tl - na, 360, '#ffd43b', false);
    s += txt(`${tl}°`, cx - 44, cy - 24, 15) + txt('가', cx + 38, cy - 32, 16) + txt('나', cx - 22, cy + 44, 16) + txt(`${inp.botArc}°`, cx + 52, cy + 42, 15);
    return wrap(420, 230, s);
  }
  if (m === 'raysOnLine') {
    const cx = 210, cy = 155, d1 = 105, d2 = 105 - inp.midDeg;
    const p1 = pt(cx, cy, 105, d1), p2 = pt(cx, cy, 105, d2), lm = pt(cx, cy, 55, (d1 + d2) / 2);
    let s = line(cx - 130, cy, cx + 130, cy) + line(cx, cy, p1.x, p1.y) + line(cx, cy, p2.x, p2.y);
    s += arc(cx, cy, 32, d2, d1, '#ff85b8', true) + txt(`${inp.midDeg}°`, lm.x, lm.y, 16);
    s += txt('ㄱ', cx - 142, cy, 15) + txt('ㅇ', cx, cy + 16, 15) + txt('ㄹ', cx + 142, cy, 15) + txt('ㄴ', p1.x, p1.y - 14, 15) + txt('ㄷ', p2.x + 12, p2.y - 12, 15);
    return wrap(420, 185, s);
  }
  if (m === 'protractorDiff') {
    let s = drawProt(110, 130, 80, inp.a) + txt('가', 110, 25, 16) + drawProt(310, 130, 80, inp.b) + txt('나', 310, 25, 16);
    return wrap(420, 165, s);
  }
  if (m === 'setSquare') {
    const t = inp.angleType;
    if (t === 'joinTop') {
      const x0 = 210, y0 = 30, h = 110;
      const pL = [x0 - h, y0 + h], pB1 = [x0, y0 + h], pR = [x0 + h * 0.58, y0 + h];
      let s = `<polygon points="${x0},${y0} ${pL[0]},${pL[1]} ${pB1[0]},${pB1[1]}" fill="#9cc8ff" fill-opacity="0.45" stroke="${INK}" stroke-width="2"/>`;
      s += `<polygon points="${x0},${y0} ${pB1[0]},${pB1[1]} ${pR[0]},${pR[1]}" fill="#a6e3a1" fill-opacity="0.45" stroke="${INK}" stroke-width="2"/>`;
      s += rMark(x0, y0 + h, 90, 12) + rMark(x0, y0 + h, 0, 12) + arc(x0, y0, 26, 225, 300, '#f05454', true) + txt('㉠', x0 + 36, y0 + 22, 16);
      return wrap(420, 175, s);
    }
    if (t === 'overlapCorner') {
      const x0 = 120, y0 = 155;
      let s = `<polygon points="${x0},${y0} ${x0 + 180},${y0} ${x0 + 180},${y0 - 104}" fill="#9cc8ff" fill-opacity="0.45" stroke="${INK}" stroke-width="2"/>`;
      s += `<polygon points="${x0 + 40},${y0} ${x0 + 180},${y0} ${x0 + 180},${y0 - 140}" fill="#a6e3a1" fill-opacity="0.4" stroke="${INK}" stroke-width="2"/>`;
      s += rMark(x0 + 180, y0, 90, 12) + arc(x0 + 180, y0 - 104, 24, 240, 270, '#f05454', false);
      s += txt('45°', x0 + 145, y0 - 105, 15) + txt('60°', x0 + 160, y0 - 65, 15) + txt('㉠', x0 + 205, y0 - 125, 16);
      return wrap(420, 180, s);
    }
    if (t === 'overlap32') {
      const x0 = 110, y0 = 175;
      let s = `<polygon points="${x0},${y0} ${x0 + 200},${y0} ${x0},${y0 - 115}" fill="#9cc8ff" fill-opacity="0.45" stroke="${INK}" stroke-width="2"/>`;
      s += `<polygon points="${x0 + 70},${y0} ${x0 + 200},${y0} ${x0 + 200},${y0 - 130}" fill="#ffd43b" fill-opacity="0.4" stroke="${INK}" stroke-width="2"/>`;
      s += rMark(x0, y0, 0, 12) + rMark(x0 + 200, y0, 90, 12) + arc(x0 + 200, y0, 32, 90, 135, '#f05454', true);
      s += txt('30°', x0 + 150, y0 - 16, 15) + txt('45°', x0 + 108, y0 - 18, 15) + txt('㉠', x0 + 184, y0 - 48, 16);
      return wrap(420, 200, s);
    }
    if (t === 'overlap50') {
      const x0 = 140, y0 = 185;
      let s = `<polygon points="${x0},${y0} ${x0 + 150},${y0} ${x0},${y0 - 150}" fill="#9cc8ff" fill-opacity="0.45" stroke="${INK}" stroke-width="2"/>`;
      s += `<polygon points="${x0},${y0} ${x0 + 110},${y0} ${x0 + 110},${y0 - 190}" fill="#a6e3a1" fill-opacity="0.4" stroke="${INK}" stroke-width="2"/>`;
      s += rMark(x0, y0, 0, 12) + rMark(x0 + 110, y0, 90, 12);
      s += txt('45°', x0 + 16, y0 - 115, 15) + txt('30°', x0 + 92, y0 - 140, 15) + txt('60°', x0 + 28, y0 - 20, 15);
      s += arc(x0 + 40, y0 - 110, 18, 45, 135, '#f05454', true) + txt('㉠', x0 + 42, y0 - 138, 16);
      return wrap(420, 205, s);
    }
    const x0 = 90, y0 = 165;
    let s = `<polygon points="${x0},${y0} ${x0 + 190},${y0} ${x0},${y0 - 110}" fill="#9cc8ff" fill-opacity="0.45" stroke="${INK}" stroke-width="2"/>`;
    s += `<polygon points="${x0},${y0} ${x0 + 220},${y0} ${x0 + 110},${y0 - 110}" fill="#ffc2dc" fill-opacity="0.4" stroke="${INK}" stroke-width="2"/>`;
    s += rMark(x0, y0, 0, 12) + rMark(x0 + 110, y0 - 110, 225, 12);
    s += txt('30°', x0 + 148, y0 - 14, 15) + txt('45°', x0 + 185, y0 - 16, 15);
    s += arc(x0 + 69, y0 - 69, 20, 45, 150, '#f05454', true) + txt('㉠', x0 + 50, y0 - 95, 16);
    return wrap(420, 190, s);
  }
  throw new Error('Unknown drawAngleBasicE114HFix2 mode: ' + m);
}

function drawDivBoxE160HFix2(input) {
  if (!input || !input.mode) throw new Error('mode required');
  const INK = '#2e2f3e';
  const SW = 2.4;
  const PAL = {
    '빨강': ['#ff8a8a', '#f05454', '#c23434'],
    '주황': ['#ffc27a', '#ff9933', '#d9741a'],
    '노랑': ['#fff09a', '#ffd43b', '#d9ab12'],
    '초록': ['#a6e3a1', '#5cc46a', '#3a9a4a'],
    '파랑': ['#9cc8ff', '#4d94f0', '#2f6fc4'],
    '보라': ['#d2b0ff', '#a070e8', '#7a4fc0'],
    '분홍': ['#ffc2dc', '#ff85b8', '#d95f92'],
  };
  const PAL_KEYS = Object.keys(PAL);
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  function txt(t, x, y, fs, opt) {
    const o = opt || {};
    const size = Math.max(15, fs || 18);
    const fill = o.fill || INK;
    const anchor = o.anchor || 'middle';
    return `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${size}" font-weight="bold" fill="${fill}" text-anchor="${anchor}" dominant-baseline="central">${esc(t)}</text>`;
  }
  function charW(ch, fs) {
    if (/[\uAC00-\uD7A3]/.test(ch)) return fs * 0.95;
    if (ch === ' ') return fs * 0.35;
    return fs * 0.6;
  }
  function textW(str, fs) {
    let w = 0;
    for (const ch of String(str)) w += charW(ch, fs);
    return w;
  }
  function tokenizeInline(str) {
    const s = String(str);
    const re = /(\[[^\]]*\]|\([○㉠㉡㉢㉣]\))/g;
    const out = [];
    let idx = 0, m;
    while ((m = re.exec(s)) !== null) {
      if (m.index > idx) out.push({ type: 'text', val: s.slice(idx, m.index) });
      const tok = m[0];
      if (tok[0] === '[') out.push({ type: 'box', val: tok.slice(1, -1) });
      else out.push({ type: 'circle', val: tok.slice(1, -1) });
      idx = re.lastIndex;
    }
    if (idx < s.length) out.push({ type: 'text', val: s.slice(idx) });
    return out;
  }
  function measureInline(str, fs) {
    const toks = tokenizeInline(str);
    let w = 0;
    for (const t of toks) {
      if (t.type === 'text') w += textW(t.val, fs);
      else if (t.type === 'box') w += Math.max(fs * 1.45, textW(t.val, fs) + 10) + 4;
      else w += fs * 1.55 + 4;
    }
    return w;
  }
  function renderInline(str, x, y, fs, align) {
    const toks = tokenizeInline(str);
    const totalW = measureInline(str, fs);
    let cx = align === 'center' ? x - totalW / 2 : (align === 'right' ? x - totalW : x);
    let s = '';
    for (const t of toks) {
      if (t.type === 'text') {
        const tw = textW(t.val, fs);
        s += txt(t.val, cx + tw / 2, y, fs);
        cx += tw;
      } else if (t.type === 'box') {
        const bw = Math.max(fs * 1.45, textW(t.val, fs) + 10);
        const bh = fs * 1.45;
        s += `<rect x="${(cx + 2).toFixed(1)}" y="${(y - bh / 2).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`;
        if (t.val.trim()) s += txt(t.val, cx + 2 + bw / 2, y, fs);
        cx += bw + 4;
      } else {
        const r = fs * 0.72;
        s += `<circle cx="${(cx + 2 + r).toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`;
        if (t.val !== '○') s += txt(t.val, cx + 2 + r, y, fs);
        cx += r * 2 + 4;
      }
    }
    return s;
  }
  function wrapSvg(w, h, body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#fff"/>${body}</svg>`;
  }

  const fs = 18;
  if (input.mode === 'box') {
    const lines = input.lines || [];
    const cols = input.cols || 1;
    const boxed = input.boxed !== false;
    const rows = Math.ceil(lines.length / cols);
    let maxCellW = 0;
    for (const ln of lines) maxCellW = Math.max(maxCellW, measureInline(ln, fs));
    const padX = 20, gapX = 20, rowH = 36;
    const colW = maxCellW + (cols > 1 ? gapX : 0);
    let boxW = Math.max(220, cols * colW + padX * 2 - (cols > 1 ? gapX : 0));
    const below = input.belowLines || [];
    for (const bl of below) boxW = Math.max(boxW, measureInline(bl, fs) + 32);
    boxW = Math.min(392, boxW);
    const W = Math.min(420, Math.max(340, Math.ceil(boxW + 28)));
    const bx = (W - boxW) / 2;
    let y = input.title ? 26 : 16;
    let s = '';
    const boxH = rows * rowH + 22;
    if (boxed) {
      const fill = input.tint && PAL[input.tint] ? PAL[input.tint][0] : '#fff';
      const op = input.tint ? ' fill-opacity="0.35"' : '';
      const rx = input.rounded ? 12 : 4;
      const stroke = input.tint && PAL[input.tint] ? PAL[input.tint][2] : INK;
      s += `<rect x="${bx.toFixed(1)}" y="${y}" width="${boxW.toFixed(1)}" height="${boxH}" rx="${rx}" fill="${fill}"${op} stroke="${stroke}" stroke-width="2"/>`;
    }
    if (input.title) {
      const tw = textW(input.title, 16) + 16;
      s += `<rect x="${(W - tw) / 2}" y="${y - 12}" width="${tw}" height="24" rx="10" fill="#eef1f6" stroke="${INK}" stroke-width="1.6"/>`;
      s += txt(input.title, W / 2, y, 16);
    }
    const align = input.align || (cols === 1 && lines.length <= 2 ? 'center' : 'left');
    for (let i = 0; i < lines.length; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const cy = y + 11 + r * rowH + rowH / 2;
      if (cols === 1 && align === 'center') {
        s += renderInline(lines[i], W / 2, cy, fs, 'center');
      } else {
        const lx = bx + padX + c * colW;
        s += renderInline(lines[i], lx, cy, fs, 'left');
      }
    }
    y += boxH;
    if (below.length) {
      y += 14;
      for (const bl of below) {
        s += renderInline(bl, W / 2, y + 14, fs, 'center');
        y += 32;
      }
    }
    return wrapSvg(W, y + 14, s);
  }
  if (input.mode === 'compare') {
    const W = 400, H = 90;
    const bw = 135, bh = 52, cy = H / 2;
    let s = '';
    s += `<rect x="20" y="${cy - bh / 2}" width="${bw}" height="${bh}" rx="10" fill="#eef2ff" stroke="${INK}" stroke-width="2"/>`;
    s += renderInline(input.left, 20 + bw / 2, cy, fs, 'center');
    s += `<circle cx="${W / 2}" cy="${cy}" r="18" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
    if (input.circleLabel) s += txt(input.circleLabel, W / 2, cy, fs);
    s += `<rect x="${W - 20 - bw}" y="${cy - bh / 2}" width="${bw}" height="${bh}" rx="10" fill="#eef2ff" stroke="${INK}" stroke-width="2"/>`;
    s += renderInline(input.right, W - 20 - bw / 2, cy, fs, 'center');
    return wrapSvg(W, H, s);
  }
  if (input.mode === 'cards') {
    const cards = input.cards || [];
    const cw = 54, ch = 68, gap = 18;
    const totalW = cards.length * cw + (cards.length - 1) * gap;
    const W = Math.min(420, Math.max(360, totalW + 48)), H = 104;
    const sx = (W - totalW) / 2, y = (H - ch) / 2;
    let s = '';
    for (let i = 0; i < cards.length; i++) {
      const cname = (input.colors && input.colors[i]) || PAL_KEYS[i % PAL_KEYS.length];
      const [lt, base] = PAL[cname] || PAL['노랑'];
      const x = sx + i * (cw + gap);
      s += `<ellipse cx="${x + cw / 2}" cy="${y + ch + 5}" rx="${cw * 0.42}" ry="4" fill="#000" opacity=".08"/>`;
      s += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="8" fill="${lt}" stroke="${INK}" stroke-width="${SW}"/>`;
      s += `<rect x="${x + 5}" y="${y + 5}" width="${cw - 10}" height="${ch - 10}" rx="5" fill="#fff" stroke="${base}" stroke-width="1.5"/>`;
      s += txt(cards[i], x + cw / 2, y + ch / 2, 22);
    }
    return wrapSvg(W, H, s);
  }
  if (input.mode === 'table') {
    const headers = input.headers || null;
    const rows = input.rows || [];
    const cols = headers ? headers.length : (rows[0] ? rows[0].length : 1);
    const cellFs = 17;
    const colWidths = [];
    for (let c = 0; c < cols; c++) {
      let maxW = 46;
      if (headers && headers[c] !== undefined) {
        maxW = Math.max(maxW, measureInline(String(headers[c]), cellFs) + 20);
      }
      for (let r = 0; r < rows.length; r++) {
        if (rows[r] && rows[r][c] !== undefined) {
          maxW = Math.max(maxW, measureInline(String(rows[r][c]), cellFs) + 20);
        }
      }
      colWidths.push(maxW);
    }
    let sumW = colWidths.reduce((a, b) => a + b, 0);
    const targetInnerW = Math.min(388, Math.max(328, sumW));
    const scale = targetInnerW / sumW;
    for (let c = 0; c < cols; c++) colWidths[c] = colWidths[c] * scale;
    const colX = [16];
    for (let c = 0; c < cols; c++) colX.push(colX[c] + colWidths[c]);
    const W = Math.min(420, Math.round(targetInnerW + 32));
    const rowH = 38;
    const totalRows = (headers ? 1 : 0) + rows.length;
    const H = totalRows * rowH + 28;
    const x0 = 16, y0 = 14;
    let s = '';
    const hc = (input.headerColor && PAL[input.headerColor]) ? PAL[input.headerColor][0] : '#e9eef6';
    let ry = y0;
    if (headers) {
      s += `<rect x="${x0}" y="${ry}" width="${targetInnerW.toFixed(1)}" height="${rowH}" fill="${hc}"/>`;
      for (let c = 0; c < cols; c++) {
        const cx = colX[c], cw = colWidths[c];
        s += `<rect x="${cx.toFixed(1)}" y="${ry}" width="${cw.toFixed(1)}" height="${rowH}" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
        s += renderInline(String(headers[c]), cx + cw / 2, ry + rowH / 2, cellFs, 'center');
      }
      ry += rowH;
    }
    for (let r = 0; r < rows.length; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = colX[c], cw = colWidths[c];
        const isLH = input.leftHeader && c === 0;
        const fill = isLH ? hc : '#fff';
        s += `<rect x="${cx.toFixed(1)}" y="${ry}" width="${cw.toFixed(1)}" height="${rowH}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
        const val = String(rows[r][c]);
        s += renderInline(val, cx + cw / 2, ry + rowH / 2, cellFs, 'center');
      }
      ry += rowH;
    }
    return wrapSvg(W, H, s);
  }
  if (input.mode === 'match') {
    const left = input.left || [], right = input.right || [];
    const n = Math.max(left.length, right.length);
    const W = 400, rowH = 58, H = n * rowH + 24;
    const bw = 110, bh = 38;
    let s = '';
    for (let i = 0; i < left.length; i++) {
      const cy = 12 + i * rowH + rowH / 2;
      s += txt(left[i].label, 24, cy, 17);
      s += `<rect x="44" y="${cy - bh / 2}" width="${bw}" height="${bh}" rx="6" fill="#eef6ff" stroke="${INK}" stroke-width="1.8"/>`;
      s += txt(left[i].text, 44 + bw / 2, cy, 17);
      s += `<circle cx="${44 + bw + 14}" cy="${cy}" r="4" fill="${INK}"/>`;
    }
    for (let i = 0; i < right.length; i++) {
      const cy = 12 + i * rowH + rowH / 2;
      s += `<circle cx="${W - 44 - bw - 14}" cy="${cy}" r="4" fill="${INK}"/>`;
      s += txt(right[i].label, W - 44 - bw - 32, cy, 17);
      s += `<rect x="${W - 44 - bw}" y="${cy - bh / 2}" width="${bw}" height="${bh}" rx="6" fill="#f2faee" stroke="${INK}" stroke-width="1.8"/>`;
      s += txt(right[i].text, W - 44 - bw / 2, cy, 17);
    }
    return wrapSvg(W, H, s);
  }
  throw new Error('unknown mode: ' + input.mode);
}

function drawLadderE160HFix2(input) {
  if (!input || !input.steps) throw new Error('steps required');
  const INK = '#2e2f3e';
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  function txt(t, x, y, fs, opt) {
    const o = opt || {};
    const size = Math.max(15, fs || 17);
    const fill = o.fill || INK;
    const anchor = o.anchor || 'middle';
    return `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${size}" font-weight="bold" fill="${fill}" text-anchor="${anchor}" dominant-baseline="central">${esc(t)}</text>`;
  }
  function charW(ch, fs) {
    if (/[\uAC00-\uD7A3]/.test(ch)) return fs * 0.95;
    if (ch === ' ') return fs * 0.35;
    return fs * 0.62;
  }
  function textW(str, fs) {
    let w = 0;
    for (const ch of String(str)) w += charW(ch, fs);
    return w;
  }
  function tokenizeInline(str) {
    const s = String(str);
    const re = /(\[[^\]]*\]|\([○㉠㉡㉢㉣]\))/g;
    const out = [];
    let idx = 0, m;
    while ((m = re.exec(s)) !== null) {
      if (m.index > idx) out.push({ type: 'text', val: s.slice(idx, m.index) });
      const tok = m[0];
      if (tok[0] === '[') out.push({ type: 'box', val: tok.slice(1, -1) });
      else out.push({ type: 'circle', val: tok.slice(1, -1) });
      idx = re.lastIndex;
    }
    if (idx < s.length) out.push({ type: 'text', val: s.slice(idx) });
    return out;
  }
  function measureInline(str, fs) {
    const toks = tokenizeInline(str);
    let w = 0;
    for (const t of toks) {
      if (t.type === 'text') w += textW(t.val, fs);
      else if (t.type === 'box') w += Math.max(fs * 1.4, textW(t.val, fs) + 10) + 4;
      else w += fs * 1.5 + 4;
    }
    return w;
  }
  function renderInline(str, x, y, fs, align) {
    const toks = tokenizeInline(str);
    const totalW = measureInline(str, fs);
    let cx = align === 'center' ? x - totalW / 2 : (align === 'right' ? x - totalW : x);
    let s = '';
    for (const t of toks) {
      if (t.type === 'text') {
        const tw = textW(t.val, fs);
        s += txt(t.val, cx + tw / 2, y, fs);
        cx += tw;
      } else if (t.type === 'box') {
        const bw = Math.max(fs * 1.4, textW(t.val, fs) + 10);
        const bh = fs * 1.4;
        s += `<rect x="${(cx + 2).toFixed(1)}" y="${(y - bh / 2).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`;
        if (t.val.trim()) s += txt(t.val, cx + 2 + bw / 2, y, fs);
        cx += bw + 4;
      } else {
        const r = fs * 0.7;
        s += `<circle cx="${(cx + 2 + r).toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`;
        if (t.val !== '○') s += txt(t.val, cx + 2 + r, y, fs);
        cx += r * 2 + 4;
      }
    }
    return s;
  }
  function wrapFooterLines(footer, maxLineW, fs) {
    if (!footer || !footer.length) return [];
    const out = [];
    for (const raw of footer) {
      const ln = String(raw).trim();
      if (measureInline(ln, fs) <= maxLineW) {
        out.push(ln);
        continue;
      }
      if (ln.includes(':')) {
        const idx = ln.indexOf(':');
        const p1 = ln.slice(0, idx + 1).trim();
        const p2 = ln.slice(idx + 1).trim();
        if (measureInline(p1, fs) <= maxLineW && measureInline(p2, fs) <= maxLineW) {
          out.push(p1, p2);
          continue;
        }
      }
      if (ln.includes(' = ')) {
        const eqIdx = ln.lastIndexOf(' = ');
        const p1 = ln.slice(0, eqIdx).trim();
        const p2 = '= ' + ln.slice(eqIdx + 3).trim();
        out.push(p1, p2);
        continue;
      }
      out.push(ln);
    }
    return out;
  }
  function wrapSvg(w, h, body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#fff"/>${body}</svg>`;
  }

  function buildLadderPart(steps, bottom, footer, fs, maxContentW, compact = false) {
    const cols = steps[0].nums.length;
    const colW = compact ? 38 : 46;
    const dW = compact ? 36 : 44;
    const rowH = compact ? 32 : 34;
    const ladderW = dW + cols * colW + (compact ? 12 : 18);
    const fFs = Math.max(15, fs - 1);
    const wrappedFooter = wrapFooterLines(footer, maxContentW, fFs);
    let maxFooterW = 0;
    for (const fl of wrappedFooter) maxFooterW = Math.max(maxFooterW, measureInline(fl, fFs));
    const totalW = Math.max(ladderW, Math.ceil(maxFooterW));
    const ladderOx = (totalW - ladderW) / 2;

    let s = '';
    let y = 0;
    for (let i = 0; i < steps.length; i++) {
      const st = steps[i];
      const cy = y + rowH / 2;
      const dStr = String(st.d ?? '');
      if (dStr === '' || dStr.startsWith('[')) {
        const inner = dStr.startsWith('[') ? dStr.slice(1, -1) : '';
        s += `<rect x="${ladderOx + 4}" y="${cy - 13}" width="26" height="26" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`;
        if (inner) s += txt(inner, ladderOx + 17, cy, fs);
      } else {
        s += txt(dStr, ladderOx + 17, cy, fs);
      }
      const lx = ladderOx + dW;
      const rx = lx + cols * colW + (compact ? 8 : 12);
      s += `<path d="M${lx + 4},${y + 3} Q${lx + 10},${cy} ${lx + 2},${y + rowH}" fill="none" stroke="${INK}" stroke-width="2"/>`;
      s += `<line x1="${lx + 2}" y1="${y + rowH}" x2="${rx}" y2="${y + rowH}" stroke="${INK}" stroke-width="2"/>`;
      for (let c = 0; c < cols; c++) {
        const val = String(st.nums[c]);
        const cx = lx + (compact ? 10 : 14) + c * colW + colW / 2;
        if (val.startsWith('[')) {
          const inner = val.slice(1, -1);
          s += `<rect x="${cx - 13}" y="${cy - 13}" width="26" height="26" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`;
          if (inner) s += txt(inner, cx, cy, fs);
        } else {
          s += txt(val, cx, cy, fs);
        }
      }
      y += rowH;
    }
    if (bottom && bottom.length) {
      const cy = y + rowH / 2;
      const lx = ladderOx + dW;
      for (let c = 0; c < bottom.length; c++) {
        const val = String(bottom[c]);
        const cx = lx + (compact ? 10 : 14) + c * colW + colW / 2;
        if (val.startsWith('[')) {
          const inner = val.slice(1, -1);
          s += `<rect x="${cx - 13}" y="${cy - 13}" width="26" height="26" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`;
          if (inner) s += txt(inner, cx, cy, fs);
        } else {
          s += txt(val, cx, cy, fs);
        }
      }
      y += rowH;
    }
    if (wrappedFooter.length) {
      y += 10;
      const fRowH = 30;
      for (const ln of wrappedFooter) {
        s += renderInline(ln, totalW / 2, y + fRowH / 2, fFs, 'center');
        y += fRowH;
      }
    }
    return { svg: s, w: totalW, h: y };
  }

  const fs = 17;
  if (input.example) {
    const ex = buildLadderPart(input.example.steps, input.example.bottom, input.example.footer, 16, 176, true);
    const main = buildLadderPart(input.steps, input.bottom, input.footer, 16, 176, true);
    const pad = 12;
    const exBoxW = ex.w + pad * 2;
    const exBoxH = ex.h + 32;
    const totalNeeded = exBoxW + main.w + 36;
    if (totalNeeded <= 420) {
      const W = Math.min(420, Math.max(360, totalNeeded));
      const H = Math.max(exBoxH + 28, main.h + 36);
      const startX = (W - (exBoxW + 16 + main.w)) / 2;
      let s = `<rect x="${startX}" y="18" width="${exBoxW}" height="${exBoxH}" rx="10" fill="#f8f9fc" stroke="${INK}" stroke-width="1.8"/>`;
      const title = input.example.title || '보기';
      s += `<rect x="${startX + exBoxW / 2 - 26}" y="7" width="52" height="22" rx="10" fill="#6b7280"/>`;
      s += txt(title, startX + exBoxW / 2, 18, 15, { fill: '#fff' });
      s += `<g transform="translate(${startX + pad}, 36)">${ex.svg}</g>`;
      const mx = startX + exBoxW + 16;
      const my = Math.max(20, 18 + (exBoxH - main.h) / 2);
      s += `<g transform="translate(${mx}, ${my})">${main.svg}</g>`;
      return wrapSvg(W, H, s);
    } else {
      const exFull = buildLadderPart(input.example.steps, input.example.bottom, input.example.footer, fs, 360, false);
      const mainFull = buildLadderPart(input.steps, input.bottom, input.footer, fs, 360, false);
      const boxW = Math.min(396, Math.max(exFull.w + 28, mainFull.w + 28, 280));
      const W = Math.min(420, Math.max(360, boxW + 24));
      const bx = (W - boxW) / 2;
      const exH = exFull.h + 34;
      let s = `<rect x="${bx}" y="18" width="${boxW}" height="${exH}" rx="10" fill="#f8f9fc" stroke="${INK}" stroke-width="1.8"/>`;
      const title = input.example.title || '보기';
      s += `<rect x="${W / 2 - 26}" y="7" width="52" height="22" rx="10" fill="#6b7280"/>`;
      s += txt(title, W / 2, 18, 15, { fill: '#fff' });
      s += `<g transform="translate(${(W - exFull.w) / 2}, 36)">${exFull.svg}</g>`;
      const my = 18 + exH + 16;
      s += `<g transform="translate(${(W - mainFull.w) / 2}, ${my})">${mainFull.svg}</g>`;
      return wrapSvg(W, my + mainFull.h + 16, s);
    }
  }

  const main = buildLadderPart(input.steps, input.bottom, input.footer, fs, 368, false);
  const padX = 18, padY = 14;
  const boxW = Math.min(396, main.w + padX * 2);
  const boxH = main.h + padY * 2;
  const W = Math.min(420, Math.max(340, boxW + 24));
  const H = boxH + 24;
  const bx = (W - boxW) / 2, by = 12;
  const ox = (W - main.w) / 2, oy = by + padY;
  let s = '';
  if (input.boxed) {
    s += `<rect x="${bx}" y="${by}" width="${boxW}" height="${boxH}" rx="6" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
  }
  s += `<g transform="translate(${ox}, ${oy})">${main.svg}</g>`;
  return wrapSvg(W, H, s);
}

function drawPlaceBlanksE505aFix2(input) {
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const num = esc(input.num);
  const items = input.items || [];
  const W = 340;
  const isSingleRowTwo = items.length === 2 && items[0].place.length <= 4 && items[1].place.length <= 4;
  const H_SVG = isSingleRowTwo ? 56 : Math.max(64, items.length * 42 + 18);
  let svg = `<svg viewBox="0 0 ${W} ${H_SVG}" width="${W}" height="${H_SVG}" xmlns="http://www.w3.org/2000/svg">`;

  function drawArrow(x, y) {
    return `<path d="M ${x} ${y - 3} L ${x + 10} ${y - 3} L ${x + 10} ${y - 8} L ${x + 20} ${y} L ${x + 10} ${y + 8} L ${x + 10} ${y + 3} L ${x} ${y + 3} Z" fill="#ED764B"/>`;
  }

  function drawBox(x, y, w, h, label) {
    let r = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
    if (label && label !== '□') {
      r += `<text x="${x + w / 2}" y="${y + h / 2 + 6}" text-anchor="middle" font-size="16" font-weight="bold" fill="#E2553A" font-family="sans-serif">${esc(label)}</text>`;
    }
    return r;
  }

  if (isSingleRowTwo) {
    const cy = 28;
    svg += `<text x="12" y="${cy + 6}" font-size="17" font-weight="bold" fill="#1B3A5B" font-family="sans-serif">${num}</text>`;
    svg += drawArrow(54, cy);
    svg += `<text x="82" y="${cy + 6}" font-size="15" fill="#1B3A5B" font-family="sans-serif">${esc(items[0].place)}:</text>`;
    svg += drawBox(148, cy - 15, 50, 30, items[0].blank);
    svg += `<text x="202" y="${cy + 6}" font-size="15" fill="#1B3A5B" font-family="sans-serif">, ${esc(items[1].place)}:</text>`;
    svg += drawBox(278, cy - 15, 50, 30, items[1].blank);
  } else {
    const numY = H_SVG / 2;
    svg += `<text x="16" y="${numY + 6}" font-size="18" font-weight="bold" fill="#1B3A5B" font-family="sans-serif">${num}</text>`;
    svg += drawArrow(76, numY);
    for (let i = 0; i < items.length; i++) {
      const ry = 28 + i * 40;
      const pText = esc(items[i].place) + ':';
      svg += `<text x="112" y="${ry + 6}" font-size="16" fill="#1B3A5B" font-family="sans-serif">${pText}</text>`;
      const boxX = items[i].place.length > 4 ? 225 : 185;
      svg += drawBox(boxX, ry - 15, 64, 30, items[i].blank);
      if (i < items.length - 1) {
        svg += `<text x="${boxX + 70}" y="${ry + 8}" font-size="16" fill="#1B3A5B" font-family="sans-serif">,</text>`;
      }
    }
  }

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = { drawFunnelMachinee202dFix2, drawChuteDecE405DFix2, drawLongDivE94HFix2, drawStepEqe404aFix2, drawFracBoxE134HFix2, drawGridAdd10e405aFix2, drawDecVertE143HFix2, drawDivMachineE120HFix2, drawPairPillE401AFix2, drawBigNumFlowE110HFix2, drawVertCalcE117HFix2, drawAngleBasicE114HFix2, drawDivBoxE160HFix2, drawLadderE160HFix2, drawPlaceBlanksE505aFix2 };

Object.assign(WS,NEW_TOOLS);}
{
function drawDivModelE92HFix3(input) {
  if (!input || !input.mode) throw new Error('mode required');
  const INK92 = '#2e2f3e';
  const PAL92 = {
    '빨강': ['#ff8a8a', '#f05454', '#c23434'],
    '주황': ['#ffc27a', '#ff9933', '#d9741a'],
    '노랑': ['#fff09a', '#ffd43b', '#d9ab12'],
    '초록': ['#a6e3a1', '#5cc46a', '#3a9a4a'],
    '파랑': ['#9cc8ff', '#4d94f0', '#2f6fc4'],
    '보라': ['#d2b0ff', '#a070e8', '#7a4fc0'],
    '분홍': ['#ffc2dc', '#ff85b8', '#d95f92'],
  };
  const palB = PAL92['파랑'], palR = PAL92['빨강'];
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const txt = (t, x, y, fs = 17, anchor = 'middle') =>
    `<text x="${Number(x).toFixed(1)}" y="${Number(y).toFixed(1)}" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="${INK92}" text-anchor="${anchor}" dominant-baseline="central">${esc(t)}</text>`;

  function svg92(w, h, body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#ffffff"/>${body}</svg>`;
  }

  function charW92(ch, fs) {
    if (ch === ' ') return fs * 0.34;
    if (/[가-힣ㄱ-ㅎㅏ-ㅣ㉠-㉣①-⑤■▲●○]/.test(ch)) return fs * 0.96;
    return fs * 0.58;
  }

  function textW92(s, fs) {
    let w = 0;
    for (const ch of String(s)) w += charW92(ch, fs);
    return w;
  }

  function richLine92(str, x, cy, fs, align) {
    const toks = [];
    const re = /\[([^\]]+)\]/g;
    let last = 0, m;
    while ((m = re.exec(str)) !== null) {
      if (m.index > last) toks.push({ t: 'txt', v: str.slice(last, m.index) });
      toks.push({ t: 'box', v: m[1] });
      last = re.lastIndex;
    }
    if (last < str.length) toks.push({ t: 'txt', v: str.slice(last) });
    const boxH = fs * 1.55;
    let totalW = 0;
    for (const tk of toks) {
      tk.w = tk.t === 'box' ? Math.max(fs * 1.65, textW92(tk.v, fs) + 12) : textW92(tk.v, fs);
      totalW += tk.w;
    }
    let cur = align === 'left' ? x : x - totalW / 2;
    let out = '';
    for (const tk of toks) {
      if (tk.t === 'box') {
        out += `<rect x="${(cur + 1).toFixed(1)}" y="${(cy - boxH / 2).toFixed(1)}" width="${(tk.w - 2).toFixed(1)}" height="${boxH.toFixed(1)}" rx="3" fill="#ffffff" stroke="${INK92}" stroke-width="1.5"/>`;
        if (tk.v !== '□') out += txt(tk.v, cur + tk.w / 2, cy, fs);
      } else if (tk.v.trim()) {
        out += txt(tk.v, cur + tk.w / 2, cy, fs);
      }
      cur += tk.w;
    }
    return out;
  }

  function cube92(x, y, s, pal) {
    const d = s * 0.42;
    return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${(x + d).toFixed(1)},${(y - d).toFixed(1)} ${(x + s + d).toFixed(1)},${(y - d).toFixed(1)} ${(x + s).toFixed(1)},${y.toFixed(1)}" fill="${pal[0]}" stroke="${INK92}" stroke-width="1"/>`
      + `<polygon points="${(x + s).toFixed(1)},${y.toFixed(1)} ${(x + s + d).toFixed(1)},${(y - d).toFixed(1)} ${(x + s + d).toFixed(1)},${(y + s - d).toFixed(1)} ${(x + s).toFixed(1)},${(y + s).toFixed(1)}" fill="${pal[2]}" stroke="${INK92}" stroke-width="1"/>`
      + `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" fill="${pal[1]}" stroke="${INK92}" stroke-width="1"/>`;
  }

  function tenRod92(x, y, s, pal) {
    let out = '';
    for (let i = 9; i >= 0; i--) out += cube92(x, y + i * s, s, pal);
    return out;
  }

  function hundredFlat92(x, y, s, pal) {
    const w = s * 10, d = s * 0.65;
    let out = `<polygon points="${x},${y} ${x + d},${y - d} ${x + w + d},${y - d} ${x + w},${y}" fill="${pal[0]}" stroke="${INK92}" stroke-width="1.2"/>`
      + `<polygon points="${x + w},${y} ${x + w + d},${y - d} ${x + w + d},${y + w - d} ${x + w},${y + w}" fill="${pal[2]}" stroke="${INK92}" stroke-width="1.2"/>`
      + `<rect x="${x}" y="${y}" width="${w}" height="${w}" fill="${pal[1]}" stroke="${INK92}" stroke-width="1.2"/>`;
    for (let i = 1; i < 10; i++) {
      out += `<line x1="${x + i * s}" y1="${y}" x2="${x + i * s}" y2="${y + w}" stroke="${INK92}" stroke-width="0.6"/>`
        + `<line x1="${x}" y1="${y + i * s}" x2="${x + w}" y2="${y + i * s}" stroke="${INK92}" stroke-width="0.6"/>`;
    }
    return out;
  }

  function miniItem92(kind, cx, cy, r, color) {
    const pal = PAL92[color] || PAL92['파랑'];
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${pal[1]}" stroke="${INK92}" stroke-width="1.4"/>`
      + `<circle cx="${cx - r * 0.3}" cy="${cy - r * 0.3}" r="${r * 0.25}" fill="#fff" opacity="0.6"/>`;
  }

  if (input.mode === 'base10Split') {
    const { h = 0, t = 0, o = 0, groups = 2, qT = 0, qO = 0, rem = 0, eq = '' } = input;
    const W = 420, s = 8;
    const outerX = 14, outerW = 392;
    let out = `<rect x="${outerX}" y="12" width="${outerW}" height="106" rx="12" fill="#fff" stroke="#888" stroke-width="1.8"/>`;
    const flatW = h > 0 ? h * 90 : 0;
    const rodStepTop = t > 12 ? 20 : 23;
    const rodW = t * rodStepTop;
    const oneW = o > 0 ? 22 : 0;
    let curX = W / 2 - (flatW + rodW + oneW) / 2;
    for (let i = 0; i < h; i++) { out += hundredFlat92(curX, 24, 7.5, palB); curX += 90; }
    for (let i = 0; i < t; i++) { out += tenRod92(curX, 24, s, palB); curX += rodStepTop; }
    for (let i = 0; i < o; i++) { out += cube92(curX + 4, 92 - i * 14, 9, h ? palB : palR); }

    out += `<path d="M204,124 L216,124 L216,134 L222,134 L210,146 L198,134 L204,134 Z" fill="#fff" stroke="#b85a7a" stroke-width="1.6"/>`;

    const useGrid = groups === 3 && qT >= 4;
    let eqY = 290;
    if (useGrid) {
      const bw = 186, bh = 114, gx0 = 20, gy0 = 154;
      const pos = [[gx0, gy0], [gx0 + bw + 8, gy0], [gx0, gy0 + bh + 8]];
      pos.forEach(([bx, by]) => {
        out += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="6" fill="#fff" stroke="#999" stroke-width="1.5"/>`;
        const rx0 = bx + (bw - qT * 21) / 2;
        for (let i = 0; i < qT; i++) out += tenRod92(rx0 + i * 21, by + 12, 7.2, palB);
        const ox0 = bx + (bw - qO * 16) / 2;
        for (let i = 0; i < qO; i++) out += cube92(ox0 + i * 16, by + 95, 9, palB);
      });
      const rx = gx0 + bw + 8 + bw / 2 - rem * 10, ry = gy0 + bh + 8 + bh / 2;
      for (let i = 0; i < rem; i++) out += cube92(rx + i * 20, ry, 10, palB);
      eqY = gy0 + bh * 2 + 40;
    } else {
      const outerH = 112, gy0 = 154;
      out += `<rect x="${outerX}" y="${gy0}" width="${outerW}" height="${outerH}" rx="12" fill="#fff" stroke="#888" stroke-width="1.8"/>`;
      const padIn = 12;
      const remSpace = rem > 0 ? 24 : 0;
      const availW = outerW - padIn * 2 - remSpace;
      const gap = groups <= 2 ? 14 : (groups === 3 ? 10 : 8);
      const maxBw = groups === 2 ? 172 : (groups === 3 ? 114 : (groups === 4 ? 84 : 66));
      const bw = Math.min(maxBw, Math.floor((availW - (groups - 1) * gap) / groups));
      const totalGroupsW = groups * bw + (groups - 1) * gap + remSpace;
      const startX = outerX + (outerW - totalGroupsW) / 2;

      for (let g = 0; g < groups; g++) {
        const bx = startX + g * (bw + gap);
        out += `<rect x="${bx.toFixed(1)}" y="${gy0 + 8}" width="${bw.toFixed(1)}" height="${outerH - 16}" rx="10" fill="#fff" stroke="#d44d7a" stroke-width="1.8"/>`;
        const rodS = bw < 75 ? 6.8 : 7.4;
        const rodStep = qT > 1 ? Math.min(20, (bw - 18 - (qO > 0 ? 16 : 0)) / Math.max(1, qT)) : 20;
        const oneCols = Math.ceil(qO / 5);
        const innerW = qT * rodStep + (qO > 0 ? oneCols * 13 + 4 : 0);
        let ix = bx + (bw - innerW) / 2;
        for (let i = 0; i < qT; i++) {
          out += tenRod92(ix + (rodStep - rodS * 1.4) / 2, gy0 + 18, rodS, palB);
          ix += rodStep;
        }
        for (let i = 0; i < qO; i++) {
          const col = Math.floor(i / 5), row = i % 5;
          out += cube92(ix + 2 + col * 13, gy0 + 86 - row * 14, 8.2, h || rem === 0 ? palB : palR);
        }
      }
      for (let i = 0; i < rem; i++) {
        out += cube92(startX + groups * (bw + gap) + 6, gy0 + 86 - i * 15, 9, palR);
      }
      eqY = gy0 + outerH + 34;
    }
    if (eq) out += richLine92(eq, W / 2, eqY, 19, 'center');
    return svg92(W, eqY + 26, out);
  }

  if (input.mode === 'itemGroupsRem') {
    const { kind = '구슬', color = '파랑', total, perGroup, groups, rem = 0, twoStage = false, eq = '' } = input;
    const W = 420;
    let out = '', eqY = 175;
    if (twoStage) {
      const drawStage = (ox, drawBoxes) => {
        out += `<rect x="${ox}" y="14" width="180" height="122" rx="12" fill="#fff" stroke="#888" stroke-width="1.8"/>`;
        const dx = 31, dy = 34, sx = ox + 26, sy = 40;
        if (drawBoxes) {
          for (let g = 0; g < groups; g++) {
            const row = Math.floor(g / 2), col = g % 2;
            const gx = ox + 12 + col * 82, gy = 26 + row * 48;
            out += `<rect x="${gx}" y="${gy}" width="76" height="36" rx="8" fill="#fff" stroke="#d44d7a" stroke-width="1.8"/>`;
            for (let k = 0; k < perGroup; k++) out += miniItem92(kind, gx + 15 + k * 23, gy + 18, 9, color);
          }
          for (let k = 0; k < rem; k++) {
            out += miniItem92(kind, ox + 15 + k * 23, 120, 9, color);
          }
        } else {
          for (let i = 0; i < total; i++) {
            const r = Math.floor(i / 5), c = i % 5;
            out += miniItem92(kind, sx + c * dx, sy + r * dy, 9.5, color);
          }
        }
      };
      drawStage(12, false);
      out += `<path d="M198,70 L212,70 L212,64 L224,75 L212,86 L212,80 L198,80 Z" fill="#fff" stroke="#b85a7a" stroke-width="1.6"/>`;
      drawStage(228, true);
      eqY = 168;
    } else {
      const bw = perGroup > 4 ? 72 : 54, gap = 12;
      const startX = 24;
      for (let g = 0; g < groups; g++) {
        const bx = startX + g * (bw + gap);
        out += `<rect x="${bx}" y="14" width="${bw}" height="122" rx="10" fill="#fff" stroke="#888" stroke-width="1.6"/>`;
        for (let k = 0; k < perGroup; k++) {
          const col = perGroup > 4 ? k % 2 : 0, row = perGroup > 4 ? Math.floor(k / 2) : k;
          const cx = perGroup > 4 ? bx + 20 + col * 30 : bx + bw / 2;
          const cy = 34 + row * (perGroup > 4 ? 36 : 28);
          out += miniItem92(kind, cx, cy, 10.5, color);
        }
      }
      const remX = startX + groups * (bw + gap) + 16;
      for (let k = 0; k < rem; k++) {
        const col = k % 2, row = Math.floor(k / 2);
        out += miniItem92(kind, remX + col * 30, 34 + row * 36, 10.5, color);
      }
      eqY = 166;
    }
    if (eq) out += richLine92(eq, W / 2, eqY, 19, 'center');
    return svg92(W, eqY + 26, out);
  }

  if (input.mode === 'tapeTwoWays') {
    const { total, divisor } = input;
    const W = 420, x0 = 24, tw = 372, th = 28;
    let out = '';
    out += `<path d="M${x0},46 Q210,10 ${x0 + tw},46" fill="none" stroke="${INK92}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
    out += `<rect x="170" y="16" width="80" height="22" fill="#fff"/>`;
    out += txt(`${total} cm`, 210, 27, 17);
    const segW = tw / divisor;
    for (let i = 0; i < divisor; i++) {
      out += `<rect x="${(x0 + i * segW).toFixed(1)}" y="46" width="${segW.toFixed(1)}" height="${th}" fill="#ffc7ad" stroke="${INK92}" stroke-width="1.6"/>`;
    }
    out += richLine92(`${total} cm ÷ ${divisor} = [㉠] cm`, W / 2, 102, 18, 'center');
    const y2 = 164;
    out += `<path d="M${x0},${y2} Q210,${y2 - 36} ${x0 + tw},${y2}" fill="none" stroke="${INK92}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
    out += `<rect x="170" y="${y2 - 30}" width="80" height="22" fill="#fff"/>`;
    out += txt(`${total} cm`, 210, y2 - 19, 17);
    out += `<rect x="${x0}" y="${y2}" width="64" height="${th}" fill="#ffc7ad" stroke="${INK92}" stroke-width="1.6"/>`;
    out += `<rect x="${x0 + 64}" y="${y2}" width="${tw - 128}" height="${th}" fill="#ffc7ad" stroke="${INK92}" stroke-width="1.6"/>`;
    out += `<rect x="${x0 + tw - 64}" y="${y2}" width="64" height="${th}" fill="#ffc7ad" stroke="${INK92}" stroke-width="1.6"/>`;
    out += txt('… …', 210, y2 + th / 2, 18);
    out += `<path d="M${x0},${y2 + th} Q${x0 + 32},${y2 + th + 20} ${x0 + 64},${y2 + th}" fill="none" stroke="${INK92}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
    out += txt(`${divisor} cm`, x0 + 32, y2 + th + 18, 16);
    out += richLine92(`${total} cm ÷ ${divisor} cm = [㉡] 도막`, W / 2, y2 + th + 48, 18, 'center');
    return svg92(W, y2 + th + 74, out);
  }

  throw new Error('Unknown mode: ' + input.mode);
}

function drawAngleBasicE114HFix3(inp) {
  const INK = '#2e2f3e';
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const wrap = (w, h, b) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#fff"/>${b}</svg>`;
  const pt = (cx, cy, r, d) => ({ x: cx + r * Math.cos(d * Math.PI / 180), y: cy - r * Math.sin(d * Math.PI / 180) });
  const f1 = n => n.toFixed(1);
  const txt = (t, x, y, fs = 16) => `<text x="${f1(x)}" y="${f1(y)}" font-family="sans-serif" font-size="${Math.max(15, fs)}" font-weight="bold" fill="${INK}" text-anchor="middle" dominant-baseline="central">${esc(t)}</text>`;
  const line = (x1, y1, x2, y2, w = 2.2, dash = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${INK}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const arc = (cx, cy, r, d1, d2, col = '#ff85b8', fill = false, dash = '') => {
    const p1 = pt(cx, cy, r, d1), p2 = pt(cx, cy, r, d2), lg = Math.abs(d2 - d1) > 180 ? 1 : 0, sw = d2 >= d1 ? 0 : 1;
    if (fill) return `<path d="M${f1(cx)},${f1(cy)} L${f1(p1.x)},${f1(p1.y)} A${r},${r} 0 ${lg} ${sw} ${f1(p2.x)},${f1(p2.y)} Z" fill="${col}" opacity="0.35"/>`;
    return `<path d="M${f1(p1.x)},${f1(p1.y)} A${r},${r} 0 ${lg} ${sw} ${f1(p2.x)},${f1(p2.y)}" fill="none" stroke="${col}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  };
  const rMark = (cx, cy, d1, s = 12) => {
    const p1 = pt(cx, cy, s, d1), p2 = pt(p1.x, p1.y, s, d1 + 90), p3 = pt(cx, cy, s, d1 + 90);
    return `<polyline points="${f1(p1.x)},${f1(p1.y)} ${f1(p2.x)},${f1(p2.y)} ${f1(p3.x)},${f1(p3.y)}" fill="none" stroke="${INK}" stroke-width="1.8"/>`;
  };
  const drawAng = (cx, cy, len, d1, d2, lbl, r = 24, col = '#ff85b8', lDist = 42) => {
    const p1 = pt(cx, cy, len, d1), p2 = pt(cx, cy, len, d2), mid = (d1 + d2) / 2, lp = pt(cx, cy, lDist, mid);
    return line(cx, cy, p1.x, p1.y) + line(cx, cy, p2.x, p2.y) + arc(cx, cy, r, d1, d2, col, true) + arc(cx, cy, r, d1, d2, col, false) + (lbl ? txt(lbl, lp.x, lp.y, 16) : '');
  };

  const m = inp.mode;
  if (m === 'subArc') {
    const cx = 220, cy = 175, len = 145;
    if (inp.total !== undefined) {
      const part = Number(inp.part), total = Number(inp.total);
      const rem = total - part;
      const p1 = pt(cx, cy, len, part), p2 = pt(cx, cy, len, total);

      const rPart = 26, rRem = 36, rTot = 92;
      const distPart = part < 32 ? 64 : 56;
      const distRem = rem < 32 ? 72 : 64;
      const lp1 = pt(cx, cy, distPart, part / 2);
      const lp2 = pt(cx, cy, distRem, part + rem / 2);

      // Place total label along the outer arc at an angle well away from the middle ray `part`
      let totAng;
      if (part <= total * 0.5) {
        totAng = part + rem * 0.55;
      } else {
        totAng = part * 0.45;
      }
      const lpt = pt(cx, cy, rTot + 24, totAng);
      const tickStart = pt(cx, cy, rTot, totAng);
      const tickEnd = pt(cx, cy, rTot + 9, totAng);

      let s = '';
      s += arc(cx, cy, rPart, 0, part, '#ED764B', true) + arc(cx, cy, rPart, 0, part, '#ED764B', false);
      s += arc(cx, cy, rRem, part, total, '#176E5C', true) + arc(cx, cy, rRem, part, total, '#176E5C', false);
      s += arc(cx, cy, rTot, 0, total, INK, false, '5 3');
      s += line(tickStart.x, tickStart.y, tickEnd.x, tickEnd.y, 1.6);
      s += line(cx - 150, cy, cx + 150, cy) + line(cx, cy, p1.x, p1.y) + line(cx, cy, p2.x, p2.y);
      s += txt(`${part}°`, lp1.x, lp1.y, 16) + txt('□°', lp2.x, lp2.y, 16) + txt(`${total}°`, lpt.x, lpt.y, 16);
      return wrap(420, 205, s);
    }
    const a1 = inp.a1, a2 = inp.a2, p1 = pt(cx, cy, len, 180 - a1), p2 = pt(cx, cy, len, 180 - a1 - a2);
    const l1 = pt(cx, cy, 62, 180 - a1 / 2), l2 = pt(cx, cy, 66, 180 - a1 - a2 / 2), l3 = pt(cx, cy, 62, (180 - a1 - a2) / 2);
    let s = line(cx - 150, cy, cx + 150, cy) + line(cx, cy, p1.x, p1.y) + line(cx, cy, p2.x, p2.y);
    s += arc(cx, cy, 28, 180 - a1, 180, '#ED764B', true) + arc(cx, cy, 34, 180 - a1 - a2, 180 - a1, '#F5B653', true) + arc(cx, cy, 28, 0, 180 - a1 - a2, '#176E5C', true);
    s += txt(`${a1}°`, l1.x, l1.y, 16) + txt(`${a2}°`, l2.x, l2.y, 16) + txt('□°', l3.x, l3.y, 16);
    return wrap(420, 205, s);
  }
  if (m === 'sum') {
    const cx = 200, cy = 165, len = 130, a1 = inp.a1, a2 = inp.a2;
    const p0 = pt(cx, cy, len, 0), p1 = pt(cx, cy, len, a1), p2 = pt(cx, cy, len, a1 + a2);
    const l1 = pt(cx, cy, 48, a1 / 2), l2 = pt(cx, cy, 78, a1 + a2 / 2);
    let s = arc(cx, cy, 55, 0, a1 + a2, '#ff85b8', true) + arc(cx, cy, 28, 0, a1, '#d95f92', false) + arc(cx, cy, 38, a1, a1 + a2, '#4d94f0', false);
    s += line(cx, cy, p0.x, p0.y) + line(cx, cy, p1.x, p1.y) + line(cx, cy, p2.x, p2.y);
    s += txt(`${a1}°`, l1.x, l1.y, 16) + txt(`${a2}°`, l2.x, l2.y, 16) + txt(inp.expr, 210, 205, 18);
    return wrap(420, 230, s);
  }
  if (m === 'twoAngles') {
    let s = drawAng(70, 130, 115, 0, inp.left.deg, `${inp.left.deg}°`, 26, '#4d94f0', 52);
    s += drawAng(320, 130, 105, 180 - inp.right.deg, 180, `${inp.right.deg}°`, 24, '#f05454', 44);
    return wrap(420, 160, s);
  }
  if (m === 'cross') {
    const cx = 210, cy = 110, d = inp.deg;
    const p1 = pt(cx, cy, 95, 90 + d), p2 = pt(cx, cy, 95, 270 + d), l1 = pt(cx, cy, 48, 90 + d / 2), l2 = pt(cx, cy, 48, 360 - (90 - d) / 2);
    let s = line(cx - 120, cy, cx + 120, cy) + line(cx, cy - 95, cx, cy + 95) + line(p1.x, p1.y, p2.x, p2.y);
    s += rMark(cx, cy, 180, 14) + arc(cx, cy, 26, 90, 90 + d, '#ff85b8', true) + arc(cx, cy, 28, 270 + d, 360, '#9cc8ff', true);
    s += txt(`${d}°`, l1.x, l1.y, 16) + txt('㉠°', l2.x, l2.y, 16);
    return wrap(420, 220, s);
  }
  throw new Error('Unknown drawAngleBasicE114HFix3 mode: ' + m);
}

function drawPolyAngleE115HFix3(input) {
  const INK = '#2e2f3e';
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const wrapSvg = (w, h, body) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#fff"/>${body}</svg>`;
  const txt = (t, x, y, sz = 16) =>
    `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="sans-serif" font-size="${sz}" font-weight="bold" fill="${INK}" text-anchor="middle" dominant-baseline="central">${esc(t)}</text>`;
  const poly = (pts, fill = '#F5FBF8') => {
    const p = pts.map(q => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(' ');
    return `<polygon points="${p}" fill="${fill}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
  };
  const seg = (p, q, sw = 2.4) =>
    `<line x1="${p.x.toFixed(1)}" y1="${p.y.toFixed(1)}" x2="${q.x.toFixed(1)}" y2="${q.y.toFixed(1)}" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round"/>`;
  const rMark = (V, P, Q, sz = 14) => {
    const a1 = Math.atan2(P.y - V.y, P.x - V.x), a2 = Math.atan2(Q.y - V.y, Q.x - V.x);
    const u1 = { x: Math.cos(a1) * sz, y: Math.sin(a1) * sz }, u2 = { x: Math.cos(a2) * sz, y: Math.sin(a2) * sz };
    return `<polyline points="${(V.x + u1.x).toFixed(1)},${(V.y + u1.y).toFixed(1)} ${(V.x + u1.x + u2.x).toFixed(1)},${(V.y + u1.y + u2.y).toFixed(1)} ${(V.x + u2.x).toFixed(1)},${(V.y + u2.y).toFixed(1)}" fill="none" stroke="#ED764B" stroke-width="2"/>`;
  };
  const ang = (V, P, Q, r = 22, label = '', lr = 40, stroke = '#ED764B') => {
    let a1 = Math.atan2(P.y - V.y, P.x - V.x), a2 = Math.atan2(Q.y - V.y, Q.x - V.x);
    let diff = a2 - a1;
    while (diff <= -Math.PI) diff += 2 * Math.PI;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    const sw = diff >= 0 ? 1 : 0, mid = a1 + diff / 2;
    const x1 = V.x + r * Math.cos(a1), y1 = V.y + r * Math.sin(a1);
    const x2 = V.x + r * Math.cos(a2), y2 = V.y + r * Math.sin(a2);
    const d = `M${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 0 ${sw} ${x2.toFixed(1)},${y2.toFixed(1)}`;
    let s = `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="2"/>`;
    if (label) s += txt(label, V.x + lr * Math.cos(mid), V.y + lr * Math.sin(mid), 16);
    return s;
  };

  if (input.mode !== 'quad') throw new Error('Only mode quad is supported');

  const W = 400, H = 220;
  const angs = input.angles || [
    { val: 90, label: '' },
    { val: 90, label: '' },
    { val: 90, label: '' },
    { val: 90, label: '' }
  ];
  // angs = [TL(A), BL(B), BR(C), TR(D)]
  const degA = Number(angs[0].val);
  const degB = Number(angs[1].val);
  const degC = Number(angs[2].val);
  const rad = d => d * Math.PI / 180;

  // Compute unscaled quadrilateral with B=(0,0), C=(baseW, 0) in standard math coords (y up)
  const baseW = 200;
  const hLeft = 140;
  const Bx = 0, By = 0;
  const Cx = baseW, Cy = 0;
  const uBA = { x: Math.cos(rad(degB)), y: Math.sin(rad(degB)) };
  const uCD = { x: Math.cos(rad(180 - degC)), y: Math.sin(rad(180 - degC)) };
  // Direction from A to D: interior angle at A is degA. Vector A->B is -uBA (angle degB+180).
  // Moving clockwise/interior from A->B by -degA gives direction A->D at angle (degB + 180 - degA).
  const dirAD = { x: Math.cos(rad(degB + 180 - degA)), y: Math.sin(rad(degB + 180 - degA)) };

  let lenBA = hLeft;
  let Ax = lenBA * uBA.x, Ay = lenBA * uBA.y;
  // Solve intersection: A + t * dirAD = C + s * uCD
  const det = dirAD.x * (-uCD.y) - dirAD.y * (-uCD.x);
  let t = 150, sLen = 140;
  if (Math.abs(det) > 1e-5) {
    const dx = Cx - Ax, dy = Cy - Ay;
    t = (dx * (-uCD.y) - dy * (-uCD.x)) / det;
    sLen = (dirAD.x * dy - dirAD.y * dx) / det;
  }
  // If sLen or t is too small, adjust lenBA so both left and right sides look balanced
  if (sLen < 75 && Math.abs(det) > 1e-5) {
    lenBA = 100;
    Ax = lenBA * uBA.x; Ay = lenBA * uBA.y;
    const dx = Cx - Ax, dy = Cy - Ay;
    t = (dx * (-uCD.y) - dy * (-uCD.x)) / det;
    sLen = (dirAD.x * dy - dirAD.y * dx) / det;
  } else if (sLen > 210 && Math.abs(det) > 1e-5) {
    lenBA = 175;
    Ax = lenBA * uBA.x; Ay = lenBA * uBA.y;
    const dx = Cx - Ax, dy = Cy - Ay;
    t = (dx * (-uCD.y) - dy * (-uCD.x)) / det;
    sLen = (dirAD.x * dy - dirAD.y * dx) / det;
  }
  const Dx = Cx + sLen * uCD.x, Dy = Cy + sLen * uCD.y;

  const rawPts = [
    { x: Ax, y: -Ay },
    { x: Bx, y: -By },
    { x: Cx, y: -Cy },
    { x: Dx, y: -Dy }
  ];
  const hasExtL = Boolean(input.extLeft && String(input.extLeft).trim() !== '');
  const hasExtR = Boolean(input.extRight && String(input.extRight).trim() !== '');

  let minX = Math.min(...rawPts.map(p => p.x));
  let maxX = Math.max(...rawPts.map(p => p.x));
  const minY = Math.min(...rawPts.map(p => p.y));
  const maxY = Math.max(...rawPts.map(p => p.y));

  const targetW = (hasExtL || hasExtR) ? 240 : 280;
  const targetH = 148;
  const scale = Math.min(targetW / Math.max(1, maxX - minX), targetH / Math.max(1, maxY - minY));

  const scaledW = (maxX - minX) * scale;
  const scaledH = (maxY - minY) * scale;
  const shiftX = (W - scaledW) / 2 - minX * scale + (hasExtL ? 24 : 0) - (hasExtR ? 24 : 0);
  const shiftY = (H - scaledH) / 2 - minY * scale + 4;

  const pts = rawPts.map(p => ({
    x: p.x * scale + shiftX,
    y: p.y * scale + shiftY
  }));
  const [A, B, C, D] = pts;

  let out = poly([A, B, C, D], '#F5FBF8');

  const neighbors = [
    [D, B], // at A (TL)
    [A, C], // at B (BL)
    [B, D], // at C (BR)
    [C, A]  // at D (TR)
  ];

  for (let i = 0; i < 4; i++) {
    const info = angs[i] || {};
    const V = pts[i];
    const [P, Q] = neighbors[i];
    const isExtCorner = (i === 1 && hasExtL) || (i === 2 && hasExtR);
    if (info.right) {
      out += rMark(V, P, Q, 14);
      if (info.label && !isExtCorner) {
        out += ang(V, P, Q, 20, info.label, 38, 'none');
      }
    } else if (info.label && !isExtCorner) {
      const lblRadius = info.val < 70 ? 44 : 38;
      out += ang(V, P, Q, 22, info.label, lblRadius);
    }
  }

  if (hasExtL) {
    const extPtL = { x: B.x - 62, y: B.y };
    out += seg(B, extPtL);
    if (180 - degB === 90 && String(input.extLeft).includes('90')) {
      out += ang(B, extPtL, A, 22, input.extLeft, 42);
    } else {
      out += ang(B, extPtL, A, 22, input.extLeft, 42);
    }
  }
  if (hasExtR) {
    const extPtR = { x: C.x + 62, y: C.y };
    out += seg(C, extPtR);
    out += ang(C, D, extPtR, 22, input.extRight, 42);
  }

  return wrapSvg(W, H, out);
}

function drawStepEqe404aFix3(input) {
  const C_BORDER = '#176E5C', C_FILL = '#F5FBF8', C_TEXT = '#1B3A5B';
  const mode = input.mode, d = input.d, a = input.a, b = input.b, w1 = input.w1 || 1, w2 = input.w2 || 1, B = input.blanks || [];
  let svg = '';
  const txt = (x, y, s, sz = 16, anchor = 'middle') =>
    `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${sz}" font-weight="bold" fill="${C_TEXT}" text-anchor="${anchor}" dominant-baseline="central">${s}</text>`;
  const line = (x1, y1, x2, y2, w = 1.8) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C_TEXT}" stroke-width="${w}" stroke-linecap="round"/>`;
  const box = (cx, cy, label, bw = 24, bh = 24) => {
    const x = cx - bw / 2, y = cy - bh / 2;
    let r = `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="3" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1.6"/>`;
    if (label && label !== '□') r += txt(cx, cy, label, 15);
    return r;
  };
  const isBoxSym = v => {
    const s = String(v ?? '');
    return s === '□' || /[㉠-㉭]/.test(s);
  };
  const valOrBox = (cx, cy, v, bw = 24, bh = 24, sz = 16) => {
    const s = String(v ?? '');
    if (isBoxSym(s)) return box(cx, cy, s, bw, bh);
    return txt(cx, cy, s, sz);
  };
  const frac = (cx, cy, num, den, bw = 24, bh = 22, sz = 16) => {
    const numIsBox = isBoxSym(num);
    const halfLine = Math.max(14, bw / 2 + 2);
    let r = valOrBox(cx, cy - (numIsBox ? 15 : 13), num, bw, bh, sz);
    r += line(cx - halfLine, cy, cx + halfLine, cy);
    r += txt(cx, cy + 14, den, sz);
    return r;
  };
  const mfrac = (cx, cy, w, num, den, bw = 24, bh = 22, sz = 16) => {
    const wIsBox = isBoxSym(w);
    const halfLine = Math.max(14, bw / 2 + 2);
    const wHalf = wIsBox ? bw / 2 : 6;
    const gap = 8; // >= 6px gap between whole part and fraction bar
    const totalW = wHalf * 2 + gap + halfLine * 2;
    const leftEdge = cx - totalW / 2;
    const wCx = leftEdge + wHalf;
    const fCx = leftEdge + wHalf * 2 + gap + halfLine;
    let r = valOrBox(wCx, cy, w, bw, bh, sz);
    r += frac(fCx, cy, num, den, bw, bh, sz);
    return r;
  };
  const combFrac = (cx, cy, n1, op, n2, den, bw = 24, bh = 22) => {
    let r = valOrBox(cx - 20, cy - 15, n1, bw, bh, 16);
    r += txt(cx, cy - 15, op, 16);
    r += valOrBox(cx + 20, cy - 15, n2, bw, bh, 16);
    r += line(cx - 34, cy, cx + 34, cy);
    r += txt(cx, cy + 14, den, 16);
    return r;
  };

  if (mode === 'p9b') {
    const W = 416, H = 76, cy = 38;
    svg += mfrac(34, cy, w1, a, d, 24, 22, 16);
    svg += txt(74, cy, '+', 17);
    svg += mfrac(114, cy, w2, b, d, 24, 22, 16);
    svg += txt(154, cy, '=', 17);
    svg += frac(182, cy, w1 * d + a, d, 24, 22, 16);
    svg += txt(212, cy, '+', 17);
    svg += frac(242, cy, B[0], d, 24, 22, 16);
    svg += txt(272, cy, '=', 17);
    svg += frac(302, cy, B[1], d, 24, 22, 16);
    svg += txt(334, cy, '=', 17);
    svg += mfrac(378, cy, B[2], B[3], d, 24, 22, 16);
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${H}" fill="#ffffff"/>${svg}</svg>`;
  }
  if (mode === 'p1' || mode === 'p5a') {
    const op = mode === 'p1' ? '+' : '−';
    const W = 300, H = 74, cy = 37;
    svg += frac(34, cy, a, d);
    svg += txt(60, cy, op);
    svg += frac(86, cy, b, d);
    svg += txt(114, cy, '=');
    svg += combFrac(162, cy, B[0], op, B[1], d);
    svg += txt(210, cy, '=');
    svg += frac(240, cy, B[2], d);
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${H}" fill="#ffffff"/>${svg}</svg>`;
  }
  if (mode === 'p3') {
    const W = 360, H = 74, cy = 37;
    svg += frac(28, cy, a, d);
    svg += txt(52, cy, '+');
    svg += frac(76, cy, b, d);
    svg += txt(102, cy, '=');
    svg += combFrac(146, cy, B[0], '+', B[1], d);
    svg += txt(190, cy, '=');
    svg += frac(218, cy, B[2], d);
    svg += txt(248, cy, '=');
    svg += mfrac(296, cy, B[3], B[4], d);
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${H}" fill="#ffffff"/>${svg}</svg>`;
  }
  if (mode === 'p5b') {
    const W = 350, H = 74, cy = 37;
    svg += txt(22, cy, '1');
    svg += txt(40, cy, '−');
    svg += frac(64, cy, a, d);
    svg += txt(90, cy, '=');
    svg += frac(116, cy, B[0], d);
    svg += txt(142, cy, '−');
    svg += frac(168, cy, a, d);
    svg += txt(194, cy, '=');
    svg += combFrac(238, cy, B[1], '−', a, d);
    svg += txt(282, cy, '=');
    svg += frac(312, cy, B[2], d);
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${H}" fill="#ffffff"/>${svg}</svg>`;
  }
  if (mode === 'p7' || mode === 'p13' || mode === 'p9a') {
    const op = mode === 'p13' ? '−' : '+';
    const W = 390, H = 136, cy1 = 36, cy2 = 100;
    svg += mfrac(34, cy1, w1, a, d);
    svg += txt(72, cy1, op);
    svg += mfrac(110, cy1, w2, b, d);
    svg += txt(148, cy1, '=');
    svg += txt(166, cy1, '(');
    svg += valOrBox(184, cy1, B[0], 22, 22);
    svg += txt(204, cy1, op);
    svg += valOrBox(224, cy1, B[1], 22, 22);
    svg += txt(242, cy1, ')');
    svg += txt(258, cy1, '+');
    svg += txt(274, cy1, '(');
    svg += frac(296, cy1, B[2], d, 22, 20);
    svg += txt(322, cy1, op);
    svg += frac(348, cy1, B[3], d, 22, 20);
    svg += txt(372, cy1, ')');

    if (mode === 'p9a') {
      svg += txt(30, cy2, '=');
      svg += valOrBox(54, cy2, B[4], 22, 22);
      svg += txt(78, cy2, '+');
      svg += frac(104, cy2, B[5], d, 22, 20);
      svg += txt(132, cy2, '=');
      svg += valOrBox(156, cy2, B[6], 22, 22);
      svg += txt(180, cy2, '+');
      svg += mfrac(222, cy2, B[7], B[8], d, 22, 20);
      svg += txt(266, cy2, '=');
      svg += mfrac(312, cy2, B[9], B[10], d, 22, 20);
    } else {
      svg += txt(94, cy2, '=');
      svg += valOrBox(120, cy2, B[4], 22, 22);
      svg += txt(146, cy2, '+');
      svg += frac(174, cy2, B[5], d, 22, 20);
      svg += txt(206, cy2, '=');
      svg += mfrac(252, cy2, B[6], B[7], d, 22, 20);
    }
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${H}" fill="#ffffff"/>${svg}</svg>`;
  }
  return `<svg viewBox="0 0 100 40" width="100" height="40" xmlns="http://www.w3.org/2000/svg"></svg>`;
}

function drawThreeFracArce506dFix3(input) {
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function parseToken(str) {
    const s = String(str).trim();
    let hasMul = false;
    let body = s;
    if (body.startsWith('×')) {
      hasMul = true;
      body = body.slice(1).trim();
    }
    const mMatch = body.match(/^M\((\d+),(\d+),(\d+)\)$/);
    if (mMatch) {
      return { hasMul, type: 'mixed', w: mMatch[1], n: mMatch[2], d: mMatch[3] };
    }
    const fMatch = body.match(/^F\((\d+),(\d+)\)$/);
    if (fMatch) {
      return { hasMul, type: 'frac', n: fMatch[1], d: fMatch[2] };
    }
    return { hasMul, type: 'text', text: body };
  }

  function renderMath(cx, cy, str, color) {
    const t = parseToken(str);
    let out = '';
    if (t.type === 'frac') {
      const lineW = Math.max(t.n.length, t.d.length) * 10 + 10;
      const mulW = t.hasMul ? 18 : 0;
      const totalW = mulW + lineW;
      const leftX = cx - totalW / 2;
      if (t.hasMul) {
        out += `<text x="${(leftX + 6).toFixed(1)}" y="${cy}" font-family="sans-serif" font-size="16" font-weight="bold" fill="${color}" text-anchor="middle" dominant-baseline="central">×</text>`;
      }
      const fx = leftX + mulW + lineW / 2;
      out += `<text x="${fx.toFixed(1)}" y="${cy - 12}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${color}" text-anchor="middle" dominant-baseline="central">${esc(t.n)}</text>`;
      out += `<line x1="${(fx - lineW / 2).toFixed(1)}" y1="${cy}" x2="${(fx + lineW / 2).toFixed(1)}" y2="${cy}" stroke="${color}" stroke-width="1.8" />`;
      out += `<text x="${fx.toFixed(1)}" y="${cy + 13}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${color}" text-anchor="middle" dominant-baseline="central">${esc(t.d)}</text>`;
    } else if (t.type === 'mixed') {
      const lineW = Math.max(t.n.length, t.d.length) * 10 + 8;
      const wW = t.w.length * 10 + 4;
      const gapWF = 6;
      const mulW = t.hasMul ? 18 : 0;
      const totalW = mulW + wW + gapWF + lineW;
      const leftX = cx - totalW / 2;
      if (t.hasMul) {
        out += `<text x="${(leftX + 6).toFixed(1)}" y="${cy}" font-family="sans-serif" font-size="16" font-weight="bold" fill="${color}" text-anchor="middle" dominant-baseline="central">×</text>`;
      }
      const wx = leftX + mulW + wW / 2;
      const fx = leftX + mulW + wW + gapWF + lineW / 2;
      out += `<text x="${wx.toFixed(1)}" y="${cy}" font-family="sans-serif" font-size="16" font-weight="bold" fill="${color}" text-anchor="middle" dominant-baseline="central">${esc(t.w)}</text>`;
      out += `<text x="${fx.toFixed(1)}" y="${cy - 12}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${color}" text-anchor="middle" dominant-baseline="central">${esc(t.n)}</text>`;
      out += `<line x1="${(fx - lineW / 2).toFixed(1)}" y1="${cy}" x2="${(fx + lineW / 2).toFixed(1)}" y2="${cy}" stroke="${color}" stroke-width="1.8" />`;
      out += `<text x="${fx.toFixed(1)}" y="${cy + 13}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${color}" text-anchor="middle" dominant-baseline="central">${esc(t.d)}</text>`;
    } else {
      const txt = t.text === '□' ? '' : t.text;
      if (txt) {
        out += `<text x="${cx}" y="${cy}" font-family="sans-serif" font-size="18" font-weight="bold" fill="${color}" text-anchor="middle" dominant-baseline="central">${esc(txt)}</text>`;
      }
    }
    return out;
  }

  const W = 360, H = 164;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${H}" fill="#ffffff"/>`;

  // 호 화살표 선
  svg += `<path d="M 56 90 A 124 76 0 0 1 298 84" fill="none" stroke="#ED764B" stroke-width="3.5" stroke-linecap="round" />`;
  svg += `<polygon points="304,92 290,82 305,75" fill="#ED764B" />`;

  // 위쪽 연산 타원 2개 (가로로 긴 타원, 서로 겹치지 않고 글자와 테두리 사이 6 이상 여백)
  const c1x = 128, c2x = 232, cy = 44, rx = 44, ry = 32;
  svg += `<ellipse cx="${c1x}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#F5FBF8" stroke="#176E5C" stroke-width="2" />`;
  svg += `<ellipse cx="${c2x}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#F5FBF8" stroke="#176E5C" stroke-width="2" />`;

  svg += renderMath(c1x, cy, input.op1 || '× F(1,2)', '#1B3A5B');
  svg += renderMath(c2x, cy, input.op2 || '× F(1,3)', '#1B3A5B');

  // 왼쪽 시작 상자, 오른쪽 결과 상자
  const bW = 76, bH = 58, bY = 92;
  svg += `<rect x="18" y="${bY}" width="${bW}" height="${bH}" rx="10" fill="#F5FBF8" stroke="#176E5C" stroke-width="2" />`;
  svg += `<rect x="266" y="${bY}" width="${bW}" height="${bH}" rx="10" fill="#FFFFFF" stroke="#176E5C" stroke-width="2" />`;

  svg += renderMath(18 + bW / 2, bY + bH / 2, input.start || 'F(1,2)', '#1B3A5B');
  svg += renderMath(266 + bW / 2, bY + bH / 2, input.end || '㉠', '#ED764B');

  svg += `</svg>`;
  return svg;
}

function drawFracDivZeroStepe602bFix3(input) {
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const a = String(input.a), d = String(input.d);
  const b1 = input.b1 || '㉠', b2 = input.b2 || '㉡', b3 = input.b3 || '㉢', b4 = input.b4 || '㉣';
  const C_TEXT = '#1B3A5B', C_BORDER = '#176E5C', C_FILL = '#F5FBF8';

  const txt = (x, y, s, fs = 18, anchor = 'middle') =>
    `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="${C_TEXT}" text-anchor="${anchor}" dominant-baseline="central">${esc(s)}</text>`;

  const box = (x, y, w, h, sym, fs = 17) => {
    let r = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1.8"/>`;
    if (sym && sym !== '□') r += txt(x + w / 2, y + h / 2, sym, fs);
    return r;
  };

  // 두 줄로 나누어(등호에서 줄바꿈) 폭 420 안에 겹침 없이 배치, 모든 글자 17 이상
  const W = 400, H = 168;
  const cy1 = 46, cy2 = 124;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${H}" fill="#ffffff"/>`;

  // 1줄: a ÷ d = [b1]/100 ÷ d = ([b2] ÷ d)/100
  const lhs = `${a} ÷ ${d}`;
  s += txt(20, cy1, lhs, 18, 'start');
  const eq1X = 20 + lhs.length * 10.5 + 14;
  s += txt(eq1X, cy1, '=', 18, 'middle');

  const f1X = eq1X + 20, bw1 = 44, bh = 28;
  s += box(f1X, cy1 - 33, bw1, bh, b1, 17);
  s += `<line x1="${f1X - 4}" y1="${cy1}" x2="${f1X + bw1 + 4}" y2="${cy1}" stroke="${C_TEXT}" stroke-width="1.8"/>`;
  s += txt(f1X + bw1 / 2, cy1 + 16, '100', 17, 'middle');

  const divOpX = f1X + bw1 + 16;
  const divStr = `÷ ${d}`;
  s += txt(divOpX, cy1, divStr, 18, 'start');

  const eq2X = divOpX + divStr.length * 10.5 + 16;
  s += txt(eq2X, cy1, '=', 18, 'middle');

  const f2X = eq2X + 20, bw2 = 42;
  const numDivW = (d.length + 2) * 10.5;
  const fw2 = bw2 + 8 + numDivW;
  s += box(f2X, cy1 - 33, bw2, bh, b2, 17);
  s += txt(f2X + bw2 + 8, cy1 - 19, `÷ ${d}`, 17, 'start');
  s += `<line x1="${f2X - 4}" y1="${cy1}" x2="${f2X + fw2 + 4}" y2="${cy1}" stroke="${C_TEXT}" stroke-width="1.8"/>`;
  s += txt(f2X + fw2 / 2, cy1 + 16, '100', 17, 'middle');

  // 2줄: = [b3]/100 = [b4] (첫 등호에 맞춰 정렬)
  s += txt(eq1X, cy2, '=', 18, 'middle');

  const f3X = eq1X + 20, bw3 = 44;
  s += box(f3X, cy2 - 33, bw3, bh, b3, 17);
  s += `<line x1="${f3X - 4}" y1="${cy2}" x2="${f3X + bw3 + 4}" y2="${cy2}" stroke="${C_TEXT}" stroke-width="1.8"/>`;
  s += txt(f3X + bw3 / 2, cy2 + 16, '100', 17, 'middle');

  const eq4X = f3X + bw3 + 22;
  s += txt(eq4X, cy2, '=', 18, 'middle');

  const b4X = eq4X + 20, bw4 = 52;
  s += box(b4X, cy2 - bh / 2, bw4, bh, b4, 17);

  s += `</svg>`;
  return s;
}

function drawNatDivFracStepe602bFix3(input) {
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const a = String(input.a), d = String(input.d), den10 = String(input.den10 || 10);
  const b1 = input.b1 || '㉠', b2 = input.b2 || '㉡', b3 = input.b3 || '㉢';
  const C_TEXT = '#1B3A5B', C_BORDER = '#176E5C', C_FILL = '#F5FBF8';

  const txt = (x, y, s, fs = 17, anchor = 'middle') =>
    `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="${C_TEXT}" text-anchor="${anchor}" dominant-baseline="central">${esc(s)}</text>`;

  const box = (x, y, w, h, sym, fs = 16) => {
    let r = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1.8"/>`;
    if (sym && sym !== '□') r += txt(x + w / 2, y + h / 2, sym, fs);
    return r;
  };

  // 항 사이를 10 이상 띄운다
  const W = 376, H = 96, cy = 48;
  const lhs = `${a} ÷ ${d}`;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${H}" fill="#ffffff"/>`;

  const lhsX = 16;
  const lhsW = lhs.length * 10;
  s += txt(lhsX, cy, lhs, 17, 'start');

  const eq0X = lhsX + lhsW + 18;
  s += txt(eq0X, cy, '=', 17, 'middle');

  const x1 = eq0X + 20, bw = 42, bh = 26;
  s += box(x1, cy - 31, bw, bh, b1, 16);
  s += `<line x1="${x1 - 3}" y1="${cy}" x2="${x1 + bw + 3}" y2="${cy}" stroke="${C_TEXT}" stroke-width="1.8"/>`;
  s += txt(x1 + bw / 2, cy + 16, d, 16, 'middle');

  const xEq1 = x1 + bw + 20;
  s += txt(xEq1, cy, '=', 17, 'middle');

  const x2 = xEq1 + 20;
  s += box(x2, cy - 31, bw, bh, b2, 16);
  s += `<line x1="${x2 - 3}" y1="${cy}" x2="${x2 + bw + 3}" y2="${cy}" stroke="${C_TEXT}" stroke-width="1.8"/>`;
  s += txt(x2 + bw / 2, cy + 16, den10, 16, 'middle');

  const xEq2 = x2 + bw + 20;
  s += txt(xEq2, cy, '=', 17, 'middle');

  const x3 = xEq2 + 20;
  s += box(x3, cy - bh / 2, 48, bh, b3, 16);

  s += `</svg>`;
  return s;
}

function drawUnitRateBarE220HFix3(input) {
  if (!input || !input.den || !input.num) throw new Error('Invalid drawUnitRateBarE220HFix3 input');
  const INK = '#2e2f3e';
  const PAL = {
    '빨강': ['#ff8a8a', '#f05454', '#c23434'],
    '주황': ['#ffc27a', '#ff9933', '#d9741a'],
    '노랑': ['#fff09a', '#ffd43b', '#d9ab12'],
    '초록': ['#a6e3a1', '#5cc46a', '#3a9a4a'],
    '파랑': ['#9cc8ff', '#4d94f0', '#2f6fc4'],
    '보라': ['#d2b0ff', '#a070e8', '#7a4fc0'],
    '분홍': ['#ffc2dc', '#ff85b8', '#d95f92']
  };
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const txt = (t, x, y, fs = 16, anchor = 'middle') =>
    `<text x="${Number(x).toFixed(1)}" y="${Number(y).toFixed(1)}" font-family="sans-serif" font-size="${Math.max(16, fs)}" font-weight="bold" fill="${INK}" text-anchor="${anchor}" dominant-baseline="central">${esc(t)}</text>`;

  function fracSvg(n, d, cx, cy, fs = 16) {
    const s = Math.max(16, fs);
    const hw = Math.max(12, Math.max(String(n).length, String(d).length) * 6 + 6);
    return txt(String(n), cx, cy - 12, s) +
      `<line x1="${cx - hw}" y1="${cy}" x2="${cx + hw}" y2="${cy}" stroke="${INK}" stroke-width="1.8"/>` +
      txt(String(d), cx, cy + 13, s);
  }

  function blankBox(sym, cx, cy, w = 28, h = 25) {
    return `<rect x="${(cx - w / 2).toFixed(1)}" y="${(cy - h / 2).toFixed(1)}" width="${w}" height="${h}" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
      (sym && sym !== '□' ? txt(sym, cx, cy, 16) : '');
  }

  function barStage(x0, y, barW, den, shaded, fillHex, unitBar, tickLabel, innerVal) {
    const barH = 30;
    const cw = barW / den;
    let s = `<rect x="${x0}" y="${y}" width="${barW}" height="${barH}" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
    if (shaded > 0) {
      s += `<rect x="${x0}" y="${y}" width="${(cw * shaded).toFixed(1)}" height="${barH}" fill="${fillHex}" stroke="${INK}" stroke-width="2"/>`;
    }
    for (let i = 1; i < den; i++) {
      const tx = x0 + cw * i;
      s += `<line x1="${tx.toFixed(1)}" y1="${y}" x2="${tx.toFixed(1)}" y2="${y + barH}" stroke="${INK}" stroke-width="1.2" stroke-dasharray="3 3"/>`;
    }
    if (innerVal) {
      const shadedW = cw * shaded;
      const cx = shadedW >= 54 ? x0 + shadedW / 2 : x0 + shadedW + 28;
      if (innerVal.blank) {
        s += blankBox(innerVal.blank, cx - 15, y + barH / 2, 26, 24);
        s += txt(innerVal.unit, cx + 16, y + barH / 2, 16);
      } else if (innerVal.frac) {
        s += fracSvg(innerVal.frac[0], innerVal.frac[1], cx - 14, y + barH / 2, 16);
        s += txt(innerVal.unit, cx + 14, y + barH / 2, 16);
      } else {
        s += txt(innerVal.text, cx, y + barH / 2, 16);
      }
    }
    const ly = y + barH + 8;
    s += `<line x1="${x0}" y1="${ly}" x2="${x0 + barW}" y2="${ly}" stroke="${INK}" stroke-width="1.6"/>`;
    for (let i = 0; i <= den; i++) {
      const tx = x0 + cw * i;
      s += `<line x1="${tx.toFixed(1)}" y1="${ly - 4}" x2="${tx.toFixed(1)}" y2="${ly + 4}" stroke="${INK}" stroke-width="1.5"/>`;
    }
    s += txt('0', x0, ly + 15, 16);
    if (tickLabel && tickLabel.idx > 0 && tickLabel.idx < den) {
      s += fracSvg(tickLabel.n, tickLabel.d, x0 + cw * tickLabel.idx, ly + 19, 16);
    }
    s += txt(`1(${unitBar})`, x0 + barW + 8, ly + 15, 16, 'start');
    return s;
  }

  function downArrow(cx, yTop, label) {
    let s = `<path d="M${cx - 7},${yTop} L${cx + 7},${yTop} L${cx + 7},${yTop + 12} L${cx + 13},${yTop + 12} L${cx},${yTop + 22} L${cx - 13},${yTop + 12} L${cx - 7},${yTop + 12} Z" fill="#f3f4f6" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
    if (typeof label === 'string') {
      s += txt(label, cx + 36, yTop + 11, 16);
    } else if (label && label.blank) {
      s += txt(label.op, cx + 24, yTop + 11, 16);
      s += blankBox(label.blank, cx + 50, yTop + 11, 26, 24);
    }
    return s;
  }

  const pal = PAL[input.color || '파랑'] || PAL['파랑'];
  const fillHex = pal[0];
  const den = input.den, num = input.num;
  const unit = input.unit || 'kg', unitBar = input.unitBar || '시간';
  const blanks = input.blanks || ['㉠', '㉡', '㉢', '㉣'];
  const W = 408, x0 = 28, barW = 284;

  if (typeof input.val === 'string' && input.val.indexOf('/') >= 0) {
    const parts = input.val.split('/').map(Number);
    const vn = parts[0], vd = parts[1];
    let s = barStage(x0, 18, barW, den, num, fillHex, unitBar, { idx: num, n: num, d: den }, { frac: [vn, vd], unit });
    s += `<path d="M332,26 L382,26 L382,20 L396,34 L382,48 L382,42 L332,42 Z" fill="#e5e7eb" stroke="${INK}" stroke-width="1.5"/>`;
    s += txt(`÷ ${num}`, 360, 34, 16);
    const ey = 136;
    s += fracSvg(vn, vd, 30, ey, 16) + txt('÷', 54, ey, 17) + fracSvg(num, den, 78, ey, 16);
    s += txt('=', 102, ey, 17);
    s += fracSvg(vn, vd, 126, ey, 16) + txt('×', 150, ey, 17);
    s += txt('1', 176, ey - 12, 16) + `<line x1="162" y1="${ey}" x2="190" y2="${ey}" stroke="${INK}" stroke-width="1.8"/>`;
    s += blankBox(blanks[0], 176, ey + 15, 26, 24);
    s += txt('×', 206, ey, 17) + blankBox(blanks[1], 234, ey, 26, 24);
    s += txt('=', 262, ey, 17) + fracSvg(vn, vd, 286, ey, 16) + txt('×', 310, ey, 17);
    s += blankBox(blanks[2], 340, ey - 15, 26, 24) + `<line x1="324" y1="${ey}" x2="356" y2="${ey}" stroke="${INK}" stroke-width="1.8"/>` + blankBox(blanks[3], 340, ey + 15, 26, 24);
    const H = 182;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#ffffff"/>${s}</svg>`;
  }

  const val = Number(input.val);
  if (num === 1) {
    let s = barStage(x0, 14, barW, den, 1, fillHex, unitBar, { idx: 1, n: 1, d: den }, { blank: blanks[0], unit });
    s += downArrow(x0 + barW / 2, 84, { op: '×', blank: blanks[1] });
    s += barStage(x0, 114, barW, den, den, fillHex, unitBar, null, { blank: blanks[2], unit });
    const by = 186;
    s += `<rect x="24" y="${by}" width="360" height="54" rx="8" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
    const ey = by + 27;
    s += txt(`${val} ÷`, 86, ey, 17) + fracSvg(1, den, 120, ey, 16);
    s += txt(`= ${val} ×`, 168, ey, 17) + blankBox(blanks[1], 212, ey, 28, 25);
    s += txt('=', 246, ey, 17) + blankBox(blanks[2], 282, ey, 28, 25);
    const H = 254;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#ffffff"/>${s}</svg>`;
  }

  const unitVal = val / num;
  // When blanks has 4 items, show blanks[0] in the middle bar or arrow so all 4 blanks are clearly visible
  const has4Blanks = blanks.length >= 4;
  const midInner = has4Blanks ? { blank: blanks[1], unit } : { text: `${unitVal} ${unit}` };
  const topBlank = has4Blanks ? blanks[0] : null;
  const botBlank = has4Blanks ? blanks[3] : blanks[2];
  const eqB1 = has4Blanks ? blanks[0] : blanks[0];
  const eqB2 = has4Blanks ? blanks[2] : blanks[1];
  const eqB3 = has4Blanks ? blanks[3] : blanks[2];

  let s = barStage(x0, 10, barW, den, num, fillHex, unitBar, { idx: num, n: num, d: den }, { text: `${val} ${unit}` });
  s += downArrow(x0 + barW / 2, 82, topBlank ? { op: '÷', blank: topBlank } : `÷ ${num}`);
  s += barStage(x0, 110, barW, den, 1, fillHex, unitBar, { idx: 1, n: 1, d: den }, midInner);
  s += downArrow(x0 + barW / 2, 182, has4Blanks ? { op: '×', blank: blanks[2] } : `× ${den}`);
  s += barStage(x0, 210, barW, den, den, fillHex, unitBar, null, { blank: botBlank, unit });

  const by = 272;
  s += `<rect x="16" y="${by}" width="376" height="56" rx="8" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
  const ey = by + 28;
  s += txt(`${val} ÷`, 56, ey, 17) + fracSvg(num, den, 90, ey, 16);
  s += txt(`= ( ${val} ÷`, 144, ey, 17) + blankBox(eqB1, 192, ey, 28, 25);
  s += txt(') ×', 226, ey, 17) + blankBox(eqB2, 262, ey, 28, 25);
  s += txt('=', 294, ey, 17) + blankBox(eqB3, 330, ey, 30, 25);
  if (unit) s += txt(`(${unit})`, 366, ey, 16);
  const H = 338;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#ffffff"/>${s}</svg>`;
}

function drawLongDivRoundE221HFix3(input) {
  if (!input || !input.d || !input.dividend) throw new Error('Invalid drawLongDivRoundE221HFix3 input');
  const INK = '#2e2f3e';
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const txt = (t, x, y, fs = 18, anchor = 'middle') =>
    `<text x="${Number(x).toFixed(1)}" y="${Number(y).toFixed(1)}" font-family="sans-serif" font-size="${Math.max(17, fs)}" font-weight="bold" fill="${INK}" text-anchor="${anchor}" dominant-baseline="central">${esc(t)}</text>`;

  function tokW(t, fs) {
    if (/^F\([^)]+\)$/.test(t)) {
      const m = t.match(/^F\(([^,]+),([^)]+)\)$/);
      return Math.max(m[1].length, m[2].length) * fs * 0.65 + 12;
    }
    if (/^\[.+\]$/.test(t)) return 30;
    let w = 0;
    for (const ch of t) w += /[가-힣]/.test(ch) ? fs * 0.94 : fs * 0.58;
    return w;
  }

  function drawRichLine(line, cx, y, fs) {
    // Tokenize keeping [..] and F(..) and surrounding text
    const parts = [];
    const re = /(\[[^\]]+\]|F\([^)]+\))/g;
    let last = 0, m;
    while ((m = re.exec(line)) !== null) {
      if (m.index > last) parts.push({ type: 'text', val: line.slice(last, m.index) });
      const tok = m[1];
      if (tok.startsWith('[')) parts.push({ type: 'box', val: tok.slice(1, -1) });
      else parts.push({ type: 'frac', val: tok });
      last = re.lastIndex;
    }
    if (last < line.length) parts.push({ type: 'text', val: line.slice(last) });

    let totalW = 0;
    parts.forEach(p => {
      if (p.type === 'box') p.w = 28;
      else if (p.type === 'frac') p.w = tokW(p.val, fs);
      else {
        let w = 0;
        for (const ch of p.val) w += ch === ' ' ? fs * 0.34 : (/[가-힣]/.test(ch) ? fs * 0.94 : fs * 0.58);
        p.w = w;
      }
      totalW += p.w;
    });

    let curX = cx - totalW / 2;
    let s = '';
    parts.forEach(p => {
      const tx = curX + p.w / 2;
      if (p.type === 'box') {
        s += `<rect x="${(curX + 1).toFixed(1)}" y="${(y - 12).toFixed(1)}" width="${(p.w - 2).toFixed(1)}" height="24" rx="3" fill="#ffffff" stroke="${INK}" stroke-width="1.6"/>`;
        if (p.val !== '□') s += txt(p.val, tx, y, fs);
      } else if (p.type === 'frac') {
        const fm = p.val.match(/^F\(([^,]+),([^)]+)\)$/);
        s += txt(fm[1], tx, y - 11, fs);
        s += `<line x1="${(curX + 2).toFixed(1)}" y1="${y}" x2="${(curX + p.w - 2).toFixed(1)}" y2="${y}" stroke="${INK}" stroke-width="1.6"/>`;
        s += txt(fm[2], tx, y + 12, fs);
      } else if (p.val) {
        s += txt(p.val, tx, y, fs);
      }
      curX += p.w;
    });
    return s;
  }

  function drawLongDiv(spec, ox, oy) {
    const { d, dividend, q = [], rows = [] } = spec;
    const fs = 18, colW = 24, rowH = 22;
    const dStr = String(d), divStr = String(dividend);

    // Parse dividend into digit columns and record which column has the decimal point after it
    const divDigits = [];
    let divDotCol = -1;
    for (let i = 0; i < divStr.length; i++) {
      if (divStr[i] === '.') {
        divDotCol = divDigits.length - 1;
      } else {
        divDigits.push(divStr[i]);
      }
    }

    // Align quotient columns with dividend columns so the decimal point sits above the dividend's decimal point
    const rawQ = Array.isArray(q) ? q : String(q).split('');
    const qTokens = [];
    let qDotIdx = -1;
    rawQ.forEach(tok => {
      if (tok === '.') qDotIdx = qTokens.length - 1;
      else qTokens.push(tok);
    });
    const qShift = (divDotCol >= 0 && qDotIdx >= 0) ? Math.max(0, divDotCol - qDotIdx) : 0;

    let maxCol = Math.max(divDigits.length, qShift + qTokens.length);
    rows.forEach(r => {
      const end = (r.colStart || 0) + r.tokens.filter(t => t !== '.').length;
      if (end > maxCol) maxCol = end;
    });

    const dW = dStr.length * 12 + 16;
    const startX = ox + dW + 8;
    const topY = oy + 14;
    const divY = topY + rowH + 2;
    let s = '';

    // Quotient
    qTokens.forEach((tok, idx) => {
      const col = idx + qShift;
      const cx = startX + col * colW + colW / 2;
      if (/^\[.+\]$/.test(tok)) {
        const sym = tok.slice(1, -1);
        s += `<rect x="${(cx - 12).toFixed(1)}" y="${(topY - 12).toFixed(1)}" width="24" height="23" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`;
        if (sym !== '□') s += txt(sym, cx, topY, 17);
      } else if (tok === '……') {
        s += txt('……', cx + 10, topY, 17);
      } else {
        s += txt(tok, cx, topY, fs);
      }
      if (idx === qDotIdx) {
        s += `<circle cx="${(cx + colW * 0.5).toFixed(1)}" cy="${(topY + 7).toFixed(1)}" r="2.2" fill="${INK}"/>`;
      }
    });

    // Bracket
    const barEndX = startX + maxCol * colW + 6;
    const bx = startX - 6, by = topY + 13;
    s += `<path d="M ${bx},${by} L ${barEndX},${by}" stroke="${INK}" stroke-width="1.8" fill="none"/>`;
    s += `<path d="M ${bx},${by} Q ${bx + 2},${divY + 6} ${bx - 6},${divY + 11}" stroke="${INK}" stroke-width="1.8" fill="none"/>`;

    // Divisor & Dividend
    s += txt(dStr, bx - 10 - dStr.length * 5, divY, fs);
    divDigits.forEach((ch, idx) => {
      const cx = startX + idx * colW + colW / 2;
      s += txt(ch, cx, divY, fs);
      if (idx === divDotCol) {
        s += `<circle cx="${(cx + colW * 0.5).toFixed(1)}" cy="${(divY + 7).toFixed(1)}" r="2.2" fill="${INK}"/>`;
      }
    });

    // Rows
    let curY = divY + rowH;
    rows.forEach(r => {
      const c0 = r.colStart || 0;
      let cIdx = c0;
      (r.tokens || []).forEach(tok => {
        if (tok === '.') {
          const prevCx = startX + (cIdx - 1) * colW + colW / 2;
          s += `<circle cx="${(prevCx + colW * 0.5).toFixed(1)}" cy="${(curY + 7).toFixed(1)}" r="2.2" fill="${INK}"/>`;
          return;
        }
        const cx = startX + cIdx * colW + colW / 2;
        if (/^\[.+\]$/.test(tok)) {
          const sym = tok.slice(1, -1);
          s += `<rect x="${(cx - 11).toFixed(1)}" y="${(curY - 11).toFixed(1)}" width="22" height="22" rx="2" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`;
          if (sym !== '□') s += txt(sym, cx, curY, 17);
        } else {
          s += txt(tok, cx, curY, fs);
        }
        cIdx++;
      });
      if (r.line) {
        const ly = curY + 11;
        s += `<line x1="${startX - 4}" y1="${ly}" x2="${barEndX}" y2="${ly}" stroke="${INK}" stroke-width="1.5"/>`;
        curY += 3;
      }
      curY += rowH;
    });

    const totalW = barEndX - ox + 6;
    const totalH = curY - oy - 6;
    return { svg: s, w: totalW, h: totalH };
  }

  const W = 400;
  const ld = drawLongDiv(input, 0, 0);
  const frame = input.frame || 'none';
  const boxPad = frame === 'none' ? 6 : 14;
  const divBoxH = ld.h + boxPad;
  const divX = (W - ld.w) / 2;
  let s = '', curY = 8;

  if (frame === 'pink') {
    const divBoxW = Math.max(200, ld.w + 40);
    const fx = (W - divBoxW) / 2;
    s += `<rect x="${fx}" y="${curY}" width="${divBoxW}" height="${divBoxH}" rx="10" fill="#fff" stroke="#f3c6d3" stroke-width="2.2"/>`;
    s += drawLongDiv(input, divX, curY + 7).svg;
    curY += divBoxH + 8;
  } else if (frame === 'rect') {
    s += `<rect x="14" y="${curY}" width="${W - 28}" height="${divBoxH}" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`;
    s += drawLongDiv(input, divX, curY + 7).svg;
    curY += divBoxH + 8;
  } else {
    s += drawLongDiv(input, divX, curY).svg;
    curY += ld.h + 8;
  }

  if (input.bottomBox && input.bottomBox.lines) {
    let lines = input.bottomBox.lines.slice();
    if (lines.length < 3 && lines.length > 0) {
      const full = lines.join(' ');
      const words = full.split(/\s+/);
      const third = Math.ceil(words.length / 3);
      lines = [
        words.slice(0, third).join(' '),
        words.slice(third, third * 2).join(' '),
        words.slice(third * 2).join(' ')
      ].filter(Boolean);
    }
    const lineH = 27;
    const bh = lines.length * lineH + 14;
    s += `<rect x="14" y="${curY}" width="${W - 28}" height="${bh}" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`;
    lines.forEach((ln, i) => {
      s += drawRichLine(ln, W / 2, curY + 20 + i * lineH, 17);
    });
    curY += bh + 8;
  }

  const H = Math.min(360, Math.max(120, curY));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#ffffff"/>${s}</svg>`;
}

function drawRatioFlowE222HFix3(input) {
  if (!input || input.mode !== 'propSteps') throw new Error('propSteps mode required');
  const INK = '#2e2f3e';
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const txt = (t, x, y, fs = 18, anchor = 'middle') =>
    `<text x="${Number(x).toFixed(1)}" y="${Number(y).toFixed(1)}" font-family="sans-serif" font-size="${Math.max(15, fs)}" font-weight="bold" fill="${INK}" text-anchor="${anchor}" dominant-baseline="central">${esc(t)}</text>`;

  function strW(s, fs) {
    let w = 0;
    for (const ch of String(s)) w += /[가-힣ㄱ-ㅎㅏ-ㅣ㉠-㉤]/.test(ch) ? fs * 0.95 : fs * 0.58;
    return w;
  }

  // Normalize text:
  // 1) "1과 1/4" or "[㉠]과 1/4" -> "M(1,1,4)"
  // 2) "a/b" where a, b are numbers or [기호] -> "F(a,b)"
  function normalizeMathStr(str) {
    let s = String(str ?? '');
    s = s.replace(/(\[[^\]]+\]|\d+)과\s+(\[[^\]]+\]|\d+)\/(\[[^\]]+\]|\d+)/g, 'M($1,$2,$3)');
    s = s.replace(/(\[[^\]]+\]|\d+)\/(\[[^\]]+\]|\d+)/g, 'F($1,$2)');
    return s;
  }

  function parseInner(s) {
    const m = String(s).match(/^F\(([^,]+),([^)]+)\)$/);
    if (m) return { type: 'frac', n: m[1].trim(), d: m[2].trim() };
    const mm = String(s).match(/^M\(([^,]+),([^,]+),([^)]+)\)$/);
    if (mm) return { type: 'mix', w: mm[1].trim(), n: mm[2].trim(), d: mm[3].trim() };
    if (/^\[.+\]$/.test(s)) return { type: 'box', t: s.slice(1, -1) };
    if (/^\(.+\)$/.test(s) && s.length <= 4) return { type: 'cir', t: s.slice(1, -1) };
    if (s === '->' || s === '⇒') return { type: 'arrow' };
    return { type: 'txt', t: s };
  }

  function tokW(tok, fs) {
    const p = parseInner(tok);
    if (p.type === 'box') return Math.max(28, strW(p.t, fs) + 10);
    if (p.type === 'cir') return 26;
    if (p.type === 'arrow') return 26;
    if (p.type === 'frac') {
      const ffs = Math.max(15, Math.round(fs * 0.88));
      return Math.max(tokW(p.n, ffs), tokW(p.d, ffs)) + 10;
    }
    if (p.type === 'mix') {
      const ffs = Math.max(15, Math.round(fs * 0.88));
      return tokW(p.w, fs) + 6 + Math.max(tokW(p.n, ffs), tokW(p.d, ffs)) + 10;
    }
    return strW(p.t, fs);
  }

  function tokH(tok, fs) {
    const p = parseInner(tok);
    if (p.type === 'frac' || p.type === 'mix') {
      const hasBox = (p.n && /^\[.+\]$/.test(p.n)) || (p.d && /^\[.+\]$/.test(p.d));
      return hasBox ? 64 : 50;
    }
    if (p.type === 'box' || p.type === 'cir') return 32;
    return fs + 10;
  }

  function drawTok(tok, x, cy, fs) {
    const p = parseInner(tok);
    const w = tokW(tok, fs);
    if (p.type === 'box') {
      const h = 26;
      return `<rect x="${x.toFixed(1)}" y="${(cy - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h}" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
        (p.t !== '□' ? txt(p.t, x + w / 2, cy, Math.max(15, fs - 1)) : '');
    }
    if (p.type === 'cir') {
      return `<circle cx="${(x + w / 2).toFixed(1)}" cy="${cy.toFixed(1)}" r="12" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
        txt(p.t, x + w / 2, cy, Math.max(15, fs - 2));
    }
    if (p.type === 'arrow') {
      const y = cy;
      return `<path d="M${(x + 3).toFixed(1)},${y - 3} L${(x + 15).toFixed(1)},${y - 3} L${(x + 15).toFixed(1)},${y - 7} L${(x + 23).toFixed(1)},${y} L${(x + 15).toFixed(1)},${y + 7} L${(x + 15).toFixed(1)},${y + 3} L${(x + 3).toFixed(1)},${y + 3} Z" fill="#f3c6d8" stroke="#c05078" stroke-width="1.2"/>`;
    }
    if (p.type === 'frac') {
      const ffs = Math.max(15, Math.round(fs * 0.88));
      const nw = tokW(p.n, ffs), dw = tokW(p.d, ffs);
      const dyN = parseInner(p.n).type === 'box' ? -17 : -12;
      const dyD = parseInner(p.d).type === 'box' ? 17 : 13;
      return drawTok(p.n, x + (w - nw) / 2, cy + dyN, ffs) +
        `<line x1="${(x + 2).toFixed(1)}" y1="${cy.toFixed(1)}" x2="${(x + w - 2).toFixed(1)}" y2="${cy.toFixed(1)}" stroke="${INK}" stroke-width="1.8"/>` +
        drawTok(p.d, x + (w - dw) / 2, cy + dyD, ffs);
    }
    if (p.type === 'mix') {
      const ww = tokW(p.w, fs);
      const fracTok = `F(${p.n},${p.d})`;
      return drawTok(p.w, x, cy, fs) + drawTok(fracTok, x + ww + 6, cy, fs);
    }
    return txt(p.t, x + w / 2, cy, fs);
  }

  function splitLineToks(str) {
    const norm = normalizeMathStr(str);
    return norm.trim().split(/\s+/).filter(Boolean);
  }

  function measureLine(str, fs) {
    const toks = splitLineToks(str);
    const gap = fs * 0.35;
    let w = 0, h = fs + 10;
    toks.forEach((t, i) => {
      w += tokW(t, fs) + (i > 0 ? gap : 0);
      h = Math.max(h, tokH(t, fs));
    });
    return { w, h };
  }

  function drawLine(str, x, cy, fs, align = 'center') {
    const toks = splitLineToks(str);
    const gap = fs * 0.35;
    const m = measureLine(str, fs);
    let curX = align === 'left' ? x : x - m.w / 2;
    let out = '';
    toks.forEach(t => {
      out += drawTok(t, curX, cy, fs);
      curX += tokW(t, fs) + gap;
    });
    return out;
  }

  const rows = input.rows || [];
  let y = 16;
  const fs = 17;
  const ms = rows.map(r => measureLine(r.text, fs));
  const W = Math.min(420, Math.max(390, ...ms.map(m => Math.ceil(m.w + 104))));
  let body = '';

  rows.forEach((r, i) => {
    const rh = Math.max(38, ms[i].h + 8);
    let x = 18;
    if (r.badge) {
      const cy = y + rh / 2;
      body += `<polygon points="${x},${cy - 14} ${x + 52},${cy - 14} ${x + 62},${cy} ${x + 52},${cy + 14} ${x},${cy + 14}" fill="#d6e8b8" stroke="#176E5C" stroke-width="1.2"/>`;
      body += txt(r.badge, x + 27, cy, 15);
      x += 72;
    }
    body += drawLine(r.text, x, y + rh / 2, fs, 'left');
    y += rh + 10;
  });

  if (input.footerBox) {
    const fms = input.footerBox.map(l => measureLine(l, 16));
    const fh = fms.reduce((a, m) => a + m.h + 8, 16);
    body += `<rect x="18" y="${y + 4}" width="${W - 36}" height="${fh}" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`;
    let fy = y + 14;
    input.footerBox.forEach((l, i) => {
      body += drawLine(l, W / 2, fy + fms[i].h / 2, 16);
      fy += fms[i].h + 8;
    });
    y += fh + 16;
  }

  const H = y + 8;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#ffffff"/>${body}</svg>`;
}

function drawPropLinkE225HFix3(input) {
  if (!input || input.mode !== 'solveProp') throw new Error('solveProp mode required');
  const INK = '#2e2f3e';
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const txt = (t, x, y, fs = 17, anchor = 'middle') =>
    `<text x="${Number(x).toFixed(1)}" y="${Number(y).toFixed(1)}" font-family="sans-serif" font-size="${Math.max(15, fs)}" font-weight="bold" fill="${INK}" text-anchor="${anchor}" dominant-baseline="central">${esc(t)}</text>`;

  function strW(s, fs) {
    let w = 0;
    for (const ch of String(s)) w += /[가-힣ㄱ-ㅎㅏ-ㅣ㉠-㉯]/.test(ch) ? fs * 0.95 : fs * 0.56;
    return w;
  }

  function parseTok(tok) {
    const mF = /^F\(([^,]+),([^)]+)\)$/.exec(tok);
    if (mF) return { t: 'frac', n: mF[1], d: mF[2] };
    const mB = /^\[([^\]]+)\]$/.exec(tok);
    if (mB) return { t: 'box', v: mB[1] };
    const mC = /^\(([^)]+)\)$/.exec(tok);
    if (mC && mC[1].length <= 2) return { t: 'circ', v: mC[1] };
    if (tok === '■') return { t: 'sq' };
    if (tok === '●') return { t: 'dot' };
    return { t: 'txt', v: tok };
  }

  function tokW(tok, fs) {
    const p = parseTok(tok);
    if (p.t === 'frac') return Math.max(strW(p.n, fs * 0.85), strW(p.d, fs * 0.85)) + 10;
    if (p.t === 'box') return Math.max(28, strW(p.v, fs * 0.9) + 12);
    if (p.t === 'circ') return 28;
    if (p.t === 'sq' || p.t === 'dot') return 22;
    return strW(p.v, fs);
  }

  function lineW(line, fs) {
    const toks = String(line).split(' ').filter(Boolean);
    return toks.reduce((s, tk, i) => s + tokW(tk, fs) + (i > 0 ? fs * 0.34 : 0), 0);
  }

  function drawLine(line, cx, cy, fs, align = 'center') {
    const toks = String(line).split(' ').filter(Boolean);
    const gap = fs * 0.34;
    const total = lineW(line, fs);
    let x = align === 'center' ? cx - total / 2 : cx;
    let out = '';
    for (const tk of toks) {
      const p = parseTok(tk);
      const w = tokW(tk, fs);
      const mx = x + w / 2;
      if (p.t === 'frac') {
        out += txt(p.n, mx, cy - fs * 0.58, Math.max(15, Math.round(fs * 0.88)));
        out += `<line x1="${x + 3}" y1="${cy}" x2="${x + w - 3}" y2="${cy}" stroke="${INK}" stroke-width="1.8"/>`;
        out += txt(p.d, mx, cy + fs * 0.62, Math.max(15, Math.round(fs * 0.88)));
      } else if (p.t === 'box') {
        out += `<rect x="${(x + 1).toFixed(1)}" y="${(cy - 14).toFixed(1)}" width="${(w - 2).toFixed(1)}" height="28" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`;
        if (p.v !== '□') out += txt(p.v, mx, cy, Math.max(15, Math.round(fs * 0.9)));
      } else if (p.t === 'circ') {
        out += `<circle cx="${mx}" cy="${cy}" r="13" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`;
        out += txt(p.v, mx, cy, Math.max(15, Math.round(fs * 0.88)));
      } else if (p.t === 'sq') {
        out += `<rect x="${(mx - 10).toFixed(1)}" y="${(cy - 10).toFixed(1)}" width="20" height="20" rx="2" fill="#4d94f0" stroke="${INK}" stroke-width="1.8"/>`;
      } else if (p.t === 'dot') {
        out += `<circle cx="${mx}" cy="${cy}" r="10" fill="#9cc8ff" stroke="${INK}" stroke-width="1.8"/>`;
      } else {
        out += txt(p.v, mx, cy, fs);
      }
      x += w + gap;
    }
    return out;
  }

  const { a, b, c, sym = '■', b1 = '㉠', b2 = '㉡', b3 = '㉡', b4 = '㉢', useDiv } = input;
  const w = 420, h = 186;
  let s = `<rect x="16" y="24" width="204" height="136" rx="8" fill="#fff" stroke="#cfd5e2" stroke-width="2"/>`;
  const xs = [44, 68, 92, 118, 146, 172, 196];
  const toks = [String(a), ':', String(b), '=', String(c), ':', sym];
  toks.forEach((t, i) => {
    if (t === '■') s += `<rect x="${xs[i] - 10}" y="84" width="20" height="20" rx="2" fill="#4d94f0" stroke="${INK}" stroke-width="1.8"/>`;
    else if (t === '●') s += `<circle cx="${xs[i]}" cy="94" r="10" fill="#9cc8ff" stroke="${INK}" stroke-width="1.8"/>`;
    else s += txt(t, xs[i], 94, 18);
  });
  s += `<polyline points="${xs[0]},76 ${xs[0]},62 ${xs[6]},62 ${xs[6]},76" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
  s += drawLine(`${a} × ${sym}`, (xs[0] + xs[6]) / 2, 44, 16);
  s += `<polyline points="${xs[2]},112 ${xs[2]},126 ${xs[4]},126 ${xs[4]},112" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
  s += drawLine(useDiv ? `${b} × ${c}` : `${b} × [${b1}]`, (xs[2] + xs[4]) / 2, 144, 16);

  // 오른쪽 네 줄:
  // 1줄: a × ■ = b × [b1]
  // 2줄: a × ■ = [b2]
  // 3줄: ■ = [b3] ÷ a
  // 4줄: ■ = [b4]
  s += drawLine(`${a} × ${sym} = ${b} × [${b1}]`, 236, 36, 17, 'left');
  s += drawLine(`${a} × ${sym} = [${b2}]`, 236, 76, 17, 'left');
  s += drawLine(`${sym} = [${b3}] ÷ ${a}`, 236, 116, 17, 'left');
  s += drawLine(`${sym} = [${b4}]`, 236, 156, 17, 'left');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#ffffff"/>${s}</svg>`;
}

function drawPropDiagramE228HFix3(input) {
  if (!input || !input.mode) throw new Error('mode required');
  const INK = '#2e2f3e';
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const txt = (t, x, y, fs = 19, anchor = 'middle') =>
    `<text x="${Number(x).toFixed(1)}" y="${Number(y).toFixed(1)}" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="${INK}" text-anchor="${anchor}" dominant-baseline="central">${esc(t)}</text>`;

  function svgWrap(w, h, body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#ffffff"/>${body}</svg>`;
  }

  function wrapBlankSyms(v) {
    const s = String(v ?? '');
    if (/^\[.+\]$/.test(s)) return s;
    if (/^[㉠-㉯□]$/.test(s)) return `[${s}]`;
    return s;
  }

  // Render an inline sub-expression (such as denominator "㉠ + ㉡" or "7 + 1") with boxes around ㉠~㉣
  function splitSubParts(str) {
    const s = String(str ?? '').replace(/([㉠-㉯□])/g, '[$1]').replace(/\[\[([^\]]+)\]\]/g, '[$1]');
    const parts = [];
    const re = /(\[[^\]]+\]|\+)/g;
    let last = 0, m;
    while ((m = re.exec(s)) !== null) {
      if (m.index > last) {
        const sub = s.slice(last, m.index).trim();
        if (sub) parts.push({ type: 'txt', val: sub });
      }
      const tk = m[1];
      if (tk.startsWith('[')) parts.push({ type: 'box', val: tk.slice(1, -1) });
      else parts.push({ type: 'op', val: tk });
      last = re.lastIndex;
    }
    if (last < s.length) {
      const sub = s.slice(last).trim();
      if (sub) parts.push({ type: 'txt', val: sub });
    }
    return parts;
  }

  function subPartsWidth(str, fs) {
    const parts = splitSubParts(str);
    const gap = 5;
    let w = 0;
    parts.forEach((p, idx) => {
      if (p.type === 'box') p.w = 26;
      else if (p.type === 'op') p.w = fs * 0.7;
      else p.w = p.val.length * fs * 0.6;
      w += p.w + (idx > 0 ? gap : 0);
    });
    return { parts, w, gap, hasBox: parts.some(p => p.type === 'box') };
  }

  function drawSubParts(str, cx, cy, fs) {
    const info = subPartsWidth(str, fs);
    let curX = cx - info.w / 2;
    let out = '';
    info.parts.forEach(p => {
      const mx = curX + p.w / 2;
      if (p.type === 'box') {
        const bh = 24;
        out += `<rect x="${curX.toFixed(1)}" y="${(cy - bh / 2).toFixed(1)}" width="${p.w.toFixed(1)}" height="${bh}" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`;
        if (p.val !== '□') out += txt(p.val, mx, cy, fs);
      } else {
        out += txt(p.val, mx, cy, fs);
      }
      curX += p.w + info.gap;
    });
    return out;
  }

  function tokSplit(str) {
    return String(str).trim().split(/\s+/).filter(Boolean);
  }

  function tokWidth(tok, fs, ffs = 17) {
    const m = tok.match(/^F\(([^,]+),([^)]+)\)$/);
    if (m) {
      const nw = subPartsWidth(m[1], ffs).w;
      const dw = subPartsWidth(m[2], ffs).w;
      return Math.max(nw, dw) + 10;
    }
    const norm = wrapBlankSyms(tok);
    if (/^\[.+\]$/.test(norm)) return Math.max(30, (norm.length - 2) * fs * 0.9 + 12);
    let w = 0;
    for (const ch of norm) w += /[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(ch) ? fs * 0.95 : fs * 0.58;
    return w;
  }

  function drawExpr(str, cx, cy, fs = 19, ffs = 17, align = 'center') {
    const toks = tokSplit(str);
    const gap = 8;
    const widths = toks.map(t => tokWidth(t, fs, ffs));
    const totalW = widths.reduce((a, b) => a + b, 0) + gap * Math.max(0, toks.length - 1);
    let x = align === 'left' ? cx : cx - totalW / 2;
    let out = '';
    toks.forEach((rawTok, i) => {
      const w = widths[i];
      const tx = x + w / 2;
      const fm = rawTok.match(/^F\(([^,]+),([^)]+)\)$/);
      if (fm) {
        const nInfo = subPartsWidth(fm[1], ffs);
        const dInfo = subPartsWidth(fm[2], ffs);
        const dyN = nInfo.hasBox ? -17 : -13;
        const dyD = dInfo.hasBox ? 17 : 14;
        out += drawSubParts(fm[1], tx, cy + dyN, ffs);
        out += `<line x1="${(x + 2).toFixed(1)}" y1="${cy.toFixed(1)}" x2="${(x + w - 2).toFixed(1)}" y2="${cy.toFixed(1)}" stroke="${INK}" stroke-width="1.8"/>`;
        out += drawSubParts(fm[2], tx, cy + dyD, ffs);
      } else {
        const tok = wrapBlankSyms(rawTok);
        if (/^\[(.+)\]$/.test(tok)) {
          const inner = tok.slice(1, -1);
          const bh = 28;
          out += `<rect x="${(x + 1).toFixed(1)}" y="${(cy - bh / 2).toFixed(1)}" width="${(w - 2).toFixed(1)}" height="${bh}" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`;
          if (inner.trim() && inner !== '□') out += txt(inner, tx, cy, fs);
        } else {
          out += txt(tok, tx, cy, fs);
        }
      }
      x += w + gap;
    });
    return out;
  }

  if (input.mode === 'divSteps') {
    const w = 420, rows = input.rows || [];
    const rowH = 74, padY = 18;
    const h = padY * 2 + rows.length * rowH;
    let s = '';
    if (input.boxed) {
      s += `<rect x="10" y="10" width="${w - 20}" height="${h - 20}" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`;
    }
    rows.forEach((r, i) => {
      const cy = padY + rowH * (i + 0.5);
      let expr = r.label ? `${r.label} ` : '';
      const num = wrapBlankSyms(r.num);
      const denA = wrapBlankSyms(r.denA);
      const denB = wrapBlankSyms(r.denB);
      const resNum = wrapBlankSyms(r.resNum);
      const res = wrapBlankSyms(r.res);
      if (r.simple) {
        expr += `${input.total} × F(${num},${denA}+${denB}) = ${res} ${input.unit || ''}`;
      } else {
        expr += `${input.total} × F(${num},${denA}+${denB}) = ${input.total} × F(${resNum},${input.sumDen}) = ${res}`;
      }
      s += drawExpr(expr.trim(), w / 2, cy, 19, 17, 'center');
    });
    return svgWrap(w, h, s);
  }
  throw new Error('Unknown mode: ' + input.mode);
}

function drawDecimalBoxE84HFix3(input) {
  if (!input || input.mode !== 'compareCircle') throw new Error('compareCircle mode required');
  const INK = '#2e2f3e';
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const txt = (t, x, y, fs = 17) =>
    `<text x="${Number(x).toFixed(1)}" y="${Number(y).toFixed(1)}" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="${INK}" text-anchor="middle" dominant-baseline="central">${esc(t)}</text>`;

  function strW(s, fs) {
    let w = 0;
    for (const ch of String(s)) {
      w += /[가-힣ㄱ-ㅎㅏ-ㅣ㉠-㉣]/.test(ch) ? fs * 0.96 : (ch === ' ' ? fs * 0.36 : fs * 0.62);
    }
    return w;
  }

  // 폭 420 이하, 테두리에서 12 이상 띄운다
  const fs = 17;
  const lw = strW(input.left, fs);
  const rw = strW(input.right, fs);
  const circR = 17;
  const gapCircle = 16;
  const innerPad = 24;
  const boxX = 12;
  const neededBoxW = Math.ceil(lw + rw + (circR + gapCircle) * 2 + innerPad * 2);
  const boxW = Math.min(396, Math.max(336, neededBoxW));
  const W = boxW + boxX * 2;
  const H = 84;
  const cy = H / 2;

  const leftAreaStart = boxX + 16;
  const rightAreaEnd = boxX + boxW - 16;
  const cx = boxX + boxW / 2;
  const leftCenter = (leftAreaStart + (cx - circR - 10)) / 2;
  const rightCenter = ((cx + circR + 10) + rightAreaEnd) / 2;

  let s = `<rect x="${boxX}" y="12" width="${boxW}" height="${H - 24}" rx="${input.rounded ? 12 : 0}" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`;
  s += txt(input.left, leftCenter, cy, fs);
  s += `<circle cx="${cx}" cy="${cy}" r="${circR}" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`;
  s += txt(input.right, rightCenter, cy, fs);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#ffffff"/>${s}</svg>`;
}

function drawWheelAndTableE117HFix3(input) {
  if (!input || input.mode !== 'wheel') throw new Error('wheel mode required');
  const INK = '#2e2f3e';
  const PAL = {
    '주황': ['#ffc27a', '#ff9933', '#d9741a'],
    '노랑': ['#fff09a', '#ffd43b', '#d9ab12'],
    '파랑': ['#9cc8ff', '#4d94f0', '#2f6fc4'],
  };
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const t = (str, x, y, fs = 17) =>
    `<text x="${Number(x).toFixed(1)}" y="${Number(y).toFixed(1)}" font-family="sans-serif" font-size="${Math.max(16, fs)}" font-weight="bold" fill="${INK}" text-anchor="middle" dominant-baseline="central">${esc(str)}</text>`;
  const circle = (cx, cy, r, fill = '#fff', stroke = INK, sw = 1.8) =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const line = (x1, y1, x2, y2, stroke = INK, sw = 1.8) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const cSym = (cx, cy, ch, fs = 17) =>
    circle(cx, cy, fs * 0.72, '#fff', INK, 1.6) + t(ch, cx, cy, fs);

  // 원을 키우고(지름 288, 반지름 144) 바깥 고리를 넓혀 모든 수가 칸 안에 6 이상 여백을 두고 들어가게 한다
  const W = 340, H = 316;
  const cx = W / 2, cy = H / 2;
  const rOuter = 144; // diameter = 288 (within 260~300)
  const rMid = 82;
  const rCenter = 38;

  let s = '';
  s += circle(cx, cy, rOuter, PAL['파랑'][0], INK, 2);
  s += circle(cx, cy, rMid, PAL['주황'][0], INK, 2);
  s += line(cx - rOuter, cy, cx + rOuter, cy, INK, 1.8);
  s += line(cx, cy - rOuter, cx, cy + rOuter, INK, 1.8);
  s += circle(cx, cy, rCenter, PAL['노랑'][0], INK, 2);
  s += t(input.center, cx, cy, 20);

  // Midpoint radius of inner ring: (38 + 82)/2 = 60 -> at 45 deg: 60 * cos(45) = 42.4
  const dI = 42.5;
  // Midpoint radius of outer ring: (82 + 144)/2 = 113 -> at 45 deg: 113 * cos(45) = 79.9
  // At (±80, ±80), distance to horizontal/vertical axis is 80 (half-width of 5-digit text is ~26, leaving 54px margin to axis;
  // and at y = ±80, outer circle x-boundary is sqrt(144^2 - 80^2) = 119.7, so 119.7 - (80 + 26) = 13.7px >= 6px margin!)
  const dO = 80;
  const posI = [[-dI, -dI], [dI, -dI], [-dI, dI], [dI, dI]];
  const posO = [[-dO, -dO], [dO, -dO], [-dO, dO], [dO, dO]];

  for (let i = 0; i < 4; i++) {
    s += t(input.inner[i], cx + posI[i][0], cy + posI[i][1], 17);
    const ov = input.outer[i];
    const ox = cx + posO[i][0], oy = cy + posO[i][1];
    if (typeof ov === 'string' && '㉠㉡㉢㉣'.includes(ov)) {
      s += cSym(ox, oy, ov, 17);
    } else if (ov === '□') {
      s += `<rect x="${(ox - 16).toFixed(1)}" y="${(oy - 14).toFixed(1)}" width="32" height="28" rx="4" fill="#ffffff" stroke="${INK}" stroke-width="1.8"/>`;
    } else {
      s += t(ov, ox, oy, 17);
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#ffffff"/>${s}</svg>`;
}

const NEW_TOOLS = { drawDivModelE92HFix3, drawAngleBasicE114HFix3, drawPolyAngleE115HFix3, drawStepEqe404aFix3, drawThreeFracArce506dFix3, drawFracDivZeroStepe602bFix3, drawNatDivFracStepe602bFix3, drawUnitRateBarE220HFix3, drawLongDivRoundE221HFix3, drawRatioFlowE222HFix3, drawPropLinkE225HFix3, drawPropDiagramE228HFix3, drawDecimalBoxE84HFix3, drawWheelAndTableE117HFix3 };
Object.assign(WS,NEW_TOOLS);}
{
function drawPolyAngleE115HFix4(input) {
  const INK = '#2e2f3e';
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const wrapSvg = (w, h, body) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#fff"/>${body}</svg>`;
  const txt = (t, x, y, sz = 16) =>
    `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="sans-serif" font-size="${sz}" font-weight="bold" fill="${INK}" text-anchor="middle" dominant-baseline="central">${esc(t)}</text>`;
  const poly = (pts, fill = '#F5FBF8') => {
    const p = pts.map(q => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(' ');
    return `<polygon points="${p}" fill="${fill}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
  };
  const seg = (p, q, sw = 2.4) =>
    `<line x1="${p.x.toFixed(1)}" y1="${p.y.toFixed(1)}" x2="${q.x.toFixed(1)}" y2="${q.y.toFixed(1)}" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round"/>`;
  const rMark = (V, P, Q, sz = 14) => {
    const a1 = Math.atan2(P.y - V.y, P.x - V.x), a2 = Math.atan2(Q.y - V.y, Q.x - V.x);
    const u1 = { x: Math.cos(a1) * sz, y: Math.sin(a1) * sz }, u2 = { x: Math.cos(a2) * sz, y: Math.sin(a2) * sz };
    return `<polyline points="${(V.x + u1.x).toFixed(1)},${(V.y + u1.y).toFixed(1)} ${(V.x + u1.x + u2.x).toFixed(1)},${(V.y + u1.y + u2.y).toFixed(1)} ${(V.x + u2.x).toFixed(1)},${(V.y + u2.y).toFixed(1)}" fill="none" stroke="#ED764B" stroke-width="2"/>`;
  };

  if (!input || input.mode !== 'quad') throw new Error('Only mode quad is supported');

  const W = 420, H = 260;
  const angs = input.angles || [
    { val: 90, label: '' },
    { val: 90, label: '' },
    { val: 90, label: '' },
    { val: 90, label: '' }
  ];
  const degA = Number(angs[0].val);
  const degB = Number(angs[1].val);
  const degC = Number(angs[2].val);
  const degD = Number(angs[3].val);
  const rad = d => d * Math.PI / 180;

  // angs = [TL(A), BL(B), BR(C), TR(D)]
  // In math coords (y up): B=(0,0), C=(baseW, 0).
  // Vector B->A has angle degB.
  // Vector C->D has angle 180 - degC.
  // Vector A->D has angle degB + 180 - degA = degB - degA + 180.
  const uBA = { x: Math.cos(rad(degB)), y: Math.sin(rad(degB)) };
  const uCD = { x: Math.cos(rad(180 - degC)), y: Math.sin(rad(180 - degC)) };
  const dirAD = { x: Math.cos(rad(degB + 180 - degA)), y: Math.sin(rad(degB + 180 - degA)) };

  const baseW = 200;
  const det = dirAD.x * (-uCD.y) - dirAD.y * (-uCD.x);

  let bestPts = null;
  let bestScore = -1;

  if (Math.abs(det) > 1e-6) {
    // Search lenBA over a wide range to find positive t (lenAD) and sLen (lenCD) with best min/max side ratio
    for (let step = 1; step <= 400; step++) {
      const lenBA = step * 2.5;
      const Ax = lenBA * uBA.x, Ay = lenBA * uBA.y;
      const dx = baseW - Ax, dy = -Ay;
      const lenAD = (dx * (-uCD.y) - dy * (-uCD.x)) / det;
      const lenCD = (dirAD.x * dy - dirAD.y * dx) / det;
      if (lenAD > 10 && lenCD > 10) {
        const sides = [baseW, lenBA, lenAD, lenCD];
        const minS = Math.min(...sides);
        const maxS = Math.max(...sides);
        const ratio = minS / maxS;
        if (ratio > bestScore) {
          bestScore = ratio;
          const Dx = baseW + lenCD * uCD.x, Dy = lenCD * uCD.y;
          bestPts = [
            { x: Ax, y: -Ay },
            { x: 0, y: 0 },
            { x: baseW, y: 0 },
            { x: Dx, y: -Dy }
          ];
        }
      }
    }
  } else {
    // Parallel AD and CD isn't possible for convex quad with degD < 180, but if BA and CD are parallel (degB + degC = 180)
    // and AD is parallel to BC (degA + degB = 180), det is sin(degD) which is > 0 since 0 < degD < 180.
    // Fallback parallelogram just in case:
    const lenBA = 150;
    const Ax = lenBA * uBA.x, Ay = lenBA * uBA.y;
    bestPts = [
      { x: Ax, y: -Ay },
      { x: 0, y: 0 },
      { x: baseW, y: 0 },
      { x: baseW + Ax, y: -Ay }
    ];
  }

  const hasExtL = Boolean(input.extLeft && String(input.extLeft).trim() !== '');
  const hasExtR = Boolean(input.extRight && String(input.extRight).trim() !== '');

  const minX = Math.min(...bestPts.map(p => p.x));
  const maxX = Math.max(...bestPts.map(p => p.x));
  const minY = Math.min(...bestPts.map(p => p.y));
  const maxY = Math.max(...bestPts.map(p => p.y));

  // Make polygon large (width >= 300 when possible, or well-proportioned within 420x260)
  const availW = (hasExtL && hasExtR) ? 270 : (hasExtL || hasExtR) ? 310 : 350;
  const availH = 204;
  const scaleX = availW / Math.max(1, maxX - minX);
  const scaleY = availH / Math.max(1, maxY - minY);
  const scale = Math.min(scaleX, scaleY);

  const scaledW = (maxX - minX) * scale;
  const scaledH = (maxY - minY) * scale;
  const extOffset = (hasExtL ? 32 : 0) - (hasExtR ? 32 : 0);
  const shiftX = (W - scaledW) / 2 - minX * scale + extOffset;
  const shiftY = (H - scaledH) / 2 - minY * scale;

  const pts = bestPts.map(p => ({
    x: p.x * scale + shiftX,
    y: p.y * scale + shiftY
  }));
  const [A, B, C, D] = pts;

  let out = poly([A, B, C, D], '#F5FBF8');

  const neighbors = [
    [D, B], // A (TL)
    [A, C], // B (BL)
    [B, D], // C (BR)
    [C, A]  // D (TR)
  ];

  const dist = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);

  // Place arcs and compute label positions with collision/edge clearance
  const labelItems = [];

  function drawArcOnly(V, P, Q, r, stroke = '#ED764B') {
    let a1 = Math.atan2(P.y - V.y, P.x - V.x), a2 = Math.atan2(Q.y - V.y, Q.x - V.x);
    let diff = a2 - a1;
    while (diff <= -Math.PI) diff += 2 * Math.PI;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    const sw = diff >= 0 ? 1 : 0, mid = a1 + diff / 2;
    const x1 = V.x + r * Math.cos(a1), y1 = V.y + r * Math.sin(a1);
    const x2 = V.x + r * Math.cos(a2), y2 = V.y + r * Math.sin(a2);
    const d = `M${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 0 ${sw} ${x2.toFixed(1)},${y2.toFixed(1)}`;
    return { svg: `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="2"/>`, mid, halfAngle: Math.abs(diff) / 2 };
  }

  for (let i = 0; i < 4; i++) {
    const info = angs[i] || {};
    const V = pts[i];
    const [P, Q] = neighbors[i];
    const isExtCorner = (i === 1 && hasExtL) || (i === 2 && hasExtR);
    const minArm = Math.min(dist(V, P), dist(V, Q));
    const arcR = Math.max(14, Math.min(22, minArm * 0.28));

    if (info.right) {
      out += rMark(V, P, Q, Math.min(14, minArm * 0.25));
      if (info.label && !isExtCorner) {
        const { mid, halfAngle } = drawArcOnly(V, P, Q, arcR, 'none');
        const sinH = Math.max(0.25, Math.sin(halfAngle));
        const lr = Math.max(34, (18 + 8) / sinH);
        labelItems.push({ text: String(info.label), V, mid, lr });
      }
    } else if (info.label && !isExtCorner) {
      const { svg, mid, halfAngle } = drawArcOnly(V, P, Q, arcR, '#ED764B');
      out += svg;
      const sinH = Math.max(0.25, Math.sin(halfAngle));
      const lr = Math.max(arcR + 18, (16 + 8) / sinH);
      labelItems.push({ text: String(info.label), V, mid, lr });
    }
  }

  if (hasExtL) {
    const extPtL = { x: B.x - 60, y: B.y };
    out += seg(B, extPtL);
    if (180 - degB === 90 && (String(input.extLeft).includes('90') || !input.extLeft)) {
      out += rMark(B, extPtL, A, 14);
    }
    const { svg, mid } = drawArcOnly(B, extPtL, A, 20, '#ED764B');
    out += svg;
    labelItems.push({ text: String(input.extLeft), V: B, mid, lr: 40 });
  }
  if (hasExtR) {
    const extPtR = { x: C.x + 60, y: C.y };
    out += seg(C, extPtR);
    if (180 - degC === 90 && (String(input.extRight).includes('90') || !input.extRight)) {
      out += rMark(C, D, extPtR, 14);
    }
    const { svg, mid } = drawArcOnly(C, D, extPtR, 20, '#ED764B');
    out += svg;
    labelItems.push({ text: String(input.extRight), V: C, mid, lr: 40 });
  }

  // Compute coordinates and resolve any label-label proximity so distance between boxes >= 8px
  const placed = labelItems.map(it => {
    const w = Math.max(20, it.text.length * 11 + 6);
    const h = 18;
    return {
      ...it,
      w,
      h,
      x: it.V.x + it.lr * Math.cos(it.mid),
      y: it.V.y + it.lr * Math.sin(it.mid)
    };
  });

  for (let iter = 0; iter < 12; iter++) {
    for (let i = 0; i < placed.length; i++) {
      for (let j = i + 1; j < placed.length; j++) {
        const a = placed[i], b = placed[j];
        const minDx = (a.w + b.w) / 2 + 8;
        const minDy = (a.h + b.h) / 2 + 8;
        const dx = Math.abs(a.x - b.x);
        const dy = Math.abs(a.y - b.y);
        if (dx < minDx && dy < minDy) {
          a.lr = Math.max(26, a.lr - 3);
          b.lr = Math.max(26, b.lr - 3);
          a.x = a.V.x + a.lr * Math.cos(a.mid);
          a.y = a.V.y + a.lr * Math.sin(a.mid);
          b.x = b.V.x + b.lr * Math.cos(b.mid);
          b.y = b.V.y + b.lr * Math.sin(b.mid);
        }
      }
    }
  }

  for (const p of placed) {
    const cx = Math.max(p.w / 2 + 8, Math.min(W - p.w / 2 - 8, p.x));
    const cy = Math.max(p.h / 2 + 8, Math.min(H - p.h / 2 - 8, p.y));
    out += txt(p.text, cx, cy, 16);
  }

  return wrapSvg(W, H, out);
}

function drawUnitRateBarE220HFix4(input) {
  if (!input || !input.den || !input.num) throw new Error('Invalid drawUnitRateBarE220HFix4 input');
  const INK = '#2e2f3e';
  const PAL = {
    '빨강': ['#ff8a8a', '#f05454', '#c23434'],
    '주황': ['#ffc27a', '#ff9933', '#d9741a'],
    '노랑': ['#fff09a', '#ffd43b', '#d9ab12'],
    '초록': ['#a6e3a1', '#5cc46a', '#3a9a4a'],
    '파랑': ['#9cc8ff', '#4d94f0', '#2f6fc4'],
    '보라': ['#d2b0ff', '#a070e8', '#7a4fc0'],
    '분홍': ['#ffc2dc', '#ff85b8', '#d95f92']
  };
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const txt = (t, x, y, fs = 16, anchor = 'middle') =>
    `<text x="${Number(x).toFixed(1)}" y="${Number(y).toFixed(1)}" font-family="sans-serif" font-size="${Math.max(15, fs)}" font-weight="bold" fill="${INK}" text-anchor="${anchor}" dominant-baseline="central">${esc(t)}</text>`;

  function fracSvg(n, d, cx, cy, fs = 16) {
    const s = Math.max(15, fs);
    const hw = Math.max(11, Math.max(String(n).length, String(d).length) * 5.5 + 5);
    return txt(String(n), cx, cy - 12, s) +
      `<line x1="${(cx - hw).toFixed(1)}" y1="${cy.toFixed(1)}" x2="${(cx + hw).toFixed(1)}" y2="${cy.toFixed(1)}" stroke="${INK}" stroke-width="1.8"/>` +
      txt(String(d), cx, cy + 12, s);
  }

  function blankBox(sym, cx, cy, w = 28, h = 25) {
    return `<rect x="${(cx - w / 2).toFixed(1)}" y="${(cy - h / 2).toFixed(1)}" width="${w}" height="${h}" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
      (sym && sym !== '□' ? txt(sym, cx, cy, 16) : '');
  }

  function barStage(x0, y, barW, den, shaded, fillHex, unitBar, tickLabel, innerVal) {
    const barH = 32;
    const cw = barW / den;
    let s = `<rect x="${x0}" y="${y}" width="${barW}" height="${barH}" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
    if (shaded > 0) {
      s += `<rect x="${x0}" y="${y}" width="${(cw * shaded).toFixed(1)}" height="${barH}" fill="${fillHex}" stroke="${INK}" stroke-width="2"/>`;
    }
    for (let i = 1; i < den; i++) {
      const tx = x0 + cw * i;
      s += `<line x1="${tx.toFixed(1)}" y1="${y}" x2="${tx.toFixed(1)}" y2="${y + barH}" stroke="${INK}" stroke-width="1.2" stroke-dasharray="3 3"/>`;
    }
    if (innerVal) {
      const shadedW = cw * shaded;
      const cy = y + barH / 2;
      if (innerVal.blank) {
        const neededW = 62;
        if (shadedW >= neededW + 8) {
          const cx = x0 + shadedW / 2;
          s += blankBox(innerVal.blank, cx - 14, cy, 26, 24);
          s += txt(innerVal.unit, cx + 16, cy, 16);
        } else {
          const cx = x0 + shadedW / 2;
          const badgeW = 64, badgeH = 26;
          const bx = Math.max(x0 + 2, cx - badgeW / 2);
          s += `<rect x="${bx.toFixed(1)}" y="${(cy - badgeH / 2).toFixed(1)}" width="${badgeW}" height="${badgeH}" rx="4" fill="#ffffff" fill-opacity="0.92"/>`;
          s += blankBox(innerVal.blank, bx + 17, cy, 24, 22);
          s += txt(innerVal.unit, bx + 46, cy, 15);
        }
      } else if (innerVal.frac) {
        const cx = x0 + shadedW / 2;
        const badgeW = 60, badgeH = 28;
        const bx = Math.max(x0 + 2, cx - badgeW / 2);
        s += `<rect x="${bx.toFixed(1)}" y="${(cy - badgeH / 2).toFixed(1)}" width="${badgeW}" height="${badgeH}" rx="4" fill="#ffffff" fill-opacity="0.92"/>`;
        s += fracSvg(innerVal.frac[0], innerVal.frac[1], bx + 16, cy, 15);
        s += txt(innerVal.unit, bx + 43, cy, 15);
      } else {
        const textStr = String(innerVal.text);
        const textW = textStr.length * 10 + 10;
        const cx = x0 + shadedW / 2;
        const bx = Math.max(x0 + 2, cx - textW / 2);
        s += `<rect x="${bx.toFixed(1)}" y="${(cy - 12).toFixed(1)}" width="${textW}" height="24" rx="4" fill="#ffffff" fill-opacity="0.88"/>`;
        s += txt(textStr, bx + textW / 2, cy, 16);
      }
    }
    const ly = y + barH + 8;
    s += `<line x1="${x0}" y1="${ly}" x2="${x0 + barW}" y2="${ly}" stroke="${INK}" stroke-width="1.6"/>`;
    for (let i = 0; i <= den; i++) {
      const tx = x0 + cw * i;
      s += `<line x1="${tx.toFixed(1)}" y1="${ly - 4}" x2="${tx.toFixed(1)}" y2="${ly + 4}" stroke="${INK}" stroke-width="1.5"/>`;
    }
    // Avoid overlap between '0' at x0 and tickLabel at idx=1 when den is large (e.g. den=12 => cw=24)
    const zeroX = (tickLabel && tickLabel.idx === 1 && cw < 28) ? x0 - 4 : x0;
    s += txt('0', zeroX, ly + 16, 16);
    if (tickLabel && tickLabel.idx > 0 && tickLabel.idx < den) {
      const tickX = x0 + cw * tickLabel.idx;
      const adjTickX = (tickLabel.idx === 1 && cw < 28) ? Math.max(tickX, x0 + 22) : tickX;
      s += fracSvg(tickLabel.n, tickLabel.d, adjTickX, ly + 22, 15);
    }
    s += txt(`1(${unitBar})`, x0 + barW + 10, ly + 16, 16, 'start');
    return s;
  }

  function downArrow(cx, yTop, label) {
    let s = `<path d="M${cx - 7},${yTop} L${cx + 7},${yTop} L${cx + 7},${yTop + 12} L${cx + 13},${yTop + 12} L${cx},${yTop + 22} L${cx - 13},${yTop + 12} L${cx - 7},${yTop + 12} Z" fill="#f3f4f6" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
    if (typeof label === 'string') {
      s += txt(label, cx + 38, yTop + 11, 16);
    } else if (label && label.blank) {
      s += txt(label.op, cx + 24, yTop + 11, 16);
      s += blankBox(label.blank, cx + 52, yTop + 11, 26, 24);
    }
    return s;
  }

  const pal = PAL[input.color || '파랑'] || PAL['파랑'];
  const fillHex = pal[0];
  const den = Number(input.den), num = Number(input.num);
  const unit = input.unit || 'kg', unitBar = input.unitBar || '시간';
  const blanks = input.blanks || ['㉠', '㉡', '㉢', '㉣'];
  const W = 412, x0 = 26, barW = 288;

  if (typeof input.val === 'string' && input.val.indexOf('/') >= 0) {
    const parts = input.val.split('/').map(Number);
    const vn = parts[0], vd = parts[1];
    let s = barStage(x0, 16, barW, den, num, fillHex, unitBar, { idx: num, n: num, d: den }, { frac: [vn, vd], unit });
    s += `<path d="M332,24 L382,24 L382,18 L396,32 L382,46 L382,40 L332,40 Z" fill="#e5e7eb" stroke="${INK}" stroke-width="1.5"/>`;
    s += txt(`÷ ${num}`, 360, 32, 16);
    const ey = 142;
    s += fracSvg(vn, vd, 30, ey, 16) + txt('÷', 54, ey, 17) + fracSvg(num, den, 78, ey, 16);
    s += txt('=', 102, ey, 17);
    s += fracSvg(vn, vd, 126, ey, 16) + txt('×', 150, ey, 17);
    s += txt('1', 176, ey - 12, 16) + `<line x1="162" y1="${ey}" x2="190" y2="${ey}" stroke="${INK}" stroke-width="1.8"/>`;
    s += blankBox(blanks[0], 176, ey + 15, 26, 24);
    s += txt('×', 206, ey, 17) + blankBox(blanks[1], 234, ey, 26, 24);
    s += txt('=', 262, ey, 17) + fracSvg(vn, vd, 286, ey, 16) + txt('×', 310, ey, 17);
    s += blankBox(blanks[2], 340, ey - 15, 26, 24) + `<line x1="324" y1="${ey}" x2="356" y2="${ey}" stroke="${INK}" stroke-width="1.8"/>` + blankBox(blanks[3], 340, ey + 15, 26, 24);
    const H = 190;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#ffffff"/>${s}</svg>`;
  }

  const val = Number(input.val);
  // Vertical separation:
  // barStage at y has bar [y..y+32], axis at y+40, fraction tick label centered at y+62 (bottom at y+82).
  // Next downArrow starts at y+92 (10px clear below fraction denominator), ends at y+114.
  // Next barStage starts at y+124.
  if (num === 1) {
    let s = barStage(x0, 12, barW, den, 1, fillHex, unitBar, { idx: 1, n: 1, d: den }, { blank: blanks[0], unit });
    s += downArrow(x0 + barW / 2, 104, { op: '×', blank: blanks[1] });
    s += barStage(x0, 136, barW, den, den, fillHex, unitBar, null, { blank: blanks[2], unit });
    const by = 212;
    s += `<rect x="24" y="${by}" width="364" height="54" rx="8" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
    const ey = by + 27;
    s += txt(`${val} ÷`, 86, ey, 17) + fracSvg(1, den, 120, ey, 16);
    s += txt(`= ${val} ×`, 168, ey, 17) + blankBox(blanks[1], 212, ey, 28, 25);
    s += txt('=', 246, ey, 17) + blankBox(blanks[2], 282, ey, 28, 25);
    const H = 278;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#ffffff"/>${s}</svg>`;
  }

  const unitVal = val / num;
  const has4Blanks = blanks.length >= 4;
  const midInner = has4Blanks ? { blank: blanks[1], unit } : { text: `${unitVal} ${unit}` };
  const topBlank = has4Blanks ? blanks[0] : null;
  const botBlank = has4Blanks ? blanks[3] : blanks[2];
  const eqB1 = has4Blanks ? blanks[0] : blanks[0];
  const eqB2 = has4Blanks ? blanks[2] : blanks[1];
  const eqB3 = has4Blanks ? blanks[3] : blanks[2];

  let s = barStage(x0, 10, barW, den, num, fillHex, unitBar, { idx: num, n: num, d: den }, { text: `${val} ${unit}` });
  s += downArrow(x0 + barW / 2, 102, topBlank ? { op: '÷', blank: topBlank } : `÷ ${num}`);
  s += barStage(x0, 134, barW, den, 1, fillHex, unitBar, { idx: 1, n: 1, d: den }, midInner);
  s += downArrow(x0 + barW / 2, 226, has4Blanks ? { op: '×', blank: blanks[2] } : `× ${den}`);
  s += barStage(x0, 258, barW, den, den, fillHex, unitBar, null, { blank: botBlank, unit });

  const by = 326;
  s += `<rect x="16" y="${by}" width="380" height="56" rx="8" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
  const ey = by + 28;
  s += txt(`${val} ÷`, 54, ey, 17) + fracSvg(num, den, 88, ey, 16);
  s += txt(`= ( ${val} ÷`, 144, ey, 17) + blankBox(eqB1, 192, ey, 28, 25);
  s += txt(') ×', 226, ey, 17) + blankBox(eqB2, 262, ey, 28, 25);
  s += txt('=', 294, ey, 17) + blankBox(eqB3, 330, ey, 30, 25);
  if (unit) s += txt(`(${unit})`, 368, ey, 16);
  const H = 394;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#ffffff"/>${s}</svg>`;
}

function drawLongDivRoundE221HFix4(input) {
  if (!input || !input.d || !input.dividend) throw new Error('Invalid drawLongDivRoundE221HFix4 input');
  const INK = '#2e2f3e';
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const txt = (t, x, y, fs = 17, anchor = 'middle') =>
    `<text x="${Number(x).toFixed(1)}" y="${Number(y).toFixed(1)}" font-family="sans-serif" font-size="${Math.max(16, fs)}" font-weight="bold" fill="${INK}" text-anchor="${anchor}" dominant-baseline="central">${esc(t)}</text>`;

  function tokW(t, fs) {
    if (/^F\([^)]+\)$/.test(t)) {
      const m = t.match(/^F\(([^,]+),([^)]+)\)$/);
      return Math.max(m[1].length, m[2].length) * fs * 0.65 + 12;
    }
    if (/^\[.+\]$/.test(t)) return 32;
    let w = 0;
    for (const ch of t) w += /[가-힣]/.test(ch) ? fs * 0.95 : fs * 0.58;
    return w;
  }

  function drawRichLine(rawLine, cx, y, fs) {
    // Ensure spacing around [..] box tokens so particles/words don't touch the box
    const line = String(rawLine)
      .replace(/([^\s])(\[[^\]]+\])/g, '$1 $2')
      .replace(/(\[[^\]]+\])([^\s.,])/g, '$1 $2');

    const parts = [];
    const re = /(\[[^\]]+\]|F\([^)]+\))/g;
    let last = 0, m;
    while ((m = re.exec(line)) !== null) {
      if (m.index > last) parts.push({ type: 'text', val: line.slice(last, m.index) });
      const tok = m[1];
      if (tok.startsWith('[')) parts.push({ type: 'box', val: tok.slice(1, -1) });
      else parts.push({ type: 'frac', val: tok });
      last = re.lastIndex;
    }
    if (last < line.length) parts.push({ type: 'text', val: line.slice(last) });

    let totalW = 0;
    parts.forEach(p => {
      if (p.type === 'box') p.w = 34;
      else if (p.type === 'frac') p.w = tokW(p.val, fs);
      else {
        let w = 0;
        for (const ch of p.val) w += ch === ' ' ? fs * 0.36 : (/[가-힣]/.test(ch) ? fs * 0.95 : fs * 0.58);
        p.w = w;
      }
      totalW += p.w;
    });

    let curX = cx - totalW / 2;
    let s = '';
    parts.forEach(p => {
      const tx = curX + p.w / 2;
      if (p.type === 'box') {
        s += `<rect x="${(curX + 3).toFixed(1)}" y="${(y - 12).toFixed(1)}" width="${(p.w - 6).toFixed(1)}" height="24" rx="3" fill="#ffffff" stroke="${INK}" stroke-width="1.6"/>`;
        if (p.val !== '□') s += txt(p.val, tx, y, fs);
      } else if (p.type === 'frac') {
        const fm = p.val.match(/^F\(([^,]+),([^)]+)\)$/);
        s += txt(fm[1], tx, y - 11, fs);
        s += `<line x1="${(curX + 2).toFixed(1)}" y1="${y}" x2="${(curX + p.w - 2).toFixed(1)}" y2="${y}" stroke="${INK}" stroke-width="1.6"/>`;
        s += txt(fm[2], tx, y + 12, fs);
      } else if (p.val) {
        s += txt(p.val, tx, y, fs);
      }
      curX += p.w;
    });
    return s;
  }

  function drawLongDiv(spec, ox, oy) {
    const { d, dividend, q = [], rows = [] } = spec;
    const fs = 18, colW = 24, rowH = 22;
    const dStr = String(d), divStr = String(dividend);

    const divDigits = [];
    let divDotCol = -1;
    for (let i = 0; i < divStr.length; i++) {
      if (divStr[i] === '.') {
        divDotCol = divDigits.length - 1;
      } else {
        divDigits.push(divStr[i]);
      }
    }

    const rawQ = Array.isArray(q) ? q : String(q).split('');
    const qTokens = [];
    let qDotIdx = -1;
    rawQ.forEach(tok => {
      if (tok === '.') qDotIdx = qTokens.length - 1;
      else qTokens.push(tok);
    });
    const qShift = (divDotCol >= 0 && qDotIdx >= 0) ? Math.max(0, divDotCol - qDotIdx) : 0;

    let maxCol = Math.max(divDigits.length, qShift + qTokens.length);
    rows.forEach(r => {
      const end = (r.colStart || 0) + r.tokens.filter(t => t !== '.').length;
      if (end > maxCol) maxCol = end;
    });

    const dW = dStr.length * 12 + 16;
    const startX = ox + dW + 8;
    const topY = oy + 14;
    const divY = topY + rowH + 2;
    let s = '';

    qTokens.forEach((tok, idx) => {
      const col = idx + qShift;
      const cx = startX + col * colW + colW / 2;
      if (/^\[.+\]$/.test(tok)) {
        const sym = tok.slice(1, -1);
        s += `<rect x="${(cx - 12).toFixed(1)}" y="${(topY - 12).toFixed(1)}" width="24" height="23" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`;
        if (sym !== '□') s += txt(sym, cx, topY, 17);
      } else if (tok === '……') {
        s += txt('……', cx + 10, topY, 17);
      } else {
        s += txt(tok, cx, topY, fs);
      }
      if (idx === qDotIdx) {
        s += `<circle cx="${(cx + colW * 0.5).toFixed(1)}" cy="${(topY + 7).toFixed(1)}" r="2.2" fill="${INK}"/>`;
      }
    });

    const barEndX = startX + maxCol * colW + 6;
    const bx = startX - 6, by = topY + 13;
    s += `<path d="M ${bx},${by} L ${barEndX},${by}" stroke="${INK}" stroke-width="1.8" fill="none"/>`;
    s += `<path d="M ${bx},${by} Q ${bx + 2},${divY + 6} ${bx - 6},${divY + 11}" stroke="${INK}" stroke-width="1.8" fill="none"/>`;

    s += txt(dStr, bx - 10 - dStr.length * 5, divY, fs);
    divDigits.forEach((ch, idx) => {
      const cx = startX + idx * colW + colW / 2;
      s += txt(ch, cx, divY, fs);
      if (idx === divDotCol) {
        s += `<circle cx="${(cx + colW * 0.5).toFixed(1)}" cy="${(divY + 7).toFixed(1)}" r="2.2" fill="${INK}"/>`;
      }
    });

    let curY = divY + rowH;
    rows.forEach(r => {
      const c0 = r.colStart || 0;
      let cIdx = c0;
      (r.tokens || []).forEach(tok => {
        if (tok === '.') {
          const prevCx = startX + (cIdx - 1) * colW + colW / 2;
          s += `<circle cx="${(prevCx + colW * 0.5).toFixed(1)}" cy="${(curY + 7).toFixed(1)}" r="2.2" fill="${INK}"/>`;
          return;
        }
        const cx = startX + cIdx * colW + colW / 2;
        if (/^\[.+\]$/.test(tok)) {
          const sym = tok.slice(1, -1);
          s += `<rect x="${(cx - 11).toFixed(1)}" y="${(curY - 11).toFixed(1)}" width="22" height="22" rx="2" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`;
          if (sym !== '□') s += txt(sym, cx, curY, 17);
        } else {
          s += txt(tok, cx, curY, fs);
        }
        cIdx++;
      });
      if (r.line) {
        const ly = curY + 11;
        s += `<line x1="${startX - 4}" y1="${ly}" x2="${barEndX}" y2="${ly}" stroke="${INK}" stroke-width="1.5"/>`;
        curY += 3;
      }
      curY += rowH;
    });

    const totalW = barEndX - ox + 6;
    const totalH = curY - oy - 6;
    return { svg: s, w: totalW, h: totalH };
  }

  const W = 408;
  const ld = drawLongDiv(input, 0, 0);
  const frame = input.frame || 'none';
  const boxPad = frame === 'none' ? 6 : 16;
  const divBoxH = ld.h + boxPad;
  const divX = (W - ld.w) / 2;
  let s = '', curY = 10;

  if (frame === 'pink') {
    const divBoxW = Math.max(200, ld.w + 40);
    const fx = (W - divBoxW) / 2;
    s += `<rect x="${fx}" y="${curY}" width="${divBoxW}" height="${divBoxH}" rx="10" fill="#fff" stroke="#f3c6d3" stroke-width="2.2"/>`;
    s += drawLongDiv(input, divX, curY + 8).svg;
    curY += divBoxH + 10;
  } else if (frame === 'rect') {
    s += `<rect x="14" y="${curY}" width="${W - 28}" height="${divBoxH}" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`;
    s += drawLongDiv(input, divX, curY + 8).svg;
    curY += divBoxH + 10;
  } else {
    s += drawLongDiv(input, divX, curY).svg;
    curY += ld.h + 10;
  }

  if (input.bottomBox && input.bottomBox.lines) {
    let lines = input.bottomBox.lines.slice();
    if (lines.length < 3 && lines.length > 0) {
      const full = lines.join(' ');
      const words = full.split(/\s+/);
      const third = Math.ceil(words.length / 3);
      lines = [
        words.slice(0, third).join(' '),
        words.slice(third, third * 2).join(' '),
        words.slice(third * 2).join(' ')
      ].filter(Boolean);
    }
    const lineH = 29;
    const padTop = 22;
    const padBot = 22;
    const bh = (lines.length - 1) * lineH + padTop + padBot;
    s += `<rect x="14" y="${curY}" width="${W - 28}" height="${bh}" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`;
    lines.forEach((ln, i) => {
      s += drawRichLine(ln, W / 2, curY + padTop + i * lineH, 16.5);
    });
    curY += bh + 12;
  } else {
    curY += 4;
  }

  const H = Math.max(120, Math.ceil(curY));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#ffffff"/>${s}</svg>`;
}

function drawRatioFlowE222HFix4(input) {
  if (!input || input.mode !== 'propSteps') throw new Error('propSteps mode required');
  const INK = '#2e2f3e';
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const txt = (t, x, y, fs = 16, anchor = 'middle') =>
    `<text x="${Number(x).toFixed(1)}" y="${Number(y).toFixed(1)}" font-family="sans-serif" font-size="${Math.max(15, fs)}" font-weight="bold" fill="${INK}" text-anchor="${anchor}" dominant-baseline="central">${esc(t)}</text>`;

  // Korean character = 1.0 * fs, numbers/spaces/punctuation = 0.6 * fs
  function strW(s, fs) {
    let w = 0;
    for (const ch of String(s)) {
      w += /[가-힣ㄱ-ㅎㅏ-ㅣ㉠-㉤]/.test(ch) ? fs * 1.0 : fs * 0.6;
    }
    return w;
  }

  // Normalize math expressions AND separate embedded [㉠] from attached particles (e.g. "[㉠]을" -> "[㉠] 을")
  function normalizeMathStr(str) {
    let s = String(str ?? '');
    s = s.replace(/(\[[^\]]+\]|\d+)과\s+(\[[^\]]+\]|\d+)\/(\[[^\]]+\]|\d+)/g, 'M($1,$2,$3)');
    s = s.replace(/(\[[^\]]+\]|\d+)\/(\[[^\]]+\]|\d+)/g, 'F($1,$2)');
    // Separate [..] when NOT inside F(...) or M(...)
    let out = '';
    let depth = 0;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if ((s[i] === 'F' || s[i] === 'M') && s[i + 1] === '(') {
        depth++;
        out += ch;
      } else if (ch === '(' && depth > 0) {
        depth++;
        out += ch;
      } else if (ch === ')' && depth > 0) {
        depth--;
        out += ch;
      } else if (depth === 0 && ch === '[') {
        if (out.length > 0 && !/\s/.test(out[out.length - 1])) out += ' ';
        const end = s.indexOf(']', i);
        if (end !== -1) {
          out += s.slice(i, end + 1);
          i = end;
          if (i + 1 < s.length && !/\s/.test(s[i + 1])) out += ' ';
        } else {
          out += ch;
        }
      } else {
        out += ch;
      }
    }
    return out;
  }

  function parseInner(s) {
    const m = String(s).match(/^F\(([^,]+),([^)]+)\)$/);
    if (m) return { type: 'frac', n: m[1].trim(), d: m[2].trim() };
    const mm = String(s).match(/^M\(([^,]+),([^,]+),([^)]+)\)$/);
    if (mm) return { type: 'mix', w: mm[1].trim(), n: mm[2].trim(), d: mm[3].trim() };
    if (/^\[.+\]$/.test(s)) return { type: 'box', t: s.slice(1, -1) };
    if (/^\(.+\)$/.test(s) && s.length <= 4) return { type: 'cir', t: s.slice(1, -1) };
    if (s === '->' || s === '⇒') return { type: 'arrow' };
    return { type: 'txt', t: s };
  }

  function tokW(tok, fs) {
    const p = parseInner(tok);
    if (p.type === 'box') return Math.max(28, strW(p.t, fs) + 10);
    if (p.type === 'cir') return 26;
    if (p.type === 'arrow') return 26;
    if (p.type === 'frac') {
      const ffs = Math.max(15, Math.round(fs * 0.9));
      return Math.max(tokW(p.n, ffs), tokW(p.d, ffs)) + 10;
    }
    if (p.type === 'mix') {
      const ffs = Math.max(15, Math.round(fs * 0.9));
      return tokW(p.w, fs) + 5 + Math.max(tokW(p.n, ffs), tokW(p.d, ffs)) + 10;
    }
    return strW(p.t, fs);
  }

  function tokH(tok, fs) {
    const p = parseInner(tok);
    if (p.type === 'frac' || p.type === 'mix') {
      const hasBox = (p.n && /^\[.+\]$/.test(p.n)) || (p.d && /^\[.+\]$/.test(p.d));
      return hasBox ? 62 : 48;
    }
    if (p.type === 'box' || p.type === 'cir') return 30;
    return fs + 10;
  }

  function drawTok(tok, x, cy, fs) {
    const p = parseInner(tok);
    const w = tokW(tok, fs);
    if (p.type === 'box') {
      const h = 25;
      return `<rect x="${x.toFixed(1)}" y="${(cy - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h}" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
        (p.t !== '□' ? txt(p.t, x + w / 2, cy, Math.max(15, fs - 1)) : '');
    }
    if (p.type === 'cir') {
      return `<circle cx="${(x + w / 2).toFixed(1)}" cy="${cy.toFixed(1)}" r="12" fill="#fff" stroke="${INK}" stroke-width="1.6"/>` +
        txt(p.t, x + w / 2, cy, Math.max(15, fs - 1));
    }
    if (p.type === 'arrow') {
      const y = cy;
      return `<path d="M${(x + 3).toFixed(1)},${y - 3} L${(x + 15).toFixed(1)},${y - 3} L${(x + 15).toFixed(1)},${y - 7} L${(x + 23).toFixed(1)},${y} L${(x + 15).toFixed(1)},${y + 7} L${(x + 15).toFixed(1)},${y + 3} L${(x + 3).toFixed(1)},${y + 3} Z" fill="#f3c6d8" stroke="#c05078" stroke-width="1.2"/>`;
    }
    if (p.type === 'frac') {
      const ffs = Math.max(15, Math.round(fs * 0.9));
      const nw = tokW(p.n, ffs), dw = tokW(p.d, ffs);
      const dyN = parseInner(p.n).type === 'box' ? -17 : -12;
      const dyD = parseInner(p.d).type === 'box' ? 17 : 13;
      return drawTok(p.n, x + (w - nw) / 2, cy + dyN, ffs) +
        `<line x1="${(x + 2).toFixed(1)}" y1="${cy.toFixed(1)}" x2="${(x + w - 2).toFixed(1)}" y2="${cy.toFixed(1)}" stroke="${INK}" stroke-width="1.8"/>` +
        drawTok(p.d, x + (w - dw) / 2, cy + dyD, ffs);
    }
    if (p.type === 'mix') {
      const ww = tokW(p.w, fs);
      const fracTok = `F(${p.n},${p.d})`;
      return drawTok(p.w, x, cy, fs) + drawTok(fracTok, x + ww + 5, cy, fs);
    }
    return txt(p.t, x + w / 2, cy, fs);
  }

  function splitLineToks(str) {
    const norm = normalizeMathStr(str);
    return norm.trim().split(/\s+/).filter(Boolean);
  }

  function gapForToks(prevTok, nextTok, fs) {
    const isJosa = /^[은는이가을를으로로와과도의에며고]$/.test(nextTok) || /^(으로|에서|입니다|합니다)[.,]?$/.test(nextTok);
    if (prevTok && /^\[.+\]$/.test(prevTok) && isJosa) return 3;
    return fs * 0.45;
  }

  function measureToks(toks, fs) {
    let w = 0, h = fs + 10;
    toks.forEach((t, i) => {
      if (i > 0) w += gapForToks(toks[i - 1], t, fs);
      w += tokW(t, fs);
      h = Math.max(h, tokH(t, fs));
    });
    return { w, h };
  }

  // Wrap tokens into 1 or 2+ lines within maxW.
  // For equations containing '=', prefer splitting right before '=' if the line exceeds maxW.
  function wrapRowToks(str, fs, maxW) {
    const toks = splitLineToks(str);
    const full = measureToks(toks, fs);
    if (full.w <= maxW || toks.length <= 1) return [toks];

    // Check if there is an '=' or '->' or '⇒' token to split before
    const eqIndices = [];
    toks.forEach((t, idx) => {
      if (idx > 0 && (t === '=' || t === '->' || t === '⇒')) eqIndices.push(idx);
    });

    if (eqIndices.length > 0) {
      // Choose the split point that keeps first line <= maxW (or closest to middle)
      let bestSplit = eqIndices[0];
      for (const idx of eqIndices) {
        const leftW = measureToks(toks.slice(0, idx), fs).w;
        if (leftW <= maxW) bestSplit = idx;
      }
      const line1 = toks.slice(0, bestSplit);
      const line2 = toks.slice(bestSplit);
      return [line1, line2];
    }

    // Greedy word-by-word wrapping for prose lines
    const lines = [];
    let cur = [];
    for (let i = 0; i < toks.length; i++) {
      const t = toks[i];
      const next = cur.concat([t]);
      // Don't strand a lone Korean particle at the start of a new line if possible
      const isNextJosa = i + 1 < toks.length && /^[은는이가을를으로로와과도의에][.,]?$/.test(toks[i + 1]);
      const testArr = isNextJosa ? next.concat([toks[i + 1]]) : next;
      if (cur.length > 0 && measureToks(testArr, fs).w > maxW) {
        lines.push(cur);
        cur = [t];
      } else {
        cur.push(t);
      }
    }
    if (cur.length > 0) lines.push(cur);
    return lines;
  }

  function drawTokLine(toks, x, cy, fs, align = 'left') {
    const m = measureToks(toks, fs);
    let curX = align === 'left' ? x : x - m.w / 2;
    let out = '';
    toks.forEach((t, i) => {
      if (i > 0) curX += gapForToks(toks[i - 1], t, fs);
      out += drawTok(t, curX, cy, fs);
      curX += tokW(t, fs);
    });
    return out;
  }

  const W = 420;
  const fs = 16;
  const rows = input.rows || [];
  let y = 14;
  let body = '';

  rows.forEach(r => {
    const hasBadge = Boolean(r.badge);
    const xStart = hasBadge ? 86 : 16;
    const maxW = W - xStart - 14;
    const wrapped = wrapRowToks(r.text, fs, maxW);
    const lineMetrics = wrapped.map(tks => measureToks(tks, fs));
    const totalH = lineMetrics.reduce((acc, m) => acc + m.h, 0) + (wrapped.length - 1) * 6;
    const rh = Math.max(38, totalH + 6);

    if (hasBadge) {
      const bx = 14;
      const by = y + Math.min(20, rh / 2);
      body += `<polygon points="${bx},${by - 14} ${bx + 52},${by - 14} ${bx + 62},${by} ${bx + 52},${by + 14} ${bx},${by + 14}" fill="#d6e8b8" stroke="#176E5C" stroke-width="1.2"/>`;
      body += txt(r.badge, bx + 27, by, 15);
    }

    let ly = y + (rh - totalH) / 2;
    wrapped.forEach((tks, idx) => {
      const lh = lineMetrics[idx].h;
      body += drawTokLine(tks, xStart, ly + lh / 2, fs, 'left');
      ly += lh + 6;
    });

    y += rh + 10;
  });

  if (input.footerBox) {
    const fMaxW = W - 56;
    const fLines = [];
    input.footerBox.forEach(l => {
      wrapRowToks(l, 16, fMaxW).forEach(tks => fLines.push(tks));
    });
    const fms = fLines.map(tks => measureToks(tks, 16));
    const fh = fms.reduce((a, m) => a + m.h + 8, 14);
    body += `<rect x="14" y="${y + 2}" width="${W - 28}" height="${fh}" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`;
    let fy = y + 12;
    fLines.forEach((tks, i) => {
      body += drawTokLine(tks, W / 2, fy + fms[i].h / 2, 16, 'center');
      fy += fms[i].h + 8;
    });
    y += fh + 12;
  }

  const H = Math.ceil(y + 6);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#ffffff"/>${body}</svg>`;
}

const NEW_TOOLS = { drawPolyAngleE115HFix4, drawUnitRateBarE220HFix4, drawLongDivRoundE221HFix4, drawRatioFlowE222HFix4 };
Object.assign(WS,NEW_TOOLS);}
{
const NEW_TOOLS = (function () {
  const C_BORDER = '#176E5C';
  const C_FILL = '#D9F0E9';
  const C_FILL_DARK = '#AEDDCF';
  const C_ARROW = '#ED764B';
  const C_ACCENT = '#E2553A';
  const C_TEXT = '#1B3A5B';
  const C_WHITE = '#FFFFFF';
  const FONT_FAMILY = "'Pretendard', 'Noto Sans KR', 'Malgun Gothic', sans-serif";

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normMinus(str) {
    return String(str).replace(/-/g, '−');
  }

  function isCircled(ch) {
    if (!ch || ch.length !== 1) return false;
    const code = ch.charCodeAt(0);
    return (code >= 0x3260 && code <= 0x327F) || (code >= 0x2460 && code <= 0x2473);
  }

  function isBlankChar(ch) {
    return ch === '□' || isCircled(ch);
  }

  function isSingleBlankToken(str) {
    const s = String(str).trim();
    if (s === '' || s === '□') return true;
    if (s.length === 1 && isCircled(s)) return true;
    return false;
  }

  function hasInlineBlank(str) {
    const s = String(str).trim();
    if (s.length <= 1) return false;
    if (/\s/.test(s) || /[()]/.test(s)) return false;
    for (let i = 0; i < s.length; i++) {
      if (isBlankChar(s[i])) return true;
    }
    return false;
  }

  function parseFraction(str) {
    const s = String(str).trim();
    const m = s.match(/^(-|\+|−)?(\d+)?\{([^{}\/]+)\/([^{}\/]+)\}$/);
    if (!m) return null;
    return {
      sign: m[1] ? normMinus(m[1]) : '',
      whole: m[2] || '',
      num: normMinus(m[3].trim()),
      den: normMinus(m[4].trim())
    };
  }

  function charWidth(ch, fs) {
    if (ch === '.' || ch === ',' || ch === ':' || ch === ';') return fs * 0.35;
    if (ch === ' ' || ch === '(' || ch === ')' || ch === '[' || ch === ']') return fs * 0.45;
    if (/[0-9a-zA-Z+\-−×÷=<>]/.test(ch)) return fs * 0.62;
    return fs * 0.96;
  }

  function measurePlainText(str, fs) {
    const s = normMinus(str);
    let w = 0;
    for (let i = 0; i < s.length; i++) {
      w += charWidth(s[i], fs);
    }
    return w;
  }

  function measureContent(str, fs, opts) {
    opts = opts || {};
    const s = String(str === undefined || str === null ? '' : str);
    const trimmed = s.trim();

    if (opts.allowBox !== false && isSingleBlankToken(trimmed)) {
      const boxS = opts.boxSize || Math.max(30, fs + 12);
      return { type: 'box', width: boxS, height: boxS, label: trimmed === '□' ? '' : trimmed };
    }

    const frac = parseFraction(trimmed);
    if (frac) {
      const ffs = Math.max(15, Math.round(fs * 0.85));
      const numW = isSingleBlankToken(frac.num) ? ffs + 10 : measurePlainText(frac.num, ffs);
      const denW = isSingleBlankToken(frac.den) ? ffs + 10 : measurePlainText(frac.den, ffs);
      const barW = Math.max(numW, denW, ffs * 0.9) + 10;
      const signW = frac.sign ? measurePlainText(frac.sign, fs) + 3 : 0;
      const wholeW = frac.whole ? measurePlainText(frac.whole, fs) + 4 : 0;
      const h = (isSingleBlankToken(frac.num) ? ffs + 12 : ffs + 4) + (isSingleBlankToken(frac.den) ? ffs + 12 : ffs + 4) + 8;
      return {
        type: 'frac',
        frac: frac,
        fs: fs,
        ffs: ffs,
        signW: signW,
        wholeW: wholeW,
        barW: barW,
        width: signW + wholeW + barW,
        height: Math.max(h, fs + 16)
      };
    }

    if (opts.allowInlineBox !== false && hasInlineBlank(trimmed)) {
      const bSize = Math.max(24, fs + 6);
      let w = 0;
      const items = [];
      const norm = normMinus(trimmed);
      for (let i = 0; i < norm.length; i++) {
        const ch = norm[i];
        if (isBlankChar(ch)) {
          items.push({ isBox: true, label: ch === '□' ? '' : ch, width: bSize });
          w += bSize + 2;
        } else {
          const cw = charWidth(ch, fs);
          items.push({ isBox: false, ch: ch, width: cw });
          w += cw + 1;
        }
      }
      return { type: 'inline', items: items, boxSize: bSize, width: Math.max(w, fs), height: bSize + 4, fs: fs };
    }

    const pw = measurePlainText(s, fs);
    return { type: 'text', text: normMinus(s), width: pw, height: fs + 6, fs: fs };
  }

  function svgText(txt, x, y, fs, opts) {
    opts = opts || {};
    const anchor = opts.anchor || 'middle';
    const weight = opts.weight || '700';
    const fill = opts.fill || C_TEXT;
    return `<text x="${Number(x).toFixed(1)}" y="${Number(y).toFixed(1)}" font-family="${FONT_FAMILY}" font-size="${fs}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" dominant-baseline="central">${esc(normMinus(txt))}</text>`;
  }

  function drawBlankBox(cx, cy, w, h, label, fs, opts) {
    opts = opts || {};
    const rx = opts.rx !== undefined ? opts.rx : 6;
    const stroke = opts.stroke || C_BORDER;
    const sw = opts.sw || 2.2;
    const fill = opts.fill || C_WHITE;
    let out = `<rect x="${(cx - w / 2).toFixed(1)}" y="${(cy - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
    if (label && label !== '□') {
      out += svgText(label, cx, cy, fs || 18, { fill: opts.textFill || C_TEXT, weight: '700' });
    }
    return out;
  }

  function renderContent(str, cx, cy, fs, opts) {
    opts = opts || {};
    const m = opts.measured || measureContent(str, fs, opts);
    if (m.type === 'box') {
      return drawBlankBox(cx, cy, m.width, m.height, m.label, Math.max(15, fs - 1), opts.boxOpts);
    }
    if (m.type === 'frac') {
      const f = m.frac;
      let startX = cx - m.width / 2;
      let out = '';
      if (f.sign) {
        out += svgText(f.sign, startX + (m.signW - 3) / 2, cy, m.fs, { fill: opts.fill });
        startX += m.signW;
      }
      if (f.whole) {
        out += svgText(f.whole, startX + (m.wholeW - 4) / 2, cy, m.fs, { fill: opts.fill });
        startX += m.wholeW;
      }
      const fcx = startX + m.barW / 2;
      const numIsBox = isSingleBlankToken(f.num);
      const denIsBox = isSingleBlankToken(f.den);
      const numOff = numIsBox ? (m.ffs + 10) / 2 + 5 : m.ffs * 0.65 + 4;
      const denOff = denIsBox ? (m.ffs + 10) / 2 + 5 : m.ffs * 0.65 + 4;

      if (numIsBox) {
        const bs = m.ffs + 8;
        out += drawBlankBox(fcx, cy - numOff, bs, bs, f.num === '□' ? '' : f.num, m.ffs - 1, { rx: 4, sw: 1.8 });
      } else {
        out += svgText(f.num, fcx, cy - numOff, m.ffs, { fill: opts.fill });
      }
      out += `<line x1="${(fcx - m.barW / 2 + 2).toFixed(1)}" y1="${cy.toFixed(1)}" x2="${(fcx + m.barW / 2 - 2).toFixed(1)}" y2="${cy.toFixed(1)}" stroke="${opts.fill || C_TEXT}" stroke-width="2" stroke-linecap="round"/>`;
      if (denIsBox) {
        const bs = m.ffs + 8;
        out += drawBlankBox(fcx, cy + denOff, bs, bs, f.den === '□' ? '' : f.den, m.ffs - 1, { rx: 4, sw: 1.8 });
      } else {
        out += svgText(f.den, fcx, cy + denOff, m.ffs, { fill: opts.fill });
      }
      return out;
    }
    if (m.type === 'inline') {
      let curX = cx - m.width / 2;
      let out = '';
      for (let i = 0; i < m.items.length; i++) {
        const it = m.items[i];
        const icx = curX + it.width / 2;
        if (it.isBox) {
          out += drawBlankBox(icx, cy, m.boxSize, m.boxSize, it.label, Math.max(15, m.fs - 2), { rx: 4, sw: 1.8 });
          curX += it.width + 2;
        } else {
          out += svgText(it.ch, icx, cy, m.fs, { fill: opts.fill });
          curX += it.width + 1;
        }
      }
      return out;
    }
    return svgText(m.text, cx, cy, m.fs, { fill: opts.fill, anchor: opts.anchor, weight: opts.weight });
  }

  function wrapSvg(W, H, body) {
    const vW = Math.ceil(W);
    const vH = Math.ceil(H);
    let dW = vW;
    let dH = vH;
    if (dW > 340) {
      dW = 340;
      dH = Math.round((vH * 340) / vW);
    }
    return `<svg viewBox="0 0 ${vW} ${vH}" width="${dW}" height="${dH}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  }

  function drawArrowHead(tipX, tipY, angleRad, size, color) {
    const s = size || 8;
    const a1 = angleRad + Math.PI * 0.82;
    const a2 = angleRad - Math.PI * 0.82;
    const x1 = tipX + s * Math.cos(a1);
    const y1 = tipY + s * Math.sin(a1);
    const x2 = tipX + s * Math.cos(a2);
    const y2 = tipY + s * Math.sin(a2);
    return `<polygon points="${tipX.toFixed(1)},${tipY.toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}" fill="${color || C_ARROW}"/>`;
  }

  /** drawCellsWS(input) : 수 띠(붙은 상자)·동그라미 연결·떨어진 상자 줄
   *  { cells:['1','2','□','4'], shape:'strip'|'circle'|'box', blank:[2](흰 바탕 칸 번호, 생략하면 '' □ ㉠~㉭ 칸),
   *    arcs:[[0,1],[1,2]](아래쪽 휜 화살표: 앞 칸 -> 뒤 칸), captions:[{at:1,text:'이전 수'}](아래 글, at 은 칸 번호 0부터, 소수 가능), cols: 한 줄 칸 수(생략하면 한 줄) } */
  function drawCellsWS(input) {
    const inp = input || {};
    const cells = inp.cells || [];
    const n = cells.length;
    if (n === 0) return wrapSvg(100, 50, '');

    const shape = inp.shape || 'box';
    const cols = inp.cols && inp.cols > 0 ? inp.cols : n;
    const rows = Math.ceil(n / cols);
    const blankSet = new Set(Array.isArray(inp.blank) ? inp.blank : []);
    const hasExplicitBlank = Array.isArray(inp.blank);

    const fs = 19;
    const measured = cells.map(c => measureContent(c, fs, { allowBox: false }));

    let maxW = 46;
    let maxH = 46;
    measured.forEach(m => {
      if (m.width + 20 > maxW) maxW = m.width + 20;
      if (m.height + 14 > maxH) maxH = m.height + 14;
    });

    const cellW = shape === 'circle' ? Math.max(48, maxW, maxH) : Math.max(50, maxW);
    const cellH = shape === 'circle' ? cellW : Math.max(46, maxH);
    const gapX = shape === 'strip' ? 0 : 18;
    const gapY = 22;

    const arcs = inp.arcs || [];
    const captions = inp.captions || [];

    const padX = 24;
    const padTop = 16;
    let extraBottom = 16;
    if (arcs.length > 0) extraBottom = Math.max(extraBottom, 38);
    if (captions.length > 0) extraBottom = Math.max(extraBottom, arcs.length > 0 ? 64 : 44);

    let gridW = cols * cellW + (cols - 1) * gapX;
    let minX = padX;
    let maxX = padX + gridW;

    const getCellCenter = (idx) => {
      const r = Math.floor(idx / cols);
      const c = idx - r * cols;
      const cx = padX + c * (cellW + gapX) + cellW / 2;
      const cy = padTop + r * (cellH + gapY) + cellH / 2;
      return { cx, cy, r, c };
    };

    const capFs = 16;
    captions.forEach(cap => {
      const at = Number(cap.at || 0);
      const cx = padX + at * (cellW + gapX) + cellW / 2;
      const tw = measurePlainText(cap.text || '', capFs) + 16;
      if (cx - tw / 2 < minX) minX = cx - tw / 2;
      if (cx + tw / 2 > maxX) maxX = cx + tw / 2;
    });

    const shiftX = minX < 14 ? 14 - minX : 0;
    const totalW = Math.max(gridW + padX * 2, maxX + shiftX + 14);
    const totalH = padTop + rows * cellH + (rows - 1) * gapY + extraBottom;

    let out = '';

    if (shape === 'circle' || shape === 'box') {
      for (let r = 0; r < rows; r++) {
        const startIdx = r * cols;
        const endIdx = Math.min(n - 1, (r + 1) * cols - 1);
        if (endIdx > startIdx) {
          const p1 = getCellCenter(startIdx);
          const p2 = getCellCenter(endIdx);
          out += `<line x1="${(p1.cx + shiftX).toFixed(1)}" y1="${p1.cy.toFixed(1)}" x2="${(p2.cx + shiftX).toFixed(1)}" y2="${p2.cy.toFixed(1)}" stroke="${C_BORDER}" stroke-width="2.5"/>`;
        }
      }
    }

    for (let i = 0; i < n; i++) {
      const raw = String(cells[i] === undefined || cells[i] === null ? '' : cells[i]).trim();
      const isAutoBlank = isSingleBlankToken(raw);
      const isBlank = hasExplicitBlank ? blankSet.has(i) : isAutoBlank;
      const { cx: rawCx, cy } = getCellCenter(i);
      const cx = rawCx + shiftX;
      const fill = isBlank ? C_WHITE : C_FILL;
      const x0 = cx - cellW / 2;
      const y0 = cy - cellH / 2;

      if (shape === 'circle') {
        const rad = cellW / 2;
        out += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rad.toFixed(1)}" fill="${fill}" stroke="${C_BORDER}" stroke-width="2.4"/>`;
      } else if (shape === 'strip') {
        out += `<rect x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${cellW.toFixed(1)}" height="${cellH.toFixed(1)}" fill="${fill}" stroke="${C_BORDER}" stroke-width="2.4"/>`;
      } else {
        out += `<rect x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${cellW.toFixed(1)}" height="${cellH.toFixed(1)}" rx="8" fill="${fill}" stroke="${C_BORDER}" stroke-width="2.4"/>`;
      }

      const displayStr = raw === '□' ? '' : raw;
      if (displayStr !== '') {
        out += renderContent(displayStr, cx, cy, fs, { measured: measured[i] });
      }
    }

    const bottomEdgeY = padTop + rows * cellH + (rows - 1) * gapY;

    arcs.forEach(pair => {
      if (!Array.isArray(pair) || pair.length < 2) return;
      const p1 = getCellCenter(pair[0]);
      const p2 = getCellCenter(pair[1]);
      const x1 = p1.cx + shiftX;
      const x2 = p2.cx + shiftX;
      const yStart = p1.cy + cellH / 2 + 3;
      const yEnd = p2.cy + cellH / 2 + 4;
      const dir = x2 >= x1 ? 1 : -1;
      const sx = x1 + dir * 4;
      const ex = x2 - dir * 5;
      const ctrlX = (sx + ex) / 2;
      const ctrlY = Math.max(yStart, yEnd) + 22;

      out += `<path d="M ${sx.toFixed(1)} ${yStart.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${ex.toFixed(1)} ${yEnd.toFixed(1)}" fill="none" stroke="${C_ARROW}" stroke-width="2.2" stroke-linecap="round"/>`;
      const ang = Math.atan2(yEnd - ctrlY, ex - ctrlX);
      out += drawArrowHead(ex, yEnd, ang, 7.5, C_ARROW);
    });

    captions.forEach(cap => {
      const at = Number(cap.at || 0);
      const cx = padX + at * (cellW + gapX) + cellW / 2 + shiftX;
      const baseY = bottomEdgeY + (arcs.length > 0 ? 24 : 4);
      const textY = baseY + 24;

      if (Math.abs(at - Math.round(at)) > 0.01) {
        const i1 = Math.floor(at);
        const i2 = Math.ceil(at);
        const c1 = padX + i1 * (cellW + gapX) + cellW / 2 + shiftX;
        const c2 = padX + i2 * (cellW + gapX) + cellW / 2 + shiftX;
        out += `<path d="M ${c1.toFixed(1)} ${(baseY + 2).toFixed(1)} L ${c1.toFixed(1)} ${(baseY + 9).toFixed(1)} L ${c2.toFixed(1)} ${(baseY + 9).toFixed(1)} L ${c2.toFixed(1)} ${(baseY + 2).toFixed(1)}" fill="none" stroke="${C_ARROW}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
        out += `<line x1="${cx.toFixed(1)}" y1="${(baseY + 9).toFixed(1)}" x2="${cx.toFixed(1)}" y2="${(baseY + 14).toFixed(1)}" stroke="${C_ARROW}" stroke-width="2" stroke-linecap="round"/>`;
      } else {
        out += `<line x1="${cx.toFixed(1)}" y1="${(baseY + 12).toFixed(1)}" x2="${cx.toFixed(1)}" y2="${(baseY + 3).toFixed(1)}" stroke="${C_ARROW}" stroke-width="2" stroke-linecap="round"/>`;
        out += drawArrowHead(cx, baseY + 1, -Math.PI / 2, 6.5, C_ARROW);
      }
      out += svgText(cap.text || '', cx, textY, capFs, { fill: C_TEXT, weight: '700' });
    });

    return wrapSvg(totalW, totalH, out);
  }

  /** drawFlowWS(input) : 수와 화살표 흐름  3 --+1--> □
   *  { nodes:['3','□','□'], arrows:[{label:'+1',dir:1},{label:'×2',dir:1}](nodes 보다 하나 적게, dir -1 이면 왼쪽 방향), box:[1,2](상자로 감쌀 노드 번호, 생략하면 빈칸 글자만) } */
  function drawFlowWS(input) {
    const inp = input || {};
    const nodes = inp.nodes || [];
    const arrows = inp.arrows || [];
    const n = nodes.length;
    if (n === 0) return wrapSvg(100, 50, '');

    const hasExplicitBox = Array.isArray(inp.box);
    const boxSet = new Set(hasExplicitBox ? inp.box : []);

    const fs = 19;
    const labelFs = 15;
    const nodeInfos = nodes.map((nd, i) => {
      const raw = String(nd === undefined || nd === null ? '' : nd).trim();
      const isAutoBlank = isSingleBlankToken(raw);
      const isBoxed = hasExplicitBox ? boxSet.has(i) : true;
      const m = measureContent(raw, fs, { allowBox: false });
      const w = Math.max(48, m.width + 22);
      const h = Math.max(44, m.height + 14);
      return { raw, isAutoBlank, isBoxed, m, w, h };
    });

    const arrowInfos = [];
    let hasLabel = false;
    for (let i = 0; i < n - 1; i++) {
      const ar = arrows[i] || {};
      const lbl = ar.label ? String(ar.label).trim() : '';
      if (lbl) hasLabel = true;
      const lw = lbl ? Math.max(42, measurePlainText(lbl, labelFs) + 18) : 0;
      const span = Math.max(52, lw + 22);
      arrowInfos.push({ label: lbl, dir: ar.dir === -1 ? -1 : 1, lw, span });
    }

    const padX = 16;
    const padTop = hasLabel ? 30 : 14;
    const padBot = 14;
    const maxNodeH = Math.max(...nodeInfos.map(d => d.h));
    const cy = padTop + maxNodeH / 2;

    let curX = padX;
    let out = '';

    for (let i = 0; i < n; i++) {
      const nd = nodeInfos[i];
      const cx = curX + nd.w / 2;
      if (nd.isBoxed) {
        const fill = nd.isAutoBlank ? C_WHITE : C_FILL;
        out += `<rect x="${curX.toFixed(1)}" y="${(cy - nd.h / 2).toFixed(1)}" width="${nd.w.toFixed(1)}" height="${nd.h.toFixed(1)}" rx="8" fill="${fill}" stroke="${C_BORDER}" stroke-width="2.3"/>`;
      }
      const disp = nd.raw === '□' ? '' : nd.raw;
      if (disp !== '') {
        out += renderContent(disp, cx, cy, fs, { measured: nd.m });
      }
      curX += nd.w;

      if (i < n - 1) {
        const ar = arrowInfos[i];
        const ax1 = curX + 6;
        const ax2 = curX + ar.span - 6;
        const amx = (ax1 + ax2) / 2;

        if (ar.dir === -1) {
          out += `<line x1="${ax2.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${(ax1 + 4).toFixed(1)}" y2="${cy.toFixed(1)}" stroke="${C_ARROW}" stroke-width="2.5" stroke-linecap="round"/>`;
          out += drawArrowHead(ax1, cy, Math.PI, 8.5, C_ARROW);
        } else {
          out += `<line x1="${ax1.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${(ax2 - 4).toFixed(1)}" y2="${cy.toFixed(1)}" stroke="${C_ARROW}" stroke-width="2.5" stroke-linecap="round"/>`;
          out += drawArrowHead(ax2, cy, 0, 8.5, C_ARROW);
        }

        if (ar.label) {
          const pillH = 24;
          const pillY = cy - 22;
          out += `<rect x="${(amx - ar.lw / 2).toFixed(1)}" y="${(pillY - pillH / 2).toFixed(1)}" width="${ar.lw.toFixed(1)}" height="${pillH}" rx="12" fill="${C_WHITE}" stroke="${C_ARROW}" stroke-width="1.8"/>`;
          out += svgText(ar.label, amx, pillY, labelFs, { fill: C_ACCENT, weight: '700' });
        }
        curX += ar.span;
      }
    }

    const totalW = curX + padX;
    const totalH = padTop + maxNodeH + padBot;
    return wrapSvg(totalW, totalH, out);
  }

  function tokenizeVertNum(str) {
    const s = String(str === undefined || str === null ? '' : str).trim();
    if (!s) return [];
    return s.split('');
  }

  /** drawVerticalWS(input) : 세로셈
   *  { rows:['  45','+ 32'] 대신 { top:'45', bottom:'32', op:'+'|'-'|'×', result:''(빈칸이면 결과 자리를 비움)|'77'|'7□', carry:['1',''](위에 작은 상자, 왼쪽부터, 생략 가능), partials:['135','900'](곱셈 중간 줄, 생략 가능) }
   *  숫자 안의 □ ㉠ 은 그 자리에 작은 상자를 그린다. 소수점 '.' 은 좁게 맞춘다. */
  function drawVerticalWS(input) {
    const inp = input || {};

    if (Array.isArray(inp.rows) && inp.top === undefined) {
      const r0 = String(inp.rows[0] || '').trim();
      const r1 = String(inp.rows[1] || '').trim();
      const m = r1.match(/^([+\-−×])\s*(.*)$/);
      return drawVerticalWS({
        top: r0,
        op: m ? m[1] : '+',
        bottom: m ? m[2] : r1,
        result: inp.result !== undefined ? inp.result : ''
      });
    }

    const topStr = String(inp.top !== undefined ? inp.top : '');
    const botStr = String(inp.bottom !== undefined ? inp.bottom : '');
    const opStr = normMinus(inp.op || '+');
    const resStr = String(inp.result !== undefined ? inp.result : '');
    const carryArr = Array.isArray(inp.carry) ? inp.carry : null;
    const partials = Array.isArray(inp.partials) ? inp.partials : [];

    const topChars = tokenizeVertNum(topStr);
    const botChars = tokenizeVertNum(botStr);
    const resSingleBlank = isSingleBlankToken(resStr) && resStr.trim() !== '';
    const resChars = resSingleBlank ? [] : tokenizeVertNum(resStr);
    const partCharsList = partials.map(p => tokenizeVertNum(p));

    const maxCols = Math.max(
      topChars.length,
      botChars.length,
      resChars.length,
      carryArr ? carryArr.length : 0,
      ...partCharsList.map(p => p.length),
      1
    );

    const colWidths = new Array(maxCols).fill(32);
    const checkNarrow = (arr) => {
      for (let i = 0; i < arr.length; i++) {
        const colIdx = maxCols - arr.length + i;
        if (arr[i] === '.') {
          colWidths[colIdx] = Math.min(colWidths[colIdx], 14);
        } else {
          colWidths[colIdx] = Math.max(colWidths[colIdx], 32);
        }
      }
    };
    for (let c = 0; c < maxCols; c++) colWidths[c] = 14;
    checkNarrow(topChars);
    checkNarrow(botChars);
    if (!resSingleBlank) checkNarrow(resChars);
    partCharsList.forEach(checkNarrow);
    for (let c = 0; c < maxCols; c++) {
      if (colWidths[c] < 20) {
        const hasNonDot = [topChars, botChars, resChars, ...partCharsList].some(arr => {
          const idx = arr.length - (maxCols - c);
          return idx >= 0 && arr[idx] !== '.';
        });
        if (hasNonDot) colWidths[c] = 32;
      }
    }

    const padX = 20;
    const opColW = 30;
    const colCenters = [];
    let accX = padX + opColW;
    for (let c = 0; c < maxCols; c++) {
      colCenters.push(accX + colWidths[c] / 2);
      accX += colWidths[c];
    }
    const lineLeft = padX + 2;
    const lineRight = accX + 6;
    const totalW = lineRight + padX;

    const fs = 22;
    const rowH = 38;
    let curY = 14;
    let out = '';

    if (carryArr && carryArr.some(c => String(c).trim() !== '')) {
      const carryY = curY + 13;
      const offset = maxCols - carryArr.length;
      for (let i = 0; i < carryArr.length; i++) {
        const val = String(carryArr[i] || '').trim();
        if (!val) continue;
        const cIdx = offset + i;
        if (cIdx >= 0 && cIdx < maxCols) {
          const cx = colCenters[cIdx];
          if (isBlankChar(val)) {
            out += drawBlankBox(cx, carryY, 24, 24, val === '□' ? '' : val, 15, { rx: 4, sw: 1.8 });
          } else {
            out += drawBlankBox(cx, carryY, 24, 24, val, 15, { rx: 4, sw: 1.6, fill: C_FILL });
          }
        }
      }
      curY += 32;
    }

    const drawDigitRow = (chars, y) => {
      const offset = maxCols - chars.length;
      for (let i = 0; i < chars.length; i++) {
        const ch = chars[i];
        const cx = colCenters[offset + i];
        if (isBlankChar(ch)) {
          out += drawBlankBox(cx, y, 28, 28, ch === '□' ? '' : ch, 17, { rx: 5, sw: 2 });
        } else {
          out += svgText(ch, cx, y, fs);
        }
      }
    };

    const topY = curY + rowH / 2;
    drawDigitRow(topChars, topY);
    curY += rowH;

    const botY = curY + rowH / 2;
    out += svgText(opStr, padX + opColW / 2, botY, fs);
    drawDigitRow(botChars, botY);
    curY += rowH + 4;

    out += `<line x1="${lineLeft.toFixed(1)}" y1="${curY.toFixed(1)}" x2="${lineRight.toFixed(1)}" y2="${curY.toFixed(1)}" stroke="${C_TEXT}" stroke-width="2.2" stroke-linecap="round"/>`;
    curY += 6;

    if (partCharsList.length > 0) {
      for (let p = 0; p < partCharsList.length; p++) {
        const py = curY + rowH / 2;
        drawDigitRow(partCharsList[p], py);
        curY += rowH;
      }
      curY += 2;
      out += `<line x1="${lineLeft.toFixed(1)}" y1="${curY.toFixed(1)}" x2="${lineRight.toFixed(1)}" y2="${curY.toFixed(1)}" stroke="${C_TEXT}" stroke-width="2.2" stroke-linecap="round"/>`;
      curY += 6;
    }

    const resY = curY + rowH / 2;
    if (resStr.trim() === '') {
      curY += rowH;
    } else if (resSingleBlank) {
      const spanCols = Math.max(topChars.length, botChars.length, 1);
      const startCol = maxCols - spanCols;
      const leftEdge = colCenters[startCol] - colWidths[startCol] / 2 + 2;
      const rightEdge = colCenters[maxCols - 1] + colWidths[maxCols - 1] / 2 - 2;
      const boxW = Math.max(32, rightEdge - leftEdge);
      const boxCx = (leftEdge + rightEdge) / 2;
      const lbl = resStr.trim() === '□' ? '' : resStr.trim();
      out += drawBlankBox(boxCx, resY, boxW, 30, lbl, 18, { rx: 5, sw: 2 });
      curY += rowH;
    } else {
      drawDigitRow(resChars, resY);
      curY += rowH;
    }

    const totalH = curY + 12;
    return wrapSvg(totalW, totalH, out);
  }

  /** drawDivisionWS(input) : 나눗셈 세로 형식  { divisor:'4', dividend:'92', quotient:'23'|''|'2□', steps:['8','12','12','0'](아래 계산 줄, 생략 가능; 줄마다 오른쪽 맞춤 위치는 shift:[1,0,0,0] 칸) } */
  function drawDivisionWS(input) {
    const inp = input || {};
    const divisorStr = String(inp.divisor !== undefined ? inp.divisor : '');
    const dividendStr = String(inp.dividend !== undefined ? inp.dividend : '');
    const quotientStr = String(inp.quotient !== undefined ? inp.quotient : '');
    const steps = Array.isArray(inp.steps) ? inp.steps : [];
    const shift = Array.isArray(inp.shift) ? inp.shift : [];

    const divdChars = tokenizeVertNum(dividendStr);
    const dvsrChars = tokenizeVertNum(divisorStr);
    const quotSingleBlank = isSingleBlankToken(quotientStr) && quotientStr.trim() !== '' && divdChars.length > 1;
    const quotChars = quotSingleBlank ? [] : tokenizeVertNum(quotientStr);

    const numCols = Math.max(divdChars.length, quotChars.length, 1);
    const colW = 32;
    const rowH = 36;
    const fs = 21;

    const padX = 20;
    const dvsrW = Math.max(28, dvsrChars.length * 26);
    const bracketGap = 14;
    const gridStartX = padX + dvsrW + bracketGap;
    const colCenters = [];
    for (let c = 0; c < numCols; c++) {
      colCenters.push(gridStartX + c * colW + colW / 2);
    }
    const lineRight = gridStartX + numCols * colW + 8;
    const totalW = lineRight + padX;

    let curY = 14;
    let out = '';

    const drawAlignedChars = (chars, y, rightOffsetCols) => {
      const ro = rightOffsetCols || 0;
      const endCol = numCols - 1 - ro;
      const startCol = endCol - chars.length + 1;
      for (let i = 0; i < chars.length; i++) {
        const cIdx = startCol + i;
        const cx = cIdx >= 0 && cIdx < numCols
          ? colCenters[cIdx]
          : gridStartX + cIdx * colW + colW / 2;
        const ch = chars[i];
        if (isBlankChar(ch)) {
          out += drawBlankBox(cx, y, 27, 27, ch === '□' ? '' : ch, 17, { rx: 5, sw: 2 });
        } else {
          out += svgText(ch, cx, y, fs);
        }
      }
    };

    const quotY = curY + rowH / 2;
    if (quotientStr.trim() !== '') {
      if (quotSingleBlank) {
        const leftEdge = colCenters[0] - colW / 2 + 2;
        const rightEdge = colCenters[numCols - 1] + colW / 2 - 2;
        const bw = Math.max(30, rightEdge - leftEdge);
        const lbl = quotientStr.trim() === '□' ? '' : quotientStr.trim();
        out += drawBlankBox((leftEdge + rightEdge) / 2, quotY, bw, 28, lbl, 17, { rx: 5, sw: 2 });
      } else {
        drawAlignedChars(quotChars, quotY, 0);
      }
    }
    curY += rowH + 2;

    const bracketTopY = curY;
    const divdY = curY + rowH / 2 + 2;
    const bracketBotY = curY + rowH + 2;
    const curveX = gridStartX - 4;

    out += `<path d="M ${(curveX - 6).toFixed(1)} ${bracketBotY.toFixed(1)} Q ${(curveX + 4).toFixed(1)} ${divdY.toFixed(1)} ${(curveX - 2).toFixed(1)} ${bracketTopY.toFixed(1)} L ${lineRight.toFixed(1)} ${bracketTopY.toFixed(1)}" fill="none" stroke="${C_TEXT}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`;

    for (let i = 0; i < dvsrChars.length; i++) {
      const cx = padX + (dvsrW / dvsrChars.length) * (i + 0.5);
      const ch = dvsrChars[i];
      if (isBlankChar(ch)) {
        out += drawBlankBox(cx, divdY, 26, 26, ch === '□' ? '' : ch, 16, { rx: 4, sw: 2 });
      } else {
        out += svgText(ch, cx, divdY, fs);
      }
    }

    drawAlignedChars(divdChars, divdY, 0);
    curY = bracketBotY + 2;

    for (let s = 0; s < steps.length; s++) {
      const stChars = tokenizeVertNum(steps[s]);
      const sh = Number(shift[s] || 0);
      const sy = curY + rowH / 2;
      drawAlignedChars(stChars, sy, sh);
      curY += rowH;

      if (s % 2 === 0 && s < steps.length - 1) {
        out += `<line x1="${(gridStartX - 2).toFixed(1)}" y1="${(curY + 1).toFixed(1)}" x2="${lineRight.toFixed(1)}" y2="${(curY + 1).toFixed(1)}" stroke="${C_TEXT}" stroke-width="2" stroke-linecap="round"/>`;
        curY += 4;
      }
    }

    const totalH = curY + 12;
    return wrapSvg(totalW, totalH, out);
  }

  /** drawLinesWS(input) : 식·글 여러 줄 (빈칸은 상자, 분수는 세로)
   *  { lines:[['3','+','□','=','8'], ['{1/2}','+','{1/3}','=','□']], boxed:false(전체를 테두리로 감쌈) }  한 칸(token)은 짧은 글 */
  function drawLinesWS(input) {
    const inp = input || {};
    const rawLines = inp.lines || [];
    if (rawLines.length === 0) return wrapSvg(100, 50, '');

    const lines = rawLines.map(ln => Array.isArray(ln) ? ln : [String(ln)]);
    const boxed = Boolean(inp.boxed);
    const fs = 20;

    const allSingleToken = lines.length > 1 && lines.every(ln => ln.length === 1);
    const sameMultiCols = lines.length > 1 && lines.every(ln => ln.length === lines[0].length && ln.length > 1);

    const measuredLines = lines.map(ln => ln.map(tok => measureContent(tok, fs)));

    const rowHeights = measuredLines.map(ml => {
      let mh = 42;
      ml.forEach(m => {
        if (m.height + 12 > mh) mh = m.height + 12;
      });
      return mh;
    });

    const tokenGap = 14;
    let colMaxWidths = [];
    if (sameMultiCols) {
      const cLen = lines[0].length;
      colMaxWidths = new Array(cLen).fill(24);
      measuredLines.forEach(ml => {
        ml.forEach((m, c) => {
          if (m.width > colMaxWidths[c]) colMaxWidths[c] = m.width;
        });
      });
    }

    const lineWidths = measuredLines.map(ml => {
      if (sameMultiCols) {
        return colMaxWidths.reduce((a, b) => a + b, 0) + (ml.length - 1) * tokenGap;
      }
      return ml.reduce((acc, m) => acc + m.width, 0) + Math.max(0, ml.length - 1) * tokenGap;
    });

    const maxContentW = Math.max(...lineWidths, 80);
    const padX = boxed ? 28 : 18;
    const padY = boxed ? 22 : 12;
    const rowGap = 10;

    const totalW = maxContentW + padX * 2;
    const totalH = rowHeights.reduce((a, b) => a + b, 0) + (lines.length - 1) * rowGap + padY * 2;

    let out = '';
    if (boxed) {
      out += `<rect x="10" y="10" width="${(totalW - 20).toFixed(1)}" height="${(totalH - 20).toFixed(1)}" rx="10" fill="${C_FILL}" fill-opacity="0.35" stroke="${C_BORDER}" stroke-width="2.4"/>`;
    }

    let curY = padY;
    for (let r = 0; r < lines.length; r++) {
      const ml = measuredLines[r];
      const rh = rowHeights[r];
      const cy = curY + rh / 2;

      if (allSingleToken) {
        const startX = (totalW - maxContentW) / 2;
        const m = ml[0];
        out += renderContent(lines[r][0], startX + m.width / 2, cy, fs, { measured: m });
      } else if (sameMultiCols) {
        let curX = (totalW - lineWidths[r]) / 2;
        for (let c = 0; c < ml.length; c++) {
          const cw = colMaxWidths[c];
          const cx = curX + cw / 2;
          out += renderContent(lines[r][c], cx, cy, fs, { measured: ml[c] });
          curX += cw + tokenGap;
        }
      } else {
        let curX = (totalW - lineWidths[r]) / 2;
        for (let c = 0; c < ml.length; c++) {
          const m = ml[c];
          const cx = curX + m.width / 2;
          out += renderContent(lines[r][c], cx, cy, fs, { measured: m });
          curX += m.width + tokenGap;
        }
      }
      curY += rh + rowGap;
    }

    return wrapSvg(totalW, totalH, out);
  }

  /** drawSplitWS(input) : 가르기·모으기  { top:['5'], bottom:['2','□'], mode:'split'|'merge', shape:'circle'|'box' }
   *  split 은 위 1개 아래 2개 이상, merge 는 위 2개 이상 아래 1개 (그대로 top, bottom 에 넣는다) */
  function drawSplitWS(input) {
    const inp = input || {};
    const topArr = Array.isArray(inp.top) ? inp.top : [inp.top !== undefined ? inp.top : ''];
    const botArr = Array.isArray(inp.bottom) ? inp.bottom : [inp.bottom !== undefined ? inp.bottom : ''];
    const shape = inp.shape || 'circle';
    const fs = 20;

    const topM = topArr.map(v => measureContent(v, fs, { allowBox: false }));
    const botM = botArr.map(v => measureContent(v, fs, { allowBox: false }));

    let nodeW = 48;
    let nodeH = 48;
    [...topM, ...botM].forEach(m => {
      if (m.width + 20 > nodeW) nodeW = m.width + 20;
      if (m.height + 14 > nodeH) nodeH = m.height + 14;
    });
    if (shape === 'circle') {
      nodeW = Math.max(nodeW, nodeH);
      nodeH = nodeW;
    }

    const gapX = 28;
    const gapY = 38;
    const padX = 22;
    const padY = 16;

    const topRowW = topArr.length * nodeW + (topArr.length - 1) * gapX;
    const botRowW = botArr.length * nodeW + (botArr.length - 1) * gapX;
    const maxRowW = Math.max(topRowW, botRowW);

    const totalW = maxRowW + padX * 2;
    const totalH = padY * 2 + nodeH * 2 + gapY;

    const topY = padY + nodeH / 2;
    const botY = padY + nodeH + gapY + nodeH / 2;

    const getTopCx = (i) => (totalW - topRowW) / 2 + i * (nodeW + gapX) + nodeW / 2;
    const getBotCx = (i) => (totalW - botRowW) / 2 + i * (nodeW + gapX) + nodeW / 2;

    let out = '';

    if (topArr.length === 1) {
      const tx = getTopCx(0);
      for (let j = 0; j < botArr.length; j++) {
        const bx = getBotCx(j);
        out += `<line x1="${tx.toFixed(1)}" y1="${(topY + nodeH / 2 - 2).toFixed(1)}" x2="${bx.toFixed(1)}" y2="${(botY - nodeH / 2 + 2).toFixed(1)}" stroke="${C_BORDER}" stroke-width="2.4" stroke-linecap="round"/>`;
      }
    } else if (botArr.length === 1) {
      const bx = getBotCx(0);
      for (let i = 0; i < topArr.length; i++) {
        const tx = getTopCx(i);
        out += `<line x1="${tx.toFixed(1)}" y1="${(topY + nodeH / 2 - 2).toFixed(1)}" x2="${bx.toFixed(1)}" y2="${(botY - nodeH / 2 + 2).toFixed(1)}" stroke="${C_BORDER}" stroke-width="2.4" stroke-linecap="round"/>`;
      }
    } else {
      const midX = totalW / 2;
      const midY = (topY + botY) / 2;
      for (let i = 0; i < topArr.length; i++) {
        out += `<line x1="${getTopCx(i).toFixed(1)}" y1="${(topY + nodeH / 2 - 2).toFixed(1)}" x2="${midX.toFixed(1)}" y2="${midY.toFixed(1)}" stroke="${C_BORDER}" stroke-width="2.4"/>`;
      }
      for (let j = 0; j < botArr.length; j++) {
        out += `<line x1="${midX.toFixed(1)}" y1="${midY.toFixed(1)}" x2="${getBotCx(j).toFixed(1)}" y2="${(botY - nodeH / 2 + 2).toFixed(1)}" stroke="${C_BORDER}" stroke-width="2.4"/>`;
      }
    }

    const drawNode = (rawVal, m, cx, cy, isSingleRoot) => {
      const s = String(rawVal === undefined || rawVal === null ? '' : rawVal).trim();
      const isBlank = isSingleBlankToken(s);
      const fill = isBlank ? C_WHITE : (isSingleRoot ? C_FILL_DARK : C_FILL);
      if (shape === 'circle') {
        out += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(nodeW / 2).toFixed(1)}" fill="${fill}" stroke="${C_BORDER}" stroke-width="2.4"/>`;
      } else {
        out += `<rect x="${(cx - nodeW / 2).toFixed(1)}" y="${(cy - nodeH / 2).toFixed(1)}" width="${nodeW.toFixed(1)}" height="${nodeH.toFixed(1)}" rx="8" fill="${fill}" stroke="${C_BORDER}" stroke-width="2.4"/>`;
      }
      const disp = s === '□' ? '' : s;
      if (disp !== '') {
        out += renderContent(disp, cx, cy, fs, { measured: m });
      }
    };

    for (let i = 0; i < topArr.length; i++) {
      drawNode(topArr[i], topM[i], getTopCx(i), topY, topArr.length === 1);
    }
    for (let j = 0; j < botArr.length; j++) {
      drawNode(botArr[j], botM[j], getBotCx(j), botY, botArr.length === 1);
    }

    return wrapSvg(totalW, totalH, out);
  }

  /** drawTableWS(input) : 표  { rows:[['+','1','2'],['3','4','□']], header:'row'|'col'|'both'|'none', cellWidth:44 } */
  function drawTableWS(input) {
    const inp = input || {};
    const rows = inp.rows || [];
    if (rows.length === 0) return wrapSvg(100, 50, '');

    const numRows = rows.length;
    const numCols = Math.max(...rows.map(r => (Array.isArray(r) ? r.length : 0)), 1);
    const header = inp.header || 'none';
    const baseCellW = Number(inp.cellWidth) || 46;
    const fs = 18;

    const colWidths = new Array(numCols).fill(baseCellW);
    const rowHeights = new Array(numRows).fill(42);
    const measuredGrid = [];

    for (let r = 0; r < numRows; r++) {
      const rowArr = rows[r] || [];
      const mRow = [];
      for (let c = 0; c < numCols; c++) {
        const raw = String(rowArr[c] !== undefined && rowArr[c] !== null ? rowArr[c] : '').trim();
        const m = measureContent(raw, fs, { allowBox: false });
        mRow.push({ raw, m });
        if (m.width + 20 > colWidths[c]) colWidths[c] = m.width + 20;
        if (m.height + 14 > rowHeights[r]) rowHeights[r] = m.height + 14;
      }
      measuredGrid.push(mRow);
    }

    const padX = 14;
    const padY = 14;
    const tableW = colWidths.reduce((a, b) => a + b, 0);
    const tableH = rowHeights.reduce((a, b) => a + b, 0);
    const totalW = tableW + padX * 2;
    const totalH = tableH + padY * 2;

    let out = '';
    let curY = padY;

    for (let r = 0; r < numRows; r++) {
      let curX = padX;
      const rh = rowHeights[r];
      for (let c = 0; c < numCols; c++) {
        const cw = colWidths[c];
        const cell = measuredGrid[r][c];
        const isHeader =
          (header === 'row' && r === 0) ||
          (header === 'col' && c === 0) ||
          (header === 'both' && (r === 0 || c === 0));
        const isCornerHeader = header === 'both' && r === 0 && c === 0;
        const isBlank = isSingleBlankToken(cell.raw);

        let fill = C_WHITE;
        if (isCornerHeader) {
          fill = C_FILL_DARK;
        } else if (isHeader) {
          fill = C_FILL;
        } else if (!isBlank) {
          fill = C_WHITE;
        }

        out += `<rect x="${curX.toFixed(1)}" y="${curY.toFixed(1)}" width="${cw.toFixed(1)}" height="${rh.toFixed(1)}" fill="${fill}" stroke="${C_BORDER}" stroke-width="2"/>`;

        const disp = cell.raw === '□' ? '' : cell.raw;
        if (disp !== '') {
          out += renderContent(disp, curX + cw / 2, curY + rh / 2, fs, { measured: cell.m });
        }
        curX += cw;
      }
      curY += rh;
    }

    out += `<rect x="${padX.toFixed(1)}" y="${padY.toFixed(1)}" width="${tableW.toFixed(1)}" height="${tableH.toFixed(1)}" fill="none" stroke="${C_BORDER}" stroke-width="2.5"/>`;

    return wrapSvg(totalW, totalH, out);
  }

  return {
    drawCellsWS,
    drawFlowWS,
    drawVerticalWS,
    drawDivisionWS,
    drawLinesWS,
    drawSplitWS,
    drawTableWS
  };
})();
Object.assign(WS,NEW_TOOLS);}
{
// 색 변환만(그림 모양은 그대로): 도식 도구의 파랑·분홍·보라·연두 등을 우리 색(청록+코랄)으로. 물건 그림 도구는 건드리지 않는다.
// 화면 연결 때 figSvg 결과에 colors(도구이름, svg) 를 한 번 적용한다.
const DIAGRAM = /^(drawSubDiagramE62H|drawDivDiagramE90H|drawSubDiagramE36H|drawMulDiagramE48H|drawCalcDiagramE63H|drawSplitMergeE05H|drawSplitMergeE13H|drawCalcLayoutE35H|drawNumberCardsE10H|drawMathDiagramE05H|drawBoxDiagramE35H|drawEquationE07H|drawDiagramE21H)$/;
// 면은 옅은 청록, 상자 테두리는 청록, 화살표·연결선은 코랄
function map(hex, isFill, shape) {
  const n = parseInt(hex, 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const hi = Math.max(r, g, b), lo = Math.min(r, g, b), L = (hi + lo) / 510;
  if (hi - lo < 18) return '#' + hex; // 흰·회색·검정
  if (isFill && shape) return L > 0.88 ? '#D9F0E9' : '#AEDDCF';
  return shape ? '#176E5C' : '#ED764B';
}
WS.__colors = function colors(tool, svg) {
  if (!DIAGRAM.test(tool)) return svg;
  if (tool === 'drawSplitMergeE05H' && /<circle/.test(svg) && (svg.match(/<path/g) || []).length > 6) return svg; // 물건 그림이 섞인 모드
  return String(svg).replace(/<(rect|circle|ellipse|path|line|polyline|polygon)\b[^>]*>/g, (tag, name) => {
    const shape = /rect|circle|ellipse/.test(name);
    return tag.replace(/(fill|stroke)="#([0-9a-fA-F]{6})"/g, (m, k, h) => k + '="' + map(h, k === 'fill', shape) + '"');
  });
};

}
const REG={};function REGISTER(g){for(const t of g.types){if(REG[t.id])throw new Error("id 중복 "+t.id);REG[t.id]=g;}}
// 화면(index.html)과 표본(build.js)이 같이 쓰는 글·수식·문제 그리기
var RD = (function () {
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  function grp(s, i) { let d = 0; for (let j = i; j < s.length; j++) { if (s[j] == '{') d++; else if (s[j] == '}' && --d == 0) return [s.slice(i + 1, j), j + 1]; } return [s.slice(i + 1), s.length]; }
  const W = { times: ' × ', div: ' ÷ ', square: '□', cdots: '⋯', le: ' ≤ ', ge: ' ≥ ', ne: ' ≠ ', pm: ' ± ', quad: ' ', lbrace: '{', rbrace: '}', lbrack: '[', rbrack: ']', rightarrow: ' → ', circ: '°', angle: '∠', pi: 'π', parallel: ' ∥ ', triangle: '△', equiv: ' ≡ ', perp: ' ⊥ ', left: '', right: '' };
  function tex(s) {
    let o = '', i = 0;
    while (i < s.length) {
      if (s.startsWith('\\frac', i)) { const [a, j] = grp(s, i + 5), [b, k] = grp(s, j); o += '<span class="f"><span>' + tex(a) + '</span><span>' + tex(b) + '</span></span>'; i = k; }
      else if (s[i] == '^') { let a, j; if (s[i + 1] == '{') [a, j] = grp(s, i + 1); else if (s.startsWith('\\circ', i + 1)) { a = '\\circ'; j = i + 6; } else { a = s[i + 1] || ''; j = i + 2; } o += a == '\\circ' ? '°' : '<sup>' + tex(a) + '</sup>'; i = j; }
      else if (s[i] == '\\') {
        const m = s.slice(i + 1).match(/^[a-z]+/);
        if (!m) { o += esc(s[i + 1] || ''); i += 2; continue; }
        const c = m[0]; i += c.length + 1;
        if (c == 'text' || c == 'mathrm') { const [a, j] = grp(s, i); o += esc(a); i = j; continue; }
        if (c == 'overline') { const [a, j] = grp(s, i); o += '<span class="ol">' + tex(a) + '</span>'; i = j; continue; }
        o += c in W ? W[c] : '?';
      } else { o += s[i] == '-' ? '−' : esc(s[i]); i++; }
    }
    return o;
  }
  const rich = t => String(t).split('$').map((p, i) => i % 2 ? '<span class="m">' + tex(p) + '</span>' : esc(p.replace(/(\d|□) ?- ?(?=\d|□)/g, '$1 − '))).join('').replace(/□/g, '<span class="bx"></span>');
  // 학습지를 따라 한 상자·표·화살표 색을 우리 색(중등 theme.js 팔레트 B)으로. 물건 고유색은 그대로
  const PAL = { '#176E5C': 'f0b04a 5b92e5 7c6896 d4a6c4 8e44ad a569bd c39bd3 e5a97c 5b9aa9 6d9eeb 5da0c8 60a3bc 93c47d a8c97f b2d8a3 c8d6a1 a9cba4 d9b38c d49a3a a6cee8 d4a048 e6a817',
    '#D9F0E9': 'fdebd0 d8e6eb d6e6ea d7cce6 eccfe2 e8daef fffdf9 e8f4fa dff9fb d9ead3 c9d9ee cde6f5',
    '#AEDDCF': 'd7bde2 d9edf7',
    '#ED764B': '9cc4cc 6aa5b8 4ba3e3 f5b041 a3c9a8 9ab3d9 c73285',
    '#E2553A': 'd6336c c23b78' };
  PAL['#AEDDCF'] += ' 9cc8ff d3adff d2b0ff a6e3a1 ffc2dc fff09a';
  PAL['#D9F0E9'] += ' ffeef2'; PAL['#176E5C'] += ' d9b8c4'; PAL['#ED764B'] += ' bfc4cf cfd4de';
  const MAP = {}; for (const k in PAL) for (const h of PAL[k].split(' ')) MAP[h] = k;
  const paint = svg => String(svg).replace(/\[([㉠-㉭])\]/g, '$1').replace(/(font-size=")([0-9.]+)("[^>]*>□<[/]text>)/g, (m, a, v, z) => a + Math.round(v * 1.15) + z)
    .replace(/#([0-9a-fA-F]{6})\b/g, (m, h) => MAP[h.toLowerCase()] || m)
    .replace(/(<(?:text|tspan)\b[^>]*>)([^<]*)/g, (m, a, t) => a + t.replace(/(^|[\s\d□㉠-㉭(])-(?=\s*[\d□㉠-㉭])|^\s*-\s*$/g, x => x.replace('-', '−')).replace(/([\d㉠-㉭])(?:\s|&#160;|&nbsp;)-(?=(?:\s|&#160;|&nbsp;)*$)/, '$1 −'));
  // 원래 도구의 장식·상자·화살표 색 -> 우리 색(청록+코랄). 물건 고유색은 그대로, 발문·보기·입력에 색 이름이 있는 그림은 손대지 않는다
  const NAMED = /빨간|빨강|파란|파랑|노란|노랑|초록|보라색|분홍|주황|하늘색|연두|갈색|검은|검정|흰|하얀|무슨 색|어떤 색|같은 색/;
  const OBJECT = /^draw(ObjectGroupE01H|AddTwoBoxesWS102a|MissingAddPictureWS102a|SubPictureWS102a|SceneStoryE05H|ItemsSceneE26H|SceneE07H|SceneE02H|ItemsE23H|CountGroupE10H|BeadRingsAdde103b|BundleGroupE16H|MakeTenPicse106a|MoneyBoxe204fix|MulGroupsE48H|MulDiagramE49H|MultGroupsE42H|RectBalloonE159H|RatioItemsE206H|PropItemsE228H)$/;
  const PART = { // 물건 그림: 틀·화살표 색만 바꾼다
    drawObjectBoxE08H: { d95f92: '#E2553A', c95f92: '#E2553A' }, drawObjectBundleE09H: { d5e5c0: '#AEDDCF' }, drawEqualizeSubBoxe102b: { '85c1e9': '#176E5C' },
    drawGroupCountE41H: { '74b9ff': '#176E5C' }, drawMulGroupsE46H: { '5bb5e0': '#176E5C', '7ab8d9': '#176E5C' }, drawDivItemsE69H: { '6cc27a': '#176E5C' },
    drawDecimalMeasureE83H: { d93878: '#E2553A' }, drawPartWholeE37H: { '6aa9a0': '#0B7F69', c86b85: '#E2553A', d9487b: '#E2553A' },
    drawMulModelsE74H: { '5cc46a': '#176E5C', '2f6fc4': '#176E5C', '4d94f0': '#5BB7A0' },
    drawDivModelE92HFix3: { '2f6fc4': '#176E5C', '4d94f0': '#5BB7A0', b85a7a: '#176E5C', d44d7a: '#176E5C' },
    drawBlocksTwoReadse105a: { '5c93c4': '#5BB7A0', '3d6fa0': '#176E5C', '8bb9e0': '#AEDDCF' },
    drawGridAdd10e405aFix2: { '34a88e': '#3FA189', f28b50: '#F6A488' }, drawDecVertCalcE142H: { ffc2c2: '#F6C0AE', e6d8a8: '#8FCDBB' },
    drawPropLinkE225HFix3: { '4d94f0': '#5BB7A0' }, drawWheelAndTableE117HFix3: { ffc27a: '#FBD9CC' },
    drawFracDecShapeBoxe304a: { f5cba7: '#7CC4AF', fad7a0: '#7CC4AF', f9e79f: '#7CC4AF', aed6f1: '#7CC4AF' }, drawDecCompareModelse304a: { f5cba7: '#7CC4AF', fad7a0: '#7CC4AF', f9e79f: '#7CC4AF', aed6f1: '#7CC4AF' },
    drawClockE24H: { ff85b8: '#5BB7A0', '4d94f0': '#5BB7A0', '5cc46a': '#5BB7A0', ff9933: '#5BB7A0', ffd43b: '#F5B653', e02475: '#E2553A', '2ea043': '#176E5C' }
  };
  // 서로 달라야 하는 색: 나오는 차례대로 청록·코랄·파랑·보라(흑백에서도 밝기가 다름)
  const APART = /^draw(FracVisualE132H|CompareBundlesAndCubese103b|CompareBundlesAndRingse105b)$/;
  const OURS = /^(176e5c|d9f0e9|aeddcf|ed764b|e2553a|1b3a5b|9fd6c5|cbe0db|0b7f69|f5b653|2f62c9|8e3f9e|f5fbf8)$/;
  const hsl = h => { const n = parseInt(h, 16), v = [n >> 16, (n >> 8) & 255, n & 255], a = Math.max(...v), b = Math.min(...v); let u = 0; if (a > b) u = a == v[0] ? ((v[1] - v[2]) / (a - b) + 6) % 6 : a == v[1] ? (v[2] - v[0]) / (a - b) + 2 : (v[0] - v[1]) / (a - b) + 4; return { sat: a - b, L: (a + b) / 510, hue: u * 60 }; };
  const full = h => (h.length == 3 ? h.replace(/./g, '$&$&') : h).toLowerCase();
  // wb(원교재 글 생성기, r.wb): 대부분 물건·사람 그림이라 원래 색 그대로. 수 모형·수 판 같은 도식만 우리 색, 가르기 틀은 틀·화살표만
  const WBDIAG = /^draw(BlocksAndCompareE17H|CubeAndLineE18H|GridBlocksE10H|TenCalcE26H|NumberPathE17H|NumberPatternE2[78]H|TenMakew108|TenRodsComparew105|StudBlocksw105)$/, WBFRAME = /^drawSplitMergeE(05|13)H$/;
  const wbOurs = (tool, svg) => WBFRAME.test(tool) ? svg.replace(/<(rect|line|polygon|polyline)[^<>]*>/g, t => ours(tool, t)) : WBDIAG.test(tool) || PART[tool] ? ours(tool, svg) : svg;
  function ours(tool, svg) {
    if (!/^draw/.test(tool) || OBJECT.test(tool)) return svg;
    if (PART[tool]) return svg.replace(/#([0-9a-fA-F]{6})\b/g, (m, h) => PART[tool][h.toLowerCase()] || m);
    if (APART.test(tool)) {
      const fam = [], tone = [['#5BB7A0', '#176E5C', '#AEDDCF'], ['#F6A488', '#C4452C', '#FBD3C6'], ['#8FAEE8', '#2F62C9', '#C9D8F5'], ['#C89BD3', '#8E3F9E', '#E4CDEA']];
      return svg.replace(/#([0-9a-fA-F]{6})\b/g, (m, h) => { const c = hsl(h); if (c.sat < 30 || OURS.test(h.toLowerCase())) return m; let i = fam.findIndex(u => Math.min(Math.abs(u - c.hue), 360 - Math.abs(u - c.hue)) < 25); if (i < 0) i = fam.push(c.hue) - 1; return tone[i % 4][c.L < 0.45 ? 1 : c.L > 0.75 ? 2 : 0]; });
    }
    return svg.replace(/<([a-zA-Z]+)\b[^<>]*>/g, (tag, el) => {
      const d = (tag.match(/ d="([^"]*)"/) || [])[1] || '', open = el == 'line' || el == 'polyline' || (el == 'path' && !/z\s*$/i.test(d) && !/ fill="#/.test(tag));
      // 화살촉: 점 3~4개짜리 작은 도형(옅은 색이어도 코랄)
      const pts = /^(path|polygon)$/.test(el) ? (el == 'path' ? (/[ACQSac qs]\d|[ACQScqs]/.test(d) ? '' : d) : (tag.match(/ points="([^"]*)"/) || [])[1] || '') : '', v = (pts.match(/-?\d+(\.\d+)?/g) || []).map(Number), ext = o => { const a = v.filter((_, i) => i % 2 == o); return Math.max(...a) - Math.min(...a); };
      const head = v.length >= 6 && v.length <= 8 && ext(0) <= 26 && ext(1) <= 26;
      return tag.replace(/(fill|stroke|stop-color)(="|:\s*)#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g, (m, k, sep, h) => {
        const x = full(h), c = hsl(x), word = el == 'text' || el == 'tspan', tintFill = k == 'fill' && !open && c.L > 0.8 && c.sat >= 12; // 옅은 면색도 바꾼다
        if ((c.sat < 30 && !tintFill) || (OURS.test(x) && !word) || x == '1b3a5b') return m;
        let to;
        if (word) to = '#1f1f1f';
        else if (head) to = '#E2553A';
        else if (open || el == 'marker') to = c.L > 0.8 ? '#AEDDCF' : '#E2553A';
        else if (k == 'stroke') to = '#176E5C';
        else if ((el == 'path' || el == 'polygon') && c.L < 0.72) to = '#E2553A'; // 화살촉
        else to = c.L >= 0.8 ? '#D9F0E9' : '#AEDDCF';
        return k + sep + to;
      });
    });
  }
  // 글 속의 □(「− □」)는 발문 □ 크기만큼 키운다
  const bigBox = svg => svg.replace(/(<(?:text|tspan)\b[^>]*>)([^<]*□[^<]*)/g, (m, a, t) => t.trim() === '□' ? m : a + t.replace(/□/g, '<tspan font-size="1.1em">□</tspan>'));
  // 빈칸은 한 방식(빈 상자 = □): 상자 안에 다시 쓴 □ 글자는 지운다
  function oneBlank(svg) {
    const num = (t, n) => { const m = t.match(new RegExp(' ' + n + '="([-0-9.]+)"')); return m ? +m[1] : 0; };
    const R = (svg.match(/<rect [^>]*>/g) || []).map(t => [num(t, 'x'), num(t, 'y'), num(t, 'width'), num(t, 'height')]).filter(r => r[2] > 8 && r[2] <= 90 && r[3] > 8 && r[3] <= 60);
    const B = (svg.match(/<rect [^>]*>/g) || []).map(t => [num(t, 'x'), num(t, 'y'), num(t, 'width'), num(t, 'height')]).filter(r => r[2] > 8 && r[2] <= 170 && r[3] > 8 && r[3] <= 70); // 가운데에 □ 하나만 있는 넓은 빈 상자
    const blank = []; // 빈칸이던 상자는 표시해 두고 화면에서 같은 선·색으로 그린다
    const out = svg.replace(/<text [^>]*>[ ]*□[ ]*<[/]text>/g, t => { const x = num(t, 'x'), y = num(t, 'y'); const r = R.find(r => x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3] + 4) || B.find(r => Math.abs(x - r[0] - r[2] / 2) < 6 && y >= r[1] && y <= r[1] + r[3] + 4); if (r) blank.push(r); return r ? '' : t; });
    return blank.length ? out.replace(/<rect (?=[^>]*>)[^>]*>/g, t => blank.some(r => r[0] == num(t, 'x') && r[1] == num(t, 'y') && r[2] == num(t, 'width') && r[3] == num(t, 'height')) ? t.replace('<rect ', '<rect data-blank="1" ') : t) : out;
  }
  function figSvg(r, rf) {
    if (!r.figure) return '';
    try {
      const v = r.figure.tool ? rf(r.figure.tool, JSON.parse(JSON.stringify(r.figure.input))) : r.figure;
      if (!/^<svg/.test(v) || /<script|<foreignObject|\son\w+=/i.test(v) || /NaN|undefined|Infinity/.test(v)) throw new Error('그림 불량');
      const p = paint(oneBlank(v)), text = [r.question, ...(r.choices || []), r.answer, r.solution, p.replace(/<[^>]*>/g, ' ')].join(' '); // 학생이 읽는 글만(도구 입력의 색 지정은 제외)
      return bigBox(NAMED.test(text) ? p : (r.wb ? wbOurs : ours)(r.figure.tool || '', p));
    } catch (e) { if (typeof window !== 'undefined') window.__err = (window.__err || 0) + 1; return '<span class="bad">그림 오류</span>'; }
  }
  const N = '①②③④⑤';
  // 짝 짓기 보기 표기 통일: 「㉠ 7, ㉡ 8」. 기호 수와 값 수가 맞을 때만 붙인다(정답 번호는 그대로)
  function label(r, fig) {
    if (!r.choices) return r;
    r.choices = r.choices.map(c => String(c).replace(/\$([㉠-㉭])\s*=\s*([^$]*)\$/g, '$1 $$$2$$'));
    if (!/짝/.test(r.question) || r.choices.some(c => /[㉠-㉭]/.test(c))) return r;
    const parts = r.choices.map(c => c.replace(/\$[^$]*\$/g, m => m.replace(/,/g, '\u0001')).split(/,\s+/).map(x => x.replace(/\u0001/g, ',').trim())), k = parts[0].length;
    if (k < 2 || parts.some(p => p.length != k)) return r;
    const set = new Set((r.question + (fig || '').replace(/<[^>]*>/g, ' ')).match(/[㉠-㉭]/g) || []);
    for (const m of r.question.matchAll(/([㉠-㉭])\s*[~∼]\s*([㉠-㉭])/g)) for (let c = m[1].charCodeAt(0); c <= m[2].charCodeAt(0); c++) set.add(String.fromCharCode(c));
    if (set.size != k) return r;
    const S = [...set].sort();
    r.choices = parts.map(p => p.map((v, i) => S[i] + ' ' + v).join(', '));
    return r;
  }
  function qhtml(r, no, svg, ans) {
    label(r, svg);
    const c = r.question.split('\n');
    let h = '<span class="no">' + no + '</span>' + rich(c[0]);
    if (c.length > 1) h += '<div class="box">' + c.slice(1).map(rich).join('<br>') + '</div>';
    if (svg) h += '<div class="fig' + (r.figure && /E22[01]HFix4$/.test(r.figure.tool || '') ? ' tall' : '') + '">' + svg + '</div>';
    if (r.choices) h += '<div class="ch">' + r.choices.map((x, k) => '<div>' + N[k] + ' ' + rich(x) + '</div>').join('') + '</div>';
    if (ans) h += '<div><span class="a">정답 ' + (r.choices ? N[r.answer - 1] : r.answer) + '</span><div class="sol">' + rich(r.solution) + '</div></div>';
    return h;
  }
  return { esc, rich, figSvg, qhtml, paint, label, NAMED };
})();
if (typeof module !== 'undefined') module.exports = RD;

const UNITS=[{"id":"11-01-01","grade":1,"sem":1,"big":"9까지의 수","title":"0~9 세기·읽기·쓰기","figs":[],"types":[],"calls":[]},{"id":"11-01-02","grade":1,"sem":1,"big":"9까지의 수","title":"수의 순서","figs":[],"types":[{"id":"e10101","lv":1,"b":1001,"f":[],"c":"e101"},{"id":"e10102","lv":1,"b":1002,"f":[],"c":"e101"},{"id":"e10103","lv":1,"b":1001,"f":[],"c":"e101"},{"id":"e10104","lv":1,"b":1003,"f":[],"c":"e101"},{"id":"e10105","lv":1,"b":1004,"f":[],"c":"e101"},{"id":"e10106","lv":1,"b":1005,"f":[],"c":"e101"},{"id":"e10111","lv":2,"b":1010,"f":[],"c":"e101"},{"id":"e10112","lv":2,"b":1010,"f":[],"c":"e101"},{"id":"e10113","lv":2,"b":1011,"f":[],"c":"e101"},{"id":"e10114","lv":2,"b":1012,"f":[],"c":"e101"},{"id":"e10115","lv":4,"b":1013,"f":[],"c":"e101"}],"calls":["e101"]},{"id":"11-01-03","grade":1,"sem":1,"big":"9까지의 수","title":"크기 비교","figs":["e1_addsub0_plus"],"types":[{"id":"e10107","lv":2,"b":1006,"f":["e1_addsub0_plus"],"c":"e101"},{"id":"e10108","lv":2,"b":1007,"f":["e1_addsub0_plus"],"c":"e101"},{"id":"e10109","lv":2,"b":1008,"f":[],"c":"e101"},{"id":"e10110","lv":2,"b":1009,"f":[],"c":"e101"}],"calls":["e101"]},{"id":"11-01-04","grade":1,"sem":1,"big":"9까지의 수","title":"모으기와 가르기(수 감각)","figs":[],"types":[],"calls":[]},{"id":"11-02-01","grade":1,"sem":1,"big":"여러 가지 모양","title":"상자·둥근기둥·공 모양 찾기","figs":["e1_addsub0_plus"],"types":[{"id":"w10101","lv":2,"b":"w101:1","f":["e1_addsub0_plus"],"wb":1,"c":"w101"},{"id":"w10102","lv":2,"b":"w101:1","f":["e1_addsub0_plus"],"wb":1,"c":"w101"},{"id":"w10103","lv":3,"b":"w101:2","f":["e1_addsub0_plus"],"wb":1,"c":"w101"},{"id":"w10104","lv":2,"b":"w101:3","f":["e1_addsub0_plus"],"wb":1,"c":"w101"},{"id":"w10105","lv":2,"b":"w101:4","f":["e1_addsub0_plus"],"wb":1,"c":"w101"},{"id":"w10106","lv":3,"b":"w101:5","f":["e1_addsub0_plus"],"wb":1,"c":"w101"},{"id":"w10107","lv":3,"b":"w101:7","f":["e1_addsub0_plus"],"wb":1,"c":"w101"},{"id":"w10108","lv":3,"b":"w101:7","f":["e1_addsub0_plus"],"wb":1,"c":"w101"}],"calls":["w101"]},{"id":"11-02-02","grade":1,"sem":1,"big":"여러 가지 모양","title":"모양 만들기","figs":["e1_addsub0_plus"],"types":[{"id":"w10110","lv":4,"b":"w101:10","f":["e1_addsub0_plus"],"wb":1,"c":"w101"},{"id":"w10111","lv":4,"b":"w101:11","f":["e1_addsub0_plus"],"wb":1,"c":"w101"},{"id":"w10112","lv":4,"b":"w101:12","f":["e1_addsub0_plus"],"wb":1,"c":"w101"},{"id":"w10113","lv":2,"b":"w101:9","f":["e1_addsub0_plus"],"wb":1,"c":"w101"}],"calls":["w101"]},{"id":"11-03-01","grade":1,"sem":1,"big":"덧셈과 뺄셈","title":"모으기·가르기","figs":["e1_addsub0_plus"],"types":[{"id":"f10208","lv":1,"b":900007,"f":["e1_addsub0_plus"],"nw":1,"c":"f102"},{"id":"w10201","lv":1,"b":"w102:1","f":["e1_addsub0_plus"],"wb":1,"c":"w102"},{"id":"w10202","lv":2,"b":"w102:2","f":["e1_addsub0_plus"],"wb":1,"c":"w102"},{"id":"w10203","lv":2,"b":"w102:2","f":["e1_addsub0_plus"],"wb":1,"c":"w102"},{"id":"w10204","lv":3,"b":"w102:4","f":["e1_addsub0_plus"],"wb":1,"c":"w102"},{"id":"w10205","lv":2,"b":"w102:5","f":[],"wb":1,"c":"w102"},{"id":"w10206","lv":2,"b":"w102:7","f":["e1_addsub0_plus"],"wb":1,"c":"w102"},{"id":"w10207","lv":2,"b":"w102:8","f":["e1_addsub0_plus"],"wb":1,"c":"w102"},{"id":"w10208","lv":1,"b":"w102:9","f":["e1_addsub0_plus"],"wb":1,"c":"w102"},{"id":"w10209","lv":2,"b":"w102:10","f":["e1_addsub0_plus"],"wb":1,"c":"w102"},{"id":"w10210","lv":3,"b":"w102:11","f":["e1_addsub0_plus"],"wb":1,"c":"w102"},{"id":"w10211","lv":1,"b":"w102:12","f":["e1_addsub0_plus"],"wb":1,"c":"w102"}],"calls":["f102","w102"]},{"id":"11-03-02","grade":1,"sem":1,"big":"덧셈과 뺄셈","title":"9까지의 덧셈·뺄셈","figs":["e1_addsub0_plus"],"types":[{"id":"e102a01","lv":1,"b":2001,"f":[],"c":"e102a"},{"id":"e102a02","lv":1,"b":2002,"f":[],"c":"e102a"},{"id":"e102a03","lv":3,"b":2003,"f":[],"c":"e102a"},{"id":"e102a04","lv":3,"b":2004,"f":[],"c":"e102a"},{"id":"e102a05","lv":2,"b":2005,"f":[],"c":"e102a"},{"id":"e102a06","lv":2,"b":2006,"f":[],"c":"e102a"},{"id":"e102a07","lv":2,"b":2006,"f":[],"c":"e102a"},{"id":"e102a08","lv":2,"b":2007,"f":[],"c":"e102a"},{"id":"e102a09","lv":2,"b":2008,"f":[],"c":"e102a"},{"id":"e102a10","lv":2,"b":2009,"f":[],"c":"e102a"},{"id":"e102a11","lv":1,"b":2010,"f":[],"c":"e102a"},{"id":"e102a12","lv":1,"b":2011,"f":[],"c":"e102a"},{"id":"e102b01","lv":1,"b":2011,"f":[],"c":"e102b"},{"id":"e102b02","lv":3,"b":2012,"f":[],"c":"e102b"},{"id":"e102b03","lv":3,"b":2013,"f":[],"c":"e102b"},{"id":"e102b04","lv":2,"b":2014,"f":[],"c":"e102b"},{"id":"e102b05","lv":2,"b":2015,"f":[],"c":"e102b"},{"id":"e102b06","lv":2,"b":2016,"f":[],"c":"e102b"},{"id":"e102b07","lv":2,"b":2017,"f":[],"c":"e102b"},{"id":"e102b08","lv":2,"b":2008,"f":[],"c":"e102b"},{"id":"e102b09","lv":4,"b":2018,"f":[],"c":"e102b"},{"id":"f10201","lv":1,"b":900000,"f":["e1_addsub0_plus"],"nw":1,"c":"f102"},{"id":"f10202","lv":2,"b":900001,"f":["e1_addsub0_plus"],"nw":1,"c":"f102"},{"id":"f10203","lv":1,"b":900002,"f":[],"nw":1,"c":"f102"},{"id":"f10204","lv":2,"b":900003,"f":["e1_addsub0_plus"],"nw":1,"c":"f102"},{"id":"f10205","lv":2,"b":900004,"f":["e1_addsub0_plus"],"nw":1,"c":"f102"},{"id":"f10206","lv":2,"b":900005,"f":["e1_addsub0_plus"],"nw":1,"c":"f102"},{"id":"f10207","lv":3,"b":900006,"f":["e1_addsub0_plus"],"nw":1,"c":"f102"},{"id":"w10213","lv":3,"b":"w102:14","f":["e1_addsub0_plus"],"wb":1,"c":"w102"},{"id":"w10214","lv":4,"b":"w102:15","f":["e1_addsub0_plus"],"wb":1,"c":"w102"},{"id":"w10215","lv":4,"b":"w102:16","f":["e1_addsub0_plus"],"wb":1,"c":"w102"},{"id":"w10216","lv":3,"b":"w102:17","f":[],"wb":1,"c":"w102"},{"id":"w10218","lv":1,"b":"w102:19","f":["e1_addsub0_plus"],"wb":1,"c":"w102"},{"id":"w10219","lv":3,"b":"w102:20","f":["e1_addsub0_plus"],"wb":1,"c":"w102"},{"id":"w10220","lv":2,"b":"w102:21","f":["e1_addsub0_plus"],"wb":1,"c":"w102"},{"id":"w10222","lv":3,"b":"w102:23","f":["e1_addsub0_plus"],"wb":1,"c":"w102"},{"id":"w10223","lv":3,"b":"w102:24","f":[],"wb":1,"c":"w102"},{"id":"w10301","lv":2,"b":"w103:1","f":["e1_addsub0_plus"],"wb":1,"c":"w103"},{"id":"w10302","lv":2,"b":"w103:2","f":[],"wb":1,"c":"w103"},{"id":"w10303","lv":3,"b":"w103:3","f":["e1_addsub0_plus"],"wb":1,"c":"w103"},{"id":"w10305","lv":2,"b":"w103:5","f":["e1_addsub0_plus"],"wb":1,"c":"w103"},{"id":"w10306","lv":3,"b":"w103:6","f":["e1_addsub0_plus"],"wb":1,"c":"w103"},{"id":"w10307","lv":3,"b":"w103:7","f":["e1_addsub0_plus"],"wb":1,"c":"w103"},{"id":"w10308","lv":3,"b":"w103:8","f":["e1_addsub0_plus"],"wb":1,"c":"w103"},{"id":"w10309","lv":4,"b":"w103:9","f":["e1_addsub0_plus"],"wb":1,"c":"w103"},{"id":"w10312","lv":2,"b":"w103:12","f":["e1_addsub0_plus"],"wb":1,"c":"w103"},{"id":"w10313","lv":3,"b":"w103:13","f":[],"wb":1,"c":"w103"},{"id":"w10314","lv":3,"b":"w103:14","f":["e1_addsub0_plus"],"wb":1,"c":"w103"},{"id":"w10315","lv":3,"b":"w103:15","f":["e1_addsub0_plus"],"wb":1,"c":"w103"},{"id":"w10316","lv":3,"b":"w103:17","f":["e1_addsub0_plus"],"wb":1,"c":"w103"},{"id":"w10318","lv":3,"b":"w103:19","f":["e1_addsub0_plus"],"wb":1,"c":"w103"}],"calls":["e102a","e102b","f102","w102","w103"]},{"id":"11-03-03","grade":1,"sem":1,"big":"덧셈과 뺄셈","title":"0을 더하고 빼기","figs":["e1_addsub0_plus"],"types":[{"id":"w10319","lv":2,"b":"w103:20","f":["e1_addsub0_plus"],"wb":1,"c":"w103"},{"id":"w10320","lv":2,"b":"w103:21","f":[],"wb":1,"c":"w103"},{"id":"w10321","lv":3,"b":"w103:23","f":[],"wb":1,"c":"w103"}],"calls":["w103"]},{"id":"11-04-01","grade":1,"sem":1,"big":"비교하기","title":"길이·들이·무게·넓이 비교","figs":["e1_addsub0_plus"],"types":[{"id":"w10401","lv":1,"b":"w104:1","f":["e1_addsub0_plus"],"wb":1,"c":"w104"},{"id":"w10402","lv":2,"b":"w104:2","f":["e1_addsub0_plus"],"wb":1,"c":"w104"},{"id":"w10403","lv":3,"b":"w104:3","f":["e1_addsub0_plus"],"wb":1,"c":"w104"},{"id":"w10404","lv":2,"b":"w104:4","f":["e1_addsub0_plus"],"wb":1,"c":"w104"},{"id":"w10405","lv":3,"b":"w104:5","f":["e1_addsub0_plus"],"wb":1,"c":"w104"},{"id":"w10406","lv":1,"b":"w104:6","f":["e1_addsub0_plus"],"wb":1,"c":"w104"},{"id":"w10407","lv":3,"b":"w104:7","f":["e1_addsub0_plus"],"wb":1,"c":"w104"},{"id":"w10408","lv":3,"b":"w104:8","f":["e1_addsub0_plus"],"wb":1,"c":"w104"},{"id":"w10409","lv":2,"b":"w104:9","f":[],"wb":1,"c":"w104"},{"id":"w10410","lv":3,"b":"w104:10","f":["e1_addsub0_plus"],"wb":1,"c":"w104"},{"id":"w10411","lv":2,"b":"w104:11","f":["e1_addsub0_plus"],"wb":1,"c":"w104"},{"id":"w10412","lv":2,"b":"w104:12","f":["e1_addsub0_plus"],"wb":1,"c":"w104"},{"id":"w10413","lv":3,"b":"w104:13","f":["e1_addsub0_plus"],"wb":1,"c":"w104"},{"id":"w10414","lv":3,"b":"w104:14","f":["e1_addsub0_plus"],"wb":1,"c":"w104"},{"id":"w10415","lv":3,"b":"w104:14","f":["e1_addsub0_plus"],"wb":1,"c":"w104"}],"calls":["w104"]},{"id":"11-05-01","grade":1,"sem":1,"big":"50까지의 수","title":"10 알기","figs":["e1_addsub0_plus"],"types":[{"id":"e103a01","lv":1,"b":3001,"f":["e1_addsub0_plus"],"c":"e103a"},{"id":"e103a02","lv":1,"b":3002,"f":["e1_addsub0_plus"],"c":"e103a"},{"id":"e103a03","lv":2,"b":3003,"f":["e1_addsub0_plus"],"c":"e103a"},{"id":"w10416","lv":2,"b":"w104:15","f":[],"wb":1,"c":"w104"},{"id":"w10417","lv":1,"b":"w104:16","f":[],"wb":1,"c":"w104"},{"id":"w10418","lv":2,"b":"w104:17","f":[],"wb":1,"c":"w104"},{"id":"w10419","lv":4,"b":"w104:18","f":["e1_addsub0_plus"],"wb":1,"c":"w104"},{"id":"w10420","lv":2,"b":"w104:19","f":["e1_addsub0_plus"],"wb":1,"c":"w104"},{"id":"w10421","lv":3,"b":"w104:20","f":[],"wb":1,"c":"w104"},{"id":"w10422","lv":3,"b":"w104:21","f":[],"wb":1,"c":"w104"},{"id":"w10423","lv":2,"b":"w104:22","f":[],"wb":1,"c":"w104"}],"calls":["e103a","w104"]},{"id":"11-05-02","grade":1,"sem":1,"big":"50까지의 수","title":"십몇","figs":["e1_addsub0_plus"],"types":[{"id":"w10424","lv":3,"b":"w104:23","f":["e1_addsub0_plus"],"wb":1,"c":"w104"},{"id":"w10425","lv":3,"b":"w104:24","f":["e1_addsub0_plus"],"wb":1,"c":"w104"},{"id":"w10426","lv":3,"b":"w104:25","f":[],"wb":1,"c":"w104"}],"calls":["w104"]},{"id":"11-05-03","grade":1,"sem":1,"big":"50까지의 수","title":"50까지 수 세기·순서·크기","figs":["e1_addsub0_plus"],"types":[{"id":"e103a04","lv":1,"b":3004,"f":["e1_addsub0_plus"],"c":"e103a"},{"id":"e103a05","lv":1,"b":3005,"f":["e1_addsub0_plus"],"c":"e103a"},{"id":"e103a06","lv":1,"b":3006,"f":["e1_addsub0_plus"],"c":"e103a"},{"id":"e103a07","lv":2,"b":3007,"f":["e1_addsub0_plus"],"c":"e103a"},{"id":"e103a08","lv":2,"b":3008,"f":["e1_addsub0_plus"],"c":"e103a"},{"id":"e103a09","lv":1,"b":3009,"f":["e1_addsub0_plus"],"c":"e103a"},{"id":"e103a10","lv":1,"b":3010,"f":["e1_addsub0_plus"],"c":"e103a"},{"id":"e103a11","lv":3,"b":3011,"f":["e1_addsub0_plus"],"c":"e103a"},{"id":"e103a12","lv":1,"b":3012,"f":["e1_addsub0_plus"],"c":"e103a"},{"id":"e103a13","lv":1,"b":3013,"f":["e1_addsub0_plus"],"c":"e103a"},{"id":"e103b01","lv":1,"b":3014,"f":[],"c":"e103b"},{"id":"e103b02","lv":1,"b":3015,"f":["e1_addsub0_plus"],"c":"e103b"},{"id":"e103b03","lv":1,"b":3013,"f":[],"c":"e103b"},{"id":"e103b04","lv":2,"b":3016,"f":[],"c":"e103b"},{"id":"e103b05","lv":2,"b":3017,"f":[],"c":"e103b"},{"id":"e103b06","lv":3,"b":3018,"f":[],"c":"e103b"},{"id":"e103b07","lv":3,"b":3018,"f":[],"c":"e103b"},{"id":"e103b08","lv":2,"b":3019,"f":[],"c":"e103b"},{"id":"e103b09","lv":2,"b":3019,"f":[],"c":"e103b"},{"id":"e103b10","lv":2,"b":3020,"f":[],"c":"e103b"},{"id":"e103b11","lv":2,"b":3020,"f":[],"c":"e103b"},{"id":"e103b12","lv":2,"b":3021,"f":[],"c":"e103b"},{"id":"e103b13","lv":2,"b":3022,"f":[],"c":"e103b"},{"id":"e103b14","lv":2,"b":3023,"f":[],"c":"e103b"},{"id":"e103b15","lv":2,"b":3024,"f":[],"c":"e103b"},{"id":"e103c01","lv":2,"b":3025,"f":[],"c":"e103c"},{"id":"e103c02","lv":2,"b":3026,"f":[],"c":"e103c"},{"id":"e103c03","lv":2,"b":3027,"f":["e1_addsub0_plus"],"c":"e103c"},{"id":"e103c04","lv":2,"b":3028,"f":[],"c":"e103c"},{"id":"e103c05","lv":2,"b":3029,"f":[],"c":"e103c"},{"id":"e103c06","lv":3,"b":3030,"f":[],"c":"e103c"},{"id":"e103c07","lv":3,"b":3030,"f":[],"c":"e103c"},{"id":"e103c08","lv":3,"b":3031,"f":[],"c":"e103c"},{"id":"w10427","lv":3,"b":"w104:26","f":[],"wb":1,"c":"w104"},{"id":"w10428","lv":3,"b":"w104:27","f":[],"wb":1,"c":"w104"},{"id":"w10429","lv":3,"b":"w104:28","f":[],"wb":1,"c":"w104"},{"id":"w10430","lv":3,"b":"w104:29","f":[],"wb":1,"c":"w104"},{"id":"w10501","lv":3,"b":"w105:1","f":["e1_addsub0_plus"],"wb":1,"c":"w105"},{"id":"w10502","lv":2,"b":"w105:2","f":["e1_addsub0_plus"],"wb":1,"c":"w105"},{"id":"w10503","lv":3,"b":"w105:3","f":[],"wb":1,"c":"w105"},{"id":"w10504","lv":3,"b":"w105:4","f":["e1_addsub0_plus"],"wb":1,"c":"w105"},{"id":"w10505","lv":2,"b":"w105:5","f":["e1_addsub0_plus"],"wb":1,"c":"w105"},{"id":"w10506","lv":3,"b":"w105:6","f":["e1_addsub0_plus"],"wb":1,"c":"w105"},{"id":"w10507","lv":2,"b":"w105:7","f":[],"wb":1,"c":"w105"},{"id":"w10508","lv":3,"b":"w105:8","f":["e1_addsub0_plus"],"wb":1,"c":"w105"},{"id":"w10509","lv":2,"b":"w105:9","f":[],"wb":1,"c":"w105"},{"id":"w10510","lv":4,"b":"w105:10","f":[],"wb":1,"c":"w105"},{"id":"w10511","lv":4,"b":"w105:10","f":[],"wb":1,"c":"w105"},{"id":"w10512","lv":2,"b":"w105:11","f":["e1_addsub0_plus"],"wb":1,"c":"w105"},{"id":"w10513","lv":2,"b":"w105:11","f":["e1_addsub0_plus"],"wb":1,"c":"w105"},{"id":"w10514","lv":2,"b":"w105:12","f":["e1_addsub0_plus"],"wb":1,"c":"w105"},{"id":"w10516","lv":3,"b":"w105:14","f":["e1_addsub0_plus"],"wb":1,"c":"w105"},{"id":"w10517","lv":4,"b":"w105:15","f":[],"wb":1,"c":"w105"},{"id":"w10518","lv":2,"b":"w105:16","f":["e1_addsub0_plus"],"wb":1,"c":"w105"},{"id":"w10519","lv":3,"b":"w105:17","f":["e1_addsub0_plus"],"wb":1,"c":"w105"},{"id":"w10520","lv":2,"b":"w105:18","f":["e1_addsub0_plus"],"wb":1,"c":"w105"}],"calls":["e103a","e103b","e103c","w104","w105"]},{"id":"12-01-01","grade":1,"sem":2,"big":"100까지의 수","title":"몇십","figs":["e1_addsub0_plus"],"types":[{"id":"e105a01","lv":1,"b":5001,"f":["e1_addsub0_plus"],"c":"e105a"},{"id":"e105a02","lv":1,"b":5002,"f":["e1_addsub0_plus"],"c":"e105a"},{"id":"e105a03","lv":1,"b":5003,"f":["e1_addsub0_plus"],"c":"e105a"},{"id":"e105a04","lv":1,"b":5004,"f":["e1_addsub0_plus"],"c":"e105a"},{"id":"e105a05","lv":1,"b":5005,"f":[],"c":"e105a"},{"id":"e105a06","lv":2,"b":5006,"f":["e1_addsub0_plus"],"c":"e105a"},{"id":"e105a07","lv":2,"b":5006,"f":["e1_addsub0_plus"],"c":"e105a"},{"id":"w10601","lv":2,"b":"w106:1","f":["e1_addsub0_plus"],"wb":1,"c":"w106"},{"id":"w10602","lv":3,"b":"w106:2","f":["e1_addsub0_plus"],"wb":1,"c":"w106"},{"id":"w10603","lv":4,"b":"w106:3","f":["e1_addsub0_plus"],"wb":1,"c":"w106"}],"calls":["e105a","w106"]},{"id":"12-01-02","grade":1,"sem":2,"big":"100까지의 수","title":"99까지의 수","figs":["e1_addsub0_plus"],"types":[{"id":"e105a08","lv":1,"b":5007,"f":["e1_addsub0_plus"],"c":"e105a"},{"id":"e105a09","lv":1,"b":5008,"f":["e1_addsub0_plus"],"c":"e105a"},{"id":"e105a10","lv":1,"b":5009,"f":["e1_addsub0_plus"],"c":"e105a"},{"id":"e105a11","lv":1,"b":5010,"f":["e1_addsub0_plus"],"c":"e105a"},{"id":"e105a12","lv":2,"b":5011,"f":["e1_addsub0_plus"],"c":"e105a"},{"id":"e105a13","lv":2,"b":5012,"f":["e1_addsub0_plus"],"c":"e105a"},{"id":"w10604","lv":3,"b":"w106:4","f":[],"wb":1,"c":"w106"},{"id":"w10605","lv":3,"b":"w106:5","f":["e1_addsub0_plus"],"wb":1,"c":"w106"},{"id":"w10606","lv":3,"b":"w106:6","f":[],"wb":1,"c":"w106"},{"id":"w10607","lv":3,"b":"w106:7","f":[],"wb":1,"c":"w106"},{"id":"w10608","lv":3,"b":"w106:7","f":[],"wb":1,"c":"w106"}],"calls":["e105a","w106"]},{"id":"12-01-03","grade":1,"sem":2,"big":"100까지의 수","title":"순서·크기","figs":["e1_addsub0_plus"],"types":[{"id":"e105a14","lv":1,"b":5013,"f":[],"c":"e105a"},{"id":"e105a15","lv":1,"b":5014,"f":[],"c":"e105a"},{"id":"e105b01","lv":2,"b":5015,"f":[],"c":"e105b"},{"id":"e105b02","lv":2,"b":5015,"f":[],"c":"e105b"},{"id":"e105b03","lv":2,"b":5016,"f":[],"c":"e105b"},{"id":"e105b04","lv":2,"b":5016,"f":[],"c":"e105b"},{"id":"e105b05","lv":2,"b":5017,"f":[],"c":"e105b"},{"id":"e105b06","lv":3,"b":5018,"f":[],"c":"e105b"},{"id":"e105b07","lv":3,"b":5018,"f":[],"c":"e105b"},{"id":"e105b08","lv":2,"b":5019,"f":[],"c":"e105b"},{"id":"e105b09","lv":2,"b":5020,"f":["e1_addsub0_plus"],"c":"e105b"},{"id":"e105b10","lv":2,"b":5021,"f":[],"c":"e105b"},{"id":"e105b11","lv":2,"b":5022,"f":[],"c":"e105b"},{"id":"e105b12","lv":2,"b":5023,"f":["e1_addsub0_plus"],"c":"e105b"},{"id":"e105b13","lv":3,"b":5024,"f":[],"c":"e105b"},{"id":"e105b14","lv":3,"b":5025,"f":["e1_addsub0_plus"],"c":"e105b"},{"id":"e105b15","lv":2,"b":5026,"f":[],"c":"e105b"},{"id":"e105d01","lv":1,"b":5030,"f":[],"c":"e105d"},{"id":"e105d02","lv":1,"b":5030,"f":[],"c":"e105d"},{"id":"w10609","lv":3,"b":"w106:8","f":["e1_addsub0_plus"],"wb":1,"c":"w106"},{"id":"w10610","lv":2,"b":"w106:9","f":["e1_addsub0_plus"],"wb":1,"c":"w106"},{"id":"w10611","lv":3,"b":"w106:10","f":["e1_addsub0_plus"],"wb":1,"c":"w106"},{"id":"w10612","lv":3,"b":"w106:10","f":[],"wb":1,"c":"w106"},{"id":"w10613","lv":4,"b":"w106:11","f":[],"wb":1,"c":"w106"},{"id":"w10614","lv":3,"b":"w106:12","f":["e1_addsub0_plus"],"wb":1,"c":"w106"},{"id":"w10615","lv":3,"b":"w106:12","f":[],"wb":1,"c":"w106"},{"id":"w10616","lv":2,"b":"w106:13","f":["e1_addsub0_plus"],"wb":1,"c":"w106"},{"id":"w10617","lv":3,"b":"w106:14","f":[],"wb":1,"c":"w106"},{"id":"w10618","lv":2,"b":"w106:15","f":["e1_addsub0_plus"],"wb":1,"c":"w106"},{"id":"w10619","lv":2,"b":"w106:16","f":["e1_addsub0_plus"],"wb":1,"c":"w106"},{"id":"w10620","lv":2,"b":"w106:16","f":["e1_addsub0_plus"],"wb":1,"c":"w106"},{"id":"w10621","lv":3,"b":"w106:17","f":["e1_addsub0_plus"],"wb":1,"c":"w106"}],"calls":["e105a","e105b","e105d","w106"]},{"id":"12-01-04","grade":1,"sem":2,"big":"100까지의 수","title":"짝수와 홀수","figs":["e1_addsub0_plus"],"types":[{"id":"e105c01","lv":1,"b":5027,"f":[],"c":"e105c"},{"id":"e105c02","lv":3,"b":5028,"f":[],"c":"e105c"},{"id":"e105c03","lv":4,"b":5029,"f":[],"c":"e105c"},{"id":"w10622","lv":3,"b":"w106:18","f":["e1_addsub0_plus"],"wb":1,"c":"w106"},{"id":"w10624","lv":4,"b":"w106:20","f":[],"wb":1,"c":"w106"},{"id":"w10625","lv":3,"b":"w106:21","f":[],"wb":1,"c":"w106"},{"id":"w10626","lv":2,"b":"w106:22","f":[],"wb":1,"c":"w106"},{"id":"w10627","lv":4,"b":"w106:23","f":[],"wb":1,"c":"w106"}],"calls":["e105c","w106"]},{"id":"12-02-01","grade":1,"sem":2,"big":"여러 가지 모양","title":"△□○ 모양 찾기·만들기","figs":["e1_addsub0_plus"],"types":[{"id":"w10701","lv":2,"b":"w107:1","f":[],"wb":1,"c":"w107"},{"id":"w10702","lv":2,"b":"w107:1","f":["e1_addsub0_plus"],"wb":1,"c":"w107"},{"id":"w10703","lv":3,"b":"w107:2","f":["e1_addsub0_plus"],"wb":1,"c":"w107"},{"id":"w10704","lv":3,"b":"w107:2","f":["e1_addsub0_plus"],"wb":1,"c":"w107"},{"id":"w10705","lv":3,"b":"w107:3","f":[],"wb":1,"c":"w107"},{"id":"w10706","lv":4,"b":"w107:4","f":[],"wb":1,"c":"w107"},{"id":"w10707","lv":2,"b":"w107:5","f":[],"wb":1,"c":"w107"},{"id":"w10708","lv":2,"b":"w107:6","f":[],"wb":1,"c":"w107"},{"id":"w10709","lv":3,"b":"w107:7","f":["e1_addsub0_plus"],"wb":1,"c":"w107"},{"id":"w10710","lv":2,"b":"w107:8","f":["e1_addsub0_plus"],"wb":1,"c":"w107"},{"id":"w10711","lv":2,"b":"w107:8","f":["e1_addsub0_plus"],"wb":1,"c":"w107"},{"id":"w10712","lv":2,"b":"w107:9","f":[],"wb":1,"c":"w107"},{"id":"w10713","lv":3,"b":"w107:10","f":[],"wb":1,"c":"w107"},{"id":"w10714","lv":4,"b":"w107:11","f":[],"wb":1,"c":"w107"},{"id":"w10715","lv":3,"b":"w107:12","f":[],"wb":1,"c":"w107"},{"id":"w10716","lv":4,"b":"w107:13","f":[],"wb":1,"c":"w107"}],"calls":["w107"]},{"id":"12-03-01","grade":1,"sem":2,"big":"덧셈과 뺄셈(1)","title":"받아올림 없는 두 자리 수 덧셈·뺄셈","figs":["e1_addsub0_plus"],"types":[{"id":"e104a01","lv":1,"b":4001,"f":[],"c":"e104a"},{"id":"e104a02","lv":1,"b":4001,"f":[],"c":"e104a"},{"id":"e104a03","lv":1,"b":4001,"f":[],"c":"e104a"},{"id":"e104a04","lv":1,"b":4001,"f":[],"c":"e104a"},{"id":"e104a05","lv":1,"b":4001,"f":[],"c":"e104a"},{"id":"e104a06","lv":1,"b":4001,"f":[],"c":"e104a"},{"id":"e104a07","lv":1,"b":4001,"f":[],"c":"e104a"},{"id":"e104a08","lv":1,"b":4001,"f":[],"c":"e104a"},{"id":"e104a09","lv":1,"b":4001,"f":[],"c":"e104a"},{"id":"e104a10","lv":1,"b":4001,"f":[],"c":"e104a"},{"id":"e104a11","lv":1,"b":4001,"f":[],"c":"e104a"},{"id":"e104a12","lv":1,"b":4001,"f":[],"c":"e104a"},{"id":"e104a13","lv":1,"b":4001,"f":[],"c":"e104a"},{"id":"e104a14","lv":1,"b":4001,"f":[],"c":"e104a"},{"id":"f10401","lv":2,"b":900008,"f":["e1_addsub0_plus"],"nw":1,"c":"f104"},{"id":"f10402","lv":2,"b":900009,"f":["e1_addsub0_plus"],"nw":1,"c":"f104"},{"id":"f10403","lv":3,"b":900010,"f":["e1_addsub0_plus"],"nw":1,"c":"f104"},{"id":"f10404","lv":3,"b":900011,"f":["e1_addsub0_plus"],"nw":1,"c":"f104"},{"id":"f10405","lv":2,"b":900012,"f":[],"nw":1,"c":"f104"},{"id":"f10406","lv":2,"b":900013,"f":[],"nw":1,"c":"f104"},{"id":"f10407","lv":2,"b":900014,"f":[],"nw":1,"c":"f104"},{"id":"f10408","lv":3,"b":900015,"f":["e1_addsub0_plus"],"nw":1,"c":"f104"},{"id":"w10802","lv":3,"b":"w108:1","f":[],"wb":1,"c":"w108"},{"id":"w10803","lv":3,"b":"w108:2","f":["e1_addsub0_plus"],"wb":1,"c":"w108"},{"id":"w10804","lv":2,"b":"w108:3","f":["e1_addsub0_plus"],"wb":1,"c":"w108"},{"id":"w10805","lv":3,"b":"w108:4","f":[],"wb":1,"c":"w108"},{"id":"w10806","lv":3,"b":"w108:4","f":[],"wb":1,"c":"w108"},{"id":"w10807","lv":3,"b":"w108:5","f":[],"wb":1,"c":"w108"},{"id":"w10808","lv":3,"b":"w108:6","f":[],"wb":1,"c":"w108"},{"id":"w10809","lv":3,"b":"w108:6","f":[],"wb":1,"c":"w108"}],"calls":["e104a","f104","w108"]},{"id":"12-03-02","grade":1,"sem":2,"big":"덧셈과 뺄셈(1)","title":"10 만들기 덧셈·뺄셈","figs":["e1_addsub0_plus"],"types":[{"id":"e106a01","lv":3,"b":6001,"f":[],"c":"e106a"},{"id":"e106a02","lv":1,"b":6002,"f":[],"c":"e106a"},{"id":"e106a03","lv":3,"b":6001,"f":[],"c":"e106a"},{"id":"e106a04","lv":1,"b":6003,"f":[],"c":"e106a"},{"id":"e106a05","lv":1,"b":6004,"f":[],"c":"e106a"},{"id":"e106a06","lv":1,"b":6005,"f":[],"c":"e106a"},{"id":"e106a07","lv":1,"b":6005,"f":[],"c":"e106a"},{"id":"e106a08","lv":2,"b":6006,"f":[],"c":"e106a"},{"id":"e106a09","lv":1,"b":6007,"f":[],"c":"e106a"},{"id":"e106a10","lv":1,"b":6008,"f":[],"c":"e106a"},{"id":"e106a11","lv":2,"b":6009,"f":[],"c":"e106a"},{"id":"e106a12","lv":1,"b":6010,"f":[],"c":"e106a"},{"id":"e106a13","lv":1,"b":6011,"f":[],"c":"e106a"},{"id":"e106a14","lv":2,"b":6012,"f":[],"c":"e106a"},{"id":"e106a15","lv":2,"b":6013,"f":[],"c":"e106a"},{"id":"e106b01","lv":1,"b":6014,"f":[],"c":"e106b"},{"id":"e106b02","lv":1,"b":6015,"f":[],"c":"e106b"},{"id":"e106b03","lv":2,"b":6016,"f":[],"c":"e106b"},{"id":"e106b04","lv":3,"b":6017,"f":[],"c":"e106b"},{"id":"e106b05","lv":3,"b":6018,"f":[],"c":"e106b"},{"id":"e106b06","lv":1,"b":6019,"f":["e1_addsub0_plus"],"c":"e106b"},{"id":"f10601","lv":2,"b":900016,"f":["e1_addsub0_plus"],"nw":1,"c":"f106"},{"id":"f10602","lv":1,"b":900017,"f":[],"nw":1,"c":"f106"},{"id":"f10603","lv":2,"b":900018,"f":["e1_addsub0_plus"],"nw":1,"c":"f106"},{"id":"f10604","lv":3,"b":900019,"f":[],"nw":1,"c":"f106"},{"id":"f10605","lv":2,"b":900020,"f":[],"nw":1,"c":"f106"},{"id":"f10606","lv":2,"b":900021,"f":["e1_addsub0_plus"],"nw":1,"c":"f106"},{"id":"f10607","lv":4,"b":900022,"f":["e1_addsub0_plus"],"nw":1,"c":"f106"},{"id":"f10608","lv":1,"b":900023,"f":["e1_addsub0_plus"],"nw":1,"c":"f106"},{"id":"w10810","lv":2,"b":"w108:7","f":[],"wb":1,"c":"w108"},{"id":"w10811","lv":3,"b":"w108:8","f":["e1_addsub0_plus"],"wb":1,"c":"w108"},{"id":"w10812","lv":3,"b":"w108:9","f":[],"wb":1,"c":"w108"},{"id":"w10813","lv":2,"b":"w108:10","f":[],"wb":1,"c":"w108"},{"id":"w10814","lv":2,"b":"w108:11","f":[],"wb":1,"c":"w108"},{"id":"w10815","lv":3,"b":"w108:12","f":[],"wb":1,"c":"w108"},{"id":"w10816","lv":3,"b":"w108:12","f":[],"wb":1,"c":"w108"},{"id":"w10817","lv":2,"b":"w108:13","f":[],"wb":1,"c":"w108"},{"id":"w10818","lv":3,"b":"w108:14","f":[],"wb":1,"c":"w108"},{"id":"w10819","lv":4,"b":"w108:15","f":["e1_addsub0_plus"],"wb":1,"c":"w108"},{"id":"w10820","lv":3,"b":"w108:16","f":[],"wb":1,"c":"w108"},{"id":"w10821","lv":4,"b":"w108:17","f":[],"wb":1,"c":"w108"},{"id":"w10822","lv":2,"b":"w108:19","f":["e1_addsub0_plus"],"wb":1,"c":"w108"},{"id":"w10823","lv":4,"b":"w108:20","f":[],"wb":1,"c":"w108"},{"id":"w10824","lv":3,"b":"w108:21","f":[],"wb":1,"c":"w108"},{"id":"w10825","lv":4,"b":"w108:22","f":[],"wb":1,"c":"w108"}],"calls":["e106a","e106b","f106","w108"]},{"id":"12-04-01","grade":1,"sem":2,"big":"시계 보기","title":"몇 시, 몇 시 30분","figs":["e1_addsub0_plus"],"types":[{"id":"w10901","lv":1,"b":"w109:1","f":["e1_addsub0_plus"],"wb":1,"c":"w109"},{"id":"w10902","lv":2,"b":"w109:2","f":["e1_addsub0_plus"],"wb":1,"c":"w109"},{"id":"w10903","lv":3,"b":"w109:3","f":["e1_addsub0_plus"],"wb":1,"c":"w109"},{"id":"w10904","lv":2,"b":"w109:4","f":["e1_addsub0_plus"],"wb":1,"c":"w109"},{"id":"w10905","lv":2,"b":"w109:5","f":["e1_addsub0_plus"],"wb":1,"c":"w109"},{"id":"w10906","lv":2,"b":"w109:5","f":["e1_addsub0_plus"],"wb":1,"c":"w109"},{"id":"w10907","lv":2,"b":"w109:6","f":["e1_addsub0_plus"],"wb":1,"c":"w109"},{"id":"w10908","lv":3,"b":"w109:7","f":["e1_addsub0_plus"],"wb":1,"c":"w109"},{"id":"w10909","lv":3,"b":"w109:7","f":["e1_addsub0_plus"],"wb":1,"c":"w109"},{"id":"w10910","lv":3,"b":"w109:8","f":["e1_addsub0_plus"],"wb":1,"c":"w109"},{"id":"w10911","lv":2,"b":"w109:9","f":["e1_addsub0_plus"],"wb":1,"c":"w109"},{"id":"w10912","lv":2,"b":"w109:9","f":["e1_addsub0_plus"],"wb":1,"c":"w109"}],"calls":["w109"]},{"id":"12-05-01","grade":1,"sem":2,"big":"덧셈과 뺄셈(2)","title":"받아올림·받아내림 있는 (몇)+(몇),(십몇)-(몇)","figs":["e1_addsub0_plus"],"types":[{"id":"e107a01","lv":3,"b":7001,"f":[],"c":"e107a"},{"id":"e107a02","lv":3,"b":7001,"f":[],"c":"e107a"},{"id":"e107a03","lv":3,"b":7002,"f":[],"c":"e107a"},{"id":"e107a04","lv":3,"b":7002,"f":[],"c":"e107a"},{"id":"e107a05","lv":1,"b":7003,"f":[],"c":"e107a"},{"id":"e107a06","lv":1,"b":7003,"f":[],"c":"e107a"},{"id":"e107a07","lv":1,"b":7004,"f":[],"c":"e107a"},{"id":"e107a08","lv":3,"b":7005,"f":[],"c":"e107a"},{"id":"e107a09","lv":3,"b":7005,"f":[],"c":"e107a"},{"id":"e107a10","lv":1,"b":7003,"f":[],"c":"e107a"},{"id":"e107a11","lv":3,"b":7006,"f":[],"c":"e107a"},{"id":"e107a12","lv":1,"b":7007,"f":[],"c":"e107a"},{"id":"w11001","lv":2,"b":"w110:1","f":["e1_addsub0_plus"],"wb":1,"c":"w110"},{"id":"w11002","lv":2,"b":"w110:1","f":["e1_addsub0_plus"],"wb":1,"c":"w110"},{"id":"w11003","lv":2,"b":"w110:2","f":["e1_addsub0_plus"],"wb":1,"c":"w110"},{"id":"w11004","lv":2,"b":"w110:2","f":[],"wb":1,"c":"w110"},{"id":"w11005","lv":4,"b":"w110:3","f":[],"wb":1,"c":"w110"},{"id":"w11006","lv":4,"b":"w110:4","f":[],"wb":1,"c":"w110"},{"id":"w11007","lv":3,"b":"w110:5","f":[],"wb":1,"c":"w110"},{"id":"w11008","lv":3,"b":"w110:6","f":[],"wb":1,"c":"w110"},{"id":"w11009","lv":2,"b":"w110:7","f":["e1_addsub0_plus"],"wb":1,"c":"w110"},{"id":"w11010","lv":4,"b":"w110:8","f":[],"wb":1,"c":"w110"},{"id":"w11011","lv":4,"b":"w110:8","f":[],"wb":1,"c":"w110"},{"id":"w11012","lv":4,"b":"w110:9","f":[],"wb":1,"c":"w110"},{"id":"w11014","lv":4,"b":"w110:11","f":[],"wb":1,"c":"w110"},{"id":"w11015","lv":3,"b":"w110:12","f":["e1_addsub0_plus"],"wb":1,"c":"w110"},{"id":"w11016","lv":3,"b":"w110:12","f":["e1_addsub0_plus"],"wb":1,"c":"w110"},{"id":"w11017","lv":3,"b":"w110:13","f":[],"wb":1,"c":"w110"},{"id":"w11018","lv":4,"b":"w110:14","f":[],"wb":1,"c":"w110"},{"id":"w11019","lv":4,"b":"w110:15","f":[],"wb":1,"c":"w110"},{"id":"w11020","lv":4,"b":"w110:16","f":[],"wb":1,"c":"w110"},{"id":"w11021","lv":3,"b":"w110:17","f":[],"wb":1,"c":"w110"},{"id":"w11022","lv":1,"b":"w110:18","f":["e1_addsub0_plus"],"wb":1,"c":"w110"},{"id":"w11023","lv":2,"b":"w110:19","f":[],"wb":1,"c":"w110"},{"id":"w11024","lv":3,"b":"w110:20","f":[],"wb":1,"c":"w110"},{"id":"w11025","lv":3,"b":"w110:21","f":[],"wb":1,"c":"w110"},{"id":"w11026","lv":3,"b":"w110:22","f":[],"wb":1,"c":"w110"},{"id":"w11027","lv":4,"b":"w110:23","f":[],"wb":1,"c":"w110"},{"id":"w11028","lv":4,"b":"w110:23","f":[],"wb":1,"c":"w110"},{"id":"w11029","lv":4,"b":"w110:24","f":[],"wb":1,"c":"w110"},{"id":"w11101","lv":3,"b":"w111:1","f":[],"wb":1,"c":"w111"},{"id":"w11102","lv":4,"b":"w111:2","f":[],"wb":1,"c":"w111"},{"id":"w11103","lv":2,"b":"w111:3","f":["e1_addsub0_plus"],"wb":1,"c":"w111"},{"id":"w11104","lv":2,"b":"w111:3","f":["e1_addsub0_plus"],"wb":1,"c":"w111"},{"id":"w11105","lv":4,"b":"w111:4","f":[],"wb":1,"c":"w111"},{"id":"w11106","lv":4,"b":"w111:4","f":[],"wb":1,"c":"w111"},{"id":"w11107","lv":3,"b":"w111:5","f":["e1_addsub0_plus"],"wb":1,"c":"w111"},{"id":"w11108","lv":3,"b":"w111:6","f":[],"wb":1,"c":"w111"},{"id":"w11109","lv":3,"b":"w111:7","f":[],"wb":1,"c":"w111"},{"id":"w11110","lv":2,"b":"w111:8","f":["e1_addsub0_plus"],"wb":1,"c":"w111"},{"id":"w11111","lv":4,"b":"w111:9","f":[],"wb":1,"c":"w111"},{"id":"w11112","lv":3,"b":"w111:10","f":[],"wb":1,"c":"w111"},{"id":"w11113","lv":2,"b":"w111:11","f":[],"wb":1,"c":"w111"},{"id":"w11114","lv":4,"b":"w111:12","f":[],"wb":1,"c":"w111"},{"id":"w11115","lv":4,"b":"w111:12","f":[],"wb":1,"c":"w111"},{"id":"w11116","lv":4,"b":"w111:13","f":[],"wb":1,"c":"w111"},{"id":"w11117","lv":3,"b":"w111:14","f":["e1_addsub0_plus"],"wb":1,"c":"w111"},{"id":"w11118","lv":4,"b":"w111:15","f":[],"wb":1,"c":"w111"},{"id":"w11119","lv":3,"b":"w111:16","f":[],"wb":1,"c":"w111"},{"id":"w11120","lv":4,"b":"w111:17","f":[],"wb":1,"c":"w111"},{"id":"w11121","lv":4,"b":"w111:18","f":[],"wb":1,"c":"w111"},{"id":"w11122","lv":4,"b":"w111:18","f":[],"wb":1,"c":"w111"},{"id":"w11123","lv":4,"b":"w111:19","f":[],"wb":1,"c":"w111"},{"id":"w11124","lv":3,"b":"w111:20","f":[],"wb":1,"c":"w111"},{"id":"w11125","lv":3,"b":"w111:21","f":[],"wb":1,"c":"w111"}],"calls":["e107a","w110","w111"]},{"id":"12-06-01","grade":1,"sem":2,"big":"규칙 찾기","title":"규칙 찾기·만들기","figs":["e1_addsub0_plus"],"types":[{"id":"w11201","lv":2,"b":"w112:1","f":[],"wb":1,"c":"w112"},{"id":"w11202","lv":3,"b":"w112:2","f":[],"wb":1,"c":"w112"},{"id":"w11203","lv":2,"b":"w112:3","f":["e1_addsub0_plus"],"wb":1,"c":"w112"},{"id":"w11204","lv":2,"b":"w112:4","f":[],"wb":1,"c":"w112"},{"id":"w11205","lv":2,"b":"w112:4","f":[],"wb":1,"c":"w112"},{"id":"w11206","lv":2,"b":"w112:5","f":["e1_addsub0_plus"],"wb":1,"c":"w112"},{"id":"w11207","lv":2,"b":"w112:5","f":["e1_addsub0_plus"],"wb":1,"c":"w112"},{"id":"w11208","lv":2,"b":"w112:6","f":["e1_addsub0_plus"],"wb":1,"c":"w112"},{"id":"w11209","lv":3,"b":"w112:7","f":[],"wb":1,"c":"w112"},{"id":"w11210","lv":2,"b":"w112:8","f":[],"wb":1,"c":"w112"},{"id":"w11211","lv":3,"b":"w112:9","f":[],"wb":1,"c":"w112"},{"id":"w11212","lv":2,"b":"w112:10","f":[],"wb":1,"c":"w112"},{"id":"w11213","lv":3,"b":"w112:11","f":[],"wb":1,"c":"w112"},{"id":"w11214","lv":4,"b":"w112:12","f":[],"wb":1,"c":"w112"},{"id":"w11215","lv":4,"b":"w112:13","f":[],"wb":1,"c":"w112"},{"id":"w11216","lv":4,"b":"w112:13","f":[],"wb":1,"c":"w112"},{"id":"w11217","lv":2,"b":"w112:14","f":["e1_addsub0_plus"],"wb":1,"c":"w112"},{"id":"w11301","lv":2,"b":"w113:1","f":["e1_addsub0_plus"],"wb":1,"c":"w113"},{"id":"w11302","lv":2,"b":"w113:1","f":["e1_addsub0_plus"],"wb":1,"c":"w113"},{"id":"w11303","lv":2,"b":"w113:2","f":["e1_addsub0_plus"],"wb":1,"c":"w113"},{"id":"w11304","lv":3,"b":"w113:3","f":["e1_addsub0_plus"],"wb":1,"c":"w113"},{"id":"w11305","lv":3,"b":"w113:4","f":[],"wb":1,"c":"w113"},{"id":"w11306","lv":4,"b":"w113:5","f":[],"wb":1,"c":"w113"},{"id":"w11307","lv":4,"b":"w113:6","f":[],"wb":1,"c":"w113"},{"id":"w11308","lv":4,"b":"w113:7","f":[],"wb":1,"c":"w113"},{"id":"w11309","lv":2,"b":"w113:8","f":[],"wb":1,"c":"w113"},{"id":"w11310","lv":4,"b":"w113:9","f":[],"wb":1,"c":"w113"},{"id":"w11311","lv":3,"b":"w113:10","f":[],"wb":1,"c":"w113"},{"id":"w11312","lv":2,"b":"w113:11","f":[],"wb":1,"c":"w113"},{"id":"w11313","lv":2,"b":"w113:11","f":[],"wb":1,"c":"w113"},{"id":"w11314","lv":3,"b":"w113:12","f":[],"wb":1,"c":"w113"},{"id":"w11315","lv":2,"b":"w113:13","f":[],"wb":1,"c":"w113"},{"id":"w11316","lv":3,"b":"w113:14","f":[],"wb":1,"c":"w113"},{"id":"w11317","lv":3,"b":"w113:15","f":[],"wb":1,"c":"w113"},{"id":"w11318","lv":3,"b":"w113:16","f":[],"wb":1,"c":"w113"},{"id":"w11319","lv":3,"b":"w113:17","f":[],"wb":1,"c":"w113"}],"calls":["w112","w113"]},{"id":"21-01-01","grade":2,"sem":1,"big":"세 자리 수","title":"백, 몇백","figs":[],"types":[],"calls":[]},{"id":"21-01-02","grade":2,"sem":1,"big":"세 자리 수","title":"세 자리 수 자릿값","figs":[],"types":[],"calls":[]},{"id":"21-01-03","grade":2,"sem":1,"big":"세 자리 수","title":"뛰어 세기","figs":["e2_gugu_plus"],"types":[{"id":"e201a01","lv":1,"b":1001,"f":["e2_gugu_plus"],"c":"e201a"},{"id":"e201a02","lv":1,"b":1001,"f":["e2_gugu_plus"],"c":"e201a"},{"id":"e201a03","lv":1,"b":1001,"f":["e2_gugu_plus"],"c":"e201a"},{"id":"e201a04","lv":3,"b":1002,"f":["e2_gugu_plus"],"c":"e201a"},{"id":"e201a05","lv":3,"b":1003,"f":[],"c":"e201a"}],"calls":["e201a"]},{"id":"21-01-04","grade":2,"sem":1,"big":"세 자리 수","title":"크기 비교","figs":["e2_gugu_plus"],"types":[{"id":"e201a06","lv":2,"b":1004,"f":[],"c":"e201a"},{"id":"e201a07","lv":2,"b":1005,"f":[],"c":"e201a"},{"id":"e201a08","lv":3,"b":1006,"f":["e2_gugu_plus"],"c":"e201a"},{"id":"e201a09","lv":3,"b":1006,"f":["e2_gugu_plus"],"c":"e201a"}],"calls":["e201a"]},{"id":"21-02-01","grade":2,"sem":1,"big":"여러 가지 도형","title":"삼각형·사각형·원","figs":[],"types":[],"calls":[]},{"id":"21-02-02","grade":2,"sem":1,"big":"여러 가지 도형","title":"칠교판","figs":[],"types":[],"calls":[]},{"id":"21-02-03","grade":2,"sem":1,"big":"여러 가지 도형","title":"쌓기나무 위치·방향","figs":[],"types":[],"calls":[]},{"id":"21-03-01","grade":2,"sem":1,"big":"덧셈과 뺄셈","title":"받아올림 있는 두 자리 수 덧셈","figs":[],"types":[{"id":"e202a01","lv":1,"b":2001,"f":[],"c":"e202a"},{"id":"e202a02","lv":1,"b":2002,"f":[],"c":"e202a"},{"id":"e202a03","lv":2,"b":2003,"f":[],"c":"e202a"},{"id":"e202a04","lv":2,"b":2004,"f":[],"c":"e202a"},{"id":"e202a05","lv":1,"b":2002,"f":[],"c":"e202a"},{"id":"e202a06","lv":3,"b":2005,"f":[],"c":"e202a"},{"id":"e202a07","lv":3,"b":2006,"f":[],"c":"e202a"},{"id":"e202a15","lv":1,"b":2002,"f":[],"c":"e202a"},{"id":"e202b01","lv":1,"b":2002,"f":[],"c":"e202b"},{"id":"e202b02","lv":2,"b":2010,"f":[],"c":"e202b"},{"id":"e202b03","lv":1,"b":2002,"f":[],"c":"e202b"},{"id":"e202b04","lv":3,"b":2011,"f":[],"c":"e202b"},{"id":"e202b05","lv":1,"b":2002,"f":[],"c":"e202b"},{"id":"e202b06","lv":2,"b":2010,"f":[],"c":"e202b"},{"id":"e202b07","lv":1,"b":2002,"f":[],"c":"e202b"},{"id":"e202b08","lv":3,"b":2011,"f":[],"c":"e202b"},{"id":"e202b09","lv":1,"b":2002,"f":[],"c":"e202b"},{"id":"e202b10","lv":2,"b":2010,"f":[],"c":"e202b"},{"id":"e202b11","lv":1,"b":2002,"f":[],"c":"e202b"},{"id":"e202b12","lv":3,"b":2012,"f":[],"c":"e202b"},{"id":"e202b13","lv":3,"b":2013,"f":[],"c":"e202b"}],"calls":["e202a","e202b"]},{"id":"21-03-02","grade":2,"sem":1,"big":"덧셈과 뺄셈","title":"받아내림 뺄셈","figs":[],"types":[{"id":"e202a08","lv":1,"b":2001,"f":[],"c":"e202a"},{"id":"e202a09","lv":1,"b":2002,"f":[],"c":"e202a"},{"id":"e202a10","lv":2,"b":2007,"f":[],"c":"e202a"},{"id":"e202a11","lv":2,"b":2008,"f":[],"c":"e202a"},{"id":"e202a12","lv":1,"b":2002,"f":[],"c":"e202a"},{"id":"e202a13","lv":2,"b":2009,"f":[],"c":"e202a"},{"id":"e202a14","lv":3,"b":2006,"f":[],"c":"e202a"},{"id":"e202c01","lv":3,"b":2014,"f":[],"c":"e202c"},{"id":"e202c02","lv":1,"b":2002,"f":[],"c":"e202c"},{"id":"e202c03","lv":2,"b":2015,"f":[],"c":"e202c"},{"id":"e202c04","lv":1,"b":2002,"f":[],"c":"e202c"},{"id":"e202c05","lv":3,"b":2016,"f":[],"c":"e202c"},{"id":"e202c06","lv":3,"b":2017,"f":[],"c":"e202c"}],"calls":["e202a","e202c"]},{"id":"21-03-03","grade":2,"sem":1,"big":"덧셈과 뺄셈","title":"세 수 계산","figs":["e2_gugu_plus"],"types":[{"id":"e202d10","lv":3,"b":2032,"f":[],"c":"e202d"},{"id":"e202d11","lv":1,"b":2033,"f":[],"c":"e202d"},{"id":"e202d12","lv":3,"b":2034,"f":["e2_gugu_plus"],"c":"e202d"},{"id":"e202e01","lv":3,"b":2035,"f":[],"c":"e202e"},{"id":"e202e02","lv":3,"b":2036,"f":[],"c":"e202e"}],"calls":["e202d","e202e"]},{"id":"21-03-04","grade":2,"sem":1,"big":"덧셈과 뺄셈","title":"덧셈과 뺄셈의 관계","figs":["e2_gugu_plus"],"types":[{"id":"e202c07","lv":2,"b":2018,"f":["e2_gugu_plus"],"c":"e202c"},{"id":"e202c08","lv":2,"b":2018,"f":["e2_gugu_plus"],"c":"e202c"},{"id":"e202c09","lv":2,"b":2019,"f":["e2_gugu_plus"],"c":"e202c"},{"id":"e202c10","lv":2,"b":2019,"f":["e2_gugu_plus"],"c":"e202c"},{"id":"e202c11","lv":2,"b":2020,"f":["e2_gugu_plus"],"c":"e202c"},{"id":"e202c12","lv":4,"b":2021,"f":["e2_gugu_plus"],"c":"e202c"},{"id":"e202c13","lv":3,"b":2022,"f":[],"c":"e202c"},{"id":"e202d02","lv":2,"b":2025,"f":[],"c":"e202d"},{"id":"e202d04","lv":2,"b":2027,"f":[],"c":"e202d"},{"id":"e202d05","lv":2,"b":2027,"f":[],"c":"e202d"},{"id":"e202d08","lv":3,"b":2030,"f":[],"c":"e202d"}],"calls":["e202c","e202d"]},{"id":"21-03-05","grade":2,"sem":1,"big":"덧셈과 뺄셈","title":"□ 구하기","figs":[],"types":[{"id":"e202c14","lv":2,"b":2023,"f":[],"c":"e202c"},{"id":"e202d01","lv":2,"b":2024,"f":[],"c":"e202d"},{"id":"e202d03","lv":3,"b":2026,"f":[],"c":"e202d"},{"id":"e202d06","lv":2,"b":2028,"f":[],"c":"e202d"},{"id":"e202d07","lv":2,"b":2029,"f":[],"c":"e202d"},{"id":"e202d09","lv":2,"b":2031,"f":[],"c":"e202d"}],"calls":["e202c","e202d"]},{"id":"21-04-01","grade":2,"sem":1,"big":"길이 재기","title":"임의 단위","figs":[],"types":[],"calls":[]},{"id":"21-04-02","grade":2,"sem":1,"big":"길이 재기","title":"1 cm","figs":[],"types":[],"calls":[]},{"id":"21-04-03","grade":2,"sem":1,"big":"길이 재기","title":"자로 재기","figs":[],"types":[],"calls":[]},{"id":"21-04-04","grade":2,"sem":1,"big":"길이 재기","title":"어림하기","figs":[],"types":[],"calls":[]},{"id":"21-05-01","grade":2,"sem":1,"big":"분류하기","title":"기준 정해 분류","figs":[],"types":[],"calls":[]},{"id":"21-05-02","grade":2,"sem":1,"big":"분류하기","title":"분류하여 세기","figs":[],"types":[],"calls":[]},{"id":"21-06-01","grade":2,"sem":1,"big":"곱셈","title":"묶어 세기","figs":["e2_gugu_plus"],"types":[{"id":"e203a01","lv":3,"b":3001,"f":["e2_gugu_plus"],"c":"e203a"},{"id":"e203a02","lv":1,"b":3002,"f":[],"c":"e203a"},{"id":"e203a03","lv":1,"b":3003,"f":["e2_gugu_plus"],"c":"e203a"}],"calls":["e203a"]},{"id":"21-06-02","grade":2,"sem":1,"big":"곱셈","title":"몇의 몇 배","figs":[],"types":[],"calls":[]},{"id":"21-06-03","grade":2,"sem":1,"big":"곱셈","title":"곱셈식","figs":["e2_gugu_plus"],"types":[{"id":"e203a04","lv":1,"b":3004,"f":["e2_gugu_plus"],"c":"e203a"},{"id":"e203a05","lv":2,"b":3005,"f":["e2_gugu_plus"],"c":"e203a"},{"id":"e203a06","lv":2,"b":3006,"f":["e2_gugu_plus"],"c":"e203a"},{"id":"e203a07","lv":4,"b":3007,"f":["e2_gugu_plus"],"c":"e203a"}],"calls":["e203a"]},{"id":"22-01-01","grade":2,"sem":2,"big":"네 자리 수","title":"천, 몇천","figs":[],"types":[],"calls":[]},{"id":"22-01-02","grade":2,"sem":2,"big":"네 자리 수","title":"네 자리 수","figs":[],"types":[{"id":"e204b03","lv":4,"b":4012,"f":[],"c":"e204b"},{"id":"e204b04","lv":4,"b":4013,"f":[],"c":"e204b"},{"id":"e204b05","lv":4,"b":4014,"f":[],"c":"e204b"},{"id":"e204b06","lv":4,"b":4015,"f":[],"c":"e204b"},{"id":"e204b07","lv":4,"b":4016,"f":[],"c":"e204b"},{"id":"e204b08","lv":4,"b":4017,"f":[],"c":"e204b"},{"id":"e204b09","lv":4,"b":4018,"f":[],"c":"e204b"},{"id":"e204b10","lv":4,"b":4018,"f":[],"c":"e204b"},{"id":"e204b11","lv":4,"b":4019,"f":[],"c":"e204b"}],"calls":["e204b"]},{"id":"22-01-03","grade":2,"sem":2,"big":"네 자리 수","title":"뛰어 세기","figs":["e2_gugu_plus"],"types":[{"id":"e204a01","lv":1,"b":4001,"f":["e2_gugu_plus"],"c":"e204a"},{"id":"e204a02","lv":1,"b":4001,"f":["e2_gugu_plus"],"c":"e204a"},{"id":"e204a03","lv":1,"b":4001,"f":["e2_gugu_plus"],"c":"e204a"},{"id":"e204a04","lv":1,"b":4001,"f":["e2_gugu_plus"],"c":"e204a"},{"id":"e204a05","lv":3,"b":4002,"f":["e2_gugu_plus"],"c":"e204a"},{"id":"e204a06","lv":3,"b":4003,"f":["e2_gugu_plus"],"c":"e204a"},{"id":"e204a07","lv":3,"b":4004,"f":[],"c":"e204a"},{"id":"e204a08","lv":3,"b":4005,"f":["e2_gugu_plus"],"c":"e204a"}],"calls":["e201a","e204a"]},{"id":"22-01-04","grade":2,"sem":2,"big":"네 자리 수","title":"크기 비교","figs":[],"types":[{"id":"e204a09","lv":2,"b":4006,"f":[],"c":"e204a"},{"id":"e204a10","lv":2,"b":4007,"f":[],"c":"e204a"},{"id":"e204a11","lv":2,"b":4008,"f":[],"c":"e204a"},{"id":"e204a12","lv":2,"b":4009,"f":[],"c":"e204a"},{"id":"e204a13","lv":2,"b":4010,"f":[],"c":"e204a"},{"id":"e204b01","lv":2,"b":4006,"f":[],"c":"e204b"},{"id":"e204b02","lv":2,"b":4011,"f":[],"c":"e204b"}],"calls":["e201a","e204a","e204b"]},{"id":"22-02-01","grade":2,"sem":2,"big":"곱셈구구","title":"2~9단","figs":["e2_gugu_plus"],"types":[{"id":"e205a01","lv":1,"b":5001,"f":["e2_gugu_plus"],"c":"e205a"},{"id":"e205a02","lv":1,"b":5002,"f":[],"c":"e205a"},{"id":"e205a03","lv":1,"b":5003,"f":["e2_gugu_plus"],"c":"e205a"},{"id":"e205a04","lv":1,"b":5004,"f":["e2_gugu_plus"],"c":"e205a"},{"id":"e205a05","lv":1,"b":5005,"f":[],"c":"e205a"},{"id":"e205a06","lv":1,"b":5001,"f":["e2_gugu_plus"],"c":"e205a"},{"id":"e205a07","lv":1,"b":5006,"f":["e2_gugu_plus"],"c":"e205a"},{"id":"e205a08","lv":1,"b":5002,"f":[],"c":"e205a"},{"id":"e205a09","lv":1,"b":5003,"f":["e2_gugu_plus"],"c":"e205a"},{"id":"e205a10","lv":1,"b":5004,"f":["e2_gugu_plus"],"c":"e205a"},{"id":"e205a11","lv":1,"b":5005,"f":[],"c":"e205a"},{"id":"e205a12","lv":3,"b":5007,"f":[],"c":"e205a"},{"id":"e205a13","lv":1,"b":5008,"f":[],"c":"e205a"},{"id":"e205b01","lv":1,"b":5002,"f":[],"c":"e205b"},{"id":"e205b04","lv":2,"b":5010,"f":["e2_gugu_plus"],"c":"e205b"},{"id":"e205b05","lv":3,"b":5011,"f":[],"c":"e205b"},{"id":"e205b06","lv":3,"b":5012,"f":[],"c":"e205b"},{"id":"e205b07","lv":1,"b":5013,"f":["e2_gugu_plus"],"c":"e205b"},{"id":"e205b08","lv":2,"b":5014,"f":["e2_gugu_plus"],"c":"e205b"},{"id":"e205b09","lv":1,"b":5002,"f":[],"c":"e205b"},{"id":"e205b10","lv":1,"b":5015,"f":["e2_gugu_plus"],"c":"e205b"},{"id":"e205b11","lv":1,"b":5016,"f":["e2_gugu_plus"],"c":"e205b"},{"id":"e205b12","lv":2,"b":5017,"f":["e2_gugu_plus"],"c":"e205b"},{"id":"e205b13","lv":2,"b":5014,"f":["e2_gugu_plus"],"c":"e205b"},{"id":"e205b14","lv":1,"b":5002,"f":[],"c":"e205b"},{"id":"e205c01","lv":1,"b":5018,"f":["e2_gugu_plus"],"c":"e205c"},{"id":"e205c02","lv":2,"b":5019,"f":["e2_gugu_plus"],"c":"e205c"},{"id":"e205c03","lv":1,"b":5002,"f":[],"c":"e205c"},{"id":"e205c04","lv":1,"b":5016,"f":["e2_gugu_plus"],"c":"e205c"},{"id":"e205c05","lv":3,"b":5020,"f":[],"c":"e205c"},{"id":"e205c06","lv":3,"b":5020,"f":[],"c":"e205c"},{"id":"e205c07","lv":1,"b":5002,"f":[],"c":"e205c"},{"id":"e205c10","lv":3,"b":5022,"f":["e2_gugu_plus"],"c":"e205c"},{"id":"e205c11","lv":3,"b":5011,"f":[],"c":"e205c"},{"id":"e205c12","lv":3,"b":5011,"f":[],"c":"e205c"},{"id":"e205d05","lv":2,"b":5028,"f":["e2_gugu_plus"],"c":"e205d"},{"id":"e205d06","lv":2,"b":5029,"f":["e2_gugu_plus"],"c":"e205d"},{"id":"e205d08","lv":3,"b":5031,"f":["e2_gugu_plus"],"c":"e205d"},{"id":"e205d09","lv":2,"b":5032,"f":[],"c":"e205d"},{"id":"e205d10","lv":2,"b":5033,"f":[],"c":"e205d"},{"id":"e205d11","lv":3,"b":5034,"f":["e2_gugu_plus"],"c":"e205d"},{"id":"e205e01","lv":2,"b":5033,"f":[],"c":"e205e"},{"id":"e205e03","lv":2,"b":5036,"f":[],"c":"e205e"}],"calls":["e205a","e205b","e205c","e205d","e205e"]},{"id":"22-02-02","grade":2,"sem":2,"big":"곱셈구구","title":"1단과 0의 곱","figs":["e2_gugu_plus"],"types":[{"id":"e205c13","lv":1,"b":5018,"f":["e2_gugu_plus"],"c":"e205c"},{"id":"e205c14","lv":1,"b":5023,"f":["e2_gugu_plus"],"c":"e205c"},{"id":"e205c15","lv":1,"b":5024,"f":[],"c":"e205c"},{"id":"e205d01","lv":1,"b":5024,"f":["e2_gugu_plus"],"c":"e205d"},{"id":"e205d02","lv":1,"b":5025,"f":[],"c":"e205d"},{"id":"e205d03","lv":2,"b":5026,"f":[],"c":"e205d"},{"id":"e205d04","lv":1,"b":5027,"f":["e2_gugu_plus"],"c":"e205d"}],"calls":["e205c","e205d"]},{"id":"22-02-03","grade":2,"sem":2,"big":"곱셈구구","title":"곱셈표","figs":["e2_gugu_plus"],"types":[{"id":"e205b02","lv":3,"b":5009,"f":["e2_gugu_plus"],"c":"e205b"},{"id":"e205b03","lv":3,"b":5009,"f":["e2_gugu_plus"],"c":"e205b"},{"id":"e205c08","lv":3,"b":5021,"f":["e2_gugu_plus"],"c":"e205c"},{"id":"e205c09","lv":3,"b":5021,"f":["e2_gugu_plus"],"c":"e205c"},{"id":"e205d07","lv":1,"b":5030,"f":["e2_gugu_plus"],"c":"e205d"},{"id":"e205e02","lv":3,"b":5035,"f":[],"c":"e205e"}],"calls":["e205b","e205c","e205d","e205e"]},{"id":"22-03-01","grade":2,"sem":2,"big":"길이 재기","title":"1 m","figs":[],"types":[],"calls":[]},{"id":"22-03-02","grade":2,"sem":2,"big":"길이 재기","title":"m와 cm","figs":[],"types":[],"calls":[]},{"id":"22-03-03","grade":2,"sem":2,"big":"길이 재기","title":"길이의 합과 차","figs":[],"types":[],"calls":[]},{"id":"22-03-04","grade":2,"sem":2,"big":"길이 재기","title":"어림","figs":[],"types":[],"calls":[]},{"id":"22-04-01","grade":2,"sem":2,"big":"시각과 시간","title":"몇 시 몇 분","figs":[],"types":[],"calls":[]},{"id":"22-04-02","grade":2,"sem":2,"big":"시각과 시간","title":"1시간=60분","figs":[],"types":[],"calls":[]},{"id":"22-04-03","grade":2,"sem":2,"big":"시각과 시간","title":"하루·1주일·달력","figs":[],"types":[],"calls":[]},{"id":"22-05-01","grade":2,"sem":2,"big":"표와 그래프","title":"표로 나타내기","figs":[],"types":[],"calls":[]},{"id":"22-05-02","grade":2,"sem":2,"big":"표와 그래프","title":"그래프로 나타내기","figs":[],"types":[],"calls":[]},{"id":"22-06-01","grade":2,"sem":2,"big":"규칙 찾기","title":"무늬·쌓은 모양·수 배열의 규칙","figs":[],"types":[],"calls":[]},{"id":"22-06-02","grade":2,"sem":2,"big":"규칙 찾기","title":"덧셈표·곱셈표 규칙","figs":[],"types":[],"calls":[]},{"id":"22-06-03","grade":2,"sem":2,"big":"규칙 찾기","title":"자신이 정한 규칙 만들기","figs":[],"types":[],"calls":[]},{"id":"31-01-01","grade":3,"sem":1,"big":"덧셈과 뺄셈","title":"세 자리 수 덧셈","figs":["e3_div2_plus"],"types":[{"id":"e301a01","lv":3,"b":1001,"f":[],"c":"e301a"},{"id":"e301a02","lv":1,"b":1002,"f":["e3_div2_plus"],"c":"e301a"},{"id":"e301a03","lv":2,"b":1003,"f":[],"c":"e301a"},{"id":"e301a04","lv":1,"b":1002,"f":["e3_div2_plus"],"c":"e301a"},{"id":"e301a05","lv":3,"b":1001,"f":[],"c":"e301a"},{"id":"e301a06","lv":1,"b":1002,"f":["e3_div2_plus"],"c":"e301a"},{"id":"e301a07","lv":2,"b":1003,"f":[],"c":"e301a"},{"id":"e301a08","lv":1,"b":1002,"f":["e3_div2_plus"],"c":"e301a"},{"id":"e301a09","lv":3,"b":1001,"f":[],"c":"e301a"},{"id":"e301a10","lv":1,"b":1002,"f":["e3_div2_plus"],"c":"e301a"},{"id":"e301a11","lv":2,"b":1003,"f":[],"c":"e301a"},{"id":"e301a12","lv":1,"b":1004,"f":["e3_div2_plus"],"c":"e301a"},{"id":"e301a13","lv":3,"b":1001,"f":[],"c":"e301a"},{"id":"e301a14","lv":1,"b":1002,"f":["e3_div2_plus"],"c":"e301a"},{"id":"e301a15","lv":2,"b":1003,"f":[],"c":"e301a"},{"id":"e301c01","lv":1,"b":1010,"f":[],"c":"e301c"},{"id":"e301c02","lv":1,"b":1011,"f":["e3_div2_plus"],"c":"e301c"},{"id":"e301c03","lv":2,"b":1006,"f":["e3_div2_plus"],"c":"e301c"},{"id":"e301c04","lv":3,"b":1012,"f":[],"c":"e301c"}],"calls":["e301a","e301c"]},{"id":"31-01-02","grade":3,"sem":1,"big":"덧셈과 뺄셈","title":"세 자리 수 뺄셈","figs":["e3_div2_plus"],"types":[{"id":"e301b01","lv":3,"b":1005,"f":[],"c":"e301b"},{"id":"e301b02","lv":1,"b":1002,"f":[],"c":"e301b"},{"id":"e301b03","lv":2,"b":1006,"f":[],"c":"e301b"},{"id":"e301b04","lv":1,"b":1002,"f":["e3_div2_plus"],"c":"e301b"},{"id":"e301b05","lv":3,"b":1007,"f":[],"c":"e301b"},{"id":"e301b06","lv":1,"b":1002,"f":[],"c":"e301b"},{"id":"e301b07","lv":2,"b":1006,"f":[],"c":"e301b"},{"id":"e301b08","lv":1,"b":1002,"f":["e3_div2_plus"],"c":"e301b"},{"id":"e301b09","lv":3,"b":1007,"f":[],"c":"e301b"},{"id":"e301b10","lv":1,"b":1002,"f":[],"c":"e301b"},{"id":"e301b11","lv":2,"b":1006,"f":[],"c":"e301b"},{"id":"e301b12","lv":1,"b":1008,"f":["e3_div2_plus"],"c":"e301b"},{"id":"e301b13","lv":3,"b":1007,"f":[],"c":"e301b"},{"id":"e301b14","lv":1,"b":1002,"f":[],"c":"e301b"},{"id":"e301b15","lv":3,"b":1009,"f":["e3_div2_plus"],"c":"e301b"}],"calls":["e301b"]},{"id":"31-01-03","grade":3,"sem":1,"big":"덧셈과 뺄셈","title":"자연수의 어림셈","figs":[],"types":[],"calls":[]},{"id":"31-02-01","grade":3,"sem":1,"big":"평면도형","title":"선분·반직선·직선","figs":[],"types":[],"calls":[]},{"id":"31-02-02","grade":3,"sem":1,"big":"평면도형","title":"각과 직각","figs":[],"types":[],"calls":[]},{"id":"31-02-03","grade":3,"sem":1,"big":"평면도형","title":"직각삼각형·직사각형·정사각형","figs":[],"types":[],"calls":[]},{"id":"31-03-01","grade":3,"sem":1,"big":"나눗셈","title":"똑같이 나누기","figs":[],"types":[],"calls":[]},{"id":"31-03-02","grade":3,"sem":1,"big":"나눗셈","title":"곱셈과 나눗셈의 관계","figs":[],"types":[],"calls":[]},{"id":"31-03-03","grade":3,"sem":1,"big":"나눗셈","title":"곱셈구구로 몫 구하기","figs":["e3_div2_plus"],"types":[{"id":"e302a01","lv":2,"b":2001,"f":["e3_div2_plus"],"c":"e302a"},{"id":"e302a02","lv":2,"b":2001,"f":[],"c":"e302a"},{"id":"e302a03","lv":2,"b":2001,"f":["e3_div2_plus"],"c":"e302a"},{"id":"e302a04","lv":2,"b":2001,"f":[],"c":"e302a"},{"id":"e302a05","lv":2,"b":2001,"f":["e3_div2_plus"],"c":"e302a"},{"id":"e302a06","lv":2,"b":2001,"f":[],"c":"e302a"},{"id":"e302a07","lv":2,"b":2001,"f":["e3_div2_plus"],"c":"e302a"},{"id":"e302a08","lv":2,"b":2001,"f":[],"c":"e302a"},{"id":"e302a09","lv":1,"b":2002,"f":["e3_div2_plus"],"c":"e302a"},{"id":"e302a10","lv":3,"b":2003,"f":["e3_div2_plus"],"c":"e302a"},{"id":"e302a11","lv":2,"b":2004,"f":["e3_div2_plus"],"c":"e302a"}],"calls":["e302a"]},{"id":"31-04-01","grade":3,"sem":1,"big":"곱셈","title":"(몇십몇)×(몇)","figs":["e3_div2_plus"],"types":[{"id":"e303a01","lv":3,"b":3001,"f":["e3_div2_plus"],"c":"e303a"},{"id":"e303a02","lv":1,"b":3002,"f":["e3_div2_plus"],"c":"e303a"},{"id":"e303a03","lv":1,"b":3002,"f":["e3_div2_plus"],"c":"e303a"},{"id":"e303a04","lv":1,"b":3003,"f":["e3_div2_plus"],"c":"e303a"},{"id":"e303a05","lv":1,"b":3004,"f":["e3_div2_plus"],"c":"e303a"},{"id":"e303a06","lv":1,"b":3005,"f":["e3_div2_plus"],"c":"e303a"},{"id":"e303a07","lv":1,"b":3002,"f":["e3_div2_plus"],"c":"e303a"},{"id":"e303a08","lv":1,"b":3003,"f":["e3_div2_plus"],"c":"e303a"},{"id":"e303a09","lv":1,"b":3004,"f":["e3_div2_plus"],"c":"e303a"},{"id":"e303a10","lv":1,"b":3006,"f":["e3_div2_plus"],"c":"e303a"},{"id":"e303a11","lv":1,"b":3007,"f":["e3_div2_plus"],"c":"e303a"},{"id":"e303b01","lv":1,"b":3007,"f":["e3_div2_plus"],"c":"e303b"},{"id":"e303b02","lv":1,"b":3008,"f":["e3_div2_plus"],"c":"e303b"},{"id":"e303b03","lv":3,"b":3009,"f":["e3_div2_plus"],"c":"e303b"},{"id":"e303b04","lv":1,"b":3006,"f":["e3_div2_plus"],"c":"e303b"},{"id":"e303b05","lv":1,"b":3007,"f":["e3_div2_plus"],"c":"e303b"},{"id":"e303b06","lv":1,"b":3008,"f":["e3_div2_plus"],"c":"e303b"},{"id":"e303b07","lv":3,"b":3009,"f":["e3_div2_plus"],"c":"e303b"}],"calls":["e303a","e303b"]},{"id":"31-05-01","grade":3,"sem":1,"big":"길이와 시간","title":"1 mm, 1 km","figs":[],"types":[],"calls":[]},{"id":"31-05-02","grade":3,"sem":1,"big":"길이와 시간","title":"1초","figs":[],"types":[],"calls":[]},{"id":"31-05-03","grade":3,"sem":1,"big":"길이와 시간","title":"시간의 덧셈·뺄셈","figs":[],"types":[],"calls":[]},{"id":"31-06-01","grade":3,"sem":1,"big":"분수와 소수","title":"똑같이 나누기","figs":[],"types":[],"calls":[]},{"id":"31-06-02","grade":3,"sem":1,"big":"분수와 소수","title":"분수","figs":[],"types":[],"calls":[]},{"id":"31-06-03","grade":3,"sem":1,"big":"분수와 소수","title":"단위분수 크기 비교","figs":["e3_div2_plus"],"types":[{"id":"e304a04","lv":2,"b":4001,"f":["e3_div2_plus"],"c":"e304a"},{"id":"e304a05","lv":2,"b":4004,"f":["e3_div2_plus"],"c":"e304a"},{"id":"e304a06","lv":3,"b":4005,"f":["e3_div2_plus"],"c":"e304a"}],"calls":["e304a"]},{"id":"31-06-04","grade":3,"sem":1,"big":"분수와 소수","title":"소수 한 자리 수","figs":["e3_div2_plus"],"types":[{"id":"e304a07","lv":1,"b":4006,"f":[],"c":"e304a"},{"id":"e304a08","lv":1,"b":4007,"f":["e3_div2_plus"],"c":"e304a"},{"id":"e304a09","lv":1,"b":4008,"f":["e3_div2_plus"],"c":"e304a"},{"id":"e304a10","lv":1,"b":4009,"f":["e3_div2_plus"],"c":"e304a"},{"id":"e304a11","lv":1,"b":4010,"f":["e3_div2_plus"],"c":"e304a"},{"id":"e304a12","lv":2,"b":4011,"f":["e3_div2_plus"],"c":"e304a"},{"id":"e304a13","lv":2,"b":4001,"f":[],"c":"e304a"},{"id":"e304a14","lv":2,"b":4012,"f":[],"c":"e304a"},{"id":"e304a15","lv":4,"b":4013,"f":["e3_div2_plus"],"c":"e304a"}],"calls":["e304a"]},{"id":"32-01-01","grade":3,"sem":2,"big":"곱셈","title":"(세 자리 수)×(한 자리 수)","figs":["e3_div2_plus"],"types":[{"id":"e305a01","lv":3,"b":5001,"f":["e3_div2_plus"],"c":"e305a"},{"id":"e305a02","lv":1,"b":5002,"f":["e3_div2_plus"],"c":"e305a"},{"id":"e305a03","lv":1,"b":5003,"f":["e3_div2_plus"],"c":"e305a"},{"id":"e305a04","lv":1,"b":5004,"f":["e3_div2_plus"],"c":"e305a"},{"id":"e305a05","lv":3,"b":5005,"f":["e3_div2_plus"],"c":"e305a"},{"id":"e305a06","lv":1,"b":5006,"f":["e3_div2_plus"],"c":"e305a"},{"id":"e305a07","lv":1,"b":5007,"f":["e3_div2_plus"],"c":"e305a"},{"id":"e305a08","lv":1,"b":5008,"f":["e3_div2_plus"],"c":"e305a"},{"id":"e305a09","lv":1,"b":5006,"f":["e3_div2_plus"],"c":"e305a"},{"id":"e305a10","lv":3,"b":5009,"f":[],"c":"e305a"},{"id":"e305a11","lv":1,"b":5007,"f":["e3_div2_plus"],"c":"e305a"},{"id":"e305a12","lv":1,"b":5008,"f":["e3_div2_plus"],"c":"e305a"}],"calls":["e305a"]},{"id":"32-01-02","grade":3,"sem":2,"big":"곱셈","title":"(두 자리 수)×(두 자리 수)","figs":["e3_div2_plus"],"types":[{"id":"e305b01","lv":3,"b":5010,"f":[],"c":"e305b"},{"id":"e305b02","lv":1,"b":5003,"f":["e3_div2_plus"],"c":"e305b"},{"id":"e305b03","lv":3,"b":5011,"f":[],"c":"e305b"},{"id":"e305b04","lv":3,"b":5012,"f":["e3_div2_plus"],"c":"e305b"},{"id":"e305b05","lv":1,"b":5003,"f":["e3_div2_plus"],"c":"e305b"},{"id":"e305b06","lv":3,"b":5013,"f":[],"c":"e305b"},{"id":"e305b07","lv":3,"b":5014,"f":[],"c":"e305b"},{"id":"e305b08","lv":3,"b":5015,"f":[],"c":"e305b"},{"id":"e305b09","lv":1,"b":5003,"f":["e3_div2_plus"],"c":"e305b"},{"id":"e305b10","lv":3,"b":5011,"f":[],"c":"e305b"},{"id":"e305b11","lv":3,"b":5016,"f":[],"c":"e305b"},{"id":"e305b12","lv":3,"b":5015,"f":[],"c":"e305b"},{"id":"e305b13","lv":1,"b":5003,"f":["e3_div2_plus"],"c":"e305b"},{"id":"e305c01","lv":1,"b":5003,"f":["e3_div2_plus"],"c":"e305c"},{"id":"e305c02","lv":3,"b":5017,"f":["e3_div2_plus"],"c":"e305c"},{"id":"e305c03","lv":3,"b":5018,"f":["e3_div2_plus"],"c":"e305c"},{"id":"e305c04","lv":1,"b":5003,"f":["e3_div2_plus"],"c":"e305c"},{"id":"e305c05","lv":3,"b":5017,"f":["e3_div2_plus"],"c":"e305c"},{"id":"e305c06","lv":1,"b":5019,"f":["e3_div2_plus"],"c":"e305c"},{"id":"e305c07","lv":1,"b":5020,"f":["e3_div2_plus"],"c":"e305c"},{"id":"e305c08","lv":3,"b":5013,"f":[],"c":"e305c"},{"id":"e305c09","lv":3,"b":5021,"f":[],"c":"e305c"}],"calls":["e305b","e305c"]},{"id":"32-01-03","grade":3,"sem":2,"big":"곱셈","title":"어림셈","figs":[],"types":[],"calls":[]},{"id":"32-02-01","grade":3,"sem":2,"big":"나눗셈","title":"(두/세 자리 수)÷(한 자리 수)","figs":["e3_div2_plus"],"types":[{"id":"e306a01","lv":1,"b":6001,"f":[],"c":"e306a"},{"id":"e306a02","lv":1,"b":6002,"f":["e3_div2_plus"],"c":"e306a"},{"id":"e306a03","lv":2,"b":6003,"f":[],"c":"e306a"},{"id":"e306a04","lv":1,"b":6004,"f":["e3_div2_plus"],"c":"e306a"},{"id":"e306a05","lv":1,"b":6005,"f":["e3_div2_plus"],"c":"e306a"},{"id":"e306a06","lv":3,"b":6006,"f":["e3_div2_plus"],"c":"e306a"},{"id":"e306a07","lv":1,"b":6004,"f":["e3_div2_plus"],"c":"e306a"},{"id":"e306a08","lv":1,"b":6005,"f":["e3_div2_plus"],"c":"e306a"},{"id":"e306a09","lv":3,"b":6006,"f":["e3_div2_plus"],"c":"e306a"},{"id":"e306a10","lv":1,"b":6004,"f":["e3_div2_plus"],"c":"e306a"},{"id":"e306a11","lv":1,"b":6005,"f":["e3_div2_plus"],"c":"e306a"},{"id":"e306a12","lv":3,"b":6007,"f":[],"c":"e306a"},{"id":"e306b09","lv":3,"b":6008,"f":["e3_div2_plus"],"c":"e306b"},{"id":"e306b10","lv":3,"b":6008,"f":["e3_div2_plus"],"c":"e306b"},{"id":"e306b11","lv":1,"b":6009,"f":["e3_div2_plus"],"c":"e306b"}],"calls":["e306a","e306b"]},{"id":"32-02-02","grade":3,"sem":2,"big":"나눗셈","title":"몫과 나머지","figs":["e3_div2_plus"],"types":[{"id":"e306b01","lv":3,"b":6008,"f":["e3_div2_plus"],"c":"e306b"},{"id":"e306b02","lv":1,"b":6009,"f":["e3_div2_plus"],"c":"e306b"},{"id":"e306b03","lv":1,"b":6010,"f":["e3_div2_plus"],"c":"e306b"},{"id":"e306b04","lv":2,"b":6011,"f":[],"c":"e306b"},{"id":"e306b05","lv":3,"b":6008,"f":["e3_div2_plus"],"c":"e306b"},{"id":"e306b06","lv":1,"b":6009,"f":["e3_div2_plus"],"c":"e306b"},{"id":"e306b07","lv":1,"b":6010,"f":["e3_div2_plus"],"c":"e306b"},{"id":"e306b08","lv":3,"b":6012,"f":[],"c":"e306b"},{"id":"e306c01","lv":3,"b":6008,"f":[],"c":"e306c"},{"id":"e306c02","lv":3,"b":6008,"f":[],"c":"e306c"},{"id":"e306c03","lv":1,"b":6004,"f":["e3_div2_plus"],"c":"e306c"},{"id":"e306c04","lv":1,"b":6004,"f":["e3_div2_plus"],"c":"e306c"},{"id":"e306c05","lv":1,"b":6004,"f":["e3_div2_plus"],"c":"e306c"},{"id":"e306c06","lv":1,"b":6004,"f":["e3_div2_plus"],"c":"e306c"},{"id":"e306c07","lv":1,"b":6013,"f":["e3_div2_plus"],"c":"e306c"},{"id":"e306c08","lv":3,"b":6014,"f":[],"c":"e306c"},{"id":"e306c09","lv":3,"b":6014,"f":[],"c":"e306c"},{"id":"e306c10","lv":3,"b":6015,"f":[],"c":"e306c"},{"id":"e306c11","lv":4,"b":6016,"f":[],"c":"e306c"}],"calls":["e306b","e306c"]},{"id":"32-02-03","grade":3,"sem":2,"big":"나눗셈","title":"어림셈","figs":[],"types":[],"calls":[]},{"id":"32-03-01","grade":3,"sem":2,"big":"원","title":"원의 중심·반지름·지름","figs":[],"types":[],"calls":[]},{"id":"32-03-02","grade":3,"sem":2,"big":"원","title":"컴퍼스로 원 그리기","figs":[],"types":[],"calls":[]},{"id":"32-04-01","grade":3,"sem":2,"big":"분수와 소수","title":"분수로 나타내기","figs":[],"types":[],"calls":[]},{"id":"32-04-02","grade":3,"sem":2,"big":"분수와 소수","title":"진분수·가분수·대분수","figs":[],"types":[{"id":"e307a05","lv":3,"b":7003,"f":[],"c":"e307a"},{"id":"e307a06","lv":3,"b":7003,"f":[],"c":"e307a"}],"calls":["e307a"]},{"id":"32-04-03","grade":3,"sem":2,"big":"분수와 소수","title":"분모가 같은 분수 크기 비교","figs":["e3_div2_plus"],"types":[{"id":"e304a01","lv":2,"b":4001,"f":["e3_div2_plus"],"c":"e304a"},{"id":"e304a02","lv":2,"b":4002,"f":["e3_div2_plus"],"c":"e304a"},{"id":"e304a03","lv":2,"b":4003,"f":["e3_div2_plus"],"c":"e304a"},{"id":"e307a01","lv":2,"b":7001,"f":[],"c":"e307a"},{"id":"e307a02","lv":2,"b":7001,"f":[],"c":"e307a"},{"id":"e307a03","lv":2,"b":7002,"f":[],"c":"e307a"},{"id":"e307a04","lv":2,"b":7002,"f":[],"c":"e307a"},{"id":"e307a07","lv":2,"b":7001,"f":[],"c":"e307a"}],"calls":["e304a","e307a"]},{"id":"32-05-01","grade":3,"sem":2,"big":"들이와 무게","title":"L·mL","figs":[],"types":[],"calls":[]},{"id":"32-05-02","grade":3,"sem":2,"big":"들이와 무게","title":"들이 덧셈·뺄셈","figs":[],"types":[],"calls":[]},{"id":"32-05-03","grade":3,"sem":2,"big":"들이와 무게","title":"g·kg·t","figs":[],"types":[],"calls":[]},{"id":"32-05-04","grade":3,"sem":2,"big":"들이와 무게","title":"무게 덧셈·뺄셈","figs":[],"types":[],"calls":[]},{"id":"32-06-01","grade":3,"sem":2,"big":"그림그래프","title":"자료 수집·정리","figs":[],"types":[],"calls":[]},{"id":"32-06-02","grade":3,"sem":2,"big":"그림그래프","title":"그림그래프 나타내기·해석","figs":[],"types":[],"calls":[]},{"id":"41-01-01","grade":4,"sem":1,"big":"큰 수","title":"만, 다섯 자리 수","figs":[],"types":[{"id":"e401a01","lv":1,"b":1001,"f":[],"c":"e401a"},{"id":"e401a02","lv":1,"b":1002,"f":[],"c":"e401a"},{"id":"e401a03","lv":1,"b":1003,"f":[],"c":"e401a"}],"calls":["e401a"]},{"id":"41-01-02","grade":4,"sem":1,"big":"큰 수","title":"십만·백만·천만","figs":[],"types":[{"id":"e401a04","lv":1,"b":1004,"f":[],"c":"e401a"},{"id":"e401a05","lv":1,"b":1002,"f":[],"c":"e401a"},{"id":"e401a06","lv":1,"b":1003,"f":[],"c":"e401a"}],"calls":["e401a"]},{"id":"41-01-03","grade":4,"sem":1,"big":"큰 수","title":"억, 조","figs":[],"types":[{"id":"e401a07","lv":1,"b":1005,"f":[],"c":"e401a"},{"id":"e401a08","lv":1,"b":1005,"f":[],"c":"e401a"},{"id":"e401a09","lv":1,"b":1006,"f":[],"c":"e401a"},{"id":"e401a10","lv":1,"b":1007,"f":[],"c":"e401a"},{"id":"e401a11","lv":1,"b":1008,"f":[],"c":"e401a"}],"calls":["e401a"]},{"id":"41-01-04","grade":4,"sem":1,"big":"큰 수","title":"뛰어 세기·크기 비교","figs":["e1_addsub0_plus"],"types":[{"id":"e401a12","lv":3,"b":1009,"f":[],"c":"e401a"},{"id":"e401a13","lv":3,"b":1010,"f":["e1_addsub0_plus"],"c":"e401a"},{"id":"e401a14","lv":2,"b":1011,"f":[],"c":"e401a"},{"id":"e401a15","lv":2,"b":1012,"f":["e1_addsub0_plus"],"c":"e401a"}],"calls":["e401a"]},{"id":"41-02-01","grade":4,"sem":1,"big":"각도","title":"각의 크기(°)·각도기","figs":["e1_addsub0_plus"],"types":[{"id":"e402a01","lv":2,"b":2001,"f":["e1_addsub0_plus"],"c":"e402a"},{"id":"e402a02","lv":2,"b":2002,"f":["e1_addsub0_plus"],"c":"e402a"}],"calls":["e402a"]},{"id":"41-02-02","grade":4,"sem":1,"big":"각도","title":"예각·둔각","figs":["e1_addsub0_plus"],"types":[{"id":"e402a03","lv":1,"b":2003,"f":["e1_addsub0_plus"],"c":"e402a"},{"id":"e402a04","lv":2,"b":2004,"f":["e1_addsub0_plus"],"c":"e402a"},{"id":"e402a05","lv":2,"b":2004,"f":["e1_addsub0_plus"],"c":"e402a"}],"calls":["e402a"]},{"id":"41-02-03","grade":4,"sem":1,"big":"각도","title":"각도 어림·합과 차","figs":["e1_addsub0_plus"],"types":[{"id":"e402a06","lv":1,"b":2005,"f":["e1_addsub0_plus"],"c":"e402a"},{"id":"e402a07","lv":1,"b":2006,"f":["e1_addsub0_plus"],"c":"e402a"},{"id":"e402a08","lv":1,"b":2005,"f":[],"c":"e402a"},{"id":"e402a09","lv":1,"b":2007,"f":["e1_addsub0_plus"],"c":"e402a"},{"id":"e402a10","lv":2,"b":2008,"f":[],"c":"e402a"},{"id":"e402a11","lv":2,"b":2009,"f":["e1_addsub0_plus"],"c":"e402a"}],"calls":["e402a"]},{"id":"41-02-04","grade":4,"sem":1,"big":"각도","title":"삼각형·사각형 내각의 합","figs":["e1_addsub0_plus"],"types":[{"id":"e402a12","lv":1,"b":2010,"f":["e1_addsub0_plus"],"c":"e402a"},{"id":"e402a13","lv":2,"b":2011,"f":["e1_addsub0_plus"],"c":"e402a"},{"id":"e402a14","lv":1,"b":2010,"f":["e1_addsub0_plus"],"c":"e402a"},{"id":"e402a15","lv":2,"b":2011,"f":["e1_addsub0_plus"],"c":"e402a"},{"id":"e402b01","lv":3,"b":2012,"f":["e1_addsub0_plus"],"c":"e402b"},{"id":"e402b02","lv":3,"b":2012,"f":["e1_addsub0_plus"],"c":"e402b"},{"id":"e402b03","lv":3,"b":2012,"f":["e1_addsub0_plus"],"c":"e402b"},{"id":"e402b04","lv":3,"b":2012,"f":[],"c":"e402b"},{"id":"e402b05","lv":4,"b":2013,"f":[],"c":"e402b"},{"id":"e402b06","lv":4,"b":2014,"f":[],"c":"e402b"}],"calls":["e402a","e402b"]},{"id":"41-03-01","grade":4,"sem":1,"big":"곱셈과 나눗셈","title":"(세 자리 수)×(두 자리 수)","figs":["e1_addsub0_plus"],"types":[{"id":"e403a01","lv":3,"b":3001,"f":[],"c":"e403a"},{"id":"e403a02","lv":3,"b":3001,"f":[],"c":"e403a"},{"id":"e403a03","lv":1,"b":3002,"f":["e1_addsub0_plus"],"c":"e403a"},{"id":"e403a04","lv":1,"b":3002,"f":["e1_addsub0_plus"],"c":"e403a"},{"id":"e403a05","lv":3,"b":3001,"f":[],"c":"e403a"},{"id":"e403a06","lv":3,"b":3001,"f":[],"c":"e403a"},{"id":"e403a07","lv":1,"b":3002,"f":["e1_addsub0_plus"],"c":"e403a"},{"id":"e403a08","lv":1,"b":3003,"f":["e1_addsub0_plus"],"c":"e403a"},{"id":"e403a09","lv":1,"b":3002,"f":["e1_addsub0_plus"],"c":"e403a"},{"id":"e403a10","lv":1,"b":3004,"f":[],"c":"e403a"},{"id":"e403a11","lv":3,"b":3005,"f":[],"c":"e403a"},{"id":"e403a12","lv":3,"b":3006,"f":["e1_addsub0_plus"],"c":"e403a"},{"id":"e403a13","lv":1,"b":3002,"f":["e1_addsub0_plus"],"c":"e403a"},{"id":"e403b01","lv":1,"b":3002,"f":["e1_addsub0_plus"],"c":"e403b"},{"id":"e403b02","lv":1,"b":3007,"f":["e1_addsub0_plus"],"c":"e403b"},{"id":"e403b03","lv":1,"b":3002,"f":["e1_addsub0_plus"],"c":"e403b"},{"id":"e403b04","lv":3,"b":3008,"f":[],"c":"e403b"},{"id":"e403b05","lv":2,"b":3009,"f":["e1_addsub0_plus"],"c":"e403b"},{"id":"e403b06","lv":3,"b":3008,"f":[],"c":"e403b"},{"id":"e403b07","lv":1,"b":3010,"f":[],"c":"e403b"}],"calls":["e403a","e403b"]},{"id":"41-03-02","grade":4,"sem":1,"big":"곱셈과 나눗셈","title":"나누는 수가 두 자리 수인 나눗셈","figs":["e1_addsub0_plus"],"types":[{"id":"e403b08","lv":3,"b":3011,"f":["e1_addsub0_plus"],"c":"e403b"},{"id":"e403b09","lv":3,"b":3012,"f":["e1_addsub0_plus"],"c":"e403b"},{"id":"e403b10","lv":1,"b":3013,"f":["e1_addsub0_plus"],"c":"e403b"},{"id":"e403b11","lv":1,"b":3013,"f":["e1_addsub0_plus"],"c":"e403b"},{"id":"e403b12","lv":2,"b":3014,"f":["e1_addsub0_plus"],"c":"e403b"},{"id":"e403b13","lv":3,"b":3015,"f":["e1_addsub0_plus"],"c":"e403b"},{"id":"e403b14","lv":2,"b":3016,"f":["e1_addsub0_plus"],"c":"e403b"},{"id":"e403c01","lv":1,"b":3017,"f":["e1_addsub0_plus"],"c":"e403c"},{"id":"e403c02","lv":3,"b":3018,"f":[],"c":"e403c"},{"id":"e403c03","lv":3,"b":3019,"f":[],"c":"e403c"},{"id":"e403c04","lv":1,"b":3013,"f":["e1_addsub0_plus"],"c":"e403c"},{"id":"e403c05","lv":1,"b":3020,"f":["e1_addsub0_plus"],"c":"e403c"},{"id":"e403c06","lv":1,"b":3021,"f":["e1_addsub0_plus"],"c":"e403c"},{"id":"e403c07","lv":3,"b":3022,"f":[],"c":"e403c"},{"id":"e403c08","lv":3,"b":3023,"f":["e1_addsub0_plus"],"c":"e403c"},{"id":"e403c09","lv":3,"b":3024,"f":[],"c":"e403c"},{"id":"e403c10","lv":1,"b":3025,"f":["e1_addsub0_plus"],"c":"e403c"},{"id":"e403c11","lv":2,"b":3026,"f":["e1_addsub0_plus"],"c":"e403c"},{"id":"e403c12","lv":1,"b":3027,"f":[],"c":"e403c"},{"id":"e403d01","lv":3,"b":3015,"f":["e1_addsub0_plus"],"c":"e403d"},{"id":"e403d02","lv":3,"b":3028,"f":["e1_addsub0_plus"],"c":"e403d"},{"id":"e403d03","lv":1,"b":3017,"f":["e1_addsub0_plus"],"c":"e403d"},{"id":"e403d04","lv":2,"b":3029,"f":[],"c":"e403d"},{"id":"e403d05","lv":1,"b":3030,"f":[],"c":"e403d"},{"id":"e403d06","lv":2,"b":3029,"f":[],"c":"e403d"},{"id":"e403d07","lv":3,"b":3031,"f":[],"c":"e403d"},{"id":"e403d08","lv":3,"b":3032,"f":[],"c":"e403d"},{"id":"e403d09","lv":3,"b":3033,"f":[],"c":"e403d"}],"calls":["e403b","e403c","e403d"]},{"id":"41-03-03","grade":4,"sem":1,"big":"곱셈과 나눗셈","title":"어림셈","figs":[],"types":[],"calls":[]},{"id":"41-04-01","grade":4,"sem":1,"big":"삼각형","title":"이등변삼각형·정삼각형","figs":[],"types":[],"calls":[]},{"id":"41-04-02","grade":4,"sem":1,"big":"삼각형","title":"예각·둔각삼각형","figs":[],"types":[],"calls":[]},{"id":"41-05-01","grade":4,"sem":1,"big":"막대그래프","title":"막대그래프 읽기·그리기","figs":[],"types":[],"calls":[]},{"id":"41-05-02","grade":4,"sem":1,"big":"막대그래프","title":"탐구 문제 해결","figs":[],"types":[],"calls":[]},{"id":"41-06-01","grade":4,"sem":1,"big":"관계와 규칙","title":"변화 규칙을 수·식으로","figs":[],"types":[],"calls":[]},{"id":"41-06-02","grade":4,"sem":1,"big":"관계와 규칙","title":"계산식 배열 규칙","figs":[],"types":[],"calls":[]},{"id":"41-06-03","grade":4,"sem":1,"big":"관계와 규칙","title":"등호와 동치 관계(신설)","figs":[],"types":[],"calls":[]},{"id":"42-01-01","grade":4,"sem":2,"big":"분수의 덧셈과 뺄셈","title":"분모가 같은 진분수·대분수 덧셈·뺄셈","figs":["e1_addsub0_plus"],"types":[{"id":"e404a01","lv":3,"b":4001,"f":[],"c":"e404a"},{"id":"e404a02","lv":1,"b":4002,"f":["e1_addsub0_plus"],"c":"e404a"},{"id":"e404a03","lv":3,"b":4001,"f":[],"c":"e404a"},{"id":"e404a04","lv":1,"b":4002,"f":["e1_addsub0_plus"],"c":"e404a"},{"id":"e404a05","lv":3,"b":4003,"f":[],"c":"e404a"},{"id":"e404a06","lv":3,"b":4004,"f":[],"c":"e404a"},{"id":"e404a07","lv":1,"b":4005,"f":["e1_addsub0_plus"],"c":"e404a"},{"id":"e404a08","lv":1,"b":4006,"f":["e1_addsub0_plus"],"c":"e404a"},{"id":"e404a09","lv":3,"b":4001,"f":[],"c":"e404a"},{"id":"e404a10","lv":1,"b":4002,"f":["e1_addsub0_plus"],"c":"e404a"},{"id":"e404a11","lv":3,"b":4007,"f":[],"c":"e404a"},{"id":"e404a12","lv":3,"b":4008,"f":[],"c":"e404a"},{"id":"e404a13","lv":1,"b":4002,"f":["e1_addsub0_plus"],"c":"e404a"},{"id":"e404a14","lv":3,"b":4009,"f":[],"c":"e404a"},{"id":"e404a15","lv":3,"b":4001,"f":[],"c":"e404a"},{"id":"e404b01","lv":3,"b":4001,"f":["e1_addsub0_plus"],"c":"e404b"},{"id":"e404b02","lv":1,"b":4010,"f":["e1_addsub0_plus"],"c":"e404b"},{"id":"e404b03","lv":3,"b":4011,"f":["e1_addsub0_plus"],"c":"e404b"},{"id":"e404b04","lv":3,"b":4012,"f":["e1_addsub0_plus"],"c":"e404b"},{"id":"e404b05","lv":1,"b":4010,"f":["e1_addsub0_plus"],"c":"e404b"},{"id":"e404b06","lv":3,"b":4011,"f":[],"c":"e404b"},{"id":"e404b07","lv":3,"b":4012,"f":["e1_addsub0_plus"],"c":"e404b"},{"id":"e404b08","lv":1,"b":4013,"f":["e1_addsub0_plus"],"c":"e404b"},{"id":"e404b09","lv":3,"b":4014,"f":["e1_addsub0_plus"],"c":"e404b"},{"id":"e404c01","lv":1,"b":4015,"f":["e1_addsub0_plus"],"c":"e404c"}],"calls":["e404a","e404b","e404c"]},{"id":"42-02-01","grade":4,"sem":2,"big":"사각형","title":"수직과 수선","figs":[],"types":[],"calls":[]},{"id":"42-02-02","grade":4,"sem":2,"big":"사각형","title":"평행·평행선 사이 거리","figs":[],"types":[],"calls":[]},{"id":"42-02-03","grade":4,"sem":2,"big":"사각형","title":"사다리꼴·평행사변형·마름모·직사각형·정사각형","figs":[],"types":[],"calls":[]},{"id":"42-03-01","grade":4,"sem":2,"big":"소수의 덧셈과 뺄셈","title":"소수 두·세 자리 수","figs":[],"types":[],"calls":[]},{"id":"42-03-02","grade":4,"sem":2,"big":"소수의 덧셈과 뺄셈","title":"소수 크기 비교","figs":[],"types":[{"id":"e405a01","lv":2,"b":5001,"f":[],"c":"e405a"},{"id":"e405a02","lv":2,"b":5002,"f":[],"c":"e405a"},{"id":"e405a03","lv":2,"b":5002,"f":[],"c":"e405a"},{"id":"e405a04","lv":2,"b":5001,"f":[],"c":"e405a"},{"id":"e405a05","lv":2,"b":5002,"f":[],"c":"e405a"},{"id":"e405a06","lv":2,"b":5002,"f":[],"c":"e405a"}],"calls":["e405a"]},{"id":"42-03-03","grade":4,"sem":2,"big":"소수의 덧셈과 뺄셈","title":"소수 덧셈·뺄셈","figs":["e1_addsub0_plus"],"types":[{"id":"e405a07","lv":1,"b":5003,"f":[],"c":"e405a"},{"id":"e405a08","lv":2,"b":5004,"f":["e1_addsub0_plus"],"c":"e405a"},{"id":"e405a09","lv":1,"b":5005,"f":["e1_addsub0_plus"],"c":"e405a"},{"id":"e405a10","lv":2,"b":5006,"f":["e1_addsub0_plus"],"c":"e405a"},{"id":"e405a11","lv":3,"b":5007,"f":["e1_addsub0_plus"],"c":"e405a"},{"id":"e405a12","lv":1,"b":5008,"f":["e1_addsub0_plus"],"c":"e405a"},{"id":"e405a13","lv":2,"b":5009,"f":["e1_addsub0_plus"],"c":"e405a"},{"id":"e405a14","lv":2,"b":5004,"f":["e1_addsub0_plus"],"c":"e405a"},{"id":"e405a15","lv":1,"b":5005,"f":["e1_addsub0_plus"],"c":"e405a"},{"id":"e405b01","lv":3,"b":5007,"f":["e1_addsub0_plus"],"c":"e405b"},{"id":"e405b02","lv":1,"b":5010,"f":["e1_addsub0_plus"],"c":"e405b"},{"id":"e405b03","lv":2,"b":5011,"f":["e1_addsub0_plus"],"c":"e405b"},{"id":"e405b04","lv":1,"b":5010,"f":["e1_addsub0_plus"],"c":"e405b"},{"id":"e405b05","lv":1,"b":5012,"f":[],"c":"e405b"},{"id":"e405b06","lv":2,"b":5013,"f":[],"c":"e405b"},{"id":"e405b07","lv":1,"b":5014,"f":["e1_addsub0_plus"],"c":"e405b"},{"id":"e405b08","lv":2,"b":5011,"f":["e1_addsub0_plus"],"c":"e405b"},{"id":"e405b09","lv":3,"b":5015,"f":["e1_addsub0_plus"],"c":"e405b"},{"id":"e405b10","lv":1,"b":5014,"f":["e1_addsub0_plus"],"c":"e405b"},{"id":"e405b11","lv":2,"b":5016,"f":[],"c":"e405b"},{"id":"e405b12","lv":1,"b":5017,"f":["e1_addsub0_plus"],"c":"e405b"},{"id":"e405b13","lv":2,"b":5018,"f":["e1_addsub0_plus"],"c":"e405b"},{"id":"e405c01","lv":1,"b":5017,"f":["e1_addsub0_plus"],"c":"e405c"},{"id":"e405c02","lv":2,"b":5018,"f":["e1_addsub0_plus"],"c":"e405c"},{"id":"e405c03","lv":4,"b":5019,"f":["e1_addsub0_plus"],"c":"e405c"},{"id":"e405c04","lv":3,"b":5020,"f":["e1_addsub0_plus"],"c":"e405c"},{"id":"e405c05","lv":1,"b":5021,"f":["e1_addsub0_plus"],"c":"e405c"},{"id":"e405c06","lv":2,"b":5022,"f":["e1_addsub0_plus"],"c":"e405c"},{"id":"e405c07","lv":3,"b":5020,"f":["e1_addsub0_plus"],"c":"e405c"},{"id":"e405c08","lv":1,"b":5021,"f":["e1_addsub0_plus"],"c":"e405c"},{"id":"e405c09","lv":1,"b":5021,"f":[],"c":"e405c"},{"id":"e405c10","lv":2,"b":5022,"f":["e1_addsub0_plus"],"c":"e405c"},{"id":"e405c11","lv":3,"b":5020,"f":[],"c":"e405c"},{"id":"e405c12","lv":1,"b":5021,"f":["e1_addsub0_plus"],"c":"e405c"},{"id":"e405c13","lv":2,"b":5022,"f":["e1_addsub0_plus"],"c":"e405c"},{"id":"e405c14","lv":3,"b":5020,"f":["e1_addsub0_plus"],"c":"e405c"},{"id":"e405d01","lv":1,"b":5010,"f":["e1_addsub0_plus"],"c":"e405d"},{"id":"e405d02","lv":2,"b":5023,"f":["e1_addsub0_plus"],"c":"e405d"},{"id":"e405d03","lv":1,"b":5010,"f":["e1_addsub0_plus"],"c":"e405d"},{"id":"e405d04","lv":1,"b":5010,"f":[],"c":"e405d"},{"id":"e405d05","lv":3,"b":5024,"f":["e1_addsub0_plus"],"c":"e405d"},{"id":"e405d06","lv":1,"b":5014,"f":["e1_addsub0_plus"],"c":"e405d"},{"id":"e405d07","lv":2,"b":5023,"f":["e1_addsub0_plus"],"c":"e405d"},{"id":"e405d08","lv":3,"b":5015,"f":["e1_addsub0_plus"],"c":"e405d"},{"id":"e405d09","lv":1,"b":5014,"f":["e1_addsub0_plus"],"c":"e405d"},{"id":"e405d10","lv":3,"b":5025,"f":["e1_addsub0_plus"],"c":"e405d"},{"id":"e405d11","lv":1,"b":5017,"f":["e1_addsub0_plus"],"c":"e405d"},{"id":"e405d12","lv":2,"b":5026,"f":["e1_addsub0_plus"],"c":"e405d"},{"id":"e405d13","lv":4,"b":5027,"f":["e1_addsub0_plus"],"c":"e405d"},{"id":"e405d14","lv":3,"b":5028,"f":["e1_addsub0_plus"],"c":"e405d"},{"id":"e405e01","lv":1,"b":5029,"f":["e1_addsub0_plus"],"c":"e405e"},{"id":"e405e02","lv":2,"b":5006,"f":["e1_addsub0_plus"],"c":"e405e"}],"calls":["e405a","e405b","e405c","e405d","e405e"]},{"id":"42-04-01","grade":4,"sem":2,"big":"다각형","title":"다각형·정다각형","figs":[],"types":[],"calls":[]},{"id":"42-04-02","grade":4,"sem":2,"big":"다각형","title":"대각선","figs":[],"types":[],"calls":[]},{"id":"42-04-03","grade":4,"sem":2,"big":"다각형","title":"모양 만들기·채우기","figs":[],"types":[],"calls":[]},{"id":"42-05-01","grade":4,"sem":2,"big":"꺾은선그래프","title":"꺾은선그래프 읽기·그리기","figs":[],"types":[],"calls":[]},{"id":"42-05-02","grade":4,"sem":2,"big":"꺾은선그래프","title":"탐구 문제 해결","figs":[],"types":[],"calls":[]},{"id":"42-06-01","grade":4,"sem":2,"big":"평면도형의 이동","title":"점의 이동(신설)","figs":[],"types":[],"calls":[]},{"id":"42-06-02","grade":4,"sem":2,"big":"평면도형의 이동","title":"밀기·뒤집기·돌리기","figs":[],"types":[],"calls":[]},{"id":"51-01-01","grade":5,"sem":1,"big":"자연수의 혼합 계산","title":"덧셈·뺄셈 혼합","figs":["e5_decmul_plus"],"types":[{"id":"e501a01","lv":3,"b":1001,"f":[],"c":"e501a"},{"id":"e501a02","lv":1,"b":1002,"f":["e5_decmul_plus"],"c":"e501a"}],"calls":["e501a"]},{"id":"51-01-02","grade":5,"sem":1,"big":"자연수의 혼합 계산","title":"곱셈·나눗셈 혼합","figs":["e5_decmul_plus"],"types":[{"id":"e501a05","lv":3,"b":1001,"f":[],"c":"e501a"},{"id":"e501a06","lv":1,"b":1003,"f":["e5_decmul_plus"],"c":"e501a"},{"id":"e501a09","lv":3,"b":1001,"f":[],"c":"e501a"},{"id":"e501a10","lv":1,"b":1002,"f":["e5_decmul_plus"],"c":"e501a"},{"id":"e501a13","lv":3,"b":1001,"f":[],"c":"e501a"},{"id":"e501a14","lv":3,"b":1001,"f":[],"c":"e501a"},{"id":"e501a15","lv":1,"b":1002,"f":["e5_decmul_plus"],"c":"e501a"},{"id":"e501b03","lv":3,"b":1004,"f":[],"c":"e501b"},{"id":"e501b04","lv":3,"b":1006,"f":["e5_decmul_plus"],"c":"e501b"},{"id":"e501b05","lv":1,"b":1005,"f":["e5_decmul_plus"],"c":"e501b"}],"calls":["e501a","e501b"]},{"id":"51-01-03","grade":5,"sem":1,"big":"자연수의 혼합 계산","title":"괄호 있는 혼합 계산","figs":["e5_decmul_plus"],"types":[{"id":"e501a03","lv":3,"b":1001,"f":[],"c":"e501a"},{"id":"e501a04","lv":1,"b":1002,"f":["e5_decmul_plus"],"c":"e501a"},{"id":"e501a07","lv":3,"b":1001,"f":[],"c":"e501a"},{"id":"e501a08","lv":1,"b":1003,"f":["e5_decmul_plus"],"c":"e501a"},{"id":"e501a11","lv":3,"b":1001,"f":[],"c":"e501a"},{"id":"e501a12","lv":1,"b":1002,"f":["e5_decmul_plus"],"c":"e501a"},{"id":"e501b01","lv":3,"b":1004,"f":[],"c":"e501b"},{"id":"e501b02","lv":1,"b":1005,"f":["e5_decmul_plus"],"c":"e501b"},{"id":"e501b06","lv":3,"b":1004,"f":[],"c":"e501b"},{"id":"e501b07","lv":3,"b":1006,"f":["e5_decmul_plus"],"c":"e501b"},{"id":"e501b08","lv":1,"b":1005,"f":["e5_decmul_plus"],"c":"e501b"}],"calls":["e501a","e501b"]},{"id":"51-02-01","grade":5,"sem":1,"big":"약수와 배수","title":"약수·공약수·최대공약수","figs":["e5_decmul_plus"],"types":[{"id":"e502a01","lv":1,"b":2001,"f":["e5_decmul_plus"],"c":"e502a"},{"id":"e502a02","lv":1,"b":2002,"f":["e5_decmul_plus"],"c":"e502a"},{"id":"e502a03","lv":2,"b":2003,"f":["e5_decmul_plus"],"c":"e502a"},{"id":"e502a06","lv":3,"b":2006,"f":["e5_decmul_plus"],"c":"e502a"},{"id":"e502a07","lv":3,"b":2007,"f":["e5_decmul_plus"],"c":"e502a"},{"id":"e502a08","lv":3,"b":2008,"f":[],"c":"e502a"},{"id":"e502a09","lv":3,"b":2008,"f":["e5_decmul_plus"],"c":"e502a"},{"id":"e502a10","lv":3,"b":2009,"f":["e5_decmul_plus"],"c":"e502a"}],"calls":["e502a"]},{"id":"51-02-02","grade":5,"sem":1,"big":"약수와 배수","title":"배수·공배수·최소공배수","figs":["e5_decmul_plus"],"types":[{"id":"e502a04","lv":1,"b":2004,"f":["e5_decmul_plus"],"c":"e502a"},{"id":"e502a05","lv":1,"b":2005,"f":["e5_decmul_plus"],"c":"e502a"},{"id":"e502a11","lv":3,"b":2010,"f":["e5_decmul_plus"],"c":"e502a"},{"id":"e502a12","lv":3,"b":2011,"f":["e5_decmul_plus"],"c":"e502a"},{"id":"e502a13","lv":3,"b":2012,"f":[],"c":"e502a"},{"id":"e502a14","lv":3,"b":2012,"f":[],"c":"e502a"},{"id":"e502a15","lv":3,"b":2009,"f":["e5_decmul_plus"],"c":"e502a"},{"id":"e502b01","lv":3,"b":2013,"f":["e5_decmul_plus"],"c":"e502b"},{"id":"e502b02","lv":3,"b":2014,"f":[],"c":"e502b"}],"calls":["e502a","e502b"]},{"id":"51-03-01","grade":5,"sem":1,"big":"규칙과 대응","title":"대응 관계 찾기","figs":[],"types":[],"calls":[]},{"id":"51-03-02","grade":5,"sem":1,"big":"규칙과 대응","title":"□, △ 로 식 나타내기","figs":[],"types":[],"calls":[]},{"id":"51-04-01","grade":5,"sem":1,"big":"약분과 통분","title":"크기가 같은 분수","figs":["e5_decmul_plus"],"types":[{"id":"e503a01","lv":2,"b":3001,"f":["e5_decmul_plus"],"c":"e503a"},{"id":"e503a02","lv":2,"b":3001,"f":["e5_decmul_plus"],"c":"e503a"},{"id":"e503a03","lv":3,"b":3002,"f":["e5_decmul_plus"],"c":"e503a"},{"id":"e503a04","lv":2,"b":3003,"f":["e5_decmul_plus"],"c":"e503a"},{"id":"e503a05","lv":2,"b":3003,"f":["e5_decmul_plus"],"c":"e503a"},{"id":"e503a06","lv":3,"b":3004,"f":["e5_decmul_plus"],"c":"e503a"}],"calls":["e503a"]},{"id":"51-04-02","grade":5,"sem":1,"big":"약분과 통분","title":"약분","figs":["e5_decmul_plus"],"types":[{"id":"e503a07","lv":3,"b":3005,"f":["e5_decmul_plus"],"c":"e503a"},{"id":"e503a08","lv":3,"b":3006,"f":["e5_decmul_plus"],"c":"e503a"},{"id":"e503a09","lv":4,"b":3007,"f":["e5_decmul_plus"],"c":"e503a"},{"id":"e503a10","lv":1,"b":3008,"f":["e5_decmul_plus"],"c":"e503a"}],"calls":["e503a"]},{"id":"51-04-03","grade":5,"sem":1,"big":"약분과 통분","title":"통분","figs":["e5_decmul_plus"],"types":[{"id":"e503a11","lv":3,"b":3009,"f":["e5_decmul_plus"],"c":"e503a"},{"id":"e503a12","lv":2,"b":3010,"f":["e5_decmul_plus"],"c":"e503a"},{"id":"e503a13","lv":2,"b":3011,"f":["e5_decmul_plus"],"c":"e503a"},{"id":"e503a14","lv":1,"b":3012,"f":["e5_decmul_plus"],"c":"e503a"},{"id":"e503a15","lv":1,"b":3013,"f":["e5_decmul_plus"],"c":"e503a"}],"calls":["e503a"]},{"id":"51-04-04","grade":5,"sem":1,"big":"약분과 통분","title":"분모가 다른 분수 크기 비교","figs":["e5_decmul_plus"],"types":[{"id":"e503b01","lv":3,"b":3014,"f":["e5_decmul_plus"],"c":"e503b"},{"id":"e503b02","lv":2,"b":3015,"f":["e5_decmul_plus"],"c":"e503b"},{"id":"e503b03","lv":2,"b":3015,"f":["e5_decmul_plus"],"c":"e503b"},{"id":"e503b04","lv":3,"b":3014,"f":["e5_decmul_plus"],"c":"e503b"},{"id":"e503b05","lv":3,"b":3016,"f":["e5_decmul_plus"],"c":"e503b"},{"id":"e503b06","lv":3,"b":3016,"f":["e5_decmul_plus"],"c":"e503b"}],"calls":["e503b"]},{"id":"51-04-05","grade":5,"sem":1,"big":"약분과 통분","title":"분수와 소수 크기 비교","figs":[],"types":[],"calls":[]},{"id":"51-05-01","grade":5,"sem":1,"big":"분수의 덧셈과 뺄셈","title":"분모가 다른 분수의 덧셈·뺄셈","figs":["e5_decmul_plus"],"types":[{"id":"e504a01","lv":3,"b":4001,"f":["e5_decmul_plus"],"c":"e504a"},{"id":"e504a02","lv":1,"b":4002,"f":["e5_decmul_plus"],"c":"e504a"},{"id":"e504a03","lv":3,"b":4001,"f":["e5_decmul_plus"],"c":"e504a"},{"id":"e504a04","lv":1,"b":4002,"f":["e5_decmul_plus"],"c":"e504a"},{"id":"e504a05","lv":3,"b":4003,"f":["e5_decmul_plus"],"c":"e504a"},{"id":"e504a06","lv":1,"b":4002,"f":["e5_decmul_plus"],"c":"e504a"},{"id":"e504a07","lv":1,"b":4004,"f":["e5_decmul_plus"],"c":"e504a"},{"id":"e504a08","lv":3,"b":4001,"f":["e5_decmul_plus"],"c":"e504a"},{"id":"e504a09","lv":1,"b":4002,"f":["e5_decmul_plus"],"c":"e504a"},{"id":"e504a10","lv":1,"b":4004,"f":["e5_decmul_plus"],"c":"e504a"},{"id":"e504a11","lv":3,"b":4005,"f":["e5_decmul_plus"],"c":"e504a"},{"id":"e504a12","lv":3,"b":4006,"f":["e5_decmul_plus"],"c":"e504a"},{"id":"e504a13","lv":1,"b":4002,"f":["e5_decmul_plus"],"c":"e504a"},{"id":"e504b01","lv":1,"b":4002,"f":["e5_decmul_plus"],"c":"e504b"},{"id":"e504b02","lv":1,"b":4007,"f":["e5_decmul_plus"],"c":"e504b"},{"id":"e504b03","lv":3,"b":4008,"f":["e5_decmul_plus"],"c":"e504b"},{"id":"e504b04","lv":3,"b":4008,"f":["e5_decmul_plus"],"c":"e504b"},{"id":"e504b05","lv":1,"b":4002,"f":["e5_decmul_plus"],"c":"e504b"},{"id":"e504b06","lv":1,"b":4007,"f":["e5_decmul_plus"],"c":"e504b"},{"id":"e504b07","lv":1,"b":4009,"f":["e5_decmul_plus"],"c":"e504b"},{"id":"e504b08","lv":3,"b":4010,"f":["e5_decmul_plus"],"c":"e504b"},{"id":"e504b09","lv":3,"b":4011,"f":[],"c":"e504b"},{"id":"e504b10","lv":1,"b":4012,"f":[],"c":"e504b"},{"id":"e504b11","lv":1,"b":4013,"f":["e5_decmul_plus"],"c":"e504b"},{"id":"e504b12","lv":3,"b":4014,"f":["e5_decmul_plus"],"c":"e504b"},{"id":"e504b13","lv":3,"b":4011,"f":[],"c":"e504b"},{"id":"e504b14","lv":3,"b":4011,"f":[],"c":"e504b"}],"calls":["e504a","e504b"]},{"id":"51-06-01","grade":5,"sem":1,"big":"다각형의 둘레와 넓이","title":"둘레","figs":[],"types":[],"calls":[]},{"id":"51-06-02","grade":5,"sem":1,"big":"다각형의 둘레와 넓이","title":"넓이 단위","figs":[],"types":[],"calls":[]},{"id":"51-06-03","grade":5,"sem":1,"big":"다각형의 둘레와 넓이","title":"직사각형·정사각형 넓이","figs":[],"types":[],"calls":[]},{"id":"51-06-04","grade":5,"sem":1,"big":"다각형의 둘레와 넓이","title":"평행사변형·삼각형·사다리꼴·마름모 넓이","figs":[],"types":[],"calls":[]},{"id":"52-01-01","grade":5,"sem":2,"big":"수의 범위와 어림하기","title":"이상·이하·초과·미만","figs":[],"types":[],"calls":[]},{"id":"52-01-02","grade":5,"sem":2,"big":"수의 범위와 어림하기","title":"올림·버림·반올림","figs":[],"types":[{"id":"e505a01","lv":1,"b":5001,"f":[],"c":"e505a"},{"id":"e505a02","lv":1,"b":5001,"f":[],"c":"e505a"},{"id":"e505a03","lv":1,"b":5002,"f":[],"c":"e505a"},{"id":"e505a04","lv":1,"b":5001,"f":[],"c":"e505a"},{"id":"e505a05","lv":1,"b":5003,"f":[],"c":"e505a"},{"id":"e505a06","lv":1,"b":5002,"f":[],"c":"e505a"},{"id":"e505a07","lv":1,"b":5001,"f":[],"c":"e505a"},{"id":"e505a08","lv":1,"b":5003,"f":[],"c":"e505a"},{"id":"e505a09","lv":1,"b":5002,"f":[],"c":"e505a"}],"calls":["e505a"]},{"id":"52-02-01","grade":5,"sem":2,"big":"분수의 곱셈","title":"(분수)×(자연수)","figs":["e5_decmul_plus"],"types":[{"id":"e506a01","lv":3,"b":6001,"f":["e5_decmul_plus"],"c":"e506a"},{"id":"e506a02","lv":1,"b":6002,"f":["e5_decmul_plus"],"c":"e506a"},{"id":"e506a03","lv":3,"b":6003,"f":["e5_decmul_plus"],"c":"e506a"},{"id":"e506a04","lv":3,"b":6004,"f":["e5_decmul_plus"],"c":"e506a"},{"id":"e506a05","lv":1,"b":6002,"f":["e5_decmul_plus"],"c":"e506a"},{"id":"e506a06","lv":1,"b":6002,"f":["e5_decmul_plus"],"c":"e506a"},{"id":"e506a07","lv":3,"b":6005,"f":["e5_decmul_plus"],"c":"e506a"},{"id":"e506a08","lv":3,"b":6006,"f":["e5_decmul_plus"],"c":"e506a"},{"id":"e506a09","lv":1,"b":6002,"f":["e5_decmul_plus"],"c":"e506a"},{"id":"e506a10","lv":3,"b":6007,"f":[],"c":"e506a"}],"calls":["e506a"]},{"id":"52-02-02","grade":5,"sem":2,"big":"분수의 곱셈","title":"(자연수)×(분수)","figs":["e5_decmul_plus"],"types":[{"id":"e506a11","lv":3,"b":6008,"f":["e5_decmul_plus"],"c":"e506a"},{"id":"e506a12","lv":3,"b":6004,"f":["e5_decmul_plus"],"c":"e506a"},{"id":"e506a13","lv":1,"b":6002,"f":["e5_decmul_plus"],"c":"e506a"},{"id":"e506b01","lv":1,"b":6002,"f":["e5_decmul_plus"],"c":"e506b"},{"id":"e506b02","lv":1,"b":6009,"f":["e5_decmul_plus"],"c":"e506b"},{"id":"e506b03","lv":3,"b":6010,"f":[],"c":"e506b"},{"id":"e506b04","lv":3,"b":6005,"f":["e5_decmul_plus"],"c":"e506b"},{"id":"e506b05","lv":3,"b":6006,"f":["e5_decmul_plus"],"c":"e506b"},{"id":"e506b06","lv":1,"b":6002,"f":["e5_decmul_plus"],"c":"e506b"},{"id":"e506b07","lv":3,"b":6010,"f":[],"c":"e506b"},{"id":"e506b08","lv":1,"b":6009,"f":["e5_decmul_plus"],"c":"e506b"}],"calls":["e506a","e506b"]},{"id":"52-02-03","grade":5,"sem":2,"big":"분수의 곱셈","title":"(분수)×(분수)","figs":["e5_decmul_plus"],"types":[{"id":"e506b09","lv":3,"b":6011,"f":["e5_decmul_plus"],"c":"e506b"},{"id":"e506b10","lv":1,"b":6002,"f":["e5_decmul_plus"],"c":"e506b"},{"id":"e506b11","lv":2,"b":6012,"f":["e5_decmul_plus"],"c":"e506b"},{"id":"e506c01","lv":3,"b":6013,"f":["e5_decmul_plus"],"c":"e506c"},{"id":"e506c02","lv":3,"b":6014,"f":["e5_decmul_plus"],"c":"e506c"},{"id":"e506c03","lv":3,"b":6004,"f":["e5_decmul_plus"],"c":"e506c"},{"id":"e506c04","lv":3,"b":6015,"f":["e5_decmul_plus"],"c":"e506c"},{"id":"e506c05","lv":3,"b":6016,"f":[],"c":"e506c"},{"id":"e506c06","lv":1,"b":6002,"f":["e5_decmul_plus"],"c":"e506c"},{"id":"e506c07","lv":1,"b":6009,"f":["e5_decmul_plus"],"c":"e506c"},{"id":"e506c08","lv":3,"b":6013,"f":["e5_decmul_plus"],"c":"e506c"},{"id":"e506c09","lv":3,"b":6014,"f":["e5_decmul_plus"],"c":"e506c"},{"id":"e506c10","lv":3,"b":6004,"f":["e5_decmul_plus"],"c":"e506c"},{"id":"e506c11","lv":3,"b":6015,"f":["e5_decmul_plus"],"c":"e506c"},{"id":"e506c12","lv":1,"b":6002,"f":["e5_decmul_plus"],"c":"e506c"},{"id":"e506c13","lv":3,"b":6016,"f":[],"c":"e506c"},{"id":"e506c14","lv":3,"b":6017,"f":["e5_decmul_plus"],"c":"e506c"},{"id":"e506c15","lv":3,"b":6018,"f":["e5_decmul_plus"],"c":"e506c"},{"id":"e506d01","lv":1,"b":6019,"f":["e5_decmul_plus"],"c":"e506d"},{"id":"e506d02","lv":1,"b":6020,"f":["e5_decmul_plus"],"c":"e506d"},{"id":"e506d03","lv":3,"b":6021,"f":[],"c":"e506d"}],"calls":["e506b","e506c","e506d"]},{"id":"52-03-01","grade":5,"sem":2,"big":"합동과 대칭","title":"도형의 합동","figs":[],"types":[],"calls":[]},{"id":"52-03-02","grade":5,"sem":2,"big":"합동과 대칭","title":"합동인 도형의 성질","figs":[],"types":[],"calls":[]},{"id":"52-03-03","grade":5,"sem":2,"big":"합동과 대칭","title":"선대칭도형·점대칭도형","figs":[],"types":[],"calls":[]},{"id":"52-04-01","grade":5,"sem":2,"big":"소수의 곱셈","title":"(소수)×(자연수)","figs":["e5_decmul_plus"],"types":[{"id":"e507a01","lv":2,"b":7001,"f":["e5_decmul_plus"],"c":"e507a"},{"id":"e507a02","lv":1,"b":7002,"f":["e5_decmul_plus"],"c":"e507a"},{"id":"e507a03","lv":3,"b":7003,"f":["e5_decmul_plus"],"c":"e507a"},{"id":"e507a04","lv":1,"b":7004,"f":["e5_decmul_plus"],"c":"e507a"},{"id":"e507a05","lv":1,"b":7005,"f":[],"c":"e507a"},{"id":"e507a06","lv":2,"b":7001,"f":[],"c":"e507a"},{"id":"e507a07","lv":2,"b":7001,"f":[],"c":"e507a"},{"id":"e507a08","lv":1,"b":7002,"f":["e5_decmul_plus"],"c":"e507a"},{"id":"e507a09","lv":1,"b":7002,"f":["e5_decmul_plus"],"c":"e507a"},{"id":"e507a10","lv":3,"b":7003,"f":["e5_decmul_plus"],"c":"e507a"},{"id":"e507a11","lv":3,"b":7003,"f":["e5_decmul_plus"],"c":"e507a"},{"id":"e507a12","lv":1,"b":7004,"f":["e5_decmul_plus"],"c":"e507a"},{"id":"e507c07","lv":3,"b":7014,"f":["e5_decmul_plus"],"c":"e507c"},{"id":"e507c09","lv":1,"b":7015,"f":["e5_decmul_plus"],"c":"e507c"},{"id":"e507c12","lv":1,"b":7015,"f":["e5_decmul_plus"],"c":"e507c"},{"id":"e507c13","lv":2,"b":7016,"f":["e5_decmul_plus"],"c":"e507c"},{"id":"e507c15","lv":2,"b":7017,"f":["e5_decmul_plus"],"c":"e507c"}],"calls":["e507a","e507c"]},{"id":"52-04-02","grade":5,"sem":2,"big":"소수의 곱셈","title":"(자연수)×(소수)","figs":["e5_decmul_plus"],"types":[{"id":"e507a13","lv":2,"b":7001,"f":[],"c":"e507a"},{"id":"e507a14","lv":2,"b":7001,"f":[],"c":"e507a"},{"id":"e507a15","lv":1,"b":7002,"f":["e5_decmul_plus"],"c":"e507a"},{"id":"e507b01","lv":3,"b":7006,"f":["e5_decmul_plus"],"c":"e507b"},{"id":"e507b02","lv":1,"b":7002,"f":[],"c":"e507b"},{"id":"e507b03","lv":2,"b":7007,"f":["e5_decmul_plus"],"c":"e507b"},{"id":"e507b04","lv":1,"b":7002,"f":[],"c":"e507b"},{"id":"e507b05","lv":3,"b":7006,"f":["e5_decmul_plus"],"c":"e507b"},{"id":"e507b06","lv":1,"b":7008,"f":["e5_decmul_plus"],"c":"e507b"},{"id":"e507b07","lv":1,"b":7009,"f":["e5_decmul_plus"],"c":"e507b"},{"id":"e507c08","lv":3,"b":7014,"f":["e5_decmul_plus"],"c":"e507c"},{"id":"e507c10","lv":1,"b":7015,"f":["e5_decmul_plus"],"c":"e507c"},{"id":"e507c11","lv":1,"b":7015,"f":["e5_decmul_plus"],"c":"e507c"},{"id":"e507c14","lv":2,"b":7016,"f":["e5_decmul_plus"],"c":"e507c"}],"calls":["e507a","e507b","e507c"]},{"id":"52-04-03","grade":5,"sem":2,"big":"소수의 곱셈","title":"(소수)×(소수)","figs":["e5_decmul_plus"],"types":[{"id":"e507b08","lv":2,"b":7007,"f":["e5_decmul_plus"],"c":"e507b"},{"id":"e507b09","lv":1,"b":7002,"f":[],"c":"e507b"},{"id":"e507b10","lv":3,"b":7006,"f":["e5_decmul_plus"],"c":"e507b"},{"id":"e507b11","lv":2,"b":7007,"f":["e5_decmul_plus"],"c":"e507b"},{"id":"e507b12","lv":1,"b":7002,"f":[],"c":"e507b"},{"id":"e507c01","lv":3,"b":7010,"f":["e5_decmul_plus"],"c":"e507c"},{"id":"e507c02","lv":3,"b":7011,"f":["e5_decmul_plus"],"c":"e507c"},{"id":"e507c03","lv":3,"b":7010,"f":["e5_decmul_plus"],"c":"e507c"},{"id":"e507c04","lv":1,"b":7012,"f":["e5_decmul_plus"],"c":"e507c"},{"id":"e507c05","lv":1,"b":7013,"f":["e5_decmul_plus"],"c":"e507c"},{"id":"e507c06","lv":1,"b":7012,"f":["e5_decmul_plus"],"c":"e507c"}],"calls":["e507b","e507c"]},{"id":"52-05-01","grade":5,"sem":2,"big":"직육면체","title":"직육면체·정육면체","figs":[],"types":[],"calls":[]},{"id":"52-05-02","grade":5,"sem":2,"big":"직육면체","title":"겨냥도·전개도","figs":[],"types":[],"calls":[]},{"id":"52-06-01","grade":5,"sem":2,"big":"평균과 가능성","title":"평균","figs":[],"types":[],"calls":[]},{"id":"52-06-02","grade":5,"sem":2,"big":"평균과 가능성","title":"가능성을 말·수로 표현","figs":[],"types":[],"calls":[]},{"id":"52-06-03","grade":5,"sem":2,"big":"평균과 가능성","title":"자료로 가능성 예상","figs":[],"types":[],"calls":[]},{"id":"61-01-01","grade":6,"sem":1,"big":"분수의 나눗셈","title":"(자연수)÷(자연수) 몫을 분수로","figs":["e6_proportion_plus"],"types":[{"id":"e601a01","lv":3,"b":1001,"f":["e6_proportion_plus"],"c":"e601a"},{"id":"e601a02","lv":1,"b":1002,"f":["e6_proportion_plus"],"c":"e601a"},{"id":"e601a03","lv":1,"b":1003,"f":["e6_proportion_plus"],"c":"e601a"},{"id":"e601a04","lv":3,"b":1004,"f":["e6_proportion_plus"],"c":"e601a"},{"id":"e601a05","lv":1,"b":1005,"f":["e6_proportion_plus"],"c":"e601a"},{"id":"e601a06","lv":1,"b":1006,"f":["e6_proportion_plus"],"c":"e601a"}],"calls":["e601a"]},{"id":"61-01-02","grade":6,"sem":1,"big":"분수의 나눗셈","title":"(분수)÷(자연수)","figs":["e6_proportion_plus"],"types":[{"id":"e601a07","lv":3,"b":1007,"f":["e6_proportion_plus"],"c":"e601a"},{"id":"e601a08","lv":1,"b":1008,"f":["e6_proportion_plus"],"c":"e601a"},{"id":"e601a09","lv":3,"b":1007,"f":["e6_proportion_plus"],"c":"e601a"},{"id":"e601a10","lv":1,"b":1008,"f":["e6_proportion_plus"],"c":"e601a"},{"id":"e601a11","lv":3,"b":1009,"f":["e6_proportion_plus"],"c":"e601a"},{"id":"e601a12","lv":3,"b":1009,"f":["e6_proportion_plus"],"c":"e601a"},{"id":"e601a13","lv":1,"b":1010,"f":["e6_proportion_plus"],"c":"e601a"},{"id":"e601a14","lv":1,"b":1010,"f":["e6_proportion_plus"],"c":"e601a"},{"id":"e601b01","lv":3,"b":1011,"f":["e6_proportion_plus"],"c":"e601b"},{"id":"e601b02","lv":1,"b":1012,"f":["e6_proportion_plus"],"c":"e601b"},{"id":"e601b03","lv":1,"b":1013,"f":["e6_proportion_plus"],"c":"e601b"},{"id":"e601b04","lv":3,"b":1011,"f":["e6_proportion_plus"],"c":"e601b"},{"id":"e601b05","lv":1,"b":1012,"f":["e6_proportion_plus"],"c":"e601b"},{"id":"e601b06","lv":1,"b":1013,"f":["e6_proportion_plus"],"c":"e601b"},{"id":"e601b07","lv":3,"b":1011,"f":["e6_proportion_plus"],"c":"e601b"},{"id":"e601b08","lv":1,"b":1012,"f":["e6_proportion_plus"],"c":"e601b"},{"id":"e601b09","lv":1,"b":1013,"f":["e6_proportion_plus"],"c":"e601b"}],"calls":["e601a","e601b"]},{"id":"61-02-01","grade":6,"sem":1,"big":"각기둥과 각뿔","title":"각기둥·전개도","figs":[],"types":[],"calls":[]},{"id":"61-02-02","grade":6,"sem":1,"big":"각기둥과 각뿔","title":"각뿔","figs":[],"types":[],"calls":[]},{"id":"61-03-01","grade":6,"sem":1,"big":"소수의 나눗셈","title":"(소수)÷(자연수)","figs":["e6_proportion_plus"],"types":[{"id":"e602a01","lv":2,"b":2001,"f":["e6_proportion_plus"],"c":"e602a"},{"id":"e602a02","lv":3,"b":2002,"f":[],"c":"e602a"},{"id":"e602a03","lv":1,"b":2003,"f":["e6_proportion_plus"],"c":"e602a"},{"id":"e602a04","lv":1,"b":2003,"f":["e6_proportion_plus"],"c":"e602a"},{"id":"e602a05","lv":1,"b":2003,"f":["e6_proportion_plus"],"c":"e602a"},{"id":"e602a06","lv":1,"b":2003,"f":["e6_proportion_plus"],"c":"e602a"},{"id":"e602a07","lv":3,"b":2004,"f":[],"c":"e602a"},{"id":"e602a08","lv":3,"b":2004,"f":[],"c":"e602a"},{"id":"e602a09","lv":1,"b":2005,"f":["e6_proportion_plus"],"c":"e602a"},{"id":"e602a10","lv":1,"b":2005,"f":["e6_proportion_plus"],"c":"e602a"},{"id":"e602a11","lv":1,"b":2006,"f":["e6_proportion_plus"],"c":"e602a"},{"id":"e602a12","lv":3,"b":2007,"f":[],"c":"e602a"},{"id":"e602a13","lv":1,"b":2008,"f":["e6_proportion_plus"],"c":"e602a"},{"id":"e602a14","lv":3,"b":2007,"f":[],"c":"e602a"},{"id":"e602b01","lv":3,"b":2009,"f":[],"c":"e602b"},{"id":"e602b02","lv":1,"b":2010,"f":["e6_proportion_plus"],"c":"e602b"},{"id":"e602b03","lv":3,"b":2011,"f":["e6_proportion_plus"],"c":"e602b"},{"id":"e602b07","lv":3,"b":2015,"f":[],"c":"e602b"}],"calls":["e602a","e602b"]},{"id":"61-03-02","grade":6,"sem":1,"big":"소수의 나눗셈","title":"몫을 소수로","figs":["e6_proportion_plus"],"types":[{"id":"e602b04","lv":3,"b":2012,"f":[],"c":"e602b"},{"id":"e602b05","lv":1,"b":2013,"f":["e6_proportion_plus"],"c":"e602b"},{"id":"e602b06","lv":1,"b":2014,"f":["e6_proportion_plus"],"c":"e602b"}],"calls":["e602b"]},{"id":"61-04-01","grade":6,"sem":1,"big":"비와 비율","title":"비","figs":["e6_proportion_plus"],"types":[{"id":"e603a01","lv":2,"b":3001,"f":["e6_proportion_plus"],"c":"e603a"},{"id":"e603a02","lv":2,"b":3002,"f":["e6_proportion_plus"],"c":"e603a"},{"id":"e603a03","lv":3,"b":3003,"f":["e6_proportion_plus"],"c":"e603a"},{"id":"e603a04","lv":3,"b":3003,"f":["e6_proportion_plus"],"c":"e603a"},{"id":"e603a05","lv":1,"b":3004,"f":["e6_proportion_plus"],"c":"e603a"},{"id":"e603a06","lv":1,"b":3005,"f":["e6_proportion_plus"],"c":"e603a"},{"id":"e603a07","lv":1,"b":3006,"f":[],"c":"e603a"},{"id":"e603a08","lv":1,"b":3007,"f":[],"c":"e603a"},{"id":"e603a09","lv":1,"b":3008,"f":["e6_proportion_plus"],"c":"e603a"},{"id":"e603a10","lv":1,"b":3009,"f":["e6_proportion_plus"],"c":"e603a"}],"calls":["e603a"]},{"id":"61-04-02","grade":6,"sem":1,"big":"비와 비율","title":"비율","figs":["e6_proportion_plus"],"types":[{"id":"e603a11","lv":3,"b":3010,"f":["e6_proportion_plus"],"c":"e603a"},{"id":"e603a12","lv":3,"b":3011,"f":["e6_proportion_plus"],"c":"e603a"},{"id":"e603a13","lv":2,"b":3012,"f":["e6_proportion_plus"],"c":"e603a"},{"id":"e603b01","lv":3,"b":3013,"f":["e6_proportion_plus"],"c":"e603b"},{"id":"e603b02","lv":4,"b":3014,"f":[],"c":"e603b"},{"id":"e603b03","lv":3,"b":3015,"f":["e6_proportion_plus"],"c":"e603b"},{"id":"e603b04","lv":4,"b":3016,"f":["e6_proportion_plus"],"c":"e603b"},{"id":"e603b05","lv":4,"b":3016,"f":["e6_proportion_plus"],"c":"e603b"},{"id":"e603b06","lv":4,"b":3017,"f":["e6_proportion_plus"],"c":"e603b"},{"id":"e603b07","lv":4,"b":3018,"f":["e6_proportion_plus"],"c":"e603b"},{"id":"e603c01","lv":4,"b":3026,"f":["e6_proportion_plus"],"c":"e603c"},{"id":"e603c02","lv":4,"b":3027,"f":["e6_proportion_plus"],"c":"e603c"},{"id":"e603c04","lv":4,"b":3029,"f":["e6_proportion_plus"],"c":"e603c"}],"calls":["e603a","e603b","e603c"]},{"id":"61-04-03","grade":6,"sem":1,"big":"비와 비율","title":"백분율","figs":["e6_proportion_plus"],"types":[{"id":"e603b08","lv":2,"b":3019,"f":[],"c":"e603b"},{"id":"e603b09","lv":2,"b":3020,"f":["e6_proportion_plus"],"c":"e603b"},{"id":"e603b10","lv":1,"b":3021,"f":[],"c":"e603b"},{"id":"e603b11","lv":1,"b":3022,"f":[],"c":"e603b"},{"id":"e603b12","lv":1,"b":3022,"f":[],"c":"e603b"},{"id":"e603b13","lv":4,"b":3023,"f":["e6_proportion_plus"],"c":"e603b"},{"id":"e603b14","lv":4,"b":3024,"f":["e6_proportion_plus"],"c":"e603b"},{"id":"e603b15","lv":4,"b":3025,"f":["e6_proportion_plus"],"c":"e603b"},{"id":"e603c03","lv":4,"b":3028,"f":["e6_proportion_plus"],"c":"e603c"}],"calls":["e603b","e603c"]},{"id":"61-05-01","grade":6,"sem":1,"big":"여러 가지 그래프","title":"띠그래프","figs":[],"types":[],"calls":[]},{"id":"61-05-02","grade":6,"sem":1,"big":"여러 가지 그래프","title":"원그래프","figs":[],"types":[],"calls":[]},{"id":"61-05-03","grade":6,"sem":1,"big":"여러 가지 그래프","title":"적절한 그래프 선택","figs":[],"types":[],"calls":[]},{"id":"61-06-01","grade":6,"sem":1,"big":"직육면체의 부피와 겉넓이","title":"겉넓이","figs":[],"types":[],"calls":[]},{"id":"61-06-02","grade":6,"sem":1,"big":"직육면체의 부피와 겉넓이","title":"부피 단위","figs":[],"types":[],"calls":[]},{"id":"61-06-03","grade":6,"sem":1,"big":"직육면체의 부피와 겉넓이","title":"부피","figs":[],"types":[],"calls":[]},{"id":"62-01-01","grade":6,"sem":2,"big":"분수의 나눗셈","title":"(분수)÷(분수)","figs":["e6_proportion_plus"],"types":[{"id":"e604a01","lv":3,"b":4001,"f":["e6_proportion_plus"],"c":"e604a"},{"id":"e604a02","lv":3,"b":4001,"f":["e6_proportion_plus"],"c":"e604a"},{"id":"e604a03","lv":1,"b":4002,"f":["e6_proportion_plus"],"c":"e604a"},{"id":"e604a04","lv":1,"b":4003,"f":["e6_proportion_plus"],"c":"e604a"},{"id":"e604a05","lv":1,"b":4003,"f":["e6_proportion_plus"],"c":"e604a"},{"id":"e604a06","lv":1,"b":4004,"f":["e6_proportion_plus"],"c":"e604a"},{"id":"e604a07","lv":3,"b":4005,"f":["e6_proportion_plus"],"c":"e604a"},{"id":"e604a08","lv":3,"b":4006,"f":["e6_proportion_plus"],"c":"e604a"},{"id":"e604a09","lv":1,"b":4002,"f":["e6_proportion_plus"],"c":"e604a"},{"id":"e604a10","lv":1,"b":4002,"f":["e6_proportion_plus"],"c":"e604a"},{"id":"e604a11","lv":2,"b":4007,"f":["e6_proportion_plus"],"c":"e604a"},{"id":"e604b01","lv":3,"b":4008,"f":["e6_proportion_plus"],"c":"e604b"},{"id":"e604b02","lv":1,"b":4002,"f":["e6_proportion_plus"],"c":"e604b"},{"id":"e604b03","lv":3,"b":4009,"f":["e6_proportion_plus"],"c":"e604b"},{"id":"e604b04","lv":3,"b":4010,"f":["e6_proportion_plus"],"c":"e604b"},{"id":"e604b05","lv":3,"b":4011,"f":["e6_proportion_plus"],"c":"e604b"},{"id":"e604b06","lv":1,"b":4002,"f":["e6_proportion_plus"],"c":"e604b"}],"calls":["e604a","e604b"]},{"id":"62-01-02","grade":6,"sem":2,"big":"분수의 나눗셈","title":"(자연수)÷(분수)","figs":["e6_proportion_plus"],"types":[{"id":"e604a12","lv":3,"b":4001,"f":[],"c":"e604a"},{"id":"e604a13","lv":1,"b":4002,"f":["e6_proportion_plus"],"c":"e604a"},{"id":"e604a14","lv":1,"b":4002,"f":["e6_proportion_plus"],"c":"e604a"}],"calls":["e604a"]},{"id":"62-02-01","grade":6,"sem":2,"big":"소수의 나눗셈","title":"(소수)÷(소수)","figs":["e6_proportion_plus"],"types":[{"id":"e605a01","lv":3,"b":5001,"f":["e6_proportion_plus"],"c":"e605a"},{"id":"e605a02","lv":3,"b":5002,"f":[],"c":"e605a"},{"id":"e605a03","lv":1,"b":5003,"f":["e6_proportion_plus"],"c":"e605a"},{"id":"e605a04","lv":2,"b":5004,"f":[],"c":"e605a"},{"id":"e605a05","lv":1,"b":5005,"f":["e6_proportion_plus"],"c":"e605a"},{"id":"e605a06","lv":3,"b":5001,"f":["e6_proportion_plus"],"c":"e605a"},{"id":"e605a07","lv":3,"b":5002,"f":[],"c":"e605a"},{"id":"e605a08","lv":1,"b":5003,"f":["e6_proportion_plus"],"c":"e605a"},{"id":"e605a09","lv":1,"b":5005,"f":["e6_proportion_plus"],"c":"e605a"},{"id":"e605a10","lv":2,"b":5006,"f":["e6_proportion_plus"],"c":"e605a"},{"id":"e605a11","lv":1,"b":5003,"f":["e6_proportion_plus"],"c":"e605a"},{"id":"e605a12","lv":1,"b":5005,"f":["e6_proportion_plus"],"c":"e605a"},{"id":"e605a13","lv":2,"b":5007,"f":["e6_proportion_plus"],"c":"e605a"},{"id":"e605b05","lv":3,"b":5010,"f":["e6_proportion_plus"],"c":"e605b"},{"id":"e605b06","lv":3,"b":5010,"f":["e6_proportion_plus"],"c":"e605b"}],"calls":["e605a","e605b"]},{"id":"62-02-02","grade":6,"sem":2,"big":"소수의 나눗셈","title":"(자연수)÷(소수)","figs":["e6_proportion_plus"],"types":[{"id":"e605b01","lv":3,"b":5008,"f":["e6_proportion_plus"],"c":"e605b"},{"id":"e605b02","lv":1,"b":5009,"f":["e6_proportion_plus"],"c":"e605b"},{"id":"e605b03","lv":3,"b":5008,"f":["e6_proportion_plus"],"c":"e605b"},{"id":"e605b04","lv":1,"b":5009,"f":["e6_proportion_plus"],"c":"e605b"}],"calls":["e605b"]},{"id":"62-02-03","grade":6,"sem":2,"big":"소수의 나눗셈","title":"몫 반올림","figs":["e6_proportion_plus"],"types":[{"id":"e605b07","lv":3,"b":5011,"f":[],"c":"e605b"},{"id":"e605b08","lv":2,"b":5012,"f":["e6_proportion_plus"],"c":"e605b"},{"id":"e605b09","lv":2,"b":5012,"f":["e6_proportion_plus"],"c":"e605b"},{"id":"e605b10","lv":2,"b":5012,"f":["e6_proportion_plus"],"c":"e605b"},{"id":"e605b11","lv":2,"b":5012,"f":["e6_proportion_plus"],"c":"e605b"},{"id":"e605b12","lv":3,"b":5013,"f":["e6_proportion_plus"],"c":"e605b"},{"id":"e605b13","lv":3,"b":5014,"f":["e6_proportion_plus"],"c":"e605b"},{"id":"e605b14","lv":3,"b":5015,"f":["e6_proportion_plus"],"c":"e605b"},{"id":"e605b15","lv":3,"b":5016,"f":[],"c":"e605b"}],"calls":["e605b"]},{"id":"62-03-01","grade":6,"sem":2,"big":"공간과 입체","title":"위·앞·옆에서 본 모양","figs":[],"types":[],"calls":[]},{"id":"62-03-02","grade":6,"sem":2,"big":"공간과 입체","title":"쌓기나무 개수","figs":[],"types":[],"calls":[]},{"id":"62-04-01","grade":6,"sem":2,"big":"비례식과 비례배분","title":"비의 성질","figs":["e6_proportion_plus"],"types":[{"id":"e606a01","lv":2,"b":6001,"f":["e6_proportion_plus"],"c":"e606a"},{"id":"e606a02","lv":2,"b":6002,"f":["e6_proportion_plus"],"c":"e606a"},{"id":"e606a03","lv":2,"b":6003,"f":["e6_proportion_plus"],"c":"e606a"},{"id":"e606a04","lv":2,"b":6004,"f":["e6_proportion_plus"],"c":"e606a"},{"id":"e606a05","lv":2,"b":6005,"f":["e6_proportion_plus"],"c":"e606a"},{"id":"e606a06","lv":2,"b":6005,"f":["e6_proportion_plus"],"c":"e606a"},{"id":"e606a07","lv":3,"b":6006,"f":["e6_proportion_plus"],"c":"e606a"},{"id":"e606a08","lv":1,"b":6007,"f":["e6_proportion_plus"],"c":"e606a"},{"id":"e606a09","lv":1,"b":6007,"f":["e6_proportion_plus"],"c":"e606a"},{"id":"e606a10","lv":1,"b":6007,"f":["e6_proportion_plus"],"c":"e606a"},{"id":"e606a11","lv":1,"b":6007,"f":["e6_proportion_plus"],"c":"e606a"},{"id":"e606a12","lv":3,"b":6006,"f":[],"c":"e606a"},{"id":"e606a13","lv":1,"b":6008,"f":["e6_proportion_plus"],"c":"e606a"}],"calls":["e606a"]},{"id":"62-04-02","grade":6,"sem":2,"big":"비례식과 비례배분","title":"비례식","figs":["e6_proportion_plus"],"types":[{"id":"e606a14","lv":1,"b":6009,"f":["e6_proportion_plus"],"c":"e606a"},{"id":"e606a15","lv":2,"b":6010,"f":["e6_proportion_plus"],"c":"e606a"},{"id":"e606b01","lv":3,"b":6011,"f":["e6_proportion_plus"],"c":"e606b"},{"id":"e606b02","lv":2,"b":6012,"f":[],"c":"e606b"},{"id":"e606b03","lv":3,"b":6013,"f":[],"c":"e606b"},{"id":"e606b04","lv":2,"b":6014,"f":["e6_proportion_plus"],"c":"e606b"},{"id":"e606b05","lv":2,"b":6015,"f":["e6_proportion_plus"],"c":"e606b"},{"id":"e606b06","lv":2,"b":6016,"f":["e6_proportion_plus"],"c":"e606b"},{"id":"e606b07","lv":4,"b":6017,"f":[],"c":"e606b"},{"id":"e606b08","lv":4,"b":6018,"f":[],"c":"e606b"},{"id":"e606b09","lv":4,"b":6019,"f":["e6_proportion_plus"],"c":"e606b"},{"id":"e606b10","lv":4,"b":6020,"f":[],"c":"e606b"},{"id":"e606b11","lv":4,"b":6021,"f":[],"c":"e606b"},{"id":"e606b12","lv":4,"b":6022,"f":[],"c":"e606b"},{"id":"e606b13","lv":4,"b":6023,"f":[],"c":"e606b"},{"id":"e606d01","lv":2,"b":6012,"f":[],"c":"e606d"},{"id":"e606d02","lv":2,"b":6010,"f":["e6_proportion_plus"],"c":"e606d"}],"calls":["e606a","e606b","e606d"]},{"id":"62-04-03","grade":6,"sem":2,"big":"비례식과 비례배분","title":"비례배분","figs":["e6_proportion_plus"],"types":[{"id":"e606b14","lv":3,"b":6024,"f":["e6_proportion_plus"],"c":"e606b"},{"id":"e606b15","lv":1,"b":6025,"f":["e6_proportion_plus"],"c":"e606b"},{"id":"e606c01","lv":3,"b":6026,"f":[],"c":"e606c"},{"id":"e606c02","lv":1,"b":6025,"f":["e6_proportion_plus"],"c":"e606c"},{"id":"e606c03","lv":4,"b":6027,"f":["e6_proportion_plus"],"c":"e606c"},{"id":"e606c04","lv":4,"b":6028,"f":["e6_proportion_plus"],"c":"e606c"},{"id":"e606c05","lv":4,"b":6029,"f":["e6_proportion_plus"],"c":"e606c"},{"id":"e606c06","lv":4,"b":6030,"f":[],"c":"e606c"},{"id":"e606c07","lv":4,"b":6031,"f":["e6_proportion_plus"],"c":"e606c"},{"id":"e606c08","lv":4,"b":6032,"f":["e6_proportion_plus"],"c":"e606c"},{"id":"e606c09","lv":4,"b":6033,"f":["e6_proportion_plus"],"c":"e606c"},{"id":"e606c10","lv":4,"b":6034,"f":[],"c":"e606c"},{"id":"e606c11","lv":4,"b":6035,"f":["e6_proportion_plus"],"c":"e606c"},{"id":"e606c12","lv":4,"b":6036,"f":["e6_proportion_plus"],"c":"e606c"},{"id":"e606c13","lv":4,"b":6036,"f":["e6_proportion_plus"],"c":"e606c"}],"calls":["e606b","e606c"]},{"id":"62-05-01","grade":6,"sem":2,"big":"원의 넓이","title":"원주율(3.14)","figs":[],"types":[],"calls":[]},{"id":"62-05-02","grade":6,"sem":2,"big":"원의 넓이","title":"원주","figs":[],"types":[],"calls":[]},{"id":"62-05-03","grade":6,"sem":2,"big":"원의 넓이","title":"원의 넓이","figs":[],"types":[],"calls":[]},{"id":"62-06-01","grade":6,"sem":2,"big":"원기둥, 원뿔, 구","title":"원기둥·전개도","figs":[],"types":[],"calls":[]},{"id":"62-06-02","grade":6,"sem":2,"big":"원기둥, 원뿔, 구","title":"원뿔","figs":[],"types":[],"calls":[]},{"id":"62-06-03","grade":6,"sem":2,"big":"원기둥, 원뿔, 구","title":"구","figs":[],"types":[],"calls":[]}];
