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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_0c6d6d9a354f";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j65917261e169e0cd":"j65917261e169e0cd","j289d5dd931ac306f":"j289d5dd931ac306f","j58e9c772d786cfc3":"j58e9c772d786cfc3","j6b8b88110d0dfded":"j6b8b88110d0dfded","ja2c36a616bab4aaf":"ja2c36a616bab4aaf","j2dae7fe5caa29ee3":"j2dae7fe5caa29ee3","ja7c83891b724859c":"ja7c83891b724859c","j2ed7a04db2c51eb2":"j2ed7a04db2c51eb2","jc11802a5f36b328d":"jc11802a5f36b328d","j0c804bfaa3d17b8c":"j0c804bfaa3d17b8c","jecca9223a0d0dfb9":"jecca9223a0d0dfb9","j198cd7141e5f3b66":"j198cd7141e5f3b66","j58111b180fa04398":"j58111b180fa04398","je00920a70de93d77":"je00920a70de93d77","j08eaa96482644afb":"j08eaa96482644afb","j9fdb4da0ffd2d256":"j9fdb4da0ffd2d256","j7e95e4747bb4418d":"j7e95e4747bb4418d","j62aaaa6b14aa580a":"j62aaaa6b14aa580a","jcb32b667debb4537":"jcb32b667debb4537","j4958c186e92acc25":"j4958c186e92acc25","j867934b8e46883ce":"j867934b8e46883ce","je2caf651a3cce9c8":"je2caf651a3cce9c8","jf388a3b75c5fcabb":"jf388a3b75c5fcabb","j43fd33638e02510c":"j43fd33638e02510c","jf73fc031474717b0":"jf73fc031474717b0","j75b191681579d930":"j75b191681579d930","jd4814f89eea4450e":"jd4814f89eea4450e","j8ed836b34e0556fc":"j8ed836b34e0556fc","jcff43c96ba79a883":"jcff43c96ba79a883","j90c2ecb5eee3131f":"j90c2ecb5eee3131f","j6c50191a8dbb9c3c":"j6c50191a8dbb9c3c","jd836e704606c18b4":"jd836e704606c18b4","j45a219db31dc192e":"j45a219db31dc192e","j38f4a335fe177c8d":"j38f4a335fe177c8d","j23a365aec83115f6":"j23a365aec83115f6","j8f1a34e14bf30631":"j8f1a34e14bf30631","jd3df486b4f484783":"jd3df486b4f484783","jd72725e5b349baed":"jd72725e5b349baed","jc5bc248add7001e3":"jc5bc248add7001e3","j19e56716bb24d95b":"j19e56716bb24d95b","j465b7fe0ef3def0a":"j465b7fe0ef3def0a","j46628a08cc3ebd4d":"j46628a08cc3ebd4d","j33dc887905436038":"j33dc887905436038","je0957c4b435a59ef":"je0957c4b435a59ef","jf29fb3595435d173":"jf29fb3595435d173","j14ccc7b363fde7c1":"j14ccc7b363fde7c1","jec177778896393a6":"jec177778896393a6","j755e0244dcad08d2":"j755e0244dcad08d2","j37641c409250c8e0":"j37641c409250c8e0"};const TYPES=[{"id":"j65917261e169e0cd","lv":4},{"id":"j289d5dd931ac306f","lv":4},{"id":"j58e9c772d786cfc3","lv":3},{"id":"j6b8b88110d0dfded","lv":3},{"id":"ja2c36a616bab4aaf","lv":1},{"id":"j2dae7fe5caa29ee3","lv":2},{"id":"ja7c83891b724859c","lv":3},{"id":"j2ed7a04db2c51eb2","lv":4},{"id":"jc11802a5f36b328d","lv":3},{"id":"j0c804bfaa3d17b8c","lv":3},{"id":"jecca9223a0d0dfb9","lv":2},{"id":"j198cd7141e5f3b66","lv":3},{"id":"j58111b180fa04398","lv":2},{"id":"je00920a70de93d77","lv":3},{"id":"j08eaa96482644afb","lv":3},{"id":"j9fdb4da0ffd2d256","lv":1},{"id":"j7e95e4747bb4418d","lv":4},{"id":"j62aaaa6b14aa580a","lv":4},{"id":"jcb32b667debb4537","lv":1},{"id":"j4958c186e92acc25","lv":2},{"id":"j867934b8e46883ce","lv":1},{"id":"je2caf651a3cce9c8","lv":3},{"id":"jf388a3b75c5fcabb","lv":4},{"id":"j43fd33638e02510c","lv":1},{"id":"jf73fc031474717b0","lv":4},{"id":"j75b191681579d930","lv":3},{"id":"jd4814f89eea4450e","lv":3},{"id":"j8ed836b34e0556fc","lv":4},{"id":"jcff43c96ba79a883","lv":4},{"id":"j90c2ecb5eee3131f","lv":4},{"id":"j6c50191a8dbb9c3c","lv":3},{"id":"jd836e704606c18b4","lv":2},{"id":"j45a219db31dc192e","lv":1},{"id":"j38f4a335fe177c8d","lv":2},{"id":"j23a365aec83115f6","lv":2},{"id":"j8f1a34e14bf30631","lv":3},{"id":"jd3df486b4f484783","lv":2},{"id":"jd72725e5b349baed","lv":1},{"id":"jc5bc248add7001e3","lv":1},{"id":"j19e56716bb24d95b","lv":1},{"id":"j465b7fe0ef3def0a","lv":1},{"id":"j46628a08cc3ebd4d","lv":1},{"id":"j33dc887905436038","lv":4},{"id":"je0957c4b435a59ef","lv":3},{"id":"jf29fb3595435d173","lv":1},{"id":"j14ccc7b363fde7c1","lv":1},{"id":"jec177778896393a6","lv":1},{"id":"j755e0244dcad08d2","lv":2},{"id":"j37641c409250c8e0","lv":4}];
REGISTER({unit:"62-05-01",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
