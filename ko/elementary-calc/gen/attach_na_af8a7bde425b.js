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
(()=>{
'use strict';
const P="native_b0ab2a421f97b2e1fe3a",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_af8a7bde425b";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j7fd862878f5b2d57":"j7fd862878f5b2d57","j593e9e3c29c72903":"j593e9e3c29c72903","j62c2de2d56d9b580":"j62c2de2d56d9b580","j8dd347bc454ab376":"j8dd347bc454ab376","je46c7246217fa0a9":"je46c7246217fa0a9","j3c49b37f20a9d065":"j3c49b37f20a9d065","j18d3aff59f91c689":"j18d3aff59f91c689","jd0124c31380a02bd":"jd0124c31380a02bd","je54f2743bb24a8b6":"je54f2743bb24a8b6","j51cbf53b4718d398":"j51cbf53b4718d398","j1b6355510aa6fda8":"j1b6355510aa6fda8","j659b7251f3e4bde9":"j659b7251f3e4bde9","j254a87802de61799":"j254a87802de61799","je506620299ce06d2":"je506620299ce06d2","j23de4594cafe5ec4":"j23de4594cafe5ec4","jed5d8c3417f8de7a":"jed5d8c3417f8de7a","j340298a8fdc94ab4":"j340298a8fdc94ab4","jb0a5005936b5c311":"jb0a5005936b5c311","jf0b643792902ed75":"jf0b643792902ed75","jdde4553b8e35e747":"jdde4553b8e35e747","ja28eb8efdb4cf6b7":"ja28eb8efdb4cf6b7","jfda6a9d0184f28de":"jfda6a9d0184f28de","j604670737583725e":"j604670737583725e","jf237785e3cae4722":"jf237785e3cae4722","j5b49297110440a61":"j5b49297110440a61","j2c4f1d9c366a650b":"j2c4f1d9c366a650b","j4bfd62eee25be74a":"j4bfd62eee25be74a","jbc2b264b6ddf1e46":"jbc2b264b6ddf1e46","jc8232a9b7eb2b848":"jc8232a9b7eb2b848","j66952d432092dffc":"j66952d432092dffc","j8f863b67e60cc071":"j8f863b67e60cc071","jc1c4628784e525ab":"jc1c4628784e525ab","j5942c3bdb2f3869d":"j5942c3bdb2f3869d","j8aab91e8b4adb35c":"j8aab91e8b4adb35c","jb5762762def53436":"jb5762762def53436","jb1c2ba58d3834492":"jb1c2ba58d3834492","jb777c33cd500dd59":"jb777c33cd500dd59","j8b268be866c7ca3b":"j8b268be866c7ca3b","j17e5e307c1a6b3e7":"j17e5e307c1a6b3e7","jf46d0dacc51f3ca1":"jf46d0dacc51f3ca1","j16c182e99831ec5f":"j16c182e99831ec5f","jd59273c559a24548":"jd59273c559a24548","j7aaddf2c07f50cb7":"j7aaddf2c07f50cb7","j6d3176df49641189":"j6d3176df49641189","j87160770974c976a":"j87160770974c976a","jb73cf6014740873e":"jb73cf6014740873e","j9ff85af2e5939f18":"j9ff85af2e5939f18","jf7264c00c2b0409a":"jf7264c00c2b0409a","jd29942cd39ecdc9e":"jd29942cd39ecdc9e","j0b6432e922078144":"j0b6432e922078144","j0691cdadd60df631":"j0691cdadd60df631","j81c2673b760a6010":"j81c2673b760a6010","jbe7c799da59b218a":"jbe7c799da59b218a","jd5b469c71fbcbc9d":"jd5b469c71fbcbc9d","jc0042a86d42f2fe6":"jc0042a86d42f2fe6"};const TYPES=[{"id":"j7fd862878f5b2d57","lv":2},{"id":"j593e9e3c29c72903","lv":4},{"id":"j62c2de2d56d9b580","lv":4},{"id":"j8dd347bc454ab376","lv":4},{"id":"je46c7246217fa0a9","lv":4},{"id":"j3c49b37f20a9d065","lv":4},{"id":"j18d3aff59f91c689","lv":4},{"id":"jd0124c31380a02bd","lv":3},{"id":"je54f2743bb24a8b6","lv":3},{"id":"j51cbf53b4718d398","lv":4},{"id":"j1b6355510aa6fda8","lv":4},{"id":"j659b7251f3e4bde9","lv":4},{"id":"j254a87802de61799","lv":4},{"id":"je506620299ce06d2","lv":4},{"id":"j23de4594cafe5ec4","lv":4},{"id":"jed5d8c3417f8de7a","lv":4},{"id":"j340298a8fdc94ab4","lv":4},{"id":"jb0a5005936b5c311","lv":4},{"id":"jf0b643792902ed75","lv":4},{"id":"jdde4553b8e35e747","lv":4},{"id":"ja28eb8efdb4cf6b7","lv":4},{"id":"jfda6a9d0184f28de","lv":3},{"id":"j604670737583725e","lv":3},{"id":"jf237785e3cae4722","lv":3},{"id":"j5b49297110440a61","lv":3},{"id":"j2c4f1d9c366a650b","lv":3},{"id":"j4bfd62eee25be74a","lv":3},{"id":"jbc2b264b6ddf1e46","lv":4},{"id":"jc8232a9b7eb2b848","lv":4},{"id":"j66952d432092dffc","lv":3},{"id":"j8f863b67e60cc071","lv":4},{"id":"jc1c4628784e525ab","lv":3},{"id":"j5942c3bdb2f3869d","lv":3},{"id":"j8aab91e8b4adb35c","lv":3},{"id":"jb5762762def53436","lv":3},{"id":"jb1c2ba58d3834492","lv":3},{"id":"jb777c33cd500dd59","lv":3},{"id":"j8b268be866c7ca3b","lv":3},{"id":"j17e5e307c1a6b3e7","lv":3},{"id":"jf46d0dacc51f3ca1","lv":3},{"id":"j16c182e99831ec5f","lv":2},{"id":"jd59273c559a24548","lv":4},{"id":"j7aaddf2c07f50cb7","lv":4},{"id":"j6d3176df49641189","lv":4},{"id":"j87160770974c976a","lv":4},{"id":"jb73cf6014740873e","lv":4},{"id":"j9ff85af2e5939f18","lv":2},{"id":"jf7264c00c2b0409a","lv":2},{"id":"jd29942cd39ecdc9e","lv":2},{"id":"j0b6432e922078144","lv":4},{"id":"j0691cdadd60df631","lv":4},{"id":"j81c2673b760a6010","lv":4},{"id":"jbe7c799da59b218a","lv":4},{"id":"jd5b469c71fbcbc9d","lv":4},{"id":"jc0042a86d42f2fe6","lv":4}];
REGISTER({unit:"51-04-04",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
