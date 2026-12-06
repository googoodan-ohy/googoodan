(() => {
 'use strict';
 const local=['localhost','127.0.0.1'].includes(location.hostname),api=local?'http://127.0.0.1:4208':'https://googoodan-community.googoodan-community.workers.dev';
 const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 const host=document.querySelector('#dashboard')||document.querySelector('main')||document.body;
 const section=el('section');section.id='private-feedback-inbox';section.append(el('h2','문제지에서 바로 들어온 신고'));
 const status=el('p','오류 신고, 문제지 요청, 질문을 관리자만 확인합니다.');status.setAttribute('role','status');section.append(status);
 if(local){const label=el('label','로컬 관리자 암호 '),input=el('input');input.type='password';input.autocomplete='current-password';label.append(input);const login=el('button','접수함 로그인');login.onclick=async()=>{try{const r=await fetch(api+'/local-admin/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:input.value})});const d=await r.json();if(!r.ok)throw Error(d.error);sessionStorage.setItem('feedback-local-session',d.token);input.value='';await load(false);}catch(e){status.textContent=e.message;}};section.append(label,login);}
 const filter=el('select');for(const [v,t]of [['all','전체 사이트'],['ko','한국 사이트'],['us','미국 사이트']]){const o=el('option',t);o.value=v;filter.append(o);}const refresh=el('button','새로고침');refresh.onclick=()=>load(false);section.append(filter,refresh);
 const list=el('div');section.append(list);const more=el('button','더 보기');more.hidden=true;section.append(more);const reports=document.getElementById('reports');if(reports)reports.append(section);else host.prepend(section);
 const pill=document.getElementById('report-pill'),pillText=document.getElementById('report-pill-text'),baseTitle=document.title;
 function badge(){const n=items.filter(x=>x.status==='new').length,label=n+(n&&cursor?'+':'');if(pill){pill.hidden=!n;pillText.textContent='새 오류 신고 '+label+'건';}document.title=(n?'('+label+') ':'')+baseTitle;}
 let cursor=null,items=[];
 const token=()=>sessionStorage.getItem(local?'feedback-local-session':'gd-admin-session')||'';
 async function request(path,body){const r=await fetch(api+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...body,adminToken:token()})});const d=await r.json();if(!r.ok)throw Error(d.error||'접수함을 불러오지 못했습니다.');return d;}
 function pick(msg,key){const m=String(msg||'').match(new RegExp('^'+key+': (.*)$','m'));return m?m[1].trim():'';}
 function titleOf(row){const m=String(row.message||'');const tool=(m.match(/^\[([^\]]+)\]/)||[])[1]||'';const why=pick(m,'사유'),unit=pick(m,'단원');const t=[tool,why,unit].filter(Boolean).join(' · ')||m.split(/\r?\n/)[0]||'(내용 없음)';return t.length>90?t.slice(0,90)+'…':t;}
 function render(){badge();list.replaceChildren();for(const row of items.filter(x=>filter.value==='all'||x.site===filter.value)){const card=el('article');card.className='fb-row';card.dataset.st=row.status;const head=el('div');head.className='fb-head';
  const select=el('select');select.className='fb-st';for(const [value,label]of [['new','신규'],['in-progress','확인 중'],['closed','처리 완료']]){const o=el('option',label);o.value=value;select.append(o);}select.value=row.status;select.onchange=async()=>{try{await request('/admin/feedback/status',{id:row.id,status:select.value});row.status=select.value;card.dataset.st=row.status;badge();}catch(e){status.textContent=e.message;select.value=row.status;}};
  const site=el('span',(row.site==='ko'?'한국':'미국')+' · '+({error:'오류',request:'요청',other:'기타'}[row.category]||'오류'));site.className='fb-site';
  const when=el('span',new Date(row.created_at).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}));when.className='fb-when';
  const title=el('button',titleOf(row));title.type='button';title.className='fb-title';title.onclick=()=>card.classList.toggle('open');
  head.append(select,site,when,title);card.append(head);
  const box=el('div');box.className='fb-detail';box.append(el('small',new Date(row.created_at).toLocaleString('ko-KR')+' · 메일: '+({sent:'발송 완료',failed:'발송 실패',pending:'대기','not-configured':'발송 설정 전'}[row.mail_status]||row.mail_status)));
  const msg=el('p');msg.style.whiteSpace='pre-wrap';String(row.message||'').split(/\r?\n/).forEach((line,index)=>{if(index)msg.append(document.createElement('br'));const match=line.match(/^문제 화면: (https?:\/\/.+)$/);if(match){const a=el('a','문제 화면: '+match[1]);a.href=match[1];a.target='_blank';a.rel='noopener noreferrer';a.style.wordBreak='break-all';msg.append(a);}else msg.append(document.createTextNode(line));});box.append(msg);
  if(row.email){const a=el('a',row.email);a.href='mailto:'+encodeURIComponent(row.email);box.append(a);}
  if(row.worksheet_url){const p=el('p');p.append(document.createTextNode('페이지: '));const a=el('a',row.worksheet_url);a.href=row.worksheet_url;a.target='_blank';a.rel='noopener noreferrer';a.style.wordBreak='break-all';p.append(a);box.append(p);}
  card.append(box);list.append(card);}if(!list.children.length)list.append(el('p','접수된 내용이 없습니다.'));}
 async function load(append){try{const d=await request('/admin/feedback',append&&cursor?cursor:{});items=append?items.concat(d.items):d.items;cursor=d.next;more.hidden=!cursor;status.textContent=d.mailConfigured?'관리자 전용 접수함 · 이메일 알림 연결됨':'관리자 전용 접수함 · 이메일 알림은 발송 서비스 설정 후 작동합니다.';render();}catch(e){items=[];list.replaceChildren();more.hidden=true;badge();status.textContent=e.message;}}
 document.getElementById('logout')?.addEventListener('click',()=>{items=[];list.replaceChildren();badge();status.textContent='관리자 로그인이 필요합니다.';}); new MutationObserver(()=>{if(host.hidden){items=[];list.replaceChildren();badge();}else if(token())load(false);}).observe(host,{attributes:true,attributeFilter:['hidden']}); filter.onchange=render;setInterval(()=>{if(!host.hidden&&token())load(false);},300000);more.onclick=()=>load(true);if(token())load(false);
})();
