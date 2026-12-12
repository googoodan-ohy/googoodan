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
const P="native_743b2f1af4867e620161",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_688e75d9c68f";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"jbb77aa9b3c3717fb":"jbb77aa9b3c3717fb","j715b2d5af4d68655":"j715b2d5af4d68655","je355788702e59bf0":"je355788702e59bf0","ja44afeef4bdc4f2c":"ja44afeef4bdc4f2c","jb4474955d42baf42":"jb4474955d42baf42","jac0cae0605d06a60":"jac0cae0605d06a60","j0252d2c96e31aacb":"j0252d2c96e31aacb","j8e457eaf41a04990":"j8e457eaf41a04990","jd5290d98a6cc1281":"jd5290d98a6cc1281","jc8ed702e7a48f8dd":"jc8ed702e7a48f8dd","jda7c56d63a9f4f42":"jda7c56d63a9f4f42","j37a55cf27227235f":"j37a55cf27227235f","j4f7d8293af9c29bd":"j4f7d8293af9c29bd","j4332a1c6057068af":"j4332a1c6057068af","jdeabba6e1026fcf9":"jdeabba6e1026fcf9","j4e28f442f4f6b30f":"j4e28f442f4f6b30f","jc26ba750cf402274":"jc26ba750cf402274","jdc0ded78348863bd":"jdc0ded78348863bd","jcc7bc9091ed314d0":"jcc7bc9091ed314d0","j103f10e3a85a2649":"j103f10e3a85a2649","jdf397cb2da63d76e":"jdf397cb2da63d76e","j41529f68fc1e5e2b":"j41529f68fc1e5e2b","j9e6d49cf9fa4aa59":"j9e6d49cf9fa4aa59","j6425060f65548555":"j6425060f65548555","j75b8092571b2f7ce":"j75b8092571b2f7ce","j7c69428bf35c45e0":"j7c69428bf35c45e0","jb547e8fe06abaa11":"jb547e8fe06abaa11","j24713cc77b4c227c":"j24713cc77b4c227c","j60f1c437ffeeb895":"j60f1c437ffeeb895","j53f5ec98928cde5f":"j53f5ec98928cde5f","jc23f151fc8011535":"jc23f151fc8011535","jaf5815f2ba44f5d8":"jaf5815f2ba44f5d8","j96e143338cd470ba":"j96e143338cd470ba","j448c8e23ad4dae56":"j448c8e23ad4dae56","je6a799893a8c0201":"je6a799893a8c0201","j3f93e408e83bc514":"j3f93e408e83bc514","jcc1ec8c39dc7076f":"jcc1ec8c39dc7076f","jea46892204829771":"jea46892204829771","jdf8f3c96480c238f":"jdf8f3c96480c238f","j98575a5f83318ac3":"j98575a5f83318ac3","jd3c8924f87047c08":"jd3c8924f87047c08","j3a4227fe1f6dd7e3":"j3a4227fe1f6dd7e3","jc9cd6665091051c8":"jc9cd6665091051c8","jc89137d90aa51015":"jc89137d90aa51015","j4c2465ed05158768":"j4c2465ed05158768","j8166068b4b460b44":"j8166068b4b460b44","j5ac0e09f538bfef8":"j5ac0e09f538bfef8","jab6bd589a3751f3a":"jab6bd589a3751f3a","j3eada3dde7d9177d":"j3eada3dde7d9177d","ja7776afef64a8c09":"ja7776afef64a8c09","jd4df356a39dc59ec":"jd4df356a39dc59ec","jdc635eb9931c087c":"jdc635eb9931c087c","j5c92221639fec07b":"j5c92221639fec07b","j37bae217800cff31":"j37bae217800cff31","jfcf55f25e4cd14cb":"jfcf55f25e4cd14cb","j53a0edabb59c3297":"j53a0edabb59c3297","jb54f13850132bca2":"jb54f13850132bca2","j4c438000d28eea69":"j4c438000d28eea69","j3985956fa5e67072":"j3985956fa5e67072","j983fd1e7c72d714a":"j983fd1e7c72d714a","j4cdfc3cc7aee76a4":"j4cdfc3cc7aee76a4","j806b7944851541b2":"j806b7944851541b2","j98ba23cc7e461786":"j98ba23cc7e461786","j4456070845619c04":"j4456070845619c04","j68c9aabaf1303699":"j68c9aabaf1303699","jf6082569177b7cc0":"jf6082569177b7cc0","jbb5d433ceb3bd157":"jbb5d433ceb3bd157","jd44e4b8fb538f883":"jd44e4b8fb538f883","j80fc512dcfd841f6":"j80fc512dcfd841f6","j184a75b0e50e4ef8":"j184a75b0e50e4ef8","jc16fbf9d7ac16759":"jc16fbf9d7ac16759","j66145cf6afe8c377":"j66145cf6afe8c377","j9a0157e5518ba96d":"j9a0157e5518ba96d","j3e81cc5ce6a7e732":"j3e81cc5ce6a7e732","jea056f59c01e2145":"jea056f59c01e2145","j87b1edbdee68b49b":"j87b1edbdee68b49b","j2b3bafd2322a9a98":"j2b3bafd2322a9a98","je2dc3a4e964ecf20":"je2dc3a4e964ecf20","j5226509dfb923d8a":"j5226509dfb923d8a","jfe669f75373dc686":"jfe669f75373dc686","j2e20c3b12a55a254":"j2e20c3b12a55a254","jf92bdca2a3e5c7e4":"jf92bdca2a3e5c7e4","je50bd1f6e9ee3296":"je50bd1f6e9ee3296","ja74b0f1035704ef4":"ja74b0f1035704ef4","j95ea35e4ed4fa303":"j95ea35e4ed4fa303","j6500b3ec8f09611d":"j6500b3ec8f09611d","j96bcbc5878daad98":"j96bcbc5878daad98","jca1219b1711efc90":"jca1219b1711efc90","j474deb103463e878":"j474deb103463e878","j52ec1eee939d350e":"j52ec1eee939d350e","j628c65056f64f42e":"j628c65056f64f42e","j8599b1b3cae7a3ae":"j8599b1b3cae7a3ae","j6697267b9831e28f":"j6697267b9831e28f","j076749b86f105284":"j076749b86f105284","jfbe797ca1b7a2bca":"jfbe797ca1b7a2bca","j94f25f0252a7356b":"j94f25f0252a7356b","j957d84f817fa5c8a":"j957d84f817fa5c8a","j5915d1be5376d730":"j5915d1be5376d730","j2dade5e498a717c0":"j2dade5e498a717c0","j3c1cbb7d7c3699dc":"j3c1cbb7d7c3699dc","jd3800951a1004371":"jd3800951a1004371","j2db94d7aee5d4bb6":"j2db94d7aee5d4bb6","jef2d603410c6cf13":"jef2d603410c6cf13","jce0aca8c16ad46f7":"jce0aca8c16ad46f7","j970e4418376f957e":"j970e4418376f957e","jeb8eb79618054cc2":"jeb8eb79618054cc2","jdcd4d4d4a83094a5":"jdcd4d4d4a83094a5","j6f8aa3e1c01e1008":"j6f8aa3e1c01e1008","j6a592ec10f2ce8d6":"j6a592ec10f2ce8d6","j7f88f3e7376108ac":"j7f88f3e7376108ac","jf7faed2cb4560a66":"jf7faed2cb4560a66","jcee46214c130802d":"jcee46214c130802d","j58f0040c45f7a7a9":"j58f0040c45f7a7a9","jc401a8fb7c1d1326":"jc401a8fb7c1d1326","j39186603a655c5c6":"j39186603a655c5c6","j7da9697d55ad938c":"j7da9697d55ad938c","j6c1d8f3e985d3953":"j6c1d8f3e985d3953","jdf88a8c9de9dd7f3":"jdf88a8c9de9dd7f3","j546a8df5932c1609":"j546a8df5932c1609","jdfaab49e9950adb7":"jdfaab49e9950adb7","j540f63d2ef511c2c":"j540f63d2ef511c2c","j6e54f2aeeed0be6e":"j6e54f2aeeed0be6e","j6d9b46c236485363":"j6d9b46c236485363","j14b200392cb79d09":"j14b200392cb79d09","j3d466f3bc595ace1":"j3d466f3bc595ace1","j937d443e243169fa":"j937d443e243169fa","jf6a58c8f9e4128bd":"jf6a58c8f9e4128bd","j1dd010c2bd0a2d4d":"j1dd010c2bd0a2d4d","jba5356275ba32bd8":"jba5356275ba32bd8","j1c747c5a789793d8":"j1c747c5a789793d8","jff9a6e7255612374":"jff9a6e7255612374","j5f2eae4c9d586134":"j5f2eae4c9d586134","j475238a1b10c4fee":"j475238a1b10c4fee","j22a143d14fb77b37":"j22a143d14fb77b37","j02d0ac8984d6e6f6":"j02d0ac8984d6e6f6","j4305ec6bc1ce640f":"j4305ec6bc1ce640f","j335f1f2c73a8cc19":"j335f1f2c73a8cc19","ja498a12dff1fb6c9":"ja498a12dff1fb6c9","jd2ce34285f723de1":"jd2ce34285f723de1","jf0ff6683a2e5e7ec":"jf0ff6683a2e5e7ec","j4ee94c1fb904debb":"j4ee94c1fb904debb","j6278c08c9367bde2":"j6278c08c9367bde2","jecdc3bebd3f2fa4b":"jecdc3bebd3f2fa4b","j02cab2c70084ac2b":"j02cab2c70084ac2b","je6d5c162243ce5e8":"je6d5c162243ce5e8","j30692e310b9b6ce7":"j30692e310b9b6ce7","j37cf163d157e18ac":"j37cf163d157e18ac","j01b77ce72d70f597":"j01b77ce72d70f597","j174d7c4fc9d0dd8c":"j174d7c4fc9d0dd8c","jcee92e87c19961b0":"jcee92e87c19961b0","j1b8a04ecb8572b22":"j1b8a04ecb8572b22","jcb8124f82c14cb3f":"jcb8124f82c14cb3f","jfd1480b31bcb72a5":"jfd1480b31bcb72a5","jf9fa014360aaf596":"jf9fa014360aaf596","j338d0307bb96e262":"j338d0307bb96e262","jc73a12a6167fa0fb":"jc73a12a6167fa0fb","j04a9cc6ef610b17a":"j04a9cc6ef610b17a","j467614807c92a78a":"j467614807c92a78a","j22f7eecddd0d6dc6":"j22f7eecddd0d6dc6","j1c37dfbcaf1f03b5":"j1c37dfbcaf1f03b5","jeb3d209686f9536e":"jeb3d209686f9536e","j7dd58ae6f0d74a58":"j7dd58ae6f0d74a58","jebd27a429163edba":"jebd27a429163edba","jc19cc7a51de92d67":"jc19cc7a51de92d67","jc9df89310e116eb0":"jc9df89310e116eb0","j3628f10baab94ebc":"j3628f10baab94ebc","jed5521dd3b9ec9eb":"jed5521dd3b9ec9eb","j2805f297ba4a4d9a":"j2805f297ba4a4d9a","jeab2843f44673ccc":"jeab2843f44673ccc","j69d822de06d16836":"j69d822de06d16836","je627abbbb9c838b7":"je627abbbb9c838b7","j332e515d1f5fcc90":"j332e515d1f5fcc90","j5a472292d13b55a5":"j5a472292d13b55a5","j6e0bab770f48d5ae":"j6e0bab770f48d5ae","j2b2bcf89461b4813":"j2b2bcf89461b4813","j712134cf3089e7b2":"j712134cf3089e7b2","jf5c32e746ccf618f":"jf5c32e746ccf618f","j2ff9b4f939a6f7a7":"j2ff9b4f939a6f7a7","j32a679b70ccd28a6":"j32a679b70ccd28a6","ja8be9d31efe045e2":"ja8be9d31efe045e2","j44067e7c5652d2e8":"j44067e7c5652d2e8","j0a2f57f28e7d20ee":"j0a2f57f28e7d20ee","j1b6ecd8891a30fad":"j1b6ecd8891a30fad","j23fdc0087d942428":"j23fdc0087d942428","jddb4aad23bd0164c":"jddb4aad23bd0164c","j7cb50447bd1bf25d":"j7cb50447bd1bf25d","j0daa6f6f7c5f585c":"j0daa6f6f7c5f585c","je21aa25f8f04e769":"je21aa25f8f04e769","j6c90d28924ac60e4":"j6c90d28924ac60e4","je90a4d25422ccbe4":"je90a4d25422ccbe4","jb48befaa905586d8":"jb48befaa905586d8","j3abc701c44f0730a":"j3abc701c44f0730a","j24a533bcd94053e4":"j24a533bcd94053e4","j022bdb5a70ebfec0":"j022bdb5a70ebfec0","jfcd0bba84938a196":"jfcd0bba84938a196","jcebf3c6ebd4d9936":"jcebf3c6ebd4d9936","j93f837a9df2e40ba":"j93f837a9df2e40ba","j6663837e1adb0810":"j6663837e1adb0810","j93265c32ceaf6711":"j93265c32ceaf6711","j17e9edf8b399fc84":"j17e9edf8b399fc84","jef562dab1ade0d42":"jef562dab1ade0d42","j1703c8808a1111b8":"j1703c8808a1111b8"};const TYPES=[{"id":"jbb77aa9b3c3717fb","lv":1},{"id":"j715b2d5af4d68655","lv":1},{"id":"je355788702e59bf0","lv":1},{"id":"ja44afeef4bdc4f2c","lv":3},{"id":"jb4474955d42baf42","lv":3},{"id":"jac0cae0605d06a60","lv":3},{"id":"j0252d2c96e31aacb","lv":2},{"id":"j8e457eaf41a04990","lv":3},{"id":"jd5290d98a6cc1281","lv":4},{"id":"jc8ed702e7a48f8dd","lv":4},{"id":"jda7c56d63a9f4f42","lv":3},{"id":"j37a55cf27227235f","lv":4},{"id":"j4f7d8293af9c29bd","lv":4},{"id":"j4332a1c6057068af","lv":4},{"id":"jdeabba6e1026fcf9","lv":3},{"id":"j4e28f442f4f6b30f","lv":3},{"id":"jc26ba750cf402274","lv":4},{"id":"jdc0ded78348863bd","lv":2},{"id":"jcc7bc9091ed314d0","lv":4},{"id":"j103f10e3a85a2649","lv":4},{"id":"jdf397cb2da63d76e","lv":4},{"id":"j41529f68fc1e5e2b","lv":3},{"id":"j9e6d49cf9fa4aa59","lv":4},{"id":"j6425060f65548555","lv":2},{"id":"j75b8092571b2f7ce","lv":4},{"id":"j7c69428bf35c45e0","lv":3},{"id":"jb547e8fe06abaa11","lv":1},{"id":"j24713cc77b4c227c","lv":1},{"id":"j60f1c437ffeeb895","lv":3},{"id":"j53f5ec98928cde5f","lv":2},{"id":"jc23f151fc8011535","lv":4},{"id":"jaf5815f2ba44f5d8","lv":4},{"id":"j96e143338cd470ba","lv":4},{"id":"j448c8e23ad4dae56","lv":4},{"id":"je6a799893a8c0201","lv":4},{"id":"j3f93e408e83bc514","lv":4},{"id":"jcc1ec8c39dc7076f","lv":4},{"id":"jea46892204829771","lv":3},{"id":"jdf8f3c96480c238f","lv":3},{"id":"j98575a5f83318ac3","lv":4},{"id":"jd3c8924f87047c08","lv":3},{"id":"j3a4227fe1f6dd7e3","lv":3},{"id":"jc9cd6665091051c8","lv":3},{"id":"jc89137d90aa51015","lv":2},{"id":"j4c2465ed05158768","lv":2},{"id":"j8166068b4b460b44","lv":1},{"id":"j5ac0e09f538bfef8","lv":2},{"id":"jab6bd589a3751f3a","lv":2},{"id":"j3eada3dde7d9177d","lv":2},{"id":"ja7776afef64a8c09","lv":2},{"id":"jd4df356a39dc59ec","lv":2},{"id":"jdc635eb9931c087c","lv":2},{"id":"j5c92221639fec07b","lv":4},{"id":"j37bae217800cff31","lv":4},{"id":"jfcf55f25e4cd14cb","lv":2},{"id":"j53a0edabb59c3297","lv":2},{"id":"jb54f13850132bca2","lv":4},{"id":"j4c438000d28eea69","lv":2},{"id":"j3985956fa5e67072","lv":1},{"id":"j983fd1e7c72d714a","lv":2},{"id":"j4cdfc3cc7aee76a4","lv":4},{"id":"j806b7944851541b2","lv":3},{"id":"j98ba23cc7e461786","lv":3},{"id":"j4456070845619c04","lv":2},{"id":"j68c9aabaf1303699","lv":3},{"id":"jf6082569177b7cc0","lv":3},{"id":"jbb5d433ceb3bd157","lv":1},{"id":"jd44e4b8fb538f883","lv":1},{"id":"j80fc512dcfd841f6","lv":2},{"id":"j184a75b0e50e4ef8","lv":1},{"id":"jc16fbf9d7ac16759","lv":3},{"id":"j66145cf6afe8c377","lv":4},{"id":"j9a0157e5518ba96d","lv":4},{"id":"j3e81cc5ce6a7e732","lv":3},{"id":"jea056f59c01e2145","lv":2},{"id":"j87b1edbdee68b49b","lv":3},{"id":"j2b3bafd2322a9a98","lv":4},{"id":"je2dc3a4e964ecf20","lv":3},{"id":"j5226509dfb923d8a","lv":4},{"id":"jfe669f75373dc686","lv":4},{"id":"j2e20c3b12a55a254","lv":4},{"id":"jf92bdca2a3e5c7e4","lv":4},{"id":"je50bd1f6e9ee3296","lv":4},{"id":"ja74b0f1035704ef4","lv":3},{"id":"j95ea35e4ed4fa303","lv":4},{"id":"j6500b3ec8f09611d","lv":4},{"id":"j96bcbc5878daad98","lv":3},{"id":"jca1219b1711efc90","lv":4},{"id":"j474deb103463e878","lv":2},{"id":"j52ec1eee939d350e","lv":3},{"id":"j628c65056f64f42e","lv":4},{"id":"j8599b1b3cae7a3ae","lv":1},{"id":"j6697267b9831e28f","lv":1},{"id":"j076749b86f105284","lv":1},{"id":"jfbe797ca1b7a2bca","lv":2},{"id":"j94f25f0252a7356b","lv":1},{"id":"j957d84f817fa5c8a","lv":1},{"id":"j5915d1be5376d730","lv":1},{"id":"j2dade5e498a717c0","lv":1},{"id":"j3c1cbb7d7c3699dc","lv":1},{"id":"jd3800951a1004371","lv":1},{"id":"j2db94d7aee5d4bb6","lv":4},{"id":"jef2d603410c6cf13","lv":4},{"id":"jce0aca8c16ad46f7","lv":4},{"id":"j970e4418376f957e","lv":4},{"id":"jeb8eb79618054cc2","lv":2},{"id":"jdcd4d4d4a83094a5","lv":1},{"id":"j6f8aa3e1c01e1008","lv":3},{"id":"j6a592ec10f2ce8d6","lv":2},{"id":"j7f88f3e7376108ac","lv":4},{"id":"jf7faed2cb4560a66","lv":3},{"id":"jcee46214c130802d","lv":3},{"id":"j58f0040c45f7a7a9","lv":3},{"id":"jc401a8fb7c1d1326","lv":3},{"id":"j39186603a655c5c6","lv":3},{"id":"j7da9697d55ad938c","lv":3},{"id":"j6c1d8f3e985d3953","lv":2},{"id":"jdf88a8c9de9dd7f3","lv":3},{"id":"j546a8df5932c1609","lv":4},{"id":"jdfaab49e9950adb7","lv":2},{"id":"j540f63d2ef511c2c","lv":3},{"id":"j6e54f2aeeed0be6e","lv":3},{"id":"j6d9b46c236485363","lv":3},{"id":"j14b200392cb79d09","lv":2},{"id":"j3d466f3bc595ace1","lv":4},{"id":"j937d443e243169fa","lv":4},{"id":"jf6a58c8f9e4128bd","lv":4},{"id":"j1dd010c2bd0a2d4d","lv":4},{"id":"jba5356275ba32bd8","lv":4},{"id":"j1c747c5a789793d8","lv":4},{"id":"jff9a6e7255612374","lv":3},{"id":"j5f2eae4c9d586134","lv":3},{"id":"j475238a1b10c4fee","lv":1},{"id":"j22a143d14fb77b37","lv":1},{"id":"j02d0ac8984d6e6f6","lv":3},{"id":"j4305ec6bc1ce640f","lv":3},{"id":"j335f1f2c73a8cc19","lv":2},{"id":"ja498a12dff1fb6c9","lv":2},{"id":"jd2ce34285f723de1","lv":3},{"id":"jf0ff6683a2e5e7ec","lv":3},{"id":"j4ee94c1fb904debb","lv":4},{"id":"j6278c08c9367bde2","lv":2},{"id":"jecdc3bebd3f2fa4b","lv":3},{"id":"j02cab2c70084ac2b","lv":3},{"id":"je6d5c162243ce5e8","lv":4},{"id":"j30692e310b9b6ce7","lv":4},{"id":"j37cf163d157e18ac","lv":4},{"id":"j01b77ce72d70f597","lv":3},{"id":"j174d7c4fc9d0dd8c","lv":3},{"id":"jcee92e87c19961b0","lv":3},{"id":"j1b8a04ecb8572b22","lv":4},{"id":"jcb8124f82c14cb3f","lv":2},{"id":"jfd1480b31bcb72a5","lv":1},{"id":"jf9fa014360aaf596","lv":1},{"id":"j338d0307bb96e262","lv":2},{"id":"jc73a12a6167fa0fb","lv":1},{"id":"j04a9cc6ef610b17a","lv":2},{"id":"j467614807c92a78a","lv":1},{"id":"j22f7eecddd0d6dc6","lv":1},{"id":"j1c37dfbcaf1f03b5","lv":2},{"id":"jeb3d209686f9536e","lv":1},{"id":"j7dd58ae6f0d74a58","lv":3},{"id":"jebd27a429163edba","lv":4},{"id":"jc19cc7a51de92d67","lv":3},{"id":"jc9df89310e116eb0","lv":1},{"id":"j3628f10baab94ebc","lv":2},{"id":"jed5521dd3b9ec9eb","lv":2},{"id":"j2805f297ba4a4d9a","lv":2},{"id":"jeab2843f44673ccc","lv":2},{"id":"j69d822de06d16836","lv":2},{"id":"je627abbbb9c838b7","lv":3},{"id":"j332e515d1f5fcc90","lv":2},{"id":"j5a472292d13b55a5","lv":3},{"id":"j6e0bab770f48d5ae","lv":3},{"id":"j2b2bcf89461b4813","lv":2},{"id":"j712134cf3089e7b2","lv":1},{"id":"jf5c32e746ccf618f","lv":1},{"id":"j2ff9b4f939a6f7a7","lv":1},{"id":"j32a679b70ccd28a6","lv":1},{"id":"ja8be9d31efe045e2","lv":1},{"id":"j44067e7c5652d2e8","lv":3},{"id":"j0a2f57f28e7d20ee","lv":3},{"id":"j1b6ecd8891a30fad","lv":3},{"id":"j23fdc0087d942428","lv":4},{"id":"jddb4aad23bd0164c","lv":2},{"id":"j7cb50447bd1bf25d","lv":1},{"id":"j0daa6f6f7c5f585c","lv":1},{"id":"je21aa25f8f04e769","lv":1},{"id":"j6c90d28924ac60e4","lv":2},{"id":"je90a4d25422ccbe4","lv":1},{"id":"jb48befaa905586d8","lv":1},{"id":"j3abc701c44f0730a","lv":4},{"id":"j24a533bcd94053e4","lv":1},{"id":"j022bdb5a70ebfec0","lv":1},{"id":"jfcd0bba84938a196","lv":1},{"id":"jcebf3c6ebd4d9936","lv":1},{"id":"j93f837a9df2e40ba","lv":1},{"id":"j6663837e1adb0810","lv":1},{"id":"j93265c32ceaf6711","lv":1},{"id":"j17e9edf8b399fc84","lv":1},{"id":"jef562dab1ade0d42","lv":1},{"id":"j1703c8808a1111b8","lv":2}];
REGISTER({unit:"62-03-02",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
