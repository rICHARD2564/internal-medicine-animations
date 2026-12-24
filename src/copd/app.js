/* 慢阻肺与肺心病图解：按人卫《内科学》第 10 版第二篇第三章（p23–30）、第十二章第三节（p122–125）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, M = window.Med, C = K.C;

  /* ---------- 1 气流为什么出不来 ---------- */
  /* ---------- 肺泡：薄的肺泡隔、上皮核、隔内毛细血管。st：air 含气，fluid 渗出加透明膜，coll 萎陷 ---------- */
  function plAlv(g, x, y, r, st, sd) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat' }, g), i, s = sd || Math.round(Math.abs(x * 7 + y * 3)) % 900 + 5, J = []; function R() { s = (s * 16807) % 2147483647; return s / 2147483647; } R(); for (i = 0; i < 9; i++) J.push(.95 + R() * .1);
    function D(q) { return window.Shell.smooth(J.map(function (j, i) { var t = i / 9 * 6.2832; return [x + Math.cos(t) * q * j, y + Math.sin(t) * q * j]; }), true); }
    var w = Math.max(1.5, r * (st === 'coll' ? .34 : r > 24 ? .07 : .13)), PK = mx('#dd9aa2', 80, 'var(--pan)'), ED = mx('#8f4a55', 78, 'var(--pan)'), e = '', c = '';
    if (!document.getElementById('alvG')) { var gr = S('radialGradient', { id: 'alvG' }, S('defs', null, window.Atlas.svg || g.ownerSVGElement || G)); [[0, 'var(--air)'], [.66, 'var(--air)'], [1, mx('#dd9aa2', 36, 'var(--air)')]].forEach(function (z) { S('stop', { offset: z[0], style: 'stop-color:' + z[1] }, gr); }); }   // 气腔是空的：中间暗，靠壁透出粉色
    A.solid(G, D(r + w * .5), PK, { ao: w * 2, rim: Math.min(1.4, w * .5), sw: .9, edge: ED }); var I = A.solid(G, D(r - w * .8), st === 'fluid' ? mx('#86b3d2', 58, 'var(--pan)') : st === 'coll' ? mx('#7a3246', 72, DK) : 'var(--air)', { ao: st === 'air' ? 0 : r * .42, aoo: .4, rim: 0, sw: .8, edge: ED, fill: st === 'air' ? 'url(#alvG)' : null });
    if (st === 'fluid') { S('path', { d: D(r - w * 1.5), fill: 'none', stroke: '#eab0bb', 'stroke-width': Math.max(1.6, r * .12), 'stroke-dasharray': (r * .9).toFixed(1) + ' ' + (r * .24).toFixed(1), 'stroke-opacity': .85 }, I.inner); for (i = 0; i < 3; i++) S('circle', { cx: (x + (R() - .5) * r).toFixed(1), cy: (y + (R() - .5) * r).toFixed(1), r: Math.max(1.6, r * .11).toFixed(1), fill: '#6d55a0' }, I.inner); }
    for (i = 0; i < (r > 24 ? 7 : 4); i++) { var t = R() * 6.2832, a = x + Math.cos(t) * r, b = y + Math.sin(t) * r; e += 'M' + (a + Math.sin(t) * 2).toFixed(1) + ',' + (b - Math.cos(t) * 2).toFixed(1) + 'L' + (a - Math.sin(t) * 2).toFixed(1) + ',' + (b + Math.cos(t) * 2).toFixed(1); t = R() * 6.2832; c += 'M' + (x + Math.cos(t) * r).toFixed(1) + ',' + (y + Math.sin(t) * r).toFixed(1) + 'h.1'; }
    A.line(G, e, '#7a4a86', Math.max(1.4, w * .7), .9); if (r > 8) A.line(G, c, '#cf4a40', Math.max(2, w * .9), .95); return G;
  }
  // 能随动画改半径的一颗
  function plSac(g, x, y, r0, sd) { var W = S('g', { transform: 'translate(' + x + ',' + y + ')' }, g); plAlv(W, 0, 0, r0, 'air', sd); return { setAttribute: function (k, v) { if (k === 'r') W.setAttribute('transform', 'translate(' + x + ',' + y + ') scale(' + (v / r0).toFixed(3) + ')'); } }; }
  /* ---------- 小气道横断面：上皮、固有层、平滑肌、外膜；set(管腔半径, 外半径) ---------- */
  function plAirway(g, cx, cy) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat' }, g), PK = mx('#d58f9c', 74, 'var(--pan)'), f = function (v) { return v.toFixed(1); }; function ring(r) { return A.ell(cx, cy, r, r); }
    var W = A.solid(G, ring(72), PK, { ao: 18, aoo: .45, rim: 2.4, sw: 1.4 }), M1 = A.line(G, ring(62), mx('var(--musc)', 60, DK), 9), M2 = A.line(G, ring(62), 'var(--musc)', 6.6), M3 = A.line(G, ring(62), mx('var(--musc)', 60, '#ffd9c8'), 1.4, .6), LP = A.line(G, ring(57), mx('var(--musc)', 40, PK), 1.2, .7), E1 = A.line(G, ring(56), mx('var(--muc)', 78, '#fff1ea'), 10), N = A.line(G, ring(56), '#7a4a86', 3.6), L = A.solid(G, ring(52), 'var(--air)', { fill: 'var(--air)', ao: 16, aoo: .5, rim: 0, sw: 1.2, edge: mx('var(--muc)', 50, DK) }), C = A.line(G, ring(52), mx('var(--muc)', 50, '#fff'), 2.4, .8); [M1, M2, M3].forEach(function (e) { e.setAttribute('stroke-dasharray', '19 6'); e.setAttribute('stroke-linecap', 'butt'); }); N.setAttribute('stroke-dasharray', '2.6 4.4'); N.setAttribute('stroke-linecap', 'butt'); C.setAttribute('stroke-dasharray', '1 1.6'); C.setAttribute('stroke-linecap', 'butt');
    return { set: function (rl, rw) {   // 收窄时黏膜起皱
      var k = Math.max(0, (52 - rl) / 27), s = '', p = '', i, n = 72; for (i = 0; i <= n; i++) { var t = i / n * 6.2832, q = rl * (1 + .13 * k * Math.cos(t * 9)), z = rl + 5 + 4 * k + rl * .1 * k * Math.cos(t * 9); s += (i ? 'L' : 'M') + f(cx + Math.cos(t) * q) + ',' + f(cy + Math.sin(t) * q) + ' '; p += (i ? 'L' : 'M') + f(cx + Math.cos(t) * z) + ',' + f(cy + Math.sin(t) * z) + ' '; }
      L.set(s + 'Z'); C.setAttribute('d', s + 'Z'); E1.setAttribute('d', p + 'Z'); E1.setAttribute('stroke-width', f(10 + 4 * k)); N.setAttribute('d', p + 'Z'); W.set(ring(rw)); [M1, M2, M3].forEach(function (e) { e.setAttribute('d', ring(rw - 9)); }); M1.setAttribute('stroke-width', f(9 + 4 * k)); M2.setAttribute('stroke-width', f(6.600 + 4 * k)); LP.setAttribute('d', ring(rw - 15 - 3 * k));
    } };
  }
  function dMech(g, q) {
    K.title(g, '气流受限的两个来源：小气道变窄 + 肺泡拉力没了', '第 10 版 p25–26');
    var cx = 190, cy = 205, RG = S('g', null, g), spr = [], i;
    S('circle', { cx: cx, cy: cy, r: 128, fill: K.mix(C.blue, 5), stroke: 'var(--line)' }, RG);
    for (i = 0; i < 12; i++) {
      var a = i / 12 * 6.283, d = '', n = 7;
      for (var k = 0; k <= n; k++) { var r = 74 + (126 - 74) * k / n, off = k === 0 || k === n ? 0 : (k % 2 ? 6 : -6); d += (k ? 'L' : 'M') + (cx + Math.cos(a) * r - Math.sin(a) * off).toFixed(1) + ',' + (cy + Math.sin(a) * r + Math.cos(a) * off).toFixed(1); }
      spr.push(S('path', { d: d, fill: 'none', stroke: C.green, 'stroke-width': 2, 'stroke-linejoin': 'round' }, RG));
    }
    var AW = plAirway(RG, cx, cy);
    var plug = S('path', { d: Sh.smooth([[cx - 6, cy + 6], [cx + 10, cy - 4], [cx + 22, cy + 8], [cx + 10, cy + 22], [cx - 8, cy + 18]], true), fill: C.amber, 'fill-opacity': .8, opacity: 0 }, RG);
    var cap1 = K.text(g, cx, 356, '小气道横断面', { size: 14, bold: true, anchor: 'middle' });
    // 肺泡
    var ax = 500, A1 = S('g', null, g), A2 = S('g', { opacity: 0 }, g), rr = M.rnd(8);
    for (i = 0; i < 30; i++) { var row = Math.floor(i / 6), px = ax - 92 + (i % 6) * 36 + (row % 2) * 18, py = 118 + row * 40; plAlv(A1, px, py, 16.500, 'air', 31 + i * 13); }
    [[430, 150, 44], [512, 134, 36], [582, 168, 42], [450, 238, 42], [540, 232, 50], [480, 308, 26], [596, 286, 30]].forEach(function (c) { plAlv(A2, c[0], c[1], c[2], 'air', c[0]); });
    var cap2 = K.text(g, ax + 6, 356, '肺泡', { size: 14, bold: true, anchor: 'middle' });
    var cs = [
      K.card(g, 670, 60, 268, 0, '炎症', ['中性粒细胞、巨噬细胞、T 淋巴细胞；中性粒细胞是关键一环'], { color: C.red, size: 13.5 }),
      K.card(g, 670, 156, 268, 0, '蛋白酶—抗蛋白酶失衡', ['弹性蛋白酶多了，或 α₁-抗胰蛋白酶少了 → 肺气肿'], { color: C.purple, size: 13.5 }),
      K.card(g, 670, 252, 268, 0, '氧化应激', ['吸烟、有害气体 → 破坏组织、放大炎症'], { color: C.amber, size: 13.5 })
    ];
    cs.forEach(function (c, i2) { q.show(c.g, 1200 + i2 * 1100); });
    var b1 = K.box(g, 60, 384, 260, 58, '小气道病变\n炎症 + 纤维化 + 黏液栓 → 阻力升高', { color: C.red, size: 15, sub: true });
    var b2 = K.box(g, 376, 384, 260, 58, '肺气肿\n弹性回缩力下降，拉不住小气道', { color: C.blue, size: 15, sub: true });
    var b3 = K.box(g, 692, 384, 246, 58, '持续、不完全可逆的气流受限', { color: C.acc, size: 15 });
    q.show(b1, 5200); q.show(b2, 5900); q.show(K.arrow(g, 324, 413, 372, 413, { head: false, w: 2 }), 6400); q.show(K.arrow(g, 640, 413, 688, 413, { w: 2.6, color: C.acc }), 6600); q.show(b3, 6800);
    var ft = K.card(g, 60, 458, 878, 0, null, '只有慢性支气管炎（每年咳嗽咳痰 ≥3 个月、连续 ≥2 年）和/或肺气肿，而肺功能没有持续气流受限，不能诊断慢阻肺', { color: C.green, size: 14 });
    q.show(ft.g, 7800);
    q.tick = function (t) {
      var k2 = Sh.ease((t - 1500) / 4000), rL = 52 - 27 * k2; if (!(Math.abs(AW.k - k2) < .006)) { AW.k = k2; AW.set(rL, 72 - 4 * k2); }
      plug.setAttribute('opacity', Math.max(0, k2 * 1.6 - .6)); spr.forEach(function (s, i3) { s.setAttribute('opacity', i3 % 3 === 1 ? 1 : 1 - k2 * .92); });
      A1.setAttribute('opacity', 1 - k2); A2.setAttribute('opacity', k2);
      cap1.textContent = k2 < .5 ? '小气道：被肺泡壁“弹簧”拉开' : '小气道：壁厚、有黏液、弹簧断了 → 易塌陷'; cap2.textContent = k2 < .5 ? '正常肺泡：小而多' : '肺气肿：融合成大腔，毛细血管床减少';
    };
  }

  /* ---------- 2 肺气肿分型与体征 ---------- */
  function dTypes(g, q) {
    K.title(g, '肺气肿两型和“视触叩听”', '第 10 版 p26–27');
    function lob(x, y, kind, t) {
      var G = S('g', null, g), c1 = kind === 'c', edge = K.mix(C.pink, 75);
      S('rect', { x: x, y: y, width: 236, height: 196, rx: 14, class: 'pc' }, G);
      K.text(G, x + 118, y + 24, c1 ? '小叶中央型（多见）' : '全小叶型', { size: 15, bold: true, anchor: 'middle', color: c1 ? C.red : C.purple });
      var AX = window.Atlas, DC = AX.mx('#d58f9c', 76, 'var(--pan)'), X = function (a, b) { return (x + a) + ',' + (y + b); }; ['M' + X(112, 76) + ' L' + X(142, 66) + ' H' + (x + 206), 'M' + X(84, 108) + ' H' + (x + 206), 'M' + X(112, 140) + ' L' + X(142, 150) + ' H' + (x + 206)].forEach(function (d) { AX.tube(G, d, 5, DC); }); ['M' + X(60, 108) + ' C' + X(80, 106) + ' ' + X(96, 90) + ' ' + X(112, 76), 'M' + X(60, 108) + ' C' + X(80, 110) + ' ' + X(96, 126) + ' ' + X(112, 140)].forEach(function (d) { AX.tube(G, d, 7, DC); }); AX.tube(G, 'M' + X(12, 108) + ' H' + (x + 66), 14, DC, { ends: [1, 0] }); AX.line(G, 'M' + X(24, 102) + ' v12 M' + X(34, 102) + ' v12 M' + X(44, 102) + ' v12 M' + X(54, 102) + ' v12', 'var(--musc)', 2.6, .7);
      var rb = [[x + 84, y + 108], [x + 112, y + 76], [x + 112, y + 140]], al = [];
      for (var i = 0; i < 9; i++) al.push([x + 142 + (i % 3) * 32, y + 66 + Math.floor(i / 3) * 42]);
      var R1 = rb.map(function (p, i) { return plSac(G, p[0], p[1], 9, 21 + i * 17); });
      var R2 = al.map(function (p, i) { return plSac(G, p[0], p[1], 9, 71 + i * 19); });
      K.text(G, x + 118, y + 184, c1 ? '二级呼吸性细支气管囊状扩张' : '肺泡管、肺泡囊、肺泡都扩张', { size: 13, anchor: 'middle', cls: 't-mut' });
      q.show(G, t);
      return function (k) { R1.forEach(function (r) { r.setAttribute('r', 9 + (c1 ? 13 : 3) * k); }); R2.forEach(function (r) { r.setAttribute('r', 9 + (c1 ? 0 : 8) * k); }); };
    }
    var f1 = lob(24, 58, 'c', 200), f2 = lob(24, 268, 'p', 900);
    var LU = M.lungs(g, 392, 238, 1.28, {}), cg = S('g', { fill: 'none', stroke: C.mut, 'stroke-width': 2.4 }, g), ch = S('path', { d: '' }, cg);
    K.text(g, 392, 392, '桶状胸：前后径增大，肋间隙增宽', { size: 13.5, bold: true, anchor: 'middle' });
    var ex = [['视', '桶状胸、剑突下胸骨下角增宽；重者缩唇呼吸', C.blue], ['触', '双侧语颤减弱', C.teal], ['叩', '过清音，心浊音界缩小，肺下界和肝浊音界下降', C.purple], ['听', '呼吸音减弱，呼气期延长，可有干湿啰音', C.red]];
    ex.forEach(function (e, i) { var y = 62 + i * 82, G = S('g', null, g); S('rect', { x: 540, y: y, width: 396, height: 70, rx: 12, fill: K.mix(e[2], 7), stroke: K.mix(e[2], 45) }, G); S('circle', { cx: 572, cy: y + 35, r: 20, fill: K.mix(e[2], 26) }, G); K.text(G, 572, y + 42, e[0], { size: 19, bold: true, color: e[2], anchor: 'middle' }); K.para(G, 604, y + 30, e[1], { size: 14.5, width: 322 }); q.show(G, 1500 + i * 900); });
    var c1 = K.card(g, 540, 396, 396, 0, '标志性症状', '气短或呼吸困难。早期剧烈活动时才有，后来走平路、休息时也有；咳嗽晨间明显，痰多为白色黏液或泡沫样', { color: C.acc, size: 13.5 });
    q.show(c1.g, 5400);
    var c2 = K.card(g, 276, 410, 250, 0, '突然加重要想到', '单侧鼓音 + 呼吸音消失 → 并发自发性气胸，拍胸片确诊', { color: C.amber, size: 13.5 });
    q.show(c2.g, 6400);
    q.tick = function (t) { var k = Sh.ease((t - 1400) / 2600); f1(k); f2(k); LU.breathe(t, 4200); var w = 124 + 8 * Math.min(1, t / 3000); ch.setAttribute('d', 'M' + (392 - w * .7) + ',120C' + (392 - w * 1.06) + ',170 ' + (392 - w * 1.06) + ',290 ' + (392 - w * .95) + ',362M' + (392 + w * .7) + ',120C' + (392 + w * 1.06) + ',170 ' + (392 + w * 1.06) + ',290 ' + (392 + w * .95) + ',362'); };
  }

  /* ---------- 3 诊断与分级 ---------- */
  function dDx(g, q) {
    K.title(g, '诊断只认一条：吸入支扩剂后 FEV₁/FVC <70%', '第 10 版 p27');
    function cv(f, tau) { var a = []; for (var t = 0; t <= 6.01; t += .2) a.push([t, f * (1 - Math.exp(-t / tau))]); return a; }
    var ch = K.chart(g, { x: 76, y: 78, w: 380, h: 232, x0: 0, x1: 6, y0: 0, y1: 5, grid: true, xticks: [[0, '0'], [1, '1 秒'], [2, '2'], [4, '4'], [6, '6 秒']], yticks: [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5 L']], ylabel: '呼出气量',
      series: [{ pts: cv(4.5, .62), color: C.green, label: '正常', lpos: [3.2, 4.68], width: 3.2 }, { pts: cv(3.4, 1.6), color: C.red, label: '慢阻肺', lpos: [3.6, 2.72], width: 3.2 }] });
    var v1 = S('g', null, g); S('line', { x1: ch.X(1), x2: ch.X(1), y1: 78, y2: 310, stroke: C.blue, 'stroke-dasharray': '5 4', 'stroke-width': 1.6 }, v1);
    [[3.6, C.green, 'FEV₁ 3.6'], [1.58, C.red, 'FEV₁ 1.6']].forEach(function (p) { S('circle', { cx: ch.X(1), cy: ch.Y(p[0]), r: 5.5, fill: p[1] }, v1); K.text(v1, ch.X(1) + 10, ch.Y(p[0]) + 18, p[2], { size: 13, bold: true, color: p[1], cls: 'halo' }); });
    q.show(v1, 3400);
    var cal = S('g', null, g); K.text(cal, 76, 362, '正常：3.6 ÷ 4.5 = 80%', { size: 15, bold: true, color: C.green }); K.text(cal, 276, 362, '慢阻肺：1.6 ÷ 3.4 = 47%', { size: 15, bold: true, color: C.red }); q.show(cal, 4200);
    var note = K.card(g, 40, 378, 420, 0, '其他肺功能变化', ['残气量 RV、功能残气量 FRC、肺总量 TLC 升高，肺活量 VC 减低（过度充气）', '胸片对诊断特异性不高，主要用来排除其他病和查气胸、肺炎'], { color: C.purple, size: 13.5 }); q.show(note.g, 7600);
    var ST = [['有危险因素和症状', '吸烟、粉尘 + 慢性咳痰、气短', C.mut], ['吸入支扩剂后 FEV₁/FVC <70%', '必备条件：确定持续气流受限', C.acc], ['排除其他气流受限病', '支扩、结核纤维化、严重间质病、闭塞性细支气管炎', C.blue]];
    ST.forEach(function (s, i) { var b = K.box(g, 500, 58 + i * 72, 436, 56, s[0] + '\n' + s[1], { color: s[2], size: 15, sub: true }); q.show(b, 700 + i * 900); if (i) q.show(K.arrow(g, 718, 58 + i * 72 - 14, 718, 58 + i * 72 - 2, { w: 2 }), 500 + i * 900); });
    var GR = [['1 级 轻度', '≥80', C.green, 80, 100], ['2 级 中度', '50～<80', C.amber, 50, 80], ['3 级 重度', '30～<50', C.orange, 30, 50], ['4 级 极重度', '<30', C.red, 0, 30]], X0 = 640, W0 = 286;
    var hd = K.text(g, 500, 296, '确诊后按 FEV₁ 占预计值 % 分级（GOLD）', { size: 14.5, bold: true }); q.show(hd, 5000);
    GR.forEach(function (r, i) { var G = S('g', null, g), y = 310 + i * 40; K.text(G, 500, y + 22, r[0], { size: 14, bold: true, color: r[2] }); S('rect', { x: X0, y: y + 6, width: W0, height: 24, rx: 6, fill: 'var(--pan2)', stroke: 'var(--line)' }, G); S('rect', { x: X0 + r[3] / 100 * W0, y: y + 6, width: (r[4] - r[3]) / 100 * W0, height: 24, rx: 5, fill: r[2], 'fill-opacity': .75 }, G); K.text(G, 588, y + 23, r[1], { size: 13.5, bold: true }); q.show(G, 5400 + i * 500); });
    var ax = S('g', null, g); [0, 30, 50, 80, 100].forEach(function (v) { K.text(ax, X0 + v / 100 * W0, 486, v + '', { size: 12, anchor: 'middle', cls: 't-mut' }); }); K.text(ax, 500, 512, '比值定“是不是”，FEV₁% 定“有多重”', { size: 14.5, bold: true, color: C.acc }); q.show(ax, 7400);
    q.tick = function (t) { ch.to(t / 3200 * 6, false); };
  }

  /* ---------- 4 ABE 分组 ---------- */
  function dAbe(g, q) {
    K.title(g, 'ABE 分组：先看加重史，再看症状', '第 10 版 p28 表 2-3-3');
    var X = 150, Y = 66, W = 250, H = 130, ax = S('g', null, g);
    K.text(ax, 24, 112, '高风险', { size: 15, bold: true, color: C.red }); K.para(ax, 24, 132, '中度加重 ≥2 次或住院 ≥1 次', { size: 12.5, width: 112 });
    K.text(ax, 24, 252, '低风险', { size: 15, bold: true, color: C.green }); K.para(ax, 24, 272, '中度加重 0～1 次且没住院', { size: 12.5, width: 112 });
    K.text(ax, X + W / 2, 372, '症状少：mMRC 0～1 或 CAT <10', { size: 13, anchor: 'middle', bold: true }); K.text(ax, X + W * 1.5 + 8, 372, '症状多：mMRC ≥2 或 CAT ≥10', { size: 13, anchor: 'middle', bold: true });
    var E = K.box(g, X, Y, W * 2 + 8, H, 'E 组\n只要有这一条，不再看症状评分', { color: C.red, size: 26, sub: true, ssize: 14 }), A = K.box(g, X, Y + H + 10, W, H, 'A 组\n一种支气管扩张剂', { color: C.green, size: 24, sub: true, ssize: 15 }), B = K.box(g, X + W + 8, Y + H + 10, W, H, 'B 组\nLABA + LAMA', { color: C.blue, size: 24, sub: true, ssize: 15 });
    q.show(E, 300); q.show(A, 1100); q.show(B, 1700);
    var tE = K.pill(g, X + W + 4, Y + H - 14, 'LABA + LAMA；血 EOS ≥300/μl 再加 ICS', { color: C.red, anchor: 'middle', size: 14, solid: true }); q.show(tE, 2300);
    // EOS 标尺
    var rx = 694, rw = 236, R = S('g', null, g); K.text(R, rx, 82, '加不加 ICS：看血嗜酸性粒细胞', { size: 14.5, bold: true });
    [[0, 100, C.mut, '不建议', '<100'], [100, 300, C.amber, '可以考虑', '100～300'], [300, 420, C.red, '推荐加', '≥300']].forEach(function (z) { var a = rx + z[0] / 420 * rw, w = (z[1] - z[0]) / 420 * rw; S('rect', { x: a, y: 100, width: w, height: 34, fill: z[2], 'fill-opacity': .28, stroke: z[2] }, R); K.text(R, a + w / 2, 122, z[3], { size: 12.5, bold: true, anchor: 'middle', color: z[2] }); K.text(R, a + w / 2, 152, z[4], { size: 12.5, anchor: 'middle', cls: 't-mut' }); });
    q.show(R, 3000);
    var ic = K.card(g, 694, 170, 242, 0, '还有这些也支持加 ICS', ['有加重住院史，或每年 ≥2 次中度加重', '有哮喘病史或哮喘特征', '反复肺炎、合并分枝杆菌感染则不用'], { color: C.purple, size: 13, gap: 3 }); q.show(ic.g, 3800);
    // 病例落格
    var CS = [['住院 1 次，mMRC 2 级，EOS 150', 'E 组：LABA + LAMA，不加 ICS', C.red, [X + 90, Y + 46]], ['中度加重 2 次，EOS 400', 'E 组：LABA + LAMA + ICS', C.red, [X + W * 2 - 80, Y + 46]], ['没加重，mMRC 3 级', 'B 组：LABA + LAMA', C.blue, [X + W * 2 - 40, Y + H + 44]]];
    CS.forEach(function (c, i) {
      var G = S('g', null, g), y = 394 + i * 44; S('rect', { x: 24, y: y, width: 912, height: 36, rx: 10, fill: K.mix(c[2], 8), stroke: K.mix(c[2], 40) }, G); S('circle', { cx: 46, cy: y + 18, r: 11, fill: c[2] }, G); var n = K.text(G, 46, y + 23, String(i + 1), { size: 13, bold: true, anchor: 'middle' }); n.style.fill = 'var(--on)';
      K.text(G, 68, y + 23.5, c[0], { size: 14.5 }); K.text(G, 420, y + 23.5, '→ ' + c[1], { size: 14.5, bold: true, color: c[2] });
      S('circle', { cx: c[3][0], cy: c[3][1], r: 13, fill: c[2] }, G); var m = K.text(G, c[3][0], c[3][1] + 5, String(i + 1), { size: 14, bold: true, anchor: 'middle' }); m.style.fill = 'var(--on)'; q.show(G, 5000 + i * 1300);
    });
  }

  /* ---------- 5 急性加重 ---------- */
  function dAe(g, q) {
    K.title(g, '急性加重：先分轻中重，再按六步处理', '第 10 版 p28、p30');
    var gr = K.grid(g, { x: 24, y: 54, cols: [128, 168, 176, 196], rh: 38, hh: 34, size: 13, head: ['', '轻度', '中度', '重度'], rows: [['呼吸衰竭', '无', '有', '有'], ['呼吸频率', '20～30 次/分', '>30 次/分', '>30 次/分'], ['意识改变', '无', '无', '有'], ['低氧', '28%～35% 氧可改善', '28%～35% 氧可改善', '>40% 也不改善'], ['PaCO₂', '不高', '50～60 mmHg', '>60 mmHg 或 pH ≤7.25']], hcolor: function (i) { return [null, C.green, C.amber, C.red][i]; }, color: function (r, c, t) { return c === 3 && r > 1 ? C.red : null; } });
    gr.rows.forEach(function (r, i) { q.show(r, 300 + i * 350); }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 300 + i * 300); });
    var k0 = K.card(g, 712, 54, 224, 0, '什么叫急性加重', ['14 天内呼吸困难和/或咳嗽、咳痰加重', '最多见的原因：细菌或病毒感染'], { color: C.purple, size: 13.5 }); q.show(k0.g, 1700);
    var ST = [['① 控制性氧疗', '鼻导管 28%～30%，或文丘里面罩', '浓度过高会加重 CO₂ 潴留', C.blue], ['② 支气管扩张剂', '沙丁胺醇 ± 异丙托溴铵雾化', '短效、较大剂量', C.teal], ['③ 抗生素', '呼吸困难加重 + 痰多 + 脓痰时用', '阿莫西林克拉维酸、二代头孢、呼吸喹诺酮、头孢曲松', C.green], ['④ 糖皮质激素', '泼尼松龙 30～40 mg/d 或甲泼尼龙 40～80 mg', '连用 5 天', C.amber], ['⑤ 机械通气', '首选无创正压通气', '意识障碍、排痰差 → 有创', C.red], ['⑥ 其他', '补液、营养、排痰', '治并发症：气胸、右心衰、休克', C.mut]];
    ST.forEach(function (s, i) { var x = 24 + (i % 3) * 306, y = 300 + Math.floor(i / 3) * 112, c = K.card(g, x, y, 298, 100, s[0], [s[1], s[2]], { color: s[3], size: 13.5, nobullet: true, gap: 2 }); q.show(c.g, 2800 + i * 800); });
    q.tick = function (t) { gr.hlCol(t > 8000 ? 1 + Math.floor(t / 1600) % 3 : -1); };
  }

  /* ---------- 6 氧疗 ---------- */
  function dO2(g, q) {
    K.title(g, '为什么要低流量，什么时候长期吸氧', '第 10 版 p29–30');
    var ch = K.chart(g, { x: 74, y: 88, w: 350, h: 190, x0: 0, x1: 60, y0: 40, y1: 110, grid: true, xticks: [[0, '开始'], [30, '30 分'], [60, '60 分']], yticks: [[50, '50'], [70, '70'], [90, '90'], [110, '110']], ylabel: 'PaCO₂ mmHg', series: [{ pts: [[0, 62], [15, 72], [30, 84], [45, 96], [60, 104]], color: C.red, label: '高浓度吸氧', lpos: [19, 99] }, { pts: [[0, 62], [20, 64], [40, 63], [60, 60]], color: C.green, label: '28%～30%', lpos: [38, 54] }] });
    var note = K.card(g, 40, 326, 392, 0, 'Ⅱ型呼衰病人靠“缺氧”驱动呼吸', ['中枢对 CO₂ 已不敏感，靠颈动脉体感受缺氧来维持通气', '一下把氧补足 → 刺激消失 → 通气更差 → 肺性脑病'], { color: C.red, size: 13.5 }); q.show(note.g, 3600);
    K.text(g, 74, 78, '示意：高浓度吸氧后 CO₂ 越憋越多', { size: 13, cls: 't-mut' });
    // PaO2 标尺
    var X = 480, W = 440, Y = 116, sx = function (v) { return X + (v - 45) / 25 * W; }, R = S('g', null, g); K.text(R, X, 84, '长期家庭氧疗（LTOT）指征：稳定期查血气', { size: 15.5, bold: true });
    S('rect', { x: sx(45), y: Y, width: sx(55) - sx(45), height: 46, rx: 8, fill: C.red, 'fill-opacity': .3, stroke: C.red }, R); S('rect', { x: sx(55), y: Y, width: sx(60) - sx(55), height: 46, rx: 8, fill: C.amber, 'fill-opacity': .3, stroke: C.amber }, R); S('rect', { x: sx(60), y: Y, width: sx(70) - sx(60), height: 46, rx: 8, fill: C.green, 'fill-opacity': .18, stroke: C.green }, R);
    K.text(R, (sx(45) + sx(55)) / 2, Y + 29, '直接用', { size: 15, bold: true, anchor: 'middle', color: C.red }); K.text(R, (sx(55) + sx(60)) / 2, Y + 29, '看条件', { size: 14, bold: true, anchor: 'middle', color: C.amber }); K.text(R, (sx(60) + sx(70)) / 2, Y + 29, '不需要', { size: 15, bold: true, anchor: 'middle', color: C.green });
    [[55, 'PaO₂ 55'], [60, '60 mmHg']].forEach(function (v) { K.text(R, sx(v[0]), Y + 66, v[1], { size: 13, bold: true, anchor: 'middle' }); }); q.show(R, 1200);
    var a = K.card(g, 480, 200, 218, 0, '① 直接用', ['PaO₂ ≤55 mmHg，或 SaO₂ ≤88%', '有没有高碳酸血症都算'], { color: C.red, size: 13.5 }), b = K.card(g, 710, 200, 226, 0, '② PaO₂ 55～60 或 SaO₂ <89%', ['伴肺动脉高压、右心衰竭，或红细胞增多（血细胞比容 >0.55）'], { color: C.amber, size: 13.5, tsize: 14 }); K.equalize([a, b]); q.show(a.g, 2400); q.show(b.g, 3200);
    var pr = [['流量', '1～2 L/min', C.blue], ['时间', '>15 小时/天', C.teal], ['目标', 'PaO₂ ≥60 或 SaO₂ >90%', C.green]];
    pr.forEach(function (p, i) { var G = S('g', null, g), x = 480 + i * 154; S('rect', { x: x, y: 330, width: 146, height: 84, rx: 12, fill: K.mix(p[2], 9), stroke: K.mix(p[2], 50) }, G); K.text(G, x + 73, 354, p[0], { size: 13.5, anchor: 'middle', cls: 't-mut' }); Sh.wrap(p[1], 8.2).forEach(function (l, j) { K.text(G, x + 73, 380 + j * 20, l, { size: 15.5, bold: true, anchor: 'middle', color: p[2] }); }); q.show(G, 4600 + i * 600); });
    var end = K.card(g, 40, 466, 896, 0, null, '能改变结局的两件事：戒烟（减慢肺功能下降最有效）和长期家庭氧疗（提高慢性呼衰者生存率）。吸入药控制症状、减少急性加重', { color: C.acc, size: 14 }); q.show(end.g, 6800);
    q.tick = function (t) { ch.to((t - 400) / 3000 * 60, false); };
  }

  /* ---------- 7 肺心病怎么来的 ---------- */
  function dCor(g, q) {
    K.title(g, '肺心病：缺氧是肺动脉高压最重要的因素', '第 10 版 p122–123');
    var H = M.heart4(g, 780, 226, 1.55, { rva: 17, rvw: 5 });
    [['LV', '左室'], ['LA', '左房'], ['RA', '右房'], ['RV', '右室']].forEach(function (l) { H.label(l[0], l[1], { size: 13.5 }); });
    var ph = K.text(g, 770, 440, '', { size: 15.5, bold: true, anchor: 'middle' });
    var N = [['慢阻肺（占 80%～90%）\n缺氧、CO₂ 潴留、酸中毒', C.mut], ['肺小动脉收缩\n功能性因素，缺氧最关键', C.blue], ['血管重塑、肺泡毛细血管床减损 >70%\n解剖学因素', C.purple], ['红细胞增多、水钠潴留\n血液变稠、血容量增多', C.amber], ['肺动脉高压', C.red], ['右心室肥厚 → 扩大 → 右心衰竭', C.acc]];
    var bx = [], ys = [58, 142, 212, 282, 366, 440];
    N.forEach(function (n, i) { var b = K.box(g, i >= 1 && i <= 3 ? 90 : 60, ys[i], i >= 1 && i <= 3 ? 420 : 480, i > 3 ? 48 : 58, n[0], { color: n[1], size: i > 3 ? 17 : 15, sub: true }); bx.push(b); q.show(b, 300 + i * 1050); });
    q.show(K.arrow(g, 300, 118, 300, 139, { w: 2.4 }), 1000); [171, 241, 311].forEach(function (y, i) { q.show(K.arrow(g, 512, y, 572, y, { w: 2, head: false, color: C.red }), 2200 + i * 900); }); q.show(K.arrow(g, 572, 171, 572, 390, { w: 2, head: false, color: C.red }), 4300); q.show(K.arrow(g, 572, 390, 543, 390, { w: 2.2, color: C.red }), 4300); q.show(K.arrow(g, 300, 416, 300, 437, { w: 2.4, color: C.acc }), 5300);
    var tip = K.text(g, 60, 516, '急性肺心病见于大面积肺栓塞；慢性肺心病的急性加重最常由呼吸系统感染诱发', { size: 13.5, cls: 't-mut' }); q.show(tip, 7000);
    q.tick = function (t) { var k = Sh.clamp((t - 4200) / 3600, 0, 1), a = Math.min(1, k * 2), b = Math.max(0, k * 2 - 1); H.p.rvw = 5 + 9 * a - 3 * b; H.p.rva = 17 + 13 * b; H.p.ra = 1 + .3 * b; H.beat(t, 850); ph.textContent = k <= 0 ? '正常：右室壁薄' : b <= 0 ? '代偿：右室壁增厚' : '失代偿：右室、右房扩大'; ph.style.fill = k <= 0 ? C.green : b <= 0 ? C.amber : C.red; };
  }

  /* ---------- 8 肺心病的表现与检查 ---------- */
  function dSign(g, q) {
    K.title(g, '代偿期看 P₂ 亢进，失代偿期看呼衰 + 右心衰', '第 10 版 p123–124');
    var P = K.person(g, 150, 62, 1.18, {}); [['neck', 'ring', { label: '颈静脉怒张', lx: 62, ly: 58, color: C.blue, r: 11 }], ['ruq', 'organ', { label: '肝大压痛', lx: 62, ly: 128, color: C.red }], ['chest', 'ring', { label: 'P₂>A₂', lx: 62, ly: 92, color: C.purple, r: 10 }], ['calfL', 'ring', { label: '下肢水肿', lx: 62, ly: 268, color: C.blue, r: 13 }]].forEach(function (m, i) { q.show(P.mark(m[0], m[1], m[2]), 700 + i * 500); });
    var a = K.card(g, 330, 54, 296, 0, '代偿期', ['原发病表现 + 肺气肿体征', 'P₂>A₂，剑突下心脏搏动增强，三尖瓣区收缩期杂音 → 右室肥厚', '颈静脉可充盈（胸腔内压高），不等于右心衰'], { color: C.amber, size: 13.5 }), b = K.card(g, 640, 54, 296, 0, '失代偿期', ['呼吸衰竭：发绀、头痛、白天嗜睡，重者肺性脑病；球结膜水肿、皮肤潮红多汗', '右心衰竭：颈静脉怒张、肝颈静脉回流征阳性、下肢水肿、腹水'], { color: C.red, size: 13.5 }); K.equalize([a, b]); q.show(a.g, 2200); q.show(b.g, 3200);
    var P2 = M.beat({ p: .3, pw: .018, r: .7 }), V1 = M.beat({ p: .1, q: 0, r: .85, s: -.2, t: -.22 });
    var s1 = M.strip(g, { x: 330, y: 226, w: 296, h: 98, sec: 2.4, beats: M.reg(P2, .72, 2.4), lead: 'Ⅱ 导联', mid: .72, mv: 46 }), s2 = M.strip(g, { x: 640, y: 226, w: 296, h: 98, sec: 2.4, beats: M.reg(V1, .72, 2.4), lead: 'V₁ 导联', mid: .72, mv: 52 });
    q.show(s1.note(.35 + .72 - .11, .3, '肺型 P 波：高尖', { dx: 4, dy: -18, color: C.red }), 5200); q.show(s2.note(.35 + .72 + .036, .85, 'R/S ≥1', { dx: 44, dy: 6, color: C.red, anchor: 'start' }), 5600);
    var c1 = K.card(g, 330, 336, 296, 0, '心电图（有一条即可诊断）', ['额面平均电轴 ≥+90°，重度顺钟向转位', 'V₁ R/S ≥1；RV₁+SV₅ ≥1.05 mV', '肺型 P 波；V₁～V₃ 可呈 QS，酷似心梗'], { color: C.blue, size: 13.5 }), c2 = K.card(g, 640, 336, 296, 0, '胸片与超声', ['右下肺动脉干增宽，肺动脉段凸出，心尖上凸', '右室流出道 ≥30 mm，右室内径 ≥20 mm', '右室前壁厚 ≥5 mm，左右室内径比 <2'], { color: C.teal, size: 13.5 }); K.equalize([c1, c2]); q.show(c1.g, 6200); q.show(c2.g, 7000);
    var e = K.card(g, 24, 478, 912, 0, null, '诊断 = 慢性肺病史 + 肺动脉高压、右室增大或右心功能不全的证据。和冠心病鉴别：冠心病以左心室肥厚为主，有心绞痛、心梗史', { color: C.acc, size: 14 }); q.show(e.g, 8200);
    q.tick = function (t) { s1.tick(t - 4000); s2.tick(t - 4000); };
  }

  /* ---------- 9 肺心病治疗 ---------- */
  function dTx(g, q) {
    K.title(g, '失代偿期治疗：感染控制住，心衰多半就好转', '第 10 版 p124–125');
    var B = [['控制感染', '急性加重最常见原因', C.red], ['通畅气道、改善通气', '支扩剂、祛痰、无创通气', C.blue], ['控制性氧疗', '纠正缺氧和 CO₂ 潴留', C.teal], ['控制心衰', '前三步做好后，多不需常规用利尿药和强心药', C.purple]];
    B.forEach(function (b, i) { var x = 24 + i * 231; q.show(K.box(g, x, 58, 212, 76, b[0] + '\n' + b[1], { color: b[2], size: 16.5, sub: true }), 300 + i * 700); if (i) q.show(K.arrow(g, x - 18, 96, x - 2, 96, { w: 2.4 }), 200 + i * 700); });
    var a = K.card(g, 24, 152, 448, 0, '利尿药：缓、小、短', ['作用温和的利尿药 + 保钾利尿药，小剂量、短疗程', '例：氢氯噻嗪 25 mg + 螺内酯 20～40 mg', '怕什么：低钾低氯性碱中毒、痰变黏稠、血液浓缩'], { color: C.blue, size: 14 }), b2 = K.card(g, 488, 152, 448, 0, '洋地黄：慎用，剂量减半', ['缺氧和感染使耐受性变低，易中毒致心律失常', '选作用快、排泄快的（毛花苷丙、毒毛花苷 K），常规量的 1/2～2/3', '心率快可能是缺氧所致，不拿心率判断疗效'], { color: C.red, size: 14 }); K.equalize([a, b2]); q.show(a.g, 3400); q.show(b2.g, 4300);
    var y = a.bottom + 12, c = K.card(g, 24, y, 448, 0, '四种情况可以用强心药', ['感染已控制、通气已改善，利尿后右心功能仍无改善', '以右心衰为主而无明显感染', '合并室上速、房颤（心室率 >100 次/分）', '合并急性左心衰'], { color: C.amber, size: 14 }), d = K.card(g, 488, y, 448, 0, '并发症', ['肺性脑病：缺氧 + CO₂ 潴留所致，先排除脑血管病', '呼酸合并代酸，pH <7.2 才补 5% 碳酸氢钠 100 ml', '心律失常：紊乱性房性心动过速最具特征性', '消化道出血、休克、DIC、深静脉血栓'], { color: C.purple, size: 14 }); K.equalize([c, d]); q.show(c.g, 5400); q.show(d.g, 6400);
    var e = K.text(g, 480, 530, '慢阻肺所致肺心病一般不用血管扩张药：会加重通气血流比例失调', { size: 14, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 7600);
  }

  var tb = M.tb, ul = M.ul, tip = M.tip, warn = M.warn;
  var HTML = {
    mech: '<h2>气流受限的机制</h2>' + ul(['慢性炎症（中性粒细胞为核心）、<b>蛋白酶—抗蛋白酶失衡</b>（α₁-抗胰蛋白酶活性最强）、氧化应激共同作用', '① <b>小气道病变</b>：炎症、纤维组织形成、黏液栓 → 阻力升高　② <b>肺气肿</b>：肺泡对小气道的牵拉减小、弹性回缩力降低 → 小气道易塌陷', '通气功能障碍为主；肺毛细血管床减少 → 生理无效腔增大、通气血流比例失调、弥散面积减少']) + tip('慢支、肺气肿、慢阻肺的关系', '慢支：每年咳嗽咳痰 ≥3 个月、连续 ≥2 年，并排除其他病。慢支和/或肺气肿 + <b>持续气流受限</b> = 慢阻肺；没有气流受限就不能诊断慢阻肺'),
    types: '<h2>肺气肿分型与体征</h2>' + ul(['<b>小叶中央型</b>最多见：二级呼吸性细支气管囊状扩张；<b>全小叶型</b>：肺泡管、肺泡囊、肺泡都扩张；两者并存为混合型', '标志性症状：<b>气短或呼吸困难</b>', '体征：桶状胸、语颤减弱、过清音、呼吸音减弱伴呼气延长']) + warn('错题本 0001、0003', '突发胸痛气促 + <b>单侧鼓音、呼吸音消失</b> = 自发性气胸，不选肺栓塞或左心衰'),
    dx: '<h2>诊断与 GOLD 分级</h2>' + ul(['诊断必备：<b>吸入支气管扩张剂后 FEV₁/FVC <70%</b>，并排除支扩、结核纤维化、严重间质病等', '分级看 <b>FEV₁ 占预计值百分比</b>：≥80、50～<80、30～<50、<30 依次为 1～4 级', 'TLC、FRC、RV 增高，VC 减低 = 肺过度充气', 'CT 主要用来排除其他病；高分辨率 CT 看肺大疱和肺气肿类型']) + tip('一句话', '比值定诊断，FEV₁% 定分级'),
    abe: '<h2>稳定期 ABE 分组</h2>' + tb(['组', '上一年加重', '症状', '首选'], [['A', '0～1 次中度、无住院', 'mMRC 0～1 或 CAT <10', '一种支扩剂'], ['B', '0～1 次中度、无住院', 'mMRC ≥2 或 CAT ≥10', 'LABA + LAMA'], ['E', '≥2 次中度或 ≥1 次住院', '不看', 'LABA + LAMA；EOS ≥300 加 ICS']]) + ul(['第 10 版把旧的 C、D 组合并为 <b>E 组</b>', '血 EOS：≥300/μl 推荐加 ICS；100～300 且每年 1 次中度加重可以加；<100、反复肺炎、分枝杆菌感染不建议用']) + warn('错题本 0004、0009', '分组看<b>加重次数和住院</b>，不是看症状；E 组不是一律加 ICS，门槛是 EOS ≥300'),
    ae: '<h2>急性加重</h2>' + ul(['定义：14 天内呼吸困难和/或咳嗽、咳痰加重；最多见的原因是<b>细菌或病毒感染</b>', '无呼衰 = 轻度；有呼衰但意识清、吸 28%～35% 氧能改善 = 中度；有意识改变，或 PaCO₂ >60、pH ≤7.25 = 重度', '治疗：控制性氧疗（28%～30%）、短效支扩剂雾化、有脓痰时抗生素、全身激素 5 天、呼衰者机械通气']) + tip('大题写法', '急性加重期（6 条）+ 稳定期（戒烟、吸入药、氧疗、康复、疫苗）分两段写'),
    o2: '<h2>氧疗</h2>' + ul(['鼻导管吸氧浓度 28%～30%；吸氧浓度 ≈ 21 + 4 × 氧流量', 'LTOT 指征：① PaO₂ ≤55 mmHg 或 SaO₂ ≤88%；② PaO₂ 55～60 mmHg 或 SaO₂ <89%，且有肺动脉高压、右心衰或红细胞增多', '1～2 L/min，<b>>15 小时/天</b>，目标 PaO₂ ≥60 mmHg 和/或 SaO₂ >90%']) + tip('考点', '减慢肺功能下降最有效：<b>戒烟</b>。提高慢性呼衰者生存率：<b>长期家庭氧疗</b>'),
    cor: '<h2>肺心病的发生</h2>' + ul(['病因：<b>慢阻肺占 80%～90%</b>', '肺动脉高压：<b>缺氧最重要</b>，使肺血管收缩（功能性因素）；血管重塑、毛细血管床减损超过 70%（解剖学因素）；红细胞增多、水钠潴留', '右室先肥厚（代偿），后扩大、衰竭（失代偿）']),
    sign: '<h2>肺心病的表现</h2>' + ul(['代偿期：P₂>A₂、剑突下心脏搏动增强、三尖瓣区收缩期杂音', '失代偿期：<b>呼吸衰竭 + 右心衰竭</b>；肺性脑病表现为白天嗜睡、神志恍惚、谵妄', '心电图任一条即可：电轴 ≥+90°、V₁ R/S ≥1、重度顺钟向转位、RV₁+SV₅ ≥1.05 mV、肺型 P 波等']) + warn('别误判', 'V₁～V₃ 呈 QS 形可酷似前间壁心梗；颈静脉充盈在代偿期也可出现（胸腔内压升高）'),
    tx: '<h2>肺心病治疗</h2>' + ul(['失代偿期原则：<b>控制感染</b>、通畅呼吸道、改善通气、纠正缺氧和 CO₂ 潴留，再处理心衰', '利尿药：温和、小剂量、短疗程，联合保钾利尿药', '洋地黄：常规量 1/2～2/3，快速、短效制剂；用前纠正缺氧和低钾', '慢性肺心病病死率约 10%～15%']) + tip('大题里的“右心衰”怎么写', '以抗感染、改善缺氧为主；慎用利尿药和强心药，并写出理由（低钾低氯性碱中毒、易洋地黄中毒）')
  };
  var ABE = M.calc({
    title: 'ABE 分组器：点一点看结果', note: '依据第 10 版表 2-3-3；EOS 单位为个/μl',
    fields: [{ k: 'n', label: '上一年中度加重', t: 'num', v: 1, min: 0, max: 9, unit: '次' }, { k: 'h', label: '住过院', t: 'chk', v: true }, { k: 'm', label: 'mMRC', t: 'sel', v: '2', o: [['0', '0 级'], ['1', '1 级'], ['2', '2 级'], ['3', '3 级'], ['4', '4 级']] }, { k: 'e', label: '血 EOS', t: 'num', v: 150, min: 0, max: 2000, step: 10 }],
    run: function (v) {
      if (isNaN(v.n) || isNaN(v.e)) return '请填完整数字';
      var E = v.h || v.n >= 2, hi = +v.m >= 2;
      if (E) return '<b>E 组</b>（' + (v.h ? '有住院' : '中度加重 ≥2 次') + '，不看症状）→ LABA + LAMA' + (v.e >= 300 ? ' <b>+ ICS</b>（EOS ≥300）' : v.e >= 100 ? '；EOS <300，首选不加 ICS' : '；EOS <100，不建议用 ICS');
      return (hi ? '<b>B 组</b>（低风险、症状多）→ LABA + LAMA' : '<b>A 组</b>（低风险、症状少）→ 一种支气管扩张剂');
    }
  });
  var QUIZ = [
    { id: 'dx', q: '诊断慢阻肺的必备条件是', o: ['长期吸烟史', '桶状胸和过清音', '吸入支气管扩张剂后 FEV₁/FVC <70%', '胸部 CT 见肺气肿', '每年咳嗽咳痰 3 个月、连续 2 年'], a: 2, why: '肺功能证实持续气流受限是必备条件；慢支和肺气肿没有气流受限时不能诊断慢阻肺' },
    { id: 'dx', q: '判断慢阻肺气流受限严重程度（GOLD 分级）的指标是', o: ['FEV₁/FVC', 'FEV₁ 占预计值百分比', 'RV/TLC', 'DLco', 'PEF 变异率'], a: 1, why: '比值用于诊断，FEV₁% 用于分级' },
    { id: 'dx', q: '男，66 岁，吸入支扩剂后 FEV₁/FVC 58%，FEV₁ 占预计值 45%。GOLD 分级为', o: ['1 级', '2 级', '3 级', '4 级'], a: 2, why: '30%～<50% 为 3 级（重度）' },
    { id: 'abe', q: '男，68 岁，慢阻肺，上一年因急性加重住院 1 次，mMRC 2 级，血 EOS 150/μl。稳定期分组和首选药物是', o: ['A 组，一种支扩剂', 'B 组，LABA+LAMA', 'E 组，LABA+LAMA', 'E 组，LABA+LAMA+ICS'], a: 2, why: '住院 1 次即 E 组；EOS <300/μl，首选不加 ICS（错题本 0009）' },
    { id: 'abe', q: '慢阻肺上一年中度急性加重 2 次、未住院，血 EOS 400/μl。首选', o: ['LAMA 单用', 'LABA+LAMA', 'LABA+LAMA+ICS', 'ICS 单用'], a: 2, why: '≥2 次中度加重为 E 组，EOS ≥300/μl 推荐三联' },
    { id: 'abe', q: '慢阻肺，近 1 年无急性加重，mMRC 3 级，CAT 18 分。分组为', o: ['A 组', 'B 组', 'C 组', 'E 组'], a: 1, why: '低风险、症状多 = B 组；第 10 版已无 C、D 组' },
    { id: 'ae', q: '慢阻肺急性加重最多见的原因是', o: ['气胸', '肺栓塞', '细菌或病毒感染', '停用吸入药', '左心衰竭'], a: 2, why: '感染是最多见的诱因' },
    { id: 'ae', q: '慢阻肺急性加重，pH 7.24，PaCO₂ 76 mmHg，嗜睡。急性加重分级为', o: ['轻度', '中度', '重度', '无法判断'], a: 2, why: '有意识改变，且 PaCO₂ >60 mmHg、pH ≤7.25，为重度' },
    { id: 'ae', q: '慢阻肺急性加重住院病人全身用糖皮质激素，疗程一般为', o: ['单次', '5 天', '2 周', '4 周', '长期'], a: 1, why: '泼尼松龙 30～40 mg/d 或甲泼尼龙 40～80 mg，连续 5 天' },
    { id: 'o2', q: '慢阻肺稳定期，可作为长期家庭氧疗指征的血气是', o: ['PaO₂ 65 mmHg，PaCO₂ 50 mmHg', 'PaO₂ 54 mmHg，无高碳酸血症', 'PaO₂ 62 mmHg，伴下肢水肿', 'PaO₂ 70 mmHg，活动后气促'], a: 1, why: 'PaO₂ ≤55 mmHg，不论有无高碳酸血症' },
    { id: 'o2', q: '慢阻肺长期家庭氧疗，正确的是', o: ['4～6 L/min，10 小时/天', '1～2 L/min，>15 小时/天', '1～2 L/min，夜间 8 小时', '面罩高浓度，24 小时'], a: 1, why: '低流量、每天超过 15 小时，目标 PaO₂ ≥60 mmHg' },
    { id: 'o2', q: '减慢慢阻肺肺功能下降最有效的措施是', o: ['长期吸入激素', '长期家庭氧疗', '戒烟', '肺康复', '接种疫苗'], a: 2, why: '戒烟最有效；氧疗的作用是提高慢性呼衰者生存率' },
    { id: 'cor', q: '慢性肺心病形成肺动脉高压，最重要的因素是', o: ['血液黏稠度增加', '缺氧使肺血管收缩', '肺毛细血管床减少', '水钠潴留', '高碳酸血症'], a: 1, why: '缺氧是最重要的因素，属于功能性因素' },
    { id: 'sign', q: '提示慢性肺心病右心室肥厚的体征是', o: ['双肺哮鸣音', 'P₂ 亢进伴剑突下心脏搏动增强', '心尖部舒张期隆隆样杂音', '肝下界下移', '桶状胸'], a: 1, why: 'P₂>A₂ 提示肺动脉高压，剑突下搏动提示右室肥厚' },
    { id: 'tx', q: '慢性肺心病急性加重伴右心衰竭，首要的治疗是', o: ['大剂量呋塞米', '毛花苷丙', '控制感染、改善通气', '硝普钠', '激素冲击'], a: 2, why: '感染控制、缺氧纠正后心衰多能改善，不需常规用利尿药和强心药' },
    { id: 'tx', q: '慢性肺心病使用利尿药后最常见的酸碱、电解质问题是', o: ['高钾性酸中毒', '低钾低氯性碱中毒', '高钠血症', '高钙血症'], a: 1, why: '还会使痰液黏稠、血液浓缩，所以要小剂量、短疗程' }
  ];
  K.page({
    title: '慢阻肺与肺心病图解', sub: '气流受限的机制、肺功能诊断与分级、ABE 分组选药、急性加重处理、氧疗指征，以及慢阻肺怎样发展成肺心病和右心衰竭',
    items: [
      { id: 'mech', name: '气流受限的机制', short: '机制', group: '慢阻肺', cap: '小气道变窄 + 肺泡弹性回缩力下降 → 呼气时小气道塌陷，气出不来', tourMs: 12000, draw: dMech, html: HTML.mech },
      { id: 'types', name: '肺气肿分型与体征', short: '体征', group: '慢阻肺', cap: '小叶中央型最多见；桶状胸、过清音、呼气延长', tourMs: 11000, draw: dTypes, html: HTML.types },
      { id: 'dx', name: '肺功能诊断与 GOLD 分级', short: '诊断分级', group: '慢阻肺', cap: 'FEV₁/FVC <70% 定诊断，FEV₁% 定分级', tourMs: 12500, draw: dDx, html: HTML.dx },
      { id: 'abe', name: '稳定期 ABE 分组与选药', short: 'ABE 分组', group: '慢阻肺', cap: '中度加重 ≥2 次或住院 ≥1 次就是 E 组；血 EOS ≥300/μl 才加 ICS', tourMs: 13000, draw: dAbe, html: HTML.abe, widget: ABE },
      { id: 'ae', name: '急性加重：分级与处理', short: '急性加重', group: '慢阻肺', cap: '感染是最常见诱因；控制性氧疗、支扩剂、抗生素、激素 5 天、无创通气', tourMs: 12500, draw: dAe, html: HTML.ae },
      { id: 'o2', name: '氧疗：为什么低流量，何时长期用', short: '氧疗', group: '慢阻肺', cap: 'PaO₂ ≤55 mmHg 或 SaO₂ ≤88%，每天 >15 小时，1～2 L/min', tourMs: 12500, draw: dO2, html: HTML.o2 },
      { id: 'cor', name: '肺心病的发生机制', short: '肺心病机制', group: '肺心病', cap: '缺氧 → 肺血管收缩和重塑 → 肺动脉高压 → 右室肥厚、扩大、衰竭', tourMs: 12500, draw: dCor, html: HTML.cor },
      { id: 'sign', name: '肺心病的表现与检查', short: '表现与检查', group: '肺心病', cap: '代偿期 P₂ 亢进；失代偿期呼吸衰竭 + 右心衰竭', tourMs: 13000, draw: dSign, html: HTML.sign },
      { id: 'tx', name: '肺心病失代偿期治疗', short: '肺心病治疗', group: '肺心病', cap: '抗感染、改善通气在前，利尿和强心都要小剂量', tourMs: 12500, draw: dTx, html: HTML.tx }
    ],
    tableName: '鉴别表',
    table: '<h2>慢阻肺和谁鉴别</h2>' + tb(['', '慢阻肺', '哮喘', '支气管扩张', '左心衰竭'], [['起病', '中年以后，长期吸烟', '儿童或青少年，过敏史', '幼年麻疹、百日咳后', '高血压、冠心病史'], ['症状', '缓慢加重的气短', '发作性喘息，夜间凌晨重', '反复大量脓痰、咯血', '劳力性、夜间阵发性呼吸困难'], ['体征', '桶状胸、过清音', '发作时弥漫哮鸣音', '固定而持久的湿啰音', '双肺底湿啰音、奔马律'], ['关键检查', '支扩剂后 FEV₁/FVC <70%', '舒张试验或激发试验阳性', '高分辨率 CT：双轨征、印戒征', 'BNP 升高、超声'], ['可逆性', '不完全可逆', '显著可逆', '—', '—']]) + tip('考点', '慢阻肺早期血气可正常，晚期 Ⅱ 型呼衰；哮喘发作早期多为呼吸性碱中毒，PaCO₂ 升高提示病情危重'),
    quiz: QUIZ
  });
})();
