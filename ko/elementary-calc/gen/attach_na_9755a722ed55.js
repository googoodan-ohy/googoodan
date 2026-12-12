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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_9755a722ed55";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j696ddec6779ac45c":"j696ddec6779ac45c","ja6c077a4fb2da687":"ja6c077a4fb2da687","jc55371c578322ff9":"jc55371c578322ff9","jecf6337246c75096":"jecf6337246c75096","j5492d18ccbdc3dea":"j5492d18ccbdc3dea","je56f28d22496ebe1":"je56f28d22496ebe1","j78828988d7a1cbbf":"j78828988d7a1cbbf","j6b1813da1b703f59":"j6b1813da1b703f59","j57764e5e7902c656":"j57764e5e7902c656","j29171b9820e691ae":"j29171b9820e691ae","jcb60a97657bdfa05":"jcb60a97657bdfa05","j1dbf1e8e4bcaf705":"j1dbf1e8e4bcaf705","jbe91dc0db59512d4":"jbe91dc0db59512d4","j477cf2e199e031fa":"j477cf2e199e031fa","j279131d27f9223dd":"j279131d27f9223dd","j49a3f159b2e262b2":"j49a3f159b2e262b2","jf71509a3299fed0f":"jf71509a3299fed0f","j116662cc83147d79":"j116662cc83147d79","jc1b9ff29382c2459":"jc1b9ff29382c2459","jc6e3655fcae9fc60":"jc6e3655fcae9fc60","j7d232c43457a5c25":"j7d232c43457a5c25","j59ffd97cfcf0dd1d":"j59ffd97cfcf0dd1d","j2a0b70600be8f67d":"j2a0b70600be8f67d","jf148ff4db82d887a":"jf148ff4db82d887a","jd8bf48482a93403b":"jd8bf48482a93403b","jb2b54bf2af66a2f7":"jb2b54bf2af66a2f7","je87001b9dbebeaaf":"je87001b9dbebeaaf","j3a56f81ae78be757":"j3a56f81ae78be757","j2037ec7076ec370e":"j2037ec7076ec370e","j87872b677442b364":"j87872b677442b364","jd589a370c0765ed8":"jd589a370c0765ed8","j5e47e04c643f8582":"j5e47e04c643f8582","jf92c6e49bf1dbc57":"jf92c6e49bf1dbc57","jd84483b092aa164f":"jd84483b092aa164f","jb84cfa33355b60bd":"jb84cfa33355b60bd","j3d8696978b95e098":"j3d8696978b95e098","jbb72dd7ce59ca8db":"jbb72dd7ce59ca8db","j415ea83396f0db23":"j415ea83396f0db23","j43c8542869908a8c":"j43c8542869908a8c","jd37e22107775da08":"jd37e22107775da08","j000c223ef8554e71":"j000c223ef8554e71","jd61b9498ff1950fa":"jd61b9498ff1950fa","j1141dbe560c2d792":"j1141dbe560c2d792","jcc95ad93a38510f3":"jcc95ad93a38510f3","j351bb9b3b3e0fae1":"j351bb9b3b3e0fae1","j529026119c614372":"j529026119c614372","j2076fd419cb9fb7a":"j2076fd419cb9fb7a","jb6d96be31a570c86":"jb6d96be31a570c86","j01d7e33ee4fea635":"j01d7e33ee4fea635","j8bc218abaf87cee5":"j8bc218abaf87cee5","j275848c0e4a6db20":"j275848c0e4a6db20","j8a7966c95c5f3b09":"j8a7966c95c5f3b09","j7c2d096db2bd67d0":"j7c2d096db2bd67d0","jf508142aeb709fa1":"jf508142aeb709fa1","j9cdbf20b20c33f97":"j9cdbf20b20c33f97","jc9831b32dc25883a":"jc9831b32dc25883a","jed5043d7f0f6057c":"jed5043d7f0f6057c","j51563eeabb053ab1":"j51563eeabb053ab1","jb4610e6cab9a6f28":"jb4610e6cab9a6f28","jc00456fad60ec697":"jc00456fad60ec697","jfadbdeb65d89090f":"jfadbdeb65d89090f","j0b626f861654ccff":"j0b626f861654ccff","ja0aabdf40979d9a0":"ja0aabdf40979d9a0","j16a08e9e21af11d4":"j16a08e9e21af11d4","ja616841040246560":"ja616841040246560","jefad591918258f96":"jefad591918258f96","jcae64620a310bcc5":"jcae64620a310bcc5","jc27b8d1ce6dd64aa":"jc27b8d1ce6dd64aa","j32f0d75e386ee329":"j32f0d75e386ee329","ja3464fd2e8586cf2":"ja3464fd2e8586cf2","j063d1121dfb33c28":"j063d1121dfb33c28","j38915113d5a8fcd5":"j38915113d5a8fcd5","j30b640f98540e6cf":"j30b640f98540e6cf","jea3621f489e76f9f":"jea3621f489e76f9f","jd604bb426a3d89e9":"jd604bb426a3d89e9","j851f6d73776b0590":"j851f6d73776b0590","j74b5a5f05651338d":"j74b5a5f05651338d","j4e17acac05ecc16f":"j4e17acac05ecc16f","j241e49fab96f2fd2":"j241e49fab96f2fd2","jc2532ccc5049a88b":"jc2532ccc5049a88b","j765f53282e6e4855":"j765f53282e6e4855","jc67472cf62311e13":"jc67472cf62311e13","j8e32238b528cba51":"j8e32238b528cba51","jf625fb1ac903e97f":"jf625fb1ac903e97f","jb5d3a80bd5d34d83":"jb5d3a80bd5d34d83","je3af06cc3b2ca2ab":"je3af06cc3b2ca2ab","jfa49457a9e31e562":"jfa49457a9e31e562","j08aed21d3bf063ed":"j08aed21d3bf063ed","j3f5228275ea82c61":"j3f5228275ea82c61","j1fb5bcf9b0482f01":"j1fb5bcf9b0482f01","j63a71a8d4d9e1a45":"j63a71a8d4d9e1a45","ja6286567ed9dcaec":"ja6286567ed9dcaec","je1db170f9b212fd2":"je1db170f9b212fd2","j1a5934db37114003":"j1a5934db37114003","j3cc15e68bc750b01":"j3cc15e68bc750b01","j6569a02007848da7":"j6569a02007848da7","j75abe7e5aeaba2be":"j75abe7e5aeaba2be","jf1ac43235d7bcaab":"jf1ac43235d7bcaab","j67b2a27c8f2da9ae":"j67b2a27c8f2da9ae","j8955a12551d50c7a":"j8955a12551d50c7a","j7428737716f4616b":"j7428737716f4616b","j4c8f3c59fe0a16f3":"j4c8f3c59fe0a16f3","jd63cf9c7331cb8bb":"jd63cf9c7331cb8bb","jbcf0f1f519ec5942":"jbcf0f1f519ec5942","j986adce61c4637cb":"j986adce61c4637cb","j8ca43d43c78a3a62":"j8ca43d43c78a3a62","jb508d9f9a06ce864":"jb508d9f9a06ce864","jcd33862c0e4fab07":"jcd33862c0e4fab07","j0df871bba19f6db1":"j0df871bba19f6db1","j2ceed858611cbc41":"j2ceed858611cbc41"};const TYPES=[{"id":"j696ddec6779ac45c","lv":3},{"id":"ja6c077a4fb2da687","lv":3},{"id":"jc55371c578322ff9","lv":4},{"id":"jecf6337246c75096","lv":2},{"id":"j5492d18ccbdc3dea","lv":4},{"id":"je56f28d22496ebe1","lv":1},{"id":"j78828988d7a1cbbf","lv":1},{"id":"j6b1813da1b703f59","lv":3},{"id":"j57764e5e7902c656","lv":1},{"id":"j29171b9820e691ae","lv":1},{"id":"jcb60a97657bdfa05","lv":1},{"id":"j1dbf1e8e4bcaf705","lv":1},{"id":"jbe91dc0db59512d4","lv":3},{"id":"j477cf2e199e031fa","lv":4},{"id":"j279131d27f9223dd","lv":1},{"id":"j49a3f159b2e262b2","lv":1},{"id":"jf71509a3299fed0f","lv":3},{"id":"j116662cc83147d79","lv":4},{"id":"jc1b9ff29382c2459","lv":4},{"id":"jc6e3655fcae9fc60","lv":4},{"id":"j7d232c43457a5c25","lv":4},{"id":"j59ffd97cfcf0dd1d","lv":4},{"id":"j2a0b70600be8f67d","lv":4},{"id":"jf148ff4db82d887a","lv":4},{"id":"jd8bf48482a93403b","lv":4},{"id":"jb2b54bf2af66a2f7","lv":4},{"id":"je87001b9dbebeaaf","lv":3},{"id":"j3a56f81ae78be757","lv":4},{"id":"j2037ec7076ec370e","lv":4},{"id":"j87872b677442b364","lv":3},{"id":"jd589a370c0765ed8","lv":3},{"id":"j5e47e04c643f8582","lv":4},{"id":"jf92c6e49bf1dbc57","lv":4},{"id":"jd84483b092aa164f","lv":3},{"id":"jb84cfa33355b60bd","lv":2},{"id":"j3d8696978b95e098","lv":1},{"id":"jbb72dd7ce59ca8db","lv":1},{"id":"j415ea83396f0db23","lv":4},{"id":"j43c8542869908a8c","lv":1},{"id":"jd37e22107775da08","lv":3},{"id":"j000c223ef8554e71","lv":3},{"id":"jd61b9498ff1950fa","lv":4},{"id":"j1141dbe560c2d792","lv":4},{"id":"jcc95ad93a38510f3","lv":4},{"id":"j351bb9b3b3e0fae1","lv":4},{"id":"j529026119c614372","lv":4},{"id":"j2076fd419cb9fb7a","lv":1},{"id":"jb6d96be31a570c86","lv":2},{"id":"j01d7e33ee4fea635","lv":1},{"id":"j8bc218abaf87cee5","lv":4},{"id":"j275848c0e4a6db20","lv":3},{"id":"j8a7966c95c5f3b09","lv":4},{"id":"j7c2d096db2bd67d0","lv":3},{"id":"jf508142aeb709fa1","lv":2},{"id":"j9cdbf20b20c33f97","lv":1},{"id":"jc9831b32dc25883a","lv":1},{"id":"jed5043d7f0f6057c","lv":1},{"id":"j51563eeabb053ab1","lv":1},{"id":"jb4610e6cab9a6f28","lv":1},{"id":"jc00456fad60ec697","lv":1},{"id":"jfadbdeb65d89090f","lv":2},{"id":"j0b626f861654ccff","lv":4},{"id":"ja0aabdf40979d9a0","lv":4},{"id":"j16a08e9e21af11d4","lv":3},{"id":"ja616841040246560","lv":4},{"id":"jefad591918258f96","lv":3},{"id":"jcae64620a310bcc5","lv":3},{"id":"jc27b8d1ce6dd64aa","lv":2},{"id":"j32f0d75e386ee329","lv":1},{"id":"ja3464fd2e8586cf2","lv":1},{"id":"j063d1121dfb33c28","lv":1},{"id":"j38915113d5a8fcd5","lv":1},{"id":"j30b640f98540e6cf","lv":1},{"id":"jea3621f489e76f9f","lv":1},{"id":"jd604bb426a3d89e9","lv":4},{"id":"j851f6d73776b0590","lv":2},{"id":"j74b5a5f05651338d","lv":2},{"id":"j4e17acac05ecc16f","lv":2},{"id":"j241e49fab96f2fd2","lv":3},{"id":"jc2532ccc5049a88b","lv":2},{"id":"j765f53282e6e4855","lv":3},{"id":"jc67472cf62311e13","lv":3},{"id":"j8e32238b528cba51","lv":3},{"id":"jf625fb1ac903e97f","lv":2},{"id":"jb5d3a80bd5d34d83","lv":1},{"id":"je3af06cc3b2ca2ab","lv":3},{"id":"jfa49457a9e31e562","lv":4},{"id":"j08aed21d3bf063ed","lv":2},{"id":"j3f5228275ea82c61","lv":2},{"id":"j1fb5bcf9b0482f01","lv":3},{"id":"j63a71a8d4d9e1a45","lv":2},{"id":"ja6286567ed9dcaec","lv":3},{"id":"je1db170f9b212fd2","lv":2},{"id":"j1a5934db37114003","lv":4},{"id":"j3cc15e68bc750b01","lv":2},{"id":"j6569a02007848da7","lv":3},{"id":"j75abe7e5aeaba2be","lv":1},{"id":"jf1ac43235d7bcaab","lv":3},{"id":"j67b2a27c8f2da9ae","lv":1},{"id":"j8955a12551d50c7a","lv":4},{"id":"j7428737716f4616b","lv":2},{"id":"j4c8f3c59fe0a16f3","lv":2},{"id":"jd63cf9c7331cb8bb","lv":3},{"id":"jbcf0f1f519ec5942","lv":3},{"id":"j986adce61c4637cb","lv":4},{"id":"j8ca43d43c78a3a62","lv":3},{"id":"jb508d9f9a06ce864","lv":4},{"id":"jcd33862c0e4fab07","lv":2},{"id":"j0df871bba19f6db1","lv":3},{"id":"j2ceed858611cbc41","lv":3}];
REGISTER({unit:"61-02-02",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
