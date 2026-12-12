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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_d4d32be87552";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j12f1989d617e1fa7":"j12f1989d617e1fa7","j8b7c6bbdae723bad":"j8b7c6bbdae723bad","j6f94d544c21f7ba9":"j6f94d544c21f7ba9","jce03edce37494de1":"jce03edce37494de1","jab3f082a034b817a":"jab3f082a034b817a","je7802d09aa5fac23":"je7802d09aa5fac23","j849f63794fbbfd84":"j849f63794fbbfd84","j32574fe9f060b667":"j32574fe9f060b667","j31bc88360f31ca30":"j31bc88360f31ca30","jfb69c6e35474f505":"jfb69c6e35474f505","j53cae0695f9bdc44":"j53cae0695f9bdc44","jeba0d8a432b79f2f":"jeba0d8a432b79f2f","j7b70b917d5b7d468":"j7b70b917d5b7d468","j200b6326f76a28cd":"j200b6326f76a28cd","jcd4f5f8077038855":"jcd4f5f8077038855","j99e7e50205a32a81":"j99e7e50205a32a81","jf98bdca246bb1431":"jf98bdca246bb1431","j1a72a9fafd98f492":"j1a72a9fafd98f492","jd9aeb302bd18b459":"jd9aeb302bd18b459","jb40ad915c75790eb":"jb40ad915c75790eb","j09678189e0312152":"j09678189e0312152","j7c817112a8615916":"j7c817112a8615916","j25aa4bfb318586ad":"j25aa4bfb318586ad","j4d28338743da7743":"j4d28338743da7743","j23341b71f6e2a199":"j23341b71f6e2a199","j85aef98ab3c95cb6":"j85aef98ab3c95cb6","j97f8ebe5fc2680c5":"j97f8ebe5fc2680c5","j56017f3374480f13":"j56017f3374480f13","j9bed9a6e91eee5c1":"j9bed9a6e91eee5c1","jad7cd27af69789b3":"jad7cd27af69789b3","j9aefec6c4225f373":"j9aefec6c4225f373","ja5b1b2b0158d6288":"ja5b1b2b0158d6288","je91fa2ffc4b17159":"je91fa2ffc4b17159","j3482366d6e085e95":"j3482366d6e085e95","jab794f02d8c58906":"jab794f02d8c58906","j26bc86af296e6e90":"j26bc86af296e6e90","jf9eb02c42e816252":"jf9eb02c42e816252","j7862ad861a8d3183":"j7862ad861a8d3183","j5bdfb2b4ae914220":"j5bdfb2b4ae914220","j1170b3d43e9bfa59":"j1170b3d43e9bfa59","jcfa638dcee256828":"jcfa638dcee256828","jd05cc1252385d6ab":"jd05cc1252385d6ab","j3a093c09f8d976a9":"j3a093c09f8d976a9","j250c45a7f7137598":"j250c45a7f7137598","j5da00ba830949c1a":"j5da00ba830949c1a","j07557103eba2ade0":"j07557103eba2ade0","jbb73f262f7f5a981":"jbb73f262f7f5a981","jf553ff7b7c2ff442":"jf553ff7b7c2ff442","j7c6cade9029fb7db":"j7c6cade9029fb7db","j1028b2731bc25795":"j1028b2731bc25795","jeb7863dc44b641a5":"jeb7863dc44b641a5","j4b94b8bd295723a8":"j4b94b8bd295723a8","j7ae96ed78616abb3":"j7ae96ed78616abb3","j9315389288ed0255":"j9315389288ed0255","j718d45471c93aa90":"j718d45471c93aa90","j6dbbbf22faffc6a4":"j6dbbbf22faffc6a4","j6a6d5ef64244cfa7":"j6a6d5ef64244cfa7","jde2702fd581735dc":"jde2702fd581735dc","j1c1f6e96222b8295":"j1c1f6e96222b8295","jf695d2b176f3aec6":"jf695d2b176f3aec6","je712a0d771820598":"je712a0d771820598","j41da0240958f715e":"j41da0240958f715e","j5969931809bb6398":"j5969931809bb6398","j873d57ea6f7965bb":"j873d57ea6f7965bb","j05eca8f3bcb98b4a":"j05eca8f3bcb98b4a","j2a7dd82961b308ac":"j2a7dd82961b308ac","jdeb1f43069c98a47":"jdeb1f43069c98a47","jd74bdb2cf34118a1":"jd74bdb2cf34118a1","j88e93e0d28efa1ef":"j88e93e0d28efa1ef","j4cd25b81f4ac479e":"j4cd25b81f4ac479e","j456a2c6ba48c884e":"j456a2c6ba48c884e","jb7047693a3f65be7":"jb7047693a3f65be7","ja375b1f5780db5d9":"ja375b1f5780db5d9","j6c96ec7fa5ec9643":"j6c96ec7fa5ec9643","j2de98d3570f97572":"j2de98d3570f97572","jf579423408619b29":"jf579423408619b29","j947921731d455350":"j947921731d455350","j3400485d8b0d160b":"j3400485d8b0d160b","j2453e31da168e834":"j2453e31da168e834","j23646f19e7791e23":"j23646f19e7791e23","jec6ad3bd2dfea617":"jec6ad3bd2dfea617","je6eeadd2123f757c":"je6eeadd2123f757c","j84fbd4ae6f077e64":"j84fbd4ae6f077e64","j8bdf1be03d5dcfb4":"j8bdf1be03d5dcfb4","jd12401ccc7038d8f":"jd12401ccc7038d8f","jde71f6df2eb017c6":"jde71f6df2eb017c6","jaa2568b88771ae4c":"jaa2568b88771ae4c","ja0005b3b1ee816df":"ja0005b3b1ee816df","jac38e044642b95db":"jac38e044642b95db","j07f7a90c8c161218":"j07f7a90c8c161218"};const TYPES=[{"id":"j12f1989d617e1fa7","lv":4},{"id":"j8b7c6bbdae723bad","lv":4},{"id":"j6f94d544c21f7ba9","lv":4},{"id":"jce03edce37494de1","lv":4},{"id":"jab3f082a034b817a","lv":3},{"id":"je7802d09aa5fac23","lv":2},{"id":"j849f63794fbbfd84","lv":4},{"id":"j32574fe9f060b667","lv":4},{"id":"j31bc88360f31ca30","lv":4},{"id":"jfb69c6e35474f505","lv":4},{"id":"j53cae0695f9bdc44","lv":4},{"id":"jeba0d8a432b79f2f","lv":4},{"id":"j7b70b917d5b7d468","lv":4},{"id":"j200b6326f76a28cd","lv":3},{"id":"jcd4f5f8077038855","lv":4},{"id":"j99e7e50205a32a81","lv":4},{"id":"jf98bdca246bb1431","lv":2},{"id":"j1a72a9fafd98f492","lv":3},{"id":"jd9aeb302bd18b459","lv":4},{"id":"jb40ad915c75790eb","lv":3},{"id":"j09678189e0312152","lv":4},{"id":"j7c817112a8615916","lv":4},{"id":"j25aa4bfb318586ad","lv":4},{"id":"j4d28338743da7743","lv":4},{"id":"j23341b71f6e2a199","lv":4},{"id":"j85aef98ab3c95cb6","lv":4},{"id":"j97f8ebe5fc2680c5","lv":4},{"id":"j56017f3374480f13","lv":3},{"id":"j9bed9a6e91eee5c1","lv":2},{"id":"jad7cd27af69789b3","lv":1},{"id":"j9aefec6c4225f373","lv":4},{"id":"ja5b1b2b0158d6288","lv":3},{"id":"je91fa2ffc4b17159","lv":2},{"id":"j3482366d6e085e95","lv":2},{"id":"jab794f02d8c58906","lv":3},{"id":"j26bc86af296e6e90","lv":2},{"id":"jf9eb02c42e816252","lv":3},{"id":"j7862ad861a8d3183","lv":3},{"id":"j5bdfb2b4ae914220","lv":4},{"id":"j1170b3d43e9bfa59","lv":1},{"id":"jcfa638dcee256828","lv":3},{"id":"jd05cc1252385d6ab","lv":4},{"id":"j3a093c09f8d976a9","lv":3},{"id":"j250c45a7f7137598","lv":4},{"id":"j5da00ba830949c1a","lv":4},{"id":"j07557103eba2ade0","lv":3},{"id":"jbb73f262f7f5a981","lv":4},{"id":"jf553ff7b7c2ff442","lv":2},{"id":"j7c6cade9029fb7db","lv":4},{"id":"j1028b2731bc25795","lv":3},{"id":"jeb7863dc44b641a5","lv":3},{"id":"j4b94b8bd295723a8","lv":3},{"id":"j7ae96ed78616abb3","lv":3},{"id":"j9315389288ed0255","lv":3},{"id":"j718d45471c93aa90","lv":4},{"id":"j6dbbbf22faffc6a4","lv":1},{"id":"j6a6d5ef64244cfa7","lv":3},{"id":"jde2702fd581735dc","lv":1},{"id":"j1c1f6e96222b8295","lv":3},{"id":"jf695d2b176f3aec6","lv":2},{"id":"je712a0d771820598","lv":4},{"id":"j41da0240958f715e","lv":2},{"id":"j5969931809bb6398","lv":1},{"id":"j873d57ea6f7965bb","lv":2},{"id":"j05eca8f3bcb98b4a","lv":3},{"id":"j2a7dd82961b308ac","lv":3},{"id":"jdeb1f43069c98a47","lv":4},{"id":"jd74bdb2cf34118a1","lv":2},{"id":"j88e93e0d28efa1ef","lv":3},{"id":"j4cd25b81f4ac479e","lv":2},{"id":"j456a2c6ba48c884e","lv":4},{"id":"jb7047693a3f65be7","lv":2},{"id":"ja375b1f5780db5d9","lv":3},{"id":"j6c96ec7fa5ec9643","lv":3},{"id":"j2de98d3570f97572","lv":1},{"id":"jf579423408619b29","lv":1},{"id":"j947921731d455350","lv":2},{"id":"j3400485d8b0d160b","lv":2},{"id":"j2453e31da168e834","lv":3},{"id":"j23646f19e7791e23","lv":2},{"id":"jec6ad3bd2dfea617","lv":3},{"id":"je6eeadd2123f757c","lv":4},{"id":"j84fbd4ae6f077e64","lv":3},{"id":"j8bdf1be03d5dcfb4","lv":4},{"id":"jd12401ccc7038d8f","lv":2},{"id":"jde71f6df2eb017c6","lv":3},{"id":"jaa2568b88771ae4c","lv":2},{"id":"ja0005b3b1ee816df","lv":2},{"id":"jac38e044642b95db","lv":4},{"id":"j07f7a90c8c161218","lv":4}];
REGISTER({unit:"52-04-01",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
