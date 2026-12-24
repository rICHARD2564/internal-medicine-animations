/* 心力衰竭图解：按人卫《内科学》第 10 版第三篇第二章（p176–190）整理；洋地黄效应与中毒的心电图参照《诊断学》第 10 版 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, M = window.Med, C = K.C;

  /* ---------- 1 病因、诱因、恶性循环 ---------- */
  function dCause(g, q) {
    K.title(g, '病根在心肌和负荷，导火索多是感染', '第 10 版 p176–179');
    var A = [['心肌本身坏了', '冠心病（首位）、心肌炎、心肌病、糖尿病、淀粉样变', C.red], ['压力负荷过重（后负荷）', '高血压、主动脉瓣狭窄；肺动脉高压、肺动脉瓣狭窄', C.orange], ['容量负荷过重（前负荷）', '瓣膜关闭不全、左向右分流；贫血、甲亢、动静脉瘘', C.blue], ['充盈受限', '肥厚型心肌病、快速房颤', C.purple]];
    A.forEach(function (a, i) { var c = K.card(g, 24, 54 + i * 83, 290, 77, a[0], a[1], { color: a[2], size: 13, tsize: 15 }); q.show(c.g, 200 + i * 700); });
    var L = S('g', null, g), F = [['感染', '呼吸道感染最多', 1, C.red], ['心律失常', '房颤最常见', .72, C.orange], ['负荷突然加重', '输液过快、吃咸、血压高', .6, C.amber], ['擅自停药', '治疗不当', .45, C.purple], ['原有病加重', '新发心梗、风湿活动、贫血', .4, C.blue]], br = []; S('rect', { x: 326, y: 56, width: 280, height: 304, rx: 14, class: 'pc' }, L); K.text(L, 344, 84, '诱因', { size: 17, bold: true, color: C.red }); K.text(L, 590, 84, '最常见的是感染（2024-01 考过）', { size: 12, anchor: 'end', cls: 't-mut' });
    F.forEach(function (f, i) { var y = 100 + i * 51; K.text(L, 344, y + 14, f[0], { size: 15, bold: true, color: f[3] }); K.text(L, 590, y + 14, f[1], { size: 12.5, anchor: 'end', cls: 't-mut' }); S('rect', { x: 344, y: y + 22, width: 246, height: 11, rx: 5, fill: 'var(--pan2)' }, L); br.push([S('rect', { x: 344, y: y + 22, width: 0, height: 11, rx: 5, fill: f[3], 'fill-opacity': .75 }, L), f[2] * 246]); }); q.show(L, 2600);
    var N = [{ t: '心排血量下降', c: C.red, w: 128 }, { t: '交感、RAAS', sub: '过度激活', c: C.orange, w: 108 }, { t: '水钠潴留', sub: '血管收缩', c: C.blue, w: 102 }, { t: '负荷更重', sub: '前、后负荷', c: C.amber, w: 102 }, { t: '心室重塑', c: C.purple, w: 104 }], cy = K.cycle(g, 772, 206, 112, 118, N, { bend: 14 }); cy.boxes.forEach(function (b, i) { q.show(b, 4200 + i * 550); }); cy.arrows.forEach(function (a, i) { q.show(a, 4500 + i * 550); }); var ct = S('g', null, g); K.text(ct, 772, 204, '越代偿', { size: 15, bold: true, anchor: 'middle', color: C.acc }); K.text(ct, 772, 224, '越失代偿', { size: 15, bold: true, anchor: 'middle', color: C.acc }); q.show(ct, 7000);
    var a = K.card(g, 24, 396, 450, 0, '唯一“帮忙”的激素：脑钠肽', ['心室壁张力增加时分泌，排钠利尿、扩血管、对抗 RAAS', '所以 BNP 升高既是心衰的标志，也是药物靶点（沙库巴曲）'], { color: C.green, size: 14, gap: 4 }), b = K.card(g, 484, 396, 452, 0, '治疗就是打断这个环', ['ACEI、ARNI、β 受体拮抗剂、螺内酯、SGLT2 抑制剂：抑制重塑，延长生命', '利尿剂、洋地黄：主要改善症状'], { color: C.acc, size: 14, gap: 4 }); K.equalize([a, b]); q.show(a.g, 7600); q.show(b.g, 8700);
    q.tick = function (t) { br.forEach(function (b2, i) { b2[0].setAttribute('width', (b2[1] * Sh.ease((t - 2700 - i * 260) / 800)).toFixed(1)); }); };
  }

  /* ---------- 2 LVEF 与诊断 ---------- */
  function dEf(g, q) {
    K.title(g, '40 和 50 两条线，把心衰分成三型', '第 10 版 p176、p181–182');
    var P = [['HFrEF', '射血分数降低', 'LVEF ≤40%', C.red, { lva: 35, lvw: 9, lvl: 98, ef: .12 }, '腔大、壁薄、收不动'], ['HFmrEF', '轻度降低', 'LVEF 41%～49%', C.amber, { lva: 30, lvw: 12, ef: .2 }, '收缩轻度受损'], ['HFpEF', '射血分数保留', 'LVEF ≥50%', C.blue, { lva: 21, lvw: 20, sept: 18, ef: .34, la: 1.2 }, '壁厚、放不开、充盈压高']], H = [];
    P.forEach(function (p, i) { var x = 24 + i * 200, G = S('g', null, g); S('rect', { x: x, y: 54, width: 192, height: 288, rx: 14, class: 'pc' }, G); K.text(G, x + 96, 80, p[0], { size: 18, bold: true, anchor: 'middle', color: p[3] }); K.text(G, x + 96, 100, p[1], { size: 13.5, anchor: 'middle', cls: 't-mut' }); H.push(M.heart4(G, x + 106, 190, .84, p[4])); K.text(G, x + 96, 310, p[2], { size: 16.5, bold: true, anchor: 'middle', color: p[3] }); K.text(G, x + 96, 330, p[5], { size: 13, anchor: 'middle' }); q.show(G, 200 + i * 1200); });
    var c1 = K.card(g, 632, 54, 304, 0, '第一步：BNP 用来排除', ['慢性：BNP <35 ng/L 或 NT-proBNP <125 ng/L 可排除', '急性呼吸困难：正常基本可排除急性心衰', '老年、女性、肾功能不全、肺栓塞也会高；肥胖偏低', '约 20% 的 HFpEF 病人不升高'], { color: C.teal, size: 13.5, tsize: 16, gap: 5 }); q.show(c1.g, 4000); var c2 = K.card(g, 632, c1.bottom + 10, 304, 0, '第二步：超声定类型', ['LVEF 分型；看室壁、瓣膜找病因', '舒张功能：E/e′ ≥15 支持 HFpEF'], { color: C.purple, size: 13.5, tsize: 16, gap: 5 }); q.show(c2.g, 5400);
    var gr = K.grid(g, { x: 24, y: 354, cols: [140, 226, 226], rh: 30, hh: 30, size: 13.5, head: ['喘，是哪一种', '心源性哮喘', '支气管哮喘'], hcolor: function (i) { return [null, C.red, C.green][i]; }, rows: [['病史', '高血压、冠心病、瓣膜病', '年轻时起病，过敏史'], ['发作', '夜间憋醒，坐起缓解', '接触变应原后，可自行缓解'], ['痰和体征', '粉红泡沫痰，双肺底湿啰音', '白黏痰，弥漫哮鸣音'], ['BNP', '明显升高', '正常']] }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 6200 + i * 700); });
    var c3 = K.card(g, 632, 354, 304, 0, '胸片三个征象', ['上肺血管影增多：肺静脉高压', 'Kerley B 线：慢性肺淤血、间质水肿', '肺门蝴蝶状影：急性肺泡性肺水肿'], { color: C.blue, size: 13.5, tsize: 16, gap: 5 }); q.show(c3.g, 8400);
    var e = K.text(g, 480, 522, '治疗后 LVEF 从 ≤40% 升到 >40%，叫射血分数改善的心衰（HFimpEF），药不能停', { size: 14, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 9400);
    q.tick = function (t) { H.forEach(function (h) { h.beat(t, 950); }); };
  }

  /* ---------- 3 左右心衰 ---------- */
  /* ---------- 体循环和肺循环：真实的心、肺，全身以毛细血管网表示 ---------- */
  function plCircuit(B) {
    var A = window.Atlas, mx = A.mx, V = 'var(--vein)', R = 'var(--blood)', G = S('g', { class: 'flat' }, B);
    A.tube(G, 'M448,226 C384,226 366,134 426,118 H480', 15, V); A.tube(G, 'M480,118 H534 C594,134 576,226 512,226', 15, R); A.tube(G, 'M512,238 C590,240 598,348 534,352 H524', 15, R); A.tube(G, 'M436,352 H426 C362,348 370,240 448,238', 15, V);
    // 毛细血管床：动脉端红、静脉端蓝
    var gr = S('linearGradient', { id: 'capG', gradientUnits: 'userSpaceOnUse', x1: 530, x2: 430, y1: 0, y2: 0 }, G); [[0, R], [.42, 'color-mix(in srgb,var(--blood) 62%,var(--vein))'], [.62, 'color-mix(in srgb,var(--blood) 34%,var(--vein))'], [1, V]].forEach(function (s) { S('stop', { offset: s[0], style: 'stop-color:' + s[1] }, gr); });
    var net = S('g', { fill: 'none', 'stroke-linecap': 'round' }, G), d = '', x = '', i; for (i = -3; i <= 3; i++) { d += 'M530,352 C516,' + (352 + i * 4) + ' 512,' + (352 + i * 9) + ' 498,' + (352 + i * 9.4) + ' C486,' + (352 + i * 9.4 + (i % 2 ? 4 : -4)) + ' 474,' + (352 + i * 9.4 + (i % 2 ? -4 : 4)) + ' 462,' + (352 + i * 9.4) + ' C448,' + (352 + i * 9) + ' 444,' + (352 + i * 4) + ' 430,352 '; if (i < 3) x += 'M' + (488 - (i & 1) * 12) + ',' + (352 + i * 9.4) + ' q-5,4.600 -2,9.400 '; }
    var wash = S('ellipse', { cx: 480, cy: 352, rx: 56, ry: 34, fill: C.purple, 'fill-opacity': .0, filter: A.blur(7) }, net), bs = [[d + x, 5.4, mx(R, 40, A.DK)], [d + x, 3.6, 'url(#capG)']].map(function (s) { return S('path', { d: s[0], stroke: s[2], 'stroke-width': s[1] }, net); });
    var L = M.lungs(G, 480, 121, .56, {}), H = M.heart4(G, 470, 237, .6, {}), cg = ['clipR', 'clipL'].map(function (k) { return S('rect', { x: -100, y: -100, width: 200, height: 200, fill: C.red, 'fill-opacity': 0, 'clip-path': L[k] }, L.over); });
    return { heart: H, lung: function (on) { cg.forEach(function (r) { r.setAttribute('fill-opacity', on ? .46 : 0); }); }, body: function (on) { bs[0].setAttribute('stroke-width', on ? 9 : 5.4); bs[1].setAttribute('stroke-width', on ? 7 : 3.6); wash.setAttribute('fill-opacity', on ? .5 : 0); } };
  }
  function dLr(g, q) {
    K.title(g, '左心衰堵在肺里，右心衰堵在全身', '第 10 版 p179–180');
    var cx = 480, B = S('g', null, g); S('rect', { x: 336, y: 54, width: 288, height: 336, rx: 14, class: 'pc' }, B);
    var d1 = 'M448,226C384,226 366,134 426,118H534C594,134 576,226 512,226', d2 = 'M512,238C590,240 598,348 534,352H426C362,348 370,240 448,238', CR = plCircuit(B), pR = CR.heart.at('RV'), pL = CR.heart.at('LV');
    K.text(B, 480, 128, '肺', { size: 17, bold: true, anchor: 'middle', cls: 'halo' }); K.text(B, 480, 358, '全身', { size: 17, bold: true, anchor: 'middle', cls: 'halo' }); K.text(B, pR[0], pR[1] + 4, '右心', { size: 14, bold: true, anchor: 'middle', cls: 'halo' }); K.text(B, pL[0], pL[1] + 4, '左心', { size: 14, bold: true, anchor: 'middle', cls: 'halo' });
    var pa1 = S('path', { d: d1, fill: 'none' }, B), pa2 = S('path', { d: d2, fill: 'none' }, B), l1 = pa1.getTotalLength ? pa1.getTotalLength() : 400, l2 = pa2.getTotalLength ? pa2.getTotalLength() : 400, D1 = [], D2 = [], i; for (i = 0; i < 16; i++) { D1.push(S('circle', { r: 4, fill: C.blue, stroke: '#fff', 'stroke-width': 1.1, class: 'flat' }, B)); D2.push(S('circle', { r: 4, fill: C.red, stroke: '#fff', 'stroke-width': 1.1, class: 'flat' }, B)); }
    var st = K.text(g, 480, 414, '', { size: 16, bold: true, anchor: 'middle', color: C.acc }), xl = S('path', { d: 'M' + (pL[0] - 15) + ',' + (pL[1] - 22) + 'l30,44m0,-44l-30,44', stroke: C.acc, 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0 }, B), xr = S('path', { d: 'M' + (pR[0] - 15) + ',' + (pR[1] - 22) + 'l30,44m0,-44l-30,44', stroke: C.acc, 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0 }, B);
    var a = K.card(g, 636, 54, 300, 0, '左心衰：肺循环淤血', ['劳力性呼吸困难（最早出现）', '夜间阵发性呼吸困难：坐起缓解', '端坐呼吸 → 急性肺水肿，粉红色泡沫痰', '两肺底湿啰音，舒张早期奔马律', '交替脉；P₂ 亢进', '乏力、少尿：心排血量不足'], { color: C.red, size: 14.5, tsize: 17, gap: 8 }), b = K.card(g, 24, 54, 300, 0, '右心衰：体循环淤血', ['腹胀、食欲差、恶心（最常见的症状）', '颈静脉怒张（主要体征）', '肝颈静脉反流征阳性（更有特征性）', '肝大压痛；久了成心源性肝硬化', '身体低垂部位对称凹陷性水肿', '胸水、腹水'], { color: C.purple, size: 14.5, tsize: 17, gap: 8 }); K.equalize([a, b]); q.show(a.g, 1200); q.show(b.g, 5600);
    var y = Math.max(a.bottom, 390) + 38, c = K.card(g, 24, y, 450, 0, '全心衰竭的“怪事”', '左心衰发展到右心也衰时，右心泵出的血少了，肺淤血和呼吸困难反而减轻', { color: C.amber, size: 14.5 }), d = K.card(g, 484, y, 452, 0, '急性右心衰想两个病', '右心室梗死、急性大面积肺栓塞', { color: C.blue, size: 14.5 }); K.equalize([c, d]); q.show(c.g, 7800); q.show(d.g, 8800);
    q.tick = function (t) {
      var ph = t < 1000 ? 0 : t < 5400 ? 1 : 2; xl.setAttribute('opacity', ph === 1 ? .9 : 0); xr.setAttribute('opacity', ph === 2 ? .9 : 0); st.textContent = ['正常循环', '左心泵不动 → 血积在肺', '右心泵不动 → 血积在全身'][ph]; CR.lung(ph === 1); CR.body(ph === 2); CR.heart.beat(t, 950);
      D1.forEach(function (o, k) { var u = ((t / (ph === 1 ? 9000 : 4200)) + k / 16) % 1; if (ph === 1) u = .3 + u * .68; if (ph === 2) { if (k % 3) { o.setAttribute('opacity', 0); return; } } o.setAttribute('opacity', 1); var p = pa1.getPointAtLength(l1 * u); o.setAttribute('cx', p.x.toFixed(1)); o.setAttribute('cy', p.y.toFixed(1)); o.setAttribute('fill', u < .5 ? C.blue : C.red); });
      D2.forEach(function (o, k) { var u = ((t / (ph === 2 ? 9000 : 4200)) + k / 16) % 1; if (ph === 2) u = .4 + u * .58; if (ph === 1) { if (k % 3) { o.setAttribute('opacity', 0); return; } } o.setAttribute('opacity', 1); var p = pa2.getPointAtLength(l2 * u); o.setAttribute('cx', p.x.toFixed(1)); o.setAttribute('cy', p.y.toFixed(1)); o.setAttribute('fill', u < .5 ? C.red : C.blue); });
    };
  }

  /* ---------- 4 分级 ---------- */
  function dGrade(g, q) {
    K.title(g, '慢性心衰用 NYHA，急性心梗用 Killip', '第 10 版 p180、p249');
    K.text(g, 24, 74, 'NYHA 心功能分级：问“做什么会喘”', { size: 16, bold: true, color: C.blue });
    var N = [['Ⅰ 级', '活动不受限', '跑步、上三楼都行', C.green], ['Ⅱ 级', '一般活动会喘', '休息时没有症状', C.amber], ['Ⅲ 级', '低于一般活动就喘', '穿衣、洗漱都费力', C.orange], ['Ⅳ 级', '休息时也喘', '不能做任何体力活动', C.red]]; N.forEach(function (n, i) { var x = 24 + i * 230, G = S('g', null, g); S('rect', { x: x, y: 86, width: 222, height: 122, rx: 14, fill: K.mix(n[3], 9), stroke: K.mix(n[3], 55), 'stroke-width': 1.5 }, G); K.text(G, x + 16, 114, n[0], { size: 19, bold: true, color: n[3] }); K.text(G, x + 16, 158, n[1], { size: 16, bold: true }); K.text(G, x + 16, 182, n[2], { size: 13.5, cls: 't-mut' });
      window.Atlas.icon(G, x + 180, 136, ['run', 'walk', 'sitting', 'bed'][i], 66); q.show(G, 300 + i * 700); });
    K.text(g, 24, 240, 'Killip 分级：听“肺里有多少湿啰音”，只用于急性心肌梗死', { size: 16, bold: true, color: C.red });
    var KP = [['Ⅰ 级', '没有心衰', C.green, 0], ['Ⅱ 级', '啰音 <50% 肺野', C.amber, 26], ['Ⅲ 级', '急性肺水肿，全肺啰音', C.orange, 110], ['Ⅳ 级', '心源性休克', C.red, 70]], R = M.rnd(3); KP.forEach(function (k, i) { var x = 24 + i * 230, G = S('g', null, g); S('rect', { x: x, y: 252, width: 222, height: 122, rx: 14, fill: K.mix(k[2], 9), stroke: K.mix(k[2], 55), 'stroke-width': 1.5 }, G); K.text(G, x + 16, 280, k[0], { size: 19, bold: true, color: k[2] }); K.para(G, x + 16, 312, k[1], { size: 15, width: 112, bold: true }); var L = M.lungs(G, x + 172, 318, .46, { fissure: false }); ['R', 'L'].forEach(function (sd) { var c = S('g', { 'clip-path': sd === 'R' ? L.clipR : L.clipL }, L.over), sg = sd === 'R' ? -1 : 1; for (var j = 0; j < k[3]; j++) S('circle', { cx: sg * (14 + R() * 72), cy: i === 1 ? 34 + R() * 44 : -78 + R() * 156, r: 3.2, fill: C.blue, 'fill-opacity': .85 }, c); }); if (i === 3) K.text(G, x + 172, 366, 'SBP ≤90', { size: 13, bold: true, anchor: 'middle', color: C.red, cls: 'halo' }); q.show(G, 3400 + i * 700); });
    var gr = K.grid(g, { x: 24, y: 388, cols: [96, 174, 174], rh: 26, hh: 28, size: 13.5, head: ['四个分期', '心脏结构', '症状'], rows: [['A 期', '正常，只有危险因素', '没有'], ['B 期', '已有异常', '从来没有'], ['C 期', '有异常', '既往或现在有'], ['D 期', '有异常', '优化治疗后仍重、反复住院']], color: function (r, c) { return c === 0 ? [C.green, C.amber, C.orange, C.red][r] : null; } }); q.show(gr.g, 6600);
    var b = K.card(g, 484, 388, 220, 0, '6 分钟步行', ['<150 m：重度', '150～450 m：中度', '>450 m：轻度'], { color: C.teal, size: 14, gap: 5 }), c = K.card(g, 712, 388, 224, 0, '分期和分级不同', ['ABCD 只进不退', 'NYHA 可以随治疗上下变'], { color: C.purple, size: 14, gap: 5 }); K.equalize([b, c]); q.show(b.g, 7800); q.show(c.g, 8700);
  }

  /* ---------- 5 新四联 ---------- */
  function dQuad(g, q) {
    K.title(g, '射血分数降低的心衰：四种药都要上，都能延长生命', '第 10 版 p183–185');
    var D = [
      ['ARNI / ACEI / ARB', '沙库巴曲缬沙坦 · 培哚普利 · 缬沙坦', '压住 RAAS，留住脑钠肽', ['首选 ARNI；不能耐受 ACEI 时用 ARB', '禁用：妊娠、血管性水肿史、无尿性肾衰竭', '慎用：双侧肾动脉狭窄、血钾 >5.5、低血压'], C.red],
      ['β 受体拮抗剂', '美托洛尔 · 比索洛尔 · 卡维地洛', '挡住交感，减少猝死', ['稳定后尽早用，小剂量加到最大耐受量', '禁用：支气管痉挛、二度以上阻滞、重度急性心衰', '不能突然停药'], C.blue],
      ['醛固酮受体拮抗剂', '螺内酯 · 依普利酮', '抗纤维化、保钾', ['不能用：血钾 ≥5.0 或 eGFR ≤30', '螺内酯可致男性乳房增生', '定期查血钾、肾功能'], C.amber],
      ['SGLT2 抑制剂', '达格列净 · 恩格列净 10 mg', '排糖排钠，各型心衰都获益', ['有没有糖尿病都能用', 'eGFR <30（恩格列净 <20）、收缩压 <95 不用', '警惕血糖正常的酮症、泌尿生殖感染'], C.green]
    ];
    D.forEach(function (d, i) { var x = 24 + (i % 2) * 460, y = 54 + (i >> 1) * 176, G = S('g', null, g); S('rect', { x: x, y: y, width: 452, height: 168, rx: 14, fill: K.mix(d[4], 8), stroke: K.mix(d[4], 55), 'stroke-width': 1.6 }, G); S('circle', { cx: x + 30, cy: y + 30, r: 17, fill: d[4], 'fill-opacity': .9 }, G); K.text(G, x + 30, y + 36, '' + (i + 1), { size: 18, bold: true, anchor: 'middle' }).style.fill = 'var(--on)'; K.text(G, x + 56, y + 28, d[0], { size: 17.5, bold: true, color: d[4] }); K.text(G, x + 56, y + 48, d[1], { size: 13, cls: 't-mut' }); K.text(G, x + 16, y + 76, d[2], { size: 15.5, bold: true }); d[3].forEach(function (s, k) { K.text(G, x + 16, y + 102 + k * 24, '• ' + s, { size: 13.5 }); }); q.show(G, 300 + i * 1700); });
    var a = K.card(g, 24, 410, 450, 0, '急性失代偿时 β 受体拮抗剂停不停', '没有低灌注或休克：尽量保持原来剂量；不要在这时新加、加量', { color: C.blue, size: 14 }), b = K.card(g, 484, 410, 452, 0, '沙库巴曲和 ACEI 不能一起用', '都会让缓激肽升高，容易血管性水肿；从 ACEI 换过来要先停 36 小时', { color: C.red, size: 14 }); K.equalize([a, b]); q.show(a.g, 7300); q.show(b.g, 8300);
    var e = K.text(g, 480, a.bottom + 24, '顺序不死板：先小剂量配齐四种，再逐个加量', { size: 15, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 9200);
  }
  var wQuad = M.calc({
    title: '这位病人能上哪些药', note: '界值按第 10 版 p183–185；只供练习，不作处方依据',
    fields: [{ k: 'ef', label: 'LVEF', t: 'num', v: 32, min: 5, max: 80, step: 1, unit: '%' }, { k: 'sbp', label: '收缩压', t: 'num', v: 112, min: 60, max: 240, step: 1, unit: 'mmHg' }, { k: 'hr', label: '心率', t: 'num', v: 82, min: 30, max: 200, step: 1, unit: '次/分' }, { k: 'k', label: '血钾', t: 'num', v: 4.3, min: 2, max: 8, step: .1, unit: 'mmol/L' }, { k: 'gfr', label: 'eGFR', t: 'num', v: 58, min: 5, max: 130, step: 1, unit: 'ml/min' }, { k: 'rh', label: '心律', t: 'sel', v: 's', o: [['s', '窦性'], ['a', '房颤']] }, { k: 'avb', label: '二度及以上阻滞或支气管哮喘', t: 'chk', v: false }, { k: 'wet', label: '有水肿、淤血', t: 'chk', v: true }],
    run: function (v) {
      var r = [], ok = '✓ ', no = '✗ ', f = v.ef <= 40; r.push(f ? '<b>HFrEF</b>：四联药都要争取' : v.ef < 50 ? '<b>HFmrEF</b>：SGLT2i 推荐，其余可考虑' : '<b>HFpEF</b>：SGLT2i、MRA 推荐，控制血压和合并症');
      r.push((v.k > 5.5 || v.sbp < 90 ? no + 'ARNI/ACEI：血钾或血压不允许，先纠正' : ok + 'ARNI（或 ACEI、ARB）小剂量起')); r.push(v.avb || v.hr < 50 ? no + 'β 受体拮抗剂：有阻滞、哮喘或心动过缓' : ok + 'β 受体拮抗剂：淤血控制、病情稳定后小剂量起');
      r.push(v.k >= 5 || v.gfr <= 30 ? no + '螺内酯：血钾 ≥5.0 或 eGFR ≤30' : ok + '螺内酯 20 mg，复查血钾'); r.push(v.gfr < 20 || v.sbp < 95 ? no + 'SGLT2i：eGFR 或血压过低' : v.gfr < 30 ? ok + '恩格列净（达格列净不行，eGFR <30）' : ok + 'SGLT2i 10 mg 每日 1 次');
      if (v.wet) r.push(ok + '袢利尿剂：有淤血就用，体重每天降 0.5～1.0 kg'); if (v.ef <= 35 && v.rh === 's' && v.hr >= 70) r.push('若 β 受体拮抗剂已到最大耐受量，心率仍 ≥70：加<b>伊伐布雷定</b>'); if (v.rh === 'a' && v.hr > 110) r.push('房颤伴快心室率：可加<b>地高辛</b>'); return r.join('<br>');
    }
  });

  /* ---------- 6 LVEF 尺 ---------- */
  function dMore(g, q) {
    K.title(g, '四联之后还能加什么：看 LVEF、心率、QRS', '第 10 版 p183–185');
    var X = 210, W = 700, sx = function (v) { return X + (v - 10) / 60 * W; }, ax = S('g', null, g); [20, 30, 35, 40, 45, 50, 60].forEach(function (v) { var m = v === 35 || v === 45 || v === 40 || v === 50; S('path', { d: 'M' + sx(v) + ',84V332', stroke: m ? 'var(--mut)' : 'var(--line)', 'stroke-dasharray': m ? '5 4' : '2 5' }, ax); K.text(ax, sx(v), 76, v + '%', { size: m ? 14 : 12.5, bold: m, anchor: 'middle' }); }); K.text(ax, 24, 76, 'LVEF', { size: 15, bold: true });
    var B = [['SGLT2i、螺内酯', 10, 70, '各种 LVEF 都推荐', C.green], ['ARNI、β 受体拮抗剂', 10, 40, '≤40% 必用', C.red], ['维立西呱', 10, 45, '<45%，近期失代偿过、现已稳定', C.purple], ['伊伐布雷定', 10, 35, '≤35%，窦性，心率 ≥70', C.blue], ['CRT', 10, 35, '≤35%，QRS >130 ms', C.orange], ['ICD', 10, 35, '≤35%，防猝死', C.deep]], els = [];
    B.forEach(function (b, i) { var y = 88 + i * 41; K.text(g, 198, y + 22, b[0], { size: 15, bold: true, anchor: 'end', color: b[4] }); var r = S('rect', { x: sx(b[1]), y: y, width: 0, height: 32, rx: 8, fill: K.mix(b[4], 38), stroke: b[4], 'stroke-width': 1.4 }, g), t = K.text(g, sx(b[1]) + 12, y + 21, b[3], { size: 14, bold: true, cls: 'halo' }); q.show(t, 1100 + i * 800); els.push([r, sx(b[2]) - sx(b[1]), 400 + i * 800]); });
    var a = K.card(g, 24, 348, 298, 0, '维立西呱是“刺激剂”', ['刺激 sGC，增强 NO-cGMP 通路', '不是抑制剂；收缩压 <90 不用'], { color: C.purple, size: 14, gap: 4 }), b2 = K.card(g, 330, 348, 298, 0, '伊伐布雷定管窦房结', ['抑制窦房结 If 电流，只减慢窦性心率', '房颤没有用；没有负性肌力作用'], { color: C.blue, size: 14, gap: 4 }), c = K.card(g, 636, 348, 300, 0, '利尿剂：只管淤血', ['有潴留就用；体重每天降 0.5～1.0 kg', '呋塞米丢钾，托伐普坦适合低钠'], { color: C.teal, size: 14, gap: 4 }); K.equalize([a, b2, c]); [a, b2, c].forEach(function (k, i) { q.show(k.g, 5800 + i * 800); });
    var d = K.card(g, 24, a.bottom + 10, 912, 0, '会让心衰加重、尽量不用的药', '非二氢吡啶类钙通道阻滞剂（维拉帕米、地尔硫䓬）、非甾体抗炎药、噻唑烷二酮类降糖药（吡格列酮）、多数抗心律失常药（胺碘酮除外）', { color: C.acc, size: 14 }); q.show(d.g, 8600);
    q.tick = function (t) { els.forEach(function (e) { e[0].setAttribute('width', (e[1] * Sh.ease((t - e[2]) / 800)).toFixed(1)); }); };
  }

  /* ---------- 7 洋地黄 ---------- */
  function dDig(g, q) {
    K.title(g, '洋地黄：鱼钩是用过，二联律是中毒', '第 10 版 p185、p220；《诊断学》p495–496');
    var bN = M.beat({ r: .95, s: -.12, t: 0, pr: .19, qt: .3 }), fish = function (t) { var v = bN(t), u = (t - .085) / .2, w = (t - .272) / .06; if (u > 0 && u < 1) v -= .24 * Math.sin(Math.PI * .92 * Math.pow(u, 1.25)); if (w > 0 && w < 1) v += .16 * Math.sin(Math.PI * w); return v; };
    var s1 = M.strip(g, { x: 24, y: 54, w: 452, h: 92, sec: 4, mv: 42, mid: .62, beats: M.reg(fish, .95, 4, .4), lead: '洋地黄效应：ST-T 呈鱼钩样', sweep: 3000 }); q.show(s1.note(1.35 + .19, -.24, '下垂再上翘', { dx: 24, dy: 24, color: C.green }), 3000);
    var N = M.beat({ r: .95, s: -.15, t: .2, pr: .18 }), V = M.beat({ kind: 'v', p: 0, r: 1.15, s: -.85, qrs: .15, t: -.3, qt: .46 }), bt = [], k; for (k = 0; k < 4; k++) { bt.push([.35 + k * 1.24, N], [.35 + k * 1.24 + .46, V]); } var s2 = M.strip(g, { x: 484, y: 54, w: 452, h: 92, sec: 4.6, mv: 35, mid: .62, beats: bt, lead: '中毒：室性期前收缩二联律（最常见）', sweep: 3000 }); q.show(s2.g, 1600);
    var PO = M.beat({ r: 0, q: 0, s: 0, t: 0, p: .16 }), b3 = [], b4 = []; for (k = 0; k < 14; k++) { var tt = .3 + k * .36; b3.push([tt, k % 2 ? PO : M.beat({ r: .9, s: -.12, t: .16, pr: .18, p: .16, qt: .32 })]); } var s3 = M.strip(g, { x: 24, y: 152, w: 452, h: 88, sec: 4.6, mv: 42, mid: .72, beats: b3, lead: '中毒：房速伴 2:1 房室阻滞（最有特征）', sweep: 3000 }); q.show(s3.g, 3200);
    var J = M.beat({ p: 0, r: .95, s: -.15, t: .2, qt: .36 }), s4 = M.strip(g, { x: 484, y: 152, w: 452, h: 88, sec: 4.6, mv: 42, mid: .72, beats: M.reg(J, .62, 4.6, .3), lead: '中毒：非阵发性交界区心动过速', sweep: 3000 }); q.show(s4.g, 4400);
    var a = K.card(g, 24, 250, 298, 0, '给谁用', ['房颤伴快速心室率的心衰（最合适）', '四联药后仍有症状的 HFrEF', '只改善症状，不延长生命'], { color: C.green, size: 14, tsize: 16, gap: 5 }), b = K.card(g, 330, 250, 298, 0, '不能给谁', ['预激综合征伴房颤或房扑', '肥厚型梗阻性心肌病', '病窦、二度及以上房室阻滞', '心梗 24 小时内'], { color: C.red, size: 14, tsize: 16, gap: 5 }), c = K.card(g, 636, 250, 300, 0, '什么时候容易中毒', ['低钾（多因排钾利尿剂）、低镁、高钙', '肾功能不全、老年、低体重', '缺血缺氧；合用胺碘酮、维拉帕米'], { color: C.amber, size: 14, tsize: 16, gap: 5 }); K.equalize([a, b, c]); [a, b, c].forEach(function (x, i) { q.show(x.g, 5400 + i * 700); });
    var d = K.card(g, 24, a.bottom + 10, 450, 0, '中毒怎么办', ['立即停药；低钾就补钾、补镁', '快速性室性心律失常：利多卡因、苯妥英钠；不宜电复律', '缓慢性：阿托品，必要时临时起搏'], { color: C.acc, size: 14, gap: 4 }), e = K.card(g, 484, a.bottom + 10, 452, 0, '其他中毒表现', ['胃肠道：厌食、恶心、呕吐', '神经、视觉：头痛、黄视、绿视', '血药浓度维持 0.5～0.9 μg/L，>2 ng/ml 为中毒浓度'], { color: C.purple, size: 14, gap: 4 }); K.equalize([d, e]); q.show(d.g, 7700); q.show(e.g, 8700);
    q.tick = function (t) { s1.tick(t - 300); s2.tick(t - 1700); s3.tick(t - 3300); s4.tick(t - 4500); };
  }

  /* ---------- 8 四型 ---------- */
  function dWet(g, q) {
    K.title(g, '急性心衰分四型：湿不湿看淤血，冷不冷看灌注', '第 10 版 p186–187');
    var Q = [['干暖', '不淤血，灌注好', '最轻：调整口服药', C.green, 0, 0], ['湿暖', '淤血，灌注好（最常见）', '高血压为主：先扩血管，再利尿。淤血为主：先利尿，再扩血管', C.blue, 1, 0], ['干冷', '不淤血，灌注差（约 5%）', '先适当扩容；不行再用正性肌力药', C.amber, 0, 1], ['湿冷', '淤血，灌注差（最重）', 'SBP ≥90：扩血管 + 利尿，不行再强心。SBP <90：先强心，再升压，灌注好了才利尿', C.red, 1, 1]], cell = [];
    K.text(g, 214, 72, '没有淤血（干）', { size: 14.5, bold: true, anchor: 'middle' }); K.text(g, 474, 72, '有淤血（湿）', { size: 14.5, bold: true, anchor: 'middle' });[['灌', '注', '好'], ['灌', '注', '差']].forEach(function (w, i) { w.forEach(function (ch, k) { K.text(g, 50, 128 + i * 154 + k * 22, ch, { size: 15, bold: true, anchor: 'middle', color: i ? C.red : C.green }); }); });
    Q.forEach(function (c, i) { var x = 84 + c[4] * 262, y = 84 + c[5] * 154, G = S('g', null, g), r = S('rect', { x: x, y: y, width: 254, height: 146, rx: 14, fill: K.mix(c[3], 10), stroke: K.mix(c[3], 60), 'stroke-width': 1.6 }, G); K.text(G, x + 16, y + 32, c[0], { size: 23, bold: true, color: c[3] }); K.text(G, x + 16, y + 54, c[1], { size: 13.5, cls: 't-mut' }); K.para(G, x + 16, y + 80, c[2], { size: 14, width: 226, lh: 20 }); cell.push([r, c[3]]); q.show(G, 300 + i * 1200); });
    var a = K.card(g, 616, 56, 320, 0, '淤血的证据', ['夜间阵发性呼吸困难、端坐呼吸', '肺部湿啰音、颈静脉怒张', '双下肢水肿、肝颈静脉反流征阳性'], { color: C.blue, size: 14.5, tsize: 16, gap: 5 }), b = K.card(g, 616, a.bottom + 10, 320, 0, '低灌注的证据', ['四肢湿冷、神志模糊、少尿', '头晕、脉压小'], { color: C.orange, size: 14.5, tsize: 16, gap: 5 }), c = K.card(g, 616, b.bottom + 10, 320, 0, '心源性休克', ['收缩压 ≤90 mmHg 超过 30 分钟', 'PCWP ≥18 mmHg，CI ≤2.2', '尿量 <0.5 ml/(kg·h)，乳酸 >2 mmol/L', '升压首选去甲肾上腺素'], { color: C.red, size: 14.5, tsize: 16, gap: 5 }); [a, b, c].forEach(function (k, i) { q.show(k.g, 5200 + i * 1000); });
    var y2 = Math.max(400, c.bottom + 12), e = K.card(g, 24, y2, 580, 0, null, '一句话：先看血压和手脚凉不凉，再决定能不能扩血管、能不能利尿。收缩压 <90 mmHg 禁用血管扩张剂', { color: C.acc, size: 15 }); if (c.bottom + 12 > 440) e.g.setAttribute('transform', 'translate(0,' + (404 - y2) + ')'); q.show(e.g, 8600);
    q.tick = function (t) { var k = t < 5200 ? Math.min(3, Math.floor((t - 300) / 1200)) : Math.floor((t - 5200) / 1400) % 4; cell.forEach(function (c, i) { c[0].setAttribute('stroke-width', i === k ? 4 : 1.6); }); };
  }
  var wWet = M.calc({
    title: '急性心衰分型与用药顺序', note: '按第 10 版 p186–187',
    fields: [{ k: 'wet', label: '有淤血：湿啰音、颈静脉怒张、端坐呼吸', t: 'chk', v: true }, { k: 'cold', label: '有低灌注：肢端湿冷、少尿、神志模糊', t: 'chk', v: true }, { k: 'sbp', label: '收缩压', t: 'num', v: 84, min: 50, max: 260, step: 1, unit: 'mmHg' }],
    run: function (v) { var s = v.sbp; if (!v.wet && !v.cold) return '<b>干暖</b>：调整口服药物即可'; if (!v.wet) return '<b>干冷</b>：先适当扩容；低灌注纠正不了，再用正性肌力药'; if (!v.cold) return '<b>湿暖</b>：' + (s >= 140 ? '以高血压为主，首选<b>血管扩张剂</b>，其次利尿剂' : '以淤血为主，首选<b>利尿剂</b>' + (s >= 90 ? '，其次血管扩张剂' : '；收缩压 <90 不能用扩血管药')); return '<b>湿冷</b>（最重）：' + (s >= 90 ? '收缩压 ≥90，用<b>血管扩张剂 + 利尿剂</b>，效果差再加正性肌力药' : '收缩压 <90，首选<b>正性肌力药</b>，无效加血管收缩药（去甲肾上腺素），灌注纠正后再利尿；药物无效及早机械循环支持'); }
  });

  /* ---------- 9 抢救 ---------- */
  function dRescue(g, q) {
    K.title(g, '急性肺水肿抢救：坐、氧、吗、利、扩、强、氨', '第 10 版 p187–188');
    // 病床与坐位
    var B = S('g', null, g); S('rect', { x: 24, y: 56, width: 288, height: 286, rx: 14, class: 'pc' }, B); S('path', { d: 'M50,232H214M60,232V318M204,232V318M50,232V136', stroke: 'var(--mut)', 'stroke-width': 7, 'stroke-linecap': 'round', fill: 'none' }, B); S('path', { d: 'M54,222H214', stroke: K.mix(C.blue, 40), 'stroke-width': 18, 'stroke-linecap': 'round' }, B);
    var ST = window.Atlas; ST.limbOf(B, [17, 19], { r: 3, d: 'M179,110 L175,134' }); ST.sideFoot(S('g', { transform: 'translate(226,303) scale(.44)' }, B)).set(10);
    ST.limbOf(B, [27, 21, 19], { fill: '#5f7089', r: 4, d: 'M184,210 L227,212 L227,272' }); ST.limbOf(B, [44, 38], { fill: '#8fa2ba', r: 6, belly: [[2, 3]], d: 'M178,205 L174,146' });
    ST.limbOf(B, [14, 12, 10, 11], { r: 2.4, d: 'M176,148 L200,184 L222,198 L230,200' }); ST.limbOf(B, [20, 17], { fill: '#9db0c6', r: 3, d: 'M175,147 L191,171' }); ST.headSide(S('g', { transform: 'translate(177,92) scale(1.14)' }, B));
    var foam = []; for (var i = 0; i < 7; i++) foam.push(S('circle', { r: 3 + (i % 3), fill: '#f2a6b4', stroke: '#d4708a' }, B)); K.text(B, 96, 338, '端坐，双腿下垂', { size: 14, bold: true, anchor: 'middle', color: C.acc }); var O2 = S('path', { d: 'M194,102C236,106 250,82 262,64', stroke: C.green, 'stroke-width': 4, fill: 'none', opacity: 0 }, B); q.at(1800, function () { O2.setAttribute('opacity', 1); });
    var mo = M.monitor(g, 24, 354, 288, [['SpO₂', '78%', '#ff8b7e'], ['心率', '138', '#ffd75f'], ['血压', '182/104', '#6fc3ff'], ['呼吸', '38', '#ff8b7e']]);
    var ST = [['坐', '端坐或半卧，双腿下垂', '减少静脉回流', C.acc], ['氧', '高流量鼻导管吸氧；不行上无创 CPAP / BiPAP', '仍不能纠正就插管', C.green], ['吗', '吗啡 3～5 mg 静脉注射，可 15 分钟重复，共 2～3 次', '呼吸抑制、昏迷、休克、慢阻肺呼衰不用', C.purple], ['利', '呋塞米 20～40 mg 静脉注射', '首选袢利尿剂；低灌注未纠正前不用', C.blue], ['扩', '硝酸甘油（缺血）、硝普钠（后负荷高）、乌拉地尔（夹层）', '收缩压 <90 禁用；硝普钠 ≤72 小时', C.orange], ['强', '毛花苷丙 0.2～0.4 mg：房颤伴快心室率', '低血压时用多巴酚丁胺、左西孟旦、米力农', C.red], ['氨', '氨茶碱：哮鸣明显，或分不清哪种哮喘', '分不清时忌用吗啡和肾上腺素', C.teal]];
    ST.forEach(function (s, k) { var y = 56 + k * 62, G = S('g', null, g); S('rect', { x: 324, y: y, width: 612, height: 55, rx: 12, fill: K.mix(s[3], 8), stroke: K.mix(s[3], 52), 'stroke-width': 1.4 }, G); S('rect', { x: 324, y: y, width: 54, height: 55, rx: 12, fill: K.mix(s[3], 20) }, G); K.text(G, 351, y + 37, s[0], { size: 25, bold: true, anchor: 'middle', color: s[3] }); K.text(G, 392, y + 23, s[1], { size: 15, bold: true }); K.text(G, 392, y + 43, s[2], { size: 13, cls: 't-mut' }); q.show(G, 500 + k * 1200); });
    var e = K.text(g, 480, 520, '第一小时先纠正休克和呼吸衰竭；同时找病因：心梗、高血压急症、快速心律失常、肺栓塞', { size: 14.5, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 9200);
    q.tick = function (t) { var u = Sh.clamp((t - 1500) / 8000, 0, 1); foam.forEach(function (f, k) { var w = ((t / 1500) + k / 7) % 1; f.setAttribute('cx', (199 + w * 26 + Math.sin(k * 3) * 5).toFixed(1)); f.setAttribute('cy', (106 + w * 26 + Math.cos(k * 2) * 4).toFixed(1)); f.setAttribute('opacity', (u < .75 ? 1 - w : 0).toFixed(2)); }); var V = [Math.round(78 + 18 * u) + '%', '' + Math.round(138 - 46 * u), Math.round(182 - 44 * u) + '/' + Math.round(104 - 22 * u), '' + Math.round(38 - 16 * u)]; mo.vals.forEach(function (x, k) { x.textContent = V[k]; }); };
  }

  var tb = M.tb, ul = M.ul, tip = M.tip, warn = M.warn;
  var HTML = {
    cause: '<h2>病因与诱因</h2>' + ul(['病因首位：<b>冠心病</b>，其次高血压', '压力负荷（后负荷）：高血压、主动脉瓣狭窄、肺动脉高压', '容量负荷（前负荷）：瓣膜关闭不全、分流、贫血、甲亢', '诱因：<b>感染最常见</b>（尤其呼吸道），其次房颤等心律失常']) + warn('真题', '2024-01：心衰最常见的诱因是<b>感染</b>') + tip('核心病理机制', '心室重塑；RAAS 和交感神经过度激活把它越推越重'),
    ef: '<h2>分型与诊断</h2>' + tb(['类型', 'LVEF'], [['HFrEF', '<b>≤40%</b>'], ['HFmrEF', '41%～49%'], ['HFpEF', '<b>≥50%</b>']]) + ul(['排除慢性心衰：BNP &lt;35 ng/L，NT-proBNP &lt;125 ng/L', '<b>超声心动图</b>是最主要的影像学检查', 'E/e′ ≥15 支持 HFpEF']) + tip('BNP 也会骗人', '肾功能不全、肺栓塞、房颤、老年升高；肥胖降低；约 20% 的 HFpEF 正常'),
    lr: '<h2>左心衰与右心衰</h2>' + tb(['', '左心衰', '右心衰'], [['淤血部位', '肺循环', '体循环'], ['最早或最常见', '<b>劳力性呼吸困难</b>', '<b>消化道症状</b>'], ['体征', '肺底湿啰音、奔马律、交替脉', '颈静脉怒张、<b>肝颈静脉反流征</b>、水肿'], ['极端表现', '急性肺水肿', '心源性肝硬化']]) + tip('全心衰', '右心衰加重后，肺淤血症状反而减轻'),
    grade: '<h2>三套分级</h2>' + tb(['NYHA', '标准'], [['Ⅰ', '日常活动不受限'], ['Ⅱ', '一般活动出现症状'], ['Ⅲ', '低于一般活动即出现症状'], ['Ⅳ', '休息时也有症状']]) + tb(['Killip（急性心梗）', '标准'], [['Ⅰ', '无心衰'], ['Ⅱ', '啰音 &lt;50% 肺野'], ['Ⅲ', '急性肺水肿'], ['Ⅳ', '心源性休克']]) + warn('常见错误', '题干有“急性心肌梗死”就写 Killip，不写 NYHA'),
    quad: '<h2>HFrEF 新四联</h2>' + tb(['药', '代表', '要点'], [['ARNI/ACEI/ARB', '沙库巴曲缬沙坦', '妊娠、血管性水肿禁用；血钾 &gt;5.5 慎用'], ['β 受体拮抗剂', '美托洛尔、比索洛尔、卡维地洛', '稳定后小剂量起；不能骤停'], ['MRA', '螺内酯', '血钾 ≥5.0 或 eGFR ≤30 不用'], ['SGLT2i', '达格列净、恩格列净', '所有 LVEF 类型；与是否糖尿病无关']]) + tip('大题怎么写', '利尿剂缓解淤血 + 四联药改善预后 + 去除诱因'),
    more: '<h2>四联之外</h2>' + tb(['治疗', '条件'], [['伊伐布雷定', 'LVEF ≤35%、窦性、β 受体拮抗剂基础上心率 ≥70'], ['维立西呱', '近期失代偿后稳定，LVEF &lt;45%'], ['地高辛', '仍有症状，或房颤伴快心室率'], ['CRT', 'LVEF ≤35%、QRS &gt;130 ms、窦性，优化用药 3 个月以上'], ['ICD', 'LVEF ≤35%、NYHA Ⅱ～Ⅲ，优化用药 3 个月以上']]) + warn('别写错', '维立西呱是 sGC <b>刺激剂</b>'),
    dig: '<h2>洋地黄</h2>' + ul(['适应证：心衰伴<b>快速房颤</b>', '禁忌：<b>预激伴房颤</b>、梗阻性肥厚型心肌病、二度以上阻滞、病窦、心梗 24 小时内', '中毒诱因：<b>低钾</b>、低镁、高钙、肾功能不全']) + tb(['心电图', '意义'], [['ST-T 鱼钩样', '洋地黄<b>效应</b>，不是中毒'], ['室早二联律', '中毒最常见'], ['房速伴房室阻滞、非阵发性交界区心动过速', '中毒的特征性表现']]) + warn('处理', '停药、补钾；室性心律失常用利多卡因或苯妥英钠，<b>不宜电复律</b>'),
    wet: '<h2>急性心衰分型</h2>' + tb(['型', '先用什么'], [['干暖', '调整口服药'], ['湿暖', '高血压型先扩血管；淤血型先利尿'], ['干冷', '先扩容'], ['湿冷，SBP ≥90', '扩血管 + 利尿'], ['湿冷，SBP &lt;90', '先正性肌力药，再升压药']]) + tip('心源性休克', 'SBP ≤90 超过 30 分钟，PCWP ≥18 mmHg，CI ≤2.2 L/(min·m²)'),
    rescue: '<h2>急性左心衰抢救</h2>' + ul(['坐：端坐、双腿下垂', '氧：高流量吸氧，必要时无创通气', '吗啡 3～5 mg 静注', '呋塞米 20～40 mg 静注', '扩血管：硝酸甘油、硝普钠（SBP &lt;90 禁用）', '毛花苷丙 0.2～0.4 mg：快速房颤', '氨茶碱：喘鸣明显时']) + warn('考法', '突发呼吸困难 + 粉红色泡沫痰 + 两肺满布湿啰音 = 急性左心衰；心梗 24 小时内不用洋地黄')
  };
  var QUIZ = [
    { id: 'cause', q: '心力衰竭最常见的诱因是', o: ['过度劳累', '感染', '心房颤动', '输液过多', '贫血'], a: 1, why: '2024-01 回忆真题；尤其是呼吸道感染' },
    { id: 'cause', q: '引起左心室压力负荷过重的疾病是', o: ['二尖瓣关闭不全', '主动脉瓣关闭不全', '高血压', '动脉导管未闭', '甲状腺功能亢进'], a: 2, why: '其余为容量负荷过重' },
    { id: 'ef', q: '男，66 岁，活动后气促，超声 LVEF 52%，左室壁增厚，E/e′ 18。应诊断为', o: ['HFrEF', 'HFmrEF', 'HFpEF', '右心衰竭', '可排除心衰'], a: 2, why: 'LVEF ≥50% 且充盈压升高' },
    { id: 'ef', q: '急性呼吸困难的病人，BNP 完全正常，最大的意义是', o: ['确诊肺栓塞', '基本排除急性心衰', '说明心衰已好转', '确诊支气管哮喘', '没有意义'], a: 1, why: '阴性预测值高' },
    { id: 'lr', q: '左心衰竭最早出现的症状是', o: ['端坐呼吸', '夜间阵发性呼吸困难', '劳力性呼吸困难', '咳粉红色泡沫痰', '下肢水肿'], a: 2, why: '运动时回心血量增加，肺淤血加重' },
    { id: 'lr', q: '诊断右心衰竭最有特征性的体征是', o: ['下肢水肿', '肝大', '肝颈静脉反流征阳性', '腹水', '发绀'], a: 2, why: '颈静脉征是主要体征，肝颈静脉反流征更具特征性' },
    { id: 'grade', q: '急性前壁心肌梗死病人，双肺底湿啰音，范围小于 50% 肺野。心功能分级为', o: ['NYHA Ⅱ 级', 'NYHA Ⅲ 级', 'Killip Ⅱ 级', 'Killip Ⅲ 级', 'Killip Ⅳ 级'], a: 2, why: '急性心梗用 Killip 分级' },
    { id: 'grade', q: '慢性心衰病人，平地慢走 50 m 即气促，休息时无症状。NYHA 分级为', o: ['Ⅰ 级', 'Ⅱ 级', 'Ⅲ 级', 'Ⅳ 级', '无法分级'], a: 2, why: '低于平时一般活动即出现症状' },
    { id: 'quad', q: '下列哪种药不能改善 HFrEF 病人的长期生存率', o: ['比索洛尔', '沙库巴曲缬沙坦', '螺内酯', '地高辛', '恩格列净'], a: 3, why: '地高辛改善症状、减少住院，对生存率无明显影响' },
    { id: 'quad', q: '心衰病人血钾 5.6 mmol/L，eGFR 26 ml/min，不能使用的是', o: ['呋塞米', '螺内酯', '比索洛尔', '恩格列净', '硝酸甘油'], a: 1, why: '血钾 ≥5.0 或 eGFR ≤30 禁用' },
    { id: 'more', q: '关于维立西呱，正确的是', o: ['sGC 抑制剂', 'sGC 刺激剂', '磷酸二酯酶抑制剂', 'If 通道抑制剂', '醛固酮受体拮抗剂'], a: 1, why: '用于近期失代偿后稳定、LVEF <45% 的病人' },
    { id: 'more', q: 'HFrEF 病人，窦性心律，美托洛尔已到最大耐受剂量，静息心率 84 次/分，LVEF 30%。可加用', o: ['维拉帕米', '地尔硫䓬', '伊伐布雷定', '普罗帕酮', '氨茶碱'], a: 2, why: '窦性、心率 ≥70、LVEF ≤35%' },
    { id: 'dig', q: '洋地黄中毒最常见的心律失常是', o: ['心房颤动', '室性期前收缩二联律', '一度房室阻滞', '窦性心动过速', '心室颤动'], a: 1, why: '鱼钩样 ST-T 只说明用过洋地黄' },
    { id: 'dig', q: '洋地黄中毒引起室性心动过速，处理错误的是', o: ['停用洋地黄', '补钾', '静脉用利多卡因', '同步直流电复律', '静脉用苯妥英钠'], a: 3, why: '洋地黄中毒的室速不宜电复律' },
    { id: 'dig', q: '下列情况最适合用毛花苷丙的是', o: ['预激综合征伴房颤', '梗阻性肥厚型心肌病', '急性心梗发病 6 小时伴左心衰', '心衰伴快速心室率房颤', '二度Ⅱ型房室阻滞'], a: 3, why: '减慢房室传导 + 正性肌力' },
    { id: 'wet', q: '急性心衰病人四肢湿冷、少尿、双肺满布湿啰音，血压 78/50 mmHg。首选', o: ['呋塞米大剂量静注', '硝普钠', '正性肌力药物', '快速补液 1000 ml', 'β 受体拮抗剂'], a: 2, why: '湿冷型且 SBP <90：先正性肌力药，无效加去甲肾上腺素' },
    { id: 'rescue', q: '高血压病人突发端坐呼吸，咳粉红色泡沫痰，血压 210/120 mmHg。下列处理不当的是', o: ['双腿下垂坐位', '高流量吸氧', '静注呋塞米', '静滴硝普钠', '静注美托洛尔 15 mg'], a: 4, why: '重度急性心衰时不能新加大剂量 β 受体拮抗剂' },
    { id: 'rescue', q: '一时分不清是心源性哮喘还是支气管哮喘，可以先用', o: ['吗啡', '肾上腺素', '氨茶碱', '毛花苷丙', '普萘洛尔'], a: 2, why: '吗啡忌用于支气管哮喘，肾上腺素忌用于心源性哮喘' }
  ];
  K.page({
    title: '心力衰竭图解', sub: '病因与诱因、LVEF 三型、左右心衰、NYHA 与 Killip、新四联、洋地黄、急性心衰四型与抢救七步',
    items: [
      { id: 'cause', name: '病因、诱因与恶性循环', short: '病因', group: '认识', cap: '冠心病是首位病因，感染是首位诱因', tourMs: 12500, draw: dCause, html: HTML.cause },
      { id: 'ef', name: 'LVEF 三型与诊断', short: '分型', group: '认识', cap: '≤40%、41%～49%、≥50%；BNP 排除，超声定型', tourMs: 13000, draw: dEf, html: HTML.ef },
      { id: 'lr', name: '左心衰与右心衰', short: '左右', group: '认识', cap: '左心衰堵在肺，右心衰堵在全身', tourMs: 13000, draw: dLr, html: HTML.lr },
      { id: 'grade', name: 'NYHA、Killip 与分期', short: '分级', group: '认识', cap: '慢性用 NYHA，急性心梗用 Killip', tourMs: 12500, draw: dGrade, html: HTML.grade },
      { id: 'quad', name: 'HFrEF 新四联', short: '四联', group: '慢性治疗', cap: 'ARNI、β 受体拮抗剂、醛固酮受体拮抗剂、SGLT2 抑制剂', tourMs: 13000, draw: dQuad, html: HTML.quad, widget: wQuad },
      { id: 'more', name: '四联之外：药与器械', short: '加用', group: '慢性治疗', cap: '伊伐布雷定、维立西呱、CRT、ICD 各看什么数', tourMs: 12500, draw: dMore, html: HTML.more },
      { id: 'dig', name: '洋地黄：效应与中毒', short: '洋地黄', group: '慢性治疗', cap: '鱼钩是效应，二联律是中毒；中毒不宜电复律', tourMs: 12500, draw: dDig, html: HTML.dig },
      { id: 'wet', name: '急性心衰四型', short: '四型', group: '急性心衰', cap: '湿看淤血，冷看灌注；湿冷最重', tourMs: 12500, draw: dWet, html: HTML.wet, widget: wWet },
      { id: 'rescue', name: '急性肺水肿抢救', short: '抢救', group: '急性心衰', cap: '坐、氧、吗、利、扩、强、氨', tourMs: 13000, draw: dRescue, html: HTML.rescue }
    ],
    tableName: '数字表',
    table: '<h2>心衰要背的数字</h2>' + tb(['项目', '数字'], [['HFrEF / HFmrEF / HFpEF', '≤40% / 41%～49% / ≥50%'], ['排除慢性心衰', 'BNP <35，NT-proBNP <125 ng/L'], ['MRA 禁用', '血钾 ≥5.0，eGFR ≤30'], ['伊伐布雷定', 'LVEF ≤35%，心率 ≥70，窦性'], ['维立西呱', 'LVEF <45%'], ['CRT', 'LVEF ≤35%，QRS >130 ms'], ['地高辛浓度', '0.5～0.9 μg/L'], ['6 分钟步行', '<150 重，150～450 中，>450 m 轻'], ['心源性休克', 'SBP ≤90，PCWP ≥18，CI ≤2.2'], ['吗啡', '3～5 mg 静注'], ['呋塞米', '20～40 mg 静注'], ['毛花苷丙', '0.2～0.4 mg 静注']]) + tip('一句话', '四联药管生命，利尿剂和洋地黄管症状'),
    quiz: QUIZ
  });
})();
