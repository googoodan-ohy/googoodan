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
const P="native_5c2ba75b93ca1b6680ce",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_8a4de0482a66";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j3450413f2aab3013":"j3450413f2aab3013","jc0737c508b13a53b":"jc0737c508b13a53b","j6d0cb33d7146e9ed":"j6d0cb33d7146e9ed","jaf3fe6c972899aa5":"jaf3fe6c972899aa5","jf7b7820d97fb4bdc":"jf7b7820d97fb4bdc","j695d3e61d3b893ef":"j695d3e61d3b893ef","jc41c8b8d1dc6a0e2":"jc41c8b8d1dc6a0e2","j0e02c200617198e4":"j0e02c200617198e4","j892b8daa857502cd":"j892b8daa857502cd","j2c510e69d8ba4225":"j2c510e69d8ba4225","j925a9eb0f265f488":"j925a9eb0f265f488","jf09fb45e2b2b0789":"jf09fb45e2b2b0789","j1184b4149c1419b7":"j1184b4149c1419b7","j828cec65a7665825":"j828cec65a7665825","j3428d9665c017e3c":"j3428d9665c017e3c","j1e5f942a7cc65537":"j1e5f942a7cc65537","j04fc23c2227c7f80":"j04fc23c2227c7f80","j70c7f47403616326":"j70c7f47403616326","j116d87bfe48e7967":"j116d87bfe48e7967","j327ac3b492dc4a49":"j327ac3b492dc4a49","jd4add7d907f06243":"jd4add7d907f06243","je2f13e8a85a3bcde":"je2f13e8a85a3bcde","j31c95c31cd17222a":"j31c95c31cd17222a","j4beb593e2360756e":"j4beb593e2360756e","j30ea58823e7e1a5c":"j30ea58823e7e1a5c","j6f037ceecb310f82":"j6f037ceecb310f82","jfd004518677cf1c9":"jfd004518677cf1c9","j6ffeacd45516f318":"j6ffeacd45516f318","jc3c177dbd769be1e":"jc3c177dbd769be1e","jcfe34bb7b7ed153e":"jcfe34bb7b7ed153e","j536807cfc88a5cdb":"j536807cfc88a5cdb","j769ba09d8fc287fb":"j769ba09d8fc287fb","jab51e3cf334b9ee0":"jab51e3cf334b9ee0","jdd8089a9dca7dca2":"jdd8089a9dca7dca2","j8a8d416fb4025da9":"j8a8d416fb4025da9","jbfa7189cfb35129c":"jbfa7189cfb35129c","j97fcf7065bf86c12":"j97fcf7065bf86c12","j5ab4d186d07163ba":"j5ab4d186d07163ba","j96d6444726b9916b":"j96d6444726b9916b","ja630cb2c9e6dd2f7":"ja630cb2c9e6dd2f7","jd215d138602b69a5":"jd215d138602b69a5","j8d1074ec091887dc":"j8d1074ec091887dc","j2b5241928eced814":"j2b5241928eced814","ja6edf432dd52b5ac":"ja6edf432dd52b5ac","jd7c6835dfedb8214":"jd7c6835dfedb8214","j2b8c108b79ac1072":"j2b8c108b79ac1072","jbfaca68b09630a9a":"jbfaca68b09630a9a","jf8534285bcc9b909":"jf8534285bcc9b909","j20d641ff716d3676":"j20d641ff716d3676","je5f865d9ff5fdae3":"je5f865d9ff5fdae3","j09d106744ff13ec1":"j09d106744ff13ec1","jc42bd98ba214427b":"jc42bd98ba214427b"};const TYPES=[{"id":"j3450413f2aab3013","lv":4},{"id":"jc0737c508b13a53b","lv":4},{"id":"j6d0cb33d7146e9ed","lv":4},{"id":"jaf3fe6c972899aa5","lv":4},{"id":"jf7b7820d97fb4bdc","lv":4},{"id":"j695d3e61d3b893ef","lv":3},{"id":"jc41c8b8d1dc6a0e2","lv":4},{"id":"j0e02c200617198e4","lv":4},{"id":"j892b8daa857502cd","lv":3},{"id":"j2c510e69d8ba4225","lv":4},{"id":"j925a9eb0f265f488","lv":4},{"id":"jf09fb45e2b2b0789","lv":3},{"id":"j1184b4149c1419b7","lv":2},{"id":"j828cec65a7665825","lv":3},{"id":"j3428d9665c017e3c","lv":4},{"id":"j1e5f942a7cc65537","lv":4},{"id":"j04fc23c2227c7f80","lv":4},{"id":"j70c7f47403616326","lv":4},{"id":"j116d87bfe48e7967","lv":4},{"id":"j327ac3b492dc4a49","lv":4},{"id":"jd4add7d907f06243","lv":4},{"id":"je2f13e8a85a3bcde","lv":4},{"id":"j31c95c31cd17222a","lv":4},{"id":"j4beb593e2360756e","lv":3},{"id":"j30ea58823e7e1a5c","lv":4},{"id":"j6f037ceecb310f82","lv":4},{"id":"jfd004518677cf1c9","lv":3},{"id":"j6ffeacd45516f318","lv":3},{"id":"jc3c177dbd769be1e","lv":3},{"id":"jcfe34bb7b7ed153e","lv":2},{"id":"j536807cfc88a5cdb","lv":2},{"id":"j769ba09d8fc287fb","lv":2},{"id":"jab51e3cf334b9ee0","lv":4},{"id":"jdd8089a9dca7dca2","lv":3},{"id":"j8a8d416fb4025da9","lv":3},{"id":"jbfa7189cfb35129c","lv":3},{"id":"j97fcf7065bf86c12","lv":4},{"id":"j5ab4d186d07163ba","lv":3},{"id":"j96d6444726b9916b","lv":3},{"id":"ja630cb2c9e6dd2f7","lv":3},{"id":"jd215d138602b69a5","lv":3},{"id":"j8d1074ec091887dc","lv":2},{"id":"j2b5241928eced814","lv":2},{"id":"ja6edf432dd52b5ac","lv":2},{"id":"jd7c6835dfedb8214","lv":2},{"id":"j2b8c108b79ac1072","lv":2},{"id":"jbfaca68b09630a9a","lv":4},{"id":"jf8534285bcc9b909","lv":4},{"id":"j20d641ff716d3676","lv":3},{"id":"je5f865d9ff5fdae3","lv":2},{"id":"j09d106744ff13ec1","lv":4},{"id":"jc42bd98ba214427b","lv":2}];
REGISTER({unit:"62-05-03",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
