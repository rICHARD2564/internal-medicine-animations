/* 上消化道出血图解：按人卫《内科学》第 10 版第四篇第二十五章（p460–464）、第十五章（p424–425）整理 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, M = window.Med, C = K.C, BL = '#c0122c';
  function panel(g, x, y, w, h, c) { return S('rect', { x: x, y: y, width: w, height: h, rx: 14, class: c ? null : 'pc', fill: c ? K.mix(c, 7) : undefined, stroke: c ? K.mix(c, 50) : undefined }, g); }

  /* ---------- 1 部位与病因 ---------- */
  function dSrc(g, q) {
    K.title(g, '上消化道：屈氏韧带以上；溃疡第一，曲张最凶', '第 10 版 p460');
    var A = S('g', null, g); panel(A, 24, 54, 372, 346); var s = M.stomach(A, 214, 238, 1.36, {}); S('path', { d: 'M214,362C262,360 306,356 330,330', fill: 'none', stroke: K.mix(C.pink, 70), 'stroke-width': 28, 'stroke-linecap': 'round' }, A); S('path', { d: 'M214,362C262,360 306,356 330,330', fill: 'none', stroke: K.mix(C.pink, 18), 'stroke-width': 23, 'stroke-linecap': 'round' }, A); S('path', { d: 'M318,296L336,322', stroke: C.green, 'stroke-width': 6, 'stroke-linecap': 'round' }, A); K.text(A, 384, 290, '屈氏韧带', { size: 14, bold: true, anchor: 'end', color: C.green, cls: 'halo' }); K.text(A, 384, 384, '以下：小肠、下消化道', { size: 12.5, anchor: 'end', cls: 'halo' });
    var PT = [['bulb', C.orange, 1], ['eso', C.red, 2], ['fundus', C.purple, 3], ['antrum', C.blue, 4], ['cardia', C.teal, 5]], RG = PT.map(function (p) { var a = s.at(p[0]), G = S('g', null, A); S('circle', { cx: a[0], cy: a[1], r: 13, fill: p[1], stroke: '#fff', 'stroke-width': 2 }, G); T(G, a[0], a[1] + 5, '' + p[2], { 'font-size': 14.5, 'font-weight': 800, 'text-anchor': 'middle', fill: 'var(--on)' }); return G; }); q.show(A, 100);
    var L = [['① 消化性溃疡', '第一位；有节律性上腹痛，出血后疼痛减轻', C.orange], ['② 食管胃底静脉曲张', '肝硬化；量大、呕鲜血，死亡率最高', C.red], ['③ 急性糜烂出血性胃炎', '吃止痛药、饮酒、应激（重病、烧伤、脑卒中）', C.purple], ['④ 胃癌等肿瘤', '中老年、消瘦、贫血；多为少量持续', C.blue], ['⑤ 食管贲门黏膜撕裂（Mallory-Weiss）', '先剧烈呕吐或干呕，再呕血（2024-01 考过）', C.teal]]; L.forEach(function (l, i) { var y = 54 + i * 70, G = S('g', null, g); S('rect', { x: 408, y: y, width: 528, height: 63, rx: 12, fill: K.mix(l[2], 9), stroke: K.mix(l[2], 55), 'stroke-width': 1.5 }, G); K.text(G, 424, y + 27, l[0], { size: 17, bold: true, color: l[2] }); K.text(G, 424, y + 50, l[1], { size: 14 }); q.show(G, 700 + i * 1100); q.show(RG[i], 700 + i * 1100); });
    var a = K.card(g, 24, 412, 298, 0, '呕血还是咯血', ['呕血：咖啡色、混食物、酸性、有黑便', '咯血：鲜红、带泡沫、碱性、有痰'], { color: C.amber, size: 13.5, tsize: 15.5, gap: 4 }), b = K.card(g, 330, 412, 298, 0, '假黑便', ['铁剂、铋剂、动物血、炭粉', '隐血试验一测就知道'], { color: C.mut, size: 13.5, tsize: 15.5, gap: 4 }), c = K.card(g, 636, 412, 300, 0, '少见但会考', ['Dieulafoy 病：黏膜下恒径动脉破裂', '胆道出血：腹痛 + 黄疸 + 出血'], { color: C.deep, size: 13.5, tsize: 15.5, gap: 4 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 6800 + i * 800); });
  }

  /* ---------- 2 出血量 ---------- */
  function dVol(g, q) {
    K.title(g, '出血量：5、50、250、400、1000', '第 10 版 p461');
    var A = S('g', null, g); panel(A, 24, 54, 250, 372); var X = 92, Y0 = 84, H = 316, W = 104, ys = function (v) { return Y0 + H - Math.sqrt(v / 1200) * H; }; S('path', { d: 'M' + X + ',' + (Y0 - 8) + 'V' + (Y0 + H - 14) + 'Q' + X + ',' + (Y0 + H) + ' ' + (X + 16) + ',' + (Y0 + H) + 'H' + (X + W - 16) + 'Q' + (X + W) + ',' + (Y0 + H) + ' ' + (X + W) + ',' + (Y0 + H - 14) + 'V' + (Y0 - 8), fill: 'none', stroke: 'var(--mut)', 'stroke-width': 4 }, A); var bl = S('path', { d: '', fill: BL }, A), vt = K.text(A, X + W / 2, Y0 + H + 20, '', { size: 15, bold: true, anchor: 'middle', color: C.red }); q.show(A, 100);
    var L = [[5, '粪便隐血阳性', C.green], [50, '黑便', C.mut], [250, '胃内积血 → 呕血', C.amber], [400, '头晕、心悸、乏力', C.orange], [1000, '休克；可有暗红色血便', C.red]], RW = []; L.forEach(function (l, i) { var y = ys(l[0]), y2 = [398, 338, 264, 194, 92][i], G = S('g', null, g); S('path', { d: 'M' + (X + W) + ',' + y.toFixed(1) + 'L286,' + y2, stroke: l[2], 'stroke-width': 1.8, 'stroke-dasharray': '5 4', fill: 'none' }, G); S('rect', { x: 286, y: y2 - 26, width: 300, height: 52, rx: 12, fill: K.mix(l[2], 10), stroke: l[2], 'stroke-width': 1.7 }, G); K.text(G, 300, y2 + 7, '>' + l[0] + ' ml', { size: 19, bold: true, color: l[2] === C.mut ? undefined : l[2] }); K.text(G, 576, y2 + 6, l[1], { size: 14.5, bold: true, anchor: 'end' }); q.show(G, 600 + i * 1000); RW.push(G); });
    var c = K.card(g, 598, 54, 338, 0, '看循环估计出血多少', ['卧位变坐位：收缩压掉 15～20，心率快 10 次 → 血容量已经不足', '收缩压 <90、心率 >120、湿冷、烦躁 → 严重大出血、休克'], { color: C.red, size: 14, tsize: 16, gap: 6 }), d = K.card(g, 598, c.bottom + 10, 338, 0, '输血三条（2024-01 考过）', ['收缩压 <90，或比基础值降 >30 mmHg', '心率 >120 次/分', '血红蛋白 <70 g/L', '有心血管病的，阈值适当提高'], { color: C.acc, size: 14.5, tsize: 16, gap: 6 }), e = K.card(g, 598, d.bottom + 10, 338, 0, '早期血红蛋白会骗人', ['刚出血时可以正常，3～4 小时后才下降', '24～72 小时稀释到最低'], { color: C.blue, size: 14, tsize: 16, gap: 6 }); q.show(c.g, 3600); q.show(d.g, 5200); q.show(e.g, 6800);
    var f = K.card(g, 24, 440, 562, 0, null, ['一次 <400 ml 一般没有全身症状', '黑便要排 3 天才干净，所以有黑便不等于还在出血'], { color: C.teal, size: 14.5, gap: 4 }); q.show(f.g, 8200);
    q.tick = function (t) { var v = Math.min(1150, 1150 * Math.pow(Sh.clamp((t - 300) / 5400, 0, 1), 2)), y = ys(v), i, d2 = 'M' + (X + 2) + ',' + y.toFixed(1); for (i = 0; i <= 8; i++) d2 += 'L' + (X + 2 + i * (W - 4) / 8).toFixed(1) + ',' + (y + (v > 4 ? 2 * Math.sin(t / 200 + i) : 0)).toFixed(1); d2 += 'V' + (Y0 + H - 14) + 'Q' + (X + W - 2) + ',' + (Y0 + H - 2) + ' ' + (X + W - 16) + ',' + (Y0 + H - 2) + 'H' + (X + 16) + 'Q' + (X + 2) + ',' + (Y0 + H - 2) + ' ' + (X + 2) + ',' + (Y0 + H - 14) + 'Z'; bl.setAttribute('d', d2); vt.textContent = '约 ' + Math.round(v / 10) * 10 + ' ml'; };
  }
  var wTx = M.calc({
    title: '要不要输红细胞', note: '第 10 版 p462：收缩压 <90 或较基础值降 >30 mmHg；心率 >120；血红蛋白 <70 g/L',
    fields: [{ k: 's', label: '现在收缩压', t: 'num', v: 86, min: 30, max: 240, step: 1, unit: 'mmHg' }, { k: 'b', label: '平时收缩压', t: 'num', v: 128, min: 70, max: 240, step: 1, unit: 'mmHg' }, { k: 'p', label: '心率', t: 'num', v: 124, min: 30, max: 220, step: 1, unit: '次/分' }, { k: 'h', label: '血红蛋白', t: 'num', v: 82, min: 20, max: 200, step: 1, unit: 'g/L' }, { k: 'c', label: '肝硬化静脉曲张出血', t: 'chk', v: true }],
    run: function (v) { var r = []; if (v.s < 90 || v.b - v.s > 30) r.push('血压'); if (v.p > 120) r.push('心率'); if (v.h < 70) r.push('血红蛋白'); return (r.length ? '<b>有输血指征</b>（' + r.join('、') + '）' : '<b>暂无输血指征</b>：先补液，复查血常规') + (v.c ? '<br>曲张静脉出血：血容量够用就好，血红蛋白维持在 70～80 g/L，别输过头' : ''); }
  });

  /* ---------- 3 还在出血吗 ---------- */
  function dGo(g, q) {
    K.title(g, '止住了没有：看五条，别只看黑便', '第 10 版 p461');
    var ch = K.chart(g, { x: 72, y: 84, w: 420, h: 196, x0: 0, x1: 120, y0: 0, y1: 100, xticks: [[0, '出血'], [24, '24 h'], [48, '48 h'], [72, '72 h'], [96, '第 4 天'], [120, '']], yticks: [], tsize: 12.5, series: [{ pts: [[0, 88], [3, 86], [12, 66], [24, 52], [48, 42], [72, 40], [96, 43], [120, 49]], color: C.red, width: 4, label: '血红蛋白', lpos: [96, 32] }, { pts: [[0, 14], [6, 30], [24, 74], [40, 80], [60, 58], [80, 30], [96, 17], [120, 13]], color: C.amber, width: 4, label: '血尿素氮', lpos: [40, 90] }, { pts: [[0, 8], [12, 14], [24, 30], [72, 56], [100, 62], [120, 54]], color: C.blue, width: 3, dash: '7 6', label: '网织红细胞', lpos: [88, 70] }] }); K.text(g, 24, 70, '一次出血后指标怎么走（止住的情况）', { size: 14, bold: true });
    var c = K.card(g, 510, 54, 426, 0, '五条说明还在出血', ['反复呕血，黑便次数增多、变稀变红，肠鸣音活跃', '补液输血后循环没好转，或好了又坏', '血红蛋白、红细胞、血细胞比容继续降', '补液够、尿量够，尿素氮还是不降或又升', '胃管里抽出新鲜血'], { color: C.red, size: 14.5, tsize: 16.5, gap: 8 }); c.rect.setAttribute('height', 236); q.show(c.g, 2400);
    var K3 = [['尿素氮为什么会高', '血在肠子里被消化吸收：肠源性氮质血症；数小时上升，24～48 小时到顶，3～4 天恢复，一般 ≤14.3 mmol/L', C.amber], ['低热', '24 小时内可有低热，持续数日到 1 周；别急着用抗生素', C.orange], ['白细胞、网织红', '出血 24 小时内网织红细胞就升高；停止后逐渐恢复', C.blue]]; K3.forEach(function (k, i) { var cc = K.card(g, 24 + i * 306, 326, i === 2 ? 300 : 298, 104, k[0], k[1], { color: k[2], size: 14, tsize: 16 }); q.show(cc.g, 5000 + i * 900); });
    var e = K.card(g, 24, 442, 912, 0, null, ['死亡风险高：>65 岁、有心肺肝肾或脑血管病、出血量大或反复出血、静脉曲张出血伴肝衰竭、溃疡底部见裸露血管', '肠道积血约 3 天排完，所以单看黑便不能说没止住'], { color: C.acc, size: 14.5, gap: 5 }); q.show(e.g, 8200);
    q.tick = function (t) { ch.to((t - 300) / 4200 * 120, false); };
  }

  /* ---------- 4 抢救流程 ---------- */
  function dEm(g, q) {
    K.title(g, '抢救顺序：先抗休克，再找出血点', '第 10 版 p462–463');
    var ST = [['1 躺下、保气道', '头偏一侧防窒息；禁食、吸氧、监护、记尿量', C.blue], ['2 开两条静脉，补液', '先平衡液，同时查血型配血；尿量 >0.5 ml/(kg·h)', C.green], ['3 该输血就输', '收缩压 <90、心率 >120、血红蛋白 <70', C.red], ['4 静脉 PPI', '胃内 pH >6 血小板才能聚集', C.orange], ['5 急诊胃镜', '循环稳定后 12～24 小时内；诊断和止血一起做', C.purple], ['6 还止不住', '介入栓塞 → 手术', C.deep]]; ST.forEach(function (s, i) { var x = 24 + (i % 3) * 306, y = 54 + Math.floor(i / 3) * 104, w = i % 3 === 2 ? 300 : 298, G = S('g', null, g); S('rect', { x: x, y: y, width: w, height: 90, rx: 14, fill: K.mix(s[2], 10), stroke: s[2], 'stroke-width': 1.8 }, G); K.text(G, x + 16, y + 32, s[0], { size: 18, bold: true, color: s[2] }); K.para(G, x + 16, y + 56, s[1], { size: 14, width: w - 32 }); q.show(G, 300 + i * 1000); });
  /* ---------- 管壁各层的组织学纹理：黏膜（隐窝）、黏膜下层（胶原、小血管）、肌层（内环外纵）、浆膜、尿路上皮、脂肪 ---------- */
  function plLayer(g, kind, x, y, w, h, o) {
    o = o || {}; var A = window.Atlas, mx = A.mx, DK = A.DK, id = 'gl' + (plLayer.n = (plLayer.n || 0) + 1), sd = Math.round(x * 3 + y * 7 + w) % 997 + 3, i, j, a = '', b = '', c = '', d = '', cx, cy;
    function R() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } R(); R(); function n(v) { return v.toFixed(1); }
    function wave(yy, amp, len) { var s = 'M' + n(x - 6) + ',' + n(yy), k; for (k = x - 6; k < x + w + 6; k += len) s += ' q' + n(len / 4) + ',' + n(-amp) + ' ' + n(len / 2) + ',0 t' + n(len / 2) + ',0'; return s + ' '; }
    var G = S('g', { class: 'flat' }, g); S('rect', { x: x, y: y, width: w, height: h }, S('clipPath', { id: id }, G)); var I = S('g', { 'clip-path': 'url(#' + id + ')' }, G), MU = 'var(--muc)', SU = o.c || 'var(--sub)', MS = 'var(--mus)', q = function (col) { S('rect', { x: x, y: y, width: w, height: h, fill: col }, I); };
    if (kind === 'muc') {
      q(MU); var st = Math.max(8, Math.min(17, h * .44)), dp = h * .7;
      for (cx = x + st * .5; cx < x + w + st; cx += st) { var e = (R() - .5) * st * .14, z = dp * (.9 + R() * .16); a += 'M' + n(cx) + ',' + n(y - 1) + ' q' + n(e) + ',' + n(z * .5) + ' ' + n(e) + ',' + n(z) + ' '; b += 'M' + n(cx - st * .27) + ',' + n(y + 2) + ' q' + n(e) + ',' + n(z * .5) + ' ' + n(e) + ',' + n(z) + ' M' + n(cx + st * .27) + ',' + n(y + 2) + ' q' + n(e) + ',' + n(z * .5) + ' ' + n(e) + ',' + n(z) + ' '; }
      A.line(I, a, mx(MU, 70, '#fff1ea'), st * .72); var t = A.line(I, b, '#5a2f5e', Math.max(1.3, st * .13), .85); t.setAttribute('stroke-dasharray', n(st * .16) + ' ' + n(st * .2)); t.setAttribute('stroke-linecap', 'butt'); A.line(I, a, mx(MU, 40, DK), Math.max(.8, st * .1), .75);
      A.line(I, 'M' + x + ',' + (y + 1) + ' H' + (x + w), mx(MU, 62, '#fff1ea'), 2.6, .9); A.line(I, wave(y + h - 1.6, .8, 26), mx(MS, 70, DK), 2.2, .8);
    } else if (kind === 'sub') {
      q(SU); for (i = 0; i < Math.max(3, h / 5); i++) a += wave(y + (i + .5) * h / Math.max(3, h / 5) + (R() - .5) * 2, 1.4 + R() * 1.8, 22 + R() * 20); A.line(I, a, mx(SU, 66, DK), .9, .5); A.line(I, a, '#fff', .7, .22).setAttribute('transform', 'translate(0,1.4)');
      for (i = 0; i < w * h / 1500 + 1; i++) { cx = x + 10 + R() * (w - 20); cy = y + h * (.3 + R() * .4); var r = Math.min(h * .24, 3 + R() * 3); if (o.skip && o.skip(cx, cy)) continue; if (i % 2) { S('ellipse', { cx: n(cx), cy: n(cy), rx: n(r * 1.5), ry: n(r * .86), fill: mx('var(--vein)', 72, DK), stroke: mx(SU, 50, DK), 'stroke-width': .9 }, I); } else { S('circle', { cx: n(cx), cy: n(cy), r: n(r), fill: mx('var(--blood)', 80, DK), stroke: mx('var(--blood)', 44, '#f2c9bb'), 'stroke-width': n(r * .42) }, I); } }
    } else if (kind === 'mus') {
      q(MS); var m = y + h * .58, sp = 4.4; for (cy = y + 3; cy < m - 1; cy += sp) for (cx = x + (Math.round((cy - y) / sp) % 2) * 5; cx < x + w; cx += 10.5) a += 'M' + n(cx + R() * 2) + ',' + n(cy + (R() - .5) * 1.4) + 'h' + n(4 + R() * 3); A.line(I, a, mx(MS, 62, DK), 2.3, .5); A.line(I, a, mx(MS, 60, '#ffd9c8'), .8, .42).setAttribute('transform', 'translate(-.4,-.9)');
      for (cy = m + 3; cy < y + h; cy += 3.8) b += wave(cy, .7, 46 + R() * 20); A.line(I, b, mx(MS, 58, DK), 1.2, .5); A.line(I, wave(m, .7, 40), mx(SU, 60, MS), 2, .8);
      for (i = 0; i < w / 70; i++) c += 'M' + n(x + 20 + i * 70 + R() * 20) + ',' + n(m) + 'h' + n(5 + R() * 5); A.line(I, c, '#d9b46a', 3.4, .85);
    } else if (kind === 'ser') {
      q('var(--ser)'); for (cx = x; cx < x + w; cx += 7) a += 'M' + n(cx + R() * 3) + ',' + n(y + h * (.3 + R() * .3)) + 'h' + n(3 + R() * 3); A.line(I, a, mx('var(--ser)', 60, DK), 1, .5); A.line(I, 'M' + x + ',' + (y + h - .8) + ' H' + (x + w), mx('var(--ser)', 60, '#fff'), 1.6, .8);
    } else if (kind === 'uro') {   // 尿路上皮：几层细胞核，表面是大的伞细胞
      q(MU); var rows = Math.max(3, Math.round(h / 6)); for (j = 0; j < rows; j++) for (cx = x + (j % 2) * 4 + 2; cx < x + w; cx += j ? 8 : 15) (j ? (a += 'M' + n(cx + R() * 2) + ',' + n(y + (j + .55) * h / rows + (R() - .5)) + 'h2.4 ') : (b += 'M' + n(cx + 4) + ',' + n(y + h / rows * .5) + 'h4 ')); A.line(I, a, '#5a2f5e', 2.6, .8); A.line(I, b, '#5a2f5e', 3, .75);
      for (cx = x; cx < x + w; cx += 15) c += 'M' + n(cx) + ',' + n(y - 1) + 'v' + n(h / rows) + ' '; A.line(I, c, mx(MU, 58, DK), .9, .6); A.line(I, 'M' + x + ',' + (y + h - .6) + 'H' + (x + w), mx(MU, 48, DK), 1.4, .8);
    } else if (kind === 'fat') {
      var F = o.c || 'var(--fat)'; q(mx(F, 74, DK)); for (cy = y + 3; cy < y + h + 6; cy += 8.4) for (cx = x + (Math.round((cy - y) / 8.4) % 2) * 5; cx < x + w + 6; cx += 10) { var rr = 4.3 + R() * 1.1; a += 'M' + n(cx - rr) + ',' + n(cy) + 'a' + n(rr) + ',' + n(rr * .86) + ' 0 1 0 ' + n(rr * 2) + ',0a' + n(rr) + ',' + n(rr * .86) + ' 0 1 0 ' + n(-rr * 2) + ',0Z'; } S('path', { d: a, fill: F, stroke: mx(F, 58, DK), 'stroke-width': .8 }, I);
    } else if (kind === 'lp') {   // 疏松结缔组织
      q(SU); for (i = 0; i < 7; i++) a += wave(y + 4 + i * (h - 6) / 6.5, 2.6 + R() * 2, 40 + R() * 26); A.line(I, a, mx(SU, 70, DK), 1.1, .45); for (i = 0; i < w / 34; i++) b += 'M' + n(x + 12 + i * 34 + R() * 16) + ',' + n(y + 8 + R() * (h - 16)) + 'l6,' + n((R() - .5) * 3); A.line(I, b, '#6b4a7a', 2.8, .5);
    }
    if (o.edge !== false) { A.line(G, 'M' + x + ',' + y + ' H' + (x + w), mx(DK, 60, 'transparent'), 1, .3); } A.soft(I, 'M' + (x - 4) + ',' + (y + h) + ' H' + (x + w + 4), DK, Math.min(9, h * .3), .2, 2.4); return G;
  }
  // 溃疡、坏死腔：不整齐的边缘、坏死苔、内侧暗
  function plUlcer(g, d, o) { o = o || {}; var A = window.Atlas; S('path', { d: d, fill: 'none', stroke: A.mx('var(--ulc)', 40, '#d6b87a'), 'stroke-width': 5, 'stroke-linejoin': 'round', class: 'flat' }, g); return A.solid(g, d, o.c || 'var(--ulc)', { ao: o.ao || 10, aoo: .6, rim: 1.4, sw: 1.2, edge: A.mx('#a3557a', 60, A.DK) }); }
    var P = S('g', null, g); panel(P, 24, 266, 450, 158); K.text(P, 40, 292, '溃疡出血的内镜止血', { size: 16, bold: true, color: C.purple }); plLayer(P, 'muc', 40, 356, 200, 20); plLayer(P, 'sub', 40, 376, 200, 17); plLayer(P, 'mus', 40, 393, 200, 19); (function () { var A = window.Atlas; plUlcer(P, 'M108,354 C112,376 122,391 140,391 C158,391 168,376 172,354 C160,358 120,358 108,354 Z', { ao: 9 }); A.tube(P, 'M140,412 V382', 8, BL); A.solid(P, 'M134,384 C134,374 136,370 140,368 C144,370 146,374 146,384 Z', '#c8423c', { ao: 3, rim: 1.2, sw: .8 }); A.line(P, 'M112,372 q5,4 3,9 M168,372 q-5,4 -3,9 M124,384 q4,2 8,1', '#d6b87a', 2, .6); })(); var jet = []; for (var i = 0; i < 9; i++) jet.push(S('circle', { r: 3.4, fill: BL }, P)); var clip = S('g', null, P); window.Atlas.tube(clip, 'M140,304V320', 9, '#aebac2'); window.Atlas.tube(clip, 'M140,316L128,334L135,362', 5, '#d3dce1', { cap: 'round' }); window.Atlas.tube(clip, 'M140,316L152,334L145,362', 5, '#d3dce1', { cap: 'round' }); K.para(P, 262, 322, '注射：1:10000 肾上腺素', { size: 14, width: 200 }); K.para(P, 262, 346, '热凝：电凝、氩气', { size: 14, width: 200 }); K.para(P, 262, 370, '机械：止血夹', { size: 14, width: 200 }); K.para(P, 262, 394, '注射 + 另一种，效果更好', { size: 14, bold: true, width: 200 }); q.show(P, 6000);
    var gr = K.grid(g, { x: 484, y: 266, cols: [156, 98, 198], rh: 32, hh: 30, size: 14, head: ['胃镜看到', '再出血', '处理'], rows: [['活动性动脉出血', '90%', '内镜止血 + PPI'], ['裸露血管', '50%', '内镜止血 + PPI'], ['附着血凝块', '25%～30%', 'PPI，必要时内镜'], ['干净的溃疡底', '<5%', 'PPI']], color: function (r, c) { return c === 1 ? [C.red, C.orange, C.amber, C.green][r] : null; } }); gr.rows.forEach(function (r, i2) { q.show(r, 6900 + i2 * 400); }); q.show(gr.cols[1], 6800); q.show(gr.cols[2], 6800);
    var e = K.card(g, 24, 436, 912, 0, null, ['约 80% 的溃疡出血能自己停。急性期停用阿司匹林和其他止痛药；冠心病要用抗血小板药的，尽快恢复并合用 PPI', '出血急性期不做钡餐：查不清，还会耽误内镜和造影'], { color: C.acc, size: 14.5, gap: 5 }); q.show(e.g, 8800);
    q.tick = function (t) { var cl = Sh.ease((t - 8200) / 900); clip.setAttribute('transform', 'translate(0,' + (-11 + 11 * cl).toFixed(1) + ')'); clip.setAttribute('opacity', t < 7600 ? 0 : 1); jet.forEach(function (d, k) { var u = ((t / 900 + k / 9) % 1), s = k % 2 ? 1 : -1; d.setAttribute('cx', (140 + s * u * 34).toFixed(1)); d.setAttribute('cy', (354 - Math.sin(u * Math.PI) * 38 + u * 10).toFixed(1)); d.setAttribute('opacity', cl > .8 || u > .92 ? 0 : 1); }); };
  }

  /* ---------- 5 静脉曲张出血 ---------- */
  function dEvb(g, q) {
    K.title(g, '曲张静脉破裂：降门脉压的药 + 内镜套扎', '第 10 版 p424–425');
    var A = S('g', null, g); panel(A, 24, 54, 262, 334); K.text(A, 40, 80, '三腔二囊管', { size: 16, bold: true, color: C.red }); var AX = window.Atlas, SD = 'M136,90 V214 C130,232 108,238 100,262 C90,302 116,346 160,350 C214,352 246,316 244,270 C242,236 222,222 196,224 C182,224 176,218 176,206 V90', SW = S('g', { class: 'flat' }, A); S('path', { d: SD, fill: 'none', stroke: AX.mx('var(--musc)', 50, AX.DK), 'stroke-width': 15 }, SW); S('path', { d: SD, fill: 'none', stroke: 'var(--musc)', 'stroke-width': 12.500 }, SW); S('path', { d: SD, fill: 'none', stroke: 'var(--muc)', 'stroke-width': 5 }, SW); var SI = AX.solid(SW, SD + ' Z', AX.mx('var(--muc)', 46, AX.DK), { ao: 24, aoo: .5, rim: 0, sw: 0 }); AX.line(SI.inner, 'M112,262 C104,296 126,334 162,338 M126,258 C120,290 138,322 166,326 M232,268 C236,304 208,336 174,338 M218,262 C222,294 200,322 176,326 M204,240 C214,246 222,254 226,264', AX.mx('var(--muc)', 74, '#fff'), 3.4, .35); ['M142,150 C148,166 138,178 146,194 C150,206 142,214 138,222', 'M170,146 C164,162 174,176 166,192 C162,204 172,212 180,222 C190,232 204,230 214,240'].forEach(function (d) { AX.tube(SI.inner, d, 5, 'var(--vein)', { cap: 'round' }); }); S('path', { d: 'M156,84V318', stroke: '#e8d9a0', 'stroke-width': 7 }, A); var bE = S('ellipse', { cx: 156, cy: 160, rx: 4, ry: 44, fill: K.mix(C.blue, 45), stroke: C.blue, 'stroke-width': 2 }, A), bG = S('ellipse', { cx: 156, cy: 254, rx: 4, ry: 4, fill: K.mix(C.green, 45), stroke: C.green, 'stroke-width': 2 }, A); S('path', { d: 'M156,84V318', stroke: '#e8d9a0', 'stroke-width': 3 }, A); var t1 = K.text(A, 196, 140, '食管囊', { size: 13.5, bold: true, color: C.blue, cls: 'halo' }), t1b = K.text(A, 196, 158, '35～45', { size: 13.5, bold: true, color: C.blue, cls: 'halo' }), t2 = K.text(A, 34, 224, '胃囊', { size: 13.5, bold: true, color: C.green, cls: 'halo' }), t2b = K.text(A, 34, 242, '50～70', { size: 13.5, bold: true, color: C.green, cls: 'halo' }); K.text(A, 155, 378, '单位 mmHg；先胃囊，后食管囊', { size: 12.5, bold: true, anchor: 'middle' }); q.show(A, 100); [t1, t1b].forEach(function (x) { q.show(x, 3800); }); [t2, t2b].forEach(function (x) { q.show(x, 1800); });
    var ST = [['① 扩容、限制性输血', '血容量够用就行，血红蛋白 70～80 g/L；输多了门脉压又升', C.green], ['② 降门脉压的药（最先用）', '生长抑素 250 μg 静推，再 250 μg/h；或奥曲肽、特利加压素', C.red], ['③ 三代头孢', '减少感染，也减少再出血', C.amber], ['④ 急诊内镜', '食管曲张套扎；胃底曲张注射组织胶', C.purple], ['⑤ 止不住：TIPS', '大出血 72 小时内，最好 24 小时内', C.blue], ['⑥ 三腔二囊管：过渡', '一般 ≤24 小时，防黏膜坏死、窒息', C.orange]]; ST.forEach(function (s, i) { var y = 54 + i * 56, G = S('g', null, g); S('rect', { x: 298, y: y, width: 638, height: 50, rx: 11, fill: K.mix(s[2], 9), stroke: K.mix(s[2], 58), 'stroke-width': 1.5 }, G); K.text(G, 314, y + 32, s[0], { size: 15.5, bold: true, color: s[2] }); K.text(G, 924, y + 31, s[1], { size: 13.5, anchor: 'end' }); q.show(G, 700 + i * 1000); });
    var a = K.card(g, 24, 400, 450, 0, '别忘了后面这一步', ['清肠道积血：乳果糖口服，生理盐水或弱酸液灌肠', '防肝性脑病，禁肥皂水'], { color: C.teal, size: 14.5, tsize: 16, gap: 4 }), b = K.card(g, 484, 400, 452, 0, '2026-07 大题', ['诊断写全：乙肝肝硬化失代偿期、食管胃底静脉曲张破裂出血、失血性休克或贫血', '治疗按这六步写'], { color: C.acc, size: 14.5, tsize: 16, gap: 4 }); K.equalize([a, b]); q.show(a.g, 7200); q.show(b.g, 8400);
    q.tick = function (t) { var k1 = Sh.ease((t - 1000) / 1400), k2 = Sh.ease((t - 3000) / 1400); bG.setAttribute('rx', (4 + 38 * k1).toFixed(1)); bG.setAttribute('ry', (4 + 26 * k1).toFixed(1)); bE.setAttribute('rx', (4 + 15 * k2).toFixed(1)); bE.setAttribute('opacity', k2 > .02 ? 1 : 0); };
  }

  /* ---------- 6 预防 ---------- */
  /* ---------- 管壁各层的组织学纹理：黏膜（隐窝）、黏膜下层（胶原、小血管）、肌层（内环外纵）、浆膜、尿路上皮、脂肪 ---------- */
  function plLayer(g, kind, x, y, w, h, o) {
    o = o || {}; var A = window.Atlas, mx = A.mx, DK = A.DK, id = 'gl' + (plLayer.n = (plLayer.n || 0) + 1), sd = Math.round(x * 3 + y * 7 + w) % 997 + 3, i, j, a = '', b = '', c = '', d = '', cx, cy;
    function R() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } R(); R(); function n(v) { return v.toFixed(1); }
    function wave(yy, amp, len) { var s = 'M' + n(x - 6) + ',' + n(yy), k; for (k = x - 6; k < x + w + 6; k += len) s += ' q' + n(len / 4) + ',' + n(-amp) + ' ' + n(len / 2) + ',0 t' + n(len / 2) + ',0'; return s + ' '; }
    var G = S('g', { class: 'flat' }, g); S('rect', { x: x, y: y, width: w, height: h }, S('clipPath', { id: id }, G)); var I = S('g', { 'clip-path': 'url(#' + id + ')' }, G), MU = 'var(--muc)', SU = o.c || 'var(--sub)', MS = 'var(--mus)', q = function (col) { S('rect', { x: x, y: y, width: w, height: h, fill: col }, I); };
    if (kind === 'muc') {
      q(MU); var st = Math.max(8, Math.min(17, h * .44)), dp = h * .7;
      for (cx = x + st * .5; cx < x + w + st; cx += st) { var e = (R() - .5) * st * .14, z = dp * (.9 + R() * .16); a += 'M' + n(cx) + ',' + n(y - 1) + ' q' + n(e) + ',' + n(z * .5) + ' ' + n(e) + ',' + n(z) + ' '; b += 'M' + n(cx - st * .27) + ',' + n(y + 2) + ' q' + n(e) + ',' + n(z * .5) + ' ' + n(e) + ',' + n(z) + ' M' + n(cx + st * .27) + ',' + n(y + 2) + ' q' + n(e) + ',' + n(z * .5) + ' ' + n(e) + ',' + n(z) + ' '; }
      A.line(I, a, mx(MU, 70, '#fff1ea'), st * .72); var t = A.line(I, b, '#5a2f5e', Math.max(1.3, st * .13), .85); t.setAttribute('stroke-dasharray', n(st * .16) + ' ' + n(st * .2)); t.setAttribute('stroke-linecap', 'butt'); A.line(I, a, mx(MU, 40, DK), Math.max(.8, st * .1), .75);
      A.line(I, 'M' + x + ',' + (y + 1) + ' H' + (x + w), mx(MU, 62, '#fff1ea'), 2.6, .9); A.line(I, wave(y + h - 1.6, .8, 26), mx(MS, 70, DK), 2.2, .8);
    } else if (kind === 'sub') {
      q(SU); for (i = 0; i < Math.max(3, h / 5); i++) a += wave(y + (i + .5) * h / Math.max(3, h / 5) + (R() - .5) * 2, 1.4 + R() * 1.8, 22 + R() * 20); A.line(I, a, mx(SU, 66, DK), .9, .5); A.line(I, a, '#fff', .7, .22).setAttribute('transform', 'translate(0,1.4)');
      for (i = 0; i < w * h / 1500 + 1; i++) { cx = x + 10 + R() * (w - 20); cy = y + h * (.3 + R() * .4); var r = Math.min(h * .24, 3 + R() * 3); if (o.skip && o.skip(cx, cy)) continue; if (i % 2) { S('ellipse', { cx: n(cx), cy: n(cy), rx: n(r * 1.5), ry: n(r * .86), fill: mx('var(--vein)', 72, DK), stroke: mx(SU, 50, DK), 'stroke-width': .9 }, I); } else { S('circle', { cx: n(cx), cy: n(cy), r: n(r), fill: mx('var(--blood)', 80, DK), stroke: mx('var(--blood)', 44, '#f2c9bb'), 'stroke-width': n(r * .42) }, I); } }
    } else if (kind === 'mus') {
      q(MS); var m = y + h * .58, sp = 4.4; for (cy = y + 3; cy < m - 1; cy += sp) for (cx = x + (Math.round((cy - y) / sp) % 2) * 5; cx < x + w; cx += 10.5) a += 'M' + n(cx + R() * 2) + ',' + n(cy + (R() - .5) * 1.4) + 'h' + n(4 + R() * 3); A.line(I, a, mx(MS, 62, DK), 2.3, .5); A.line(I, a, mx(MS, 60, '#ffd9c8'), .8, .42).setAttribute('transform', 'translate(-.4,-.9)');
      for (cy = m + 3; cy < y + h; cy += 3.8) b += wave(cy, .7, 46 + R() * 20); A.line(I, b, mx(MS, 58, DK), 1.2, .5); A.line(I, wave(m, .7, 40), mx(SU, 60, MS), 2, .8);
      for (i = 0; i < w / 70; i++) c += 'M' + n(x + 20 + i * 70 + R() * 20) + ',' + n(m) + 'h' + n(5 + R() * 5); A.line(I, c, '#d9b46a', 3.4, .85);
    } else if (kind === 'ser') {
      q('var(--ser)'); for (cx = x; cx < x + w; cx += 7) a += 'M' + n(cx + R() * 3) + ',' + n(y + h * (.3 + R() * .3)) + 'h' + n(3 + R() * 3); A.line(I, a, mx('var(--ser)', 60, DK), 1, .5); A.line(I, 'M' + x + ',' + (y + h - .8) + ' H' + (x + w), mx('var(--ser)', 60, '#fff'), 1.6, .8);
    } else if (kind === 'uro') {   // 尿路上皮：几层细胞核，表面是大的伞细胞
      q(MU); var rows = Math.max(3, Math.round(h / 6)); for (j = 0; j < rows; j++) for (cx = x + (j % 2) * 4 + 2; cx < x + w; cx += j ? 8 : 15) (j ? (a += 'M' + n(cx + R() * 2) + ',' + n(y + (j + .55) * h / rows + (R() - .5)) + 'h2.4 ') : (b += 'M' + n(cx + 4) + ',' + n(y + h / rows * .5) + 'h4 ')); A.line(I, a, '#5a2f5e', 2.6, .8); A.line(I, b, '#5a2f5e', 3, .75);
      for (cx = x; cx < x + w; cx += 15) c += 'M' + n(cx) + ',' + n(y - 1) + 'v' + n(h / rows) + ' '; A.line(I, c, mx(MU, 58, DK), .9, .6); A.line(I, 'M' + x + ',' + (y + h - .6) + 'H' + (x + w), mx(MU, 48, DK), 1.4, .8);
    } else if (kind === 'fat') {
      var F = o.c || 'var(--fat)'; q(mx(F, 74, DK)); for (cy = y + 3; cy < y + h + 6; cy += 8.4) for (cx = x + (Math.round((cy - y) / 8.4) % 2) * 5; cx < x + w + 6; cx += 10) { var rr = 4.3 + R() * 1.1; a += 'M' + n(cx - rr) + ',' + n(cy) + 'a' + n(rr) + ',' + n(rr * .86) + ' 0 1 0 ' + n(rr * 2) + ',0a' + n(rr) + ',' + n(rr * .86) + ' 0 1 0 ' + n(-rr * 2) + ',0Z'; } S('path', { d: a, fill: F, stroke: mx(F, 58, DK), 'stroke-width': .8 }, I);
    } else if (kind === 'lp') {   // 疏松结缔组织
      q(SU); for (i = 0; i < 7; i++) a += wave(y + 4 + i * (h - 6) / 6.5, 2.6 + R() * 2, 40 + R() * 26); A.line(I, a, mx(SU, 70, DK), 1.1, .45); for (i = 0; i < w / 34; i++) b += 'M' + n(x + 12 + i * 34 + R() * 16) + ',' + n(y + 8 + R() * (h - 16)) + 'l6,' + n((R() - .5) * 3); A.line(I, b, '#6b4a7a', 2.8, .5);
    }
    if (o.edge !== false) { A.line(G, 'M' + x + ',' + y + ' H' + (x + w), mx(DK, 60, 'transparent'), 1, .3); } A.soft(I, 'M' + (x - 4) + ',' + (y + h) + ' H' + (x + w + 4), DK, Math.min(9, h * .3), .2, 2.4); return G;
  }
  // 溃疡、坏死腔：不整齐的边缘、坏死苔、内侧暗
  function plUlcer(g, d, o) { o = o || {}; var A = window.Atlas; S('path', { d: d, fill: 'none', stroke: A.mx('var(--ulc)', 40, '#d6b87a'), 'stroke-width': 5, 'stroke-linejoin': 'round', class: 'flat' }, g); return A.solid(g, d, o.c || 'var(--ulc)', { ao: o.ao || 10, aoo: .6, rim: 1.4, sw: 1.2, edge: A.mx('#a3557a', 60, A.DK) }); }
  function dPrev(g, q) {
    K.title(g, '没出过血防第一次，出过血防第二次', '第 10 版 p424–425');
    var D = [['一级预防：有曲张、没出过血', C.green, ['治原发病：抗乙肝病毒、戒酒', '非选择性 β 受体拮抗剂：普萘洛尔、卡维地洛', '中度以上曲张可以套扎']], ['二级预防：出过血', C.red, ['出血后第 6 天就要开始；不防的话 60% 会再出血', 'β 受体拮抗剂 + 定期内镜套扎', '或 TIPS（分流道每 3～6 个月查一次）']]]; D.forEach(function (d, i) { var c = K.card(g, 24 + i * 460, 54, 452, 148, d[0], d[2], { color: d[1], size: 15, tsize: 17.5, gap: 9 }); q.show(c.g, 300 + i * 1800); });
    // 套扎动画
    var A = S('g', null, g); panel(A, 24, 214, 452, 170); K.text(A, 40, 240, '内镜套扎：吸进来，套一个皮圈', { size: 15.5, bold: true, color: C.purple }); var F = ['曲张静脉', '吸入透明帽', '弹出皮圈', '缺血坏死，留瘢痕']; F.forEach(function (f, i) { var x = 78 + i * 110, G = S('g', null, g); plLayer(G, 'muc', x - 46, 338, 92, 16); if (i === 0) S('path', { d: 'M' + (x - 26) + ',340C' + (x - 24) + ',306 ' + (x + 24) + ',306 ' + (x + 26) + ',340Z', fill: '#5b82d6' }, G); if (i === 1 || i === 2) { S('path', { d: 'M' + (x - 13) + ',340C' + (x - 24) + ',316 ' + (x - 20) + ',290 ' + x + ',288C' + (x + 20) + ',290 ' + (x + 24) + ',316 ' + (x + 13) + ',340Z', fill: '#5b82d6' }, G); S('path', { d: 'M' + (x - 26) + ',' + (i === 1 ? 330 : 312) + 'V262H' + (x + 26) + 'V' + (i === 1 ? 330 : 312), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3 }, G); } if (i === 2) S('ellipse', { cx: x, cy: 332, rx: 15, ry: 5, fill: C.red, stroke: '#fff', 'stroke-width': 1.4 }, G); if (i === 3) S('path', { d: 'M' + (x - 16) + ',340C' + (x - 8) + ',330 ' + (x + 8) + ',330 ' + (x + 16) + ',340Z', fill: 'var(--ser)' }, G); K.text(G, x, 372, f, { size: 13, bold: true, anchor: 'middle' }); q.show(G, 3600 + i * 800); }); q.show(A, 3400);
    var c1 = K.card(g, 488, 214, 448, 170, 'β 受体拮抗剂怎么用', ['收缩内脏血管，门静脉血流减少', '心率不低于 55 次/分，收缩压不低于 90 mmHg', '顽固性腹水、哮喘、房室阻滞的不用'], { color: C.blue, size: 15, tsize: 17, gap: 9 }); q.show(c1.g, 6000);
    var gr = K.grid(g, { x: 24, y: 396, cols: [152, 253, 253, 254], rh: 32, hh: 30, size: 14, head: ['', '套扎 EVL', '组织胶', 'TIPS'], hcolor: function (i) { return [null, C.purple, C.orange, C.blue][i]; }, rows: [['适合', '食管静脉曲张', '胃底、异位曲张', '内镜失败、反复出血、顽固腹水'], ['缺点', '不降低门静脉压力', '可有异位栓塞', '易诱发肝性脑病；心衰的不做']], color: function (r, c) { return c === 0 ? C.teal : null; } }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 7400 + i * 500); });
  }

  var tb = M.tb, ul = M.ul, tip = M.tip, warn = M.warn;
  var HTML = {
    src: '<h2>部位与病因</h2>' + ul(['定义：<b>屈氏韧带以上</b>的消化道出血', '最常见：<b>消化性溃疡</b>', '其次：静脉曲张、急性糜烂出血性胃炎、胃癌']) + warn('真题', '2024-01：剧烈呕吐后呕血 → <b>食管贲门黏膜撕裂（Mallory-Weiss）</b>') + tip('病史线索', '肝病史想曲张；止痛药想胃炎、溃疡；消瘦想癌'),
    vol: '<h2>出血量</h2>' + tb(['量', '表现'], [['&gt;5 ml', '隐血阳性'], ['&gt;50 ml', '黑便'], ['&gt;250 ml（胃内）', '呕血'], ['&gt;400 ml', '全身症状'], ['&gt;1000 ml', '休克']]) + warn('输血指征', 'SBP &lt;90 或降 &gt;30；心率 &gt;120；<b>Hb &lt;70 g/L</b>（2024-01 考过）'),
    go: '<h2>是否继续出血</h2>' + ul(['反复呕血、黑便增多变稀、肠鸣音活跃', '充分补液后循环仍不稳定', 'Hb、RBC、Hct 继续下降', '尿量足够而<b>尿素氮持续或再次升高</b>', '胃管抽出新鲜血']) + tip('黑便', '积血约 3 天排尽，单纯黑便不等于继续出血'),
    em: '<h2>抢救</h2>' + ul(['<b>抗休克、补充血容量放在首位</b>', '静脉 PPI：胃内 pH &gt;6', '急诊胃镜：循环稳定后 <b>12～24 小时内</b>', '止不住：介入、手术']) + warn('不做', '急性出血期不做钡餐'),
    evb: '<h2>静脉曲张破裂出血</h2>' + ul(['首选药：<b>生长抑素、奥曲肽、特利加压素</b>', '<b>限制性输血</b>：Hb 70～80 g/L', '预防性抗生素：三代头孢', '食管曲张：套扎；胃底曲张：组织胶', '三腔二囊管只是过渡，≤24 小时']) + warn('2026-07 大题', '肝硬化食管胃底静脉曲张破裂出血'),
    prev: '<h2>预防再出血</h2>' + ul(['<b>非选择性 β 受体拮抗剂</b>（普萘洛尔、卡维地洛）+ <b>内镜套扎</b>', '心率 ≥55，收缩压 ≥90', '反复出血：TIPS']) + tip('病因治疗', '抗病毒、戒酒是根本')
  };
  var QUIZ = [
    { id: 'src', q: '上消化道出血最常见的病因是', o: ['食管胃底静脉曲张破裂', '消化性溃疡', '胃癌', '急性糜烂出血性胃炎', '食管贲门黏膜撕裂'], a: 1, why: '第 10 版 p460' },
    { id: 'src', q: '男，35 岁，饮酒后反复剧烈呕吐，随后呕鲜血 200 ml。最可能是', o: ['胃溃疡出血', '食管静脉曲张破裂', '食管贲门黏膜撕裂综合征', '胃癌', '胆道出血'], a: 2, why: 'Mallory-Weiss 综合征（2024-01 考过）' },
    { id: 'src', q: '上消化道与下消化道的分界是', o: ['幽门', '屈氏韧带', '回盲瓣', '贲门', '十二指肠乳头'], a: 1, why: '十二指肠悬韧带；以下为小肠和下消化道' },
    { id: 'vol', q: '出现黑便，提示每日出血量至少超过', o: ['5 ml', '50 ml', '250 ml', '400 ml', '1000 ml'], a: 1, why: '5 ml 隐血阳性；250 ml 胃内积血引起呕血' },
    { id: 'vol', q: '上消化道出血的输血指征，正确的是', o: ['血红蛋白 <100 g/L', '血红蛋白 <90 g/L', '血红蛋白 <70 g/L', '出现黑便', '尿素氮升高'], a: 2, why: '2024-01 考过；另有收缩压 <90、心率 >120' },
    { id: 'vol', q: '上消化道大出血后 1 小时，血红蛋白 128 g/L。正确的理解是', o: ['出血量很少', '已经止血', '早期可无明显变化，不能据此判断', '不是消化道出血', '不需要监护'], a: 2, why: '3～4 小时后血液稀释才下降' },
    { id: 'go', q: '提示上消化道仍在出血的是', o: ['大便仍为黑色成形', '体温 37.8 ℃', '补液、尿量正常而尿素氮再次升高', '白细胞轻度升高', '轻度乏力'], a: 2, why: '说明肠道又有新的血液' },
    { id: 'em', q: '上消化道大出血，治疗上放在首位的是', o: ['急诊胃镜', '静脉 PPI', '抗休克、补充血容量', '口服止血药', '手术'], a: 2, why: '第 10 版 p462' },
    { id: 'em', q: '明确上消化道出血病因首选', o: ['钡餐', '腹部 CT', '出血后 12～24 小时内急诊胃镜', '血管造影', '胶囊内镜'], a: 2, why: '血流动力学稳定后进行，可同时止血' },
    { id: 'em', q: '溃疡出血时用 PPI，使胃内 pH 高于多少才能有效止血', o: ['3', '4', '5', '6', '7.4'], a: 3, why: '血小板聚集和凝血功能需 pH >6' },
    { id: 'evb', q: '肝硬化食管静脉曲张破裂出血，首选的药物是', o: ['普萘洛尔', '生长抑素', '法莫替丁', '氨甲环酸', '呋塞米'], a: 1, why: '普萘洛尔用于预防，不用于急性出血' },
    { id: 'evb', q: '三腔二囊管压迫止血，一般持续时间不超过', o: ['6 小时', '12 小时', '24 小时', '48 小时', '72 小时'], a: 2, why: '防止黏膜糜烂坏死；只作过渡' },
    { id: 'evb', q: '静脉曲张出血，输血的目标是', o: ['血红蛋白恢复到 120 g/L', '血红蛋白维持在 70～80 g/L', '收缩压升到 140 mmHg', '中心静脉压升到 15 cmH₂O', '出多少补多少'], a: 1, why: '过度扩容使门静脉压升高，诱发再出血' },
    { id: 'evb', q: '胃底静脉曲张破裂出血，内镜治疗首选', o: ['套扎', '组织胶注射', '止血夹', '电凝', '局部喷洒去甲肾上腺素'], a: 1, why: '套扎适合单纯食管静脉曲张' },
    { id: 'prev', q: '预防食管静脉曲张再出血，常用的药物是', o: ['美托洛尔', '普萘洛尔', '硝苯地平', '螺内酯', '依那普利'], a: 1, why: '要用非选择性 β 受体拮抗剂' },
    { id: 'prev', q: '普萘洛尔预防曲张静脉出血，心率不应低于', o: ['45 次/分', '55 次/分', '65 次/分', '75 次/分', '80 次/分'], a: 1, why: '收缩压不低于 90 mmHg' }
  ];
  K.page({
    title: '上消化道出血图解', sub: '五大病因、出血量刻度、继续出血的信号、抢救顺序、静脉曲张破裂六步、预防再出血',
    items: [
      { id: 'src', name: '部位与病因', short: '病因', group: '判断', cap: '溃疡第一，曲张最凶，呕吐后出血想撕裂', tourMs: 12500, draw: dSrc, html: HTML.src },
      { id: 'vol', name: '出血量与输血指征', short: '出血量', group: '判断', cap: '5、50、250、400、1000；血红蛋白 <70 输血', tourMs: 12500, draw: dVol, html: HTML.vol, widget: wTx },
      { id: 'go', name: '是否继续出血', short: '止住没有', group: '判断', cap: '五条信号；尿素氮不降反升', tourMs: 12500, draw: dGo, html: HTML.go },
      { id: 'em', name: '抢救流程', short: '抢救', group: '处理', cap: '抗休克第一，PPI，12～24 小时内胃镜', tourMs: 13000, draw: dEm, html: HTML.em },
      { id: 'evb', name: '静脉曲张破裂出血', short: '曲张出血', group: '处理', cap: '生长抑素、头孢、套扎、TIPS；别输过头', tourMs: 13000, draw: dEvb, html: HTML.evb },
      { id: 'prev', name: '预防再出血', short: '预防', group: '处理', cap: '普萘洛尔 + 套扎', tourMs: 12500, draw: dPrev, html: HTML.prev }
    ],
    tableName: '鉴别表',
    table: '<h2>按病史猜病因</h2>' + tb(['线索', '病因'], [['节律性上腹痛', '消化性溃疡'], ['肝炎史、蜘蛛痣、脾大', '食管胃底静脉曲张'], ['止痛药、酗酒、重病应激', '急性糜烂出血性胃炎、应激性溃疡'], ['剧烈呕吐后', 'Mallory-Weiss'], ['中老年消瘦、隐血持续阳性', '胃癌'], ['右上腹痛 + 黄疸', '胆道出血'], ['反复大出血、胃镜没溃疡', 'Dieulafoy 病']]) + '<h2>两类出血用药不同</h2>' + tb(['', '溃疡出血', '曲张出血'], [['药', '静脉 PPI', '生长抑素、特利加压素'], ['抗生素', '不常规', '三代头孢'], ['输血', '按指征', '限制性，70～80 g/L'], ['内镜', '注射 + 夹', '套扎、组织胶'], ['补救', '介入栓塞、手术', 'TIPS']]),
    quiz: QUIZ
  });
})();
