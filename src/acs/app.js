/* 冠心病与急性心肌梗死图解：按人卫《内科学》第 10 版第三篇第四章（p227–260）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, M = window.Med, C = K.C;

  /* ---------- 1 心绞痛 ---------- */
  function dAngina(g, q) {
    K.title(g, '三种心绞痛：劳累才痛、越来越痛、半夜自己痛', '第 10 版 p232–243、p258');
    var P = [['稳定型', '固定狭窄，斑块稳定', C.green, { k: .62, cap: 7 }, M.beat({ r: .95, s: -.12, st: -.17, t: .12, pr: .16 }), 'ST 段压低，停下就恢复'], ['不稳定型', '斑块破裂 + 不全堵塞的血栓', C.orange, { k: .5, cap: 2, rup: true, th: .45, tc: '#efe8d6' }, M.beat({ r: .95, s: -.12, st: -.14, t: -.26, pr: .16 }), 'ST 段压低或 T 波倒置，肌钙蛋白正常'], ['变异型', '冠状动脉痉挛', C.purple, { k: .8, cap: 5 }, M.beat({ r: .85, s: 0, q: -.05, dome: .42, t: 0, pr: .16 }), '一过性 ST 段抬高，缓解后复原']], ss = [];
    P.forEach(function (p, i) { var x = 24 + i * 308, G = S('g', null, g); S('rect', { x: x, y: 54, width: 296, height: 222, rx: 14, class: 'pc' }, G); K.text(G, x + 16, 82, p[0], { size: 19, bold: true, color: p[2] }); K.text(G, x + 280, 82, p[1], { size: 13, anchor: 'end', cls: 't-mut' }); M.vessel(G, x + 62, 150, 42, p[3]); var s = M.strip(G, { x: x + 118, y: 100, w: 166, h: 102, sec: 1.7, mv: 52, mid: .64, beats: M.reg(p[4], .86, 1.7, .34), sweep: 1500 }); ss.push(s); K.para(G, x + 148, 228, p[5], { size: 14, width: 268, anchor: 'middle', bold: true, color: p[2] }); K.text(G, x + 148, 256, ['停止活动或含药几分钟就好', '1 个月内新出现、变频繁、静息也痛', '吸烟、饮酒是重要诱因'][i], { size: 13, anchor: 'middle', cls: 't-mut' }); q.show(G, 200 + i * 1200); });
    var gr = K.grid(g, { x: 24, y: 288, cols: [116, 266, 266, 264], rh: 34, hh: 30, size: 14, head: ['', '稳定型', '不稳定型', '变异型'], hcolor: function (i) { return [null, C.green, C.orange, C.purple][i]; }, rows: [['诱因', '劳力、激动，阈值固定', '静息、初发（1 个月内）、恶化', '静息，午夜到上午 8 点'], ['持续', '多 3～5 分钟，不超过半小时', '更久，可达数十分钟', '数分钟，自行缓解'], ['硝酸甘油', '几分钟内缓解', '效果差', '有效'], ['首选药', '硝酸酯 + β 受体拮抗剂', '抗栓 + 抗缺血，按危险分层造影', '钙通道阻滞剂 + 硝酸酯']], color: function (r, c, t) { return r === 3 && c ? [null, C.green, C.orange, C.purple][c] : null; } }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 3900 + i * 700); });
    var a = K.card(g, 24, 466, 912, 0, null, '变异型心绞痛不能单用 β 受体拮抗剂，会加重痉挛。心绞痛不会超过半小时；超过 30 分钟就按心肌梗死查', { color: C.acc, size: 15 }); q.show(a.g, 7600);
    q.tick = function (t) { ss.forEach(function (s, i) { s.tick(t - 400 - i * 1200); }); };
  }

  /* ---------- 2 ACS 三联 ---------- */
  function dAcs(g, q) {
    K.title(g, '急性冠脉综合征：同一块破斑块，堵没堵死决定一切', '第 10 版 p243–247');
    var P = [['UA', '不稳定型心绞痛', C.amber, { k: .46, cap: 2, rup: true, th: .4, tc: '#efe8d6' }, M.beat({ r: .95, s: -.12, st: -.12, t: -.2 }), '不全堵塞，没有坏死', '正常'], ['NSTEMI', '非 ST 段抬高型心梗', C.orange, { k: .46, cap: 2, rup: true, th: .8, tc: '#efe8d6' }, M.beat({ r: .9, s: -.12, st: -.2, t: -.24 }), '不全堵塞，心内膜下坏死', '升高'], ['STEMI', 'ST 段抬高型心梗', C.red, { k: .46, cap: 2, rup: true, th: 1, tc: '#7a1420' }, M.beat({ r: .6, q: -.32, s: 0, dome: .46, t: 0 }), '完全堵塞，透壁坏死', '升高']], ss = [];
    P.forEach(function (p, i) { var x = 24 + i * 308, G = S('g', null, g); S('rect', { x: x, y: 54, width: 296, height: 244, rx: 14, fill: K.mix(p[2], 7), stroke: K.mix(p[2], 50), 'stroke-width': 1.5 }, G); K.text(G, x + 16, 84, p[0], { size: 21, bold: true, color: p[2] }); K.text(G, x + 280, 83, p[1], { size: 13.5, anchor: 'end', cls: 't-mut' }); M.vessel(G, x + 66, 154, 46, p[3]); var s = M.strip(G, { x: x + 126, y: 102, w: 156, h: 104, sec: 1.5, mv: 50, mid: .62, beats: M.reg(p[4], .8, 1.5, .34), sweep: 1400 }); ss.push(s); K.text(G, x + 148, 236, p[5], { size: 14.5, bold: true, anchor: 'middle' }); K.text(G, x + 96, 274, '肌钙蛋白', { size: 14, anchor: 'middle' }); K.pill(G, x + 212, 276, p[6], { color: i ? C.red : C.green, anchor: 'middle', size: 17, solid: true }); q.show(G, 200 + i * 1300); });
    var tr = S('g', null, g); S('rect', { x: 24, y: 312, width: 604, height: 74, rx: 14, fill: K.mix(C.orange, 9), stroke: K.mix(C.orange, 55), 'stroke-width': 1.6 }, tr); K.text(tr, 326, 341, '非 ST 段抬高（UA / NSTEMI）：抗栓，不溶栓', { size: 17.5, bold: true, anchor: 'middle', color: C.orange }); K.text(tr, 326, 367, '白色血栓以血小板为主，溶栓没有好处；按危险分层决定造影时间', { size: 14, anchor: 'middle' }); q.show(tr, 4400); var t2 = S('g', null, g); S('rect', { x: 640, y: 312, width: 296, height: 74, rx: 14, fill: K.mix(C.red, 11), stroke: C.red, 'stroke-width': 1.8 }, t2); K.text(t2, 788, 341, 'STEMI：抢时间再灌注', { size: 17.5, bold: true, anchor: 'middle', color: C.red }); K.text(t2, 788, 367, '首选 PCI，来不及才溶栓', { size: 14, anchor: 'middle' }); q.show(t2, 5400);
    var a = K.card(g, 24, 400, 450, 0, '看到急性胸痛，前 10 分钟', ['首次医疗接触后 10 分钟内做完心电图', '肌钙蛋白第一次正常，1～2 小时后再查'], { color: C.blue, size: 14.5, gap: 5 }), b = K.card(g, 484, 400, 452, 0, '2024-01、2024-12 大题', ['高血压 3 级（很高危）+ NSTEMI', '急性下壁或前壁 STEMI + 房颤'], { color: C.acc, size: 14.5, gap: 5 }); K.equalize([a, b]); q.show(a.g, 6600); q.show(b.g, 7800);
    var e = K.text(g, 480, a.bottom + 26, '先看 ST 抬不抬，再看肌钙蛋白高不高：两步分出三个诊断', { size: 15.5, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 8800);
    q.tick = function (t) { ss.forEach(function (s, i) { s.tick(t - 400 - i * 1300); }); };
  }

  /* ---------- 3 演变 ---------- */
  function dEvo(g, q) {
    K.title(g, '心梗心电图会“走路”：T 高 → ST 弓背 → Q 波 → T 倒', '第 10 版 p250–251');
    var hy = function (t) { return M.beat({ r: .85, s: -.1, t: 0, qt: .42 })(t) + M.gs(t, .27, .062, .8); }, P = [['正常', '', M.beat({ r: .9, s: -.2, t: .26 }), C.green], ['超急性期', '数小时内', hy, C.amber], ['急性期', '数小时～2 天', M.beat({ r: .6, q: -.16, s: 0, dome: .62, t: 0 }), C.red], ['急性期（有 Q）', '', M.beat({ r: .34, q: -.52, s: 0, dome: .42, t: 0 }), C.red], ['亚急性期', '数日～2 周', M.beat({ r: .34, q: -.55, s: 0, t: -.34, tw: 1.25 }), C.purple], ['慢性期', '数周～数月以后', M.beat({ r: .4, q: -.55, s: 0, t: -.18 }), C.blue]], ls = [];
    P.forEach(function (p, i) { var x = 24 + i * 153, G = S('g', null, g), l = M.strip(G, { x: x, y: 56, w: 147, h: 150, sec: .95, mv: 78, mid: .62, beats: [[.32, p[2]]], sweep: 900, sw: 2.8 }); ls.push(l); K.text(G, x + 73, 226, p[0], { size: 14.5, bold: true, anchor: 'middle', color: p[3] }); K.text(G, x + 73, 244, p[1], { size: 12.5, anchor: 'middle', cls: 't-mut' }); q.show(G, 100 + i * 950); if (i) q.show(K.arrow(g, x - 8, 130, x + 6, 130, { w: 2.6, color: C.acc }), 100 + i * 950); });
    var nt = [[1, .27 + .32, .8, '高尖、不对称', 6, -12, C.amber], [2, .5, .78, '弓背向上', 0, -14, C.red], [3, .334, -.5, '病理性 Q', 48, 2, C.red], [4, .61, -.34, 'T 倒置', 6, 26, C.purple]]; nt.forEach(function (n) { q.show(ls[n[0]].note(n[1], n[2], n[3], { dx: n[4], dy: n[5], color: n[6], size: 12.5 }), 1000 + n[0] * 950); });
    var a = K.card(g, 24, 258, 298, 0, '三种改变各代表什么', ['ST 段弓背抬高：损伤', 'T 波倒置：缺血', '病理性 Q 波：坏死，70%～80% 永久存在'], { color: C.red, size: 14.5, tsize: 16, gap: 6 }), b = K.card(g, 330, 258, 298, 0, 'ST 段抬高总不回落', ['超过 2 周仍抬高：想室壁瘤', '超声见局部反常搏动'], { color: C.purple, size: 14.5, tsize: 16, gap: 6 }), c = K.card(g, 636, 258, 300, 0, '背对梗死区的导联', ['镜像改变：R 波增高', 'ST 段压低，T 波直立高大'], { color: C.blue, size: 14.5, tsize: 16, gap: 6 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 6300 + i * 700); });
    var y = a.bottom + 11, PC = M.beat({ r: .85, s: -.1, conc: .24, t: .32, pr: .16 }), cmp = S('g', null, g); S('rect', { x: 24, y: y, width: 912, height: 104, rx: 14, class: 'pc' }, cmp); K.text(cmp, 42, y + 30, 'ST 抬高不都是心梗', { size: 16, bold: true, color: C.acc }); [['心梗', '弓背向上，按血管分布，有 Q 波', P[2][2], C.red, 236], ['急性心包炎', '弓背向下，除 aVR、V₁ 外广泛抬高，无 Q', PC, C.green, 470], ['变异型心绞痛', '一过性，几分钟就回落', P[2][2], C.purple, 704]].forEach(function (r) { M.strip(cmp, { x: r[4], y: y + 12, w: 82, h: 80, sec: .85, mv: 40, mid: .62, beats: [[.28, r[2]]], reveal: false, sw: 2, paper: false }); K.text(cmp, r[4] + 92, y + 32, r[0], { size: 15, bold: true, color: r[3] }); K.para(cmp, r[4] + 92, y + 54, r[1], { size: 13, width: 128 }); }); q.show(cmp, 8500);
    q.tick = function (t) { ls.forEach(function (l, i) { l.tick(t - 150 - i * 950); }); };
  }

  /* ---------- 4 定位 ---------- */
  var LN = ['Ⅰ', 'aVR', 'V₁', 'V₄', 'Ⅱ', 'aVL', 'V₂', 'V₅', 'Ⅲ', 'aVF', 'V₃', 'V₆'], NM = { 'Ⅰ': { r: .5, s: -.08, t: .16 }, 'Ⅱ': { r: .9, s: -.12, t: .26 }, 'Ⅲ': { r: .45, s: -.12, t: .14 }, 'aVR': { p: -.09, q: .06, r: -.7, s: .05, t: -.2 }, 'aVL': { r: .34, s: -.1, t: .1 }, 'aVF': { r: .66, s: -.1, t: .2 }, 'V₁': { r: .2, s: -.75, t: .05 }, 'V₂': { r: .36, s: -.85, t: .34 }, 'V₃': { r: .6, s: -.55, t: .36 }, 'V₄': { r: 1.05, s: -.36, t: .36 }, 'V₅': { r: .95, s: -.18, t: .28 }, 'V₆': { r: .8, s: -.08, t: .22 } };
  var SITE = [
    { n: '前间壁', l: ['V₁', 'V₂', 'V₃'], a: 'LAD', b: 'LADd', r: ['sep'], v: '左前降支', t: '可累及房室束、束支' },
    { n: '局限前壁', l: ['V₃', 'V₄', 'V₅'], a: 'LAD', b: 'LADd', r: ['ant'], v: '左前降支', t: '' },
    { n: '高侧壁', l: ['Ⅰ', 'aVL'], m: ['Ⅲ', 'aVF'], a: 'LCX', b: 'LCX', r: ['lat'], v: '左回旋支或对角支', t: '容易漏诊' },
    { n: '下壁', l: ['Ⅱ', 'Ⅲ', 'aVF'], m: ['Ⅰ', 'aVL'], a: 'RCA', b: 'RCAd', r: ['inf'], v: '右冠状动脉（多数）', t: '窦缓、房室阻滞多见；要加做 V₃R～V₅R、V₇～V₉' },
    { n: '广泛前壁', l: ['V₁', 'V₂', 'V₃', 'V₄', 'V₅', 'Ⅰ', 'aVL'], m: ['Ⅲ', 'aVF'], a: 'LAD', b: 'LAD', r: ['sep', 'ant', 'lat'], v: '左前降支近段', t: '左心衰、心源性休克、室壁瘤多见' }
  ];
  function drawLeads(G, x0, y0, w, h, site) { LN.forEach(function (n, i) { var x = x0 + (i % 4) * (w + 6), y = y0 + (i >> 2) * (h + 6), up = site && site.l.indexOf(n) >= 0, dn = site && (site.m || []).indexOf(n) >= 0, o = Object.assign({ pr: .15 }, NM[n]); if (up) o = Object.assign(o, { q: -.26, r: Math.max(.25, Math.abs(o.r) * .5), s: 0, dome: .42, t: 0 }); if (dn) o = Object.assign(o, { st: -.17, t: -.12 }); M.lead(G, x, y, w, h, n, M.beat(o), { hl: up ? C.red : dn ? C.blue : null, sec: 1.25, rr: .72, mid: .62, mv: h * .4 }); }); }
  function dLoc(g, q) {
    K.title(g, '哪些导联抬高，就是哪堵墙、哪根血管', '第 10 版 p248、p251 表 3-4-4');
    var LG = S('g', null, g), H = M.coro(g, 748, 178, 1.12), nm = K.text(g, 748, 320, '', { size: 22, bold: true, anchor: 'middle', color: C.red }), vs = K.text(g, 748, 344, '', { size: 15.5, bold: true, anchor: 'middle' }), nt = K.text(g, 748, 366, '', { size: 13.5, anchor: 'middle', cls: 't-mut' }), cur = -2; [['右冠', 'RCA', -44, 4], ['前降支', 'LAD', 0, 34], ['回旋支', 'LCX', 48, 0]].forEach(function (v) { var a = H.at(v[1]); K.text(g, a[0] + v[2], a[1] + v[3], v[0], { size: 13, bold: true, anchor: 'middle', cls: 'halo' }); }); K.text(g, 24, 388, '红框：ST 段抬高；蓝框：对应导联压低', { size: 13, cls: 't-mut' });
    function set(i) { if (i === cur) return; cur = i; LG.innerHTML = ''; H.clear(); var s = i < 0 ? null : SITE[i]; drawLeads(LG, 24, 54, 138, 100, s); nm.textContent = s ? s.n : '正常 12 导联'; vs.textContent = s ? s.v : ''; nt.textContent = s ? s.t : ''; if (s) { s.r.forEach(function (r) { H.reg(r, '#4b2a6b', .75); }); H.block(s.b); } }
    set(-1);
    var gr = K.grid(g, { x: 24, y: 398, cols: [122, 132, 132, 132, 132, 132, 130], rh: 30, hh: 30, size: 14, center0: false, head: ['部位', '前间壁', '局限前壁', '高侧壁', '下壁', '广泛前壁', '正后壁 / 右室'], rows: [['导联', 'V₁～V₃', 'V₃～V₅', 'Ⅰ、aVL', 'Ⅱ、Ⅲ、aVF', 'V₁～V₅（Ⅰ、aVL）', 'V₇～V₉ / V₃R～V₅R'], ['血管', '前降支', '前降支', '回旋支、对角支', '右冠为主', '前降支近段', '回旋支或右冠']] }); q.show(gr.g, 800);
    var e = K.text(g, 480, 514, '口诀：间壁 123，前壁 345，下壁 2、3、F，高侧 1、aVL，后壁 789，右室看 R', { size: 15.5, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 1800);
    q.tick = function (t) { var i = t < 1200 ? -1 : Math.floor((t - 1200) / 2050); if (i > 4) i = 3 + ((i - 5) % 2 ? 0 : 1); set(i); gr.hlCol(i < 0 ? -1 : [1, 2, 3, 4, 5][i]); };
  }
  var wLoc = M.calc({
    title: '点导联，猜部位', note: '按第 10 版 p251 表 3-4-4；真实病人还要看镜像改变和动态演变',
    fields: [{ k: 'a', label: 'V₁～V₃ 抬高', t: 'chk', v: false }, { k: 'b', label: 'V₃～V₅ 抬高', t: 'chk', v: false }, { k: 'c', label: 'Ⅰ、aVL 抬高', t: 'chk', v: false }, { k: 'd', label: 'Ⅱ、Ⅲ、aVF 抬高', t: 'chk', v: true }, { k: 'e', label: 'V₇～V₉ 抬高（或 V₁～V₃ R 高、ST 低）', t: 'chk', v: false }, { k: 'f', label: 'V₃R～V₅R 抬高', t: 'chk', v: true }],
    run: function (v) { var r = [], w = []; if (v.a && v.b) { r.push('广泛前壁'); w.push('左前降支近段；警惕心衰、休克、室壁瘤'); } else if (v.a) { r.push('前间壁'); w.push('左前降支'); } else if (v.b) { r.push('局限前壁'); w.push('左前降支'); } if (v.c && !(v.a && v.b)) { r.push('高侧壁'); w.push('左回旋支或对角支'); } if (v.d) { r.push('下壁'); w.push('多为右冠状动脉；警惕窦缓、房室阻滞'); } if (v.e) { r.push('正后壁'); w.push('左回旋支或右冠状动脉'); } if (v.f) { r.push('右心室'); w.push('右冠近段；<b>不用硝酸酯和利尿剂，低血压先扩容</b>'); } return r.length ? '<b>' + r.join(' + ') + '心肌梗死</b><br>' + w.join('<br>') : '点一下抬高的导联组'; }
  });

  /* ---------- 5 标志物 ---------- */
  function dMarker(g, q) {
    K.title(g, '标志物：肌红最早，肌钙最准，CK-MB 看再梗', '第 10 版 p251–252');
    var X = function (h) { return Math.log(h / 2 + 1); }, tk = [[0, '0'], [2, '2 h'], [4, '4 h'], [12, '12 h'], [24, '24 h'], [48, '2 天'], [96, '4 天'], [240, '10 天'], [336, '14 天']].map(function (a) { return [X(a[0]), a[1]]; }), sr = function (p) { return p.map(function (a) { return [X(a[0]), a[1]]; }); };
    var ch = K.chart(g, { x: 60, y: 74, w: 560, h: 238, x0: 0, x1: X(360), y0: 0, y1: 10.5, xticks: tk, ylabel: '升高幅度（示意）', series: [{ pts: sr([[0, .3], [1, .5], [2, 2], [6, 5], [12, 6.4], [24, 3], [48, .5], [96, .3], [336, .3]]), color: C.amber, label: '肌红蛋白', lpos: [X(3.4), 6.6], width: 3.4 }, { pts: sr([[0, .3], [3, .6], [4, 1.8], [12, 6.5], [20, 8.4], [30, 7.4], [48, 4.4], [72, 1.4], [96, .5], [336, .3]]), color: C.blue, label: 'CK-MB', lpos: [X(14), 9], width: 3.4 }, { pts: sr([[0, .3], [3, .5], [4, 1.4], [12, 6.8], [24, 9.6], [48, 9.3], [96, 6.4], [168, 3.6], [240, 1.7], [336, .6]]), color: C.red, label: '肌钙蛋白 T', lpos: [X(110), 7.4], width: 4 }] });
    var gr = K.grid(g, { x: 636, y: 56, cols: [80, 62, 76, 82], rh: 45, hh: 34, size: 13, head: ['', '开始', '高峰', '恢复'], rows: [['肌红蛋白', '2 h 内', '12 h 内', '1～2 天'], ['cTnI', '3～4 h', '11～24 h', '7～10 天'], ['cTnT', '3～4 h', '24～48 h', '10～14 天'], ['CK-MB', '4 h 内', '16～24 h', '3～4 天']], color: function (r, c) { return c === 0 ? [C.amber, C.red, C.red, C.blue][r] : null; } }); gr.rows.forEach(function (r, i) { q.show(r, 3000 + i * 600); }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 3000); });
    var n = K.para(g, 636, 296, '高敏肌钙蛋白：第一次正常，隔 1～2 小时再抽', { size: 13.5, width: 300, bold: true, color: C.acc }); q.show(n.g, 5400);
    var a = K.card(g, 24, 356, 298, 0, '最早升高：肌红蛋白', ['敏感但不特异，骨骼肌损伤也会高', '早期阴性有助于排除'], { color: C.amber, size: 14.5, tsize: 16, gap: 5 }), b = K.card(g, 330, 356, 298, 0, '最特异：肌钙蛋白', ['确诊心梗的首选指标', '高的时间长，不好判断有没有再梗'], { color: C.red, size: 14.5, tsize: 16, gap: 5 }), c = K.card(g, 636, 356, 300, 0, '看再梗、看再通：CK-MB', ['3～4 天就正常，再升高 = 再梗死', '峰值提前到 14 小时内 = 溶栓再通'], { color: C.blue, size: 14.5, tsize: 16, gap: 5 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 6000 + i * 900); });
    var e = K.card(g, 24, a.bottom + 12, 912, 0, null, '持续低水平升高、没有起伏：想心肌炎、心衰、肾功能不全，不是急性心梗。CK、AST、LDH 已不用于诊断', { color: C.purple, size: 14.5 }); q.show(e.g, 8800);
    q.tick = function (t) { ch.to((t - 300) / 4600 * X(360)); };
  }

  /* ---------- 6 再灌注 ---------- */
  function dReper(g, q) {
    K.title(g, 'STEMI 再灌注：120 分钟能不能开通，决定 PCI 还是溶栓', '第 10 版 p253–256');
    var a = K.box(g, 24, 56, 260, 46, '首次医疗接触', { color: C.acc, size: 17 }), b = K.box(g, 24, 126, 260, 48, '10 分钟内做心电图\n确诊 STEMI，发病 12 小时内', { color: C.blue, size: 15, sub: true, ssize: 13 }), c = K.box(g, 24, 198, 260, 48, '预计 120 分钟内能完成 PCI 吗', { color: C.amber, size: 15.5 }); [a, b, c].forEach(function (x, i) { q.show(x, 100 + i * 700); if (i) q.show(K.arrow(g, 154, 126 + (i - 1) * 72 - 22, 154, 126 + (i - 1) * 72 - 3, { w: 2.4 }), i * 700); });
    var p = S('g', null, g); S('rect', { x: 24, y: 280, width: 126, height: 92, rx: 12, fill: K.mix(C.green, 12), stroke: C.green, 'stroke-width': 1.8 }, p); K.text(p, 87, 306, '能：直接 PCI', { size: 15.5, bold: true, anchor: 'middle', color: C.green }); K.text(p, 87, 330, '本院 60 分钟内', { size: 13.5, anchor: 'middle' }); K.text(p, 87, 352, '转院 90 分钟内', { size: 13.5, anchor: 'middle' }); q.show(p, 2300); q.show(K.arrow(g, 110, 250, 92, 277, { w: 2.6, color: C.green }), 2100); var l = S('g', null, g); S('rect', { x: 158, y: 280, width: 126, height: 92, rx: 12, fill: K.mix(C.red, 12), stroke: C.red, 'stroke-width': 1.8 }, l); K.text(l, 221, 306, '不能：溶栓', { size: 15.5, bold: true, anchor: 'middle', color: C.red }); K.text(l, 221, 330, '确诊后 10 分钟内', { size: 13.5, anchor: 'middle' }); K.text(l, 221, 352, '给上药', { size: 13.5, anchor: 'middle' }); q.show(l, 3000); q.show(K.arrow(g, 198, 250, 216, 277, { w: 2.6, color: C.red }), 2800);
    // 血管开通动画
    var V = S('g', null, g); S('rect', { x: 296, y: 56, width: 308, height: 150, rx: 14, class: 'pc' }, V); K.text(V, 450, 80, '开通前后', { size: 14.5, bold: true, anchor: 'middle' }); S('rect', { x: 310, y: 98, width: 280, height: 50, rx: 25, fill: K.mix(C.red, 44), stroke: K.mix(C.red, 75), 'stroke-width': 2 }, V); S('rect', { x: 312, y: 106, width: 276, height: 34, rx: 17, fill: '#5c1420' }, V); S('path', { d: 'M400,106C430,106 432,122 450,122C468,122 470,106 500,106Z M400,140C430,140 432,130 450,130C468,130 470,140 500,140Z', fill: '#f0c560' }, V); var clot = S('ellipse', { cx: 452, cy: 125, rx: 22, ry: 15, fill: '#2a0a10', stroke: '#ffd75f' }, V), rb = []; for (var i = 0; i < 12; i++) rb.push(S('circle', { r: 4.6, fill: 'var(--lesion)' }, V)); var vt = K.text(V, 450, 184, '', { size: 14, bold: true, anchor: 'middle', color: C.acc });
    var rc = K.card(g, 296, 218, 308, 154, '溶栓通了没有：2 小时内看四条', ['抬高的 ST 段回落 >50%', '胸痛基本消失', '出现再灌注性心律失常', 'CK-MB 峰值提前到 14 小时内'], { color: C.teal, size: 14, tsize: 15.5, gap: 5 }); q.show(rc.g, 4000);
    var k1 = K.card(g, 616, 56, 320, 0, '溶栓适应证', ['两个以上相邻导联 ST 抬高：胸导 ≥0.2 mV，肢导 ≥0.1 mV', '或新发左束支阻滞；<12 小时；<75 岁'], { color: C.green, size: 14, tsize: 16, gap: 5 }), k2 = K.card(g, 616, k1.bottom + 10, 320, 372 - k1.bottom - 10, '溶栓禁忌', ['任何时候的出血性脑卒中', '6 个月内缺血性脑卒中', '颅内肿瘤、畸形；未排除主动脉夹层', '血压 >180/110；2～4 周内活动性内脏出血', '3 周内大手术；正在抗凝'], { color: C.red, size: 14, tsize: 16, gap: 4 }); q.show(k1.g, 5000); q.show(k2.g, 6000);
    var d1 = K.card(g, 24, 384, 298, 0, '溶栓失败', ['补救性 PCI，越快越好'], { color: C.orange, size: 14.5, tsize: 16 }), d2 = K.card(g, 330, 384, 298, 0, '溶栓成功', ['2～24 小时内做冠脉造影'], { color: C.green, size: 14.5, tsize: 16 }), d3 = K.card(g, 636, 384, 300, 0, '超过 12 小时', ['12～48 小时仍缺血：可做 PCI'], { color: C.blue, size: 14.5, tsize: 16 }); K.equalize([d1, d2, d3]); [d1, d2, d3].forEach(function (x, j) { q.show(x.g, 7200 + j * 600); });
    var e = K.card(g, 24, d1.bottom + 10, 912, 0, null, '溶栓药首选特异性的：阿替普酶、瑞替普酶、替奈普酶、尿激酶原。UA 和 NSTEMI 不溶栓', { color: C.acc, size: 15 }); q.show(e.g, 9000);
    q.tick = function (t) { var u = Sh.clamp((t - 3400) / 2600, 0, 1); clot.setAttribute('rx', (22 * (1 - u)).toFixed(1)); clot.setAttribute('ry', (15 * (1 - u)).toFixed(1)); vt.textContent = u < .1 ? '完全堵塞：每拖一分钟都在丢心肌' : u < 1 ? '血栓正在溶解' : '血流恢复，仍有残余狭窄'; rb.forEach(function (r, k) { var w = ((t / 2600) + k / 12) % 1, x = u > .55 ? 318 + w * 264 : 318 + (k / 12) * 104 + Math.sin(t / 300 + k) * 2, y = 123 + Math.sin(k * 2.2) * (x > 415 && x < 485 ? 3 : 10); r.setAttribute('cx', x.toFixed(1)); r.setAttribute('cy', y.toFixed(1)); }); };
  }
  var wRep = M.calc({
    title: 'STEMI 再灌注怎么选', note: '第 10 版 p255；禁忌证里只列了常考的几条',
    fields: [{ k: 'on', label: '发病到现在', t: 'num', v: 3, min: 0, max: 96, step: .5, unit: '小时' }, { k: 'pci', label: '预计完成 PCI 还要', t: 'num', v: 150, min: 0, max: 1440, step: 5, unit: '分钟' }, { k: 'isch', label: '仍有胸痛和心电图变化', t: 'chk', v: true }, { k: 'ci', label: '有溶栓禁忌（脑出血史、6 个月内脑梗、夹层、BP >180/110 等）', t: 'chk', v: false }, { k: 'sh', label: '心源性休克或急性心衰', t: 'chk', v: false }],
    run: function (v) { if (!(v.on >= 0) || !(v.pci >= 0)) return '请填时间'; if (v.sh) return '<b>尽快直接 PCI</b>，不受时间限制；必要时机械循环支持'; if (v.on <= 12) return v.pci <= 120 ? '<b>直接 PCI</b>：本院 60 分钟、转院 90 分钟内开通' : v.ci ? '有溶栓禁忌：<b>转运做直接 PCI</b>，越快越好' : '<b>溶栓</b>：确诊后 10 分钟内给药，随后转到能做 PCI 的医院；失败做补救性 PCI，成功者 2～24 小时造影'; if (v.on <= 48) return v.isch ? '超过 12 小时但仍有缺血：<b>可做 PCI</b>' + (v.on <= 24 && !v.ci && v.pci > 120 ? '；12～24 小时仍有进行性胸痛、广泛 ST 抬高，也可考虑溶栓' : '') : '已稳定：规范药物治疗，再评估是否需要造影'; return '超过 48 小时且稳定：药物治疗为主，评估残余缺血'; }
  });

  /* ---------- 7 用药 ---------- */
  function dDrug(g, q) {
    K.title(g, '抗栓两条线：抗血小板 + 抗凝；再加三样长期药', '第 10 版 p245–257');
    var L = [['抗血小板', '阿司匹林 负荷 150～300 mg → 每日 75～100 mg', '+ 替格瑞洛 180 mg → 90 mg 每日 2 次（首选），或氯吡格雷 300～600 mg → 75 mg', '双抗至少 12 个月', C.red], ['抗凝', '普通肝素、低分子肝素、磺达肝癸钠', '直接 PCI、出血风险高：比伐芦定', '合并房颤要长期抗凝', C.orange], ['降脂', '他汀，24 小时内就用，不看血脂高不高', '不达标加依折麦布、PCSK9 抑制剂', 'LDL-C <1.4 且降 ≥50%', C.amber], ['β 受体拮抗剂', '无禁忌尽早用，静息心率 50～60 次/分', '心衰、休克、心动过缓、阻滞时不用', '减少猝死', C.blue], ['ACEI / ARB / ARNI', '没有低血压，24 小时内口服', '前壁心梗、心衰、LVEF 低者获益最大', '防心室重塑', C.green]];
    L.forEach(function (l, i) { var y = 54 + i * 60, G = S('g', null, g); S('rect', { x: 24, y: y, width: 912, height: 54, rx: 12, fill: K.mix(l[4], 8), stroke: K.mix(l[4], 52), 'stroke-width': 1.4 }, G); K.text(G, 40, y + 34, l[0], { size: 16, bold: true, color: l[4] }); K.text(G, 206, y + 23, l[1], { size: 14.5, bold: true }); K.text(G, 206, y + 43, l[2], { size: 13, cls: 't-mut' }); K.pill(G, 924, y + 33, l[3], { color: l[4], anchor: 'end', size: 14 }); q.show(G, 200 + i * 1100); });
    var a = K.card(g, 24, 360, 298, 0, '止痛', ['吗啡 2～4 mg 静注，或哌替啶肌注', '硝酸甘油：下壁、右室梗死和低血压不用', '最有效的止痛是开通血管'], { color: C.purple, size: 14, tsize: 16, gap: 4 }), b = K.card(g, 330, 360, 298, 0, '不要用', ['维拉帕米：心梗急性期一般不用', '短效硝苯地平：血压骤降、心率加快', '洋地黄：24 小时内尽量避免'], { color: C.red, size: 14, tsize: 16, gap: 4 }), c = K.card(g, 636, 360, 300, 0, '吸氧不是人人要', ['SaO₂ <90% 或呼吸困难才吸', '卧床 12 小时；第 3 天可在病房走动', '保持大便通畅'], { color: C.teal, size: 14, tsize: 16, gap: 4 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 6000 + i * 800); });
    var e = K.text(g, 480, a.bottom + 28, '二级预防 ABCDE：抗栓与 ACEI，β 受体拮抗剂与血压，胆固醇与戒烟，糖尿病与饮食，运动与教育', { size: 14.5, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 8700);
  }

  /* ---------- 8 危险分层 ---------- */
  function dRisk(g, q) {
    K.title(g, 'NSTE-ACS 不溶栓，按危险程度排队造影', '第 10 版 p244–245 表 3-4-3');
    var R = [['极高危', '<2 小时', ['血流动力学不稳、心源性休克', '药物无效的持续胸痛', '急性心衰、致命性心律失常、机械并发症', 'ST-T 反复动态改变'], C.red, 2], ['高危', '<24 小时', ['肌钙蛋白升高：诊断 NSTEMI', 'GRACE >140 分', 'ST-T 动态改变', '一过性 ST 段抬高'], C.orange, 24], ['中危', '<72 小时', ['糖尿病、eGFR <60', 'LVEF <40% 或慢性心衰', '早期心梗后心绞痛，PCI、CABG 史', 'GRACE 109～140'], C.amber, 72], ['低危', '先做无创检查', ['没有上面任何一条', '症状没有反复'], C.green, 100]], hd = [];
    R.forEach(function (r, i) { var x = 24 + i * 230, G = S('g', null, g); S('rect', { x: x, y: 56, width: 222, height: 262, rx: 14, fill: K.mix(r[3], 9), stroke: K.mix(r[3], 58), 'stroke-width': 1.7 }, G); K.text(G, x + 111, 86, r[0], { size: 20, bold: true, anchor: 'middle', color: r[3] }); K.text(G, x + 111, 116, r[1], { size: i === 3 ? 17 : 22, bold: true, anchor: 'middle' }); var y = 146; r[2].forEach(function (s) { y = Sh.block(G, x + 14, y, '• ' + s, { size: 14, lh: 19, width: 198 }) + 5; }); q.show(G, 200 + i * 1300); });
    var X = 40, W = 880, tl = S('g', null, g); S('path', { d: 'M' + X + ',356H' + (X + W), stroke: 'var(--mut)', 'stroke-width': 2 }, tl); [[0, '入院'], [.12, '2 小时'], [.45, '24 小时'], [.9, '72 小时']].forEach(function (k, i) { S('circle', { cx: X + k[0] * W, cy: 356, r: 7, fill: [C.mut, C.red, C.orange, C.amber][i] }, tl); K.text(tl, X + k[0] * W, 382, k[1], { size: 14, bold: true, anchor: i ? 'middle' : 'start' }); }); q.show(tl, 5400); var run = S('circle', { cx: X, cy: 356, r: 10, fill: 'none', stroke: C.acc, 'stroke-width': 3 }, g);
    var a = K.card(g, 24, 400, 450, 0, '硝酸甘油怎么用', ['舌下含 0.5 mg，每 3～5 分钟一次，连续 3 次无效改静滴', '静滴 24～48 小时会耐药'], { color: C.blue, size: 14.5, gap: 5 }), b = K.card(g, 484, 400, 452, 0, '搭桥更合适的人', ['左主干、三支病变，PCI 做不到完全血运重建', '多支病变的糖尿病病人；合并机械并发症'], { color: C.purple, size: 14.5, gap: 5 }); K.equalize([a, b]); q.show(a.g, 6600); q.show(b.g, 7800);
    q.tick = function (t) { run.setAttribute('cx', (X + W * Sh.clamp(((t - 5600) % 5000) / 4200, 0, .9)).toFixed(1)); run.setAttribute('opacity', t > 5600 ? 1 : 0); };
  }

  /* ---------- 9 并发症 ---------- */
  function dComp(g, q) {
    K.title(g, '急性心梗五大并发症（2025-06 问答原题）', '第 10 版 p253');
    var H = M.heart4(g, 480, 176, 1.24, { lva: 30, lvw: 12 });
    var P = [['① 乳头肌功能失调或断裂', ['发生率最高，可达 50%', '心尖区收缩中晚期喀喇音 + 吹风样杂音', '断裂多见于下壁心梗，迅速肺水肿'], C.red, 24, 54, 'MV', [.0, 24]], ['② 心脏破裂', ['少见但致命，多在 1 周内', '游离壁破裂：心包积血、压塞、猝死', '室间隔穿孔：胸骨左缘 3～4 肋间响亮杂音伴震颤'], C.deep, 24, 200, 'S', null], ['③ 栓塞', ['1%～6%，起病后 1～2 周', '左室附壁血栓 → 脑、肾、脾、四肢', '下肢静脉血栓 → 肺栓塞'], C.purple, 656, 54, [44, 62], null], ['④ 心室壁瘤', ['5%～20%，主要在左心室', 'ST 段持续抬高不回落', '心搏范围弥散，超声见反常搏动'], C.orange, 656, 200, [44, 104], null]];
    P.forEach(function (p, i) { var left = p[3] < 400, c = K.card(g, p[3], p[4], 280, 0, p[0], p[1], { color: p[2], size: 13.5, tsize: 16, gap: 4 }), a = typeof p[5] === 'string' ? H.at(p[5]) : H.at(p[5]), G = S('g', null, g); S('path', { d: 'M' + (left ? 306 : 654) + ',' + (p[4] + 40) + 'L' + a[0] + ',' + a[1], stroke: p[2], 'stroke-width': 1.8, 'stroke-dasharray': '5 4', fill: 'none' }, G); S('circle', { cx: a[0], cy: a[1], r: 10, fill: p[2], 'fill-opacity': .45, stroke: p[2], 'stroke-width': 2 }, G); q.show(c.g, 300 + i * 1500); q.show(G, 500 + i * 1500); });
    var bu = S('ellipse', { cx: 45, cy: 100, rx: 0, ry: 0, fill: K.mix(C.orange, 45), stroke: C.orange, 'stroke-width': 1.5 }, H.over);
    var d = K.card(g, 330, 346, 300, 0, '⑤ 心肌梗死后综合征（Dressler）', '1%～3%；数周至数月后发热、胸痛，心包炎、胸膜炎或肺炎；自身免疫反应', { color: C.blue, size: 13.5, tsize: 15 }); q.show(d.g, 6400);
    var X = 60, W = 840, y = 474, xs = [0, .12, .3, .5, .76, 1], tl = S('g', null, g); S('path', { d: 'M' + X + ',' + y + 'H' + (X + W), stroke: 'var(--mut)', 'stroke-width': 2 }, tl); q.show(tl, 7200); [['24 小时内', '室颤最多', C.red, .02], ['2～3 天', '心包摩擦音', C.amber, .2], ['1 周内', '心脏破裂', C.deep, .38], ['1～2 周', '栓塞', C.purple, .57], ['>2 周 ST 不回落', '室壁瘤', C.orange, .77], ['数周～数月', 'Dressler', C.blue, .97]].forEach(function (k, i) { var G = S('g', null, g), x = X + W * k[3]; S('circle', { cx: x, cy: y, r: 7, fill: k[2] }, G); K.text(G, x, y - 14, k[0], { size: 13, bold: true, anchor: 'middle' }); K.text(G, x, y + 24, k[1], { size: 14, bold: true, anchor: 'middle', color: k[2] }); q.show(G, 7300 + i * 350); });
    var e = K.text(g, 480, 522, '背法：乳头、破裂、栓塞、壁瘤、综合征', { size: 14.5, bold: true, anchor: 'middle', color: C.acc }); q.show(e, 9600);
    q.tick = function (t) { H.beat(t, 860); var u = Sh.ease((t - 5000) / 1500), k = Math.sin((t % 860) / 860 * Math.PI) * 2; bu.setAttribute('rx', (15 * u + k * u).toFixed(1)); bu.setAttribute('ry', (12 * u + k * u).toFixed(1)); };
  }

  /* ---------- 10 右室梗死 ---------- */
  function dRv(g, q) {
    K.title(g, '下壁心梗 + 低血压 + 肺很干净：想到右室梗死', '第 10 版 p249、p254、p257');
    var H = M.coro(g, 150, 176, 1.05); H.reg('rv', '#4b2a6b', .75); H.reg('inf', '#4b2a6b', .75); H.block([-46, -42]); K.text(g, 150, 316, '右冠近段堵塞', { size: 15, bold: true, anchor: 'middle', color: C.red }); K.text(g, 150, 336, '下壁 + 右室一起坏', { size: 13.5, anchor: 'middle' });
    var U = M.beat({ r: .4, q: -.26, s: 0, dome: .42, t: 0, pr: .16 }); [['Ⅱ', 0], ['Ⅲ', 1], ['aVF', 2]].forEach(function (l) { M.lead(g, 284 + l[1] * 112, 56, 106, 92, l[0], U, { hl: C.red, sec: 1.1, rr: .7 }); }); [['V₃R', 0], ['V₄R', 1], ['V₅R', 2]].forEach(function (l) { M.lead(g, 284 + l[1] * 112, 156, 106, 92, l[0], M.beat({ r: .22, q: -.12, s: 0, dome: .32, t: 0, pr: .16 }), { hl: C.purple, sec: 1.1, rr: .7 }); }); K.text(g, 450, 270, '下壁心梗一定加做右胸导联和后壁导联', { size: 14, bold: true, anchor: 'middle', color: C.acc });
    var a = K.card(g, 632, 56, 304, 0, '三联征', ['低血压', '颈静脉怒张', '肺野清晰，没有湿啰音'], { color: C.red, size: 15.5, tsize: 17, gap: 7 }); q.show(a.g, 1500); var b = K.card(g, 632, a.bottom + 10, 304, 0, '为什么', ['右室泵不出血，左室没有血可打', '全靠静脉回流把血推过去'], { color: C.blue, size: 14.5, tsize: 16, gap: 5 }); q.show(b.g, 2600);
    var N = S('g', null, g); S('rect', { x: 284, y: 288, width: 332, height: 100, rx: 14, fill: K.mix(C.red, 11), stroke: C.red, 'stroke-width': 2.2 }, N); K.text(N, 450, 318, '不能用：硝酸甘油、利尿剂', { size: 18, bold: true, anchor: 'middle', color: C.red }); K.text(N, 450, 344, '都会减少回心血量，血压掉得更低', { size: 14, anchor: 'middle' }); K.text(N, 450, 370, '该做：扩容，输 1～2 L 不行加多巴酚丁胺', { size: 15, bold: true, anchor: 'middle', color: C.green }); q.show(N, 3800);
    var bt = [M.beat({ r: .8, pr: .16 }), PO0()], s = M.strip(g, { x: 632, y: Math.max(288, b.bottom + 10), w: 304, h: 388 - Math.max(288, b.bottom + 10), sec: 4, mv: 32, mid: .7, beats: [[.4, bt[0]], [1.24, bt[0]], [2.0, bt[1]], [2.92, bt[0]], [3.76, bt[0]]], lead: '常合并房室阻滞、窦缓', sweep: 2000 }); q.show(s.g, 4600);
    var gr = K.grid(g, { x: 24, y: 400, cols: [150, 254, 254, 254], rh: 31, hh: 30, size: 14, head: ['心梗后低血压', '右室梗死', '左室泵衰竭（心源性休克）', '血容量不足'], hcolor: function (i) { return [null, C.purple, C.red, C.blue][i]; }, rows: [['肺部湿啰音', '没有', '满肺', '没有'], ['颈静脉', '怒张', '怒张或正常', '塌陷'], ['处理', '扩容', '正性肌力、升压、IABP、急诊 PCI', '补液']], color: function (r, c) { return r === 2 && c ? [null, C.purple, C.red, C.blue][c] : null; } }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 5600 + i * 800); });
    q.tick = function (t) { s.tick(t - 4700); };
    function PO0() { return M.beat({ r: 0, q: 0, s: 0, t: 0, pr: .16, p: .14 }); }
  }

  var tb = M.tb, ul = M.ul, tip = M.tip, warn = M.warn;
  var HTML = {
    angina: '<h2>心绞痛</h2>' + tb(['', '稳定型', '不稳定型', '变异型'], [['诱因', '劳力、激动', '静息、初发、恶化', '静息，夜间清晨'], ['心电图', 'ST 压低', 'ST 压低、T 倒置', '<b>一过性 ST 抬高</b>'], ['首选', '硝酸酯、β 受体拮抗剂', '抗栓、造影', '<b>钙通道阻滞剂</b>']]) + ul(['冠脉造影是诊断冠心病的金标准；狭窄 ≥70%～75% 严重影响供血', '改善预后：阿司匹林、他汀、ACEI、β 受体拮抗剂']) + warn('真题', '2024-01：冠心病危险因素——高血压、血脂异常、糖尿病、吸烟、年龄、家族史'),
    acs: '<h2>ACS 三联</h2>' + tb(['', 'UA', 'NSTEMI', 'STEMI'], [['堵塞', '不完全', '不完全', '<b>完全</b>'], ['ST 段', '压低', '压低', '<b>弓背抬高</b>'], ['肌钙蛋白', '<b>正常</b>', '升高', '升高'], ['溶栓', '不', '不', '可以']]) + warn('真题', '2024-01 大题：高血压 3 级（很高危）+ NSTEMI；2024-12 大题：STEMI 伴房颤'),
    evo: '<h2>心电图演变</h2>' + ul(['超急性期：高大、两肢不对称的 T 波', '急性期：ST 弓背向上抬高，数小时～2 天出现病理性 Q 波', '亚急性期：ST 回到基线，T 波倒置', '慢性期：T 波 V 形倒置，可恢复；Q 波多永久存在']) + tip('ST 不回落', '想室壁瘤；弓背向下、广泛抬高想心包炎'),
    loc: '<h2>定位</h2>' + tb(['部位', '导联', '血管'], [['前间壁', 'V₁～V₃', '前降支'], ['局限前壁', 'V₃～V₅', '前降支'], ['广泛前壁', 'V₁～V₅', '前降支近段'], ['下壁', '<b>Ⅱ、Ⅲ、aVF</b>', '右冠'], ['高侧壁', 'Ⅰ、aVL', '回旋支'], ['正后壁', 'V₇～V₉', '回旋支、右冠'], ['右心室', 'V₃R～V₅R', '右冠近段']]) + tip('病例题写法', '急性下壁 ST 段抬高型心肌梗死，Killip × 级'),
    marker: '<h2>坏死标志物</h2>' + tb(['', '开始', '高峰', '恢复'], [['肌红蛋白', '2 h 内', '12 h 内', '24～48 h'], ['cTnI', '3～4 h', '11～24 h', '7～10 天'], ['cTnT', '3～4 h', '24～48 h', '10～14 天'], ['CK-MB', '4 h 内', '16～24 h', '3～4 天']]) + ul(['最早：肌红蛋白；最特异：肌钙蛋白；再梗死、溶栓再通：<b>CK-MB</b>']),
    reper: '<h2>再灌注</h2>' + ul(['发病 <b>12 小时</b>内；越早越好（3～6 小时）', '能在 120 分钟内完成：<b>直接 PCI</b>（本院 60、转院 90 分钟）', '超过 120 分钟：<b>溶栓</b>，确诊后 10 分钟内给药', '再通指标：ST 回落 &gt;50%、胸痛消失、再灌注性心律失常、CK-MB 峰值提前到 14 小时内']) + warn('溶栓禁忌', '出血性脑卒中史；6 个月内缺血性脑卒中；可疑夹层；血压 &gt;180/110 mmHg；活动性内脏出血'),
    drug: '<h2>药物</h2>' + ul(['双抗：阿司匹林 + 替格瑞洛（或氯吡格雷），<b>至少 12 个月</b>', '抗凝：所有病人无禁忌都要', '他汀：LDL-C <b>&lt;1.4 mmol/L</b> 且降低 ≥50%', 'β 受体拮抗剂、ACEI 尽早用']) + tip('STEMI 伴房颤', '抗血小板基础上加口服抗凝药，注意出血；血流动力学不稳定就电复律'),
    risk: '<h2>NSTE-ACS 危险分层</h2>' + tb(['分层', '造影时间', '代表'], [['极高危', '&lt;2 h', '休克、急性心衰、持续胸痛、致命心律失常'], ['高危', '&lt;24 h', '肌钙蛋白升高、GRACE &gt;140'], ['中危', '&lt;72 h', '糖尿病、eGFR &lt;60、LVEF &lt;40%'], ['低危', '先无创', '']]) + tip('GRACE', '&gt;140 高危；109～140 中危；≤108 低危'),
    comp: '<h2>急性心梗并发症</h2>' + ul(['<b>乳头肌功能失调或断裂</b>：最常见（50%），二尖瓣反流杂音', '<b>心脏破裂</b>：1 周内；游离壁→压塞；室间隔→胸骨左缘 3～4 肋间杂音伴震颤', '<b>栓塞</b>：1～2 周，左室附壁血栓', '<b>心室壁瘤</b>：ST 段持续抬高', '<b>心肌梗死后综合征</b>：数周～数月，心包炎、胸膜炎、肺炎']) + warn('真题', '2025-06 问答：急性心肌梗死的并发症。五条都要写，每条带一个特征'),
    rv: '<h2>右室梗死</h2>' + ul(['下壁心梗常合并；V₃R～V₅R 抬高', '低血压 + 颈静脉怒张 + 肺野清晰', '<b>扩容</b>；忌硝酸酯、利尿剂；无效加多巴酚丁胺', '伴房室阻滞可临时起搏']) + tip('Killip 分级', '写心梗诊断时带上：Ⅰ 无心衰，Ⅱ 啰音 &lt;50%，Ⅲ 肺水肿，Ⅳ 休克')
  };
  var QUIZ = [
    { id: 'angina', q: '男，48 岁，凌晨胸痛发作，心电图 Ⅱ、Ⅲ、aVF 导联 ST 段抬高，10 分钟后疼痛消失，ST 段恢复正常，肌钙蛋白阴性。首选药物是', o: ['普萘洛尔', '地尔硫䓬', '阿替普酶', '华法林', '地高辛'], a: 1, why: '变异型心绞痛：钙通道阻滞剂；忌单用 β 受体拮抗剂' },
    { id: 'angina', q: '稳定型心绞痛的疼痛持续时间一般为', o: ['数秒', '3～5 分钟', '30～60 分钟', '数小时', '1 天以上'], a: 1, why: '不超过半小时' },
    { id: 'acs', q: '胸痛 40 分钟，心电图 V₃～V₆ ST 段压低 0.2 mV，肌钙蛋白 I 明显升高。诊断为', o: ['稳定型心绞痛', '不稳定型心绞痛', 'NSTEMI', 'STEMI', '心包炎'], a: 2, why: 'ST 压低 + 肌钙蛋白升高' },
    { id: 'acs', q: '下列哪项不是 NSTEMI 的治疗措施', o: ['阿司匹林', '替格瑞洛', '低分子肝素', '静脉溶栓', '他汀类'], a: 3, why: '非 ST 段抬高的 ACS 不溶栓' },
    { id: 'evo', q: '急性心梗 4 周后，V₁～V₄ 导联 ST 段仍持续抬高，应考虑', o: ['再发心梗', '心室壁瘤', '急性心包炎', '变异型心绞痛', '肺栓塞'], a: 1, why: '超声见局部反常搏动' },
    { id: 'evo', q: '急性心肌梗死超急性期最早的心电图改变是', o: ['病理性 Q 波', 'ST 段压低', '高大、两肢不对称的 T 波', 'T 波倒置', 'QT 缩短'], a: 2, why: '数小时内出现' },
    { id: 'loc', q: 'Ⅱ、Ⅲ、aVF 导联 ST 段弓背抬高，最可能闭塞的血管是', o: ['左主干', '左前降支', '左回旋支', '右冠状动脉', '对角支'], a: 3, why: '下壁心梗；易出现缓慢性心律失常' },
    { id: 'loc', q: 'V₁～V₅ 导联 ST 段弓背抬高，最容易出现的并发症是', o: ['窦性心动过缓', '三度房室阻滞', '急性左心衰和心源性休克', '右心衰竭', '一度房室阻滞'], a: 2, why: '广泛前壁心梗，坏死范围大' },
    { id: 'marker', q: '急性心肌梗死后第 6 天再次胸痛，判断是否再梗死，最有价值的是', o: ['肌红蛋白', 'cTnT', 'CK-MB', 'LDH', 'AST'], a: 2, why: 'CK-MB 3～4 天已恢复，再升高提示再梗死' },
    { id: 'marker', q: '诊断急性心肌梗死特异性最高的标志物是', o: ['肌红蛋白', '肌钙蛋白', 'CK', 'LDH', 'AST'], a: 1, why: '起病 3～4 小时后升高' },
    { id: 'reper', q: 'STEMI 发病 2 小时，所在医院不能做 PCI，转院并完成 PCI 预计需 180 分钟，无溶栓禁忌。应', o: ['等待转院做 PCI', '立即静脉溶栓', '只用阿司匹林', '静滴硝酸甘油观察', '急诊搭桥'], a: 1, why: '预计 >120 分钟首选溶栓，确诊后 10 分钟内给药' },
    { id: 'reper', q: '下列不能说明溶栓后血管再通的是', o: ['2 小时内 ST 段回落 >50%', '2 小时内胸痛基本消失', 'CK-MB 峰值在 14 小时内', '2 小时内出现加速性室性自主心律', '肌钙蛋白 48 小时达峰'], a: 4, why: '前四项是再通的间接指标' },
    { id: 'reper', q: '属于 STEMI 静脉溶栓禁忌证的是', o: ['68 岁', '发病 5 小时', '3 年前脑出血', '糖尿病', '下壁心梗'], a: 2, why: '任何时候的出血性脑卒中都是禁忌' },
    { id: 'drug', q: '急性冠脉综合征病人双联抗血小板治疗一般至少', o: ['1 个月', '3 个月', '6 个月', '12 个月', '终身'], a: 3, why: '高出血风险可缩短到 3～6 个月' },
    { id: 'risk', q: 'NSTEMI 病人反复胸痛伴急性肺水肿，冠脉造影应在', o: ['2 小时内', '24 小时内', '72 小时内', '1 周内', '先做运动试验'], a: 0, why: '极高危' },
    { id: 'comp', q: '急性下壁心梗第 4 天，胸骨左缘第 3～4 肋间突然出现响亮的全收缩期杂音伴震颤，血压下降。最可能是', o: ['乳头肌功能失调', '室间隔穿孔', '心室壁瘤', '急性心包炎', '主动脉瓣反流'], a: 1, why: '心脏破裂的一种，多在 1 周内' },
    { id: 'comp', q: '急性心肌梗死 5 周后，病人发热、胸痛，心包摩擦音，左侧少量胸水，白细胞升高，抗生素无效。最可能是', o: ['肺炎', '再梗死', '心肌梗死后综合征', '肺栓塞', '感染性心内膜炎'], a: 2, why: 'Dressler 综合征，自身免疫反应' },
    { id: 'comp', q: '急性心肌梗死发生率最高的并发症是', o: ['心脏破裂', '栓塞', '乳头肌功能失调', '心室壁瘤', '心肌梗死后综合征'], a: 2, why: '可高达 50%' },
    { id: 'rv', q: '急性下壁心梗，血压 80/54 mmHg，颈静脉怒张，双肺清晰，V₄R 导联 ST 段抬高。首要处理是', o: ['静注呋塞米', '静滴硝酸甘油', '补充血容量', '静注毛花苷丙', '静注美托洛尔'], a: 2, why: '右室梗死；忌硝酸酯和利尿剂' },
    { id: 'rv', q: '急性心梗病人，肺部湿啰音范围超过 50% 肺野，咳粉红色泡沫痰，血压 118/76 mmHg。Killip 分级为', o: ['Ⅰ 级', 'Ⅱ 级', 'Ⅲ 级', 'Ⅳ 级', '不适用'], a: 2, why: '急性肺水肿' }
  ];
  K.page({
    title: '冠心病与急性心肌梗死图解', sub: '三种心绞痛、UA/NSTEMI/STEMI、心电图演变与定位、标志物时间窗、PCI 与溶栓、五大并发症、右室梗死',
    items: [
      { id: 'angina', name: '三种心绞痛', short: '心绞痛', group: '认识', cap: '稳定型劳累痛，不稳定型越来越痛，变异型半夜痛', tourMs: 12500, draw: dAngina, html: HTML.angina },
      { id: 'acs', name: 'UA、NSTEMI、STEMI', short: 'ACS', group: '认识', cap: '先看 ST 抬不抬，再看肌钙蛋白高不高', tourMs: 12500, draw: dAcs, html: HTML.acs },
      { id: 'evo', name: 'STEMI 心电图演变', short: '演变', group: '心电图与标志物', cap: 'T 高、ST 弓背、Q 波、T 倒', tourMs: 12500, draw: dEvo, html: HTML.evo },
      { id: 'loc', name: '心电图定位与罪犯血管', short: '定位', group: '心电图与标志物', cap: '前壁前降支，下壁右冠，侧壁回旋支', tourMs: 13500, draw: dLoc, html: HTML.loc, widget: wLoc },
      { id: 'marker', name: '坏死标志物时间窗', short: '标志物', group: '心电图与标志物', cap: '肌红最早，肌钙最准，CK-MB 看再梗', tourMs: 12500, draw: dMarker, html: HTML.marker },
      { id: 'reper', name: '再灌注：PCI 还是溶栓', short: '再灌注', group: '治疗', cap: '120 分钟是分界线；12 小时是时间窗', tourMs: 13000, draw: dReper, html: HTML.reper, widget: wRep },
      { id: 'drug', name: '抗栓与长期用药', short: '用药', group: '治疗', cap: '双抗至少 12 个月，LDL-C <1.4', tourMs: 12500, draw: dDrug, html: HTML.drug },
      { id: 'risk', name: 'NSTE-ACS 造影时机', short: '分层', group: '治疗', cap: '极高危 2 小时，高危 24 小时，中危 72 小时', tourMs: 12500, draw: dRisk, html: HTML.risk },
      { id: 'comp', name: '五大并发症', short: '并发症', group: '并发症', cap: '乳头肌、破裂、栓塞、室壁瘤、梗死后综合征', tourMs: 13000, draw: dComp, html: HTML.comp },
      { id: 'rv', name: '右室梗死与低血压', short: '右室梗死', group: '并发症', cap: '低血压、颈静脉怒张、肺清：扩容', tourMs: 12500, draw: dRv, html: HTML.rv }
    ],
    tableName: '数字表',
    table: '<h2>急性心梗要背的数字</h2>' + tb(['项目', '数字'], [['首次接触到心电图', '10 分钟'], ['直接 PCI', '本院 60 分钟，转院 90 分钟'], ['PCI 与溶栓分界', '120 分钟'], ['溶栓给药', '确诊后 10 分钟内'], ['再灌注时间窗', '12 小时'], ['溶栓 ST 标准', '胸导 ≥0.2 mV，肢导 ≥0.1 mV'], ['再通', 'ST 回落 >50%，CK-MB 峰值 ≤14 h'], ['双抗', '≥12 个月'], ['LDL-C', '<1.4 mmol/L，降 ≥50%'], ['NSTE-ACS 造影', '<2 h / <24 h / <72 h'], ['心源性休克', '坏死 >40% 心肌'], ['阿司匹林负荷', '150～300 mg'], ['替格瑞洛负荷', '180 mg']]) + tip('和肺栓塞、脑梗比', '溶栓时间窗：心梗 12 小时，脑梗 4.5 小时，肺栓塞 14 天'),
    quiz: QUIZ
  });
})();
