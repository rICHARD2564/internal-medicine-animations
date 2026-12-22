/* 肺功能与血气判读图解：按人卫《内科学》第 10 版第二篇第一、四、十六章（p14–15、p33、p148–151），代偿公式按《诊断学》第 10 版表 5-3-5 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, M = window.Med, C = K.C;

  /* ---------- 1 四种通气功能 ---------- */
  function dVol(g, q) {
    K.title(g, '先看比值，再看肺总量：两步分出四种通气功能', '第 10 版 p14–15 表 2-1-2');
    var X0 = 60, base = 372, u = 40, cols = [['正常', 4.5, 1.5, '80%', C.green, '比值正常，TLC 正常'], ['阻塞性', 3.6, 3.2, '50%', C.red, '气出不去：RV 多了'], ['限制性', 2.5, 1.0, '86%', C.blue, '气装不进：TLC 少了'], ['混合性', 1.9, 2.0, '52%', C.purple, '两样都有']], bars = [];
    S('line', { x1: X0 - 14, x2: 560, y1: base, y2: base, stroke: 'var(--mut)' }, g);
    cols.forEach(function (c, i) {
      var x = X0 + i * 128, G = S('g', null, g), rv = S('rect', { x: x, y: base, width: 78, height: 0, fill: c[4], 'fill-opacity': .25, stroke: c[4], 'stroke-width': 1.4 }, G), vc = S('rect', { x: x, y: base, width: 78, height: 0, fill: c[4], 'fill-opacity': .72, stroke: c[4], 'stroke-width': 1.4 }, G);
      var t1 = K.text(G, x + 39, 0, 'VC', { size: 13, bold: true, anchor: 'middle' }), t2 = K.text(G, x + 39, 0, 'RV', { size: 13, bold: true, anchor: 'middle' }); t1.style.fill = 'var(--on)';
      var tl = K.text(G, x + 39, 0, 'TLC ' + (c[1] + c[2]).toFixed(1) + ' L', { size: 13, bold: true, anchor: 'middle', color: c[4] });
      K.text(G, x + 39, base + 22, c[0], { size: 16, bold: true, anchor: 'middle', color: c[4] }); K.text(G, x + 39, base + 42, 'FEV₁/FVC ' + c[3], { size: 13, anchor: 'middle', bold: true }); K.text(G, x + 39, base + 61, c[5], { size: 12.5, anchor: 'middle', cls: 't-mut' });
      bars.push(function (k) { var h2 = c[2] * u * k, h1 = c[1] * u * k; rv.setAttribute('y', base - h2); rv.setAttribute('height', h2); vc.setAttribute('y', base - h2 - h1); vc.setAttribute('height', h1); t2.setAttribute('y', base - h2 / 2 + 5); t1.setAttribute('y', base - h2 - h1 / 2 + 5); tl.setAttribute('y', base - h1 - h2 - 9); });
      q.show(G, 200 + i * 700);
    });
    // 决策
    var a = K.box(g, 640, 60, 240, 46, '① FEV₁/FVC 降低？', { color: C.acc, size: 16 }), n1 = K.box(g, 590, 148, 150, 46, '否：看 TLC', { color: C.mut, size: 14.5 }), y1 = K.box(g, 786, 148, 150, 46, '是：看 TLC', { color: C.red, size: 14.5 });
    q.show(a, 3000); q.show(n1, 3500); q.show(y1, 3500); q.show(K.arrow(g, 720, 108, 670, 145, { w: 2 }), 3400); q.show(K.arrow(g, 800, 108, 856, 145, { w: 2 }), 3400);
    [[584, '正常', '正常', C.green], [668, '降低', '限制性', C.blue], [780, '正常或↑', '阻塞性', C.red], [864, '降低', '混合性', C.purple]].forEach(function (r, i) { var G = S('g', null, g); K.text(G, r[0] + 38, 214, 'TLC ' + r[1], { size: 12, anchor: 'middle', cls: 't-mut' }); K.box(G, r[0], 224, 76, 40, r[2], { color: r[3], size: 15 }); q.show(G, 4300 + i * 400); });
    var c1 = K.card(g, 584, 284, 356, 0, '错题本 0011', ['FEV₁/FVC 62%，RV 增高、TLC 正常 → 阻塞性，不是混合性', 'RV 升高是“气出不去”的结果，不是限制的证据；混合性的唯一标志是 TLC 降低'], { color: C.amber, size: 13.5 }); q.show(c1.g, 6200);
    var c2 = K.card(g, 60, 446, 500, 0, '各见于什么病', ['阻塞：慢阻肺、哮喘　限制（肺内）：间质性肺疾病、结节病', '限制（肺外）：胸腔积液、胸膜肥厚、胸廓畸形、呼吸肌无力'], { color: C.teal, size: 13.5 }); q.show(c2.g, 7400);
    var e = K.text(g, 584, 452, '左图数值为示意，用来比较高低', { size: 12.5, cls: 't-mut' }); q.show(e, 3000);
    q.tick = function (t) { bars.forEach(function (f, i) { f(Sh.ease((t - 300 - i * 700) / 900)); }); };
  }

  /* ---------- 2 流量-容积曲线 ---------- */
  function dLoop(g, q) {
    K.title(g, '流量—容积曲线：看形状就能认', '第 10 版 p14 图 2-1-2');
    var P = [
      ['正常', C.green, [[0, 0], [.16, 8.6], [.5, 7.6], [1.6, 5.4], [3, 2.6], [4.5, 0]], 4.5, '快速冲到峰值，再斜着直线下降', 0],
      ['阻塞性', C.red, [[0, 0], [.14, 4.4], [.34, 3.2], [.8, 1.7], [1.8, .85], [3.6, 0]], 3.6, '峰值低，下降支向内凹（呼气拖长）', 0],
      ['限制性', C.blue, [[0, 0], [.13, 7.4], [.36, 6.6], [1.1, 4], [1.8, 1.8], [2.4, 0]], 2.4, '又瘦又高：肺容积小，流速不低', .9],
      ['大气道固定狭窄', C.purple, [[0, 0], [.3, 3], [.8, 3.2], [2.6, 3.1], [3.6, 2.2], [4.4, 0]], 4.4, '呼气峰被削平，像一段平台', 0]
    ], pl = [];
    P.forEach(function (p, i) {
      var x = 24 + (i % 2) * 466, y = 54 + Math.floor(i / 2) * 226, G = S('g', null, g); S('rect', { x: x, y: y, width: 446, height: 214, rx: 14, class: 'pc' }, G);
      K.text(G, x + 18, y + 28, p[0], { size: 17, bold: true, color: p[1] }); K.para(G, x + 292, y + 88, p[4], { size: 14, width: 140 });
      var ax = x + 52, ay = y + 182, X = function (v) { return ax + v / 5 * 220; }, Y = function (f) { return ay - f / 9.6 * 138; };
      S('path', { d: 'M' + ax + ',' + (ay - 144) + 'V' + ay + 'H' + (ax + 226), fill: 'none', stroke: 'var(--mut)', 'stroke-width': 1.3 }, G); K.text(G, ax - 8, ay - 132, '流量', { size: 12, anchor: 'end', cls: 't-mut' }); K.text(G, ax + 226, ay + 17, '呼出容积 →', { size: 12, anchor: 'end', cls: 't-mut' });
      if (i) { var n = P[0][2].map(function (v) { return [X(v[0]), Y(v[1])]; }); S('path', { d: Sh.smooth(n, false, .75), fill: 'none', stroke: C.green, 'stroke-width': 1.6, 'stroke-dasharray': '5 4', opacity: .6 }, G); }
      var pt = p[2].map(function (v) { return [X(v[0] + p[5]), Y(v[1])]; }), d = Sh.smooth(pt, false, .75), path = S('path', { d: d, fill: 'none', stroke: p[1], 'stroke-width': 3.4, 'stroke-linecap': 'round' }, G), len = 700; try { len = path.getTotalLength(); } catch (e) { }
      path.setAttribute('stroke-dasharray', len); path.setAttribute('stroke-dashoffset', len); pl.push([path, len, 500 + i * 1500]); q.show(G, 200 + i * 1500);
    });
    var c = K.text(g, 480, 524, '绿色虚线是正常曲线。阻塞看“凹”，限制看“窄”，大气道狭窄看“平”', { size: 15, bold: true, anchor: 'middle', color: C.acc }); q.show(c, 6800);
    q.tick = function (t) { pl.forEach(function (p) { p[0].setAttribute('stroke-dashoffset', (p[1] * (1 - Sh.clamp((t - p[2]) / 1500, 0, 1))).toFixed(1)); }); };
  }

  /* ---------- 3 舒张试验、激发试验 ---------- */
  function dRev(g, q) {
    K.title(g, '舒张试验看“升”，激发试验看“降”', '第 10 版 p33');
    var A = S('g', null, g); S('rect', { x: 24, y: 54, width: 450, height: 330, rx: 14, class: 'pc' }, A); K.text(A, 44, 82, '支气管舒张试验：证明可逆', { size: 16.5, bold: true, color: C.green }); K.text(A, 44, 104, '吸沙丁胺醇，20 分钟后重测 FEV₁', { size: 13.5, cls: 't-mut' });
    var bs = [[1.8, 2.16, '+20%，+360 ml', '阳性', C.green], [.9, 1.02, '+13%，+120 ml', '阴性：绝对值不够', C.red]], up = [];
    bs.forEach(function (b, i) { var x = 74 + i * 206, by = 318; S('line', { x1: x - 18, x2: x + 154, y1: by, y2: by, stroke: 'var(--mut)' }, A); [b[0], b[1]].forEach(function (v, j) { var r = S('rect', { x: x + j * 70, y: by - v * 76, width: 52, height: v * 76, rx: 4, fill: j ? b[4] : C.mut, 'fill-opacity': j ? .8 : .45 }, A); K.text(A, x + j * 70 + 26, by + 18, j ? '用药后' : '用药前', { size: 12.5, anchor: 'middle', cls: 't-mut' }); var t = K.text(A, x + j * 70 + 26, by - v * 76 - 7, v.toFixed(2) + ' L', { size: 13, bold: true, anchor: 'middle' }); if (j) up.push([r, t, b[0], v, by, 1600 + i * 1700]); }); var tt = K.text(A, x + 62, by + 40, b[2], { size: 14, bold: true, anchor: 'middle' }), t2 = K.text(A, x + 62, by + 58, b[3], { size: 14, bold: true, anchor: 'middle', color: b[4] }); q.show(tt, 2600 + i * 1700); q.show(t2, 2900 + i * 1700); });
    q.show(A, 200);
    var B = S('g', null, g); S('rect', { x: 488, y: 54, width: 448, height: 330, rx: 14, class: 'pc' }, B); K.text(B, 508, 82, '支气管激发试验：证明高反应', { size: 16.5, bold: true, color: C.red }); K.text(B, 508, 104, '逐级吸入醋甲胆碱或组胺', { size: 13.5, cls: 't-mut' }); q.show(B, 4600);
    var ch = K.chart(g, { x: 556, y: 130, w: 340, h: 176, x0: 0, x1: 5, y0: 60, y1: 104, grid: true, xticks: [[0, '基础'], [1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5 级']], yticks: [[60, '60'], [80, '80'], [100, '100']], ylabel: 'FEV₁（基础值 %）', series: [{ pts: [[0, 100], [1, 98], [2, 93], [3, 84], [4, 73], [5, 66]], color: C.red, label: '哮喘', lpos: [1.5, 87] }, { pts: [[0, 100], [1, 100], [2, 99], [3, 98], [4, 97], [5, 96]], color: C.green, label: '正常', lpos: [4.1, 99.6] }] }); q.show(ch.g, 4600);
    var hl = ch.hline(80, C.amber, '下降 ≥20% 为阳性', { anchor: 'start' }); q.show(hl, 6200);
    var n = K.text(g, 508, 366, '只用于非发作期、FEV₁ 在预计值 70% 以上的病人', { size: 13.5, bold: true, color: C.amber }); q.show(n, 7000);
    var c1 = K.card(g, 24, 398, 298, 0, '舒张试验阳性', 'FEV₁ 增加 ≥12%，并且绝对值增加 ≥200 ml', { color: C.green, size: 14 }), c2 = K.card(g, 332, 398, 298, 0, '激发试验阳性', 'FEV₁ 下降 ≥20%，提示气道高反应性', { color: C.red, size: 14 }), c3 = K.card(g, 640, 398, 296, 0, 'PEF 变异率', '平均每日昼夜变异率 >10%，或周变异率 >20%', { color: C.blue, size: 14 }); K.equalize([c1, c2, c3]); q.show(c1.g, 7600); q.show(c2.g, 8100); q.show(c3.g, 8600);
    var e = K.text(g, 480, 508, '有典型症状，再加上三项中的任意一项，就支持哮喘的可变气流受限', { size: 14.5, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 9200);
    q.tick = function (t) { up.forEach(function (b) { var k = Sh.ease((t - b[5]) / 900), v = b[2] + (b[3] - b[2]) * k; b[0].setAttribute('y', b[4] - v * 76); b[0].setAttribute('height', v * 76); b[1].setAttribute('y', b[4] - v * 76 - 7); b[1].textContent = v.toFixed(2) + ' L'; }); ch.to((t - 5000) / 2400 * 5, false); };
  }

  /* ---------- 4 氧解离曲线 ---------- */
  function dOdc(g, q) {
    K.title(g, '为什么呼衰的线划在 60 mmHg', '第 10 版 p148–150');
    var pts = [[0, 0], [10, 13], [20, 35], [27, 50], [40, 75], [50, 84], [60, 90], [70, 93], [80, 95], [100, 97.5]];
    var ch = K.chart(g, { x: 82, y: 74, w: 470, h: 336, x0: 0, x1: 100, y0: 0, y1: 100, grid: true, xticks: [[0, '0'], [20, '20'], [40, '40'], [60, '60'], [80, '80'], [100, '100']], yticks: [[25, '25'], [50, '50'], [75, '75'], [90, '90'], [100, '100']], xlabel: 'PaO₂（mmHg）', ylabel: 'SaO₂（%）', bands: [{ from: 0, to: 60, label: '陡直段：稍降就掉一大截', color: C.red }, { from: 60, to: 100, label: '平台段', color: C.green }], series: [{ pts: pts, color: C.acc, width: 4 }] });
    function sat(p) { for (var i = 1; i < pts.length; i++) if (p <= pts[i][0]) return pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * (p - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]); return 97.5; }
    var cr = S('g', null, g); S('path', { d: 'M' + ch.X(60) + ',' + ch.Y(0) + 'V' + ch.Y(90) + 'H' + ch.X(0), fill: 'none', stroke: C.blue, 'stroke-width': 2, 'stroke-dasharray': '6 4' }, cr); K.text(cr, ch.X(60) - 8, ch.Y(90) - 10, 'PaO₂ 60 ↔ SaO₂ 90%', { size: 15, bold: true, color: C.blue, cls: 'halo', anchor: 'end' }); q.show(cr, 3400);
    var dot = S('circle', { r: 9, fill: C.blue, stroke: 'var(--pan)', 'stroke-width': 2.5, opacity: 0 }, g), mo = M.monitor(g, 590, 62, 200, [['PaO₂', '95', '#5fe08a'], ['SaO₂', '97%', '#5fd0ff']]); q.show(mo.g, 3800);
    var L = K.text(g, 806, 100, '', { size: 16, bold: true }), L2 = K.text(g, 806, 124, '', { size: 13.5 });
    var cs = [K.card(g, 590, 148, 346, 0, '平台段（≥60）', ['PaO₂ 从 100 降到 60，SaO₂ 只降到 90%', '所以早期低氧时指脉氧还“好看”，要抽血气'], { color: C.green, size: 13.5 }), K.card(g, 590, 253, 346, 0, '陡直段（<60）', ['再往下每掉一点，氧含量就明显下降', '同理，低流量吸氧把 PaO₂ 从 45 提到 60 就很有用'], { color: C.red, size: 13.5 }), K.card(g, 590, 358, 346, 0, '发绀', ['SaO₂ <90% 时口唇、指甲可见发绀', '红细胞增多者更明显，贫血者可不出现'], { color: C.purple, size: 13.5 })]; cs.forEach(function (c, i) { q.show(c.g, 5200 + i * 1100); });
    var e = K.card(g, 60, 462, 876, 0, null, '呼吸衰竭的定义：海平面、静息、呼吸空气时，PaO₂ <60 mmHg，或 PaCO₂ >50 mmHg', { color: C.acc, size: 15.5 }); q.show(e.g, 8600);
    q.tick = function (t) { ch.to(t / 3000 * 100, false); if (t < 4000) return; var u = ((t - 4000) / 6400) % 1, p = 95 - 62 * (u < .7 ? u / .7 : 1 - (u - .7) / .3), s = sat(p); dot.setAttribute('opacity', 1); dot.setAttribute('cx', ch.X(p)); dot.setAttribute('cy', ch.Y(s)); mo.vals[0].textContent = p.toFixed(0); mo.vals[1].textContent = s.toFixed(0) + '%'; mo.vals[1].setAttribute('fill', s < 90 ? '#ff6a5c' : '#5fd0ff'); mo.vals[0].setAttribute('fill', p < 60 ? '#ff6a5c' : '#5fe08a'); L.textContent = p < 60 ? '呼吸衰竭' : '未到呼衰'; L.style.fill = p < 60 ? C.red : C.green; L2.textContent = p < 60 ? '在陡直段上' : '在平台段上'; };
  }

  /* ---------- 5 血气三步法 ---------- */
  function dAbg(g, q) {
    K.title(g, '血气三步：先定呼衰，再看 pH，最后找原发', '第 10 版 p148–151');
    var N = [['pH', '7.35～7.45', C.acc], ['PaO₂', '80～100', C.green], ['PaCO₂', '35～45', C.blue], ['HCO₃⁻', '22～27', C.purple], ['BE', '−3～+3', C.amber]];
    N.forEach(function (n, i) { var G = S('g', null, g), x = 24 + i * 184; S('rect', { x: x, y: 52, width: 176, height: 54, rx: 12, fill: K.mix(n[2], 9), stroke: K.mix(n[2], 45) }, G); K.text(G, x + 16, 85, n[0], { size: 16, bold: true, color: n[2] }); K.text(G, x + 164, 85, n[1], { size: 15.5, bold: true, anchor: 'end' }); q.show(G, 200 + i * 250); });
    var s1 = K.box(g, 24, 126, 150, 96, '第 1 步\n有没有呼衰\n哪一型', { color: C.green, size: 16, sub: true, ssize: 13.5 }), s2 = K.box(g, 24, 240, 150, 96, '第 2 步\npH 偏哪边', { color: C.acc, size: 16, sub: true, ssize: 13.5 }), s3 = K.box(g, 24, 354, 150, 128, '第 3 步\n谁和 pH 方向\n一致谁是原发', { color: C.blue, size: 16, sub: true, ssize: 13.5 });
    q.show(s1, 1600); q.show(s2, 4000); q.show(s3, 5600);
    var a = K.card(g, 196, 126, 362, 96, 'Ⅰ 型：PaO₂ <60，PaCO₂ 正常或降低', '换气的问题：肺炎、间质病、肺栓塞、ARDS', { color: C.green, size: 14 }), b = K.card(g, 574, 126, 362, 96, 'Ⅱ 型：PaCO₂ >50（伴或不伴低氧）', '通气不足：慢阻肺、呼吸肌无力、呼吸中枢抑制', { color: C.red, size: 14 }); q.show(a.g, 2200); q.show(b.g, 2900);
    // pH 轴
    var X = 196, W = 740, sx = function (v) { return X + (v - 7.1) / .6 * W; }, R = S('g', null, g); [[7.1, 7.35, C.red, '失代偿性酸中毒'], [7.35, 7.45, C.green, '正常或代偿'], [7.45, 7.7, C.blue, '失代偿性碱中毒']].forEach(function (z) { S('rect', { x: sx(z[0]), y: 262, width: sx(z[1]) - sx(z[0]), height: 38, fill: z[2], 'fill-opacity': .28, stroke: z[2] }, R); K.text(R, (sx(z[0]) + sx(z[1])) / 2, 286, z[3], { size: 14.5, bold: true, anchor: 'middle', color: z[2] }); }); [7.1, 7.35, 7.4, 7.45, 7.7].forEach(function (v) { K.text(R, sx(v), 320, v.toFixed(2), { size: 12.5, anchor: v === 7.1 ? 'start' : v === 7.7 ? 'end' : 'middle', cls: 't-mut' }); }); q.show(R, 4300);
    var T4 = [['酸中毒 + PaCO₂↑', '呼吸性酸中毒', C.red], ['酸中毒 + HCO₃⁻↓', '代谢性酸中毒', C.orange], ['碱中毒 + PaCO₂↓', '呼吸性碱中毒', C.blue], ['碱中毒 + HCO₃⁻↑', '代谢性碱中毒', C.purple]];
    T4.forEach(function (r, i) { var x = 196 + (i % 2) * 378, y = 354 + Math.floor(i / 2) * 44, G = S('g', null, g); S('rect', { x: x, y: y, width: 362, height: 37, rx: 10, fill: K.mix(r[2], 9), stroke: K.mix(r[2], 45) }, G); K.text(G, x + 14, y + 24, r[0], { size: 14 }); K.text(G, x + 348, y + 24, '→ ' + r[1], { size: 15, bold: true, anchor: 'end', color: r[2] }); q.show(G, 6000 + i * 450); });
    var e = K.card(g, 196, 446, 740, 0, null, 'PaCO₂ 与 HCO₃⁻ 同向变化：多为单纯失衡加代偿；反向变化：一定是混合性。再用代偿公式核一遍', { color: C.amber, size: 14.5 }); q.show(e.g, 8200);
    var f = K.text(g, 24, 520, '肺管 PaCO₂（呼吸性），肾管 HCO₃⁻（代谢性）', { size: 14.5, bold: true, color: C.acc }); q.show(f, 9000);
  }

  /* ---------- 6 代偿公式 ---------- */
  function dComp(g, q) {
    K.title(g, '代偿公式：落在带里是单纯，落到带外是混合', '《诊断学》第 10 版 表 5-3-5');
    var ch = K.chart(g, { x: 74, y: 66, w: 430, h: 356, x0: 15, x1: 100, y0: 8, y1: 52, grid: true, reveal: false, xticks: [[20, '20'], [40, '40'], [60, '60'], [80, '80'], [100, '100']], yticks: [[10, '10'], [24, '24'], [30, '30'], [40, '40'], [50, '50']], xlabel: 'PaCO₂（mmHg）', ylabel: 'HCO₃⁻（mmol/L）' });
    function band(p, c, lb, lx, ly, t) { var G = S('g', null, g); S('path', { d: 'M' + p.map(function (v) { return ch.X(v[0]).toFixed(1) + ',' + ch.Y(v[1]).toFixed(1); }).join('L') + 'Z', fill: c, 'fill-opacity': .26, stroke: c, 'stroke-width': 1.4 }, G); K.text(G, ch.X(lx), ch.Y(ly), lb, { size: 13.5, bold: true, color: c, cls: 'halo', anchor: 'middle' }); q.show(G, t); }
    function r(f, a, b, d) { var u = [], l = []; for (var x = a; Math.abs(x - b) > .01; x += (b - a) / 12) { u.push([x, f(x) + d]); l.unshift([x, f(x) - d]); } u.push([b, f(b) + d]); l.unshift([b, f(b) - d]); return u.concat(l); }
    band(r(function (p) { return 24 + .35 * (p - 40); }, 45, 98, 5.58).map(function (v) { return [v[0], Math.min(45, v[1])]; }), C.red, '慢性呼酸', 84, 38, 700);
    band(r(function (p) { return 24 + .07 * (p - 40); }, 45, 98, 1.5).map(function (v) { return [v[0], Math.min(30, v[1])]; }), C.orange, '急性呼酸', 90, 23.4, 1500);
    band(r(function (p) { return 24 - .5 * (40 - p); }, 34, 17, 2.5), C.blue, '慢性呼碱', 23, 19.8, 2300);
    var ma = [], h; for (h = 9; h <= 21; h += 2) ma.push([1.5 * h + 8 + 2, h]); for (h = 21; h >= 9; h -= 2) ma.push([1.5 * h + 8 - 2, h]); band(ma, C.amber, '代酸', 31, 11, 3100);
    var mk = []; for (h = 28; h <= 40; h += 3) mk.push([40 + .9 * (h - 24) + 1.5, h]); for (h = 40; h >= 28; h -= 3) mk.push([40 + .9 * (h - 24) - 1.5, h]); band(mk, C.purple, '代碱', 45, 42.5, 3900);
    var nb = S('rect', { x: ch.X(35), y: ch.Y(27), width: ch.X(45) - ch.X(35), height: ch.Y(22) - ch.Y(27), fill: C.green, 'fill-opacity': .4, stroke: C.green }, g);
    var pt = S('g', null, g), PT = [[62, 31.5, '甲'], [78, 34, '乙'], [62, 41, '丙'], [70, 18, '丁']]; PT.forEach(function (p) { S('circle', { cx: ch.X(p[0]), cy: ch.Y(p[1]), r: 10, fill: 'var(--ink)' }, pt); var t = K.text(pt, ch.X(p[0]), ch.Y(p[1]) + 4.5, p[2], { size: 12.5, bold: true, anchor: 'middle' }); t.style.fill = 'var(--pan)'; }); q.show(pt, 6200);
    var gr = K.grid(g, { x: 530, y: 60, cols: [92, 214, 100], rh: 34, hh: 32, size: 13, head: ['原发', '预计代偿', '极限'], rows: [['急性呼酸', 'ΔHCO₃⁻ = 0.07 × ΔPaCO₂ ± 1.5', '30'], ['慢性呼酸', 'ΔHCO₃⁻ = 0.35 × ΔPaCO₂ ± 5.58', '45'], ['急性呼碱', 'ΔHCO₃⁻ = 0.2 × ΔPaCO₂ ± 2.5', '18'], ['慢性呼碱', 'ΔHCO₃⁻ = 0.5 × ΔPaCO₂ ± 2.5', '12'], ['代酸', 'PaCO₂ = 1.5 × HCO₃⁻ + 8 ± 2', '10 mmHg'], ['代碱', 'ΔPaCO₂ = 0.9 × ΔHCO₃⁻ ± 1.5', '55 mmHg']] }); q.show(gr.g, 4600);
    [['甲', 'PaCO₂ 62、HCO₃⁻ 31.5：在带内 → 单纯慢性呼酸', C.green], ['乙', 'PaCO₂ 78、HCO₃⁻ 34：在带内 → 单纯慢性呼酸', C.amber], ['丙', 'PaCO₂ 62、HCO₃⁻ 41：高出带 → 呼酸 + 代碱（利尿后常见）', C.purple], ['丁', 'PaCO₂ 70、HCO₃⁻ 18：低于带 → 呼酸 + 代酸', C.red]].forEach(function (p, i) { var G = S('g', null, g), y = 316 + i * 40; S('rect', { x: 530, y: y, width: 406, height: 34, rx: 9, fill: K.mix(p[2], 8), stroke: K.mix(p[2], 42) }, G); K.text(G, 542, y + 22, p[0], { size: 15, bold: true, color: p[2] }); K.text(G, 564, y + 22, p[1], { size: 13 }); q.show(G, 6800 + i * 700); });
    var e = K.card(g, 74, 462, 430, 0, null, '考场上记两条就够：慢阻肺用 0.35，代酸用 1.5 × HCO₃⁻ + 8', { color: C.acc, size: 14 }); q.show(e.g, 9400);
  }

  /* ---------- 7 三张血气单 ---------- */
  var CASE = [
    ['慢阻肺稳定期，步行来复诊', [['pH', '7.37', 'g'], ['PaO₂', '58', 'r'], ['PaCO₂', '58', 'r'], ['HCO₃⁻', '32', 'r']], ['PaO₂ <60、PaCO₂ >50 → Ⅱ 型呼衰', 'pH 正常但偏酸，PaCO₂ 升高 → 呼酸', '预计 HCO₃⁻ = 24 + 0.35 × 18 ± 5.58 = 24.7～35.9，32 在内'], 'Ⅱ 型呼衰，代偿性呼吸性酸中毒', C.green],
    ['慢阻肺，发热咳脓痰 3 天，嗜睡', [['pH', '7.24', 'r'], ['PaO₂', '46', 'r'], ['PaCO₂', '80', 'r'], ['HCO₃⁻', '33', 'r']], ['Ⅱ 型呼衰', 'pH <7.35 → 失代偿', '预计 HCO₃⁻ = 24 + 0.35 × 40 ± 5.58 = 32.4～43.6，33 在内'], 'Ⅱ 型呼衰，失代偿性呼吸性酸中毒', C.red],
    ['肺心病，连用呋塞米 1 周，烦躁、抽搐', [['pH', '7.47', 'b'], ['PaO₂', '55', 'r'], ['PaCO₂', '60', 'r'], ['HCO₃⁻', '43', 'r']], ['Ⅱ 型呼衰', 'pH 偏碱，却有 CO₂ 潴留 → 不止一种', '预计 HCO₃⁻ 最高 24 + 0.35 × 20 + 5.58 = 36.6，43 超出'], 'Ⅱ 型呼衰，呼酸合并代碱（低钾低氯所致）', C.purple]
  ];
  function dCase(g, q) {
    K.title(g, '三张血气单，照三步读一遍', '自编练习');
    CASE.forEach(function (c, i) {
      var x = 24 + i * 306, G = S('g', null, g); S('rect', { x: x, y: 52, width: 300, height: 474, rx: 14, class: 'pc' }, G); K.para(G, x + 16, 80, c[0], { size: 14.5, width: 270, bold: true });
      var m = M.monitor(G, x + 14, 112, 272, c[1].map(function (r) { return [r[0], r[1], { g: '#5fe08a', r: '#ff8a7c', b: '#7cc0ff' }[r[2]]]; })); q.show(G, 200 + i * 600);
      var y = 112 + m.H + 24; c[2].forEach(function (s, j) { var R = S('g', null, G), n = K.para(R, x + 40, y, s, { size: 13.5, width: 246 }); S('circle', { cx: x + 24, cy: y - 5, r: 10, fill: K.mix(C.blue, 30) }, R); K.text(R, x + 24, y - .5, String(j + 1), { size: 12.5, bold: true, anchor: 'middle', color: C.blue }); y = n.y + 8; q.show(R, 1800 + i * 2500 + j * 700); });
      var B = K.box(G, x + 14, 452, 272, 60, c[3], { color: c[4], size: 15 }); q.show(B, 1800 + i * 2500 + 2100);
    });
  }

  var tb = M.tb, ul = M.ul, tip = M.tip, warn = M.warn;
  var HTML = {
    vol: '<h2>阻塞性与限制性通气功能障碍</h2>' + tb(['指标', '阻塞性', '限制性'], [['FEV₁/FVC', '<b>减低</b>', '正常或增加'], ['TLC', '正常或增加', '<b>减低</b>'], ['RV', '增加', '减低'], ['RV/TLC', '明显增加', '正常或略增加'], ['VC', '减低或正常', '减低'], ['MMFR', '减低', '正常或减低']]) + ul(['FEV₁/FVC↓ + TLC↓ = <b>混合性</b>', '弥散功能 DLco 降低：间质性肺疾病、肺血管病、肺气肿']) + warn('错题本 0011', '看到 RV 高就选混合性是错的。RV 高是阻塞的结果，TLC 正常就是单纯阻塞性'),
    loop: '<h2>流量—容积曲线</h2>' + ul(['阻塞性：呼气峰流速降低，下降支<b>凹陷</b>', '限制性：肺容积减小，曲线<b>瘦高</b>', '大气道固定狭窄：呼气（和吸气）相出现<b>平台</b>']),
    rev: '<h2>舒张试验、激发试验、PEF</h2>' + ul(['舒张试验：吸入支扩剂 20 分钟后 FEV₁ 增加 <b>≥12% 且 ≥200 ml</b> 为阳性，说明气道阻塞可逆', '激发试验：FEV₁ 下降 <b>≥20%</b> 为阳性，说明气道高反应性；用于非发作期、FEV₁ 在预计值 70% 以上者', 'PEF：平均每日昼夜变异率 >10%，或周变异率 >20%']) + warn('两个条件缺一不可', '只涨了 13% 但绝对值才 120 ml，舒张试验仍是阴性'),
    odc: '<h2>氧解离曲线</h2>' + ul(['PaO₂ 60 mmHg 对应 SaO₂ 约 <b>90%</b>，正好在平台段和陡直段的交界', '低于 60 mmHg 后，PaO₂ 稍降 SaO₂ 就明显下降', 'SaO₂ <90% 可出现发绀；红细胞增多者更明显，贫血者不明显', '酸中毒、CO₂ 升高、体温升高使曲线右移，利于组织释氧']) + tip('呼衰定义', '海平面、静息、呼吸空气，PaO₂ <60 mmHg 或 PaCO₂ >50 mmHg'),
    abg: '<h2>血气三步法</h2>' + ul(['<b>第 1 步</b>：PaO₂ <60 且 PaCO₂ 正常或降低 = Ⅰ 型；PaCO₂ >50 = Ⅱ 型', '<b>第 2 步</b>：pH <7.35 酸中毒，>7.45 碱中毒，正常也可能是代偿或混合', '<b>第 3 步</b>：PaCO₂ 和 HCO₃⁻ 中，与 pH 方向一致的是原发；另一个是代偿', '两者反向变化，一定是混合性失衡']) + warn('吸氧后的陷阱', 'Ⅱ 型呼衰吸氧后 PaO₂ 可 >60 mmHg，只要 PaCO₂ 仍 >50 mmHg，还是 Ⅱ 型呼衰'),
    comp: '<h2>预计代偿公式</h2>' + tb(['原发', '公式', '极限'], [['急性呼酸', 'ΔHCO₃⁻ = 0.07 × ΔPaCO₂ ± 1.5', '30 mmol/L'], ['慢性呼酸', 'ΔHCO₃⁻ = 0.35 × ΔPaCO₂ ± 5.58', '45 mmol/L'], ['急性呼碱', 'ΔHCO₃⁻ = 0.2 × ΔPaCO₂ ± 2.5', '18 mmol/L'], ['慢性呼碱', 'ΔHCO₃⁻ = 0.5 × ΔPaCO₂ ± 2.5', '12 mmol/L'], ['代酸', 'PaCO₂ = 1.5 × HCO₃⁻ + 8 ± 2', '10 mmHg'], ['代碱', 'ΔPaCO₂ = 0.9 × ΔHCO₃⁻ ± 1.5', '55 mmHg']]) + ul(['实测值高于预计上限：合并代碱；低于预计下限：合并代酸（以呼酸为原发时）', '呼吸性失衡靠肾代偿，慢，3～5 天；代谢性失衡靠肺代偿，12～24 小时']),
    'case': '<h2>三张血气单</h2>' + ul(['稳定期慢阻肺：pH 正常、CO₂ 高、HCO₃⁻ 代偿性升高 = <b>代偿性呼酸</b>，不需要补碱', '急性加重：pH <7.35 = <b>失代偿性呼酸</b>，治疗靠改善通气，不靠补碱', '利尿后 pH 偏碱而 CO₂ 仍高 = <b>呼酸合并代碱</b>，补钾补氯']) + tip('大题写法', '“Ⅱ 型呼吸衰竭，呼吸性酸中毒（失代偿）”要写全；2026-07 的案例题就问了呼衰类型和酸碱失衡')
  };
  function vent(r, t) { var lo = r < 70, lt = t < 80; return lo && lt ? '混合性' : lo ? '阻塞性' : lt ? '限制性' : '正常'; }
  var VENT = M.calc({ title: '通气障碍判读器', note: '教学简化：FEV₁/FVC 以 70%、TLC 以预计值 80% 为界', fields: [{ k: 'r', label: 'FEV₁/FVC', t: 'num', v: 62, min: 20, max: 100, unit: '%' }, { k: 't', label: 'TLC 占预计值', t: 'num', v: 100, min: 20, max: 160, unit: '%' }],
    run: function (v) { if (isNaN(v.r) || isNaN(v.t)) return '请填完整数字'; var k = vent(v.r, v.t); return '<b>' + (k === '正常' ? '通气功能正常' : k + '通气功能障碍') + '</b>：FEV₁/FVC ' + (v.r < 70 ? '降低' : '不低') + '，TLC ' + (v.t < 80 ? '降低' : '不低'); } });
  // 血气判读：返回 {rf, ab, why}
  function abg(v) {
    var pH = v.ph, c = v.co2, h = v.hco3, o = v.po2, rf = c > 50 ? 'Ⅱ 型呼吸衰竭' + (o >= 60 ? '（PaO₂ ≥60，考虑吸氧后）' : '') : o < 60 ? 'Ⅰ 型呼吸衰竭' : '未达呼吸衰竭', ab = '', why = '', e, lo, hi, chr = v.chr, f = function (x) { return (Math.round(x * 10) / 10).toString(); };
    function ra() { e = 24 + (chr ? .35 : .07) * (c - 40); var d = chr ? 5.58 : 1.5, lim = chr ? 45 : 30; lo = e - d; hi = Math.min(lim, e + d); why = (chr ? '慢性' : '急性') + '呼酸预计 HCO₃⁻ ' + f(lo) + '～' + f(hi) + '，实测 ' + h; return h > hi ? '呼吸性酸中毒合并代谢性碱中毒' : h < lo ? '呼吸性酸中毒合并代谢性酸中毒' : '呼吸性酸中毒'; }
    function rk() { e = 24 - (chr ? .5 : .2) * (40 - c); lo = Math.max(chr ? 12 : 18, e - 2.5); hi = e + 2.5; why = (chr ? '慢性' : '急性') + '呼碱预计 HCO₃⁻ ' + f(lo) + '～' + f(hi) + '，实测 ' + h; return h > hi ? '呼吸性碱中毒合并代谢性碱中毒' : h < lo ? '呼吸性碱中毒合并代谢性酸中毒' : '呼吸性碱中毒'; }
    function ma() { e = 1.5 * h + 8; lo = Math.max(10, e - 2); hi = e + 2; why = '代酸预计 PaCO₂ ' + f(lo) + '～' + f(hi) + '，实测 ' + c; return c > hi ? '代谢性酸中毒合并呼吸性酸中毒' : c < lo ? '代谢性酸中毒合并呼吸性碱中毒' : '代谢性酸中毒'; }
    function mk() { e = 40 + .9 * (h - 24); lo = e - 1.5; hi = Math.min(55, e + 1.5); why = '代碱预计 PaCO₂ ' + f(lo) + '～' + f(hi) + '，实测 ' + c; return c > hi ? '代谢性碱中毒合并呼吸性酸中毒' : c < lo ? '代谢性碱中毒合并呼吸性碱中毒' : '代谢性碱中毒'; }
    var cH = c > 45, cL = c < 35, hH = h > 27, hL = h < 22, dec = pH < 7.35 ? '失代偿性' : pH > 7.45 ? '失代偿性' : '代偿性';
    if (cH && hL) { ab = '呼吸性酸中毒合并代谢性酸中毒'; why = 'PaCO₂ 升高、HCO₃⁻ 降低，反向变化'; }
    else if (cL && hH) { ab = '呼吸性碱中毒合并代谢性碱中毒'; why = 'PaCO₂ 降低、HCO₃⁻ 升高，反向变化'; }
    else if (pH < 7.35) ab = cH ? ra() : hL ? ma() : '数值互相矛盾，先复查';
    else if (pH > 7.45) { if (cL) ab = rk(); else if (hH) { ab = mk(); if (cH && c > 55) { ab = '呼吸性酸中毒合并代谢性碱中毒'; why = 'PaCO₂ 超过代碱的代偿极限 55 mmHg'; } } else ab = '数值互相矛盾，先复查'; }
    else if (cH) ab = ra(); else if (cL) ab = pH < 7.4 && hL ? ma() : rk(); else if (hH) ab = mk(); else if (hL) ab = ma(); else { ab = '酸碱基本正常'; why = '三项都在正常范围'; }
    if (/^(呼吸性|代谢性)(酸|碱)中毒$/.test(ab)) ab = dec + ab;
    return { rf: rf, ab: ab, why: why };
  }
  var ABG = M.calc({ title: '血气判读器：填数看结论', note: '按本页三步法和代偿公式自动判断，供练习；临床判断还要结合病史、电解质和阴离子间隙', fields: [{ k: 'ph', label: 'pH', t: 'num', v: 7.26, min: 6.8, max: 7.8, step: .01 }, { k: 'po2', label: 'PaO₂', t: 'num', v: 48, min: 20, max: 200 }, { k: 'co2', label: 'PaCO₂', t: 'num', v: 76, min: 10, max: 150 }, { k: 'hco3', label: 'HCO₃⁻', t: 'num', v: 33, min: 4, max: 60 }, { k: 'chr', label: '慢性病程', t: 'chk', v: true }],
    run: function (v) { if ([v.ph, v.po2, v.co2, v.hco3].some(isNaN)) return '请填完整数字'; var r = abg(v); return '<b>' + r.rf + '</b><br><b>' + r.ab + '</b><br>' + r.why; } });
  var QUIZ = [
    { id: 'vol', q: '吸入支扩剂后 FEV₁/FVC 62%，RV 增高、TLC 正常。通气功能障碍类型为', o: ['限制性', '混合性', '阻塞性', '正常'], a: 2, why: 'TLC 正常就不是混合性；RV 增高是阻塞的结果（错题本 0011）' },
    { id: 'vol', q: 'FEV₁/FVC 55%，TLC 为预计值 65%。类型为', o: ['阻塞性', '限制性', '混合性', '弥散障碍'], a: 2, why: '比值降低 + TLC 降低 = 混合性' },
    { id: 'vol', q: '下列疾病中，典型表现为限制性通气功能障碍的是', o: ['慢阻肺', '支气管哮喘', '特发性肺纤维化', '慢性支气管炎'], a: 2, why: '间质性肺疾病肺顺应性下降，TLC 降低，常伴弥散功能下降' },
    { id: 'rev', q: '支气管舒张试验阳性的标准是', o: ['FEV₁ 增加 ≥10%', 'FEV₁ 增加 ≥12% 且绝对值增加 ≥200 ml', 'FEV₁ 增加 ≥20%', 'PEF 增加 ≥12%', 'FEV₁/FVC 恢复到 70% 以上'], a: 1, why: '两个条件要同时满足' },
    { id: 'rev', q: '支气管激发试验阳性是指 FEV₁ 下降', o: ['≥10%', '≥12%', '≥15%', '≥20%'], a: 3, why: '下降 ≥20% 提示气道高反应性' },
    { id: 'rev', q: '不宜做支气管激发试验的情况是', o: ['咳嗽变异性哮喘缓解期', '哮喘急性发作、FEV₁ 占预计值 55%', '不明原因慢性咳嗽', '疑似运动性哮喘'], a: 1, why: '只用于非发作期、FEV₁ 在预计值 70% 以上者' },
    { id: 'odc', q: 'PaO₂ 60 mmHg 时，SaO₂ 大约是', o: ['75%', '85%', '90%', '97%'], a: 2, why: '60 mmHg 处于平台段与陡直段交界，SaO₂ 约 90%' },
    { id: 'abg', q: '诊断 Ⅱ 型呼吸衰竭的血气标准是', o: ['PaO₂ <60 mmHg，PaCO₂ <35 mmHg', 'PaO₂ <60 mmHg，PaCO₂ 正常', 'PaCO₂ >50 mmHg，伴或不伴低氧血症', 'pH <7.35'], a: 2, why: '第 10 版强调 Ⅱ 型以 PaCO₂ >50 mmHg 为准' },
    { id: 'abg', q: '急性肺栓塞病人血气：pH 7.48，PaO₂ 54 mmHg，PaCO₂ 28 mmHg。判断为', o: ['Ⅰ 型呼衰，呼吸性碱中毒', 'Ⅱ 型呼衰，呼吸性酸中毒', 'Ⅰ 型呼衰，代谢性碱中毒', 'Ⅱ 型呼衰，代谢性酸中毒'], a: 0, why: '换气障碍致低氧，过度通气使 PaCO₂ 下降' },
    { id: 'abg', q: '慢阻肺病人低流量吸氧后 PaO₂ 72 mmHg，PaCO₂ 64 mmHg。应判断为', o: ['没有呼吸衰竭', 'Ⅰ 型呼吸衰竭', 'Ⅱ 型呼吸衰竭', '无法判断'], a: 2, why: '吸氧后 PaO₂ 可超过 60 mmHg，但 PaCO₂ >50 mmHg，仍为 Ⅱ 型呼衰' },
    { id: 'comp', q: '慢性呼酸病人 PaCO₂ 60 mmHg，按预计代偿公式 HCO₃⁻ 应约为', o: ['24～26 mmol/L', '25～37 mmol/L', '38～45 mmol/L', '18～22 mmol/L'], a: 1, why: '24 + 0.35 × 20 ± 5.58 ≈ 25.4～36.6 mmol/L' },
    { id: 'case', q: '慢阻肺连用利尿药后：pH 7.47，PaCO₂ 60 mmHg，HCO₃⁻ 43 mmol/L。酸碱失衡为', o: ['代偿性呼吸性酸中毒', '呼吸性酸中毒合并代谢性碱中毒', '呼吸性酸中毒合并代谢性酸中毒', '单纯代谢性碱中毒'], a: 1, why: 'HCO₃⁻ 超过慢性呼酸代偿上限，且 PaCO₂ 超过代碱代偿极限 55 mmHg' },
    { id: 'case', q: '糖尿病酮症酸中毒合并慢阻肺：pH 7.08，PaCO₂ 58 mmHg，HCO₃⁻ 16 mmol/L。为', o: ['单纯代谢性酸中毒', '呼吸性酸中毒合并代谢性酸中毒', '单纯呼吸性酸中毒', '代谢性酸中毒合并呼吸性碱中毒'], a: 1, why: 'PaCO₂ 升高而 HCO₃⁻ 降低，反向变化，一定是混合性' }
  ];
  K.page({
    title: '肺功能与血气判读图解', sub: '阻塞、限制、混合怎么分，舒张试验和激发试验的界值，60 mmHg 的由来，血气三步法、代偿公式和三张血气单实战',
    items: [
      { id: 'vol', name: '四种通气功能怎么分', short: '通气障碍', group: '肺功能', cap: '先看 FEV₁/FVC，再看 TLC；混合性的标志是 TLC 也降低', tourMs: 12500, draw: dVol, html: HTML.vol, widget: VENT },
      { id: 'loop', name: '流量—容积曲线', short: '流量容积', group: '肺功能', cap: '阻塞看凹，限制看窄，大气道狭窄看平', tourMs: 11000, draw: dLoop, html: HTML.loop },
      { id: 'rev', name: '舒张试验与激发试验', short: '舒张/激发', group: '肺功能', cap: '舒张：FEV₁ 升 ≥12% 且 ≥200 ml；激发：FEV₁ 降 ≥20%', tourMs: 13500, draw: dRev, html: HTML.rev },
      { id: 'odc', name: '氧解离曲线与 60 mmHg', short: '氧解离曲线', group: '血气', cap: 'PaO₂ 60 mmHg 对应 SaO₂ 90%，再低就进入陡直段', tourMs: 13500, draw: dOdc, html: HTML.odc },
      { id: 'abg', name: '血气判读三步法', short: '三步法', group: '血气', cap: '定呼衰分型 → 看 pH → 找原发', tourMs: 13000, draw: dAbg, html: HTML.abg, widget: ABG },
      { id: 'comp', name: '预计代偿公式', short: '代偿公式', group: '血气', cap: '实测值落在代偿范围外，就是混合性酸碱失衡', tourMs: 13500, draw: dComp, html: HTML.comp },
      { id: 'case', name: '三张血气单实战', short: '实战', group: '血气', cap: '稳定期、急性加重、利尿之后，三种结论', tourMs: 13000, draw: dCase, html: HTML['case'] }
    ],
    tableName: '血气速查',
    table: '<h2>常见病的血气特点</h2>' + tb(['病', 'PaO₂', 'PaCO₂', '酸碱', '类型'], [['慢阻肺稳定期', '↓', '正常或↑', '代偿性呼酸', 'Ⅱ 型'], ['慢阻肺急性加重', '↓↓', '↑↑', '失代偿性呼酸', 'Ⅱ 型'], ['哮喘轻中度发作', '正常或↓', '↓', '呼碱', '—'], ['哮喘危重', '↓↓', '正常或↑', '呼酸', 'Ⅱ 型'], ['肺栓塞', '↓', '↓', '呼碱', 'Ⅰ 型'], ['ARDS 早期', '↓↓', '↓', '呼碱', 'Ⅰ 型'], ['急性左心衰', '↓', '↓', '呼碱', 'Ⅰ 型'], ['镇静药、阿片中毒', '↓', '↑', '呼酸', 'Ⅱ 型']]) + warn('哮喘的危险信号', '哮喘发作时 PaCO₂ “正常”或升高，说明呼吸肌疲劳，病情危重'),
    quiz: QUIZ
  });
})();
