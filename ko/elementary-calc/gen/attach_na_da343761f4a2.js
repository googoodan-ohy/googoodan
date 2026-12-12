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
const P="native_15567dc4b6d18e91b0da",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_da343761f4a2";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j4b13eeeef2de1eb4":"j4b13eeeef2de1eb4","jb913e7d695b6b390":"jb913e7d695b6b390","jbffefcad815107c5":"jbffefcad815107c5","j19f970a50df745ee":"j19f970a50df745ee","ja233faebdd19316c":"ja233faebdd19316c","jceff3da35fd15f19":"jceff3da35fd15f19","jbde6ef264790fe01":"jbde6ef264790fe01","j64311d4f6b991fdd":"j64311d4f6b991fdd","j3abddb908c51ef47":"j3abddb908c51ef47","j8d2fd0fd4d4c536e":"j8d2fd0fd4d4c536e","jda7d7792d9898391":"jda7d7792d9898391","j9439fe369ce54e92":"j9439fe369ce54e92","j26b37eea9f4fa4a8":"j26b37eea9f4fa4a8","j77d2d9ccf4ef5031":"j77d2d9ccf4ef5031","jd4dcd1cbc44179b0":"jd4dcd1cbc44179b0","j6ddcac2b69e3fbdf":"j6ddcac2b69e3fbdf","j8840b84c0c9ccf67":"j8840b84c0c9ccf67","j191da5580c78cf44":"j191da5580c78cf44","j29410e5925fbc9c1":"j29410e5925fbc9c1","j49209f77373b511d":"j49209f77373b511d","j58a91139ef2a1e2d":"j58a91139ef2a1e2d","j511e09b7f500f5d4":"j511e09b7f500f5d4","jc18d28ee3c2e36cc":"jc18d28ee3c2e36cc","j92e62fc8e218eb25":"j92e62fc8e218eb25","ja6869d432d7a2a56":"ja6869d432d7a2a56","j7be4673b2fd7ed27":"j7be4673b2fd7ed27","jdda8b6bac7a2fa22":"jdda8b6bac7a2fa22","je03e36894a49909a":"je03e36894a49909a","j088601f3e5b3b122":"j088601f3e5b3b122","j8e01ed6d9015282f":"j8e01ed6d9015282f","jcc4d38e6ab609c82":"jcc4d38e6ab609c82","j2df6e0d7f717d868":"j2df6e0d7f717d868","j27c67fb7a3f346a8":"j27c67fb7a3f346a8","j1cf282888f2d43f5":"j1cf282888f2d43f5","j5fa5a9918c6eabbc":"j5fa5a9918c6eabbc","j0dbabbbb21cb57c1":"j0dbabbbb21cb57c1","j117adefc083431f7":"j117adefc083431f7","j5cf61d470fee2cc8":"j5cf61d470fee2cc8","j4dfe50a953328554":"j4dfe50a953328554","j00def42f19945459":"j00def42f19945459","j90d09adfa82fdc61":"j90d09adfa82fdc61","j36fe156511a1c950":"j36fe156511a1c950","jf3fe204b06b220fa":"jf3fe204b06b220fa","jc6a32f113ef44e01":"jc6a32f113ef44e01","jf77d86b29aefc97c":"jf77d86b29aefc97c","j85e9cf4541134851":"j85e9cf4541134851","j3644a7f646c89ecb":"j3644a7f646c89ecb","j7081d3fe4f96f970":"j7081d3fe4f96f970","ja7f42c9e7a24c058":"ja7f42c9e7a24c058","jded45b0be394ef88":"jded45b0be394ef88","j9f8c880298a5b4c9":"j9f8c880298a5b4c9","j6acb74e751cac068":"j6acb74e751cac068","j0cdcbdcf9917d29a":"j0cdcbdcf9917d29a","j6bff66b0360fa31d":"j6bff66b0360fa31d","j07c552a7e69e3dd2":"j07c552a7e69e3dd2","jac2de4912c88be0f":"jac2de4912c88be0f","j33f72a7b1ba82b0b":"j33f72a7b1ba82b0b","jb3b24c1ebb43b769":"jb3b24c1ebb43b769","j59861ab204e08fb5":"j59861ab204e08fb5","j565fe050ef261a6f":"j565fe050ef261a6f","j48b1b1fd4e266792":"j48b1b1fd4e266792","jea4df4a76443bae6":"jea4df4a76443bae6","j2184cc1def93aff4":"j2184cc1def93aff4","j338f927f9a082388":"j338f927f9a082388","j731b0b9d1db73371":"j731b0b9d1db73371","j86b3e9f41c0793ed":"j86b3e9f41c0793ed","j9a0e3d0659da3d36":"j9a0e3d0659da3d36","jd3a8d066c439ed4e":"jd3a8d066c439ed4e","jac794f85da9292f4":"jac794f85da9292f4","j2c92bb9a60f897c5":"j2c92bb9a60f897c5","j1ac639aa8d2d2299":"j1ac639aa8d2d2299","j92fd54eaf6b03f17":"j92fd54eaf6b03f17","jac8e3e7da442601f":"jac8e3e7da442601f","jd84c6501c471bf5d":"jd84c6501c471bf5d","jb72782537e57357f":"jb72782537e57357f","je1c21afcf70fe985":"je1c21afcf70fe985","j812ce31fee493dd7":"j812ce31fee493dd7","j65ba9105fd23dcad":"j65ba9105fd23dcad","j517ba67272a27535":"j517ba67272a27535","j9816ad9ec1cd2c0d":"j9816ad9ec1cd2c0d","j9a2b7c4ed18e724e":"j9a2b7c4ed18e724e","jc1a0f86ab9de0e33":"jc1a0f86ab9de0e33","j9bf7a698a4e05dca":"j9bf7a698a4e05dca","j5dc660078db5efbd":"j5dc660078db5efbd","j5fd6cf91eb291ae4":"j5fd6cf91eb291ae4","j1bba11701ee3f357":"j1bba11701ee3f357","j5168f47749b181f5":"j5168f47749b181f5","j0f99337e98271891":"j0f99337e98271891","jefcb614e6cc00455":"jefcb614e6cc00455","j568b53fe579fbc75":"j568b53fe579fbc75","j8229a9ebae6bffff":"j8229a9ebae6bffff","ja9007ace79bc9d8b":"ja9007ace79bc9d8b","j65901c5910ad1f86":"j65901c5910ad1f86","j7111459e5d53b66d":"j7111459e5d53b66d","j057569733317c0c1":"j057569733317c0c1","j393c9fc330597a4b":"j393c9fc330597a4b","ja1ccf359d88d6229":"ja1ccf359d88d6229","jb26d11f8ef9e633f":"jb26d11f8ef9e633f","j25aba9eb3eb261d4":"j25aba9eb3eb261d4","j80a261427f272686":"j80a261427f272686","j07a74bb7210fe5f6":"j07a74bb7210fe5f6","j16acd83bfabc52e9":"j16acd83bfabc52e9","j9df21cd4ac8681d6":"j9df21cd4ac8681d6","jaa70f3cacbbfa116":"jaa70f3cacbbfa116","jd737e7eccd985da2":"jd737e7eccd985da2","je2af4f296707f516":"je2af4f296707f516","j2c0f34e43c352ea8":"j2c0f34e43c352ea8","ja72cb47b7760638b":"ja72cb47b7760638b","j444b0dbdad00c6f3":"j444b0dbdad00c6f3","j13139b98bd9f730f":"j13139b98bd9f730f","jf6a7642d0eecb53c":"jf6a7642d0eecb53c","j4893aafe14c0f01d":"j4893aafe14c0f01d","jf459801b403aec99":"jf459801b403aec99","j438771d79f0d04b2":"j438771d79f0d04b2","jf9293a4e5d1ba607":"jf9293a4e5d1ba607","j035f194c820be736":"j035f194c820be736","jc3905572680b8c49":"jc3905572680b8c49"};const TYPES=[{"id":"j4b13eeeef2de1eb4","lv":3},{"id":"jb913e7d695b6b390","lv":4},{"id":"jbffefcad815107c5","lv":3},{"id":"j19f970a50df745ee","lv":3},{"id":"ja233faebdd19316c","lv":3},{"id":"jceff3da35fd15f19","lv":4},{"id":"jbde6ef264790fe01","lv":4},{"id":"j64311d4f6b991fdd","lv":2},{"id":"j3abddb908c51ef47","lv":2},{"id":"j8d2fd0fd4d4c536e","lv":1},{"id":"jda7d7792d9898391","lv":4},{"id":"j9439fe369ce54e92","lv":2},{"id":"j26b37eea9f4fa4a8","lv":1},{"id":"j77d2d9ccf4ef5031","lv":3},{"id":"jd4dcd1cbc44179b0","lv":2},{"id":"j6ddcac2b69e3fbdf","lv":2},{"id":"j8840b84c0c9ccf67","lv":2},{"id":"j191da5580c78cf44","lv":2},{"id":"j29410e5925fbc9c1","lv":3},{"id":"j49209f77373b511d","lv":1},{"id":"j58a91139ef2a1e2d","lv":2},{"id":"j511e09b7f500f5d4","lv":4},{"id":"jc18d28ee3c2e36cc","lv":3},{"id":"j92e62fc8e218eb25","lv":2},{"id":"ja6869d432d7a2a56","lv":4},{"id":"j7be4673b2fd7ed27","lv":4},{"id":"jdda8b6bac7a2fa22","lv":4},{"id":"je03e36894a49909a","lv":4},{"id":"j088601f3e5b3b122","lv":4},{"id":"j8e01ed6d9015282f","lv":4},{"id":"jcc4d38e6ab609c82","lv":1},{"id":"j2df6e0d7f717d868","lv":2},{"id":"j27c67fb7a3f346a8","lv":1},{"id":"j1cf282888f2d43f5","lv":2},{"id":"j5fa5a9918c6eabbc","lv":2},{"id":"j0dbabbbb21cb57c1","lv":2},{"id":"j117adefc083431f7","lv":1},{"id":"j5cf61d470fee2cc8","lv":1},{"id":"j4dfe50a953328554","lv":2},{"id":"j00def42f19945459","lv":2},{"id":"j90d09adfa82fdc61","lv":2},{"id":"j36fe156511a1c950","lv":2},{"id":"jf3fe204b06b220fa","lv":1},{"id":"jc6a32f113ef44e01","lv":1},{"id":"jf77d86b29aefc97c","lv":1},{"id":"j85e9cf4541134851","lv":1},{"id":"j3644a7f646c89ecb","lv":4},{"id":"j7081d3fe4f96f970","lv":4},{"id":"ja7f42c9e7a24c058","lv":4},{"id":"jded45b0be394ef88","lv":4},{"id":"j9f8c880298a5b4c9","lv":4},{"id":"j6acb74e751cac068","lv":4},{"id":"j0cdcbdcf9917d29a","lv":4},{"id":"j6bff66b0360fa31d","lv":4},{"id":"j07c552a7e69e3dd2","lv":4},{"id":"jac2de4912c88be0f","lv":1},{"id":"j33f72a7b1ba82b0b","lv":1},{"id":"jb3b24c1ebb43b769","lv":1},{"id":"j59861ab204e08fb5","lv":4},{"id":"j565fe050ef261a6f","lv":4},{"id":"j48b1b1fd4e266792","lv":4},{"id":"jea4df4a76443bae6","lv":1},{"id":"j2184cc1def93aff4","lv":1},{"id":"j338f927f9a082388","lv":4},{"id":"j731b0b9d1db73371","lv":4},{"id":"j86b3e9f41c0793ed","lv":3},{"id":"j9a0e3d0659da3d36","lv":2},{"id":"jd3a8d066c439ed4e","lv":2},{"id":"jac794f85da9292f4","lv":4},{"id":"j2c92bb9a60f897c5","lv":4},{"id":"j1ac639aa8d2d2299","lv":4},{"id":"j92fd54eaf6b03f17","lv":4},{"id":"jac8e3e7da442601f","lv":4},{"id":"jd84c6501c471bf5d","lv":4},{"id":"jb72782537e57357f","lv":1},{"id":"je1c21afcf70fe985","lv":4},{"id":"j812ce31fee493dd7","lv":2},{"id":"j65ba9105fd23dcad","lv":4},{"id":"j517ba67272a27535","lv":1},{"id":"j9816ad9ec1cd2c0d","lv":1},{"id":"j9a2b7c4ed18e724e","lv":1},{"id":"jc1a0f86ab9de0e33","lv":1},{"id":"j9bf7a698a4e05dca","lv":1},{"id":"j5dc660078db5efbd","lv":1},{"id":"j5fd6cf91eb291ae4","lv":1},{"id":"j1bba11701ee3f357","lv":1},{"id":"j5168f47749b181f5","lv":1},{"id":"j0f99337e98271891","lv":1},{"id":"jefcb614e6cc00455","lv":1},{"id":"j568b53fe579fbc75","lv":1},{"id":"j8229a9ebae6bffff","lv":1},{"id":"ja9007ace79bc9d8b","lv":1},{"id":"j65901c5910ad1f86","lv":1},{"id":"j7111459e5d53b66d","lv":1},{"id":"j057569733317c0c1","lv":1},{"id":"j393c9fc330597a4b","lv":2},{"id":"ja1ccf359d88d6229","lv":2},{"id":"jb26d11f8ef9e633f","lv":2},{"id":"j25aba9eb3eb261d4","lv":1},{"id":"j80a261427f272686","lv":2},{"id":"j07a74bb7210fe5f6","lv":2},{"id":"j16acd83bfabc52e9","lv":3},{"id":"j9df21cd4ac8681d6","lv":2},{"id":"jaa70f3cacbbfa116","lv":2},{"id":"jd737e7eccd985da2","lv":3},{"id":"je2af4f296707f516","lv":3},{"id":"j2c0f34e43c352ea8","lv":3},{"id":"ja72cb47b7760638b","lv":1},{"id":"j444b0dbdad00c6f3","lv":1},{"id":"j13139b98bd9f730f","lv":3},{"id":"jf6a7642d0eecb53c","lv":4},{"id":"j4893aafe14c0f01d","lv":1},{"id":"jf459801b403aec99","lv":1},{"id":"j438771d79f0d04b2","lv":1},{"id":"jf9293a4e5d1ba607","lv":3},{"id":"j035f194c820be736","lv":4},{"id":"jc3905572680b8c49","lv":4}];
REGISTER({unit:"61-01-01",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
