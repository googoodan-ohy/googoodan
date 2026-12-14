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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_fa03ccc5f51d";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"je7aa80d50dba4464":"je7aa80d50dba4464","j44552ddd0c312fa8":"j44552ddd0c312fa8","jf30997e29b4dd2bb":"jf30997e29b4dd2bb","j8ec632550edf49f4":"j8ec632550edf49f4","j88f574e508b6bddd":"j88f574e508b6bddd","j9f922b7f450ba195":"j9f922b7f450ba195","j7a78dec22bc701f8":"j7a78dec22bc701f8","j0cf5151b635ca934":"j0cf5151b635ca934","jb03987cb86c3bb10":"jb03987cb86c3bb10","j2a20221a10a03d9e":"j2a20221a10a03d9e","j89961d20a656c288":"j89961d20a656c288","j8a6107872fa34b11":"j8a6107872fa34b11","j41c11d000f3526d9":"j41c11d000f3526d9","j4b34cac68e491cb3":"j4b34cac68e491cb3","jc57f4830dbd7421b":"jc57f4830dbd7421b","j10019ee148c7385e":"j10019ee148c7385e","jfa343252fc9272eb":"jfa343252fc9272eb","jbc1b071cbe027ea6":"jbc1b071cbe027ea6","j423d7bb67957b100":"j423d7bb67957b100","j1ac95d19f64d1086":"j1ac95d19f64d1086","je618c03711a95910":"je618c03711a95910","j08a90f07f325fedf":"j08a90f07f325fedf","j7affdbf67de2418d":"j7affdbf67de2418d","j3373c8b2de6a57a1":"j3373c8b2de6a57a1","j8b7eb93b076847c3":"j8b7eb93b076847c3","j4821834ce1e03a32":"j4821834ce1e03a32","j113609a375bd2ad1":"j113609a375bd2ad1","je0918fe28e5fdde3":"je0918fe28e5fdde3","jb7d39bfb0eb0e56d":"jb7d39bfb0eb0e56d","jc4d524c8c3e30ee2":"jc4d524c8c3e30ee2","j89f772b551f99fd1":"j89f772b551f99fd1","jac5de59bfb592617":"jac5de59bfb592617","j0df87fbfccf634f6":"j0df87fbfccf634f6","j06157a6ab62d8a9d":"j06157a6ab62d8a9d","jfc91fd820a61fcf6":"jfc91fd820a61fcf6","j8b3597aef89b6e21":"j8b3597aef89b6e21","j8cdd05397d986057":"j8cdd05397d986057","j2755d431ead3268a":"j2755d431ead3268a","j8f780173f78da876":"j8f780173f78da876","jbd80fb3c632781e2":"jbd80fb3c632781e2","je6712b10b2e31240":"je6712b10b2e31240","j59dbf4642fcafb8c":"j59dbf4642fcafb8c","j4072026d5ce0a22a":"j4072026d5ce0a22a","j4a6380f8e980ef82":"j4a6380f8e980ef82","je81dd25c26583c10":"je81dd25c26583c10","j7ad4907202037c97":"j7ad4907202037c97","j6cd83c8fb46cbf45":"j6cd83c8fb46cbf45","j7738404cd51ec13c":"j7738404cd51ec13c","jbc22b7ad69d9dc46":"jbc22b7ad69d9dc46","j57cfcee105b661bd":"j57cfcee105b661bd","jd78d17207ee29358":"jd78d17207ee29358","j896d99aac0077ced":"j896d99aac0077ced","j0f87cd5216fbd9ba":"j0f87cd5216fbd9ba","jc56aa00dd0ad30dc":"jc56aa00dd0ad30dc","j243835cc02e8a76c":"j243835cc02e8a76c","j28ad8a1bd8cc5dae":"j28ad8a1bd8cc5dae","j9348fd5374b6a7ce":"j9348fd5374b6a7ce","j998946c941a8f4b4":"j998946c941a8f4b4","jf94dc94b10d4661f":"jf94dc94b10d4661f","jeee3e993e57ddf65":"jeee3e993e57ddf65","jf909cd601988bfe6":"jf909cd601988bfe6","j0776c2c029cf5544":"j0776c2c029cf5544","jcc194027674f5754":"jcc194027674f5754","ja4bb3847ccfe66bf":"ja4bb3847ccfe66bf","j8bd60a82e2901edf":"j8bd60a82e2901edf","j23a18ad8bf3f00a9":"j23a18ad8bf3f00a9","j3a4978c7890b7eaa":"j3a4978c7890b7eaa","j75f72611147267e2":"j75f72611147267e2","jc999ab57ec075037":"jc999ab57ec075037","ja99e3af9adb80346":"ja99e3af9adb80346","j4a6b7846adfcd599":"j4a6b7846adfcd599","jded5b346fafdd0ae":"jded5b346fafdd0ae","jc2928405b071891d":"jc2928405b071891d","j4f0916c2e9232034":"j4f0916c2e9232034","jd0c0c4d8e4757653":"jd0c0c4d8e4757653","j2fe2ce670c9b56aa":"j2fe2ce670c9b56aa","j707e3f3a01f11c49":"j707e3f3a01f11c49","j529f0a16bc485043":"j529f0a16bc485043","jead97f9b7d83d4f7":"jead97f9b7d83d4f7","jdecb7fef6614e012":"jdecb7fef6614e012","j07f55c1c49647a8c":"j07f55c1c49647a8c","jbdf483cb48319deb":"jbdf483cb48319deb","ja192e480b2207cf7":"ja192e480b2207cf7","j1abe397043df00e7":"j1abe397043df00e7","jcbeb7ae739cc7e4c":"jcbeb7ae739cc7e4c","j3daa8557aacf336a":"j3daa8557aacf336a","jda4d87656348b6d7":"jda4d87656348b6d7","j807f194f86efd680":"j807f194f86efd680","j88a89c60c6be1f05":"j88a89c60c6be1f05","j850c6c5d14b2b1d5":"j850c6c5d14b2b1d5","j4a4fb669a5367f81":"j4a4fb669a5367f81","je0d7c9bfd9480cb7":"je0d7c9bfd9480cb7","ja80e69c12ec3620d":"ja80e69c12ec3620d","jaa5f6ffb88d9d5d5":"jaa5f6ffb88d9d5d5","jf0bb551cef3f819c":"jf0bb551cef3f819c","j0887bc3474cf4495":"j0887bc3474cf4495","j4eac011c90565cef":"j4eac011c90565cef","je2688b895288a80a":"je2688b895288a80a","j32398e58eb8aaf97":"j32398e58eb8aaf97","j706f4834d9470801":"j706f4834d9470801","j472fec459e91149b":"j472fec459e91149b","jd92db72780d7b32b":"jd92db72780d7b32b","jba29ae5be4e19e3f":"jba29ae5be4e19e3f","je15af1a3da1dee10":"je15af1a3da1dee10","j6b60876682260cd1":"j6b60876682260cd1","jf03c59045ceb2baa":"jf03c59045ceb2baa","jaf8f2e5ea6c84ef2":"jaf8f2e5ea6c84ef2","jb1945aff8654faad":"jb1945aff8654faad","j46a7b3d1fe3c61bc":"j46a7b3d1fe3c61bc","j4b11e7b154952349":"j4b11e7b154952349","j920dfb8a728cf8b1":"j920dfb8a728cf8b1","jf9254da2c10fdc54":"jf9254da2c10fdc54","j3678659c0c3ed32b":"j3678659c0c3ed32b","j6092118314c7e6ee":"j6092118314c7e6ee","j231ffb8c02d5149c":"j231ffb8c02d5149c","j0147aa00eed87119":"j0147aa00eed87119","j074dfd97680cc0c0":"j074dfd97680cc0c0","j5189c72eb4ba8b57":"j5189c72eb4ba8b57","jc6ce9fcd230e8d7a":"jc6ce9fcd230e8d7a","j3975ee0413defb69":"j3975ee0413defb69","j95dd444a7175c6d4":"j95dd444a7175c6d4","jba5dcc24ff6c938a":"jba5dcc24ff6c938a","je04c0a224a81ad8f":"je04c0a224a81ad8f","j6b710d97c83974bc":"j6b710d97c83974bc","j6d79be4cfcd8355a":"j6d79be4cfcd8355a","je84ef1a37e1b4ea8":"je84ef1a37e1b4ea8","j1ed55ca38314a514":"j1ed55ca38314a514","j79308bccce418ca9":"j79308bccce418ca9","je45141306716f2a1":"je45141306716f2a1","j47137147c113bf7a":"j47137147c113bf7a","jfb68a427cf3d95c5":"jfb68a427cf3d95c5","j5070dd9b469231a7":"j5070dd9b469231a7","j697eb0e0306db482":"j697eb0e0306db482","jed03bdfc247f5e91":"jed03bdfc247f5e91","jfd184bb1add93c39":"jfd184bb1add93c39","ja6dac28f5a0c967b":"ja6dac28f5a0c967b","j5e8e0f52776cd3ae":"j5e8e0f52776cd3ae","jf7b65cbb9d7c6d13":"jf7b65cbb9d7c6d13","j04ed01c9815472f3":"j04ed01c9815472f3","j555b0416c56476ab":"j555b0416c56476ab","je7a458def68f3f20":"je7a458def68f3f20","j8d0c9bc353b06587":"j8d0c9bc353b06587","j03898221978abd8a":"j03898221978abd8a","ja2532b0682d701cb":"ja2532b0682d701cb","j0aed8e86b4569e8d":"j0aed8e86b4569e8d","j695155ef66c90cc8":"j695155ef66c90cc8","j04560f5adb1e63d4":"j04560f5adb1e63d4","j7118f135831c9123":"j7118f135831c9123","j9631fbf013480e9b":"j9631fbf013480e9b","jd9011c406df3a7af":"jd9011c406df3a7af","j659d4e9396815987":"j659d4e9396815987","jb9b09cd17e92e232":"jb9b09cd17e92e232","jf3ae5b57eec0fed3":"jf3ae5b57eec0fed3","j547ca6a12fee6986":"j547ca6a12fee6986","j0b01e54d34507b2f":"j0b01e54d34507b2f","j8060b6ae8d53869a":"j8060b6ae8d53869a","j4b11f4884e38ebd0":"j4b11f4884e38ebd0","j4233f0c3756ad8ed":"j4233f0c3756ad8ed","jb1355f1f907a832d":"jb1355f1f907a832d","j77a473c88492e7a0":"j77a473c88492e7a0","j07894a74eced677b":"j07894a74eced677b","j7a4b75de35536e2a":"j7a4b75de35536e2a","j8b614f4076443431":"j8b614f4076443431","jbdbd3d52e02b1663":"jbdbd3d52e02b1663","j456839d7639c6ce9":"j456839d7639c6ce9","jf561efe2449d4d9e":"jf561efe2449d4d9e","jbf0cfa92816323a8":"jbf0cfa92816323a8","j2d6b16da3edf2b91":"j2d6b16da3edf2b91","j1cf99dcd477514a6":"j1cf99dcd477514a6","jea55d16c535b1ae3":"jea55d16c535b1ae3","j5c2e31a661b91525":"j5c2e31a661b91525","j7cac08157692f28f":"j7cac08157692f28f","j76bddd6a4e02f5fd":"j76bddd6a4e02f5fd","j2f547e5da5d90b23":"j2f547e5da5d90b23","j0a27e1477e8c652e":"j0a27e1477e8c652e","jfb46a7aa75e6aa27":"jfb46a7aa75e6aa27","j7e09cb339946ccfb":"j7e09cb339946ccfb","j2d709cefeca2c6f7":"j2d709cefeca2c6f7","je05f6d9ca9ea1c9f":"je05f6d9ca9ea1c9f","j6614c4e1bca0ee60":"j6614c4e1bca0ee60","j29441d8593dd99bb":"j29441d8593dd99bb","jf74e56fa63880400":"jf74e56fa63880400","jcd02ad6f929a38bd":"jcd02ad6f929a38bd","j5a84a7158a9c7212":"j5a84a7158a9c7212","j6f80665c851cfa88":"j6f80665c851cfa88","j48f1b062b7afea64":"j48f1b062b7afea64","j3f209f091f3395b1":"j3f209f091f3395b1"};const TYPES=[{"id":"je7aa80d50dba4464","lv":1},{"id":"j44552ddd0c312fa8","lv":3},{"id":"jf30997e29b4dd2bb","lv":2},{"id":"j8ec632550edf49f4","lv":2},{"id":"j88f574e508b6bddd","lv":2},{"id":"j9f922b7f450ba195","lv":3},{"id":"j7a78dec22bc701f8","lv":4},{"id":"j0cf5151b635ca934","lv":4},{"id":"jb03987cb86c3bb10","lv":4},{"id":"j2a20221a10a03d9e","lv":3},{"id":"j89961d20a656c288","lv":4},{"id":"j8a6107872fa34b11","lv":4},{"id":"j41c11d000f3526d9","lv":4},{"id":"j4b34cac68e491cb3","lv":2},{"id":"jc57f4830dbd7421b","lv":4},{"id":"j10019ee148c7385e","lv":4},{"id":"jfa343252fc9272eb","lv":4},{"id":"jbc1b071cbe027ea6","lv":4},{"id":"j423d7bb67957b100","lv":2},{"id":"j1ac95d19f64d1086","lv":2},{"id":"je618c03711a95910","lv":1},{"id":"j08a90f07f325fedf","lv":3},{"id":"j7affdbf67de2418d","lv":4},{"id":"j3373c8b2de6a57a1","lv":4},{"id":"j8b7eb93b076847c3","lv":3},{"id":"j4821834ce1e03a32","lv":1},{"id":"j113609a375bd2ad1","lv":3},{"id":"je0918fe28e5fdde3","lv":3},{"id":"jb7d39bfb0eb0e56d","lv":3},{"id":"jc4d524c8c3e30ee2","lv":4},{"id":"j89f772b551f99fd1","lv":3},{"id":"jac5de59bfb592617","lv":4},{"id":"j0df87fbfccf634f6","lv":2},{"id":"j06157a6ab62d8a9d","lv":2},{"id":"jfc91fd820a61fcf6","lv":2},{"id":"j8b3597aef89b6e21","lv":3},{"id":"j8cdd05397d986057","lv":1},{"id":"j2755d431ead3268a","lv":4},{"id":"j8f780173f78da876","lv":4},{"id":"jbd80fb3c632781e2","lv":4},{"id":"je6712b10b2e31240","lv":3},{"id":"j59dbf4642fcafb8c","lv":2},{"id":"j4072026d5ce0a22a","lv":4},{"id":"j4a6380f8e980ef82","lv":3},{"id":"je81dd25c26583c10","lv":4},{"id":"j7ad4907202037c97","lv":4},{"id":"j6cd83c8fb46cbf45","lv":2},{"id":"j7738404cd51ec13c","lv":2},{"id":"jbc22b7ad69d9dc46","lv":2},{"id":"j57cfcee105b661bd","lv":4},{"id":"jd78d17207ee29358","lv":4},{"id":"j896d99aac0077ced","lv":4},{"id":"j0f87cd5216fbd9ba","lv":4},{"id":"jc56aa00dd0ad30dc","lv":3},{"id":"j243835cc02e8a76c","lv":3},{"id":"j28ad8a1bd8cc5dae","lv":1},{"id":"j9348fd5374b6a7ce","lv":2},{"id":"j998946c941a8f4b4","lv":2},{"id":"jf94dc94b10d4661f","lv":4},{"id":"jeee3e993e57ddf65","lv":3},{"id":"jf909cd601988bfe6","lv":3},{"id":"j0776c2c029cf5544","lv":3},{"id":"jcc194027674f5754","lv":3},{"id":"ja4bb3847ccfe66bf","lv":3},{"id":"j8bd60a82e2901edf","lv":3},{"id":"j23a18ad8bf3f00a9","lv":4},{"id":"j3a4978c7890b7eaa","lv":4},{"id":"j75f72611147267e2","lv":4},{"id":"jc999ab57ec075037","lv":4},{"id":"ja99e3af9adb80346","lv":4},{"id":"j4a6b7846adfcd599","lv":4},{"id":"jded5b346fafdd0ae","lv":4},{"id":"jc2928405b071891d","lv":3},{"id":"j4f0916c2e9232034","lv":1},{"id":"jd0c0c4d8e4757653","lv":4},{"id":"j2fe2ce670c9b56aa","lv":1},{"id":"j707e3f3a01f11c49","lv":3},{"id":"j529f0a16bc485043","lv":2},{"id":"jead97f9b7d83d4f7","lv":1},{"id":"jdecb7fef6614e012","lv":1},{"id":"j07f55c1c49647a8c","lv":3},{"id":"jbdf483cb48319deb","lv":4},{"id":"ja192e480b2207cf7","lv":2},{"id":"j1abe397043df00e7","lv":2},{"id":"jcbeb7ae739cc7e4c","lv":2},{"id":"j3daa8557aacf336a","lv":2},{"id":"jda4d87656348b6d7","lv":2},{"id":"j807f194f86efd680","lv":2},{"id":"j88a89c60c6be1f05","lv":3},{"id":"j850c6c5d14b2b1d5","lv":3},{"id":"j4a4fb669a5367f81","lv":3},{"id":"je0d7c9bfd9480cb7","lv":3},{"id":"ja80e69c12ec3620d","lv":3},{"id":"jaa5f6ffb88d9d5d5","lv":3},{"id":"jf0bb551cef3f819c","lv":3},{"id":"j0887bc3474cf4495","lv":3},{"id":"j4eac011c90565cef","lv":3},{"id":"je2688b895288a80a","lv":3},{"id":"j32398e58eb8aaf97","lv":3},{"id":"j706f4834d9470801","lv":3},{"id":"j472fec459e91149b","lv":3},{"id":"jd92db72780d7b32b","lv":4},{"id":"jba29ae5be4e19e3f","lv":4},{"id":"je15af1a3da1dee10","lv":3},{"id":"j6b60876682260cd1","lv":4},{"id":"jf03c59045ceb2baa","lv":4},{"id":"jaf8f2e5ea6c84ef2","lv":3},{"id":"jb1945aff8654faad","lv":3},{"id":"j46a7b3d1fe3c61bc","lv":4},{"id":"j4b11e7b154952349","lv":4},{"id":"j920dfb8a728cf8b1","lv":3},{"id":"jf9254da2c10fdc54","lv":4},{"id":"j3678659c0c3ed32b","lv":2},{"id":"j6092118314c7e6ee","lv":3},{"id":"j231ffb8c02d5149c","lv":3},{"id":"j0147aa00eed87119","lv":1},{"id":"j074dfd97680cc0c0","lv":1},{"id":"j5189c72eb4ba8b57","lv":1},{"id":"jc6ce9fcd230e8d7a","lv":1},{"id":"j3975ee0413defb69","lv":1},{"id":"j95dd444a7175c6d4","lv":2},{"id":"jba5dcc24ff6c938a","lv":2},{"id":"je04c0a224a81ad8f","lv":3},{"id":"j6b710d97c83974bc","lv":2},{"id":"j6d79be4cfcd8355a","lv":2},{"id":"je84ef1a37e1b4ea8","lv":2},{"id":"j1ed55ca38314a514","lv":1},{"id":"j79308bccce418ca9","lv":1},{"id":"je45141306716f2a1","lv":1},{"id":"j47137147c113bf7a","lv":1},{"id":"jfb68a427cf3d95c5","lv":1},{"id":"j5070dd9b469231a7","lv":2},{"id":"j697eb0e0306db482","lv":1},{"id":"jed03bdfc247f5e91","lv":2},{"id":"jfd184bb1add93c39","lv":3},{"id":"ja6dac28f5a0c967b","lv":3},{"id":"j5e8e0f52776cd3ae","lv":3},{"id":"jf7b65cbb9d7c6d13","lv":1},{"id":"j04ed01c9815472f3","lv":1},{"id":"j555b0416c56476ab","lv":4},{"id":"je7a458def68f3f20","lv":4},{"id":"j8d0c9bc353b06587","lv":3},{"id":"j03898221978abd8a","lv":4},{"id":"ja2532b0682d701cb","lv":4},{"id":"j0aed8e86b4569e8d","lv":3},{"id":"j695155ef66c90cc8","lv":3},{"id":"j04560f5adb1e63d4","lv":3},{"id":"j7118f135831c9123","lv":2},{"id":"j9631fbf013480e9b","lv":2},{"id":"jd9011c406df3a7af","lv":3},{"id":"j659d4e9396815987","lv":2},{"id":"jb9b09cd17e92e232","lv":2},{"id":"jf3ae5b57eec0fed3","lv":1},{"id":"j547ca6a12fee6986","lv":1},{"id":"j0b01e54d34507b2f","lv":2},{"id":"j8060b6ae8d53869a","lv":3},{"id":"j4b11f4884e38ebd0","lv":3},{"id":"j4233f0c3756ad8ed","lv":4},{"id":"jb1355f1f907a832d","lv":4},{"id":"j77a473c88492e7a0","lv":4},{"id":"j07894a74eced677b","lv":2},{"id":"j7a4b75de35536e2a","lv":2},{"id":"j8b614f4076443431","lv":3},{"id":"jbdbd3d52e02b1663","lv":4},{"id":"j456839d7639c6ce9","lv":4},{"id":"jf561efe2449d4d9e","lv":3},{"id":"jbf0cfa92816323a8","lv":3},{"id":"j2d6b16da3edf2b91","lv":4},{"id":"j1cf99dcd477514a6","lv":1},{"id":"jea55d16c535b1ae3","lv":3},{"id":"j5c2e31a661b91525","lv":1},{"id":"j7cac08157692f28f","lv":4},{"id":"j76bddd6a4e02f5fd","lv":3},{"id":"j2f547e5da5d90b23","lv":4},{"id":"j0a27e1477e8c652e","lv":3},{"id":"jfb46a7aa75e6aa27","lv":2},{"id":"j7e09cb339946ccfb","lv":2},{"id":"j2d709cefeca2c6f7","lv":2},{"id":"je05f6d9ca9ea1c9f","lv":1},{"id":"j6614c4e1bca0ee60","lv":4},{"id":"j29441d8593dd99bb","lv":2},{"id":"jf74e56fa63880400","lv":3},{"id":"jcd02ad6f929a38bd","lv":3},{"id":"j5a84a7158a9c7212","lv":4},{"id":"j6f80665c851cfa88","lv":1},{"id":"j48f1b062b7afea64","lv":3},{"id":"j3f209f091f3395b1","lv":2}];
REGISTER({unit:"52-01-01",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');if(String(t)==="je0d7c9bfd9480cb7"){const ix=Number(x.a)-1;if(ix>=0&&ix<5){x.e=String(x.e).replace(/[\u2460-\u2464](?=\uC785\uB2C8\uB2E4\.?$)/,String.fromCharCode(9311+ix+1));}}return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
