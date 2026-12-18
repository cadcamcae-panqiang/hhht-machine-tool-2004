/**
 * 零外部依赖原生 Node SMTP 发信器（支持 SSL 465 与 STARTTLS 587，UTF-8 Base64 中文零乱码）
 * 配置方式（任选其一，优先级：环境变量 > 同目录 smtp.local.json）：
 *   SMTP_HOST / SMTP_PORT / SMTP_SECURE / SMTP_USER / SMTP_PASS / ADMIN_EMAIL / ADMIN_NAME
 */

const net = require('net');
const tls = require('tls');
const fs = require('fs');
const path = require('path');

const LOCAL_CFG_PATH = path.join(__dirname, 'smtp.local.json');

function loadMailConfig() {
  let fileCfg = {};
  try {
    if (fs.existsSync(LOCAL_CFG_PATH)) {
      fileCfg = JSON.parse(fs.readFileSync(LOCAL_CFG_PATH, 'utf8')) || {};
    }
  } catch (err) {
    console.warn('[SMTP] 读取 smtp.local.json 失败：', err.message);
  }

  const host = (process.env.SMTP_HOST || fileCfg.host || '').trim();
  const port = parseInt(process.env.SMTP_PORT || fileCfg.port || '465', 10);
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE !== 'false'
      : (fileCfg.secure !== undefined ? Boolean(fileCfg.secure) : port === 465);
  const user = (process.env.SMTP_USER || fileCfg.user || '').trim();
  const pass = (process.env.SMTP_PASS || fileCfg.pass || '').trim();
  const fromName = (process.env.SMTP_FROM_NAME || fileCfg.fromName || '呼和浩特机床附件厂3D记忆大院').trim();
  const toEmail = (process.env.ADMIN_EMAIL || fileCfg.toEmail || 'qiang.pan@cadcamcae.cn').trim();
  const toName = (process.env.ADMIN_NAME || fileCfg.toName || '潘强').trim();

  const enabled = Boolean(host && user && pass && toEmail);
  return { enabled, host, port, secure, user, pass, fromName, toEmail, toName };
}

function encodeHeaderUtf8(text) {
  return `=?UTF-8?B?${Buffer.from(String(text || ''), 'utf8').toString('base64')}?=`;
}

function buildMimeMessage({ fromName, fromEmail, toName, toEmail, subject, textBody }) {
  const b64Body = Buffer.from(textBody, 'utf8').toString('base64').replace(/.{76}/g, '$&\r\n');
  const lines = [
    `From: ${encodeHeaderUtf8(fromName)} <${fromEmail}>`,
    `To: ${encodeHeaderUtf8(toName)} <${toEmail}>`,
    `Subject: ${encodeHeaderUtf8(subject)}`,
    `Date: ${new Date().toUTCString()}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    b64Body
  ];
  return lines.join('\r\n');
}

function createLineReader(socket) {
  let buf = '';
  const waiters = [];
  let closedErr = null;

  const flush = () => {
    while (waiters.length > 0) {
      const idx = buf.indexOf('\r\n');
      if (idx < 0) break;
      const line = buf.slice(0, idx);
      buf = buf.slice(idx + 2);
      const { resolve } = waiters.shift();
      resolve(line);
    }
  };

  socket.on('data', (chunk) => {
    buf += chunk.toString('utf8');
    flush();
  });
  socket.on('error', (err) => {
    closedErr = err;
    while (waiters.length > 0) waiters.shift().reject(err);
  });
  socket.on('close', () => {
    if (!closedErr) closedErr = new Error('SMTP 连接已关闭');
    while (waiters.length > 0) waiters.shift().reject(closedErr);
  });

  const nextLine = () =>
    new Promise((resolve, reject) => {
      if (buf.includes('\r\n')) {
        const idx = buf.indexOf('\r\n');
        const line = buf.slice(0, idx);
        buf = buf.slice(idx + 2);
        return resolve(line);
      }
      if (closedErr) return reject(closedErr);
      waiters.push({ resolve, reject });
    });

  // 读取完整 SMTP 响应（兼容 250- 多行响应）
  const readResponse = async () => {
    const lines = [];
    while (true) {
      const line = await nextLine();
      lines.push(line);
      if (/^\d{3}\s/.test(line) || line.length < 4) {
        const code = parseInt(line.slice(0, 3), 10) || 0;
        return { code, text: lines.join('\n') };
      }
    }
  };

  return { readResponse };
}

async function sendSmtpMail({ subject, textBody }) {
  const cfg = loadMailConfig();
  if (!cfg.enabled) {
    return {
      ok: false,
      skipped: true,
      reason: '尚未配置发件邮箱 SMTP（请在项目根目录创建 smtp.local.json 或设置环境变量 SMTP_HOST/SMTP_USER/SMTP_PASS）'
    };
  }

  const timeoutMs = 15000;
  let socket = null;

  try {
    socket = await new Promise((resolve, reject) => {
      const onErr = (err) => reject(err);
      const s = cfg.secure
        ? tls.connect({ host: cfg.host, port: cfg.port, servername: cfg.host, timeout: timeoutMs }, () => {
            s.removeListener('error', onErr);
            resolve(s);
          })
        : net.connect({ host: cfg.host, port: cfg.port, timeout: timeoutMs }, () => {
            s.removeListener('error', onErr);
            resolve(s);
          });
      s.once('error', onErr);
      s.setTimeout(timeoutMs, () => s.destroy(new Error('SMTP 连接超时')));
    });

    let reader = createLineReader(socket);
    const sendCmd = async (cmd, expectedCodes) => {
      socket.write(cmd + '\r\n');
      const res = await reader.readResponse();
      if (expectedCodes && !expectedCodes.includes(res.code)) {
        throw new Error(`SMTP 命令失败 (${res.code}): ${res.text}`);
      }
      return res;
    };

    const greet = await reader.readResponse();
    if (greet.code !== 220) throw new Error(`SMTP 握手失败 (${greet.code}): ${greet.text}`);

    await sendCmd('EHLO hhht-community.local', [250]);

    // 587 / 25 端口按需升级 STARTTLS
    if (!cfg.secure) {
      const st = await sendCmd('STARTTLS', [220]);
      if (st.code === 220) {
        socket = await new Promise((resolve, reject) => {
          const ts = tls.connect({ socket, servername: cfg.host, timeout: timeoutMs }, () => resolve(ts));
          ts.once('error', reject);
        });
        reader = createLineReader(socket);
        await sendCmd('EHLO hhht-community.local', [250]);
      }
    }

    await sendCmd('AUTH LOGIN', [334]);
    await sendCmd(Buffer.from(cfg.user, 'utf8').toString('base64'), [334]);
    await sendCmd(Buffer.from(cfg.pass, 'utf8').toString('base64'), [235]);

    await sendCmd(`MAIL FROM:<${cfg.user}>`, [250]);
    await sendCmd(`RCPT TO:<${cfg.toEmail}>`, [250, 251]);
    await sendCmd('DATA', [354]);

    const mime = buildMimeMessage({
      fromName: cfg.fromName,
      fromEmail: cfg.user,
      toName: cfg.toName,
      toEmail: cfg.toEmail,
      subject,
      textBody
    });
    // 按 RFC 5321 对行首单点做透明转义
    const safeMime = mime.replace(/\r\n\./g, '\r\n..');
    socket.write(safeMime + '\r\n.\r\n');
    const dataRes = await reader.readResponse();
    if (dataRes.code !== 250) {
      throw new Error(`SMTP 投递失败 (${dataRes.code}): ${dataRes.text}`);
    }

    try { await sendCmd('QUIT', [221]); } catch {}
    socket.end();
    return { ok: true, to: cfg.toEmail };
  } catch (err) {
    if (socket) {
      try { socket.destroy(); } catch {}
    }
    return { ok: false, skipped: false, reason: err.message || 'SMTP 发送失败' };
  }
}

async function notifyNewGuestbookMessage(msg) {
  const cfg = loadMailConfig();
  const subject = `【老厂3D大院新留言】${msg.name} 发来一条留言`;
  const textBody = [
    `${cfg.toName} 您好：`,
    '',
    '「呼和浩特机床附件厂 · 记忆微缩 3D 社区」留言板收到一条新留言：',
    '',
    `• 留言姓名：${msg.name}`,
    `• 联系方式：${msg.contact}`,
    `• 提交时间：${msg.createdAt}`,
    `• 留言内容：`,
    msg.content,
    '',
    '----------------------------------------',
    '请打开 3D 社区右上角「💬 记忆留言板」→「🔑 管理员登录」进行官方回复。'
  ].join('\n');

  const res = await sendSmtpMail({ subject, textBody });
  if (res.ok) {
    console.log(`[SMTP] 已将新留言通知发送至 ${cfg.toEmail}`);
  } else if (res.skipped) {
    console.log(`[SMTP] 跳过自动发信（未配置 SMTP）：留言已保存在 data/guestbook.json`);
  } else {
    console.warn(`[SMTP] 新留言通知发送失败：${res.reason}`);
  }
  return res;
}

async function sendTestNotificationEmail() {
  const cfg = loadMailConfig();
  const subject = '【测试邮件】呼和浩特机床附件厂 3D 记忆大院留言板已连通';
  const textBody = [
    `${cfg.toName} 您好：`,
    '',
    '这是一封来自「呼和浩特机床附件厂 · 记忆微缩 3D 社区」留言板的自动测试邮件。',
    '看到这封信说明您的 SMTP 自动发信已配置成功，今后每当有老街坊在留言板提交新留言，系统都会自动把姓名、联系方式和留言内容发送到您的邮箱。'
  ].join('\n');
  return sendSmtpMail({ subject, textBody });
}

module.exports = {
  loadMailConfig,
  notifyNewGuestbookMessage,
  sendTestNotificationEmail
};
