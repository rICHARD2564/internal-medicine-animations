/* 肺炎、肺脓肿与支气管扩张图解：按人卫《内科学》第 10 版第二篇第五、六、七章（p40–70）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, M = window.Med, C = K.C;
  var RUST = '#b5561f', BRICK = '#8e2f2a', GREENP = '#7f9b2e', YB = '#c98a1b';

  /* ---------- 1 大叶性肺炎的演变 ---------- */
  function dConsol(g, q) {
    K.title(g, '肺炎链球菌肺炎：四期病理对应体征', '第 10 版 p51–52');
    var ST = [['充血期', '水肿液、少量红细胞', C.pink, '呼吸音减低、胸膜摩擦音'], ['红色肝变期', '大量红细胞 + 纤维蛋白', C.red, '铁锈色痰，开始实变'], ['灰色肝变期', '大量白细胞 + 纤维蛋白', C.mut, '语颤增强、浊音、支气管呼吸音'], ['消散期', '渗出物被溶解吸收', C.green, '湿啰音']];
    ST.forEach(function (s, i) {
      var x = 24 + i * 156, G = S('g', null, g), R = M.rnd(20 + i), cs = [[44, 60], [100, 54], [70, 106]], k, j; S('rect', { x: x, y: 54, width: 148, height: 214, rx: 14, class: 'pc' }, G);
      cs.forEach(function (c) { S('circle', { cx: x + c[0], cy: 54 + c[1], r: 32, fill: [K.mix(C.pink, 30), K.mix(C.red, 26), K.mix(C.mut, 26), K.mix(C.pink, 6)][i], stroke: K.mix(C.pink, 75), 'stroke-width': 2.2 }, G);
        for (k = 0; k < [5, 15, 15, 3][i]; k++) { var a = R() * 6.28, d = Math.sqrt(R()) * 25, px = x + c[0] + Math.cos(a) * d, py = 54 + c[1] + Math.sin(a) * d; if (i === 2 || i === 3) { S('circle', { cx: px, cy: py, r: i === 3 ? 5.5 : 4.4, fill: i === 3 ? K.mix(C.green, 45) : '#cfd6da', stroke: '#6b7b88', 'stroke-width': .8 }, G); if (i === 2) S('circle', { cx: px, cy: py, r: 1.8, fill: '#5a4b8a' }, G); } else S('ellipse', { cx: px, cy: py, rx: 4.2, ry: 3.2, fill: '#d8413a' }, G); }
        if (i === 1 || i === 2) for (j = 0; j < 4; j++) { var b = R() * 6.28; S('path', { d: 'M' + (x + c[0] + Math.cos(b) * 28).toFixed(1) + ',' + (54 + c[1] + Math.sin(b) * 28).toFixed(1) + 'Q' + (x + c[0]) + ',' + (54 + c[1]) + ' ' + (x + c[0] + Math.cos(b + 2.4) * 28).toFixed(1) + ',' + (54 + c[1] + Math.sin(b + 2.4) * 28).toFixed(1), fill: 'none', stroke: C.amber, 'stroke-width': 1.1, opacity: .8 }, G); } });
      K.text(G, x + 74, 218, s[0], { size: 15.5, bold: true, anchor: 'middle', color: s[2] }); K.text(G, x + 74, 238, s[1], { size: 12, anchor: 'middle' }); q.show(G, 200 + i * 1100);
      if (i) q.show(K.arrow(g, x - 8, 130, x + 2, 130, { w: 2.2, hl: 7 }), 100 + i * 1100);
      var B = K.card(g, x, 278, 148, 78, null, s[3], { color: s[2], size: 13 }); q.show(B.g, 700 + i * 1100);
    });
    var L = M.lungs(g, 792, 176, 1.2), lb = L.lobe('RLL', C.red, 0), lb2 = L.lobe('RML', C.red, 0), t1 = K.text(g, 792, 300, '', { size: 14.5, bold: true, anchor: 'middle', color: C.red });
    var br = S('g', { fill: 'none', stroke: 'var(--pan2)', 'stroke-width': 2.4, opacity: 0 }, L.over); S('path', { d: 'M-46,8L-62,24M-46,8L-50,30M-50,30L-60,46M-50,30L-44,48' }, br);
    var c1 = K.card(g, 652, 314, 284, 0, '实变体征（一定会考）', ['触觉语颤增强', '叩诊浊音', '支气管呼吸音（管状呼吸音）', 'X 线实变影内见支气管充气征'], { color: C.red, size: 13.5, gap: 3 }); q.show(c1.g, 5000);
    var c2 = K.card(g, 24, 364, 304, 0, '典型起病', ['受凉、淋雨、醉酒、上感后', '寒战、高热 39～40℃，稽留热', '患侧胸痛，口角单纯疱疹'], { color: C.amber, size: 13.5, gap: 1 }), c3 = K.card(g, 338, 364, 304, 0, '为什么能完全恢复', ['不产生毒素，不引起肺组织坏死', '致病力在荚膜，痊愈后多不留纤维瘢痕', '所以一般没有空洞'], { color: C.green, size: 13.5, gap: 1 }); K.equalize([c2, c3]); q.show(c2.g, 6000); q.show(c3.g, 6900);
    var e = K.card(g, 24, 482, 912, 0, null, '首选青霉素 G；过敏或耐药用呼吸氟喹诺酮、头孢噻肟或头孢曲松。高热时不用阿司匹林等解热镇痛药，以免大汗脱水、干扰热型', { color: C.acc, size: 14 }); q.show(e.g, 8200);
    q.tick = function (t) { var k = Sh.ease((t - 900) / 3400); lb.setAttribute('fill-opacity', .62 * k); lb2.setAttribute('fill-opacity', .25 * k); br.setAttribute('opacity', k); t1.textContent = k < .3 ? '早期：肺纹理增粗' : k < .9 ? '右下叶逐渐实变' : '右下叶实变，含支气管充气征'; L.breathe(t, 2400); };
  }

  /* ---------- 2 病原—痰—影像—首选药 ---------- */
  var BUG = [
    ['肺炎链球菌', RUST, '铁锈色', '肺叶、肺段实变，无空洞', '青霉素 G', '受凉后寒战高热'],
    ['金黄色葡萄球菌', YB, '脓血痰', '早期空洞、液气囊腔、脓胸', '耐酶青霉素；MRSA 用万古霉素', '疖痈、吸毒，中毒症状重'],
    ['肺炎克雷伯菌', BRICK, '砖红色胶冻状', '蜂窝状脓肿，叶间隙下坠', '第三代头孢 ± 氨基糖苷', '老年、酗酒、衰竭'],
    ['铜绿假单胞菌', GREENP, '蓝绿色脓痰', '弥漫性支气管炎，早期脓肿', '抗假单胞 β-内酰胺类', '支扩、机械通气'],
    ['厌氧菌', '#6b5a34', '腥臭痰', '多发肺脓肿、脓气胸', '青霉素、克林霉素、甲硝唑', '误吸、口腔不洁'],
    ['肺炎支原体', '#b9c4c8', '刺激性干咳', '下叶间质性肺炎', '大环内酯类', '儿童青年，体征轻'],
    ['军团菌', '#9fb0b6', '少痰', '下叶斑片，进展快', '大环内酯类、喹诺酮类', '相对缓脉、腹泻、低钠']
  ];
  function dBugs(g, q) {
    K.title(g, '看痰猜病原：七种一眼认', '第 10 版 p49 表 2-6-1');
    var hd = [['痰', 60], ['病原体', 130], ['题眼', 290], ['影像', 500], ['首选药', 742]]; hd.forEach(function (h) { K.text(g, h[1], 66, h[0], { size: 13.5, bold: true, cls: 't-mut', anchor: h[0] === '痰' ? 'middle' : 'start' }); });
    BUG.forEach(function (b, i) {
      var y = 76 + i * 60, G = S('g', null, g); S('rect', { x: 24, y: y, width: 912, height: 54, rx: 12, class: 'pc' }, G);
      S('path', { d: 'M42,' + (y + 8) + 'H78L74,' + (y + 47) + 'H46Z', fill: 'none', stroke: 'var(--mut)', 'stroke-width': 1.8, 'stroke-linejoin': 'round' }, G); S('path', { d: 'M44.4,' + (y + 24) + 'Q60,' + (y + 20) + ' 75.6,' + (y + 24) + 'L73.4,' + (y + 45.6) + 'H46.6Z', fill: b[1] }, G); if (i === 1) S('circle', { cx: 62, cy: y + 36, r: 4, fill: '#a32018' }, G);
      K.text(G, 130, y + 23, b[0], { size: 16, bold: true }); K.text(G, 130, y + 43, b[2], { size: 14, bold: true, color: C.acc }); [[290, b[5], 204], [500, b[3], 236], [742, b[4], 188]].forEach(function (c, ci) { var n = Sh.wrap(c[1], c[2] / 14).length; K.para(G, c[0], y + 32 - (n - 1) * 10, c[1], { size: 14, width: c[2], bold: ci === 2, color: ci === 2 ? C.green : null }); }); q.show(G, 300 + i * 950);
    });
    var e = K.text(g, 480, 520, '口诀：锈链、脓血葡、砖冻克、绿铜、臭厌氧、干咳支原、缓脉军团', { size: 15.5, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 7600);
  }

  /* ---------- 3 胸片长什么样 ---------- */
  function dXray(g, q) {
    K.title(g, '同是肺炎，胸片不一样', '第 10 版 p49–61');
    var P = [
      ['肺炎链球菌', '大片均匀实变 + 支气管充气征，无空洞', C.orange, function (L) { L.lobe('RUL', C.orange, .6); S('path', { d: 'M-34,-48L-52,-62M-34,-48L-50,-40', stroke: 'var(--pan2)', 'stroke-width': 3, fill: 'none' }, L.over); }],
      ['金黄色葡萄球菌', '多发、易变：空洞、液气囊腔、脓胸', C.amber, function (L) { L.spot([-46, -40], 'cav', { r: 12, fluid: true, color: C.amber }); L.spot([-56, 26], 'cav', { r: 10, color: C.amber }); L.spot([48, -20], 'cav', { r: 13, fluid: true, color: C.amber }); L.spot([60, 34], 'patch', { r: 9, color: C.amber }); }],
      ['肺炎克雷伯菌', '右上叶实变，蜂窝状脓肿，叶间隙下坠', C.red, function (L) { S('path', { d: 'M-100,-100H0V6Q-44,22 -100,4Z', fill: C.red, 'fill-opacity': .55, 'clip-path': L.clipR }, L.over); [[-48, -52], [-36, -36], [-56, -32], [-42, -18], [-60, -12]].forEach(function (c) { S('circle', { cx: c[0], cy: c[1], r: 5.5, fill: 'var(--pan)' }, L.over); }); S('path', { d: 'M-80,6Q-44,22 -12,6', fill: 'none', stroke: C.red, 'stroke-width': 3, 'clip-path': L.clipR }, L.over); }],
      ['肺炎支原体', '下叶间质性、斑片影，3～4 周可自行消散', C.blue, function (L) { L.spot([-58, 40], 'patch', { r: 13, color: C.blue, n: 14, seed: 4 }); L.spot([58, 46], 'patch', { r: 11, color: C.blue, n: 11, seed: 8 }); S('path', { d: 'M-36,14L-56,34M-36,18L-46,46M-30,20L-66,56', stroke: C.blue, 'stroke-width': 1.6, fill: 'none', opacity: .8 }, L.over); }]
    ];
    P.forEach(function (p, i) { var x = 24 + i * 231, G = S('g', null, g); S('rect', { x: x, y: 54, width: 222, height: 330, rx: 14, fill: 'var(--scr)', stroke: 'var(--line)' }, G); K.text(G, x + 111, 84, p[0], { size: 16.5, bold: true, anchor: 'middle', color: p[2] }); var L = M.lungs(G, x + 111, 216, 1.05, { fill: '#2b3438', edge: '#6e7f86', fissure: false }); p[3](L); var pr = K.para(G, x + 14, 336, p[1], { size: 13.5, width: 198, color: '#dfe7ea' }); q.show(G, 300 + i * 1300); });
    var c1 = K.card(g, 24, 398, 300, 0, '找空洞', '金葡菌、克雷伯菌、厌氧菌、结核；肺炎链球菌和支原体一般没有', { color: C.amber, size: 14 }), c2 = K.card(g, 332, 398, 300, 0, '老年、酗酒 + 砖红痰', '克雷伯菌：渗出液黏稠而重，使叶间隙弧形下坠', { color: C.red, size: 14 }), c3 = K.card(g, 640, 398, 296, 0, '症状重、体征轻', '支原体：干咳为主，起病 2 周后约 2/3 冷凝集试验阳性（≥1:32）', { color: C.blue, size: 14 }); K.equalize([c1, c2, c3]); [c1, c2, c3].forEach(function (c, i) { q.show(c.g, 5600 + i * 900); });
    var e = K.text(g, 480, 516, '影像吸收比症状慢，不能拿“阴影没完全吸收”当继续用药的理由', { size: 14.5, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 8600);
  }

  /* ---------- 4 CURB-65 与重症标准 ---------- */
  function dCurb(g, q) {
    K.title(g, 'CURB-65 定住不住院，主次标准定是不是重症', '第 10 版 p48');
    var L = [['C', '意识障碍', C.purple], ['U', '尿素氮 >7 mmol/L', C.amber], ['R', '呼吸 ≥30 次/分', C.blue], ['B', '收缩压 <90 或舒张压 ≤60', C.red], ['65', '年龄 ≥65 岁', C.green]], pts = [];
    L.forEach(function (l, i) { var y = 56 + i * 58, G = S('g', null, g); S('rect', { x: 24, y: y, width: 356, height: 50, rx: 12, fill: K.mix(l[2], 9), stroke: K.mix(l[2], 50) }, G); S('rect', { x: 24, y: y, width: 56, height: 50, rx: 12, fill: K.mix(l[2], 32) }, G); K.text(G, 52, y + 33, l[0], { size: 23, bold: true, anchor: 'middle', color: l[2] }); K.text(G, 94, y + 32, l[1], { size: 16, bold: true }); var ck = K.text(G, 358, y + 33, '1 分', { size: 14, bold: true, anchor: 'end', color: l[2] }); q.show(G, 300 + i * 500); });
    var D = [['0～1 分', '门诊治疗', C.green], ['2 分', '建议住院，或严格随访下院外治疗', C.amber], ['3～5 分', '住院治疗', C.red]]; D.forEach(function (d, i) { var y = 356 + i * 46, G = S('g', null, g); S('rect', { x: 24, y: y, width: 356, height: 40, rx: 10, fill: K.mix(d[2], 12), stroke: K.mix(d[2], 60) }, G); K.text(G, 40, y + 26, d[0], { size: 15.5, bold: true, color: d[2] }); K.text(G, 364, y + 26, d[1], { size: 14, bold: true, anchor: 'end' }); q.show(G, 3000 + i * 500); });
    var a = K.card(g, 400, 56, 536, 0, '重症肺炎 · 主要标准（有 1 条就是）', ['需要气管插管行机械通气', '感染性休克经积极液体复苏后，仍需血管活性药物'], { color: C.red, size: 15, tsize: 16.5, gap: 6 }); q.show(a.g, 4800);
    var b = K.card(g, 400, a.bottom + 12, 536, 0, '重症肺炎 · 次要标准（满 3 条就是）', ['呼吸频率 ≥30 次/分', 'PaO₂/FiO₂ ≤250 mmHg', '多肺叶浸润', '意识障碍和/或定向障碍', '血尿素氮 ≥7.14 mmol/L', '收缩压 <90 mmHg，需积极液体复苏'], { color: C.amber, size: 15, tsize: 16.5, gap: 5 }); q.show(b.g, 5800);
    var c = K.card(g, 400, b.bottom + 12, 536, 0, null, '区分两套数字：CURB-65 尿素氮用 >7，重症次要标准用 ≥7.14；氧合指数 ≤250 是重症肺炎，≤300 是 ARDS 的起点', { color: C.acc, size: 14 }); q.show(c.g, 7600);
  }

  /* ---------- 5 经验治疗与停药 ---------- */
  function dTreat(g, q) {
    K.title(g, '经验用药看人群，72 小时后评价', '第 10 版 p50');
    var P = [['青壮年、无基础病的 CAP', '青霉素类、第一代头孢', '肺链对大环内酯耐药率高，不单用', C.green], ['老年、有基础病或住院的 CAP', '呼吸喹诺酮，或二、三代头孢 / β-内酰胺酶抑制剂复方 / 厄他培南 ± 大环内酯', '', C.blue], ['重症 CAP', 'β-内酰胺类 + 大环内酯类或喹诺酮类', '广谱、足量、联合', C.amber], ['HAP', '抗假单胞 β-内酰胺类或碳青霉烯 + 喹诺酮或氨基糖苷', '怀疑 MRSA 加万古霉素、利奈唑胺', C.red]];
    P.forEach(function (p, i) { var x = 24 + (i % 2) * 460, y = 54 + Math.floor(i / 2) * 96, G = S('g', null, g); S('rect', { x: x, y: y, width: 452, height: 88, rx: 12, fill: K.mix(p[3], 8), stroke: K.mix(p[3], 50) }, G); K.text(G, x + 16, y + 25, p[0], { size: 15.5, bold: true, color: p[3] }); var n = K.para(G, x + 16, y + 48, p[1], { size: 14, width: 424, bold: true }); if (p[2]) K.text(G, x + 16, n.y + 1, p[2], { size: 13, cls: 't-mut' }); q.show(G, 300 + i * 700); });
    var ch = K.chart(g, { x: 78, y: 280, w: 420, h: 160, x0: 0, x1: 8, y0: 36, y1: 41, grid: true, xticks: [[0, '用药'], [1, '1'], [3, '3 天'], [5, '5'], [8, '8 天']], yticks: [[37, '37'], [39, '39'], [41, '41℃']], bands: [{ from: 0, to: 3, label: '72 小时内评价', color: C.blue }], series: [{ pts: [[0, 40], [.5, 39.6], [1, 38.2], [2, 37.4], [3, 36.8], [5, 36.7], [8, 36.6]], color: C.green, label: '有效：1～3 天退热', lpos: [4.4, 36.25] }, { pts: [[3, 36.8], [4, 37.6], [5, 38.9], [6, 39.3], [7, 39.2], [8, 39.4]], color: C.red, dash: '7 5', label: '降而复升', lpos: [5.6, 40.1] }] }); q.show(ch.g, 3200);
    var w = K.card(g, 78, 474, 420, 0, null, '3 天不退或降而复升：想到脓胸、心包炎、脑膜炎，耐药、误诊、药物热', { color: C.red, size: 13.5 }); q.show(w.g, 6400);
    var a = K.card(g, 520, 256, 416, 0, '什么时候停药', ['热退 2～3 天，主要呼吸道症状明显改善即可停', '不必等肺部阴影完全吸收'], { color: C.green, size: 14.5 }); q.show(a.g, 7200);
    var gr = K.grid(g, { x: 520, y: a.bottom + 12, cols: [266, 150], rh: 33, hh: 32, size: 14, head: ['疗程', ''], rows: [['轻、中度 CAP', '5～7 天'], ['支原体、衣原体、军团菌', '10～14 天'], ['金葡、铜绿、克雷伯、厌氧菌', '14～21 天'], ['肺脓肿', '6～8 周']], boldCell: function (r, c) { return c === 1; } }); q.show(gr.g, 8000);
    q.tick = function (t) { ch.to((t - 3400) / 2800 * 8, false); };
  }

  /* ---------- 6 肺脓肿 ---------- */
  function dAbs(g, q) {
    K.title(g, '肺脓肿：吸入性看体位，血源性看两肺外周', '第 10 版 p68–70');
    var L = M.lungs(g, 150, 188, 1.25), A = L.spot([-46, -34], 'cav', { r: 15, fluid: true, color: C.red }); K.text(g, 150, 322, '吸入性：单发，右肺多见', { size: 14.5, bold: true, anchor: 'middle', color: C.red }); q.show(A, 700);
    var ds = S('circle', { r: 5, fill: C.amber }, g);
    var L2 = M.lungs(g, 430, 188, 1.25), B = S('g', null, L2.over); [[-76, -14], [-80, 40], [-58, -66], [74, 0], [78, 46], [56, -64], [-68, 62]].forEach(function (p, i) { S('circle', { cx: p[0], cy: p[1], r: 7.5, fill: C.purple, 'fill-opacity': .7 }, B); S('circle', { cx: p[0], cy: p[1], r: i % 2 ? 3 : 0, fill: 'var(--pan)' }, B); }); K.text(g, 430, 322, '血源性：双肺外周多发', { size: 14.5, bold: true, anchor: 'middle', color: C.purple }); q.show(B, 2600);
    var gr = K.grid(g, { x: 590, y: 54, cols: [110, 236], rh: 34, hh: 34, size: 14, head: ['体位', '吸入后好发部位'], rows: [['仰卧位', '上叶后段、下叶背段'], ['坐位', '下叶后基底段'], ['右侧卧位', '右上叶前段或后段']], boldCell: function (r, c) { return c === 1; } }); q.show(gr.g, 1600);
    var gr2 = K.grid(g, { x: 590, y: 202, cols: [82, 264], rh: 42, hh: 32, size: 13.5, head: ['类型', '来源与病原'], rows: [['吸入性', '误吸，厌氧菌为主的混合感染'], ['继发性', '肺炎、支扩、肺癌阻塞、膈下脓肿、阿米巴肝脓肿'], ['血源性', '疖痈、吸毒：金黄色葡萄球菌；肝脓肿：克雷伯菌']] }); q.show(gr2.g, 3400);
    // 病程
    var ch = K.chart(g, { x: 64, y: 366, w: 330, h: 112, x0: 0, x1: 28, y0: 36, y1: 41, noY: true, xticks: [[0, '起病'], [10, '10'], [14, '14 天'], [28, '4 周']], bands: [{ from: 0, to: 10, label: '高热', color: C.red }, { from: 10, to: 14, label: '咳脓臭痰', color: C.amber }, { from: 14, to: 28, label: '体温下降', color: C.green }], series: [{ pts: [[0, 39.5], [4, 40], [9, 39.8], [12, 39.2], [15, 37.8], [20, 37.2], [28, 36.8]], color: C.acc }] }); q.show(ch.g, 4600);
    var c1 = K.card(g, 412, 370, 254, 0, '治疗', ['吸入性：青霉素、克林霉素、甲硝唑', '金葡：苯唑西林；MRSA：万古霉素', '疗程 6～8 周，配合体位引流'], { color: C.green, size: 13.5, gap: 3 }), c2 = K.card(g, 676, 370, 260, 0, '手术', ['内科治疗 ≥3 个月脓腔不缩小，或 >5 cm', '大咯血、支气管胸膜瘘、疑肺癌阻塞'], { color: C.red, size: 13.5, gap: 3 }); q.show(c1.g, 6200); q.show(c2.g, 7200);
    var e = K.text(g, 480, 524, '厚壁空洞 + 气液平面 + 脓臭痰 = 肺脓肿；停药看脓腔和炎症消失，只剩条索影', { size: 14.5, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 8400);
    q.tick = function (t) { ch.to((t - 4700) / 2600 * 28, false); var u = Math.min(1, (t % 3000) / 1800), p = u < .5 ? [0, -110 + u * 2 * 66] : [-46 * (u - .5) * 2, -44 + (u - .5) * 2 * 10]; ds.setAttribute('cx', 150 + p[0] * 1.25); ds.setAttribute('cy', 188 + p[1] * 1.25); ds.setAttribute('opacity', u < 1 ? 1 : 0); };
  }

  /* ---------- 7 支气管扩张 ---------- */
  /* ---------- 支气管纵切：d 是管腔轮廓；外层是壁，嵌软骨片，内衬黏膜；k 为粗细比例 ---------- */
  function plBronch(G, d, k, bad) {
    var A = window.Atlas, mx = A.mx, DK = A.DK, W = S('g', { class: 'flat', 'stroke-linejoin': 'round' }, G), LU = mx('var(--lung)', bad ? 74 : 88, bad ? 'var(--blood)' : 'var(--pan)'), st = function (c, w, o) { return S('path', Object.assign({ d: d, fill: 'none', stroke: c, 'stroke-width': (w * k).toFixed(1), 'stroke-linejoin': 'round' }, o || {}), W); };
    st(mx(LU, 46, DK), 27); st(LU, 24.4); st('#fff', 24.4, { 'stroke-opacity': .12, transform: 'translate(-1,-1.6)' }); st(mx('var(--cart)', 50, DK), 17, { 'stroke-dasharray': (bad ? 13 : 24) * k + ' ' + (bad ? 21 : 9) * k }); st('var(--cart)', 15.400, { 'stroke-dasharray': (bad ? 11 : 22) * k + ' ' + (bad ? 23 : 11) * k, 'stroke-dashoffset': -k }); st(LU, 9.600); st(mx('var(--muc)', bad ? 62 : 86, bad ? 'var(--blood)' : '#fff1ea'), 7); st('#7a4a86', 3, { 'stroke-dasharray': 1.8 * k + ' ' + 3 * k, 'stroke-opacity': .7 });
    A.solid(W, d, 'var(--air)', { fill: 'var(--air)', ao: 14 * k, aoo: .5, rim: 0, sw: 1.1, edge: mx('var(--muc)', 46, DK) }); return W;
  }
  function dBron(g, q) {
    K.title(g, '支气管扩张：固定湿啰音、四层痰、双轨和印戒', '第 10 版 p40–45');
    // 支气管形态
    var W = S('g', null, g); [['正常', 'M40,86H170', 12, C.green], ['柱状', 'M40,146H170', 24, C.amber], ['囊状', '', 0, C.red]].forEach(function (b, i) { K.text(W, 40, 70 + i * 60, b[0], { size: 13.5, bold: true, color: b[3] }); plBronch(W, ['M40,81 C80,80 130,83 172,84 V90 C130,91 80,94 40,93 Z', 'M40,138 C80,137 130,139 172,138 V160 C130,159 80,161 40,160 Z', 'M40,204 C46,204 48,206 52,206 C56,196 74,195 78,206 C82,194 104,193 108,206 C112,192 138,191 142,206 C146,192 176,194 178,212 C176,232 146,232 142,220 C138,234 112,233 108,220 C104,232 82,231 78,220 C74,230 56,229 52,219 C48,219 46,220 40,220 Z'][i], .52, i); }); q.show(W, 200);
    // CT 征
    var X = S('g', null, g); S('rect', { x: 222, y: 54, width: 250, height: 190, rx: 14, fill: 'var(--scr)', stroke: 'var(--line)' }, X); S('path', { d: 'M244,96L336,130M240,110L332,144', stroke: '#e8eef0', 'stroke-width': 4, 'stroke-linecap': 'round' }, X); K.text(X, 292, 178, '双轨征', { size: 15, bold: true, anchor: 'middle', color: '#ffd24d' }); K.text(X, 292, 198, '纵切', { size: 12.5, anchor: 'middle', color: '#9fb2b8' });
    S('circle', { cx: 408, cy: 116, r: 23, fill: 'none', stroke: '#e8eef0', 'stroke-width': 5 }, X); S('circle', { cx: 436, cy: 136, r: 9.5, fill: '#e8eef0' }, X); K.text(X, 412, 178, '印戒征', { size: 15, bold: true, anchor: 'middle', color: '#ffd24d' }); K.text(X, 412, 198, '横切：比伴行动脉粗', { size: 12.5, anchor: 'middle', color: '#9fb2b8' }); K.text(X, 346, 230, '高分辨率 CT 是确诊首选', { size: 13.5, bold: true, anchor: 'middle', color: '#dfe7ea' }); q.show(X, 1500);
    // 四层痰
    var J = S('g', null, g), LY = [['泡沫', '#e8eef0', 22], ['浑浊黏液', '#c9cfa0', 44], ['脓性成分', '#a7a03a', 52], ['坏死组织', '#6b5a34', 26]], y = 80; S('path', { d: 'M496,66V232Q496,240 504,240H572Q580,240 580,232V66', fill: 'none', stroke: 'var(--mut)', 'stroke-width': 2.4 }, J); LY.forEach(function (l, i) { S('rect', { x: 499, y: y, width: 78, height: l[2], fill: l[1] }, J); K.text(J, 594, y + l[2] / 2 + 5, l[0], { size: 14, bold: true }); y += l[2] + 1; }); K.text(J, 538, 264, '痰液静置分四层', { size: 14, bold: true, anchor: 'middle' }); q.show(J, 2800);
    var c0 = K.card(g, 684, 54, 252, 0, '临床三联', ['慢性咳嗽、大量脓痰', '反复咯血', '下胸部、背部固定而持久的湿啰音'], { color: C.blue, size: 14, gap: 4 }); q.show(c0.g, 3600);
    var c00 = K.card(g, 684, c0.bottom + 10, 252, 0, '干性支扩', '只有反复咯血，没有脓痰；多为结核后，在引流好的上叶', { color: C.purple, size: 14 }); q.show(c00.g, 4400);
    var ba = S('g', null, g), rr = M.rnd(9); S('rect', { x: 24, y: 286, width: 300, height: 92, rx: 14, fill: K.mix(C.teal, 10), stroke: K.mix(C.teal, 60), 'stroke-width': 1.8 }, ba); K.text(ba, 42, 316, '最要盯住的菌：铜绿假单胞菌', { size: 16, bold: true, color: C.teal }); K.para(ba, 42, 340, '定植者肺功能下降更快、预后差（2025-06 考过）', { size: 13.5, width: 210 }); for (var i = 0; i < 5; i++) K.bug(ba, 276 + rr() * 30, 332 + rr() * 34, 'rod', { color: '#2aa59a', s: .85, flag: true }); q.show(ba, 5400);
    var TX = [['抗感染', '急性加重按痰培养；有铜绿风险用头孢他啶、哌拉西林他唑巴坦、环丙沙星', C.red], ['排痰引流', '体位引流：患肺在上；雾化高渗盐水、乙酰半胱氨酸', C.blue], ['改善气流', '有气流受限或高反应性者可用支扩剂', C.green], ['手术', '病变局限、内科治疗无效；广泛病变不宜', C.amber]];
    TX.forEach(function (t, i2) { var c = K.card(g, 336 + (i2 % 2) * 302, 286 + Math.floor(i2 / 2) * 96, 298, 88, t[0], t[1], { color: t[2], size: 13.5 }); q.show(c.g, 6200 + i2 * 600); });
    var e = K.card(g, 24, 482, 912, 0, null, '反复同一部位肺部感染 + 固定湿啰音 + 杵状指，先想到支气管扩张', { color: C.acc, size: 14.5 }); q.show(e.g, 9000);
    var e0 = K.card(g, 24, 388, 300, 84, '诱因', '儿童期麻疹、百日咳、结核；免疫缺陷；纤毛功能障碍', { color: C.mut, size: 13.5 }); q.show(e0.g, 5800);
  }

  /* ---------- 8 咯血 ---------- */
  function dHemo(g, q) {
    K.title(g, '咯血：最怕的不是失血，是窒息', '第 10 版 p10、p45、p83');
    var B = [['小量', '<100 ml/24 h', 22, C.green], ['中等量', '100～500 ml/24 h', 70, C.amber], ['大量', '>500 ml/24 h 或一次 >100 ml', 128, C.red]];
    B.forEach(function (b, i) { var x = 34 + i * 122, G = S('g', null, g), by = 232; S('path', { d: 'M' + x + ',84L' + (x + 8) + ',' + by + 'H' + (x + 80) + 'L' + (x + 88) + ',84', fill: 'none', stroke: 'var(--mut)', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, G); var r = S('path', { d: '', fill: C.red, 'fill-opacity': .85 }, G); K.text(G, x + 44, 256, b[0], { size: 16, bold: true, anchor: 'middle', color: b[3] }); Sh.wrap(b[1], 9.8).forEach(function (l, j) { K.text(G, x + 44, 276 + j * 17, l, { size: 12.5, anchor: 'middle' }); }); b.r = r; b.x = x; q.show(G, 200 + i * 500); });
    var c0 = K.card(g, 24, 326, 380, 0, '常见病因', ['我国大咯血：支扩、结核、肺癌、肺脓肿', '别漏了二尖瓣狭窄、肺栓塞'], { color: C.purple, size: 14, gap: 4 }); q.show(c0.g, 2400);
    var ST = [['小量', '卧床、对症；卡巴克络、氨甲苯酸、酚磺乙胺', C.green], ['中等量以上', '垂体后叶素静脉用；高血压、冠心病、心衰、孕妇禁用，改用酚妥拉明', C.amber], ['大量或药物无效', '支气管动脉栓塞术；病变局限者手术切除', C.red]];
    ST.forEach(function (s, i) { var y = 56 + i * 86, G = S('g', null, g); S('rect', { x: 424, y: y, width: 512, height: 78, rx: 12, fill: K.mix(s[2], 9), stroke: K.mix(s[2], 55) }, G); K.text(G, 442, y + 28, s[0], { size: 16.5, bold: true, color: s[2] }); K.para(G, 442, y + 52, s[1], { size: 14, width: 480 }); q.show(G, 3400 + i * 1100); });
    var w = S('g', null, g); S('rect', { x: 424, y: 318, width: 512, height: 136, rx: 14, fill: K.mix(C.red, 13), stroke: C.red, 'stroke-width': 2.2 }, w); K.text(w, 442, 348, '咯血窒息：立刻认出来', { size: 17, bold: true, color: C.red }); K.para(w, 442, 374, '大咯血突然停止，同时呼吸急促、面色苍白、口唇发绀、烦躁不安', { size: 14.5, width: 480 }); K.para(w, 442, 420, '处理：头低脚高、患侧卧位，拍背、吸出血块，必要时气管插管', { size: 14.5, width: 480, bold: true }); q.show(w, 7000);
    var e = K.card(g, 24, 470, 912, 0, null, '患侧卧位：防止血流进健侧肺。垂体后叶素用药期间注意低钠血症、血压升高、腹痛腹泻', { color: C.acc, size: 14.5 }); q.show(e.g, 8600);
    q.tick = function (t) { B.forEach(function (b, i) { var h = b[2] * Sh.ease((t - 500 - i * 500) / 1400), y0 = 232 - h, dx = 8 * (1 - h / 148); b.r.setAttribute('d', h < 1 ? '' : 'M' + (b.x + 9.5 - (8 - dx)) + ',' + y0 + 'L' + (b.x + 9.5) + ',230.5H' + (b.x + 78.5) + 'L' + (b.x + 78.5 + (8 - dx)) + ',' + y0 + 'Z'); }); };
  }

  var tb = M.tb, ul = M.ul, tip = M.tip, warn = M.warn;
  var HTML = {
    consol: '<h2>肺炎链球菌肺炎</h2>' + ul(['<b>社区获得性肺炎最常见的致病菌</b>（2024-01 考过）', '病理：充血期 → 红色肝变期 → 灰色肝变期 → 消散期；不引起肺组织坏死，痊愈后多不留瘢痕', '实变体征：语颤增强、浊音、<b>支气管呼吸音</b>；X 线实变影内见支气管充气征', '首选<b>青霉素 G</b>']) + warn('支持治疗', '不用阿司匹林或其他解热镇痛药，以免大汗脱水、干扰真实热型'),
    bugs: '<h2>病原—痰—影像—首选药</h2>' + tb(['病原', '痰', '影像', '首选药'], BUG.map(function (b) { return ['<b>' + b[0] + '</b>', b[2], b[3], b[4]]; })) + tip('支原体用药', '没有细胞壁，<b>青霉素、头孢无效</b>，首选大环内酯类（2024-01 考过）'),
    xray: '<h2>胸片特点</h2>' + ul(['肺链：大叶实变，无空洞；消散期可有“假空洞”', '金葡：早期空洞、液气囊腔、脓胸，影像变化快', '克雷伯：叶间隙弧形下坠、蜂窝状脓肿', '支原体：下叶间质性、斑片影，体征少，3～4 周可自行消散']),
    curb: '<h2>CURB-65 与重症肺炎</h2>' + tb(['字母', '指标'], [['C', '意识障碍'], ['U', '尿素氮 >7 mmol/L'], ['R', '呼吸 ≥30 次/分'], ['B', '收缩压 <90 或舒张压 ≤60 mmHg'], ['65', '年龄 ≥65 岁']]) + ul(['0～1 分门诊；2 分建议住院或严格随访；3～5 分住院', '重症：<b>1 条主要标准</b>或 <b>≥3 条次要标准</b>', '主要标准：机械通气；液体复苏后仍需血管活性药']),
    treat: '<h2>经验治疗、评价与停药</h2>' + ul(['首剂抗菌药越早越好；初始治疗后 <b>72 小时</b>评价', '停药：热退 <b>2～3 天</b>且主要呼吸道症状明显改善；不看阴影是否完全吸收', '疗程：轻中度 5～7 天；非典型病原体 10～14 天；金葡、铜绿、克雷伯、厌氧菌 14～21 天', '3 天后仍不退热或降而复升：肺外感染（脓胸、心包炎、关节炎）、耐药、误诊、药物热']) + tip('CAP 与 HAP', 'HAP：入院时不存在、也不处于潜伏期，入院 <b>≥48 小时</b>后发生；常见铜绿假单胞菌、鲍曼不动杆菌、克雷伯菌、MRSA'),
    abs: '<h2>肺脓肿</h2>' + ul(['吸入性：最多见，厌氧菌为主；右肺多见（右主支气管粗、短、陡）', '仰卧：上叶后段、下叶背段；坐位：下叶后基底段', '血源性：<b>金黄色葡萄球菌</b>最常见，双肺外周多发（2024-01 考过）', '病程 10～14 天咳出大量脓臭痰，随后体温下降', '青霉素首选，疗程 <b>6～8 周</b>，直到脓腔和炎症消失']) + warn('手术指征', '内科治疗 3 个月以上脓腔不缩小或 >5 cm；大咯血；支气管胸膜瘘、脓胸；疑肺癌阻塞'),
    bron: '<h2>支气管扩张</h2>' + ul(['慢性咳嗽、大量脓痰、反复咯血；<b>固定而持久的局限性湿啰音</b>', '痰静置分四层：泡沫、浑浊黏液、脓性成分、坏死组织', '确诊首选<b>高分辨率 CT</b>：双轨征、印戒征', '感染或定植的重点菌：<b>铜绿假单胞菌</b>', '<b>干性支扩</b>：反复咯血为唯一症状']),
    hemo: '<h2>咯血的处理</h2>' + ul(['24 小时 >500 ml 或一次 >100 ml 为大咯血', '主要死因是<b>窒息</b>；取患侧卧位', '垂体后叶素：高血压、冠心病、心力衰竭、孕妇<b>禁用</b>', '反复大咯血、药物无效：支气管动脉栓塞术']) + warn('A2 题眼', '大咯血<b>突然停止</b> + 烦躁发绀 = 窒息，首要措施是解除气道阻塞')
  };
  var CURB = M.calc({ title: 'CURB-65 计算器', note: '第 10 版 p48；还要结合基础病、依从性综合判断', fields: [{ k: 'c', label: '意识障碍', t: 'chk', v: false }, { k: 'u', label: '尿素氮', t: 'num', v: 8, min: 1, max: 60, step: .1, unit: 'mmol/L' }, { k: 'r', label: '呼吸', t: 'num', v: 32, min: 8, max: 70, unit: '次/分' }, { k: 's', label: '收缩压', t: 'num', v: 110, min: 40, max: 240 }, { k: 'd', label: '舒张压', t: 'num', v: 70, min: 20, max: 150 }, { k: 'a', label: '年龄', t: 'num', v: 72, min: 14, max: 110 }],
    run: function (v) { if ([v.u, v.r, v.s, v.d, v.a].some(isNaN)) return '请填完整数字'; var h = []; if (v.c) h.push('C'); if (v.u > 7) h.push('U'); if (v.r >= 30) h.push('R'); if (v.s < 90 || v.d <= 60) h.push('B'); if (v.a >= 65) h.push('65'); var n = h.length; return '<b>' + n + ' 分</b>' + (n ? '（' + h.join('、') + '）' : '') + ' → <b>' + (n < 2 ? '门诊治疗' : n === 2 ? '建议住院，或严格随访下院外治疗' : '住院治疗') + '</b>'; } });
  var QUIZ = [
    { id: 'consol', q: '社区获得性肺炎最常见的致病菌是', o: ['肺炎支原体', '肺炎链球菌', '流感嗜血杆菌', '金黄色葡萄球菌', '肺炎克雷伯菌'], a: 1, why: '2024-01 回忆真题' },
    { id: 'consol', q: '肺炎链球菌肺炎实变期不会出现的体征是', o: ['语颤增强', '叩诊浊音', '支气管呼吸音', '过清音', '支气管语音增强'], a: 3, why: '过清音见于肺气肿' },
    { id: 'bugs', q: '男，68 岁，长期酗酒，突发寒战高热，咳砖红色胶冻状痰，胸片右上叶实变伴叶间隙下坠。最可能的病原体是', o: ['肺炎链球菌', '金黄色葡萄球菌', '肺炎克雷伯菌', '军团菌', '厌氧菌'], a: 2, why: '砖红色胶冻痰 + 叶间隙下坠是克雷伯菌肺炎的特点' },
    { id: 'bugs', q: '男，16 岁，低热、阵发性刺激性干咳 10 天，肺部体征不明显，胸片下叶斑片影，冷凝集试验 1:64。首选', o: ['青霉素 G', '头孢曲松', '阿奇霉素', '万古霉素', '甲硝唑'], a: 2, why: '支原体没有细胞壁，β-内酰胺类无效，首选大环内酯类' },
    { id: 'bugs', q: '高热伴相对缓脉、腹泻、低钠血症的肺炎，最可能是', o: ['军团菌肺炎', '肺炎链球菌肺炎', '支原体肺炎', '病毒性肺炎'], a: 0, why: '军团菌：高热、肌痛、相对缓脉，常有消化道和神经症状' },
    { id: 'xray', q: '胸片见多发空洞、液气囊腔，短期内变化快，近期有皮肤疖肿。最可能是', o: ['肺炎链球菌肺炎', '金黄色葡萄球菌肺炎', '支原体肺炎', '肺结核', '肺癌'], a: 1, why: '血源性金葡菌肺炎的典型影像' },
    { id: 'curb', q: 'CURB-65 评分不包括', o: ['意识障碍', '尿素氮', '呼吸频率', '体温', '年龄'], a: 3, why: '没有体温这一项' },
    { id: 'curb', q: '下列属于重症肺炎主要标准的是', o: ['呼吸频率 32 次/分', 'PaO₂/FiO₂ 230 mmHg', '需要气管插管机械通气', '多肺叶浸润', '尿素氮 8 mmol/L'], a: 2, why: '主要标准只有两条：机械通气、复苏后仍需血管活性药' },
    { id: 'treat', q: '肺炎停用抗菌药物的依据是', o: ['胸片阴影完全吸收', '血沉恢复正常', '热退 2～3 天且主要呼吸道症状明显改善', '白细胞正常后 2 周', '疗程满 1 个月'], a: 2, why: '影像吸收滞后于临床' },
    { id: 'treat', q: '肺炎链球菌肺炎用青霉素 2 天后体温正常，第 4 天又升到 39.2℃，左下胸叩诊浊音。首先考虑', o: ['青霉素剂量不足', '并发脓胸', '合并支原体感染', '肺结核', '药物热'], a: 1, why: '降而复升 + 局部浊音，先查胸腔积液、脓胸' },
    { id: 'abs', q: '血源性肺脓肿最常见的致病菌是', o: ['厌氧菌', '金黄色葡萄球菌', '铜绿假单胞菌', '大肠埃希菌', '肺炎链球菌'], a: 1, why: '2024-01 回忆真题；吸入性以厌氧菌为主' },
    { id: 'abs', q: '仰卧位误吸引起的肺脓肿，好发于', o: ['下叶后基底段', '上叶后段或下叶背段', '中叶', '左舌叶', '上叶尖段'], a: 1, why: '坐位才好发于下叶后基底段' },
    { id: 'abs', q: '急性肺脓肿抗菌药物治疗的疗程一般为', o: ['7～10 天', '2 周', '3～4 周', '6～8 周', '6 个月'], a: 3, why: '直到脓腔和炎症消失，仅残留条索影' },
    { id: 'bron', q: '支气管扩张合并感染时，最需要警惕、与肺功能下降关系最密切的细菌是', o: ['肺炎链球菌', '铜绿假单胞菌', '金黄色葡萄球菌', '大肠埃希菌'], a: 1, why: '2025-06 回忆真题' },
    { id: 'bron', q: '确诊支气管扩张首选的检查是', o: ['胸片', '支气管造影', '高分辨率 CT', '支气管镜', '痰培养'], a: 2, why: '双轨征、印戒征；支气管造影已被取代' },
    { id: 'bron', q: '所谓“干性支气管扩张”，指的是', o: ['只有干咳', '只有反复咯血', '痰量很少', '没有啰音', '没有症状'], a: 1, why: '反复咯血为唯一症状，多见于结核后上叶病变' },
    { id: 'hemo', q: '支扩大咯血，合并冠心病。止血不宜用', o: ['卡巴克络', '垂体后叶素', '酚妥拉明', '支气管动脉栓塞', '氨甲苯酸'], a: 1, why: '垂体后叶素收缩小动脉，高血压、冠心病、心衰、孕妇禁用' },
    { id: 'hemo', q: '大咯血病人突然咯血停止，烦躁、发绀、呼吸急促。首要措施是', o: ['静脉补液', '输血', '清除气道血块、保持通畅', '注射镇静药', '吸入支扩剂'], a: 2, why: '咯血窒息，先解除气道阻塞' }
  ];
  K.page({
    title: '肺炎、肺脓肿与支气管扩张图解', sub: '实变四期与体征、七种病原的痰色和胸片、CURB-65 与重症标准、经验用药与停药、肺脓肿三型、支扩四层痰、咯血处理',
    items: [
      { id: 'consol', name: '肺炎链球菌肺炎的四期', short: '实变四期', group: '肺炎', cap: '实变体征：语颤增强、浊音、支气管呼吸音', tourMs: 12500, draw: dConsol, html: HTML.consol },
      { id: 'bugs', name: '看痰猜病原', short: '痰与病原', group: '肺炎', cap: '铁锈色肺链，砖红胶冻克雷伯，脓血金葡，臭痰厌氧', tourMs: 11500, draw: dBugs, html: HTML.bugs },
      { id: 'xray', name: '四种肺炎的胸片', short: '胸片', group: '肺炎', cap: '有没有空洞、叶间隙下不下坠、体征和影像是否相称', tourMs: 12500, draw: dXray, html: HTML.xray },
      { id: 'curb', name: 'CURB-65 与重症标准', short: 'CURB-65', group: '肺炎', cap: '3 分及以上住院；1 条主要或 3 条次要标准为重症', tourMs: 12000, draw: dCurb, html: HTML.curb, widget: CURB },
      { id: 'treat', name: '经验治疗、评价与停药', short: '治疗', group: '肺炎', cap: '72 小时评价；热退 2～3 天可停药，不等阴影吸收', tourMs: 12500, draw: dTreat, html: HTML.treat },
      { id: 'abs', name: '肺脓肿三型', short: '肺脓肿', group: '化脓性疾病', cap: '吸入性厌氧菌、单发；血源性金葡菌、多发；疗程 6～8 周', tourMs: 12500, draw: dAbs, html: HTML.abs },
      { id: 'bron', name: '支气管扩张', short: '支扩', group: '化脓性疾病', cap: '高分辨率 CT 看双轨征、印戒征；警惕铜绿假单胞菌', tourMs: 13000, draw: dBron, html: HTML.bron },
      { id: 'hemo', name: '咯血分级与抢救', short: '咯血', group: '化脓性疾病', cap: '主要死因是窒息；垂体后叶素有四类人禁用', tourMs: 12500, draw: dHemo, html: HTML.hemo }
    ],
    tableName: '对照表',
    table: '<h2>三种化脓性或空洞性肺病</h2>' + tb(['', '肺脓肿', '支气管扩张', '空洞型肺结核'], [['起病', '急，高热寒战', '慢，反复发作', '慢，低热盗汗'], ['痰', '大量脓臭痰，可分层', '大量脓痰，静置分四层', '少，可带血'], ['部位', '上叶后段、下叶背段', '下叶、左舌叶', '上叶尖后段、下叶背段'], ['影像', '厚壁空洞 + 气液平面', '双轨征、印戒征', '薄壁或厚壁空洞，周围卫星灶'], ['确诊', '影像 + 细菌学', '高分辨率 CT', '痰抗酸杆菌、培养'], ['治疗', '抗菌 6～8 周 + 引流', '抗感染 + 排痰', '抗结核 6 个月']]),
    quiz: QUIZ
  });
})();
