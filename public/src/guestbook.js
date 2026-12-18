/**
 * 老厂记忆留言板前端模块
 * 规则：
 * - 游客可填写「姓名」「联系方式」「留言」提交给管理员，也可查看大家留言与管理员的官方回复；
 * - 游客之间不能互相留言/回复，且彼此不可见对方联系方式；
 * - 仅管理员登录后可查看完整联系方式、对任意留言进行官方回答（新增/修改）或删除留言。
 */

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

export function createGuestbookController({ showToast }) {
  const triggerBtn = document.getElementById('btnOpenGuestbook');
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

  // 站长邮箱直联栏
  const adminNameEl = document.getElementById('gbAdminName');
  const adminEmailLink = document.getElementById('gbAdminEmailLink');
  const btnMailtoAdmin = document.getElementById('btnMailtoAdmin');
  const btnCopyAdminEmail = document.getElementById('btnCopyAdminEmail');
  const mailAutoStatusEl = document.getElementById('gbMailAutoStatus');
  const btnTestSmtpEmail = document.getElementById('btnTestSmtpEmail');

  // 游客表单区域
  const formEl = document.getElementById('gbForm');
  const nameInput = document.getElementById('gbName');
  const contactInput = document.getElementById('gbContact');
  const contentInput = document.getElementById('gbContent');
  const submitBtn = document.getElementById('gbSubmitBtn');

  // 列表区域
  const listWrap = document.getElementById('gbList');
  const listCountEl = document.getElementById('gbListCount');

  let adminToken = sessionStorage.getItem(ADMIN_TOKEN_KEY) || '';
  let isAdmin = false;
  let adminContact = { name: '潘强', email: 'qiang.pan@cadcamcae.cn' };
  let mailStatus = null;
  let messages = [];
  let activeReplyId = null;
  let isSubmitting = false;

  function authHeaders(extra = {}) {
    const headers = { ...extra };
    if (adminToken) {
      headers.Authorization = `Bearer ${adminToken}`;
    }
    return headers;
  }

  function updateAdminUI() {
    if (btnToggleAdminLogin) {
      btnToggleAdminLogin.style.display = isAdmin ? 'none' : 'inline-flex';
    }
    if (adminBadgeWrap) {
      adminBadgeWrap.style.display = isAdmin ? 'inline-flex' : 'none';
    }
    if (isAdmin && adminLoginBar) {
      adminLoginBar.style.display = 'none';
    }
    if (adminNameEl) adminNameEl.textContent = adminContact.name || '潘强';
    const mailtoHref = `mailto:${encodeURIComponent(adminContact.email)}?subject=${encodeURIComponent('【呼和浩特机床附件厂3D记忆大院】老街坊留言与资料提供')}`;
    if (adminEmailLink) {
      adminEmailLink.textContent = adminContact.email;
      adminEmailLink.href = mailtoHref;
    }
    if (btnMailtoAdmin) {
      btnMailtoAdmin.href = mailtoHref;
    }
    if (mailAutoStatusEl) {
      if (isAdmin && mailStatus) {
        mailAutoStatusEl.style.display = 'inline-flex';
        mailAutoStatusEl.classList.toggle('enabled', Boolean(mailStatus.enabled));
        if (mailStatus.kvBound === false) {
          mailAutoStatusEl.textContent = '待绑定 Cloudflare KV';
        } else {
          mailAutoStatusEl.textContent = mailStatus.enabled
            ? '自动提醒已开启'
            : (mailStatus.kvBound ? '自动提醒待配 RESEND_API_KEY' : '自动提醒待配置发件箱');
        }
      } else {
        mailAutoStatusEl.style.display = 'none';
      }
    }
    if (btnTestSmtpEmail) {
      btnTestSmtpEmail.style.display = isAdmin ? 'inline-flex' : 'none';
    }
  }

  function updateBadgeCount() {
    const count = messages.length;
    if (badgeEl) {
      badgeEl.textContent = count > 99 ? '99+' : String(count);
      badgeEl.style.display = count > 0 ? 'inline-flex' : 'none';
    }
    if (listCountEl) {
      listCountEl.textContent = `共 ${count} 条留言`;
    }
  }

  function renderList() {
    updateBadgeCount();
    if (!listWrap) return;

    if (messages.length === 0) {
      listWrap.innerHTML = `<div class="gb-empty">还没有留言，欢迎第一位老街坊留下记忆与线索！</div>`;
      return;
    }

    listWrap.innerHTML = messages
      .map((m) => {
        const contactChip = isAdmin
          ? `<span class="gb-contact-chip" title="仅管理员可见">📞 ${escapeHtml(m.contact || '未填')}</span>`
          : '';
        const deleteBtn = isAdmin
          ? `<button type="button" class="gb-del-btn" data-del-id="${escapeHtml(m.id)}" title="管理员删除该留言">删除</button>`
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
          replyBlock = `<div class="gb-wait-tip">⏳ 已收悉，等待管理员核实回复（游客之间不可互相回复）</div>`;
        }

        // 仅管理员登录态才渲染回复/编辑回复交互入口，游客端完全不生成任何互评按钮
        let adminActionHtml = '';
        if (isAdmin) {
          const isEditing = activeReplyId === m.id;
          if (isEditing) {
            adminActionHtml = `
              <div class="gb-admin-reply-form">
                <textarea class="gb-reply-textarea" data-reply-input="${escapeHtml(m.id)}" rows="2" maxlength="800" placeholder="输入管理员官方回答…">${escapeHtml(m.adminReply || '')}</textarea>
                <div class="gb-admin-reply-btns">
                  <button type="button" class="gb-reply-save-btn" data-reply-save="${escapeHtml(m.id)}">✅ 发布官方回复</button>
                  <button type="button" class="gb-reply-cancel-btn" data-reply-cancel="1">取消</button>
                </div>
              </div>
            `;
          } else {
            adminActionHtml = `
              <div class="gb-admin-actions">
                <button type="button" class="gb-open-reply-btn" data-open-reply="${escapeHtml(m.id)}">
                  ${m.adminReply ? '✏️ 修改管理员回复' : '✍️ 管理员回复'}
                </button>
              </div>
            `;
          }
        }

        return `
          <article class="gb-item" data-id="${escapeHtml(m.id)}">
            <div class="gb-item-head">
              <div class="gb-author-row">
                <span class="gb-author-avatar">${escapeHtml((m.name || '客').slice(0, 1))}</span>
                <strong class="gb-author-name">${escapeHtml(m.name)}</strong>
                ${contactChip}
              </div>
              <div class="gb-item-meta">
                <span class="gb-time">${escapeHtml(m.createdAt || '')}</span>
                ${deleteBtn}
              </div>
            </div>
            <div class="gb-item-content">${formatTextWithBreaks(m.content)}</div>
            ${replyBlock}
            ${adminActionHtml}
          </article>
        `;
      })
      .join('');
  }

  async function loadMessages(silent = false) {
    try {
      const res = await fetch('/api/guestbook', { headers: authHeaders() });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || '加载失败');
      isAdmin = Boolean(data.isAdmin);
      if (data.adminContact && data.adminContact.email) {
        adminContact = data.adminContact;
      }
      mailStatus = data.mailStatus || null;
      if (!isAdmin && adminToken) {
        adminToken = '';
        sessionStorage.removeItem(ADMIN_TOKEN_KEY);
      }
      messages = Array.isArray(data.messages) ? data.messages : [];
      updateAdminUI();
      renderList();
    } catch (err) {
      if (!silent && showToast) {
        showToast(`留言板加载失败：${err.message}`);
      }
    }
  }

  async function submitMessage(e) {
    e.preventDefault();
    if (isSubmitting) return;

    const name = nameInput.value.trim();
    const contact = contactInput.value.trim();
    const content = contentInput.value.trim();

    if (!name) {
      showToast('请先填写您的姓名或称呼');
      nameInput.focus();
      return;
    }
    if (contact.length < 3) {
      showToast('请填写有效的联系方式（手机号/微信号等，仅管理员可见）');
      contactInput.focus();
      return;
    }
    if (content.length < 2) {
      showToast('请至少输入 2 个字的留言内容');
      contentInput.focus();
      return;
    }

    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = '提交中…';

    try {
      const res = await fetch('/api/guestbook', {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ name, contact, content })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || '提交失败');

      messages.unshift(data.message);
      nameInput.value = '';
      contactInput.value = '';
      contentInput.value = '';
      renderList();
      showToast(
        data.emailQueued
          ? `留言提交成功！已自动邮件通知管理员 ${adminContact.name}`
          : '留言提交成功！管理员核实后将为您回复（也可点上方直接发邮件）'
      );
    } catch (err) {
      showToast(`提交失败：${err.message}`);
    } finally {
      isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = '📮 提交留言';
    }
  }

  async function handleAdminLogin() {
    const password = adminPwdInput.value.trim();
    if (!password) {
      showToast('请输入管理员口令');
      adminPwdInput.focus();
      return;
    }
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
      await loadMessages(true);
      showToast('管理员登录成功！现可查看联系方式并回复留言');
    } catch (err) {
      showToast(err.message || '管理员验证失败');
      adminPwdInput.select();
    } finally {
      btnAdminLoginSubmit.disabled = false;
    }
  }

  async function handleAdminLogout() {
    try {
      await fetch('/api/guestbook/admin/logout', {
        method: 'POST',
        headers: authHeaders()
      });
    } catch {
      // 忽略网络错误，直接清理本地会话
    }
    adminToken = '';
    isAdmin = false;
    activeReplyId = null;
    sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    await loadMessages(true);
    showToast('已退出管理员模式');
  }

  async function submitAdminReply(id, replyText) {
    const reply = String(replyText || '').trim();
    if (!reply) {
      showToast('请先输入管理员回复内容');
      return;
    }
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

  async function deleteMessage(id) {
    if (!window.confirm('确认删除这条留言吗？删除后无法恢复。')) return;
    try {
      const res = await fetch(`/api/guestbook/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: authHeaders()
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || '删除失败');
      messages = messages.filter((m) => m.id !== id);
      if (activeReplyId === id) activeReplyId = null;
      renderList();
      showToast('已删除该条留言');
    } catch (err) {
      showToast(`删除失败：${err.message}`);
    }
  }

  function open() {
    if (!overlay) return;
    overlay.classList.add('open');
    loadMessages(false);
  }

  function close() {
    if (!overlay) return;
    overlay.classList.remove('open');
    activeReplyId = null;
    if (adminLoginBar) adminLoginBar.style.display = 'none';
  }

  // 事件绑定
  if (triggerBtn) triggerBtn.onclick = open;
  if (closeBtn) closeBtn.onclick = close;
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) close();
    });
  }
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay && overlay.classList.contains('open')) {
      close();
    }
  });

  if (formEl) formEl.addEventListener('submit', submitMessage);

  if (btnToggleAdminLogin && adminLoginBar) {
    btnToggleAdminLogin.onclick = () => {
      const shown = adminLoginBar.style.display === 'flex';
      adminLoginBar.style.display = shown ? 'none' : 'flex';
      if (!shown && adminPwdInput) adminPwdInput.focus();
    };
  }
  if (btnAdminLoginCancel && adminLoginBar) {
    btnAdminLoginCancel.onclick = () => { adminLoginBar.style.display = 'none'; };
  }
  if (btnAdminLoginSubmit) btnAdminLoginSubmit.onclick = handleAdminLogin;
  if (adminPwdInput) {
    adminPwdInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleAdminLogin();
      }
    });
  }
  if (btnAdminLogout) btnAdminLogout.onclick = handleAdminLogout;

  // 一键复制站长邮箱
  if (btnCopyAdminEmail) {
    btnCopyAdminEmail.onclick = async () => {
      const email = adminContact.email || 'qiang.pan@cadcamcae.cn';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const inp = document.createElement('input');
          inp.value = email;
          document.body.appendChild(inp);
          inp.select();
          document.execCommand('copy');
          document.body.removeChild(inp);
        }
        showToast(`已复制管理员邮箱：${email}`);
      } catch {
        showToast(`管理员邮箱：${email}`);
      }
    };
  }

  // 管理员测试自动发信接口
  if (btnTestSmtpEmail) {
    btnTestSmtpEmail.onclick = async () => {
      btnTestSmtpEmail.disabled = true;
      btnTestSmtpEmail.textContent = '发送中…';
      try {
        const res = await fetch('/api/guestbook/admin/test-email', {
          method: 'POST',
          headers: authHeaders()
        });
        const data = await res.json();
        if (res.ok && data.ok) {
          showToast(`✅ 测试邮件已成功发往 ${data.to}！`);
        } else {
          showToast(data.error || '请先配置 smtp.local.json 发件箱授权码');
        }
      } catch (err) {
        showToast(`测试发信失败：${err.message}`);
      } finally {
        btnTestSmtpEmail.disabled = false;
        btnTestSmtpEmail.textContent = '📨 测试发信';
      }
    };
  }

  // 事件委托处理管理员回复/删除按钮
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

      const cancelBtn = e.target.closest('[data-reply-cancel]');
      if (cancelBtn) {
        activeReplyId = null;
        renderList();
        return;
      }

      const saveBtn = e.target.closest('[data-reply-save]');
      if (saveBtn && isAdmin) {
        const id = saveBtn.getAttribute('data-reply-save');
        const ta = listWrap.querySelector(`[data-reply-input="${CSS.escape(id)}"]`);
        submitAdminReply(id, ta ? ta.value : '');
        return;
      }

      const delBtn = e.target.closest('[data-del-id]');
      if (delBtn && isAdmin) {
        const id = delBtn.getAttribute('data-del-id');
        deleteMessage(id);
      }
    });
  }

  // 启动时静默预拉一次数量角标
  loadMessages(true);

  return { open, close, reload: () => loadMessages(true) };
}
