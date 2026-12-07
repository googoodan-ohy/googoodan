// 시험지 공장 문제별 오류 신고. 중등·고등 공통. index.html 의 </body> 바로 앞에서 읽는다.
// 접수는 이미 있는 비공개 접수함(POST /feedback)으로 보내고, 관리자 페이지에서 본다.
(function () {
'use strict';
var local = ['localhost', '127.0.0.1'].indexOf(location.hostname) >= 0;
var api = local ? 'http://127.0.0.1:4208' : 'https://googoodan-community.googoodan-community.workers.dev';
var WHY = ['정답이 틀려요', '풀이가 틀려요', '문제가 이상해요', '글자·수식·그림이 깨져요', '기타'];
var cut = function (s, n) { s = String(s == null ? '' : s); return s.length > n ? s.slice(0, n) + '…' : s; };
var uuid = function () { if (crypto.randomUUID) return crypto.randomUUID(); return '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, function (c) { return (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16); }); };

var st = document.createElement('style');
st.textContent = '.q .rp{position:absolute;right:0;bottom:0;width:25px;padding:0;font-size:10px;letter-spacing:-.5px;line-height:15px;border:1px solid #ddd;border-radius:5px;background:#fff;color:#777;white-space:nowrap;z-index:2;cursor:pointer}' +
 '.q .rp.sent{color:#176e5c;border-color:#176e5c}' +
 '@media screen{body.rpon #pages .q{min-height:62px}}' +
 '@media screen and (max-width:760px){body.rpon #pages .q{padding-bottom:36px;min-height:0}.q .rp{right:auto;left:0;bottom:1px;width:56px;font-size:19px;line-height:30px}}' +
 '#rpt{box-sizing:border-box;width:min(440px,calc(100vw - 24px));max-height:92vh;overflow:auto;border:2px solid #176e5c;border-radius:12px;padding:18px;font-size:15px;line-height:1.5;color:#222;background:#fff}#rpt::backdrop{background:#0006}' +
 '#rpt h2{margin:0 0 6px;font-size:19px;color:#176e5c}#rpt p{margin:4px 0 8px}#rpt label{display:flex;gap:8px;align-items:center;padding:5px 0}#rpt textarea{box-sizing:border-box;width:100%;min-height:80px;font:inherit;padding:8px;margin-top:6px}' +
 '#rpt .quiz{margin-top:10px;padding:8px 12px;border:1px solid #cfe3dd;border-radius:8px;background:#f4faf8}#rpt .quiz p{margin:0;font-size:13px;color:#456}#rpt .quiz b{font-size:19px;white-space:nowrap}#rpt .quiz input{width:90px;font:inherit;font-size:18px;padding:5px 8px}#rpt .quiz[hidden]{display:none}' +
 '#rpt .act{display:flex;gap:8px;margin-top:10px}#rpt .act button{padding:9px 16px;font-size:15px}#rpt .act button:disabled{opacity:.35;filter:grayscale(1);cursor:not-allowed}#rpt .hint{margin:6px 0 0;font-weight:700;color:#a3470d}#rpt .trap{position:absolute;left:-9999px}' +
 '@media print{.q .rp,#rpt{display:none!important}}';
document.head.appendChild(st);

var dlg = document.createElement('dialog'); dlg.id = 'rpt'; dlg.setAttribute('aria-label', '문제 오류 신고');
dlg.innerHTML = '<form><h2>문제 오류 신고</h2><p id="rptwhat"></p>' +
 WHY.map(function (w, i) { return '<label><input type="radio" name="why" value="' + i + '"' + (i ? '' : ' checked') + '>' + w + '</label>'; }).join('') +
 '<textarea name="memo" maxlength="500" placeholder="어디가 틀렸는지 적어 주시면 도움이 됩니다. (선택, 이름 등 개인 정보는 적지 마세요)"></textarea>' +
 '<div class="quiz"><p>장난·자동 접수를 막기 위한 확인입니다. 계산한 답을 적어야 접수됩니다.</p><label><b id="rptq"></b><input name="calc" inputmode="numeric" autocomplete="off" maxlength="3" aria-labelledby="rptq"></label></div>' +
 '<input class="trap" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><div id="rptbot"></div><p class="hint" id="rpthint" role="status" hidden>사람 확인 중입니다. 네모 칸이 보이면 눌러 주세요. 확인되면 「신고하기」가 켜집니다.</p><p id="rptmsg" role="status"></p>' +
 '<div class="act"><button type="submit" class="main" id="rptsend">신고하기</button><button type="button" id="rptclose">닫기</button></div></form>';
document.body.appendChild(dlg);
var form = dlg.querySelector('form'), msg = dlg.querySelector('#rptmsg'), send = dlg.querySelector('#rptsend');
var hint = dlg.querySelector('#rpthint'), FAIL = '확인에 실패했습니다. 새로고침 후 다시 눌러 주세요.';
var cur = null, widget = null, token = '', started = false, ready = false, sent = {};
// 자동 점검 프로그램 전용 비밀 키: 주소 해시(#botkey=...) 또는 세션에 있을 때만 사람 확인 단계를 건너뛴다(키는 서버가 따로 확인).
var botKey = ''; try { var hm = /[#&]botkey=([A-Za-z0-9_.~-]{8,200})/.exec(location.hash); if (hm) sessionStorage.setItem('ggdBotKey', hm[1]); botKey = sessionStorage.getItem('ggdBotKey') || ''; } catch (e) {}
dlg.querySelector('#rptclose').onclick = function () { dlg.close(); };

// 누를 때마다, 보낸 뒤마다 새 덧셈·곱셈. 맞아야 보낸다. (자동 프로그램은 Turnstile 이 따로 막는다)
var answer = null;
function quiz() {
 var n = function () { return 2 + Math.floor(Math.random() * 8); }, a = n(), b = n(), times = Math.random() < 0.5;
 answer = times ? a * b : a + b;
 dlg.querySelector('#rptq').textContent = a + (times ? ' × ' : ' + ') + b + ' =';
 form.elements.calc.value = '';
}
function loadTurnstile() {
 return window.turnstile ? Promise.resolve() : new Promise(function (ok, no) {
  var s = document.createElement('script'); s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
  s.onload = ok; s.onerror = function () { s.remove(); no(); }; document.head.appendChild(s);
 });
}
// 「신고하기」는 사람 확인이 끝나야 켜진다. 꺼져 있는 동안에는 무엇을 해야 하는지 알려 준다.
function paint() {
 var done = !!(cur && cur.done);
 send.disabled = !ready || done;
 hint.hidden = ready || done || widget === null;
}
function arm() {
 paint();
 if (cur.done) return;
 if (started) return;
 if (botKey) { started = true; ready = true; msg.textContent = ''; paint(); return; }
 started = true; msg.textContent = '연결 중…';
 fetch(api + '/feedback/status').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (c) {
  if (c.localPreview) { ready = true; msg.textContent = ''; paint(); return; }
  return loadTurnstile().then(function () {
   msg.textContent = '';
   widget = turnstile.render(dlg.querySelector('#rptbot'), { sitekey: c.siteKey, action: 'feedback-submit',
    callback: function (v) { token = v; ready = true; if (msg.textContent === FAIL) msg.textContent = ''; paint(); },
    'expired-callback': function () { token = ''; ready = false; paint(); },
    'error-callback': function () { token = ''; ready = false; msg.textContent = FAIL; paint(); } });
   paint();
  });
 }).catch(function () { started = false; msg.textContent = '지금은 접수할 수 없습니다. 잠시 후 다시 눌러 주세요.'; });
}
// 누른 순간의 문제를 그대로 담아 둔다. 뒤에 문제를 바꿔도 신고 내용은 안 바뀐다.
function open(i) {
 var r = items[i]; if (!r) return;
 var key = r.t + '.' + r.s.toString(36);
 cur = { r: r, no: i + 1, key: key, done: !!sent[key], id: uuid(), unit: typeof itemUnit === "function" ? itemUnit(r) : U.id, title: title(), n: document.getElementById('n').value };
 form.reset(); quiz(); dlg.querySelector('.quiz').hidden = cur.done || !!botKey; msg.textContent = cur.done ? '이미 신고한 문제입니다. 고맙습니다.' : '';
 dlg.querySelector('#rptwhat').textContent = cur.title + ' · ' + cur.no + '번';
 dlg.showModal(); arm();
}
form.onsubmit = function (e) {
 e.preventDefault(); if (!ready || !cur || cur.done) return;
 var typed = form.elements.calc.value.trim();
 if (!botKey && (!/^[0-9]+$/.test(typed) || +typed !== answer)) {
  quiz(); msg.textContent = typed ? '답이 맞지 않습니다. 새 문제를 풀어 주세요.' : '계산한 답을 적어 주세요.'; form.elements.calc.focus(); return;
 }
 var c = cur, r = c.r, why = WHY[+form.elements.why.value] || WHY[4];
 var site = (document.querySelector('header .site b') || { textContent: '시험지 공장' }).textContent;
 var url = location.origin + location.pathname + '#u=' + encodeURIComponent(c.unit) + '&l=&n=' + c.n + '&p=' + c.key + '&ans=1';
 var text = ['[' + site + '] 문제 오류 신고', '사유: ' + why, '설명: ' + (form.elements.memo.value.trim() || '(없음)'),
  '단원: ' + c.title + ' (' + c.unit + ') / ' + c.no + '번', '유형: ' + r.t + ' / 씨앗: ' + r.s.toString(36), '',
  '문제: ' + cut(r.question, 900),
  r.choices ? '보기: ' + cut(r.choices.map(function (x, k) { return '①②③④⑤'[k] + ' ' + x; }).join('  '), 600) : '',
  '정답: ' + (r.choices ? '①②③④⑤'[r.answer - 1] : cut(r.answer, 200)), '풀이: ' + cut(r.solution, 1200)].join('\n');
 send.disabled = true; msg.textContent = '보내는 중…';
 fetch(api + '/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
  requestId: c.id, site: 'ko', category: 'error', website: form.elements.website.value, token: token, botKey: botKey || undefined,
  subject: cut('[' + site + '] ' + why + ' · ' + c.title + ' · ' + r.t, 140), message: text, email: '', worksheetUrl: url }) })
 .then(function (res) { return res.json().then(function (d) { if (!res.ok) throw Error(d.error || res.status); return d; }); })
 .then(function () { sent[c.key] = 1; c.done = true; dlg.querySelector('.quiz').hidden = true; msg.textContent = '접수되었습니다. 고맙습니다.'; mark(); })
 .catch(function (err) { quiz(); send.disabled = false; msg.textContent = /too many|rate|429/i.test(err.message) ? '신고가 잠시 몰렸습니다. 조금 뒤에 다시 눌러 주세요.' : '접수하지 못했습니다. 다시 눌러 주세요.'; })
 .then(function () { if (widget !== null) { token = ''; ready = false; paint(); turnstile.reset(widget); } });
};

function mark() {
 [].forEach.call(document.querySelectorAll('#pages .q'), function (q, i) {
  if (!items[i]) return;
  var b = q.querySelector('.rp');
  if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'rp'; b.title = '이 문제의 오류 신고'; q.appendChild(b); }
  b.dataset.i = i;
  var done = !!sent[items[i].t + '.' + items[i].s.toString(36)];
  b.classList.toggle('sent', done); b.textContent = done ? '접수' : '신고';
 });
}
// 담기(문제 칸 누르기)보다 먼저 가로챈다.
document.addEventListener('click', function (e) {
 var b = e.target.closest && e.target.closest('#pages .rp'); if (!b) return;
 e.preventDefault(); e.stopPropagation(); open(+b.dataset.i);
}, true);
// 문제를 다시 그릴 때마다 버튼을 붙인다.
new MutationObserver(function () { if (document.querySelectorAll('#pages .q').length !== document.querySelectorAll('#pages .rp').length) setTimeout(mark, 0); }).observe(document.getElementById('pages'), { childList: true, subtree: true });
// 버튼 자리는 화면에서만 잡는다. 인쇄할 때는 자리를 빼고 다시 배치해 종이 수가 예전과 같게 한다.
var room = function (on) { document.body.classList.toggle('rpon', on); if (items.length) render(document.getElementById('note').textContent); };
addEventListener('beforeprint', function () { room(false); document.getElementById('pages').style.zoom = 1; });
addEventListener('afterprint', function () { room(true); });
room(true);
mark();
})();
