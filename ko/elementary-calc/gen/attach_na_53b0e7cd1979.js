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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_53b0e7cd1979";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j794e1ebd78d92567":"j794e1ebd78d92567","j0605ec5e3c3ea579":"j0605ec5e3c3ea579","j77b68fe91a4d3c09":"j77b68fe91a4d3c09","j9f12ae9d99df0dea":"j9f12ae9d99df0dea","j860a0935f350b6bb":"j860a0935f350b6bb","jcc8656891a807392":"jcc8656891a807392","je5f89d50e582aedd":"je5f89d50e582aedd","j9fdc7a462fb695d8":"j9fdc7a462fb695d8","jae7b3d11d2969768":"jae7b3d11d2969768","j29b69c82b214ece4":"j29b69c82b214ece4","j928e9fc5eff001cc":"j928e9fc5eff001cc","je633bcc5e8fc622b":"je633bcc5e8fc622b","j8fa4eb3ef4171b50":"j8fa4eb3ef4171b50","j4848acbca8a016fe":"j4848acbca8a016fe","j33ba748fb519945a":"j33ba748fb519945a","j9330c87623213846":"j9330c87623213846","j1712c570a844d485":"j1712c570a844d485","j7a1eaf9fae0da2cb":"j7a1eaf9fae0da2cb","j7b5de86de661eeed":"j7b5de86de661eeed","j373f0608af782d16":"j373f0608af782d16","j97f207df3f6bb016":"j97f207df3f6bb016","j2e116852804cb7cd":"j2e116852804cb7cd","jdd26e4f8fdca3c1e":"jdd26e4f8fdca3c1e","j2fd98b1a6c33de5a":"j2fd98b1a6c33de5a","jb009f82a25251f58":"jb009f82a25251f58","j2d030c4f5db71bba":"j2d030c4f5db71bba","j939765c66ca57173":"j939765c66ca57173","j7b4b920a234777b3":"j7b4b920a234777b3","je118c5c3ff020136":"je118c5c3ff020136","j7e0e81303d42f66d":"j7e0e81303d42f66d","j669f8649f18a96d2":"j669f8649f18a96d2","j62a3d520b1f1427c":"j62a3d520b1f1427c","j9a7efb9a206baca1":"j9a7efb9a206baca1","j5aed1051eff107f1":"j5aed1051eff107f1","jfab43cca0e8be4e0":"jfab43cca0e8be4e0","jea2b87329fac339c":"jea2b87329fac339c","jbcc49d0f04824426":"jbcc49d0f04824426"};const TYPES=[{"id":"j794e1ebd78d92567","lv":1},{"id":"j0605ec5e3c3ea579","lv":3},{"id":"j77b68fe91a4d3c09","lv":3},{"id":"j9f12ae9d99df0dea","lv":4},{"id":"j860a0935f350b6bb","lv":4},{"id":"jcc8656891a807392","lv":4},{"id":"je5f89d50e582aedd","lv":4},{"id":"j9fdc7a462fb695d8","lv":4},{"id":"jae7b3d11d2969768","lv":3},{"id":"j29b69c82b214ece4","lv":2},{"id":"j928e9fc5eff001cc","lv":3},{"id":"je633bcc5e8fc622b","lv":4},{"id":"j8fa4eb3ef4171b50","lv":1},{"id":"j4848acbca8a016fe","lv":3},{"id":"j33ba748fb519945a","lv":1},{"id":"j9330c87623213846","lv":4},{"id":"j1712c570a844d485","lv":3},{"id":"j7a1eaf9fae0da2cb","lv":3},{"id":"j7b5de86de661eeed","lv":4},{"id":"j373f0608af782d16","lv":3},{"id":"j97f207df3f6bb016","lv":3},{"id":"j2e116852804cb7cd","lv":1},{"id":"jdd26e4f8fdca3c1e","lv":4},{"id":"j2fd98b1a6c33de5a","lv":2},{"id":"jb009f82a25251f58","lv":4},{"id":"j2d030c4f5db71bba","lv":4},{"id":"j939765c66ca57173","lv":1},{"id":"j7b4b920a234777b3","lv":3},{"id":"je118c5c3ff020136","lv":3},{"id":"j7e0e81303d42f66d","lv":4},{"id":"j669f8649f18a96d2","lv":3},{"id":"j62a3d520b1f1427c","lv":2},{"id":"j9a7efb9a206baca1","lv":1},{"id":"j5aed1051eff107f1","lv":1},{"id":"jfab43cca0e8be4e0","lv":3},{"id":"jea2b87329fac339c","lv":4},{"id":"jbcc49d0f04824426","lv":1}];
REGISTER({unit:"62-03-01",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
