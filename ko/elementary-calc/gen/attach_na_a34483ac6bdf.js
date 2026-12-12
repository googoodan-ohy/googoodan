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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_a34483ac6bdf";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j00443a6db93c2778":"j00443a6db93c2778","jdf2b4e6231bb8a7e":"jdf2b4e6231bb8a7e","j83afb46b9d699336":"j83afb46b9d699336","jaf6276800dd66f58":"jaf6276800dd66f58","j06a26c54484ac009":"j06a26c54484ac009","ja67a061bf387635e":"ja67a061bf387635e","j25b0dbb6b6785b39":"j25b0dbb6b6785b39","jbd907ee35a17cf36":"jbd907ee35a17cf36","j85132397ad007ba0":"j85132397ad007ba0","ja2908737d98a8c40":"ja2908737d98a8c40","jd8ef3f5618e0baa6":"jd8ef3f5618e0baa6","je0148f01f2d3eecd":"je0148f01f2d3eecd","j8770d2496466601d":"j8770d2496466601d","je2fe61dd69e58d2f":"je2fe61dd69e58d2f","j9ea72a8ecde6e30d":"j9ea72a8ecde6e30d","jcd4e703a04513ac8":"jcd4e703a04513ac8","jd5de80a0ff9b52f0":"jd5de80a0ff9b52f0","j048fb4b72aaebd4f":"j048fb4b72aaebd4f","j40cded235c72883b":"j40cded235c72883b","jc59ad8105df08602":"jc59ad8105df08602","jb3484a894cf703fd":"jb3484a894cf703fd","j915aa0c2ed72dc04":"j915aa0c2ed72dc04","jfd8a17c6ed47257a":"jfd8a17c6ed47257a","j513381718c7dc580":"j513381718c7dc580","jccf51afca6e0036d":"jccf51afca6e0036d","j9cc62527a0cd77d2":"j9cc62527a0cd77d2","jc797af5c0d5dbf68":"jc797af5c0d5dbf68","j520e0dbe0228f18b":"j520e0dbe0228f18b","jb1a24e822db0500d":"jb1a24e822db0500d","je3798f8e34fef858":"je3798f8e34fef858","jcaf40c6a0a5a142c":"jcaf40c6a0a5a142c","j98245c4caaabf579":"j98245c4caaabf579","jad60a18bc1a172f5":"jad60a18bc1a172f5","j253d3a3bca0681a8":"j253d3a3bca0681a8","jc37493a00debff31":"jc37493a00debff31","j78a598ccb41ffd71":"j78a598ccb41ffd71","j3065d48fa3a49ede":"j3065d48fa3a49ede","jda78418fe1f64f0c":"jda78418fe1f64f0c","jc45983c66390af9e":"jc45983c66390af9e","j9af39d92e63a389c":"j9af39d92e63a389c","j1643223f86cd2225":"j1643223f86cd2225","j135c89db603f4c5e":"j135c89db603f4c5e","ja715ab1d637ac10c":"ja715ab1d637ac10c","j1a8d544f8c20289d":"j1a8d544f8c20289d","j2733cb9166046926":"j2733cb9166046926","jf45dc0d3f63d49cb":"jf45dc0d3f63d49cb","jc50747107fcc3ade":"jc50747107fcc3ade","jaa967acb85c17a98":"jaa967acb85c17a98","j636ee5b57d7ec625":"j636ee5b57d7ec625","j8d2aebddaa01c66f":"j8d2aebddaa01c66f","j184d94c9efd5af85":"j184d94c9efd5af85","jf1865811ac49a668":"jf1865811ac49a668","jc175322adf1abe94":"jc175322adf1abe94","j3ed8aa7837978572":"j3ed8aa7837978572","jdb517bbf3e8b6f3f":"jdb517bbf3e8b6f3f","ja879b335af616bdb":"ja879b335af616bdb","ja403eab90d6c24fc":"ja403eab90d6c24fc","j1fcb2df95cd19252":"j1fcb2df95cd19252","j288b74d1e5c97728":"j288b74d1e5c97728","j0cf7346beba0c77e":"j0cf7346beba0c77e","j37a977a396da0a3d":"j37a977a396da0a3d","j9226c1dd7360b9b1":"j9226c1dd7360b9b1","jd917c40bd3b19505":"jd917c40bd3b19505","jb260a87ce24f7ad8":"jb260a87ce24f7ad8","jb887d8aef5b6415b":"jb887d8aef5b6415b","j85956430f9773b39":"j85956430f9773b39","j4cdc3c43a8a6bc22":"j4cdc3c43a8a6bc22","j251c2d5f02baa2b2":"j251c2d5f02baa2b2","j0438d0484e09682e":"j0438d0484e09682e","jd729ca7568b96c02":"jd729ca7568b96c02","j578189f6d29d591b":"j578189f6d29d591b","j5c5b8b26784a7d20":"j5c5b8b26784a7d20","j6c50d624049e182c":"j6c50d624049e182c","jce7d0542aa879b6c":"jce7d0542aa879b6c","j23361d2352ff83f3":"j23361d2352ff83f3","j046c32210a31e3be":"j046c32210a31e3be","j4767fb46fe6be979":"j4767fb46fe6be979","j23bcc8b316dcbe86":"j23bcc8b316dcbe86","ja855d06deac7871c":"ja855d06deac7871c","j9d117e5d284021c9":"j9d117e5d284021c9","j3d7650807dbdd46c":"j3d7650807dbdd46c","j65ce3abfcbfa475e":"j65ce3abfcbfa475e","j72cef5847364b7c5":"j72cef5847364b7c5","jb6cef1b7602a0ffe":"jb6cef1b7602a0ffe","j570b147df2a1d4cf":"j570b147df2a1d4cf","j78856cc2c75fa8b0":"j78856cc2c75fa8b0","j6c5f696573efa59f":"j6c5f696573efa59f","j931004fa17458c1b":"j931004fa17458c1b","j706b71620d8b8e51":"j706b71620d8b8e51","j19f5c22d244c4053":"j19f5c22d244c4053","jd62120ed2ed2ea9d":"jd62120ed2ed2ea9d","j8c9489073756d3c7":"j8c9489073756d3c7","j34d4fc2a1f48fa94":"j34d4fc2a1f48fa94","j0e0bbff9089fdd7c":"j0e0bbff9089fdd7c","j0978723b49fb7857":"j0978723b49fb7857","j13aa12bc20f6d617":"j13aa12bc20f6d617","j6f8f22d713da81c6":"j6f8f22d713da81c6","j89fe751f487e5143":"j89fe751f487e5143","j059e79cba5a69a76":"j059e79cba5a69a76","j5cfe7200c3ab4cd6":"j5cfe7200c3ab4cd6","jb9a3570f62982ecc":"jb9a3570f62982ecc","jdb725ceefa408d37":"jdb725ceefa408d37","j27dc3c2d0c66392b":"j27dc3c2d0c66392b","j3b786377636617c5":"j3b786377636617c5"};const TYPES=[{"id":"j00443a6db93c2778","lv":3},{"id":"jdf2b4e6231bb8a7e","lv":2},{"id":"j83afb46b9d699336","lv":2},{"id":"jaf6276800dd66f58","lv":2},{"id":"j06a26c54484ac009","lv":4},{"id":"ja67a061bf387635e","lv":3},{"id":"j25b0dbb6b6785b39","lv":4},{"id":"jbd907ee35a17cf36","lv":4},{"id":"j85132397ad007ba0","lv":4},{"id":"ja2908737d98a8c40","lv":4},{"id":"jd8ef3f5618e0baa6","lv":4},{"id":"je0148f01f2d3eecd","lv":3},{"id":"j8770d2496466601d","lv":4},{"id":"je2fe61dd69e58d2f","lv":4},{"id":"j9ea72a8ecde6e30d","lv":4},{"id":"jcd4e703a04513ac8","lv":4},{"id":"jd5de80a0ff9b52f0","lv":3},{"id":"j048fb4b72aaebd4f","lv":4},{"id":"j40cded235c72883b","lv":2},{"id":"jc59ad8105df08602","lv":4},{"id":"jb3484a894cf703fd","lv":4},{"id":"j915aa0c2ed72dc04","lv":3},{"id":"jfd8a17c6ed47257a","lv":1},{"id":"j513381718c7dc580","lv":4},{"id":"jccf51afca6e0036d","lv":4},{"id":"j9cc62527a0cd77d2","lv":4},{"id":"jc797af5c0d5dbf68","lv":3},{"id":"j520e0dbe0228f18b","lv":1},{"id":"jb1a24e822db0500d","lv":4},{"id":"je3798f8e34fef858","lv":2},{"id":"jcaf40c6a0a5a142c","lv":1},{"id":"j98245c4caaabf579","lv":1},{"id":"jad60a18bc1a172f5","lv":2},{"id":"j253d3a3bca0681a8","lv":1},{"id":"jc37493a00debff31","lv":1},{"id":"j78a598ccb41ffd71","lv":1},{"id":"j3065d48fa3a49ede","lv":1},{"id":"jda78418fe1f64f0c","lv":1},{"id":"jc45983c66390af9e","lv":1},{"id":"j9af39d92e63a389c","lv":1},{"id":"j1643223f86cd2225","lv":1},{"id":"j135c89db603f4c5e","lv":1},{"id":"ja715ab1d637ac10c","lv":1},{"id":"j1a8d544f8c20289d","lv":1},{"id":"j2733cb9166046926","lv":3},{"id":"jf45dc0d3f63d49cb","lv":3},{"id":"jc50747107fcc3ade","lv":1},{"id":"jaa967acb85c17a98","lv":2},{"id":"j636ee5b57d7ec625","lv":4},{"id":"j8d2aebddaa01c66f","lv":4},{"id":"j184d94c9efd5af85","lv":1},{"id":"jf1865811ac49a668","lv":2},{"id":"jc175322adf1abe94","lv":1},{"id":"j3ed8aa7837978572","lv":3},{"id":"jdb517bbf3e8b6f3f","lv":1},{"id":"ja879b335af616bdb","lv":3},{"id":"ja403eab90d6c24fc","lv":2},{"id":"j1fcb2df95cd19252","lv":3},{"id":"j288b74d1e5c97728","lv":2},{"id":"j0cf7346beba0c77e","lv":3},{"id":"j37a977a396da0a3d","lv":2},{"id":"j9226c1dd7360b9b1","lv":2},{"id":"jd917c40bd3b19505","lv":1},{"id":"jb260a87ce24f7ad8","lv":2},{"id":"jb887d8aef5b6415b","lv":3},{"id":"j85956430f9773b39","lv":2},{"id":"j4cdc3c43a8a6bc22","lv":2},{"id":"j251c2d5f02baa2b2","lv":2},{"id":"j0438d0484e09682e","lv":3},{"id":"jd729ca7568b96c02","lv":3},{"id":"j578189f6d29d591b","lv":3},{"id":"j5c5b8b26784a7d20","lv":3},{"id":"j6c50d624049e182c","lv":3},{"id":"jce7d0542aa879b6c","lv":3},{"id":"j23361d2352ff83f3","lv":4},{"id":"j046c32210a31e3be","lv":4},{"id":"j4767fb46fe6be979","lv":3},{"id":"j23bcc8b316dcbe86","lv":2},{"id":"ja855d06deac7871c","lv":1},{"id":"j9d117e5d284021c9","lv":1},{"id":"j3d7650807dbdd46c","lv":1},{"id":"j65ce3abfcbfa475e","lv":1},{"id":"j72cef5847364b7c5","lv":1},{"id":"jb6cef1b7602a0ffe","lv":1},{"id":"j570b147df2a1d4cf","lv":1},{"id":"j78856cc2c75fa8b0","lv":1},{"id":"j6c5f696573efa59f","lv":1},{"id":"j931004fa17458c1b","lv":1},{"id":"j706b71620d8b8e51","lv":1},{"id":"j19f5c22d244c4053","lv":1},{"id":"jd62120ed2ed2ea9d","lv":1},{"id":"j8c9489073756d3c7","lv":1},{"id":"j34d4fc2a1f48fa94","lv":3},{"id":"j0e0bbff9089fdd7c","lv":3},{"id":"j0978723b49fb7857","lv":2},{"id":"j13aa12bc20f6d617","lv":1},{"id":"j6f8f22d713da81c6","lv":3},{"id":"j89fe751f487e5143","lv":1},{"id":"j059e79cba5a69a76","lv":2},{"id":"j5cfe7200c3ab4cd6","lv":2},{"id":"jb9a3570f62982ecc","lv":3},{"id":"jdb725ceefa408d37","lv":4},{"id":"j27dc3c2d0c66392b","lv":2},{"id":"j3b786377636617c5","lv":2}];
REGISTER({unit:"61-05-02",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
