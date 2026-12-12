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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_45a1746c90ef";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"jd383bff337e0ce1f":"jd383bff337e0ce1f","jf46b4530fe84504d":"jf46b4530fe84504d","j3532a933b2e69fc5":"j3532a933b2e69fc5","j6ba0ad15ba27f198":"j6ba0ad15ba27f198","j36e6d9c52c6efed3":"j36e6d9c52c6efed3","je0e10044fae72d17":"je0e10044fae72d17","jfa4f3e76550b54e7":"jfa4f3e76550b54e7","jc6d463047d780e9a":"jc6d463047d780e9a","j4e38202ee29eb963":"j4e38202ee29eb963","j3198a389d932108f":"j3198a389d932108f","ja0b613c822af0a09":"ja0b613c822af0a09","j97cfbe2ea5253438":"j97cfbe2ea5253438","j3ec8fc6ddecd3792":"j3ec8fc6ddecd3792","jfd0775944c18a902":"jfd0775944c18a902","j1b7df2e55dfbbea7":"j1b7df2e55dfbbea7","j32239f098540f336":"j32239f098540f336","j97f10b082f8380dc":"j97f10b082f8380dc","jd076fdbf6420cd8d":"jd076fdbf6420cd8d","j3db42bd9704e20d5":"j3db42bd9704e20d5","j66309aec9a3a1122":"j66309aec9a3a1122","jf58df52cf0571afe":"jf58df52cf0571afe","j69b5d68e803a3cd5":"j69b5d68e803a3cd5","jc8c4a64345335bf4":"jc8c4a64345335bf4","jcd596c34ac4954ff":"jcd596c34ac4954ff","j68339c87341ff0cb":"j68339c87341ff0cb","j8553261efd11df93":"j8553261efd11df93","j2d289563042d7e9d":"j2d289563042d7e9d","j57dd28e94f5b6ab7":"j57dd28e94f5b6ab7","jb2e3c44421c9ba6f":"jb2e3c44421c9ba6f","j2dee1246e4311f09":"j2dee1246e4311f09","jdbba4071c0547243":"jdbba4071c0547243","j9831094a7cfde2a6":"j9831094a7cfde2a6","j68ee38093a6806b8":"j68ee38093a6806b8","jde39ed02f2fbb89d":"jde39ed02f2fbb89d","j5ac35a6217a4a87b":"j5ac35a6217a4a87b","jdb64806d5d318d63":"jdb64806d5d318d63","j5e3c6c8c3cdd2fbc":"j5e3c6c8c3cdd2fbc","j3db221097cab8f8a":"j3db221097cab8f8a","j9b64351143ddde5a":"j9b64351143ddde5a","j6e23b3dc198d920a":"j6e23b3dc198d920a","j56f4990f714b864c":"j56f4990f714b864c","ja782d6b39746f31e":"ja782d6b39746f31e","j955ab6c63ffba1c1":"j955ab6c63ffba1c1","jbef22e3040363e90":"jbef22e3040363e90","jb4b6877dffcf806a":"jb4b6877dffcf806a","j164e8779bf7dd6f6":"j164e8779bf7dd6f6","j04e52308b989530b":"j04e52308b989530b","j93ff5541e0c31c25":"j93ff5541e0c31c25","j8559ab3d18bb45f7":"j8559ab3d18bb45f7","j410c7e0ec7d14801":"j410c7e0ec7d14801","j36e89408c0399c46":"j36e89408c0399c46","j1deb5c0002d4bd76":"j1deb5c0002d4bd76","j723b8275850de121":"j723b8275850de121","j5130fc71baacfdd9":"j5130fc71baacfdd9","ja0ac7b709a1b41a5":"ja0ac7b709a1b41a5","j379283ab16c673af":"j379283ab16c673af","jfce4e41c010f15f0":"jfce4e41c010f15f0","jb09f28f5bfeb2021":"jb09f28f5bfeb2021","j287bc8d2ce496252":"j287bc8d2ce496252","j4da115b5e9be9764":"j4da115b5e9be9764","j55a793ba38a32332":"j55a793ba38a32332","j014a8245ef01adf8":"j014a8245ef01adf8","j6290cd0ecb576042":"j6290cd0ecb576042","jc1951dc7eb14dc78":"jc1951dc7eb14dc78","j8fca95c92ba9d4dd":"j8fca95c92ba9d4dd","j9cbe5342e4f61317":"j9cbe5342e4f61317","jaed526b16358dd96":"jaed526b16358dd96","j5189fc9c306bf956":"j5189fc9c306bf956","jaec16352d1e51708":"jaec16352d1e51708","j72a80fc888a339f0":"j72a80fc888a339f0","j426c10cba55d07b5":"j426c10cba55d07b5","j4125de0c507b44ef":"j4125de0c507b44ef","jeeea1745e49c05a2":"jeeea1745e49c05a2","je48b111448e933fb":"je48b111448e933fb","j36e184cef27e8271":"j36e184cef27e8271","jb8b4208f45d11cd3":"jb8b4208f45d11cd3","j8e2368346d77e00d":"j8e2368346d77e00d","j3c57584658895c1a":"j3c57584658895c1a","jd0782179eeaaff26":"jd0782179eeaaff26","j3e8442d058b3d3db":"j3e8442d058b3d3db","j788581cf146048cd":"j788581cf146048cd","jfb01547d753f35d7":"jfb01547d753f35d7","jfaf713464b5a3135":"jfaf713464b5a3135","j1c353b19163e122e":"j1c353b19163e122e","j3691e18c9c200a41":"j3691e18c9c200a41","j72295d7462850cd1":"j72295d7462850cd1","j00c76b7d9bc8e54f":"j00c76b7d9bc8e54f","j28ecaf7e09366427":"j28ecaf7e09366427","j84efd47ea607a967":"j84efd47ea607a967","j31c2517a60f39410":"j31c2517a60f39410","j1f1f2f568d5b3fcb":"j1f1f2f568d5b3fcb","j3481f5a625aa5bbd":"j3481f5a625aa5bbd","j654145b8b9bcd9e9":"j654145b8b9bcd9e9","j64d47ced2c0cf273":"j64d47ced2c0cf273","j5e58de4e9eb2746d":"j5e58de4e9eb2746d","jde2630c5d6ea8715":"jde2630c5d6ea8715","jad47a9afc534feeb":"jad47a9afc534feeb","jd55b83e63206a800":"jd55b83e63206a800","j04cd3a7d26eaa30f":"j04cd3a7d26eaa30f","j67f0cc67d6824fc7":"j67f0cc67d6824fc7","j31a61f0498bb7e52":"j31a61f0498bb7e52","j197f0d98087500c7":"j197f0d98087500c7","j95a2b936b1860824":"j95a2b936b1860824","j115471d0e3dcede1":"j115471d0e3dcede1","j91aca032e5028bd4":"j91aca032e5028bd4","je26be2ea984b7903":"je26be2ea984b7903","j64514f54cab24ef0":"j64514f54cab24ef0","jeb0d3200708ccf69":"jeb0d3200708ccf69","jf701be863a166be8":"jf701be863a166be8","jd7c023106a8e8259":"jd7c023106a8e8259","jf46006552612c126":"jf46006552612c126","j499eb85d170ea102":"j499eb85d170ea102","jff4a16179041da10":"jff4a16179041da10"};const TYPES=[{"id":"jd383bff337e0ce1f","lv":3},{"id":"jf46b4530fe84504d","lv":2},{"id":"j3532a933b2e69fc5","lv":3},{"id":"j6ba0ad15ba27f198","lv":2},{"id":"j36e6d9c52c6efed3","lv":2},{"id":"je0e10044fae72d17","lv":4},{"id":"jfa4f3e76550b54e7","lv":3},{"id":"jc6d463047d780e9a","lv":4},{"id":"j4e38202ee29eb963","lv":4},{"id":"j3198a389d932108f","lv":3},{"id":"ja0b613c822af0a09","lv":4},{"id":"j97cfbe2ea5253438","lv":4},{"id":"j3ec8fc6ddecd3792","lv":4},{"id":"jfd0775944c18a902","lv":4},{"id":"j1b7df2e55dfbbea7","lv":4},{"id":"j32239f098540f336","lv":3},{"id":"j97f10b082f8380dc","lv":4},{"id":"jd076fdbf6420cd8d","lv":4},{"id":"j3db42bd9704e20d5","lv":3},{"id":"j66309aec9a3a1122","lv":3},{"id":"jf58df52cf0571afe","lv":4},{"id":"j69b5d68e803a3cd5","lv":2},{"id":"jc8c4a64345335bf4","lv":1},{"id":"jcd596c34ac4954ff","lv":1},{"id":"j68339c87341ff0cb","lv":1},{"id":"j8553261efd11df93","lv":1},{"id":"j2d289563042d7e9d","lv":1},{"id":"j57dd28e94f5b6ab7","lv":1},{"id":"jb2e3c44421c9ba6f","lv":3},{"id":"j2dee1246e4311f09","lv":4},{"id":"jdbba4071c0547243","lv":4},{"id":"j9831094a7cfde2a6","lv":3},{"id":"j68ee38093a6806b8","lv":4},{"id":"jde39ed02f2fbb89d","lv":4},{"id":"j5ac35a6217a4a87b","lv":4},{"id":"jdb64806d5d318d63","lv":4},{"id":"j5e3c6c8c3cdd2fbc","lv":4},{"id":"j3db221097cab8f8a","lv":4},{"id":"j9b64351143ddde5a","lv":4},{"id":"j6e23b3dc198d920a","lv":4},{"id":"j56f4990f714b864c","lv":4},{"id":"ja782d6b39746f31e","lv":4},{"id":"j955ab6c63ffba1c1","lv":4},{"id":"jbef22e3040363e90","lv":4},{"id":"jb4b6877dffcf806a","lv":3},{"id":"j164e8779bf7dd6f6","lv":4},{"id":"j04e52308b989530b","lv":4},{"id":"j93ff5541e0c31c25","lv":4},{"id":"j8559ab3d18bb45f7","lv":4},{"id":"j410c7e0ec7d14801","lv":3},{"id":"j36e89408c0399c46","lv":4},{"id":"j1deb5c0002d4bd76","lv":4},{"id":"j723b8275850de121","lv":4},{"id":"j5130fc71baacfdd9","lv":2},{"id":"ja0ac7b709a1b41a5","lv":2},{"id":"j379283ab16c673af","lv":4},{"id":"jfce4e41c010f15f0","lv":1},{"id":"jb09f28f5bfeb2021","lv":1},{"id":"j287bc8d2ce496252","lv":1},{"id":"j4da115b5e9be9764","lv":1},{"id":"j55a793ba38a32332","lv":2},{"id":"j014a8245ef01adf8","lv":1},{"id":"j6290cd0ecb576042","lv":1},{"id":"jc1951dc7eb14dc78","lv":3},{"id":"j8fca95c92ba9d4dd","lv":3},{"id":"j9cbe5342e4f61317","lv":3},{"id":"jaed526b16358dd96","lv":3},{"id":"j5189fc9c306bf956","lv":2},{"id":"jaec16352d1e51708","lv":3},{"id":"j72a80fc888a339f0","lv":3},{"id":"j426c10cba55d07b5","lv":4},{"id":"j4125de0c507b44ef","lv":4},{"id":"jeeea1745e49c05a2","lv":3},{"id":"je48b111448e933fb","lv":4},{"id":"j36e184cef27e8271","lv":3},{"id":"jb8b4208f45d11cd3","lv":3},{"id":"j8e2368346d77e00d","lv":4},{"id":"j3c57584658895c1a","lv":2},{"id":"jd0782179eeaaff26","lv":3},{"id":"j3e8442d058b3d3db","lv":3},{"id":"j788581cf146048cd","lv":3},{"id":"jfb01547d753f35d7","lv":2},{"id":"jfaf713464b5a3135","lv":3},{"id":"j1c353b19163e122e","lv":3},{"id":"j3691e18c9c200a41","lv":2},{"id":"j72295d7462850cd1","lv":2},{"id":"j00c76b7d9bc8e54f","lv":2},{"id":"j28ecaf7e09366427","lv":2},{"id":"j84efd47ea607a967","lv":3},{"id":"j31c2517a60f39410","lv":4},{"id":"j1f1f2f568d5b3fcb","lv":3},{"id":"j3481f5a625aa5bbd","lv":2},{"id":"j654145b8b9bcd9e9","lv":3},{"id":"j64d47ced2c0cf273","lv":4},{"id":"j5e58de4e9eb2746d","lv":2},{"id":"jde2630c5d6ea8715","lv":3},{"id":"jad47a9afc534feeb","lv":3},{"id":"jd55b83e63206a800","lv":2},{"id":"j04cd3a7d26eaa30f","lv":3},{"id":"j67f0cc67d6824fc7","lv":3},{"id":"j31a61f0498bb7e52","lv":3},{"id":"j197f0d98087500c7","lv":3},{"id":"j95a2b936b1860824","lv":4},{"id":"j115471d0e3dcede1","lv":3},{"id":"j91aca032e5028bd4","lv":3},{"id":"je26be2ea984b7903","lv":3},{"id":"j64514f54cab24ef0","lv":3},{"id":"jeb0d3200708ccf69","lv":2},{"id":"jf701be863a166be8","lv":2},{"id":"jd7c023106a8e8259","lv":4},{"id":"jf46006552612c126","lv":3},{"id":"j499eb85d170ea102","lv":4},{"id":"jff4a16179041da10","lv":4}];
REGISTER({unit:"51-02-02",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
