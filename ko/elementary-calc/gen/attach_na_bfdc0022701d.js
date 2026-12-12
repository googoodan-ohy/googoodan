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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_bfdc0022701d";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j2505679150e80ef7":"j2505679150e80ef7","j18b2cd695673fa7f":"j18b2cd695673fa7f","j6a08aec9bf9d7e22":"j6a08aec9bf9d7e22","j77b25b83d9c8e506":"j77b25b83d9c8e506","jaa93e6c40a08bb09":"jaa93e6c40a08bb09","j0d5db487abe36a53":"j0d5db487abe36a53","j122a1d2b178e952b":"j122a1d2b178e952b","jcb49d57f9648be60":"jcb49d57f9648be60","j990ebebdf08d2ec7":"j990ebebdf08d2ec7","j993d6b2859f9e807":"j993d6b2859f9e807","jb8b835b367b72604":"jb8b835b367b72604","j5e5fca56d9f8c000":"j5e5fca56d9f8c000","jfd27b03b321ebe0c":"jfd27b03b321ebe0c","j0c3c45a0d1069c24":"j0c3c45a0d1069c24","ja5bd3c5a23550059":"ja5bd3c5a23550059","j729ad072eefe2a54":"j729ad072eefe2a54","jc41c5a54300a54d7":"jc41c5a54300a54d7","j97ba049fa10f6a41":"j97ba049fa10f6a41","j3f5d929771797a6a":"j3f5d929771797a6a","j37ef3597828f8268":"j37ef3597828f8268","je97a5fe3b41657f7":"je97a5fe3b41657f7","j1947445ea68e4cb3":"j1947445ea68e4cb3","j106dae1a073c3574":"j106dae1a073c3574","je5210e0aa2e25568":"je5210e0aa2e25568","ja87ea6c3b8b49774":"ja87ea6c3b8b49774","ja44ab8869f0e9c32":"ja44ab8869f0e9c32","jb115d63de116127b":"jb115d63de116127b","jfba53d4b2948b1e0":"jfba53d4b2948b1e0","j7aa9acf7096fd4a6":"j7aa9acf7096fd4a6","j7434528264a2dd8a":"j7434528264a2dd8a","j48981425c7003d1c":"j48981425c7003d1c","ja7520380de787a23":"ja7520380de787a23","j014c91750565d237":"j014c91750565d237","jed945b92e35e1f4d":"jed945b92e35e1f4d","jdd5c83b81f7b9ebe":"jdd5c83b81f7b9ebe","j69672ae68075906f":"j69672ae68075906f","j21b7d249c1429282":"j21b7d249c1429282","j505c31feb8756bb3":"j505c31feb8756bb3","j5d904d13a70c3b97":"j5d904d13a70c3b97","j226e02701e58de9f":"j226e02701e58de9f","j5676a3330e627394":"j5676a3330e627394","j3a7652c512c5d62f":"j3a7652c512c5d62f","j0792750ebd72da77":"j0792750ebd72da77","j4419eed5e7a92bce":"j4419eed5e7a92bce","j62978edde3a94e87":"j62978edde3a94e87","j9161a410afce65ea":"j9161a410afce65ea","j2b1e9ee3dc60b57d":"j2b1e9ee3dc60b57d","j19d62b54820c8a0d":"j19d62b54820c8a0d","jefb747c0d1f3dc9b":"jefb747c0d1f3dc9b","j9e331fdc8f1c1a3c":"j9e331fdc8f1c1a3c","j9fec17b445047d85":"j9fec17b445047d85","j4b42b822f4ea34c8":"j4b42b822f4ea34c8","jf307b4cf045c2413":"jf307b4cf045c2413","j58947d9c0a4ddae3":"j58947d9c0a4ddae3","jb8366d2aabef30fb":"jb8366d2aabef30fb","jc0a4be5702986a77":"jc0a4be5702986a77","j720f3a770e52d5fa":"j720f3a770e52d5fa","j71b0977c27bd81b1":"j71b0977c27bd81b1","jf8dbb7056cb9be1e":"jf8dbb7056cb9be1e","j8611043d303b7340":"j8611043d303b7340","j78a75ac6398a70d9":"j78a75ac6398a70d9","j8d66fe0a227e57d2":"j8d66fe0a227e57d2"};const TYPES=[{"id":"j2505679150e80ef7","lv":4},{"id":"j18b2cd695673fa7f","lv":3},{"id":"j6a08aec9bf9d7e22","lv":3},{"id":"j77b25b83d9c8e506","lv":3},{"id":"jaa93e6c40a08bb09","lv":2},{"id":"j0d5db487abe36a53","lv":3},{"id":"j122a1d2b178e952b","lv":3},{"id":"jcb49d57f9648be60","lv":4},{"id":"j990ebebdf08d2ec7","lv":3},{"id":"j993d6b2859f9e807","lv":4},{"id":"jb8b835b367b72604","lv":4},{"id":"j5e5fca56d9f8c000","lv":2},{"id":"jfd27b03b321ebe0c","lv":4},{"id":"j0c3c45a0d1069c24","lv":4},{"id":"ja5bd3c5a23550059","lv":4},{"id":"j729ad072eefe2a54","lv":4},{"id":"jc41c5a54300a54d7","lv":4},{"id":"j97ba049fa10f6a41","lv":4},{"id":"j3f5d929771797a6a","lv":4},{"id":"j37ef3597828f8268","lv":3},{"id":"je97a5fe3b41657f7","lv":4},{"id":"j1947445ea68e4cb3","lv":4},{"id":"j106dae1a073c3574","lv":4},{"id":"je5210e0aa2e25568","lv":4},{"id":"ja87ea6c3b8b49774","lv":4},{"id":"ja44ab8869f0e9c32","lv":4},{"id":"jb115d63de116127b","lv":4},{"id":"jfba53d4b2948b1e0","lv":4},{"id":"j7aa9acf7096fd4a6","lv":4},{"id":"j7434528264a2dd8a","lv":4},{"id":"j48981425c7003d1c","lv":4},{"id":"ja7520380de787a23","lv":4},{"id":"j014c91750565d237","lv":4},{"id":"jed945b92e35e1f4d","lv":1},{"id":"jdd5c83b81f7b9ebe","lv":2},{"id":"j69672ae68075906f","lv":2},{"id":"j21b7d249c1429282","lv":1},{"id":"j505c31feb8756bb3","lv":1},{"id":"j5d904d13a70c3b97","lv":2},{"id":"j226e02701e58de9f","lv":2},{"id":"j5676a3330e627394","lv":3},{"id":"j3a7652c512c5d62f","lv":2},{"id":"j0792750ebd72da77","lv":3},{"id":"j4419eed5e7a92bce","lv":4},{"id":"j62978edde3a94e87","lv":3},{"id":"j9161a410afce65ea","lv":3},{"id":"j2b1e9ee3dc60b57d","lv":2},{"id":"j19d62b54820c8a0d","lv":3},{"id":"jefb747c0d1f3dc9b","lv":3},{"id":"j9e331fdc8f1c1a3c","lv":3},{"id":"j9fec17b445047d85","lv":4},{"id":"j4b42b822f4ea34c8","lv":2},{"id":"jf307b4cf045c2413","lv":3},{"id":"j58947d9c0a4ddae3","lv":3},{"id":"jb8366d2aabef30fb","lv":2},{"id":"jc0a4be5702986a77","lv":3},{"id":"j720f3a770e52d5fa","lv":4},{"id":"j71b0977c27bd81b1","lv":3},{"id":"jf8dbb7056cb9be1e","lv":3},{"id":"j8611043d303b7340","lv":4},{"id":"j78a75ac6398a70d9","lv":4},{"id":"j8d66fe0a227e57d2","lv":2}];
REGISTER({unit:"52-02-01",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
