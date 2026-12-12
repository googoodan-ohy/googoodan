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
const P="native_bc394698b9dfe482eb8e",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_f1c5d54eafaf";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j7c4bc28222f10ee2":"j7c4bc28222f10ee2","jc74e3662482540a2":"jc74e3662482540a2","j662527ebf559068b":"j662527ebf559068b","j1d7f57fca9662a37":"j1d7f57fca9662a37","j5fdab9915fd427cd":"j5fdab9915fd427cd","jf0c03e22501b17f9":"jf0c03e22501b17f9","j5c948506283e9c25":"j5c948506283e9c25","jbfd15b3d570f9da3":"jbfd15b3d570f9da3","j4fcc2e5da67bdb2a":"j4fcc2e5da67bdb2a","j432606ec8c90ad50":"j432606ec8c90ad50","j22bf973b379b780e":"j22bf973b379b780e","j3b65587972d574e7":"j3b65587972d574e7","j67487e7602c757aa":"j67487e7602c757aa","j44766d28d7583dd0":"j44766d28d7583dd0","j9b0a38e9571e07ac":"j9b0a38e9571e07ac","j1acb30767f87dd46":"j1acb30767f87dd46","jcc67ccf84325a1e7":"jcc67ccf84325a1e7","j4c0044416e1c0391":"j4c0044416e1c0391","jdebd258df684f891":"jdebd258df684f891","j3c3c9f2500e5c549":"j3c3c9f2500e5c549","jfc98e1798e9eb779":"jfc98e1798e9eb779","ja0ae2dd1221ea75c":"ja0ae2dd1221ea75c","jfb252c87e3a3f361":"jfb252c87e3a3f361","j2bfd1c39af2add52":"j2bfd1c39af2add52","jfacdfefa20b918a9":"jfacdfefa20b918a9","j6626adde17152f2c":"j6626adde17152f2c","j8c2856438bf77423":"j8c2856438bf77423","j67bcf38480a8a845":"j67bcf38480a8a845","jd40fc3d41d214218":"jd40fc3d41d214218","j42c7d8ad1a347e54":"j42c7d8ad1a347e54","j609598ca83dc2bce":"j609598ca83dc2bce","j3c9d1b110d1a5202":"j3c9d1b110d1a5202","jb75c937e48a3c87c":"jb75c937e48a3c87c","j1213e955c5d1e7b6":"j1213e955c5d1e7b6","j2042538a4c158a2a":"j2042538a4c158a2a","j626822ec0dc6aa3f":"j626822ec0dc6aa3f","jf72cf1b18404fe64":"jf72cf1b18404fe64","j634aa7470e9d5d2f":"j634aa7470e9d5d2f","j787025139e9c9e25":"j787025139e9c9e25","jc8501980b753b74a":"jc8501980b753b74a","j8ce5bbacc17a8485":"j8ce5bbacc17a8485","ja98750138794b489":"ja98750138794b489","j31ebd350be112373":"j31ebd350be112373","jb1f20a4fe9ebba57":"jb1f20a4fe9ebba57","j85bd2e45a15099d6":"j85bd2e45a15099d6","jb7dc5825a22669ca":"jb7dc5825a22669ca","j40aab7c8290e203f":"j40aab7c8290e203f","jbc767a23bd431278":"jbc767a23bd431278","j86ce4feb55840d42":"j86ce4feb55840d42","j02258665cb988a52":"j02258665cb988a52","j9fc081a7fb4a7613":"j9fc081a7fb4a7613","jd9dd9c0bcbc8f69a":"jd9dd9c0bcbc8f69a","j6a48b2db1e46bdd3":"j6a48b2db1e46bdd3","jbd1c4eed0737e0c6":"jbd1c4eed0737e0c6","j8572e90f51346f79":"j8572e90f51346f79","jd84d2b1a42828f1c":"jd84d2b1a42828f1c","j3388b2507cd249bc":"j3388b2507cd249bc","j9b4258b839e0def5":"j9b4258b839e0def5","j24aeafce0fe226d6":"j24aeafce0fe226d6","j6ebdf8fc183aefc5":"j6ebdf8fc183aefc5","j6ed3c09272ec66c3":"j6ed3c09272ec66c3","je4a84c72759fa89b":"je4a84c72759fa89b","j503e2c58087a6d87":"j503e2c58087a6d87","j3f6faa79ff2581dc":"j3f6faa79ff2581dc","jf211f6d5192c8b9d":"jf211f6d5192c8b9d","jaaae80dc3c80ad39":"jaaae80dc3c80ad39","j426670fc2ce0aab6":"j426670fc2ce0aab6","j75c9f6df205572dc":"j75c9f6df205572dc","j54e6dee37661e518":"j54e6dee37661e518","j24d821a266a10163":"j24d821a266a10163","j7911b10b709da323":"j7911b10b709da323","j674da5b6d302f25e":"j674da5b6d302f25e","je57d31520baef118":"je57d31520baef118","j8062692cbc70b4de":"j8062692cbc70b4de","j957e4a0e18e207c5":"j957e4a0e18e207c5","j051335ae4c4bdb80":"j051335ae4c4bdb80","j08aa4a298c93d3e8":"j08aa4a298c93d3e8","jcb8c6d3707d55ac8":"jcb8c6d3707d55ac8","j4c7a61dcb2931710":"j4c7a61dcb2931710","j28e24f72a1a9bb34":"j28e24f72a1a9bb34","j40ff5e2c4c1e83e9":"j40ff5e2c4c1e83e9","j2fd072ea9d80aebe":"j2fd072ea9d80aebe","j9720323de2dc7607":"j9720323de2dc7607","j4db2fced7f7a17bc":"j4db2fced7f7a17bc","j4ced32eeddd0fd0a":"j4ced32eeddd0fd0a","je76597249ca279fb":"je76597249ca279fb","jfbfa4a2f046fdd97":"jfbfa4a2f046fdd97","jc89d34812f8e5356":"jc89d34812f8e5356","j57b4edda712c4951":"j57b4edda712c4951","j02ad468a9010c973":"j02ad468a9010c973","jedc857b447dd0523":"jedc857b447dd0523","j23e5d22f31cce568":"j23e5d22f31cce568","j1c9fc349d0ba5400":"j1c9fc349d0ba5400","jdf9921f4b963c01a":"jdf9921f4b963c01a","j16d6c21e8d93471a":"j16d6c21e8d93471a","jddc3ff1a6b8d1101":"jddc3ff1a6b8d1101","jefbc224d1fe59d47":"jefbc224d1fe59d47","jdc9c79b597c49fab":"jdc9c79b597c49fab","j7f4037e35097f698":"j7f4037e35097f698","j6eef5ad3271f5b17":"j6eef5ad3271f5b17","j0fb6ce5edfb0376c":"j0fb6ce5edfb0376c","j0009fa3a67ecc48c":"j0009fa3a67ecc48c","j93f197938f435d8f":"j93f197938f435d8f","jcdb6ffbc4ed8ab5c":"jcdb6ffbc4ed8ab5c","j1d7fc4fb31cac102":"j1d7fc4fb31cac102","j4b991c521969c52c":"j4b991c521969c52c","j49884bee0afd042a":"j49884bee0afd042a","jbc55decf49be9000":"jbc55decf49be9000","j2b4090be8ac8eb1c":"j2b4090be8ac8eb1c","jdcc415471738116c":"jdcc415471738116c","jb46ac7f1b19e9433":"jb46ac7f1b19e9433","j48419670fb449c21":"j48419670fb449c21","j6f38f9e0a8ba99d4":"j6f38f9e0a8ba99d4","jbb09d56eb49defd8":"jbb09d56eb49defd8","j1059cbcf01444549":"j1059cbcf01444549","j39f826c8272a08e8":"j39f826c8272a08e8","j1d9bd72955c90f2e":"j1d9bd72955c90f2e","j78420ce682c11456":"j78420ce682c11456","jc39e14c2dd0fe643":"jc39e14c2dd0fe643","jb6b845b50084c3c7":"jb6b845b50084c3c7","j54c8b64e4ff1cc3e":"j54c8b64e4ff1cc3e","jbeb7416b9a5a7a53":"jbeb7416b9a5a7a53","jc2e4d90e856d472e":"jc2e4d90e856d472e","j598ce73b4f36786c":"j598ce73b4f36786c","jf07055e9c0ad4c79":"jf07055e9c0ad4c79","j7e59b94d965ef445":"j7e59b94d965ef445","j9b22296b537e058c":"j9b22296b537e058c","j7ab976464e3bc4eb":"j7ab976464e3bc4eb","j6b7cea45fed5fcc3":"j6b7cea45fed5fcc3","jaef105040501d321":"jaef105040501d321","jb403509a48dc1e8b":"jb403509a48dc1e8b","jf5492145a0040aa7":"jf5492145a0040aa7","j38ef5ef9a37c3f91":"j38ef5ef9a37c3f91","jc886694a156dc577":"jc886694a156dc577","j46ffba46636c0c6f":"j46ffba46636c0c6f","j1b41c871cf129689":"j1b41c871cf129689","j7ba1986ba49dd595":"j7ba1986ba49dd595","j6812ecb47185d279":"j6812ecb47185d279","j62b14e70387844c7":"j62b14e70387844c7","j8b6a2fd9e3cb4bb9":"j8b6a2fd9e3cb4bb9","j6d155e2b897d7c1a":"j6d155e2b897d7c1a","ja76428a997675ff8":"ja76428a997675ff8","j0e09234f64d3c092":"j0e09234f64d3c092","jce70efa5103be8a6":"jce70efa5103be8a6","j5449ae343ec3822c":"j5449ae343ec3822c","jc11bf5b426e83635":"jc11bf5b426e83635","jbc8e2145b1d6a51b":"jbc8e2145b1d6a51b","jbeae22cf9ef826f8":"jbeae22cf9ef826f8","j1ceb416518343a80":"j1ceb416518343a80","j3cab028c447f4418":"j3cab028c447f4418","jf75b9e43bedc545c":"jf75b9e43bedc545c","j3d1b1981b8689b20":"j3d1b1981b8689b20","j046d61111e1697e3":"j046d61111e1697e3","jfb514df3d323aeae":"jfb514df3d323aeae","jeb0491e55309a533":"jeb0491e55309a533","jca70f7afd7c14a79":"jca70f7afd7c14a79","j192e41a5a049ad46":"j192e41a5a049ad46","j5e973e097992c49f":"j5e973e097992c49f","j8739ee6c5b497a91":"j8739ee6c5b497a91","jc01211c90bacc4b5":"jc01211c90bacc4b5","jf876f994cd82c3bf":"jf876f994cd82c3bf","j5cad562704f3a601":"j5cad562704f3a601","j053d4debea458d5b":"j053d4debea458d5b","j43179cd4704afef6":"j43179cd4704afef6","jb933040b2ab766c5":"jb933040b2ab766c5","jf8535fc8b586ac59":"jf8535fc8b586ac59","j7e74e82abcc6314c":"j7e74e82abcc6314c","j3f2f5a389179e0b1":"j3f2f5a389179e0b1","jcf1ce887ae0a9bbb":"jcf1ce887ae0a9bbb","jeeb6d5cfabe80846":"jeeb6d5cfabe80846","j820328a1b143dfb7":"j820328a1b143dfb7"};const TYPES=[{"id":"j7c4bc28222f10ee2","lv":4},{"id":"jc74e3662482540a2","lv":4},{"id":"j662527ebf559068b","lv":2},{"id":"j1d7f57fca9662a37","lv":2},{"id":"j5fdab9915fd427cd","lv":3},{"id":"jf0c03e22501b17f9","lv":4},{"id":"j5c948506283e9c25","lv":1},{"id":"jbfd15b3d570f9da3","lv":4},{"id":"j4fcc2e5da67bdb2a","lv":3},{"id":"j432606ec8c90ad50","lv":4},{"id":"j22bf973b379b780e","lv":4},{"id":"j3b65587972d574e7","lv":2},{"id":"j67487e7602c757aa","lv":3},{"id":"j44766d28d7583dd0","lv":3},{"id":"j9b0a38e9571e07ac","lv":2},{"id":"j1acb30767f87dd46","lv":4},{"id":"jcc67ccf84325a1e7","lv":4},{"id":"j4c0044416e1c0391","lv":4},{"id":"jdebd258df684f891","lv":2},{"id":"j3c3c9f2500e5c549","lv":1},{"id":"jfc98e1798e9eb779","lv":2},{"id":"ja0ae2dd1221ea75c","lv":3},{"id":"jfb252c87e3a3f361","lv":2},{"id":"j2bfd1c39af2add52","lv":2},{"id":"jfacdfefa20b918a9","lv":4},{"id":"j6626adde17152f2c","lv":4},{"id":"j8c2856438bf77423","lv":2},{"id":"j67bcf38480a8a845","lv":3},{"id":"jd40fc3d41d214218","lv":4},{"id":"j42c7d8ad1a347e54","lv":4},{"id":"j609598ca83dc2bce","lv":4},{"id":"j3c9d1b110d1a5202","lv":4},{"id":"jb75c937e48a3c87c","lv":4},{"id":"j1213e955c5d1e7b6","lv":4},{"id":"j2042538a4c158a2a","lv":4},{"id":"j626822ec0dc6aa3f","lv":1},{"id":"jf72cf1b18404fe64","lv":1},{"id":"j634aa7470e9d5d2f","lv":4},{"id":"j787025139e9c9e25","lv":4},{"id":"jc8501980b753b74a","lv":4},{"id":"j8ce5bbacc17a8485","lv":4},{"id":"ja98750138794b489","lv":4},{"id":"j31ebd350be112373","lv":1},{"id":"jb1f20a4fe9ebba57","lv":4},{"id":"j85bd2e45a15099d6","lv":4},{"id":"jb7dc5825a22669ca","lv":1},{"id":"j40aab7c8290e203f","lv":1},{"id":"jbc767a23bd431278","lv":4},{"id":"j86ce4feb55840d42","lv":4},{"id":"j02258665cb988a52","lv":2},{"id":"j9fc081a7fb4a7613","lv":1},{"id":"jd9dd9c0bcbc8f69a","lv":3},{"id":"j6a48b2db1e46bdd3","lv":4},{"id":"jbd1c4eed0737e0c6","lv":2},{"id":"j8572e90f51346f79","lv":1},{"id":"jd84d2b1a42828f1c","lv":3},{"id":"j3388b2507cd249bc","lv":4},{"id":"j9b4258b839e0def5","lv":3},{"id":"j24aeafce0fe226d6","lv":4},{"id":"j6ebdf8fc183aefc5","lv":1},{"id":"j6ed3c09272ec66c3","lv":2},{"id":"je4a84c72759fa89b","lv":2},{"id":"j503e2c58087a6d87","lv":3},{"id":"j3f6faa79ff2581dc","lv":2},{"id":"jf211f6d5192c8b9d","lv":3},{"id":"jaaae80dc3c80ad39","lv":3},{"id":"j426670fc2ce0aab6","lv":3},{"id":"j75c9f6df205572dc","lv":3},{"id":"j54e6dee37661e518","lv":4},{"id":"j24d821a266a10163","lv":1},{"id":"j7911b10b709da323","lv":4},{"id":"j674da5b6d302f25e","lv":4},{"id":"je57d31520baef118","lv":4},{"id":"j8062692cbc70b4de","lv":1},{"id":"j957e4a0e18e207c5","lv":1},{"id":"j051335ae4c4bdb80","lv":1},{"id":"j08aa4a298c93d3e8","lv":1},{"id":"jcb8c6d3707d55ac8","lv":1},{"id":"j4c7a61dcb2931710","lv":1},{"id":"j28e24f72a1a9bb34","lv":1},{"id":"j40ff5e2c4c1e83e9","lv":4},{"id":"j2fd072ea9d80aebe","lv":4},{"id":"j9720323de2dc7607","lv":4},{"id":"j4db2fced7f7a17bc","lv":4},{"id":"j4ced32eeddd0fd0a","lv":4},{"id":"je76597249ca279fb","lv":4},{"id":"jfbfa4a2f046fdd97","lv":4},{"id":"jc89d34812f8e5356","lv":4},{"id":"j57b4edda712c4951","lv":1},{"id":"j02ad468a9010c973","lv":2},{"id":"jedc857b447dd0523","lv":1},{"id":"j23e5d22f31cce568","lv":1},{"id":"j1c9fc349d0ba5400","lv":2},{"id":"jdf9921f4b963c01a","lv":1},{"id":"j16d6c21e8d93471a","lv":2},{"id":"jddc3ff1a6b8d1101","lv":1},{"id":"jefbc224d1fe59d47","lv":2},{"id":"jdc9c79b597c49fab","lv":1},{"id":"j7f4037e35097f698","lv":1},{"id":"j6eef5ad3271f5b17","lv":1},{"id":"j0fb6ce5edfb0376c","lv":3},{"id":"j0009fa3a67ecc48c","lv":1},{"id":"j93f197938f435d8f","lv":1},{"id":"jcdb6ffbc4ed8ab5c","lv":1},{"id":"j1d7fc4fb31cac102","lv":1},{"id":"j4b991c521969c52c","lv":4},{"id":"j49884bee0afd042a","lv":3},{"id":"jbc55decf49be9000","lv":2},{"id":"j2b4090be8ac8eb1c","lv":1},{"id":"jdcc415471738116c","lv":3},{"id":"jb46ac7f1b19e9433","lv":2},{"id":"j48419670fb449c21","lv":3},{"id":"j6f38f9e0a8ba99d4","lv":3},{"id":"jbb09d56eb49defd8","lv":3},{"id":"j1059cbcf01444549","lv":1},{"id":"j39f826c8272a08e8","lv":1},{"id":"j1d9bd72955c90f2e","lv":1},{"id":"j78420ce682c11456","lv":1},{"id":"jc39e14c2dd0fe643","lv":1},{"id":"jb6b845b50084c3c7","lv":1},{"id":"j54c8b64e4ff1cc3e","lv":2},{"id":"jbeb7416b9a5a7a53","lv":1},{"id":"jc2e4d90e856d472e","lv":1},{"id":"j598ce73b4f36786c","lv":1},{"id":"jf07055e9c0ad4c79","lv":2},{"id":"j7e59b94d965ef445","lv":3},{"id":"j9b22296b537e058c","lv":3},{"id":"j7ab976464e3bc4eb","lv":2},{"id":"j6b7cea45fed5fcc3","lv":1},{"id":"jaef105040501d321","lv":1},{"id":"jb403509a48dc1e8b","lv":1},{"id":"jf5492145a0040aa7","lv":2},{"id":"j38ef5ef9a37c3f91","lv":1},{"id":"jc886694a156dc577","lv":1},{"id":"j46ffba46636c0c6f","lv":1},{"id":"j1b41c871cf129689","lv":1},{"id":"j7ba1986ba49dd595","lv":4},{"id":"j6812ecb47185d279","lv":2},{"id":"j62b14e70387844c7","lv":2},{"id":"j8b6a2fd9e3cb4bb9","lv":2},{"id":"j6d155e2b897d7c1a","lv":1},{"id":"ja76428a997675ff8","lv":3},{"id":"j0e09234f64d3c092","lv":4},{"id":"jce70efa5103be8a6","lv":1},{"id":"j5449ae343ec3822c","lv":4},{"id":"jc11bf5b426e83635","lv":3},{"id":"jbc8e2145b1d6a51b","lv":1},{"id":"jbeae22cf9ef826f8","lv":3},{"id":"j1ceb416518343a80","lv":1},{"id":"j3cab028c447f4418","lv":1},{"id":"jf75b9e43bedc545c","lv":1},{"id":"j3d1b1981b8689b20","lv":2},{"id":"j046d61111e1697e3","lv":1},{"id":"jfb514df3d323aeae","lv":1},{"id":"jeb0491e55309a533","lv":3},{"id":"jca70f7afd7c14a79","lv":3},{"id":"j192e41a5a049ad46","lv":3},{"id":"j5e973e097992c49f","lv":3},{"id":"j8739ee6c5b497a91","lv":3},{"id":"jc01211c90bacc4b5","lv":3},{"id":"jf876f994cd82c3bf","lv":2},{"id":"j5cad562704f3a601","lv":2},{"id":"j053d4debea458d5b","lv":2},{"id":"j43179cd4704afef6","lv":3},{"id":"jb933040b2ab766c5","lv":2},{"id":"jf8535fc8b586ac59","lv":2},{"id":"j7e74e82abcc6314c","lv":2},{"id":"j3f2f5a389179e0b1","lv":4},{"id":"jcf1ce887ae0a9bbb","lv":4},{"id":"jeeb6d5cfabe80846","lv":4},{"id":"j820328a1b143dfb7","lv":2}];
REGISTER({unit:"62-06-01",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
