// 由 src/manifest.js 生成每页的 src/<页面>/index.html 和仓库根目录的首页 index.html
// 用法：node src/_tools/mkpages.js
const fs = require('fs'), path = require('path');
const SRC = path.join(__dirname, '..'), ROOT = path.join(SRC, '..');
const M = require(path.join(SRC, 'manifest.js'));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const TRAP_CSS = ``;
const KIT_CSS = `.sep{stroke:var(--line);stroke-width:1}
.conn{fill:none;stroke-width:1.6}`;
let made = 0;
for (const p of M.pages) {
  const dir = path.join(SRC, p.id);
  if (!fs.existsSync(path.join(dir, "app.js"))) continue;
  if (p.custom) { made++; continue; }
  const libs = (p.libs || ['kit']).map(l => '<script src="../_shared/' + l + '.js"></script>').join('\n');
  const css = p.trapcss || (p.libs || ['kit']).indexOf('trap') >= 0 ? TRAP_CSS : KIT_CSS;
  const pageCss = (css + (p.css ? '\n' + p.css : '')).trim();
  const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.meta || p.desc)}">
<link rel="stylesheet" href="../_shared/base.css">
${pageCss ? '<style>\n' + pageCss + '\n</style>\n' : ''}<script>if(/[?&](embed|shot)\\b/.test(location.search))document.documentElement.classList.add('embed')</script>
</head>
<body>
<div id="app"></div>
<script src="../_shared/shell.js"></script>
${libs}
<script src="app.js"></script>
</body>
</html>
`;
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  made++;
}
// 首页（卡片画廊，模板在 home.js；缩略图用 thumbs.js 拍）
const HOME = {
  "title": "内科学图解",
  "meta": "内科学（呼吸、循环、消化、中毒）动画与交互图解：按人卫《内科学》第 10 版和近年回忆真题整理的病例分析、选择题、模拟卷、数字速记与各病图解。",
  "sub": "内科学（1）的范围：呼吸、循环、消化、中毒。按人卫《内科学》第 10 版和近年回忆真题整理。网址后加 <code>#代号</code> 可直接打开某一项，加 <code>?embed=1</code> 为笔记内嵌的精简模式。",
  "foot": "图形为程序绘制的教学示意，曲线与比例为近似；临床要点以所用教材为准。"
};
const IDX = path.join(ROOT, 'assets/thumb/index.json'), T = fs.existsSync(IDX) ? JSON.parse(fs.readFileSync(IDX, 'utf8')) : {};
const tag = p => p.tag || (T[p.id] && T[p.id].n ? T[p.id].n + (T[p.id].num ? ' 题' : ' 幕') : '');
const sections = M.order.map(([sec, ids]) => [sec, ids.map(id => M.pages.find(p => p.id === id)).filter(p => p && fs.existsSync(path.join(SRC, p.id, 'app.js'))).map(p => ({ id: p.id, title: p.title, desc: p.desc, tag: tag(p) }))]).filter(s => s[1].length);
const pages = sections.reduce((a, s) => a + s[1].length, 0), scenes = Object.values(T).reduce((a, t) => a + (t.n || 0), 0);
fs.writeFileSync(path.join(ROOT, 'index.html'), require('./home.js')(Object.assign({ repo: 'internal-medicine-animations', sections, nums: [[pages, '个图解页面']].concat(scenes ? [[scenes, '个动画与题目场景']] : []) }, HOME)));
console.log('page html:', made, '· index.html written');
