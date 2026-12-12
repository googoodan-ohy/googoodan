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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_cf048e501215";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"je11bd70352dcc67f":"je11bd70352dcc67f","jf85264724c69e0b9":"jf85264724c69e0b9","jb1b503a117cf02d9":"jb1b503a117cf02d9","jca90e3342e387e42":"jca90e3342e387e42","ja1abd03534688da7":"ja1abd03534688da7","je584a88f851f1459":"je584a88f851f1459","j3799c36a3fa0e477":"j3799c36a3fa0e477","jfc8594b0f2f41a98":"jfc8594b0f2f41a98","j7841b091f63d2251":"j7841b091f63d2251","jd2f94e2af3d07e58":"jd2f94e2af3d07e58","jf71f7417147df903":"jf71f7417147df903","jd84a80455fe735ae":"jd84a80455fe735ae","j62583ca873de5c99":"j62583ca873de5c99","j369051154188f4c9":"j369051154188f4c9","j4ee5ff90df4ea9d2":"j4ee5ff90df4ea9d2","j7d26c61ddde4e9dd":"j7d26c61ddde4e9dd","jd5f8149efdecc599":"jd5f8149efdecc599","j3712ec311058f544":"j3712ec311058f544","ja3b1d7584bceb38d":"ja3b1d7584bceb38d","j0b67618a5740075b":"j0b67618a5740075b","jfa6c952b9333d1df":"jfa6c952b9333d1df","j363dbf67b0c9a77e":"j363dbf67b0c9a77e","j11508034416cb207":"j11508034416cb207","j17970b7f3e4a6a9e":"j17970b7f3e4a6a9e","je934a3da1a5ca7f8":"je934a3da1a5ca7f8","j8d722086a8dc0cd9":"j8d722086a8dc0cd9","jc0f70731fbb66b6c":"jc0f70731fbb66b6c","jae5bdeffbe0e7d78":"jae5bdeffbe0e7d78","j3d4be3fc309d0df6":"j3d4be3fc309d0df6","jf2c4469b90f4da9f":"jf2c4469b90f4da9f","j98327fd5628be0e2":"j98327fd5628be0e2","j0675d5b6b9c7f2eb":"j0675d5b6b9c7f2eb","ja5fbf9deb6a18404":"ja5fbf9deb6a18404","j469bd8a0be6b8d56":"j469bd8a0be6b8d56","j525474bcbfe5f8b9":"j525474bcbfe5f8b9","j9eb14af61f9fe7d4":"j9eb14af61f9fe7d4","jcc004d80d4de85ce":"jcc004d80d4de85ce","jc609dc6968c478be":"jc609dc6968c478be","j44d12f7cd7428ae5":"j44d12f7cd7428ae5","ja99d64e280022cb6":"ja99d64e280022cb6","j724d69557b304ccd":"j724d69557b304ccd","j9ebe34bcb9206b35":"j9ebe34bcb9206b35","jb81d6e662f2e8515":"jb81d6e662f2e8515","j8c582ad2444ac8c1":"j8c582ad2444ac8c1","j0b7db1f05c668e9c":"j0b7db1f05c668e9c","je3a35985ca4c1d4c":"je3a35985ca4c1d4c","j33e3fbba9f77110e":"j33e3fbba9f77110e","j87449241563cd9f6":"j87449241563cd9f6","jf8803d520a9ab7c7":"jf8803d520a9ab7c7","jf4f79faecac4738e":"jf4f79faecac4738e","j7f022e619a0d09a0":"j7f022e619a0d09a0","jbde989c48a8047d6":"jbde989c48a8047d6","j121aee2bd434da93":"j121aee2bd434da93","j01cced423c02f3c8":"j01cced423c02f3c8","je56aed6c3bb0a6e4":"je56aed6c3bb0a6e4","j4ae206c1030bfcc4":"j4ae206c1030bfcc4","jd7fd7be607ae5dfd":"jd7fd7be607ae5dfd","j81cfd93b3427fb1d":"j81cfd93b3427fb1d","j8743eff34dd6ead4":"j8743eff34dd6ead4","j080b27b43875feab":"j080b27b43875feab","jafa3565b81a45e68":"jafa3565b81a45e68","ja88fd3453b600467":"ja88fd3453b600467","jddf5923396d98629":"jddf5923396d98629","j58d9f8921e7946ba":"j58d9f8921e7946ba","j45270d2d4deeaca6":"j45270d2d4deeaca6","j853a606d28ae2671":"j853a606d28ae2671","j5f441ffbf8c9e3e4":"j5f441ffbf8c9e3e4","j9d7a7fa56e8415c6":"j9d7a7fa56e8415c6","j42be3bba87375d16":"j42be3bba87375d16","j5f0f8250ab6cb3ca":"j5f0f8250ab6cb3ca","jf547a0b8c662f0d2":"jf547a0b8c662f0d2","jb6da97f21ef2a63e":"jb6da97f21ef2a63e","j049a18d194657e12":"j049a18d194657e12","j65af128782076e12":"j65af128782076e12","jad41f9b266294fdc":"jad41f9b266294fdc","j4b080e2b861b7059":"j4b080e2b861b7059","ja98e04c1c42ac4ae":"ja98e04c1c42ac4ae","j2f0057ff53dd7524":"j2f0057ff53dd7524","jde2603579395b766":"jde2603579395b766","j44c60c24e9313c21":"j44c60c24e9313c21","j1de2860d82d141a2":"j1de2860d82d141a2","j339acc6b4389da5f":"j339acc6b4389da5f","j06e34e6c4af7b1e8":"j06e34e6c4af7b1e8","j4475a9ae867dea4d":"j4475a9ae867dea4d","jaa8fff5be9ce908a":"jaa8fff5be9ce908a","jd731a63dc999db98":"jd731a63dc999db98","j33f28ba92a374af7":"j33f28ba92a374af7","j8e760d1b07efce51":"j8e760d1b07efce51","jffb4e1e401dad20a":"jffb4e1e401dad20a","jf1cc343ac6c74999":"jf1cc343ac6c74999","j52b9883ad8326c49":"j52b9883ad8326c49","j477ed769aa920833":"j477ed769aa920833","jb7ffeb90a56cb01b":"jb7ffeb90a56cb01b","j910fe8f2c79154a8":"j910fe8f2c79154a8","jba265924b81c1088":"jba265924b81c1088","j2a92f12b0034ef71":"j2a92f12b0034ef71","jba946a170ba07604":"jba946a170ba07604","jfbaf2907e97d37d5":"jfbaf2907e97d37d5","j643646f3c4dd28a7":"j643646f3c4dd28a7","j9e34eaa5db8ec11c":"j9e34eaa5db8ec11c","j4b4e8d049009737a":"j4b4e8d049009737a","jfb328248bd7931de":"jfb328248bd7931de","j78e058f6bc7dc48a":"j78e058f6bc7dc48a","j72e90aec84332a0e":"j72e90aec84332a0e","jf8187ca9259c2d8e":"jf8187ca9259c2d8e","j02b505e78eab7006":"j02b505e78eab7006","jc88d33a82d981edb":"jc88d33a82d981edb","j4334e80b557f4958":"j4334e80b557f4958","j28fd71818f0ca247":"j28fd71818f0ca247","j59874463adf1272d":"j59874463adf1272d","ja3ed8af863aa949a":"ja3ed8af863aa949a","j2fd4be0cb99000eb":"j2fd4be0cb99000eb","j8e4fa4094b9f4310":"j8e4fa4094b9f4310","j7141d60ab51f7652":"j7141d60ab51f7652","j5fc80e0c8ea9a772":"j5fc80e0c8ea9a772","j51c028b423db71ce":"j51c028b423db71ce","jab58129ea02ff4d5":"jab58129ea02ff4d5","je03234a90cff86a1":"je03234a90cff86a1","j461fe6c2092878b2":"j461fe6c2092878b2","jd2b13d160c03be34":"jd2b13d160c03be34","j080589f7fc74dff8":"j080589f7fc74dff8","j426cc73ccf1609a0":"j426cc73ccf1609a0","j551065824b92e131":"j551065824b92e131","jb837e41f8acef563":"jb837e41f8acef563","jf965d5e78529a301":"jf965d5e78529a301","j7a8c1d58691c56bc":"j7a8c1d58691c56bc","j6b214c4c7af26e5a":"j6b214c4c7af26e5a","j56846736e2be7b35":"j56846736e2be7b35","je81401e447956a4a":"je81401e447956a4a","j891daf5fab8a0671":"j891daf5fab8a0671","j47274cb4122fe5df":"j47274cb4122fe5df","jd512e21324711ff4":"jd512e21324711ff4","j45e83e484d9a871e":"j45e83e484d9a871e","j3111127d3beeb9d8":"j3111127d3beeb9d8","j1fe35a7063c80119":"j1fe35a7063c80119","jbe88ce4fbb381e81":"jbe88ce4fbb381e81","jfd64618aa7a11257":"jfd64618aa7a11257","j6bff71052395cd3a":"j6bff71052395cd3a","jce7c3c9d3a276adb":"jce7c3c9d3a276adb","j947a9757ac65da26":"j947a9757ac65da26","j91a9bd874590f16f":"j91a9bd874590f16f","jccbf0cfd3518c8ef":"jccbf0cfd3518c8ef","j0732885d97e4120b":"j0732885d97e4120b","j7fa18f324c29f4c2":"j7fa18f324c29f4c2","j6eeaef2ed75ac02a":"j6eeaef2ed75ac02a","j3bcbb42637003715":"j3bcbb42637003715","j248a808f5747dd4f":"j248a808f5747dd4f","j4dfd499f8b0064f3":"j4dfd499f8b0064f3","j37faad80ff803e60":"j37faad80ff803e60","j42c1e36855870501":"j42c1e36855870501","j81abac5f21ec0cba":"j81abac5f21ec0cba","jaf07a4a3098fb17f":"jaf07a4a3098fb17f","j4f460920cc2acb46":"j4f460920cc2acb46","j60d4965de8c6efb9":"j60d4965de8c6efb9","ja259cdb07376db47":"ja259cdb07376db47","j37bb4c9dff361fa0":"j37bb4c9dff361fa0","j8ea8b686955324b2":"j8ea8b686955324b2","j32f96b5a7301f045":"j32f96b5a7301f045","j8c83bd9fe520e5fc":"j8c83bd9fe520e5fc","j426dc760c1f71c50":"j426dc760c1f71c50","ja14696329c0b3419":"ja14696329c0b3419","jadc7c57913687cd7":"jadc7c57913687cd7","j1ab7f29e4402366a":"j1ab7f29e4402366a","je43e7d014de50b10":"je43e7d014de50b10","j8382e44c8ede986d":"j8382e44c8ede986d","j72ee7a437d7bdad0":"j72ee7a437d7bdad0","j848f89af1147e51a":"j848f89af1147e51a","j7daa96df5437c562":"j7daa96df5437c562","jc9a8d4086517687f":"jc9a8d4086517687f","j86e7e505ae0ec1b5":"j86e7e505ae0ec1b5","jbe3cc79981440b95":"jbe3cc79981440b95","j58da9eb24f0e0d63":"j58da9eb24f0e0d63","jf7bb7ee16c954913":"jf7bb7ee16c954913","j4c3488f53c1f24fe":"j4c3488f53c1f24fe","j9c0ffd810a8bef0f":"j9c0ffd810a8bef0f","jd918b5710d1e982d":"jd918b5710d1e982d","j4e49a2703daeda4c":"j4e49a2703daeda4c","j47d9469aa6bbacfd":"j47d9469aa6bbacfd","jeb130fb29566d6eb":"jeb130fb29566d6eb","jfff6cad2d6f74ef3":"jfff6cad2d6f74ef3","j05e37b545df36372":"j05e37b545df36372","jd3f692a55025d246":"jd3f692a55025d246","j1101357760d859e6":"j1101357760d859e6","ja5dd3baaa85a0952":"ja5dd3baaa85a0952","jbc36148c07c2bda2":"jbc36148c07c2bda2","j95f7ef1c9c233909":"j95f7ef1c9c233909","jbf4455dcf073730a":"jbf4455dcf073730a","j69ab3520e834b23c":"j69ab3520e834b23c","ja29bcbf2de9963bb":"ja29bcbf2de9963bb","j38b57c9964458fb5":"j38b57c9964458fb5","jbf938dda0615f144":"jbf938dda0615f144","j27be84375f0db101":"j27be84375f0db101","j0e4470c52d8d59dc":"j0e4470c52d8d59dc","j2bbf044e5c351a71":"j2bbf044e5c351a71","jbcda6efc2214cc51":"jbcda6efc2214cc51","jd4c299a1541a997d":"jd4c299a1541a997d","jb1c19ef8771076ac":"jb1c19ef8771076ac","j1bb8d353924abe0d":"j1bb8d353924abe0d","j532018340c73fc2f":"j532018340c73fc2f","j4d26a5abde9b29f6":"j4d26a5abde9b29f6","j3b7a33293e92a9ab":"j3b7a33293e92a9ab","ja6fed6a481589591":"ja6fed6a481589591","jfc6f3c7bacc280a6":"jfc6f3c7bacc280a6","j0a34ea7d18c708f7":"j0a34ea7d18c708f7","j60bf94de4ea51ebe":"j60bf94de4ea51ebe","j80827ee08fca590d":"j80827ee08fca590d","j40cef6d565f38db8":"j40cef6d565f38db8","j5b35c253e06594e7":"j5b35c253e06594e7","j1c4133b384102bf8":"j1c4133b384102bf8","j7af8de8f4f0caf3e":"j7af8de8f4f0caf3e","j65d736ec2f65312e":"j65d736ec2f65312e","j2bfe20d2672686cd":"j2bfe20d2672686cd","j91ec2d9d6233a6a5":"j91ec2d9d6233a6a5","j461d8b2ee185bbb3":"j461d8b2ee185bbb3","j88a2b6b6b2e5c58e":"j88a2b6b6b2e5c58e","jd5a40140d510e01f":"jd5a40140d510e01f","j7519028cddf1b048":"j7519028cddf1b048","j251f612b1ad4467a":"j251f612b1ad4467a","jb229d53bbb0f4ef8":"jb229d53bbb0f4ef8","je27a6954a31ff149":"je27a6954a31ff149","j0793ce13929104e2":"j0793ce13929104e2","j68f5ae63d87a8b47":"j68f5ae63d87a8b47","j55d1fac78e6e35a9":"j55d1fac78e6e35a9","j5b5a80e846122609":"j5b5a80e846122609","j3825799aade180e4":"j3825799aade180e4","jaca3182c6d0af905":"jaca3182c6d0af905","j7f93e44eda4cc997":"j7f93e44eda4cc997","j9793915dbcf3c417":"j9793915dbcf3c417","jfe3e24cc15a60ad0":"jfe3e24cc15a60ad0","jdb90d4f3ec533fa8":"jdb90d4f3ec533fa8","jb8970c2968d176d9":"jb8970c2968d176d9","j9d3fff0a40f5f419":"j9d3fff0a40f5f419","j8c9f1cbda76e8e34":"j8c9f1cbda76e8e34","j526b94411523bdff":"j526b94411523bdff","j125dc54704cd9ac4":"j125dc54704cd9ac4","j21d2e9a097a0bce3":"j21d2e9a097a0bce3","jef84dc6f0d17c3f4":"jef84dc6f0d17c3f4","j818a8c43df261020":"j818a8c43df261020","j0995c6e2988a5aec":"j0995c6e2988a5aec","jacfe893cc203177a":"jacfe893cc203177a","jf8946842a235b7c2":"jf8946842a235b7c2","j1eb42d831bc22163":"j1eb42d831bc22163","j7154e63f6758c5d2":"j7154e63f6758c5d2","j53ec32cbf049e001":"j53ec32cbf049e001","j69c2995d1b237e8a":"j69c2995d1b237e8a","j8f5cdc2e9c4f89e3":"j8f5cdc2e9c4f89e3","j6e816be48df01f81":"j6e816be48df01f81"};const TYPES=[{"id":"je11bd70352dcc67f","lv":1},{"id":"jf85264724c69e0b9","lv":3},{"id":"jb1b503a117cf02d9","lv":4},{"id":"jca90e3342e387e42","lv":3},{"id":"ja1abd03534688da7","lv":3},{"id":"je584a88f851f1459","lv":4},{"id":"j3799c36a3fa0e477","lv":4},{"id":"jfc8594b0f2f41a98","lv":4},{"id":"j7841b091f63d2251","lv":4},{"id":"jd2f94e2af3d07e58","lv":2},{"id":"jf71f7417147df903","lv":1},{"id":"jd84a80455fe735ae","lv":2},{"id":"j62583ca873de5c99","lv":2},{"id":"j369051154188f4c9","lv":4},{"id":"j4ee5ff90df4ea9d2","lv":3},{"id":"j7d26c61ddde4e9dd","lv":2},{"id":"jd5f8149efdecc599","lv":1},{"id":"j3712ec311058f544","lv":4},{"id":"ja3b1d7584bceb38d","lv":2},{"id":"j0b67618a5740075b","lv":2},{"id":"jfa6c952b9333d1df","lv":3},{"id":"j363dbf67b0c9a77e","lv":2},{"id":"j11508034416cb207","lv":2},{"id":"j17970b7f3e4a6a9e","lv":3},{"id":"je934a3da1a5ca7f8","lv":3},{"id":"j8d722086a8dc0cd9","lv":4},{"id":"jc0f70731fbb66b6c","lv":3},{"id":"jae5bdeffbe0e7d78","lv":3},{"id":"j3d4be3fc309d0df6","lv":4},{"id":"jf2c4469b90f4da9f","lv":4},{"id":"j98327fd5628be0e2","lv":4},{"id":"j0675d5b6b9c7f2eb","lv":3},{"id":"ja5fbf9deb6a18404","lv":3},{"id":"j469bd8a0be6b8d56","lv":3},{"id":"j525474bcbfe5f8b9","lv":3},{"id":"j9eb14af61f9fe7d4","lv":3},{"id":"jcc004d80d4de85ce","lv":4},{"id":"jc609dc6968c478be","lv":4},{"id":"j44d12f7cd7428ae5","lv":4},{"id":"ja99d64e280022cb6","lv":3},{"id":"j724d69557b304ccd","lv":3},{"id":"j9ebe34bcb9206b35","lv":4},{"id":"jb81d6e662f2e8515","lv":4},{"id":"j8c582ad2444ac8c1","lv":3},{"id":"j0b7db1f05c668e9c","lv":3},{"id":"je3a35985ca4c1d4c","lv":2},{"id":"j33e3fbba9f77110e","lv":2},{"id":"j87449241563cd9f6","lv":4},{"id":"jf8803d520a9ab7c7","lv":4},{"id":"jf4f79faecac4738e","lv":4},{"id":"j7f022e619a0d09a0","lv":3},{"id":"jbde989c48a8047d6","lv":3},{"id":"j121aee2bd434da93","lv":2},{"id":"j01cced423c02f3c8","lv":4},{"id":"je56aed6c3bb0a6e4","lv":4},{"id":"j4ae206c1030bfcc4","lv":4},{"id":"jd7fd7be607ae5dfd","lv":4},{"id":"j81cfd93b3427fb1d","lv":3},{"id":"j8743eff34dd6ead4","lv":3},{"id":"j080b27b43875feab","lv":4},{"id":"jafa3565b81a45e68","lv":4},{"id":"ja88fd3453b600467","lv":4},{"id":"jddf5923396d98629","lv":4},{"id":"j58d9f8921e7946ba","lv":4},{"id":"j45270d2d4deeaca6","lv":3},{"id":"j853a606d28ae2671","lv":4},{"id":"j5f441ffbf8c9e3e4","lv":4},{"id":"j9d7a7fa56e8415c6","lv":3},{"id":"j42be3bba87375d16","lv":4},{"id":"j5f0f8250ab6cb3ca","lv":3},{"id":"jf547a0b8c662f0d2","lv":3},{"id":"jb6da97f21ef2a63e","lv":4},{"id":"j049a18d194657e12","lv":4},{"id":"j65af128782076e12","lv":4},{"id":"jad41f9b266294fdc","lv":4},{"id":"j4b080e2b861b7059","lv":4},{"id":"ja98e04c1c42ac4ae","lv":3},{"id":"j2f0057ff53dd7524","lv":2},{"id":"jde2603579395b766","lv":4},{"id":"j44c60c24e9313c21","lv":2},{"id":"j1de2860d82d141a2","lv":4},{"id":"j339acc6b4389da5f","lv":1},{"id":"j06e34e6c4af7b1e8","lv":1},{"id":"j4475a9ae867dea4d","lv":1},{"id":"jaa8fff5be9ce908a","lv":1},{"id":"jd731a63dc999db98","lv":2},{"id":"j33f28ba92a374af7","lv":1},{"id":"j8e760d1b07efce51","lv":2},{"id":"jffb4e1e401dad20a","lv":3},{"id":"jf1cc343ac6c74999","lv":4},{"id":"j52b9883ad8326c49","lv":4},{"id":"j477ed769aa920833","lv":3},{"id":"jb7ffeb90a56cb01b","lv":4},{"id":"j910fe8f2c79154a8","lv":3},{"id":"jba265924b81c1088","lv":1},{"id":"j2a92f12b0034ef71","lv":1},{"id":"jba946a170ba07604","lv":1},{"id":"jfbaf2907e97d37d5","lv":3},{"id":"j643646f3c4dd28a7","lv":3},{"id":"j9e34eaa5db8ec11c","lv":3},{"id":"j4b4e8d049009737a","lv":4},{"id":"jfb328248bd7931de","lv":4},{"id":"j78e058f6bc7dc48a","lv":3},{"id":"j72e90aec84332a0e","lv":3},{"id":"jf8187ca9259c2d8e","lv":2},{"id":"j02b505e78eab7006","lv":2},{"id":"jc88d33a82d981edb","lv":4},{"id":"j4334e80b557f4958","lv":3},{"id":"j28fd71818f0ca247","lv":1},{"id":"j59874463adf1272d","lv":1},{"id":"ja3ed8af863aa949a","lv":4},{"id":"j2fd4be0cb99000eb","lv":1},{"id":"j8e4fa4094b9f4310","lv":1},{"id":"j7141d60ab51f7652","lv":4},{"id":"j5fc80e0c8ea9a772","lv":4},{"id":"j51c028b423db71ce","lv":3},{"id":"jab58129ea02ff4d5","lv":3},{"id":"je03234a90cff86a1","lv":4},{"id":"j461fe6c2092878b2","lv":3},{"id":"jd2b13d160c03be34","lv":3},{"id":"j080589f7fc74dff8","lv":3},{"id":"j426cc73ccf1609a0","lv":4},{"id":"j551065824b92e131","lv":3},{"id":"jb837e41f8acef563","lv":4},{"id":"jf965d5e78529a301","lv":3},{"id":"j7a8c1d58691c56bc","lv":2},{"id":"j6b214c4c7af26e5a","lv":2},{"id":"j56846736e2be7b35","lv":1},{"id":"je81401e447956a4a","lv":2},{"id":"j891daf5fab8a0671","lv":4},{"id":"j47274cb4122fe5df","lv":3},{"id":"jd512e21324711ff4","lv":2},{"id":"j45e83e484d9a871e","lv":3},{"id":"j3111127d3beeb9d8","lv":4},{"id":"j1fe35a7063c80119","lv":4},{"id":"jbe88ce4fbb381e81","lv":4},{"id":"jfd64618aa7a11257","lv":1},{"id":"j6bff71052395cd3a","lv":2},{"id":"jce7c3c9d3a276adb","lv":4},{"id":"j947a9757ac65da26","lv":4},{"id":"j91a9bd874590f16f","lv":3},{"id":"jccbf0cfd3518c8ef","lv":3},{"id":"j0732885d97e4120b","lv":3},{"id":"j7fa18f324c29f4c2","lv":2},{"id":"j6eeaef2ed75ac02a","lv":4},{"id":"j3bcbb42637003715","lv":3},{"id":"j248a808f5747dd4f","lv":4},{"id":"j4dfd499f8b0064f3","lv":4},{"id":"j37faad80ff803e60","lv":4},{"id":"j42c1e36855870501","lv":1},{"id":"j81abac5f21ec0cba","lv":4},{"id":"jaf07a4a3098fb17f","lv":2},{"id":"j4f460920cc2acb46","lv":4},{"id":"j60d4965de8c6efb9","lv":3},{"id":"ja259cdb07376db47","lv":3},{"id":"j37bb4c9dff361fa0","lv":2},{"id":"j8ea8b686955324b2","lv":2},{"id":"j32f96b5a7301f045","lv":3},{"id":"j8c83bd9fe520e5fc","lv":4},{"id":"j426dc760c1f71c50","lv":3},{"id":"ja14696329c0b3419","lv":4},{"id":"jadc7c57913687cd7","lv":3},{"id":"j1ab7f29e4402366a","lv":4},{"id":"je43e7d014de50b10","lv":4},{"id":"j8382e44c8ede986d","lv":1},{"id":"j72ee7a437d7bdad0","lv":2},{"id":"j848f89af1147e51a","lv":1},{"id":"j7daa96df5437c562","lv":1},{"id":"jc9a8d4086517687f","lv":1},{"id":"j86e7e505ae0ec1b5","lv":2},{"id":"jbe3cc79981440b95","lv":1},{"id":"j58da9eb24f0e0d63","lv":2},{"id":"jf7bb7ee16c954913","lv":1},{"id":"j4c3488f53c1f24fe","lv":1},{"id":"j9c0ffd810a8bef0f","lv":1},{"id":"jd918b5710d1e982d","lv":1},{"id":"j4e49a2703daeda4c","lv":1},{"id":"j47d9469aa6bbacfd","lv":1},{"id":"jeb130fb29566d6eb","lv":1},{"id":"jfff6cad2d6f74ef3","lv":1},{"id":"j05e37b545df36372","lv":1},{"id":"jd3f692a55025d246","lv":2},{"id":"j1101357760d859e6","lv":1},{"id":"ja5dd3baaa85a0952","lv":1},{"id":"jbc36148c07c2bda2","lv":2},{"id":"j95f7ef1c9c233909","lv":3},{"id":"jbf4455dcf073730a","lv":2},{"id":"j69ab3520e834b23c","lv":3},{"id":"ja29bcbf2de9963bb","lv":3},{"id":"j38b57c9964458fb5","lv":3},{"id":"jbf938dda0615f144","lv":2},{"id":"j27be84375f0db101","lv":2},{"id":"j0e4470c52d8d59dc","lv":2},{"id":"j2bbf044e5c351a71","lv":4},{"id":"jbcda6efc2214cc51","lv":4},{"id":"jd4c299a1541a997d","lv":2},{"id":"jb1c19ef8771076ac","lv":2},{"id":"j1bb8d353924abe0d","lv":3},{"id":"j532018340c73fc2f","lv":2},{"id":"j4d26a5abde9b29f6","lv":3},{"id":"j3b7a33293e92a9ab","lv":2},{"id":"ja6fed6a481589591","lv":1},{"id":"jfc6f3c7bacc280a6","lv":1},{"id":"j0a34ea7d18c708f7","lv":1},{"id":"j60bf94de4ea51ebe","lv":1},{"id":"j80827ee08fca590d","lv":2},{"id":"j40cef6d565f38db8","lv":1},{"id":"j5b35c253e06594e7","lv":1},{"id":"j1c4133b384102bf8","lv":1},{"id":"j7af8de8f4f0caf3e","lv":3},{"id":"j65d736ec2f65312e","lv":1},{"id":"j2bfe20d2672686cd","lv":3},{"id":"j91ec2d9d6233a6a5","lv":3},{"id":"j461d8b2ee185bbb3","lv":1},{"id":"j88a2b6b6b2e5c58e","lv":1},{"id":"jd5a40140d510e01f","lv":2},{"id":"j7519028cddf1b048","lv":1},{"id":"j251f612b1ad4467a","lv":2},{"id":"jb229d53bbb0f4ef8","lv":1},{"id":"je27a6954a31ff149","lv":3},{"id":"j0793ce13929104e2","lv":1},{"id":"j68f5ae63d87a8b47","lv":1},{"id":"j55d1fac78e6e35a9","lv":4},{"id":"j5b5a80e846122609","lv":1},{"id":"j3825799aade180e4","lv":3},{"id":"jaca3182c6d0af905","lv":4},{"id":"j7f93e44eda4cc997","lv":2},{"id":"j9793915dbcf3c417","lv":2},{"id":"jfe3e24cc15a60ad0","lv":4},{"id":"jdb90d4f3ec533fa8","lv":3},{"id":"jb8970c2968d176d9","lv":3},{"id":"j9d3fff0a40f5f419","lv":4},{"id":"j8c9f1cbda76e8e34","lv":3},{"id":"j526b94411523bdff","lv":3},{"id":"j125dc54704cd9ac4","lv":2},{"id":"j21d2e9a097a0bce3","lv":1},{"id":"jef84dc6f0d17c3f4","lv":3},{"id":"j818a8c43df261020","lv":2},{"id":"j0995c6e2988a5aec","lv":2},{"id":"jacfe893cc203177a","lv":2},{"id":"jf8946842a235b7c2","lv":2},{"id":"j1eb42d831bc22163","lv":2},{"id":"j7154e63f6758c5d2","lv":2},{"id":"j53ec32cbf049e001","lv":2},{"id":"j69c2995d1b237e8a","lv":3},{"id":"j8f5cdc2e9c4f89e3","lv":3},{"id":"j6e816be48df01f81","lv":4}];
REGISTER({unit:"61-02-01",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
