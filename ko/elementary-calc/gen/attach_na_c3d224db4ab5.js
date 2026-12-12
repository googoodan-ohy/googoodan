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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_c3d224db4ab5";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"jfc621d3c809f2fb6":"jfc621d3c809f2fb6","j441c7a8ffaa2a191":"j441c7a8ffaa2a191","jf66760c10bb67fc3":"jf66760c10bb67fc3","j148a6a6dfc58ad3d":"j148a6a6dfc58ad3d","j3026cfaa50e7fcaa":"j3026cfaa50e7fcaa","j379a130be9029b9b":"j379a130be9029b9b","jecd2c6e539f833ae":"jecd2c6e539f833ae","j8c3cad477144907a":"j8c3cad477144907a","ja7acb30a621b9065":"ja7acb30a621b9065","j3571c1cedf752ada":"j3571c1cedf752ada","j366aa9a061bd3da3":"j366aa9a061bd3da3","j2fa554f97f07c280":"j2fa554f97f07c280","j9a13890605e0c0ed":"j9a13890605e0c0ed","j0c036e37c17bbb51":"j0c036e37c17bbb51","jfb2f2030b45ebfd5":"jfb2f2030b45ebfd5","j3f97d35c5e8f58b2":"j3f97d35c5e8f58b2","jd098c826a5533a9d":"jd098c826a5533a9d","j3aa0d10690f9b4fe":"j3aa0d10690f9b4fe","j91960231ea7280b7":"j91960231ea7280b7","j973e1a96717ca14f":"j973e1a96717ca14f","j949142db82d72b87":"j949142db82d72b87","j96b66ea68d394313":"j96b66ea68d394313","jbb40fd0fb9dc447f":"jbb40fd0fb9dc447f","j528b76d1bd3eb8f0":"j528b76d1bd3eb8f0","j955b6ceade358bb5":"j955b6ceade358bb5","j2501d2b80ac0a813":"j2501d2b80ac0a813","j50026fc94f7a2dd7":"j50026fc94f7a2dd7","jcc29693dae0feb31":"jcc29693dae0feb31","j79d8f8a5fd8825fd":"j79d8f8a5fd8825fd","j64db43eb96168064":"j64db43eb96168064","j3b541382a855b96f":"j3b541382a855b96f","jb0a8d39810694954":"jb0a8d39810694954","j263521607a3ad9bb":"j263521607a3ad9bb","jcc8d9a6c81c86ff2":"jcc8d9a6c81c86ff2","j0353cf275dbe9c81":"j0353cf275dbe9c81","j48b91725b075eaba":"j48b91725b075eaba","j6ed43b4d0205612d":"j6ed43b4d0205612d","j2eff6cb7bdf11d46":"j2eff6cb7bdf11d46","ja3d193b5d1732a35":"ja3d193b5d1732a35","j4885780f4e663485":"j4885780f4e663485","j20991a166a55919e":"j20991a166a55919e","j80dedae48080a135":"j80dedae48080a135","j59e5e784c3171c18":"j59e5e784c3171c18","jd8fd12f14b4a58dc":"jd8fd12f14b4a58dc","j278c28bdba2770fa":"j278c28bdba2770fa","j5294a2408628f753":"j5294a2408628f753","j58a84878bdfe10d1":"j58a84878bdfe10d1","j60cbc6e6edce47c3":"j60cbc6e6edce47c3","j2402dff01fb87221":"j2402dff01fb87221","j51bb4c6ad3414e48":"j51bb4c6ad3414e48","j217c0878cbed4fbe":"j217c0878cbed4fbe","j1151e20769d72fb5":"j1151e20769d72fb5","ja31ad1a57074b5a2":"ja31ad1a57074b5a2","j734a456521c33e22":"j734a456521c33e22","ja98b4ddd91f9e864":"ja98b4ddd91f9e864","jd7a8fc1f357e64af":"jd7a8fc1f357e64af","j7579fb0a378bc7a1":"j7579fb0a378bc7a1","jc80b22cd52bbcad1":"jc80b22cd52bbcad1","j5d0c6a543b1f1b14":"j5d0c6a543b1f1b14","jfe10bd88d6b1243a":"jfe10bd88d6b1243a","ja63acbe2a710b6f1":"ja63acbe2a710b6f1","j222590081968a0f7":"j222590081968a0f7","j8481a07d3fdfef19":"j8481a07d3fdfef19","j9b38011274255a77":"j9b38011274255a77","je32f00c7f1878f8e":"je32f00c7f1878f8e","j86ab251f9e9f98f3":"j86ab251f9e9f98f3","jaecaadb5a62856d0":"jaecaadb5a62856d0","j77131737ab9091f8":"j77131737ab9091f8","jf64fd57fefc0975e":"jf64fd57fefc0975e","j405ea51a7b9c226f":"j405ea51a7b9c226f","j1572ab01cf1e17a7":"j1572ab01cf1e17a7","j62a62d31d8017f07":"j62a62d31d8017f07","j4da01c807738f699":"j4da01c807738f699","jeb96a6e2ef7a4e97":"jeb96a6e2ef7a4e97","j6066e648799b1f7b":"j6066e648799b1f7b","j0d8012ec651a621a":"j0d8012ec651a621a","j5c330e33b3864a04":"j5c330e33b3864a04","j37e6f7e799d0c30d":"j37e6f7e799d0c30d","j1ee2ebd63748ccfb":"j1ee2ebd63748ccfb","j80204485ac7bfb35":"j80204485ac7bfb35","j283df41d77d2e8d1":"j283df41d77d2e8d1","jba628bc0d6e15c23":"jba628bc0d6e15c23","jb48209587fa48f05":"jb48209587fa48f05","j08ab3907fde5702f":"j08ab3907fde5702f","j0dc7411585e40de3":"j0dc7411585e40de3","j14073601a902b455":"j14073601a902b455","jca14f457e86b263e":"jca14f457e86b263e","jf4ea63cc94ad1fba":"jf4ea63cc94ad1fba","j68f68a20fc32d8fa":"j68f68a20fc32d8fa","jbcfef8543aec4450":"jbcfef8543aec4450","j8cb704bce8638eaa":"j8cb704bce8638eaa","j76ea7522e0468e9c":"j76ea7522e0468e9c","jcb36018ef51922e8":"jcb36018ef51922e8","j0517696e2fb17730":"j0517696e2fb17730","j3d11c85831cc1c98":"j3d11c85831cc1c98","j8555c1abd4132110":"j8555c1abd4132110","jbaadfb27252470df":"jbaadfb27252470df","j3ab00aacec360bd2":"j3ab00aacec360bd2","j61a78515fe1ed8e9":"j61a78515fe1ed8e9","jb06a7e57c3b13370":"jb06a7e57c3b13370","j212d0d0c5c92c68b":"j212d0d0c5c92c68b","jb173e942903cd1a7":"jb173e942903cd1a7","j117f0323bd11c469":"j117f0323bd11c469","j23eaf5077f45d753":"j23eaf5077f45d753","jb7f26df275aa0753":"jb7f26df275aa0753","j2ea3d4ec1ea73f38":"j2ea3d4ec1ea73f38","ja89df73eb31f5539":"ja89df73eb31f5539","j52729276c437c72d":"j52729276c437c72d","jcb2319d85da5c41d":"jcb2319d85da5c41d","jf70ec37c55a874b4":"jf70ec37c55a874b4","j0b2e04c855ce261b":"j0b2e04c855ce261b","jd66d0800f5c96a3f":"jd66d0800f5c96a3f","jbcbabc8194d8853a":"jbcbabc8194d8853a","j5bbc93241e534b35":"j5bbc93241e534b35","j80e0c14fa6c4550e":"j80e0c14fa6c4550e","j2fa6c69d39592fad":"j2fa6c69d39592fad","jb5f76ffc008d577d":"jb5f76ffc008d577d","j68c04d9151ef6b87":"j68c04d9151ef6b87","j3eee115f82b9a67c":"j3eee115f82b9a67c","jc4403ff822d22646":"jc4403ff822d22646","jf2305dc4717d0fe2":"jf2305dc4717d0fe2","je5639fcf658c8dcf":"je5639fcf658c8dcf"};const TYPES=[{"id":"jfc621d3c809f2fb6","lv":3},{"id":"j441c7a8ffaa2a191","lv":2},{"id":"jf66760c10bb67fc3","lv":4},{"id":"j148a6a6dfc58ad3d","lv":4},{"id":"j3026cfaa50e7fcaa","lv":1},{"id":"j379a130be9029b9b","lv":3},{"id":"jecd2c6e539f833ae","lv":3},{"id":"j8c3cad477144907a","lv":3},{"id":"ja7acb30a621b9065","lv":2},{"id":"j3571c1cedf752ada","lv":2},{"id":"j366aa9a061bd3da3","lv":2},{"id":"j2fa554f97f07c280","lv":3},{"id":"j9a13890605e0c0ed","lv":3},{"id":"j0c036e37c17bbb51","lv":3},{"id":"jfb2f2030b45ebfd5","lv":3},{"id":"j3f97d35c5e8f58b2","lv":3},{"id":"jd098c826a5533a9d","lv":4},{"id":"j3aa0d10690f9b4fe","lv":3},{"id":"j91960231ea7280b7","lv":3},{"id":"j973e1a96717ca14f","lv":4},{"id":"j949142db82d72b87","lv":3},{"id":"j96b66ea68d394313","lv":3},{"id":"jbb40fd0fb9dc447f","lv":4},{"id":"j528b76d1bd3eb8f0","lv":4},{"id":"j955b6ceade358bb5","lv":4},{"id":"j2501d2b80ac0a813","lv":3},{"id":"j50026fc94f7a2dd7","lv":3},{"id":"jcc29693dae0feb31","lv":3},{"id":"j79d8f8a5fd8825fd","lv":4},{"id":"j64db43eb96168064","lv":4},{"id":"j3b541382a855b96f","lv":4},{"id":"jb0a8d39810694954","lv":4},{"id":"j263521607a3ad9bb","lv":4},{"id":"jcc8d9a6c81c86ff2","lv":3},{"id":"j0353cf275dbe9c81","lv":3},{"id":"j48b91725b075eaba","lv":2},{"id":"j6ed43b4d0205612d","lv":4},{"id":"j2eff6cb7bdf11d46","lv":4},{"id":"ja3d193b5d1732a35","lv":3},{"id":"j4885780f4e663485","lv":4},{"id":"j20991a166a55919e","lv":4},{"id":"j80dedae48080a135","lv":3},{"id":"j59e5e784c3171c18","lv":3},{"id":"jd8fd12f14b4a58dc","lv":3},{"id":"j278c28bdba2770fa","lv":3},{"id":"j5294a2408628f753","lv":3},{"id":"j58a84878bdfe10d1","lv":1},{"id":"j60cbc6e6edce47c3","lv":1},{"id":"j2402dff01fb87221","lv":2},{"id":"j51bb4c6ad3414e48","lv":2},{"id":"j217c0878cbed4fbe","lv":3},{"id":"j1151e20769d72fb5","lv":2},{"id":"ja31ad1a57074b5a2","lv":2},{"id":"j734a456521c33e22","lv":3},{"id":"ja98b4ddd91f9e864","lv":3},{"id":"jd7a8fc1f357e64af","lv":2},{"id":"j7579fb0a378bc7a1","lv":4},{"id":"jc80b22cd52bbcad1","lv":4},{"id":"j5d0c6a543b1f1b14","lv":2},{"id":"jfe10bd88d6b1243a","lv":3},{"id":"ja63acbe2a710b6f1","lv":4},{"id":"j222590081968a0f7","lv":4},{"id":"j8481a07d3fdfef19","lv":1},{"id":"j9b38011274255a77","lv":2},{"id":"je32f00c7f1878f8e","lv":1},{"id":"j86ab251f9e9f98f3","lv":2},{"id":"jaecaadb5a62856d0","lv":2},{"id":"j77131737ab9091f8","lv":1},{"id":"jf64fd57fefc0975e","lv":2},{"id":"j405ea51a7b9c226f","lv":2},{"id":"j1572ab01cf1e17a7","lv":1},{"id":"j62a62d31d8017f07","lv":2},{"id":"j4da01c807738f699","lv":3},{"id":"jeb96a6e2ef7a4e97","lv":3},{"id":"j6066e648799b1f7b","lv":4},{"id":"j0d8012ec651a621a","lv":2},{"id":"j5c330e33b3864a04","lv":2},{"id":"j37e6f7e799d0c30d","lv":2},{"id":"j1ee2ebd63748ccfb","lv":4},{"id":"j80204485ac7bfb35","lv":4},{"id":"j283df41d77d2e8d1","lv":3},{"id":"jba628bc0d6e15c23","lv":4},{"id":"jb48209587fa48f05","lv":3},{"id":"j08ab3907fde5702f","lv":3},{"id":"j0dc7411585e40de3","lv":4},{"id":"j14073601a902b455","lv":3},{"id":"jca14f457e86b263e","lv":4},{"id":"jf4ea63cc94ad1fba","lv":3},{"id":"j68f68a20fc32d8fa","lv":2},{"id":"jbcfef8543aec4450","lv":3},{"id":"j8cb704bce8638eaa","lv":2},{"id":"j76ea7522e0468e9c","lv":2},{"id":"jcb36018ef51922e8","lv":4},{"id":"j0517696e2fb17730","lv":3},{"id":"j3d11c85831cc1c98","lv":3},{"id":"j8555c1abd4132110","lv":3},{"id":"jbaadfb27252470df","lv":4},{"id":"j3ab00aacec360bd2","lv":4},{"id":"j61a78515fe1ed8e9","lv":4},{"id":"jb06a7e57c3b13370","lv":3},{"id":"j212d0d0c5c92c68b","lv":4},{"id":"jb173e942903cd1a7","lv":4},{"id":"j117f0323bd11c469","lv":4},{"id":"j23eaf5077f45d753","lv":2},{"id":"jb7f26df275aa0753","lv":3},{"id":"j2ea3d4ec1ea73f38","lv":1},{"id":"ja89df73eb31f5539","lv":3},{"id":"j52729276c437c72d","lv":1},{"id":"jcb2319d85da5c41d","lv":3},{"id":"jf70ec37c55a874b4","lv":2},{"id":"j0b2e04c855ce261b","lv":2},{"id":"jd66d0800f5c96a3f","lv":1},{"id":"jbcbabc8194d8853a","lv":2},{"id":"j5bbc93241e534b35","lv":2},{"id":"j80e0c14fa6c4550e","lv":3},{"id":"j2fa6c69d39592fad","lv":2},{"id":"jb5f76ffc008d577d","lv":1},{"id":"j68c04d9151ef6b87","lv":1},{"id":"j3eee115f82b9a67c","lv":4},{"id":"jc4403ff822d22646","lv":2},{"id":"jf2305dc4717d0fe2","lv":3},{"id":"je5639fcf658c8dcf","lv":2}];
REGISTER({unit:"61-06-03",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
