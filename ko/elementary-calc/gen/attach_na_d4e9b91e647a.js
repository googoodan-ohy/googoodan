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
window.TASK_NATIVE_ROUTES=window.TASK_NATIVE_ROUTES||Object.create(null);const K="attach_na_d4e9b91e647a";if(typeof CALLS!=='undefined')CALLS[K]=1;if(window.TASK_NATIVE_ROUTES[K])return;window.TASK_NATIVE_ROUTES[K]=1;
const M={"j1b8342949c8ca002":"j1b8342949c8ca002","jab35d56a22946114":"jab35d56a22946114","j480c6b6b65535398":"j480c6b6b65535398","jf99a073ee7cc0daa":"jf99a073ee7cc0daa","jfc9978928ab8c407":"jfc9978928ab8c407","jd685c9a52d6fb4be":"jd685c9a52d6fb4be","jb9d4b8091bd0423a":"jb9d4b8091bd0423a","jbe56756d8c3030dd":"jbe56756d8c3030dd","j78ed9874109a3eac":"j78ed9874109a3eac","j934d8669c22a91ef":"j934d8669c22a91ef","ja406c80d05e2be1b":"ja406c80d05e2be1b","j9bae681e40470f29":"j9bae681e40470f29","jbb48a3da032c28d8":"jbb48a3da032c28d8","j138f2068a8d40cd4":"j138f2068a8d40cd4","j2e12e19a58c4370e":"j2e12e19a58c4370e","j9bea0e50ea4a297c":"j9bea0e50ea4a297c","j7b22e354ee1703ce":"j7b22e354ee1703ce","jd7e3f28400169607":"jd7e3f28400169607","jffb9ae8e168709ab":"jffb9ae8e168709ab","ja02de003e68a45ad":"ja02de003e68a45ad","j1bb7417fafbb09e0":"j1bb7417fafbb09e0","j6f241e558560ad7f":"j6f241e558560ad7f","j77ce8451c92d6d46":"j77ce8451c92d6d46","jfb30227459ce58a2":"jfb30227459ce58a2","jb767d9985065d610":"jb767d9985065d610","ja6321a6adf141bba":"ja6321a6adf141bba","ja238bf255a2e1a5a":"ja238bf255a2e1a5a","j35481d39d640d233":"j35481d39d640d233","j37b7417e74286efc":"j37b7417e74286efc","j7f0748e7c2009c7e":"j7f0748e7c2009c7e","ja78d81a1098d41ca":"ja78d81a1098d41ca","j489e2b642e2683e1":"j489e2b642e2683e1","j175f933b533fcddc":"j175f933b533fcddc","j8a6a9eda45f1f464":"j8a6a9eda45f1f464","j6f384299a25afe7c":"j6f384299a25afe7c","ja4b10f85bbd8bff9":"ja4b10f85bbd8bff9","j8d629cddd10404bd":"j8d629cddd10404bd","jd1d6ac57ace743af":"jd1d6ac57ace743af","jd8ebe1a6744ad252":"jd8ebe1a6744ad252","j54259aacdf474923":"j54259aacdf474923","j7bbcaf3a3dacb609":"j7bbcaf3a3dacb609","j8ef5d4cfebfd3fb2":"j8ef5d4cfebfd3fb2","j39a3136825ada80e":"j39a3136825ada80e","jf07dbae44a18acd2":"jf07dbae44a18acd2","j5858797a18e13de4":"j5858797a18e13de4","jeb0c021258862d22":"jeb0c021258862d22","jc437e8cda9feeec4":"jc437e8cda9feeec4","j97c782a1f2cab18c":"j97c782a1f2cab18c","j2f2ac40d7d2c49b7":"j2f2ac40d7d2c49b7","ja7fe0bac36476e31":"ja7fe0bac36476e31","jb45f766fec826e7e":"jb45f766fec826e7e","ja3a00d3452a3bab2":"ja3a00d3452a3bab2","j58b95faf6872b737":"j58b95faf6872b737","j06bf01c3f6f9b0e4":"j06bf01c3f6f9b0e4","jc1858e6be09c7aef":"jc1858e6be09c7aef","jeaa2d5f2f17243c4":"jeaa2d5f2f17243c4","j2351033ecfa3c9db":"j2351033ecfa3c9db","jd5b9aff47ee90a0f":"jd5b9aff47ee90a0f","je66d9a77ff4c6eb1":"je66d9a77ff4c6eb1","j5503a4f0de4d97f7":"j5503a4f0de4d97f7","j3b9b2adbc3b73410":"j3b9b2adbc3b73410","j5c81564c31daa5c9":"j5c81564c31daa5c9","j512b27efa7b3470e":"j512b27efa7b3470e","j8a775a6fc51d08be":"j8a775a6fc51d08be","jb229ba9d53297835":"jb229ba9d53297835","je22c14a1e9bea76d":"je22c14a1e9bea76d","jf1e58df2b85005c7":"jf1e58df2b85005c7","j1c7be031d5dc8232":"j1c7be031d5dc8232","j061c4c570753e18b":"j061c4c570753e18b","j28d039a96d902051":"j28d039a96d902051","j482f3bce903d29c6":"j482f3bce903d29c6","jd98e427ef8b76506":"jd98e427ef8b76506","j48ae689cc78a66b1":"j48ae689cc78a66b1","j45dca84469bff749":"j45dca84469bff749","jb643c1a6c5246b5f":"jb643c1a6c5246b5f","j352de6db569aaf58":"j352de6db569aaf58","jad40de74277c2930":"jad40de74277c2930","jd612298fe789c544":"jd612298fe789c544","j9e2c800619e8ae59":"j9e2c800619e8ae59","jde44547e160310c2":"jde44547e160310c2"};const TYPES=[{"id":"j1b8342949c8ca002","lv":4},{"id":"jab35d56a22946114","lv":4},{"id":"j480c6b6b65535398","lv":4},{"id":"jf99a073ee7cc0daa","lv":4},{"id":"jfc9978928ab8c407","lv":4},{"id":"jd685c9a52d6fb4be","lv":3},{"id":"jb9d4b8091bd0423a","lv":3},{"id":"jbe56756d8c3030dd","lv":4},{"id":"j78ed9874109a3eac","lv":3},{"id":"j934d8669c22a91ef","lv":4},{"id":"ja406c80d05e2be1b","lv":3},{"id":"j9bae681e40470f29","lv":4},{"id":"jbb48a3da032c28d8","lv":3},{"id":"j138f2068a8d40cd4","lv":4},{"id":"j2e12e19a58c4370e","lv":4},{"id":"j9bea0e50ea4a297c","lv":4},{"id":"j7b22e354ee1703ce","lv":3},{"id":"jd7e3f28400169607","lv":4},{"id":"jffb9ae8e168709ab","lv":4},{"id":"ja02de003e68a45ad","lv":4},{"id":"j1bb7417fafbb09e0","lv":4},{"id":"j6f241e558560ad7f","lv":4},{"id":"j77ce8451c92d6d46","lv":4},{"id":"jfb30227459ce58a2","lv":4},{"id":"jb767d9985065d610","lv":4},{"id":"ja6321a6adf141bba","lv":4},{"id":"ja238bf255a2e1a5a","lv":4},{"id":"j35481d39d640d233","lv":4},{"id":"j37b7417e74286efc","lv":4},{"id":"j7f0748e7c2009c7e","lv":4},{"id":"ja78d81a1098d41ca","lv":4},{"id":"j489e2b642e2683e1","lv":4},{"id":"j175f933b533fcddc","lv":3},{"id":"j8a6a9eda45f1f464","lv":4},{"id":"j6f384299a25afe7c","lv":2},{"id":"ja4b10f85bbd8bff9","lv":2},{"id":"j8d629cddd10404bd","lv":4},{"id":"jd1d6ac57ace743af","lv":4},{"id":"jd8ebe1a6744ad252","lv":4},{"id":"j54259aacdf474923","lv":3},{"id":"j7bbcaf3a3dacb609","lv":4},{"id":"j8ef5d4cfebfd3fb2","lv":2},{"id":"j39a3136825ada80e","lv":2},{"id":"jf07dbae44a18acd2","lv":2},{"id":"j5858797a18e13de4","lv":2},{"id":"jeb0c021258862d22","lv":2},{"id":"jc437e8cda9feeec4","lv":2},{"id":"j97c782a1f2cab18c","lv":3},{"id":"j2f2ac40d7d2c49b7","lv":4},{"id":"ja7fe0bac36476e31","lv":2},{"id":"jb45f766fec826e7e","lv":2},{"id":"ja3a00d3452a3bab2","lv":2},{"id":"j58b95faf6872b737","lv":3},{"id":"j06bf01c3f6f9b0e4","lv":2},{"id":"jc1858e6be09c7aef","lv":2},{"id":"jeaa2d5f2f17243c4","lv":2},{"id":"j2351033ecfa3c9db","lv":2},{"id":"jd5b9aff47ee90a0f","lv":2},{"id":"je66d9a77ff4c6eb1","lv":2},{"id":"j5503a4f0de4d97f7","lv":2},{"id":"j3b9b2adbc3b73410","lv":2},{"id":"j5c81564c31daa5c9","lv":2},{"id":"j512b27efa7b3470e","lv":2},{"id":"j8a775a6fc51d08be","lv":3},{"id":"jb229ba9d53297835","lv":4},{"id":"je22c14a1e9bea76d","lv":2},{"id":"jf1e58df2b85005c7","lv":2},{"id":"j1c7be031d5dc8232","lv":2},{"id":"j061c4c570753e18b","lv":3},{"id":"j28d039a96d902051","lv":2},{"id":"j482f3bce903d29c6","lv":2},{"id":"jd98e427ef8b76506","lv":2},{"id":"j48ae689cc78a66b1","lv":3},{"id":"j45dca84469bff749","lv":2},{"id":"jb643c1a6c5246b5f","lv":2},{"id":"j352de6db569aaf58","lv":3},{"id":"jad40de74277c2930","lv":2},{"id":"jd612298fe789c544","lv":3},{"id":"j9e2c800619e8ae59","lv":3},{"id":"jde44547e160310c2","lv":3}];
REGISTER({unit:"62-01-02",types:TYPES,make:function(t,seed){const x=API.generateItem(M[String(t)],seed>>>0);if(!x)throw Error('empty generator');return{question:String(x.q??x.stem??x.question??''),choices:Array.isArray(x.c)&&x.c.length?x.c.map(String):Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined,answer:x.a??x.answer,solution:String(x.e??x.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(x.figure):x.figure)||undefined};}});
})();

})(REGISTER);
