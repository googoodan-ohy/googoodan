(function(R){const normalizeText=function normalizeText(value) {
  if (typeof value !== 'string' || !value.includes('\\')) return value;
  function balanced(s, at, open, close) {
    if (s[at] !== open) return -1;
    let depth = 0;
    for (let n = at; n < s.length; n++) {
      if (s[n] === '\\') { n++; continue; }
      if (s[n] === open) depth++;
      if (s[n] === close && --depth === 0) return n + 1;
    }
    return -1;
  }
  function outside(s) {
    let out = '', i = 0;
    const two = new Set(['frac', 'dfrac', 'tfrac', 'binom', 'overset', 'underset', 'stackrel']);
    const one = new Set(['sqrt', 'overline', 'underline', 'bar', 'vec', 'hat', 'widehat', 'overrightarrow', 'overleftrightarrow', 'mathrm', 'mathbf', 'mathit', 'mathbb', 'mathsf', 'mathtt', 'mathcal', 'boldsymbol', 'boxed', 'text', 'textrm', 'textnormal', 'operatorname']);
    const zero = new Set(['times', 'div', 'cdot', 'pm', 'mp', 'pi', 'theta', 'alpha', 'beta', 'gamma', 'delta', 'epsilon', 'lambda', 'mu', 'sigma', 'omega', 'infty', 'le', 'leq', 'ge', 'geq', 'ne', 'neq', 'approx', 'equiv', 'parallel', 'perp', 'triangle', 'angle', 'circ', 'degree', 'square', 'colon', 'ldots', 'cdots', 'therefore', 'because', 'to', 'rightarrow', 'longrightarrow', 'Rightarrow', 'Longrightarrow', 'implies', 'impliedby', 'iff', 'leftrightarrow', 'Leftarrow', 'leftarrow', 'mapsto', 'sim', 'simeq', 'cong', 'notin', 'in', 'subset', 'supset', 'subseteq', 'supseteq', 'cup', 'cap', 'emptyset', 'varnothing', 'forall', 'exists', 'neg', 'land', 'lor', 'lnot', 'quad', 'qquad', 'enspace', 'vert', 'Vert', 'lvert', 'rvert', 'lVert', 'rVert']);
    while (i < s.length) {
      const match = s.slice(i).match(/^\\([A-Za-z]+)/);
      if (!match || (i > 0 && s[i - 1] === '\\')) { out += s[i++]; continue; }
      const command = match[1], groups = two.has(command) ? 2 : one.has(command) ? 1 : zero.has(command) ? 0 : -1;
      if (groups < 0) { out += s[i++]; continue; }
      let end = i + match[0].length, valid = true;
      if (command === 'sqrt' && s[end] === '[') { const next = balanced(s, end, '[', ']'); if (next < 0) valid = false; else end = next; }
      for (let n = 0; n < groups && valid; n++) {
        while (/\s/.test(s[end] || '') && end < s.length) end++;
        const next = balanced(s, end, '{', '}');
        if (next < 0) valid = false; else end = next;
      }
      if (!valid) { out += s[i++]; continue; }
      out += '$' + s.slice(i, end) + '$'; i = end;
    }
    return out;
  }
  let result = '', start = 0;
  const math = /\$\$[\s\S]*?\$\$|\$[^$]*\$/g;
  for (const match of value.matchAll(math)) { result += outside(value.slice(start, match.index)) + match[0]; start = match.index + match[0].length; }
  return result + outside(value.slice(start));
};const normalizeResult=function normalizeResult(value) {
  if (!value || typeof value !== 'object') return value;
  const copy = { ...value };
  for (const key of ['q', 'stem', 'question', 'a', 'answer', 'e', 'solution']) if (typeof copy[key] === 'string') copy[key] = normalizeText(copy[key]);
  for (const key of ['c', 'choices']) if (Array.isArray(copy[key])) copy[key] = copy[key].map(v => normalizeText(String(v)));
  return copy;
};const REGISTER=function(g){const make=g.make;return R(Object.assign({},g,{make:function(){return normalizeResult(make.apply(g,arguments));}}));};
(()=>{
'use strict';
const P="native_0c071f12eba3eb135bd1",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_938bf54816cc";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"jbc8a0201a554848b":"jbc8a0201a554848b","j5f0cbe1052bc5a82":"j5f0cbe1052bc5a82","j8b6ab8a0f34fc384":"j8b6ab8a0f34fc384","j2e867e2627c19558":"j2e867e2627c19558","jfb2e8b5e85bcdcf4":"jfb2e8b5e85bcdcf4","j1a6b12e771ee7029":"j1a6b12e771ee7029","j817eee9dc960ff2d":"j817eee9dc960ff2d","j6a0bd8625d398da8":"j6a0bd8625d398da8","jaeee23e64d6245bc":"jaeee23e64d6245bc","jb6d9c588386789a5":"jb6d9c588386789a5","ja8ad0de7ad353742":"ja8ad0de7ad353742","j364970fc8172491f":"j364970fc8172491f","jbc64bc19ad56b8f3":"jbc64bc19ad56b8f3","j1fa582c73d5cea12":"j1fa582c73d5cea12","j15c8fff598ffe6af":"j15c8fff598ffe6af","j7712d0bc939bc11c":"j7712d0bc939bc11c","jeb0b68d0d058f353":"jeb0b68d0d058f353","j0aa15b2451a0f6b2":"j0aa15b2451a0f6b2","j4821ae7107a5cd2c":"j4821ae7107a5cd2c","jb2e53c4830d794c0":"jb2e53c4830d794c0","j8e4bc38459f44358":"j8e4bc38459f44358","j773a167a99cbe6e4":"j773a167a99cbe6e4","j1cab72f70f546d65":"j1cab72f70f546d65","jeb9d865f799668d5":"jeb9d865f799668d5","je89e815d16857195":"je89e815d16857195","jd62c1272c6d4595d":"jd62c1272c6d4595d","j710b844037cf0a54":"j710b844037cf0a54","jbbdb9a807228349c":"jbbdb9a807228349c","j9c693b65c709540e":"j9c693b65c709540e","ja55af72777925218":"ja55af72777925218","jbfd2a977020511d7":"jbfd2a977020511d7","j976b8fdb0d036c3b":"j976b8fdb0d036c3b","jf39407ba775759a0":"jf39407ba775759a0","j7f55f4f24de8597e":"j7f55f4f24de8597e","je824152903930793":"je824152903930793","j5ce784aa120fe3c7":"j5ce784aa120fe3c7","jfd73ad56a0871c32":"jfd73ad56a0871c32","j53b11445685b09ef":"j53b11445685b09ef","j689a434a877aaf49":"j689a434a877aaf49","jddb7c529e170c2f7":"jddb7c529e170c2f7","j9d92c274bd3df1e3":"j9d92c274bd3df1e3","je8ec902e0de93933":"je8ec902e0de93933","jf89d0eb0bffe0489":"jf89d0eb0bffe0489","j1f9ee72a68b46ba0":"j1f9ee72a68b46ba0","j79b7367264ff91c4":"j79b7367264ff91c4","ja78adb94afd7eb6d":"ja78adb94afd7eb6d"};const TYPES=[{"id":"jbc8a0201a554848b","lv":2},{"id":"j5f0cbe1052bc5a82","lv":2},{"id":"j8b6ab8a0f34fc384","lv":4},{"id":"j2e867e2627c19558","lv":3},{"id":"jfb2e8b5e85bcdcf4","lv":4},{"id":"j1a6b12e771ee7029","lv":1},{"id":"j817eee9dc960ff2d","lv":3},{"id":"j6a0bd8625d398da8","lv":3},{"id":"jaeee23e64d6245bc","lv":1},{"id":"jb6d9c588386789a5","lv":1},{"id":"ja8ad0de7ad353742","lv":4},{"id":"j364970fc8172491f","lv":1},{"id":"jbc64bc19ad56b8f3","lv":4},{"id":"j1fa582c73d5cea12","lv":4},{"id":"j15c8fff598ffe6af","lv":4},{"id":"j7712d0bc939bc11c","lv":2},{"id":"jeb0b68d0d058f353","lv":1},{"id":"j0aa15b2451a0f6b2","lv":3},{"id":"j4821ae7107a5cd2c","lv":1},{"id":"jb2e53c4830d794c0","lv":4},{"id":"j8e4bc38459f44358","lv":2},{"id":"j773a167a99cbe6e4","lv":4},{"id":"j1cab72f70f546d65","lv":3},{"id":"jeb9d865f799668d5","lv":3},{"id":"je89e815d16857195","lv":4},{"id":"jd62c1272c6d4595d","lv":2},{"id":"j710b844037cf0a54","lv":1},{"id":"jbbdb9a807228349c","lv":4},{"id":"j9c693b65c709540e","lv":1},{"id":"ja55af72777925218","lv":1},{"id":"jbfd2a977020511d7","lv":2},{"id":"j976b8fdb0d036c3b","lv":1},{"id":"jf39407ba775759a0","lv":2},{"id":"j7f55f4f24de8597e","lv":4},{"id":"je824152903930793","lv":1},{"id":"j5ce784aa120fe3c7","lv":1},{"id":"jfd73ad56a0871c32","lv":1},{"id":"j53b11445685b09ef","lv":1},{"id":"j689a434a877aaf49","lv":2},{"id":"jddb7c529e170c2f7","lv":2},{"id":"j9d92c274bd3df1e3","lv":2},{"id":"je8ec902e0de93933","lv":2},{"id":"jf89d0eb0bffe0489","lv":3},{"id":"j1f9ee72a68b46ba0","lv":1},{"id":"j79b7367264ff91c4","lv":1},{"id":"ja78adb94afd7eb6d","lv":4}];
REGISTER({unit:"62-06-03",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
