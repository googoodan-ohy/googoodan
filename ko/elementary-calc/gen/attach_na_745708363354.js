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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_745708363354";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j000b22d716ec0d2c":"j000b22d716ec0d2c","jb389ac885c60ba97":"jb389ac885c60ba97","jfe9b0be4e83e4685":"jfe9b0be4e83e4685","jff24707438912e25":"jff24707438912e25","ja3097323e12aec42":"ja3097323e12aec42","j0cfcb44fb7907e04":"j0cfcb44fb7907e04","j7997681de5539043":"j7997681de5539043","jaea1ce8536b83446":"jaea1ce8536b83446","j9e33ad8c8b84f866":"j9e33ad8c8b84f866","j20874ca1a0eb05e8":"j20874ca1a0eb05e8","j78f4722bdcb9425f":"j78f4722bdcb9425f","jd90a6e685160a418":"jd90a6e685160a418","j6891f601d0ccf6de":"j6891f601d0ccf6de","jdb39bacefc8ac0b0":"jdb39bacefc8ac0b0","j502c2c3b320562d9":"j502c2c3b320562d9","j05fa94c8bc949e07":"j05fa94c8bc949e07","j510cf20d29b07f8e":"j510cf20d29b07f8e","j305f1ddb91f66724":"j305f1ddb91f66724","j50466bbc92f14c27":"j50466bbc92f14c27","jbcf8e59900451cb4":"jbcf8e59900451cb4","j18f86c59b8ffc61c":"j18f86c59b8ffc61c","j5857abd031fc78dd":"j5857abd031fc78dd","jadc3f044815e5850":"jadc3f044815e5850","je925d4108f54cdd6":"je925d4108f54cdd6","jbb5f2f4d1706c5c1":"jbb5f2f4d1706c5c1","j8f9698bad7dede17":"j8f9698bad7dede17","j0d4902896ad8e448":"j0d4902896ad8e448","jdf86476a52d3fe51":"jdf86476a52d3fe51","j6a99b3ea1f3fb661":"j6a99b3ea1f3fb661","j503ddcd85e0b03de":"j503ddcd85e0b03de","j7048e28ab48acb90":"j7048e28ab48acb90","jf338beb31650a4e8":"jf338beb31650a4e8","j3d285fe97e607a00":"j3d285fe97e607a00","j8e2161a21a3f87d1":"j8e2161a21a3f87d1","je6e9a2cc5810321b":"je6e9a2cc5810321b","j8a90f0c38006049f":"j8a90f0c38006049f","jdcfe235ee665ba2f":"jdcfe235ee665ba2f","j2968c6655ccd5f0c":"j2968c6655ccd5f0c","j8c421cff5be0bf71":"j8c421cff5be0bf71","j08cf4a40e6edd1bc":"j08cf4a40e6edd1bc","j6bd5566db67a2f3f":"j6bd5566db67a2f3f","j112a22ceea4b50a0":"j112a22ceea4b50a0","j2f42b8251383a1e3":"j2f42b8251383a1e3","jd49ac75a4bdcaeb2":"jd49ac75a4bdcaeb2","jf06baf4620af0094":"jf06baf4620af0094","jefa24863094a49cb":"jefa24863094a49cb","jb6564d01a623077b":"jb6564d01a623077b","jdad2d6aeec69f62c":"jdad2d6aeec69f62c","j39e8d75d11c8b7ae":"j39e8d75d11c8b7ae","jdb72ca0c0521ed63":"jdb72ca0c0521ed63","jcc0fb7a23076f868":"jcc0fb7a23076f868","jb3ab3db202ba8a50":"jb3ab3db202ba8a50","j15f631856027036b":"j15f631856027036b","j1490ab356eed69e3":"j1490ab356eed69e3","j99e9ef5d390b07cc":"j99e9ef5d390b07cc","jf116b60a7d1d5147":"jf116b60a7d1d5147","jff5ffc62f25fc972":"jff5ffc62f25fc972","jcdadbadb49db332f":"jcdadbadb49db332f","jadff4b303990f4f1":"jadff4b303990f4f1","jf5d1d42902bcc21b":"jf5d1d42902bcc21b","j6befa9dad9cb62a1":"j6befa9dad9cb62a1","j8d662e4a84138bae":"j8d662e4a84138bae","jb487b7f651b5ea36":"jb487b7f651b5ea36","jb96327c3e89ec033":"jb96327c3e89ec033","j892a9e690f871a8e":"j892a9e690f871a8e","j79e0ee98976c02e9":"j79e0ee98976c02e9","jaea11daf726dda63":"jaea11daf726dda63","j3759a267f013445f":"j3759a267f013445f","jb2a0917e2e9beb3b":"jb2a0917e2e9beb3b","jdc63ba001c934006":"jdc63ba001c934006","j629a4e55d9a9ec98":"j629a4e55d9a9ec98","jb9290d41a29ef93b":"jb9290d41a29ef93b","j3d6ae81896206bef":"j3d6ae81896206bef","j642cbd980b5a28df":"j642cbd980b5a28df","j22a7e3ec6c304ed0":"j22a7e3ec6c304ed0","je1612a52907dc3ac":"je1612a52907dc3ac","j698a7dcf2212b63d":"j698a7dcf2212b63d","j27afe74dc45eaedb":"j27afe74dc45eaedb","jc88434a0beb8c775":"jc88434a0beb8c775","jd4a9b0950862df16":"jd4a9b0950862df16","jf7b75bbe96d52b1d":"jf7b75bbe96d52b1d","j0c25e13fbf76c1a8":"j0c25e13fbf76c1a8","jf8a1560ec3f910b2":"jf8a1560ec3f910b2","jc38e24011e0feeb5":"jc38e24011e0feeb5","jac4d732fc5f89ff0":"jac4d732fc5f89ff0","jff869e9d0740f107":"jff869e9d0740f107","jbac0c17b761aa713":"jbac0c17b761aa713","jad811b1d4fed6272":"jad811b1d4fed6272","jfbbadcd156039544":"jfbbadcd156039544","j8caa536da4965a9a":"j8caa536da4965a9a","j6ff704679015dd1f":"j6ff704679015dd1f","j3d41aa4fc986bf94":"j3d41aa4fc986bf94","j5cc24d11fac5a95d":"j5cc24d11fac5a95d","ja163f1bb8dc2926c":"ja163f1bb8dc2926c","j3d211a5dab7843ba":"j3d211a5dab7843ba","jb2bb4d63e4c15d6f":"jb2bb4d63e4c15d6f","jc23f3ba3c1fcfe4f":"jc23f3ba3c1fcfe4f","j6cddff77581fe0be":"j6cddff77581fe0be","jd75d4562e0906621":"jd75d4562e0906621","jf11a4bc152531d2b":"jf11a4bc152531d2b","j8ac7532b5b5bbce2":"j8ac7532b5b5bbce2","j60cbb8908efaa35f":"j60cbb8908efaa35f","j6a1549c00ee4633d":"j6a1549c00ee4633d","j82e88b5f12e9efa4":"j82e88b5f12e9efa4","je67ae78a0421cba9":"je67ae78a0421cba9","j27e568479d4d949f":"j27e568479d4d949f","j2f5fb876b7fae933":"j2f5fb876b7fae933","j6d159ccf0886cf88":"j6d159ccf0886cf88","j3397b854443c048e":"j3397b854443c048e","j6ae70d976a7a5323":"j6ae70d976a7a5323","ja557ba8c1ca3c97d":"ja557ba8c1ca3c97d","j73dbeea531047273":"j73dbeea531047273","j13cfefd614ce9e83":"j13cfefd614ce9e83","jc9c0a2699913c155":"jc9c0a2699913c155","jada237c65518625c":"jada237c65518625c","jefaae1d2ffd0f4ba":"jefaae1d2ffd0f4ba","jdaa16d5c848aa39c":"jdaa16d5c848aa39c","jee8a9e74a6853eb9":"jee8a9e74a6853eb9","j3e898abd546fd5f5":"j3e898abd546fd5f5","j40254d853b3a57e4":"j40254d853b3a57e4","j7acb8a7ff239d0ed":"j7acb8a7ff239d0ed","j7dde7fccb0f30d2f":"j7dde7fccb0f30d2f","jbaf612b3a30523ee":"jbaf612b3a30523ee","jc397e8e1451061f2":"jc397e8e1451061f2","jcd364203dac26677":"jcd364203dac26677","jbe62f8d6c2d5f54d":"jbe62f8d6c2d5f54d","j811290af3992c9fd":"j811290af3992c9fd","j70ac3048e8102464":"j70ac3048e8102464","j92415f4ac7c992ec":"j92415f4ac7c992ec","j3119601718bab351":"j3119601718bab351","j28c34b9d104293e0":"j28c34b9d104293e0","j5d68f07d339ff0f0":"j5d68f07d339ff0f0","j1eedb205977b55aa":"j1eedb205977b55aa"};const TYPES=[{"id":"j000b22d716ec0d2c","lv":3},{"id":"jb389ac885c60ba97","lv":4},{"id":"jfe9b0be4e83e4685","lv":4},{"id":"jff24707438912e25","lv":3},{"id":"ja3097323e12aec42","lv":3},{"id":"j0cfcb44fb7907e04","lv":3},{"id":"j7997681de5539043","lv":3},{"id":"jaea1ce8536b83446","lv":3},{"id":"j9e33ad8c8b84f866","lv":4},{"id":"j20874ca1a0eb05e8","lv":3},{"id":"j78f4722bdcb9425f","lv":4},{"id":"jd90a6e685160a418","lv":4},{"id":"j6891f601d0ccf6de","lv":4},{"id":"jdb39bacefc8ac0b0","lv":4},{"id":"j502c2c3b320562d9","lv":4},{"id":"j05fa94c8bc949e07","lv":4},{"id":"j510cf20d29b07f8e","lv":4},{"id":"j305f1ddb91f66724","lv":4},{"id":"j50466bbc92f14c27","lv":4},{"id":"jbcf8e59900451cb4","lv":4},{"id":"j18f86c59b8ffc61c","lv":4},{"id":"j5857abd031fc78dd","lv":4},{"id":"jadc3f044815e5850","lv":4},{"id":"je925d4108f54cdd6","lv":3},{"id":"jbb5f2f4d1706c5c1","lv":4},{"id":"j8f9698bad7dede17","lv":4},{"id":"j0d4902896ad8e448","lv":4},{"id":"jdf86476a52d3fe51","lv":4},{"id":"j6a99b3ea1f3fb661","lv":3},{"id":"j503ddcd85e0b03de","lv":4},{"id":"j7048e28ab48acb90","lv":3},{"id":"jf338beb31650a4e8","lv":4},{"id":"j3d285fe97e607a00","lv":4},{"id":"j8e2161a21a3f87d1","lv":3},{"id":"je6e9a2cc5810321b","lv":2},{"id":"j8a90f0c38006049f","lv":4},{"id":"jdcfe235ee665ba2f","lv":4},{"id":"j2968c6655ccd5f0c","lv":4},{"id":"j8c421cff5be0bf71","lv":4},{"id":"j08cf4a40e6edd1bc","lv":4},{"id":"j6bd5566db67a2f3f","lv":4},{"id":"j112a22ceea4b50a0","lv":4},{"id":"j2f42b8251383a1e3","lv":4},{"id":"jd49ac75a4bdcaeb2","lv":4},{"id":"jf06baf4620af0094","lv":4},{"id":"jefa24863094a49cb","lv":4},{"id":"jb6564d01a623077b","lv":4},{"id":"jdad2d6aeec69f62c","lv":4},{"id":"j39e8d75d11c8b7ae","lv":4},{"id":"jdb72ca0c0521ed63","lv":4},{"id":"jcc0fb7a23076f868","lv":3},{"id":"jb3ab3db202ba8a50","lv":4},{"id":"j15f631856027036b","lv":4},{"id":"j1490ab356eed69e3","lv":2},{"id":"j99e9ef5d390b07cc","lv":1},{"id":"jf116b60a7d1d5147","lv":4},{"id":"jff5ffc62f25fc972","lv":4},{"id":"jcdadbadb49db332f","lv":4},{"id":"jadff4b303990f4f1","lv":4},{"id":"jf5d1d42902bcc21b","lv":4},{"id":"j6befa9dad9cb62a1","lv":4},{"id":"j8d662e4a84138bae","lv":2},{"id":"jb487b7f651b5ea36","lv":2},{"id":"jb96327c3e89ec033","lv":3},{"id":"j892a9e690f871a8e","lv":4},{"id":"j79e0ee98976c02e9","lv":4},{"id":"jaea11daf726dda63","lv":1},{"id":"j3759a267f013445f","lv":1},{"id":"jb2a0917e2e9beb3b","lv":1},{"id":"jdc63ba001c934006","lv":3},{"id":"j629a4e55d9a9ec98","lv":2},{"id":"jb9290d41a29ef93b","lv":2},{"id":"j3d6ae81896206bef","lv":4},{"id":"j642cbd980b5a28df","lv":2},{"id":"j22a7e3ec6c304ed0","lv":2},{"id":"je1612a52907dc3ac","lv":3},{"id":"j698a7dcf2212b63d","lv":3},{"id":"j27afe74dc45eaedb","lv":3},{"id":"jc88434a0beb8c775","lv":2},{"id":"jd4a9b0950862df16","lv":3},{"id":"jf7b75bbe96d52b1d","lv":3},{"id":"j0c25e13fbf76c1a8","lv":3},{"id":"jf8a1560ec3f910b2","lv":2},{"id":"jc38e24011e0feeb5","lv":2},{"id":"jac4d732fc5f89ff0","lv":3},{"id":"jff869e9d0740f107","lv":3},{"id":"jbac0c17b761aa713","lv":3},{"id":"jad811b1d4fed6272","lv":3},{"id":"jfbbadcd156039544","lv":3},{"id":"j8caa536da4965a9a","lv":2},{"id":"j6ff704679015dd1f","lv":2},{"id":"j3d41aa4fc986bf94","lv":2},{"id":"j5cc24d11fac5a95d","lv":2},{"id":"ja163f1bb8dc2926c","lv":1},{"id":"j3d211a5dab7843ba","lv":1},{"id":"jb2bb4d63e4c15d6f","lv":3},{"id":"jc23f3ba3c1fcfe4f","lv":3},{"id":"j6cddff77581fe0be","lv":3},{"id":"jd75d4562e0906621","lv":3},{"id":"jf11a4bc152531d2b","lv":3},{"id":"j8ac7532b5b5bbce2","lv":3},{"id":"j60cbb8908efaa35f","lv":1},{"id":"j6a1549c00ee4633d","lv":2},{"id":"j82e88b5f12e9efa4","lv":3},{"id":"je67ae78a0421cba9","lv":3},{"id":"j27e568479d4d949f","lv":2},{"id":"j2f5fb876b7fae933","lv":3},{"id":"j6d159ccf0886cf88","lv":4},{"id":"j3397b854443c048e","lv":4},{"id":"j6ae70d976a7a5323","lv":3},{"id":"ja557ba8c1ca3c97d","lv":3},{"id":"j73dbeea531047273","lv":3},{"id":"j13cfefd614ce9e83","lv":3},{"id":"jc9c0a2699913c155","lv":3},{"id":"jada237c65518625c","lv":2},{"id":"jefaae1d2ffd0f4ba","lv":1},{"id":"jdaa16d5c848aa39c","lv":2},{"id":"jee8a9e74a6853eb9","lv":1},{"id":"j3e898abd546fd5f5","lv":3},{"id":"j40254d853b3a57e4","lv":3},{"id":"j7acb8a7ff239d0ed","lv":2},{"id":"j7dde7fccb0f30d2f","lv":3},{"id":"jbaf612b3a30523ee","lv":3},{"id":"jc397e8e1451061f2","lv":2},{"id":"jcd364203dac26677","lv":3},{"id":"jbe62f8d6c2d5f54d","lv":2},{"id":"j811290af3992c9fd","lv":2},{"id":"j70ac3048e8102464","lv":4},{"id":"j92415f4ac7c992ec","lv":3},{"id":"j3119601718bab351","lv":3},{"id":"j28c34b9d104293e0","lv":3},{"id":"j5d68f07d339ff0f0","lv":3},{"id":"j1eedb205977b55aa","lv":2}];
REGISTER({unit:"51-01-03",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
