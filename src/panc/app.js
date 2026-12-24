/* 急性胰腺炎图解：按人卫《内科学》第 10 版第四篇第二十章（p441–450）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, M = window.Med, C = K.C;
  function panel(g, x, y, w, h, c) { return S('rect', { x: x, y: y, width: w, height: h, rx: 14, class: c ? null : 'pc', fill: c ? K.mix(c, 7) : undefined, stroke: c ? K.mix(c, 50) : undefined }, g); }
  // 胰腺 + 十二指肠 + 胆总管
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
  function panc(g, cx, cy, s, o) { o = o || {}; var W = S('g', { transform: 'translate(' + cx + ',' + cy + ') scale(' + s + ')' }, g); S('path', { d: 'M-70,-66C-126,-68 -130,-20 -126,20C-122,56 -96,66 -46,62', fill: 'none', stroke: K.mix(C.pink, 65), 'stroke-width': 30, 'stroke-linecap': 'round' }, W); S('path', { d: 'M-70,-66C-126,-68 -130,-20 -126,20C-122,56 -96,66 -46,62', fill: 'none', stroke: K.mix(C.pink, 16), 'stroke-width': 25, 'stroke-linecap': 'round' }, W); var b = plPancreas(W, 'M-108,-6C-108,-32 -74,-44 -48,-34C-20,-24 24,-40 66,-50C92,-54 104,-40 94,-26C74,-6 22,0 -18,14C-36,26 -54,50 -80,42C-104,34 -108,14 -108,-6Z', [-112, -56, 214, 104], { z: 4.6, c: o.fill ? 'color-mix(in srgb,#b9a68c 72%,var(--pan))' : null }).body; S('path', { d: 'M-56,-108C-60,-70 -64,-26 -108,14', stroke: K.mix(C.green, 70), 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round' }, W); var d = S('path', { d: 'M86,-36C44,-28 -10,-12 -54,4L-108,16', stroke: '#fff3c8', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }, W); [[30, -28, 24, -8], [-6, -16, -14, 6], [56, -32, 50, -12], [-34, -4, -44, 22], [8, -18, 10, -36], [-24, -8, -26, -28]].forEach(function (p) { S('path', { d: 'M' + p[0] + ',' + p[1] + 'L' + p[2] + ',' + p[3], stroke: '#fff3c8', 'stroke-width': 3, 'stroke-linecap': 'round' }, W); }); return { g: W, body: b, duct: d, at: function (a) { return [cx + a[0] * s, cy + a[1] * s]; } }; }

  /* ---------- 1 病因 ---------- */
  function dWhy(g, q) {
    K.title(g, '急性胰腺炎：出口堵了，胰酶在里面先醒了', '第 10 版 p441–442');
    var A = S('g', null, g); panel(A, 24, 54, 412, 274); var P = panc(A, 256, 204, 1.28, {}), st = P.at([-104, 14]), stone = S('circle', { cx: st[0], cy: st[1], r: 9, fill: '#7a5a22', stroke: '#fff', 'stroke-width': 1.6 }, A); K.text(A, 236, 76, '胆总管', { size: 13.5, bold: true, color: C.green, cls: 'halo' }); K.text(A, 326, 128, '胰管', { size: 13.5, bold: true, color: C.amber, cls: 'halo' }); K.text(A, 58, 92, '十二指肠', { size: 13.5, bold: true, color: C.pink, cls: 'halo' }); K.text(A, 40, 312, '结石卡在壶腹', { size: 14, bold: true, color: C.red, cls: 'halo' }); S('path', { d: 'M92,300L' + (st[0] - 2) + ',' + (st[1] + 12), stroke: C.red, 'stroke-width': 1.8 }, A); var lb = K.text(A, 300, 312, '', { size: 14, bold: true, anchor: 'middle', color: C.red, cls: 'halo' }), jd = [], sp = []; for (var i = 0; i < 9; i++) jd.push(S('circle', { r: 3.6, fill: '#fff3c8', stroke: '#b98d1e' }, A)); [[-10, -22], [40, -34], [-60, 12], [20, -6], [70, -30], [-36, 16]].forEach(function (p) { var a = P.at(p); sp.push(S('path', { d: 'M' + a[0] + ',' + (a[1] - 11) + 'l3,8l8,3l-8,3l-3,8l-3,-8l-8,-3l8,-3Z', fill: C.red, opacity: 0 }, A)); }); q.show(A, 100);
    var L = [['胆道疾病', '我国第一位：胆石、感染、蛔虫', C.green], ['高甘油三酯', '≥11.3 mmol/L 极易诱发', C.amber], ['酒精', '西方常见；常和胆道病一起', C.orange], ['ERCP、手术、外伤', '乳头水肿、注射压力过高', C.blue], ['高钙血症', '甲旁亢、维生素 D 过多', C.purple], ['药物', '噻嗪类、硫唑嘌呤、激素、磺胺', C.teal]]; L.forEach(function (l, k) { var x = 448 + (k % 2) * 246, y = 54 + Math.floor(k / 2) * 72, G = S('g', null, g); S('rect', { x: x, y: y, width: 242, height: 65, rx: 12, fill: K.mix(l[2], 10), stroke: K.mix(l[2], 58), 'stroke-width': 1.5 }, G); K.text(G, x + 14, y + 28, l[0], { size: 16.5, bold: true, color: l[2] }); K.text(G, x + 14, y + 51, l[1], { size: 13 }); q.show(G, 1200 + k * 700); });
    var w = K.card(g, 448, 270, 488, 58, null, '糖尿病不是急性胰腺炎的病因（2025-06 考过），它是后果', { color: C.red, size: 15.5 }); q.show(w.g, 5600);
    K.text(g, 24, 356, '发病链', { size: 16, bold: true, color: C.acc }); var F = [['胰管高压', C.orange], ['腺泡内 Ca²⁺ 升高', C.amber], ['胰蛋白酶原提前激活', C.red], ['自身消化', C.deep], ['炎症风暴，多器官受累', C.purple]]; F.forEach(function (f, k) { var x = 24 + k * 186, b = K.box(g, x, 366, 166, 58, f[0], { color: f[1], size: 15, solid: k === 2 }); q.show(b, 6200 + k * 500); if (k < 4) q.show(K.arrow(g, x + 168, 395, x + 184, 395, { color: C.mut }), 6500 + k * 500); });
    var a = K.card(g, 24, 438, 450, 0, '水肿型', '多见，1 周左右好；胰腺肿大、充血', { color: C.blue, size: 14.5, tsize: 16 }), b2 = K.card(g, 484, 438, 452, 0, '出血坏死型', '少见但凶险；脂肪坏死、出血、多器官衰竭', { color: C.red, size: 14.5, tsize: 16 }); K.equalize([a, b2]); q.show(a.g, 8800); q.show(b2.g, 9400);
    q.tick = function (t) { var blk = t > 2600, k = Sh.ease((t - 2000) / 700); stone.setAttribute('cy', (st[1] - 90 * (1 - k)).toFixed(1)); stone.setAttribute('cx', (st[0] + 40 * (1 - k)).toFixed(1)); stone.setAttribute('opacity', k > .02 ? 1 : 0); var L2 = P.duct.getTotalLength(); jd.forEach(function (d, i2) { var u = blk ? Math.min(.94, .5 + .5 * ((i2 + 1) / 9)) + .012 * Math.sin(t / 130 + i2) : (t / 2000 + i2 / 9) % 1, p = P.duct.getPointAtLength(L2 * Math.min(1, u)), a2 = P.at([p.x, p.y]); d.setAttribute('cx', a2[0].toFixed(1)); d.setAttribute('cy', a2[1].toFixed(1)); }); P.duct.setAttribute('stroke-width', (6 + 7 * Sh.ease((t - 2700) / 1600)).toFixed(1)); sp.forEach(function (s, i2) { s.setAttribute('opacity', t > 3600 + i2 * 200 ? (.6 + .4 * Math.sin(t / 150 + i2)).toFixed(2) : 0); }); lb.textContent = blk ? (t > 3700 ? '胰酶在胰腺里激活' : '胰液出不去') : ''; };
  }

  /* ---------- 2 表现 ---------- */
  function dSx(g, q) {
    K.title(g, '持续上腹剧痛向腰背放射，吐了也不轻松', '第 10 版 p442–443');
    var P = K.person(g, 176, 56, 1.14, {}), pt = function (a) { return P.at(a); }, c = pt([0, 134]), pulse = S('circle', { cx: c[0], cy: c[1], r: 18, fill: C.red, 'fill-opacity': .4, stroke: C.red, 'stroke-width': 2 }, g), band = S('path', { d: 'M' + (c[0] - 44) + ',' + (c[1] + 6) + 'Q' + c[0] + ',' + (c[1] + 24) + ' ' + (c[0] + 44) + ',' + (c[1] + 6), stroke: C.red, 'stroke-width': 9, fill: 'none', opacity: .35, 'stroke-linecap': 'round' }, g); var gt = S('g', null, g); [[-33, 168], [33, 168]].forEach(function (p) { var a = pt(p); S('ellipse', { cx: a[0], cy: a[1], rx: 11, ry: 18, fill: '#4a5f8a', 'fill-opacity': .8 }, gt); }); var cu = S('g', null, g), a0 = pt([0, 170]); S('circle', { cx: a0[0], cy: a0[1], r: 14, fill: '#5a4f94', 'fill-opacity': .75 }, cu); S('circle', { cx: a0[0], cy: a0[1], r: 2.6, fill: '#2b1d12' }, cu); q.show(gt, 3000); q.show(cu, 4200);
    var g1 = S('g', null, g); K.text(g1, 24, 334, 'Grey-Turner 征', { size: 14.5, bold: true, color: C.blue, cls: 'halo' }); K.text(g1, 24, 352, '两侧腰部青紫', { size: 13, bold: true, cls: 'halo' }); q.show(g1, 3000); var g2 = S('g', null, g); K.text(g2, 236, 334, 'Cullen 征', { size: 14.5, bold: true, color: C.purple, cls: 'halo' }); K.text(g2, 236, 352, '脐周青紫', { size: 13, bold: true, cls: 'halo' }); q.show(g2, 4200);
    var a = K.card(g, 340, 54, 292, 0, '轻的', ['饱餐、饮酒后突发持续上腹痛', '向腰背部放射，前倾抱膝稍缓解', '恶心呕吐，吐后腹痛不减', '中上腹压痛，肠鸣音减少'], { color: C.amber, size: 14, tsize: 16.5, gap: 6 }), b = K.card(g, 642, 54, 294, 0, '重的', ['低血压、休克', '呼吸困难：急性呼吸窘迫综合征', '少尿；意识障碍（胰性脑病）', '全腹胀、肠鸣音消失、腹水'], { color: C.red, size: 14, tsize: 16.5, gap: 6 }); K.equalize([a, b]); q.show(a.g, 900); q.show(b.g, 2000);
    var gr = K.grid(g, { x: 340, y: a.bottom + 10, cols: [180, 416], rh: 31, hh: 30, size: 14, head: ['提示重症的化验', '说明什么'], rows: [['血钙 <2 mmol/L', '胰腺坏死；可手足抽搐'], ['C 反应蛋白 >150 mg/L', '炎症反应重'], ['血糖升高', '胰岛素少了，或胰腺坏死'], ['氧分压下降', '急性呼吸窘迫综合征'], ['尿素氮、肌酐升高', '休克、肾功能不全'], ['白蛋白下降', '大量渗出']], color: function (r, c2) { return c2 === 0 ? (r === 0 ? C.red : C.orange) : null; } }); gr.rows.forEach(function (r, i) { q.show(r, 5000 + i * 450); }); q.show(gr.cols[1], 4900);
    var e = K.card(g, 24, 466, 912, 0, null, '鉴别：溃疡穿孔（板状腹、膈下游离气体）、胆石症（右上腹、墨菲征）、心肌梗死（先做心电图）、肠梗阻（气液平）。这些病淀粉酶也可升高，但多不到 2 倍', { color: C.teal, size: 14 }); q.show(e.g, 8200);
    q.tick = function (t) { var u = (t % 1300) / 1300; pulse.setAttribute('r', (13 + 13 * u).toFixed(1)); pulse.setAttribute('fill-opacity', (.5 * (1 - u)).toFixed(2)); band.setAttribute('opacity', (.2 + .4 * Math.abs(Math.sin(t / 500))).toFixed(2)); };
  }

  /* ---------- 3 诊断与酶 ---------- */
  function dEnz(g, q) {
    K.title(g, '诊断三条占两条；来得早看淀粉酶，来得晚看脂肪酶', '第 10 版 p443–444');
    var D = [['① 急性、持续的中上腹痛', C.amber], ['② 淀粉酶或脂肪酶 > 正常上限 3 倍', C.red], ['③ 影像有典型改变', C.blue]]; D.forEach(function (d, i) { var b = K.box(g, 24 + i * 306, 54, i === 2 ? 300 : 298, 48, d[0], { color: d[1], size: 16 }); q.show(b, 200 + i * 500); });
    var ch = K.chart(g, { x: 74, y: 138, w: 536, h: 206, x0: 0, x1: 11, y0: 0, y1: 10, xticks: [[0, '起病'], [1, '1 天'], [2, '2 天'], [3, '3 天'], [5, '5 天'], [7, '7 天'], [10, '10 天']], yticks: [[1, '正常'], [3, '3 倍']], tsize: 12.5, series: [{ pts: [[0, 1], [.1, 1.2], [.5, 5.4], [1, 8.8], [2, 8.2], [3, 4.6], [4, 2.2], [5, 1.1], [11, 1]], color: C.red, width: 4, label: '血淀粉酶', lpos: [1.6, 9.5] }, { pts: [[0, 1], [.7, 1.2], [1.4, 4], [2.4, 8], [3.4, 8.4], [5, 6.6], [7, 3.6], [8.6, 1.8], [10, 1.1], [11, 1]], color: C.blue, width: 4, label: '脂肪酶', lpos: [5.6, 7.6] }] }); K.text(g, 24, 128, '血清酶（倍数）', { size: 13, cls: 't-mut' }); S('path', { d: 'M74,' + ch.Y(3) + 'H610', stroke: C.acc, 'stroke-width': 2, 'stroke-dasharray': '7 5' }, ch.g); var cur = S('path', { d: '', stroke: 'var(--ink)', 'stroke-width': 1.6, 'stroke-dasharray': '4 4' }, g);
    var c1 = K.card(g, 626, 116, 310, 0, '淀粉酶', ['2～12 小时开始升，48 小时开始降', '持续 3～5 天'], { color: C.red, size: 14.5, tsize: 16.5, gap: 5 }), c2 = K.card(g, 626, c1.bottom + 9, 310, 0, '脂肪酶', ['24～72 小时开始升，持续 7～10 天', '来得晚的病人更有用，特异性略高'], { color: C.blue, size: 14.5, tsize: 16.5, gap: 5 }), c3 = K.card(g, 626, c2.bottom + 9, 310, 0, null, '高低和轻重没关系：重症可以正常', { color: C.acc, size: 14.5 }); q.show(c1.g, 2600); q.show(c2.g, 4000); q.show(c3.g, 5400);
    var gr = K.grid(g, { x: 24, y: 388, cols: [168, 744], rh: 30, hh: 30, size: 14, head: ['影像', '怎么用'], rows: [['腹部超声', '常规初筛：看胆囊、胆管有没有结石；胰腺常被气体挡住'], ['CT 平扫、增强', '平扫看渗出；增强看坏死范围，宜在起病 1 周左右做'], ['MRCP', '找胆道和胰管的病因']], color: function (r, c) { return c === 0 ? C.green : null; } }); gr.rows.forEach(function (r, i) { q.show(r, 6400 + i * 600); }); q.show(gr.cols[1], 6300);
    q.show(K.text(g, 480, 524, '48 小时内要把诊断定下来', { size: 14.5, bold: true, anchor: 'middle', color: C.acc }), 8600);
    q.tick = function (t) { var x = Sh.clamp((t - 600) / 4400, 0, 1) * 11; ch.to(x, false); cur.setAttribute('d', x > 0 && x < 11 ? 'M' + ch.X(x).toFixed(1) + ',138V344' : ''); };
  }

  /* ---------- 4 分度 ---------- */
  function dSev(g, q) {
    K.title(g, '轻重只看两件事：器官衰竭超没超 48 小时，坏死感没感染', '第 10 版 p444 表 4-20-4');
    var CO = { MAP: C.green, MSAP: C.amber, SAP: C.orange, CAP: C.red }, R = [['没有坏死', ['MAP', 'MSAP', 'SAP']], ['无菌性坏死', ['MSAP', 'MSAP', 'SAP']], ['感染性坏死', ['SAP', 'SAP', 'CAP']]], X = [24, 210, 384, 558], W = [178, 166, 166, 166], NM = { MAP: '轻症', MSAP: '中度重症', SAP: '重症', CAP: '危重' }, cell = {}; ['', '没有器官衰竭', '≤48 小时恢复', '>48 小时'].forEach(function (h, i) { if (i) K.box(g, X[i], 56, W[i], 40, h, { color: C.mut, size: 15, tcolor: 'var(--ink)' }); }); R.forEach(function (r, i) { var y = 104 + i * 68, G = S('g', null, g); K.box(G, X[0], y, W[0], 60, r[0], { color: C.mut, size: 16, tcolor: 'var(--ink)' }); r[1].forEach(function (c, k) { var b = K.box(G, X[k + 1], y, W[k + 1], 60, c === 'CAP' ? '危重 CAP' : NM[c] + '\n' + c, { color: CO[c], size: 18, sub: c !== 'CAP', ssize: 13, solid: c === 'CAP' }); cell[i + '-' + k] = b; }); q.show(G, 400 + i * 1000); });
    var a = K.card(g, 736, 56, 200, 244, '2024-01 考过', ['重症 = 持续性器官衰竭 >48 小时', '看呼吸、循环、肾三个器官', '改良 Marshall 评分 ≥2 分算衰竭'], { color: C.acc, size: 14.5, tsize: 16.5, gap: 10 }); q.show(a.g, 3600);
    var gr = K.grid(g, { x: 24, y: 316, cols: [168, 248, 248, 248], rh: 34, hh: 32, size: 14, head: ['器官衰竭的线', '呼吸 PaO₂/FiO₂', '循环', '肾 肌酐'], hcolor: function (i) { return [null, C.blue, C.red, C.orange][i]; }, rows: [['够 2 分', '≤300 mmHg', '收缩压 <90，补液不能纠正', '≥170 μmol/L'], ['临床上', '急性呼吸窘迫综合征', '休克', '少尿、无尿']], color: function (r, c) { return c === 0 ? C.teal : null; } }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 5000 + i * 500); });
    var b1 = K.card(g, 24, 430, 298, 0, '早期谁会变重', ['高龄、肥胖（BMI ≥28）、妊娠', 'APACHE Ⅱ ≥8 分'], { color: C.orange, size: 14, tsize: 15.5, gap: 4 }), b2 = K.card(g, 330, 430, 298, 0, 'BISAP（床旁 5 项，≥3 重）', ['尿素氮 >8.9、意识差、SIRS', '年龄 >60、胸腔积液'], { color: C.purple, size: 14, tsize: 15.5, gap: 4 }), b3 = K.card(g, 636, 430, 300, 0, '感染什么时候来', ['多在发病 2 周后', '发热 >38.5 ℃，CT 坏死区有气泡'], { color: C.red, size: 14, tsize: 15.5, gap: 4 }); K.equalize([b1, b2, b3]); [b1, b2, b3].forEach(function (k, i) { q.show(k.g, 6800 + i * 800); });
    q.tick = function (t) { if (t < 9400) return; Object.keys(cell).forEach(function (k) { cell[k].rect.setAttribute('stroke-width', 2); }); };
  }
  var wSev = M.calc({
    title: '急性胰腺炎严重程度', note: '第 10 版 p444 表 4-20-4',
    fields: [{ k: 'o', label: '器官衰竭', t: 'sel', v: 2, o: [[0, '没有'], [1, '有，48 小时内恢复'], [2, '有，超过 48 小时']] }, { k: 'n', label: '胰腺坏死', t: 'sel', v: 1, o: [[0, '没有'], [1, '无菌性'], [2, '感染性']] }],
    run: function (v) { var o = +v.o, n = +v.n; if (o === 2 && n === 2) return '<b>危重（CAP）</b>：持续器官衰竭 + 感染性坏死'; if (o === 2 || n === 2) return '<b>重症（SAP）</b>：' + (o === 2 ? '器官衰竭 >48 小时' : '感染性坏死'); if (o === 1 || n === 1) return '<b>中度重症（MSAP）</b>'; return '<b>轻症（MAP）</b>'; }
  });

  /* ---------- 5 治疗 ---------- */
  function dTx(g, q) {
    K.title(g, '治疗：补液、少分泌、管营养、去病因', '第 10 版 p445–447');
    // 时间轴
    var A = S('g', null, g); panel(A, 24, 54, 912, 116); S('path', { d: 'M60,132H900', stroke: 'var(--mut)', 'stroke-width': 3 }, A); q.show(A, 100); [[60, '0', '禁食、补液、监护'], [228, '24 h', '液体复苏黄金时间'], [396, '48 h', '生长抑素加量的窗口'], [564, '72 h', '开始肠内营养'], [732, '1 周', '增强 CT 看坏死'], [876, '2 周后', '当心感染']].forEach(function (p, i) { var G = S('g', null, g); S('circle', { cx: p[0], cy: 132, r: 7, fill: [C.blue, C.blue, C.red, C.green, C.purple, C.orange][i] }, G); K.text(G, p[0], 157, p[1], { size: 13.5, bold: true, anchor: 'middle' }); K.para(G, i === 5 ? 880 : i === 0 ? 84 : p[0], i % 2 ? 98 : 88, p[2], { size: 13, bold: true, width: 118, anchor: 'middle', color: [C.blue, C.blue, C.red, C.green, C.purple, C.orange][i] }); q.show(G, 300 + i * 600); }); var run = S('circle', { cx: 60, cy: 132, r: 11, fill: 'none', stroke: C.acc, 'stroke-width': 3 }, g);
    var L = [['液体复苏', ['首选乳酸林格液，少用大量生理盐水', '中度重症每天 3500～4000 ml', '看心率、血压、尿量、尿素氮'], C.blue], ['减少胰液分泌', ['短期禁食，腹胀重时胃肠减压', '生长抑素 250 μg/h 或奥曲肽 25 μg/h；重的加倍', '也有抗炎作用'], C.green], ['止痛', ['用哌替啶 50～100 mg 肌注', '不用吗啡：奥迪括约肌更紧', '不用阿托品：加重肠麻痹'], C.red], ['营养', ['48～72 小时开始经口或鼻空肠管', '保护肠黏膜，减少细菌移位', '不要长期全胃肠外营养'], C.amber], ['抗生素', ['不是人人都用', '坏死 >30% 可预防性用亚胺培南、美罗培南', '感染后：碳青霉烯类，或三代头孢 + 甲硝唑'], C.purple], ['去病因', ['胆石梗阻、化脓性胆管炎：尽早内镜取石引流', '高甘油三酯：降脂、血浆置换', '胆囊结石：恢复后择期切胆囊'], C.orange]]; L.forEach(function (l, i) { var x = 24 + (i % 3) * 306, y = 180 + Math.floor(i / 3) * 142, c = K.card(g, x, y, i % 3 === 2 ? 300 : 298, 135, l[0], l[1], { color: l[2], size: 13.5, tsize: 16, gap: 5 }); q.show(c.g, 2600 + i * 900); });
    var e = K.text(g, 480, 486, '重症也尽量内科和微创；早期开刀会加重全身炎症', { size: 15.5, bold: true, anchor: 'middle', color: C.acc }), e2 = K.text(g, 480, 512, '导泻（芒硝、乳果糖）帮助肠道动起来；肾衰难纠正时做连续性血液净化', { size: 14, anchor: 'middle' }); q.show(e, 8400); q.show(e2, 9000);
    q.tick = function (t) { run.setAttribute('cx', (60 + 816 * Sh.clamp((t - 300) / 3600, 0, 1)).toFixed(1)); };
  }

  /* ---------- 6 局部并发症 ---------- */
  function dLoc(g, q) {
    K.title(g, '局部并发症：4 周前没有壁，4 周后有了壁', '第 10 版 p442、p446–447');
    var D = [['急性胰周液体积聚', '4 周内，没有坏死，无壁', '约半数自己吸收', C.blue, 0, 0], ['胰腺假性囊肿', '约 1 个月后，有壁；囊壁没有上皮', '<4 cm 多自行吸收；>6 cm 观察 6～8 周不缩小就引流', C.teal, 1, 0], ['急性坏死物集聚', '4 周内，有坏死，边界不清', '保守；感染了才处理', C.orange, 0, 1], ['包裹性坏死', '约 1 个月后，被包裹', '感染或压迫时内镜、微创清除', C.red, 1, 1]]; K.text(g, 254, 74, '早期（<4 周）', { size: 16, bold: true, anchor: 'middle' }); K.text(g, 712, 74, '后期（>4 周）', { size: 16, bold: true, anchor: 'middle' });
    D.forEach(function (d, i) { var x = 24 + d[4] * 460, y = 84 + d[5] * 158, G = S('g', null, g), w = 452; panel(G, x, y, w, 148, d[3]); var P = panc(G, x + 92, y + 78, .56, {}); if (d[5] === 0) { var b = S('path', { d: 'M' + (x + 96) + ',' + (y + 84) + 'c20,-16 52,-10 50,14c-2,24 -44,30 -56,16c-8,-10 -4,-22 6,-30Z', fill: K.mix(C.blue, 50), stroke: d[4] ? '#e9d9a0' : 'none', 'stroke-width': 5 }, G); } else { S('path', { d: 'M' + (x + 80) + ',' + (y + 62) + 'c28,-14 66,-8 62,20c-4,26 -56,34 -70,16c-8,-12 -4,-28 8,-36Z', fill: '#5b3a22', stroke: d[4] ? '#e9d9a0' : 'none', 'stroke-width': 5, opacity: .92 }, G); for (var k = 0; k < 6; k++) S('circle', { cx: x + 88 + (k * 17) % 44, cy: y + 72 + (k * 11) % 24, r: 3.6, fill: '#c9a35a' }, G); } K.text(G, x + 174, y + 34, d[0], { size: 17, bold: true, color: d[3] }); K.para(G, x + 174, y + 62, d[1], { size: 14, width: 266 }); K.para(G, x + 174, y + 104, d[2], { size: 14, width: 266, bold: true }); q.show(G, 400 + i * 1400); });
    [[476, 158], [476, 316]].forEach(function (p, i) { q.show(K.arrow(g, p[0], p[1], p[0] + 9, p[1], { color: C.mut }), 1500 + i * 2800); });
    var a = K.card(g, 24, 406, 298, 0, '胰腺脓肿', '积液、囊肿或坏死感染；抗生素无效就引流、清创', { color: C.deep, size: 14, tsize: 16 }), b1 = K.card(g, 330, 406, 298, 0, '左侧门静脉高压', '脾静脉血栓 → 脾大、胃底静脉曲张出血；肝功能是好的', { color: C.purple, size: 14, tsize: 16 }), c = K.card(g, 636, 406, 300, 0, '胰瘘', '胰管破了：胰性胸水、腹水，淀粉酶很高', { color: C.amber, size: 14, tsize: 16 }); K.equalize([a, b1, c]); [a, b1, c].forEach(function (k, i) { q.show(k.g, 6200 + i * 900); });
    q.show(K.text(g, 480, 525, '痊愈后可留下糖尿病、脂肪泻：胰腺内外分泌不足', { size: 15, bold: true, anchor: 'middle', color: C.acc }), 9000);
  }

  /* ---------- 7 慢性胰腺炎 ---------- */
  function dCp(g, q) {
    K.title(g, '慢性胰腺炎：腹痛、脂肪泻、糖尿病、钙化', '第 10 版 p447–450');
    var A = S('g', null, g); panel(A, 24, 54, 330, 230); var P = panc(A, 210, 172, 1.02, { fill: K.mix(C.mut, 34) }); P.duct.setAttribute('d', 'M86,-36C70,-26 58,-40 44,-28C30,-16 14,-30 0,-14C-16,2 -34,-12 -54,4L-108,16'); P.duct.setAttribute('stroke-width', 11); [[60, -34], [36, -24], [8, -16], [-20, 0], [-48, 6], [-66, 20], [20, -8], [72, -24]].forEach(function (p, i) { var a = P.at(p), s = S('rect', { x: a[0] - 5, y: a[1] - 5, width: 9, height: 9, rx: 2, fill: '#fff', stroke: '#777', transform: 'rotate(' + i * 31 + ' ' + a[0] + ' ' + a[1] + ')' }, A); q.show(s, 900 + i * 260); }); K.text(A, 189, 272, '钙化 + 胰管串珠样扩张', { size: 14.5, bold: true, anchor: 'middle', color: C.orange }); q.show(A, 100);
    var L = [['腹痛', '反复或持续；饮酒、进食后加重', C.red], ['脂肪泻', '外分泌不足：油花便、消瘦', C.amber], ['糖尿病', '内分泌不足', C.blue], ['胰腺钙化', '平片、CT 可见', C.orange], ['假性囊肿', '也可有黄疸、腹部包块', C.purple]]; L.forEach(function (l, i) { var y = 54 + i * 47, G = S('g', null, g); S('rect', { x: 366, y: y, width: 570, height: 41, rx: 10, fill: K.mix(l[2], 9), stroke: K.mix(l[2], 55) }, G); K.text(G, 382, y + 27, l[0], { size: 16.5, bold: true, color: l[2] }); K.text(G, 480, y + 26, l[1], { size: 14.5 }); q.show(G, 1600 + i * 700); });
    var gr = K.grid(g, { x: 24, y: 298, cols: [150, 381, 381], rh: 34, hh: 32, size: 14, head: ['', '急性胰腺炎', '慢性胰腺炎'], hcolor: function (i) { return [null, C.red, C.orange][i]; }, rows: [['我国主要病因', '胆道疾病', '胆道疾病、酒精'], ['淀粉酶', '>3 倍', '多正常，急性发作时可升高'], ['功能', '多可恢复', '内外分泌不可逆损害'], ['治疗', '补液、抑制分泌、去病因', '戒烟酒、胰酶替代、止痛、控制血糖']], color: function (r, c) { return c === 0 ? C.teal : null; } }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 5400 + i * 700); });
    var e = K.card(g, 24, 480, 912, 0, null, '要和胰腺癌区分：黄疸进行性加深、消瘦快、CA19-9 高，做增强 CT 和超声内镜穿刺', { color: C.acc, size: 14.5 }); q.show(e.g, 8400);
  }

  var tb = M.tb, ul = M.ul, tip = M.tip, warn = M.warn;
  var HTML = {
    why: '<h2>病因</h2>' + ul(['我国第一位：<b>胆道疾病</b>', '高甘油三酯：<b>≥11.3 mmol/L</b>', '酒精、ERCP、高钙血症、药物（噻嗪类、硫唑嘌呤、激素）', '机制：胰蛋白酶原在胰腺内提前激活 → 自身消化']) + warn('真题', '2025-06：下列哪项不是病因 → <b>糖尿病</b>'),
    sx: '<h2>表现</h2>' + ul(['持续性中上腹痛，向<b>腰背部</b>放射，前倾位减轻，<b>吐后不缓解</b>', '<b>Grey-Turner 征</b>：腰部青紫；<b>Cullen 征</b>：脐周青紫，都提示出血坏死', '血钙 <b>&lt;2 mmol/L</b> 提示坏死']) + tip('鉴别', '中老年上腹痛先做心电图，别漏心梗'),
    enz: '<h2>诊断</h2>' + ul(['三条占两条：腹痛；酶 <b>&gt;3 倍</b>；影像', '淀粉酶：2～12 小时升高，48 小时开始下降，持续 3～5 天', '脂肪酶：24～72 小时升高，持续 7～10 天', '增强 CT：起病 1 周左右看坏死']) + warn('陷阱', '酶的高低与病情轻重<b>无关</b>'),
    sev: '<h2>严重程度</h2>' + tb(['', '器官衰竭', '坏死'], [['轻症', '无', '无'], ['中度重症', '≤48 h', '和/或无菌性'], ['<b>重症</b>', '<b>&gt;48 h</b>', '或感染性'], ['危重', '&gt;48 h', '和感染性']]) + warn('真题', '2024-01：重症急性胰腺炎的标准是持续性器官衰竭 &gt;48 小时'),
    tx: '<h2>治疗</h2>' + ul(['<b>液体复苏</b>：乳酸林格液，24 小时内是黄金期', '生长抑素、奥曲肽；止痛用<b>哌替啶</b>，不用吗啡、阿托品', '<b>早期肠内营养</b>：48～72 小时', '抗生素不常规用；感染或坏死 &gt;30% 用碳青霉烯类', '胆源性梗阻：尽早内镜取石']) + tip('大题分两段写', '一般治疗（监护、禁食、补液、止痛）+ 病因和并发症治疗'),
    loc: '<h2>局部并发症</h2>' + tb(['', '无坏死', '有坏死'], [['&lt;4 周', '胰周液体积聚', '急性坏死物集聚'], ['&gt;4 周', '<b>假性囊肿</b>', '包裹性坏死']]) + ul(['假性囊肿囊壁<b>没有上皮</b>', '&gt;6 cm 观察 6～8 周不吸收要引流']) + tip('左侧门静脉高压', '脾静脉血栓，胃底静脉曲张出血'),
    cp: '<h2>慢性胰腺炎</h2>' + ul(['腹痛、脂肪泻、糖尿病、胰腺钙化、假性囊肿', '治疗：戒烟酒、胰酶替代、止痛、控制血糖']) + tip('五联征不全也可诊断', '影像见钙化、胰管扩张最有价值')
  };
  var QUIZ = [
    { id: 'why', q: '我国急性胰腺炎最常见的病因是', o: ['大量饮酒', '胆道疾病', '高甘油三酯血症', '高钙血症', '药物'], a: 1, why: '胆石症及胆道感染' },
    { id: 'why', q: '下列不属于急性胰腺炎病因的是', o: ['胆石症', '高甘油三酯血症', '高钙血症', '糖尿病', 'ERCP 术后'], a: 3, why: '2025-06 考过；糖尿病可以是后果' },
    { id: 'why', q: '血甘油三酯达到多少，极易诱发急性胰腺炎', o: ['≥2.3 mmol/L', '≥5.6 mmol/L', '≥11.3 mmol/L', '≥15.0 mmol/L', '≥20.0 mmol/L'], a: 2, why: '第 10 版 p441' },
    { id: 'sx', q: '急性胰腺炎病人两侧腰部皮肤青紫，称为', o: ['Cullen 征', 'Grey-Turner 征', 'Murphy 征', 'Courvoisier 征', 'Rovsing 征'], a: 1, why: 'Cullen 征在脐周' },
    { id: 'sx', q: '急性胰腺炎提示预后不良的指标是', o: ['血淀粉酶 >1000 U/L', '尿淀粉酶升高', '血钙 1.6 mmol/L', '脂肪酶升高 5 倍', '白细胞 11×10⁹/L'], a: 2, why: '血钙 <2 mmol/L 提示胰腺坏死' },
    { id: 'enz', q: '急性胰腺炎发病后第 6 天就诊，最有诊断价值的是', o: ['血淀粉酶', '血脂肪酶', '血白细胞', '血糖', '转氨酶'], a: 1, why: '脂肪酶持续 7～10 天；淀粉酶 3～5 天已恢复' },
    { id: 'enz', q: '关于急性胰腺炎血淀粉酶，正确的是', o: ['升高越多病情越重', '发病后 2～12 小时开始升高', '持续 2～3 周', '正常可排除胰腺炎', '超过正常即可确诊'], a: 1, why: '高低与严重程度无关' },
    { id: 'enz', q: '判断胰腺坏死范围，首选', o: ['腹部超声', '腹部平片', '增强 CT', '血淀粉酶动态观察', 'ERCP'], a: 2, why: '一般在起病 1 周左右' },
    { id: 'sev', q: '诊断重症急性胰腺炎最重要的依据是', o: ['腹痛剧烈', '血淀粉酶高于正常 10 倍', '器官衰竭持续超过 48 小时', '发热', '有胰周积液'], a: 2, why: '2024-01 考过' },
    { id: 'sev', q: '急性胰腺炎，第 1 天收缩压 82 mmHg，补液后 12 小时恢复，CT 见无菌性坏死。严重程度为', o: ['轻症', '中度重症', '重症', '危重', '无法判断'], a: 1, why: '器官衰竭 ≤48 小时恢复和/或无菌性坏死' },
    { id: 'tx', q: '急性胰腺炎止痛，不宜使用', o: ['哌替啶', '吗啡', '生长抑素', '胃肠减压', '奥曲肽'], a: 1, why: '吗啡增加奥迪括约肌张力' },
    { id: 'tx', q: '急性胰腺炎早期最重要的治疗是', o: ['预防性抗生素', '液体复苏', '急诊手术', '全胃肠外营养', '激素'], a: 1, why: '24 小时内是黄金时期' },
    { id: 'tx', q: '胆源性胰腺炎，黄疸、寒战高热，胆总管扩张 1.4 cm。最合适的处理是', o: ['单纯抗生素', '尽早内镜下括约肌切开、取石引流', '等恢复后再处理', '胰腺切除', '观察 1 周'], a: 1, why: '合并梗阻和急性胆管炎' },
    { id: 'tx', q: '关于急性胰腺炎的营养支持，正确的是', o: ['禁食 2 周', '首选长期全胃肠外营养', '48～72 小时可开始肠内营养', '必须等淀粉酶正常', '直接高脂饮食'], a: 2, why: '保护肠黏膜屏障' },
    { id: 'loc', q: '急性胰腺炎后 6 周，上腹包块，CT 见 8 cm 囊性病灶，壁完整。最可能是', o: ['胰腺脓肿', '胰腺假性囊肿', '急性胰周积液', '胰腺癌', '急性坏死物集聚'], a: 1, why: '约 1 个月后形成，囊壁无上皮' },
    { id: 'cp', q: '慢性胰腺炎的表现不包括', o: ['脂肪泻', '糖尿病', '胰腺钙化', '反复腹痛', '高钾血症'], a: 4, why: '内外分泌功能不可逆损害' }
  ];
  K.page({
    title: '急性胰腺炎图解', sub: '胰管堵塞与自身消化、腰部和脐周青紫、淀粉酶与脂肪酶时间窗、四级严重程度、治疗时间轴、局部并发症',
    items: [
      { id: 'why', name: '病因与发病', short: '病因', group: '认识', cap: '胆道第一，甘油三酯 ≥11.3；糖尿病不是病因', tourMs: 13000, draw: dWhy, html: HTML.why },
      { id: 'sx', name: '表现与体征', short: '表现', group: '认识', cap: '向腰背放射，吐后不减；腰部、脐周青紫', tourMs: 12500, draw: dSx, html: HTML.sx },
      { id: 'enz', name: '诊断与酶的时间', short: '诊断', group: '判断', cap: '三条占两条；晚来看脂肪酶', tourMs: 12500, draw: dEnz, html: HTML.enz },
      { id: 'sev', name: '严重程度', short: '分度', group: '判断', cap: '器官衰竭 >48 小时是重症', tourMs: 12500, draw: dSev, html: HTML.sev, widget: wSev },
      { id: 'tx', name: '治疗', short: '治疗', group: '处理', cap: '补液、生长抑素、哌替啶、早喂养、取石', tourMs: 12500, draw: dTx, html: HTML.tx },
      { id: 'loc', name: '局部并发症', short: '并发症', group: '处理', cap: '4 周为界；假性囊肿没有上皮', tourMs: 12500, draw: dLoc, html: HTML.loc },
      { id: 'cp', name: '慢性胰腺炎', short: '慢性', group: '认识', cap: '腹痛、脂肪泻、糖尿病、钙化', tourMs: 12500, draw: dCp, html: HTML.cp }
    ],
    tableName: '数字表',
    table: '<h2>急性胰腺炎的数字</h2>' + tb(['项目', '数字'], [['酶的诊断线', '正常上限 3 倍'], ['淀粉酶', '2～12 h 升，48 h 降，3～5 天'], ['脂肪酶', '24～72 h 升，7～10 天'], ['重症', '器官衰竭 &gt;48 h'], ['甘油三酯', '≥11.3 mmol/L'], ['血钙', '&lt;2 mmol/L 提示坏死'], ['C 反应蛋白', '&gt;150 mg/L'], ['增强 CT', '起病 1 周左右'], ['肠内营养', '48～72 h'], ['生长抑素', '250 μg/h；重症 500 μg/h'], ['预防用抗生素', '坏死 &gt;30%'], ['假性囊肿引流', '&gt;6 cm，观察 6～8 周']]) + tip('急性上腹痛的顺序', '先排心梗、夹层，再查淀粉酶，再看有没有膈下气体'),
    quiz: QUIZ
  });
})();
