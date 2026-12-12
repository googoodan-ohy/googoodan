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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_84a84744d3a6";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j529caaace6326b68":"j529caaace6326b68","j964be2a2795ff380":"j964be2a2795ff380","j58c4cdd223e9c130":"j58c4cdd223e9c130","ja272d273c82e6aed":"ja272d273c82e6aed","jb83fd0d6fbaa7889":"jb83fd0d6fbaa7889","j8651c285245aea6d":"j8651c285245aea6d","jf306fccb85ab803f":"jf306fccb85ab803f","j877e254ef0c6d196":"j877e254ef0c6d196","j060c6af333c65121":"j060c6af333c65121","jc5cb476ca30acf5f":"jc5cb476ca30acf5f","j6a6376b49683820d":"j6a6376b49683820d","j2393acc23a5b17cb":"j2393acc23a5b17cb","j28fbead9188ab79d":"j28fbead9188ab79d","j105ee32b852ec4cf":"j105ee32b852ec4cf","j0cf5485f4ae4dc8f":"j0cf5485f4ae4dc8f","jca0f4b0c07203985":"jca0f4b0c07203985","jc95cd85384ba8ff9":"jc95cd85384ba8ff9","jb685f1745da7d3ff":"jb685f1745da7d3ff","j594cdb623697d71b":"j594cdb623697d71b","j29d8b0faca87d534":"j29d8b0faca87d534","j088a7a49606095b7":"j088a7a49606095b7","j1f849379e71fd8a5":"j1f849379e71fd8a5","j769c977c5baaa22f":"j769c977c5baaa22f","je92c93b7ffe7f1f5":"je92c93b7ffe7f1f5","j45b48884ee206598":"j45b48884ee206598"};const TYPES=[{"id":"j529caaace6326b68","lv":4},{"id":"j964be2a2795ff380","lv":4},{"id":"j58c4cdd223e9c130","lv":4},{"id":"ja272d273c82e6aed","lv":3},{"id":"jb83fd0d6fbaa7889","lv":3},{"id":"j8651c285245aea6d","lv":3},{"id":"jf306fccb85ab803f","lv":4},{"id":"j877e254ef0c6d196","lv":3},{"id":"j060c6af333c65121","lv":3},{"id":"jc5cb476ca30acf5f","lv":3},{"id":"j6a6376b49683820d","lv":4},{"id":"j2393acc23a5b17cb","lv":4},{"id":"j28fbead9188ab79d","lv":4},{"id":"j105ee32b852ec4cf","lv":4},{"id":"j0cf5485f4ae4dc8f","lv":4},{"id":"jca0f4b0c07203985","lv":4},{"id":"jc95cd85384ba8ff9","lv":4},{"id":"jb685f1745da7d3ff","lv":4},{"id":"j594cdb623697d71b","lv":4},{"id":"j29d8b0faca87d534","lv":2},{"id":"j088a7a49606095b7","lv":4},{"id":"j1f849379e71fd8a5","lv":4},{"id":"j769c977c5baaa22f","lv":1},{"id":"je92c93b7ffe7f1f5","lv":2},{"id":"j45b48884ee206598","lv":2}];
REGISTER({unit:"62-04-03",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
