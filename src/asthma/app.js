/* 支气管哮喘图解：按人卫《内科学》第 10 版第二篇第四章（p31–40）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, M = window.Med, C = K.C;
  function cell(g, x, y, r, c, s, sub, o) { o = o || {}; var G = S('g', null, g); S('circle', { cx: x, cy: y, r: r, fill: K.mix(c, 18), stroke: c, 'stroke-width': 2.2 }, G); if (o.gran) { var R = M.rnd(r + x); for (var i = 0; i < o.gran; i++) { var a = R() * 6.28, d = Math.sqrt(R()) * (r - 7); S('circle', { cx: x + Math.cos(a) * d, cy: y + Math.sin(a) * d, r: 2.6, fill: c, 'fill-opacity': .5 }, G); } } K.text(G, x, y + (sub ? -1 : 5), s, { size: o.size || 14.5, bold: true, anchor: 'middle', color: c, cls: 'halo' }); if (sub) K.text(G, x, y + 16, sub, { size: 12, anchor: 'middle', cls: 'halo' }); return G; }

  /* ---------- 1 免疫机制与靶向药 ---------- */
  function dMech(g, q) {
    K.title(g, '2 型炎症一条线，生物制剂各堵一个口', '第 10 版 p31、p37');
    var al = S('g', null, g), R = M.rnd(4), i; K.text(al, 66, 92, '变应原', { size: 15, bold: true, anchor: 'middle', color: C.green }); K.text(al, 66, 112, '尘螨、花粉、霉菌', { size: 12.5, anchor: 'middle', cls: 't-mut' });
    var dots = []; for (i = 0; i < 12; i++) dots.push([S('circle', { r: 4, fill: C.green }, al), R(), R()]);
    var ep = S('g', null, g); for (i = 0; i < 5; i++) S('rect', { x: 120, y: 74 + i * 38, width: 46, height: 34, rx: 6, fill: K.mix(C.pink, 24), stroke: C.pink }, ep); K.text(ep, 143, 284, '气道上皮', { size: 13.5, bold: true, anchor: 'middle', color: C.pink });
    var th = cell(g, 316, 158, 42, C.purple, 'Th2', '+ ILC2'), bc = cell(g, 484, 92, 34, C.blue, 'B 细胞'), mc = cell(g, 668, 92, 40, C.orange, '肥大细胞', '', { gran: 22 }), eo = cell(g, 530, 238, 38, C.red, '嗜酸粒细胞', '', { gran: 20, size: 13.5 });
    q.show(ep, 300); q.show(th, 1300); q.show(K.arrow(g, 170, 158, 270, 158, { w: 2.4, color: C.pink, label: 'IL-33、IL-25', ly: -10, lsize: 13 }), 900); q.show(K.text(g, 220, 180, 'TSLP', { size: 13.5, bold: true, anchor: 'middle', color: C.pink }), 900);
    q.show(bc, 2100); q.show(K.arrow(g, 356, 140, 446, 102, { w: 2.4, color: C.purple, label: 'IL-4、IL-13', ly: -14, lx: -8, lsize: 13 }), 1900); q.show(eo, 2900); q.show(K.arrow(g, 354, 180, 490, 226, { w: 2.4, color: C.purple, label: 'IL-5', ly: 24, lsize: 13 }), 2700);
    q.show(mc, 3600); q.show(K.arrow(g, 522, 92, 624, 92, { w: 2.4, color: C.blue, label: 'IgE', ly: -9, lsize: 14 }), 3300);
    var out = K.card(g, 748, 58, 190, 0, '释放介质', ['组胺、白三烯、前列腺素'], { color: C.orange, size: 13.5 }); q.show(out.g, 4300); q.show(K.arrow(g, 712, 92, 745, 92, { w: 2.4, color: C.orange }), 4200);
    var res = [['平滑肌收缩', C.red], ['黏液分泌增多', C.amber], ['炎症细胞浸润', C.purple]]; res.forEach(function (r, j) { q.show(K.box(g, 748, 148 + j * 46, 190, 38, r[0], { color: r[1], size: 14.5 }), 4800 + j * 350); }); q.show(K.arrow(g, 570, 238, 744, 240, { w: 2.2, color: C.red }), 5200);
    // 靶向药
    var D = [['抗 TSLP 单抗', 143, 66, 'TSLP'], ['抗 IL-4R：度普利尤单抗', 352, 70, ''], ['抗 IgE：奥马珠单抗', 578, 142, ''], ['抗 IL-5：美泊利；抗 IL-5R：贝那利珠', 470, 300, '']];
    D.forEach(function (d, j) { q.show(K.pill(g, d[1], d[2], d[0], { color: C.acc, anchor: 'middle', solid: true, size: 13 }), 6200 + j * 500); });
    var tb2 = K.grid(g, { x: 24, y: 326, cols: [190, 210, 512], rh: 33, hh: 32, size: 13.5, head: ['靶点', '代表药', '什么人用'], rows: [['IgE', '奥马珠单抗', '高剂量 ICS+LABA 仍未控制，且血清 IgE 升高的重度哮喘'], ['IL-5 / IL-5R', '美泊利单抗 / 贝那利珠单抗', '嗜酸性粒细胞型重度哮喘'], ['IL-4R', '度普利尤单抗', '阻断 IL-4 和 IL-13 两条通路'], ['TSLP', '抗 TSLP 单抗', '作用在最上游']] }); q.show(tb2.g, 8000);
    var e = K.text(g, 24, 516, '错题本 0008：抗 IgE 单抗是奥马珠单抗；沙丁胺醇是短效 β₂ 受体激动剂', { size: 14, bold: true, color: C.acc }); q.show(e, 9400);
    q.tick = function (t) { dots.forEach(function (d) { var u = ((t / 3200) + d[1]) % 1; d[0].setAttribute('cx', 20 + u * 100); d[0].setAttribute('cy', 130 + d[2] * 130 + Math.sin(t / 400 + d[1] * 9) * 5); d[0].setAttribute('opacity', u > .92 ? 0 : 1); }); };
  }

  /* ---------- 2 气道高反应性 ---------- */
  function dAir(g, q) {
    K.title(g, '哮喘的核心：炎症让气道“一碰就缩”', '第 10 版 p31–32');
  /* ---------- 小支气管横断面：外膜、环形平滑肌、黏膜下层、基膜、皱襞上皮、黏液、嗜酸性粒细胞。返回 set(收缩程度 0–1) ---------- */
  function plAirway2(g, cx, cy, sick) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, G = S('g', { class: 'flat', 'stroke-linejoin': 'round' }, g), id = 'aw' + Math.round(cx), eos = [], i;
    function rg(r, amp, n, ph) { var p = [], j, m = 56; for (j = 0; j < m; j++) { var a = j / m * 6.2832, q = r * (1 + amp * Math.sin(a * n + (ph || 0))); p.push([cx + Math.cos(a) * q, cy + Math.sin(a) * q]); } return Sh.smooth(p, true); }
    function P(a) { return S('path', Object.assign({ fill: 'none', pathLength: 360 }, a), G); }
    var SU = mx('var(--sub)', 72, '#e6bfae'), MU = '#a8483f', adv = S('path', { fill: A.grad(mx(SU, 82, DK)), stroke: mx(SU, 48, DK), 'stroke-width': 1.2 }, G), advT = P({ stroke: mx(SU, 46, '#fff'), 'stroke-width': 1, 'stroke-opacity': .5, 'stroke-dasharray': '7 3 3 4' }), m0 = P({ stroke: mx(MU, 46, DK) }), m1 = P({ stroke: MU }), m2 = P({ stroke: mx(MU, 60, '#ffcbb8'), 'stroke-opacity': .5, 'stroke-dasharray': '7 4' }), m3 = P({ stroke: '#4a1f4e', 'stroke-width': 2.2, 'stroke-dasharray': '3.4 9', 'stroke-opacity': .8 });
    var sb = S('path', { fill: A.grad(sick ? mx(SU, 74, 'var(--blood)') : SU), stroke: mx(SU, 50, DK), 'stroke-width': 1 }, G), st = [P({ stroke: mx(SU, 58, DK), 'stroke-width': .9, 'stroke-opacity': .5, 'stroke-dasharray': '11 5 6 4' }), P({ stroke: mx(SU, 50, '#fff'), 'stroke-width': .9, 'stroke-opacity': .5, 'stroke-dasharray': '8 6 12 5' })], ves = S('g', null, G);
    for (i = 0; i < 6; i++) S('ellipse', { rx: sick ? 5 : 3.6, ry: sick ? 3.8 : 2.8, fill: mx('var(--blood)', 82, DK), stroke: mx('var(--blood)', 40, '#f2c9bb'), 'stroke-width': 1.3 }, ves);
    if (sick) for (i = 0; i < 11; i++) { var E = S('g', null, G), sd = i * 7 + 3; S('circle', { r: 6.4, fill: A.grad('#e58a8f', { hi: 50 }), stroke: '#8f3a48', 'stroke-width': .7 }, E); S('path', { d: 'M-3.4,-1.6h.1 M-1,3.6h.1 M3.600,2.2h.1 M2.6,-4h.1 M-4.4,1.6h.1 M.6,-4.8h.1 M1,1.4h.1', stroke: '#c0304a', 'stroke-width': 1.5, 'stroke-linecap': 'round' }, E); S('ellipse', { cx: -2, cy: -.6, rx: 2.3, ry: 2.8, fill: '#5b3a86' }, E); S('ellipse', { cx: 2.2, cy: .5, rx: 2.2, ry: 2.7, fill: '#5b3a86' }, E); eos.push([E, i / 11 * 6.28, sd]); }
    var bm = P({ stroke: '#f0d9b8', 'stroke-width': sick ? 13.5 : 11 }), ep0 = P({ stroke: mx('var(--muc)', 58, DK), 'stroke-width': 10 }), ep = P({ stroke: mx('var(--muc)', 88, '#fff1ea'), 'stroke-width': 8.6 }), nu = P({ stroke: '#5a2f5e', 'stroke-width': 3, 'stroke-dasharray': sick ? '1.9 3.1' : '1.7 2.8', 'stroke-opacity': .85 }), lum = S('path', { fill: 'var(--air)', stroke: mx('var(--muc)', 40, '#fff'), 'stroke-width': 1.6 }, G), ci = P({ stroke: '#f6e3da', 'stroke-width': 3.6, 'stroke-dasharray': '.5 1.1', 'stroke-opacity': .55 }), muc = sick ? A.solid(G, 'M0,0h1v1Z', '#cdb765', { ao: 6, aoo: .4, rim: 2, sw: .8, edge: '#8a7430' }) : null;
    return function (k) {
      var ro = 92 - 16 * k, rl = (sick ? 48 : 58) * (1 - (sick ? .72 : .1) * k), am = (sick ? .16 : .04) * (.4 + k), wm = 10 + (sick ? 9 : 2) * k + (sick ? 4 : 0), ew = 1 - .34 * k * (sick ? 1 : 0), R = ro + 9;
      adv.setAttribute('d', rg(R + wm / 2 + 9, .02, 5, cx)); advT.setAttribute('d', rg(R + wm / 2 + 5, .02, 5, cx)); [[m0, wm + 2.4, 0], [m1, wm, 0], [m2, wm * .5, -1], [m3, 2.2, 1]].forEach(function (q) { q[0].setAttribute('d', rg(R + q[2], .008, 9)); q[0].setAttribute('stroke-width', q[1].toFixed(1)); });
      sb.setAttribute('d', rg(ro + 1, .008, 9)); st[0].setAttribute('d', rg(ro - 8, .02, 6)); st[1].setAttribute('d', rg(ro - 14, .03, 7, 1));
      [].forEach.call(ves.childNodes, function (v, j) { var a = j / 6 * 6.283 + .5; v.setAttribute('cx', (cx + Math.cos(a) * (ro - 8)).toFixed(1)); v.setAttribute('cy', (cy + Math.sin(a) * (ro - 8)).toFixed(1)); });
      eos.forEach(function (e) { var r2 = (rl + ro) / 2 + 4 + (e[2] % 5 - 2) * (1 + k); e[0].setAttribute('transform', 'translate(' + (cx + Math.cos(e[1]) * r2).toFixed(1) + ',' + (cy + Math.sin(e[1]) * r2).toFixed(1) + ') rotate(' + e[2] * 20 + ')'); });
      [[bm, 6], [ep0, 5], [ep, 5], [nu, 6.4]].forEach(function (q) { q[0].setAttribute('d', rg(rl + q[1] * ew, am, 7)); }); bm.setAttribute('stroke-width', ((sick ? 13.500 : 11) * ew).toFixed(1)); ep0.setAttribute('stroke-width', (10 * ew).toFixed(1)); ep.setAttribute('stroke-width', (8.6 * ew).toFixed(1)); lum.setAttribute('d', rg(rl, am, 7)); ci.setAttribute('d', rg(Math.max(2, rl - 1), am, 7));
      if (muc) { muc.set(Sh.smooth([[cx - rl * .5, cy + rl * .2], [cx, cy - rl * .1], [cx + rl * .55, cy + rl * .25], [cx + rl * .2, cy + rl * .75], [cx - rl * .3, cy + rl * .7]], true)); muc.setAttribute('opacity', Math.min(1, k * 1.5)); }
    };
  }
    function air(cx, sick) {
      return plAirway2(g, cx, 190, sick);
      var G = S('g', null, g), cy = 190, mus = S('circle', { cx: cx, cy: cy, fill: 'none', stroke: C.red, 'stroke-opacity': .75, 'stroke-dasharray': '16 7' }, G), wall = S('circle', { cx: cx, cy: cy, fill: K.mix(C.pink, 34), stroke: K.mix(C.pink, 80), 'stroke-width': 2 }, G), lum = S('path', { fill: 'var(--pan)', stroke: K.mix(C.pink, 80), 'stroke-width': 2.4 }, G), muc = S('path', { fill: C.amber, 'fill-opacity': .75, opacity: 0 }, G), eos = [], R = M.rnd(cx);
      if (sick) for (var i = 0; i < 11; i++) { var a = i / 11 * 6.28; eos.push([S('circle', { r: 5, fill: C.purple, 'fill-opacity': .8 }, G), a]); }
      return function (k) { var ro = 92 - 16 * k, rl = (sick ? 48 : 58) * (1 - (sick ? .72 : .1) * k), n = 26, p = [], j; mus.setAttribute('r', ro + 9); mus.setAttribute('stroke-width', 10 + (sick ? 9 : 2) * k + (sick ? 4 : 0)); wall.setAttribute('r', ro); for (j = 0; j < n; j++) { var an = j / n * 6.283, rr = rl * (1 + (sick ? .16 : .04) * Math.sin(an * 7) * (.4 + k)); p.push([cx + Math.cos(an) * rr, cy + Math.sin(an) * rr]); } lum.setAttribute('d', Sh.smooth(p, true)); if (sick) { muc.setAttribute('d', Sh.smooth([[cx - rl * .5, cy + rl * .2], [cx, cy - rl * .1], [cx + rl * .55, cy + rl * .25], [cx + rl * .2, cy + rl * .75], [cx - rl * .3, cy + rl * .7]], true)); muc.setAttribute('opacity', Math.min(1, k * 1.5)); } eos.forEach(function (e) { var r2 = (rl + ro) / 2 + 2; e[0].setAttribute('cx', cx + Math.cos(e[1]) * r2); e[0].setAttribute('cy', cy + Math.sin(e[1]) * r2); }); };
    }
    var f1 = air(150, false), f2 = air(420, true); K.text(g, 150, 326, '正常气道', { size: 16, bold: true, anchor: 'middle', color: C.green }); K.text(g, 420, 326, '哮喘气道', { size: 16, bold: true, anchor: 'middle', color: C.red });
    var st = K.text(g, 285, 78, '', { size: 15, bold: true, anchor: 'middle', color: C.amber }), st2 = K.text(g, 285, 356, '同样的冷空气、烟雾、运动，哮喘气道收缩得又早又强', { size: 13.5, anchor: 'middle', cls: 't-mut' });
    var c1 = K.card(g, 560, 58, 376, 0, '三个关键词', ['慢性气道炎症：嗜酸性粒细胞、肥大细胞、Th2 为主', '气道高反应性：哮喘的基本特征，用激发试验检测', '可变的呼气气流受限：能自行缓解或经治疗缓解'], { color: C.red, size: 14, gap: 5 }); q.show(c1.g, 1200);
    var c2 = K.card(g, 560, c1.bottom + 12, 376, 0, '有高反应性不一定就是哮喘', '长期吸烟、接触臭氧、病毒性上感、慢阻肺也可出现，只是程度较轻', { color: C.amber, size: 14 }); q.show(c2.g, 3600);
    var c3 = K.card(g, 560, c2.bottom + 12, 376, 0, '典型表现', ['反复发作的喘息、气急，伴或不伴胸闷、咳嗽', '夜间和凌晨发作或加重是重要特征', '双肺弥漫性哮鸣音，呼气相延长'], { color: C.blue, size: 14, gap: 4 }); q.show(c3.g, 5000);
    var ty = [['咳嗽变异性哮喘', '咳嗽是唯一或主要症状，没有喘息'], ['胸闷变异性哮喘', '胸闷是唯一或主要症状'], ['阿司匹林哮喘', '用药后诱发，白三烯调节剂尤其适用']]; ty.forEach(function (t2, i) { var c = K.card(g, 24 + i * 176, 384, 168, 0, t2[0], t2[1], { color: C.purple, size: 13.5, tsize: 14.5 }); q.show(c.g, 6400 + i * 700); });
    var e = K.text(g, 24, 506, '变异性哮喘同样要有舒张试验、激发试验或 PEF 变异率中的一项阳性', { size: 14, bold: true, color: C.acc }); q.show(e, 8600);
    q.tick = function (t) { var u = (t % 4000) / 4000, k = u < .25 ? 0 : u < .45 ? Sh.ease((u - .25) / .2) : u < .8 ? 1 : 1 - Sh.ease((u - .8) / .2); f1(k); f2(k); st.textContent = u < .25 ? '平静时' : u < .8 ? '受到刺激：冷空气、变应原、运动' : '缓解'; };
  }

  /* ---------- 3 诊断 ---------- */
  function dDx(g, q) {
    K.title(g, '诊断：典型表现 + 可变气流受限的任意一项', '第 10 版 p33');
    var a = K.card(g, 24, 58, 330, 0, '① 典型症状和体征', ['反复发作的喘息、气急，伴或不伴胸闷、咳嗽，夜间凌晨多发', '发作时双肺散在或弥漫性哮鸣音，呼气相延长', '可自行缓解或治疗后缓解'], { color: C.blue, size: 14, gap: 5 }); q.show(a.g, 300);
    var P = [['舒张试验', 'FEV₁ 增加', '≥12% 且 ≥200 ml', '发作期或 FEV₁ 低时做', C.green], ['激发试验', 'FEV₁ 下降', '≥20%', '缓解期、FEV₁ >70% 时做', C.red], ['PEF 变异率', '每日昼夜平均', '>10%（周变异率 >20%）', '用峰流速仪在家测', C.purple]];
    var hd = K.text(g, 380, 78, '② 可变气流受限的客观检查：三选一', { size: 16, bold: true, color: C.acc }); q.show(hd, 1500);
    P.forEach(function (p, i) { var G = S('g', null, g), x = 380 + i * 188; S('rect', { x: x, y: 92, width: 180, height: 152, rx: 14, fill: K.mix(p[4], 8), stroke: K.mix(p[4], 55), 'stroke-width': 1.6 }, G); K.text(G, x + 90, 120, p[0], { size: 17, bold: true, anchor: 'middle', color: p[4] }); K.text(G, x + 90, 146, p[1], { size: 13.5, anchor: 'middle' }); Sh.wrap(p[2], 9.4).forEach(function (l, j) { K.text(G, x + 90, 174 + j * 22, l, { size: 17, bold: true, anchor: 'middle' }); }); K.text(G, x + 90, 232, p[3], { size: 12.5, anchor: 'middle', cls: 't-mut' }); q.show(G, 1800 + i * 900); });
    // PEF 日记
    var pts = [], day = [], i2; for (i2 = 0; i2 < 14; i2++) { var hi = 410 + Math.sin(i2 * .8) * 16, lo = hi - (i2 < 7 ? 96 : 30); pts.push([i2, lo]); pts.push([i2 + .5, hi]); }
    var ch = K.chart(g, { x: 80, y: 292, w: 440, h: 160, x0: 0, x1: 14, y0: 260, y1: 460, grid: true, xticks: [[0, '第 1 天'], [7, '第 8 天'], [14, '第 14 天']], yticks: [[300, '300'], [400, '400']], ylabel: 'PEF（L/min）', bands: [{ from: 0, to: 7, label: '变异率约 26%：阳性', color: C.red }, { from: 7, to: 14, label: '规律吸入 ICS 后 <10%', color: C.green }], series: [{ pts: pts, color: C.purple, lin: true, width: 2.6 }] }); q.show(ch.g, 4600);
    var n = K.text(g, 80, 496, '早上低、下午高的“锯齿”就是可变气流受限', { size: 13.5, cls: 't-mut' }); q.show(n, 6000);
    var b = K.card(g, 560, 268, 376, 0, '③ 排除其他引起喘息的病', ['急性左心衰（心源性哮喘）、慢阻肺', '上气道阻塞：肿瘤、异物，吸气性呼吸困难', '变应性支气管肺曲霉病：棕褐色痰栓，IgE 显著升高'], { color: C.amber, size: 14, gap: 4 }); q.show(b.g, 7000);
    var c = K.card(g, 560, b.bottom + 12, 376, 0, '辅助线索', ['FeNO 升高、痰或血嗜酸性粒细胞增多：2 型炎症', '血清总 IgE 对诊断价值不大，但决定能否用抗 IgE'], { color: C.teal, size: 14, gap: 4 }); q.show(c.g, 8200);
    q.tick = function (t) { ch.to((t - 4700) / 3000 * 14, false); };
  }

  /* ---------- 4 急性发作分级 ---------- */
  var GR = [
    ['轻度', C.green, '能成句', '上楼气短', '轻度增快', '正常或稍快', '散在哮鸣音', '正常', '正常', '正常', '可有焦虑'],
    ['中度', C.amber, '讲话常中断', '稍活动气短', '增快', '增快', '响亮、弥漫', '60%～80%', '91%～95%', '多偏低', '时有焦虑'],
    ['重度', C.red, '只能说单字', '端坐呼吸', '>30', '>120', '响亮、弥漫', '<60%', '≤90%', '>45', '烦躁大汗'],
    ['危重度', C.deep, '不能讲话', '胸腹矛盾运动', '可变慢', '变慢或不规则', '减弱甚至消失', '测不了', '严重低氧', '明显升高', '嗜睡、意识模糊']
  ];
  function dGrade(g, q) {
    K.title(g, '急性发作四级：意识改变、不能讲话、“沉默肺”就是危重', '第 10 版 p34');
    var P = K.person(g, 122, 92, 1.02, {}), LU = null, bub = S('g', null, g); S('rect', { x: 186, y: 66, width: 116, height: 54, rx: 14, fill: 'var(--pan2)', stroke: 'var(--mut)' }, bub); S('path', { d: 'M192,104L164,116L204,116Z', fill: 'var(--pan2)', stroke: 'none' }, bub); var bt = K.text(bub, 244, 99, '', { size: 14, bold: true, anchor: 'middle' });
    var lab = K.text(g, 122, 474, '', { size: 20, bold: true, anchor: 'middle' });
    // 哮鸣音响度
    var wv = S('path', { fill: 'none', stroke: C.blue, 'stroke-width': 2.4 }, g); K.text(g, 246, 400, '哮鸣音', { size: 13, bold: true, anchor: 'middle' });
    var gr = K.grid(g, { x: 320, y: 58, cols: [96, 124, 124, 126, 146], rh: 38, hh: 38, size: 13, head: ['', '轻度', '中度', '重度', '危重度'],
      rows: [['讲话', 2], ['活动', 3], ['呼吸/分', 4], ['心率/分', 5], ['哮鸣音', 6], ['PEF', 7], ['SaO₂', 8], ['PaCO₂ mmHg', 9], ['精神', 10]].map(function (r) { return [r[0]].concat(GR.map(function (x) { return x[r[1]]; })); }), hcolor: function (i) { return i ? GR[i - 1][1] : null; }, color: function (r, c, t) { return c === 4 && /不能|矛盾|减弱|嗜睡/.test(t) ? C.deep : c === 3 && /单字|>30|>120|<60|≤90|>45/.test(t) ? C.red : null; }, boldCell: function (r, c, t) { return c === 4 && /减弱|不能|嗜睡/.test(t) || c === 3 && /单字|>30|>120/.test(t); } });
    gr.rows.forEach(function (r, i) { q.show(r, 200 + i * 150); }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 400 + i * 700); });
    var e = K.card(g, 320, 452, 616, 0, null, '哮鸣音突然减弱或消失不是好转，是气道几乎不通气。PaCO₂ 从低回到“正常”也是危险信号', { color: C.acc, size: 14.5 }); q.show(e.g, 5200);
    var cur = -1;
    q.tick = function (t) { var k = Math.min(3, Math.floor(t / 2400)); if (t > 9600) k = 2 + Math.floor(t / 2400) % 2; if (k !== cur) { cur = k; lab.textContent = GR[k][0]; lab.style.fill = GR[k][1]; bt.textContent = ['“我有点喘…”', '“我…喘不…”', '“喘！”', '……'][k]; gr.hlCol(k + 1); P.eyes.forEach(function (e2) { e2.setAttribute('ry', k === 3 ? .8 : 3); }); } var a = [6, 13, 17, 1.5][k], d = '', x; for (x = 0; x <= 100; x += 2) d += (x ? 'L' : 'M') + (196 + x) + ',' + (366 + Math.sin(x / 3.2 + t / 90) * a * Math.sin(x / 100 * Math.PI)).toFixed(1); wv.setAttribute('d', d); wv.setAttribute('stroke', k === 3 ? C.deep : C.blue); };
  }

  /* ---------- 5 血气动态 ---------- */
  function dGas(g, q) {
    K.title(g, '哮喘发作时的 PaCO₂：先降，回到“正常”就危险了', '第 10 版 p33');
    var ch = K.chart(g, { x: 84, y: 92, w: 560, h: 300, x0: 0, x1: 10, y0: 20, y1: 80, grid: true, yticks: [[20, '20'], [35, '35'], [45, '45'], [60, '60'], [80, '80']], xticks: [[0, '起病'], [10, '数小时后']], ylabel: 'PaCO₂（mmHg）', bands: [{ from: 0, to: 4.4, label: '轻、中度：过度通气', color: C.blue }, { from: 4.4, to: 6.6, label: '重度：开始疲劳', color: C.amber }, { from: 6.6, to: 10, label: '危重：通气衰竭', color: C.red }], series: [{ pts: [[0, 40], [1, 34], [2.4, 29], [4, 30], [5.4, 38], [6.6, 47], [8, 60], [10, 74]], color: C.acc, width: 4 }] });
    S('rect', { x: 84, y: ch.Y(45), width: 560, height: ch.Y(35) - ch.Y(45), fill: C.green, 'fill-opacity': .14 }, ch.g); K.text(ch.g, 92, ch.Y(35) - 6, '正常范围 35～45', { size: 12.5, color: C.green, bold: true });
    var n1 = S('g', null, g); S('circle', { cx: ch.X(5.5), cy: ch.Y(39), r: 12, fill: 'none', stroke: C.red, 'stroke-width': 3 }, n1); K.text(n1, ch.X(5.5) + 12, ch.Y(39) + 36, '喘还没停，PaCO₂ 却“正常”了', { size: 14.5, bold: true, color: C.red, cls: 'halo' }); q.show(n1, 5200);
    var dot = S('circle', { r: 8, fill: C.blue, stroke: 'var(--pan)', 'stroke-width': 2 }, g), pts = [[0, 40], [1, 34], [2.4, 29], [4, 30], [5.4, 38], [6.6, 47], [8, 60], [10, 74]];
    function v(x) { for (var i = 1; i < pts.length; i++) if (x <= pts[i][0]) return pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * (x - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]); return 74; }
    var mo = M.monitor(g, 672, 60, 264, [['PaO₂', '', '#5fe08a'], ['PaCO₂', '', '#5fd0ff'], ['pH', '', '#ffd24d']]), nm = K.text(g, 804, 198, '', { size: 17, bold: true, anchor: 'middle' });
    var cs = [K.card(g, 672, 214, 264, 0, '呼吸性碱中毒', '过度通气，CO₂ 排得多', { color: C.blue, size: 13.5 }), K.card(g, 672, 290, 264, 0, '呼吸性酸中毒', '呼吸肌疲劳，CO₂ 排不出', { color: C.red, size: 13.5 }), K.card(g, 672, 366, 264, 0, '机械通气指征', ['呼吸肌疲劳', 'PaCO₂ ≥45 mmHg', '意识改变（需有创通气）'], { color: C.purple, size: 13.5, gap: 2 })]; cs.forEach(function (c, i) { q.show(c.g, 2600 + i * 2200); });
    var e = K.text(g, 84, 452, '这时要做的：加强支扩剂和静脉激素，准备机械通气；不能因为“数值正常了”就观察', { size: 14.5, bold: true, color: C.acc }); q.show(e, 8200);
    var e2 = K.text(g, 84, 480, 'pH <7.20 且合并代谢性酸中毒时，才适当补碱', { size: 13.5, cls: 't-mut' }); q.show(e2, 8800);
    q.tick = function (t) { var x = Sh.clamp((t - 500) / 6500 * 10, 0, 10), p = v(x); ch.to(x, false); dot.setAttribute('cx', ch.X(x)); dot.setAttribute('cy', ch.Y(p)); var o = 88 - x * 4.4, h = 7.4 - (p - 40) * .008; mo.vals[0].textContent = o.toFixed(0); mo.vals[0].setAttribute('fill', o < 60 ? '#ff6a5c' : '#5fe08a'); mo.vals[1].textContent = p.toFixed(0); mo.vals[2].textContent = h.toFixed(2); nm.textContent = h > 7.45 ? '呼吸性碱中毒' : h < 7.35 ? '呼吸性酸中毒' : x > 4 ? '假“正常”：警惕' : '大致正常'; nm.style.fill = h > 7.45 ? C.blue : h < 7.35 || x > 4 ? C.red : C.green; };
  }

  /* ---------- 6 药物 ---------- */
  function dDrug(g, q) {
    K.title(g, '两类药、三条铁律', '第 10 版 p35–37');
    var a = S('g', null, g); S('rect', { x: 24, y: 54, width: 452, height: 226, rx: 14, fill: K.mix(C.blue, 6), stroke: K.mix(C.blue, 50) }, a); K.text(a, 44, 84, '缓解性药物：按需用，马上舒张支气管', { size: 16, bold: true, color: C.blue }); q.show(a, 200);
    [['SABA', '沙丁胺醇、特布他林', '急性发作首选，吸入给药'], ['SAMA', '异丙托溴铵', '多与 SABA 联合雾化'], ['ICS + 福莫特罗', '布地奈德/福莫特罗', '福莫特罗起效快，可按需用'], ['短效茶碱、全身激素', '氨茶碱；甲泼尼龙', '中重度发作']].forEach(function (r, i) { var y = 116 + i * 40, G = S('g', null, g); K.text(G, 44, y, r[0], { size: 15, bold: true, color: C.blue }); K.text(G, 196, y, r[1], { size: 14 }); K.text(G, 196, y + 18, r[2], { size: 12.5, cls: 't-mut' }); q.show(G, 500 + i * 450); });
    var b = S('g', null, g); S('rect', { x: 484, y: 54, width: 452, height: 226, rx: 14, fill: K.mix(C.green, 6), stroke: K.mix(C.green, 50) }, b); K.text(b, 504, 84, '控制性药物：每天用，压住气道炎症', { size: 16, bold: true, color: C.green }); q.show(b, 2400);
    [['ICS', '布地奈德、氟替卡松、倍氯米松', '长期治疗首选；用后漱口防念珠菌'], ['ICS + LABA', '最常用的联合', 'LABA：福莫特罗、沙美特罗'], ['白三烯调节剂', '孟鲁司特', '阿司匹林哮喘、运动性哮喘、伴鼻炎'], ['其他', '缓释茶碱、LAMA、生物制剂', '第 4～5 级加用']].forEach(function (r, i) { var y = 116 + i * 40, G = S('g', null, g); K.text(G, 504, y, r[0], { size: 15, bold: true, color: C.green }); K.text(G, 634, y, r[1], { size: 14 }); K.text(G, 634, y + 18, r[2], { size: 12.5, cls: 't-mut' }); q.show(G, 2700 + i * 450); });
    [['LABA 不能单独用', '必须和 ICS 联合', C.red], ['SABA 不建议单用', '开缓解药时要同时有 ICS', C.orange], ['β 受体拮抗剂禁用', '普萘洛尔会诱发支气管痉挛', C.purple]].forEach(function (r, i) { var x = 24 + i * 306, G = S('g', null, g); S('rect', { x: x, y: 296, width: 300, height: 74, rx: 12, fill: K.mix(r[2], 12), stroke: r[2], 'stroke-width': 1.8 }, G); S('circle', { cx: x + 34, cy: 333, r: 17, fill: 'none', stroke: r[2], 'stroke-width': 3.4 }, G); S('path', { d: 'M' + (x + 22) + ',345L' + (x + 46) + ',321', stroke: r[2], 'stroke-width': 3.4 }, G); K.text(G, x + 62, 326, r[0], { size: 16, bold: true, color: r[2] }); K.text(G, x + 62, 350, r[1], { size: 13.5 }); q.show(G, 4800 + i * 700); });
    // 茶碱治疗窗
    var X = 180, W = 420, sx = function (v) { return X + v / 30 * W; }, Z = S('g', null, g); K.text(Z, 24, 418, '茶碱血药浓度', { size: 15, bold: true }); [[0, 6, C.mut, '无效'], [6, 15, C.green, '6～15 mg/L 安全有效'], [15, 30, C.red, '不良反应增多']].forEach(function (z) { S('rect', { x: sx(z[0]), y: 396, width: sx(z[1]) - sx(z[0]), height: 34, fill: z[2], 'fill-opacity': .26, stroke: z[2] }, Z); K.text(Z, (sx(z[0]) + sx(z[1])) / 2, 418, z[3], { size: z[1] - z[0] < 8 ? 13 : 12.5, bold: true, anchor: 'middle', color: z[2] }); }); K.para(Z, 622, 408, '合用西咪替丁、喹诺酮类、大环内酯类时排泄变慢，要减量', { size: 13.5, width: 310 }); q.show(Z, 7000);
    var e = K.card(g, 24, 446, 912, 0, null, '错题本 0005、0006：白三烯调节剂尤其适用于阿司匹林哮喘；LABA 必须与 ICS 联用。激素是控制哮喘最有效的药物', { color: C.amber, size: 14.5 }); q.show(e.g, 8400);
  }

  /* ---------- 7 阶梯治疗 ---------- */
  function dStep(g, q) {
    K.title(g, '五级阶梯：低剂量 ICS + 福莫特罗贯穿始终', '第 10 版 p38 表 2-4-3');
    var ST = [['1 级', '按需低剂量\nICS+福莫特罗', C.green], ['2 级', '按需低剂量\nICS+福莫特罗', C.teal], ['3 级', '低剂量 ICS+\n福莫特罗维持', C.blue], ['4 级', '中剂量 ICS+\n福莫特罗维持', C.amber], ['5 级', '加 LAMA，评估表型\n高剂量 ICS+福莫特罗\n± 生物制剂', C.red]];
    ST.forEach(function (s, i) { var h = 84 + i * 40, x = 24 + i * 132, y = 392 - h, G = S('g', null, g); S('rect', { x: x, y: y, width: 126, height: h, rx: 10, fill: K.mix(s[2], 14), stroke: K.mix(s[2], 65), 'stroke-width': 1.6 }, G); K.text(G, x + 63, y + 26, s[0], { size: 19, bold: true, anchor: 'middle', color: s[2] }); s[1].split('\n').forEach(function (l, j) { K.text(G, x + 63, y + 50 + j * 18, l, { size: 13, bold: j < 2, anchor: 'middle' }); }); q.show(G, 300 + i * 800); });
    var P = S('g', null, g); window.Atlas.person(S('g', { transform: 'translate(0,-33) scale(.16)' }, P), { lod: 1, shirt: '#c9786c' });
    var mv = K.text(g, 60, 84, '', { size: 16, bold: true });
    var r1 = K.card(g, 700, 56, 236, 0, '过去 4 周评一评', ['白天症状 >2 次/周', '夜间因哮喘憋醒', '缓解药 >2 次/周', '活动受限'], { color: C.purple, size: 14, gap: 4 }); q.show(r1.g, 4600);
    var lv = [['0 项', '良好控制', C.green], ['1～2 项', '部分控制', C.amber], ['3～4 项', '未控制', C.red]]; lv.forEach(function (l, i) { var G = S('g', null, g), y = 212 + i * 42; S('rect', { x: 700, y: y, width: 236, height: 36, rx: 10, fill: K.mix(l[2], 12), stroke: K.mix(l[2], 55) }, G); K.text(G, 716, y + 23, l[0], { size: 14.5, bold: true }); K.text(G, 920, y + 23, l[1], { size: 15, bold: true, anchor: 'end', color: l[2] }); q.show(G, 5400 + i * 400); });
    var c1 = K.card(g, 24, 408, 448, 0, '升级', '本级方案控制不住就升级，直到控制；先检查吸入技术、依从性和变应原接触', { color: C.red, size: 14 }), c2 = K.card(g, 488, 408, 448, 0, '降级', '症状控制且肺功能稳定 ≥3 个月，可考虑降级；通常先减激素用量，再减次数，最后减合用药', { color: C.green, size: 14 }); K.equalize([c1, c2]); q.show(c1.g, 6800); q.show(c2.g, 7600);
    var e = K.text(g, 480, 516, '缓解药首选：按需低剂量 ICS+福莫特罗；任何级别都不推荐仅用 SABA', { size: 14.5, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 8600);
    q.tick = function (t) { var u = ((t - 1000) % 9000) / 9000, s = t < 1000 ? 0 : u < .55 ? u / .55 * 4 : u < .7 ? 4 : 4 - (u - .7) / .3 * 2, i = Math.min(4, Math.floor(s)), f = s - i, y = 392 - (84 + i * 40) - 22 - (i < 4 ? 40 * Math.max(0, (f - .75) / .25) : 0), x = 24 + 63 + s * 132; P.setAttribute('transform', 'translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ')'); mv.textContent = u < .7 ? '没控制住：升级 ↑' : '控制满 3 个月：降级 ↓'; mv.style.fill = u < .7 ? C.red : C.green; };
  }

  /* ---------- 8 急性发作处理 ---------- */
  function dAttack(g, q) {
    K.title(g, '急性发作处理：SABA 起步，重的早用静脉激素', '第 10 版 p37');
    var COLS = [['轻度', C.green, ['吸入 SABA：第 1 小时每 20 分钟 1～2 喷', '之后每 3～4 小时 1～2 喷', '同时把 ICS 剂量至少加倍，或增加布地奈德/福莫特罗 1～2 吸（每天 ≤8 吸）']], ['中度', C.amber, ['雾化 SABA，第 1 小时可持续雾化', '联合雾化 SAMA 和激素混悬液', '可加静脉茶碱；效果不好尽早口服激素', '吸氧']], ['重度、危重度', C.red, ['持续雾化 SABA + SAMA + 激素混悬液', '尽早静脉激素：甲泼尼龙 80～160 mg/d 或氢化可的松 100～400 mg/d', '静脉茶碱、吸氧，维持水电解质平衡', '恶化 → 机械通气']]];
    var cs = COLS.map(function (c, i) { var k = K.card(g, 24 + i * 306, 58, 300, 0, c[0], c[2], { color: c[1], size: 14, tsize: 18, gap: 6 }); q.show(k.g, 300 + i * 1500); return k; }), b = K.equalize(cs);
    var lad = K.card(g, 24, b + 14, 454, 0, '机械通气指征', ['呼吸肌疲劳', 'PaCO₂ ≥45 mmHg', '意识改变（需要有创通气）'], { color: C.purple, size: 14, gap: 3 }), nt = K.card(g, 488, b + 14, 448, 0, '分不清是心源性还是支气管哮喘时', ['可先雾化 β₂ 激动剂，或静脉用氨茶碱', '忌用肾上腺素和吗啡'], { color: C.red, size: 14, gap: 3 }); K.equalize([lad, nt]); q.show(lad.g, 5200); q.show(nt.g, 6200);
    var y = lad.bottom + 14, gr = K.grid(g, { x: 24, y: y, cols: [132, 260, 260, 260], rh: 30, hh: 30, size: 13, head: ['', '支气管哮喘', '急性左心衰（心源性哮喘）', '慢阻肺急性加重'], rows: [['病史', '年轻，过敏史', '高血压、冠心病、瓣膜病', '中老年，长期吸烟'], ['痰和体征', '白黏痰，弥漫哮鸣音', '粉红泡沫痰，双肺湿啰音、奔马律', '脓痰，桶状胸，呼气延长']] }); q.show(gr.g, 7400);
  }

  var tb = M.tb, ul = M.ul, tip = M.tip, warn = M.warn;
  var HTML = {
    mech: '<h2>气道炎症与靶向治疗</h2>' + ul(['变应原 → 上皮释放 <b>TSLP、IL-33、IL-25</b> → 激活 Th2 和 ILC2', 'IL-4、IL-13 → B 细胞产生 <b>IgE</b> → 结合肥大细胞，再次接触变应原时脱颗粒', 'IL-5 → 招募并活化<b>嗜酸性粒细胞</b>', 'Th17 与中性粒细胞为主的激素抵抗型、重度哮喘有关']) + warn('错题本 0008', '抗 IgE 单抗 = <b>奥马珠单抗</b>，用于血清 IgE 升高的重度哮喘'),
    air: '<h2>气道高反应性与典型表现</h2>' + ul(['<b>气道高反应性是哮喘的基本特征</b>，但不是哮喘独有', '发作性伴哮鸣音的呼气性呼吸困难，<b>夜间及凌晨</b>发作或加重', '咳嗽变异性、胸闷变异性哮喘没有喘息，诊断仍要有可变气流受限的证据']),
    dx: '<h2>诊断标准</h2>' + ul(['典型症状体征 + 下列任一项 + 排除其他病', '① 舒张试验阳性：FEV₁ 增加 ≥12% 且 ≥200 ml', '② 激发试验阳性：FEV₁ 下降 ≥20%', '③ 平均每日 PEF 昼夜变异率 >10%，或周变异率 >20%']) + tip('怎么选检查', '发作期或 FEV₁ 低：做舒张试验。缓解期肺功能正常：做激发试验'),
    grade: '<h2>急性发作严重程度</h2>' + ul(['重度：单字讲话、端坐呼吸、呼吸 >30 次/分、心率 >120 次/分、PEF <60%、SaO₂ ≤90%、PaCO₂ >45 mmHg', '<b>危重度</b>：不能讲话、嗜睡或意识模糊、胸腹矛盾运动、哮鸣音减弱甚至消失']) + warn('错题本 0007', '重度的人意识清楚、能说单字；出现<b>意识模糊、不能讲话、哮鸣音减弱</b>就是危重度'),
    gas: '<h2>血气的动态变化</h2>' + ul(['轻中度：过度通气 → PaCO₂ 下降、pH 升高 = 呼吸性碱中毒', '恶化：PaCO₂ 回升到正常甚至升高 = 严重气道阻塞、呼吸肌疲劳', '晚期：缺氧 + CO₂ 潴留 = 呼吸性酸中毒']) + warn('A2 题眼', '喘息没缓解，PaCO₂ 却在正常范围，选“病情加重”'),
    drug: '<h2>药物分类与禁忌</h2>' + tb(['缓解性', '控制性'], [['SABA、SAMA', 'ICS（首选）'], ['ICS+福莫特罗', 'ICS+LABA、ICS+LABA+LAMA'], ['短效茶碱', '白三烯调节剂、缓释茶碱'], ['全身用激素', '抗 IgE、IL-5/5R、IL-4R、TSLP 单抗']]) + ul(['<b>LABA 不能单独使用</b>；SABA 不建议单用', 'ICS 局部不良反应：口咽念珠菌感染、声音嘶哑，用后漱口', 'SABA 不良反应：心悸、骨骼肌震颤、低钾血症', '茶碱安全有效浓度 6～15 mg/L']),
    step: '<h2>长期阶梯治疗</h2>' + ul(['1、2 级：按需低剂量 ICS+福莫特罗；3 级：低剂量维持；4 级：中剂量维持；5 级：加 LAMA、高剂量、生物制剂', '评估过去 4 周的 4 个问题：0 项良好控制，1～2 项部分控制，3～4 项未控制', '控制并稳定 <b>≥3 个月</b>可考虑降级']),
    attack: '<h2>急性发作的处理</h2>' + ul(['轻度：吸入 SABA，第 1 小时每 20 分钟一次', '中度：雾化 SABA + SAMA + 激素混悬液，必要时口服激素、静脉茶碱', '重度及危重度：以上全部 + <b>尽早静脉激素</b>；无改善或恶化时机械通气']) + warn('心源性哮喘', '难以鉴别时可用氨茶碱或雾化 β₂ 激动剂，<b>忌用肾上腺素和吗啡</b>')
  };
  var CTRL = M.calc({ title: '哮喘控制水平：过去 4 周有哪些？', note: '第 10 版表 2-4-1', fields: [{ k: 'a', label: '白天症状 >2 次/周', t: 'chk', v: true }, { k: 'b', label: '夜间憋醒', t: 'chk', v: false }, { k: 'c', label: '缓解药 >2 次/周', t: 'chk', v: false }, { k: 'd', label: '活动受限', t: 'chk', v: false }], run: function (v) { var n = [v.a, v.b, v.c, v.d].filter(Boolean).length; return '有 ' + n + ' 项 → <b>' + (n === 0 ? '良好控制' : n < 3 ? '部分控制' : '未控制') + '</b>' + (n === 0 ? '；稳定满 3 个月可考虑降级' : '；先查吸入技术和依从性，再考虑升级'); } });
  var QUIZ = [
    { id: 'air', q: '支气管哮喘的基本特征是', o: ['不可逆气流受限', '气道高反应性', '肺泡壁破坏', '黏液纤毛清除障碍', '肺血管收缩'], a: 1, why: '气道高反应性是哮喘的基本特征，可用激发试验检测' },
    { id: 'dx', q: '女，22 岁，反复夜间干咳 3 个月，无喘息，肺部无哮鸣音，胸片正常，抗生素无效。为明确诊断首选', o: ['胸部 CT', '支气管激发试验', '痰培养', '血清总 IgE', '支气管镜'], a: 1, why: '考虑咳嗽变异性哮喘；肺功能基本正常时做激发试验' },
    { id: 'dx', q: '不能作为哮喘可变气流受限客观依据的是', o: ['舒张试验阳性', '激发试验阳性', '平均每日 PEF 昼夜变异率 15%', '血清总 IgE 升高', 'PEF 周变异率 25%'], a: 3, why: '血清总 IgE 对诊断价值不大' },
    { id: 'grade', q: '哮喘急性发作，嗜睡、不能讲话、胸腹矛盾运动，双肺哮鸣音减弱。严重程度为', o: ['轻度', '中度', '重度', '危重度'], a: 3, why: '意识改变 + 沉默肺 = 危重度' },
    { id: 'grade', q: '哮喘急性发作重度的表现，不包括', o: ['只能说单字', '呼吸 >30 次/分', '心率 >120 次/分', '意识模糊', 'SaO₂ ≤90%'], a: 3, why: '意识模糊属危重度' },
    { id: 'gas', q: '哮喘持续发作 1 天，气促加重，血气由 PaCO₂ 30 mmHg 变为 42 mmHg。提示', o: ['病情好转', '通气过度', '病情加重，呼吸肌疲劳', '合并代谢性碱中毒', '可停用激素'], a: 2, why: '症状未缓解而 PaCO₂ 回升到“正常”，是危险信号' },
    { id: 'drug', q: '关于长效 β₂ 受体激动剂治疗哮喘，正确的是', o: ['可单独长期使用', '必须与 ICS 联合使用', '只能口服', '仅用于急性发作', '与 ICS 合用增加死亡风险'], a: 1, why: 'LABA 不能单独用于哮喘（错题本 0006）' },
    { id: 'drug', q: '阿司匹林诱发的哮喘，尤其适合选用的控制药是', o: ['沙丁胺醇', '孟鲁司特', '氨茶碱', '异丙托溴铵', '色甘酸钠'], a: 1, why: '白三烯调节剂适用于阿司匹林哮喘、运动性哮喘和伴过敏性鼻炎者（错题本 0005）' },
    { id: 'drug', q: '目前控制哮喘气道炎症最有效的药物是', o: ['吸入型糖皮质激素', 'LABA', '白三烯调节剂', '茶碱', '抗胆碱药'], a: 0, why: '激素最有效，吸入给药是长期治疗首选' },
    { id: 'drug', q: '哮喘病人口服茶碱，加用下列哪种药时应减少茶碱用量', o: ['青霉素', '红霉素', '利福平', '苯妥英钠', '沙丁胺醇'], a: 1, why: '大环内酯类、喹诺酮类、西咪替丁减慢茶碱排泄' },
    { id: 'mech', q: '重度哮喘，高剂量 ICS+LABA 仍控制不佳，血清 IgE 显著升高，可加用', o: ['沙丁胺醇', '奥马珠单抗', '美泊利单抗', '罗氟司特', '阿奇霉素'], a: 1, why: '奥马珠单抗是抗 IgE 单抗' },
    { id: 'step', q: '第 10 版推荐的哮喘第 1～2 级首选方案是', o: ['按需 SABA', '每日 LABA', '按需低剂量 ICS+福莫特罗', '每日口服泼尼松', '每日缓释茶碱'], a: 2, why: '不再推荐仅用 SABA' },
    { id: 'step', q: '哮喘症状控制且肺功能稳定多久后可考虑降级治疗', o: ['2 周', '1 个月', '3 个月', '6 个月', '1 年'], a: 2, why: '稳定 3 个月以上可考虑降级' },
    { id: 'attack', q: '突发呼吸困难伴哮鸣音，一时分不清支气管哮喘和心源性哮喘，可先用', o: ['吗啡', '肾上腺素', '氨茶碱', '普萘洛尔', '毛花苷丙'], a: 2, why: '忌用肾上腺素和吗啡，可用氨茶碱或雾化 β₂ 激动剂' }
  ];
  K.page({
    title: '支气管哮喘图解', sub: '2 型炎症与生物制剂靶点、气道高反应性、诊断三选一、急性发作四级与“沉默肺”、血气动态、药物铁律、五级阶梯和急性发作处理',
    items: [
      { id: 'mech', name: '2 型炎症与生物制剂靶点', short: '机制与靶点', group: '认识', cap: '变应原 → Th2/ILC2 → IgE、嗜酸性粒细胞 → 支气管痉挛', tourMs: 13500, draw: dMech, html: HTML.mech },
      { id: 'air', name: '气道高反应性与典型表现', short: '高反应性', group: '认识', cap: '同样的刺激，哮喘气道收缩得更早、更强', tourMs: 12000, draw: dAir, html: HTML.air },
      { id: 'dx', name: '诊断：可变气流受限三选一', short: '诊断', group: '诊断', cap: '舒张试验、激发试验、PEF 变异率，任一项阳性', tourMs: 12500, draw: dDx, html: HTML.dx },
      { id: 'grade', name: '急性发作四级', short: '发作分级', group: '诊断', cap: '意识改变 + 不能讲话 + 沉默肺 = 危重度', tourMs: 12500, draw: dGrade, html: HTML.grade },
      { id: 'gas', name: '血气动态：假“正常”最危险', short: '血气', group: '诊断', cap: 'PaCO₂ 由低变正常，是呼吸肌疲劳的信号', tourMs: 12500, draw: dGas, html: HTML.gas },
      { id: 'drug', name: '药物分类与三条铁律', short: '药物', group: '治疗', cap: 'LABA 不单用，SABA 不单用，普萘洛尔禁用', tourMs: 12500, draw: dDrug, html: HTML.drug },
      { id: 'step', name: '长期阶梯治疗', short: '阶梯治疗', group: '治疗', cap: '控制不住就升级，稳定满 3 个月再降级', tourMs: 13000, draw: dStep, html: HTML.step, widget: CTRL },
      { id: 'attack', name: '急性发作的处理', short: '急性发作', group: '治疗', cap: 'SABA + SAMA + 激素，危重者机械通气', tourMs: 12000, draw: dAttack, html: HTML.attack }
    ],
    tableName: '鉴别表',
    table: '<h2>三种“喘”的鉴别</h2>' + tb(['', '支气管哮喘', '心源性哮喘', '慢阻肺'], [['人群', '儿童、青少年起病，过敏史', '中老年，高血压、冠心病、瓣膜病', '中老年，长期吸烟'], ['发作', '夜间凌晨，可自行缓解', '夜间阵发，坐起可减轻', '长年喘息，有加重期'], ['痰', '白黏痰', '粉红色泡沫痰', '白痰，感染时脓痰'], ['肺部', '弥漫哮鸣音，呼气延长', '双肺底湿啰音 + 哮鸣音', '呼吸音减弱、湿啰音'], ['心脏', '正常', '左心大、奔马律', '可有肺心病'], ['检查', '舒张或激发试验', 'BNP、超声、胸片肺淤血', '支扩剂后 FEV₁/FVC <70%'], ['急救', 'SABA、激素', '利尿、扩血管、吗啡', '控制性氧疗、SABA+SAMA']]),
    quiz: QUIZ
  });
})();
