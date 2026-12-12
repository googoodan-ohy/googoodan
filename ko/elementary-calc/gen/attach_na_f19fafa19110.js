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
const P="native_67c1329e1a193c12d212",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_f19fafa19110";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j99fbc9e4bd340a96":"j99fbc9e4bd340a96","jeef7f3f582c6a786":"jeef7f3f582c6a786","j602d73b975496317":"j602d73b975496317","jf773d52f58066f18":"jf773d52f58066f18","j3672f0889d22673d":"j3672f0889d22673d","j2b416c05f0db2118":"j2b416c05f0db2118","ja7cc9d8c3a5aff38":"ja7cc9d8c3a5aff38","jd320a36e6f627036":"jd320a36e6f627036","j94e424473fdb44ab":"j94e424473fdb44ab","j44f99458a57e8eff":"j44f99458a57e8eff","jae211ec5e9259a0b":"jae211ec5e9259a0b","jf08a08fe12b52a49":"jf08a08fe12b52a49","j37cabacd2f2c0c65":"j37cabacd2f2c0c65","j8271b1d2a8d13b6f":"j8271b1d2a8d13b6f","jb5d6f63589a937bf":"jb5d6f63589a937bf","j06069c4f43c40ca5":"j06069c4f43c40ca5","j0d45432d5c8039b8":"j0d45432d5c8039b8","j90526a60947a50df":"j90526a60947a50df","j318e89e3bad96b7d":"j318e89e3bad96b7d","j9a6cdcc2a63be748":"j9a6cdcc2a63be748","j1e7de1b794ace46a":"j1e7de1b794ace46a","jc2aae5e2423531ab":"jc2aae5e2423531ab","jfbbc5076f1cb003d":"jfbbc5076f1cb003d","j62950675ffb9137e":"j62950675ffb9137e","jf94ac6a018b5ac9a":"jf94ac6a018b5ac9a","j03ae5aeca4b6a055":"j03ae5aeca4b6a055","j94a528060c5a6f39":"j94a528060c5a6f39","j1e723971207d537d":"j1e723971207d537d","jc3eed85bbf21d802":"jc3eed85bbf21d802","je93ccc568c3636a9":"je93ccc568c3636a9","j95a82036678158d6":"j95a82036678158d6","jde5a898e0155914e":"jde5a898e0155914e","j1dfd0c25ef58c969":"j1dfd0c25ef58c969","j9b17479271053fe8":"j9b17479271053fe8","jfb328bfedb7112ed":"jfb328bfedb7112ed","jf212651f5c313157":"jf212651f5c313157","j3783942a9607a968":"j3783942a9607a968","j385c1bf575a9ff24":"j385c1bf575a9ff24","j31bdedcfd706694c":"j31bdedcfd706694c","j3ea97b80bc977e7e":"j3ea97b80bc977e7e","je47e479bacd9c7c6":"je47e479bacd9c7c6","j887df67d0beb44aa":"j887df67d0beb44aa","jc4a1505d9be36f87":"jc4a1505d9be36f87","j1c88562d41aa3042":"j1c88562d41aa3042","j14b1eb9c54b9fa6e":"j14b1eb9c54b9fa6e","ja539fe78af8f2b06":"ja539fe78af8f2b06","je30cae9da3a40f98":"je30cae9da3a40f98","j0133786dcdaa0bfc":"j0133786dcdaa0bfc","ja4ef75ea512520a5":"ja4ef75ea512520a5","j3048ec27f7798bff":"j3048ec27f7798bff","j51f8f5c53a75c52d":"j51f8f5c53a75c52d","j247c0b4b7282ab9b":"j247c0b4b7282ab9b"};const TYPES=[{"id":"j99fbc9e4bd340a96","lv":4},{"id":"jeef7f3f582c6a786","lv":3},{"id":"j602d73b975496317","lv":3},{"id":"jf773d52f58066f18","lv":3},{"id":"j3672f0889d22673d","lv":4},{"id":"j2b416c05f0db2118","lv":4},{"id":"ja7cc9d8c3a5aff38","lv":3},{"id":"jd320a36e6f627036","lv":3},{"id":"j94e424473fdb44ab","lv":3},{"id":"j44f99458a57e8eff","lv":4},{"id":"jae211ec5e9259a0b","lv":3},{"id":"jf08a08fe12b52a49","lv":3},{"id":"j37cabacd2f2c0c65","lv":4},{"id":"j8271b1d2a8d13b6f","lv":4},{"id":"jb5d6f63589a937bf","lv":1},{"id":"j06069c4f43c40ca5","lv":3},{"id":"j0d45432d5c8039b8","lv":2},{"id":"j90526a60947a50df","lv":1},{"id":"j318e89e3bad96b7d","lv":2},{"id":"j9a6cdcc2a63be748","lv":1},{"id":"j1e7de1b794ace46a","lv":2},{"id":"jc2aae5e2423531ab","lv":4},{"id":"jfbbc5076f1cb003d","lv":4},{"id":"j62950675ffb9137e","lv":1},{"id":"jf94ac6a018b5ac9a","lv":2},{"id":"j03ae5aeca4b6a055","lv":4},{"id":"j94a528060c5a6f39","lv":3},{"id":"j1e723971207d537d","lv":2},{"id":"jc3eed85bbf21d802","lv":2},{"id":"je93ccc568c3636a9","lv":2},{"id":"j95a82036678158d6","lv":2},{"id":"jde5a898e0155914e","lv":1},{"id":"j1dfd0c25ef58c969","lv":1},{"id":"j9b17479271053fe8","lv":3},{"id":"jfb328bfedb7112ed","lv":4},{"id":"jf212651f5c313157","lv":3},{"id":"j3783942a9607a968","lv":4},{"id":"j385c1bf575a9ff24","lv":4},{"id":"j31bdedcfd706694c","lv":1},{"id":"j3ea97b80bc977e7e","lv":4},{"id":"je47e479bacd9c7c6","lv":1},{"id":"j887df67d0beb44aa","lv":3},{"id":"jc4a1505d9be36f87","lv":2},{"id":"j1c88562d41aa3042","lv":2},{"id":"j14b1eb9c54b9fa6e","lv":1},{"id":"ja539fe78af8f2b06","lv":1},{"id":"je30cae9da3a40f98","lv":4},{"id":"j0133786dcdaa0bfc","lv":4},{"id":"ja4ef75ea512520a5","lv":4},{"id":"j3048ec27f7798bff","lv":2},{"id":"j51f8f5c53a75c52d","lv":2},{"id":"j247c0b4b7282ab9b","lv":2}];
REGISTER({unit:"52-03-03",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
