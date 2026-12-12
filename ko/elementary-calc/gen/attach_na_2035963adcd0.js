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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_2035963adcd0";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j1b00f1bc2f776147":"j1b00f1bc2f776147","jda68b52705d3d878":"jda68b52705d3d878","j5a98c5acd46a190a":"j5a98c5acd46a190a","jec57b45433be75e7":"jec57b45433be75e7","j3f4e13f7dba7a213":"j3f4e13f7dba7a213","jc1787aedec063d14":"jc1787aedec063d14","j09c9e5ab696ba3cc":"j09c9e5ab696ba3cc","j983ebf39b268c000":"j983ebf39b268c000","j578a1a396901a4a6":"j578a1a396901a4a6","j0cd67b419a68479a":"j0cd67b419a68479a","j593207dca348fbb4":"j593207dca348fbb4","j5f20a7ae1354b41d":"j5f20a7ae1354b41d","jab14195eef29b98d":"jab14195eef29b98d","jb81bbb02d2e5addb":"jb81bbb02d2e5addb","j2bd1b6f6cff0a4ce":"j2bd1b6f6cff0a4ce","j1cb20785c2cdd189":"j1cb20785c2cdd189","j1cc346f01e0bf750":"j1cc346f01e0bf750","j3eda3e20331cf96f":"j3eda3e20331cf96f","j19deff0d62c31213":"j19deff0d62c31213","j7cb9ff8b47631af1":"j7cb9ff8b47631af1","j73db481db7eec982":"j73db481db7eec982","j1741dbd7bfe7fb1e":"j1741dbd7bfe7fb1e","jcfc7f51536547552":"jcfc7f51536547552","j9c5e3c793d2c504e":"j9c5e3c793d2c504e","j82e7c63a9b8b6a49":"j82e7c63a9b8b6a49","jbe841950a8bc95a0":"jbe841950a8bc95a0","j03fb74cca5b0926a":"j03fb74cca5b0926a","jd083561740eb48d5":"jd083561740eb48d5","j2870c0969246e6e5":"j2870c0969246e6e5","j2bce627760461a86":"j2bce627760461a86","j020bc3edf18074ad":"j020bc3edf18074ad","j4aa63d41f3a98e9b":"j4aa63d41f3a98e9b","jbaa43634d4ca2f5c":"jbaa43634d4ca2f5c","j0586e9c13ced8437":"j0586e9c13ced8437","jacf4d9c51753a346":"jacf4d9c51753a346","j258c3e3af449b315":"j258c3e3af449b315","j2b2f57a6ef78f506":"j2b2f57a6ef78f506","j0d03f19df29581a6":"j0d03f19df29581a6","j1740cef3d6cb65cb":"j1740cef3d6cb65cb","j9104dbe86712278a":"j9104dbe86712278a","jf308a46cb951b08a":"jf308a46cb951b08a","j5a74b2fba846f4cd":"j5a74b2fba846f4cd","jd9fba8808943b988":"jd9fba8808943b988","jb8403e34e5b633c6":"jb8403e34e5b633c6","j729158a927701f8a":"j729158a927701f8a","j752537b9fa6fc220":"j752537b9fa6fc220","jdccdb06dcd6dc05f":"jdccdb06dcd6dc05f","ja64303348e8e038d":"ja64303348e8e038d","jf958b181058a8c48":"jf958b181058a8c48","j906366129ab12fb4":"j906366129ab12fb4","j43b4951246bd74ca":"j43b4951246bd74ca","j1013e88d107d0df8":"j1013e88d107d0df8","j74065b671af5d252":"j74065b671af5d252","jba2cea0739bf9500":"jba2cea0739bf9500","j3b5bdd5c14ec76ce":"j3b5bdd5c14ec76ce","j4a66469facb8a653":"j4a66469facb8a653","jfe1b8913b934728a":"jfe1b8913b934728a","jedc9c56d14ff57e3":"jedc9c56d14ff57e3","jc77d8152bd7f059c":"jc77d8152bd7f059c","j24f4e898859cc58b":"j24f4e898859cc58b","ja41111ed906c685f":"ja41111ed906c685f","j5c9f4c31c668b1d5":"j5c9f4c31c668b1d5","j56c27c16206994fe":"j56c27c16206994fe","jfa127d9f40a655f0":"jfa127d9f40a655f0","j798d5436f91eda85":"j798d5436f91eda85","j092e437d03f9fb53":"j092e437d03f9fb53","j5fdcf41dca77fcd6":"j5fdcf41dca77fcd6","j9f7ae9bdce78b1ce":"j9f7ae9bdce78b1ce","jcd1c6d01ed24167d":"jcd1c6d01ed24167d","jd750f0e14decd71b":"jd750f0e14decd71b","jcb5726d2451a7e39":"jcb5726d2451a7e39","jcc376d55243686ad":"jcc376d55243686ad","j60e394d5b615a52e":"j60e394d5b615a52e","j3eb1a20dca6448f2":"j3eb1a20dca6448f2","j6ebc3ad6c93d8af6":"j6ebc3ad6c93d8af6","j70d268c9985d0435":"j70d268c9985d0435","j81a749e32a03d3cd":"j81a749e32a03d3cd","j1faa658faffd48b5":"j1faa658faffd48b5","jee9bf565fdc8ab87":"jee9bf565fdc8ab87","j9f6165d4a8bd3032":"j9f6165d4a8bd3032","j487f04d7980a6698":"j487f04d7980a6698","ja1a86c26b12fb605":"ja1a86c26b12fb605","ja8c4affd78bf3e7e":"ja8c4affd78bf3e7e","j200c09da9cd44585":"j200c09da9cd44585","jd1a94d7851c9fb41":"jd1a94d7851c9fb41","j3d834242374dbd09":"j3d834242374dbd09","jcafc90b1e124b203":"jcafc90b1e124b203","j8433a87135bcc4cc":"j8433a87135bcc4cc","jcda3dfa9ee8a7efd":"jcda3dfa9ee8a7efd","j7f419d8768a276bb":"j7f419d8768a276bb","jf99d5b823c659206":"jf99d5b823c659206","j5d4f518983f841a9":"j5d4f518983f841a9","j30dc5c4ddf340d64":"j30dc5c4ddf340d64","j6f9d34503da9a231":"j6f9d34503da9a231","j316e3a6c9f6c6e2d":"j316e3a6c9f6c6e2d","j26fe4059a322bd11":"j26fe4059a322bd11","ja623cd2768b0304c":"ja623cd2768b0304c","jc057aa226aecd1e1":"jc057aa226aecd1e1","j88d5e9083813fab6":"j88d5e9083813fab6","jbdddb717794337e9":"jbdddb717794337e9","jd0cbfba9716ffe6c":"jd0cbfba9716ffe6c","jeb133626410888e8":"jeb133626410888e8","ja7201f2007482310":"ja7201f2007482310","j047f24ed2d4db5f6":"j047f24ed2d4db5f6","j63fbbcc21dc86ceb":"j63fbbcc21dc86ceb","jb7e6258fc03de8b6":"jb7e6258fc03de8b6","j575b4b8b97ae87fa":"j575b4b8b97ae87fa","jcdb2d5ebbdf79650":"jcdb2d5ebbdf79650","j5b02384fca7e9dac":"j5b02384fca7e9dac","j16c8c2410a5494df":"j16c8c2410a5494df","j7e977358214e5ad6":"j7e977358214e5ad6","j4183f1107dce1aa4":"j4183f1107dce1aa4","j182fe93ccd8b06a4":"j182fe93ccd8b06a4","j21095973727b268f":"j21095973727b268f","jc3958b60e94c8eb6":"jc3958b60e94c8eb6","ja3c2ecf5598398ca":"ja3c2ecf5598398ca","j354fe16d18efa1c0":"j354fe16d18efa1c0","jd4a077ba03408f4a":"jd4a077ba03408f4a","j0a3ba1f1a9474a92":"j0a3ba1f1a9474a92","jb807554351742a7b":"jb807554351742a7b","j35acd26a54cf6c50":"j35acd26a54cf6c50","j0b7656f6bcbcb38d":"j0b7656f6bcbcb38d","j3351f776223d66e6":"j3351f776223d66e6","j9da70f7e49035280":"j9da70f7e49035280","je9c3308e7eb5a388":"je9c3308e7eb5a388","j18b1b29888b3f4c0":"j18b1b29888b3f4c0","j3e653f5b60dba89b":"j3e653f5b60dba89b","jdb70e25082a6282f":"jdb70e25082a6282f","j219c3833ce3d088b":"j219c3833ce3d088b","j000d6ef18c5a07d0":"j000d6ef18c5a07d0","jc160dcecb8784030":"jc160dcecb8784030","jade837401d7aa11e":"jade837401d7aa11e","j7cdf5779fda76628":"j7cdf5779fda76628","j71c2020947d7f471":"j71c2020947d7f471","jb42d1075f3f38a7c":"jb42d1075f3f38a7c","jcef751bd099ddfe1":"jcef751bd099ddfe1","j8245ab877fa8ce81":"j8245ab877fa8ce81","jcd2d4e93c04c35cc":"jcd2d4e93c04c35cc","j6155dbf6aa9d0726":"j6155dbf6aa9d0726","j36f6b910eb49023b":"j36f6b910eb49023b","j4392ef3dbd1d2b8a":"j4392ef3dbd1d2b8a","j0f023df73eb637a0":"j0f023df73eb637a0","j4f81a598d256c7d3":"j4f81a598d256c7d3","j5287caf35e6e4353":"j5287caf35e6e4353","j1b0230e2b0d7e1c5":"j1b0230e2b0d7e1c5","jd476431f0536e967":"jd476431f0536e967","jf51cce787e703333":"jf51cce787e703333","j33fe41cf2d266019":"j33fe41cf2d266019","j9dfe0d46850f63c4":"j9dfe0d46850f63c4","j5f4c283c1c731357":"j5f4c283c1c731357","j10585e9b0d53604f":"j10585e9b0d53604f","j076dd412d2548632":"j076dd412d2548632","j7d98cebb84baf3c8":"j7d98cebb84baf3c8","jf02e5e2bfbedf881":"jf02e5e2bfbedf881","j02b2e1168340702b":"j02b2e1168340702b","j7e1f028eb134ec65":"j7e1f028eb134ec65","j7534b9405d2a7b58":"j7534b9405d2a7b58","jd21fce5816b34f79":"jd21fce5816b34f79","jeba0cf9cf52d999c":"jeba0cf9cf52d999c","ja85023d8acd51ad2":"ja85023d8acd51ad2","j113c554e463c197a":"j113c554e463c197a","j77051ca2f4489fc4":"j77051ca2f4489fc4","j25d5f59139f5e0bd":"j25d5f59139f5e0bd","jf2e2d2b0976b1ef0":"jf2e2d2b0976b1ef0","jd0edeba25a61cbf8":"jd0edeba25a61cbf8","j368daf46e660b5ee":"j368daf46e660b5ee","j8e22429cdb444d69":"j8e22429cdb444d69"};const TYPES=[{"id":"j1b00f1bc2f776147","lv":3},{"id":"jda68b52705d3d878","lv":2},{"id":"j5a98c5acd46a190a","lv":4},{"id":"jec57b45433be75e7","lv":4},{"id":"j3f4e13f7dba7a213","lv":3},{"id":"jc1787aedec063d14","lv":4},{"id":"j09c9e5ab696ba3cc","lv":4},{"id":"j983ebf39b268c000","lv":3},{"id":"j578a1a396901a4a6","lv":2},{"id":"j0cd67b419a68479a","lv":4},{"id":"j593207dca348fbb4","lv":4},{"id":"j5f20a7ae1354b41d","lv":2},{"id":"jab14195eef29b98d","lv":3},{"id":"jb81bbb02d2e5addb","lv":2},{"id":"j2bd1b6f6cff0a4ce","lv":3},{"id":"j1cb20785c2cdd189","lv":3},{"id":"j1cc346f01e0bf750","lv":3},{"id":"j3eda3e20331cf96f","lv":3},{"id":"j19deff0d62c31213","lv":1},{"id":"j7cb9ff8b47631af1","lv":3},{"id":"j73db481db7eec982","lv":3},{"id":"j1741dbd7bfe7fb1e","lv":2},{"id":"jcfc7f51536547552","lv":2},{"id":"j9c5e3c793d2c504e","lv":2},{"id":"j82e7c63a9b8b6a49","lv":2},{"id":"jbe841950a8bc95a0","lv":3},{"id":"j03fb74cca5b0926a","lv":2},{"id":"jd083561740eb48d5","lv":4},{"id":"j2870c0969246e6e5","lv":3},{"id":"j2bce627760461a86","lv":4},{"id":"j020bc3edf18074ad","lv":3},{"id":"j4aa63d41f3a98e9b","lv":4},{"id":"jbaa43634d4ca2f5c","lv":4},{"id":"j0586e9c13ced8437","lv":4},{"id":"jacf4d9c51753a346","lv":4},{"id":"j258c3e3af449b315","lv":2},{"id":"j2b2f57a6ef78f506","lv":3},{"id":"j0d03f19df29581a6","lv":3},{"id":"j1740cef3d6cb65cb","lv":2},{"id":"j9104dbe86712278a","lv":2},{"id":"jf308a46cb951b08a","lv":3},{"id":"j5a74b2fba846f4cd","lv":3},{"id":"jd9fba8808943b988","lv":4},{"id":"jb8403e34e5b633c6","lv":3},{"id":"j729158a927701f8a","lv":4},{"id":"j752537b9fa6fc220","lv":4},{"id":"jdccdb06dcd6dc05f","lv":4},{"id":"ja64303348e8e038d","lv":4},{"id":"jf958b181058a8c48","lv":4},{"id":"j906366129ab12fb4","lv":4},{"id":"j43b4951246bd74ca","lv":4},{"id":"j1013e88d107d0df8","lv":4},{"id":"j74065b671af5d252","lv":4},{"id":"jba2cea0739bf9500","lv":3},{"id":"j3b5bdd5c14ec76ce","lv":3},{"id":"j4a66469facb8a653","lv":1},{"id":"jfe1b8913b934728a","lv":4},{"id":"jedc9c56d14ff57e3","lv":4},{"id":"jc77d8152bd7f059c","lv":4},{"id":"j24f4e898859cc58b","lv":3},{"id":"ja41111ed906c685f","lv":4},{"id":"j5c9f4c31c668b1d5","lv":4},{"id":"j56c27c16206994fe","lv":4},{"id":"jfa127d9f40a655f0","lv":3},{"id":"j798d5436f91eda85","lv":4},{"id":"j092e437d03f9fb53","lv":4},{"id":"j5fdcf41dca77fcd6","lv":3},{"id":"j9f7ae9bdce78b1ce","lv":3},{"id":"jcd1c6d01ed24167d","lv":1},{"id":"jd750f0e14decd71b","lv":4},{"id":"jcb5726d2451a7e39","lv":4},{"id":"jcc376d55243686ad","lv":4},{"id":"j60e394d5b615a52e","lv":2},{"id":"j3eb1a20dca6448f2","lv":2},{"id":"j6ebc3ad6c93d8af6","lv":2},{"id":"j70d268c9985d0435","lv":2},{"id":"j81a749e32a03d3cd","lv":2},{"id":"j1faa658faffd48b5","lv":1},{"id":"jee9bf565fdc8ab87","lv":1},{"id":"j9f6165d4a8bd3032","lv":1},{"id":"j487f04d7980a6698","lv":4},{"id":"ja1a86c26b12fb605","lv":4},{"id":"ja8c4affd78bf3e7e","lv":4},{"id":"j200c09da9cd44585","lv":3},{"id":"jd1a94d7851c9fb41","lv":2},{"id":"j3d834242374dbd09","lv":3},{"id":"jcafc90b1e124b203","lv":2},{"id":"j8433a87135bcc4cc","lv":3},{"id":"jcda3dfa9ee8a7efd","lv":4},{"id":"j7f419d8768a276bb","lv":4},{"id":"jf99d5b823c659206","lv":3},{"id":"j5d4f518983f841a9","lv":3},{"id":"j30dc5c4ddf340d64","lv":2},{"id":"j6f9d34503da9a231","lv":4},{"id":"j316e3a6c9f6c6e2d","lv":2},{"id":"j26fe4059a322bd11","lv":2},{"id":"ja623cd2768b0304c","lv":1},{"id":"jc057aa226aecd1e1","lv":1},{"id":"j88d5e9083813fab6","lv":1},{"id":"jbdddb717794337e9","lv":4},{"id":"jd0cbfba9716ffe6c","lv":1},{"id":"jeb133626410888e8","lv":4},{"id":"ja7201f2007482310","lv":1},{"id":"j047f24ed2d4db5f6","lv":1},{"id":"j63fbbcc21dc86ceb","lv":4},{"id":"jb7e6258fc03de8b6","lv":4},{"id":"j575b4b8b97ae87fa","lv":2},{"id":"jcdb2d5ebbdf79650","lv":2},{"id":"j5b02384fca7e9dac","lv":4},{"id":"j16c8c2410a5494df","lv":3},{"id":"j7e977358214e5ad6","lv":1},{"id":"j4183f1107dce1aa4","lv":1},{"id":"j182fe93ccd8b06a4","lv":1},{"id":"j21095973727b268f","lv":1},{"id":"jc3958b60e94c8eb6","lv":1},{"id":"ja3c2ecf5598398ca","lv":4},{"id":"j354fe16d18efa1c0","lv":4},{"id":"jd4a077ba03408f4a","lv":4},{"id":"j0a3ba1f1a9474a92","lv":3},{"id":"jb807554351742a7b","lv":3},{"id":"j35acd26a54cf6c50","lv":1},{"id":"j0b7656f6bcbcb38d","lv":2},{"id":"j3351f776223d66e6","lv":3},{"id":"j9da70f7e49035280","lv":2},{"id":"je9c3308e7eb5a388","lv":2},{"id":"j18b1b29888b3f4c0","lv":1},{"id":"j3e653f5b60dba89b","lv":1},{"id":"jdb70e25082a6282f","lv":3},{"id":"j219c3833ce3d088b","lv":2},{"id":"j000d6ef18c5a07d0","lv":2},{"id":"jc160dcecb8784030","lv":2},{"id":"jade837401d7aa11e","lv":4},{"id":"j7cdf5779fda76628","lv":4},{"id":"j71c2020947d7f471","lv":4},{"id":"jb42d1075f3f38a7c","lv":4},{"id":"jcef751bd099ddfe1","lv":4},{"id":"j8245ab877fa8ce81","lv":1},{"id":"jcd2d4e93c04c35cc","lv":1},{"id":"j6155dbf6aa9d0726","lv":3},{"id":"j36f6b910eb49023b","lv":2},{"id":"j4392ef3dbd1d2b8a","lv":1},{"id":"j0f023df73eb637a0","lv":2},{"id":"j4f81a598d256c7d3","lv":1},{"id":"j5287caf35e6e4353","lv":1},{"id":"j1b0230e2b0d7e1c5","lv":2},{"id":"jd476431f0536e967","lv":1},{"id":"jf51cce787e703333","lv":2},{"id":"j33fe41cf2d266019","lv":1},{"id":"j9dfe0d46850f63c4","lv":2},{"id":"j5f4c283c1c731357","lv":4},{"id":"j10585e9b0d53604f","lv":2},{"id":"j076dd412d2548632","lv":2},{"id":"j7d98cebb84baf3c8","lv":2},{"id":"jf02e5e2bfbedf881","lv":2},{"id":"j02b2e1168340702b","lv":1},{"id":"j7e1f028eb134ec65","lv":2},{"id":"j7534b9405d2a7b58","lv":1},{"id":"jd21fce5816b34f79","lv":3},{"id":"jeba0cf9cf52d999c","lv":1},{"id":"ja85023d8acd51ad2","lv":1},{"id":"j113c554e463c197a","lv":1},{"id":"j77051ca2f4489fc4","lv":2},{"id":"j25d5f59139f5e0bd","lv":2},{"id":"jf2e2d2b0976b1ef0","lv":2},{"id":"jd0edeba25a61cbf8","lv":3},{"id":"j368daf46e660b5ee","lv":3},{"id":"j8e22429cdb444d69","lv":3}];
REGISTER({unit:"52-03-02",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
