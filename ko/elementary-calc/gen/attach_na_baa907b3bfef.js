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
const P="native_1cd2b2933c25844fddd3",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_baa907b3bfef";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"jff46c2cbbb0ecafd":"jff46c2cbbb0ecafd","j0ee9ab35a5c5751a":"j0ee9ab35a5c5751a","jd1cff3ee0c2e197a":"jd1cff3ee0c2e197a","j834eb487bed091ba":"j834eb487bed091ba","je9e3a178e4b0cd67":"je9e3a178e4b0cd67","j23862d8f3ce93154":"j23862d8f3ce93154","jdec2394390bf2c8c":"jdec2394390bf2c8c","jf9dc330bc5ef6272":"jf9dc330bc5ef6272","j453bcd861807b372":"j453bcd861807b372","jcc101367a719cdcd":"jcc101367a719cdcd","jfcc4fc2fe6cfa90f":"jfcc4fc2fe6cfa90f","j32c08a6142680a25":"j32c08a6142680a25","jb72e77e2b4f1403c":"jb72e77e2b4f1403c","jaf73e4aa822eff6c":"jaf73e4aa822eff6c","jf21670091e323621":"jf21670091e323621","j33d21931a885b481":"j33d21931a885b481","j1f29217e3efad706":"j1f29217e3efad706","jece01733bf44b703":"jece01733bf44b703","jcde4706ebf27e213":"jcde4706ebf27e213","j6b433c8dbe153f21":"j6b433c8dbe153f21","j3dea95d63e3ee0d2":"j3dea95d63e3ee0d2","jbd1451c137ccecd7":"jbd1451c137ccecd7","j71e8411795d94781":"j71e8411795d94781","j8e722452dbb7f0f4":"j8e722452dbb7f0f4","j309b3880207893f9":"j309b3880207893f9","j30eac2fc9834a5e5":"j30eac2fc9834a5e5","j0cf272a146e9d047":"j0cf272a146e9d047","j5cf8f2a531796339":"j5cf8f2a531796339","j61612228e0375921":"j61612228e0375921","j146eb3a115b67c02":"j146eb3a115b67c02","jfd57a450977d7242":"jfd57a450977d7242","j0fdc0f7d259c532b":"j0fdc0f7d259c532b","jc5f3f9bf9e6159cd":"jc5f3f9bf9e6159cd","jd48f558ae8373f11":"jd48f558ae8373f11","j49ba79547397ab83":"j49ba79547397ab83","j32845cd2d4b1b82f":"j32845cd2d4b1b82f","j6b311cdd033114ba":"j6b311cdd033114ba","j84912bacde7bba1f":"j84912bacde7bba1f","j63e98370341a9fab":"j63e98370341a9fab","jd7c3a1f3ccff909a":"jd7c3a1f3ccff909a","j63a586ece254bed0":"j63a586ece254bed0","jc793fc34037ae153":"jc793fc34037ae153","j379cb420987dfd02":"j379cb420987dfd02","j9b8a841e76217a47":"j9b8a841e76217a47","jdc6361650d3d71ab":"jdc6361650d3d71ab","j28697fb46712b4fa":"j28697fb46712b4fa","j58bb17513a84701b":"j58bb17513a84701b","jeaa1289f652aeaf4":"jeaa1289f652aeaf4","j870bdc73e1e21bd1":"j870bdc73e1e21bd1","j62e75aca8af64108":"j62e75aca8af64108","j9ee5ff298e02de70":"j9ee5ff298e02de70","j7e218fade0fb6e96":"j7e218fade0fb6e96","j06c046f683a9202b":"j06c046f683a9202b","jbf5019f22b2a2e1c":"jbf5019f22b2a2e1c","j17b48ea6dd72f822":"j17b48ea6dd72f822","j52177a1421a7bd57":"j52177a1421a7bd57","j3c8bc5c68a928f50":"j3c8bc5c68a928f50","j2779369bca2cd331":"j2779369bca2cd331","j2acb3c68be92dbd2":"j2acb3c68be92dbd2","j0cfb77f0895cd156":"j0cfb77f0895cd156","jcae895f5931a68a9":"jcae895f5931a68a9","j43dd7457d11ebab8":"j43dd7457d11ebab8","jdfb6c02990e5b765":"jdfb6c02990e5b765","jf6856c01f2a9458e":"jf6856c01f2a9458e","jfe62f083becbec8b":"jfe62f083becbec8b","j5b2421e580441c78":"j5b2421e580441c78","jb85ef87e0b1736c6":"jb85ef87e0b1736c6","j631b81eb203a0618":"j631b81eb203a0618","j38b4f4c6f88f8a29":"j38b4f4c6f88f8a29","j41dc0d0094e735e0":"j41dc0d0094e735e0","j04ca71c6a11fe881":"j04ca71c6a11fe881","j55d7c794c3755be1":"j55d7c794c3755be1","jd1e890136ca647ef":"jd1e890136ca647ef","jfb9eff0ae36425a3":"jfb9eff0ae36425a3","j29c9966727876fa7":"j29c9966727876fa7","j5a2d64f74f924cbb":"j5a2d64f74f924cbb","j2cc7ab4e4b07a395":"j2cc7ab4e4b07a395","ja3cdc87714fe2832":"ja3cdc87714fe2832","j1ba6b826844974be":"j1ba6b826844974be","j9c39be0c5b00ec4e":"j9c39be0c5b00ec4e","j101311a8384cf1c9":"j101311a8384cf1c9","j144fee442bb5e8d8":"j144fee442bb5e8d8","j3cb9c0ecb2fda3ba":"j3cb9c0ecb2fda3ba","jd9fa0fe18d171092":"jd9fa0fe18d171092","j7c1451f846c0bbbb":"j7c1451f846c0bbbb","j01d258941c3d5ac0":"j01d258941c3d5ac0","j662f3db949420bb3":"j662f3db949420bb3","j5f8a1d707529832a":"j5f8a1d707529832a","j709a63882aab4f75":"j709a63882aab4f75","je86a450ef11b9671":"je86a450ef11b9671","jb6b16d8d8c22c6c2":"jb6b16d8d8c22c6c2","j2f69296845735af2":"j2f69296845735af2","jd8d1e98285c71f63":"jd8d1e98285c71f63","j8d123dd218282218":"j8d123dd218282218","j07e4eddeb699c7a7":"j07e4eddeb699c7a7","jc8c1a64016c7bddb":"jc8c1a64016c7bddb","jabb98890bd7bca14":"jabb98890bd7bca14","j2634e2c28216a2a0":"j2634e2c28216a2a0","ja2b6d6f2428efbdd":"ja2b6d6f2428efbdd","jc78bfff205d42078":"jc78bfff205d42078","j2ecd0fd3f2260922":"j2ecd0fd3f2260922","jf94cd608d54aa224":"jf94cd608d54aa224","j620963c1710e7302":"j620963c1710e7302","j7dd83f010e3be171":"j7dd83f010e3be171","j34b5cbeaea34a30b":"j34b5cbeaea34a30b","j791cd3dd4b60cb86":"j791cd3dd4b60cb86","j358f67e5910d0391":"j358f67e5910d0391","jbe6674be9d127009":"jbe6674be9d127009","j5953530fa50631c6":"j5953530fa50631c6","j512d796955dcbf6a":"j512d796955dcbf6a","j6f1095876687bbd5":"j6f1095876687bbd5","jcc50156b64b11527":"jcc50156b64b11527","jfaefe6d4a0f9354a":"jfaefe6d4a0f9354a","j784f7d146cd574db":"j784f7d146cd574db","jd95ef55e54263237":"jd95ef55e54263237","jf25a3bb4fabd8f64":"jf25a3bb4fabd8f64","j3d7660dc6f3055a4":"j3d7660dc6f3055a4","j0aeac584f36ec146":"j0aeac584f36ec146","je0b0c8acefa27ec6":"je0b0c8acefa27ec6"};const TYPES=[{"id":"jff46c2cbbb0ecafd","lv":4},{"id":"j0ee9ab35a5c5751a","lv":4},{"id":"jd1cff3ee0c2e197a","lv":4},{"id":"j834eb487bed091ba","lv":4},{"id":"je9e3a178e4b0cd67","lv":4},{"id":"j23862d8f3ce93154","lv":4},{"id":"jdec2394390bf2c8c","lv":4},{"id":"jf9dc330bc5ef6272","lv":4},{"id":"j453bcd861807b372","lv":4},{"id":"jcc101367a719cdcd","lv":4},{"id":"jfcc4fc2fe6cfa90f","lv":4},{"id":"j32c08a6142680a25","lv":4},{"id":"jb72e77e2b4f1403c","lv":4},{"id":"jaf73e4aa822eff6c","lv":4},{"id":"jf21670091e323621","lv":4},{"id":"j33d21931a885b481","lv":4},{"id":"j1f29217e3efad706","lv":4},{"id":"jece01733bf44b703","lv":2},{"id":"jcde4706ebf27e213","lv":4},{"id":"j6b433c8dbe153f21","lv":4},{"id":"j3dea95d63e3ee0d2","lv":4},{"id":"jbd1451c137ccecd7","lv":4},{"id":"j71e8411795d94781","lv":4},{"id":"j8e722452dbb7f0f4","lv":3},{"id":"j309b3880207893f9","lv":3},{"id":"j30eac2fc9834a5e5","lv":4},{"id":"j0cf272a146e9d047","lv":4},{"id":"j5cf8f2a531796339","lv":3},{"id":"j61612228e0375921","lv":4},{"id":"j146eb3a115b67c02","lv":4},{"id":"jfd57a450977d7242","lv":4},{"id":"j0fdc0f7d259c532b","lv":4},{"id":"jc5f3f9bf9e6159cd","lv":4},{"id":"jd48f558ae8373f11","lv":3},{"id":"j49ba79547397ab83","lv":4},{"id":"j32845cd2d4b1b82f","lv":4},{"id":"j6b311cdd033114ba","lv":4},{"id":"j84912bacde7bba1f","lv":3},{"id":"j63e98370341a9fab","lv":4},{"id":"jd7c3a1f3ccff909a","lv":3},{"id":"j63a586ece254bed0","lv":4},{"id":"jc793fc34037ae153","lv":3},{"id":"j379cb420987dfd02","lv":4},{"id":"j9b8a841e76217a47","lv":4},{"id":"jdc6361650d3d71ab","lv":2},{"id":"j28697fb46712b4fa","lv":4},{"id":"j58bb17513a84701b","lv":3},{"id":"jeaa1289f652aeaf4","lv":3},{"id":"j870bdc73e1e21bd1","lv":4},{"id":"j62e75aca8af64108","lv":4},{"id":"j9ee5ff298e02de70","lv":3},{"id":"j7e218fade0fb6e96","lv":3},{"id":"j06c046f683a9202b","lv":2},{"id":"jbf5019f22b2a2e1c","lv":1},{"id":"j17b48ea6dd72f822","lv":2},{"id":"j52177a1421a7bd57","lv":2},{"id":"j3c8bc5c68a928f50","lv":3},{"id":"j2779369bca2cd331","lv":2},{"id":"j2acb3c68be92dbd2","lv":3},{"id":"j0cfb77f0895cd156","lv":2},{"id":"jcae895f5931a68a9","lv":2},{"id":"j43dd7457d11ebab8","lv":2},{"id":"jdfb6c02990e5b765","lv":2},{"id":"jf6856c01f2a9458e","lv":1},{"id":"jfe62f083becbec8b","lv":2},{"id":"j5b2421e580441c78","lv":2},{"id":"jb85ef87e0b1736c6","lv":1},{"id":"j631b81eb203a0618","lv":2},{"id":"j38b4f4c6f88f8a29","lv":1},{"id":"j41dc0d0094e735e0","lv":4},{"id":"j04ca71c6a11fe881","lv":4},{"id":"j55d7c794c3755be1","lv":4},{"id":"jd1e890136ca647ef","lv":4},{"id":"jfb9eff0ae36425a3","lv":4},{"id":"j29c9966727876fa7","lv":3},{"id":"j5a2d64f74f924cbb","lv":4},{"id":"j2cc7ab4e4b07a395","lv":3},{"id":"ja3cdc87714fe2832","lv":2},{"id":"j1ba6b826844974be","lv":4},{"id":"j9c39be0c5b00ec4e","lv":2},{"id":"j101311a8384cf1c9","lv":3},{"id":"j144fee442bb5e8d8","lv":3},{"id":"j3cb9c0ecb2fda3ba","lv":3},{"id":"jd9fa0fe18d171092","lv":3},{"id":"j7c1451f846c0bbbb","lv":3},{"id":"j01d258941c3d5ac0","lv":2},{"id":"j662f3db949420bb3","lv":3},{"id":"j5f8a1d707529832a","lv":3},{"id":"j709a63882aab4f75","lv":3},{"id":"je86a450ef11b9671","lv":2},{"id":"jb6b16d8d8c22c6c2","lv":2},{"id":"j2f69296845735af2","lv":2},{"id":"jd8d1e98285c71f63","lv":2},{"id":"j8d123dd218282218","lv":3},{"id":"j07e4eddeb699c7a7","lv":3},{"id":"jc8c1a64016c7bddb","lv":2},{"id":"jabb98890bd7bca14","lv":3},{"id":"j2634e2c28216a2a0","lv":1},{"id":"ja2b6d6f2428efbdd","lv":3},{"id":"jc78bfff205d42078","lv":4},{"id":"j2ecd0fd3f2260922","lv":3},{"id":"jf94cd608d54aa224","lv":2},{"id":"j620963c1710e7302","lv":4},{"id":"j7dd83f010e3be171","lv":2},{"id":"j34b5cbeaea34a30b","lv":1},{"id":"j791cd3dd4b60cb86","lv":4},{"id":"j358f67e5910d0391","lv":2},{"id":"jbe6674be9d127009","lv":4},{"id":"j5953530fa50631c6","lv":1},{"id":"j512d796955dcbf6a","lv":2},{"id":"j6f1095876687bbd5","lv":4},{"id":"jcc50156b64b11527","lv":4},{"id":"jfaefe6d4a0f9354a","lv":3},{"id":"j784f7d146cd574db","lv":3},{"id":"jd95ef55e54263237","lv":3},{"id":"jf25a3bb4fabd8f64","lv":4},{"id":"j3d7660dc6f3055a4","lv":3},{"id":"j0aeac584f36ec146","lv":3},{"id":"je0b0c8acefa27ec6","lv":3}];
REGISTER({unit:"51-06-04",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
