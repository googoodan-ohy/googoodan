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
const P="native_b3a0bc89e0737683cbaf",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_bd75cfff13a2";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j306d8b784a3e9e12":"j306d8b784a3e9e12","j8ce8a42213ceac62":"j8ce8a42213ceac62","j6b95345c349f7fa0":"j6b95345c349f7fa0","ja3ff497aeaef6e14":"ja3ff497aeaef6e14","je20ed05bd6f5a503":"je20ed05bd6f5a503","j351a87b4e3134ae8":"j351a87b4e3134ae8","jfc4bfd0aa94af9fa":"jfc4bfd0aa94af9fa","jdbec9507f60e3922":"jdbec9507f60e3922","j03763ed025230a76":"j03763ed025230a76","j2f25774ddd07e41f":"j2f25774ddd07e41f","j27f2f842b6632422":"j27f2f842b6632422","jb43fb53941653e27":"jb43fb53941653e27","j53ad410a4dafe70c":"j53ad410a4dafe70c","jd0914fc8a95f8573":"jd0914fc8a95f8573","j6211deea9176ef48":"j6211deea9176ef48","jce3289a002f995d2":"jce3289a002f995d2","je7cd48d0f1ce93f6":"je7cd48d0f1ce93f6","jbac936ee0032664b":"jbac936ee0032664b","j8935457843b0f215":"j8935457843b0f215","je4d2559a6f6886f1":"je4d2559a6f6886f1","j252cc3a473ee5289":"j252cc3a473ee5289","j52a394984e3b3acc":"j52a394984e3b3acc","j729036b5a5fb782d":"j729036b5a5fb782d","j8e2ab52569250490":"j8e2ab52569250490","j13c4d167d10025d6":"j13c4d167d10025d6","j9a52900ebd6e6f4e":"j9a52900ebd6e6f4e","j51148f68daa15560":"j51148f68daa15560","j1ae769f5b7f8025b":"j1ae769f5b7f8025b","jc6d6446c488610b1":"jc6d6446c488610b1","jab40602e44f1c495":"jab40602e44f1c495","j308884da920e0aa3":"j308884da920e0aa3","j5097d5aaedd289c8":"j5097d5aaedd289c8","j4630ba635d58d241":"j4630ba635d58d241","j3b60a3ed3fad4cc3":"j3b60a3ed3fad4cc3","jbc42ca176e29d0a8":"jbc42ca176e29d0a8","jc3d61f9c1c1f02b3":"jc3d61f9c1c1f02b3","jb4e531bd08382506":"jb4e531bd08382506"};const TYPES=[{"id":"j306d8b784a3e9e12","lv":3},{"id":"j8ce8a42213ceac62","lv":4},{"id":"j6b95345c349f7fa0","lv":3},{"id":"ja3ff497aeaef6e14","lv":4},{"id":"je20ed05bd6f5a503","lv":4},{"id":"j351a87b4e3134ae8","lv":3},{"id":"jfc4bfd0aa94af9fa","lv":4},{"id":"jdbec9507f60e3922","lv":4},{"id":"j03763ed025230a76","lv":4},{"id":"j2f25774ddd07e41f","lv":4},{"id":"j27f2f842b6632422","lv":3},{"id":"jb43fb53941653e27","lv":4},{"id":"j53ad410a4dafe70c","lv":2},{"id":"jd0914fc8a95f8573","lv":3},{"id":"j6211deea9176ef48","lv":4},{"id":"jce3289a002f995d2","lv":3},{"id":"je7cd48d0f1ce93f6","lv":2},{"id":"jbac936ee0032664b","lv":3},{"id":"j8935457843b0f215","lv":4},{"id":"je4d2559a6f6886f1","lv":3},{"id":"j252cc3a473ee5289","lv":3},{"id":"j52a394984e3b3acc","lv":3},{"id":"j729036b5a5fb782d","lv":3},{"id":"j8e2ab52569250490","lv":2},{"id":"j13c4d167d10025d6","lv":3},{"id":"j9a52900ebd6e6f4e","lv":3},{"id":"j51148f68daa15560","lv":3},{"id":"j1ae769f5b7f8025b","lv":3},{"id":"jc6d6446c488610b1","lv":3},{"id":"jab40602e44f1c495","lv":2},{"id":"j308884da920e0aa3","lv":2},{"id":"j5097d5aaedd289c8","lv":3},{"id":"j4630ba635d58d241","lv":3},{"id":"j3b60a3ed3fad4cc3","lv":3},{"id":"jbc42ca176e29d0a8","lv":4},{"id":"jc3d61f9c1c1f02b3","lv":1},{"id":"jb4e531bd08382506","lv":2}];
REGISTER({unit:"61-03-02",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
