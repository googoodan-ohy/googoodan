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
const P="native_31f6ae7d0d8effca988f",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_dcaf850132f4";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j2975b5d2eef7c355":"j2975b5d2eef7c355","ja05751606679d987":"ja05751606679d987","j25541e3d94b5c551":"j25541e3d94b5c551","jbb06274a44c83661":"jbb06274a44c83661","jf146222ba0635e3e":"jf146222ba0635e3e","jc03644ec4c3fd7a6":"jc03644ec4c3fd7a6","jf2ac0eab0ec94442":"jf2ac0eab0ec94442","j3a7df83851d43c84":"j3a7df83851d43c84","j076799ae949c329b":"j076799ae949c329b","j2f78aab16789043e":"j2f78aab16789043e","j396656dc9380ce0b":"j396656dc9380ce0b","ja36341fb2c3463e0":"ja36341fb2c3463e0","j842828b3c7479d27":"j842828b3c7479d27","jd9e2c97d72eaa261":"jd9e2c97d72eaa261","j9a3b83119f24b843":"j9a3b83119f24b843","j2a4ad10f68a1a354":"j2a4ad10f68a1a354","j7a7e13583f492fa0":"j7a7e13583f492fa0","j1720c6b761f77e46":"j1720c6b761f77e46","j02150144bbe0d99b":"j02150144bbe0d99b","j17244cb7e67895b4":"j17244cb7e67895b4","j5a49cf8a11975ad4":"j5a49cf8a11975ad4","jc7fe88f3c4ecf74a":"jc7fe88f3c4ecf74a","ja6deeb9ae95766e2":"ja6deeb9ae95766e2","j0fd1d6ea93ac3abd":"j0fd1d6ea93ac3abd","jf3e9656b1988e902":"jf3e9656b1988e902","jdfd9495b57ad4b6a":"jdfd9495b57ad4b6a","j958736be117808be":"j958736be117808be","jdad2088d6be4e9e0":"jdad2088d6be4e9e0","jf6ae7d0fa43dcc4d":"jf6ae7d0fa43dcc4d","j2e4289bac1fe568d":"j2e4289bac1fe568d","j028397a075f54bff":"j028397a075f54bff","j0c8b16c0b9dd8df2":"j0c8b16c0b9dd8df2","je9306890088039c8":"je9306890088039c8","jd7fc2988d2f42d6e":"jd7fc2988d2f42d6e","j5290902e681c0cdc":"j5290902e681c0cdc","ja8cf98a3f5db9369":"ja8cf98a3f5db9369","j6e311c7d790cae1b":"j6e311c7d790cae1b","j96d9a441cbf04012":"j96d9a441cbf04012","jb5bdf63cecb374ed":"jb5bdf63cecb374ed","jae85c426f1922d40":"jae85c426f1922d40","j7619bc6bd910401a":"j7619bc6bd910401a","j95ac08a5aae001a4":"j95ac08a5aae001a4","j53eca087c0a95ea1":"j53eca087c0a95ea1","j30a28766c6b193ee":"j30a28766c6b193ee","j4e8affd802b51fe0":"j4e8affd802b51fe0","j11de72bfc642aa90":"j11de72bfc642aa90","j704a6846d0aa5e40":"j704a6846d0aa5e40","j065802d878b9c94d":"j065802d878b9c94d","j73422512ec48649c":"j73422512ec48649c","jef17fb857c874300":"jef17fb857c874300","j1e861b42af05312a":"j1e861b42af05312a","j4e17d37b21369962":"j4e17d37b21369962","j04de9ba4c7fdc3a2":"j04de9ba4c7fdc3a2","j4d837f7dc3ee5251":"j4d837f7dc3ee5251","jf74bf5f7587259d6":"jf74bf5f7587259d6","j7991c7771bd55279":"j7991c7771bd55279","jf7602a94ae2a7a11":"jf7602a94ae2a7a11","jef1dea635df8097c":"jef1dea635df8097c","j6dcccc1ae0733998":"j6dcccc1ae0733998","j104bc253168c9b55":"j104bc253168c9b55","j7a2e65d3c0a1600b":"j7a2e65d3c0a1600b","j298b2eb394470491":"j298b2eb394470491","j6ce52b1ecb1d164e":"j6ce52b1ecb1d164e","j8ca6f2d55d8d9071":"j8ca6f2d55d8d9071","j359375972bd35f30":"j359375972bd35f30","j7043bf1fa3c0bbcd":"j7043bf1fa3c0bbcd","j283c0c284ab311b6":"j283c0c284ab311b6","j61c90fc6a7fbe684":"j61c90fc6a7fbe684","j07144a50eccf05a2":"j07144a50eccf05a2","j6bf983ef529f03db":"j6bf983ef529f03db","j73af9864c93d7ac5":"j73af9864c93d7ac5","j5d7a78793a64cc12":"j5d7a78793a64cc12","je29ab43d37043966":"je29ab43d37043966","j85a46baeec921950":"j85a46baeec921950","j82c4ba7546e9780b":"j82c4ba7546e9780b","jb4639cb53e468f3a":"jb4639cb53e468f3a","jb01cbf1bc63e38f8":"jb01cbf1bc63e38f8","j29407925f7e094e5":"j29407925f7e094e5","jf0f9c0a4de99dd80":"jf0f9c0a4de99dd80","jd7e789262132271e":"jd7e789262132271e","jf492755ef0481783":"jf492755ef0481783","j6d3c6b0f583db6d3":"j6d3c6b0f583db6d3","j38103b5b58e73442":"j38103b5b58e73442","j7d0856eea6aed0fb":"j7d0856eea6aed0fb","jc9c9f075782ece92":"jc9c9f075782ece92","j8f392b7f19b59dc9":"j8f392b7f19b59dc9","j3eacd5d233475d86":"j3eacd5d233475d86","j7b9a1b0e4b7f9168":"j7b9a1b0e4b7f9168","j059526a903db5242":"j059526a903db5242","j2c50555d55fe73f8":"j2c50555d55fe73f8","ja514263a9ba01e61":"ja514263a9ba01e61","j42f38f205ee17399":"j42f38f205ee17399","j04a01123ec27d9ef":"j04a01123ec27d9ef","jbaa933e4eddf6af2":"jbaa933e4eddf6af2","j48b231713c919509":"j48b231713c919509","j6475afd9cbe06f71":"j6475afd9cbe06f71","jc874c3f11c1bc9fd":"jc874c3f11c1bc9fd","je35c2a230633b5a7":"je35c2a230633b5a7"};const TYPES=[{"id":"j2975b5d2eef7c355","lv":4},{"id":"ja05751606679d987","lv":3},{"id":"j25541e3d94b5c551","lv":3},{"id":"jbb06274a44c83661","lv":3},{"id":"jf146222ba0635e3e","lv":3},{"id":"jc03644ec4c3fd7a6","lv":4},{"id":"jf2ac0eab0ec94442","lv":4},{"id":"j3a7df83851d43c84","lv":2},{"id":"j076799ae949c329b","lv":3},{"id":"j2f78aab16789043e","lv":3},{"id":"j396656dc9380ce0b","lv":4},{"id":"ja36341fb2c3463e0","lv":4},{"id":"j842828b3c7479d27","lv":3},{"id":"jd9e2c97d72eaa261","lv":3},{"id":"j9a3b83119f24b843","lv":2},{"id":"j2a4ad10f68a1a354","lv":1},{"id":"j7a7e13583f492fa0","lv":3},{"id":"j1720c6b761f77e46","lv":4},{"id":"j02150144bbe0d99b","lv":4},{"id":"j17244cb7e67895b4","lv":4},{"id":"j5a49cf8a11975ad4","lv":4},{"id":"jc7fe88f3c4ecf74a","lv":2},{"id":"ja6deeb9ae95766e2","lv":4},{"id":"j0fd1d6ea93ac3abd","lv":4},{"id":"jf3e9656b1988e902","lv":3},{"id":"jdfd9495b57ad4b6a","lv":1},{"id":"j958736be117808be","lv":2},{"id":"jdad2088d6be4e9e0","lv":4},{"id":"jf6ae7d0fa43dcc4d","lv":4},{"id":"j2e4289bac1fe568d","lv":3},{"id":"j028397a075f54bff","lv":4},{"id":"j0c8b16c0b9dd8df2","lv":4},{"id":"je9306890088039c8","lv":3},{"id":"jd7fc2988d2f42d6e","lv":4},{"id":"j5290902e681c0cdc","lv":4},{"id":"ja8cf98a3f5db9369","lv":3},{"id":"j6e311c7d790cae1b","lv":2},{"id":"j96d9a441cbf04012","lv":4},{"id":"jb5bdf63cecb374ed","lv":1},{"id":"jae85c426f1922d40","lv":3},{"id":"j7619bc6bd910401a","lv":2},{"id":"j95ac08a5aae001a4","lv":1},{"id":"j53eca087c0a95ea1","lv":2},{"id":"j30a28766c6b193ee","lv":2},{"id":"j4e8affd802b51fe0","lv":3},{"id":"j11de72bfc642aa90","lv":4},{"id":"j704a6846d0aa5e40","lv":4},{"id":"j065802d878b9c94d","lv":4},{"id":"j73422512ec48649c","lv":2},{"id":"jef17fb857c874300","lv":1},{"id":"j1e861b42af05312a","lv":1},{"id":"j4e17d37b21369962","lv":1},{"id":"j04de9ba4c7fdc3a2","lv":4},{"id":"j4d837f7dc3ee5251","lv":3},{"id":"jf74bf5f7587259d6","lv":3},{"id":"j7991c7771bd55279","lv":4},{"id":"jf7602a94ae2a7a11","lv":3},{"id":"jef1dea635df8097c","lv":2},{"id":"j6dcccc1ae0733998","lv":1},{"id":"j104bc253168c9b55","lv":1},{"id":"j7a2e65d3c0a1600b","lv":1},{"id":"j298b2eb394470491","lv":2},{"id":"j6ce52b1ecb1d164e","lv":1},{"id":"j8ca6f2d55d8d9071","lv":3},{"id":"j359375972bd35f30","lv":2},{"id":"j7043bf1fa3c0bbcd","lv":1},{"id":"j283c0c284ab311b6","lv":4},{"id":"j61c90fc6a7fbe684","lv":4},{"id":"j07144a50eccf05a2","lv":3},{"id":"j6bf983ef529f03db","lv":2},{"id":"j73af9864c93d7ac5","lv":3},{"id":"j5d7a78793a64cc12","lv":3},{"id":"je29ab43d37043966","lv":4},{"id":"j85a46baeec921950","lv":1},{"id":"j82c4ba7546e9780b","lv":1},{"id":"jb4639cb53e468f3a","lv":1},{"id":"jb01cbf1bc63e38f8","lv":1},{"id":"j29407925f7e094e5","lv":1},{"id":"jf0f9c0a4de99dd80","lv":3},{"id":"jd7e789262132271e","lv":2},{"id":"jf492755ef0481783","lv":1},{"id":"j6d3c6b0f583db6d3","lv":1},{"id":"j38103b5b58e73442","lv":1},{"id":"j7d0856eea6aed0fb","lv":1},{"id":"jc9c9f075782ece92","lv":1},{"id":"j8f392b7f19b59dc9","lv":1},{"id":"j3eacd5d233475d86","lv":3},{"id":"j7b9a1b0e4b7f9168","lv":1},{"id":"j059526a903db5242","lv":3},{"id":"j2c50555d55fe73f8","lv":3},{"id":"ja514263a9ba01e61","lv":2},{"id":"j42f38f205ee17399","lv":1},{"id":"j04a01123ec27d9ef","lv":1},{"id":"jbaa933e4eddf6af2","lv":1},{"id":"j48b231713c919509","lv":2},{"id":"j6475afd9cbe06f71","lv":2},{"id":"jc874c3f11c1bc9fd","lv":3},{"id":"je35c2a230633b5a7","lv":3}];
REGISTER({unit:"61-05-01",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
