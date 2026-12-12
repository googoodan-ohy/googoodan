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
    const mod = new RegExp(`(${atom})\\s*\\\\bmod\\s*(${atom})`, 'giu');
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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_9df361501baf";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"jad22684b81177136":"jad22684b81177136","j993f96b9a6270bab":"j993f96b9a6270bab","j39ed5772aa25da3e":"j39ed5772aa25da3e","jb3e2e899a25d297b":"jb3e2e899a25d297b","j3fd4be007675cc68":"j3fd4be007675cc68","j761eec692d29f1c0":"j761eec692d29f1c0","j2f3e6dc2a0bcdcc5":"j2f3e6dc2a0bcdcc5","j767e453d4b1c6efa":"j767e453d4b1c6efa","jf08176d374ff5e0d":"jf08176d374ff5e0d","j12665841240c35b9":"j12665841240c35b9","jac12035d6cf59dbd":"jac12035d6cf59dbd","j6f692418f7908732":"j6f692418f7908732","j2f6dcdc02a4efbce":"j2f6dcdc02a4efbce","j50e122c053510d6f":"j50e122c053510d6f","j1374b8abbd78d970":"j1374b8abbd78d970","j9497461fd573a846":"j9497461fd573a846","j38511538f82487c1":"j38511538f82487c1","j5f9c62acd59c3c3e":"j5f9c62acd59c3c3e","j41cc55dbc5eac27b":"j41cc55dbc5eac27b","jd44fbdd0382c0e68":"jd44fbdd0382c0e68","j56fdb3cca67689d4":"j56fdb3cca67689d4","j6f2535c9f0015d4f":"j6f2535c9f0015d4f","jc4607ad448686d4c":"jc4607ad448686d4c","j97547e65ed3d4b31":"j97547e65ed3d4b31","j9d6fb9db57d79ab6":"j9d6fb9db57d79ab6","j0adbef97c1222ea1":"j0adbef97c1222ea1","jbdc2a54d753f6d9a":"jbdc2a54d753f6d9a","j053670bf86b4bc4e":"j053670bf86b4bc4e","jb0efcbaa51346339":"jb0efcbaa51346339","j68acb1f1d9720b8e":"j68acb1f1d9720b8e","j19247ef41a8bcb06":"j19247ef41a8bcb06","j69dc1a6cfda14ed1":"j69dc1a6cfda14ed1","j5d7f4dd8885d0adf":"j5d7f4dd8885d0adf","j9a05b6ab4bf7a9f3":"j9a05b6ab4bf7a9f3","j092908d21c3e2a47":"j092908d21c3e2a47","jc3fd9cc457f2b727":"jc3fd9cc457f2b727","j898833b834df16c4":"j898833b834df16c4","j292f9d676ef14abb":"j292f9d676ef14abb","j3bb43319f3eabe95":"j3bb43319f3eabe95","j4cfe14aac6aec575":"j4cfe14aac6aec575","j8760477396f56c02":"j8760477396f56c02","j21108528ff7e80c1":"j21108528ff7e80c1","j3d0bb3389e733665":"j3d0bb3389e733665","jd055af1657a5c580":"jd055af1657a5c580","j51e98d3a838fa8fe":"j51e98d3a838fa8fe","j5358fbb4a100bbe5":"j5358fbb4a100bbe5","j2880e71a230b4ff1":"j2880e71a230b4ff1","j80bdb378fbe92944":"j80bdb378fbe92944","j9aec02b46869eab8":"j9aec02b46869eab8","j0d495062a9035f3f":"j0d495062a9035f3f","jdf3d4f40397fb188":"jdf3d4f40397fb188","jcffe256b6a79e445":"jcffe256b6a79e445","jc84484c4ede681f2":"jc84484c4ede681f2","j30295f6c106e4492":"j30295f6c106e4492","jc07b875dda7439ed":"jc07b875dda7439ed","j2c054568797e7a85":"j2c054568797e7a85","j1b4e26c3149afb12":"j1b4e26c3149afb12","jc8547dfac06856c7":"jc8547dfac06856c7","jb24e366578ff1dc9":"jb24e366578ff1dc9","j21dd9a191ca795fe":"j21dd9a191ca795fe","j1c48d17b796823ef":"j1c48d17b796823ef","j0b4ae782d44481ac":"j0b4ae782d44481ac","jaa517c803dd2cc9a":"jaa517c803dd2cc9a","jab4d17d1b6a65493":"jab4d17d1b6a65493","j04fed5152fbb5a83":"j04fed5152fbb5a83","j1725ea3f6480fe45":"j1725ea3f6480fe45","j6a15b5ac70115c2e":"j6a15b5ac70115c2e","jc217b65f4f5363c4":"jc217b65f4f5363c4","j608564a6a601d860":"j608564a6a601d860","jdc8e256d4471de79":"jdc8e256d4471de79","j15e5b734b2d3d700":"j15e5b734b2d3d700","j5edcd917ffc4f1c4":"j5edcd917ffc4f1c4","j822851f32fb24b42":"j822851f32fb24b42","j41e58f46d2b72540":"j41e58f46d2b72540","j0f638c3188816509":"j0f638c3188816509","jfa93b2adddcc0f80":"jfa93b2adddcc0f80","j3be8ed895df02ea7":"j3be8ed895df02ea7","j2a4b808b2e10855b":"j2a4b808b2e10855b","j0a2028b03ddc9361":"j0a2028b03ddc9361","jb585d206d6fad2a1":"jb585d206d6fad2a1","jadddf447b150495d":"jadddf447b150495d","j84219c5761939b7e":"j84219c5761939b7e","jd0e6e0cc9aacb6c3":"jd0e6e0cc9aacb6c3","j57a5f6f272a5c4ed":"j57a5f6f272a5c4ed","j4776dd5da1889960":"j4776dd5da1889960","j0bf5edc589df229d":"j0bf5edc589df229d","ja5aa3542ec486759":"ja5aa3542ec486759","j55aace2daacac20c":"j55aace2daacac20c","j6ba747e1ce1326ad":"j6ba747e1ce1326ad"};const TYPES=[{"id":"jad22684b81177136","lv":4},{"id":"j993f96b9a6270bab","lv":1},{"id":"j39ed5772aa25da3e","lv":4},{"id":"jb3e2e899a25d297b","lv":4},{"id":"j3fd4be007675cc68","lv":3},{"id":"j761eec692d29f1c0","lv":4},{"id":"j2f3e6dc2a0bcdcc5","lv":4},{"id":"j767e453d4b1c6efa","lv":4},{"id":"jf08176d374ff5e0d","lv":3},{"id":"j12665841240c35b9","lv":2},{"id":"jac12035d6cf59dbd","lv":3},{"id":"j6f692418f7908732","lv":2},{"id":"j2f6dcdc02a4efbce","lv":2},{"id":"j50e122c053510d6f","lv":2},{"id":"j1374b8abbd78d970","lv":4},{"id":"j9497461fd573a846","lv":4},{"id":"j38511538f82487c1","lv":4},{"id":"j5f9c62acd59c3c3e","lv":4},{"id":"j41cc55dbc5eac27b","lv":3},{"id":"jd44fbdd0382c0e68","lv":2},{"id":"j56fdb3cca67689d4","lv":3},{"id":"j6f2535c9f0015d4f","lv":4},{"id":"jc4607ad448686d4c","lv":3},{"id":"j97547e65ed3d4b31","lv":2},{"id":"j9d6fb9db57d79ab6","lv":3},{"id":"j0adbef97c1222ea1","lv":4},{"id":"jbdc2a54d753f6d9a","lv":4},{"id":"j053670bf86b4bc4e","lv":4},{"id":"jb0efcbaa51346339","lv":4},{"id":"j68acb1f1d9720b8e","lv":4},{"id":"j19247ef41a8bcb06","lv":4},{"id":"j69dc1a6cfda14ed1","lv":2},{"id":"j5d7f4dd8885d0adf","lv":2},{"id":"j9a05b6ab4bf7a9f3","lv":2},{"id":"j092908d21c3e2a47","lv":2},{"id":"jc3fd9cc457f2b727","lv":2},{"id":"j898833b834df16c4","lv":4},{"id":"j292f9d676ef14abb","lv":4},{"id":"j3bb43319f3eabe95","lv":4},{"id":"j4cfe14aac6aec575","lv":4},{"id":"j8760477396f56c02","lv":4},{"id":"j21108528ff7e80c1","lv":3},{"id":"j3d0bb3389e733665","lv":4},{"id":"jd055af1657a5c580","lv":2},{"id":"j51e98d3a838fa8fe","lv":3},{"id":"j5358fbb4a100bbe5","lv":3},{"id":"j2880e71a230b4ff1","lv":4},{"id":"j80bdb378fbe92944","lv":4},{"id":"j9aec02b46869eab8","lv":2},{"id":"j0d495062a9035f3f","lv":4},{"id":"jdf3d4f40397fb188","lv":2},{"id":"jcffe256b6a79e445","lv":2},{"id":"jc84484c4ede681f2","lv":2},{"id":"j30295f6c106e4492","lv":2},{"id":"jc07b875dda7439ed","lv":2},{"id":"j2c054568797e7a85","lv":2},{"id":"j1b4e26c3149afb12","lv":3},{"id":"jc8547dfac06856c7","lv":3},{"id":"jb24e366578ff1dc9","lv":1},{"id":"j21dd9a191ca795fe","lv":2},{"id":"j1c48d17b796823ef","lv":1},{"id":"j0b4ae782d44481ac","lv":3},{"id":"jaa517c803dd2cc9a","lv":3},{"id":"jab4d17d1b6a65493","lv":2},{"id":"j04fed5152fbb5a83","lv":2},{"id":"j1725ea3f6480fe45","lv":2},{"id":"j6a15b5ac70115c2e","lv":2},{"id":"jc217b65f4f5363c4","lv":2},{"id":"j608564a6a601d860","lv":2},{"id":"jdc8e256d4471de79","lv":4},{"id":"j15e5b734b2d3d700","lv":1},{"id":"j5edcd917ffc4f1c4","lv":1},{"id":"j822851f32fb24b42","lv":3},{"id":"j41e58f46d2b72540","lv":2},{"id":"j0f638c3188816509","lv":3},{"id":"jfa93b2adddcc0f80","lv":2},{"id":"j3be8ed895df02ea7","lv":1},{"id":"j2a4b808b2e10855b","lv":3},{"id":"j0a2028b03ddc9361","lv":4},{"id":"jb585d206d6fad2a1","lv":2},{"id":"jadddf447b150495d","lv":3},{"id":"j84219c5761939b7e","lv":3},{"id":"jd0e6e0cc9aacb6c3","lv":1},{"id":"j57a5f6f272a5c4ed","lv":2},{"id":"j4776dd5da1889960","lv":1},{"id":"j0bf5edc589df229d","lv":1},{"id":"ja5aa3542ec486759","lv":1},{"id":"j55aace2daacac20c","lv":4},{"id":"j6ba747e1ce1326ad","lv":4}];
REGISTER({unit:"62-04-02",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
