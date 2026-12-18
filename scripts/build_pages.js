/**
 * 一键构建 Cloudflare Pages 生产发布目录 public/
 * 使用 esbuild 将 Three.js + 全套业务脚本树摇压缩为唯一 ES2019 IIFE 单文件包（彻底兼容微信 X5 / iOS WKWebView / 所有手机浏览器），
 * 并自动附加内容哈希文件名，100% 击穿手机与微信旧缓存！
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'public');

function rmDirSafe(dir) {
  if (fs.existsSync(dir)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function copyFileSafe(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

function copyDirRecursive(srcDir, destDir) {
  if (!fs.existsSync(srcDir)) return;
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const s = path.join(srcDir, entry.name);
    const d = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(s, d);
    } else if (entry.isFile()) {
      fs.copyFileSync(s, d);
    }
  }
}

function contentHash8(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex').slice(0, 8);
}

rmDirSafe(OUT);
fs.mkdirSync(OUT, { recursive: true });

// 1) 使用 esbuild 将 src/main.js（含 Three.js / OrbitControls / 全部模块）打包压缩为单一 ES2019 IIFE 文件
const tmpJs = path.join(OUT, '_app.tmp.js');
const tmpCss = path.join(OUT, '_style.tmp.css');
const npxCmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';

execFileSync(
  npxCmd,
  [
    '--yes',
    'esbuild',
    path.join(ROOT, 'src', 'main.js'),
    '--bundle',
    '--minify',
    '--format=iife',
    '--target=es2019',
    '--charset=utf8',
    `--outfile=${tmpJs}`
  ],
  { cwd: ROOT, stdio: 'inherit', shell: process.platform === 'win32' }
);

execFileSync(
  npxCmd,
  [
    '--yes',
    'esbuild',
    path.join(ROOT, 'src', 'style.css'),
    '--bundle',
    '--minify',
    '--charset=utf8',
    `--outfile=${tmpCss}`
  ],
  { cwd: ROOT, stdio: 'inherit', shell: process.platform === 'win32' }
);

const jsBuf = fs.readFileSync(tmpJs);
const cssBuf = fs.readFileSync(tmpCss);
const jsName = `app.${contentHash8(jsBuf)}.js`;
const cssName = `style.${contentHash8(cssBuf)}.css`;

fs.renameSync(tmpJs, path.join(OUT, jsName));
fs.renameSync(tmpCss, path.join(OUT, cssName));

// 2) 生成指向哈希单文件包的生产版 index.html（不再使用 <script type="module">，100% 兼容所有微信版本！）
let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
html = html.replace(
  /<link\s+rel="stylesheet"\s+href="\.\/src\/style\.css(?:\?[^"]*)?"\s*\/?>/,
  `<link rel="stylesheet" href="./${cssName}" />`
);
html = html.replace(
  /<script\s+type="module"\s+src="\.\/src\/main\.js(?:\?[^"]*)?"><\/script>/,
  `<script defer src="./${jsName}"></script>`
);
if (!html.includes(jsName) || !html.includes(cssName)) {
  throw new Error('生产版 index.html 替换哈希脚本/样式失败，请检查 index.html 模板');
}
fs.writeFileSync(path.join(OUT, 'index.html'), html, 'utf8');

// 3) 复制静态图片资源与公开地图数据（严禁复制 data/guestbook.json！）
copyDirRecursive(path.join(ROOT, 'assets'), path.join(OUT, 'assets'));
copyFileSafe(path.join(ROOT, 'data', 'community.json'), path.join(OUT, 'data', 'community.json'));

// 4) Cloudflare Pages 缓存策略（哈希包强缓存，HTML 每次即时校验）
const headersContent = `/assets/*
  Cache-Control: public, max-age=2592000, immutable

/app.*.js
  Cache-Control: public, max-age=31536000, immutable

/style.*.css
  Cache-Control: public, max-age=31536000, immutable

/data/community.json
  Cache-Control: public, max-age=300, must-revalidate

/*.html
  Cache-Control: no-cache, no-store, must-revalidate

/
  Cache-Control: no-cache, no-store, must-revalidate
`;
fs.writeFileSync(path.join(OUT, '_headers'), headersContent, 'utf8');

// 统计最终体积
let fileCount = 0;
let totalBytes = 0;
function walkStats(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walkStats(p);
    else {
      fileCount++;
      totalBytes += fs.statSync(p).size;
    }
  }
}
walkStats(OUT);

console.log(
  `Built production bundle -> public/ (${fileCount} files, ${(totalBytes / 1024 / 1024).toFixed(2)} MB | ${jsName}: ${(jsBuf.length / 1024).toFixed(1)} KB, ${cssName}: ${(cssBuf.length / 1024).toFixed(1)} KB)`
);
