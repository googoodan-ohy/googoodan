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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_5928e61a5153";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j00c7fb97fa4ca123":"j00c7fb97fa4ca123","j90b9e123587bad4a":"j90b9e123587bad4a","ja0ba674e42789b60":"ja0ba674e42789b60","j88e2b93f9d0af6fa":"j88e2b93f9d0af6fa","j0f0658979c015aa7":"j0f0658979c015aa7","j3f236d64d6dd80b9":"j3f236d64d6dd80b9","jdcb3f229cda5ef19":"jdcb3f229cda5ef19","j18d6443349f96e74":"j18d6443349f96e74","j170e706aea1483a5":"j170e706aea1483a5","jbf961cd96426681c":"jbf961cd96426681c","j48abea9c2bc58bbe":"j48abea9c2bc58bbe","je3b9e0b0db28edeb":"je3b9e0b0db28edeb","j6bf2045781f76dbb":"j6bf2045781f76dbb","jc34c310bd90f88c0":"jc34c310bd90f88c0","jca38866c87a9f7b7":"jca38866c87a9f7b7","j0f342d929178d0f2":"j0f342d929178d0f2","j76c7afe4526e309b":"j76c7afe4526e309b","jf305128a4fee784c":"jf305128a4fee784c","j4012418e9b0f5714":"j4012418e9b0f5714","j8da52098b8d3d471":"j8da52098b8d3d471","je941d493fb0e45ba":"je941d493fb0e45ba","j8d8074d35cdda6b3":"j8d8074d35cdda6b3","j4ea2ba3947ca8799":"j4ea2ba3947ca8799","j73c65b6fd337e3a7":"j73c65b6fd337e3a7","j2fdf1d95133755f3":"j2fdf1d95133755f3","j92c60f1301cc1cdf":"j92c60f1301cc1cdf","j8ad8b6b9c576f261":"j8ad8b6b9c576f261","j37d8a3f71fdd702c":"j37d8a3f71fdd702c","j468f7e635f18d6c5":"j468f7e635f18d6c5","j9f142a47f2e7e6a2":"j9f142a47f2e7e6a2","j8517fec5c339371b":"j8517fec5c339371b","jc12e4502d2846e06":"jc12e4502d2846e06","j1478c972078e0dca":"j1478c972078e0dca","j29b90c188801aac8":"j29b90c188801aac8","j491eee32bfdcf1b6":"j491eee32bfdcf1b6","jddd5b70fcaa94c1e":"jddd5b70fcaa94c1e","j490e841c1219b6fc":"j490e841c1219b6fc","j82ea6de718febad7":"j82ea6de718febad7","j337a09407bb1cdd8":"j337a09407bb1cdd8","jb5aed246042d760d":"jb5aed246042d760d","j93c8529d75e00109":"j93c8529d75e00109","j468a59ab8fa51aba":"j468a59ab8fa51aba","ja04f3277020313b9":"ja04f3277020313b9","je0559b9956fda66f":"je0559b9956fda66f","j8a8916f4b0d97a92":"j8a8916f4b0d97a92","ja79baa0bebe34693":"ja79baa0bebe34693","je396fc109859fd2b":"je396fc109859fd2b","j1d1c67d0649b8d87":"j1d1c67d0649b8d87","j429a0998aa6a4df2":"j429a0998aa6a4df2","j18f252a89dbc1fc6":"j18f252a89dbc1fc6","j659e9d392df088ae":"j659e9d392df088ae","jf19b57bac3761967":"jf19b57bac3761967","j8e6e10feaa9e1cb4":"j8e6e10feaa9e1cb4","j683f36d9756526f2":"j683f36d9756526f2","j2a633a7d7fe7ba6c":"j2a633a7d7fe7ba6c","j3ad88479632a158e":"j3ad88479632a158e","j02ce5e9d25b3c83c":"j02ce5e9d25b3c83c","j27be9b3f63e21e70":"j27be9b3f63e21e70","jb0b30ff3957b91e9":"jb0b30ff3957b91e9","j1e820c137a50cb92":"j1e820c137a50cb92","j49cbad23cd94fd15":"j49cbad23cd94fd15","j0203d8133bd9efd0":"j0203d8133bd9efd0","j9ef35563229e87f4":"j9ef35563229e87f4","j6e7db7703177518c":"j6e7db7703177518c","j403f68c3dd8bae05":"j403f68c3dd8bae05","j358a608a9b741bbb":"j358a608a9b741bbb","jd524add4a655f30c":"jd524add4a655f30c","j044caa0d73eef6bd":"j044caa0d73eef6bd","jd36fb4417f10fab1":"jd36fb4417f10fab1","jd091b74e181495fb":"jd091b74e181495fb","je4ec23750280141f":"je4ec23750280141f","jda1818b14ef3465d":"jda1818b14ef3465d","j82b57a9a21a89f28":"j82b57a9a21a89f28","jef0997342adaa6f9":"jef0997342adaa6f9","j46208f8959f00492":"j46208f8959f00492","jbddbd22398dc6fbf":"jbddbd22398dc6fbf","jb94652cff265329c":"jb94652cff265329c","j80756fa443aaaeb8":"j80756fa443aaaeb8","jd1d731e18615c92d":"jd1d731e18615c92d","j20427a4fb9f670fd":"j20427a4fb9f670fd","j70d420cbead03139":"j70d420cbead03139","j41cbfe26f9d4bc68":"j41cbfe26f9d4bc68","j63637ec2c5014865":"j63637ec2c5014865","jc6126519bc598ab2":"jc6126519bc598ab2","j44b13738e851cd52":"j44b13738e851cd52","j1af910da844dc3f1":"j1af910da844dc3f1","jc84a24ce9ebe9c9f":"jc84a24ce9ebe9c9f","j1c02388a82e5c8fd":"j1c02388a82e5c8fd","je1c161062cfa5171":"je1c161062cfa5171","j3fc35046fdda303b":"j3fc35046fdda303b","j0e43f5548eb525c1":"j0e43f5548eb525c1","jc2798c83f79d1deb":"jc2798c83f79d1deb","j5cfb6b9ff78f9a78":"j5cfb6b9ff78f9a78","j11bdbc277de968be":"j11bdbc277de968be","j1fb80116bc949a49":"j1fb80116bc949a49","jd8f320f96812470c":"jd8f320f96812470c","jfa968e98f319ae7d":"jfa968e98f319ae7d","j1a54f793b21c8b9a":"j1a54f793b21c8b9a","je7ef2949ffc20abd":"je7ef2949ffc20abd","j2b10aa721cc9a9cc":"j2b10aa721cc9a9cc","jdbe59e376367ee13":"jdbe59e376367ee13","ja01c4fe6f1160729":"ja01c4fe6f1160729","j8b58e08c96e756a8":"j8b58e08c96e756a8","je6338ac5dc6960aa":"je6338ac5dc6960aa","jaa2d9bceec01e27d":"jaa2d9bceec01e27d","j2fab02766a7f7ed8":"j2fab02766a7f7ed8","j923e4f50441ab5dd":"j923e4f50441ab5dd","j85801f4d2832814a":"j85801f4d2832814a","jf61514645d6c18b2":"jf61514645d6c18b2","j8bd9566f825e1189":"j8bd9566f825e1189","jc00ef9b47398aba2":"jc00ef9b47398aba2","j4b9827ef7926a7f1":"j4b9827ef7926a7f1","je9db8d728874dcda":"je9db8d728874dcda","j1a0f1ff916cd1fc7":"j1a0f1ff916cd1fc7","j785297e2c6d1bb4b":"j785297e2c6d1bb4b","jd8a4bc8be5ce9a52":"jd8a4bc8be5ce9a52","j6c18771d62bf1810":"j6c18771d62bf1810","jb2494554962ba666":"jb2494554962ba666","jecc740b8e304615f":"jecc740b8e304615f","j24f9575a00e374a0":"j24f9575a00e374a0","je2f91ce361b65334":"je2f91ce361b65334","j1cb95d4e0af3a5c0":"j1cb95d4e0af3a5c0","j65472efd7635659c":"j65472efd7635659c","j7eaa2db952255d33":"j7eaa2db952255d33","j14e3461c30b43390":"j14e3461c30b43390","jc7c920a42d78d3e3":"jc7c920a42d78d3e3","j25fb0983ba356c89":"j25fb0983ba356c89","j42fa6b44c845e379":"j42fa6b44c845e379","j1d9e9cc48197bde3":"j1d9e9cc48197bde3","j4a7f9cf16ae06400":"j4a7f9cf16ae06400","j199f1b1170d108a6":"j199f1b1170d108a6","j56d79b0c9c4c7776":"j56d79b0c9c4c7776","ja0312bf2c10d7aa8":"ja0312bf2c10d7aa8","jf9da4718a3f37a6e":"jf9da4718a3f37a6e","j21ae25e213d53809":"j21ae25e213d53809","jed4d233d469c2c2f":"jed4d233d469c2c2f","jd011dc69638a815b":"jd011dc69638a815b","j6470a7c64a4be595":"j6470a7c64a4be595","j8896c7366d4cfd4a":"j8896c7366d4cfd4a","jd28ec507d674cf1b":"jd28ec507d674cf1b","ja9a89a1ac6f46010":"ja9a89a1ac6f46010","j8ec6d9c45a020493":"j8ec6d9c45a020493","jed95de3cc01d4be7":"jed95de3cc01d4be7","j4381b73c2383fc37":"j4381b73c2383fc37","j0d03f77111dfa0f2":"j0d03f77111dfa0f2","jfc803913ecf17b87":"jfc803913ecf17b87","j37e71fce1acfa80b":"j37e71fce1acfa80b","j457ac8a481d30fe1":"j457ac8a481d30fe1","j0652cc86fabd65d5":"j0652cc86fabd65d5","j6cbbd401995c5f6d":"j6cbbd401995c5f6d","j23130c1a8368df08":"j23130c1a8368df08","jef71d3d984618910":"jef71d3d984618910","j34596dc92f5fa836":"j34596dc92f5fa836","jfd5a4470a593ba65":"jfd5a4470a593ba65","ja21aba27dd71ede6":"ja21aba27dd71ede6","j3f67f4ba403c9092":"j3f67f4ba403c9092","ja403b41e6bc31d31":"ja403b41e6bc31d31","jad79f8d0e52e81f1":"jad79f8d0e52e81f1","jd496e98117ed1ad7":"jd496e98117ed1ad7","ja3f2847944fced55":"ja3f2847944fced55"};const TYPES=[{"id":"j00c7fb97fa4ca123","lv":4},{"id":"j90b9e123587bad4a","lv":3},{"id":"ja0ba674e42789b60","lv":3},{"id":"j88e2b93f9d0af6fa","lv":3},{"id":"j0f0658979c015aa7","lv":3},{"id":"j3f236d64d6dd80b9","lv":3},{"id":"jdcb3f229cda5ef19","lv":4},{"id":"j18d6443349f96e74","lv":4},{"id":"j170e706aea1483a5","lv":4},{"id":"jbf961cd96426681c","lv":3},{"id":"j48abea9c2bc58bbe","lv":2},{"id":"je3b9e0b0db28edeb","lv":3},{"id":"j6bf2045781f76dbb","lv":4},{"id":"jc34c310bd90f88c0","lv":2},{"id":"jca38866c87a9f7b7","lv":4},{"id":"j0f342d929178d0f2","lv":4},{"id":"j76c7afe4526e309b","lv":3},{"id":"jf305128a4fee784c","lv":3},{"id":"j4012418e9b0f5714","lv":3},{"id":"j8da52098b8d3d471","lv":4},{"id":"je941d493fb0e45ba","lv":4},{"id":"j8d8074d35cdda6b3","lv":4},{"id":"j4ea2ba3947ca8799","lv":4},{"id":"j73c65b6fd337e3a7","lv":3},{"id":"j2fdf1d95133755f3","lv":1},{"id":"j92c60f1301cc1cdf","lv":3},{"id":"j8ad8b6b9c576f261","lv":3},{"id":"j37d8a3f71fdd702c","lv":4},{"id":"j468f7e635f18d6c5","lv":2},{"id":"j9f142a47f2e7e6a2","lv":3},{"id":"j8517fec5c339371b","lv":4},{"id":"jc12e4502d2846e06","lv":3},{"id":"j1478c972078e0dca","lv":3},{"id":"j29b90c188801aac8","lv":3},{"id":"j491eee32bfdcf1b6","lv":4},{"id":"jddd5b70fcaa94c1e","lv":3},{"id":"j490e841c1219b6fc","lv":3},{"id":"j82ea6de718febad7","lv":4},{"id":"j337a09407bb1cdd8","lv":4},{"id":"jb5aed246042d760d","lv":2},{"id":"j93c8529d75e00109","lv":3},{"id":"j468a59ab8fa51aba","lv":3},{"id":"ja04f3277020313b9","lv":3},{"id":"je0559b9956fda66f","lv":4},{"id":"j8a8916f4b0d97a92","lv":4},{"id":"ja79baa0bebe34693","lv":4},{"id":"je396fc109859fd2b","lv":2},{"id":"j1d1c67d0649b8d87","lv":3},{"id":"j429a0998aa6a4df2","lv":3},{"id":"j18f252a89dbc1fc6","lv":3},{"id":"j659e9d392df088ae","lv":4},{"id":"jf19b57bac3761967","lv":4},{"id":"j8e6e10feaa9e1cb4","lv":4},{"id":"j683f36d9756526f2","lv":4},{"id":"j2a633a7d7fe7ba6c","lv":4},{"id":"j3ad88479632a158e","lv":3},{"id":"j02ce5e9d25b3c83c","lv":3},{"id":"j27be9b3f63e21e70","lv":4},{"id":"jb0b30ff3957b91e9","lv":3},{"id":"j1e820c137a50cb92","lv":1},{"id":"j49cbad23cd94fd15","lv":2},{"id":"j0203d8133bd9efd0","lv":2},{"id":"j9ef35563229e87f4","lv":2},{"id":"j6e7db7703177518c","lv":1},{"id":"j403f68c3dd8bae05","lv":4},{"id":"j358a608a9b741bbb","lv":1},{"id":"jd524add4a655f30c","lv":4},{"id":"j044caa0d73eef6bd","lv":4},{"id":"jd36fb4417f10fab1","lv":4},{"id":"jd091b74e181495fb","lv":4},{"id":"je4ec23750280141f","lv":3},{"id":"jda1818b14ef3465d","lv":3},{"id":"j82b57a9a21a89f28","lv":3},{"id":"jef0997342adaa6f9","lv":4},{"id":"j46208f8959f00492","lv":4},{"id":"jbddbd22398dc6fbf","lv":4},{"id":"jb94652cff265329c","lv":4},{"id":"j80756fa443aaaeb8","lv":4},{"id":"jd1d731e18615c92d","lv":3},{"id":"j20427a4fb9f670fd","lv":3},{"id":"j70d420cbead03139","lv":2},{"id":"j41cbfe26f9d4bc68","lv":2},{"id":"j63637ec2c5014865","lv":4},{"id":"jc6126519bc598ab2","lv":2},{"id":"j44b13738e851cd52","lv":4},{"id":"j1af910da844dc3f1","lv":2},{"id":"jc84a24ce9ebe9c9f","lv":2},{"id":"j1c02388a82e5c8fd","lv":2},{"id":"je1c161062cfa5171","lv":2},{"id":"j3fc35046fdda303b","lv":2},{"id":"j0e43f5548eb525c1","lv":2},{"id":"jc2798c83f79d1deb","lv":2},{"id":"j5cfb6b9ff78f9a78","lv":2},{"id":"j11bdbc277de968be","lv":3},{"id":"j1fb80116bc949a49","lv":3},{"id":"jd8f320f96812470c","lv":2},{"id":"jfa968e98f319ae7d","lv":2},{"id":"j1a54f793b21c8b9a","lv":2},{"id":"je7ef2949ffc20abd","lv":2},{"id":"j2b10aa721cc9a9cc","lv":1},{"id":"jdbe59e376367ee13","lv":1},{"id":"ja01c4fe6f1160729","lv":2},{"id":"j8b58e08c96e756a8","lv":3},{"id":"je6338ac5dc6960aa","lv":4},{"id":"jaa2d9bceec01e27d","lv":3},{"id":"j2fab02766a7f7ed8","lv":3},{"id":"j923e4f50441ab5dd","lv":2},{"id":"j85801f4d2832814a","lv":3},{"id":"jf61514645d6c18b2","lv":3},{"id":"j8bd9566f825e1189","lv":2},{"id":"jc00ef9b47398aba2","lv":3},{"id":"j4b9827ef7926a7f1","lv":3},{"id":"je9db8d728874dcda","lv":2},{"id":"j1a0f1ff916cd1fc7","lv":3},{"id":"j785297e2c6d1bb4b","lv":1},{"id":"jd8a4bc8be5ce9a52","lv":3},{"id":"j6c18771d62bf1810","lv":2},{"id":"jb2494554962ba666","lv":2},{"id":"jecc740b8e304615f","lv":2},{"id":"j24f9575a00e374a0","lv":3},{"id":"je2f91ce361b65334","lv":3},{"id":"j1cb95d4e0af3a5c0","lv":3},{"id":"j65472efd7635659c","lv":2},{"id":"j7eaa2db952255d33","lv":1},{"id":"j14e3461c30b43390","lv":1},{"id":"jc7c920a42d78d3e3","lv":1},{"id":"j25fb0983ba356c89","lv":1},{"id":"j42fa6b44c845e379","lv":2},{"id":"j1d9e9cc48197bde3","lv":2},{"id":"j4a7f9cf16ae06400","lv":1},{"id":"j199f1b1170d108a6","lv":2},{"id":"j56d79b0c9c4c7776","lv":3},{"id":"ja0312bf2c10d7aa8","lv":1},{"id":"jf9da4718a3f37a6e","lv":2},{"id":"j21ae25e213d53809","lv":2},{"id":"jed4d233d469c2c2f","lv":4},{"id":"jd011dc69638a815b","lv":4},{"id":"j6470a7c64a4be595","lv":4},{"id":"j8896c7366d4cfd4a","lv":3},{"id":"jd28ec507d674cf1b","lv":2},{"id":"ja9a89a1ac6f46010","lv":1},{"id":"j8ec6d9c45a020493","lv":2},{"id":"jed95de3cc01d4be7","lv":4},{"id":"j4381b73c2383fc37","lv":2},{"id":"j0d03f77111dfa0f2","lv":3},{"id":"jfc803913ecf17b87","lv":3},{"id":"j37e71fce1acfa80b","lv":2},{"id":"j457ac8a481d30fe1","lv":3},{"id":"j0652cc86fabd65d5","lv":3},{"id":"j6cbbd401995c5f6d","lv":2},{"id":"j23130c1a8368df08","lv":3},{"id":"jef71d3d984618910","lv":4},{"id":"j34596dc92f5fa836","lv":2},{"id":"jfd5a4470a593ba65","lv":3},{"id":"ja21aba27dd71ede6","lv":2},{"id":"j3f67f4ba403c9092","lv":3},{"id":"ja403b41e6bc31d31","lv":3},{"id":"jad79f8d0e52e81f1","lv":3},{"id":"jd496e98117ed1ad7","lv":3},{"id":"ja3f2847944fced55","lv":3}];
REGISTER({unit:"51-02-01",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
