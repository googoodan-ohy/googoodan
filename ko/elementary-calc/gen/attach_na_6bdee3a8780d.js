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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_6bdee3a8780d";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j1775742b39faa705":"j1775742b39faa705","j5f37affb7d46fd0d":"j5f37affb7d46fd0d","jfcdce8a3824b2862":"jfcdce8a3824b2862","j89b478c478406764":"j89b478c478406764","jb7cf2827876bf90a":"jb7cf2827876bf90a","j9309bca6988c295b":"j9309bca6988c295b","jd6d5f68f918ac6ad":"jd6d5f68f918ac6ad","j7190f0c85276aa3d":"j7190f0c85276aa3d","j79e2aaaaecda2c9e":"j79e2aaaaecda2c9e","j76026fa6b5a5c8a3":"j76026fa6b5a5c8a3","j7cb02a67c7f1c0b3":"j7cb02a67c7f1c0b3","j30259298ab27c312":"j30259298ab27c312","j3f3f532d3dbff568":"j3f3f532d3dbff568","jd7200137916d4103":"jd7200137916d4103","j08001d391ddebb76":"j08001d391ddebb76","j0d54f54e50c7c39e":"j0d54f54e50c7c39e","j29843cb5aab68c33":"j29843cb5aab68c33","jf0ac182d0da430fa":"jf0ac182d0da430fa","jc942cc08b8bef0bd":"jc942cc08b8bef0bd","j8b0563aa1f50f452":"j8b0563aa1f50f452","j535a426ea081afe7":"j535a426ea081afe7","jfe634c3138c77d2d":"jfe634c3138c77d2d","jc71ea902eb5154c7":"jc71ea902eb5154c7","j235b9fd809bfcd4d":"j235b9fd809bfcd4d","ja0b0728674475cfa":"ja0b0728674475cfa","ja7b8c6d6c8a06617":"ja7b8c6d6c8a06617","j14826bd751aadfa4":"j14826bd751aadfa4","j962ff68aa58978d5":"j962ff68aa58978d5","j3cccf0a9c2cbedd7":"j3cccf0a9c2cbedd7","je0b274fddef6cee0":"je0b274fddef6cee0","j9e8f7d6745292679":"j9e8f7d6745292679","jaa5099d1485d86d7":"jaa5099d1485d86d7","j7b3d7b878341fcf9":"j7b3d7b878341fcf9","j4e37bef209e69ddc":"j4e37bef209e69ddc","j009bc6eca1415da8":"j009bc6eca1415da8","j7f4927b1afc4bd8b":"j7f4927b1afc4bd8b","jaa708b945f702300":"jaa708b945f702300","j044d06de297ea983":"j044d06de297ea983","j2a46fa17c3c97bde":"j2a46fa17c3c97bde","j8dd7edaeb6cb3c56":"j8dd7edaeb6cb3c56","j6254f9a05a575bd6":"j6254f9a05a575bd6","j4609da59031a195b":"j4609da59031a195b","je7025b55e06b4716":"je7025b55e06b4716","jadc170af1bd59321":"jadc170af1bd59321","j7d849a0682aa72cd":"j7d849a0682aa72cd","j4b0bc5fd512adf16":"j4b0bc5fd512adf16","j96af74b950cd8b99":"j96af74b950cd8b99","ja6a93c4575132974":"ja6a93c4575132974","j9ab881479d6da8a4":"j9ab881479d6da8a4","j69b0245edef18d60":"j69b0245edef18d60","jb47d8e8101d5f2ca":"jb47d8e8101d5f2ca","j78f2502696a12194":"j78f2502696a12194","j1b06ac9085d73686":"j1b06ac9085d73686","j9082c67ceface78f":"j9082c67ceface78f","j8164b58c8f30a670":"j8164b58c8f30a670","jef4d2dfc420dd0f9":"jef4d2dfc420dd0f9","j71dae6d6ebe1c537":"j71dae6d6ebe1c537","j6d3544e9e36a9361":"j6d3544e9e36a9361","j096d413ebdfbbea5":"j096d413ebdfbbea5","jc7521bb902489b28":"jc7521bb902489b28","jc2436193775a8eb2":"jc2436193775a8eb2","j20e742a24628df45":"j20e742a24628df45","j8e6a5b68ea4ac708":"j8e6a5b68ea4ac708","jce84bb6ef83b9b65":"jce84bb6ef83b9b65","jd18b3f7ede562afa":"jd18b3f7ede562afa","jb25a22daf692d2fb":"jb25a22daf692d2fb","jd1819b12b12eb333":"jd1819b12b12eb333","jae8f99dc531c687a":"jae8f99dc531c687a","j46a2196d24967f41":"j46a2196d24967f41","j01c2a73e284b115b":"j01c2a73e284b115b","jb739acbd5a276cac":"jb739acbd5a276cac","je3a19f46525f8240":"je3a19f46525f8240","jcd2fdf24e9571cb1":"jcd2fdf24e9571cb1","j42199f52fd5a0d18":"j42199f52fd5a0d18","j8dd6dcfb82791a8c":"j8dd6dcfb82791a8c","j3b27e588c4e4fb3e":"j3b27e588c4e4fb3e","jd3068185c0985ed3":"jd3068185c0985ed3","j77ba41686e51d8c4":"j77ba41686e51d8c4","j9c4aba474070910c":"j9c4aba474070910c","j28017bb453b1dad6":"j28017bb453b1dad6","jd8423a3e6914f1a0":"jd8423a3e6914f1a0","jd5b23d98697520dd":"jd5b23d98697520dd","j742d1797a6cd1608":"j742d1797a6cd1608","j98f0d0b45ddea4b8":"j98f0d0b45ddea4b8","j0d2167609bfa5c9a":"j0d2167609bfa5c9a","j8cb1ce5d4f4cf68b":"j8cb1ce5d4f4cf68b","jb989be4b0d2d3fbc":"jb989be4b0d2d3fbc","j10d2ac4b0b6edb65":"j10d2ac4b0b6edb65","j52ce2875e18c9d24":"j52ce2875e18c9d24","j1626f3ac5ac170b9":"j1626f3ac5ac170b9","j8a152602d09cf0af":"j8a152602d09cf0af","jba93e92b6feb7fbc":"jba93e92b6feb7fbc","j6e7bf8addb4677f5":"j6e7bf8addb4677f5","j714715fbac4bdf59":"j714715fbac4bdf59","j4346cc46936ee690":"j4346cc46936ee690","j3f3492656a08413d":"j3f3492656a08413d","jd48899e9e04d2b89":"jd48899e9e04d2b89","je941e45bd2e3130b":"je941e45bd2e3130b","j6ede077fff1f82f8":"j6ede077fff1f82f8","jeb23160c090248e6":"jeb23160c090248e6","j234bb3d64364985f":"j234bb3d64364985f","jc4759ba011910ab8":"jc4759ba011910ab8","ja4fa5aa68c12a050":"ja4fa5aa68c12a050","j89984267dfe08f2c":"j89984267dfe08f2c","j323db00392f3950d":"j323db00392f3950d","j6d2308db978121c9":"j6d2308db978121c9","j206e41c082ee68ac":"j206e41c082ee68ac","j7d5a828b4fbd35d2":"j7d5a828b4fbd35d2","jdf5591c637389e80":"jdf5591c637389e80","j83a5e77f465aad59":"j83a5e77f465aad59","jd6fc6255e72b1047":"jd6fc6255e72b1047","j104cd73e793db20a":"j104cd73e793db20a","j81831849bb68fd6c":"j81831849bb68fd6c","jcbb77fc9eb12e87f":"jcbb77fc9eb12e87f","j56d761363826f3ab":"j56d761363826f3ab","j53e7c44f2c90eaef":"j53e7c44f2c90eaef","jbe0d769b414899df":"jbe0d769b414899df","j2d78ce351378e157":"j2d78ce351378e157","j5f5729b521778906":"j5f5729b521778906","j2dbf35f4d463bf48":"j2dbf35f4d463bf48","jc8a132f240fdb551":"jc8a132f240fdb551","jee1ee8200afb289c":"jee1ee8200afb289c","j10f91c446449ebd9":"j10f91c446449ebd9","jdfbaf3c336bd9229":"jdfbaf3c336bd9229","jbf3e1883ca9668e8":"jbf3e1883ca9668e8","j1fea4667861df510":"j1fea4667861df510","j95ef07633874b554":"j95ef07633874b554","jbc78ccfa68c0625d":"jbc78ccfa68c0625d","j2a1943c141297d9a":"j2a1943c141297d9a","jfc9fdf9e0f9b8c12":"jfc9fdf9e0f9b8c12","j7fbd29aba9086918":"j7fbd29aba9086918","j6f2f60ebb4a86cc5":"j6f2f60ebb4a86cc5","j2b13ac2e876d2be1":"j2b13ac2e876d2be1","j664f77ab020b560a":"j664f77ab020b560a","j9e2d045d5d6881c2":"j9e2d045d5d6881c2","j7530c5c4bcc62da2":"j7530c5c4bcc62da2","j986af8221c3faa5b":"j986af8221c3faa5b","jcb5449e3285f301e":"jcb5449e3285f301e"};const TYPES=[{"id":"j1775742b39faa705","lv":3},{"id":"j5f37affb7d46fd0d","lv":3},{"id":"jfcdce8a3824b2862","lv":3},{"id":"j89b478c478406764","lv":3},{"id":"jb7cf2827876bf90a","lv":4},{"id":"j9309bca6988c295b","lv":3},{"id":"jd6d5f68f918ac6ad","lv":2},{"id":"j7190f0c85276aa3d","lv":1},{"id":"j79e2aaaaecda2c9e","lv":3},{"id":"j76026fa6b5a5c8a3","lv":3},{"id":"j7cb02a67c7f1c0b3","lv":3},{"id":"j30259298ab27c312","lv":3},{"id":"j3f3f532d3dbff568","lv":2},{"id":"jd7200137916d4103","lv":2},{"id":"j08001d391ddebb76","lv":3},{"id":"j0d54f54e50c7c39e","lv":3},{"id":"j29843cb5aab68c33","lv":3},{"id":"jf0ac182d0da430fa","lv":2},{"id":"jc942cc08b8bef0bd","lv":4},{"id":"j8b0563aa1f50f452","lv":3},{"id":"j535a426ea081afe7","lv":2},{"id":"jfe634c3138c77d2d","lv":4},{"id":"jc71ea902eb5154c7","lv":3},{"id":"j235b9fd809bfcd4d","lv":4},{"id":"ja0b0728674475cfa","lv":4},{"id":"ja7b8c6d6c8a06617","lv":1},{"id":"j14826bd751aadfa4","lv":4},{"id":"j962ff68aa58978d5","lv":3},{"id":"j3cccf0a9c2cbedd7","lv":3},{"id":"je0b274fddef6cee0","lv":2},{"id":"j9e8f7d6745292679","lv":2},{"id":"jaa5099d1485d86d7","lv":2},{"id":"j7b3d7b878341fcf9","lv":3},{"id":"j4e37bef209e69ddc","lv":3},{"id":"j009bc6eca1415da8","lv":4},{"id":"j7f4927b1afc4bd8b","lv":3},{"id":"jaa708b945f702300","lv":2},{"id":"j044d06de297ea983","lv":4},{"id":"j2a46fa17c3c97bde","lv":4},{"id":"j8dd7edaeb6cb3c56","lv":3},{"id":"j6254f9a05a575bd6","lv":3},{"id":"j4609da59031a195b","lv":3},{"id":"je7025b55e06b4716","lv":3},{"id":"jadc170af1bd59321","lv":4},{"id":"j7d849a0682aa72cd","lv":4},{"id":"j4b0bc5fd512adf16","lv":4},{"id":"j96af74b950cd8b99","lv":4},{"id":"ja6a93c4575132974","lv":4},{"id":"j9ab881479d6da8a4","lv":3},{"id":"j69b0245edef18d60","lv":3},{"id":"jb47d8e8101d5f2ca","lv":1},{"id":"j78f2502696a12194","lv":2},{"id":"j1b06ac9085d73686","lv":1},{"id":"j9082c67ceface78f","lv":1},{"id":"j8164b58c8f30a670","lv":1},{"id":"jef4d2dfc420dd0f9","lv":3},{"id":"j71dae6d6ebe1c537","lv":3},{"id":"j6d3544e9e36a9361","lv":4},{"id":"j096d413ebdfbbea5","lv":3},{"id":"jc7521bb902489b28","lv":3},{"id":"jc2436193775a8eb2","lv":3},{"id":"j20e742a24628df45","lv":1},{"id":"j8e6a5b68ea4ac708","lv":1},{"id":"jce84bb6ef83b9b65","lv":1},{"id":"jd18b3f7ede562afa","lv":3},{"id":"jb25a22daf692d2fb","lv":3},{"id":"jd1819b12b12eb333","lv":2},{"id":"jae8f99dc531c687a","lv":1},{"id":"j46a2196d24967f41","lv":2},{"id":"j01c2a73e284b115b","lv":1},{"id":"jb739acbd5a276cac","lv":1},{"id":"je3a19f46525f8240","lv":2},{"id":"jcd2fdf24e9571cb1","lv":1},{"id":"j42199f52fd5a0d18","lv":1},{"id":"j8dd6dcfb82791a8c","lv":1},{"id":"j3b27e588c4e4fb3e","lv":1},{"id":"jd3068185c0985ed3","lv":1},{"id":"j77ba41686e51d8c4","lv":2},{"id":"j9c4aba474070910c","lv":1},{"id":"j28017bb453b1dad6","lv":4},{"id":"jd8423a3e6914f1a0","lv":4},{"id":"jd5b23d98697520dd","lv":3},{"id":"j742d1797a6cd1608","lv":2},{"id":"j98f0d0b45ddea4b8","lv":1},{"id":"j0d2167609bfa5c9a","lv":4},{"id":"j8cb1ce5d4f4cf68b","lv":4},{"id":"jb989be4b0d2d3fbc","lv":4},{"id":"j10d2ac4b0b6edb65","lv":4},{"id":"j52ce2875e18c9d24","lv":3},{"id":"j1626f3ac5ac170b9","lv":3},{"id":"j8a152602d09cf0af","lv":3},{"id":"jba93e92b6feb7fbc","lv":2},{"id":"j6e7bf8addb4677f5","lv":1},{"id":"j714715fbac4bdf59","lv":1},{"id":"j4346cc46936ee690","lv":1},{"id":"j3f3492656a08413d","lv":1},{"id":"jd48899e9e04d2b89","lv":1},{"id":"je941e45bd2e3130b","lv":1},{"id":"j6ede077fff1f82f8","lv":2},{"id":"jeb23160c090248e6","lv":1},{"id":"j234bb3d64364985f","lv":2},{"id":"jc4759ba011910ab8","lv":1},{"id":"ja4fa5aa68c12a050","lv":2},{"id":"j89984267dfe08f2c","lv":1},{"id":"j323db00392f3950d","lv":1},{"id":"j6d2308db978121c9","lv":1},{"id":"j206e41c082ee68ac","lv":3},{"id":"j7d5a828b4fbd35d2","lv":1},{"id":"jdf5591c637389e80","lv":1},{"id":"j83a5e77f465aad59","lv":2},{"id":"jd6fc6255e72b1047","lv":1},{"id":"j104cd73e793db20a","lv":4},{"id":"j81831849bb68fd6c","lv":3},{"id":"jcbb77fc9eb12e87f","lv":1},{"id":"j56d761363826f3ab","lv":1},{"id":"j53e7c44f2c90eaef","lv":4},{"id":"jbe0d769b414899df","lv":4},{"id":"j2d78ce351378e157","lv":4},{"id":"j5f5729b521778906","lv":1},{"id":"j2dbf35f4d463bf48","lv":1},{"id":"jc8a132f240fdb551","lv":1},{"id":"jee1ee8200afb289c","lv":2},{"id":"j10f91c446449ebd9","lv":4},{"id":"jdfbaf3c336bd9229","lv":3},{"id":"jbf3e1883ca9668e8","lv":3},{"id":"j1fea4667861df510","lv":3},{"id":"j95ef07633874b554","lv":3},{"id":"jbc78ccfa68c0625d","lv":1},{"id":"j2a1943c141297d9a","lv":2},{"id":"jfc9fdf9e0f9b8c12","lv":3},{"id":"j7fbd29aba9086918","lv":2},{"id":"j6f2f60ebb4a86cc5","lv":3},{"id":"j2b13ac2e876d2be1","lv":1},{"id":"j664f77ab020b560a","lv":1},{"id":"j9e2d045d5d6881c2","lv":1},{"id":"j7530c5c4bcc62da2","lv":1},{"id":"j986af8221c3faa5b","lv":1},{"id":"jcb5449e3285f301e","lv":1}];
REGISTER({unit:"52-06-02",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');if(String(t)==="jd48899e9e04d2b89"){const m=String(x.q||"").match(/\uC704\uC778\uC804\s*(\d+)\uAD8C\uACFC\s*\uB9CC\uD654\uCC45\s*(\d+)\uAD8C/);if(m){const bio=Number(m[1]),comic=Number(m[2]),total=bio+comic;let a=bio,b=total;const gcd=(u,v)=>v?gcd(v,u%v):u,g=gcd(a,b);a/=g;b/=g;const correct=`$\\frac{${a}}{${b}}$`;x.c=(x.c||[]).slice();let ix=x.c.indexOf(correct);if(ix<0){x.c[0]=correct;ix=0;}x.a=ix+1;x.e=`\uC804\uCCB4 ${total}\uAD8C \uC911 \uC704\uC778\uC804\uC774 ${bio}\uAD8C\uC774\uBBC0\uB85C \uAFBC\uB0B8 \uCC45\uC774 \uC704\uC778\uC804\uC77C \uAC00\uB2A5\uC131\uC740 ${correct}\uC785\uB2C8\uB2E4. \uC815\uB2F5\uC740 ${String.fromCharCode(9311+ix+1)}\uC785\uB2C8\uB2E4.`;}}return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
