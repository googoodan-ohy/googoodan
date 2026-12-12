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
    const mod = new RegExp(`(${atom})\\s*\\\\bmod\\s*(${atom})`, 'giu');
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
(()=>{
'use strict';
const P="native_b2b7e195dae185d532f3",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_03127e237316";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j6884bc2d24bc99e9":"j6884bc2d24bc99e9","j19ba44dc12c6a1b5":"j19ba44dc12c6a1b5","jf0927e9aab43b4aa":"jf0927e9aab43b4aa","j0d651966ac04505f":"j0d651966ac04505f","jec01632ca09a964e":"jec01632ca09a964e","j57b974ba6d8542c7":"j57b974ba6d8542c7","j831e5840235254f8":"j831e5840235254f8","j37f4d97fbc345f9a":"j37f4d97fbc345f9a","jb655414d3dfc642c":"jb655414d3dfc642c","j4723d7f9bcf9a2e6":"j4723d7f9bcf9a2e6","j3d069daea113b6d5":"j3d069daea113b6d5","je37a6ee13aae43a0":"je37a6ee13aae43a0","jdf9a334f46c1f664":"jdf9a334f46c1f664","j4b513623cb8d9edd":"j4b513623cb8d9edd","j6b682fdfcf6e63b9":"j6b682fdfcf6e63b9","j87775f1f17d9bc4f":"j87775f1f17d9bc4f","jd19e3fb1ee94fbbc":"jd19e3fb1ee94fbbc","j5a21bf254447993a":"j5a21bf254447993a","jb2de98ca2cf5b1d6":"jb2de98ca2cf5b1d6","jcd55311991603949":"jcd55311991603949","j2b3f432572a4f34f":"j2b3f432572a4f34f","jd907febc37ae027d":"jd907febc37ae027d","jc2024c77f5a3d6d3":"jc2024c77f5a3d6d3","j058d1a98c8dacd0a":"j058d1a98c8dacd0a","j98f1492285ce474f":"j98f1492285ce474f","j7d137c28d1ef20fd":"j7d137c28d1ef20fd","j9b2417ea0668a190":"j9b2417ea0668a190","j55c051a9ff1db8f2":"j55c051a9ff1db8f2","j93f873f6bce9f1c0":"j93f873f6bce9f1c0","j40ec694368e2a6de":"j40ec694368e2a6de","jcb010dfe87019508":"jcb010dfe87019508","j269367a33473fab4":"j269367a33473fab4","j5ecc9d0a2dd36cbf":"j5ecc9d0a2dd36cbf","jefedc65eb0b16b8a":"jefedc65eb0b16b8a","jbf9120c5e3972829":"jbf9120c5e3972829","j34a78fea1378952c":"j34a78fea1378952c","j8b9b40e8edc94a98":"j8b9b40e8edc94a98","j987241830dbcfc57":"j987241830dbcfc57","jbb9f83213b79d764":"jbb9f83213b79d764","j065526cae845308d":"j065526cae845308d","jac40a4dbdec06352":"jac40a4dbdec06352","j1e9e1915ae117ba8":"j1e9e1915ae117ba8","jb257606a7d3b850f":"jb257606a7d3b850f","ja89408faf6333140":"ja89408faf6333140","jc24ef59dfc801fd5":"jc24ef59dfc801fd5","j4259c3fe505a0b5b":"j4259c3fe505a0b5b","j607fd392bbd35fe1":"j607fd392bbd35fe1","j28f2bc0f4958c907":"j28f2bc0f4958c907","j969aa3bf8081e376":"j969aa3bf8081e376","j9fdb5980cb0a36ed":"j9fdb5980cb0a36ed","j93c96febda5c1685":"j93c96febda5c1685","j30b57e15fe50ebb8":"j30b57e15fe50ebb8","jd7f26ae3a56da4a5":"jd7f26ae3a56da4a5","j4114498597e7193b":"j4114498597e7193b","j31f9e06eded6e407":"j31f9e06eded6e407","jeb63591cdc242713":"jeb63591cdc242713","j41c6800b363f59c1":"j41c6800b363f59c1","jd7e0520539e99e85":"jd7e0520539e99e85","j059f2590dd897063":"j059f2590dd897063","j0357bd5fc61212c8":"j0357bd5fc61212c8","j2f9d8c27f919b8a1":"j2f9d8c27f919b8a1","jca3a11676be03a71":"jca3a11676be03a71","j25b6783c755cb732":"j25b6783c755cb732","j4b95c593c967a7e7":"j4b95c593c967a7e7","jb6f19c5808e40a24":"jb6f19c5808e40a24","jfef7568fd6207819":"jfef7568fd6207819","j9319998a73982d75":"j9319998a73982d75","jd29f2e3cf95c00fb":"jd29f2e3cf95c00fb","j72be715dca3a5381":"j72be715dca3a5381","jb6bb85668292a3f0":"jb6bb85668292a3f0","j91a4a4f805a1daba":"j91a4a4f805a1daba","jc70a4f94eb928077":"jc70a4f94eb928077","j5e784c1deca7127d":"j5e784c1deca7127d","jec2863aa8ef7baf9":"jec2863aa8ef7baf9"};const TYPES=[{"id":"j6884bc2d24bc99e9","lv":4},{"id":"j19ba44dc12c6a1b5","lv":3},{"id":"jf0927e9aab43b4aa","lv":3},{"id":"j0d651966ac04505f","lv":3},{"id":"jec01632ca09a964e","lv":3},{"id":"j57b974ba6d8542c7","lv":4},{"id":"j831e5840235254f8","lv":2},{"id":"j37f4d97fbc345f9a","lv":3},{"id":"jb655414d3dfc642c","lv":3},{"id":"j4723d7f9bcf9a2e6","lv":2},{"id":"j3d069daea113b6d5","lv":3},{"id":"je37a6ee13aae43a0","lv":4},{"id":"jdf9a334f46c1f664","lv":4},{"id":"j4b513623cb8d9edd","lv":4},{"id":"j6b682fdfcf6e63b9","lv":3},{"id":"j87775f1f17d9bc4f","lv":3},{"id":"jd19e3fb1ee94fbbc","lv":3},{"id":"j5a21bf254447993a","lv":4},{"id":"jb2de98ca2cf5b1d6","lv":4},{"id":"jcd55311991603949","lv":4},{"id":"j2b3f432572a4f34f","lv":3},{"id":"jd907febc37ae027d","lv":3},{"id":"jc2024c77f5a3d6d3","lv":3},{"id":"j058d1a98c8dacd0a","lv":4},{"id":"j98f1492285ce474f","lv":4},{"id":"j7d137c28d1ef20fd","lv":4},{"id":"j9b2417ea0668a190","lv":4},{"id":"j55c051a9ff1db8f2","lv":4},{"id":"j93f873f6bce9f1c0","lv":4},{"id":"j40ec694368e2a6de","lv":4},{"id":"jcb010dfe87019508","lv":4},{"id":"j269367a33473fab4","lv":4},{"id":"j5ecc9d0a2dd36cbf","lv":4},{"id":"jefedc65eb0b16b8a","lv":4},{"id":"jbf9120c5e3972829","lv":4},{"id":"j34a78fea1378952c","lv":4},{"id":"j8b9b40e8edc94a98","lv":4},{"id":"j987241830dbcfc57","lv":4},{"id":"jbb9f83213b79d764","lv":4},{"id":"j065526cae845308d","lv":4},{"id":"jac40a4dbdec06352","lv":4},{"id":"j1e9e1915ae117ba8","lv":4},{"id":"jb257606a7d3b850f","lv":4},{"id":"ja89408faf6333140","lv":2},{"id":"jc24ef59dfc801fd5","lv":3},{"id":"j4259c3fe505a0b5b","lv":3},{"id":"j607fd392bbd35fe1","lv":3},{"id":"j28f2bc0f4958c907","lv":3},{"id":"j969aa3bf8081e376","lv":3},{"id":"j9fdb5980cb0a36ed","lv":4},{"id":"j93c96febda5c1685","lv":2},{"id":"j30b57e15fe50ebb8","lv":3},{"id":"jd7f26ae3a56da4a5","lv":3},{"id":"j4114498597e7193b","lv":4},{"id":"j31f9e06eded6e407","lv":3},{"id":"jeb63591cdc242713","lv":4},{"id":"j41c6800b363f59c1","lv":2},{"id":"jd7e0520539e99e85","lv":3},{"id":"j059f2590dd897063","lv":3},{"id":"j0357bd5fc61212c8","lv":2},{"id":"j2f9d8c27f919b8a1","lv":3},{"id":"jca3a11676be03a71","lv":4},{"id":"j25b6783c755cb732","lv":4},{"id":"j4b95c593c967a7e7","lv":3},{"id":"jb6f19c5808e40a24","lv":3},{"id":"jfef7568fd6207819","lv":4},{"id":"j9319998a73982d75","lv":3},{"id":"jd29f2e3cf95c00fb","lv":4},{"id":"j72be715dca3a5381","lv":3},{"id":"jb6bb85668292a3f0","lv":3},{"id":"j91a4a4f805a1daba","lv":3},{"id":"jc70a4f94eb928077","lv":4},{"id":"j5e784c1deca7127d","lv":4},{"id":"jec2863aa8ef7baf9","lv":4}];
REGISTER({unit:"62-02-02",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
