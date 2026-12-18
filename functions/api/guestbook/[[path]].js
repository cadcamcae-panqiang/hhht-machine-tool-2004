/**
 * Cloudflare Pages Functions —— 老厂记忆留言板云端 API
 * 路由覆盖：
 *   GET    /api/guestbook
 *   POST   /api/guestbook
 *   POST   /api/guestbook/admin/login
 *   POST   /api/guestbook/admin/logout
 *   POST   /api/guestbook/admin/test-email
 *   POST   /api/guestbook/:id/reply
 *   DELETE /api/guestbook/:id
 *
 * Cloudflare Pages 后台配置：
 * - KV 命名空间绑定：变量名 GUESTBOOK_KV（用于永久保存留言与管理员回复）
 * - 环境变量（可选）：
 *     ADMIN_PASSWORD  管理员登录口令（默认 hhht2004）
 *     ADMIN_EMAIL     接收新留言通知的邮箱（默认 qiang.pan@cadcamcae.cn）
 *     ADMIN_NAME      管理员称呼（默认 潘强）
 *     RESEND_API_KEY  Resend 免费邮件 API Key（配置后每条新留言自动发邮件给潘强）
 *     RESEND_FROM     发件人地址（默认 呼和浩特机床附件厂3D记忆大院 <onboarding@resend.dev>）
 */

const KV_KEY = 'guestbook:messages:v1';
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

const INITIAL_WELCOME = [
  {
    id: 'gb_welcome_1',
    name: '老厂子弟 · 示例',
    contact: '仅管理员可见示例',
    content:
      '看到红砖平房小院、子弟小学的“团结紧张严肃活泼”校训，还有大礼堂门口的《少林寺》海报，一下子想起小时候在院子里踢球、买冰棍的日子！欢迎老街坊们补充更多当年记忆。',
    createdAt: '2026-12-18 18:00',
    adminReply:
      '感谢老街坊来大院串门！如果您家里还留着老照片、或者发现哪排房子/车间名称需要校对，欢迎在这里留下联系方式和线索，我们会逐一核实补充进 3D 社区里。',
    repliedAt: '2026-12-18 18:05'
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
  // 统一格式化为北京时间 YYYY-MM-DD HH:mm
  const now = new Date(Date.now() + 8 * 3600 * 1000);
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getUTCFullYear()}-${pad(now.getUTCMonth() + 1)}-${pad(now.getUTCDate())} ${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}`;
}

function getEnvConfig(env) {
  return {
    adminPassword: String((env && env.ADMIN_PASSWORD) || 'hhht2004'),
    adminEmail: String((env && env.ADMIN_EMAIL) || 'qiang.pan@cadcamcae.cn').trim(),
    adminName: String((env && env.ADMIN_NAME) || '潘强').trim(),
    resendApiKey: String((env && env.RESEND_API_KEY) || '').trim(),
    resendFrom: String((env && env.RESEND_FROM) || '呼和浩特机床附件厂3D大院 <onboarding@resend.dev>').trim(),
    kv: env && env.GUESTBOOK_KV ? env.GUESTBOOK_KV : null
  };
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
    repliedAt: msg.repliedAt || null,
    hasContact: Boolean(msg.contact)
  };
  if (isAdmin) {
    base.contact = msg.contact || '';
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
  if (!kv) throw new Error('云端尚未绑定 GUESTBOOK_KV 存储空间，请在 Cloudflare Pages 后台绑定 KV');
  await kv.put(KV_KEY, JSON.stringify(list));
}

async function sendResendEmail(cfg, { subject, text }) {
  if (!cfg.resendApiKey) {
    return {
      ok: false,
      skipped: true,
      reason: '尚未在 Cloudflare Pages 环境变量中配置 RESEND_API_KEY（配置后即可自动发邮件至 ' + cfg.adminEmail + '）'
    };
  }
  try {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${cfg.resendApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: cfg.resendFrom,
        to: [cfg.adminEmail],
        subject,
        text
      })
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      return { ok: false, skipped: false, reason: data.message || `发信接口返回 ${resp.status}` };
    }
    return { ok: true, to: cfg.adminEmail, id: data.id || '' };
  } catch (err) {
    return { ok: false, skipped: false, reason: err.message || '网络发信异常' };
  }
}

export async function onRequest(context) {
  const { request, env, params } = context;
  const method = request.method.toUpperCase();
  const cfg = getEnvConfig(env);

  // 解析 /api/guestbook 之后的子路径段
  const rawPath = params && params.path ? params.path : [];
  const segs = Array.isArray(rawPath) ? rawPath.filter(Boolean) : (rawPath ? [rawPath] : []);

  // 1) GET /api/guestbook
  if (method === 'GET' && segs.length === 0) {
    const isAdmin = await verifyAdminRequest(request, cfg.adminPassword);
    const list = await loadMessages(cfg.kv);
    const payload = {
      ok: true,
      isAdmin,
      adminContact: {
        name: cfg.adminName,
        email: cfg.adminEmail
      },
      messages: list.map((m) => sanitizeMessage(m, isAdmin))
    };
    if (isAdmin) {
      payload.mailStatus = {
        enabled: Boolean(cfg.resendApiKey),
        kvBound: Boolean(cfg.kv),
        toEmail: cfg.adminEmail
      };
    }
    return jsonResponse(payload, 200);
  }

  // 2) POST /api/guestbook（游客提交留言）
  if (method === 'POST' && segs.length === 0) {
    try {
      const body = await request.json();
      const name = String(body.name || '').trim();
      const contact = String(body.contact || '').trim();
      const content = String(body.content || '').trim();

      if (name.length < 1 || name.length > 30) {
        return jsonResponse({ ok: false, error: '请填写姓名（1~30字）' }, 400);
      }
      if (contact.length < 3 || contact.length > 60) {
        return jsonResponse({ ok: false, error: '请填写有效的联系方式（手机号/微信号/邮箱，3~60字）' }, 400);
      }
      if (content.length < 2 || content.length > 800) {
        return jsonResponse({ ok: false, error: '请填写留言内容（2~800字）' }, 400);
      }

      const rand = toBase64Url(crypto.getRandomValues(new Uint8Array(4)));
      const item = {
        id: `gb_${Date.now()}_${rand}`,
        name,
        contact,
        content,
        createdAt: formatNowBeijing(),
        adminReply: '',
        repliedAt: null
      };

      const list = await loadMessages(cfg.kv);
      list.unshift(item);
      await saveMessages(cfg.kv, list);

      // 异步发送邮件通知给潘强
      if (cfg.resendApiKey) {
        const emailJob = sendResendEmail(cfg, {
          subject: `【老厂3D大院新留言】${item.name} 发来一条留言`,
          text: [
            `${cfg.adminName} 您好：`,
            '',
            '「呼和浩特机床附件厂 · 记忆微缩 3D 社区」收到一条新留言：',
            '',
            `• 留言姓名：${item.name}`,
            `• 联系方式：${item.contact}`,
            `• 提交时间：${item.createdAt}`,
            `• 留言内容：`,
            item.content,
            '',
            '请打开 3D 社区右上角「💬 记忆留言板」→「🔑 管理员登录」进行官方回复。'
          ].join('\n')
        });
        if (typeof context.waitUntil === 'function') {
          context.waitUntil(emailJob);
        }
      }

      const isAdmin = await verifyAdminRequest(request, cfg.adminPassword);
      return jsonResponse(
        {
          ok: true,
          emailQueued: Boolean(cfg.resendApiKey),
          message: sanitizeMessage(item, isAdmin)
        },
        201
      );
    } catch (err) {
      return jsonResponse({ ok: false, error: err.message || '提交失败' }, 400);
    }
  }

  // 3) POST /api/guestbook/admin/login
  if (method === 'POST' && segs.length === 2 && segs[0] === 'admin' && segs[1] === 'login') {
    try {
      const body = await request.json();
      const pwd = String(body.password || '');
      if (pwd !== cfg.adminPassword) {
        return jsonResponse({ ok: false, error: '管理员口令错误' }, 401);
      }
      const token = await createAdminToken(cfg.adminPassword);
      return jsonResponse({ ok: true, token }, 200);
    } catch {
      return jsonResponse({ ok: false, error: '登录请求无效' }, 400);
    }
  }

  // 4) POST /api/guestbook/admin/logout
  if (method === 'POST' && segs.length === 2 && segs[0] === 'admin' && segs[1] === 'logout') {
    return jsonResponse({ ok: true }, 200);
  }

  // 5) POST /api/guestbook/admin/test-email
  if (method === 'POST' && segs.length === 2 && segs[0] === 'admin' && segs[1] === 'test-email') {
    const isAdmin = await verifyAdminRequest(request, cfg.adminPassword);
    if (!isAdmin) {
      return jsonResponse({ ok: false, error: '仅管理员可测试邮件发送' }, 401);
    }
    const res = await sendResendEmail(cfg, {
      subject: '【测试邮件】呼和浩特机床附件厂 3D 记忆大院留言板已连通',
      text: `${cfg.adminName} 您好：\n\n这是一封来自 Cloudflare Pages 云端留言板的自动测试邮件。今后有老街坊留言时，系统都会自动发到您的邮箱。`
    });
    if (res.ok) return jsonResponse({ ok: true, to: res.to }, 200);
    return jsonResponse({ ok: false, skipped: Boolean(res.skipped), error: res.reason }, 400);
  }

  // 6) POST /api/guestbook/:id/reply（仅管理员可回复）
  if (method === 'POST' && segs.length === 2 && segs[1] === 'reply') {
    const isAdmin = await verifyAdminRequest(request, cfg.adminPassword);
    if (!isAdmin) {
      return jsonResponse({ ok: false, error: '仅管理员可回复留言，请先登录管理员账号' }, 401);
    }
    try {
      const id = segs[0];
      const body = await request.json();
      const reply = String(body.reply || '').trim();
      if (reply.length < 1 || reply.length > 800) {
        return jsonResponse({ ok: false, error: '回复内容需为 1~800 字' }, 400);
      }
      const list = await loadMessages(cfg.kv);
      const target = list.find((m) => m.id === id);
      if (!target) return jsonResponse({ ok: false, error: '未找到对应留言' }, 404);
      target.adminReply = reply;
      target.repliedAt = formatNowBeijing();
      await saveMessages(cfg.kv, list);
      return jsonResponse({ ok: true, message: sanitizeMessage(target, true) }, 200);
    } catch (err) {
      return jsonResponse({ ok: false, error: err.message || '回复失败' }, 400);
    }
  }

  // 7) DELETE /api/guestbook/:id（仅管理员可删除）
  if (method === 'DELETE' && segs.length === 1) {
    const isAdmin = await verifyAdminRequest(request, cfg.adminPassword);
    if (!isAdmin) {
      return jsonResponse({ ok: false, error: '仅管理员可删除留言' }, 401);
    }
    const id = segs[0];
    const list = await loadMessages(cfg.kv);
    const idx = list.findIndex((m) => m.id === id);
    if (idx < 0) return jsonResponse({ ok: false, error: '未找到对应留言' }, 404);
    list.splice(idx, 1);
    await saveMessages(cfg.kv, list);
    return jsonResponse({ ok: true }, 200);
  }

  return jsonResponse({ ok: false, error: 'API Not Found' }, 404);
}
