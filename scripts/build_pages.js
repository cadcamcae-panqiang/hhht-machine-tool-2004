/**
 * 一键构建 Cloudflare Pages 纯净发布目录 public/
 * 只复制线上前端所需资源（index.html / src / vendor / data/community.json / assets / _headers），
 * 彻底隔离本地服务端脚本（server.js / smtp_mailer.js）、node_modules 与本地隐私数据。
 */
const fs = require('fs');
const path = require('path');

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

rmDirSafe(OUT);
fs.mkdirSync(OUT, { recursive: true });

// 1) 主页与静态脚本样式
copyFileSafe(path.join(ROOT, 'index.html'), path.join(OUT, 'index.html'));
copyDirRecursive(path.join(ROOT, 'src'), path.join(OUT, 'src'));
copyDirRecursive(path.join(ROOT, 'vendor'), path.join(OUT, 'vendor'));
copyDirRecursive(path.join(ROOT, 'assets'), path.join(OUT, 'assets'));

// 2) 仅复制公开社区地图数据，严禁复制 data/guestbook.json！
copyFileSafe(path.join(ROOT, 'data', 'community.json'), path.join(OUT, 'data', 'community.json'));

// 3) Cloudflare Pages 缓存与安全响应头（同款小说项目 _headers 方案）
const headersContent = `/assets/*
  Cache-Control: public, max-age=2592000, immutable

/vendor/*
  Cache-Control: public, max-age=300, must-revalidate

/data/community.json
  Cache-Control: public, max-age=300, must-revalidate

/src/*
  Cache-Control: public, max-age=300, must-revalidate

/*.html
  Cache-Control: public, max-age=0, must-revalidate

/
  Cache-Control: public, max-age=0, must-revalidate
`;
fs.writeFileSync(path.join(OUT, '_headers'), headersContent, 'utf8');

// 统计打包体积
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

console.log(`Built Cloudflare Pages bundle -> public/ (${fileCount} files, ${(totalBytes / 1024 / 1024).toFixed(2)} MB)`);
