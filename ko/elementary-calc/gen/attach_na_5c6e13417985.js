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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_5c6e13417985";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j0e13584aeb4a3186":"j0e13584aeb4a3186","j1a53592790b0d2e5":"j1a53592790b0d2e5","j97d30f670f0c9999":"j97d30f670f0c9999","jc1c600ba6296bdce":"jc1c600ba6296bdce","j2adff637f82ccdb5":"j2adff637f82ccdb5","jaac3f9d67e5eda04":"jaac3f9d67e5eda04","ja07cc7598b67d32a":"ja07cc7598b67d32a","j674b34b24145414f":"j674b34b24145414f","jfba9c20fc3ff0424":"jfba9c20fc3ff0424","ja82e34238dc0736a":"ja82e34238dc0736a","j3d6e0d7535ceadae":"j3d6e0d7535ceadae","j26ebb8d2219fa561":"j26ebb8d2219fa561","jf4a8d54f7a5c854c":"jf4a8d54f7a5c854c","jac08e8d469cddc83":"jac08e8d469cddc83","j73bfeb689a52aef3":"j73bfeb689a52aef3","jacf87b951b03c63c":"jacf87b951b03c63c","jb5ab1a4c268428b4":"jb5ab1a4c268428b4","jc63662db18892436":"jc63662db18892436","j3a5df7764b3245ee":"j3a5df7764b3245ee","j006d4aca7d666080":"j006d4aca7d666080","ja52140c888d71c65":"ja52140c888d71c65","j76ba1d4d8b1f2c8c":"j76ba1d4d8b1f2c8c","j6c8de35706256641":"j6c8de35706256641","j8645681e0291c98b":"j8645681e0291c98b","jba5057ef05a1bcf0":"jba5057ef05a1bcf0","ja48bbe7ba5a5d3f0":"ja48bbe7ba5a5d3f0","j872a96adebc571e7":"j872a96adebc571e7","j2c910c0681b80195":"j2c910c0681b80195","jeb3f27c0ee6add3c":"jeb3f27c0ee6add3c","j3f0958cf709a9474":"j3f0958cf709a9474","jfdab0bba284d46a4":"jfdab0bba284d46a4","j94ef404b872d4971":"j94ef404b872d4971","j8c34532132410e20":"j8c34532132410e20","j2fdaf8b63cff228b":"j2fdaf8b63cff228b","j890fe1909627aa46":"j890fe1909627aa46","j0922e98147c5053d":"j0922e98147c5053d","jde32e8bb128fc8f6":"jde32e8bb128fc8f6","ja63b2f40325fd9a0":"ja63b2f40325fd9a0","j93273960d7e9d001":"j93273960d7e9d001","jd22f497e4e0c965e":"jd22f497e4e0c965e","j8c70b8b2b763587a":"j8c70b8b2b763587a","jc1f1238583cdf48e":"jc1f1238583cdf48e","jc6f4773c7707589e":"jc6f4773c7707589e","j0f3802a280ff01d1":"j0f3802a280ff01d1","j4b0e19d95dc2b6f4":"j4b0e19d95dc2b6f4","j560016fd888cbdf0":"j560016fd888cbdf0","j4bcdbc75f3fc2b4b":"j4bcdbc75f3fc2b4b","j9633d32f7691714b":"j9633d32f7691714b","ja18b101d43c5edb5":"ja18b101d43c5edb5","j466e10cd94a29f33":"j466e10cd94a29f33","j8f1f90034e3848fa":"j8f1f90034e3848fa","j2fdf961388140226":"j2fdf961388140226","jbb007a79fc260e1f":"jbb007a79fc260e1f","ja276cfd0778cb186":"ja276cfd0778cb186","j04cab1a6e8b37583":"j04cab1a6e8b37583","j7b4070fd439127bb":"j7b4070fd439127bb","jcd96aa9520dedbb8":"jcd96aa9520dedbb8","jb2cac733311841bd":"jb2cac733311841bd","jf8348311639b3d08":"jf8348311639b3d08","j6f49aa9de8a722f7":"j6f49aa9de8a722f7","jf9ca4284ce6aaff3":"jf9ca4284ce6aaff3","j236bede3269c8917":"j236bede3269c8917","j438dabc575538bc3":"j438dabc575538bc3","j4c703f1542abf7ce":"j4c703f1542abf7ce","j4062e95fd47d6049":"j4062e95fd47d6049","j68979206beecb672":"j68979206beecb672","j3256cf5f3a49e86e":"j3256cf5f3a49e86e","jb0093dae82d05579":"jb0093dae82d05579","j15ed4b11c97cb8dc":"j15ed4b11c97cb8dc","jdd2f7652da310d88":"jdd2f7652da310d88","j20a2d65cb73f27c1":"j20a2d65cb73f27c1","jdc1f234e3ff0e91b":"jdc1f234e3ff0e91b","j319732024df7413f":"j319732024df7413f","je3418454be9e9021":"je3418454be9e9021","j6b2ac8cd6b18b030":"j6b2ac8cd6b18b030","j3a58d120a3b9e5d0":"j3a58d120a3b9e5d0","j1e5097fb3b8153a6":"j1e5097fb3b8153a6","jdb4fdc0756b1845e":"jdb4fdc0756b1845e","j089e8c08689f2c1f":"j089e8c08689f2c1f","jc5a8acb3743037a6":"jc5a8acb3743037a6","jb0688062581c4117":"jb0688062581c4117","jb6d48e05dcdb6384":"jb6d48e05dcdb6384","jae27d2b674ab1e48":"jae27d2b674ab1e48","j47c1f0a0027f087d":"j47c1f0a0027f087d","j252cedbe80803ae4":"j252cedbe80803ae4","j3b863f0077d108f9":"j3b863f0077d108f9","jfb1b7fa762381cd4":"jfb1b7fa762381cd4","j6d48635a0a7b9e1b":"j6d48635a0a7b9e1b","j86e34be41e9f4712":"j86e34be41e9f4712","j0b88f668b8b9a33d":"j0b88f668b8b9a33d","ja8bc97e9e3762a3b":"ja8bc97e9e3762a3b","jfdc43280444990b0":"jfdc43280444990b0","je45c66fce9e01172":"je45c66fce9e01172","jaa8b69c557f26c22":"jaa8b69c557f26c22","j3ee24834392233e4":"j3ee24834392233e4","j6d925a699cf02fa3":"j6d925a699cf02fa3","jfca8a1d32eae7151":"jfca8a1d32eae7151","j54bfa7e6f0bb7e81":"j54bfa7e6f0bb7e81","j155ba33566acb21d":"j155ba33566acb21d","j0e83ef2856aec716":"j0e83ef2856aec716","j685d05bb142ee3c4":"j685d05bb142ee3c4","j2ca16ec0f16138fb":"j2ca16ec0f16138fb","jef14c1f01e65adb1":"jef14c1f01e65adb1","j29234fc93c4938fe":"j29234fc93c4938fe","je0f468032f206958":"je0f468032f206958","j7a48a991ef8955f7":"j7a48a991ef8955f7","jfe26dc5c9eece102":"jfe26dc5c9eece102","j6b33a5c937dc33a7":"j6b33a5c937dc33a7","jf505a77aa48a4e90":"jf505a77aa48a4e90","jc0d9ef733cdf472a":"jc0d9ef733cdf472a","j0fdddca170c2c485":"j0fdddca170c2c485","j709a48dff23d5a6e":"j709a48dff23d5a6e","jfda9f8edebd6015b":"jfda9f8edebd6015b","jf21d25521cf8415a":"jf21d25521cf8415a","jffb7409c33b43891":"jffb7409c33b43891","jfc0f978cc3f9cf68":"jfc0f978cc3f9cf68","j0df215cf4228c634":"j0df215cf4228c634","j2da729e802cff396":"j2da729e802cff396","ja2b474890d492650":"ja2b474890d492650","j2c9e9819aecb5919":"j2c9e9819aecb5919","j4c361ec40b171b61":"j4c361ec40b171b61","j90216b4c3dafaec2":"j90216b4c3dafaec2","jcf5b855634d5b94f":"jcf5b855634d5b94f","j66621370995d7743":"j66621370995d7743","je28febe17218e709":"je28febe17218e709","j59475c7f7ede3fcd":"j59475c7f7ede3fcd","j44e673ab98c899c5":"j44e673ab98c899c5","jbc199f2b09f91dd4":"jbc199f2b09f91dd4","j1f21812c6f74dadf":"j1f21812c6f74dadf","j169cbd4550bc6512":"j169cbd4550bc6512","jfee4e3250279e1dd":"jfee4e3250279e1dd","jad1c5d3dd6f3d9bd":"jad1c5d3dd6f3d9bd","j01db0ced62408ca7":"j01db0ced62408ca7","jb7025a94c12d74b7":"jb7025a94c12d74b7","j6ef63dcb82cb8249":"j6ef63dcb82cb8249","j608b8961cc636253":"j608b8961cc636253","j350adfcc82e836e7":"j350adfcc82e836e7","j3ca1e2315751d162":"j3ca1e2315751d162","j980959262659d90f":"j980959262659d90f","jbbcdfd6654a98a20":"jbbcdfd6654a98a20","j751b65f496c95dda":"j751b65f496c95dda","j2ed3417c4d23def5":"j2ed3417c4d23def5","j50ca8df5e7f731f1":"j50ca8df5e7f731f1","jdd9a02a81dfd0ac8":"jdd9a02a81dfd0ac8","ja1365fabff496440":"ja1365fabff496440","j5ba371a63bd969d7":"j5ba371a63bd969d7","j1f78a158a27b0db6":"j1f78a158a27b0db6","jc86fee8a50b47aad":"jc86fee8a50b47aad","j463549c123d2a19a":"j463549c123d2a19a","j903c2704ed233999":"j903c2704ed233999","j88887c7e6247aeb9":"j88887c7e6247aeb9","jc896b36c4bcbe5f5":"jc896b36c4bcbe5f5","j12fdfb9b84672671":"j12fdfb9b84672671","j3b44b199debd5305":"j3b44b199debd5305","j7183f24a0e08b240":"j7183f24a0e08b240","j5b8c4b9f579acc6e":"j5b8c4b9f579acc6e","j23604899cc8ef6d3":"j23604899cc8ef6d3","jb385f803a4c4f9d2":"jb385f803a4c4f9d2","j0885c0aa9660490c":"j0885c0aa9660490c","jc1415e359a234ae6":"jc1415e359a234ae6","j67d5a6085c2df78d":"j67d5a6085c2df78d","jff195fa94d87577a":"jff195fa94d87577a","j5745981cab0358cc":"j5745981cab0358cc","j69dbaa058ea71dfc":"j69dbaa058ea71dfc","j63e993dc33562954":"j63e993dc33562954","j4951a7d6f81e8af1":"j4951a7d6f81e8af1","j7d90ce0eceeb7323":"j7d90ce0eceeb7323","j3e3b7d22ee41a584":"j3e3b7d22ee41a584","j379b00d82cf4d199":"j379b00d82cf4d199","j25ed525071a90ae7":"j25ed525071a90ae7","j5d89b238ece79100":"j5d89b238ece79100","j9464cd8371b12b0f":"j9464cd8371b12b0f","j301e977723070205":"j301e977723070205","j0d9c4fbd8b3d5a5f":"j0d9c4fbd8b3d5a5f","j73b0fe9043f2a13f":"j73b0fe9043f2a13f","j45c95fb1032d46d1":"j45c95fb1032d46d1","j2f57cecae31e49d9":"j2f57cecae31e49d9","j122847091810e175":"j122847091810e175","jb46bcb0e422f5ef9":"jb46bcb0e422f5ef9","jd178cb29e0bf6818":"jd178cb29e0bf6818","j9eb07586188b3dc8":"j9eb07586188b3dc8","jf2bd020dbe6a337b":"jf2bd020dbe6a337b","jdeb3b28e4acc448c":"jdeb3b28e4acc448c","jf5a8e6f4a987a3e1":"jf5a8e6f4a987a3e1","j343e7d1475e69db9":"j343e7d1475e69db9","jd6c1225988d1fcdb":"jd6c1225988d1fcdb","j22f7a8d6e02e71fa":"j22f7a8d6e02e71fa","j33bca66f56751215":"j33bca66f56751215","j93e6564feeca9f54":"j93e6564feeca9f54","j271d9574df64331e":"j271d9574df64331e","j492e9edb52228027":"j492e9edb52228027","j93caf7dda6d1fa02":"j93caf7dda6d1fa02","jf76510e467e885ac":"jf76510e467e885ac","j1cd0d81e7ef35201":"j1cd0d81e7ef35201","jb7efd23ff6faecc4":"jb7efd23ff6faecc4","jcf2452f267b290b1":"jcf2452f267b290b1","j926e87b0db21002b":"j926e87b0db21002b","j6dd210432f4c82d1":"j6dd210432f4c82d1","j196b727e681ae476":"j196b727e681ae476","ja7ea826af2aba44c":"ja7ea826af2aba44c","j2cb0a0c03ccfd901":"j2cb0a0c03ccfd901","j5cbed09156c643b4":"j5cbed09156c643b4","j324b106981c4a198":"j324b106981c4a198","j5406e3d9fcd4b6b2":"j5406e3d9fcd4b6b2","j5a6d15a6f8f98e3c":"j5a6d15a6f8f98e3c","j387cbd2447f9f409":"j387cbd2447f9f409","j6c60f21fd9f77d35":"j6c60f21fd9f77d35","jfc3c35623160a3c8":"jfc3c35623160a3c8","j78aae0e04be42cac":"j78aae0e04be42cac","j4bc2acdc7220f7b7":"j4bc2acdc7220f7b7","j8b65c729031b5b12":"j8b65c729031b5b12","j78a5e9b18d6dc5e9":"j78a5e9b18d6dc5e9","j55e4f7ceb77d01c4":"j55e4f7ceb77d01c4","jd3147e3220af4ed7":"jd3147e3220af4ed7","j6787ce49be6aa5f2":"j6787ce49be6aa5f2","j64bd080c1be30388":"j64bd080c1be30388","j7c7f81a4b64bc078":"j7c7f81a4b64bc078","j7bfd20f6b013313c":"j7bfd20f6b013313c","j00dd42e328664d19":"j00dd42e328664d19","j15e3bdcf99db57a7":"j15e3bdcf99db57a7","j8adb8df9434f0967":"j8adb8df9434f0967","jb4f48d8b067b822d":"jb4f48d8b067b822d","jfbc9df4e469c81a1":"jfbc9df4e469c81a1","j150ce5fe375298f4":"j150ce5fe375298f4","j4a4cb1a6d21b280d":"j4a4cb1a6d21b280d"};const TYPES=[{"id":"j0e13584aeb4a3186","lv":2},{"id":"j1a53592790b0d2e5","lv":3},{"id":"j97d30f670f0c9999","lv":1},{"id":"jc1c600ba6296bdce","lv":1},{"id":"j2adff637f82ccdb5","lv":3},{"id":"jaac3f9d67e5eda04","lv":1},{"id":"ja07cc7598b67d32a","lv":1},{"id":"j674b34b24145414f","lv":3},{"id":"jfba9c20fc3ff0424","lv":4},{"id":"ja82e34238dc0736a","lv":4},{"id":"j3d6e0d7535ceadae","lv":2},{"id":"j26ebb8d2219fa561","lv":2},{"id":"jf4a8d54f7a5c854c","lv":2},{"id":"jac08e8d469cddc83","lv":3},{"id":"j73bfeb689a52aef3","lv":3},{"id":"jacf87b951b03c63c","lv":3},{"id":"jb5ab1a4c268428b4","lv":3},{"id":"jc63662db18892436","lv":3},{"id":"j3a5df7764b3245ee","lv":3},{"id":"j006d4aca7d666080","lv":3},{"id":"ja52140c888d71c65","lv":1},{"id":"j76ba1d4d8b1f2c8c","lv":1},{"id":"j6c8de35706256641","lv":4},{"id":"j8645681e0291c98b","lv":4},{"id":"jba5057ef05a1bcf0","lv":2},{"id":"ja48bbe7ba5a5d3f0","lv":1},{"id":"j872a96adebc571e7","lv":3},{"id":"j2c910c0681b80195","lv":1},{"id":"jeb3f27c0ee6add3c","lv":3},{"id":"j3f0958cf709a9474","lv":4},{"id":"jfdab0bba284d46a4","lv":4},{"id":"j94ef404b872d4971","lv":4},{"id":"j8c34532132410e20","lv":4},{"id":"j2fdaf8b63cff228b","lv":2},{"id":"j890fe1909627aa46","lv":3},{"id":"j0922e98147c5053d","lv":2},{"id":"jde32e8bb128fc8f6","lv":3},{"id":"ja63b2f40325fd9a0","lv":3},{"id":"j93273960d7e9d001","lv":2},{"id":"jd22f497e4e0c965e","lv":2},{"id":"j8c70b8b2b763587a","lv":3},{"id":"jc1f1238583cdf48e","lv":4},{"id":"jc6f4773c7707589e","lv":1},{"id":"j0f3802a280ff01d1","lv":1},{"id":"j4b0e19d95dc2b6f4","lv":2},{"id":"j560016fd888cbdf0","lv":2},{"id":"j4bcdbc75f3fc2b4b","lv":3},{"id":"j9633d32f7691714b","lv":2},{"id":"ja18b101d43c5edb5","lv":3},{"id":"j466e10cd94a29f33","lv":4},{"id":"j8f1f90034e3848fa","lv":3},{"id":"j2fdf961388140226","lv":4},{"id":"jbb007a79fc260e1f","lv":4},{"id":"ja276cfd0778cb186","lv":3},{"id":"j04cab1a6e8b37583","lv":3},{"id":"j7b4070fd439127bb","lv":3},{"id":"jcd96aa9520dedbb8","lv":3},{"id":"jb2cac733311841bd","lv":3},{"id":"jf8348311639b3d08","lv":1},{"id":"j6f49aa9de8a722f7","lv":1},{"id":"jf9ca4284ce6aaff3","lv":1},{"id":"j236bede3269c8917","lv":2},{"id":"j438dabc575538bc3","lv":2},{"id":"j4c703f1542abf7ce","lv":2},{"id":"j4062e95fd47d6049","lv":2},{"id":"j68979206beecb672","lv":2},{"id":"j3256cf5f3a49e86e","lv":4},{"id":"jb0093dae82d05579","lv":3},{"id":"j15ed4b11c97cb8dc","lv":2},{"id":"jdd2f7652da310d88","lv":2},{"id":"j20a2d65cb73f27c1","lv":4},{"id":"jdc1f234e3ff0e91b","lv":4},{"id":"j319732024df7413f","lv":3},{"id":"je3418454be9e9021","lv":3},{"id":"j6b2ac8cd6b18b030","lv":3},{"id":"j3a58d120a3b9e5d0","lv":3},{"id":"j1e5097fb3b8153a6","lv":3},{"id":"jdb4fdc0756b1845e","lv":4},{"id":"j089e8c08689f2c1f","lv":4},{"id":"jc5a8acb3743037a6","lv":3},{"id":"jb0688062581c4117","lv":3},{"id":"jb6d48e05dcdb6384","lv":4},{"id":"jae27d2b674ab1e48","lv":4},{"id":"j47c1f0a0027f087d","lv":4},{"id":"j252cedbe80803ae4","lv":4},{"id":"j3b863f0077d108f9","lv":4},{"id":"jfb1b7fa762381cd4","lv":3},{"id":"j6d48635a0a7b9e1b","lv":4},{"id":"j86e34be41e9f4712","lv":3},{"id":"j0b88f668b8b9a33d","lv":3},{"id":"ja8bc97e9e3762a3b","lv":3},{"id":"jfdc43280444990b0","lv":3},{"id":"je45c66fce9e01172","lv":3},{"id":"jaa8b69c557f26c22","lv":3},{"id":"j3ee24834392233e4","lv":2},{"id":"j6d925a699cf02fa3","lv":4},{"id":"jfca8a1d32eae7151","lv":3},{"id":"j54bfa7e6f0bb7e81","lv":3},{"id":"j155ba33566acb21d","lv":2},{"id":"j0e83ef2856aec716","lv":1},{"id":"j685d05bb142ee3c4","lv":3},{"id":"j2ca16ec0f16138fb","lv":3},{"id":"jef14c1f01e65adb1","lv":3},{"id":"j29234fc93c4938fe","lv":3},{"id":"je0f468032f206958","lv":3},{"id":"j7a48a991ef8955f7","lv":3},{"id":"jfe26dc5c9eece102","lv":3},{"id":"j6b33a5c937dc33a7","lv":3},{"id":"jf505a77aa48a4e90","lv":3},{"id":"jc0d9ef733cdf472a","lv":3},{"id":"j0fdddca170c2c485","lv":3},{"id":"j709a48dff23d5a6e","lv":4},{"id":"jfda9f8edebd6015b","lv":1},{"id":"jf21d25521cf8415a","lv":4},{"id":"jffb7409c33b43891","lv":4},{"id":"jfc0f978cc3f9cf68","lv":4},{"id":"j0df215cf4228c634","lv":3},{"id":"j2da729e802cff396","lv":2},{"id":"ja2b474890d492650","lv":4},{"id":"j2c9e9819aecb5919","lv":2},{"id":"j4c361ec40b171b61","lv":4},{"id":"j90216b4c3dafaec2","lv":4},{"id":"jcf5b855634d5b94f","lv":2},{"id":"j66621370995d7743","lv":4},{"id":"je28febe17218e709","lv":3},{"id":"j59475c7f7ede3fcd","lv":1},{"id":"j44e673ab98c899c5","lv":2},{"id":"jbc199f2b09f91dd4","lv":1},{"id":"j1f21812c6f74dadf","lv":2},{"id":"j169cbd4550bc6512","lv":2},{"id":"jfee4e3250279e1dd","lv":1},{"id":"jad1c5d3dd6f3d9bd","lv":1},{"id":"j01db0ced62408ca7","lv":1},{"id":"jb7025a94c12d74b7","lv":4},{"id":"j6ef63dcb82cb8249","lv":3},{"id":"j608b8961cc636253","lv":3},{"id":"j350adfcc82e836e7","lv":2},{"id":"j3ca1e2315751d162","lv":2},{"id":"j980959262659d90f","lv":2},{"id":"jbbcdfd6654a98a20","lv":2},{"id":"j751b65f496c95dda","lv":1},{"id":"j2ed3417c4d23def5","lv":3},{"id":"j50ca8df5e7f731f1","lv":3},{"id":"jdd9a02a81dfd0ac8","lv":4},{"id":"ja1365fabff496440","lv":2},{"id":"j5ba371a63bd969d7","lv":3},{"id":"j1f78a158a27b0db6","lv":1},{"id":"jc86fee8a50b47aad","lv":3},{"id":"j463549c123d2a19a","lv":2},{"id":"j903c2704ed233999","lv":2},{"id":"j88887c7e6247aeb9","lv":1},{"id":"jc896b36c4bcbe5f5","lv":4},{"id":"j12fdfb9b84672671","lv":2},{"id":"j3b44b199debd5305","lv":2},{"id":"j7183f24a0e08b240","lv":3},{"id":"j5b8c4b9f579acc6e","lv":3},{"id":"j23604899cc8ef6d3","lv":2},{"id":"jb385f803a4c4f9d2","lv":3},{"id":"j0885c0aa9660490c","lv":2},{"id":"jc1415e359a234ae6","lv":3},{"id":"j67d5a6085c2df78d","lv":3},{"id":"jff195fa94d87577a","lv":3},{"id":"j5745981cab0358cc","lv":3},{"id":"j69dbaa058ea71dfc","lv":2},{"id":"j63e993dc33562954","lv":2},{"id":"j4951a7d6f81e8af1","lv":3},{"id":"j7d90ce0eceeb7323","lv":3},{"id":"j3e3b7d22ee41a584","lv":2},{"id":"j379b00d82cf4d199","lv":2},{"id":"j25ed525071a90ae7","lv":2},{"id":"j5d89b238ece79100","lv":1},{"id":"j9464cd8371b12b0f","lv":1},{"id":"j301e977723070205","lv":1},{"id":"j0d9c4fbd8b3d5a5f","lv":3},{"id":"j73b0fe9043f2a13f","lv":1},{"id":"j45c95fb1032d46d1","lv":2},{"id":"j2f57cecae31e49d9","lv":1},{"id":"j122847091810e175","lv":3},{"id":"jb46bcb0e422f5ef9","lv":1},{"id":"jd178cb29e0bf6818","lv":1},{"id":"j9eb07586188b3dc8","lv":2},{"id":"jf2bd020dbe6a337b","lv":2},{"id":"jdeb3b28e4acc448c","lv":1},{"id":"jf5a8e6f4a987a3e1","lv":2},{"id":"j343e7d1475e69db9","lv":2},{"id":"jd6c1225988d1fcdb","lv":2},{"id":"j22f7a8d6e02e71fa","lv":2},{"id":"j33bca66f56751215","lv":2},{"id":"j93e6564feeca9f54","lv":2},{"id":"j271d9574df64331e","lv":1},{"id":"j492e9edb52228027","lv":1},{"id":"j93caf7dda6d1fa02","lv":3},{"id":"jf76510e467e885ac","lv":3},{"id":"j1cd0d81e7ef35201","lv":1},{"id":"jb7efd23ff6faecc4","lv":3},{"id":"jcf2452f267b290b1","lv":1},{"id":"j926e87b0db21002b","lv":1},{"id":"j6dd210432f4c82d1","lv":2},{"id":"j196b727e681ae476","lv":1},{"id":"ja7ea826af2aba44c","lv":1},{"id":"j2cb0a0c03ccfd901","lv":2},{"id":"j5cbed09156c643b4","lv":1},{"id":"j324b106981c4a198","lv":1},{"id":"j5406e3d9fcd4b6b2","lv":2},{"id":"j5a6d15a6f8f98e3c","lv":2},{"id":"j387cbd2447f9f409","lv":1},{"id":"j6c60f21fd9f77d35","lv":1},{"id":"jfc3c35623160a3c8","lv":1},{"id":"j78aae0e04be42cac","lv":3},{"id":"j4bc2acdc7220f7b7","lv":4},{"id":"j8b65c729031b5b12","lv":4},{"id":"j78a5e9b18d6dc5e9","lv":4},{"id":"j55e4f7ceb77d01c4","lv":3},{"id":"jd3147e3220af4ed7","lv":3},{"id":"j6787ce49be6aa5f2","lv":3},{"id":"j64bd080c1be30388","lv":2},{"id":"j7c7f81a4b64bc078","lv":4},{"id":"j7bfd20f6b013313c","lv":2},{"id":"j00dd42e328664d19","lv":2},{"id":"j15e3bdcf99db57a7","lv":3},{"id":"j8adb8df9434f0967","lv":3},{"id":"jb4f48d8b067b822d","lv":4},{"id":"jfbc9df4e469c81a1","lv":4},{"id":"j150ce5fe375298f4","lv":4},{"id":"j4a4cb1a6d21b280d","lv":4}];
REGISTER({unit:"52-05-01",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');if(String(t)==="jef14c1f01e65adb1"&&x.figure?.input){const m=String(x.q||"").match(/\uAE38\uC774\uAC00\s*(\d+)\s*cm/);if(m){const n=Number(m[1]),input=x.figure.input;x.figure={...x.figure,input:{...input,w:n,d:n,h:n,dims:(input.dims||[]).map(d=>({...d,label:`${n} cm`}))}};}}if(String(t)==="j6f49aa9de8a722f7"&&x.figure?.input?.mode==="compareBox"){const input=x.figure.input,opposite={front:"back",back:"front",top:"bottom",bottom:"top",left:"right",right:"left"},names={front:"\uC55E\uBA74",back:"\uB4B7\uBA74",top:"\uC717\uBA74",bottom:"\uC544\uB7AB\uBA74",left:"\uC67C\uCABD \uBA74",right:"\uC624\uB978\uCABD \uBA74"},target=input.targetFace,answerFace=opposite[target],ix=(input.choices||[]).indexOf(answerFace);if(ix>=0){x.a=ix+1;x.e=`${names[target]}\uACFC \uC11C\uB85C \uB9C8\uC8FC \uBCF4\uBA70 \uD3C9\uD589\uD55C \uBA74\uC740 ${names[answerFace]}\uC778 ${String.fromCharCode(9311+ix+1)}\uC785\uB2C8\uB2E4.`;}}return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
