/* 急性中毒与解毒剂图解：按人卫《内科学》第 10 版第九篇第一至三章（p879–925）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, M = window.Med, C = K.C;
  function panel(g, x, y, w, h, c) { return S('rect', { x: x, y: y, width: w, height: h, rx: 14, class: c ? null : 'pc', fill: c ? K.mix(c, 7) : undefined, stroke: c ? K.mix(c, 50) : undefined }, g); }
  function eye(G, cx, cy, r, sc) { S('path', { d: 'M' + (cx - 30 * sc) + ',' + cy + 'C' + (cx - 14 * sc) + ',' + (cy - 20 * sc) + ' ' + (cx + 14 * sc) + ',' + (cy - 20 * sc) + ' ' + (cx + 30 * sc) + ',' + cy + 'C' + (cx + 14 * sc) + ',' + (cy + 20 * sc) + ' ' + (cx - 14 * sc) + ',' + (cy + 20 * sc) + ' ' + (cx - 30 * sc) + ',' + cy + 'Z', fill: '#fff', stroke: 'var(--skin-edge)', 'stroke-width': 1.6 }, G); S('circle', { cx: cx, cy: cy, r: 13 * sc, fill: '#7a5a3c' }, G); S('circle', { cx: cx, cy: cy, r: r * sc, fill: '#0b0b0b' }, G); }

  /* ---------- 1 线索 ---------- */
  function dClue(g, q) {
    K.title(g, '看颜色、看瞳孔、闻气味，先猜出是什么', '第 10 版 p880–881');
    var A = S('g', null, g); panel(A, 24, 54, 298, 248); K.text(A, 40, 80, '皮肤、嘴唇颜色', { size: 16, bold: true, color: C.red }); [['#d2203c', '樱桃红', '一氧化碳'], ['#4b5f9e', '发绀，吸氧不好转', '亚硝酸盐、苯胺'], ['#d9a92c', '黄疸', '毒蕈、鱼胆、四氯化碳'], ['#d9806c', '潮红、干燥', '阿托品、曼陀罗']].forEach(function (r, i) { var y = 96 + i * 50; S('path', { d: 'M44,' + (y + 20) + 'q14,-16 24,-6q10,-10 24,6q-10,16 -24,16q-14,0 -24,-16Z', fill: r[0], stroke: 'rgba(0,0,0,.35)' }, A); K.text(A, 106, y + 18, r[1], { size: 15, bold: true }); K.text(A, 106, y + 37, r[2], { size: 13.5, cls: 't-mut' }); }); q.show(A, 100);
    var B = S('g', null, g); panel(B, 332, 54, 298, 248); K.text(B, 348, 80, '瞳孔', { size: 16, bold: true, color: C.blue }); [[2.4, '针尖大', '有机磷、氨基甲酸酯、吗啡、毒蕈'], [11, '散大', '阿托品、曼陀罗、酒精昏迷'], [6, '大小差不多，但看不清', '甲醇：视神经炎']].forEach(function (r, i) { var y = 122 + i * 64; eye(B, 382, y, r[0], 1); K.text(B, 426, y - 4, r[1], { size: 15.5, bold: true }); K.para(B, 426, y + 16, r[2], { size: 13, width: 196 }); }); q.show(B, 1700);
    var D = S('g', null, g); panel(D, 640, 54, 296, 248); K.text(D, 656, 80, '呼出的气味', { size: 16, bold: true, color: C.green }); [['蒜味', '有机磷、黄磷、砷'], ['苦杏仁味', '氰化物'], ['酒味', '乙醇'], ['梨味', '水合氯醛'], ['鱼腥味', '锌、磷化铝'], ['鞋油味', '硝基苯']].forEach(function (r, i) { var y = 108 + i * 31; S('path', { d: 'M660,' + (y + 2) + 'q5,-8 0,-16m7,16q5,-8 0,-16', stroke: C.green, 'stroke-width': 2.2, fill: 'none' }, D); K.text(D, 684, y, r[0], { size: 15, bold: true }); K.text(D, 774, y, r[1], { size: 13.5 }); }); q.show(D, 3300);
    var gr = K.grid(g, { x: 24, y: 314, cols: [168, 744], rh: 30, hh: 30, size: 14, head: ['还可以看', '想到'], rows: [['呼吸慢', '吗啡、镇静催眠药、酒精'], ['肌颤', '有机磷、氨基甲酸酯'], ['惊厥', '毒鼠强、氟乙酰胺、异烟肼、窒息性毒物'], ['出血不止', '抗凝血类灭鼠药：溴敌隆、溴鼠隆、敌鼠钠'], ['嘴里灼伤溃烂', '强酸、强碱、百草枯']], color: function (r, c) { return c === 0 ? C.orange : null; } }); gr.rows.forEach(function (r, i) { q.show(r, 5000 + i * 500); }); q.show(gr.cols[1], 4900);
    q.show(K.text(g, 480, 518, '原因不明的昏迷：先测血糖，给葡萄糖、维生素 B₁、纳洛酮', { size: 15.5, bold: true, anchor: 'middle', color: C.acc }), 8000);
  }

  /* ---------- 2 清除 ---------- */
  function dRm(g, q) {
    K.title(g, '清除毒物：没吸收的洗出来，吸收了的滤出来', '第 10 版 p884–887');
    var F = [['终止接触', '离开现场，脱衣清洗', C.blue], ['救命', '气道、呼吸、循环', C.red], ['清除未吸收', '洗胃、活性炭、导泻、灌肠', C.orange], ['解毒药', '有的赶紧用', C.green], ['排出已吸收', '利尿、血液净化', C.purple]]; F.forEach(function (f, i) { var x = 24 + i * 185, b = S('g', null, g); S('rect', { x: x, y: 54, width: 172, height: 68, rx: 12, fill: K.mix(f[2], 10), stroke: f[2], 'stroke-width': 1.7 }, b); K.text(b, x + 86, 82, f[0], { size: 16.5, bold: true, anchor: 'middle', color: f[2] }); K.text(b, x + 86, 106, f[1], { size: 12.5, anchor: 'middle' }); q.show(b, 200 + i * 500); if (i < 4) q.show(K.arrow(g, x + 174, 88, x + 183, 88, { color: C.mut }), 400 + i * 500); });
    var a = K.card(g, 24, 134, 298, 0, '洗胃：能洗', ['口服 1 小时内', '吸收慢或胃不动的：4～6 小时', '没有特效解毒药的重度中毒：超过 6 小时也可'], { color: C.green, size: 14, tsize: 16, gap: 5 }), b = K.card(g, 330, 134, 298, 0, '洗胃：不能洗', ['强酸、强碱等强腐蚀性毒物 → 改喝牛奶、蛋清', '食管静脉曲张', '惊厥、昏迷（气道没保护）'], { color: C.red, size: 14, tsize: 16, gap: 5 }), c = K.card(g, 636, 134, 300, 0, '活性炭吸不住的', ['乙醇、强酸、强碱', '钾、铁、锂、碘、氰化物', '活性炭也要在 1 小时内用'], { color: C.mut, size: 14, tsize: 16, gap: 5 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 2800 + i * 800); });
    var y = a.bottom + 12, D = [['血液透析', '小分子、水溶性、不和蛋白结合', ['甲醇、乙二醇', '水杨酸、茶碱', '锂', '苯巴比妥（危重）'], C.blue], ['血液灌流', '脂溶性、和蛋白结合', ['百草枯（首选）', '巴比妥类', '镇静催眠药', '有机磷'], C.orange], ['血浆置换', '大分子、生物毒', ['蛇毒、毒蕈', '砷化氢等溶血毒物'], C.purple]]; D.forEach(function (d, i) { var x = 24 + i * 306, w = i === 2 ? 300 : 298, G = S('g', null, g); panel(G, x, y, w, 188, d[3]); K.text(G, x + 14, y + 28, d[0], { size: 17, bold: true, color: d[3] }); K.text(G, x + 14, y + 50, d[1], { size: 13, cls: 't-mut' }); var gx = x + w - 92; S('rect', { x: gx, y: y + 64, width: 76, height: 104, rx: 12, fill: 'var(--pan2)', stroke: d[3], 'stroke-width': 2 }, G); if (i === 0) { S('path', { d: 'M' + (gx + 38) + ',' + (y + 68) + 'V' + (y + 164), stroke: d[3], 'stroke-width': 3, 'stroke-dasharray': '5 5' }, G); } if (i === 1) for (var k = 0; k < 14; k++) S('circle', { cx: gx + 14 + (k % 4) * 16, cy: y + 78 + Math.floor(k / 4) * 24, r: 7, fill: '#2b2b2b', stroke: '#777' }, G); if (i === 2) { S('rect', { x: gx + 4, y: y + 68, width: 68, height: 48, rx: 8, fill: '#e8c98a' }, G); S('rect', { x: gx + 4, y: y + 118, width: 68, height: 46, rx: 8, fill: '#a81d30' }, G); } d[2].forEach(function (t, j) { K.text(G, x + 14, y + 82 + j * 26, '• ' + t, { size: 14.5, bold: j === 0 }); }); q.show(G, 5400 + i * 1000); });
    q.show(K.text(g, 480, y + 212, '碱化尿液：苯巴比妥、水杨酸；酸化尿液：苯丙胺、士的宁', { size: 15, bold: true, anchor: 'middle', color: C.acc }), 8600);
  }

  /* ---------- 3 解毒剂 ---------- */
  var PAIR = [['有机磷', '阿托品 + 氯解磷定', C.red], ['氨基甲酸酯', '只用阿托品，不用复活药', C.orange], ['吗啡、海洛因', '纳洛酮', C.purple], ['苯二氮䓬（地西泮）', '氟马西尼', C.blue], ['亚硝酸盐、苯胺', '小剂量亚甲蓝 1～2 mg/kg', 'var(--stt)'], ['氰化物', '亚硝酸盐 + 硫代硫酸钠', C.teal], ['一氧化碳', '高压氧', C.deep], ['甲醇、乙二醇', '甲吡唑或乙醇', C.green], ['氟乙酰胺', '乙酰胺（解氟灵）', C.amber], ['抗凝血灭鼠药', '维生素 K₁', C.red], ['铅', '依地酸钙钠', C.mut], ['砷、汞', '二巯丙磺钠、二巯丙醇', C.orange], ['对乙酰氨基酚', 'N-乙酰半胱氨酸', C.green], ['β 受体拮抗剂、CCB', '高血糖素', C.blue]];
  function dAnti(g, q) {
    K.title(g, '解毒剂一对一：B 型题直接连线', '第 10 版 p887–888、p893–900');
    var hs = []; PAIR.forEach(function (p, i) { var col = i % 2, row = Math.floor(i / 2), x = 24 + col * 460, y = 54 + row * 57, G = S('g', null, g), r = S('rect', { x: x, y: y, width: 452, height: 50, rx: 11, fill: K.mix(p[2], 8), stroke: K.mix(p[2], 50), 'stroke-width': 1.5 }, G); S('path', { d: 'M' + (x + 184) + ',' + (y + 25) + 'h22', stroke: p[2], 'stroke-width': 3, 'stroke-linecap': 'round' }, G); S('path', { d: 'M' + (x + 208) + ',' + (y + 25) + 'l-9,-6v12Z', fill: p[2] }, G); K.text(G, x + 174, y + 31, p[0], { size: p[0].length > 9 ? 14 : 16, bold: true, anchor: 'end' }); var t = K.text(G, x + 220, y + 31, p[1], { size: 15.5, bold: true, color: p[2] === C.mut ? undefined : p[2] }); q.show(t, 1200 + i * 480); q.show(G, 100 + i * 100); hs.push([r, p[2]]); });
    var a = K.card(g, 24, 458, 450, 0, null, '没有特效解毒药：百草枯、巴比妥类、毒鼠强、吩噻嗪类', { color: C.deep, size: 14.5 }), b = K.card(g, 484, 458, 452, 0, null, '2026-07 考过配对；亚甲蓝大剂量反而会造成高铁血红蛋白', { color: C.acc, size: 14.5 }); K.equalize([a, b]); q.show(a.g, 8200); q.show(b.g, 9000);
    q.tick = function (t) { var k = t < 9600 ? -1 : Math.floor((t - 9600) / 700) % PAIR.length; hs.forEach(function (h, i) { h[0].setAttribute('stroke-width', i === k ? 4 : 1.5); }); };
  }

  /* ---------- 4 百草枯 ---------- */
  function dPq(g, q) {
    K.title(g, '百草枯：肺一天天变硬；别急着给高浓度氧', '第 10 版 p894–896');
    var A = S('g', null, g); panel(A, 24, 54, 298, 246); var L = M.lungs(A, 173, 176, .86, {}), fb = S('g', null, L.over || A), R = M.rnd(12), ln = []; for (var i = 0; i < 54; i++) { var side = i % 2 ? 1 : -1, x = side * (26 + R() * 48), y = -40 + R() * 108; ln.push(S('path', { d: 'M' + x.toFixed(1) + ',' + y.toFixed(1) + 'q' + (R() * 16 - 8).toFixed(1) + ',' + (R() * 16 - 8).toFixed(1) + ' ' + (R() * 24 - 12).toFixed(1) + ',' + (R() * 24 - 12).toFixed(1), stroke: '#e9e2cf', 'stroke-width': 2.2, fill: 'none', opacity: 0 }, fb)); } var dl = K.text(A, 173, 290, '', { size: 14.5, bold: true, anchor: 'middle', color: C.red, cls: 'halo' }); q.show(A, 100);
    var TL = S('g', null, g); panel(TL, 332, 54, 604, 118); K.text(TL, 348, 78, '一步步变坏', { size: 15.5, bold: true, color: C.red }); S('path', { d: 'M366,118H910', stroke: 'var(--mut)', 'stroke-width': 3 }, TL); [[366, '当天', '口腔、食管灼伤'], [502, '1～4 天', '肝、肾损伤'], [638, '5～9 天', '肺纤维化出现'], [774, '2～3 周', '达高峰，呼衰'], [900, '', '']].forEach(function (p, k) { if (!p[1]) return; var G = S('g', null, g); S('circle', { cx: p[0] + 20, cy: 118, r: 7, fill: [C.orange, C.amber, C.red, C.deep][k] }, G); K.text(G, p[0] + 20, 142, p[1], { size: 14, bold: true, anchor: 'middle' }); K.text(G, p[0] + 20, 161, p[2], { size: 12.5, anchor: 'middle' }); q.show(G, 1000 + k * 900); }); q.show(TL, 700);
    var o2 = S('g', null, g); panel(o2, 332, 182, 604, 118, C.red); K.text(o2, 348, 208, '吸氧这道坎（2024-12 大题踩分点）', { size: 15.5, bold: true, color: C.red }); S('rect', { x: 348, y: 226, width: 572, height: 20, rx: 6, fill: 'var(--pan2)' }, o2); S('path', { d: 'M348,226h229v20H354q-6,0 -6,-6Z', fill: K.mix(C.green, 50) }, o2); S('path', { d: 'M577,226h337q6,0 6,6v8q0,6 -6,6H577Z', fill: K.mix(C.red, 34) }, o2); K.text(o2, 577, 266, 'PaO₂ 40 mmHg', { size: 14, bold: true, anchor: 'middle' }); K.text(o2, 462, 241, '低于 40 或 ARDS：才吸氧', { size: 13.5, bold: true, anchor: 'middle' }); K.text(o2, 748, 241, '轻中度缺氧：不常规吸氧', { size: 13.5, bold: true, anchor: 'middle' }); K.text(o2, 634, 288, '氧会产生更多自由基，加重肺损伤；吸氧时维持 PaO₂ ≥70 mmHg', { size: 13, anchor: 'middle' }); q.show(o2, 4600);
    var ST = [['洗胃 + 吸附', '15% 白陶土 1000 ml 或活性炭，再用甘露醇导泻', C.orange], ['尽早血液灌流', '2～4 小时内；清除率是透析的 5～7 倍', C.blue], ['激素 + 环磷酰胺', '大剂量甲泼尼龙，抑制炎症', C.purple], ['抗氧化、抗纤维化', '维生素 C、E，乙酰半胱氨酸，吡非尼酮', C.green]]; ST.forEach(function (s, i2) { var x = 24 + i2 * 230, c = K.card(g, x, 312, i2 === 3 ? 222 : 222, 110, s[0], s[1], { color: s[2], size: 13.5, tsize: 16 }); q.show(c.g, 5800 + i2 * 700); });
    var e = K.card(g, 24, 434, 912, 0, null, ['没有特效解毒药，病死率 90%～100%；成人口服 2～6 g 致死。血浓度 ≥30 mg/L 预后不良', '大题诊断：急性百草枯中毒（分型：轻 <20，中重 20～40，暴发 >40 mg/kg）+ 急性肺损伤、肝肾损伤'], { color: C.acc, size: 14.5, gap: 5 }); q.show(e.g, 8700);
    q.tick = function (t) { var k = Sh.clamp((t - 1200) / 6000, 0, 1); ln.forEach(function (l, i2) { l.setAttribute('opacity', k * 54 > i2 ? .85 : 0); }); if (L.breathe) L.breathe(1 + .05 * (1 - k) * Math.sin(t / 420)); dl.textContent = k < .15 ? '刚服毒：肺还是好的' : k < .55 ? '第 5～9 天：开始纤维化' : '2～3 周：肺变硬，顽固低氧'; };
  }

  /* ---------- 5 CO ---------- */
  function dCo(g, q) {
    K.title(g, '一氧化碳：抢了氧的座位，还不让别的氧下车', '第 10 版 p911–913');
    var A = S('g', null, g); panel(A, 24, 54, 298, 232); K.text(A, 40, 80, '血红蛋白四个座位', { size: 15.5, bold: true, color: C.red }); var st = [[118, 140], [214, 140], [118, 220], [214, 220]]; st.forEach(function (s) { S('circle', { cx: s[0], cy: s[1], r: 34, fill: K.mix(C.red, 28), stroke: K.mix(C.red, 70), 'stroke-width': 3 }, A); S('rect', { x: s[0] - 9, y: s[1] - 9, width: 18, height: 18, rx: 4, fill: '#5a1220' }, A); }); var ox = st.map(function (s) { var G = S('g', null, A); S('circle', { cx: -5, cy: 0, r: 7, fill: C.blue }, G); S('circle', { cx: 6, cy: 0, r: 7, fill: C.blue }, G); return G; }), co = st.map(function (s) { var G = S('g', null, A); S('circle', { cx: -6, cy: 0, r: 8.6, fill: '#1c1c1c', stroke: '#aaa' }, G); S('circle', { cx: 7, cy: 0, r: 7.4, fill: 'var(--lesion)' }, G); return G; }); K.text(A, 173, 276, '亲和力是氧的 240 倍，解离慢 3600 倍', { size: 13.5, bold: true, anchor: 'middle' }); q.show(A, 100);
    var ch = K.chart(g, { x: 380, y: 78, w: 252, h: 170, x0: 0, x1: 100, y0: 0, y1: 100, xticks: [[0, '0'], [40, '40'], [100, 'PO₂']], yticks: [[50, '50%'], [100, '100']], grid: true, tsize: 12, series: [{ pts: [[0, 0], [10, 10], [20, 32], [27, 50], [40, 75], [60, 90], [100, 98]], color: C.blue, width: 3.4, label: '正常', lpos: [62, 80] }, { pts: [[0, 50], [5, 58], [12, 72], [20, 86], [40, 95], [100, 99]], color: C.red, width: 3.8, label: '中毒：左移', lpos: [30, 58] }] }); K.text(g, 506, 70, '氧解离曲线左移：氧放不下来', { size: 14, bold: true, anchor: 'middle' });
    var gr = K.grid(g, { x: 646, y: 54, cols: [84, 82, 124], rh: 62, hh: 32, size: 13.5, head: ['分度', 'COHb', '表现'], rows: [['轻', '10%～30%', '头痛、头晕、恶心、无力'], ['中', '30%～40%', '嗜睡、浅昏迷；口唇樱桃红'], ['重', '40%～60%', '深昏迷、肺水肿、去皮质状态']], color: function (r, c) { return c < 2 ? [C.green, C.amber, C.red][r] : null; } }); gr.rows.forEach(function (r, i) { q.show(r, 2600 + i * 700); }); q.show(gr.cols[1], 2500); q.show(gr.cols[2], 2500);
    var B = S('g', null, g); panel(B, 24, 298, 450, 130, C.green); K.text(B, 40, 324, '一半一氧化碳排掉要多久', { size: 15.5, bold: true, color: C.green }); [['新鲜空气', 240, '约 4 小时', C.mut], ['纯氧', 38, '30～40 分钟', C.blue], ['高压氧（3 个大气压）', 20, '约 20 分钟', C.red]].forEach(function (r, i) { var y = 340 + i * 28; K.text(B, 196, y + 16, r[0], { size: 13.5, bold: true, anchor: 'end' }); S('rect', { x: 206, y: y, width: Math.max(12, r[1] * .68), height: 20, rx: 5, fill: K.mix(r[3], 50), stroke: r[3] }, B); K.text(B, 214 + Math.max(12, r[1] * .68), y + 16, r[2], { size: 13.5, bold: true }); }); q.show(B, 5000);
    var D = S('g', null, g); panel(D, 484, 298, 452, 130, C.purple); K.text(D, 500, 324, '迟发型神经精神综合征', { size: 15.5, bold: true, color: C.purple }); S('path', { d: 'M506,362H916', stroke: 'var(--mut)', 'stroke-width': 3 }, D); [[506, 580, '昏迷', C.red], [584, 742, '假愈期 2～60 天', C.green], [746, 916, '又坏了', C.purple]].forEach(function (z) { S('rect', { x: z[0], y: 346, width: z[1] - z[0], height: 28, rx: 8, fill: K.mix(z[3], 36), stroke: z[3] }, D); K.text(D, (z[0] + z[1]) / 2, 365, z[2], { size: 13.5, bold: true, anchor: 'middle' }); }); K.text(D, 710, 398, '痴呆木僵、震颤麻痹、偏瘫、失语、癫痫', { size: 14, bold: true, anchor: 'middle' }); K.text(D, 710, 418, '早做高压氧可以预防', { size: 13, anchor: 'middle', cls: 't-mut' }); q.show(D, 6400);
    var e = K.card(g, 24, 440, 912, 0, null, ['抢救：先开窗、抬到新鲜空气处 → 高流量面罩吸氧 → 高压氧（重度首选）→ 甘露醇防脑水肿', 'COHb 要在脱离现场 8 小时内抽血；没有樱桃红也不能排除'], { color: C.acc, size: 14.5, gap: 5 }); q.show(e.g, 8400);
    q.tick = function (t) { ch.to((t - 1400) / 2200 * 100, false); st.forEach(function (s, i) { var k = Sh.ease((t - 1200 - i * 500) / 700); ox[i].setAttribute('transform', 'translate(' + (s[0] - 60 * k * (i % 2 ? -1 : 1)).toFixed(1) + ',' + (s[1] - 34 * k).toFixed(1) + ')'); ox[i].setAttribute('opacity', (1 - .85 * k).toFixed(2)); co[i].setAttribute('transform', 'translate(' + (s[0] + 80 * (1 - k) * (i % 2 ? 1 : -1)).toFixed(1) + ',' + (s[1] + 50 * (1 - k)).toFixed(1) + ')'); co[i].setAttribute('opacity', k > .02 ? 1 : 0); }); };
  }

  /* ---------- 6 镇静、阿片、酒精 ---------- */
  function dSed(g, q) {
    K.title(g, '昏迷 + 呼吸慢：吗啡、安眠药、酒精怎么分', '第 10 版 p902–911');
    var D = [['阿片类（吗啡、海洛因）', C.purple, 1.8, ['针尖样瞳孔', '呼吸抑制', '昏迷'], '纳洛酮，立刻有效'], ['苯二氮䓬类（地西泮）', C.blue, 5, ['嗜睡、说话含糊', '共济失调', '很少深昏迷'], '氟马西尼'], ['巴比妥类', C.orange, 4, ['呼吸浅慢到停止', '低血压、低体温', '大疱样皮损'], '没有特效药；碱化尿液、血液灌流'], ['酒精', C.amber, 9, ['兴奋 → 走不稳 → 昏迷', '当心低血糖', '瞳孔散大'], '葡萄糖、维生素 B₁；重的透析']]; D.forEach(function (d, i) { var x = 24 + i * 231, G = S('g', null, g); panel(G, x, 54, 219, 258, d[1]); K.text(G, x + 109, 82, d[0], { size: d[0].length > 10 ? 14.5 : 16.5, bold: true, anchor: 'middle', color: d[1] }); eye(G, x + 72, 122, d[2], .92); eye(G, x + 146, 122, d[2], .92); d[3].forEach(function (s, k) { K.text(G, x + 16, 172 + k * 26, '• ' + s, { size: 14.5, bold: k === 0 }); }); S('rect', { x: x + 10, y: 250, width: 199, height: 52, rx: 10, fill: K.mix(d[1], 18), stroke: d[1] }, G); K.para(G, x + 109, d[4].length > 13 ? 271 : 281, d[4], { size: 14, width: 184, bold: true, anchor: 'middle' }); q.show(G, 200 + i * 1300); });
    var a = K.card(g, 24, 324, 298, 0, '酒精三期', ['兴奋期：50 mg/dl', '共济失调期：150 mg/dl', '昏迷期：250 mg/dl'], { color: C.amber, size: 14, tsize: 16, gap: 5 }), b = K.card(g, 330, 324, 298, 0, '氟马西尼不能用', ['合用三环类抗抑郁药（会抽）', '靠安定控制癫痫的病人', '颅内压高、长期依赖安定'], { color: C.red, size: 14, tsize: 16, gap: 5 }), c = K.card(g, 636, 324, 300, 0, '突然停药、停酒', ['1～3 天内震颤、出汗、幻觉、抽搐', '震颤谵妄可致命', '用苯二氮䓬类逐渐减量'], { color: C.purple, size: 14, tsize: 16, gap: 5 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 5600 + i * 900); });
    var e = K.card(g, 24, a.bottom + 12, 912, 0, null, '吩噻嗪类（氯丙嗪）：低血压、锥体外系反应，没有特效药；低血压用去甲肾上腺素，不用肾上腺素、多巴胺', { color: C.teal, size: 14.5 }); q.show(e.g, 8600);
  }

  /* ---------- 7 灭鼠药、亚硝酸盐、氰化物 ---------- */
  function dRat(g, q) {
    K.title(g, '灭鼠药、亚硝酸盐、氰化物、甲醇：一条线索一味药', '第 10 版 p887–888、p897–901、p913–915');
    var L = [['抗凝血类灭鼠药', '溴敌隆、溴鼠隆、敌鼠钠；目前最常见', '几天后到处出血，PT 延长', '维生素 K₁；重的输新鲜冰冻血浆', C.red], ['毒鼠强', '拮抗 γ-氨基丁酸', '强烈惊厥，反复大发作', '没有特效药：苯巴比妥止惊 + 血液灌流', C.purple], ['氟乙酰胺', '卡住三羧酸循环', '抽搐 + 心律失常', '乙酰胺（解氟灵）', C.amber], ['亚硝酸盐', '腌菜、工业盐当食盐', '嘴唇青紫，血呈巧克力色，吸氧不好转', '亚甲蓝 1～2 mg/kg + 维生素 C', C.blue], ['氰化物', '苦杏仁、木薯、火灾烟雾', '苦杏仁味，很快昏迷、抽搐', '亚硝酸异戊酯吸入 → 亚硝酸钠 → 硫代硫酸钠', C.teal], ['甲醇', '假酒', '看不清、失明；严重酸中毒', '甲吡唑或乙醇，血液透析', C.green]]; ['毒物', '从哪儿来 / 怎么害人', '题眼', '怎么救'].forEach(function (h, i) { K.text(g, [40, 176, 420, 672][i], 70, h, { size: 14.5, bold: true, cls: 't-mut' }); }); L.forEach(function (l, i) { var y = 80 + i * 57, G = S('g', null, g); S('rect', { x: 24, y: y, width: 912, height: 51, rx: 11, fill: K.mix(l[4], 8), stroke: K.mix(l[4], 50), 'stroke-width': 1.5 }, G); K.text(G, 40, y + 32, l[0], { size: 15.5, bold: true, color: l[4] }); K.para(G, 176, y + (l[1].length > 16 ? 22 : 31), l[1], { size: 13, width: 230 }); K.para(G, 420, y + (l[2].length > 17 ? 22 : 31), l[2], { size: 13.5, width: 240, bold: true }); K.para(G, 672, y + (l[3].length > 17 ? 22 : 31), l[3], { size: 13.5, width: 254, bold: true, color: l[4] }); q.show(G, 300 + i * 1100); });
    var A = S('g', null, g); panel(A, 24, 430, 912, 88); K.text(A, 40, 456, '抽一管血看颜色', { size: 15.5, bold: true, color: C.acc }); [['#9e1c34', '正常：晃一晃变鲜红'], ['#c42848', '一氧化碳：樱桃红'], ['#4a2a1c', '亚硝酸盐：巧克力色，晃了也不变'], ['#d62839', '氰化物：静脉血也鲜红']].forEach(function (b, i) { var x = 40 + i * 226; S('rect', { x: x, y: 466, width: 22, height: 44, rx: 9, fill: 'none', stroke: 'var(--mut)', 'stroke-width': 2 }, A); S('path', { d: 'M' + (x + 2) + ',478h18v22q0,8 -9,8q-9,0 -9,-8Z', fill: b[0] }, A); K.para(A, x + 32, b[1].length > 12 ? 484 : 494, b[1], { size: 13.5, width: 182, bold: true }); }); q.show(A, 7400);
  }

  /* ---------- 8 中暑 ---------- */
  function dHeat(g, q) {
    K.title(g, '中暑三型：抽筋、虚脱、昏迷高热', '第 10 版 p922–925');
    var D = [['热痉挛', 37.4, '体温不高，神志清楚', ['大量出汗后只喝白水', '四肢、腹壁肌肉痛性痉挛', '数分钟缓解'], '含盐饮料、生理盐水', C.amber], ['热衰竭', 39.2, '≤40 ℃，神志清楚', ['失水失钠，循环不足', '多汗、头晕、心率快', '直立性低血压、晕厥'], '抬到阴凉处，补液', C.orange], ['热射病', 41.6, '>40 ℃ + 神志障碍', ['劳力性：青壮年，可大汗，横纹肌溶解', '非劳力性：老年体弱，无汗、皮肤干热', '多器官衰竭、DIC'], '半小时内快速降温', C.red]], cols = []; D.forEach(function (d, i) { var x = 24 + i * 306, w = i === 2 ? 300 : 298, G = S('g', null, g); panel(G, x, 54, w, 266, d[5]); K.text(G, x + 16, 86, d[0], { size: 21, bold: true, color: d[5] }); K.text(G, x + 16, 112, d[2], { size: 15, bold: true }); var tx = x + w - 34; S('rect', { x: tx - 8, y: 72, width: 16, height: 128, rx: 8, fill: 'var(--pan2)', stroke: 'var(--mut)', 'stroke-width': 1.6 }, G); S('circle', { cx: tx, cy: 206, r: 15, fill: C.red }, G); var cb = S('rect', { x: tx - 4.5, y: 200, width: 9, height: 0, fill: C.red }, G), tt = K.text(G, tx - 18, 210, '', { size: 14, bold: true, anchor: 'end', color: d[5] }); cols.push([cb, tt, d[1], 500 + i * 1500]); d[3].forEach(function (s, k) { K.para(G, x + 16, 140 + k * (i === 2 ? 38 : 28), '• ' + s, { size: 13.5, width: w - 76 }); }); S('rect', { x: x + 12, y: 274, width: w - 24, height: 36, rx: 9, fill: K.mix(d[5], 20), stroke: d[5] }, G); K.text(G, x + w / 2, 298, d[4], { size: 15, bold: true, anchor: 'middle' }); q.show(G, 200 + i * 1500); });
    var a = K.card(g, 24, 332, 298, 0, '怎么降', ['冷水浸浴（2～14 ℃）最快', '虚脱的：冷水擦身 + 吹风', '降到 39 ℃ 就停'], { color: C.blue, size: 14.5, tsize: 16.5, gap: 6 }), b = K.card(g, 330, 332, 298, 0, '不要用', ['阿司匹林等退热药：无效有害', '血管收缩药：影响散热'], { color: C.red, size: 14.5, tsize: 16.5, gap: 6 }), c = K.card(g, 636, 332, 300, 0, '寒战、抽搐时', ['寒战：氯丙嗪静滴，看血压', '抽搐：地西泮静注', '横纹肌溶解：多补液，碱化尿液'], { color: C.purple, size: 14.5, tsize: 16.5, gap: 6 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 5400 + i * 900); });
    var e = K.card(g, 24, a.bottom + 12, 912, 0, null, '夏天高热 + 昏迷先想热射病；要和脑炎、恶性疟、甲状腺危象、抗胆碱药中毒区分', { color: C.acc, size: 15 }); q.show(e.g, 8400);
    q.tick = function (t) { cols.forEach(function (c2) { var k = Sh.ease((t - c2[3]) / 1400), v = 36 + (c2[2] - 36) * k, h = (v - 34) / 9 * 122; c2[0].setAttribute('y', (198 - h).toFixed(1)); c2[0].setAttribute('height', h.toFixed(1)); c2[1].textContent = v.toFixed(1); }); };
  }

  var tb = M.tb, ul = M.ul, tip = M.tip, warn = M.warn;
  var HTML = {
    clue: '<h2>线索</h2>' + ul(['樱桃红：一氧化碳；发绀吸氧无效：亚硝酸盐', '瞳孔小：有机磷、吗啡；瞳孔大：阿托品', '蒜味：有机磷；苦杏仁味：氰化物']) + tip('不明原因昏迷', '葡萄糖 + 维生素 B₁ + 纳洛酮'),
    rm: '<h2>清除毒物</h2>' + ul(['洗胃：1 小时内；慢吸收 4～6 小时；重度可更晚', '禁忌：<b>强腐蚀剂、食管静脉曲张、惊厥或昏迷</b>', '<b>血液灌流</b>：百草枯、巴比妥；<b>透析</b>：甲醇、水杨酸、锂']) + warn('强酸误服', '不洗胃，不用碳酸氢钠；用牛奶、蛋清、氢氧化铝凝胶'),
    anti: '<h2>解毒剂</h2>' + tb(['毒物', '解毒剂'], PAIR.map(function (p) { return [p[0], '<b>' + p[1] + '</b>']; })) + warn('真题', '2026-07 考过解毒剂配对'),
    pq: '<h2>百草枯</h2>' + ul(['靶器官：<b>肺</b>，不可逆纤维化', '<b>无特效解毒药</b>', '轻中度缺氧<b>不常规吸氧</b>；PaO₂ &lt;40 或 ARDS 才用', '白陶土或活性炭吸附 → 尽早<b>血液灌流</b> → 激素 + 环磷酰胺']) + warn('2024-12 大题', '急性百草枯中毒'),
    co: '<h2>一氧化碳</h2>' + tb(['分度', 'COHb'], [['轻', '10%～30%'], ['中', '30%～40%'], ['重', '40%～60%']]) + ul(['首选、最有效：<b>高压氧</b>', '迟发型神经精神综合征：<b>假愈期 2～60 天</b>']) + tip('旧版分度', '轻 10%～20%，中 30%～40%，重 &gt;50%；按第 10 版答'),
    sed: '<h2>镇静药、阿片、酒精</h2>' + tb(['药', '特点', '解毒'], [['阿片', '针尖瞳孔、呼吸抑制、昏迷', '<b>纳洛酮</b>'], ['苯二氮䓬', '嗜睡，少深昏迷', '<b>氟马西尼</b>'], ['巴比妥', '呼吸抑制、低血压', '无；碱化尿、灌流'], ['酒精', '三期，低血糖', '支持']]),
    rat: '<h2>灭鼠药等</h2>' + ul(['抗凝血类：出血 → <b>维生素 K₁</b>', '毒鼠强：惊厥 → 无特效药', '氟乙酰胺 → <b>乙酰胺</b>', '亚硝酸盐 → <b>亚甲蓝</b>（小剂量）', '氰化物 → <b>亚硝酸盐 + 硫代硫酸钠</b>']) + tip('二次中毒', '毒鼠强、氟乙酰胺都会'),
    heat: '<h2>中暑</h2>' + tb(['型', '体温', '神志'], [['热痉挛', '不高', '清'], ['热衰竭', '≤40 ℃', '清'], ['<b>热射病</b>', '<b>&gt;40 ℃</b>', '<b>障碍</b>']]) + ul(['关键：<b>快速降温</b>，黄金半小时；冷水浸浴', '不用退热药'])
  };
  var QUIZ = [
    { id: 'clue', q: '急性中毒病人口唇呈樱桃红色，最可能是', o: ['亚硝酸盐', '一氧化碳', '氰化物', '苯胺', '阿托品'], a: 1, why: '碳氧血红蛋白的颜色' },
    { id: 'clue', q: '呼出气有苦杏仁味，见于', o: ['有机磷', '氰化物', '乙醇', '水合氯醛', '磷化锌'], a: 1, why: '有机磷是蒜臭味' },
    { id: 'rm', q: '禁忌洗胃的是', o: ['口服地西泮 2 小时', '口服敌敌畏 3 小时', '口服浓硫酸 30 分钟', '口服百草枯 1 小时', '口服苯巴比妥 4 小时'], a: 2, why: '强腐蚀性毒物易穿孔' },
    { id: 'rm', q: '清除血液中的百草枯，首选', o: ['血液透析', '血液灌流', '腹膜透析', '强化利尿', '血浆置换'], a: 1, why: '清除率为血液透析的 5～7 倍' },
    { id: 'anti', q: '亚硝酸盐中毒的特效解毒药是', o: ['大剂量亚甲蓝', '小剂量亚甲蓝', '硫代硫酸钠', '纳洛酮', '二巯丙磺钠'], a: 1, why: '1～2 mg/kg；大剂量反而产生高铁血红蛋白' },
    { id: 'anti', q: '海洛因过量昏迷、针尖样瞳孔、呼吸 6 次/分。首选', o: ['氟马西尼', '纳洛酮', '阿托品', '尼可刹米', '氨茶碱'], a: 1, why: '阿片受体拮抗剂' },
    { id: 'anti', q: '氟乙酰胺中毒的解毒药是', o: ['乙酰胺', '维生素 K₁', '依地酸钙钠', '氯解磷定', '亚甲蓝'], a: 0, why: '又名解氟灵' },
    { id: 'anti', q: '氨基甲酸酯类杀虫药中毒，不宜使用', o: ['阿托品', '洗胃', '氯解磷定', '吸氧', '清洗皮肤'], a: 2, why: '复活药对其无效，且干扰酶自动复活' },
    { id: 'pq', q: '百草枯中毒损害最突出的器官是', o: ['脑', '肝', '肺', '心', '脾'], a: 2, why: '不可逆肺纤维化' },
    { id: 'pq', q: '百草枯中毒第 2 天，PaO₂ 68 mmHg。正确的处理是', o: ['高流量面罩吸氧', '高压氧', '暂不常规吸氧，观察', '立即机械通气', '持续纯氧'], a: 2, why: 'PaO₂ <40 mmHg 或 ARDS 时才吸氧（2024-12 考过大题）' },
    { id: 'co', q: '一氧化碳中毒最有效的治疗是', o: ['鼻导管吸氧', '高压氧', '亚甲蓝', '激素', '甘露醇'], a: 1, why: '缩短碳氧血红蛋白半衰期，预防迟发脑病' },
    { id: 'co', q: '一氧化碳中毒昏迷 1 天后清醒，出院 3 周后出现痴呆、步态慌张。最可能是', o: ['脑梗死', '帕金森病', '迟发型神经精神综合征', '脑炎', '癔症'], a: 2, why: '假愈期 2～60 天' },
    { id: 'co', q: '确诊一氧化碳中毒最有价值的检查是', o: ['动脉血氧分压', '血 COHb 测定', '脑 CT', '脑电图', '血氧饱和度仪'], a: 1, why: '脱离现场 8 小时内抽血' },
    { id: 'sed', q: '一次吞服大量地西泮，昏睡。特异性解毒药是', o: ['纳洛酮', '氟马西尼', '乙酰胺', '亚甲蓝', '尼可刹米'], a: 1, why: '苯二氮䓬受体拮抗剂' },
    { id: 'sed', q: '苯巴比妥中毒，促进排泄的方法是', o: ['酸化尿液', '碱化尿液', '限制补液', '口服油类泻药', '氟马西尼'], a: 1, why: '弱酸性药物，碱化后解离增多' },
    { id: 'rat', q: '误食鼠药后 4 天，牙龈出血、血尿，PT 明显延长。应给予', o: ['维生素 K₁', '维生素 C', '乙酰胺', '氨甲环酸', '血小板'], a: 0, why: '抗凝血类灭鼠药拮抗维生素 K' },
    { id: 'rat', q: '食用腌菜后口唇青紫，吸氧不缓解，静脉血呈巧克力色。诊断是', o: ['一氧化碳中毒', '亚硝酸盐中毒', '氰化物中毒', '硫化氢中毒', '法洛四联症'], a: 1, why: '高铁血红蛋白血症' },
    { id: 'heat', q: '夏季建筑工人，劳动中突然昏迷，体温 41.8 ℃，心率 160 次/分。首要措施是', o: ['静滴抗生素', '快速降温', '口服阿司匹林', '腰椎穿刺', '静滴去甲肾上腺素'], a: 1, why: '劳力性热射病，黄金半小时' },
    { id: 'heat', q: '热射病与热衰竭最主要的区别是', o: ['有无出汗', '有无神志障碍和中心体温 >40 ℃', '有无肌痉挛', '年龄', '有无低血压'], a: 1, why: '热衰竭神志清楚，体温不超过 40 ℃' }
  ];
  K.page({
    title: '急性中毒与解毒剂图解', sub: '颜色瞳孔气味找线索、洗胃与血液净化、14 对解毒剂、百草枯与吸氧、一氧化碳、镇静药与阿片、灭鼠药、中暑',
    items: [
      { id: 'clue', name: '一眼看线索', short: '线索', group: '总论', cap: '颜色、瞳孔、气味', tourMs: 12500, draw: dClue, html: HTML.clue },
      { id: 'rm', name: '清除毒物', short: '清除', group: '总论', cap: '洗胃禁忌；透析水溶，灌流脂溶', tourMs: 12500, draw: dRm, html: HTML.rm },
      { id: 'anti', name: '解毒剂配对', short: '解毒剂', group: '总论', cap: '14 对连线；百草枯、巴比妥、毒鼠强没有', tourMs: 13000, draw: dAnti, html: HTML.anti },
      { id: 'pq', name: '百草枯中毒', short: '百草枯', group: '各论', cap: '肺纤维化；不常规吸氧；尽早灌流', tourMs: 13000, draw: dPq, html: HTML.pq },
      { id: 'co', name: '一氧化碳中毒', short: '一氧化碳', group: '各论', cap: '樱桃红、高压氧、假愈期 2～60 天', tourMs: 12500, draw: dCo, html: HTML.co },
      { id: 'sed', name: '镇静药、阿片、酒精', short: '镇静药', group: '各论', cap: '针尖瞳孔纳洛酮，安定氟马西尼', tourMs: 12500, draw: dSed, html: HTML.sed },
      { id: 'rat', name: '灭鼠药、亚硝酸盐、氰化物', short: '灭鼠药等', group: '各论', cap: '出血 K₁，青紫亚甲蓝，抽搐乙酰胺', tourMs: 12500, draw: dRat, html: HTML.rat },
      { id: 'heat', name: '中暑', short: '中暑', group: '各论', cap: '热射病：>40 ℃ + 昏迷，半小时内降温', tourMs: 12500, draw: dHeat, html: HTML.heat }
    ],
    tableName: '对照表',
    table: '<h2>解毒剂速查</h2>' + tb(['毒物', '解毒剂'], PAIR.map(function (p) { return [p[0], p[1]]; })) + '<h2>没有特效解毒药</h2>' + ul(['百草枯、毒鼠强、巴比妥类、吩噻嗪类']) + '<h2>吸氧三种态度</h2>' + tb(['中毒', '氧'], [['一氧化碳', '高流量，最好高压氧'], ['亚硝酸盐', '高流量，但主要靠亚甲蓝'], ['百草枯', '尽量不给，PaO₂ &lt;40 才用']]),
    quiz: QUIZ
  });
})();
