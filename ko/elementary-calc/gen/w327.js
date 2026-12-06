// ---- w327
if(!CALLS['w327']){CALLS['w327']=1;try{
function escW327(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function drawVesselIconW327(kind, cx, cy, scale) {
  const s = scale || 1;
  const gOpen = '<g transform="translate(' + cx + ',' + cy + ') scale(' + s + ')">';
  const gClose = '</g>';
  if (kind === '종이컵' || kind === '물컵') {
    return gOpen +
      '<polygon points="-14,-18 14,-18 10,18 -10,18" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>' +
      '<ellipse cx="0" cy="-18" rx="14" ry="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>' +
      gClose;
  }
  if (kind === '머그컵') {
    return gOpen +
      '<path d="M12,-10 H20 A6,6 0 0,1 26,-4 V4 A6,6 0 0,1 20,10 H12" fill="none" stroke="#176E5C" stroke-width="3"/>' +
      '<rect x="-14" y="-16" width="26" height="32" rx="4" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>' +
      '<ellipse cx="-1" cy="-16" rx="13" ry="3.5" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>' +
      gClose;
  }
  if (kind === '요구르트') {
    return gOpen +
      '<path d="M-9,-18 H9 L11,-8 L13,16 A3,3 0 0,1 10,19 H-10 A3,3 0 0,1 -13,16 L-11,-8 Z" fill="#FDE6C4" stroke="#176E5C" stroke-width="2"/>' +
      '<rect x="-10" y="-22" width="20" height="5" rx="1.5" fill="#E2553A" stroke="#176E5C" stroke-width="1.5"/>' +
      '<rect x="-11" y="-4" width="22" height="9" fill="#ED764B" opacity="0.7"/>' +
      gClose;
  }
  if (kind === '음료수캔') {
    return gOpen +
      '<rect x="-13" y="-18" width="26" height="36" rx="4" fill="#F6B8A8" stroke="#176E5C" stroke-width="2"/>' +
      '<ellipse cx="0" cy="-18" rx="13" ry="3.5" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>' +
      '<path d="M-13,-4 L13,-10 L13,4 L-13,10 Z" fill="#E2553A" opacity="0.75"/>' +
      gClose;
  }
  if (kind === '우유갑_소') {
    return gOpen +
      '<rect x="-14" y="-8" width="28" height="26" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>' +
      '<polygon points="-14,-8 0,-20 14,-8" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>' +
      '<rect x="-6" y="-24" width="12" height="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>' +
      '<rect x="-10" y="0" width="20" height="10" fill="#176E5C" opacity="0.2"/>' +
      gClose;
  }
  if (kind === '우유갑' || kind === '우유갑_대') {
    return gOpen +
      '<rect x="-16" y="-14" width="32" height="38" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>' +
      '<polygon points="-16,-14 0,-26 16,-14" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>' +
      '<rect x="-7" y="-30" width="14" height="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>' +
      '<rect x="-12" y="-4" width="24" height="14" fill="#176E5C" opacity="0.22"/>' +
      gClose;
  }
  if (kind === '주스병' || kind === '간장병') {
    const fill = kind === '간장병' ? '#C89D7C' : '#FAD7A0';
    return gOpen +
      '<rect x="-6" y="-26" width="12" height="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>' +
      '<rect x="-7" y="-30" width="14" height="5" rx="1.5" fill="#ED764B" stroke="#176E5C" stroke-width="1.5"/>' +
      '<path d="M-6,-18 L-15,-6 V20 A4,4 0 0,0 -11,24 H11 A4,4 0 0,0 15,20 V-6 L6,-18 Z" fill="' + fill + '" stroke="#176E5C" stroke-width="2"/>' +
      '<rect x="-12" y="-2" width="24" height="12" fill="#FFFFFF" opacity="0.7" stroke="#176E5C" stroke-width="1"/>' +
      gClose;
  }
  if (kind === '생수통' || kind === '콜라병' || kind === '물통') {
    const fill = kind === '콜라병' ? '#D7BDE2' : '#D9F0E9';
    return gOpen +
      '<rect x="-6" y="-28" width="12" height="7" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>' +
      '<rect x="-7" y="-32" width="14" height="5" rx="1.5" fill="#176E5C"/>' +
      '<path d="M-6,-21 L-16,-9 V21 A4,4 0 0,0 -12,25 H12 A4,4 0 0,0 16,21 V-9 L6,-21 Z" fill="' + fill + '" stroke="#176E5C" stroke-width="2"/>' +
      '<line x1="-15" y1="0" x2="15" y2="0" stroke="#176E5C" stroke-width="1.2" opacity="0.5"/>' +
      '<line x1="-15" y1="10" x2="15" y2="10" stroke="#176E5C" stroke-width="1.2" opacity="0.5"/>' +
      gClose;
  }
  if (kind === '식용유') {
    return gOpen +
      '<rect x="-6" y="-28" width="12" height="7" fill="#FAD7A0" stroke="#176E5C" stroke-width="2"/>' +
      '<rect x="-7" y="-32" width="14" height="5" rx="1.5" fill="#E2553A"/>' +
      '<path d="M-6,-21 L-18,-8 V21 A4,4 0 0,0 -14,25 H14 A4,4 0 0,0 18,21 V-8 L6,-21 Z" fill="#F9E79F" stroke="#176E5C" stroke-width="2"/>' +
      '<path d="M18,-6 H23 A4,4 0 0,1 27,-2 V8 A4,4 0 0,1 23,12 H18" fill="none" stroke="#176E5C" stroke-width="2.5"/>' +
      '<rect x="-12" y="-2" width="24" height="14" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.2"/>' +
      gClose;
  }
  if (kind === '주전자') {
    return gOpen +
      '<path d="M-16,-14 C-16,-26 16,-26 16,-14" fill="none" stroke="#176E5C" stroke-width="3"/>' +
      '<path d="M18,2 L30,-10 L33,-5 L20,10 Z" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>' +
      '<ellipse cx="0" cy="6" rx="22" ry="18" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>' +
      '<ellipse cx="0" cy="-11" rx="11" ry="3.5" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>' +
      '<circle cx="0" cy="-15" r="3" fill="#ED764B" stroke="#176E5C" stroke-width="1.5"/>' +
      gClose;
  }
  if (kind === '냄비') {
    return gOpen +
      '<path d="M-24,-6 H-31 V2 H-24 M24,-6 H31 V2 H24" fill="none" stroke="#176E5C" stroke-width="3"/>' +
      '<path d="M-24,-10 H24 V14 A6,6 0 0,1 18,20 H-18 A6,6 0 0,1 -24,14 Z" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>' +
      '<ellipse cx="0" cy="-10" rx="24" ry="5" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>' +
      '<circle cx="0" cy="-15" r="3.5" fill="#ED764B" stroke="#176E5C" stroke-width="1.5"/>' +
      gClose;
  }
  if (kind === '양동이') {
    return gOpen +
      '<path d="M-24,-14 C-24,-30 24,-30 24,-14" fill="none" stroke="#176E5C" stroke-width="2.5"/>' +
      '<polygon points="-24,-14 24,-14 18,22 -18,22" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>' +
      '<ellipse cx="0" cy="-14" rx="24" ry="5" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>' +
      gClose;
  }
  if (kind === '어항') {
    return gOpen +
      '<path d="M-20,-16 H20 C28,-4 26,16 16,22 H-16 C-26,16 -28,-4 -20,-16 Z" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>' +
      '<path d="M-21,-2 C-10,-5 10,1 21,-2 C24,9 21,18 15,21 H-15 C-21,18 -24,9 -21,-2 Z" fill="#AEDDCF"/>' +
      '<ellipse cx="0" cy="-16" rx="20" ry="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>' +
      gClose;
  }
  if (kind === '욕조') {
    return gOpen +
      '<path d="M-32,-6 H32 V10 A10,10 0 0,1 22,20 H-22 A10,10 0 0,1 -32,10 Z" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>' +
      '<ellipse cx="0" cy="-6" rx="32" ry="6" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>' +
      gClose;
  }
  if (kind === '말통') {
    return gOpen +
      '<rect x="-12" y="-26" width="10" height="6" fill="#ED764B" stroke="#176E5C" stroke-width="1.5"/>' +
      '<rect x="-20" y="-20" width="40" height="44" rx="5" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>' +
      '<rect x="4" y="-15" width="10" height="7" rx="2" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>' +
      '<line x1="-12" y1="-4" x2="12" y2="16" stroke="#176E5C" stroke-width="1.5" opacity="0.4"/>' +
      '<line x1="12" y1="-4" x2="-12" y2="16" stroke="#176E5C" stroke-width="1.5" opacity="0.4"/>' +
      gClose;
  }
  return gOpen +
    '<rect x="-16" y="-18" width="32" height="36" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>' +
    gClose;
}

/**
 * drawPourCompareW327(input) : 한 그릇에 물을 가득 채워 다른 그릇에 옮겨 담았을 때(모자람/가득 참/넘침) 비교 그림
 * 필드: mode('twoCups'|'overflow'), leftLabel, rightLabel, fillRatio(0.3~0.85), leftFull(boolean), rightFull(boolean)
 * 예시: { mode:'twoCups', leftLabel:'(가)', rightLabel:'(나)', fillRatio:0.55, leftFull:false }
 */
function drawPourCompareW327(input) {
  const mode = input.mode || 'twoCups';
  const W = 320, H = 150;
  let body = '';
  if (mode === 'overflow') {
    const lLbl = escW327(input.leftLabel || '양동이');
    const rLbl = escW327(input.rightLabel || '바가지');
    body +=
      '<g transform="translate(105,46) rotate(65)">' +
      '<polygon points="-24,-28 24,-28 18,26 -18,26" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>' +
      '<ellipse cx="0" cy="-28" rx="24" ry="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>' +
      '</g>' +
      '<path d="M132,52 Q165,62 175,96" fill="none" stroke="#AEDDCF" stroke-width="14" stroke-linecap="round"/>' +
      '<ellipse cx="182" cy="118" rx="44" ry="8" fill="#AEDDCF" opacity="0.7"/>' +
      '<path d="M148,94 H216 L206,120 A12,12 0 0,1 194,126 H170 A12,12 0 0,1 158,120 Z" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>' +
      '<ellipse cx="182" cy="94" rx="34" ry="7" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>' +
      '<text x="82" y="108" text-anchor="middle" font-size="16" fill="#1B3A5B" font-family="sans-serif">' + lLbl + '</text>' +
      '<text x="248" y="122" text-anchor="middle" font-size="16" fill="#1B3A5B" font-family="sans-serif">' + rLbl + '</text>';
  } else {
    const lLbl = escW327(input.leftLabel || '(가)');
    const rLbl = escW327(input.rightLabel || '(나)');
    const ratio = Number(input.fillRatio) || 0.55;
    const leftWater = !!input.leftWater;
    const topY = 26, botY = 104, h = botY - topY;
    const wY = Math.round(botY - h * ratio);
    body +=
      '<rect x="46" y="' + topY + '" width="78" height="' + h + '" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>' +
      (leftWater
        ? '<rect x="47" y="' + wY + '" width="76" height="' + (botY - wY) + '" fill="#AEDDCF"/>' +
          '<ellipse cx="85" cy="' + wY + '" rx="38" ry="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>'
        : '') +
      '<ellipse cx="85" cy="' + topY + '" rx="39" ry="7" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>' +
      '<text x="85" y="134" text-anchor="middle" font-size="16" fill="#1B3A5B" font-family="sans-serif">' + lLbl + '</text>' +
      // 화살표는 물을 옮긴 방향(가득 채웠던 그릇 → 물이 담긴 그릇)을 가리킨다
      (leftWater
        ? '<path d="M172,64 H142 M149,57 L140,64 L149,71" fill="none" stroke="#ED764B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
        : '<path d="M142,64 H172 M165,57 L174,64 L165,71" fill="none" stroke="#ED764B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>') +
      '<rect x="196" y="' + topY + '" width="78" height="' + h + '" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>' +
      (!leftWater
        ? '<rect x="197" y="' + wY + '" width="76" height="' + (botY - wY) + '" fill="#AEDDCF"/>' +
          '<ellipse cx="235" cy="' + wY + '" rx="38" ry="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>'
        : '') +
      '<ellipse cx="235" cy="' + topY + '" rx="39" ry="7" fill="none" stroke="#176E5C" stroke-width="2"/>' +
      '<text x="235" y="134" text-anchor="middle" font-size="16" fill="#1B3A5B" font-family="sans-serif">' + rLbl + '</text>';
  }
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
}

/**
 * drawCupSizeChoiceW327(input) :①~⑤ 5개의 그릇(폭·높이 또는 물건 종류)을 나열하는 보기 그림
 * 필드: mode('cylinders'|'items'), items([{ label, w, h, kind }])
 * 예시: { mode:'cylinders', items:[{label:'①',w:62,h:52},{label:'②',w:46,h:52},...] }
 */
function drawCupSizeChoiceW327(input) {
  const mode = input.mode || 'cylinders';
  const items = input.items || [];
  const W = 330, H = 150;
  const xs = [38, 102, 166, 230, 294];
  let body = '';
  for (let i = 0; i < items.length && i < 5; i++) {
    const it = items[i];
    const cx = xs[i];
    const lbl = escW327(it.label || ['①', '②', '③', '④', '⑤'][i]);
    body += '<text x="' + cx + '" y="24" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B" font-family="sans-serif">' + lbl + '</text>';
    if (mode === 'items') {
      body += drawVesselIconW327(it.kind || '머그컵', cx, 86, 1.05);
    } else {
      const w = Number(it.w) || 40;
      const h = Number(it.h) || 56;
      const botY = 126;
      const topY = botY - h;
      const hw = w / 2;
      const bw = hw * 0.82;
      body +=
        '<polygon points="' + (cx - hw) + ',' + topY + ' ' + (cx + hw) + ',' + topY + ' ' + (cx + bw) + ',' + botY + ' ' + (cx - bw) + ',' + botY + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>' +
        '<ellipse cx="' + cx + '" cy="' + topY + '" rx="' + hw + '" ry="5" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>' +
        '<ellipse cx="' + cx + '" cy="' + botY + '" rx="' + bw + '" ry="4" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';
    }
  }
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
}

/**
 * drawEstimateSplitW327(input) : 큰 그릇의 물을 1 L 통 여러 개에 똑같이 나누어 담은 어림 그림
 * 필드: kind, vesselLabel, count(3~5), fillRatio(0.4|0.5|0.6), footer
 * 예시: { kind:'물통', count:4, fillRatio:0.5, footer:'약 □ L' }
 */
function drawEstimateSplitW327(input) {
  const kind = input.kind || '물통';
  const count = Number(input.count) || 4;
  const ratio = Number(input.fillRatio) || 0.5;
  const footer = input.footer || '';
  const W = 330, H = footer ? 156 : 128;
  let body = '';
  body += drawVesselIconW327(kind, 46, 64, 1.15);
  body += '<path d="M82,64 H104 M98,58 L106,64 L98,70" fill="none" stroke="#ED764B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>';
  const startX = 120;
  const gap = count >= 5 ? 40 : 48;
  const bW = count >= 5 ? 30 : 36;
  const topY = 34, botY = 96, h = botY - topY;
  const wY = Math.round(botY - h * ratio);
  for (let i = 0; i < count; i++) {
    const x = startX + i * gap;
    body +=
      '<rect x="' + x + '" y="' + topY + '" width="' + bW + '" height="' + h + '" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>' +
      '<rect x="' + (x + 1) + '" y="' + wY + '" width="' + (bW - 2) + '" height="' + (botY - wY - 1) + '" fill="#AEDDCF"/>' +
      '<ellipse cx="' + (x + bW / 2) + '" cy="' + wY + '" rx="' + (bW / 2 - 1) + '" ry="3.5" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.2"/>' +
      '<ellipse cx="' + (x + bW / 2) + '" cy="' + topY + '" rx="' + (bW / 2) + '" ry="3.5" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>' +
      '<text x="' + (x + bW / 2) + '" y="114" text-anchor="middle" font-size="15" fill="#1B3A5B" font-family="sans-serif">1 L</text>';
  }
  if (footer) {
    body += '<text x="165" y="144" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B" font-family="sans-serif">' + escW327(footer) + '</text>';
  }
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
}

/**
 * drawUnitPickW327(input) : 왼쪽의 잴 그릇과 오른쪽의 단위 기준 그릇(가: 1 L, 나: 200 mL 등)을 비교하는 그림
 * 필드: targetKind, targetLabel, units([{ label, kind, cap }])
 * 예시: { targetKind:'어항', units:[{label:'가',kind:'우유갑_대',cap:'1 L'},{label:'나',kind:'우유갑_소',cap:'200 mL'}] }
 */
function drawUnitPickW327(input) {
  const W = 320, H = 152;
  const tKind = input.targetKind || '어항';
  const units = input.units || [
    { label: '가', kind: '우유갑_대', cap: '1 L' },
    { label: '나', kind: '우유갑_소', cap: '200 mL' }
  ];
  let body =
    '<rect x="18" y="20" width="110" height="112" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>' +
    drawVesselIconW327(tKind, 73, 76, 1.35);
  const xs = [185, 265];
  for (let i = 0; i < units.length && i < 2; i++) {
    const u = units[i];
    const cx = xs[i];
    const sc = u.kind === '우유갑_소' || u.kind === '요구르트' ? 0.85 : 1.1;
    body +=
      '<text x="' + cx + '" y="28" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B" font-family="sans-serif">' + escW327(u.label) + '</text>' +
      drawVesselIconW327(u.kind, cx, 78, sc) +
      '<text x="' + cx + '" y="136" text-anchor="middle" font-size="15" fill="#1B3A5B" font-family="sans-serif">' + escW327(u.cap) + '</text>';
  }
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
}

/**
 * drawBeakerMeasureW327(input) : 왼쪽 용기의 물을 1000 mL 눈금 비커 여러 개에 부어 잰 그림
 * 필드: kind, beakers([1000, 1000, 500])
 * 예시: { kind:'양동이', beakers:[1000, 1000, 500] }
 */
function drawBeakerMeasureW327(input) {
  const kind = input.kind || '양동이';
  const beakers = input.beakers || [1000, 500];
  const W = 330, H = 146;
  let body = '';
  body += drawVesselIconW327(kind, 46, 74, 1.2);
  body += '<path d="M84,74 H108 M101,68 L110,74 L101,80" fill="none" stroke="#ED764B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>';
  const n = beakers.length;
  const startX = 122;
  const gap = n >= 3 ? 68 : 86;
  const bW = 48;
  const topY = 28, botY = 118, maxH = botY - topY - 10;
  for (let i = 0; i < n; i++) {
    const ml = Number(beakers[i]) || 500;
    const x = startX + i * gap;
    const wH = Math.round((ml / 1000) * maxH);
    const wY = botY - wH;
    body +=
      '<rect x="' + x + '" y="' + topY + '" width="' + bW + '" height="' + (botY - topY) + '" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>' +
      '<rect x="' + (x + 1) + '" y="' + wY + '" width="' + (bW - 2) + '" height="' + (botY - wY - 1) + '" fill="#AEDDCF"/>' +
      '<ellipse cx="' + (x + bW / 2) + '" cy="' + wY + '" rx="' + (bW / 2 - 1) + '" ry="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.2"/>' +
      '<ellipse cx="' + (x + bW / 2) + '" cy="' + topY + '" rx="' + (bW / 2) + '" ry="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
    for (let t = 1; t <= 10; t++) {
      const ty = Math.round(botY - (t / 10) * maxH);
      const len = t % 5 === 0 ? 10 : 6;
      body += '<line x1="' + (x + bW - len) + '" y1="' + ty + '" x2="' + (x + bW) + '" y2="' + ty + '" stroke="#1B3A5B" stroke-width="1.3"/>';
    }
    body += '<text x="' + (x + bW / 2) + '" y="136" text-anchor="middle" font-size="15" fill="#1B3A5B" font-family="sans-serif">' + ml + ' mL</text>';
  }
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
}

const NEW_TOOLS = {
  drawPourCompareW327: function (input) { return drawPourCompareW327(input || {}); },
  drawCupSizeChoiceW327: function (input) { return drawCupSizeChoiceW327(input || {}); },
  drawEstimateSplitW327: function (input) { return drawEstimateSplitW327(input || {}); },
  drawUnitPickW327: function (input) { return drawUnitPickW327(input || {}); },
  drawBeakerMeasureW327: function (input) { return drawBeakerMeasureW327(input || {}); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2, 3, 4 · 3단계) : 한 그릇에 물을 가득 채워 다른 그릇에 옮겨 담았을 때의 들이 비교
  T.push({
    id: 'w32701',
    name: '옮겨 담아 두 그릇의 들이 비교하기',
    pages: [1, 2, 3, 4],
    level: 3,
    gen(R) {
      const mode = R.pick(['twoCups', 'pour', 'overflow']);
      const askMore = R.pick([true, false]);
      const word = askMore ? '많은' : '적은';

      if (mode === 'overflow') {
        const pair = R.pick([
          ['양동이', '바가지'],
          ['주전자', '머그컵'],
          ['냄비', '국자'],
          ['생수통', '종이컵'],
          ['주스병', '유리컵']
        ]);
        const A = pair[0], B = pair[1];
        const correct = askMore ? A : B;
        const wrongs = [askMore ? B : A, '두 그릇의 들이가 같습니다.', '비교할 수 없습니다.', '물의 양이 변했습니다.'];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: A + '에 물을 가득 채운 뒤 ' + B + '에 옮겨 담았더니 그림과 같이 ' + B + H.josa(B, '을를') + ' 가득 채우고 넘쳤습니다. ' + A + H.josa(A, '과와') + ' ' + B + ' 중에서 들이가 더 ' + word + ' 것은 어느 것인지 고르세요.',
          figure: {
            tool: 'drawPourCompareW327',
            input: { mode: 'overflow', leftLabel: A, rightLabel: B }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: A + '의 물을 옮겨 담았을 때 ' + B + '에 가득 차고도 넘쳤으므로 ' + A + '의 들이가 더 많다. 따라서 들이가 더 ' + word + ' 것은 ' + correct + '이다.'
        };
      }

      if (mode === 'pour') {
        const kinds = R.sample(['주전자', '냄비', '양동이', '주스병', '생수통', '우유갑', '유리병', '물통'], 2);
        const colors = R.sample(['초록', '노랑', '파랑', '주황', '분홍', '하늘'], 2);
        const ratio = R.pick([0.45, 0.55, 0.65, 0.7]);
        const lblPair = R.pick([['가 그릇', '나 그릇'], ['㉠ 그릇', '㉡ 그릇'], [kinds[0], kinds[1]]]);
        const A = lblPair[0], B = lblPair[1];
        const correct = askMore ? B : A;
        const wrongs = [askMore ? A : B, '두 그릇의 들이가 같습니다.', '알 수 없습니다.', '물이 줄어들었습니다.'];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: A + '에 물을 가득 채워 ' + B + '에 모두 부었더니 다음 그림과 같았습니다. 들이가 더 ' + word + ' 그릇을 고르세요.',
          figure: {
            tool: 'drawCapacityCompareE103H',
            input: {
              mode: 'pour',
              from: { label: A, kind: kinds[0], color: colors[0] },
              to: { label: B, fill: ratio }
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: A + '에 가득 찬 물을 ' + B + '에 모두 부었을 때 ' + B + H.josa(B, '이가') + ' 가득 차지 않았으므로 ' + B + '의 들이가 더 많다. 따라서 들이가 더 ' + word + ' 것은 ' + correct + '이다.'
        };
      }

      const lblPair = R.pick([
        ['(가) 그릇', '(나) 그릇', '(가)', '(나)'],
        ['가 그릇', '나 그릇', '가', '나'],
        ['㉠ 그릇', '㉡ 그릇', '㉠', '㉡']
      ]);
      const A = lblPair[0], B = lblPair[1];
      const ratio = R.pick([0.45, 0.55, 0.65, 0.75]);
      const leftWater = R.pick([true, false]);
      const moreVessel = leftWater ? A : B;
      const lessVessel = leftWater ? B : A;
      const srcVessel = leftWater ? B : A;
      const dstVessel = leftWater ? A : B;
      const correct = askMore ? moreVessel : lessVessel;
      const wrongs = [askMore ? lessVessel : moreVessel, '두 그릇의 들이가 같습니다.', '비교할 수 없습니다.', '물의 양이 달라졌습니다.'];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: srcVessel + '에 물을 가득 채워 ' + dstVessel + '에 모두 옮겼더니 다음 그림과 같았습니다. 어느 그릇의 들이가 더 ' + word + '지 고르세요.',
        figure: {
          tool: 'drawPourCompareW327',
          input: { mode: 'twoCups', leftLabel: lblPair[2], rightLabel: lblPair[3], fillRatio: ratio, leftWater: leftWater }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: srcVessel + '에 가득 채운 물을 ' + dstVessel + '에 모두 옮겼을 때 ' + dstVessel + '에 빈 공간이 남았으므로 ' + dstVessel + '의 들이가 더 많다. 따라서 들이가 더 ' + word + ' 그릇은 ' + correct + '이다.'
      };
    }
  });

  // 묶음 2 (번호 5, 6 · 3단계) : 모양과 크기가 같은 그릇에 옮겨 담아 물의 높이로 세 그릇 들이 비교
  T.push({
    id: 'w32702',
    name: '같은 크기의 그릇에 옮겨 담아 세 그릇의 들이 비교하기',
    pages: [5, 6],
    level: 3,
    gen(R) {
      const kinds = R.sample(['식용유', '생수통', '주스병', '우유갑', '콜라병', '간장병', '물통', '머그컵', '주전자'], 3);
      const colors = R.sample(['노랑', '초록', '주황', '파랑', '분홍', '하늘', '보라'], 3);
      const levelSet = R.pick([
        [0.25, 0.55, 0.85],
        [0.3, 0.6, 0.9],
        [0.2, 0.5, 0.8],
        [0.35, 0.62, 0.88]
      ]);
      const perm = R.shuffle([0, 1, 2]);
      const labels = ['가', '나', '다'];
      const items = [0, 1, 2].map(i => ({
        label: labels[i],
        kind: kinds[i],
        color: colors[i],
        fill: levelSet[perm[i]],
        rank: perm[i]
      }));
      const askDesc = R.pick([true, false]);
      const sorted = items.slice().sort((a, b) => askDesc ? b.rank - a.rank : a.rank - b.rank).map(x => x.label);
      const correct = sorted.join(', ');
      const allPerms = [
        ['가', '나', '다'],
        ['가', '다', '나'],
        ['나', '가', '다'],
        ['나', '다', '가'],
        ['다', '가', '나'],
        ['다', '나', '가']
      ].map(p => p.join(', ')).filter(s => s !== correct);
      const ch = H.choices(R, correct, allPerms);
      const dirText = askDesc ? '많은' : '적은';
      return {
        question: '그릇 가, 나, 다에 물을 가득 채운 뒤 모양과 크기가 같은 빈 통에 각각 옮겨 담았더니 다음과 같았습니다. 들이가 ' + dirText + ' 것부터 차례로 바르게 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawCapacityCompareE103H',
          input: {
            mode: 'toBeakers',
            layout: R.pick(['col', 'grid']),
            items: items.map(it => ({ label: it.label, kind: it.kind, color: it.color, beakers: [{ level: it.fill }] }))
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '모양과 크기가 같은 그릇에 옮겨 담았을 때 물의 높이가 높을수록 들이가 많다. 따라서 들이가 ' + dirText + ' 것부터 차례로 쓰면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 3 (번호 7, 8 · 2단계) : 물을 붓는 횟수 표를 보고 들이 비교하기
  T.push({
    id: 'w32703',
    name: '물을 부은 횟수 표로 들이 비교하기',
    pages: [7, 8],
    level: 2,
    gen(R) {
      const type = R.pick(['containers', 'cups']);
      const askMost = R.pick([true, false]);
      const word = askMost ? '많은' : '적은';

      if (type === 'containers') {
        const pool = ['대야', '주전자', '양동이', '물통', '냄비', '항아리', '어항', '김치통'];
        const names = R.sample(pool, 4);
        const counts = R.shuffle(R.sample([4, 5, 6, 8, 9, 11, 12, 14, 15, 17, 19, 21], 4));
        let bestIdx = 0;
        for (let i = 1; i < 4; i++) {
          if (askMost ? counts[i] > counts[bestIdx] : counts[i] < counts[bestIdx]) bestIdx = i;
        }
        const correct = names[bestIdx];
        const others = names.filter((_, idx) => idx !== bestIdx);
        const extra = pool.find(p => !names.includes(p));
        const ch = H.choices(R, correct, [...others, extra]);
        return {
          question: '다음 표는 크기가 같은 컵으로 각각의 용기에 물을 가득 채우기 위해 물을 부은 횟수를 나타낸 것입니다. 들이가 가장 ' + word + ' 용기를 고르세요.',
          figure: {
            tool: 'drawCapacityDiagE103H',
            input: {
              mode: 'tableCombo',
              headers: ['용기', ...names],
              rows: [['횟수(번)', ...counts]],
              leftHeader: true
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '크기가 같은 컵으로 물을 부은 횟수가 ' + (askMost ? '많을수록' : '적을수록') + ' 용기의 들이가 ' + (askMost ? '많다' : '적다') + '. 따라서 들이가 가장 ' + word + ' 용기는 ' + correct + '이다.'
        };
      }

      const cupLabels = R.pick([
        ['가', '나', '다', '라'],
        ['㉠', '㉡', '㉢', '㉣'],
        ['가 컵', '나 컵', '다 컵', '라 컵']
      ]);
      const counts = R.shuffle(R.sample([12, 15, 18, 21, 24, 27, 30, 32], 4));
      let bestIdx = 0;
      for (let i = 1; i < 4; i++) {
        // 큰 통 하나를 채울 때는 부은 횟수가 적을수록 컵의 들이가 많고, 횟수가 많을수록 컵의 들이가 적다.
        if (askMost ? counts[i] < counts[bestIdx] : counts[i] > counts[bestIdx]) bestIdx = i;
      }
      const correct = cupLabels[bestIdx];
      const others = cupLabels.filter((_, idx) => idx !== bestIdx);
      const ch = H.choices(R, correct, [...others, '모두 같습니다.']);
      const targetVessel = R.pick(['어항', '양동이', '수조', '큰 물통']);
      return {
        question: targetVessel + '에 물을 가득 채우려면 각 컵으로 다음과 같은 횟수만큼 물을 부어야 합니다. 들이가 가장 ' + word + ' 컵을 고르세요.',
        figure: {
          tool: 'drawCapacityDiagE103H',
          input: {
            mode: 'tableCombo',
            headers: ['컵', ...cupLabels],
            rows: [['횟수(번)', ...counts]],
            leftHeader: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '같은 ' + targetVessel + '을 채울 때 물을 부은 횟수가 ' + (askMost ? '적을수록' : '많을수록') + ' 컵 $1$개의 들이가 ' + (askMost ? '많다' : '적다') + '. 따라서 들이가 가장 ' + word + ' 컵은 ' + correct + '이다.'
      };
    }
  });

  // 묶음 4 (번호 9, 10 · 4단계) : 옮겨 담은 컵의 개수가 같아도 컵의 크기가 다르면 들이를 비교할 수 없는 이유
  T.push({
    id: 'w32704',
    name: '단위 컵의 조건과 들이 비교하기',
    pages: [9, 10],
    level: 4,
    gen(R) {
      const cupsCount = R.pick([2, 3, 4]);
      const pairLbl = R.pick([['가', '나'], ['㉠', '㉡']]);
      const A = pairLbl[0], B = pairLbl[1];
      const boyName = R.pick(['영진', '준석', '민호', '도윤', '지호']);
      const girlName = R.pick(['민지', '서아', '수아', '하은', '지민']);
      const vesselKind = R.pick(['생수통', '우유갑', '주스병', '콜라병']);
      const correct = '컵 1개의 들이가 서로 다를 수도 있기 때문이야.';
      const wrongs = [
        '두 병의 색깔이 서로 다르기 때문이야.',
        '컵의 색깔이 서로 다르기 때문이야.',
        '물을 부은 사람이 서로 다르기 때문이야.',
        '두 병을 놓은 위치가 서로 다르기 때문이야.',
        '컵의 무늬가 서로 다르기 때문이야.'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: A + H.josa(A, '과와') + ' ' + B + '에 물을 가득 채운 후 컵에 모두 옮겨 담았더니 그림과 같이 각각 $' + cupsCount + '$개의 컵에 물이 가득 채워졌습니다. ' + girlName + '의 말로 알맞은 것을 고르세요.',
        figure: {
          tool: 'drawCapacityDiagE103H',
          input: {
            mode: 'cupsDialog',
            topItems: [{ label: A, kind: vesselKind, color: '파랑', cups: cupsCount }, { label: B, kind: vesselKind, color: '초록', cups: cupsCount }],
            botBox: ['빈칸에 들어갈 까닭을 골라 보세요.'],
            kids: [{
              role: 'boy',
              name: boyName,
              lines: [
                A + H.josa(A, '과와') + ' ' + B + '는 둘 다 ' + cupsCount + '컵씩',
                '들어가니까 ' + A + H.josa(A, '과와') + ' ' + B + '의',
                '들이는 같아.'
              ]
            },
            {
              role: 'girl',
              name: girlName,
              lines: [
                '아니야. ' + A + H.josa(A, '과와') + ' ' + B + '의 들이는',
                '다를 수 있어. 왜냐하면',
                '______________________'
              ]
            }]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '옮겨 담은 컵의 개수가 같더라도 사용한 컵 $1$개의 들이(크기)가 서로 다르면 두 그릇의 들이가 다를 수 있다.'
      };
    }
  });

  // 묶음 5 (번호 11, 12 · 3단계) : 큰 통을 가득 채울 때 붓는 횟수가 가장 적은(또는 많은) 그릇 찾기
  T.push({
    id: 'w32705',
    name: '붓는 횟수와 그릇의 들이 사이의 관계',
    pages: [11, 12],
    level: 3,
    gen(R) {
      const mode = R.pick(['cylinders', 'items']);
      const askFewer = R.pick([true, false]);
      const countWord = askFewer ? '적은' : '많은';
      const targetName = R.pick(['큰 어항', '큰 물통', '수조', '큰 항아리']);

      if (mode === 'cylinders') {
        const specs = [
          { w: 62, h: 58, score: 62 * 62 * 58 },
          { w: 46, h: 56, score: 46 * 46 * 56 },
          { w: 34, h: 60, score: 34 * 34 * 60 },
          { w: 28, h: 36, score: 28 * 28 * 36 },
          { w: 38, h: 52, score: 38 * 38 * 52 }
        ];
        const shuffled = R.shuffle(specs);
        const labels = ['①', '②', '③', '④', '⑤'];
        const items = shuffled.map((s, i) => ({ label: labels[i], w: s.w, h: s.h, score: s.score }));
        let ansIdx = 0;
        for (let i = 1; i < 5; i++) {
          if (askFewer ? items[i].score > items[ansIdx].score : items[i].score < items[ansIdx].score) ansIdx = i;
        }
        return {
          question: '다음 중 물을 가득 담아 가장 ' + countWord + ' 횟수만큼 부어 ' + targetName + H.josa(targetName, '을를') + ' 가득 채울 수 있는 그릇을 고르세요.',
          figure: {
            tool: 'drawCupSizeChoiceW327',
            input: { mode: 'cylinders', items: items }
          },
          choices: labels,
          answer: ansIdx + 1,
          solution: '붓는 횟수가 가장 ' + (askFewer ? '적으려면 그릇의 들이가 가장 많아야(가장 커야)' : '많으려면 그릇의 들이가 가장 적어야(가장 작아야)') + ' 한다. 따라서 알맞은 그릇은 ' + labels[ansIdx] + '이다.'
        };
      }

      const pool = [
        { kind: '요구르트', rank: 1 },
        { kind: '종이컵', rank: 2 },
        { kind: '머그컵', rank: 3 },
        { kind: '주전자', rank: 4 },
        { kind: '양동이', rank: 5 }
      ];
      const shuffled = R.shuffle(pool);
      const labels = ['①', '②', '③', '④', '⑤'];
      const items = shuffled.map((s, i) => ({ label: labels[i], kind: s.kind, rank: s.rank }));
      let ansIdx = 0;
      for (let i = 1; i < 5; i++) {
        if (askFewer ? items[i].rank > items[ansIdx].rank : items[i].rank < items[ansIdx].rank) ansIdx = i;
      }
      return {
        question: '다음 중 물을 가득 담아 가장 ' + countWord + ' 횟수만큼 부어 ' + targetName + H.josa(targetName, '을를') + ' 가득 채울 수 있는 그릇을 고르세요.',
        figure: {
          tool: 'drawCupSizeChoiceW327',
          input: { mode: 'items', items: items }
        },
        choices: labels,
        answer: ansIdx + 1,
        solution: '물을 붓는 횟수가 가장 ' + (askFewer ? '적으려면 들이가 가장 많은 그릇을' : '많으려면 들이가 가장 적은 그릇을') + ' 골라야 하므로 정답은 ' + labels[ansIdx] + '이다.'
      };
    }
  });

  // 묶음 6 (번호 13, 14, 15, 16 · 1단계) : 주어진 들이(L, mL) 읽기
  T.push({
    id: 'w32706',
    name: '들이의 단위 L와 mL 읽기',
    pages: [13, 14, 15, 16],
    level: 1,
    gen(R) {
      const l = R.int(1, 9);
      const ml = R.pick([100, 200, 300, 400, 500, 600, 700, 800, 900]);
      const mode = R.pick(['both', 'both', 'onlyL']);
      let textStr, correct, wrongs;
      if (mode === 'onlyL') {
        textStr = l + ' L';
        correct = l + ' 리터';
        wrongs = [
          l + ' 밀리리터',
          (l * 10) + ' 리터',
          (l * 100) + ' 밀리리터',
          l + ' 미터',
          l + ' 킬로그램'
        ];
      } else {
        textStr = l + ' L ' + ml + ' mL';
        correct = l + ' 리터 ' + ml + ' 밀리리터';
        wrongs = [
          l + ' 밀리리터 ' + ml + ' 리터',
          l + ' 리터 ' + (ml / 10) + ' 밀리리터',
          (l * 10) + ' 리터 ' + ml + ' 밀리리터',
          (l * 1000 + ml) + ' 리터',
          l + ' 미터 ' + ml + ' 센티미터'
        ];
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '주어진 들이를 바르게 읽은 것을 고르세요.',
        figure: {
          tool: 'drawCapacityDiagE103H',
          input: {
            mode: 'box',
            pinkCards: [textStr]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\text{L}$는 리터, $\\text{mL}$는 밀리리터라고 읽는다. 따라서 주어진 들이는 ' + correct + '라고 읽는다.'
      };
    }
  });

  // 묶음 7 (번호 17, 18, 19, 20 · 3단계) : 물이 채워진 수조의 눈금을 읽어 들이 구하기
  T.push({
    id: 'w32707',
    name: '수조의 눈금을 읽어 들이 나타내기',
    pages: [17, 18, 19, 20],
    level: 3,
    gen(R) {
      const maxL = R.pick([3, 4, 5]);
      const liters = R.int(1, maxL - 1);
      const ml = R.pick([100, 200, 300, 400, 500, 600, 700, 800, 900]);
      const shape = R.pick(['cyl', 'box']);
      const correct = '$' + liters + '$, $' + ml + '$';
      const wrongs = [
        '$' + (liters + 1) + '$, $' + ml + '$',
        '$' + liters + '$, $' + (ml / 10) + '$',
        '$' + liters + '$, $' + (1000 - ml) + '$',
        '$' + (liters + 1) + '$, $' + (1000 - ml) + '$',
        '$' + (ml / 100) + '$, $' + (liters * 100) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '물이 채워진 그림에서 눈금을 읽고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCapacityZoomE103H',
          input: {
            mode: 'zoomTank',
            shape: shape,
            maxL: maxL,
            liters: liters,
            ml: ml,
            footer: '[㉠] L [㉡] mL'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '큰 눈금 $' + liters + '\\text{ L}$에서 작은 눈금 $' + (ml / 100) + '$칸($' + ml + '\\text{ mL}$)만큼 더 올라가 있으므로 물의 양은 $' + liters + '\\text{ L } ' + ml + '\\text{ mL}$이다.'
      };
    }
  });

  // 묶음 8 (번호 21, 22, 23, 24 · 2단계) : L와 mL 사이의 단위 변환 (몇천 mL ↔ 몇 L)
  T.push({
    id: 'w32708',
    name: 'L와 mL의 관계 알기 (몇천 mL와 몇 L)',
    pages: [21, 22, 23, 24],
    level: 2,
    gen(R) {
      const l = R.int(2, 15);
      const ml = l * 1000;
      const toL = R.pick([true, false]);
      const answer = toL ? l : ml;
      const lineStr = toL ? (ml + ' mL = [□] L') : (l + ' L = [□] mL');
      return {
        question: '들이가 같도록 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawCapacityDiagE103H',
          input: {
            mode: 'box',
            pinkCards: [lineStr.replace('[□]', '□')]
          }
        },
        answer: answer,
        solution: '$1\\text{ L} = 1000\\text{ mL}$이므로 $' + l + '\\text{ L} = ' + ml + '\\text{ mL}$이다. 따라서 □ 안에 알맞은 수는 $' + answer + '$이다.'
      };
    }
  });

  // 묶음 9 (번호 25, 26 · 3단계) : 몇 L가 들어 있는 그릇에 몇 mL를 더 부었을 때 전체 들이를 mL로 구하기
  T.push({
    id: 'w32709',
    name: '단위를 바꾸어 전체 들이를 mL로 구하기',
    pages: [25, 26],
    level: 3,
    gen(R) {
      const l = R.int(2, 8);
      const ml = R.pick([20, 30, 40, 50, 60, 70, 80, 90, 100, 200, 300, 400, 500, 600, 700, 800, 900]);
      const item = R.pick([
        { vessel: '통', liquid: '기름', kind: '말통', color: '노랑' },
        { vessel: '주전자', liquid: '물', kind: '주전자', color: '주황' },
        { vessel: '양동이', liquid: '물', kind: '양동이', color: '파랑' },
        { vessel: '냄비', liquid: '육수', kind: '냄비', color: '초록' },
        { vessel: '물통', liquid: '보리차', kind: '물통', color: '하늘' },
        { vessel: '주스병', liquid: '주스', kind: '주스병', color: '주황' }
      ]);
      const person = R.pick(['강희는 ', '서준이는 ', '민서는 ', '하윤이는 ', '도현이는 ', '']);
      const ans = l * 1000 + ml;
      return {
        question: person + '$' + l + '\\text{ L}$의 ' + item.liquid + H.josa(item.liquid, '이가') + ' 들어 있는 ' + item.vessel + '에 $' + ml + '\\text{ mL}$의 ' + item.liquid + H.josa(item.liquid, '을를') + ' 더 부었습니다. ' + item.vessel + '에 들어 있는 ' + item.liquid + '의 양은 모두 몇 $\\text{mL}$인지 구하세요.',
        figure: {
          tool: 'drawCapacityGalleryE103H',
          input: {
            mode: 'row',
            items: [{ kind: item.kind, color: item.color, botLabel: item.vessel }]
          }
        },
        answer: ans,
        solution: '$' + l + '\\text{ L} = ' + (l * 1000) + '\\text{ mL}$이므로 더 부은 양까지 합하면 $' + (l * 1000) + ' + ' + ml + ' = ' + ans + '(\\text{mL})$이다.'
      };
    }
  });

  // 묶음 10 (번호 27, 28 · 3단계) : 단위가 서로 다른 세 가지 들이를 비교하여 가장 많은/적은 것 찾기
  T.push({
    id: 'w32710',
    name: '단위가 다른 여러 가지 들이 비교하기',
    pages: [27, 28],
    level: 3,
    gen(R) {
      const theme = R.pick([
        {
          headers: ['월요일', '화요일', '수요일'],
          qMost: '지훈이가 $3$일 동안 마신 물의 양이 다음과 같을 때 $3$일 중 물을 가장 많이 마신 요일을 고르세요.',
          qLeast: '지훈이가 $3$일 동안 마신 물의 양이 다음과 같을 때 $3$일 중 물을 가장 적게 마신 요일을 고르세요.',
          extra: ['목요일', '금요일']
        },
        {
          headers: ['주스병', '우유병', '물병'],
          qMost: '세 병의 들이가 다음과 같을 때 들이가 가장 많은 것을 고르세요.',
          qLeast: '세 병의 들이가 다음과 같을 때 들이가 가장 적은 것을 고르세요.',
          extra: ['간장병', '콜라병']
        },
        {
          headers: ['가 그릇', '나 그릇', '다 그릇'],
          qMost: '세 그릇의 들이가 다음과 같을 때 들이가 가장 많은 그릇을 고르세요.',
          qLeast: '세 그릇의 들이가 다음과 같을 때 들이가 가장 적은 그릇을 고르세요.',
          extra: ['라 그릇', '마 그릇']
        }
      ]);
      const baseL = R.int(1, 3);
      const m1 = R.pick([40, 50, 60, 70, 80, 90]);
      const m2 = R.pick([150, 200, 250, 300, 350, 400]);
      const m3 = R.pick([60, 80, 90, 110, 120]);
      // 서로 다른 3개의 mL 값 구성 (예: 960 mL, 1 L 200 mL, 1090 mL 또는 1350 mL, 1 L 70 mL, 1060 mL)
      const valSet = R.pick([
        [
          { val: baseL * 1000 - m1, str: (baseL * 1000 - m1) + ' mL' },
          { val: baseL * 1000 + m2, str: baseL + ' L ' + m2 + ' mL' },
          { val: baseL * 1000 + m3, str: (baseL * 1000 + m3) + ' mL' }
        ],
        [
          { val: baseL * 1000 + m2, str: (baseL * 1000 + m2) + ' mL' },
          { val: baseL * 1000 + m1, str: baseL + ' L ' + m1 + ' mL' },
          { val: baseL * 1000 + m1 - 10, str: (baseL * 1000 + m1 - 10) + ' mL' }
        ]
      ]);
      const perm = R.shuffle([0, 1, 2]);
      const items = [0, 1, 2].map(i => ({
        name: theme.headers[i],
        val: valSet[perm[i]].val,
        str: valSet[perm[i]].str
      }));
      const askMost = R.pick([true, false]);
      let ansIdx = 0;
      for (let i = 1; i < 3; i++) {
        if (askMost ? items[i].val > items[ansIdx].val : items[i].val < items[ansIdx].val) ansIdx = i;
      }
      const correct = items[ansIdx].name;
      const others = items.filter((_, i) => i !== ansIdx).map(x => x.name);
      const ch = H.choices(R, correct, [...others, ...theme.extra]);
      return {
        question: askMost ? theme.qMost : theme.qLeast,
        figure: {
          tool: 'drawCapacityDiagE103H',
          input: {
            mode: 'tableCombo',
            headers: theme.headers,
            rows: [items.map(x => x.str)]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '단위를 $\\text{mL}$로 통일하면 각각 $' + items[0].val + '\\text{ mL}$, $' + items[1].val + '\\text{ mL}$, $' + items[2].val + '\\text{ mL}$이므로 가장 ' + (askMost ? '많은' : '적은') + ' 것은 ' + correct + '이다.'
      };
    }
  });

  // 묶음 11 (번호 29, 30 · 4단계) : 1 L 통 여러 개에 절반씩 나누어 담은 그림으로 전체 들이 어림하기
  T.push({
    id: 'w32711',
    name: '1 L 통에 나누어 담은 양으로 들이 어림하기',
    pages: [29, 30],
    level: 4,
    gen(R) {
      const vessel = R.pick([
        { name: '물통', kind: '물통' },
        { name: '냄비', kind: '냄비' },
        { name: '주전자', kind: '주전자' },
        { name: '양동이', kind: '양동이' },
        { name: '생수통', kind: '생수통' }
      ]);
      const count = R.pick([2, 3, 4, 5, 6]);
      if (count % 2 === 0) {
        const ansL = count / 2;
        return {
          question: vessel.name + '에 물을 가득 채운 후 $1\\text{ L}$ 들이의 통 $' + count + '$개에 똑같이 나누어 담았더니 다음과 같이 절반씩 채워졌습니다. ' + vessel.name + '의 들이는 약 몇 $\\text{L}$인지 구하세요.',
          figure: {
            tool: 'drawEstimateSplitW327',
            input: {
              kind: vessel.kind,
              count: count,
              fillRatio: 0.5,
              footer: '약 □ L'
            }
          },
          answer: ansL,
          solution: '$1\\text{ L}$ 들이의 통 $2$개에 절반씩 들어 있는 물을 합하면 약 $1\\text{ L}$가 된다. 통이 $' + count + '$개이므로 ' + vessel.name + '의 들이는 약 $' + ansL + '\\text{ L}$이다.'
        };
      }
      const ansL = (count - 1) / 2;
      const ansM = 500;
      const correct = '$' + ansL + '$, $' + ansM + '$';
      const wrongs = [
        '$' + count + '$, $' + ansM + '$',
        '$' + (ansL + 1) + '$, $' + ansM + '$',
        '$' + ansL + '$, $200$',
        '$' + ansL + '$, $100$',
        '$' + (ansL + 1) + '$, $100$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: vessel.name + '에 물을 가득 채운 후 $1\\text{ L}$ 들이의 통 $' + count + '$개에 똑같이 나누어 담았더니 다음과 같이 절반씩 채워졌습니다. ' + vessel.name + '의 들이를 어림할 때 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawEstimateSplitW327',
          input: {
            kind: vessel.kind,
            count: count,
            fillRatio: 0.5,
            footer: '약 ㉠ L ㉡ mL'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$1\\text{ L}$ 통의 절반은 약 $500\\text{ mL}$이므로 $' + count + '$개를 모두 합하면 약 $' + ansL + '\\text{ L } ' + ansM + '\\text{ mL}$이다.'
      };
    }
  });

  // 묶음 12 (번호 31, 32 · 2단계) : 주어진 들이에 알맞은 물건 고르기
  T.push({
    id: 'w32712',
    name: '들이에 알맞은 물건 찾기',
    pages: [31, 32],
    level: 2,
    gen(R) {
      const targetGroup = R.pick(['large', 'medium', 'small']);
      const smalls = [
        { kind: '요구르트', color: '주황', name: '요구르트병' },
        { kind: '종이컵', color: '하늘', name: '종이컵' }
      ];
      const mediums = [
        { kind: '음료수캔', color: '빨강', name: '음료수 캔' },
        { kind: '머그컵', color: '초록', name: '머그컵' },
        { kind: '유리병', color: '하늘', name: '유리컵' }
      ];
      const larges = [
        { kind: '주전자', color: '노랑', name: '주전자', cap: '2 L' },
        { kind: '냄비', color: '파랑', name: '냄비', cap: '3 L' },
        { kind: '양동이', color: '초록', name: '양동이', cap: '5 L' },
        { kind: '말통', color: '노랑', name: '생수 말통', cap: '4 L' }
      ];

      const sItem = R.pick(smalls);
      const mItem = R.pick(mediums);
      const lItem = R.pick(larges);

      let capText, targetKind;
      if (targetGroup === 'large') {
        capText = lItem.cap;
        targetKind = lItem.kind;
      } else if (targetGroup === 'medium') {
        capText = R.pick(['250 mL', '300 mL', '350 mL']);
        targetKind = mItem.kind;
      } else {
        capText = R.pick(['65 mL', '80 mL', '150 mL']);
        targetKind = sItem.kind;
      }

      const trio = R.shuffle([sItem, mItem, lItem]);
      const labels = ['가', '나', '다'];
      let ansLabel = '가';
      const figItems = trio.map((it, idx) => {
        if (it.kind === targetKind) ansLabel = labels[idx];
        return { label: labels[idx], kind: it.kind, color: it.color, botLabel: it.name };
      });
      const wrongs = labels.filter(l => l !== ansLabel).concat(['가, 나', '나, 다', '모두 알맞습니다.']);
      const ch = H.choices(R, ansLabel, wrongs);
      return {
        question: '주어진 들이에 가장 알맞은 물건의 기호를 고르세요.',
        figure: {
          tool: 'drawCapacityGalleryE103H',
          input: {
            mode: 'row',
            topBox: capText,
            items: figItems
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + capText + '$의 들이에 가장 알맞은 물건은 ' + ansLabel + '이다.'
      };
    }
  });

  // 묶음 13 (번호 33, 34 · 2단계) : 기준 물건(1 L)과 비교하여 들이가 더 많은/적은 물건 찾기
  T.push({
    id: 'w32713',
    name: '1 L를 기준으로 물건의 들이 어림하기',
    pages: [33, 34],
    level: 2,
    gen(R) {
      const refItem = R.pick([
        { kind: '우유갑', color: '초록', label: '1 L' },
        { kind: '생수통', color: '하늘', label: '1 L' },
        { kind: '주스병', color: '주황', label: '1 L' }
      ]);
      const smallPool = [
        { kind: '요구르트', color: '주황' },
        { kind: '종이컵', color: '하늘' },
        { kind: '머그컵', color: '초록' },
        { kind: '음료수캔', color: '빨강' }
      ];
      const largePool = [
        { kind: '욕조', color: '하늘' },
        { kind: '주전자', color: '초록' },
        { kind: '양동이', color: '파랑' },
        { kind: '냄비', color: '노랑' },
        { kind: '항아리', color: '갈색' }
      ];
      const askMore = R.pick([true, false]);
      const fourSmall = R.sample(smallPool, 4);
      const oneLarge = R.pick(largePool);
      let rawChoices;
      if (askMore) {
        rawChoices = R.shuffle([...fourSmall, { ...oneLarge, isTarget: true }]);
      } else {
        const fourLarge = R.sample(largePool, 4);
        const oneSmall = R.pick(smallPool);
        rawChoices = R.shuffle([...fourLarge, { ...oneSmall, isTarget: true }]);
      }
      const ansIdx = rawChoices.findIndex(x => x.isTarget);
      const word = askMore ? '많아' : '적어';
      return {
        question: '들이가 $1\\text{ L}$보다 ' + word + ' 보이는 물건을 고르세요.',
        figure: {
          tool: 'drawCapacityGalleryE103H',
          input: {
            mode: 'refChoices',
            ref: refItem,
            choices: rawChoices.map(c => ({ kind: c.kind, color: c.color }))
          }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx + 1,
        solution: '기준이 되는 $1\\text{ L}$ 용기와 크기를 비교해 보면 $1\\text{ L}$보다 들이가 ' + word + ' 보이는 물건은 ' + ['①', '②', '③', '④', '⑤'][ansIdx] + '이다.'
      };
    }
  });

  // 묶음 14 (번호 35, 36 · 3단계) : 실생활 문장에서 들이의 단위를 알맞게 사용한 사람 찾기
  T.push({
    id: 'w32714',
    name: '들이의 단위를 알맞게 사용한 문장 찾기',
    pages: [35, 36],
    level: 3,
    gen(R) {
      const rightSentences = [
        '주사기에 들어 있는 약은 약 4 mL입니다.',
        '변기를 한 번 사용할 때 약 12 L의 물을 사용합니다.',
        '목욕을 하기 위해 욕조에 150 L의 물을 받았습니다.',
        '점심시간에 우유 200 mL를 마셨습니다.',
        '주전자에 보리차를 2 L 끓였습니다.',
        '종이컵에 물을 180 mL 따랐습니다.',
        '자동차에 휘발유 40 L를 넣었습니다.'
      ];
      const wrongSentences = [
        '내 물컵의 들이는 300 L 정도입니다.',
        '점심시간에 1 mL짜리 우유를 마셨습니다.',
        '목욕을 하기 위해 욕조에 500 mL의 물을 받았습니다.',
        '운동을 한 후에 콜라 5 L를 한꺼번에 마셨습니다.',
        '머리를 감는 데 90 mL의 물을 썼습니다.',
        '양동이에 물을 가득 채웠더니 8 mL였습니다.',
        '숟가락 하나에 국물이 약 10 L 담깁니다.',
        '안약 한 방울의 양은 약 1 L입니다.'
      ];
      const names = R.sample(['윤지', '동훈', '경진', '수민', '정선', '우경', '석호', '민재', '서연', '지아'], 5);
      const pickedRight = R.pick(rightSentences);
      const pickedWrongs = R.sample(wrongSentences, 4);
      const statements = R.shuffle([
        { text: pickedRight, ok: true },
        ...pickedWrongs.map(t => ({ text: t, ok: false }))
      ]);
      const lines = statements.map((s, i) => '• ' + names[i] + ' : ' + s.text);
      const ansIdx = statements.findIndex(s => s.ok);
      const correctName = names[ansIdx];
      return {
        question: '들이의 단위를 알맞게 사용한 사람을 고르세요.',
        figure: {
          tool: 'drawTableBoxE107H',
          input: {
            mode: 'textBox',
            lines: lines
          }
        },
        choices: names,
        answer: ansIdx + 1,
        solution: '물건의 실제 들이에 맞게 $\\text{L}$와 $\\text{mL}$를 사용한 사람은 ' + correctName + '이다.'
      };
    }
  });

  // 묶음 15 (번호 37, 38 · 3단계) : <보기>에서 알맞은 물건을 골라 들이 문장 완성하기
  T.push({
    id: 'w32715',
    name: '보기의 물건을 골라 들이 문장 완성하기',
    pages: [37, 38],
    level: 3,
    gen(R) {
      const sets = [
        {
          items: [
            { name: '종이컵', cap: '180 mL' },
            { name: '양동이', cap: '8 L' },
            { name: '욕조', cap: '400 L' }
          ]
        },
        {
          items: [
            { name: '주사기', cap: '5 mL' },
            { name: '주스병', cap: '220 mL' },
            { name: '어항', cap: '5 L' }
          ]
        },
        {
          items: [
            { name: '요구르트병', cap: '65 mL' },
            { name: '우유갑', cap: '1 L' },
            { name: '김치통', cap: '15 L' }
          ]
        },
        {
          items: [
            { name: '약병', cap: '30 mL' },
            { name: '머그컵', cap: '300 mL' },
            { name: '생수 말통', cap: '20 L' }
          ]
        }
      ];
      const set = R.pick(sets);
      const pair = R.sample(set.items, 2);
      const bogiNames = R.shuffle(set.items.map(x => x.name));
      const A = pair[0], B = pair[1];
      const correct = A.name + ', ' + B.name;
      const allPairs = [];
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          if (i !== j) {
            const s = set.items[i].name + ', ' + set.items[j].name;
            if (s !== correct) allPairs.push(s);
          }
        }
      }
      const ch = H.choices(R, correct, allPairs);
      return {
        question: '<보기>에서 알맞은 물건을 골라 ㉠, ㉡에 들어갈 말을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTableBoxE107H',
          input: {
            mode: 'textBox',
            title: '<보기>',
            lines: [
              bogiNames.join('        '),
              '(1) [ ㉠ ]의 들이는 약 ' + A.cap + '입니다.',
              '(2) [ ㉡ ]의 들이는 약 ' + B.cap + '입니다.'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '약 $' + A.cap + '$인 것은 ' + A.name + '이고, 약 $' + B.cap + '$인 것은 ' + B.name + '이다.'
      };
    }
  });

  // 묶음 16 (번호 39, 40 · 3단계) : 모양이 다른 두 용기의 물을 같은 크기의 그릇에 옮겨 담아 들이 비교하기
  T.push({
    id: 'w32716',
    name: '같은 크기의 그릇에 옮겨 담아 두 용기의 들이 비교하기',
    pages: [39, 40],
    level: 3,
    gen(R) {
      const pairs = [
        [
          { kind: '우유갑', name: '우유갑', color: '초록' },
          { kind: '간장병', name: '간장병', color: '갈색' }
        ],
        [
          { kind: '음료수캔', name: '음료수 캔', color: '빨강' },
          { kind: '유리병', name: '유리병', color: '하늘' }
        ],
        [
          { kind: '주스병', name: '주스병', color: '주황' },
          { kind: '물통', name: '물통', color: '파랑' }
        ],
        [
          { kind: '콜라병', name: '콜라병', color: '보라' },
          { kind: '식용유', name: '식용유병', color: '노랑' }
        ],
        [
          { kind: '주전자', name: '주전자', color: '노랑' },
          { kind: '냄비', name: '냄비', color: '파랑' }
        ]
      ];
      const pair = R.pick(pairs);
      const A = pair[0], B = pair[1];
      const fills = R.shuffle(R.pick([
        [0.35, 0.75],
        [0.3, 0.8],
        [0.4, 0.85],
        [0.25, 0.65]
      ]));
      const askMore = R.pick([true, false]);
      const word = askMore ? '많은' : '적은';
      const aIsMore = fills[0] > fills[1];
      const correct = (askMore ? aIsMore : !aIsMore) ? A.name : B.name;
      const other = correct === A.name ? B.name : A.name;
      const ch = H.choices(R, correct, [
        other,
        '두 용기의 들이가 같습니다.',
        '비교할 수 없습니다.',
        '옮겨 담은 그릇의 들이가 더 적습니다.'
      ]);
      return {
        question: A.name + H.josa(A.name, '과와') + ' ' + B.name + '에 물을 가득 채웠다가 모양과 크기가 같은 그릇에 각각 옮겨 담았더니 다음 그림과 같았습니다. ' + A.name + H.josa(A.name, '과와') + ' ' + B.name + ' 중에서 어느 용기의 들이가 더 ' + word + '지 고르세요.',
        figure: {
          tool: 'drawCapacityCompareE103H',
          input: {
            mode: 'toBeakers',
            layout: 'grid',
            items: [
              { label: '', botLabel: A.name, kind: A.kind, color: A.color, beakers: [{ level: fills[0] }] },
              { label: '', botLabel: B.name, kind: B.kind, color: B.color, beakers: [{ level: fills[1] }] }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '모양과 크기가 같은 그릇에 옮겨 담았을 때 물의 높이가 더 ' + (askMore ? '높은' : '낮은') + ' 것이 들이가 더 ' + word + ' 용기이므로 정답은 ' + correct + '이다.'
      };
    }
  });

  // 묶음 17 (번호 41, 42 · 3단계) : 두 그릇의 물을 같은 크기의 컵에 옮겨 담아 컵의 개수 차 구하기
  T.push({
    id: 'w32717',
    name: '같은 크기의 컵으로 옮겨 담아 들이의 차 구하기',
    pages: [41, 42],
    level: 3,
    gen(R) {
      const c1 = R.int(3, 9);
      let c2 = R.int(3, 9);
      while (c2 === c1) c2 = R.int(3, 9);
      const kinds = R.sample(['유리병', '물통', '주전자', '냄비', '양동이', '생수통'], 2);
      const colors = R.sample(['하늘', '노랑', '파랑', '초록', '주황'], 2);
      const moreLabel = c1 > c2 ? '가' : '나';
      const lessLabel = c1 > c2 ? '나' : '가';
      const diff = Math.abs(c1 - c2);
      const correct = moreLabel + ', ' + lessLabel + ', $' + diff + '$';
      const wrongs = [
        lessLabel + ', ' + moreLabel + ', $' + diff + '$',
        moreLabel + ', ' + lessLabel + ', $' + (c1 + c2) + '$',
        lessLabel + ', ' + moreLabel + ', $' + (c1 + c2) + '$',
        moreLabel + ', ' + lessLabel + ', $' + Math.max(c1, c2) + '$',
        lessLabel + ', ' + moreLabel + ', $' + Math.min(c1, c2) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '가 그릇과 나 그릇에 물을 가득 채운 후 모양과 크기가 같은 컵에 옮겨 담았습니다. ㉠, ㉡, ㉢에 알맞은 기호나 수를 차례로 짝 지은 것을 고르세요.\n⇨ ( ㉠ ) 그릇이 ( ㉡ ) 그릇보다 컵 ( ㉢ )개만큼 들이가 더 많습니다.',
        figure: {
          tool: 'drawCapacityCompareE103H',
          input: {
            mode: 'toCups',
            items: [
              { label: '가', kind: kinds[0], color: colors[0], cups: c1, cupKind: '종이컵', cupColor: '하늘' },
              { label: '나', kind: kinds[1], color: colors[1], cups: c2, cupKind: '종이컵', cupColor: '하늘' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '가 그릇은 컵 $' + c1 + '$개, 나 그릇은 컵 $' + c2 + '$개만큼이므로 ' + moreLabel + ' 그릇이 ' + lessLabel + ' 그릇보다 컵 $' + diff + '$개만큼 들이가 더 많다.'
      };
    }
  });

  // 묶음 18 (번호 43, 44 · 3단계) : 그림에 적힌 세 용기의 들이(L, mL)를 비교하여 순서대로 나열하기
  T.push({
    id: 'w32718',
    name: '세 용기의 들이를 비교하여 차례로 나열하기',
    pages: [43, 44],
    level: 3,
    gen(R) {
      const sets = [
        [
          { kind: '말통', color: '하늘', cap: '2 L 500 mL', val: 2500 },
          { kind: '머그컵', color: '주황', cap: '1 L 200 mL', val: 1200 },
          { kind: '생수통', color: '파랑', cap: '1500 mL', val: 1500 }
        ],
        [
          { kind: '주전자', color: '노랑', cap: '2 L', val: 2000 },
          { kind: '유리병', color: '하늘', cap: '500 mL', val: 500 },
          { kind: '물통', color: '주황', cap: '1500 mL', val: 1500 }
        ],
        [
          { kind: '양동이', color: '파랑', cap: '3 L 200 mL', val: 3200 },
          { kind: '주스병', color: '주황', cap: '1800 mL', val: 1800 },
          { kind: '냄비', color: '초록', cap: '2 L 400 mL', val: 2400 }
        ],
        [
          { kind: '생수통', color: '하늘', cap: '2000 mL', val: 2000 },
          { kind: '우유갑', color: '초록', cap: '1 L 50 mL', val: 1050 },
          { kind: '식용유', color: '노랑', cap: '1 L 500 mL', val: 1500 }
        ]
      ];
      const raw = R.shuffle(R.pick(sets));
      const labels = ['가', '나', '다'];
      const items = raw.map((it, i) => ({
        label: labels[i],
        kind: it.kind,
        color: it.color,
        botLabel: it.cap,
        val: it.val
      }));
      const askDesc = R.pick([true, false]);
      const sorted = items.slice().sort((a, b) => askDesc ? b.val - a.val : a.val - b.val).map(x => x.label);
      const correct = sorted.join(', ');
      const allPerms = [
        ['가', '나', '다'],
        ['가', '다', '나'],
        ['나', '가', '다'],
        ['나', '다', '가'],
        ['다', '가', '나'],
        ['다', '나', '가']
      ].map(p => p.join(', ')).filter(s => s !== correct);
      const ch = H.choices(R, correct, allPerms);
      const dirWord = askDesc ? '많은' : '적은';
      return {
        question: '들이가 ' + dirWord + ' 것부터 차례로 바르게 쓴 것을 고르세요.',
        figure: {
          tool: 'drawCapacityGalleryE103H',
          input: {
            mode: 'row',
            boxed: true,
            items: items
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$1\\text{ L} = 1000\\text{ mL}$이므로 모두 $\\text{mL}$로 바꾸면 가: $' + items[0].val + '\\text{ mL}$, 나: $' + items[1].val + '\\text{ mL}$, 다: $' + items[2].val + '\\text{ mL}$이다. 따라서 들이가 ' + dirWord + ' 것부터 차례로 쓰면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 19 (번호 45, 46 · 2단계) : 그릇의 크기에 따라 재기에 편리한 단위 용기 고르기
  T.push({
    id: 'w32719',
    name: '들이를 재기에 편리한 단위 고르기',
    pages: [45, 46],
    level: 2,
    gen(R) {
      const target = R.pick([
        { kind: '어항', name: '어항', big: true },
        { kind: '냄비', name: '냄비', big: true },
        { kind: '양동이', name: '양동이', big: true },
        { kind: '주전자', name: '주전자', big: true },
        { kind: '욕조', name: '욕조', big: true },
        { kind: '머그컵', name: '머그컵', big: false },
        { kind: '종이컵', name: '종이컵', big: false }
      ]);
      const unitPair = R.pick([
        [
          { kind: '우유갑_대', cap: '1 L', isBigUnit: true },
          { kind: '우유갑_소', cap: '200 mL', isBigUnit: false }
        ],
        [
          { kind: '생수통', cap: '1 L', isBigUnit: true },
          { kind: '요구르트', cap: '100 mL', isBigUnit: false }
        ]
      ]);
      const shuffledUnits = R.shuffle(unitPair);
      const labels = ['가', '나'];
      const units = shuffledUnits.map((u, i) => ({
        label: labels[i],
        kind: u.kind,
        cap: u.cap,
        isBigUnit: u.isBigUnit
      }));
      const ansUnit = units.find(u => u.isBigUnit === target.big);
      const otherUnit = units.find(u => u.isBigUnit !== target.big);
      const correct = ansUnit.label + ' (' + ansUnit.cap + ')';
      const wrongs = [
        otherUnit.label + ' (' + otherUnit.cap + ')',
        '가와 나 모두 똑같이 편리합니다.',
        '가와 나 모두 사용할 수 없습니다.',
        '단위가 클수록 항상 불편합니다.'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '왼쪽에 있는 ' + target.name + '의 들이를 잴 때 가와 나 중 어느 단위를 사용하여 재면 더 편리할지 고르세요.',
        figure: {
          tool: 'drawUnitPickW327',
          input: {
            targetKind: target.kind,
            units: units
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: target.name + '의 들이는 ' + (target.big ? '크므로 큰 단위인 ' : '작으므로 작은 단위인 ') + ansUnit.cap + '(' + ansUnit.label + ')로 재는 것이 더 편리하다.'
      };
    }
  });

  // 묶음 20 (번호 47, 48 · 4단계) : 1000 mL 비커 여러 개로 잰 그릇의 들이를 mL로 구하기
  T.push({
    id: 'w32720',
    name: '비커 여러 개의 눈금을 읽어 전체 들이를 mL로 구하기',
    pages: [47, 48],
    level: 4,
    gen(R) {
      const vessel = R.pick([
        { name: '양동이', kind: '양동이' },
        { name: '냄비', kind: '냄비' },
        { name: '주전자', kind: '주전자' },
        { name: '물통', kind: '물통' },
        { name: '어항', kind: '어항' }
      ]);
      const fullCount = R.pick([1, 2]);
      const remMl = R.pick([200, 300, 400, 500, 600, 700, 800, 900]);
      const beakers = [];
      for (let i = 0; i < fullCount; i++) beakers.push(1000);
      beakers.push(remMl);
      const ans = fullCount * 1000 + remMl;
      return {
        question: vessel.name + '의 들이를 $1000\\text{ mL}$ 비커로 재었더니 다음과 같았습니다. ' + vessel.name + '의 들이는 몇 $\\text{mL}$인지 구하세요.',
        figure: {
          tool: 'drawBeakerMeasureW327',
          input: {
            kind: vessel.kind,
            beakers: beakers
          }
        },
        answer: ans,
        solution: '$1000\\text{ mL}$ 비커 $' + fullCount + '$개에 가득 찬 양은 $' + (fullCount * 1000) + '\\text{ mL}$이고, 나머지 비커에 $' + remMl + '\\text{ mL}$가 들어 있으므로 모두 합하면 $' + ans + '\\text{ mL}$이다.'
      };
    }
  });

  // 묶음 21 (번호 49, 50 · 2단계) : 여러 용기의 들이를 나타내는 데 알맞은 단위(L, mL) 고르기
  T.push({
    id: 'w32721',
    name: '용기에 알맞은 들이의 단위(L, mL) 고르기',
    pages: [49, 50],
    level: 2,
    gen(R) {
      const pool = [
        { kind: '우유갑', name: '작은 우유갑', color: '초록', unit: 'mL' },
        { kind: '종이컵', name: '종이컵', color: '하늘', unit: 'mL' },
        { kind: '머그컵', name: '물컵', color: '주황', unit: 'mL' },
        { kind: '요구르트', name: '요구르트병', color: '주황', unit: 'mL' },
        { kind: '음료수캔', name: '음료수 캔', color: '빨강', unit: 'mL' },
        { kind: '주전자', name: '교실용 주전자', color: '노랑', unit: 'L' },
        { kind: '양동이', name: '양동이', color: '파랑', unit: 'L' },
        { kind: '냄비', name: '큰 냄비', color: '초록', unit: 'L' },
        { kind: '욕조', name: '욕조', color: '하늘', unit: 'L' },
        { kind: '말통', name: '생수 말통', color: '노랑', unit: 'L' }
      ];
      const picked = R.sample(pool, 3);
      const labels = ['(1)', '(2)', '(3)'];
      const correct = picked.map(p => p.unit).join(', ');
      const allCombos = [
        'mL, mL, mL',
        'mL, mL, L',
        'mL, L, mL',
        'mL, L, L',
        'L, mL, mL',
        'L, mL, L',
        'L, L, mL',
        'L, L, L'
      ].filter(c => c !== correct);
      const ch = H.choices(R, correct, allCombos);
      return {
        question: '다음 용기들의 들이를 나타내는 데 알맞은 단위를 $\\text{L}$와 $\\text{mL}$ 중에서 골라 (1), (2), (3)의 순서대로 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCapacityGalleryE103H',
          input: {
            mode: 'row',
            items: picked.map((p, i) => ({
              kind: p.kind,
              color: p.color,
              botLabel: labels[i] + ' ' + p.name
            }))
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: picked[0].name + '의 단위는 $\\text{' + picked[0].unit + '}$, ' + picked[1].name + '의 단위는 $\\text{' + picked[1].unit + '}$, ' + picked[2].name + '의 단위는 $\\text{' + picked[2].unit + '}$이다.'
      };
    }
  });

  return {
    unit: 'w327',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w327',e)}}
