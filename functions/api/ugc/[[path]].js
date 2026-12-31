/**
 * Cloudflare Pages Functions —— 玩家共创数据云端 API (/api/ugc/*)
 * 权限体系：
 * - 创建（POST）：返回一次专属 editToken（前端保存在创建者本机 localStorage，GET 接口严禁回显）；
 * - 自己修改（PUT）/ 自己删除（DELETE）：校验请求头 X-Owner-Token === item.editToken（或管理员 Bearer Token）；
 * - 屏蔽/恢复（POST .../hide）：仅管理员 Bearer Token 可操作。
 *
 * 路由：
 *   GET    /api/ugc                读取全院可见的玩家标注与小物件（脱敏隐藏 editToken）
 *   POST   /api/ugc/home           玩家创建「我家标注」，返回 { ok, item, editToken }
 *   PUT    /api/ugc/home/:id       创建者本人或管理员修改「我家标注」
 *   DELETE /api/ugc/home/:id       创建者本人或管理员删除「我家标注」
 *   POST   /api/ugc/home/:id/hide  管理员屏蔽/恢复
 *   POST   /api/ugc/prop           玩家添置「大院小物件」，返回 { ok, item, editToken }
 *   PUT    /api/ugc/prop/:id       创建者本人或管理员修改「大院小物件」
 *   DELETE /api/ugc/prop/:id       创建者本人或管理员删除「大院小物件」
 *   POST   /api/ugc/prop/:id/hide  管理员屏蔽/恢复
 */

const UGC_KV_KEY = 'community:ugc:v1';

const ALLOWED_PROP_TYPES = new Set([
  'ugc_poplar', 'ugc_lawn', 'ugc_trashbin', 'ugc_bench',
  'ugc_flowerbed', 'ugc_stonetable', 'ugc_lamp', 'ugc_bike'
]);

const ALLOWED_AVATARS = new Set([
  'boy', 'girl', 'worker', 'woman', 'grandpa',
  'grandma', 'cyclist', 'ball', 'youth', 'cat'
]);

const ALLOWED_ROAMER_STYLES = new Set([
  'blue', 'red', 'orange', 'purple', 'khaki', 'green'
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

function stripPrivateFields(item) {
  if (!item || typeof item !== 'object') return item;
  const { editToken, ...pub } = item;
  return pub;
}

function isOwnerMatch(request, item) {
  if (!item || !item.editToken) return false;
  const supplied = (request.headers.get('X-Owner-Token') || '').trim();
  return Boolean(supplied && supplied === item.editToken);
}

async function loadUgc(kv) {
  const empty = { homes: [], props: [], roamers: [] };
  if (!kv) return empty;
  const raw = await kv.get(UGC_KV_KEY);
  if (!raw) return empty;
  try {
    const parsed = JSON.parse(raw);
    return {
      homes: Array.isArray(parsed.homes) ? parsed.homes : [],
      props: Array.isArray(parsed.props) ? parsed.props : [],
      roamers: Array.isArray(parsed.roamers) ? parsed.roamers : []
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
  if (!Number.isFinite(n) || n < 0.03 || n > 0.98) return null;
  return +n.toFixed(4);
}

export async function onRequest(context) {
  const { request, env, params } = context;
  const method = request.method.toUpperCase();
  const adminPassword = String((env && env.ADMIN_PASSWORD) || 'hhht2004');
  const kv = env && env.GUESTBOOK_KV ? env.GUESTBOOK_KV : null;

  const rawPath = params && params.path ? params.path : [];
  const segs = Array.isArray(rawPath) ? rawPath.filter(Boolean) : (rawPath ? [rawPath] : []);

  // 1) GET /api/ugc — 永远剥离 editToken，不泄露给他人
  if (method === 'GET' && segs.length === 0) {
    const isAdmin = await verifyAdminRequest(request, adminPassword);
    const data = await loadUgc(kv);
    const homes = (isAdmin ? data.homes : data.homes.filter((h) => !h.hidden)).map(stripPrivateFields);
    const props = (isAdmin ? data.props : data.props.filter((p) => !p.hidden)).map(stripPrivateFields);
    const roamers = (isAdmin ? data.roamers : data.roamers.filter((r) => !r.hidden)).map(stripPrivateFields);
    return jsonResponse({ ok: true, isAdmin, homes, props, roamers }, 200);
  }

  // 2) POST /api/ugc/home — 玩家创建「我家标注」，签发专属 editToken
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

      if (u === null || v === null) return jsonResponse({ ok: false, error: '请在大院地图内点选位置' }, 400);
      if (name.length < 1 || name.length > 20) return jsonResponse({ ok: false, error: '请填写称呼或姓名（1~20字）' }, 400);
      if (address.length > 24) return jsonResponse({ ok: false, error: '门牌/排号最多 24 字' }, 400);
      if (story.length > 300) return jsonResponse({ ok: false, error: '家庭简介最多 300 字' }, 400);

      const data = await loadUgc(kv);
      if (data.homes.length >= 600) return jsonResponse({ ok: false, error: '大院家庭标注已满，请联系管理员整理' }, 400);

      const rand = toBase64Url(crypto.getRandomValues(new Uint8Array(4)));
      const editToken = toBase64Url(crypto.getRandomValues(new Uint8Array(16)));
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
        hidden: false,
        editToken
      };

      data.homes.unshift(item);
      await saveUgc(kv, data);
      return jsonResponse({ ok: true, item: stripPrivateFields(item), editToken }, 201);
    } catch (err) {
      return jsonResponse({ ok: false, error: err.message || '标注保存失败' }, 400);
    }
  }

  // 3) POST /api/ugc/prop — 玩家添置小物件，签发专属 editToken
  if (method === 'POST' && segs.length === 1 && segs[0] === 'prop') {
    try {
      const body = await request.json();
      const propType = String(body.propType || '').trim();
      const author = String(body.author || '').trim().slice(0, 18);
      const note = String(body.note || '').trim().slice(0, 60);
      const u = clampUV(body.u);
      const v = clampUV(body.v);
      const rot = Number.isFinite(Number(body.rot)) ? +Number(body.rot).toFixed(3) : 0;

      if (!ALLOWED_PROP_TYPES.has(propType)) return jsonResponse({ ok: false, error: '不支持的小物件类型' }, 400);
      if (u === null || v === null) return jsonResponse({ ok: false, error: '请在大院地面内点选放置位置' }, 400);

      const data = await loadUgc(kv);
      if (data.props.length >= 400) return jsonResponse({ ok: false, error: '大院小物件数量已达上限' }, 400);

      const rand = toBase64Url(crypto.getRandomValues(new Uint8Array(4)));
      const editToken = toBase64Url(crypto.getRandomValues(new Uint8Array(16)));
      const item = {
        id: `uprop_${Date.now()}_${rand}`,
        propType,
        author: author || '热心老街坊',
        note,
        u,
        v,
        rot,
        createdAt: formatNowBeijing(),
        hidden: false,
        editToken
      };

      data.props.unshift(item);
      await saveUgc(kv, data);
      return jsonResponse({ ok: true, item: stripPrivateFields(item), editToken }, 201);
    } catch (err) {
      return jsonResponse({ ok: false, error: err.message || '放置失败' }, 400);
    }
  }

  // 3.5) POST /api/ugc/roamer — 老街坊起名报到，派自己的溜达小人进大院，签发专属 editToken
  if (method === 'POST' && segs.length === 1 && segs[0] === 'roamer') {
    try {
      const body = await request.json();
      const name = String(body.name || '').trim();
      const style = ALLOWED_ROAMER_STYLES.has(body.style) ? body.style : 'blue';
      if (name.length < 1 || name.length > 12) {
        return jsonResponse({ ok: false, error: '请给自己起个名字（1~12字）' }, 400);
      }
      const data = await loadUgc(kv);
      const rand = toBase64Url(crypto.getRandomValues(new Uint8Array(4)));
      const editToken = toBase64Url(crypto.getRandomValues(new Uint8Array(16)));
      const item = {
        id: `roamer_${Date.now()}_${rand}`,
        name,
        style,
        createdAt: formatNowBeijing(),
        hidden: false,
        editToken
      };
      data.roamers.unshift(item);
      // 保持大院清爽流畅，最多保留最近 30 位溜达老街坊
      if (data.roamers.length > 30) data.roamers = data.roamers.slice(0, 30);
      await saveUgc(kv, data);
      return jsonResponse({ ok: true, item: stripPrivateFields(item), editToken }, 201);
    } catch (err) {
      return jsonResponse({ ok: false, error: err.message || '创建溜达小人失败' }, 400);
    }
  }

  // 4) 单条记录操作：屏蔽/恢复（仅管理员）、修改/删除（创建者本人或管理员）
  if ((segs[0] === 'home' || segs[0] === 'prop' || segs[0] === 'roamer') && segs.length >= 2) {
    const kind = segs[0];
    const listKey = kind === 'home' ? 'homes' : (kind === 'prop' ? 'props' : 'roamers');
    const id = segs[1];
    const isAdmin = await verifyAdminRequest(request, adminPassword);

    // 4a) 管理员屏蔽 / 恢复
    if (method === 'POST' && segs.length === 3 && segs[2] === 'hide') {
      if (!isAdmin) return jsonResponse({ ok: false, error: '仅管理员可屏蔽或恢复' }, 401);
      const data = await loadUgc(kv);
      const target = data[listKey].find((x) => x.id === id);
      if (!target) return jsonResponse({ ok: false, error: '未找到对应记录' }, 404);
      const body = await request.json().catch(() => ({}));
      target.hidden = typeof body.hidden === 'boolean' ? body.hidden : !target.hidden;
      await saveUgc(kv, data);
      return jsonResponse({ ok: true, item: stripPrivateFields(target) }, 200);
    }

    const data = await loadUgc(kv);
    const idx = data[listKey].findIndex((x) => x.id === id);
    if (idx < 0) return jsonResponse({ ok: false, error: '未找到对应记录' }, 404);
    const target = data[listKey][idx];

    const canEdit = isAdmin || isOwnerMatch(request, target);
    if (!canEdit) {
      return jsonResponse({ ok: false, error: '仅本人创建设备或管理员可修改、删除该项' }, 403);
    }

    // 4b) 修改（PUT）
    if (method === 'PUT' && segs.length === 2) {
      try {
        const body = await request.json();
        if (kind === 'home') {
          const name = String(body.name ?? target.name).trim();
          const address = String(body.address ?? target.address ?? '').trim();
          const story = String(body.story ?? target.story ?? '').trim();
          if (name.length < 1 || name.length > 20) return jsonResponse({ ok: false, error: '称呼需为 1~20 字' }, 400);
          if (address.length > 24) return jsonResponse({ ok: false, error: '门牌最多 24 字' }, 400);
          if (story.length > 300) return jsonResponse({ ok: false, error: '简介最多 300 字' }, 400);

          target.name = name;
          target.address = address;
          target.story = story;
          if (body.avatar && ALLOWED_AVATARS.has(body.avatar)) target.avatar = body.avatar;
          const nu = body.u !== undefined ? clampUV(body.u) : null;
          const nv = body.v !== undefined ? clampUV(body.v) : null;
          if (nu !== null && nv !== null) {
            target.u = nu;
            target.v = nv;
          }
          if (body.y !== undefined && Number.isFinite(Number(body.y))) {
            target.y = Math.max(0, Math.min(25, Number(body.y)));
          }
          if (body.buildingName !== undefined) {
            target.buildingName = String(body.buildingName || '').trim().slice(0, 40);
          }
          target.updatedAt = formatNowBeijing();
        } else if (kind === 'prop') {
          if (body.propType && ALLOWED_PROP_TYPES.has(body.propType)) target.propType = body.propType;
          if (body.author !== undefined) target.author = String(body.author || '').trim().slice(0, 18) || '热心老街坊';
          if (body.note !== undefined) target.note = String(body.note || '').trim().slice(0, 60);
          if (body.rot !== undefined && Number.isFinite(Number(body.rot))) target.rot = +Number(body.rot).toFixed(3);
          const nu = body.u !== undefined ? clampUV(body.u) : null;
          const nv = body.v !== undefined ? clampUV(body.v) : null;
          if (nu !== null && nv !== null) {
            target.u = nu;
            target.v = nv;
          }
          target.updatedAt = formatNowBeijing();
        } else {
          const name = String(body.name ?? target.name).trim();
          if (name.length < 1 || name.length > 12) return jsonResponse({ ok: false, error: '名字需为 1~12 字' }, 400);
          target.name = name;
          if (body.style && ALLOWED_ROAMER_STYLES.has(body.style)) target.style = body.style;
          target.updatedAt = formatNowBeijing();
        }
        await saveUgc(kv, data);
        return jsonResponse({ ok: true, item: stripPrivateFields(target) }, 200);
      } catch (err) {
        return jsonResponse({ ok: false, error: err.message || '修改失败' }, 400);
      }
    }

    // 4c) 删除（DELETE）
    if (method === 'DELETE' && segs.length === 2) {
      data[listKey].splice(idx, 1);
      await saveUgc(kv, data);
      return jsonResponse({ ok: true }, 200);
    }
  }

  return jsonResponse({ ok: false, error: 'API Not Found' }, 404);
}
