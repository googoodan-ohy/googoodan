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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_60905a082dc0";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"jd8216bed63e59130":"jd8216bed63e59130","j03398a43a9f6b3c2":"j03398a43a9f6b3c2","j6f647c3cc9bcd962":"j6f647c3cc9bcd962","j671037b35c6a865a":"j671037b35c6a865a","j7ed19ae7023ba0a3":"j7ed19ae7023ba0a3","jf415e7ef12f00949":"jf415e7ef12f00949","j709eedd50718757e":"j709eedd50718757e","jd708d83716117de2":"jd708d83716117de2","j10cef676e97b6807":"j10cef676e97b6807","j77904357e07faf5b":"j77904357e07faf5b","jf6ec86f19183ba58":"jf6ec86f19183ba58","jb41b72c85358e110":"jb41b72c85358e110","j32f7d35ac39d5894":"j32f7d35ac39d5894","j6c6fa4c6aad9c02b":"j6c6fa4c6aad9c02b","j645b30b394754491":"j645b30b394754491","j14a0a0bd448d7a7a":"j14a0a0bd448d7a7a","j9cb6640c9eb63f0a":"j9cb6640c9eb63f0a","j6f9272b0334928e9":"j6f9272b0334928e9","j0ec986a8e02a51f3":"j0ec986a8e02a51f3","j6b804d9fa76129ea":"j6b804d9fa76129ea","j81901d8683b52e8c":"j81901d8683b52e8c","j34ae4db3a12e1ac7":"j34ae4db3a12e1ac7","j44cb9ac9414b9c84":"j44cb9ac9414b9c84","j07856b7e66358838":"j07856b7e66358838","j9d28af2e6e34cbbd":"j9d28af2e6e34cbbd","jee1a8d740308f6e8":"jee1a8d740308f6e8","j19caeaa7531fcaa1":"j19caeaa7531fcaa1","j22d5a393032c3b54":"j22d5a393032c3b54","ja9fa0e9dfda05d9e":"ja9fa0e9dfda05d9e","jc520cd6be9ecb7f0":"jc520cd6be9ecb7f0","j91512564e00e1ac5":"j91512564e00e1ac5","jfee5728cab4655e4":"jfee5728cab4655e4","jfbc74f5bbd500e9b":"jfbc74f5bbd500e9b","ja7c82c1e106c853f":"ja7c82c1e106c853f","j0cc34ddf1861a77d":"j0cc34ddf1861a77d","j77d9dc1b10ee0bb1":"j77d9dc1b10ee0bb1","ja06af50d7367844a":"ja06af50d7367844a","jf089c055b4f59632":"jf089c055b4f59632","j4bf8e16a95ad6cda":"j4bf8e16a95ad6cda","jf452da3911713f99":"jf452da3911713f99","j1eafbb73d988a192":"j1eafbb73d988a192","jb85a049dd6896fb7":"jb85a049dd6896fb7","j4a3bf03e94f0a3c9":"j4a3bf03e94f0a3c9","j1c82590a361d0854":"j1c82590a361d0854","ja1ca0e861fd15a62":"ja1ca0e861fd15a62","j80219d74e8665fda":"j80219d74e8665fda","j81e21488d4b32637":"j81e21488d4b32637","j5b59124dd0cfeb8d":"j5b59124dd0cfeb8d","j18c53bf20e37730f":"j18c53bf20e37730f","j58b928137b200507":"j58b928137b200507","jb8665527648e3478":"jb8665527648e3478","j7dfecba2fdb6f47d":"j7dfecba2fdb6f47d","j3543d34cadad8082":"j3543d34cadad8082","j2dd5c61dd9939acd":"j2dd5c61dd9939acd","j3f73ed29d50b7c59":"j3f73ed29d50b7c59","j518eb6ee9f294003":"j518eb6ee9f294003","j863b9b4fb776aaa8":"j863b9b4fb776aaa8","jd3133f3a6d66fbd2":"jd3133f3a6d66fbd2"};const TYPES=[{"id":"jd8216bed63e59130","lv":3},{"id":"j03398a43a9f6b3c2","lv":3},{"id":"j6f647c3cc9bcd962","lv":4},{"id":"j671037b35c6a865a","lv":4},{"id":"j7ed19ae7023ba0a3","lv":4},{"id":"jf415e7ef12f00949","lv":3},{"id":"j709eedd50718757e","lv":4},{"id":"jd708d83716117de2","lv":4},{"id":"j10cef676e97b6807","lv":4},{"id":"j77904357e07faf5b","lv":3},{"id":"jf6ec86f19183ba58","lv":4},{"id":"jb41b72c85358e110","lv":3},{"id":"j32f7d35ac39d5894","lv":4},{"id":"j6c6fa4c6aad9c02b","lv":4},{"id":"j645b30b394754491","lv":4},{"id":"j14a0a0bd448d7a7a","lv":3},{"id":"j9cb6640c9eb63f0a","lv":4},{"id":"j6f9272b0334928e9","lv":4},{"id":"j0ec986a8e02a51f3","lv":4},{"id":"j6b804d9fa76129ea","lv":4},{"id":"j81901d8683b52e8c","lv":4},{"id":"j34ae4db3a12e1ac7","lv":4},{"id":"j44cb9ac9414b9c84","lv":4},{"id":"j07856b7e66358838","lv":4},{"id":"j9d28af2e6e34cbbd","lv":4},{"id":"jee1a8d740308f6e8","lv":4},{"id":"j19caeaa7531fcaa1","lv":4},{"id":"j22d5a393032c3b54","lv":4},{"id":"ja9fa0e9dfda05d9e","lv":4},{"id":"jc520cd6be9ecb7f0","lv":2},{"id":"j91512564e00e1ac5","lv":4},{"id":"jfee5728cab4655e4","lv":4},{"id":"jfbc74f5bbd500e9b","lv":4},{"id":"ja7c82c1e106c853f","lv":4},{"id":"j0cc34ddf1861a77d","lv":4},{"id":"j77d9dc1b10ee0bb1","lv":4},{"id":"ja06af50d7367844a","lv":2},{"id":"jf089c055b4f59632","lv":3},{"id":"j4bf8e16a95ad6cda","lv":4},{"id":"jf452da3911713f99","lv":4},{"id":"j1eafbb73d988a192","lv":3},{"id":"jb85a049dd6896fb7","lv":4},{"id":"j4a3bf03e94f0a3c9","lv":4},{"id":"j1c82590a361d0854","lv":4},{"id":"ja1ca0e861fd15a62","lv":4},{"id":"j80219d74e8665fda","lv":4},{"id":"j81e21488d4b32637","lv":3},{"id":"j5b59124dd0cfeb8d","lv":4},{"id":"j18c53bf20e37730f","lv":4},{"id":"j58b928137b200507","lv":4},{"id":"jb8665527648e3478","lv":3},{"id":"j7dfecba2fdb6f47d","lv":4},{"id":"j3543d34cadad8082","lv":3},{"id":"j2dd5c61dd9939acd","lv":4},{"id":"j3f73ed29d50b7c59","lv":3},{"id":"j518eb6ee9f294003","lv":3},{"id":"j863b9b4fb776aaa8","lv":4},{"id":"jd3133f3a6d66fbd2","lv":4}];
REGISTER({unit:"61-06-01",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
