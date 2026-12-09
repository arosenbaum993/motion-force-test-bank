/* phys.js: figure helpers for Grade 8 Physical Science items (motion, forces, energy, waves, electricity, magnetism).
   Every helper returns an inline SVG or HTML string. Load after fig.js. Global: PHYS */
var PHYS = (function () {
  var FONT = 'font-family="Arial,Helvetica,sans-serif"';
  var COLORS = ['#1d4ed8', '#b91c1c', '#047857', '#7c3aed'];
  function f(n) { return Math.round(n * 10) / 10; }
  function txt(x, y, s, o) {
    o = o || {};
    return '<text x="' + f(x) + '" y="' + f(y) + '" font-size="' + (o.size || 12) + '" ' + FONT + ' text-anchor="' + (o.anchor || 'middle') + '"' +
      (o.base ? ' dominant-baseline="' + o.base + '"' : '') + (o.bold ? ' font-weight="bold"' : '') + ' fill="' + (o.fill || '#111827') + '"' +
      (o.rot ? ' transform="rotate(' + o.rot + ' ' + f(x) + ' ' + f(y) + ')"' : '') + '>' + s + '</text>';
  }
  function svg(w, h, inner, label, cls) {
    return '<svg class="fig' + (cls ? ' ' + cls : '') + '" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="' + (label || 'figure') + '" style="max-width:100%;height:auto">' + inner + '</svg>';
  }
  function arrowHead(x, y, ang, size, color) {
    var a1 = ang + 2.6, a2 = ang - 2.6;
    return '<polygon points="' + f(x) + ',' + f(y) + ' ' + f(x + size * Math.cos(a1)) + ',' + f(y + size * Math.sin(a1)) + ' ' + f(x + size * Math.cos(a2)) + ',' + f(y + size * Math.sin(a2)) + '" fill="' + color + '"/>';
  }
  function arrow(x1, y1, x2, y2, o) {
    o = o || {}; var c = o.color || '#111827', w = o.width || 3, ang = Math.atan2(y2 - y1, x2 - x1), hs = o.head || 11;
    var ex = x2 - (hs * 0.7) * Math.cos(ang), ey = y2 - (hs * 0.7) * Math.sin(ang);
    return '<line x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(ex) + '" y2="' + f(ey) + '" stroke="' + c + '" stroke-width="' + w + '"' + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + '/>' + arrowHead(x2, y2, ang, hs, c);
  }

  /* ---------- line graph ----------
     o: {w, h, xlab, ylab, xmax, ymax, xstep, ystep, series:[{pts:[[x,y],...], label, dash}], marks:[{x,y,t}], title, xmin, ymin} */
  function graph(o) {
    var w = o.w || 360, h = o.h || 250, L = 58, B = 46, T = o.title ? 26 : 12, Rr = o.series && o.series.length > 1 && o.legend !== false ? 14 : 14;
    var pw = w - L - Rr, ph = h - T - B, xmin = o.xmin || 0, ymin = o.ymin || 0;
    function X(v) { return L + pw * (v - xmin) / (o.xmax - xmin); }
    function Y(v) { return T + ph - ph * (v - ymin) / (o.ymax - ymin); }
    var inner = '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="#fff"/>';
    if (o.title) inner += txt(L + pw / 2, 16, o.title, { bold: true, size: 13 });
    var v;
    for (v = xmin; v <= o.xmax + 1e-9; v += o.xstep) {
      inner += '<line x1="' + f(X(v)) + '" y1="' + T + '" x2="' + f(X(v)) + '" y2="' + (T + ph) + '" stroke="#e5e7eb"/>';
      inner += txt(X(v), T + ph + 15, String(Math.round(v * 100) / 100), { size: 11 });
    }
    for (v = ymin; v <= o.ymax + 1e-9; v += o.ystep) {
      inner += '<line x1="' + L + '" y1="' + f(Y(v)) + '" x2="' + (L + pw) + '" y2="' + f(Y(v)) + '" stroke="#e5e7eb"/>';
      inner += txt(L - 6, Y(v) + 4, String(Math.round(v * 100) / 100), { size: 11, anchor: 'end' });
    }
    inner += '<line x1="' + L + '" y1="' + (T + ph) + '" x2="' + (L + pw) + '" y2="' + (T + ph) + '" stroke="#111827" stroke-width="1.6"/>';
    inner += '<line x1="' + L + '" y1="' + T + '" x2="' + L + '" y2="' + (T + ph) + '" stroke="#111827" stroke-width="1.6"/>';
    inner += txt(L + pw / 2, h - 8, o.xlab || '', { size: 12, bold: true });
    inner += txt(14, T + ph / 2, o.ylab || '', { size: 12, bold: true, rot: -90 });
    (o.series || []).forEach(function (s, i) {
      var c = s.color || COLORS[i % COLORS.length];
      inner += '<polyline fill="none" stroke="' + c + '" stroke-width="3" stroke-linejoin="round"' + (s.dash ? ' stroke-dasharray="7 5"' : '') + ' points="' + s.pts.map(function (p) { return f(X(p[0])) + ',' + f(Y(p[1])); }).join(' ') + '"/>';
      if (s.dots !== false) s.pts.forEach(function (p) { inner += '<circle cx="' + f(X(p[0])) + '" cy="' + f(Y(p[1])) + '" r="3.2" fill="' + c + '"/>'; });
      if (s.label) { var lp = s.labelAt || s.pts[s.pts.length - 1]; inner += txt(X(lp[0]) + (s.ldx || -4), Y(lp[1]) + (s.ldy || -9), s.label, { size: 12, bold: true, fill: c, anchor: s.lanchor || 'end' }); }
    });
    (o.marks || []).forEach(function (m) {
      inner += '<circle cx="' + f(X(m.x)) + '" cy="' + f(Y(m.y)) + '" r="10" fill="#fef3c7" stroke="#92400e"/>' + txt(X(m.x), Y(m.y) + 4, m.t, { size: 11, bold: true });
    });
    return svg(w, h, inner, o.aria || ((o.ylab || '') + ' versus ' + (o.xlab || '') + ' graph'));
  }

  /* ---------- force diagram ----------
     o: {forces:[{dir:'right'|'left'|'up'|'down', n:number, label}], obj:'text', w, h, unit:'N', scale} */
  function forces(o) {
    var w = o.w || 320, h = o.h || 200, cx = w / 2, cy = h / 2, bw = o.bw || 74, bh = o.bh || 54, sc = o.scale || 5, inner = '';
    inner += '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="#fff"/>';
    if (o.ground) inner += '<line x1="12" y1="' + (cy + bh / 2) + '" x2="' + (w - 12) + '" y2="' + (cy + bh / 2) + '" stroke="#6b7280" stroke-width="2"/>';
    inner += '<rect x="' + (cx - bw / 2) + '" y="' + (cy - bh / 2) + '" width="' + bw + '" height="' + bh + '" rx="4" fill="#e0e7ff" stroke="#1e3a8a" stroke-width="2"/>';
    if (o.obj) inner += txt(cx, cy + 4, o.obj, { size: 12, bold: true });
    (o.forces || []).forEach(function (F) {
      var len = Math.max(26, F.n * sc), c = F.color || '#b91c1c', lab = F.label != null ? F.label : F.n + ' ' + (o.unit || 'N');
      if (F.dir === 'right') { inner += arrow(cx + bw / 2, cy, cx + bw / 2 + len, cy, { color: c }) + txt(cx + bw / 2 + len, cy - 9, lab, { size: 12, bold: true, anchor: 'end' }); }
      if (F.dir === 'left') { inner += arrow(cx - bw / 2, cy, cx - bw / 2 - len, cy, { color: c }) + txt(cx - bw / 2 - len, cy - 9, lab, { size: 12, bold: true, anchor: 'start' }); }
      if (F.dir === 'up') { inner += arrow(cx, cy - bh / 2, cx, cy - bh / 2 - len, { color: c }) + txt(cx + 8, cy - bh / 2 - len / 2 + 4, lab, { size: 12, bold: true, anchor: 'start' }); }
      if (F.dir === 'down') { inner += arrow(cx, cy + bh / 2, cx, cy + bh / 2 + len, { color: c }) + txt(cx + 8, cy + bh / 2 + len / 2 + 4, lab, { size: 12, bold: true, anchor: 'start' }); }
    });
    return svg(w, h, inner, o.aria || 'force diagram');
  }

  /* ---------- motion map: positions at equal time intervals ----------
     o: {rows:[{label, xs:[...]}], max, w, unit} */
  function motionMap(o) {
    var w = o.w || 420, rowH = 46, L = 92, Rr = 18, h = o.rows.length * rowH + 34, pw = w - L - Rr, inner = '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="#fff"/>';
    function X(v) { return L + pw * v / o.max; }
    o.rows.forEach(function (r, i) {
      var y = 22 + i * rowH;
      inner += txt(8, y + 4, r.label, { size: 12, bold: true, anchor: 'start' });
      inner += '<line x1="' + L + '" y1="' + y + '" x2="' + (L + pw) + '" y2="' + y + '" stroke="#9ca3af" stroke-width="1.5"/>';
      r.xs.forEach(function (x, j) { inner += '<circle cx="' + f(X(x)) + '" cy="' + y + '" r="7" fill="' + (COLORS[i % COLORS.length]) + '" opacity="' + (0.35 + 0.65 * (j + 1) / r.xs.length) + '"/>'; });
    });
    var yb = h - 14;
    inner += '<line x1="' + L + '" y1="' + yb + '" x2="' + (L + pw) + '" y2="' + yb + '" stroke="#111827"/>';
    for (var v = 0; v <= o.max; v += (o.step || o.max / 5)) inner += '<line x1="' + f(X(v)) + '" y1="' + (yb - 4) + '" x2="' + f(X(v)) + '" y2="' + (yb + 4) + '" stroke="#111827"/>' + txt(X(v), yb + 0, '', {});
    inner += txt(L - 6, yb + 4, '0 ' + (o.unit || 'm'), { size: 10, anchor: 'end' }) + txt(L + pw, yb - 6, o.max + ' ' + (o.unit || 'm'), { size: 10, anchor: 'end' });
    return svg(w, h, inner, 'motion diagram: dots show position at equal time intervals');
  }

  /* ---------- transverse wave ----------
     o: {cycles, amp (px), w, h, labels:{wavelength:true, amplitude:true, crest:true, trough:true}, letters:[{x:0-1, y:'crest'|'trough'|'mid'|'rest', t}]} */
  function wave(o) {
    o = o || {}; var w = o.w || 360, h = o.h || 150, mid = h / 2, A = o.amp || 40, cyc = o.cycles || 2, L = 16, pw = w - 32, inner = '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="#fff"/>';
    inner += '<line x1="' + L + '" y1="' + mid + '" x2="' + (L + pw) + '" y2="' + mid + '" stroke="#9ca3af" stroke-dasharray="5 4"/>';
    var pts = []; for (var i = 0; i <= 240; i++) { var t = i / 240; pts.push(f(L + pw * t) + ',' + f(mid - A * Math.sin(2 * Math.PI * cyc * t))); }
    inner += '<polyline fill="none" stroke="' + (o.color || '#1d4ed8') + '" stroke-width="3" points="' + pts.join(' ') + '"/>';
    var lam = pw / cyc;
    (o.marks || []).forEach(function (m) {
      if (m.type === 'span') { // horizontal span between two x fractions at a y level
        var x1 = L + pw * m.a, x2 = L + pw * m.b, y = m.y === 'top' ? mid - A - 12 : m.y === 'bottom' ? mid + A + 14 : mid;
        inner += '<line x1="' + f(x1) + '" y1="' + f(y) + '" x2="' + f(x2) + '" y2="' + f(y) + '" stroke="#b91c1c" stroke-width="2"/>' + '<line x1="' + f(x1) + '" y1="' + f(y - 5) + '" x2="' + f(x1) + '" y2="' + f(y + 5) + '" stroke="#b91c1c" stroke-width="2"/><line x1="' + f(x2) + '" y1="' + f(y - 5) + '" x2="' + f(x2) + '" y2="' + f(y + 5) + '" stroke="#b91c1c" stroke-width="2"/>' +
          txt((x1 + x2) / 2, y + (m.y === 'bottom' ? 14 : -5), m.t, { size: 12, bold: true, fill: '#b91c1c' });
      }
      if (m.type === 'vspan') {
        var x = L + pw * m.a;
        inner += '<line x1="' + f(x) + '" y1="' + f(mid) + '" x2="' + f(x) + '" y2="' + f(mid - A) + '" stroke="#b91c1c" stroke-width="2"/>' + txt(x + 6, mid - A / 2 + 4, m.t, { size: 12, bold: true, fill: '#b91c1c', anchor: 'start' });
      }
    });
    (o.letters || []).forEach(function (m) {
      var x = L + pw * m.x, y = m.y === 'crest' ? mid - A : m.y === 'trough' ? mid + A : mid;
      inner += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="10" fill="#fef3c7" stroke="#92400e"/>' + txt(x, y + 4, m.t, { size: 11, bold: true });
    });
    return svg(w, h, inner, o.aria || 'transverse wave');
  }
  /* longitudinal wave: compressions (dense lines) and rarefactions */
  function longWave(o) {
    o = o || {}; var w = o.w || 360, h = o.h || 90, cyc = o.cycles || 3, inner = '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="#fff"/>';
    var n = 0, x = 14;
    while (x < w - 14 && n < 400) {
      var phase = (x - 14) / (w - 28) * cyc * 2 * Math.PI, gap = 4 + 6 * (1 + Math.cos(phase)) / 2 * (o.spread || 1.2);
      inner += '<line x1="' + f(x) + '" y1="' + (o.top || 14) + '" x2="' + f(x) + '" y2="' + (h - (o.bottom || 14)) + '" stroke="#1f2937" stroke-width="1.6"/>';
      x += gap; n++;
    }
    (o.marks || []).forEach(function (m) {
      var x1 = 14 + (w - 28) * m.a, x2 = 14 + (w - 28) * m.b, y = h - 4;
      inner += '<line x1="' + f(x1) + '" y1="' + y + '" x2="' + f(x2) + '" y2="' + y + '" stroke="#b91c1c" stroke-width="2"/>';
    });
    return svg(w, h, inner, 'longitudinal wave with compressions and rarefactions');
  }

  /* ---------- simple bar chart ----------
     o: {cats:[], vals:[], ylab, ymax, ystep, w, h, title} */
  function bars(o) {
    var w = o.w || 360, h = o.h || 230, L = 56, B = 40, T = o.title ? 26 : 12, pw = w - L - 12, ph = h - T - B, n = o.cats.length, bw = pw / n * 0.58, inner = '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="#fff"/>';
    function Y(v) { return T + ph - ph * v / o.ymax; }
    if (o.title) inner += txt(L + pw / 2, 16, o.title, { bold: true, size: 13 });
    for (var v = 0; v <= o.ymax + 1e-9; v += o.ystep) inner += '<line x1="' + L + '" y1="' + f(Y(v)) + '" x2="' + (L + pw) + '" y2="' + f(Y(v)) + '" stroke="#e5e7eb"/>' + txt(L - 6, Y(v) + 4, String(v), { size: 11, anchor: 'end' });
    o.cats.forEach(function (c, i) {
      var x = L + pw / n * (i + 0.5) - bw / 2;
      inner += '<rect x="' + f(x) + '" y="' + f(Y(o.vals[i])) + '" width="' + f(bw) + '" height="' + f(T + ph - Y(o.vals[i])) + '" fill="' + (o.color || '#60a5fa') + '" stroke="#1e3a8a"/>';
      inner += txt(x + bw / 2, T + ph + 15, c, { size: 11 });
    });
    inner += '<line x1="' + L + '" y1="' + (T + ph) + '" x2="' + (L + pw) + '" y2="' + (T + ph) + '" stroke="#111827" stroke-width="1.6"/><line x1="' + L + '" y1="' + T + '" x2="' + L + '" y2="' + (T + ph) + '" stroke="#111827" stroke-width="1.6"/>';
    inner += txt(L + pw / 2, h - 6, o.xlab || '', { size: 12, bold: true }) + txt(14, T + ph / 2, o.ylab || '', { size: 12, bold: true, rot: -90 });
    return svg(w, h, inner, o.aria || 'bar graph');
  }

  /* ---------- track (roller coaster / skate ramp / pendulum path) with lettered points ----------
     o: {pts:[[x,y],...] in 0-100 space (y up), letters:[{i, t}], w, h, ball:index} */
  function track(o) {
    var w = o.w || 380, h = o.h || 190, P = 18, inner = '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="#fff"/>';
    function X(v) { return P + (w - 2 * P) * v / 100; } function Y(v) { return h - P - (h - 2 * P) * v / 100; }
    var d = 'M ' + f(X(o.pts[0][0])) + ' ' + f(Y(o.pts[0][1]));
    for (var i = 1; i < o.pts.length; i++) {
      var p0 = o.pts[i - 1], p1 = o.pts[i], mx = (p0[0] + p1[0]) / 2;
      d += ' C ' + f(X(mx)) + ' ' + f(Y(p0[1])) + ', ' + f(X(mx)) + ' ' + f(Y(p1[1])) + ', ' + f(X(p1[0])) + ' ' + f(Y(p1[1]));
    }
    inner += '<line x1="' + P + '" y1="' + (h - P) + '" x2="' + (w - P) + '" y2="' + (h - P) + '" stroke="#6b7280" stroke-width="2"/>';
    inner += '<path d="' + d + '" fill="none" stroke="#374151" stroke-width="4"/>';
    if (o.ball != null) { var b = o.pts[o.ball]; inner += '<circle cx="' + f(X(b[0])) + '" cy="' + f(Y(b[1]) - 11) + '" r="9" fill="#f59e0b" stroke="#92400e" stroke-width="1.5"/>'; }
    (o.letters || []).forEach(function (m) {
      var p = o.pts[m.i];
      inner += '<line x1="' + f(X(p[0])) + '" y1="' + f(Y(p[1]) + 4) + '" x2="' + f(X(p[0])) + '" y2="' + (h - P) + '" stroke="#9ca3af" stroke-dasharray="3 3"/>';
      inner += '<circle cx="' + f(X(p[0])) + '" cy="' + f(Y(p[1]) - (o.ball === m.i ? 32 : 14)) + '" r="10" fill="#fef3c7" stroke="#92400e"/>' + txt(X(p[0]), Y(p[1]) - (o.ball === m.i ? 28 : 10), m.t, { size: 11, bold: true });
    });
    return svg(w, h, inner, o.aria || 'track with labeled points');
  }

  /* ---------- pendulum ---------- */
  function pendulum(o) {
    o = o || {}; var w = o.w || 260, h = o.h || 190, cx = w / 2, top = 14, Ln = h - 54, ang = (o.angle || 35) * Math.PI / 180, inner = '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="#fff"/>';
    inner += '<line x1="' + (cx - 50) + '" y1="' + top + '" x2="' + (cx + 50) + '" y2="' + top + '" stroke="#374151" stroke-width="4"/>';
    [-1, 0, 1].forEach(function (s, i) {
      var x = cx + Ln * Math.sin(s * ang), y = top + Ln * Math.cos(s * ang);
      inner += '<line x1="' + cx + '" y1="' + top + '" x2="' + f(x) + '" y2="' + f(y) + '" stroke="#9ca3af" stroke-width="1.5"' + (s === 0 ? '' : ' stroke-dasharray="4 3"') + '/>';
      inner += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="11" fill="#f59e0b" stroke="#92400e" stroke-width="1.5"/>' + txt(x, y + 30, (o.letters || ['A', 'B', 'C'])[i], { size: 13, bold: true });
    });
    return svg(w, h, inner, 'pendulum swinging between positions A, B, and C');
  }

  /* ---------- electromagnetic spectrum strip ---------- */
  function spectrum(o) {
    o = o || {}; var names = o.names || ['Radio', 'Microwave', 'Infrared', 'Visible', 'Ultraviolet', 'X-ray', 'Gamma'], w = o.w || 520, h = 112, L = 10, pw = w - 20, cw = pw / names.length, inner = '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="#fff"/>';
    var fills = ['#e0e7ff', '#dbeafe', '#fee2e2', 'url(#vis)', '#ede9fe', '#f3e8ff', '#fae8ff'];
    inner += '<defs><linearGradient id="vis"><stop offset="0" stop-color="#ef4444"/><stop offset=".3" stop-color="#f59e0b"/><stop offset=".5" stop-color="#22c55e"/><stop offset=".75" stop-color="#3b82f6"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>';
    names.forEach(function (n, i) {
      var x = L + cw * i;
      inner += '<rect x="' + f(x) + '" y="30" width="' + f(cw) + '" height="36" fill="' + (o.hide && o.hide.indexOf(i) > -1 ? '#f3f4f6' : fills[i]) + '" stroke="#374151"/>';
      inner += txt(x + cw / 2, 52, o.hide && o.hide.indexOf(i) > -1 ? (o.hideLabel || '?') : n, { size: 11, bold: true });
    });
    inner += arrow(L + 10, 16, L + pw - 4, 16, { color: '#111827', width: 2, head: 9 }) + txt(L + pw / 2, 12, o.topLabel || 'Frequency and energy increase', { size: 11, bold: true });
    inner += arrow(L + pw - 10, 86, L + 4, 86, { color: '#111827', width: 2, head: 9 }) + txt(L + pw / 2, 102, o.botLabel || 'Wavelength increases', { size: 11, bold: true });
    return svg(w, h, inner, 'electromagnetic spectrum');
  }

  /* ---------- lens ray diagram ---------- */
  function lens(o) {
    o = o || {}; var w = o.w || 360, h = o.h || 170, cx = w / 2, cy = h / 2, inner = '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="#fff"/>';
    inner += '<line x1="10" y1="' + cy + '" x2="' + (w - 10) + '" y2="' + cy + '" stroke="#9ca3af" stroke-dasharray="5 4"/>';
    var lh = 60;
    if (o.type === 'concave') inner += '<path d="M ' + (cx - 14) + ' ' + (cy - lh) + ' Q ' + cx + ' ' + cy + ' ' + (cx - 14) + ' ' + (cy + lh) + ' L ' + (cx + 14) + ' ' + (cy + lh) + ' Q ' + cx + ' ' + cy + ' ' + (cx + 14) + ' ' + (cy - lh) + ' Z" fill="#bae6fd" stroke="#0369a1" stroke-width="2"/>';
    else inner += '<path d="M ' + cx + ' ' + (cy - lh) + ' Q ' + (cx + 26) + ' ' + cy + ' ' + cx + ' ' + (cy + lh) + ' Q ' + (cx - 26) + ' ' + cy + ' ' + cx + ' ' + (cy - lh) + ' Z" fill="#bae6fd" stroke="#0369a1" stroke-width="2"/>';
    var fx = cx + 90;
    [-36, 0, 36].forEach(function (dy) {
      inner += '<line x1="14" y1="' + (cy + dy) + '" x2="' + cx + '" y2="' + (cy + dy) + '" stroke="#dc2626" stroke-width="2"/>';
      if (o.type === 'concave') { var ex = w - 14, ey = cy + dy + (dy) * (ex - cx) / 90; inner += arrow(cx, cy + dy, ex, ey, { color: '#dc2626', width: 2, head: 8 }); }
      else { var ex2 = w - 14, ey2 = cy + dy - dy * (ex2 - cx) / (fx - cx); inner += arrow(cx, cy + dy, ex2, ey2, { color: '#dc2626', width: 2, head: 8 }); }
    });
    if (o.type !== 'concave' && o.showF !== false) inner += '<circle cx="' + fx + '" cy="' + cy + '" r="4" fill="#111827"/>' + txt(fx, cy + 20, 'F', { size: 12, bold: true });
    if (o.label) inner += txt(cx, 14, o.label, { size: 12, bold: true });
    return svg(w, h, inner, (o.type || 'convex') + ' lens with light rays');
  }

  /* ---------- charged objects ----------
     o: {objs:[{label, plus, minus, shape:'ball'|'rod'}], w, h, arrows:'attract'|'repel'|null} */
  function charges(o) {
    var n = o.objs.length, w = o.w || 120 * n + 40, h = o.h || 150, inner = '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="#fff"/>';
    o.objs.forEach(function (ob, i) {
      var cx = (w / n) * (i + 0.5), cy = h / 2 - 8, R = 40, signs = [], k;
      for (k = 0; k < ob.plus; k++) signs.push('+'); for (k = 0; k < ob.minus; k++) signs.push('-');
      inner += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + R + '" fill="' + (ob.fill || '#f3f4f6') + '" stroke="#374151" stroke-width="2"/>';
      signs.forEach(function (sg, j) {
        var a = j * 2.39996, rr = 9 + 25 * Math.sqrt((j + 0.5) / signs.length), x = cx + rr * Math.cos(a), y = cy + rr * Math.sin(a);
        inner += txt(x, y + 5, sg === '+' ? '+' : '&#8722;', { size: 15, bold: true, fill: sg === '+' ? '#b91c1c' : '#1d4ed8' });
      });
      inner += txt(cx, h - 10, ob.label, { size: 12, bold: true });
    });
    return svg(w, h, inner, o.aria || 'charged objects');
  }

  /* ---------- bar magnets ----------
     o: {mags:[['N','S'],['S','N']], w, field:true} */
  function magnets(o) {
    var n = o.mags.length, mw = 110, mh = 34, gap = o.gap || 70, w = o.w || n * mw + (n - 1) * gap + 40, h = o.h || 110, inner = '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="#fff"/>', y = h / 2 - mh / 2;
    o.mags.forEach(function (m, i) {
      var x = 20 + i * (mw + gap);
      inner += '<rect x="' + x + '" y="' + y + '" width="' + (mw / 2) + '" height="' + mh + '" fill="' + (m[0] === 'N' ? '#fca5a5' : '#93c5fd') + '" stroke="#111827" stroke-width="2"/>';
      inner += '<rect x="' + (x + mw / 2) + '" y="' + y + '" width="' + (mw / 2) + '" height="' + mh + '" fill="' + (m[1] === 'N' ? '#fca5a5' : '#93c5fd') + '" stroke="#111827" stroke-width="2"/>';
      inner += txt(x + mw / 4, y + mh / 2 + 6, m[0], { size: 17, bold: true }) + txt(x + 3 * mw / 4, y + mh / 2 + 6, m[1], { size: 17, bold: true });
      if (o.names) inner += txt(x + mw / 2, y + mh + 22, o.names[i], { size: 12, bold: true });
    });
    return svg(w, h, inner, 'bar magnets');
  }

  /* ---------- electromagnet: nail with coils and a battery ---------- */
  function electromagnet(o) {
    o = o || {}; var w = o.w || 230, h = o.h || 140, turns = o.turns || 6, cells = o.cells || 1, inner = '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="#fff"/>';
    var nx = 30, ny = 40, nl = 170;
    inner += '<rect x="' + nx + '" y="' + ny + '" width="' + nl + '" height="12" fill="#9ca3af" stroke="#374151"/><polygon points="' + (nx + nl) + ',' + ny + ' ' + (nx + nl + 16) + ',' + (ny + 6) + ' ' + (nx + nl) + ',' + (ny + 12) + '" fill="#9ca3af" stroke="#374151"/>';
    var span = Math.min(130, 12 + turns * 9), x0 = nx + (nl - span) / 2, step = span / turns;
    for (var i = 0; i < turns; i++) inner += '<ellipse cx="' + f(x0 + step * (i + 0.5)) + '" cy="' + (ny + 6) + '" rx="' + f(Math.min(4.5, step / 2.2)) + '" ry="11" fill="none" stroke="#b45309" stroke-width="2"/>';
    var by = 108, bw = 34, bx0 = w / 2 - cells * bw / 2;
    inner += '<polyline fill="none" stroke="#b45309" stroke-width="2" points="' + f(x0) + ',' + (ny + 17) + ' ' + f(x0) + ',' + (by + 9) + ' ' + f(bx0) + ',' + (by + 9) + '"/>';
    inner += '<polyline fill="none" stroke="#b45309" stroke-width="2" points="' + f(x0 + span) + ',' + (ny + 17) + ' ' + f(x0 + span) + ',' + (by + 9) + ' ' + f(bx0 + cells * bw) + ',' + (by + 9) + '"/>';
    for (var c = 0; c < cells; c++) inner += '<rect x="' + f(bx0 + c * bw) + '" y="' + by + '" width="' + (bw - 2) + '" height="18" rx="3" fill="#fde68a" stroke="#92400e"/>' + txt(bx0 + c * bw + bw / 2 - 1, by + 13, '1.5 V', { size: 9, bold: true });
    if (o.label) inner += txt(w / 2, 18, o.label, { size: 12, bold: true });
    return svg(w, h, inner, 'electromagnet with ' + turns + ' coils and ' + cells + ' battery cells');
  }

  /* ---------- heat transfer pictures (simple icons with caption) ---------- */
  function scene(kind) {
    var w = 170, h = 120, inner = '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="#fff"/>';
    if (kind === 'pan') { // conduction: pan on burner, handle
      inner += '<rect x="30" y="64" width="80" height="14" fill="#6b7280"/><rect x="110" y="68" width="48" height="6" fill="#6b7280"/>' +
        '<path d="M 46 98 q 6 -12 0 -16 q 10 6 6 16 z M 66 98 q 6 -12 0 -16 q 10 6 6 16 z M 86 98 q 6 -12 0 -16 q 10 6 6 16 z" fill="#f97316"/><rect x="34" y="98" width="72" height="8" fill="#374151"/>';
    }
    if (kind === 'pot') { // convection: water pot with loops
      inner += '<path d="M 36 30 L 36 96 L 134 96 L 134 30" fill="#dbeafe" stroke="#374151" stroke-width="3"/>' +
        '<path d="M 70 88 C 50 70, 50 50, 70 40 M 100 40 C 120 50, 120 70, 100 88" fill="none" stroke="#dc2626" stroke-width="2.5"/>' + arrowHead(70, 40, -0.4, 8, '#dc2626') + arrowHead(100, 88, 2.6, 8, '#2563eb') +
        '<path d="M 60 112 q 6 -10 0 -14 q 10 6 6 14 z M 84 112 q 6 -10 0 -14 q 10 6 6 14 z M 108 112 q 6 -10 0 -14 q 10 6 6 14 z" fill="#f97316"/>';
    }
    if (kind === 'sun') { // radiation
      inner += '<circle cx="38" cy="40" r="20" fill="#fbbf24"/>';
      [0.2, 0.5, 0.8].forEach(function (t) { inner += '<path d="M 62 ' + (30 + t * 30) + ' q 10 -8 20 0 t 20 0 t 20 0 t 20 0" fill="none" stroke="#f59e0b" stroke-width="2"/>'; });
      inner += '<rect x="20" y="96" width="130" height="10" fill="#a3a3a3"/>';
    }
    return svg(w, h, inner, kind);
  }

  return { graph: graph, forces: forces, motionMap: motionMap, wave: wave, longWave: longWave, bars: bars, track: track, pendulum: pendulum,
    spectrum: spectrum, lens: lens, charges: charges, magnets: magnets, electromagnet: electromagnet, scene: scene, arrow: arrow, svg: svg, txt: txt };
})();
