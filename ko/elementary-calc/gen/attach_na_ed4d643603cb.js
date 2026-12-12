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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_ed4d643603cb";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j433a5157fd81caa1":"j433a5157fd81caa1","je143c9770987584a":"je143c9770987584a","jaed4a3acb46a8818":"jaed4a3acb46a8818","j79cedbd72fa4a31c":"j79cedbd72fa4a31c","j10172447d7b8d537":"j10172447d7b8d537","j5a572b9303211a12":"j5a572b9303211a12","jc4102b1a554a5ba6":"jc4102b1a554a5ba6","j4e1c8d705b6e425d":"j4e1c8d705b6e425d","j2bc5bb06b1cfbdfc":"j2bc5bb06b1cfbdfc","j776f5ee5e512ec50":"j776f5ee5e512ec50","j5f884cfbf9a5b093":"j5f884cfbf9a5b093","j0afa7ff9a6ac776e":"j0afa7ff9a6ac776e","jfe534cdbf1a0a841":"jfe534cdbf1a0a841","j403e1671f4028dc2":"j403e1671f4028dc2","ja13cb8605b4052b3":"ja13cb8605b4052b3","j5c73b452c8b46a9e":"j5c73b452c8b46a9e","j2d1725f62471b9cf":"j2d1725f62471b9cf","j8bf266375336c0dd":"j8bf266375336c0dd","j26961c17e8fd4feb":"j26961c17e8fd4feb","j176edc572971a777":"j176edc572971a777","jb9cd12d5d735dac6":"jb9cd12d5d735dac6","ja961149e77b80b85":"ja961149e77b80b85","j9fea06cb6176d3a0":"j9fea06cb6176d3a0","j140ea38366d56bbd":"j140ea38366d56bbd","j2149496d5c446fd3":"j2149496d5c446fd3","j8cb7888f33f656c3":"j8cb7888f33f656c3","j5d3d390246392fea":"j5d3d390246392fea","jd46e3f3852e11d1b":"jd46e3f3852e11d1b","j26bcbdbeba91ffd9":"j26bcbdbeba91ffd9","j01b9cf0465308e71":"j01b9cf0465308e71","jb15ae9430a72e4f4":"jb15ae9430a72e4f4","j1724c17177ef0bdb":"j1724c17177ef0bdb","j0104549a38fb38dc":"j0104549a38fb38dc","j11a2674c1c0a233f":"j11a2674c1c0a233f","jdd80b587ef53f9c0":"jdd80b587ef53f9c0","j8ffb201743bf413b":"j8ffb201743bf413b","j18708bd7156bd29b":"j18708bd7156bd29b","j33cc9bf2ccc1bbed":"j33cc9bf2ccc1bbed","je53a2cfcfc759b63":"je53a2cfcfc759b63","jf441d9dd324b6a4c":"jf441d9dd324b6a4c","j91c543e100ccbc5b":"j91c543e100ccbc5b","jc50efcb343c2b9ad":"jc50efcb343c2b9ad","j414fe54b1bbd386a":"j414fe54b1bbd386a","jca74e011321e7178":"jca74e011321e7178","j6aecdff8966376db":"j6aecdff8966376db","j760a3d8575683736":"j760a3d8575683736","jcfae3a47cb96a910":"jcfae3a47cb96a910","jd9c54921c550257e":"jd9c54921c550257e","j5f54e1f88892b998":"j5f54e1f88892b998","j357bc70bdba5a543":"j357bc70bdba5a543","j8d49b1faa4013ed8":"j8d49b1faa4013ed8","j5d5fe27c9563e63c":"j5d5fe27c9563e63c","j66b11827b4ad8f11":"j66b11827b4ad8f11","jd6bfdebf01f6f21a":"jd6bfdebf01f6f21a","jd300e7925a1f7ff7":"jd300e7925a1f7ff7","j99213ded5270a1b3":"j99213ded5270a1b3","jf03fd55e918ca632":"jf03fd55e918ca632","j69183c56714adb5f":"j69183c56714adb5f","ja4eabad3c11b5365":"ja4eabad3c11b5365","jf23e67932bafc9e7":"jf23e67932bafc9e7","jbf6e15e814c201cd":"jbf6e15e814c201cd","j11c19d316215d07b":"j11c19d316215d07b","j5fe86777e4eb520e":"j5fe86777e4eb520e","jfa299eba487ef358":"jfa299eba487ef358","jb7da171b08af3633":"jb7da171b08af3633","jbef14613eed2809a":"jbef14613eed2809a","j271e88a33242b690":"j271e88a33242b690","j4577e7fe4632b93a":"j4577e7fe4632b93a","jb1a8495ca9daa326":"jb1a8495ca9daa326","j0b5848b97a7b90ee":"j0b5848b97a7b90ee","jef09a25b0695949e":"jef09a25b0695949e","j2a92e22b722f6f2d":"j2a92e22b722f6f2d","j3b12e7a83449676d":"j3b12e7a83449676d","jbea9ac79c5f5e257":"jbea9ac79c5f5e257","j0ea1a3fe2a9a4968":"j0ea1a3fe2a9a4968","jf04983ffe8171985":"jf04983ffe8171985","jd39e42f7a9954942":"jd39e42f7a9954942","ja5dfec948c684a21":"ja5dfec948c684a21","jc752d53b3745e074":"jc752d53b3745e074","j0f7e98d45916c6c5":"j0f7e98d45916c6c5","j6f063c0051d932fb":"j6f063c0051d932fb","jeef3de271d77a248":"jeef3de271d77a248","je45ae9c92a87d1fb":"je45ae9c92a87d1fb","j3826f83c51558aa0":"j3826f83c51558aa0","j2581a73d1f06528b":"j2581a73d1f06528b","j67a1923d9dd98456":"j67a1923d9dd98456","j307b86da1128b104":"j307b86da1128b104","j25fd42896f17d39e":"j25fd42896f17d39e","j22647c3e09d0a45e":"j22647c3e09d0a45e","j097a901d2e9681d3":"j097a901d2e9681d3","j35ad8ed2f37adc1e":"j35ad8ed2f37adc1e","je4eb8a3699c9f8c9":"je4eb8a3699c9f8c9","j1dece99abfdcbc74":"j1dece99abfdcbc74","je3faed5731c337ec":"je3faed5731c337ec","j435cc9ba12c3de33":"j435cc9ba12c3de33","j1b23ddc783bccfd5":"j1b23ddc783bccfd5","j3e0b86c8d34b465c":"j3e0b86c8d34b465c","j6edb2d7163280d53":"j6edb2d7163280d53","j32d2b9223ef3bba6":"j32d2b9223ef3bba6","j95fc99eef8bd49a5":"j95fc99eef8bd49a5","j30b7c8a7dd949277":"j30b7c8a7dd949277","j6c2c44e402f008ca":"j6c2c44e402f008ca","jb3cf36a87343e514":"jb3cf36a87343e514","j27c027e7ab17461e":"j27c027e7ab17461e","je9c1259a2b520d22":"je9c1259a2b520d22","j972fd5c6ee977567":"j972fd5c6ee977567","j70c70fc08f02306a":"j70c70fc08f02306a","j8fc572cbad754f54":"j8fc572cbad754f54","j364adf69b540aaae":"j364adf69b540aaae","j343d5623765b6a6e":"j343d5623765b6a6e","j6ce8b73cb3c73821":"j6ce8b73cb3c73821","j42bc5f3204d12022":"j42bc5f3204d12022","j64f5940854c2252e":"j64f5940854c2252e","j0ec9ab1195a71b6e":"j0ec9ab1195a71b6e","jb51fdd4f4d7f6860":"jb51fdd4f4d7f6860","j3da9bd325d392804":"j3da9bd325d392804","j8bafa953c6299069":"j8bafa953c6299069","j25eda28227667216":"j25eda28227667216","ja20a27df7b9b5e9b":"ja20a27df7b9b5e9b","jbb854dbd09091c5c":"jbb854dbd09091c5c","j3df09ea0a89c03a4":"j3df09ea0a89c03a4","j6fc1636a34321ce7":"j6fc1636a34321ce7","je31b3994e63a7333":"je31b3994e63a7333","j70a23f73bf7b50aa":"j70a23f73bf7b50aa","jc8e30b456d568885":"jc8e30b456d568885","j2ff9a96e39451852":"j2ff9a96e39451852","j3381035ff9a13884":"j3381035ff9a13884","jf0b818bb9977e9a0":"jf0b818bb9977e9a0","j8fdccba5f2152460":"j8fdccba5f2152460","j5c714de8e832bd7d":"j5c714de8e832bd7d","je395761c761b446e":"je395761c761b446e","j7cd75da12ed9b775":"j7cd75da12ed9b775","j32a9e6611abf5614":"j32a9e6611abf5614","jfb17ad3996fa854d":"jfb17ad3996fa854d","j0287e2d08e45b41c":"j0287e2d08e45b41c","jc4cfd4350f785957":"jc4cfd4350f785957","jcd146c6bacc531bc":"jcd146c6bacc531bc","j00fc35e5dae66796":"j00fc35e5dae66796","j5ed882d800bd26a4":"j5ed882d800bd26a4","j757c2041568c31dd":"j757c2041568c31dd","j839b119dbc0d4125":"j839b119dbc0d4125","j592ebd8afae8714a":"j592ebd8afae8714a","j190094797e9b8aad":"j190094797e9b8aad","j39139105b59f0c1e":"j39139105b59f0c1e","jb1005ac08813c603":"jb1005ac08813c603","j6b670626c143321d":"j6b670626c143321d","j4c47ab3ccef6cb6b":"j4c47ab3ccef6cb6b","j3579c387f73827e5":"j3579c387f73827e5","j3a17702ba917c001":"j3a17702ba917c001","j1c19b1df4201db9b":"j1c19b1df4201db9b","j1223b84b5df20f22":"j1223b84b5df20f22","j3c53978233e9868c":"j3c53978233e9868c","j622f60f9b8cac65b":"j622f60f9b8cac65b","jad18a86049842593":"jad18a86049842593","j64420e23907d2753":"j64420e23907d2753","j34573313a8193a39":"j34573313a8193a39","j66d9791e68d854b0":"j66d9791e68d854b0","jd40a6acc9a36ffad":"jd40a6acc9a36ffad","j2693c687162c3c05":"j2693c687162c3c05","jb824d5b939712ed8":"jb824d5b939712ed8","jca7792a705c54e90":"jca7792a705c54e90","j67c8bde15819f369":"j67c8bde15819f369","j52b01d783390fd35":"j52b01d783390fd35","jedd62968a28be504":"jedd62968a28be504","j0554d39a830f4742":"j0554d39a830f4742","jdc7b6f9282bc17ac":"jdc7b6f9282bc17ac","j170c24586dbfbdb4":"j170c24586dbfbdb4","jb11e97ec4a39f0da":"jb11e97ec4a39f0da","ja3d65cd6f471c6eb":"ja3d65cd6f471c6eb","jfd158ecaed9915b2":"jfd158ecaed9915b2","j3c92c2704308fa0a":"j3c92c2704308fa0a","jd874fc7c9c82043b":"jd874fc7c9c82043b","je0f4ceb8eea22f9b":"je0f4ceb8eea22f9b","j9cab35e1640b2786":"j9cab35e1640b2786","j0d4e6439d1391f3e":"j0d4e6439d1391f3e","j813e1507177fc74b":"j813e1507177fc74b","jac82b63fa1b9ab54":"jac82b63fa1b9ab54","j6cca2e029129c8d4":"j6cca2e029129c8d4","j3c9e69ca91304bcf":"j3c9e69ca91304bcf","j1b11c005fe7096cd":"j1b11c005fe7096cd","j10ab0ff9f202bed5":"j10ab0ff9f202bed5","j6d01ab5e8c8b1708":"j6d01ab5e8c8b1708","j31c833a4205bffe4":"j31c833a4205bffe4","j8652c7b072147a82":"j8652c7b072147a82","jb4433ff8a310ab83":"jb4433ff8a310ab83","j754f2ffb49313e67":"j754f2ffb49313e67","j8b13b3c0913e4ef0":"j8b13b3c0913e4ef0","jcde268f5faf927d5":"jcde268f5faf927d5","j0535ca776141bbfc":"j0535ca776141bbfc","jbefd72343b0a5e98":"jbefd72343b0a5e98","ja74eff9ca3582c5d":"ja74eff9ca3582c5d","j4f6a9e208356dfaa":"j4f6a9e208356dfaa","j41b7e3dda8401e3f":"j41b7e3dda8401e3f","j4c9fd6316d00ddb4":"j4c9fd6316d00ddb4","jaeb8ed9528a1c685":"jaeb8ed9528a1c685","j24b9636879148c13":"j24b9636879148c13","jf0d1670a6db8ba3e":"jf0d1670a6db8ba3e","j27fa4f6b68089501":"j27fa4f6b68089501","j4bd8b626d2c8073c":"j4bd8b626d2c8073c","jf27c4283d9f3bf90":"jf27c4283d9f3bf90","j16a1607b387abdfe":"j16a1607b387abdfe","j98dd9143edaf042e":"j98dd9143edaf042e","jf8c7b7756612967e":"jf8c7b7756612967e","j6f0ae101349bec96":"j6f0ae101349bec96","j4d0df605b2d38c58":"j4d0df605b2d38c58","je34adb4a51dda0b5":"je34adb4a51dda0b5","jdd097654d8d2a1e3":"jdd097654d8d2a1e3","j43ac89591d261fa4":"j43ac89591d261fa4","j2d76c5894390820c":"j2d76c5894390820c","je5f9b1a2b70eaab8":"je5f9b1a2b70eaab8","jd3d05b9c45cc7bce":"jd3d05b9c45cc7bce","j06a4183ef468692c":"j06a4183ef468692c"};const TYPES=[{"id":"j433a5157fd81caa1","lv":4},{"id":"je143c9770987584a","lv":4},{"id":"jaed4a3acb46a8818","lv":4},{"id":"j79cedbd72fa4a31c","lv":4},{"id":"j10172447d7b8d537","lv":3},{"id":"j5a572b9303211a12","lv":3},{"id":"jc4102b1a554a5ba6","lv":3},{"id":"j4e1c8d705b6e425d","lv":3},{"id":"j2bc5bb06b1cfbdfc","lv":3},{"id":"j776f5ee5e512ec50","lv":2},{"id":"j5f884cfbf9a5b093","lv":3},{"id":"j0afa7ff9a6ac776e","lv":3},{"id":"jfe534cdbf1a0a841","lv":3},{"id":"j403e1671f4028dc2","lv":3},{"id":"ja13cb8605b4052b3","lv":3},{"id":"j5c73b452c8b46a9e","lv":3},{"id":"j2d1725f62471b9cf","lv":1},{"id":"j8bf266375336c0dd","lv":2},{"id":"j26961c17e8fd4feb","lv":1},{"id":"j176edc572971a777","lv":2},{"id":"jb9cd12d5d735dac6","lv":3},{"id":"ja961149e77b80b85","lv":1},{"id":"j9fea06cb6176d3a0","lv":2},{"id":"j140ea38366d56bbd","lv":4},{"id":"j2149496d5c446fd3","lv":4},{"id":"j8cb7888f33f656c3","lv":3},{"id":"j5d3d390246392fea","lv":4},{"id":"jd46e3f3852e11d1b","lv":1},{"id":"j26bcbdbeba91ffd9","lv":3},{"id":"j01b9cf0465308e71","lv":3},{"id":"jb15ae9430a72e4f4","lv":4},{"id":"j1724c17177ef0bdb","lv":4},{"id":"j0104549a38fb38dc","lv":2},{"id":"j11a2674c1c0a233f","lv":3},{"id":"jdd80b587ef53f9c0","lv":3},{"id":"j8ffb201743bf413b","lv":3},{"id":"j18708bd7156bd29b","lv":3},{"id":"j33cc9bf2ccc1bbed","lv":3},{"id":"je53a2cfcfc759b63","lv":3},{"id":"jf441d9dd324b6a4c","lv":4},{"id":"j91c543e100ccbc5b","lv":3},{"id":"jc50efcb343c2b9ad","lv":4},{"id":"j414fe54b1bbd386a","lv":3},{"id":"jca74e011321e7178","lv":4},{"id":"j6aecdff8966376db","lv":2},{"id":"j760a3d8575683736","lv":2},{"id":"jcfae3a47cb96a910","lv":3},{"id":"jd9c54921c550257e","lv":2},{"id":"j5f54e1f88892b998","lv":3},{"id":"j357bc70bdba5a543","lv":2},{"id":"j8d49b1faa4013ed8","lv":2},{"id":"j5d5fe27c9563e63c","lv":2},{"id":"j66b11827b4ad8f11","lv":3},{"id":"jd6bfdebf01f6f21a","lv":2},{"id":"jd300e7925a1f7ff7","lv":3},{"id":"j99213ded5270a1b3","lv":3},{"id":"jf03fd55e918ca632","lv":2},{"id":"j69183c56714adb5f","lv":2},{"id":"ja4eabad3c11b5365","lv":2},{"id":"jf23e67932bafc9e7","lv":4},{"id":"jbf6e15e814c201cd","lv":4},{"id":"j11c19d316215d07b","lv":4},{"id":"j5fe86777e4eb520e","lv":4},{"id":"jfa299eba487ef358","lv":3},{"id":"jb7da171b08af3633","lv":4},{"id":"jbef14613eed2809a","lv":3},{"id":"j271e88a33242b690","lv":4},{"id":"j4577e7fe4632b93a","lv":3},{"id":"jb1a8495ca9daa326","lv":3},{"id":"j0b5848b97a7b90ee","lv":3},{"id":"jef09a25b0695949e","lv":4},{"id":"j2a92e22b722f6f2d","lv":4},{"id":"j3b12e7a83449676d","lv":4},{"id":"jbea9ac79c5f5e257","lv":3},{"id":"j0ea1a3fe2a9a4968","lv":4},{"id":"jf04983ffe8171985","lv":4},{"id":"jd39e42f7a9954942","lv":4},{"id":"ja5dfec948c684a21","lv":4},{"id":"jc752d53b3745e074","lv":4},{"id":"j0f7e98d45916c6c5","lv":4},{"id":"j6f063c0051d932fb","lv":4},{"id":"jeef3de271d77a248","lv":4},{"id":"je45ae9c92a87d1fb","lv":3},{"id":"j3826f83c51558aa0","lv":4},{"id":"j2581a73d1f06528b","lv":2},{"id":"j67a1923d9dd98456","lv":3},{"id":"j307b86da1128b104","lv":1},{"id":"j25fd42896f17d39e","lv":4},{"id":"j22647c3e09d0a45e","lv":4},{"id":"j097a901d2e9681d3","lv":4},{"id":"j35ad8ed2f37adc1e","lv":4},{"id":"je4eb8a3699c9f8c9","lv":4},{"id":"j1dece99abfdcbc74","lv":3},{"id":"je3faed5731c337ec","lv":2},{"id":"j435cc9ba12c3de33","lv":1},{"id":"j1b23ddc783bccfd5","lv":1},{"id":"j3e0b86c8d34b465c","lv":1},{"id":"j6edb2d7163280d53","lv":2},{"id":"j32d2b9223ef3bba6","lv":1},{"id":"j95fc99eef8bd49a5","lv":2},{"id":"j30b7c8a7dd949277","lv":2},{"id":"j6c2c44e402f008ca","lv":1},{"id":"jb3cf36a87343e514","lv":1},{"id":"j27c027e7ab17461e","lv":2},{"id":"je9c1259a2b520d22","lv":1},{"id":"j972fd5c6ee977567","lv":1},{"id":"j70c70fc08f02306a","lv":2},{"id":"j8fc572cbad754f54","lv":1},{"id":"j364adf69b540aaae","lv":1},{"id":"j343d5623765b6a6e","lv":2},{"id":"j6ce8b73cb3c73821","lv":1},{"id":"j42bc5f3204d12022","lv":3},{"id":"j64f5940854c2252e","lv":1},{"id":"j0ec9ab1195a71b6e","lv":1},{"id":"jb51fdd4f4d7f6860","lv":1},{"id":"j3da9bd325d392804","lv":2},{"id":"j8bafa953c6299069","lv":2},{"id":"j25eda28227667216","lv":2},{"id":"ja20a27df7b9b5e9b","lv":1},{"id":"jbb854dbd09091c5c","lv":1},{"id":"j3df09ea0a89c03a4","lv":2},{"id":"j6fc1636a34321ce7","lv":1},{"id":"je31b3994e63a7333","lv":1},{"id":"j70a23f73bf7b50aa","lv":1},{"id":"jc8e30b456d568885","lv":1},{"id":"j2ff9a96e39451852","lv":3},{"id":"j3381035ff9a13884","lv":2},{"id":"jf0b818bb9977e9a0","lv":4},{"id":"j8fdccba5f2152460","lv":3},{"id":"j5c714de8e832bd7d","lv":2},{"id":"je395761c761b446e","lv":2},{"id":"j7cd75da12ed9b775","lv":2},{"id":"j32a9e6611abf5614","lv":2},{"id":"jfb17ad3996fa854d","lv":1},{"id":"j0287e2d08e45b41c","lv":2},{"id":"jc4cfd4350f785957","lv":2},{"id":"jcd146c6bacc531bc","lv":1},{"id":"j00fc35e5dae66796","lv":2},{"id":"j5ed882d800bd26a4","lv":2},{"id":"j757c2041568c31dd","lv":2},{"id":"j839b119dbc0d4125","lv":2},{"id":"j592ebd8afae8714a","lv":1},{"id":"j190094797e9b8aad","lv":2},{"id":"j39139105b59f0c1e","lv":2},{"id":"jb1005ac08813c603","lv":3},{"id":"j6b670626c143321d","lv":2},{"id":"j4c47ab3ccef6cb6b","lv":3},{"id":"j3579c387f73827e5","lv":3},{"id":"j3a17702ba917c001","lv":1},{"id":"j1c19b1df4201db9b","lv":2},{"id":"j1223b84b5df20f22","lv":1},{"id":"j3c53978233e9868c","lv":2},{"id":"j622f60f9b8cac65b","lv":2},{"id":"jad18a86049842593","lv":2},{"id":"j64420e23907d2753","lv":3},{"id":"j34573313a8193a39","lv":1},{"id":"j66d9791e68d854b0","lv":2},{"id":"jd40a6acc9a36ffad","lv":2},{"id":"j2693c687162c3c05","lv":3},{"id":"jb824d5b939712ed8","lv":2},{"id":"jca7792a705c54e90","lv":2},{"id":"j67c8bde15819f369","lv":2},{"id":"j52b01d783390fd35","lv":2},{"id":"jedd62968a28be504","lv":2},{"id":"j0554d39a830f4742","lv":2},{"id":"jdc7b6f9282bc17ac","lv":2},{"id":"j170c24586dbfbdb4","lv":2},{"id":"jb11e97ec4a39f0da","lv":2},{"id":"ja3d65cd6f471c6eb","lv":3},{"id":"jfd158ecaed9915b2","lv":2},{"id":"j3c92c2704308fa0a","lv":2},{"id":"jd874fc7c9c82043b","lv":2},{"id":"je0f4ceb8eea22f9b","lv":3},{"id":"j9cab35e1640b2786","lv":3},{"id":"j0d4e6439d1391f3e","lv":3},{"id":"j813e1507177fc74b","lv":2},{"id":"jac82b63fa1b9ab54","lv":3},{"id":"j6cca2e029129c8d4","lv":2},{"id":"j3c9e69ca91304bcf","lv":1},{"id":"j1b11c005fe7096cd","lv":2},{"id":"j10ab0ff9f202bed5","lv":2},{"id":"j6d01ab5e8c8b1708","lv":2},{"id":"j31c833a4205bffe4","lv":2},{"id":"j8652c7b072147a82","lv":2},{"id":"jb4433ff8a310ab83","lv":3},{"id":"j754f2ffb49313e67","lv":2},{"id":"j8b13b3c0913e4ef0","lv":3},{"id":"jcde268f5faf927d5","lv":3},{"id":"j0535ca776141bbfc","lv":2},{"id":"jbefd72343b0a5e98","lv":3},{"id":"ja74eff9ca3582c5d","lv":1},{"id":"j4f6a9e208356dfaa","lv":3},{"id":"j41b7e3dda8401e3f","lv":2},{"id":"j4c9fd6316d00ddb4","lv":1},{"id":"jaeb8ed9528a1c685","lv":3},{"id":"j24b9636879148c13","lv":1},{"id":"jf0d1670a6db8ba3e","lv":1},{"id":"j27fa4f6b68089501","lv":1},{"id":"j4bd8b626d2c8073c","lv":2},{"id":"jf27c4283d9f3bf90","lv":2},{"id":"j16a1607b387abdfe","lv":2},{"id":"j98dd9143edaf042e","lv":2},{"id":"jf8c7b7756612967e","lv":1},{"id":"j6f0ae101349bec96","lv":1},{"id":"j4d0df605b2d38c58","lv":2},{"id":"je34adb4a51dda0b5","lv":2},{"id":"jdd097654d8d2a1e3","lv":3},{"id":"j43ac89591d261fa4","lv":3},{"id":"j2d76c5894390820c","lv":3},{"id":"je5f9b1a2b70eaab8","lv":3},{"id":"jd3d05b9c45cc7bce","lv":3},{"id":"j06a4183ef468692c","lv":3}];
REGISTER({unit:"61-04-01",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
