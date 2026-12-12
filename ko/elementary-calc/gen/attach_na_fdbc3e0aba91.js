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
const P="native_b2b7e195dae185d532f3",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_fdbc3e0aba91";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j794e1ebd78d92567":"j794e1ebd78d92567","j4848acbca8a016fe":"j4848acbca8a016fe","j93ede630bdda8cf5":"j93ede630bdda8cf5","j97f207df3f6bb016":"j97f207df3f6bb016","j2e116852804cb7cd":"j2e116852804cb7cd","j33ba748fb519945a":"j33ba748fb519945a","j9330c87623213846":"j9330c87623213846","j1712c570a844d485":"j1712c570a844d485","j7a1eaf9fae0da2cb":"j7a1eaf9fae0da2cb","j7b5de86de661eeed":"j7b5de86de661eeed","j373f0608af782d16":"j373f0608af782d16","jdd26e4f8fdca3c1e":"jdd26e4f8fdca3c1e","j2fd98b1a6c33de5a":"j2fd98b1a6c33de5a","jb009f82a25251f58":"jb009f82a25251f58","j0605ec5e3c3ea579":"j0605ec5e3c3ea579","j77b68fe91a4d3c09":"j77b68fe91a4d3c09","j9f12ae9d99df0dea":"j9f12ae9d99df0dea","j860a0935f350b6bb":"j860a0935f350b6bb","jcc8656891a807392":"jcc8656891a807392","je5f89d50e582aedd":"je5f89d50e582aedd","j9fdc7a462fb695d8":"j9fdc7a462fb695d8","jae7b3d11d2969768":"jae7b3d11d2969768","j29b69c82b214ece4":"j29b69c82b214ece4","j928e9fc5eff001cc":"j928e9fc5eff001cc","je633bcc5e8fc622b":"je633bcc5e8fc622b","j8fa4eb3ef4171b50":"j8fa4eb3ef4171b50","j2d030c4f5db71bba":"j2d030c4f5db71bba","j939765c66ca57173":"j939765c66ca57173","j9a7efb9a206baca1":"j9a7efb9a206baca1","jd1a7581a4488cc19":"jd1a7581a4488cc19","j5aed1051eff107f1":"j5aed1051eff107f1","jfab43cca0e8be4e0":"jfab43cca0e8be4e0","ja4c8b77bd23746d6":"ja4c8b77bd23746d6","j762e5deaece078bc":"j762e5deaece078bc","je0791a0cf2f2c0cd":"je0791a0cf2f2c0cd","jad6bc88e3143405f":"jad6bc88e3143405f","j4ea406bb7b4f688e":"j4ea406bb7b4f688e","jdfae31726a783387":"jdfae31726a783387","je23982fb9a1cbdfa":"je23982fb9a1cbdfa","j3eaa6484f440d8a5":"j3eaa6484f440d8a5","j7b4b920a234777b3":"j7b4b920a234777b3","j63519ac0e254a952":"j63519ac0e254a952","j86730cc615f06326":"j86730cc615f06326","j23f836eb8e4fd40d":"j23f836eb8e4fd40d","je118c5c3ff020136":"je118c5c3ff020136","je2f1678ad5694205":"je2f1678ad5694205","j7e0e81303d42f66d":"j7e0e81303d42f66d","j02072e72ae59b29a":"j02072e72ae59b29a","j669f8649f18a96d2":"j669f8649f18a96d2","je15226fd728b0432":"je15226fd728b0432","j393ce473e93a4d23":"j393ce473e93a4d23","j331ef878b61c3992":"j331ef878b61c3992","j3b9d5d5353740ae3":"j3b9d5d5353740ae3","j62a3d520b1f1427c":"j62a3d520b1f1427c","jea2b87329fac339c":"jea2b87329fac339c","jbcc49d0f04824426":"jbcc49d0f04824426"};const TYPES=[{"id":"j794e1ebd78d92567","lv":1},{"id":"j4848acbca8a016fe","lv":3},{"id":"j93ede630bdda8cf5","lv":3},{"id":"j97f207df3f6bb016","lv":3},{"id":"j2e116852804cb7cd","lv":1},{"id":"j33ba748fb519945a","lv":1},{"id":"j9330c87623213846","lv":4},{"id":"j1712c570a844d485","lv":3},{"id":"j7a1eaf9fae0da2cb","lv":3},{"id":"j7b5de86de661eeed","lv":4},{"id":"j373f0608af782d16","lv":3},{"id":"jdd26e4f8fdca3c1e","lv":4},{"id":"j2fd98b1a6c33de5a","lv":2},{"id":"jb009f82a25251f58","lv":4},{"id":"j0605ec5e3c3ea579","lv":3},{"id":"j77b68fe91a4d3c09","lv":3},{"id":"j9f12ae9d99df0dea","lv":4},{"id":"j860a0935f350b6bb","lv":4},{"id":"jcc8656891a807392","lv":4},{"id":"je5f89d50e582aedd","lv":4},{"id":"j9fdc7a462fb695d8","lv":4},{"id":"jae7b3d11d2969768","lv":3},{"id":"j29b69c82b214ece4","lv":2},{"id":"j928e9fc5eff001cc","lv":3},{"id":"je633bcc5e8fc622b","lv":4},{"id":"j8fa4eb3ef4171b50","lv":1},{"id":"j2d030c4f5db71bba","lv":4},{"id":"j939765c66ca57173","lv":1},{"id":"j9a7efb9a206baca1","lv":1},{"id":"jd1a7581a4488cc19","lv":1},{"id":"j5aed1051eff107f1","lv":1},{"id":"jfab43cca0e8be4e0","lv":3},{"id":"ja4c8b77bd23746d6","lv":1},{"id":"j762e5deaece078bc","lv":1},{"id":"je0791a0cf2f2c0cd","lv":1},{"id":"jad6bc88e3143405f","lv":1},{"id":"j4ea406bb7b4f688e","lv":1},{"id":"jdfae31726a783387","lv":2},{"id":"je23982fb9a1cbdfa","lv":1},{"id":"j3eaa6484f440d8a5","lv":3},{"id":"j7b4b920a234777b3","lv":3},{"id":"j63519ac0e254a952","lv":4},{"id":"j86730cc615f06326","lv":1},{"id":"j23f836eb8e4fd40d","lv":1},{"id":"je118c5c3ff020136","lv":3},{"id":"je2f1678ad5694205","lv":2},{"id":"j7e0e81303d42f66d","lv":4},{"id":"j02072e72ae59b29a","lv":4},{"id":"j669f8649f18a96d2","lv":3},{"id":"je15226fd728b0432","lv":1},{"id":"j393ce473e93a4d23","lv":1},{"id":"j331ef878b61c3992","lv":2},{"id":"j3b9d5d5353740ae3","lv":1},{"id":"j62a3d520b1f1427c","lv":2},{"id":"jea2b87329fac339c","lv":4},{"id":"jbcc49d0f04824426","lv":1}];
REGISTER({unit:"62-03-01",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
