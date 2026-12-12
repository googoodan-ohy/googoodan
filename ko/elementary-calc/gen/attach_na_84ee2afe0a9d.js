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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_84ee2afe0a9d";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j313cca7eb79b795d":"j313cca7eb79b795d","j16ee943cde4c9f14":"j16ee943cde4c9f14","j4eb0e5004dec02d8":"j4eb0e5004dec02d8","jda08917190f69e25":"jda08917190f69e25","jfae754123ad7b246":"jfae754123ad7b246","j52a294f02dd7e3eb":"j52a294f02dd7e3eb","jc34fae6b4c125652":"jc34fae6b4c125652","j383ed5d477a2e116":"j383ed5d477a2e116","j8482b0856df80bd0":"j8482b0856df80bd0","j89abef43258a06f1":"j89abef43258a06f1","jacec8960b3943ddf":"jacec8960b3943ddf","j9f73870651c53ac7":"j9f73870651c53ac7","j902ce955da139d3b":"j902ce955da139d3b","j3c04d78d92fb18b6":"j3c04d78d92fb18b6","j5f556f79bc7a50e3":"j5f556f79bc7a50e3","j8330dce807ed5095":"j8330dce807ed5095","j04cf13044f8fd024":"j04cf13044f8fd024","jd05b52903822c535":"jd05b52903822c535","j50808a2a9ca932a7":"j50808a2a9ca932a7","j1795ec3ad479f978":"j1795ec3ad479f978","jdcc1fce479b6cf7d":"jdcc1fce479b6cf7d","j1a25ce1819f9019d":"j1a25ce1819f9019d","je8927802255eb490":"je8927802255eb490","j4e15bfe4bb736622":"j4e15bfe4bb736622","j262b7c57a938b04b":"j262b7c57a938b04b","j2f81803c2bb0a1a5":"j2f81803c2bb0a1a5","j7e437d9a307b5b73":"j7e437d9a307b5b73","jfcafa432d9e1d1a1":"jfcafa432d9e1d1a1","j68986d851dbcbfcf":"j68986d851dbcbfcf","jf270022c30c6fbd5":"jf270022c30c6fbd5","jf2c7bf87e1a3e750":"jf2c7bf87e1a3e750","j67e0ed6ee47b9647":"j67e0ed6ee47b9647","j433b47a3e41d8955":"j433b47a3e41d8955","j88e801164254bb89":"j88e801164254bb89","jfc215f2503fcd928":"jfc215f2503fcd928","j7fca80bf96f9849b":"j7fca80bf96f9849b","j55a4cb8278657e1f":"j55a4cb8278657e1f","jb8aa63cd1bc8dace":"jb8aa63cd1bc8dace","jcf6c0c5f04cf55c5":"jcf6c0c5f04cf55c5","j2b7310ef8f1f80f1":"j2b7310ef8f1f80f1","jf798ec5894237ef5":"jf798ec5894237ef5","ja05ed9f0834995b1":"ja05ed9f0834995b1","je8e650c837f6e533":"je8e650c837f6e533","jff35820bcfa7ff15":"jff35820bcfa7ff15","j6af91ad9e71a0340":"j6af91ad9e71a0340","j5c2af064ebc12124":"j5c2af064ebc12124","j41dbeef23cc2a5ee":"j41dbeef23cc2a5ee","jc8c42d82ca56c1f8":"jc8c42d82ca56c1f8","j00a5dd636c567978":"j00a5dd636c567978","jc029267811831abe":"jc029267811831abe","jb4262a50dbd40461":"jb4262a50dbd40461","j3ba50aca7f2292fd":"j3ba50aca7f2292fd","j2ead2d3240d6bee5":"j2ead2d3240d6bee5","j67c533db2fd0dfa5":"j67c533db2fd0dfa5","j0ca30c5a3bf5412e":"j0ca30c5a3bf5412e","j72f2b541c30fc5b7":"j72f2b541c30fc5b7","jd26938a47f62abb5":"jd26938a47f62abb5","jd24d70128976a28a":"jd24d70128976a28a","jaff4641d9168ce7a":"jaff4641d9168ce7a","jc0c9a02b1a766934":"jc0c9a02b1a766934","je252238aa8bf9e4a":"je252238aa8bf9e4a","j1c9a10bfccc1d168":"j1c9a10bfccc1d168","j48f9fc8a93579b35":"j48f9fc8a93579b35","jfda33f19739cd335":"jfda33f19739cd335","jb0a7a258b69c1e18":"jb0a7a258b69c1e18","j48d9072bab18f2bc":"j48d9072bab18f2bc","jb9afbe51f6ced1d9":"jb9afbe51f6ced1d9","j565d181f93067e20":"j565d181f93067e20","jed91fdea76aca682":"jed91fdea76aca682","jd186b3a19823692c":"jd186b3a19823692c","j7848aee3dd18581a":"j7848aee3dd18581a","j8feb8e52f20a7a56":"j8feb8e52f20a7a56","j6e1a00799f18b1d1":"j6e1a00799f18b1d1","j2f75b27a4ec70772":"j2f75b27a4ec70772","j7847465e5dd434fe":"j7847465e5dd434fe","jab935f83f5d5da6d":"jab935f83f5d5da6d","je8f9b90f7103b5b1":"je8f9b90f7103b5b1","j3d61ac0b67eafb9d":"j3d61ac0b67eafb9d","j368fd89b266a8d60":"j368fd89b266a8d60","j049025b35e2e927a":"j049025b35e2e927a","jb929f5d91739eef1":"jb929f5d91739eef1","jc5e7a4d665a1c4cc":"jc5e7a4d665a1c4cc","j4488cb5d36ea619e":"j4488cb5d36ea619e","jc3188d9556ab893b":"jc3188d9556ab893b","j9b0be7ac0de9d890":"j9b0be7ac0de9d890","j33ca91420e8832f0":"j33ca91420e8832f0","jfb2c9929dd274509":"jfb2c9929dd274509","j8f40137aed00937b":"j8f40137aed00937b","j028f15515ad31772":"j028f15515ad31772","j96569acf5721b8b2":"j96569acf5721b8b2","j262a9d4088c40b99":"j262a9d4088c40b99","j6a3141f1a7d40bfa":"j6a3141f1a7d40bfa","jbc1ec2708d43f743":"jbc1ec2708d43f743","j67aed583fd8a9f70":"j67aed583fd8a9f70","j9e93f919232935e9":"j9e93f919232935e9","jbb16f3d051b6c33b":"jbb16f3d051b6c33b","j899ae9cc59d27c61":"j899ae9cc59d27c61","j0baa8feab5ff9e01":"j0baa8feab5ff9e01","jb062bbc7eecfd022":"jb062bbc7eecfd022","jda5916268b686199":"jda5916268b686199","jfc7cde174a3858a8":"jfc7cde174a3858a8","jd234bcf01dea4ae7":"jd234bcf01dea4ae7","j9244605d17016b5e":"j9244605d17016b5e"};const TYPES=[{"id":"j313cca7eb79b795d","lv":3},{"id":"j16ee943cde4c9f14","lv":4},{"id":"j4eb0e5004dec02d8","lv":4},{"id":"jda08917190f69e25","lv":4},{"id":"jfae754123ad7b246","lv":4},{"id":"j52a294f02dd7e3eb","lv":4},{"id":"jc34fae6b4c125652","lv":4},{"id":"j383ed5d477a2e116","lv":4},{"id":"j8482b0856df80bd0","lv":4},{"id":"j89abef43258a06f1","lv":2},{"id":"jacec8960b3943ddf","lv":4},{"id":"j9f73870651c53ac7","lv":4},{"id":"j902ce955da139d3b","lv":4},{"id":"j3c04d78d92fb18b6","lv":4},{"id":"j5f556f79bc7a50e3","lv":4},{"id":"j8330dce807ed5095","lv":4},{"id":"j04cf13044f8fd024","lv":3},{"id":"jd05b52903822c535","lv":3},{"id":"j50808a2a9ca932a7","lv":4},{"id":"j1795ec3ad479f978","lv":4},{"id":"jdcc1fce479b6cf7d","lv":4},{"id":"j1a25ce1819f9019d","lv":4},{"id":"je8927802255eb490","lv":4},{"id":"j4e15bfe4bb736622","lv":4},{"id":"j262b7c57a938b04b","lv":4},{"id":"j2f81803c2bb0a1a5","lv":4},{"id":"j7e437d9a307b5b73","lv":4},{"id":"jfcafa432d9e1d1a1","lv":4},{"id":"j68986d851dbcbfcf","lv":4},{"id":"jf270022c30c6fbd5","lv":4},{"id":"jf2c7bf87e1a3e750","lv":3},{"id":"j67e0ed6ee47b9647","lv":4},{"id":"j433b47a3e41d8955","lv":4},{"id":"j88e801164254bb89","lv":4},{"id":"jfc215f2503fcd928","lv":3},{"id":"j7fca80bf96f9849b","lv":4},{"id":"j55a4cb8278657e1f","lv":4},{"id":"jb8aa63cd1bc8dace","lv":4},{"id":"jcf6c0c5f04cf55c5","lv":4},{"id":"j2b7310ef8f1f80f1","lv":3},{"id":"jf798ec5894237ef5","lv":3},{"id":"ja05ed9f0834995b1","lv":4},{"id":"je8e650c837f6e533","lv":4},{"id":"jff35820bcfa7ff15","lv":3},{"id":"j6af91ad9e71a0340","lv":3},{"id":"j5c2af064ebc12124","lv":4},{"id":"j41dbeef23cc2a5ee","lv":4},{"id":"jc8c42d82ca56c1f8","lv":4},{"id":"j00a5dd636c567978","lv":3},{"id":"jc029267811831abe","lv":4},{"id":"jb4262a50dbd40461","lv":4},{"id":"j3ba50aca7f2292fd","lv":4},{"id":"j2ead2d3240d6bee5","lv":4},{"id":"j67c533db2fd0dfa5","lv":4},{"id":"j0ca30c5a3bf5412e","lv":2},{"id":"j72f2b541c30fc5b7","lv":3},{"id":"jd26938a47f62abb5","lv":4},{"id":"jd24d70128976a28a","lv":4},{"id":"jaff4641d9168ce7a","lv":3},{"id":"jc0c9a02b1a766934","lv":4},{"id":"je252238aa8bf9e4a","lv":1},{"id":"j1c9a10bfccc1d168","lv":1},{"id":"j48f9fc8a93579b35","lv":1},{"id":"jfda33f19739cd335","lv":1},{"id":"jb0a7a258b69c1e18","lv":1},{"id":"j48d9072bab18f2bc","lv":2},{"id":"jb9afbe51f6ced1d9","lv":1},{"id":"j565d181f93067e20","lv":2},{"id":"jed91fdea76aca682","lv":2},{"id":"jd186b3a19823692c","lv":2},{"id":"j7848aee3dd18581a","lv":1},{"id":"j8feb8e52f20a7a56","lv":2},{"id":"j6e1a00799f18b1d1","lv":3},{"id":"j2f75b27a4ec70772","lv":2},{"id":"j7847465e5dd434fe","lv":1},{"id":"jab935f83f5d5da6d","lv":2},{"id":"je8f9b90f7103b5b1","lv":1},{"id":"j3d61ac0b67eafb9d","lv":1},{"id":"j368fd89b266a8d60","lv":2},{"id":"j049025b35e2e927a","lv":3},{"id":"jb929f5d91739eef1","lv":3},{"id":"jc5e7a4d665a1c4cc","lv":3},{"id":"j4488cb5d36ea619e","lv":2},{"id":"jc3188d9556ab893b","lv":2},{"id":"j9b0be7ac0de9d890","lv":2},{"id":"j33ca91420e8832f0","lv":3},{"id":"jfb2c9929dd274509","lv":2},{"id":"j8f40137aed00937b","lv":3},{"id":"j028f15515ad31772","lv":3},{"id":"j96569acf5721b8b2","lv":3},{"id":"j262a9d4088c40b99","lv":3},{"id":"j6a3141f1a7d40bfa","lv":3},{"id":"jbc1ec2708d43f743","lv":3},{"id":"j67aed583fd8a9f70","lv":3},{"id":"j9e93f919232935e9","lv":3},{"id":"jbb16f3d051b6c33b","lv":3},{"id":"j899ae9cc59d27c61","lv":2},{"id":"j0baa8feab5ff9e01","lv":2},{"id":"jb062bbc7eecfd022","lv":3},{"id":"jda5916268b686199","lv":3},{"id":"jfc7cde174a3858a8","lv":4},{"id":"jd234bcf01dea4ae7","lv":4},{"id":"j9244605d17016b5e","lv":4}];
REGISTER({unit:"52-04-02",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
