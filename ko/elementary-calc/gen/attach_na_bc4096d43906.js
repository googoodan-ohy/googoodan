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
const P="native_740f7fee9aa67d5f286a",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_bc4096d43906";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"ja7cc9d8c3a5aff38":"ja7cc9d8c3a5aff38","jd320a36e6f627036":"jd320a36e6f627036","j94e424473fdb44ab":"j94e424473fdb44ab","j44f99458a57e8eff":"j44f99458a57e8eff","jae211ec5e9259a0b":"jae211ec5e9259a0b","jf08a08fe12b52a49":"jf08a08fe12b52a49","j99fbc9e4bd340a96":"j99fbc9e4bd340a96","jeef7f3f582c6a786":"jeef7f3f582c6a786","j602d73b975496317":"j602d73b975496317","jf773d52f58066f18":"jf773d52f58066f18","j3672f0889d22673d":"j3672f0889d22673d","j2b416c05f0db2118":"j2b416c05f0db2118","jbabbb1ead607921a":"jbabbb1ead607921a","j37cabacd2f2c0c65":"j37cabacd2f2c0c65","j8271b1d2a8d13b6f":"j8271b1d2a8d13b6f","j1e7de1b794ace46a":"j1e7de1b794ace46a","jc2aae5e2423531ab":"jc2aae5e2423531ab","jfbbc5076f1cb003d":"jfbbc5076f1cb003d","j62950675ffb9137e":"j62950675ffb9137e","jf94ac6a018b5ac9a":"jf94ac6a018b5ac9a","j03ae5aeca4b6a055":"j03ae5aeca4b6a055","j94a528060c5a6f39":"j94a528060c5a6f39","j1e723971207d537d":"j1e723971207d537d","jc3eed85bbf21d802":"jc3eed85bbf21d802","je93ccc568c3636a9":"je93ccc568c3636a9","j95a82036678158d6":"j95a82036678158d6","jde5a898e0155914e":"jde5a898e0155914e","j1dfd0c25ef58c969":"j1dfd0c25ef58c969","j9b17479271053fe8":"j9b17479271053fe8","jfb328bfedb7112ed":"jfb328bfedb7112ed","jf212651f5c313157":"jf212651f5c313157","j3783942a9607a968":"j3783942a9607a968","j385c1bf575a9ff24":"j385c1bf575a9ff24","j31bdedcfd706694c":"j31bdedcfd706694c","j3ea97b80bc977e7e":"j3ea97b80bc977e7e","je47e479bacd9c7c6":"je47e479bacd9c7c6","jb5d6f63589a937bf":"jb5d6f63589a937bf","j06069c4f43c40ca5":"j06069c4f43c40ca5","jf8b7d9f7797ff403":"jf8b7d9f7797ff403","j0d45432d5c8039b8":"j0d45432d5c8039b8","j90526a60947a50df":"j90526a60947a50df","j318e89e3bad96b7d":"j318e89e3bad96b7d","j9a6cdcc2a63be748":"j9a6cdcc2a63be748","j887df67d0beb44aa":"j887df67d0beb44aa","jc4a1505d9be36f87":"jc4a1505d9be36f87","j1c88562d41aa3042":"j1c88562d41aa3042","jdde1665fd7e92d85":"jdde1665fd7e92d85","j14b1eb9c54b9fa6e":"j14b1eb9c54b9fa6e","j93a6c47923c79ea2":"j93a6c47923c79ea2","ja539fe78af8f2b06":"ja539fe78af8f2b06","je30cae9da3a40f98":"je30cae9da3a40f98","j0133786dcdaa0bfc":"j0133786dcdaa0bfc","ja4ef75ea512520a5":"ja4ef75ea512520a5","j3048ec27f7798bff":"j3048ec27f7798bff","j51f8f5c53a75c52d":"j51f8f5c53a75c52d","j247c0b4b7282ab9b":"j247c0b4b7282ab9b"};const TYPES=[{"id":"ja7cc9d8c3a5aff38","lv":3},{"id":"jd320a36e6f627036","lv":3},{"id":"j94e424473fdb44ab","lv":3},{"id":"j44f99458a57e8eff","lv":4},{"id":"jae211ec5e9259a0b","lv":3},{"id":"jf08a08fe12b52a49","lv":3},{"id":"j99fbc9e4bd340a96","lv":4},{"id":"jeef7f3f582c6a786","lv":3},{"id":"j602d73b975496317","lv":3},{"id":"jf773d52f58066f18","lv":3},{"id":"j3672f0889d22673d","lv":4},{"id":"j2b416c05f0db2118","lv":4},{"id":"jbabbb1ead607921a","lv":4},{"id":"j37cabacd2f2c0c65","lv":4},{"id":"j8271b1d2a8d13b6f","lv":4},{"id":"j1e7de1b794ace46a","lv":2},{"id":"jc2aae5e2423531ab","lv":4},{"id":"jfbbc5076f1cb003d","lv":4},{"id":"j62950675ffb9137e","lv":1},{"id":"jf94ac6a018b5ac9a","lv":2},{"id":"j03ae5aeca4b6a055","lv":4},{"id":"j94a528060c5a6f39","lv":3},{"id":"j1e723971207d537d","lv":2},{"id":"jc3eed85bbf21d802","lv":2},{"id":"je93ccc568c3636a9","lv":2},{"id":"j95a82036678158d6","lv":2},{"id":"jde5a898e0155914e","lv":1},{"id":"j1dfd0c25ef58c969","lv":1},{"id":"j9b17479271053fe8","lv":3},{"id":"jfb328bfedb7112ed","lv":4},{"id":"jf212651f5c313157","lv":3},{"id":"j3783942a9607a968","lv":4},{"id":"j385c1bf575a9ff24","lv":4},{"id":"j31bdedcfd706694c","lv":1},{"id":"j3ea97b80bc977e7e","lv":4},{"id":"je47e479bacd9c7c6","lv":1},{"id":"jb5d6f63589a937bf","lv":1},{"id":"j06069c4f43c40ca5","lv":3},{"id":"jf8b7d9f7797ff403","lv":2},{"id":"j0d45432d5c8039b8","lv":2},{"id":"j90526a60947a50df","lv":1},{"id":"j318e89e3bad96b7d","lv":2},{"id":"j9a6cdcc2a63be748","lv":1},{"id":"j887df67d0beb44aa","lv":3},{"id":"jc4a1505d9be36f87","lv":2},{"id":"j1c88562d41aa3042","lv":2},{"id":"jdde1665fd7e92d85","lv":1},{"id":"j14b1eb9c54b9fa6e","lv":1},{"id":"j93a6c47923c79ea2","lv":1},{"id":"ja539fe78af8f2b06","lv":1},{"id":"je30cae9da3a40f98","lv":4},{"id":"j0133786dcdaa0bfc","lv":4},{"id":"ja4ef75ea512520a5","lv":4},{"id":"j3048ec27f7798bff","lv":2},{"id":"j51f8f5c53a75c52d","lv":2},{"id":"j247c0b4b7282ab9b","lv":2}];
REGISTER({unit:"52-03-03",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
