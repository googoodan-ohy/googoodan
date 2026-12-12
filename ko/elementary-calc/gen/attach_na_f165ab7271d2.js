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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_f165ab7271d2";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j864df2dca08de1d3":"j864df2dca08de1d3","j94ead83b3ceefb36":"j94ead83b3ceefb36","jab6fb217bd99ad3e":"jab6fb217bd99ad3e","j7e6211f98996acb0":"j7e6211f98996acb0","j5c4f38ab3dc6be89":"j5c4f38ab3dc6be89","jae1dc0c475c569fe":"jae1dc0c475c569fe","j8bd86e321792fd03":"j8bd86e321792fd03","j9d69f637da94b677":"j9d69f637da94b677","ja5c849c68834cb2c":"ja5c849c68834cb2c","j8466cdbacead5385":"j8466cdbacead5385","jea7d8fe3296567a4":"jea7d8fe3296567a4","j712f6153243507df":"j712f6153243507df","j1b559533b8fbb118":"j1b559533b8fbb118","j2c6f5847ca5f1b90":"j2c6f5847ca5f1b90","j58245842bf179f21":"j58245842bf179f21","jddad6736fd57732b":"jddad6736fd57732b","j8dd489d40fed9ef7":"j8dd489d40fed9ef7","j16a3ffaef0950384":"j16a3ffaef0950384","jea896fdd77c2819e":"jea896fdd77c2819e","j3d9fddcca022a097":"j3d9fddcca022a097","j989c67a36ea12504":"j989c67a36ea12504","j9f8d202540cce99b":"j9f8d202540cce99b","jdd0c550923bec377":"jdd0c550923bec377","j7d2bbdb243237d0b":"j7d2bbdb243237d0b","j95c396964d838a73":"j95c396964d838a73","j312f81a2a282f532":"j312f81a2a282f532","j3162fe9a8d15d47a":"j3162fe9a8d15d47a","jf57ef5d4d5d1c88d":"jf57ef5d4d5d1c88d","j1e7e9a7232d48356":"j1e7e9a7232d48356","j331cce02be73aca0":"j331cce02be73aca0","j264b0c294200841a":"j264b0c294200841a","j4cdb2c30c3499d0c":"j4cdb2c30c3499d0c","je6d1c8a9f75f833a":"je6d1c8a9f75f833a","j7f88d581675cfe13":"j7f88d581675cfe13","j5235fef0bb048d1d":"j5235fef0bb048d1d","j0ed709030c83f116":"j0ed709030c83f116","j4f5a551151388e19":"j4f5a551151388e19","j0310276cbf25b582":"j0310276cbf25b582","j46692a2700f10b04":"j46692a2700f10b04","jc704c4e99c432e80":"jc704c4e99c432e80","jdd8557901a0107d0":"jdd8557901a0107d0","j06f353818075ce50":"j06f353818075ce50","j70214bae0d0e8dbd":"j70214bae0d0e8dbd","j347542dc758a706a":"j347542dc758a706a","ja163d6d3b7aa23b2":"ja163d6d3b7aa23b2","j657340f20de6c93d":"j657340f20de6c93d","j728dc20c1098d8d0":"j728dc20c1098d8d0","ja7167a2ab0d3ceda":"ja7167a2ab0d3ceda","j335ea9635dc49725":"j335ea9635dc49725","jf819bc8e6fd53827":"jf819bc8e6fd53827","jce7bdcfcc971d6b0":"jce7bdcfcc971d6b0","j0b9cb794e2cbc34c":"j0b9cb794e2cbc34c","jb68bdeebc42214b2":"jb68bdeebc42214b2","j71188f98e0312ef7":"j71188f98e0312ef7","j108e61090853e819":"j108e61090853e819","j4728f9dc482b0a23":"j4728f9dc482b0a23","jc4bb1c6f3790dd23":"jc4bb1c6f3790dd23","j0606ba16245d8a4e":"j0606ba16245d8a4e","j72a65971a83fb0d0":"j72a65971a83fb0d0","j37427523d27118e5":"j37427523d27118e5","j40bac3761f485167":"j40bac3761f485167","j68ab053cf4af12f3":"j68ab053cf4af12f3","jce11d18b35554d40":"jce11d18b35554d40","j4a1b6a4bbf698609":"j4a1b6a4bbf698609","jb394cf37ca78d447":"jb394cf37ca78d447","j9342c3c3cff80d31":"j9342c3c3cff80d31","j00cf8840d43b1696":"j00cf8840d43b1696","j8de7a2753d537814":"j8de7a2753d537814","j47abefe4d974f6de":"j47abefe4d974f6de","j4f3e19ca472d3c79":"j4f3e19ca472d3c79","j5b4e3e5f88e6496f":"j5b4e3e5f88e6496f","j451bec5034cfd7c4":"j451bec5034cfd7c4","jca3195112d66e479":"jca3195112d66e479","jb1b7e5cd3ed2106e":"jb1b7e5cd3ed2106e","j34c94bb076a94e2b":"j34c94bb076a94e2b","j7b9fb70557d29507":"j7b9fb70557d29507","j9ee9f474bd123747":"j9ee9f474bd123747","jc782050645d11238":"jc782050645d11238","j27c684331b368fd7":"j27c684331b368fd7","j22a0129b048831b7":"j22a0129b048831b7","j992c5ca20c2e15c9":"j992c5ca20c2e15c9","jaf75270805422388":"jaf75270805422388","j108be7129236ef05":"j108be7129236ef05","j78a1beea922e1c56":"j78a1beea922e1c56","jd7d71cac197de67c":"jd7d71cac197de67c","j05aa12e128bae320":"j05aa12e128bae320","jf1549a362207fa7a":"jf1549a362207fa7a","jf30b595ef7a43f7c":"jf30b595ef7a43f7c","je7f6223947e6550e":"je7f6223947e6550e","ja89ecf6e2b04ee81":"ja89ecf6e2b04ee81","j9c3abc7b75b79ac0":"j9c3abc7b75b79ac0","j8e0cc50a01887ae2":"j8e0cc50a01887ae2","j51b7bd63229af224":"j51b7bd63229af224","j58a84cd397e97da1":"j58a84cd397e97da1","j3607b53e7feb7a4e":"j3607b53e7feb7a4e","j02ae64bc10212372":"j02ae64bc10212372","j5fbd1e9f7d4380e5":"j5fbd1e9f7d4380e5","j7d020bfdc019a600":"j7d020bfdc019a600","j62267aaabf9d0947":"j62267aaabf9d0947","jc5b233fe66cfb882":"jc5b233fe66cfb882","j3139472f3d7f476b":"j3139472f3d7f476b","jdedbba4a600911ba":"jdedbba4a600911ba","j0cbcca46946906ed":"j0cbcca46946906ed","jc52f542188f70226":"jc52f542188f70226","j9a1ca3410003db8b":"j9a1ca3410003db8b","j6f21c22ec332ec06":"j6f21c22ec332ec06","j7c135b739b0e2632":"j7c135b739b0e2632","jba1a261c43574ecb":"jba1a261c43574ecb","j7e93145f67e8ba9a":"j7e93145f67e8ba9a","j42655a84e0814d42":"j42655a84e0814d42","jd38ed7107ff0644b":"jd38ed7107ff0644b","j9c286992ae74bc15":"j9c286992ae74bc15","jfdd92dba8a43a4af":"jfdd92dba8a43a4af","j0a09438095332293":"j0a09438095332293","j51138ddf6eea4e67":"j51138ddf6eea4e67","j19e01900609cef4d":"j19e01900609cef4d","j9f9aa53fd9b05e84":"j9f9aa53fd9b05e84","jd038678e3d311b3d":"jd038678e3d311b3d","j9df6df1cec8026f1":"j9df6df1cec8026f1"};const TYPES=[{"id":"j864df2dca08de1d3","lv":2},{"id":"j94ead83b3ceefb36","lv":1},{"id":"jab6fb217bd99ad3e","lv":2},{"id":"j7e6211f98996acb0","lv":1},{"id":"j5c4f38ab3dc6be89","lv":2},{"id":"jae1dc0c475c569fe","lv":2},{"id":"j8bd86e321792fd03","lv":2},{"id":"j9d69f637da94b677","lv":4},{"id":"ja5c849c68834cb2c","lv":3},{"id":"j8466cdbacead5385","lv":3},{"id":"jea7d8fe3296567a4","lv":3},{"id":"j712f6153243507df","lv":3},{"id":"j1b559533b8fbb118","lv":3},{"id":"j2c6f5847ca5f1b90","lv":3},{"id":"j58245842bf179f21","lv":4},{"id":"jddad6736fd57732b","lv":3},{"id":"j8dd489d40fed9ef7","lv":3},{"id":"j16a3ffaef0950384","lv":3},{"id":"jea896fdd77c2819e","lv":4},{"id":"j3d9fddcca022a097","lv":4},{"id":"j989c67a36ea12504","lv":4},{"id":"j9f8d202540cce99b","lv":4},{"id":"jdd0c550923bec377","lv":4},{"id":"j7d2bbdb243237d0b","lv":4},{"id":"j95c396964d838a73","lv":4},{"id":"j312f81a2a282f532","lv":3},{"id":"j3162fe9a8d15d47a","lv":4},{"id":"jf57ef5d4d5d1c88d","lv":2},{"id":"j1e7e9a7232d48356","lv":4},{"id":"j331cce02be73aca0","lv":4},{"id":"j264b0c294200841a","lv":3},{"id":"j4cdb2c30c3499d0c","lv":4},{"id":"je6d1c8a9f75f833a","lv":4},{"id":"j7f88d581675cfe13","lv":4},{"id":"j5235fef0bb048d1d","lv":4},{"id":"j0ed709030c83f116","lv":4},{"id":"j4f5a551151388e19","lv":4},{"id":"j0310276cbf25b582","lv":4},{"id":"j46692a2700f10b04","lv":4},{"id":"jc704c4e99c432e80","lv":4},{"id":"jdd8557901a0107d0","lv":4},{"id":"j06f353818075ce50","lv":2},{"id":"j70214bae0d0e8dbd","lv":3},{"id":"j347542dc758a706a","lv":2},{"id":"ja163d6d3b7aa23b2","lv":4},{"id":"j657340f20de6c93d","lv":4},{"id":"j728dc20c1098d8d0","lv":3},{"id":"ja7167a2ab0d3ceda","lv":3},{"id":"j335ea9635dc49725","lv":2},{"id":"jf819bc8e6fd53827","lv":3},{"id":"jce7bdcfcc971d6b0","lv":3},{"id":"j0b9cb794e2cbc34c","lv":3},{"id":"jb68bdeebc42214b2","lv":3},{"id":"j71188f98e0312ef7","lv":3},{"id":"j108e61090853e819","lv":4},{"id":"j4728f9dc482b0a23","lv":4},{"id":"jc4bb1c6f3790dd23","lv":2},{"id":"j0606ba16245d8a4e","lv":2},{"id":"j72a65971a83fb0d0","lv":2},{"id":"j37427523d27118e5","lv":4},{"id":"j40bac3761f485167","lv":2},{"id":"j68ab053cf4af12f3","lv":1},{"id":"jce11d18b35554d40","lv":1},{"id":"j4a1b6a4bbf698609","lv":2},{"id":"jb394cf37ca78d447","lv":3},{"id":"j9342c3c3cff80d31","lv":3},{"id":"j00cf8840d43b1696","lv":3},{"id":"j8de7a2753d537814","lv":4},{"id":"j47abefe4d974f6de","lv":3},{"id":"j4f3e19ca472d3c79","lv":4},{"id":"j5b4e3e5f88e6496f","lv":4},{"id":"j451bec5034cfd7c4","lv":4},{"id":"jca3195112d66e479","lv":4},{"id":"jb1b7e5cd3ed2106e","lv":4},{"id":"j34c94bb076a94e2b","lv":4},{"id":"j7b9fb70557d29507","lv":3},{"id":"j9ee9f474bd123747","lv":2},{"id":"jc782050645d11238","lv":3},{"id":"j27c684331b368fd7","lv":2},{"id":"j22a0129b048831b7","lv":2},{"id":"j992c5ca20c2e15c9","lv":3},{"id":"jaf75270805422388","lv":3},{"id":"j108be7129236ef05","lv":3},{"id":"j78a1beea922e1c56","lv":4},{"id":"jd7d71cac197de67c","lv":4},{"id":"j05aa12e128bae320","lv":4},{"id":"jf1549a362207fa7a","lv":4},{"id":"jf30b595ef7a43f7c","lv":4},{"id":"je7f6223947e6550e","lv":3},{"id":"ja89ecf6e2b04ee81","lv":3},{"id":"j9c3abc7b75b79ac0","lv":3},{"id":"j8e0cc50a01887ae2","lv":4},{"id":"j51b7bd63229af224","lv":2},{"id":"j58a84cd397e97da1","lv":2},{"id":"j3607b53e7feb7a4e","lv":2},{"id":"j02ae64bc10212372","lv":1},{"id":"j5fbd1e9f7d4380e5","lv":3},{"id":"j7d020bfdc019a600","lv":2},{"id":"j62267aaabf9d0947","lv":2},{"id":"jc5b233fe66cfb882","lv":1},{"id":"j3139472f3d7f476b","lv":3},{"id":"jdedbba4a600911ba","lv":4},{"id":"j0cbcca46946906ed","lv":1},{"id":"jc52f542188f70226","lv":1},{"id":"j9a1ca3410003db8b","lv":3},{"id":"j6f21c22ec332ec06","lv":3},{"id":"j7c135b739b0e2632","lv":3},{"id":"jba1a261c43574ecb","lv":4},{"id":"j7e93145f67e8ba9a","lv":3},{"id":"j42655a84e0814d42","lv":4},{"id":"jd38ed7107ff0644b","lv":2},{"id":"j9c286992ae74bc15","lv":4},{"id":"jfdd92dba8a43a4af","lv":1},{"id":"j0a09438095332293","lv":4},{"id":"j51138ddf6eea4e67","lv":3},{"id":"j19e01900609cef4d","lv":3},{"id":"j9f9aa53fd9b05e84","lv":2},{"id":"jd038678e3d311b3d","lv":2},{"id":"j9df6df1cec8026f1","lv":1}];
REGISTER({unit:"52-06-01",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
