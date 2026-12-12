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
const P="native_07db4159c139f1ee1e87",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_a8dc01bb6303";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j1ef8a280ca58a211":"j1ef8a280ca58a211","j3f6aca9ed3db2280":"j3f6aca9ed3db2280","jb4e6975f21f5d0e2":"jb4e6975f21f5d0e2","j0d0139a9bff228b4":"j0d0139a9bff228b4","j3b49e0bb9b463dab":"j3b49e0bb9b463dab","j609d3886d1cd0a80":"j609d3886d1cd0a80","jc3da12dec6b1b69b":"jc3da12dec6b1b69b","j6c7fa08b978cbdac":"j6c7fa08b978cbdac","j4d55e3f81c5c3b2c":"j4d55e3f81c5c3b2c","jd5cb2ce8e9fca5fd":"jd5cb2ce8e9fca5fd","j897fef3ae375b3ce":"j897fef3ae375b3ce","j1fb99fcdf0a12947":"j1fb99fcdf0a12947","jf860c814fcb2874e":"jf860c814fcb2874e","jd5a6461407a52751":"jd5a6461407a52751","jda07ddd66c5656e9":"jda07ddd66c5656e9","j091821fd8abb237f":"j091821fd8abb237f","j7e329affe5b153f3":"j7e329affe5b153f3","j130bc9f7cac1be5a":"j130bc9f7cac1be5a","je3aeef4106eb8093":"je3aeef4106eb8093","jf68f75b057a68a44":"jf68f75b057a68a44","jdc7f1d608e999dc1":"jdc7f1d608e999dc1","j20762177d709f931":"j20762177d709f931","jae555b293850030a":"jae555b293850030a","jd6e8e9c9050bd507":"jd6e8e9c9050bd507","j4a5dd7f19f11b45d":"j4a5dd7f19f11b45d","j10364eee39cc6abf":"j10364eee39cc6abf","j6c4b37cb1d552e03":"j6c4b37cb1d552e03","j9e0fbaed14243d0e":"j9e0fbaed14243d0e","j15b84c476a20b666":"j15b84c476a20b666","j201e070ab79a7b7b":"j201e070ab79a7b7b","jf12de6f231e85d10":"jf12de6f231e85d10","jf8a4457125e7229f":"jf8a4457125e7229f","jef071b28d10e764b":"jef071b28d10e764b","jf3ce455fb7dd5ac3":"jf3ce455fb7dd5ac3","je81cc98eab8381b7":"je81cc98eab8381b7","j624bc4451b185656":"j624bc4451b185656","j8d35b636afc93576":"j8d35b636afc93576","j1ac989ce4e4dfb5d":"j1ac989ce4e4dfb5d","j35e87febd6969b8e":"j35e87febd6969b8e","jc81bc1e24e51adc6":"jc81bc1e24e51adc6","j8556cab0b52d1020":"j8556cab0b52d1020","j806e851eff10ef8c":"j806e851eff10ef8c","j3ad9abf619514b0e":"j3ad9abf619514b0e","j0d02796dc8fd8023":"j0d02796dc8fd8023","j7f9b6259eba60371":"j7f9b6259eba60371","j6ffe6d86515d359e":"j6ffe6d86515d359e","j92942d64b072de84":"j92942d64b072de84","j095e3d3d88e94cc7":"j095e3d3d88e94cc7"};const TYPES=[{"id":"j1ef8a280ca58a211","lv":3},{"id":"j3f6aca9ed3db2280","lv":4},{"id":"jb4e6975f21f5d0e2","lv":4},{"id":"j0d0139a9bff228b4","lv":4},{"id":"j3b49e0bb9b463dab","lv":4},{"id":"j609d3886d1cd0a80","lv":3},{"id":"jc3da12dec6b1b69b","lv":4},{"id":"j6c7fa08b978cbdac","lv":4},{"id":"j4d55e3f81c5c3b2c","lv":4},{"id":"jd5cb2ce8e9fca5fd","lv":4},{"id":"j897fef3ae375b3ce","lv":4},{"id":"j1fb99fcdf0a12947","lv":4},{"id":"jf860c814fcb2874e","lv":3},{"id":"jd5a6461407a52751","lv":2},{"id":"jda07ddd66c5656e9","lv":4},{"id":"j091821fd8abb237f","lv":4},{"id":"j7e329affe5b153f3","lv":3},{"id":"j130bc9f7cac1be5a","lv":4},{"id":"je3aeef4106eb8093","lv":4},{"id":"jf68f75b057a68a44","lv":4},{"id":"jdc7f1d608e999dc1","lv":4},{"id":"j20762177d709f931","lv":4},{"id":"jae555b293850030a","lv":4},{"id":"jd6e8e9c9050bd507","lv":4},{"id":"j4a5dd7f19f11b45d","lv":4},{"id":"j10364eee39cc6abf","lv":1},{"id":"j6c4b37cb1d552e03","lv":4},{"id":"j9e0fbaed14243d0e","lv":4},{"id":"j15b84c476a20b666","lv":4},{"id":"j201e070ab79a7b7b","lv":4},{"id":"jf12de6f231e85d10","lv":3},{"id":"jf8a4457125e7229f","lv":4},{"id":"jef071b28d10e764b","lv":4},{"id":"jf3ce455fb7dd5ac3","lv":4},{"id":"je81cc98eab8381b7","lv":3},{"id":"j624bc4451b185656","lv":4},{"id":"j8d35b636afc93576","lv":3},{"id":"j1ac989ce4e4dfb5d","lv":4},{"id":"j35e87febd6969b8e","lv":4},{"id":"jc81bc1e24e51adc6","lv":4},{"id":"j8556cab0b52d1020","lv":4},{"id":"j806e851eff10ef8c","lv":4},{"id":"j3ad9abf619514b0e","lv":4},{"id":"j0d02796dc8fd8023","lv":4},{"id":"j7f9b6259eba60371","lv":4},{"id":"j6ffe6d86515d359e","lv":4},{"id":"j92942d64b072de84","lv":3},{"id":"j095e3d3d88e94cc7","lv":3}];
REGISTER({unit:"61-04-02",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
