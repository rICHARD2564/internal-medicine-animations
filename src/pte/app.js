/* 肺血栓栓塞症图解：按人卫《内科学》第 10 版第二篇第十一章（p110–117）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, M = window.Med, C = K.C;

  /* ---------- 1 从腿到肺 ---------- */
  function dMech(g, q) {
    K.title(g, '血栓从腿上来，堵的是肺，垮的是右心', '第 10 版 p110–111');
    var P = K.person(g, 118, 58, 1.2, {}), pt = ['calfL', 'thighL', 'groinL', [4, 190], [2, 128], [2, 112], [17, 98]].map(function (n) { return P.at(n); });
    var d = Sh.smooth(pt.slice(0, 6), false, .8) + 'M' + pt[5][0] + ',' + pt[5][1] + 'L' + pt[6][0] + ',' + pt[6][1];
    S('path', { d: Sh.smooth(pt.slice(0, 6), false, .8), fill: 'none', stroke: C.blue, 'stroke-width': 6, opacity: .55 }, g); S('path', { d: 'M' + pt[5][0] + ',' + pt[5][1] + 'L' + pt[6][0] + ',' + pt[6][1] + 'M' + pt[5][0] + ',' + pt[5][1] + 'L' + P.at([-15, 98]).join(','), fill: 'none', stroke: C.blue, 'stroke-width': 5, opacity: .55 }, g);
    S('path', { d: 'M' + pt[0][0] + ',' + (pt[0][1] + 10) + 'L' + pt[0][0] + ',' + (pt[0][1] - 26), stroke: '#8d1f2d', 'stroke-width': 10, 'stroke-linecap': 'round' }, g); var stuck = S('circle', { cx: pt[6][0], cy: pt[6][1], r: 7, fill: '#8d1f2d', stroke: '#f2b0a8', opacity: 0 }, g);
    var fl = K.flow(g, d.split('M').slice(0, 2).join('M'), 3, { color: '#8d1f2d', r: 5.5, period: 5200 }); K.text(g, 118, 484, '下肢深静脉血栓', { size: 14.5, bold: true, anchor: 'middle', color: C.red }); K.text(g, 118, 503, '约 70% 的病人能查到', { size: 13, anchor: 'middle', cls: 't-mut' });
    // 两个心脏
    var A = S('g', null, g); S('rect', { x: 226, y: 56, width: 424, height: 262, rx: 14, class: 'pc' }, A); var h1 = M.heart4(A, 338, 184, .86, {}), h2 = M.heart4(A, 560, 184, .86, { rva: 24, lva: 26, sept: 11 }); h1.label('LV', '左室', { size: 13 }); h1.label('RV', '右室', { size: 13 }); K.text(A, 322, 302, '正常', { size: 14.5, bold: true, anchor: 'middle', color: C.green }); K.text(A, 540, 302, '大块肺栓塞', { size: 14.5, bold: true, anchor: 'middle', color: C.red }); var note = K.text(A, 540, 76, '右室扩张，室间隔左移', { size: 13.5, bold: true, anchor: 'middle', color: C.red, op: 0 }); q.at(3200, function () { Sh.fade(note, 1, 400); });
    var R = [['肺血管阻力突然升高', '阻塞 30%～50% 以上即明显', C.red], ['右室后负荷大增，右室扩张', '颈静脉怒张、P₂ 亢进', C.orange], ['室间隔左移，左室充盈减少', '心排血量下降', C.amber], ['低血压、晕厥、休克', '属于梗阻性休克', C.deep]]; R.forEach(function (r, i) { var b = K.box(g, 662, 56 + i * 68, 274, 54, r[0] + '\n' + r[1], { color: r[2], size: 15.5, sub: true, ssize: 13 }); q.show(b, 1200 + i * 1100); if (i) q.show(K.arrow(g, 799, 56 + i * 68 - 13, 799, 56 + i * 68 - 2, { w: 2.2 }), 1100 + i * 1100); });
    var a = K.card(g, 226, 330, 232, 0, '低氧、低碳酸', ['没血的肺泡白白通气，无效腔增大', '血挤到别处，通气血流比例失调'], { color: C.blue, size: 14, gap: 4 }), b = K.card(g, 466, 330, 232, 0, '肺梗死', ['局部出血、坏死', '咯血、胸膜炎样胸痛、少量胸水'], { color: C.red, size: 14, gap: 4 }), c = K.card(g, 706, 330, 230, 0, '栓子没化掉', ['机化、血管重塑', '慢性血栓栓塞性肺动脉高压（CTEPH）'], { color: C.purple, size: 14, gap: 4 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 5800 + i * 900); });
    var e = K.card(g, 226, a.bottom + 12, 710, 0, null, '深静脉血栓（DVT）和肺栓塞（PTE）是同一个病的两个阶段，合称静脉血栓栓塞症（VTE）', { color: C.acc, size: 14.5 }); q.show(e.g, 8700);
    q.tick = function (t) { fl.tick(t); stuck.setAttribute('opacity', t > 2600 ? 1 : 0); h1.beat(t, 900); var k = Sh.ease((t - 1800) / 2200); h2.p.rva = 22 + 14 * k; h2.p.lva = 27 - 8 * k; h2.p.ra = 1 + .3 * k; h2.p.ef = .32 - .1 * k; h2.beat(t, 640); };
  }

  /* ---------- 2 表现 ---------- */
  function dSx(g, q) {
    K.title(g, '不明原因的呼吸困难 + 一条腿肿：先想到肺栓塞', '第 10 版 p110–112');
    // Virchow 三角
    var V = [['静脉血流淤滞', '卧床、制动、长途旅行、瘫痪', C.blue, 24, 58], ['血管内皮损伤', '手术、骨折、中心静脉置管', C.amber, 24, 150], ['血液高凝', '恶性肿瘤、妊娠、口服避孕药、抗磷脂综合征', C.purple, 24, 242]]; V.forEach(function (v, i) { var c = K.card(g, v[3], v[4], 270, 82, v[0], v[1], { color: v[2], size: 14, tsize: 16 }); q.show(c.g, 300 + i * 700); });
    var vt = K.text(g, 159, 346, 'Virchow 三要素', { size: 15, bold: true, anchor: 'middle', color: C.acc }); q.show(vt, 2300);
    // 两条腿
    var L = S('g', null, g); S('rect', { x: 306, y: 58, width: 284, height: 300, rx: 14, class: 'pc' }, L); K.text(L, 448, 84, '两条腿量一量', { size: 15.5, bold: true, anchor: 'middle', color: C.red });
    function leg(cx, k, col) { S('path', { d: 'M' + (cx - 30 - 5 * k) + ',98C' + (cx - 32 - 7 * k) + ',150 ' + (cx - 20 - 4 * k) + ',186 ' + (cx - 19 - 3 * k) + ',198C' + (cx - 28 - 13 * k) + ',232 ' + (cx - 24 - 10 * k) + ',270 ' + (cx - 14 - 5 * k) + ',318L' + (cx + 14 + 5 * k) + ',318C' + (cx + 24 + 10 * k) + ',270 ' + (cx + 28 + 13 * k) + ',232 ' + (cx + 19 + 3 * k) + ',198C' + (cx + 20 + 4 * k) + ',186 ' + (cx + 32 + 7 * k) + ',150 ' + (cx + 30 + 5 * k) + ',98Z', fill: col || 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 2 }, L); S('ellipse', { cx: cx, cy: 198, rx: 13, ry: 10, fill: 'none', stroke: 'var(--skin-edge)', 'stroke-width': 1.6 }, L); }
    leg(384, 0); leg(496, 1, '#c98a7a'); S('path', { d: 'M500,316C494,270 502,240 496,200C492,170 500,130 498,100', stroke: '#8d1f2d', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round', opacity: .85 }, L);
    [[136, '髌骨上缘上 15 cm'], [252, '髌骨下缘下 10 cm']].forEach(function (m) { S('path', { d: 'M340,' + m[0] + 'H544', stroke: C.acc, 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, L); K.text(L, 440, m[0] - 6, m[1], { size: 12, bold: true, anchor: 'middle', color: C.acc, cls: 'halo' }); }); K.text(L, 448, 344, '周径差 >1 cm 才有意义', { size: 14.5, bold: true, anchor: 'middle', color: C.red }); q.show(L, 2800);
    // 症状
    var SX = [['呼吸困难、气促', '最多见，活动后明显', 1, C.red], ['胸痛', '多为胸膜炎样，少数像心绞痛', .62, C.orange], ['咯血', '约 1/3，多为小量', .33, C.amber], ['晕厥', '可为首发或唯一症状：堵了 50% 以上', .22, C.deep], ['三联征齐全', '仅约 20%', .2, C.mut]], bars = [];
    SX.forEach(function (s, i) { var y = 58 + i * 60, G = S('g', null, g); K.text(G, 604, y + 16, s[0], { size: 15.5, bold: true, color: s[3] === C.mut ? null : s[3] }); K.text(G, 936, y + 16, s[1], { size: 13, anchor: 'end', cls: 't-mut' }); S('rect', { x: 604, y: y + 25, width: 332, height: 14, rx: 7, fill: 'var(--pan2)', stroke: 'var(--line)' }, G); var b = S('rect', { x: 604, y: y + 25, width: 0, height: 14, rx: 7, fill: s[3] === C.mut ? 'var(--mut)' : s[3], 'fill-opacity': .8 }, G); bars.push([b, s[2] * 332]); q.show(G, 3800 + i * 700); });
    var a = K.card(g, 24, 372, 298, 0, '体征', ['呼吸快、窦性心动过速最常见', 'P₂ 亢进、颈静脉怒张、三尖瓣区杂音', '重者血压下降'], { color: C.blue, size: 14, gap: 4 }), b = K.card(g, 330, 372, 298, 0, '最容易误诊成', ['冠心病：胸痛 + 心电图 T 波改变', '肺炎：发热 + 肺部阴影，抗生素无效', '心衰、哮喘、神经症'], { color: C.amber, size: 14, gap: 4 }), c = K.card(g, 636, 372, 300, 0, '2025-06 真题的线索', ['单侧下肢肿胀压痛', '突发呼吸困难、胸痛', '心电图新出现完全性右束支阻滞'], { color: C.red, size: 14, gap: 4 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 7300 + i * 800); });
    var e = K.text(g, 480, a.bottom + 26, '一半以上的深静脉血栓没有症状：腿不肿也不能排除', { size: 15, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 9600);
    q.tick = function (t) { bars.forEach(function (b, i) { b[0].setAttribute('width', Math.max(1, b[1] * Sh.ease((t - 4000 - i * 700) / 900)).toFixed(1)); }); };
  }

  /* ---------- 3 心电图 ---------- */
  function dEcg(g, q) {
    K.title(g, '心电图：右心突然受累留下的痕迹', '第 10 版 p113');
    var I = M.beat({ r: .62, q: -.03, s: -.58, t: .2, pr: .15 }), III = M.beat({ q: -.34, r: .52, s: -.04, t: -.26, pr: .15 }), V1 = M.beat({ kind: 'rbbb', qrs: .13, t: -.3, pr: .15, qt: .4 }), V2 = M.beat({ r: .4, s: -.85, t: -.38, tw: 1.2, pr: .15 }), V3 = M.beat({ r: .6, s: -.75, t: -.36, tw: 1.2, pr: .15 }), V4 = M.beat({ r: .95, s: -.45, t: -.26, tw: 1.2, pr: .15 });
    var o = { sec: 1.3, rr: .62, mv: 50, mid: .55 }, W = 184, H = 128, l1 = M.lead(g, 24, 58, W, H, 'Ⅰ', I, o), l3 = M.lead(g, 24, 194, W, H, 'Ⅲ', III, o), v1 = M.lead(g, 222, 58, W, H, 'V₁', V1, o), v2 = M.lead(g, 414, 58, W, H, 'V₂', V2, o), v3 = M.lead(g, 222, 194, W, H, 'V₃', V3, o), v4 = M.lead(g, 414, 194, W, H, 'V₄', V4, o);
    q.show(l1.note(.34 + .066, -.5, 'S 加深', { dx: 34, dy: 20, color: C.red }), 1200); q.show(l3.note(.34 + .013, -.3, 'Q 波', { dx: -18, dy: 26, color: C.red }), 2000); q.show(l3.note(.34 + .295, -.24, 'T 倒置', { dx: 4, dy: 26, color: C.red }), 2700);
    q.show(v1.note(.34 + .092, .92, 'rsR′', { dx: 32, dy: 2, color: C.purple }), 4000); q.show(v2.note(.34 + .295, -.36, 'T 倒置', { dx: 6, dy: 24, color: C.blue }), 5000); q.show(v3.note(.34 + .295, -.34, 'T 倒置', { dx: 6, dy: 24, color: C.blue }), 5300);
    var B = [['SⅠQⅢTⅢ', 'Ⅰ 导联 S 波加深，Ⅲ 导联出现 Q 波和 T 波倒置；只有部分病人出现', C.red], ['完全或不完全右束支阻滞', 'V₁ 呈 rsR′ 型；2025-06 真题的关键线索', C.purple], ['V₁～V₄ T 波和 ST 段改变', '右室缺血、负荷过重，容易误诊成前壁心肌缺血', C.blue], ['窦性心动过速', '最常见，但没有特异性', C.amber]];
    var y = 58; B.forEach(function (b, i) { var c = K.card(g, 612, y, 324, 0, b[0], b[1], { color: b[2], size: 13.5, tsize: 15.5 }); y = c.bottom + 9; q.show(c.g, 1000 + i * 1500); });
    var s = M.strip(g, { x: 24, y: 336, w: 574, h: 84, sec: 5, mv: 34, mid: .66, beats: M.reg(M.beat({ r: .9, s: -.25, t: .22, pr: .15, qt: .34 }), .52, 5, .3), lead: '窦速 115 次/分', sweep: 6000 }); q.show(s.g, 6400);
    var a = K.card(g, 24, 434, 450, 0, '看变化比看单张更有用', '大多数心电图改变不特异，动态变化对提示肺栓塞意义更大；正常也不能排除', { color: C.teal, size: 14 }), b = K.card(g, 484, 434, 452, 0, '和心肌梗死怎么分', '心梗有对应导联的 ST 段弓背抬高和动态演变，心肌酶峰值高；拿不准就做 CTPA', { color: C.acc, size: 14 }); K.equalize([a, b]); q.show(a.g, 7800); q.show(b.g, 8800);
    q.tick = function (t) { s.tick(t - 6400); };
  }

  /* ---------- 4 诊断 ---------- */
  function dDx(g, q) {
    K.title(g, '疑诊—确诊—求因：D-二聚体用来排除，CTPA 用来确诊', '第 10 版 p112–114');
    var a = K.card(g, 24, 56, 270, 0, '① 疑诊', ['D-二聚体 <500 μg/L 可基本排除', '>50 岁：界值 = 年龄 × 10 μg/L', '血气：低氧、低碳酸、P(A-a)O₂ 增大', 'BNP、肌钙蛋白、心电图、超声心动图'], { color: C.amber, size: 14, tsize: 16.5, gap: 5 }); q.show(a.g, 200);
    // CTPA
    var F = S('g', null, g), bx = 306, by = 56; S('rect', { x: bx, y: by, width: 310, height: 236, rx: 14, fill: 'var(--scr)', stroke: 'var(--line)' }, F); K.text(F, bx + 155, by + 25, '② 确诊首选：CTPA', { size: 16, bold: true, anchor: 'middle', color: C.red });
    S('ellipse', { cx: bx + 155, cy: by + 128, rx: 132, ry: 82, fill: '#1d2629' }, F); S('path', { d: 'M' + (bx + 150) + ',' + (by + 78) + 'C' + (bx + 182) + ',' + (by + 74) + ' ' + (bx + 200) + ',' + (by + 96) + ' ' + (bx + 206) + ',' + (by + 116) + 'C' + (bx + 224) + ',' + (by + 128) + ' ' + (bx + 246) + ',' + (by + 140) + ' ' + (bx + 262) + ',' + (by + 164) + 'L' + (bx + 246) + ',' + (by + 174) + 'C' + (bx + 226) + ',' + (by + 154) + ' ' + (bx + 206) + ',' + (by + 148) + ' ' + (bx + 184) + ',' + (by + 146) + 'C' + (bx + 140) + ',' + (by + 150) + ' ' + (bx + 90) + ',' + (by + 158) + ' ' + (bx + 48) + ',' + (by + 176) + 'L' + (bx + 40) + ',' + (by + 156) + 'C' + (bx + 80) + ',' + (by + 134) + ' ' + (bx + 124) + ',' + (by + 126) + ' ' + (bx + 156) + ',' + (by + 122) + 'C' + (bx + 142) + ',' + (by + 110) + ' ' + (bx + 134) + ',' + (by + 88) + ' ' + (bx + 150) + ',' + (by + 78) + 'Z', fill: '#eef3f4' }, F);
    S('circle', { cx: bx + 112, cy: by + 92, r: 24, fill: '#c9d3d6' }, F); S('circle', { cx: bx + 76, cy: by + 112, r: 11, fill: '#dfe7e9' }, F); S('circle', { cx: bx + 170, cy: by + 190, r: 15, fill: '#c9d3d6' }, F); K.text(F, bx + 112, by + 96, '升主', { size: 11, anchor: 'middle', color: '#22303a' });
    var cl = S('g', null, F); S('path', { d: Sh.smooth([[bx + 62, by + 158], [bx + 96, by + 142], [bx + 118, by + 142], [bx + 98, by + 154], [bx + 70, by + 166]], true, .9), fill: '#4d5b61', stroke: C.red, 'stroke-width': 2 }, cl); S('path', { d: Sh.smooth([[bx + 226, by + 140], [bx + 244, by + 152], [bx + 250, by + 164], [bx + 232, by + 154]], true, .9), fill: '#4d5b61', stroke: C.red, 'stroke-width': 2 }, cl); K.text(F, bx + 155, by + 226, '肺动脉内充盈缺损（轨道征）', { size: 14, bold: true, anchor: 'middle', color: '#ff9c92' }); q.show(F, 1400);
    // V/Q
    var Q = S('g', null, g); S('rect', { x: 628, y: 56, width: 308, height: 236, rx: 14, fill: 'var(--scr)', stroke: 'var(--line)' }, Q); K.text(Q, 782, 81, '肺通气 / 灌注显像', { size: 16, bold: true, anchor: 'middle', color: C.blue }); var v = M.lungs(Q, 706, 180, .72, { fill: '#4b7fa6', edge: '#88b9dc', fissure: false }), p = M.lungs(Q, 858, 180, .72, { fill: '#4b7fa6', edge: '#88b9dc', fissure: false }); [['M-92,-10L-30,0L-60,44L-92,40Z', 'clipR'], ['M92,16L40,8L52,58L92,70Z', 'clipL'], ['M-60,-90L-30,-40L-70,-34Z', 'clipR']].forEach(function (w) { S('path', { d: w[0], fill: 'var(--scr)', 'clip-path': p[w[1]] }, p.over); }); K.text(Q, 706, 270, '通气正常', { size: 13, bold: true, anchor: 'middle', color: '#cfe4f3' }); K.text(Q, 858, 270, '灌注按肺段缺损', { size: 13, bold: true, anchor: 'middle', color: '#ff9c92' }); q.show(Q, 2900);
    var gr = K.grid(g, { x: 24, y: 306, cols: [176, 380, 356], rh: 30, hh: 30, size: 14, head: ['方法', '什么时候用', '记住'], rows: [['CTPA', '血流动力学稳定者首选', '2024-01 考过：确诊首选'], ['V/Q 显像', '妊娠、造影剂过敏、严重肾功能不全、年轻女性', '肺段分布，通气灌注不匹配'], ['肺动脉造影', '其他检查定不了时', '金标准，但有创'], ['下肢静脉超声', '只要怀疑就做，不管腿肿不肿', '找栓子来源']], color: function (r, c, t) { return c === 2 && /考过|金标准/.test(t) ? C.acc : null; } }); gr.rows.forEach(function (r, i) { q.show(r, 4200 + i * 600); }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 4200); });
    var c1 = K.card(g, 24, 468, 450, 0, '休克、低血压来不及做 CTPA', '床旁超声心动图：右心负荷增加，排除其他病后就按肺栓塞救', { color: C.red, size: 14 }), c2 = K.card(g, 484, 468, 452, 0, '③ 求因', '手术、制动、肿瘤、避孕药；<50 岁反复发生查易栓症', { color: C.purple, size: 14 }); K.equalize([c1, c2]); q.show(c1.g, 7300); q.show(c2.g, 8300);
    q.tick = function (t) { cl.setAttribute('opacity', (.7 + .3 * Math.sin(t / 260)).toFixed(2)); };
  }

  /* ---------- 5 危险分层 ---------- */
  function dRisk(g, q) {
    K.title(g, '先看血压，再看右心和标志物', '第 10 版 p114–116 表 2-11-2');
    var RW = [['高危', '✓', '不必等', '不必等', '先溶栓，再抗凝', C.red], ['中高危', '✗', '✓', '✓', '抗凝，严密监护；恶化再溶栓', C.orange], ['中低危', '✗', '只有一项阳性', '', '抗凝', C.amber], ['低危', '✗', '✗', '✗', '抗凝，不溶栓', C.green]], X = [24, 150, 330, 510, 690], W = [118, 172, 172, 172, 246], y0 = 56;
    ['分层', '血流动力学不稳定', '右心功能不全', '标志物升高', '治疗'].forEach(function (h, i) { K.box(g, X[i], y0, W[i], 36, h, { color: C.mut, size: 14.5, tcolor: 'var(--ink)' }); });
    RW.forEach(function (r, i) { var y = y0 + 46 + i * 58, G = S('g', null, g); K.box(G, X[0], y, W[0], 50, r[0], { color: r[5], size: 18, solid: true }); if (i === 2) { K.box(G, X[1], y, W[1], 50, '✗', { color: C.mut, size: 20 }); K.box(G, X[2], y, W[2] + W[3] + 8, 50, '两项里只有一项阳性', { color: r[5], size: 15 }); } else [1, 2, 3].forEach(function (k) { var on = r[k] === '✓'; K.box(G, X[k], y, W[k], 50, r[k], { color: on ? r[5] : C.mut, size: r[k].length > 1 ? 14 : 21 }); }); K.box(G, X[4], y, W[4], 50, r[4], { color: r[5], size: 14.5 }); q.show(G, 600 + i * 1200); });
    var a = K.card(g, 24, 344, 298, 0, '血流动力学不稳定（任一条）', ['心搏骤停', '梗阻性休克：SBP <90 或要靠升压药，且组织低灌注', '持续低血压：SBP <90 或下降 ≥40 mmHg，超过 15 分钟'], { color: C.red, size: 14, gap: 4 }), b = K.card(g, 330, 344, 298, 0, '右心功能不全', ['超声或 CT：右室/左室内径比 >1.0', '右室游离壁运动减低', '三尖瓣反流增快'], { color: C.purple, size: 14, gap: 4 }), c = K.card(g, 636, 344, 300, 0, '标志物', ['BNP、NT-proBNP', '肌钙蛋白', '排除新发心律失常、低血容量、感染中毒引起的低血压'], { color: C.blue, size: 14, gap: 4 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 5600 + i * 900); });
    var e = K.text(g, 480, a.bottom + 28, '只有高危才常规溶栓；其余都以抗凝为主', { size: 16, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 8600);
  }
  var wRisk = M.calc({
    title: '急性肺栓塞危险分层', note: '按第 10 版 p114：先看血流动力学，再看右心功能和标志物',
    fields: [{ k: 'h', label: '血流动力学不稳定（休克或持续低血压）', t: 'chk', v: false }, { k: 'r', label: '超声或 CT 提示右心功能不全', t: 'chk', v: true }, { k: 'm', label: 'BNP / NT-proBNP / 肌钙蛋白升高', t: 'chk', v: true }],
    run: function (v) { if (v.h) return '<b>高危</b>：没有禁忌证就尽早<b>溶栓</b>，随后抗凝；溶栓禁忌或失败考虑介入或手术取栓'; if (v.r && v.m) return '<b>中高危</b>：抗凝 + 严密监护，不常规溶栓；血流动力学恶化时补救溶栓'; if (v.r || v.m) return '<b>中低危</b>：抗凝'; return '<b>低危</b>：抗凝，不溶栓'; }
  });

  /* ---------- 6 治疗 ---------- */
  function dTx(g, q) {
    K.title(g, '抗凝是底子，溶栓是救命', '第 10 版 p115–117');
    var X = 178, W = 740, xs = [0, 14, 90, 180], pos = [X, X + 200, X + 480, X + W], ax = S('g', null, g); S('line', { x1: X, x2: X + W, y1: 246, y2: 246, stroke: 'var(--mut)', 'stroke-width': 1.6 }, ax); ['确诊', '14 天', '3 个月', '更久'].forEach(function (s, i) { S('line', { x1: pos[i], x2: pos[i], y1: 60, y2: 252, stroke: 'var(--line)', 'stroke-dasharray': '4 4' }, ax); K.text(ax, pos[i], 270, s, { size: 14, bold: true, anchor: i === 3 ? 'end' : 'middle' }); });
    var BR = [['溶栓', 66, 0, 200, C.red, '时间窗 14 天以内，只给高危'], ['胃肠外抗凝', 112, 0, 236, C.orange, '肝素、低分子肝素、磺达肝癸钠'], ['口服抗凝', 158, 60, 420, C.blue, '华法林（INR 2.0～3.0）或利伐沙班等，至少 3 个月'], ['延长抗凝', 204, 480, 260, C.purple, '肿瘤、复发、易栓症']], els = [];
    BR.forEach(function (b, i) { K.text(g, 164, b[1] + 23, b[0], { size: 15.5, bold: true, anchor: 'end', color: b[4] }); var r = S('rect', { x: X + b[2], y: b[1], width: 0, height: 34, rx: 8, fill: K.mix(b[4], 42), stroke: b[4], 'stroke-width': 1.4 }, g), t = K.text(g, X + b[2] + 10, b[1] + 22, b[5], { size: 13.5, bold: true, cls: 'halo' }); q.show(t, 1500 + i * 1000); els.push([r, b[3], 700 + i * 1000]); });
    var a = K.card(g, 24, 288, 298, 0, '溶栓后怎么接', ['rt-PA、尿激酶、链激酶', '溶完 2 小时测 APTT', '<正常 2 倍时开始肝素抗凝'], { color: C.red, size: 14, gap: 4 }), b = K.card(g, 330, 288, 298, 0, '溶栓绝对禁忌', ['出血性脑卒中病史、颅内结构病变', '3 个月内缺血性脑卒中', '活动性出血；近期脑、脊髓手术'], { color: C.amber, size: 14, gap: 4 }), c = K.card(g, 636, 288, 300, 0, '下腔静脉滤器', ['不常规放', '有抗凝禁忌时考虑', '用可回收的，2～4 周取出'], { color: C.teal, size: 14, gap: 4 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 5200 + i * 900); });
    var y = a.bottom + 12, d = S('g', null, g); S('rect', { x: 24, y: y, width: 912, height: 90, rx: 14, class: 'pc' }, d); K.text(d, 44, y + 30, '溶栓时间窗别记串', { size: 15.5, bold: true, color: C.acc }); [['ST 段抬高型心肌梗死', '12 小时以内', C.red, 250], ['缺血性脑卒中（rt-PA）', '4.5 小时以内', C.purple, 484], ['肺栓塞', '14 天以内', C.blue, 718]].forEach(function (p) { K.text(d, p[3] + 100, y + 32, p[0], { size: 14.5, anchor: 'middle' }); K.text(d, p[3] + 100, y + 66, p[1], { size: 21, bold: true, anchor: 'middle', color: p[2] }); }); K.text(d, 44, y + 64, '三个病三个数', { size: 14, cls: 't-mut' }); q.show(d, 8300);
    q.tick = function (t) { els.forEach(function (e) { e[0].setAttribute('width', (e[1] * Sh.ease((t - e[2]) / 900)).toFixed(1)); }); };
  }

  /* ---------- 7 鉴别 ---------- */
  function dDd(g, q) {
    K.title(g, '突发胸痛或气急：五个病放在一起比', '第 10 版 p115');
    var gr = K.grid(g, { x: 24, y: 58, cols: [112, 160, 160, 160, 160, 160], rh: 56, hh: 40, size: 13.5, head: ['', '肺栓塞', '急性心肌梗死', '主动脉夹层', '张力性气胸', '肺炎'], hcolor: function (i) { return [null, C.red, C.orange, C.purple, C.blue, C.green][i]; }, rows: [['背景', '卧床、术后、肿瘤、单腿肿', '高血压、糖尿病、吸烟', '高血压多年', '瘦高青年、慢阻肺', '受凉、上感后'], ['胸痛', '深呼吸加重', '压榨样，>30 分钟', '撕裂样，一开始就最重', '突发锐痛', '深呼吸加重，伴发热'], ['体征', 'P₂ 亢进、颈静脉怒张', '心音低钝、奔马律', '两上肢血压相差大', '气管偏向健侧、鼓音', '实变体征、湿啰音'], ['肺部', '多清晰', '可有湿啰音', '清晰', '患侧呼吸音消失', '湿啰音'], ['一锤定音', 'CTPA', '心电图 + 肌钙蛋白', '主动脉 CTA', '胸片（危急时先排气）', '胸片、病原学']], boldCell: function (r) { return r === 4; }, color: function (r, c) { return r === 4 && c ? [null, C.red, C.orange, C.purple, C.blue, C.green][c] : null; } });
    gr.cols.forEach(function (c, i) { if (i) q.show(c, 500 + (i - 1) * 1100); });
    var a = K.card(g, 24, 398, 450, 0, '肺栓塞和心梗都会胸痛 + 肌钙蛋白升高', ['肺栓塞：右室受累，心电图多为 V₁～V₄ T 波倒置、右束支阻滞', '心梗：ST 段弓背抬高，按导联分布，有动态演变'], { color: C.red, size: 14, gap: 4 }), b = K.card(g, 484, 398, 452, 0, '写大题时的完整诊断', ['急性肺血栓栓塞症（写清危险分层）', '下肢深静脉血栓形成（写清哪一侧）', '呼吸衰竭（看血气写 Ⅰ 型或 Ⅱ 型）'], { color: C.acc, size: 14, gap: 4 }); K.equalize([a, b]); q.show(a.g, 6500); q.show(b.g, 7800);
    q.tick = function (t) { var k = Math.floor((t - 9000) / 1500); gr.hlCol(t < 9000 ? -1 : 1 + (k % 5)); };
  }

  var tb = M.tb, ul = M.ul, tip = M.tip, warn = M.warn;
  var HTML = {
    mech: '<h2>发病机制</h2>' + ul(['血栓<b>主要来自下肢深静脉</b>；约 70% 的病人能查到 DVT', '循环：肺血管阻力 ↑ → 右室后负荷 ↑、右室扩张 → 室间隔左移 → 左室充盈 ↓ → 心排血量 ↓', '呼吸：无效腔增大、通气血流比例失调 → 低氧、低碳酸', '肺梗死：出血性肺不张，咯血、胸痛、胸水']) + tip('名词', 'DVT + PTE = VTE；栓子不溶、机化，可发展为 CTEPH'),
    sx: '<h2>临床表现</h2>' + ul(['<b>呼吸困难、气促</b>最多见；胸膜炎样胸痛；咯血约 1/3；<b>晕厥</b>可为首发或唯一症状', '肺梗死三联征（呼吸困难 + 胸痛 + 咯血）仅见于约 20%', '体征：窦性心动过速、P₂ 亢进、颈静脉充盈', 'DVT：双下肢不对称肿胀，周径差 >1 cm']) + warn('真题', '2025-06 大题：右下肢 DVT 致急性肺栓塞，心电图完全性右束支传导阻滞') + tip('Virchow 三要素', '血流淤滞、内皮损伤、血液高凝'),
    ecg: '<h2>心电图</h2>' + ul(['最多见：<b>窦性心动过速</b>、V₁～V₄ 的 T 波改变和 ST 段异常', '部分病例：<b>SⅠQⅢTⅢ</b>', '完全或不完全<b>右束支传导阻滞</b>、肺型 P 波、电轴右偏', '动态改变比静态异常更有意义']) + tip('考法', '给一张 SⅠQⅢTⅢ 的图，或在病例里写“新出现右束支阻滞”'),
    dx: '<h2>诊断三步</h2>' + tb(['步骤', '检查', '要点'], [['疑诊', 'D-二聚体', '<500 μg/L 可基本排除；阳性不能确诊'], ['', '血气', '低氧、低碳酸、P(A-a)O₂ 增大'], ['', '超声心动图', '右室扩大，看危险分层'], ['确诊', '<b>CTPA</b>', '首选；充盈缺损'], ['', 'V/Q 显像', '妊娠、肾功能不全、造影剂过敏'], ['', '肺动脉造影', '金标准'], ['求因', '下肢静脉超声', '一律要做']]) + warn('真题', '确诊首选 <b>CTPA</b>（2024-01）'),
    risk: '<h2>危险分层</h2>' + tb(['分层', '低血压或休克', '右心功能不全', '标志物', '治疗'], [['高危', '有', '（有）', '（有）', '溶栓 → 抗凝'], ['中高危', '无', '有', '升高', '抗凝，监护'], ['中低危', '无', '一项阳性', '', '抗凝'], ['低危', '无', '无', '正常', '抗凝']]) + tip('持续低血压', '收缩压 <90 mmHg，或下降 ≥40 mmHg 且持续 >15 分钟，并排除其他原因'),
    tx: '<h2>治疗</h2>' + ul(['<b>抗凝</b>是基础：肝素、低分子肝素、磺达肝癸钠 → 华法林（INR 2.0～3.0）或直接口服抗凝药，<b>至少 3 个月</b>', '<b>溶栓</b>：高危，时间窗 <b>14 天以内</b>；rt-PA、尿激酶、链激酶', '介入、手术取栓：溶栓禁忌或无效的高危病人', '下腔静脉滤器：有抗凝禁忌时考虑，不常规放']) + warn('别记串', '溶栓时间窗：心梗 12 小时，脑梗 4.5 小时，肺栓塞 14 天'),
    dd: '<h2>急性胸痛鉴别</h2>' + ul(['心梗：压榨样 >30 分钟，ST 段动态演变，肌钙蛋白显著升高', '夹层：撕裂样痛一开始就达高峰，两上肢血压差大，纵隔增宽', '气胸：鼓音、呼吸音消失、气管移位', '肺炎：发热、咳脓痰、实变，抗生素有效']) + tip('大题写法', '急性肺血栓栓塞症（危险分层）+ 哪侧下肢 DVT + 呼衰类型')
  };
  var QUIZ = [
    { id: 'mech', q: '引起肺血栓栓塞症的血栓最主要来源于', o: ['右心房', '上肢静脉', '下肢深静脉', '盆腔静脉', '肺静脉'], a: 2, why: '约 70% 的病人可在下肢发现 DVT' },
    { id: 'mech', q: '急性大块肺栓塞导致休克，属于', o: ['低血容量性休克', '心源性休克', '分布性休克', '梗阻性休克', '神经源性休克'], a: 3, why: '动脉血压低而静脉压升高' },
    { id: 'sx', q: '急性肺栓塞最多见的症状是', o: ['呼吸困难及气促', '咯血', '晕厥', '胸痛、咯血、呼吸困难三联征', '咳嗽'], a: 0, why: '三联征齐全者只有约 20%' },
    { id: 'sx', q: '右股骨颈骨折术后第 8 天，下床时突发呼吸困难、晕厥，右小腿肿胀压痛。最可能是', o: ['急性心肌梗死', '急性肺血栓栓塞症', '自发性气胸', '脑栓塞', '医院获得性肺炎'], a: 1, why: '制动 + 单侧下肢肿胀 + 突发呼吸困难' },
    { id: 'ecg', q: '心电图 SⅠQⅢTⅢ 提示', o: ['急性下壁心肌梗死', '急性肺栓塞', '左前分支阻滞', '低钾血症', '预激综合征'], a: 1, why: '急性右心室负荷过重的表现' },
    { id: 'dx', q: '急性肺栓塞的首选确诊检查是', o: ['D-二聚体', '超声心动图', 'CT 肺动脉造影', '胸部 X 线片', '下肢静脉超声'], a: 2, why: '2024-01 回忆真题' },
    { id: 'dx', q: 'D-二聚体在肺栓塞诊断中的主要价值是', o: ['确诊', '判断栓塞部位', '阴性时基本排除', '决定是否溶栓', '判断疗程'], a: 2, why: '敏感性高、特异性低；<500 μg/L 可基本排除' },
    { id: 'dx', q: '妊娠 28 周怀疑肺栓塞，肾功能不全，确诊检查可优先选', o: ['CTPA', '肺通气/灌注显像', '肺动脉造影', '胸部增强 CT', 'PET-CT'], a: 1, why: '妊娠、造影剂过敏、严重肾功能不全优先 V/Q 显像' },
    { id: 'risk', q: '肺栓塞病人血压 82/50 mmHg，持续 30 分钟，应归为', o: ['低危', '中低危', '中高危', '高危', '不能判断'], a: 3, why: '收缩压 <90 mmHg 超过 15 分钟，血流动力学不稳定' },
    { id: 'risk', q: '肺栓塞病人血压 118/70 mmHg，超声示右室扩大，肌钙蛋白升高。首选处理是', o: ['立即溶栓', '抗凝并严密监护', '下腔静脉滤器', '外科取栓', '观察'], a: 1, why: '中高危：抗凝为主，不常规溶栓，恶化时补救溶栓' },
    { id: 'tx', q: '急性肺栓塞的溶栓时间窗一般是', o: ['4.5 小时', '6 小时', '12 小时', '3 天', '14 天'], a: 4, why: '心梗 12 小时，脑梗 4.5 小时' },
    { id: 'tx', q: '急性肺栓塞华法林抗凝，INR 目标和疗程为', o: ['1.5～2.0，1 个月', '2.0～3.0，至少 3 个月', '2.5～3.5，至少 3 个月', '2.0～3.0，2 周', '3.0～4.0，半年'], a: 1, why: '合并肿瘤、复发者延长' },
    { id: 'tx', q: '放置下腔静脉滤器的适应证是', o: ['所有急性肺栓塞', '有抗凝禁忌的急性肺栓塞', '低危肺栓塞', '溶栓成功后', 'D-二聚体持续升高'], a: 1, why: '不常规放；建议用可回收滤器' },
    { id: 'dd', q: '急性胸痛，一开始即达高峰，呈撕裂样，两上肢血压相差 40 mmHg。首先考虑', o: ['急性心肌梗死', '肺栓塞', '主动脉夹层', '急性心包炎', '气胸'], a: 2, why: '主动脉 CTA 确诊' }
  ];
  K.page({
    title: '肺血栓栓塞症图解', sub: '下肢深静脉血栓到肺动脉、右心为什么垮、SⅠQⅢTⅢ、D-二聚体排除与 CTPA 确诊、危险分层、抗凝与溶栓时间窗',
    items: [
      { id: 'mech', name: '从下肢静脉到肺动脉', short: '机制', group: '认识', cap: '栓子多来自下肢深静脉；右室扩张，左室充盈减少', tourMs: 12500, draw: dMech, html: HTML.mech },
      { id: 'sx', name: '危险因素与表现', short: '表现', group: '认识', cap: '不明原因呼吸困难 + 单侧下肢肿胀', tourMs: 13000, draw: dSx, html: HTML.sx },
      { id: 'ecg', name: '心电图改变', short: '心电图', group: '诊断', cap: 'SⅠQⅢTⅢ、右束支阻滞、V₁～V₄ T 波倒置', tourMs: 13000, draw: dEcg, html: HTML.ecg },
      { id: 'dx', name: '疑诊、确诊、求因', short: '诊断', group: '诊断', cap: 'D-二聚体排除，CTPA 确诊，下肢静脉超声找来源', tourMs: 12500, draw: dDx, html: HTML.dx },
      { id: 'risk', name: '危险分层', short: '分层', group: '治疗', cap: '先看血压，再看右心功能和标志物', tourMs: 12500, draw: dRisk, html: HTML.risk, widget: wRisk },
      { id: 'tx', name: '抗凝与溶栓', short: '治疗', group: '治疗', cap: '抗凝至少 3 个月；高危溶栓，时间窗 14 天', tourMs: 12500, draw: dTx, html: HTML.tx },
      { id: 'dd', name: '急性胸痛五病鉴别', short: '鉴别', group: '诊断', cap: '肺栓塞、心梗、夹层、气胸、肺炎', tourMs: 13500, draw: dDd, html: HTML.dd }
    ],
    tableName: '数字表',
    table: '<h2>肺栓塞要背的数字</h2>' + tb(['项目', '数字'], [['D-二聚体排除界值', '<500 μg/L（>50 岁为年龄 ×10）'], ['下肢周径差', '>1 cm'], ['周径测量点', '髌骨上缘上 15 cm、下缘下 10 cm'], ['持续低血压', 'SBP <90 或下降 ≥40 mmHg，>15 分钟'], ['右室/左室内径比', '>1.0'], ['溶栓时间窗', '14 天'], ['INR', '2.0～3.0'], ['抗凝疗程', '至少 3 个月'], ['滤器取出', '2～4 周'], ['CTEPH 的 mPAP', '≥25 mmHg']]) + tip('三联征', '呼吸困难、胸痛、咯血齐全者约 20%'),
    quiz: QUIZ
  });
})();
