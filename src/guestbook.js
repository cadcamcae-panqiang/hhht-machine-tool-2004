/**
 * 极简老厂记忆留言板 + 管理员三合一审核后台（留言 / 家庭标注 / 玩家小物件）
 * - 游客端：只需填「称呼 + 几句话」即可留言（无发邮件、无联系方式、游客间不可互评）
 * - 管理员端（口令登录）：
 *     1) 💬 留言管理：官方回复 / 屏蔽(隐藏保留) / 取消屏蔽 / 彻底删除
 *     2) 🏡 家庭标注管理：定位查看 / 屏蔽 / 取消屏蔽 / 彻底删除
 *     3) 🌱 玩家物件管理：定位查看 / 屏蔽 / 取消屏蔽 / 彻底删除
 */

import { getAvatarMeta, getUgcPropMeta } from './ugc.js';
import { ROAMER_STYLE_PRESETS } from './builders.js';

const ADMIN_TOKEN_KEY = 'hhht_guestbook_admin_token';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatTextWithBreaks(str) {
  return escapeHtml(str).replace(/\r?\n/g, '<br>');
}

export function createGuestbookController({
  showToast,
  onAdminDataChanged,
  onLocateUV,
  getBuildingPins,
  onDeleteBuildingPin,
  onRestoreBuildingPin,
  onRenameBuildingPin,
  onAdminAuthChanged
}) {
  const triggerBtn = document.getElementById('btnOpenGuestbook');
  const adminDeskBtn = document.getElementById('btnOpenAdminDesk');
  const badgeEl = document.getElementById('gbCountBadge');
  const overlay = document.getElementById('guestbookOverlay');
  const closeBtn = document.getElementById('closeGuestbookBtn');

  // 管理员区域
  const btnToggleAdminLogin = document.getElementById('btnToggleAdminLogin');
  const adminBadgeWrap = document.getElementById('gbAdminBadgeWrap');
  const btnAdminLogout = document.getElementById('btnAdminLogout');
  const adminLoginBar = document.getElementById('gbAdminLoginBar');
  const adminPwdInput = document.getElementById('gbAdminPwd');
  const btnAdminLoginSubmit = document.getElementById('btnAdminLoginSubmit');
  const btnAdminLoginCancel = document.getElementById('btnAdminLoginCancel');

  // 管理员 3 合 1 导航栏（仅管理员登录后显示）
  const adminTabsBar = document.getElementById('gbAdminTabs');
  const adminTabBtns = document.querySelectorAll('.gb-admin-tab');
  const guestbookView = document.getElementById('gbMessagesView');
  const ugcHomesAdminView = document.getElementById('gbAdminHomesView');
  const ugcPropsAdminView = document.getElementById('gbAdminPropsView');
  const ugcRoamersAdminView = document.getElementById('gbAdminRoamersView');
  const ugcPinsAdminView = document.getElementById('gbAdminPinsView');
  const adminHomesList = document.getElementById('gbAdminHomesList');
  const adminPropsList = document.getElementById('gbAdminPropsList');
  const adminRoamersList = document.getElementById('gbAdminRoamersList');
  const adminPinsList = document.getElementById('gbAdminPinsList');
  const adminPinSearchInput = document.getElementById('gbAdminPinSearch');

  // 游客极简表单（姓名 + 几句话）
  const formEl = document.getElementById('gbForm');
  const nameInput = document.getElementById('gbName');
  const contentInput = document.getElementById('gbContent');
  const submitBtn = document.getElementById('gbSubmitBtn');

  const listWrap = document.getElementById('gbList');
  const listCountEl = document.getElementById('gbListCount');

  let adminToken = sessionStorage.getItem(ADMIN_TOKEN_KEY) || '';
  let isAdmin = false;
  let activeAdminTab = 'messages'; // 'messages' | 'homes' | 'pins' | 'props' | 'roamers'
  let pendingAdminDefaultTab = null;
  let messages = [];
  let adminUgc = { homes: [], props: [], roamers: [] };
  let activeReplyId = null;
  let isSubmitting = false;

  function authHeaders(extra = {}) {
    const headers = { ...extra };
    if (adminToken) headers.Authorization = `Bearer ${adminToken}`;
    return headers;
  }

  function switchAdminTab(tab) {
    activeAdminTab = tab;
    adminTabBtns.forEach((b) => b.classList.toggle('active', b.dataset.adminTab === tab));
    if (guestbookView) guestbookView.style.display = tab === 'messages' ? 'flex' : 'none';
    if (ugcHomesAdminView) ugcHomesAdminView.style.display = tab === 'homes' ? 'flex' : 'none';
    if (ugcPinsAdminView) ugcPinsAdminView.style.display = tab === 'pins' ? 'flex' : 'none';
    if (ugcPropsAdminView) ugcPropsAdminView.style.display = tab === 'props' ? 'flex' : 'none';
    if (ugcRoamersAdminView) ugcRoamersAdminView.style.display = tab === 'roamers' ? 'flex' : 'none';
    if (tab === 'pins') renderAdminPinsList();
  }

  function updateAdminUI() {
    if (btnToggleAdminLogin) btnToggleAdminLogin.style.display = isAdmin ? 'none' : 'inline-flex';
    if (adminBadgeWrap) adminBadgeWrap.style.display = isAdmin ? 'inline-flex' : 'none';
    if (isAdmin && adminLoginBar) adminLoginBar.style.display = 'none';
    if (adminTabsBar) adminTabsBar.style.display = isAdmin ? 'flex' : 'none';
    if (adminDeskBtn) {
      adminDeskBtn.classList.toggle('is-admin', isAdmin);
      adminDeskBtn.innerHTML = isAdmin ? '🛡️<span>管理</span>' : '🔑<span>管理</span>';
      adminDeskBtn.title = isAdmin ? '已登录管理员：点击管理全院标签与内容' : '管理员登录：删除或修改标签、物件与留言';
    }
    if (!isAdmin) switchAdminTab('messages');
    if (onAdminAuthChanged) onAdminAuthChanged(isAdmin);
  }

  function updateBadgeCount() {
    const visibleCount = messages.filter((m) => !m.hidden).length;
    if (badgeEl) {
      badgeEl.textContent = visibleCount > 99 ? '99+' : String(visibleCount);
      badgeEl.style.display = visibleCount > 0 ? 'inline-flex' : 'none';
    }
    if (listCountEl) {
      const hiddenCount = messages.filter((m) => m.hidden).length;
      listCountEl.textContent = isAdmin && hiddenCount > 0
        ? `共 ${messages.length} 条（含 ${hiddenCount} 条已屏蔽）`
        : `共 ${messages.length} 条留言`;
    }
    const tabMsg = document.querySelector('[data-admin-tab="messages"]');
    const tabHome = document.querySelector('[data-admin-tab="homes"]');
    const tabPin = document.querySelector('[data-admin-tab="pins"]');
    const tabProp = document.querySelector('[data-admin-tab="props"]');
    const tabRoamer = document.querySelector('[data-admin-tab="roamers"]');
    const activePinCount = getBuildingPins ? getBuildingPins().filter((p) => p.visible).length : 0;
    if (tabMsg) tabMsg.textContent = `💬 留言 (${messages.length})`;
    if (tabHome) tabHome.textContent = `🏡 家庭标签 (${adminUgc.homes.length})`;
    if (tabPin) tabPin.textContent = `🏷️ 建筑标签 (${activePinCount})`;
    if (tabProp) tabProp.textContent = `🌱 玩家物件 (${adminUgc.props.length})`;
    if (tabRoamer) tabRoamer.textContent = `🚶 溜达小人 (${adminUgc.roamers.length})`;
  }

  function renderList() {
    updateBadgeCount();
    if (!listWrap) return;

    if (messages.length === 0) {
      listWrap.innerHTML = `<div class="gb-empty">还没有留言，写几句对老厂大院的回忆吧！</div>`;
      return;
    }

    listWrap.innerHTML = messages.map((m) => {
      const hiddenTag = isAdmin && m.hidden ? `<span class="gb-hidden-pill">已屏蔽（游客不可见）</span>` : '';
      const adminTopBtns = isAdmin
        ? `
          <button type="button" class="gb-hide-btn ${m.hidden ? 'is-restore' : ''}" data-hide-msg="${escapeHtml(m.id)}">
            ${m.hidden ? '恢复显示' : '屏蔽'}
          </button>
          <button type="button" class="gb-del-btn" data-del-id="${escapeHtml(m.id)}">删除</button>
        `
        : '';

      let replyBlock = '';
      if (m.adminReply) {
        replyBlock = `
          <div class="gb-reply-box">
            <div class="gb-reply-head">
              <span class="gb-reply-badge">🏛️ 管理员回复</span>
              <span class="gb-time">${escapeHtml(m.repliedAt || '')}</span>
            </div>
            <div class="gb-reply-body">${formatTextWithBreaks(m.adminReply)}</div>
          </div>
        `;
      } else if (!isAdmin) {
        replyBlock = `<div class="gb-wait-tip">⏳ 等待管理员回复（游客之间不可互评）</div>`;
      }

      let adminActionHtml = '';
      if (isAdmin) {
        if (activeReplyId === m.id) {
          adminActionHtml = `
            <div class="gb-admin-reply-form">
              <textarea class="gb-reply-textarea" data-reply-input="${escapeHtml(m.id)}" rows="2" maxlength="500" placeholder="输入管理员回复…">${escapeHtml(m.adminReply || '')}</textarea>
              <div class="gb-admin-reply-btns">
                <button type="button" class="gb-reply-save-btn" data-reply-save="${escapeHtml(m.id)}">✅ 发布回复</button>
                <button type="button" class="gb-reply-cancel-btn" data-reply-cancel="1">取消</button>
              </div>
            </div>
          `;
        } else {
          adminActionHtml = `
            <div class="gb-admin-actions">
              <button type="button" class="gb-open-reply-btn" data-open-reply="${escapeHtml(m.id)}">
                ${m.adminReply ? '✏️ 修改回复' : '✍️ 管理员回复'}
              </button>
            </div>
          `;
        }
      }

      return `
        <article class="gb-item ${m.hidden ? 'is-hidden' : ''}" data-id="${escapeHtml(m.id)}">
          <div class="gb-item-head">
            <div class="gb-author-row">
              <span class="gb-author-avatar">${escapeHtml((m.name || '客').slice(0, 1))}</span>
              <strong class="gb-author-name">${escapeHtml(m.name)}</strong>
              ${hiddenTag}
            </div>
            <div class="gb-item-meta">
              <span class="gb-time">${escapeHtml(m.createdAt || '')}</span>
              ${adminTopBtns}
            </div>
          </div>
          <div class="gb-item-content">${formatTextWithBreaks(m.content)}</div>
          ${replyBlock}
          ${adminActionHtml}
        </article>
      `;
    }).join('');
  }

  function renderAdminUgcLists() {
    updateBadgeCount();
    if (adminHomesList) {
      if (!adminUgc.homes.length) {
        adminHomesList.innerHTML = `<div class="gb-empty">还没有老街坊标注「我家」。</div>`;
      } else {
        adminHomesList.innerHTML = adminUgc.homes.map((h) => {
          const av = getAvatarMeta(h.avatar);
          const hiddenTag = h.hidden ? `<span class="gb-hidden-pill">已屏蔽</span>` : '';
          return `
            <article class="gb-item ${h.hidden ? 'is-hidden' : ''}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:${av.bg}">${av.emoji}</span>
                  <strong class="gb-author-name">${escapeHtml(h.name)}</strong>
                  ${h.address ? `<span class="gb-contact-chip">${escapeHtml(h.address)}</span>` : ''}
                  ${hiddenTag}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${escapeHtml(h.createdAt || '')}</span>
                  <button type="button" class="gb-loc-btn" data-locate-u="${h.u}" data-locate-v="${h.v}">定位</button>
                  <button type="button" class="gb-hide-btn ${h.hidden ? 'is-restore' : ''}" data-ugc-hide="home:${escapeHtml(h.id)}">${h.hidden ? '恢复' : '屏蔽'}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="home:${escapeHtml(h.id)}">删除</button>
                </div>
              </div>
              <div class="gb-item-content">${h.story ? formatTextWithBreaks(h.story) : '<span style="color:#8a8072;">（未填文字故事）</span>'}</div>
            </article>
          `;
        }).join('');
      }
    }

    if (adminPropsList) {
      if (!adminUgc.props.length) {
        adminPropsList.innerHTML = `<div class="gb-empty">还没有老街坊添置小物件。</div>`;
      } else {
        adminPropsList.innerHTML = adminUgc.props.map((p) => {
          const meta = getUgcPropMeta(p.propType);
          const hiddenTag = p.hidden ? `<span class="gb-hidden-pill">已屏蔽</span>` : '';
          return `
            <article class="gb-item ${p.hidden ? 'is-hidden' : ''}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:#e8f5ee">${meta.icon}</span>
                  <strong class="gb-author-name">${meta.label}</strong>
                  <span class="gb-contact-chip">by ${escapeHtml(p.author || '热心老街坊')}</span>
                  ${hiddenTag}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${escapeHtml(p.createdAt || '')}</span>
                  <button type="button" class="gb-loc-btn" data-locate-u="${p.u}" data-locate-v="${p.v}">定位</button>
                  <button type="button" class="gb-hide-btn ${p.hidden ? 'is-restore' : ''}" data-ugc-hide="prop:${escapeHtml(p.id)}">${p.hidden ? '恢复' : '屏蔽'}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="prop:${escapeHtml(p.id)}">删除</button>
                </div>
              </div>
              ${p.note ? `<div class="gb-item-content">${formatTextWithBreaks(p.note)}</div>` : ''}
            </article>
          `;
        }).join('');
      }
    }

    if (adminRoamersList) {
      if (!adminUgc.roamers.length) {
        adminRoamersList.innerHTML = `<div class="gb-empty">目前仅有常驻管理员「潘强」在院里溜达，还没有其他老街坊派出小人。</div>`;
      } else {
        adminRoamersList.innerHTML = adminUgc.roamers.map((r) => {
          const st = ROAMER_STYLE_PRESETS[r.style] || ROAMER_STYLE_PRESETS.blue;
          const hiddenTag = r.hidden ? `<span class="gb-hidden-pill">已屏蔽</span>` : '';
          return `
            <article class="gb-item ${r.hidden ? 'is-hidden' : ''}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:${st.badgeBg};color:#fff;">🚶</span>
                  <strong class="gb-author-name">${escapeHtml(r.name)}</strong>
                  <span class="gb-contact-chip">${escapeHtml(st.label)}</span>
                  ${hiddenTag}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${escapeHtml(r.createdAt || '')}</span>
                  <button type="button" class="gb-hide-btn ${r.hidden ? 'is-restore' : ''}" data-ugc-hide="roamer:${escapeHtml(r.id)}">${r.hidden ? '恢复' : '屏蔽'}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="roamer:${escapeHtml(r.id)}">删除</button>
                </div>
              </div>
            </article>
          `;
        }).join('');
      }
    }
    renderAdminPinsList();
  }

  function renderAdminPinsList() {
    if (!adminPinsList || !getBuildingPins) return;
    const kw = (adminPinSearchInput ? adminPinSearchInput.value : '').trim().toLowerCase();
    const all = getBuildingPins();
    const filtered = kw
      ? all.filter((p) => (p.label || '').toLowerCase().includes(kw) || (p.name || '').toLowerCase().includes(kw) || (p.zone || '').toLowerCase().includes(kw))
      : all;
    if (!filtered.length) {
      adminPinsList.innerHTML = `<div class="gb-empty">${kw ? '没有匹配的建筑标签。' : '当前大院没有带气泡标签的建筑。'}</div>`;
      return;
    }
    adminPinsList.innerHTML = filtered.map((p) => {
      const hiddenTag = !p.visible ? `<span class="gb-hidden-pill">已删除/隐藏</span>` : '';
      return `
        <article class="gb-item ${!p.visible ? 'is-hidden' : ''}">
          <div class="gb-item-head">
            <div class="gb-author-row">
              <span class="gb-author-avatar" style="background:${p.visible ? '#fdebe7' : '#e6dfd1'};color:#b53f2c;">🏷️</span>
              <strong class="gb-author-name">${escapeHtml(p.label || p.name)}</strong>
              ${p.zone ? `<span class="gb-contact-chip">${escapeHtml(p.zone)}</span>` : ''}
              ${hiddenTag}
            </div>
            <div class="gb-item-meta">
              <button type="button" class="gb-loc-btn" data-locate-u="${p.u}" data-locate-v="${p.v}">定位</button>
              <button type="button" class="gb-hide-btn" data-pin-rename="${escapeHtml(p.id)}" data-pin-cur="${escapeHtml(p.label || p.name)}">改名</button>
              ${p.visible
                ? `<button type="button" class="gb-del-btn" data-pin-del="${escapeHtml(p.id)}">删除标签</button>`
                : `<button type="button" class="gb-hide-btn is-restore" data-pin-restore="${escapeHtml(p.id)}">恢复显示</button>`}
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  async function loadAll(silent = false) {
    try {
      const [gbRes, ugcRes] = await Promise.all([
        fetch('/api/guestbook', { headers: authHeaders(), cache: 'no-store' }),
        fetch('/api/ugc', { headers: authHeaders(), cache: 'no-store' })
      ]);
      const gbData = await gbRes.json();
      if (!gbRes.ok || !gbData.ok) throw new Error(gbData.error || '加载失败');
      isAdmin = Boolean(gbData.isAdmin);
      if (!isAdmin && adminToken) {
        adminToken = '';
        sessionStorage.removeItem(ADMIN_TOKEN_KEY);
      }
      messages = Array.isArray(gbData.messages) ? gbData.messages : [];

      if (ugcRes.ok) {
        const ugcData = await ugcRes.json();
        if (ugcData && ugcData.ok) {
          adminUgc = {
            homes: Array.isArray(ugcData.homes) ? ugcData.homes : [],
            props: Array.isArray(ugcData.props) ? ugcData.props : [],
            roamers: Array.isArray(ugcData.roamers) ? ugcData.roamers : []
          };
        }
      }

      updateAdminUI();
      renderList();
      if (isAdmin) renderAdminUgcLists();
    } catch (err) {
      if (!silent && showToast) showToast(`留言板加载失败：${err.message}`);
    }
  }

  async function submitMessage(e) {
    e.preventDefault();
    if (isSubmitting) return;
    const name = nameInput.value.trim();
    const content = contentInput.value.trim();
    if (!name) { showToast('请填写你的名字或称呼'); nameInput.focus(); return; }
    if (content.length < 2) { showToast('请至少写 2 个字'); contentInput.focus(); return; }

    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = '提交中…';
    try {
      const res = await fetch('/api/guestbook', {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ name, content })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || '提交失败');
      messages.unshift(data.message);
      nameInput.value = '';
      contentInput.value = '';
      renderList();
      showToast('留言成功！管理员看到后会为您回复');
    } catch (err) {
      showToast(`提交失败：${err.message}`);
    } finally {
      isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = '📮 发留言';
    }
  }

  async function handleAdminLogin() {
    const password = adminPwdInput.value.trim();
    if (!password) { showToast('请输入管理员口令'); adminPwdInput.focus(); return; }
    btnAdminLoginSubmit.disabled = true;
    try {
      const res = await fetch('/api/guestbook/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || '口令错误');
      adminToken = data.token;
      sessionStorage.setItem(ADMIN_TOKEN_KEY, adminToken);
      adminPwdInput.value = '';
      await loadAll(true);
      if (onAdminDataChanged) onAdminDataChanged();
      if (pendingAdminDefaultTab) {
        switchAdminTab(pendingAdminDefaultTab);
        pendingAdminDefaultTab = null;
      } else {
        switchAdminTab('homes');
      }
      showToast('管理员登录成功！已进入全院标签与内容管理界面');
    } catch (err) {
      showToast(err.message || '口令验证失败');
      adminPwdInput.select();
    } finally {
      btnAdminLoginSubmit.disabled = false;
    }
  }

  async function handleAdminLogout() {
    try { await fetch('/api/guestbook/admin/logout', { method: 'POST', headers: authHeaders() }); } catch {}
    adminToken = '';
    isAdmin = false;
    activeReplyId = null;
    sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    await loadAll(true);
    if (onAdminDataChanged) onAdminDataChanged();
    showToast('已退出管理员模式');
  }

  async function submitAdminReply(id, replyText) {
    const reply = String(replyText || '').trim();
    if (!reply) { showToast('请输入回复内容'); return; }
    try {
      const res = await fetch(`/api/guestbook/${encodeURIComponent(id)}/reply`, {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ reply })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || '回复失败');
      const idx = messages.findIndex((m) => m.id === id);
      if (idx >= 0) messages[idx] = data.message;
      activeReplyId = null;
      renderList();
      showToast('管理员回复已发布');
    } catch (err) {
      showToast(`回复失败：${err.message}`);
    }
  }

  async function toggleHideMessage(id) {
    try {
      const res = await fetch(`/api/guestbook/${encodeURIComponent(id)}/hide`, {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({})
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || '操作失败');
      const idx = messages.findIndex((m) => m.id === id);
      if (idx >= 0) messages[idx] = data.message;
      renderList();
      showToast(data.message.hidden ? '已屏蔽该留言（游客不可见，后台保留可恢复）' : '已恢复显示该留言');
    } catch (err) {
      showToast(`操作失败：${err.message}`);
    }
  }

  async function deleteMessage(id) {
    if (!window.confirm('确认彻底删除这条留言吗？')) return;
    try {
      const res = await fetch(`/api/guestbook/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: authHeaders()
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || '删除失败');
      messages = messages.filter((m) => m.id !== id);
      renderList();
      showToast('已彻底删除该留言');
    } catch (err) {
      showToast(`删除失败：${err.message}`);
    }
  }

  async function toggleHideUgc(kind, id) {
    try {
      const res = await fetch(`/api/ugc/${kind}/${encodeURIComponent(id)}/hide`, {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({})
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || '操作失败');
      const list = kind === 'home' ? adminUgc.homes : (kind === 'prop' ? adminUgc.props : adminUgc.roamers);
      const idx = list.findIndex((x) => x.id === id);
      if (idx >= 0) list[idx] = data.item;
      renderAdminUgcLists();
      if (onAdminDataChanged) onAdminDataChanged();
      showToast(data.item.hidden ? '已屏蔽该项（前台已隐藏，随时可恢复）' : '已恢复前台显示');
    } catch (err) {
      showToast(`操作失败：${err.message}`);
    }
  }

  async function deleteUgc(kind, id) {
    if (!window.confirm('确认彻底删除这条记录吗？删除后无法恢复。')) return;
    try {
      const res = await fetch(`/api/ugc/${kind}/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: authHeaders()
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || '删除失败');
      if (kind === 'home') adminUgc.homes = adminUgc.homes.filter((x) => x.id !== id);
      else if (kind === 'prop') adminUgc.props = adminUgc.props.filter((x) => x.id !== id);
      else adminUgc.roamers = adminUgc.roamers.filter((x) => x.id !== id);
      renderAdminUgcLists();
      if (onAdminDataChanged) onAdminDataChanged();
      showToast('已彻底删除');
    } catch (err) {
      showToast(`删除失败：${err.message}`);
    }
  }

  function open(initialTab = null) {
    if (!overlay) return;
    overlay.classList.add('open');
    loadAll(false).then(() => {
      if (isAdmin && initialTab) {
        switchAdminTab(initialTab);
      }
    });
  }

  function openAdminDesk(defaultTab = 'homes') {
    if (!overlay) return;
    overlay.classList.add('open');
    pendingAdminDefaultTab = defaultTab;
    loadAll(false).then(() => {
      if (isAdmin) {
        switchAdminTab(defaultTab);
        pendingAdminDefaultTab = null;
      } else if (adminLoginBar) {
        adminLoginBar.style.display = 'flex';
        if (adminPwdInput) adminPwdInput.focus();
      }
    });
  }

  function close() {
    if (!overlay) return;
    overlay.classList.remove('open');
    activeReplyId = null;
    pendingAdminDefaultTab = null;
    if (adminLoginBar) adminLoginBar.style.display = 'none';
  }

  // 事件绑定
  if (triggerBtn) triggerBtn.onclick = () => open('messages');
  if (adminDeskBtn) adminDeskBtn.onclick = () => openAdminDesk('homes');
  if (adminPinSearchInput) adminPinSearchInput.addEventListener('input', renderAdminPinsList);
  if (closeBtn) closeBtn.onclick = close;
  if (overlay) overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay && overlay.classList.contains('open')) close();
  });

  if (formEl) formEl.addEventListener('submit', submitMessage);
  adminTabBtns.forEach((b) => { b.onclick = () => switchAdminTab(b.dataset.adminTab); });

  if (btnToggleAdminLogin && adminLoginBar) {
    btnToggleAdminLogin.onclick = () => {
      const shown = adminLoginBar.style.display === 'flex';
      adminLoginBar.style.display = shown ? 'none' : 'flex';
      if (!shown && adminPwdInput) adminPwdInput.focus();
    };
  }
  if (btnAdminLoginCancel && adminLoginBar) btnAdminLoginCancel.onclick = () => { adminLoginBar.style.display = 'none'; };
  if (btnAdminLoginSubmit) btnAdminLoginSubmit.onclick = handleAdminLogin;
  if (adminPwdInput) {
    adminPwdInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); handleAdminLogin(); }
    });
  }
  if (btnAdminLogout) btnAdminLogout.onclick = handleAdminLogout;

  // 留言列表操作委托
  if (listWrap) {
    listWrap.addEventListener('click', (e) => {
      const openReplyBtn = e.target.closest('[data-open-reply]');
      if (openReplyBtn && isAdmin) {
        activeReplyId = openReplyBtn.getAttribute('data-open-reply');
        renderList();
        const ta = listWrap.querySelector(`[data-reply-input="${CSS.escape(activeReplyId)}"]`);
        if (ta) ta.focus();
        return;
      }
      if (e.target.closest('[data-reply-cancel]')) { activeReplyId = null; renderList(); return; }
      const saveBtn = e.target.closest('[data-reply-save]');
      if (saveBtn && isAdmin) {
        const id = saveBtn.getAttribute('data-reply-save');
        const ta = listWrap.querySelector(`[data-reply-input="${CSS.escape(id)}"]`);
        submitAdminReply(id, ta ? ta.value : '');
        return;
      }
      const hideBtn = e.target.closest('[data-hide-msg]');
      if (hideBtn && isAdmin) { toggleHideMessage(hideBtn.getAttribute('data-hide-msg')); return; }
      const delBtn = e.target.closest('[data-del-id]');
      if (delBtn && isAdmin) { deleteMessage(delBtn.getAttribute('data-del-id')); }
    });
  }

  // 管理员家庭标注 / 小物件 / 溜达小人 / 建筑标签列表操作委托
  [adminHomesList, adminPropsList, adminRoamersList, adminPinsList].forEach((container) => {
    if (!container) return;
    container.addEventListener('click', async (e) => {
      const locBtn = e.target.closest('[data-locate-u]');
      if (locBtn && onLocateUV) {
        const u = Number(locBtn.getAttribute('data-locate-u'));
        const v = Number(locBtn.getAttribute('data-locate-v'));
        close();
        onLocateUV(u, v);
        return;
      }
      const pinDelBtn = e.target.closest('[data-pin-del]');
      if (pinDelBtn && isAdmin && onDeleteBuildingPin) {
        const id = pinDelBtn.getAttribute('data-pin-del');
        if (!window.confirm('确认删除地图上的这个建筑气泡标签吗？（同步全院生效，随时可在后台恢复）')) return;
        const ok = await onDeleteBuildingPin(id);
        if (ok) {
          updateBadgeCount();
          renderAdminPinsList();
        }
        return;
      }
      const pinRestoreBtn = e.target.closest('[data-pin-restore]');
      if (pinRestoreBtn && isAdmin && onRestoreBuildingPin) {
        const id = pinRestoreBtn.getAttribute('data-pin-restore');
        const ok = await onRestoreBuildingPin(id);
        if (ok) {
          updateBadgeCount();
          renderAdminPinsList();
        }
        return;
      }
      const pinRenameBtn = e.target.closest('[data-pin-rename]');
      if (pinRenameBtn && isAdmin && onRenameBuildingPin) {
        const id = pinRenameBtn.getAttribute('data-pin-rename');
        const cur = pinRenameBtn.getAttribute('data-pin-cur') || '';
        const nextName = window.prompt('请输入新的建筑标签名称（1~20字）：', cur);
        if (nextName === null) return;
        const trimmed = nextName.trim();
        if (!trimmed || trimmed.length > 20) {
          showToast('标签名称需为 1~20 字');
          return;
        }
        const ok = await onRenameBuildingPin(id, trimmed);
        if (ok) {
          updateBadgeCount();
          renderAdminPinsList();
        }
        return;
      }
      const hideBtn = e.target.closest('[data-ugc-hide]');
      if (hideBtn && isAdmin) {
        const [kind, id] = hideBtn.getAttribute('data-ugc-hide').split(':');
        toggleHideUgc(kind, id);
        return;
      }
      const delBtn = e.target.closest('[data-ugc-del]');
      if (delBtn && isAdmin) {
        const [kind, id] = delBtn.getAttribute('data-ugc-del').split(':');
        deleteUgc(kind, id);
      }
    });
  });

  loadAll(true);
  return { open, openAdminDesk, close, reload: () => loadAll(true), refreshPins: renderAdminPinsList };
}
