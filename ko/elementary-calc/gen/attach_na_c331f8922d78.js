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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_c331f8922d78";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"jebf61aaa5760c8b5":"jebf61aaa5760c8b5","jb7d717e53d4a7973":"jb7d717e53d4a7973","jc407002ea2310962":"jc407002ea2310962","j78284da0d8c8e200":"j78284da0d8c8e200","j298f08f0d98c3c9c":"j298f08f0d98c3c9c","j6f7204615d0052a3":"j6f7204615d0052a3","j24c1d6022104af88":"j24c1d6022104af88","j5408f7b3e74eca40":"j5408f7b3e74eca40","ja423b80ded603d62":"ja423b80ded603d62","j3ccece2734866e62":"j3ccece2734866e62","jdeaadc4e90b4697d":"jdeaadc4e90b4697d","jf49353ea25a71610":"jf49353ea25a71610","j236439ed316ba5f8":"j236439ed316ba5f8","j7d2b97f1e7b074bb":"j7d2b97f1e7b074bb","jbd55c15d2423c11a":"jbd55c15d2423c11a","j54a4126e194688f5":"j54a4126e194688f5","je5f8f3e0c2bb92f6":"je5f8f3e0c2bb92f6","jaae089c29cc0a87b":"jaae089c29cc0a87b","jc9158c0adaf02290":"jc9158c0adaf02290","j0d90d577f6fb20e3":"j0d90d577f6fb20e3","j68a76f5256da537d":"j68a76f5256da537d","j7027539935c5093d":"j7027539935c5093d","jf7bf9df71c76310f":"jf7bf9df71c76310f","j97638672cb127989":"j97638672cb127989","j62d373a80f933c19":"j62d373a80f933c19","j5fb9cb73c9c16f0c":"j5fb9cb73c9c16f0c","jf8adb4b1f2273eaf":"jf8adb4b1f2273eaf","jfeae2be3278d991f":"jfeae2be3278d991f"};const TYPES=[{"id":"jebf61aaa5760c8b5","lv":4},{"id":"jb7d717e53d4a7973","lv":3},{"id":"jc407002ea2310962","lv":3},{"id":"j78284da0d8c8e200","lv":3},{"id":"j298f08f0d98c3c9c","lv":4},{"id":"j6f7204615d0052a3","lv":3},{"id":"j24c1d6022104af88","lv":3},{"id":"j5408f7b3e74eca40","lv":3},{"id":"ja423b80ded603d62","lv":4},{"id":"j3ccece2734866e62","lv":4},{"id":"jdeaadc4e90b4697d","lv":3},{"id":"jf49353ea25a71610","lv":4},{"id":"j236439ed316ba5f8","lv":4},{"id":"j7d2b97f1e7b074bb","lv":3},{"id":"jbd55c15d2423c11a","lv":3},{"id":"j54a4126e194688f5","lv":3},{"id":"je5f8f3e0c2bb92f6","lv":3},{"id":"jaae089c29cc0a87b","lv":4},{"id":"jc9158c0adaf02290","lv":3},{"id":"j0d90d577f6fb20e3","lv":3},{"id":"j68a76f5256da537d","lv":4},{"id":"j7027539935c5093d","lv":3},{"id":"jf7bf9df71c76310f","lv":4},{"id":"j97638672cb127989","lv":4},{"id":"j62d373a80f933c19","lv":3},{"id":"j5fb9cb73c9c16f0c","lv":1},{"id":"jf8adb4b1f2273eaf","lv":3},{"id":"jfeae2be3278d991f","lv":4}];
REGISTER({unit:"61-05-03",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
