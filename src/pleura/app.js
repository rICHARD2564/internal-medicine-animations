/* 胸腔积液与气胸图解：按人卫《内科学》第 10 版第二篇第十三章（p126–137）整理；体征表参照《诊断学》第 10 版 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, M = window.Med, C = K.C;

  /* ---------- 1 Light 标准 ---------- */
  function dLight(g, q) {
    K.title(g, 'Light 标准：三条里中一条，就是渗出液', '第 10 版 p130 表 2-13-1');
    var L = [['胸水蛋白 ÷ 血清蛋白', '>0.5', .5, .62, 1, '42 ÷ 68 = 0.62', C.red], ['胸水 LDH ÷ 血清 LDH', '>0.6', .6, 1.55, 2, '326 ÷ 210 = 1.55', C.orange], ['胸水 LDH', '>血清正常上限的 2/3', .667, 1.3, 2, '326 > 250 × 2/3 = 167', C.purple]], mk = [];
    K.text(g, 24, 72, '例：结核性胸膜炎病人的胸水', { size: 14, bold: true, color: C.acc });
    L.forEach(function (l, i) {
      var y = 88 + i * 84, G = S('g', null, g), X = 40, W = 440, th = X + l[2] / l[4] * W; S('rect', { x: 24, y: y, width: 472, height: 76, rx: 12, class: 'pc' }, G); K.text(G, 40, y + 23, l[0], { size: 15, bold: true }); K.text(G, 480, y + 23, l[1], { size: 16.5, bold: true, anchor: 'end', color: l[6] });
      S('rect', { x: X, y: y + 38, width: th - X, height: 14, rx: 4, fill: C.green, 'fill-opacity': .3 }, G); S('rect', { x: th, y: y + 38, width: X + W - th, height: 14, rx: 4, fill: l[6], 'fill-opacity': .38 }, G); S('path', { d: 'M' + th + ',' + (y + 34) + 'v22', stroke: l[6], 'stroke-width': 2.4 }, G); K.text(G, X + 4, y + 68, '漏出液', { size: 12, color: C.green }); K.text(G, X + W - 4, y + 68, '渗出液', { size: 12, anchor: 'end', color: l[6] });
      var m = S('path', { d: 'M0,0l-7,-11h14Z', fill: 'var(--ink)' }, G), v = K.text(G, 0, y + 68, l[5], { size: 12.5, bold: true, anchor: 'middle', op: 0 }); mk.push([m, X, l[3] / l[4] * W, y + 37]); v.setAttribute('x', Sh.clamp(X + l[3] / l[4] * W, 150, 376)); q.show(G, 200 + i * 400); q.at(2600 + i * 900, function () { Sh.fade(v, 1, 300); });
    });
    var r = K.box(g, 24, 344, 472, 42, '任意一条符合 → 渗出液；三条都不符合 → 漏出液', { color: C.red, size: 16 }); q.show(r, 5000);
    var gr = K.grid(g, { x: 512, y: 58, cols: [112, 150, 162], rh: 41, hh: 38, size: 14, head: ['', '漏出液', '渗出液'], hcolor: function (i) { return [null, C.green, C.red][i]; }, rows: [['外观', '淡黄、清亮，不凝', '混浊或血性，易凝'], ['比重', '<1.018', '>1.018'], ['蛋白质', '<30 g/L', '>30 g/L'], ['Rivalta 试验', '阴性', '阳性'], ['有核细胞', '<100×10⁶/L', '>500×10⁶/L'], ['LDH 比值', '≤0.6', '>0.6'], ['蛋白比值', '≤0.5', '>0.5']] }); q.show(gr.cols[1], 5600); q.show(gr.cols[2], 6400);
    var a = K.card(g, 24, 400, 450, 0, '2025-06 考过', ['问法是“下列哪项不是渗出液的标准”', '0.5、0.6、2/3 三个数一个都不能错'], { color: C.red, size: 14.5, gap: 4 }), b = K.card(g, 484, 400, 452, 0, 'Light 标准的缺点', ['约 25% 的漏出液会被判成渗出液', '典型场景：心衰病人强力利尿之后'], { color: C.amber, size: 14.5, gap: 4 }); K.equalize([a, b]); q.show(a.g, 7300); q.show(b.g, 8300);
    q.tick = function (t) { mk.forEach(function (m, i) { var u = Sh.ease((t - 1500 - i * 900) / 1100); m[0].setAttribute('transform', 'translate(' + (m[1] + m[2] * u).toFixed(1) + ',' + m[3] + ')'); }); };
  }
  var wLight = M.calc({
    title: 'Light 标准判断', note: '第 10 版 p130：符合任意一条即为渗出液',
    fields: [{ k: 'pp', label: '胸水蛋白', t: 'num', v: 42, min: 0, max: 100, step: 1, unit: 'g/L' }, { k: 'sp', label: '血清蛋白', t: 'num', v: 68, min: 1, max: 120, step: 1, unit: 'g/L' }, { k: 'pl', label: '胸水 LDH', t: 'num', v: 326, min: 0, max: 20000, step: 1, unit: 'U/L' }, { k: 'sl', label: '血清 LDH', t: 'num', v: 210, min: 1, max: 5000, step: 1, unit: 'U/L' }, { k: 'u', label: '血清 LDH 正常上限', t: 'num', v: 250, min: 1, max: 1000, step: 1, unit: 'U/L' }],
    run: function (v) { if ([v.pp, v.sp, v.pl, v.sl, v.u].some(function (x) { return !(x >= 0); }) || !v.sp || !v.sl) return '把五个数都填上'; var a = v.pp / v.sp, b = v.pl / v.sl, c = v.pl / v.u, h = [a > .5, b > .6, c > 2 / 3]; return '蛋白比值 ' + a.toFixed(2) + (h[0] ? ' ✓' : '') + '；LDH 比值 ' + b.toFixed(2) + (h[1] ? ' ✓' : '') + '；胸水 LDH 为上限的 ' + c.toFixed(2) + ' 倍' + (h[2] ? ' ✓' : '') + '<br><b>' + (h[0] || h[1] || h[2] ? '渗出液' : '漏出液') + '</b>（符合 ' + h.filter(Boolean).length + ' 条）'; }
  });

  /* ---------- 2 病因 ---------- */
  function dCause(g, q) {
    K.title(g, '胸水从壁胸膜来：压力出问题是漏出液，膜坏了是渗出液', '第 10 版 p126–127');
    var B = S('g', null, g); S('rect', { x: 24, y: 58, width: 392, height: 298, rx: 14, class: 'pc' }, B);
    S('rect', { x: 40, y: 88, width: 118, height: 220, rx: 8, fill: K.mix(C.red, 20), stroke: K.mix(C.red, 55) }, B); S('rect', { x: 158, y: 88, width: 108, height: 220, fill: K.mix(C.blue, 14), stroke: K.mix(C.blue, 45) }, B); S('rect', { x: 266, y: 88, width: 134, height: 220, rx: 8, fill: K.mix(C.pink, 18), stroke: K.mix(C.pink, 55) }, B);
    K.text(B, 99, 80, '壁胸膜', { size: 13.5, bold: true, anchor: 'middle', color: C.red }); K.text(B, 212, 80, '胸膜腔 −5', { size: 13.5, bold: true, anchor: 'middle', color: C.blue }); K.text(B, 333, 80, '脏胸膜', { size: 13.5, bold: true, anchor: 'middle', color: C.pink });
    [[60, C.red], [368, C.pink]].forEach(function (v) { S('path', { d: 'M' + v[0] + ',100V296', stroke: K.mix(v[1], 80), 'stroke-width': 18, 'stroke-linecap': 'round' }, B); });
    K.text(B, 80, 122, '静水压 30', { size: 13 }); K.text(B, 80, 142, '胶渗压 34', { size: 13 }); K.text(B, 272, 122, '静水压 24', { size: 13 }); K.text(B, 272, 142, '胶渗压 34', { size: 13 }); K.text(B, 212, 122, '胶渗压 5', { size: 13, anchor: 'middle' });
    var a1 = K.arrow(B, 92, 186, 200, 186, { color: C.red, w: 5, hl: 15 }); K.text(B, 212, 168, '净压力 +6', { size: 14, bold: true, anchor: 'middle', color: C.red, cls: 'halo' }); K.text(B, 330, 190, '净压力 0', { size: 13.5, bold: true, anchor: 'middle', color: C.mut });
    S('path', { d: 'M158,262H128V340', stroke: C.green, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round', opacity: .7 }, B); K.text(B, 142, 330, '壁胸膜淋巴管回收', { size: 13.5, bold: true, color: C.green }); K.text(B, 400, 348, '单位 cmH₂O', { size: 12, anchor: 'end', cls: 't-mut' });
    var dr = [], R = M.rnd(4), i; for (i = 0; i < 16; i++) dr.push([S('circle', { r: 3.4, fill: C.blue, opacity: 0 }, B), R(), R()]);
    var CS = [['静水压升高', '心力衰竭、缩窄性心包炎、上腔静脉受阻', '漏出液', C.green], ['胶体渗透压降低', '低蛋白血症、肝硬化、肾病综合征', '漏出液', C.green], ['胸膜通透性增加', '结核、肺炎、肿瘤、肺梗死、结缔组织病、胰腺炎', '渗出液', C.red], ['壁胸膜淋巴回流受阻', '癌性淋巴管阻塞', '渗出液', C.red], ['损伤', '血胸、脓胸、乳糜胸', '看外观', C.purple]];
    CS.forEach(function (c, k) { var y = 58 + k * 60, G = S('g', null, g); S('rect', { x: 432, y: y, width: 504, height: 52, rx: 11, fill: K.mix(c[3], 8), stroke: K.mix(c[3], 50), 'stroke-width': 1.4 }, G); K.text(G, 448, y + 22, c[0], { size: 15.5, bold: true, color: c[3] }); K.text(G, 448, y + 42, c[1], { size: 13.5 }); K.pill(G, 924, y + 24, c[2], { color: c[3], anchor: 'end', size: 13 }); q.show(G, 1800 + k * 900); });
    var a = K.card(g, 24, 372, 298, 0, '看哪一侧', ['心衰：双侧，右侧较多', '肝硬化：多在右侧，伴腹水', '肾病综合征：双侧'], { color: C.green, size: 14, gap: 4 }), b = K.card(g, 330, 372, 298, 0, '看外观', ['血性：肿瘤、结核、肺栓塞', '乳状：胸导管破裂（乳糜胸）', '巧克力色：阿米巴肝脓肿破入'], { color: C.red, size: 14, gap: 4 }), c = K.card(g, 636, 372, 300, 0, '看细胞', ['中性粒细胞：急性炎症', '淋巴细胞：结核、肿瘤、心衰', '嗜酸性粒细胞 ≥10%：寄生虫、药物'], { color: C.blue, size: 14, gap: 4 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, j) { q.show(k.g, 6600 + j * 800); });
    var e = K.text(g, 480, a.bottom + 26, '渗出液三大来源：肺炎旁积液、结核、恶性肿瘤；中老年血性胸水先想肿瘤', { size: 15, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 9000);
    q.tick = function (t) { dr.forEach(function (d) { var u = ((t / 4200) + d[1]) % 1, x, y; if (u < .5) { x = 78 + u * 2 * 120; y = 200 + d[2] * 60 - 10; } else if (u < .8) { x = 198 - (u - .5) / .3 * 70; y = 190 + d[2] * 60 + (262 - 190 - d[2] * 60) * ((u - .5) / .3); } else { x = 128; y = 262 + (u - .8) / .2 * 76; } d[0].setAttribute('cx', x.toFixed(1)); d[0].setAttribute('cy', y.toFixed(1)); d[0].setAttribute('opacity', t > 300 ? .85 : 0); }); a1.setAttribute('opacity', (.65 + .35 * Math.sin(t / 300)).toFixed(2)); };
  }

  /* ---------- 3 体征 ---------- */
  function dSign(g, q) {
    K.title(g, '胸部体征四选一：看气管、语颤、叩诊', '第 10 版 p128、p134；《诊断学》');
    var L = M.lungs(g, 160, 196, 1.18, { fissure: false, fill: '#2b3438', edge: '#6e7f86' }), fl = L.fluid('R', 88, '#dfe7ea'), T1 = K.text(g, 160, 330, '', { size: 16, bold: true, anchor: 'middle', color: C.blue }), T2 = K.text(g, 160, 352, '', { size: 13.5, anchor: 'middle' });
    fl.setAttribute('fill-opacity', .82);
    var ST = [[72, '0.3～0.5 L 以下', '症状不明显，肋膈角变钝'], [34, '中等量', '外高内低的弧形上缘'], [-34, '大量', '气管、纵隔推向健侧']];
    var gr = K.grid(g, { x: 306, y: 58, cols: [120, 126, 128, 126, 130], rh: 42, hh: 40, size: 14.5, head: ['', '大量积液', '气胸', '肺实变', '阻塞性肺不张'], hcolor: function (i) { return [null, C.blue, C.amber, C.red, C.purple][i]; }, rows: [['气管', '偏向健侧', '偏向健侧', '居中', '偏向患侧'], ['触觉语颤', '减弱或消失', '减弱或消失', '增强', '减弱或消失'], ['叩诊', '浊音或实音', '鼓音', '浊音或实音', '浊音或实音'], ['呼吸音', '减弱或消失', '减弱或消失', '支气管呼吸音', '减弱或消失'], ['胸廓', '患侧饱满', '患侧饱满', '对称', '患侧凹陷']], color: function (r, c, t) { return c && (/增强|鼓音|偏向患侧|支气管/.test(t)) ? C.acc : null; } });
    gr.cols.forEach(function (c, i) { if (i) q.show(c, 800 + (i - 1) * 1200); });
    var a = K.card(g, 306, 320, 310, 0, '三步就能分开', ['语颤增强的只有实变', '叩诊鼓音的只有气胸', '其余看气管：健侧积液，患侧不张'], { color: C.acc, size: 14.5, gap: 4 }), b = K.card(g, 626, 320, 310, 0, '影像怎么看积液', ['少量看肋膈角；拿不准拍患侧卧位片', '超声最灵敏，还能定位穿刺点', '包裹性积液不随体位变动'], { color: C.blue, size: 14.5, gap: 4 }); K.equalize([a, b]); q.show(a.g, 6000); q.show(b.g, 7200);
    var e = K.card(g, 24, 472, 912, 0, null, '积液增多时胸痛反而减轻（两层胸膜被隔开了），呼吸困难却加重。这不是好转', { color: C.amber, size: 15 }); q.show(e.g, 8500);
    q.tick = function (t) { var u = (t % 10800) / 3600, i = Math.min(2, Math.floor(u)), p = i ? ST[i - 1][0] : 100, lv = p + (ST[i][0] - p) * Sh.ease((u - i) * 2.2), n = L.fluid('R', lv); fl.setAttribute('d', n.getAttribute('d')); n.remove(); T1.textContent = ST[i][1]; T2.textContent = ST[i][2]; gr.hlCol(t < 6400 ? Math.min(4, 1 + Math.floor((t - 800) / 1200)) : -1); };
  }

  /* ---------- 4 结核、恶性、脓胸 ---------- */
  function dTbca(g, q) {
    K.title(g, '渗出液三大来源：结核看 ADA，肿瘤看细胞，脓胸看 pH 和糖', '第 10 版 p129–131');
    var gr = K.grid(g, { x: 24, y: 56, cols: [126, 262, 262, 262], rh: 39, hh: 40, size: 14.5, head: ['', '结核性胸膜炎', '恶性胸腔积液', '脓胸、复杂肺炎旁积液'], hcolor: function (i) { return [null, C.green, C.red, C.amber][i]; }, rows: [['病人', '青年多，低热、盗汗、胸痛', '中老年，消瘦、胸部钝痛', '高热、咳脓痰，先有肺炎'], ['外观', '草黄色，少数血性', '多为血性，量大、长得快', '混浊或脓性'], ['细胞', '淋巴细胞为主，间皮细胞 <5%', '可找到癌细胞', '中性粒细胞为主'], ['关键指标', 'ADA 多 >45 U/L，γ-干扰素升高', 'CEA >10 μg/L 或胸水/血清 >1', 'pH <7.2，葡萄糖 <3.3，LDH >1000'], ['确诊', '胸膜活检见肉芽肿、抗酸杆菌', '胸水细胞学或胸膜活检见癌细胞', '涂片、培养找到细菌'], ['治疗', '抗结核 + 尽早抽尽胸水', '治原发癌；有症状才引流、胸膜固定', '抗生素 + 胸腔置管引流']], color: function (r, c) { return r === 3 && c ? [null, C.green, C.red, C.amber][c] : null; }, boldCell: function (r) { return r === 3; } });
    gr.cols.forEach(function (c, i) { if (i) q.show(c, 500 + (i - 1) * 1700); });
    var a = K.card(g, 24, 344, 298, 0, 'ADA 的坑', ['艾滋病合并结核时 ADA 可以不高（<40）', '脓胸、类风湿、狼疮也会升高', '真题：>45 提示结核（2024-01）'], { color: C.green, size: 14, gap: 4 }), b = K.card(g, 330, 344, 298, 0, 'pH 和糖', ['pH <7.0：只见于脓胸和食管破裂', '葡萄糖 <3.3：脓胸、类风湿关节炎', '结核、肿瘤也可轻度降低'], { color: C.amber, size: 14, gap: 4 }), c = K.card(g, 636, 344, 300, 0, '结核性胸膜炎用激素吗', ['疗效不肯定', '毒性症状重、大量胸水时，抗结核同时用', '泼尼松 20～30 mg/d，疗程 4～6 周'], { color: C.purple, size: 14, gap: 4 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 5800 + i * 900); });
    var e = K.card(g, 24, a.bottom + 10, 912, 0, null, '恶性胸水最常见的原发癌：肺癌和乳腺癌。没有呼吸困难就不必引流，先治原发病', { color: C.red, size: 15 }); q.show(e.g, 8700);
    q.tick = function (t) { gr.hlCol(t < 5600 ? 1 + Math.min(2, Math.floor(Math.max(0, t - 500) / 1700)) : -1); };
  }

  /* ---------- 5 抽液 ---------- */
  function dTap(g, q) {
    K.title(g, '抽胸水：抽多了怕肺水肿，抽着晕了是胸膜反应', '第 10 版 p132');
    var P = S('g', null, g); S('rect', { x: 24, y: 56, width: 300, height: 302, rx: 14, class: 'pc' }, P);
    S('path', { d: 'M150,78C110,92 92,130 90,190C88,250 92,300 98,346H262C268,300 270,250 266,190C264,130 246,92 206,78Z', fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 2 }, P); S('path', { d: 'M178,80V346', stroke: 'var(--skin-edge)', 'stroke-width': 3, 'stroke-dasharray': '7 6' }, P); [[136, 1], [220, -1]].forEach(function (s) { S('path', { d: 'M' + s[0] + ',128C' + (s[0] - 26 * s[1]) + ',140 ' + (s[0] - 22 * s[1]) + ',190 ' + (s[0] - 6 * s[1]) + ',214C' + (s[0] + 12 * s[1]) + ',190 ' + (s[0] + 18 * s[1]) + ',150 ' + s[0] + ',128Z', fill: 'none', stroke: 'var(--skin-edge)', 'stroke-width': 2 }, P); });
    var fd = S('path', { fill: C.blue, 'fill-opacity': .5 }, P), nd = S('g', null, P); S('path', { d: 'M126,248H60', stroke: '#8a979d', 'stroke-width': 4 }, nd); S('rect', { x: 34, y: 238, width: 34, height: 20, rx: 4, fill: C.acc }, nd); S('rect', { x: 182, y: 248, width: 132, height: 72, rx: 9, fill: 'var(--pan)', stroke: 'var(--line)' }, P); K.text(P, 248, 270, '肩胛线或腋后线', { size: 14, bold: true, anchor: 'middle' }); K.text(P, 248, 290, '第 7～8 肋间', { size: 14, bold: true, anchor: 'middle', color: C.acc }); K.text(P, 248, 309, '沿下一肋上缘进针', { size: 12.5, anchor: 'middle' }); q.show(nd, 700);
    var J = S('g', null, g), jr = []; S('rect', { x: 336, y: 56, width: 250, height: 302, rx: 14, class: 'pc' }, J); K.text(J, 461, 82, '一次能抽多少', { size: 16, bold: true, anchor: 'middle', color: C.blue }); [['首次', 800, 366], ['以后每次', 1000, 474]].forEach(function (b, i) { var H = b[1] / 1000 * 180; S('rect', { x: b[2], y: 290 - 190, width: 82, height: 194, rx: 8, fill: 'none', stroke: 'var(--mut)', 'stroke-width': 2 }, J); jr.push([S('rect', { x: b[2] + 3, y: 291, width: 76, height: 0, rx: 5, fill: C.blue, 'fill-opacity': .55 }, J), H]); K.text(J, b[2] + 41, 316, b[0], { size: 14, bold: true, anchor: 'middle' }); K.text(J, b[2] + 41, 338, '≤' + b[1] + ' ml', { size: 16, bold: true, anchor: 'middle', color: C.blue }); }); q.show(J, 1600);
    var a = K.card(g, 598, 56, 338, 0, '胸膜反应：抽液过程中出现', ['头晕、面色苍白、出汗、心悸、四肢发凉', '立即停止抽液，平卧', '必要时皮下注射 0.1% 肾上腺素 0.5 ml'], { color: C.amber, size: 14.5, tsize: 16.5, gap: 6 }), b = K.card(g, 598, a.bottom + 12, 338, 0, '复张后肺水肿：抽得太多太快', ['剧烈咳嗽、气促、大量泡沫痰，满肺湿啰音', '吸氧，酌情用激素、利尿剂，控制入量', '严重时气管插管机械通气'], { color: C.red, size: 14.5, tsize: 16.5, gap: 6 }); q.show(a.g, 3600); q.show(b.g, 5200);
    var y = Math.max(370, b.bottom + 12), c = K.card(g, 24, y, 450, 0, '结核性胸膜炎为什么要尽快抽尽', ['蛋白多，容易粘连、胸膜增厚', '不需要往胸腔里注射抗结核药', '可注尿激酶、链激酶防粘连'], { color: C.green, size: 14, gap: 4 }), d = K.card(g, 484, y, 452, 0, '不宜穿刺', ['严重出血倾向未纠正，穿刺部位感染', '怀疑胸膜腔棘球蚴病', '病情危重不能耐受'], { color: C.purple, size: 14, gap: 4 }); K.equalize([c, d]); q.show(c.g, 7000); q.show(d.g, 8200);
    q.tick = function (t) { var u = Sh.clamp((t - 1800) / 4000, 0, 1), lv = 218 + 84 * u; fd.setAttribute('d', 'M92,' + (lv - 26) + 'Q132,' + (lv - 6) + ' 172,' + lv + 'V346H98C94,312 90,280 91,' + (lv - 26) + 'Z'); jr.forEach(function (j, i) { var h = j[1] * Sh.ease((t - 2200 - i * 900) / 1400); j[0].setAttribute('height', h.toFixed(1)); j[0].setAttribute('y', (291 - h).toFixed(1)); }); };
  }

  /* ---------- 6 气胸三型 ---------- */
  function dPtx(g, q) {
    K.title(g, '气胸三型：抽一次气，看压力回不回来', '第 10 版 p133');
    var N = [['闭合性（单纯性）', '破口已闭合', '接近或略高于大气压', '抽后不再升高', C.green, .42, 0], ['交通性（开放性）', '破口一直开着', '在 0 上下波动', '抽后几分钟又回到原来', C.amber, .5, 0], ['张力性（高压性）', '活瓣：只进不出', '>10，可达 20 cmH₂O', '抽后很快又升高', C.red, .9, 14]], A = [];
    N.forEach(function (n, i) {
      var x = 24 + i * 308, G = S('g', null, g), w = 296; S('rect', { x: x, y: 54, width: w, height: 368, rx: 14, class: 'pc' }, G); K.text(G, x + w / 2, 80, n[0], { size: 17, bold: true, anchor: 'middle', color: n[4] }); K.text(G, x + w / 2, 100, n[1], { size: 13.5, anchor: 'middle', cls: 't-mut' });
      var MG = S('g', null, G), L = M.lungs(MG, x + 92, 204, .82, { fissure: false }), p = L.ptx('R'); var br = S('circle', { r: 4.5, fill: n[4], opacity: 0 }, G);
      // 压力计
      var gx = x + 212, gy = 118, gh = 130, Yv = function (v) { return gy + gh - (v + 10) / 32 * gh; }; S('rect', { x: gx, y: gy, width: 20, height: gh, rx: 10, fill: 'var(--pan2)', stroke: 'var(--line)' }, G); [[-10, '−10'], [0, '0'], [10, '+10'], [20, '+20']].forEach(function (k) { S('path', { d: 'M' + (gx + 22) + ',' + Yv(k[0]) + 'h6', stroke: 'var(--mut)' }, G); K.text(G, gx + 32, Yv(k[0]) + 4, k[1], { size: 11.5, cls: 't-mut' }); }); var hg = S('rect', { x: gx + 3, width: 14, rx: 6, fill: n[4] }, G); K.text(G, gx + 12, gy - 6, '胸膜腔内压', { size: 12, anchor: 'middle', cls: 't-mut' });
      // 抽气曲线
      var P = [[[0, 4], [2, 4], [2.6, -5], [8, -5]], [[0, 1], [1, -1], [2, 1], [2.6, -6], [4.4, -2], [5.6, .6], [6.6, -1], [8, 1]], [[0, 16], [2, 18], [2.6, 2], [3.6, 10], [4.8, 17], [8, 20]]][i]; var ch = K.chart(G, { x: x + 44, y: 294, w: 232, h: 66, x0: 0, x1: 8, y0: -10, y1: 22, yticks: [[0, '0'], [20, '20']], xticks: [[2.3, '抽气'], [7.4, '几分钟后']], tsize: 11.5, series: [{ pts: P, color: n[4], width: 3 }] }); ch.hline(0, C.mut);
      K.text(G, x + w / 2, 398, n[2], { size: 14, bold: true, anchor: 'middle' }); K.text(G, x + w / 2, 416, n[3], { size: 14, bold: true, anchor: 'middle', color: n[4] }); q.show(G, 200 + i * 2100); A.push({ p: p, k: n[5], sh: n[6], MG: MG, hg: hg, Yv: Yv, ch: ch, t0: 200 + i * 2100, br: br, lx: x + 92 });
    });
    var c = K.card(g, 24, 434, 298, 0, '典型病人', '瘦高的青年男性，或慢阻肺、肺结核病人；屏气用力后突发一侧刺痛', { color: C.blue, size: 14 }), d = K.card(g, 332, 434, 604, 0, '张力性气胸最危险', '纵隔推向健侧，回心血量减少，血压下降。危急时不等胸片：患侧锁骨中线第 2 肋间粗针头立刻排气，再做胸腔闭式引流', { color: C.red, size: 14 }); K.equalize([c, d]); q.show(c.g, 7000); q.show(d.g, 8200);
    q.tick = function (t) {
      A.forEach(function (a, i) {
        var tt = t - a.t0, u = Sh.clamp(tt / 2600, 0, 1), br = Math.sin(t / 700), k = a.k * Sh.ease(u) + (i === 1 ? .06 * br : 0); a.p.set(Math.max(0, k));
        if (i === 2) a.MG.setAttribute('transform', 'translate(' + (a.sh * Sh.ease((tt - 900) / 2200)).toFixed(1) + ',0)');
        var v = i === 0 ? -5 + 9 * u : i === 1 ? 1.6 * br : -5 + 24 * Sh.ease(tt / 3600) + br; var y0 = a.Yv(-10) - 4, y1 = a.Yv(v); a.hg.setAttribute('y', y1.toFixed(1)); a.hg.setAttribute('height', Math.max(4, y0 - y1).toFixed(1));
        a.ch.to((tt - 2200) / 2600 * 8, false);
        var on = i === 0 ? u < .8 : true, f = ((t / 900) + .3 * i) % 1; if (i === 1 && br > 0) f = 1 - f; a.br.setAttribute('opacity', on && tt > 200 ? .9 : 0); a.br.setAttribute('cx', (a.lx - 26 - 28 * f).toFixed(1)); a.br.setAttribute('cy', (166 + 18 * f).toFixed(1));
      });
    };
  }

  /* ---------- 7 气胸处理 ---------- */
  function dPtxTx(g, q) {
    K.title(g, '气胸怎么处理：稳不稳、压缩多少、哪一型', '第 10 版 p134–137');
    // 量法
    var A = S('g', null, g); S('rect', { x: 24, y: 56, width: 250, height: 264, rx: 14, fill: 'var(--scr)', stroke: 'var(--line)' }, A); K.text(A, 149, 80, '胸片量气胸', { size: 15.5, bold: true, anchor: 'middle', color: '#eef3f5' }); var L = M.lungs(A, 142, 200, .92, { fill: '#2b3438', edge: '#6e7f86', fissure: false }), p = L.ptx('R'); p.air.setAttribute('fill', '#050708'); p.lung.setAttribute('fill', '#5b6b72'); p.set(.42); S('path', { d: 'M66,206H81', stroke: C.acc, 'stroke-width': 2.4 }, A); K.text(A, 73, 197, '①', { size: 14, bold: true, anchor: 'middle', color: C.acc, cls: 'halo' }); S('path', { d: 'M103,122V141', stroke: C.amber, 'stroke-width': 2.4 }, A); K.text(A, 111, 134, '②', { size: 14, bold: true, color: C.amber, cls: 'halo' }); K.text(A, 149, 292, '① 侧胸壁到肺边缘 ≥2 cm：大量', { size: 13, bold: true, anchor: 'middle', color: '#ff9c92' }); K.text(A, 149, 311, '② 肺尖到胸顶 ≥3 cm：大量', { size: 13, bold: true, anchor: 'middle', color: '#f0c25a' }); q.show(A, 200);
    var st = K.card(g, 286, 56, 250, 264, '稳定型（要全部符合）', ['呼吸 <24 次/分', '心率 60～120 次/分', '血压正常', '不吸氧时 SaO₂ >90%', '能一口气说完整句话'], { color: C.green, size: 14.5, tsize: 16, gap: 8 }); q.show(st.g, 1200); var n1 = K.text(g, 411, 304, '1 cm ≈ 压缩 25%，2 cm ≈ 50%', { size: 13, bold: true, anchor: 'middle', color: C.acc }); q.show(n1, 2000);
    // 处理选择
    var W = [['保守 + 吸氧', '稳定、压缩 <20%、初次发作、无明显症状。高浓度吸氧加快氮气吸收', C.green], ['穿刺抽气', '闭合性、压缩 20%～50%、心肺功能好。一次 ≤1000 ml', C.blue], ['胸腔闭式引流', '不稳定、交通性、张力性、反复发作、有肺病基础的继发性气胸', C.red], ['胸膜固定、手术', '持续或复发、双侧、合并肺大疱、引流失败', C.purple]]; W.forEach(function (w, i) { var c = K.card(g, 24, 332 + 0, 10, 10, null, '', {}); c.g.remove(); var x = 24 + i * 229, k = K.card(g, x, 330, 225, 102, w[0], w[1], { color: w[2], size: 13.5, tsize: 16 }); q.show(k.g, 3600 + i * 1000); });
    // 水封瓶
    var B = S('g', null, g); S('rect', { x: 548, y: 56, width: 388, height: 264, rx: 14, class: 'pc' }, B); K.text(B, 742, 82, '水封瓶：只出不进', { size: 16, bold: true, anchor: 'middle', color: C.red }); var bx = 780, by = 140; S('path', { d: 'M' + (bx - 46) + ',' + by + 'V' + (by + 150) + 'Q' + (bx - 46) + ',' + (by + 160) + ' ' + (bx - 36) + ',' + (by + 160) + 'H' + (bx + 66) + 'Q' + (bx + 76) + ',' + (by + 160) + ' ' + (bx + 76) + ',' + (by + 150) + 'V' + by + 'Z', fill: 'none', stroke: 'var(--mut)', 'stroke-width': 2.6 }, B); S('rect', { x: bx - 44, y: by + 82, width: 118, height: 76, fill: C.blue, 'fill-opacity': .4 }, B); S('path', { d: 'M620,196C660,150 700,112 ' + (bx - 10) + ',112V' + (by + 96), stroke: C.amber, 'stroke-width': 7, fill: 'none', 'stroke-linejoin': 'round' }, B); S('path', { d: 'M' + (bx + 44) + ',' + (by + 34) + 'V104', stroke: 'var(--mut)', 'stroke-width': 6, fill: 'none' }, B); K.text(B, bx + 52, 112, '通大气', { size: 12.5, cls: 't-mut' }); K.text(B, bx + 6, by + 114, '水面下 1～2 cm', { size: 12, cls: 'halo' });
    var tr = S('g', { transform: 'translate(604,214) scale(.62)' }, B); S('path', { d: 'M-34,-88C-70,-60 -72,40 -60,98H60C72,40 70,-60 34,-88Z', fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 3 }, tr); S('path', { d: 'M18,-26l18,-6', stroke: C.amber, 'stroke-width': 9 }, tr); K.text(B, 636, 296, '锁骨中线第 2 肋间', { size: 12.5, bold: true, anchor: 'middle' }); K.text(B, 636, 312, '或腋前线第 4～5 肋间', { size: 12.5, bold: true, anchor: 'middle' }); var bub = []; for (var i = 0; i < 6; i++) bub.push(S('circle', { r: 3.4, fill: '#fff', 'fill-opacity': .8, stroke: C.blue }, B)); q.show(B, 2400);
    var a = K.card(g, 24, 442, 560, 0, '什么时候拔管', '不冒气泡、症状消失 24～48 小时 → 夹管看 24 小时 → 胸片证实复张', { color: C.teal, size: 14 }), b = K.card(g, 594, 442, 342, 0, '别坐飞机', '肺完全复张 1 周以后才可以乘飞机', { color: C.amber, size: 14 }); K.equalize([a, b]); q.show(a.g, 8000); q.show(b.g, 8900);
    q.tick = function (t) { bub.forEach(function (b2, i) { var u = ((t / 1300) + i / 6) % 1; b2.setAttribute('cx', (bx - 10 + Math.sin(i * 2 + t / 200) * 6).toFixed(1)); b2.setAttribute('cy', (by + 98 - u * 16).toFixed(1)); b2.setAttribute('opacity', (1 - u).toFixed(2)); }); };
  }

  var tb = M.tb, ul = M.ul, tip = M.tip, warn = M.warn;
  var HTML = {
    light: '<h2>漏出液与渗出液</h2>' + tb(['Light 标准', '渗出液', '漏出液'], [['胸水/血清蛋白', '<b>&gt;0.5</b>', '≤0.5'], ['胸水/血清 LDH', '<b>&gt;0.6</b>', '≤0.6'], ['胸水 LDH', '<b>&gt;血清正常上限的 2/3</b>', '≤2/3']]) + ul(['<b>符合任意一条</b>即为渗出液', '传统指标：比重 1.018、蛋白 30 g/L、有核细胞 500×10⁶/L']) + warn('真题', '2025-06：下列哪项不是渗出液标准。0.5、0.6、2/3 要背准'),
    cause: '<h2>病因</h2>' + tb(['机制', '常见病', '性质'], [['静水压 ↑', '心衰、缩窄性心包炎', '漏出液'], ['胶体渗透压 ↓', '肝硬化、肾病综合征、低蛋白血症', '漏出液'], ['胸膜通透性 ↑', '结核、肺炎、肿瘤、肺梗死、结缔组织病', '渗出液'], ['淋巴回流受阻', '癌性淋巴管阻塞', '渗出液']]) + ul(['胸水主要由<b>壁胸膜</b>产生和吸收']) + tip('外观', '血性：肿瘤、结核、肺栓塞；乳状：乳糜胸；巧克力色：阿米巴肝脓肿'),
    sign: '<h2>胸部体征对比</h2>' + tb(['', '气管', '语颤', '叩诊', '呼吸音'], [['大量积液', '健侧', '减弱', '浊音、实音', '减弱'], ['气胸', '健侧', '减弱', '<b>鼓音</b>', '减弱'], ['肺实变', '居中', '<b>增强</b>', '浊音', '支气管呼吸音'], ['肺不张（阻塞性）', '<b>患侧</b>', '减弱', '浊音', '减弱']]) + ul(['少量积液：肋膈角变钝；中量：外高内低弧形影', '0.3～0.5 L 以下症状多不明显']),
    tbca: '<h2>结核、恶性、脓胸</h2>' + tb(['', '结核性', '恶性', '脓胸'], [['细胞', '淋巴细胞', '癌细胞', '中性粒细胞'], ['ADA', '<b>&gt;45 U/L</b>', '多不高', '可升高'], ['CEA', '正常', '<b>&gt;10 μg/L</b> 或比值 &gt;1', '正常'], ['pH、糖', '可降低', '可降低', '<b>明显降低</b>']]) + warn('真题', '2024-01：结核性胸膜炎胸水 ADA &gt;45') + tip('教材数字', '第 10 版写胸水 CEA >10 μg/L；有的资料写 20，以教材为准'),
    tap: '<h2>胸腔穿刺抽液</h2>' + ul(['首次 ≤<b>800 ml</b>，以后每次 ≤<b>1000 ml</b>', '<b>胸膜反应</b>：头晕、苍白、出汗、心悸 → 立即停止、平卧，必要时 0.1% 肾上腺素 0.5 ml 皮下注射', '<b>复张后肺水肿</b>：剧咳、大量泡沫痰、湿啰音 → 吸氧、激素、利尿、控制入量']) + tip('穿刺点', '抽液：肩胛线或腋后线第 7～8 肋间；抽气：锁骨中线第 2 肋间'),
    ptx: '<h2>气胸三型</h2>' + tb(['类型', '破口', '压力', '抽气后'], [['闭合性', '闭合', '接近或高于大气压', '不再升高'], ['交通性', '持续开放', '0 上下波动', '几分钟后复原'], ['张力性', '单向活瓣', '&gt;10 cmH₂O', '迅速复升']]) + warn('急救', '张力性气胸：患侧锁骨中线第 2 肋间粗针头排气，再闭式引流') + ul(['原发性：瘦高体型男青年；继发性：慢阻肺、肺结核，症状更重', 'X 线：外凸弧形<b>气胸线</b>，线外无肺纹理']),
    ptxtx: '<h2>气胸处理</h2>' + ul(['保守：稳定、压缩 <20%，高浓度吸氧', '抽气：闭合性、压缩 20%～50%，一次 ≤1000 ml', '<b>闭式引流</b>：不稳定型、交通性、张力性、反复发作、继发性', '胸膜固定术、手术：复发、双侧、肺大疱']) + tip('大量气胸', '侧胸壁到肺边缘 ≥2 cm，或肺尖到胸腔顶 ≥3 cm')
  };
  var QUIZ = [
    { id: 'light', q: '下列不符合渗出液 Light 标准的是', o: ['胸水/血清蛋白 0.62', '胸水/血清 LDH 0.75', '胸水 LDH 为血清正常上限的 1.5 倍', '胸水/血清蛋白 0.42', '以上都符合'], a: 3, why: '蛋白比值要 >0.5（2025-06 考过同类题）' },
    { id: 'light', q: '胸水蛋白 18 g/L，血清蛋白 66 g/L；胸水 LDH 80 U/L，血清 LDH 190 U/L（上限 250）。最可能的病因是', o: ['结核性胸膜炎', '肺癌胸膜转移', '心力衰竭', '脓胸', '肺梗死'], a: 2, why: '三条都不符合，为漏出液' },
    { id: 'cause', q: '肝硬化病人出现胸腔积液，最常见于', o: ['左侧', '右侧', '双侧等量', '叶间', '纵隔旁'], a: 1, why: '多在右侧，常伴腹水' },
    { id: 'cause', q: '下列疾病引起渗出液的是', o: ['缩窄性心包炎', '肾病综合征', '肺梗死', '肝硬化', '黏液性水肿'], a: 2, why: '胸膜通透性增加' },
    { id: 'sign', q: '右侧胸廓饱满，气管左移，右下肺语颤消失，叩诊实音，呼吸音消失。最可能是', o: ['右侧大量胸腔积液', '右侧气胸', '右下肺实变', '右肺不张', '肺气肿'], a: 0, why: '叩诊实音排除气胸；气管偏健侧排除肺不张' },
    { id: 'tbca', q: '24 岁，低热、右胸痛 2 周，胸水草黄色，淋巴细胞 85%，ADA 68 U/L。最可能是', o: ['恶性胸腔积液', '结核性胸膜炎', '肺炎旁胸腔积液', '心衰所致积液', '乳糜胸'], a: 1, why: 'ADA >45 U/L（2024-01 考过）' },
    { id: 'tbca', q: '确诊恶性胸腔积液的依据是', o: ['血性胸水', 'CEA 升高', 'LDH >500 U/L', '胸水或胸膜活检找到恶性细胞', '胸水增长快'], a: 3, why: '其余只是提示' },
    { id: 'tbca', q: '胸水 pH 6.9，最常见于', o: ['结核性胸膜炎', '脓胸', '心力衰竭', '恶性胸水', '肺栓塞'], a: 1, why: 'pH <7.0 仅见于脓胸和食管破裂' },
    { id: 'tap', q: '胸腔穿刺抽液 200 ml 时，病人突然头晕、面色苍白、出冷汗、心悸。首先应', o: ['继续快速抽完', '立即停止抽液，让病人平卧', '静脉注射呋塞米', '胸腔闭式引流', '吸痰'], a: 1, why: '胸膜反应；必要时皮下注射 0.1% 肾上腺素 0.5 ml' },
    { id: 'tap', q: '结核性胸膜炎首次抽液量不应超过', o: ['300 ml', '500 ml', '800 ml', '1200 ml', '1500 ml'], a: 2, why: '以后每次不超过 1000 ml' },
    { id: 'ptx', q: '胸膜腔内压 +16 cmH₂O，抽气后暂时下降又迅速回升。诊断为', o: ['闭合性气胸', '交通性气胸', '张力性气胸', '液气胸', '肺大疱'], a: 2, why: '单向活瓣，只进不出' },
    { id: 'ptx', q: '张力性气胸最紧急的处理是', o: ['拍胸片确诊', '高浓度吸氧', '粗针头穿刺排气', '气管插管', '开胸手术'], a: 2, why: '患侧锁骨中线第 2 肋间；之后闭式引流' },
    { id: 'ptx', q: '自发性气胸的典型 X 线表现是', o: ['肋膈角变钝', '外凸弧形细线，线外无肺纹理', '肺门蝴蝶影', '肺叶实变伴支气管充气征', '圆形透亮区内有细条状纹理'], a: 1, why: '最后一项是肺大疱' },
    { id: 'ptxtx', q: '慢阻肺病人突发左侧气胸，肺压缩 35%，呼吸 30 次/分，SaO₂ 84%。首选', o: ['卧床吸氧观察', '胸腔穿刺抽气', '胸腔闭式引流', '胸膜固定术', '外科手术'], a: 2, why: '不稳定型且有肺病基础' },
    { id: 'ptxtx', q: '初次发作的闭合性气胸，肺压缩 15%，无明显症状。处理是', o: ['休息、吸氧、观察', '立即闭式引流', '粗针头排气', '胸腔镜手术', '胸腔注入滑石粉'], a: 0, why: '压缩 <20% 的稳定型可保守治疗' }
  ];
  K.page({
    title: '胸腔积液与气胸图解', sub: 'Light 标准、漏出与渗出的病因、四种胸部体征对比、结核与恶性胸水、抽液两大反应、气胸三型压力曲线、水封瓶',
    items: [
      { id: 'light', name: 'Light 标准', short: 'Light', group: '胸腔积液', cap: '0.5、0.6、2/3，中一条就是渗出液', tourMs: 12500, draw: dLight, html: HTML.light, widget: wLight },
      { id: 'cause', name: '胸水从哪里来', short: '病因', group: '胸腔积液', cap: '压力改变是漏出液，胸膜受损是渗出液', tourMs: 12500, draw: dCause, html: HTML.cause },
      { id: 'sign', name: '积液、气胸、实变、不张的体征', short: '体征', group: '胸腔积液', cap: '语颤增强是实变，鼓音是气胸，气管偏患侧是不张', tourMs: 12500, draw: dSign, html: HTML.sign },
      { id: 'tbca', name: '结核性、恶性与脓胸', short: '定病因', group: '胸腔积液', cap: 'ADA、癌细胞与 CEA、pH 与葡萄糖', tourMs: 12500, draw: dTbca, html: HTML.tbca },
      { id: 'tap', name: '胸腔穿刺抽液', short: '抽液', group: '胸腔积液', cap: '首次不超过 800 ml；认出胸膜反应和复张后肺水肿', tourMs: 12500, draw: dTap, html: HTML.tap },
      { id: 'ptx', name: '气胸三型', short: '三型', group: '气胸', cap: '抽气后压力不升、复原、迅速复升', tourMs: 13000, draw: dPtx, html: HTML.ptx },
      { id: 'ptxtx', name: '气胸的处理', short: '处理', group: '气胸', cap: '观察、抽气、闭式引流、手术各给谁', tourMs: 12500, draw: dPtxTx, html: HTML.ptxtx }
    ],
    tableName: '数字表',
    table: '<h2>胸膜疾病要背的数字</h2>' + tb(['项目', '数字'], [['Light 标准', '0.5、0.6、2/3'], ['ADA', '>45 U/L 提示结核'], ['CEA', '>10 μg/L 提示恶性'], ['脓胸、复杂肺炎旁积液', 'pH <7.2，糖 <3.3 mmol/L，LDH >1000 U/L'], ['抽液', '首次 ≤800 ml，以后 ≤1000 ml'], ['抽气', '一次 ≤1000 ml'], ['大量气胸', '侧壁 ≥2 cm 或肺尖 ≥3 cm'], ['肺压缩', '1 cm ≈25%，2 cm ≈50%'], ['张力性气胸', '>10 cmH₂O'], ['保守治疗', '压缩 <20%']]) + tip('穿刺点', '抽液在下（第 7～8 肋间），抽气在上（第 2 肋间）'),
    quiz: QUIZ
  });
})();
