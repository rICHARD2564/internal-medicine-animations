/* 内科学（1）限时模拟卷：A1 30 + A2 20 + A3/A4 10 + B 10 = 70 题，另加 2 道案例分析（对照参考答案自评）
   倒计时、题号导航、标记、交卷评分、错题解析、薄弱优先组卷 */
(function () {
  'use strict';
  var B = window.BANK, Q = new URLSearchParams(location.search);
  var MODE = Q.has('shot') ? 'shot' : (Q.has('embed') ? 'embed' : 'full'), TOUR = Q.has('tour'), DEMO = MODE === 'shot' || TOUR;
  var KEY = 'im-mock-v1', LET = 'ABCDE', TITLE = '内科学限时模拟卷', CASE_MIN = 12;
  var TYPES = ['A1', 'A2', 'A3', 'B'], TN = { A1: 'A1 型题', A2: 'A2 型题', A3: 'A3/A4 型题', B: 'B 型题', C: '案例分析' }, TS = { A1: 'A1', A2: 'A2', A3: 'A3/A4', B: 'B', C: '案例' };
  var SUB = '按机考卷面组卷：A1 30、A2 20、A3/A4 10、B 10，共 70 题 70 分，再加 2 道案例分析 30 分；交卷后按题型和专题统计，错题逐题解析，案例对照参考答案自评。题目来自本系列 ' + Object.keys(B.pages).length + ' 个页面的 ' + B.qs.length + ' 道选择题和 ' + B.big.length + ' 道案例，按第 10 版教材核对';
  // 案例自评：5 步，每步 0～3 分，共 15 分
  var RUB = [['完整诊断', '主病 + 分级分期 + 并发症都写全'], ['诊断依据', '病史、症状体征、检查分点写'], ['鉴别诊断', '至少 3 个，各写一句区别'], ['进一步检查', '写出确诊首选'], ['治疗', '急性期 + 稳定期，写出关键药和数字']];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function mmss(ms) { ms = Math.max(0, Math.round(ms / 1000)); var h = Math.floor(ms / 3600), m = Math.floor(ms % 3600 / 60), s = ms % 60; return (h ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (s < 10 ? '0' : '') + s; }
  function pct(r, n) { return n ? Math.round(r / n * 100) : 0; }
  function col(w) { return w >= .8 ? 'var(--ok)' : w >= .6 ? 'var(--sym)' : 'var(--lesion)'; }

  // ---------- 题库 ----------
  var QS = {}, POOL = { A1: [], A2: [] }, GRP = {}, KEYS = { A3: [], B: [] }, BIG = { real: [], pre: [] };
  B.qs.forEach(function (r) {
    var q = { id: r[0], t: r[1], p: r[2], code: r[3], src: r[4], q: r[5], o: r[6], a: r[7], why: r[8], ck: r[9] };
    QS[q.id] = q;
    if (q.ck) { if (!GRP[q.ck]) { GRP[q.ck] = []; KEYS[q.t].push(q.ck); } GRP[q.ck].push(q.id); }
    else POOL[q.t].push(q.id);
  });
  B.big.forEach(function (c) { var id = 'im-cases/case-' + c.id; QS[id] = { id: id, t: 'C', p: 'im-cases', code: c.id, c: c }; BIG[c.real ? 'real' : 'pre'].push(id); });
  function isC(id) { return QS[id].t === 'C'; }
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function shuffle(a, r) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  // 每张卷子同一页面最多出几题：回忆真题和病例题页放宽，其余专题各 2 题，保证各章都考到
  function cap(p) { return p === 'im-recall' ? 7 : p === 'im-a2' ? 13 : p === 'im-numbers' ? 3 : 2; }
  function take(order, n) {
    var out = [], per = {};
    order.forEach(function (id) { if (out.length >= n) return; var p = QS[id].p; if ((per[p] || 0) >= cap(p)) return; per[p] = (per[p] || 0) + 1; out.push(id); });
    order.forEach(function (id) { if (out.length < n && out.indexOf(id) < 0) out.push(id); });
    return out;
  }
  // avoid 里的题排在最后，让三套固定卷尽量不重复
  function pick(list, n, r, avoid) {
    var fresh = shuffle(list.filter(function (id) { return !(avoid && avoid[id]); }), r), old = shuffle(list.filter(function (id) { return avoid && avoid[id]; }), r);
    return take(fresh.concat(old), n);
  }
  // 薄弱优先组卷：每道题被抽中的机会和 weight 成正比
  function weight(q) {
    // 抽题偏好在这里调：做错一次加 3 分，专题正确率越低加得越多，没做过的加 1 分。st.wrong[题号] = 做错次数，st.seen[题号] = 做过次数，st.page[页面] = [答对, 做过]
    var w = 1, pg = st.page[q.p] || [0, 0];
    if (st.wrong[q.id]) w += 3 * st.wrong[q.id];
    if (pg[1] >= 3) w += 4 * (1 - pg[0] / pg[1]);
    if (!st.seen[q.id]) w += 1;
    return w;
  }
  // 加权不放回抽样：随机数开 1/w 次方后从大到小排（Efraimidis–Spirakis）
  function byWeight(list, r) { return list.map(function (id) { return [Math.pow(r(), 1 / Math.max(.01, weight(QS[id]))), id]; }).sort(function (x, y) { return y[0] - x[0]; }).map(function (x) { return x[1]; }); }
  function groupsByWeight(keys, r) { return keys.map(function (k) { var w = GRP[k].reduce(function (s, id) { return s + weight(QS[id]); }, 0) / GRP[k].length; return [Math.pow(r(), 1 / Math.max(.01, w)), k]; }).sort(function (x, y) { return y[0] - x[0]; }).map(function (x) { return x[1]; }); }
  function a3of(keys) { var plan = [3, 3, 2, 2], out = []; keys.slice(0, 4).forEach(function (k, i) { out = out.concat(GRP[k].slice(0, plan[i])); }); return out; }
  function bof(keys) { var out = []; keys.slice(0, 2).forEach(function (k) { out = out.concat(GRP[k].slice(0, 5)); }); return out; }
  function sortByType(ids) { var o = { A1: 0, A2: 1, A3: 2, B: 3, C: 4 }, ks = KEYS.A3.concat(KEYS.B); return ids.slice().sort(function (x, y) { var a = QS[x], b = QS[y]; return o[a.t] - o[b.t] || (a.ck ? ks.indexOf(a.ck) - ks.indexOf(b.ck) || GRP[a.ck].indexOf(x) - GRP[b.ck].indexOf(y) : 0); }); }
  var FIXED = (function () {
    var r = rng(20270108), u1 = {}, u2 = {}, k3 = shuffle(KEYS.A3.slice(), r), kb = shuffle(KEYS.B.slice(), r), c1 = shuffle(BIG.real.slice(), r), c2 = shuffle(BIG.pre.slice(), r), out = [];
    for (var k = 0; k < 3; k++) {
      var a1 = pick(POOL.A1, 30, r, u1), a2 = pick(POOL.A2, 20, r, u2);
      a1.forEach(function (id) { u1[id] = 1; }); a2.forEach(function (id) { u2[id] = 1; });
      out.push(a1.concat(a2, a3of(k3.slice(k * 4)), bof(kb.slice(k * 2)), [c1[k], c2[k]]));
    }
    return out;
  })();
  var FULL = 'A1 30 + A2 20 + A3/A4 10 + B 10，再加 2 道案例，满分 100';
  var PAPERS = [
    { id: 'p1', name: '模拟卷一', tag: '固定卷', desc: FULL },
    { id: 'p2', name: '模拟卷二', tag: '固定卷', desc: FULL },
    { id: 'p3', name: '模拟卷三', tag: '固定卷', desc: FULL },
    { id: 'rand', name: '随机组卷', tag: '每次不同', desc: '按考试题型随机抽 70 题加 2 道案例，尽量覆盖各章' },
    { id: 'weak', name: '薄弱优先', tag: '每次不同', desc: '错得多的题、正确率低的专题更容易抽到；交过一两次卷后再用更准' },
    { id: 'wrong', name: '错题重练', tag: '错题本', desc: '只做以前做错或没做的题；做对一次就移出错题本' },
    { id: 'quick', name: '快刷 20 题', tag: '碎片时间', desc: 'A1 10 题 + A2 10 题，按薄弱优先抽，十几分钟做完' },
    { id: 'case', name: '案例分析专练', tag: '大题', desc: '随机 2 道案例，真题和预测各 1 道，自己写完再对答案' }
  ];
  var PBYID = {}; PAPERS.forEach(function (p) { PBYID[p.id] = p; });
  function twoCases(r) { return [shuffle(BIG.real.slice(), r)[0], shuffle(BIG.pre.slice(), r)[0]]; }
  function build(pid, seed) {
    var r = rng(seed);
    if (pid === 'p1' || pid === 'p2' || pid === 'p3') return FIXED[+pid[1] - 1].slice();
    if (pid === 'rand') return pick(POOL.A1, 30, r).concat(pick(POOL.A2, 20, r), a3of(shuffle(KEYS.A3.slice(), r)), bof(shuffle(KEYS.B.slice(), r)), twoCases(r));
    if (pid === 'weak') return take(byWeight(POOL.A1, r), 30).concat(take(byWeight(POOL.A2, r), 20), a3of(groupsByWeight(KEYS.A3, r)), bof(groupsByWeight(KEYS.B, r)), twoCases(r));
    if (pid === 'quick') return take(byWeight(POOL.A1, r), 10).concat(take(byWeight(POOL.A2, r), 10));
    if (pid === 'case') return twoCases(r);
    if (pid === 'wrong') { var ids = Object.keys(st.wrong).filter(function (id) { return QS[id]; }); ids.sort(function (x, y) { return st.wrong[y] - st.wrong[x]; }); return sortByType(ids.slice(0, 70)); }
    return [];
  }

  // ---------- 存储与计时 ----------
  var st = load();
  function blank() { return { cur: null, hist: [], wrong: {}, seen: {}, page: {}, pace: 60 }; }
  function load() { if (DEMO) return blank(); try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.hist && s.wrong) { s.seen = s.seen || {}; s.page = s.page || {}; if (s.cur && !s.cur.ids.every(function (id) { return QS[id]; })) s.cur = null; return s; } } catch (e) { } return blank(); }
  function save() { if (DEMO) return; try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { } }
  var manual = false, vt = 0;
  function now() { return manual ? vt : Date.now(); }
  function used(c) { return c.used + (c.run != null ? now() - c.run : 0); }
  function left(c) { return c.limit ? c.limit - used(c) : null; }
  function limitOf(ids) { if (!st.pace) return 0; var cs = ids.filter(isC).length; return ((ids.length - cs) * st.pace + cs * CASE_MIN * 60) * 1000; }

  // ---------- 界面 ----------
  var root = document.getElementById('app'), view = 'home', sel = 'p1', res = null, revTab = 'wrong', dlg = null;
  var PACES = [[0, '不限时'], [45, '每题 45 秒'], [60, '每题 1 分钟'], [90, '每题 1.5 分钟']];
  function countOf(pid) { return pid === 'wrong' ? [Math.min(70, Object.keys(st.wrong).filter(function (id) { return QS[id]; }).length), 0] : pid === 'quick' ? [20, 0] : pid === 'case' ? [0, 2] : [70, 2]; }
  function countText(pid) { var c = countOf(pid); return [c[0] ? c[0] + ' 道选择题' : '', c[1] ? c[1] + ' 道案例' : ''].filter(Boolean).join(' + ') || '0 题'; }
  function best(pid) { var b = null; st.hist.forEach(function (h) { if (h.pid === pid && h.n && (b == null || h.right / h.n > b)) b = h.right / h.n; }); return b; }
  function selfSum(x) { var s = 0, done = 0, all = 0; Object.keys(x.self || {}).forEach(function (id) { x.self[id].forEach(function (v) { all++; if (v != null) { s += v; done++; } }); }); return { s: s, done: done, all: all, max: all * 3 }; }

  function header() { return '<header class="top"><h1>' + TITLE + '<small>' + esc(SUB) + '</small></h1><a class="home" href="./">← 全部图解</a></header>'; }
  function fullLink() { return '<a id="full" href="' + location.href.split('?')[0].split('#')[0] + '#' + sel + '" target="_blank" rel="noopener">完整版 ↗</a>'; }

  function homeHTML() {
    var h = '', c = st.cur;
    if (c && !c.done) h += '<div class="mk-card mk-resume"><div class="mk-row" style="justify-content:space-between"><div><b>有一份未交卷的《' + esc(c.name) + '》</b><div class="mk-mut">已答 ' + Object.keys(c.ans).length + ' / ' + c.ids.length + ' 题，用时 ' + mmss(used(c)) + (c.limit ? '，剩余 ' + mmss(left(c)) : '') + '</div></div><div class="mk-row"><button class="mk-btn pri" data-act="resume">继续作答</button><button class="mk-btn" data-act="drop">放弃</button></div></div></div>';
    var bestAll = null; st.hist.forEach(function (x) { if (!x.n) return; var v = x.right / x.n; if (bestAll == null || v > bestAll) bestAll = v; });
    h += '<div class="mk-card"><h2>选一套卷子</h2><div class="mk-hero"><div class="mk-stat"><b>' + st.hist.length + '</b><span>已交卷次数</span></div><div class="mk-stat"><b>' + (bestAll == null ? '—' : Math.round(bestAll * 100) + '%') + '</b><span>选择题最好正确率</span></div><div class="mk-stat"><b>' + Object.keys(st.wrong).length + '</b><span>错题本里的题</span></div></div>';
    h += '<div class="mk-papers" style="margin-top:12px">' + PAPERS.map(function (p) {
      var b = best(p.id), dis = p.id === 'wrong' && !countOf('wrong')[0];
      return '<button class="mk-paper' + (p.id === sel ? ' on' : '') + '" data-act="sel" data-id="' + p.id + '"' + (dis ? ' disabled' : '') + '><span class="tag">' + p.tag + ' · #' + p.id + '</span><b>' + p.name + '</b><span class="mk-mut">' + esc(p.desc) + '</span><span class="best">' + (dis ? '暂无错题' : (b == null ? countText(p.id) : '选择题最好 ' + Math.round(b * 100) + '%')) + '</span></button>';
    }).join('') + '</div>';
    var P = PBYID[sel], cnt = countOf(sel), tot = cnt[0] + cnt[1], min = Math.round((cnt[0] * st.pace + cnt[1] * CASE_MIN * 60) / 60);
    h += '<div class="mk-detail" id="mk-detail"><b style="font-size:17px">' + P.name + '</b> <span class="mk-mut">' + countText(sel) + '</span><div class="mk-mut" style="margin-top:4px">' + esc(P.desc) + '。交卷前不显示答案，可随时标记、跳题；中途关闭页面，下次打开可继续。</div>';
    h += '<div class="mk-row" style="margin-top:10px"><span class="mk-mut">选择题限时：</span><span class="mk-seg">' + PACES.map(function (x) { return '<button data-act="pace" data-v="' + x[0] + '" class="' + (st.pace === x[0] ? 'on' : '') + '">' + x[1] + '</button>'; }).join('') + '</span><span class="mk-mut">' + (st.pace ? '共 ' + min + ' 分钟' + (cnt[1] ? '（案例每道 ' + CASE_MIN + ' 分钟）' : '') : '只计时，不限时') + '</span></div>';
    h += '<div class="mk-row" style="margin-top:12px"><button class="mk-btn pri" data-act="start"' + (tot ? '' : ' disabled') + '>开始答题</button>' + (c && !c.done ? '<span class="mk-mut">开始新卷会放弃未交卷的那份</span>' : '') + '</div></div></div>';
    if (st.hist.length) {
      h += '<div class="mk-card"><h2>交卷记录</h2><div class="mk-tw"><table class="mk-t"><tr><th>时间</th><th>试卷</th><th>选择题</th>' + TYPES.map(function (t) { return '<th>' + TS[t] + '</th>'; }).join('') + '<th>案例自评</th><th>用时</th><th></th></tr>' +
        st.hist.slice().reverse().slice(0, 10).map(function (x, i) {
          var d = new Date(x.ts), t = (d.getMonth() + 1) + '-' + d.getDate() + ' ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2), z = selfSum(x);
          return '<tr><td>' + t + '</td><td>' + esc(x.name) + '</td><td>' + (x.n ? '<b>' + x.right + '</b>/' + x.n + '（' + pct(x.right, x.n) + '%）' : '—') + '</td>' + TYPES.map(function (k) { var v = x.byType[k]; return '<td>' + (v && v[1] ? v[0] + '/' + v[1] : '—') + '</td>'; }).join('') + '<td>' + (z.all ? (z.done ? z.s + '/' + z.max : '未评') : '—') + '</td><td>' + mmss(x.used) + '</td><td>' + (x.ids ? '<button class="mk-btn" data-act="hist" data-i="' + (st.hist.length - 1 - i) + '">看解析</button>' : '') + '</td></tr>';
        }).join('') + '</table></div></div>';
    }
    h += '<div class="mk-card"><h2>说明</h2><ul style="margin:0;padding-left:20px">' +
      '<li>题型比例按本校机考分值：A1 30%、A2 20%、A3/A4 10%、B 10%、案例分析 2 道共 30%；这里选择题每题 1 分。实际题数和考试时长以考场通知为准。</li>' +
      '<li>题库共 ' + B.qs.length + ' 道选择题：A1 ' + POOL.A1.length + '、A2 ' + POOL.A2.length + '、A3/A4 ' + KEYS.A3.length + ' 组 ' + KEYS.A3.reduce(function (s, k) { return s + GRP[k].length; }, 0) + ' 问、B ' + KEYS.B.length + ' 组 ' + KEYS.B.reduce(function (s, k) { return s + GRP[k].length; }, 0) + ' 题；案例 ' + B.big.length + ' 道（回忆真题 ' + BIG.real.length + '、预测 ' + BIG.pre.length + '）。部分 A1 题只有 4 个选项。</li>' +
      '<li>三套固定卷的 A1、A2、A3/A4、B 和案例互不重复。</li>' +
      '<li>案例题电脑判不了分：先自己写，交卷后对照参考答案，按“诊断、依据、鉴别、检查、治疗”5 步各打 0～3 分，满分 15。</li>' +
      '<li>错题自动进错题本，点“看图解 ↗”回到对应页面。快捷键：1～5 或 A～E 选答案，← → 翻题，F 标记，Enter 下一题。</li></ul>' +
      '<div class="mk-row" style="margin-top:10px"><button class="mk-btn" data-act="clear">清空全部记录</button><span class="mk-mut">记录只保存在本机浏览器里</span></div></div>';
    return h;
  }

  function secOf(c) { var s = {}; c.ids.forEach(function (id, i) { var t = QS[id].t; if (!s[t]) s[t] = [i, i]; s[t][1] = i; }); return s; }
  function span(c, i, ck) { var a = i, b = i; while (a > 0 && QS[c.ids[a - 1]].ck === ck) a--; while (b < c.ids.length - 1 && QS[c.ids[b + 1]].ck === ck) b++; return a === b ? '第 ' + (a + 1) + ' 题' : (a + 1) + '～' + (b + 1) + ' 题'; }
  function qBody(c, i, review) {
    var q = QS[c.ids[i]], h = '';
    if (q.t === 'C') {
      h = '<div class="mk-case"><b>（案例分析，15 分）</b>' + esc(q.c.stem) + '</div><p class="mk-stem"><b>问题：</b>' + esc(q.c.qs) + '</p>';
      return h + '<textarea class="mk-ta" data-ta="' + q.id + '" aria-label="案例作答" placeholder="按 5 步写：&#10;① 完整诊断（主病 + 分级分期 + 并发症）&#10;② 诊断依据（病史、症状体征、检查）&#10;③ 鉴别诊断&#10;④ 进一步检查（先写确诊首选）&#10;⑤ 治疗（急性期 + 稳定期）">' + esc(c.ans[q.id] || '') + '</textarea><div class="mk-mut" style="margin-top:4px">自动保存。只写提纲也行，交卷后对照参考答案自评。</div>';
    }
    if (q.t === 'A3') h += '<div class="mk-case"><b>（' + span(c, i, q.ck) + '共用题干）</b>' + esc(B.cases[q.ck]) + '</div>';
    if (q.t === 'B') h += '<div class="mk-case"><b>（' + span(c, i, q.ck) + '共用备选答案）</b>' + esc(B.cases[q.ck]) + '：同一答案可以选一次、多次或不选</div>';
    h += '<p class="mk-stem">' + (review ? '' : '<b>' + (i + 1) + '.</b> ') + esc(q.q) + '（　）</p><div class="mk-opts">';
    var my = c.ans[q.id];
    q.o.forEach(function (o, k) {
      var cls = '';
      if (review) { if (k === q.a) cls = ' right'; else if (k === my) cls = ' wrong'; }
      else if (k === my) cls = ' sel';
      h += review ? '<div class="mk-opt' + cls + '"><span class="L">' + LET[k] + '</span><span>' + esc(o) + '</span></div>'
        : '<button class="mk-opt' + cls + '" data-act="ans" data-k="' + k + '" aria-pressed="' + (k === my) + '"><span class="L">' + LET[k] + '</span><span>' + esc(o) + '</span></button>';
    });
    return h + '</div>';
  }
  function navHTML(c, mode) {
    var s = secOf(c), h = '';
    TYPES.concat('C').forEach(function (t) {
      if (!s[t]) return;
      h += '<h4>' + TN[t] + '（' + (s[t][0] + 1) + (s[t][1] > s[t][0] ? '～' + (s[t][1] + 1) : '') + '）</h4><div class="mk-cells' + (t === 'C' ? ' c2' : '') + '">';
      for (var i = s[t][0]; i <= s[t][1]; i++) {
        var id = c.ids[i], cls = 'mk-cell';
        if (mode === 'result') { if (t === 'C') cls += c.ans[id] ? ' ans' : ''; else cls += c.ans[id] == null ? '' : (c.ans[id] === QS[id].a ? ' right' : ' wrong'); }
        else { if (c.ans[id] != null) cls += ' ans'; if (i === c.i) cls += ' cur'; }
        if (c.flag[id]) cls += ' flag';
        h += '<button class="' + cls + '" data-act="' + (mode === 'result' ? 'rj' : 'go') + '" data-i="' + i + '" title="第 ' + (i + 1) + ' 题">' + (t === 'C' ? '案例' + '一二三'[i - s[t][0]] : i + 1) + '</button>';
      }
      h += '</div>';
    });
    h += mode === 'result' ? '<div class="mk-legend"><span><i style="background:var(--ok)"></i>对</span><span><i style="background:var(--lesion)"></i>错</span><span><i></i>未答</span><span><i style="background:var(--warn);border-radius:50%"></i>标记过</span></div>'
      : '<div class="mk-legend"><span><i style="background:var(--stt)"></i>已答</span><span><i></i>未答</span><span><i style="background:var(--warn);border-radius:50%"></i>标记</span><span><i style="outline:2px solid var(--acc)"></i>当前</span></div><div class="mk-keys">快捷键：1～5 / A～E 选答案，← → 翻题，F 标记，Enter 下一题</div>';
    return h;
  }
  function examHTML() {
    var c = st.cur, n = c.ids.length, na = Object.keys(c.ans).length, q = QS[c.ids[c.i]], paused = c.run == null;
    var h = '<div class="mk-bar"><span class="nm">' + esc(c.name) + '</span><span class="mk-timer' + (paused ? ' paused' : '') + '" id="mk-timer">' + timerText(c) + '</span><span class="mk-prog" title="已答 ' + na + ' / ' + n + '"><i id="mk-pi" style="width:' + pct(na, n) + '%"></i></span><span class="mk-mut" id="mk-na">已答 ' + na + ' / ' + n + '</span>' +
      '<button class="mk-btn" data-act="pause">' + (paused ? '继续' : '暂停') + '</button><button class="mk-btn ok" data-act="submit">交卷</button></div>';
    if (paused) return h + '<div class="mk-card mk-pause"><h2>已暂停</h2><p class="mk-mut">计时已停止；题目暂时隐藏。</p><button class="mk-btn pri" data-act="pause">继续作答</button></div>';
    h += '<div class="mk-grid"><div class="mk-q"><div class="mk-qh"><b>第 ' + (c.i + 1) + ' / ' + n + ' 题</b><span class="mk-type ' + q.t + '">' + TN[q.t] + '</span>' + (c.flag[q.id] ? '<span class="mk-badge u" style="color:var(--warn)">已标记</span>' : '') + '</div>' + qBody(c, c.i, false) +
      '<div class="mk-qf"><button class="mk-btn" data-act="prev"' + (c.i ? '' : ' disabled') + '>← 上一题</button><button class="mk-btn mk-flag' + (c.flag[q.id] ? ' on' : '') + '" data-act="flag">' + (c.flag[q.id] ? '★ 已标记' : '☆ 标记') + '</button>' +
      (c.i < n - 1 ? '<button class="mk-btn pri" data-act="next">下一题 →</button>' : '<button class="mk-btn ok" data-act="submit">交卷</button>') + '</div></div>' +
      '<div class="mk-nav">' + navHTML(c, 'exam') + '</div></div>';
    return h;
  }
  function timerText(c) { return c.limit ? '⏱ ' + mmss(left(c)) : '⏱ ' + mmss(used(c)); }

  function ring(v) {
    var r = 54, L = 2 * Math.PI * r;
    return '<svg class="mk-ring" viewBox="0 0 132 132" role="img" aria-label="正确率 ' + Math.round(v * 100) + '%"><circle cx="66" cy="66" r="' + r + '" fill="none" stroke="var(--pan2)" stroke-width="14"/><circle cx="66" cy="66" r="' + r + '" fill="none" stroke="' + col(v) + '" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + (L * v).toFixed(1) + ' ' + L.toFixed(1) + '" transform="rotate(-90 66 66)"/><text x="66" y="74" text-anchor="middle" font-size="26" font-weight="800" fill="var(--ink)">' + Math.round(v * 100) + '%</text></svg>';
  }
  function caseHTML(x, id, k) {
    var c = QS[id].c, my = x.ans[id], sc = (x.self || {})[id] || [], sum = sc.reduce(function (s, v) { return s + (v || 0); }, 0);
    return '<div class="mk-rev" id="rv' + x.ids.indexOf(id) + '"><div class="mk-qh"><b>案例' + '一二三'[k] + '：' + esc(c.name) + '</b><span class="mk-type C">' + (c.real ? '回忆真题' : '预测') + '</span><span class="mk-badge u">自评 ' + sum + ' / 15</span></div><div class="mk-case">' + esc(c.stem) + '</div><p class="mk-mut">' + esc(c.qs) + '</p>' +
      '<b>我写的</b><div class="mk-mine">' + (my ? esc(my) : '（没有作答）') + '</div>' +
      '<div class="mk-ansbox"><b>参考答案</b>' + c.secs.map(function (s) { return '<h4>' + esc(s[0]) + '</h4><ul>' + s[1].map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>'; }).join('') + '</div>' + (c.warn ? '<div class="why"><b>失分点：</b>' + c.warn + '</div>' : '') +
      '<div class="mk-rub">' + RUB.map(function (r, j) { return '<div><b>' + r[0] + '</b><span class="mk-seg">' + [0, 1, 2, 3].map(function (v) { return '<button data-act="self" data-id="' + id + '" data-j="' + j + '" data-v="' + v + '" class="' + (sc[j] === v ? 'on' : '') + '" aria-label="' + r[0] + ' ' + v + ' 分">' + v + '</button>'; }).join('') + '</span><span class="mk-mut">' + r[1] + '</span></div>'; }).join('') + '</div>' +
      '<div class="src">来源：' + esc(c.src) + '；' + esc(c.ref) + ' · <a href="im-cases.html#' + c.id + '" target="_blank" rel="noopener">看逐步拆解 ↗</a></div></div>';
  }
  function resultHTML() {
    var x = res, c = { ids: x.ids, ans: x.ans, flag: x.flag || {} }, n = x.n, cs = x.ids.filter(isC), z = selfSum(x);
    var h = '<div class="mk-card"><div class="mk-score">' + (n ? ring(x.right / n) : '') + '<div><div class="mk-mut">' + esc(x.name) + ' · 用时 ' + mmss(x.used) + (x.limit ? '（限时 ' + Math.round(x.limit / 60000) + ' 分钟）' : '') + '</div>' + (n ? '<div class="mk-big">' + x.right + ' <span style="font-size:20px;color:var(--mut)">/ ' + n + ' 题答对</span></div>' : '<div class="mk-big">案例分析</div>') +
      '<div class="mk-bars">' + TYPES.filter(function (t) { return x.byType[t] && x.byType[t][1]; }).map(function (t) { var r = x.byType[t][0], m = x.byType[t][1], w = r / m; return '<div class="mk-barrow"><b>' + TS[t] + ' 型</b><span class="tr"><i style="width:' + (w * 100).toFixed(0) + '%;background:' + col(w) + '"></i></span><span>' + r + ' / ' + m + '</span></div>'; }).join('') + '</div></div></div>';
    if (cs.length) h += '<div class="mk-sum"><div class="mk-stat"><b>' + (n ? x.right : '—') + '</b><span>选择题得分' + (n ? ' / ' + n : '') + '</span></div><div class="mk-stat"><b>' + (z.done ? z.s : '—') + '</b><span>案例自评 / ' + z.max + (z.done < z.all ? '（还有 ' + (z.all - z.done) + ' 项没打分）' : '') + '</span></div><div class="mk-stat"><b>' + (z.done === z.all ? x.right + z.s : '—') + '</b><span>合计 / ' + (n + z.max) + '</span></div></div>';
    h += '<div class="mk-row" style="margin-top:12px"><button class="mk-btn pri" data-act="redo"' + (x.right < n ? '' : ' disabled') + '>重做本卷错题</button><button class="mk-btn" data-act="again">按薄弱点再来一套</button><button class="mk-btn" data-act="home">返回选卷</button></div></div>';
    if (cs.length) h += '<div class="mk-card" id="mk-case"><h2>案例分析：对照参考答案，自己打分</h2><p class="mk-mut" style="margin:-4px 0 8px">3 分：要点写全；2 分：漏一两条；1 分：只写出一点；0 分：没写。</p>' + cs.map(function (id, k) { return caseHTML(x, id, k); }).join('') + '</div>';
    if (!n) return h;
    var rows = Object.keys(x.byPage).map(function (p) { return [p, x.byPage[p][0], x.byPage[p][1]]; }).sort(function (a, b) { return a[1] / a[2] - b[1] / b[2] || b[2] - a[2]; });
    h += '<div class="mk-card" id="mk-topic"><h2>分专题正确率（从低到高）</h2><p class="mk-mut" style="margin:-4px 0 8px">点专题名打开对应图解；正确率低的先复习。</p><div class="mk-tw"><table class="mk-t"><tr><th>专题（题源页面）</th><th>题数</th><th>答对</th><th>正确率</th></tr>' +
      rows.map(function (r) { var w = r[1] / r[2]; return '<tr><td><a href="' + r[0] + '.html" target="_blank" rel="noopener">' + esc(B.pages[r[0]] || r[0]) + '</a></td><td>' + r[2] + '</td><td>' + r[1] + '</td><td class="mk-acc" style="color:' + col(w) + '">' + pct(r[1], r[2]) + '%</td></tr>'; }).join('') + '</table></div></div>';
    var wrong = [], all = [], flg = [], un = [];
    x.ids.forEach(function (id, i) { if (isC(id)) return; all.push(i); var a = x.ans[id]; if (a == null) un.push(i); if (a !== QS[id].a) wrong.push(i); if (c.flag[id]) flg.push(i); });
    var lists = { wrong: wrong, all: all, flag: flg, un: un }, tabs = [['wrong', '错题和未答', wrong.length], ['all', '全部', all.length], ['flag', '标记过', flg.length], ['un', '未答', un.length]], L = lists[revTab] || wrong;
    h += '<div class="mk-card" id="mk-review"><h2>逐题解析</h2><div class="mk-nav" style="margin-bottom:12px">' + navHTML(c, 'result') + '</div><div class="mk-row" style="margin-bottom:6px"><span class="mk-seg">' + tabs.map(function (t) { return '<button data-act="tab" data-v="' + t[0] + '" class="' + (revTab === t[0] ? 'on' : '') + '">' + t[1] + ' ' + t[2] + '</button>'; }).join('') + '</span></div>';
    h += L.length ? L.map(function (i) {
      var id = x.ids[i], q = QS[id], a = x.ans[id], ok = a === q.a, link = q.p + '.html' + (q.code ? '#' + q.code : '');
      return '<div class="mk-rev" id="rv' + i + '"><div class="mk-qh"><b>第 ' + (i + 1) + ' 题</b><span class="mk-type ' + q.t + '">' + TS[q.t] + '</span>' + (a == null ? '<span class="mk-badge u">未答</span>' : ok ? '<span class="mk-badge r">答对</span>' : '<span class="mk-badge w">答错：选了 ' + LET[a] + '</span>') + (c.flag[id] ? '<span class="mk-badge u" style="color:var(--warn)">标记过</span>' : '') + '</div>' +
        qBody(c, i, true) + '<div class="why"><b>答案 ' + LET[q.a] + '。</b>' + esc(q.why) + '</div><div class="src">题源：' + esc(B.pages[q.p] || q.p) + (q.src ? '（' + esc(q.src) + '）' : '') + ' · <a href="' + link + '" target="_blank" rel="noopener">看图解 ↗</a></div></div>';
    }).join('') : '<p class="mk-mut">这一栏没有题。</p>';
    return h + '</div>';
  }

  function render() {
    if (view === 'exam' && !st.cur) view = 'home';
    var body = view === 'exam' ? examHTML() : view === 'result' && res ? resultHTML() : homeHTML();
    root.innerHTML = header() + '<div class="mk-wrap">' + body + '</div>' + fullLink() + (dlg ? dlgHTML() : '');
  }
  function dlgHTML() {
    var c = st.cur, n = c.ids.length, un = n - Object.keys(c.ans).length, fl = Object.keys(c.flag).length;
    return '<div class="mk-dlg" data-act="dlgx"><div role="dialog" aria-label="确认交卷"><h3>确认交卷？</h3><p>' + (un ? '还有 <b style="color:var(--lesion)">' + un + '</b> 题没答，' : '全部题目已作答，') + (fl ? '有 <b style="color:var(--warn)">' + fl + '</b> 题标记待查。' : '没有标记的题。') + '交卷后显示成绩和解析。</p><div class="mk-row"><button class="mk-btn ok" data-act="confirm">交卷</button><button class="mk-btn" data-act="dlgx">再检查一下</button></div></div></div>';
  }

  // ---------- 动作 ----------
  function goPaper(id) { if (!PBYID[id]) return; sel = id; if (view !== 'exam') { view = 'home'; res = null; } render(); var d = document.getElementById('mk-detail'); if (d && MODE === 'full' && !DEMO) d.scrollIntoView({ block: 'nearest' }); }
  function start(pid, ids) {
    var seed = Math.floor(Math.random() * 1e9) >>> 0; if (DEMO) seed = 7;
    ids = ids || build(pid, seed);
    if (!ids.length) return;
    var P = PBYID[pid] || { name: '错题重做' };
    st.cur = { pid: pid, name: P.name, ids: ids, ans: {}, flag: {}, i: 0, limit: limitOf(ids), used: 0, run: now(), done: false };
    view = 'exam'; res = null; dlg = null; save(); render(); window.scrollTo(0, 0);
  }
  function answer(k) { var c = st.cur, id = c.ids[c.i]; if (isC(id) || k >= QS[id].o.length) return; c.ans[id] = k; save(); render(); }
  // 大题作答：边写边存，不重画页面（重画会丢光标）
  function write(id, v) {
    var c = st.cur; if (!c) return; if (v.trim()) c.ans[id] = v; else delete c.ans[id]; save();
    var na = Object.keys(c.ans).length, e = document.getElementById('mk-na'), p = document.getElementById('mk-pi'), cell = root.querySelector('.mk-cell.cur');
    if (e) e.textContent = '已答 ' + na + ' / ' + c.ids.length; if (p) p.style.width = pct(na, c.ids.length) + '%'; if (cell) cell.classList.toggle('ans', c.ans[id] != null);
  }
  function move(d) { var c = st.cur, j = c.i + d; if (j < 0 || j >= c.ids.length) return; c.i = j; save(); render(); }
  function jump(i) { st.cur.i = i; save(); render(); }
  function toggleFlag() { var c = st.cur, id = c.ids[c.i]; if (c.flag[id]) delete c.flag[id]; else c.flag[id] = true; save(); render(); }
  function pause() { var c = st.cur; if (c.run == null) c.run = now(); else { c.used = used(c); c.run = null; } save(); render(); }
  function submit() {
    var c = st.cur; if (!c) return;
    c.used = used(c); c.run = null; c.done = true;
    var x = { pid: c.pid, name: c.name, ts: Date.now(), n: 0, right: 0, byType: {}, byPage: {}, self: {}, used: c.used, limit: c.limit, ids: c.ids, ans: c.ans, flag: c.flag };
    c.ids.forEach(function (id) {
      var q = QS[id];
      if (q.t === 'C') { x.self[id] = [null, null, null, null, null]; return; }
      var ok = c.ans[id] === q.a; x.n++; if (ok) x.right++;
      var t = x.byType[q.t] = x.byType[q.t] || [0, 0]; t[1]++; if (ok) t[0]++;
      var p = x.byPage[q.p] = x.byPage[q.p] || [0, 0]; p[1]++; if (ok) p[0]++;
      var s = st.page[q.p] = st.page[q.p] || [0, 0]; s[1]++; if (ok) s[0]++;
      st.seen[id] = (st.seen[id] || 0) + 1;
      if (!ok) st.wrong[id] = (st.wrong[id] || 0) + 1; else if (c.pid === 'wrong' || c.pid === 'redo') delete st.wrong[id];
    });
    st.hist.push(x);
    // 只保留最近 12 次的逐题记录，更早的只留分数
    st.hist.forEach(function (h, i) { if (i < st.hist.length - 12) { delete h.ids; delete h.ans; delete h.flag; } });
    st.cur = null; res = x; revTab = x.right < x.n ? 'wrong' : 'all'; view = 'result'; dlg = null; save(); render(); window.scrollTo(0, 0);
  }
  root.addEventListener('input', function (e) { var id = e.target.getAttribute && e.target.getAttribute('data-ta'); if (id) write(id, e.target.value); });
  root.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]'); if (!el || el.disabled) return;
    var a = el.getAttribute('data-act');
    if (a === 'dlgx') { if (e.target !== el && el.classList.contains('mk-dlg')) return; dlg = null; render(); return; }
    if (a === 'sel') { goPaper(el.getAttribute('data-id')); if (MODE === 'full') history.replaceState(null, '', '#' + sel); }
    else if (a === 'pace') { st.pace = +el.getAttribute('data-v'); save(); render(); }
    else if (a === 'start') { if (st.cur && !st.cur.done && !DEMO && !confirm('开始新卷会放弃未交卷的《' + st.cur.name + '》，确定吗？')) return; start(sel); }
    else if (a === 'resume') { if (st.cur.run == null) st.cur.run = now(); view = 'exam'; save(); render(); }
    else if (a === 'drop') { if (!confirm('放弃这份未交卷的试卷？')) return; st.cur = null; save(); render(); }
    else if (a === 'ans') answer(+el.getAttribute('data-k'));
    else if (a === 'prev') move(-1);
    else if (a === 'next') move(1);
    else if (a === 'go') jump(+el.getAttribute('data-i'));
    else if (a === 'flag') toggleFlag();
    else if (a === 'pause') pause();
    else if (a === 'submit') { dlg = true; render(); }
    else if (a === 'confirm') submit();
    else if (a === 'self') { var y = window.scrollY; res.self[el.getAttribute('data-id')][+el.getAttribute('data-j')] = +el.getAttribute('data-v'); save(); render(); window.scrollTo(0, y); }
    else if (a === 'tab') { revTab = el.getAttribute('data-v'); render(); var r = document.getElementById('mk-review'); if (r) r.scrollIntoView(); }
    else if (a === 'rj') { var i = +el.getAttribute('data-i'); if (!document.getElementById('rv' + i)) { revTab = 'all'; render(); } var t = document.getElementById('rv' + i); if (t) t.scrollIntoView({ block: 'start' }); }
    else if (a === 'redo') { var nm = res.name, ids = res.ids.filter(function (id) { return !isC(id) && res.ans[id] !== QS[id].a; }); start('redo', ids); st.cur.name = nm + ' · 错题重做'; save(); render(); }
    else if (a === 'again') { sel = 'weak'; start('weak'); }
    else if (a === 'home') { view = 'home'; res = null; render(); window.scrollTo(0, 0); }
    else if (a === 'hist') { res = st.hist[+el.getAttribute('data-i')]; res.self = res.self || {}; revTab = 'wrong'; view = 'result'; render(); window.scrollTo(0, 0); }
    else if (a === 'clear') { if (!confirm('清空全部交卷记录、错题本和未交卷的试卷？')) return; st = blank(); save(); render(); }
  });
  document.addEventListener('keydown', function (e) {
    if (view !== 'exam' || !st.cur || st.cur.run == null || dlg || e.ctrlKey || e.metaKey || e.altKey) return;
    var tg = e.target && e.target.tagName; if (tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT') return;
    var k = e.key.toLowerCase(), i = '12345'.indexOf(k); if (i < 0) i = 'abcde'.indexOf(k);
    if (i >= 0 && k.length === 1) { answer(i); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { move(-1); e.preventDefault(); }
    else if (e.key === 'ArrowRight' || (e.key === 'Enter' && tg !== 'BUTTON')) { move(1); e.preventDefault(); }
    else if (k === 'f') { toggleFlag(); e.preventDefault(); }
  });
  function tick() {
    var c = st.cur; if (view !== 'exam' || !c || c.run == null) return;
    var t = document.getElementById('mk-timer'); if (t) { t.textContent = timerText(c); t.classList.toggle('low', !!c.limit && left(c) < 5 * 60000); }
    if (c.limit && left(c) <= 0) { if (!DEMO) alert('时间到，自动交卷。'); submit(); }
  }
  setInterval(function () { if (!manual) tick(); }, 250);
  setInterval(function () { if (!manual && st.cur && st.cur.run != null) save(); }, 5000);
  window.addEventListener('hashchange', function () { goPaper(location.hash.slice(1)); });

  // ---------- 截图、录屏和直达接口 ----------
  window.__items = PAPERS.map(function (p) { return { id: p.id, name: p.name, tourMs: 6000 }; });
  window.__meta = { title: TITLE, sub: SUB, tableName: '组卷规则', quiz: [] };
  window.Shell = { current: function () { return sel; }, go: goPaper };
  window.__manualClock = function () { manual = true; vt = 0; };
  // 演示：按预设节奏答题（约 3/4 答对），用于录屏和笔记截图
  function demoPick(i) { var q = QS[st.cur.ids[i]]; return i % 4 === 3 ? (q.a + 1) % q.o.length : q.a; }
  function demoText(id) { var c = QS[id].c; return '① 诊断：' + c.dx + '\n② 依据：' + c.secs[1][1].map(function (t) { return t.replace(/<[^>]+>/g, ''); }).slice(0, 2).join('；') + '\n③ 鉴别：……'; }
  function demoFill() { var c = st.cur; c.ids.forEach(function (id, i) { if (c.ans[id] != null) return; if (isC(id)) c.ans[id] = demoText(id); else if (i % 9 !== 5) c.ans[id] = demoPick(i); }); }
  function to(id) { var r = document.getElementById(id); if (r) window.scrollTo(0, r.getBoundingClientRect().top + window.scrollY - 8); }
  function selfAll(vals) { Object.keys(res.self).forEach(function (id, k) { res.self[id] = vals[k].slice(); }); render(); }
  window.__demo = function (stage) {
    st = blank(); sel = 'p1'; manual = true; vt = 0;
    if (stage === 'home') { view = 'home'; render(); return; }
    start('p1');
    var c = st.cur, upto = { exam: 24, a3: 52, b: 62, 'case': 70 }[stage] || 0, i;
    for (i = 0; i < upto; i++) c.ans[c.ids[i]] = demoPick(i);
    if (upto) { c.flag[c.ids[6]] = true; c.flag[c.ids[23]] = true; }
    if (stage === 'exam') { vt = 21 * 60000 + 35000; c.i = 24; render(); return; }
    if (stage === 'a3') { vt = 47 * 60000 + 12000; c.i = 52; render(); return; }
    if (stage === 'b') { vt = 55 * 60000 + 40000; c.i = 62; render(); return; }
    if (stage === 'case') { vt = 63 * 60000 + 8000; c.i = 70; c.ans[c.ids[70]] = demoText(c.ids[70]); render(); return; }
    demoFill(); vt = 83 * 60000 + 48000; submit(); selfAll([[3, 2, 2, 3, 2], [3, 3, 1, 2, 2]]); window.scrollTo(0, 0);
    if (stage === 'grade') to('mk-case'); if (stage === 'review') to('mk-review');
  };
  var STEPS = [];
  if (TOUR) {
    var T = function (t, f) { STEPS.push([t, f]); }, ans1 = function (t, i) { T(t, function () { answer(demoPick(i)); }); };
    T(300, function () { st = blank(); goPaper('p1'); });
    T(1800, function () { goPaper('weak'); });
    T(3000, function () { goPaper('p1'); });
    T(4200, function () { start('p1'); });
    for (var k = 0; k < 5; k++) (function (k) { ans1(5600 + k * 1500, k); if (k === 3) T(6000 + k * 1500, toggleFlag); T(6300 + k * 1500, function () { move(1); }); })(k);
    T(13600, function () { jump(30); }); ans1(14800, 30); T(15600, function () { move(1); }); ans1(16600, 31);
    T(17800, function () { jump(50); }); ans1(19200, 50); T(20000, function () { move(1); }); ans1(21000, 51);
    T(22200, function () { jump(60); }); ans1(23400, 60); T(24000, function () { move(1); }); ans1(24800, 61); T(25400, function () { move(1); }); ans1(26200, 62);
    T(27200, function () { jump(70); });
    for (var m = 1; m <= 12; m++) (function (m) { T(28000 + m * 260, function () { var c = st.cur, id = c.ids[70], s = demoText(id); c.ans[id] = s.slice(0, Math.ceil(s.length * m / 12)); render(); }); })(m);
    T(32200, function () { demoFill(); dlg = true; render(); });
    T(34000, submit);
    T(37600, function () { to('mk-case'); });
    T(39400, function () { var r = root.querySelector('.mk-rub'); if (r) window.scrollTo(0, r.getBoundingClientRect().top + window.scrollY - 420); });
    [3, 2, 2, 3, 2].forEach(function (v, j) { T(40200 + j * 500, function () { var id = Object.keys(res.self)[0], y = window.scrollY; res.self[id][j] = v; render(); window.scrollTo(0, y); }); });
    T(43400, function () { to('mk-topic'); });
    T(45600, function () { to('mk-review'); });
  }
  window.__advance = function (ms) {
    if (!manual) window.__manualClock();
    var t0 = vt; vt += ms;
    if (st.cur && st.cur.run != null && TOUR) st.cur.run -= ms * 90; // 录屏时倒计时加速显示
    STEPS.forEach(function (s) { if (s[0] > t0 && s[0] <= vt) s[1](); });
    tick();
  };

  var h0 = location.hash.slice(1);
  if (PBYID[h0]) sel = h0;
  if (st.cur && !st.cur.done) { st.cur.run = null; save(); }
  render();
})();
