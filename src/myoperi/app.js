/* 心肌病、心包炎与感染性心内膜炎图解：按人卫《内科学》第 10 版第三篇第六、九、十章（p275–287、p315–326）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, M = window.Med, C = K.C;

  /* ---------- 1 三种心肌病 ---------- */
  function dCm(g, q) {
    K.title(g, '三种心肌病：一个大、一个厚、一个硬', '第 10 版 p275–285');
    var D = [['扩张型', '心腔大、壁薄、收不动', C.blue, { lva: 45, lvw: 8, sept: 8, lvl: 112, la: 1.2, rva: 30, ra: 1.2, ef: .1 }], ['肥厚型', '室间隔厚、流出道窄', C.red, { lva: 17, lvw: 20, sept: 31, lvl: 88, la: 1.25, ef: .42 }], ['限制型', '心室不大但硬，双房很大', C.amber, { lva: 22, lvw: 15, sept: 14, lvl: 80, la: 1.6, ra: 1.55, ef: .26 }]], H = [];
    D.forEach(function (d, i) { var x = 24 + i * 306, G = S('g', null, g); S('rect', { x: x, y: 54, width: 298, height: 216, rx: 14, class: 'pc' }, G); K.text(G, x + 16, 82, d[0] + '心肌病', { size: 18, bold: true, color: d[2] }); var h = M.heart4(G, x + 152, 162, .7, d[3]); H.push(h); K.text(G, x + 149, 260, d[1], { size: 14.5, bold: true, anchor: 'middle' }); q.show(G, 200 + i * 1300); });
    var gr = K.grid(g, { x: 24, y: 282, cols: [118, 264, 264, 266], rh: 34, hh: 32, size: 13.5, head: ['', '扩张型 DCM', '肥厚型 HCM', '限制型 RCM'], hcolor: function (i) { return [null, C.blue, C.red, C.amber][i]; }, rows: [['超声', '左室大、弥漫性运动减弱、LVEF 低', '室壁 ≥15 mm，不对称肥厚，SAM', '双房显著扩大，充盈受限'], ['功能', '收缩不行', '舒张不行，流出道梗阻', '舒张不行，右心衰突出'], ['常见原因', '遗传、病毒、酗酒、化疗药', '常染色体显性遗传，肌小节蛋白', '心肌淀粉样变最常见'], ['治疗', '心衰四联药，必要时 ICD、CRT', 'β 受体拮抗剂；忌洋地黄、硝酸酯', '多数没有特效，对因治疗'], ['诊断首选', '超声心动图', '超声心动图', '超声；病因靠心肌活检']], color: function (r, c) { return c === 0 ? C.teal : r === 3 && c === 2 ? C.red : null; } });
    gr.cols.forEach(function (c, i) { if (i) q.show(c, 4300 + i * 1000); });
    q.show(K.text(g, 480, 508, '扩张型是“弥漫性”减弱；冠心病是“节段性”减弱', { size: 15.5, bold: true, anchor: 'middle', color: C.acc }), 8600);
    q.tick = function (t) { H.forEach(function (h) { h.beat(t, 1000); }); };
  }

  /* ---------- 2 肥厚型 ---------- */
  function dHcm(g, q) {
    K.title(g, '肥厚型心肌病：左室里的血越少，杂音越响', '第 10 版 p275–278');
    var A = S('g', null, g); S('rect', { x: 24, y: 54, width: 262, height: 262, rx: 14, class: 'pc' }, A); var H = M.heart4(A, 150, 172, .9, { lva: 17, lvw: 20, sept: 32, lvl: 92, la: 1.2, ef: .42 }); var ps = H.at('S'); K.text(A, 40, 80, '室间隔', { size: 14.5, bold: true, color: C.red }); K.text(A, 40, 98, '≥15 mm', { size: 14.5, bold: true, color: C.red }); S('path', { d: 'M76,106L' + (ps[0] - 4) + ',' + (ps[1] - 12), stroke: C.red, 'stroke-width': 1.8, 'marker-end': '' }, A); K.text(A, 270, 292, '收缩期二尖瓣前叶前移（SAM），', { size: 12.5, anchor: 'end', cls: 't-mut' }); K.text(A, 270, 308, '把流出道堵得更窄', { size: 12.5, anchor: 'end', cls: 't-mut' });
    // 动作与杂音
    var V = [['平卧', .46, C.mut, ''], ['站起来', .8, C.red, '回心血少'], ['瓦氏动作', .86, C.red, '回心血少'], ['含硝酸甘油', .95, C.red, '静脉扩张'], ['用洋地黄', 1, C.red, '收得更狠'], ['蹲下、抬腿', .22, C.green, '回心血多'], ['β 受体拮抗剂', .16, C.green, '收得轻、慢']], W = 640 / V.length, wave = [], r = M.rnd(7);
    S('rect', { x: 298, y: 54, width: 638, height: 158, rx: 14, class: 'pc' }, g); V.forEach(function (v, i) { var x = 304 + i * (W - 1.5), G = S('g', null, g), mid = 138, d = ''; for (var k = 0; k <= 34; k++) { var u = k / 34, a = Math.sin(u * Math.PI) * v[1] * 40 * (.84 + r() * .26); d += 'M' + (x + 14 + u * (W - 30)).toFixed(1) + ',' + (mid - a).toFixed(1) + 'V' + (mid + a).toFixed(1); } K.text(G, x + W / 2, 78, v[0], { size: v[0].length > 5 ? 12.5 : 14, bold: true, anchor: 'middle', color: v[2] === C.mut ? undefined : v[2] }); S('path', { d: d, stroke: v[2], 'stroke-width': 1.7 }, G); K.text(G, x + W / 2, 200, v[3], { size: 12.5, anchor: 'middle', cls: 't-mut' }); if (i) S('path', { d: 'M' + (x + 1) + ',64V202', stroke: 'var(--line)' }, G); wave.push(G); q.show(G, 500 + i * 750); });
    var up = K.card(g, 298, 222, 314, 94, '变响：左室缩小或收缩加强', '站立、瓦氏动作、硝酸甘油、正性肌力药、脱水、利尿过多', { color: C.red, size: 13.5, tsize: 15.5 }), dn = K.card(g, 622, 222, 314, 94, '变轻：左室充盈多或收缩减弱', '蹲下、抬高双腿、握拳、β 受体拮抗剂、维拉帕米', { color: C.green, size: 13.5, tsize: 15.5 }); q.show(up.g, 3800); q.show(dn.g, 5200);
    var a = K.card(g, 24, 328, 298, 0, '猝死（2024-12 考过）', ['青少年和运动员猝死的重要原因', '多由剧烈运动诱发', '高危：早发家族史、不明晕厥、室壁 ≥30 mm、反复非持续性室速 → 植入 ICD'], { color: C.red, size: 13.5, tsize: 16, gap: 4 }), b = K.card(g, 330, 328, 298, 0, '能用', ['首选 β 受体拮抗剂', '不行换维拉帕米或地尔硫䓬', '玛伐凯泰：LVEF ≥55% 的梗阻型', '合并房颤：一律抗凝，不用算评分'], { color: C.green, size: 13.5, tsize: 16, gap: 4 }), c = K.card(g, 636, 328, 300, 0, '不能用', ['洋地黄等正性肌力药', '硝酸酯等扩静脉药', '慎用：地平类、大量利尿剂', '避免脱水、过量饮酒'], { color: C.deep, size: 13.5, tsize: 16, gap: 4 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 6200 + i * 900); });
    var e = K.card(g, 24, a.bottom + 10, 912, 0, null, '压差 ≥30 mmHg 算梗阻；≥50 且药物无效，做室间隔减容。杂音在胸骨左缘第 3～4 肋间，不向颈部传', { color: C.acc, size: 14.5 }); q.show(e.g, 8900);
    q.tick = function (t) { H.beat(t, 950); };
  }

  /* ---------- 3 急性心包炎 ---------- */
  function dPeri(g, q) {
    K.title(g, '急性心包炎：换个姿势就不那么痛，心电图处处抬高', '第 10 版 p315–317');
    var up = M.beat({ st: .22, conc: 1, t: .34, pr: .16 }), dn = M.beat({ p: -.1, q: 0, r: .12, s: .8, st: -.16, t: -.26 }), v1 = M.beat({ r: .25, s: .9, st: -.12, t: -.1 }), mi = M.beat({ q: .3, r: .7, st: .34, dome: 1, t: .3 }), rec = M.beat({ st: -.2, t: -.12 });
    var P1 = S('g', null, g), P2 = S('g', null, g); S('rect', { x: 24, y: 54, width: 540, height: 150, rx: 14, fill: K.mix(C.green, 6), stroke: K.mix(C.green, 50) }, P1); K.text(P1, 40, 78, '急性心包炎：弓背向下，除 aVR、V₁ 外都抬高', { size: 15, bold: true, color: C.green }); [['Ⅰ', up], ['Ⅱ', up], ['V₅', up], ['aVR', dn], ['V₁', v1]].forEach(function (l, i) { M.lead(P1, 34 + i * 104, 88, 100, 106, l[0], l[1], { hl: i < 3 ? C.green : null, sec: 1.5, rr: .8, mv: 36, mid: .7 }); });
    S('rect', { x: 574, y: 54, width: 362, height: 150, rx: 14, fill: K.mix(C.red, 6), stroke: K.mix(C.red, 50) }, P2); K.text(P2, 590, 78, '下壁心梗：弓背向上，只在几个导联', { size: 15, bold: true, color: C.red }); [['Ⅱ', mi], ['aVF', mi], ['aVL', rec]].forEach(function (l, i) { M.lead(P2, 584 + i * 116, 88, 112, 106, l[0], l[1], { hl: i < 2 ? C.red : C.blue, sec: 1.5, rr: .8, mv: 36, mid: .74 }); }); q.show(P1, 200); q.show(P2, 1700);
    var gr = K.grid(g, { x: 24, y: 216, cols: [128, 392, 392], rh: 28, hh: 30, size: 14, head: ['胸痛', '急性心包炎', '急性心肌梗死'], hcolor: function (i) { return [null, C.green, C.red][i]; }, rows: [['加重', '深呼吸、咳嗽、平卧、吞咽', '与呼吸、体位无关'], ['缓解', '坐起、身体前倾', '不缓解'], ['PR 段', '压低（aVR、V₁ 除外）', '一般不变'], ['Q 波', '没有', '有病理性 Q 波'], ['发病前', '上呼吸道感染', '冠心病危险因素']] }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 3000 + i * 900); });
    var a = K.card(g, 24, 400, 298, 0, '最有诊断价值：心包摩擦音', ['胸骨左缘第 3～4 肋间，抓刮样，三相', '屏住呼吸还有（胸膜摩擦音会消失）', '积液多了就听不到'], { color: C.purple, size: 13.5, tsize: 15.5, gap: 4 }), b = K.card(g, 330, 400, 298, 0, '病因', ['最常见：病毒', '结核：积液多，常留下缩窄', '其他：肿瘤、尿毒症、心梗后、化脓'], { color: C.teal, size: 13.5, tsize: 15.5, gap: 4 }), c = K.card(g, 636, 400, 300, 0, '治疗', ['卧床，阿司匹林 750～1000 mg 每日 3 次，或布洛芬', '可加秋水仙碱；激素只留给无效者'], { color: C.orange, size: 13.5, tsize: 15.5, gap: 4 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 5600 + i * 1100); });
  }

  /* ---------- 4 心脏压塞 ---------- */
  function dTamp(g, q) {
    K.title(g, '心脏压塞：Beck 三联征，先抽液再说', '第 10 版 p317–318');
    var A = S('g', null, g); S('rect', { x: 24, y: 54, width: 262, height: 262, rx: 14, class: 'pc' }, A); var H = M.heart4(A, 158, 172, .82, { lvl: 88 }); var sac = S('path', { d: '', fill: K.mix(C.blue, 34), stroke: K.mix(C.amber, 75), 'stroke-width': 3 }, H.under); var lb = K.text(A, 155, 302, '', { size: 14.5, bold: true, anchor: 'middle', color: C.blue, cls: 'halo' });
    var B = [['低血压', '每搏量掉下来，脉压小', C.red], ['颈静脉怒张', '血回不来', C.purple], ['心音遥远', '隔着一层水', C.blue]]; B.forEach(function (b, i) { var x = 298 + i * 214, G = S('g', null, g); S('rect', { x: x, y: 54, width: 206, height: 70, rx: 12, fill: K.mix(b[2], 10), stroke: b[2], 'stroke-width': 1.8 }, G); K.text(G, x + 103, 84, b[0], { size: 18, bold: true, anchor: 'middle', color: b[2] }); K.text(G, x + 103, 108, b[1], { size: 13, anchor: 'middle' }); q.show(G, 2600 + i * 700); });
    // 奇脉
    var P = S('g', null, g); S('rect', { x: 298, y: 134, width: 420, height: 182, rx: 14, class: 'pc' }, P); K.text(P, 314, 158, '奇脉：吸气时收缩压下降 ≥10 mmHg', { size: 15, bold: true, color: C.red }); [[352, '吸气'], [470, '呼气'], [588, '吸气']].forEach(function (z, i) { if (z[1] === '吸气') S('rect', { x: z[0], y: 168, width: 112, height: 128, fill: C.blue, 'fill-opacity': .12 }, P); K.text(P, z[0] + 56, 310, z[1], { size: 13, bold: true, anchor: 'middle', color: z[1] === '吸气' ? C.blue : undefined }); }); [[100, 190], [84, 214], [60, 252]].forEach(function (v) { K.text(P, 340, v[1] + 4, '' + v[0], { size: 12.5, anchor: 'end' }); }); S('path', { d: 'M348,190H706M348,214H706', stroke: 'var(--grid)', 'stroke-dasharray': '4 4' }, P); var id = 'pp1', cp = S('clipPath', { id: id }, P), cr = S('rect', { x: 346, y: 160, width: 0, height: 150 }, cp), d = ''; for (var i = 0; i <= 356; i++) { var u = (i % 26) / 26, insp = (i < 118 || i > 236) ? Math.sin(((i > 236 ? i - 236 : i) / 118) * Math.PI) : 0, amp = 62 - 27 * insp, v2 = u < .22 ? u / .22 : u < .42 ? 1 - (u - .22) * 1.6 : u < .5 ? .68 + (u - .42) * .6 : .73 * (1 - (u - .5) * 2); d += (i ? 'L' : 'M') + (350 + i) + ',' + (252 - v2 * amp).toFixed(1); } S('path', { d: d, stroke: C.red, 'stroke-width': 2.6, fill: 'none', 'clip-path': 'url(#pp1)' }, P); q.show(P, 4300);
    // 快慢
    var V = S('g', null, g); S('rect', { x: 728, y: 134, width: 208, height: 182, rx: 14, class: 'pc' }, V); K.text(V, 744, 158, '看速度，不只看量', { size: 15, bold: true, color: C.amber }); var b1 = S('rect', { x: 772, width: 44, rx: 5, fill: K.mix(C.red, 55), stroke: C.red }, V), b2 = S('rect', { x: 858, width: 44, rx: 5, fill: K.mix(C.green, 45), stroke: C.green }, V); K.text(V, 794, 286, '急性', { size: 13.5, bold: true, anchor: 'middle' }); K.text(V, 794, 304, '200 ml 就压塞', { size: 12, anchor: 'middle', color: C.red }); K.text(V, 880, 286, '慢性', { size: 13.5, bold: true, anchor: 'middle' }); K.text(V, 880, 304, '2000 ml 可无事', { size: 12, anchor: 'middle', color: C.green }); q.show(V, 5600);
    // 电交替
    var E = S('g', null, g); K.text(E, 24, 340, '心电图：低电压，电交替（一高一低）', { size: 14.5, bold: true, color: C.green }); var bh = M.beat({ r: .62, s: .16, t: .14 }), bl = M.beat({ r: .3, s: .08, t: .07 }), bt = []; for (i = 0; i < 9; i++) bt.push([.2 + i * .56, i % 2 ? bl : bh]); var st = M.strip(E, { x: 24, y: 350, w: 450, h: 74, sec: 5.2, mv: 64, mid: .74, beats: bt, sweep: 5200 }); q.show(E, 6400);
    var s1 = K.card(g, 484, 328, 452, 96, '其他线索', ['胸片：烧瓶心，肺野却清晰', 'Ewart 征：左肩胛下浊音 + 支气管呼吸音；Kussmaul 征'], { color: C.teal, size: 14, tsize: 15.5, gap: 4 }); q.show(s1.g, 7000);
    var a = K.card(g, 24, 434, 450, 0, '处理', ['立即超声引导下心包穿刺引流（最简单有效）', '伴休克：扩容、升压'], { color: C.green, size: 14.5, tsize: 16, gap: 4 }), b = K.card(g, 484, 434, 452, 0, '别做', ['别利尿、别扩血管：回心血会更少', '别等胸片和心电图齐了才动手，超声就够'], { color: C.red, size: 14.5, tsize: 16, gap: 4 }); K.equalize([a, b]); q.show(a.g, 8000); q.show(b.g, 9000);
    q.tick = function (t) { var k = Sh.ease((t - 500) / 3600), w = 6 + 22 * k; H.p.lva = 27 - 8 * k; H.p.rva = 21 - 9 * k; H.p.ef = .32 - .12 * k; H.beat(t, 900 - 340 * k); var L = -32 - w, R = 74 + w, B2 = 108 + w; sac.setAttribute('d', 'M' + (L + 8) + ',-26C' + (L - 12) + ',30 ' + (L + 14) + ',' + (B2 - 8) + ' 30,' + B2 + 'C' + (R - 6) + ',' + (B2 - 4) + ' ' + (R + 12) + ',34 ' + (R - 4) + ',-26C' + (R - 14) + ',-68 ' + (L + 18) + ',-68 ' + (L + 8) + ',-26Z'); lb.textContent = k < .15 ? '心包里正常 15～50 ml' : k < .95 ? '积液增多……' : '心室被压住，撑不开'; cr.setAttribute('width', (Sh.clamp((t - 4400) / 3000, 0, 1) * 366).toFixed(1)); var h1 = 26 * Sh.ease((t - 5800) / 700), h2 = 96 * Sh.ease((t - 5800) / 1600); b1.setAttribute('y', 270 - h1); b1.setAttribute('height', h1); b2.setAttribute('y', 270 - h2); b2.setAttribute('height', h2); st.tick(t - 6500); };
  }

  /* ---------- 5 缩窄与限制 ---------- */
  function dCon(g, q) {
    K.title(g, '缩窄性心包炎和限制型心肌病：壳硬还是肉硬', '第 10 版 p284–285、p318–320');
    var A = S('g', null, g), B = S('g', null, g); S('rect', { x: 24, y: 54, width: 226, height: 208, rx: 14, class: 'pc' }, A); S('rect', { x: 710, y: 54, width: 226, height: 208, rx: 14, class: 'pc' }, B); var H1 = M.heart4(A, 140, 158, .7, { lva: 22, rva: 16, lvl: 84, la: 1.1, ra: 1.15, ef: .24 }), H2 = M.heart4(B, 826, 158, .7, { lva: 21, lvw: 16, sept: 15, lvl: 80, la: 1.6, ra: 1.55, ef: .22 }); S('path', { d: 'M-20,-10C-48,34 -24,92 32,102C78,94 92,38 70,-10', fill: 'none', stroke: '#e9d9a0', 'stroke-width': 10, 'stroke-linecap': 'round' }, H1.over); S('path', { d: 'M-20,-10C-48,34 -24,92 32,102C78,94 92,38 70,-10', fill: 'none', stroke: '#fff', 'stroke-width': 4, 'stroke-dasharray': '3 9' }, H1.over); K.text(A, 137, 80, '缩窄性心包炎', { size: 16.5, bold: true, anchor: 'middle', color: C.amber }); K.text(A, 137, 250, '心包增厚、钙化', { size: 14, bold: true, anchor: 'middle' }); K.text(B, 823, 80, '限制型心肌病', { size: 16.5, bold: true, anchor: 'middle', color: C.purple }); K.text(B, 823, 250, '心肌僵硬，双房很大', { size: 14, bold: true, anchor: 'middle' }); q.show(A, 200); q.show(B, 1200);
    // 压力曲线
    var ch = K.chart(g, { x: 326, y: 84, w: 350, h: 134, x0: 0, x1: 10, y0: 0, y1: 60, yticks: [[20, '20'], [40, '40']], grid: true, ylabel: '右室压', series: [{ pts: (function () { var p = []; for (var c = 0; c < 2; c++) { var o = c * 5; p.push([o, 20], [o + .5, 46], [o + 1.2, 48], [o + 1.7, 12], [o + 1.95, 4], [o + 2.4, 18], [o + 3, 20], [o + 4.9, 20.6]); } return p; })(), color: C.red, width: 3.6 }] }); K.text(g, 485, 76, '共同点：舒张早期下陷，后面拉平（平方根样）', { size: 14, bold: true, anchor: 'middle' }); K.text(g, 485, 250, '都有颈静脉怒张、肝大、腹水、水肿，Kussmaul 征阳性', { size: 13.5, bold: true, anchor: 'middle', color: C.teal });
    var gr = K.grid(g, { x: 24, y: 274, cols: [142, 385, 385], rh: 28, hh: 30, size: 14, head: ['怎么分', '缩窄性心包炎', '限制型心肌病'], hcolor: function (i) { return [null, C.amber, C.purple][i]; }, rows: [['常见病因', '结核（我国最常见）、特发性、放疗、心脏手术', '心肌淀粉样变最常见'], ['听诊', '心包叩击音，心音弱', '第四心音奔马律'], ['CT、MRI', '心包增厚、钙化', '心包正常，心肌增厚、延迟强化'], ['双心房', '轻度增大', '显著扩大'], ['肺动脉收缩压', '通常不高', '常 >50 mmHg'], ['确诊', '影像看心包；右心导管', '心内膜心肌活检'], ['治疗', '尽早心包切除，可以治好', '多数对症，预后差']], color: function (r, c) { return (r === 2 || r === 6) && c === 1 ? C.red : c === 0 ? C.teal : null; } }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 3400); }); gr.rows.forEach(function (r, i) { q.show(r, 3600 + i * 700); });
    var e = K.text(g, 480, 521, '2025-06 考过这两个病的鉴别；还要想到肝硬化：腹水而颈静脉怒张，先查心包', { size: 14.5, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 9000);
    q.tick = function (t) { H1.beat(t, 760); H2.beat(t, 760); ch.to((t - 1600) / 2600 * 10, false); };
  }

  /* ---------- 6 IE 表现 ---------- */
  function dIe(g, q) {
    K.title(g, '感染性心内膜炎：发热 + 杂音变化 + 小栓子到处跑', '第 10 版 p321–322');
    var A = S('g', null, g); S('rect', { x: 24, y: 54, width: 262, height: 262, rx: 14, class: 'pc' }, A); var H = M.left(A, 152, 168, .98, { mr: .8, la: 1.25 }); var vg = S('g', null, H.over), vv = []; [[14, 6, 9], [24, 14, 7], [32, 4, 8], [20, -4, 6]].forEach(function (v) { vv.push(S('circle', { cx: v[0] + 24, cy: v[1] + 6, r: v[2], fill: '#d8b45a', stroke: '#7a5410', 'stroke-width': 1.4 }, vg)); }); K.text(A, 40, 80, '瓣膜上长赘生物', { size: 15.5, bold: true, color: C.amber }); K.text(A, 155, 302, '瓣膜被破坏 → 关闭不全 → 心衰', { size: 13.5, bold: true, anchor: 'middle', color: C.red, cls: 'halo' });
    var em = []; for (var i = 0; i < 4; i++) em.push(S('circle', { r: 4.4, fill: '#d8b45a', stroke: '#7a5410' }, A));
    // 五个体征
    var Z = [['瘀点', '锁骨上皮肤、口腔、睑结膜', '', C.red], ['甲下线状出血', '指甲、趾甲下', '', C.red], ['Osler 结节', '指、趾垫，豌豆大', '痛', C.purple], ['Janeway 损害', '手掌、足底，1～4 mm', '不痛', C.blue], ['Roth 斑', '视网膜，中心发白', '', C.orange]], R = M.rnd(5);
    Z.forEach(function (z, i) { var x = 298 + i * 129, G = S('g', null, g), cx = x + 61, cy = 112; S('rect', { x: x, y: 54, width: 122, height: 178, rx: 14, class: 'pc' }, G);
      if (i === 0) { S('path', { d: 'M' + (cx - 44) + ',' + cy + 'C' + (cx - 20) + ',' + (cy - 30) + ' ' + (cx + 20) + ',' + (cy - 30) + ' ' + (cx + 44) + ',' + cy + 'C' + (cx + 20) + ',' + (cy + 32) + ' ' + (cx - 20) + ',' + (cy + 32) + ' ' + (cx - 44) + ',' + cy + 'Z', fill: '#f3c4bd', stroke: 'var(--skin-edge)', 'stroke-width': 2 }, G); S('circle', { cx: cx, cy: cy - 6, r: 13, fill: 'url(#g-hair)' }, G); for (var k = 0; k < 6; k++) S('circle', { cx: cx - 24 + k * 10, cy: cy + 14 + (k % 2) * 4, r: 2.6, fill: '#b3162a' }, G); }
      if (i === 1) { S('rect', { x: cx - 24, y: cy - 34, width: 48, height: 74, rx: 22, fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 2 }, G); S('rect', { x: cx - 16, y: cy - 28, width: 32, height: 42, rx: 12, fill: '#f8d9d2', stroke: 'var(--skin-edge)' }, G); [-8, 0, 7].forEach(function (d, j) { S('path', { d: 'M' + (cx + d) + ',' + (cy - 18 + j * 5) + 'v18', stroke: '#8c1023', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, G); }); }
      if (i === 2) { S('rect', { x: cx - 24, y: cy - 34, width: 48, height: 74, rx: 22, fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 2 }, G); S('ellipse', { cx: cx, cy: cy - 8, rx: 11, ry: 10, fill: '#a23a63', stroke: '#6d1c3f', 'stroke-width': 1.6 }, G); }
      if (i === 3) { S('rect', { x: cx - 26, y: cy - 6, width: 52, height: 46, rx: 14, fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 2 }, G); [-20, -7, 6, 19].forEach(function (d, j) { S('rect', { x: cx + d - 6, y: cy - 38 + (j === 0 || j === 3 ? 7 : 0), width: 12, height: 40, rx: 6, fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 2 }, G); }); S('rect', { x: cx - 24, y: cy - 4, width: 48, height: 14, fill: 'var(--skin)' }, G); [[-12, 14], [4, 22], [13, 12]].forEach(function (p) { S('circle', { cx: cx + p[0], cy: cy + p[1], r: 4, fill: '#c0263a' }, G); }); }
      if (i === 4) { S('circle', { cx: cx, cy: cy, r: 36, fill: '#c9562e' }, G); S('circle', { cx: cx - 14, cy: cy, r: 8, fill: '#ffe3a8' }, G); S('path', { d: 'M' + (cx - 14) + ',' + cy + 'q14,-22 40,-20M' + (cx - 14) + ',' + cy + 'q16,20 38,20', stroke: '#6d1328', 'stroke-width': 3, fill: 'none' }, G); S('ellipse', { cx: cx + 12, cy: cy - 2, rx: 10, ry: 7, fill: '#8c1023' }, G); S('ellipse', { cx: cx + 12, cy: cy - 2, rx: 4, ry: 3, fill: '#fff' }, G); }
      K.text(G, cx, 172, z[0], { size: z[0].length > 7 ? 13.5 : 15.5, bold: true, anchor: 'middle', color: z[3] }); K.para(G, cx, 192, z[1], { size: 12.5, width: 108, anchor: 'middle' }); if (z[2]) K.pill(G, x + 74, 74, z[2], { color: z[3], size: 12.5 }); q.show(G, 2000 + i * 800); });
    var w = K.card(g, 298, 242, 638, 74, null, ['Osler 疼（免疫反应，亚急性多）；Janeway 不疼（小栓子，急性多）', '发热最常见（2024-01 考过），几乎人人都有；85% 有杂音'], { color: C.acc, size: 14.5, gap: 4 }); q.show(w.g, 6000);
    var gr = K.grid(g, { x: 24, y: 328, cols: [120, 264, 264, 264], rh: 32, hh: 32, size: 14, head: ['', '亚急性', '急性', '静脉吸毒者'], hcolor: function (i) { return [null, C.blue, C.red, C.purple][i]; }, rows: [['最常见的菌', '草绿色链球菌', '金黄色葡萄球菌', '金黄色葡萄球菌'], ['瓣膜', '原来就有病（二尖瓣脱垂、先心病）', '可以是正常瓣膜', '三尖瓣，栓到肺'], ['起病', '数周～数月，低热、消瘦、贫血', '数天，高热寒战', '高热、咳嗽、胸痛']], color: function (r, c) { return r === 0 && c ? C.acc : null; } }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 6600 + i * 600); });
    var e = K.card(g, 24, 466, 912, 0, null, '并发症：心力衰竭最常见（主动脉瓣受损最多）；体循环栓塞以脑最多，右心的栓子到肺。慢性病容 + 脾大 + 血尿也要想到它', { color: C.teal, size: 14 }); q.show(e.g, 9200);
    q.tick = function (t) { H.beat(t, 820); vv.forEach(function (v, k) { v.setAttribute('transform', 'translate(' + (2 * Math.sin(t / 90 + k)).toFixed(1) + ',' + (2 * Math.cos(t / 110 + k)).toFixed(1) + ')'); }); em.forEach(function (c, k) { var u = ((t / 2600 + k * .25) % 1), a = H.at ? null : null; var x0 = 130, y0 = 176; c.setAttribute('cx', (x0 - 4 + u * 10).toFixed(1)); c.setAttribute('cy', (y0 - u * 118).toFixed(1)); c.setAttribute('opacity', u < .06 || u > .94 ? 0 : 1); }); };
  }

  /* ---------- 7 IE 诊治 ---------- */
  function dIeT(g, q) {
    K.title(g, '心内膜炎诊断靠两样：血培养和超声', '第 10 版 p322–326');
    var A = S('g', null, g); S('rect', { x: 24, y: 54, width: 450, height: 142, rx: 14, class: 'pc' }, A); K.text(A, 40, 80, '血培养：先抽血，后用药', { size: 16, bold: true, color: C.red }); S('path', { d: 'M56,142H442', stroke: 'var(--mut)', 'stroke-width': 3 }, A); var tb0 = []; [0, 1, 2].forEach(function (i) { var x = 70 + i * 104, G = S('g', null, A); S('rect', { x: x - 11, y: 98, width: 22, height: 38, rx: 6, fill: K.mix(C.red, 40), stroke: C.red }, G); S('rect', { x: x - 7, y: 91, width: 14, height: 9, rx: 2, fill: 'var(--mut)' }, G); K.text(G, x, 162, '第 ' + (i + 1) + ' 次', { size: 13, bold: true, anchor: 'middle' }); tb0.push(G); q.show(G, 500 + i * 600); }); [122, 226].forEach(function (x) { K.text(A, x, 128, '1 小时', { size: 12, anchor: 'middle', cls: 't-mut' }); }); var ab = K.box(A, 336, 100, 122, 34, '再给抗生素', { color: C.green, size: 14.5 }); q.show(ab, 2400); K.text(A, 40, 184, '每次 20 ml，换部位，需氧 + 厌氧；不用等发热', { size: 13.5, bold: true });
    var B = S('g', null, g); S('rect', { x: 484, y: 54, width: 452, height: 142, rx: 14, class: 'pc' }, B); K.text(B, 500, 80, '超声：先经胸，不清楚就经食管', { size: 16, bold: true, color: C.blue }); [['经胸 TTE', .75, C.blue], ['经食管 TEE', .96, C.red]].forEach(function (r, i) { var y = 96 + i * 34; K.text(B, 500, y + 18, r[0], { size: 14, bold: true }); S('rect', { x: 596, y: y + 3, width: 270, height: 20, rx: 5, fill: 'var(--pan2)' }, B); r.push(S('rect', { x: 596, y: y + 3, width: 0, height: 20, rx: 5, fill: K.mix(r[2], 55) }, B)); K.text(B, 876, y + 19, Math.round(r[1] * 100) + '%', { size: 15, bold: true, color: r[2] }); B['r' + i] = r; }); K.text(B, 500, 184, '小于 3 mm 的赘生物、人工瓣、瓣周脓肿：要经食管', { size: 13.5, bold: true }); q.show(B, 2800);
    var J = [['主要标准', ['血培养阳性（典型菌 2 次，或持续阳性）', '影像见赘生物、脓肿、瓣膜穿孔'], C.red], ['次要标准', ['易患因素；体温 >38 ℃；其他病原证据', '栓塞播散，含 Janeway 损害', '免疫现象：Osler 结节、Roth 斑、肾炎'], C.amber]]; var c1 = K.card(g, 24, 208, 298, 0, J[0][0], J[0][1], { color: J[0][2], size: 13.5, tsize: 16, gap: 4 }), c2 = K.card(g, 330, 208, 298, 0, J[1][0], J[1][1], { color: J[1][2], size: 13.5, tsize: 16, gap: 4 }), c3 = K.card(g, 636, 208, 300, 0, '怎么算确诊', ['2 主；1 主 + 3 次；5 次', '疑诊：1 主 + 1～2 次，或 3～4 次'], { color: C.green, size: 14.5, tsize: 16, gap: 4 }); K.equalize([c1, c2, c3]); [c1, c2, c3].forEach(function (k, i) { q.show(k.g, 3800 + i * 900); });
    var y = c1.bottom + 10, gr = K.grid(g, { x: 24, y: y, cols: [178, 344], rh: 27, hh: 28, size: 13.5, head: ['病原体', '首选'], rows: [['草绿色链球菌', '青霉素 G、头孢曲松；耐药加庆大霉素'], ['葡萄球菌（敏感）', '氯唑西林或头孢唑林'], ['耐甲氧西林葡萄球菌', '万古霉素'], ['肠球菌', '氨苄西林 + 头孢曲松或氨基糖苷类'], ['真菌', '两性霉素 B，尽早手术']], color: function (r, c) { return c === 0 ? C.blue : null; } }); q.show(gr.g, 6400);
    var d1 = K.card(g, 556, y, 380, 0, '用药六个字：早、足、长、静、杀、联', ['自体瓣膜 2～6 周，人工瓣 6～8 周'], { color: C.purple, size: 13.5, tsize: 15.5, gap: 4 }), d2 = K.card(g, 556, d1.bottom + 8, 380, 0, '该手术了', ['急性重度反流致肺水肿、休克：24 小时内', '感染控制不住、瓣周脓肿、真菌：7 天内', '栓塞过且赘生物 >10 mm：7 天内'], { color: C.red, size: 13.5, tsize: 15.5, gap: 3 }); q.show(d1.g, 7600); q.show(d2.g, 8600);
    q.tick = function (t) { [0, 1].forEach(function (i) { var r = B['r' + i]; r[3].setAttribute('width', (270 * r[1] * Sh.ease((t - 3000 - i * 300) / 900)).toFixed(1)); }); };
  }
  var wDuke = M.calc({
    title: 'Duke 标准计分', note: '第 10 版 p324 表 3-10-1（2023 年版标准）',
    fields: [{ k: 'a', label: '血培养阳性（达到主要标准）', t: 'chk', v: true }, { k: 'b', label: '影像见赘生物、脓肿、穿孔等', t: 'chk', v: false }, { k: 'n', label: '次要标准个数', t: 'num', v: 3, min: 0, max: 5, step: 1, unit: '个' }],
    run: function (v) { var m = (v.a ? 1 : 0) + (v.b ? 1 : 0), n = v.n || 0; if (m >= 2 || (m === 1 && n >= 3) || n >= 5) return '<b>确诊</b>（' + m + ' 主 ' + n + ' 次）'; if ((m === 1 && n >= 1) || n >= 3) return '<b>疑诊</b>（' + m + ' 主 ' + n + ' 次）：重复血培养，做经食管超声'; return '暂不符合（' + m + ' 主 ' + n + ' 次）'; }
  });

  var tb = M.tb, ul = M.ul, tip = M.tip, warn = M.warn;
  var HTML = {
    cm: '<h2>三种心肌病</h2>' + tb(['', '扩张型', '肥厚型', '限制型'], [['心腔', '大', '小或正常', '不大'], ['室壁', '薄', '厚（室间隔）', '僵硬'], ['功能', '收缩差', '舒张差 + 梗阻', '舒张差'], ['心房', '大', '左房大', '<b>双房显著大</b>']]) + tip('扩心病与冠心病', '扩心病弥漫性减弱；冠心病节段性减弱'),
    hcm: '<h2>肥厚型心肌病</h2>' + ul(['常染色体显性遗传；成人室壁 ≥15 mm（有家族史 ≥13 mm）', '杂音：胸骨左缘 3～4 肋间收缩期喷射性', '<b>变响</b>：站立、瓦氏动作、硝酸甘油、正性肌力药', '<b>变轻</b>：下蹲、抬腿、β 受体拮抗剂']) + warn('真题', '2024-12：青少年及运动员猝死的常见原因；猝死最常见的诱因是剧烈运动') + tip('用药', '首选 β 受体拮抗剂；忌洋地黄、硝酸酯'),
    peri: '<h2>急性心包炎</h2>' + ul(['最常见病因：病毒', '胸痛：深呼吸、咳嗽、平卧加重，<b>坐位前倾减轻</b>', '最有价值的体征：<b>心包摩擦音</b>', '心电图：除 aVR、V₁ 外 ST 段<b>弓背向下</b>抬高，PR 段压低']) + tip('与心梗', '心梗弓背向上，只在相邻导联，有 Q 波和对应性改变'),
    tamp: '<h2>心脏压塞</h2>' + ul(['<b>Beck 三联征</b>：低血压、心音低弱、颈静脉怒张', '<b>奇脉</b>：吸气时收缩压下降 ≥10 mmHg', '心电图：低电压、电交替；胸片：烧瓶心', '超声：右房、右室舒张期塌陷']) + warn('处理', '立即心包穿刺引流；不用利尿剂、扩血管药'),
    con: '<h2>缩窄性心包炎与限制型心肌病</h2>' + tb(['', '缩窄', '限制'], [['病因', '结核', '淀粉样变'], ['听诊', '<b>心包叩击音</b>', 'S₄ 奔马律'], ['影像', '<b>心包增厚钙化</b>', '心包正常'], ['活检', '—', '金标准'], ['治疗', '心包切除', '对症']]) + warn('真题', '2025-06 考过两者的鉴别'),
    ie: '<h2>感染性心内膜炎表现</h2>' + ul(['<b>发热</b>：最常见；弛张热', '杂音：85%，强度或性质改变、新出现', '周围体征：瘀点、甲下出血、Osler（痛）、Janeway（不痛）、Roth 斑', '栓塞：脑最多；三尖瓣的栓到肺']) + tip('病原体', '亚急性：草绿色链球菌；急性和静脉吸毒：金黄色葡萄球菌'),
    iet: '<h2>诊断与治疗</h2>' + ul(['血培养：用药前，每隔 1 小时 1 次，共 3 次，每次 20 ml', '超声：经胸 → 经食管（敏感性 96%）', '确诊：2 主；1 主 3 次；5 次', '抗生素：早期、联合、足量、长程、静脉、杀菌；自体瓣膜 2～6 周，人工瓣 6～8 周']) + tip('手术', '难治性心衰、感染控制不住（脓肿、真菌）、栓塞高危（>10 mm）')
  };
  var QUIZ = [
    { id: 'cm', q: '扩张型心肌病的超声特征是', o: ['室间隔不对称肥厚', '左室扩大、室壁运动弥漫性减弱', '节段性室壁运动异常', '双房显著扩大、心室不大', '心包增厚钙化'], a: 1, why: '节段性减弱提示冠心病' },
    { id: 'cm', q: '我国扩张型心肌病的常见获得性原因是', o: ['长期大量饮酒', '高钙饮食', '链球菌感染', '缺铁', '高尿酸'], a: 0, why: '教材 p278：嗜酒是我国 DCM 的常见病因' },
    { id: 'hcm', q: '青少年运动时猝死，最可能的基础病是', o: ['冠心病', '肥厚型心肌病', '二尖瓣狭窄', '心包炎', '房间隔缺损'], a: 1, why: '2024-12 考过' },
    { id: 'hcm', q: '使肥厚型梗阻性心肌病杂音增强的是', o: ['下蹲', '抬高下肢', '含服硝酸甘油', '服用美托洛尔', '紧握拳头'], a: 2, why: '静脉扩张，左室充盈减少，梗阻加重' },
    { id: 'hcm', q: '梗阻性肥厚型心肌病病人心绞痛，应避免使用', o: ['美托洛尔', '维拉帕米', '硝酸甘油', '地尔硫䓬', '比索洛尔'], a: 2, why: '硝酸酯会加重流出道梗阻' },
    { id: 'hcm', q: '肥厚型心肌病合并阵发性房颤，CHA₂DS₂-VASc 0 分。抗凝', o: ['不需要', '只用阿司匹林', '需要，不用看评分', '房颤超过 1 年才需要', '只在手术前需要'], a: 2, why: '教材 p277：若无禁忌均应抗凝' },
    { id: 'peri', q: '急性心包炎的胸痛，减轻的体位是', o: ['左侧卧位', '平卧位', '坐位前倾', '右侧卧位', '头低位'], a: 2, why: '平卧、深呼吸、咳嗽时加重' },
    { id: 'peri', q: '急性心包炎心电图的特点是', o: ['相邻导联 ST 段弓背向上抬高', '除 aVR、V₁ 外广泛导联 ST 段弓背向下抬高', '病理性 Q 波', 'ST 段鱼钩样压低', 'δ 波'], a: 1, why: '可伴 PR 段压低' },
    { id: 'peri', q: '急性心包炎最具诊断价值的体征是', o: ['奇脉', '心包摩擦音', '心浊音界扩大', '颈静脉怒张', '心音遥远'], a: 1, why: '屏气后仍存在，可与胸膜摩擦音区别' },
    { id: 'tamp', q: 'Beck 三联征是', o: ['发热、杂音、栓塞', '低血压、颈静脉怒张、心音低弱', '呼吸困难、心绞痛、晕厥', '胸痛、咯血、呼吸困难', '低血压、颈静脉怒张、肺部清晰'], a: 1, why: '最后一项是右室梗死的三联征' },
    { id: 'tamp', q: '心脏压塞最有效的急救措施是', o: ['呋塞米静注', '硝普钠静滴', '心包穿刺引流', '西地兰', '吗啡'], a: 2, why: '利尿、扩血管会进一步减少回心血量' },
    { id: 'tamp', q: '吸气时桡动脉搏动明显减弱，收缩压下降 18 mmHg，称为', o: ['交替脉', '奇脉', '水冲脉', '迟脉', '重搏脉'], a: 1, why: '≥10 mmHg；见于心脏压塞、重度哮喘' },
    { id: 'con', q: '最支持缩窄性心包炎而不是限制型心肌病的是', o: ['颈静脉怒张', '肝大、腹水', 'CT 见心包增厚钙化', '下肢水肿', '心室压力曲线呈平方根样'], a: 2, why: '其余为两者共有（2025-06 考过）' },
    { id: 'con', q: '我国缩窄性心包炎最常见的病因是', o: ['病毒', '结核', '肿瘤', '尿毒症', '放射'], a: 1, why: '应尽早心包切除' },
    { id: 'con', q: '男，45 岁，腹水、肝大 2 年，颈静脉怒张，吸气时更明显，心尖搏动消失，肝功能基本正常。首先考虑', o: ['肝硬化失代偿', '缩窄性心包炎', '肾病综合征', '结核性腹膜炎', '扩张型心肌病'], a: 1, why: '腹水 + 颈静脉怒张 + Kussmaul 征，想心包' },
    { id: 'ie', q: '感染性心内膜炎最常见的症状是', o: ['发热', '胸痛', '晕厥', '咯血', '关节痛'], a: 0, why: '2024-01 考过；几乎所有病人都有' },
    { id: 'ie', q: '手掌和足底的无痛性出血红斑，称为', o: ['Osler 结节', 'Janeway 损害', 'Roth 斑', '环形红斑', '蜘蛛痣'], a: 1, why: 'Osler 结节有疼痛，在指趾垫' },
    { id: 'ie', q: '亚急性感染性心内膜炎最常见的致病菌是', o: ['金黄色葡萄球菌', '草绿色链球菌', '大肠埃希菌', '肺炎链球菌', '念珠菌'], a: 1, why: '急性和静脉药物成瘾者多为金葡菌' },
    { id: 'iet', q: '疑为亚急性感染性心内膜炎，未用抗生素。血培养的正确做法是', o: ['等发热时抽 1 次', '入院首日每隔 1 小时抽 1 次，共 3 次', '用抗生素 3 天后再抽', '每周抽 1 次', '只做厌氧培养'], a: 1, why: '菌血症为持续性，无需等发热' },
    { id: 'iet', q: '主动脉瓣赘生物，抗感染 5 天突发急性肺水肿，主动脉瓣重度反流。应', o: ['继续抗生素满 6 周', '24 小时内手术', '抗凝治疗', '加用激素', '择期手术'], a: 1, why: '急性重度反流致难治性心衰是紧急手术指征' }
  ];
  K.page({
    title: '心肌病、心包炎与感染性心内膜炎图解', sub: '三种心肌病、肥厚型的杂音变化与猝死、心包炎心电图、心脏压塞、缩窄与限制的鉴别、心内膜炎体征与 Duke 标准',
    items: [
      { id: 'cm', name: '三种心肌病', short: '心肌病', group: '心肌', cap: '扩张型大，肥厚型厚，限制型硬', tourMs: 12500, draw: dCm, html: HTML.cm },
      { id: 'hcm', name: '肥厚型心肌病', short: '肥厚型', group: '心肌', cap: '血少收得狠就响；忌洋地黄、硝酸酯；运动猝死', tourMs: 13000, draw: dHcm, html: HTML.hcm },
      { id: 'peri', name: '急性心包炎', short: '心包炎', group: '心包', cap: '前倾减轻，广泛导联弓背向下抬高，摩擦音', tourMs: 12500, draw: dPeri, html: HTML.peri },
      { id: 'tamp', name: '心脏压塞', short: '压塞', group: '心包', cap: 'Beck 三联征、奇脉，立即穿刺', tourMs: 13000, draw: dTamp, html: HTML.tamp },
      { id: 'con', name: '缩窄与限制', short: '缩窄限制', group: '心包', cap: '心包增厚钙化是缩窄；心包正常、双房大是限制', tourMs: 13000, draw: dCon, html: HTML.con },
      { id: 'ie', name: '感染性心内膜炎表现', short: 'IE 表现', group: '心内膜', cap: '发热、杂音变化；Osler 疼，Janeway 不疼', tourMs: 13000, draw: dIe, html: HTML.ie },
      { id: 'iet', name: '感染性心内膜炎诊治', short: 'IE 诊治', group: '心内膜', cap: '先血培养三次再用药；2 主、1 主 3 次、5 次', tourMs: 12500, draw: dIeT, html: HTML.iet, widget: wDuke }
    ],
    tableName: '对照表',
    table: '<h2>胸痛 + 颈静脉怒张怎么想</h2>' + tb(['病', '关键点'], [['心脏压塞', '低血压、心音远、奇脉；超声积液'], ['缩窄性心包炎', '慢；叩击音；心包钙化；Kussmaul 征'], ['限制型心肌病', '双房大；心包正常'], ['右室梗死', '下壁心梗 + 低血压 + 肺清'], ['大块肺栓塞', '呼吸困难、P₂ 亢进、CTPA'], ['张力性气胸', '气管移位、一侧呼吸音消失']]) + '<h2>杂音随动作变化</h2>' + tb(['动作', '肥厚型梗阻', '主动脉瓣狭窄'], [['站立、瓦氏', '变响', '变轻'], ['下蹲', '变轻', '变响'], ['硝酸甘油', '变响', '变轻或不变'], ['传到颈部', '不传', '传']]),
    quiz: QUIZ
  });
})();
