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
const P="native_743b2f1af4867e620161",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_9c9a2351330f";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"jf9e29c98ee41e0af":"jf9e29c98ee41e0af","j9e19f30688c6dea7":"j9e19f30688c6dea7","jb7922db7c5fa64e1":"jb7922db7c5fa64e1","j714249485a3f92bc":"j714249485a3f92bc","jd800321636e9eb4b":"jd800321636e9eb4b","jd693a974b7a99f70":"jd693a974b7a99f70","j399b5f1695c6a923":"j399b5f1695c6a923","j9319d334003cae3e":"j9319d334003cae3e","j2bb8a6da3d5274ef":"j2bb8a6da3d5274ef","j941a0688b17c925a":"j941a0688b17c925a","jbbc27d251994d89c":"jbbc27d251994d89c","j6ae0570894c5335f":"j6ae0570894c5335f","j176b5301dfd090d1":"j176b5301dfd090d1","j6c7eb59d724f843b":"j6c7eb59d724f843b","jca156a43524a6071":"jca156a43524a6071","jbd18bac096b72e62":"jbd18bac096b72e62","jb2a2b660230feaa8":"jb2a2b660230feaa8","j2e49de05f9d177db":"j2e49de05f9d177db","j207c157bb63e0805":"j207c157bb63e0805","ja137358de6342b29":"ja137358de6342b29","jb97651c03edbede3":"jb97651c03edbede3","j117b96f2792e6391":"j117b96f2792e6391","j703b0496fd03979b":"j703b0496fd03979b","jf02d5e8928bb7fb1":"jf02d5e8928bb7fb1","jefcf2b4db3f3a890":"jefcf2b4db3f3a890","jb092778170ae3dfd":"jb092778170ae3dfd","j5e6e928a05e3f29a":"j5e6e928a05e3f29a","ja0327c9d85d2fabf":"ja0327c9d85d2fabf","jdbbaf0dda36ec504":"jdbbaf0dda36ec504","jc1de747f39bab9f9":"jc1de747f39bab9f9","j77aa23e4b12fa706":"j77aa23e4b12fa706","j32b4ff00dabc5449":"j32b4ff00dabc5449","jcaf66097ce0975e1":"jcaf66097ce0975e1","j32a2f8065e96e4d3":"j32a2f8065e96e4d3","jab94cf0d806adf45":"jab94cf0d806adf45","jf2cd2790e0c64c52":"jf2cd2790e0c64c52","j6d5551676c58bcce":"j6d5551676c58bcce","j67460fc151639ded":"j67460fc151639ded","jd48cb0a71385d7be":"jd48cb0a71385d7be","j3a8b3e5e8520a81d":"j3a8b3e5e8520a81d","j48f9d7e394634f6e":"j48f9d7e394634f6e","j4b6be40154e8c65d":"j4b6be40154e8c65d","j53262e6f8dc164ba":"j53262e6f8dc164ba","ja7ddab5962a66b2e":"ja7ddab5962a66b2e","j48aa23994d18ff15":"j48aa23994d18ff15","j76c23610d8fb9a3e":"j76c23610d8fb9a3e","j57e9b3f48463dd1b":"j57e9b3f48463dd1b","j30c4cf8233ecfc9d":"j30c4cf8233ecfc9d","ja046469ab7a698b1":"ja046469ab7a698b1","j2fa58cd0895957e3":"j2fa58cd0895957e3","jaeb6e17ab73c7cf7":"jaeb6e17ab73c7cf7","j292fd25793b3c7d5":"j292fd25793b3c7d5","jdc339157e962442c":"jdc339157e962442c","j4aa2b554cdc05ffc":"j4aa2b554cdc05ffc","jc09e009e4d7a4a99":"jc09e009e4d7a4a99","j20c5221a0d9d19c4":"j20c5221a0d9d19c4","j2900c40ce93c77a8":"j2900c40ce93c77a8","j4410153ef68bdfc7":"j4410153ef68bdfc7","j382380b6a02ea21b":"j382380b6a02ea21b","j502a032f7d6bc17f":"j502a032f7d6bc17f","jab946406df4ca669":"jab946406df4ca669","j130f892d12c7913e":"j130f892d12c7913e","j1cd811577e59f9ef":"j1cd811577e59f9ef","j0d3156e1c5f73a38":"j0d3156e1c5f73a38","jad6728684af70e7c":"jad6728684af70e7c","j9536c87b16cf8e02":"j9536c87b16cf8e02","j1c2f9e0409ab04a8":"j1c2f9e0409ab04a8","j6da1b7c762f73677":"j6da1b7c762f73677","j9496c80dd82a40a8":"j9496c80dd82a40a8","j62e3e6f856b9e103":"j62e3e6f856b9e103","jb28b96129af24c1a":"jb28b96129af24c1a","jea43f6c8bd54a29e":"jea43f6c8bd54a29e","j73600a7d1a17b206":"j73600a7d1a17b206","j64480005d94848e7":"j64480005d94848e7","j8c54ff0cd28c17b1":"j8c54ff0cd28c17b1","jb5af66614ab9fd71":"jb5af66614ab9fd71","jd609697d3a8a1907":"jd609697d3a8a1907","jdaf8874a031546e1":"jdaf8874a031546e1","jb76946cdedbf2eb4":"jb76946cdedbf2eb4","j039f1d9ff20d8128":"j039f1d9ff20d8128","j7d49049c7f928f49":"j7d49049c7f928f49","ja3d23f23b00e6249":"ja3d23f23b00e6249","j90dea37138262a03":"j90dea37138262a03","j9862b10a6173a327":"j9862b10a6173a327","j667ec86078587c7b":"j667ec86078587c7b","ja0229ed9c608d4f3":"ja0229ed9c608d4f3","j0b4b194e5a0d3598":"j0b4b194e5a0d3598","j9de14879c25ca6ff":"j9de14879c25ca6ff","jaf8e66e2603701fe":"jaf8e66e2603701fe","j859d6cacdc78336d":"j859d6cacdc78336d","jf9cd84b235e742df":"jf9cd84b235e742df","j603ad9519e22f571":"j603ad9519e22f571","je2387042bdbea957":"je2387042bdbea957","jdd1ece594db28d0f":"jdd1ece594db28d0f","ja8f6353e775f7fa4":"ja8f6353e775f7fa4","jd6199b626fab1f90":"jd6199b626fab1f90","j27cb62783a43c608":"j27cb62783a43c608","jec9e592aa7796aeb":"jec9e592aa7796aeb","j9584ca9855e7adf8":"j9584ca9855e7adf8","jb52fa766ea75d5b2":"jb52fa766ea75d5b2","ja31fa2ff1b6a09f2":"ja31fa2ff1b6a09f2","j11b193b8005f0cf3":"j11b193b8005f0cf3","j3c4496df425795f4":"j3c4496df425795f4","j2ba128b326e3eeaf":"j2ba128b326e3eeaf","jefe8c6f8a210ab34":"jefe8c6f8a210ab34","j07af737aef18a782":"j07af737aef18a782","j953a9ed6a2960b18":"j953a9ed6a2960b18","j842ab48abd085299":"j842ab48abd085299","ja57c778d290379ee":"ja57c778d290379ee","jeccde7eca0ec0994":"jeccde7eca0ec0994","je5382e72d96146e7":"je5382e72d96146e7","j45a673d2be0a588c":"j45a673d2be0a588c","jb1a0f45c3288bb44":"jb1a0f45c3288bb44","je0eb558dc7028d1c":"je0eb558dc7028d1c","ja38777c1461e2079":"ja38777c1461e2079","j508677c6d512ac1a":"j508677c6d512ac1a","j35c3ac78c9ce704a":"j35c3ac78c9ce704a","j89b6bc2e12fd10fb":"j89b6bc2e12fd10fb","j17800ec5a0d6667c":"j17800ec5a0d6667c","j8f91fe8693ea2058":"j8f91fe8693ea2058","j1a47e20bdafc2d7f":"j1a47e20bdafc2d7f","j22fde30c7c3c58bc":"j22fde30c7c3c58bc","j6099e843b76c1a3b":"j6099e843b76c1a3b","j72f0813414246611":"j72f0813414246611","jd269acb75d2b93f4":"jd269acb75d2b93f4","j37e6bc3f651c9d40":"j37e6bc3f651c9d40","jcbc56cb142ffcac2":"jcbc56cb142ffcac2","j539510b824dda18f":"j539510b824dda18f","j720b228bcf0bf360":"j720b228bcf0bf360","jd4840ebbeb7a841a":"jd4840ebbeb7a841a","jb9b4124b4ab1ecc9":"jb9b4124b4ab1ecc9","jadf9428b5d1736b6":"jadf9428b5d1736b6","jc427c8bcfaff145c":"jc427c8bcfaff145c","j2cf3f1d238e29cad":"j2cf3f1d238e29cad","j0ebf5b2b4f0b705d":"j0ebf5b2b4f0b705d","jc97abff2af9bdc8c":"jc97abff2af9bdc8c","j11a63f5315d6e6aa":"j11a63f5315d6e6aa","j473e253a03e62d40":"j473e253a03e62d40","j133be0e2ecd96f31":"j133be0e2ecd96f31","j7a0979d386f9712f":"j7a0979d386f9712f","j9110168896e97206":"j9110168896e97206","j52fe69f3b53dfd10":"j52fe69f3b53dfd10","j2e3b005828122236":"j2e3b005828122236","j0ba74857bcb03a69":"j0ba74857bcb03a69","j0d31e158519253eb":"j0d31e158519253eb","j4d88418bb936c422":"j4d88418bb936c422","j46bae816af3e09cb":"j46bae816af3e09cb","j553bf43cf17daf80":"j553bf43cf17daf80","j09877eb7680ce7ee":"j09877eb7680ce7ee","j164a484ea5e4e09f":"j164a484ea5e4e09f","jcf9599847b34b010":"jcf9599847b34b010","j72833328fdda9c8f":"j72833328fdda9c8f"};const TYPES=[{"id":"jf9e29c98ee41e0af","lv":4},{"id":"j9e19f30688c6dea7","lv":1},{"id":"jb7922db7c5fa64e1","lv":1},{"id":"j714249485a3f92bc","lv":2},{"id":"jd800321636e9eb4b","lv":3},{"id":"jd693a974b7a99f70","lv":2},{"id":"j399b5f1695c6a923","lv":4},{"id":"j9319d334003cae3e","lv":4},{"id":"j2bb8a6da3d5274ef","lv":1},{"id":"j941a0688b17c925a","lv":4},{"id":"jbbc27d251994d89c","lv":2},{"id":"j6ae0570894c5335f","lv":1},{"id":"j176b5301dfd090d1","lv":3},{"id":"j6c7eb59d724f843b","lv":2},{"id":"jca156a43524a6071","lv":3},{"id":"jbd18bac096b72e62","lv":4},{"id":"jb2a2b660230feaa8","lv":2},{"id":"j2e49de05f9d177db","lv":3},{"id":"j207c157bb63e0805","lv":4},{"id":"ja137358de6342b29","lv":1},{"id":"jb97651c03edbede3","lv":3},{"id":"j117b96f2792e6391","lv":3},{"id":"j703b0496fd03979b","lv":4},{"id":"jf02d5e8928bb7fb1","lv":1},{"id":"jefcf2b4db3f3a890","lv":2},{"id":"jb092778170ae3dfd","lv":3},{"id":"j5e6e928a05e3f29a","lv":1},{"id":"ja0327c9d85d2fabf","lv":1},{"id":"jdbbaf0dda36ec504","lv":4},{"id":"jc1de747f39bab9f9","lv":3},{"id":"j77aa23e4b12fa706","lv":3},{"id":"j32b4ff00dabc5449","lv":4},{"id":"jcaf66097ce0975e1","lv":4},{"id":"j32a2f8065e96e4d3","lv":3},{"id":"jab94cf0d806adf45","lv":4},{"id":"jf2cd2790e0c64c52","lv":4},{"id":"j6d5551676c58bcce","lv":2},{"id":"j67460fc151639ded","lv":4},{"id":"jd48cb0a71385d7be","lv":4},{"id":"j3a8b3e5e8520a81d","lv":3},{"id":"j48f9d7e394634f6e","lv":3},{"id":"j4b6be40154e8c65d","lv":4},{"id":"j53262e6f8dc164ba","lv":4},{"id":"ja7ddab5962a66b2e","lv":2},{"id":"j48aa23994d18ff15","lv":1},{"id":"j76c23610d8fb9a3e","lv":2},{"id":"j57e9b3f48463dd1b","lv":1},{"id":"j30c4cf8233ecfc9d","lv":1},{"id":"ja046469ab7a698b1","lv":2},{"id":"j2fa58cd0895957e3","lv":3},{"id":"jaeb6e17ab73c7cf7","lv":3},{"id":"j292fd25793b3c7d5","lv":3},{"id":"jdc339157e962442c","lv":4},{"id":"j4aa2b554cdc05ffc","lv":2},{"id":"jc09e009e4d7a4a99","lv":2},{"id":"j20c5221a0d9d19c4","lv":3},{"id":"j2900c40ce93c77a8","lv":2},{"id":"j4410153ef68bdfc7","lv":2},{"id":"j382380b6a02ea21b","lv":3},{"id":"j502a032f7d6bc17f","lv":1},{"id":"jab946406df4ca669","lv":1},{"id":"j130f892d12c7913e","lv":1},{"id":"j1cd811577e59f9ef","lv":2},{"id":"j0d3156e1c5f73a38","lv":2},{"id":"jad6728684af70e7c","lv":2},{"id":"j9536c87b16cf8e02","lv":2},{"id":"j1c2f9e0409ab04a8","lv":2},{"id":"j6da1b7c762f73677","lv":2},{"id":"j9496c80dd82a40a8","lv":2},{"id":"j62e3e6f856b9e103","lv":1},{"id":"jb28b96129af24c1a","lv":2},{"id":"jea43f6c8bd54a29e","lv":1},{"id":"j73600a7d1a17b206","lv":2},{"id":"j64480005d94848e7","lv":1},{"id":"j8c54ff0cd28c17b1","lv":2},{"id":"jb5af66614ab9fd71","lv":3},{"id":"jd609697d3a8a1907","lv":3},{"id":"jdaf8874a031546e1","lv":1},{"id":"jb76946cdedbf2eb4","lv":1},{"id":"j039f1d9ff20d8128","lv":1},{"id":"j7d49049c7f928f49","lv":2},{"id":"ja3d23f23b00e6249","lv":2},{"id":"j90dea37138262a03","lv":2},{"id":"j9862b10a6173a327","lv":3},{"id":"j667ec86078587c7b","lv":2},{"id":"ja0229ed9c608d4f3","lv":1},{"id":"j0b4b194e5a0d3598","lv":1},{"id":"j9de14879c25ca6ff","lv":2},{"id":"jaf8e66e2603701fe","lv":2},{"id":"j859d6cacdc78336d","lv":2},{"id":"jf9cd84b235e742df","lv":2},{"id":"j603ad9519e22f571","lv":2},{"id":"je2387042bdbea957","lv":2},{"id":"jdd1ece594db28d0f","lv":2},{"id":"ja8f6353e775f7fa4","lv":2},{"id":"jd6199b626fab1f90","lv":3},{"id":"j27cb62783a43c608","lv":2},{"id":"jec9e592aa7796aeb","lv":2},{"id":"j9584ca9855e7adf8","lv":1},{"id":"jb52fa766ea75d5b2","lv":2},{"id":"ja31fa2ff1b6a09f2","lv":2},{"id":"j11b193b8005f0cf3","lv":2},{"id":"j3c4496df425795f4","lv":2},{"id":"j2ba128b326e3eeaf","lv":3},{"id":"jefe8c6f8a210ab34","lv":2},{"id":"j07af737aef18a782","lv":2},{"id":"j953a9ed6a2960b18","lv":2},{"id":"j842ab48abd085299","lv":3},{"id":"ja57c778d290379ee","lv":2},{"id":"jeccde7eca0ec0994","lv":3},{"id":"je5382e72d96146e7","lv":1},{"id":"j45a673d2be0a588c","lv":1},{"id":"jb1a0f45c3288bb44","lv":2},{"id":"je0eb558dc7028d1c","lv":2},{"id":"ja38777c1461e2079","lv":2},{"id":"j508677c6d512ac1a","lv":2},{"id":"j35c3ac78c9ce704a","lv":3},{"id":"j89b6bc2e12fd10fb","lv":2},{"id":"j17800ec5a0d6667c","lv":3},{"id":"j8f91fe8693ea2058","lv":3},{"id":"j1a47e20bdafc2d7f","lv":3},{"id":"j22fde30c7c3c58bc","lv":2},{"id":"j6099e843b76c1a3b","lv":3},{"id":"j72f0813414246611","lv":3},{"id":"jd269acb75d2b93f4","lv":3},{"id":"j37e6bc3f651c9d40","lv":2},{"id":"jcbc56cb142ffcac2","lv":2},{"id":"j539510b824dda18f","lv":3},{"id":"j720b228bcf0bf360","lv":4},{"id":"jd4840ebbeb7a841a","lv":2},{"id":"jb9b4124b4ab1ecc9","lv":4},{"id":"jadf9428b5d1736b6","lv":2},{"id":"jc427c8bcfaff145c","lv":3},{"id":"j2cf3f1d238e29cad","lv":3},{"id":"j0ebf5b2b4f0b705d","lv":3},{"id":"jc97abff2af9bdc8c","lv":3},{"id":"j11a63f5315d6e6aa","lv":3},{"id":"j473e253a03e62d40","lv":3},{"id":"j133be0e2ecd96f31","lv":3},{"id":"j7a0979d386f9712f","lv":2},{"id":"j9110168896e97206","lv":3},{"id":"j52fe69f3b53dfd10","lv":2},{"id":"j2e3b005828122236","lv":2},{"id":"j0ba74857bcb03a69","lv":2},{"id":"j0d31e158519253eb","lv":2},{"id":"j4d88418bb936c422","lv":2},{"id":"j46bae816af3e09cb","lv":1},{"id":"j553bf43cf17daf80","lv":1},{"id":"j09877eb7680ce7ee","lv":4},{"id":"j164a484ea5e4e09f","lv":1},{"id":"jcf9599847b34b010","lv":1},{"id":"j72833328fdda9c8f","lv":1}];
REGISTER({unit:"62-04-01",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
