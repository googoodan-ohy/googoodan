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
    if (arguments.length > 1) throw new Error('poly 는 항의 배열 하나만 받는다');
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
    const P = { '이': ['이', '가'], '가': ['이', '가'], '을': ['을', '를'], '를': ['을', '를'], '은': ['은', '는'], '는': ['은', '는'], '과': ['과', '와'], '와': ['과', '와'], '라': ['이라', '라'], '이라': ['이라', '라'], '라고': ['이라고', '라고'], '을를': ['을', '를'], '은는': ['은', '는'], '이가': ['이', '가'], '과와': ['과', '와'], '이다': ['이다', '다'], '이고': ['이고', '고'], '이며': ['이며', '며'], '이면': ['이면', '면'], '의': ['의', '의'] }[pair];
    if (!P && /^(에|에서|에서의|까지|부터|도|만|에게|인|일|이므로|이어야|일 때)$/.test(pair)) return pair; // 받침과 상관없는 조사
    if (!P && /[.,]$/.test(pair)) return josa(x, pair.slice(0, -1)) + pair.slice(-1);
    if (!P) return pair == null ? '' : String(pair); // 짝이 아닌 글은 그대로 붙인다(검사기가 결과를 본다)
    return P[f ? 0 : 1];
  }
  // 수식 + 조사: m(12,'을를') -> '$12$를'
  // 고등 사본 보정: 이미 $ 로 싼 값은 벗기고, 한글 낱말은 $ 로 싸지 않는다
  const m = (x, pair) => { const t = String(x).replace(/^\$+|\$+$/g, ''); return (/^[가-힣 ]+$/.test(t) ? t : '$' + t + '$') + (pair ? josa(t, pair) : ''); };
  // 5지선다: 정답 1개 + 오답 후보(5개 이상 넘겨도 됨). 같은 글은 버린다
  function choices(R, correct, wrongs) {
    const seen = new Set([String(correct)]), w = [];
    for (const x of wrongs) { const s = String(x); if (!seen.has(s)) { seen.add(s); w.push(s); } if (w.length === 4) break; }
    if (w.length < 4) throw new Error('오답 부족');
    const at = R.int(0, 4);
    const c = R.shuffle(w); c.splice(at, 0, String(correct));
    return { choices: c, answer: at + 1 };
  }
  // 사본(*_fixed.js)용: 조사를 바로잡고, 오류·계수 1·0인 항·겹부호가 나오는 seed 는 정해진 다음 seed 로 바꾼다(같은 seed 는 늘 같은 결과)
  const PAIR = { 을: '을를', 를: '을를', 은: '은는', 는: '은는', 과: '과와', 와: '과와', 이: '이가', 가: '이가', 으로: '으로', 로: '으로', 라: '이라', 이라: '이라' };
  const fixJosa = (x) => x.replace(/\$([^$]*)\$(으로|로|을|를|은|는|과|와|이라|라|이|가)(?=[\s,.?)]|$)/g, (a, v, j) => '$' + v + '$' + josa(v, PAIR[j]));
  const badTex = (x) => x.split('$').some((y, i) => i % 2 && (/(^|[=+\-(\s])1(?=[a-z])/.test(y) || /(^|[=(+\-])\s*0[a-z]|[+\-]\s*0(?![\d.])(?=\s*($|\\right|[+\-=]))/.test(y) || /\+\s*-|-\s*-|\+\s*\+|-\s*\+/.test(y)));
  // 여는 $ 가 빠진 값(「합은 -8$이다」): $ 밖인데 닫는 모양의 $ 앞에 한글 아닌 식이 붙어 있으면 앞에 $ 를 넣는다
  function opener(x) {
    // 닫는 $ 가 빠진 좌표(「$\left(1,2\right)를」)
    x = x.replace(/\$((?:\\mathrm\{[A-Za-z]+\})?\\left\((?:(?!\\right\)|\$|[가-힣])[\s\S])*?\\right\))(?=[가-힣])/g, (a, v) => '$' + v + '$');
    let out = '', inMath = false, from = 0;
    for (let i = 0; i < x.length; i++) {
      if (x[i] !== '$') continue;
      let seg = x.slice(from, i);
      if (!inMath && /^($|[가-힣\s.,)])/.test(x.slice(i + 1))) {
        const tail = seg.match(/[^가-힣\n]*$/)[0].replace(/^[\s.,:)\]]+/, '');
        if (tail && !/\s$/.test(tail) && /[0-9\\]|^[A-Za-z]$/.test(tail)) { seg = seg.slice(0, seg.length - tail.length) + '$' + tail; inMath = true; }
      }
      out += seg + '$'; inMath = !inMath; from = i + 1;
    }
    out += x.slice(from);
    // $ 밖에 통째로 남은 좌표 \left(…\right) 는 $ 로 감싼다
    const p = out.split('$');
    if (p.length % 2) out = p.map((y, i) => (i % 2 ? y : y.replace(/\\\{[^가-힣\\\n]*?\\\}|(?:\\mathrm\{[A-Za-z]+\})?\\left\((?:(?!\\left\(|[가-힣])[\s\S])*?\\right\)/g, (m) => '$' + m + '$'))).join('$');
    return out;
  }
  function guard(G) {
    const make = G.make;
    return Object.assign({}, G, { make(t, seed) {
      let err;
      for (let k = 0; k < 40; k++) {
        try {
          const r = make.call(G, t, k ? (seed + Math.imul(k, 2654435761)) >>> 0 : seed);
          // 겹친 닫는 $ (「…=0$$이다」) 를 하나로
          // $ 밖의 \% 는 % 로. 짝이 안 맞을 때 「95\%$로」의 남는 $ 는 지운다
          const pct = (x) => { if (x.split('$').length % 2 === 0) x = x.replace(/\\%\$(?=[가-힣])/, '%'); return x.split('$').map((y, i) => (i % 2 ? y : y.replace(/\\%/g, '%'))).join('$'); };
          const fx = (x) => fixJosa(pct(opener(x.replace(/\$\$(?=[가-힣])/g, () => '$'))));
          r.question = fx(r.question); r.solution = fx(r.solution); if (r.choices) r.choices = r.choices.map((c) => fixJosa(pct(opener(c))));
          if (![r.question, r.solution, ...(r.choices || [])].some(badTex)) return r;
          err = new Error('식 표기 불량');
        } catch (e) { err = e; }
      }
      throw err;
    } });
  }
  return { guard, rng, gcd, lcm, isPrime, factor, divisors, factorTex, frac, par, sign, poly, josa, m, choices };
})();


function flaws(y, where = 'Q') {
  // 띄움 명령(\, \; \ 등)은 § 로 바꿔 「+1\ (x>0)」 처럼 떨어진 것은 붙은 것으로 보지 않는다
  const s = y.replace(/\\[,;:!]|\\quad|\\qquad|\\ |~/g, '§').replace(/\\displaystyle/g, '').replace(/\\[dt]frac/g, '\\frac');
  const sol = where === 'S', F = [];
  const hit = (k, re, t = s) => { if (re.test(t)) F.push(k); };
  hit('계수1', /(?<![\d.^_])(?<!\\frac)1\s*(?!d[xtyu](?![a-zA-Z]))(?=\\sqrt|\\pi(?![a-z])|\\sin|\\cos|\\tan|\\log|\\ln(?![a-z])|\\overrightarrow|\\vec|\\overline|\\left\s*(\(|\\\{|\\lbrace)|\(|[a-zA-Z])/);
  const root1 = '\\\\sqrt(\\[[^\\]]*\\])?\\s*(\\{\\s*1\\s*\\}|1(?!\\d))';
  hit('근호1', new RegExp(sol ? root1 + '\\s*(?=[a-zA-Z(])' : root1));
  hit('분모1', sol ? /\\frac\s*\{\s*1\s*\}\s*\{\s*1\s*\}\s*(?=[a-zA-Z])|\\frac\s*\{[^{}]*[a-zA-Z][^{}]*\}\s*\{\s*1\s*\}(?!\s*=)(?=\s*[a-zA-Z(+\-])/ : /\\frac\s*(\{[^{}]*\}|\d)\s*\{\s*1\s*\}/);
  const noBound = s.replace(/(\\sum|\\int|\\prod|_\s*\{(?:[^{}]|\{[^{}]*\})*\}|_\s*-?[a-zA-Z0-9]|\\right\s*[\]|]|\\[Bb]ig+r?\s*[\]|]|\])\s*\^\s*(\{\s*1\s*\}|1(?!\d))/g, ' ');
  // 풀이에서는 밑이 문자·괄호인 지수 1 만
  hit('지수1', sol ? /([a-zA-Z)]|\\right\s*\))\s*\^\s*(\{\s*1\s*\}|1(?!\d))/ : /\^\s*(\{\s*1\s*\}|1(?!\d))/, noBound);
  hit('겹부호', /[+\-]\s*[+\-]|[+\-]\s*\\pm|\\pm\s*[+\-]/);
  hit('0계수', /(?<![\d.^_])(?<!_\{)0\s*(?!d[xtyu](?![a-zA-Z]))(?=\\sqrt|\\pi(?![a-z])|\\sin|\\cos|\\tan|\\log|[a-zA-Z])/);
  // 한쪽 극한(0+, 0-)과 f(0+h) 꼴은 제외
  const z = s.replace(/(\\to|\\rightarrow)\s*-?[0-9a-z]\s*\^?\{?[+\-]\}?/g, '$1 ').replace(/\(\s*0\s*\+\s*(?=\d*h)/g, '(');
  const minus0 = /(^|[=\[(<>{,]|\\le|\\ge)\s*-\s*0(?![\d.])/;
  if (sol) hit('0항', new RegExp(minus0.source + '|[a-zA-Z]\\s*\\+\\s*0(?![\\d.])|([a-zA-Z]|\\\\log_\\{?\\d\\}?)\\s*\\(\\s*[a-zA-Z]\\s*-\\s*0\\s*\\)(?!\\s*\\^)'), z);
  else hit('0항', new RegExp(minus0.source + '|[+\\-]\\s*0(?![\\d.])(?!\\s*(\\\\times|\\\\cdot|\\^))|(^|[=(<>{\\[]|\\\\le|\\\\ge)\\s*0\\s*[+\\-](?!\\s*(\\}|\\)|$|\\\\infty))'), z);
  return F;
}

const REG={};
