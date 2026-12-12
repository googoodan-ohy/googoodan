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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_537c2f581fb9";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j2d9f5f4aba530e2c":"j2d9f5f4aba530e2c","jf4a253eb9e642f90":"jf4a253eb9e642f90","jb6666381b2e63ccf":"jb6666381b2e63ccf","j5918f5ef143f014d":"j5918f5ef143f014d","j7d2e2d38cbb35b7c":"j7d2e2d38cbb35b7c","jc6651099fc5c4586":"jc6651099fc5c4586","j16bdc3a0d93b2e54":"j16bdc3a0d93b2e54","jbaddaa4c71022975":"jbaddaa4c71022975","jd609c9643d67b9d3":"jd609c9643d67b9d3","j97568d7884bd041c":"j97568d7884bd041c","jfe8428c53a1b8da3":"jfe8428c53a1b8da3","j3608daecc462dcf0":"j3608daecc462dcf0","j5a22db134a357c39":"j5a22db134a357c39","jab8194910f956562":"jab8194910f956562","j75b5ae454b406dd8":"j75b5ae454b406dd8","j9d75b4a341a390b6":"j9d75b4a341a390b6","jf9889948a0b40ab4":"jf9889948a0b40ab4","jdb08bb4036161431":"jdb08bb4036161431","ja94065ffa45177a9":"ja94065ffa45177a9","j607106b68f7470aa":"j607106b68f7470aa","j65ff4665d7d07417":"j65ff4665d7d07417","je3acc84888a9b19e":"je3acc84888a9b19e","jcf455a71eeea800f":"jcf455a71eeea800f","j2b7e44ac1dde6734":"j2b7e44ac1dde6734","j3aaaca7bcc2c658b":"j3aaaca7bcc2c658b","je65832d53ee25b4f":"je65832d53ee25b4f","je51c5501844ad246":"je51c5501844ad246","j3f1d09720b5f04b8":"j3f1d09720b5f04b8","j5c3aab38b06a2e4e":"j5c3aab38b06a2e4e","j8317da59ff144953":"j8317da59ff144953","j916dbfc3ce437c3d":"j916dbfc3ce437c3d","j531bfd312f965d26":"j531bfd312f965d26","je57663e6255cd749":"je57663e6255cd749","j47b0f9fe1f37276d":"j47b0f9fe1f37276d","jdca1bcf94d244912":"jdca1bcf94d244912","j96176794c99ae15e":"j96176794c99ae15e","j46945e161eb6d159":"j46945e161eb6d159","jc4eee4df694fe82a":"jc4eee4df694fe82a","jcdd1802fec3b813f":"jcdd1802fec3b813f","j3defe3b466c6a5f2":"j3defe3b466c6a5f2","jea5640143be6c7cd":"jea5640143be6c7cd","j4274c4df6f7d85bc":"j4274c4df6f7d85bc","j60802cbd923366f7":"j60802cbd923366f7","je15986ece2767c6c":"je15986ece2767c6c","j92366d6b9e9b4a22":"j92366d6b9e9b4a22","jd0c156b4b472943d":"jd0c156b4b472943d","j01eb13571c3e7e88":"j01eb13571c3e7e88","jbb39e7ab71ee10b0":"jbb39e7ab71ee10b0","jb4671d07a0e334c7":"jb4671d07a0e334c7","j4ff9be8092ffa5ab":"j4ff9be8092ffa5ab","j431af90b8865f093":"j431af90b8865f093","jedef6a4d63e98e7d":"jedef6a4d63e98e7d","j1c75b2f230c3a49a":"j1c75b2f230c3a49a","jaa3742334cb234ec":"jaa3742334cb234ec","j823410df83540daf":"j823410df83540daf","jd02dfaf74b14b16c":"jd02dfaf74b14b16c","j5e9a24913d7f228d":"j5e9a24913d7f228d","jcd01818a6cf21e4c":"jcd01818a6cf21e4c","j0e0d8a709416cffa":"j0e0d8a709416cffa","j97f9af354e1f3e5a":"j97f9af354e1f3e5a","j455b5f1e5d65f35e":"j455b5f1e5d65f35e","jc4434d7811eaaea8":"jc4434d7811eaaea8","jb3b91f6563cc7dd4":"jb3b91f6563cc7dd4","j132f39b35d40aaa3":"j132f39b35d40aaa3","j516077752d004a64":"j516077752d004a64","j66b3cb85270d0c06":"j66b3cb85270d0c06","jd610f159e2ced71f":"jd610f159e2ced71f","j56a1c4a10fc63f7c":"j56a1c4a10fc63f7c","j6c7252ced72c227d":"j6c7252ced72c227d","j05ad763be6b57f24":"j05ad763be6b57f24","j2ab6c4ddc05ac8fd":"j2ab6c4ddc05ac8fd","j0493cadeb8760f13":"j0493cadeb8760f13","jf6fcc4a438088767":"jf6fcc4a438088767","j1558235b3431d977":"j1558235b3431d977","jfe8b03f03d33cfac":"jfe8b03f03d33cfac","j0d829b5ed495da27":"j0d829b5ed495da27","jb8a18ba001a3ed59":"jb8a18ba001a3ed59","j2eb47fa75886c11c":"j2eb47fa75886c11c","j9b7d6f40e8e2ece6":"j9b7d6f40e8e2ece6","ja148a729a73316c8":"ja148a729a73316c8","j1fdfa4f07ffee6e4":"j1fdfa4f07ffee6e4","jf80cb367f1f30022":"jf80cb367f1f30022","j8b03aa04f0c2d336":"j8b03aa04f0c2d336","je11fd42f982ef868":"je11fd42f982ef868","jfecc218025bf0991":"jfecc218025bf0991","jb0f467bf46979a6d":"jb0f467bf46979a6d","j56fba88223f79b69":"j56fba88223f79b69","jde8032d7ba4fbcfa":"jde8032d7ba4fbcfa","j8d43c5b78d557222":"j8d43c5b78d557222","j7f216761ebb4190c":"j7f216761ebb4190c","j950ffff2ed09d4a6":"j950ffff2ed09d4a6","j86a6a93947c89f85":"j86a6a93947c89f85","ja5c4ed907e6dc97c":"ja5c4ed907e6dc97c","jf72d2d5bcaa2d358":"jf72d2d5bcaa2d358","j15c589c97567bd93":"j15c589c97567bd93","j0bac64f1ead67cf3":"j0bac64f1ead67cf3","j390edd7ddac4fcc4":"j390edd7ddac4fcc4","jb4d061a3865d5064":"jb4d061a3865d5064","j0473658a5e9d0c16":"j0473658a5e9d0c16","je042fde900668fef":"je042fde900668fef","j9fceadb91882cb6c":"j9fceadb91882cb6c","j39c67ed9eefabd9b":"j39c67ed9eefabd9b","j9298b01903dbde75":"j9298b01903dbde75","jd58b573e9e3a5638":"jd58b573e9e3a5638","j26c6a3a86ca6d26f":"j26c6a3a86ca6d26f","jb324dbb5b6c68252":"jb324dbb5b6c68252","j2c72f773730c57af":"j2c72f773730c57af","j009079a7a8483d08":"j009079a7a8483d08","j0c9fa9d859415137":"j0c9fa9d859415137","j629164bf75e4e9a0":"j629164bf75e4e9a0","jd1449873d1e72506":"jd1449873d1e72506","jeb2cf04f798d62ae":"jeb2cf04f798d62ae","j4b6dcbede6982076":"j4b6dcbede6982076","jb640c1681138d40e":"jb640c1681138d40e","j0486b5263756ddf0":"j0486b5263756ddf0","jdd0bd5ab2c65a020":"jdd0bd5ab2c65a020","j5c803c9c6903d2e6":"j5c803c9c6903d2e6","j24de9a31bc04bf4f":"j24de9a31bc04bf4f"};const TYPES=[{"id":"j2d9f5f4aba530e2c","lv":4},{"id":"jf4a253eb9e642f90","lv":3},{"id":"jb6666381b2e63ccf","lv":4},{"id":"j5918f5ef143f014d","lv":4},{"id":"j7d2e2d38cbb35b7c","lv":4},{"id":"jc6651099fc5c4586","lv":4},{"id":"j16bdc3a0d93b2e54","lv":4},{"id":"jbaddaa4c71022975","lv":4},{"id":"jd609c9643d67b9d3","lv":4},{"id":"j97568d7884bd041c","lv":4},{"id":"jfe8428c53a1b8da3","lv":4},{"id":"j3608daecc462dcf0","lv":4},{"id":"j5a22db134a357c39","lv":4},{"id":"jab8194910f956562","lv":3},{"id":"j75b5ae454b406dd8","lv":4},{"id":"j9d75b4a341a390b6","lv":4},{"id":"jf9889948a0b40ab4","lv":3},{"id":"jdb08bb4036161431","lv":4},{"id":"ja94065ffa45177a9","lv":4},{"id":"j607106b68f7470aa","lv":4},{"id":"j65ff4665d7d07417","lv":3},{"id":"je3acc84888a9b19e","lv":4},{"id":"jcf455a71eeea800f","lv":4},{"id":"j2b7e44ac1dde6734","lv":4},{"id":"j3aaaca7bcc2c658b","lv":4},{"id":"je65832d53ee25b4f","lv":4},{"id":"je51c5501844ad246","lv":4},{"id":"j3f1d09720b5f04b8","lv":4},{"id":"j5c3aab38b06a2e4e","lv":4},{"id":"j8317da59ff144953","lv":4},{"id":"j916dbfc3ce437c3d","lv":3},{"id":"j531bfd312f965d26","lv":3},{"id":"je57663e6255cd749","lv":4},{"id":"j47b0f9fe1f37276d","lv":4},{"id":"jdca1bcf94d244912","lv":4},{"id":"j96176794c99ae15e","lv":4},{"id":"j46945e161eb6d159","lv":4},{"id":"jc4eee4df694fe82a","lv":4},{"id":"jcdd1802fec3b813f","lv":4},{"id":"j3defe3b466c6a5f2","lv":2},{"id":"jea5640143be6c7cd","lv":2},{"id":"j4274c4df6f7d85bc","lv":4},{"id":"j60802cbd923366f7","lv":1},{"id":"je15986ece2767c6c","lv":3},{"id":"j92366d6b9e9b4a22","lv":1},{"id":"jd0c156b4b472943d","lv":2},{"id":"j01eb13571c3e7e88","lv":4},{"id":"jbb39e7ab71ee10b0","lv":1},{"id":"jb4671d07a0e334c7","lv":2},{"id":"j4ff9be8092ffa5ab","lv":1},{"id":"j431af90b8865f093","lv":2},{"id":"jedef6a4d63e98e7d","lv":4},{"id":"j1c75b2f230c3a49a","lv":1},{"id":"jaa3742334cb234ec","lv":2},{"id":"j823410df83540daf","lv":2},{"id":"jd02dfaf74b14b16c","lv":2},{"id":"j5e9a24913d7f228d","lv":2},{"id":"jcd01818a6cf21e4c","lv":3},{"id":"j0e0d8a709416cffa","lv":3},{"id":"j97f9af354e1f3e5a","lv":3},{"id":"j455b5f1e5d65f35e","lv":3},{"id":"jc4434d7811eaaea8","lv":3},{"id":"jb3b91f6563cc7dd4","lv":2},{"id":"j132f39b35d40aaa3","lv":3},{"id":"j516077752d004a64","lv":4},{"id":"j66b3cb85270d0c06","lv":3},{"id":"jd610f159e2ced71f","lv":4},{"id":"j56a1c4a10fc63f7c","lv":3},{"id":"j6c7252ced72c227d","lv":3},{"id":"j05ad763be6b57f24","lv":3},{"id":"j2ab6c4ddc05ac8fd","lv":3},{"id":"j0493cadeb8760f13","lv":4},{"id":"jf6fcc4a438088767","lv":2},{"id":"j1558235b3431d977","lv":2},{"id":"jfe8b03f03d33cfac","lv":2},{"id":"j0d829b5ed495da27","lv":2},{"id":"jb8a18ba001a3ed59","lv":3},{"id":"j2eb47fa75886c11c","lv":1},{"id":"j9b7d6f40e8e2ece6","lv":4},{"id":"ja148a729a73316c8","lv":3},{"id":"j1fdfa4f07ffee6e4","lv":4},{"id":"jf80cb367f1f30022","lv":2},{"id":"j8b03aa04f0c2d336","lv":3},{"id":"je11fd42f982ef868","lv":2},{"id":"jfecc218025bf0991","lv":3},{"id":"jb0f467bf46979a6d","lv":3},{"id":"j56fba88223f79b69","lv":4},{"id":"jde8032d7ba4fbcfa","lv":3},{"id":"j8d43c5b78d557222","lv":3},{"id":"j7f216761ebb4190c","lv":3},{"id":"j950ffff2ed09d4a6","lv":3},{"id":"j86a6a93947c89f85","lv":3},{"id":"ja5c4ed907e6dc97c","lv":4},{"id":"jf72d2d5bcaa2d358","lv":3},{"id":"j15c589c97567bd93","lv":3},{"id":"j0bac64f1ead67cf3","lv":3},{"id":"j390edd7ddac4fcc4","lv":2},{"id":"jb4d061a3865d5064","lv":3},{"id":"j0473658a5e9d0c16","lv":4},{"id":"je042fde900668fef","lv":2},{"id":"j9fceadb91882cb6c","lv":2},{"id":"j39c67ed9eefabd9b","lv":2},{"id":"j9298b01903dbde75","lv":3},{"id":"jd58b573e9e3a5638","lv":3},{"id":"j26c6a3a86ca6d26f","lv":3},{"id":"jb324dbb5b6c68252","lv":3},{"id":"j2c72f773730c57af","lv":4},{"id":"j009079a7a8483d08","lv":3},{"id":"j0c9fa9d859415137","lv":4},{"id":"j629164bf75e4e9a0","lv":4},{"id":"jd1449873d1e72506","lv":3},{"id":"jeb2cf04f798d62ae","lv":4},{"id":"j4b6dcbede6982076","lv":4},{"id":"jb640c1681138d40e","lv":4},{"id":"j0486b5263756ddf0","lv":4},{"id":"jdd0bd5ab2c65a020","lv":4},{"id":"j5c803c9c6903d2e6","lv":3},{"id":"j24de9a31bc04bf4f","lv":4}];
REGISTER({unit:"52-01-02",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
