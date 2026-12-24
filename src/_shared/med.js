/* 内科学图解 · 专科绘图组件：心电图、肺、心脏（四腔 / 左心长轴）、心音图、胃、结肠、小计算器
   依赖 shell.js（Shell）与 kit.js（Kit）。坐标都是画布坐标，返回的对象带 g（根节点）和 at(部位) */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, C = K.C, M = {}, uid = 0;
  function gs(t, c, w, a) { var d = (t - c) / w; return d > 5 || d < -5 ? 0 : a * Math.exp(-d * d / 2); }
  function sst(a, b, t) { var u = Sh.clamp((t - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); }
  M.gs = gs; M.sst = sst;

  /* ========== 1 心电图 ========== */
  // 一次心搏的波形：t=0 为 QRS 起点（秒），返回 mV
  // p 振幅 pr 间期 q r s 振幅 qrs 时限 st 水平抬高(+)/压低(-) dome 弓背向上抬高 conc 弓背向下抬高 t T 波 qt u；kind: narrow|rbbb|lbbb|v|delta
  M.beat = function (o) {
    o = Object.assign({ p: .13, pr: .16, q: -.07, r: 1.05, s: -.2, qrs: .08, st: 0, dome: 0, conc: 0, t: .28, qt: .38, u: 0, kind: 'narrow', pw: .02 }, o || {});
    var J = o.qrs, TE = o.qt, tc = TE - .085;
    function f(t) {
      var v = 0;
      if (o.p) { v += gs(t, -o.pr + .05, o.pw, o.p); if (o.p2) v += gs(t, -o.pr + .05 + o.p2, o.pw, o.p); }
      if (o.kind === 'narrow' || o.kind === 'delta') {
        var k = o.kind === 'delta' ? .035 : 0;
        if (k) v += o.r * .4 * sst(-.004, k + .02, t) * (1 - sst(k + J * .45 - .004, k + J * .45 + .024, t));
        v += gs(t, k + J * .16, .0075, o.q) + gs(t, k + J * .45, .0098, o.r) + gs(t, k + J * .8, .0095, o.dome ? 0 : o.s);
      } else if (o.kind === 'rbbb') { v += gs(t, .014, .009, .3) + gs(t, .042, .01, -.45) + gs(t, .092, .017, .95); }
      else if (o.kind === 'lbbb') { v += gs(t, .035, .018, .8) + gs(t, .075, .012, .45) + gs(t, .108, .018, .85); }
      else if (o.kind === 'lbbbV1') { v += gs(t, .07, .03, -1.15); }
      else if (o.kind === 'v') { v += gs(t, J * .42, J * .19, o.r) + gs(t, J * 1.0, J * .2, o.s); }
      if (o.st) v += o.st * sst(J - .012, J + .014, t) * (1 - sst(tc - .05, tc + .02, t));
      if (o.dome) { var du = Sh.clamp((t - J + .045) / (TE - J + .03), 0, 1); v += o.dome * (.78 + .34 * Math.sin(Math.PI * Math.pow(du, .9))) * sst(J - .05, J - .012, t) * (1 - sst(TE - .15, TE + .025, t)); }
      if (o.conc) v += o.conc * sst(J - .02, J + .01, t) * (1 - .45 * Math.sin(Math.PI * Sh.clamp((t - J) / (tc - J + .001), 0, 1))) * (1 - sst(tc, TE + .03, t));
      if (o.t) { var w = t < tc ? .045 : .03; v += gs(t, tc, w * (o.tw || 1), o.t); }
      if (o.u) v += gs(t, TE + .07, .025, o.u);
      return v;
    }
    f.o = o; return f;
  };
  // 心电图条：o {x,y,w,h,sec,mv(每 mV 像素),mid(基线位置 0–1),beats:[[秒, 波形], ...],base(t),lead,color,sweep(毫秒),thin}
  M.strip = function (g, o) {
    var G = S('g', null, g), x = o.x, y = o.y, w = o.w, h = o.h, sec = o.sec || 6, mv = o.mv || h * .42, by = y + h * (o.mid == null ? .66 : o.mid), pps = w / sec;
    var id = 'ecg' + (++uid), cp = S('clipPath', { id: id }, G); S('rect', { x: x, y: y, width: w, height: h, rx: 8 }, cp);
    S('rect', { x: x, y: y, width: w, height: h, rx: 8, fill: 'var(--pan)', stroke: 'var(--line)' }, G);
    if (o.paper !== false) {
      var P = S('g', { 'clip-path': 'url(#' + id + ')' }, G), st = pps * .04, d1 = '', d2 = '', i, px;
      for (i = 0, px = x; px <= x + w; i++, px = x + i * st) { if (i % 5 === 0) d2 += 'M' + px.toFixed(1) + ',' + y + 'v' + h; else if (st > 3.2) d1 += 'M' + px.toFixed(1) + ',' + y + 'v' + h; }
      for (i = 0, px = y; px <= y + h; i++, px = y + i * st) { if (i % 5 === 0) d2 += 'M' + x + ',' + px.toFixed(1) + 'h' + w; else if (st > 3.2) d1 += 'M' + x + ',' + px.toFixed(1) + 'h' + w; }
      if (d1) S('path', { d: d1, stroke: 'var(--lesion)', 'stroke-opacity': .13, 'stroke-width': .6, fill: 'none' }, P);
      S('path', { d: d2, stroke: 'var(--lesion)', 'stroke-opacity': .27, 'stroke-width': .8, fill: 'none' }, P);
    }
    var cid = 'ecr' + uid, cl = S('clipPath', { id: cid }, G), cr = S('rect', { x: x, y: y, width: 0, height: h }, cl);
    var n = Math.round(w * 1.6), d = '', bt = o.beats || [];
    for (var k = 0; k <= n; k++) {
      var t = k / n * sec, v = o.base ? o.base(t) : 0;
      for (var b = 0; b < bt.length; b++) { var dt = t - bt[b][0]; if (dt > -.45 && dt < .75) v += bt[b][1](dt); }
      d += (k ? 'L' : 'M') + (x + k / n * w).toFixed(1) + ',' + Sh.clamp(by - v * mv, y + 2, y + h - 2).toFixed(1);
    }
    var TG = S('g', { 'clip-path': 'url(#' + cid + ')' }, G);
    var path = S('path', { d: d, fill: 'none', stroke: o.color || 'var(--ink)', 'stroke-width': o.sw || 1.9, 'stroke-linejoin': 'round' }, TG);
    var dot = S('circle', { r: 3.6, fill: C.red, opacity: 0 }, G);
    if (o.lead) { var lt = T(G, x + 9, y + 18, o.lead, { 'font-size': o.lsize || 13, 'font-weight': 700, class: 'halo' }); }
    var api = { g: G, path: path, x: x, y: y, w: w, h: h, by: by, X: function (s) { return x + s * pps; }, Y: function (v) { return by - v * mv; }, len: null };
    api.sweep = o.sweep || Math.min(5200, sec * 900);
    api.full = function () { cr.setAttribute('width', w); dot.setAttribute('opacity', 0); };
    api.tick = function (ms) {
      var u = ms / api.sweep; if (u >= 1) { api.full(); return; }
      u = Math.max(0, u); cr.setAttribute('width', (w * u).toFixed(1));
      var tt = u * sec, vv = o.base ? o.base(tt) : 0; for (var q = 0; q < bt.length; q++) { var dd = tt - bt[q][0]; if (dd > -.45 && dd < .75) vv += bt[q][1](dd); }
      dot.setAttribute('cx', x + w * u); dot.setAttribute('cy', Sh.clamp(by - vv * mv, y + 4, y + h - 4)); dot.setAttribute('opacity', u > 0 ? 1 : 0);
    };
    // 间期标尺
    api.span = function (t0, t1, label, p) {
      p = p || {}; var c = p.color || C.red, yy = p.y != null ? p.y : y + h - 12, A = S('g', null, G), a = api.X(t0), e = api.X(t1);
      S('path', { d: 'M' + a + ',' + (yy - 5) + 'v10M' + e + ',' + (yy - 5) + 'v10M' + a + ',' + yy + 'H' + e, stroke: c, 'stroke-width': 1.8, fill: 'none' }, A);
      var tx = T(A, p.lx != null ? p.lx : (a + e) / 2, yy + (p.ly || -7), label, { 'font-size': p.size || 12.5, 'text-anchor': p.anchor || 'middle', 'font-weight': 700, class: 'halo' }); tx.style.fill = c; return A;
    };
    // 指向某一点的标注
    api.note = function (t, v, label, p) {
      p = p || {}; var c = p.color || C.red, A = S('g', null, G), px2 = api.X(t), py = api.Y(v), lx = px2 + (p.dx || 0), ly = py + (p.dy || -26);
      S('line', { x1: px2, y1: py, x2: lx, y2: ly + (ly < py ? 4 : -12), stroke: c, 'stroke-width': 1.4 }, A); S('circle', { cx: px2, cy: py, r: 2.6, fill: c }, A);
      var tx = T(A, lx, ly, label, { 'font-size': p.size || 12.5, 'text-anchor': p.anchor || 'middle', 'font-weight': 700, class: 'halo' }); tx.style.fill = c; return A;
    };
    // 阴影带
    api.band = function (t0, t1, c, op) { var r = S('rect', { x: api.X(t0), y: y + 1, width: (t1 - t0) * pps, height: h - 2, fill: c || C.red, 'fill-opacity': op || .13 }, G); G.insertBefore(r, TG); return r; };
    if (o.reveal === false) api.full();
    return api;
  };
  // 规则节律：从 t0 起每隔 rr 秒一次
  M.reg = function (f, rr, sec, t0) { var a = []; for (var t = t0 == null ? .35 : t0; t < sec + .4; t += rr) a.push([t, f]); return a; };
  // 固定随机数
  M.rnd = function (seed) { var s = seed || 7; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };
  M.fwave = function (amp, seed) { var r = M.rnd(seed || 5), a = [], i; for (i = 0; i < 6; i++) a.push([5.2 + r() * 4.2, r() * 6.28, .6 + r() * .7]); return function (t) { var v = 0; a.forEach(function (x) { v += Math.sin(t * 6.283 * x[0] + x[1]) * x[2]; }); return v * (amp || .035); }; };
  M.flutter = function (amp, hz) { return function (t) { var u = (t * (hz || 5)) % 1; return (amp || .2) * (u < .62 ? u / .62 : 1 - (u - .62) / .38) - (amp || .2) * .5; }; };
  M.vf = function (amp, seed) { var r = M.rnd(seed || 11), a = [], i; for (i = 0; i < 7; i++) a.push([3 + r() * 4.5, r() * 6.28, .5 + r()]); return function (t) { var v = 0; a.forEach(function (x) { v += Math.sin(t * 6.283 * x[0] + x[1] + Math.sin(t * 1.7) * .8) * x[2]; }); return v * (amp || .16) * (.72 + .4 * Math.sin(t * 2.3)); }; };
  // 单导联小格（12 导联示意用），画两次心搏
  M.lead = function (g, x, y, w, h, name, f, o) {
    o = o || {}; var s = M.strip(g, { x: x, y: y, w: w, h: h, sec: o.sec || 1.5, mv: o.mv || h * .36, mid: o.mid == null ? .62 : o.mid, beats: M.reg(f, o.rr || .74, o.sec || 1.5, .34), lead: name, reveal: false, sw: o.sw || 1.7, color: o.color, lsize: 12 });
    if (o.hl) { var r = S('rect', { x: x, y: y, width: w, height: h, rx: 8, fill: 'none', stroke: o.hl, 'stroke-width': 2.6 }, s.g); s.hl = r; }
    return s;
  };

  /* ========== 2 肺 ========== */
  // 正位：观察者左侧为病人右肺。局部坐标约 ±92 × −112..90
  var LR = [[-13, -58], [-24, -80], [-42, -84], [-60, -66], [-74, -32], [-83, 12], [-88, 58], [-87, 78], [-66, 66], [-42, 60], [-20, 70], [-14, 46], [-11, 6], [-12, -30]];
  var LL = [[13, -58], [24, -80], [42, -84], [60, -66], [74, -32], [83, 12], [88, 58], [87, 80], [68, 70], [48, 66], [36, 68], [38, 44], [24, 26], [15, 2], [12, -30]];
  // 肺：默认是解剖图；o.fill 为 #2b3438 画成胸片，为 #4b7fa6 画成核素显像。锚点、叶区、病灶接口不变
  var DR = 'M-44,-91 C-34,-92 -25,-85 -21,-73 C-17,-60 -15,-48 -14,-34 C-13,-20 -11,-8 -12,6 C-13,22 -18,34 -18,50 C-18,57 -19,61 -23,62 C-37,59 -52,64 -66,74 C-76,82 -85,91 -89,86 C-95,78 -96,52 -94,24 C-92,-8 -84,-42 -70,-68 C-63,-82 -54,-90 -44,-91 Z';
  var DL = 'M46,-91 C36,-92 27,-85 23,-73 C19,-61 17,-49 15,-36 C13,-24 13,-14 17,-6 C27,2 37,14 39,28 C40,38 33,45 28,53 C26,58 28,62 33,62 C47,59 60,66 72,76 C80,84 88,92 91,87 C96,79 96,50 94,22 C92,-10 85,-44 72,-69 C65,-83 56,-90 46,-91 Z';
  function bronchTree(seeds, dep, sd, spread) {   // 逐级分支：返回每一级的路径
    var R = M.rnd(sd), lv = [];
    (function go(L, d) { L.forEach(function (b) { var a = b[2], n = b[3], x = b[0], y = b[1], x2 = x + Math.cos(a) * n, y2 = y + Math.sin(a) * n, c = (R() - .5) * n * .3; lv[d] = (lv[d] || '') + 'M' + x.toFixed(1) + ',' + y.toFixed(1) + ' Q' + (x + Math.cos(a) * n * .5 - Math.sin(a) * c).toFixed(1) + ',' + (y + Math.sin(a) * n * .5 + Math.cos(a) * c).toFixed(1) + ' ' + x2.toFixed(1) + ',' + y2.toFixed(1); if (d < dep - 1) go([[x2, y2, a - spread * (.6 + R() * .7), n * (.66 + R() * .2)], [x2, y2, a + spread * (.6 + R() * .7), n * (.66 + R() * .2)]], d + 1); }); })(seeds, 0);
    return lv;
  }
  M.lungs = function (g, cx, cy, s, o) {
    o = o || {}; var AT = window.Atlas, mx = AT.mx, DK = AT.DK, W = S('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + s + ')' }, g), B = S('g', null, W), id = 'lg' + (++uid), film = o.fill === '#2b3438', scan = !!o.fill && !film, FL = S('g', { class: 'flat' }, B);
    [['R', DR], ['L', DL]].forEach(function (a) { var c = S('clipPath', { id: id + a[0] }, W); S('path', { d: a[1] }, c); });
    var both = S('clipPath', { id: id + 'B' }, W); S('path', { d: DR + DL }, both);
    var LB = { RUL: ['R', 'M-100,-100H0V-1L-100,-9Z'], RML: ['R', 'M-100,-9L0,-1V80L-38,72L-74,34Z'], RLL: ['R', 'M-100,-9L-74,34L-38,72L-20,100H-100Z'], LUL: ['L', 'M0,-100H100V-6L60,40L30,90H0Z'], LLL: ['L', 'M100,-6L60,40L30,90L30,110H100Z'], R: ['R', 'M-100,-100H0V110H-100Z'], L: ['L', 'M0,-100H100V110H0Z'], RT: ['R', 'M-100,-100H0V-46H-100Z'], LT: ['L', 'M0,-100H100V-46H0Z'], RB: ['R', 'M-100,28H0V110H-100Z'], LB: ['L', 'M0,28H100V110H0Z'] };
    var shade = {}, solid = {}, mid, line, SEG = [[-34, -47, -2.1, 13], [-36, -46, 3.35, 14], [-44, 9, 2.75, 15], [-45, 10, 1.7, 13], [-37, 28, 2.45, 16], [-36, 30, 1.65, 13], [42, -43, -1.05, 13], [43, -42, -.2, 14], [51, 6, .3, 13], [47, 34, .95, 15], [46, 34, .35, 14]];
    if (film) {   // 胸片：越密实越白
      var cp = S('clipPath', { id: id + 'F' }, W); S('rect', { x: -103, y: -108, width: 206, height: 207, rx: 2 }, cp);
      var X = S('g', { 'clip-path': 'url(#' + id + 'F)' }, FL), bg = S('linearGradient', { id: id + 'g', x1: 0, y1: 0, x2: 1, y2: 0 }, X); [[0, '#3c454a'], [.3, '#7d898e'], [.5, '#c3cccf'], [.62, '#a5b0b4'], [1, '#3c454a']].forEach(function (p) { S('stop', { offset: p[0], 'stop-color': p[1] }, bg); });
      S('rect', { x: -103, y: -108, width: 206, height: 207, fill: '#07090b' }, X);
      S('path', { d: 'M-110,-62 C-84,-80 -52,-90 -25,-97 L-19,-112 H19 L25,-97 C52,-90 84,-80 110,-62 V104 H-110 Z', fill: 'url(#' + id + 'g)', filter: AT.blur(3) }, X);
      S('path', { d: DR + DL, fill: '#12171a', filter: AT.blur(1.6) }, X); S('path', { d: DR + DL, fill: '#0b0f12', 'fill-opacity': .55, filter: AT.blur(6), transform: 'translate(0,-6)' }, X);
      var VT = S('g', { 'clip-path': 'url(#' + id + 'B)', fill: 'none', stroke: '#aebabf', 'stroke-linecap': 'round' }, X);
      bronchTree([[-15, -20, -2.2, 21], [-16, -14, 3.1, 20], [-16, -6, 2.4, 22], [-15, 0, 1.9, 24], [17, -24, -1, 21], [18, -18, -.2, 20], [24, -6, .5, 22], [30, 8, 1, 20]], 5, 21, .5).forEach(function (d, i) { S('path', { d: d, 'stroke-width': [3, 2, 1.3, .9, .6][i], 'stroke-opacity': [.34, .3, .26, .22, .18][i] }, VT); });
      shade.R = shade.L = S('g', null, X); mid = S('g', null, X);
      S('path', { d: 'M-12,-104 L-14,-44 C-17,-24 -27,-8 -31,18 C-33,42 -28,60 -16,70 L48,74 C60,68 62,50 53,32 C43,14 29,4 25,-10 C22,-24 28,-34 27,-46 C26,-57 17,-61 13,-68 L12,-104 Z', fill: '#d3dbde', 'fill-opacity': .74, filter: AT.blur(2.6) }, X);
      S('path', { d: 'M0,-108 V-48 M0,-48 L-13,-30 M0,-48 L15,-28', fill: 'none', stroke: '#15191c', 'stroke-width': 7, 'stroke-opacity': .34, filter: AT.blur(1.6) }, X);
      for (var v = 0; v < 13; v++) S('path', { d: 'M-8,' + (-98 + v * 15.5) + ' H8', stroke: '#fff', 'stroke-width': 1.1, 'stroke-opacity': .16, fill: 'none' }, X);
      var RB = S('g', { fill: 'none', 'stroke-linecap': 'round' }, X), rib = '', fr = '';
      for (var r = 0; r < 9; r++) { var ry = -80 + r * 17.5, rx = [62, 80, 92, 99, 102, 104, 105, 105, 104][r]; [-1, 1].forEach(function (k) { rib += 'M' + k * 9 + ',' + (ry + 6) + ' C' + k * rx * .34 + ',' + (ry - 9) + ' ' + k * rx * .82 + ',' + (ry - 6) + ' ' + k * rx + ',' + (ry + 24); if (r > 0 && r < 7) fr += 'M' + k * rx + ',' + (ry + 14) + ' C' + k * rx * .86 + ',' + (ry + 40) + ' ' + k * rx * .55 + ',' + (ry + 52) + ' ' + k * 34 + ',' + (ry + 58); }); }
      S('path', { d: rib, stroke: '#dfe7ea', 'stroke-width': 7.6, 'stroke-opacity': .17 }, RB); S('path', { d: rib, stroke: '#dfe7ea', 'stroke-width': 1, 'stroke-opacity': .25, transform: 'translate(0,3.6)' }, RB); S('path', { d: fr, stroke: '#dfe7ea', 'stroke-width': 7, 'stroke-opacity': .065 }, RB);
      S('path', { d: 'M-104,-74 C-78,-82 -46,-64 -10,-70 M104,-74 C78,-82 46,-64 10,-70', stroke: '#e6edef', 'stroke-width': 7.5, 'stroke-opacity': .24 }, RB);
    } else {
      var LC = scan ? o.fill : (o.fill || 'var(--lungf)');
      [['R', DR], ['L', DL]].forEach(function (a) { var q = solid[a[0]] = AT.solid(FL, a[1], LC, { ao: scan ? 14 : 24, aoo: .55, rim: scan ? 1.6 : 3, sw: 1.1, edge: scan ? o.edge : null }); shade[a[0]] = S('g', null); q.insertBefore(shade[a[0]], q.body.nextSibling); });
      mid = S('g', null, W);
      var TX = S('g', { 'clip-path': 'url(#' + id + 'B)' }, FL), Rn = M.rnd(17), i;
      if (scan) for (i = 0; i < 260; i++) S('circle', { cx: ((Rn() - .5) * 196).toFixed(1), cy: (-92 + Rn() * 184).toFixed(1), r: (1 + Rn() * 1.8).toFixed(1), fill: '#d9f0ff', 'fill-opacity': (.05 + Rn() * .16).toFixed(2) }, TX);
      else {
        // 小叶纹理：很淡的多边形网
        var hx = ''; for (var yy = -96, k = 0; yy < 98; yy += 10.4, k++) for (var xx = -100 + (k % 2) * 6; xx < 100; xx += 12) { var jx = (Rn() - .5) * 3.4, jy = (Rn() - .5) * 3; hx += 'M' + (xx + jx).toFixed(1) + ',' + (yy + jy).toFixed(1) + ' l6,3.4 l0,7 M' + (xx + 6 + jx).toFixed(1) + ',' + (yy + 3.4 + jy).toFixed(1) + ' l6,-3.4'; }
        S('path', { d: hx, fill: 'none', stroke: mx('var(--lungf)', 40, DK), 'stroke-width': .7, 'stroke-opacity': .2, 'stroke-linejoin': 'round' }, TX);
        if (o.fissure !== false) {   // 叶间裂：一道暗沟，下缘一线亮
          line = S('g', { 'clip-path': 'url(#' + id + 'B)' }, FL); var fd = 'M-98,-8 C-72,-10 -40,1 -10,-1 M-98,-6 C-90,12 -79,31 -64,48 C-54,60 -45,67 -36,74 M98,-4 C86,14 73,28 62,41 C51,54 41,61 30,66';
          AT.line(line, fd, mx('var(--lungf)', 24, DK), 4, .28).setAttribute('filter', AT.blur(1.6)); AT.line(line, fd, mx('var(--lungf)', 34, DK), 1.3, .85); AT.line(line, fd, mx('var(--lungf)', 40, '#fff'), .9, .5).setAttribute('transform', 'translate(.6,1.4)');
        }
        // 肺血管与支气管树
        var VG = S('g', { 'clip-path': 'url(#' + id + 'B)', fill: 'none', 'stroke-linecap': 'round' }, FL);
        [[3, 'var(--vein)', 3], [8, 'var(--blood)', -3]].forEach(function (c) { bronchTree([[-15, -26 + c[2], -2.25, 20], [-16, -18 + c[2], 3.05, 19], [-15, -8 + c[2], 2.35, 21], [-14, 0 + c[2], 1.85, 22], [17, -28 + c[2], -.95, 20], [18, -20 + c[2], -.1, 19], [24, -8 + c[2], .55, 21], [32, 6 + c[2], 1.05, 18]], 4, c[0], .55).forEach(function (d, i) { S('path', { d: d, stroke: c[1], 'stroke-width': [2.4, 1.6, 1, .65][i], 'stroke-opacity': [.42, .36, .3, .24][i] }, VG); }); });
        var CT = 'var(--cart)', TW = S('g', { class: 'flat' }, W), lv = bronchTree(SEG, 4, 5, .52);
        [3, 2, 1, 0].forEach(function (i) { var w = [2.7, 1.9, 1.3, .9][i], C2 = S('g', { 'clip-path': 'url(#' + id + 'B)' }, TW); AT.line(C2, lv[i], mx(CT, 42, DK), w + 1, [.75, .65, .55, .45][i]); AT.line(C2, lv[i], CT, w, [.95, .85, .75, .65][i]); });
        AT.tube(TW, 'M-15,-31 C-22,-38 -28,-43 -35,-47', 4.6, CT); AT.tube(TW, 'M-25,-16 C-32,-8 -38,0 -44,9', 4.4, CT); AT.tube(TW, 'M-25,-16 C-29,-2 -33,14 -37,29', 4.4, CT); AT.tube(TW, 'M21,-21 C28,-29 35,-37 42,-43', 4.6, CT); AT.tube(TW, 'M28,-10 C36,-6 44,0 51,6', 4, CT); AT.tube(TW, 'M29,-9 C36,4 42,19 47,34', 4.4, CT);
        AT.tube(TW, 'M0,-50 C-5,-38 -15,-28 -26,-15', 8, CT); AT.tube(TW, 'M0,-50 C6,-36 17,-22 30,-8', 7.2, CT); AT.tube(TW, 'M0,-113 V-46', 11.5, CT, { ends: [1, 0] });
        var rg = ''; for (i = 0; i < 10; i++) rg += 'M-5.2,' + (-107 + i * 6) + ' Q0,' + (-103.6 + i * 6) + ' 5.2,' + (-107 + i * 6);
        AT.line(TW, rg, mx(CT, 40, DK), 1.2, .5).setAttribute('transform', 'translate(0,1.9)'); AT.line(TW, rg, mx(CT, 45, '#fff'), 2.2, .6);
        AT.line(TW, 'M-8.6,-33 l5,3.4 M-13,-28.600 l5,3.6 M-17.600,-23.400 l5,3.6 M9,-33.400 l-4.600,3.8 M14,-28 l-4.600,3.8 M19,-22 l-4.600,3.8'.replace(/(\.\d)00/g, '$1'), mx(CT, 45, '#fff'), 1.5, .5);
      }
    }
    var over = S('g', film ? { 'clip-path': 'url(#' + id + 'F)' } : null, W);
    var PT = { trachea: [0, -84], carina: [0, -44], RUL: [-46, -48], RML: [-36, 30], RLL: [-66, 46], LUL: [46, -40], LLL: [66, 46], RT: [-42, -70], LT: [42, -70], Rhil: [-24, -18], Lhil: [28, -10], Rcpa: [-80, 70], Lcpa: [80, 72], Rbase: [-52, 58], Lbase: [58, 62], heart: [14, 38], Rlat: [-82, 12], Llat: [82, 12] };
    var api = { g: W, body: B, over: over, clipR: 'url(#' + id + 'R)', clipL: 'url(#' + id + 'L)' };
    api.at = function (n) { var a = PT[n] || n; return [cx + a[0] * s, cy + a[1] * s]; };
    api.lobe = function (n, c, op) { return S('path', { d: LB[n][1], fill: c || C.red, 'fill-opacity': op == null ? .55 : op, 'clip-path': 'url(#' + id + LB[n][0] + ')', filter: film ? AT.blur(1) : null }, shade[LB[n][0]]); };
    // 结节、空洞、斑片：在局部坐标画
    api.spot = function (n, kind, p) {
      p = p || {}; var a = PT[n] || n, x = a[0] + (p.dx || 0), y = a[1] + (p.dy || 0), r = p.r || 9, G2 = S('g', { class: 'flat' }, over), c = p.color || C.red, R = M.rnd(p.seed || 9), i;
      function blob(k, sd) { var q = M.rnd(sd), pts = []; for (var j = 0; j < 11; j++) { var an = j / 11 * 6.283, rr = r * k * (.9 + q() * .22); pts.push([x + Math.cos(an) * rr, y + Math.sin(an) * rr]); } return Sh.smooth(pts, true, .9); }
      if (kind === 'node') S('path', { d: blob(1, 4 + Math.round(x + 200)), fill: AT.grad(c), 'fill-opacity': Math.max(.86, p.op || 0), stroke: mx(c, 50, DK), 'stroke-width': .9, style: 'filter:' + AT.inner(5) }, G2);
      else if (kind === 'cav') { S('path', { d: blob(1.04, 3), fill: AT.grad(c), 'fill-opacity': .9, stroke: mx(c, 50, DK), 'stroke-width': .9, style: 'filter:' + AT.inner(5) }, G2); S('path', { d: blob(.6, 6), fill: film ? '#0a0d0f' : mx(c, 26, DK), stroke: mx(c, 60, DK), 'stroke-width': .8 }, G2); if (p.fluid) S('path', { d: 'M' + (x - r * .56) + ',' + (y + 1) + 'H' + (x + r * .56) + 'A' + r * .57 + ',' + r * .57 + ' 0 0 1 ' + (x - r * .56) + ',' + (y + 1) + 'Z', fill: C.amber, 'fill-opacity': .95 }, G2); }
      else if (kind === 'patch') for (i = 0; i < (p.n || 9); i++) S('circle', { cx: x + (R() - .5) * r * 2.4, cy: y + (R() - .5) * r * 2.4, r: 2.4 + R() * 3.8, fill: c, 'fill-opacity': .5, filter: AT.blur(.8) }, G2);
      else if (kind === 'miliary') { ['R', 'L'].forEach(function (sd) { var MG = S('g', { 'clip-path': 'url(#' + id + sd + ')' }, G2), sg = sd === 'R' ? -1 : 1; for (i = 0; i < 90; i++) S('circle', { cx: sg * (10 + R() * 80), cy: -84 + R() * 162, r: 1.35, fill: c, 'fill-opacity': .88 }, MG); }); }
      return G2;
    };
    // 胸腔积液：side 'R'|'L'，lv 液面高度（局部 y）；外高内低的弧形液面
    api.fluid = function (side, lv, c) {
      var sg = side === 'R' ? -1 : 1, d = 'M' + sg * 100 + ',' + (lv - 34) + 'Q' + sg * 70 + ',' + (lv + 8) + ' ' + sg * 8 + ',' + (lv + 10) + 'V110H' + sg * 100 + 'Z';
      return S('path', { d: d, fill: c || C.blue, 'fill-opacity': film ? .8 : .62, 'clip-path': 'url(#' + id + side + ')', filter: film ? AT.blur(1.4) : null }, film ? mid : over);
    };
    // 气胸：肺向肺门压缩 k=0..1，返回可更新的对象
    api.ptx = function (side) {
      var sg = side === 'R' ? -1 : 1, hx = sg * 22, hy = -10, D = side === 'R' ? DR : DL, G2 = S('g', { class: 'flat' }, mid);
      var air = S('path', { d: D, fill: film ? '#050708' : 'var(--cavity)', stroke: film ? 'none' : mx('var(--lungf)', 55, DK), 'stroke-width': 1.4 }, G2), lung = S('path', { d: D, fill: film ? '#59666c' : AT.grad(mx('var(--lungf)', 86, DK)), stroke: film ? '#eef3f5' : mx('var(--lungf)', 45, DK), 'stroke-width': film ? 1.8 : 1.4, style: 'filter:' + AT.inner(9) }, G2);
      return { g: G2, air: air, lung: lung, set: function (k) { var z = 1 - .62 * k; lung.setAttribute('transform', 'translate(' + hx * (1 - z) + ',' + hy * (1 - z) + ') scale(' + z + ')'); } };
    };
    api.breathe = function (t, p) { var k = 1 + .028 * Math.sin(t / (p || 3400) * 6.283); B.setAttribute('transform', 'scale(' + (1 + (k - 1) * .7).toFixed(4) + ',' + k.toFixed(4) + ')'); };
    return api;
  };

  /* ========== 3 心脏四腔图 ========== */
  // o: {lvw 左室壁厚, sept 室间隔厚, lva 左室半宽, lvl 左室长, rva 右室半宽, la 左房比例, ra 右房比例, ef}
  M.heart4 = function (g, cx, cy, s, o) {
    o = Object.assign({ lvw: 13, sept: 12, lva: 27, lvl: 92, rvw: 6, rva: 21, la: 1, ra: 1, ef: .32 }, o || {});
    var AT = window.Atlas, MU = 'var(--musc)', VE = 'var(--h-ven)', AR = 'var(--h-art)', IV = '#efe2cf', DK = AT.DK, mx = AT.mx;
    var W = S('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + s + ')' }, g), under = S('g', null, W), B = S('g', { class: 'flat' }, W);
    var n = function (v) { return (+v).toFixed(1); };
    var svc = AT.tube(B, 'M0,-30 L0,46', 12, 'var(--vein)', { ends: [1, 0] }), pv = [AT.tube(B, 'M92,-36 C82,-34 74,-32 60,-30', 7.5, 'var(--blood)', { ends: [1, 0] }), AT.tube(B, 'M91,-17 C82,-17 74,-18 60,-19', 7.5, 'var(--blood)', { ends: [1, 0] })];
    var br = [AT.tube(B, 'M11,-92 L15,-78', 5.5, 'var(--blood)', { ends: [1, 0] }), AT.tube(B, 'M25,-95 L26,-82', 5, 'var(--blood)', { ends: [1, 0] }), AT.tube(B, 'M40,-94 L38,-80', 5, 'var(--blood)', { ends: [1, 0] })];
    var ao = AT.tube(B, 'M13,-20 C7,-74 29,-92 67,-78', 17, 'var(--blood)', { ends: [0, 1] }), pa = AT.tube(B, 'M-2,0 C-4,-44 4,-62 44,-60', 13, 'var(--vein)');
    function wall(d) { return AT.solid(B, d, MU, { ao: 8, rim: 1.8, edge: mx(MU, 48, DK), sw: .9 }); }
    function cav(d, c) { return AT.solid(B, d, c, { ao: 11, aoo: .6, rim: 1.2, edge: mx(MU, 45, DK), sw: .8 }); }
    var D0 = 'M0,0 L1,1 L0,1 Z', raW = wall(D0), laW = wall(D0), raC = cav(D0, VE), laC = cav(D0, AR), vO = AT.solid(B, D0, MU, { ao: 17, rim: 2.4, edge: mx(MU, 46, DK), sw: 1 }), rvC = cav(D0, VE), lvC = cav(D0, AR);
    function ln(c, w, op) { return AT.line(B, D0, c, w, op); }
    var trab = ln(mx(MU, 78, DK), 2.6, .55), pap = S('path', { d: D0, fill: 'var(--musc)', stroke: mx(MU, 46, DK), 'stroke-width': .7, 'stroke-linejoin': 'round' }, B), cho = ln(IV, .6, .75);
    var lf = S('path', { d: D0, fill: IV, stroke: mx(IV, 48, DK), 'stroke-width': .6, 'stroke-linejoin': 'round' }, B);
    var over = S('g', null, W), P = Object.assign({}, o), api = { g: W, over: over, under: under, p: P };
    function atr(m, z, k, pad) { var q = z + pad / 30; return 'M' + n(m - 26 * q * k) + ',' + (3 + pad * .4) + ' C' + n(m - 35 * q) + ',' + n(-14 * q) + ' ' + n(m - 33 * q) + ',' + n(-45 * q) + ' ' + n(m - 7 * q) + ',' + n(-48 * q) + ' C' + n(m + 17 * q) + ',' + n(-51 * q) + ' ' + n(m + 35 * q) + ',' + n(-31 * q) + ' ' + n(m + 27 * q * k) + ',' + (3 + pad * .4) + ' Z'; }
    function vent(x0, x1, top, L, ap) { var h = Math.min(11, (x1 - x0) * .3); return 'M' + n(x0) + ',' + top + ' C' + n(x0 - 1) + ',' + n(top + L * .5) + ' ' + n(ap - h - 2) + ',' + n(top + L * .97) + ' ' + n(ap) + ',' + n(top + L) + ' C' + n(ap + h + 2) + ',' + n(top + L * .97) + ' ' + n(x1 + 1.5) + ',' + n(top + L * .5) + ' ' + n(x1) + ',' + top + ' Z'; }
    function leaf(x0, x1, tx, ty) { var m = (x0 + tx) / 2; return 'M' + n(x0) + ',2.5 C' + n(m) + ',3 ' + n(tx) + ',' + n(ty * .5) + ' ' + n(tx) + ',' + n(ty) + ' C' + n(tx - (tx - x0) * .2) + ',' + n(ty * .72) + ' ' + n(m) + ',' + n(ty * .5 + 2) + ' ' + n(x0) + ',7 Z'; }
    // k: 0 舒张末 → 1 收缩末；va: 房室瓣开放 0..1
    api.set = function (k, va) {
      var q = P, lx0 = 6, a = q.lva * (1 - q.ef * k * .75), L = q.lvl * (1 - q.ef * k * .3), w = q.lvw * (1 + .28 * q.ef / .32 * k), sp = q.sept * (1 + .2 * k), mid = lx0 + q.lva;
      var rx1 = mid - a - sp, rx0 = rx1 - 2 * q.rva * (1 - .24 * k), rl = q.lvl * .82 * (1 - .06 * k) * Math.min(1.15, .82 + q.rva / 90), rm = (rx0 + rx1) / 2, lm = mid + 4, la = q.la * (1 + .05 * k), ra = q.ra * (1 + .05 * k);
      lvC.set(vent(mid - a, mid + a, 6, L + 2, mid - 2));
      rvC.set('M' + n(rx0) + ',6 C' + n(rx0 - 2) + ',' + n(8 + rl * .5) + ' ' + n(rx1 - 12) + ',' + n(8 + rl * .9) + ' ' + n(rx1 + 5) + ',' + n(7 + rl) + ' C' + n(rx1 + 5) + ',' + n(8 + rl * .72) + ' ' + n(rx1) + ',' + n(8 + rl * .4) + ' ' + n(rx1) + ',6 Z');
      var ox = rx0 - q.rvw - 1.5, rr = mid + a + w + 1.5, by = 8 + L + w + 2;
      vO.set('M' + n(ox) + ',1 C' + n(ox - 3) + ',' + n(8 + rl * .56) + ' ' + n(rx1 - 14 - q.rvw * .6) + ',' + n(11 + rl * .98) + ' ' + n(rx1 + 6) + ',' + n(12 + rl + q.rvw * .6) + ' C' + n(mid - a * .5 - 8) + ',' + n(by - 3) + ' ' + n(mid - 14) + ',' + n(by) + ' ' + n(mid - 2) + ',' + n(by) + ' C' + n(mid + a * .45 + w) + ',' + n(by) + ' ' + n(rr + 2.5) + ',' + n(4 + L * .62) + ' ' + n(rr) + ',1 C' + n(mid + 10) + ',5 ' + n(rx1) + ',5 ' + n(ox) + ',1 Z');
      laW.set(atr(lm, la, 1, 3.4)); laC.set(atr(lm, la, .97, 0)); raW.set(atr(rm, ra, 1, 3.4)); raC.set(atr(rm, ra, .97, 0));
      var rt = n(rm - 11 * ra), pr = lm + 26 * la; svc.setAttribute('transform', 'translate(' + rt + ',' + n(-46 * ra) + ')');
      pv.forEach(function (t, i) { t.setAttribute('transform', 'translate(' + n(pr - 63) + ',' + n(-(la - 1) * 24) + ')'); });
      ao.setAttribute('transform', 'translate(' + n(mid - 33) + ',0)'); br.forEach(function (t) { t.setAttribute('transform', 'translate(' + n(mid - 33) + ',0)'); }); pa.setAttribute('transform', 'translate(' + n(rx1 + 6) + ',0)');
      var op = va == null ? (k > .12 ? 0 : 1) : va, ty = 12 + 13 * op, m0 = mid - q.lva * .88, m1 = mid + q.lva * .88, mt = 1.2 + q.lva * .52 * op, t0 = rm - q.rva * .88, t1 = rm + q.rva * .88, tt = 1.2 + q.rva * .52 * op;
      lf.setAttribute('d', leaf(m0, 0, mid - mt, ty) + leaf(m1, 0, mid + mt, ty) + leaf(t0, 0, rm - tt, ty - 1) + leaf(t1, 0, rm + tt, ty - 1));
      // 乳头肌与腱索
      var py = 8 + L * .56, ry = 8 + rl * .54, px = a * .5, qx = q.rva * .42;
      pap.setAttribute('d', [[mid - px, py, -1, L * .27, a], [mid + px, py, 1, L * .27, a], [rm - qx, ry, -1, rl * .2, q.rva], [rm + qx, ry + 3, 1, rl * .22, q.rva]].map(function (p) { var b = Math.max(2.6, p[4] * .16); return 'M' + n(p[0]) + ',' + n(p[1]) + ' C' + n(p[0] + p[2] * b) + ',' + n(p[1] + p[3] * .3) + ' ' + n(p[0] + p[2] * b * 1.6) + ',' + n(p[1] + p[3] * .7) + ' ' + n(p[0] + p[2] * b * 1.1) + ',' + n(p[1] + p[3]) + ' L' + n(p[0] - p[2] * b * .8) + ',' + n(p[1] + p[3] * 1.05) + ' C' + n(p[0] - p[2] * b) + ',' + n(p[1] + p[3] * .6) + ' ' + n(p[0] - p[2] * b * .7) + ',' + n(p[1] + p[3] * .25) + ' ' + n(p[0]) + ',' + n(p[1]) + ' Z'; }).join(''));
      cho.setAttribute('d', [[mid - px, py, mid - mt, ty], [mid - px, py, (m0 + mid - mt) / 2, ty * .62], [mid + px, py, mid + mt, ty], [mid + px, py, (m1 + mid + mt) / 2, ty * .62], [rm - qx, ry, rm - tt, ty - 1], [rm - qx, ry, (t0 + rm - tt) / 2, ty * .6], [rm + qx, ry + 3, rm + tt, ty - 1], [rm + qx, ry + 3, (t1 + rm + tt) / 2, ty * .6]].map(function (c) { return 'M' + n(c[0]) + ',' + n(c[1]) + ' L' + n(c[2]) + ',' + n(c[3]); }).join(''));
      trab.setAttribute('d', 'M' + n(rx0 + 5) + ',' + n(8 + rl * .62) + ' q5,1 8,6 M' + n(rx1 - 8) + ',' + n(8 + rl * .84) + ' q3,-4 7,-3 M' + n(mid - a * .5) + ',' + n(8 + L * .88) + ' q5,-3 9,1 M' + n(mid + a * .42) + ',' + n(8 + L * .84) + ' q-4,-2 -7,3');
      api.pos = { LV: [mid, 8 + L * .45], RV: [(rx0 + rx1) / 2, 34], LA: [lm, -20 * la], RA: [rm, -20 * ra], S: [mid - a - sp / 2, 8 + L * .4], free: [mid + a + w / 2, 8 + L * .4], MV: [mid, 8], TV: [rm, 8], AO: [mid + 30, -80], apex: [mid - 2, 12 + L + w], left: rx0 - q.rvw, right: mid + a + w };
    };
    api.at = function (n2) { var a = api.pos[n2] || n2; return [cx + a[0] * s, cy + a[1] * s]; };
    api.beat = function (t, rr) { var u = (t % (rr || 900)) / (rr || 900), k = u < .32 ? Math.sin(u / .32 * Math.PI / 2) : u < .5 ? Math.cos((u - .32) / .18 * Math.PI / 2) : 0; api.set(k, u < .4 ? 0 : 1); return u; };
    api.label = function (n2, s2, p) { p = p || {}; var a = api.pos[n2]; var t = T(over, a[0] + (p.dx || 0), a[1] + (p.dy || 4), s2, { 'font-size': (p.size || 12) / s, 'text-anchor': 'middle', 'font-weight': 700, class: 'onfig' }); if (p.color) t.style.fill = p.color; return t; };
    api.set(0, 1);
    return api;
  };

  /* ========== 4 左心长轴：左房 — 二尖瓣 — 左室 — 主动脉瓣 — 主动脉 ========== */
  // o: {lvw, lva, lvl, la, mo 二尖瓣开口 0..1, ao 主动脉瓣开口 0..1, mr, ar 反流 0..1}
  M.left = function (g, cx, cy, s, o) {
    o = Object.assign({ lvw: 12, lva: 40, lvl: 112, la: 1, mo: 1, ao: 1, mr: 0, ar: 0, ef: .34, n: 9 }, o || {});
    var AT = window.Atlas, MU = 'var(--musc)', AR = 'var(--h-art)', IV = '#efe2cf', DK = AT.DK, mx = AT.mx, n = function (v) { return (+v).toFixed(1); }, D0 = 'M0,0 L1,1 L0,1 Z';
    var W = S('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + s + ')' }, g), B = S('g', { class: 'flat' }, W);
    AT.tube(B, 'M104,-52 C94,-50 86,-47 72,-44', 10, 'var(--blood)', { ends: [1, 0] }); AT.tube(B, 'M104,-28 C94,-28 86,-29 72,-31', 10, 'var(--blood)', { ends: [1, 0] });
    var laW = AT.solid(B, D0, MU, { ao: 9, rim: 2, edge: mx(MU, 48, DK), sw: .9 }), aoW = AT.solid(B, D0, 'var(--blood)', { ao: 10, rim: 2.2, sw: .9 }), vO = AT.solid(B, D0, MU, { ao: 20, rim: 2.8, edge: mx(MU, 46, DK), sw: 1 });
    // 三个腔合成一整块再上内影，开口处不留接缝
    var lum = S('path', { d: D0, fill: AT.grad(AR), stroke: mx(MU, 45, DK), 'stroke-width': .9, style: 'filter:' + AT.inner(8) }, B);
    var trab = AT.line(B, D0, mx(MU, 78, DK), 3, .55), pap = S('path', { d: D0, fill: MU, stroke: mx(MU, 46, DK), 'stroke-width': .8, 'stroke-linejoin': 'round' }, B), cho = AT.line(B, D0, IV, .7, .8);
    var lf = S('path', { d: D0, fill: IV, stroke: mx(IV, 48, DK), 'stroke-width': .7, 'stroke-linejoin': 'round' }, B), DG = S('g', null, W), over = S('g', null, W), dots = [], i, q = o;
    for (i = 0; i < o.n; i++) dots.push(S('circle', { r: 3, fill: C.red, stroke: 'var(--halo)', 'stroke-width': .7, 'stroke-opacity': .7, opacity: 0 }, DG));
    var rg = []; for (i = 0; i < 7; i++) rg.push(S('circle', { r: 2.8, fill: C.purple, stroke: 'var(--halo)', 'stroke-width': .7, 'stroke-opacity': .7, opacity: 0 }, DG));
    var MX = 24, AX = -22, api = { g: W, over: over, p: q };
    function leaf(x0, tx, ty, up) { var y0 = up ? -1 : 1, m = (x0 + tx) / 2; return 'M' + n(x0) + ',' + (y0 - 1) + ' C' + n(m) + ',' + y0 + ' ' + n(tx) + ',' + n(ty * .5) + ' ' + n(tx) + ',' + n(ty) + ' C' + n(tx - (tx - x0) * .25) + ',' + n(ty * .7) + ' ' + n(m) + ',' + n(ty * .45 + (up ? -2 : 2.5)) + ' ' + n(x0) + ',' + (y0 + (up ? -4 : 4)) + ' Z'; }
    api.set = function (k, dia) {
      var a = q.lva * (1 - q.ef * k * .7), L = q.lvl * (1 - q.ef * k * .28), w = q.lvw * (1 + .3 * k), z = q.la * (1 + .06 * k);
      function v(x, l, top) { return 'M' + n(-x) + ',' + top + ' C' + n(-x - 1) + ',' + n(l * .6) + ' ' + n(-x * .46) + ',' + n(l) + ' 0,' + n(l) + ' C' + n(x * .46) + ',' + n(l) + ' ' + n(x + 1) + ',' + n(l * .6) + ' ' + n(x) + ',' + top + ' Z'; }
      function la(p) { return 'M' + (MX - 17 - p) + ',-2 C' + n(MX - 26 * z - p) + ',' + n(-32 * z) + ' ' + n(MX - 10 - p) + ',' + n(-64 * z - p) + ' ' + n(MX + 24 * z) + ',' + n(-63 * z - p) + ' C' + n(MX + 62 * z + p) + ',' + n(-60 * z - p) + ' ' + n(MX + 54 * z + p) + ',-10 ' + (MX + 17 + p) + ',-2 Z'; }
      function aor(p) { return 'M' + (AX - 13 - p) + ',-2 C' + (AX - 25 - p) + ',-14 ' + (AX - 24 - p) + ',-32 ' + (AX - 15 - p) + ',-42 C' + (AX - 15 - p) + ',-62 ' + (AX - 17 - p) + ',-86 ' + (AX - 18 - p) + ',-112 L' + (AX + 14 + p) + ',-112 C' + (AX + 13 + p) + ',-86 ' + (AX + 13 + p) + ',-62 ' + (AX + 14 + p) + ',-42 C' + (AX + 22 + p) + ',-32 ' + (AX + 22 + p) + ',-14 ' + (AX + 13 + p) + ',-2 Z'; }
      vO.set(v(a + w, L + w, -3)); laW.set(la(4.2)); aoW.set(aor(4));
      lum.setAttribute('d', v(a, L, 4) + la(0) + aor(0) + 'M' + (AX - 13) + ',8 V-8 H' + (AX + 13) + ' V8 Z M' + (MX - 15) + ',8 V-8 H' + (MX + 15) + ' V8 Z');
      var mo = dia ? q.mo : 0, ao = dia ? 0 : q.ao * Math.min(1, k * 3 + .2), mt = 1 + 11 * mo, my = 7 + 20 * Math.max(mo, .3), at = 1 + 11 * ao, ay = -(6 + 17 * Math.max(ao, .28));
      lf.setAttribute('d', leaf(MX - 15.5, MX - mt, my) + leaf(MX + 15.5, MX + mt, my) + leaf(AX - 13.5, AX - at, ay, 1) + leaf(AX + 13.5, AX + at, ay, 1));
      var py = L * .62, p0 = -a * .3, p1 = a * .56;
      pap.setAttribute('d', [[p0, py, -1], [p1, py, 1]].map(function (p) { return 'M' + n(p[0]) + ',' + n(p[1]) + ' C' + n(p[0] + p[2] * 6) + ',' + n(p[1] + 9) + ' ' + n(p[0] + p[2] * 9) + ',' + n(p[1] + 18) + ' ' + n(p[0] + p[2] * 5) + ',' + n(p[1] + L * .24) + ' L' + n(p[0] - p[2] * 5) + ',' + n(p[1] + L * .25) + ' C' + n(p[0] - p[2] * 6) + ',' + n(p[1] + 14) + ' ' + n(p[0] - p[2] * 4) + ',' + n(p[1] + 6) + ' ' + n(p[0]) + ',' + n(p[1]) + ' Z'; }).join(''));
      cho.setAttribute('d', [[p0, py, MX - mt, my], [p0, py, MX - 8 - mt * .4, my * .62], [p1, py, MX + mt, my], [p1, py, MX + 8 + mt * .4, my * .62]].map(function (c) { return 'M' + n(c[0]) + ',' + n(c[1]) + ' L' + n(c[2]) + ',' + n(c[3]); }).join(''));
      trab.setAttribute('d', 'M' + n(-a + 3) + ',' + n(L * .5) + ' q7,1 11,8 M' + n(a - 3) + ',' + n(L * .44) + ' q-6,2 -9,8 M' + n(-a * .3) + ',' + n(L * .93) + ' q7,-5 13,0');
      api.L = L; api.a = a; api.w = w;
    };
    // 每拍：0–.36 收缩，.36–1 舒张
    api.beat = function (t, rr) {
      rr = rr || 1100; var u = (t % rr) / rr, sys = u < .36, k = sys ? Math.sin(u / .36 * Math.PI / 2) : u < .56 ? Math.cos((u - .36) / .2 * Math.PI / 2) : 0; api.set(k, !sys);
      dots.forEach(function (d, i2) {
        var f = i2 / dots.length, p, x, y;
        if (sys) { p = u / .36 * 1.15 - f * .55; if (p < 0 || p > 1) { d.setAttribute('opacity', 0); return; } var tq = q.ao < .5 ? .3 : 1; y = 46 - p * 150; x = AX + Math.sin(f * 12) * (y < -6 ? 9 * (q.ao < .5 && y > -52 ? .35 + (-y / 52) * .6 : 1) : 9 * tq + Math.max(0, y) * .25); d.setAttribute('fill', C.red); }
        else { p = (u - .38) / .5 - f * .5; if (p < 0 || p > 1) { d.setAttribute('opacity', 0); return; } y = -44 + p * 118; x = MX + Math.sin(f * 11) * (Math.abs(y) < 22 ? 3 + 8 * q.mo : 12) - Math.max(0, y) * .24; d.setAttribute('fill', C.red); }
        d.setAttribute('cx', x.toFixed(1)); d.setAttribute('cy', y.toFixed(1)); d.setAttribute('opacity', .9);
      });
      rg.forEach(function (d, i2) {
        var on = sys ? q.mr : q.ar, f = i2 / rg.length, p = sys ? u / .36 * 1.2 - f * .6 : (u - .38) / .5 - f * .5, x, y;
        if (!on || p < 0 || p > 1) { d.setAttribute('opacity', 0); return; }
        if (sys) { y = 14 - p * 62; x = MX + Math.sin(f * 14) * (2 + p * 14) + p * 6; } else { y = -24 + p * 82; x = AX + Math.sin(f * 14) * (2 + p * 14) + p * 8; }
        d.setAttribute('cx', x.toFixed(1)); d.setAttribute('cy', y.toFixed(1)); d.setAttribute('opacity', .95);
      });
      return u;
    };
    api.at = function (n) { var a = { LA: [MX + 18, -34], LV: [0, 52], AO: [AX, -74], MV: [MX, 6], AV: [AX, -8], wall: [q.lva + q.lvw / 2, 40], apex: [0, q.lvl + q.lvw] }[n] || n; return [cx + a[0] * s, cy + a[1] * s]; };
    api.set(0, true); return api;
  };

  /* ========== 5 心音图 ========== */
  // o: {x,y,w,h,cyc 周期数,mur:[{k:'diamond|holo|decres|rumble|late|cont', c, label}], ex:[{k:'OS|S3|S4|click|ES|knock', label}], s1, s2 振幅}
  M.pcg = function (g, o) {
    var G = S('g', null, g), x = o.x, y = o.y, w = o.w, h = o.h, n = o.cyc || 2, cw = w / n, mid = y + h * .5, amp = h * .4, SY = .36, r = M.rnd(3);
    S('rect', { x: x, y: y, width: w, height: h, rx: 8, fill: 'var(--pan2)', stroke: 'var(--line)' }, G);
    for (var c = 0; c < n; c++) { S('rect', { x: x + c * cw, y: y + 1, width: cw * SY, height: h - 2, fill: C.red, 'fill-opacity': .07 }, G); if (o.phase !== false) T(G, x + c * cw + cw * SY / 2, y + 14, '收缩期', { 'font-size': 11, 'text-anchor': 'middle', class: 't-mut' }); if (o.phase !== false) T(G, x + c * cw + cw * (SY + 1) / 2, y + 14, '舒张期', { 'font-size': 11, 'text-anchor': 'middle', class: 't-mut' }); }
    S('line', { x1: x, x2: x + w, y1: mid, y2: mid, stroke: 'var(--mut)', 'stroke-width': 1 }, G);
    var id = 'pcg' + (++uid), cl = S('clipPath', { id: id }, G), cr = S('rect', { x: x, y: y, width: 0, height: h }, cl), D = S('g', { 'clip-path': 'url(#' + id + ')' }, G);
    function burst(px, a, c2, wd) { var d = ''; for (var i = -4; i <= 4; i++) { var v = a * Math.exp(-i * i / 7) * (i % 2 ? -1 : 1) * amp; d += (d ? 'L' : 'M') + (px + i * (wd || 1.5)).toFixed(1) + ',' + (mid - v).toFixed(1); } S('path', { d: d, fill: 'none', stroke: c2 || 'var(--ink)', 'stroke-width': 2 }, D); }
    var ENV = { diamond: [.04, .32, function (u) { return Math.sin(u * Math.PI); }], holo: [.02, .36, function () { return .72; }], late: [.2, .35, function (u) { return .35 + .5 * u; }], decres: [.38, .84, function (u) { return .85 * (1 - u); }], rumble: [.48, .985, function (u) { return u < .72 ? .62 * (1 - u * .72) : .3 + (u - .72) * 2.1; }], cont: [.02, .98, function (u) { return u < .36 ? .3 + u * 1.5 : .84 * (1 - (u - .36) * .9); }], es: [.05, .2, function (u) { return Math.sin(u * Math.PI) * .55; }] };
    for (c = 0; c < n; c++) {
      var x0 = x + c * cw;
      (o.mur || []).forEach(function (m) { var e = ENV[m.k], a = x0 + e[0] * cw, b = x0 + e[1] * cw, d = '', st = 2.3; for (var px = a; px < b; px += st) { var v = e[2]((px - a) / (b - a)) * amp * (.82 + r() * .3); d += 'M' + px.toFixed(1) + ',' + (mid - v).toFixed(1) + 'V' + (mid + v).toFixed(1); } S('path', { d: d, stroke: m.c || C.red, 'stroke-width': 1.3 }, D); });
      burst(x0 + 3 + cw * .01, o.s1 == null ? .9 : o.s1); burst(x0 + cw * SY, o.s2 == null ? .75 : o.s2);
      (o.ex || []).forEach(function (e) { var ps = { OS: .45, S3: .52, S4: .93, click: .2, ES: .06, knock: .47 }[e.k]; burst(x0 + ps * cw, .5, e.c || C.purple); });
    }
    function lab(p, s, c2, dy) { var t = T(G, p, y + h - 6 + (dy || 0), s, { 'font-size': 12.5, 'text-anchor': 'middle', 'font-weight': 700, class: 'halo' }); if (c2) t.style.fill = c2; }
    if (o.labels !== false) for (c = 0; c < n; c++) { lab(x + c * cw + 12, 'S₁'); lab(x + (c + SY) * cw, 'S₂'); (o.ex || []).forEach(function (e) { var ps = { OS: .45, S3: .52, S4: .93, click: .2, ES: .06, knock: .47 }[e.k]; lab(x + (c + ps) * cw + (e.dx != null ? e.dx : e.k === 'OS' || e.k === 'knock' ? 20 : 0), e.label || e.k, e.c || C.purple, e.dy); }); }
    return { g: G, tick: function (ms, sw) { cr.setAttribute('width', Sh.clamp(ms / (sw || 2600), 0, 1) * w); }, full: function () { cr.setAttribute('width', w); } };
  };

  // 柔和的褶皱：一道暗沟 + 左上缘一线亮
  function ridge(g, ds, w, c, op) { var AT = window.Atlas; ds.forEach(function (d) { AT.soft(g, d, AT.mx(c, 38, AT.DK), w * 1.35, (op || 1) * .5, w * .24); AT.soft(g, d, AT.mx(c, 58, '#fff3ea'), w * .8, (op || 1) * .5, w * .2).setAttribute('transform', 'translate(' + (-w * .42).toFixed(2) + ',' + (-w * .36).toFixed(2) + ')'); }); }
  M.stomach = function (g, cx, cy, s, o) {
    o = o || {}; var AT = window.Atlas, mx = AT.mx, DK = AT.DK, GU = 'var(--gut)', MC = 'var(--muc)', W = S('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + s + ')' }, g), B = S('g', { class: 'flat' }, W), i;
    var DU = 'M-62,34C-92,30 -96,46 -94,70C-92,96 -70,104 -40,98L0,92';
    AT.tube(B, DU, 23, GU, { ends: [0, 1] }); S('path', { d: DU, fill: 'none', stroke: mx(GU, 48, DK), 'stroke-width': 19, 'stroke-dasharray': '1.3 6.2', 'stroke-opacity': .4 }, B); S('path', { d: DU, fill: 'none', stroke: mx(GU, 50, '#fff3ea'), 'stroke-width': 15, 'stroke-dasharray': '1.5 6', 'stroke-dashoffset': -1.6, 'stroke-opacity': .34 }, B);
    AT.tube(B, 'M-20,-130 C-20,-100 -21,-80 -19,-56', 18, mx(GU, 90, 'var(--musc)'), { ends: [1, 0] }); ['M-23.5,-122 C-23,-104 -24,-84 -22.5,-66', 'M-17,-122 C-17.5,-104 -17,-84 -16.5,-66'].forEach(function (d) { AT.line(B, d, mx(GU, 48, DK), .8, .45); });
    var D = 'M-28.5,-62C-26,-80 -6,-101 17,-100C46,-96 52,-60 50,-28C48,15 21,58 -20,62C-41,64 -55,54 -66,50L-66,21C-55,17 -44,24.500 -31,18.500C-13,11 -8,-6 -10,-26C-12,-43 -27,-48 -28.500,-62Z'.replace(/(\.\d)00/g, '$1');
    var out = AT.solid(B, D, GU, { ao: 17, rim: 3, sw: 1.2 }), body = out.body;
    // 剖开前壁看到的黏膜面
    var IN = 'M-21,-58 C-20,-75 -3,-92 15,-91 C37,-88 42.500,-58 41,-28 C39,10 16,48 -20,52.500 C-37,54 -49,46 -59,42 L-59,29 C-50,26 -42,32.500 -27,26.500 C-6,18 1,-3 -1,-26 C-3,-42 -19.500,-44 -21,-58 Z'.replace(/(\.\d)00/g, '$1'), ci = S('clipPath', { id: 'st' + (++uid) }, B), cid = 'url(#st' + uid + ')'; S('path', { d: IN }, ci);
    S('path', { d: IN, fill: AT.grad(mx(MC, 80, DK), { hi: 20, lo: 46, k: 'st' }), stroke: mx(GU, 42, DK), 'stroke-width': 1.2, style: 'filter:' + AT.inner(9) }, B);
    var F = S('g', { 'clip-path': cid }, B);
    ridge(F, ['M-16,-62 C-7,-54 4,-46 5,-28 C6,-8 -4,14 -24,30 C-34,36 -46,35 -58,34', 'M-10,-76 C-2,-66 13,-56 13.5,-32 C14,-8 6,16 -16,35 C-28,43 -42,41 -58,38', 'M2,-86 C10,-74 22,-60 22,-34 C22,-6 13,20 -8,40 C-22,49 -38,48 -50,44', 'M16,-90 C22,-78 31,-62 31,-34 C31,-4 21,26 0,45 C-12,52 -26,52 -38,50', 'M27,-84 C34,-72 39,-54 38,-30 C37,0 28,26 12,42', 'M-18,-52 C-12,-48 -5,-42 -3,-32'], 3.4, MC, .9);
    AT.solid(B, 'M-70,19 C-63,16 -58,21 -58,28 L-58,42 C-57,49 -63,54 -70,51 C-66,43 -66,27 -70,19 Z', 'var(--musc)', { ao: 5, rim: 1.2, sw: .9 });   // 幽门括约肌
    [[-34, -58, 1], [-12, -60, -1]].forEach(function (p) { AT.solid(B, 'M' + p[0] + ',-70 C' + (p[0] + p[2] * 7) + ',-66 ' + (p[0] + p[2] * 7) + ',-58 ' + p[0] + ',-53 C' + (p[0] + p[2] * 2) + ',-58 ' + (p[0] + p[2] * 2) + ',-65 ' + p[0] + ',-70 Z', 'var(--musc)', { ao: 3, rim: .9, sw: .7 }); });   // 食管下括约肌
    var over = S('g', null, W), PT = { eso: [-20, -106], les: [-20, -64], cardia: [-14, -56], fundus: [18, -84], body: [24, -34], lesser: [-8, -20], angle: [-14, 10], antrum: [-30, 40], pylorus: [-64, 34], bulb: [-84, 36], desc: [-94, 70], greater: [44, -6] };
    return { g: W, over: over, body: body, at: function (n) { var a = PT[n] || n; return [cx + a[0] * s, cy + a[1] * s]; }, loc: function (n) { return PT[n] || n; },
      // 溃疡：隆起充血的边缘、凿出来的底、黄白苔
      ulcer: function (n, p) {
        p = p || {}; var a = PT[n] || n, G2 = S('g', { class: 'flat' }, over), r = p.r || 7, R = M.rnd(Math.round(a[0] * 7 + a[1] * 3 + 900)), ring = function (k, w) { var q = []; for (var j = 0; j < 10; j++) { var t = j / 10 * 6.283, z = r * k * (1 - w / 2 + R() * w); q.push([a[0] + Math.cos(t) * z * 1.28, a[1] + Math.sin(t) * z]); } return Sh.smooth(q, true, .9); };
        S('ellipse', { cx: a[0], cy: a[1], rx: r * 1.95, ry: r * 1.55, fill: 'var(--blood)', 'fill-opacity': .38, filter: AT.blur((r * .3).toFixed(1)) }, G2); S('path', { d: ring(1.16, .1), fill: AT.grad(mx('var(--blood)', 62, MC)), stroke: mx('var(--blood)', 45, DK), 'stroke-width': .8 }, G2);
        S('path', { d: ring(.8, .12), fill: '#efe0b8', stroke: mx('var(--blood)', 34, DK), 'stroke-width': 1, style: 'filter:' + AT.inner(3) }, G2); S('ellipse', { cx: a[0] + r * .14, cy: a[1] + r * .16, rx: r * .26, ry: r * .2, fill: '#7d2a22', 'fill-opacity': .75 }, G2); return G2;
      } };
  };

  /* ========== 5b 肝脏 ========== */
  // o: {nod 结节感 0/1, fill, gb 胆囊}；.at(名)：R 右叶 L 左叶 hilum 肝门 dome 膈面 gb 胆囊
  M.liver = function (g, cx, cy, s, o) {
    o = o || {}; var AT = window.Atlas, mx = AT.mx, DK = AT.DK, W = S('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + s + ')' }, g), B = S('g', { class: 'flat' }, W), r = M.rnd(o.seed || 11), i;
    var fat = o.fill && /--sym/.test(o.fill), LV = fat ? mx('var(--fat)', +(o.fill.match(/(\d+)%/) || [0, 26])[1] * 1.7, 'var(--liver)') : (o.fill || 'var(--liver)');
    var D = 'M-98,-8C-102,-44 -72,-60 -36,-58C8,-56 62,-52 98,-34C106,-28 98,-17 82,-11C58,-3 42,6 24,20C4,38 -20,56 -48,58C-78,58 -94,30 -98,-8Z';
    if (o.gb !== false) AT.solid(B, 'M-13,22C-21,36 -27,56 -18,66C-10,72 2,62 2,46C2,36 0,28 -3,22Z', 'var(--bile)', { ao: 8, rim: 2, sw: 1 });
    var nd = mx('var(--fat)', 24, mx(LV, 84, DK)), EB = S('g', { opacity: o.nod ? 1 : 0 }, B), NG;
    var q0 = AT.solid(B, D, LV, { ao: 26, aoo: .55, rim: 3.4, sw: 1.4 }), len = q0.body.getTotalLength ? q0.body.getTotalLength() : 0, e = '';
    for (i = 0; len && i < len - 6; i += 9 + r() * 4) { var p = q0.body.getPointAtLength(i), rr = 4.4 + r() * 2.2; e += 'M' + (p.x - rr).toFixed(1) + ',' + p.y.toFixed(1) + ' a' + rr.toFixed(1) + ',' + rr.toFixed(1) + ' 0 1 0 ' + (rr * 2).toFixed(1) + ',0 a' + rr.toFixed(1) + ',' + rr.toFixed(1) + ' 0 1 0 ' + (-rr * 2).toFixed(1) + ',0 Z'; }
    S('path', { d: e, fill: mx(LV, 82, DK), stroke: mx(LV, 44, DK), 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, EB);
    var id = 'lv' + (++uid), cl = S('clipPath', { id: id }, W); S('path', { d: D }, cl);
    NG = S('g', { opacity: o.nod ? 1 : 0 }, q0.inner);   // 再生结节：错开排布的小丘，间隔是纤维带
    var grid = ''; for (var yy = -60, k = 0; yy < 62; yy += 11.5, k++) for (var xx = -100 + (k % 2) * 7; xx < 106; xx += 13.4) { var x = xx + (r() - .5) * 4.5, y = yy + (r() - .5) * 4, z = 4.700 + r() * 2.700; grid += 'M' + (x - z).toFixed(1) + ',' + y.toFixed(1) + ' a' + z.toFixed(1) + ',' + (z * .92).toFixed(1) + ' 0 1 0 ' + (z * 2).toFixed(1) + ',0 a' + z.toFixed(1) + ',' + (z * .92).toFixed(1) + ' 0 1 0 ' + (-z * 2).toFixed(1) + ',0 Z'; }
    S('path', { d: D, fill: mx(LV, 62, mx('var(--bone)', 40, DK)), 'fill-opacity': .55 }, NG); S('path', { d: grid, fill: nd, stroke: mx(LV, 38, DK), 'stroke-width': 1, 'stroke-opacity': .8, style: 'filter:' + Sh.fx('vol', 3) }, NG);
    S('path', { d: D, fill: 'none', stroke: mx(LV, 26, DK), 'stroke-width': 24, class: 'at-ao', filter: AT.blur(7), transform: 'translate(-4,-5)' }, NG);
    AT.soft(q0.inner, 'M21,-58C26,-34 26,-6 23,22', mx(LV, 34, DK), 4.4, .6, 1.4); AT.line(q0.inner, 'M22,-58C27,-34 27,-6 24,22', mx(LV, 42, '#fff3ea'), 1.3, .55);   // 镰状韧带
    AT.soft(q0.inner, 'M-84,-26 C-70,-44 -40,-48 -8,-46', '#fff3ea', 5, .22, 2.6);
    var over = S('g', null, W), PT = { R: [-50, -4], L: [58, -30], hilum: [-6, 30], dome: [-40, -56], gb: [-12, 50], low: [-48, 50] };
    return { g: W, over: over, body: q0.body, set: function (k) { NG.setAttribute('opacity', k); EB.setAttribute('opacity', k); }, at: function (n) { var a = PT[n] || n; return [cx + a[0] * s, cy + a[1] * s]; }, clip: 'url(#' + id + ')' };
  };

  /* ========== 7 结肠框 ========== */
  // 段：TI 末端回肠 CE 盲肠 AS 升 HF TR 横 SF DE 降 SI 乙状 RE 直肠
  var COL = { TI: 'M-28,60C-44,66 -52,52 -70,56', CE: 'M-80,72V48', AS: 'M-80,48V-44', HF: 'M-80,-44C-80,-62 -66,-64 -56,-58', TR: 'M-56,-58C-20,-36 20,-36 56,-60', SF: 'M56,-60C70,-70 82,-64 82,-48', DE: 'M82,-48V36', SI: 'M82,36C82,64 52,44 40,60C30,74 8,64 2,72', RE: 'M2,72V108' };
  M.colon = function (g, cx, cy, s, o) {
    o = o || {}; var AT = window.Atlas, mx = AT.mx, DK = AT.DK, W = S('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + s + ')' }, g), GU = 'var(--gut)', ks = ['TI', 'CE', 'AS', 'HF', 'TR', 'SF', 'DE', 'SI', 'RE'];
    var A = S('g', { class: 'flat' }, W), all = ks.slice(1, 8).map(function (k) { return COL[k]; }).join(''), full = all + COL.RE;
    AT.tube(A, COL.TI, 13, GU, { ends: [0, 0] }); AT.tube(A, 'M-76,84C-70,100 -60,96 -62,106', 6.5, GU, { cap: 'round' });
    // 结肠袋：一串圆头短划拼出鼓起的轮廓，整组一起上明暗
    var E = S('g', { fill: 'none', 'stroke-linejoin': 'round', stroke: mx(GU, 42, DK) }, A), H = S('g', { fill: 'none', 'stroke-linejoin': 'round', stroke: GU, style: 'filter:' + Sh.fx('vol', 5) }, A), ha = o.haustra !== false;
    [[E, 2.6], [H, 0]].forEach(function (q) { S('path', { d: full, 'stroke-width': 21 + q[1], 'stroke-linecap': 'round' }, q[0]); if (ha) S('path', { d: all, 'stroke-width': 27.5 + q[1], 'stroke-linecap': 'round', 'stroke-dasharray': '.1 14.6' }, q[0]); });
    if (ha) { S('path', { d: all, fill: 'none', stroke: mx(GU, 36, DK), 'stroke-width': 21, 'stroke-dasharray': '1.5 13.1', 'stroke-dashoffset': -6.6, 'stroke-opacity': .5, filter: AT.blur(.6) }, A); S('path', { d: all, fill: 'none', stroke: mx(GU, 50, '#fff3ea'), 'stroke-width': 15, 'stroke-dasharray': '1.7 12.9', 'stroke-dashoffset': -8.4, 'stroke-opacity': .4, filter: AT.blur(.6) }, A); }
    AT.line(A, full, mx(GU, 46, '#fff3ea'), 3, .42); AT.line(A, full, mx(GU, 50, DK), .7, .4);   // 结肠带
    var over = S('g', { fill: 'none', 'stroke-linecap': 'butt' }, W), PT = { TI: [-46, 60], CE: [-80, 62], AS: [-80, 0], HF: [-74, -56], TR: [0, -42], SF: [74, -60], DE: [82, -6], SI: [46, 56], RE: [2, 94] };
    return { g: W, over: over, at: function (n) { var a = PT[n] || n; return [cx + a[0] * s, cy + a[1] * s]; },
      seg: function (k, c, op, p) { p = p || {}; return S('path', { d: [].concat(k).map(function (q) { return COL[q]; }).join(''), stroke: c || C.red, class: 'flat', 'stroke-width': p.w || ([].concat(k)[0] === 'TI' ? 11 : 24), 'stroke-opacity': op == null ? .6 : Math.min(.8, op), 'stroke-dasharray': p.dash || null }, over); } };
  };

  /* ========== 8 监护仪数值框 ========== */
  M.monitor = function (g, x, y, w, rows) {
    var G = S('g', null, g), rh = 34, H = rows.length * rh + 14; S('rect', { x: x, y: y, width: w, height: H, rx: 10, fill: '#10191c', stroke: 'var(--line)', 'stroke-width': 2 }, G); var vals = [];
    rows.forEach(function (r, i) { var yy = y + 7 + i * rh + 23, a = T(G, x + 12, yy, r[0], { 'font-size': 13, fill: '#9fb2b8' }), b = T(G, x + w - 12, yy + 1, r[1], { 'font-size': 20, 'font-weight': 700, 'text-anchor': 'end', fill: r[2] || '#5fe08a' }); vals.push(b); });
    return { g: G, vals: vals, H: H };
  };

  /* ========== 9 要点栏里的小计算器（截图、导出笔记时不出现） ========== */
  // cfg {title, note, fields:[{k,label,t:'num'|'sel'|'chk',v,min,max,step,unit,o:[[值,文字],...]}], run(v)→HTML}
  M.calc = function (cfg) {
    var W = function (pane) {
      var box = Sh.E('div', { class: 'calc' }), vals = {}, out;
      Sh.E('b', { class: 't' }, box, Sh.esc(cfg.title)); var f = Sh.E('div', { class: 'cf' }, box);
      cfg.fields.forEach(function (d) {
        vals[d.k] = d.v;
        if (d.t === 'chk') { var b = Sh.E('button', { type: 'button', class: 'ck' + (d.v ? ' on' : ''), 'aria-pressed': !!d.v }, f, Sh.esc(d.label)); b.addEventListener('click', function () { vals[d.k] = !vals[d.k]; b.classList.toggle('on', vals[d.k]); b.setAttribute('aria-pressed', vals[d.k]); go(); }); return; }
        var L = Sh.E('label', null, f, '<span>' + Sh.esc(d.label) + '</span>'), i;
        if (d.t === 'sel') { i = Sh.E('select', null, L); d.o.forEach(function (x) { var op = Sh.E('option', { value: x[0] }, i, Sh.esc(x[1])); if (x[0] === d.v) op.selected = true; }); i.addEventListener('change', function () { vals[d.k] = i.value; go(); }); }
        else { i = Sh.E('input', { type: 'number', min: d.min, max: d.max, step: d.step || 1, value: d.v, inputmode: 'decimal' }, L); if (d.unit) Sh.E('em', null, L, Sh.esc(d.unit)); i.addEventListener('input', function () { vals[d.k] = i.value === '' ? NaN : +i.value; go(); }); }
      });
      out = Sh.E('div', { class: 'cr', 'aria-live': 'polite' }, box); if (cfg.note) Sh.E('div', { class: 'cn' }, box, Sh.esc(cfg.note));
      function go() { var r; try { r = cfg.run(vals); } catch (e) { r = ''; console.error(e); } out.innerHTML = r || ''; }
      go(); var h2 = pane.querySelector('h2'); if (h2 && h2.nextSibling) pane.insertBefore(box, h2.nextSibling); else pane.insertBefore(box, pane.firstChild);
    };
    W.cfg = cfg; return W;
  };
  /* ========== 10 心脏正面与冠状动脉 ========== */
  // 返回 .reg(部位,色,透明度) 部位：ant 前壁 sep 前间壁 lat 侧壁 inf 下壁 rv 右室；.arts 冠脉路径；.block(名) 画堵塞点
  M.coro = function (g, cx, cy, s, o) {
    o = o || {}; var AT = window.Atlas, mx = AT.mx, DK = AT.DK, MU = 'var(--musc)', W = S('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + s + ')' }, g), B = S('g', { class: 'flat' }, W), OUT = 'M-8,-62C-40,-70 -72,-44 -72,-6C-72,40 -30,70 26,92C34,95 40,92 44,84C70,44 78,4 66,-28C56,-56 20,-66 -8,-62Z';
    AT.tube(B, 'M-46,-104 C-46,-84 -46,-70 -44,-50', 15, 'var(--vein)', { ends: [1, 0] }); [['M2,-112 L6,-98', 6], ['M18,-115 L19,-100', 5], ['M34,-111 L31,-97', 5.500]].forEach(function (t) { AT.tube(B, t[0], t[1], 'var(--blood)', { ends: [1, 0] }); });
    AT.tube(B, 'M-14,-50C-20,-84 -8,-99 16,-98C38,-96 46,-84 48,-66', 19, 'var(--blood)'); AT.tube(B, 'M16,-48C14,-64 20,-76 44,-80', 17, 'var(--vein)', { ends: [0, 1] });
    var q = AT.solid(B, OUT, MU, { ao: 24, aoo: .5, rim: 3.4, sw: 1.2 }), RG = S('g', null); q.insertBefore(RG, q.body.nextSibling); var id = 'co' + (++uid), cp = S('clipPath', { id: id }, W); S('path', { d: OUT }, cp); RG.setAttribute('clip-path', 'url(#' + id + ')');
    ['M-60,-20 C-44,14 -14,44 28,74', 'M-66,2 C-46,34 -12,58 26,82', 'M-46,-34 C-34,2 -8,34 26,64', 'M56,-34 C62,0 54,36 40,70', 'M46,-42 C52,-6 46,32 36,66', 'M34,-44 C40,-8 38,28 33,58'].forEach(function (d) { AT.line(q.inner, d, mx(MU, 48, DK), 1, .22); AT.line(q.inner, d, mx(MU, 60, '#fff3ea'), .8, .16).setAttribute('transform', 'translate(-1.4,-.8)'); });   // 肌束走向
    AT.soft(q.inner, 'M19,-49C16,-18 24,24 36,68 M-16,-58C-46,-52 -64,-26 -60,10C-56,34 -36,50 -16,60 M19,-49C38,-56 58,-46 65,-20', 'var(--fat)', 9, .5, 2.4);   // 沟内脂肪
    AT.solid(B, 'M-70,-16 C-82,-44 -64,-72 -38,-70 C-24,-68 -20,-58 -26,-50 C-40,-46 -56,-36 -70,-16 Z', mx(MU, 86, DK), { ao: 9, rim: 2, sw: 1 }); AT.solid(B, 'M30,-54 C38,-70 58,-68 66,-52 C70,-42 66,-34 60,-36 C52,-46 42,-50 30,-54 Z', mx(MU, 86, DK), { ao: 7, rim: 1.8, sw: 1 });   // 左右心耳
    var RD = { sep: 'M2,-34C14,-34 20,0 26,44C24,66 14,66 6,52C-6,20 -8,-8 2,-34Z', ant: 'M14,-40C40,-36 50,0 48,44C44,70 36,86 28,92C14,60 8,10 14,-40Z', lat: 'M46,-46C78,-30 80,24 52,70C44,40 46,0 46,-46Z', inf: 'M-48,40C-24,54 12,60 48,78C40,104 14,98 -8,88C-26,80 -44,64 -48,40Z', rv: 'M-80,-24C-46,-40 -20,-26 -8,-2C-2,24 -10,46 -24,56C-58,42 -80,14 -80,-24Z' };
    var AD = { LM: 'M0,-58C8,-60 14,-56 19,-49', LAD: 'M19,-49C16,-18 24,24 36,68C39,80 37,88 30,91M20,-14C34,-8 44,6 50,24M23,14C34,20 40,32 44,46', LCX: 'M19,-49C38,-56 58,-46 65,-20C69,2 66,22 58,42', RCA: 'M-16,-58C-46,-52 -64,-26 -60,10C-56,34 -36,50 -16,60C2,68 16,76 27,87' }, A = {}, TW = S('g', { class: 'flat' }, W);
    AT.line(TW, 'M50,24 C52,32 52,38 50,44 M44,46 C46,54 45,60 42,66 M28,44 C24,50 22,56 22,64 M64,-6 C60,4 58,12 54,18 M66,16 C62,24 60,30 60,36 M-60,6 C-50,10 -42,18 -36,28 M-56,-22 C-46,-16 -38,-8 -32,2 M-30,53 C-26,44 -20,38 -12,34', 'var(--blood)', 1.7, .85);
    Object.keys(AD).forEach(function (k) { S('path', { d: AD[k], fill: 'none', stroke: mx('var(--blood)', 40, DK), 'stroke-width': 5.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-opacity': .75 }, TW); });
    Object.keys(AD).forEach(function (k) { A[k] = S('path', { d: AD[k], fill: 'none', stroke: 'var(--lesion)', 'stroke-width': 4.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', style: 'filter:' + Sh.fx('tube', 1.1) }, TW); });
    var over = S('g', null, W), BP = { LAD: [18, -30], LCX: [44, -52], RCA: [-56, -28], LM: [8, -58], RCAd: [-52, 28], LADd: [24, 24] }, PT = { LAD: [30, 44], LCX: [66, -8], RCA: [-62, 2], LM: [8, -60], sep: [8, 14], ant: [34, 20], lat: [60, 10], inf: [2, 76], rv: [-44, 10], apex: [30, 90] };
    return { g: W, over: over, arts: A, at: function (n) { var a = PT[n] || n; return [cx + a[0] * s, cy + a[1] * s]; }, reg: function (k, c, op) { return S('path', { d: RD[k], fill: c || C.purple, 'fill-opacity': op == null ? .7 : Math.min(.92, op + .08), filter: AT.blur(1.4) }, RG); }, clear: function () { RG.innerHTML = ''; over.innerHTML = ''; }, block: function (k) { var b = BP[k] || k, G2 = S('g', null, over); S('circle', { cx: b[0], cy: b[1], r: 7.5, fill: '#17110f', stroke: '#ffd75f', 'stroke-width': 2.2 }, G2); S('path', { d: 'M' + (b[0] - 3.4) + ',' + (b[1] - 3.4) + 'l6.8,6.8M' + (b[0] + 3.4) + ',' + (b[1] - 3.4) + 'l-6.8,6.8', stroke: '#ffd75f', 'stroke-width': 2 }, G2); return G2; } };
  };
  // 血管横断面：狭窄 k 0..1，血栓 th 0..1，血栓颜色 tc，纤维帽厚 cap，斑块破口 rup
  M.vessel = function (g, x, y, r, o) {
    o = Object.assign({ k: .5, th: 0, tc: '#e9e2cf', cap: 5, rup: false }, o || {}); var G = S('g', null, g); S('circle', { cx: x, cy: y, r: r, fill: K.mix(C.red, 48), stroke: K.mix(C.red, 80), 'stroke-width': 2 }, G); S('circle', { cx: x, cy: y, r: r * .84, fill: '#f0c560' }, G); var lr = r * .84 * (1 - o.k), off = r * .84 - lr - 1, lx = x + off * .72, ly = y - off * .55; S('circle', { cx: lx, cy: ly, r: lr + o.cap, fill: K.mix(C.pink, 60) }, G); S('circle', { cx: lx, cy: ly, r: lr, fill: '#8f1f2c' }, G);
    if (o.rup) S('path', { d: 'M' + (lx - lr * .9) + ',' + (ly + lr * .8) + 'l-7,6l5,1l-6,6', stroke: '#17110f', 'stroke-width': 2.4, fill: 'none' }, G); var t = null; if (o.th) t = S('circle', { cx: lx - lr * .2 * (1 - o.th), cy: ly + lr * .2 * (1 - o.th), r: lr * (o.th >= 1 ? 1 : .35 + .55 * o.th), fill: o.tc, 'fill-opacity': .95 }, G); return { g: G, clot: t, lx: lx, ly: ly, lr: lr };
  };
  M.tb = function (head, rows) { return '<div class="tw"><table><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>'; };
  M.ul = function (a) { return '<ul>' + a.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>'; };
  M.tip = function (t, s) { return '<div class="box tip"><b class="t">' + t + '</b>' + s + '</div>'; };
  M.warn = function (t, s) { return '<div class="box warn"><b class="t">' + t + '</b>' + s + '</div>'; };
  window.Med = M;
})();
