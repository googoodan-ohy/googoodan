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
const P="native_1cd2b2933c25844fddd3",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_71a0edcace37";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j24ba344910652bcc":"j24ba344910652bcc","j8ef4237a4ad1fdfd":"j8ef4237a4ad1fdfd","j22f3d26556dc0c10":"j22f3d26556dc0c10","j3ed7e9ed52c3c850":"j3ed7e9ed52c3c850","j8a96f04bf73883a3":"j8a96f04bf73883a3","j4fcbfd52744bc960":"j4fcbfd52744bc960","j6ac1d51548ec6079":"j6ac1d51548ec6079","jbe4c5401f7352eb9":"jbe4c5401f7352eb9","j2c44985a5f8ebc36":"j2c44985a5f8ebc36","j9269a8473a5b34df":"j9269a8473a5b34df","j7592638fce4c74ab":"j7592638fce4c74ab","j8eff8df4edc0aa3f":"j8eff8df4edc0aa3f","jd47d133d7bf79a1f":"jd47d133d7bf79a1f","j48a5694939a0b495":"j48a5694939a0b495","j56b266497ac25945":"j56b266497ac25945","j0778642cdad9ff9f":"j0778642cdad9ff9f","jdc9f8dd80c36c868":"jdc9f8dd80c36c868","j54920dfe62b0b75e":"j54920dfe62b0b75e","j5131a1ad9db27929":"j5131a1ad9db27929","j7f479d56a28fca4d":"j7f479d56a28fca4d","j0b84c4374ebbdb40":"j0b84c4374ebbdb40","j5435a0c7e639d772":"j5435a0c7e639d772","j2ea6c025b4a5c791":"j2ea6c025b4a5c791","ja858695c021412ef":"ja858695c021412ef","jb64d71c769c960ef":"jb64d71c769c960ef","j336fbbb0974ca91e":"j336fbbb0974ca91e","j1bf2660327d0ce5b":"j1bf2660327d0ce5b","j8f2f209124264bcc":"j8f2f209124264bcc","j7be845deb0668255":"j7be845deb0668255","j866a67f90cf6e8a1":"j866a67f90cf6e8a1","j8be2ee6e8a0ddf35":"j8be2ee6e8a0ddf35","j06c01b3d04113ed6":"j06c01b3d04113ed6","jd2c1143e14537832":"jd2c1143e14537832","jaae7799241a20c90":"jaae7799241a20c90","j9d8e3aebf3f8b7af":"j9d8e3aebf3f8b7af","jcddd969737936c58":"jcddd969737936c58","jb53539a18f7f3755":"jb53539a18f7f3755","j6dfd5200053afde6":"j6dfd5200053afde6","j5822becee8d9a9b0":"j5822becee8d9a9b0","j827b46809f8401cb":"j827b46809f8401cb","j411fa21623689845":"j411fa21623689845","jf76597d1304b7d01":"jf76597d1304b7d01","j10a410ffd5a88c55":"j10a410ffd5a88c55","j842e02fc0b27c0c0":"j842e02fc0b27c0c0","je07107b3329f2690":"je07107b3329f2690","j68ecefb28bab2c65":"j68ecefb28bab2c65","j296318e5c6e7ac7a":"j296318e5c6e7ac7a","jb0e3b53a6647270d":"jb0e3b53a6647270d","j068f5c6902646022":"j068f5c6902646022","je4f9fd686d7cf249":"je4f9fd686d7cf249","j9c71d6affec7ffab":"j9c71d6affec7ffab","j156a6ad45892d29c":"j156a6ad45892d29c","jd9b20cec246a42b9":"jd9b20cec246a42b9","j57f33031bde1c3fe":"j57f33031bde1c3fe","j1cae3b1d9e5ce8d9":"j1cae3b1d9e5ce8d9","ja83ba8ae0a878a4f":"ja83ba8ae0a878a4f","jf63be6849fa28de9":"jf63be6849fa28de9","j81abd1bcf5d0a9b3":"j81abd1bcf5d0a9b3","j8435f792f4f4f1f0":"j8435f792f4f4f1f0","jfbcd711da6c3d830":"jfbcd711da6c3d830","j3a3b5b2cb9dbbaf0":"j3a3b5b2cb9dbbaf0","jd7c6c24d6d9da766":"jd7c6c24d6d9da766","jb9782bb48b7b0b27":"jb9782bb48b7b0b27","j5369143522e984d6":"j5369143522e984d6","j116e0b52c48e55e3":"j116e0b52c48e55e3","j3a4a474419b83fc9":"j3a4a474419b83fc9","j6bb68a533d32a7eb":"j6bb68a533d32a7eb","j0a22605d18cbd269":"j0a22605d18cbd269","j153d1fbf825f19b4":"j153d1fbf825f19b4","j642ce9be7fde84a4":"j642ce9be7fde84a4","ja61829442dc5bd7b":"ja61829442dc5bd7b","jed535016b1127376":"jed535016b1127376","jcce5b43334493040":"jcce5b43334493040","j3fbd9166e9179c7d":"j3fbd9166e9179c7d","jcf30bc8330c453d0":"jcf30bc8330c453d0","j12333da4de45e491":"j12333da4de45e491","j0c8914abda305302":"j0c8914abda305302","ja1481c68dc463e06":"ja1481c68dc463e06","j39c2ed8319c27cbd":"j39c2ed8319c27cbd","j29d37955594426fd":"j29d37955594426fd","j281fd0766cb37987":"j281fd0766cb37987","j16af228991a6686f":"j16af228991a6686f","j74c209a2e4d57d24":"j74c209a2e4d57d24","j3395eac740d0d976":"j3395eac740d0d976","j3b62bb404b005043":"j3b62bb404b005043","j682d8bc042b5c5c9":"j682d8bc042b5c5c9","jb6c09f1f1c52ba47":"jb6c09f1f1c52ba47","jb66704454160a9a9":"jb66704454160a9a9","jd78754456ed8138b":"jd78754456ed8138b","j0a7bd0c43c34a6ad":"j0a7bd0c43c34a6ad","j3bc510b33e9bb9c5":"j3bc510b33e9bb9c5","j52902ee656fe67fe":"j52902ee656fe67fe","jc5bbf6f280f929dd":"jc5bbf6f280f929dd","jecdd46442d11cbca":"jecdd46442d11cbca","ja1ca88075df3612f":"ja1ca88075df3612f","j776845737dd82021":"j776845737dd82021","jdc0f1f3ad4ea1e73":"jdc0f1f3ad4ea1e73","j2544e00b088b193f":"j2544e00b088b193f","j576a27126d82a1ae":"j576a27126d82a1ae","j822115c458db02c0":"j822115c458db02c0","j0ed3ca6a77f237ec":"j0ed3ca6a77f237ec","jf6e57176d6ba051f":"jf6e57176d6ba051f","ja221b50fa298d739":"ja221b50fa298d739","jdc4471acf11dde60":"jdc4471acf11dde60","jee20fc9c3737c824":"jee20fc9c3737c824","jf500fb305892a2dc":"jf500fb305892a2dc","j2fb928f53a01ed7a":"j2fb928f53a01ed7a","jac7a40f20a175cdb":"jac7a40f20a175cdb","j55dab6021965a7f0":"j55dab6021965a7f0"};const TYPES=[{"id":"j24ba344910652bcc","lv":1},{"id":"j8ef4237a4ad1fdfd","lv":1},{"id":"j22f3d26556dc0c10","lv":3},{"id":"j3ed7e9ed52c3c850","lv":4},{"id":"j8a96f04bf73883a3","lv":3},{"id":"j4fcbfd52744bc960","lv":3},{"id":"j6ac1d51548ec6079","lv":2},{"id":"jbe4c5401f7352eb9","lv":1},{"id":"j2c44985a5f8ebc36","lv":4},{"id":"j9269a8473a5b34df","lv":4},{"id":"j7592638fce4c74ab","lv":4},{"id":"j8eff8df4edc0aa3f","lv":4},{"id":"jd47d133d7bf79a1f","lv":4},{"id":"j48a5694939a0b495","lv":4},{"id":"j56b266497ac25945","lv":3},{"id":"j0778642cdad9ff9f","lv":3},{"id":"jdc9f8dd80c36c868","lv":4},{"id":"j54920dfe62b0b75e","lv":4},{"id":"j5131a1ad9db27929","lv":3},{"id":"j7f479d56a28fca4d","lv":3},{"id":"j0b84c4374ebbdb40","lv":3},{"id":"j5435a0c7e639d772","lv":3},{"id":"j2ea6c025b4a5c791","lv":3},{"id":"ja858695c021412ef","lv":3},{"id":"jb64d71c769c960ef","lv":4},{"id":"j336fbbb0974ca91e","lv":3},{"id":"j1bf2660327d0ce5b","lv":3},{"id":"j8f2f209124264bcc","lv":2},{"id":"j7be845deb0668255","lv":3},{"id":"j866a67f90cf6e8a1","lv":4},{"id":"j8be2ee6e8a0ddf35","lv":4},{"id":"j06c01b3d04113ed6","lv":4},{"id":"jd2c1143e14537832","lv":3},{"id":"jaae7799241a20c90","lv":4},{"id":"j9d8e3aebf3f8b7af","lv":4},{"id":"jcddd969737936c58","lv":3},{"id":"jb53539a18f7f3755","lv":2},{"id":"j6dfd5200053afde6","lv":1},{"id":"j5822becee8d9a9b0","lv":1},{"id":"j827b46809f8401cb","lv":1},{"id":"j411fa21623689845","lv":4},{"id":"jf76597d1304b7d01","lv":4},{"id":"j10a410ffd5a88c55","lv":4},{"id":"j842e02fc0b27c0c0","lv":4},{"id":"je07107b3329f2690","lv":3},{"id":"j68ecefb28bab2c65","lv":3},{"id":"j296318e5c6e7ac7a","lv":3},{"id":"jb0e3b53a6647270d","lv":3},{"id":"j068f5c6902646022","lv":2},{"id":"je4f9fd686d7cf249","lv":4},{"id":"j9c71d6affec7ffab","lv":4},{"id":"j156a6ad45892d29c","lv":3},{"id":"jd9b20cec246a42b9","lv":3},{"id":"j57f33031bde1c3fe","lv":3},{"id":"j1cae3b1d9e5ce8d9","lv":2},{"id":"ja83ba8ae0a878a4f","lv":3},{"id":"jf63be6849fa28de9","lv":3},{"id":"j81abd1bcf5d0a9b3","lv":4},{"id":"j8435f792f4f4f1f0","lv":2},{"id":"jfbcd711da6c3d830","lv":2},{"id":"j3a3b5b2cb9dbbaf0","lv":1},{"id":"jd7c6c24d6d9da766","lv":1},{"id":"jb9782bb48b7b0b27","lv":1},{"id":"j5369143522e984d6","lv":2},{"id":"j116e0b52c48e55e3","lv":2},{"id":"j3a4a474419b83fc9","lv":2},{"id":"j6bb68a533d32a7eb","lv":1},{"id":"j0a22605d18cbd269","lv":4},{"id":"j153d1fbf825f19b4","lv":4},{"id":"j642ce9be7fde84a4","lv":2},{"id":"ja61829442dc5bd7b","lv":1},{"id":"jed535016b1127376","lv":2},{"id":"jcce5b43334493040","lv":2},{"id":"j3fbd9166e9179c7d","lv":2},{"id":"jcf30bc8330c453d0","lv":4},{"id":"j12333da4de45e491","lv":4},{"id":"j0c8914abda305302","lv":4},{"id":"ja1481c68dc463e06","lv":4},{"id":"j39c2ed8319c27cbd","lv":4},{"id":"j29d37955594426fd","lv":4},{"id":"j281fd0766cb37987","lv":3},{"id":"j16af228991a6686f","lv":4},{"id":"j74c209a2e4d57d24","lv":1},{"id":"j3395eac740d0d976","lv":1},{"id":"j3b62bb404b005043","lv":2},{"id":"j682d8bc042b5c5c9","lv":1},{"id":"jb6c09f1f1c52ba47","lv":1},{"id":"jb66704454160a9a9","lv":2},{"id":"jd78754456ed8138b","lv":2},{"id":"j0a7bd0c43c34a6ad","lv":1},{"id":"j3bc510b33e9bb9c5","lv":1},{"id":"j52902ee656fe67fe","lv":2},{"id":"jc5bbf6f280f929dd","lv":2},{"id":"jecdd46442d11cbca","lv":1},{"id":"ja1ca88075df3612f","lv":2},{"id":"j776845737dd82021","lv":4},{"id":"jdc0f1f3ad4ea1e73","lv":4},{"id":"j2544e00b088b193f","lv":2},{"id":"j576a27126d82a1ae","lv":2},{"id":"j822115c458db02c0","lv":3},{"id":"j0ed3ca6a77f237ec","lv":1},{"id":"jf6e57176d6ba051f","lv":2},{"id":"ja221b50fa298d739","lv":2},{"id":"jdc4471acf11dde60","lv":2},{"id":"jee20fc9c3737c824","lv":2},{"id":"jf500fb305892a2dc","lv":1},{"id":"j2fb928f53a01ed7a","lv":1},{"id":"jac7a40f20a175cdb","lv":1},{"id":"j55dab6021965a7f0","lv":1}];
REGISTER({unit:"51-06-01",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
