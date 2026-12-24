/* 肝硬化图解：按人卫《内科学》第 10 版第四篇第十五章（p417–427）与 p362 表 4-1-1 整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, M = window.Med, C = K.C;
  function panel(g, x, y, w, h, c) { return S('rect', { x: x, y: y, width: w, height: h, rx: 14, class: c ? null : 'pc', fill: c ? K.mix(c, 7) : undefined, stroke: c ? K.mix(c, 50) : undefined }, g); }

  /* ---------- 1 病因与假小叶 ---------- */
  function dPath(g, q) {
    K.title(g, '肝硬化：纤维把肝小叶切碎，重新围成假小叶', '第 10 版 p417–418');
    function hex(G, cx, cy, r, fill, st, w) { var d = ''; for (var i = 0; i < 6; i++) { var a = Math.PI / 6 + i * Math.PI / 3; d += (i ? 'L' : 'M') + (cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1); } return S('path', { d: d + 'Z', fill: fill, stroke: st, 'stroke-width': w || 2 }, G); }
    var A = S('g', null, g); panel(A, 24, 54, 298, 246, C.green); K.text(A, 40, 80, '正常肝小叶', { size: 16, bold: true, color: C.green }); hex(A, 173, 180, 88, K.mix(C.deep, 18), K.mix(C.deep, 55), 2.4); for (var i = 0; i < 24; i++) { var a = i * Math.PI / 12; S('path', { d: 'M' + (173 + 16 * Math.cos(a)).toFixed(1) + ',' + (180 + 16 * Math.sin(a)).toFixed(1) + 'L' + (173 + 72 * Math.cos(a)).toFixed(1) + ',' + (180 + 72 * Math.sin(a)).toFixed(1), stroke: K.mix(C.deep, 60), 'stroke-width': 5, 'stroke-dasharray': '7 3', opacity: .7 }, A); } S('circle', { cx: 173, cy: 180, r: 12, fill: C.blue }, A); for (i = 0; i < 6; i++) { a = Math.PI / 6 + i * Math.PI / 3; [[C.blue, 0, 5], [C.red, 8, 3], [C.green, -7, 3]].forEach(function (d) { S('circle', { cx: (173 + 88 * Math.cos(a) + d[1]).toFixed(1), cy: (180 + 88 * Math.sin(a)).toFixed(1), r: d[2], fill: d[0] }, A); }); } K.text(A, 173, 290, '中央静脉居中，肝细胞索放射状', { size: 13.5, bold: true, anchor: 'middle' }); q.show(A, 100);
    var B = S('g', null, g); panel(B, 332, 54, 298, 246, C.red); K.text(B, 348, 80, '假小叶', { size: 16, bold: true, color: C.red }); [[430, 148, 44], [530, 134, 34], [556, 206, 42], [464, 232, 40], [402, 226, 28]].forEach(function (n, k) { var G = S('g', null, g); S('circle', { cx: n[0], cy: n[1], r: n[2], fill: K.mix(C.deep, 20), stroke: '#7fa8d8', 'stroke-width': 9 }, G); S('circle', { cx: n[0], cy: n[1], r: n[2], fill: 'none', stroke: '#c9dcf4', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, G); var R = M.rnd(k + 3); for (var j = 0; j < 9; j++) S('path', { d: 'M' + (n[0] - n[2] * .6 + R() * n[2] * 1.2).toFixed(1) + ',' + (n[1] - n[2] * .5 + R() * n[2]).toFixed(1) + 'q' + (6 - R() * 12).toFixed(1) + ',' + (6 - R() * 12).toFixed(1) + ' ' + (10 - R() * 20).toFixed(1) + ',' + (10 - R() * 20).toFixed(1), stroke: K.mix(C.deep, 60), 'stroke-width': 5, fill: 'none', opacity: .7 }, G); if (k % 2) S('circle', { cx: n[0] + n[2] * .5, cy: n[1] - n[2] * .3, r: 6, fill: C.blue }, G); q.show(G, 1500 + k * 350); }); K.text(B, 481, 290, '中央静脉偏位、缺如，外面一圈纤维', { size: 13.5, bold: true, anchor: 'middle' }); q.show(B, 1200);
    var c = K.card(g, 640, 54, 296, 246, '谁在推动', ['肝星形细胞被激活，胶原越堆越多', '肝窦变窄、毛细血管化', '肝内阻力升高 → 门静脉高压', '肝细胞少了 → 肝功能减退', '病理见假小叶：确诊依据'], { color: C.purple, size: 14.5, tsize: 16.5, gap: 10 }); q.show(c.g, 3600);
    var gr = K.grid(g, { x: 24, y: 312, cols: [170, 742], rh: 34, hh: 32, size: 14, head: ['病因', '记住'], rows: [['我国最常见', '乙型肝炎病毒（2024-01 考过）；欧美：酒精、丙肝'], ['不会变肝硬化', '甲肝、戊肝：急性自限，不慢性化'], ['其他', '脂肪性肝病、自身免疫、胆汁淤积（PBC）、药物、布-加综合征、缩窄性心包炎、血吸虫'], ['遗传代谢', '肝豆状核变性（铜，常染色体隐性）、血色病（铁）、α₁-抗胰蛋白酶缺乏']], color: function (r, c2) { return c2 === 0 ? [C.red, C.green, C.blue, C.orange][r] : null; } }); gr.rows.forEach(function (r, i2) { q.show(r, 5000 + i2 * 700); }); q.show(gr.cols[1], 4900);
    var e = K.card(g, 24, 487, 912, 0, null, '肝纤维化血清四项（2024-01 考过）：透明质酸、层粘连蛋白、Ⅲ 型前胶原、Ⅳ 型胶原', { color: C.acc, size: 14.5 }); q.show(e.g, 8300);
  }

  /* ---------- 2 两大表现 ---------- */
  function dTwo(g, q) {
    K.title(g, '失代偿期只有两大类：肝不干活了，门脉压力高了', '第 10 版 p418–420');
    var P = K.person(g, 480, 52, 1.2, { jaundice: true, clip: 420 }); if (P.jaundice) P.jaundice(.38);
    var Lb = [['黄疸', [0, 30]], ['蜘蛛痣', [-16, 82]], ['肝掌', [-64, 212]], ['男性乳房发育', [18, 96]], ['腹水，蛙腹', [0, 176]], ['脾大', [26, 132]], ['腹壁静脉曲张', [0, 160]], ['下肢水肿', [24, 306]]];
    var pt = function (a) { return [480 + a[0] * 1.2, 52 + a[1] * 1.2]; }; S('ellipse', { cx: 480, cy: 52 + 178 * 1.2, rx: 50, ry: 48, fill: '#d8b45a', 'fill-opacity': .35, stroke: K.mix(C.amber, 70), 'stroke-width': 1.6 }, g); for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4 + .2; S('path', { d: 'M480,264q' + (14 * Math.cos(a + .5)).toFixed(1) + ',' + (14 * Math.sin(a + .5)).toFixed(1) + ' ' + (34 * Math.cos(a)).toFixed(1) + ',' + (34 * Math.sin(a)).toFixed(1), stroke: '#4d6fb8', 'stroke-width': 2.6, fill: 'none' }, g); } [[-14, 80], [10, 74], [-24, 92]].forEach(function (p) { var c = pt(p); for (var k = 0; k < 6; k++) { var b = k * Math.PI / 3; S('path', { d: 'M' + c[0] + ',' + c[1] + 'l' + (6 * Math.cos(b)).toFixed(1) + ',' + (6 * Math.sin(b)).toFixed(1), stroke: '#c0122c', 'stroke-width': 1.4 }, g); } S('circle', { cx: c[0], cy: c[1], r: 2.2, fill: '#c0122c' }, g); }); [[-64, 212], [64, 212]].forEach(function (p) { var c = pt(p); S('circle', { cx: c[0], cy: c[1], r: 7, fill: '#e05a5a', 'fill-opacity': .75 }, g); });
    var L = [['消化吸收差、营养不良', '厌油、腹胀、消瘦', C.mut], ['黄疸', '肝细胞性，提示肝细胞坏死', C.amber], ['出血、贫血', '凝血因子少 + 血小板少', C.red], ['内分泌失调', '雌激素多：蜘蛛痣、肝掌、乳房发育、睾丸萎缩', C.purple], ['低白蛋白', '水肿、腹水；A/G 倒置', C.blue]], R = [['腹水', '最突出的表现；移动性浊音要 >1000 ml', C.blue], ['侧支循环', '食管胃底静脉曲张最危险；腹壁、痔静脉', C.red], ['脾大、脾亢', '最早出现的体征；血小板和白细胞先少', C.purple]];
    var h1 = K.box(g, 24, 54, 340, 38, '肝功能减退', { color: C.orange, size: 18, solid: true }), h2 = K.box(g, 596, 54, 340, 38, '门静脉高压', { color: C.blue, size: 18, solid: true }); q.show(h1, 200); q.show(h2, 4200);
    L.forEach(function (l, k) { var y = 100 + k * 62, G = S('g', null, g); S('rect', { x: 24, y: y, width: 340, height: 56, rx: 11, fill: K.mix(l[2], 9), stroke: K.mix(l[2], 50) }, G); K.text(G, 38, y + 23, l[0], { size: 15.5, bold: true, color: l[2] === C.mut ? undefined : l[2] }); K.text(G, 38, y + 45, l[1], { size: 13.5 }); q.show(G, 600 + k * 650); });
    R.forEach(function (l, k) { var y = 100 + k * 72, G = S('g', null, g); S('rect', { x: 596, y: y, width: 340, height: 64, rx: 11, fill: K.mix(l[2], 9), stroke: K.mix(l[2], 50) }, G); K.text(G, 610, y + 26, l[0], { size: 16, bold: true, color: l[2] }); K.text(G, 610, y + 50, l[1], { size: 13.5 }); q.show(G, 4600 + k * 800); });
    var c = K.card(g, 596, 318, 340, 92, '代偿期', '没症状或只是乏力、食欲差；脾可以先轻度大，肝功能正常或轻度异常', { color: C.green, size: 13.5, tsize: 15.5 }); q.show(c.g, 7000);
    var e = K.card(g, 24, 424, 912, 0, null, ['2024-01 考过“失代偿期两大类表现”。2026-07 大题依据就按这两列写：黄疸、蜘蛛痣、白蛋白低 + 脾大、腹水、静脉曲张', '两边都有份的：出血（凝血差 + 脾亢）、腹水（门脉高压是决定因素，低白蛋白帮忙）'], { color: C.acc, size: 14.5, gap: 5 }); q.show(e.g, 8300);
  }

  /* ---------- 3 侧支循环 ---------- */
  function dPort(g, q) {
    K.title(g, '门静脉走不通，血就绕路：绕到哪儿，哪儿就曲张', '第 10 版 p419');
    var A = S('g', null, g); panel(A, 24, 54, 560, 400); var bk = S('g', { opacity: .55 }, A); S('path', { d: 'M412,58V170', stroke: K.mix(C.pink, 45), 'stroke-width': 20, 'stroke-linecap': 'butt' }, bk); S('path', { d: 'M402,166C400,150 424,150 446,156C478,166 486,206 470,246C454,282 410,290 372,282C362,272 372,262 386,262C414,258 428,232 420,206C416,190 402,186 402,166Z', fill: K.mix(C.pink, 20), stroke: K.mix(C.pink, 45), 'stroke-width': 2.4 }, bk);
    var LV = M.liver(A, 176, 152, 1.18, { nod: 0 }), spl = S('path', { d: 'M524,170C556,178 560,250 530,276C508,282 500,248 508,222C500,200 506,170 524,170Z', fill: K.mix(C.purple, 40), stroke: K.mix(C.purple, 72), 'stroke-width': 2.6 }, A); K.text(A, 530, 158, '脾', { size: 14, bold: true, anchor: 'middle', color: C.purple });
    var VC = '#5b82d6', V = {}; function vein(d, w, op) { return S('path', { d: d, stroke: VC, 'stroke-width': w, fill: 'none', 'stroke-linecap': 'round', opacity: op == null ? 1 : op }, A); }
    V.smv = vein('M300,444C304,400 306,360 300,316', 13); V.sp = vein('M512,232C460,284 372,300 300,316', 11); V.pv = vein('M300,316C280,268 230,226 178,190', 15);
    var RT = [['cor', 'M262,262C318,236 382,214 404,150V62', '食管胃底静脉曲张', C.red], ['umb', 'M214,150C232,220 200,300 150,362', '腹壁静脉曲张', C.amber], ['rec', 'M302,372C334,384 392,392 424,444', '痔静脉曲张', C.orange], ['ren', 'M470,262C486,304 500,336 520,372', '脾肾分流', C.teal]], P2 = {}; RT.forEach(function (r) { P2[r[0]] = S('path', { d: r[1], stroke: r[3], 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round', opacity: .4 }, A); });
    var beads = []; [[404, 92], [408, 112], [401, 130], [410, 146]].forEach(function (b) { beads.push([S('circle', { cx: b[0], cy: b[1], r: 0, fill: C.red, stroke: '#fff', 'stroke-width': 1.2 }, A), 9]); }); [[424, 440], [414, 428], [432, 430]].forEach(function (b) { beads.push([S('circle', { cx: b[0], cy: b[1], r: 0, fill: C.orange }, A), 7]); }); var cap = S('g', { opacity: 0 }, A); for (var i = 0; i < 9; i++) { var a = i * Math.PI * 2 / 9; S('path', { d: 'M150,372q' + (16 * Math.cos(a + .5)).toFixed(1) + ',' + (16 * Math.sin(a + .5)).toFixed(1) + ' ' + (38 * Math.cos(a)).toFixed(1) + ',' + (38 * Math.sin(a)).toFixed(1), stroke: C.amber, 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }, cap); } S('circle', { cx: 150, cy: 372, r: 5, fill: 'var(--ink)' }, A);
    [['肝', 150, 150], ['门静脉', 226, 252], ['脐', 128, 366]].forEach(function (l) { K.text(A, l[1], l[2], l[0], { size: 14, bold: true, anchor: 'middle', cls: 'halo' }); }); var L2 = [K.text(A, 424, 96, '① 食管胃底', { size: 14.5, bold: true, color: C.red, cls: 'halo' }), K.text(A, 52, 432, '② 腹壁（水母头）', { size: 14.5, bold: true, color: C.amber, cls: 'halo' }), K.text(A, 444, 442, '③ 痔', { size: 14.5, bold: true, color: C.orange, cls: 'halo' }), K.text(A, 508, 392, '④ 左肾静脉', { size: 13.5, bold: true, color: C.teal, cls: 'halo', anchor: 'middle' })]; L2.forEach(function (t, k) { q.show(t, 4400 + k * 500); }); var st = K.text(A, 40, 80, '', { size: 15, bold: true, color: C.red, cls: 'halo' });
    var dots = []; for (i = 0; i < 26; i++) dots.push(S('circle', { r: 3.6, fill: '#fff', stroke: VC, 'stroke-width': 1.4 }, A));
    var K1 = [['① 食管胃底静脉曲张', ['最危险；破裂出血是最常见的致命并发症', '胃冠状静脉 → 食管静脉 → 奇静脉'], C.red], ['② 腹壁静脉曲张', ['脐静脉重新开放；脐以上向上流、脐以下向下流'], C.amber], ['③ 痔静脉曲张', ['直肠上静脉 → 直肠中、下静脉'], C.orange], ['④ 脾肾分流、腹膜后', ['分流的血不经过肝：氨直达大脑，药物半衰期变长'], C.teal]], y = 54; K1.forEach(function (k, j) { var c = K.card(g, 594, y, 342, 0, k[0], k[1], { color: k[2], size: 13.5, tsize: 15.5, gap: 3 }); y = c.bottom + 8; q.show(c.g, 5000 + j * 800); });
    var e = K.card(g, 24, 464, 912, 0, null, '超声：门静脉 >13 mm、脾静脉 >8 mm 提示门脉高压；血小板减少是较早的信号。确认曲张：胃镜', { color: C.acc, size: 14.5 }); q.show(e.g, 8900);
    q.tick = function (t) { var k = Sh.ease((t - 2200) / 2600), PA = [V.smv, V.sp, V.pv, P2.cor, P2.umb, P2.rec, P2.ren]; LV.set(k); st.textContent = k < .05 ? '正常：门静脉血进肝' : k < .95 ? '肝变硬，压力升高' : '侧支开放'; P2.cor.setAttribute('stroke-width', (3 + 10 * k).toFixed(1)); P2.umb.setAttribute('stroke-width', (3 + 5 * k).toFixed(1)); P2.rec.setAttribute('stroke-width', (3 + 5 * k).toFixed(1)); P2.ren.setAttribute('stroke-width', (3 + 5 * k).toFixed(1)); [P2.cor, P2.umb, P2.rec, P2.ren].forEach(function (p) { p.setAttribute('opacity', (.4 + .55 * k).toFixed(2)); }); beads.forEach(function (b) { b[0].setAttribute('r', (b[1] * k * (1 + .08 * Math.sin(t / 200))).toFixed(1)); }); cap.setAttribute('opacity', k.toFixed(2)); spl.setAttribute('transform', 'translate(' + (-528 * .22 * k).toFixed(1) + ',' + (-224 * .22 * k).toFixed(1) + ') scale(' + (1 + .22 * k).toFixed(3) + ')');
      dots.forEach(function (d, i2) { var ph = (t / 2600 + i2 * .137) % 1, grp = i2 % 7, el = PA[grp]; if (grp >= 3 && k < .3) { d.setAttribute('opacity', 0); return; } var sp = grp === 2 ? (1 - .7 * k) : 1, L = el.getTotalLength(), p = el.getPointAtLength(L * ((ph * sp + (1 - sp) * .1) % 1)); d.setAttribute('cx', p.x.toFixed(1)); d.setAttribute('cy', p.y.toFixed(1)); d.setAttribute('opacity', grp === 2 ? (1 - .55 * k).toFixed(2) : 1); }); };
  }

  /* ---------- 4 Child-Pugh ---------- */
  function dChild(g, q) {
    K.title(g, 'Child-Pugh：五样东西，每样 1～3 分', '第 10 版 p362 表 4-1-1');
    var gr = K.grid(g, { x: 24, y: 56, cols: [240, 224, 224, 224], rh: 46, hh: 40, size: 17, head: ['', '1 分', '2 分', '3 分'], hcolor: function (i) { return [null, C.green, C.amber, C.red][i]; }, rows: [['肝性脑病', '无', 'Ⅰ～Ⅱ 期', 'Ⅲ～Ⅳ 期'], ['腹水', '无', '少', '多'], ['总胆红素（μmol/L）', '<34', '34～51', '>51'], ['白蛋白（g/L）', '>35', '28～35', '<28'], ['凝血酶原时间延长（秒）', '<4', '4～6', '>6']], color: function (r, c) { return c === 0 ? C.teal : [null, C.green, C.amber, C.red][c]; } }); gr.rows.forEach(function (r, i) { q.show(r, 400 + i * 700); }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 300); });
    var B = [['A 级', '5～6 分', '1～2 年存活 85%～100%', C.green], ['B 级', '7～9 分', '60%～80%', C.amber], ['C 级', '10～15 分', '35%～45%', C.red]]; B.forEach(function (b, i) { var x = 24 + i * 306, G = S('g', null, g); S('rect', { x: x, y: 340, width: 298, height: 84, rx: 14, fill: K.mix(b[3], 12), stroke: b[3], 'stroke-width': 2 }, G); K.text(G, x + 18, 376, b[0], { size: 24, bold: true, color: b[3] }); K.text(G, x + 280, 374, b[1], { size: 20, bold: true, anchor: 'end' }); K.text(G, x + 18, 408, b[2], { size: 14.5 }); q.show(G, 4400 + i * 700); });
    var e = K.card(g, 24, 438, 912, 0, null, ['记法：脑、腹、胆、白、凝。最低 5 分，不可能是 0 分', '例：意识清楚、中等腹水、胆红素 45、白蛋白 26、凝血酶原时间延长 5 秒 → 1 + 3 + 2 + 3 + 2 = 11 分，C 级'], { color: C.acc, size: 15, gap: 5 }); q.show(e.g, 7000);
    q.tick = function (t) { var o = [[0, 1], [1, 3], [2, 2], [3, 3], [4, 2]], k = t < 7400 ? -1 : Math.min(4, Math.floor((t - 7400) / 900)); if (k < 0) { gr.hlRow(-1); return; } gr.hlRow(o[k][0]); };
  }
  var wChild = M.calc({
    title: 'Child-Pugh 评分', note: '第 10 版 p362 表 4-1-1',
    fields: [{ k: 'h', label: '肝性脑病', t: 'sel', v: 1, o: [[1, '无'], [2, 'Ⅰ～Ⅱ 期'], [3, 'Ⅲ～Ⅳ 期']] }, { k: 'a', label: '腹水', t: 'sel', v: 3, o: [[1, '无'], [2, '少'], [3, '多']] }, { k: 'b', label: '总胆红素', t: 'num', v: 45, min: 1, max: 800, step: 1, unit: 'μmol/L' }, { k: 'l', label: '白蛋白', t: 'num', v: 26, min: 8, max: 60, step: 1, unit: 'g/L' }, { k: 'p', label: '凝血酶原时间比对照延长', t: 'num', v: 5, min: 0, max: 60, step: .5, unit: '秒' }],
    run: function (v) { var s = [+v.h, +v.a, v.b < 34 ? 1 : v.b <= 51 ? 2 : 3, v.l > 35 ? 1 : v.l >= 28 ? 2 : 3, v.p < 4 ? 1 : v.p <= 6 ? 2 : 3], n = s.reduce(function (a, b) { return a + b; }, 0), k = n <= 6 ? 'A' : n <= 9 ? 'B' : 'C'; return '<b>' + n + ' 分，' + k + ' 级</b>（' + s.join(' + ') + '）<br>1～2 年存活率 ' + { A: '85%～100%', B: '60%～80%', C: '35%～45%' }[k]; }
  });

  /* ---------- 5 腹水 ---------- */
  /* ---------- 图版小部件：不规则轮廓、分叶的胰腺、肝癌结节、开窗的腹部、肠袢 ---------- */
  function plBlob(x, y, r, seed, n, k) {   // 不规则团块；k 为扁度
    var P = [], i; function R() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; } R(); n = n || 10;
    for (i = 0; i < n; i++) { var a = i / n * 6.283 + (R() - .5) * .3, q = r * (.82 + R() * .34); P.push([x + Math.cos(a) * q, y + Math.sin(a) * q * (k || 1)]); }
    return Sh.smooth(P, true, .9);
  }
  function plPancreas(g, d, box, o) {   // 小叶状的腺体；box [x, y, 宽, 高]
    o = o || {}; var A = window.Atlas, mx = A.mx, DK = A.DK, PC = o.c || mx('#d9ab7c', 80, 'var(--pan)'), z = o.z || 5, q = A.solid(g, d, PC, { ao: z * 2.6, rim: z * .4, sw: Math.max(1, z * .22) }), s = '', sd = o.seed || 5, k = 0, x, y;
    function R() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } R();
    for (y = box[1]; y < box[1] + box[3] + z; y += z * 1.62, k++) for (x = box[0] + (k % 2) * z; x < box[0] + box[2] + z; x += z * 1.96) { var u = x + (R() - .5) * z * .7, v = y + (R() - .5) * z * .6, w = z * (.86 + R() * .34), h = w * .84; s += 'M' + (u - w).toFixed(1) + ',' + v.toFixed(1) + ' a' + w.toFixed(1) + ',' + h.toFixed(1) + ' 0 1 0 ' + (w * 2).toFixed(1) + ',0 a' + w.toFixed(1) + ',' + h.toFixed(1) + ' 0 1 0 ' + (-w * 2).toFixed(1) + ',0 Z'; }
    S('path', { d: d, fill: mx(PC, 68, DK) }, q.inner); S('path', { d: s, fill: PC, stroke: mx(PC, 50, DK), 'stroke-width': z * .15, 'stroke-opacity': .7, style: 'filter:' + Sh.fx('vol', Math.max(2, Math.round(z * .5))) }, q.inner);
    S('path', { d: d, fill: 'none', stroke: mx(PC, 24, DK), 'stroke-width': z * 3.2, class: 'at-ao', filter: A.blur(z), transform: 'translate(' + -z * .5 + ',' + -z * .7 + ')' }, q.inner); S('path', { d: d, fill: 'none', stroke: mx(PC, 34, '#fff'), 'stroke-width': z * .5, 'stroke-opacity': .5, class: 'at-rim', filter: A.blur(1), transform: 'translate(' + z * .4 + ',' + z * .5 + ')' }, q.inner);
    if (o.duct) { A.line(q.inner, o.duct, mx(PC, 40, DK), z * .85, .6); A.line(q.inner, o.duct, '#f3e2bd', z * .5, .95); } return q;
  }
  function plTumor(g, x, y, r, seed) {   // 肝癌结节：有包膜，切面多色镶嵌
    var A = window.Atlas, mx = A.mx, q = A.solid(g, plBlob(x, y, r, seed, 12), '#d3ab7c', { ao: r * .5, aoo: .5, rim: 2, sw: 1.8, edge: '#6d2a20' }), d = q.body.getAttribute('d');
    [[-.36, -.34, .42, '#dfc08f'], [.36, -.28, .4, '#b98f5e'], [.1, .4, .46, '#c4b277'], [-.46, .3, .34, '#b3584a'], [.5, .3, .28, '#e0c79c'], [.02, -.02, .3, '#a5664d']].forEach(function (p, i) { A.solid(q.inner, plBlob(x + p[0] * r, y + p[1] * r, p[2] * r, seed + 3 + i, 8), p[3], { ao: r * .2, rim: .9, sw: .7, edge: mx(p[3], 52, A.DK) }); });
    S('path', { d: d, fill: 'none', stroke: '#f0dfc6', 'stroke-width': 3.4, 'stroke-opacity': .62 }, q.inner); return q;
  }
  // 躯干正面 + 腹壁开窗。cav 腹腔轮廓；返回腹腔内的图层（已按轮廓裁切）
  function plAbdomen(g, cx, y0, y1, hw, cav, box) {
    var A = window.Atlas, SK = 'var(--skin)', dk = A.mx(SK, 42, '#4a1c10'), LT = '#fff4e6', id = 'ab' + Math.round(cx * 7 + y1), W = S('g', { class: 'flat', 'clip-path': 'url(#' + id + ')' }, g), H = y1 - y0, X = function (a) { return (cx + a * hw).toFixed(1); }, Y = function (v) { return (y0 + v * H).toFixed(1); }, p = function (a, v) { return X(a) + ',' + Y(v); };
    S('rect', { x: box[0], y: box[1], width: box[2], height: box[3], rx: 14 }, S('clipPath', { id: id }, W));
    var M = A.flesh(W, 5.5); S('path', { d: 'M' + p(-.8, -.1) + ' C' + p(-.84, .1) + ' ' + p(-1, .28) + ' ' + p(-1.02, .5) + ' C' + p(-1.03, .72) + ' ' + p(-.92, .86) + ' ' + p(-.9, 1.1) + ' L' + p(.9, 1.1) + ' C' + p(.92, .86) + ' ' + p(1.03, .72) + ' ' + p(1.02, .5) + ' C' + p(1, .28) + ' ' + p(.84, .1) + ' ' + p(.8, -.1) + ' Z' }, M);
    A.soft(W, 'M' + p(-.86, .16) + ' C' + p(-.95, .34) + ' ' + p(-.98, .6) + ' ' + p(-.88, .86), LT, 7, .24, 3.2); A.soft(W, 'M' + p(.9, .2) + ' C' + p(.98, .4) + ' ' + p(.98, .66) + ' ' + p(.86, .9), dk, 9, .28, 4.4); A.soft(W, 'M' + p(-.7, .93) + ' C' + p(-.5, 1) + ' ' + p(-.3, 1.05) + ' ' + p(-.12, 1.08) + ' M' + p(.7, .93) + ' C' + p(.5, 1) + ' ' + p(.3, 1.05) + ' ' + p(.12, 1.08), dk, 2.4, .34, 1.4);
    [[17, A.mx('var(--fat)', 60, A.DK)], [15, 'var(--fat)'], [9.4, A.mx('var(--musc)', 58, A.DK)], [8, 'var(--musc)'], [2.6, A.mx('var(--gut)', 62, '#fff')]].forEach(function (s) { S('path', { d: cav, fill: 'none', stroke: s[1], 'stroke-width': s[0], 'stroke-linejoin': 'round' }, W); });
    var q = A.solid(W, cav, 'var(--cavity)', { ao: 22, aoo: .75, rim: 0, sw: 1, edge: A.mx('var(--gut)', 46, A.DK) }); return { in: q.inner, W: W };
  }
  // 小肠袢：一圈圈环形皱襞
  function plBowel(g, d, w, c) {
    var A = window.Atlas; c = c || 'var(--gut)'; A.shade(g, d, 0, 2); var t = A.tube(g, d, w, c, { cap: 'round' }), p = S('path', { d: d, fill: 'none', stroke: A.mx(c, 44, A.DK), 'stroke-width': (w * .82).toFixed(1), 'stroke-dasharray': '1 ' + (w * .38).toFixed(1), 'stroke-opacity': .32 }, t); S('path', { d: d, fill: 'none', stroke: A.mx(c, 40, '#fff'), 'stroke-width': (w * .7).toFixed(1), 'stroke-dasharray': '.8 ' + (w * .38 + .2).toFixed(1), 'stroke-dashoffset': -1.2, 'stroke-opacity': .3 }, t); return p;
  }
  function dAsc(g, q) {
    K.title(g, '腹水：一推一漏一留，治疗也按这三条来', '第 10 版 p419–420、p423–424');
    var A = S('g', null, g); panel(A, 24, 54, 286, 236); var AB = plAbdomen(A, 167, 56, 290, 86, 'M112,86 C100,108 92,140 90,170 C90,220 98,252 120,272 H214 C236,252 244,220 244.8,170 C242,140 234,108 222,86 C190,76 144,76 112,86 Z', [25, 55, 284, 234]); plBowel(AB.in, 'M112,238 C112,218 136,216 142,230 C148,246 172,246 176,230 C180,214 206,216 212,232', 18); plBowel(AB.in, 'M104,206 C104,184 128,182 134,197 C140,212 160,212 164,196 C168,180 190,180 195,196 C200,211 224,210 228,190', 19); M.liver(AB.in, 152, 126, .48, { nod: 1, gb: false }); var fl = S('path', { d: '', fill: C.amber, 'fill-opacity': .62, class: 'flat' }, AB.in), lb = K.text(A, 167, 283, '', { size: 13, bold: true, anchor: 'middle', cls: 'halo' }); var dr = []; for (var i = 0; i < 9; i++) dr.push(S('circle', { r: 3, fill: '#8fc3ff' }, A)); q.show(A, 100);
    var Cc = [['推：门静脉高压', '决定性因素；内脏毛细血管压高，液体往外推', C.red], ['漏：白蛋白 <30 g/L', '胶体渗透压低，水留不住', C.orange], ['留：肾素、醛固酮、抗利尿激素多', '肾脏拼命留钠留水', C.blue]]; Cc.forEach(function (c, k) { var y = 54 + k * 81, G = S('g', null, g); S('rect', { x: 322, y: y, width: 298, height: 74, rx: 12, fill: K.mix(c[2], 9), stroke: K.mix(c[2], 55), 'stroke-width': 1.5 }, G); K.text(G, 336, y + 28, c[0], { size: c[0].length > 12 ? 14.5 : 16, bold: true, color: c[2] }); K.text(G, 336, y + 54, c[1], { size: 13 }); q.show(G, 900 + k * 900); });
    var s = K.card(g, 632, 54, 304, 236, '抽水化验', ['SAAG ≥11 g/L：门静脉高压', 'SAAG <11 g/L：结核、肿瘤', '没感染时是漏出液', '多形核白细胞 ≥250×10⁶/L：自发性细菌性腹膜炎', '血性：查肝癌、结核、门静脉血栓'], { color: C.teal, size: 14.5, tsize: 16.5, gap: 9 }); q.show(s.g, 3600);
    var ST = [['限钠、限水', '盐 <2 g/天，水 <1 L', C.green], ['利尿', '螺内酯 : 呋塞米 = 100 : 40', C.blue], ['补白蛋白', '利尿不好时配合', C.amber], ['TIPS，或放腹水', '放 1000 ml 补白蛋白 8 g', C.orange], ['肝移植', '', C.red]]; ST.forEach(function (c, k) { var x = 24 + k * 183, h = 60 + k * 10, G = S('g', null, g); S('rect', { x: x, y: 400 - h, width: 178, height: h, rx: 11, fill: K.mix(c[2], 14), stroke: c[2], 'stroke-width': 1.7 }, G); K.text(G, x + 89, 400 - h + 25, (k + 1) + ' ' + c[0], { size: 15.5, bold: true, anchor: 'middle', color: c[2] }); if (c[1]) K.para(G, x + 89, 400 - h + 46, c[1], { size: 12.5, width: 166, anchor: 'middle' }); q.show(G, 5000 + k * 600); });
    var a = K.card(g, 24, 412, 450, 0, '自发性细菌性腹膜炎', ['腹水 + 发热、腹痛、腹水长得快、突然肝性脑病', '多为革兰氏阴性杆菌；三代头孢或头孢哌酮，至少 2 周'], { color: C.red, size: 14, tsize: 16, gap: 4 }), b = K.card(g, 484, 412, 452, 0, '利尿别太快', ['没有水肿：每天减重 ≤0.5 kg；有水肿：≤1 kg', '太快会诱发肝性脑病、肝肾综合征、低钾碱中毒'], { color: C.acc, size: 14, tsize: 16, gap: 4 }); K.equalize([a, b]); q.show(a.g, 8000); q.show(b.g, 9000);
    q.tick = function (t) { var k = Sh.ease((t - 400) / 3400), y = 262 - 92 * k, d = 'M' + (90 + 0) + ',' + y.toFixed(1), n; for (n = 0; n <= 12; n++) d += 'L' + (90 + n * 12.9).toFixed(1) + ',' + (y + 2.4 * Math.sin(t / 230 + n)).toFixed(1); d += 'C244,220 236,252 214,272H120C98,252 90,220 90,' + y.toFixed(1) + 'Z'; fl.setAttribute('d', d); lb.textContent = k > .95 ? '移动性浊音阳性：>1000 ml' : '腹水越来越多'; dr.forEach(function (c, i2) { var v = ((t / 1500 + i2 / 9) % 1); c.setAttribute('cx', (124 + (i2 * 37) % 88).toFixed(1)); c.setAttribute('cy', (152 + v * Math.max(6, y - 150)).toFixed(1)); c.setAttribute('opacity', v > .92 ? 0 : 1); }); };
  }

  /* ---------- 6 肝性脑病 ---------- */
  function dHe(g, q) {
    K.title(g, '肝性脑病：肠子里的氨没人处理，直接进了大脑', '第 10 版 p420–422、p425–426');
    var A = S('g', null, g); panel(A, 24, 54, 330, 300); S('path', { d: 'M64,96C54,80 74,64 96,68C112,56 142,60 150,76C168,84 166,108 148,112C138,124 112,122 104,114C88,120 66,114 64,96Z', fill: 'var(--cortex)', stroke: 'none', class: 'flat' }, A); window.Atlas.brainLat(A, { clip: A.lastChild.getAttribute('d'), k: .3, map: window.Atlas.latBox([59, 168, 59, 122]) }); K.text(A, 178, 90, '脑', { size: 15, bold: true, color: C.pink }); M.liver(A, 238, 176, .56, { nod: 1, gb: false }); K.text(A, 296, 214, '肝：处理不动', { size: 13.5, bold: true, anchor: 'middle', color: C.deep, cls: 'halo' }); M.colon(A, 180, 288, .46, {}); K.text(A, 42, 262, '肠道细菌', { size: 13.5, bold: true, color: C.amber }); K.text(A, 42, 280, '产氨', { size: 13.5, bold: true, color: C.amber }); var p1 = S('path', { d: 'M196,250C214,236 226,220 230,202', stroke: K.mix(C.blue, 55), 'stroke-width': 8, fill: 'none', opacity: .6 }, A), p2 = S('path', { d: 'M160,250C110,220 96,170 104,126', stroke: K.mix(C.red, 60), 'stroke-width': 8, fill: 'none', opacity: .7 }, A); K.text(A, 40, 186, '门体分流', { size: 13.5, bold: true, color: C.red, cls: 'halo' }); var nh = []; for (var i = 0; i < 12; i++) { var G = S('g', null, A); S('circle', { r: 8, fill: C.amber }, G); T(G, 0, 3.6, 'NH₃', { 'font-size': 8, 'text-anchor': 'middle', 'font-weight': 700, fill: '#2a1c02' }); nh.push(G); } q.show(A, 100);
    var gr = K.grid(g, { x: 366, y: 54, cols: [112, 330, 128], rh: 38, hh: 32, size: 13.5, head: ['分期', '表现', '扑翼样震颤'], rows: [['0 潜伏期', '没有症状，只有心理智力测试异常', '无'], ['1 前驱期', '性格改变、睡眠倒错', '可有'], ['2 昏迷前期', '嗜睡、行为异常、定向力障碍', '有，脑电图有特征性异常'], ['3 昏睡期', '昏睡，能叫醒', '有'], ['4 昏迷期', '叫不醒', '引不出']], color: function (r, c) { return c === 0 ? [C.green, C.amber, C.orange, C.red, C.deep][r] : r === 4 && c === 2 ? C.red : null; } }); gr.rows.forEach(function (r, i2) { q.show(r, 1600 + i2 * 700); }); gr.cols.forEach(function (c, i2) { if (i2) q.show(c, 1500); });
    var c0 = K.card(g, 366, 286, 570, 68, null, '诱因：消化道出血、大量排钾利尿、放腹水、高蛋白饮食、便秘、感染、镇静催眠药、手术', { color: C.red, size: 14.5 }); q.show(c0.g, 5400);
    var a = K.card(g, 24, 366, 298, 0, '减少氨', ['乳果糖：肠道变酸，氨变成铵排走', '利福昧明'.replace('昧', '昔') + '：抑制产氨细菌', '清积血：生理盐水或弱酸液灌肠'], { color: C.green, size: 14, tsize: 16, gap: 4 }), b = K.card(g, 330, 366, 298, 0, '促进代谢', ['门冬氨酸鸟氨酸', '急性期先停蛋白，醒后从 20 g/天加起', '纠正低钾碱中毒'], { color: C.blue, size: 14, tsize: 16, gap: 4 }), c = K.card(g, 636, 366, 300, 0, '千万别', ['肥皂水灌肠：碱性，氨更容易吸收', '苯二氮䓬、阿片、巴比妥类镇静', '烦躁时可用异丙嗪、氯苯那敏'], { color: C.acc, size: 14, tsize: 16, gap: 4 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i2) { q.show(k.g, 6400 + i2 * 900); });
    var e = K.text(g, 480, 520, '结肠 pH >6：NH₃ 被吸收；pH <6：变成 NH₄⁺，随大便排出', { size: 15.5, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 9200);
    q.tick = function (t) { nh.forEach(function (n, k) { var u = ((t / 3400 + k / 12) % 1), el = k % 3 === 0 ? p1 : p2, L = el.getTotalLength(), p = el.getPointAtLength(L * Math.min(1, u * 1.1)); n.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ',' + p.y.toFixed(1) + ')'); n.setAttribute('opacity', u > .93 ? 0 : 1); }); };
  }

  /* ---------- 7 其他并发症 ---------- */
  function dComp(g, q) {
    K.title(g, '并发症一张表：题干里抓一条线索就够', '第 10 版 p420–426');
    var gr = K.grid(g, { x: 24, y: 54, cols: [176, 356, 380], rh: 46, hh: 34, size: 14, head: ['并发症', '线索', '处理'], rows: [
      ['食管胃底静脉曲张出血', '最常见的致命并发症；大量呕血、休克', '生长抑素或特利加压素 + 内镜套扎；见出血页'],
      ['肝性脑病', '性格改变、扑翼样震颤、血氨高', '去诱因、乳果糖、利福昔明'],
      ['自发性细菌性腹膜炎', '发热、腹痛、腹水骤增；多形核 ≥250×10⁶/L', '三代头孢，至少 2 周'],
      ['肝肾综合征', '少尿、氮质血症；尿检和肾脏结构正常', '特利加压素 + 白蛋白；TIPS；肝移植'],
      ['肝肺综合征', '肝硬化 + 低氧、发绀、杵状指；没有心肺原发病', '吸氧；肝移植'],
      ['门静脉血栓', '脾切除后多见；腹胀痛、血性腹水、难控的出血', '早期低分子肝素抗凝；TIPS'],
      ['原发性肝癌', '肝区痛、肝迅速增大、血性腹水、AFP 升高', '见肝癌页；每 6 个月查 AFP + 超声'],
      ['电解质紊乱', '低钠、低钾低氯碱中毒', '低钠 <125 易引起肝肾综合征；补钾']], color: function (r, c) { return c === 0 ? [C.red, C.purple, C.orange, C.blue, C.teal, C.pink, C.deep, C.amber][r] : null; } }); gr.rows.forEach(function (r, i) { q.show(r, 400 + i * 900); }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 300); });
    var e = K.card(g, 24, 468, 912, 0, null, '治本：乙肝病毒阳性就长期抗病毒（恩替卡韦、替诺福韦），戒酒，不乱吃保肝药。晚期唯一能治好的是肝移植', { color: C.acc, size: 14.5 }); q.show(e.g, 8600);
  }

  var tb = M.tb, ul = M.ul, tip = M.tip, warn = M.warn;
  var HTML = {
    path: '<h2>病因与病理</h2>' + ul(['我国最常见：<b>乙型肝炎病毒</b>；欧美：酒精、丙肝', '甲肝、戊肝<b>不</b>引起肝硬化', '病理特征：<b>假小叶</b>']) + warn('真题', '2024-01：肝硬化病因 HBV；肝纤维化四项：透明质酸、层粘连蛋白、Ⅲ 型前胶原、Ⅳ 型胶原') + tip('肝豆状核变性', '常染色体隐性，铜沉积，角膜 K-F 环'),
    two: '<h2>失代偿期</h2>' + tb(['肝功能减退', '门静脉高压'], [['黄疸、出血、贫血', '<b>腹水</b>'], ['蜘蛛痣、肝掌', '<b>侧支循环</b>'], ['低白蛋白', '<b>脾大、脾亢</b>']]) + warn('真题', '2024-01 考过两大类表现') + tip('蜘蛛痣、肝掌', '雌激素灭活减少'),
    port: '<h2>侧支循环</h2>' + ul(['<b>食管胃底静脉曲张</b>：最危险', '腹壁静脉曲张：脐周放射状', '痔静脉曲张', '脾肾分流、腹膜后吻合支']) + tip('超声', '门静脉主干 &gt;13 mm，脾静脉 &gt;8 mm'),
    child: '<h2>Child-Pugh</h2>' + tb(['', '1', '2', '3'], [['脑病', '无', '1～2', '3～4'], ['腹水', '无', '少', '多'], ['胆红素', '&lt;34', '34～51', '&gt;51'], ['白蛋白', '&gt;35', '28～35', '&lt;28'], ['PT 延长', '&lt;4', '4～6', '&gt;6']]) + tip('分级', 'A 5～6，B 7～9，C 10～15'),
    asc: '<h2>腹水</h2>' + ul(['机制：<b>门静脉高压</b>（决定因素）、低白蛋白、水钠潴留', 'SAAG <b>≥11 g/L</b> 提示门静脉高压', '治疗：限钠 → 螺内酯 + 呋塞米（100:40）→ 白蛋白 → TIPS 或放腹水', '放 1000 ml 补白蛋白 8 g']) + warn('自发性细菌性腹膜炎', '多形核白细胞 ≥250×10⁶/L'),
    he: '<h2>肝性脑病</h2>' + ul(['机制：<b>氨中毒</b>最重要', '最有意义的体征：<b>扑翼样震颤</b>（4 期引不出）', '首选：<b>乳果糖</b>；利福昔明', '急性期限蛋白']) + warn('禁忌', '肥皂水灌肠；苯二氮䓬类、阿片类、巴比妥类'),
    comp: '<h2>并发症</h2>' + ul(['最常见的致命并发症：食管胃底静脉曲张出血', '肝肾综合征：肾脏无实质病变', '肝肺综合征：低氧，无原发心肺病', '脾切除后要防门静脉血栓']) + tip('病因治疗', '乙肝抗病毒，酒精性戒酒')
  };
  var QUIZ = [
    { id: 'path', q: '我国引起肝硬化最常见的病因是', o: ['酒精', '乙型肝炎病毒', '丙型肝炎病毒', '血吸虫', '自身免疫性肝炎'], a: 1, why: '2024-01 考过' },
    { id: 'path', q: '不会发展为肝硬化的病毒性肝炎是', o: ['乙型', '丙型', '丁型', '戊型', '乙型重叠丁型'], a: 3, why: '甲型、戊型为急性自限性' },
    { id: 'path', q: '肝硬化的特征性病理改变是', o: ['肝细胞脂肪变', '桥接坏死', '假小叶形成', '碎屑样坏死', '胆汁淤积'], a: 2, why: '纤维间隔重新分割肝小叶' },
    { id: 'path', q: '反映肝纤维化的血清指标不包括', o: ['透明质酸', '层粘连蛋白', 'Ⅲ 型前胶原', 'Ⅳ 型胶原', '甲胎蛋白'], a: 4, why: '前四项是肝纤四项' },
    { id: 'two', q: '蜘蛛痣和肝掌的发生是由于', o: ['雌激素增多', '雄激素增多', '醛固酮增多', '凝血因子减少', '脾功能亢进'], a: 0, why: '肝脏灭活雌激素减少' },
    { id: 'two', q: '下列属于门静脉高压表现的是', o: ['黄疸', '肝掌', '脾大', '男性乳房发育', '低白蛋白血症'], a: 2, why: '另外两项是腹水、侧支循环' },
    { id: 'port', q: '诊断门静脉高压最有意义的是', o: ['蜘蛛痣', '食管胃底静脉曲张', '黄疸', '下肢水肿', '肝大'], a: 1, why: '侧支循环形成最有特异性' },
    { id: 'child', q: '肝硬化，无肝性脑病，少量腹水，胆红素 40 μmol/L，白蛋白 30 g/L，凝血酶原时间延长 3 秒。Child-Pugh 为', o: ['5 分，A 级', '6 分，A 级', '8 分，B 级', '10 分，C 级', '12 分，C 级'], a: 2, why: '1 + 2 + 2 + 2 + 1 = 8' },
    { id: 'child', q: 'Child-Pugh 评分不包括', o: ['肝性脑病', '腹水', '转氨酶', '白蛋白', '凝血酶原时间'], a: 2, why: '脑、腹、胆、白、凝' },
    { id: 'asc', q: '肝硬化腹水形成的决定性因素是', o: ['低白蛋白血症', '门静脉高压', '醛固酮增多', '抗利尿激素增多', '淋巴液减少'], a: 1, why: '第 10 版 p419' },
    { id: 'asc', q: '肝硬化腹水病人突发发热、腹痛，腹水多形核白细胞 620×10⁶/L。首选', o: ['抗结核药', '头孢曲松', '大量放腹水', '加大呋塞米', '普萘洛尔'], a: 1, why: '自发性细菌性腹膜炎，≥250×10⁶/L' },
    { id: 'asc', q: '治疗肝硬化腹水，首选的利尿方案是', o: ['单用呋塞米', '螺内酯 + 呋塞米', '甘露醇', '氢氯噻嗪单用', '乙酰唑胺'], a: 1, why: '约 100:40，避免低钾' },
    { id: 'he', q: '肝性脑病病人灌肠禁用', o: ['生理盐水', '乳果糖稀释液', '稀醋酸', '肥皂水', '弱酸性液'], a: 3, why: '碱性环境促进氨吸收' },
    { id: 'he', q: '肝硬化病人出现嗜睡、随地便溺、扑翼样震颤阳性。属肝性脑病', o: ['0 期', '1 期', '2 期', '3 期', '4 期'], a: 2, why: '昏迷前期，脑电图有特征性异常' },
    { id: 'he', q: '乳果糖治疗肝性脑病的主要机制是', o: ['保护肝细胞', '降低肠道 pH，减少氨的吸收', '直接中和血氨', '抑制胃酸', '补充支链氨基酸'], a: 1, why: '并有导泻作用' },
    { id: 'he', q: '肝性脑病病人烦躁不安，可选用', o: ['地西泮', '吗啡', '苯巴比妥', '异丙嗪', '哌替啶'], a: 3, why: '其余均可加重昏迷' },
    { id: 'comp', q: '肝硬化病人少尿、血肌酐进行性升高，尿常规正常，肾脏超声正常。最可能是', o: ['急性肾小管坏死', '肝肾综合征', '急进性肾炎', '尿路梗阻', '间质性肾炎'], a: 1, why: '肾脏无实质性病变' },
    { id: 'comp', q: '乙肝肝硬化代偿期，乙肝病毒 DNA 阳性。最重要的治疗是', o: ['保肝药', '恩替卡韦长期抗病毒', '干扰素短期', '脾切除', '白蛋白'], a: 1, why: '去除病因' }
  ];
  K.page({
    title: '肝硬化图解', sub: '假小叶、失代偿两大表现、门体侧支循环、Child-Pugh 计分、腹水阶梯、肝性脑病、并发症总表',
    items: [
      { id: 'path', name: '病因与假小叶', short: '病因病理', group: '认识', cap: '我国乙肝最多；纤维切碎肝小叶', tourMs: 12500, draw: dPath, html: HTML.path },
      { id: 'two', name: '失代偿两大表现', short: '两大表现', group: '认识', cap: '肝功能减退 + 门静脉高压', tourMs: 12500, draw: dTwo, html: HTML.two },
      { id: 'port', name: '门静脉高压与侧支', short: '侧支循环', group: '认识', cap: '食管胃底最危险，腹壁、痔、脾肾', tourMs: 13000, draw: dPort, html: HTML.port },
      { id: 'child', name: 'Child-Pugh 分级', short: 'Child', group: '评估', cap: '脑、腹、胆、白、凝，5～15 分', tourMs: 12500, draw: dChild, html: HTML.child, widget: wChild },
      { id: 'asc', name: '腹水', short: '腹水', group: '并发症', cap: '限钠、利尿、白蛋白、TIPS、移植', tourMs: 12500, draw: dAsc, html: HTML.asc },
      { id: 'he', name: '肝性脑病', short: '肝性脑病', group: '并发症', cap: '氨中毒；乳果糖；禁肥皂水和镇静药', tourMs: 13000, draw: dHe, html: HTML.he },
      { id: 'comp', name: '并发症总表', short: '并发症', group: '并发症', cap: '出血、脑病、感染、肝肾、肝肺、血栓、癌', tourMs: 12500, draw: dComp, html: HTML.comp }
    ],
    tableName: '数字表',
    table: '<h2>肝硬化要背的数字</h2>' + tb(['项目', '数字'], [['移动性浊音', '腹水 &gt;1000 ml'], ['SAAG', '≥11 g/L 为门静脉高压'], ['自发性腹膜炎', '多形核 ≥250×10⁶/L；抗生素 ≥2 周'], ['螺内酯 : 呋塞米', '100 : 40'], ['放腹水 1000 ml', '白蛋白 8 g'], ['钠摄入', '氯化钠 &lt;2 g/d'], ['减重', '无水肿 ≤0.5 kg/d，有水肿 ≤1 kg/d'], ['门静脉内径', '&gt;13 mm'], ['Child-Pugh', 'A 5～6，B 7～9，C 10～15'], ['普萘洛尔', '心率不低于 55，收缩压不低于 90'], ['肝癌筛查', '每 6 个月 AFP + 超声']]) + tip('大题怎么写诊断', '乙型肝炎后肝硬化失代偿期 + 门静脉高压 + 食管胃底静脉曲张破裂出血 + 失血性贫血/休克'),
    quiz: QUIZ
  });
})();
