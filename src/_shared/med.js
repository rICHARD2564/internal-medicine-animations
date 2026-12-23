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
  M.lungs = function (g, cx, cy, s, o) {
    o = o || {}; var W = S('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + s + ')' }, g), B = S('g', null, W), id = 'lg' + (++uid);
    var dR = Sh.smooth(LR, true, .85), dL = Sh.smooth(LL, true, .85);
    [['R', dR], ['L', dL]].forEach(function (a) { var c = S('clipPath', { id: id + a[0] }, W); S('path', { d: a[1] }, c); });
    var fill = o.fill || K.mix(C.pink, 16), edge = o.edge || K.mix(C.pink, 60);
    var pr = S('path', { d: dR, fill: fill, stroke: 'none' }, B), pl = S('path', { d: dL, fill: fill, stroke: 'none' }, B);
    var LB = { RUL: ['R', 'M-100,-100H0V0L-100,-8Z'], RML: ['R', 'M-100,-8L0,0V80L-38,72L-74,34Z'], RLL: ['R', 'M-100,-8L-74,34L-38,72L-20,100H-100Z'], LUL: ['L', 'M0,-100H100V-6L60,40L30,90H0Z'], LLL: ['L', 'M100,-6L60,40L30,90L30,110H100Z'], R: ['R', 'M-100,-100H0V110H-100Z'], L: ['L', 'M0,-100H100V110H0Z'], RT: ['R', 'M-100,-100H0V-46H-100Z'], LT: ['L', 'M0,-100H100V-46H0Z'], RB: ['R', 'M-100,28H0V110H-100Z'], LB: ['L', 'M0,28H100V110H0Z'] };
    var shade = S('g', null, B);
    var F = S('g', { fill: 'none', stroke: edge, 'stroke-width': 1.1, 'stroke-dasharray': '3 2', opacity: o.fissure === false ? 0 : .8 }, B);
    S('path', { d: 'M-80,-6L-12,0', 'clip-path': 'url(#' + id + 'R)' }, F); S('path', { d: 'M-84,14L-74,34L-38,72', 'clip-path': 'url(#' + id + 'R)' }, F); S('path', { d: 'M84,8L60,40L36,72', 'clip-path': 'url(#' + id + 'L)' }, F);
    S('path', { d: dR, fill: 'none', stroke: edge, 'stroke-width': 1.8 }, B); S('path', { d: dL, fill: 'none', stroke: edge, 'stroke-width': 1.8 }, B);
    var A = S('g', { fill: 'none', stroke: 'var(--edge)', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, W);
    [['M0,-112V-46', 11], ['M0,-46L-26,-16', 8.5], ['M0,-46L30,-8', 7.5], ['M-14,-31L-34,-48', 5], ['M-26,-16L-46,8M-26,-16L-36,30', 4.6], ['M20,-21L42,-42', 4.6], ['M30,-8L52,18M30,-8L44,38', 4.4]].forEach(function (p) { S('path', { d: p[0], 'stroke-width': p[1] }, A); });
    [['M0,-111V-46', 7.5], ['M0,-46L-26,-16', 5.4], ['M0,-46L30,-8', 4.6], ['M-14,-31L-34,-48', 2.6], ['M-26,-16L-46,8M-26,-16L-36,30', 2.4], ['M20,-21L42,-42', 2.4], ['M30,-8L52,18M30,-8L44,38', 2.2]].forEach(function (p) { S('path', { d: p[0], 'stroke-width': p[1], stroke: 'var(--pan2)' }, A); });
    var over = S('g', null, W);
    var AT = { trachea: [0, -84], carina: [0, -44], RUL: [-46, -48], RML: [-36, 30], RLL: [-66, 46], LUL: [46, -40], LLL: [66, 46], RT: [-42, -70], LT: [42, -70], Rhil: [-24, -18], Lhil: [28, -10], Rcpa: [-80, 70], Lcpa: [80, 72], Rbase: [-52, 58], Lbase: [58, 62], heart: [14, 38], Rlat: [-82, 12], Llat: [82, 12] };
    var api = { g: W, body: B, over: over, clipR: 'url(#' + id + 'R)', clipL: 'url(#' + id + 'L)' };
    api.at = function (n) { var a = AT[n] || n; return [cx + a[0] * s, cy + a[1] * s]; };
    api.lobe = function (n, c, op) { return S('path', { d: LB[n][1], fill: c || C.red, 'fill-opacity': op == null ? .45 : op, 'clip-path': 'url(#' + id + LB[n][0] + ')' }, shade); };
    // 结节、空洞、斑片：在局部坐标画
    api.spot = function (n, kind, p) {
      p = p || {}; var a = AT[n] || n, x = a[0] + (p.dx || 0), y = a[1] + (p.dy || 0), r = p.r || 9, G2 = S('g', null, over), c = p.color || C.red, R = M.rnd(p.seed || 9), i;
      if (kind === 'node') S('circle', { cx: x, cy: y, r: r, fill: c, 'fill-opacity': p.op || .75, stroke: c, 'stroke-width': .8 }, G2);
      else if (kind === 'cav') { S('circle', { cx: x, cy: y, r: r, fill: c, 'fill-opacity': .55, stroke: c, 'stroke-width': 1 }, G2); S('circle', { cx: x, cy: y, r: r * .58, fill: 'var(--pan)' }, G2); if (p.fluid) S('path', { d: 'M' + (x - r * .56) + ',' + (y + 1) + 'H' + (x + r * .56) + 'A' + r * .57 + ',' + r * .57 + ' 0 0 1 ' + (x - r * .56) + ',' + (y + 1) + 'Z', fill: C.amber, 'fill-opacity': .85 }, G2); }
      else if (kind === 'patch') for (i = 0; i < (p.n || 9); i++) S('circle', { cx: x + (R() - .5) * r * 2.4, cy: y + (R() - .5) * r * 2.4, r: 2 + R() * 3.4, fill: c, 'fill-opacity': .5 }, G2);
      else if (kind === 'miliary') { ['R', 'L'].forEach(function (sd) { var MG = S('g', { 'clip-path': 'url(#' + id + sd + ')' }, G2), sg = sd === 'R' ? -1 : 1; for (i = 0; i < 90; i++) S('circle', { cx: sg * (10 + R() * 80), cy: -84 + R() * 162, r: 1.25, fill: c, 'fill-opacity': .8 }, MG); }); }
      return G2;
    };
    // 胸腔积液：side 'R'|'L'，lv 液面高度（局部 y）
    api.fluid = function (side, lv, c) { var sg = side === 'R' ? -1 : 1, d = 'M' + sg * 100 + ',' + (lv - 34) + 'Q' + sg * 70 + ',' + (lv + 8) + ' ' + sg * 8 + ',' + (lv + 10) + 'V110H' + sg * 100 + 'Z'; return S('path', { d: d, fill: c || C.blue, 'fill-opacity': .55, 'clip-path': 'url(#' + id + side + ')' }, over); };
    // 气胸：肺向肺门压缩 k=0..1，返回可更新的对象
    api.ptx = function (side) {
      var sg = side === 'R' ? -1 : 1, hx = sg * 22, hy = -10, src = side === 'R' ? pr : pl, G2 = S('g', null, over), air = S('path', { d: side === 'R' ? dR : dL, fill: 'var(--pan2)', stroke: edge, 'stroke-width': 1.6 }, G2), lung = S('path', { d: side === 'R' ? dR : dL, fill: K.mix(C.pink, 34), stroke: C.pink, 'stroke-width': 1.6 }, G2);
      return { g: G2, air: air, lung: lung, set: function (k) { var z = 1 - .62 * k; lung.setAttribute('transform', 'translate(' + hx * (1 - z) + ',' + hy * (1 - z) + ') scale(' + z + ')'); } };
    };
    api.breathe = function (t, p) { var k = 1 + .028 * Math.sin(t / (p || 3400) * 6.283); B.setAttribute('transform', 'translate(0,' + (-60 * (1 - 1)) + ') scale(' + (1 + (k - 1) * .7).toFixed(4) + ',' + k.toFixed(4) + ')'); };
    return api;
  };

  /* ========== 3 心脏四腔图 ========== */
  // o: {lvw 左室壁厚, sept 室间隔厚, lva 左室半宽, lvl 左室长, rva 右室半宽, la 左房比例, ra 右房比例, ef}
  M.heart4 = function (g, cx, cy, s, o) {
    o = Object.assign({ lvw: 13, sept: 12, lva: 27, lvl: 92, rvw: 6, rva: 21, la: 1, ra: 1, ef: .32, wall: K.mix(C.red, 42), edge: K.mix(C.red, 75), art: K.mix(C.red, 22), ven: K.mix(C.blue, 26) }, o || {});
    var W = S('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + s + ')' }, g), under = S('g', null, W);
    var aoT = S('path', { fill: 'none', stroke: o.edge, 'stroke-width': 19, 'stroke-linecap': 'butt' }, W), aoF = S('path', { fill: 'none', stroke: o.art, 'stroke-width': 14 }, W);
    var raP = S('path', { fill: o.ven, stroke: K.mix(C.blue, 70), 'stroke-width': 4 }, W), laP = S('path', { fill: o.art, stroke: o.edge, 'stroke-width': 4 }, W);
    var rvO = S('path', { fill: o.wall, stroke: o.edge, 'stroke-width': 1 }, W), lvO = S('path', { fill: o.wall, stroke: o.edge, 'stroke-width': 1 }, W), rvC = S('path', { fill: o.ven, stroke: 'none' }, W), lvC = S('path', { fill: o.art, stroke: 'none' }, W);
    var mv = S('path', { fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, W), tv = S('path', { fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, W);
    var over = S('g', null, W), P = Object.assign({}, o), api = { g: W, over: over, under: under, p: P };
    function vent(x0, x1, top, L, ap) { var m = (x0 + x1) / 2; ap = ap == null ? m : ap; return 'M' + x0 + ',' + top + 'C' + x0 + ',' + (top + L * .62) + ' ' + (ap - 9) + ',' + (top + L) + ' ' + ap + ',' + (top + L) + 'C' + (ap + 9) + ',' + (top + L) + ' ' + x1 + ',' + (top + L * .62) + ' ' + x1 + ',' + top + 'Z'; }
    // k: 0 舒张末 → 1 收缩末；va: 房室瓣开放 0..1
    api.set = function (k, va) {
      var q = P, lx0 = 6, a = q.lva * (1 - q.ef * k * .75), L = q.lvl * (1 - q.ef * k * .3), w = q.lvw * (1 + .28 * q.ef / .32 * k), sp = q.sept * (1 + .2 * k), mid = lx0 + q.lva;
      lvC.setAttribute('d', vent(mid - a, mid + a, 8, L, mid - 2));
      lvO.setAttribute('d', vent(mid - a - sp, mid + a + w, 4, L + w + 4, mid - 2));
      var rx1 = mid - a - sp, rx0 = rx1 - 2 * q.rva * (1 - .24 * k), rl = q.lvl * .82 * (1 - .06 * k) * Math.min(1.15, .82 + q.rva / 90);
      rvC.setAttribute('d', 'M' + rx0 + ',8C' + (rx0 - 2) + ',' + (8 + rl * .55) + ' ' + (rx1 - 6) + ',' + (8 + rl * .92) + ' ' + (rx1 + 8) + ',' + (8 + rl) + 'C' + (rx1 + 3) + ',' + (8 + rl * .6) + ' ' + rx1 + ',' + (8 + rl * .4) + ' ' + rx1 + ',8Z');
      rvO.setAttribute('d', 'M' + (rx0 - q.rvw) + ',4C' + (rx0 - q.rvw - 2) + ',' + (8 + rl * .6) + ' ' + (rx1 - 8) + ',' + (10 + rl * .98) + ' ' + (rx1 + 12) + ',' + (12 + rl) + 'L' + (rx1 + 4) + ',4Z');
      var la = q.la * (1 + .05 * k), ra = q.ra * (1 + .05 * k), lm = mid + 4, rm = (rx0 + rx1) / 2;
      laP.setAttribute('d', 'M' + (lm - 24 * la) + ',2C' + (lm - 32 * la) + ',' + (-50 * la) + ' ' + (lm + 34 * la) + ',' + (-52 * la) + ' ' + (lm + 30 * la) + ',2Z');
      raP.setAttribute('d', 'M' + (rm - 28 * ra) + ',2C' + (rm - 36 * ra) + ',' + (-50 * ra) + ' ' + (rm + 26 * ra) + ',' + (-52 * ra) + ' ' + (rm + 22 * ra) + ',2Z');
      var op = va == null ? (k > .12 ? 0 : 1) : va, lf = 15 * op;
      mv.setAttribute('d', 'M' + (mid - q.lva * .8) + ',4L' + (mid - (q.lva * .62) * op - 1) + ',' + (6 + lf) + 'M' + (mid + q.lva * .8) + ',4L' + (mid + (q.lva * .62) * op + 1) + ',' + (6 + lf));
      tv.setAttribute('d', 'M' + (rm - q.rva * .85) + ',4L' + (rm - (q.rva * .66) * op - 1) + ',' + (6 + lf) + 'M' + (rm + q.rva * .85) + ',4L' + (rm + (q.rva * .66) * op + 1) + ',' + (6 + lf));
      var ad = 'M' + (mid - 20) + ',-26C' + (mid - 26) + ',-74 ' + (mid - 4) + ',-92 ' + (mid + 34) + ',-78'; aoT.setAttribute('d', ad); aoF.setAttribute('d', ad);
      api.pos = { LV: [mid, 8 + L * .45], RV: [(rx0 + rx1) / 2, 34], LA: [lm, -20 * la], RA: [rm, -20 * ra], S: [mid - a - sp / 2, 8 + L * .4], free: [mid + a + w / 2, 8 + L * .4], MV: [mid, 8], TV: [rm, 8], AO: [mid + 30, -80], apex: [mid - 2, 12 + L + w], left: rx0 - q.rvw, right: mid + a + w };
    };
    api.at = function (n) { var a = api.pos[n] || n; return [cx + a[0] * s, cy + a[1] * s]; };
    api.beat = function (t, rr) { var u = (t % (rr || 900)) / (rr || 900), k = u < .32 ? Math.sin(u / .32 * Math.PI / 2) : u < .5 ? Math.cos((u - .32) / .18 * Math.PI / 2) : 0; api.set(k, u < .4 ? 0 : 1); return u; };
    api.label = function (n, s2, p) { p = p || {}; var a = api.pos[n]; var t = T(over, a[0] + (p.dx || 0), a[1] + (p.dy || 4), s2, { 'font-size': (p.size || 12) / s, 'text-anchor': 'middle', 'font-weight': 700, class: p.halo ? 'halo' : null }); if (p.color) t.style.fill = p.color; return t; };
    api.set(0, 1);
    return api;
  };

  /* ========== 4 左心长轴：左房 — 二尖瓣 — 左室 — 主动脉瓣 — 主动脉 ========== */
  // o: {lvw, lva, lvl, la, mo 二尖瓣开口 0..1, ao 主动脉瓣开口 0..1, mr, ar 反流 0..1}
  M.left = function (g, cx, cy, s, o) {
    o = Object.assign({ lvw: 12, lva: 40, lvl: 112, la: 1, mo: 1, ao: 1, mr: 0, ar: 0, ef: .34, n: 9 }, o || {});
    var W = S('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + s + ')' }, g), wall = K.mix(C.red, 42), edge = K.mix(C.red, 75), art = K.mix(C.red, 20);
    var la = S('path', { fill: art, stroke: edge, 'stroke-width': 4 }, W), aoP = S('path', { fill: art, stroke: edge, 'stroke-width': 5, 'stroke-linejoin': 'round' }, W), out = S('path', { fill: wall, stroke: edge, 'stroke-width': 1 }, W), cav = S('path', { fill: art }, W), neck = S('path', { fill: art }, W);
    var mv = S('path', { fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3.4, 'stroke-linecap': 'round' }, W), av = S('path', { fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3.4, 'stroke-linecap': 'round' }, W), DG = S('g', null, W), over = S('g', null, W), dots = [], i, q = o;
    for (i = 0; i < o.n; i++) dots.push(S('circle', { r: 3, fill: C.red, opacity: 0 }, DG));
    var rg = []; for (i = 0; i < 7; i++) rg.push(S('circle', { r: 2.8, fill: C.purple, opacity: 0 }, DG));
    var MX = 24, AX = -22, api = { g: W, over: over, p: q };
    api.set = function (k, dia) {
      var a = q.lva * (1 - q.ef * k * .7), L = q.lvl * (1 - q.ef * k * .28), w = q.lvw * (1 + .3 * k), z = q.la * (1 + .06 * k);
      function v(x, l, top) { return 'M' + -x + ',' + top + 'C' + -x + ',' + (l * .66) + ' ' + -x * .5 + ',' + l + ' 0,' + l + 'C' + x * .5 + ',' + l + ' ' + x + ',' + (l * .66) + ' ' + x + ',' + top + 'Z'; }
      out.setAttribute('d', v(a + w, L + w, -4)); cav.setAttribute('d', v(a, L, 4));
      neck.setAttribute('d', 'M' + (AX - 13) + ',8V-8H' + (AX + 13) + 'V8ZM' + (MX - 15) + ',8V-8H' + (MX + 15) + 'V8Z');
      la.setAttribute('d', 'M' + (MX - 18) + ',-4C' + (MX - 26 * z) + ',' + (-34 * z) + ' ' + (MX - 8) + ',' + (-66 * z) + ' ' + (MX + 26 * z) + ',' + (-62 * z) + 'C' + (MX + 62 * z) + ',' + (-56 * z) + ' ' + (MX + 48 * z) + ',-8 ' + (MX + 18) + ',-4Z');
      aoP.setAttribute('d', 'M' + (AX - 14) + ',-4C' + (AX - 24) + ',-26 ' + (AX - 16) + ',-46 ' + (AX - 18) + ',-108L' + (AX + 14) + ',-108C' + (AX + 12) + ',-46 ' + (AX + 22) + ',-26 ' + (AX + 14) + ',-4Z');
      var mo = dia ? q.mo : 0, ao = dia ? 0 : q.ao * Math.min(1, k * 3 + .2);
      mv.setAttribute('d', 'M' + (MX - 15) + ',0L' + (MX - 1 - 11 * mo) + ',' + (5 + 18 * Math.max(mo, .3)) + 'M' + (MX + 15) + ',0L' + (MX + 1 + 11 * mo) + ',' + (5 + 18 * Math.max(mo, .3)));
      av.setAttribute('d', 'M' + (AX - 13) + ',-2L' + (AX - 1 - 11 * ao) + ',' + (-4 - 15 * Math.max(ao, .28)) + 'M' + (AX + 13) + ',-2L' + (AX + 1 + 11 * ao) + ',' + (-4 - 15 * Math.max(ao, .28)));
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

  /* ========== 5b 肝脏 ========== */
  // o: {nod 结节感 0/1, fill, edge, gb 胆囊}；.at(名)：R 右叶 L 左叶 hilum 肝门 dome 膈面 gb 胆囊
  M.liver = function (g, cx, cy, s, o) {
    o = o || {}; var W = S('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + s + ')' }, g), f = o.fill || K.mix(C.deep, 34), e = o.edge || K.mix(C.deep, 72), r = M.rnd(o.seed || 11);
    var D = 'M-98,-8C-102,-44 -72,-60 -36,-58C8,-56 62,-52 98,-34C106,-28 98,-17 82,-11C58,-3 42,6 24,20C4,38 -20,56 -48,58C-78,58 -94,30 -98,-8Z';
    if (o.gb !== false) S('path', { d: 'M-14,30C-22,40 -26,58 -16,62C-4,64 2,46 0,28Z', fill: K.mix(C.green, 46), stroke: K.mix(C.green, 75), 'stroke-width': 2 }, W);
    var body = S('path', { d: D, fill: f, stroke: e, 'stroke-width': 3.4, 'stroke-linejoin': 'round' }, W), id = 'lv' + (++uid), cl = S('clipPath', { id: id }, W); S('path', { d: D }, cl);
    var nods = S('g', { 'clip-path': 'url(#' + id + ')', opacity: o.nod ? 1 : 0 }, W); for (var i = 0; i < 70; i++) { var x = -96 + r() * 190, y = -58 + r() * 114, q = 6 + r() * 5; S('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: q.toFixed(1), fill: K.mix(C.amber, 30), stroke: e, 'stroke-width': 1.3, 'stroke-opacity': .7, 'fill-opacity': .75 }, nods); }
    S('path', { d: 'M22,-54C26,-30 26,-4 24,18', stroke: e, 'stroke-width': 2, fill: 'none', 'stroke-opacity': .7 }, W); var over = S('g', null, W);
    var AT = { R: [-50, -4], L: [58, -30], hilum: [-6, 30], dome: [-40, -56], gb: [-12, 50], low: [-48, 50] };
    return { g: W, over: over, body: body, set: function (k) { nods.setAttribute('opacity', k); }, at: function (n) { var a = AT[n] || n; return [cx + a[0] * s, cy + a[1] * s]; }, clip: 'url(#' + id + ')' };
  };

  /* ========== 6 胃与十二指肠 ========== */
  var STO = [[-14, -92], [-12, -64], [-20, -78], [6, -98], [34, -84], [44, -48], [40, -6], [22, 34], [-8, 56], [-38, 56], [-54, 48], [-62, 44], [-62, 24], [-54, 20], [-40, 26], [-22, 22], [-8, 4], [-6, -24], [-14, -48], [-24, -62]];
  M.stomach = function (g, cx, cy, s, o) {
    o = o || {}; var W = S('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + s + ')' }, g), f = o.fill || K.mix(C.pink, 18), e = o.edge || K.mix(C.pink, 70);
    S('path', { d: 'M-62,34C-92,30 -96,46 -94,70C-92,96 -70,104 -40,98L0,92', fill: 'none', stroke: e, 'stroke-width': 22, 'stroke-linecap': 'round' }, W); S('path', { d: 'M-62,34C-92,30 -96,46 -94,70C-92,96 -70,104 -40,98L0,92', fill: 'none', stroke: f, 'stroke-width': 18, 'stroke-linecap': 'round' }, W);
    S('path', { d: 'M-20,-128V-60', stroke: e, 'stroke-width': 17, fill: 'none' }, W);
    var body = S('path', { d: 'M-28,-62C-26,-80 -6,-100 16,-98C44,-94 50,-60 48,-28C46,14 20,56 -20,60C-40,62 -54,52 -64,48L-64,22C-54,18 -44,26 -30,20C-12,12 -6,-6 -8,-26C-10,-44 -26,-48 -28,-62Z', fill: f, stroke: e, 'stroke-width': 3 }, W);
    S('path', { d: 'M-20,-130V-58', stroke: f, 'stroke-width': 12.5, fill: 'none' }, W);
    S('path', { d: 'M-64,24V46', stroke: C.orange, 'stroke-width': 5, 'stroke-linecap': 'round' }, W);
    S('g', { fill: 'none', stroke: e, 'stroke-opacity': .45, 'stroke-width': 1.4 }, W).innerHTML = '';
    var folds = S('g', { fill: 'none', stroke: e, 'stroke-opacity': .5, 'stroke-width': 1.5 }, W); ['M8,-82C30,-60 30,-20 8,20', 'M24,-78C40,-50 38,-14 20,22', 'M-4,-70C14,-50 14,-20 0,8'].forEach(function (d) { S('path', { d: d }, folds); });
    var over = S('g', null, W), AT = { eso: [-20, -106], les: [-20, -64], cardia: [-14, -56], fundus: [18, -84], body: [24, -34], lesser: [-8, -20], angle: [-14, 10], antrum: [-30, 40], pylorus: [-64, 34], bulb: [-84, 36], desc: [-94, 70], greater: [44, -6] };
    return { g: W, over: over, body: body, at: function (n) { var a = AT[n] || n; return [cx + a[0] * s, cy + a[1] * s]; }, loc: function (n) { return AT[n] || n; },
      ulcer: function (n, p) { p = p || {}; var a = AT[n] || n, G2 = S('g', null, over), r = p.r || 7; S('ellipse', { cx: a[0], cy: a[1], rx: r * 1.35, ry: r, fill: C.red, 'fill-opacity': .35 }, G2); S('ellipse', { cx: a[0], cy: a[1], rx: r * .9, ry: r * .66, fill: '#f3e6c4', stroke: C.deep, 'stroke-width': 1.4 }, G2); return G2; } };
  };

  /* ========== 7 结肠框 ========== */
  // 段：TI 末端回肠 CE 盲肠 AS 升 HF TR 横 SF DE 降 SI 乙状 RE 直肠
  var COL = { TI: 'M-28,60C-44,66 -52,52 -70,56', CE: 'M-80,72V48', AS: 'M-80,48V-44', HF: 'M-80,-44C-80,-62 -66,-64 -56,-58', TR: 'M-56,-58C-20,-36 20,-36 56,-60', SF: 'M56,-60C70,-70 82,-64 82,-48', DE: 'M82,-48V36', SI: 'M82,36C82,64 52,44 40,60C30,74 8,64 2,72', RE: 'M2,72V108' };
  M.colon = function (g, cx, cy, s, o) {
    o = o || {}; var W = S('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + s + ')' }, g), e = K.mix(C.orange, 65), f = K.mix(C.orange, 18), ks = ['TI', 'CE', 'AS', 'HF', 'TR', 'SF', 'DE', 'SI', 'RE'], seg = {};
    var A = S('g', { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, W), all = ks.slice(1).map(function (k) { return COL[k]; }).join('');
    S('path', { d: COL.TI, stroke: e, 'stroke-width': 13 }, A); S('path', { d: all, stroke: e, 'stroke-width': 27 }, A); S('path', { d: COL.TI, stroke: f, 'stroke-width': 9 }, A); S('path', { d: all, stroke: 'var(--pan)', 'stroke-width': 23 }, A); S('path', { d: all, stroke: f, 'stroke-width': 23 }, A);
    S('path', { d: 'M-76,84C-70,100 -60,96 -62,106', stroke: e, 'stroke-width': 6 }, A);
    if (o.haustra !== false) S('path', { d: all, stroke: e, 'stroke-width': 23, 'stroke-dasharray': '1.4 15', 'stroke-linecap': 'butt', 'stroke-opacity': .55 }, A);
    var over = S('g', { fill: 'none', 'stroke-linecap': 'butt' }, W), AT = { TI: [-46, 60], CE: [-80, 62], AS: [-80, 0], HF: [-74, -56], TR: [0, -42], SF: [74, -60], DE: [82, -6], SI: [46, 56], RE: [2, 94] };
    return { g: W, over: over, at: function (n) { var a = AT[n] || n; return [cx + a[0] * s, cy + a[1] * s]; },
      seg: function (k, c, op, p) { p = p || {}; return S('path', { d: [].concat(k).map(function (q) { return COL[q]; }).join(''), stroke: c || C.red, 'stroke-width': p.w || ([].concat(k)[0] === 'TI' ? 9 : 21), 'stroke-opacity': op == null ? .6 : op, 'stroke-dasharray': p.dash || null }, over); } };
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
    o = o || {}; var W = S('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + s + ')' }, g), id = 'co' + (++uid), OUT = 'M-8,-62C-40,-70 -72,-44 -72,-6C-72,40 -30,70 26,92C34,95 40,92 44,84C70,44 78,4 66,-28C56,-56 20,-66 -8,-62Z';
    S('path', { d: 'M-18,-56C-22,-84 -8,-98 14,-96C34,-94 40,-82 40,-70', fill: 'none', stroke: K.mix(C.red, 70), 'stroke-width': 17, 'stroke-linecap': 'round' }, W); S('path', { d: 'M12,-56C10,-74 0,-82 -12,-88', fill: 'none', stroke: K.mix(C.blue, 60), 'stroke-width': 14, 'stroke-linecap': 'round' }, W);
    var cp = S('clipPath', { id: id }, W); S('path', { d: OUT }, cp); S('path', { d: OUT, fill: K.mix(C.red, 22), stroke: K.mix(C.red, 60), 'stroke-width': 2.4 }, W); var RG = S('g', { 'clip-path': 'url(#' + id + ')' }, W);
    S('path', { d: 'M-10,-50C-8,0 4,48 30,90', fill: 'none', stroke: K.mix(C.red, 50), 'stroke-width': 1.4, 'stroke-dasharray': '4 4' }, W);
    var RD = { sep: 'M2,-34C14,-34 20,0 26,44C24,66 14,66 6,52C-6,20 -8,-8 2,-34Z', ant: 'M14,-40C40,-36 50,0 48,44C44,70 36,86 28,92C14,60 8,10 14,-40Z', lat: 'M46,-46C78,-30 80,24 52,70C44,40 46,0 46,-46Z', inf: 'M-48,40C-24,54 12,60 48,78C40,104 14,98 -8,88C-26,80 -44,64 -48,40Z', rv: 'M-80,-24C-46,-40 -20,-26 -8,-2C-2,24 -10,46 -24,56C-58,42 -80,14 -80,-24Z' };
    var AD = { LM: 'M0,-58C8,-60 14,-56 19,-49', LAD: 'M19,-49C16,-18 24,24 36,68C39,80 37,88 30,91M20,-14C34,-8 44,6 50,24M23,14C34,20 40,32 44,46', LCX: 'M19,-49C38,-56 58,-46 65,-20C69,2 66,22 58,42', RCA: 'M-16,-58C-46,-52 -64,-26 -60,10C-56,34 -36,50 -16,60C2,68 16,76 27,87' }, A = {};
    Object.keys(AD).forEach(function (k) { A[k] = S('path', { d: AD[k], fill: 'none', stroke: 'var(--lesion)', 'stroke-width': 4.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, W); });
    var over = S('g', null, W), BP = { LAD: [18, -30], LCX: [44, -52], RCA: [-56, -28], LM: [8, -58], RCAd: [-52, 28], LADd: [24, 24] }, AT = { LAD: [30, 44], LCX: [66, -8], RCA: [-62, 2], LM: [8, -60], sep: [8, 14], ant: [34, 20], lat: [60, 10], inf: [2, 76], rv: [-44, 10], apex: [30, 90] };
    return { g: W, over: over, arts: A, at: function (n) { var a = AT[n] || n; return [cx + a[0] * s, cy + a[1] * s]; }, reg: function (k, c, op) { return S('path', { d: RD[k], fill: c || C.purple, 'fill-opacity': op == null ? .6 : op }, RG); }, clear: function () { RG.innerHTML = ''; over.innerHTML = ''; }, block: function (k) { var b = BP[k] || k, G2 = S('g', null, over); S('circle', { cx: b[0], cy: b[1], r: 7.5, fill: '#17110f', stroke: '#ffd75f', 'stroke-width': 2.2 }, G2); S('path', { d: 'M' + (b[0] - 3.4) + ',' + (b[1] - 3.4) + 'l6.8,6.8M' + (b[0] + 3.4) + ',' + (b[1] - 3.4) + 'l-6.8,6.8', stroke: '#ffd75f', 'stroke-width': 2 }, G2); return G2; } };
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
