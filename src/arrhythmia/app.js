/* 心律失常心电图图解：按人卫《内科学》第 10 版第三篇第三章（p190–227）、第十一章（p328–334）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, M = window.Med, C = K.C;
  var N = M.beat({ r: .95, s: -.18, t: .24, pr: .16 }), PO = M.beat({ r: 0, q: 0, s: 0, t: 0, p: .14, pr: .16 }), V = M.beat({ kind: 'v', p: 0, r: 1.15, s: -.8, qrs: .15, t: -.32, qt: .46 }), NP = M.beat({ p: 0, r: .95, s: -.18, t: .22 });
  function wrap(g, q, ms, x, y, w, h) { }

  /* ---------- 1 读图 ---------- */
  function dRead(g, q) {
    K.title(g, '一份心电图按五步读：率、律、P、PR、QRS', '第 10 版 p190–193');
    var A = S('g', null, g); S('rect', { x: 24, y: 54, width: 300, height: 300, rx: 14, class: 'pc' }, A); var H = M.heart4(A, 190, 214, 1.16, {}), px = 190, py = 214, s = 1.16, P = function (a) { return (px + a[0] * s) + ',' + (py + a[1] * s); };
    var pa = 'M' + P([-52, -38]) + 'L' + P([-14, -4]) + 'L' + P([-6, 12]) + 'L' + P([0, 40]), L1 = 'M' + P([-6, 12]) + 'L' + P([22, 96]) + 'L' + P([56, 60]), L2 = 'M' + P([-6, 12]) + 'L' + P([-12, 74]) + 'L' + P([-48, 40]); [pa, L1, L2].forEach(function (d) { S('path', { d: d, stroke: '#f4d35e', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: .55 }, A); });
    var ND = [[[-52, -38], '窦房结', -34, -8, 60], [[-14, -4], '房室结', 40, -22, 40]]; ND.forEach(function (n) { var c = [px + n[0][0] * s, py + n[0][1] * s]; S('circle', { cx: c[0], cy: c[1], r: 7, fill: '#f4d35e', stroke: '#8a6d00' }, A); }); K.text(A, 60, 130, '窦房结', { size: 13.5, bold: true, color: C.amber, cls: 'halo' }); K.text(A, 214, 200, '房室结', { size: 13.5, bold: true, color: C.amber, cls: 'halo' }); K.text(A, 40, 340, '左、右束支 → 浦肯野纤维', { size: 13, cls: 't-mut' }); var dot = S('circle', { r: 7, fill: '#fff', stroke: C.acc, 'stroke-width': 3 }, A);
    var st = M.strip(g, { x: 340, y: 54, w: 596, h: 210, sec: 1.05, mv: 112, mid: .72, beats: [[.36, N]], sweep: 4200, sw: 3 }); q.show(st.span(.225, .36, 'PR 0.12～0.20 s', { y: 240, color: C.blue, ly: 17 }), 2600); q.show(st.span(.36, .45, 'QRS ≤0.12 s', { y: 100, color: C.red, ly: -7 }), 3200); q.show(st.span(.36, .75, 'QT 间期', { y: 74, color: C.purple, lx: 720, ly: -6 }), 4300); q.show(st.note(.26, .13, 'P 波：心房', { dx: -20, dy: -34, color: C.blue }), 2000); q.show(st.note(.652, .24, 'T 波：心室复极', { dx: 60, dy: -34, color: C.green }), 4000);
    var F = [['① 率', '300 ÷ 大格数', '60～100', C.red], ['② 律', 'RR 齐不齐', '齐', C.orange], ['③ P 波', '有没有，形态一样吗', 'Ⅱ 直立、aVR 倒置', C.amber], ['④ PR', '固定吗，超过 0.20 吗', '0.12～0.20 s', C.blue], ['⑤ QRS', '窄还是宽', '≤0.12 s', C.purple]]; F.forEach(function (f, i) { var x = 24 + i * 184, G = S('g', null, g); S('rect', { x: x, y: 368, width: 176, height: 88, rx: 12, fill: K.mix(f[3], 9), stroke: K.mix(f[3], 55), 'stroke-width': 1.5 }, G); K.text(G, x + 14, 394, f[0], { size: 17, bold: true, color: f[3] }); K.text(G, x + 14, 418, f[1], { size: 14, bold: true }); K.text(G, x + 14, 442, '正常：' + f[2], { size: 13, cls: 't-mut' }); q.show(G, 5000 + i * 650); });
    var rr = K.box(g, 340, 276, 596, 78, '窄 QRS（≤0.12 s）：冲动从房室交界区以上下来\n宽 QRS（>0.12 s）：室性、束支阻滞、预激，先按室速处理', { color: C.acc, size: 16.5 }); q.show(rr, 4600);
    var e = K.text(g, 480, 490, '1 小格 = 0.04 s，1 大格 = 0.2 s；RR 占 3 大格就是 100 次/分，5 大格是 60 次/分', { size: 15, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 8600);
    var TL = [[.0, [-52, -38]], [.225, [-52, -38]], [.3, [-14, -4]], [.355, [-6, 12]], [.375, [0, 40]], [.41, [22, 96]], [.45, [56, 60]], [1.05, [56, 60]]];
    q.tick = function (t) { var tt = t > 4200 ? ((t - 4200) % 2600) / 2600 * 1.05 : t / 4200 * 1.05; st.tick(t); for (var i = 1; i < TL.length; i++) if (tt <= TL[i][0]) break; i = Math.min(i, TL.length - 1); var a = TL[i - 1], b = TL[i], u = Sh.clamp((tt - a[0]) / (b[0] - a[0] || 1), 0, 1); dot.setAttribute('cx', px + (a[1][0] + (b[1][0] - a[1][0]) * u) * s); dot.setAttribute('cy', py + (a[1][1] + (b[1][1] - a[1][1]) * u) * s); dot.setAttribute('opacity', tt > .5 ? 0 : 1); H.set(tt > .4 && tt < .7 ? Math.sin((tt - .4) / .3 * Math.PI) : 0, tt > .4 && tt < .72 ? 0 : 1); };
  }

  /* ---------- 2 期前收缩 ---------- */
  function dEarly(g, q) {
    K.title(g, '早搏三种：看 P′、看宽窄、看代偿', '第 10 版 p198、p203、p208');
    var AP = M.beat({ r: .95, s: -.18, t: .22, pr: .15, p: -.02, pw: .02 }), PP = function (t) { return NP(t) + M.gs(t, -.11, .012, .13) - M.gs(t, -.085, .012, .1); }, JP = function (t) { return NP(t) - M.gs(t, .13, .015, .13); };
    var R = [['房性期前收缩', C.blue, [[.4, N], [1.2, N], [1.78, PP], [2.72, N], [3.52, N], [4.32, N]], 1.78, .15, 'P′ 提前、形态不同'], ['交界性期前收缩', C.green, [[.4, N], [1.2, N], [1.75, JP], [2.8, N], [3.6, N], [4.4, N]], 1.75, .15, '窄 QRS，P′ 逆行'], ['室性期前收缩', C.red, [[.4, N], [1.2, N], [1.72, V], [2.8, N], [3.6, N], [4.4, N]], 1.72, .3, '宽大畸形，前面没有 P']], ss = [];
    R.forEach(function (r, i) { var y = 56 + i * 96, s = M.strip(g, { x: 24, y: y, w: 590, h: 88, sec: 4.8, mv: 38, mid: .66, beats: r[2], lead: r[0], sweep: 2200 }); s.band(r[3] - .16, r[3] + r[4] + .22, r[1], .2); ss.push(s); var c = K.card(g, 626, y, 310, 88, r[5], ['P′R ≥0.12 s；多为不完全性代偿间歇', 'P′ 可在 QRS 前、中、后；多为完全性代偿', 'QRS >0.12 s，T 波与主波反向；完全性代偿'][i], { color: r[1], size: 14, tsize: 16 }); q.show(c.g, 1200 + i * 1500); });
    q.show(ss[2].span(1.2, 2.8, '= 两个正常周期：完全性代偿间歇', { y: 336, color: C.red, ly: -5, size: 12 }), 5200);
    var a = K.card(g, 24, 356, 298, 0, '没有器质性心脏病', ['无症状：不用治', '症状重：先去诱因，再用 β 受体拮抗剂'], { color: C.green, size: 14.5, tsize: 16, gap: 5 }), b = K.card(g, 330, 356, 298, 0, '有器质性心脏病', ['先治心脏病本身', '要用药选 β 受体拮抗剂、胺碘酮'], { color: C.amber, size: 14.5, tsize: 16, gap: 5 }), c = K.card(g, 636, 356, 300, 0, '急性心肌缺血 + 室早', ['首选再灌注，纠正低钾、低镁', '不预防性用药；避免 Ⅰa、Ⅰc 类'], { color: C.red, size: 14.5, tsize: 16, gap: 5 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 6200 + i * 800); });
    var e = K.card(g, 24, a.bottom + 10, 912, 0, null, '二联律：一个正常跟一个室早。三联律：两个正常跟一个。连续 3 个或以上就叫室性心动过速。室早落在前一个 T 波上（R-on-T）容易诱发室速、室颤', { color: C.purple, size: 14.5 }); q.show(e.g, 8700);
    q.tick = function (t) { ss.forEach(function (s, i) { s.tick(t - 300 - i * 1500); }); };
  }

  /* ---------- 3 房颤房扑 ---------- */
  function dAf(g, q) {
    K.title(g, '房颤“绝对不齐”，房扑“锯齿整齐”', '第 10 版 p200–201');
    var bt = [.3, .78, 1.42, 1.8, 2.5, 2.92, 3.3, 4.02, 4.46, 5.2, 5.62].map(function (t) { return [t, NP]; }), s1 = M.strip(g, { x: 24, y: 56, w: 912, h: 96, sec: 6, mv: 42, mid: .66, beats: bt, base: M.fwave(.05, 5), lead: '心房颤动（Ⅱ 导联）', sweep: 4200 }), f2 = [], k; for (k = 0; k < 9; k++) f2.push([.38 + k * .8, NP]); var s2 = M.strip(g, { x: 24, y: 160, w: 912, h: 96, sec: 6, mv: 42, mid: .62, beats: f2, base: M.flutter(.26, 5), lead: '心房扑动 4:1 下传', sweep: 4200 }); q.show(s2.g, 2600);
    q.show(s1.note(1.1, .03, 'f 波 350～600 次/分，P 波消失', { dx: 6, dy: 26, color: C.red }), 1500); q.show(s2.note(3.05, .1, 'F 波：锯齿状，250～350 次/分', { dx: 10, dy: -32, color: C.blue }), 4600);
    var a = K.card(g, 24, 268, 298, 0, '房颤听诊三特征', ['心律绝对不齐', '第一心音强弱不等', '脉搏短绌：脉率小于心率'], { color: C.red, size: 15, tsize: 16.5, gap: 7 }), b = K.card(g, 330, 268, 298, 0, '房颤分四类', ['阵发性：≤7 天，能自行终止', '持续性：>7 天', '持久性：≥1 年，仍想转复', '永久性：>1 年，不再转复'], { color: C.purple, size: 14.5, tsize: 16.5, gap: 5 }), c = K.card(g, 636, 268, 300, 0, '常见背景', ['冠心病、高血压、瓣膜病（二尖瓣狭窄）', '甲亢：年轻人房颤先查甲功', '心肌病、肺心病、大量饮酒'], { color: C.amber, size: 14.5, tsize: 16.5, gap: 5 }); K.equalize([a, b, c]); [a, b, c].forEach(function (x, i) { q.show(x.g, 5200 + i * 900); });
    var y = a.bottom + 10, d = K.card(g, 24, y, 450, 0, '房颤最怕什么', ['左心耳血栓脱落 → 脑栓塞，风险高 5～7 倍', '心房不收缩，心排血量减少 25% 以上'], { color: C.red, size: 14.5, gap: 5 }), e = K.card(g, 484, y, 452, 0, '房颤病人心律突然变齐了', ['恢复窦律、变成房扑或房速', '慢而齐（30～60）：想三度房室阻滞，警惕洋地黄中毒'], { color: C.blue, size: 14.5, gap: 5 }); K.equalize([d, e]); q.show(d.g, 8000); q.show(e.g, 9000);
    q.tick = function (t) { s1.tick(t - 300); s2.tick(t - 2700); };
  }

  /* ---------- 4 抗凝与复律 ---------- */
  function dAnti(g, q) {
    K.title(g, '房颤先想抗凝：两张表，一条 48 小时线', '第 10 版 p202–203');
    var L = [['C', '心力衰竭', 1], ['H', '高血压', 1], ['A₂', '年龄 ≥75 岁', 2], ['D', '糖尿病', 1], ['S₂', '脑卒中、TIA、栓塞史', 2], ['V', '血管疾病（心梗、外周动脉病）', 1], ['A', '年龄 65～74 岁', 1], ['Sc', '女性', 1]]; K.text(g, 24, 74, 'CHA₂DS₂-VASc：只用于非瓣膜性房颤', { size: 15.5, bold: true, color: C.red });
    L.forEach(function (l, i) { var y = 84 + i * 32, G = S('g', null, g), c = l[2] === 2 ? C.red : C.blue; S('rect', { x: 24, y: y, width: 336, height: 28, rx: 8, fill: K.mix(c, l[2] === 2 ? 14 : 7), stroke: K.mix(c, 45) }, G); K.text(G, 38, y + 20, l[0], { size: 15.5, bold: true, color: c }); K.text(G, 76, y + 19, l[1], { size: 14 }); K.text(G, 346, y + 20, '' + l[2], { size: 16, bold: true, anchor: 'end', color: c }); q.show(G, 200 + i * 280); });
    var a = K.card(g, 372, 56, 272, 0, '多少分要抗凝', ['男 ≥2 分，女 ≥3 分：应当抗凝', '男 1 分，女 2 分：可考虑', '男 0 分，女 1 分：不用'], { color: C.red, size: 14.5, tsize: 16, gap: 7 }), b = K.card(g, 372, a.bottom + 10, 272, 0, 'HAS-BLED ≥3 分', ['出血风险高，但不是抗凝的禁忌', '去纠正能改的：血压、INR 波动、合用药、饮酒'], { color: C.amber, size: 14, tsize: 16, gap: 5 }); q.show(a.g, 2800); q.show(b.g, 4000);
    var c = K.card(g, 656, 56, 280, 0, '瓣膜性：直接华法林', ['中重度二尖瓣狭窄、机械瓣', '不用打分，INR 2.0～3.0', '不能用新型口服抗凝药'], { color: C.purple, size: 14.5, tsize: 16, gap: 7 }), d = K.card(g, 656, c.bottom + 10, 280, 0, '非瓣膜性：首选新型药', ['达比加群、利伐沙班、阿哌沙班', '不用常规监测凝血', '逆转：依达赛珠单抗对达比加群'], { color: C.green, size: 14, tsize: 16, gap: 5 }); q.show(c.g, 3400); q.show(d.g, 4600);
    // 复律时间轴
    var Y = 408, G2 = S('g', null, g); K.text(G2, 24, 372, '复律前后：前 3 后 4', { size: 16, bold: true, color: C.acc }); S('path', { d: 'M40,' + (Y + 22) + 'H920', stroke: 'var(--mut)', 'stroke-width': 1.6 }, G2); q.show(G2, 5600); var B = [[150, 240, '抗凝 3 周', C.blue, 6200], [430, 330, '继续抗凝至少 4 周', C.blue, 7800]], bs = B.map(function (x) { var r = S('rect', { x: x[0], y: Y - 14, width: 0, height: 34, rx: 8, fill: K.mix(x[3], 45), stroke: x[3] }, g), t = K.text(g, x[0] + x[1] / 2, Y + 9, x[2], { size: 15, bold: true, anchor: 'middle' }); q.show(t, x[4] + 600); return [r, x[1], x[4]]; });
    var bolt = S('path', { d: 'M414,' + (Y - 28) + 'l-14,30h12l-8,28l24,-36h-13l9,-22Z', fill: C.red, stroke: 'var(--pan)' }, g); q.show(bolt, 7200); var tx = S('g', null, g); K.text(tx, 96, Y - 1, '>48 h', { size: 15, bold: true, anchor: 'middle', color: C.red }); K.text(tx, 96, Y + 16, '或时间不明', { size: 12, anchor: 'middle' }); K.text(tx, 412, Y + 46, '复律', { size: 14, bold: true, anchor: 'middle', color: C.red }); q.show(tx, 5900);
    var e = K.card(g, 24, 466, 912, 0, null, '来不及等 3 周：经食管超声排除左心房血栓后可以复律。血流动力学不稳定：立即同步电复律，同时用肝素', { color: C.acc, size: 15 }); q.show(e.g, 9000);
    q.tick = function (t) { bs.forEach(function (b2) { b2[0].setAttribute('width', (b2[1] * Sh.ease((t - b2[2]) / 800)).toFixed(1)); }); };
  }
  var wCha = M.calc({
    title: 'CHA₂DS₂-VASc 评分与抗凝', note: '第 10 版 p202 表 3-3-2；血管疾病指既往心梗、外周动脉疾病、主动脉斑块',
    fields: [{ k: 'age', label: '年龄', t: 'num', v: 71, min: 18, max: 110, step: 1, unit: '岁' }, { k: 'sex', label: '性别', t: 'sel', v: 'm', o: [['m', '男'], ['f', '女']] }, { k: 'c', label: '心衰或左室功能障碍', t: 'chk', v: false }, { k: 'h', label: '高血压', t: 'chk', v: true }, { k: 'd', label: '糖尿病', t: 'chk', v: false }, { k: 's', label: '脑卒中、TIA 或血栓栓塞史', t: 'chk', v: false }, { k: 'v', label: '血管疾病', t: 'chk', v: false }, { k: 'mv', label: '中重度二尖瓣狭窄或机械瓣', t: 'chk', v: false }],
    run: function (v) { if (v.mv) return '<b>瓣膜性房颤</b>：不用评分，直接<b>华法林</b>，INR 2.0～3.0'; if (!(v.age > 0)) return '请填年龄'; var n = (v.c ? 1 : 0) + (v.h ? 1 : 0) + (v.age >= 75 ? 2 : v.age >= 65 ? 1 : 0) + (v.d ? 1 : 0) + (v.s ? 2 : 0) + (v.v ? 1 : 0) + (v.sex === 'f' ? 1 : 0), k = n - (v.sex === 'f' ? 1 : 0); return '<b>' + n + ' 分</b>：' + (k >= 2 ? '<b>应当抗凝</b>，首选新型口服抗凝药' : k === 1 ? '权衡获益与出血风险，<b>可考虑抗凝</b>' : '通常<b>不需要抗凝</b>'); }
  });

  /* ---------- 5 节律与室率 ---------- */
  function dRate(g, q) {
    K.title(g, '房颤第二步：想转复，还是只控制心室率', '第 10 版 p203');
    var top = K.box(g, 300, 54, 360, 44, '血压稳吗？有没有急性心衰、心绞痛？', { color: C.red, size: 16 }); q.show(top, 100); var no = K.box(g, 716, 54, 220, 44, '不稳：立即同步电复律', { color: C.red, size: 15.5, solid: true }); q.show(K.arrow(g, 664, 76, 712, 76, { w: 2.6, color: C.red }), 700); q.show(no, 900);
    q.show(K.arrow(g, 420, 100, 250, 124, { w: 2.2, label: '稳', lx: -14 }), 1500); q.show(K.arrow(g, 540, 100, 710, 124, { w: 2.2 }), 1500);
    var A = S('g', null, g); S('rect', { x: 24, y: 128, width: 450, height: 240, rx: 14, fill: K.mix(C.blue, 7), stroke: K.mix(C.blue, 50), 'stroke-width': 1.5 }, A); K.text(A, 42, 156, '节律控制：转成窦律并维持', { size: 17, bold: true, color: C.blue }); [['无器质性心脏病', '普罗帕酮、伊布利特'], ['严重器质性心脏病、心衰', '胺碘酮'], ['有症状的阵发性房颤', '导管消融（首选）'], ['药物无效或不耐受', '导管消融；LVEF 下降者也推荐']].forEach(function (r, i) { var y = 178 + i * 46; S('rect', { x: 40, y: y, width: 418, height: 38, rx: 9, fill: 'var(--pan)', stroke: 'var(--line)' }, A); K.text(A, 52, y + 24, r[0], { size: 14.5 }); K.text(A, 446, y + 24, r[1], { size: 14.5, bold: true, anchor: 'end', color: C.blue }); }); q.show(A, 1900);
    var B = S('g', null, g); S('rect', { x: 484, y: 128, width: 452, height: 240, rx: 14, fill: K.mix(C.green, 7), stroke: K.mix(C.green, 50), 'stroke-width': 1.5 }, B); K.text(B, 502, 156, '心室率控制：不求转复，只求别太快', { size: 17, bold: true, color: C.green }); [['LVEF 正常', 'β 受体拮抗剂、维拉帕米、地尔硫䓬'], ['HFrEF', '首选 β 受体拮抗剂；加洋地黄、胺碘酮'], ['目标（无症状、LVEF 正常）', '静息 <110 次/分'], ['目标（有症状、心动过速性心肌病）', '静息 <80，活动 <110']].forEach(function (r, i) { var y = 178 + i * 46; S('rect', { x: 500, y: y, width: 420, height: 38, rx: 9, fill: 'var(--pan)', stroke: 'var(--line)' }, B); K.text(B, 512, y + 24, r[0], { size: i === 3 ? 13 : 14 }); K.text(B, 908, y + 24, r[1], { size: i < 2 ? 13.5 : 15, bold: true, anchor: 'end', color: C.green }); }); q.show(B, 3600);
    var bt = [.2, .5, .92, 1.2, 1.66, 1.98, 2.28].map(function (t) { return [t, NP]; }), b2 = [.5, 1.32, 1.98, 2.9, 3.62].map(function (t) { return [t, NP]; }); var s1 = M.strip(g, { x: 24, y: 380, w: 296, h: 82, sec: 2.6, mv: 36, mid: .68, beats: bt, base: M.fwave(.05, 5), lead: '治疗前：室率 160', sweep: 1800 }), s2 = M.strip(g, { x: 332, y: 380, w: 296, h: 82, sec: 4, mv: 36, mid: .68, beats: b2, base: M.fwave(.04, 9), lead: '室率控制：76，仍不齐', sweep: 1800 }), s3 = M.strip(g, { x: 640, y: 380, w: 296, h: 82, sec: 4, mv: 36, mid: .68, beats: M.reg(N, .84, 4, .4), lead: '节律控制：恢复窦律', sweep: 1800 }); q.show(s1.g, 5200); q.show(s2.g, 6200); q.show(s3.g, 7200);
    var e = K.card(g, 24, 474, 912, 0, null, '不管走哪条路，抗凝都按 CHA₂DS₂-VASc 决定。药物控制不住：消融房室结 + 永久起搏器', { color: C.acc, size: 15 }); q.show(e.g, 8600);
    q.tick = function (t) { s1.tick(t - 5200); s2.tick(t - 6200); s3.tick(t - 7200); };
  }

  /* ---------- 6 室上速 ---------- */
  function dSvt(g, q) {
    K.title(g, '阵发性室上速：突发突止、又快又齐、QRS 窄', '第 10 版 p204–206');
    var bt = [[.3, N], [1.0, N], [1.52, function (t) { return NP(t) + M.gs(t, -.2, .013, .13) - M.gs(t, -.175, .012, .09); }]], RP = function (t) { return NP(t) - M.gs(t, .115, .012, .14); }, k; for (k = 0; k < 11; k++) bt.push([1.9 + k * .345, RP]); bt.push([6.35, N], [7.1, N]); var s = M.strip(g, { x: 24, y: 56, w: 912, h: 104, sec: 7.4, mv: 44, mid: .68, beats: bt, lead: 'Ⅱ 导联', sweep: 5200 }); q.show(s.note(1.42, .1, '房早触发', { dx: -6, dy: -34, color: C.blue }), 1300); q.show(s.span(1.9, 5.35, '150～200 次/分，RR 绝对规则', { y: 148, color: C.red, ly: -6 }), 4200); q.show(s.note(5.9, 0, '突然停止', { dx: 0, dy: -30, color: C.green }), 4700);
    // 折返环
    var A = S('g', null, g); S('rect', { x: 24, y: 170, width: 300, height: 212, rx: 14, class: 'pc' }, A); K.text(A, 174, 194, '房室结里有两条路，兜圈子', { size: 14.5, bold: true, anchor: 'middle' }); S('path', { d: 'M174,204V222M174,346V372', stroke: '#f4d35e', 'stroke-width': 7, 'stroke-linecap': 'round' }, A); var lp = S('path', { d: 'M174,222C104,232 104,336 174,346C244,336 244,232 174,222Z', fill: 'none', stroke: '#f4d35e', 'stroke-width': 7, opacity: .75 }, A); K.text(A, 104, 284, '慢径', { size: 14, bold: true, anchor: 'middle', color: C.blue, cls: 'halo' }); K.text(A, 104, 302, '前传', { size: 12.5, anchor: 'middle', cls: 'halo' }); K.text(A, 246, 284, '快径', { size: 14, bold: true, anchor: 'middle', color: C.red, cls: 'halo' }); K.text(A, 246, 302, '逆传', { size: 12.5, anchor: 'middle', cls: 'halo' }); var ln = lp.getTotalLength ? lp.getTotalLength() : 400, dt = S('circle', { r: 7.5, fill: C.acc, stroke: '#fff', 'stroke-width': 2 }, A); q.show(A, 1000);
    var W = [['① 刺激迷走神经', 'Valsalva 动作、单侧颈动脉窦按摩、冰水浸脸', C.green], ['② 腺苷（首选药）', '起效快，半衰期 <6 秒；哮喘病人慎用', C.blue], ['③ 换药', '维拉帕米、地尔硫䓬、β 受体拮抗剂、胺碘酮', C.amber], ['④ 同步电复律', '低血压、心绞痛、心衰，或药物无效', C.red]]; W.forEach(function (w, i) { var y = 170 + i * 54, b = S('g', null, g); S('rect', { x: 336, y: y, width: 600, height: 47, rx: 11, fill: K.mix(w[2], 9), stroke: K.mix(w[2], 55), 'stroke-width': 1.4 }, b); K.text(b, 352, y + 30, w[0], { size: 16.5, bold: true, color: w[2] }); K.text(b, 524, y + 30, w[1], { size: 14.5 }); q.show(b, 5200 + i * 700); });
    var a = K.card(g, 24, 394, 298, 0, '根治', '导管消融，首选', { color: C.green, size: 15, tsize: 16 }), b = K.card(g, 330, 394, 298, 0, '合并心衰或低血压', '不能用维拉帕米、地尔硫䓬', { color: C.red, size: 15, tsize: 16 }), c = K.card(g, 636, 394, 300, 0, '怎么认', '第一心音强度恒定、心律绝对规则', { color: C.purple, size: 15, tsize: 16 }); K.equalize([a, b, c]); [a, b, c].forEach(function (x, i) { q.show(x.g, 8000 + i * 500); });
    var e = K.text(g, 480, a.bottom + 28, '典型病例：年轻女性，突然心慌，“啪”一下开始、“啪”一下停', { size: 15.5, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 9600);
    q.tick = function (t) { s.tick(t - 300); var p = lp.getPointAtLength(ln * (((t / 1300) % 1))); dt.setAttribute('cx', p.x.toFixed(1)); dt.setAttribute('cy', p.y.toFixed(1)); };
  }

  /* ---------- 7 预激 ---------- */
  function dWpw(g, q) {
    K.title(g, '预激 + 房颤：凡是压房室结的药都不能用', '第 10 版 p206–208');
    var D = M.beat({ kind: 'delta', r: .95, s: -.12, t: -.12, pr: .1, qrs: .13, qt: .4 }), s1 = M.strip(g, { x: 24, y: 56, w: 420, h: 118, sec: 2.6, mv: 58, mid: .68, beats: M.reg(D, .82, 2.6, .45), lead: '窦律时的预激', sweep: 2600 }); q.show(s1.span(1.21, 1.29, 'PR <0.12 s', { y: 160, color: C.blue, ly: -6 }), 2200); q.show(s1.note(1.29, .3, 'δ 波', { dx: -40, dy: -24, color: C.red }), 2700);
    var DW = function (a, w) { return function (t) { var u = t / w; return u > 0 && u < 1 ? a * Math.pow(Math.sin(Math.PI * Math.pow(u, .7)), 1.2) : (t > w && t < w + .16 ? -.28 * a * Math.sin(Math.PI * (t - w) / .16) : 0); }; }, tt = [.2, .44, .66, 1.02, 1.24, 1.5, 1.72, 2.1, 2.32, 2.54, 2.9, 3.12, 3.36, 3.7, 3.94, 4.18], bt = tt.map(function (x, i) { return [x, i % 5 === 3 ? NP : DW(.75 + (i % 3) * .22, .13 + (i % 4) * .012)]; }), s2 = M.strip(g, { x: 456, y: 56, w: 480, h: 118, sec: 4.4, mv: 52, mid: .7, beats: bt, base: M.fwave(.03, 3), lead: '预激合并房颤：又快、又宽、又不齐', sweep: 3000, color: C.red }); q.show(s2.g, 3400);
    // 示意
    var A = S('g', null, g); S('rect', { x: 24, y: 186, width: 300, height: 238, rx: 14, class: 'pc' }, A); var H = M.heart4(A, 170, 296, .94, {}); S('path', { d: 'M216,272C232,284 232,300 220,316', stroke: C.red, 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round' }, A); K.text(A, 226, 262, 'Kent 束', { size: 13.5, bold: true, color: C.red, cls: 'halo' }); S('path', { d: 'M157,290L162,322', stroke: '#f4d35e', 'stroke-width': 8, 'stroke-linecap': 'round' }, A); K.text(A, 60, 294, '房室结', { size: 13.5, bold: true, color: C.amber, cls: 'halo' }); var X = S('path', { d: 'M148,294l24,24M172,294l-24,24', stroke: C.acc, 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0 }, A); q.at(5600, function () { X.setAttribute('opacity', 1); }); K.text(A, 174, 412, '房室结被压住 → 全走旁路 → 室颤', { size: 13.5, bold: true, anchor: 'middle', color: C.red }); var ds = []; for (var i = 0; i < 5; i++) ds.push(S('circle', { r: 4.5, fill: '#fff', stroke: C.red, 'stroke-width': 2, opacity: 0 }, A)); q.show(A, 1000);
    var bn = S('g', null, g); S('rect', { x: 336, y: 186, width: 292, height: 238, rx: 14, fill: K.mix(C.red, 10), stroke: C.red, 'stroke-width': 2.4 }, bn); K.text(bn, 482, 214, '预激合并房颤：不能用', { size: 17, bold: true, anchor: 'middle', color: C.red }); ['洋地黄类', '维拉帕米、地尔硫䓬', 'β 受体拮抗剂', '胺碘酮（第 10 版新列入）'].forEach(function (s, i2) { var y = 232 + i2 * 46; S('circle', { cx: 366, cy: y + 18, r: 13, fill: 'none', stroke: C.red, 'stroke-width': 3 }, bn); S('path', { d: 'M357,' + (y + 9) + 'l18,18', stroke: C.red, 'stroke-width': 3 }, bn); K.text(bn, 392, y + 24, s, { size: 16.5, bold: true }); }); q.show(bn, 6000);
    var gd = S('g', null, g); S('rect', { x: 640, y: 186, width: 296, height: 238, rx: 14, fill: K.mix(C.green, 10), stroke: C.green, 'stroke-width': 2 }, gd); K.text(gd, 788, 214, '该用什么', { size: 17, bold: true, anchor: 'middle', color: C.green }); [['首选', '同步电复律'], ['稳定时', '伊布利特、普罗帕酮'], ['根治', '导管消融旁路']].forEach(function (r, i3) { var y = 230 + i3 * 62; S('rect', { x: 656, y: y, width: 264, height: 52, rx: 10, fill: 'var(--pan)', stroke: 'var(--line)' }, gd); K.text(gd, 670, y + 32, r[0], { size: 14.5, bold: true, color: C.green }); K.text(gd, 728, y + 32, r[1], { size: 16, bold: true }); }); q.show(gd, 7400);
    var a = K.card(g, 24, 436, 450, 0, '没有房颤时：顺向型折返（占 90% 以上）', '从房室结下、旁路上，QRS 窄，处理和室上速一样', { color: C.blue, size: 14.5 }), b = K.card(g, 484, 436, 452, 0, 'A 型和 B 型', 'V₁ 主波向上是 A 型，向下是 B 型', { color: C.purple, size: 14.5 }); K.equalize([a, b]); q.show(a.g, 8400); q.show(b.g, 9200);
    q.tick = function (t) { s1.tick(t - 200); s2.tick(t - 3500); var bad = t > 5600; H.beat(t, bad ? 260 : 820); ds.forEach(function (d, i4) { var u = ((t / (bad ? 420 : 1200)) + i4 / 5) % 1; d.setAttribute('opacity', bad ? 1 - u * .3 : (i4 < 2 ? 1 - u * .5 : 0)); d.setAttribute('cx', (214 + Math.sin(u * 3.1) * 14).toFixed(1)); d.setAttribute('cy', (262 + u * 74).toFixed(1)); }); };
  }

  /* ---------- 8 室速 ---------- */
  function dVt(g, q) {
    K.title(g, '宽 QRS 心动过速先当室速：找夺获、融合、分离', '第 10 版 p209–211');
    var VV = M.beat({ kind: 'v', p: 0, r: 1.05, s: -.75, qrs: .15, t: -.2, qt: .36 }), FU = function (t) { return NP(t) * .55 + VV(t) * .5; }, bt = [], P = [], k, x = .25; for (k = 0; k < 16; k++) { var f = k === 6 ? N : k === 10 ? FU : VV; bt.push([k === 6 ? x - .06 : x, f]); x += .375; } for (k = 0; k < 8; k++) if (k !== 2) P.push([.42 + k * .79, PO]); var s = M.strip(g, { x: 24, y: 56, w: 912, h: 118, sec: 6, mv: 40, mid: .58, beats: bt.concat(P), lead: '室性心动过速', sweep: 4600 }); s.band(2.3, 2.66, C.green, .28); s.band(3.9, 4.25, C.amber, .28); q.show(s.note(2.49, 1, '心室夺获：窄', { dx: 0, dy: -4, color: C.green, size: 13 }), 2800); q.show(s.note(4.07, .8, '室性融合波', { dx: 0, dy: -10, color: C.amber, size: 13 }), 4000);
    var gr = K.grid(g, { x: 24, y: 184, cols: [252, 198], rh: 28, hh: 30, size: 13.5, head: ['支持室速', '支持室上速伴差传'], center0: true, hcolor: function (i) { return [C.red, C.blue][i]; }, rows: [['心室夺获、室性融合波', '房早诱发'], ['房室分离', 'P 与 QRS 1:1'], ['全胸导联 QRS 同向', '按压颈动脉窦能停'], ['QRS >0.14 s，有器质性心脏病', '无器质性心脏病']] }); q.show(gr.g, 4800);
    var a = K.card(g, 486, 184, 450, 0, '处理：先看血压', ['低血压、休克、心绞痛、心衰、脑灌注不足 → 立即同步电复律', '稳定 → 静脉胺碘酮、利多卡因、普鲁卡因胺', '洋地黄中毒引起的 → 不宜电复律，用药', '持续 >30 秒叫持续性室速，一律要处理'], { color: C.red, size: 14, tsize: 16, gap: 4 }); q.show(a.g, 5600);
    var LQ = M.beat({ r: .8, s: -.12, t: .36, tw: 1.6, pr: .16, qt: .62 }), tdp = function (t) { if (t < 2.05 || t > 5.75) return 0; var u = t - 2.05; return .95 * Math.sin(u * 6.283 * 3.9) * (.28 + .8 * Math.abs(Math.sin(u * 6.283 * .27))) * Math.min(1, u * 4); }, s2 = M.strip(g, { x: 24, y: 340, w: 590, h: 104, sec: 6.4, mv: 40, mid: .52, beats: [[.35, LQ], [1.4, LQ], [6.1, LQ]], base: tdp, lead: '尖端扭转型室速（TdP）', sweep: 3200, color: C.purple }); q.show(s2.g, 6600); q.show(s2.span(1.4, 2.02, 'QT 长', { y: 432, color: C.purple, ly: -5 }), 8000);
    var b = K.card(g, 626, 340, 310, 104, 'TdP：首选静脉硫酸镁', ['诱因：低钾、低镁、Ⅰa/Ⅲ 类药、心动过缓', '不能再用 Ⅰa、Ⅲ 类药（包括胺碘酮）'], { color: C.purple, size: 13.5, tsize: 16, gap: 4 }); q.show(b.g, 7400);
    var c = K.card(g, 24, 454, 912, 0, null, '急性心梗再灌注后出现的加速性室性自主心律（60～110 次/分）多为再灌注标志，一般不用处理', { color: C.acc, size: 15 }); q.show(c.g, 9000);
    q.tick = function (t) { s.tick(t - 200); s2.tick(t - 6700); };
  }

  /* ---------- 9 心搏骤停 ---------- */
  function dArrest(g, q) {
    K.title(g, '心搏骤停：能除颤的两种，不能除颤的两种', '第 10 版 p328–333');
    var fl = function (t) { return .02 * Math.sin(t * 3); }, SL = M.beat({ kind: 'v', p: 0, r: .6, s: -.35, qrs: .18, t: -.15, qt: .5 }), Q = [['心室颤动', '要除颤', C.red, { base: M.vf(.22, 11) }], ['无脉性室速', '要除颤', C.red, { beats: M.reg(M.beat({ kind: 'v', p: 0, r: 1, s: -.8, qrs: .15, t: -.2, qt: .32 }), .33, 3, .2) }], ['心脏停搏', '不除颤', C.blue, { base: fl }], ['无脉性电活动', '不除颤', C.blue, { beats: M.reg(SL, 1.15, 3, .4) }]], ss = [];
    Q.forEach(function (c, i) { var x = 24 + (i % 2) * 262, y = 54 + (i >> 1) * 98, s = M.strip(g, Object.assign({ x: x, y: y, w: 254, h: 90, sec: 3, mv: 34, mid: .56, lead: c[0], sweep: 1800, color: c[2] }, c[3])); ss.push(s); K.pill(s.g, x + 246, y + 82, c[1], { color: c[2], anchor: 'end', size: 12.5, solid: true }); q.show(s.g, 200 + i * 800); });
    // 按压
    var A = S('g', null, g); S('rect', { x: 552, y: 54, width: 384, height: 188, rx: 14, class: 'pc' }, A); S('path', { d: 'M572,212H916', stroke: 'var(--mut)', 'stroke-width': 5, 'stroke-linecap': 'round' }, A); window.Atlas.supineLeg(A, 748, 196, 166, { t: .66 }); window.Atlas.supineBody(A, 748, 196, 96); S('rect', { x: 553, y: 55, width: 382, height: 186 }, S('clipPath', { id: 'cprC' }, A)); var hn = S('g', null, S('g', { 'clip-path': 'url(#cprC)' }, A)), CA = window.Atlas;
    CA.limbOf(hn, [16, 14, 12], { r: 2.6, d: 'M653,60 L662,112 L672,160' }); CA.limbOf(hn, [16, 14, 12], { r: 2.6, d: 'M697,60 L689,112 L680,160' }); CA.limbOf(hn, [22, 19], { fill: '#dfe6ec', r: 3, d: 'M652,56 L659,94' }); CA.limbOf(hn, [22, 19], { fill: '#dfe6ec', r: 3, d: 'M698,56 L692,94' });
    var HK = CA.flesh(hn, 2.6); S('path', { d: 'M658,160 C662,151 689,151 694,159 C699,166 697,175 688,177 C680,179 668,179 662,177 C654,175 654,167 658,160 Z' }, HK); CA.soft(hn, 'M664,164 C672,161 682,161 690,165 M662,170 C671,167 683,167 692,170', '#5a2a1c', 1.1, .55, .3);
    K.text(A, 712, 84, '按压 100～120 次/分', { size: 16, bold: true, color: C.red }); K.text(A, 712, 108, '深度至少 5 cm，让胸廓回弹', { size: 14 }); K.text(A, 712, 130, '按压 : 通气 = 30 : 2', { size: 15, bold: true, color: C.blue }); K.text(A, 712, 152, '中断不超过 10 秒', { size: 14 }); K.text(A, 744, 234, '胸骨下半部，双乳头连线中点', { size: 12.5, anchor: 'middle', cls: 't-mut' }); q.show(A, 2600);
    var ST = [['识别', '无反应、无呼吸、无脉搏（5～10 秒）', C.mut], ['呼救 + 取除颤仪', '启动急救系统', C.amber], ['C-A-B', '先按压，再开气道、人工呼吸', C.red], ['尽早除颤', '每晚 1 分钟，成功率降 7%～10%', C.orange], ['肾上腺素 1 mg', '每 3～5 分钟一次', C.purple]]; ST.forEach(function (s, i) { var x = 24 + i * 185, b = K.box(g, x, 256, 170, 66, s[0] + '\n' + s[1], { color: s[2], size: 15.5, sub: true, ssize: 12.5 }); q.show(b, 4200 + i * 700); if (i) q.show(K.arrow(g, x - 14, 289, x - 2, 289, { w: 2.4 }), 4100 + i * 700); });
    var a = K.card(g, 24, 336, 298, 0, '室颤、无脉室速', ['双相波 120～200 J，单相波 360 J', '电一次就接着按 2 分钟，再看心律', '两次电击 + 肾上腺素无效：胺碘酮'], { color: C.red, size: 14, tsize: 16, gap: 5 }), b = K.card(g, 330, 336, 298, 0, '停搏、无脉电活动', ['持续按压 + 尽早肾上腺素', '电击没有用', '找可逆病因：5H5T'], { color: C.blue, size: 14, tsize: 16, gap: 5 }), c = K.card(g, 636, 336, 300, 0, '5H 5T', ['5H：低血容量、缺氧、酸中毒、低钾、高钾', '5T：张力性气胸、心脏压塞、中毒、肺栓塞、冠脉血栓'], { color: C.amber, size: 14, tsize: 16, gap: 5 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 7800 + i * 700); });
    var e = K.card(g, 24, a.bottom + 10, 912, 0, null, '脑复苏是最后成功的关键：昏迷者体温控制在 32～36℃，至少 24 小时；收缩压 ≥90 mmHg，平均动脉压 ≥65 mmHg', { color: C.acc, size: 14.5 }); q.show(e.g, 9900);
    q.tick = function (t) { ss.forEach(function (s, i) { s.tick(t - 300 - i * 800); }); var u = (t % 545) / 545; hn.setAttribute('transform', 'translate(0,' + (u < .5 ? Math.sin(u * 2 * Math.PI) * 9 : 0).toFixed(1) + ')'); };
  }

  /* ---------- 10 阻滞 ---------- */
  function dAvb(g, q) {
    K.title(g, '房室阻滞四级：盯住 PR，再数脱落', '第 10 版 p214–216、p197');
    var pb = function (pr) { return M.beat({ r: .92, s: -.16, t: .2, pr: pr }); }, i, b1 = [], b2 = [], b3 = [], b4 = []; for (i = 0; i < 7; i++) b1.push([.25 + i * .86 + .3, pb(.3)]);
    var pat = [.17, .26, .36, null, .17, .26, .36, null]; pat.forEach(function (p, k) { var t0 = .2 + k * .74; b2.push(p ? [t0 + p, pb(p)] : [t0 + .16, PO]); }); [0, 0, 1, 0, 0, 1, 0, 0].forEach(function (d, k) { var t0 = .2 + k * .76; b3.push(d ? [t0 + .16, PO] : [t0 + .18, pb(.18)]); }); for (i = 0; i < 9; i++) b4.push([.3 + i * .7, PO]); var W3 = M.beat({ kind: 'lbbb', p: 0, qrs: .14, t: -.25, qt: .46 }); for (i = 0; i < 4; i++) b4.push([.62 + i * 1.72, W3]);
    var R = [['一度', b1, 'PR >0.20 s，每个 P 都下传', '不用治疗', C.green], ['二度 Ⅰ 型（文氏）', b2, 'PR 逐渐延长，直到脱落一个 QRS', '多在房室结；一般不用治', C.blue], ['二度 Ⅱ 型', b3, 'PR 固定，突然脱落', '多在希氏束以下；永久起搏', C.orange], ['三度（完全性）', b4, 'P 和 QRS 各走各的，房率 > 室率', '永久起搏；易发阿-斯综合征', C.red]], ss = [];
    R.forEach(function (r, k) { var y = 54 + k * 82, s = M.strip(g, { x: 24, y: y, w: 560, h: 75, sec: 6, mv: 32, mid: .7, beats: r[1], lead: r[0], sweep: 2400, lsize: 13.5 }); ss.push(s); q.show(s.g, 100 + k * 1700); var c = K.card(g, 594, y, 342, 75, null, '', { color: r[4] }); K.text(c.g, 610, y + 31, r[2], { size: 15, bold: true, color: r[4] }); K.text(c.g, 610, y + 56, r[3], { size: 14 }); q.show(c.g, 1200 + k * 1700); });
    q.show(ss[1].note(.2 + 3 * .74 + .05, .1, '脱落', { dx: 34, dy: -16, color: C.blue }), 3200); q.show(ss[2].note(.2 + 2 * .76 + .05, .1, '脱落', { dx: 34, dy: -16, color: C.orange }), 5000);
    var a = K.card(g, 24, 386, 298, 0, '等起搏器时', ['阿托品 0.5～2.0 mg 静脉注射（房室结阻滞）', '异丙肾上腺素静滴；急性心梗慎用或禁用'], { color: C.amber, size: 13.5, tsize: 15.5, gap: 4 }), b = K.card(g, 330, 386, 298, 0, '三度阻滞听诊', ['第一心音强弱不等，偶有“大炮音”', '阻滞在希氏束以下：室率 <40，QRS 宽'], { color: C.red, size: 13.5, tsize: 15.5, gap: 4 }), c = K.card(g, 636, 386, 300, 0, '病态窦房结综合征', ['显著窦缓（<50）、窦性停搏、窦房阻滞', '慢-快综合征：先装起搏器，再用抗心律失常药'], { color: C.purple, size: 13.5, tsize: 15.5, gap: 4 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, j) { q.show(k.g, 7600 + j * 700); });
    var e = K.text(g, 480, a.bottom + 24, '二度 Ⅱ 型、高度、三度：不可逆的，有没有症状都要永久起搏', { size: 15.5, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 9700);
    q.tick = function (t) { ss.forEach(function (s, k) { s.tick(t - 150 - k * 1700); }); };
  }

  /* ---------- 11 药物 ---------- */
  function dDrug(g, q) {
    K.title(g, '抗心律失常药四类：钠、β、钾、钙', '第 10 版 p216–220');
    var ch = K.chart(g, { x: 70, y: 76, w: 350, h: 220, x0: 0, x1: 400, y0: -100, y1: 40, yticks: [[-90, '−90'], [0, '0'], [30, '+30']], xticks: [[0, '0'], [200, '200'], [350, '350 ms']], ylabel: '膜电位（mV）', series: [{ pts: [[0, -90], [24, -90], [26, -40], [29, 30], [36, 14], [50, 8], [110, 4], [180, -4], [230, -20], [270, -50], [310, -80], [345, -90], [400, -90]], color: C.red, width: 4, lin: true }] });
    var TG = [[30, -30, 'Ⅰ 类：钠通道', '0 相', C.red, 132, 236], [120, 6, 'Ⅳ 类：钙通道', '2 相', C.green, 214, 70], [262, -44, 'Ⅲ 类：钾通道', '3 相', C.purple, 336, 156], [372, -90, 'Ⅱ 类：β 受体', '4 相自律性', C.blue, 392, 232]]; TG.forEach(function (t, i) { var G = S('g', null, g); S('circle', { cx: ch.X(t[0]), cy: ch.Y(t[1]), r: 6, fill: t[4] }, G); K.text(G, t[5], t[6], t[2], { size: 14, bold: true, color: t[4], cls: 'halo', anchor: i === 0 ? 'start' : 'middle' }); K.text(G, t[5], t[6] + 17, t[3], { size: 12.5, cls: 'halo', anchor: i === 0 ? 'start' : 'middle' }); q.show(G, 2200 + i * 500); });
    var gr = K.grid(g, { x: 440, y: 56, cols: [70, 178, 248], rh: 43, hh: 34, size: 13.5, head: ['类', '代表药', '要记的'], rows: [['Ⅰa', '奎尼丁、普鲁卡因胺', '延长 QT，可致尖端扭转'], ['Ⅰb', '利多卡因、美西律、苯妥英钠', '只管室性；洋地黄中毒的室性心律失常'], ['Ⅰc', '普罗帕酮', '心衰、缺血、心肌肥厚、哮喘不用'], ['Ⅱ', '美托洛尔、比索洛尔', '唯一明确改善长期预后；哮喘、阻滞不用'], ['Ⅲ', '胺碘酮、索他洛尔、伊布利特', '器质性心脏病可用胺碘酮；长 QT 不用'], ['Ⅳ', '维拉帕米、地尔硫䓬', '室上速、控室率；HFrEF、预激房颤不用']], color: function (r, c) { return c === 0 ? [C.red, C.red, C.red, C.blue, C.purple, C.green][r] : null; } }); gr.rows.forEach(function (r, i) { q.show(r, 3600 + i * 600); }); q.show(gr.cols[1], 3400); q.show(gr.cols[2], 3400);
    var y = 364, a = K.card(g, 24, y, 298, 0, '胺碘酮的副作用', ['肺：间质性肺炎、肺纤维化（最严重）', '甲状腺：甲亢或甲减', '眼：角膜色素沉着；肝损害、QT 延长'], { color: C.purple, size: 14, tsize: 16, gap: 4 }), b = K.card(g, 330, y, 298, 0, '选药一句话', ['心衰、心梗后：胺碘酮、β 受体拮抗剂', '没有器质性心脏病：普罗帕酮', '室上速：腺苷；TdP：硫酸镁'], { color: C.green, size: 14, tsize: 16, gap: 4 }), c = K.card(g, 636, y, 300, 0, '同步还是非同步', ['有 R 波的都用同步：房颤、房扑、室上速、室速', '室颤、室扑、无脉室速：非同步'], { color: C.red, size: 14, tsize: 16, gap: 4 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 7600 + i * 700); });
    var e = K.text(g, 480, a.bottom + 28, '抗心律失常药自己也会引起心律失常（5%～10%）：没症状、不影响预后的，不用非消灭不可', { size: 15, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 9800);
    q.tick = function (t) { ch.to((t - 200) / 2000 * 400, false); };
  }

  var tb = M.tb, ul = M.ul, tip = M.tip, warn = M.warn;
  var HTML = {
    read: '<h2>读图五步</h2>' + ul(['率：300 ÷ RR 大格数', '律：RR 是否规则', 'P 波：有无、形态、与 QRS 的关系', 'PR：0.12～0.20 s；延长想阻滞，缩短想预激', 'QRS：&gt;0.12 s 为宽']) + tip('窦性心律', 'P 波在 Ⅱ、aVF 直立，aVR 倒置，频率 60～100 次/分'),
    early: '<h2>期前收缩</h2>' + tb(['', '房性', '室性'], [['P 波', '提前的 P′', '前面无相关 P'], ['QRS', '多正常', '宽大畸形 &gt;0.12 s'], ['代偿间歇', '多不完全', '<b>完全</b>']]) + ul(['无器质性心脏病、无症状：不用药', '急性心肌缺血合并室早：先再灌注，不主张预防性用抗心律失常药']) + warn('别选 Ⅰc 类', '器质性心脏病的室早避免 Ⅰa、Ⅰc 类，会增加死亡率'),
    af: '<h2>房颤与房扑</h2>' + ul(['房颤心电图：P 波消失，<b>f 波</b> 350～600 次/分，RR 绝对不齐', '听诊：<b>心律绝对不齐、S₁ 强弱不等、脉搏短绌</b>', '房扑：<b>F 波</b>锯齿状，250～350 次/分，多 2:1 或 4:1 下传']) + tb(['分类', '特点'], [['阵发性', '≤7 天，可自行终止'], ['持续性', '&gt;7 天'], ['持久性', '≥1 年，有转复愿望'], ['永久性', '&gt;1 年，不再转复']]),
    anti: '<h2>抗凝与复律</h2>' + ul(['非瓣膜性：CHA₂DS₂-VASc 男 ≥2、女 ≥3 分<b>应抗凝</b>，首选 NOAC', '瓣膜性（中重度二狭、机械瓣）：<b>华法林</b>，INR 2.0～3.0', '持续 &gt;48 小时：复律前抗凝 <b>3 周</b>，复律后 <b>4 周</b>；或经食管超声排除血栓']) + warn('真题', '2024-12 大题：STEMI 伴房颤，诊断和抗凝都要写') + tip('2 分的两项', '≥75 岁；脑卒中/TIA/栓塞史'),
    rate: '<h2>节律与心室率控制</h2>' + tb(['情况', '选择'], [['血流动力学不稳定', '<b>同步电复律</b>'], ['无器质性心脏病，转复', '普罗帕酮、伊布利特'], ['严重器质性心脏病，转复', '<b>胺碘酮</b>'], ['HFrEF 控制室率', 'β 受体拮抗剂；洋地黄、胺碘酮'], ['LVEF 正常控制室率', 'β 受体拮抗剂、非二氢吡啶类']]) + tip('目标', '一般 &lt;110 次/分；有症状者 &lt;80 次/分'),
    svt: '<h2>阵发性室上性心动过速</h2>' + ul(['最常见：房室结折返（慢径前传、快径逆传）', '<b>突发突止</b>，150～200 次/分，RR 规则，QRS 窄', '处理：迷走刺激 → <b>腺苷</b> → 维拉帕米等 → 电复律', '根治：导管消融']) + warn('注意', '合并心衰、低血压禁用维拉帕米和地尔硫䓬；不能双侧同时按颈动脉窦'),
    wpw: '<h2>预激综合征</h2>' + ul(['PR &lt;0.12 s，QRS 起始有 <b>δ 波</b>，继发 ST-T 改变', '顺向型折返占 90% 以上，QRS 窄', '合并房颤：RR 不齐、QRS 宽窄不一，可达 200 次/分以上，会变成室颤']) + warn('第 10 版 p208', '预激伴房颤不用：洋地黄、维拉帕米、地尔硫䓬、β 受体拮抗剂、<b>胺碘酮</b>。首选<b>电复律</b>，或伊布利特、普罗帕酮') + tip('记忆卡 C02-3 要更新', '卡片里写“稳定者用胺碘酮”，和第 10 版 p208、p219 不一致'),
    vt: '<h2>室性心动过速</h2>' + ul(['连续 ≥3 个室性搏动，100～250 次/分，QRS 宽', '确诊依据：<b>房室分离、心室夺获、室性融合波</b>', '不稳定：同步电复律；稳定：胺碘酮、利多卡因', 'TdP：长 QT，<b>首选硫酸镁</b>，忌 Ⅰa、Ⅲ 类']) + warn('例外', '洋地黄中毒的室速不宜电复律') + tip('加速性室性自主心律', '60～110 次/分，多见于再灌注，通常不处理'),
    arrest: '<h2>心搏骤停</h2>' + ul(['可除颤：<b>室颤、无脉性室速</b>；不可除颤：停搏、无脉性电活动', '按压 100～120 次/分，深度 ≥5 cm，30:2', '肾上腺素 1 mg 静推，每 3～5 分钟', '4～6 分钟后开始出现不可逆脑损害']) + tip('5H5T', '低血容量、缺氧、酸中毒、低钾、高钾；张力性气胸、心脏压塞、中毒、肺栓塞、冠脉血栓'),
    avb: '<h2>房室传导阻滞</h2>' + tb(['类型', '心电图', '处理'], [['一度', 'PR &gt;0.20 s', '观察'], ['二度 Ⅰ 型', 'PR 渐长后脱落', '多观察'], ['二度 Ⅱ 型', 'PR 固定，突然脱落', '<b>永久起搏</b>'], ['三度', '房室分离，房率 &gt; 室率', '<b>永久起搏</b>']]) + tip('病窦综合征', '慢-快综合征先起搏，再用抗心律失常药'),
    drug: '<h2>抗心律失常药</h2>' + tb(['类', '代表', '禁忌或特点'], [['Ⅰb', '利多卡因', '只用于室性；洋地黄中毒'], ['Ⅰc', '普罗帕酮', '器质性心脏病不用'], ['Ⅱ', '美托洛尔', '改善预后'], ['Ⅲ', '胺碘酮', '甲状腺、肺、角膜'], ['Ⅳ', '维拉帕米', '心衰不用']]) + warn('电复律', '有 R 波用同步，室颤用非同步')
  };
  var QUIZ = [
    { id: 'early', q: '心电图见提前出现的宽大畸形 QRS 波，时限 0.14 s，其前无相关 P 波，代偿间歇完全。诊断为', o: ['房性期前收缩', '交界性期前收缩', '室性期前收缩', '室上速伴差异传导', '预激综合征'], a: 2, why: '宽大畸形 + 完全性代偿间歇' },
    { id: 'early', q: '急性心肌梗死病人出现偶发室性期前收缩，血压正常。首先应', o: ['预防性静滴利多卡因', '口服普罗帕酮', '尽早再灌注并纠正电解质紊乱', '电复律', '静推维拉帕米'], a: 2, why: '不主张预防性用抗心律失常药；避免 Ⅰa、Ⅰc 类' },
    { id: 'af', q: '听诊心率 112 次/分，脉率 88 次/分，心律绝对不齐，第一心音强弱不等。最可能是', o: ['窦性心律不齐', '频发室早', '心房颤动', '二度房室阻滞', '心房扑动 2:1 下传'], a: 2, why: '脉搏短绌 + 绝对不齐 + S₁ 强弱不等' },
    { id: 'af', q: '心房扑动的特征性心电图表现是', o: ['大小不等的 f 波', '锯齿状 F 波，250～350 次/分', '逆行 P′ 波', 'δ 波', 'QRS 振幅逐渐扭转'], a: 1, why: 'F 波间等电位线消失' },
    { id: 'anti', q: '女，76 岁，高血压、糖尿病，非瓣膜性房颤。CHA₂DS₂-VASc 评分为', o: ['3 分', '4 分', '5 分', '6 分', '2 分'], a: 2, why: '≥75 岁 2 + 高血压 1 + 糖尿病 1 + 女性 1 = 5' },
    { id: 'anti', q: '风湿性二尖瓣中度狭窄合并房颤，抗凝首选', o: ['阿司匹林', '利伐沙班', '达比加群', '华法林', '氯吡格雷'], a: 3, why: '瓣膜性房颤用华法林，INR 2.0～3.0' },
    { id: 'anti', q: '房颤持续 5 天，血压稳定，拟择期复律。正确的是', o: ['立即电复律，术后不抗凝', '抗凝 3 周后复律，复律后再抗凝 4 周', '抗凝 1 周后复律', '不必抗凝', '复律后抗凝 3 天'], a: 1, why: '或经食管超声排除心房血栓后复律' },
    { id: 'rate', q: 'HFrEF 病人合并房颤，心室率 132 次/分，血压稳定。控制心室率首选', o: ['维拉帕米', '地尔硫䓬', 'β 受体拮抗剂', '普罗帕酮', '利多卡因'], a: 2, why: '非二氢吡啶类有负性肌力，不能用；不达标加洋地黄或胺碘酮' },
    { id: 'svt', q: '女，26 岁，突发心悸 30 分钟，心率 180 次/分，律齐，QRS 0.08 s，血压 118/74 mmHg。首先采取', o: ['同步电复律', '刺激迷走神经', '静推利多卡因', '静推毛花苷丙', '安装起搏器'], a: 1, why: '无效再用腺苷' },
    { id: 'wpw', q: '预激综合征合并房颤，心室率 210 次/分，血压 76/50 mmHg。应立即', o: ['静推维拉帕米', '静推毛花苷丙', '同步直流电复律', '静推胺碘酮', '按摩颈动脉窦'], a: 2, why: '血流动力学不稳定首选电复律' },
    { id: 'wpw', q: '预激综合征合并房颤、血流动力学稳定，按第 10 版可以选用', o: ['洋地黄', '美托洛尔', '地尔硫䓬', '胺碘酮', '普罗帕酮'], a: 4, why: '其余四种都可能加快旁路下传' },
    { id: 'vt', q: '宽 QRS 心动过速，对诊断室速最有价值的是', o: ['心率 160 次/分', '心室夺获和室性融合波', 'QRS 时限 0.12 s', '有冠心病史', '突发突止'], a: 1, why: '与房室分离一起是确诊依据' },
    { id: 'vt', q: '长期用排钾利尿剂的病人晕厥，心电图示 QT 间期延长，QRS 围绕等电位线扭转。首选', o: ['胺碘酮', '硫酸镁', '普鲁卡因胺', '毛花苷丙', '维拉帕米'], a: 1, why: '尖端扭转型室速；同时补钾' },
    { id: 'arrest', q: '心肺复苏时，下列心律需要立即电除颤的是', o: ['心脏停搏', '无脉性电活动', '心室颤动', '三度房室阻滞', '窦性心动过缓'], a: 2, why: '室颤和无脉性室速可除颤' },
    { id: 'arrest', q: '成人心肺复苏，按压频率和按压通气比为', o: ['60～80 次/分，15:2', '80～100 次/分，30:2', '100～120 次/分，30:2', '120～140 次/分，15:2', '100～120 次/分，15:1'], a: 2, why: '深度至少 5 cm' },
    { id: 'avb', q: '心电图示 PR 间期固定为 0.18 s，每 3 个 P 波有 1 个后面没有 QRS 波。诊断和处理为', o: ['二度 Ⅰ 型，观察', '二度 Ⅱ 型，永久起搏', '三度，临时起搏', '一度，无需处理', '窦房阻滞，阿托品'], a: 1, why: '易进展为三度阻滞' },
    { id: 'avb', q: '慢-快综合征的病人反复黑矇，治疗首选', o: ['单用胺碘酮', '单用美托洛尔', '先植入起搏器，再加抗心律失常药', '导管消融房室结', '阿托品长期口服'], a: 2, why: '单用抗心律失常药会加重心动过缓' },
    { id: 'drug', q: '陈旧性心肌梗死伴心衰的病人，需要长期抗心律失常药，应选', o: ['普罗帕酮', '奎尼丁', '胺碘酮', '维拉帕米', '美西律'], a: 2, why: '器质性心脏病选胺碘酮，注意甲状腺和肺' }
  ];
  K.page({
    title: '心律失常心电图图解', sub: '读图五步、早搏、房颤抗凝与复律、室上速、预激的禁药、室速与尖端扭转、心搏骤停、房室阻滞、四类药物',
    items: [
      { id: 'read', name: '传导系统与读图五步', short: '读图', group: '基础', cap: '率、律、P、PR、QRS', tourMs: 12500, draw: dRead, html: HTML.read },
      { id: 'early', name: '三种期前收缩', short: '早搏', group: '快速性', cap: '看 P′、看宽窄、看代偿间歇', tourMs: 12500, draw: dEarly, html: HTML.early },
      { id: 'af', name: '房颤与房扑', short: '房颤', group: '快速性', cap: '绝对不齐是房颤，锯齿整齐是房扑', tourMs: 12500, draw: dAf, html: HTML.af },
      { id: 'anti', name: '房颤的抗凝与复律', short: '抗凝', group: '快速性', cap: 'CHA₂DS₂-VASc；超过 48 小时，前 3 后 4', tourMs: 13000, draw: dAnti, html: HTML.anti, widget: wCha },
      { id: 'rate', name: '节律控制与室率控制', short: '用药', group: '快速性', cap: '不稳就电；稳了再选转复或控率', tourMs: 12500, draw: dRate, html: HTML.rate },
      { id: 'svt', name: '阵发性室上速', short: '室上速', group: '快速性', cap: '突发突止；迷走刺激、腺苷、电复律、消融', tourMs: 13000, draw: dSvt, html: HTML.svt },
      { id: 'wpw', name: '预激综合征的禁药', short: '预激', group: '快速性', cap: '合并房颤时不能压房室结', tourMs: 13000, draw: dWpw, html: HTML.wpw },
      { id: 'vt', name: '室速与尖端扭转', short: '室速', group: '快速性', cap: '夺获、融合、分离；TdP 用镁', tourMs: 13000, draw: dVt, html: HTML.vt },
      { id: 'arrest', name: '心搏骤停与复苏', short: '复苏', group: '急救', cap: '室颤和无脉室速要除颤，其余持续按压', tourMs: 13000, draw: dArrest, html: HTML.arrest },
      { id: 'avb', name: '房室阻滞与病窦', short: '阻滞', group: '缓慢性', cap: '盯住 PR，再数脱落；二度 Ⅱ 型以上起搏', tourMs: 13000, draw: dAvb, html: HTML.avb },
      { id: 'drug', name: '抗心律失常药四类', short: '药物', group: '药物', cap: '钠、β、钾、钙；谁不能用在谁身上', tourMs: 13000, draw: dDrug, html: HTML.drug }
    ],
    tableName: '首选表',
    table: '<h2>各种心律失常首选什么</h2>' + tb(['心律失常', '稳定', '不稳定'], [['房颤', '抗凝；控率或转复', '同步电复律'], ['室上速', '迷走刺激 → 腺苷', '同步电复律'], ['预激 + 房颤', '伊布利特、普罗帕酮', '同步电复律'], ['室速', '胺碘酮、利多卡因', '同步电复律'], ['尖端扭转', '硫酸镁', '硫酸镁 + 除颤'], ['室颤、无脉室速', '—', '非同步除颤 + 按压'], ['停搏、无脉电活动', '—', '按压 + 肾上腺素'], ['二度 Ⅱ 型、三度阻滞', '永久起搏', '阿托品、异丙肾，临时起搏']]) + tip('同步与非同步', '看得到 R 波就同步，看不到就非同步'),
    quiz: QUIZ
  });
})();
