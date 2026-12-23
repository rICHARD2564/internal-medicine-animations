/* 炎症性肠病与肠结核图解：按人卫《内科学》第 10 版第四篇第七、八章（p383–395）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, M = window.Med, C = K.C;
  function panel(g, x, y, w, h, c) { return S('rect', { x: x, y: y, width: w, height: h, rx: 14, class: c ? null : 'pc', fill: c ? K.mix(c, 7) : undefined, stroke: c ? K.mix(c, 50) : undefined }, g); }
  // 肠壁剖面：depth 0..4（黏膜 1、黏膜下层 2、肌层 3、浆膜 4）
  function wall(g, x, y, w, h) { var L = [['黏膜', .24, 'var(--muc)'], ['黏膜下层', .22, 'var(--sub)'], ['肌层', .38, 'var(--mus)'], ['浆膜', .16, 'var(--ser)']], yy = y, B = [y]; L.forEach(function (l) { S('rect', { x: x, y: yy, width: w, height: h * l[1], fill: l[2], stroke: 'rgba(0,0,0,.22)' }, g); T(g, x + w - 6, yy + h * l[1] / 2 + 4, l[0], { 'font-size': 11.5, 'text-anchor': 'end', 'font-weight': 700, fill: 'var(--ink)' }); yy += h * l[1]; B.push(yy); }); return B; }
  // 内镜视野
  function scope(g, cx, cy, r, base) { var id = 'sc' + Math.round(cx * 7 + cy * 3 + r), cl = S('clipPath', { id: id }, g); S('circle', { cx: cx, cy: cy, r: r }, cl); S('circle', { cx: cx, cy: cy, r: r, fill: base, stroke: 'var(--line)', 'stroke-width': 3 }, g); var G = S('g', { 'clip-path': 'url(#' + id + ')' }, g); [.86, .62, .4].forEach(function (k, i) { S('ellipse', { cx: cx + 4 * i, cy: cy + 3 * i, rx: r * k, ry: r * k * .92, fill: 'none', stroke: 'rgba(90,20,20,.35)', 'stroke-width': 2.4 }, G); }); S('circle', { cx: cx + 8, cy: cy + 6, r: r * .2, fill: '#2a0d0e' }, G); return G; }

  /* ---------- 1 两病对照 ---------- */
  function dMap(g, q) {
    K.title(g, '溃结从直肠往上连成片，克罗恩东一段西一段', '第 10 版 p388–393');
    var A = S('g', null, g), B = S('g', null, g); panel(A, 24, 54, 450, 236, C.red); panel(B, 484, 54, 452, 236, C.purple); K.text(A, 40, 82, '溃疡性结肠炎 UC', { size: 17, bold: true, color: C.red }); K.text(B, 500, 82, '克罗恩病 CD', { size: 17, bold: true, color: C.purple });
    var c1 = M.colon(A, 134, 176, .92, {}), c2 = M.colon(B, 594, 176, .92, {}); ['RE', 'SI', 'DE', 'SF', 'TR'].forEach(function (k, i) { q.show(c1.seg(k, C.red, .72), 500 + i * 550); }); [['TI', .9], ['CE', .8]].forEach(function (k, i) { q.show(c2.seg(k[0], C.purple, k[1]), 3000 + i * 400); }); [['M-80,18V-14'], ['M-26,-44C-10,-40 10,-40 26,-44'], ['M82,4V30']].forEach(function (d, i) { q.show(S('path', { d: d[0], stroke: C.purple, 'stroke-width': 21, 'stroke-opacity': .8 }, c2.over), 3900 + i * 400); });
    var b1 = wall(A, 256, 104, 204, 116), b2 = wall(B, 716, 104, 206, 116); var u1 = S('path', { d: 'M272,104C276,' + (b1[1] + 6) + ' 290,' + (b1[2] - 6) + ' 304,' + (b1[2] - 8) + 'C322,' + (b1[2] - 6) + ' 334,' + (b1[1] + 4) + ' 340,104Z', fill: '#7a0c1c' }, A), u2 = S('path', { d: 'M744,104L754,' + (b2[4] - 2) + 'L764,104ZM786,104L793,' + (b2[3] + 6) + 'L802,104Z', fill: '#4a1f63' }, B); q.show(u1, 2400); q.show(u2, 5000); K.text(A, 358, 246, '浅：黏膜、黏膜下层', { size: 15, bold: true, anchor: 'middle', color: C.red }); K.text(B, 819, 246, '深：全层，裂隙状', { size: 15, bold: true, anchor: 'middle', color: C.purple }); K.text(A, 358, 270, '隐窝脓肿', { size: 13.5, anchor: 'middle' }); K.text(B, 819, 270, '非干酪样肉芽肿', { size: 13.5, anchor: 'middle' }); q.show(A, 100); q.show(B, 2700);
    var gr = K.grid(g, { x: 24, y: 302, cols: [118, 397, 397], rh: 27, hh: 28, size: 13.5, head: ['', '溃疡性结肠炎', '克罗恩病'], hcolor: function (i) { return [null, C.red, C.purple][i]; }, rows: [['大便', '黏液脓血便、里急后重', '糊状便，脓血少'], ['腹痛', '左下腹，便后缓解', '右下腹、脐周；可有包块'], ['直肠', '几乎都累及', '少累及，但肛周病变多'], ['肠镜', '弥漫充血、浅溃疡、假息肉', '纵行溃疡、鹅卵石样，之间黏膜正常'], ['X 线', '铅管征', '节段狭窄、瘘管'], ['头号并发症', '中毒性巨结肠；久了癌变', '肠梗阻，其次腹腔脓肿、瘘管']], color: function (r, c) { return c === 0 ? C.teal : null; } }); gr.rows.forEach(function (r, i) { q.show(r, 5600 + i * 500); }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 5400); });
    q.show(K.text(g, 480, 516, '一句话：脓血便 + 直肠 = 溃结；瘘管、肛周、右下腹 = 克罗恩', { size: 15.5, bold: true, anchor: 'middle', color: C.acc }), 9200);
  }

  /* ---------- 2 UC 表现 ---------- */
  function dUc(g, q) {
    K.title(g, '溃疡性结肠炎：反复黏液脓血便，拉完肚子就不那么痛', '第 10 版 p388–390');
    var A = S('g', null, g); panel(A, 24, 54, 298, 236); var N = scope(A, 100, 150, 62, '#f1a99c'), U = scope(A, 244, 150, 62, '#d2584f'), R = M.rnd(6); ['M44,120C70,130 92,112 118,122M60,176C84,160 104,176 134,166M92,96C96,116 90,126 100,140M78,130C70,146 74,160 66,176'].forEach(function (d) { S('path', { d: d, stroke: '#a83246', 'stroke-width': 2, fill: 'none' }, N); }); for (var i = 0; i < 22; i++) { var a = R() * 6.28, r = 18 + R() * 40; S('ellipse', { cx: 244 + r * Math.cos(a), cy: 150 + r * Math.sin(a), rx: 3 + R() * 5, ry: 2 + R() * 3.4, fill: i % 3 ? '#f7e6b8' : '#8c1023', transform: 'rotate(' + Math.round(R() * 180) + ' ' + (244 + r * Math.cos(a)).toFixed(0) + ' ' + (150 + r * Math.sin(a)).toFixed(0) + ')' }, U); } K.text(A, 100, 236, '正常：看得见血管', { size: 13.5, bold: true, anchor: 'middle', color: C.green }); K.text(A, 244, 236, '血管模糊、易出血', { size: 13.5, bold: true, anchor: 'middle', color: C.red }); K.text(A, 173, 274, '连续、弥漫的糜烂和浅溃疡', { size: 13.5, bold: true, anchor: 'middle' }); K.text(A, 40, 78, '肠镜', { size: 15.5, bold: true, color: C.red }); q.show(A, 100);
    var c1 = K.card(g, 332, 54, 298, 236, '肠道表现', ['黏液脓血便：活动期最重要', '左下腹隐痛，里急后重', '疼痛 → 想拉 → 拉完缓解', '轻者每天 2～3 次，重者 10 次以上', '高热、腹肌紧张、肠鸣音弱：当心巨结肠、穿孔'], { color: C.red, size: 14.5, tsize: 16.5, gap: 8 }), c2 = K.card(g, 640, 54, 296, 236, '肠外表现', ['跟着病情走：外周关节炎、结节性红斑、坏疽性脓皮病、口腔溃疡、葡萄膜炎', '不完全同步：骶髂关节炎、强直性脊柱炎、原发性硬化性胆管炎'], { color: C.purple, size: 14.5, tsize: 16.5, gap: 8 }); q.show(c1.g, 1700); q.show(c2.g, 3400);
    var gr = K.grid(g, { x: 24, y: 302, cols: [150, 762], rh: 32, hh: 30, size: 14, head: ['检查', '看什么'], rows: [['肠镜 + 活检', '诊断最重要；重症只做乙状结肠镜，别做全结肠镜'], ['粪便病原学', '先排除菌痢、阿米巴、血吸虫、肠结核'], ['粪便钙卫蛋白', '升高说明肠黏膜有活动炎症'], ['血常规、血沉、CRP', '判断活动和严重程度']], color: function (r, c) { return c === 0 ? C.blue : null; } }); gr.rows.forEach(function (r, i) { q.show(r, 4800 + i * 600); }); q.show(gr.cols[1], 4700);
    var e = K.card(g, 24, 470, 912, 0, null, '完整诊断五项：临床类型 + 严重程度 + 病变范围 + 分期 + 并发症。例：溃疡性结肠炎，慢性复发型，重度，广泛结肠，活动期', { color: C.acc, size: 14.5 }); q.show(e.g, 8000);
  }

  /* ---------- 3 分度与用药 ---------- */
  function dGr(g, q) {
    K.title(g, '溃结用药：先分轻中重，再决定用不用激素', '第 10 版 p389、p391');
    var gr = K.grid(g, { x: 24, y: 54, cols: [112, 200, 200, 200, 200], rh: 30, hh: 34, size: 14, head: ['', '轻度', '中度', '重度', '题干常这样写'], hcolor: function (i) { return [null, C.green, C.amber, C.red, C.mut][i]; }, rows: [['每天次数', '≤3', '介于两者之间', '≥6', '“每日 8～10 次”'], ['便血', '轻或没有', '', '明显', '“鲜血便”'], ['体温', '<37.8 ℃', '', '>37.8 ℃', '“38.5 ℃”'], ['脉搏', '<90', '', '>90', '“112 次/分”'], ['血红蛋白', '>105 g/L', '', '<105 g/L', '“82 g/L”'], ['血沉', '<20 mm/h', '', '>30 mm/h', '“58 mm/h”']], color: function (r, c) { return c === 3 ? C.red : c === 0 ? C.teal : null; } }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 300 + (i - 1) * 800); });
    // 台阶
    var y0 = 432, ST = [['5-ASA 3～4 g/d', '轻、中度首选；直肠用栓剂', C.green, 52], ['口服激素', '中度，5-ASA 无效', C.amber, 84], ['静脉激素', '重度首选；甲泼尼龙 40～60 mg/d', C.red, 116], ['英夫利昔或环孢素', '静脉激素无效的补救', C.purple, 148]]; ST.forEach(function (s, i) { var x = 24 + i * 156, G = S('g', null, g); S('rect', { x: x, y: y0 - s[3], width: 150, height: s[3], rx: 10, fill: K.mix(s[2], 16), stroke: s[2], 'stroke-width': 1.8 }, G); K.para(G, x + 75, y0 - s[3] + 24, s[0], { size: 15, width: 140, bold: true, color: s[2], anchor: 'middle' }); if (i) K.para(G, x + 75, y0 - s[3] + (s[0].length > 7 ? 62 : 46), s[1], { size: 12.5, width: 134, anchor: 'middle' }); else K.para(G, x + 75, y0 - 13, '轻、中度首选', { size: 12.5, width: 140, anchor: 'middle' }); q.show(G, 3900 + i * 800); });
    var d = K.card(g, 656, 284, 280, 148, '2026-01 有争议的那道题', ['只写“每天 6～8 次”、没有发热贫血：先用 5-ASA', '同时有发热、心率快、贫血或血沉快：重度，用激素'], { color: C.acc, size: 13.5, tsize: 15.5, gap: 5 }); q.show(d.g, 7200);
    var a = K.card(g, 24, 444, 450, 0, '维持治疗', ['5-ASA、硫唑嘌呤或生物制剂', '激素只管诱导缓解，不用来维持'], { color: C.blue, size: 14, tsize: 15.5, gap: 3 }), b = K.card(g, 484, 444, 452, 0, '该手术了', ['急诊：巨结肠内科治疗无效、大出血、穿孔', '择期：癌变；内科治疗效果不好'], { color: C.deep, size: 14, tsize: 15.5, gap: 3 }); K.equalize([a, b]); q.show(a.g, 8000); q.show(b.g, 9000);
  }
  var wUc = M.calc({
    title: '溃疡性结肠炎严重程度', note: '第 10 版 p389；重度按“≥6 次/日 + 明显血便 + 至少 1 项全身表现”判断',
    fields: [{ k: 'n', label: '每日排便', t: 'num', v: 8, min: 1, max: 30, step: 1, unit: '次' }, { k: 'b', label: '便血', t: 'sel', v: 2, o: [[0, '无'], [1, '轻'], [2, '明显']] }, { k: 't', label: '体温', t: 'num', v: 38.3, min: 35, max: 42, step: .1, unit: '℃' }, { k: 'p', label: '脉搏', t: 'num', v: 104, min: 40, max: 200, step: 1, unit: '次/分' }, { k: 'h', label: '血红蛋白', t: 'num', v: 92, min: 30, max: 180, step: 1, unit: 'g/L' }, { k: 'e', label: '血沉', t: 'num', v: 46, min: 0, max: 140, step: 1, unit: 'mm/h' }],
    run: function (v) { var b = +v.b, sys = [v.t > 37.8 ? '发热' : '', v.p > 90 ? '脉快' : '', v.h < 105 ? '贫血' : '', v.e > 30 ? '血沉快' : ''].filter(Boolean); if (v.n >= 6 && b === 2 && sys.length) return '<b>重度</b>（' + sys.join('、') + '）：静脉激素；3～5 天无效考虑英夫利昔单抗或环孢素'; if (v.n <= 3 && b <= 1 && v.t < 37.8 && v.p < 90 && v.h > 105 && v.e < 20) return '<b>轻度</b>：5-ASA 3～4 g/d'; return '<b>中度</b>' + (sys.length ? '（有' + sys.join('、') + '）' : '') + '：先用 5-ASA，效果不好改口服激素'; }
  });

  /* ---------- 4 中毒性巨结肠 ---------- */
  function dMega(g, q) {
    K.title(g, '中毒性巨结肠：重度溃结突然肚子胀、肠子不响了', '第 10 版 p389、p391');
    var A = S('g', null, g); panel(A, 24, 54, 330, 290); var c = M.colon(A, 188, 196, 1.12, {}); c.seg(['RE', 'SI', 'DE', 'SF', 'HF', 'AS'], C.red, .45); var big = S('path', { d: 'M-60,-58C-20,-36 20,-36 60,-60', stroke: K.mix(C.red, 60), 'stroke-width': 22, 'stroke-linecap': 'round' }, c.over), gas = S('path', { d: 'M-58,-58C-20,-38 20,-38 58,-60', stroke: '#2a3337', 'stroke-width': 14, 'stroke-linecap': 'round' }, c.over); var lb = K.text(A, 189, 330, '', { size: 14.5, bold: true, anchor: 'middle', color: C.red, cls: 'halo' }); q.show(A, 100);
    var d = K.card(g, 366, 54, 280, 290, '谁会触发', ['低血钾', '钡剂灌肠', '抗胆碱药（阿托品、山莨菪碱）', '阿片类、止泻药（洛哌丁胺、地芬诺酯）', '重症时硬做全结肠镜'], { color: C.orange, size: 15, tsize: 17, gap: 12 }); q.show(d.g, 2200);
    var s = K.card(g, 656, 54, 280, 290, '怎么认出来', ['病情突然恶化，毒血症明显', '腹胀、压痛、肠型', '肠鸣音消失', '白细胞显著升高', '腹部平片：结肠扩张，结肠袋消失；横结肠最重'], { color: C.red, size: 15, tsize: 17, gap: 12 }); q.show(s.g, 4000);
    var F = [['禁食、胃肠减压', C.blue], ['补液、补钾', C.green], ['静脉激素 + 广谱抗生素', C.amber], ['24～48 小时无效：手术', C.red]]; F.forEach(function (f, i) { var x = 24 + i * 232, b = K.box(g, x, 360, 216, 62, f[0], { color: f[1], size: 15.5, solid: i === 3 }); q.show(b, 5600 + i * 700); if (i < 3) q.show(K.arrow(g, x + 218, 391, x + 230, 391, { color: C.mut }), 5900 + i * 700); });
    var e = K.card(g, 24, 440, 912, 0, null, ['2024-01 考过。约 5% 的重症溃结会出现；肠壁薄如纸，随时穿孔', '所以重症溃结：不做钡灌肠，不用止泻药、解痉药，先把血钾补上来'], { color: C.acc, size: 15, gap: 5 }); q.show(e.g, 8600);
    q.tick = function (t) { var k = Sh.ease((t - 700) / 3400); big.setAttribute('stroke-width', (22 + 46 * k).toFixed(1)); gas.setAttribute('stroke-width', (14 + 44 * k).toFixed(1)); lb.textContent = k < .1 ? '重度溃疡性结肠炎' : k < .95 ? '肠壁没了张力，气体越积越多' : '横结肠扩张最明显'; };
  }

  /* ---------- 5 克罗恩病 ---------- */
  function dCd(g, q) {
    K.title(g, '克罗恩病：穿透全层，所以会漏、会堵、会长包块', '第 10 版 p392–395');
    var A = S('g', null, g); panel(A, 24, 54, 298, 262); K.text(A, 40, 80, '肠镜：铺路石上开沟', { size: 15.5, bold: true, color: C.purple }); var E = scope(A, 173, 180, 84, '#eda598'); for (var i = 0; i < 6; i++) for (var j = 0; j < 6; j++) { var x = 98 + i * 30 + (j % 2) * 10, y = 104 + j * 29; S('rect', { x: x, y: y, width: 23, height: 20, rx: 9, fill: '#e08678', stroke: '#b8574d', 'stroke-width': 1.6 }, E); } [[128, 0], [172, 1], [216, 0]].forEach(function (p) { S('path', { d: 'M' + p[0] + ',92C' + (p[0] + 9) + ',130 ' + (p[0] - 8) + ',170 ' + (p[0] + 5) + ',268', stroke: '#fff0c4', 'stroke-width': 8, fill: 'none' }, E); S('path', { d: 'M' + p[0] + ',92C' + (p[0] + 9) + ',130 ' + (p[0] - 8) + ',170 ' + (p[0] + 5) + ',268', stroke: '#a81d30', 'stroke-width': 2, fill: 'none' }, E); }); K.text(A, 173, 288, '纵行溃疡 + 鹅卵石样', { size: 14.5, bold: true, anchor: 'middle' }); K.text(A, 173, 307, '病变之间的黏膜是好的', { size: 12.5, anchor: 'middle', cls: 't-mut' }); q.show(A, 100);
    var B = S('g', null, g); panel(B, 332, 54, 298, 262); K.text(B, 348, 80, '穿透的后果', { size: 15.5, bold: true, color: C.red }); function loop(cx, cy, r, c) { S('circle', { cx: cx, cy: cy, r: r, fill: K.mix(c, 14), stroke: K.mix(c, 65), 'stroke-width': 9 }, B); } loop(418, 152, 38, C.orange); loop(536, 152, 38, C.orange); S('path', { d: 'M448,252C470,232 500,232 520,252C516,284 452,284 448,252Z', fill: K.mix(C.blue, 24), stroke: K.mix(C.blue, 65), 'stroke-width': 4 }, B); K.text(B, 484, 272, '膀胱', { size: 13, bold: true, anchor: 'middle' }); var f1 = S('path', { d: 'M456,152H498', stroke: C.red, 'stroke-width': 9, 'stroke-dasharray': '6 5' }, B), f2 = S('path', { d: 'M428,192L456,240', stroke: C.red, 'stroke-width': 8, 'stroke-dasharray': '6 5' }, B), f3 = S('path', { d: 'M574,150H618', stroke: C.red, 'stroke-width': 8, 'stroke-dasharray': '6 5' }, B); K.text(B, 477, 134, '内瘘', { size: 14, bold: true, anchor: 'middle', color: C.red, cls: 'halo' }); K.text(B, 602, 136, '外瘘', { size: 14, bold: true, anchor: 'middle', color: C.red, cls: 'halo' }); K.text(B, 350, 236, '粪尿、气尿', { size: 13, bold: true, color: C.blue }); K.text(B, 481, 307, '通皮肤、膀胱、阴道、别的肠段', { size: 12.5, anchor: 'middle', cls: 't-mut' }); q.show(B, 1500);
    var s = K.card(g, 640, 54, 296, 262, '表现', ['右下腹、脐周间歇痛，最常见', '糊状便，脓血少', '发热、体重下降明显', '右下腹包块 10%～20%', '瘘管：较特异', '肛周脓肿、肛瘘、肛裂，可以最先出现'], { color: C.purple, size: 14.5, tsize: 16.5, gap: 9 }); q.show(s.g, 3000);
    var a = K.card(g, 24, 328, 298, 0, '并发症', ['肠梗阻：最常见', '其次腹腔脓肿；穿孔、大出血少'], { color: C.red, size: 14, tsize: 16, gap: 4 }), b = K.card(g, 330, 328, 298, 0, '检查', ['结肠镜到回肠末端：首选', 'CTE/MRE：靶征、梳样征'], { color: C.blue, size: 14, tsize: 16, gap: 4 }), c = K.card(g, 636, 328, 300, 0, '用药前先排除', ['肠结核！激素和生物制剂会让结核扩散', '分不清时先诊断性抗结核'], { color: C.acc, size: 14, tsize: 16, gap: 4 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 4600 + i * 800); });
    var gr = K.grid(g, { x: 24, y: a.bottom + 12, cols: [120, 396, 396], rh: 34, hh: 28, size: 13.5, head: ['治疗', '诱导缓解', '维持缓解'], rows: [['药物', '激素；无效或依赖加硫唑嘌呤；生物制剂（英夫利昔单抗）', '硫唑嘌呤或同一种生物制剂；不用激素'], ['其他', '全肠内营养（青少年尤其好）；脓肿先引流再用抗生素', '必须戒烟；手术只处理并发症，术后易复发']], color: function (r, c) { return c === 0 ? C.green : null; } }); q.show(gr.g, 7200);
    q.tick = function (t) { [f1, f2, f3].forEach(function (f) { f.setAttribute('stroke-dashoffset', (-t / 40).toFixed(1)); }); };
  }

  /* ---------- 6 肠结核 ---------- */
  function dItb(g, q) {
    K.title(g, '肠结核：咽下带菌的痰，停在回盲部', '第 10 版 p383–384');
    var A = S('g', null, g); panel(A, 24, 54, 298, 252); var c = M.colon(A, 208, 186, .92, {}); S('path', { d: 'M54,84V150C54,200 70,238 160,240', stroke: K.mix(C.pink, 45), 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round' }, A); var z = c.seg('CE', C.red, .8); c.seg('TI', C.red, .9); K.text(A, 66, 82, '含菌痰液', { size: 13.5, bold: true, color: C.amber }); var db = []; for (var i = 0; i < 6; i++) db.push(S('circle', { r: 4.2, fill: C.amber }, A)); K.text(A, 173, 296, '回盲部：停得久，淋巴组织多', { size: 14, bold: true, anchor: 'middle', color: C.red, cls: 'halo' }); q.show(A, 100);
    var t1 = K.card(g, 332, 54, 298, 120, '溃疡型', ['腹泻，糊状便，没有里急后重', '低热、盗汗、消瘦明显', '环形溃疡；X 线激惹征（跳跃征）'], { color: C.orange, size: 14, tsize: 16.5, gap: 4 }), t2 = K.card(g, 640, 54, 296, 120, '增生型', ['便秘为主', '右下腹包块，质中、较固定', '肠腔变窄，易梗阻；全身症状轻'], { color: C.blue, size: 14, tsize: 16.5, gap: 4 }); q.show(t1.g, 1600); q.show(t2.g, 2800);
    var k1 = K.card(g, 332, 184, 604, 122, '确诊和治疗', ['肠镜活检：干酪样坏死性肉芽肿，或找到抗酸杆菌', '结核菌素试验强阳性、γ-干扰素释放试验阳性：支持', '抗结核化疗和肺结核一样；并发肠梗阻、穿孔才手术'], { color: C.green, size: 14.5, tsize: 16.5, gap: 5 }); q.show(k1.g, 4000);
    var gr = K.grid(g, { x: 24, y: 318, cols: [152, 380, 380], rh: 26, hh: 28, size: 13.5, head: ['怎么分', '肠结核', '克罗恩病'], hcolor: function (i) { return [null, C.orange, C.purple][i]; }, rows: [['肠外结核', '多见', '一般没有'], ['病程', '复发不多', '反复缓解、复发'], ['瘘管、肛周病变', '少见', '常见'], ['溃疡形状', '环形、不规则', '纵行、裂沟状'], ['肉芽肿', '干酪样；抗酸杆菌可阳性', '非干酪样；抗酸染色阴性'], ['试用抗结核药', '好转', '没有改善']], color: function (r, c) { return c === 0 ? C.teal : r === 4 ? (c === 1 ? C.orange : C.purple) : null; } }); gr.cols.forEach(function (c2, i) { if (i) q.show(c2, 5600 + (i - 1) * 1200); });
    q.show(K.text(g, 480, 520, '2024-01 考过：最常见的感染途径是经口，最常见的部位是回盲部', { size: 15, bold: true, anchor: 'middle', color: C.acc }), 8600);
    q.tick = function (t) { db.forEach(function (d, k) { var u = ((t / 3600 + k / 6) % 1), x, y; if (u < .5) { x = 54; y = 88 + u * 2 * 76; } else { var v = (u - .5) * 2; x = 54 + v * v * 82; y = 164 + Math.sin(v * Math.PI / 2) * 74; } d.setAttribute('cx', x.toFixed(1)); d.setAttribute('cy', y.toFixed(1)); d.setAttribute('opacity', u > .95 ? 0 : 1); }); z.setAttribute('stroke-opacity', (.65 + .3 * Math.sin(t / 260)).toFixed(2)); };
  }

  /* ---------- 7 结核性腹膜炎 ---------- */
  function dTbp(g, q) {
    K.title(g, '结核性腹膜炎：低热、腹水、肚子像揉面', '第 10 版 p385–387');
    var P = S('g', null, g); panel(P, 24, 54, 220, 290); S('path', { d: 'M88,66C68,106 60,146 58,192C56,246 74,294 96,322H172C194,294 212,246 210,192C208,146 200,106 180,66Z', fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 2 }, P); var af = S('path', { d: '', fill: C.amber, 'fill-opacity': .55 }, P); [[96, 170], [128, 150], [162, 176], [112, 210], [150, 218], [134, 184]].forEach(function (p, i) { S('circle', { cx: p[0], cy: p[1], r: 17, fill: K.mix(C.orange, 26), stroke: K.mix(C.orange, 60), 'stroke-width': 3 }, P); }); var R = M.rnd(2); for (var i = 0; i < 26; i++) { var a = R() * 6.28; S('circle', { cx: 134 + 62 * Math.cos(a) * (.86 + R() * .16), cy: 206 + 82 * Math.sin(a) * (.86 + R() * .16), r: 2.6, fill: '#fff', stroke: '#8a7b55', 'stroke-width': .8 }, P); } K.text(P, 134, 341, '腹膜布满灰白小结节', { size: 13, bold: true, anchor: 'middle' }); q.show(P, 100);
    var a = K.card(g, 256, 54, 334, 140, '表现', ['低热、盗汗、消瘦', '腹痛在脐周、下腹；腹水少到中量', '腹壁柔韧感（揉面感），不是特有', '包块多见于粘连型、干酪型'], { color: C.orange, size: 14.5, tsize: 16.5, gap: 5 }), b = K.card(g, 600, 54, 336, 140, '三型', ['渗出型：草黄色腹水', '粘连型：肠粘连，易肠梗阻', '干酪型：最重，瘘管、脓肿多'], { color: C.purple, size: 14.5, tsize: 16.5, gap: 8 }); q.show(a.g, 1400); q.show(b.g, 2700);
    var c = K.card(g, 256, 204, 334, 140, '腹水特点', ['草黄色渗出液，静置自凝', '白细胞 >500×10⁶/L，淋巴细胞为主', 'ADA 升高；SAAG <11 g/L', '普通细菌培养阴性'], { color: C.blue, size: 14.5, tsize: 16.5, gap: 5 }), d = K.card(g, 600, 204, 336, 140, '确诊与治疗', ['腹腔镜活检有确诊价值；广泛粘连不能做', '早期、联合、规律、适量、全程抗结核', '粘连型、干酪型：加强联合，疗程要长'], { color: C.green, size: 14.5, tsize: 16.5, gap: 8 }); q.show(c.g, 4000); q.show(d.g, 5400);
    var gr = K.grid(g, { x: 24, y: 356, cols: [160, 188, 188, 188, 188], rh: 32, hh: 30, size: 13.5, head: ['腹水怎么分', '结核性', '肝硬化', '自发性腹膜炎', '癌性'], hcolor: function (i) { return [null, C.orange, C.green, C.red, C.purple][i]; }, rows: [['SAAG', '<11 g/L', '≥11 g/L', '≥11 g/L', '多 <11 g/L'], ['细胞', '淋巴细胞多', '少', '中性粒 ≥250×10⁶/L', '可见癌细胞'], ['线索', 'ADA 高、低热', '蜘蛛痣、脾大', '肝硬化 + 发热腹痛', '血性、长得快']], color: function (r, c) { return c === 0 ? C.teal : null; } }); gr.cols.forEach(function (k, i) { if (i) q.show(k, 6600 + i * 600); });
    q.show(K.text(g, 480, 512, 'SAAG = 血清白蛋白 − 腹水白蛋白；≥11 g/L 说明有门静脉高压', { size: 15, bold: true, anchor: 'middle', color: C.acc }), 9400);
    q.tick = function (t) { var y = 292 - 40 * Sh.ease((t - 300) / 2200), d2 = 'M66,' + y.toFixed(1), i; for (i = 0; i <= 10; i++) d2 += 'L' + (66 + i * 13.6).toFixed(1) + ',' + (y + 2.5 * Math.sin(t / 240 + i)).toFixed(1); d2 += 'C200,264 190,298 172,320H96C80,298 70,266 66,' + y.toFixed(1) + 'Z'; af.setAttribute('d', d2); };
  }

  var tb = M.tb, ul = M.ul, tip = M.tip, warn = M.warn;
  var HTML = {
    map: '<h2>UC 与 CD</h2>' + tb(['', 'UC', 'CD'], [['部位', '直肠起，<b>连续</b>', '末端回肠，<b>节段</b>'], ['深度', '黏膜、黏膜下层', '<b>全层</b>'], ['大便', '<b>黏液脓血便</b>', '糊状便'], ['病理', '隐窝脓肿', '<b>非干酪样肉芽肿</b>'], ['肠镜', '弥漫浅溃疡、假息肉', '<b>纵行溃疡、鹅卵石样</b>'], ['并发症', '中毒性巨结肠、癌变', '<b>肠梗阻</b>、瘘管']]) + warn('真题', '2024-01 考过克罗恩病的表现和部位'),
    uc: '<h2>溃疡性结肠炎</h2>' + ul(['活动期最重要的表现：<b>黏液脓血便</b>', '左下腹痛，便后缓解，里急后重', '诊断：先排除感染性肠炎，再看肠镜和活检', '重症不做全结肠镜、钡剂灌肠']) + tip('诊断要写全', '临床类型、严重程度、病变范围、分期、并发症'),
    gr: '<h2>分度与用药</h2>' + tb(['', '首选'], [['轻、中度', '<b>5-ASA</b> 3～4 g/d'], ['中度，5-ASA 无效', '口服激素'], ['<b>重度</b>', '<b>静脉激素</b>'], ['激素无效', '英夫利昔单抗、环孢素']]) + warn('真题', '2026-01：“每天 6～8 次”该用什么。看有没有发热、心率快、贫血、血沉快') + tip('维持', '5-ASA、硫唑嘌呤、生物制剂；激素不用于维持'),
    mega: '<h2>中毒性巨结肠</h2>' + ul(['重度 UC 约 5%；<b>横结肠</b>最重', '诱因：<b>低钾、钡灌肠、抗胆碱药、阿片类</b>', '表现：毒血症、腹胀、肠鸣音消失、结肠袋消失', '处理：禁食减压、补钾、激素、抗生素；无效手术']) + warn('真题', '2024-01 考过'),
    cd: '<h2>克罗恩病</h2>' + ul(['腹痛（右下腹）、糊状腹泻、体重下降', '<b>瘘管</b>、<b>肛周病变</b>、右下腹包块', '并发症：<b>肠梗阻</b>最常见', '诱导：激素、生物制剂；维持：硫唑嘌呤、生物制剂；必须戒烟']) + tip('上激素前', '先排除肠结核'),
    itb: '<h2>肠结核</h2>' + ul(['途径：<b>经口</b>（咽下含菌痰）；部位：<b>回盲部</b>', '溃疡型：腹泻 + 结核中毒症状；增生型：便秘 + 包块', '确诊：<b>干酪样坏死性肉芽肿</b>或抗酸杆菌', '治疗：抗结核化疗']) + warn('真题', '2024-01 考过感染途径和好发部位'),
    tbp: '<h2>结核性腹膜炎</h2>' + ul(['中青年女性多；低热、腹痛、腹水、<b>腹壁柔韧感</b>', '腹水：渗出液，淋巴细胞为主，ADA 高，<b>SAAG &lt;11 g/L</b>', '腹腔镜活检可确诊；广泛粘连者禁忌']) + tip('和肝硬化腹水', '肝硬化 SAAG ≥11 g/L')
  };
  var QUIZ = [
    { id: 'map', q: '溃疡性结肠炎最常累及的部位是', o: ['回肠末端', '盲肠', '横结肠', '直肠和乙状结肠', '升结肠'], a: 3, why: '多从直肠开始，向近端连续发展' },
    { id: 'map', q: '最支持克罗恩病的病理改变是', o: ['隐窝脓肿', '杯状细胞减少', '非干酪样肉芽肿', '干酪样肉芽肿', '黏膜弥漫浅溃疡'], a: 2, why: '干酪样肉芽肿见于肠结核' },
    { id: 'map', q: '肠镜见节段性病变、纵行溃疡、鹅卵石样改变。诊断为', o: ['溃疡性结肠炎', '克罗恩病', '肠结核', '阿米巴肠病', '缺血性肠炎'], a: 1, why: '病变之间的黏膜正常' },
    { id: 'uc', q: '溃疡性结肠炎活动期最重要的表现是', o: ['便秘', '黏液脓血便', '右下腹包块', '肛瘘', '呕吐'], a: 1, why: '反映黏膜炎症渗出、糜烂和溃疡' },
    { id: 'uc', q: '重症溃疡性结肠炎，不宜做', o: ['腹部平片', '全结肠镜检查', '粪便培养', '血常规', '限制性乙状结肠镜'], a: 1, why: '可加重病情或诱发中毒性巨结肠' },
    { id: 'gr', q: '女，32 岁，黏液血便每日 2～3 次，无发热，血红蛋白 124 g/L，血沉 12 mm/h。首选', o: ['泼尼松口服', '美沙拉嗪', '硫唑嘌呤', '环孢素', '英夫利昔单抗'], a: 1, why: '轻度溃疡性结肠炎' },
    { id: 'gr', q: '溃疡性结肠炎，血便每日 10 次，体温 38.6 ℃，脉搏 116 次/分，血红蛋白 78 g/L。首选', o: ['美沙拉嗪口服', '静脉甲泼尼龙', '硫唑嘌呤', '洛哌丁胺', '诺氟沙星'], a: 1, why: '重度；禁用止泻药' },
    { id: 'gr', q: '溃疡性结肠炎缓解期，不宜用来长期维持的是', o: ['美沙拉嗪', '硫唑嘌呤', '泼尼松', '维得利珠单抗', '柳氮磺吡啶'], a: 2, why: '激素不能预防复发，副作用大' },
    { id: 'gr', q: '重度溃疡性结肠炎静脉激素治疗 5 天无效。下一步宜用', o: ['加大美沙拉嗪', '英夫利昔单抗或环孢素', '硫唑嘌呤单药', '继续观察 2 周', '甲硝唑'], a: 1, why: '补救治疗；硫唑嘌呤起效慢' },
    { id: 'mega', q: '诱发中毒性巨结肠的因素不包括', o: ['低血钾', '钡剂灌肠', '抗胆碱药', '阿片类止泻药', '美沙拉嗪'], a: 4, why: '前四项都要避免' },
    { id: 'mega', q: '中毒性巨结肠扩张最明显的部位是', o: ['盲肠', '升结肠', '横结肠', '乙状结肠', '直肠'], a: 2, why: '2024-01 考过中毒性巨结肠' },
    { id: 'cd', q: '克罗恩病最常见的并发症是', o: ['中毒性巨结肠', '肠梗阻', '大出血', '癌变', '急性穿孔'], a: 1, why: '其次为腹腔脓肿' },
    { id: 'cd', q: '男，26 岁，右下腹痛、糊状便 1 年，消瘦，有肛瘘。最可能是', o: ['溃疡性结肠炎', '克罗恩病', '肠易激综合征', '急性阑尾炎', '痔'], a: 1, why: '肛周病变 + 右下腹痛' },
    { id: 'itb', q: '肠结核最常见的部位是', o: ['空肠', '回盲部', '横结肠', '乙状结肠', '直肠'], a: 1, why: '2024-01 考过' },
    { id: 'itb', q: '肠结核最主要的感染途径是', o: ['血行播散', '经口感染', '淋巴播散', '盆腔结核直接蔓延', '皮肤接触'], a: 1, why: '咽下含菌痰液（2024-01 考过）' },
    { id: 'itb', q: '对区分肠结核和克罗恩病最有价值的是', o: ['右下腹痛', '腹泻', '肠腔狭窄', '活检见干酪样坏死性肉芽肿', '血沉增快'], a: 3, why: '或找到抗酸杆菌' },
    { id: 'tbp', q: '低热、腹胀 2 个月，腹水 SAAG 7 g/L，淋巴细胞为主，ADA 明显升高。最可能是', o: ['肝硬化腹水', '自发性细菌性腹膜炎', '结核性腹膜炎', '心源性腹水', '缩窄性心包炎'], a: 2, why: 'SAAG <11 g/L 不支持门静脉高压' }
  ];
  K.page({
    title: '炎症性肠病与肠结核图解', sub: '溃结与克罗恩对照、溃结分度和用药、中毒性巨结肠、瘘管与鹅卵石、肠结核鉴别、结核性腹膜炎',
    items: [
      { id: 'map', name: '溃结与克罗恩对照', short: '两病对照', group: '炎症性肠病', cap: '一个连续浅，一个节段深', tourMs: 13000, draw: dMap, html: HTML.map },
      { id: 'uc', name: '溃疡性结肠炎', short: '溃结', group: '炎症性肠病', cap: '黏液脓血便，便后缓解', tourMs: 12500, draw: dUc, html: HTML.uc },
      { id: 'gr', name: '溃结分度与用药', short: '分度用药', group: '炎症性肠病', cap: '轻中度 5-ASA，重度静脉激素', tourMs: 12500, draw: dGr, html: HTML.gr, widget: wUc },
      { id: 'mega', name: '中毒性巨结肠', short: '巨结肠', group: '炎症性肠病', cap: '低钾、钡灌肠、止泻解痉药诱发', tourMs: 12500, draw: dMega, html: HTML.mega },
      { id: 'cd', name: '克罗恩病', short: '克罗恩', group: '炎症性肠病', cap: '纵行溃疡、鹅卵石、瘘管、肠梗阻', tourMs: 12500, draw: dCd, html: HTML.cd },
      { id: 'itb', name: '肠结核', short: '肠结核', group: '结核', cap: '经口、回盲部；干酪样肉芽肿', tourMs: 12500, draw: dItb, html: HTML.itb },
      { id: 'tbp', name: '结核性腹膜炎', short: '腹膜炎', group: '结核', cap: '揉面感；ADA 高，SAAG 低', tourMs: 13000, draw: dTbp, html: HTML.tbp }
    ],
    tableName: '对照表',
    table: '<h2>三个病放一起</h2>' + tb(['', '溃结', '克罗恩', '肠结核'], [['部位', '直肠、乙状结肠', '末端回肠', '回盲部'], ['大便', '黏液脓血', '糊状', '糊状，或便秘'], ['溃疡', '弥漫、浅', '纵行', '环形'], ['肉芽肿', '无', '非干酪样', '干酪样'], ['瘘管、肛周', '少', '多', '少'], ['首选药', '5-ASA；重度激素', '激素、生物制剂', '抗结核药']]) + tip('慢性腹泻题的顺序', '先看有没有脓血，再看部位，最后看有没有结核'),
    quiz: QUIZ
  });
})();
