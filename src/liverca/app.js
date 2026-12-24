/* 原发性肝癌与自身免疫性肝病图解：按人卫《内科学》第 10 版第四篇第十三、十六章（p409–413、p427–431）整理；分期治疗据《原发性肝癌诊疗指南（2022 年版）》 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, M = window.Med, C = K.C;
  function panel(g, x, y, w, h, c) { return S('rect', { x: x, y: y, width: w, height: h, rx: 14, class: c ? null : 'pc', fill: c ? K.mix(c, 7) : undefined, stroke: c ? K.mix(c, 50) : undefined }, g); }

  /* ---------- 1 高危与筛查 ---------- */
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
  function dWho(g, q) {
    K.title(g, '八成肝癌长在肝硬化上：乙肝病人每半年查一次', '第 10 版 p427–428');
    var ST = [['乙肝、丙肝感染', 0, C.amber], ['慢性肝炎', 0, C.orange], ['肝硬化', 1, C.deep], ['肝癌', 1, C.red]]; ST.forEach(function (s, i) { var x = 24 + i * 232, G = S('g', null, g); panel(G, x, 54, 216, 168, s[2]); var L = M.liver(G, x + 108, 141, .78 + (i === 3 ? .06 : 0), { nod: s[1], gb: false, seed: 11 + i }); if (i === 0) for (var k = 0; k < 7; k++) S('path', { d: 'M' + (x + 60 + (k * 31) % 100) + ',' + (112 + (k * 17) % 40) + 'm-5,0a5,5 0 1 0 10,0a5,5 0 1 0 -10,0m-3,0h-3m16,0h3m-8,-8v-3m0,16v3', fill: K.mix(C.green, 70), stroke: K.mix(C.green, 80), 'stroke-width': 1.6 }, G); if (i === 1) for (k = 0; k < 9; k++) S('circle', { cx: x + 52 + (k * 37) % 112, cy: 108 + (k * 23) % 46, r: 5, fill: C.red, 'fill-opacity': .55 }, G); if (i === 3) { plTumor(G, x + 72, 133, 26, 17); plTumor(G, x + 112, 145, 8, 5); plTumor(G, x + 60, 165, 6, 9); } K.text(G, x + 108, 82, s[0], { size: 17, bold: true, anchor: 'middle', color: s[2] }); q.show(G, 200 + i * 1000); if (i < 3) q.show(K.arrow(g, x + 218, 138, x + 230, 138, { color: C.mut }), 800 + i * 1000); });
    K.text(g, 480, 214, '', { size: 12 });
    var a = K.card(g, 24, 234, 298, 0, '高危人群', ['我国：乙肝病毒第一；西方：丙肝', '各种原因的肝硬化', '黄曲霉毒素 B₁：发霉的粮食', '酗酒、肥胖、糖尿病、家族史'], { color: C.orange, size: 14, tsize: 16.5, gap: 6 }), b = K.card(g, 330, 234, 298, 0, '筛查', ['每 6 个月：AFP + 肝脏超声', 'AFP >400 ng/ml，排除活动性肝炎、妊娠、生殖腺胚胎瘤 → 高度提示', 'AFP 阴性：查异常凝血酶原（PIVKA-Ⅱ）'], { color: C.green, size: 14, tsize: 16.5, gap: 6 }), c = K.card(g, 636, 234, 300, 0, '病理类型', ['肝细胞癌 75%～85%', '肝内胆管癌 10%～15%；AFP 多不高', '小肝癌：单个 ≤5 cm，或 ≤3 个且最大 ≤3 cm'], { color: C.purple, size: 14, tsize: 16.5, gap: 6 }); K.equalize([a, b, c]); [a, b, c].forEach(function (k, i) { q.show(k.g, 4000 + i * 900); });
    var y = a.bottom + 12, B = S('g', null, g); K.text(B, 24, y + 24, '肝动脉供血', { size: 15, bold: true, color: C.red }); [['正常肝', 30, C.blue], ['肝细胞癌', 92, C.red]].forEach(function (r, i) { var yy = y + 8 + i * 34; K.text(B, 200, yy + 18, r[0], { size: 14.5, bold: true, anchor: 'end' }); S('rect', { x: 212, y: yy, width: 420, height: 24, rx: 6, fill: 'var(--pan2)' }, B); r.push(S('rect', { x: 212, y: yy, width: 0, height: 24, rx: 6, fill: K.mix(r[2], 55) }, B)); K.text(B, 646, yy + 18, i ? '>90%' : '约 30%', { size: 16, bold: true, color: r[2] }); B['r' + i] = r; }); K.para(B, 716, y + 22, '所以增强 CT 会“快进快出”，也所以能用动脉栓塞来治', { size: 14, bold: true, width: 220 }); q.show(B, 7000);
    q.tick = function (t) { [0, 1].forEach(function (i) { var r = B['r' + i]; r[3].setAttribute('width', (420 * r[1] / 100 * Sh.ease((t - 7200 - i * 400) / 900)).toFixed(1)); }); };
  }

  /* ---------- 2 快进快出 ---------- */
  function dImg(g, q) {
    K.title(g, '快进快出：动脉期最亮，门脉期反而暗下去', '第 10 版 p428–429');
    var PH = [['平扫', '略低密度', .34, .30], ['动脉期', '明显强化（快进）', .42, .95], ['门静脉期', '低于肝实质（快出）', .74, .5], ['延迟期', '更低，包膜可强化', .66, .4]]; PH.forEach(function (p, i) { var x = 24 + i * 232, G = S('g', null, g); S('rect', { x: x, y: 54, width: 216, height: 176, rx: 14, fill: '#07090a', stroke: i === 1 ? C.red : 'var(--line)', 'stroke-width': i === 1 ? 3 : 1.4 }, G); var cx = x + 108, cy = 140; S('ellipse', { cx: cx, cy: cy, rx: 94, ry: 60, fill: '#2b3033', stroke: '#8a9499', 'stroke-width': 2 }, G); function gy(v) { var n = Math.round(40 + v * 200); return 'rgb(' + n + ',' + n + ',' + n + ')'; } S('path', { d: 'M' + (cx - 82) + ',' + (cy + 6) + 'C' + (cx - 84) + ',' + (cy - 42) + ' ' + (cx - 20) + ',' + (cy - 54) + ' ' + (cx + 28) + ',' + (cy - 42) + 'C' + (cx + 20) + ',' + (cy - 14) + ' ' + (cx - 6) + ',' + (cy + 2) + ' ' + (cx - 14) + ',' + (cy + 30) + 'C' + (cx - 34) + ',' + (cy + 48) + ' ' + (cx - 78) + ',' + (cy + 42) + ' ' + (cx - 82) + ',' + (cy + 6) + 'Z', fill: gy(p[2]) }, G); S('circle', { cx: cx - 48, cy: cy - 6, r: 17, fill: gy(p[3]), stroke: i === 3 ? '#fff' : 'none', 'stroke-width': 2 }, G); S('circle', { cx: cx + 6, cy: cy + 26, r: 7, fill: i === 1 ? '#fff' : gy(.55) }, G); S('circle', { cx: cx + 4, cy: cy + 44, r: 9, fill: '#d8dddf' }, G); S('ellipse', { cx: cx + 66, cy: cy + 8, rx: 14, ry: 26, fill: gy(i === 1 ? .8 : p[2] * .9) }, G); K.text(G, cx, 76, p[0], { size: 16, bold: true, anchor: 'middle', color: i === 1 ? '#ff8f85' : '#eef3f5' }); K.text(G, cx, 220, p[1], { size: 13.5, bold: true, anchor: 'middle', color: '#dfe6e8' }); q.show(G, 200 + i * 1100); });
    var ch = K.chart(g, { x: 70, y: 262, w: 470, h: 176, x0: 0, x1: 180, y0: 0, y1: 100, yticks: [], xticks: [[0, '注药'], [30, '动脉期'], [70, '门静脉期'], [160, '延迟期']], tsize: 13, series: [{ pts: [[0, 22], [14, 26], [22, 60], [32, 92], [48, 72], [70, 46], [110, 34], [180, 30]], color: C.red, width: 4.4, label: '肝癌', lpos: [40, 96] }, { pts: [[0, 28], [18, 30], [32, 42], [52, 68], [72, 78], [110, 66], [180, 54]], color: C.blue, width: 4, label: '肝实质', lpos: [120, 72] }, { pts: [[0, 24], [20, 28], [32, 38], [70, 52], [120, 62], [180, 66]], color: C.green, width: 3, dash: '7 6', label: '血管瘤：慢慢填满', lpos: [122, 84] }] }); K.text(g, 24, 256, '强化程度', { size: 13, cls: 't-mut' });
    var a = K.card(g, 560, 246, 376, 0, '明确诊断首选', ['动态增强 CT 或多参数 MRI', '小于 1 cm 的病灶：钆塞酸二钠增强 MRI'], { color: C.blue, size: 14.5, tsize: 16.5, gap: 5 }), b = K.card(g, 560, a.bottom + 9, 376, 0, '别的病灶怎么强化', ['血管瘤：从边缘慢慢填满（快进慢出）', '肝硬化结节：没有动脉期强化', '肝脓肿：环形强化，发热、白细胞高'], { color: C.green, size: 14.5, tsize: 16.5, gap: 5 }); q.show(a.g, 5200); q.show(b.g, 6600);
    var e = K.card(g, 24, 487, 912, 0, null, '超声：最方便的筛查；血管造影：诊断加治疗；活检最可靠，但有出血和针道种植的风险（2025-06 考过肝癌的检查）', { color: C.acc, size: 14 }); q.show(e.g, 8400);
    q.tick = function (t) { ch.to((t - 500) / 4400 * 180, false); };
  }

  /* ---------- 3 诊断标准 ---------- */
  function dDx(g, q) {
    K.title(g, '不用穿刺也能诊断：高危 + 影像，2 cm 是分界', '第 10 版 p429');
    var a = K.box(g, 280, 54, 400, 46, '乙肝或丙肝感染，或任何原因的肝硬化', { color: C.amber, size: 16.5 }); q.show(a, 200); var L = K.box(g, 60, 120, 380, 40, '病灶 ≤2 cm', { color: C.blue, size: 18 }), R = K.box(g, 520, 120, 380, 40, '病灶 >2 cm，或 AFP 持续升高', { color: C.orange, size: 17 }); q.show(K.arrow(g, 400, 101, 270, 118, { color: C.mut }), 900); q.show(K.arrow(g, 560, 101, 690, 118, { color: C.mut }), 900); q.show(L, 1100); q.show(R, 1700);
    var L2 = K.card(g, 60, 168, 380, 0, '要两种影像都典型', '增强 CT、多参数 MRI、超声造影、钆塞酸二钠 MRI 四选二', { color: C.blue, size: 14.5, tsize: 16.5 }), R2 = K.card(g, 520, 168, 380, 0, '一种影像典型就够', '动脉期强化 + 门脉期或延迟期廓清', { color: C.orange, size: 14.5, tsize: 16.5 }); K.equalize([L2, R2]); q.show(L2.g, 2500); q.show(R2.g, 3300); var y = L2.bottom + 10, D = K.box(g, 280, y, 400, 42, '临床诊断肝细胞癌', { color: C.red, size: 18, solid: true }); q.show(D, 4200); q.show(K.arrow(g, 250, y - 8, 330, y + 14, { color: C.mut }), 4000); q.show(K.arrow(g, 710, y - 8, 632, y + 14, { color: C.mut }), 4000);
    var n = K.text(g, 480, y + 64, '影像不典型：穿刺活检，或密切随访 AFP 和影像', { size: 15, bold: true, anchor: 'middle', color: C.purple }); q.show(n, 5000);
    var gr = K.grid(g, { x: 24, y: y + 76, cols: [152, 380, 380], rh: 26, hh: 27, size: 13.5, head: ['和谁混', '线索', '怎么分'], rows: [['转移性肝癌', '结直肠癌最多；多发结节', 'AFP 阴性；找原发灶'], ['肝硬化结节', '本来就有肝硬化', '没有动脉期强化'], ['活动性肝炎', 'AFP 轻度、短期升高', '和 ALT 一起升降；肝癌时 AFP 持续升'], ['肝脓肿', '发热、压痛、白细胞高', '超声见液性暗区，可穿刺'], ['肝包虫病', '牧区、接触狗', '囊性病灶，禁盲目穿刺']], color: function (r, c) { return c === 0 ? C.teal : null; } }); gr.rows.forEach(function (r, i) { q.show(r, 5800 + i * 500); }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 5700); });
  }
  var wDx = M.calc({
    title: '肝癌临床诊断', note: '第 10 版 p429；适用于乙肝、丙肝感染或肝硬化者',
    fields: [{ k: 'r', label: '有乙肝、丙肝感染或肝硬化', t: 'chk', v: true }, { k: 'd', label: '病灶直径', t: 'num', v: 1.8, min: .3, max: 25, step: .1, unit: 'cm' }, { k: 'n', label: '几种影像典型（快进快出）', t: 'num', v: 1, min: 0, max: 4, step: 1, unit: '种' }, { k: 'a', label: 'AFP 升高，特别是持续升高', t: 'chk', v: false }],
    run: function (v) { if (!v.r) return '没有高危背景：不能只靠影像诊断，需活检并找原发灶'; if (v.n >= 2 || (v.n >= 1 && (v.d > 2 || v.a))) return '<b>可以临床诊断肝细胞癌</b>'; return '<b>还不能诊断</b>：再做一种增强影像，或活检、密切随访 AFP'; }
  });

  /* ---------- 4 表现 ---------- */
  function dSx(g, q) {
    K.title(g, '肝区痛、肝变硬变大、血性腹水：多半已是中晚期', '第 10 版 p428');
    var P = K.person(g, 200, 54, 1.16, { jaundice: true, clip: 428 }), at = function (a) { return P.at(a); }; if (P.jaundice) P.jaundice(.25); var lv = at([-14, 122]); M.liver(g, lv[0], lv[1], .4, { nod: 1, gb: false }); var tm = S('circle', { cx: lv[0] - 18, cy: lv[1] - 2, r: 9, fill: '#e9c9a0', stroke: C.red, 'stroke-width': 2 }, g), lu = [at([-20, 96]), at([20, 100]), at([22, 92])]; lu.forEach(function (p, i) { q.show(S('circle', { cx: p[0], cy: p[1], r: 5, fill: C.purple, stroke: '#fff' }, g), 5200 + i * 200); });
    var L = [['肝区疼痛', '最常见；包膜被撑，持续胀痛，可牵涉右肩', C.red], ['肝大', '进行性、质硬、表面不平', C.deep], ['黄疸', '多为晚期，压迫或侵犯胆管', C.amber], ['腹水', '长得快、难治；血性说明侵犯包膜或破裂', C.blue], ['消瘦、发热、乏力', '全身表现', C.mut]]; L.forEach(function (l, i) { var y = 54 + i * 54, G = S('g', null, g); S('rect', { x: 356, y: y, width: 580, height: 48, rx: 11, fill: K.mix(l[2], 9), stroke: K.mix(l[2], 55) }, G); K.text(G, 372, y + 31, l[0], { size: 16.5, bold: true, color: l[2] === C.mut ? undefined : l[2] }); K.text(G, 520, y + 30, l[1], { size: 14 }); q.show(G, 700 + i * 800); });
    var a = K.card(g, 356, 330, 285, 0, '转移去哪儿', ['最早最多：肝内（门静脉癌栓）', '肝外血行：肺最多'], { color: C.purple, size: 14, tsize: 16, gap: 5 }), b = K.card(g, 651, 330, 285, 0, '伴癌综合征', ['自发性低血糖', '红细胞增多症'], { color: C.teal, size: 14, tsize: 16, gap: 5 }); K.equalize([a, b]); q.show(a.g, 5000); q.show(b.g, 5800);
    var c = K.card(g, 24, 432, 298, 0, '肝性脑病', '终末期最严重的并发症', { color: C.purple, size: 14, tsize: 16 }), d = K.card(g, 330, 432, 298, 0, '上消化道出血', '约占死因 15%', { color: C.red, size: 14, tsize: 16 }), e = K.card(g, 636, 432, 300, 0, '癌结节破裂', '约 10%；突发剧痛、休克、血性腹水', { color: C.orange, size: 14, tsize: 16 }); K.equalize([c, d, e]); [c, d, e].forEach(function (k, i) { q.show(k.g, 6800 + i * 700); });
    q.tick = function (t) { tm.setAttribute('r', (6 + 8 * Sh.ease((t - 300) / 3000) + Math.sin(t / 220)).toFixed(1)); };
  }

  /* ---------- 5 分期治疗 ---------- */
  function dTx(g, q) {
    K.title(g, '治疗按分期：早期切、烧、换，中期栓，晚期靶向加免疫', '第 10 版 p429–431 图 4-16-1');
    var ST = [['Ⅰa', '单个 ≤5 cm', C.green, 1, 0], ['Ⅰb', '单个 >5，或 2～3 个 ≤3', C.green, 3, 0], ['Ⅱa', '2～3 个，>3 cm', C.amber, 3, 0], ['Ⅱb', '≥4 个', C.orange, 6, 0], ['Ⅲa', '有血管癌栓', C.red, 3, 1], ['Ⅲb', '有肝外转移', C.deep, 4, 2], ['Ⅳ', '肝功能 C 级或体力差', C.mut, 5, 0]]; ST.forEach(function (s, i) { var x = 24 + i * 131, G = S('g', null, g); S('rect', { x: x, y: 54, width: 125, height: 150, rx: 12, fill: K.mix(s[2], 10), stroke: s[2], 'stroke-width': 1.7 }, G); K.text(G, x + 62, 80, s[0], { size: 19, bold: true, anchor: 'middle', color: s[2] === C.mut ? undefined : s[2] }); M.liver(G, x + 62, 120, .5, { nod: 1, gb: false }); var P = { 0: [[-46, -8, 14]], 1: [[-54, -10, 12], [-20, 10, 10], [38, -34, 9]], 2: [[-54, -8, 17], [-14, 12, 15], [44, -34, 13]], 3: [[-62, -20, 9], [-40, 6, 10], [-16, -30, 8], [0, 8, 9], [36, -36, 8], [-64, 14, 8]], 4: [[-54, -8, 17], [-22, 10, 12], [30, -34, 9]], 5: [[-54, -8, 17], [-14, 12, 13], [40, -34, 11]], 6: [[-54, -8, 17], [-20, 8, 15], [40, -34, 13], [-6, -34, 11]] }[i]; P.forEach(function (p) { S('circle', { cx: x + 62 + p[0] * .5, cy: 120 + p[1] * .5, r: p[2] * .5 + 1.5, fill: '#e9c9a0', stroke: C.red, 'stroke-width': 1.6 }, G); }); if (i === 4) S('path', { d: 'M' + (x + 60) + ',136l-14,-12', stroke: C.red, 'stroke-width': 6, 'stroke-linecap': 'round' }, G); if (i === 5) { S('path', { d: 'M' + (x + 92) + ',96l16,-14', stroke: C.purple, 'stroke-width': 2.4 }, G); S('circle', { cx: x + 110, cy: 80, r: 6, fill: C.purple }, G); } K.para(G, x + 62, 176, s[1], { size: 12.5, width: 114, anchor: 'middle', bold: true }); q.show(G, 200 + i * 450); });
    var BR = [['手术切除', 24, 524 - 6, C.green, 'Child-Pugh A 级，剩余肝够用'], ['消融（射频、微波）', 24, 256, C.teal, '≤5 cm 单个，或 2～3 个 ≤3 cm'], ['肝移植', 24, 256, C.blue, '小肝癌但肝功能失代偿；没有血管侵犯和转移'], ['TACE（动脉化疗栓塞）', 286, 518, C.orange, 'Ⅱb、Ⅲa、部分 Ⅲb'], ['系统治疗：靶向 + 免疫', 417, 387, C.red, '仑伐替尼；免疫 + 贝伐珠单抗'], ['对症支持', 810, 126, C.mut, 'Ⅳ 期']]; BR.forEach(function (b, i) { var y = 216 + i * 36, G = S('g', null, g); S('rect', { x: b[1], y: y, width: b[2], height: 30, rx: 8, fill: K.mix(b[3], 22), stroke: b[3], 'stroke-width': 1.6 }, G); K.text(G, b[1] + 12, y + 21, b[0], { size: b[2] < 200 ? 13.5 : 14.5, bold: true }); if (b[4] && i < 5) K.text(G, b[1] + b[2] + (b[1] + b[2] > 760 ? -12 : 14), y + 20, b[4], { size: 13, anchor: b[1] + b[2] > 760 ? 'end' : 'start' }); q.show(G, 3800 + i * 700); });
    var a = K.card(g, 24, 440, 298, 0, '2025-06 考过', '能切的首选手术切除；小肝癌消融也能根治', { color: C.acc, size: 14, tsize: 16 }), b1 = K.card(g, 330, 440, 298, 0, 'TACE 为什么有效', '肝癌 90% 以上靠肝动脉供血，堵住就坏死', { color: C.orange, size: 14, tsize: 16 }), c = K.card(g, 636, 440, 300, 0, '别忘了病因', '乙肝病毒 DNA 阳性：全程抗病毒', { color: C.green, size: 14, tsize: 16 }); K.equalize([a, b1, c]); [a, b1, c].forEach(function (k, i) { q.show(k.g, 8000 + i * 500); });
  }

  /* ---------- 6 自身免疫性肝病 ---------- */
  function dPbc(g, q) {
    K.title(g, '自身免疫性肝病三兄弟：打肝细胞、打小胆管、打大胆管', '第 10 版 p409–413');
    var D = [['自身免疫性肝炎 AIH', '肝细胞', C.orange], ['原发性胆汁性胆管炎 PBC', '肝内小胆管', C.purple], ['原发性硬化性胆管炎 PSC', '大胆管，串珠样', C.teal]]; D.forEach(function (d, i) { var x = 24 + i * 306, w = i === 2 ? 300 : 298, G = S('g', null, g); panel(G, x, 54, w, 178, d[2]); K.text(G, x + 14, 80, d[0], { size: 15.5, bold: true, color: d[2] }); M.liver(G, x + w / 2 - 4, 146, .92, { nod: 0, gb: false }); var bx = x + w / 2, B = 'M' + (bx - 8) + ',216V176M' + (bx - 8) + ',176C' + (bx - 20) + ',160 ' + (bx - 46) + ',152 ' + (bx - 68) + ',140M' + (bx - 8) + ',176C' + (bx + 6) + ',156 ' + (bx + 30) + ',140 ' + (bx + 58) + ',126', tw = 'M' + (bx - 44) + ',151l-8,-16M' + (bx - 60) + ',144l-14,10M' + (bx + 24) + ',142l2,-18M' + (bx + 44) + ',133l12,8M' + (bx - 30) + ',158l-6,16'; S('path', { d: B, stroke: K.mix(C.green, 80), 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }, G); S('path', { d: tw, stroke: K.mix(C.green, 80), 'stroke-width': 3.4, fill: 'none', 'stroke-linecap': 'round' }, G); var hit = S('g', null, G); if (i === 0) for (var k = 0; k < 8; k++) S('circle', { cx: bx - 74 + (k * 41) % 140, cy: 112 + (k * 19) % 36, r: 6, fill: C.red, 'fill-opacity': .8 }, hit); if (i === 1) [[-52, 135], [-74, 154], [26, 124], [56, 141], [-36, 174]].forEach(function (p) { S('path', { d: 'M' + (bx + p[0] - 6) + ',' + (p[1] - 6) + 'l12,12m0,-12l-12,12', stroke: C.red, 'stroke-width': 3.6, 'stroke-linecap': 'round' }, hit); }); if (i === 2) [[-8, 206], [-8, 186], [-26, 160], [-50, 150], [12, 154], [38, 136]].forEach(function (p) { S('circle', { cx: bx + p[0], cy: p[1], r: 7.4, fill: K.mix(C.green, 80), stroke: C.red, 'stroke-width': 2.6 }, hit); }); K.text(G, x + w - 14, 222, '目标：' + d[1], { size: 14, bold: true, anchor: 'end', cls: 'halo' }); q.show(G, 200 + i * 1300); q.show(hit, 900 + i * 1300); });
    var gr = K.grid(g, { x: 24, y: 242, cols: [112, 266, 268, 266], rh: 32, hh: 30, size: 13.5, head: ['', 'AIH', 'PBC', 'PSC'], hcolor: function (i) { return [null, C.orange, C.purple, C.teal][i]; }, rows: [['人群', '女性，20～55 岁', '中年女性，男女 1:9', '中年男性；50%～70% 有溃结'], ['化验', 'ALT、AST 升高；IgG 升高', 'ALP、γ-GT 升高；IgM 升高', 'ALP、γ-GT 升高'], ['抗体', '抗核、抗平滑肌抗体', 'AMA，尤其 AMA-M2（90%～95%）', '没有特异的；pANCA 可阳性'], ['症状', '乏力、关节痛、发热', '乏力、皮肤瘙痒（夜间重）、黄色瘤', '波动性黄疸、瘙痒、胆管炎'], ['确诊', '肝活检：界面性肝炎', 'ALP + AMA + 活检，三占二', 'ERCP 或 MRCP：串珠样'], ['首选药', '泼尼松 + 硫唑嘌呤', '熊去氧胆酸 13～15 mg/(kg·d)', '没有特效药；内镜扩张、肝移植']], color: function (r, c) { return c === 0 ? C.blue : (r === 2 && c === 2) || (r === 5 && c === 2) ? C.red : null; } }); gr.cols.forEach(function (c, i) { if (i) q.show(c, 4200 + i * 1000); });
    var e = K.card(g, 24, 476, 912, 0, null, '2025-06 考过：中年女性 + 瘙痒 + ALP 高 + AMA-M2 阳性 = 原发性胆汁性胆管炎，首选熊去氧胆酸', { color: C.acc, size: 15 }); q.show(e.g, 8800);
  }

  var tb = M.tb, ul = M.ul, tip = M.tip, warn = M.warn;
  var HTML = {
    who: '<h2>高危与筛查</h2>' + ul(['&gt;80% 的肝细胞癌源自<b>肝硬化</b>；我国主因<b>乙肝病毒</b>', '其他：丙肝、黄曲霉毒素 B₁、酗酒、代谢综合征', '筛查：每 <b>6 个月</b>查 <b>AFP + 超声</b>', 'AFP <b>&gt;400 ng/ml</b>，排除活动性肝炎、妊娠、生殖腺胚胎瘤']) + tip('小肝癌', '单个 ≤5 cm，或 ≤3 个且最大 ≤3 cm'),
    img: '<h2>影像</h2>' + ul(['首选<b>动态增强 CT 或多参数 MRI</b>', '典型：动脉期明显强化，门脉期或延迟期低于肝实质 → <b>快进快出</b>', '血管瘤：快进慢出']) + warn('真题', '2025-06 考过原发性肝癌的检查'),
    dx: '<h2>临床诊断</h2>' + ul(['有乙肝、丙肝或肝硬化：', '≤2 cm：<b>两种</b>影像典型', '&gt;2 cm 或 AFP 升高：<b>一种</b>影像典型即可', '不典型：活检']) + tip('AFP 升高还见于', '活动性肝炎（与 ALT 平行）、妊娠、生殖腺胚胎瘤'),
    sx: '<h2>表现</h2>' + ul(['<b>肝区疼痛</b>最常见', '肝进行性增大、质硬、表面不平', '血性腹水：侵犯包膜或破裂', '转移：肝内最早；肝外以<b>肺</b>最多']) + tip('伴癌综合征', '低血糖、红细胞增多症'),
    tx: '<h2>治疗</h2>' + tb(['分期', '首选'], [['Ⅰa、Ⅰb', '手术切除、消融、肝移植'], ['Ⅱa', '手术切除、TACE'], ['Ⅱb、Ⅲa', 'TACE + 系统治疗'], ['Ⅲb', '系统治疗'], ['Ⅳ', '对症支持']]) + warn('真题', '2025-06 考过治疗') + tip('肝移植', '肝功能失代偿的小肝癌；有大血管侵犯、肝外转移不做'),
    pbc: '<h2>自身免疫性肝病</h2>' + tb(['病', '抗体', '药'], [['AIH', '抗核、抗平滑肌', '激素 + 硫唑嘌呤'], ['<b>PBC</b>', '<b>AMA-M2</b>', '<b>熊去氧胆酸</b>'], ['PSC', '无特异', '无特效']]) + warn('真题', '2025-06：PBC 的特异性抗体是 AMA-M2') + tip('PSC', '常合并溃疡性结肠炎；串珠样胆管')
  };
  var QUIZ = [
    { id: 'who', q: '我国原发性肝癌最主要的病因是', o: ['酗酒', '乙型肝炎病毒感染', '黄曲霉毒素', '血吸虫病', '脂肪肝'], a: 1, why: '西方以丙肝多见' },
    { id: 'who', q: '乙肝肝硬化病人筛查肝癌，正确的方案是', o: ['每年查 1 次肝功能', '每 6 个月查 AFP 和肝脏超声', '每 3 个月做增强 CT', '有症状再查', '每 2 年做 MRI'], a: 1, why: '高危人群监测' },
    { id: 'who', q: 'AFP 升高，需要排除的情况不包括', o: ['妊娠', '活动性肝炎', '生殖腺胚胎瘤', '急性胰腺炎', '新生儿期'], a: 3, why: '胰腺炎不引起 AFP 升高' },
    { id: 'img', q: '肝细胞癌增强 CT 的典型表现是', o: ['边缘结节状强化，逐渐填充', '动脉期明显强化，门脉期迅速廓清', '各期均无强化', '环形强化，中央液化', '延迟期持续强化'], a: 1, why: '快进快出；第一项是血管瘤' },
    { id: 'img', q: 'AFP 和超声初筛异常，明确肝癌诊断首选', o: ['肝穿刺活检', '动态增强 CT 或多参数 MRI', '肝功能', 'PET-CT', '腹部平片'], a: 1, why: '第 10 版 p428–429' },
    { id: 'dx', q: '乙肝肝硬化，肝右叶 3.5 cm 占位，增强 MRI 快进快出，AFP 860 ng/ml。下一步', o: ['必须活检才能诊断', '可临床诊断肝细胞癌', '考虑血管瘤', '随访 1 年', '试用抗生素'], a: 1, why: '>2 cm 且一种影像典型' },
    { id: 'dx', q: '肝内多发结节，AFP 正常，最可能的原发灶在', o: ['结直肠', '前列腺', '脑', '骨', '皮肤'], a: 0, why: '继发性肝癌以结直肠癌转移最常见' },
    { id: 'sx', q: '原发性肝癌最常见的症状是', o: ['黄疸', '肝区疼痛', '呕血', '发热', '腹泻'], a: 1, why: '包膜受牵拉' },
    { id: 'sx', q: '肝硬化病人突发右上腹剧痛、血压下降，腹腔穿刺抽出不凝血。首先考虑', o: ['溃疡穿孔', '肝癌结节破裂出血', '自发性腹膜炎', '急性胆囊炎', '门静脉血栓'], a: 1, why: '约 10% 的肝癌发生破裂' },
    { id: 'sx', q: '原发性肝癌肝外血行转移最常见于', o: ['骨', '脑', '肺', '肾上腺', '皮肤'], a: 2, why: '肝内转移最早' },
    { id: 'tx', q: '肝右叶单发 3 cm 肝癌，Child-Pugh A 级，无血管侵犯。首选', o: ['TACE', '手术切除', '索拉非尼', '全身化疗', '放疗'], a: 1, why: 'Ⅰa 期；不能手术时可消融' },
    { id: 'tx', q: '肝癌多发结节 6 个，肝功能 A 级，无转移。首选的治疗是', o: ['手术切除', 'TACE', '观察', '单纯中药', '抗生素'], a: 1, why: 'Ⅱb 期' },
    { id: 'pbc', q: '原发性胆汁性胆管炎的特异性抗体是', o: ['抗核抗体', '抗平滑肌抗体', '抗线粒体抗体 M2 型', '抗中性粒细胞胞质抗体', '抗双链 DNA 抗体'], a: 2, why: '2025-06 考过' },
    { id: 'pbc', q: '女，52 岁，皮肤瘙痒 1 年，ALP 和 γ-GT 明显升高，AMA-M2 阳性，胆管无扩张。首选药物', o: ['泼尼松', '熊去氧胆酸', '恩替卡韦', '硫唑嘌呤', '青霉胺'], a: 1, why: '13～15 mg/(kg·d)' },
    { id: 'pbc', q: '溃疡性结肠炎病人反复黄疸、瘙痒，MRCP 见胆管串珠样狭窄。最可能合并', o: ['原发性胆汁性胆管炎', '原发性硬化性胆管炎', '自身免疫性肝炎', '胆总管结石', '胰头癌'], a: 1, why: '50%～70% 的 PSC 伴溃疡性结肠炎' },
    { id: 'pbc', q: '自身免疫性肝炎首选的治疗是', o: ['熊去氧胆酸', '泼尼松联合硫唑嘌呤', '干扰素', '拉米夫定', '考来烯胺'], a: 1, why: 'IgG 升高、抗核或抗平滑肌抗体阳性' }
  ];
  K.page({
    title: '原发性肝癌与自身免疫性肝病图解', sub: '高危筛查、快进快出、2 cm 诊断路径、表现与并发症、分期治疗、PBC 与 AIH、PSC 对照',
    items: [
      { id: 'who', name: '高危人群与筛查', short: '筛查', group: '肝癌', cap: '乙肝、肝硬化，每半年 AFP + 超声', tourMs: 12500, draw: dWho, html: HTML.who },
      { id: 'img', name: '快进快出', short: '影像', group: '肝癌', cap: '动脉期亮，门脉期暗', tourMs: 12500, draw: dImg, html: HTML.img },
      { id: 'dx', name: '诊断标准', short: '诊断', group: '肝癌', cap: '≤2 cm 两种影像，>2 cm 一种就够', tourMs: 12500, draw: dDx, html: HTML.dx, widget: wDx },
      { id: 'sx', name: '表现与并发症', short: '表现', group: '肝癌', cap: '肝区痛最常见；血性腹水想破裂', tourMs: 12500, draw: dSx, html: HTML.sx },
      { id: 'tx', name: '分期与治疗', short: '治疗', group: '肝癌', cap: '早切烧换，中栓，晚靶免', tourMs: 12500, draw: dTx, html: HTML.tx },
      { id: 'pbc', name: '自身免疫性肝病', short: 'PBC', group: '自身免疫', cap: 'PBC：AMA-M2，熊去氧胆酸', tourMs: 13000, draw: dPbc, html: HTML.pbc }
    ],
    tableName: '对照表',
    table: '<h2>肝占位怎么分</h2>' + tb(['病', '强化方式', '旁证'], [['肝细胞癌', '快进快出', '乙肝、肝硬化、AFP'], ['肝血管瘤', '边缘起，慢慢填满', '无症状，AFP 正常'], ['转移癌', '环形，多发', '原发灶、CEA'], ['肝脓肿', '环形，中央液化', '发热、白细胞'], ['肝硬化结节', '无动脉期强化', '肝硬化']]) + '<h2>瘙痒 + 黄疸 + ALP 高</h2>' + tb(['病', '一招'], [['PBC', 'AMA-M2'], ['PSC', 'MRCP 串珠样，溃结'], ['胆总管结石、肿瘤', '超声见胆管扩张'], ['药物性淤胆', '用药史']]),
    quiz: QUIZ
  });
})();
