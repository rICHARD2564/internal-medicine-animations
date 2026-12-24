/* 次重点速查卡：左侧示意图，右侧按“病原—传播—表现—诊断—治疗—预防”逐行出现，最后给题眼与易混
   Scan.item({ id, name, short, group, p:'第 10 版 p..', cap, rows:[[标签,文字],...], key, mix, fig(F,q,K) })
   fig 在 372×474 的左侧画框内作图；返回值忽略 */
(function () {
  'use strict';
  var Sh = window.Shell, S = Sh.S, T = Sh.T, K = window.Kit, C = K.C;
  var LC = { '定义': C.blue, '其他': C.orange, '病原': C.purple, '分型': C.orange, '传播': C.teal, '机制': C.purple, '表现': C.red, '并发症': C.orange, '诊断': C.blue, '治疗': C.green, '预防': C.amber, '管理': C.amber };
  var X = 408, W = 532, LW = 66, STEP = 720, T0 = 900;
  function lineCount(s, w, size) { return Sh.wrap(s, w / size).length; }
  function draw(o) {
    return function (g, q) {
      K.title(g, o.title || o.name, o.p);
      S('rect', { x: 20, y: 52, width: 372, height: 474, rx: 14, class: 'pc' }, g);
      var F = S('g', { transform: 'translate(20,52)' }, g);
      o.fig(F, q, K);
      // 右侧：细线分行的要点表。字号自动选，剩余高度均匀分给各行
      var X0 = 412, X1 = 940, LX = 480, tw = X1 - LX, size = 12, i, rows = o.rows, hs, all, kh, mh;
      var cand = [17, 16.5, 16, 15.5, 15, 14.5, 14, 13.5, 13, 12.5, 12];
      function H1(s, sz) { return lineCount(s, X1 - X0 - 74, sz) * Math.round(sz * 1.48) + 17; }
      for (i = 0; i < cand.length; i++) {
        size = cand[i];
        hs = rows.map(function (r) { return lineCount(r[1], tw, size) * Math.round(size * 1.48) + 13; });
        kh = H1(o.key, size); mh = o.mix ? H1(o.mix, size - .5) : 0;
        all = hs.reduce(function (a, b) { return a + b; }, 0) + kh + (mh ? mh + 8 : 0) + 14;
        if (all <= 474) break;
      }
      var lh = Math.round(size * 1.48), pad = Math.max(0, Math.min(14, (474 - all) / rows.length)), y = 52, t = T0;
      rows.forEach(function (r, ri) {
        var c = LC[r[0]] || r[2] || C.blue, G = S('g', null, g), h = hs[ri] + pad, by = y + 6 + pad / 2 + size * 1.04;
        S('path', { d: 'M' + X0 + ',' + y.toFixed(1) + ' H' + X1, class: ri ? 'qline' : 'qrule', fill: 'none' }, G);
        var t1 = T(G, X0 + 1, by, r[0], { 'font-size': size, 'font-weight': 700, class: 'ct' }); t1.style.fill = c;
        Sh.block(G, LX, by, r[1], { size: size, lh: lh, width: tw });
        q.show(G, t); t += STEP; y += h;
      });
      S('path', { d: 'M' + X0 + ',' + y.toFixed(1) + ' H' + X1, class: 'qrule', fill: 'none' }, g);
      function tip(label, s, c, sz, strong) {
        var G = S('g', null, g), l2 = Math.round(sz * 1.48), h = H1(s, sz);
        S('rect', { x: X0, y: y, width: X1 - X0, height: h, class: 'kb', style: '--c:' + c }, G); S('rect', { x: X0, y: y, width: 3, height: h, fill: c }, G);
        var a = T(G, X0 + 14, y + 8 + sz, label, { 'font-size': sz, 'font-weight': 700, class: 'ct' }); a.style.fill = c;
        Sh.block(G, X0 + 60, y + 8 + sz, s, { size: sz, lh: l2, width: X1 - X0 - 74, attrs: strong ? { 'font-weight': 700 } : {} });
        q.show(G, t); t += STEP; y += h + 8;
      }
      y += Math.max(12, Math.min(24, 526 - y - kh - (mh ? mh + 8 : 0)));
      tip('题眼', o.key, C.acc, size, true);
      if (o.mix) tip('易混', o.mix, C.amber, size - .5, false);
    };
  }
  function html(o) {
    var esc = Sh.esc;
    return '<h2>' + esc(o.name) + '</h2><p class="en">' + esc(o.p) + '</p><dl class="kv">' + o.rows.map(function (r) { return '<dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('') + '</dl><div class="box tip"><b class="t">题眼</b>' + esc(o.key) + '</div>' + (o.mix ? '<div class="box warn"><b class="t">易混</b>' + esc(o.mix) + '</div>' : '') + (o.more || '');
  }
  function item(o) {
    var n = o.rows.length + (o.mix ? 2 : 1);
    return { id: o.id, name: o.name, short: o.short, group: o.group, cap: o.cap || o.key, tourMs: Math.round((T0 + n * STEP + 3800) / 100) * 100, draw: draw(o), html: html(o) };
  }
  /* ---------- 左图小件（画框 372×474，原点在左上） ---------- */
  var H = {
    // 人形：默认居中；marks=[[部位, 类型, 选项, 出现毫秒], ...]
    man: function (F, q, marks, o) {
      o = o || {}; var P = K.person(F, o.x || 186, o.y == null ? 58 : o.y, o.s || 1.02, o.po || {});
      (marks || []).forEach(function (m) { var M = P.mark(m[0], m[1], Object.assign({ size: 14 }, m[2])); q.show(M, m[3] || 600); });
      return P;
    },
    // 眼睑下垂
    lid: function (P) { P.eyes.forEach(function (e) { S('path', { d: 'M' + (+e.getAttribute('cx') - 5.4) + ',33 q5.4,-7.4 10.8,0 Z', fill: 'var(--skin)', stroke: 'var(--skin-edge)', 'stroke-width': 1 }, P.g); }); },
    cap: function (F, s, y) { return K.text(F, 186, y || 30, s, { size: 14.5, bold: true, anchor: 'middle' }); },
    foot: function (F, s, c, y) { return K.text(F, 186, y || 456, s, { size: 13.5, bold: true, anchor: 'middle', color: c }); },
    // 传播链：[[图标, 名称, 小字], ...]
    chain: function (F, q, y, list, o) {
      o = o || {}; var n = list.length, st = 352 / n;
      list.forEach(function (it, i) {
        var G = S('g', null, F), x = 10 + st * (i + .5);
        if (it[0].slice(0, 2) === 'v:') K.vector(G, x, y, it[0].slice(2), (o.size || 32) * 1.25); else K.icon(G, x, y, it[0], o.size || 32); K.text(G, x, y + 36, it[1], { size: 13.5, bold: true, anchor: 'middle' });
        if (it[2]) K.text(G, x, y + 54, it[2], { size: 12, anchor: 'middle', cls: 't-mut' });
        if (i && !o.noarrow) K.arrow(G, x - st + 30, y, x - 30, y, { color: C.teal, w: 2.4 });
        q.show(G, (o.t || 400) + i * 380);
      });
    },
    card: function (F, q, y, t, body, c, ms, o) { var k = K.card(F, 16, y, 340, 0, t, body, Object.assign({ color: c, size: 13, tsize: 14, lh: 19, gap: 3 }, o || {})); q.show(k.g, ms || 1200); return k.bottom; },
    tab: function (F, q, y, cols, head, rows, ms, o) { var g = K.grid(F, Object.assign({ x: 12, y: y, cols: cols, rh: 34, hh: 30, size: 12.5, head: head, rows: rows }, o || {})); q.show(g.g, ms || 900); return g; }
  };
  window.Scan = { item: item, H: H, S: S, T: T, K: K, C: C };
})();
