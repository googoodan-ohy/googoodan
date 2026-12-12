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
const P="native_2e71236ed070ff165446",API=window.TASK_NATIVE_PACKS&&window.TASK_NATIVE_PACKS[P];if(!API)throw Error('native pack not loaded: '+P);
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_a8bf04238c07";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j0d5db487abe36a53":"j0d5db487abe36a53","j122a1d2b178e952b":"j122a1d2b178e952b","jcb49d57f9648be60":"jcb49d57f9648be60","j990ebebdf08d2ec7":"j990ebebdf08d2ec7","j993d6b2859f9e807":"j993d6b2859f9e807","j2505679150e80ef7":"j2505679150e80ef7","j18b2cd695673fa7f":"j18b2cd695673fa7f","j6a08aec9bf9d7e22":"j6a08aec9bf9d7e22","j77b25b83d9c8e506":"j77b25b83d9c8e506","jaa93e6c40a08bb09":"jaa93e6c40a08bb09","jb8b835b367b72604":"jb8b835b367b72604","j3f5d929771797a6a":"j3f5d929771797a6a","j37ef3597828f8268":"j37ef3597828f8268","je97a5fe3b41657f7":"je97a5fe3b41657f7","ja7520380de787a23":"ja7520380de787a23","j014c91750565d237":"j014c91750565d237","j1947445ea68e4cb3":"j1947445ea68e4cb3","j106dae1a073c3574":"j106dae1a073c3574","je5210e0aa2e25568":"je5210e0aa2e25568","ja87ea6c3b8b49774":"ja87ea6c3b8b49774","j5e5fca56d9f8c000":"j5e5fca56d9f8c000","ja44ab8869f0e9c32":"ja44ab8869f0e9c32","jb115d63de116127b":"jb115d63de116127b","jfba53d4b2948b1e0":"jfba53d4b2948b1e0","j7aa9acf7096fd4a6":"j7aa9acf7096fd4a6","j7434528264a2dd8a":"j7434528264a2dd8a","j48981425c7003d1c":"j48981425c7003d1c","jfd27b03b321ebe0c":"jfd27b03b321ebe0c","j0c3c45a0d1069c24":"j0c3c45a0d1069c24","ja5bd3c5a23550059":"ja5bd3c5a23550059","j729ad072eefe2a54":"j729ad072eefe2a54","jc41c5a54300a54d7":"jc41c5a54300a54d7","j97ba049fa10f6a41":"j97ba049fa10f6a41","jed945b92e35e1f4d":"jed945b92e35e1f4d","j3a7652c512c5d62f":"j3a7652c512c5d62f","j0792750ebd72da77":"j0792750ebd72da77","j4419eed5e7a92bce":"j4419eed5e7a92bce","j62978edde3a94e87":"j62978edde3a94e87","j9161a410afce65ea":"j9161a410afce65ea","j2b1e9ee3dc60b57d":"j2b1e9ee3dc60b57d","j19d62b54820c8a0d":"j19d62b54820c8a0d","jefb747c0d1f3dc9b":"jefb747c0d1f3dc9b","jdd5c83b81f7b9ebe":"jdd5c83b81f7b9ebe","j9e331fdc8f1c1a3c":"j9e331fdc8f1c1a3c","j9fec17b445047d85":"j9fec17b445047d85","j4b42b822f4ea34c8":"j4b42b822f4ea34c8","jf307b4cf045c2413":"jf307b4cf045c2413","j58947d9c0a4ddae3":"j58947d9c0a4ddae3","jb8366d2aabef30fb":"jb8366d2aabef30fb","j69672ae68075906f":"j69672ae68075906f","jc0a4be5702986a77":"jc0a4be5702986a77","j720f3a770e52d5fa":"j720f3a770e52d5fa","j71b0977c27bd81b1":"j71b0977c27bd81b1","jf8dbb7056cb9be1e":"jf8dbb7056cb9be1e","j8611043d303b7340":"j8611043d303b7340","j78a75ac6398a70d9":"j78a75ac6398a70d9","j8d66fe0a227e57d2":"j8d66fe0a227e57d2","j21b7d249c1429282":"j21b7d249c1429282","j505c31feb8756bb3":"j505c31feb8756bb3","j5d904d13a70c3b97":"j5d904d13a70c3b97","j226e02701e58de9f":"j226e02701e58de9f","j5676a3330e627394":"j5676a3330e627394"};const TYPES=[{"id":"j0d5db487abe36a53","lv":3},{"id":"j122a1d2b178e952b","lv":3},{"id":"jcb49d57f9648be60","lv":4},{"id":"j990ebebdf08d2ec7","lv":3},{"id":"j993d6b2859f9e807","lv":4},{"id":"j2505679150e80ef7","lv":4},{"id":"j18b2cd695673fa7f","lv":3},{"id":"j6a08aec9bf9d7e22","lv":3},{"id":"j77b25b83d9c8e506","lv":3},{"id":"jaa93e6c40a08bb09","lv":2},{"id":"jb8b835b367b72604","lv":4},{"id":"j3f5d929771797a6a","lv":4},{"id":"j37ef3597828f8268","lv":3},{"id":"je97a5fe3b41657f7","lv":4},{"id":"ja7520380de787a23","lv":4},{"id":"j014c91750565d237","lv":4},{"id":"j1947445ea68e4cb3","lv":4},{"id":"j106dae1a073c3574","lv":4},{"id":"je5210e0aa2e25568","lv":4},{"id":"ja87ea6c3b8b49774","lv":4},{"id":"j5e5fca56d9f8c000","lv":2},{"id":"ja44ab8869f0e9c32","lv":4},{"id":"jb115d63de116127b","lv":4},{"id":"jfba53d4b2948b1e0","lv":4},{"id":"j7aa9acf7096fd4a6","lv":4},{"id":"j7434528264a2dd8a","lv":4},{"id":"j48981425c7003d1c","lv":4},{"id":"jfd27b03b321ebe0c","lv":4},{"id":"j0c3c45a0d1069c24","lv":4},{"id":"ja5bd3c5a23550059","lv":4},{"id":"j729ad072eefe2a54","lv":4},{"id":"jc41c5a54300a54d7","lv":4},{"id":"j97ba049fa10f6a41","lv":4},{"id":"jed945b92e35e1f4d","lv":1},{"id":"j3a7652c512c5d62f","lv":2},{"id":"j0792750ebd72da77","lv":3},{"id":"j4419eed5e7a92bce","lv":4},{"id":"j62978edde3a94e87","lv":3},{"id":"j9161a410afce65ea","lv":3},{"id":"j2b1e9ee3dc60b57d","lv":2},{"id":"j19d62b54820c8a0d","lv":3},{"id":"jefb747c0d1f3dc9b","lv":3},{"id":"jdd5c83b81f7b9ebe","lv":2},{"id":"j9e331fdc8f1c1a3c","lv":3},{"id":"j9fec17b445047d85","lv":4},{"id":"j4b42b822f4ea34c8","lv":2},{"id":"jf307b4cf045c2413","lv":3},{"id":"j58947d9c0a4ddae3","lv":3},{"id":"jb8366d2aabef30fb","lv":2},{"id":"j69672ae68075906f","lv":2},{"id":"jc0a4be5702986a77","lv":3},{"id":"j720f3a770e52d5fa","lv":4},{"id":"j71b0977c27bd81b1","lv":3},{"id":"jf8dbb7056cb9be1e","lv":3},{"id":"j8611043d303b7340","lv":4},{"id":"j78a75ac6398a70d9","lv":4},{"id":"j8d66fe0a227e57d2","lv":2},{"id":"j21b7d249c1429282","lv":1},{"id":"j505c31feb8756bb3","lv":1},{"id":"j5d904d13a70c3b97","lv":2},{"id":"j226e02701e58de9f","lv":2},{"id":"j5676a3330e627394","lv":3}];
REGISTER({unit:"52-02-01",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
