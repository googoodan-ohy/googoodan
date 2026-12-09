(function(){if(document.getElementById('ggd-dark-svg'))return;var d=document.createElement('div');d.id='ggd-dark-svg';d.setAttribute('aria-hidden','true');d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';d.innerHTML='<svg width="0" height="0"><filter id="ggd-dark" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR type="gamma" exponent="2.3"/><feFuncG type="gamma" exponent="2.3"/><feFuncB type="gamma" exponent="2.3"/></feComponentTransfer></filter></svg>';document.body.appendChild(d)})();
(function(){var m=document.querySelector('.site-header a.mock-link');if(!m||document.querySelector('.site-header a[href="/ko/elementary-calc/"]'))return;
var st='display:inline-flex;align-items:center;padding:7px 14px;border:1.5px solid #176e5c;border-radius:20px;background:#fff;color:#176e5c;font-size:14px;font-weight:bold;text-decoration:none;white-space:nowrap';
var ma=m.style.marginRight==='auto';if(ma)m.style.marginRight='';
var prev=m;[['초등단원평가','/ko/elementary-calc/'],['중등단원평가','/ko/middle/'],['고등단원평가','/ko/high/']].forEach(function(x,i){var a=document.createElement('a');a.className='mock-link';a.href=x[1];a.textContent=x[0];a.setAttribute('style',st+(ma&&i===2?';margin-right:auto':''));prev.after(a);prev=a})})();
(function(){
var L=document.querySelector('.layout');if(!L||L.querySelector('.news-rail'))return;
var rail=document.createElement('div');rail.className='news-rail';rail.setAttribute('aria-label','소식');
L.appendChild(rail);L.classList.add('has-rail');
function S(n){return fetch('/assets/news/'+n+'.json').then(function(r){return r.ok?r.json():[]}).catch(function(){return[]})}
function J(n){if(n==='updates')return S(n);var c=new AbortController();setTimeout(function(){c.abort()},4000);return fetch('https://ggd-news.googoodan-community.workers.dev/'+n,{signal:c.signal}).then(function(r){return r.ok?r.json():[]}).then(function(d){return d&&d.length?d:S(n)}).catch(function(){return S(n)})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function md(d){return d.slice(5).replace('-','.')}
function embed(id){return 'https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0&playsinline=1'}
Promise.all([J('updates'),J('blog'),J('videos')]).then(function(r){
var u=r[0],b=r[1],v=r[2],h='';
if(u.length)h+='<section class="news-box"><h2>업데이트 소식</h2><ul class="news-list">'+u.map(function(x){return'<li><time>'+esc(x.d)+'</time>'+esc(x.t)+'</li>'}).join('')+'</ul></section>';
if(b.length)h+='<section class="news-box"><h2>구구단닷컴 블로그</h2><ul class="news-list">'+b.map(function(x){return'<li><time>'+esc(x.d)+'</time><a href="'+esc(x.u)+'" target="_blank" rel="noopener">'+esc(x.t)+'</a></li>'}).join('')+'</ul></section>';
if(v.length)h+='<section class="news-box"><h2>영상</h2><div class="news-video"></div><div class="news-vnav"><button type="button" data-prev aria-label="이전 영상">◀</button><span class="news-vtitle"></span><button type="button" data-next aria-label="다음 영상">▶</button></div><div class="news-vtools"><button type="button" data-big>크게 보기</button></div><ul class="news-list news-vlist">'+v.map(function(x,i){return'<li><time>'+esc(x.d)+'</time><button type="button" data-i="'+i+'">'+esc(x.t)+'</button></li>'}).join('')+'</ul></section>';
rail.innerHTML=h;
if(!v.length)return;
var cur=0,box=rail.querySelector('.news-video');
function setT(i){var s=rail.querySelector('.news-vtitle');s.textContent=(i+1)+'/'+v.length+' · '+v[i].t}
function poster(i){cur=i;setT(i);box.innerHTML='<button type="button" aria-label="영상 재생" style="background-image:url(https://i.ytimg.com/vi/'+v[i].id+'/hqdefault.jpg)"><span>▶</span></button>';box.firstChild.onclick=function(){play(i)}}
function play(i){cur=i;setT(i);box.innerHTML='<iframe src="'+embed(v[i].id)+'" title="'+esc(v[i].t)+'" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>'}
poster(0);
function go(d){poster((cur+d+v.length)%v.length)}
rail.querySelector('[data-prev]').onclick=function(){go(-1)};rail.querySelector('[data-next]').onclick=function(){go(1)};
rail.querySelector('.news-vlist').addEventListener('click',function(e){var t=e.target.closest('button[data-i]');if(t)play(+t.dataset.i)});
var m=document.createElement('div');m.className='news-modal';m.hidden=true;m.innerHTML='<div class="box"><button class="x" type="button">✕ 닫기</button><div class="in" style="width:100%;height:100%"></div></div>';document.body.appendChild(m);
function close(){m.hidden=true;m.querySelector('.in').innerHTML=''}
m.addEventListener('click',function(e){if(e.target===m||e.target.className==='x')close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden)close()});
rail.querySelector('[data-big]').onclick=function(){box.innerHTML='';poster(cur);m.querySelector('.in').innerHTML='<iframe src="'+embed(v[cur].id)+'" title="'+esc(v[cur].t)+'" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';m.hidden=false};
});
})();
