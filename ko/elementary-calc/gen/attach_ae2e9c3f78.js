(function(R){const normalizeText=function normalizeText(value) {
  if (typeof value !== 'string') return value;
  const atom = '[\\p{L}\\p{N}_]+(?:\\.[\\p{N}]+)?';
  const mathRanges = /\$\$[\s\S]*?\$\$|\$[^$]*\$/g;

  function normalizeGcdLcm(segment, inMath, before, after) {
    const fn = new RegExp(`^\\s*(?:([\\p{L}])\\s*=\\s*)?(?:\\\\operatorname\\s*\\{\\s*(gcd|lcm)\\s*\\}|\\\\(gcd|lcm)|\\b(gcd|lcm))\\s*\\(([^()]*)\\)\\s*(?:=\\s*([^=]+?))?\\s*$`, 'iu');
    const m = segment.match(fn);
    if (!m) return null;
    const variable = m[1], op = (m[2] || m[3] || m[4] || '').toLowerCase(), args = m[5].split(',').map(x => x.trim());
    if (!args.length || args.some(x => !new RegExp(`^${atom}$`, 'u').test(x))) return null;
    const name = op === 'lcm' ? '최소공배수' : '최대공약수';
    const values = args.map(x => inMath ? `$${x}$` : `$${x}$`).join(', ');
    const subject = `${values}의 ${name}`;
    const rawAnswer = m[6]?.trim();
    if (!rawAnswer) return `${variable ? `$${variable}$는 ` : ''}${subject}`;
    if (!new RegExp(`^${atom}$`, 'u').test(rawAnswer)) return null;
    const answer = `$${rawAnswer}$`;
    if (variable) return `$${variable}$는 ${subject}인 ${answer}`;
    if (new RegExp(`${name}\\s*$`, 'u').test(before)) return answer;
    if (/^[은는]\s*$/.test(before)) return `${subject}인 ${answer}`;
    if (/^의/.test(after)) return `${subject} ${answer}`;
    if (/^(일|분|초|시간|년|개월) 후/.test(after)) return `${subject}인 ${answer}`;
    return `${subject}는 ${answer}`;
  }

  function normalizeMath(segment) {
    const gcd = normalizeGcdLcm(segment, true, '', '');
    if (gcd !== null) return gcd;
    // A floor of a simple division is exactly the quotient. Keep the numeric
    // answer, when supplied, in its own renderable math span.
    const floor = segment.match(/^\s*\\lfloor\s*(?:\\frac\s*\{(\d+)\}\s*\{(\d+)\}|(\d+)\s*(?:\\div|\/)\s*(\d+))\s*\\rfloor\s*(?:=\s*(\d+))?\s*$/);
    if (floor) {
      const a = floor[1] || floor[3], b = floor[2] || floor[4];
      return `$${a}\\div ${b}$의 몫${floor[5] === undefined ? '' : `은 $${floor[5]}$`}`;
    }
    // Unknown floor/ceiling meanings are left intact for QA exclusion.
    let s = segment;
    const mod = new RegExp(`^\\s*(${atom})\\s*\\\\bmod\\s*(${atom})\\s*$`, 'u');
    const modMatch = s.match(mod);
    if (modMatch) return `$${modMatch[1]}$를 $${modMatch[2]}$로 나눈 나머지`;
    s = s.replace(/\bMath\.PI\b/g, '\\pi').replace(/\bMath\.E\b/g, 'e');
    s = s.replace(/\bMath\.sqrt\s*\(\s*([^()]+?)\s*\)/g, (_, x) => `\\sqrt{${x.trim()}}`);
    s = s.replace(/\bsqrt\s*\(\s*([^()]+?)\s*\)/g, (_, x) => `\\sqrt{${x.trim()}}`);
    s = s.replace(/\bMath\.floor\s*\(\s*([^()]+?)\s*\)/g, (_, x) => { const m = x.match(/^\s*(\d+)\s*\/\s*(\d+)\s*$/); return m ? `$${m[1]}\\div ${m[2]}$의 몫` : `\\lfloor ${x.trim()} \\rfloor`; });
    s = s.replace(/\bMath\.ceil\s*\(\s*([^()]+?)\s*\)/g, '\\lceil $1 \\rceil');
    s = s.replace(/\bMath\.abs\s*\(\s*([^()]+?)\s*\)/g, '\\left|$1\\right|');
    s = s.replace(/\bMath\.pow\s*\(\s*([^(),]+?)\s*,\s*([^()]+?)\s*\)/g, '($1)^{$2}');
    s = s.replace(/([\p{L}\p{N}_]+)\s*\*\*\s*(\d+)/gu, '$1^{$2}');
    s = s.replace(/([\p{L}\p{N}_]+(?:\.[\p{N}]+)?)\s*\*\s*([\p{L}\p{N}_]+(?:\.[\p{N}]+)?)/gu, '$1\\times $2');
    return s.replace(/==/g, '=');
  }

  function normalizeProse(segment) {
    // Recognize bare and escaped gcd/lcm spellings, with a sentence-like result.
    const call = new RegExp(`(?:\\\\operatorname\\s*\\{\\s*(?:gcd|lcm)\\s*\\}|\\\\(?:gcd|lcm)|\\b(?:gcd|lcm))\\s*\\(\\s*${atom}(?:\\s*,\\s*${atom})+\\s*\\)(?:\\s*=\\s*${atom})?`, 'giu');
    let out = '', last = 0;
    for (const m of segment.matchAll(call)) {
      out += segment.slice(last, m.index);
      const converted = normalizeGcdLcm(m[0], false, out, segment.slice(m.index + m[0].length));
      out += converted === null ? m[0] : converted;
      last = m.index + m[0].length;
    }
    out += segment.slice(last);
    // Markdown bolding is not used in ordinary workbook prose. Remove only
    // paired emphasis around Korean words/phrases; leave stars in math or
    // other syntax untouched so the unsafe-output checks remain effective.
    out = out.replace(/\*\*([\p{Script=Hangul}]+(?:\s+[\p{Script=Hangul}]+)*)\*\*/gu, '$1');    const mod = new RegExp(`(${atom})\\s*\\\\bmod\\s*(${atom})`, 'giu');
    out = out.replace(mod, '$1을 $2로 나눈 나머지');
    out = out.replace(/\\lfloor\s*(?:\\frac\s*\{(\d+)\}\s*\{(\d+)\}|(\d+)\s*(?:\\div|\/)\s*(\d+))\s*\\rfloor(?:\s*=\s*(\d+))?/g,
      (_, a1, b1, a2, b2, answer) => `$${a1 || a2}\\div ${b1 || b2}$의 몫${answer ? `은 $${answer}$` : ''}`);
    // Keep unknown operators and general floor/ceil visible for findUnsafeOutput.
    out = out.replace(/\bMath\.PI\b/g, 'π').replace(/\bMath\.E\b/g, 'e');
    out = out.replace(/\bMath\.sqrt\s*\(\s*([^()]+?)\s*\)/g, (_, x) => `$\\sqrt{${x.trim()}}$`);
    out = out.replace(/\bsqrt\s*\(\s*([^()]+?)\s*\)/g, (_, x) => `$\\sqrt{${x.trim()}}$`);
    out = out.replace(/\bMath\.floor\s*\(\s*([^()]+?)\s*\)/g, (_, x) => { const m = x.match(/^\s*(\d+)\s*\/\s*(\d+)\s*$/); return m ? `$${m[1]}\\div ${m[2]}$의 몫` : `\\lfloor ${x.trim()} \\rfloor`; });
    out = out.replace(/\bMath\.ceil\s*\(\s*([^()]+?)\s*\)/g, (_, x) => `\\lceil ${x.trim()} \\rceil`);
    out = out.replace(/\bMath\.abs\s*\(\s*([^()]+?)\s*\)/g, (_, x) => `$\\left|${x.trim()}\\right|$`);
    out = out.replace(/\bMath\.pow\s*\(\s*([^(),]+?)\s*,\s*([^()]+?)\s*\)/g, (_, a, b) => `$(${a.trim()})^{${b.trim()}}$`);
    out = out.replace(/([\p{L}\p{N}_]+)\s*\*\*\s*(\d+)/gu, (_, a, b) => `$${a}^{${b}}$`);
    out = out.replace(/([\p{L}\p{N}_]+(?:\.[\p{N}]+)?)\s*\*\s*([\p{L}\p{N}_]+(?:\.[\p{N}]+)?)/gu, '$1 × $2');
    return out.replace(/==/g, '=');
  }

  let result = '', start = 0;
  for (const match of value.matchAll(mathRanges)) {
    result += normalizeProse(value.slice(start, match.index));
    const inner = match[0].startsWith('$$') ? match[0].slice(2, -2) : match[0].slice(1, -1);
    const replacement = normalizeMath(inner);
    result += replacement === inner ? match[0] : replacement.includes('$') ? replacement : (match[0].startsWith('$$') ? `$$${replacement}$$` : `$${replacement}$`);
    start = match.index + match[0].length;
  }
  result += normalizeProse(value.slice(start));

  // Preserve the original behavior of wrapping complete LaTeX commands that
  // appear in prose, while never wrapping fragments inside an existing $...$.
  function balanced(text, at, open, close) {
    if (text[at] !== open) return -1;
    let depth = 0;
    for (let n = at; n < text.length; n++) {
      if (text[n] === '\\') { n++; continue; }
      if (text[n] === open) depth++;
      if (text[n] === close && --depth === 0) return n + 1;
    }
    return -1;
  }
  function outside(text) {
    let out = '', i = 0;
    const two = new Set(['frac', 'dfrac', 'tfrac', 'binom', 'overset', 'underset', 'stackrel']);
    const one = new Set(['sqrt', 'overline', 'underline', 'bar', 'vec', 'hat', 'widehat', 'overrightarrow', 'overleftrightarrow', 'mathrm', 'mathbf', 'mathit', 'mathbb', 'mathsf', 'mathtt', 'mathcal', 'boldsymbol', 'boxed', 'text', 'textrm', 'textnormal']);
    const zero = new Set(['times', 'div', 'cdot', 'pm', 'mp', 'pi', 'theta', 'alpha', 'beta', 'gamma', 'delta', 'epsilon', 'lambda', 'mu', 'sigma', 'omega', 'infty', 'le', 'leq', 'ge', 'geq', 'ne', 'neq', 'approx', 'equiv', 'parallel', 'perp', 'triangle', 'angle', 'circ', 'degree', 'square', 'colon', 'ldots', 'cdots', 'therefore', 'because', 'to', 'rightarrow', 'longrightarrow', 'Rightarrow', 'Longrightarrow', 'implies', 'impliedby', 'iff', 'leftrightarrow', 'Leftarrow', 'leftarrow', 'mapsto', 'sim', 'simeq', 'cong', 'notin', 'in', 'subset', 'supset', 'subseteq', 'supseteq', 'cup', 'cap', 'emptyset', 'varnothing', 'forall', 'exists', 'neg', 'land', 'lor', 'lnot', 'quad', 'qquad', 'enspace', 'vert', 'Vert', 'lvert', 'rvert', 'lVert', 'rVert']);
    while (i < text.length) {
      const match = text.slice(i).match(/^\\([A-Za-z]+)/);
      if (!match || (i > 0 && text[i - 1] === '\\')) { out += text[i++]; continue; }
      const command = match[1], groups = two.has(command) ? 2 : one.has(command) ? 1 : zero.has(command) ? 0 : -1;
      if (groups < 0) { out += text[i++]; continue; }
      let end = i + match[0].length, valid = true;
      if (command === 'sqrt' && text[end] === '[') { const next = balanced(text, end, '[', ']'); if (next < 0) valid = false; else end = next; }
      for (let n = 0; n < groups && valid; n++) {
        while (/\s/.test(text[end] || '') && end < text.length) end++;
        const next = balanced(text, end, '{', '}');
        if (next < 0) valid = false; else end = next;
      }
      if (!valid) { out += text[i++]; continue; }
      out += '$' + text.slice(i, end) + '$'; i = end;
    }
    return out;
  }
  let wrapped = '', pos = 0;
  for (const match of result.matchAll(mathRanges)) {
    wrapped += outside(result.slice(pos, match.index)) + match[0];
    pos = match.index + match[0].length;
  }
  return wrapped + outside(result.slice(pos));
};const stripRawDataMarkup=function stripRawDataMarkup(text) {
  return text.replace(/<span\b(?=[^>]*\bclass=[\"'](?:[^\"']*\s)?raw-data(?:\s[^\"']*)?[\"'])(?=[^>]*\bdata-label=[\"'][^\"']+[\"'])[^>]*>([\s\S]*?)<\/span\s*>/gi, '$1');
};const normalizeResult=function normalizeResult(value) {
  if (!value || typeof value !== 'object') return value;
  const copy = { ...value };
  for (const key of ['q', 'stem', 'question', 'a', 'answer', 'e', 'solution']) if (typeof copy[key] === 'string') copy[key] = normalizeText(stripRawDataMarkup(copy[key]));
  for (const key of ['c', 'choices']) if (Array.isArray(copy[key])) copy[key] = copy[key].map(v => normalizeText(stripRawDataMarkup(String(v))));
  return copy;
};const REGISTER=function(g){const make=g.make;return R(Object.assign({},g,{make:function(){return normalizeResult(make.apply(g,arguments));}}));};
(()=>{const S=window.TASK_SHARED_SOURCES&&window.TASK_SHARED_SOURCES["src_5334df624a480699ea6f8fd8"];if(!S)throw Error('shared source missing: '+"src_5334df624a480699ea6f8fd8");new Function(S.join(''))();})();
window.TASK_RENDER_FIGURE=function(v){if(v==null)return null;if(typeof v==='string'){if(!v.trim())return null;if(/^\s*<(?:svg|table|div)\b/i.test(v))return v;try{v=JSON.parse(v);}catch{return v;}}if(v&&typeof v.svg==='string')return v.svg.trim()?v.svg:null;if(v&&v.tool&&window.TASK_FIGS&&window.TASK_FIGS[v.tool])return window.TASK_FIGS[v.tool](v.tool,v.input||{});return null;};
(function(){const K="attach_ae2e9c3f78";if(CALLS[K])return;CALLS[K]=1;
(function(){const K="attach_ae2e9c3f78_jdd45814b0101b71b";if(typeof CALLS!=='undefined'){if(CALLS[K])return;CALLS[K]=1;}const ID="jdd45814b0101b71b",FN="function generate(rng) {\n const out = (function generate(rng) {\n\n  const randInt = (min, max) => Math.floor(rng() * (max - min + 1)) + min;\n  const pick = (arr) => arr[Math.floor(rng() * arr.length)];\n  const shuffle = (arr) => {\n    const a = arr.slice();\n    for (let i = a.length - 1; i > 0; i--) {\n      const j = Math.floor(rng() * (i + 1));\n      [a[i], a[j]] = [a[j], a[i]];\n    }\n    return a;\n  };\n  const hasBatchim = (w) => {\n    const s = String(w).trim();\n    if (!s) return false;\n    const ch = s[s.length - 1];\n    if (ch >= '0' && ch <= '9') return '013678'.includes(ch);\n    const code = ch.charCodeAt(0);\n    if (code >= 0xAC00 && code <= 0xD7A3) return (code - 0xAC00) % 28 !== 0;\n    return false;\n  };\n  const josa = (w, a, b) => {\n    const s = String(w).trim();\n    if (a === '으로' && b === '로') {\n      const ch = s[s.length - 1];\n      if (ch >= '0' && ch <= '9') return '178'.includes(ch) ? '로' : ('036'.includes(ch) ? '으로' : '로');\n      const code = ch.charCodeAt(0);\n      if (code >= 0xAC00 && code <= 0xD7A3) {\n        const jong = (code - 0xAC00) % 28;\n        return (jong === 0 || jong === 8) ? '로' : '으로';\n      }\n      return '로';\n    }\n    return hasBatchim(s) ? a : b;\n  };\n  const korNum = (n) => {\n    const d = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];\n    if (n === 0) return '영';\n    if (n === 1000) return '천';\n    const h = Math.floor(n / 100);\n    const t = Math.floor((n % 100) / 10);\n    const o = n % 10;\n    let res = '';\n    if (h > 0) res += (h === 1 ? '백' : d[h] + '백');\n    if (t > 0) res += (t === 1 ? '십' : d[t] + '십');\n    if (o > 0) res += d[o];\n    return res;\n  };\n  const makeMC = (ansStr, distList, fallbackFn) => {\n    const set = new Set([String(ansStr)]);\n    for (const x of distList) {\n      if (set.size >= 5) break;\n      const sx = String(x);\n      if (sx && sx !== String(ansStr)) set.add(sx);\n    }\n    let guard = 0;\n    while (set.size < 5 && guard < 100) {\n      guard++;\n      let fx;\n      if (fallbackFn) { fx = String(fallbackFn(guard)); }\n      else {\n        const s0 = String(ansStr).trim();\n        const mUnit = s0.match(/^(\\d+)(\\s*[가-힣a-zA-Z]+)$/);\n        const mPair = s0.match(/^(\\d+)(,\\s*)(\\d+)$/);\n        const mPairUnit = s0.match(/^(\\d+)([가-힣a-zA-Z]+)(,\\s*)(\\d+)([가-힣a-zA-Z]+)$/);\n        const delta = (guard % 2 === 1 ? 1 : -1) * Math.ceil(guard / 2);\n        if (/^\\d+$/.test(s0)) {\n          const nv = Number(s0) + delta;\n          fx = String(nv > 0 ? nv : Number(s0) + guard + 1);\n        } else if (mUnit) {\n          const nv = Number(mUnit[1]) + delta;\n          fx = (nv > 0 ? nv : Number(mUnit[1]) + guard + 1) + mUnit[2];\n        } else if (mPair) {\n          const n1 = Number(mPair[1]) + (guard <= 4 ? delta : 0);\n          const n2 = Number(mPair[3]) + (guard > 4 ? delta : 1);\n          fx = (n1 >= 0 ? n1 : Number(mPair[1]) + guard) + mPair[2] + (n2 >= 0 ? n2 : Number(mPair[3]) + guard);\n        } else if (mPairUnit) {\n          const n1 = Number(mPairUnit[1]) + delta;\n          fx = (n1 > 0 ? n1 : Number(mPairUnit[1]) + guard) + mPairUnit[2] + mPairUnit[3] + mPairUnit[4] + mPairUnit[5];\n        } else {\n          fx = s0 + ' 외 ' + guard;\n        }\n      }\n      if (fx && !set.has(fx)) set.add(fx);\n    }\n    const c = shuffle(Array.from(set));\n    const a = c.indexOf(String(ansStr)) + 1;\n    return { c, a };\n  };\n\n\n  const isMC = true;\n  const tCnt = randInt(2, 6), sCnt = randInt(1, 4), cCnt = randInt(1, 5);\n  const shapes = [];\n  for (let i=0;i<cCnt;i++) shapes.push({ type: \"circle\", x: 60 + i*50, y: 100, r: 22, color: \"노랑\" });\n  for (let i=0;i<tCnt;i++) shapes.push({ type: \"tri\", x: 60 + i*50, y: 160, size: 30, color: \"초록\" });\n  for (let i=0;i<sCnt;i++) shapes.push({ type: \"rect\", x: 60 + i*50, y: 220, w: 30, h: 30, color: \"파랑\" });\n  const figure = { tool: \"drawShapeCompositeE20H\", input: { mode: \"composite\", shapes } };\n  const target = pick([\"삼각형\", \"사각형\", \"원\"]);\n  const ans = target === \"삼각형\" ? tCnt : (target === \"사각형\" ? sCnt : cCnt);\n  const q = `그림의 모양에서 ${target}${josa(target,'은','는')} 모두 몇 개인지 ${isMC ? '고르세요.' : '구하세요.'}`;\n  const e = `${target}${josa(target,'을','를')} 세어 보면 모두 ${ans}개입니다.`;\n  if (isMC) { const { c, a } = makeMC(`${ans}개`, [`${ans+1}개`, `${ans+2}개`, `${ans-1||7}개`, `${tCnt+sCnt}개`]); return { q, c, a, e, figure }; }\n  return { q, c: [], a: ans, e, figure };\n\n})(rng);\n if (out && out.figure && out.figure.tool === \"drawShapeCompositeE20H\" && out.figure.input && Array.isArray(out.figure.input.shapes)) { const shapes=out.figure.input.shapes.map(s=>s.type===\"tri\"&&!s.pts?{...s,pts:[[s.x,s.y-s.size/2],[s.x-s.size/2,s.y+s.size/2],[s.x+s.size/2,s.y+s.size/2]]}:s); const height=Math.max(190,...shapes.map(s=>s.y+(s.h||s.r||s.size||30)+24)); const width=Math.max(420,...shapes.map(s=>s.x+(s.w||s.r||s.size||30)+24)); out.figure={tool:out.figure.tool,input:{...out.figure.input,shapes,width,height}}; }\n return out;\n}",SH=3712319819,MC="객관식"==='\uac1d\uad00\uc2dd';const R=seed=>{let a=((Math.imul(seed>>>0,0x9e3779b1)^SH)>>>0);return()=>{a=(a+0x6d2b79f5)|0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};};REGISTER({types:[{id:ID}],make(id,seed){const v=(new Function('rng','return ('+FN+')(rng)'))(R(seed));const c=Array.isArray(v.c)&&v.c.length?v.c.map(String):null;let a=v.a;if(c){const s=String(a??'').trim(),L=String.fromCharCode(9312,9313,9314,9315,9316,9317,9318,9319,9320,9321);let ix=L.indexOf(s);if(ix<0&&MC&&Number.isInteger(Number(a))&&Number(a)>=1&&Number(a)<=c.length)ix=Number(a)-1;if(ix<0)ix=c.findIndex(x=>{let z=x.trim(),n=z.charCodeAt(0);if(n>=9312&&n<=9321)z=z.slice(1).trim();return z===s;});a=ix>=0?ix+1:a;}else a=String(a??'');return{question:String(v.q||''),choices:c,answer:a,solution:String(v.e||''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(v.figure):v.figure)||null};}});})();
(function(){const K="attach_ae2e9c3f78_j972892b2867191f7";if(typeof CALLS!=='undefined'){if(CALLS[K])return;CALLS[K]=1;}const ID="j972892b2867191f7",FN="function generate(rng) {\n const out = (function generate(rng) {\n\n  const randInt = (min, max) => Math.floor(rng() * (max - min + 1)) + min;\n  const pick = (arr) => arr[Math.floor(rng() * arr.length)];\n  const shuffle = (arr) => {\n    const a = arr.slice();\n    for (let i = a.length - 1; i > 0; i--) {\n      const j = Math.floor(rng() * (i + 1));\n      [a[i], a[j]] = [a[j], a[i]];\n    }\n    return a;\n  };\n  const hasBatchim = (w) => {\n    const s = String(w).trim();\n    if (!s) return false;\n    const ch = s[s.length - 1];\n    if (ch >= '0' && ch <= '9') return '013678'.includes(ch);\n    const code = ch.charCodeAt(0);\n    if (code >= 0xAC00 && code <= 0xD7A3) return (code - 0xAC00) % 28 !== 0;\n    return false;\n  };\n  const josa = (w, a, b) => {\n    const s = String(w).trim();\n    if (a === '으로' && b === '로') {\n      const ch = s[s.length - 1];\n      if (ch >= '0' && ch <= '9') return '178'.includes(ch) ? '로' : ('036'.includes(ch) ? '으로' : '로');\n      const code = ch.charCodeAt(0);\n      if (code >= 0xAC00 && code <= 0xD7A3) {\n        const jong = (code - 0xAC00) % 28;\n        return (jong === 0 || jong === 8) ? '로' : '으로';\n      }\n      return '로';\n    }\n    return hasBatchim(s) ? a : b;\n  };\n  const korNum = (n) => {\n    const d = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];\n    if (n === 0) return '영';\n    if (n === 1000) return '천';\n    const h = Math.floor(n / 100);\n    const t = Math.floor((n % 100) / 10);\n    const o = n % 10;\n    let res = '';\n    if (h > 0) res += (h === 1 ? '백' : d[h] + '백');\n    if (t > 0) res += (t === 1 ? '십' : d[t] + '십');\n    if (o > 0) res += d[o];\n    return res;\n  };\n  const makeMC = (ansStr, distList, fallbackFn) => {\n    const set = new Set([String(ansStr)]);\n    for (const x of distList) {\n      if (set.size >= 5) break;\n      const sx = String(x);\n      if (sx && sx !== String(ansStr)) set.add(sx);\n    }\n    let guard = 0;\n    while (set.size < 5 && guard < 100) {\n      guard++;\n      let fx;\n      if (fallbackFn) { fx = String(fallbackFn(guard)); }\n      else {\n        const s0 = String(ansStr).trim();\n        const mUnit = s0.match(/^(\\d+)(\\s*[가-힣a-zA-Z]+)$/);\n        const mPair = s0.match(/^(\\d+)(,\\s*)(\\d+)$/);\n        const mPairUnit = s0.match(/^(\\d+)([가-힣a-zA-Z]+)(,\\s*)(\\d+)([가-힣a-zA-Z]+)$/);\n        const delta = (guard % 2 === 1 ? 1 : -1) * Math.ceil(guard / 2);\n        if (/^\\d+$/.test(s0)) {\n          const nv = Number(s0) + delta;\n          fx = String(nv > 0 ? nv : Number(s0) + guard + 1);\n        } else if (mUnit) {\n          const nv = Number(mUnit[1]) + delta;\n          fx = (nv > 0 ? nv : Number(mUnit[1]) + guard + 1) + mUnit[2];\n        } else if (mPair) {\n          const n1 = Number(mPair[1]) + (guard <= 4 ? delta : 0);\n          const n2 = Number(mPair[3]) + (guard > 4 ? delta : 1);\n          fx = (n1 >= 0 ? n1 : Number(mPair[1]) + guard) + mPair[2] + (n2 >= 0 ? n2 : Number(mPair[3]) + guard);\n        } else if (mPairUnit) {\n          const n1 = Number(mPairUnit[1]) + delta;\n          fx = (n1 > 0 ? n1 : Number(mPairUnit[1]) + guard) + mPairUnit[2] + mPairUnit[3] + mPairUnit[4] + mPairUnit[5];\n        } else {\n          fx = s0 + ' 외 ' + guard;\n        }\n      }\n      if (fx && !set.has(fx)) set.add(fx);\n    }\n    const c = shuffle(Array.from(set));\n    const a = c.indexOf(String(ansStr)) + 1;\n    return { c, a };\n  };\n\n\n  const isMC = false;\n  const tCnt = randInt(2, 6), sCnt = randInt(1, 4), cCnt = randInt(1, 5);\n  const shapes = [];\n  for (let i=0;i<cCnt;i++) shapes.push({ type: \"circle\", x: 60 + i*50, y: 100, r: 22, color: \"노랑\" });\n  for (let i=0;i<tCnt;i++) shapes.push({ type: \"tri\", x: 60 + i*50, y: 160, size: 30, color: \"초록\" });\n  for (let i=0;i<sCnt;i++) shapes.push({ type: \"rect\", x: 60 + i*50, y: 220, w: 30, h: 30, color: \"파랑\" });\n  const figure = { tool: \"drawShapeCompositeE20H\", input: { mode: \"composite\", shapes } };\n  const target = pick([\"삼각형\", \"사각형\", \"원\"]);\n  const ans = target === \"삼각형\" ? tCnt : (target === \"사각형\" ? sCnt : cCnt);\n  const q = `그림의 모양에서 ${target}${josa(target,'은','는')} 모두 몇 개인지 ${isMC ? '고르세요.' : '구하세요.'}`;\n  const e = `${target}${josa(target,'을','를')} 세어 보면 모두 ${ans}개입니다.`;\n  if (isMC) { const { c, a } = makeMC(`${ans}개`, [`${ans+1}개`, `${ans+2}개`, `${ans-1||7}개`, `${tCnt+sCnt}개`]); return { q, c, a, e, figure }; }\n  return { q, c: [], a: ans, e, figure };\n\n})(rng);\n if (out && out.figure && out.figure.tool === \"drawShapeCompositeE20H\" && out.figure.input && Array.isArray(out.figure.input.shapes)) { const shapes=out.figure.input.shapes.map(s=>s.type===\"tri\"&&!s.pts?{...s,pts:[[s.x,s.y-s.size/2],[s.x-s.size/2,s.y+s.size/2],[s.x+s.size/2,s.y+s.size/2]]}:s); const height=Math.max(190,...shapes.map(s=>s.y+(s.h||s.r||s.size||30)+24)); const width=Math.max(420,...shapes.map(s=>s.x+(s.w||s.r||s.size||30)+24)); out.figure={tool:out.figure.tool,input:{...out.figure.input,shapes,width,height}}; }\n return out;\n}",SH=2536018610,MC="단답"==='\uac1d\uad00\uc2dd';const R=seed=>{let a=((Math.imul(seed>>>0,0x9e3779b1)^SH)>>>0);return()=>{a=(a+0x6d2b79f5)|0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};};REGISTER({types:[{id:ID}],make(id,seed){const v=(new Function('rng','return ('+FN+')(rng)'))(R(seed));const c=Array.isArray(v.c)&&v.c.length?v.c.map(String):null;let a=v.a;if(c){const s=String(a??'').trim(),L=String.fromCharCode(9312,9313,9314,9315,9316,9317,9318,9319,9320,9321);let ix=L.indexOf(s);if(ix<0&&MC&&Number.isInteger(Number(a))&&Number(a)>=1&&Number(a)<=c.length)ix=Number(a)-1;if(ix<0)ix=c.findIndex(x=>{let z=x.trim(),n=z.charCodeAt(0);if(n>=9312&&n<=9321)z=z.slice(1).trim();return z===s;});a=ix>=0?ix+1:a;}else a=String(a??'');return{question:String(v.q||''),choices:c,answer:a,solution:String(v.e||''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(v.figure):v.figure)||null};}});})();
(function(){const K="attach_ae2e9c3f78_j242aa23e1868b741";if(typeof CALLS!=='undefined'){if(CALLS[K])return;CALLS[K]=1;}const ID="j242aa23e1868b741",FN="function generate(rng) {\n const out = (function generate(rng) {\n\n  const randInt = (min, max) => Math.floor(rng() * (max - min + 1)) + min;\n  const pick = (arr) => arr[Math.floor(rng() * arr.length)];\n  const shuffle = (arr) => {\n    const a = arr.slice();\n    for (let i = a.length - 1; i > 0; i--) {\n      const j = Math.floor(rng() * (i + 1));\n      [a[i], a[j]] = [a[j], a[i]];\n    }\n    return a;\n  };\n  const hasBatchim = (w) => {\n    const s = String(w).trim();\n    if (!s) return false;\n    const ch = s[s.length - 1];\n    if (ch >= '0' && ch <= '9') return '013678'.includes(ch);\n    const code = ch.charCodeAt(0);\n    if (code >= 0xAC00 && code <= 0xD7A3) return (code - 0xAC00) % 28 !== 0;\n    return false;\n  };\n  const josa = (w, a, b) => {\n    const s = String(w).trim();\n    if (a === '으로' && b === '로') {\n      const ch = s[s.length - 1];\n      if (ch >= '0' && ch <= '9') return '178'.includes(ch) ? '로' : ('036'.includes(ch) ? '으로' : '로');\n      const code = ch.charCodeAt(0);\n      if (code >= 0xAC00 && code <= 0xD7A3) {\n        const jong = (code - 0xAC00) % 28;\n        return (jong === 0 || jong === 8) ? '로' : '으로';\n      }\n      return '로';\n    }\n    return hasBatchim(s) ? a : b;\n  };\n  const korNum = (n) => {\n    const d = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];\n    if (n === 0) return '영';\n    if (n === 1000) return '천';\n    const h = Math.floor(n / 100);\n    const t = Math.floor((n % 100) / 10);\n    const o = n % 10;\n    let res = '';\n    if (h > 0) res += (h === 1 ? '백' : d[h] + '백');\n    if (t > 0) res += (t === 1 ? '십' : d[t] + '십');\n    if (o > 0) res += d[o];\n    return res;\n  };\n  const makeMC = (ansStr, distList, fallbackFn) => {\n    const set = new Set([String(ansStr)]);\n    for (const x of distList) {\n      if (set.size >= 5) break;\n      const sx = String(x);\n      if (sx && sx !== String(ansStr)) set.add(sx);\n    }\n    let guard = 0;\n    while (set.size < 5 && guard < 100) {\n      guard++;\n      let fx;\n      if (fallbackFn) { fx = String(fallbackFn(guard)); }\n      else {\n        const s0 = String(ansStr).trim();\n        const mUnit = s0.match(/^(\\d+)(\\s*[가-힣a-zA-Z]+)$/);\n        const mPair = s0.match(/^(\\d+)(,\\s*)(\\d+)$/);\n        const mPairUnit = s0.match(/^(\\d+)([가-힣a-zA-Z]+)(,\\s*)(\\d+)([가-힣a-zA-Z]+)$/);\n        const delta = (guard % 2 === 1 ? 1 : -1) * Math.ceil(guard / 2);\n        if (/^\\d+$/.test(s0)) {\n          const nv = Number(s0) + delta;\n          fx = String(nv > 0 ? nv : Number(s0) + guard + 1);\n        } else if (mUnit) {\n          const nv = Number(mUnit[1]) + delta;\n          fx = (nv > 0 ? nv : Number(mUnit[1]) + guard + 1) + mUnit[2];\n        } else if (mPair) {\n          const n1 = Number(mPair[1]) + (guard <= 4 ? delta : 0);\n          const n2 = Number(mPair[3]) + (guard > 4 ? delta : 1);\n          fx = (n1 >= 0 ? n1 : Number(mPair[1]) + guard) + mPair[2] + (n2 >= 0 ? n2 : Number(mPair[3]) + guard);\n        } else if (mPairUnit) {\n          const n1 = Number(mPairUnit[1]) + delta;\n          fx = (n1 > 0 ? n1 : Number(mPairUnit[1]) + guard) + mPairUnit[2] + mPairUnit[3] + mPairUnit[4] + mPairUnit[5];\n        } else {\n          fx = s0 + ' 외 ' + guard;\n        }\n      }\n      if (fx && !set.has(fx)) set.add(fx);\n    }\n    const c = shuffle(Array.from(set));\n    const a = c.indexOf(String(ansStr)) + 1;\n    return { c, a };\n  };\n\n\n  const isMC = true;\n  const tCnt = randInt(2, 6), sCnt = randInt(1, 4), cCnt = randInt(1, 5);\n  const shapes = [];\n  for (let i=0;i<cCnt;i++) shapes.push({ type: \"circle\", x: 60 + i*50, y: 100, r: 22, color: \"노랑\" });\n  for (let i=0;i<tCnt;i++) shapes.push({ type: \"tri\", x: 60 + i*50, y: 160, size: 30, color: \"초록\" });\n  for (let i=0;i<sCnt;i++) shapes.push({ type: \"rect\", x: 60 + i*50, y: 220, w: 30, h: 30, color: \"파랑\" });\n  const figure = { tool: \"drawShapeCompositeE20H\", input: { mode: \"composite\", shapes } };\n  const target = pick([\"삼각형\", \"사각형\", \"원\"]);\n  const ans = target === \"삼각형\" ? tCnt : (target === \"사각형\" ? sCnt : cCnt);\n  const q = `그림의 모양에서 ${target}${josa(target,'은','는')} 모두 몇 개인지 ${isMC ? '고르세요.' : '구하세요.'}`;\n  const e = `${target}${josa(target,'을','를')} 세어 보면 모두 ${ans}개입니다.`;\n  if (isMC) { const { c, a } = makeMC(`${ans}개`, [`${ans+1}개`, `${ans+2}개`, `${ans-1||7}개`, `${tCnt+sCnt}개`]); return { q, c, a, e, figure }; }\n  return { q, c: [], a: ans, e, figure };\n\n})(rng);\n if (out && out.figure && out.figure.tool === \"drawShapeCompositeE20H\" && out.figure.input && Array.isArray(out.figure.input.shapes)) { const shapes=out.figure.input.shapes.map(s=>s.type===\"tri\"&&!s.pts?{...s,pts:[[s.x,s.y-s.size/2],[s.x-s.size/2,s.y+s.size/2],[s.x+s.size/2,s.y+s.size/2]]}:s); const height=Math.max(190,...shapes.map(s=>s.y+(s.h||s.r||s.size||30)+24)); const width=Math.max(420,...shapes.map(s=>s.x+(s.w||s.r||s.size||30)+24)); out.figure={tool:out.figure.tool,input:{...out.figure.input,shapes,width,height}}; }\n return out;\n}",SH=606773822,MC="객관식"==='\uac1d\uad00\uc2dd';const R=seed=>{let a=((Math.imul(seed>>>0,0x9e3779b1)^SH)>>>0);return()=>{a=(a+0x6d2b79f5)|0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};};REGISTER({types:[{id:ID}],make(id,seed){const v=(new Function('rng','return ('+FN+')(rng)'))(R(seed));const c=Array.isArray(v.c)&&v.c.length?v.c.map(String):null;let a=v.a;if(c){const s=String(a??'').trim(),L=String.fromCharCode(9312,9313,9314,9315,9316,9317,9318,9319,9320,9321);let ix=L.indexOf(s);if(ix<0&&MC&&Number.isInteger(Number(a))&&Number(a)>=1&&Number(a)<=c.length)ix=Number(a)-1;if(ix<0)ix=c.findIndex(x=>{let z=x.trim(),n=z.charCodeAt(0);if(n>=9312&&n<=9321)z=z.slice(1).trim();return z===s;});a=ix>=0?ix+1:a;}else a=String(a??'');return{question:String(v.q||''),choices:c,answer:a,solution:String(v.e||''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(v.figure):v.figure)||null};}});})();

})();

})(REGISTER);
