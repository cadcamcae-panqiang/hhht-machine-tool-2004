/**
 * 玩家共创模块（🏡 标注我家含卡通头像 + 🌱 添置大院小物件）
 * - 取代原「卫星校准」编辑功能，面向全体老街坊开放；
 * - 所有玩家提交的数据均持久化保存在云端 Cloudflare KV（本地保存在 data/ugc.json）；
 * - 管理员可在后台（留言板弹窗管理员模式）一键定位、屏蔽/恢复或彻底删除任意记录。
 */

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

export function createUgcController({ showToast, onUgcChanged, onCloseMode }) {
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

  // 添置小物件表单
  const propGridEl = document.getElementById('ugcPropGrid');
  const propAuthorInput = document.getElementById('ugcPropAuthor');
  const propNoteInput = document.getElementById('ugcPropNote');
  const propRotInput = document.getElementById('ugcPropRot');
  const propPickTipEl = document.getElementById('ugcPropPickTip');

  // 家庭详情小弹窗
  const homeDetailCard = document.getElementById('ugcDetailCard');
  const homeDetailClose = document.getElementById('closeUgcDetailBtn');
  const detailAvatarEl = document.getElementById('ugcDetailAvatar');
  const detailTitleEl = document.getElementById('ugcDetailTitle');
  const detailSubEl = document.getElementById('ugcDetailSub');
  const detailBodyEl = document.getElementById('ugcDetailBody');
  const detailMetaEl = document.getElementById('ugcDetailMeta');

  let activeTab = 'home'; // 'home' | 'prop'
  let selectedAvatar = 'boy';
  let selectedPropType = 'ugc_poplar';
  let pendingHomePoint = null; // { u, v, y, buildingName }
  let isOpen = false;
  let isSubmitting = false;

  let ugcState = { homes: [], props: [] };

  function getAuthHeaders(extra = {}) {
    const token = sessionStorage.getItem('hhht_guestbook_admin_token') || '';
    const h = { ...extra };
    if (token) h.Authorization = `Bearer ${token}`;
    return h;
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

  function switchTab(tab) {
    activeTab = tab;
    tabBtns.forEach((b) => b.classList.toggle('active', b.dataset.ugcTab === tab));
    if (homeSec) homeSec.style.display = tab === 'home' ? 'block' : 'none';
    if (propSec) propSec.style.display = tab === 'prop' ? 'block' : 'none';
    updatePickHints();
  }

  function updatePickHints() {
    if (pickHintEl) {
      if (pendingHomePoint) {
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
      propPickTipEl.textContent = `👆 当前已选「${meta.icon} ${meta.label}」，直接点击 3D 大院里的任意地面即可种下/摆放！`;
    }
  }

  async function loadUgc(silent = true) {
    try {
      const res = await fetch('/api/ugc', { headers: getAuthHeaders(), cache: 'no-store' });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || '加载失败');
      ugcState = {
        homes: Array.isArray(data.homes) ? data.homes : [],
        props: Array.isArray(data.props) ? data.props : []
      };
      if (onUgcChanged) onUgcChanged(ugcState);
      return ugcState;
    } catch (err) {
      if (!silent && showToast) showToast(`加载玩家标注失败：${err.message}`);
      return ugcState;
    }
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
    if (!name) {
      showToast('请填写你的称呼或家庭名称');
      homeNameInput.focus();
      return;
    }

    isSubmitting = true;
    btnSubmitHome.disabled = true;
    btnSubmitHome.textContent = '保存中…';
    try {
      const res = await fetch('/api/ugc/home', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          address,
          story,
          avatar: selectedAvatar,
          u: pendingHomePoint.u,
          v: pendingHomePoint.v,
          y: pendingHomePoint.y,
          buildingName: pendingHomePoint.buildingName || ''
        })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || '保存失败');
      ugcState.homes.unshift(data.item);
      pendingHomePoint = null;
      homeNameInput.value = '';
      homeAddrInput.value = '';
      homeStoryInput.value = '';
      updatePickHints();
      if (onUgcChanged) onUgcChanged(ugcState);
      showToast(`🏡 已成功挂上「${data.item.name}」的家庭门牌，全院可见！`);
    } catch (err) {
      showToast(`标注失败：${err.message}`);
    } finally {
      isSubmitting = false;
      btnSubmitHome.disabled = false;
      btnSubmitHome.textContent = '📍 挂上我家门牌（全院可见）';
    }
  }

  async function placePropAt(u, v) {
    if (isSubmitting) return false;
    const meta = getUgcPropMeta(selectedPropType);
    const author = propAuthorInput ? propAuthorInput.value.trim() : '';
    const note = propNoteInput ? propNoteInput.value.trim() : '';
    const rotDeg = propRotInput ? Number(propRotInput.value) || 0 : 0;
    const rot = (rotDeg * Math.PI) / 180;

    isSubmitting = true;
    try {
      const res = await fetch('/api/ugc/prop', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          propType: selectedPropType,
          author: author || '热心老街坊',
          note,
          u,
          v,
          rot
        })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || '摆放失败');
      ugcState.props.unshift(data.item);
      if (onUgcChanged) onUgcChanged(ugcState);
      showToast(`已在大院添置「${meta.icon} ${meta.label}」，所有街坊都能看到！`);
      return true;
    } catch (err) {
      showToast(`添置失败：${err.message}`);
      return false;
    } finally {
      isSubmitting = false;
    }
  }

  function openHomeDetail(item) {
    if (!homeDetailCard || !item) return;
    const av = getAvatarMeta(item.avatar);
    detailAvatarEl.textContent = av.emoji;
    detailAvatarEl.style.background = av.bg;
    detailTitleEl.textContent = item.name;
    detailSubEl.textContent = [item.address, item.buildingName].filter(Boolean).join(' · ') || '老厂大院住户';
    detailBodyEl.innerHTML = item.story
      ? escapeHtml(item.story).replace(/\r?\n/g, '<br>')
      : '<span style="color:#8a8072;">这位老街坊在这里留下了家的印记。</span>';
    detailMetaEl.textContent = `标注于 ${item.createdAt || '老厂记忆'}`;
    homeDetailCard.classList.add('open');
  }

  function openPropDetail(item) {
    if (!homeDetailCard || !item) return;
    const meta = getUgcPropMeta(item.propType);
    detailAvatarEl.textContent = meta.icon;
    detailAvatarEl.style.background = '#e8f5ee';
    detailTitleEl.textContent = meta.label;
    detailSubEl.textContent = `由「${item.author || '热心老街坊'}」添置`;
    detailBodyEl.innerHTML = item.note
      ? escapeHtml(item.note).replace(/\r?\n/g, '<br>')
      : `<span style="color:#8a8072;">${meta.desc}，让老厂大院更有烟火气。</span>`;
    detailMetaEl.textContent = `添置于 ${item.createdAt || '老厂记忆'}`;
    homeDetailCard.classList.add('open');
  }

  function closeDetail() {
    if (homeDetailCard) homeDetailCard.classList.remove('open');
  }

  // 事件绑定
  tabBtns.forEach((btn) => {
    btn.onclick = () => switchTab(btn.dataset.ugcTab);
  });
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
  if (closeBtn) closeBtn.onclick = () => { if (onCloseMode) onCloseMode(); };
  if (homeDetailClose) homeDetailClose.onclick = closeDetail;

  renderAvatarGrid();
  renderPropGrid();
  switchTab('home');

  return {
    show(visible) {
      isOpen = Boolean(visible);
      if (panel) panel.classList.toggle('open', isOpen);
      if (!isOpen) pendingHomePoint = null;
      updatePickHints();
    },
    isOpen: () => isOpen,
    getActiveTab: () => activeTab,
    getState: () => ugcState,
    reload: loadUgc,
    openHomeDetail,
    openPropDetail,
    closeDetail,
    // 玩家在 3D 画面点击时调用：返回 true 表示事件已被消费
    handleMapPick({ u, v, y, buildingName }) {
      if (!isOpen) return false;
      if (activeTab === 'home') {
        pendingHomePoint = { u, v, y: y || 4.2, buildingName: buildingName || '' };
        updatePickHints();
        showToast(buildingName ? `已选中「${buildingName}」，请填写称呼和故事挂牌` : '已选中大院位置，请填写称呼和故事挂牌');
        if (homeNameInput) homeNameInput.focus();
        return true;
      }
      if (activeTab === 'prop') {
        placePropAt(u, v);
        return true;
      }
      return false;
    }
  };
}
