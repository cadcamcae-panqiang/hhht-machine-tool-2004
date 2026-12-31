/**
 * 玩家共创模块（🏡 标注我家含卡通头像 + 🌱 添置大院小物件 + 本人自助修改/删除）
 * - 创建时云端返回专属 editToken 存在本机 localStorage（对外永不暴露）；
 * - 创建者本人可随时在 3D 详情卡或「📌 我添加的内容」列表中修改（改头像/名字/故事/角度/挪位置）或删除；
 * - 管理员在后台依然拥有全局屏蔽、恢复与删除权。
 */

const MY_TOKENS_KEY = 'hhht_my_ugc_tokens_v1';

export const AVATAR_OPTIONS = [
  { key: 'boy',     emoji: '👦', label: '红领巾少年', bg: '#fce8c8' },
  { key: 'girl',    emoji: '👧', label: '麻花辫姑娘', bg: '#fde2e4' },
  { key: 'worker',  emoji: '👷', label: '老厂师傅',   bg: '#dcecf7' },
  { key: 'woman',   emoji: '👩', label: '大院大姐',   bg: '#f8e1f0' },
  { key: 'grandpa', emoji: '👴', label: '退休爷爷',   bg: '#e6eadf' },
  { key: 'grandma', emoji: '👵', label: '慈祥奶奶',   bg: '#f3e5d8' },
  { key: 'cyclist', emoji: '🚲', label: '二八青年',   bg: '#ddf1ea' },
  { key: 'ball',    emoji: '🏀', label: '球场少年',   bg: '#ffebd6' },
  { key: 'youth',   emoji: '🎸', label: '文艺青年',   bg: '#e8e2f8' },
  { key: 'cat',     emoji: '🐱', label: '院里大橘',   bg: '#fff0cc' }
];

export const UGC_PROP_CATALOG = [
  { type: 'ugc_poplar',     icon: '🌳', label: '白杨树',     desc: '北方大院高大白杨' },
  { type: 'ugc_lawn',       icon: '🌿', label: '绿草坪',     desc: '镶边小草坪与灌木' },
  { type: 'ugc_trashbin',   icon: '🗑️', label: '垃圾桶',     desc: '复古双格果皮箱' },
  { type: 'ugc_bench',      icon: '🪑', label: '院子长椅',   desc: '红木条铸铁长椅' },
  { type: 'ugc_flowerbed',  icon: '🌺', label: '小花坛',     desc: '红砖彩花小花池' },
  { type: 'ugc_stonetable', icon: '🪨', label: '石桌石凳',   desc: '夏夜乘凉下棋石桌' },
  { type: 'ugc_lamp',       icon: '💡', label: '老式路灯',   desc: '傍晚自动亮暖光' },
  { type: 'ugc_bike',       icon: '🚲', label: '二八大杠',   desc: '停放在院门口' }
];

const AVATAR_MAP = new Map(AVATAR_OPTIONS.map((a) => [a.key, a]));
const PROP_MAP = new Map(UGC_PROP_CATALOG.map((p) => [p.type, p]));

export function getAvatarMeta(key) {
  return AVATAR_MAP.get(key) || AVATAR_OPTIONS[0];
}

export function getUgcPropMeta(type) {
  return PROP_MAP.get(type) || UGC_PROP_CATALOG[0];
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function loadMyTokens() {
  try {
    const raw = localStorage.getItem(MY_TOKENS_KEY);
    const obj = raw ? JSON.parse(raw) : {};
    return obj && typeof obj === 'object' ? obj : {};
  } catch {
    return {};
  }
}

function saveMyToken(id, token) {
  if (!id || !token) return;
  const map = loadMyTokens();
  map[id] = token;
  try { localStorage.setItem(MY_TOKENS_KEY, JSON.stringify(map)); } catch {}
}

function removeMyToken(id) {
  const map = loadMyTokens();
  delete map[id];
  try { localStorage.setItem(MY_TOKENS_KEY, JSON.stringify(map)); } catch {}
}

function getMyToken(id) {
  return loadMyTokens()[id] || '';
}

export function createUgcController({ showToast, onUgcChanged, onCloseMode, onOpenUgcMode, onLocateUV }) {
  const panel = document.getElementById('ugcPanel');
  const closeBtn = document.getElementById('closeUgcBtn');
  const tabBtns = document.querySelectorAll('.ugc-tab-btn');
  const homeSec = document.getElementById('ugcHomeSec');
  const propSec = document.getElementById('ugcPropSec');

  // 标注我家表单
  const pickHintEl = document.getElementById('ugcHomePickHint');
  const avatarGridEl = document.getElementById('ugcAvatarGrid');
  const homeNameInput = document.getElementById('ugcHomeName');
  const homeAddrInput = document.getElementById('ugcHomeAddr');
  const homeStoryInput = document.getElementById('ugcHomeStory');
  const btnSubmitHome = document.getElementById('btnSubmitUgcHome');
  const btnCancelHomeEdit = document.getElementById('btnCancelHomeEdit');

  // 添置小物件表单
  const propGridEl = document.getElementById('ugcPropGrid');
  const propAuthorInput = document.getElementById('ugcPropAuthor');
  const propNoteInput = document.getElementById('ugcPropNote');
  const propRotInput = document.getElementById('ugcPropRot');
  const propPickTipEl = document.getElementById('ugcPropPickTip');
  const propEditRow = document.getElementById('ugcPropEditRow');
  const btnSavePropEdit = document.getElementById('btnSavePropEdit');
  const btnCancelPropEdit = document.getElementById('btnCancelPropEdit');

  // 「我添加的内容」列表
  const myBoxEl = document.getElementById('ugcMyBox');
  const myCountEl = document.getElementById('ugcMyCount');
  const myListEl = document.getElementById('ugcMyList');

  // 详情小弹窗
  const detailCard = document.getElementById('ugcDetailCard');
  const detailClose = document.getElementById('closeUgcDetailBtn');
  const detailAvatarEl = document.getElementById('ugcDetailAvatar');
  const detailTitleEl = document.getElementById('ugcDetailTitle');
  const detailSubEl = document.getElementById('ugcDetailSub');
  const detailBodyEl = document.getElementById('ugcDetailBody');
  const detailMetaEl = document.getElementById('ugcDetailMeta');
  const detailActionsEl = document.getElementById('ugcDetailActions');
  const btnDetailEdit = document.getElementById('btnUgcDetailEdit');
  const btnDetailDelete = document.getElementById('btnUgcDetailDelete');

  let activeTab = 'home'; // 'home' | 'prop'
  let selectedAvatar = 'boy';
  let selectedPropType = 'ugc_poplar';
  let pendingHomePoint = null; // { u, v, y, buildingName }
  let pendingPropPoint = null; // { u, v }（仅修改小物件位置时用）
  let editingHomeId = null;
  let editingPropId = null;
  let activeDetail = null; // { kind: 'home'|'prop', item }

  let isOpen = false;
  let isSubmitting = false;
  let ugcState = { homes: [], props: [], roamers: [] };

  function getAuthHeaders(ownerId = '', extra = {}) {
    const h = { ...extra };
    const adminToken = sessionStorage.getItem('hhht_guestbook_admin_token') || '';
    if (adminToken) h.Authorization = `Bearer ${adminToken}`;
    if (ownerId) {
      const ot = getMyToken(ownerId);
      if (ot) h['X-Owner-Token'] = ot;
    }
    return h;
  }

  function canManageItem(id) {
    return Boolean(getMyToken(id) || sessionStorage.getItem('hhht_guestbook_admin_token'));
  }

  function renderAvatarGrid() {
    if (!avatarGridEl) return;
    avatarGridEl.innerHTML = AVATAR_OPTIONS.map((a) => `
      <button type="button" class="avatar-chip ${a.key === selectedAvatar ? 'active' : ''}" data-avatar="${a.key}" title="${a.label}">
        <span class="av-ico" style="background:${a.bg}">${a.emoji}</span>
        <span class="av-lbl">${a.label}</span>
      </button>
    `).join('');
  }

  function renderPropGrid() {
    if (!propGridEl) return;
    propGridEl.innerHTML = UGC_PROP_CATALOG.map((p) => `
      <button type="button" class="ugc-prop-chip ${p.type === selectedPropType ? 'active' : ''}" data-proptype="${p.type}" title="${p.desc}">
        <span class="up-ico">${p.icon}</span>
        <span class="up-lbl">${p.label}</span>
      </button>
    `).join('');
  }

  function renderMyList() {
    if (!myBoxEl || !myListEl) return;
    const tokens = loadMyTokens();
    const myHomes = (ugcState.homes || []).filter((h) => !h.hidden && tokens[h.id]);
    const myProps = (ugcState.props || []).filter((p) => !p.hidden && tokens[p.id]);
    const total = myHomes.length + myProps.length;

    if (total === 0) {
      myBoxEl.style.display = 'none';
      return;
    }
    myBoxEl.style.display = 'block';
    if (myCountEl) myCountEl.textContent = `${total} 项`;

    const rows = [];
    myHomes.forEach((h) => {
      const av = getAvatarMeta(h.avatar);
      const label = h.address ? `${h.name} · ${h.address}` : h.name;
      rows.push(`
        <div class="ugc-my-item">
          <div class="ugc-my-main">
            <span class="ugc-my-ico" style="background:${av.bg}">${av.emoji}</span>
            <span class="ugc-my-name" title="${escapeHtml(label)}">${escapeHtml(label)}</span>
          </div>
          <div class="ugc-my-btns">
            <button type="button" data-my-loc="${h.u},${h.v}">定位</button>
            <button type="button" class="edit" data-my-edit="home:${escapeHtml(h.id)}">修改</button>
            <button type="button" class="del" data-my-del="home:${escapeHtml(h.id)}">删除</button>
          </div>
        </div>
      `);
    });
    myProps.forEach((p) => {
      const meta = getUgcPropMeta(p.propType);
      const label = p.note ? `${meta.label}（${p.note}）` : meta.label;
      rows.push(`
        <div class="ugc-my-item">
          <div class="ugc-my-main">
            <span class="ugc-my-ico" style="background:#e8f5ee">${meta.icon}</span>
            <span class="ugc-my-name" title="${escapeHtml(label)}">${escapeHtml(label)}</span>
          </div>
          <div class="ugc-my-btns">
            <button type="button" data-my-loc="${p.u},${p.v}">定位</button>
            <button type="button" class="edit" data-my-edit="prop:${escapeHtml(p.id)}">修改</button>
            <button type="button" class="del" data-my-del="prop:${escapeHtml(p.id)}">删除</button>
          </div>
        </div>
      `);
    });
    myListEl.innerHTML = rows.join('');
  }

  function clearEditState() {
    editingHomeId = null;
    editingPropId = null;
    pendingHomePoint = null;
    pendingPropPoint = null;
    if (btnSubmitHome) btnSubmitHome.textContent = '📍 挂上我家门牌（全院可见）';
    if (btnCancelHomeEdit) btnCancelHomeEdit.style.display = 'none';
    if (propEditRow) propEditRow.style.display = 'none';
    updatePickHints();
  }

  function switchTab(tab) {
    activeTab = tab;
    tabBtns.forEach((b) => b.classList.toggle('active', b.dataset.ugcTab === tab));
    if (homeSec) homeSec.style.display = tab === 'home' ? 'block' : 'none';
    if (propSec) propSec.style.display = tab === 'prop' ? 'block' : 'none';
    updatePickHints();
  }

  function updatePickHints() {
    if (pickHintEl) {
      if (editingHomeId) {
        const where = pendingHomePoint && pendingHomePoint.buildingName ? `（${pendingHomePoint.buildingName}）` : '';
        pickHintEl.className = 'ugc-pick-hint ready';
        pickHintEl.textContent = `✏️ 正在修改你的家庭门牌${where}：可改头像/文字，也可点击地图换位置，改完点「保存修改」`;
      } else if (pendingHomePoint) {
        const where = pendingHomePoint.buildingName ? `（${pendingHomePoint.buildingName}）` : '';
        pickHintEl.className = 'ugc-pick-hint ready';
        pickHintEl.textContent = `✅ 已选定位置${where}，填写下方信息后点「挂上我家门牌」（也可重新点地图换位置）`;
      } else {
        pickHintEl.className = 'ugc-pick-hint';
        pickHintEl.textContent = '👆 请先在 3D 大院里点击你家所在的房子或院子位置';
      }
    }
    if (propPickTipEl) {
      const meta = getUgcPropMeta(selectedPropType);
      if (editingPropId) {
        propPickTipEl.textContent = `✏️ 正在修改「${meta.icon} ${meta.label}」：可换物件样式/改角度/改备注，点击 3D 地面可挪到新位置，改完点下方「保存物件修改」`;
      } else {
        propPickTipEl.textContent = `👆 当前已选「${meta.icon} ${meta.label}」，直接点击 3D 大院里的任意地面即可种下/摆放！`;
      }
    }
  }

  async function loadUgc(silent = true) {
    try {
      const res = await fetch('/api/ugc', { headers: getAuthHeaders(), cache: 'no-store' });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || '加载失败');
      ugcState = {
        homes: Array.isArray(data.homes) ? data.homes : [],
        props: Array.isArray(data.props) ? data.props : [],
        roamers: Array.isArray(data.roamers) ? data.roamers : []
      };
      renderMyList();
      if (onUgcChanged) onUgcChanged(ugcState);
      return ugcState;
    } catch (err) {
      if (!silent && showToast) showToast(`加载玩家标注失败：${err.message}`);
      return ugcState;
    }
  }

  function startEditHome(item) {
    if (!item) return;
    closeDetail();
    if (onOpenUgcMode && !isOpen) onOpenUgcMode();
    editingPropId = null;
    if (propEditRow) propEditRow.style.display = 'none';
    editingHomeId = item.id;
    selectedAvatar = item.avatar || 'boy';
    pendingHomePoint = { u: item.u, v: item.v, y: item.y || 4.2, buildingName: item.buildingName || '' };
    if (homeNameInput) homeNameInput.value = item.name || '';
    if (homeAddrInput) homeAddrInput.value = item.address || '';
    if (homeStoryInput) homeStoryInput.value = item.story || '';
    if (btnSubmitHome) btnSubmitHome.textContent = '💾 保存我家修改';
    if (btnCancelHomeEdit) btnCancelHomeEdit.style.display = 'inline-flex';
    renderAvatarGrid();
    switchTab('home');
    if (homeNameInput) homeNameInput.focus();
  }

  function startEditProp(item) {
    if (!item) return;
    closeDetail();
    if (onOpenUgcMode && !isOpen) onOpenUgcMode();
    editingHomeId = null;
    if (btnSubmitHome) btnSubmitHome.textContent = '📍 挂上我家门牌（全院可见）';
    if (btnCancelHomeEdit) btnCancelHomeEdit.style.display = 'none';
    editingPropId = item.id;
    selectedPropType = item.propType || 'ugc_poplar';
    pendingPropPoint = { u: item.u, v: item.v };
    if (propAuthorInput) propAuthorInput.value = item.author || '';
    if (propNoteInput) propNoteInput.value = item.note || '';
    if (propRotInput) propRotInput.value = String(Math.round(((item.rot || 0) * 180) / Math.PI));
    if (propEditRow) propEditRow.style.display = 'flex';
    renderPropGrid();
    switchTab('prop');
  }

  async function submitHome() {
    if (isSubmitting) return;
    if (!pendingHomePoint) {
      showToast('请先在 3D 大院画面里点一下你家所在的位置');
      return;
    }
    const name = homeNameInput.value.trim();
    const address = homeAddrInput.value.trim();
    const story = homeStoryInput.value.trim();
    if (!name) { showToast('请填写你的称呼或家庭名称'); homeNameInput.focus(); return; }

    isSubmitting = true;
    btnSubmitHome.disabled = true;
    btnSubmitHome.textContent = editingHomeId ? '保存中…' : '提交中…';

    try {
      const payload = {
        name,
        address,
        story,
        avatar: selectedAvatar,
        u: pendingHomePoint.u,
        v: pendingHomePoint.v,
        y: pendingHomePoint.y,
        buildingName: pendingHomePoint.buildingName || ''
      };

      if (editingHomeId) {
        const res = await fetch(`/api/ugc/home/${encodeURIComponent(editingHomeId)}`, {
          method: 'PUT',
          headers: getAuthHeaders(editingHomeId, { 'Content-Type': 'application/json' }),
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok || !data.ok) throw new Error(data.error || '修改失败');
        const idx = ugcState.homes.findIndex((x) => x.id === editingHomeId);
        if (idx >= 0) ugcState.homes[idx] = data.item;
        homeNameInput.value = '';
        homeAddrInput.value = '';
        homeStoryInput.value = '';
        clearEditState();
        renderMyList();
        if (onUgcChanged) onUgcChanged(ugcState);
        showToast(`✅ 已更新「${data.item.name}」的家庭门牌！`);
      } else {
        const res = await fetch('/api/ugc/home', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok || !data.ok) throw new Error(data.error || '保存失败');
        if (data.editToken) saveMyToken(data.item.id, data.editToken);
        ugcState.homes.unshift(data.item);
        pendingHomePoint = null;
        homeNameInput.value = '';
        homeAddrInput.value = '';
        homeStoryInput.value = '';
        updatePickHints();
        renderMyList();
        if (onUgcChanged) onUgcChanged(ugcState);
        showToast(`🏡 已挂上「${data.item.name}」门牌！你可随时点击门牌自行修改或删除`);
      }
    } catch (err) {
      showToast(`操作失败：${err.message}`);
    } finally {
      isSubmitting = false;
      btnSubmitHome.disabled = false;
      btnSubmitHome.textContent = editingHomeId ? '💾 保存我家修改' : '📍 挂上我家门牌（全院可见）';
    }
  }

  async function savePropEdit() {
    if (isSubmitting || !editingPropId) return;
    const meta = getUgcPropMeta(selectedPropType);
    const author = propAuthorInput ? propAuthorInput.value.trim() : '';
    const note = propNoteInput ? propNoteInput.value.trim() : '';
    const rot = ((Number(propRotInput ? propRotInput.value : 0) || 0) * Math.PI) / 180;

    isSubmitting = true;
    if (btnSavePropEdit) { btnSavePropEdit.disabled = true; btnSavePropEdit.textContent = '保存中…'; }
    try {
      const payload = {
        propType: selectedPropType,
        author: author || '热心老街坊',
        note,
        rot
      };
      if (pendingPropPoint) {
        payload.u = pendingPropPoint.u;
        payload.v = pendingPropPoint.v;
      }
      const res = await fetch(`/api/ugc/prop/${encodeURIComponent(editingPropId)}`, {
        method: 'PUT',
        headers: getAuthHeaders(editingPropId, { 'Content-Type': 'application/json' }),
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || '修改失败');
      const idx = ugcState.props.findIndex((x) => x.id === editingPropId);
      if (idx >= 0) ugcState.props[idx] = data.item;
      clearEditState();
      renderMyList();
      if (onUgcChanged) onUgcChanged(ugcState);
      showToast(`✅ 已更新「${meta.icon} ${meta.label}」！`);
    } catch (err) {
      showToast(`修改失败：${err.message}`);
    } finally {
      isSubmitting = false;
      if (btnSavePropEdit) { btnSavePropEdit.disabled = false; btnSavePropEdit.textContent = '💾 保存物件修改'; }
    }
  }

  async function placePropAt(u, v) {
    if (isSubmitting) return false;
    const meta = getUgcPropMeta(selectedPropType);
    const author = propAuthorInput ? propAuthorInput.value.trim() : '';
    const note = propNoteInput ? propNoteInput.value.trim() : '';
    const rot = ((Number(propRotInput ? propRotInput.value : 0) || 0) * Math.PI) / 180;

    isSubmitting = true;
    try {
      const res = await fetch('/api/ugc/prop', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ propType: selectedPropType, author: author || '热心老街坊', note, u, v, rot })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || '摆放失败');
      if (data.editToken) saveMyToken(data.item.id, data.editToken);
      ugcState.props.unshift(data.item);
      renderMyList();
      if (onUgcChanged) onUgcChanged(ugcState);
      showToast(`已添置「${meta.icon} ${meta.label}」！点击物件或下方列表可随时修改/删除`);
      return true;
    } catch (err) {
      showToast(`添置失败：${err.message}`);
      return false;
    } finally {
      isSubmitting = false;
    }
  }

  async function deleteOwnItem(kind, id) {
    if (!window.confirm('确认删除你添加的这一项吗？')) return;
    try {
      const res = await fetch(`/api/ugc/${kind}/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: getAuthHeaders(id)
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || '删除失败');
      removeMyToken(id);
      if (kind === 'home') {
        ugcState.homes = ugcState.homes.filter((x) => x.id !== id);
        if (editingHomeId === id) clearEditState();
      } else {
        ugcState.props = ugcState.props.filter((x) => x.id !== id);
        if (editingPropId === id) clearEditState();
      }
      if (activeDetail && activeDetail.item && activeDetail.item.id === id) closeDetail();
      renderMyList();
      if (onUgcChanged) onUgcChanged(ugcState);
      showToast('已删除你添加的内容');
    } catch (err) {
      showToast(`删除失败：${err.message}`);
    }
  }

  function openHomeDetail(item) {
    if (!detailCard || !item) return;
    activeDetail = { kind: 'home', item };
    const av = getAvatarMeta(item.avatar);
    detailAvatarEl.textContent = av.emoji;
    detailAvatarEl.style.background = av.bg;
    detailTitleEl.textContent = item.name;
    detailSubEl.textContent = [item.address, item.buildingName].filter(Boolean).join(' · ') || '老厂大院住户';
    detailBodyEl.innerHTML = item.story
      ? escapeHtml(item.story).replace(/\r?\n/g, '<br>')
      : '<span style="color:#8a8072;">这位老街坊在这里留下了家的印记。</span>';
    detailMetaEl.textContent = item.updatedAt
      ? `标注于 ${item.createdAt || ''} · 更新于 ${item.updatedAt}`
      : `标注于 ${item.createdAt || '老厂记忆'}`;
    if (detailActionsEl) detailActionsEl.style.display = canManageItem(item.id) ? 'flex' : 'none';
    detailCard.classList.add('open');
  }

  function openPropDetail(item) {
    if (!detailCard || !item) return;
    activeDetail = { kind: 'prop', item };
    const meta = getUgcPropMeta(item.propType);
    detailAvatarEl.textContent = meta.icon;
    detailAvatarEl.style.background = '#e8f5ee';
    detailTitleEl.textContent = meta.label;
    detailSubEl.textContent = `由「${item.author || '热心老街坊'}」添置`;
    detailBodyEl.innerHTML = item.note
      ? escapeHtml(item.note).replace(/\r?\n/g, '<br>')
      : `<span style="color:#8a8072;">${meta.desc}，让老厂大院更有烟火气。</span>`;
    detailMetaEl.textContent = item.updatedAt
      ? `添置于 ${item.createdAt || ''} · 更新于 ${item.updatedAt}`
      : `添置于 ${item.createdAt || '老厂记忆'}`;
    if (detailActionsEl) detailActionsEl.style.display = canManageItem(item.id) ? 'flex' : 'none';
    detailCard.classList.add('open');
  }

  function closeDetail() {
    activeDetail = null;
    if (detailCard) detailCard.classList.remove('open');
  }

  // 事件绑定
  tabBtns.forEach((btn) => { btn.onclick = () => switchTab(btn.dataset.ugcTab); });
  if (avatarGridEl) {
    avatarGridEl.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-avatar]');
      if (!chip) return;
      selectedAvatar = chip.getAttribute('data-avatar');
      renderAvatarGrid();
    });
  }
  if (propGridEl) {
    propGridEl.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-proptype]');
      if (!chip) return;
      selectedPropType = chip.getAttribute('data-proptype');
      renderPropGrid();
      updatePickHints();
    });
  }
  if (btnSubmitHome) btnSubmitHome.onclick = submitHome;
  if (btnCancelHomeEdit) btnCancelHomeEdit.onclick = () => {
    homeNameInput.value = '';
    homeAddrInput.value = '';
    homeStoryInput.value = '';
    clearEditState();
  };
  if (btnSavePropEdit) btnSavePropEdit.onclick = savePropEdit;
  if (btnCancelPropEdit) btnCancelPropEdit.onclick = () => clearEditState();
  if (closeBtn) closeBtn.onclick = () => { if (onCloseMode) onCloseMode(); };
  if (detailClose) detailClose.onclick = closeDetail;

  if (btnDetailEdit) {
    btnDetailEdit.onclick = () => {
      if (!activeDetail) return;
      if (activeDetail.kind === 'home') startEditHome(activeDetail.item);
      else startEditProp(activeDetail.item);
    };
  }
  if (btnDetailDelete) {
    btnDetailDelete.onclick = () => {
      if (!activeDetail) return;
      deleteOwnItem(activeDetail.kind, activeDetail.item.id);
    };
  }

  if (myListEl) {
    myListEl.addEventListener('click', (e) => {
      const loc = e.target.closest('[data-my-loc]');
      if (loc && onLocateUV) {
        const [u, v] = loc.getAttribute('data-my-loc').split(',').map(Number);
        onLocateUV(u, v);
        return;
      }
      const ed = e.target.closest('[data-my-edit]');
      if (ed) {
        const [kind, id] = ed.getAttribute('data-my-edit').split(':');
        const list = kind === 'home' ? ugcState.homes : ugcState.props;
        const target = list.find((x) => x.id === id);
        if (target) {
          if (kind === 'home') startEditHome(target);
          else startEditProp(target);
        }
        return;
      }
      const del = e.target.closest('[data-my-del]');
      if (del) {
        const [kind, id] = del.getAttribute('data-my-del').split(':');
        deleteOwnItem(kind, id);
      }
    });
  }

  renderAvatarGrid();
  renderPropGrid();
  switchTab('home');

  return {
    show(visible) {
      isOpen = Boolean(visible);
      if (panel) panel.classList.toggle('open', isOpen);
      if (!isOpen) clearEditState();
      else renderMyList();
      updatePickHints();
    },
    isOpen: () => isOpen,
    getActiveTab: () => activeTab,
    getState: () => ugcState,
    reload: loadUgc,
    openHomeDetail,
    openPropDetail,
    closeDetail,
    handleMapPick({ u, v, y, buildingName }) {
      if (!isOpen) return false;
      if (activeTab === 'home') {
        pendingHomePoint = { u, v, y: y || 4.2, buildingName: buildingName || '' };
        updatePickHints();
        showToast(
          editingHomeId
            ? '已更新门牌新位置，点击「保存我家修改」生效'
            : (buildingName ? `已选中「${buildingName}」，请填写称呼和故事挂牌` : '已选中大院位置，请填写称呼和故事挂牌')
        );
        if (homeNameInput) homeNameInput.focus();
        return true;
      }
      if (activeTab === 'prop') {
        if (editingPropId) {
          pendingPropPoint = { u, v };
          showToast('已选定小物件新位置，点击「保存物件修改」立即挪过去');
          return true;
        }
        placePropAt(u, v);
        return true;
      }
      return false;
    }
  };
}
