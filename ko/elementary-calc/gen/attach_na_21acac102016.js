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
const P="native_15567dc4b6d18e91b0da",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_21acac102016";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j516a046de0904c77":"j516a046de0904c77","j03aa2e8f69044520":"j03aa2e8f69044520","j8c3a727d2399e0a3":"j8c3a727d2399e0a3","jdce80444633cc356":"jdce80444633cc356","j5d5545406f8c3351":"j5d5545406f8c3351","jec52e62700e39565":"jec52e62700e39565","j01be4698a0038654":"j01be4698a0038654","jd077ac1df1f144af":"jd077ac1df1f144af","jca6fb1884f0ae19b":"jca6fb1884f0ae19b","j8f62eb1d12da92d6":"j8f62eb1d12da92d6","jfd48c53dfa59a0ed":"jfd48c53dfa59a0ed","j5bf2e70db2918fbf":"j5bf2e70db2918fbf","jd3e1fa5a96e1a41d":"jd3e1fa5a96e1a41d","jae4e33a986b475fd":"jae4e33a986b475fd","j2f5645d867d14f32":"j2f5645d867d14f32","jf5d5dea4f7ded352":"jf5d5dea4f7ded352","j56435b584c1570cb":"j56435b584c1570cb","jeb551d2972fe712f":"jeb551d2972fe712f","j854d53c177861cde":"j854d53c177861cde","jffecdbbcb66f65b8":"jffecdbbcb66f65b8","jb0b0b120624430a5":"jb0b0b120624430a5","j48b0c5ce628a6afc":"j48b0c5ce628a6afc","j4995a6d2ec53d0eb":"j4995a6d2ec53d0eb","ja5b6b31986799932":"ja5b6b31986799932","jde8f02bdc664f261":"jde8f02bdc664f261","j2799976f9e6c5a63":"j2799976f9e6c5a63","j2b0057a9c325abdf":"j2b0057a9c325abdf","j7bc1aa925c8bfb18":"j7bc1aa925c8bfb18","jc3081374fa264067":"jc3081374fa264067","j228d06a0da0fd983":"j228d06a0da0fd983","je5c153503803d2f4":"je5c153503803d2f4","ja95a00aa279518bc":"ja95a00aa279518bc","j7217e62115a6b422":"j7217e62115a6b422","j9a3f089d1c4ef448":"j9a3f089d1c4ef448","j998f1f6b6e36eacb":"j998f1f6b6e36eacb","j090bda9434f774b5":"j090bda9434f774b5","j8ccce6ec982351d2":"j8ccce6ec982351d2","j3f928bf4dca4d933":"j3f928bf4dca4d933","j12d95420def39498":"j12d95420def39498","j3d0b5b1559d39cd1":"j3d0b5b1559d39cd1","jcac8d1eccc436e13":"jcac8d1eccc436e13","j6990a924eb84a6b0":"j6990a924eb84a6b0","j218aa52dd0548cc7":"j218aa52dd0548cc7","ja6c4e691c48ba34b":"ja6c4e691c48ba34b","jf42650e9b3a5209c":"jf42650e9b3a5209c","j3231aea3f4fd5658":"j3231aea3f4fd5658","jf76f7b7be6000ab1":"jf76f7b7be6000ab1","jabb8e0377f1c016b":"jabb8e0377f1c016b","j35149a4546e719e4":"j35149a4546e719e4","j69962c3be53b5a83":"j69962c3be53b5a83","j662398b035eb51fb":"j662398b035eb51fb","j395e6c05114c115e":"j395e6c05114c115e","j82be67aeb1ad3607":"j82be67aeb1ad3607","j02fd060b7ec58d40":"j02fd060b7ec58d40","ja8163cc8f18646ce":"ja8163cc8f18646ce","je69fe88ac94aaf0a":"je69fe88ac94aaf0a","jb882dc342502d620":"jb882dc342502d620","j4b386e07b8726be1":"j4b386e07b8726be1","ja18c23b80b029af6":"ja18c23b80b029af6","jae27d704212aff54":"jae27d704212aff54","j0fe78861dc05bea3":"j0fe78861dc05bea3","j90844faa3f35d1ce":"j90844faa3f35d1ce","j5c501bc0f8a7fc1d":"j5c501bc0f8a7fc1d","ja8f0e9a849ac1636":"ja8f0e9a849ac1636","j27ae4d75211a2741":"j27ae4d75211a2741","j26900146beddd095":"j26900146beddd095","j392d66b1f4b1f994":"j392d66b1f4b1f994","jabe299b774bdb4f1":"jabe299b774bdb4f1","je89fcf7aaf4f8e21":"je89fcf7aaf4f8e21","jcbbc2859463ea0fa":"jcbbc2859463ea0fa","j0ede8b95052e9c4c":"j0ede8b95052e9c4c","j0b09ba402cbbd3e8":"j0b09ba402cbbd3e8","j1f257e2cdacb508c":"j1f257e2cdacb508c","jd0109f333f9b2bc7":"jd0109f333f9b2bc7","jfb3f9fc56218430a":"jfb3f9fc56218430a","j664870c4d6a9f1f3":"j664870c4d6a9f1f3","jb30b0d18b3f84467":"jb30b0d18b3f84467","j1ab590714838f3ac":"j1ab590714838f3ac","ja8596f1a019138fd":"ja8596f1a019138fd","jc737dafd9cce10d6":"jc737dafd9cce10d6","jb813bdcd1193da77":"jb813bdcd1193da77","j999dfac074f0a6db":"j999dfac074f0a6db","j77c0b10c1dbb219c":"j77c0b10c1dbb219c","j09c3c5783a237f1f":"j09c3c5783a237f1f","j9caa81091a2daccd":"j9caa81091a2daccd","jd2ce2ae928f8e893":"jd2ce2ae928f8e893","ja257d2570a83c9b8":"ja257d2570a83c9b8","j185d7e58dd8884f2":"j185d7e58dd8884f2","jf019d496cb845946":"jf019d496cb845946","j3a678b403d0ec3ec":"j3a678b403d0ec3ec","j47a2bd3bfad4764c":"j47a2bd3bfad4764c","j111aec4704d8375c":"j111aec4704d8375c"};const TYPES=[{"id":"j516a046de0904c77","lv":3},{"id":"j03aa2e8f69044520","lv":3},{"id":"j8c3a727d2399e0a3","lv":3},{"id":"jdce80444633cc356","lv":2},{"id":"j5d5545406f8c3351","lv":3},{"id":"jec52e62700e39565","lv":2},{"id":"j01be4698a0038654","lv":4},{"id":"jd077ac1df1f144af","lv":4},{"id":"jca6fb1884f0ae19b","lv":3},{"id":"j8f62eb1d12da92d6","lv":3},{"id":"jfd48c53dfa59a0ed","lv":4},{"id":"j5bf2e70db2918fbf","lv":4},{"id":"jd3e1fa5a96e1a41d","lv":3},{"id":"jae4e33a986b475fd","lv":2},{"id":"j2f5645d867d14f32","lv":3},{"id":"jf5d5dea4f7ded352","lv":3},{"id":"j56435b584c1570cb","lv":3},{"id":"jeb551d2972fe712f","lv":3},{"id":"j854d53c177861cde","lv":3},{"id":"jffecdbbcb66f65b8","lv":3},{"id":"jb0b0b120624430a5","lv":2},{"id":"j48b0c5ce628a6afc","lv":2},{"id":"j4995a6d2ec53d0eb","lv":3},{"id":"ja5b6b31986799932","lv":2},{"id":"jde8f02bdc664f261","lv":2},{"id":"j2799976f9e6c5a63","lv":3},{"id":"j2b0057a9c325abdf","lv":2},{"id":"j7bc1aa925c8bfb18","lv":2},{"id":"jc3081374fa264067","lv":3},{"id":"j228d06a0da0fd983","lv":2},{"id":"je5c153503803d2f4","lv":2},{"id":"ja95a00aa279518bc","lv":4},{"id":"j7217e62115a6b422","lv":4},{"id":"j9a3f089d1c4ef448","lv":4},{"id":"j998f1f6b6e36eacb","lv":4},{"id":"j090bda9434f774b5","lv":4},{"id":"j8ccce6ec982351d2","lv":4},{"id":"j3f928bf4dca4d933","lv":1},{"id":"j12d95420def39498","lv":2},{"id":"j3d0b5b1559d39cd1","lv":1},{"id":"jcac8d1eccc436e13","lv":3},{"id":"j6990a924eb84a6b0","lv":4},{"id":"j218aa52dd0548cc7","lv":3},{"id":"ja6c4e691c48ba34b","lv":3},{"id":"jf42650e9b3a5209c","lv":2},{"id":"j3231aea3f4fd5658","lv":2},{"id":"jf76f7b7be6000ab1","lv":2},{"id":"jabb8e0377f1c016b","lv":3},{"id":"j35149a4546e719e4","lv":1},{"id":"j69962c3be53b5a83","lv":1},{"id":"j662398b035eb51fb","lv":1},{"id":"j395e6c05114c115e","lv":3},{"id":"j82be67aeb1ad3607","lv":3},{"id":"j02fd060b7ec58d40","lv":2},{"id":"ja8163cc8f18646ce","lv":2},{"id":"je69fe88ac94aaf0a","lv":2},{"id":"jb882dc342502d620","lv":2},{"id":"j4b386e07b8726be1","lv":2},{"id":"ja18c23b80b029af6","lv":2},{"id":"jae27d704212aff54","lv":2},{"id":"j0fe78861dc05bea3","lv":2},{"id":"j90844faa3f35d1ce","lv":2},{"id":"j5c501bc0f8a7fc1d","lv":2},{"id":"ja8f0e9a849ac1636","lv":2},{"id":"j27ae4d75211a2741","lv":2},{"id":"j26900146beddd095","lv":2},{"id":"j392d66b1f4b1f994","lv":3},{"id":"jabe299b774bdb4f1","lv":3},{"id":"je89fcf7aaf4f8e21","lv":2},{"id":"jcbbc2859463ea0fa","lv":3},{"id":"j0ede8b95052e9c4c","lv":3},{"id":"j0b09ba402cbbd3e8","lv":3},{"id":"j1f257e2cdacb508c","lv":4},{"id":"jd0109f333f9b2bc7","lv":2},{"id":"jfb3f9fc56218430a","lv":3},{"id":"j664870c4d6a9f1f3","lv":2},{"id":"jb30b0d18b3f84467","lv":2},{"id":"j1ab590714838f3ac","lv":2},{"id":"ja8596f1a019138fd","lv":2},{"id":"jc737dafd9cce10d6","lv":3},{"id":"jb813bdcd1193da77","lv":3},{"id":"j999dfac074f0a6db","lv":4},{"id":"j77c0b10c1dbb219c","lv":3},{"id":"j09c3c5783a237f1f","lv":4},{"id":"j9caa81091a2daccd","lv":2},{"id":"jd2ce2ae928f8e893","lv":4},{"id":"ja257d2570a83c9b8","lv":4},{"id":"j185d7e58dd8884f2","lv":4},{"id":"jf019d496cb845946","lv":2},{"id":"j3a678b403d0ec3ec","lv":1},{"id":"j47a2bd3bfad4764c","lv":2},{"id":"j111aec4704d8375c","lv":2}];
REGISTER({unit:"61-06-02",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
