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
const P="native_740f7fee9aa67d5f286a",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_f0de2b99ca98";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j7383e9ef367381ad":"j7383e9ef367381ad","j84e6908bf265ff3e":"j84e6908bf265ff3e","j976fe356751324f5":"j976fe356751324f5","j047fedcc7cd9eb10":"j047fedcc7cd9eb10","j0074d56188883b15":"j0074d56188883b15","jef2b54862ced9105":"jef2b54862ced9105","jab087886bc1c3821":"jab087886bc1c3821","j0279a89d304dca44":"j0279a89d304dca44","jb60c56b9bd4ba911":"jb60c56b9bd4ba911","je2a9731ed00134e6":"je2a9731ed00134e6","ja5d38b40f9991f4f":"ja5d38b40f9991f4f","j1fefae1c1eeb0e48":"j1fefae1c1eeb0e48","j69e687664dbc010a":"j69e687664dbc010a","jdd6ce33c98c8f4df":"jdd6ce33c98c8f4df","jce0c96fa946943be":"jce0c96fa946943be","j9ce0283ff1edfa90":"j9ce0283ff1edfa90","j7f083b5aeeb46aa9":"j7f083b5aeeb46aa9","j6b9b317e267a7691":"j6b9b317e267a7691","j9def723fb8806580":"j9def723fb8806580","j85c572e5d9dbd31a":"j85c572e5d9dbd31a","j7d5a868b325d835c":"j7d5a868b325d835c","jcdd534bb2deb064b":"jcdd534bb2deb064b","j5d21c7b30d98741f":"j5d21c7b30d98741f","j2c8b390af1582617":"j2c8b390af1582617","j0f3da3aa2ac711a1":"j0f3da3aa2ac711a1","jd7f156e273059ed0":"jd7f156e273059ed0","j7f40873d412b2c9c":"j7f40873d412b2c9c","j85fc20d3b5877202":"j85fc20d3b5877202","j2bd143d5e21d254f":"j2bd143d5e21d254f","jfd473e089f8724f2":"jfd473e089f8724f2","j78b22e0167742312":"j78b22e0167742312","j26b8f7287759a733":"j26b8f7287759a733","j0fc4c103507906b4":"j0fc4c103507906b4","j14692f04609f546c":"j14692f04609f546c","jfb9a4be96d39d4b8":"jfb9a4be96d39d4b8","j3c5ed3fbdaaab913":"j3c5ed3fbdaaab913","jf6730a27e657cff6":"jf6730a27e657cff6","j718b53478e03a670":"j718b53478e03a670","ja4d55986a3a71e05":"ja4d55986a3a71e05","jc24fe29b36a19422":"jc24fe29b36a19422","j0b74fd2a89024028":"j0b74fd2a89024028","j54db90ac4c4c1f29":"j54db90ac4c4c1f29","jbfae664efe5a4f6c":"jbfae664efe5a4f6c","j42dcc706feda2a72":"j42dcc706feda2a72","je5bfba855e0a0d23":"je5bfba855e0a0d23","j41aedc2610f4fc5d":"j41aedc2610f4fc5d","j466edbfb40141b34":"j466edbfb40141b34","j1d977310c3f65eb9":"j1d977310c3f65eb9","jfa8e08342304f98f":"jfa8e08342304f98f","jff11334df9da7a5b":"jff11334df9da7a5b","j5fa09b1393cdf04b":"j5fa09b1393cdf04b","j9395d54b03f5d376":"j9395d54b03f5d376","j875d42aeb9923b92":"j875d42aeb9923b92","j1757945ae725ce78":"j1757945ae725ce78","j253582d22721b74c":"j253582d22721b74c","jc555f4ba2c4cad06":"jc555f4ba2c4cad06","je9651b24ffdc5341":"je9651b24ffdc5341","je9ecccac5d6fae5a":"je9ecccac5d6fae5a"};const TYPES=[{"id":"j7383e9ef367381ad","lv":3},{"id":"j84e6908bf265ff3e","lv":3},{"id":"j976fe356751324f5","lv":3},{"id":"j047fedcc7cd9eb10","lv":3},{"id":"j0074d56188883b15","lv":4},{"id":"jef2b54862ced9105","lv":3},{"id":"jab087886bc1c3821","lv":4},{"id":"j0279a89d304dca44","lv":3},{"id":"jb60c56b9bd4ba911","lv":4},{"id":"je2a9731ed00134e6","lv":4},{"id":"ja5d38b40f9991f4f","lv":4},{"id":"j1fefae1c1eeb0e48","lv":4},{"id":"j69e687664dbc010a","lv":4},{"id":"jdd6ce33c98c8f4df","lv":2},{"id":"jce0c96fa946943be","lv":4},{"id":"j9ce0283ff1edfa90","lv":4},{"id":"j7f083b5aeeb46aa9","lv":3},{"id":"j6b9b317e267a7691","lv":4},{"id":"j9def723fb8806580","lv":4},{"id":"j85c572e5d9dbd31a","lv":4},{"id":"j7d5a868b325d835c","lv":4},{"id":"jcdd534bb2deb064b","lv":4},{"id":"j5d21c7b30d98741f","lv":4},{"id":"j2c8b390af1582617","lv":4},{"id":"j0f3da3aa2ac711a1","lv":4},{"id":"jd7f156e273059ed0","lv":4},{"id":"j7f40873d412b2c9c","lv":4},{"id":"j85fc20d3b5877202","lv":4},{"id":"j2bd143d5e21d254f","lv":4},{"id":"jfd473e089f8724f2","lv":4},{"id":"j78b22e0167742312","lv":4},{"id":"j26b8f7287759a733","lv":4},{"id":"j0fc4c103507906b4","lv":4},{"id":"j14692f04609f546c","lv":3},{"id":"jfb9a4be96d39d4b8","lv":2},{"id":"j3c5ed3fbdaaab913","lv":3},{"id":"jf6730a27e657cff6","lv":4},{"id":"j718b53478e03a670","lv":3},{"id":"ja4d55986a3a71e05","lv":4},{"id":"jc24fe29b36a19422","lv":2},{"id":"j0b74fd2a89024028","lv":4},{"id":"j54db90ac4c4c1f29","lv":3},{"id":"jbfae664efe5a4f6c","lv":3},{"id":"j42dcc706feda2a72","lv":1},{"id":"je5bfba855e0a0d23","lv":1},{"id":"j41aedc2610f4fc5d","lv":2},{"id":"j466edbfb40141b34","lv":3},{"id":"j1d977310c3f65eb9","lv":2},{"id":"jfa8e08342304f98f","lv":3},{"id":"jff11334df9da7a5b","lv":2},{"id":"j5fa09b1393cdf04b","lv":2},{"id":"j9395d54b03f5d376","lv":3},{"id":"j875d42aeb9923b92","lv":4},{"id":"j1757945ae725ce78","lv":3},{"id":"j253582d22721b74c","lv":3},{"id":"jc555f4ba2c4cad06","lv":4},{"id":"je9651b24ffdc5341","lv":3},{"id":"je9ecccac5d6fae5a","lv":3}];
REGISTER({unit:"52-02-02",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
