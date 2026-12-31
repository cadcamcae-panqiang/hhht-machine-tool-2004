/**
 * Cloudflare Pages Functions —— 玩家共创数据云端 API (/api/ugc/*)
 * 支持：
 * - 玩家给自己家做标注（卡通头像 + 家庭/门牌称呼 + 回忆信息 + 坐标）
 * - 玩家在大院添置小物件（白杨树、绿草坪、复古垃圾桶、长椅、小花坛、石桌石凳、路灯、停放二八大杠）
 * - 管理员后台管理：屏蔽/恢复（hidden: true/false）与彻底删除（DELETE）
 *
 * 路由：
 *   GET    /api/ugc               读取全院可见的玩家标注与小物件（管理员可含已屏蔽项）
 *   POST   /api/ugc/home          玩家提交「我家标注」
 *   POST   /api/ugc/prop          玩家提交「大院小物件」
 *   POST   /api/ugc/home/:id/hide 管理员屏蔽/恢复家庭标注
 *   DELETE /api/ugc/home/:id      管理员彻底删除家庭标注
 *   POST   /api/ugc/prop/:id/hide 管理员屏蔽/恢复小物件
 *   DELETE /api/ugc/prop/:id      管理员彻底删除小物件
 */

const UGC_KV_KEY = 'community:ugc:v1';

const ALLOWED_PROP_TYPES = new Set([
  'ugc_poplar',    // 白杨树
  'ugc_lawn',      // 绿草坪
  'ugc_trashbin',  // 复古垃圾桶
  'ugc_bench',     // 院子长椅
  'ugc_flowerbed', // 红砖小花坛
  'ugc_stonetable',// 乘凉石桌石凳
  'ugc_lamp',      // 老式暖光路灯
  'ugc_bike'       // 停放二八大杠
]);

const ALLOWED_AVATARS = new Set([
  'boy', 'girl', 'worker', 'woman', 'grandpa',
  'grandma', 'cyclist', 'ball', 'youth', 'cat'
]);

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

async function loadUgc(kv) {
  const empty = { homes: [], props: [] };
  if (!kv) return empty;
  const raw = await kv.get(UGC_KV_KEY);
  if (!raw) return empty;
  try {
    const parsed = JSON.parse(raw);
    return {
      homes: Array.isArray(parsed.homes) ? parsed.homes : [],
      props: Array.isArray(parsed.props) ? parsed.props : []
    };
  } catch {
    return empty;
  }
}

async function saveUgc(kv, data) {
  if (!kv) throw new Error('云端尚未绑定 GUESTBOOK_KV 存储空间');
  await kv.put(UGC_KV_KEY, JSON.stringify(data));
}

function clampUV(v) {
  const n = Number(v);
  if (!Number.isFinite(n)) return null;
  if (n < 0.03 || n > 0.98) return null;
  return +n.toFixed(4);
}

export async function onRequest(context) {
  const { request, env, params } = context;
  const method = request.method.toUpperCase();
  const adminPassword = String((env && env.ADMIN_PASSWORD) || 'hhht2004');
  const kv = env && env.GUESTBOOK_KV ? env.GUESTBOOK_KV : null;

  const rawPath = params && params.path ? params.path : [];
  const segs = Array.isArray(rawPath) ? rawPath.filter(Boolean) : (rawPath ? [rawPath] : []);

  // 1) GET /api/ugc — 读取全院玩家标注与小物件
  if (method === 'GET' && segs.length === 0) {
    const isAdmin = await verifyAdminRequest(request, adminPassword);
    const data = await loadUgc(kv);
    return jsonResponse({
      ok: true,
      isAdmin,
      homes: isAdmin ? data.homes : data.homes.filter((h) => !h.hidden),
      props: isAdmin ? data.props : data.props.filter((p) => !p.hidden)
    }, 200);
  }

  // 2) POST /api/ugc/home — 玩家标注自己的家（卡通头像 + 称呼/门牌 + 回忆信息）
  if (method === 'POST' && segs.length === 1 && segs[0] === 'home') {
    try {
      const body = await request.json();
      const name = String(body.name || '').trim();
      const address = String(body.address || '').trim();
      const story = String(body.story || '').trim();
      const avatar = ALLOWED_AVATARS.has(body.avatar) ? body.avatar : 'boy';
      const u = clampUV(body.u);
      const v = clampUV(body.v);
      const buildingName = String(body.buildingName || '').trim().slice(0, 40);

      if (u === null || v === null) {
        return jsonResponse({ ok: false, error: '请在大院地图内点选位置' }, 400);
      }
      if (name.length < 1 || name.length > 20) {
        return jsonResponse({ ok: false, error: '请填写称呼或姓名（1~20字）' }, 400);
      }
      if (address.length > 24) {
        return jsonResponse({ ok: false, error: '门牌/排号最多 24 字' }, 400);
      }
      if (story.length > 300) {
        return jsonResponse({ ok: false, error: '家庭简介最多 300 字' }, 400);
      }

      const data = await loadUgc(kv);
      if (data.homes.length >= 600) {
        return jsonResponse({ ok: false, error: '大院家庭标注已满，请联系管理员整理' }, 400);
      }

      const rand = toBase64Url(crypto.getRandomValues(new Uint8Array(4)));
      const item = {
        id: `home_${Date.now()}_${rand}`,
        name,
        address,
        story,
        avatar,
        u,
        v,
        y: Math.max(0, Math.min(25, Number(body.y) || 4.5)),
        buildingName,
        createdAt: formatNowBeijing(),
        hidden: false
      };

      data.homes.unshift(item);
      await saveUgc(kv, data);
      return jsonResponse({ ok: true, item }, 201);
    } catch (err) {
      return jsonResponse({ ok: false, error: err.message || '标注保存失败' }, 400);
    }
  }

  // 3) POST /api/ugc/prop — 玩家在大院添置小物件（树木/草坪/垃圾桶/长椅等）
  if (method === 'POST' && segs.length === 1 && segs[0] === 'prop') {
    try {
      const body = await request.json();
      const propType = String(body.propType || '').trim();
      const author = String(body.author || '').trim().slice(0, 18);
      const note = String(body.note || '').trim().slice(0, 60);
      const u = clampUV(body.u);
      const v = clampUV(body.v);
      const rot = Number.isFinite(Number(body.rot)) ? +Number(body.rot).toFixed(3) : 0;

      if (!ALLOWED_PROP_TYPES.has(propType)) {
        return jsonResponse({ ok: false, error: '不支持的小物件类型' }, 400);
      }
      if (u === null || v === null) {
        return jsonResponse({ ok: false, error: '请在大院地面内点选放置位置' }, 400);
      }

      const data = await loadUgc(kv);
      if (data.props.length >= 400) {
        return jsonResponse({ ok: false, error: '大院小物件数量已达上限' }, 400);
      }

      const rand = toBase64Url(crypto.getRandomValues(new Uint8Array(4)));
      const item = {
        id: `uprop_${Date.now()}_${rand}`,
        propType,
        author: author || '热心老街坊',
        note,
        u,
        v,
        rot,
        createdAt: formatNowBeijing(),
        hidden: false
      };

      data.props.unshift(item);
      await saveUgc(kv, data);
      return jsonResponse({ ok: true, item }, 201);
    } catch (err) {
      return jsonResponse({ ok: false, error: err.message || '放置失败' }, 400);
    }
  }

  // 4) 管理员屏蔽/恢复 或 删除家庭标注与小物件
  if ((segs[0] === 'home' || segs[0] === 'prop') && segs.length >= 2) {
    if (!(await verifyAdminRequest(request, adminPassword))) {
      return jsonResponse({ ok: false, error: '仅管理员可执行屏蔽或删除操作' }, 401);
    }
    const listKey = segs[0] === 'home' ? 'homes' : 'props';
    const id = segs[1];
    const data = await loadUgc(kv);
    const list = data[listKey];
    const idx = list.findIndex((x) => x.id === id);
    if (idx < 0) return jsonResponse({ ok: false, error: '未找到对应记录' }, 404);

    if (method === 'POST' && segs.length === 3 && segs[2] === 'hide') {
      const body = await request.json().catch(() => ({}));
      list[idx].hidden = typeof body.hidden === 'boolean' ? body.hidden : !list[idx].hidden;
      await saveUgc(kv, data);
      return jsonResponse({ ok: true, item: list[idx] }, 200);
    }

    if (method === 'DELETE' && segs.length === 2) {
      list.splice(idx, 1);
      await saveUgc(kv, data);
      return jsonResponse({ ok: true }, 200);
    }
  }

  return jsonResponse({ ok: false, error: 'API Not Found' }, 404);
}
