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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_d676e480bbab";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j404ff86104a90cb9":"j404ff86104a90cb9","jec7e00689959ea67":"jec7e00689959ea67","j76f553818510d3fb":"j76f553818510d3fb","j24dbfbd5183cbb7d":"j24dbfbd5183cbb7d","j04a7f8c4924b8ac3":"j04a7f8c4924b8ac3","j498ee5f93d2cdad8":"j498ee5f93d2cdad8","j03ce8646188b904f":"j03ce8646188b904f","j10a990632419e02c":"j10a990632419e02c","j2df13e84cb6ddd90":"j2df13e84cb6ddd90","j28b84eb2d60b32a3":"j28b84eb2d60b32a3","j7cc02ef5f2b24e57":"j7cc02ef5f2b24e57","j6371bde17aaec62c":"j6371bde17aaec62c","j27da91535942e09d":"j27da91535942e09d","j8fa1635a8a794865":"j8fa1635a8a794865","jb4b26a0e4f71e2d1":"jb4b26a0e4f71e2d1","jdc8042a0a497fbd0":"jdc8042a0a497fbd0","jee4fdddf9cbd5536":"jee4fdddf9cbd5536","j8ee3b1e51ba52fd3":"j8ee3b1e51ba52fd3","j2e30f962e8b65cf6":"j2e30f962e8b65cf6","j4cf156ffaf8c7c0d":"j4cf156ffaf8c7c0d","j824f4ebfc10371a4":"j824f4ebfc10371a4","j12edc17a97bdb2c6":"j12edc17a97bdb2c6","j8e06d87f891afc5b":"j8e06d87f891afc5b","jab948f3e3a11fb1e":"jab948f3e3a11fb1e","j3847ed8417fc6c71":"j3847ed8417fc6c71","j6bfbce88231e0024":"j6bfbce88231e0024","jd0a40ff513d49d1c":"jd0a40ff513d49d1c","j37ca1429fa3fd280":"j37ca1429fa3fd280","j3b44610a828b7bb1":"j3b44610a828b7bb1","jde86ed2f528202c2":"jde86ed2f528202c2","j18f7418a13213c88":"j18f7418a13213c88","jcc0ff35314a142e8":"jcc0ff35314a142e8","j5917662ef6d4b6a2":"j5917662ef6d4b6a2","je5f1026044675d86":"je5f1026044675d86","jdcf0b3a51ee4b772":"jdcf0b3a51ee4b772","j6335e70e4b5bcc97":"j6335e70e4b5bcc97","j19d41a5956cc5bbd":"j19d41a5956cc5bbd","jcb62f72e010639f1":"jcb62f72e010639f1","j4d82343cddae2483":"j4d82343cddae2483","j9307e9db803a3e53":"j9307e9db803a3e53","jb611a699bb1e3458":"jb611a699bb1e3458","jc34009461e6f4099":"jc34009461e6f4099","j5b736483df402eb9":"j5b736483df402eb9","jb17142be0424858d":"jb17142be0424858d","j567533d794b4d56a":"j567533d794b4d56a","j08f38766dc524a01":"j08f38766dc524a01","jf539af677c662f19":"jf539af677c662f19","j389eeb2607eee123":"j389eeb2607eee123","jf7aab76b19c15e4b":"jf7aab76b19c15e4b","j8f9ba091fb3a09c9":"j8f9ba091fb3a09c9","j7c3928171485ee2a":"j7c3928171485ee2a","jd4173e67c2f4d017":"jd4173e67c2f4d017","j380675e9b39fd01b":"j380675e9b39fd01b","je430bd6028bad718":"je430bd6028bad718","j94090f633b9746a5":"j94090f633b9746a5","jca5793ac0e5b6e51":"jca5793ac0e5b6e51","j092bcb24372faba5":"j092bcb24372faba5","j33a2f0b8f94156ae":"j33a2f0b8f94156ae","jba0dbf313b38f578":"jba0dbf313b38f578","jc41dd809190df443":"jc41dd809190df443","jbaa0bbb6ff31c5db":"jbaa0bbb6ff31c5db","j30edfa0b0bfc95af":"j30edfa0b0bfc95af","jc1d6924f64ab3cb5":"jc1d6924f64ab3cb5","j0c8aa4251229c865":"j0c8aa4251229c865","j640526c4c960f584":"j640526c4c960f584","j209f9d8a5b1ff353":"j209f9d8a5b1ff353","jbd15be4d4be5c6e7":"jbd15be4d4be5c6e7","j4171dceae6612db2":"j4171dceae6612db2","j044dd5201e28a67a":"j044dd5201e28a67a","jbc290e7a3b6623c0":"jbc290e7a3b6623c0","jcaa83c3baaf106b3":"jcaa83c3baaf106b3","j1cc5331a6b7c4768":"j1cc5331a6b7c4768","j5a3d962323075b38":"j5a3d962323075b38","j921e2846930909dc":"j921e2846930909dc","j31daed80e5858d0b":"j31daed80e5858d0b","j556a2ace0e698829":"j556a2ace0e698829","je6a0fd5540f2b0c9":"je6a0fd5540f2b0c9","jdbed604ccde52770":"jdbed604ccde52770","jc98f613a8927b13a":"jc98f613a8927b13a","j81a8421955cd6f22":"j81a8421955cd6f22","j74297a09baff1bbd":"j74297a09baff1bbd","j68f510458ee120fa":"j68f510458ee120fa","j248ac79bf9e1adbe":"j248ac79bf9e1adbe","je9d9d0d3a29540f0":"je9d9d0d3a29540f0","jecf9796fe13f22c5":"jecf9796fe13f22c5","jd37044546363a86e":"jd37044546363a86e","jf032ebdb566b6571":"jf032ebdb566b6571","j646a5e2cb5f63fec":"j646a5e2cb5f63fec","j4af1c740a605a647":"j4af1c740a605a647","j580223d0eb38690f":"j580223d0eb38690f","jd9a14303b169273c":"jd9a14303b169273c","j5261a31dd5aadb69":"j5261a31dd5aadb69","jd29eca4bc0c45a9c":"jd29eca4bc0c45a9c","j1dd252491f679b56":"j1dd252491f679b56","ja1d74cd88ff4354b":"ja1d74cd88ff4354b","j5ce64ad2034182b7":"j5ce64ad2034182b7","j5aaa161ab3c4f923":"j5aaa161ab3c4f923","j87b00ee44117ad7c":"j87b00ee44117ad7c","j8d24bc11bd75d51a":"j8d24bc11bd75d51a","jef80369f6d781cc3":"jef80369f6d781cc3","jd34ae7109080e837":"jd34ae7109080e837","j280f2bd4d0a48dae":"j280f2bd4d0a48dae","j91abc4c5baaeea01":"j91abc4c5baaeea01","j4e0f0cd236bb2548":"j4e0f0cd236bb2548","j7d951bd715cc5121":"j7d951bd715cc5121","j519cdf289bac6451":"j519cdf289bac6451","j23f33497d2aa5b6c":"j23f33497d2aa5b6c","j4f499617b8f1c4aa":"j4f499617b8f1c4aa","j99304ecdbb5f89ed":"j99304ecdbb5f89ed","j835a82ae9be62970":"j835a82ae9be62970","jf147e14a787fd470":"jf147e14a787fd470","j286509c31a7bc31b":"j286509c31a7bc31b","j2248fae240863662":"j2248fae240863662","jf16f40de7269d716":"jf16f40de7269d716","j004a2baf20265005":"j004a2baf20265005","j166240725a263997":"j166240725a263997","j62e4e6dcc2caadce":"j62e4e6dcc2caadce","j7c30ea1a050115c8":"j7c30ea1a050115c8","j105ad559c6df09a9":"j105ad559c6df09a9","jeccdf3e8eab42f99":"jeccdf3e8eab42f99","j7000f95b028ce556":"j7000f95b028ce556","j5c77f1140b15227a":"j5c77f1140b15227a","j80e0e54818c8fe95":"j80e0e54818c8fe95","jaac6988c67bbfa09":"jaac6988c67bbfa09","j5bb7ae8bba48305c":"j5bb7ae8bba48305c","j2e4c820df90347d9":"j2e4c820df90347d9","je967e294548ecda8":"je967e294548ecda8","j682143b7c5b36cdf":"j682143b7c5b36cdf","j230a8e83dfcbe750":"j230a8e83dfcbe750","j0b63556a8f4d3545":"j0b63556a8f4d3545","jf13409c0a5893c62":"jf13409c0a5893c62","j7701c289062689cd":"j7701c289062689cd","j846a97e8c990e9f0":"j846a97e8c990e9f0","j633d4f149c540d42":"j633d4f149c540d42","jc6d53dfdb12aba0a":"jc6d53dfdb12aba0a","j759e7d7a5f53a727":"j759e7d7a5f53a727","j4f52b8940e9a2f5d":"j4f52b8940e9a2f5d","j33f84b96db8c566f":"j33f84b96db8c566f","j98314e512b110a12":"j98314e512b110a12","jd6a52404233ecd46":"jd6a52404233ecd46","j4bbd8854a0b6f0c9":"j4bbd8854a0b6f0c9","j255821e27f19a171":"j255821e27f19a171","j68e12a56e247f284":"j68e12a56e247f284","j0dcb7001f4df2883":"j0dcb7001f4df2883","j6cea4ca816110ab2":"j6cea4ca816110ab2","ja961a94c810b44d7":"ja961a94c810b44d7","j6aa155fabc19c62c":"j6aa155fabc19c62c","j3a19183d2157ea8f":"j3a19183d2157ea8f","jd96dae9fca97aac9":"jd96dae9fca97aac9","jaa818128cade874f":"jaa818128cade874f","j00940187fc5b2fd6":"j00940187fc5b2fd6","jc56e611e5ced57f6":"jc56e611e5ced57f6","j1f1f9acac3bf46c0":"j1f1f9acac3bf46c0","j7b23ce893debea6d":"j7b23ce893debea6d","jaa5e807db9719be6":"jaa5e807db9719be6","j198b7da64e5707fc":"j198b7da64e5707fc","j9cdd86802e1d64d1":"j9cdd86802e1d64d1","jc6d4abaef5a9e8cf":"jc6d4abaef5a9e8cf","j44ac05234961019a":"j44ac05234961019a","j67b4a8d68a2ad4bb":"j67b4a8d68a2ad4bb","j8ddee20b5c0ef205":"j8ddee20b5c0ef205","j5b8f479df56a4707":"j5b8f479df56a4707","j7d1790f0cac1e498":"j7d1790f0cac1e498","j88278fcf494a467b":"j88278fcf494a467b","jc94dd7ac2e41ba06":"jc94dd7ac2e41ba06","j74ef0e335dc7f495":"j74ef0e335dc7f495","j9967d606c4d401c7":"j9967d606c4d401c7","j157f53e847fa970a":"j157f53e847fa970a","jec4e71107b08e072":"jec4e71107b08e072","jab9ee669031b9529":"jab9ee669031b9529","jec1e3769ea818c5b":"jec1e3769ea818c5b","ja5d5a857acad57e8":"ja5d5a857acad57e8","j607d55242068273b":"j607d55242068273b","j0ec37e730bfa6702":"j0ec37e730bfa6702","jdc6505800db07fdd":"jdc6505800db07fdd","j381e4b884ddf90ba":"j381e4b884ddf90ba","j39e5ba0b4a89e4fb":"j39e5ba0b4a89e4fb","j1a0d0caa44b35af2":"j1a0d0caa44b35af2","j4be845826ab1203e":"j4be845826ab1203e","ja6fff8444d721442":"ja6fff8444d721442","j691533768ec8e94a":"j691533768ec8e94a","jb18592473f57e2cf":"jb18592473f57e2cf","j5a47a0ee5b22f8fd":"j5a47a0ee5b22f8fd","j15cba6405ab8b1db":"j15cba6405ab8b1db","j0b6b48e6e60d3e74":"j0b6b48e6e60d3e74","jd3b99953259e1967":"jd3b99953259e1967","j1640fde08da68af1":"j1640fde08da68af1","jd27e1916533bfcf9":"jd27e1916533bfcf9","j8d0f31b6bc44e7b2":"j8d0f31b6bc44e7b2","je38eec5144cad050":"je38eec5144cad050","jee3f7b7b8eb13842":"jee3f7b7b8eb13842","je5ef806a980343bb":"je5ef806a980343bb","j2e646930b98c34a2":"j2e646930b98c34a2","j0a2714a24373e7ca":"j0a2714a24373e7ca","jb63493a17bdbabce":"jb63493a17bdbabce","ja1391f4add19c1bc":"ja1391f4add19c1bc","j1700e8c6f12bfece":"j1700e8c6f12bfece","j066747d245b06dfa":"j066747d245b06dfa","j104d1300c06e47de":"j104d1300c06e47de","jdebcee2a0405e87c":"jdebcee2a0405e87c","j7eaafe836ddc5e58":"j7eaafe836ddc5e58","j3c74be3681bc0ee6":"j3c74be3681bc0ee6","jcd9cc526bd1ac9e8":"jcd9cc526bd1ac9e8","j799d8b9dfa95d760":"j799d8b9dfa95d760","j21716b904388b43d":"j21716b904388b43d","jc1eb0d5038008f86":"jc1eb0d5038008f86","j4ebacaf35817cf6c":"j4ebacaf35817cf6c","j2dee35b3016844e3":"j2dee35b3016844e3","j57d692583d866cd6":"j57d692583d866cd6","je9856e39a68b3e56":"je9856e39a68b3e56","j17384c3462a07e99":"j17384c3462a07e99","j76b485913f9d7f89":"j76b485913f9d7f89","j80c1ed5cb7b8d6d3":"j80c1ed5cb7b8d6d3","j5884dae2ae8aa603":"j5884dae2ae8aa603","jf10847af3ee421a7":"jf10847af3ee421a7","j6d90445807ade967":"j6d90445807ade967","j221ee503fd16a6e9":"j221ee503fd16a6e9","j46842dee21ae2339":"j46842dee21ae2339","jd5e1d7d020fb6b58":"jd5e1d7d020fb6b58","j2e736a15da7495f3":"j2e736a15da7495f3","j8286a2241f0eb642":"j8286a2241f0eb642","j4080bf7db01d9038":"j4080bf7db01d9038","j01ac487d7ebd05a8":"j01ac487d7ebd05a8","j329fc91f4e18f573":"j329fc91f4e18f573","jf2518a39e2ebc666":"jf2518a39e2ebc666","j79c18d59732cca2d":"j79c18d59732cca2d","j8bbd25ca91b96a52":"j8bbd25ca91b96a52","j89e180a5d79d4742":"j89e180a5d79d4742","jbfc7bebc01bcb320":"jbfc7bebc01bcb320","j669462fae4570657":"j669462fae4570657","jd6e9caba39ef4671":"jd6e9caba39ef4671","jc763338ed6473d91":"jc763338ed6473d91","j87eaa6421c13aa7d":"j87eaa6421c13aa7d","j60243d46eb4cab00":"j60243d46eb4cab00","jec3d76bc13dce832":"jec3d76bc13dce832","j1126d82bd4b0561c":"j1126d82bd4b0561c","j00a848434eaff022":"j00a848434eaff022","jc93ac899e2c74759":"jc93ac899e2c74759","j9b9655bbe90ca3f5":"j9b9655bbe90ca3f5","je07f9c469cbad244":"je07f9c469cbad244","j82250eb4186e7524":"j82250eb4186e7524","jed77d2245dc1fc88":"jed77d2245dc1fc88","j6443381b4e87130c":"j6443381b4e87130c","j9f8ccc3b16a6ce15":"j9f8ccc3b16a6ce15","j2cde861d9892d54c":"j2cde861d9892d54c","j0411b01c7e5c40fc":"j0411b01c7e5c40fc","j8707e86ecfa516d0":"j8707e86ecfa516d0"};const TYPES=[{"id":"j404ff86104a90cb9","lv":3},{"id":"jec7e00689959ea67","lv":4},{"id":"j76f553818510d3fb","lv":3},{"id":"j24dbfbd5183cbb7d","lv":3},{"id":"j04a7f8c4924b8ac3","lv":2},{"id":"j498ee5f93d2cdad8","lv":3},{"id":"j03ce8646188b904f","lv":3},{"id":"j10a990632419e02c","lv":3},{"id":"j2df13e84cb6ddd90","lv":3},{"id":"j28b84eb2d60b32a3","lv":3},{"id":"j7cc02ef5f2b24e57","lv":4},{"id":"j6371bde17aaec62c","lv":4},{"id":"j27da91535942e09d","lv":4},{"id":"j8fa1635a8a794865","lv":4},{"id":"jb4b26a0e4f71e2d1","lv":4},{"id":"jdc8042a0a497fbd0","lv":3},{"id":"jee4fdddf9cbd5536","lv":4},{"id":"j8ee3b1e51ba52fd3","lv":4},{"id":"j2e30f962e8b65cf6","lv":3},{"id":"j4cf156ffaf8c7c0d","lv":4},{"id":"j824f4ebfc10371a4","lv":3},{"id":"j12edc17a97bdb2c6","lv":4},{"id":"j8e06d87f891afc5b","lv":4},{"id":"jab948f3e3a11fb1e","lv":3},{"id":"j3847ed8417fc6c71","lv":4},{"id":"j6bfbce88231e0024","lv":3},{"id":"jd0a40ff513d49d1c","lv":4},{"id":"j37ca1429fa3fd280","lv":4},{"id":"j3b44610a828b7bb1","lv":4},{"id":"jde86ed2f528202c2","lv":4},{"id":"j18f7418a13213c88","lv":3},{"id":"jcc0ff35314a142e8","lv":4},{"id":"j5917662ef6d4b6a2","lv":4},{"id":"je5f1026044675d86","lv":3},{"id":"jdcf0b3a51ee4b772","lv":4},{"id":"j6335e70e4b5bcc97","lv":4},{"id":"j19d41a5956cc5bbd","lv":4},{"id":"jcb62f72e010639f1","lv":4},{"id":"j4d82343cddae2483","lv":3},{"id":"j9307e9db803a3e53","lv":4},{"id":"jb611a699bb1e3458","lv":4},{"id":"jc34009461e6f4099","lv":4},{"id":"j5b736483df402eb9","lv":4},{"id":"jb17142be0424858d","lv":4},{"id":"j567533d794b4d56a","lv":3},{"id":"j08f38766dc524a01","lv":4},{"id":"jf539af677c662f19","lv":4},{"id":"j389eeb2607eee123","lv":4},{"id":"jf7aab76b19c15e4b","lv":4},{"id":"j8f9ba091fb3a09c9","lv":4},{"id":"j7c3928171485ee2a","lv":4},{"id":"jd4173e67c2f4d017","lv":4},{"id":"j380675e9b39fd01b","lv":4},{"id":"je430bd6028bad718","lv":4},{"id":"j94090f633b9746a5","lv":4},{"id":"jca5793ac0e5b6e51","lv":4},{"id":"j092bcb24372faba5","lv":4},{"id":"j33a2f0b8f94156ae","lv":4},{"id":"jba0dbf313b38f578","lv":4},{"id":"jc41dd809190df443","lv":4},{"id":"jbaa0bbb6ff31c5db","lv":4},{"id":"j30edfa0b0bfc95af","lv":4},{"id":"jc1d6924f64ab3cb5","lv":3},{"id":"j0c8aa4251229c865","lv":4},{"id":"j640526c4c960f584","lv":4},{"id":"j209f9d8a5b1ff353","lv":4},{"id":"jbd15be4d4be5c6e7","lv":4},{"id":"j4171dceae6612db2","lv":4},{"id":"j044dd5201e28a67a","lv":4},{"id":"jbc290e7a3b6623c0","lv":4},{"id":"jcaa83c3baaf106b3","lv":4},{"id":"j1cc5331a6b7c4768","lv":4},{"id":"j5a3d962323075b38","lv":4},{"id":"j921e2846930909dc","lv":4},{"id":"j31daed80e5858d0b","lv":4},{"id":"j556a2ace0e698829","lv":4},{"id":"je6a0fd5540f2b0c9","lv":3},{"id":"jdbed604ccde52770","lv":4},{"id":"jc98f613a8927b13a","lv":4},{"id":"j81a8421955cd6f22","lv":4},{"id":"j74297a09baff1bbd","lv":4},{"id":"j68f510458ee120fa","lv":4},{"id":"j248ac79bf9e1adbe","lv":4},{"id":"je9d9d0d3a29540f0","lv":4},{"id":"jecf9796fe13f22c5","lv":4},{"id":"jd37044546363a86e","lv":4},{"id":"jf032ebdb566b6571","lv":4},{"id":"j646a5e2cb5f63fec","lv":4},{"id":"j4af1c740a605a647","lv":4},{"id":"j580223d0eb38690f","lv":4},{"id":"jd9a14303b169273c","lv":4},{"id":"j5261a31dd5aadb69","lv":3},{"id":"jd29eca4bc0c45a9c","lv":4},{"id":"j1dd252491f679b56","lv":4},{"id":"ja1d74cd88ff4354b","lv":4},{"id":"j5ce64ad2034182b7","lv":4},{"id":"j5aaa161ab3c4f923","lv":4},{"id":"j87b00ee44117ad7c","lv":3},{"id":"j8d24bc11bd75d51a","lv":4},{"id":"jef80369f6d781cc3","lv":4},{"id":"jd34ae7109080e837","lv":4},{"id":"j280f2bd4d0a48dae","lv":4},{"id":"j91abc4c5baaeea01","lv":4},{"id":"j4e0f0cd236bb2548","lv":4},{"id":"j7d951bd715cc5121","lv":4},{"id":"j519cdf289bac6451","lv":4},{"id":"j23f33497d2aa5b6c","lv":3},{"id":"j4f499617b8f1c4aa","lv":4},{"id":"j99304ecdbb5f89ed","lv":4},{"id":"j835a82ae9be62970","lv":4},{"id":"jf147e14a787fd470","lv":4},{"id":"j286509c31a7bc31b","lv":4},{"id":"j2248fae240863662","lv":4},{"id":"jf16f40de7269d716","lv":4},{"id":"j004a2baf20265005","lv":4},{"id":"j166240725a263997","lv":4},{"id":"j62e4e6dcc2caadce","lv":4},{"id":"j7c30ea1a050115c8","lv":2},{"id":"j105ad559c6df09a9","lv":4},{"id":"jeccdf3e8eab42f99","lv":4},{"id":"j7000f95b028ce556","lv":4},{"id":"j5c77f1140b15227a","lv":4},{"id":"j80e0e54818c8fe95","lv":4},{"id":"jaac6988c67bbfa09","lv":4},{"id":"j5bb7ae8bba48305c","lv":4},{"id":"j2e4c820df90347d9","lv":4},{"id":"je967e294548ecda8","lv":4},{"id":"j682143b7c5b36cdf","lv":4},{"id":"j230a8e83dfcbe750","lv":4},{"id":"j0b63556a8f4d3545","lv":4},{"id":"jf13409c0a5893c62","lv":4},{"id":"j7701c289062689cd","lv":2},{"id":"j846a97e8c990e9f0","lv":2},{"id":"j633d4f149c540d42","lv":2},{"id":"jc6d53dfdb12aba0a","lv":2},{"id":"j759e7d7a5f53a727","lv":1},{"id":"j4f52b8940e9a2f5d","lv":1},{"id":"j33f84b96db8c566f","lv":3},{"id":"j98314e512b110a12","lv":3},{"id":"jd6a52404233ecd46","lv":2},{"id":"j4bbd8854a0b6f0c9","lv":3},{"id":"j255821e27f19a171","lv":3},{"id":"j68e12a56e247f284","lv":3},{"id":"j0dcb7001f4df2883","lv":2},{"id":"j6cea4ca816110ab2","lv":2},{"id":"ja961a94c810b44d7","lv":2},{"id":"j6aa155fabc19c62c","lv":3},{"id":"j3a19183d2157ea8f","lv":3},{"id":"jd96dae9fca97aac9","lv":3},{"id":"jaa818128cade874f","lv":2},{"id":"j00940187fc5b2fd6","lv":3},{"id":"jc56e611e5ced57f6","lv":2},{"id":"j1f1f9acac3bf46c0","lv":2},{"id":"j7b23ce893debea6d","lv":2},{"id":"jaa5e807db9719be6","lv":3},{"id":"j198b7da64e5707fc","lv":3},{"id":"j9cdd86802e1d64d1","lv":4},{"id":"jc6d4abaef5a9e8cf","lv":2},{"id":"j44ac05234961019a","lv":3},{"id":"j67b4a8d68a2ad4bb","lv":3},{"id":"j8ddee20b5c0ef205","lv":3},{"id":"j5b8f479df56a4707","lv":4},{"id":"j7d1790f0cac1e498","lv":3},{"id":"j88278fcf494a467b","lv":3},{"id":"jc94dd7ac2e41ba06","lv":2},{"id":"j74ef0e335dc7f495","lv":2},{"id":"j9967d606c4d401c7","lv":2},{"id":"j157f53e847fa970a","lv":3},{"id":"jec4e71107b08e072","lv":3},{"id":"jab9ee669031b9529","lv":3},{"id":"jec1e3769ea818c5b","lv":3},{"id":"ja5d5a857acad57e8","lv":4},{"id":"j607d55242068273b","lv":4},{"id":"j0ec37e730bfa6702","lv":4},{"id":"jdc6505800db07fdd","lv":2},{"id":"j381e4b884ddf90ba","lv":4},{"id":"j39e5ba0b4a89e4fb","lv":3},{"id":"j1a0d0caa44b35af2","lv":3},{"id":"j4be845826ab1203e","lv":4},{"id":"ja6fff8444d721442","lv":4},{"id":"j691533768ec8e94a","lv":4},{"id":"jb18592473f57e2cf","lv":4},{"id":"j5a47a0ee5b22f8fd","lv":4},{"id":"j15cba6405ab8b1db","lv":2},{"id":"j0b6b48e6e60d3e74","lv":2},{"id":"jd3b99953259e1967","lv":3},{"id":"j1640fde08da68af1","lv":3},{"id":"jd27e1916533bfcf9","lv":2},{"id":"j8d0f31b6bc44e7b2","lv":3},{"id":"je38eec5144cad050","lv":2},{"id":"jee3f7b7b8eb13842","lv":3},{"id":"je5ef806a980343bb","lv":3},{"id":"j2e646930b98c34a2","lv":2},{"id":"j0a2714a24373e7ca","lv":2},{"id":"jb63493a17bdbabce","lv":3},{"id":"ja1391f4add19c1bc","lv":3},{"id":"j1700e8c6f12bfece","lv":3},{"id":"j066747d245b06dfa","lv":2},{"id":"j104d1300c06e47de","lv":4},{"id":"jdebcee2a0405e87c","lv":1},{"id":"j7eaafe836ddc5e58","lv":3},{"id":"j3c74be3681bc0ee6","lv":4},{"id":"jcd9cc526bd1ac9e8","lv":2},{"id":"j799d8b9dfa95d760","lv":2},{"id":"j21716b904388b43d","lv":2},{"id":"jc1eb0d5038008f86","lv":2},{"id":"j4ebacaf35817cf6c","lv":3},{"id":"j2dee35b3016844e3","lv":2},{"id":"j57d692583d866cd6","lv":4},{"id":"je9856e39a68b3e56","lv":2},{"id":"j17384c3462a07e99","lv":3},{"id":"j76b485913f9d7f89","lv":3},{"id":"j80c1ed5cb7b8d6d3","lv":4},{"id":"j5884dae2ae8aa603","lv":4},{"id":"jf10847af3ee421a7","lv":4},{"id":"j6d90445807ade967","lv":4},{"id":"j221ee503fd16a6e9","lv":3},{"id":"j46842dee21ae2339","lv":3},{"id":"jd5e1d7d020fb6b58","lv":2},{"id":"j2e736a15da7495f3","lv":3},{"id":"j8286a2241f0eb642","lv":4},{"id":"j4080bf7db01d9038","lv":3},{"id":"j01ac487d7ebd05a8","lv":3},{"id":"j329fc91f4e18f573","lv":3},{"id":"jf2518a39e2ebc666","lv":3},{"id":"j79c18d59732cca2d","lv":4},{"id":"j8bbd25ca91b96a52","lv":4},{"id":"j89e180a5d79d4742","lv":4},{"id":"jbfc7bebc01bcb320","lv":4},{"id":"j669462fae4570657","lv":4},{"id":"jd6e9caba39ef4671","lv":4},{"id":"jc763338ed6473d91","lv":4},{"id":"j87eaa6421c13aa7d","lv":2},{"id":"j60243d46eb4cab00","lv":3},{"id":"jec3d76bc13dce832","lv":3},{"id":"j1126d82bd4b0561c","lv":3},{"id":"j00a848434eaff022","lv":3},{"id":"jc93ac899e2c74759","lv":3},{"id":"j9b9655bbe90ca3f5","lv":3},{"id":"je07f9c469cbad244","lv":3},{"id":"j82250eb4186e7524","lv":4},{"id":"jed77d2245dc1fc88","lv":3},{"id":"j6443381b4e87130c","lv":3},{"id":"j9f8ccc3b16a6ce15","lv":3},{"id":"j2cde861d9892d54c","lv":3},{"id":"j0411b01c7e5c40fc","lv":3},{"id":"j8707e86ecfa516d0","lv":4}];
REGISTER({unit:"51-05-01",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
