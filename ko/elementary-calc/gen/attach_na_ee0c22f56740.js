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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_ee0c22f56740";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j97547e65ed3d4b31":"j97547e65ed3d4b31","j9d6fb9db57d79ab6":"j9d6fb9db57d79ab6","j0adbef97c1222ea1":"j0adbef97c1222ea1","jbdc2a54d753f6d9a":"jbdc2a54d753f6d9a","j053670bf86b4bc4e":"j053670bf86b4bc4e","jad22684b81177136":"jad22684b81177136","j993f96b9a6270bab":"j993f96b9a6270bab","j39ed5772aa25da3e":"j39ed5772aa25da3e","jb3e2e899a25d297b":"jb3e2e899a25d297b","j3fd4be007675cc68":"j3fd4be007675cc68","j761eec692d29f1c0":"j761eec692d29f1c0","j2f3e6dc2a0bcdcc5":"j2f3e6dc2a0bcdcc5","j767e453d4b1c6efa":"j767e453d4b1c6efa","jf08176d374ff5e0d":"jf08176d374ff5e0d","j12665841240c35b9":"j12665841240c35b9","jac12035d6cf59dbd":"jac12035d6cf59dbd","j6f692418f7908732":"j6f692418f7908732","j2f6dcdc02a4efbce":"j2f6dcdc02a4efbce","j50e122c053510d6f":"j50e122c053510d6f","j1374b8abbd78d970":"j1374b8abbd78d970","j9497461fd573a846":"j9497461fd573a846","j38511538f82487c1":"j38511538f82487c1","j5f9c62acd59c3c3e":"j5f9c62acd59c3c3e","j41cc55dbc5eac27b":"j41cc55dbc5eac27b","jd44fbdd0382c0e68":"jd44fbdd0382c0e68","j56fdb3cca67689d4":"j56fdb3cca67689d4","j6f2535c9f0015d4f":"j6f2535c9f0015d4f","jc4607ad448686d4c":"jc4607ad448686d4c","jb0efcbaa51346339":"jb0efcbaa51346339","j68acb1f1d9720b8e":"j68acb1f1d9720b8e","j19247ef41a8bcb06":"j19247ef41a8bcb06","j3d0bb3389e733665":"j3d0bb3389e733665","jd055af1657a5c580":"jd055af1657a5c580","j51e98d3a838fa8fe":"j51e98d3a838fa8fe","j5358fbb4a100bbe5":"j5358fbb4a100bbe5","j2880e71a230b4ff1":"j2880e71a230b4ff1","j80bdb378fbe92944":"j80bdb378fbe92944","j69dc1a6cfda14ed1":"j69dc1a6cfda14ed1","j5d7f4dd8885d0adf":"j5d7f4dd8885d0adf","j9a05b6ab4bf7a9f3":"j9a05b6ab4bf7a9f3","j092908d21c3e2a47":"j092908d21c3e2a47","jc3fd9cc457f2b727":"jc3fd9cc457f2b727","j898833b834df16c4":"j898833b834df16c4","j292f9d676ef14abb":"j292f9d676ef14abb","j3bb43319f3eabe95":"j3bb43319f3eabe95","j4cfe14aac6aec575":"j4cfe14aac6aec575","j8760477396f56c02":"j8760477396f56c02","j21108528ff7e80c1":"j21108528ff7e80c1","j21dd9a191ca795fe":"j21dd9a191ca795fe","j1c48d17b796823ef":"j1c48d17b796823ef","j0b4ae782d44481ac":"j0b4ae782d44481ac","jaa517c803dd2cc9a":"jaa517c803dd2cc9a","jab4d17d1b6a65493":"jab4d17d1b6a65493","j04fed5152fbb5a83":"j04fed5152fbb5a83","j1725ea3f6480fe45":"j1725ea3f6480fe45","j6a15b5ac70115c2e":"j6a15b5ac70115c2e","jc217b65f4f5363c4":"jc217b65f4f5363c4","j608564a6a601d860":"j608564a6a601d860","jdc8e256d4471de79":"jdc8e256d4471de79","j15e5b734b2d3d700":"j15e5b734b2d3d700","j5edcd917ffc4f1c4":"j5edcd917ffc4f1c4","j822851f32fb24b42":"j822851f32fb24b42","j41e58f46d2b72540":"j41e58f46d2b72540","j0f638c3188816509":"j0f638c3188816509","jfa93b2adddcc0f80":"jfa93b2adddcc0f80","j3be8ed895df02ea7":"j3be8ed895df02ea7","j2a4b808b2e10855b":"j2a4b808b2e10855b","j0a2028b03ddc9361":"j0a2028b03ddc9361","jb585d206d6fad2a1":"jb585d206d6fad2a1","jadddf447b150495d":"jadddf447b150495d","j84219c5761939b7e":"j84219c5761939b7e","jd0e6e0cc9aacb6c3":"jd0e6e0cc9aacb6c3","j57a5f6f272a5c4ed":"j57a5f6f272a5c4ed","j4776dd5da1889960":"j4776dd5da1889960","j0bf5edc589df229d":"j0bf5edc589df229d","j55aace2daacac20c":"j55aace2daacac20c","j6ba747e1ce1326ad":"j6ba747e1ce1326ad","j9aec02b46869eab8":"j9aec02b46869eab8","j0d495062a9035f3f":"j0d495062a9035f3f","jdf3d4f40397fb188":"jdf3d4f40397fb188","jcffe256b6a79e445":"jcffe256b6a79e445","jc84484c4ede681f2":"jc84484c4ede681f2","j30295f6c106e4492":"j30295f6c106e4492","jc07b875dda7439ed":"jc07b875dda7439ed","j2c054568797e7a85":"j2c054568797e7a85","j1b4e26c3149afb12":"j1b4e26c3149afb12","jc8547dfac06856c7":"jc8547dfac06856c7","jb24e366578ff1dc9":"jb24e366578ff1dc9"};const TYPES=[{"id":"j97547e65ed3d4b31","lv":2},{"id":"j9d6fb9db57d79ab6","lv":3},{"id":"j0adbef97c1222ea1","lv":4},{"id":"jbdc2a54d753f6d9a","lv":4},{"id":"j053670bf86b4bc4e","lv":4},{"id":"jad22684b81177136","lv":4},{"id":"j993f96b9a6270bab","lv":1},{"id":"j39ed5772aa25da3e","lv":4},{"id":"jb3e2e899a25d297b","lv":4},{"id":"j3fd4be007675cc68","lv":3},{"id":"j761eec692d29f1c0","lv":4},{"id":"j2f3e6dc2a0bcdcc5","lv":4},{"id":"j767e453d4b1c6efa","lv":4},{"id":"jf08176d374ff5e0d","lv":3},{"id":"j12665841240c35b9","lv":2},{"id":"jac12035d6cf59dbd","lv":3},{"id":"j6f692418f7908732","lv":2},{"id":"j2f6dcdc02a4efbce","lv":2},{"id":"j50e122c053510d6f","lv":2},{"id":"j1374b8abbd78d970","lv":4},{"id":"j9497461fd573a846","lv":4},{"id":"j38511538f82487c1","lv":4},{"id":"j5f9c62acd59c3c3e","lv":4},{"id":"j41cc55dbc5eac27b","lv":3},{"id":"jd44fbdd0382c0e68","lv":2},{"id":"j56fdb3cca67689d4","lv":3},{"id":"j6f2535c9f0015d4f","lv":4},{"id":"jc4607ad448686d4c","lv":3},{"id":"jb0efcbaa51346339","lv":4},{"id":"j68acb1f1d9720b8e","lv":4},{"id":"j19247ef41a8bcb06","lv":4},{"id":"j3d0bb3389e733665","lv":4},{"id":"jd055af1657a5c580","lv":2},{"id":"j51e98d3a838fa8fe","lv":3},{"id":"j5358fbb4a100bbe5","lv":3},{"id":"j2880e71a230b4ff1","lv":4},{"id":"j80bdb378fbe92944","lv":4},{"id":"j69dc1a6cfda14ed1","lv":2},{"id":"j5d7f4dd8885d0adf","lv":2},{"id":"j9a05b6ab4bf7a9f3","lv":2},{"id":"j092908d21c3e2a47","lv":2},{"id":"jc3fd9cc457f2b727","lv":2},{"id":"j898833b834df16c4","lv":4},{"id":"j292f9d676ef14abb","lv":4},{"id":"j3bb43319f3eabe95","lv":4},{"id":"j4cfe14aac6aec575","lv":4},{"id":"j8760477396f56c02","lv":4},{"id":"j21108528ff7e80c1","lv":3},{"id":"j21dd9a191ca795fe","lv":2},{"id":"j1c48d17b796823ef","lv":1},{"id":"j0b4ae782d44481ac","lv":3},{"id":"jaa517c803dd2cc9a","lv":3},{"id":"jab4d17d1b6a65493","lv":2},{"id":"j04fed5152fbb5a83","lv":2},{"id":"j1725ea3f6480fe45","lv":2},{"id":"j6a15b5ac70115c2e","lv":2},{"id":"jc217b65f4f5363c4","lv":2},{"id":"j608564a6a601d860","lv":2},{"id":"jdc8e256d4471de79","lv":4},{"id":"j15e5b734b2d3d700","lv":1},{"id":"j5edcd917ffc4f1c4","lv":1},{"id":"j822851f32fb24b42","lv":3},{"id":"j41e58f46d2b72540","lv":2},{"id":"j0f638c3188816509","lv":3},{"id":"jfa93b2adddcc0f80","lv":2},{"id":"j3be8ed895df02ea7","lv":1},{"id":"j2a4b808b2e10855b","lv":3},{"id":"j0a2028b03ddc9361","lv":4},{"id":"jb585d206d6fad2a1","lv":2},{"id":"jadddf447b150495d","lv":3},{"id":"j84219c5761939b7e","lv":3},{"id":"jd0e6e0cc9aacb6c3","lv":1},{"id":"j57a5f6f272a5c4ed","lv":2},{"id":"j4776dd5da1889960","lv":1},{"id":"j0bf5edc589df229d","lv":1},{"id":"j55aace2daacac20c","lv":4},{"id":"j6ba747e1ce1326ad","lv":4},{"id":"j9aec02b46869eab8","lv":2},{"id":"j0d495062a9035f3f","lv":4},{"id":"jdf3d4f40397fb188","lv":2},{"id":"jcffe256b6a79e445","lv":2},{"id":"jc84484c4ede681f2","lv":2},{"id":"j30295f6c106e4492","lv":2},{"id":"jc07b875dda7439ed","lv":2},{"id":"j2c054568797e7a85","lv":2},{"id":"j1b4e26c3149afb12","lv":3},{"id":"jc8547dfac06856c7","lv":3},{"id":"jb24e366578ff1dc9","lv":1}];
REGISTER({unit:"62-04-02",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure,t):x.figure)||undefined};}});
})();

})(REGISTER);
