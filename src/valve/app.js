/* 心脏瓣膜病杂音图解：按人卫《内科学》第 10 版第三篇第八章（p299–315）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, M = window.Med, C = K.C;

  /* ---------- 1 总图 ---------- */
  function dMap(g, q) {
    K.title(g, '四种杂音：先分收缩期还是舒张期，再看在哪儿最响', '第 10 版 p299–310');
    var A = S('g', null, g); S('rect', { x: 24, y: 54, width: 286, height: 336, rx: 14, class: 'pc' }, A); S('path', { d: 'M92,74C64,84 48,104 46,140L52,372H282L288,140C286,104 270,84 242,74C216,84 200,86 167,86C134,86 118,84 92,74Z', fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 2 }, A); S('path', { d: 'M167,100V250', stroke: 'var(--skin-edge)', 'stroke-width': 13, 'stroke-linecap': 'round', opacity: .5 }, A); for (var i = 0; i < 6; i++) S('path', { d: 'M160,' + (120 + i * 25) + 'C120,' + (118 + i * 25) + ' 84,' + (136 + i * 27) + ' 66,' + (158 + i * 28) + 'M174,' + (120 + i * 25) + 'C214,' + (118 + i * 25) + ' 250,' + (136 + i * 27) + ' 268,' + (158 + i * 28), fill: 'none', stroke: 'var(--skin-edge)', 'stroke-width': 2.4, opacity: .55 }, A);
    var V = [['主', 146, 138, C.red], ['肺', 190, 138, C.blue], ['主二', 192, 168, C.orange], ['三', 182, 236, C.mut], ['二', 226, 232, C.purple]], PT = {}; V.forEach(function (v) { S('circle', { cx: v[1], cy: v[2], r: 15, fill: v[3], stroke: '#fff', 'stroke-width': 2 }, A); K.text(A, v[1], v[2] + 5, v[0], { size: v[0].length > 1 ? 11.5 : 14, bold: true, anchor: 'middle' }).style.fill = 'var(--on)'; PT[v[0]] = v; }); var halo = S('circle', { r: 20, fill: 'none', stroke: C.acc, 'stroke-width': 4, opacity: 0 }, A), rad = S('path', { d: '', stroke: C.acc, 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round', 'stroke-dasharray': '3 9', opacity: 0 }, A);
    K.text(A, 167, 300, '主 主动脉瓣区　肺 肺动脉瓣区', { size: 12.5, bold: true, anchor: 'middle', cls: 'halo' }); K.text(A, 167, 320, '主二 第二听诊区（胸骨左缘第 3 肋间）', { size: 12, bold: true, anchor: 'middle', cls: 'halo' }); K.text(A, 167, 340, '三 三尖瓣区　二 心尖区', { size: 12.5, bold: true, anchor: 'middle', cls: 'halo' });
    var R = [['二尖瓣狭窄', '心尖区', '舒张中晚期隆隆样', '低调，局限，不传导', [{ k: 'rumble', c: C.purple }], [{ k: 'OS', label: '开瓣音' }], C.purple, '二', '', 1.1], ['二尖瓣关闭不全', '心尖区', '全收缩期吹风样', '向左腋下、左肩胛下传导', [{ k: 'holo', c: C.blue }], [], C.blue, '二', 'M240,232C262,226 276,218 284,206', .5], ['主动脉瓣狭窄', '胸骨右缘第 2 肋间', '收缩期喷射样', '粗糙，向颈部传导', [{ k: 'diamond', c: C.red }], [], C.red, '主', 'M144,124C140,108 142,94 146,80', .8], ['主动脉瓣关闭不全', '胸骨左缘第 3 肋间', '舒张期叹气样', '高调，递减，向心尖传导', [{ k: 'decres', c: C.orange }], [], C.orange, '主二', 'M200,184C210,200 218,208 224,216', .7]], ps = [];
    R.forEach(function (r, i2) { var y = 54 + i2 * 85, G = S('g', null, g); S('rect', { x: 322, y: y, width: 614, height: 79, rx: 12, fill: K.mix(r[6], 7), stroke: K.mix(r[6], 50), 'stroke-width': 1.4 }, G); K.text(G, 338, y + 26, r[0], { size: 17, bold: true, color: r[6] }); K.text(G, 338, y + 48, r[1] + '，' + r[2], { size: 13.5, bold: true }); K.text(G, 338, y + 68, r[3], { size: 13, cls: 't-mut' }); var p = M.pcg(G, { x: 604, y: y + 4, w: 324, h: 71, cyc: 2, mur: r[4], ex: r[5], s1: r[9] }); ps.push([p, 300 + i2 * 1900, r]); q.show(G, 200 + i2 * 1900); });
    var a = K.card(g, 24, 402, 450, 0, '一个口诀', ['狭窄：该开的时候开不全；关闭不全：该关的时候关不严', '收缩期该开主动脉瓣、关二尖瓣，舒张期反过来'], { color: C.teal, size: 14, gap: 4 }), b = K.card(g, 484, 402, 452, 0, '听杂音的体位', ['二尖瓣狭窄：左侧卧位，用钟形听诊器', '主动脉瓣关闭不全：坐位前倾、呼气末屏气'], { color: C.acc, size: 14, gap: 4 }); K.equalize([a, b]); q.show(a.g, 8200); q.show(b.g, 9200);
    q.tick = function (t) { ps.forEach(function (p) { p[0].tick(t - p[1], 1700); }); var k = t < 7800 ? Math.min(3, Math.floor(t / 1900)) : Math.floor((t - 7800) / 1500) % 4, r = R[k], v = PT[r[7]]; halo.setAttribute('cx', v[1]); halo.setAttribute('cy', v[2]); halo.setAttribute('r', (20 + 3 * Math.sin(t / 160)).toFixed(1)); halo.setAttribute('opacity', 1); rad.setAttribute('d', r[8] || 'M0,0'); rad.setAttribute('opacity', r[8] ? 1 : 0); rad.setAttribute('stroke-dashoffset', (-t / 40).toFixed(1)); };
  }

  function heartPanel(g, x, y, w, h, o) { var G = S('g', null, g); S('rect', { x: x, y: y, width: w, height: h, rx: 14, class: 'pc' }, G); return { G: G, h: M.left(G, x + w / 2 - 6, y + h * .43, h / 262, o) }; }

  /* ---------- 2 二尖瓣狭窄 ---------- */
  function dMs(g, q) {
    K.title(g, '二尖瓣狭窄：血卡在左房，一路倒灌到肺和右心', '第 10 版 p305–307');
    var P = heartPanel(g, 24, 54, 258, 290, { mo: .16, la: 1.42, lva: 32, lvl: 102 }), H = P.h; K.text(P.G, 218, 94, '左房大', { size: 14, bold: true, color: C.red, cls: 'halo', anchor: 'middle' }); K.text(P.G, 230, 186, '鱼嘴样瓣口', { size: 13.5, bold: true, color: C.purple, cls: 'halo', anchor: 'middle' });
    var pc = M.pcg(g, { x: 294, y: 54, w: 352, h: 92, cyc: 2, mur: [{ k: 'rumble', c: C.purple }], ex: [{ k: 'OS', label: '开瓣音' }], s1: 1.15 }); q.show(pc.g, 700);
    var ch = [['左房压升高', '左房扩大，房颤', C.red], ['肺淤血', '劳力性呼吸困难、咯血', C.orange], ['肺动脉高压', 'P₂ 亢进、Graham-Steell 杂音', C.amber], ['右心衰', '肺淤血反而减轻，水肿、肝大', C.purple]]; ch.forEach(function (c, i) { var b = K.box(g, 294, 156 + i * 48, 352, 41, '', { color: c[2] }); K.text(b, 310, 156 + i * 48 + 27, c[0], { size: 15.5, bold: true, color: c[2] }); K.text(b, 634, 156 + i * 48 + 26, c[1], { size: 13.5, anchor: 'end' }); q.show(b, 2200 + i * 900); });
    var s = K.card(g, 658, 54, 278, 290, '抓这几个体征', ['二尖瓣面容：双颧绀红', 'S₁ 亢进 + 开瓣音：瓣叶还柔软，适合球囊扩张', '瓣叶钙化后：S₁ 减弱、开瓣音消失', '心尖区舒张期震颤', '胸片：梨形心、双心房影', '心电图：二尖瓣型 P 波，宽 >0.12 s'], { color: C.purple, size: 14, tsize: 16.5, gap: 8 }); q.show(s.g, 3200);
    var a = K.card(g, 24, 356, 298, 0, '病因', ['风湿热，20～40 岁女性多见', '约一半病人没有明确的风湿热史'], { color: C.teal, size: 14, gap: 4 }), b2 = K.card(g, 330, 356, 298, 0, '咯血的四种来路', ['大量鲜血：支气管静脉破裂，早期', '粉红泡沫痰：急性肺水肿；血痰；肺梗死'], { color: C.red, size: 14, gap: 4 }), c2 = K.card(g, 636, 356, 300, 0, '两个假主角', ['声音嘶哑：左房和肺动脉压左喉返神经', '吞咽困难：大左房压食管'], { color: C.amber, size: 14, gap: 4 }); K.equalize([a, b2, c2]); [a, b2, c2].forEach(function (k, i) { q.show(k.g, 6200 + i * 800); });
    var e = K.card(g, 24, a.bottom + 10, 912, 0, null, 'Graham-Steell 杂音：肺动脉高压使肺动脉瓣相对关闭不全，胸骨左缘第 2～4 肋间舒张早期吹风样。别和主动脉瓣关闭不全搞混', { color: C.acc, size: 14 }); q.show(e.g, 8700);
    q.tick = function (t) { H.beat(t, 1150); pc.tick(t - 700, 2300); };
  }

  /* ---------- 3 分级与处理 ---------- */
  function dMsg(g, q) {
    K.title(g, '二尖瓣口面积：第 10 版的线往上挪了', '第 10 版 p305、p307 表 3-8-3');
    var X = 60, W = 840, sx = function (v) { return X + v / 6 * W; }, Z = S('g', null, g), y = 86; [[0, 1.6, '重度 <1.5', C.red], [1.6, 2.5, '中度 1.6～2.5', C.orange], [2.5, 4, '轻度 >2.5', C.amber], [4, 6, '正常 4.0～6.0', C.green]].forEach(function (z) { S('rect', { x: sx(z[0]), y: y, width: sx(z[1]) - sx(z[0]) - 2, height: 48, fill: K.mix(z[3], 24), stroke: z[3] }, Z); K.text(Z, (sx(z[0]) + sx(z[1])) / 2, y + 31, z[2], { size: z[1] - z[0] < 1 ? 14 : 17, bold: true, anchor: 'middle', color: z[3] }); }); [1.5, 2.5, 4, 6].forEach(function (v) { K.text(Z, sx(v), y + 68, v + ' cm²', { size: 14, bold: true, anchor: 'middle' }); }); K.text(Z, 24, 74, '瓣口面积', { size: 14, bold: true }); q.show(Z, 100); var pt = S('path', { d: 'M0,0l-10,-15h20Z', fill: C.acc }, g), pv = K.text(g, 0, y - 19, '', { size: 14.5, bold: true, anchor: 'middle', color: C.acc, cls: 'halo' });
    var w = K.card(g, 24, 170, 450, 0, '2025-03 考过：2.0 cm² 是几度？', ['按第 10 版：中度', '旧版（>1.5 轻、1.0～1.5 中、<1.0 重）会选成轻度'], { color: C.red, size: 14.5, tsize: 16.5, gap: 5 }); q.show(w.g, 1500);
    var gr = K.grid(g, { x: 484, y: 170, cols: [100, 116, 118, 118], rh: 31, hh: 32, size: 13.5, head: ['', '面积 cm²', '平均压差', '肺动脉压'], rows: [['轻度', '>2.5', '<5 mmHg', '<30 mmHg'], ['中度', '1.6～2.5', '5～9', '30～<50'], ['重度', '<1.6（表）', '>9', '≥50']], color: function (r, c) { return c === 0 ? [C.amber, C.orange, C.red][r] : null; } }); q.show(gr.g, 3000); w.rect.setAttribute('height', 125);
    var L = [['房颤', '最常见；快室率诱发肺水肿', '控制室率；抗凝用华法林，INR 2～3，不用新型药', C.red], ['急性肺水肿', '重度狭窄的严重并发症', '用扩静脉的硝酸酯；不用扩小动脉药；洋地黄只在快速房颤时用', C.orange], ['血栓栓塞', '20%；其中 80% 有房颤，2/3 栓到脑', '抗凝；经食管超声看左心耳', C.purple], ['大咯血', '早期支气管静脉破裂', '坐位、镇静、利尿，降肺动脉压', C.amber]]; L.forEach(function (l, i) { var yy = 308 + i * 41, G = S('g', null, g); S('rect', { x: 24, y: yy, width: 912, height: 36, rx: 9, fill: K.mix(l[3], 8), stroke: K.mix(l[3], 45) }, G); K.text(G, 40, yy + 24, l[0], { size: 15.5, bold: true, color: l[3] }); K.text(G, 156, yy + 23, l[1], { size: 13.5 }); K.text(G, 924, yy + 23, l[2], { size: 13.5, bold: true, anchor: 'end' }); q.show(G, 4200 + i * 700); });
    var e = K.card(g, 24, 476, 912, 0, null, '重度单纯狭窄、瓣叶柔软、没有血栓、没有明显反流 → 经皮球囊二尖瓣成形术（PBMV）。左房有血栓：先抗凝 2～6 个月再查', { color: C.green, size: 14.5 }); q.show(e.g, 8000);
    q.tick = function (t) { var P2 = [5, 3.2, 2, 1.2, 2], k = Sh.clamp((t - 600) / 1200, 0, 4), i = Math.min(3, Math.floor(k)), v = P2[i] + (P2[i + 1] - P2[i]) * Sh.ease((k - i) * 1.5); pt.setAttribute('transform', 'translate(' + sx(v).toFixed(1) + ',' + (y - 1) + ')'); pv.setAttribute('x', sx(v)); pv.textContent = v.toFixed(1); };
  }
  var wMs = M.calc({
    title: '瓣膜狭窄分级', note: '第 10 版 p301 表 3-8-1、p307 表 3-8-3；二尖瓣重度正文写 <1.5 cm²，表格写 <1.6 cm²',
    fields: [{ k: 'v', label: '哪个瓣', t: 'sel', v: 'm', o: [['m', '二尖瓣'], ['a', '主动脉瓣']] }, { k: 'a', label: '瓣口面积', t: 'num', v: 2, min: .2, max: 7, step: .1, unit: 'cm²' }],
    run: function (v) { if (!(v.a > 0)) return '请填瓣口面积'; if (v.v === 'm') return v.a >= 4 ? '正常（4.0～6.0 cm²）' : v.a > 2.5 ? '<b>轻度</b>二尖瓣狭窄' : v.a >= 1.6 ? '<b>中度</b>二尖瓣狭窄' : '<b>重度</b>二尖瓣狭窄：有症状且瓣膜条件合适，考虑球囊成形'; return v.a > 2 ? '大于 2.0 cm²，未达到狭窄分级（正常 3～4 cm²）' : v.a > 1.5 ? '<b>轻度</b>主动脉瓣狭窄（1.5～2.0）' : v.a > 1 ? '<b>中度</b>主动脉瓣狭窄（1.0～1.5）' : '<b>重度</b>主动脉瓣狭窄（≤1.0）：有症状就应考虑换瓣'; }
  });

  /* ---------- 4 二尖瓣关闭不全 ---------- */
  function dMr(g, q) {
    K.title(g, '二尖瓣关闭不全：收缩期一半血倒回左房', '第 10 版 p308–311');
    var P = heartPanel(g, 24, 54, 258, 290, { mr: 1, la: 1.4, lva: 48, lvl: 118, ao: .9 }), H = P.h; K.text(P.G, 218, 94, '左房大', { size: 14, bold: true, color: C.red, cls: 'halo', anchor: 'middle' }); K.text(P.G, 76, 300, '左室也大', { size: 14, bold: true, color: C.red, cls: 'halo', anchor: 'middle' });
    var pc = M.pcg(g, { x: 294, y: 54, w: 642, h: 92, cyc: 3, mur: [{ k: 'holo', c: C.blue }], ex: [{ k: 'S3', label: 'S₃' }], s1: .45 }); q.show(pc.g, 600);
    var a = K.card(g, 294, 156, 316, 188, '体征', ['心尖区全收缩期吹风样，≥3/6 级', '前叶损害：向左腋下、左肩胛下传', '后叶损害：向心底传', 'S₁ 减弱，心尖抬举样搏动、左下移位', '腱索断裂：海鸥鸣样或乐音样'], { color: C.blue, size: 14, tsize: 16, gap: 6 }), b = K.card(g, 620, 156, 316, 188, '急性和慢性完全不同', ['急性（腱索、乳头肌断裂，心内膜炎）：左房来不及扩，立刻肺水肿', '慢性：可 20 年没症状，一旦心衰进展快', '急性心影正常，慢性左房左室都大'], { color: C.red, size: 14, tsize: 16, gap: 6 }); q.show(a.g, 1800); q.show(b.g, 3200);
    var gr = K.grid(g, { x: 24, y: 356, cols: [150, 381, 381], rh: 30, hh: 30, size: 14, head: ['和二尖瓣狭窄比', '二尖瓣狭窄', '二尖瓣关闭不全'], hcolor: function (i) { return [null, C.purple, C.blue][i]; }, rows: [['S₁', '亢进', '减弱'], ['左心室', '不大', '扩大'], ['感染性心内膜炎', '少见', '较多见'], ['体循环栓塞、房颤', '多见', '房颤也常见，栓塞较少']] }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 4800 + i * 800); });
    var e = K.text(g, 480, 524, '治疗：重度有症状就手术，能修复就不换瓣；急性重度反流用硝普钠过渡，尽快手术', { size: 15, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 8000);
    q.tick = function (t) { H.beat(t, 1050); pc.tick(t - 600, 2600); };
  }

  /* ---------- 5 主动脉瓣狭窄 ---------- */
  function dAs(g, q) {
    K.title(g, '主动脉瓣狭窄三联征：呼吸困难、心绞痛、晕厥', '第 10 版 p299–302');
    var P = heartPanel(g, 24, 54, 258, 290, { ao: .14, lvw: 24, lva: 32, lvl: 100 }), H = P.h; K.text(P.G, 74, 130, '瓣口小', { size: 14, bold: true, color: C.red, cls: 'halo', anchor: 'middle' }); K.text(P.G, 230, 268, '左室向心性肥厚', { size: 13.5, bold: true, color: C.purple, cls: 'halo', anchor: 'middle' });
    var pc = M.pcg(g, { x: 294, y: 54, w: 352, h: 92, cyc: 2, mur: [{ k: 'diamond', c: C.red }], ex: [{ k: 'S4', label: 'S₄' }], s1: .8, s2: .35 }); q.show(pc.g, 600);
    var T3 = [['心绞痛', 5, C.amber, '肥厚心肌缺血；硝酸甘油可缓解但有风险'], ['晕厥', 3, C.orange, '劳力时脑供血不足'], ['心衰', 2, C.red, '劳力性呼吸困难，约 95% 有症状者']], br = []; K.text(g, 294, 172, '出现症状后，不手术约一半人能活多久', { size: 14.5, bold: true, color: C.acc }); T3.forEach(function (r, i) { var y = 184 + i * 54, G = S('g', null, g); K.text(G, 294, y + 22, r[0], { size: 16, bold: true, color: r[2] }); br.push([S('rect', { x: 354, y: y + 6, width: 0, height: 22, rx: 6, fill: K.mix(r[2], 55), stroke: r[2] }, G), r[1] * 48]); K.text(G, 354 + r[1] * 48 + 10, y + 23, r[1] + ' 年', { size: 15.5, bold: true, color: r[2] }); K.text(G, 354, y + 45, r[3], { size: 13, cls: 't-mut' }); q.show(G, 1700 + i * 900); });
    var s = K.card(g, 658, 54, 278, 290, '体征', ['粗糙喷射性杂音，递增递减，向颈部传', '高峰越晚、时间越长，狭窄越重', '脉压小，脉搏细弱、延迟', 'A₂ 减弱，可逆分裂', '心尖抬举样搏动', '胸片：升主动脉狭窄后扩张'], { color: C.red, size: 14, tsize: 16.5, gap: 9 }); q.show(s.g, 3600);
    var gr = K.grid(g, { x: 24, y: 356, cols: [86, 110, 110, 144], rh: 28, hh: 30, size: 13.5, head: ['', '面积 cm²', '射流 m/s', '平均压差 mmHg'], rows: [['轻度', '1.5～2.0', '<3', '<25'], ['中度', '1.0～1.5', '3～3.9', '25～39'], ['重度', '≤1.0', '≥4', '≥40']], color: function (r, c) { return c === 0 ? [C.amber, C.orange, C.red][r] : null; } }); q.show(gr.g, 5200);
    var a = K.card(g, 484, 356, 452, 114, '处理', ['有症状的重度狭窄：换瓣；>65 岁、解剖合适可做 TAVR', '不要用硝酸酯、硝苯地平这类扩血管药', '老年人最常见的病因是退行性钙化；年轻人想二叶瓣'], { color: C.green, size: 14, tsize: 16, gap: 4 }); q.show(a.g, 6600);
    var e = K.text(g, 480, 500, '瓣口 >1.0 cm² 之前常常没症状；三联征一出现，就该手术了', { size: 16, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 8200);
    q.tick = function (t) { H.beat(t, 1050); pc.tick(t - 600, 2300); br.forEach(function (b, i) { b[0].setAttribute('width', (b[1] * Sh.ease((t - 1800 - i * 900) / 800)).toFixed(1)); }); };
  }

  /* ---------- 6 主动脉瓣关闭不全 ---------- */
  function dAr(g, q) {
    K.title(g, '主动脉瓣关闭不全：脉压大，周围血管“咚咚跳”', '第 10 版 p302–304');
    var P = heartPanel(g, 24, 54, 258, 290, { ar: 1, lva: 52, lvl: 126, lvw: 14 }), H = P.h; K.text(P.G, 232, 270, '左室明显扩大', { size: 13.5, bold: true, color: C.red, cls: 'halo', anchor: 'middle' });
    var pc = M.pcg(g, { x: 294, y: 54, w: 352, h: 92, cyc: 2, mur: [{ k: 'decres', c: C.orange }], ex: [{ k: 'S3', label: 'S₃' }], s1: .5, s2: .4 }); q.show(pc.g, 600);
    // 脉压曲线
    var ch = K.chart(g, { x: 340, y: 176, w: 296, h: 150, x0: 0, x1: 4, y0: 30, y1: 190, yticks: [[45, '45'], [80, '80'], [120, '120'], [170, '170']], grid: true, ylabel: 'mmHg', series: [{ pts: [[0, 80], [.3, 118], [.55, 112], [1, 80], [1.3, 118], [1.55, 112], [2, 80], [2.3, 118], [2.55, 112], [3, 80], [3.3, 118], [3.55, 112], [4, 80]], color: C.green, width: 2.6, dash: '6 4', label: '正常', lpos: [3.42, 128] }, { pts: [[0, 46], [.25, 170], [.5, 120], [1, 46], [1.25, 170], [1.5, 120], [2, 46], [2.25, 170], [2.5, 120], [3, 46], [3.25, 170], [3.5, 120], [4, 46]], color: C.red, width: 3.6, label: '关闭不全：170/45', lpos: [1.42, 178] }] }); q.show(ch.g, 1500);
    var N = S('g', null, g); S('rect', { x: 658, y: 54, width: 278, height: 290, rx: 14, class: 'pc' }, N); K.text(N, 674, 82, '周围血管征', { size: 17, bold: true, color: C.red }); var hd = S('g', null, N); S('circle', { cx: 712, cy: 130, r: 22, fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 1.5 }, hd); S('path', { d: 'M690,126C690,104 734,104 734,126C726,116 698,116 690,126Z', fill: 'url(#g-hair)' }, hd); [704, 720].forEach(function (x) { S('circle', { cx: x, cy: 131, r: 2.2, fill: '#3b2c22' }, hd); }); K.text(N, 752, 136, '点头征', { size: 15.5, bold: true }); var nl = S('rect', { x: 692, y: 166, width: 40, height: 26, rx: 12, fill: '#f6c9c0', stroke: 'var(--skin-edge)', 'stroke-width': 1.6 }, N); K.text(N, 752, 185, '毛细血管搏动征', { size: 15.5, bold: true }); var wv = S('path', { d: '', stroke: C.red, 'stroke-width': 3, fill: 'none' }, N); K.text(N, 752, 232, '水冲脉', { size: 15.5, bold: true }); K.text(N, 674, 276, '股动脉枪击音（Traube 征）', { size: 15, bold: true }); K.text(N, 674, 302, 'Duroziez 双重音', { size: 15, bold: true }); K.text(N, 674, 328, '颈动脉搏动明显', { size: 15, bold: true }); q.show(N, 3000);
    var a = K.card(g, 24, 356, 298, 0, '杂音', ['舒张早期、高调、叹气样递减', '坐位前倾、呼气末最清楚', '胸骨左缘第 3 肋间（第二听诊区）'], { color: C.orange, size: 14, gap: 4 }), b = K.card(g, 330, 356, 298, 0, 'Austin-Flint 杂音', ['心尖区舒张期隆隆样，功能性', '反流血把二尖瓣前叶推起来', 'S₁ 不亢进，没有开瓣音'], { color: C.purple, size: 14, gap: 4 }), c = K.card(g, 636, 356, 300, 0, '急性反流', ['心内膜炎、主动脉夹层、外伤', '周围血管征不明显，直接肺水肿、休克', '要尽快手术'], { color: C.red, size: 14, gap: 4 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 5200 + i * 900); });
    var e = K.text(g, 480, a.bottom + 28, '反流量越大，舒张压越低，冠脉灌注越差，所以也会心绞痛', { size: 15, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 8400);
    q.tick = function (t) { H.beat(t, 950); pc.tick(t - 600, 2300); ch.to((t - 1600) / 2200 * 4, false); var u = (t % 950) / 950, k = u < .3 ? Math.sin(u / .3 * Math.PI) : 0; hd.setAttribute('transform', 'translate(0,' + (k * 6).toFixed(1) + ') rotate(' + (k * 7).toFixed(1) + ' 712 150)'); nl.setAttribute('fill', k > .3 ? '#e5727a' : '#f8d9d2'); var d = ''; for (var i = 0; i <= 44; i++) { var p = ((i / 44) * 2 + t / 950) % 1, v = p < .16 ? p / .16 : p < .5 ? 1 - (p - .16) / .34 : 0; d += (i ? 'L' : 'M') + (688 + i * 1.1).toFixed(1) + ',' + (238 - v * 24).toFixed(1); } wv.setAttribute('d', d); };
  }

  /* ---------- 7 心影 ---------- */
  function dShape(g, q) {
    K.title(g, '胸片心影：梨形、靴形、普大、烧瓶', '第 10 版 p300–306、p321');
    var N = 'M-14,-70L-16,-40C-24,-20 -30,10 -26,40C-10,54 30,56 52,46C60,20 40,-8 26,-24C22,-36 20,-52 16,-70Z', SH = [['正常', '', N, C.mut, ''], ['梨形心', '二尖瓣狭窄', 'M-14,-70L-16,-46C-32,-30 -40,4 -34,40C-12,54 24,56 46,46C52,24 44,2 40,-14C46,-30 40,-48 24,-50C19,-56 16,-62 14,-70Z', C.purple, '左房、右室大；肺动脉段突出'], ['靴形心', '主动脉瓣病变、高血压', 'M-18,-70C-26,-56 -22,-40 -22,-30C-28,-10 -30,16 -26,40C-6,54 40,62 82,52C88,28 68,4 42,-10C26,-18 20,-28 26,-42C30,-54 24,-66 18,-70Z', C.red, '左室大；心腰凹陷'], ['普大型', '扩张型心肌病、全心衰', 'M-14,-70L-18,-42C-46,-26 -60,10 -52,42C-20,58 44,60 76,46C80,12 58,-14 32,-28C24,-40 18,-54 16,-70Z', C.orange, '向两侧均匀扩大'], ['烧瓶心', '心包积液', 'M-12,-70L-14,-54C-30,-44 -64,0 -68,46C-30,62 40,64 82,48C78,4 46,-38 22,-52L16,-70Z', C.blue, '随体位改变形状']], ps = [];
    SH.forEach(function (s, i) { var x = 24 + i * 184, G = S('g', null, g), cx = x + 82, cy = 170; S('rect', { x: x, y: 54, width: 176, height: 236, rx: 14, fill: 'var(--scr)', stroke: 'var(--line)' }, G); [[-1], [1]].forEach(function (k) { S('path', { d: 'M' + (cx + k[0] * 12) + ',' + (cy - 78) + 'C' + (cx + k[0] * 60) + ',' + (cy - 96) + ' ' + (cx + k[0] * 84) + ',' + (cy - 20) + ' ' + (cx + k[0] * 84) + ',' + (cy + 54) + 'C' + (cx + k[0] * 50) + ',' + (cy + 40) + ' ' + (cx + k[0] * 20) + ',' + (cy + 52) + ' ' + (cx + k[0] * 8) + ',' + (cy + 60) + 'Z', fill: '#2a3337' }, G); }); var p = S('path', { d: s[2], fill: '#e4eaec', 'fill-opacity': .92, transform: 'translate(' + cx + ',' + (cy + 4) + ')' }, G); if (i) S('path', { d: N, fill: 'none', stroke: '#6c7a80', 'stroke-width': 1.6, 'stroke-dasharray': '4 4', transform: 'translate(' + cx + ',' + (cy + 4) + ')' }, G); K.text(G, x + 88, 80, s[0], { size: 17, bold: true, anchor: 'middle', color: s[3] === C.mut ? '#dfe6e8' : s[3] }); K.text(G, x + 88, 256, s[1], { size: 14, bold: true, anchor: 'middle', color: '#eef3f5' }); K.text(G, x + 88, 277, s[4], { size: 12.5, anchor: 'middle', color: '#9fb2b8' }); q.show(G, 200 + i * 1200); });
    var gr = K.grid(g, { x: 24, y: 304, cols: [132, 195, 195, 195, 195], rh: 32, hh: 34, size: 13.5, head: ['', '二尖瓣狭窄', '二尖瓣关闭不全', '主动脉瓣狭窄', '主动脉瓣关闭不全'], hcolor: function (i) { return [null, C.purple, C.blue, C.red, C.orange][i]; }, rows: [['常见病因', '风湿热', '退化、脱垂、缺血、风湿', '退行性钙化、二叶瓣', '风湿、心内膜炎、马方'], ['最早的房室改变', '左房大', '左房、左室大', '左室肥厚', '左室大'], ['标志体征', '开瓣音、二尖瓣面容', '全收缩期杂音', '细迟脉', '周围血管征'], ['最怕的并发症', '房颤、栓塞、肺水肿', '心衰、心内膜炎', '猝死', '心衰']] }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 6000 + i * 600); });
    var e = K.text(g, 480, 500, '四种瓣膜病的确诊都首选超声心动图', { size: 16.5, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 9000);
  }

  var tb = M.tb, ul = M.ul, tip = M.tip, warn = M.warn;
  var HTML = {
    map: '<h2>四大杂音</h2>' + tb(['病', '部位', '杂音', '传导'], [['二狭', '心尖区', '<b>舒张中晚期隆隆样</b>', '不传导'], ['二闭', '心尖区', '<b>全收缩期吹风样</b>', '左腋下、左肩胛下'], ['主狭', '胸骨右缘 1～2 肋间', '<b>收缩期喷射样</b>', '颈部'], ['主闭', '胸骨左缘第 3 肋间', '<b>舒张早期叹气样</b>', '心尖']]) + tip('B 型题', '四种杂音配四个病；加上 Graham-Steell（肺高压）和 Austin-Flint（主闭）'),
    ms: '<h2>二尖瓣狭窄</h2>' + ul(['病因：<b>风湿热</b>，青壮年女性', '症状：劳力性呼吸困难、咯血、声音嘶哑', '体征：二尖瓣面容、S₁ 亢进、开瓣音、心尖区舒张期隆隆样杂音', 'X 线：<b>梨形心</b>；心电图：二尖瓣型 P 波']) + tip('开瓣音和 S₁ 亢进', '说明瓣叶柔顺、活动好；钙化后消失'),
    msg: '<h2>分级与处理</h2>' + tb(['第 10 版', '瓣口面积'], [['正常', '4.0～6.0 cm²'], ['轻度', '&gt;2.5 cm²'], ['中度', '<b>1.6～2.5 cm²</b>'], ['重度', '&lt;1.5 cm²']]) + warn('真题', '2025-03：瓣口 <b>2.0 cm²</b> 为<b>中度</b>；旧版会算成轻度') + ul(['并发症：<b>房颤最常见</b>；急性肺水肿；血栓栓塞（脑最多）；右心衰', '合并房颤抗凝：<b>华法林</b>，不用新型口服抗凝药', '球囊成形：重度、瓣叶柔软、无血栓、无明显反流']),
    mr: '<h2>二尖瓣关闭不全</h2>' + ul(['心尖区<b>全收缩期吹风样杂音</b>，≥3/6 级，向左腋下传导', 'S₁ 减弱；左房、左室增大', '急性：腱索或乳头肌断裂，迅速肺水肿', '感染性心内膜炎比单纯狭窄多见']) + tip('教材用词', '第 10 版写“二尖瓣反流”，考卷也可能写“关闭不全”，是一回事'),
    as: '<h2>主动脉瓣狭窄</h2>' + ul(['三联征：<b>呼吸困难、心绞痛、晕厥</b>', '喷射性收缩期杂音，向<b>颈部</b>传导；脉搏细迟，脉压小', '重度：面积 ≤1.0 cm²，流速 ≥4 m/s，平均压差 ≥40 mmHg', '有症状的重度狭窄：换瓣（外科或 TAVR）']) + warn('用药', '避免硝酸酯、硝苯地平等扩血管药'),
    ar: '<h2>主动脉瓣关闭不全</h2>' + ul(['舒张早期<b>叹气样递减</b>杂音，坐位前倾呼气末清楚', '脉压增大 → <b>周围血管征</b>：点头征、水冲脉、枪击音、毛细血管搏动征、Duroziez 双重音', '<b>Austin-Flint 杂音</b>：心尖区功能性舒张期隆隆样']) + tip('Austin-Flint 与二狭', '前者 S₁ 不亢进、无开瓣音，伴周围血管征'),
    shape: '<h2>心影</h2>' + tb(['心影', '病'], [['梨形', '二尖瓣狭窄'], ['靴形', '主动脉瓣病变、高血压性心脏病'], ['普大', '扩张型心肌病'], ['烧瓶', '心包积液']]) + ul(['确诊瓣膜病首选<b>超声心动图</b>'])
  };
  var QUIZ = [
    { id: 'map', q: '心尖区闻及全收缩期吹风样杂音，向左腋下传导。最可能是', o: ['二尖瓣狭窄', '二尖瓣关闭不全', '主动脉瓣狭窄', '主动脉瓣关闭不全', '室间隔缺损'], a: 1, why: '前叶损害时向左腋下、左肩胛下传导' },
    { id: 'map', q: '胸骨右缘第 2 肋间粗糙的收缩期喷射性杂音，向颈部传导，见于', o: ['主动脉瓣狭窄', '主动脉瓣关闭不全', '二尖瓣关闭不全', '肺动脉瓣狭窄', '肥厚型梗阻性心肌病'], a: 0, why: '肥厚型梗阻性心肌病的杂音不向颈部传导' },
    { id: 'ms', q: '二尖瓣狭窄听到开瓣音，说明', o: ['瓣叶严重钙化', '瓣叶柔顺、活动度好', '合并二尖瓣关闭不全', '左房有血栓', '肺动脉高压'], a: 1, why: '适合球囊成形' },
    { id: 'ms', q: 'Graham-Steell 杂音的产生是由于', o: ['主动脉瓣反流', '肺动脉高压致肺动脉瓣相对关闭不全', '三尖瓣相对狭窄', '二尖瓣前叶被反流血推起', '左室流出道梗阻'], a: 1, why: '第 4 项是 Austin-Flint 杂音' },
    { id: 'ms', q: '风湿性二尖瓣狭窄病人出现声音嘶哑，原因是', o: ['喉炎', '肿大的左房和扩张的肺动脉压迫左喉返神经', '肺癌', '纵隔淋巴结肿大', '脑栓塞'], a: 1, why: 'Ortner 综合征的机制' },
    { id: 'msg', q: '按第 10 版教材，二尖瓣口面积 2.0 cm² 属于', o: ['正常', '轻度狭窄', '中度狭窄', '重度狭窄', '极重度狭窄'], a: 2, why: '中度 1.6～2.5 cm²（2025-03 考过）' },
    { id: 'msg', q: '二尖瓣狭窄最常见的心律失常是', o: ['心房颤动', '室性期前收缩', '三度房室阻滞', '窦性心动过缓', '室上性心动过速'], a: 0, why: '常先有房早，再到房扑、房颤' },
    { id: 'msg', q: '中度二尖瓣狭窄伴房颤，预防栓塞应选用', o: ['阿司匹林', '达比加群', '利伐沙班', '华法林', '低分子肝素长期皮下注射'], a: 3, why: 'INR 2～3；不用新型口服抗凝药' },
    { id: 'msg', q: '二尖瓣狭窄伴急性肺水肿，窦性心律 110 次/分，不宜使用', o: ['呋塞米', '硝酸甘油', '吗啡', '毛花苷丙', '吸氧'], a: 3, why: '正性肌力药无益，仅在快速房颤时用来减慢心室率' },
    { id: 'mr', q: '急性下壁心梗第 3 天突发急性肺水肿，心尖区新出现 4/6 级收缩期杂音。最可能是', o: ['室间隔穿孔', '乳头肌断裂致急性二尖瓣关闭不全', '心包炎', '主动脉瓣破裂', '右室梗死'], a: 1, why: '后乳头肌断裂多见于下壁心梗' },
    { id: 'as', q: '主动脉瓣狭窄的典型三联征是', o: ['发热、杂音、栓塞', '呼吸困难、心绞痛、晕厥', '低血压、颈静脉怒张、心音遥远', '胸痛、咯血、呼吸困难', '心悸、出汗、头痛'], a: 1, why: '出现症状后预后差，应手术' },
    { id: 'as', q: '重度主动脉瓣狭窄的瓣口面积标准是', o: ['≤0.5 cm²', '≤1.0 cm²', '≤1.5 cm²', '≤2.0 cm²', '≤2.5 cm²'], a: 1, why: '流速 ≥4 m/s，平均压差 ≥40 mmHg' },
    { id: 'as', q: '重度主动脉瓣狭窄病人心绞痛，应避免使用', o: ['吸氧', '硝酸酯类大剂量静滴', '休息', '控制房颤心室率', '尽早换瓣评估'], a: 1, why: '扩血管降低体循环和冠脉灌注压' },
    { id: 'ar', q: '血压 170/45 mmHg，水冲脉、枪击音阳性。最可能的杂音是', o: ['心尖区全收缩期吹风样', '胸骨左缘第 3 肋间舒张早期叹气样', '胸骨右缘第 2 肋间收缩期喷射样', '心尖区舒张中晚期隆隆样伴开瓣音', '胸骨左缘第 2 肋间连续性机器样'], a: 1, why: '主动脉瓣关闭不全的周围血管征' },
    { id: 'ar', q: 'Austin-Flint 杂音和器质性二尖瓣狭窄杂音的区别是，前者', o: ['有开瓣音', 'S₁ 亢进', '无开瓣音、S₁ 不亢进，有周围血管征', '向颈部传导', '为收缩期杂音'], a: 2, why: '功能性杂音，见于主动脉瓣关闭不全' },
    { id: 'shape', q: '胸片示梨形心，最可能是', o: ['高血压性心脏病', '主动脉瓣关闭不全', '二尖瓣狭窄', '心包积液', '扩张型心肌病'], a: 2, why: '左房、右室增大，肺动脉段突出' }
  ];
  K.page({
    title: '心脏瓣膜病杂音图解', sub: '听诊区与四种杂音、二尖瓣狭窄的新分级、主动脉瓣狭窄三联征、周围血管征、胸片心影',
    items: [
      { id: 'map', name: '听诊区与四种杂音', short: '四种杂音', group: '总览', cap: '先分收缩期、舒张期，再看部位和传导', tourMs: 13000, draw: dMap, html: HTML.map },
      { id: 'ms', name: '二尖瓣狭窄', short: '二狭', group: '二尖瓣', cap: '左房大、肺淤血；S₁ 亢进、开瓣音、舒张期隆隆样', tourMs: 12500, draw: dMs, html: HTML.ms },
      { id: 'msg', name: '二尖瓣狭窄分级与处理', short: '分级', group: '二尖瓣', cap: '2.0 cm² 按第 10 版是中度；房颤抗凝用华法林', tourMs: 12500, draw: dMsg, html: HTML.msg, widget: wMs },
      { id: 'mr', name: '二尖瓣关闭不全', short: '二闭', group: '二尖瓣', cap: '全收缩期吹风样，向左腋下传导', tourMs: 12500, draw: dMr, html: HTML.mr },
      { id: 'as', name: '主动脉瓣狭窄', short: '主狭', group: '主动脉瓣', cap: '呼吸困难、心绞痛、晕厥；喷射样向颈部传导', tourMs: 12500, draw: dAs, html: HTML.as },
      { id: 'ar', name: '主动脉瓣关闭不全', short: '主闭', group: '主动脉瓣', cap: '舒张期叹气样；脉压大，周围血管征', tourMs: 12500, draw: dAr, html: HTML.ar },
      { id: 'shape', name: '胸片心影与四病对比', short: '心影', group: '总览', cap: '梨形二狭，靴形主动脉瓣，普大扩心病，烧瓶心包积液', tourMs: 12500, draw: dShape, html: HTML.shape }
    ],
    tableName: '对照表',
    table: '<h2>瓣膜病对照</h2>' + tb(['', '二狭', '二闭', '主狭', '主闭'], [['时相', '舒张中晚期', '全收缩期', '收缩期', '舒张早期'], ['性质', '隆隆样', '吹风样', '喷射样', '叹气样'], ['S₁', '亢进', '减弱', '正常', '减弱'], ['脉压', '—', '—', '小', '大'], ['心影', '梨形', '左房左室大', '左室肥厚', '靴形'], ['重度面积', '<1.5 cm²', '—', '≤1.0 cm²', '—']]) + tip('两个外号杂音', 'Graham-Steell：肺动脉高压；Austin-Flint：主动脉瓣关闭不全'),
    quiz: QUIZ
  });
})();
