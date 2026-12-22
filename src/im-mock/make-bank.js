// 由各页面导出的自测题生成模拟卷题库 src/im-mock/bank.js
// 用法：node src/im-mock/make-bank.js <dump 目录>
//   dump 目录里是 capture.js 的 dump 任务导出的 <页面>.json（含 meta.title、meta.quiz、items）
// 分类：im-a3 → A3（拆出共用题干）；im-b → B（共用备选答案）；题干以“男/女/患者…”开头或写明年龄的 → A2；其余 → A1
// 案例分析：直接执行 src/im-cases/app.js，用桩对象取出病例数据
const fs = require('fs'), path = require('path'), vm = require('vm');
const DUMP = process.argv[2];
if (!DUMP) { console.error('用法：node src/im-mock/make-bank.js <dump 目录>'); process.exit(1); }
const FIRST = ['im-recall', 'im-a2', 'im-a3', 'im-b', 'im-cases'];   // 去重时先收录这些页面的版本
const files = fs.readdirSync(DUMP).filter(f => f.endsWith('.json')).map(f => f.replace(/\.json$/, '')).filter(p => p !== 'im-mock');
files.sort((x, y) => (FIRST.indexOf(x) < 0 ? 99 : FIRST.indexOf(x)) - (FIRST.indexOf(y) < 0 ? 99 : FIRST.indexOf(y)) || x.localeCompare(y));
const pages = {}, cases = {}, qs = [], seen = new Set(), stat = { A1: 0, A2: 0, A3: 0, B: 0, dup: 0, skip: 0 };
const norm = s => s.replace(/[\s，。、；：:,.;（）()“”"'？?！!·\-—]/g, '');
const VIG = /^(男|女|患者|病人|某|青年|老年|中年|孕妇|工人|农民|农妇)|^.{0,8}\d+ ?岁/;
for (const p of files) {
  const d = JSON.parse(fs.readFileSync(path.join(DUMP, p + '.json'), 'utf8'));
  pages[p] = d.meta.title;
  const codes = new Set((d.items || []).map(i => i.id)), used = {}, quiz = d.meta.quiz || [], caseOf = {};
  if (p === 'im-a3') {   // 同一病例去掉“（病例X · 第 n 问）”后求公共前缀，截到最后一个句号，作为共用题干
    const grp = {};
    quiz.forEach(x => { const m = /^（病例(.+?) · 第 \d+ 问）/.exec(x.q); if (m) (grp[m[1]] = grp[m[1]] || []).push(x.q.slice(m[0].length)); });
    for (const [c, list] of Object.entries(grp)) {
      let pre = list[0]; list.forEach(s => { let i = 0; while (i < pre.length && i < s.length && pre[i] === s[i]) i++; pre = pre.slice(0, i); });
      pre = pre.slice(0, pre.lastIndexOf('。') + 1);
      const key = p + '/' + c; cases[key] = pre; caseOf[c] = { key, pre };
    }
  }
  for (const x of quiz) {
    if (/^(上题|该病人|该患者|同一病人|此时)/.test(x.q)) { stat.skip++; continue; }   // 离开上一题就看不懂的不收
    let t = 'A1', q = x.q, ck = '';
    const m = /^（病例(.+?) · 第 \d+ 问）/.exec(x.q);
    if (p === 'im-a3' && m) { t = 'A3'; ck = caseOf[m[1]].key; q = x.q.slice(m[0].length + caseOf[m[1]].pre.length); }
    else if (p === 'im-b') { t = 'B'; ck = 'im-b/' + x.id; const g = /（([^（）]+)）$/.exec(q); cases[ck] = g ? g[1] : ''; q = g ? q.slice(0, g.index) : q; }
    else if (p === 'im-a2' || VIG.test(x.q)) t = 'A2';
    const k = (t === 'B' ? x.id : '') + norm(x.q) + '|' + norm(x.o.join('|'));
    if (seen.has(k)) { stat.dup++; continue; }
    seen.add(k);
    used[x.id] = (used[x.id] || 0) + 1;
    const id = p + '/' + x.id + (used[x.id] > 1 ? '~' + used[x.id] : '');
    if (!(x.a >= 0 && x.a < x.o.length)) throw new Error('答案序号不对：' + id);
    stat[t]++;
    qs.push([id, t, p, codes.has(x.id) ? x.id : '', x.src || '', q.replace(/（　*）$/, ''), x.o, x.a, x.why || '', ck]);
  }
}
// 案例分析大题
let list = null;
const any = () => new Proxy(function () { }, { get: (o, k) => k === Symbol.toPrimitive ? () => '' : any(), apply: () => any() });
const win = { Shell: any(), Kit: new Proxy({}, { get: (o, k) => k === 'C' ? new Proxy({}, { get: () => '' }) : any() }), Med: any() };
win.Case = { add: any(), capt: any(), items: L => { list = L; return []; }, ans: a => '\u0001' + JSON.stringify(a) + '\u0001', warn: s => '\u0002' + s + '\u0002' };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'im-cases', 'app.js'), 'utf8'), { window: win, document: any(), console });
const big = list.map(c => {
  const a = /\u0001([\s\S]*?)\u0001/.exec(c.html), w = /\u0002([\s\S]*?)\u0002/.exec(c.html), en = /<p class="en">([\s\S]*?)<\/p>/.exec(c.html);
  if (!a) throw new Error('病例没有参考答案：' + c.id);
  return { id: c.id, name: c.title.replace(/^(真题|预测)｜/, ''), real: /^真题/.test(c.title), src: c.src, ref: en ? en[1].replace(/<[^>]+>/g, '') : '', stem: c.stem.replace(/\[\d:([^\]]+)\]/g, '$1'), qs: c.qs.map(s => s.replace(/^原题两问：/, '')).join('　'), dx: c.dx, secs: JSON.parse(a[1]).map(s => [s[0], Array.isArray(s[1]) ? s[1] : [s[1]]]), warn: w ? w[1] : '' };
});
const out = '/* 模拟卷题库：由 make-bank.js 从各页面自测题和案例页生成，请勿手改 */\nwindow.BANK = ' + JSON.stringify({ pages, cases, qs, big }) + ';\n';
fs.writeFileSync(path.join(__dirname, 'bank.js'), out);
console.log('页面', Object.keys(pages).length, '选择题', qs.length, JSON.stringify(stat), '共用题干/答案', Object.keys(cases).length, '案例', big.length, '（真题 ' + big.filter(b => b.real).length + '）', (out.length / 1024).toFixed(0) + ' KB');
