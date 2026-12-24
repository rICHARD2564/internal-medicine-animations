/* 呼吸衰竭与 ARDS 图解：按人卫《内科学》第 10 版第二篇第十五、十六章（p143–156）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, M = window.Med, C = K.C;

  /* ---------- 1 两型 ---------- */
  function dTypes(g, q) {
    K.title(g, '呼衰看血气：氧低是Ⅰ型，二氧化碳高是Ⅱ型', '第 10 版 p148–151');
    var top = K.box(g, 280, 54, 400, 44, '海平面、静息、呼吸空气时抽动脉血', { color: C.acc, size: 16 }); q.show(top, 100);
    var X = [[24, C.blue, 'Ⅰ 型：低氧性', '换气出了问题'], [484, C.red, 'Ⅱ 型：高碳酸血症性', '通气不够']];
    X.forEach(function (x, i) { var G = S('g', null, g); S('rect', { x: x[0], y: 116, width: 452, height: 128, rx: 14, fill: K.mix(x[1], 8), stroke: K.mix(x[1], 55), 'stroke-width': 1.5 }, G); K.text(G, x[0] + 18, 146, x[2], { size: 19, bold: true, color: x[1] }); K.text(G, x[0] + 434, 146, x[3], { size: 14.5, anchor: 'end', cls: 't-mut' }); q.show(G, 700 + i * 1100); q.show(K.arrow(g, i ? 560 : 400, 100, i ? 640 : 320, 114, { w: 2.2 }), 600 + i * 1100); });
    var m1 = M.monitor(g, 42, 158, 200, [['PaO₂', '52', '#ff8b7e'], ['PaCO₂', '32', '#6fc3ff']]), m2 = M.monitor(g, 502, 158, 200, [['PaO₂', '48', '#ff8b7e'], ['PaCO₂', '72', '#ff8b7e']]); q.show(m1.g, 1000); q.show(m2.g, 2100);
    var r1 = S('g', null, g); K.text(r1, 260, 184, 'PaO₂ <60 mmHg', { size: 17, bold: true, color: C.blue }); K.text(r1, 260, 212, 'PaCO₂ 正常或降低', { size: 15.5 }); q.show(r1, 1300); var r2 = S('g', null, g); K.text(r2, 720, 184, 'PaCO₂ >50 mmHg', { size: 17, bold: true, color: C.red }); K.text(r2, 720, 212, '伴或不伴低氧', { size: 15.5 }); q.show(r2, 2400);
    var a = K.card(g, 24, 258, 222, 0, '胸片大致正常', ['想肺血管：肺栓塞', '肺动脉高压'], { color: C.purple, size: 14.5, gap: 5 }), b = K.card(g, 254, 258, 222, 0, '胸片明显异常', ['肺源性：肺炎、ARDS、间质病', '心源性：左心衰肺水肿'], { color: C.blue, size: 14.5, gap: 5 }), c = K.card(g, 484, 258, 222, 0, '气道堵', ['慢阻肺（最常见）', '重度哮喘、痰堵'], { color: C.red, size: 14.5, gap: 5 }), d = K.card(g, 714, 258, 222, 0, '泵不动', ['中枢：脑卒中、镇静药', '神经肌肉：重症肌无力、有机磷'], { color: C.orange, size: 14.5, gap: 5 }); K.equalize([a, b, c, d]); [a, b, c, d].forEach(function (k, i) { q.show(k.g, 3500 + i * 800); });
    var y = a.bottom + 10, gr = K.grid(g, { x: 24, y: y, cols: [150, 381, 381], rh: 27, hh: 28, size: 14.5, head: ['快还是慢', '急性', '慢性'], rows: [['代偿', '来不及代偿，pH 下降明显', 'HCO₃⁻ 代偿升高，pH 接近正常'], ['常见病', '重症肺炎、窒息、气胸、中毒', '慢阻肺最常见'], ['加重诱因', '—', '呼吸道感染（2024-01 考过）']], color: function (r, c, t) { return /考过/.test(t) ? C.acc : null; } }); q.show(gr.g, 7000);
    var e = K.text(g, 480, y + 131, '慢性Ⅱ型呼衰吸氧后 PaO₂ 可以 >60，但 PaCO₂ 仍高：诊断不变', { size: 15.5, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 8600);
  }

  /* ---------- 2 四种低氧机制 ---------- */
  function dVq(g, q) {
    K.title(g, '低氧的四种机制：谁吸氧有效，谁吸氧没用', '第 10 版 p148–150');
    var P = [['肺泡低通气', 'PaCO₂ 一定升高', '慢阻肺、呼吸肌无力、中枢抑制', '吸氧能纠正低氧，但要改善通气', C.amber, 'hypo'], ['真性分流（V/Q = 0）', '血流过去了，气没有', '肺实变、肺水肿、肺不张', '提高吸氧浓度也无效', C.red, 'shunt'], ['无效腔样通气（V/Q ↑）', '气进来了，血没到', '肺栓塞、肺气肿', '其余肺泡代偿不过来就低氧', C.blue, 'dead'], ['弥散障碍', '膜厚了，氧过得慢', '间质性肺疾病', '吸氧有效；活动后更明显', C.purple, 'diff']], RB = [];
    P.forEach(function (p, i) {
      var x = 24 + i * 230, G = S('g', null, g), cx = x + 111, cy = 164; S('rect', { x: x, y: 54, width: 222, height: 300, rx: 14, class: 'pc' }, G); K.text(G, cx, 80, p[0], { size: 15.5, bold: true, anchor: 'middle', color: p[4] });
      S('path', { d: 'M' + (cx - 9) + ',92V' + (cy - 38) + 'M' + (cx + 9) + ',92V' + (cy - 38), stroke: K.mix(C.pink, 75), 'stroke-width': 3 }, G); S('circle', { cx: cx, cy: cy, r: 44, fill: p[5] === 'shunt' ? K.mix(C.amber, 55) : K.mix(C.pink, 14), stroke: K.mix(C.pink, 75), 'stroke-width': p[5] === 'diff' ? 9 : 3 }, G); if (p[5] === 'hypo') S('path', { d: 'M' + (cx - 9) + ',104l7,9l-7,9M' + (cx + 9) + ',104l-7,9l7,9', stroke: C.amber, 'stroke-width': 4, fill: 'none' }, G); if (p[5] === 'shunt') K.text(G, cx, cy + 5, '充满渗出液', { size: 12.5, bold: true, anchor: 'middle' });
      var d = 'M' + (x + 12) + ',' + (cy + 20) + 'C' + (cx - 50) + ',' + (cy + 24) + ' ' + (cx - 46) + ',' + (cy + 58) + ' ' + cx + ',' + (cy + 58) + 'S' + (cx + 50) + ',' + (cy + 24) + ' ' + (x + 210) + ',' + (cy + 20); S('path', { d: d, fill: 'none', stroke: K.mix(C.red, 22), 'stroke-width': 17, 'stroke-linecap': 'round' }, G); if (p[5] === 'dead') S('ellipse', { cx: cx - 52, cy: cy + 36, rx: 13, ry: 8, fill: '#8d1f2d', stroke: '#f2b0a8', transform: 'rotate(48 ' + (cx - 52) + ' ' + (cy + 36) + ')' }, G);
      var pa = S('path', { d: d, fill: 'none', stroke: 'none' }, G), ln = pa.getTotalLength ? pa.getTotalLength() : 260, ds = []; for (var k = 0; k < 6; k++) ds.push(S('ellipse', { rx: 7, ry: 4.6, fill: '#5b7fd0' }, G)); RB.push({ pa: pa, ln: ln, ds: ds, k: p[5] }); var o = []; for (k = 0; k < 5; k++) o.push(S('circle', { r: 3.2, fill: '#7fd0ff', opacity: 0 }, G)); RB[i].o = o; RB[i].cx = cx; RB[i].cy = cy;
      K.text(G, cx, 252, p[1], { size: 14, bold: true, anchor: 'middle' }); K.text(G, cx, 274, p[2], { size: 13, anchor: 'middle', cls: 't-mut' }); K.para(G, cx, 304, p[3], { size: 13.5, width: 200, anchor: 'middle', color: p[4], bold: true }); q.show(G, 200 + i * 1500);
    });
    var a = K.card(g, 24, 368, 450, 0, '换气障碍为什么不潴留 CO₂', ['CO₂ 弥散入血的速度是 O₂ 的 20 倍', 'CO₂ 解离曲线近似直线，好肺泡能替坏肺泡多排', '氧解离曲线是 S 形，好肺泡早已饱和，替不了'], { color: C.teal, size: 14.5, gap: 4 }), b = K.card(g, 484, 368, 452, 0, '一句话定型', ['换气障碍（V/Q 失调、分流、弥散）→ Ⅰ 型', '通气不足 → Ⅱ 型', '低氧最常见的原因是 V/Q 失调；难治性低氧主要靠分流解释'], { color: C.acc, size: 14.5, gap: 4 }); K.equalize([a, b]); q.show(a.g, 6600); q.show(b.g, 8000);
    q.tick = function (t) {
      RB.forEach(function (r) {
        var sp = r.k === 'dead' ? 9000 : 3600; r.ds.forEach(function (d, k) { var u = ((t / sp) + k / 6) % 1; if (r.k === 'dead') u *= .24; var p = r.pa.getPointAtLength(r.ln * u); d.setAttribute('cx', p.x.toFixed(1)); d.setAttribute('cy', p.y.toFixed(1)); var ox = r.k === 'shunt' || r.k === 'dead' ? 0 : r.k === 'hypo' ? Sh.clamp((u - .35) / .3, 0, .55) : r.k === 'diff' ? Sh.clamp((u - .3) / .9, 0, .55) : 1; d.setAttribute('fill', ox > .4 ? '#c0546a' : ox > .15 ? '#8d68a8' : '#5b7fd0'); });
        r.o.forEach(function (o, k) { var u = ((t / 2000) + k / 5) % 1, on = r.k !== 'shunt', x = r.cx + Math.sin(k * 2.4) * 20 * u, y = 98 + u * 72; if (r.k === 'diff' && u > .7) { y = r.cy + 10 + (u - .7) / .3 * 40; x = r.cx + (k - 2) * 8; } o.setAttribute('cx', x.toFixed(1)); o.setAttribute('cy', y.toFixed(1)); o.setAttribute('opacity', on ? (r.k === 'hypo' && k > 1 ? 0 : (1 - u * .4)) : (u < .2 ? .8 : 0)); });
      });
    };
  }

  /* ---------- 3 CO2 潴留 ---------- */
  function dCo2(g, q) {
    K.title(g, 'CO₂ 潴留：先兴奋、后抑制，最后昏迷', '第 10 版 p150–152');
    var ch = K.chart(g, { x: 76, y: 84, w: 420, h: 196, x0: 0, x1: 10, y0: 30, y1: 110, xticks: [[0, '平时'], [10, '数日']], yticks: [[50, '50'], [80, '80'], [100, '100']], grid: true, ylabel: 'PaCO₂（mmHg）', bands: [{ from: 0, to: 2.4, label: '', color: C.green }, { from: 2.4, to: 6, label: '兴奋', color: C.amber, size: 15 }, { from: 6, to: 10, label: '抑制', color: C.red, size: 15 }], series: [{ pts: [[0, 52], [2.4, 58], [4, 68], [6, 80], [8, 93], [10, 104]], color: C.red, width: 3.6 }] });
    var tx = S('g', null, g); K.text(tx, ch.X(4.2), 262, '失眠、烦躁', { size: 13.5, bold: true, anchor: 'middle', color: C.amber, cls: 'halo' }); K.text(tx, ch.X(4.2), 242, '昼夜颠倒', { size: 13.5, bold: true, anchor: 'middle', color: C.amber, cls: 'halo' }); q.show(tx, 2400); var t2 = S('g', null, g); K.text(t2, ch.X(8), 262, '昏睡、昏迷、抽搐', { size: 13.5, bold: true, anchor: 'middle', color: C.red, cls: 'halo' }); K.text(t2, ch.X(8), 242, '淡漠、扑翼样震颤', { size: 13.5, bold: true, anchor: 'middle', color: C.red, cls: 'halo' }); q.show(t2, 4200);
    // 扑翼
    var H = S('g', null, g); S('rect', { x: 516, y: 56, width: 188, height: 244, rx: 14, class: 'pc' }, H); K.text(H, 610, 82, '扑翼样震颤', { size: 15.5, bold: true, anchor: 'middle', color: C.red }); S('rect', { x: 518, y: 92, width: 184, height: 156 }, S('clipPath', { id: 'fapC' }, H)); var FA = window.Atlas.sideArm(S('g', { transform: 'translate(604,186) scale(.68)' }, S('g', { 'clip-path': 'url(#fapC)' }, H))), hd = { setAttribute: function (k, v) { var a = parseFloat(v.slice(7)); FA.set(a - 14, a * .35 - 6); } }; FA.set(-34, -12); K.text(H, 610, 262, '手腕背伸时', { size: 13, anchor: 'middle' }); K.text(H, 610, 281, '反复一沉一抬', { size: 13, anchor: 'middle' }); q.show(H, 4800);
    var c1 = K.card(g, 716, 56, 220, 244, '其他体征', ['皮肤温暖、充血、多汗', '脉搏洪大、血压升高', '搏动性头痛（脑血管扩张）', '腱反射减弱，锥体束征阳性'], { color: C.orange, size: 14.5, tsize: 16, gap: 9 }); q.show(c1.g, 5600);
    // 氧疗抑制链
    var ST = [['慢性 CO₂ 潴留', '中枢对 CO₂ 变迟钝'], ['呼吸靠低氧来推', '刺激颈动脉体、主动脉体'], ['高浓度吸氧', '低氧刺激一下没了'], ['通气更差', 'PaCO₂ 继续升高'], ['CO₂ 麻醉', '昏迷、呼吸停止']]; ST.forEach(function (s, i) { var x = 24 + i * 185, b = K.box(g, x, 322, 168, 56, s[0] + '\n' + s[1], { color: [C.blue, C.teal, C.red, C.orange, C.deep][i], size: 15, sub: true, ssize: 12.5 }); q.show(b, 6200 + i * 500); if (i) q.show(K.arrow(g, x - 15, 350, x - 3, 350, { w: 2.4 }), 6100 + i * 500); });
    var a = K.card(g, 24, 394, 450, 0, '两个禁忌', ['不要高浓度吸氧：从 24%～28% 开始，SpO₂ 目标 88%～92%', '烦躁时不要用镇静催眠药，会诱发肺性脑病'], { color: C.red, size: 14.5, gap: 5 }), b = K.card(g, 484, 394, 452, 0, '真正的办法是增加通气', ['畅通气道、控制感染、解痉', '慢阻肺急性加重尽早无创通气；纠正 CO₂ 不要太快，防止碱中毒'], { color: C.green, size: 14.5, gap: 5 }); K.equalize([a, b]); q.show(a.g, 8900); q.show(b.g, 9700);
    q.tick = function (t) { ch.to((t - 400) / 5000 * 10); var u = (t % 1100) / 1100, r = u < .22 ? u / .22 * 38 : u < .36 ? 38 - (u - .22) / .14 * 38 : 0; hd.setAttribute('transform', 'rotate(' + (-20 + r).toFixed(1) + ' 606 190)'); };
  }

  /* ---------- 4 氧疗 ---------- */
  function dO2(g, q) {
    K.title(g, '给多少氧：先看有没有 CO₂ 潴留的风险', '第 10 版 p153–154');
    var D = [['鼻导管', '21 + 4 × 流量', '流量 ≤8 L/min', '能吃饭说话；浓度不恒定', C.blue, [25, 53]], ['普通面罩', '35%～55%', '流量 >6 L/min', '防止呼出的 CO₂ 积聚', C.teal, [35, 55]], ['储氧面罩', '40%～80%', '流量 >6 L/min', '非重复呼吸型 60%～80%', C.orange, [40, 80]], ['文丘里面罩', '精确可调', '多用 24%～35%', '慢阻肺首选：浓度恒定', C.green, [24, 35]], ['经鼻高流量', '21%～100%', '流量最高 60 L/min', '有少量正压、湿化好', C.purple, [21, 100]]], br = [];
    var X0 = 470, W = 440, sx = function (v) { return X0 + (v - 20) / 80 * W; }; [20, 40, 60, 80, 100].forEach(function (v) { S('path', { d: 'M' + sx(v) + ',74V340', stroke: 'var(--line)', 'stroke-dasharray': '3 4' }, g); K.text(g, sx(v), 68, v + '%', { size: 12.5, anchor: 'middle', cls: 't-mut' }); });
    D.forEach(function (d, i) { var y = 80 + i * 52, G = S('g', null, g); S('rect', { x: 24, y: y, width: 432, height: 46, rx: 10, fill: K.mix(d[4], 9), stroke: K.mix(d[4], 50) }, G); K.text(G, 38, y + 29, d[0], { size: 16, bold: true, color: d[4] }); K.text(G, 150, y + 20, d[2], { size: 14, bold: true }); K.text(G, 150, y + 38, d[3], { size: 13, cls: 't-mut' }); var r = S('rect', { x: sx(d[5][0]), y: y + 11, width: 0, height: 24, rx: 7, fill: K.mix(d[4], 60), stroke: d[4] }, G); K.text(G, sx(d[5][1]) > 850 ? sx(d[5][1]) - 10 : sx(d[5][1]) + 10, y + 28, d[1], { size: 14, bold: true, anchor: sx(d[5][1]) > 850 ? 'end' : 'start', cls: 'halo' }); br.push([r, sx(d[5][1]) - sx(d[5][0]), 400 + i * 900]); q.show(G, 200 + i * 900); });
    var a = K.card(g, 24, 356, 298, 0, '没有 CO₂ 潴留风险', ['SpO₂ 目标 94%～98%', 'ARDS：PaO₂ 55～80 或 88%～95%'], { color: C.blue, size: 14.5, tsize: 16, gap: 6 }), b = K.card(g, 330, 356, 298, 0, '有风险（慢阻肺等）', ['SpO₂ 目标 88%～92%', '从 24%～28% 起，流量 1～2 L/min'], { color: C.red, size: 14.5, tsize: 16, gap: 6 }), c = K.card(g, 636, 356, 300, 0, '急救时先给高浓度', ['心搏骤停、休克、CO 中毒、肺栓塞', '短时间用 60%～100%'], { color: C.orange, size: 14.5, tsize: 16, gap: 6 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 5200 + i * 900); });
    var e = S('g', null, g), y1 = a.bottom + 14; S('rect', { x: 24, y: y1, width: 912, height: 50, rx: 12, fill: K.mix(C.acc, 8), stroke: K.mix(C.acc, 50) }, e); K.text(e, 480, y1 + 32, '鼻导管 2 L/min → 21 + 4 × 2 = 29%；3 L/min → 33%；5 L/min → 41%', { size: 17, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 8200);
    q.tick = function (t) { br.forEach(function (b2) { b2[0].setAttribute('width', (b2[1] * Sh.ease((t - b2[2]) / 900)).toFixed(1)); }); };
  }
  var wOx = M.calc({
    title: '氧浓度与氧合指数', note: '鼻导管公式只在流量 ≤8 L/min 时可用；氧合指数按第 10 版 p145 分度',
    fields: [{ k: 'f', label: '鼻导管流量', t: 'num', v: 3, min: 0, max: 15, step: .5, unit: 'L/min' }, { k: 'p', label: 'PaO₂', t: 'num', v: 58, min: 10, max: 600, step: 1, unit: 'mmHg' }, { k: 'fi', label: 'FiO₂（留空则用上面的流量推算）', t: 'num', v: NaN, min: 21, max: 100, step: 1, unit: '%' }, { k: 'atm', label: '当地大气压（海拔 >1000 m 时改）', t: 'num', v: 760, min: 400, max: 780, step: 1, unit: 'mmHg' }],
    run: function (v) { var fi = v.fi >= 21 ? v.fi : v.f >= 0 && v.f <= 8 ? 21 + 4 * v.f : NaN; if (!(fi > 0) || !(v.p > 0)) return '流量 >8 L/min 时公式不适用，请直接填 FiO₂'; var r = v.p / (fi / 100), k = v.atm > 0 && v.atm < 760 * .89 ? r * v.atm / 760 : r, s = k > 300 ? '不到 ARDS 的氧合标准' : k > 200 ? '轻度' : k > 100 ? '中度' : '重度'; return 'FiO₂ ≈ ' + fi.toFixed(0) + '%；PaO₂/FiO₂ = <b>' + r.toFixed(0) + '</b> mmHg' + (k !== r ? '，海拔校正后 <b>' + k.toFixed(0) + '</b>' : '') + '<br>按柏林分度：<b>' + s + '</b>' + (k <= 300 ? '（诊断还要满足 1 周内起病、双肺浸润影、排除心源性，且 PEEP 或 CPAP ≥5 cmH₂O）' : ''); }
  });

  /* ---------- 5 通气 ---------- */
  function dVent(g, q) {
    K.title(g, '呼吸支持像爬楼梯：能用面罩解决的，不急着插管', '第 10 版 p153–156');
    var N = [['普通氧疗', C.green], ['经鼻高流量', C.teal], ['无创通气', C.blue], ['有创通气', C.orange], ['ECMO', C.red]], ST = S('g', null, g); N.forEach(function (n, i) { var x = 24 + i * 116, h = 48 + i * 32, y = 262 - h; var G = S('g', null, ST); S('rect', { x: x, y: y, width: 110, height: h, rx: 9, fill: K.mix(n[1], 22), stroke: n[1], 'stroke-width': 1.5 }, G); K.text(G, x + 55, y + 28, n[0], { size: 15, bold: true, anchor: 'middle', color: n[1] }); q.show(G, 200 + i * 700); });
    var man = S('g', null, g); window.Atlas.person(S('g', { transform: 'translate(0,-49) scale(.145)' }, man), { lod: 1, shirt: '#c9786c' }); K.text(g, 24, 76, '病情越重，往上走', { size: 14, bold: true, color: C.acc });
    var a = K.card(g, 612, 56, 324, 0, '无创通气（NPPV）给谁', ['慢阻肺急性加重早期', '急性心源性肺水肿', '免疫力低下、拔管后序贯', '前提：清醒、能配合、能自己咳痰'], { color: C.blue, size: 14.5, tsize: 16, gap: 6 }); q.show(a.g, 4000); var b = K.card(g, 612, a.bottom + 10, 324, 0, '什么时候插管', ['意识障碍；呼吸 >35～40 次/分或 <6～8 次/分', '充分氧疗后 PaO₂ 仍 <60', 'PaCO₂ 进行性升高，pH 动态下降'], { color: C.orange, size: 14.5, tsize: 16, gap: 6 }); q.show(b.g, 5400);
    var c = K.card(g, 24, 278, 284, 0, '无创绝对不能用', ['心跳呼吸骤停，自主呼吸微弱、昏迷', '呕吐、消化道大出血或穿孔', '误吸风险高，痰排不出', '颈面部创伤；上气道梗阻'], { color: C.red, size: 14, tsize: 15.5, gap: 4 }), d = K.card(g, 316, 278, 284, 0, '有创前要先处理', ['张力性气胸、纵隔气肿：先引流', '严重肺大疱、大咯血窒息', '低血容量性休克：先纠正', '（都只是相对禁忌）'], { color: C.amber, size: 14, tsize: 15.5, gap: 4 }); K.equalize([c, d]); q.show(c.g, 6600); q.show(d.g, 7500);
    var y = Math.max(c.bottom, b.bottom) + 12, e = K.card(g, 24, y, 450, 0, '呼吸机相关性肺炎（VAP）', '插管或气管切开、机械通气 48 小时后发生的肺炎；主要是口咽部细菌误吸', { color: C.purple, size: 14 }), f = K.card(g, 484, y, 452, 0, '什么时候撤机', '病因好转、氧合够、循环稳 → 自主呼吸试验（SBT）→ 评估拔管；慢阻肺用有创-无创序贯', { color: C.green, size: 14 }); K.equalize([e, f]); q.show(e.g, 8500); q.show(f.g, 9300);
    q.tick = function (t) { var u = Sh.clamp((t - 400) / 3500, 0, 1) * 4, i = Math.min(3, Math.floor(u)), f2 = u - i, x = 24 + 55 + u * 116, h0 = 48 + i * 32, yy = 262 - h0 - 32 * Sh.ease(Math.max(0, f2 * 1.4 - .4)); if (t > 6500) { x = 24 + 55 + 2 * 116; yy = 262 - 112; } man.setAttribute('transform', 'translate(' + x.toFixed(1) + ',' + (yy - 1).toFixed(1) + ')'); };
  }

  /* ---------- 6 ARDS 机制 ---------- */
  function dArds(g, q) {
    K.title(g, 'ARDS：肺泡膜漏了，灌进来的是富含蛋白的水', '第 10 版 p143–145');
    var cx = 220, cy = 188, r = 112, A = S('g', null, g), cp = S('clipPath', { id: 'ardA' }, A); S('circle', { cx: cx, cy: cy, r: r - 5 }, cp); S('circle', { cx: cx, cy: cy, r: r, fill: K.mix(C.pink, 10), stroke: K.mix(C.pink, 70), 'stroke-width': 4 }, A); var In = S('g', { 'clip-path': 'url(#ardA)' }, A), wt = S('rect', { x: cx, width: r, y: cy + r, height: 2 * r, fill: C.amber, 'fill-opacity': .45 }, In), hm = S('path', { d: 'M' + (cx + 2) + ',' + (cy - r + 9) + 'A' + (r - 9) + ',' + (r - 9) + ' 0 0 1 ' + (cx + 2) + ',' + (cy + r - 9), fill: 'none', stroke: '#e08fa6', 'stroke-width': 11, opacity: 0 }, In); S('path', { d: 'M' + cx + ',' + (cy - r) + 'V' + (cy + r), stroke: 'var(--mut)', 'stroke-width': 1.6, 'stroke-dasharray': '6 5' }, A);
    // 上皮：左正常，右受损
    for (var i = 0; i < 9; i++) { var an = Math.PI / 2 + (i + .5) / 9 * Math.PI; S('ellipse', { cx: cx + Math.cos(an) * (r - 9), cy: cy + Math.sin(an) * (r - 9), rx: 14, ry: 4, fill: K.mix(C.pink, 75), transform: 'rotate(' + (an * 57.3 + 90) + ' ' + (cx + Math.cos(an) * (r - 9)) + ' ' + (cy + Math.sin(an) * (r - 9)) + ')' }, A); }
    var cap = S('path', { d: 'M' + (cx - r - 24) + ',' + (cy - 60) + 'C' + (cx - r - 34) + ',' + (cy + 90) + ' ' + (cx - 60) + ',' + (cy + r + 26) + ' ' + cx + ',' + (cy + r + 24) + 'S' + (cx + r + 36) + ',' + (cy + 86) + ' ' + (cx + r + 24) + ',' + (cy - 60), fill: 'none', stroke: K.mix(C.red, 38), 'stroke-width': 20, 'stroke-linecap': 'round' }, A), nt = [], R = M.rnd(5); for (i = 0; i < 9; i++) nt.push([S('g', null, A), R(), R()]); nt.forEach(function (n) { S('circle', { r: 8, fill: '#dfe7f2', stroke: '#7f8fb5' }, n[0]); [[-2.6, -2], [2.6, -2], [0, 3]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: 2.3, fill: '#5a5fb0' }, n[0]); }); });
    K.text(g, cx - 58, cy + 4, '正常', { size: 15, bold: true, anchor: 'middle', color: C.green, cls: 'halo' }); var lb = K.box(g, cx + 14, cy - 66, 66, 25, '透明膜', { color: C.deep, size: 13.5 }); q.show(lb, 4600); var lb2 = K.box(g, cx + 8, cy + 36, 88, 25, '蛋白水肿液', { color: C.amber, size: 13.5 }); q.show(lb2, 2800);
    var W = [['诱因', '肺内：重症肺炎、误吸、溺水、肺挫伤。肺外：脓毒症、休克、重症胰腺炎、大面积创伤、输血', C.orange], ['核心损伤', '肺微血管内皮和肺泡上皮受损，通透性增高', C.red], ['后果', '肺容积缩小（婴儿肺）、顺应性降低、严重分流', C.purple], ['表现', '呼吸窘迫 + 难治性低氧，普通吸氧纠正不了', C.blue]], y = 52; W.forEach(function (w, k) { var c = K.card(g, 392, y, 544, 0, w[0], w[1], { color: w[2], size: 14.5, tsize: 15.5 }); y = c.bottom + 4; q.show(c.g, 1000 + k * 1400); });
    // 时间轴
    var X = 60, WW = 850, ty = 401, sx = function (d) { return X + Math.min(d, 28) / 28 * WW; }, TG = S('g', null, g); [[0, 7, '渗出期', '弥漫性肺泡损伤、透明膜', C.red], [7, 21, '增生期', 'Ⅱ 型上皮增殖，开始修复', C.amber], [21, 28, '纤维化期', '少数病人', C.purple]].forEach(function (s) { S('rect', { x: sx(s[0]), y: ty, width: sx(s[1]) - sx(s[0]) - 3, height: 44, rx: 8, fill: K.mix(s[4], 26), stroke: s[4] }, TG); K.text(TG, (sx(s[0]) + sx(s[1])) / 2, ty + 19, s[2], { size: 15, bold: true, anchor: 'middle', color: s[4] }); K.text(TG, (sx(s[0]) + sx(s[1])) / 2, ty + 37, s[3], { size: 12.5, anchor: 'middle' }); }); [[0, '发病'], [7, '7 天'], [21, '21 天']].forEach(function (d) { K.text(TG, sx(d[0]), ty - 8, d[1], { size: 12.5, bold: true, anchor: d[0] ? 'middle' : 'start', cls: 't-mut' }); }); q.show(TG, 6600);
    var e = K.card(g, 24, 456, 912, 0, null, ['多在原发病后 72 小时内出现，几乎不超过 7 天；最早的症状是呼吸增快，最早的血气改变是低氧 + 呼吸性碱中毒', '早期听诊和胸片都可能没有异常；X 线演变快，可发展到双肺大片浸润（“白肺”）'], { color: C.acc, size: 14, gap: 3 }); q.show(e.g, 8400);
    q.tick = function (t) { var u = Sh.ease((t - 1600) / 3200), h = 1.5 * r * u; wt.setAttribute('y', (cy + r - h).toFixed(1)); hm.setAttribute('opacity', Sh.ease((t - 4200) / 1500).toFixed(2)); nt.forEach(function (n, k) { var s = Sh.clamp((t - 1000 - k * 260) / 2200, 0, 1), x0 = cx + r + 26 - n[1] * 60, y0 = cy + 30 + n[2] * 90, x1 = cx + 22 + n[1] * 68, y1 = cy - 50 + n[2] * 110; n[0].setAttribute('transform', 'translate(' + (x0 + (x1 - x0) * Sh.ease(s) + Math.sin(t / 500 + k) * 3).toFixed(1) + ',' + (y0 + (y1 - y0) * Sh.ease(s)).toFixed(1) + ')'); n[0].setAttribute('opacity', t > 700 ? .95 : 0); }); };
  }

  /* ---------- 7 柏林 ---------- */
  function dBerlin(g, q) {
    K.title(g, '柏林定义：四条都要，氧合指数定轻重', '第 10 版 p145–146');
    var F = [['时间', '明确诱因后 1 周内', C.blue], ['影像', '双肺浸润影', C.purple], ['来源', '不能用心衰或液体过多解释', C.orange], ['氧合', 'PaO₂/FiO₂ ≤300', C.red]]; F.forEach(function (f, i) { var b = K.box(g, 24 + i * 230, 54, 222, 58, f[0] + '\n' + f[1], { color: f[2], size: 17, sub: true, ssize: 14 }); q.show(b, 200 + i * 600); });
    var X = 60, W = 840, y = 156, sx = function (v) { return X + W - v / 500 * W; }, Z = S('g', null, g); [[500, 300, '正常 400～500', C.green], [300, 200, '轻度', C.amber], [200, 100, '中度', C.orange], [100, 0, '重度', C.red]].forEach(function (z) { S('rect', { x: sx(z[0]), y: y, width: sx(z[1]) - sx(z[0]) - 2, height: 46, fill: K.mix(z[3], 20), stroke: z[3] }, Z); K.text(Z, (sx(z[0]) + sx(z[1])) / 2, y + 29, z[2], { size: 16.5, bold: true, anchor: 'middle', color: z[3] }); }); [500, 400, 300, 200, 100, 0].forEach(function (v) { K.text(Z, sx(v), y + 66, '' + v, { size: 14, bold: true, anchor: 'middle' }); }); K.text(Z, 480, y - 12, 'PaO₂ / FiO₂（mmHg）', { size: 14, bold: true, anchor: 'middle' }); q.show(Z, 2600); var pt = S('path', { d: 'M0,0l-9,-14h18Z', fill: C.acc }, g), pv = K.text(g, 0, y - 18, '', { size: 14, bold: true, anchor: 'middle', color: C.acc, cls: 'halo' });
    var ex = K.card(g, 24, 234, 450, 0, '算一遍', ['面罩吸氧 FiO₂ 60%，PaO₂ 72 mmHg', '72 ÷ 0.6 = 120 → 中度 ARDS'], { color: C.acc, size: 15, gap: 5 }), pe = K.card(g, 484, 234, 452, 0, '前提容易写错', ['在 PEEP 或 CPAP ≥5 cmH₂O 时测（单位是 cmH₂O）', '海拔 >1000 m：结果 × 大气压 ÷ 760'], { color: C.amber, size: 15, gap: 5 }); K.equalize([ex, pe]); q.show(ex.g, 4200); q.show(pe.g, 5400);
    var gr = K.grid(g, { x: 24, y: ex.bottom + 9, cols: [130, 391, 391], rh: 25, hh: 28, size: 14, head: ['', 'ARDS', '心源性肺水肿'], hcolor: function (i) { return [null, C.red, C.blue][i]; }, rows: [['病史', '脓毒症、误吸、胰腺炎、创伤', '高血压、冠心病、瓣膜病'], ['体位', '能平卧，和体位关系不大', '不能平卧，端坐呼吸'], ['痰', '早期少，可为血水样', '粉红色泡沫痰'], ['吸氧', '难以纠正', '强心、利尿、吸氧后好转'], ['楔压、超声', '≤18 mmHg，心功能多正常', '>18 mmHg，左室功能下降']] }); q.show(gr.cols[1], 6500); q.show(gr.cols[2], 7600); q.show(gr.rows[0], 6400);
    var e = K.text(g, 480, 517, '2023 年新定义：可用 SpO₂/FiO₂ ≤315 和肺部超声；楔压 >18 不再是排除标准', { size: 13.5, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 9000);
    q.tick = function (t) { var P = [450, 260, 120, 80], k = Sh.clamp((t - 2800) / 1700, 0, 3), i = Math.min(2, Math.floor(k)), v = P[i] + (P[i + 1] - P[i]) * Sh.ease((k - i) * 1.6); if (t > 8200) v = 120; pt.setAttribute('transform', 'translate(' + sx(v).toFixed(1) + ',' + (y - 1) + ')'); pv.setAttribute('x', sx(v)); pv.textContent = Math.round(v); pt.setAttribute('opacity', t > 2700 ? 1 : 0); pv.setAttribute('opacity', t > 2700 ? 1 : 0); };
  }

  /* ---------- 8 肺保护通气 ---------- */
  /* ---------- 胸部 CT 横断面（肺窗）：重力依赖区越靠下越密实；pr 为俯卧。三条色带与右侧文字对应 ---------- */
  function plCtLung(G, cx, cy, pr, cols) {
    var A = window.Atlas, k = pr ? -1 : 1, id = 'ct' + (pr ? 'p' : 's'), W = S('g', { class: 'flat' }, G), DF = S('defs', null, W); function F(d) { return d.replace(/(-?[\d.]+),(-?[\d.]+)/g, function (m, a, b) { return (cx + +a).toFixed(1) + ',' + (cy + k * b).toFixed(1); }); } function el(x, y, a, b) { return A.ell(cx + x, cy + k * y, a, b); }
    var gr = S('linearGradient', { id: id + 'g', gradientUnits: 'userSpaceOnUse', x1: 0, x2: 0, y1: cy - 70, y2: cy + 66 }, DF); [[0, '#07090b'], [.3, '#12161a'], [.5, '#33393e'], [.68, '#70767a'], [.84, '#a4a8aa'], [1, '#b4b7b8']].forEach(function (s) { S('stop', { offset: s[0], 'stop-color': s[1] }, gr); });
    var BD = F('M-128,4 C-128,-42 -90,-74 -44,-78 C-20,-80 20,-80 44,-78 C90,-74 128,-42 128,4 C128,44 98,74 50,79 C30,81 14,75 0,74 C-14,75 -30,81 -50,79 C-98,74 -128,44 -128,4 Z'), IN = F('M-122,4 C-122,-38 -86,-68 -42,-72 C-20,-74 20,-74 42,-72 C86,-68 122,-38 122,4 C122,40 94,68 50,73 C30,75 14,69 0,68 C-14,69 -30,75 -50,73 C-94,68 -122,40 -122,4 Z');
    S('path', { d: BD, fill: '#4b4e51', stroke: '#0a0b0c', 'stroke-width': 1.4 }, W); S('path', { d: IN, fill: '#8b8e90' }, W); A.line(W, F('M-116,4 C-116,-34 -82,-62 -40,-66 C-20,-68 20,-68 40,-66 C82,-62 116,-34 116,4 C116,38 90,62 48,67'), '#5d6062', 1.6, .8);
    var R = 'M-20,-56 C-58,-74 -110,-42 -110,6 C-110,46 -72,66 -38,59 C-23,55 -19,44 -21,30 C-25,10 -34,-8 -30,-30 C-28,-42 -23,-49 -20,-56 Z', L = 'M22,-58 C60,-74 110,-42 110,6 C110,46 72,66 38,59 C25,55 21,44 26,30 C40,20 50,6 48,-14 C46,-33 34,-44 22,-58 Z';
    var cp = S('clipPath', { id: id }, DF); [R, L].forEach(function (d) { S('path', { d: F(d) }, cp); S('path', { d: F(d), fill: 'url(#' + id + 'g)', stroke: '#c9cccd', 'stroke-width': .9, 'stroke-opacity': .5 }, W); });
    var B = S('g', { 'clip-path': 'url(#' + id + ')' }, W), sd = 7, i, s = '', t = '', b = ''; function Q() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } Q();
    [-1, 1].forEach(function (q) { for (i = 0; i < 11; i++) { var a = -2.5 + i * .5, x0 = cx + q * 34, y0 = cy - 2, l = 32 + Q() * 34; s += 'M' + x0 + ',' + y0 + ' q' + (Math.cos(a) * l * .5 * q + Q() * 8).toFixed(1) + ',' + (Math.sin(a) * l * .5 + Q() * 8 - 4).toFixed(1) + ' ' + (Math.cos(a) * l * q).toFixed(1) + ',' + (Math.sin(a) * l).toFixed(1); } for (i = 0; i < 44; i++) t += 'M' + (cx + q * (26 + Q() * 80)).toFixed(1) + ',' + (cy - 60 + Q() * 74).toFixed(1) + 'h.6 '; for (i = 0; i < 5; i++) { var x = cx + q * (36 + i * 13 + Q() * 6); b += 'M' + x.toFixed(1) + ',' + (cy + 22 + Q() * 8).toFixed(1) + 'l' + (q * 7).toFixed(1) + ',' + (14 + Q() * 10).toFixed(1) + 'm' + (q * -3) + ',-9l' + (q * 9) + ',5 '; } });
    A.line(B, s, '#b9bdbf', 1.5, .5); A.line(B, t, '#d5d8d9', 1.9, .7); A.line(B, b, '#1a1d20', 2, .75);   // 肺血管、含气支气管征
    A.solid(W, F('M-17,-52 C-26,-36 -24,-14 -10,0 C4,11 34,7 43,-12 C48,-29 34,-41 20,-51 C8,-57 -10,-58 -17,-52 Z'), '#a3a6a8', { ao: 14, aoo: .3, rim: 1, sw: .8, edge: '#6d7072' }); A.solid(W, el(18, 38, 9, 9), '#b6b9bb', { ao: 4, rim: 1, sw: .8, edge: '#6d7072' });
    [el(0, 52, 15, 11), F('M-13,60 C-26,60 -30,66 -34,64 C-30,72 -14,70 -6,71 L0,80 L6,71 C14,70 30,72 34,64 C30,66 26,60 13,60 Z'), el(0, -70, 13, 4)].forEach(function (d) { A.solid(W, d, '#e9ebeb', { ao: 6, aoo: .25, rim: 1, sw: .8, edge: '#8c8f91' }); }); S('path', { d: el(0, 64.5, 5.4, 4.4), fill: '#75787a' }, W);
    [[-60, -66, -18], [-94, -44, -44], [-114, -8, -84], [-108, 34, 60], [-76, 62, 26]].forEach(function (r) { [-1, 1].forEach(function (q) { S('ellipse', { rx: 11, ry: 3.2, fill: '#e3e5e5', stroke: '#8c8f91', 'stroke-width': .7, transform: 'translate(' + (cx - q * -r[0]) + ',' + (cy + k * r[1]) + ') rotate(' + (q * k * r[2]) + ')' }, W); }); });
    var y = cy - 76; cols.forEach(function (c) { S('rect', { x: cx - 130, y: y, width: 260, height: c[1] + 1, fill: c[0], 'fill-opacity': .27 }, B); y += c[1]; }); return B;
  }
  function dLpv(g, q) {
    K.title(g, '肺保护性通气：吹小一点，撑住别塌，翻过来', '第 10 版 p146–147');
    // 婴儿肺：横断面，仰卧
    function lung(G, cx, cy, pr) { return plCtLung(G, cx, cy, pr, pr ? [[C.green, 48], [C.amber, 50], [C.red, 60]] : [[C.green, 48], [C.amber, 46], [C.red, 70]]); }
    var A = S('g', null, g); S('rect', { x: 24, y: 54, width: 300, height: 232, rx: 14, class: 'pc' }, A); K.text(A, 174, 80, '仰卧时的 ARDS 肺（横断面）', { size: 15, bold: true, anchor: 'middle' }); lung(A, 174, 176); K.text(A, 174, 122, '还能通气的“婴儿肺”', { size: 13, bold: true, anchor: 'middle', cls: 'halo' }); K.text(A, 174, 166, '可以撑开', { size: 13, bold: true, anchor: 'middle', cls: 'halo' }); K.text(A, 174, 212, '实变、不张（靠背侧）', { size: 13, bold: true, anchor: 'middle', cls: 'halo' }); K.text(A, 174, 276, '潮气量大了，全压在上面这一小块', { size: 13, anchor: 'middle', color: C.red }); q.show(A, 200);
    // 压力波形
    var B = S('g', null, g); S('rect', { x: 336, y: 54, width: 290, height: 232, rx: 14, class: 'pc' }, B); K.text(B, 481, 80, '气道压力（cmH₂O）', { size: 15, bold: true, anchor: 'middle' }); var ch = K.chart(B, { x: 376, y: 100, w: 232, h: 144, x0: 0, x1: 10, y0: 0, y1: 40, yticks: [[0, '0'], [10, '10'], [20, '20'], [30, '30'], [40, '40']], series: [{ pts: [[0, 12], [.6, 12], [1, 26], [1.8, 26], [1.95, 22], [3, 22], [3.2, 12], [5.4, 12], [5.8, 26], [6.6, 26], [6.75, 22], [7.8, 22], [8, 12], [10, 12]], color: C.blue, lin: true, width: 3 }] }); ch.hline(30, C.red, '平台压 <30', { anchor: 'start' }); ch.hline(12, C.green, 'PEEP', { anchor: 'end' }); K.text(B, 481, 270, 'PEEP 让肺泡呼气末不塌', { size: 13, anchor: 'middle', color: C.green }); q.show(B, 1700);
    var Pn = S('g', null, g); S('rect', { x: 638, y: 54, width: 298, height: 232, rx: 14, class: 'pc' }, Pn); K.text(Pn, 787, 80, '翻成俯卧位', { size: 15, bold: true, anchor: 'middle' }); lung(Pn, 787, 176, true); K.text(Pn, 787, 146, '背侧重新张开', { size: 13, bold: true, anchor: 'middle', cls: 'halo' }); K.text(Pn, 787, 276, '重度 ARDS：每天至少 12 小时', { size: 13.5, bold: true, anchor: 'middle', color: C.red }); q.show(Pn, 3200);
    var U = [['潮气量 4～8 ml/kg', '按理想体重算，不是实际体重', C.red], ['平台压 <30 cmH₂O', '防止肺泡过度扩张', C.orange], ['较高 PEEP', '中重度用；会减少回心血量', C.green], ['允许性高碳酸血症', 'CO₂ 高一点可以接受，pH >7.2', C.purple]]; U.forEach(function (u, i) { var b = K.box(g, 24 + i * 230, 300, 222, 62, u[0] + '\n' + u[1], { color: u[2], size: 16, sub: true, ssize: 13 }); q.show(b, 4400 + i * 700); });
    var a = K.card(g, 24, 376, 298, 0, '其他措施', ['液体：保证灌注的前提下限制', '重度早期可短期用肌松药，≤48 小时', '激素不常规用'], { color: C.teal, size: 14, gap: 4 }), b = K.card(g, 330, 376, 298, 0, 'ECMO：最后一招', ['原发病可逆的重度 ARDS', '机械通气 <7 天，常规措施都用过仍不行'], { color: C.red, size: 14, gap: 4 }), c = K.card(g, 636, 376, 300, 0, '根本还是治原发病', ['感染是最常见诱因，也最容易继发', '氧合目标 PaO₂ 55～80 mmHg'], { color: C.blue, size: 14, gap: 4 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 7300 + i * 700); });
    var e = K.text(g, 480, a.bottom + 26, '理想体重 ≈ 身高（cm）− 105：170 cm 按 65 kg 算，6 ml/kg 就是 390 ml', { size: 14, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 9400);
    q.tick = function (t) { ch.to(((t - 1900) / 700)); };
  }

  var tb = M.tb, ul = M.ul, tip = M.tip, warn = M.warn;
  var HTML = {
    types: '<h2>定义与分型</h2>' + tb(['', 'Ⅰ 型', 'Ⅱ 型'], [['PaO₂', '<b>&lt;60 mmHg</b>', '可低可不低'], ['PaCO₂', '降低或正常', '<b>&gt;50 mmHg</b>'], ['机制', '换气障碍', '肺泡通气不足'], ['常见病', '肺炎、ARDS、肺栓塞、间质病', '慢阻肺、神经肌肉病、中枢抑制']]) + warn('真题', '慢性呼衰急性加重最常见的诱因：<b>呼吸道感染</b>（2024-01）') + tip('第 10 版的写法', 'Ⅱ 型：PaCO₂ &gt;50 mmHg，<b>伴或不伴</b>低氧血症'),
    vq: '<h2>低氧机制</h2>' + tb(['机制', '例子', '吸氧'], [['肺泡低通气', '慢阻肺、呼吸肌无力', '能纠正低氧'], ['V/Q 失调', '肺炎、肺栓塞', '多有效'], ['<b>真性分流</b>', '实变、肺水肿、肺不张', '<b>无效</b>'], ['弥散障碍', '间质性肺疾病', '有效']]) + ul(['正常 V/Q 约 0.8', '低氧最主要的原因是 <b>V/Q 失调</b>', '弥散障碍一般只低氧、不潴留 CO₂']),
    co2: '<h2>CO₂ 潴留与肺性脑病</h2>' + ul(['先<b>兴奋</b>（失眠、烦躁、昼夜颠倒）后<b>抑制</b>（淡漠、嗜睡、昏迷）', '扑翼样震颤、搏动性头痛、皮肤温暖多汗、血压升高', '烦躁时<b>忌用镇静催眠药</b>']) + warn('为什么低浓度吸氧', '慢性高碳酸血症靠低氧刺激外周化学感受器维持呼吸，高浓度吸氧会抑制通气'),
    o2: '<h2>氧疗</h2>' + ul(['鼻导管：FiO₂（%）= <b>21 + 4 × 流量（L/min）</b>，流量 ≤8 L/min', '面罩流量要 >6 L/min，避免 CO₂ 重复吸入', '文丘里面罩：精确控制浓度，适合慢阻肺']) + tb(['人群', 'SpO₂ 目标'], [['无高碳酸血症风险', '94%～98%'], ['有风险（慢阻肺）', '<b>88%～92%</b>'], ['ARDS', '88%～95%（PaO₂ 55～80）']]),
    vent: '<h2>机械通气</h2>' + ul(['无创：慢阻肺急性加重早期、急性心源性肺水肿、免疫低下', '无创绝对禁忌：心跳呼吸骤停、昏迷、自主呼吸微弱、误吸风险高、上气道梗阻、消化道大出血', '有创没有绝对禁忌；张力性气胸要先引流', 'VAP：机械通气 <b>48 小时后</b>发生']) + tip('插管时机', '意识障碍；呼吸 &gt;35～40 或 &lt;6～8 次/分；氧疗后 PaO₂ &lt;60；PaCO₂ 进行性升高'),
    ards: '<h2>ARDS 机制与病程</h2>' + ul(['病理：<b>弥漫性肺泡损伤</b>、富含蛋白的水肿液、<b>透明膜</b>', '生理：肺容积 ↓、顺应性 ↓、<b>分流为主</b>的 V/Q 失调', '渗出期 7 天内 → 增生期 7～21 天 → 纤维化期', '多在 72 小时内发生，几乎不超过 7 天；最早症状是呼吸增快']) + tip('早期血气', '低氧 + PaCO₂ 降低 + 呼吸性碱中毒'),
    berlin: '<h2>柏林定义</h2>' + ul(['1 周内起病；双肺浸润影；不能完全用心衰解释；氧合指数 ≤300']) + tb(['分度', 'PaO₂/FiO₂（mmHg）'], [['轻度', '&gt;200～300'], ['中度', '&gt;100～200'], ['重度', '≤100']]) + warn('单位', '前提是 PEEP 或 CPAP ≥5 <b>cmH₂O</b>，不是 cmHg'),
    lpv: '<h2>ARDS 治疗</h2>' + ul(['小潮气量 <b>4～8 ml/kg</b>（理想体重），平台压 <b>&lt;30 cmH₂O</b>', '合适的 PEEP；中重度用较高 PEEP', '重度：<b>俯卧位通气 ≥12 小时/天</b>', '限制性液体管理；治疗原发病是首要', '常规无效、原发病可逆：ECMO']) + tip('允许性高碳酸血症', '为了保护肺，接受一定的 CO₂ 潴留，pH 保持 &gt;7.2')
  };
  var QUIZ = [
    { id: 'types', q: 'Ⅱ 型呼吸衰竭的血气标准是', o: ['PaO₂ <60，PaCO₂ <35', 'PaCO₂ >50，伴或不伴低氧血症', 'PaO₂ <80，PaCO₂ >45', 'PaO₂ <60，PaCO₂ 正常', 'SaO₂ <90%'], a: 1, why: '第 10 版 p148' },
    { id: 'types', q: '慢性呼吸衰竭急性加重最常见的诱因是', o: ['呼吸道感染', '气胸', '肺栓塞', '过度劳累', '使用镇静药'], a: 0, why: '2024-01 回忆真题' },
    { id: 'types', q: '最常引起 Ⅰ 型呼吸衰竭的是', o: ['重症肌无力', '慢阻肺', '重症肺炎', '镇静药中毒', '脊柱侧凸'], a: 2, why: '换气功能障碍；其余为通气不足' },
    { id: 'vq', q: '提高吸氧浓度难以纠正的低氧，主要机制是', o: ['肺泡低通气', '弥散障碍', '肺内真性分流', '吸入氧分压降低', '无效腔增大'], a: 2, why: '血流经过无通气的肺泡，接触不到氧' },
    { id: 'vq', q: '肺栓塞时通气血流比例的变化是', o: ['降低，形成功能性分流', '升高，形成无效腔样通气', '不变', '等于 0', '先降后升'], a: 1, why: '有通气、无血流' },
    { id: 'co2', q: '慢阻肺病人近 2 天白天嗜睡、夜间烦躁，扑翼样震颤阳性。最可能是', o: ['脑梗死', '肺性脑病', '低血糖', '肝性脑病', '尿毒症脑病'], a: 1, why: 'CO₂ 潴留先兴奋后抑制；查动脉血气' },
    { id: 'co2', q: '肺心病Ⅱ型呼衰病人烦躁不安，不应使用', o: ['支气管扩张剂', '抗生素', '无创通气', '地西泮', '持续低流量吸氧'], a: 3, why: '镇静药抑制呼吸，会诱发肺性脑病' },
    { id: 'o2', q: '鼻导管吸氧 3 L/min，吸入氧浓度约为', o: ['24%', '29%', '33%', '37%', '45%'], a: 2, why: '21 + 4 × 3 = 33%' },
    { id: 'o2', q: '慢阻肺急性加重伴 CO₂ 潴留，氧疗时 SpO₂ 目标为', o: ['80%～85%', '88%～92%', '94%～98%', '98%～100%', '越高越好'], a: 1, why: '低浓度持续吸氧，避免抑制呼吸' },
    { id: 'vent', q: '慢阻肺急性加重，pH 7.28，PaCO₂ 74 mmHg，神志清楚、能咳痰。首选', o: ['高流量面罩吸氧', '无创正压通气', '立即气管切开', '静脉滴注碳酸氢钠', '呼吸兴奋剂单用'], a: 1, why: '轻中度呼吸性酸中毒、能配合，是无创通气的好时机' },
    { id: 'vent', q: '无创正压通气的绝对禁忌证是', o: ['慢阻肺急性加重', '急性心源性肺水肿', '昏迷、自主呼吸微弱', '免疫抑制合并肺炎', '拔管后序贯'], a: 2, why: '气道保护能力差，应气管插管' },
    { id: 'ards', q: 'ARDS 的主要病理特征是', o: ['肺泡壁破坏融合', '弥漫性肺泡损伤伴透明膜形成', '支气管黏膜嗜酸性粒细胞浸润', '肺泡内大量红细胞', '肺间质肉芽肿'], a: 1, why: '肺泡毛细血管膜通透性增加' },
    { id: 'berlin', q: '重症胰腺炎第 3 天，呼吸 38 次/分，FiO₂ 60% 时 PaO₂ 72 mmHg，PEEP 8 cmH₂O，双肺弥漫浸润影，心脏超声正常。诊断为', o: ['轻度 ARDS', '中度 ARDS', '重度 ARDS', '急性左心衰竭', '重症肺炎'], a: 1, why: '72 ÷ 0.6 = 120 mmHg' },
    { id: 'berlin', q: '更支持心源性肺水肿而不是 ARDS 的是', o: ['吸氧难以纠正低氧', '端坐呼吸、咳粉红色泡沫痰，利尿后好转', '起病前有误吸', '双肺弥漫浸润影', '早期呼吸性碱中毒'], a: 1, why: '病史、体位和对利尿的反应最有用' },
    { id: 'lpv', q: 'ARDS 机械通气的潮气量推荐为', o: ['4～8 ml/kg 理想体重', '10～12 ml/kg 实际体重', '12～15 ml/kg', '2～3 ml/kg', '按 PaCO₂ 正常来调'], a: 0, why: '同时平台压 <30 cmH₂O' },
    { id: 'lpv', q: '重度 ARDS 推荐俯卧位通气，每日时间至少', o: ['2 小时', '6 小时', '8 小时', '12 小时', '24 小时'], a: 3, why: '第 10 版 p146' }
  ];
  K.page({
    title: '呼吸衰竭与 ARDS 图解', sub: 'Ⅰ 型与 Ⅱ 型、四种低氧机制、CO₂ 潴留与肺性脑病、氧疗装置与目标、无创与有创、柏林定义、肺保护性通气',
    items: [
      { id: 'types', name: 'Ⅰ 型与 Ⅱ 型呼衰', short: '分型', group: '呼吸衰竭', cap: 'PaO₂ <60 是 Ⅰ 型；PaCO₂ >50 是 Ⅱ 型', tourMs: 12500, draw: dTypes, html: HTML.types },
      { id: 'vq', name: '低氧的四种机制', short: '机制', group: '呼吸衰竭', cap: '分流吸氧无效；通气不足才潴留 CO₂', tourMs: 12500, draw: dVq, html: HTML.vq },
      { id: 'co2', name: 'CO₂ 潴留与肺性脑病', short: 'CO₂ 潴留', group: '呼吸衰竭', cap: '先兴奋后抑制；忌高浓度吸氧和镇静药', tourMs: 13000, draw: dCo2, html: HTML.co2 },
      { id: 'o2', name: '氧疗装置与目标', short: '氧疗', group: '呼吸支持', cap: '21 + 4 × 流量；慢阻肺目标 88%～92%', tourMs: 12500, draw: dO2, html: HTML.o2, widget: wOx },
      { id: 'vent', name: '无创与有创通气', short: '通气', group: '呼吸支持', cap: '清醒能配合先无创；意识障碍就插管', tourMs: 13000, draw: dVent, html: HTML.vent },
      { id: 'ards', name: 'ARDS 的机制与病程', short: 'ARDS', group: 'ARDS', cap: '肺泡毛细血管膜受损，富含蛋白的水肿液和透明膜', tourMs: 12500, draw: dArds, html: HTML.ards },
      { id: 'berlin', name: '柏林定义与鉴别', short: '诊断', group: 'ARDS', cap: '300、200、100 三条线；和心源性肺水肿分开', tourMs: 13000, draw: dBerlin, html: HTML.berlin },
      { id: 'lpv', name: '肺保护性通气', short: '治疗', group: 'ARDS', cap: '潮气量 4～8 ml/kg，平台压 <30，俯卧位 ≥12 小时', tourMs: 13000, draw: dLpv, html: HTML.lpv }
    ],
    tableName: '数字表',
    table: '<h2>呼衰与 ARDS 要背的数字</h2>' + tb(['项目', '数字'], [['Ⅰ 型', 'PaO₂ <60 mmHg'], ['Ⅱ 型', 'PaCO₂ >50 mmHg'], ['鼻导管 FiO₂', '21 + 4 × 流量'], ['慢阻肺 SpO₂', '88%～92%'], ['其他病人 SpO₂', '94%～98%'], ['ARDS 分度', '300 / 200 / 100'], ['PEEP 前提', '≥5 cmH₂O'], ['潮气量', '4～8 ml/kg 理想体重'], ['平台压', '<30 cmH₂O'], ['俯卧位', '≥12 小时/天'], ['VAP', '机械通气 48 小时后'], ['气囊压', '25～30 cmH₂O']]) + tip('两个 60', 'PaO₂ 60 是呼衰线，也是氧疗指征线'),
    quiz: QUIZ
  });
})();
