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
const P="native_31f6ae7d0d8effca988f",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_c0d5e44046aa";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"jf2c86c2bbc90da17":"jf2c86c2bbc90da17","j7e2a497592fb6a15":"j7e2a497592fb6a15","j5cae8172aa6fccdb":"j5cae8172aa6fccdb","j1cb2c95e89b17088":"j1cb2c95e89b17088","jf61b3853f766729c":"jf61b3853f766729c","j8ae62867e130a7eb":"j8ae62867e130a7eb","j47b3c43b0dcad9e9":"j47b3c43b0dcad9e9","j3d4e06a3e5d50643":"j3d4e06a3e5d50643","j589aa15b1dea66af":"j589aa15b1dea66af","ja8b6e40be874b891":"ja8b6e40be874b891","j77f70c966ef95857":"j77f70c966ef95857","jd8aa0c360a609baa":"jd8aa0c360a609baa","jd60512e1fe6e15aa":"jd60512e1fe6e15aa","j003039984acb89f4":"j003039984acb89f4","j6eb72ba130ca392e":"j6eb72ba130ca392e","jb6442ed82319a942":"jb6442ed82319a942","jf5d11a48c20dd4e8":"jf5d11a48c20dd4e8","j1c1792692c83cb0d":"j1c1792692c83cb0d","jf2ee6c41a8015d00":"jf2ee6c41a8015d00","jd41608f5876dbfec":"jd41608f5876dbfec","jcc099ff5a9640d76":"jcc099ff5a9640d76","j52da5899842a09a4":"j52da5899842a09a4","j0488a8f14f81f68b":"j0488a8f14f81f68b","j11a1a4229b9f1364":"j11a1a4229b9f1364","j2c4cd8d85292cebf":"j2c4cd8d85292cebf","jb1080b776b56621c":"jb1080b776b56621c","j70f85b9bd6506e65":"j70f85b9bd6506e65","jc3a1f95bde6b8dff":"jc3a1f95bde6b8dff","j0ca601a677f85e94":"j0ca601a677f85e94","j9433ca92c4ef1445":"j9433ca92c4ef1445","jee597e543a1a9d10":"jee597e543a1a9d10","j259190255a7eac92":"j259190255a7eac92","j89218935122a71a1":"j89218935122a71a1","j2f97e2452ca7ad12":"j2f97e2452ca7ad12","j47dcf4258ac849e1":"j47dcf4258ac849e1","ja6048193ec0c5874":"ja6048193ec0c5874","jac50294635cbaf54":"jac50294635cbaf54","jbd7952b040ece18d":"jbd7952b040ece18d","jbf797ed795a01dd4":"jbf797ed795a01dd4","j3d9489330036d594":"j3d9489330036d594","jb77bfa4e275b4b19":"jb77bfa4e275b4b19","j88f92167e7b71abe":"j88f92167e7b71abe","j65561d286f303af4":"j65561d286f303af4","j34f8075e7206125a":"j34f8075e7206125a","jdca93a25a05c90a7":"jdca93a25a05c90a7","j5441ccb5af1bf7f4":"j5441ccb5af1bf7f4","j771ccac14c09d8b0":"j771ccac14c09d8b0","j2939b2593ef6a58e":"j2939b2593ef6a58e","j0b5391aa90cb1b88":"j0b5391aa90cb1b88","j2063dd8bb64a80dd":"j2063dd8bb64a80dd","jf92d286c7021f2a1":"jf92d286c7021f2a1","jec31e594cd517527":"jec31e594cd517527","jc65df10d7ddc6d5b":"jc65df10d7ddc6d5b","jf4ce870f0b3c705b":"jf4ce870f0b3c705b","j58179aaf413a7826":"j58179aaf413a7826","j75bd3add9ed38259":"j75bd3add9ed38259","j2710017c7ab11316":"j2710017c7ab11316","ja47e5c8f2c9b73f1":"ja47e5c8f2c9b73f1","j518c70d0edf933a0":"j518c70d0edf933a0","j3ddba7a53458e59e":"j3ddba7a53458e59e","jb0e7e7dfc4f852d8":"jb0e7e7dfc4f852d8","je2939e496614bbff":"je2939e496614bbff","j02d53278454422e6":"j02d53278454422e6","j8a70eec2891a29da":"j8a70eec2891a29da","jeb4379093d3b1936":"jeb4379093d3b1936","j4254051032690b60":"j4254051032690b60","j02dfe98e35e6b8dc":"j02dfe98e35e6b8dc","jc60e0b73df07056c":"jc60e0b73df07056c","jb990b9b4210d9467":"jb990b9b4210d9467","j15447a75b1690653":"j15447a75b1690653","j53fc7a39f872667e":"j53fc7a39f872667e","j86897e17d52a9f05":"j86897e17d52a9f05","j550582ae77953399":"j550582ae77953399","jf23e5bae0c052a49":"jf23e5bae0c052a49","j5b8ee59d53bd8307":"j5b8ee59d53bd8307","jb33759feda24e832":"jb33759feda24e832","j29df6bace95ebda7":"j29df6bace95ebda7","j4644c0abbb9eff65":"j4644c0abbb9eff65","j70310acdb1da9c92":"j70310acdb1da9c92","j0953f6c1d3f00611":"j0953f6c1d3f00611","jd0fbdca6e436c1d7":"jd0fbdca6e436c1d7","j3b6f6bdcde2ba31d":"j3b6f6bdcde2ba31d","jb05431954f83a14c":"jb05431954f83a14c","j77bf5175e8778268":"j77bf5175e8778268","j96d181ece55c1580":"j96d181ece55c1580","j6e4d3b42940b9411":"j6e4d3b42940b9411","jb75b60f8d133a2b1":"jb75b60f8d133a2b1","j0f4fe6efb7e735f7":"j0f4fe6efb7e735f7","je13a6756e814ca79":"je13a6756e814ca79","j8906ab46a7b26d1d":"j8906ab46a7b26d1d","j9101a91ef5dc3daf":"j9101a91ef5dc3daf","jf13b57892d335e8d":"jf13b57892d335e8d","jb4e0043268d11dd1":"jb4e0043268d11dd1","j48152f210fa4b437":"j48152f210fa4b437","jc53a4e0d95105206":"jc53a4e0d95105206","j8cdfac2bf7205e9e":"j8cdfac2bf7205e9e","j8b9ad484455530b0":"j8b9ad484455530b0","j525b6e74fe10e2a9":"j525b6e74fe10e2a9","jbaa812191d1f8efc":"jbaa812191d1f8efc","j7569f22e5f7a7ca7":"j7569f22e5f7a7ca7","j9e160eae24a011cb":"j9e160eae24a011cb","jb04ad76e36ea3406":"jb04ad76e36ea3406","j97302d469a5baae6":"j97302d469a5baae6","j1e36dfc0c0a466a5":"j1e36dfc0c0a466a5","jfac93f920f2b44a4":"jfac93f920f2b44a4","jf6a30041fbbf8efa":"jf6a30041fbbf8efa","j13809547ea0899c4":"j13809547ea0899c4","j4bcb0e626aa9e20b":"j4bcb0e626aa9e20b","j885c4f4e129d2b39":"j885c4f4e129d2b39","j1eee51105607a8da":"j1eee51105607a8da","j8f2f5d6d32d60f44":"j8f2f5d6d32d60f44","j3ee996f2aa1034d2":"j3ee996f2aa1034d2","j6dc4a3510d090471":"j6dc4a3510d090471","je224147093445242":"je224147093445242","j9aa9e2c3d7ad57f5":"j9aa9e2c3d7ad57f5","j51795e9e65e4002c":"j51795e9e65e4002c","jafba3c1c9bb6c69f":"jafba3c1c9bb6c69f","j3fdd93281fd4683d":"j3fdd93281fd4683d","j65b6a085339b972a":"j65b6a085339b972a","j19e44b98aba030f7":"j19e44b98aba030f7","j19075a70ad367320":"j19075a70ad367320","j90d9cd03607f92b9":"j90d9cd03607f92b9","je7901ba35d3e016a":"je7901ba35d3e016a","j1b654690a72303ca":"j1b654690a72303ca","j7b22f8a8b1e29ac4":"j7b22f8a8b1e29ac4","jc487ce082e0c22f7":"jc487ce082e0c22f7","ja307378f48577dc7":"ja307378f48577dc7","j8837d9fdad05b3ed":"j8837d9fdad05b3ed","j7c2f3bea9c73d1c8":"j7c2f3bea9c73d1c8","jdde41789cbd0123c":"jdde41789cbd0123c","j44d0b9b23cecc212":"j44d0b9b23cecc212","j53e3610c4c85e6ef":"j53e3610c4c85e6ef","j5b18dcae0dd608fe":"j5b18dcae0dd608fe","j8a1e5bdbc6a3a81f":"j8a1e5bdbc6a3a81f","j1bb9d8cd7d4253d2":"j1bb9d8cd7d4253d2","j5ec7ce2acc007f55":"j5ec7ce2acc007f55","jc9fa446160970058":"jc9fa446160970058","j0eea8cb00009c642":"j0eea8cb00009c642","ja46cd70271454edd":"ja46cd70271454edd","ja190712fd954a90f":"ja190712fd954a90f","j4fd01bf68da23976":"j4fd01bf68da23976","j21794053dc47a25b":"j21794053dc47a25b","j3913b7419d765f1c":"j3913b7419d765f1c","j1aa4014b5bdbc1ca":"j1aa4014b5bdbc1ca","j9f7acbad4817cfcc":"j9f7acbad4817cfcc","jfb614246c183898c":"jfb614246c183898c","j6b751566ac4a6e8d":"j6b751566ac4a6e8d","j193d51110672442f":"j193d51110672442f","jbe2032f50e59bc98":"jbe2032f50e59bc98","j1db07b5bf2de46fe":"j1db07b5bf2de46fe","j4b17f24f90cc84ed":"j4b17f24f90cc84ed","j7f7c4e694b359afe":"j7f7c4e694b359afe","j811623ed6411f059":"j811623ed6411f059","j0d1d20ffae19f6e7":"j0d1d20ffae19f6e7","j30cae45a4af28ca9":"j30cae45a4af28ca9","j1c8b21fd02905e42":"j1c8b21fd02905e42","ja3f67787b0dd6341":"ja3f67787b0dd6341","jcdaf424062c877d2":"jcdaf424062c877d2","j68a21c94ac3d9f03":"j68a21c94ac3d9f03","j59c4485c8a497780":"j59c4485c8a497780","j13c41079e774855c":"j13c41079e774855c","j44f0702ee2011ff8":"j44f0702ee2011ff8","j2018b81d81f54433":"j2018b81d81f54433","j51eca0246cdb27ec":"j51eca0246cdb27ec","jb5a7661f63ca43ef":"jb5a7661f63ca43ef","jc5ec6c8a42d99b5c":"jc5ec6c8a42d99b5c","jb1cdf2af2a0ca306":"jb1cdf2af2a0ca306","je005ac279bb1e12e":"je005ac279bb1e12e","j362c3bebebd4d522":"j362c3bebebd4d522","j42b30337eaa5f465":"j42b30337eaa5f465","jdf4c1d122279eee7":"jdf4c1d122279eee7","j5b0355c6548176dd":"j5b0355c6548176dd","j73b5003af38fff58":"j73b5003af38fff58","j9691b3587170955f":"j9691b3587170955f","j1094252cd8eaece3":"j1094252cd8eaece3","j637db58f42bcbb94":"j637db58f42bcbb94","j6aae8200b55ddda4":"j6aae8200b55ddda4","j0ca2a0250789694e":"j0ca2a0250789694e","j25273e713883cb45":"j25273e713883cb45","j1d67050cce379085":"j1d67050cce379085","jf629b14c2966c3a3":"jf629b14c2966c3a3","jeb0fd6eb1242ce0f":"jeb0fd6eb1242ce0f","jf93e556b5db99023":"jf93e556b5db99023","ja67803606a55ce7c":"ja67803606a55ce7c","jba968f797558ad79":"jba968f797558ad79","jcdffda5b5401024b":"jcdffda5b5401024b","j0606d73335be4ffd":"j0606d73335be4ffd","jfb1ae997cdc4d1fb":"jfb1ae997cdc4d1fb","je5c875346cfaf40b":"je5c875346cfaf40b","j79cd4e0894dd8d24":"j79cd4e0894dd8d24","jb7c4c46d5f0482b4":"jb7c4c46d5f0482b4","j49ce653fb2932554":"j49ce653fb2932554","j18c060edd8321405":"j18c060edd8321405","j7d5256ba0b549637":"j7d5256ba0b549637","j2e1ab05540968321":"j2e1ab05540968321","jf7cbb3197ce66be4":"jf7cbb3197ce66be4","j39a34d68014f8cee":"j39a34d68014f8cee","jadf1f93240d1deeb":"jadf1f93240d1deeb","jf0efd83e2ea4a203":"jf0efd83e2ea4a203","j7729b73336922c02":"j7729b73336922c02","jd19373f66494dac1":"jd19373f66494dac1","j7030145f1b9a7360":"j7030145f1b9a7360","j1d733c4b9607489d":"j1d733c4b9607489d","jcb5edbf721736b19":"jcb5edbf721736b19","j56037765f65fb550":"j56037765f65fb550","jce6081b56f7585c9":"jce6081b56f7585c9","jb40901d4a6605e3d":"jb40901d4a6605e3d","j26da2b026dc861f5":"j26da2b026dc861f5","j5c39683091b275ff":"j5c39683091b275ff","jff6c4e46f04c3d2b":"jff6c4e46f04c3d2b","j7ce090a2eb53e41e":"j7ce090a2eb53e41e","j44a1f3ef3eeef4cc":"j44a1f3ef3eeef4cc","j655efed797edb7b4":"j655efed797edb7b4","jd3710a459037242a":"jd3710a459037242a","j11eb300361841d47":"j11eb300361841d47","je512355d62c40c1e":"je512355d62c40c1e","j0eb2f0202cc29587":"j0eb2f0202cc29587","jf316184f3c8e9146":"jf316184f3c8e9146","jf5cc166783dbb8c3":"jf5cc166783dbb8c3","j83acd1d430cda29a":"j83acd1d430cda29a","j7e5bc4c3318303ac":"j7e5bc4c3318303ac","j24e950e48a4ab40d":"j24e950e48a4ab40d","j43dbc87dfedfc4ac":"j43dbc87dfedfc4ac","j9e77b19e02a90bf7":"j9e77b19e02a90bf7","j4f3b060e0abdab02":"j4f3b060e0abdab02","j1d638678d3081709":"j1d638678d3081709","jc0d5084676ff51bd":"jc0d5084676ff51bd","j1a23a720b795e3d7":"j1a23a720b795e3d7","j990fe03c35cd8423":"j990fe03c35cd8423","jf19da2bdfbc8ea39":"jf19da2bdfbc8ea39","jcd03ba8e940f6562":"jcd03ba8e940f6562","j9531521af6faf0bd":"j9531521af6faf0bd","j5affc7a52798e4b0":"j5affc7a52798e4b0","jc2a94b3a2e9a7f59":"jc2a94b3a2e9a7f59","j8f04674919245e35":"j8f04674919245e35","je4f2fe5a806b9227":"je4f2fe5a806b9227"};const TYPES=[{"id":"jf2c86c2bbc90da17","lv":4},{"id":"j7e2a497592fb6a15","lv":3},{"id":"j5cae8172aa6fccdb","lv":2},{"id":"j1cb2c95e89b17088","lv":2},{"id":"jf61b3853f766729c","lv":4},{"id":"j8ae62867e130a7eb","lv":4},{"id":"j47b3c43b0dcad9e9","lv":2},{"id":"j3d4e06a3e5d50643","lv":3},{"id":"j589aa15b1dea66af","lv":4},{"id":"ja8b6e40be874b891","lv":4},{"id":"j77f70c966ef95857","lv":3},{"id":"jd8aa0c360a609baa","lv":3},{"id":"jd60512e1fe6e15aa","lv":3},{"id":"j003039984acb89f4","lv":2},{"id":"j6eb72ba130ca392e","lv":2},{"id":"jb6442ed82319a942","lv":4},{"id":"jf5d11a48c20dd4e8","lv":4},{"id":"j1c1792692c83cb0d","lv":3},{"id":"jf2ee6c41a8015d00","lv":4},{"id":"jd41608f5876dbfec","lv":4},{"id":"jcc099ff5a9640d76","lv":4},{"id":"j52da5899842a09a4","lv":3},{"id":"j0488a8f14f81f68b","lv":4},{"id":"j11a1a4229b9f1364","lv":2},{"id":"j2c4cd8d85292cebf","lv":2},{"id":"jb1080b776b56621c","lv":1},{"id":"j70f85b9bd6506e65","lv":4},{"id":"jc3a1f95bde6b8dff","lv":4},{"id":"j0ca601a677f85e94","lv":4},{"id":"j9433ca92c4ef1445","lv":3},{"id":"jee597e543a1a9d10","lv":3},{"id":"j259190255a7eac92","lv":3},{"id":"j89218935122a71a1","lv":3},{"id":"j2f97e2452ca7ad12","lv":4},{"id":"j47dcf4258ac849e1","lv":4},{"id":"ja6048193ec0c5874","lv":1},{"id":"jac50294635cbaf54","lv":3},{"id":"jbd7952b040ece18d","lv":4},{"id":"jbf797ed795a01dd4","lv":2},{"id":"j3d9489330036d594","lv":3},{"id":"jb77bfa4e275b4b19","lv":2},{"id":"j88f92167e7b71abe","lv":4},{"id":"j65561d286f303af4","lv":4},{"id":"j34f8075e7206125a","lv":4},{"id":"jdca93a25a05c90a7","lv":3},{"id":"j5441ccb5af1bf7f4","lv":4},{"id":"j771ccac14c09d8b0","lv":4},{"id":"j2939b2593ef6a58e","lv":2},{"id":"j0b5391aa90cb1b88","lv":4},{"id":"j2063dd8bb64a80dd","lv":4},{"id":"jf92d286c7021f2a1","lv":4},{"id":"jec31e594cd517527","lv":3},{"id":"jc65df10d7ddc6d5b","lv":4},{"id":"jf4ce870f0b3c705b","lv":4},{"id":"j58179aaf413a7826","lv":4},{"id":"j75bd3add9ed38259","lv":4},{"id":"j2710017c7ab11316","lv":4},{"id":"ja47e5c8f2c9b73f1","lv":4},{"id":"j518c70d0edf933a0","lv":4},{"id":"j3ddba7a53458e59e","lv":4},{"id":"jb0e7e7dfc4f852d8","lv":4},{"id":"je2939e496614bbff","lv":4},{"id":"j02d53278454422e6","lv":4},{"id":"j8a70eec2891a29da","lv":4},{"id":"jeb4379093d3b1936","lv":4},{"id":"j4254051032690b60","lv":4},{"id":"j02dfe98e35e6b8dc","lv":4},{"id":"jc60e0b73df07056c","lv":4},{"id":"jb990b9b4210d9467","lv":4},{"id":"j15447a75b1690653","lv":4},{"id":"j53fc7a39f872667e","lv":4},{"id":"j86897e17d52a9f05","lv":4},{"id":"j550582ae77953399","lv":4},{"id":"jf23e5bae0c052a49","lv":4},{"id":"j5b8ee59d53bd8307","lv":4},{"id":"jb33759feda24e832","lv":4},{"id":"j29df6bace95ebda7","lv":1},{"id":"j4644c0abbb9eff65","lv":4},{"id":"j70310acdb1da9c92","lv":4},{"id":"j0953f6c1d3f00611","lv":1},{"id":"jd0fbdca6e436c1d7","lv":4},{"id":"j3b6f6bdcde2ba31d","lv":4},{"id":"jb05431954f83a14c","lv":3},{"id":"j77bf5175e8778268","lv":2},{"id":"j96d181ece55c1580","lv":2},{"id":"j6e4d3b42940b9411","lv":2},{"id":"jb75b60f8d133a2b1","lv":2},{"id":"j0f4fe6efb7e735f7","lv":2},{"id":"je13a6756e814ca79","lv":2},{"id":"j8906ab46a7b26d1d","lv":1},{"id":"j9101a91ef5dc3daf","lv":2},{"id":"jf13b57892d335e8d","lv":3},{"id":"jb4e0043268d11dd1","lv":4},{"id":"j48152f210fa4b437","lv":2},{"id":"jc53a4e0d95105206","lv":3},{"id":"j8cdfac2bf7205e9e","lv":4},{"id":"j8b9ad484455530b0","lv":1},{"id":"j525b6e74fe10e2a9","lv":1},{"id":"jbaa812191d1f8efc","lv":4},{"id":"j7569f22e5f7a7ca7","lv":4},{"id":"j9e160eae24a011cb","lv":4},{"id":"jb04ad76e36ea3406","lv":4},{"id":"j97302d469a5baae6","lv":4},{"id":"j1e36dfc0c0a466a5","lv":4},{"id":"jfac93f920f2b44a4","lv":4},{"id":"jf6a30041fbbf8efa","lv":2},{"id":"j13809547ea0899c4","lv":2},{"id":"j4bcb0e626aa9e20b","lv":4},{"id":"j885c4f4e129d2b39","lv":2},{"id":"j1eee51105607a8da","lv":2},{"id":"j8f2f5d6d32d60f44","lv":1},{"id":"j3ee996f2aa1034d2","lv":3},{"id":"j6dc4a3510d090471","lv":4},{"id":"je224147093445242","lv":4},{"id":"j9aa9e2c3d7ad57f5","lv":4},{"id":"j51795e9e65e4002c","lv":4},{"id":"jafba3c1c9bb6c69f","lv":4},{"id":"j3fdd93281fd4683d","lv":4},{"id":"j65b6a085339b972a","lv":4},{"id":"j19e44b98aba030f7","lv":3},{"id":"j19075a70ad367320","lv":4},{"id":"j90d9cd03607f92b9","lv":4},{"id":"je7901ba35d3e016a","lv":4},{"id":"j1b654690a72303ca","lv":4},{"id":"j7b22f8a8b1e29ac4","lv":4},{"id":"jc487ce082e0c22f7","lv":4},{"id":"ja307378f48577dc7","lv":4},{"id":"j8837d9fdad05b3ed","lv":4},{"id":"j7c2f3bea9c73d1c8","lv":4},{"id":"jdde41789cbd0123c","lv":4},{"id":"j44d0b9b23cecc212","lv":4},{"id":"j53e3610c4c85e6ef","lv":3},{"id":"j5b18dcae0dd608fe","lv":4},{"id":"j8a1e5bdbc6a3a81f","lv":2},{"id":"j1bb9d8cd7d4253d2","lv":4},{"id":"j5ec7ce2acc007f55","lv":4},{"id":"jc9fa446160970058","lv":3},{"id":"j0eea8cb00009c642","lv":3},{"id":"ja46cd70271454edd","lv":3},{"id":"ja190712fd954a90f","lv":3},{"id":"j4fd01bf68da23976","lv":3},{"id":"j21794053dc47a25b","lv":3},{"id":"j3913b7419d765f1c","lv":4},{"id":"j1aa4014b5bdbc1ca","lv":3},{"id":"j9f7acbad4817cfcc","lv":3},{"id":"jfb614246c183898c","lv":3},{"id":"j6b751566ac4a6e8d","lv":3},{"id":"j193d51110672442f","lv":3},{"id":"jbe2032f50e59bc98","lv":3},{"id":"j1db07b5bf2de46fe","lv":4},{"id":"j4b17f24f90cc84ed","lv":2},{"id":"j7f7c4e694b359afe","lv":1},{"id":"j811623ed6411f059","lv":1},{"id":"j0d1d20ffae19f6e7","lv":1},{"id":"j30cae45a4af28ca9","lv":1},{"id":"j1c8b21fd02905e42","lv":1},{"id":"ja3f67787b0dd6341","lv":1},{"id":"jcdaf424062c877d2","lv":1},{"id":"j68a21c94ac3d9f03","lv":2},{"id":"j59c4485c8a497780","lv":2},{"id":"j13c41079e774855c","lv":2},{"id":"j44f0702ee2011ff8","lv":1},{"id":"j2018b81d81f54433","lv":2},{"id":"j51eca0246cdb27ec","lv":1},{"id":"jb5a7661f63ca43ef","lv":1},{"id":"jc5ec6c8a42d99b5c","lv":2},{"id":"jb1cdf2af2a0ca306","lv":1},{"id":"je005ac279bb1e12e","lv":1},{"id":"j362c3bebebd4d522","lv":2},{"id":"j42b30337eaa5f465","lv":1},{"id":"jdf4c1d122279eee7","lv":1},{"id":"j5b0355c6548176dd","lv":1},{"id":"j73b5003af38fff58","lv":2},{"id":"j9691b3587170955f","lv":1},{"id":"j1094252cd8eaece3","lv":1},{"id":"j637db58f42bcbb94","lv":1},{"id":"j6aae8200b55ddda4","lv":2},{"id":"j0ca2a0250789694e","lv":1},{"id":"j25273e713883cb45","lv":2},{"id":"j1d67050cce379085","lv":1},{"id":"jf629b14c2966c3a3","lv":1},{"id":"jeb0fd6eb1242ce0f","lv":1},{"id":"jf93e556b5db99023","lv":1},{"id":"ja67803606a55ce7c","lv":2},{"id":"jba968f797558ad79","lv":2},{"id":"jcdffda5b5401024b","lv":1},{"id":"j0606d73335be4ffd","lv":3},{"id":"jfb1ae997cdc4d1fb","lv":3},{"id":"je5c875346cfaf40b","lv":4},{"id":"j79cd4e0894dd8d24","lv":4},{"id":"jb7c4c46d5f0482b4","lv":1},{"id":"j49ce653fb2932554","lv":1},{"id":"j18c060edd8321405","lv":4},{"id":"j7d5256ba0b549637","lv":4},{"id":"j2e1ab05540968321","lv":4},{"id":"jf7cbb3197ce66be4","lv":4},{"id":"j39a34d68014f8cee","lv":1},{"id":"jadf1f93240d1deeb","lv":1},{"id":"jf0efd83e2ea4a203","lv":4},{"id":"j7729b73336922c02","lv":1},{"id":"jd19373f66494dac1","lv":1},{"id":"j7030145f1b9a7360","lv":2},{"id":"j1d733c4b9607489d","lv":2},{"id":"jcb5edbf721736b19","lv":2},{"id":"j56037765f65fb550","lv":2},{"id":"jce6081b56f7585c9","lv":2},{"id":"jb40901d4a6605e3d","lv":2},{"id":"j26da2b026dc861f5","lv":2},{"id":"j5c39683091b275ff","lv":4},{"id":"jff6c4e46f04c3d2b","lv":4},{"id":"j7ce090a2eb53e41e","lv":2},{"id":"j44a1f3ef3eeef4cc","lv":2},{"id":"j655efed797edb7b4","lv":2},{"id":"jd3710a459037242a","lv":1},{"id":"j11eb300361841d47","lv":2},{"id":"je512355d62c40c1e","lv":1},{"id":"j0eb2f0202cc29587","lv":2},{"id":"jf316184f3c8e9146","lv":1},{"id":"jf5cc166783dbb8c3","lv":2},{"id":"j83acd1d430cda29a","lv":2},{"id":"j7e5bc4c3318303ac","lv":2},{"id":"j24e950e48a4ab40d","lv":1},{"id":"j43dbc87dfedfc4ac","lv":3},{"id":"j9e77b19e02a90bf7","lv":2},{"id":"j4f3b060e0abdab02","lv":2},{"id":"j1d638678d3081709","lv":4},{"id":"jc0d5084676ff51bd","lv":3},{"id":"j1a23a720b795e3d7","lv":2},{"id":"j990fe03c35cd8423","lv":2},{"id":"jf19da2bdfbc8ea39","lv":3},{"id":"jcd03ba8e940f6562","lv":4},{"id":"j9531521af6faf0bd","lv":3},{"id":"j5affc7a52798e4b0","lv":3},{"id":"jc2a94b3a2e9a7f59","lv":3},{"id":"j8f04674919245e35","lv":2},{"id":"je4f2fe5a806b9227","lv":3}];
REGISTER({unit:"61-01-02",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
