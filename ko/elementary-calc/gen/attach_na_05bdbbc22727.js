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
const P="native_743b2f1af4867e620161",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_05bdbbc22727";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j0e02c200617198e4":"j0e02c200617198e4","j892b8daa857502cd":"j892b8daa857502cd","j3450413f2aab3013":"j3450413f2aab3013","jc0737c508b13a53b":"jc0737c508b13a53b","j6d0cb33d7146e9ed":"j6d0cb33d7146e9ed","jaf3fe6c972899aa5":"jaf3fe6c972899aa5","jf7b7820d97fb4bdc":"jf7b7820d97fb4bdc","j695d3e61d3b893ef":"j695d3e61d3b893ef","jc41c8b8d1dc6a0e2":"jc41c8b8d1dc6a0e2","j2c510e69d8ba4225":"j2c510e69d8ba4225","jc3c177dbd769be1e":"jc3c177dbd769be1e","j925a9eb0f265f488":"j925a9eb0f265f488","jf09fb45e2b2b0789":"jf09fb45e2b2b0789","j1184b4149c1419b7":"j1184b4149c1419b7","j828cec65a7665825":"j828cec65a7665825","j3428d9665c017e3c":"j3428d9665c017e3c","j1e5f942a7cc65537":"j1e5f942a7cc65537","j04fc23c2227c7f80":"j04fc23c2227c7f80","j70c7f47403616326":"j70c7f47403616326","j116d87bfe48e7967":"j116d87bfe48e7967","j327ac3b492dc4a49":"j327ac3b492dc4a49","jd4add7d907f06243":"jd4add7d907f06243","je2f13e8a85a3bcde":"je2f13e8a85a3bcde","j31c95c31cd17222a":"j31c95c31cd17222a","j4beb593e2360756e":"j4beb593e2360756e","j30ea58823e7e1a5c":"j30ea58823e7e1a5c","j6f037ceecb310f82":"j6f037ceecb310f82","jfd004518677cf1c9":"jfd004518677cf1c9","j6ffeacd45516f318":"j6ffeacd45516f318","j2b5241928eced814":"j2b5241928eced814","ja6edf432dd52b5ac":"ja6edf432dd52b5ac","jd7c6835dfedb8214":"jd7c6835dfedb8214","jd4877666fa73833a":"jd4877666fa73833a","j2b8c108b79ac1072":"j2b8c108b79ac1072","jbfaca68b09630a9a":"jbfaca68b09630a9a","jf8534285bcc9b909":"jf8534285bcc9b909","j20d641ff716d3676":"j20d641ff716d3676","je5f865d9ff5fdae3":"je5f865d9ff5fdae3","j09d106744ff13ec1":"j09d106744ff13ec1","jc42bd98ba214427b":"jc42bd98ba214427b","jcfe34bb7b7ed153e":"jcfe34bb7b7ed153e","j536807cfc88a5cdb":"j536807cfc88a5cdb","j769ba09d8fc287fb":"j769ba09d8fc287fb","jab51e3cf334b9ee0":"jab51e3cf334b9ee0","jdd8089a9dca7dca2":"jdd8089a9dca7dca2","ja09db4ad228e6c71":"ja09db4ad228e6c71","j8a8d416fb4025da9":"j8a8d416fb4025da9","jbfa7189cfb35129c":"jbfa7189cfb35129c","jee93acd33eb89f20":"jee93acd33eb89f20","j97fcf7065bf86c12":"j97fcf7065bf86c12","j5ab4d186d07163ba":"j5ab4d186d07163ba","j96d6444726b9916b":"j96d6444726b9916b","ja630cb2c9e6dd2f7":"ja630cb2c9e6dd2f7","jd215d138602b69a5":"jd215d138602b69a5","j8d1074ec091887dc":"j8d1074ec091887dc"};const TYPES=[{"id":"j0e02c200617198e4","lv":4},{"id":"j892b8daa857502cd","lv":3},{"id":"j3450413f2aab3013","lv":4},{"id":"jc0737c508b13a53b","lv":4},{"id":"j6d0cb33d7146e9ed","lv":4},{"id":"jaf3fe6c972899aa5","lv":4},{"id":"jf7b7820d97fb4bdc","lv":4},{"id":"j695d3e61d3b893ef","lv":3},{"id":"jc41c8b8d1dc6a0e2","lv":4},{"id":"j2c510e69d8ba4225","lv":4},{"id":"jc3c177dbd769be1e","lv":3},{"id":"j925a9eb0f265f488","lv":4},{"id":"jf09fb45e2b2b0789","lv":3},{"id":"j1184b4149c1419b7","lv":2},{"id":"j828cec65a7665825","lv":3},{"id":"j3428d9665c017e3c","lv":4},{"id":"j1e5f942a7cc65537","lv":4},{"id":"j04fc23c2227c7f80","lv":4},{"id":"j70c7f47403616326","lv":4},{"id":"j116d87bfe48e7967","lv":4},{"id":"j327ac3b492dc4a49","lv":4},{"id":"jd4add7d907f06243","lv":4},{"id":"je2f13e8a85a3bcde","lv":4},{"id":"j31c95c31cd17222a","lv":4},{"id":"j4beb593e2360756e","lv":3},{"id":"j30ea58823e7e1a5c","lv":4},{"id":"j6f037ceecb310f82","lv":4},{"id":"jfd004518677cf1c9","lv":3},{"id":"j6ffeacd45516f318","lv":3},{"id":"j2b5241928eced814","lv":2},{"id":"ja6edf432dd52b5ac","lv":2},{"id":"jd7c6835dfedb8214","lv":2},{"id":"jd4877666fa73833a","lv":4},{"id":"j2b8c108b79ac1072","lv":2},{"id":"jbfaca68b09630a9a","lv":4},{"id":"jf8534285bcc9b909","lv":4},{"id":"j20d641ff716d3676","lv":3},{"id":"je5f865d9ff5fdae3","lv":2},{"id":"j09d106744ff13ec1","lv":4},{"id":"jc42bd98ba214427b","lv":2},{"id":"jcfe34bb7b7ed153e","lv":2},{"id":"j536807cfc88a5cdb","lv":2},{"id":"j769ba09d8fc287fb","lv":2},{"id":"jab51e3cf334b9ee0","lv":4},{"id":"jdd8089a9dca7dca2","lv":3},{"id":"ja09db4ad228e6c71","lv":3},{"id":"j8a8d416fb4025da9","lv":3},{"id":"jbfa7189cfb35129c","lv":3},{"id":"jee93acd33eb89f20","lv":3},{"id":"j97fcf7065bf86c12","lv":4},{"id":"j5ab4d186d07163ba","lv":3},{"id":"j96d6444726b9916b","lv":3},{"id":"ja630cb2c9e6dd2f7","lv":3},{"id":"jd215d138602b69a5","lv":3},{"id":"j8d1074ec091887dc","lv":2}];
REGISTER({unit:"62-05-03",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');if(String(t)==="j892b8daa857502cd"){const ns=[...String(x.q||"").matchAll(/(\d+(?:\.\d+)?)\s*cm/g)].map(m=>Number(m[1]));if(ns.length>=2&&Math.abs(ns[0]-2*ns[1])<1e-8){const ix=(x.c||[]).findIndex(v=>String(v).includes("\uB450 \uC6D0\uC758 \uB113\uC774\uB294 \uAC19\uC2B5\uB2C8\uB2E4"));if(ix>=0)x.a=ix+1;x.e=`\uC6D0 \uAC00\uC758 \uC9C0\uB984\uC740 ${ns[0]} cm\uC774\uACE0 \uC6D0 \uB098\uC758 \uC9C0\uB984\uC740 ${ns[1]}\u00D72=${ns[0]} cm\uC785\uB2C8\uB2E4. \uB530\uB77C\uC11C \uB450 \uC6D0\uC758 \uB113\uC774\uB294 \uAC19\uC2B5\uB2C8\uB2E4. \uC815\uB2F5\uC740 ${String.fromCharCode(9311+Number(x.a))}\uC785\uB2C8\uB2E4.`;}}return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
