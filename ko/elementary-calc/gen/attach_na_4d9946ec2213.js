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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_4d9946ec2213";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j8865becedb55ca9c":"j8865becedb55ca9c","j5a35fe6ec939bf19":"j5a35fe6ec939bf19","j5ad2d0f8de691555":"j5ad2d0f8de691555","j126a3399cd5764f1":"j126a3399cd5764f1","jc255458a0f3c66df":"jc255458a0f3c66df","jc945ef49360b1177":"jc945ef49360b1177","j71687cfbcf8f1d19":"j71687cfbcf8f1d19","j48a921ebd18256fd":"j48a921ebd18256fd","jad856cb9798d6982":"jad856cb9798d6982","j697375ba70580b3b":"j697375ba70580b3b","j222ef1841ac23636":"j222ef1841ac23636","jafcf413216da89be":"jafcf413216da89be","je36df69cf316adef":"je36df69cf316adef","j3b72445a5355f4a3":"j3b72445a5355f4a3","j6bfc74a37b692ec3":"j6bfc74a37b692ec3","j3ecc6c554279ce71":"j3ecc6c554279ce71","ja41db317657b808d":"ja41db317657b808d","ja8dfa3904721718d":"ja8dfa3904721718d","j8fe59ad3e5b57cfb":"j8fe59ad3e5b57cfb","j83a5e09f2fe1c979":"j83a5e09f2fe1c979","j4936203fb91977bf":"j4936203fb91977bf","j200e0c513e699e08":"j200e0c513e699e08","j1845255c55900105":"j1845255c55900105","jed772be7b1c011a9":"jed772be7b1c011a9","j5689095d4ba36405":"j5689095d4ba36405","jeb2cbfb1f6d7a382":"jeb2cbfb1f6d7a382","j7c85cb4d97a14b3c":"j7c85cb4d97a14b3c","j48b61b3983bba19e":"j48b61b3983bba19e","jccd8941a5f599fa5":"jccd8941a5f599fa5","j844a49448ff3188b":"j844a49448ff3188b","je999f06cd76a8bde":"je999f06cd76a8bde","j5bd7d9f9a0fc61df":"j5bd7d9f9a0fc61df","je59670aa11c2bc98":"je59670aa11c2bc98","j7429ea5f96fffc53":"j7429ea5f96fffc53","j01935a3a4d801da2":"j01935a3a4d801da2","jcaab5479a4a2da3d":"jcaab5479a4a2da3d","jf0767361bb7e8692":"jf0767361bb7e8692","j121db351c0615b5d":"j121db351c0615b5d","jcae690bdf5782a54":"jcae690bdf5782a54","jd3dae88a1e5886e9":"jd3dae88a1e5886e9","ja336725c7e8ffdec":"ja336725c7e8ffdec","jcea78ed30be4b9dc":"jcea78ed30be4b9dc","je1b8f8157571b80c":"je1b8f8157571b80c","je0ffe6c034a940a0":"je0ffe6c034a940a0","j5f3dac60951e2324":"j5f3dac60951e2324","jc177a6699dd66d42":"jc177a6699dd66d42","j454f570b3d4ccb9f":"j454f570b3d4ccb9f","j58dcce56319bd848":"j58dcce56319bd848","j391d3581c34071c8":"j391d3581c34071c8","j0693c7c288ae37df":"j0693c7c288ae37df","j15e525ca21f06990":"j15e525ca21f06990","j99c426a6090ba4ec":"j99c426a6090ba4ec","j9493cbf4655b8a59":"j9493cbf4655b8a59","j8fdab2687be0def6":"j8fdab2687be0def6","j16c57afa1fe8d5aa":"j16c57afa1fe8d5aa","jb4697e1d9ca4fa9a":"jb4697e1d9ca4fa9a","jb058c271b0f4963e":"jb058c271b0f4963e","j53b53c26b89aee38":"j53b53c26b89aee38","jba6178d7a62bd552":"jba6178d7a62bd552","jbf739a7955962426":"jbf739a7955962426","ja7209368626eae43":"ja7209368626eae43","j6da9cf58139ada0e":"j6da9cf58139ada0e","jf4b47ff9bb07b819":"jf4b47ff9bb07b819","j2d3657333b319c21":"j2d3657333b319c21","j7ea44f93f7bbd492":"j7ea44f93f7bbd492","j31052201aedcfc9b":"j31052201aedcfc9b","j1b31871ac47ed348":"j1b31871ac47ed348","j4e64965904e9c973":"j4e64965904e9c973","j437fd2296074c2f4":"j437fd2296074c2f4","jc55cc099baf39549":"jc55cc099baf39549"};const TYPES=[{"id":"j8865becedb55ca9c","lv":1},{"id":"j5a35fe6ec939bf19","lv":4},{"id":"j5ad2d0f8de691555","lv":3},{"id":"j126a3399cd5764f1","lv":3},{"id":"jc255458a0f3c66df","lv":4},{"id":"jc945ef49360b1177","lv":4},{"id":"j71687cfbcf8f1d19","lv":4},{"id":"j48a921ebd18256fd","lv":3},{"id":"jad856cb9798d6982","lv":4},{"id":"j697375ba70580b3b","lv":4},{"id":"j222ef1841ac23636","lv":4},{"id":"jafcf413216da89be","lv":2},{"id":"je36df69cf316adef","lv":3},{"id":"j3b72445a5355f4a3","lv":3},{"id":"j6bfc74a37b692ec3","lv":3},{"id":"j3ecc6c554279ce71","lv":3},{"id":"ja41db317657b808d","lv":3},{"id":"ja8dfa3904721718d","lv":4},{"id":"j8fe59ad3e5b57cfb","lv":4},{"id":"j83a5e09f2fe1c979","lv":2},{"id":"j4936203fb91977bf","lv":4},{"id":"j200e0c513e699e08","lv":3},{"id":"j1845255c55900105","lv":4},{"id":"jed772be7b1c011a9","lv":4},{"id":"j5689095d4ba36405","lv":4},{"id":"jeb2cbfb1f6d7a382","lv":4},{"id":"j7c85cb4d97a14b3c","lv":2},{"id":"j48b61b3983bba19e","lv":4},{"id":"jccd8941a5f599fa5","lv":2},{"id":"j844a49448ff3188b","lv":3},{"id":"je999f06cd76a8bde","lv":3},{"id":"j5bd7d9f9a0fc61df","lv":4},{"id":"je59670aa11c2bc98","lv":3},{"id":"j7429ea5f96fffc53","lv":3},{"id":"j01935a3a4d801da2","lv":4},{"id":"jcaab5479a4a2da3d","lv":4},{"id":"jf0767361bb7e8692","lv":4},{"id":"j121db351c0615b5d","lv":4},{"id":"jcae690bdf5782a54","lv":4},{"id":"jd3dae88a1e5886e9","lv":1},{"id":"ja336725c7e8ffdec","lv":2},{"id":"jcea78ed30be4b9dc","lv":3},{"id":"je1b8f8157571b80c","lv":2},{"id":"je0ffe6c034a940a0","lv":2},{"id":"j5f3dac60951e2324","lv":2},{"id":"jc177a6699dd66d42","lv":1},{"id":"j454f570b3d4ccb9f","lv":2},{"id":"j58dcce56319bd848","lv":2},{"id":"j391d3581c34071c8","lv":2},{"id":"j0693c7c288ae37df","lv":3},{"id":"j15e525ca21f06990","lv":3},{"id":"j99c426a6090ba4ec","lv":2},{"id":"j9493cbf4655b8a59","lv":1},{"id":"j8fdab2687be0def6","lv":4},{"id":"j16c57afa1fe8d5aa","lv":3},{"id":"jb4697e1d9ca4fa9a","lv":2},{"id":"jb058c271b0f4963e","lv":2},{"id":"j53b53c26b89aee38","lv":4},{"id":"jba6178d7a62bd552","lv":2},{"id":"jbf739a7955962426","lv":1},{"id":"ja7209368626eae43","lv":3},{"id":"j6da9cf58139ada0e","lv":1},{"id":"jf4b47ff9bb07b819","lv":1},{"id":"j2d3657333b319c21","lv":1},{"id":"j7ea44f93f7bbd492","lv":1},{"id":"j31052201aedcfc9b","lv":1},{"id":"j1b31871ac47ed348","lv":1},{"id":"j4e64965904e9c973","lv":1},{"id":"j437fd2296074c2f4","lv":4},{"id":"jc55cc099baf39549","lv":3}];
REGISTER({unit:"51-04-01",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
