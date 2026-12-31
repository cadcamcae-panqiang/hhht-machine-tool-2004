const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const {
  loadMailConfig,
  notifyNewGuestbookMessage,
  sendTestNotificationEmail
} = require('./smtp_mailer.js');

const PORT = parseInt(process.env.PORT || '8765', 10);
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const GUESTBOOK_FILE = path.join(DATA_DIR, 'guestbook.json');
const OVERRIDES_FILE = path.join(DATA_DIR, 'community_overrides.json');

// 管理员口令（可通过环境变量 ADMIN_PASSWORD 自定义，默认 hhht2004）
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'hhht2004';
const adminSessions = new Map(); // token -> expiresAt(ms)
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function ensureGuestbookFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(GUESTBOOK_FILE)) {
    const initial = [
      {
        id: 'gb_welcome_1',
        name: '老厂子弟 · 示例',
        contact: '仅管理员可见示例',
        content: '看到红砖平房小院、子弟小学的“团结紧张严肃活泼”校训，还有大礼堂门口的《少林寺》海报，一下子想起小时候在院子里踢球、买冰棍的日子！欢迎老街坊们补充更多当年记忆。',
        createdAt: '2026-12-18 18:00',
        adminReply: '感谢老街坊来大院串门！如果您家里还留着老照片、或者发现哪排房子/车间名称需要校对，欢迎在这里留下联系方式和线索，我们会逐一核实补充进 3D 社区里。',
        repliedAt: '2026-12-18 18:05'
      }
    ];
    fs.writeFileSync(GUESTBOOK_FILE, JSON.stringify(initial, null, 2), 'utf8');
  }
}

function readGuestbook() {
  ensureGuestbookFile();
  try {
    const raw = fs.readFileSync(GUESTBOOK_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeGuestbook(list) {
  ensureGuestbookFile();
  fs.writeFileSync(GUESTBOOK_FILE, JSON.stringify(list, null, 2), 'utf8');
}

function formatNow() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function readBodyJson(req, maxBytes = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('请求体过大'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const str = Buffer.concat(chunks).toString('utf8').trim();
        resolve(str ? JSON.parse(str) : {});
      } catch {
        reject(new Error('JSON 格式错误'));
      }
    });
    req.on('error', reject);
  });
}

function getBearerToken(req) {
  const auth = req.headers.authorization || '';
  if (auth.startsWith('Bearer ')) return auth.slice(7).trim();
  return '';
}

function isValidAdmin(req) {
  const token = getBearerToken(req);
  if (!token) return false;
  const exp = adminSessions.get(token);
  if (!exp) return false;
  if (Date.now() > exp) {
    adminSessions.delete(token);
    return false;
  }
  return true;
}

function sanitizeMessageForClient(msg, isAdmin) {
  const base = {
    id: msg.id,
    name: msg.name,
    content: msg.content,
    createdAt: msg.createdAt,
    adminReply: msg.adminReply || '',
    repliedAt: msg.repliedAt || null,
    hasContact: Boolean(msg.contact)
  };
  // 只有管理员登录状态才能看到游客填写的完整联系方式，防止游客间互相联系打扰
  if (isAdmin) {
    base.contact = msg.contact || '';
  }
  return base;
}

function readOverridesLocal() {
  if (!fs.existsSync(OVERRIDES_FILE)) {
    return { version: 1, updatedAt: null, buildings: {}, deletedIds: [] };
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(OVERRIDES_FILE, 'utf8'));
    return {
      version: 1,
      updatedAt: parsed.updatedAt || null,
      buildings: parsed.buildings && typeof parsed.buildings === 'object' ? parsed.buildings : {},
      deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds : []
    };
  } catch {
    return { version: 1, updatedAt: null, buildings: {}, deletedIds: [] };
  }
}

async function handleApi(req, res, urlPath) {
  const method = req.method || 'GET';

  // 0) 3D 大院建筑名称/故事云端同步接口 (/api/community)
  if (urlPath === '/api/community') {
    if (method === 'GET') {
      return sendJson(res, 200, { ok: true, overrides: readOverridesLocal() });
    }
    if (method === 'PUT') {
      if (!isValidAdmin(req)) {
        return sendJson(res, 401, { ok: false, error: '需要管理员登录后才能同步修改到全院线上（口令与留言板一致）' });
      }
      try {
        const body = await readBodyJson(req, 2 * 1024 * 1024);
        const incoming = body && body.overrides ? body.overrides : body;
        const next = {
          version: 1,
          updatedAt: formatNow(),
          buildings: incoming && typeof incoming.buildings === 'object' ? incoming.buildings : {},
          deletedIds: Array.isArray(incoming && incoming.deletedIds) ? incoming.deletedIds.slice(0, 500) : []
        };
        if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
        fs.writeFileSync(OVERRIDES_FILE, JSON.stringify(next, null, 2), 'utf8');
        return sendJson(res, 200, {
          ok: true,
          updatedAt: next.updatedAt,
          changedCount: Object.keys(next.buildings).length,
          deletedCount: next.deletedIds.length
        });
      } catch (err) {
        return sendJson(res, 400, { ok: false, error: err.message || '保存失败' });
      }
    }
    if (method === 'DELETE') {
      if (!isValidAdmin(req)) {
        return sendJson(res, 401, { ok: false, error: '仅管理员可重置云端大院数据' });
      }
      if (fs.existsSync(OVERRIDES_FILE)) fs.unlinkSync(OVERRIDES_FILE);
      return sendJson(res, 200, { ok: true });
    }
    return sendJson(res, 405, { ok: false, error: 'Method Not Allowed' });
  }

  // 1) 获取留言列表（游客仅看留言与管理员回答，看不到他人联系方式；公开展示站长联系邮箱）
  if (method === 'GET' && urlPath === '/api/guestbook') {
    const isAdmin = isValidAdmin(req);
    const list = readGuestbook();
    const mailCfg = loadMailConfig();
    const payload = {
      ok: true,
      isAdmin,
      adminContact: {
        name: mailCfg.toName || '潘强',
        email: mailCfg.toEmail || 'qiang.pan@cadcamcae.cn'
      },
      messages: list.map((m) => sanitizeMessageForClient(m, isAdmin))
    };
    if (isAdmin) {
      payload.mailStatus = {
        enabled: mailCfg.enabled,
        host: mailCfg.host || '',
        toEmail: mailCfg.toEmail
      };
    }
    return sendJson(res, 200, payload);
  }

  // 2) 游客发表新留言（强制仅允许提交 姓名 + 联系方式 + 留言，严禁附带互评/回复字段；并自动尝试邮件通知潘强）
  if (method === 'POST' && urlPath === '/api/guestbook') {
    try {
      const body = await readBodyJson(req);
      const name = String(body.name || '').trim();
      const contact = String(body.contact || '').trim();
      const content = String(body.content || '').trim();

      if (name.length < 1 || name.length > 30) {
        return sendJson(res, 400, { ok: false, error: '请填写姓名（1~30字）' });
      }
      if (contact.length < 3 || contact.length > 60) {
        return sendJson(res, 400, { ok: false, error: '请填写有效的联系方式（手机号/微信号/邮箱，3~60字）' });
      }
      if (content.length < 2 || content.length > 800) {
        return sendJson(res, 400, { ok: false, error: '请填写留言内容（2~800字）' });
      }

      const item = {
        id: 'gb_' + Date.now() + '_' + crypto.randomBytes(3).toString('hex'),
        name,
        contact,
        content,
        createdAt: formatNow(),
        adminReply: '',
        repliedAt: null
      };

      const list = readGuestbook();
      list.unshift(item);
      writeGuestbook(list);

      // 异步触发邮件通知至管理员邮箱（不阻塞提交响应，失败也绝不丢留言）
      const mailCfg = loadMailConfig();
      if (mailCfg.enabled) {
        notifyNewGuestbookMessage(item).catch((e) => {
          console.warn('[SMTP] 异步发信异常：', e.message);
        });
      } else {
        console.log(`[SMTP] 新留言来自「${item.name}」已存档；如需自动邮件提醒至 ${mailCfg.toEmail}，请配置 smtp.local.json`);
      }

      const isAdmin = isValidAdmin(req);
      return sendJson(res, 201, {
        ok: true,
        emailQueued: mailCfg.enabled,
        message: sanitizeMessageForClient(item, isAdmin)
      });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message || '提交失败' });
    }
  }

  // 3) 管理员口令登录
  if (method === 'POST' && urlPath === '/api/guestbook/admin/login') {
    try {
      const body = await readBodyJson(req);
      const pwd = String(body.password || '');
      if (pwd !== ADMIN_PASSWORD) {
        return sendJson(res, 401, { ok: false, error: '管理员口令错误' });
      }
      const token = crypto.randomBytes(24).toString('hex');
      adminSessions.set(token, Date.now() + SESSION_TTL_MS);
      return sendJson(res, 200, { ok: true, token });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message || '登录请求无效' });
    }
  }

  // 4) 管理员退出登录
  if (method === 'POST' && urlPath === '/api/guestbook/admin/logout') {
    const token = getBearerToken(req);
    if (token) adminSessions.delete(token);
    return sendJson(res, 200, { ok: true });
  }

  // 4.5) 管理员测试自动邮件通知
  if (method === 'POST' && urlPath === '/api/guestbook/admin/test-email') {
    if (!isValidAdmin(req)) {
      return sendJson(res, 401, { ok: false, error: '仅管理员可测试邮件发送' });
    }
    const result = await sendTestNotificationEmail();
    if (result.ok) {
      return sendJson(res, 200, { ok: true, to: result.to });
    }
    return sendJson(res, 400, { ok: false, skipped: Boolean(result.skipped), error: result.reason });
  }

  // 5) 管理员回答留言（严格鉴权：游客绝对无权回复任何留言！）
  const replyMatch = urlPath.match(/^\/api\/guestbook\/([a-zA-Z0-9_-]+)\/reply$/);
  if (method === 'POST' && replyMatch) {
    if (!isValidAdmin(req)) {
      return sendJson(res, 401, { ok: false, error: '仅管理员可回复留言，请先登录管理员账号' });
    }
    try {
      const id = replyMatch[1];
      const body = await readBodyJson(req);
      const reply = String(body.reply || '').trim();
      if (reply.length < 1 || reply.length > 800) {
        return sendJson(res, 400, { ok: false, error: '回复内容需为 1~800 字' });
      }
      const list = readGuestbook();
      const target = list.find((m) => m.id === id);
      if (!target) {
        return sendJson(res, 404, { ok: false, error: '未找到对应留言' });
      }
      target.adminReply = reply;
      target.repliedAt = formatNow();
      writeGuestbook(list);
      return sendJson(res, 200, {
        ok: true,
        message: sanitizeMessageForClient(target, true)
      });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message || '回复失败' });
    }
  }

  // 6) 管理员删除留言
  const delMatch = urlPath.match(/^\/api\/guestbook\/([a-zA-Z0-9_-]+)$/);
  if (method === 'DELETE' && delMatch) {
    if (!isValidAdmin(req)) {
      return sendJson(res, 401, { ok: false, error: '仅管理员可删除留言' });
    }
    const id = delMatch[1];
    const list = readGuestbook();
    const idx = list.findIndex((m) => m.id === id);
    if (idx < 0) {
      return sendJson(res, 404, { ok: false, error: '未找到对应留言' });
    }
    list.splice(idx, 1);
    writeGuestbook(list);
    return sendJson(res, 200, { ok: true });
  }

  return sendJson(res, 404, { ok: false, error: 'API Not Found' });
}

ensureGuestbookFile();

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);

  // 留言板后端 API 路由
  if (urlPath.startsWith('/api/')) {
    handleApi(req, res, urlPath);
    return;
  }

  // 禁止通过静态文件直接读取留言板数据文件与本地 SMTP 凭证配置，保护隐私与密钥安全
  const lowerUrl = urlPath.toLowerCase();
  if (
    lowerUrl === '/data/guestbook.json' ||
    lowerUrl === '/data/community_overrides.json' ||
    lowerUrl === '/smtp.local.json' ||
    lowerUrl === '/smtp.example.json' ||
    lowerUrl === '/smtp_mailer.js' ||
    lowerUrl === '/server.js'
  ) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Forbidden');
  }

  const safeRel = path.normalize(urlPath === '/' ? '/index.html' : urlPath).replace(/^(\.\.[/\\])+/, '');
  const filePath = path.join(ROOT, safeRel);

  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not Found: ' + safeRel);
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache'
    });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`HHHT Machine Tool 2004 3D Community running at http://127.0.0.1:${PORT}`);
  console.log(`Guestbook API ready (/api/guestbook). Admin login enabled.`);
});
