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
const P="native_b2b7e195dae185d532f3",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_35f18a7c2f50";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"jfade5620bf180604":"jfade5620bf180604","jeed9a55139db5c85":"jeed9a55139db5c85","j4ed3526bd20d3191":"j4ed3526bd20d3191","j66048f2fed5d0d94":"j66048f2fed5d0d94","jad501f8e0c4d94f8":"jad501f8e0c4d94f8","j533c5136c983727a":"j533c5136c983727a","jeeace6db71962ec3":"jeeace6db71962ec3","jad83ef6ed3998606":"jad83ef6ed3998606","jb3e6f9fc18b283f2":"jb3e6f9fc18b283f2","j4a2c36251b6202d5":"j4a2c36251b6202d5","j1dc9756561f855e9":"j1dc9756561f855e9","j2134d788a6705bc0":"j2134d788a6705bc0","jd585a38c1eaae31a":"jd585a38c1eaae31a","jfb6427cf125e31d6":"jfb6427cf125e31d6","j9acfd3e1dfbf2a95":"j9acfd3e1dfbf2a95","jd60bd1f31760edc1":"jd60bd1f31760edc1","j2355713abc110ea7":"j2355713abc110ea7","jcfcdbe34ee914667":"jcfcdbe34ee914667","j5e7610ecccda4cd2":"j5e7610ecccda4cd2","j7e42d07b301dda6e":"j7e42d07b301dda6e","j3ab6fe46d6fd6fbf":"j3ab6fe46d6fd6fbf","je9e3b446d63e9f7f":"je9e3b446d63e9f7f","jd5aad91cad32b518":"jd5aad91cad32b518","jff5a4e103583468d":"jff5a4e103583468d","j1497807cf4c4e7c9":"j1497807cf4c4e7c9","jaf54e8f5e302d50a":"jaf54e8f5e302d50a","jcb97770189547676":"jcb97770189547676","jdd3b47e66f81bf56":"jdd3b47e66f81bf56","j325d7d8fd52d4dd8":"j325d7d8fd52d4dd8","jfcd00debcfd27306":"jfcd00debcfd27306","j1d966de0c0904a50":"j1d966de0c0904a50","j8e8861f1de288678":"j8e8861f1de288678","j76a2b8eabba5c1e6":"j76a2b8eabba5c1e6","jd7d5ac731e6f9c38":"jd7d5ac731e6f9c38","j0da86d1d9a738390":"j0da86d1d9a738390","j692590584a4452da":"j692590584a4452da","j5c71cd0d5e7e2b43":"j5c71cd0d5e7e2b43","j91e68137fe85279d":"j91e68137fe85279d","je410840501b893ce":"je410840501b893ce","j13e9df5d405a56b4":"j13e9df5d405a56b4","j3ae7d1193950bea5":"j3ae7d1193950bea5","jfe3cc3906aa6f076":"jfe3cc3906aa6f076","j6f4e96375d3245b5":"j6f4e96375d3245b5","j30c29bc73fb9167f":"j30c29bc73fb9167f","jbeb25ec105c1826c":"jbeb25ec105c1826c","j7e3d676bf023bb1c":"j7e3d676bf023bb1c","j7373df5d7ac67a56":"j7373df5d7ac67a56","j2278d77ca72135a1":"j2278d77ca72135a1","j0dcfb75f99c36a54":"j0dcfb75f99c36a54","j0fc2110c6e7c1877":"j0fc2110c6e7c1877","jcd388a917c741e01":"jcd388a917c741e01","jbec7bd7784215460":"jbec7bd7784215460","j06d6df8f7ec33e04":"j06d6df8f7ec33e04","j2288b6507a4c91ea":"j2288b6507a4c91ea","j4de4190e8d76afa3":"j4de4190e8d76afa3","j1635e5131da40395":"j1635e5131da40395","j4c3cd115227bd8f0":"j4c3cd115227bd8f0","j83aaddba6097473b":"j83aaddba6097473b","ja665c48b7c08e8b9":"ja665c48b7c08e8b9","j9667c3bad88d765c":"j9667c3bad88d765c","j08bd67bd839610e4":"j08bd67bd839610e4","j69fa9c6e87dbe4c4":"j69fa9c6e87dbe4c4","j5ea6ecba394b95aa":"j5ea6ecba394b95aa","j57d786d795f01330":"j57d786d795f01330","jc942bb0b6a610365":"jc942bb0b6a610365","j36e9945ed23dcf3a":"j36e9945ed23dcf3a","jb67854ff8dad7040":"jb67854ff8dad7040","j00efba62fffe7c30":"j00efba62fffe7c30","jc3fcf93eaff0c06c":"jc3fcf93eaff0c06c","j55a8acf214f72d75":"j55a8acf214f72d75","j8c00e03508f3fc6f":"j8c00e03508f3fc6f","j2271ed20694e93ce":"j2271ed20694e93ce","j5025ca52d22d07c6":"j5025ca52d22d07c6","jef37ea62b45afc69":"jef37ea62b45afc69","j5713b1de38a063b5":"j5713b1de38a063b5","je6694a5f59ba6d4c":"je6694a5f59ba6d4c","jf1509233de7e8d63":"jf1509233de7e8d63","j5facb0ac7ed8143d":"j5facb0ac7ed8143d","jeb35af0229a30dfb":"jeb35af0229a30dfb","j2d9661c203d623e9":"j2d9661c203d623e9","j2bd081f64d03a613":"j2bd081f64d03a613","j0b27fb817a3b576f":"j0b27fb817a3b576f","jeaf23e49b89e67e9":"jeaf23e49b89e67e9","j1daf92b59c857c07":"j1daf92b59c857c07","j589231ae0adb8271":"j589231ae0adb8271","jfe6fb524d36c64e2":"jfe6fb524d36c64e2","j4619721255760b0a":"j4619721255760b0a","j7e6d0642458ec01b":"j7e6d0642458ec01b","jd98c6a9ae2a8c00c":"jd98c6a9ae2a8c00c","j344705129acc5183":"j344705129acc5183","j3f25e16e949f2822":"j3f25e16e949f2822","j41e2d478c614277f":"j41e2d478c614277f","jf0e59d8bd061f023":"jf0e59d8bd061f023","j55865b3c07423c3f":"j55865b3c07423c3f","j38471d42b7982cbc":"j38471d42b7982cbc","jdfdb6e23f8708e77":"jdfdb6e23f8708e77","jf71645239026dc71":"jf71645239026dc71","jdd40928bcd6cfbd7":"jdd40928bcd6cfbd7","j9a1891515380fcfa":"j9a1891515380fcfa","j9d2aa1c330db5996":"j9d2aa1c330db5996","jacd0b9df6ea62a74":"jacd0b9df6ea62a74","j3f2b06fc6f00abf4":"j3f2b06fc6f00abf4","j3c8a765c40f344f5":"j3c8a765c40f344f5","j90583f6411893ecd":"j90583f6411893ecd","j08b517508b143ad3":"j08b517508b143ad3","j55e9946f56c7bc4a":"j55e9946f56c7bc4a","ja1f802a1275e8f45":"ja1f802a1275e8f45","j33404d46324f5fa1":"j33404d46324f5fa1","j96b7cccef1897ea2":"j96b7cccef1897ea2","jceab4ba74cafb220":"jceab4ba74cafb220","jb71f709ba09bea6b":"jb71f709ba09bea6b","j4274ce9ede7a4d67":"j4274ce9ede7a4d67","jd2755f94b0165b40":"jd2755f94b0165b40","j91949843ee8033c1":"j91949843ee8033c1","je92c95e0ee45080d":"je92c95e0ee45080d","jd50ef4bac08e01b9":"jd50ef4bac08e01b9","j8a6e9505d5764b1c":"j8a6e9505d5764b1c","j589b52262c44cea0":"j589b52262c44cea0","jbce88e2d3cb3da67":"jbce88e2d3cb3da67","j95c76702f1729c26":"j95c76702f1729c26","je38a91c7a89ce11f":"je38a91c7a89ce11f","j92948bdc1c269f5d":"j92948bdc1c269f5d","j153f86ed7e3a4e08":"j153f86ed7e3a4e08","jb8cc45c001fabcf5":"jb8cc45c001fabcf5","j0772be80f0bef316":"j0772be80f0bef316","j917a8105cecd48bb":"j917a8105cecd48bb","je9c37a0687e5581e":"je9c37a0687e5581e","j5d1b3cdd31287748":"j5d1b3cdd31287748","j8598709ae37f767b":"j8598709ae37f767b","j81207a235fb9c54d":"j81207a235fb9c54d","j2b06bc7e006ba829":"j2b06bc7e006ba829","j2cff6105231347a9":"j2cff6105231347a9","j099c4a8ecb893d06":"j099c4a8ecb893d06","j43defe84f4d20584":"j43defe84f4d20584","jdf1d492f617f12c2":"jdf1d492f617f12c2","jbd5b8b3fd53f991f":"jbd5b8b3fd53f991f","j8df1e6cab5bedd1a":"j8df1e6cab5bedd1a","j1427a75149646227":"j1427a75149646227","j3dff7b3992d5bbce":"j3dff7b3992d5bbce","j2a87835b85d5a876":"j2a87835b85d5a876","jca3029c9fcfcb23c":"jca3029c9fcfcb23c","j69879bea0c1ed825":"j69879bea0c1ed825","jdc8429ec367018da":"jdc8429ec367018da","j8375be24eca3678c":"j8375be24eca3678c","jc848d4f467b4dfd5":"jc848d4f467b4dfd5","jd84055d85b1ac9df":"jd84055d85b1ac9df","j5d5d9238fc40dc3d":"j5d5d9238fc40dc3d","jee2df4256af578c8":"jee2df4256af578c8","j00d1953a7458e577":"j00d1953a7458e577","jae745b3477ba0657":"jae745b3477ba0657","jd2920a678775d7f9":"jd2920a678775d7f9","j4ed54c555a7e7ee7":"j4ed54c555a7e7ee7","jd6f3acd6718394f7":"jd6f3acd6718394f7","j2898bf78d8d96b57":"j2898bf78d8d96b57","j42052b682626fac9":"j42052b682626fac9","j767aba03c0fe51b2":"j767aba03c0fe51b2","j36b6a12d1ec82e47":"j36b6a12d1ec82e47","j5c47c37260702466":"j5c47c37260702466","j0432dca124ad511e":"j0432dca124ad511e","ja580693c19020be3":"ja580693c19020be3","j7b524a6fcf7e3717":"j7b524a6fcf7e3717","j61140bc972c0d1d5":"j61140bc972c0d1d5","j89732355aea63191":"j89732355aea63191","jec86e8e60ff696e3":"jec86e8e60ff696e3","j197d83f7f1fdbf1a":"j197d83f7f1fdbf1a","j5c23585c7610a41c":"j5c23585c7610a41c","j66e95d78996d4633":"j66e95d78996d4633"};const TYPES=[{"id":"jfade5620bf180604","lv":4},{"id":"jeed9a55139db5c85","lv":4},{"id":"j4ed3526bd20d3191","lv":4},{"id":"j66048f2fed5d0d94","lv":4},{"id":"jad501f8e0c4d94f8","lv":1},{"id":"j533c5136c983727a","lv":3},{"id":"jeeace6db71962ec3","lv":3},{"id":"jad83ef6ed3998606","lv":3},{"id":"jb3e6f9fc18b283f2","lv":4},{"id":"j4a2c36251b6202d5","lv":3},{"id":"j1dc9756561f855e9","lv":3},{"id":"j2134d788a6705bc0","lv":3},{"id":"jd585a38c1eaae31a","lv":4},{"id":"jfb6427cf125e31d6","lv":1},{"id":"j9acfd3e1dfbf2a95","lv":3},{"id":"jd60bd1f31760edc1","lv":4},{"id":"j2355713abc110ea7","lv":4},{"id":"jcfcdbe34ee914667","lv":2},{"id":"j5e7610ecccda4cd2","lv":2},{"id":"j7e42d07b301dda6e","lv":4},{"id":"j3ab6fe46d6fd6fbf","lv":4},{"id":"je9e3b446d63e9f7f","lv":4},{"id":"jd5aad91cad32b518","lv":4},{"id":"jff5a4e103583468d","lv":3},{"id":"j1497807cf4c4e7c9","lv":3},{"id":"jaf54e8f5e302d50a","lv":3},{"id":"jcb97770189547676","lv":2},{"id":"jdd3b47e66f81bf56","lv":4},{"id":"j325d7d8fd52d4dd8","lv":3},{"id":"jfcd00debcfd27306","lv":4},{"id":"j1d966de0c0904a50","lv":3},{"id":"j8e8861f1de288678","lv":4},{"id":"j76a2b8eabba5c1e6","lv":3},{"id":"jd7d5ac731e6f9c38","lv":4},{"id":"j0da86d1d9a738390","lv":4},{"id":"j692590584a4452da","lv":4},{"id":"j5c71cd0d5e7e2b43","lv":4},{"id":"j91e68137fe85279d","lv":3},{"id":"je410840501b893ce","lv":4},{"id":"j13e9df5d405a56b4","lv":4},{"id":"j3ae7d1193950bea5","lv":4},{"id":"jfe3cc3906aa6f076","lv":4},{"id":"j6f4e96375d3245b5","lv":4},{"id":"j30c29bc73fb9167f","lv":1},{"id":"jbeb25ec105c1826c","lv":2},{"id":"j7e3d676bf023bb1c","lv":2},{"id":"j7373df5d7ac67a56","lv":4},{"id":"j2278d77ca72135a1","lv":4},{"id":"j0dcfb75f99c36a54","lv":2},{"id":"j0fc2110c6e7c1877","lv":3},{"id":"jcd388a917c741e01","lv":1},{"id":"jbec7bd7784215460","lv":4},{"id":"j06d6df8f7ec33e04","lv":4},{"id":"j2288b6507a4c91ea","lv":2},{"id":"j4de4190e8d76afa3","lv":4},{"id":"j1635e5131da40395","lv":4},{"id":"j4c3cd115227bd8f0","lv":4},{"id":"j83aaddba6097473b","lv":4},{"id":"ja665c48b7c08e8b9","lv":4},{"id":"j9667c3bad88d765c","lv":4},{"id":"j08bd67bd839610e4","lv":4},{"id":"j69fa9c6e87dbe4c4","lv":4},{"id":"j5ea6ecba394b95aa","lv":4},{"id":"j57d786d795f01330","lv":3},{"id":"jc942bb0b6a610365","lv":4},{"id":"j36e9945ed23dcf3a","lv":4},{"id":"jb67854ff8dad7040","lv":4},{"id":"j00efba62fffe7c30","lv":4},{"id":"jc3fcf93eaff0c06c","lv":4},{"id":"j55a8acf214f72d75","lv":4},{"id":"j8c00e03508f3fc6f","lv":4},{"id":"j2271ed20694e93ce","lv":4},{"id":"j5025ca52d22d07c6","lv":4},{"id":"jef37ea62b45afc69","lv":4},{"id":"j5713b1de38a063b5","lv":4},{"id":"je6694a5f59ba6d4c","lv":4},{"id":"jf1509233de7e8d63","lv":3},{"id":"j5facb0ac7ed8143d","lv":4},{"id":"jeb35af0229a30dfb","lv":4},{"id":"j2d9661c203d623e9","lv":4},{"id":"j2bd081f64d03a613","lv":3},{"id":"j0b27fb817a3b576f","lv":4},{"id":"jeaf23e49b89e67e9","lv":4},{"id":"j1daf92b59c857c07","lv":2},{"id":"j589231ae0adb8271","lv":4},{"id":"jfe6fb524d36c64e2","lv":2},{"id":"j4619721255760b0a","lv":2},{"id":"j7e6d0642458ec01b","lv":4},{"id":"jd98c6a9ae2a8c00c","lv":4},{"id":"j344705129acc5183","lv":4},{"id":"j3f25e16e949f2822","lv":4},{"id":"j41e2d478c614277f","lv":4},{"id":"jf0e59d8bd061f023","lv":4},{"id":"j55865b3c07423c3f","lv":4},{"id":"j38471d42b7982cbc","lv":4},{"id":"jdfdb6e23f8708e77","lv":4},{"id":"jf71645239026dc71","lv":3},{"id":"jdd40928bcd6cfbd7","lv":3},{"id":"j9a1891515380fcfa","lv":2},{"id":"j9d2aa1c330db5996","lv":2},{"id":"jacd0b9df6ea62a74","lv":3},{"id":"j3f2b06fc6f00abf4","lv":4},{"id":"j3c8a765c40f344f5","lv":1},{"id":"j90583f6411893ecd","lv":2},{"id":"j08b517508b143ad3","lv":2},{"id":"j55e9946f56c7bc4a","lv":3},{"id":"ja1f802a1275e8f45","lv":2},{"id":"j33404d46324f5fa1","lv":3},{"id":"j96b7cccef1897ea2","lv":2},{"id":"jceab4ba74cafb220","lv":3},{"id":"jb71f709ba09bea6b","lv":4},{"id":"j4274ce9ede7a4d67","lv":2},{"id":"jd2755f94b0165b40","lv":2},{"id":"j91949843ee8033c1","lv":2},{"id":"je92c95e0ee45080d","lv":2},{"id":"jd50ef4bac08e01b9","lv":4},{"id":"j8a6e9505d5764b1c","lv":2},{"id":"j589b52262c44cea0","lv":2},{"id":"jbce88e2d3cb3da67","lv":2},{"id":"j95c76702f1729c26","lv":2},{"id":"je38a91c7a89ce11f","lv":3},{"id":"j92948bdc1c269f5d","lv":3},{"id":"j153f86ed7e3a4e08","lv":2},{"id":"jb8cc45c001fabcf5","lv":3},{"id":"j0772be80f0bef316","lv":3},{"id":"j917a8105cecd48bb","lv":3},{"id":"je9c37a0687e5581e","lv":2},{"id":"j5d1b3cdd31287748","lv":2},{"id":"j8598709ae37f767b","lv":2},{"id":"j81207a235fb9c54d","lv":3},{"id":"j2b06bc7e006ba829","lv":2},{"id":"j2cff6105231347a9","lv":3},{"id":"j099c4a8ecb893d06","lv":3},{"id":"j43defe84f4d20584","lv":1},{"id":"jdf1d492f617f12c2","lv":1},{"id":"jbd5b8b3fd53f991f","lv":1},{"id":"j8df1e6cab5bedd1a","lv":2},{"id":"j1427a75149646227","lv":3},{"id":"j3dff7b3992d5bbce","lv":3},{"id":"j2a87835b85d5a876","lv":2},{"id":"jca3029c9fcfcb23c","lv":2},{"id":"j69879bea0c1ed825","lv":2},{"id":"jdc8429ec367018da","lv":3},{"id":"j8375be24eca3678c","lv":1},{"id":"jc848d4f467b4dfd5","lv":3},{"id":"jd84055d85b1ac9df","lv":3},{"id":"j5d5d9238fc40dc3d","lv":3},{"id":"jee2df4256af578c8","lv":3},{"id":"j00d1953a7458e577","lv":3},{"id":"jae745b3477ba0657","lv":4},{"id":"jd2920a678775d7f9","lv":3},{"id":"j4ed54c555a7e7ee7","lv":4},{"id":"jd6f3acd6718394f7","lv":3},{"id":"j2898bf78d8d96b57","lv":3},{"id":"j42052b682626fac9","lv":4},{"id":"j767aba03c0fe51b2","lv":4},{"id":"j36b6a12d1ec82e47","lv":4},{"id":"j5c47c37260702466","lv":4},{"id":"j0432dca124ad511e","lv":2},{"id":"ja580693c19020be3","lv":2},{"id":"j7b524a6fcf7e3717","lv":4},{"id":"j61140bc972c0d1d5","lv":4},{"id":"j89732355aea63191","lv":4},{"id":"jec86e8e60ff696e3","lv":4},{"id":"j197d83f7f1fdbf1a","lv":4},{"id":"j5c23585c7610a41c","lv":4},{"id":"j66e95d78996d4633","lv":3}];
REGISTER({unit:"62-02-01",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
