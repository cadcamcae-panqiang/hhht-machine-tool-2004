/**
 * Cloudflare Pages Functions —— 3D 大院建筑名称/故事云端同步 API (/api/community)
 *
 * 复用与留言板相同的 GUESTBOOK_KV 命名空间与 ADMIN_PASSWORD 管理员鉴权：
 * - GET    /api/community  读取全院云端增量修改补丁（所有人可见）
 * - PUT    /api/community  管理员将 3D 图中修改的建筑名称、招牌、位置与故事发布到全院（需管理员 Token）
 * - DELETE /api/community  管理员清空云端覆写、恢复默认初始数据（需管理员 Token）
 */

const OVERRIDES_KEY = 'community:overrides:v1';

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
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

function formatNowBeijing() {
  const now = new Date(Date.now() + 8 * 3600 * 1000);
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getUTCFullYear()}-${pad(now.getUTCMonth() + 1)}-${pad(now.getUTCDate())} ${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}`;
}

function emptyOverrides() {
  return {
    version: 1,
    updatedAt: null,
    buildings: {},    // id -> 完整建筑对象（修改或新增）
    deletedIds: []    // 被管理员拆除的建筑 ID 列表
  };
}

async function loadOverrides(kv) {
  if (!kv) return emptyOverrides();
  const raw = await kv.get(OVERRIDES_KEY);
  if (!raw) return emptyOverrides();
  try {
    const parsed = JSON.parse(raw);
    return {
      version: 1,
      updatedAt: parsed.updatedAt || null,
      buildings: parsed.buildings && typeof parsed.buildings === 'object' ? parsed.buildings : {},
      deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds : []
    };
  } catch {
    return emptyOverrides();
  }
}

export async function onRequest(context) {
  const { request, env } = context;
  const method = request.method.toUpperCase();
  const adminPassword = String((env && env.ADMIN_PASSWORD) || 'hhht2004');
  const kv = env && env.GUESTBOOK_KV ? env.GUESTBOOK_KV : null;

  // 1) GET /api/community — 所有访客与 AI 都可随时拉取最新的云端建筑名称与故事修改
  if (method === 'GET') {
    const overrides = await loadOverrides(kv);
    return jsonResponse({ ok: true, overrides }, 200);
  }

  // 2) PUT /api/community — 仅管理员可将 3D 图中的建筑改名、招牌与故事同步到全院线上
  if (method === 'PUT') {
    const isAdmin = await verifyAdminRequest(request, adminPassword);
    if (!isAdmin) {
      return jsonResponse({ ok: false, error: '需要管理员登录后才能同步修改到全院线上（口令与留言板一致）' }, 401);
    }
    if (!kv) {
      return jsonResponse({ ok: false, error: '云端未绑定 GUESTBOOK_KV 存储空间' }, 500);
    }
    try {
      const body = await request.json();
      const incoming = body && body.overrides ? body.overrides : body;
      if (!incoming || typeof incoming !== 'object') {
        return jsonResponse({ ok: false, error: '无效的同步数据' }, 400);
      }

      const next = {
        version: 1,
        updatedAt: formatNowBeijing(),
        buildings: incoming.buildings && typeof incoming.buildings === 'object' ? incoming.buildings : {},
        deletedIds: Array.isArray(incoming.deletedIds) ? incoming.deletedIds.slice(0, 500) : []
      };

      const serialized = JSON.stringify(next);
      if (serialized.length > 2 * 1024 * 1024) {
        return jsonResponse({ ok: false, error: '同步数据超过 2MB 上限，请减少单次上传的大图体积' }, 413);
      }

      await kv.put(OVERRIDES_KEY, serialized);
      return jsonResponse({
        ok: true,
        updatedAt: next.updatedAt,
        changedCount: Object.keys(next.buildings).length,
        deletedCount: next.deletedIds.length
      }, 200);
    } catch (err) {
      return jsonResponse({ ok: false, error: err.message || '云端保存失败' }, 400);
    }
  }

  // 3) DELETE /api/community — 管理员重置云端覆写，恢复默认数据
  if (method === 'DELETE') {
    const isAdmin = await verifyAdminRequest(request, adminPassword);
    if (!isAdmin) {
      return jsonResponse({ ok: false, error: '仅管理员可重置云端大院数据' }, 401);
    }
    if (kv) {
      await kv.delete(OVERRIDES_KEY);
    }
    return jsonResponse({ ok: true }, 200);
  }

  return jsonResponse({ ok: false, error: 'Method Not Allowed' }, 405);
}
