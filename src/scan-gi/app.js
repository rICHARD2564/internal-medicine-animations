/* 内科学次重点 · 消化与理化：每病一张速查卡；内容按人卫《内科学》第 10 版第四篇、第九篇整理 */
(function () {
  'use strict';
  var A = window.Scan, H = A.H, S = A.S, T = A.T, K = A.K, C = A.C, Sh = window.Shell, M = window.Med;
  /* ---------- 图版小部件：不规则轮廓、分叶的胰腺、肝癌结节、开窗的腹部、肠袢 ---------- */
  function plBlob(x, y, r, seed, n, k) {   // 不规则团块；k 为扁度
    var P = [], i; function R() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; } R(); n = n || 10;
    for (i = 0; i < n; i++) { var a = i / n * 6.283 + (R() - .5) * .3, q = r * (.82 + R() * .34); P.push([x + Math.cos(a) * q, y + Math.sin(a) * q * (k || 1)]); }
    return Sh.smooth(P, true, .9);
  }
  function plPancreas(g, d, box, o) {   // 小叶状的腺体；box [x, y, 宽, 高]
    o = o || {}; var A = window.Atlas, mx = A.mx, DK = A.DK, PC = o.c || mx('#d9ab7c', 80, 'var(--pan)'), z = o.z || 5, q = A.solid(g, d, PC, { ao: z * 2.6, rim: z * .4, sw: Math.max(1, z * .22) }), s = '', sd = o.seed || 5, k = 0, x, y;
    function R() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } R();
    for (y = box[1]; y < box[1] + box[3] + z; y += z * 1.62, k++) for (x = box[0] + (k % 2) * z; x < box[0] + box[2] + z; x += z * 1.96) { var u = x + (R() - .5) * z * .7, v = y + (R() - .5) * z * .6, w = z * (.86 + R() * .34), h = w * .84; s += 'M' + (u - w).toFixed(1) + ',' + v.toFixed(1) + ' a' + w.toFixed(1) + ',' + h.toFixed(1) + ' 0 1 0 ' + (w * 2).toFixed(1) + ',0 a' + w.toFixed(1) + ',' + h.toFixed(1) + ' 0 1 0 ' + (-w * 2).toFixed(1) + ',0 Z'; }
    S('path', { d: d, fill: mx(PC, 68, DK) }, q.inner); S('path', { d: s, fill: PC, stroke: mx(PC, 50, DK), 'stroke-width': z * .15, 'stroke-opacity': .7, style: 'filter:' + Sh.fx('vol', Math.max(2, Math.round(z * .5))) }, q.inner);
    S('path', { d: d, fill: 'none', stroke: mx(PC, 24, DK), 'stroke-width': z * 3.2, class: 'at-ao', filter: A.blur(z), transform: 'translate(' + -z * .5 + ',' + -z * .7 + ')' }, q.inner); S('path', { d: d, fill: 'none', stroke: mx(PC, 34, '#fff'), 'stroke-width': z * .5, 'stroke-opacity': .5, class: 'at-rim', filter: A.blur(1), transform: 'translate(' + z * .4 + ',' + z * .5 + ')' }, q.inner);
    if (o.duct) { A.line(q.inner, o.duct, mx(PC, 40, DK), z * .85, .6); A.line(q.inner, o.duct, '#f3e2bd', z * .5, .95); } return q;
  }
  function plTumor(g, x, y, r, seed) {   // 肝癌结节：有包膜，切面多色镶嵌
    var A = window.Atlas, mx = A.mx, q = A.solid(g, plBlob(x, y, r, seed, 12), '#d3ab7c', { ao: r * .5, aoo: .5, rim: 2, sw: 1.8, edge: '#6d2a20' }), d = q.body.getAttribute('d');
    [[-.36, -.34, .42, '#dfc08f'], [.36, -.28, .4, '#b98f5e'], [.1, .4, .46, '#c4b277'], [-.46, .3, .34, '#b3584a'], [.5, .3, .28, '#e0c79c'], [.02, -.02, .3, '#a5664d']].forEach(function (p, i) { A.solid(q.inner, plBlob(x + p[0] * r, y + p[1] * r, p[2] * r, seed + 3 + i, 8), p[3], { ao: r * .2, rim: .9, sw: .7, edge: mx(p[3], 52, A.DK) }); });
    S('path', { d: d, fill: 'none', stroke: '#f0dfc6', 'stroke-width': 3.4, 'stroke-opacity': .62 }, q.inner); return q;
  }
  // 躯干正面 + 腹壁开窗。cav 腹腔轮廓；返回腹腔内的图层（已按轮廓裁切）
  function plAbdomen(g, cx, y0, y1, hw, cav, box) {
    var A = window.Atlas, SK = 'var(--skin)', dk = A.mx(SK, 42, '#4a1c10'), LT = '#fff4e6', id = 'ab' + Math.round(cx * 7 + y1), W = S('g', { class: 'flat', 'clip-path': 'url(#' + id + ')' }, g), H = y1 - y0, X = function (a) { return (cx + a * hw).toFixed(1); }, Y = function (v) { return (y0 + v * H).toFixed(1); }, p = function (a, v) { return X(a) + ',' + Y(v); };
    S('rect', { x: box[0], y: box[1], width: box[2], height: box[3], rx: 14 }, S('clipPath', { id: id }, W));
    var M = A.flesh(W, 5.5); S('path', { d: 'M' + p(-.8, -.1) + ' C' + p(-.84, .1) + ' ' + p(-1, .28) + ' ' + p(-1.02, .5) + ' C' + p(-1.03, .72) + ' ' + p(-.92, .86) + ' ' + p(-.9, 1.1) + ' L' + p(.9, 1.1) + ' C' + p(.92, .86) + ' ' + p(1.03, .72) + ' ' + p(1.02, .5) + ' C' + p(1, .28) + ' ' + p(.84, .1) + ' ' + p(.8, -.1) + ' Z' }, M);
    A.soft(W, 'M' + p(-.86, .16) + ' C' + p(-.95, .34) + ' ' + p(-.98, .6) + ' ' + p(-.88, .86), LT, 7, .24, 3.2); A.soft(W, 'M' + p(.9, .2) + ' C' + p(.98, .4) + ' ' + p(.98, .66) + ' ' + p(.86, .9), dk, 9, .28, 4.4); A.soft(W, 'M' + p(-.7, .93) + ' C' + p(-.5, 1) + ' ' + p(-.3, 1.05) + ' ' + p(-.12, 1.08) + ' M' + p(.7, .93) + ' C' + p(.5, 1) + ' ' + p(.3, 1.05) + ' ' + p(.12, 1.08), dk, 2.4, .34, 1.4);
    [[17, A.mx('var(--fat)', 60, A.DK)], [15, 'var(--fat)'], [9.4, A.mx('var(--musc)', 58, A.DK)], [8, 'var(--musc)'], [2.6, A.mx('var(--gut)', 62, '#fff')]].forEach(function (s) { S('path', { d: cav, fill: 'none', stroke: s[1], 'stroke-width': s[0], 'stroke-linejoin': 'round' }, W); });
    var q = A.solid(W, cav, 'var(--cavity)', { ao: 22, aoo: .75, rim: 0, sw: 1, edge: A.mx('var(--gut)', 46, A.DK) }); return { in: q.inner, W: W };
  }
  // 小肠袢：一圈圈环形皱襞
  function plBowel(g, d, w, c) {
    var A = window.Atlas; c = c || 'var(--gut)'; A.shade(g, d, 0, 2); var t = A.tube(g, d, w, c, { cap: 'round' }), p = S('path', { d: d, fill: 'none', stroke: A.mx(c, 44, A.DK), 'stroke-width': (w * .82).toFixed(1), 'stroke-dasharray': '1 ' + (w * .38).toFixed(1), 'stroke-opacity': .32 }, t); S('path', { d: d, fill: 'none', stroke: A.mx(c, 40, '#fff'), 'stroke-width': (w * .7).toFixed(1), 'stroke-dasharray': '.8 ' + (w * .38 + .2).toFixed(1), 'stroke-dashoffset': -1.2, 'stroke-opacity': .3 }, t); return p;
  }
  /* ---------- 柱状上皮一排：刷状缘、基底核、杯状细胞 ---------- */
  function plEpi(g, x, y, n, cw, ch, gap) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, MU = 'var(--muc)', G = S('g', { class: 'flat' }, g), i, s = ''; gap = gap == null ? 1.4 : gap;
    for (i = 0; i < n; i++) {
      var a = x + i * (cw + gap), b = a + cw, gb = i % 4 === 2, q = A.solid(G, 'M' + (a + 1) + ',' + (y + 3) + ' C' + (a + cw * .3) + ',' + y + ' ' + (b - cw * .3) + ',' + y + ' ' + (b - 1) + ',' + (y + 3) + ' C' + (b - cw * .03) + ',' + (y + ch * .4) + ' ' + (b - cw * .05) + ',' + (y + ch * .8) + ' ' + (b - cw * .08) + ',' + (y + ch) + ' H' + (a + cw * .08) + ' C' + (a + cw * .05) + ',' + (y + ch * .8) + ' ' + (a + cw * .03) + ',' + (y + ch * .4) + ' ' + (a + 1) + ',' + (y + 3) + ' Z', mx(MU, 88, '#fff1ea'), { ao: Math.min(12, cw * .3), aoo: .4, rim: 1.4, sw: 1 });
      if (gb) { A.solid(q.inner, A.ell(a + cw / 2, y + ch * .34, cw * .3, ch * .3), mx('#e9dff0', 82, MU), { ao: 5, rim: 1, sw: .8 }); }
      A.solid(q.inner, A.ell(a + cw / 2, y + ch * (gb ? .82 : .7), cw * (gb ? .22 : .2), ch * (gb ? .09 : .17)), '#7a4a86', { ao: 4, rim: 1, sw: .8 });
      if (!gb) for (var k = a + 3; k < b - 2; k += 2.4) s += 'M' + k.toFixed(1) + ',' + (y + 1.6) + 'v-3.6 ';
    }
    A.line(G, s, mx(MU, 60, '#fff'), 1.1, .9); A.line(G, 'M' + x + ',' + (y + ch + 1) + ' H' + (x + n * (cw + gap) - gap), mx('var(--sub)', 70, '#7a4a86'), 1.8, .8); return G;
  }
  /* ---------- 管壁各层的组织学纹理：黏膜（隐窝）、黏膜下层（胶原、小血管）、肌层（内环外纵）、浆膜、尿路上皮、脂肪 ---------- */
  function plLayer(g, kind, x, y, w, h, o) {
    o = o || {}; var A = window.Atlas, mx = A.mx, DK = A.DK, id = 'gl' + (plLayer.n = (plLayer.n || 0) + 1), sd = Math.round(x * 3 + y * 7 + w) % 997 + 3, i, j, a = '', b = '', c = '', d = '', cx, cy;
    function R() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } R(); R(); function n(v) { return v.toFixed(1); }
    function wave(yy, amp, len) { var s = 'M' + n(x - 6) + ',' + n(yy), k; for (k = x - 6; k < x + w + 6; k += len) s += ' q' + n(len / 4) + ',' + n(-amp) + ' ' + n(len / 2) + ',0 t' + n(len / 2) + ',0'; return s + ' '; }
    var G = S('g', { class: 'flat' }, g); S('rect', { x: x, y: y, width: w, height: h }, S('clipPath', { id: id }, G)); var I = S('g', { 'clip-path': 'url(#' + id + ')' }, G), MU = 'var(--muc)', SU = o.c || 'var(--sub)', MS = 'var(--mus)', q = function (col) { S('rect', { x: x, y: y, width: w, height: h, fill: col }, I); };
    if (kind === 'muc') {
      q(MU); var st = Math.max(8, Math.min(17, h * .44)), dp = h * .7;
      for (cx = x + st * .5; cx < x + w + st; cx += st) { var e = (R() - .5) * st * .14, z = dp * (.9 + R() * .16); a += 'M' + n(cx) + ',' + n(y - 1) + ' q' + n(e) + ',' + n(z * .5) + ' ' + n(e) + ',' + n(z) + ' '; b += 'M' + n(cx - st * .27) + ',' + n(y + 2) + ' q' + n(e) + ',' + n(z * .5) + ' ' + n(e) + ',' + n(z) + ' M' + n(cx + st * .27) + ',' + n(y + 2) + ' q' + n(e) + ',' + n(z * .5) + ' ' + n(e) + ',' + n(z) + ' '; }
      A.line(I, a, mx(MU, 70, '#fff1ea'), st * .72); var t = A.line(I, b, '#5a2f5e', Math.max(1.3, st * .13), .85); t.setAttribute('stroke-dasharray', n(st * .16) + ' ' + n(st * .2)); t.setAttribute('stroke-linecap', 'butt'); A.line(I, a, mx(MU, 40, DK), Math.max(.8, st * .1), .75);
      A.line(I, 'M' + x + ',' + (y + 1) + ' H' + (x + w), mx(MU, 62, '#fff1ea'), 2.6, .9); A.line(I, wave(y + h - 1.6, .8, 26), mx(MS, 70, DK), 2.2, .8);
    } else if (kind === 'sub') {
      q(SU); for (i = 0; i < Math.max(3, h / 5); i++) a += wave(y + (i + .5) * h / Math.max(3, h / 5) + (R() - .5) * 2, 1.4 + R() * 1.8, 22 + R() * 20); A.line(I, a, mx(SU, 66, DK), .9, .5); A.line(I, a, '#fff', .7, .22).setAttribute('transform', 'translate(0,1.4)');
      for (i = 0; i < w * h / 1500 + 1; i++) { cx = x + 10 + R() * (w - 20); cy = y + h * (.3 + R() * .4); var r = Math.min(h * .24, 3 + R() * 3); if (o.skip && o.skip(cx, cy)) continue; if (i % 2) { S('ellipse', { cx: n(cx), cy: n(cy), rx: n(r * 1.5), ry: n(r * .86), fill: mx('var(--vein)', 72, DK), stroke: mx(SU, 50, DK), 'stroke-width': .9 }, I); } else { S('circle', { cx: n(cx), cy: n(cy), r: n(r), fill: mx('var(--blood)', 80, DK), stroke: mx('var(--blood)', 44, '#f2c9bb'), 'stroke-width': n(r * .42) }, I); } }
    } else if (kind === 'mus') {
      q(MS); var m = y + h * .58, sp = 4.4; for (cy = y + 3; cy < m - 1; cy += sp) for (cx = x + (Math.round((cy - y) / sp) % 2) * 5; cx < x + w; cx += 10.5) a += 'M' + n(cx + R() * 2) + ',' + n(cy + (R() - .5) * 1.4) + 'h' + n(4 + R() * 3); A.line(I, a, mx(MS, 62, DK), 2.3, .5); A.line(I, a, mx(MS, 60, '#ffd9c8'), .8, .42).setAttribute('transform', 'translate(-.4,-.9)');
      for (cy = m + 3; cy < y + h; cy += 3.8) b += wave(cy, .7, 46 + R() * 20); A.line(I, b, mx(MS, 58, DK), 1.2, .5); A.line(I, wave(m, .7, 40), mx(SU, 60, MS), 2, .8);
      for (i = 0; i < w / 70; i++) c += 'M' + n(x + 20 + i * 70 + R() * 20) + ',' + n(m) + 'h' + n(5 + R() * 5); A.line(I, c, '#d9b46a', 3.4, .85);
    } else if (kind === 'ser') {
      q('var(--ser)'); for (cx = x; cx < x + w; cx += 7) a += 'M' + n(cx + R() * 3) + ',' + n(y + h * (.3 + R() * .3)) + 'h' + n(3 + R() * 3); A.line(I, a, mx('var(--ser)', 60, DK), 1, .5); A.line(I, 'M' + x + ',' + (y + h - .8) + ' H' + (x + w), mx('var(--ser)', 60, '#fff'), 1.6, .8);
    } else if (kind === 'uro') {   // 尿路上皮：几层细胞核，表面是大的伞细胞
      q(MU); var rows = Math.max(3, Math.round(h / 6)); for (j = 0; j < rows; j++) for (cx = x + (j % 2) * 4 + 2; cx < x + w; cx += j ? 8 : 15) (j ? (a += 'M' + n(cx + R() * 2) + ',' + n(y + (j + .55) * h / rows + (R() - .5)) + 'h2.4 ') : (b += 'M' + n(cx + 4) + ',' + n(y + h / rows * .5) + 'h4 ')); A.line(I, a, '#5a2f5e', 2.6, .8); A.line(I, b, '#5a2f5e', 3, .75);
      for (cx = x; cx < x + w; cx += 15) c += 'M' + n(cx) + ',' + n(y - 1) + 'v' + n(h / rows) + ' '; A.line(I, c, mx(MU, 58, DK), .9, .6); A.line(I, 'M' + x + ',' + (y + h - .6) + 'H' + (x + w), mx(MU, 48, DK), 1.4, .8);
    } else if (kind === 'fat') {
      var F = o.c || 'var(--fat)'; q(mx(F, 74, DK)); for (cy = y + 3; cy < y + h + 6; cy += 8.4) for (cx = x + (Math.round((cy - y) / 8.4) % 2) * 5; cx < x + w + 6; cx += 10) { var rr = 4.3 + R() * 1.1; a += 'M' + n(cx - rr) + ',' + n(cy) + 'a' + n(rr) + ',' + n(rr * .86) + ' 0 1 0 ' + n(rr * 2) + ',0a' + n(rr) + ',' + n(rr * .86) + ' 0 1 0 ' + n(-rr * 2) + ',0Z'; } S('path', { d: a, fill: F, stroke: mx(F, 58, DK), 'stroke-width': .8 }, I);
    } else if (kind === 'lp') {   // 疏松结缔组织
      q(SU); for (i = 0; i < 7; i++) a += wave(y + 4 + i * (h - 6) / 6.5, 2.6 + R() * 2, 40 + R() * 26); A.line(I, a, mx(SU, 70, DK), 1.1, .45); for (i = 0; i < w / 34; i++) b += 'M' + n(x + 12 + i * 34 + R() * 16) + ',' + n(y + 8 + R() * (h - 16)) + 'l6,' + n((R() - .5) * 3); A.line(I, b, '#6b4a7a', 2.8, .5);
    }
    if (o.edge !== false) { A.line(G, 'M' + x + ',' + y + ' H' + (x + w), mx(DK, 60, 'transparent'), 1, .3); } A.soft(I, 'M' + (x - 4) + ',' + (y + h) + ' H' + (x + w + 4), DK, Math.min(9, h * .3), .2, 2.4); return G;
  }
  // 溃疡、坏死腔：不整齐的边缘、坏死苔、内侧暗
  function plUlcer(g, d, o) { o = o || {}; var A = window.Atlas; S('path', { d: d, fill: 'none', stroke: A.mx('var(--ulc)', 40, '#d6b87a'), 'stroke-width': 5, 'stroke-linejoin': 'round', class: 'flat' }, g); return A.solid(g, d, o.c || 'var(--ulc)', { ao: o.ao || 10, aoo: .6, rim: 1.4, sw: 1.2, edge: A.mx('#a3557a', 60, A.DK) }); }
  var G1 = '食管、胃肠', G2 = '肝', G3 = '胆与胰', G4 = '理化因素';

  var D = [
    { id: 'esoca', name: '食管癌', short: '食管癌', group: G1, p: '第 10 版 p366–368',
      rows: [
        ['病因', '亚硝胺、真菌毒素、粗糙过烫的饮食、烟酒；慢性食管病；太行山等地高发'],
        ['分型', '中段最多，下段次之；我国约 90% 是鳞癌，腺癌多和 Barrett 食管有关；主要转移方式：淋巴'],
        ['表现', '早期：吞咽时哽噎、胸骨后不适；中晚期：进行性吞咽困难，先固体后液体；反流、消瘦；声嘶提示侵犯喉返神经'],
        ['诊断', '首选胃镜 + 活检；钡剂造影：黏膜破坏、管腔狭窄、充盈缺损；CT 分期；超声内镜看深度'],
        ['治疗', '早期：内镜下切除；能切的手术；放疗、化疗；晚期狭窄放支架']
      ],
      key: '中老年 + 进行性吞咽困难（先硬后软再到水） → 食管癌，胃镜活检',
      mix: '贲门失弛缓症：吞咽困难时好时坏、鸟嘴征；反流性食管炎：烧心为主，病程长；食管良性狭窄：有误吞腐蚀剂史。',
      fig: function (F, q) {
        H.cap(F, '管子越来越窄'); [['早期', 0, '米饭有点噎'], ['中期', 13, '只能喝粥'], ['晚期', 22, '水也咽不下']].forEach(function (r, i) { var g = S('g', null, F), x = 66 + i * 120, y = 54; var AX = window.Atlas, TW = S('g', { class: 'flat' }, g), TB = function (s, h) { var p = [], n = 9, k, top = y + 110 - h / 2; for (k = 0; k <= n; k++) p.push([x - s * (20 - Math.sin(k / n * Math.PI) * r[1] * (.86 + .22 * Math.sin(k * 2.7 + (s > 0 ? 0 : 1.4)))), top + h * k / n]); AX.solid(TW, 'M' + (x - s * 28) + ',' + (top - 4) + ' L' + p.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' L') + ' L' + (x - s * 28) + ',' + (top + h + 4) + ' Z', '#8e3a55', { ao: 8, aoo: .5, rim: 2, sw: 1.3, edge: '#4d1a2c' }); }; S('rect', { x: x - 20, y: y, width: 40, height: 210, fill: 'var(--pan2)' }, TW); [1, -1].forEach(function (s) { AX.tube(TW, 'M' + (x - s * 29) + ',' + y + ' V' + (y + 210), 11, 'var(--musc)'); AX.line(TW, 'M' + (x - s * 22.500) + ',' + y + ' V' + (y + 210), 'var(--sub)', 2.6); AX.line(TW, 'M' + (x - s * 20) + ',' + y + ' V' + (y + 210), 'var(--muc)', 3.4); }); if (r[1]) { TB(1, 84); TB(-1, 70); } else AX.solid(TW, 'M' + (x - 24) + ',' + (y + 92) + ' C' + (x - 14) + ',' + (y + 96) + ' ' + (x - 11) + ',' + (y + 104) + ' ' + (x - 13) + ',' + (y + 112) + ' C' + (x - 14) + ',' + (y + 120) + ' ' + (x - 18) + ',' + (y + 124) + ' ' + (x - 24) + ',' + (y + 126) + ' Z', '#8e3a55', { ao: 5, rim: 1.4, sw: 1.1, edge: '#4d1a2c' }); K.text(g, x, 288, r[0], { size: 15, bold: true, anchor: 'middle', color: C.red }); K.text(g, x, 308, r[2], { size: 13, anchor: 'middle' }); q.show(g, 300 + i * 900); });
        var b = [66, 186, 306].map(function (x, i) { return S('circle', { cx: x, cy: 60, r: [10, 7, 4][i], fill: [C.amber, C.orange, C.blue][i], opacity: 0 }, F); }); q.tick = function (t) { b.forEach(function (c, i) { var u = ((t - i * 300) % 2600) / 2600, stop = [1, .42, .3][i], v = Math.min(u * 1.15, stop); c.setAttribute('cy', (62 + v * 190).toFixed(1)); c.setAttribute('opacity', t > 300 + i * 900 ? 1 : 0); }); };
        H.card(F, q, 326, '钡餐鉴别', ['食管癌：黏膜破坏、管壁僵硬', '贲门失弛缓：光滑，下端像鸟嘴'], C.blue, 3400, { size: 13.5, tsize: 15 }); H.foot(F, '四个字：先固后液', C.orange);
      } },
    { id: 'func', name: '功能性消化不良与肠易激综合征', short: '功能性胃肠病', group: G1, p: '第 10 版 p398–401',
      rows: [
        ['定义', '有症状，但胃镜、肠镜和化验都查不出器质性病变；症状出现 ≥6 个月，近 3 个月符合标准'],
        ['表现', '功能性消化不良：餐后饱胀、早饱（餐后不适型）；上腹痛、烧灼（上腹痛型）'],
        ['表现', '肠易激：腹痛和排便有关，排便后缓解；排便次数或性状改变；一般不会夜间痛醒，没有便血、消瘦'],
        ['诊断', '排除性诊断。报警症状：年纪大才新发、便血、贫血、消瘦、发热、腹块、夜间腹泻 → 一定做内镜'],
        ['治疗', '消化不良：上腹痛型用抑酸药，餐后不适型用促动力药；肠易激：解痉药（匹维溴铵），腹泻用洛哌丁胺、蒙脱石散，便秘用聚乙二醇；抗抑郁药、心理治疗']
      ],
      key: '腹痛排便后缓解 + 肠镜正常 + 没有报警症状 → 肠易激综合征',
      mix: '溃疡性结肠炎：黏液脓血便、里急后重；结直肠癌：年龄大、便血、贫血；甲亢：腹泻不痛、消瘦。',
      fig: function (F, q) {
        H.cap(F, '管子没坏，是“信号”出了问题'); var s = M.stomach(F, 122, 158, .74, {}), g = S('g', null, F); K.text(g, 100, 262, '消化不良', { size: 15, bold: true, anchor: 'middle', color: C.orange }); K.text(g, 100, 282, '排空慢、撑不开', { size: 13, anchor: 'middle' }); q.show(g, 700); var c = M.colon(F, 276, 160, .74, {}), h = S('g', null, F); K.text(h, 276, 262, '肠易激', { size: 15, bold: true, anchor: 'middle', color: C.purple }); K.text(h, 276, 282, '内脏过敏、动力乱', { size: 13, anchor: 'middle' }); q.show(h, 1300); var hot = c.seg(['SI', 'DE'], C.purple, .5); q.tick = function (t) { hot.setAttribute('opacity', (t < 1300 ? 0 : .5 + .5 * Math.sin(t / 240)).toFixed(2)); };
        H.tab(F, q, 298, [112, 118, 118], ['报警症状', '有', '没有'], [['便血、贫血、消瘦', '立刻做内镜', '可先对症'], ['夜间腹泻、发热', '找器质性病', '像功能性']], 2300, { rh: 42, hh: 28 }); H.foot(F, '先排除，再安慰', C.green);
      } },
    { id: 'crc', name: '结直肠癌', short: '结直肠癌', group: G1, p: '第 10 版 p395–397',
      rows: [
        ['病因', '腺瘤是最主要的癌前病变：≥10 mm、绒毛结构 >25%、高级别上皮内瘤变是进展性腺瘤；高脂红肉、少纤维；家族性腺瘤性息肉病、Lynch 综合征；溃疡性结肠炎'],
        ['表现', '最早：排便习惯和粪便性状改变。右侧：贫血、包块、全身症状；左侧：便血、便秘、肠梗阻'],
        ['诊断', '结肠镜 + 活检确诊；粪便隐血用来筛查；直肠指检能摸到大多数直肠癌；癌胚抗原看疗效和复发'],
        ['治疗', '根治手术；早期黏膜内癌可内镜切除；中晚期加化疗、靶向药；术后 3～6 个月首次复查肠镜'],
        ['预防', '50 岁以后筛查；切掉腺瘤；多纤维、戒烟限酒']
      ],
      key: '右半：贫血 + 包块；左半：便血 + 梗阻；确诊靠结肠镜活检',
      mix: '痔：鲜血滴在便后，不混合；溃疡性结肠炎：年轻、黏液脓血、病程长；肠结核、克罗恩病：右下腹、年轻。',
      fig: function (F, q) {
        H.cap(F, '左右两边，两种样子'); var c = M.colon(F, 190, 182, 1.08, {}); q.show(c.seg(['CE', 'AS', 'HF'], C.blue, .55), 500); q.show(c.seg(['DE', 'SI', 'RE'], C.red, .55), 1500); var a = K.card(F, 14, 312, 166, 0, '右侧', ['肠腔宽、粪便稀', '贫血、乏力', '右下腹包块'], { color: C.blue, size: 13.5, tsize: 16 }), b = K.card(F, 192, 312, 166, 0, '左侧', ['肠腔窄、粪便硬', '便血、大便变细', '容易梗阻'], { color: C.red, size: 13.5, tsize: 16 }); q.show(a.g, 1000); q.show(b.g, 2000); H.foot(F, '腺瘤 → 癌：约十年，切掉就断了路', C.green);
      } },
    { id: 'diar', name: '慢性腹泻', short: '慢性腹泻', group: G1, p: '第 10 版 p455–457',
      rows: [
        ['定义', '每天 >3 次，或粪便 >200 g/天，或含水 >85%；≥4 周算慢性'],
        ['分型', '渗透性：禁食就停（乳糖不耐受、泻药）'],
        ['分型', '分泌性：禁食 48 小时还拉，每天 >1 L，水样、无脓血（霍乱、胃泌素瘤、VIP 瘤）'],
        ['分型', '渗出性：脓血便（菌痢、溃疡性结肠炎、肿瘤）；动力性：肠子跑太快（甲亢、肠易激）'],
        ['诊断', '小肠性：脐周痛、量多、水样或脂肪泻；结肠性：下腹痛、量少次多、黏液脓血、里急后重。粪便常规、培养，肠镜'],
        ['治疗', '病因治疗；补液、补钾；感染性腹泻急性期别急着止泻']
      ],
      key: '禁食就停是渗透性，禁食还拉是分泌性，有脓血是渗出性',
      mix: '便秘：每周 <3 次；老年人新出现便秘要查肠癌。',
      fig: function (F, q) {
        H.cap(F, '四种拉法'); [['渗透性', C.blue, '高渗食物吸水', '禁食就停'], ['分泌性', C.teal, '黏膜自己出水', '禁食还拉'], ['渗出性', C.red, '溃疡渗血渗脓', '脓血便'], ['动力性', C.orange, '跑得太快', '来不及吸收']].forEach(function (r, i) { var y = 48 + i * 100, g = S('g', null, F); S('rect', { x: 12, y: y, width: 348, height: 90, rx: 12, fill: K.mix(r[1], 8), stroke: K.mix(r[1], 50) }, g); S('rect', { x: 26, y: y + 20, width: 170, height: 50, fill: 'var(--pan2)' }, g); plEpi(S('g', { transform: 'translate(0,' + (2 * y + 28) + ') scale(1,-1)' }, g), 26, y + 8, 14, 11, 14, 1.200); plEpi(g, 26, y + 69, 14, 11, 14, 1.200); if (i === 0) for (var k = 0; k < 7; k++) S('rect', { x: 42 + k * 22, y: y + 38, width: 11, height: 11, rx: 2, fill: C.amber }, g); if (i < 2) for (k = 0; k < 4; k++) { K.arrow(g, 48 + k * 40, y + 20, 48 + k * 40, y + 34, { color: r[1], w: 2.2, hl: 6, hw: 4 }); K.arrow(g, 48 + k * 40, y + 70, 48 + k * 40, y + 56, { color: r[1], w: 2.2, hl: 6, hw: 4 }); } if (i === 2) { plUlcer(g, 'M58,' + (y + 67) + 'q16,16 32,0Z', { ao: 5 }); plUlcer(g, 'M126,' + (y + 67) + 'q16,16 32,0Z', { ao: 5 }); [66, 78, 134, 148].forEach(function (x) { S('circle', { cx: x, cy: y + 54, r: 4.4, fill: C.red }, g); }); } if (i === 3) [40, 88, 136].forEach(function (x) { K.arrow(g, x, y + 45, x + 40, y + 45, { color: r[1], w: 4 }); }); K.text(g, 210, y + 30, r[0], { size: 16.5, bold: true, color: r[1] }); K.text(g, 210, y + 53, r[2], { size: 13.5 }); K.text(g, 210, y + 74, r[3], { size: 14, bold: true }); q.show(g, 300 + i * 800); });
      } },
    { id: 'vhep', name: '病毒性肝炎', short: '病毒性肝炎', group: G2, p: '第 10 版 p402–404',
      rows: [
        ['传播', '甲、戊：粪-口，急性、多不慢性化；乙、丙、丁：血液、母婴、性接触，可慢性化'],
        ['病原', '只有乙肝是 DNA 病毒；丙肝最容易慢性化；丁肝必须跟着乙肝'],
        ['诊断', '表面抗原阳性：正在感染；表面抗体：有保护；e 抗原、HBV-DNA：复制活跃、传染性强；核心抗体 IgM：急性或活动'],
        ['治疗', '甲、戊、急性乙肝一般不抗病毒。慢性乙肝：e 抗原阳性 DNA ≥20 000 U/ml，阴性 ≥2 000 U/ml，ALT ≥2 倍；肝硬化一律抗病毒。首选恩替卡韦、替诺福韦或长效干扰素（肝硬化禁用干扰素）'],
        ['预防', '甲、乙、戊肝有疫苗；丙肝没有疫苗，但凡是 RNA 阳性都用直接抗病毒药，能治愈；孕妇得戊肝易变重症']
      ],
      key: '乙肝是我国肝硬化、肝癌最主要病因；肝硬化不管 DNA 多少都要抗病毒（2024-01 考过 HBV）',
      mix: '“大三阳”= 表面抗原 + e 抗原 + 核心抗体；“小三阳”= 表面抗原 + e 抗体 + 核心抗体；只有表面抗体 = 打过疫苗。',
      fig: function (F, q) {
        H.cap(F, '五种肝炎病毒'); H.tab(F, q, 44, [58, 70, 104, 116], ['', '核酸', '传播', '慢性化'], [['甲', 'RNA', '粪-口', '不会'], ['乙', 'DNA', '血、母婴、性', '会'], ['丙', 'RNA', '血液为主', '最容易'], ['丁', 'RNA', '跟着乙肝', '会'], ['戊', 'RNA', '粪-口', '很少']], 400, { rh: 31, hh: 28 });
        H.tab(F, q, 246, [128, 44, 44, 44, 44, 44], ['乙肝五项', '表抗原', '表抗体', 'e 抗原', 'e 抗体', '核抗体'], [['大三阳', '＋', '－', '＋', '－', '＋'], ['小三阳', '＋', '－', '－', '＋', '＋'], ['打过疫苗', '－', '＋', '－', '－', '－'], ['得过已好', '－', '＋', '－', '±', '＋']], 2200, { rh: 31, hh: 40, size: 12.5 }); H.foot(F, '乙肝是唯一的 DNA 病毒', C.red);
      } },
    { id: 'fatty', name: '脂肪性肝病', short: '脂肪性肝病', group: G2, p: '第 10 版 p405–408',
      rows: [
        ['病因', '非酒精性：肥胖、2 型糖尿病、高脂血症（胰岛素抵抗）。酒精性：每天乙醇男 ≥40 g、女 ≥20 g，>5 年；或 2 周内每天 >80 g'],
        ['分型', '单纯脂肪肝 → 脂肪性肝炎 → 肝纤维化 → 肝硬化，前面几步都可逆'],
        ['诊断', '非酒精性：乙醇男 <140 g/周、女 <70 g/周 + 超声脂肪肝 + 排除其他；多为 ALT > AST。酒精性：AST/ALT >2，γ-GT 高，平均红细胞体积大'],
        ['治疗', '非酒精性：减重（降 3%～5% 改善脂肪变，7%～10% 改善炎症）、运动，治糖尿病和血脂。酒精性：戒酒是最重要的'],
        ['管理', '酒精性：补 B 族维生素，防戒断；重症酒精性肝炎可用激素']
      ],
      key: 'AST/ALT >2 + 长期饮酒 → 酒精性；肥胖糖尿病 + ALT 为主 → 非酒精性；治疗：戒酒、减重',
      mix: '病毒性肝炎：ALT > AST，病毒标志物阳性；药物性：有用药史。',
      fig: function (F, q) {
        H.cap(F, '肝一步步变差'); [['单纯脂肪肝', 0, 16, C.amber], ['脂肪性肝炎', 0, 24, C.orange], ['肝硬化', 1, 6, C.deep]].forEach(function (r, i) { var g = S('g', null, F), y = 92 + i * 96, L = M.liver(g, 112, y, .82, { nod: r[1], gb: false, seed: 5 + i, fill: i < 2 ? K.mix(C.amber, 26 + i * 6) : undefined }), R = M.rnd(3 + i); for (var k = 0; k < r[2]; k++) S('circle', { cx: -80 + R() * 130, cy: -40 + R() * 62, r: 3 + R() * 4.6, fill: '#ffe9a8', stroke: '#b78a24', 'stroke-width': .9 }, L.over); if (i === 1) for (k = 0; k < 14; k++) S('circle', { cx: -76 + R() * 126, cy: -38 + R() * 58, r: 2.4, fill: C.red }, L.over); K.text(g, 214, y - 6, r[0], { size: 16, bold: true, color: r[3] }); K.text(g, 214, y + 16, ['脂肪滴塞满肝细胞', '再加炎症、坏死', '假小叶形成'][i], { size: 13 }); if (i) K.arrow(F, 112, y - 56, 112, y - 44, { color: C.mut }); q.show(g, 400 + i * 1000); });
        H.tab(F, q, 344, [106, 121, 121], ['', '酒精性', '非酒精性'], [['AST/ALT', '>2', '多 <1'], ['最重要治疗', '戒酒', '减重']], 3200, { rh: 32, hh: 28 });
      } },
    { id: 'dili', name: '药物性肝病', short: '药物性肝病', group: G2, p: '第 10 版 p415–416',
      rows: [
        ['病因', '抗结核药（异烟肼、利福平、吡嗪酰胺）、对乙酰氨基酚、抗肿瘤药、中草药和保健品'],
        ['分型', 'R =（ALT/上限）÷（ALP/上限）。肝细胞型：R ≥5；胆汁淤积型：R ≤2；混合型：2～5'],
        ['诊断', '用药史 + 排除其他肝病 + 停药后好转；用 RUCAM 评分；超过 6 个月算慢性'],
        ['治疗', '首先停药，别再用同类药；还原型谷胱甘肽、甘草酸、多烯磷脂酰胆碱；胆汁淤积用熊去氧胆酸、腺苷蛋氨酸；重的用 N-乙酰半胱氨酸'],
        ['管理', '对乙酰氨基酚过量：尽早用 N-乙酰半胱氨酸']
      ],
      key: '服药 + 转氨酶高 + 病毒标志物阴性 → 停药是第一步；R 值分型',
      mix: '自身免疫性肝炎：女性、IgG 高、抗核抗体和抗平滑肌抗体阳性，用激素。',
      fig: function (F, q) {
        H.cap(F, 'R 值怎么用'); var b = S('g', null, F); S('rect', { x: 20, y: 48, width: 332, height: 74, rx: 12, fill: K.mix(C.blue, 9), stroke: K.mix(C.blue, 50) }, b); K.text(b, 186, 78, 'R =（ALT ÷ 上限）÷（ALP ÷ 上限）', { size: 15.5, bold: true, anchor: 'middle' }); K.text(b, 186, 104, '例：ALT 10 倍上限，ALP 1 倍上限 → R = 10', { size: 13, anchor: 'middle' }); q.show(b, 300);
        var y = 172, g = S('g', null, F); [[24, 130, C.amber, '胆汁淤积型', 'R ≤2'], [134, 238, C.purple, '混合型', '2～5'], [242, 348, C.red, '肝细胞型', 'R ≥5']].forEach(function (z) { S('rect', { x: z[0], y: y, width: z[1] - z[0], height: 44, rx: 8, fill: K.mix(z[2], 34), stroke: z[2] }, g); K.text(g, (z[0] + z[1]) / 2, y + 28, z[3], { size: 14.5, bold: true, anchor: 'middle' }); K.text(g, (z[0] + z[1]) / 2, y + 66, z[4], { size: 14.5, bold: true, anchor: 'middle', color: z[2] }); }); q.show(g, 1200); var ar = S('path', { d: 'M0,-14l9,14h-18Z', fill: C.acc, transform: 'translate(40,170) rotate(180)' }, F); q.show(ar, 1500); q.tick = function (t) { var k = Sh.ease((t - 1700) / 1800); ar.setAttribute('transform', 'translate(' + (40 + 266 * k).toFixed(1) + ',154) rotate(180)'); };
        H.card(F, q, 256, '常见元凶', ['抗结核药：每月查肝功能', '对乙酰氨基酚：成人一次 >7.5 g 就危险', '中草药、减肥药、保健品'], C.orange, 2600, { size: 13.5, tsize: 15 }); H.card(F, q, 382, '第一步永远是停药', '再决定要不要保肝药', C.green, 3600, { size: 13.5, tsize: 15 });
      } },
    { id: 'alf', name: '急性肝衰竭', short: '急性肝衰竭', group: G2, p: '第 10 版 p432–433',
      rows: [
        ['病因', '我国首位是乙肝病毒；还有药物（对乙酰氨基酚、抗结核药）、毒蕈、自身免疫、休克'],
        ['诊断', '急性起病，2 周内出现 2 度以上肝性脑病，加上：极度乏力和严重消化道症状；胆红素 ≥171 μmol/L，快速上升，酶胆分离；凝血酶原活动度 ≤40%（INR ≥1.5）；肝进行性缩小'],
        ['并发症', '肝性脑病、脑水肿、感染、出血、肝肾综合征、低血糖'],
        ['治疗', '去病因：乙肝用核苷类药；对乙酰氨基酚用 N-乙酰半胱氨酸；毒蕈用青霉素、水飞蓟素；甘露醇降颅压；人工肝过渡；最有效的是肝移植']
      ],
      key: '凝血酶原活动度 ≤40% + 肝性脑病 + 黄疸飞涨、转氨酶反而下降 → 肝衰竭',
      mix: '淤胆型肝炎：黄疸深但消化道症状轻、凝血正常、瘙痒明显；胆道梗阻：发热腹痛，胆管扩张。',
      fig: function (F, q) {
        H.cap(F, '酶胆分离：不是好转，是没细胞可坏了'); var ch = K.chart(F, { x: 40, y: 62, w: 312, h: 176, x0: 0, x1: 14, y0: 0, y1: 100, noY: true, xticks: [[0, '起病'], [7, '1 周'], [14, '2 周']], tsize: 12.5, series: [{ pts: [[0, 10], [2, 62], [4, 92], [6, 76], [9, 34], [12, 15], [14, 10]], color: C.blue, width: 3.8, label: 'ALT 掉下来', lpos: [9.7, 8] }, { pts: [[0, 5], [3, 18], [6, 44], [9, 70], [12, 88], [14, 95]], color: C.amber, width: 3.8, label: '胆红素往上冲', lpos: [8.4, 92] }] });
        var g = S('g', null, F); K.text(g, 24, 284, '凝血酶原活动度', { size: 14.5, bold: true }); S('rect', { x: 24, y: 294, width: 324, height: 24, rx: 7, fill: 'var(--pan2)' }, g); S('path', { d: 'M31,294H154V318H31q-7,0 -7,-7V301q0,-7 7,-7Z', fill: K.mix(C.red, 60) }, g); S('path', { d: 'M154,288V324', stroke: 'var(--ink)', 'stroke-width': 2.4 }, g); K.text(g, 154, 342, '40%', { size: 14, bold: true, anchor: 'middle' }); K.text(g, 88, 311, '肝衰竭', { size: 13.5, bold: true, anchor: 'middle' }); K.text(g, 250, 311, '越低越重', { size: 13, anchor: 'middle' }); q.show(g, 2800); H.card(F, q, 360, '判断预后最灵', '凝血酶原活动度（或 INR），不是转氨酶', C.red, 3600, { size: 13.5, tsize: 15 }); q.tick = function (t) { ch.to((t - 500) / 3000 * 14, false); };
      } },
    { id: 'stone', name: '胆石症与急性胆管炎', short: '胆石胆管炎', group: G3, p: '第 10 版 p434–437',
      rows: [
        ['表现', '胆囊结石：油腻饮食后右上腹绞痛，放射到右肩；急性胆囊炎：持续痛、发热、Murphy 征阳性'],
        ['表现', '胆总管结石合并胆管炎：Charcot 三联征 = 腹痛 + 寒战高热 + 黄疸；再加休克 + 神志改变 = Reynolds 五联征，提示急性梗阻性化脓性胆管炎'],
        ['诊断', '首选腹部超声；胆管结石无创首选磁共振胰胆管成像；内镜逆行胰胆管造影能诊断也能取石'],
        ['治疗', '有症状的胆囊结石：腹腔镜胆囊切除；胆管炎：抗生素（覆盖革兰阴性菌和厌氧菌）+ 解痉；化脓性：立即胆道减压引流'],
        ['并发症', '胆源性胰腺炎、肝脓肿、Mirizzi 综合征、胆囊穿孔']
      ],
      key: '腹痛 + 寒战高热 + 黄疸 → 胆管炎；加休克和昏迷 → 立即减压引流',
      mix: '急性肝炎：黄疸但无寒战绞痛；胰头癌：无痛性进行性黄疸、胆囊大而不痛。',
      fig: function (F, q) {
        H.cap(F, '石头卡在哪儿，病就在哪儿'); var g = S('g', null, F), e = K.mix(C.green, 75), f = K.mix(C.green, 26); S('path', { d: 'M92,72L170,128M262,66L176,128M173,124V318', stroke: e, 'stroke-width': 17, fill: 'none', 'stroke-linecap': 'round' }, g); S('path', { d: 'M92,72L170,128M262,66L176,128M173,124V318', stroke: f, 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round' }, g); S('path', { d: 'M166,186C140,170 128,176 112,192C84,206 66,250 88,268C112,280 128,246 132,216C138,200 150,198 166,200', fill: f, stroke: e, 'stroke-width': 3 }, g); q.show(g, 100);
        [[98, 240, '胆囊结石', '绞痛', C.amber, 24, 300, 700], [173, 206, '胆总管结石', '三联征', C.orange, 206, 196, 1700], [173, 306, '壶腹', '胰腺炎', C.red, 206, 304, 2600]].forEach(function (s) { var h = S('g', null, F); S('path', { d: 'M' + (s[0] - 9) + ',' + s[1] + 'l5,-8 9,0 5,8 -5,8 -9,0Z', fill: '#c9a24a', stroke: '#6b4f14', 'stroke-width': 1.6 }, h); if (s[0] === 98) { K.text(h, s[5], s[6], s[2], { size: 15, bold: true, color: s[4] }); K.text(h, s[5], s[6] + 19, s[3], { size: 13 }); } else { K.text(h, s[5], s[6], s[2], { size: 15, bold: true, color: s[4] }); K.text(h, s[5], s[6] + 19, s[3], { size: 13 }); } q.show(h, s[7]); });
        var P = S('g', null, F); [['腹痛', C.amber], ['寒战高热', C.orange], ['黄疸', C.amber], ['休克', C.red], ['神志改变', C.red]].forEach(function (r, i) { var x = 14 + i * 70; S('rect', { x: x, y: 350, width: 64, height: 40, rx: 9, fill: K.mix(r[1], 22), stroke: r[1] }, P); K.text(P, x + 32, 375, r[0], { size: 13, bold: true, anchor: 'middle' }); }); S('path', { d: 'M14,398v7H218v-7M14,416v7H358v-7', stroke: 'var(--mut)', 'stroke-width': 1.8, fill: 'none' }, P); K.text(P, 288, 409, 'Charcot 三联征', { size: 13, bold: true, anchor: 'middle', color: C.orange }); K.text(P, 186, 442, 'Reynolds 五联征：立即减压', { size: 14, bold: true, anchor: 'middle', color: C.red }); q.show(P, 3500);
      } },
    { id: 'panca', name: '胰腺癌', short: '胰腺癌', group: G3, p: '第 10 版 p450–451',
      rows: [
        ['病因', '长期大量吸烟、肥胖、慢性胰腺炎、糖尿病、家族史；约 90% 是导管细胞癌，胰头最多'],
        ['表现', '上腹痛：仰卧、进食加重，弯腰屈膝减轻；早期就消瘦；黄疸（约 90%），无痛、进行性加重；约一半伴糖尿病'],
        ['诊断', 'CA19-9 升高（辅助、随访）；增强 CT 首选；超声内镜细针穿刺取病理'],
        ['治疗', '手术是唯一可能治愈的方法：胰头癌做胰十二指肠切除术（Whipple）；化疗吉西他滨、白蛋白紫杉醇；晚期胆道支架减黄'],
        ['管理', '总体 5 年生存率约 10%']
      ],
      key: '老年 + 无痛性进行性黄疸 + 胆囊肿大不痛 + 消瘦 → 胰头癌；CA19-9、增强 CT',
      mix: '壶腹癌：黄疸早、可波动，大便隐血阳性；胆总管结石：阵发绞痛 + 发热，黄疸波动；慢性胰腺炎：脂肪泻、胰腺钙化。',
      fig: function (F, q) {
        H.cap(F, '胰头长瘤，把胆管压扁'); var g = S('g', null, F); S('path', { d: 'M96,96C60,110 58,300 112,318C150,326 158,300 152,276', stroke: K.mix(C.pink, 60), 'stroke-width': 30, fill: 'none', 'stroke-linecap': 'round' }, g); S('path', { d: 'M96,96C60,110 58,300 112,318C150,326 158,300 152,276', stroke: K.mix(C.pink, 24), 'stroke-width': 23, fill: 'none', 'stroke-linecap': 'round' }, g); plPancreas(g, 'M100,214C96,184 128,170 160,180C210,192 270,170 340,150C356,150 356,172 344,180C290,212 230,234 180,238C150,258 104,254 100,214Z', [94, 146, 264, 112], { z: 6, duct: 'M340,163 C284,186 224,206 178,211 C156,214 140,219 124,223' }); var cb = S('path', { d: 'M196,56C176,100 156,130 146,178', stroke: K.mix(C.green, 60), 'stroke-width': 17, fill: 'none', 'stroke-linecap': 'round' }, g), gb = S('ellipse', { cx: 242, cy: 104, rx: 18, ry: 28, fill: K.mix(C.green, 36), stroke: K.mix(C.green, 75), 'stroke-width': 3, transform: 'rotate(24 242 104)' }, g); S('path', { d: 'M186,84Q206,72 230,84', stroke: K.mix(C.green, 60), 'stroke-width': 8, fill: 'none' }, g);
        var tu = S('circle', { cx: 142, cy: 212, r: 4, fill: C.deep, stroke: '#fff', 'stroke-width': 1.6 }, F); q.tick = function (t) { var k = Sh.ease((t - 700) / 2600); tu.setAttribute('r', (4 + 26 * k).toFixed(1)); gb.setAttribute('rx', (18 + 12 * k).toFixed(1)); gb.setAttribute('ry', (28 + 16 * k).toFixed(1)); cb.setAttribute('stroke-width', (13 + 10 * k).toFixed(1)); }; var h = S('g', null, F); K.text(h, 284, 96, '胆囊胀大', { size: 14.5, bold: true, color: C.green }); K.text(h, 284, 114, '摸着不痛', { size: 13 }); K.text(h, 178, 268, '肿瘤', { size: 15, bold: true, color: C.red, cls: 'halo' }); q.show(h, 2600);
        H.card(F, q, 340, '黄疸怎么分', ['无痛、越来越黄 → 胰头癌', '一阵阵、伴绞痛发热 → 结石', '时轻时重 + 隐血 → 壶腹癌'], C.amber, 3400, { size: 13.5, tsize: 15 });
      } },
    { id: 'alti', name: '急性高原病', short: '高原病', group: G4, p: '第 10 版 p927–930',
      rows: [
        ['病因', '快速进入高原，空气里氧分压低；3000 m 以上多见'],
        ['表现', '急性高原反应：6～24 小时出现头痛、恶心、气短，1～2 天缓解'],
        ['表现', '高原肺水肿：2～4 天，呼吸困难、粉红色泡沫痰、湿啰音（常见且致命）'],
        ['表现', '高原脑水肿：1～3 天，剧烈头痛、呕吐、走路不稳、昏迷（少见但最重）'],
        ['治疗', '休息、吸氧、尽快转到低处；地塞米松、乙酰唑胺；肺水肿来不及转运时用硝苯地平；出现共济失调立即下撤'],
        ['预防', '慢慢上；提前 1～2 天用乙酰唑胺或地塞米松；头几天别剧烈运动、别用镇静药']
      ],
      key: '刚上高原 + 粉红色泡沫痰 → 高原肺水肿；吸氧并立即下撤',
      mix: '急性左心衰：有心脏病史；肺炎：高热、白细胞高。',
      fig: function (F, q) {
        H.cap(F, '越高，血氧越低'); var g = S('g', null, F); S('path', { d: 'M14,300L96,196L140,232L232,82L282,150L310,120L358,300Z', fill: K.mix(C.blue, 22), stroke: K.mix(C.blue, 60), 'stroke-width': 2.5 }, g); S('path', { d: 'M232,82L206,125L222,118L236,130L250,116L260,120Z', fill: '#fff' }, g); q.show(g, 100); [[266, '2500 m', '轻度下降', C.green], [214, '3500～4000 m', '<90%', C.amber], [154, '5000 m', '75%', C.orange], [96, '7000 m', '60%', C.red]].forEach(function (r, i) { var h = S('g', null, F); S('path', { d: 'M20,' + r[0] + 'H352', stroke: r[3], 'stroke-width': 1.6, 'stroke-dasharray': '6 5' }, h); K.text(h, 24, r[0] - 7, r[1], { size: 13.5, bold: true, color: r[3], cls: 'halo' }); K.text(h, 350, r[0] - 7, r[2], { size: 13.5, bold: true, anchor: 'end', cls: 'halo' }); q.show(h, 700 + i * 700); }); H.card(F, q, 316, '先救命三件事', ['吸氧', '往下撤，哪怕只降 300 m', '地塞米松'], C.red, 3700, { size: 14, tsize: 15.5 });
      } },
    { id: 'drown', name: '淹溺、电击、冻僵', short: '淹溺电击冻僵', group: G4, p: '第 10 版 p925–936',
      rows: [
        ['表现', '淹溺：缺氧是关键；发绀、口鼻泡沫或泥污、粉红色泡沫痰；可并发 ARDS、脑水肿、低体温'],
        ['治疗', '淹溺：尽快出水，头低俯卧引流、清理口鼻；心跳呼吸停止立即心肺复苏，别被控水耽误；高浓度氧'],
        ['表现', '电击：低压交流电最怕心室颤动；高压电和雷击：烧伤、呼吸心跳骤停、横纹肌溶解'],
        ['治疗', '电击：先断电再碰人；心肺复苏；心电监护 48 小时；补液、碱化尿液防急性肾损伤'],
        ['定义', '冻僵：中心体温 <35 ℃。轻 32～35 ℃，发抖；中 28～32 ℃；重 <28 ℃，易室颤'],
        ['治疗', '冻僵：脱湿衣、保暖、复温；轻的被动复温，重的主动体内复温；没复温到位别轻易宣布死亡']
      ],
      key: '淹溺先通气，电击先断电，冻僵先复温',
      mix: '低体温时心肌不应激，除颤和药物常无效，先把体温升上来。',
      fig: function (F, q) {
        H.cap(F, '三种现场，第一步不同'); [['🌊', '淹溺', '出水 → 通气', '缺氧是关键', C.blue], ['⚡', '电击', '断电 → 查心律', '怕心室颤动', C.amber], ['❄️', '冻僵', '保暖 → 复温', '<28 ℃ 易室颤', C.teal]].forEach(function (r, i) { var y = 52 + i * 104, g = S('g', null, F); S('rect', { x: 14, y: y, width: 344, height: 94, rx: 13, fill: K.mix(r[4], 10), stroke: K.mix(r[4], 55), 'stroke-width': 1.6 }, g); K.icon(g, 62, y + 47, r[0], 42); K.text(g, 112, y + 34, r[1], { size: 18, bold: true, color: r[4] }); K.text(g, 112, y + 60, r[2], { size: 16, bold: true }); K.text(g, 112, y + 82, r[3], { size: 13.5 }); q.show(g, 300 + i * 900); }); H.card(F, q, 372, '共同点', '心跳呼吸停了：立即心肺复苏，别过早放弃', C.red, 3200, { size: 14, tsize: 15.5 });
      } }
  ];

  var QUIZ = [
    { id: 'esoca', q: '诊断食管癌首选的检查是', o: ['钡剂造影', '胃镜 + 活检', '胸部 CT', '食管拉网', 'CEA'], a: 1, why: '能直接看并取病理' },
    { id: 'esoca', q: '中晚期食管癌的典型症状是', o: ['烧心', '进行性吞咽困难', '胸痛', '呕血', '声嘶'], a: 1, why: '先固体后液体' },
    { id: 'func', q: '符合肠易激综合征的是', o: ['夜间腹痛醒', '腹痛排便后缓解，肠镜正常', '大便带脓血', '体重下降 5 kg', '贫血'], a: 1, why: '其他都是报警症状' },
    { id: 'crc', q: '65 岁，乏力、贫血、右下腹包块，大便隐血阳性。最可能是', o: ['阑尾周围脓肿', '右半结肠癌', '克罗恩病', '左半结肠癌', '肠结核'], a: 1, why: '右侧以贫血、包块为主' },
    { id: 'crc', q: '结直肠癌最主要的癌前疾病是', o: ['增生性息肉', '结直肠腺瘤', '克罗恩病', '痔', '憩室病'], a: 1, why: '腺瘤-腺癌途径' },
    { id: 'diar', q: '禁食 48 小时后仍每天排水样便 1.5 L，无脓血。属于', o: ['渗透性腹泻', '分泌性腹泻', '渗出性腹泻', '动力性腹泻', '假性腹泻'], a: 1, why: '禁食后仍持续' },
    { id: 'vhep', q: '仅表面抗体阳性，其余阴性，说明', o: ['急性乙肝', '慢性乙肝携带', '接种过乙肝疫苗', '大三阳', '窗口期'], a: 2, why: '既往感染者核心抗体也阳性' },
    { id: 'vhep', q: '乙肝肝硬化病人，HBV-DNA 低于检测下限、ALT 正常。处理是', o: ['不用抗病毒', '抗病毒治疗', '3 个月后再查', '只用保肝药', '接种疫苗'], a: 1, why: '肝硬化无论有无复制都要抗病毒' },
    { id: 'fatty', q: 'AST/ALT >2，最提示', o: ['急性甲肝', '酒精性肝病', '非酒精性脂肪肝', '胆石症', '药物性肝病'], a: 1, why: '酒精损伤线粒体 + 缺乏维生素 B₆' },
    { id: 'fatty', q: '非酒精性脂肪性肝病最重要的治疗是', o: ['保肝药', '减重和运动', '熊去氧胆酸', '激素', '抗病毒'], a: 1, why: '减 7%～10% 可改善炎症' },
    { id: 'dili', q: '抗结核治疗 1 个月，ALT 420 U/L，病毒标志物阴性。首先', o: ['加用激素', '停用可疑药物', '肝穿刺', '继续用药观察', '人工肝'], a: 1, why: '停药是第一步' },
    { id: 'alf', q: '判断肝衰竭最有价值的指标是', o: ['ALT', '凝血酶原活动度', '白蛋白', 'γ-GT', 'ALP'], a: 1, why: '≤40%' },
    { id: 'stone', q: '腹痛、寒战高热、黄疸，血压 80/50 mmHg，嗜睡。最关键的治疗是', o: ['加大抗生素', '紧急胆道减压引流', '解痉止痛', '保守观察', '胆囊切除'], a: 1, why: 'Reynolds 五联征' },
    { id: 'panca', q: '62 岁，无痛性进行性黄疸，消瘦，右上腹触及肿大无压痛的胆囊。最可能是', o: ['胆总管结石', '胰头癌', '急性肝炎', '胆囊癌', '肝硬化'], a: 1, why: 'Courvoisier 征' },
    { id: 'panca', q: '辅助诊断胰腺癌、随访复发常用的标志物是', o: ['AFP', 'CA19-9', 'PSA', 'CA15-3', 'NSE'], a: 1, why: 'AFP 是肝癌' },
    { id: 'alti', q: '到达海拔 4200 m 第 3 天，呼吸困难、咳粉红色泡沫痰。最重要的措施是', o: ['抗生素', '吸氧并尽快转到低海拔', '大量补液', '镇静', '剧烈活动适应'], a: 1, why: '高原肺水肿' },
    { id: 'drown', q: '发现触电者，第一步是', o: ['心肺复苏', '切断电源', '抬离现场', '静脉补液', '气管插管'], a: 1, why: '先保证施救者安全' }
  ];
  var TABLE = '<h2>一病一眼</h2><div class="tw"><table><tr><th>病</th><th>题眼</th><th>页码</th></tr>' + D.map(function (d) { return '<tr><td><b>' + Sh.esc(d.name) + '</b></td><td>' + Sh.esc(d.key) + '</td><td>' + Sh.esc(d.p.replace('第 10 版 ', '')) + '</td></tr>'; }).join('') + '</table></div>' + '<h2>肿瘤标志物</h2>' + M.tb(['标志物', '主要对应'], [['AFP', '肝细胞癌'], ['CA19-9', '胰腺癌、胆管癌'], ['CEA', '结直肠癌（随访）'], ['CA125', '卵巢癌；胸腹水也会高'], ['NSE、ProGRP', '小细胞肺癌']]);
  K.page({
    title: '内科学次重点·消化与理化', sub: '食管癌、功能性胃肠病、结直肠癌、慢性腹泻、病毒性肝炎、脂肪肝、药物性肝病、肝衰竭、胆石胆管炎、胰腺癌、高原病、淹溺电击冻僵，' + D.length + ' 张速查卡',
    items: D.map(A.item), quiz: QUIZ, table: TABLE, tableName: '一病一眼'
  });
})();
