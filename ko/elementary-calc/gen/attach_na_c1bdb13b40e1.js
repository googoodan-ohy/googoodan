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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_c1bdb13b40e1";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j1776ba4873415269":"j1776ba4873415269","j9601e0d3dccbbf55":"j9601e0d3dccbbf55","jbec6b033df03831d":"jbec6b033df03831d","j49de35313d7c34d3":"j49de35313d7c34d3","j864bfdcc45369127":"j864bfdcc45369127","j07d02b8a2f5e4ce6":"j07d02b8a2f5e4ce6","j8c5f8d4062f7b8b3":"j8c5f8d4062f7b8b3","j1e234f26d9544886":"j1e234f26d9544886","j49e995ef22db81c4":"j49e995ef22db81c4","j79fce33452494db6":"j79fce33452494db6","j4857130231e39e11":"j4857130231e39e11","j7f5acd9a866411c1":"j7f5acd9a866411c1","j10f1b8990ef3e1a7":"j10f1b8990ef3e1a7","j2b766b1743bb5e43":"j2b766b1743bb5e43","jeef12a54bec62cc9":"jeef12a54bec62cc9","j477147e0799db1e6":"j477147e0799db1e6","j03ecac2e0a686b1a":"j03ecac2e0a686b1a","j43c97d1172c7c886":"j43c97d1172c7c886","jaa2597421d33ce30":"jaa2597421d33ce30","jc68bec671beb8bd6":"jc68bec671beb8bd6","j6004ae7f61e2159c":"j6004ae7f61e2159c","j5f5dab62f90c9209":"j5f5dab62f90c9209","j03ab10dab5a5ceaf":"j03ab10dab5a5ceaf","j00189ebb995acee2":"j00189ebb995acee2","jd1540b3821c80323":"jd1540b3821c80323","jef3372d7cf355990":"jef3372d7cf355990","j7e9d9dda3dd02596":"j7e9d9dda3dd02596","j3eeb3da822c35433":"j3eeb3da822c35433","j196881c39480f3b2":"j196881c39480f3b2","jb0679a8922a4bfad":"jb0679a8922a4bfad","j81c44fd101fa4ffc":"j81c44fd101fa4ffc","jfcfc520e78fcd5f8":"jfcfc520e78fcd5f8","jd890b6e59c681d92":"jd890b6e59c681d92","j5652806a0c0818fd":"j5652806a0c0818fd","j8b7dbafb8ea6ef32":"j8b7dbafb8ea6ef32","j5ac6e7abdf33cd88":"j5ac6e7abdf33cd88","jecda82513bf540d2":"jecda82513bf540d2","j845b7e37b2c1e284":"j845b7e37b2c1e284","j5f3d4757213d1733":"j5f3d4757213d1733","j1aa55dcccf881a8b":"j1aa55dcccf881a8b","j72ad43105328616e":"j72ad43105328616e","j3dcccd62769dad76":"j3dcccd62769dad76","j4db8de2999a73fb3":"j4db8de2999a73fb3","j8c42e3b98c796a10":"j8c42e3b98c796a10","j66be6675ffbc0e04":"j66be6675ffbc0e04","j1e75fcf2a176c823":"j1e75fcf2a176c823","ja9e10d625cf1c968":"ja9e10d625cf1c968","j42574f31a220a096":"j42574f31a220a096","j243c6a597861dd3e":"j243c6a597861dd3e","j33784706f922b4cd":"j33784706f922b4cd","jf66e553d3117a210":"jf66e553d3117a210","jb26478dbd00efe84":"jb26478dbd00efe84","ja9c8620b41a0e3dd":"ja9c8620b41a0e3dd","j039844e140fd30c9":"j039844e140fd30c9","j668fd432a02730d8":"j668fd432a02730d8","ja5fce865544f5002":"ja5fce865544f5002","j4cb3c10cc4749285":"j4cb3c10cc4749285","j7467d0532428c2ef":"j7467d0532428c2ef"};const TYPES=[{"id":"j1776ba4873415269","lv":4},{"id":"j9601e0d3dccbbf55","lv":4},{"id":"jbec6b033df03831d","lv":3},{"id":"j49de35313d7c34d3","lv":4},{"id":"j864bfdcc45369127","lv":3},{"id":"j07d02b8a2f5e4ce6","lv":1},{"id":"j8c5f8d4062f7b8b3","lv":4},{"id":"j1e234f26d9544886","lv":2},{"id":"j49e995ef22db81c4","lv":1},{"id":"j79fce33452494db6","lv":4},{"id":"j4857130231e39e11","lv":4},{"id":"j7f5acd9a866411c1","lv":3},{"id":"j10f1b8990ef3e1a7","lv":4},{"id":"j2b766b1743bb5e43","lv":4},{"id":"jeef12a54bec62cc9","lv":4},{"id":"j477147e0799db1e6","lv":3},{"id":"j03ecac2e0a686b1a","lv":4},{"id":"j43c97d1172c7c886","lv":4},{"id":"jaa2597421d33ce30","lv":3},{"id":"jc68bec671beb8bd6","lv":3},{"id":"j6004ae7f61e2159c","lv":2},{"id":"j5f5dab62f90c9209","lv":4},{"id":"j03ab10dab5a5ceaf","lv":4},{"id":"j00189ebb995acee2","lv":1},{"id":"jd1540b3821c80323","lv":2},{"id":"jef3372d7cf355990","lv":2},{"id":"j7e9d9dda3dd02596","lv":2},{"id":"j3eeb3da822c35433","lv":1},{"id":"j196881c39480f3b2","lv":2},{"id":"jb0679a8922a4bfad","lv":1},{"id":"j81c44fd101fa4ffc","lv":4},{"id":"jfcfc520e78fcd5f8","lv":4},{"id":"jd890b6e59c681d92","lv":4},{"id":"j5652806a0c0818fd","lv":4},{"id":"j8b7dbafb8ea6ef32","lv":2},{"id":"j5ac6e7abdf33cd88","lv":1},{"id":"jecda82513bf540d2","lv":2},{"id":"j845b7e37b2c1e284","lv":2},{"id":"j5f3d4757213d1733","lv":3},{"id":"j1aa55dcccf881a8b","lv":2},{"id":"j72ad43105328616e","lv":4},{"id":"j3dcccd62769dad76","lv":2},{"id":"j4db8de2999a73fb3","lv":1},{"id":"j8c42e3b98c796a10","lv":1},{"id":"j66be6675ffbc0e04","lv":2},{"id":"j1e75fcf2a176c823","lv":1},{"id":"ja9e10d625cf1c968","lv":1},{"id":"j42574f31a220a096","lv":1},{"id":"j243c6a597861dd3e","lv":1},{"id":"j33784706f922b4cd","lv":2},{"id":"jf66e553d3117a210","lv":3},{"id":"jb26478dbd00efe84","lv":3},{"id":"ja9c8620b41a0e3dd","lv":2},{"id":"j039844e140fd30c9","lv":2},{"id":"j668fd432a02730d8","lv":1},{"id":"ja5fce865544f5002","lv":1},{"id":"j4cb3c10cc4749285","lv":1},{"id":"j7467d0532428c2ef","lv":1}];
REGISTER({unit:"62-06-02",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
