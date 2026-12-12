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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_6380c6e27bd3";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"je2b0206b47afc134":"je2b0206b47afc134","jed060cc3d18ac2a9":"jed060cc3d18ac2a9","j734a8253ab52aa80":"j734a8253ab52aa80","jd7a7e1367655dddd":"jd7a7e1367655dddd","j8d5f0c4a9d277e50":"j8d5f0c4a9d277e50","j47876c13e33d5e1a":"j47876c13e33d5e1a","j923578b9f31fc907":"j923578b9f31fc907","je16c5db9467a1dbb":"je16c5db9467a1dbb","jfa7a1bf6b15c6731":"jfa7a1bf6b15c6731","j6a92876707fd2d93":"j6a92876707fd2d93","j11f414181203ef74":"j11f414181203ef74","je844fa5935678eee":"je844fa5935678eee","j325bfa41e14ec947":"j325bfa41e14ec947","jdd47777dae038e93":"jdd47777dae038e93","j10c7b70831392a3b":"j10c7b70831392a3b","je7fec1a66ce38f18":"je7fec1a66ce38f18","j44f3a4e6ca0d7c68":"j44f3a4e6ca0d7c68","j0e876a408cacf8ea":"j0e876a408cacf8ea","j1637462cfd2397f4":"j1637462cfd2397f4","jb2561a987fc2c86b":"jb2561a987fc2c86b","jfb293f2e84ad1318":"jfb293f2e84ad1318","ja640d185f6104d8d":"ja640d185f6104d8d","jaf0e3b2f9c9c0afd":"jaf0e3b2f9c9c0afd","j0fde096551b5a271":"j0fde096551b5a271","j118f295813954c06":"j118f295813954c06","jcd415211b78e85a7":"jcd415211b78e85a7","j1c26ebf17c8a63ef":"j1c26ebf17c8a63ef","j3887cfb6b91cb32c":"j3887cfb6b91cb32c","j311473b956e68553":"j311473b956e68553","jfc06bba988621abf":"jfc06bba988621abf","j8ca60b68fc39deec":"j8ca60b68fc39deec","jfa77eb03a59114b2":"jfa77eb03a59114b2","j80dbd09047b13dfb":"j80dbd09047b13dfb","jdd888ad4a10a2d6a":"jdd888ad4a10a2d6a","jfc71897111d3d24f":"jfc71897111d3d24f","j3c8a062b7a5ab1cc":"j3c8a062b7a5ab1cc","j840da6ef875948a4":"j840da6ef875948a4","j2fc002a5181098a5":"j2fc002a5181098a5","j745309de2409a894":"j745309de2409a894","j0d64e8ceea52c57a":"j0d64e8ceea52c57a","j517e45b9214b3229":"j517e45b9214b3229","jc26d6158e2c9546f":"jc26d6158e2c9546f","j69317d1ac957c219":"j69317d1ac957c219","j4bab92a59efc2f3d":"j4bab92a59efc2f3d","j7ce5aa14b656a74f":"j7ce5aa14b656a74f","j989970353a8b630f":"j989970353a8b630f","j4ebc27e7972abd18":"j4ebc27e7972abd18","j56cecfacaf82ad32":"j56cecfacaf82ad32","j06548b2bd5c3255f":"j06548b2bd5c3255f","j4fe4c17735df1b98":"j4fe4c17735df1b98","jd7adb8ff52279ce4":"jd7adb8ff52279ce4","j95aa138b032f9955":"j95aa138b032f9955","jc2f3644d8c56fb64":"jc2f3644d8c56fb64","jd315f03958768cca":"jd315f03958768cca","j73efcf1799f26f19":"j73efcf1799f26f19","j5ff5534e47c369ac":"j5ff5534e47c369ac","j35decac04ad25b7f":"j35decac04ad25b7f","j821931ff1625f62c":"j821931ff1625f62c","j6ff77f07a1db7196":"j6ff77f07a1db7196","jb73acb67a3c0c2ba":"jb73acb67a3c0c2ba","jd06bcbf9c45daf0a":"jd06bcbf9c45daf0a","j6488889c6a374120":"j6488889c6a374120","j800e16a305312f45":"j800e16a305312f45","j8d5d06a98fa2d4e0":"j8d5d06a98fa2d4e0","j77ed70fd212c6d23":"j77ed70fd212c6d23","j48631b80860187e0":"j48631b80860187e0","j8a091d4e1eb1eda2":"j8a091d4e1eb1eda2","jbd1753663355858b":"jbd1753663355858b","j6f2d66c6dc6f9c61":"j6f2d66c6dc6f9c61","j6bc131ab2332e224":"j6bc131ab2332e224","j707e770d6aacad34":"j707e770d6aacad34","j659beba28a7dc7a6":"j659beba28a7dc7a6","jce0a56e89a23bbd2":"jce0a56e89a23bbd2","j8fbb712e24df2157":"j8fbb712e24df2157","j1db27c1cf4404177":"j1db27c1cf4404177","j3dce3c98e3fd7370":"j3dce3c98e3fd7370","jc4fff5991982b19e":"jc4fff5991982b19e","jcc0b870502618c76":"jcc0b870502618c76","j2b1007d7ce77de09":"j2b1007d7ce77de09","j3ae2b5526cc848ec":"j3ae2b5526cc848ec","j467d0ab135cdbce6":"j467d0ab135cdbce6","j2934639fbe5b3df4":"j2934639fbe5b3df4","jc2850a489b19be52":"jc2850a489b19be52","j946d0ef786060cbb":"j946d0ef786060cbb","j895462742590461c":"j895462742590461c","jb0486035592109d9":"jb0486035592109d9","j16eaf9ab74419fe5":"j16eaf9ab74419fe5","j2961c44ea1be5134":"j2961c44ea1be5134","j37f2aded041ce279":"j37f2aded041ce279","j10cad82ac05c3c87":"j10cad82ac05c3c87","jd551cc25cc0078fc":"jd551cc25cc0078fc","jfb66daae0cce3f12":"jfb66daae0cce3f12","j8ed997bdf49cb967":"j8ed997bdf49cb967","j52e1036a8fc54879":"j52e1036a8fc54879","jbc35223f6f5942b1":"jbc35223f6f5942b1","jc9a19e11a86fa093":"jc9a19e11a86fa093","j19c5623b2e293a91":"j19c5623b2e293a91","jb86be6a8f52eda88":"jb86be6a8f52eda88","j5d970d9aab547b35":"j5d970d9aab547b35","jcba45eb354c9dd44":"jcba45eb354c9dd44","j411f23e64eac9321":"j411f23e64eac9321","j5fd35b195a989fd9":"j5fd35b195a989fd9","j0dc2ec902c9e8fa9":"j0dc2ec902c9e8fa9","je4108cde94a767e7":"je4108cde94a767e7","j120bc1dc61143a2b":"j120bc1dc61143a2b","j747f6c79289c4b34":"j747f6c79289c4b34","ja45d10337d74a720":"ja45d10337d74a720","j652df5f65153913e":"j652df5f65153913e","je7878f502c707597":"je7878f502c707597","j29fd3cb291641239":"j29fd3cb291641239","j095cd4c0a89e0ceb":"j095cd4c0a89e0ceb","j9de69208a90f67ce":"j9de69208a90f67ce","j70aef9dc492d7acc":"j70aef9dc492d7acc","j5aff4942a3449e9e":"j5aff4942a3449e9e","j2e29098acef31c6d":"j2e29098acef31c6d","jcbcc6bdab591bb0a":"jcbcc6bdab591bb0a","jcadf818dc7d7cb9d":"jcadf818dc7d7cb9d","jb7857ba8a6100242":"jb7857ba8a6100242","jf5d5f15eb6d30c75":"jf5d5f15eb6d30c75","j6a2f75714218879c":"j6a2f75714218879c","j468ceed413f587e2":"j468ceed413f587e2","jb4d5ea02365f10fe":"jb4d5ea02365f10fe","jd188b3d0def0ca7c":"jd188b3d0def0ca7c","j206db625e7476c0e":"j206db625e7476c0e","j8adbb56b040a0630":"j8adbb56b040a0630","j374b3af0203ada41":"j374b3af0203ada41","jd3c03ac0f8f37e6f":"jd3c03ac0f8f37e6f","j319c7d32107af4e6":"j319c7d32107af4e6","jd9cc6651e06e7d85":"jd9cc6651e06e7d85","j1500168c60688553":"j1500168c60688553","jcbdb13eee440ad25":"jcbdb13eee440ad25","jeee6cce015510df5":"jeee6cce015510df5","jb3ec9f06e68aa3ce":"jb3ec9f06e68aa3ce","j8271ca4d928f8534":"j8271ca4d928f8534","jc1b19da7dc73ec92":"jc1b19da7dc73ec92","je5f30073c947e661":"je5f30073c947e661","j4ff873653569eca3":"j4ff873653569eca3","j5242c3f934d8f94c":"j5242c3f934d8f94c","jf2b7479a168b702f":"jf2b7479a168b702f","j620e8db555480706":"j620e8db555480706","j114488d4ae533d63":"j114488d4ae533d63","j4e219580c4796dfe":"j4e219580c4796dfe","jdd06fb5c6ff41a59":"jdd06fb5c6ff41a59","jce038a7ba16b02f7":"jce038a7ba16b02f7","j9d92de2b5c73053a":"j9d92de2b5c73053a","j187921e38d57876d":"j187921e38d57876d","j8c5564b178752514":"j8c5564b178752514","jf32fd7474a76c93b":"jf32fd7474a76c93b","j7493f87e1940f8a7":"j7493f87e1940f8a7","jfcb7e47d894c38fd":"jfcb7e47d894c38fd","ja666b2f4c37a8146":"ja666b2f4c37a8146","j157db41c0c03830b":"j157db41c0c03830b","j6e14c945cf0702d8":"j6e14c945cf0702d8","j5e91300b90019797":"j5e91300b90019797","j2d8d0b25a4990360":"j2d8d0b25a4990360","jcb0066ab25ccb890":"jcb0066ab25ccb890","jf7cac60e45628596":"jf7cac60e45628596","j9272309659acd4e8":"j9272309659acd4e8","ja1e71fa7b2a99adf":"ja1e71fa7b2a99adf","j642ff6c73febd976":"j642ff6c73febd976","jc0f8ae09b9950744":"jc0f8ae09b9950744","j900aa544df56a2c4":"j900aa544df56a2c4","j35c9da6f3d17c23c":"j35c9da6f3d17c23c","j47cc9c805166ea0e":"j47cc9c805166ea0e","jbab109ecf8ddbca9":"jbab109ecf8ddbca9","jc74483af6220350f":"jc74483af6220350f","jfa3d5a304e9b53b8":"jfa3d5a304e9b53b8","j67436a086bb00861":"j67436a086bb00861","j0c55aec8683b801b":"j0c55aec8683b801b","j369c8604b2e6f1bf":"j369c8604b2e6f1bf","j01de6b514d1f2549":"j01de6b514d1f2549","j69e50106973d8d60":"j69e50106973d8d60","j932e15c84bb92844":"j932e15c84bb92844","j042e4d884071a43f":"j042e4d884071a43f","j3d44e89b60aabe60":"j3d44e89b60aabe60","j3be79ffb485cbe95":"j3be79ffb485cbe95","jf19039a1b17d9fb2":"jf19039a1b17d9fb2","jd2c4382970552564":"jd2c4382970552564","jbf55752704a6be74":"jbf55752704a6be74","jc2a21699dae8be08":"jc2a21699dae8be08","ja2959c2724509439":"ja2959c2724509439","j048c5741eec57d5d":"j048c5741eec57d5d","j01f974bb67b3f9a8":"j01f974bb67b3f9a8","j33eba0232cf2d7d7":"j33eba0232cf2d7d7","jb86fb91c59e3c778":"jb86fb91c59e3c778","j61c87a2573fdcee5":"j61c87a2573fdcee5","jfb14ec6532482029":"jfb14ec6532482029","j45807f35267e664a":"j45807f35267e664a","jb2a4f028c99817c2":"jb2a4f028c99817c2","j166f5d0b6d1875be":"j166f5d0b6d1875be","jda7f405ca22810cf":"jda7f405ca22810cf","j36e36044fc5e71df":"j36e36044fc5e71df","ja7607519643b3a8f":"ja7607519643b3a8f","j7c66c6e8dfd32fc5":"j7c66c6e8dfd32fc5","j713a7912c2e33faa":"j713a7912c2e33faa","j7340c81a5e974c1b":"j7340c81a5e974c1b","je514e9044240d1bf":"je514e9044240d1bf","jd6c29bee091d1109":"jd6c29bee091d1109","j650ccfde242f65ca":"j650ccfde242f65ca","j0859868927bff08d":"j0859868927bff08d","jc167aee9a1d59501":"jc167aee9a1d59501","ja1fc54c8118452cb":"ja1fc54c8118452cb","j6064cea33e437f7c":"j6064cea33e437f7c","jce7c66f3f4819d9e":"jce7c66f3f4819d9e","j23b4aca2bdc89bdf":"j23b4aca2bdc89bdf","j9dfe0e18162c5bdf":"j9dfe0e18162c5bdf","jf711d94d028bf9af":"jf711d94d028bf9af","j04c191fa12355110":"j04c191fa12355110","jc6bf36cf02cf59ba":"jc6bf36cf02cf59ba","j58a9c2904b63d141":"j58a9c2904b63d141","ja703e2288e19c7b8":"ja703e2288e19c7b8","j982043fca62ff515":"j982043fca62ff515","j0ca11a6575cea999":"j0ca11a6575cea999","j1b783da2100f7dd2":"j1b783da2100f7dd2","jb10419aab1582231":"jb10419aab1582231","jb2bcad3f6cb5341a":"jb2bcad3f6cb5341a","jf36d0c0df8ec1951":"jf36d0c0df8ec1951","j9c0b46593e3174ef":"j9c0b46593e3174ef","j29cc076f215148ac":"j29cc076f215148ac","j88f83c067b181a10":"j88f83c067b181a10","j6eb57a04476d2445":"j6eb57a04476d2445","j2e4fa6467c23d860":"j2e4fa6467c23d860","jfff1b08867a09b5d":"jfff1b08867a09b5d","j7a32c9e3ad7f1f3e":"j7a32c9e3ad7f1f3e","j258e3dd5f6064ffc":"j258e3dd5f6064ffc","j77b33a5fa2640318":"j77b33a5fa2640318","j709b54753ff174e8":"j709b54753ff174e8","j56ec0f1480f7e3a0":"j56ec0f1480f7e3a0","j2a18ca1fdc4a5a69":"j2a18ca1fdc4a5a69","j97c507b2feb43b14":"j97c507b2feb43b14","je29a7501ebeca89a":"je29a7501ebeca89a","j6074971aa3c37dcb":"j6074971aa3c37dcb","jf217d1c262fb5893":"jf217d1c262fb5893","jcf9e8c6611549e98":"jcf9e8c6611549e98","j693c2b27c3655d8b":"j693c2b27c3655d8b","ja4c862347b4beab7":"ja4c862347b4beab7","j4e0c187e9db2aefd":"j4e0c187e9db2aefd","j7a7a8ca3ca0feaf4":"j7a7a8ca3ca0feaf4","je88fdb4ab3119b86":"je88fdb4ab3119b86","j68809f722d802fea":"j68809f722d802fea","j7c2b89bac846571e":"j7c2b89bac846571e","je03c0192846741a0":"je03c0192846741a0","j835927702c5ef20a":"j835927702c5ef20a","j5c5bbe15afbbb8e2":"j5c5bbe15afbbb8e2","j311cd86e80674b69":"j311cd86e80674b69","j43faa683e79ae159":"j43faa683e79ae159","j44954ba9b401c2dc":"j44954ba9b401c2dc","j12f85da12e998102":"j12f85da12e998102","j118bc368789477d7":"j118bc368789477d7","j34585759e59c5dbe":"j34585759e59c5dbe","jf76c9f5d2d3fa2cd":"jf76c9f5d2d3fa2cd","j4aabcc51f8e45de6":"j4aabcc51f8e45de6","j67bdd10e42b47df2":"j67bdd10e42b47df2","j901c7636b2a200c3":"j901c7636b2a200c3","j329bafcb9955f857":"j329bafcb9955f857","je58c32198a4c06a0":"je58c32198a4c06a0","j3bcb52a3d02d1d16":"j3bcb52a3d02d1d16","jbff1d2fde8be33ba":"jbff1d2fde8be33ba","j196b3412b55c3f12":"j196b3412b55c3f12","j8d3570c24674eadf":"j8d3570c24674eadf","j651f05ecf50e7b49":"j651f05ecf50e7b49","jdad450e0ce67bae1":"jdad450e0ce67bae1","jd08ac09190a6ac94":"jd08ac09190a6ac94"};const TYPES=[{"id":"je2b0206b47afc134","lv":2},{"id":"jed060cc3d18ac2a9","lv":2},{"id":"j734a8253ab52aa80","lv":4},{"id":"jd7a7e1367655dddd","lv":2},{"id":"j8d5f0c4a9d277e50","lv":2},{"id":"j47876c13e33d5e1a","lv":1},{"id":"j923578b9f31fc907","lv":1},{"id":"je16c5db9467a1dbb","lv":1},{"id":"jfa7a1bf6b15c6731","lv":1},{"id":"j6a92876707fd2d93","lv":1},{"id":"j11f414181203ef74","lv":1},{"id":"je844fa5935678eee","lv":1},{"id":"j325bfa41e14ec947","lv":3},{"id":"jdd47777dae038e93","lv":3},{"id":"j10c7b70831392a3b","lv":4},{"id":"je7fec1a66ce38f18","lv":2},{"id":"j44f3a4e6ca0d7c68","lv":3},{"id":"j0e876a408cacf8ea","lv":1},{"id":"j1637462cfd2397f4","lv":2},{"id":"jb2561a987fc2c86b","lv":4},{"id":"jfb293f2e84ad1318","lv":2},{"id":"ja640d185f6104d8d","lv":3},{"id":"jaf0e3b2f9c9c0afd","lv":3},{"id":"j0fde096551b5a271","lv":1},{"id":"j118f295813954c06","lv":1},{"id":"jcd415211b78e85a7","lv":2},{"id":"j1c26ebf17c8a63ef","lv":2},{"id":"j3887cfb6b91cb32c","lv":3},{"id":"j311473b956e68553","lv":3},{"id":"jfc06bba988621abf","lv":3},{"id":"j8ca60b68fc39deec","lv":3},{"id":"jfa77eb03a59114b2","lv":4},{"id":"j80dbd09047b13dfb","lv":4},{"id":"jdd888ad4a10a2d6a","lv":4},{"id":"jfc71897111d3d24f","lv":4},{"id":"j3c8a062b7a5ab1cc","lv":3},{"id":"j840da6ef875948a4","lv":3},{"id":"j2fc002a5181098a5","lv":4},{"id":"j745309de2409a894","lv":4},{"id":"j0d64e8ceea52c57a","lv":4},{"id":"j517e45b9214b3229","lv":4},{"id":"jc26d6158e2c9546f","lv":4},{"id":"j69317d1ac957c219","lv":3},{"id":"j4bab92a59efc2f3d","lv":4},{"id":"j7ce5aa14b656a74f","lv":3},{"id":"j989970353a8b630f","lv":4},{"id":"j4ebc27e7972abd18","lv":1},{"id":"j56cecfacaf82ad32","lv":3},{"id":"j06548b2bd5c3255f","lv":2},{"id":"j4fe4c17735df1b98","lv":2},{"id":"jd7adb8ff52279ce4","lv":3},{"id":"j95aa138b032f9955","lv":4},{"id":"jc2f3644d8c56fb64","lv":4},{"id":"jd315f03958768cca","lv":4},{"id":"j73efcf1799f26f19","lv":4},{"id":"j5ff5534e47c369ac","lv":4},{"id":"j35decac04ad25b7f","lv":4},{"id":"j821931ff1625f62c","lv":4},{"id":"j6ff77f07a1db7196","lv":1},{"id":"jb73acb67a3c0c2ba","lv":1},{"id":"jd06bcbf9c45daf0a","lv":4},{"id":"j6488889c6a374120","lv":4},{"id":"j800e16a305312f45","lv":4},{"id":"j8d5d06a98fa2d4e0","lv":4},{"id":"j77ed70fd212c6d23","lv":4},{"id":"j48631b80860187e0","lv":4},{"id":"j8a091d4e1eb1eda2","lv":4},{"id":"jbd1753663355858b","lv":4},{"id":"j6f2d66c6dc6f9c61","lv":4},{"id":"j6bc131ab2332e224","lv":4},{"id":"j707e770d6aacad34","lv":4},{"id":"j659beba28a7dc7a6","lv":3},{"id":"jce0a56e89a23bbd2","lv":4},{"id":"j8fbb712e24df2157","lv":4},{"id":"j1db27c1cf4404177","lv":4},{"id":"j3dce3c98e3fd7370","lv":4},{"id":"jc4fff5991982b19e","lv":4},{"id":"jcc0b870502618c76","lv":4},{"id":"j2b1007d7ce77de09","lv":4},{"id":"j3ae2b5526cc848ec","lv":4},{"id":"j467d0ab135cdbce6","lv":1},{"id":"j2934639fbe5b3df4","lv":1},{"id":"jc2850a489b19be52","lv":1},{"id":"j946d0ef786060cbb","lv":1},{"id":"j895462742590461c","lv":4},{"id":"jb0486035592109d9","lv":4},{"id":"j16eaf9ab74419fe5","lv":4},{"id":"j2961c44ea1be5134","lv":4},{"id":"j37f2aded041ce279","lv":4},{"id":"j10cad82ac05c3c87","lv":4},{"id":"jd551cc25cc0078fc","lv":4},{"id":"jfb66daae0cce3f12","lv":4},{"id":"j8ed997bdf49cb967","lv":3},{"id":"j52e1036a8fc54879","lv":3},{"id":"jbc35223f6f5942b1","lv":2},{"id":"jc9a19e11a86fa093","lv":4},{"id":"j19c5623b2e293a91","lv":4},{"id":"jb86be6a8f52eda88","lv":4},{"id":"j5d970d9aab547b35","lv":4},{"id":"jcba45eb354c9dd44","lv":4},{"id":"j411f23e64eac9321","lv":4},{"id":"j5fd35b195a989fd9","lv":4},{"id":"j0dc2ec902c9e8fa9","lv":4},{"id":"je4108cde94a767e7","lv":4},{"id":"j120bc1dc61143a2b","lv":4},{"id":"j747f6c79289c4b34","lv":4},{"id":"ja45d10337d74a720","lv":1},{"id":"j652df5f65153913e","lv":2},{"id":"je7878f502c707597","lv":2},{"id":"j29fd3cb291641239","lv":4},{"id":"j095cd4c0a89e0ceb","lv":3},{"id":"j9de69208a90f67ce","lv":3},{"id":"j70aef9dc492d7acc","lv":3},{"id":"j5aff4942a3449e9e","lv":4},{"id":"j2e29098acef31c6d","lv":4},{"id":"jcbcc6bdab591bb0a","lv":2},{"id":"jcadf818dc7d7cb9d","lv":3},{"id":"jb7857ba8a6100242","lv":4},{"id":"jf5d5f15eb6d30c75","lv":2},{"id":"j6a2f75714218879c","lv":4},{"id":"j468ceed413f587e2","lv":4},{"id":"jb4d5ea02365f10fe","lv":4},{"id":"jd188b3d0def0ca7c","lv":4},{"id":"j206db625e7476c0e","lv":3},{"id":"j8adbb56b040a0630","lv":3},{"id":"j374b3af0203ada41","lv":1},{"id":"jd3c03ac0f8f37e6f","lv":3},{"id":"j319c7d32107af4e6","lv":2},{"id":"jd9cc6651e06e7d85","lv":4},{"id":"j1500168c60688553","lv":4},{"id":"jcbdb13eee440ad25","lv":4},{"id":"jeee6cce015510df5","lv":4},{"id":"jb3ec9f06e68aa3ce","lv":4},{"id":"j8271ca4d928f8534","lv":4},{"id":"jc1b19da7dc73ec92","lv":4},{"id":"je5f30073c947e661","lv":4},{"id":"j4ff873653569eca3","lv":4},{"id":"j5242c3f934d8f94c","lv":4},{"id":"jf2b7479a168b702f","lv":4},{"id":"j620e8db555480706","lv":4},{"id":"j114488d4ae533d63","lv":4},{"id":"j4e219580c4796dfe","lv":4},{"id":"jdd06fb5c6ff41a59","lv":4},{"id":"jce038a7ba16b02f7","lv":4},{"id":"j9d92de2b5c73053a","lv":4},{"id":"j187921e38d57876d","lv":4},{"id":"j8c5564b178752514","lv":4},{"id":"jf32fd7474a76c93b","lv":4},{"id":"j7493f87e1940f8a7","lv":4},{"id":"jfcb7e47d894c38fd","lv":4},{"id":"ja666b2f4c37a8146","lv":3},{"id":"j157db41c0c03830b","lv":2},{"id":"j6e14c945cf0702d8","lv":2},{"id":"j5e91300b90019797","lv":2},{"id":"j2d8d0b25a4990360","lv":2},{"id":"jcb0066ab25ccb890","lv":2},{"id":"jf7cac60e45628596","lv":2},{"id":"j9272309659acd4e8","lv":2},{"id":"ja1e71fa7b2a99adf","lv":2},{"id":"j642ff6c73febd976","lv":3},{"id":"jc0f8ae09b9950744","lv":1},{"id":"j900aa544df56a2c4","lv":2},{"id":"j35c9da6f3d17c23c","lv":3},{"id":"j47cc9c805166ea0e","lv":1},{"id":"jbab109ecf8ddbca9","lv":1},{"id":"jc74483af6220350f","lv":1},{"id":"jfa3d5a304e9b53b8","lv":1},{"id":"j67436a086bb00861","lv":1},{"id":"j0c55aec8683b801b","lv":1},{"id":"j369c8604b2e6f1bf","lv":3},{"id":"j01de6b514d1f2549","lv":3},{"id":"j69e50106973d8d60","lv":2},{"id":"j932e15c84bb92844","lv":2},{"id":"j042e4d884071a43f","lv":2},{"id":"j3d44e89b60aabe60","lv":2},{"id":"j3be79ffb485cbe95","lv":2},{"id":"jf19039a1b17d9fb2","lv":3},{"id":"jd2c4382970552564","lv":3},{"id":"jbf55752704a6be74","lv":2},{"id":"jc2a21699dae8be08","lv":3},{"id":"ja2959c2724509439","lv":3},{"id":"j048c5741eec57d5d","lv":3},{"id":"j01f974bb67b3f9a8","lv":2},{"id":"j33eba0232cf2d7d7","lv":1},{"id":"jb86fb91c59e3c778","lv":1},{"id":"j61c87a2573fdcee5","lv":2},{"id":"jfb14ec6532482029","lv":1},{"id":"j45807f35267e664a","lv":1},{"id":"jb2a4f028c99817c2","lv":2},{"id":"j166f5d0b6d1875be","lv":4},{"id":"jda7f405ca22810cf","lv":2},{"id":"j36e36044fc5e71df","lv":2},{"id":"ja7607519643b3a8f","lv":3},{"id":"j7c66c6e8dfd32fc5","lv":3},{"id":"j713a7912c2e33faa","lv":2},{"id":"j7340c81a5e974c1b","lv":4},{"id":"je514e9044240d1bf","lv":3},{"id":"jd6c29bee091d1109","lv":3},{"id":"j650ccfde242f65ca","lv":3},{"id":"j0859868927bff08d","lv":2},{"id":"jc167aee9a1d59501","lv":2},{"id":"ja1fc54c8118452cb","lv":2},{"id":"j6064cea33e437f7c","lv":1},{"id":"jce7c66f3f4819d9e","lv":1},{"id":"j23b4aca2bdc89bdf","lv":2},{"id":"j9dfe0e18162c5bdf","lv":1},{"id":"jf711d94d028bf9af","lv":2},{"id":"j04c191fa12355110","lv":2},{"id":"jc6bf36cf02cf59ba","lv":2},{"id":"j58a9c2904b63d141","lv":2},{"id":"ja703e2288e19c7b8","lv":2},{"id":"j982043fca62ff515","lv":2},{"id":"j0ca11a6575cea999","lv":3},{"id":"j1b783da2100f7dd2","lv":3},{"id":"jb10419aab1582231","lv":2},{"id":"jb2bcad3f6cb5341a","lv":2},{"id":"jf36d0c0df8ec1951","lv":2},{"id":"j9c0b46593e3174ef","lv":3},{"id":"j29cc076f215148ac","lv":2},{"id":"j88f83c067b181a10","lv":3},{"id":"j6eb57a04476d2445","lv":3},{"id":"j2e4fa6467c23d860","lv":1},{"id":"jfff1b08867a09b5d","lv":2},{"id":"j7a32c9e3ad7f1f3e","lv":2},{"id":"j258e3dd5f6064ffc","lv":3},{"id":"j77b33a5fa2640318","lv":1},{"id":"j709b54753ff174e8","lv":2},{"id":"j56ec0f1480f7e3a0","lv":2},{"id":"j2a18ca1fdc4a5a69","lv":2},{"id":"j97c507b2feb43b14","lv":2},{"id":"je29a7501ebeca89a","lv":2},{"id":"j6074971aa3c37dcb","lv":3},{"id":"jf217d1c262fb5893","lv":2},{"id":"jcf9e8c6611549e98","lv":2},{"id":"j693c2b27c3655d8b","lv":2},{"id":"ja4c862347b4beab7","lv":2},{"id":"j4e0c187e9db2aefd","lv":2},{"id":"j7a7a8ca3ca0feaf4","lv":3},{"id":"je88fdb4ab3119b86","lv":4},{"id":"j68809f722d802fea","lv":1},{"id":"j7c2b89bac846571e","lv":2},{"id":"je03c0192846741a0","lv":3},{"id":"j835927702c5ef20a","lv":2},{"id":"j5c5bbe15afbbb8e2","lv":2},{"id":"j311cd86e80674b69","lv":2},{"id":"j43faa683e79ae159","lv":2},{"id":"j44954ba9b401c2dc","lv":2},{"id":"j12f85da12e998102","lv":2},{"id":"j118bc368789477d7","lv":2},{"id":"j34585759e59c5dbe","lv":3},{"id":"jf76c9f5d2d3fa2cd","lv":3},{"id":"j4aabcc51f8e45de6","lv":3},{"id":"j67bdd10e42b47df2","lv":2},{"id":"j901c7636b2a200c3","lv":3},{"id":"j329bafcb9955f857","lv":3},{"id":"je58c32198a4c06a0","lv":3},{"id":"j3bcb52a3d02d1d16","lv":3},{"id":"jbff1d2fde8be33ba","lv":4},{"id":"j196b3412b55c3f12","lv":3},{"id":"j8d3570c24674eadf","lv":2},{"id":"j651f05ecf50e7b49","lv":2},{"id":"jdad450e0ce67bae1","lv":2},{"id":"jd08ac09190a6ac94","lv":3}];
REGISTER({unit:"62-01-01",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
