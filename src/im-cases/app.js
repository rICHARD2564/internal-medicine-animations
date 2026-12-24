/* 内科学（1）病例分析大题拆解：真题 7 道（回忆题干，缺的条件已补全并注明）+ 预测 8 道
   答案按人卫《内科学》第 10 版核对；题干中 [n:文字] 对应 ev 第 n 条依据 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, C = K.C, M = window.Med, X = window.Case, add = X.add, capt = X.capt, ans = X.ans, warn = X.warn;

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
  /* ---------- 配图小件 ---------- */
  function lab(G, x, y, w, n, v, c) { var g = S('g', null, G); S('rect', { x: x, y: y, width: w, height: 46, rx: 9, fill: K.mix(c, 12), stroke: K.mix(c, 65), 'stroke-width': 1.4 }, g); K.text(g, x + w / 2, y + 17, n, { size: 12, anchor: 'middle', cls: 't-mut' }); K.text(g, x + w / 2, y + 37, v, { size: 16, bold: true, anchor: 'middle', color: c }); return g; }
  function tag(G, x, y, w, s, c, sz) { var g = S('g', null, G); S('rect', { x: x, y: y, width: w, height: 28, rx: 9, fill: K.mix(c, 20), stroke: c, 'stroke-width': 1.4 }, g); K.text(g, x + w / 2, y + 19.5, s, { size: sz || 13.5, bold: true, anchor: 'middle' }); return g; }
  function ring(G, x, y, w, h, c) { return S('rect', { x: x, y: y, width: w, height: h, rx: 8, fill: 'none', stroke: c, 'stroke-width': 2.6 }, G); }
  function dot(G, p, c, r) { return S('circle', { cx: p[0], cy: p[1], r: r || 6, fill: c, 'fill-opacity': .8, stroke: '#fff', 'stroke-width': 1.4 }, G); }
  function scale(G, x, y, w, segs, at, s, c) { var g = S('g', null, G), sw = w / segs.length; segs.forEach(function (z, i) { S('rect', { x: x + i * sw, y: y, width: sw - 3, height: 28, rx: 7, fill: K.mix(z[1], 26), stroke: K.mix(z[1], 70) }, g); K.text(g, x + i * sw + sw / 2 - 1.5, y + 19, z[0], { size: 12.5, bold: true, anchor: 'middle' }); }); var p = S('g', null, G), px = x + at * w; S('path', { d: 'M' + px + ',' + (y - 2) + 'l-7,-10h14Z', fill: c }, p); K.text(p, px, y - 16, s, { size: 13, bold: true, anchor: 'middle', color: c }); return [g, p]; }
  function irr(f, rrs, sec) { var a = [], t = .3, i = 0; while (t < sec + .3) { a.push([t, f]); t += rrs[i++ % rrs.length]; } return a; }

  function dNstemi(G) {
    var Q = {}, f = M.beat({ st: -.2, t: -.08 }); capt(G, '下壁三个导联：ST 段都往下压');
    ['Ⅱ', 'Ⅲ', 'aVF'].forEach(function (n, i) { M.lead(G, i * 100, 22, 94, 92, n, f, { sec: 1.3, rr: .8, mv: 42, mid: .52 }); }); add(Q, 5, ring(G, 0, 22, 294, 92, C.purple));
    add(Q, 6, lab(G, 306, 22, 126, '肌钙蛋白', '阳性', C.purple)); add(Q, 3, tag(G, 306, 80, 126, '胸痛 2 小时', C.red));
    var s = scale(G, 0, 156, 432, [['正常高值', C.green], ['1 级 140/90', C.amber], ['2 级 160/100', C.orange], ['3 级 180/110', C.red]], .87, '182/112', C.red); add(Q, 4, s[1]);
    add(Q, 'dx', tag(G, 0, 206, 210, '3 级 + 心梗 = 很高危', C.red, 14)); add(Q, 'l0', tag(G, 222, 206, 210, '平稳降，别降太快', C.green, 14)); return Q;
  }
  function dStemi(G) {
    var Q = {}, f = M.beat({ p: 0, r: .5, s: 0, dome: .36, t: 0 }), n = M.beat({ p: 0 }), rr = [.38, .54, .42, .62, .36, .5]; capt(G, '前壁抬高 + 没有 P 波、间隔乱');
    M.strip(G, { x: 0, y: 22, w: 432, h: 82, sec: 3.6, mv: 46, mid: .7, beats: irr(f, rr, 3.6), base: M.fwave(.04, 5), lead: 'V₃', reveal: false }); add(Q, 3, ring(G, 0, 22, 432, 82, C.red));
    ['V₁', 'V₂', 'V₃', 'V₄', 'V₅', 'V₆'].forEach(function (l, i) { M.lead(G, i * 73, 112, 67, 66, l, i < 5 ? f : n, { sec: 1.1, rr: .7, mv: 30, mid: .68 }); }); add(Q, 5, ring(G, 0, 112, 359, 66, C.purple));
    var g = S('g', null, G); S('rect', { x: 0, y: 206, width: 432, height: 20, rx: 6, fill: K.mix(C.green, 34) }, g); K.text(g, 216, 221, '12 小时内：开通血管', { size: 13, bold: true, anchor: 'middle' }); S('path', { d: 'M108,202l-7,-10h14Z', fill: C.red }, g); K.text(g, 108, 252, '3 小时：来得及', { size: 13, bold: true, anchor: 'middle', color: C.red }); K.text(g, 330, 252, '首选急诊 PCI', { size: 13, bold: true, anchor: 'middle', color: C.green }); add(Q, 'l2', g); add(Q, 2, S('circle', { cx: 0, cy: 0, r: 0 }, G)); return Q;
  }
  function dPte(G) {
    var Q = {}, P = K.person(G, 62, 6, .72, {}), a = P.at('calfR'), b = P.at([-10, 170]), h = P.at([0, 96]), l = P.at([-16, 90]); capt(G, '');
    var leg = S('g', null, G); S('ellipse', { cx: a[0], cy: a[1], rx: 13, ry: 30, fill: C.red, 'fill-opacity': .35, stroke: C.red, 'stroke-width': 2 }, leg); add(Q, 4, leg);
    var ph = S('path', { d: 'M' + a[0] + ',' + a[1] + 'L' + b[0] + ',' + b[1] + 'L' + h[0] + ',' + h[1] + 'L' + l[0] + ',' + l[1], stroke: C.blue, 'stroke-width': 2.6, 'stroke-dasharray': '5 5', fill: 'none' }, G), cl = S('circle', { r: 5, fill: '#7a1022', stroke: '#fff', 'stroke-width': 1.3 }, G), len = 0; Q.tick = function (t) { if (!len) { try { len = ph.getTotalLength(); } catch (e) { len = 1; } } var k = Sh.clamp((t % 3600 - 500) / 2300, 0, 1), p = ph.getPointAtLength(len * k); cl.setAttribute('cx', p.x); cl.setAttribute('cy', p.y); };
    var v = M.beat({ r: .3, s: .42, t: -.2 }), rs = function (t) { return v(t) + M.gs(t, .085, .02, .62); }; K.text(G, 150, 16, 'V₁：rsR′，右束支阻滞', { size: 12.5, bold: true }); M.lead(G, 146, 24, 170, 96, '', rs, { sec: 1.7, rr: .8, mv: 46, mid: .58 }); add(Q, 5, ring(G, 146, 24, 170, 96, C.purple));
    add(Q, 3, tag(G, 326, 24, 106, '抗生素无效', C.red, 13)); add(Q, 2, tag(G, 326, 58, 106, '活动后加重', C.red, 13)); add(Q, 'dx', tag(G, 326, 92, 106, '两者合称 VTE', C.acc, 13));
    var g = S('g', null, G); [['高危', '休克、低血压', '溶栓', C.red], ['中危', '右心大或肌钙蛋白高', '抗凝，恶化再溶', C.orange], ['低危', '都正常', '抗凝', C.green]].forEach(function (r, i) { var y = 134 + i * 42; S('rect', { x: 146, y: y, width: 286, height: 36, rx: 9, fill: K.mix(r[3], 12), stroke: K.mix(r[3], 60) }, g); K.text(g, 158, y + 23, r[0], { size: 14.5, bold: true, color: r[3] }); K.text(g, 200, y + 23, r[1], { size: 12.5 }); K.text(g, 424, y + 23, r[2], { size: 13, bold: true, anchor: 'end' }); }); add(Q, 'l2', g); return Q;
  }
  function dAecopd(G) {
    var Q = {}; capt(G, '右下叶实变'); var L = M.lungs(G, 96, 122, .98, {}); add(Q, 6, L.lobe('RLL', C.red, .6)); Q.tick = function (t) { L.breathe(t, 3000); }; add(Q, 3, dot(G, L.at('RLL'), C.red, 7));
    var g = S('g', null, G); [['pH', '7.28', C.red], ['PaCO₂', '72', C.red], ['PaO₂', '48', C.blue], ['HCO₃⁻', '33', C.purple]].forEach(function (r, i) { lab(g, 206 + (i % 2) * 114, 22 + Math.floor(i / 2) * 54, 108, r[0], r[1], r[2]); }); add(Q, 5, g);
    var h = S('g', null, G); S('rect', { x: 206, y: 134, width: 222, height: 56, rx: 10, fill: K.mix(C.purple, 12), stroke: K.mix(C.purple, 60) }, h); K.text(h, 317, 156, '代偿范围 29.6～40.8', { size: 13.5, bold: true, anchor: 'middle' }); K.text(h, 317, 177, '实测 33 → 单纯呼吸性酸中毒', { size: 13, anchor: 'middle' }); add(Q, 5, h);
    add(Q, 4, tag(G, 206, 202, 222, '右心衰：颈静脉怒张、水肿', C.red, 13.5)); add(Q, 'l1', tag(G, 0, 230, 200, '氧浓度 28%～30%', C.green, 14)); return Q;
  }
  function dEvb(G) {
    var Q = {}; capt(G, '曲张的静脉破了'); var s = M.stomach(G, 118, 148, .82, {}), v = S('g', null, s.over); S('path', { d: 'M-26,-126c7,10 -7,18 0,28s-7,18 0,28M-14,-126c7,10 -7,18 0,28s-7,18 0,28', stroke: C.blue, 'stroke-width': 4.4, fill: 'none', 'stroke-linecap': 'round' }, v); S('path', { d: 'M0,-90c12,-4 20,6 32,0M4,-78c10,-4 18,6 28,2', stroke: C.blue, 'stroke-width': 4, fill: 'none' }, v); var b = []; for (var i = 0; i < 9; i++) b.push(S('circle', { r: 3.6, fill: C.red, opacity: 0 }, s.over)); Q.tick = function (t) { b.forEach(function (c, k) { var u = ((t / 1500 + k / 9) % 1); c.setAttribute('cx', (-18 + u * 40 + Math.sin(k * 2) * 6).toFixed(1)); c.setAttribute('cy', (-74 + u * 116).toFixed(1)); c.setAttribute('opacity', (1 - u * .5).toFixed(2)); }); };
    add(Q, 2, tag(G, 0, 224, 190, '呕鲜血 800 ml', C.red, 14)); var g = S('g', null, G); [['血压', '86/54', C.red], ['心率', '122', C.red], ['休克指数', '1.4', C.orange]].forEach(function (r, k) { lab(g, 214 + k * 74, 22, 68, r[0], r[1], r[2]); }); add(Q, 3, g); var h = S('g', null, G); [['Hb', '66', C.purple], ['血小板', '52', C.purple], ['白蛋白', '27', C.purple]].forEach(function (r, k) { lab(h, 214 + k * 74, 78, 68, r[0], r[1], r[2]); }); add(Q, 6, h);
    add(Q, 4, tag(G, 214, 136, 216, '肝功能减退：黄疸、蜘蛛痣', C.red, 13)); add(Q, 5, tag(G, 214, 170, 216, '门脉高压：脾大、腹水', C.red, 13)); add(Q, 'l0', tag(G, 214, 204, 216, 'Hb <70 才输，到 70～80', C.green, 13.5)); return Q;
  }
  function dPq(G) {
    var Q = {}; capt(G, '靶器官是肺'); var L = M.lungs(G, 92, 118, .92, {}), R = M.rnd(8), ln = []; for (var i = 0; i < 40; i++) { var sd = i % 2 ? 1 : -1, x = sd * (26 + R() * 46), y = -38 + R() * 104; ln.push(S('path', { d: 'M' + x.toFixed(1) + ',' + y.toFixed(1) + 'q' + (R() * 14 - 7).toFixed(1) + ',' + (R() * 14 - 7).toFixed(1) + ' ' + (R() * 22 - 11).toFixed(1) + ',' + (R() * 22 - 11).toFixed(1), stroke: '#efe7d2', 'stroke-width': 2, fill: 'none', opacity: 0 }, L.over)); } Q.tick = function (t) { var k = (t % 7000) / 5200; ln.forEach(function (l, j) { l.setAttribute('opacity', k * 40 > j ? .85 : 0); }); };
    var s = scale(G, 196, 60, 236, [['轻 <20', C.green], ['20～40', C.orange], ['>40', C.red]], .84, '约 100 mg/kg', C.red); add(Q, 1, s[1]); add(Q, 5, lab(G, 196, 104, 112, '尿百草枯', '强阳性', C.purple)); add(Q, 6, lab(G, 320, 104, 112, '肌酐', '168', C.purple)); add(Q, 3, tag(G, 0, 206, 184, '口腔黏膜糜烂', C.red));
    var g = S('g', null, G); S('rect', { x: 196, y: 164, width: 236, height: 70, rx: 10, fill: K.mix(C.red, 10), stroke: C.red }, g); K.text(g, 314, 188, 'PaO₂ 72：先不吸氧', { size: 15.5, bold: true, anchor: 'middle', color: C.red }); K.text(g, 314, 212, '<40 mmHg 或 ARDS 才吸', { size: 13.5, anchor: 'middle' }); add(Q, 4, g); return Q;
  }
  function dGu(G) {
    var Q = {}; capt(G, '胃角溃疡'); var s = M.stomach(G, 118, 146, .84, {}); add(Q, 7, s.ulcer('angle', { r: 9 })); var a = s.at('angle'); add(Q, 7, ring(G, a[0] - 20, a[1] - 18, 40, 36, C.purple));
    K.text(G, 218, 16, '吃完就疼，过一阵缓解', { size: 12.5, bold: true }); var ch = K.chart(G, { x: 234, y: 26, w: 174, h: 92, x0: 0, x1: 4, y0: 0, y1: 10, noY: true, reveal: false, tsize: 11, xticks: [[0, '进餐'], [1, '1 h'], [2, '2 h'], [4, '下一餐']], series: [{ pts: [[0, 1], [.5, 3], [1, 8], [1.6, 8], [2.3, 3], [3, 1], [4, .6]], color: C.red, width: 3, label: '胃溃疡', lpos: [1.35, 9.6] }, { pts: [[0, 6], [.4, 1.4], [1.5, .8], [3, 3], [4, 8]], color: C.blue, width: 2.4, label: '十二指肠', lpos: [3.1, 8.6] }] }); add(Q, 1, S('rect', { x: 218, y: 22, width: 214, height: 118, rx: 9, fill: 'none', stroke: C.teal, 'stroke-width': 2 }, G));
    add(Q, 4, tag(G, 222, 152, 206, '柏油样便 = 正在出血', C.red, 13.5)); add(Q, 6, tag(G, 222, 186, 100, 'Hp 阳性', C.purple)); add(Q, 3, tag(G, 330, 186, 98, '布洛芬', C.teal)); add(Q, 'l1', tag(G, 222, 220, 206, '胃溃疡必须活检', C.red, 14)); return Q;
  }
  function dOpp(G) {
    var Q = {}, P = K.person(G, 66, 4, .74, {}), e = S('g', null, G); capt(G, ''); P.eyes.forEach(function (x) { S('circle', { cx: 66 + (+x.getAttribute('cx')) * .74, cy: 4 + 33 * .74, r: 1, fill: '#000' }, e); });
    var sw = S('g', null, G); [[-30, 22], [30, 26], [-34, 96], [36, 100]].forEach(function (p) { S('path', { d: 'M' + (66 + p[0] * .74) + ',' + (4 + p[1] * .74) + 'c-5,8 -4,12 0,12s5,-4 0,-12', fill: C.blue }, sw); }); add(Q, 3, sw); var fas = S('g', null, G); ['armR', 'armL', 'thighR', 'thighL'].forEach(function (n) { var a = P.at(n); S('path', { d: 'M' + (a[0] - 9) + ',' + a[1] + 'l4,-6 4,10 4,-10 4,6', stroke: C.orange, 'stroke-width': 2.4, fill: 'none' }, fas); }); add(Q, 4, fas); Q.tick = function (t) { fas.setAttribute('transform', 'translate(' + (Math.sin(t / 30) * 1.4).toFixed(2) + ',0)'); };
    [['毒蕈碱样', '针尖瞳孔、流涎、湿啰音、心率慢', C.blue, 3], ['烟碱样', '肌束颤动 → 呼吸肌麻痹', C.orange, 4], ['中枢', '昏迷', C.purple, 2]].forEach(function (r, i) { var y = 6 + i * 46, g = S('g', null, G); S('rect', { x: 148, y: y, width: 284, height: 40, rx: 9, fill: K.mix(r[2], 12), stroke: K.mix(r[2], 60) }, g); K.text(g, 160, y + 25, r[0], { size: 14, bold: true, color: r[2] }); K.text(g, 226, y + 25, r[1], { size: 12.5 }); add(Q, r[3], g); });
    K.text(G, 148, 160, '胆碱酯酶活力', { size: 12.5, bold: true }); var s = scale(G, 148, 192, 284, [['重 <30%', C.red], ['中 30%～50%', C.orange], ['轻 50%～70%', C.amber]], .2, '18%', C.red); add(Q, 5, s[1]); add(Q, 'dx', tag(G, 148, 230, 284, '重度：昏迷 + 肺水肿 + 呼衰', C.red, 13.5)); return Q;
  }
  function dAsthma(G) {
    var Q = {}; capt(G, '气道被挤成一条缝'); function air(x, lum, th, s, c) { var g = S('g', null, G); S('circle', { cx: x, cy: 84, r: 54, fill: K.mix(C.red, 34), stroke: K.mix(C.red, 70), 'stroke-width': 3 }, g); S('circle', { cx: x, cy: 84, r: 54 - th * .4, fill: K.mix(C.pink, 30) }, g); var l = S('circle', { cx: x, cy: 84, r: lum, fill: 'var(--bg)', stroke: K.mix(C.pink, 70), 'stroke-width': 2 }, g); K.text(g, x, 158, s, { size: 13.5, bold: true, anchor: 'middle', color: c }); return l; } air(60, 36, 12, '平时', C.green); var l2 = air(184, 11, 40, '发作时', C.red); Q.tick = function (t) { l2.setAttribute('r', (11 + 1.6 * Math.sin(t / 420)).toFixed(1)); };
    var g = S('g', null, G); [['呼吸', '32', C.red], ['心率', '126', C.red]].forEach(function (r, i) { lab(g, 256 + i * 90, 22, 84, r[0], r[1], r[2]); }); add(Q, 3, g); add(Q, 5, lab(G, 256, 76, 84, 'PEF', '45%', C.purple)); add(Q, 4, lab(G, 346, 76, 84, 'PaO₂', '56', C.purple)); var h = S('g', null, G); S('rect', { x: 256, y: 128, width: 174, height: 50, rx: 10, fill: K.mix(C.red, 12), stroke: C.red }, h); K.text(h, 343, 148, 'PaCO₂ 46：危险信号', { size: 14, bold: true, anchor: 'middle', color: C.red }); K.text(h, 343, 168, '不降反升 = 累垮了', { size: 13, anchor: 'middle' }); add(Q, 4, h);
    var s = scale(G, 0, 220, 432, [['轻：能走', C.green], ['中：稍动喘', C.amber], ['重：说单字', C.orange], ['危重：嗜睡', C.red]], .62, '本例', C.orange); add(Q, 2, s[1]); add(Q, 'dx', S('circle', { cx: 0, cy: 0, r: 0 }, G)); return Q;
  }
  function dSap(G) {
    var Q = {}; capt(G, '胰腺自己消化自己'); var P = S('g', null, G); plPancreas(P, 'M14,92C10,62 44,48 78,60C128,74 178,50 214,46C234,46 234,70 218,80C172,112 118,124 78,128C46,146 18,132 14,92Z', [10, 44, 226, 92], { z: 5.2, duct: 'M222,60 C176,80 122,92 78,97 C56,100 40,104 27,108' }); var nec = S('g', null, G); [[48, 94, 15], [96, 92, 18], [146, 82, 14]].forEach(function (p) { S('path', { d: plBlob(p[0], p[1], p[2] * 1.3, 7 + p[0], 11, .78), fill: '#8c1c1a', 'fill-opacity': .7, class: 'flat', filter: window.Atlas.blur(3) }, nec); S('path', { d: plBlob(p[0], p[1], p[2] * 1.02, 11 + p[0], 11, .76), fill: '#260a0d', 'fill-opacity': .88, stroke: '#c2473d', 'stroke-width': 1.2, class: 'flat' }, nec); }); Q.tick = function (t) { nec.setAttribute('opacity', (.75 + .25 * Math.sin(t / 500)).toFixed(2)); };
    add(Q, 4, lab(G, 252, 22, 86, '淀粉酶', '1680', C.purple)); add(Q, 5, lab(G, 346, 22, 86, '血钙', '1.72', C.red)); add(Q, 5, lab(G, 252, 74, 86, 'CRP', '220', C.purple)); add(Q, 6, lab(G, 346, 74, 86, '氧合指数', '190', C.red)); add(Q, 3, tag(G, 0, 146, 236, '脐周青紫 = Cullen 征', C.red));
    var s = scale(G, 0, 212, 432, [['轻症', C.green], ['中重症 ≤48 h', C.amber], ['重症 >48 h', C.orange], ['危重 + 感染', C.red]], .62, '器官衰竭 48 小时还没恢复', C.orange); add(Q, 6, s[1]); add(Q, 'l1', tag(G, 252, 132, 180, '补液是第一位', C.green)); return Q;
  }
  function dCap(G) {
    var Q = {}; capt(G, '右下叶一整片'); var L = M.lungs(G, 92, 120, .94, {}); add(Q, 6, L.lobe('RLL', C.red, .72)); Q.tick = function (t) { L.breathe(t, 1900); }; add(Q, 4, dot(G, L.at('RLL'), C.red, 7)); var g = S('g', null, G); K.text(g, 206, 16, 'CURB-65', { size: 13, bold: true }); [['C', '意识模糊', 1], ['U', '尿素氮 9.6', 1], ['R', '呼吸 32', 1], ['B', '血压 84/50', 1], ['65', '28 岁', 0]].forEach(function (r, i) { var y = 24 + i * 34, c = r[2] ? C.red : C.mut; S('rect', { x: 206, y: y, width: 226, height: 29, rx: 8, fill: K.mix(c, 16), stroke: K.mix(c, 70) }, g); K.text(g, 226, y + 20, r[0], { size: 14.5, bold: true, anchor: 'middle', color: r[2] ? C.red : undefined }); K.text(g, 256, y + 20, r[1], { size: 13.5 }); K.text(g, 420, y + 20, r[2] ? '1 分' : '0', { size: 13.5, bold: true, anchor: 'end' }); }); add(Q, 3, g); add(Q, 'dx', tag(G, 206, 200, 226, '4 分：住院，考虑 ICU', C.red, 14)); add(Q, 2, tag(G, 0, 214, 190, '铁锈色痰', C.red, 14)); return Q;
  }
  function dUc(G) {
    var Q = {}, c = M.colon(G, 104, 124, .82, {}); capt(G, ''); add(Q, 6, c.seg(['RE', 'SI', 'DE'], C.red, .7)); var g = S('g', null, G); K.text(g, 216, 16, '重度的五个数', { size: 13, bold: true }); [['每天 ≥6 次血便', '10 余次', 2], ['体温 >37.8 ℃', '38.2', 3], ['脉搏 >90 次/分', '112', 3], ['血红蛋白 <105 g/L', '82', 4], ['血沉 >30 mm/h', '62', 4]].forEach(function (r, i) { var y = 24 + i * 33, h = S('g', null, G); S('rect', { x: 212, y: y, width: 220, height: 29, rx: 8, fill: K.mix(C.red, 13), stroke: K.mix(C.red, 60) }, g); K.text(g, 224, y + 20, r[0], { size: 13 }); K.text(h, 422, y + 21, r[1], { size: 14.5, bold: true, anchor: 'end', color: C.red }); add(Q, r[2], h); }); add(Q, 5, tag(G, 212, 192, 220, '粪培养阴性：排除感染', C.purple)); add(Q, 'l1', tag(G, 0, 232, 432, '重度：静脉激素 → 不行用英夫利昔或环孢素 → 手术', C.green, 13.5)); return Q;
  }
  function dAhf(G) {
    var Q = {}; capt(G, '水漏进肺泡'); var L = M.lungs(G, 92, 118, .92, {}), R = M.rnd(4), ds = []; for (var i = 0; i < 46; i++) { var sd = i % 2 ? 1 : -1; ds.push(S('circle', { cx: (sd * (18 + R() * 54)).toFixed(1), cy: (-30 + R() * 96).toFixed(1), r: (2 + R() * 2.6).toFixed(1), fill: C.pink, 'fill-opacity': .8, opacity: 0 }, L.over)); } ds.sort(function (a, b) { return +b.getAttribute('cy') - +a.getAttribute('cy'); }); Q.tick = function (t) { var k = Math.min(1, t / 3600) * 46; ds.forEach(function (d, j) { d.setAttribute('opacity', j < k ? 1 : 0); }); };
    add(Q, 3, tag(G, 0, 206, 188, '粉红色泡沫痰', C.red, 14)); add(Q, 4, lab(G, 206, 22, 108, '血压', '210/120', C.red)); add(Q, 6, lab(G, 322, 22, 108, 'NT-proBNP', '6 800', C.purple)); var g = S('g', null, G); [['湿暖', '先扩管 + 利尿', 1], ['干暖', '调口服药', 0], ['湿冷', '最重：强心、升压', 0], ['干冷', '先补液', 0]].forEach(function (r, i2) { var x = 206 + (i2 % 2) * 114, y = 80 + Math.floor(i2 / 2) * 62, c = r[2] ? C.red : C.mut; S('rect', { x: x, y: y, width: 110, height: 56, rx: 10, fill: K.mix(c, r[2] ? 24 : 8), stroke: c, 'stroke-width': r[2] ? 2.6 : 1 }, g); K.text(g, x + 55, y + 23, r[0], { size: 15.5, bold: true, anchor: 'middle', color: r[2] ? C.red : undefined }); K.text(g, x + 55, y + 44, r[1], { size: 12.5, anchor: 'middle' }); }); add(Q, 'dx', g); add(Q, 'l0', tag(G, 206, 210, 224, '坐起、垂腿 → 吸氧 → 用药', C.green, 13.5)); return Q;
  }
  function dMs(G) {
    var Q = {}; capt(G, '左房大、瓣口窄'); var h = M.left(G, 92, 124, .82, { mo: .28, la: 1.35 }); var pc = M.pcg(G, { x: 200, y: 22, w: 232, h: 72, cyc: 2, phase: false, mur: [{ k: 'rumble', c: C.red }], ex: [{ k: 'OS', label: '开瓣音' }] }); add(Q, 3, ring(G, 200, 22, 232, 72, C.red)); Q.tick = function (t) { h.beat(t, 760); pc.tick(t); }; var n = M.beat({ p: 0 }); M.strip(G, { x: 200, y: 102, w: 232, h: 62, sec: 2.6, mv: 32, mid: .68, beats: irr(n, [.36, .52, .42, .6, .38], 2.6), base: M.fwave(.05, 7), lead: '房颤', reveal: false }); add(Q, 5, ring(G, 200, 102, 232, 62, C.purple)); add(Q, 4, tag(G, 200, 172, 232, '心率 138，脉搏 102：脉搏短绌', C.red, 13)); var s = scale(G, 0, 232, 432, [['轻 >1.5～2.5', C.amber], ['中 1.5～2.0', C.orange], ['重 <1.5 cm²', C.red]], .86, '1.2 cm²', C.red); s[0].remove(); s[1].remove(); add(Q, 6, tag(G, 200, 206, 232, '瓣口 1.2 cm²：重度（<1.5）', C.purple, 13)); add(Q, 'l0', tag(G, 0, 232, 190, '抗凝用华法林', C.green, 14)); return Q;
  }
  function dIe(G) {
    var Q = {}; capt(G, '赘生物长在瓣上，碎了就跑'); var h = M.left(G, 92, 128, .82, { mr: .7, la: 1.1 }), v = S('g', null, h.over); [[-6, -10, 7], [2, -4, 6], [-1, -16, 5]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: p[2], fill: '#d9b24a', stroke: '#7a5a10', 'stroke-width': 1.4 }, v); }); add(Q, 6, v); Q.tick = function (t) { h.beat(t, 700); };
    K.text(G, 204, 16, '反复发热 5 周', { size: 12.5, bold: true }); K.chart(G, { x: 232, y: 24, w: 184, h: 74, x0: 0, x1: 35, y0: 36.5, y1: 40, reveal: false, tsize: 11, xticks: [[0, '0'], [35, '5 周']], yticks: [[37, '37'], [39, '39']], series: [{ pts: [[0, 37], [2, 38.6], [4, 37.6], [7, 38.9], [10, 37.8], [14, 39], [18, 37.7], [22, 38.8], [27, 37.9], [31, 39.1], [35, 38.2]], color: C.red, width: 2.6 }] }); add(Q, 2, S('rect', { x: 202, y: 20, width: 230, height: 102, rx: 9, fill: 'none', stroke: C.red, 'stroke-width': 2 }, G));
    var g = S('g', null, G); [['血培养 2 次', C.purple], ['超声赘生物', C.purple]].forEach(function (r, i) { tag(g, 204 + i * 116, 132, 110, r[0], r[1], 13); }); add(Q, 5, g); add(Q, 'dx', tag(G, 204, 168, 226, '两条主要标准 = 确诊', C.red, 14)); add(Q, 4, tag(G, 0, 232, 196, '指端瘀点、脾大', C.red, 13.5)); add(Q, 'l0', tag(G, 204, 204, 226, '杀菌、大剂量、静脉、长疗程', C.green, 13.5)); return Q;
  }

  /* ---------- 题目 ---------- */
  var REAL = '近年真题', PRE = '预测（自编）';
  var CASES = [
    { id: 'nstemi', name: '真题：高血压 3 级 + 非 ST 段抬高型心梗', short: '高血压+NSTEMI', group: REAL, cap: 'ST 段压低 + 肌钙蛋白阳性 = 非 ST 段抬高型心梗；高血压要写 3 级、很高危', title: '真题｜高血压 3 级（很高危）+ 非 ST 段抬高型心肌梗死', src: '2024-01 临二（回忆原题，胸痛为补全）',
      stem: '患者男，[1:68 岁，高血压 12 年，最高 180/100 mmHg]，口服氯沙坦 80 mg/d，平时 120/80 mmHg；[2:吸烟 30 年]。[3:持续胸痛 2 小时]。查体：[4:左上肢 180/110 mmHg，右上肢 182/112 mmHg]，双肺清，心率 98 次/分，律齐，双下肢无水肿。心电图：[5:Ⅱ、Ⅲ、aVF 导联 ST 段压低 0.2 mV]；[6:肌钙蛋白（+）]。',
      qs: ['原题两问：① 完整诊断　② 下一步降压治疗'], dx: '冠心病，急性非 ST 段抬高型心肌梗死；高血压 3 级（很高危）',
      ev: [['e', '高血压 12 年，最高 180/100', '收缩压 ≥180，够 3 级'], ['e', '老年男性、吸烟', '冠心病危险因素'], ['c', '持续胸痛 2 小时', '超过 30 分钟'], ['c', '182/112，两臂相差 2', '3 级；不像主动脉夹层'], ['b', 'Ⅱ、Ⅲ、aVF 的 ST 段压低', '下壁缺血，没有抬高'], ['b', '肌钙蛋白阳性', '是心梗，不是不稳定型心绞痛']],
      ls: [{ h: '二、降压', c: C.green, items: ['静脉硝酸甘油 + β 受体拮抗剂：降压的同时减少心肌耗氧', '平稳地降，防止舒张压过低影响冠脉供血', '稳定后以沙坦（或普利）+ β 受体拮抗剂为主，目标 <130/80 mmHg'] }, { h: '三、心梗治疗', c: C.red, items: ['阿司匹林 + 替格瑞洛（或氯吡格雷）+ 抗凝 + 他汀；不溶栓', '危险分层后早期冠脉造影、血运重建'] }, { h: '四、鉴别与检查', c: C.blue, items: ['主动脉夹层（CTA）、肺栓塞（CTPA）、心包炎', '动态心电图和肌钙蛋白、超声心动图、血脂血糖'] }], draw: dNstemi,
      html: '<h2>高血压 3 级（很高危）+ 非 ST 段抬高型心梗</h2><p class="en">2024-01 考过；第 10 版 p243–257、p260–271</p>' + ans([['诊断', ['冠状动脉粥样硬化性心脏病：急性非 ST 段抬高型心肌梗死，心功能 Killip Ⅰ级', '高血压 3 级（很高危）']], ['诊断依据', ['病史：老年男性，高血压 12 年，最高 180/100 mmHg；吸烟 30 年', '症状体征：持续胸痛；血压 182/112 mmHg（≥180/110 为 3 级）', '检查：Ⅱ、Ⅲ、aVF 导联 ST 段压低 0.2 mV；肌钙蛋白阳性', '很高危：3 级高血压，已有冠心病（临床并发症）']], ['降压治疗', ['静脉用硝酸甘油，联合 β 受体拮抗剂（心率 98 次/分，没有心衰）', '平稳降压，避免过快、过低', '长期：戒烟、限盐；沙坦或普利 + β 受体拮抗剂，不够加长效地平类或利尿剂；目标 <130/80 mmHg']], ['心梗治疗', ['卧床、监护、吸氧（低氧时）、止痛', '双联抗血小板 + 抗凝 + 高强度他汀', '不能溶栓；按危险分层早期介入']], ['鉴别', ['主动脉夹层：撕裂样痛，两臂血压差大', '肺栓塞：气短、低氧、D-二聚体高', '急性心包炎：前倾减轻，ST 段广泛弓背向下抬高', '不稳定型心绞痛：肌钙蛋白不高']]]) + warn('只写“高血压”不给分级、分层，会丢分；ST 段压低也能是心梗，看肌钙蛋白。') },
    { id: 'stemi', name: '真题：急性前壁心梗伴房颤', short: 'STEMI+房颤', group: REAL, cap: '前壁 ST 段弓背抬高 + RR 绝对不齐；12 小时内首选急诊 PCI，不稳就电复律', title: '真题｜急性 ST 段抬高型心肌梗死伴心房颤动', src: '2024-12（考点回忆，题干补全）',
      stem: '患者男，[1:64 岁，高血压、糖尿病 10 年，吸烟]。[2:胸骨后压榨样剧痛 3 小时，含硝酸甘油不缓解，伴大汗]。查体：血压 128/80 mmHg，[3:心率 132 次/分，心律绝对不齐，第一心音强弱不等，脉搏短绌]，[4:两肺底少量湿啰音]。[5:心电图：V₁～V₅ ST 段弓背向上抬高；P 波消失，代以 f 波]。[6:肌钙蛋白 I 明显升高]。',
      qs: ['① 诊断与依据　② 鉴别　③ 检查　④ 治疗'], dx: '冠心病，急性广泛前壁 ST 段抬高型心肌梗死，Killip Ⅱ级；心房颤动',
      ev: [['e', '高血压、糖尿病、吸烟', '冠心病危险因素'], ['c', '压榨痛 3 小时，硝酸甘油无效', '心梗；还在再灌注时间窗内'], ['c', '绝对不齐、脉搏短绌', '房颤'], ['c', '两肺底湿啰音（<1/2 肺野）', 'Killip Ⅱ级'], ['b', 'V₁～V₅ 弓背抬高；f 波', '广泛前壁心梗；房颤'], ['b', '肌钙蛋白升高', '心肌坏死']],
      ls: [{ h: '二、鉴别', c: C.amber, items: ['主动脉夹层、肺栓塞、急性心包炎、急腹症'] }, { h: '三、检查', c: C.blue, items: ['动态 18 导联心电图、心肌标志物；急诊冠脉造影；超声心动图'] }, { h: '四、治疗', c: C.green, items: ['开通血管：首选急诊 PCI；预计超过 120 分钟才能做，先溶栓', '阿司匹林 + 替格瑞洛 + 肝素；他汀；吗啡止痛', '房颤：低血压、休克 → 立即同步电复律；稳定 → β 受体拮抗剂或胺碘酮控制心室率', '24 小时内尽量不用洋地黄；稳定后加 ACEI、长期抗凝评估'] }], draw: dStemi,
      html: '<h2>急性前壁心梗伴房颤</h2><p class="en">2024-12 考过；第 10 版 p247–257、p200–203</p>' + ans([['诊断', ['冠心病：急性广泛前壁 ST 段抬高型心肌梗死，Killip Ⅱ级', '心房颤动伴快速心室率']], ['诊断依据', ['病史：64 岁，高血压、糖尿病、吸烟', '症状体征：胸骨后压榨样痛 3 小时，硝酸甘油无效；心律绝对不齐、第一心音强弱不等、脉搏短绌；肺底湿啰音', '检查：V₁～V₅ ST 段弓背抬高；P 波消失、f 波；肌钙蛋白升高']], ['鉴别诊断', ['主动脉夹层：撕裂样痛、两臂血压不等，CTA', '急性肺栓塞：低氧、右心负荷重，CTPA', '急性心包炎：ST 段广泛弓背向下抬高', '急腹症：腹部体征、淀粉酶']], ['进一步检查', ['动态心电图、肌钙蛋白、CK-MB', '急诊冠脉造影', '超声心动图、BNP、血脂、血糖、电解质、凝血']], ['治疗', ['一般：卧床、监护、吸氧（低氧时）、吗啡', '再灌注：发病 12 小时内；本院急诊 PCI ≤60 分钟、转院 ≤90 分钟；预计 >120 分钟则 10 分钟内开始溶栓', '抗栓：阿司匹林 300 mg + 替格瑞洛 180 mg，肝素', '房颤：血流动力学不稳立即同步电复律；稳定者控制心室率', '长期：阿司匹林等抗血小板、他汀、β 受体拮抗剂、ACEI 或 ARB、戒烟']]]) + warn('房颤伴低血压时别先慢慢用药，要立即电复律；右室或下壁心梗低血压时不用硝酸甘油。') },
    { id: 'pte', name: '真题：下肢深静脉血栓致急性肺栓塞', short: '肺栓塞', group: REAL, cap: '呼吸困难 + 抗生素无效 + 单侧腿肿 + 右束支阻滞 → 肺栓塞，做 CTPA', title: '真题｜右下肢深静脉血栓致急性肺血栓栓塞症', src: '2025-06 影像（回忆原题，血压为补全）',
      stem: '患者[1:呼吸困难伴发热 3 天]，[2:休息时也有呼吸困难，活动后加剧]，[3:用抗生素治疗无效]，体温 37.3 ℃，血压 122/76 mmHg。查体：[4:右下肢凹陷性水肿，下肢深静脉血栓形成]，无其他症状。[5:心电图：完全性右束支传导阻滞]。',
      qs: ['① 诊断　② 鉴别诊断　③ 进一步检查　④ 治疗原则'], dx: '急性肺血栓栓塞症；右下肢深静脉血栓形成',
      ev: [['e', '呼吸困难 + 低热 3 天', '低热很常见，别只想到肺炎'], ['c', '休息时也喘，活动后加剧', '肺栓塞最常见的症状'], ['c', '抗生素无效', '不支持肺炎'], ['c', '右下肢水肿、深静脉血栓', '栓子的来源'], ['b', '完全性右束支传导阻滞', '右心负荷突然加重']],
      ls: [{ h: '二、鉴别', c: C.amber, items: ['急性冠脉综合征：ST-T 动态变化、冠脉造影', '肺炎：脓痰、抗感染有效；主动脉夹层：撕裂痛；气胸：胸片'] }, { h: '三、检查', c: C.blue, items: ['确诊首选 CTPA；肾功能差用肺通气/灌注显像', 'D-二聚体、血气、超声心动图、肌钙蛋白、BNP；下肢静脉超声'] }, { h: '四、治疗', c: C.green, items: ['卧床、吸氧、监护、通便', '抗凝是基础，至少 3 个月：低分子肝素、华法林（INR 2～3）或利伐沙班', '溶栓只用于高危（休克、持续低血压），14 天内；本例血压正常，先抗凝', '不能抗凝或抗凝中复发：下腔静脉滤器'] }], draw: dPte,
      html: '<h2>右下肢深静脉血栓致急性肺栓塞</h2><p class="en">2025-06 考过；第 10 版 p110–117、p340–341</p>' + ans([['诊断', ['急性肺血栓栓塞症（血流动力学稳定，危险分层待肌钙蛋白和超声）', '右下肢深静脉血栓形成', '完全性右束支传导阻滞']], ['诊断依据', ['症状：呼吸困难，活动后加剧；低热；抗生素无效', '体征：右下肢凹陷性水肿，深静脉血栓', '检查：完全性右束支传导阻滞，提示急性右心负荷加重']], ['鉴别诊断', ['急性冠脉综合征、主动脉夹层、肺炎和胸膜炎、气胸、急性左心衰']], ['进一步检查', ['CT 肺动脉造影：确诊首选', 'D-二聚体（正常可排除低度可疑者）、动脉血气（低氧、低碳酸血症）', '超声心动图、肌钙蛋白、BNP：危险分层', '双下肢静脉超声；易栓因素、肿瘤筛查']], ['治疗原则', ['一般：卧床、吸氧、监护、止痛、通便', '抗凝：一旦怀疑且无禁忌就开始，疗程至少 3 个月', '溶栓：高危者，发病 14 天内；中危者抗凝中恶化再溶栓', '介入取栓、手术取栓；下腔静脉滤器']]]) + warn('“发热 + 呼吸困难 + 抗生素无效”就是出题人留的陷阱，别写肺炎。') },
    { id: 'aecopd', name: '真题：慢阻肺急性加重 + 肺炎 + Ⅱ型呼衰 + 右心衰', short: '慢阻肺急性加重', group: REAL, cap: '五个诊断一起写：慢阻肺急性加重、肺炎、肺心病右心衰、Ⅱ型呼衰、呼吸性酸中毒', title: '真题｜慢阻肺急性加重合并肺炎、Ⅱ型呼衰、右心衰', src: '2026-07（要点回忆，数字补全）',
      stem: '患者男，[1:71 岁，吸烟 40 年，咳嗽咳痰 20 年、活动后气促 8 年]。[2:受凉后咳黄脓痰、气促加重 5 天，体温 38.5 ℃]。查体：[3:桶状胸，两肺哮鸣音，右下肺湿啰音]；[4:颈静脉怒张，肝颈静脉反流征阳性，双下肢水肿]。[5:血气（空气）：pH 7.28，PaCO₂ 72 mmHg，PaO₂ 48 mmHg，HCO₃⁻ 33 mmol/L]。[6:胸片：右下肺斑片影，右下肺动脉干 18 mm]。',
      qs: ['① 诊断与依据　② 呼衰和酸碱类型　③ 急性期、稳定期治疗'], dx: '慢阻肺急性加重；右下肺细菌性肺炎；慢性肺心病失代偿期（右心衰）；Ⅱ型呼吸衰竭，失代偿性呼吸性酸中毒',
      ev: [['e', '吸烟 40 年，咳痰 20 年', '慢阻肺的底子'], ['e', '受凉后脓痰、发热', '感染是急性加重最常见诱因'], ['c', '桶状胸、哮鸣音、右下湿啰音', '肺气肿 + 右下肺炎'], ['c', '颈静脉怒张、下肢水肿', '右心衰'], ['b', 'PaO₂ <60、PaCO₂ >50、pH <7.35', 'Ⅱ型呼衰 + 呼吸性酸中毒'], ['b', '右下肺动脉干 ≥15 mm', '肺动脉高压']],
      ls: [{ h: '二、急性期', c: C.red, items: ['控制性低浓度吸氧 28%～30%，SaO₂ 88%～92%', '抗生素 + 沙丁胺醇、异丙托溴铵雾化 + 泼尼松 30～40 mg/d，5 天', '呼吸性酸中毒：首选无创通气；神志不清、痰多排不出：插管', '右心衰先治肺；利尿剂小剂量、短疗程；慎用洋地黄；禁用镇静药'] }, { h: '三、稳定期', c: C.green, items: ['戒烟（最重要）；E 组 LABA + LAMA，嗜酸性粒细胞 ≥300/μl 加激素', '长期家庭氧疗：PaO₂ ≤55，每天 >15 小时；疫苗、康复'] }, { h: '四、鉴别与检查', c: C.blue, items: ['哮喘、支扩、左心衰、肺结核；痰培养、CT、BNP、超声心动图'] }], draw: dAecopd,
      html: '<h2>慢阻肺急性加重 + 肺炎 + Ⅱ型呼衰 + 右心衰</h2><p class="en">2026-07 考过；第 10 版 p25–30、p122–125、p148–156</p>' + ans([['诊断', ['慢性阻塞性肺疾病急性加重', '社区获得性肺炎（右下肺，细菌性）', '慢性肺源性心脏病，失代偿期，右心衰竭', 'Ⅱ型呼吸衰竭；呼吸性酸中毒（失代偿）']], ['诊断依据', ['病史：长期大量吸烟，慢性咳痰、进行性气促；受凉后加重', '体征：桶状胸、哮鸣音、右下肺湿啰音；颈静脉怒张、肝颈静脉反流征、下肢水肿', '检查：PaO₂ 48、PaCO₂ 72 mmHg，pH 7.28；预计 HCO₃⁻ 29.6～40.8，实测 33，没有合并代谢性紊乱；胸片右下肺斑片影、右下肺动脉干增宽']], ['鉴别诊断', ['支气管哮喘：年轻、过敏史、发作性、可逆', '支气管扩张：大量脓痰、反复咯血、CT 双轨征', '左心衰：端坐呼吸、BNP 高、左心大']], ['进一步检查', ['痰涂片和培养、血常规、C 反应蛋白、降钙素原、电解质', '胸部 CT、心电图、超声心动图、BNP；动态血气', '稳定后做肺功能：吸入支气管舒张剂后 FEV₁/FVC <70%']], ['急性期治疗', ['控制性低流量吸氧', '支气管舒张剂雾化；短期全身激素 5 天；抗感染', '无创正压通气，不行改有创', '右心衰：改善缺氧、抗感染为主；谨慎利尿、强心；纠正电解质']], ['稳定期治疗', ['戒烟、疫苗、肺康复', 'ABE 分组吸入治疗', '长期家庭氧疗']]]) + warn('别写成哮喘：吸烟、桶状胸、CO₂ 潴留、右心衰都指向慢阻肺。Ⅱ型呼衰不能给高浓度氧。') },
    { id: 'evb', name: '真题：乙肝肝硬化，食管胃底静脉曲张破裂出血', short: '静脉曲张出血', group: REAL, cap: '呕鲜血 + 脾大腹水蜘蛛痣 → 静脉曲张破裂；补液、降门脉压、抗生素、12～24 小时内胃镜', title: '真题｜肝硬化门静脉高压，食管胃底静脉曲张破裂出血', src: '2026-07（要点回忆，数字补全）',
      stem: '患者男，[1:52 岁，乙肝病史 20 年]。[2:2 小时前呕鲜红色血约 800 ml，随后排暗红色血便]，头晕、心慌。查体：[3:血压 86/54 mmHg，心率 122 次/分，面色苍白]；[4:巩膜轻度黄染，肝掌、蜘蛛痣]；[5:腹壁静脉曲张，脾肋下 4 cm，移动性浊音阳性]。[6:血红蛋白 66 g/L，血小板 52×10⁹/L，白蛋白 27 g/L]。',
      qs: ['① 诊断与依据　② 急性期治疗　③ 慢性期治疗'], dx: '乙型肝炎肝硬化（失代偿期），门静脉高压；食管胃底静脉曲张破裂出血；失血性休克',
      ev: [['e', '乙肝 20 年', '我国肝硬化最主要病因'], ['c', '呕鲜血 800 ml、暗红血便', '上消化道大出血'], ['c', '血压 86/54，心率 122', '休克'], ['c', '黄疸、肝掌、蜘蛛痣', '肝功能减退'], ['c', '脾大、腹水、腹壁静脉曲张', '门静脉高压'], ['b', 'Hb 66、血小板 52、白蛋白 27', '重度贫血、脾亢、合成差']],
      ls: [{ h: '二、急性期', c: C.red, items: ['禁食、监护、保持气道通畅；补液；Hb <70 g/L 输血，维持 70～80', '降门脉压：特利加压素、生长抑素或奥曲肽，尽早用', '头孢曲松预防感染；静脉 PPI', '12～24 小时内胃镜：食管套扎，胃底组织胶', '止不住：三腔二囊管（≤24 小时）过渡，急诊 TIPS；乳果糖清除肠道积血'] }, { h: '三、慢性期', c: C.green, items: ['普萘洛尔或卡维地洛 + 内镜反复套扎', '恩替卡韦或替诺福韦终身抗病毒；戒酒', '限钠，螺内酯 + 呋塞米；每 6 个月查 AFP 和超声'] }, { h: '四、鉴别', c: C.amber, items: ['消化性溃疡出血、急性胃黏膜病变、胃癌、贲门黏膜撕裂'] }], draw: dEvb,
      html: '<h2>肝硬化，食管胃底静脉曲张破裂出血</h2><p class="en">2026-07 考过；第 10 版 p417–426、p460–463</p>' + ans([['诊断', ['乙型肝炎肝硬化，失代偿期，门静脉高压症', '食管胃底静脉曲张破裂出血，失血性休克', '失血性贫血（重度）、脾功能亢进、腹水']], ['诊断依据', ['病史：乙肝 20 年', '症状体征：呕鲜血、血便、休克；肝功能减退（黄疸、蜘蛛痣）；门静脉高压（脾大、腹水、腹壁静脉曲张）', '检查：贫血、血小板减少、低白蛋白']], ['鉴别诊断', ['消化性溃疡出血：节律性腹痛，多为咖啡色', '急性糜烂出血性胃炎：药物、酒精、应激', '胃癌出血；食管贲门黏膜撕裂：剧烈呕吐后']], ['进一步检查', ['病情稳定后 12～24 小时内急诊胃镜', '血型和配血、凝血、肝肾功能、电解质、血氨、乙肝病毒定量、AFP', '腹部超声或增强 CT；腹水常规、培养、血清腹水白蛋白梯度']], ['急性期治疗', ['限制性输血：血红蛋白维持 70～80 g/L，别输多', '血管活性药 + 抗生素 + 内镜治疗三件套', '三腔二囊管、TIPS']], ['慢性期治疗', ['二级预防：非选择性 β 受体拮抗剂 + 套扎', '病因治疗、腹水管理、肝癌监测、肝移植评估']]]) + warn('休克时先复苏，别急着推去做胃镜；血输多了门脉压升高，会再出血。') },
    { id: 'pq', name: '真题：急性百草枯中毒', short: '百草枯', group: REAL, cap: '没有特效药；早洗胃、白陶土、早灌流、激素；PaO₂ <40 才吸氧', title: '真题｜急性百草枯中毒', src: '2024-12（考点回忆，题干补全）',
      stem: '患者女，[1:34 岁，体重 60 kg，4 小时前口服 20% 百草枯约 30 ml]。[2:恶心、呕吐，口腔和咽部灼痛]。查体：神志清，[3:口腔黏膜糜烂]，呼吸 22 次/分，两肺呼吸音粗。[4:血气（空气）：PaO₂ 72 mmHg]。[5:尿百草枯定性强阳性]。[6:肌酐 168 μmol/L，ALT 96 U/L]。',
      qs: ['① 诊断与依据　② 治疗，要不要吸氧'], dx: '急性百草枯中毒（暴发型），急性肝、肾损伤',
      ev: [['e', '6 g，约 100 mg/kg', '>40 mg/kg，暴发型'], ['c', '恶心呕吐、口咽灼痛', '腐蚀性损伤'], ['c', '口腔黏膜糜烂', '典型体征'], ['b', 'PaO₂ 72 mmHg', '轻度低氧，暂不吸氧'], ['b', '尿百草枯强阳性', '确诊'], ['b', '肌酐、ALT 升高', '1～4 天内肝肾先坏']],
      ls: [{ h: '二、清除毒物', c: C.orange, items: ['脱衣、肥皂水清洗；清水或肥皂水洗胃', '15% 白陶土 1000 ml 或活性炭，再用 20% 甘露醇导泻', '血液灌流：越早越好，2～4 小时内；补液利尿'] }, { h: '三、保护肺', c: C.red, items: ['不常规吸氧；PaO₂ <40 mmHg 或 ARDS 才吸，维持 ≥70', '大剂量甲泼尼龙 + 环磷酰胺', '维生素 C、E，乙酰半胱氨酸，吡非尼酮'] }, { h: '四、鉴别与监测', c: C.blue, items: ['其他农药中毒（有机磷：蒜臭味、瞳孔小、胆碱酯酶低）', '血百草枯浓度、每天血气、胸部 CT、肝肾功能'] }], draw: dPq,
      html: '<h2>急性百草枯中毒</h2><p class="en">2024-12 考过；第 10 版 p894–896</p>' + ans([['诊断', '急性百草枯中毒（暴发型），急性肝损伤，急性肾损伤'], ['诊断依据', ['病史：口服 20% 百草枯 30 ml（约 6 g，100 mg/kg）', '症状体征：恶心、呕吐、口咽灼痛，口腔黏膜糜烂', '检查：尿百草枯阳性；PaO₂ 降低，肌酐、转氨酶升高']], ['治疗', ['没有特效解毒药，病死率 90%～100%', '清除：脱衣清洗、洗胃、白陶土或活性炭、导泻、利尿、早期血液灌流', '免疫抑制：甲泼尼龙、环磷酰胺', '抗氧化、抗纤维化', '呼吸支持：轻中度低氧不常规给氧；PaO₂ <40 mmHg 或 ARDS 才给氧；肺移植']], ['鉴别', '有机磷等其他农药中毒、强酸强碱中毒、其他原因的肺炎和 ARDS']]) + warn('看见低氧就写“高流量吸氧”，这题直接扣分。') },
    { id: 'gu', name: '真题：胃溃疡合并出血', short: '胃溃疡', group: REAL, cap: '餐后痛 + 胃角溃疡 + Hp 阳性 + 黑便；必须活检，根除 Hp，PPI 6～8 周', title: '真题｜胃溃疡合并上消化道出血', src: '2024-12（考点回忆，题干补全）',
      stem: '患者男，46 岁。[1:反复上腹痛 3 年，多在餐后 0.5～1 小时出现，持续 1～2 小时缓解]，[2:秋冬加重]；[3:近 1 个月服布洛芬]。[4:2 天来排柏油样便 3 次]。血压 118/74 mmHg，[5:剑突下偏左轻压痛]，无反跳痛。[6:¹³C 尿素呼气试验阳性]。[7:胃镜：胃角 1.2 cm 圆形溃疡，边缘光整，底覆白苔]。',
      qs: ['① 诊断与依据　② 鉴别　③ 检查　④ 治疗'], dx: '胃溃疡（活动期），幽门螺杆菌感染；上消化道出血',
      ev: [['e', '餐后痛、1～2 小时缓解', '胃溃疡的节律'], ['e', '秋冬加重', '周期性'], ['e', '服布洛芬', '非甾体抗炎药是第二大病因'], ['c', '柏油样便', '出血量 >50 ml'], ['c', '剑突下偏左压痛，无反跳痛', '没有穿孔'], ['b', '呼气试验阳性', '有幽门螺杆菌'], ['b', '胃角溃疡，边缘光整', '像良性，但要活检']],
      ls: [{ h: '二、鉴别', c: C.amber, items: ['胃癌（溃疡型）：形态不规则、底凹凸、边缘隆起，活检', '十二指肠溃疡：空腹痛、夜间痛；胆囊炎；功能性消化不良'] }, { h: '三、检查', c: C.blue, items: ['溃疡边缘多点活检；6～8 周后复查胃镜', '血常规、粪便隐血、血型和凝血'] }, { h: '四、治疗', c: C.green, items: ['停布洛芬；静脉 PPI 止血，必要时内镜止血', '根除 Hp：PPI + 铋剂 + 两种抗生素，10～14 天；停药 ≥4 周后复查', 'PPI 总疗程 6～8 周（十二指肠溃疡 4 周）', '手术：大出血止不住、穿孔、瘢痕性梗阻、癌变'] }], draw: dGu,
      html: '<h2>胃溃疡合并出血</h2><p class="en">2024-12 考过；第 10 版 p374–378</p>' + ans([['诊断', ['胃溃疡（胃角，活动期），幽门螺杆菌阳性', '上消化道出血']], ['诊断依据', ['病史：慢性、周期性、节律性（餐后痛）上腹痛；服非甾体抗炎药', '症状体征：柏油样便；剑突下偏左压痛', '检查：呼气试验阳性；胃镜见胃角溃疡']], ['鉴别诊断', ['溃疡型胃癌：最重要，靠活检', '十二指肠溃疡、胃泌素瘤（多发、不典型部位、难治）、慢性胆囊炎、功能性消化不良']], ['进一步检查', ['活检病理；疗程结束后复查胃镜直到愈合', '血常规、粪便隐血、凝血']], ['治疗', ['一般：停非甾体抗炎药，戒烟酒', '止血：PPI 静脉用，内镜下止血', '根除幽门螺杆菌：四联 10～14 天', '抑酸 6～8 周，加胃黏膜保护剂', '手术指征：内科无效的大出血、急性穿孔、瘢痕性幽门梗阻、癌变、难治性溃疡']]]) + warn('胃溃疡都要活检；十二指肠溃疡一般不癌变。') },
    { id: 'opp', name: '预测：重度有机磷中毒', short: '有机磷', group: PRE, cap: '蒜味 + 针尖瞳孔 + 流涎湿啰音 + 肌颤 + 昏迷 → 有机磷；阿托品化 + 氯解磷定', title: '预测｜急性有机磷农药中毒（重度）', src: '自编，按考点轮换预测',
      stem: '患者女，[1:38 岁，1 小时前争吵后口服敌敌畏约 80 ml]。查体：[2:昏迷，呼出气有大蒜味]；[3:瞳孔针尖样，大汗、流涎，两肺满布湿啰音，心率 52 次/分]；[4:面部和四肢肌束颤动]。[5:血胆碱酯酶活力 18%]；[6:血气：PaO₂ 52 mmHg，PaCO₂ 38 mmHg]。',
      qs: ['① 诊断与依据　② 抢救　③ 后面要防什么'], dx: '急性有机磷农药中毒（重度），急性肺水肿，Ⅰ型呼吸衰竭',
      ev: [['e', '口服敌敌畏', '有机磷接触史'], ['c', '昏迷、大蒜味', '中枢症状；特征气味'], ['c', '瞳孔小、流涎、湿啰音、心率慢', '毒蕈碱样表现'], ['c', '肌束颤动', '烟碱样表现'], ['b', '胆碱酯酶 18%', '<30% 为重度'], ['b', 'PaO₂ 52', '呼吸衰竭']],
      ls: [{ h: '二、抢救', c: C.red, items: ['保护气道：吸痰、吸氧，必要时插管通气', '脱衣清洗；洗胃到无农药味（敌百虫忌碱，对硫磷忌高锰酸钾）；活性炭、导泻', '阿托品：早期、足量、反复，直到阿托品化', '氯解磷定：早期、足量，恢复酶活力、治肌无力'] }, { h: '三、三道坎', c: C.orange, items: ['反跳：症状好转后几天到一周又加重', '中间型综合征：24～96 小时，呼吸肌无力 → 机械通气', '迟发性多发神经病：2～3 周后肢体麻木无力'] }, { h: '四、鉴别', c: C.blue, items: ['氨基甲酸酯中毒、吗啡中毒、脑干出血、中暑'] }], draw: dOpp,
      html: '<h2>急性有机磷中毒（重度）</h2><p class="en">预测题；第 10 版 p890–894</p>' + ans([['诊断', '急性有机磷农药中毒（重度），急性肺水肿，急性呼吸衰竭'], ['诊断依据', ['口服敌敌畏史；大蒜味', '毒蕈碱样：瞳孔缩小、流涎、大汗、肺部湿啰音、心动过缓', '烟碱样：肌束颤动；中枢：昏迷', '胆碱酯酶活力 18%（<30%）']], ['治疗', ['清除毒物：脱衣、清洗、彻底洗胃、导泻', '抗胆碱药：阿托品到阿托品化（口干、皮肤干燥、颜面潮红、心率 90～100 次/分、肺部啰音消失）', '复活药：氯解磷定，对烟碱样症状明显', '对症：机械通气、脱水、维持水电解质']], ['观察', '至少观察 3～7 天，防反跳、中间型综合征、迟发性神经病']]) + warn('瞳孔散大不等于阿托品化；散大 + 烦躁谵妄 + 高热 + 心动过速 = 阿托品中毒，要停药。') },
    { id: 'asthma', name: '预测：支气管哮喘急性发作（重度）', short: '哮喘重度', group: PRE, cap: '说单字 + 呼吸 >30 + 心率 >120 + PaCO₂ 不降 → 重度；雾化 + 静脉激素', title: '预测｜支气管哮喘急性发作期（重度）', src: '自编，按考点轮换预测',
      stem: '患者女，[1:26 岁，过敏性鼻炎，反复发作性喘息 8 年]。[2:接触花粉后喘息、气促 6 小时，端坐呼吸，只能说单字]。查体：大汗，[3:呼吸 32 次/分，心率 126 次/分，奇脉，两肺弥漫哮鸣音，呼气延长]。[4:血气（空气）：pH 7.36，PaO₂ 56 mmHg，PaCO₂ 46 mmHg]。[5:呼气流量峰值占预计值 45%]。',
      qs: ['① 诊断与依据　② 鉴别　③ 急性期、长期治疗'], dx: '支气管哮喘，急性发作期（重度）；呼吸衰竭（Ⅰ型）',
      ev: [['e', '年轻、过敏史、反复发作', '哮喘的底子'], ['c', '端坐呼吸、只能说单字', '重度'], ['c', '呼吸 >30、心率 >120、奇脉', '重度'], ['b', 'PaO₂ <60，PaCO₂ >45', '不降反升，呼吸肌疲劳'], ['b', 'PEF 45%', '<60%，重度']],
      ls: [{ h: '二、鉴别', c: C.amber, items: ['急性左心衰：高血压冠心病史、粉红泡沫痰、BNP 高', '慢阻肺、大气道阻塞（异物、肿瘤）、气胸'] }, { h: '三、急性期', c: C.red, items: ['脱离花粉，吸氧', '沙丁胺醇 + 异丙托溴铵持续雾化；静脉氨茶碱', '尽早静脉用甲泼尼龙或氢化可的松', '补液、纠正酸碱和电解质；恶化时机械通气'] }, { h: '四、长期', c: C.green, items: ['吸入激素 + 长效 β₂ 受体激动剂（首选含福莫特罗），按需也用它', '每 1～3 个月评估，控制 3 个月以上降级；避开过敏原'] }], draw: dAsthma,
      html: '<h2>支气管哮喘急性发作（重度）</h2><p class="en">预测题；第 10 版 p31–38</p>' + ans([['诊断', '支气管哮喘（急性发作期，重度），急性呼吸衰竭'], ['诊断依据', ['过敏性鼻炎，反复发作性喘息，接触花粉后发作', '端坐呼吸、说单字、大汗；呼吸 32、心率 126 次/分，奇脉，弥漫哮鸣音', 'PaO₂ 56、PaCO₂ 46 mmHg；PEF 45%']], ['鉴别诊断', ['急性左心衰（一时分不清：可用沙丁胺醇或氨茶碱，忌用肾上腺素和吗啡）', '慢阻肺、上气道阻塞、气胸']], ['进一步检查', ['动态血气、胸片（排除气胸、肺炎）、血常规、电解质', '缓解后：支气管舒张试验（FEV₁ 增加 ≥12% 且 ≥200 ml）、过敏原、呼出气一氧化氮']], ['治疗', ['急性期：吸氧、雾化支气管舒张剂、静脉激素、补液、必要时通气', '长期：含激素的吸入联合治疗，分级调整，教育']]]) + warn('PaCO₂ “正常”在哮喘发作时是坏消息；“沉默肺”更危险。') },
    { id: 'sap', name: '预测：重症急性胰腺炎', short: '重症胰腺炎', group: PRE, cap: '腹痛 + 淀粉酶 ≥3 倍 + 器官衰竭 >48 小时 = 重症；早补液、早肠内营养', title: '预测｜重症急性胰腺炎', src: '自编，按考点轮换预测',
      stem: '患者男，41 岁。[1:暴饮暴食并饮白酒后][2:上腹持续剧痛，向腰背部放射，弯腰稍减轻，呕吐后不缓解]，入院 3 天。查体：体温 38.7 ℃，[3:血压 88/56 mmHg，呼吸 32 次/分，全腹压痛、反跳痛，肠鸣音消失，脐周青紫]。[4:血淀粉酶 1 680 U/L，脂肪酶 2 100 U/L]。[5:血钙 1.72 mmol/L，C 反应蛋白 220 mg/L，甘油三酯 12.8 mmol/L]。[6:氧合指数 190，补液 48 小时后仍需呼吸支持]。',
      qs: ['① 诊断与依据　② 鉴别与检查　③ 治疗'], dx: '重症急性胰腺炎（高甘油三酯、酒精相关），急性呼吸窘迫综合征，休克',
      ev: [['e', '饱餐、饮酒', '常见诱因'], ['c', '持续上腹痛放射腰背，吐后不减', '三条里的第一条'], ['c', '低血压、腹膜炎、脐周青紫', '出血坏死'], ['b', '淀粉酶、脂肪酶 ≥3 倍', '三条里的第二条，够诊断'], ['b', '血钙 <2.0、CRP >150', '提示重'], ['b', '器官衰竭超过 48 小时', '重症的定义']],
      ls: [{ h: '二、鉴别与检查', c: C.blue, items: ['溃疡穿孔：板状腹、膈下游离气体；胆石症、肠梗阻、心梗', '增强 CT（起病 1 周左右评估坏死最好）；腹部超声查胆石；血气、肝肾功能'] }, { h: '三、治疗', c: C.green, items: ['重症监护；早期补液（乳酸林格液），24 小时内是黄金期', '禁食、必要时胃肠减压；止痛；生长抑素、PPI', '尽早肠内营养（鼻空肠管），保护肠黏膜', '不常规预防用抗生素；坏死感染用碳青霉烯类', '高甘油三酯：胰岛素、血浆置换，降到 <5.65；胆源性伴胆管炎：急诊 ERCP', '感染性坏死：先穿刺引流，再清创'] }], draw: dSap,
      html: '<h2>重症急性胰腺炎</h2><p class="en">预测题；第 10 版 p441–447</p>' + ans([['诊断', '急性胰腺炎（重症，高甘油三酯、酒精相关），急性呼吸窘迫综合征，休克'], ['诊断依据', ['典型腹痛', '淀粉酶、脂肪酶 ≥正常上限 3 倍（三条满足两条即可诊断）', '重症：呼吸、循环衰竭持续 >48 小时；脐周青紫、低钙、CRP >150 mg/L']], ['鉴别诊断', ['消化性溃疡穿孔、急性胆囊炎、急性肠梗阻、急性下壁心梗']], ['进一步检查', ['增强 CT、腹部超声、磁共振胰胆管成像', '血气、血常规、肝肾功能、电解质、血糖、血脂、乳酸']], ['治疗', ['液体复苏、器官支持、监护', '禁食、镇痛、抑酶', '早期肠内营养', '病因：降甘油三酯；ERCP', '并发症：引流、清创；腹腔间室综合征减压']]]) + warn('淀粉酶高低和轻重不成比例；血钙越低越重。') },
    { id: 'cap', name: '预测：肺炎链球菌肺炎，感染性休克', short: '重症肺炎', group: PRE, cap: '淋雨 + 寒战高热 + 铁锈色痰 + 一叶实变 → 肺炎链球菌；CURB-65 4 分要进 ICU', title: '预测｜肺炎链球菌肺炎（重症），感染性休克', src: '自编，按考点轮换预测',
      stem: '患者男，[1:28 岁，淋雨后][2:突发寒战、高热 3 天，右侧胸痛，咳铁锈色痰]。查体：体温 39.8 ℃，[3:血压 84/50 mmHg，呼吸 32 次/分，意识模糊，四肢湿冷]；[4:右下肺叩诊浊音，语颤增强，支气管呼吸音]。[5:白细胞 22×10⁹/L，中性粒细胞 92%；尿素氮 9.6 mmol/L]。[6:胸片：右下叶大片均匀实变，见支气管充气征]。',
      qs: ['① 诊断与依据　② 鉴别与检查　③ 治疗'], dx: '社区获得性肺炎（右下叶，肺炎链球菌可能），重症；感染性休克',
      ev: [['e', '青壮年、淋雨受凉', '典型诱因'], ['c', '寒战高热、胸痛、铁锈色痰', '肺炎链球菌肺炎'], ['c', '低血压、意识模糊、湿冷', '感染性休克'], ['c', '浊音、语颤增强、管状呼吸音', '肺实变'], ['b', '白细胞高；尿素氮 >7', 'CURB-65 共 4 分'], ['b', '右下叶实变、支气管充气征', '大叶性肺炎']],
      ls: [{ h: '二、鉴别与检查', c: C.blue, items: ['干酪性肺炎、阻塞性肺炎（肺癌）、肺栓塞、肺脓肿', '用药前送痰培养、血培养；血气、乳酸、降钙素原；尿抗原；胸部 CT'] }, { h: '三、治疗', c: C.green, items: ['抗休克：快速补晶体液；去甲肾上腺素维持平均动脉压 ≥65 mmHg', '抗感染：1 小时内静脉用；首选青霉素；重症先用 β-内酰胺类 + 大环内酯类，或呼吸喹诺酮', '吸氧，呼衰时通气；退热补液；必要时小剂量激素', '3 天不退热：查耐药、脓胸、误诊；体温正常 2～3 天再停药'] }], draw: dCap,
      html: '<h2>肺炎链球菌肺炎，感染性休克</h2><p class="en">预测题；第 10 版 p48–52</p>' + ans([['诊断', '社区获得性肺炎（右下叶，肺炎链球菌可能性大，重症），感染性休克'], ['诊断依据', ['青壮年，淋雨后急性起病；寒战高热、胸痛、铁锈色痰', '右下肺实变体征；血压 84/50 mmHg、意识模糊、四肢湿冷', '白细胞和中性粒细胞升高；胸片右下叶实变、支气管充气征', 'CURB-65：意识、尿素氮、呼吸、血压各 1 分，共 4 分']], ['鉴别诊断', ['肺结核（干酪性肺炎）、肺癌伴阻塞性肺炎、急性肺脓肿、肺栓塞']], ['进一步检查', ['痰涂片和培养 + 药敏、血培养', '血气、乳酸、降钙素原、肝肾功能、胸部 CT']], ['治疗', ['液体复苏、血管活性药', '尽早抗菌', '对症和器官支持，防并发症（脓胸、肺外感染）']]]) + warn('支原体用大环内酯类；肺炎链球菌别先写阿奇霉素单药。') },
    { id: 'uc', name: '预测：溃疡性结肠炎（重度活动）', short: '重度溃结', group: PRE, cap: '反复黏液脓血便 + 从直肠连续向上 + 全身症状 → 重度溃结；静脉激素', title: '预测｜溃疡性结肠炎（慢性复发型，左半结肠，重度活动期）', src: '自编，按考点轮换预测',
      stem: '患者女，[1:30 岁，反复黏液脓血便 2 年]。[2:加重 2 周，每天 10 余次，左下腹痛，里急后重，便后缓解]。查体：[3:体温 38.2 ℃，脉搏 112 次/分]，左下腹压痛，无反跳痛。[4:血红蛋白 82 g/L，血沉 62 mm/h]。[5:粪便培养 3 次阴性]。[6:肠镜：直肠到降结肠弥漫充血、糜烂、连续性浅溃疡，触之易出血]。',
      qs: ['① 诊断与依据　② 鉴别　③ 治疗'], dx: '溃疡性结肠炎，慢性复发型，左半结肠，重度活动期；中度贫血',
      ev: [['e', '反复脓血便 2 年', '慢性复发型'], ['c', '每天 10 余次，里急后重', '≥6 次，重度'], ['c', '发热、脉搏 112', '全身症状，重度'], ['b', 'Hb 82、血沉 62', '<105、>30，重度'], ['b', '粪便培养阴性', '排除感染性肠炎'], ['b', '直肠起、连续、浅溃疡', '和克罗恩病分开']],
      ls: [{ h: '二、鉴别', c: C.amber, items: ['克罗恩病：右下腹痛、跳跃、纵行溃疡、瘘管', '菌痢、阿米巴、艰难梭菌、结直肠癌、肠结核'] }, { h: '三、治疗', c: C.green, items: ['住院；补液、纠正贫血和电解质；肠内营养', '首选静脉激素：甲泼尼龙 40～60 mg/d 或氢化可的松 300～400 mg/d', '3～5 天无效：英夫利昔单抗、环孢素，或手术', '缓解后：美沙拉嗪或生物制剂维持；激素不能维持', '不用止泻药、抗胆碱药，防中毒性巨结肠'] }, { h: '四、手术指征', c: C.red, items: ['大出血、穿孔、癌变；中毒性巨结肠内科无效'] }], draw: dUc,
      html: '<h2>溃疡性结肠炎（重度活动期）</h2><p class="en">预测题；第 10 版 p388–391</p>' + ans([['诊断', '溃疡性结肠炎，慢性复发型，左半结肠型，活动期（重度）；中度贫血'], ['诊断依据', ['反复黏液脓血便 2 年，加重 2 周，每天 10 余次，里急后重', '发热、脉搏 112 次/分；血红蛋白 82 g/L、血沉 62 mm/h', '肠镜：直肠开始、连续弥漫、浅溃疡；粪便培养阴性']], ['鉴别诊断', ['克罗恩病、感染性肠炎、阿米巴肠炎、结直肠癌、缺血性肠炎']], ['进一步检查', ['活检病理：隐窝脓肿、隐窝结构改变', '腹部平片（警惕中毒性巨结肠）、CRP、钙卫蛋白、艰难梭菌、巨细胞病毒']], ['治疗', ['活动期：静脉激素；无效转换；手术', '维持：至少 4 年，美沙拉嗪或免疫抑制剂、生物制剂', '病程 8～10 年后定期肠镜查癌变']]]) + warn('急性重度时不做钡灌肠和全结肠镜；激素只诱导缓解，不维持。') },
    { id: 'ahf', name: '预测：急性左心衰 + 高血压急症', short: '急性左心衰', group: PRE, cap: '夜间憋醒 + 粉红泡沫痰 + 两肺湿啰音 + 血压高 → 坐起、吸氧、利尿、扩管', title: '预测｜急性左心衰竭（急性肺水肿），高血压急症', src: '自编，按考点轮换预测',
      stem: '患者男，[1:66 岁，高血压 15 年，未规律服药]，[2:因感冒静脉输液后][3:夜间突然憋醒，端坐呼吸，咳粉红色泡沫痰]。查体：[4:血压 210/120 mmHg，心率 128 次/分，呼吸 34 次/分，皮肤温暖]；[5:两肺满布湿啰音和哮鸣音，心尖部舒张早期奔马律]。[6:NT-proBNP 6 800 ng/L，胸片见蝶形肺门影]。',
      qs: ['① 诊断与依据　② 鉴别与检查　③ 抢救'], dx: '急性左心衰竭（急性肺水肿，湿暖型）；高血压急症，高血压 3 级（很高危）',
      ev: [['e', '高血压 15 年没控制', '左心后负荷重'], ['e', '感冒、输液', '诱因：感染、容量过多'], ['c', '端坐呼吸、粉红泡沫痰', '急性肺水肿'], ['c', '210/120，皮肤温暖', '高血压急症；湿暖型'], ['c', '两肺湿啰音、奔马律', '左心衰'], ['b', 'BNP 高、蝶形影', '支持心衰']],
      ls: [{ h: '二、抢救', c: C.red, items: ['坐起、双腿下垂；高流量吸氧或无创通气', '呋塞米 20～40 mg 静注', '硝普钠或硝酸甘油静滴：先降压、减负荷（1 小时内降幅 ≤25%）', '吗啡小剂量镇静（呼吸抑制、低血压者不用）；氨茶碱', '快速房颤时用毛花苷丙；低血压、低灌注才用多巴酚丁胺等'] }, { h: '三、鉴别与检查', c: C.blue, items: ['支气管哮喘：年轻、过敏史、BNP 不高；肺炎、肺栓塞、ARDS', '心电图、肌钙蛋白（查心梗）、超声心动图、血气、肾功能'] }, { h: '四、稳定后', c: C.green, items: ['射血分数低：沙库巴曲缬沙坦 + β 受体拮抗剂 + 螺内酯 + 达格列净', '控制血压 <130/80，限盐，防感染'] }], draw: dAhf,
      html: '<h2>急性左心衰竭，高血压急症</h2><p class="en">预测题；第 10 版 p186–188、p270–271</p>' + ans([['诊断', ['急性左心衰竭（急性肺水肿），心功能 Killip 分级只用于心梗，这里写“湿暖型”', '高血压 3 级（很高危），高血压急症']], ['诊断依据', ['高血压 15 年，感染、输液诱发', '夜间憋醒、端坐呼吸、粉红色泡沫痰；血压 210/120 mmHg，两肺湿啰音、奔马律', 'NT-proBNP 6 800 ng/L，蝶形肺门影']], ['鉴别诊断', ['支气管哮喘急性发作、慢阻肺急性加重、肺栓塞、ARDS']], ['抢救', ['体位、吸氧、无创通气', '利尿、扩血管', '镇静、平喘', '正性肌力药只给低灌注者', '去除诱因、病因']], ['长期', '按射血分数选药；严格控制血压']]) + warn('急性肺水肿时不能新加 β 受体拮抗剂；血压高、四肢暖时不用升压药和强心药打头。') },
    { id: 'ms', name: '预测：风心病二尖瓣狭窄伴房颤', short: '二狭伴房颤', group: PRE, cap: '心尖部隆隆样舒张期杂音 + 房颤 → 二尖瓣狭窄；抗凝只用华法林', title: '预测｜风湿性心脏病，二尖瓣狭窄（重度），心房颤动', src: '自编，按考点轮换预测',
      stem: '患者女，[1:48 岁，青少年时反复咽痛、关节痛]。[2:活动后气促 6 年，加重伴心慌 3 天]。查体：[3:两颧紫红，心尖部舒张期隆隆样杂音伴震颤，第一心音强弱不等]；[4:心率 138 次/分，绝对不齐，脉搏 102 次/分]，两肺底湿啰音。[5:心电图：心房颤动]。[6:超声：二尖瓣口 1.2 cm²，左房内径 56 mm]。',
      qs: ['① 诊断与依据　② 检查　③ 治疗'], dx: '风湿性心脏病：二尖瓣狭窄（重度），心房颤动，心功能 Ⅲ级',
      ev: [['e', '青少年反复咽痛、关节痛', '风湿热史'], ['c', '气促 6 年，加重 3 天', '房颤诱发加重'], ['c', '二尖瓣面容、隆隆样杂音', '二尖瓣狭窄'], ['c', '心率 138、脉搏 102', '脉搏短绌，房颤'], ['b', 'f 波', '房颤是最常见心律失常'], ['b', '瓣口 1.2 cm²、左房大', '<1.5 cm² 为重度']],
      ls: [{ h: '二、检查', c: C.blue, items: ['经食管超声：查左房血栓；胸片（双房影）；BNP；凝血'] }, { h: '三、治疗', c: C.green, items: ['控制心室率：β 受体拮抗剂、洋地黄；急性肺水肿用利尿剂、硝酸酯，别用扩小动脉的药', '抗凝：华法林，INR 2.0～3.0，不用新型口服抗凝药', '复律前：抗凝 3 周或食管超声排除血栓', '瓣膜：球囊扩张（瓣叶软、无血栓、反流轻）或换瓣', '苄星青霉素预防风湿热复发'] }, { h: '四、鉴别', c: C.amber, items: ['左房黏液瘤（杂音随体位变）、主动脉瓣反流的 Austin-Flint 杂音、甲亢'] }], draw: dMs,
      html: '<h2>风心病二尖瓣狭窄伴房颤</h2><p class="en">预测题；第 10 版 p305–308、p200–203</p>' + ans([['诊断', ['风湿性心脏病：二尖瓣狭窄（重度）', '心房颤动伴快速心室率', '心功能 Ⅲ级（NYHA）']], ['诊断依据', ['青少年风湿热史；活动后气促 6 年，加重 3 天', '二尖瓣面容，心尖部舒张期隆隆样杂音伴震颤；心律绝对不齐、脉搏短绌；肺底湿啰音', '心电图房颤；超声瓣口 1.2 cm²，左房增大']], ['治疗', ['控制心室率、利尿', '华法林抗凝（INR 2～3）', '介入或手术解除狭窄', '预防风湿热和感染性心内膜炎']], ['并发症', '房颤、急性肺水肿、血栓栓塞（脑栓塞最多）、右心衰、感染性心内膜炎、肺部感染']]) + warn('中重度二尖瓣狭窄合并房颤，不管 CHA₂DS₂-VASc 几分都要抗凝，而且只能用华法林。') },
    { id: 'ie', name: '预测：感染性心内膜炎', short: '心内膜炎', group: PRE, cap: '瓣膜病 + 长期发热 + 新杂音 + 栓塞 → 心内膜炎；先抽血培养再用药', title: '预测｜亚急性感染性心内膜炎', src: '自编，按考点轮换预测',
      stem: '患者男，[1:35 岁，二尖瓣脱垂伴反流 6 年，2 个月前拔牙]。[2:反复发热 5 周，体温 38～39 ℃，乏力、盗汗]。查体：睑结膜苍白，[3:心尖部全收缩期杂音较前增强]；[4:指端瘀点，脾肋下 2 cm]。[5:血培养 2 次均为草绿色链球菌]。[6:超声：二尖瓣赘生物 12 mm，重度反流]。血红蛋白 92 g/L，尿红细胞（+）。',
      qs: ['① 诊断与依据　② 检查　③ 治疗与手术指征'], dx: '亚急性感染性心内膜炎（二尖瓣，草绿色链球菌），二尖瓣重度反流；中度贫血',
      ev: [['e', '瓣膜病 + 拔牙', '易患因素'], ['c', '反复发热 5 周', '最常见的症状（2024-01 考过）'], ['c', '杂音变了', '瓣膜被破坏'], ['c', '瘀点、脾大', '免疫、栓塞表现'], ['b', '血培养 2 次阳性', '主要标准之一'], ['b', '赘生物', '主要标准之二，确诊']],
      ls: [{ h: '二、检查', c: C.blue, items: ['用药前血培养：每隔 1 小时抽 1 次，共 3 次，每次 20 ml', '经食管超声最敏感；血常规、血沉、尿常规、心电图；头颅影像'] }, { h: '三、治疗', c: C.green, items: ['早期、足量、静脉、联合、长疗程：草绿色链球菌用青霉素（或头孢曲松），自体瓣膜 2～6 周', '治心衰、贫血；监测栓塞'] }, { h: '四、手术', c: C.red, items: ['瓣膜反流致急性心衰、肺水肿', '感染控制不住：脓肿、真菌、持续血培养阳性', '防栓塞：赘生物 >10 mm 且已有栓塞或瓣膜功能重度不全'] }, { h: '五、鉴别', c: C.amber, items: ['风湿热、结核、淋巴瘤、系统性红斑狼疮'] }], draw: dIe,
      html: '<h2>亚急性感染性心内膜炎</h2><p class="en">预测题；第 10 版 p321–326</p>' + ans([['诊断', '亚急性感染性心内膜炎（二尖瓣，草绿色链球菌），二尖瓣重度反流，中度贫血'], ['诊断依据', ['主要标准：血培养 2 次草绿色链球菌阳性；超声见赘生物和新的反流', '次要标准：易患因素（瓣膜病）、发热 ≥38 ℃、血管和免疫现象', '确诊 = 2 主；或 1 主 + 3 次；或 5 次']], ['进一步检查', ['重复血培养 + 药敏；经食管超声', '炎症指标、肾功能、尿常规、腹部和头颅影像']], ['治疗', ['抗生素：早期、足量、静脉、长疗程，选杀菌剂', '手术：心衰、感染失控、防栓塞']], ['并发症', '心衰（最常见死因）、细菌性动脉瘤、栓塞（脑、脾、肾）、脓肿']]) + warn('先抽血培养再用抗生素；亚急性最常见是草绿色链球菌，急性是金黄色葡萄球菌。') }
  ];

  var TABLE = '<h2>大题一表过</h2>' + M.tb(['病', '题眼', '确诊', '第一步治疗', '最容易丢的分'], [
    ['高血压 + NSTEMI', 'ST 压低 + 肌钙蛋白阳性', '冠脉造影', '硝酸甘油 + β 受体拮抗剂，双抗', '忘写 3 级、很高危'],
    ['STEMI + 房颤', '弓背抬高 + 绝对不齐', '冠脉造影', '急诊 PCI', '写错梗死部位、漏 Killip'],
    ['肺栓塞', '气短 + 一侧腿肿', 'CTPA', '抗凝', '写成肺炎；血压正常也去溶栓'],
    ['慢阻肺急性加重', '吸烟 + 桶状胸 + CO₂ 潴留', '肺功能、血气', '低浓度氧、抗感染、无创通气', '漏写右心衰、酸中毒'],
    ['静脉曲张出血', '呕鲜血 + 脾大腹水', '急诊胃镜', '补液 + 特利加压素 + 抗生素', '输血过多'],
    ['百草枯', '口腔溃烂 + 肺', '尿、血百草枯', '洗胃 + 白陶土 + 灌流', '给高浓度氧'],
    ['胃溃疡', '餐后痛 + 胃角', '胃镜 + 活检', '根除 Hp + PPI', '忘活检'],
    ['有机磷', '蒜味 + 针尖瞳孔 + 肌颤', '胆碱酯酶', '阿托品 + 氯解磷定', '漏中间型综合征'],
    ['哮喘重度', '说单字、心率 >120', '舒张试验', '雾化 + 静脉激素', 'PaCO₂ 正常当好事'],
    ['重症胰腺炎', '腰背痛 + 器官衰竭 >48 h', '增强 CT', '补液', '分度写错'],
    ['肺炎 + 休克', '铁锈色痰 + 一叶实变', '痰、血培养', '抗休克 + 1 小时内抗菌', '漏 CURB-65'],
    ['重度溃结', '脓血便 ≥6 次 + 全身症状', '肠镜活检', '静脉激素', '用止泻药'],
    ['急性左心衰', '粉红泡沫痰 + 奔马律', 'BNP、超声', '坐起、吸氧、利尿、扩管', '急性期加 β 受体拮抗剂'],
    ['二狭 + 房颤', '隆隆样杂音 + 绝对不齐', '超声', '控制心率 + 华法林', '写新型口服抗凝药'],
    ['心内膜炎', '发热 + 杂音变 + 栓塞', '血培养、超声', '静脉大剂量抗生素', '没抽血培养就用药']
  ]) + '<h2>答题框架</h2><ol><li>诊断写全：病名 + 部位 + 分级或分期 + 并发症 + 基础病</li><li>依据分三行：病史；症状体征；检查。题干给的异常数字都抄进去</li><li>鉴别写 2～4 个，每个一句“靠什么分开”</li><li>检查先写确诊的，再写评估病情的</li><li>治疗分急性期、长期；先救命，再治病因</li></ol>';

  var QUIZ = [
    { id: 'nstemi', q: '胸痛 2 小时，Ⅱ、Ⅲ、aVF 导联 ST 段压低 0.2 mV，肌钙蛋白阳性。诊断是', o: ['不稳定型心绞痛', '急性下壁 ST 段抬高型心梗', '急性非 ST 段抬高型心梗', '变异型心绞痛', '心包炎'], a: 2, why: '压低 + 肌钙蛋白阳性' },
    { id: 'nstemi', q: '上题处理中，不应选择的是', o: ['阿司匹林', '替格瑞洛', '低分子肝素', '溶栓', '他汀'], a: 3, why: '非 ST 段抬高型心梗不溶栓' },
    { id: 'stemi', q: '急性前壁心梗发病 3 小时，附近医院 40 分钟内可做急诊 PCI。首选', o: ['溶栓', '急诊 PCI', '保守治疗', '择期造影', '搭桥'], a: 1, why: '能及时做就首选 PCI' },
    { id: 'stemi', q: '急性心梗伴快速房颤，血压 74/40 mmHg。首先', o: ['静注胺碘酮', '静注毛花苷丙', '同步电复律', '口服美托洛尔', '观察'], a: 2, why: '血流动力学不稳定' },
    { id: 'pte', q: '呼吸困难伴低热，抗生素无效，右下肢水肿，心电图右束支阻滞。确诊首选', o: ['D-二聚体', '胸片', 'CT 肺动脉造影', '痰培养', '冠脉造影'], a: 2, why: '2025-06 考过大题' },
    { id: 'pte', q: '上题血压 122/76 mmHg，基础治疗是', o: ['溶栓', '抗凝', '抗血小板', '手术取栓', '抗生素'], a: 1, why: '溶栓只给高危' },
    { id: 'aecopd', q: '慢阻肺急性加重，PaO₂ 48、PaCO₂ 72 mmHg。吸氧浓度应为', o: ['28%～30%', '40%～50%', '60%', '80%', '纯氧'], a: 0, why: '控制性低浓度' },
    { id: 'aecopd', q: '慢阻肺急性加重，pH 7.28，神志清、能咳痰。机械通气首选', o: ['无创正压通气', '气管插管', '气管切开', '高频通气', '不需要'], a: 0, why: '呼吸性酸中毒是无创通气指征' },
    { id: 'evb', q: '肝硬化大出血，血红蛋白 66 g/L，输血目标是', o: ['60～70 g/L', '70～80 g/L', '90～100 g/L', '110～120 g/L', '正常'], a: 1, why: '限制性输血' },
    { id: 'evb', q: '食管静脉曲张出血，尽早使用的药物组合是', o: ['PPI + 抗酸药', '特利加压素 + 头孢曲松', '普萘洛尔 + 呋塞米', '维生素 K + 氨甲环酸', '奥曲肽 + 阿司匹林'], a: 1, why: '降门脉压 + 预防感染' },
    { id: 'pq', q: '百草枯中毒，PaO₂ 72 mmHg。正确的是', o: ['立即高流量吸氧', '高压氧', '暂不吸氧，密切监测', '纯氧面罩', '立即插管'], a: 2, why: 'PaO₂ <40 mmHg 或 ARDS 才吸氧' },
    { id: 'gu', q: '胃角溃疡边缘光整，下一步必须', o: ['直接根除 Hp 不用活检', '多点活检', '钡餐', '手术', '3 年后复查'], a: 1, why: '排除溃疡型胃癌' },
    { id: 'opp', q: '有机磷中毒第 3 天，神志清，突然抬头困难、呼吸费力，胆碱酯酶低。考虑', o: ['反跳', '中间型综合征', '迟发性神经病', '阿托品中毒', '低钾'], a: 1, why: '24～96 小时，呼吸肌无力' },
    { id: 'asthma', q: '哮喘发作，PaCO₂ 由 32 升到 46 mmHg，说明', o: ['好转', '呼吸肌疲劳，病情加重', '吸氧过多', '代谢性碱中毒', '无意义'], a: 1, why: '准备机械通气' },
    { id: 'sap', q: '重症急性胰腺炎的定义关键是', o: ['淀粉酶 >1000', '器官衰竭持续 >48 小时', '腹痛剧烈', '发热', '有胰周积液'], a: 1, why: '一过性（≤48 小时）为中重症' },
    { id: 'cap', q: '意识模糊、尿素氮 9.6 mmol/L、呼吸 32 次/分、血压 84/50 mmHg、28 岁。CURB-65 为', o: ['2 分', '3 分', '4 分', '5 分', '1 分'], a: 2, why: '年龄不得分' },
    { id: 'uc', q: '重度活动期溃疡性结肠炎首选', o: ['口服美沙拉嗪', '静脉糖皮质激素', '洛哌丁胺', '硫唑嘌呤', '抗生素'], a: 1, why: '3～5 天无效再转换' },
    { id: 'ahf', q: '急性肺水肿，血压 210/120 mmHg，四肢温暖。首选的一组是', o: ['多巴胺 + 补液', '硝普钠 + 呋塞米', '美托洛尔 + 地高辛', '去甲肾上腺素', '多巴酚丁胺'], a: 1, why: '湿暖型' },
    { id: 'ms', q: '重度二尖瓣狭窄合并房颤，抗凝选', o: ['利伐沙班', '达比加群', '华法林', '阿司匹林', '氯吡格雷'], a: 2, why: '瓣膜性房颤只用华法林' },
    { id: 'ie', q: '怀疑感染性心内膜炎，用抗生素前最重要的是', o: ['胸部 CT', '多次抽血培养', '骨髓穿刺', '冠脉造影', '等体温下降'], a: 1, why: '先取标本' }
  ];
  K.page({
    title: '内科学病例分析大题拆解', sub: '15 分案例题实战：题干线索按病史、症状体征、检查三色标出，逐条连到答题纸；近年真题 7 道 + 预测 8 道',
    items: X.items(CASES), defaultId: 'nstemi', quiz: QUIZ, table: TABLE, tableName: '大题一表过'
  });
})();
