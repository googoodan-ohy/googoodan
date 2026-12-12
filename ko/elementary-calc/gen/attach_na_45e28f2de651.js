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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_45e28f2de651";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j4eb299d7dda785d3":"j4eb299d7dda785d3","j5b2f9f2b15c53296":"j5b2f9f2b15c53296","j9decb3faa691b54c":"j9decb3faa691b54c","jd41be20194c71dd6":"jd41be20194c71dd6","j6c2b87720695bc4f":"j6c2b87720695bc4f","j0e65e934d42d6108":"j0e65e934d42d6108","jeabc356016f72d27":"jeabc356016f72d27","j0f5cfb309f7aeb1a":"j0f5cfb309f7aeb1a","j597bac580d55fdbe":"j597bac580d55fdbe","j7623e18ae4e6721b":"j7623e18ae4e6721b","jb7fea5a389d606e2":"jb7fea5a389d606e2","j5652f900de916b37":"j5652f900de916b37","j223d01e4102fc7c5":"j223d01e4102fc7c5"};const TYPES=[{"id":"j4eb299d7dda785d3","lv":4},{"id":"j5b2f9f2b15c53296","lv":4},{"id":"j9decb3faa691b54c","lv":2},{"id":"jd41be20194c71dd6","lv":2},{"id":"j6c2b87720695bc4f","lv":4},{"id":"j0e65e934d42d6108","lv":4},{"id":"jeabc356016f72d27","lv":2},{"id":"j0f5cfb309f7aeb1a","lv":4},{"id":"j597bac580d55fdbe","lv":4},{"id":"j7623e18ae4e6721b","lv":4},{"id":"jb7fea5a389d606e2","lv":3},{"id":"j5652f900de916b37","lv":3},{"id":"j223d01e4102fc7c5","lv":3}];
REGISTER({unit:"61-03-01",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
