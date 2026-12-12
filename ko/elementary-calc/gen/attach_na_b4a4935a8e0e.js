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
const P="native_7cfb2be28cc423c82d41",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_b4a4935a8e0e";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"jd1487b9d48ffdbc6":"jd1487b9d48ffdbc6","j0a18d25f1a5e891c":"j0a18d25f1a5e891c","j51a4c485d3e82a89":"j51a4c485d3e82a89","j52126c1fa950336a":"j52126c1fa950336a","j08b3f60bcb8d1407":"j08b3f60bcb8d1407","j2fa0903d1b931707":"j2fa0903d1b931707","j0510e6573c3626cd":"j0510e6573c3626cd","j15ff0f94b80628b7":"j15ff0f94b80628b7","jbcd3f482f49492e9":"jbcd3f482f49492e9","j6ab44d64c0703958":"j6ab44d64c0703958","j07839406ba727531":"j07839406ba727531","jedf257401d321f89":"jedf257401d321f89","jb67401876735ce49":"jb67401876735ce49","j1f4288ba8dff4ba4":"j1f4288ba8dff4ba4","j288c48df91cfbce3":"j288c48df91cfbce3","jf64c0f529bd700b6":"jf64c0f529bd700b6","ja9be6b4fb79df391":"ja9be6b4fb79df391","j9d76eea808b4d9bb":"j9d76eea808b4d9bb","jed80c1fdeb0108fe":"jed80c1fdeb0108fe","j25c857a36b8c1e29":"j25c857a36b8c1e29","jaa9a3da7e3c057b0":"jaa9a3da7e3c057b0","jd71fd2fc8f22a82f":"jd71fd2fc8f22a82f","j25d4c550220fe7e8":"j25d4c550220fe7e8","j4b279132f1299610":"j4b279132f1299610","j805169c149c53dc3":"j805169c149c53dc3","j7334650826919987":"j7334650826919987","j87663aaddca47f9c":"j87663aaddca47f9c","j1b64b8c7e9098ecb":"j1b64b8c7e9098ecb","j9e73ec9ed3b6bbc7":"j9e73ec9ed3b6bbc7","j15bc8c0a4053f80c":"j15bc8c0a4053f80c","jc0e0e1a4221eb533":"jc0e0e1a4221eb533","jd0cfb42626d30bb4":"jd0cfb42626d30bb4","jca5cf9bf833faa5f":"jca5cf9bf833faa5f","j80b69faf38489255":"j80b69faf38489255","j5f5de28475f37b48":"j5f5de28475f37b48","j11226d1f629f8127":"j11226d1f629f8127","j71167a8a92d44414":"j71167a8a92d44414","j5f25705da9799e79":"j5f25705da9799e79","jb3cfca039ed0cdcb":"jb3cfca039ed0cdcb","ja470c5fb86e268d2":"ja470c5fb86e268d2","j2999c38d30a72a6b":"j2999c38d30a72a6b","jc1290591e5a6cbd3":"jc1290591e5a6cbd3","j245dbf6f82d1e9ae":"j245dbf6f82d1e9ae","jbf1baa8230ba0c2a":"jbf1baa8230ba0c2a","jf4da964130b2d320":"jf4da964130b2d320","jb11ef9918e8d40bd":"jb11ef9918e8d40bd","j1b136129c29a4c15":"j1b136129c29a4c15","j59fb8e45907e07cf":"j59fb8e45907e07cf","j8865aa6079cfe580":"j8865aa6079cfe580","j8accd0c87d71b052":"j8accd0c87d71b052","j25a5d4c3face2c21":"j25a5d4c3face2c21","jfbc23cebb956fc18":"jfbc23cebb956fc18","j0c3e8cc378f1096e":"j0c3e8cc378f1096e","jc562f868fe0e3012":"jc562f868fe0e3012","j282988a60c0ba1f8":"j282988a60c0ba1f8","jde5a1e7346a323cb":"jde5a1e7346a323cb","jb63b8d39dce65d71":"jb63b8d39dce65d71","j0bc484ebc50c2baf":"j0bc484ebc50c2baf","j867b3ec829e3478f":"j867b3ec829e3478f","j6d49515dba45ffdb":"j6d49515dba45ffdb","jf376c5079b1265c3":"jf376c5079b1265c3","jd4b5fda497ed8849":"jd4b5fda497ed8849","jda7ba51cc96c2629":"jda7ba51cc96c2629","j011f611c7c5048f4":"j011f611c7c5048f4","jf37fe733830aade1":"jf37fe733830aade1","jb80bbe1b817a401e":"jb80bbe1b817a401e","j8372da8175ce6421":"j8372da8175ce6421","jd3402feb4ce5a0c1":"jd3402feb4ce5a0c1","jdbe9d6f3d0a23e7b":"jdbe9d6f3d0a23e7b","j0250de7673b4892b":"j0250de7673b4892b","j969e7f9795ad5697":"j969e7f9795ad5697","jc479c896072a78da":"jc479c896072a78da","jd33f64b0cd7a40b5":"jd33f64b0cd7a40b5","ja978e0859d67a798":"ja978e0859d67a798","jb849d999b91f73eb":"jb849d999b91f73eb","j492e3b9a23cf0b58":"j492e3b9a23cf0b58","jdbd9660b9e30491a":"jdbd9660b9e30491a","j65f613f6b7039edc":"j65f613f6b7039edc","jf2cc413bda1f5fce":"jf2cc413bda1f5fce","jb83dcf631d27ec25":"jb83dcf631d27ec25","j00514bb84e9f4656":"j00514bb84e9f4656","j4df871a8063d3a1d":"j4df871a8063d3a1d","jcbb222a11c825eb2":"jcbb222a11c825eb2","jb3aca2d49d60ea66":"jb3aca2d49d60ea66","j5417be5693ca0070":"j5417be5693ca0070","j3a4193a37345a606":"j3a4193a37345a606","jf3b641ee65811022":"jf3b641ee65811022","j2d125f28e51d269e":"j2d125f28e51d269e","j6467d1bb050f2901":"j6467d1bb050f2901","jcc3218f8348cc5c4":"jcc3218f8348cc5c4","j4a5e8c1f3aa69808":"j4a5e8c1f3aa69808","j68f0bbf8fa396faa":"j68f0bbf8fa396faa","j41a02e3e1016f5f8":"j41a02e3e1016f5f8","je65ea9b3948c4036":"je65ea9b3948c4036","j639c42e7a327f97b":"j639c42e7a327f97b","j7675e2f1cf94657d":"j7675e2f1cf94657d","j220f3c77ea795f34":"j220f3c77ea795f34","j4dff93b84ec765d1":"j4dff93b84ec765d1","j9b65f7c225a86016":"j9b65f7c225a86016","jd1ed9265ef4e4b8f":"jd1ed9265ef4e4b8f","j002debda44f4595c":"j002debda44f4595c","jd1e1d20655ae6471":"jd1e1d20655ae6471","j66f89e52a0c05948":"j66f89e52a0c05948","j1104af6e76283e23":"j1104af6e76283e23","ja538d1d664d56115":"ja538d1d664d56115","jdfeaf6f28e72b6f9":"jdfeaf6f28e72b6f9","j0ddf9ba60eb2f054":"j0ddf9ba60eb2f054","j29815922ad9ad7a4":"j29815922ad9ad7a4","j68167014160d6f42":"j68167014160d6f42","j5fd03e77ecc90785":"j5fd03e77ecc90785","j1f74a00544d91e74":"j1f74a00544d91e74","ja374d3532e791a71":"ja374d3532e791a71","jd973821ba029d0fc":"jd973821ba029d0fc","jc050a7f71b4d77bd":"jc050a7f71b4d77bd","j36c991c959301094":"j36c991c959301094","j57bdfe9210d2cb47":"j57bdfe9210d2cb47","jbfd51e81d14ea751":"jbfd51e81d14ea751","j1a8a852963e98542":"j1a8a852963e98542","j37ab7d2775cd5241":"j37ab7d2775cd5241","jced23f422aa22588":"jced23f422aa22588","j6470ebad8293c66d":"j6470ebad8293c66d","ja25910ce9fff380f":"ja25910ce9fff380f","j53fee9aaa4d8b916":"j53fee9aaa4d8b916","j8283304e2a983531":"j8283304e2a983531","j3baed7625b5f92cf":"j3baed7625b5f92cf","j200b3a16c7dd75b1":"j200b3a16c7dd75b1","jcafefbb4d68b32ca":"jcafefbb4d68b32ca","jeaabdf926c0c13a8":"jeaabdf926c0c13a8","jac4ddd34b48ffd94":"jac4ddd34b48ffd94","jefe249ca547ecfb4":"jefe249ca547ecfb4","j6dce69b7aacd33f5":"j6dce69b7aacd33f5","jc851258ea18a1baa":"jc851258ea18a1baa","j29ec8edeefee5ad4":"j29ec8edeefee5ad4","j9682fa7397dc1b0d":"j9682fa7397dc1b0d","j4effbc6fcadad881":"j4effbc6fcadad881","j35a5beddece86338":"j35a5beddece86338","j0044a2d33abe0df6":"j0044a2d33abe0df6","jc052f0f5ec3df313":"jc052f0f5ec3df313","je5fb3bb5a539917a":"je5fb3bb5a539917a","j0ba7db404d74a5ae":"j0ba7db404d74a5ae","jd250b56fcfd053ea":"jd250b56fcfd053ea","j3ad59e84205c38bd":"j3ad59e84205c38bd","j6cc69d889706d4f2":"j6cc69d889706d4f2","jb8e6dc54df3246f7":"jb8e6dc54df3246f7","j8db02ef5e3b48aac":"j8db02ef5e3b48aac","j0002d8652079a690":"j0002d8652079a690","j730526e2c8f411b1":"j730526e2c8f411b1","j4f7bb0b7971f46db":"j4f7bb0b7971f46db"};const TYPES=[{"id":"jd1487b9d48ffdbc6","lv":4},{"id":"j0a18d25f1a5e891c","lv":4},{"id":"j51a4c485d3e82a89","lv":4},{"id":"j52126c1fa950336a","lv":3},{"id":"j08b3f60bcb8d1407","lv":3},{"id":"j2fa0903d1b931707","lv":4},{"id":"j0510e6573c3626cd","lv":4},{"id":"j15ff0f94b80628b7","lv":4},{"id":"jbcd3f482f49492e9","lv":4},{"id":"j6ab44d64c0703958","lv":4},{"id":"j07839406ba727531","lv":4},{"id":"jedf257401d321f89","lv":4},{"id":"jb67401876735ce49","lv":4},{"id":"j1f4288ba8dff4ba4","lv":3},{"id":"j288c48df91cfbce3","lv":4},{"id":"jf64c0f529bd700b6","lv":4},{"id":"ja9be6b4fb79df391","lv":4},{"id":"j9d76eea808b4d9bb","lv":3},{"id":"jed80c1fdeb0108fe","lv":4},{"id":"j25c857a36b8c1e29","lv":4},{"id":"jaa9a3da7e3c057b0","lv":4},{"id":"jd71fd2fc8f22a82f","lv":4},{"id":"j25d4c550220fe7e8","lv":4},{"id":"j4b279132f1299610","lv":3},{"id":"j805169c149c53dc3","lv":3},{"id":"j7334650826919987","lv":2},{"id":"j87663aaddca47f9c","lv":4},{"id":"j1b64b8c7e9098ecb","lv":4},{"id":"j9e73ec9ed3b6bbc7","lv":3},{"id":"j15bc8c0a4053f80c","lv":4},{"id":"jc0e0e1a4221eb533","lv":4},{"id":"jd0cfb42626d30bb4","lv":4},{"id":"jca5cf9bf833faa5f","lv":4},{"id":"j80b69faf38489255","lv":2},{"id":"j5f5de28475f37b48","lv":1},{"id":"j11226d1f629f8127","lv":4},{"id":"j71167a8a92d44414","lv":4},{"id":"j5f25705da9799e79","lv":4},{"id":"jb3cfca039ed0cdcb","lv":1},{"id":"ja470c5fb86e268d2","lv":3},{"id":"j2999c38d30a72a6b","lv":4},{"id":"jc1290591e5a6cbd3","lv":4},{"id":"j245dbf6f82d1e9ae","lv":4},{"id":"jbf1baa8230ba0c2a","lv":4},{"id":"jf4da964130b2d320","lv":4},{"id":"jb11ef9918e8d40bd","lv":1},{"id":"j1b136129c29a4c15","lv":4},{"id":"j59fb8e45907e07cf","lv":4},{"id":"j8865aa6079cfe580","lv":4},{"id":"j8accd0c87d71b052","lv":4},{"id":"j25a5d4c3face2c21","lv":4},{"id":"jfbc23cebb956fc18","lv":4},{"id":"j0c3e8cc378f1096e","lv":4},{"id":"jc562f868fe0e3012","lv":4},{"id":"j282988a60c0ba1f8","lv":2},{"id":"jde5a1e7346a323cb","lv":3},{"id":"jb63b8d39dce65d71","lv":3},{"id":"j0bc484ebc50c2baf","lv":3},{"id":"j867b3ec829e3478f","lv":4},{"id":"j6d49515dba45ffdb","lv":3},{"id":"jf376c5079b1265c3","lv":4},{"id":"jd4b5fda497ed8849","lv":2},{"id":"jda7ba51cc96c2629","lv":3},{"id":"j011f611c7c5048f4","lv":4},{"id":"jf37fe733830aade1","lv":4},{"id":"jb80bbe1b817a401e","lv":4},{"id":"j8372da8175ce6421","lv":4},{"id":"jd3402feb4ce5a0c1","lv":4},{"id":"jdbe9d6f3d0a23e7b","lv":4},{"id":"j0250de7673b4892b","lv":4},{"id":"j969e7f9795ad5697","lv":3},{"id":"jc479c896072a78da","lv":4},{"id":"jd33f64b0cd7a40b5","lv":4},{"id":"ja978e0859d67a798","lv":4},{"id":"jb849d999b91f73eb","lv":4},{"id":"j492e3b9a23cf0b58","lv":4},{"id":"jdbd9660b9e30491a","lv":4},{"id":"j65f613f6b7039edc","lv":4},{"id":"jf2cc413bda1f5fce","lv":3},{"id":"jb83dcf631d27ec25","lv":4},{"id":"j00514bb84e9f4656","lv":4},{"id":"j4df871a8063d3a1d","lv":4},{"id":"jcbb222a11c825eb2","lv":4},{"id":"jb3aca2d49d60ea66","lv":4},{"id":"j5417be5693ca0070","lv":4},{"id":"j3a4193a37345a606","lv":4},{"id":"jf3b641ee65811022","lv":4},{"id":"j2d125f28e51d269e","lv":4},{"id":"j6467d1bb050f2901","lv":4},{"id":"jcc3218f8348cc5c4","lv":4},{"id":"j4a5e8c1f3aa69808","lv":1},{"id":"j68f0bbf8fa396faa","lv":1},{"id":"j41a02e3e1016f5f8","lv":2},{"id":"je65ea9b3948c4036","lv":1},{"id":"j639c42e7a327f97b","lv":2},{"id":"j7675e2f1cf94657d","lv":1},{"id":"j220f3c77ea795f34","lv":1},{"id":"j4dff93b84ec765d1","lv":1},{"id":"j9b65f7c225a86016","lv":2},{"id":"jd1ed9265ef4e4b8f","lv":1},{"id":"j002debda44f4595c","lv":1},{"id":"jd1e1d20655ae6471","lv":1},{"id":"j66f89e52a0c05948","lv":1},{"id":"j1104af6e76283e23","lv":1},{"id":"ja538d1d664d56115","lv":1},{"id":"jdfeaf6f28e72b6f9","lv":3},{"id":"j0ddf9ba60eb2f054","lv":3},{"id":"j29815922ad9ad7a4","lv":1},{"id":"j68167014160d6f42","lv":1},{"id":"j5fd03e77ecc90785","lv":2},{"id":"j1f74a00544d91e74","lv":3},{"id":"ja374d3532e791a71","lv":3},{"id":"jd973821ba029d0fc","lv":3},{"id":"jc050a7f71b4d77bd","lv":3},{"id":"j36c991c959301094","lv":3},{"id":"j57bdfe9210d2cb47","lv":2},{"id":"jbfd51e81d14ea751","lv":3},{"id":"j1a8a852963e98542","lv":2},{"id":"j37ab7d2775cd5241","lv":3},{"id":"jced23f422aa22588","lv":2},{"id":"j6470ebad8293c66d","lv":3},{"id":"ja25910ce9fff380f","lv":2},{"id":"j53fee9aaa4d8b916","lv":4},{"id":"j8283304e2a983531","lv":2},{"id":"j3baed7625b5f92cf","lv":2},{"id":"j200b3a16c7dd75b1","lv":3},{"id":"jcafefbb4d68b32ca","lv":4},{"id":"jeaabdf926c0c13a8","lv":3},{"id":"jac4ddd34b48ffd94","lv":4},{"id":"jefe249ca547ecfb4","lv":4},{"id":"j6dce69b7aacd33f5","lv":3},{"id":"jc851258ea18a1baa","lv":3},{"id":"j29ec8edeefee5ad4","lv":3},{"id":"j9682fa7397dc1b0d","lv":3},{"id":"j4effbc6fcadad881","lv":3},{"id":"j35a5beddece86338","lv":4},{"id":"j0044a2d33abe0df6","lv":3},{"id":"jc052f0f5ec3df313","lv":3},{"id":"je5fb3bb5a539917a","lv":3},{"id":"j0ba7db404d74a5ae","lv":2},{"id":"jd250b56fcfd053ea","lv":3},{"id":"j3ad59e84205c38bd","lv":4},{"id":"j6cc69d889706d4f2","lv":3},{"id":"jb8e6dc54df3246f7","lv":4},{"id":"j8db02ef5e3b48aac","lv":2},{"id":"j0002d8652079a690","lv":4},{"id":"j730526e2c8f411b1","lv":3},{"id":"j4f7bb0b7971f46db","lv":4}];
REGISTER({unit:"52-02-03",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
