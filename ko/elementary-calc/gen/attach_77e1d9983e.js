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
    const mod = new RegExp(`(${atom})\\s*\\\\bmod\\s*(${atom})`, 'giu');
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
window.TASK_RENDER_FIGURE=function(v){if(v==null)return null;if(typeof v==='string'){if(!v.trim())return null;if(/^\s*<(?:svg|table|div)\b/i.test(v))return v;try{v=JSON.parse(v);}catch{return v;}}if(v&&typeof v.svg==='string')return v.svg.trim()?v.svg:null;if(v&&v.tool&&window.TASK_FIGS&&window.TASK_FIGS[v.tool])return window.TASK_FIGS[v.tool](v.tool,v.input||{});return null;};
(function(){const K="attach_77e1d9983e";if(CALLS[K])return;CALLS[K]=1;
(function(){const K="g_03e69faa75";if(CALLS[K])return;CALLS[K]=1;
// dynamic class adapter
(function(REGISTER){
  const __source = "                                                             \n(function(root) {\n  const PT = {};\n  const FONT = \"'Malgun Gothic', 'Noto Sans KR', 'Apple SD Gothic Neo', sans-serif\";\n\n  function esc(s) {\n    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');\n  }\n\n  function haloText(x, y, txt, opts) {\n    opts = opts || {};\n    const fs = opts.fs || 13;\n    const fw = opts.fw || '700';\n    const fill = opts.fill || '#1E293B';\n    const anchor = opts.anchor || 'middle';\n    const baseline = opts.baseline || 'central';\n    return `<text x=\"${x}\" y=\"${y}\" font-family=\"${FONT}\" font-size=\"${fs}\" font-weight=\"${fw}\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" stroke-width=\"3.5\" stroke-linejoin=\"round\" paint-order=\"stroke\" text-anchor=\"${anchor}\" dominant-baseline=\"${baseline}\">${esc(txt)}</text>` +\n           `<text x=\"${x}\" y=\"${y}\" font-family=\"${FONT}\" font-size=\"${fs}\" font-weight=\"${fw}\" fill=\"${fill}\" text-anchor=\"${anchor}\" dominant-baseline=\"${baseline}\">${esc(txt)}</text>`;\n  }\n\n  function drawClockFace(cx, cy, r, h, m, mirror) {\n    let s = `<circle cx=\"${cx}\" cy=\"${cy}\" r=\"${r}\" fill=\"#FFFFFF\" stroke=\"#334155\" stroke-width=\"2.5\"/>`;\n    for (let i = 0; i < 60; i++) {\n      const ang = (i * 6 - 90) * Math.PI / 180;\n      const isHour = i % 5 === 0;\n      const r1 = r - (isHour ? 7 : 4), r2 = r - 1;\n      const x1 = cx + r1 * Math.cos(ang), y1 = cy + r1 * Math.sin(ang);\n      const x2 = cx + r2 * Math.cos(ang), y2 = cy + r2 * Math.sin(ang);\n      s += `<line x1=\"${x1.toFixed(1)}\" y1=\"${y1.toFixed(1)}\" x2=\"${x2.toFixed(1)}\" y2=\"${y2.toFixed(1)}\" stroke=\"#334155\" stroke-width=\"${isHour ? 1.8 : 0.8}\"/>`;\n    }\n    for (let k = 1; k <= 12; k++) {\n      const numAng = ((mirror ? (12 - k) : k) * 30 - 90) * Math.PI / 180;\n      const nr = r - 15;\n      const nx = cx + nr * Math.cos(numAng), ny = cy + nr * Math.sin(numAng);\n      s += haloText(nx.toFixed(1), ny.toFixed(1), String(k), { fs: 10, fill: '#0F172A' });\n    }\n    if (h !== null && m !== null) {\n      const hDeg = ((h % 12) + m / 60) * 30;\n      const mDeg = m * 6;\n      const hAng = ((mirror ? -hDeg : hDeg) - 90) * Math.PI / 180;\n      const mAng = ((mirror ? -mDeg : mDeg) - 90) * Math.PI / 180;\n      const hx = cx + (r * 0.48) * Math.cos(hAng), hy = cy + (r * 0.48) * Math.sin(hAng);\n      const mx = cx + (r * 0.72) * Math.cos(mAng), my = cy + (r * 0.72) * Math.sin(mAng);\n      s += `<line x1=\"${cx}\" y1=\"${cy}\" x2=\"${mx.toFixed(1)}\" y2=\"${my.toFixed(1)}\" stroke=\"#2563EB\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>`;\n      s += `<line x1=\"${cx}\" y1=\"${cy}\" x2=\"${hx.toFixed(1)}\" y2=\"${hy.toFixed(1)}\" stroke=\"#0F172A\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>`;\n    }\n    s += `<circle cx=\"${cx}\" cy=\"${cy}\" r=\"3.5\" fill=\"#DC2626\"/>`;\n    return s;\n  }\n\n             \n  PT.clock = function(inp) {\n    const W = 150, H = inp.label ? 166 : 146;\n    let body = `<rect x=\"0\" y=\"0\" width=\"${W}\" height=\"${H}\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>`;\n    body += drawClockFace(75, 73, 58, inp.h, inp.m, !!inp.mirror);\n    if (inp.label) {\n      body += haloText(75, 148, inp.label, { fs: 12, fill: '#1E293B' });\n    }\n    return `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ${W} ${H}\" width=\"${W}\" height=\"${H}\">${body}</svg>`;\n  };\n\n               \n  PT.clockPair = function(inp) {\n    const W = 310, H = 160;\n    let body = `<rect x=\"0\" y=\"0\" width=\"${W}\" height=\"${H}\" rx=\"10\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>`;\n    body += drawClockFace(75, 70, 52, inp.h1, inp.m1, false);\n    body += drawClockFace(235, 70, 52, inp.h2, inp.m2, false);\n    if (inp.l1) body += haloText(75, 138, inp.l1, { fs: 12, fill: '#1E293B' });\n    if (inp.l2) body += haloText(235, 138, inp.l2, { fs: 12, fill: '#1E293B' });\n    if (inp.arrow) {\n      body += `<line x1=\"135\" y1=\"70\" x2=\"175\" y2=\"70\" stroke=\"#2563EB\" stroke-width=\"2\"/>`;\n      body += `<polygon points=\"178,70 171,66 171,74\" fill=\"#2563EB\"/>`;\n      body += haloText(155, 52, inp.arrow, { fs: 11, fill: '#1D4ED8' });\n    }\n    return `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ${W} ${H}\" width=\"${W}\" height=\"${H}\">${body}</svg>`;\n  };\n\n              \n  PT.digitalClock = function(inp) {\n    const h = inp.h || 10;\n    const m = inp.m || 29;\n    const txt = `${h}:${m < 10 ? '0' + m : m}`;\n    const W = 160, H = 74;\n    let body = `<rect x=\"10\" y=\"10\" width=\"140\" height=\"54\" rx=\"10\" fill=\"#1E293B\" stroke=\"#475569\" stroke-width=\"2\"/>`;\n    body += `<rect x=\"18\" y=\"18\" width=\"124\" height=\"38\" rx=\"6\" fill=\"#0F172A\"/>`;\n    body += `<text x=\"80\" y=\"37\" font-family=\"${FONT}\" font-size=\"24\" font-weight=\"700\" fill=\"#38BDF8\" text-anchor=\"middle\" dominant-baseline=\"central\">${esc(txt)}</text>`;\n    return `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ${W} ${H}\" width=\"${W}\" height=\"${H}\">${body}</svg>`;\n  };\n\n          \n  PT.calendar = function(inp) {\n    const month = inp.month || 8;\n    const startDow = inp.startDow || 0;              \n    const days = inp.days || 31;\n    const dows = ['일', '월', '화', '수', '목', '금', '토'];\n    const totalCells = startDow + days;\n    const rows = Math.ceil(totalCells / 7);\n    const cw = 36, ch = 26, pad = 12, top = 32;\n    const W = 7 * cw + pad * 2;\n    const H = top + (rows + 1) * ch + pad;\n    let body = `<rect x=\"0\" y=\"0\" width=\"${W}\" height=\"${H}\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/>`;\n    body += haloText(W / 2, 18, `${month}월`, { fs: 15, fill: '#0F172A' });\n    dows.forEach((d, c) => {\n      const x = pad + c * cw, y = top;\n      body += `<rect x=\"${x}\" y=\"${y}\" width=\"${cw}\" height=\"${ch}\" fill=\"#E2E8F0\" stroke=\"#94A3B8\" stroke-width=\"1\"/>`;\n      body += haloText(x + cw / 2, y + ch / 2, d, { fs: 12, fill: c === 0 ? '#DC2626' : (c === 6 ? '#2563EB' : '#0F172A') });\n    });\n    for (let r = 0; r < rows; r++) {\n      for (let c = 0; c < 7; c++) {\n        const idx = r * 7 + c;\n        const day = idx - startDow + 1;\n        const x = pad + c * cw, y = top + (r + 1) * ch;\n        body += `<rect x=\"${x}\" y=\"${y}\" width=\"${cw}\" height=\"${ch}\" fill=\"#FFFFFF\" stroke=\"#CBD5E1\" stroke-width=\"1\"/>`;\n        if (day >= 1 && day <= days) {\n          body += haloText(x + cw / 2, y + ch / 2, String(day), { fs: 12, fill: c === 0 ? '#DC2626' : (c === 6 ? '#2563EB' : '#1E293B') });\n        }\n      }\n    }\n    return `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ${W} ${H}\" width=\"${W}\" height=\"${H}\">${body}</svg>`;\n  };\n\n            \n  PT.timeBar = function(inp) {\n    const startH = inp.startH || 9;\n    const durMin = inp.durMin || 90;\n    const startOffset = inp.startOffset || 10;                        \n    const W = 320, H = 74;\n    const x0 = 20, totalW = 280, y = 32, bh = 26;\n    const segW = totalW / 12;                                \n    let body = `<rect x=\"0\" y=\"0\" width=\"${W}\" height=\"${H}\" rx=\"8\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\"/>`;\n    for (let i = 0; i < 12; i++) {\n      const x = x0 + i * segW;\n      const minStart = i * 10;\n      const shaded = (minStart >= startOffset && minStart < startOffset + durMin);\n      body += `<rect x=\"${x}\" y=\"${y}\" width=\"${segW}\" height=\"${bh}\" fill=\"${shaded ? '#93C5FD' : '#FFFFFF'}\" stroke=\"#64748B\" stroke-width=\"1\"/>`;\n    }\n    haloText;\n    body += haloText(x0, 18, `${startH}시`, { fs: 11, fill: '#0F172A' });\n    body += haloText(x0 + 6 * segW, 18, `${startH + 1}시`, { fs: 11, fill: '#0F172A' });\n    body += haloText(x0 + 12 * segW, 18, `${startH + 2}시`, { fs: 11, fill: '#0F172A' });\n    return `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ${W} ${H}\" width=\"${W}\" height=\"${H}\">${body}</svg>`;\n  };\n\n                  \n  PT.clockMinGuide = function(inp) {\n    const targetNums = inp.targetNums || [3, 5, 9, 10, 11];\n    const W = 300, H = 76;\n    let body = `<rect x=\"0\" y=\"0\" width=\"${W}\" height=\"${H}\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#CBD5E1\" stroke-width=\"1.2\"/>`;\n    const cw = 48, x0 = 52;\n    body += `<rect x=\"12\" y=\"12\" width=\"40\" height=\"26\" fill=\"#E2E8F0\" stroke=\"#94A3B8\"/>`;\n    body += `<rect x=\"12\" y=\"38\" width=\"40\" height=\"26\" fill=\"#E2E8F0\" stroke=\"#94A3B8\"/>`;\n    body += haloText(32, 25, '수', { fs: 12, fill: '#0F172A' });\n    body += haloText(32, 51, '분', { fs: 12, fill: '#0F172A' });\n    targetNums.forEach((n, i) => {\n      const x = x0 + i * cw;\n      body += `<rect x=\"${x}\" y=\"12\" width=\"${cw}\" height=\"26\" fill=\"#F8FAFC\" stroke=\"#94A3B8\"/>`;\n      body += `<rect x=\"${x}\" y=\"38\" width=\"${cw}\" height=\"26\" fill=\"#FEF3C7\" stroke=\"#94A3B8\"/>`;\n      body += haloText(x + cw / 2, 25, String(n), { fs: 12, fill: '#0F172A' });\n      body += haloText(x + cw / 2, 51, '□', { fs: 12, fill: '#B45309' });\n    });\n    return `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ${W} ${H}\" width=\"${W}\" height=\"${H}\">${body}</svg>`;\n  };\n\n             \n  PT.chatCard = function(inp) {\n    const lines = inp.lines || [];\n    const W = 300, H = 26 + lines.length * 26;\n    let body = `<rect x=\"0\" y=\"0\" width=\"${W}\" height=\"${H}\" rx=\"10\" fill=\"#F1F5F9\" stroke=\"#94A3B8\" stroke-width=\"1.5\"/>`;\n    lines.forEach((ln, i) => {\n      body += haloText(16, 22 + i * 26, ln, { fs: 12, fill: '#0F172A', anchor: 'start' });\n    });\n    return `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ${W} ${H}\" width=\"${W}\" height=\"${H}\">${body}</svg>`;\n  };\n\n  root.PT = PT;\n})(typeof window !== 'undefined' ? window : globalThis);\n";
  const __entries = {"jd3f1f67921d846bf":"(function() {\n\nconst randInt = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;\nconst randChoice = (arr) => arr[Math.floor(Math.random() * arr.length)];\nconst shuffle = (arr) => {\n  const a = arr.slice();\n  for (let i = a.length - 1; i > 0; i--) {\n    const j = Math.floor(Math.random() * (i + 1));\n    [a[i], a[j]] = [a[j], a[i]];\n  }\n  return a;\n};\nconst DOW = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];\nconst makeMCQ = (correctText, distractors) => {\n  const uniq = [correctText];\n  for (const d of distractors) {\n    if (d !== correctText && !uniq.includes(d)) uniq.push(d);\n    if (uniq.length === 5) break;\n  }\n  const opts = shuffle(uniq);\n  const ansIdx = opts.indexOf(correctText) + 1;\n  const circled = ['①', '②', '③', '④', '⑤'];\n  return { choices: opts.map((o, i) => `${circled[i]} ${o}`), answer: ansIdx };\n};\n\n    const nums = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]).slice(0, 5).sort((a,b)=>a-b);\n    const ans = nums.map(n => n * 5).join(', ');\n    const mcq = makeMCQ(ans, [\n      nums.map(n => n * 5 + 5).join(', '),\n      nums.map(n => n * 5 - 5).join(', '),\n      nums.map(n => n * 10).join(', '),\n      nums.map((n, i) => i === 2 ? n * 5 + 1 : n * 5).join(', ')\n    ]);\n    return {\n      stem: `시계의 긴바늘이 가리키는 수에 알맞은 분을 왼쪽부터 차례대로 고른 것은 어느 것입니까?`,\n      choices: mcq.choices,\n      answer: mcq.answer,\n      solution: `긴바늘이 가리키는 수에 5를 곱하면 각각 ${ans}분입니다.`,\n      figure: PT.clockMinGuide({ targetNums: nums })\n    };\n  \n})()"};
  const __M = Object.create(Math);
  const __UID_META = {};
  const __taskUidInfo = value => __UID_META[String(value)] || null;
  const __taskUidStarts = (value,testIndex) => { const m=__taskUidInfo(value); return !!m && m.s.includes(testIndex); };
  const __taskUidEnds = (value,testIndex) => { const m=__taskUidInfo(value); return !!m && m.e.includes(testIndex); };
  const __taskUidIncludes = (value,testIndex) => { const m=__taskUidInfo(value); return !!m && m.i.includes(testIndex); };
  const __taskUidNumber = value => { const m=__taskUidInfo(value); return m&&m.n ? m.n : String(value).split('#').pop(); };
  const __root = {Math:__M,G:{}}; __root.globalThis=__root; __root.window=__root; __root.self=__root;
  __root.__taskUidStarts=__taskUidStarts; __root.__taskUidEnds=__taskUidEnds; __root.__taskUidIncludes=__taskUidIncludes; __root.__taskUidNumber=__taskUidNumber;
  const __ids = Object.keys(__entries);
  const __fns = (new Function('root','globalThis','window','self','Math','__entries','__ids','__taskUidStarts','__taskUidEnds','__taskUidIncludes','__taskUidNumber', 'with(root){\n'+__source+'\nreturn (function(){ const __taskBoundFns=Object.create(null); for(const __taskId of __ids){ __taskBoundFns[__taskId]=eval("(function(seed){"+String.fromCharCode(10)+(((__entries[__taskId].trimStart().startsWith("(")?__entries[__taskId].trimStart().slice(1).trimStart():"").startsWith("function")||(__entries[__taskId].trimStart().startsWith("(")?__entries[__taskId].trimStart().slice(1).trimStart():"").startsWith("async function"))?"return ":"")+__entries[__taskId]+String.fromCharCode(10)+"})"); } return __taskBoundFns; })();\n}'))(__root,__root,__root,__root,__M,__entries,__ids,__taskUidStarts,__taskUidEnds,__taskUidIncludes,__taskUidNumber);
  const __PT = __root.PT, __H = __root.H, __G = __root.G;
  const __rng = seed => { let x = seed >>> 0; return () => { x = (x + 0x6D2B79F5) | 0; let t = x; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const __SH = {"jd3f1f67921d846bf":3555849849};
  REGISTER({unit:"g_03e69faa75", types:__ids.map(id=>({id})), make(id,seed){ const key=String(id); if(!__fns[key]) throw Error('unknown class type '+key); const __callSeed=((Math.imul(seed>>>0,0x9e3779b1)^(__SH[key]>>>0))>>>0); __M.random=__rng(__callSeed); if(__H&&typeof __H.setSeed==='function')__H.setSeed(__callSeed); const raw=__fns[key](__PT,__H,__G,seed); if(!raw) throw Error('empty class output '+key); const make=()=>{const c0=raw.c??raw.choices??null,c=Array.isArray(c0)&&c0.length?c0.map(String):null;let a=raw.a??raw.answer;if(c){const s=String(a??'').trim(),ix='①②③④⑤'.indexOf(s);if(ix>=0)a=ix+1;else if(Number.isInteger(Number(a))&&Number(a)>=1&&Number(a)<=c.length)a=Number(a);else{const j=c.findIndex(x=>x.trim()===s);a=j>=0?j+1:a;}}else a=String(a??'');const f=raw.figure??raw.figure_svg??raw.svg??null;return {question:String(raw.q??raw.stem??raw.question??''),choices:c,answer:a,solution:String(raw.e??raw.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(f):f)};}; const g=__H&&typeof __H.guard==='function'?__H.guard({make:()=>make()}):null; return g?g.make(key,seed):make(); }});
}) (REGISTER);

})();

})();

})(REGISTER);
