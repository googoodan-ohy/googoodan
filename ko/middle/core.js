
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

  function frac(n, d = 1) {
    if (d === 0) throw new Error('분모 0');
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d) || 1; n /= g; d /= g;
    if (d === 1) return String(n);
    return (n < 0 ? '-' : '') + '\\frac{' + Math.abs(n) + '}{' + d + '}';
  }

  const par = (x) => { const s = String(x); return /^[-+]/.test(s) ? '\\left(' + s + '\\right)' : s; };
  const sign = (x) => { const s = String(x); return s.startsWith('-') ? s : '+' + s; };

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

  const LETTER_BATCHIM = { l: '\u3139', m: '\u3131', n: '\u3134', r: '\u3139', L: '\u3139', M: '\u3131', N: '\u3134', R: '\u3139', x: '\u3134', X: '\u3134', y: '', Y: '' };
  function finalSound(x) {
    let s = String(x).replace(/\$/g, '').trim();
    const u = s.match(/(\\text\{\s*([^{}]*?)\s*\}|\\%|%)$/);
    if (u) return /^(g|kg|점|명|원|개씩|km\/h)$/.test(u[2] || '') ? (u[2] === '원' || u[2] === '개씩' ? finalSound(u[2]) : 'o') : u[2] && /[가-힣]$/.test(u[2]) ? finalSound(u[2]) : '';
    s = s.split(/=|<|>|\\le|\\ge/).pop().trim();
    s = s.replace(/(\\right\s*(\\rbrace|[)\]|])|\\rbrace|[)\]|}\s])+$/, (m) => (m.includes('}') ? m.replace(/[^}]/g, '') : ''));
    if (/\^\{[^{}]*\}$/.test(s)) return 'o';
    const f = s.lastIndexOf('\\frac');
    if (f >= 0 && /^\\frac\{(?:[^{}]|\{[^{}]*\})*\}\{(?:[^{}]|\{[^{}]*\})*\}$/.test(s.slice(f))) {
      let i = f + 5, d = 0, j = i; for (; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) break; }
      return finalSound(s.slice(i + 1, j));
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
    const P = { '을를': ['을', '를'], '은는': ['은', '는'], '이가': ['이', '가'], '과와': ['과', '와'], '이다': ['이다', '다'], '이고': ['이고', '고'], '이며': ['이며', '며'], '이면': ['이면', '면'], '이라': ['이라', '라'], '의': ['의', '의'] }[pair];
    if (!P) throw new Error('josa pair ' + pair);
    return P[f ? 0 : 1];
  }

  const m = (x, pair) => '$' + x + '$' + (pair ? josa(x, pair) : '');

  function choices(R, correct, wrongs) {
    const seen = new Set([String(correct)]), w = [];
    for (const x of wrongs) { const s = String(x); if (!seen.has(s)) { seen.add(s); w.push(s); } if (w.length === 4) break; }
    if (w.length < 4) throw new Error('오답 부족');
    const at = R.int(0, 4);
    const c = R.shuffle(w); c.splice(at, 0, String(correct));
    return { choices: c, answer: at + 1 };
  }

  const PAIR = { 을: '을를', 를: '을를', 은: '은는', 는: '은는', 과: '과와', 와: '과와', 이: '이가', 가: '이가', 으로: '으로', 로: '으로', 라: '이라', 이라: '이라' };
  function fixJosa(x) {
    let s = String(x).replace(/\\n/g, '\n');
    s = s.replace(/\$([^$]*)\$=0\$/g, '$$$1=0$');
    s = s.replace(/\$([^$]*)\$/g, (a, v) => '$' + v.replace(/\+\s*-/g, '-').replace(/-\s*-/g, '+').replace(/\+\s*\+/g, '+').replace(/-\s*\+/g, '-') + '$');
    s = s.replace(/\$x\s*=\s*([^$]+)\$,\s*\$x\s*=\s*\1\$/g, '$x=$1$');
    s = s.replace(/\uBB34\uB9AC\uC218\uC774\uBBC0\uB85C \uBB34\uB9AC\uC218\uC774\uB2E4/g, '\uADFC\uD638\uB97C \uC5C6\uC568 \uC218 \uC5C6\uC73C\uBBC0\uB85C \uBB34\uB9AC\uC218\uC774\uB2E4');
    s = s.replace(/\$([^$]*)\$(\uC740|\uB294|\uC774|\uAC00)\((?:\uC740|\uB294|\uC774|\uAC00)\)/g, (a, v, j) => '$' + v + '$' + josa(v, PAIR[j]));
    s = s.replace(/\$([^$]*)\$(\uC73C\uB85C|\uB85C|\uC744|\uB97C|\uC740|\uB294|\uACFC|\uC640|\uC774\uB77C|\uB77C|\uC774|\uAC00)(?=[\s,.?)]|$)/g, (a, v, j) => '$' + v + '$' + josa(v, PAIR[j]));
    return s;
  }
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
  return { guard, rng, gcd, lcm, isPrime, factor, divisors, factorTex, frac, par, sign, poly, josa, m, choices };
})();

const REG={},GROUPS=[];function REGISTER(g){GROUPS.push(g);for(const t of g.types){if(REG[t.id])throw new Error("id 중복 "+t.id);REG[t.id]=g;}}
