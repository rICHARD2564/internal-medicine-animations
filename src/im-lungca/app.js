/* 肺癌图解：按人卫《内科学》第 10 版第二篇第九章（p86–98）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, M = window.Med, C = K.C;

  /* ---------- 1 病理四型 ---------- */
  function dPath(g, q) {
    K.title(g, '先分中央型和周围型，再分四种病理', '第 10 版 p87–88');
    var L = M.lungs(g, 176, 206, 1.32), n1 = L.spot([-27, -20], 'node', { r: 12, color: C.red }), n2 = L.spot([30, -12], 'node', { r: 12, color: C.purple }), n3 = L.spot([-64, 36], 'node', { r: 9, color: C.blue }), n4 = L.spot([60, -38], 'node', { r: 9, color: C.amber });
    var P = [
      ['鳞癌', '中央型', ['老年男性，与吸烟关系最密切', '生长慢、转移晚，手术机会多', '易坏死成癌性空洞；高钙血症'], C.red, n1, [-27, -20]],
      ['小细胞癌', '中央型', ['恶性程度最高，转移最早', '对化疗、放疗最敏感', '副肿瘤综合征最多'], C.purple, n2, [30, -12]],
      ['腺癌', '周围型', ['最常见；女性、不吸烟者多', '血行转移早，常侵犯胸膜出胸水', 'EGFR 突变多，有靶向药'], C.blue, n3, [-64, 36]],
      ['大细胞癌', '周围型', ['少见，<10%', '分化差，恶性程度高', '要手术标本才能确诊'], C.amber, n4, [60, -38]]
    ];
    P.forEach(function (p, i) {
      var x = 356 + (i % 2) * 294, y = 56 + (i >> 1) * 148, c = K.card(g, x, y, 286, 138, null, '', { color: p[3] });
      K.text(c.g, x + 16, y + 30, p[0], { size: 19, bold: true, color: p[3] }); K.pill(c.g, x + 270, y + 28, p[1], { color: p[3], anchor: 'end', size: 13 });
      p[2].forEach(function (s, k) { K.text(c.g, x + 16, y + 60 + k * 25, '• ' + s, { size: 14.5 }); });
      p[4].setAttribute('opacity', .15); q.show(c.g, 500 + i * 1500); q.at(500 + i * 1500, function () { p[4].setAttribute('opacity', 1); });
      p.r = S('circle', { cx: 176 + p[5][0] * 1.32, cy: 206 + p[5][1] * 1.32, r: 22, fill: 'none', stroke: p[3], 'stroke-width': 2.4, opacity: 0 }, g);
    });
    K.text(g, 176, 346, '中央型：段及段以上支气管，靠肺门', { size: 13.5, anchor: 'middle' }); K.text(g, 176, 366, '周围型：段以下支气管，靠外周', { size: 13.5, anchor: 'middle' });
    var b = S('g', null, g), X = 24, W = 912, y0 = 388; K.text(b, X, y0 + 8, '治疗上只分两大类', { size: 15, bold: true });
    var r1 = S('rect', { x: X, y: y0 + 18, width: 0, height: 40, rx: 8, fill: K.mix(C.teal, 40), stroke: C.teal }, b), r2 = S('rect', { x: X + W * .85 + 4, y: y0 + 18, width: 0, height: 40, rx: 8, fill: K.mix(C.purple, 45), stroke: C.purple }, b);
    var t1 = K.text(b, X + W * .425, y0 + 44, '非小细胞肺癌（NSCLC）约 85%：鳞癌、腺癌、大细胞癌；早期首选手术', { size: 15.5, bold: true, anchor: 'middle', op: 0 }), t2 = K.text(b, X + W * .927, y0 + 44, 'SCLC 约 15%', { size: 15, bold: true, anchor: 'middle', op: 0 }); q.show(b, 6400); q.at(7400, function () { Sh.fade(t1, 1, 400); Sh.fade(t2, 1, 400); });
    var e = K.card(g, 24, 464, 912, 0, null, '与吸烟关系最密切：鳞癌和小细胞癌（2024-01 考过）。鳞、小在中央，腺、大在周围', { color: C.acc, size: 15 }); q.show(e.g, 8600);
    q.tick = function (t) { var u = Sh.ease((t - 6500) / 900); r1.setAttribute('width', (W * .85 * u).toFixed(1)); r2.setAttribute('width', (W * .15 * u - 4 > 0 ? W * .15 * u - 4 : 0).toFixed(1)); P.forEach(function (p, i) { var a = t - 500 - i * 1500; p.r.setAttribute('opacity', a > 0 && a < 1500 ? 1 : 0); p.r.setAttribute('r', 20 + 5 * Math.sin(t / 160)); }); };
  }

  /* ---------- 2 局部扩展 ---------- */
  function dLocal(g, q) {
    K.title(g, '肿瘤压到谁，就出谁的症状', '第 10 版 p89');
    var cx = 480, cy = 266, s = 1.72, L = M.lungs(g, cx, cy, s, { fissure: false }), O = L.over;
    // 食管、上腔静脉、主动脉弓、喉返神经、交感神经
    var es = S('path', { d: 'M8,-112C8,-60 10,-20 8,90', stroke: K.mix(C.orange, 70), 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round', opacity: .8 }, O), svc = S('path', { d: 'M-15,-104V-20', stroke: K.mix(C.blue, 75), 'stroke-width': 11, fill: 'none', 'stroke-linecap': 'round' }, O), ao = S('path', { d: 'M-2,-26C-2,-62 26,-64 26,-32V60', stroke: K.mix(C.red, 60), 'stroke-width': 11, fill: 'none', 'stroke-linecap': 'round' }, O), rl = S('path', { d: 'M20,-112V-62C20,-38 6,-40 5,-58V-100', stroke: C.green, 'stroke-width': 2.6, fill: 'none' }, O), sy = S('path', { d: 'M-34,-112C-34,-96 -30,-84 -30,-70', stroke: C.amber, 'stroke-width': 2.6, 'stroke-dasharray': '4 3', fill: 'none' }, O);
    var fl = L.fluid('L', 52); fl.setAttribute('opacity', 0);
    var TM = [
      { t: '喉返神经：声音嘶哑', b: '多在左侧：左喉返神经绕主动脉弓下，路程长', c: C.green, n: [16, -48], side: 1, y: 58 },
      { t: '上腔静脉阻塞综合征', b: '上肢、颈面部水肿，胸壁静脉曲张', c: C.blue, n: [-16, -46], side: 0, y: 196 },
      { t: '颈交感神经：Horner 综合征', b: '肺上沟瘤（Pancoast 瘤）：患侧眼睑下垂、瞳孔缩小、眼球内陷、少汗', c: C.amber, n: [-36, -80], side: 0, y: 58 },
      { t: '食管：吞咽困难', b: '还可形成气管-食管瘘，反复肺部感染', c: C.orange, n: [9, 14], side: 1, y: 176 },
      { t: '胸膜、心包：积液', b: '血性胸水、心脏压塞；胸膜受侵时胸痛随呼吸加重', c: C.red, n: [66, 62], side: 1, y: 294 },
    ], els = [];
    TM.forEach(function (m, i) {
      var x = m.side ? 676 : 24, c = K.card(g, x, m.y, 260, 0, m.t, m.b, { color: m.c, size: 14, tsize: 15.5 }), G = S('g', null, g), px = cx + m.n[0] * s, py = cy + m.n[1] * s;
      S('path', { d: 'M' + (m.side ? 674 : 286) + ',' + (m.y + 40) + 'L' + px + ',' + py, stroke: m.c, 'stroke-width': 1.8, 'stroke-dasharray': '5 4', fill: 'none' }, G); m.dot = S('circle', { cx: px, cy: py, r: 13, fill: m.c, 'fill-opacity': .55, stroke: m.c, 'stroke-width': 2 }, G); q.show(G, 500 + i * 1500); q.show(c.g, 700 + i * 1500); els.push(m); if (i === 4) q.at(500 + i * 1500, function () { fl.setAttribute('opacity', 1); });
    });
    // Horner 小脸
    var F = S('g', { transform: 'translate(24,308)' }, g); S('rect', { x: 0, y: 0, width: 260, height: 134, rx: 14, class: 'pc' }, F); K.text(F, 16, 26, 'Horner：患侧（右）眼', { size: 14.5, bold: true, color: C.amber });
    [[74, 1], [186, 0]].forEach(function (e) { var x = e[0], sick = e[1], h = sick ? 9 : 19; S('path', { d: 'M' + (x - 36) + ',78Q' + x + ',' + (78 - h * 1.7) + ' ' + (x + 36) + ',78Q' + x + ',' + (78 + 24) + ' ' + (x - 36) + ',78Z', fill: '#fdfdfb', stroke: 'var(--skin-edge)', 'stroke-width': 2 }, F); S('circle', { cx: x, cy: 80, r: 10.5, fill: '#7a5a3c' }, F); S('circle', { cx: x, cy: 80, r: sick ? 2.6 : 5.4, fill: '#16110d' }, F); S('path', { d: 'M' + (x - 38) + ',' + (sick ? 66 : 54) + 'Q' + x + ',' + (sick ? 58 : 38) + ' ' + (x + 38) + ',' + (sick ? 66 : 54), stroke: 'var(--skin-edge)', 'stroke-width': 3, fill: 'none' }, F); }); K.text(F, 74, 122, '眼裂小、瞳孔小', { size: 13, bold: true, anchor: 'middle', color: C.amber }); K.text(F, 186, 122, '正常', { size: 13, anchor: 'middle', cls: 't-mut' }); q.show(F, 4200);
    var e = K.card(g, 24, 458, 912, 0, null, ['远处转移：脑（头痛、呕吐、偏瘫）、骨（多为溶骨性）、肝、肾上腺；淋巴结转移最常摸到的是锁骨上窝，固定、质硬', '同样是声音嘶哑：左侧肺癌压的是喉返神经，二尖瓣狭窄时是左房大、肺动脉扩张压的'], { color: C.acc, size: 14, gap: 2 }); q.show(e.g, 8600);
    q.tick = function (t) { els.forEach(function (m, i) { m.dot.setAttribute('r', (11 + 3 * Math.sin(t / 260 + i)).toFixed(1)); }); };
  }

  /* ---------- 3 副肿瘤 ---------- */
  function dPara(g, q) {
    K.title(g, '副肿瘤综合征：不是转移，是肿瘤的“远程影响”', '第 10 版 p90');
    var P = K.person(g, 480, 58, 1.2, {});
    var L = [
      ['抗利尿激素分泌失调（SIADH）', '低钠、低渗：厌食、恶心、嗜睡、抽搐', '小细胞癌', C.purple, 24, 56, [0, 10]],
      ['异位 ACTH 综合征', '低钾、代碱、高血糖、高血压、色素沉着；向心性肥胖少见', '小细胞癌、类癌', C.purple, 24, 164, 'abdR'],
      ['肌无力样综合征（Lambert-Eaton）', '近端肌无力，反复活动后反而好转；新斯的明反应差', '小细胞癌', C.purple, 24, 292, 'thighR'],
      ['类癌综合征', '喘息、皮肤潮红、水样腹泻、阵发性心动过速', '小细胞癌、腺癌', C.blue, 656, 56, 'cheekL'],
      ['高钙血症', '口渴多尿、恶心便秘，重者昏迷', '鳞癌', C.red, 656, 182, 'chestL'],
      ['杵状指、肥大性骨关节病', '长骨远端骨膜炎，疼痛肿胀', '非小细胞癌', C.teal, 656, 286, 'handL']
    ];
    L.forEach(function (l, i) {
      var left = l[4] < 400, w = left ? 296 : 280, c = K.card(g, l[4], l[5], w, 0, l[0], l[1], { color: l[3], size: 14, tsize: 15.5 }), a = P.at(l[6]), G = S('g', null, g), py = l[5] + 34;
      c.rect.setAttribute('height', c.bottom - l[5] + 26); K.pill(c.g, l[4] + w - 12, c.bottom + 13, l[2], { color: l[3], anchor: 'end', size: 13.5, solid: true });
      S('path', { d: 'M' + (left ? l[4] + w + 2 : l[4] - 2) + ',' + py + 'L' + a[0] + ',' + a[1], stroke: l[3], 'stroke-width': 1.8, fill: 'none', 'stroke-dasharray': '5 4' }, G); S('circle', { cx: a[0], cy: a[1], r: 8, fill: l[3], 'fill-opacity': .4, stroke: l[3], 'stroke-width': 2 }, G); q.show(c.g, 400 + i * 1200); q.show(G, 700 + i * 1200);
    });
    P.mark('cheekL', 'flush', { rx: 8, ry: 6 }); P.mark('cheekR', 'flush', { rx: 8, ry: 6 });
    var b = K.card(g, 656, 390, 280, 0, '大细胞癌', '分泌促性腺激素：男性乳房发育', { color: C.amber, size: 14, tsize: 15.5 }); q.show(b.g, 7700);
    var e = K.card(g, 24, 470, 912, 0, null, '记法：会“分泌”的多半是小细胞癌（ADH、ACTH）；高“钙”找“鳞”癌；“杵状指”找非小细胞癌', { color: C.acc, size: 15 }); q.show(e.g, 8700);
  }

  /* ---------- 4 影像 ---------- */
  function dImage(g, q) {
    K.title(g, '胸片认肺癌：倒 S 征、分叶毛刺、偏心厚壁空洞', '第 10 版 p91');
    var bg = 'var(--scr)', ed = '#7d8d93';
    // 中央型
    var A = S('g', null, g); S('rect', { x: 24, y: 54, width: 222, height: 258, rx: 14, fill: bg, stroke: 'var(--line)' }, A); K.text(A, 135, 80, '中央型', { size: 16.5, bold: true, anchor: 'middle', color: C.red }); var L = M.lungs(A, 135, 186, .88, { fill: '#2b3438', edge: '#6e7f86', fissure: false }); L.lobe('RUL', '#e9eef0', .55); L.spot([-22, -14], 'node', { r: 14, color: '#f3f6f7', op: .95 }); S('path', { d: 'M-80,-26C-58,-34 -48,-22 -38,-8C-32,4 -20,6 -10,-2', stroke: C.red, 'stroke-width': 3.6, fill: 'none', 'stroke-linecap': 'round' }, L.over); K.text(A, 135, 286, '倒 S 征', { size: 15, bold: true, anchor: 'middle', color: '#ff9c92' }); K.text(A, 135, 304, '右上叶不张 + 肺门肿块', { size: 12.5, anchor: 'middle', color: '#9fb2b8' }); q.show(A, 200);
    // 周围型放大
    var B = S('g', null, g); S('rect', { x: 254, y: 54, width: 222, height: 258, rx: 14, fill: bg, stroke: 'var(--line)' }, B); K.text(B, 365, 80, '周围型', { size: 16.5, bold: true, anchor: 'middle', color: C.blue }); S('path', { d: 'M466,96C452,150 452,214 466,262', stroke: ed, 'stroke-width': 4, fill: 'none' }, B);
    S('path', { d: Sh.smooth([[318, 160], [336, 138], [354, 146], [374, 130], [398, 146], [404, 172], [396, 190], [402, 208], [376, 226], [352, 218], [330, 224], [316, 198], [324, 180]], true, .9), fill: '#eef2f3', 'fill-opacity': .88 }, B); var sp = '', R = M.rnd(8); for (var i = 0; i < 30; i++) { var a = i / 30 * 6.283, r0 = 45, r1 = r0 + 7 + R() * 9; sp += 'M' + (361 + Math.cos(a) * r0).toFixed(1) + ',' + (180 + Math.sin(a) * r0).toFixed(1) + 'L' + (361 + Math.cos(a) * r1).toFixed(1) + ',' + (180 + Math.sin(a) * r1).toFixed(1); } S('path', { d: sp, stroke: '#dfe6e8', 'stroke-width': 1.3 }, B); S('path', { d: 'M404,176L455,170M404,186L454,196', stroke: '#dfe6e8', 'stroke-width': 1.6 }, B); K.text(B, 365, 286, '分叶、细毛刺、脐凹', { size: 14.5, bold: true, anchor: 'middle', color: '#8fc0ff' }); K.text(B, 365, 304, '牵拉胸膜', { size: 12.5, anchor: 'middle', color: '#9fb2b8' }); q.show(B, 1500);
    // 三种空洞
    var CV = [['癌性空洞', '厚壁、偏心、内缘凹凸不平', C.amber, function (G, x, y) { S('path', { d: Sh.smooth([[x - 46, y - 8], [x - 30, y - 42], [x + 6, y - 48], [x + 42, y - 26], [x + 48, y + 12], [x + 24, y + 42], [x - 16, y + 46], [x - 42, y + 24]], true, .9), fill: '#e8edef', 'fill-opacity': .9 }, G); S('path', { d: Sh.smooth([[x - 2, y - 32], [x + 12, y - 24], [x + 26, y - 26], [x + 30, y - 8], [x + 38, y + 4], [x + 22, y + 10], [x + 12, y + 4], [x - 2, y + 6], [x - 6, y - 8], [x - 12, y - 18]], true, .9), fill: bg }, G); }], ['肺脓肿', '壁较厚、内有液平，周围炎症浸润', C.green, function (G, x, y) { S('circle', { cx: x, cy: y, r: 56, fill: '#e8edef', 'fill-opacity': .16 }, G); S('circle', { cx: x, cy: y, r: 44, fill: '#e8edef', 'fill-opacity': .85 }, G); S('circle', { cx: x, cy: y, r: 29, fill: bg }, G); S('path', { d: 'M' + (x - 28.6) + ',' + (y + 5) + 'H' + (x + 28.6) + 'A29,29 0 0 1 ' + (x - 28.6) + ',' + (y + 5) + 'Z', fill: '#e8edef', 'fill-opacity': .85 }, G); }], ['结核空洞', '多在尖后段、背段，旁有卫星灶', C.purple, function (G, x, y) { S('circle', { cx: x, cy: y, r: 36, fill: '#e8edef', 'fill-opacity': .8 }, G); S('circle', { cx: x, cy: y, r: 28, fill: bg }, G); [[48, -22], [54, 6], [40, 34], [-46, 26], [-52, -14]].forEach(function (p) { S('circle', { cx: x + p[0], cy: y + p[1], r: 5, fill: '#e8edef', 'fill-opacity': .75 }, G); }); }]];
    CV.forEach(function (c, k) { var x = 484 + k * 153, G = S('g', null, g); S('rect', { x: x, y: 54, width: 146, height: 258, rx: 14, fill: bg, stroke: 'var(--line)' }, G); K.text(G, x + 73, 80, c[0], { size: 16, bold: true, anchor: 'middle', color: c[2] }); c[3](G, x + 73, 174); K.para(G, x + 73, 270, c[1], { size: 13.5, width: 130, anchor: 'middle', color: '#dfe6e8' }); q.show(G, 2900 + k * 1200); });
    var gr = K.grid(g, { x: 24, y: 326, cols: [150, 254, 254, 254], rh: 34, hh: 32, size: 14, head: ['病人长什么样', '肺癌', '肺脓肿', '肺结核'], rows: [['起病', '慢，刺激性咳嗽、痰中带血', '急，寒战高热', '慢，低热、盗汗、乏力'], ['痰', '找癌细胞', '大量脓臭痰', '抗酸杆菌'], ['治疗反应', '抗生素后阴影吸收不全或反复', '抗生素有效', '抗结核有效']] }); gr.cols.forEach(function (c, k) { if (k) q.show(c, 5200 + k * 800); });
    var e = K.card(g, 24, 474, 912, 0, null, '同一部位反复肺炎，或抗感染后阴影不消，先排除中央型肺癌堵住支气管', { color: C.acc, size: 15 }); q.show(e.g, 8800);
  }

  /* ---------- 5 检查 ---------- */
  function dDx(g, q) {
    K.title(g, '肿瘤在哪儿，就从哪条路取病理', '第 10 版 p91–94');
    var cx = 214, cy = 220, s = 1.5, L = M.lungs(g, cx, cy, s, { fissure: false }); L.spot([26, -10], 'node', { r: 11, color: C.red }); L.spot([-66, 32], 'node', { r: 10, color: C.blue }); L.spot([0, -30], 'node', { r: 7, color: C.amber, dy: 10 });
    var scope = S('path', { d: 'M' + cx + ',46V' + (cy - 46 * s) + 'L' + (cx + 22 * s) + ',' + (cy - 14 * s), stroke: C.red, 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g), sl = scope.getTotalLength ? scope.getTotalLength() : 200; scope.setAttribute('stroke-dasharray', sl + ' ' + sl); var nd = S('g', null, g); S('path', { d: 'M34,' + (cy + 32 * s) + 'H' + (cx - 66 * s), stroke: C.blue, 'stroke-width': 4 }, nd); S('rect', { x: 20, y: cy + 32 * s - 8, width: 22, height: 16, rx: 3, fill: C.blue }, nd);
    var lb = S('g', null, g); K.text(lb, cx + 60, 78, '支气管镜', { size: 15, bold: true, color: C.red, cls: 'halo' }); K.text(lb, 26, cy + 32 * s + 30, 'CT 引导下', { size: 13.5, bold: true, color: C.blue, cls: 'halo' }); K.text(lb, 26, cy + 32 * s + 48, '经皮肺穿刺', { size: 13.5, bold: true, color: C.blue, cls: 'halo' }); q.show(lb, 2600);
    var R = [['中央型', '支气管镜活检、刷检、灌洗', '能直接看到近端约 1/3 的支气管', C.red], ['周围型', 'CT 引导下经皮肺穿刺', '注意气胸、出血', C.blue], ['纵隔、肺门淋巴结', '超声支气管镜（EBUS）、纵隔镜', '帮助定 N 分期', C.amber], ['有胸水', '胸水找癌细胞、胸腔镜', '血性、增长快', C.green], ['最简便', '痰脱落细胞学', '连送 3 次以上，敏感性低于 70%', C.mut]];
    R.forEach(function (r, i) { var y = 54 + i * 58, G = S('g', null, g); S('rect', { x: 416, y: y, width: 520, height: 50, rx: 11, fill: K.mix(r[3], 9), stroke: K.mix(r[3], 55), 'stroke-width': 1.4 }, G); K.text(G, 432, y + 31, r[0], { size: 15.5, bold: true, color: r[3] === C.mut ? null : r[3] }); K.text(G, 576, y + 21, r[1], { size: 15, bold: true }); K.text(G, 576, y + 41, r[2], { size: 13, cls: 't-mut' }); q.show(G, 1200 + i * 900); });
    var y1 = 356, a = K.card(g, 24, y1 + 32, 298, 0, '筛查', ['高危人群做低剂量 CT（LDCT）', '与胸片相比，肺癌死亡率下降 20%'], { color: C.teal, size: 14, tsize: 16, gap: 4 }), b = K.card(g, 330, y1 + 32, 298, 0, '分期', ['胸部增强 CT；PET-CT 看转移', '脑转移做 MRI，骨转移做骨显像'], { color: C.purple, size: 14, tsize: 16, gap: 4 }), c = K.card(g, 636, y1 + 32, 300, 0, '肿瘤标志物（只作参考）', ['CEA：腺癌；CYFRA21-1、SCC：鳞癌', 'NSE、ProGRP：小细胞癌'], { color: C.amber, size: 14, tsize: 16, gap: 4 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 6200 + i * 800); });
    var e = K.text(g, 480, a.bottom + 28, '确诊靠病理。PET-CT 再亮、标志物再高，也不能代替活检', { size: 15.5, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 8800);
    q.tick = function (t) { var u = Sh.clamp(((t % 12500) - 600) / 1800, 0, 1); scope.setAttribute('stroke-dashoffset', (sl * (1 - u)).toFixed(1)); nd.setAttribute('transform', 'translate(' + (-46 * (1 - Sh.clamp(((t % 12500) - 1800) / 1200, 0, 1))).toFixed(1) + ',0)'); };
  }

  /* ---------- 6 分期 ---------- */
  function dStage(g, q) {
    K.title(g, '分期抓两条线：T 看 3、5、7 cm，N 看同侧还是对侧', '第 10 版 p94–95 表 2-9-1');
    var TT = [['T1', '≤3 cm', 3, C.green], ['T2', '>3～5 cm', 5, C.amber], ['T3', '>5～7 cm', 7, C.orange], ['T4', '>7 cm', 8.6, C.red]], cr = [], X = [82, 194, 330, 486];
    TT.forEach(function (t, i) { var c = S('circle', { cx: X[i], cy: 136, r: 0, fill: t[3], 'fill-opacity': .45, stroke: t[3], 'stroke-width': 2 }, g); cr.push([c, t[2] * 8.2]); var G = S('g', null, g); K.text(G, X[i], 230, t[0], { size: 18, bold: true, anchor: 'middle', color: t[3] }); K.text(G, X[i], 250, t[1], { size: 14, bold: true, anchor: 'middle' }); q.show(G, 400 + i * 800); });
    var gr = K.grid(g, { x: 24, y: 264, cols: [66, 494], rh: 27, hh: 28, size: 13.5, head: ['', '除了大小，还看侵犯到谁、转移到哪'], rows: [['T2', '侵犯主支气管但未到隆突；侵及脏胸膜；阻塞性肺炎或不张'], ['T3', '侵及胸壁（含肺上沟瘤）、膈神经、心包；同一肺叶有癌结节'], ['T4', '侵及纵隔、心脏、大血管、隆突、喉返神经、食管、椎体、膈肌'], ['M1', 'a 胸腔内播散（恶性胸水、对侧肺）；b 单发远处；c 多发远处']], color: function (r, c) { return c === 0 ? [C.amber, C.orange, C.red, C.purple][r] : null; } }); q.show(gr.g, 3800);
    var L = M.lungs(g, 768, 168, 1.12, { fissure: false }); L.spot([-52, 20], 'node', { r: 10, color: C.acc }); K.text(g, 768, 66, '', { size: 12 });
    var ND = [['N1', '同侧支气管旁、肺门', [-26, -10], C.green], ['N2', '同侧纵隔、隆突下', [-8, -42], C.amber], ['N3', '对侧纵隔或肺门；锁骨上（不论哪侧）', [16, -48], C.red]];
    ND.forEach(function (n, i) { var G = S('g', null, g), p = [768 + n[2][0] * 1.12, 168 + n[2][1] * 1.12]; S('circle', { cx: p[0], cy: p[1], r: 8, fill: n[3], stroke: 'var(--pan)', 'stroke-width': 1.5 }, G); K.box(G, 604, 276 + i * 44, 332, 38, '', { color: n[3] }); K.text(G, 620, 301 + i * 44, n[0], { size: 16, bold: true, color: n[3] }); K.text(G, 660, 301 + i * 44, n[1], { size: 14.5 }); q.show(G, 5000 + i * 900); });
    var sg = S('g', null, g); S('circle', { cx: 768 + 34, cy: 168 - 104, r: 7, fill: C.red, stroke: 'var(--pan)', 'stroke-width': 1.5 }, sg); K.text(sg, 768 + 46, 168 - 100, '锁骨上', { size: 13, bold: true, color: C.red }); q.show(sg, 6800);
    var a = K.card(g, 24, 416, 450, 0, '小细胞癌另用两分法', ['局限期：局限于同侧半胸，能放进一个放射野', '广泛期：超出同侧半胸，包括恶性胸水、心包积液和血行转移'], { color: C.purple, size: 14, gap: 4 }), b = K.card(g, 484, 416, 452, 0, '分期定治疗（非小细胞癌）', ['Ⅰ、Ⅱ 期：首选根治性手术；ⅢA 期部分可手术，多学科综合', 'ⅢB 期以后：不以手术为主；有远处转移就是 Ⅳ 期'], { color: C.blue, size: 14, gap: 4 }); K.equalize([a, b]); q.show(a.g, 7700); q.show(b.g, 8600);
    q.tick = function (t) { cr.forEach(function (c, i) { c[0].setAttribute('r', (c[1] * Sh.ease((t - 300 - i * 800) / 700)).toFixed(1)); }); };
  }

  /* ---------- 7 治疗 ---------- */
  function dTx(g, q) {
    K.title(g, '治疗分岔：先看病理，再看分期，晚期看基因', '第 10 版 p96–98');
    var r = K.box(g, 390, 54, 180, 40, '活检病理', { color: C.acc, size: 17 }), n = K.box(g, 90, 126, 420, 40, '非小细胞肺癌', { color: C.blue, size: 17 }), s = K.box(g, 648, 126, 280, 40, '小细胞肺癌', { color: C.purple, size: 17 }); q.show(r, 200); q.show(K.arrow(g, 440, 96, 330, 122, { w: 2.2 }), 700); q.show(K.arrow(g, 520, 96, 740, 122, { w: 2.2 }), 700); q.show(n, 900); q.show(s, 900);
    var a = K.card(g, 24, 192, 184, 0, 'Ⅰ、Ⅱ 期', ['首选根治性手术', 'Ⅱ～Ⅲ 期术后辅助化疗'], { color: C.green, size: 14, tsize: 15.5, gap: 4 }), b = K.card(g, 216, 192, 184, 0, 'Ⅲ 期', ['多学科综合：手术 ± 化疗、放疗', '新辅助化疗可降期'], { color: C.amber, size: 14, tsize: 15.5, gap: 4 }), c = K.card(g, 408, 192, 192, 0, 'Ⅳ 期', ['先查驱动基因', '再看 PD-L1 表达'], { color: C.red, size: 14, tsize: 15.5, gap: 4 }); K.equalize([a, b, c]);
    [[a, 116], [b, 308], [c, 484]].forEach(function (k, i) { q.show(K.arrow(g, k[1], 168, k[1], 189, { w: 2 }), 1500 + i * 900); q.show(k[0].g, 1600 + i * 900); });
    var d = K.card(g, 648, 192, 288, 0, '局限期', ['依托泊苷 + 铂类 + 胸部放疗', '有效者预防性脑照射'], { color: C.purple, size: 14, tsize: 15.5, gap: 4 }), e = K.card(g, 648, 0, 288, 0, '广泛期', ['依托泊苷 + 铂类 + 免疫治疗', '例：阿替利珠单抗、度伐利尤单抗'], { color: C.deep, size: 14, tsize: 15.5, gap: 4 }); e.g.setAttribute('transform', 'translate(0,' + (d.bottom + 10) + ')'); q.show(K.arrow(g, 788, 168, 788, 189, { w: 2 }), 4300); q.show(d.g, 4400); q.show(e.g, 5200);
    var y = a.bottom + 14, gr = K.grid(g, { x: 24, y: y, cols: [116, 460], rh: 28, hh: 28, size: 13.5, head: ['Ⅳ 期查到', '用什么'], rows: [['EGFR 突变', '奥希替尼、阿美替尼、吉非替尼、厄洛替尼、阿法替尼'], ['耐药 T790M', '奥希替尼、阿美替尼、伏美替尼'], ['ALK、ROS1', '克唑替尼、色瑞替尼等'], ['都没有', 'PD-L1 ≥1%：化疗 + 免疫；≥50%：可单用免疫'], ['非鳞癌加用', '贝伐珠单抗（无咯血、无脑转移时）']], color: function (ri, ci) { return ci === 0 ? [C.red, C.orange, C.blue, C.green, C.amber][ri] : null; } }); q.show(gr.g, 6000);
    var f = K.card(g, 648, 0, 288, 0, '小细胞癌为什么不先手术', '90% 以上就诊时已有转移；只有 T1～2N0 可手术，术后仍要化疗 4～6 个疗程', { color: C.mut, size: 14, tsize: 15 }); f.g.setAttribute('transform', 'translate(0,' + (d.bottom + 10 + e.bottom + 10) + ')'); q.show(f.g, 7200);
    var z = K.text(g, 480, 520, '小细胞癌：对放化疗敏感但容易复发；非小细胞癌：能切先切，晚期先测基因', { size: 15, bold: true, anchor: 'middle', color: C.acc }); q.show(z, 8800);
  }

  var tb = M.tb, ul = M.ul, tip = M.tip, warn = M.warn;
  var HTML = {
    path: '<h2>病理分型</h2>' + tb(['类型', '部位', '特点'], [['鳞癌', '中央型', '老年男性、吸烟；转移晚；易空洞'], ['腺癌', '周围型', '最常见；女性；血行转移早；恶性胸水'], ['大细胞癌', '周围型', '<10%；需手术标本确诊'], ['小细胞癌', '中央型', '恶性程度最高、转移最早；放化疗敏感']]) + ul(['NSCLC 约 85%，SCLC 约 15%', '中央型：段及段以上支气管；周围型：段以下支气管']) + warn('真题', '与吸烟关系最密切的是<b>鳞癌、小细胞癌</b>（2024-01）'),
    local: '<h2>症状和局部扩展</h2>' + ul(['早期：<b>刺激性干咳、痰中带血</b>；局限性哮鸣音', '喉返神经（多左侧）→ 声音嘶哑', '上腔静脉 → 上肢、颈面部水肿，胸壁静脉曲张', '肺上沟瘤 → <b>Horner 综合征</b>：眼睑下垂、瞳孔缩小、眼球内陷、少汗', '食管 → 吞咽困难、气管-食管瘘', '胸膜、心包 → 积液']) + tip('远处转移', '脑、骨、肝、肾上腺；锁骨上窝淋巴结固定、质硬'),
    para: '<h2>副肿瘤综合征配对</h2>' + tb(['表现', '类型'], [['高钙血症', '<b>鳞癌</b>'], ['SIADH（低钠）', '<b>小细胞癌</b>'], ['异位 ACTH', '小细胞癌、类癌'], ['Lambert-Eaton 肌无力样', '<b>小细胞癌</b>'], ['杵状指、肥大性骨关节病', '非小细胞癌'], ['类癌综合征', '小细胞癌、腺癌'], ['男性乳房发育', '大细胞癌']]) + tip('和重症肌无力分开', 'Lambert-Eaton：反复活动后肌力暂时好转，高频刺激波幅升高，新斯的明反应差'),
    image: '<h2>影像</h2>' + ul(['<b>中央型</b>：肺门肿块；右上叶不张时下缘呈<b>倒 S 状</b>；间接征象有局限性肺气肿、不张、阻塞性肺炎', '<b>周围型</b>：分叶、细毛刺、脐凹征、胸膜牵拉', '<b>癌性空洞</b>：厚壁、偏心、内缘凹凸不平']) + tip('三种空洞', '肺脓肿有液平和周围炎症；结核在尖后段、背段，有卫星灶'),
    dx: '<h2>检查选择</h2>' + tb(['情况', '首选取材'], [['中央型', '支气管镜'], ['周围型', 'CT 引导经皮肺穿刺'], ['纵隔淋巴结', 'EBUS、纵隔镜'], ['胸水', '细胞学、胸腔镜'], ['初筛', '痰脱落细胞 ≥3 次']]) + ul(['筛查：低剂量 CT，死亡率下降 20%', '标志物：CEA 腺癌；CYFRA21-1、SCC 鳞癌；NSE、ProGRP 小细胞癌']) + warn('别选错', '确诊靠<b>病理</b>；PET-CT 不能代替活检'),
    stage: '<h2>分期（第 9 版 TNM）</h2>' + ul(['T1 ≤3 cm；T2 >3～5 cm；T3 >5～7 cm；T4 >7 cm', 'N1 同侧肺门；N2 同侧纵隔或隆突下；N3 对侧或锁骨上', 'M1a 胸腔内播散；M1b 单发远处转移；M1c 多发', 'SCLC：局限期、广泛期']) + tip('记法', '3、5、7 三个数；喉返神经受侵 = T4，膈神经受侵 = T3'),
    tx: '<h2>治疗原则</h2>' + tb(['', '非小细胞癌', '小细胞癌'], [['早期', 'Ⅰ、Ⅱ 期手术', '仅 T1～2N0 可手术'], ['中期', '综合治疗，Ⅱ～Ⅲ 期术后辅助化疗', '局限期：同步放化疗 + 预防性脑照射'], ['晚期', '驱动基因阳性用靶向；阴性用化疗 + 免疫', '广泛期：化疗 + 免疫']]) + ul(['小细胞癌化疗：依托泊苷（或伊立替康）+ 顺铂或卡铂，4～6 个周期', 'EGFR 突变多见于腺癌、女性、不吸烟者'])
  };
  var QUIZ = [
    { id: 'path', q: '与吸烟关系最密切的肺癌类型是', o: ['腺癌和大细胞癌', '鳞癌和小细胞癌', '腺癌和类癌', '肺泡癌', '大细胞癌'], a: 1, why: '2024-01 回忆真题；两者都多为中央型' },
    { id: 'path', q: '恶性程度最高、最早发生转移的肺癌是', o: ['鳞癌', '腺癌', '大细胞癌', '小细胞癌', '类癌'], a: 3, why: '90% 以上就诊时已有转移' },
    { id: 'path', q: '最容易发生癌性空洞的肺癌类型是', o: ['鳞癌', '腺癌', '小细胞癌', '大细胞癌', '类癌'], a: 0, why: '中央坏死与支气管相通后形成' },
    { id: 'path', q: '女性、不吸烟者，周围型，早期就可侵犯胸膜引起胸水的肺癌多为', o: ['鳞癌', '腺癌', '小细胞癌', '大细胞癌', '类癌'], a: 1, why: '腺癌富含血管，血行转移早' },
    { id: 'local', q: '男，62 岁，右肩痛，右眼睑下垂、瞳孔缩小、右侧面部无汗。最可能的病变是', o: ['右侧动眼神经麻痹', '右肺上沟瘤', '右肺中央型肺癌', '脑干梗死', '重症肌无力'], a: 1, why: '压迫颈交感神经，即 Horner 综合征' },
    { id: 'local', q: '肺癌病人出现头面部、上肢水肿和胸壁静脉曲张，说明肿瘤压迫', o: ['下腔静脉', '上腔静脉', '锁骨下动脉', '胸导管', '肺动脉'], a: 1, why: '上腔静脉阻塞综合征' },
    { id: 'para', q: '肺癌病人血钙 3.4 mmol/L，骨显像未见骨转移，最可能的病理类型是', o: ['鳞癌', '腺癌', '小细胞癌', '类癌', '大细胞癌'], a: 0, why: '高钙血症常见于鳞癌' },
    { id: 'para', q: '肺癌病人血钠 116 mmol/L、血浆渗透压低，最可能的病理类型是', o: ['鳞癌', '腺癌', '大细胞癌', '小细胞癌', '黏液表皮样癌'], a: 3, why: '抗利尿激素分泌失调综合征' },
    { id: 'para', q: 'Lambert-Eaton 综合征和重症肌无力的区别，正确的是', o: ['前者新斯的明反应好', '前者反复活动后肌力暂时好转', '前者多见于鳞癌', '前者只累及眼外肌', '前者腱反射亢进'], a: 1, why: '高频刺激时波幅升高；多见于小细胞癌' },
    { id: 'image', q: '胸片示右肺门肿块伴右上叶不张，下缘呈倒 S 状。首先考虑', o: ['大叶性肺炎', '右上叶中央型肺癌', '结核球', '肺脓肿', '胸腺瘤'], a: 1, why: '右上叶中央型肺癌的典型征象' },
    { id: 'dx', q: '怀疑左肺门中央型肺癌，明确诊断首选', o: ['胸部 MRI', '支气管镜活检', 'CT 引导经皮肺穿刺', 'PET-CT', '血清 CEA'], a: 1, why: '中央型用支气管镜；周围型才用经皮穿刺' },
    { id: 'dx', q: '肺癌高危人群的筛查推荐', o: ['每年胸部 X 线片', '低剂量 CT', '痰细胞学', '肿瘤标志物', 'PET-CT'], a: 1, why: '与胸片相比可使肺癌死亡率下降 20%' },
    { id: 'stage', q: '右肺腺癌，左侧锁骨上淋巴结活检见癌细胞。N 分期为', o: ['N0', 'N1', 'N2', 'N3', 'M1b'], a: 3, why: '锁骨上淋巴结不论哪一侧都是 N3' },
    { id: 'tx', q: '小细胞肺癌局限期的主要治疗是', o: ['单纯手术', '化疗联合胸部放疗', '单纯放疗', 'EGFR-TKI', '抗血管生成药物'], a: 1, why: '对放化疗敏感，有效后加预防性脑照射' },
    { id: 'tx', q: '晚期肺腺癌，EGFR 19 外显子缺失突变，一线治疗首选', o: ['含铂两药化疗', '奥希替尼', '克唑替尼', '帕博利珠单抗单药', '贝伐珠单抗单药'], a: 1, why: '有 EGFR 敏感突变首选 EGFR-TKI' }
  ];
  K.page({
    title: '肺癌图解', sub: '中央型与周围型、四种病理、局部压迫、副肿瘤综合征配对、倒 S 征与三种空洞、取病理的路、分期和靶向治疗',
    items: [
      { id: 'path', name: '四种病理类型', short: '病理', group: '认识', cap: '鳞、小在中央，与吸烟最密切；腺、大在周围', tourMs: 12500, draw: dPath, html: HTML.path },
      { id: 'local', name: '局部压迫的症状', short: '压迫', group: '表现', cap: '声嘶、上腔静脉阻塞、Horner、吞咽困难、积液', tourMs: 12500, draw: dLocal, html: HTML.local },
      { id: 'para', name: '副肿瘤综合征配对', short: '副肿瘤', group: '表现', cap: '低钠、异位 ACTH 找小细胞癌，高钙找鳞癌', tourMs: 12500, draw: dPara, html: HTML.para },
      { id: 'image', name: '影像与三种空洞', short: '影像', group: '诊断', cap: '倒 S 征；分叶、毛刺、胸膜牵拉；偏心厚壁空洞', tourMs: 12500, draw: dImage, html: HTML.image },
      { id: 'dx', name: '取病理走哪条路', short: '检查', group: '诊断', cap: '中央型支气管镜，周围型 CT 引导穿刺', tourMs: 12500, draw: dDx, html: HTML.dx },
      { id: 'stage', name: 'TNM 分期', short: '分期', group: '诊断', cap: 'T 看 3、5、7 cm；N 看同侧还是对侧', tourMs: 12500, draw: dStage, html: HTML.stage },
      { id: 'tx', name: '治疗分岔', short: '治疗', group: '治疗', cap: '早期非小细胞癌手术；小细胞癌放化疗；晚期先测基因', tourMs: 12500, draw: dTx, html: HTML.tx }
    ],
    tableName: '鉴别表',
    table: '<h2>肺癌和谁鉴别</h2>' + tb(['对象', '关键区别'], [['结核球', '多在上叶尖后段、下叶背段；有钙化、卫星灶'], ['肺门淋巴结结核', '儿童、青年；结核中毒症状；抗结核有效'], ['急性粟粒性肺结核', '年轻、高热；病灶大小均匀（弥漫型腺癌大小不等）'], ['肺炎', '同一部位反复、抗感染后吸收慢，要查癌细胞'], ['肺脓肿', '急性起病、脓臭痰、液平'], ['结核性胸膜炎', '胸水淋巴细胞为主、ADA 高；癌性胸水 CEA 高、找到癌细胞']]) + tip('四种病理一句话', '鳞癌空洞高钙，腺癌女性胸水，小细胞早转移爱分泌，大细胞少见'),
    quiz: QUIZ
  });
})();
