/* 内科学次重点 · 循环：每病一张速查卡；内容按人卫《内科学》第 10 版第三篇整理 */
(function () {
  'use strict';
  var A = window.Scan, H = A.H, S = A.S, T = A.T, K = A.K, C = A.C, Sh = window.Shell, M = window.Med;
  var G1 = '主动脉与周围血管', G2 = '心肌与瓣膜前身', G3 = '先心病', G4 = '其他';

  /* 主动脉小图：arch 起点在心脏，seg 为受累段 */
  function aorta(F, x, y, w, name, seg, note) {
    var g = S('g', null, F), P = 'M' + (x + 34) + ',' + (y + 92) + 'V' + (y + 52) + 'C' + (x + 34) + ',' + (y + 14) + ' ' + (x + 78) + ',' + (y + 14) + ' ' + (x + 78) + ',' + (y + 52) + 'V' + (y + 176);
    S('path', { d: P, stroke: K.mix(C.red, 60), 'stroke-width': 25, fill: 'none', 'stroke-linecap': 'round' }, g); S('path', { d: P, stroke: K.mix(C.red, 26), 'stroke-width': 19, fill: 'none', 'stroke-linecap': 'round' }, g);
    var d = { I: P, II: 'M' + (x + 34) + ',' + (y + 92) + 'V' + (y + 52) + 'C' + (x + 34) + ',' + (y + 36) + ' ' + (x + 40) + ',' + (y + 28) + ' ' + (x + 48) + ',' + (y + 25), III: 'M' + (x + 78) + ',' + (y + 62) + 'V' + (y + 176) }[seg];
    var r = S('path', { d: d, stroke: '#ffcf4d', 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round' }, g);
    K.text(g, x + 56, y + 206, name, { size: 14, bold: true, anchor: 'middle' }); K.text(g, x + 56, y + 224, note, { size: 12, anchor: 'middle', cls: 't-mut' }); g._r = r; return g;
  }

  function drawPath(el, k) { var L0 = el.__len || (el.__len = el.getTotalLength ? el.getTotalLength() : 300); el.setAttribute('stroke-dasharray', L0); el.setAttribute('stroke-dashoffset', (L0 * (1 - k)).toFixed(1)); }
  var D = [
    { id: 'dissect', name: '主动脉夹层', short: '主动脉夹层', group: G1, p: '第 10 版 p335–338',
      rows: [
        ['病因', '高血压最重要；马方综合征、主动脉瓣疾病、主动脉手术史'],
        ['分型', 'Stanford：累及升主动脉是 A 型，没累及是 B 型。DeBakey：Ⅰ 升 → 降（最多见），Ⅱ 只在升，Ⅲ 只在降；A = Ⅰ + Ⅱ，B = Ⅲ'],
        ['表现', '突发撕裂样、刀割样剧痛，一开始就最痛；两臂或上下肢血压差大；血压高却像休克；主动脉瓣反流杂音；可并发下壁心梗、心脏压塞、截瘫'],
        ['诊断', '主动脉 CTA；床旁可用经食管超声。心电图和肌钙蛋白用来排除心梗'],
        ['治疗', '先止痛（吗啡）+ 静脉 β 受体拮抗剂，心率降到 60～80 次/分；再用硝普钠，收缩压降到 100～120 mmHg。A 型：急诊手术；B 型：药物，进展或缺血时腔内修复'],
        ['管理', '禁止溶栓和抗凝；不能单独先用硝普钠（会反射性加快心率）']
      ],
      key: '高血压 + 撕裂样胸背痛 + 两臂血压不等 → 主动脉夹层；CTA；不能溶栓',
      mix: '心梗：压榨痛、逐渐加重、心电图动态变化、肌钙蛋白高；肺栓塞：D-二聚体高、低氧、右心负荷重。',
      fig: function (F, q) {
        H.cap(F, '黄色是撕开的地方：撕到哪儿，决定开不开刀'); var a = [aorta(F, 12, 48, 110, 'DeBakey Ⅰ', 'I', '升 → 降'), aorta(F, 128, 48, 110, 'DeBakey Ⅱ', 'II', '只在升'), aorta(F, 244, 48, 110, 'DeBakey Ⅲ', 'III', '只在降')]; a.forEach(function (g, i) { q.show(g, 300 + i * 700); }); q.tick = function (t) { a.forEach(function (g, i) { drawPath(g._r, Sh.ease((t - 500 - i * 700) / 900)); }); };
        var b = S('g', null, F); S('path', { d: 'M20,284v8H232v-8M250,284v8H352v-8', stroke: 'var(--mut)', 'stroke-width': 2, fill: 'none' }, b); K.text(b, 126, 314, 'Stanford A 型：急诊手术', { size: 15, bold: true, anchor: 'middle', color: C.red }); K.text(b, 301, 314, 'B 型：先吃药', { size: 15, bold: true, anchor: 'middle', color: C.blue }); q.show(b, 2500);
        H.card(F, q, 330, '降压顺序不能反', ['① β 受体拮抗剂：心率 60～80', '② 硝普钠：收缩压 100～120', '先单用硝普钠 → 心跳加快 → 撕得更长'], C.amber, 3300, { size: 13.5, tsize: 15 });
      } },
    { id: 'dvt', name: '下肢深静脉血栓', short: '深静脉血栓', group: G1, p: '第 10 版 p340–341',
      rows: [
        ['病因', '静脉壁损伤 + 血流淤滞 + 高凝状态；手术、制动、骨折、肿瘤、妊娠、口服雌激素'],
        ['表现', '一侧下肢突然肿胀、疼痛、皮温高；小腿肌肉静脉丛：Homans 征、Neuhof 征阳性；股青肿、股白肿是急症'],
        ['并发症', '肺栓塞（最怕）；半年后可有静脉曲张、色素沉着、溃疡'],
        ['诊断', '首选加压超声；D-二聚体正常基本可以排除，升高不能确诊'],
        ['治疗', '卧床、抬高患肢；抗凝是基础，至少 3 个月；华法林要和肝素重叠 4～5 天，INR 2.0～3.0；14 天内肿得厉害或缺血：导管溶栓、取栓'],
        ['管理', '下腔静脉滤器：不能抗凝、抗凝时出血、充分抗凝仍复发']
      ],
      key: '术后或久卧 + 单侧下肢肿痛 → 深静脉血栓；加压超声；抗凝（2025-06 大题合并肺栓塞）',
      mix: '浅静脉炎：沿静脉走行的红肿条索，不易脱落；动脉闭塞：肢体凉、苍白、无脉，不肿。',
      fig: function (F, q) {
        H.cap(F, '血块从腿到肺'); var P = K.person(F, 112, 52, .84, {}), leg = S('g', null, F), a = P.at('calfL'), b = P.at([12, 160]), cH = P.at([2, 92]), lu = P.at([-14, 82]); S('ellipse', { cx: a[0], cy: a[1], rx: 18, ry: 36, fill: C.red, 'fill-opacity': .28, stroke: C.red, 'stroke-width': 2 }, leg); q.show(leg, 500); var path = S('path', { d: 'M' + a[0] + ',' + a[1] + 'L' + b[0] + ',' + b[1] + 'L' + cH[0] + ',' + cH[1] + 'L' + lu[0] + ',' + lu[1], stroke: C.blue, 'stroke-width': 3, 'stroke-dasharray': '5 6', fill: 'none' }, F); q.show(path, 1200); var clot = S('circle', { r: 7, fill: '#7a1022', stroke: '#fff', 'stroke-width': 1.5 }, F), len = path.getTotalLength ? path.getTotalLength() : 0; q.tick = function (t) { if (!len) len = path.getTotalLength(); var k = Sh.clamp((t % 4200 - 900) / 2400, 0, 1), p = path.getPointAtLength(len * k); clot.setAttribute('cx', p.x); clot.setAttribute('cy', p.y); };
        var g = S('g', null, F); K.text(g, 206, 96, '肺栓塞', { size: 16, bold: true, color: C.red }); K.text(g, 206, 116, '气短、胸痛、晕厥', { size: 13 }); K.text(g, 206, 286, '一侧腿肿痛', { size: 16, bold: true, color: C.red }); K.text(g, 206, 306, '两侧小腿周径不等', { size: 13 }); q.show(g, 1500);
        H.card(F, q, 356, '三个要素', '血管壁坏了、血流慢了、血变稠了', C.purple, 2600, { size: 13.5, tsize: 15 }); H.foot(F, '抗凝至少 3 个月', C.green);
      } },
    { id: 'aso', name: '下肢动脉硬化闭塞症', short: '下肢动脉闭塞', group: G1, p: '第 10 版 p338–340',
      rows: [
        ['病因', '动脉粥样硬化；老年、吸烟、糖尿病、高血压、高血脂；股、腘动脉受累最多（80%～90%）'],
        ['表现', '间歇性跛行：走一段就小腿痛，停下就好；加重后静息痛、溃疡、坏疽；远端脉搏弱、皮肤凉、毛发少'],
        ['诊断', '最简单：踝肱指数 <0.90 提示有病，正常 1.0～1.4，>1.40 多是血管钙化；CTA、磁共振血管造影确诊'],
        ['治疗', '戒烟、控制危险因素；规律步行锻炼（每周 ≥3 次，每次 30～45 分钟）；西洛他唑治跛行；阿司匹林或氯吡格雷；有静息痛、坏疽时介入或搭桥']
      ],
      key: '老年吸烟糖尿病 + 间歇性跛行 + 踝肱指数 <0.90',
      mix: '血栓闭塞性脉管炎：青年男性重度吸烟，游走性浅静脉炎；大动脉炎：年轻女性，两臂血压不等或无脉；椎管狭窄：弯腰缓解。',
      fig: function (F, q) {
        H.cap(F, '走一走就疼，停一停就好'); var P = K.person(F, 100, 52, .92, {}), a = P.at('calfL'), g = S('g', null, F); S('circle', { cx: a[0], cy: a[1], r: 21, fill: C.red, 'fill-opacity': .3, stroke: C.red, 'stroke-width': 2 }, g); q.show(g, 600); q.tick = function (t) { g.setAttribute('opacity', t < 600 ? 0 : (.55 + .45 * Math.sin(t / 260)).toFixed(2)); };
        var b = S('g', null, F); S('rect', { x: 196, y: 54, width: 160, height: 140, rx: 12, fill: K.mix(C.blue, 10), stroke: K.mix(C.blue, 60) }, b); K.text(b, 276, 80, '踝肱指数', { size: 16, bold: true, anchor: 'middle', color: C.blue }); K.text(b, 276, 106, '踝部收缩压', { size: 14, anchor: 'middle' }); S('path', { d: 'M222,115H330', stroke: 'var(--ink)', 'stroke-width': 2 }, b); K.text(b, 276, 133, '上臂收缩压', { size: 14, anchor: 'middle' }); K.text(b, 276, 164, '90 ÷ 140 = 0.64', { size: 15.5, bold: true, anchor: 'middle', color: C.red }); K.text(b, 276, 184, '<0.90 就有问题', { size: 13, anchor: 'middle' }); q.show(b, 1300);
        var y = 210, d = S('g', null, F); [['Ⅰ', '没有症状', C.green], ['Ⅱ', '间歇性跛行', C.amber], ['Ⅲ', '静息痛', C.orange], ['Ⅳ', '溃疡、坏疽', C.red]].forEach(function (r, i) { S('rect', { x: 196, y: y + i * 34, width: 160, height: 29, rx: 8, fill: K.mix(r[2], 18), stroke: r[2] }, d); K.text(d, 212, y + 20 + i * 34, r[0] + '　' + r[1], { size: 14, bold: true }); }); q.show(d, 2200); H.card(F, q, 382, 'Fontaine 分期', 'Ⅲ、Ⅳ 期要尽快开通血管', C.orange, 3200, { size: 13.5, tsize: 15 });
      } },
    { id: 'myocard', name: '病毒性心肌炎', short: '心肌炎', group: G2, p: '第 10 版 p285–287',
      rows: [
        ['病因', '病毒，最常见柯萨奇病毒 B3；还有埃可病毒、腺病毒、流感病毒、冠状病毒'],
        ['表现', '发病前 1～3 周有感冒或腹泻；胸闷、心悸、乏力；心率快和体温不平行；第一心音低钝、奔马律；重的急性心衰、休克、猝死'],
        ['诊断', '肌钙蛋白、CK-MB 升高；心电图：室性心律失常、房室传导阻滞、ST-T 改变；心脏磁共振很有价值；确诊靠心肌活检，病毒抗体只作参考'],
        ['治疗', '卧床休息、营养心肌、抗心律失常、抗心衰；不主张早期常规用激素；严重心律失常、心源性休克时尽早用；高度房室传导阻滞装临时起搏器'],
        ['管理', '暴发性：早用机械循环支持；半数以上可痊愈，部分变成扩张型心肌病']
      ],
      key: '青少年 + 感冒后 1～3 周 + 心悸胸闷 + 肌钙蛋白高、心律失常 → 病毒性心肌炎',
      mix: '心梗：有危险因素、心电图定位、冠脉有病变；扩张型心肌病：病史长、心腔明显大；风湿热：游走性大关节炎、抗链 O 高。',
      fig: function (F, q) {
        H.cap(F, '感冒后 1～3 周，心肌遭殃'); var h = M.heart4(F, 180, 146, .94, { lva: 33, ef: .2 }), sp = S('g', null, h.over || F), R = M.rnd(5); for (var i = 0; i < 24; i++) { var side = i % 2, u = R(), x = side ? 82 - 34 * u * u + R() * 4 : 2 + 26 * u * u - R() * 4, y = 12 + u * 78; S('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: (2.6 + R() * 2).toFixed(1), fill: '#e8b63c', stroke: '#7a5a10', 'stroke-width': .8 }, sp); } q.show(sp, 1000);
        var g = S('g', null, F); M.lead(g, 16, 262, 340, 92, '', function (t) { return M.beat({ st: -.05, t: -.12 })(t); }, { sec: 4, rr: .62, mv: 40, mid: .62 }); K.text(g, 186, 374, '窦性心动过速 + T 波倒置，常有室性早搏', { size: 13, bold: true, anchor: 'middle' }); q.show(g, 2000); q.tick = function (t) { h.beat(t, 560); };
        H.card(F, q, 390, '听诊', '第一心音低钝、奔马律、心率和体温不相称', C.red, 3200, { size: 13.5, tsize: 15 });
      } },
    { id: 'rf', name: '风湿热', short: '风湿热', group: G2, p: '第 10 版 p312–314',
      rows: [
        ['病因', 'A 组乙型溶血性链球菌咽炎后 2～6 周，免疫反应'],
        ['表现', '主要表现 5 个：心脏炎、多关节炎（大关节、游走、不留畸形）、舞蹈病、环形红斑、皮下结节'],
        ['诊断', 'Jones 标准：链球菌感染证据 + 2 个主要表现；或 1 个主要 + 2 个次要（发热、关节痛、既往风湿热史等）'],
        ['治疗', '青霉素清除链球菌；只有关节炎用阿司匹林；有心脏炎用糖皮质激素'],
        ['预防', '长效青霉素（苄星青霉素）长期预防复发，保护瓣膜：最常留下二尖瓣狭窄']
      ],
      key: '链球菌咽炎后 + 游走性大关节炎 + 心脏炎 → 风湿热；苄星青霉素防复发',
      mix: '类风湿：小关节、对称、留畸形；感染性心内膜炎：血培养阳性、赘生物、栓塞。',
      fig: function (F, q) {
        H.cap(F, '五个主要表现'); var P = K.person(F, 104, 48, .96, {}), L = [[[0, 24], '舞蹈病', C.purple, 86], [[6, 88], '心脏炎', C.red, 142], [[-20, 104], '环形红斑', C.pink || C.orange, 198], [[61, 156], '皮下结节', C.amber, 254], [[23, 268], '多关节炎：游走', C.blue, 318]]; L.forEach(function (l, i) { var g = S('g', null, F), a = P.at(l[0]); S('circle', { cx: a[0], cy: a[1], r: 9, fill: l[2], 'fill-opacity': .5, stroke: l[2], 'stroke-width': 2 }, g); S('path', { d: 'M' + (a[0] + 9) + ',' + a[1] + 'L222,' + l[3], stroke: l[2], 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, g); S('rect', { x: 222, y: l[3] - 19, width: 136, height: 38, rx: 10, fill: K.mix(l[2], 15), stroke: l[2] }, g); K.text(g, 290, l[3] + 6, l[1], { size: 15, bold: true, anchor: 'middle' }); q.show(g, 400 + i * 600); }); H.card(F, q, 388, '次要表现', '发热、关节痛、既往风湿热或风湿性心脏病史', C.mut, 3600, { size: 13.5, tsize: 15 });
      } },
    { id: 'shunt', name: '左向右分流先心病：房缺、室缺、动脉导管未闭', short: '房缺室缺导管', group: G3, p: '第 10 版 p288–290',
      rows: [
        ['定义', '成人最常见是房间隔缺损；三者晚期都可变成右向左分流（Eisenmenger 综合征），出现青紫，此时不能再关'],
        ['表现', '房缺：胸骨左缘第 2 肋间收缩期杂音，肺动脉瓣区第二心音亢进、固定分裂'],
        ['表现', '室缺：胸骨左缘第 3～4 肋间粗糙的全收缩期杂音，伴震颤'],
        ['表现', '动脉导管未闭：胸骨左缘第 2 肋间和左锁骨下连续性机器样杂音，多伴震颤；透视可见肺门舞蹈征'],
        ['诊断', '超声心动图；房缺：右心大、右束支阻滞；室缺和导管未闭：左心大'],
        ['治疗', '介入封堵为主，不合适的手术；重度阻力型肺动脉高压不能关闭']
      ],
      key: '固定分裂 → 房缺；胸骨左缘 3～4 肋间全收缩期杂音 → 室缺；连续性机器样 → 动脉导管未闭',
      mix: '肺动脉瓣狭窄：第 2 肋间喷射性杂音，第二心音减弱；二尖瓣反流：全收缩期杂音在心尖，向腋下传。',
      fig: function (F, q) {
        H.cap(F, '洞在哪儿，声音就在哪儿'); var h = M.heart4(F, 186, 150, .92, {}), o = S('g', null, F); var P1 = h.at ? h.at('ra') : null; q.tick = function (t) { h.beat(t, 820); pcg.forEach(function (p) { p.tick(t); }); }; var pcg = []; [['房缺', [{ k: 'diamond', c: C.blue }], C.blue, '固定分裂'], ['室缺', [{ k: 'holo', c: C.red }], C.red, '全收缩期'], ['导管未闭', [{ k: 'cont', c: C.purple }], C.purple, '连续性']].forEach(function (r, i) { var y = 258 + i * 70, g = S('g', null, F); S('rect', { x: 12, y: y, width: 348, height: 62, rx: 10, fill: K.mix(r[2], 7), stroke: K.mix(r[2], 45) }, g); K.text(g, 26, y + 27, r[0], { size: 15.5, bold: true, color: r[2] }); K.text(g, 26, y + 48, r[3], { size: 13 }); pcg.push(M.pcg(g, { x: 104, y: y + 4, w: 246, h: 54, cyc: 2, phase: false, mur: r[1] })); q.show(g, 1000 + i * 800); });
      } },
    { id: 'tof', name: '法洛四联症', short: '法洛四联症', group: G3, p: '第 10 版 p294–295',
      rows: [
        ['定义', '最常见的发绀型先心病：肺动脉狭窄、室间隔缺损、主动脉骑跨、右心室肥厚'],
        ['机制', '肺动脉口窄是关键：血去不了肺，经室缺和骑跨的主动脉流向全身'],
        ['表现', '自幼进行性青紫、活动后气短、爱蹲踞、杵状指；胸骨左缘收缩期喷射性杂音，肺动脉瓣第二心音减弱或消失；缺氧发作会晕厥'],
        ['诊断', '胸片：靴形心，肺纹理减少；心电图：电轴右偏、右心室肥厚；超声确诊；红细胞增多'],
        ['治疗', '手术根治；并发症：脑梗死、脑脓肿、感染性心内膜炎']
      ],
      key: '自幼青紫 + 蹲踞 + 靴形心、肺血少 → 法洛四联症',
      mix: 'Eisenmenger：青紫出现晚，肺动脉瓣第二心音亢进、肺动脉段突出。',
      fig: function (F, q) {
        H.cap(F, '四样缺陷'); var h = M.heart4(F, 112, 160, .98, { rvw: 17 }); q.tick = function (t) { h.beat(t, 800); }; var L = [['① 肺动脉狭窄', 262, 76, C.red], ['② 室间隔缺损', 262, 116, C.orange], ['③ 主动脉骑跨', 262, 156, C.purple], ['④ 右心室肥厚', 262, 196, C.blue]]; L.forEach(function (l, i) { var g = S('g', null, F); S('rect', { x: 238, y: l[2] - 21, width: 124, height: 32, rx: 9, fill: K.mix(l[3], 16), stroke: l[3] }, g); K.text(g, 300, l[2], l[0], { size: 14, bold: true, anchor: 'middle' }); q.show(g, 500 + i * 600); });
        var b = S('g', null, F); S('rect', { x: 16, y: 274, width: 158, height: 148, rx: 12, fill: 'var(--scr)', stroke: 'var(--line)' }, b); S('path', { d: 'M88,286c-30,-4 -52,40 -54,112h46c4,-30 10,-60 16,-74Z M102,286c30,-4 50,40 52,112h-22c-8,-20 -26,-30 -34,-40Z', fill: '#2a3337' }, b); S('path', { d: 'M92,300c4,12 0,26 -6,38c-14,14 -22,32 -22,54h72c6,-8 6,-20 -6,-26c-16,-8 -22,-18 -22,-34c0,-14 -4,-24 -6,-32Z', fill: '#dfe6e8' }, b); K.text(b, 95, 440, '靴形心，肺血少', { size: 14, bold: true, anchor: 'middle' }); q.show(b, 3000); var c = K.card(F, 186, 274, 172, 0, '为什么蹲着舒服', '蹲下后全身阻力升高，更多的血被逼进肺里', { color: C.green, size: 13.5, tsize: 15 }); q.show(c.g, 3800);
      } },
    { id: 'neuro', name: '心血管神经症', short: '心血管神经症', group: G4, p: '第 10 版 p342–343',
      rows: [
        ['定义', '有心血管症状，但查不到器质性心脏病；青中年女性、围绝经期多见'],
        ['表现', '主诉多、多变、体征少：心悸、叹息样呼吸、心前区刺痛（心尖部小范围，几秒或好几天，和劳累无关，硝酸甘油无效），失眠焦虑'],
        ['诊断', '排除性诊断：先排除心绞痛、甲亢、心肌炎、二尖瓣脱垂、嗜铬细胞瘤'],
        ['治疗', '解释安慰、心理治疗、规律运动；β 受体拮抗剂减慢心率；必要时抗焦虑']
      ],
      key: '症状一大堆，体征和检查都没有；疼一个点、与劳累无关、硝酸甘油无效',
      mix: '心绞痛：胸骨后一片、压榨感、劳累诱发、3～5 分钟、含硝酸甘油几分钟就好。',
      fig: function (F, q) {
        H.cap(F, '一指禅，还是一巴掌'); [['心血管神经症', 92, C.blue, 5, '一个点、刺痛'], ['心绞痛', 280, C.red, 20, '一大片、压榨']].forEach(function (r, i) { var g = S('g', null, F), P = K.person(g, r[1], 56, .76, {}), a = P.at(i ? [0, 84] : [12, 98]); S('circle', { cx: a[0], cy: a[1], r: r[3], fill: r[2], 'fill-opacity': i ? .35 : .9, stroke: r[2], 'stroke-width': 2 }, g); K.text(g, r[1], 342, r[0], { size: 15, bold: true, anchor: 'middle', color: r[2] }); K.text(g, r[1], 362, r[4], { size: 13, anchor: 'middle' }); q.show(g, 400 + i * 900); });
        H.tab(F, q, 376, [98, 124, 126], ['', '神经症', '心绞痛'], [['诱因', '紧张、安静时', '劳累、饱餐'], ['硝酸甘油', '没用', '几分钟缓解']], 2400, { rh: 30, hh: 28 });
      } },
    { id: 'onco', name: '肿瘤治疗的心脏毒性', short: '肿瘤心脏病', group: G4, p: '第 10 版 p344–347',
      rows: [
        ['机制', '蒽环类（多柔比星）：和累积剂量有关，多不可逆；曲妥珠单抗：和剂量无关，停药多可恢复'],
        ['并发症', '免疫检查点抑制剂（PD-1）：心肌炎，少见但病死率高（约 40%～66%）'],
        ['诊断', '化疗前先做基线评估，之后定期查超声心动图、肌钙蛋白、利钠肽；射血分数新降 ≥10%，或新降到 50% 以下'],
        ['预防', '高危者化疗前就用 ACEI 或 ARB、β 受体拮抗剂；蒽环类减量、换脂质体、加右雷佐生'],
        ['治疗', '按心衰指南用药；免疫性心肌炎：停药 + 大剂量激素']
      ],
      key: '多柔比星：累积剂量、不可逆；曲妥珠单抗：无关剂量、可逆；PD-1：心肌炎，用激素',
      fig: function (F, q) {
        H.cap(F, '射血分数怎么掉'); var ch = K.chart(F, { x: 56, y: 60, w: 296, h: 190, x0: 0, x1: 12, y0: 20, y1: 70, xticks: [[0, '化疗'], [6, '半年'], [12, '1 年']], yticks: [[30, '30%'], [50, '50%'], [60, '60%']], tsize: 12, grid: true, series: [{ pts: [[0, 62], [3, 58], [6, 50], [9, 40], [12, 33]], color: C.red, width: 3.6, label: '多柔比星：越用越差', lpos: [6.4, 28] }, { pts: [[0, 62], [2, 56], [4, 47], [5, 45], [7, 52], [9, 58], [12, 60]], color: C.blue, width: 3.6, label: '曲妥珠单抗：停药回升', lpos: [6.6, 66] }] }); q.tick = function (t) { ch.to((t - 500) / 3200 * 12, false); }; H.card(F, q, 290, 'PD-1 类免疫药', '心肌炎发生率 0.06%～3.8%，一旦发生很凶', C.purple, 2600, { size: 13.5, tsize: 15 }); H.card(F, q, 372, '每次化疗前后', '超声心动图 + 肌钙蛋白 + 利钠肽', C.green, 3400, { size: 13.5, tsize: 15 });
      } }
  ];

  var QUIZ = [
    { id: 'dissect', q: '高血压病人突发胸背部撕裂样剧痛，右臂血压 180/100、左臂 130/80 mmHg，心电图无 ST 段抬高。首选检查', o: ['冠状动脉造影', '主动脉 CTA', 'D-二聚体', '胸部 X 线', '运动试验'], a: 1, why: '两臂血压不等提示主动脉夹层' },
    { id: 'dissect', q: '主动脉夹层降压，正确的顺序是', o: ['先硝普钠，后 β 受体拮抗剂', '先 β 受体拮抗剂，后硝普钠', '只用利尿剂', '先肼屈嗪', '先溶栓'], a: 1, why: '避免反射性心率加快使夹层扩展' },
    { id: 'dissect', q: 'Stanford A 型主动脉夹层的治疗原则是', o: ['单纯降压', '急诊外科手术', '溶栓', '抗凝', '择期腔内修复'], a: 1, why: '累及升主动脉，易破裂、压塞' },
    { id: 'dvt', q: '诊断下肢深静脉血栓首选', o: ['静脉造影', '加压超声', 'D-二聚体', 'CT', '血管造影'], a: 1, why: '无创，近端敏感性达 95%' },
    { id: 'dvt', q: '急性近端深静脉血栓，抗凝治疗至少', o: ['2 周', '1 个月', '3 个月', '1 年', '终身'], a: 2, why: '复发或肿瘤病人可延长' },
    { id: 'dvt', q: '下腔静脉滤器置入的指征是', o: ['所有深静脉血栓', '有抗凝禁忌证', '小腿肌间静脉血栓', '预防性放置', '年龄 >70 岁'], a: 1, why: '还有充分抗凝仍复发' },
    { id: 'aso', q: '提示下肢动脉闭塞的踝肱指数是', o: ['<0.90', '0.95', '1.0', '1.2', '1.4'], a: 0, why: '正常 1.0～1.4' },
    { id: 'aso', q: '30 岁男性，每天吸烟 40 支，足趾坏疽，反复游走性浅静脉炎。最可能是', o: ['动脉硬化闭塞症', '血栓闭塞性脉管炎', '大动脉炎', '糖尿病足', '雷诺病'], a: 1, why: 'Buerger 病' },
    { id: 'myocard', q: '引起病毒性心肌炎最常见的病毒是', o: ['EB 病毒', '柯萨奇病毒 B 组', '鼻病毒', '单纯疱疹病毒', '乙肝病毒'], a: 1, why: '肠道病毒' },
    { id: 'myocard', q: '18 岁，腹泻 2 周后心悸、胸闷，心率 120 次/分，体温 37.2 ℃，肌钙蛋白升高，心电图频发室早。诊断考虑', o: ['急性心肌梗死', '病毒性心肌炎', '甲亢', '心血管神经症', '风湿热'], a: 1, why: '前驱感染 + 心肌损伤 + 心律失常' },
    { id: 'rf', q: '风湿性关节炎的特点是', o: ['小关节、对称、畸形', '大关节、游走性、不留畸形', '单关节化脓', '晨僵 >1 小时', '第一跖趾关节红肿'], a: 1, why: '和类风湿相反' },
    { id: 'rf', q: '预防风湿热复发首选', o: ['阿司匹林', '苄星青霉素', '泼尼松', '头孢曲松', '红霉素'], a: 1, why: '长效青霉素' },
    { id: 'shunt', q: '肺动脉瓣区第二心音亢进伴固定分裂，见于', o: ['室间隔缺损', '房间隔缺损', '动脉导管未闭', '法洛四联症', '主动脉瓣狭窄'], a: 1, why: '成人最常见的先心病' },
    { id: 'shunt', q: '胸骨左缘第 2 肋间连续性机器样杂音，见于', o: ['房间隔缺损', '室间隔缺损', '动脉导管未闭', '二尖瓣狭窄', '肺动脉瓣狭窄'], a: 2, why: '分流贯穿收缩期和舒张期' },
    { id: 'tof', q: '胸片呈靴形心、肺纹理减少，自幼青紫。诊断是', o: ['房间隔缺损', '法洛四联症', '动脉导管未闭', '室间隔缺损', '扩张型心肌病'], a: 1, why: '最常见的发绀型先心病' },
    { id: 'onco', q: '与累积剂量有关、多不可逆的心脏毒性药物是', o: ['曲妥珠单抗', '多柔比星', '紫杉醇', '帕博利珠单抗', '氟尿嘧啶'], a: 1, why: '蒽环类' }
  ];
  var TABLE = '<h2>一病一眼</h2><div class="tw"><table><tr><th>病</th><th>题眼</th><th>页码</th></tr>' + D.map(function (d) { return '<tr><td><b>' + Sh.esc(d.name) + '</b></td><td>' + Sh.esc(d.key) + '</td><td>' + Sh.esc(d.p.replace('第 10 版 ', '')) + '</td></tr>'; }).join('') + '</table></div>' + '<h2>急性胸痛五分钟分诊</h2>' + M.tb(['病', '疼法', '一锤定音'], [['急性心梗', '压榨，>30 分钟', '心电图 + 肌钙蛋白'], ['主动脉夹层', '撕裂，一开始最重', 'CTA'], ['肺栓塞', '胸膜样痛 + 气短', 'CTPA'], ['气胸', '突发一侧痛', '胸片'], ['心包炎', '前倾减轻', '广泛 ST 弓背向下抬高']]);
  K.page({
    title: '内科学次重点·循环', sub: '主动脉夹层、下肢深静脉血栓、下肢动脉闭塞、病毒性心肌炎、风湿热、先心病、心血管神经症、肿瘤治疗的心脏毒性，' + D.length + ' 张速查卡',
    items: D.map(A.item), quiz: QUIZ, table: TABLE, tableName: '一病一眼'
  });
})();
