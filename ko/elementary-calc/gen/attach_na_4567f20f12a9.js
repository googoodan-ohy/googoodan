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
const P="native_b0ab2a421f97b2e1fe3a",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_4567f20f12a9";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"jdec198adfa562598":"jdec198adfa562598","je5bf0bd54350362e":"je5bf0bd54350362e","j8a83f9edc7c1f24a":"j8a83f9edc7c1f24a","j732193e284968fa9":"j732193e284968fa9","jec5adf1d57f7eb09":"jec5adf1d57f7eb09","j079a8ca9803e2700":"j079a8ca9803e2700","jd6ab1e56008676d7":"jd6ab1e56008676d7","j399634f0afe32e67":"j399634f0afe32e67","j2190fdb2a772211c":"j2190fdb2a772211c","j24d168e1ea459996":"j24d168e1ea459996","jda2458f58c392756":"jda2458f58c392756","j99c5234219f73443":"j99c5234219f73443","j369e64bf83eccb24":"j369e64bf83eccb24","j840aaa480b786482":"j840aaa480b786482","je6934f24aff6d25f":"je6934f24aff6d25f","j5ac685ad2ce0e3b2":"j5ac685ad2ce0e3b2","jff31fa94918984da":"jff31fa94918984da","je042c93d526f7b7b":"je042c93d526f7b7b","j020e9a9db51ce65a":"j020e9a9db51ce65a","je00d1857567866fd":"je00d1857567866fd","jdf566be524af2d44":"jdf566be524af2d44","j8ad740d073e779e5":"j8ad740d073e779e5","jb7538e0a2f9dc174":"jb7538e0a2f9dc174","jed72c80511b4eeac":"jed72c80511b4eeac","j1bee7442db7e7ded":"j1bee7442db7e7ded","j33199a9d4599f1fe":"j33199a9d4599f1fe","jd646e8e9565a8c6f":"jd646e8e9565a8c6f","j46c9e1341d4f9eba":"j46c9e1341d4f9eba","jdc32caa63c2a530c":"jdc32caa63c2a530c","jd3414b4b88ddbd6e":"jd3414b4b88ddbd6e","j0ba7982dd6e562c5":"j0ba7982dd6e562c5","je4930aebcd1a1d7b":"je4930aebcd1a1d7b","jcc3919ed696faaf4":"jcc3919ed696faaf4","j6e94dd465a1d32ed":"j6e94dd465a1d32ed","j326c43ea3573d963":"j326c43ea3573d963","j4f73c550d8ce14f9":"j4f73c550d8ce14f9","j93e3a5301caf66a6":"j93e3a5301caf66a6","jb5ffbeede8a56391":"jb5ffbeede8a56391","ja2b66ea9b170a870":"ja2b66ea9b170a870","jaa598fb27cf41072":"jaa598fb27cf41072","j0b3300b868c7ce01":"j0b3300b868c7ce01","j4b1f462ffa5a044c":"j4b1f462ffa5a044c","j5809eee6c2472b0e":"j5809eee6c2472b0e","jf29ba63c8719bed5":"jf29ba63c8719bed5","j093efadeb94355ef":"j093efadeb94355ef","jfb78c1199837012f":"jfb78c1199837012f","jfc04172bd217ef8a":"jfc04172bd217ef8a","j28eb5ce373bb283f":"j28eb5ce373bb283f","j3627fb006d389545":"j3627fb006d389545","jb20db3b57e3376f8":"jb20db3b57e3376f8","j73b0c99ecc586958":"j73b0c99ecc586958","j01b6d2d67aed5970":"j01b6d2d67aed5970","ja00cac29f6edbef7":"ja00cac29f6edbef7","j0731cc728fd8bb9b":"j0731cc728fd8bb9b","jd3d676b1e7bfdbda":"jd3d676b1e7bfdbda","j8bc1d152d384b1cb":"j8bc1d152d384b1cb","j2cf615330e671cf6":"j2cf615330e671cf6","j4616a99b29b06704":"j4616a99b29b06704","j470b3f8a440c0d88":"j470b3f8a440c0d88","j48bdbd13423bb2d4":"j48bdbd13423bb2d4","j0278626f916ae092":"j0278626f916ae092","jeb6f63100a46a0a8":"jeb6f63100a46a0a8","je323d51e2f660581":"je323d51e2f660581","jf34702df8fffe280":"jf34702df8fffe280","j5f2aab52c64477ad":"j5f2aab52c64477ad","ja5a3b9691336dc23":"ja5a3b9691336dc23","j88b68d06cf5757bf":"j88b68d06cf5757bf","jbc99aa01b952f155":"jbc99aa01b952f155","j61938fe393dbff62":"j61938fe393dbff62"};const TYPES=[{"id":"jdec198adfa562598","lv":4},{"id":"je5bf0bd54350362e","lv":2},{"id":"j8a83f9edc7c1f24a","lv":3},{"id":"j732193e284968fa9","lv":4},{"id":"jec5adf1d57f7eb09","lv":3},{"id":"j079a8ca9803e2700","lv":3},{"id":"jd6ab1e56008676d7","lv":3},{"id":"j399634f0afe32e67","lv":4},{"id":"j2190fdb2a772211c","lv":2},{"id":"j24d168e1ea459996","lv":4},{"id":"jda2458f58c392756","lv":2},{"id":"j99c5234219f73443","lv":4},{"id":"j369e64bf83eccb24","lv":2},{"id":"j840aaa480b786482","lv":3},{"id":"je6934f24aff6d25f","lv":4},{"id":"j5ac685ad2ce0e3b2","lv":2},{"id":"jff31fa94918984da","lv":3},{"id":"je042c93d526f7b7b","lv":4},{"id":"j020e9a9db51ce65a","lv":3},{"id":"je00d1857567866fd","lv":2},{"id":"jdf566be524af2d44","lv":2},{"id":"j8ad740d073e779e5","lv":4},{"id":"jb7538e0a2f9dc174","lv":4},{"id":"jed72c80511b4eeac","lv":2},{"id":"j1bee7442db7e7ded","lv":3},{"id":"j33199a9d4599f1fe","lv":4},{"id":"jd646e8e9565a8c6f","lv":4},{"id":"j46c9e1341d4f9eba","lv":4},{"id":"jdc32caa63c2a530c","lv":2},{"id":"jd3414b4b88ddbd6e","lv":4},{"id":"j0ba7982dd6e562c5","lv":4},{"id":"je4930aebcd1a1d7b","lv":2},{"id":"jcc3919ed696faaf4","lv":2},{"id":"j6e94dd465a1d32ed","lv":3},{"id":"j326c43ea3573d963","lv":3},{"id":"j4f73c550d8ce14f9","lv":4},{"id":"j93e3a5301caf66a6","lv":2},{"id":"jb5ffbeede8a56391","lv":1},{"id":"ja2b66ea9b170a870","lv":2},{"id":"jaa598fb27cf41072","lv":3},{"id":"j0b3300b868c7ce01","lv":3},{"id":"j4b1f462ffa5a044c","lv":3},{"id":"j5809eee6c2472b0e","lv":4},{"id":"jf29ba63c8719bed5","lv":4},{"id":"j093efadeb94355ef","lv":2},{"id":"jfb78c1199837012f","lv":3},{"id":"jfc04172bd217ef8a","lv":3},{"id":"j28eb5ce373bb283f","lv":2},{"id":"j3627fb006d389545","lv":2},{"id":"jb20db3b57e3376f8","lv":3},{"id":"j73b0c99ecc586958","lv":2},{"id":"j01b6d2d67aed5970","lv":2},{"id":"ja00cac29f6edbef7","lv":3},{"id":"j0731cc728fd8bb9b","lv":3},{"id":"jd3d676b1e7bfdbda","lv":3},{"id":"j8bc1d152d384b1cb","lv":1},{"id":"j2cf615330e671cf6","lv":3},{"id":"j4616a99b29b06704","lv":4},{"id":"j470b3f8a440c0d88","lv":3},{"id":"j48bdbd13423bb2d4","lv":4},{"id":"j0278626f916ae092","lv":3},{"id":"jeb6f63100a46a0a8","lv":3},{"id":"je323d51e2f660581","lv":2},{"id":"jf34702df8fffe280","lv":3},{"id":"j5f2aab52c64477ad","lv":2},{"id":"ja5a3b9691336dc23","lv":2},{"id":"j88b68d06cf5757bf","lv":1},{"id":"jbc99aa01b952f155","lv":4},{"id":"j61938fe393dbff62","lv":3}];
REGISTER({unit:"51-04-02",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
