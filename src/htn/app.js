/* 高血压图解：按人卫《内科学》第 10 版第三篇第五章（p260–275）整理；主动脉夹层见 p338 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, M = window.Med, C = K.C;

  /* ---------- 1 分级 ---------- */
  function dDef(g, q) {
    K.title(g, '收缩压和舒张压不在一级时，就高不就低', '第 10 版 p260 表 3-5-1、p264');
    var X = 74, Y = 62, W = 440, H = 330, sx = function (d) { return X + (d - 60) / 60 * W; }, sy = function (s) { return Y + H - (s - 100) / 100 * H; }, Z = [[120, 200, '3 级', C.red, .34], [110, 180, '2 级', C.orange, .42], [100, 160, '1 级', C.amber, .42], [90, 140, '正常高值', C.blue, .34], [80, 120, '正常', C.green, .42]], G = S('g', null, g);
    Z.forEach(function (z, i) { S('rect', { x: X, y: sy(z[1]), width: sx(z[0]) - X, height: Y + H - sy(z[1]), fill: 'var(--pan)' }, G); S('rect', { x: X, y: sy(z[1]), width: sx(z[0]) - X, height: Y + H - sy(z[1]), fill: z[3], 'fill-opacity': z[4], stroke: z[3], 'stroke-width': 1.4 }, G); });
    [[118, 191, '3 级', C.red], [105, 171, '2 级', C.orange], [95, 151, '1 级', C.amber]].forEach(function (l) { K.text(G, sx(l[0]) - 6, sy(l[1]) + 5, l[2], { size: 16, bold: true, anchor: 'end', cls: 'halo' }); }); K.text(G, sx(84), sy(130) + 4, '正常高值', { size: 14.5, bold: true, anchor: 'middle', cls: 'halo' }); K.text(G, sx(70), sy(110) + 5, '正常', { size: 15.5, bold: true, anchor: 'middle', cls: 'halo' });
    [120, 140, 160, 180].forEach(function (s) { K.text(G, X - 8, sy(s) + 5, '' + s, { size: 13.5, bold: true, anchor: 'end' }); }); [80, 90, 100, 110].forEach(function (d) { K.text(G, sx(d), Y + H + 18, '' + d, { size: 13.5, bold: true, anchor: 'middle' }); }); K.text(G, X + W, Y + H + 36, '舒张压（mmHg）', { size: 13, anchor: 'end', cls: 't-mut' }); K.text(G, 24, 56, '收缩压', { size: 13, cls: 't-mut' });
    var ish = S('rect', { x: X, y: sy(200), width: sx(90) - X, height: sy(140) - sy(200), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2.6, 'stroke-dasharray': '8 6' }, g); q.show(ish, 3200); var il = K.text(g, sx(75), sy(188), '单纯收缩期高血压', { size: 15, bold: true, anchor: 'middle', cls: 'halo' }); q.show(il, 3200);
    var P = [[168, 82, '甲'], [152, 104, '乙'], [182, 112, '丙']], dt = S('g', null, g); P.forEach(function (p, i) { var A = S('g', null, dt); S('circle', { cx: sx(p[1]), cy: sy(p[0]), r: 13, fill: 'var(--ink)' }, A); K.text(A, sx(p[1]), sy(p[0]) + 5, p[2], { size: 13.5, bold: true, anchor: 'middle' }).style.fill = 'var(--pan)'; q.show(A, 1200 + i * 700); });
    var cs = [['甲 168/82', '2 级，属于单纯收缩期高血压', C.orange], ['乙 152/104', '收缩压 1 级、舒张压 2 级 → 2 级', C.orange], ['丙 182/112', '3 级（2024-01 大题的血压）', C.red]]; cs.forEach(function (c, i) { var y = 56 + i * 58, b = S('g', null, g); S('rect', { x: 540, y: y, width: 396, height: 50, rx: 11, fill: K.mix(c[2], 9), stroke: K.mix(c[2], 55) }, b); K.text(b, 556, y + 31, c[0], { size: 16, bold: true, color: c[2] }); K.text(b, 652, y + 31, c[1], { size: 14.5 }); q.show(b, 1500 + i * 700); });
    var gr = K.grid(g, { x: 540, y: 236, cols: [216, 180], rh: 32, hh: 32, size: 14.5, head: ['在哪儿量', '高血压的界值'], rows: [['诊室（非同日 3 次）', '≥140 / 90'], ['家庭自测', '≥135 / 85'], ['动态血压：24 小时', '≥130 / 80'], ['动态血压：白天', '≥135 / 85'], ['动态血压：夜间', '≥120 / 70']], color: function (r, c) { return c && r === 0 ? C.red : null; } }); q.show(gr.g, 4400);
    var a = K.card(g, 24, 444, 450, 0, '单纯收缩期高血压（2024-01 考过）', '收缩压 ≥140 且舒张压 <90；老年人最常见，因为大动脉变硬', { color: C.acc, size: 14.5 }), b = K.card(g, 484, 444, 452, 0, '已经在吃降压药', '现在血压正常，也诊断高血压；写级别用历史最高值', { color: C.blue, size: 14.5 }); K.equalize([a, b]); q.show(a.g, 6000); q.show(b.g, 7400);
  }

  /* ---------- 2 危险分层 ---------- */
  var RX = [['无其他危险因素', ['低危', '低危', '中危', '高危']], ['1～2 个危险因素', ['低危', '中危', '中/高危', '很高危']], ['≥3 个，或靶器官损害、CKD 3 期、无并发症的糖尿病', ['中/高危', '高危', '高危', '很高危']], ['有临床合并症，或 CKD ≥4 期、有并发症的糖尿病', ['高/很高危', '很高危', '很高危', '很高危']]];
  var RC = { '低危': C.green, '中危': C.blue, '中/高危': C.amber, '高危': C.orange, '高/很高危': C.deep, '很高危': C.red };
  function dRisk(g, q) {
    K.title(g, '危险分层：有过心脑肾大病，几级都是很高危', '第 10 版 p264–265 表 3-5-2、3-5-3');
    var X = [24, 292, 440, 588, 736], W = [260, 140, 140, 140, 200], y0 = 56; ['', '130～139 / 85～89', '1 级', '2 级', '3 级'].forEach(function (h, i) { if (i) K.box(g, X[i], y0, W[i], 34, h, { color: C.mut, size: i === 1 ? 13 : 16, tcolor: 'var(--ink)' }); });
    var cell = []; RX.forEach(function (r, i) { var y = y0 + 42 + i * 58, G = S('g', null, g); K.box(G, X[0], y, W[0], 52, r[0], { color: C.mut, size: i < 2 ? 15.5 : 13.5, tcolor: 'var(--ink)' }); r[1].forEach(function (c, k) { var c2 = r[1][k] === '低危' && i === 0 && k === 0 ? '—' : c, b = K.box(G, X[k + 1], y, W[k + 1], 52, c2 === '—' ? '—' : c, { color: c2 === '—' ? C.mut : RC[c], size: 17, solid: c === '很高危' }); cell.push(b); }); q.show(G, 300 + i * 900); });
    var a = K.card(g, 24, 338, 298, 0, '危险因素（数个数）', ['男 >55 岁、女 >65 岁；吸烟', '血脂异常；糖耐量或空腹血糖受损', '早发心血管病家族史；腹型肥胖', '同型半胱氨酸 ≥10 μmol/L'], { color: C.amber, size: 13.5, tsize: 15.5, gap: 3 }), b = K.card(g, 330, 338, 298, 0, '靶器官损害', ['左心室肥厚', '颈动脉 IMT ≥0.9 mm 或斑块', 'eGFR 30～59，肌酐轻度升高', '尿微量白蛋白 30～300 mg/24 h'], { color: C.orange, size: 13.5, tsize: 15.5, gap: 3 }), c = K.card(g, 636, 338, 300, 0, '临床合并症（直接很高危）', ['脑出血、脑梗死、TIA', '心梗、心绞痛、心衰、房颤', 'eGFR <30，尿蛋白 ≥300 mg/24 h', '外周血管病；视网膜出血、视盘水肿'], { color: C.red, size: 13.5, tsize: 15.5, gap: 3 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 4200 + i * 1000); });
    var e = K.card(g, 24, a.bottom + 10, 912, 0, null, '2024-01 大题：血压 182/112 + 吸烟 + 新发心梗 → 写“原发性高血压 3 级，很高危”', { color: C.acc, size: 15.5 }); q.show(e.g, 7600); q.at(8000, function () { cell[15].rect.setAttribute('stroke', 'var(--ink)'); cell[15].rect.setAttribute('stroke-width', 4); });
  }
  var wRisk = M.calc({
    title: '高血压分级与危险分层', note: '第 10 版 p260、p264；血压用未服药时的最高值',
    fields: [{ k: 's', label: '收缩压', t: 'num', v: 182, min: 80, max: 260, step: 1, unit: 'mmHg' }, { k: 'd', label: '舒张压', t: 'num', v: 112, min: 40, max: 160, step: 1, unit: 'mmHg' }, { k: 'n', label: '其他危险因素个数', t: 'num', v: 1, min: 0, max: 9, step: 1, unit: '个' }, { k: 'o', label: '靶器官损害 / CKD 3 期 / 无并发症的糖尿病', t: 'chk', v: false }, { k: 'c', label: '临床合并症 / CKD ≥4 期 / 有并发症的糖尿病', t: 'chk', v: true }],
    run: function (v) { var s = v.s, d = v.d; if (!(s > 0) || !(d > 0)) return '请填血压'; var gr = s >= 180 || d >= 110 ? 3 : s >= 160 || d >= 100 ? 2 : s >= 140 || d >= 90 ? 1 : s >= 130 || d >= 85 ? 0 : -1, nm = gr > 0 ? '高血压 ' + gr + ' 级' : s >= 120 || d >= 80 ? '正常高值' : '正常血压'; if (s >= 140 && d < 90) nm += '（单纯收缩期高血压）'; if (gr < 0) return '<b>' + nm + '</b>：不做危险分层'; var row = v.c ? 3 : v.o || v.n >= 3 ? 2 : v.n >= 1 ? 1 : 0, r = row === 0 && gr === 0 ? '不分层' : RX[row][1][gr]; return '<b>' + nm + '，' + r + '</b><br>' + (r === '很高危' || r === '高危' || r === '高/很高危' ? '立即开始降压药' : r === '不分层' ? '改善生活方式' : /中/.test(r) ? '观察数周，不达标就用药' : '观察 1～3 个月，不达标再用药'); }
  });

  /* ---------- 3 靶器官 ---------- */
  function dOrgan(g, q) {
    K.title(g, '靶器官：心脏先变厚，脑最容易出事', '第 10 版 p263–264');
    var A = S('g', null, g); S('rect', { x: 24, y: 54, width: 298, height: 216, rx: 14, class: 'pc' }, A); K.text(A, 40, 80, '心：左心室肥厚', { size: 16.5, bold: true, color: C.red }); var h1 = M.heart4(A, 106, 158, .64, {}), h2 = M.heart4(A, 248, 158, .64, { lvw: 22, sept: 20, lva: 21 }); K.text(A, 98, 260, '正常', { size: 13, anchor: 'middle' }); K.text(A, 240, 260, '最早出现的心脏改变', { size: 13, bold: true, anchor: 'middle', color: C.red }); q.show(A, 200);
    var B = S('g', null, g); S('rect', { x: 330, y: 54, width: 298, height: 216, rx: 14, class: 'pc' }, B); K.text(B, 346, 80, '脑：微动脉瘤、腔隙', { size: 16.5, bold: true, color: C.purple }); S('path', { d: 'M368,196C352,160 372,112 424,102C470,92 528,96 562,124C598,152 596,196 566,212C540,224 500,214 470,220C440,228 388,228 368,196Z', fill: 'var(--cortex)', stroke: 'none', class: 'flat' }, B); window.Atlas.brainLat(B, { clip: B.lastChild.getAttribute('d'), k: .55, map: window.Atlas.latBox([362, 594, 93, 226]) }); S('path', { d: 'M470,216C468,190 476,176 486,160M486,160L506,132M486,160L520,146M480,176L512,170', stroke: 'var(--lesion)', 'stroke-width': 3.6, fill: 'none', 'stroke-linecap': 'round' }, B); var bl = S('circle', { cx: 510, cy: 138, r: 5, fill: '#b3162a' }, B); K.text(B, 479, 246, '豆纹动脉最常破：壳核、内囊出血', { size: 13.5, bold: true, anchor: 'middle', color: C.purple }); K.text(B, 479, 263, '脑卒中是我国高血压的主要并发症', { size: 12.5, anchor: 'middle', cls: 't-mut' }); q.show(B, 1500);
    var D = S('g', null, g); S('rect', { x: 636, y: 54, width: 300, height: 216, rx: 14, class: 'pc' }, D); K.text(D, 652, 80, '肾：小动脉硬化', { size: 16.5, bold: true, color: C.orange }); S('path', { d: 'M704,108C664,112 652,160 670,206C684,240 730,238 738,206C742,186 722,178 726,160C730,140 744,128 734,114C726,104 714,106 704,108Z', fill: K.mix(C.orange, 40), stroke: K.mix(C.orange, 75), 'stroke-width': 2 }, D); S('path', { d: 'M734,162H776M734,170H776', stroke: C.red, 'stroke-width': 4 }, D); ['夜尿增多', '微量白蛋白尿', '肌酐升高'].forEach(function (s, i) { K.text(D, 790, 126 + i * 36, '① ② ③'.split(' ')[i] + ' ' + s, { size: 15, bold: true }); }); K.text(D, 786, 250, '恶性高血压：纤维素样坏死，肾衰快', { size: 12.5, anchor: 'middle', cls: 't-mut' }); q.show(D, 2800);
    // 眼底四级
    K.text(g, 24, 298, '眼底 Keith-Wagener 四级', { size: 16, bold: true, color: C.blue }); var F = [['Ⅰ 级', '动脉变细、反光增强'], ['Ⅱ 级', '动脉狭窄、动静脉交叉压迫'], ['Ⅲ 级', '眼底出血、棉絮状渗出'], ['Ⅳ 级', '视盘水肿']], R = M.rnd(9);
    F.forEach(function (f, i) { var cx = 104 + i * 232, cy = 382, G = S('g', null, g), id = 'fd' + i, cp = S('clipPath', { id: id }, G); S('circle', { cx: cx, cy: cy, r: 64 }, cp); S('circle', { cx: cx, cy: cy, r: 64, fill: '#c9562e', stroke: 'var(--line)', 'stroke-width': 2 }, G); var In = S('g', { 'clip-path': 'url(#' + id + ')' }, G), dx = cx - 26, w = [3, 2, 1.8, 1.8][i]; [[70, -44], [74, 40], [-30, -50], [-26, 54]].forEach(function (p, k) { S('path', { d: 'M' + dx + ',' + (cy + 3) + 'Q' + (dx + p[0] * .5) + ',' + (cy + p[1] * .95 + 6) + ' ' + (dx + p[0] * 1.3) + ',' + (cy + p[1] * 1.2 + 8), stroke: '#6d1328', 'stroke-width': 4.4, fill: 'none' }, In); S('path', { d: 'M' + dx + ',' + (cy - 3) + 'Q' + (dx + p[0] * .55) + ',' + (cy + p[1] * .7) + ' ' + (dx + p[0] * 1.35) + ',' + (cy + p[1] * 1.0), stroke: '#ff8a5c', 'stroke-width': w, fill: 'none' }, In); });
      S('circle', { cx: dx, cy: cy, r: i === 3 ? 17 : 12, fill: '#ffe3a8', 'fill-opacity': i === 3 ? .75 : 1 }, In); if (i === 3) S('circle', { cx: dx, cy: cy, r: 23, fill: '#ffe3a8', 'fill-opacity': .32 }, In); if (i >= 2) { for (var k = 0; k < 7; k++) S('path', { d: 'M' + (cx - 6 + R() * 56) + ',' + (cy - 40 + R() * 80) + 'l' + (4 + R() * 7) + ',' + (-3 + R() * 6), stroke: '#7a0c1c', 'stroke-width': 5, 'stroke-linecap': 'round' }, In); for (k = 0; k < 4; k++) S('circle', { cx: cx - 2 + R() * 48, cy: cy - 36 + R() * 72, r: 5.5, fill: '#fff3d6', 'fill-opacity': .85 }, In); } K.text(G, cx + 76, cy - 20, f[0], { size: 17, bold: true, color: [C.green, C.amber, C.orange, C.red][i] }); K.para(G, cx + 76, cy + 4, f[1], { size: 13.5, width: 84 }); q.show(G, 4200 + i * 900); });
    var e = K.card(g, 24, 460, 912, 0, null, '血管内皮功能障碍是最早、最重要的血管损害；左室肥厚是最早的心脏改变（2024-01 考过最早靶器官）', { color: C.acc, size: 15 }); q.show(e.g, 8600);
    q.tick = function (t) { h1.beat(t, 900); h2.beat(t, 900); bl.setAttribute('r', (5 + 11 * Sh.ease((t - 2400) / 1400)).toFixed(1)); };
  }

  /* ---------- 4 六类药 ---------- */
  function dDrug(g, q) {
    K.title(g, '降压药六类：先看病人有什么病，再看不能用什么', '第 10 版 p266–269');
    var gr = K.grid(g, { x: 24, y: 54, cols: [162, 286, 252, 212], rh: 56, hh: 34, size: 13.5, head: ['药', '最适合谁', '不能给谁', '招牌副作用'], rows: [
      ['ACEI（普利）', '心衰、心梗后、蛋白尿、糖尿病肾病', '妊娠、双侧肾动脉狭窄、高钾、血管性水肿', '刺激性干咳 10%～20%'],
      ['ARB（沙坦）', '同 ACEI；咳嗽不能耐受时换它', '同 ACEI；不和 ACEI 联用', '很少咳嗽'],
      ['ARNI', '心衰合并高血压', '同 ACEI；不和 ACEI 联用', '低血压、高钾'],
      ['二氢吡啶 CCB（地平）', '老年单纯收缩期高血压、心绞痛、外周血管病', '没有绝对禁忌；短效的不用于急性冠脉综合征', '踝部水肿、面红、心率加快'],
      ['噻嗪类利尿剂', '老年、单纯收缩期、盐敏感、肥胖、心衰', '痛风', '低钾、尿酸高、血糖血脂升高'],
      ['β 受体拮抗剂', '心率快的中青年、心绞痛、心梗后、慢性心衰', '哮喘、病窦、严重房室阻滞、急性心衰', '心动过缓、掩盖低血糖、停药反跳']], color: function (r, c) { return c === 0 ? [C.red, C.red, C.red, C.blue, C.amber, C.purple][r] : c === 2 ? C.acc : null; } });
    gr.rows.forEach(function (r, i) { q.show(r, 400 + i * 900); }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 300 + i * 400); });
    var a = K.card(g, 24, 438, 298, 0, '孕妇高血压', '拉贝洛尔、硝苯地平、甲基多巴；禁 ACEI、ARB', { color: C.deep, size: 14 }), b = K.card(g, 330, 438, 298, 0, '前列腺增生', '可加 α₁ 受体拮抗剂；当心直立性低血压', { color: C.teal, size: 14 }), c = K.card(g, 636, 438, 300, 0, '嗜铬细胞瘤', '先用 α 受体拮抗剂，再加 β；不能先单用 β', { color: C.orange, size: 14 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 6600 + i * 900); });
    q.tick = function (t) { var k = t < 6200 ? -1 : Math.floor((t - 6200) / 900) % 6; gr.hlRow(k); };
  }

  /* ---------- 5 目标与联合 ---------- */
  function dGoal(g, q) {
    K.title(g, '目标三档，联合四种', '第 10 版 p265–269');
    var B = [['一般病人', '<140 / 90', '能耐受可更低', C.blue, 140, 90], ['糖尿病、CKD、心衰、稳定冠心病', '<130 / 80', '2024-01 大题要写', C.red, 130, 80], ['老年收缩期高血压', 'SBP <150', '能耐受再到 <140', C.green, 150, 0]]; B.forEach(function (b, i) { var y = 56 + i * 88, G = S('g', null, g); S('rect', { x: 24, y: y, width: 392, height: 80, rx: 14, fill: K.mix(b[3], 9), stroke: K.mix(b[3], 58), 'stroke-width': 1.6 }, G); K.text(G, 40, y + 30, b[0], { size: 15.5, bold: true }); K.text(G, 40, y + 58, b[2], { size: 13.5, cls: 't-mut' }); K.text(G, 400, y + 54, b[1], { size: 24, bold: true, anchor: 'end', color: b[3] }); q.show(G, 200 + i * 900); });
    // 联合图
    var A = S('g', null, g); S('rect', { x: 428, y: 56, width: 508, height: 256, rx: 14, class: 'pc' }, A); K.text(A, 446, 84, '优先推荐的联合（绿线）', { size: 15.5, bold: true, color: C.green }); var N = { A: [544, 146, 'ACEI / ARB', C.red], C: [810, 146, '二氢吡啶 CCB', C.blue], D: [544, 262, '噻嗪类利尿剂', C.amber], B: [810, 262, 'β 受体拮抗剂', C.purple] }, LK = [['A', 'C'], ['A', 'D'], ['C', 'D'], ['C', 'B']]; LK.forEach(function (l, i) { var a = N[l[0]], b = N[l[1]], ln = S('path', { d: 'M' + a[0] + ',' + a[1] + 'L' + b[0] + ',' + b[1], stroke: C.green, 'stroke-width': 7, 'stroke-linecap': 'round', opacity: .75 }, A); q.show(ln, 3400 + i * 600); }); S('path', { d: 'M' + N.D[0] + ',' + N.D[1] + 'L' + N.B[0] + ',' + N.B[1], stroke: 'var(--mut)', 'stroke-width': 2.4, 'stroke-dasharray': '6 6' }, A); K.text(A, 677, 254, '次选', { size: 12.5, anchor: 'middle', cls: 'halo' }); Object.keys(N).forEach(function (k) { var n = N[k]; K.box(A, n[0] - 78, n[1] - 24, 156, 48, n[2], { color: n[3], size: 16.5, fill: 'var(--pan)' }); }); q.show(A, 2800);
    var a = K.card(g, 24, 326, 298, 0, '一上来就两种药', ['≥160/100', '或比目标高 20/10', '或高危以上'], { color: C.orange, size: 14.5, tsize: 16, gap: 5 }), b = K.card(g, 330, 326, 298, 0, '不能联合', ['ACEI + ARB', 'ACEI 或 ARB + ARNI', 'β 受体拮抗剂 + 维拉帕米：慎用'], { color: C.red, size: 14.5, tsize: 16, gap: 5 }), c = K.card(g, 636, 326, 300, 0, '难治性高血压', ['3 种药（含利尿剂）足量仍不达标，或要 4 种以上', '先查测量、依从性、继发原因', '再加螺内酯'], { color: C.purple, size: 14.5, tsize: 16, gap: 5 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 6000 + i * 800); });
    var e = K.card(g, 24, a.bottom + 10, 912, 0, null, '4～12 周内逐渐达标，不是越快越好。所有人都要限盐（<6 g/天）、减重（BMI <24）、戒烟限酒、运动', { color: C.acc, size: 15 }); q.show(e.g, 8600);
  }

  /* ---------- 6 急症 ---------- */
  function dEmerg(g, q) {
    K.title(g, '高血压急症：看有没有新的靶器官损害，不看数字多高', '第 10 版 p270–271、p338');
    var ch = K.chart(g, { x: 76, y: 82, w: 470, h: 222, x0: 0, x1: 10, y0: 90, y1: 230, yticks: [[100, '100'], [120, '120'], [160, '160'], [200, '200'], [220, '220']], grid: true, xticks: [[0, '0'], [2, '1 小时'], [5, '2～6 小时'], [9, '24～48 小时']], tsize: 12.5, ylabel: '收缩压（mmHg）', series: [{ pts: [[0, 220], [2, 172], [5, 160], [9, 138], [10, 136]], color: C.blue, width: 4.4 }, { pts: [[0, 214], [.5, 118], [1, 108], [5, 108], [10, 112]], color: C.red, width: 4.4 }, { pts: [[0, 208], [2, 204], [5, 200], [9, 188], [10, 184]], color: C.green, width: 4, dash: '9 7' }] });
    var lb = S('g', null, g); K.text(lb, ch.X(5.3), ch.Y(166), '一般急症', { size: 14, bold: true, color: C.blue, cls: 'halo' }); K.text(lb, ch.X(3), ch.Y(97), '主动脉夹层：尽快到 100～120', { size: 14, bold: true, color: C.red, cls: 'halo' }); K.text(lb, ch.X(3.2), ch.Y(212), '急性脑梗死：不急着降', { size: 14, bold: true, color: C.green, cls: 'halo' }); q.show(lb, 3600);
    var a = K.card(g, 564, 56, 372, 0, '一般急症的节奏', ['1 小时内：平均动脉压下降不超过 25%', '2～6 小时：降到约 160/100', '24～48 小时：逐步到正常'], { color: C.blue, size: 14.5, tsize: 16, gap: 5 }), b = K.card(g, 564, a.bottom + 10, 372, 0, '例外', ['夹层：硝普钠 + β 受体拮抗剂，心率 60～80', '脑梗死溶栓前：<180/110；脑出血：SBP >220 积极降', '脑出血参考目标 160/90'], { color: C.red, size: 14.5, tsize: 16, gap: 5 }); q.show(a.g, 1800); q.show(b.g, 4400);
    var gr = K.grid(g, { x: 24, y: 346, cols: [150, 298, 232, 232], rh: 30, hh: 30, size: 14, head: ['静脉药', '最适合', '起效和持续', '注意'], rows: [['硝普钠', '各种急症；夹层、急性左心衰', '立即；停药 2～10 分钟', '氰化物、硫氰酸中毒，避光'], ['硝酸甘油', '急性冠脉综合征、急性左心衰', '数分钟', '头痛、心率快'], ['尼卡地平', '急性脑血管病', '快、短', '心率快、面红'], ['拉贝洛尔', '妊娠、肾功能不全', '5～10 分钟；3～6 小时', '哮喘、阻滞不用']], color: function (r, c) { return c === 0 ? [C.red, C.orange, C.blue, C.purple][r] : null; } }); gr.rows.forEach(function (r, i) { q.show(r, 5600 + i * 500); }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 5600); });
    var e = K.text(g, 480, 518, '亚急症：没有新的靶器官损害 → 口服药，24～48 小时内慢慢降', { size: 15.5, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 8600);
    q.tick = function (t) { ch.to((t - 200) / 3400 * 10, false); };
  }

  /* ---------- 7 继发性 ---------- */
  function dSecond(g, q) {
    K.title(g, '继发性高血压：题干里总有一条“多余”的线索', '第 10 版 p272–274');
    var P = K.person(g, 480, 56, 1.18, { clip: 428 });
    var L = [['原发性醛固酮增多症', '低血钾、肌无力、夜尿；血钠偏高、代碱', '醛固酮/肾素比值升高', C.amber, 24, 56, [-14, 148]], ['嗜铬细胞瘤', '阵发性血压飙升 + 头痛、心悸、大汗、面色苍白', '血或尿甲氧基肾上腺素', C.red, 24, 180, [14, 146]], ['肾血管性高血压', '突然加重；上腹或背部血管杂音', '肾动脉造影确诊', C.orange, 24, 304, [-20, 164]], ['皮质醇增多症', '向心性肥胖、满月脸、紫纹、血糖高', '尿游离皮质醇、地塞米松抑制试验', C.purple, 656, 56, [0, 40]], ['主动脉缩窄', '上肢血压高、下肢低；股动脉搏动弱', '主动脉增强 CT、造影', C.blue, 656, 180, [10, 100]], ['肾实质性高血压', '最常见；先有蛋白尿、血尿、肾功能异常', '尿检、肾功能、肾活检', C.teal, 656, 304, [20, 166]]];
    L.forEach(function (l, i) { var left = l[4] < 400, c = K.card(g, l[4], l[5], 280, 116, l[0], l[1], { color: l[3], size: 14, tsize: 16 }), a = P.at(l[6]), G = S('g', null, g); K.text(c.g, l[4] + 14, l[5] + 104, '查：' + l[2], { size: 13.5, bold: true, color: l[3] }); S('path', { d: 'M' + (left ? 306 : 654) + ',' + (l[5] + 40) + 'L' + a[0] + ',' + a[1], stroke: l[3], 'stroke-width': 1.8, 'stroke-dasharray': '5 4', fill: 'none' }, G); S('circle', { cx: a[0], cy: a[1], r: 8, fill: l[3], 'fill-opacity': .45, stroke: l[3], 'stroke-width': 2 }, G); q.show(c.g, 300 + i * 1050); q.show(G, 500 + i * 1050); });
    var b = K.card(g, 24, 432, 450, 0, '什么人要查', ['年轻就中重度升高；三种药压不住；突然变重', '有低血钾、血管杂音、四肢脉搏不对称；恶性高血压'], { color: C.green, size: 14, gap: 4 }), c = K.card(g, 484, 432, 452, 0, '两条用药红线', ['双侧肾动脉狭窄：慎用或不用 ACEI、ARB', '嗜铬细胞瘤：先 α 后 β'], { color: C.acc, size: 14, gap: 4 }); K.equalize([b, c]); q.show(b.g, 7200); q.show(c.g, 8400);
  }

  var tb = M.tb, ul = M.ul, tip = M.tip, warn = M.warn;
  var HTML = {
    def: '<h2>诊断与分级</h2>' + tb(['分级', '收缩压', '舒张压'], [['正常', '&lt;120', '&lt;80'], ['正常高值', '120～139', '80～89'], ['1 级', '140～159', '90～99'], ['2 级', '160～179', '100～109'], ['3 级', '≥180', '≥110'], ['<b>单纯收缩期</b>', '≥140', '&lt;90']]) + ul(['非同日 3 次；两者不同级按<b>较高</b>的定']) + warn('真题', '2024-01：单纯收缩期高血压的标准是 SBP ≥140 且 DBP &lt;90'),
    risk: '<h2>危险分层</h2>' + ul(['有临床合并症（心、脑、肾、周围血管、视网膜）：<b>很高危</b>', '3 级 + ≥1 个危险因素：<b>很高危</b>', '≥3 个危险因素、靶器官损害、CKD 3 期、糖尿病：1、2 级为高危']) + tip('诊断怎么写', '原发性高血压 × 级，× 危。两样缺一样就扣分') + warn('2024-01 大题', '高血压 3 级（很高危）+ 急性非 ST 段抬高型心肌梗死'),
    organ: '<h2>靶器官损害</h2>' + ul(['心：<b>左心室肥厚</b> → 心衰、冠心病', '脑：微动脉瘤破裂 → 脑出血（豆纹动脉）；腔隙性脑梗死', '肾：肾小动脉硬化 → 肾衰竭', '视网膜：Ⅲ 级出血、渗出；Ⅳ 级视盘水肿']) + tip('最早', '血管内皮功能障碍是最早的血管损害；左室肥厚是最早的心脏改变'),
    drug: '<h2>药物选择</h2>' + tb(['合并症', '首选'], [['心衰、心梗后', 'ACEI/ARB/ARNI + β 受体拮抗剂'], ['蛋白尿、糖尿病', 'ACEI/ARB'], ['老年单纯收缩期', 'CCB、噻嗪类'], ['心绞痛', 'β 受体拮抗剂、CCB'], ['妊娠', '拉贝洛尔、硝苯地平、甲基多巴']]) + warn('必背禁忌', 'ACEI/ARB：妊娠、双侧肾动脉狭窄、高钾；噻嗪：痛风；β：哮喘、阻滞'),
    goal: '<h2>目标与联合</h2>' + ul(['一般 <b>&lt;140/90</b>；糖尿病、CKD、心衰、稳定冠心病 <b>&lt;130/80</b>；老年收缩期 SBP &lt;150，可耐受 &lt;140', '≥160/100、高于目标 20/10、高危以上：起始联合', '优先：A+C、A+D、C+D、C+B']) + tip('达标时间', '4～12 周'),
    emerg: '<h2>急症与亚急症</h2>' + ul(['唯一区别：<b>有无新近发生的急性进行性靶器官损害</b>', '急症：静脉用药；亚急症：口服，24～48 小时', '1 小时内 MAP 降幅 ≤25% → 2～6 小时 160/100 → 24～48 小时正常']) + warn('例外', '主动脉夹层：尽快 SBP 100～120，心率 60～80；急性脑梗死一般不急降') + tip('合并急性心梗', '硝酸甘油 + β 受体拮抗剂'),
    second: '<h2>继发性高血压</h2>' + tb(['病', '线索'], [['肾实质性', '最常见；先有尿检异常'], ['肾血管性', '血管杂音，突然加重'], ['原醛', '<b>低血钾</b>'], ['嗜铬细胞瘤', '<b>阵发性</b>，头痛、心悸、大汗'], ['库欣', '满月脸、紫纹'], ['主动脉缩窄', '上肢高、下肢低']]) + tip('A2 做法', '先找题干里和“普通高血压”不相干的那条')
  };
  var QUIZ = [
    { id: 'def', q: '单纯收缩期高血压是指', o: ['SBP ≥140 且 DBP <90 mmHg', 'SBP ≥140 且 DBP ≥90 mmHg', 'SBP ≥160 且 DBP <95 mmHg', 'SBP ≥130 且 DBP <80 mmHg', 'SBP ≥150 且 DBP <90 mmHg'], a: 0, why: '2024-01 回忆真题' },
    { id: 'def', q: '未服药，多次测血压 156/104 mmHg，应诊断为', o: ['正常高值', '高血压 1 级', '高血压 2 级', '高血压 3 级', '单纯舒张期高血压'], a: 2, why: '两者不同级时取较高级别' },
    { id: 'risk', q: '男，58 岁，血压 166/102 mmHg，2 年前患脑梗死。危险分层为', o: ['低危', '中危', '高危', '很高危', '不能分层'], a: 3, why: '有临床合并症，任何级别都是很高危' },
    { id: 'risk', q: '男，49 岁，血压 186/112 mmHg，吸烟，无其他病史。诊断为', o: ['高血压 3 级，高危', '高血压 3 级，很高危', '高血压 2 级，高危', '高血压 3 级，中危', '高血压急症'], a: 1, why: '3 级 + 1～2 个危险因素 = 很高危；无急性靶器官损害不是急症' },
    { id: 'organ', q: '高血压最早出现的心脏改变是', o: ['左心房扩大', '左心室肥厚', '左心室扩大', '右心室肥厚', '心肌梗死'], a: 1, why: '长期压力负荷增高引起向心性肥厚' },
    { id: 'organ', q: '高血压病人眼底见视盘水肿，Keith-Wagener 分级为', o: ['Ⅰ 级', 'Ⅱ 级', 'Ⅲ 级', 'Ⅳ 级', '不能分级'], a: 3, why: '出血、渗出是 Ⅲ 级，加上视盘水肿是 Ⅳ 级' },
    { id: 'drug', q: '高血压合并痛风，不宜使用', o: ['氨氯地平', '氯沙坦', '氢氯噻嗪', '贝那普利', '拉贝洛尔'], a: 2, why: '噻嗪类抑制尿酸排泄' },
    { id: 'drug', q: '高血压合并糖尿病肾病，尿蛋白 1.2 g/24 h，血钾 4.2 mmol/L，肌酐 98 μmol/L。首选', o: ['硝苯地平', '普萘洛尔', '氢氯噻嗪', '厄贝沙坦', '哌唑嗪'], a: 3, why: 'ACEI/ARB 减少尿蛋白，延缓肾病' },
    { id: 'drug', q: '服依那普利 3 周后出现持续干咳，血压控制良好。最合适的处理是', o: ['加镇咳药', '改用缬沙坦', '改用贝那普利', '停用所有降压药', '加用抗生素'], a: 1, why: '干咳与缓激肽有关，换 ARB' },
    { id: 'drug', q: '高血压伴支气管哮喘，禁用', o: ['氨氯地平', '普萘洛尔', '缬沙坦', '吲达帕胺', '培哚普利'], a: 1, why: 'β₂ 受体被阻断会诱发支气管痉挛' },
    { id: 'goal', q: '高血压合并糖尿病，降压目标为', o: ['<150/90 mmHg', '<140/90 mmHg', '<130/80 mmHg', '<120/70 mmHg', '<140/80 mmHg'], a: 2, why: '糖尿病、CKD、心衰、稳定冠心病都是 <130/80' },
    { id: 'goal', q: '不推荐的降压药联合方案是', o: ['缬沙坦 + 氨氯地平', '贝那普利 + 吲达帕胺', '贝那普利 + 缬沙坦', '氨氯地平 + 比索洛尔', '氨氯地平 + 氢氯噻嗪'], a: 2, why: 'ACEI 与 ARB 不联用' },
    { id: 'emerg', q: '区分高血压急症和亚急症的唯一标准是', o: ['收缩压是否 >180 mmHg', '舒张压是否 >130 mmHg', '有无新近发生的急性进行性靶器官损害', '有无头痛', '是否第一次发作'], a: 2, why: '血压高低不是区分标准' },
    { id: 'emerg', q: '高血压脑病，血压 230/130 mmHg。第 1 小时内平均动脉压下降不应超过', o: ['10%', '25%', '40%', '50%', '尽快降到正常'], a: 1, why: '2～6 小时降到约 160/100 mmHg' },
    { id: 'emerg', q: '主动脉夹层，血压 200/110 mmHg，心率 104 次/分。首选', o: ['硝酸甘油', '硝普钠 + β 受体拮抗剂', '呋塞米', '硝苯地平舌下含服', '肼屈嗪'], a: 1, why: '迅速降到 SBP 100～120 mmHg，并减慢心率' },
    { id: 'second', q: '女，38 岁，高血压 3 年，四肢无力，血钾 2.7 mmol/L，血浆醛固酮/肾素比值明显升高。诊断为', o: ['嗜铬细胞瘤', '原发性醛固酮增多症', '肾血管性高血压', '库欣综合征', '主动脉缩窄'], a: 1, why: '高血压 + 低血钾 + 比值升高' },
    { id: 'second', q: '阵发性血压升高至 220/120 mmHg，伴头痛、心悸、大汗，间歇期血压正常。术前降压应首先用', o: ['普萘洛尔', 'α 受体拮抗剂', '氢氯噻嗪', '依那普利', '利血平'], a: 1, why: '嗜铬细胞瘤；先单用 β 受体拮抗剂会使血压更高' }
  ];
  K.page({
    title: '高血压图解', sub: '分级地图、危险分层矩阵、靶器官与眼底四级、六类降压药、目标与联合、急症降压节奏、继发性高血压线索',
    items: [
      { id: 'def', name: '诊断与分级', short: '分级', group: '诊断', cap: '两个数不同级，就高不就低', tourMs: 12500, draw: dDef, html: HTML.def },
      { id: 'risk', name: '心血管危险分层', short: '分层', group: '诊断', cap: '有心脑肾合并症就是很高危', tourMs: 12500, draw: dRisk, html: HTML.risk, widget: wRisk },
      { id: 'organ', name: '靶器官损害与眼底', short: '靶器官', group: '诊断', cap: '心脏先变厚，脑最容易出事', tourMs: 12500, draw: dOrgan, html: HTML.organ },
      { id: 'drug', name: '六类降压药', short: '用药', group: '治疗', cap: '先看合并症，再看禁忌', tourMs: 13000, draw: dDrug, html: HTML.drug },
      { id: 'goal', name: '降压目标与联合', short: '目标', group: '治疗', cap: '140/90、130/80、150；A+C、A+D、C+D、C+B', tourMs: 12500, draw: dGoal, html: HTML.goal },
      { id: 'emerg', name: '高血压急症', short: '急症', group: '治疗', cap: '1 小时降不超过 25%；夹层要快，脑梗不急', tourMs: 12500, draw: dEmerg, html: HTML.emerg },
      { id: 'second', name: '继发性高血压', short: '继发性', group: '诊断', cap: '低钾想原醛，阵发想嗜铬，杂音想肾血管', tourMs: 12500, draw: dSecond, html: HTML.second }
    ],
    tableName: '禁忌表',
    table: '<h2>降压药禁忌速查</h2>' + tb(['病人情况', '不用', '改用'], [['妊娠', 'ACEI、ARB、ARNI', '拉贝洛尔、硝苯地平、甲基多巴'], ['双侧肾动脉狭窄', 'ACEI、ARB', 'CCB'], ['血钾 >5.5', 'ACEI、ARB、螺内酯', 'CCB、噻嗪类'], ['痛风', '噻嗪类', 'CCB、ACEI/ARB'], ['哮喘', 'β 受体拮抗剂', 'CCB、ACEI/ARB'], ['二度以上阻滞', 'β 受体拮抗剂、非二氢吡啶类', '二氢吡啶类、ACEI/ARB'], ['急性冠脉综合征', '短效硝苯地平', 'β 受体拮抗剂、ACEI、硝酸甘油'], ['HFrEF', '非二氢吡啶类', 'ARNI、β、螺内酯、利尿剂']]) + tip('三档目标', '140/90；130/80（糖尿病、CKD、心衰、稳定冠心病）；老年收缩期 SBP <150'),
    quiz: QUIZ
  });
})();
