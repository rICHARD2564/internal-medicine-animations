/* 内科学（1）B 型配伍题速刷：每组 5 个备选答案 + 5 个题干，点题干再点答案连线；自编练习，按人卫《内科学》第 10 版核对 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, C = K.C, M = window.Med, LET = 'ABCDE';
  var AUTO = Sh.mode === 'shot' || Sh.tour, st = null, L = {}, KEY = 'im-b-done', store = {};
  try { store = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { store = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { } }
  /* 组：[代号, 名称, 组别, 备选答案 5 个, 题干 [[文字, 答案序号, 为什么], …], 页码] */
  var G = [
    ['sputum', '看痰猜病原', '呼吸', ['肺炎链球菌', '肺炎克雷伯菌', '铜绿假单胞菌', '厌氧菌', '金黄色葡萄球菌'], [['铁锈色痰', 0, '大叶性肺炎'], ['砖红色胶冻状痰', 1, '酗酒，叶间隙下坠'], ['蓝绿色脓痰', 2, '支扩、医院感染'], ['脓臭痰，醉酒后', 3, '吸入性肺脓肿'], ['脓血痰，液气囊腔', 4, '皮肤感染、流感后']], 'p49'],
    ['tbdrug', '抗结核药的不良反应', '呼吸', ['异烟肼', '利福平', '吡嗪酰胺', '乙胺丁醇', '链霉素'], [['手脚麻木，补维生素 B₆', 0, '周围神经炎'], ['关节痛，血尿酸升高', 2, '抑制尿酸排泄'], ['视力下降，红绿分不清', 3, '视神经炎'], ['耳鸣、听力下降', 4, '耳毒性、肾毒性'], ['尿液、眼泪发红', 1, '多无害；要查肝功能']], 'p81'],
    ['lungca', '肺癌类型对号入座', '呼吸', ['鳞癌', '腺癌', '小细胞癌', '大细胞癌', '类癌'], [['老年男性吸烟，肺门肿块伴空洞，高钙', 0, '中央型'], ['女性不吸烟，周围型结节，常有 EGFR 突变', 1, '可用靶向药'], ['低钠血症，早期纵隔转移', 2, '副癌综合征多见'], ['对化疗、放疗最敏感', 2, '一般不首选手术'], ['皮肤潮红、腹泻，5-羟色胺升高', 4, '类癌综合征']], 'p87–90'],
    ['hypox', '低氧的四种机制', '呼吸', ['肺泡通气不足', '通气/血流比例失调', '弥散障碍', '肺内分流', '氧耗量增加'], [['吗啡中毒，呼吸 6 次/分', 0, 'CO₂ 同时升高'], ['慢阻肺低氧最主要的机制', 1, '吸氧有效'], ['肺纤维化，活动后低氧', 2, '气血屏障变厚'], ['ARDS 的顽固低氧，吸氧难纠正', 3, '血流过没有气的肺泡'], ['高热、寒战使低氧加重', 4, '需求变大']], 'p148–150'],
    ['effus', '胸水是谁的', '呼吸', ['结核性胸膜炎', '恶性胸腔积液', '脓胸', '心力衰竭', '乳糜胸'], [['草黄色，ADA 58 U/L，淋巴细胞为主', 0, 'ADA >45'], ['血性，长得快，CEA 80 μg/L', 1, '找癌细胞'], ['脓性，pH 6.8，糖很低', 2, '要引流'], ['清亮，双侧，蛋白 16 g/L', 3, '漏出液，利尿'], ['乳白色，甘油三酯高', 4, '胸导管破裂']], 'p129–131'],
    ['murmur', '听杂音认瓣膜', '循环', ['二尖瓣狭窄', '二尖瓣关闭不全', '主动脉瓣狭窄', '主动脉瓣关闭不全', '梗阻性肥厚型心肌病'], [['心尖部舒张期隆隆样', 0, '开瓣音、二尖瓣面容'], ['心尖部全收缩期吹风样，向腋下传', 1, '左房左室大'], ['胸骨右缘第 2 肋间喷射性，向颈部传', 2, '三联征'], ['胸骨左缘第 3 肋间舒张期叹气样', 3, '脉压大、水冲脉'], ['胸骨左缘 3～4 肋间，下蹲减轻、站立增强', 4, '猝死风险']], 'p299–310'],
    ['ecg', '看图说病', '循环', ['心房扑动', '心房颤动', '预激综合征', '二度Ⅰ型房室阻滞', '室性心动过速'], [['锯齿状 F 波，300 次/分左右', 0, '多 2:1 下传'], ['P 波消失，RR 绝对不齐', 1, '先评估抗凝'], ['PR 短，QRS 起始有 δ 波', 2, '旁路传导'], ['PR 逐次延长，直到脱落一次', 3, '文氏现象'], ['宽 QRS，见心室夺获和融合波', 4, '房室分离']], 'p200–216'],
    ['mi', '心梗在哪堵墙', '循环', ['前间壁', '广泛前壁', '下壁', '高侧壁', '正后壁'], [['V₁～V₃', 0, '前降支'], ['V₁～V₅', 1, '前降支近段'], ['Ⅱ、Ⅲ、aVF', 2, '多为右冠'], ['Ⅰ、aVL', 3, '回旋支或对角支'], ['V₇～V₉', 4, '要加做后壁导联']], 'p251'],
    ['htncon', '这个病人不能用', '循环', ['氢氯噻嗪', '美托洛尔', '依那普利', '螺内酯', '维拉帕米'], [['痛风', 0, '升高尿酸'], ['支气管哮喘', 1, '收缩支气管'], ['双侧肾动脉狭窄、妊娠', 2, '肾功能恶化、致畸'], ['男性，乳房发育、胀痛', 3, '抗雄激素作用；高钾也不能用'], ['射血分数 28% 的心衰', 4, '抑制心肌收缩']], 'p266–269'],
    ['arrdrug', '心律失常怎么选药', '循环', ['腺苷', '硫酸镁', '利多卡因', '美托洛尔', '阿托品'], [['阵发性室上速，刺激迷走无效', 0, '几秒起效'], ['QT 延长后的尖端扭转型室速', 1, '同时补钾'], ['洋地黄中毒引起的室性心律失常', 2, '低钾先补钾'], ['房颤，心率 130，血压正常', 3, '控制心室率'], ['下壁心梗，窦性心动过缓 40 次/分', 4, '无效临时起搏']], 'p205–220'],
    ['pulse', '摸脉搏认病', '循环', ['交替脉', '奇脉', '水冲脉', '脉搏短绌', '细迟脉'], [['左心衰竭', 0, '一强一弱'], ['心脏压塞', 1, '吸气时变弱'], ['主动脉瓣关闭不全', 2, '脉压大'], ['心房颤动', 3, '脉率少于心率'], ['重度主动脉瓣狭窄', 4, '升得慢、幅度小']], 'p299–318'],
    ['cause', '最常见的病因', '循环', ['风湿热', '瓣膜退行性钙化', '结核', '冠心病', '柯萨奇病毒'], [['二尖瓣狭窄', 0, '青中年女性多'], ['老年人主动脉瓣狭窄', 1, '65 岁以上'], ['我国缩窄性心包炎', 2, '钙化'], ['慢性心力衰竭', 3, '其次高血压'], ['病毒性心肌炎', 4, 'B 组最多']], 'p176、p285、p299–318'],
    ['stomach', '上腹痛怎么分', '消化', ['胃溃疡', '十二指肠溃疡', '幽门梗阻', '胃泌素瘤', '胃癌'], [['进餐后半小时到 1 小时疼', 0, '餐后痛'], ['饥饿痛、夜间痛，进食缓解', 1, '多在球部'], ['呕吐隔夜宿食，振水音', 2, '低钾低氯碱中毒'], ['多发、位置怪、难治、腹泻', 3, '查胃泌素'], ['老年消瘦，左锁骨上淋巴结肿大', 4, '胃镜活检']], 'p374–380'],
    ['bowel', '看溃疡认肠病', '消化', ['溃疡性结肠炎', '克罗恩病', '肠结核', '阿米巴肠病', '结肠癌'], [['连续、弥漫、浅溃疡，从直肠起', 0, '脓血便'], ['纵行溃疡、卵石征', 1, '全层、瘘管'], ['环形溃疡，回盲部', 2, '沿淋巴管环行'], ['烧瓶样溃疡，间隔黏膜正常', 3, '果酱样便'], ['菜花样肿块，肠腔狭窄', 4, '活检确诊']], 'p383–396'],
    ['ascites', '腹水是谁的', '消化', ['肝硬化', '结核性腹膜炎', '自发性细菌性腹膜炎', '腹膜转移癌', '胰源性腹水'], [['清亮，血清腹水白蛋白梯度 15 g/L', 0, '≥11 是门脉高压'], ['草黄色，淋巴细胞为主，ADA 高，腹壁柔韧', 1, '抗结核'], ['肝硬化病人发热腹痛，中性粒细胞 600×10⁶/L', 2, '≥250 就用药'], ['血性，长得快，找到癌细胞', 3, 'CEA 高'], ['淀粉酶极高', 4, '胰管破裂']], 'p386、p420–422'],
    ['marker', '抗体和标志物', '消化', ['抗线粒体抗体 M2', '抗平滑肌抗体', '抗壁细胞抗体', '甲胎蛋白', 'CA19-9'], [['原发性胆汁性胆管炎', 0, '瘙痒、碱性磷酸酶高'], ['自身免疫性肝炎', 1, 'IgG 高'], ['自身免疫性胃炎', 2, '恶性贫血'], ['肝细胞癌', 3, '每 6 个月查'], ['胰腺癌', 4, '也用于随访']], 'p371、p409–411、p429、p450'],
    ['cirrtx', '肝硬化并发症用什么', '消化', ['特利加压素', '乳果糖', '头孢曲松', '螺内酯 + 呋塞米', '普萘洛尔'], [['食管静脉曲张正在出血', 0, '降门静脉压'], ['肝性脑病', 1, '酸化肠道'], ['自发性细菌性腹膜炎', 2, '覆盖革兰阴性菌'], ['中量腹水', 3, '100 : 40'], ['止血后预防再出血', 4, '联合套扎']], 'p422–426'],
    ['bleed', '出血量的五道线', '消化', ['>5 ml', '>50 ml', '>250 ml', '>400 ml', '>1000 ml'], [['粪便隐血阳性', 0, '每天'], ['黑便', 1, '柏油样'], ['呕血', 2, '胃内积血'], ['头晕、心慌、乏力', 3, '全身症状'], ['周围循环衰竭', 4, '短时间内']], 'p461'],
    ['antidote', '解毒剂连线', '中毒', ['纳洛酮', '氟马西尼', '小剂量亚甲蓝', '乙酰胺', '维生素 K₁'], [['海洛因过量', 0, '针尖瞳孔'], ['地西泮过量', 1, '嗜睡'], ['亚硝酸盐中毒', 2, '1～2 mg/kg'], ['氟乙酰胺（灭鼠药）', 3, '又名解氟灵'], ['溴敌隆（灭鼠药），牙龈出血', 4, 'PT 延长']], 'p887–900'],
    ['sign', '一眼认毒', '中毒', ['有机磷', '氰化物', '一氧化碳', '亚硝酸盐', '阿托品'], [['大蒜味，瞳孔针尖样', 0, '流涎、肌颤'], ['苦杏仁味，很快昏迷', 1, '抑制细胞色素氧化酶'], ['口唇樱桃红', 2, '高压氧'], ['口唇青紫，血呈巧克力色', 3, '吸氧不缓解'], ['瞳孔散大，皮肤干燥潮红', 4, '谵妄、高热']], 'p880–881']
  ];
  // 题干顺序打乱，避免“第几题选第几个”
  var PERM = [[2, 0, 4, 1, 3], [3, 1, 4, 0, 2], [1, 4, 2, 0, 3], [4, 2, 0, 3, 1], [2, 4, 1, 3, 0], [1, 3, 0, 4, 2]]; G.forEach(function (gr, i) { var s = gr[4], p = PERM[i % PERM.length]; gr[4] = p.map(function (k) { return s[k]; }); });
  var X0 = 24, SW = 500, X1 = 694, OW = 242;
  function draw(gr) {
    return function (g, q) {
      K.title(g, gr[1] + '：5 个题干共用 5 个答案', '第 10 版 ' + gr[5]); var n = gr[4].length, H = 78, gap = (462 - n * H) / (n - 1), Y = function (i) { return 60 + i * (H + gap); }, lines = S('g', null, g);
      st = { gr: gr, stems: [], opts: [], act: 0, ans: {}, done: false, lines: lines };
      gr[4].forEach(function (s, i) { var G1 = S('g', { style: AUTO ? '' : 'cursor:pointer' }, g), y = Y(i), r = S('rect', { x: X0, y: y, width: SW, height: H, rx: 13, class: 'pc', 'stroke-width': 1.6 }, G1); S('circle', { cx: X0 + 28, cy: y + H / 2, r: 15, fill: 'var(--pan)', stroke: 'var(--mut)' }, G1); T(G1, X0 + 28, y + H / 2 + 5.5, String(i + 1), { 'font-size': 15, 'text-anchor': 'middle', 'font-weight': 700 }); K.para(G1, X0 + 56, y + 32, s[0], { size: 17, bold: true, width: SW - 74 }); var w = K.text(G1, X0 + 56, y + H - 13, '', { size: 14 }); G1.addEventListener('click', function () { if (!st.done) setAct(i); }); st.stems.push({ r: r, w: w, y: y + H / 2 }); });
      gr[3].forEach(function (o, i) { var G2 = S('g', { style: AUTO ? '' : 'cursor:pointer' }, g), y = Y(i), r = S('rect', { x: X1, y: y, width: OW, height: H, rx: 13, class: 'pc', 'stroke-width': 1.6 }, G2); T(G2, X1 + 24, y + H / 2 + 6.5, LET[i], { 'font-size': 18, 'text-anchor': 'middle', 'font-weight': 700, class: 't-mut' }); K.para(G2, X1 + 46, o.length > 11 ? y + 34 : y + H / 2 + 6, o, { size: 16, bold: true, width: OW - 58 }); G2.addEventListener('click', function () { if (!st.done) choose(i); }); st.opts.push({ r: r, y: y + H / 2 }); });
      if (AUTO) { gr[4].forEach(function (s, i) { q.at(900 + i * 1700, function () { link(i, s[1], true); }); }); } else setAct(0);
    };
  }
  function paint(o, c, w) { o.r.style.stroke = c || ''; o.r.style.fill = c ? K.mix(c, 14) : ''; o.r.setAttribute('stroke-width', w || 1.6); }
  function setAct(i) { st.act = i; st.stems.forEach(function (s, k) { if (st.ans[k] == null) paint(s, k === i ? C.blue : null, k === i ? 3 : 1.6); }); }
  function link(i, o, ok) {
    var s = st.stems[i], t = st.opts[o], c = ok ? C.green : C.red; if (s.line) s.line.remove(); s.line = S('path', { d: 'M' + (X0 + SW + 3) + ',' + s.y + 'C' + (X0 + SW + 80) + ',' + s.y + ' ' + (X1 - 80) + ',' + t.y + ' ' + (X1 - 3) + ',' + t.y, fill: 'none', stroke: c, 'stroke-width': 3.4, 'stroke-linecap': 'round', 'stroke-dasharray': ok ? null : '7 6' }, st.lines);
    paint(s, c, 2.4); if (ok) { paint(t, c, 2.4); s.w.textContent = '→ ' + LET[o] + '. ' + st.gr[3][o] + '：' + st.gr[4][i][2]; s.w.style.fill = c; } else { s.w.textContent = '不是 ' + LET[o] + '，再想想'; s.w.style.fill = c; }
  }
  function choose(o) {
    var i = st.act, right = st.gr[4][i][1]; if (st.ans[i] === right) return; if (st.ans[i] == null && o !== right) st.miss = 1; link(i, o, o === right); if (o === right) { st.ans[i] = o; var nx = [0, 1, 2, 3, 4].filter(function (k) { return k < st.gr[4].length && st.ans[k] == null; })[0]; if (nx == null) finish(); else setAct(nx); }
  }
  function finish() { st.done = true; store[st.gr[0]] = st.miss ? 'no' : 'ok'; save(); marks(); }
  function reveal() { if (!st || st.done) return; st.miss = 1; st.gr[4].forEach(function (s, i) { if (st.ans[i] == null) { link(i, s[1], true); st.ans[i] = s[1]; } }); finish(); }
  function marks() { var ok = 0, all = 0; [].forEach.call(document.querySelectorAll('.chip'), function (b) { var r = store[b.getAttribute('data-id')]; b.classList.toggle('ok', r === 'ok'); b.classList.toggle('no', r === 'no'); }); G.forEach(function (x) { if (store[x[0]]) { all++; if (store[x[0]] === 'ok') ok++; } }); if (L.score) L.score.textContent = '做完 ' + all + ' / ' + G.length + ' 组，一次全对 ' + ok + ' 组'; }
  function step(d) { var ids = G.map(function (x) { return x[0]; }), k = ids.indexOf(st.gr[0]); location.hash = '#' + ids[(k + d + ids.length) % ids.length]; }
  function init() {
    if (AUTO) return; Sh.addControl('揭晓答案', { title: '直接连出这一组的答案' }).addEventListener('click', reveal);
    if (Sh.mode !== 'embed') Sh.addControl('← 上一组').addEventListener('click', function () { step(-1); }); Sh.addControl('下一组 →').addEventListener('click', function () { step(1); });
    if (Sh.mode !== 'embed') { Sh.addSep(); L.score = Sh.addCtrlLabel(''); Sh.addControl('清空记录').addEventListener('click', function () { store = {}; save(); marks(); }); setTimeout(marks, 0); }
  }
  var esc = Sh.esc;
  function html(gr) { return '<h2>' + esc(gr[1]) + '</h2><p>先点左边的题干，再点右边的答案。答案可以重复用，也可以一次都不用。</p><details><summary>看这一组的答案</summary>' + M.tb(['题干', '答案', '为什么'], gr[4].map(function (s) { return [esc(s[0]), '<b>' + LET[s[1]] + '. ' + esc(gr[3][s[1]]) + '</b>', esc(s[2])]; })) + '</details>'; }
  var QUIZ = []; G.forEach(function (gr) { gr[4].forEach(function (s) { QUIZ.push({ id: gr[0], src: 'B 型', q: s[0] + '（' + gr[1] + '）', o: gr[3], a: s[1], why: gr[3][s[1]] + '：' + s[2] }); }); });
  K.page({
    title: '内科学 B 型配伍题速刷', sub: G.length + ' 组 ' + QUIZ.length + ' 个题干：点题干、点答案连线，全对会标绿；2026-07 考过解毒剂配对',
    items: G.map(function (gr) { return { id: gr[0], name: gr[1], short: gr[1].length > 8 ? gr[1].slice(0, 8) : gr[1], group: gr[2], cap: gr[4].slice(0, 3).map(function (s) { return s[0].split('，')[0] + ' → ' + gr[3][s[1]]; }).join('；'), tourMs: 12600, draw: draw(gr), html: html(gr) }; }),
    init: init, tableName: '答案总表', table: G.map(function (gr) { return '<h2>' + esc(gr[1]) + '（' + gr[5] + '）</h2>' + M.tb(['题干', '答案'], gr[4].map(function (s) { return [esc(s[0]), '<b>' + esc(gr[3][s[1]]) + '</b>（' + esc(s[2]) + '）']; })); }).join(''),
    quiz: QUIZ
  });
})();
