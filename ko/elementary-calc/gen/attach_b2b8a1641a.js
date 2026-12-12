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
(()=>{const S=window.TASK_SHARED_SOURCES&&window.TASK_SHARED_SOURCES["src_a1dd2683ce1d4ccbbf1e9f64"];if(!S)throw Error('shared source missing: '+"src_a1dd2683ce1d4ccbbf1e9f64");new Function(S.join(''))();})();
(()=>{const S=window.TASK_SHARED_SOURCES&&window.TASK_SHARED_SOURCES["src_5b6267581b051aa5ee84899f"];if(!S)throw Error('shared source missing: '+"src_5b6267581b051aa5ee84899f");new Function(S.join(''))();})();
(()=>{const S=window.TASK_SHARED_SOURCES&&window.TASK_SHARED_SOURCES["src_f0561f4d78041130d930e847"];if(!S)throw Error('shared source missing: '+"src_f0561f4d78041130d930e847");new Function(S.join(''))();})();
(()=>{const S=window.TASK_SHARED_SOURCES&&window.TASK_SHARED_SOURCES["src_188a19a21de4227d73089672"];if(!S)throw Error('shared source missing: '+"src_188a19a21de4227d73089672");new Function(S.join(''))();})();
(()=>{const S=window.TASK_SHARED_SOURCES&&window.TASK_SHARED_SOURCES["src_a03d95a4356bb31aec14859c"];if(!S)throw Error('shared source missing: '+"src_a03d95a4356bb31aec14859c");new Function(S.join(''))();})();
(()=>{const S=window.TASK_SHARED_SOURCES&&window.TASK_SHARED_SOURCES["src_18f01de9d4c8634b5164266c"];if(!S)throw Error('shared source missing: '+"src_18f01de9d4c8634b5164266c");new Function(S.join(''))();})();
(()=>{const S=window.TASK_SHARED_SOURCES&&window.TASK_SHARED_SOURCES["src_980ca6f46af8e93cb5a592fa"];if(!S)throw Error('shared source missing: '+"src_980ca6f46af8e93cb5a592fa");new Function(S.join(''))();})();
(()=>{const S=window.TASK_SHARED_SOURCES&&window.TASK_SHARED_SOURCES["src_2fce5ec8cb35676694970ebe"];if(!S)throw Error('shared source missing: '+"src_2fce5ec8cb35676694970ebe");new Function(S.join(''))();})();
(()=>{const S=window.TASK_SHARED_SOURCES&&window.TASK_SHARED_SOURCES["src_b7275a90df90a67122c5ec6e"];if(!S)throw Error('shared source missing: '+"src_b7275a90df90a67122c5ec6e");new Function(S.join(''))();})();
(()=>{const S=window.TASK_SHARED_SOURCES&&window.TASK_SHARED_SOURCES["src_311689339a8ab9bff818e9ee"];if(!S)throw Error('shared source missing: '+"src_311689339a8ab9bff818e9ee");new Function(S.join(''))();})();
(()=>{const S=window.TASK_SHARED_SOURCES&&window.TASK_SHARED_SOURCES["src_b88930991d88569fd0c75b32"];if(!S)throw Error('shared source missing: '+"src_b88930991d88569fd0c75b32");new Function(S.join(''))();})();
(()=>{const S=window.TASK_SHARED_SOURCES&&window.TASK_SHARED_SOURCES["src_2781bbe505884d0ea24e3270"];if(!S)throw Error('shared source missing: '+"src_2781bbe505884d0ea24e3270");new Function(S.join(''))();})();
(()=>{const S=window.TASK_SHARED_SOURCES&&window.TASK_SHARED_SOURCES["src_4e678d15816b6a21827a3c29"];if(!S)throw Error('shared source missing: '+"src_4e678d15816b6a21827a3c29");new Function(S.join(''))();})();
(()=>{const S=window.TASK_SHARED_SOURCES&&window.TASK_SHARED_SOURCES["src_55571fe43ccef602285077fb"];if(!S)throw Error('shared source missing: '+"src_55571fe43ccef602285077fb");new Function(S.join(''))();})();
window.TASK_FIGURE_SCOPES=window.TASK_FIGURE_SCOPES||Object.create(null);window.TASK_FIGURE_SCOPES["jb4474955d42baf42"]=window.TASK_FIGURE_SCOPES["jb4474955d42baf42"]||Object.create(null);window.TASK_FIGURE_SCOPES["jb4474955d42baf42"]["drawVisualRepairN"]=window.TASK_PROVIDED_RENDERERS["provided_23baa19808cb0b0dce10e7f9"];
window.TASK_FIGURE_SCOPES=window.TASK_FIGURE_SCOPES||Object.create(null);window.TASK_FIGURE_SCOPES["j41529f68fc1e5e2b"]=window.TASK_FIGURE_SCOPES["j41529f68fc1e5e2b"]||Object.create(null);window.TASK_FIGURE_SCOPES["j41529f68fc1e5e2b"]["drawVisualRepairN"]=window.TASK_PROVIDED_RENDERERS["provided_23baa19808cb0b0dce10e7f9"];
window.TASK_FIGURE_SCOPES=window.TASK_FIGURE_SCOPES||Object.create(null);window.TASK_FIGURE_SCOPES["j9e6d49cf9fa4aa59"]=window.TASK_FIGURE_SCOPES["j9e6d49cf9fa4aa59"]||Object.create(null);window.TASK_FIGURE_SCOPES["j9e6d49cf9fa4aa59"]["drawVisualRepairN"]=window.TASK_PROVIDED_RENDERERS["provided_23baa19808cb0b0dce10e7f9"];
window.TASK_FIGURE_SCOPES=window.TASK_FIGURE_SCOPES||Object.create(null);window.TASK_FIGURE_SCOPES["j6425060f65548555"]=window.TASK_FIGURE_SCOPES["j6425060f65548555"]||Object.create(null);window.TASK_FIGURE_SCOPES["j6425060f65548555"]["drawVisualRepairN"]=window.TASK_PROVIDED_RENDERERS["provided_23baa19808cb0b0dce10e7f9"];
window.TASK_FIGURE_SCOPES=window.TASK_FIGURE_SCOPES||Object.create(null);window.TASK_FIGURE_SCOPES["j53f5ec98928cde5f"]=window.TASK_FIGURE_SCOPES["j53f5ec98928cde5f"]||Object.create(null);window.TASK_FIGURE_SCOPES["j53f5ec98928cde5f"]["drawVisualRepairN"]=window.TASK_PROVIDED_RENDERERS["provided_23baa19808cb0b0dce10e7f9"];
window.TASK_FIGURE_SCOPES=window.TASK_FIGURE_SCOPES||Object.create(null);window.TASK_FIGURE_SCOPES["j96bcbc5878daad98"]=window.TASK_FIGURE_SCOPES["j96bcbc5878daad98"]||Object.create(null);window.TASK_FIGURE_SCOPES["j96bcbc5878daad98"]["drawVisualRepairN"]=window.TASK_PROVIDED_RENDERERS["provided_23baa19808cb0b0dce10e7f9"];
window.TASK_FIGURE_SCOPES=window.TASK_FIGURE_SCOPES||Object.create(null);window.TASK_FIGURE_SCOPES["j6278c08c9367bde2"]=window.TASK_FIGURE_SCOPES["j6278c08c9367bde2"]||Object.create(null);window.TASK_FIGURE_SCOPES["j6278c08c9367bde2"]["drawVisualRepairN"]=window.TASK_PROVIDED_RENDERERS["provided_23baa19808cb0b0dce10e7f9"];
window.TASK_FIGURE_SCOPES=window.TASK_FIGURE_SCOPES||Object.create(null);window.TASK_FIGURE_SCOPES["jecdc3bebd3f2fa4b"]=window.TASK_FIGURE_SCOPES["jecdc3bebd3f2fa4b"]||Object.create(null);window.TASK_FIGURE_SCOPES["jecdc3bebd3f2fa4b"]["drawVisualRepairN"]=window.TASK_PROVIDED_RENDERERS["provided_23baa19808cb0b0dce10e7f9"];
window.TASK_FIGURE_SCOPES=window.TASK_FIGURE_SCOPES||Object.create(null);window.TASK_FIGURE_SCOPES["j02cab2c70084ac2b"]=window.TASK_FIGURE_SCOPES["j02cab2c70084ac2b"]||Object.create(null);window.TASK_FIGURE_SCOPES["j02cab2c70084ac2b"]["drawVisualRepairN"]=window.TASK_PROVIDED_RENDERERS["provided_23baa19808cb0b0dce10e7f9"];
window.TASK_FIGURE_SCOPES=window.TASK_FIGURE_SCOPES||Object.create(null);window.TASK_FIGURE_SCOPES["j93265c32ceaf6711"]=window.TASK_FIGURE_SCOPES["j93265c32ceaf6711"]||Object.create(null);window.TASK_FIGURE_SCOPES["j93265c32ceaf6711"]["drawVisualRepairN"]=window.TASK_PROVIDED_RENDERERS["provided_23baa19808cb0b0dce10e7f9"];
window.TASK_RENDER_FIGURE=function(v,scopeKey){if(v==null)return null;if(typeof v==='string'){if(!v.trim())return null;if(/^\s*<(?:svg|table|div)\b/i.test(v))return v;try{v=JSON.parse(v);}catch{return v;}}if(v&&typeof v.svg==='string')return v.svg.trim()?v.svg:null;if(!v||!v.tool)return null;const asSvg=r=>typeof r==='string'?r:(r&&typeof r.svg==='string'?r.svg:'');const valid=r=>{const s=asSvg(r);return !!s&&/<svg\b/i.test(s)&&!/NaN|undefined|Infinity/.test(s)&&!/<script\b|<foreignObject\b|\son\w+\s*=/i.test(s);};let prior=null,thrown=null;if(window.TASK_FIGS&&window.TASK_FIGS[v.tool]){try{prior=window.TASK_FIGS[v.tool](v.tool,v.input||{});}catch(e){thrown=e;}if(valid(prior))return asSvg(prior);}const scoped=scopeKey&&window.TASK_FIGURE_SCOPES&&window.TASK_FIGURE_SCOPES[scopeKey]&&window.TASK_FIGURE_SCOPES[scopeKey][v.tool];if(typeof scoped==='function'){try{const r=scoped(v.tool,v.input||{});if(valid(r))return asSvg(r);}catch(e){if(!thrown)thrown=e;}}if(thrown)throw thrown;return prior==null?null:prior;};
(function(){const K="attach_b2b8a1641a";if(CALLS[K])return;CALLS[K]=1;

})();

})(REGISTER);
