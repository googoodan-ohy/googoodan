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
const P="native_7cfb2be28cc423c82d41",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_76d90618b7f6";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j25f9db5b5e815072":"j25f9db5b5e815072","jf7600ea6a2ea20d9":"jf7600ea6a2ea20d9","jf93afbb6535779a2":"jf93afbb6535779a2","je59434428336b754":"je59434428336b754","j09556bb2b1a9e3b2":"j09556bb2b1a9e3b2","jcb7e7232f60a119c":"jcb7e7232f60a119c","jd44905276fc9dd42":"jd44905276fc9dd42","j8c4d338f198f25b2":"j8c4d338f198f25b2","j32956f439fc196d6":"j32956f439fc196d6","j3a3a577dc47e538f":"j3a3a577dc47e538f","j0b4cfa609a8e04f1":"j0b4cfa609a8e04f1","jd18207cfc7f8052a":"jd18207cfc7f8052a","j888930f8db3b2ab7":"j888930f8db3b2ab7","j280b47f4581682fc":"j280b47f4581682fc","j674e868c721fe1d0":"j674e868c721fe1d0","j1ca677596b452d07":"j1ca677596b452d07","jd3c46fe38e4fb7fc":"jd3c46fe38e4fb7fc","j5c2427b0e1e8b526":"j5c2427b0e1e8b526","jccc366caf7a82139":"jccc366caf7a82139","j9118ce2f13bbeab7":"j9118ce2f13bbeab7","j71757392f4852fe5":"j71757392f4852fe5","je54264795a2796f6":"je54264795a2796f6","j3c34c90f3b0cbb46":"j3c34c90f3b0cbb46","jdf4dd3d553918182":"jdf4dd3d553918182","j97a1c44ac9614a61":"j97a1c44ac9614a61","j6824d739054e8c2b":"j6824d739054e8c2b","j5022087d44d48b8b":"j5022087d44d48b8b","jf906f64e6889d915":"jf906f64e6889d915","j2dab6089571fb1ef":"j2dab6089571fb1ef","j6fd704244e799f15":"j6fd704244e799f15","jb52ed1efbc9ffb8c":"jb52ed1efbc9ffb8c","j727f11c3f85df641":"j727f11c3f85df641","jc99db0c544b71846":"jc99db0c544b71846","j6e31f0e0afde524b":"j6e31f0e0afde524b","jc78db7d85d3c81b9":"jc78db7d85d3c81b9","j2d951f1d88a64567":"j2d951f1d88a64567","je11ba5a919b5edc0":"je11ba5a919b5edc0","jea7a46b33a937989":"jea7a46b33a937989","jb88097ff7fafa482":"jb88097ff7fafa482","j5e8c033eacf26a99":"j5e8c033eacf26a99","j130af1b9fb9a104f":"j130af1b9fb9a104f","jf698f394b06e6d49":"jf698f394b06e6d49","jf6da3c7c0f415f0a":"jf6da3c7c0f415f0a","ja38b85f91683412c":"ja38b85f91683412c","j9401cc77cbfe106d":"j9401cc77cbfe106d","j3a4c34843486ec24":"j3a4c34843486ec24","jf07b6f3617f1d764":"jf07b6f3617f1d764","j84eef8e745fe66fc":"j84eef8e745fe66fc","j77ba2ff837c02f81":"j77ba2ff837c02f81","jd56808f94dac8522":"jd56808f94dac8522","j40a9e5dc8b44e2c7":"j40a9e5dc8b44e2c7","jb5a1e2cf5e81bf10":"jb5a1e2cf5e81bf10","j27fba34fdc070e60":"j27fba34fdc070e60","jf3f5caf9080ea854":"jf3f5caf9080ea854","jcce1fa34bec293ff":"jcce1fa34bec293ff","j6fa3b2cef576e351":"j6fa3b2cef576e351","j08d37c09ba1a0710":"j08d37c09ba1a0710","j9d6b4a529a2ac11c":"j9d6b4a529a2ac11c","j163d1da8b5263914":"j163d1da8b5263914","jecbefee7cdd6f00f":"jecbefee7cdd6f00f","jbe7f15f9653e13d6":"jbe7f15f9653e13d6","j49a87315b33dcd27":"j49a87315b33dcd27","j07841d3da7fb2233":"j07841d3da7fb2233","j77ce21ba9357bcf7":"j77ce21ba9357bcf7","jdb0dbaafc9e1fce4":"jdb0dbaafc9e1fce4","jfc4f6620eb313ed7":"jfc4f6620eb313ed7","j8fe1e34c1c214026":"j8fe1e34c1c214026","jcd0c0a7b73c6924d":"jcd0c0a7b73c6924d","jcb7cd2eaf00de2ed":"jcb7cd2eaf00de2ed","je7890a215a7fde2c":"je7890a215a7fde2c","j8565b80b0b0c68d5":"j8565b80b0b0c68d5","jac25ae0193d1403f":"jac25ae0193d1403f","j3fa5bd8e17168652":"j3fa5bd8e17168652","j6941cd44f9eec2f5":"j6941cd44f9eec2f5","j50f97abaa4f9b663":"j50f97abaa4f9b663","jbe5adc02a54ff768":"jbe5adc02a54ff768","j2e636b0ee0b075ee":"j2e636b0ee0b075ee","jfa4dd49e4e8be2b6":"jfa4dd49e4e8be2b6","jb4fd0270d9f396a8":"jb4fd0270d9f396a8","jeac32ac7523570e1":"jeac32ac7523570e1","j037e8fceb3e05012":"j037e8fceb3e05012"};const TYPES=[{"id":"j25f9db5b5e815072","lv":4},{"id":"jf7600ea6a2ea20d9","lv":4},{"id":"jf93afbb6535779a2","lv":3},{"id":"je59434428336b754","lv":4},{"id":"j09556bb2b1a9e3b2","lv":4},{"id":"jcb7e7232f60a119c","lv":4},{"id":"jd44905276fc9dd42","lv":4},{"id":"j8c4d338f198f25b2","lv":4},{"id":"j32956f439fc196d6","lv":4},{"id":"j3a3a577dc47e538f","lv":4},{"id":"j0b4cfa609a8e04f1","lv":4},{"id":"jd18207cfc7f8052a","lv":4},{"id":"j888930f8db3b2ab7","lv":4},{"id":"j280b47f4581682fc","lv":4},{"id":"j674e868c721fe1d0","lv":4},{"id":"j1ca677596b452d07","lv":4},{"id":"jd3c46fe38e4fb7fc","lv":4},{"id":"j5c2427b0e1e8b526","lv":4},{"id":"jccc366caf7a82139","lv":4},{"id":"j9118ce2f13bbeab7","lv":4},{"id":"j71757392f4852fe5","lv":4},{"id":"je54264795a2796f6","lv":4},{"id":"j3c34c90f3b0cbb46","lv":4},{"id":"jdf4dd3d553918182","lv":4},{"id":"j97a1c44ac9614a61","lv":4},{"id":"j6824d739054e8c2b","lv":4},{"id":"j5022087d44d48b8b","lv":4},{"id":"jf906f64e6889d915","lv":4},{"id":"j2dab6089571fb1ef","lv":4},{"id":"j6fd704244e799f15","lv":3},{"id":"jb52ed1efbc9ffb8c","lv":3},{"id":"j727f11c3f85df641","lv":3},{"id":"jc99db0c544b71846","lv":4},{"id":"j6e31f0e0afde524b","lv":4},{"id":"jc78db7d85d3c81b9","lv":4},{"id":"j2d951f1d88a64567","lv":4},{"id":"je11ba5a919b5edc0","lv":4},{"id":"jea7a46b33a937989","lv":3},{"id":"jb88097ff7fafa482","lv":4},{"id":"j5e8c033eacf26a99","lv":4},{"id":"j130af1b9fb9a104f","lv":4},{"id":"jf698f394b06e6d49","lv":3},{"id":"jf6da3c7c0f415f0a","lv":4},{"id":"ja38b85f91683412c","lv":4},{"id":"j9401cc77cbfe106d","lv":4},{"id":"j3a4c34843486ec24","lv":4},{"id":"jf07b6f3617f1d764","lv":4},{"id":"j84eef8e745fe66fc","lv":4},{"id":"j77ba2ff837c02f81","lv":3},{"id":"jd56808f94dac8522","lv":4},{"id":"j40a9e5dc8b44e2c7","lv":4},{"id":"jb5a1e2cf5e81bf10","lv":4},{"id":"j27fba34fdc070e60","lv":2},{"id":"jf3f5caf9080ea854","lv":3},{"id":"jcce1fa34bec293ff","lv":2},{"id":"j6fa3b2cef576e351","lv":3},{"id":"j08d37c09ba1a0710","lv":2},{"id":"j9d6b4a529a2ac11c","lv":3},{"id":"j163d1da8b5263914","lv":4},{"id":"jecbefee7cdd6f00f","lv":4},{"id":"jbe7f15f9653e13d6","lv":2},{"id":"j49a87315b33dcd27","lv":4},{"id":"j07841d3da7fb2233","lv":4},{"id":"j77ce21ba9357bcf7","lv":4},{"id":"jdb0dbaafc9e1fce4","lv":3},{"id":"jfc4f6620eb313ed7","lv":3},{"id":"j8fe1e34c1c214026","lv":4},{"id":"jcd0c0a7b73c6924d","lv":3},{"id":"jcb7cd2eaf00de2ed","lv":4},{"id":"je7890a215a7fde2c","lv":3},{"id":"j8565b80b0b0c68d5","lv":3},{"id":"jac25ae0193d1403f","lv":4},{"id":"j3fa5bd8e17168652","lv":4},{"id":"j6941cd44f9eec2f5","lv":4},{"id":"j50f97abaa4f9b663","lv":3},{"id":"jbe5adc02a54ff768","lv":4},{"id":"j2e636b0ee0b075ee","lv":3},{"id":"jfa4dd49e4e8be2b6","lv":3},{"id":"jb4fd0270d9f396a8","lv":3},{"id":"jeac32ac7523570e1","lv":2},{"id":"j037e8fceb3e05012","lv":4}];
REGISTER({unit:"52-04-03",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
