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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_1f816b5f4c74";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j541ba67ce6686d80":"j541ba67ce6686d80","j578286655ae27278":"j578286655ae27278","jfc3020f9e9d508b2":"jfc3020f9e9d508b2","j0fe05cf5521c8e0a":"j0fe05cf5521c8e0a","j7fe685eb94bec0fa":"j7fe685eb94bec0fa","j7d94855ae271b325":"j7d94855ae271b325","j5545a083b1d9255f":"j5545a083b1d9255f","j6d66fd778a4dc795":"j6d66fd778a4dc795","j60a972991c7f8126":"j60a972991c7f8126","j3e5f96f465f8abe9":"j3e5f96f465f8abe9","j03cff6c2c35a6313":"j03cff6c2c35a6313","je8a1526b3a74323e":"je8a1526b3a74323e","j22b7848c8fb10f26":"j22b7848c8fb10f26","j57f2e1fb5c3c99cd":"j57f2e1fb5c3c99cd","jcf339fd87f6f2ecd":"jcf339fd87f6f2ecd","jb0f999215724d328":"jb0f999215724d328","jd89469eff729b6f5":"jd89469eff729b6f5","jd15d7bc395093bf2":"jd15d7bc395093bf2","je94d04f0ef308292":"je94d04f0ef308292","jf6d7a617e6418f9d":"jf6d7a617e6418f9d","jb4f316a4e7c27084":"jb4f316a4e7c27084","jc839532353cb9ee4":"jc839532353cb9ee4","j36858af5c47ba551":"j36858af5c47ba551","jfe2e566bb0c01cf1":"jfe2e566bb0c01cf1","j6c5f0ad73554f35b":"j6c5f0ad73554f35b","j81b972f1fe8c4a18":"j81b972f1fe8c4a18","jbe4585d2c1bd2840":"jbe4585d2c1bd2840","jc1e48548bf36f530":"jc1e48548bf36f530","j3ea568c83e5faab1":"j3ea568c83e5faab1","jf1b7fdaee379c298":"jf1b7fdaee379c298","j111fdbc53df9b9b6":"j111fdbc53df9b9b6","j8542bf5dcc6a829a":"j8542bf5dcc6a829a","j711e1f39f088f45c":"j711e1f39f088f45c","j23f47dfaf69b4ed5":"j23f47dfaf69b4ed5","j559f28b0995477c9":"j559f28b0995477c9","j2f91999bfbb83bc1":"j2f91999bfbb83bc1","jaa664a523bbda4df":"jaa664a523bbda4df","j31b868d78d7b3d40":"j31b868d78d7b3d40","j7c3daef920f43efd":"j7c3daef920f43efd","j040ba9991e11ccc0":"j040ba9991e11ccc0","j72fe352f842159d3":"j72fe352f842159d3","jb32e220faf17439d":"jb32e220faf17439d","j70f5e5b06d30ae01":"j70f5e5b06d30ae01","j534877b7820e83f3":"j534877b7820e83f3","j2e3dabf95c5f3d70":"j2e3dabf95c5f3d70","jc178c7708b8c0da0":"jc178c7708b8c0da0","j5f03c30e9dae8cd4":"j5f03c30e9dae8cd4","jff32041292381e94":"jff32041292381e94","j490212f1b967ee6e":"j490212f1b967ee6e","j3f634d3a0cfd7591":"j3f634d3a0cfd7591","j3cf35dd86939056f":"j3cf35dd86939056f","jd9b9f652385b30ef":"jd9b9f652385b30ef","j04bb06ca741217d7":"j04bb06ca741217d7","jf0a0c8443464944a":"jf0a0c8443464944a","jac99d6d7cc0eb71a":"jac99d6d7cc0eb71a","j5dd7ed36cb389e4a":"j5dd7ed36cb389e4a","j9946a36b74d66311":"j9946a36b74d66311","j793f6ca7eeaefd8f":"j793f6ca7eeaefd8f","jc51c77ebdeffdab1":"jc51c77ebdeffdab1","j9f3b44ed897763a7":"j9f3b44ed897763a7","j4dd4f2ca54d9e4f8":"j4dd4f2ca54d9e4f8","j85f0cc440ccabe24":"j85f0cc440ccabe24","jf3eb2f4421313294":"jf3eb2f4421313294","j3862fba5227f6755":"j3862fba5227f6755","j6598300066aa5d64":"j6598300066aa5d64","j67b55bbcfa5af378":"j67b55bbcfa5af378","j7f151267acb0959a":"j7f151267acb0959a","j290de519ca1ae888":"j290de519ca1ae888","j60f99db479fa068d":"j60f99db479fa068d","j294792617fa77f97":"j294792617fa77f97","jad85fefcbd22a6e2":"jad85fefcbd22a6e2","j23c82ce97d02994b":"j23c82ce97d02994b","jf96acdd5e7fb650f":"jf96acdd5e7fb650f","j76a4272de9ee5291":"j76a4272de9ee5291","je4f91a61b47f640c":"je4f91a61b47f640c","jda3e4f4ea5d0e27a":"jda3e4f4ea5d0e27a","jc2698e779dc6564a":"jc2698e779dc6564a","jc0137938ad95f9ae":"jc0137938ad95f9ae","jc849139f0c1c1415":"jc849139f0c1c1415","je6827de4f4d20b51":"je6827de4f4d20b51","jf280fb7ffa4fb132":"jf280fb7ffa4fb132","j5d44c45938f7b3c8":"j5d44c45938f7b3c8","jf1ed216052a55adb":"jf1ed216052a55adb","j0f88c1a34aaf38fa":"j0f88c1a34aaf38fa","j3da99eebe72cdf25":"j3da99eebe72cdf25","j9070f17802331632":"j9070f17802331632","j320246a2fe54f1f8":"j320246a2fe54f1f8","jfc8dc8ae680fd8d1":"jfc8dc8ae680fd8d1","j1f8fbab2a6927e57":"j1f8fbab2a6927e57","j7fbbab204a0a0825":"j7fbbab204a0a0825","jae27b824fb829c6d":"jae27b824fb829c6d","j537ce64dd9d8fefe":"j537ce64dd9d8fefe","j10e0d32be0453f94":"j10e0d32be0453f94","j9518a6e11fbb0651":"j9518a6e11fbb0651","j03fb8e39f4ecb434":"j03fb8e39f4ecb434","j77293134e707c0ae":"j77293134e707c0ae","j1f8dfef606b95701":"j1f8dfef606b95701","j470884e453721df0":"j470884e453721df0","jaaa10e512879a7a8":"jaaa10e512879a7a8","j341bc3c57e6e4a57":"j341bc3c57e6e4a57","j8b93c3e677929483":"j8b93c3e677929483","je74fd88ae04ffbb4":"je74fd88ae04ffbb4","ja2aaaeb31500e356":"ja2aaaeb31500e356","j5249c619c75fa255":"j5249c619c75fa255","jd3ae8b74c4e568db":"jd3ae8b74c4e568db","jf6ec62d93a7c92b7":"jf6ec62d93a7c92b7","j2493ccdc72a810e2":"j2493ccdc72a810e2","j66eec52e6a433fda":"j66eec52e6a433fda","j0ed01263dfa862bf":"j0ed01263dfa862bf","j28d9a394234f324f":"j28d9a394234f324f","j1ff7099823953269":"j1ff7099823953269","jccd1dcbf96802453":"jccd1dcbf96802453"};const TYPES=[{"id":"j541ba67ce6686d80","lv":1},{"id":"j578286655ae27278","lv":1},{"id":"jfc3020f9e9d508b2","lv":1},{"id":"j0fe05cf5521c8e0a","lv":1},{"id":"j7fe685eb94bec0fa","lv":1},{"id":"j7d94855ae271b325","lv":1},{"id":"j5545a083b1d9255f","lv":4},{"id":"j6d66fd778a4dc795","lv":4},{"id":"j60a972991c7f8126","lv":4},{"id":"j3e5f96f465f8abe9","lv":1},{"id":"j03cff6c2c35a6313","lv":2},{"id":"je8a1526b3a74323e","lv":3},{"id":"j22b7848c8fb10f26","lv":3},{"id":"j57f2e1fb5c3c99cd","lv":4},{"id":"jcf339fd87f6f2ecd","lv":4},{"id":"jb0f999215724d328","lv":4},{"id":"jd89469eff729b6f5","lv":2},{"id":"jd15d7bc395093bf2","lv":4},{"id":"je94d04f0ef308292","lv":3},{"id":"jf6d7a617e6418f9d","lv":3},{"id":"jb4f316a4e7c27084","lv":3},{"id":"jc839532353cb9ee4","lv":4},{"id":"j36858af5c47ba551","lv":3},{"id":"jfe2e566bb0c01cf1","lv":4},{"id":"j6c5f0ad73554f35b","lv":3},{"id":"j81b972f1fe8c4a18","lv":3},{"id":"jbe4585d2c1bd2840","lv":4},{"id":"jc1e48548bf36f530","lv":4},{"id":"j3ea568c83e5faab1","lv":3},{"id":"jf1b7fdaee379c298","lv":3},{"id":"j111fdbc53df9b9b6","lv":3},{"id":"j8542bf5dcc6a829a","lv":3},{"id":"j711e1f39f088f45c","lv":4},{"id":"j23f47dfaf69b4ed5","lv":4},{"id":"j559f28b0995477c9","lv":4},{"id":"j2f91999bfbb83bc1","lv":3},{"id":"jaa664a523bbda4df","lv":2},{"id":"j31b868d78d7b3d40","lv":2},{"id":"j7c3daef920f43efd","lv":1},{"id":"j040ba9991e11ccc0","lv":3},{"id":"j72fe352f842159d3","lv":3},{"id":"jb32e220faf17439d","lv":1},{"id":"j70f5e5b06d30ae01","lv":3},{"id":"j534877b7820e83f3","lv":3},{"id":"j2e3dabf95c5f3d70","lv":4},{"id":"jc178c7708b8c0da0","lv":3},{"id":"j5f03c30e9dae8cd4","lv":3},{"id":"jff32041292381e94","lv":3},{"id":"j490212f1b967ee6e","lv":1},{"id":"j3f634d3a0cfd7591","lv":1},{"id":"j3cf35dd86939056f","lv":2},{"id":"jd9b9f652385b30ef","lv":2},{"id":"j04bb06ca741217d7","lv":4},{"id":"jf0a0c8443464944a","lv":3},{"id":"jac99d6d7cc0eb71a","lv":4},{"id":"j5dd7ed36cb389e4a","lv":3},{"id":"j9946a36b74d66311","lv":4},{"id":"j793f6ca7eeaefd8f","lv":3},{"id":"jc51c77ebdeffdab1","lv":4},{"id":"j9f3b44ed897763a7","lv":3},{"id":"j4dd4f2ca54d9e4f8","lv":4},{"id":"j85f0cc440ccabe24","lv":2},{"id":"jf3eb2f4421313294","lv":2},{"id":"j3862fba5227f6755","lv":3},{"id":"j6598300066aa5d64","lv":3},{"id":"j67b55bbcfa5af378","lv":2},{"id":"j7f151267acb0959a","lv":4},{"id":"j290de519ca1ae888","lv":3},{"id":"j60f99db479fa068d","lv":4},{"id":"j294792617fa77f97","lv":4},{"id":"jad85fefcbd22a6e2","lv":4},{"id":"j23c82ce97d02994b","lv":4},{"id":"jf96acdd5e7fb650f","lv":4},{"id":"j76a4272de9ee5291","lv":3},{"id":"je4f91a61b47f640c","lv":3},{"id":"jda3e4f4ea5d0e27a","lv":4},{"id":"jc2698e779dc6564a","lv":3},{"id":"jc0137938ad95f9ae","lv":3},{"id":"jc849139f0c1c1415","lv":4},{"id":"je6827de4f4d20b51","lv":4},{"id":"jf280fb7ffa4fb132","lv":3},{"id":"j5d44c45938f7b3c8","lv":2},{"id":"jf1ed216052a55adb","lv":1},{"id":"j0f88c1a34aaf38fa","lv":3},{"id":"j3da99eebe72cdf25","lv":2},{"id":"j9070f17802331632","lv":2},{"id":"j320246a2fe54f1f8","lv":3},{"id":"jfc8dc8ae680fd8d1","lv":3},{"id":"j1f8fbab2a6927e57","lv":3},{"id":"j7fbbab204a0a0825","lv":3},{"id":"jae27b824fb829c6d","lv":4},{"id":"j537ce64dd9d8fefe","lv":4},{"id":"j10e0d32be0453f94","lv":3},{"id":"j9518a6e11fbb0651","lv":2},{"id":"j03fb8e39f4ecb434","lv":1},{"id":"j77293134e707c0ae","lv":1},{"id":"j1f8dfef606b95701","lv":1},{"id":"j470884e453721df0","lv":1},{"id":"jaaa10e512879a7a8","lv":4},{"id":"j341bc3c57e6e4a57","lv":3},{"id":"j8b93c3e677929483","lv":4},{"id":"je74fd88ae04ffbb4","lv":4},{"id":"ja2aaaeb31500e356","lv":4},{"id":"j5249c619c75fa255","lv":4},{"id":"jd3ae8b74c4e568db","lv":4},{"id":"jf6ec62d93a7c92b7","lv":3},{"id":"j2493ccdc72a810e2","lv":2},{"id":"j66eec52e6a433fda","lv":3},{"id":"j0ed01263dfa862bf","lv":4},{"id":"j28d9a394234f324f","lv":4},{"id":"j1ff7099823953269","lv":4},{"id":"jccd1dcbf96802453","lv":4}];
REGISTER({unit:"52-05-02",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');if(String(t)==="j3f634d3a0cfd7591"){const items=x.figure?.input?.items||[],ix=items.findIndex(v=>v.style==="ok");if(ix>=0){x.a=ix+1;x.e=`\uACA8\uB0E5\uB3C4\uB294 \uBCF4\uC774\uB294 \uBAA8\uC11C\uB9AC 9\uAC1C\uB97C \uC2E4\uC120\uC73C\uB85C, \uBCF4\uC774\uC9C0 \uC54A\uB294 \uBAA8\uC11C\uB9AC 3\uAC1C\uB97C \uC810\uC120\uC73C\uB85C \uADF8\uB9BD\uB2C8\uB2E4.\\n\uBCF4\uC774\uB294 \uBAA8\uC11C\uB9AC\uB294 \uC2E4\uC120, \uBCF4\uC774\uC9C0 \uC54A\uB294 \uBAA8\uC11C\uB9AC\uB294 \uC810\uC120\uC73C\uB85C \uBC14\uB974\uAC8C \uADF8\uB9B0 \uAC83\uC740 ${String.fromCharCode(9311+ix+1)}\uC785\uB2C8\uB2E4.`;}}return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
