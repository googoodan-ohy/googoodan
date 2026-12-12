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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_6a5332e66bb6";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"jae3ba2e2156d564c":"jae3ba2e2156d564c","j796a4369e60e21bb":"j796a4369e60e21bb","j33ef2004af187383":"j33ef2004af187383","ja5e93f8712f40e1d":"ja5e93f8712f40e1d","jedb4a47c9408f272":"jedb4a47c9408f272","j7f6038fb5181af23":"j7f6038fb5181af23","j1b6603831d1957e1":"j1b6603831d1957e1","j3ac04f4c82d4ceda":"j3ac04f4c82d4ceda","j207ddaf3f9c9414c":"j207ddaf3f9c9414c","j60dbbc52f4d159e5":"j60dbbc52f4d159e5","j8729590fd59e95dd":"j8729590fd59e95dd","j5ea38aa66a224d5e":"j5ea38aa66a224d5e","jf7d0beccad41b318":"jf7d0beccad41b318","j8d71cf66336adf2b":"j8d71cf66336adf2b","j5f09f51e7ab2a5b0":"j5f09f51e7ab2a5b0","jb974d42b7d200af6":"jb974d42b7d200af6","j467f0602719d2927":"j467f0602719d2927","ja9b781fbfd9f968f":"ja9b781fbfd9f968f","j1d66a84f9e46edb8":"j1d66a84f9e46edb8","jd85d09f478266520":"jd85d09f478266520","j652dd7376ccde3a6":"j652dd7376ccde3a6","j5370fc9a4de3bd55":"j5370fc9a4de3bd55","j62becce283b2b8f7":"j62becce283b2b8f7","j12e9f58959e0ec6f":"j12e9f58959e0ec6f","je98e8da219119185":"je98e8da219119185","jdf847a5d5f892fef":"jdf847a5d5f892fef","j9e764ec8ece2016b":"j9e764ec8ece2016b","j1de0533706077ff4":"j1de0533706077ff4","j8052610547f8fbbb":"j8052610547f8fbbb","jf9718d10f173c004":"jf9718d10f173c004","jff1df12cd5c6bc36":"jff1df12cd5c6bc36","j03679d4a719104a2":"j03679d4a719104a2","j57d18f9a447a17ed":"j57d18f9a447a17ed","jd2fc8524be9edeba":"jd2fc8524be9edeba","j8e286307aaf0261f":"j8e286307aaf0261f","j903cf44a6f4bd3e5":"j903cf44a6f4bd3e5","j194929edfffcead4":"j194929edfffcead4","j85e1d61ae29f2e07":"j85e1d61ae29f2e07","j7d2b4fea2de977dc":"j7d2b4fea2de977dc","j48ef90a2027c0f51":"j48ef90a2027c0f51","jbaacf5b6ff1a34ac":"jbaacf5b6ff1a34ac","j3ac01edd56bec0a4":"j3ac01edd56bec0a4","jbb368df748799010":"jbb368df748799010","j76807fafcb1ae2d0":"j76807fafcb1ae2d0","j9f6b1506435cac17":"j9f6b1506435cac17","jfa2a433b74fba2ec":"jfa2a433b74fba2ec","j763b8c22f72beb22":"j763b8c22f72beb22","jcaa1ddfc263b87f9":"jcaa1ddfc263b87f9","j9f4d8ed94e323fef":"j9f4d8ed94e323fef","j116f9693565c29fd":"j116f9693565c29fd","j00e133fceb83da0e":"j00e133fceb83da0e","j9b01d1e3492baab5":"j9b01d1e3492baab5","j19c751ec528454f2":"j19c751ec528454f2","j48583758096bddf8":"j48583758096bddf8","j36df6a4b461b96da":"j36df6a4b461b96da","jd8fe7df98ec8a434":"jd8fe7df98ec8a434","jf21429679cae5267":"jf21429679cae5267","j8f9744b8dd3f9dd8":"j8f9744b8dd3f9dd8","j45c71a420f86a78f":"j45c71a420f86a78f","jbf30c682b6141006":"jbf30c682b6141006","j10e89861cf89c402":"j10e89861cf89c402","j07160446a76ad46e":"j07160446a76ad46e","je0f0466b6aecd75b":"je0f0466b6aecd75b","j858fa12edd79a287":"j858fa12edd79a287","j18387a520ade7162":"j18387a520ade7162","jf2060a6ea3cbce48":"jf2060a6ea3cbce48","jbecc90f821c118df":"jbecc90f821c118df","j9d96163510c4bfa2":"j9d96163510c4bfa2","j264fbbc0ed4958c8":"j264fbbc0ed4958c8","j7d6c103719c8b92b":"j7d6c103719c8b92b","j38e4b1dd91525da8":"j38e4b1dd91525da8","j3c00c663d1d72ccd":"j3c00c663d1d72ccd","j4a0534c3fac3c626":"j4a0534c3fac3c626","j957018693fa134d8":"j957018693fa134d8","j3513a77e253e7973":"j3513a77e253e7973","jaa696ec090840058":"jaa696ec090840058","j681c4b4b9fc7dea9":"j681c4b4b9fc7dea9","jfd1c3ce628865304":"jfd1c3ce628865304","j35d962a6d17495dd":"j35d962a6d17495dd","jde5e373f9a32f836":"jde5e373f9a32f836","jb4a23e7018473816":"jb4a23e7018473816","j2f9993789ad0d9a8":"j2f9993789ad0d9a8","j7df726de8df7b95e":"j7df726de8df7b95e","j01cb46e7c3f76876":"j01cb46e7c3f76876","j77820193911ec47a":"j77820193911ec47a","jec4b310c301972a5":"jec4b310c301972a5","j1f29711e6ac16930":"j1f29711e6ac16930","jbffa81236430d3f5":"jbffa81236430d3f5","j5774489584970607":"j5774489584970607","jd6c877e9f7269feb":"jd6c877e9f7269feb","j4ef3812e9690c1f5":"j4ef3812e9690c1f5","ja3bbe0c160e30d71":"ja3bbe0c160e30d71","j18627543d7409028":"j18627543d7409028","jb318e31593bd8684":"jb318e31593bd8684","j46bd55851a682083":"j46bd55851a682083","j1691e4be63765bbf":"j1691e4be63765bbf","j1a379abbb9927abe":"j1a379abbb9927abe","j879637c8ef3266d2":"j879637c8ef3266d2","j1935ccaf614ba8aa":"j1935ccaf614ba8aa","j4c3b83b6054b40a6":"j4c3b83b6054b40a6","j8b71d2405eb3a7fa":"j8b71d2405eb3a7fa","jc02eb4d31eef6ac1":"jc02eb4d31eef6ac1","j561e1b8875a59674":"j561e1b8875a59674","j3e3ddb9662c318ea":"j3e3ddb9662c318ea","jf4d7e7857d8a3193":"jf4d7e7857d8a3193","j96fc273c275161d0":"j96fc273c275161d0","j3ec17ef50fd7fc4f":"j3ec17ef50fd7fc4f","j2d9c0b36394b1592":"j2d9c0b36394b1592","jb3f2ecb9d4b60e15":"jb3f2ecb9d4b60e15","j766e9b4f2bb8329f":"j766e9b4f2bb8329f","j9b9867e36ecae5d9":"j9b9867e36ecae5d9","j45e4d5c40336f573":"j45e4d5c40336f573","j715ae00c7750428d":"j715ae00c7750428d","jdf719c5bee35192c":"jdf719c5bee35192c","j9b4aebc1ad8416e0":"j9b4aebc1ad8416e0","jddf22e509f5b16e1":"jddf22e509f5b16e1","jb172475e797c20d3":"jb172475e797c20d3","j0fcd898c726a8d6f":"j0fcd898c726a8d6f","jfb1afd270ae48834":"jfb1afd270ae48834","jec0f7f5fa2aa4dac":"jec0f7f5fa2aa4dac","j93021037284ac901":"j93021037284ac901","j0047ab9647adf657":"j0047ab9647adf657","j8875d4005b0cfffd":"j8875d4005b0cfffd","j008331948d3f06ae":"j008331948d3f06ae","j3e5e617f0a1ed065":"j3e5e617f0a1ed065","j48843d375ff66045":"j48843d375ff66045","jabfaa56639a34d7d":"jabfaa56639a34d7d","j993f34513761db49":"j993f34513761db49","j322cb3c1be2e9851":"j322cb3c1be2e9851","j24afbb37c57f02c3":"j24afbb37c57f02c3"};const TYPES=[{"id":"jae3ba2e2156d564c","lv":4},{"id":"j796a4369e60e21bb","lv":4},{"id":"j33ef2004af187383","lv":4},{"id":"ja5e93f8712f40e1d","lv":4},{"id":"jedb4a47c9408f272","lv":4},{"id":"j7f6038fb5181af23","lv":4},{"id":"j1b6603831d1957e1","lv":4},{"id":"j3ac04f4c82d4ceda","lv":4},{"id":"j207ddaf3f9c9414c","lv":4},{"id":"j60dbbc52f4d159e5","lv":4},{"id":"j8729590fd59e95dd","lv":4},{"id":"j5ea38aa66a224d5e","lv":4},{"id":"jf7d0beccad41b318","lv":2},{"id":"j8d71cf66336adf2b","lv":4},{"id":"j5f09f51e7ab2a5b0","lv":4},{"id":"jb974d42b7d200af6","lv":4},{"id":"j467f0602719d2927","lv":4},{"id":"ja9b781fbfd9f968f","lv":3},{"id":"j1d66a84f9e46edb8","lv":4},{"id":"jd85d09f478266520","lv":3},{"id":"j652dd7376ccde3a6","lv":4},{"id":"j5370fc9a4de3bd55","lv":3},{"id":"j62becce283b2b8f7","lv":4},{"id":"j12e9f58959e0ec6f","lv":4},{"id":"je98e8da219119185","lv":4},{"id":"jdf847a5d5f892fef","lv":3},{"id":"j9e764ec8ece2016b","lv":4},{"id":"j1de0533706077ff4","lv":4},{"id":"j8052610547f8fbbb","lv":4},{"id":"jf9718d10f173c004","lv":4},{"id":"jff1df12cd5c6bc36","lv":4},{"id":"j03679d4a719104a2","lv":4},{"id":"j57d18f9a447a17ed","lv":4},{"id":"jd2fc8524be9edeba","lv":4},{"id":"j8e286307aaf0261f","lv":4},{"id":"j903cf44a6f4bd3e5","lv":4},{"id":"j194929edfffcead4","lv":4},{"id":"j85e1d61ae29f2e07","lv":4},{"id":"j7d2b4fea2de977dc","lv":2},{"id":"j48ef90a2027c0f51","lv":2},{"id":"jbaacf5b6ff1a34ac","lv":4},{"id":"j3ac01edd56bec0a4","lv":4},{"id":"jbb368df748799010","lv":4},{"id":"j76807fafcb1ae2d0","lv":4},{"id":"j9f6b1506435cac17","lv":4},{"id":"jfa2a433b74fba2ec","lv":3},{"id":"j763b8c22f72beb22","lv":3},{"id":"jcaa1ddfc263b87f9","lv":3},{"id":"j9f4d8ed94e323fef","lv":4},{"id":"j116f9693565c29fd","lv":4},{"id":"j00e133fceb83da0e","lv":4},{"id":"j9b01d1e3492baab5","lv":4},{"id":"j19c751ec528454f2","lv":4},{"id":"j48583758096bddf8","lv":4},{"id":"j36df6a4b461b96da","lv":2},{"id":"jd8fe7df98ec8a434","lv":4},{"id":"jf21429679cae5267","lv":4},{"id":"j8f9744b8dd3f9dd8","lv":2},{"id":"j45c71a420f86a78f","lv":4},{"id":"jbf30c682b6141006","lv":3},{"id":"j10e89861cf89c402","lv":4},{"id":"j07160446a76ad46e","lv":4},{"id":"je0f0466b6aecd75b","lv":3},{"id":"j858fa12edd79a287","lv":3},{"id":"j18387a520ade7162","lv":4},{"id":"jf2060a6ea3cbce48","lv":4},{"id":"jbecc90f821c118df","lv":4},{"id":"j9d96163510c4bfa2","lv":4},{"id":"j264fbbc0ed4958c8","lv":1},{"id":"j7d6c103719c8b92b","lv":4},{"id":"j38e4b1dd91525da8","lv":4},{"id":"j3c00c663d1d72ccd","lv":4},{"id":"j4a0534c3fac3c626","lv":4},{"id":"j957018693fa134d8","lv":4},{"id":"j3513a77e253e7973","lv":4},{"id":"jaa696ec090840058","lv":4},{"id":"j681c4b4b9fc7dea9","lv":4},{"id":"jfd1c3ce628865304","lv":2},{"id":"j35d962a6d17495dd","lv":3},{"id":"jde5e373f9a32f836","lv":4},{"id":"jb4a23e7018473816","lv":2},{"id":"j2f9993789ad0d9a8","lv":3},{"id":"j7df726de8df7b95e","lv":4},{"id":"j01cb46e7c3f76876","lv":1},{"id":"j77820193911ec47a","lv":2},{"id":"jec4b310c301972a5","lv":1},{"id":"j1f29711e6ac16930","lv":2},{"id":"jbffa81236430d3f5","lv":1},{"id":"j5774489584970607","lv":1},{"id":"jd6c877e9f7269feb","lv":2},{"id":"j4ef3812e9690c1f5","lv":2},{"id":"ja3bbe0c160e30d71","lv":2},{"id":"j18627543d7409028","lv":2},{"id":"jb318e31593bd8684","lv":1},{"id":"j46bd55851a682083","lv":2},{"id":"j1691e4be63765bbf","lv":2},{"id":"j1a379abbb9927abe","lv":4},{"id":"j879637c8ef3266d2","lv":2},{"id":"j1935ccaf614ba8aa","lv":2},{"id":"j4c3b83b6054b40a6","lv":1},{"id":"j8b71d2405eb3a7fa","lv":3},{"id":"jc02eb4d31eef6ac1","lv":3},{"id":"j561e1b8875a59674","lv":3},{"id":"j3e3ddb9662c318ea","lv":2},{"id":"jf4d7e7857d8a3193","lv":3},{"id":"j96fc273c275161d0","lv":3},{"id":"j3ec17ef50fd7fc4f","lv":3},{"id":"j2d9c0b36394b1592","lv":3},{"id":"jb3f2ecb9d4b60e15","lv":1},{"id":"j766e9b4f2bb8329f","lv":1},{"id":"j9b9867e36ecae5d9","lv":1},{"id":"j45e4d5c40336f573","lv":1},{"id":"j715ae00c7750428d","lv":3},{"id":"jdf719c5bee35192c","lv":4},{"id":"j9b4aebc1ad8416e0","lv":3},{"id":"jddf22e509f5b16e1","lv":1},{"id":"jb172475e797c20d3","lv":3},{"id":"j0fcd898c726a8d6f","lv":3},{"id":"jfb1afd270ae48834","lv":4},{"id":"jec0f7f5fa2aa4dac","lv":1},{"id":"j93021037284ac901","lv":3},{"id":"j0047ab9647adf657","lv":2},{"id":"j8875d4005b0cfffd","lv":3},{"id":"j008331948d3f06ae","lv":2},{"id":"j3e5e617f0a1ed065","lv":1},{"id":"j48843d375ff66045","lv":3},{"id":"jabfaa56639a34d7d","lv":4},{"id":"j993f34513761db49","lv":3},{"id":"j322cb3c1be2e9851","lv":3},{"id":"j24afbb37c57f02c3","lv":3}];
REGISTER({unit:"51-01-02",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
