/**
 * Cloudflare Pages Functions —— 极简记忆留言板云端 API
 * - 游客只需填「姓名 + 留言内容」即可提交（去掉联系方式与发邮件）
 * - 游客之间不可互评，仅管理员可官方回复
 * - 管理员支持：回复 / 修改回复 / 屏蔽(隐藏但保留) / 取消屏蔽 / 彻底删除
 */

const KV_KEY = 'guestbook:messages:v1';
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

const INITIAL_WELCOME = [
  {
    id: 'gb_welcome_1',
    name: '老厂子弟 · 示例',
    content:
      '看到红砖平房小院、子弟小学的“团结紧张严肃活泼”校训，还有大礼堂门口的《少林寺》海报，一下子想起小时候在院子里踢球、买冰棍的日子！欢迎老街坊们来标注自己的家、种棵白杨树。',
    createdAt: '2026-12-18 18:00',
    adminReply:
      '欢迎老街坊回家看看！点左上角「🏡 标注我家 / 添物件」就能给自己当年住过的房子挂上卡通头像门牌，或者在院子里摆张石桌、种棵树。',
    repliedAt: '2026-12-18 18:05',
    hidden: false
  }
];

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

function formatNowBeijing() {
  const now = new Date(Date.now() + 8 * 3600 * 1000);
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getUTCFullYear()}-${pad(now.getUTCMonth() + 1)}-${pad(now.getUTCDate())} ${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}`;
}

function toBase64Url(bytes) {
  let bin = '';
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i++) bin += String.fromCharCode(arr[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(str) {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const bin = atob(padded);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function signHmac(secret, text) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(`hhht-gb-v1:${secret}`),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(text));
  return toBase64Url(new Uint8Array(sig));
}

async function createAdminToken(secret) {
  const payloadObj = { role: 'admin', exp: Date.now() + SESSION_TTL_MS };
  const payloadStr = toBase64Url(new TextEncoder().encode(JSON.stringify(payloadObj)));
  const sig = await signHmac(secret, payloadStr);
  return `${payloadStr}.${sig}`;
}

async function verifyAdminRequest(request, secret) {
  const auth = request.headers.get('Authorization') || '';
  if (!auth.startsWith('Bearer ')) return false;
  const token = auth.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payloadStr, sig] = parts;
  const expected = await signHmac(secret, payloadStr);
  if (sig !== expected) return false;
  try {
    const payload = JSON.parse(new TextDecoder().decode(fromBase64Url(payloadStr)));
    return payload && payload.role === 'admin' && typeof payload.exp === 'number' && Date.now() < payload.exp;
  } catch {
    return false;
  }
}

function sanitizeMessage(msg, isAdmin) {
  const base = {
    id: msg.id,
    name: msg.name,
    content: msg.content,
    createdAt: msg.createdAt,
    adminReply: msg.adminReply || '',
    repliedAt: msg.repliedAt || null
  };
  if (isAdmin) {
    base.hidden = Boolean(msg.hidden);
  }
  return base;
}

async function loadMessages(kv) {
  if (!kv) return [...INITIAL_WELCOME];
  const raw = await kv.get(KV_KEY);
  if (!raw) {
    await kv.put(KV_KEY, JSON.stringify(INITIAL_WELCOME));
    return [...INITIAL_WELCOME];
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...INITIAL_WELCOME];
  } catch {
    return [...INITIAL_WELCOME];
  }
}

async function saveMessages(kv, list) {
  if (!kv) throw new Error('云端尚未绑定 GUESTBOOK_KV 存储空间');
  await kv.put(KV_KEY, JSON.stringify(list));
}

export async function onRequest(context) {
  const { request, env, params } = context;
  const method = request.method.toUpperCase();
  const adminPassword = String((env && env.ADMIN_PASSWORD) || 'hhht2004');
  const kv = env && env.GUESTBOOK_KV ? env.GUESTBOOK_KV : null;

  const rawPath = params && params.path ? params.path : [];
  const segs = Array.isArray(rawPath) ? rawPath.filter(Boolean) : (rawPath ? [rawPath] : []);

  // 1) GET /api/guestbook（游客仅看到未被屏蔽的留言；管理员可看到全部含已屏蔽标记）
  if (method === 'GET' && segs.length === 0) {
    const isAdmin = await verifyAdminRequest(request, adminPassword);
    const list = await loadMessages(kv);
    const visibleList = isAdmin ? list : list.filter((m) => !m.hidden);
    return jsonResponse({
      ok: true,
      isAdmin,
      messages: visibleList.map((m) => sanitizeMessage(m, isAdmin))
    }, 200);
  }

  // 2) POST /api/guestbook（极简提交：只需姓名 + 几句话）
  if (method === 'POST' && segs.length === 0) {
    try {
      const body = await request.json();
      const name = String(body.name || '').trim();
      const content = String(body.content || '').trim();

      if (name.length < 1 || name.length > 24) {
        return jsonResponse({ ok: false, error: '请填写您的称呼（1~24字）' }, 400);
      }
      if (content.length < 2 || content.length > 500) {
        return jsonResponse({ ok: false, error: '请写几句留言（2~500字）' }, 400);
      }

      const rand = toBase64Url(crypto.getRandomValues(new Uint8Array(4)));
      const item = {
        id: `gb_${Date.now()}_${rand}`,
        name,
        content,
        createdAt: formatNowBeijing(),
        adminReply: '',
        repliedAt: null,
        hidden: false
      };

      const list = await loadMessages(kv);
      list.unshift(item);
      await saveMessages(kv, list);

      const isAdmin = await verifyAdminRequest(request, adminPassword);
      return jsonResponse({ ok: true, message: sanitizeMessage(item, isAdmin) }, 201);
    } catch (err) {
      return jsonResponse({ ok: false, error: err.message || '提交失败' }, 400);
    }
  }

  // 3) POST /api/guestbook/admin/login
  if (method === 'POST' && segs.length === 2 && segs[0] === 'admin' && segs[1] === 'login') {
    try {
      const body = await request.json();
      if (String(body.password || '') !== adminPassword) {
        return jsonResponse({ ok: false, error: '管理员口令错误' }, 401);
      }
      const token = await createAdminToken(adminPassword);
      return jsonResponse({ ok: true, token }, 200);
    } catch {
      return jsonResponse({ ok: false, error: '登录请求无效' }, 400);
    }
  }

  // 4) POST /api/guestbook/admin/logout
  if (method === 'POST' && segs.length === 2 && segs[0] === 'admin' && segs[1] === 'logout') {
    return jsonResponse({ ok: true }, 200);
  }

  // 5) POST /api/guestbook/:id/reply（仅管理员回答）
  if (method === 'POST' && segs.length === 2 && segs[1] === 'reply') {
    if (!(await verifyAdminRequest(request, adminPassword))) {
      return jsonResponse({ ok: false, error: '仅管理员可回复留言' }, 401);
    }
    try {
      const body = await request.json();
      const reply = String(body.reply || '').trim();
      if (reply.length < 1 || reply.length > 500) {
        return jsonResponse({ ok: false, error: '回复内容需为 1~500 字' }, 400);
      }
      const list = await loadMessages(kv);
      const target = list.find((m) => m.id === segs[0]);
      if (!target) return jsonResponse({ ok: false, error: '未找到对应留言' }, 404);
      target.adminReply = reply;
      target.repliedAt = formatNowBeijing();
      await saveMessages(kv, list);
      return jsonResponse({ ok: true, message: sanitizeMessage(target, true) }, 200);
    } catch (err) {
      return jsonResponse({ ok: false, error: err.message || '回复失败' }, 400);
    }
  }

  // 6) POST /api/guestbook/:id/hide（仅管理员屏蔽/恢复留言）
  if (method === 'POST' && segs.length === 2 && segs[1] === 'hide') {
    if (!(await verifyAdminRequest(request, adminPassword))) {
      return jsonResponse({ ok: false, error: '仅管理员可屏蔽或恢复留言' }, 401);
    }
    try {
      const body = await request.json().catch(() => ({}));
      const list = await loadMessages(kv);
      const target = list.find((m) => m.id === segs[0]);
      if (!target) return jsonResponse({ ok: false, error: '未找到对应留言' }, 404);
      target.hidden = typeof body.hidden === 'boolean' ? body.hidden : !target.hidden;
      await saveMessages(kv, list);
      return jsonResponse({ ok: true, message: sanitizeMessage(target, true) }, 200);
    } catch (err) {
      return jsonResponse({ ok: false, error: err.message || '操作失败' }, 400);
    }
  }

  // 7) DELETE /api/guestbook/:id（仅管理员彻底删除）
  if (method === 'DELETE' && segs.length === 1) {
    if (!(await verifyAdminRequest(request, adminPassword))) {
      return jsonResponse({ ok: false, error: '仅管理员可删除留言' }, 401);
    }
    const list = await loadMessages(kv);
    const idx = list.findIndex((m) => m.id === segs[0]);
    if (idx < 0) return jsonResponse({ ok: false, error: '未找到对应留言' }, 404);
    list.splice(idx, 1);
    await saveMessages(kv, list);
    return jsonResponse({ ok: true }, 200);
  }

  return jsonResponse({ ok: false, error: 'API Not Found' }, 404);
}
