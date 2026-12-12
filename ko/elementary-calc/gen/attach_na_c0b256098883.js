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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_c0b256098883";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j1e21603d6c07df40":"j1e21603d6c07df40","jdcefc8597a14074f":"jdcefc8597a14074f","jdbaddcda8dc77a86":"jdbaddcda8dc77a86","ja0c34a9e6586d79e":"ja0c34a9e6586d79e","jc1cdece9ec63f258":"jc1cdece9ec63f258","jfd1687eaf0b850a0":"jfd1687eaf0b850a0","je2384c408b967557":"je2384c408b967557","j6de0bdb08b0ceed3":"j6de0bdb08b0ceed3","j8be1184964175128":"j8be1184964175128","j7a007b542af96107":"j7a007b542af96107","j15059471d3e9a9b6":"j15059471d3e9a9b6","jde38b6fa5551482a":"jde38b6fa5551482a","jf3471e0198b8531d":"jf3471e0198b8531d","jb540e02e092fb191":"jb540e02e092fb191","jaa432a82d967964a":"jaa432a82d967964a","j3c4958b1800b5327":"j3c4958b1800b5327","jcf2ff1f84673be2e":"jcf2ff1f84673be2e","j009523a350360386":"j009523a350360386","j6c02d7c362caa789":"j6c02d7c362caa789","j70a3d28cf8378df6":"j70a3d28cf8378df6","jfc4a938f327e9b05":"jfc4a938f327e9b05","j406da921cd299e68":"j406da921cd299e68","j162fe27b5e32d135":"j162fe27b5e32d135","jc65f75afecb35d69":"jc65f75afecb35d69","jfbe1b37aa05cf39a":"jfbe1b37aa05cf39a","jf183fc0fc8c62db8":"jf183fc0fc8c62db8","j82d2c85999c05040":"j82d2c85999c05040","j2da696fb7cad3a0f":"j2da696fb7cad3a0f","ja97622dca495c644":"ja97622dca495c644","j6b006116828bd34f":"j6b006116828bd34f","jf74847875379e2e1":"jf74847875379e2e1"};const TYPES=[{"id":"j1e21603d6c07df40","lv":4},{"id":"jdcefc8597a14074f","lv":3},{"id":"jdbaddcda8dc77a86","lv":4},{"id":"ja0c34a9e6586d79e","lv":4},{"id":"jc1cdece9ec63f258","lv":4},{"id":"jfd1687eaf0b850a0","lv":4},{"id":"je2384c408b967557","lv":3},{"id":"j6de0bdb08b0ceed3","lv":2},{"id":"j8be1184964175128","lv":4},{"id":"j7a007b542af96107","lv":4},{"id":"j15059471d3e9a9b6","lv":4},{"id":"jde38b6fa5551482a","lv":4},{"id":"jf3471e0198b8531d","lv":3},{"id":"jb540e02e092fb191","lv":3},{"id":"jaa432a82d967964a","lv":3},{"id":"j3c4958b1800b5327","lv":3},{"id":"jcf2ff1f84673be2e","lv":3},{"id":"j009523a350360386","lv":2},{"id":"j6c02d7c362caa789","lv":2},{"id":"j70a3d28cf8378df6","lv":2},{"id":"jfc4a938f327e9b05","lv":3},{"id":"j406da921cd299e68","lv":4},{"id":"j162fe27b5e32d135","lv":2},{"id":"jc65f75afecb35d69","lv":3},{"id":"jfbe1b37aa05cf39a","lv":3},{"id":"jf183fc0fc8c62db8","lv":3},{"id":"j82d2c85999c05040","lv":3},{"id":"j2da696fb7cad3a0f","lv":3},{"id":"ja97622dca495c644","lv":3},{"id":"j6b006116828bd34f","lv":3},{"id":"jf74847875379e2e1","lv":3}];
REGISTER({unit:"62-02-03",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
