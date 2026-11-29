
(function (root) {
'use strict';
var USE = 'B';
var PALETTES = {
  A: { name: '남색 + 주황', line: '#1F3A68', face: '#DCE8F8', shade: '#B9D0F0', tint: 'rgba(70,125,210,.11)', bar: '#A9C6EE', grid: '#CFDAEC', accent: '#E4561C', graph: ['#1D63C8', '#E4561C', '#13855F', '#8A3FB5'], g: '#1F3A68', o: '#E8662E', y: '#F5B342', bg: '#F5F8FD', desk: '#E5EBF5', edge: '#D3DDEE' },
  B: { name: '청록 + 코랄', line: '#1B3A5B', face: '#D9F0E9', shade: '#AEDDCF', tint: 'rgba(23,150,120,.11)', bar: '#9FD6C5', grid: '#CBE0DB', accent: '#E2553A', graph: ['#0B7F69', '#E2553A', '#2F62C9', '#8E3F9E'], g: '#176E5C', o: '#ED764B', y: '#F5B653', bg: '#F5FBF8', desk: '#E4EFEA', edge: '#D2E5DD' },
  C: { name: '남보라 + 자홍', line: '#2B2E6E', face: '#E9E4FA', shade: '#CEC2F1', tint: 'rgba(110,85,205,.11)', bar: '#C0B2EE', grid: '#DAD5EE', accent: '#CE2F74', graph: ['#4B46C4', '#CE2F74', '#0E8590', '#B66A00'], g: '#3B358C', o: '#D9478A', y: '#F2B84B', bg: '#F8F6FD', desk: '#EAE7F4', edge: '#DCD7EE' }
};
function css() {
  var out = '';
  Object.keys(PALETTES).forEach(function (k) {
    var p = PALETTES[k];
    var v = ['line', 'face', 'shade', 'tint', 'bar', 'grid', 'accent'].map(function (n) { return '--gk-' + n + ':' + p[n]; });
    p.graph.forEach(function (c, i) { v.push('--gk-graph' + i + ':' + c); });
    v.push('--gk-halo:transparent', '--g:' + p.g, '--o:' + p.o, '--y:' + p.y, '--c:' + p.bg, '--gk-desk:' + p.desk, '--gk-edge:' + p.edge);
    out += 'body[data-gk=color][data-pal=' + k + ']{' + v.join(';') + '}\n';
  });
  out += 'body[data-gk] #view,body[data-gk] #tools{background:var(--gk-desk,#e8e8e8)}\n' +
    'body[data-gk] #pick{border-color:var(--gk-edge,#ddd)}body[data-gk] label.t{border-color:var(--gk-edge,#ddd)}\n' +
    'body[data-gk=color] label.t:has(input:checked){background:var(--gk-face);border-color:var(--g)}body[data-gk=color] input{accent-color:var(--g)}\n' +
    'body[data-gk=color] .ph h1,body[data-gk=color] .no,body[data-gk=color] h3{color:var(--g)}\n' +
    'body[data-gk=color] .no{display:inline-block;min-width:1.55em;text-align:center;background:var(--g);color:#fff;border-radius:5px;line-height:1.55;font-size:13.5px;padding:0 3px}\n' +
    'body[data-gk=color] .col+.col{border-color:var(--gk-edge)}body[data-gk=color] .box{border-color:var(--g);background:var(--c)}\n' +
    'body[data-gk=color] .a{color:#d32f2f}body[data-gk=color] .sol{color:#1f5fbf}\n' +
	'body[data-gk=bw]{--g:#111;--o:#555;--y:#999;--c:#fff}body[data-gk=bw] .a,body[data-gk=bw] .sol,body[data-gk=bw] .nv{color:#000;border-color:#000}\n' +
    '#gkprint{font:inherit;font-size:13px;padding:4px 6px}\n';
  return out;
}
var NUM = function (t, n) { var m = t.match(new RegExp('\\s' + n + '="([^"]*)"')); return m ? m[1] : null; };
function rgb(c) {
  if (!c) return null; c = c.trim().toLowerCase();
  if (c === 'black') return [0, 0, 0]; if (c === 'white') return [255, 255, 255];
  var m = c.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/);
  if (m) { var h = m[1].length === 3 ? m[1].replace(/./g, '$&$&') : m[1]; return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  m = c.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/); return m ? [+m[1], +m[2], +m[3]] : null;
}
function kind(c) {
  var v = rgb(c); if (!v) return c === 'none' ? 'none' : null;
  if (Math.max.apply(null, v) - Math.min.apply(null, v) > 40) return /^rgba/.test(c) || Math.min.apply(null, v) > 190 ? 'palecolor' : 'color';
  var l = (v[0] + v[1] + v[2]) / 3;
  return l < 90 ? 'dark' : l > 248 ? 'white' : l > 190 ? 'light' : 'mid';
}
function grayOf(c) { var v = rgb(c); if (!v) return c; var l = Math.round(.3 * v[0] + .59 * v[1] + .11 * v[2]); var a = c.match(/^rgba\([^,]+,[^,]+,[^,]+,\s*([\d.]+)/i); return a ? 'rgba(' + l + ',' + l + ',' + l + ',' + a[1] + ')' : 'rgb(' + l + ',' + l + ',' + l + ')'; }
function addStyle(tag, decl) {
  var s = decl.join(';');
  if (/\sstyle="/.test(tag)) return tag.replace(/\sstyle="([^"]*)"/, function (m, o) { return ' style="' + o.replace(/;?\s*$/, ';') + s + '"'; });
  return tag.replace(/\s*(\/?)>$/, ' style="' + s + '"$1>');
}
function unknownMarks(svg) {
  var L = [], m, re = /<text\b([^>]*)>([\s\S]*?)<\/text>/g;
  while ((m = re.exec(svg))) {
    var s = m[2].replace(/<[^>]+>/g, '').replace(/&#160;|&nbsp;| /g, ' ').trim();
    if (/^∠\s*[xy]$|^\(?[\d\s+\-−]*[xy]\s*([+\-−]\s*\d+\s*)?\)?\s*(°|cm|m)$|^[xy]$|^\?\s*(°|cm|m)?$/.test(s)) L.push([+NUM(m[1] ? ' ' + m[1] : '', 'x'), +NUM(' ' + m[1], 'y')]);
  }
  var hit = {};
  if (!L.length) return hit;
  var arcs = [], P = /<path\b[^>]*?\sd="([^"]+)"[^>]*>/g;
  while ((m = P.exec(svg))) {
    var n = m[1].match(/-?\d+(\.\d+)?/g); if (!n || /fill="(?!none)/.test(m[0])) continue; n = n.map(Number);
    if (/^\s*M[^A-Za-z]+A[^A-Za-z]+$/.test(m[1]) && n.length === 9 && n[2] <= 42) arcs.push({ i: m.index, x: (n[0] + n[7]) / 2, y: (n[1] + n[8]) / 2, lim: n[2] + 24 });
    else if (/^\s*M[^A-Za-z]+Q[^A-Za-z]+$/.test(m[1]) && n.length === 6 && /dasharray/.test(m[0])) arcs.push({ i: m.index, x: .25 * n[0] + .5 * n[2] + .25 * n[4], y: .25 * n[1] + .5 * n[3] + .25 * n[5], lim: 16 });
  }
  L.forEach(function (p) {
    var best = null, bd = 1e9;
    arcs.forEach(function (a) { var d = Math.hypot(a.x - p[0], a.y - p[1]); if (d <= a.lim && d < bd) { bd = d; best = a; } });
    if (best) hit[best.i] = 1;
  });
  return hit;
}
function paint(svg, tool) {
  svg = String(svg); if (svg.indexOf('<svg') !== 0 || svg.indexOf('var(--gk-') >= 0) return svg;
  tool = tool || '';
  var raw = !tool, coord = /Coord|Containers/.test(tool) || (raw && /data-ox=/.test(svg)), table = /Table|StemLeaf/.test(tool), stat = /Stat/.test(tool);
  var oneGraph = /K07|CoordPlaneH1|Containers|TornTable/.test(tool);
  var geo = !coord && !table && !stat && !/Grid|CombFigure/.test(tool) && !raw;
  var noTint = /^(point_line_plane|collinear_segments|rays_on_angle|intersecting_lines|parallel_transversal|parallel_zigzag|paper_fold)$|IntersectingLines/.test(tool);
  var shaded = /<(path|polygon|rect|circle|ellipse)\b[^>]*fill="(#(d4d4d8|d9d9d9|dcdcdc|d8d8d8|e[0-9a-f]{5})|rgba\()/i.test(svg);
  var hit = geo ? unknownMarks(svg) : {};
  var skip = 0, graphs = [], colors = [];
  function graphVar(key) { if (oneGraph) return 0; var i = graphs.indexOf(key); if (i < 0) { i = graphs.length; graphs.push(key); } return i % 4; }
  return svg.replace(/<(\/?)(defs|clipPath|mask|pattern|line|path|polygon|polyline|rect|circle|ellipse|g|text)\b[^<>]*?>/g, function (tag, close, el, at) {
    if (/^(defs|clipPath|mask|pattern)$/.test(el)) { if (close) skip--; else if (!/\/>$/.test(tag)) skip++; return tag; }
    if (close || skip) return tag;
    if (el === 'text') return table || stat ? addStyle(tag, ['stroke:var(--gk-halo,' + (NUM(tag, 'stroke') || (/stroke:\s*#fff/i.test(tag) ? '#fff' : 'none')) + ')']) : tag;
    var st = NUM(tag, 'stroke'), fl = NUM(tag, 'fill'), w = +(NUM(tag, 'stroke-width') || 1), ks = kind(st), kf = kind(fl), D = [];
    var dashed = /dasharray="(?!none)/.test(tag), d = NUM(tag, 'd') || '';
    function set(prop, name, orig) { D.push(prop + ':var(--gk-' + name + ',' + orig + ')'); }
    if (ks === 'color') set('stroke', 'graph' + graphVar(st.toLowerCase()), grayOf(st));
    else if (ks === 'light') set('stroke', 'grid', st);
    else if (ks === 'dark') {
      var graph = false, key = at;
      if (!dashed && (coord || stat || /TornTable/.test(tool))) {
        if (el === 'line' && w >= 1.6) {
          var x1 = +NUM(tag, 'x1'), y1 = +NUM(tag, 'y1'), x2 = +NUM(tag, 'x2'), y2 = +NUM(tag, 'y2');
          if (!(stat && (Math.abs(x1 - x2) < .5 || Math.abs(y1 - y2) < .5)) && !(coord && (Math.abs(x1 - x2) < .5 || Math.abs(y1 - y2) < .5) && /K07/.test(tool))) {
            graph = true; var a = Math.atan2(y2 - y1, x2 - x1); a = ((a % Math.PI) + Math.PI) % Math.PI; key = stat ? 'poly' : Math.round(a * 40) + ':' + Math.round((x1 * Math.sin(a) - y1 * Math.cos(a)) / 4);
          }
        } else if (coord && (el === 'polyline' || el === 'path') && (!fl || fl === 'none') && !/Containers/.test(tool) && w >= 1.2 && !(raw && w < 1.6)) graph = true;
        else if (/Containers/.test(tool) && el === 'polyline' && w >= 1.6) graph = true;
      }
      if (graph) set('stroke', 'graph' + graphVar(key), st);
      else if (hit[at]) { set('stroke', 'accent', st); D.push('stroke-width:var(--gk-hitw,' + w + ')'); }
      else set('stroke', 'line', st);
    }
    if (el !== 'g') {
      var closed = el === 'polygon' || (el === 'circle' && +NUM(tag, 'r') > 10) || (el === 'path' && /z\s*$/i.test(d));
      if (kf === 'dark') set('fill', 'line', fl);
      else if (kf === 'color') set('fill', 'graph' + graphVar(fl.toLowerCase()), grayOf(fl));
      else if (kf === 'palecolor') set('fill', 'shade', grayOf(fl));
      else if (kf === 'light') set('fill', table || (stat && el === 'rect' && /Table/.test(tool)) ? 'face' : stat && el === 'rect' ? 'bar' : 'shade', fl);
      else if (geo && !noTint && !shaded && closed && (kf === 'none' || (kf === 'white' && ks === 'dark'))) set('fill', 'tint', fl);
    } else if (kf === 'dark') set('fill', 'line', fl);
    return D.length ? addStyle(tag, D) : tag;
  });
}
var api = { PALETTES: PALETTES, USE: USE, paint: paint, css: css };
if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
root.GGD_THEME = api;
var doc = root.document, st = doc.createElement('style'); st.id = 'gk-theme'; st.textContent = css(); doc.head.appendChild(st);
var H = new URLSearchParams(root.location.hash.slice(1));
var pal = PALETTES[H.get('pal')] ? H.get('pal') : USE;
var screenMode = H.get('color') === 'bw' ? 'bw' : 'color';
function mode(m) { doc.body.setAttribute('data-gk', m); }
doc.body.setAttribute('data-pal', pal); mode(screenMode);
var KEY = 'ggd_print_color';
function pref() { try { return root.localStorage.getItem(KEY) === 'bw' ? 'bw' : 'color'; } catch (e) { return api.pref || 'color'; } }
var tools = doc.getElementById('tools'), btn = doc.getElementById('print');
if (tools && btn) {
  var lab = doc.createElement('label');
  lab.innerHTML = '인쇄 <select id="gkprint" aria-label="인쇄 색"><option value="color">컬러</option><option value="bw">흑백</option></select>';
  btn.parentNode.insertBefore(lab, btn.nextSibling);
  var sel = lab.querySelector('select'); sel.value = pref();
  sel.onchange = function () { api.pref = sel.value; try { root.localStorage.setItem(KEY, sel.value); } catch (e) {} };
}
root.addEventListener('beforeprint', function () { var s = doc.getElementById('gkprint'); mode(s ? s.value : pref()); });
root.addEventListener('afterprint', function () { mode(screenMode); });
if (typeof root.figHtml === 'function') {
  var base = root.figHtml;
  root.figHtml = function (r) { var v = base(r); return v.indexOf('<svg') === 0 ? paint(v, r.figure && r.figure.tool) : v; };
  doc.querySelectorAll('#pages .q').forEach(function (q, i) {
    var box = q.querySelector('.fig'), s = box && box.firstElementChild;
    if (!s) return;
    var b = q.querySelector('.re'), r = null;
    try { r = items[b ? +b.dataset.i : i]; } catch (e) {}
    box.innerHTML = paint(s.outerHTML, r && r.figure && r.figure.tool);
  });
}
})(typeof window !== 'undefined' ? window : globalThis);
