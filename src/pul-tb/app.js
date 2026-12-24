/* 肺结核图解：按人卫《内科学》第 10 版第二篇第八章（p71–85）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, M = window.Med, C = K.C;

  /* ---------- 1 感染与发病 ---------- */
  function dNat(g, q) {
    K.title(g, '吸进去的人多，发病的人少', '第 10 版 p71–73');
    var P1 = K.person(g, 92, 78, .86, {}), P2 = K.person(g, 332, 78, .86, {}), R = M.rnd(6), dr = [], i; for (i = 0; i < 26; i++) dr.push([S('circle', { r: 1.6 + R() * 2.4, fill: C.red, 'fill-opacity': .8 }, g), R(), R()]);
    K.text(g, 92, 398, '痰涂片阳性者', { size: 14.5, bold: true, anchor: 'middle', color: C.red }); K.text(g, 92, 417, '最主要的传染源', { size: 13, anchor: 'middle', cls: 't-mut' }); K.text(g, 332, 398, '密切接触者', { size: 14.5, bold: true, anchor: 'middle' }); K.text(g, 212, 72, '飞沫传播', { size: 15, bold: true, anchor: 'middle', color: C.red }); K.text(g, 212, 91, '最主要途径（2024-01 考过）', { size: 12.5, anchor: 'middle', cls: 't-mut' });
    var b0 = K.box(g, 448, 60, 200, 52, '初次感染\n原发病灶 + 肺门淋巴结', { color: C.amber, size: 15, sub: true, ssize: 12.5 }); q.show(b0, 1600);
    var b1 = K.box(g, 448, 148, 200, 56, '多数人：长期不发病\n细胞免疫把菌围住', { color: C.green, size: 14.5, sub: true, ssize: 12.5 }), b2 = K.box(g, 676, 60, 260, 52, '原发型肺结核\n儿童、初入城市的人', { color: C.red, size: 15, sub: true, ssize: 12.5 }), b3 = K.box(g, 676, 148, 260, 56, '少数人日后发病：继发型\n内源性复燃或外源性再感染', { color: C.red, size: 14.5, sub: true, ssize: 12.5 }); q.show(b1, 2600); q.show(b2, 3400); q.show(b3, 4200); q.show(K.arrow(g, 548, 114, 548, 145, { w: 2.2 }), 2400); q.show(K.arrow(g, 650, 86, 673, 86, { w: 2.2 }), 3200); q.show(K.arrow(g, 650, 176, 673, 176, { w: 2.2 }), 4000);
    // Koch 现象
    var KG = S('g', null, g); S('rect', { x: 448, y: 222, width: 488, height: 200, rx: 14, class: 'pc' }, KG); K.text(KG, 466, 250, 'Koch 现象：第一次和第二次反应不一样', { size: 15.5, bold: true, color: C.purple }); q.show(KG, 5200);
    var ch = K.chart(g, { x: 492, y: 282, w: 250, h: 100, x0: 0, x1: 28, y0: 0, y1: 10, noY: true, xticks: [[0, '接种'], [3, '3 天'], [14, '14 天'], [28, '4 周']], series: [{ pts: [[0, 0], [10, .6], [14, 5], [20, 8], [28, 9.4]], color: C.red, label: '初次', lpos: [21, 6.4] }, { pts: [[0, 0], [2, 6.4], [3, 8], [7, 4], [12, 1], [28, .2]], color: C.green, label: '再次', lpos: [3.9, 8.6] }] }); q.show(ch.g, 5400);
    var kt = S('g', null, g); K.para(kt, 760, 290, '初次：10～14 天才红肿，溃烂不愈，全身播散', { size: 13.5, width: 164, color: C.red }); K.para(kt, 760, 358, '再次：2～3 天就剧烈反应，但很快愈合、不播散', { size: 13.5, width: 164, color: C.green }); q.show(kt, 6600);
    var c = K.card(g, 24, 440, 912, 0, '免疫靠细胞，不靠抗体', ['主力是 CD4⁺T 细胞和巨噬细胞，所以艾滋病、糖尿病、用激素和免疫抑制剂的人容易发病', '基本病理：渗出、增生（结核结节、朗汉斯巨细胞）、干酪样坏死，三者可同时存在'], { color: C.blue, size: 14, gap: 3 }); q.show(c.g, 7600);
    q.tick = function (t) { dr.forEach(function (d) { var u = ((t / 2600) + d[1]) % 1; d[0].setAttribute('cx', 108 + u * 206); d[0].setAttribute('cy', 122 + (d[2] - .5) * 60 * u + Math.sin(u * 6 + d[2] * 6) * 5); d[0].setAttribute('opacity', u > .94 ? 0 : .9 - u * .5); }); ch.to((t - 5600) / 2200 * 28, false); };
  }

  /* ---------- 2 五型 ---------- */
  function dTypes(g, q) {
    K.title(g, '五型肺结核：看影像认类型', '第 10 版 p76–78');
    var P = [
      ['原发型', '原发综合征：哑铃形', '儿童多见', C.amber, function (L) { L.spot([-58, 18], 'node', { r: 8, color: C.amber }); L.spot([-22, -18], 'node', { r: 9, color: C.amber }); S('path', { d: 'M-52,14L-28,-14', stroke: C.amber, 'stroke-width': 4 }, L.over); }],
      ['血行播散型', '急性粟粒：三均匀', '大小、密度、分布', C.red, function (L) { L.spot([0, 0], 'miliary', { color: C.red }); }],
      ['继发型', '尖后段、背段，多形态', '成人最常见', C.purple, function (L) { L.spot([-50, -58], 'cav', { r: 12, color: C.purple }); L.spot([-60, -34], 'patch', { r: 9, color: C.purple }); L.spot([48, -60], 'patch', { r: 11, color: C.purple, n: 12 }); L.spot([54, 2], 'node', { r: 9, color: C.purple }); [[66, 12], [44, 14], [64, -10]].forEach(function (p) { L.spot(p, 'node', { r: 2.4, color: C.purple }); }); }],
      ['气管、支气管', '管壁增厚、狭窄', '远端可肺不张', C.teal, function (L) { S('path', { d: 'M-4,-44L-28,-14M2,-60V-48', stroke: C.teal, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: .8 }, L.over); L.lobe('RUL', C.teal, .4); }],
      ['结核性胸膜炎', '渗出性胸腔积液', '淋巴细胞、ADA 高', C.blue, function (L) { L.fluid('R', 22); }]
    ];
    P.forEach(function (p, i) { var x = 24 + i * 184, G = S('g', null, g); S('rect', { x: x, y: 54, width: 176, height: 268, rx: 14, fill: 'var(--scr)', stroke: 'var(--line)' }, G); K.text(G, x + 88, 80, p[0], { size: 16, bold: true, anchor: 'middle', color: p[3] }); var L = M.lungs(G, x + 88, 186, .84, { fill: '#2b3438', edge: '#6e7f86', fissure: false }); p[4](L); K.text(G, x + 88, 286, p[1], { size: 13.5, bold: true, anchor: 'middle', color: '#eef3f5' }); K.text(G, x + 88, 307, p[2], { size: 12.5, anchor: 'middle', color: '#9fb2b8' }); q.show(G, 200 + i * 1000); });
    var gr = K.grid(g, { x: 24, y: 336, cols: [152, 380, 380], rh: 30, hh: 30, size: 13.5, head: ['继发型里的几种', '特点', '考点'], rows: [['浸润性', '尖后段、下叶背段小片影，可成空洞', '好发部位（2024-01 考过）'], ['干酪性肺炎', '免疫差 + 大量菌，大片实变伴虫蚀样空洞', '中毒症状重，痰菌阳性'], ['结核球', '直径多 <3 cm，80% 以上有卫星灶', '和周围型肺癌鉴别'], ['慢性纤维空洞性', '厚壁空洞、胸廓塌陷、纵隔移位', '长期排菌，传染性最强（2025-06 考过）']], color: function (r, c, t) { return c === 2 && /考过/.test(t) ? C.acc : null; } }); gr.rows.forEach(function (r, i) { q.show(r, 5400 + i * 500); }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 5400); });
    var e = K.text(g, 480, 512, '新分类里结核性胸膜炎也算肺结核；肺外结核按部位命名', { size: 14, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 8000);
  }

  /* ---------- 3 诊断 ---------- */
  function dDx(g, q) {
    K.title(g, '“快”是涂片，“准”是培养，“又快又准”是 Xpert', '第 10 版 p74–76');
    var F = [['可疑者', '咳嗽咳痰 ≥2 周或咯血；低热、盗汗、消瘦', C.amber], ['胸部影像', '常规首选；早期粟粒型胸片可看不出，做 CT', C.blue], ['找病原', '涂片、培养、分子生物学', C.red], ['是否活动、排菌、耐药、初治复治', '排菌才是传染源', C.purple]];
    F.forEach(function (f, i) { var y = 56 + i * 78, b = K.box(g, 24, y, 320, 62, f[0] + '\n' + f[1], { color: f[2], size: 16, sub: true, ssize: 13 }); q.show(b, 200 + i * 800); if (i) q.show(K.arrow(g, 184, y - 15, 184, y - 2, { w: 2.2 }), 100 + i * 800); });
    var T3 = [['痰涂片抗酸染色', '最常用、最快', '当天', '要 5000～10 000 个菌/ml 才阳性；只说明有抗酸杆菌，分不清是不是非结核分枝杆菌', C.blue, .02], ['痰培养', '金标准', '固体 2～8 周，液体约 10 天', '能做菌种鉴定和药敏', C.red, .92], ['Xpert MTB/RIF', '快速确诊 + 利福平耐药', '约 2 小时', '既认结核分枝杆菌，又测 rpoB 突变', C.green, .03]], bars = [];
    T3.forEach(function (r, i) { var y = 56 + i * 104, G = S('g', null, g); S('rect', { x: 366, y: y, width: 570, height: 96, rx: 14, fill: K.mix(r[4], 8), stroke: K.mix(r[4], 50), 'stroke-width': 1.5 }, G); K.text(G, 384, y + 27, r[0], { size: 17, bold: true, color: r[4] }); K.text(G, 384 + K.tw(r[0]) * 17 + 14, y + 27, r[1], { size: 14.5, bold: true }); K.para(G, 384, y + 50, r[3], { size: 13.5, width: 536 }); S('rect', { x: 384, y: y + 77, width: 330, height: 9, rx: 4.5, fill: 'var(--pan2)', stroke: 'var(--line)' }, G); var b = S('rect', { x: 384, y: y + 77, width: 0, height: 9, rx: 4.5, fill: r[4] }, G); K.text(G, 724, y + 86, r[2], { size: 13, bold: true, color: r[4] }); bars.push([b, r[5] * 330]); q.show(G, 3600 + i * 900); });
    var w = K.card(g, 24, 372, 446, 0, '错题本 0012', ['问“最可靠、金标准”选痰培养；问“最常用、最快”选涂片', '涂片阳性不能直接确诊：可能是非结核分枝杆菌'], { color: C.amber, size: 14, gap: 4 }), w2 = K.card(g, 484, 372, 452, 0, '诊断怎么写（病例题要写全）', ['类型 + 部位 + 痰菌 + 化疗史', '例：继发性肺结核，双上肺，涂（+），初治'], { color: C.teal, size: 14, gap: 4 }); K.equalize([w, w2]); q.show(w.g, 7000); q.show(w2.g, 7900);
    var e = K.card(g, 24, 480, 912, 0, null, '结核性胸膜炎：胸水为渗出液，淋巴细胞为主，腺苷脱氨酶（ADA）升高（多 >45 U/L，2024-01 考过）', { color: C.acc, size: 14.5 }); q.show(e.g, 8800);
    q.tick = function (t) { bars.forEach(function (b, i) { b[0].setAttribute('width', Math.max(2, b[1] * Sh.ease((t - 4200 - i * 900) / 2200)).toFixed(1)); }); };
  }

  /* ---------- 4 PPD ---------- */
  function dPpd(g, q) {
    K.title(g, 'PPD：量的是硬结，不是红晕；阳性只说明感染过', '第 10 版 p75');
    var X = 60, W = 560, sx = function (v) { return X + v / 28 * W; }, A = S('g', null, g); var FM = window.Atlas.flesh(A, 9), FD = S('g', { class: 'flat' }, A), SDK = window.Atlas.mx('var(--skin)', 42, '#4a1c10');
    S('path', { d: 'M26,82 C110,58 230,60 340,72 C430,82 500,95 556,97 C584,96 604,90 624,84 L624,176 C604,170 584,164 556,162 C500,166 430,182 340,190 C230,200 110,198 26,176 Z' }, FM);
    window.Atlas.soft(FD, 'M60,92 C170,76 320,82 500,106', '#fff4e6', 16, .2, 8); window.Atlas.soft(FD, 'M60,170 C190,182 330,176 500,156', SDK, 14, .2, 8); window.Atlas.soft(FD, 'M420,118 C470,122 520,124 566,124 M430,142 C480,140 520,138 566,138', SDK, 2.4, .28, 1.2);
    window.Atlas.soft(FD, 'M90,140 C170,128 240,150 310,134 C380,120 430,132 500,128', '#5b82a6', 3, .3, 1.4); window.Atlas.soft(FD, 'M554,99 C559,116 559,144 554,161 M562,98 C567,116 567,144 562,162', SDK, 1.5, .5, .4); var halo = S('circle', { cx: 340, cy: 128, r: 10, fill: 'var(--lesion)', 'fill-opacity': .22 }, A), ind = S('circle', { cx: 340, cy: 128, r: 5, fill: '#c9435a', 'fill-opacity': .75, stroke: '#8f2438', 'stroke-width': 1.4 }, A), bl = S('g', { opacity: 0 }, A); [[-12, -8], [8, -14], [14, 6], [-6, 12]].forEach(function (p) { S('circle', { cx: 340 + p[0], cy: 128 + p[1], r: 5, fill: '#fff3e6', stroke: '#8f2438' }, bl); });
    var rl = S('g', null, g); S('path', { d: 'M' + X + ',216H' + (X + W), stroke: 'var(--mut)', 'stroke-width': 1.6 }, rl); for (var i = 0; i <= 28; i += 1) S('path', { d: 'M' + sx(i) + ',216v' + (i % 5 ? 5 : 10), stroke: 'var(--mut)' }, rl);
    [[0, 5, '阴性', C.mut], [5, 10, '弱阳性', C.green], [10, 20, '中度阳性', C.amber], [20, 28, '强阳性', C.red]].forEach(function (z, k) { var G = S('g', null, g); S('rect', { x: sx(z[0]), y: 232, width: sx(z[1]) - sx(z[0]), height: 40, fill: z[3], 'fill-opacity': .26, stroke: z[3] }, G); K.text(G, (sx(z[0]) + sx(z[1])) / 2, 257, z[2], { size: 14.5, bold: true, anchor: 'middle', color: z[3] }); q.show(G, 500 + k * 500); }); [5, 10, 20].forEach(function (v) { K.text(rl, sx(v), 291, v + ' mm', { size: 12.5, bold: true, anchor: 'middle' }); });
    var pt = S('path', { fill: C.acc }, g), pv = K.text(g, 0, 212, '', { size: 14, bold: true, anchor: 'middle', color: C.acc, cls: 'halo' });
    var a = K.card(g, 640, 56, 296, 0, '怎么做、怎么读', ['左前臂屈侧皮内注射 0.1 ml（5 IU）', '48～72 小时后量硬结', '取横径和纵径的平均值', '≥20 mm，或有水疱、坏死 = 强阳性'], { color: C.blue, size: 14, gap: 5 }); q.show(a.g, 2600);
    var b = K.card(g, 640, a.bottom + 12, 296, 0, 'γ-干扰素释放试验', '不受卡介苗影响，但同样分不清潜伏感染和活动性结核', { color: C.teal, size: 14 }); q.show(b.g, 3800);
    var c1 = K.card(g, 24, 312, 298, 0, '阳性说明什么', ['感染过结核分枝杆菌，或接种过卡介苗', '不能确诊活动性肺结核', '婴幼儿未接种卡介苗却阳性，提示活动性'], { color: C.red, size: 14, gap: 4 }), c2 = K.card(g, 330, 312, 298, 0, '阴性能排除吗？不能', ['感染后 4～8 周内还没变态反应', '重症：粟粒型、干酪性肺炎、结脑', '艾滋病、营养不良、麻疹、用免疫抑制剂'], { color: C.purple, size: 14, gap: 4 }), c3 = K.card(g, 636, 312, 300, 0, '错题本 0010', ['PPD 阳性 = “感染过”，不等于“正在病”', '艾滋病病人 PPD 阴性，也不能排除结核', '确诊活动性靠痰菌'], { color: C.amber, size: 14, gap: 4 }); if (b.bottom + 10 > 312) { [c1, c2, c3].forEach(function (c) { c.g.setAttribute('transform', 'translate(0,' + (b.bottom + 10 - 312) + ')'); }); } K.equalize([c1, c2, c3]); [c1, c2, c3].forEach(function (c, k) { q.show(c.g, 5000 + k * 1100); });
    q.tick = function (t) { var u = ((t - 600) % 7000) / 7000, v = t < 600 ? 0 : u < .75 ? u / .75 * 25 : 14, r = v * 1.7; ind.setAttribute('r', Math.max(3, r)); halo.setAttribute('r', Math.max(8, r * 1.5 + 6)); bl.setAttribute('opacity', v > 20 ? 1 : 0); var x = sx(v); pt.setAttribute('d', 'M' + x + ',230l-7,-12h14Z'); pv.setAttribute('x', x); pv.textContent = v.toFixed(0) + ' mm'; };
  }

  /* ---------- 5 四种菌群 ---------- */
  function dPop(g, q) {
    K.title(g, '四种菌群：外面归 H，里面归 Z，间歇归 R，睡着的没药管', '第 10 版 p79');
    // 空洞 + 巨噬细胞
    S('path', { d: Sh.smooth([[60, 120], [130, 66], [260, 64], [350, 110], [366, 210], [310, 290], [190, 306], [84, 268], [44, 196]], true), fill: K.mix(C.pink, 18), stroke: K.mix(C.pink, 70), 'stroke-width': 3 }, g); S('path', { d: Sh.smooth([[104, 134], [170, 100], [250, 104], [304, 150], [300, 214], [240, 248], [150, 244], [98, 200]], true), fill: 'var(--pan)', stroke: K.mix(C.amber, 80), 'stroke-width': 6 }, g); K.text(g, 200, 88, '空洞壁', { size: 12.5, anchor: 'middle', cls: 't-mut' });
    var bugs = [], R = M.rnd(12), i; for (i = 0; i < 18; i++) bugs.push([K.bug(g, 0, 0, 'rod', { color: 'var(--lesion)', s: .62 }), 126 + R() * 150, 164 + R() * 66, R() * 6]); K.text(g, 202, 130, 'A 菌群', { size: 16, bold: true, anchor: 'middle', color: C.red, cls: 'halo' }); K.text(g, 202, 148, '细胞外，快速繁殖，数量最多', { size: 12.5, anchor: 'middle', cls: 'halo' });
    var MG = S('g', null, g); S('circle', { cx: 462, cy: 160, r: 74, fill: K.mix(C.blue, 14), stroke: C.blue, 'stroke-width': 2.4 }, MG); S('ellipse', { cx: 430, cy: 122, rx: 24, ry: 18, fill: K.mix(C.blue, 40) }, MG); S('circle', { cx: 480, cy: 176, r: 36, fill: K.mix(C.amber, 24), stroke: C.amber }, MG); [[466, 166], [490, 170], [478, 190], [496, 188]].forEach(function (p) { K.bug(MG, p[0], p[1], 'rod', { color: C.amber, s: .7 }); }); K.text(MG, 462, 254, 'B 菌群：巨噬细胞内酸性环境', { size: 14, bold: true, anchor: 'middle', color: C.amber }); K.text(MG, 462, 272, '半静止', { size: 12.5, anchor: 'middle', cls: 't-mut' }); q.show(MG, 1500);
    var CG = S('g', null, g); [[600, 104, 'C 菌群', '偶尔突然短暂繁殖', C.purple], [600, 196, 'D 菌群', '休眠，数量很少', C.mut]].forEach(function (p) { S('rect', { x: p[0] - 32, y: p[1] - 34, width: 164, height: 72, rx: 12, class: 'pc' }, CG); K.bug(CG, p[0] - 6, p[1] + 2, 'rod', { color: p[4] === C.mut ? '#8a979d' : '#9a6fe0', s: 1 }); K.text(CG, p[0] + 14, p[1] - 4, p[2], { size: 15, bold: true, color: p[4] }); K.text(CG, p[0] + 14, p[1] + 16, p[3], { size: 12.5 }); }); q.show(CG, 2700);
    var gr = K.grid(g, { x: 24, y: 322, cols: [86, 300], rh: 32, hh: 30, size: 14, head: ['菌群', '药物作用强弱'], rows: [['A', '异烟肼 > 链霉素 > 利福平 > 乙胺丁醇'], ['B', '吡嗪酰胺 > 利福平 > 异烟肼'], ['C', '利福平 > 异烟肼'], ['D', '都没有作用']], color: function (r, c) { return c === 0 ? [C.red, C.amber, C.purple, C.mut][r] : null; } }); gr.rows.forEach(function (r, k) { q.show(r, 3600 + k * 700); }); q.show(gr.cols[1], 3600);
    var D = [['H 异烟肼', '早期杀菌力最强，48 小时内迅速杀菌', C.red], ['Z 吡嗪酰胺', '酸性环境里最强，所以只在强化期用 2 个月', C.amber], ['R 利福平', '对 C 菌群最强，防止复发', C.purple]]; D.forEach(function (d, k) { var c = K.card(g, 426, 312 + k * 62, 510, 54, null, '', { color: d[2] }); K.text(c.g, 444, 312 + k * 62 + 33, d[0], { size: 16, bold: true, color: d[2] }); K.text(c.g, 566, 312 + k * 62 + 33, d[1], { size: 14 }); q.show(c.g, 4200 + k * 900); });
    var hd = S('g', null, g); [[748, 72, '早期', C.blue], [842, 72, '联合', C.green], [748, 126, '适量', C.amber], [842, 126, '规律', C.purple], [795, 180, '全程', C.red]].forEach(function (p) { K.box(hd, p[0], p[1], 86, 44, p[2], { color: p[3], size: 18 }); }); K.text(hd, 838, 256, '化疗原则十个字', { size: 14, bold: true, anchor: 'middle' }); q.show(hd, 7000);
    var e = K.text(g, 480, 520, '杀 A 菌群减传染、防耐药；杀 B、C 菌群（“顽固菌”）防复发，所以疗程不能短', { size: 14.5, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 8200);
    q.tick = function (t) { bugs.forEach(function (b) { b[0].setAttribute('transform', 'translate(' + (b[1] + Math.sin(t / 700 + b[3]) * 6).toFixed(1) + ',' + (b[2] + Math.cos(t / 800 + b[3]) * 5).toFixed(1) + ') rotate(' + (b[3] * 60 + t / 60) % 360 + ') scale(.62)'); }); };
  }

  /* ---------- 6 方案 ---------- */
  function dReg(g, q) {
    K.title(g, '2HRZE/4HR：两个月四个药，四个月两个药', '第 10 版 p81–82');
    var X = 150, U = 108, NM = [['H', '异烟肼', C.red, 6], ['R', '利福平', C.orange, 6], ['Z', '吡嗪酰胺', C.amber, 2], ['E', '乙胺丁醇', C.green, 2]], bars = [];
    var ax = S('g', null, g); for (var m = 0; m <= 7; m++) { S('line', { x1: X + m * U, x2: X + m * U, y1: 92, y2: 268, stroke: 'var(--line)', 'stroke-dasharray': m === 2 ? null : '3 4' }, ax); if (m) K.text(ax, X + m * U - U / 2, 84, '第 ' + m + ' 月', { size: 13, anchor: 'middle', cls: 't-mut' }); }
    S('rect', { x: X, y: 92, width: 2 * U, height: 176, fill: C.red, 'fill-opacity': .07 }, ax); S('rect', { x: X + 2 * U, y: 92, width: 4 * U, height: 176, fill: C.blue, 'fill-opacity': .06 }, ax); K.text(ax, X + U, 62, '强化期：杀菌、防耐药', { size: 14.5, bold: true, anchor: 'middle', color: C.red }); K.text(ax, X + 4 * U, 62, '巩固期：灭菌、防复发', { size: 14.5, bold: true, anchor: 'middle', color: C.blue });
    NM.forEach(function (n, i) { var y = 100 + i * 42; K.text(ax, 30, y + 23, n[0], { size: 20, bold: true, color: n[2] }); K.text(ax, 56, y + 22, n[1], { size: 14.5, bold: true }); bars.push([S('rect', { x: X, y: y, width: 0, height: 32, rx: 8, fill: n[2], 'fill-opacity': .72 }, g), n[3] * U]); });
    var ck = S('g', null, g); [[2, '查痰'], [5, '查痰'], [6, '查痰']].forEach(function (c) { S('path', { d: 'M' + (X + c[0] * U) + ',272l-8,14h16Z', fill: C.acc }, ck); K.text(ck, X + c[0] * U, 302, c[1], { size: 13, bold: true, anchor: 'middle', color: C.acc }); }); q.show(ck, 4000);
    var a = K.card(g, 24, 318, 298, 0, '2 月末痰涂片仍阳性', ['强化期延长 1 个月', '改成 3HRZE/4HR'], { color: C.amber, size: 14.5, tsize: 16, gap: 4 }), b = K.card(g, 330, 318, 298, 0, '5 月末或疗程结束仍阳性', ['初治失败', '做药敏，按复治或耐药处理'], { color: C.red, size: 14.5, tsize: 16, gap: 4 }), c = K.card(g, 636, 318, 300, 0, '复治', ['先做药敏，个体化方案', '第 10 版：不再规定标准复治方案'], { color: C.purple, size: 14.5, tsize: 16, gap: 4 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 4800 + i * 1000); });
    var d = K.card(g, 24, a.bottom + 12, 450, 0, '错题本 0013', '初治标准方案是 2HRZE/4HR，不是 6HRZE：Z 用 2 个月和用 4～6 个月效果相当', { color: C.amber, size: 14 }), e = K.card(g, 484, a.bottom + 12, 452, 0, '耐多药（MDR-TB）', '至少同时耐异烟肼和利福平；A 组首选药：左氧氟沙星或莫西沙星、贝达喹啉、利奈唑胺', { color: C.blue, size: 14 }); K.equalize([d, e]); q.show(d.g, 8000); q.show(e.g, 8800);
    q.tick = function (t) { bars.forEach(function (b, i) { b[0].setAttribute('width', (b[1] * Sh.clamp((t - 500) / 3200 * 6 * U / b[1], 0, 1)).toFixed(1)); }); };
  }

  /* ---------- 7 不良反应 ---------- */
  function dAdv(g, q) {
    K.title(g, '五种药的“招牌”不良反应', '第 10 版 p81 表 2-8-1');
    var P = K.person(g, 480, 62, 1.32, {}); P.jaundice(true, 0); P.tint.setAttribute('opacity', .12);
    var L = [
      ['H 异烟肼', '周围神经炎', '手脚麻木、针刺感；用维生素 B₆ 防治', C.red, 24, 60, 'handR', null],
      ['R 利福平', '肝损害、过敏反应', '尿、泪、汗呈橘红色；诱导肝药酶', C.orange, 24, 190, 'ruq', null],
      ['Z 吡嗪酰胺', '高尿酸血症、关节痛', '痛风病人慎用；也有肝损害', C.amber, 24, 320, 'footR', null],
      ['E 乙胺丁醇', '视神经炎', '视力下降、红绿色盲；儿童不好查视力，慎用', C.green, 646, 60, 'eyeL', null],
      ['S 链霉素', '听力障碍、眩晕、肾损害', '第Ⅷ对脑神经；孕妇、肾功能不全不用', C.purple, 646, 190, 'head', [24, 34]]
    ];
    L.forEach(function (l, i) { var c = K.card(g, l[4], l[5], 290, 0, l[0] + '：' + l[1], l[2], { color: l[3], size: 14, tsize: 16 }), a = l[7] ? [480 + l[7][0] * 1.32, 62 + l[7][1] * 1.32] : P.at(l[6]), left = l[4] < 400, G = S('g', null, g); S('path', { d: 'M' + (left ? 314 : 646) + ',' + (l[5] + 34) + 'L' + a[0] + ',' + a[1], stroke: l[3], 'stroke-width': 1.8, fill: 'none', 'stroke-dasharray': '5 4' }, G); S('circle', { cx: a[0], cy: a[1], r: 8, fill: l[3], 'fill-opacity': .35, stroke: l[3], 'stroke-width': 2 }, G); q.show(c.g, 400 + i * 1300); q.show(G, 700 + i * 1300); });
    var w = K.card(g, 646, 320, 290, 0, '三个都伤肝', 'H、R、Z 合用要定期查肝功能；转氨酶明显升高或出现黄疸要停药', { color: C.deep, size: 14, tsize: 16 }); q.show(w.g, 7000);
    var e = K.card(g, 24, 440, 380, 0, '一句话记忆', 'H 神经（补 B₆），R 橘红，Z 尿酸，E 眼睛，S 耳朵', { color: C.acc, size: 15 }), f = K.card(g, 556, 440, 380, 0, '药效分工', 'H、R 是全杀菌剂；Z、S 是半杀菌剂；E 是抑菌剂', { color: C.blue, size: 15 }); K.equalize([e, f]); q.show(e.g, 8000); q.show(f.g, 8800);
  }

  /* ---------- 8 其他处理 ---------- */
  function dMgmt(g, q) {
    K.title(g, '激素、咯血、预防：三个常考边角', '第 10 版 p83–85');
    var c1 = K.card(g, 24, 58, 298, 0, '糖皮质激素', ['只用于中毒症状严重者', '必须在有效抗结核药保护下短期用', '例：粟粒型、结脑、大量胸水'], { color: C.red, size: 14.5, tsize: 17, gap: 6 }), c2 = K.card(g, 330, 58, 298, 0, '大咯血', ['垂体后叶素：高血压、冠心病、心衰、孕妇禁用', '支气管动脉栓塞', '突然停止咯血 + 发绀烦躁 = 窒息'], { color: C.orange, size: 14.5, tsize: 17, gap: 6 }), c3 = K.card(g, 636, 58, 300, 0, '管理', ['肺结核是乙类传染病', '全程督导化疗（DOTS）', '控制传染源最关键：早发现、治好排菌者'], { color: C.blue, size: 14.5, tsize: 17, gap: 6 }); K.equalize([c1, c2, c3]); [c1, c2, c3].forEach(function (c, i) { q.show(c.g, 300 + i * 1100); });
    var y = c1.bottom + 14, b = S('g', null, g); S('rect', { x: 24, y: y, width: 604, height: 156, rx: 14, class: 'pc' }, b); K.text(b, 44, y + 30, '卡介苗防什么、不防什么', { size: 17, bold: true, color: C.green }); q.show(b, 3800);
    [['能', '预防儿童结核性脑膜炎和粟粒性肺结核', C.green], ['不能', '预防成人感染或发病', C.red]].forEach(function (r, i) { var G = S('g', null, g), yy = y + 52 + i * 48; S('rect', { x: 44, y: yy, width: 62, height: 36, rx: 9, fill: K.mix(r[2], 26), stroke: r[2] }, G); K.text(G, 75, yy + 24, r[0], { size: 16, bold: true, anchor: 'middle', color: r[2] }); K.text(G, 122, yy + 24, r[1], { size: 16 }); q.show(G, 4300 + i * 800); });
    var p = K.card(g, 636, y, 300, 156, '预防性治疗给谁', ['HIV 感染者', '涂阳病人的密切接触者', '长期用激素或免疫抑制剂者'], { color: C.purple, size: 14.5, tsize: 16, gap: 5 }); q.show(p.g, 6000);
    var z = K.grid(g, { x: 24, y: y + 170, cols: [164, 374, 374], rh: 32, hh: 32, size: 14, head: ['和谁鉴别', '肺结核', '对方'], rows: [['肺癌', '结核球：卫星灶、钙化，好发尖后段、背段', '分叶、毛刺、胸膜凹陷，痰中带血'], ['肺炎', '起病慢，抗菌药无效', '起病急，抗菌药有效'], ['肺脓肿', '空洞内液平少，痰菌阳性', '大量脓臭痰，空洞内有液平']] }); q.show(z.g, 7400);
  }

  var tb = M.tb, ul = M.ul, tip = M.tip, warn = M.warn;
  var HTML = {
    nat: '<h2>传播、感染与发病</h2>' + ul(['最主要传染源：<b>痰涂片阳性</b>的肺结核病人；最主要途径：<b>飞沫经呼吸道传播</b>', '人体免疫以<b>细胞免疫</b>为主', '<b>Koch 现象</b>：机体对结核分枝杆菌初感染和再感染反应不同，说明有了免疫力和变态反应', '感染者多数不发病；艾滋病、糖尿病、用免疫抑制剂者风险更高']) + tip('病理三变化', '渗出、增生（结核结节 + 朗汉斯巨细胞）、干酪样坏死'),
    types: '<h2>分类（WS 196—2017）</h2>' + ul(['<b>原发型</b>：原发病灶 + 淋巴管炎 + 肺门淋巴结肿大 = 原发综合征，哑铃形', '<b>血行播散型</b>：急性粟粒型大小、密度、分布三均匀；早期胸片可阴性', '<b>继发型</b>：成人最常见；浸润性、干酪性肺炎、结核球、慢性纤维空洞性、毁损肺', '<b>气管、支气管结核</b>；<b>结核性胸膜炎</b>']) + warn('真题', '最具传染性：继发型中的<b>慢性纤维空洞性</b>（2025-06）；浸润性好发于<b>上叶尖后段和下叶背段</b>（2024-01）'),
    dx: '<h2>诊断</h2>' + tb(['检查', '定位', '局限'], [['痰涂片', '最常用、简单快速', '欠敏感；分不清非结核分枝杆菌'], ['痰培养', '<b>金标准</b>，可做药敏', '慢：固体 2～8 周'], ['Xpert MTB/RIF', '快速确诊 + 利福平耐药', '分不清死菌和活菌'], ['胸片', '常规首选影像', '不能单凭影像确诊']]) + warn('错题本 0012', '“最可靠”= 培养；“最常用”= 涂片。涂阳只说明有抗酸杆菌'),
    ppd: '<h2>结核菌素试验</h2>' + ul(['48～72 小时量<b>硬结平均直径</b>：<5 mm 阴性，5～9 mm 弱阳性，10～19 mm 中度阳性，<b>≥20 mm</b> 或有水疱、坏死为强阳性', '阳性：感染过或接种过卡介苗，不能确诊活动性', '阴性也不能排除：感染 4～8 周内、重症结核、艾滋病、免疫抑制']) + warn('错题本 0010', '问“PPD 阳性说明什么”选“已感染”，不选“活动性肺结核”'),
    pop: '<h2>菌群与药物</h2>' + tb(['菌群', '特点', '最强的药'], [['A', '细胞外、快速繁殖', '异烟肼'], ['B', '巨噬细胞内酸性环境', '吡嗪酰胺'], ['C', '间歇短暂繁殖', '利福平'], ['D', '休眠', '无']]) + warn('错题本 0014', '巨噬细胞内酸性环境的 B 菌群，最强的是<b>吡嗪酰胺</b>，不是异烟肼') + ul(['化疗原则：早期、规律、全程、适量、联合']),
    reg: '<h2>化疗方案</h2>' + ul(['初治（涂阳、涂阴都一样）：<b>2HRZE/4HR</b>', '2 月末涂阳：强化期延长 1 个月，<b>3HRZE/4HR</b>', '5 月末或疗程结束时涂阳：<b>初治失败</b>', '复治：先药敏，个体化；利福平敏感者仍首选初治标准方案', 'MDR-TB：至少耐异烟肼 + 利福平；A 组药：氟喹诺酮、贝达喹啉、利奈唑胺']) + tip('2022 年 WHO 新增的 4 个月方案', '2HPMZ/2HPM，教材认为 6 个月方案仍更稳妥'),
    adv: '<h2>主要不良反应</h2>' + tb(['药', '不良反应'], [['异烟肼', '周围神经炎，偶有肝损害'], ['利福平', '肝损害、过敏反应；体液橘红色'], ['吡嗪酰胺', '高尿酸血症、关节痛、肝损害、胃肠不适'], ['乙胺丁醇', '视神经炎'], ['链霉素', '听力障碍、眩晕、肾损害']]) + tip('B 型题常客', '药名配不良反应，五选五都要会'),
    mgmt: '<h2>激素、咯血、预防</h2>' + ul(['激素：仅用于结核毒性症状严重者，必须同时有效抗结核', '大咯血首选垂体后叶素；高血压、冠心病、心衰、孕妇禁用', '卡介苗不能预防感染，但能减轻儿童感染后的发病和病情，尤其是结脑和粟粒性结核'])
  };
  var QUIZ = [
    { id: 'nat', q: '肺结核最主要的传播途径是', o: ['消化道传播', '飞沫经呼吸道传播', '皮肤接触', '血液传播', '母婴传播'], a: 1, why: '2024-01 回忆真题' },
    { id: 'nat', q: '机体对结核分枝杆菌再感染与初感染表现出不同反应的现象称为', o: ['Koch 现象', '赫氏反应', 'Arthus 反应', '反跳现象', '原发综合征'], a: 0, why: '体现细胞免疫和迟发型超敏反应' },
    { id: 'types', q: '浸润性肺结核好发于', o: ['中叶和舌叶', '上叶尖后段和下叶背段', '下叶基底段', '肺门周围', '两肺均匀分布'], a: 1, why: '2024-01 回忆真题' },
    { id: 'types', q: '传染性最强的肺结核类型是', o: ['原发型肺结核', '急性粟粒性肺结核', '结核球', '慢性纤维空洞性肺结核', '结核性胸膜炎'], a: 3, why: '空洞与支气管相通，长期排菌（2025-06 回忆真题）' },
    { id: 'types', q: '胸片见两肺大小、密度、分布均匀的 1～3 mm 粟粒影，伴高热。诊断为', o: ['支原体肺炎', '急性粟粒性肺结核', '肺泡癌', '尘肺', '干酪性肺炎'], a: 1, why: '“三均匀”是急性粟粒性肺结核的特点' },
    { id: 'dx', q: '确诊肺结核的金标准是', o: ['痰涂片抗酸染色', '胸部 CT', '痰结核分枝杆菌培养', 'PPD 强阳性', 'γ-干扰素释放试验'], a: 2, why: '错题本 0012' },
    { id: 'dx', q: '能快速确诊肺结核，同时检测利福平耐药的方法是', o: ['痰涂片', '痰培养', 'Xpert MTB/RIF', 'PPD', '血沉'], a: 2, why: '检测 rpoB 基因突变' },
    { id: 'ppd', q: '成人 PPD 试验硬结 15 mm，最合理的解释是', o: ['活动性肺结核', '曾感染结核分枝杆菌或接种过卡介苗', '可排除结核', '结核已治愈', '需立即抗结核治疗'], a: 1, why: '错题本 0010；阳性不能区分活动与否' },
    { id: 'ppd', q: '下列情况 PPD 试验不会出现假阴性的是', o: ['急性粟粒性肺结核', '艾滋病', '感染后 2 周', '接种卡介苗后 3 个月', '长期用糖皮质激素'], a: 3, why: '接种卡介苗后可阳转' },
    { id: 'pop', q: '对巨噬细胞内酸性环境中的 B 菌群作用最强的药物是', o: ['异烟肼', '利福平', '吡嗪酰胺', '乙胺丁醇', '链霉素'], a: 2, why: '错题本 0014' },
    { id: 'pop', q: '抗结核药物中早期杀菌作用最强的是', o: ['异烟肼', '吡嗪酰胺', '乙胺丁醇', '链霉素'], a: 0, why: '对 A 菌群作用最强' },
    { id: 'reg', q: '初治活动性肺结核的标准化疗方案是', o: ['6HRZE', '2HRZE/4HR', '2HRZ/7HR', '9HR', '3HRZE/6HRE'], a: 1, why: '错题本 0013' },
    { id: 'reg', q: '初治涂阳肺结核按 2HRZE/4HR 治疗，第 2 个月末痰涂片仍阳性。应', o: ['判定初治失败', '改为复治方案', '强化期延长 1 个月', '停药观察', '加用糖皮质激素'], a: 2, why: '3HRZE/4HR；第 5 个月末仍阳性才是初治失败' },
    { id: 'adv', q: '抗结核治疗中出现视力下降、红绿色盲，最可能由哪种药引起', o: ['异烟肼', '利福平', '吡嗪酰胺', '乙胺丁醇', '链霉素'], a: 3, why: '乙胺丁醇致视神经炎' },
    { id: 'adv', q: '抗结核治疗 1 个月后血尿酸升高、关节痛，应考虑', o: ['异烟肼', '利福平', '吡嗪酰胺', '乙胺丁醇', '莫西沙星'], a: 2, why: '吡嗪酰胺抑制尿酸排泄' },
    { id: 'mgmt', q: '肺结核病人使用糖皮质激素，必须的前提是', o: ['痰菌阴性', '有效抗结核药物治疗', '没有空洞', 'PPD 强阳性', '疗程超过 6 个月'], a: 1, why: '只用于中毒症状严重者，并在有效抗结核治疗下短期使用' },
    { id: 'mgmt', q: '接种卡介苗的主要作用是', o: ['预防成人肺结核', '预防儿童结核性脑膜炎和粟粒性肺结核', '治疗潜伏感染', '阻断耐药传播'], a: 1, why: '对成人没有肯定的预防作用' }
  ];
  K.page({
    title: '肺结核图解', sub: '传播与 Koch 现象、五型影像、涂片—培养—Xpert 的分工、PPD 双向陷阱、四种菌群与用药、2HRZE/4HR 时间轴、五种药的不良反应',
    items: [
      { id: 'nat', name: '传播、感染与 Koch 现象', short: '感染与发病', group: '认识', cap: '飞沫传播；细胞免疫；感染的人多，发病的人少', tourMs: 12500, draw: dNat, html: HTML.nat },
      { id: 'types', name: '五型肺结核的影像', short: '五型', group: '认识', cap: '哑铃形、三均匀、尖后段多形态、管壁狭窄、胸腔积液', tourMs: 13000, draw: dTypes, html: HTML.types },
      { id: 'dx', name: '确诊检查：快与准', short: '诊断', group: '诊断', cap: '涂片最快，培养最准，Xpert 又快又准还测利福平耐药', tourMs: 12500, draw: dDx, html: HTML.dx },
      { id: 'ppd', name: 'PPD 判读与陷阱', short: 'PPD', group: '诊断', cap: '阳性不等于正在病，阴性也不能排除', tourMs: 12500, draw: dPpd, html: HTML.ppd },
      { id: 'pop', name: '四种菌群与药物', short: '菌群', group: '治疗', cap: '外面归 H，里面归 Z，间歇归 R，睡着的没药管', tourMs: 12500, draw: dPop, html: HTML.pop },
      { id: 'reg', name: '标准化疗方案时间轴', short: '方案', group: '治疗', cap: '2HRZE/4HR；2 月末涂阳延长 1 个月强化期', tourMs: 12500, draw: dReg, html: HTML.reg },
      { id: 'adv', name: '五种药的不良反应', short: '不良反应', group: '治疗', cap: 'H 神经，R 橘红，Z 尿酸，E 眼睛，S 耳朵', tourMs: 12500, draw: dAdv, html: HTML.adv },
      { id: 'mgmt', name: '激素、咯血、卡介苗与鉴别', short: '其他', group: '治疗', cap: '激素要有抗结核药保护；卡介苗防儿童重症结核', tourMs: 12000, draw: dMgmt, html: HTML.mgmt }
    ],
    tableName: '药物表',
    table: '<h2>常用抗结核药</h2>' + tb(['药', '代号', '作用', '最强菌群', '不良反应'], [['异烟肼', 'H', '全杀菌，早期杀菌最强', 'A', '周围神经炎'], ['利福平', 'R', '全杀菌', 'C', '肝损害、体液橘红'], ['吡嗪酰胺', 'Z', '半杀菌，酸性环境', 'B', '高尿酸、关节痛'], ['乙胺丁醇', 'E', '抑菌，防耐药', '—', '视神经炎'], ['链霉素', 'S', '半杀菌，碱性环境', '（A）', '耳、肾毒性']]) + tip('检查三选一', '快 = 涂片，准 = 培养，又快又准 = Xpert'),
    quiz: QUIZ
  });
})();
