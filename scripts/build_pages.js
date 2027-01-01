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
const jsHash = contentHash8(jsBuf);
const cssHash = contentHash8(cssBuf);
const jsName = `app.${jsHash}.js`;
const cssName = `style.${cssHash}.css`;

fs.renameSync(tmpJs, path.join(OUT, jsName));
fs.renameSync(tmpCss, path.join(OUT, cssName));

// 2) 生成轻量 Service Worker（缓存哈希 JS/CSS 与地图数据，老街坊二次打开 0ms 秒开；API 与首页永远网络优先）
const swVersion = `hhht-3d-${jsHash}-${cssHash}`;
const swContent = `const CACHE_NAME = '${swVersion}';
const CORE_ASSETS = ['./${jsName}', './${cssName}', './data/community.json'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((c) => c.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;

  // 音频流式 Range 请求直接交由浏览器原生缓存与 CDN 分段传输，避免 SW 拦截 206 Partial Content
  if (url.pathname.startsWith('/assets/music/')) return;

  // 哈希脚本与样式、底图：缓存优先，秒开！
  if (/^\\/(app|style)\\.[0-9a-f]{8}\\.(js|css)$/.test(url.pathname) || url.pathname.startsWith('/assets/')) {
    e.respondWith(
      caches.match(req).then((cached) => cached || fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      }))
    );
    return;
  }

  // 首页与 community.json：网络优先，弱网/离线回退缓存
  if (req.mode === 'navigate' || url.pathname === '/' || url.pathname === '/index.html' || url.pathname === '/data/community.json') {
    e.respondWith(
      fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => caches.match(req))
    );
  }
});
`;
fs.writeFileSync(path.join(OUT, 'sw.js'), swContent, 'utf8');

// 3) 生成指向哈希单文件包的生产版 index.html（并注册轻量 sw.js，不再使用 <script type="module">）
let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
html = html.replace(
  /<link\s+rel="stylesheet"\s+href="\.\/src\/style\.css(?:\?[^"]*)?"\s*\/?>/,
  `<link rel="stylesheet" href="./${cssName}" />`
);
html = html.replace(
  /<script\s+type="module"\s+src="\.\/src\/main\.js(?:\?[^"]*)?"><\/script>/,
  `<script defer src="./${jsName}"></script>\n  <script>if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('./sw.js').catch(function(){});});}</script>`
);
if (!html.includes(jsName) || !html.includes(cssName)) {
  throw new Error('生产版 index.html 替换哈希脚本/样式失败，请检查 index.html 模板');
}
fs.writeFileSync(path.join(OUT, 'index.html'), html, 'utf8');

// 4) 复制静态图片资源（仅保留 satellite_2004.jpg，按需懒加载）与公开地图数据（严禁复制 data/guestbook.json！）
copyDirRecursive(path.join(ROOT, 'assets'), path.join(OUT, 'assets'));
copyFileSafe(path.join(ROOT, 'data', 'community.json'), path.join(OUT, 'data', 'community.json'));

// 5) Cloudflare Pages 缓存策略（哈希包强缓存，HTML 与 sw.js 每次即时校验）
const headersContent = `/sw.js
  Cache-Control: no-cache, no-store, must-revalidate

/assets/*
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
