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
    const mod = new RegExp(`(${atom})\\s*\\\\bmod\\s*(${atom})`, 'giu');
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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_d6e8c6ffeb5a";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j74a9e15f39ee4c2b":"j74a9e15f39ee4c2b","j5d3049198048df9f":"j5d3049198048df9f","jce6dd5ef132f7940":"jce6dd5ef132f7940","j2fb693e76e872b69":"j2fb693e76e872b69","j6c08dd65af6a8e04":"j6c08dd65af6a8e04","jae24ebed41078a15":"jae24ebed41078a15","ja01386502f75ed5c":"ja01386502f75ed5c","j25845469e5973abd":"j25845469e5973abd","j02618099693e99ac":"j02618099693e99ac","jb8d6e7a08b446f7d":"jb8d6e7a08b446f7d","j91bf6a5fd23afa77":"j91bf6a5fd23afa77","j2524cc8a3bdf5e72":"j2524cc8a3bdf5e72","jb722b93bbff64486":"jb722b93bbff64486","j79516ae40cd0ce94":"j79516ae40cd0ce94","jd3b7499f5e8dc0db":"jd3b7499f5e8dc0db","j3d6f051bbb96f8f2":"j3d6f051bbb96f8f2","j21fdc365fb5caf05":"j21fdc365fb5caf05","j65bd197906e4f1b6":"j65bd197906e4f1b6","jde5ff0cc107835f9":"jde5ff0cc107835f9","j1cb54f780098fcf2":"j1cb54f780098fcf2","j4700d8705d9cbc19":"j4700d8705d9cbc19","jda528ecb77e16d50":"jda528ecb77e16d50","jb373575c3539613b":"jb373575c3539613b","j549462d4d5dedecc":"j549462d4d5dedecc","je3e5cd6e35a57817":"je3e5cd6e35a57817","jc7be832e52633628":"jc7be832e52633628","j5257db7ed077e71e":"j5257db7ed077e71e","jdd25e7d5fe890beb":"jdd25e7d5fe890beb","j7327f0191dc5e40c":"j7327f0191dc5e40c","jf5d9cf77b44050d7":"jf5d9cf77b44050d7","j388e804840c4d580":"j388e804840c4d580","jb22888e6a8ea55f9":"jb22888e6a8ea55f9","jb13916643698e9f3":"jb13916643698e9f3","j4b0d6321a3746dc8":"j4b0d6321a3746dc8","j58bd8afd9eb7178e":"j58bd8afd9eb7178e","j93bdf48e95c171f8":"j93bdf48e95c171f8","j6f8ecf549084dafc":"j6f8ecf549084dafc","j414c9fc61af2eef5":"j414c9fc61af2eef5","j7c478762e6d65874":"j7c478762e6d65874","jf442783a538c88e9":"jf442783a538c88e9","ja459aa76368cf70d":"ja459aa76368cf70d","j61ac15e5acdb7c22":"j61ac15e5acdb7c22","j45497fc242352233":"j45497fc242352233","j6c3a43105fa9aabc":"j6c3a43105fa9aabc","j21f365f406ead0ce":"j21f365f406ead0ce","jd9b3d710736a1033":"jd9b3d710736a1033","j1f8fd83844509fc6":"j1f8fd83844509fc6","je50e6e21b709eaa2":"je50e6e21b709eaa2","j8162c28b83258392":"j8162c28b83258392","je4134d78d87b06cb":"je4134d78d87b06cb","j205cc5f810f6cf0c":"j205cc5f810f6cf0c","j683876c74998c8e4":"j683876c74998c8e4","jcfb4498696f2b5c9":"jcfb4498696f2b5c9","jf7d5d97170fd2939":"jf7d5d97170fd2939","jc5e66b398ea2d1b8":"jc5e66b398ea2d1b8","j04f2bb0179e31591":"j04f2bb0179e31591","j4d5351863a15b5fa":"j4d5351863a15b5fa","j45e2046bb65605f0":"j45e2046bb65605f0","j5d77601924ad76e6":"j5d77601924ad76e6","j495bee07bc79e97b":"j495bee07bc79e97b","j3c3de257930ca41e":"j3c3de257930ca41e","jbf21f732e23f34f3":"jbf21f732e23f34f3","j01e5e9b4483acdc9":"j01e5e9b4483acdc9","j488db1eab4d99ef5":"j488db1eab4d99ef5","j1b05f2387b35ed38":"j1b05f2387b35ed38","j4ba8d1e9bed5d740":"j4ba8d1e9bed5d740","jd044bf4dc2e13866":"jd044bf4dc2e13866","j1fea87808da177a0":"j1fea87808da177a0","j70620b469c3a45da":"j70620b469c3a45da","j59725387cbf8a563":"j59725387cbf8a563","jbc8f0c23855a3969":"jbc8f0c23855a3969","ja9c1a743128c16d8":"ja9c1a743128c16d8","jeb9eb87358974c71":"jeb9eb87358974c71","j9802a8ea44493b3d":"j9802a8ea44493b3d","j87d934e5007cba0b":"j87d934e5007cba0b","j6a6aecec48dfeea9":"j6a6aecec48dfeea9","j36452ba36321507f":"j36452ba36321507f","j67e93453cf5305ea":"j67e93453cf5305ea","ja220b3563bd92c6a":"ja220b3563bd92c6a","j9a044d1ee8d588b4":"j9a044d1ee8d588b4","jc0a6c3fde4369cb2":"jc0a6c3fde4369cb2","j4e5068df85c133cc":"j4e5068df85c133cc","jac93078956bf7d1f":"jac93078956bf7d1f","j057d2a8b78b5f6d9":"j057d2a8b78b5f6d9","jdb1d220af7441b96":"jdb1d220af7441b96","j7294f895c25bebbe":"j7294f895c25bebbe","j3e49369847c6dab7":"j3e49369847c6dab7","j7df90c67b6553f15":"j7df90c67b6553f15","jca2da47ffc7267d1":"jca2da47ffc7267d1","jed25fe8100d7a0e8":"jed25fe8100d7a0e8","jae71f7088c01b850":"jae71f7088c01b850","jc7dba6faa783d8a9":"jc7dba6faa783d8a9","j703088c26d4f8a3b":"j703088c26d4f8a3b","j7dceb44a5f23a29d":"j7dceb44a5f23a29d","jb33aac19efc1ec00":"jb33aac19efc1ec00","j87b5d5fd91d74917":"j87b5d5fd91d74917","j8ec8de5ac22ebb8a":"j8ec8de5ac22ebb8a","jc3bd367857434f74":"jc3bd367857434f74","j1632c5a4a41b738c":"j1632c5a4a41b738c","jfb41a32357d5bd6e":"jfb41a32357d5bd6e","j5ea6ae457e73e834":"j5ea6ae457e73e834","j7d76b2b33ad6a506":"j7d76b2b33ad6a506","jf5843da2db727772":"jf5843da2db727772","jcebd720d159f9cf3":"jcebd720d159f9cf3","jc94a6e7f53de8ac7":"jc94a6e7f53de8ac7","j71b56d9cd3929ad7":"j71b56d9cd3929ad7","j84e178a622130765":"j84e178a622130765","jdee6adf510fbe6a2":"jdee6adf510fbe6a2","jbd0c83f915567c4d":"jbd0c83f915567c4d","j16ba0b11427a7775":"j16ba0b11427a7775","je04c06ec782b271c":"je04c06ec782b271c","jf146b2f84b5b08d8":"jf146b2f84b5b08d8","j4910e14feec1dcd1":"j4910e14feec1dcd1","j54727193306286b0":"j54727193306286b0","j71f3b3aa20ba9386":"j71f3b3aa20ba9386","j3f6208db04f0713e":"j3f6208db04f0713e","jb87b6d457d67efec":"jb87b6d457d67efec","j781f93584ac8f962":"j781f93584ac8f962","j15d7fd42e24cbfd8":"j15d7fd42e24cbfd8","jd20f18a134ececb9":"jd20f18a134ececb9","jc31d8ea5eef9bf10":"jc31d8ea5eef9bf10","jd84604d47ea9a493":"jd84604d47ea9a493","j93df5aca28c9dfc2":"j93df5aca28c9dfc2","jcd61bac858a6ebd8":"jcd61bac858a6ebd8","j102aa80cbde283b8":"j102aa80cbde283b8","j66cfcecef041ecff":"j66cfcecef041ecff","ja507c06fe5bdadc9":"ja507c06fe5bdadc9","jf805a866ebf6bba3":"jf805a866ebf6bba3","jae871f878fa96780":"jae871f878fa96780","j215f2d32ee89c20c":"j215f2d32ee89c20c"};const TYPES=[{"id":"j74a9e15f39ee4c2b","lv":4},{"id":"j5d3049198048df9f","lv":4},{"id":"jce6dd5ef132f7940","lv":4},{"id":"j2fb693e76e872b69","lv":2},{"id":"j6c08dd65af6a8e04","lv":2},{"id":"jae24ebed41078a15","lv":1},{"id":"ja01386502f75ed5c","lv":3},{"id":"j25845469e5973abd","lv":4},{"id":"j02618099693e99ac","lv":4},{"id":"jb8d6e7a08b446f7d","lv":4},{"id":"j91bf6a5fd23afa77","lv":3},{"id":"j2524cc8a3bdf5e72","lv":3},{"id":"jb722b93bbff64486","lv":3},{"id":"j79516ae40cd0ce94","lv":4},{"id":"jd3b7499f5e8dc0db","lv":3},{"id":"j3d6f051bbb96f8f2","lv":3},{"id":"j21fdc365fb5caf05","lv":3},{"id":"j65bd197906e4f1b6","lv":3},{"id":"jde5ff0cc107835f9","lv":3},{"id":"j1cb54f780098fcf2","lv":4},{"id":"j4700d8705d9cbc19","lv":4},{"id":"jda528ecb77e16d50","lv":4},{"id":"jb373575c3539613b","lv":3},{"id":"j549462d4d5dedecc","lv":3},{"id":"je3e5cd6e35a57817","lv":4},{"id":"jc7be832e52633628","lv":4},{"id":"j5257db7ed077e71e","lv":4},{"id":"jdd25e7d5fe890beb","lv":3},{"id":"j7327f0191dc5e40c","lv":3},{"id":"jf5d9cf77b44050d7","lv":3},{"id":"j388e804840c4d580","lv":4},{"id":"jb22888e6a8ea55f9","lv":4},{"id":"jb13916643698e9f3","lv":4},{"id":"j4b0d6321a3746dc8","lv":3},{"id":"j58bd8afd9eb7178e","lv":4},{"id":"j93bdf48e95c171f8","lv":4},{"id":"j6f8ecf549084dafc","lv":4},{"id":"j414c9fc61af2eef5","lv":4},{"id":"j7c478762e6d65874","lv":4},{"id":"jf442783a538c88e9","lv":4},{"id":"ja459aa76368cf70d","lv":4},{"id":"j61ac15e5acdb7c22","lv":4},{"id":"j45497fc242352233","lv":2},{"id":"j6c3a43105fa9aabc","lv":4},{"id":"j21f365f406ead0ce","lv":4},{"id":"jd9b3d710736a1033","lv":4},{"id":"j1f8fd83844509fc6","lv":4},{"id":"je50e6e21b709eaa2","lv":4},{"id":"j8162c28b83258392","lv":1},{"id":"je4134d78d87b06cb","lv":2},{"id":"j205cc5f810f6cf0c","lv":2},{"id":"j683876c74998c8e4","lv":2},{"id":"jcfb4498696f2b5c9","lv":2},{"id":"jf7d5d97170fd2939","lv":3},{"id":"jc5e66b398ea2d1b8","lv":2},{"id":"j04f2bb0179e31591","lv":3},{"id":"j4d5351863a15b5fa","lv":3},{"id":"j45e2046bb65605f0","lv":4},{"id":"j5d77601924ad76e6","lv":1},{"id":"j495bee07bc79e97b","lv":4},{"id":"j3c3de257930ca41e","lv":4},{"id":"jbf21f732e23f34f3","lv":4},{"id":"j01e5e9b4483acdc9","lv":4},{"id":"j488db1eab4d99ef5","lv":4},{"id":"j1b05f2387b35ed38","lv":4},{"id":"j4ba8d1e9bed5d740","lv":4},{"id":"jd044bf4dc2e13866","lv":4},{"id":"j1fea87808da177a0","lv":3},{"id":"j70620b469c3a45da","lv":4},{"id":"j59725387cbf8a563","lv":4},{"id":"jbc8f0c23855a3969","lv":4},{"id":"ja9c1a743128c16d8","lv":4},{"id":"jeb9eb87358974c71","lv":4},{"id":"j9802a8ea44493b3d","lv":4},{"id":"j87d934e5007cba0b","lv":4},{"id":"j6a6aecec48dfeea9","lv":4},{"id":"j36452ba36321507f","lv":4},{"id":"j67e93453cf5305ea","lv":4},{"id":"ja220b3563bd92c6a","lv":4},{"id":"j9a044d1ee8d588b4","lv":4},{"id":"jc0a6c3fde4369cb2","lv":3},{"id":"j4e5068df85c133cc","lv":4},{"id":"jac93078956bf7d1f","lv":3},{"id":"j057d2a8b78b5f6d9","lv":3},{"id":"jdb1d220af7441b96","lv":1},{"id":"j7294f895c25bebbe","lv":1},{"id":"j3e49369847c6dab7","lv":2},{"id":"j7df90c67b6553f15","lv":1},{"id":"jca2da47ffc7267d1","lv":1},{"id":"jed25fe8100d7a0e8","lv":2},{"id":"jae71f7088c01b850","lv":2},{"id":"jc7dba6faa783d8a9","lv":2},{"id":"j703088c26d4f8a3b","lv":2},{"id":"j7dceb44a5f23a29d","lv":4},{"id":"jb33aac19efc1ec00","lv":3},{"id":"j87b5d5fd91d74917","lv":2},{"id":"j8ec8de5ac22ebb8a","lv":1},{"id":"jc3bd367857434f74","lv":2},{"id":"j1632c5a4a41b738c","lv":2},{"id":"jfb41a32357d5bd6e","lv":2},{"id":"j5ea6ae457e73e834","lv":3},{"id":"j7d76b2b33ad6a506","lv":3},{"id":"jf5843da2db727772","lv":3},{"id":"jcebd720d159f9cf3","lv":3},{"id":"jc94a6e7f53de8ac7","lv":3},{"id":"j71b56d9cd3929ad7","lv":3},{"id":"j84e178a622130765","lv":4},{"id":"jdee6adf510fbe6a2","lv":4},{"id":"jbd0c83f915567c4d","lv":3},{"id":"j16ba0b11427a7775","lv":3},{"id":"je04c06ec782b271c","lv":1},{"id":"jf146b2f84b5b08d8","lv":3},{"id":"j4910e14feec1dcd1","lv":3},{"id":"j54727193306286b0","lv":2},{"id":"j71f3b3aa20ba9386","lv":2},{"id":"j3f6208db04f0713e","lv":3},{"id":"jb87b6d457d67efec","lv":1},{"id":"j781f93584ac8f962","lv":3},{"id":"j15d7fd42e24cbfd8","lv":3},{"id":"jd20f18a134ececb9","lv":3},{"id":"jc31d8ea5eef9bf10","lv":2},{"id":"jd84604d47ea9a493","lv":3},{"id":"j93df5aca28c9dfc2","lv":3},{"id":"jcd61bac858a6ebd8","lv":3},{"id":"j102aa80cbde283b8","lv":4},{"id":"j66cfcecef041ecff","lv":2},{"id":"ja507c06fe5bdadc9","lv":3},{"id":"jf805a866ebf6bba3","lv":3},{"id":"jae871f878fa96780","lv":4},{"id":"j215f2d32ee89c20c","lv":4}];
REGISTER({unit:"62-05-02",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
