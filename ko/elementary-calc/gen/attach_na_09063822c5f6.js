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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_09063822c5f6";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j94248812d34e407b":"j94248812d34e407b","j9f890d7d641e545e":"j9f890d7d641e545e","j959b1ff896c3b096":"j959b1ff896c3b096","jf8f54307f96e0b55":"jf8f54307f96e0b55","j733189f0e76c6364":"j733189f0e76c6364","j5361e5db73c47c83":"j5361e5db73c47c83","j372a7febbbfc1371":"j372a7febbbfc1371","j8bf1e563e47eb68e":"j8bf1e563e47eb68e","j3c4063708a717a81":"j3c4063708a717a81","j64ed420d42171a0e":"j64ed420d42171a0e","jbe1a3ee9394b4110":"jbe1a3ee9394b4110","j1c33fbc0fbfa6861":"j1c33fbc0fbfa6861","ja26f10001794c678":"ja26f10001794c678","j5f976156ebae18c9":"j5f976156ebae18c9","jd1223c5d2d3c5baa":"jd1223c5d2d3c5baa","j07180a193e3027d4":"j07180a193e3027d4","jb9eb7570b65a7a3b":"jb9eb7570b65a7a3b","j0c896992d10499c4":"j0c896992d10499c4","j50713839c10541fd":"j50713839c10541fd","j1038e06750f1b0e5":"j1038e06750f1b0e5","j7541d8971a24cf78":"j7541d8971a24cf78","ja8df47fa0df676f6":"ja8df47fa0df676f6","je56c9f29cca9a912":"je56c9f29cca9a912","je64214c06b052d23":"je64214c06b052d23","jad05bcd30c73a362":"jad05bcd30c73a362","j1023b9c46b417048":"j1023b9c46b417048","j704a278a95db1fc3":"j704a278a95db1fc3","ja0a5255bd13086e6":"ja0a5255bd13086e6","jb2eba4b42a93d224":"jb2eba4b42a93d224","j4c52adca593a62b1":"j4c52adca593a62b1","j7b5e58f0007610d3":"j7b5e58f0007610d3","jbf260a1236c29ed0":"jbf260a1236c29ed0","j38240d7b6b30e867":"j38240d7b6b30e867","j3657b23ceb19d429":"j3657b23ceb19d429","j251baa4d2483078f":"j251baa4d2483078f","j9d6446d826844486":"j9d6446d826844486","j74f3ccb30780eaa6":"j74f3ccb30780eaa6","jad4912ec8a1e972d":"jad4912ec8a1e972d","j93b6523220e4890a":"j93b6523220e4890a","j05228bdcc6ee7d0f":"j05228bdcc6ee7d0f","ja9112dfececf5d0c":"ja9112dfececf5d0c","j19577a7841b22122":"j19577a7841b22122","j837f4a2daccdedc2":"j837f4a2daccdedc2","jcc39089cf7e5bd9d":"jcc39089cf7e5bd9d","jf0ec32ae0fe973ce":"jf0ec32ae0fe973ce","j6a22f611dfa28060":"j6a22f611dfa28060","j849c2113eb0ddb0a":"j849c2113eb0ddb0a","j0f91a7af558f69d4":"j0f91a7af558f69d4","j2a29629b91ff80b4":"j2a29629b91ff80b4","j360faad5e8da07f5":"j360faad5e8da07f5","j2734fb82bb29acf0":"j2734fb82bb29acf0","j36ce31014d498fe7":"j36ce31014d498fe7","j62ddb966eff8d5fe":"j62ddb966eff8d5fe","j8f1289333b2fb733":"j8f1289333b2fb733","jf80b03712b55e7d9":"jf80b03712b55e7d9","j32bf0b59c26ba7d4":"j32bf0b59c26ba7d4","jb32f02d9a169cfd2":"jb32f02d9a169cfd2","j1cb23cfff3f7c47f":"j1cb23cfff3f7c47f","j2de41ecb90cf3ee4":"j2de41ecb90cf3ee4","jb8853de980a3ea6c":"jb8853de980a3ea6c","j127b29d071deef2e":"j127b29d071deef2e","j3c88a448bf3beb4a":"j3c88a448bf3beb4a","j773698080ee58100":"j773698080ee58100","j8bdbd3eb24b51cf7":"j8bdbd3eb24b51cf7","j1256c43a92bce2e1":"j1256c43a92bce2e1","jb2ef9fb1d35732d3":"jb2ef9fb1d35732d3","j57bb4a253be0a220":"j57bb4a253be0a220","jb9cd5c2c4ab853cf":"jb9cd5c2c4ab853cf","j08ddb9e6f96ffb5e":"j08ddb9e6f96ffb5e","jaf0a7c98110ce149":"jaf0a7c98110ce149","jce240bac633bf542":"jce240bac633bf542","j00ef0e70696c1e0a":"j00ef0e70696c1e0a","jb200afabcac0ccac":"jb200afabcac0ccac","jccb505f3b7fa85cb":"jccb505f3b7fa85cb","j1a6a31347c66699e":"j1a6a31347c66699e","j97d7d6c4d1fa769a":"j97d7d6c4d1fa769a","j2e75f57a50932f83":"j2e75f57a50932f83","j7602e838dbcb07be":"j7602e838dbcb07be","j04ae54c5761030d3":"j04ae54c5761030d3","jea89b049f48d926d":"jea89b049f48d926d","j1acd71af1075ea0d":"j1acd71af1075ea0d","j77b53ab5ea428fd0":"j77b53ab5ea428fd0","j97002121196aff0a":"j97002121196aff0a","jb9dad75e062f8159":"jb9dad75e062f8159","j9d4787ea2341700f":"j9d4787ea2341700f","j43b9d0b3e4c7b382":"j43b9d0b3e4c7b382","jf71584c3d3107ed3":"jf71584c3d3107ed3","j7b94745d744a113e":"j7b94745d744a113e","j3703f21e6a1c79e9":"j3703f21e6a1c79e9","jf4eea6e208d18874":"jf4eea6e208d18874","j12ad8db64463d8f6":"j12ad8db64463d8f6","j5fcc92aa3aa5e80e":"j5fcc92aa3aa5e80e","j361415da4b877e2f":"j361415da4b877e2f","j7396a4f9734ecf9c":"j7396a4f9734ecf9c","j003bf0e07a860e3f":"j003bf0e07a860e3f","j4159243b00f5d84b":"j4159243b00f5d84b","je5624df6a9ac6ed9":"je5624df6a9ac6ed9","j651d735f95a1e032":"j651d735f95a1e032","j57450560a59249fa":"j57450560a59249fa","j4c4e2226eed1f871":"j4c4e2226eed1f871","j6ecf677140fc98d5":"j6ecf677140fc98d5","jeb5ad1e733f49949":"jeb5ad1e733f49949","jdc2914ad43327fe2":"jdc2914ad43327fe2","j00046bf38199bb39":"j00046bf38199bb39","j56a75e16c9e89bac":"j56a75e16c9e89bac","j1c2691852a13fb68":"j1c2691852a13fb68","j7abcfc971c5d5d72":"j7abcfc971c5d5d72","j47cd11e87ffe3bf9":"j47cd11e87ffe3bf9","j04369d45a405ac82":"j04369d45a405ac82","j079612bc48a58360":"j079612bc48a58360","jb7c1a07e2d9d91b9":"jb7c1a07e2d9d91b9","j9fed15366dd9673b":"j9fed15366dd9673b","j6e715b70b30d6b10":"j6e715b70b30d6b10","jbf14eb8534994cd9":"jbf14eb8534994cd9","j91fd0ce44e66364c":"j91fd0ce44e66364c","j2e0528e83c215d4a":"j2e0528e83c215d4a","jb3ac3649b3e34847":"jb3ac3649b3e34847","j812513363978ba24":"j812513363978ba24","j8286d37c0eff85b4":"j8286d37c0eff85b4","j97db9eae1b69b3d7":"j97db9eae1b69b3d7","jc653f6e7b76c7620":"jc653f6e7b76c7620","j9ffe4bda59f3aeb3":"j9ffe4bda59f3aeb3","j1b9b106bf5516bae":"j1b9b106bf5516bae","jfe08f7e501701465":"jfe08f7e501701465","j4d1600b50907ca92":"j4d1600b50907ca92","j552da449acb07682":"j552da449acb07682","j01af34d201bd57c1":"j01af34d201bd57c1","j165c68ec8bb422c6":"j165c68ec8bb422c6","j8ae2b70d75c81ddb":"j8ae2b70d75c81ddb","jdc021a9d36171743":"jdc021a9d36171743"};const TYPES=[{"id":"j94248812d34e407b","lv":4},{"id":"j9f890d7d641e545e","lv":3},{"id":"j959b1ff896c3b096","lv":1},{"id":"jf8f54307f96e0b55","lv":4},{"id":"j733189f0e76c6364","lv":4},{"id":"j5361e5db73c47c83","lv":4},{"id":"j372a7febbbfc1371","lv":4},{"id":"j8bf1e563e47eb68e","lv":3},{"id":"j3c4063708a717a81","lv":4},{"id":"j64ed420d42171a0e","lv":2},{"id":"jbe1a3ee9394b4110","lv":4},{"id":"j1c33fbc0fbfa6861","lv":4},{"id":"ja26f10001794c678","lv":3},{"id":"j5f976156ebae18c9","lv":3},{"id":"jd1223c5d2d3c5baa","lv":4},{"id":"j07180a193e3027d4","lv":3},{"id":"jb9eb7570b65a7a3b","lv":4},{"id":"j0c896992d10499c4","lv":4},{"id":"j50713839c10541fd","lv":4},{"id":"j1038e06750f1b0e5","lv":4},{"id":"j7541d8971a24cf78","lv":4},{"id":"ja8df47fa0df676f6","lv":4},{"id":"je56c9f29cca9a912","lv":4},{"id":"je64214c06b052d23","lv":4},{"id":"jad05bcd30c73a362","lv":3},{"id":"j1023b9c46b417048","lv":4},{"id":"j704a278a95db1fc3","lv":4},{"id":"ja0a5255bd13086e6","lv":3},{"id":"jb2eba4b42a93d224","lv":3},{"id":"j4c52adca593a62b1","lv":4},{"id":"j7b5e58f0007610d3","lv":4},{"id":"jbf260a1236c29ed0","lv":4},{"id":"j38240d7b6b30e867","lv":4},{"id":"j3657b23ceb19d429","lv":3},{"id":"j251baa4d2483078f","lv":3},{"id":"j9d6446d826844486","lv":3},{"id":"j74f3ccb30780eaa6","lv":3},{"id":"jad4912ec8a1e972d","lv":3},{"id":"j93b6523220e4890a","lv":3},{"id":"j05228bdcc6ee7d0f","lv":3},{"id":"ja9112dfececf5d0c","lv":2},{"id":"j19577a7841b22122","lv":3},{"id":"j837f4a2daccdedc2","lv":3},{"id":"jcc39089cf7e5bd9d","lv":3},{"id":"jf0ec32ae0fe973ce","lv":2},{"id":"j6a22f611dfa28060","lv":2},{"id":"j849c2113eb0ddb0a","lv":3},{"id":"j0f91a7af558f69d4","lv":2},{"id":"j2a29629b91ff80b4","lv":2},{"id":"j360faad5e8da07f5","lv":1},{"id":"j2734fb82bb29acf0","lv":1},{"id":"j36ce31014d498fe7","lv":1},{"id":"j62ddb966eff8d5fe","lv":2},{"id":"j8f1289333b2fb733","lv":1},{"id":"jf80b03712b55e7d9","lv":1},{"id":"j32bf0b59c26ba7d4","lv":2},{"id":"jb32f02d9a169cfd2","lv":2},{"id":"j1cb23cfff3f7c47f","lv":3},{"id":"j2de41ecb90cf3ee4","lv":2},{"id":"jb8853de980a3ea6c","lv":3},{"id":"j127b29d071deef2e","lv":3},{"id":"j3c88a448bf3beb4a","lv":3},{"id":"j773698080ee58100","lv":3},{"id":"j8bdbd3eb24b51cf7","lv":3},{"id":"j1256c43a92bce2e1","lv":1},{"id":"jb2ef9fb1d35732d3","lv":2},{"id":"j57bb4a253be0a220","lv":2},{"id":"jb9cd5c2c4ab853cf","lv":4},{"id":"j08ddb9e6f96ffb5e","lv":1},{"id":"jaf0a7c98110ce149","lv":3},{"id":"jce240bac633bf542","lv":3},{"id":"j00ef0e70696c1e0a","lv":4},{"id":"jb200afabcac0ccac","lv":4},{"id":"jccb505f3b7fa85cb","lv":2},{"id":"j1a6a31347c66699e","lv":3},{"id":"j97d7d6c4d1fa769a","lv":4},{"id":"j2e75f57a50932f83","lv":4},{"id":"j7602e838dbcb07be","lv":4},{"id":"j04ae54c5761030d3","lv":4},{"id":"jea89b049f48d926d","lv":1},{"id":"j1acd71af1075ea0d","lv":1},{"id":"j77b53ab5ea428fd0","lv":2},{"id":"j97002121196aff0a","lv":3},{"id":"jb9dad75e062f8159","lv":3},{"id":"j9d4787ea2341700f","lv":3},{"id":"j43b9d0b3e4c7b382","lv":3},{"id":"jf71584c3d3107ed3","lv":3},{"id":"j7b94745d744a113e","lv":2},{"id":"j3703f21e6a1c79e9","lv":3},{"id":"jf4eea6e208d18874","lv":3},{"id":"j12ad8db64463d8f6","lv":2},{"id":"j5fcc92aa3aa5e80e","lv":1},{"id":"j361415da4b877e2f","lv":1},{"id":"j7396a4f9734ecf9c","lv":3},{"id":"j003bf0e07a860e3f","lv":2},{"id":"j4159243b00f5d84b","lv":1},{"id":"je5624df6a9ac6ed9","lv":1},{"id":"j651d735f95a1e032","lv":1},{"id":"j57450560a59249fa","lv":1},{"id":"j4c4e2226eed1f871","lv":3},{"id":"j6ecf677140fc98d5","lv":2},{"id":"jeb5ad1e733f49949","lv":2},{"id":"jdc2914ad43327fe2","lv":2},{"id":"j00046bf38199bb39","lv":2},{"id":"j56a75e16c9e89bac","lv":2},{"id":"j1c2691852a13fb68","lv":2},{"id":"j7abcfc971c5d5d72","lv":3},{"id":"j47cd11e87ffe3bf9","lv":3},{"id":"j04369d45a405ac82","lv":2},{"id":"j079612bc48a58360","lv":2},{"id":"jb7c1a07e2d9d91b9","lv":2},{"id":"j9fed15366dd9673b","lv":3},{"id":"j6e715b70b30d6b10","lv":2},{"id":"jbf14eb8534994cd9","lv":2},{"id":"j91fd0ce44e66364c","lv":2},{"id":"j2e0528e83c215d4a","lv":3},{"id":"jb3ac3649b3e34847","lv":3},{"id":"j812513363978ba24","lv":3},{"id":"j8286d37c0eff85b4","lv":2},{"id":"j97db9eae1b69b3d7","lv":1},{"id":"jc653f6e7b76c7620","lv":2},{"id":"j9ffe4bda59f3aeb3","lv":2},{"id":"j1b9b106bf5516bae","lv":1},{"id":"jfe08f7e501701465","lv":2},{"id":"j4d1600b50907ca92","lv":2},{"id":"j552da449acb07682","lv":2},{"id":"j01af34d201bd57c1","lv":2},{"id":"j165c68ec8bb422c6","lv":2},{"id":"j8ae2b70d75c81ddb","lv":2},{"id":"jdc021a9d36171743","lv":2}];
REGISTER({unit:"61-04-03",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
