const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = parseInt(process.env.PORT || '8765', 10);
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const GUESTBOOK_FILE = path.join(DATA_DIR, 'guestbook.json');
const UGC_FILE = path.join(DATA_DIR, 'ugc.json');
const OVERRIDES_FILE = path.join(DATA_DIR, 'community_overrides.json');

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'hhht2004';
const adminSessions = new Map();
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

const ALLOWED_PROP_TYPES = new Set([
  'ugc_poplar', 'ugc_lawn', 'ugc_trashbin', 'ugc_bench',
  'ugc_flowerbed', 'ugc_stonetable', 'ugc_lamp', 'ugc_bike'
]);
const ALLOWED_AVATARS = new Set([
  'boy', 'girl', 'worker', 'woman', 'grandpa',
  'grandma', 'cyclist', 'ball', 'youth', 'cat'
]);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
  '.ico': 'image/x-icon'
};

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function readGuestbook() {
  ensureDir();
  if (!fs.existsSync(GUESTBOOK_FILE)) {
    const initial = [
      {
        id: 'gb_welcome_1',
        name: '老厂子弟 · 示例',
        content: '看到红砖平房小院、子弟小学的“团结紧张严肃活泼”校训，还有大礼堂门口的《少林寺》海报，一下子想起小时候在院子里踢球、买冰棍的日子！欢迎老街坊们来标注自己的家、种棵白杨树。',
        createdAt: '2026-12-18 18:00',
        adminReply: '欢迎老街坊回家看看！点左上角「🏡 标注我家 / 添物件」就能给自己当年住过的房子挂上卡通头像门牌，或者在院子里摆张石桌、种棵树。',
        repliedAt: '2026-12-18 18:05',
        hidden: false
      }
    ];
    fs.writeFileSync(GUESTBOOK_FILE, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const arr = JSON.parse(fs.readFileSync(GUESTBOOK_FILE, 'utf8'));
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function writeGuestbook(list) {
  ensureDir();
  fs.writeFileSync(GUESTBOOK_FILE, JSON.stringify(list, null, 2), 'utf8');
}

const ALLOWED_ROAMER_STYLES = new Set([
  'blue', 'red', 'orange', 'purple', 'khaki', 'green'
]);

function readUgc() {
  ensureDir();
  if (!fs.existsSync(UGC_FILE)) {
    const empty = { homes: [], props: [], roamers: [] };
    fs.writeFileSync(UGC_FILE, JSON.stringify(empty, null, 2), 'utf8');
    return empty;
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(UGC_FILE, 'utf8'));
    return {
      homes: Array.isArray(parsed.homes) ? parsed.homes : [],
      props: Array.isArray(parsed.props) ? parsed.props : [],
      roamers: Array.isArray(parsed.roamers) ? parsed.roamers : []
    };
  } catch {
    return { homes: [], props: [], roamers: [] };
  }
}

function writeUgc(data) {
  ensureDir();
  fs.writeFileSync(UGC_FILE, JSON.stringify(data, null, 2), 'utf8');
}

function readOverridesLocal() {
  if (!fs.existsSync(OVERRIDES_FILE)) return { version: 1, updatedAt: null, buildings: {}, deletedIds: [] };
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

function formatNow() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function sendJson(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(payload));
}

function readBodyJson(req, maxBytes = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) { reject(new Error('请求体过大')); req.destroy(); return; }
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
  return auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
}

function isValidAdmin(req) {
  const token = getBearerToken(req);
  if (!token) return false;
  const exp = adminSessions.get(token);
  if (!exp || Date.now() > exp) { adminSessions.delete(token); return false; }
  return true;
}

function sanitizeMsg(m, isAdmin) {
  const out = {
    id: m.id,
    name: m.name,
    content: m.content,
    createdAt: m.createdAt,
    adminReply: m.adminReply || '',
    repliedAt: m.repliedAt || null
  };
  if (isAdmin) out.hidden = Boolean(m.hidden);
  return out;
}

function clampUV(v) {
  const n = Number(v);
  if (!Number.isFinite(n) || n < 0.03 || n > 0.98) return null;
  return +n.toFixed(4);
}

async function handleApi(req, res, urlPath) {
  const method = req.method || 'GET';

  // --- /api/community ---
  if (urlPath === '/api/community') {
    if (method === 'GET') return sendJson(res, 200, { ok: true, overrides: readOverridesLocal() });
    if (method === 'PUT') {
      if (!isValidAdmin(req)) return sendJson(res, 401, { ok: false, error: '仅管理员可同步全院建筑' });
      const body = await readBodyJson(req, 2 * 1024 * 1024);
      const inc = body.overrides || body;
      const next = { version: 1, updatedAt: formatNow(), buildings: inc.buildings || {}, deletedIds: inc.deletedIds || [] };
      ensureDir();
      fs.writeFileSync(OVERRIDES_FILE, JSON.stringify(next, null, 2), 'utf8');
      return sendJson(res, 200, { ok: true, updatedAt: next.updatedAt, changedCount: Object.keys(next.buildings).length });
    }
    if (method === 'DELETE') {
      if (!isValidAdmin(req)) return sendJson(res, 401, { ok: false, error: '仅管理员可重置' });
      if (fs.existsSync(OVERRIDES_FILE)) fs.unlinkSync(OVERRIDES_FILE);
      return sendJson(res, 200, { ok: true });
    }
  }

  // --- /api/guestbook ---
  if (method === 'GET' && urlPath === '/api/guestbook') {
    const isAdmin = isValidAdmin(req);
    const list = readGuestbook();
    const visible = isAdmin ? list : list.filter((m) => !m.hidden);
    return sendJson(res, 200, { ok: true, isAdmin, messages: visible.map((m) => sanitizeMsg(m, isAdmin)) });
  }

  if (method === 'POST' && urlPath === '/api/guestbook') {
    try {
      const body = await readBodyJson(req);
      const name = String(body.name || '').trim();
      const content = String(body.content || '').trim();
      if (name.length < 1 || name.length > 24) return sendJson(res, 400, { ok: false, error: '请填写您的称呼（1~24字）' });
      if (content.length < 2 || content.length > 500) return sendJson(res, 400, { ok: false, error: '请写几句留言（2~500字）' });
      const item = {
        id: 'gb_' + Date.now() + '_' + crypto.randomBytes(3).toString('hex'),
        name,
        content,
        createdAt: formatNow(),
        adminReply: '',
        repliedAt: null,
        hidden: false
      };
      const list = readGuestbook();
      list.unshift(item);
      writeGuestbook(list);
      return sendJson(res, 201, { ok: true, message: sanitizeMsg(item, isValidAdmin(req)) });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  if (method === 'POST' && urlPath === '/api/guestbook/admin/login') {
    const body = await readBodyJson(req).catch(() => ({}));
    if (String(body.password || '') !== ADMIN_PASSWORD) return sendJson(res, 401, { ok: false, error: '管理员口令错误' });
    const token = crypto.randomBytes(24).toString('hex');
    adminSessions.set(token, Date.now() + SESSION_TTL_MS);
    return sendJson(res, 200, { ok: true, token });
  }

  if (method === 'POST' && urlPath === '/api/guestbook/admin/logout') {
    const token = getBearerToken(req);
    if (token) adminSessions.delete(token);
    return sendJson(res, 200, { ok: true });
  }

  const gbReply = urlPath.match(/^\/api\/guestbook\/([a-zA-Z0-9_-]+)\/reply$/);
  if (method === 'POST' && gbReply) {
    if (!isValidAdmin(req)) return sendJson(res, 401, { ok: false, error: '仅管理员可回复留言' });
    const body = await readBodyJson(req);
    const reply = String(body.reply || '').trim();
    if (reply.length < 1 || reply.length > 500) return sendJson(res, 400, { ok: false, error: '回复需 1~500 字' });
    const list = readGuestbook();
    const target = list.find((m) => m.id === gbReply[1]);
    if (!target) return sendJson(res, 404, { ok: false, error: '未找到留言' });
    target.adminReply = reply;
    target.repliedAt = formatNow();
    writeGuestbook(list);
    return sendJson(res, 200, { ok: true, message: sanitizeMsg(target, true) });
  }

  const gbHide = urlPath.match(/^\/api\/guestbook\/([a-zA-Z0-9_-]+)\/hide$/);
  if (method === 'POST' && gbHide) {
    if (!isValidAdmin(req)) return sendJson(res, 401, { ok: false, error: '仅管理员可屏蔽留言' });
    const body = await readBodyJson(req).catch(() => ({}));
    const list = readGuestbook();
    const target = list.find((m) => m.id === gbHide[1]);
    if (!target) return sendJson(res, 404, { ok: false, error: '未找到留言' });
    target.hidden = typeof body.hidden === 'boolean' ? body.hidden : !target.hidden;
    writeGuestbook(list);
    return sendJson(res, 200, { ok: true, message: sanitizeMsg(target, true) });
  }

  const gbDel = urlPath.match(/^\/api\/guestbook\/([a-zA-Z0-9_-]+)$/);
  if (method === 'DELETE' && gbDel) {
    if (!isValidAdmin(req)) return sendJson(res, 401, { ok: false, error: '仅管理员可删除留言' });
    const list = readGuestbook();
    const idx = list.findIndex((m) => m.id === gbDel[1]);
    if (idx < 0) return sendJson(res, 404, { ok: false, error: '未找到留言' });
    list.splice(idx, 1);
    writeGuestbook(list);
    return sendJson(res, 200, { ok: true });
  }

  // --- /api/ugc ---
  const stripUgcPrivate = (x) => { const { editToken, ...pub } = x || {}; return pub; };
  const isUgcOwner = (item) => {
    const supplied = String(req.headers['x-owner-token'] || '').trim();
    return Boolean(item && item.editToken && supplied && supplied === item.editToken);
  };

  if (method === 'GET' && urlPath === '/api/ugc') {
    const isAdmin = isValidAdmin(req);
    const data = readUgc();
    return sendJson(res, 200, {
      ok: true,
      isAdmin,
      homes: (isAdmin ? data.homes : data.homes.filter((h) => !h.hidden)).map(stripUgcPrivate),
      props: (isAdmin ? data.props : data.props.filter((p) => !p.hidden)).map(stripUgcPrivate),
      roamers: (isAdmin ? data.roamers : data.roamers.filter((r) => !r.hidden)).map(stripUgcPrivate)
    });
  }

  if (method === 'POST' && urlPath === '/api/ugc/home') {
    try {
      const body = await readBodyJson(req);
      const name = String(body.name || '').trim();
      const address = String(body.address || '').trim();
      const story = String(body.story || '').trim();
      const avatar = ALLOWED_AVATARS.has(body.avatar) ? body.avatar : 'boy';
      const u = clampUV(body.u);
      const v = clampUV(body.v);
      if (u === null || v === null) return sendJson(res, 400, { ok: false, error: '请在大院内点选位置' });
      if (name.length < 1 || name.length > 20) return sendJson(res, 400, { ok: false, error: '请填写称呼（1~20字）' });
      const data = readUgc();
      const editToken = crypto.randomBytes(16).toString('hex');
      const item = {
        id: 'home_' + Date.now() + '_' + crypto.randomBytes(3).toString('hex'),
        name,
        address: address.slice(0, 24),
        story: story.slice(0, 300),
        avatar,
        u,
        v,
        y: Math.max(0, Math.min(25, Number(body.y) || 4.5)),
        buildingName: String(body.buildingName || '').trim().slice(0, 40),
        createdAt: formatNow(),
        hidden: false,
        editToken
      };
      data.homes.unshift(item);
      writeUgc(data);
      return sendJson(res, 201, { ok: true, item: stripUgcPrivate(item), editToken });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  if (method === 'POST' && urlPath === '/api/ugc/prop') {
    try {
      const body = await readBodyJson(req);
      const propType = String(body.propType || '').trim();
      const u = clampUV(body.u);
      const v = clampUV(body.v);
      if (!ALLOWED_PROP_TYPES.has(propType)) return sendJson(res, 400, { ok: false, error: '不支持的物件类型' });
      if (u === null || v === null) return sendJson(res, 400, { ok: false, error: '请在大院地面内点选位置' });
      const data = readUgc();
      const editToken = crypto.randomBytes(16).toString('hex');
      const item = {
        id: 'uprop_' + Date.now() + '_' + crypto.randomBytes(3).toString('hex'),
        propType,
        author: String(body.author || '').trim().slice(0, 18) || '热心老街坊',
        note: String(body.note || '').trim().slice(0, 60),
        u,
        v,
        rot: Number.isFinite(Number(body.rot)) ? +Number(body.rot).toFixed(3) : 0,
        createdAt: formatNow(),
        hidden: false,
        editToken
      };
      data.props.unshift(item);
      writeUgc(data);
      return sendJson(res, 201, { ok: true, item: stripUgcPrivate(item), editToken });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  if (method === 'POST' && urlPath === '/api/ugc/roamer') {
    try {
      const body = await readBodyJson(req);
      const name = String(body.name || '').trim();
      const style = ALLOWED_ROAMER_STYLES.has(body.style) ? body.style : 'blue';
      if (name.length < 1 || name.length > 12) return sendJson(res, 400, { ok: false, error: '请给自己起个名字（1~12字）' });
      const data = readUgc();
      const editToken = crypto.randomBytes(16).toString('hex');
      const item = {
        id: 'roamer_' + Date.now() + '_' + crypto.randomBytes(3).toString('hex'),
        name,
        style,
        createdAt: formatNow(),
        hidden: false,
        editToken
      };
      data.roamers.unshift(item);
      if (data.roamers.length > 30) data.roamers = data.roamers.slice(0, 30);
      writeUgc(data);
      return sendJson(res, 201, { ok: true, item: stripUgcPrivate(item), editToken });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  const ugcHide = urlPath.match(/^\/api\/ugc\/(home|prop|roamer)\/([a-zA-Z0-9_-]+)\/hide$/);
  if (method === 'POST' && ugcHide) {
    if (!isValidAdmin(req)) return sendJson(res, 401, { ok: false, error: '仅管理员可屏蔽或恢复' });
    const listKey = ugcHide[1] === 'home' ? 'homes' : (ugcHide[1] === 'prop' ? 'props' : 'roamers');
    const data = readUgc();
    const target = data[listKey].find((x) => x.id === ugcHide[2]);
    if (!target) return sendJson(res, 404, { ok: false, error: '未找到记录' });
    const body = await readBodyJson(req).catch(() => ({}));
    target.hidden = typeof body.hidden === 'boolean' ? body.hidden : !target.hidden;
    writeUgc(data);
    return sendJson(res, 200, { ok: true, item: stripUgcPrivate(target) });
  }

  const ugcItemMatch = urlPath.match(/^\/api\/ugc\/(home|prop|roamer)\/([a-zA-Z0-9_-]+)$/);
  if (ugcItemMatch && (method === 'PUT' || method === 'DELETE')) {
    const kind = ugcItemMatch[1];
    const listKey = kind === 'home' ? 'homes' : (kind === 'prop' ? 'props' : 'roamers');
    const data = readUgc();
    const idx = data[listKey].findIndex((x) => x.id === ugcItemMatch[2]);
    if (idx < 0) return sendJson(res, 404, { ok: false, error: '未找到记录' });
    const target = data[listKey][idx];
    if (!isValidAdmin(req) && !isUgcOwner(target)) {
      return sendJson(res, 403, { ok: false, error: '仅本人创建设备或管理员可修改、删除该项' });
    }
    if (method === 'PUT') {
      const body = await readBodyJson(req);
      if (kind === 'home') {
        const name = String(body.name ?? target.name).trim();
        if (name.length < 1 || name.length > 20) return sendJson(res, 400, { ok: false, error: '称呼需 1~20 字' });
        target.name = name;
        target.address = String(body.address ?? target.address ?? '').trim().slice(0, 24);
        target.story = String(body.story ?? target.story ?? '').trim().slice(0, 300);
        if (body.avatar && ALLOWED_AVATARS.has(body.avatar)) target.avatar = body.avatar;
        const nu = body.u !== undefined ? clampUV(body.u) : null;
        const nv = body.v !== undefined ? clampUV(body.v) : null;
        if (nu !== null && nv !== null) { target.u = nu; target.v = nv; }
        if (body.y !== undefined && Number.isFinite(Number(body.y))) target.y = Math.max(0, Math.min(25, Number(body.y)));
        if (body.buildingName !== undefined) target.buildingName = String(body.buildingName || '').trim().slice(0, 40);
        target.updatedAt = formatNow();
      } else if (kind === 'prop') {
        if (body.propType && ALLOWED_PROP_TYPES.has(body.propType)) target.propType = body.propType;
        if (body.author !== undefined) target.author = String(body.author || '').trim().slice(0, 18) || '热心老街坊';
        if (body.note !== undefined) target.note = String(body.note || '').trim().slice(0, 60);
        if (body.rot !== undefined && Number.isFinite(Number(body.rot))) target.rot = +Number(body.rot).toFixed(3);
        const nu = body.u !== undefined ? clampUV(body.u) : null;
        const nv = body.v !== undefined ? clampUV(body.v) : null;
        if (nu !== null && nv !== null) { target.u = nu; target.v = nv; }
        target.updatedAt = formatNow();
      } else {
        const name = String(body.name ?? target.name).trim();
        if (name.length < 1 || name.length > 12) return sendJson(res, 400, { ok: false, error: '名字需 1~12 字' });
        target.name = name;
        if (body.style && ALLOWED_ROAMER_STYLES.has(body.style)) target.style = body.style;
        target.updatedAt = formatNow();
      }
      writeUgc(data);
      return sendJson(res, 200, { ok: true, item: stripUgcPrivate(target) });
    }
    data[listKey].splice(idx, 1);
    writeUgc(data);
    return sendJson(res, 200, { ok: true });
  }

  return sendJson(res, 404, { ok: false, error: 'API Not Found' });
}

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  if (urlPath.startsWith('/api/')) {
    handleApi(req, res, urlPath);
    return;
  }

  const lowerUrl = urlPath.toLowerCase();
  if (
    lowerUrl === '/data/guestbook.json' ||
    lowerUrl === '/data/ugc.json' ||
    lowerUrl === '/data/community_overrides.json' ||
    lowerUrl === '/smtp.local.json' ||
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
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`HHHT Machine Tool 2004 3D Community running at http://127.0.0.1:${PORT}`);
});
