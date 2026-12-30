/**
 * Vercel Serverless Function: POST /api/inquiry
 * Sends Muxu website integrated inquiry form submissions to muxu.studio13@gmail.com.
 *
 * Supported providers (checked in order):
 * 1. Gmail SMTP (nodemailer) — set GMAIL_APP_PASSWORD (and optionally GMAIL_USER)
 * 2. Resend HTTPS API        — set RESEND_API_KEY (and optionally RESEND_FROM_EMAIL)
 *
 * Optional env var:
 * - INQUIRY_TO_EMAIL (defaults to muxu.studio13@gmail.com)
 */

const DEFAULT_TO_EMAIL = "muxu.studio13@gmail.com";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_SHORT_LEN = 200;
const MAX_LONG_LEN = 4000;

function sanitizeText(value, maxLen = MAX_SHORT_LEN) {
  if (value === null || value === undefined) return "";
  return String(value).replace(/\r\n/g, "\n").trim().slice(0, maxLen);
}

function sanitizeHeader(value, maxLen = 180) {
  return sanitizeText(value, maxLen).replace(/[\r\n]+/g, " ");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizeList(value, maxItems = 30) {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => sanitizeText(item, 300))
    .filter(Boolean)
    .slice(0, maxItems);
}

function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch {
      return null;
    }
  }
  return typeof req.body === "object" ? req.body : {};
}

function buildEmailContent(payload) {
  const {
    clientName,
    clientEmail,
    clientSocial,
    eventType,
    eventDate,
    guestCount,
    services,
    selectedItems,
    bundleEligible,
    visitNeed,
    visitDate,
    visitSlot,
    eventNotes,
    lang,
    summaryText,
  } = payload;

  const badge = bundleEligible ? "【符合設計 × 印刷 × 場地三合一優惠】" : "";
  const subject = sanitizeHeader(
    `[Muxu 整合需求] ${clientName}｜${eventType}${bundleEligible ? "（三合一優惠）" : ""}`,
    160
  );

  const rows = [
    ["聯絡人姓名／稱呼", clientName],
    ["電子郵件 Email", clientEmail],
    ["IG 帳號／LINE ID", clientSocial || "未填寫"],
    ["活動內容／專案類型", eventType],
    ["預計活動日期／交件區間", eventDate || "未填寫"],
    ["預計參與人數", guestCount || "未填寫"],
    ["服務需求選擇", services.join("、")],
    [
      "已加入的設計／印刷項目",
      selectedItems.length ? selectedItems.join("\n") : "無",
    ],
    ["線下場勘諮詢預約", visitNeed || "未填寫"],
    ["希望場勘日期", visitDate || "未填寫"],
    ["希望場勘時段", visitSlot || "未填寫"],
    ["表單語系", lang || "zh-Hant"],
    ["活動說明與其他備註", eventNotes || "無"],
  ];

  const textParts = [
    `Muxu 沐序工作室 — 收到新的整合需求表單`,
    badge,
    `----------------------------------------`,
    ...rows.map(([label, val]) => `${label}：\n${val}\n`),
  ];

  if (summaryText) {
    textParts.push(`----------------------------------------`);
    textParts.push(`前端產生之摘要全文：\n${summaryText}`);
  }

  const text = textParts.filter(Boolean).join("\n");

  const tableRowsHtml = rows
    .map(
      ([label, val]) => `
        <tr>
          <th style="text-align:left;vertical-align:top;padding:10px 14px;border:1px solid #e5e7eb;background:#f9fafb;color:#374151;font-size:13px;width:190px;white-space:nowrap;">${escapeHtml(label)}</th>
          <td style="vertical-align:top;padding:10px 14px;border:1px solid #e5e7eb;color:#111827;font-size:14px;white-space:pre-line;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="zh-Hant">
<body style="margin:0;padding:24px;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans TC',sans-serif;color:#111827;">
  <div style="max-width:680px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
    <div style="padding:20px 24px;background:#111827;color:#ffffff;">
      <p style="margin:0 0 4px;font-size:12px;letter-spacing:0.12em;opacity:0.8;">MUXU STUDIO · INTEGRATED INQUIRY</p>
      <h1 style="margin:0;font-size:20px;font-weight:600;">收到新的客戶整合需求與場勘預約</h1>
      ${
        bundleEligible
          ? `<p style="margin:12px 0 0;display:inline-block;padding:4px 10px;border-radius:999px;background:#f59e0b;color:#111827;font-size:12px;font-weight:700;">符合「設計 × 印刷 × 場地」三合一組合優惠</p>`
          : ""
      }
    </div>
    <div style="padding:24px;">
      <table style="width:100%;border-collapse:collapse;">
        ${tableRowsHtml}
      </table>
      ${
        summaryText
          ? `<div style="margin-top:20px;padding:14px 16px;background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;">
               <p style="margin:0 0 8px;font-size:12px;font-weight:600;color:#4b5563;">原始需求摘要</p>
               <pre style="margin:0;font-family:inherit;font-size:13px;line-height:1.6;white-space:pre-wrap;color:#1f2937;">${escapeHtml(summaryText)}</pre>
             </div>`
          : ""
      }
      <p style="margin:20px 0 0;font-size:12px;color:#6b7280;">直接回覆此封信件即可聯絡客戶：${escapeHtml(clientEmail)}</p>
    </div>
  </div>
</body>
</html>`;

  return { subject, text, html };
}

function cleanEnvValue(value, { stripSpaces = false } = {}) {
  if (value === null || value === undefined) return "";
  let cleaned = String(value).trim();
  if (
    cleaned.length >= 2 &&
    ((cleaned.startsWith('"') && cleaned.endsWith('"')) ||
      (cleaned.startsWith("'") && cleaned.endsWith("'")))
  ) {
    cleaned = cleaned.slice(1, -1).trim();
  }
  return stripSpaces ? cleaned.replace(/\s+/g, "") : cleaned;
}

function classifySendError(provider, err) {
  const prefix = provider === "gmail-smtp" ? "GMAIL" : "RESEND";
  if (err?.code === "MODULE_NOT_FOUND") return `${prefix}_MODULE_NOT_FOUND`;
  if (provider === "gmail-smtp") {
    if (err?.code === "EAUTH" || err?.responseCode === 535 || err?.responseCode === 534) {
      return "GMAIL_AUTH";
    }
    if (
      ["ECONNECTION", "ETIMEDOUT", "ESOCKET", "ENOTFOUND", "ECONNREFUSED", "EHOSTUNREACH"].includes(
        err?.code
      )
    ) {
      return "GMAIL_CONNECT";
    }
    const rawCode = String(err?.code || err?.responseCode || "ERROR")
      .toUpperCase()
      .replace(/[^A-Z0-9_]/g, "")
      .slice(0, 24);
    return `GMAIL_${rawCode || "ERROR"}`;
  }
  if (err?.status) return `RESEND_${err.status}`;
  if (err?.name === "TimeoutError" || err?.name === "AbortError") {
    return "RESEND_TIMEOUT";
  }
  return "RESEND_ERROR";
}

async function sendViaGmailSmtp({ user, pass, to, replyTo, subject, text, html }) {
  const nodemailer = require("nodemailer");
  const safeUser = sanitizeHeader(user, 200);
  const safeTo = sanitizeHeader(to, 200);
  const safeReplyTo = sanitizeHeader(replyTo, 200);

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
    auth: { user: safeUser, pass },
  });

  const info = await transporter.sendMail({
    from: { name: "Muxu 網站整合需求表單", address: safeUser },
    to: safeTo,
    replyTo: safeReplyTo || undefined,
    subject,
    text,
    html,
  });

  return { provider: "gmail-smtp", id: info.messageId || null };
}

async function sendViaResend({ apiKey, from, to, replyTo, subject, text, html }) {
  const safeTo = sanitizeHeader(to, 200);
  const safeReplyTo = sanitizeHeader(replyTo, 200);
  const payload = {
    from: sanitizeHeader(from, 200),
    to: [safeTo],
    subject,
    text,
    html,
  };
  if (safeReplyTo) payload.reply_to = safeReplyTo;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal: typeof AbortSignal !== "undefined" && AbortSignal.timeout
      ? AbortSignal.timeout(10000)
      : undefined,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const err = new Error(data?.message || `Resend HTTP ${response.status}`);
    err.status = response.status;
    throw err;
  }

  return { provider: "resend", id: data?.id || null };
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "OPTIONS") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const raw = parseBody(req);
  if (raw === null) {
    return res.status(400).json({ ok: false, error: "Invalid JSON payload" });
  }

  // Honeypot field: silently pretend success for bots.
  if (sanitizeText(raw.website || raw._gotcha, 100)) {
    return res.status(200).json({ ok: true });
  }

  const payload = {
    clientName: sanitizeText(raw.clientName, MAX_SHORT_LEN),
    clientEmail: sanitizeText(raw.clientEmail, MAX_SHORT_LEN),
    clientSocial: sanitizeText(raw.clientSocial, MAX_SHORT_LEN),
    eventType: sanitizeText(raw.eventType, MAX_SHORT_LEN),
    eventDate: sanitizeText(raw.eventDate, 60),
    guestCount: sanitizeText(raw.guestCount, 120),
    services: normalizeList(raw.services, 20),
    selectedItems: normalizeList(raw.selectedItems, 40),
    bundleEligible: Boolean(raw.bundleEligible),
    visitNeed: sanitizeText(raw.visitNeed, MAX_SHORT_LEN),
    visitDate: sanitizeText(raw.visitDate, 60),
    visitSlot: sanitizeText(raw.visitSlot, 120),
    eventNotes: sanitizeText(raw.eventNotes, MAX_LONG_LEN),
    lang: sanitizeText(raw.lang, 20),
    summaryText: sanitizeText(raw.summaryText, MAX_LONG_LEN),
  };

  if (!payload.clientName) {
    return res.status(400).json({ ok: false, error: "請填寫聯絡人姓名或稱呼。" });
  }
  if (!payload.clientEmail || !EMAIL_REGEX.test(payload.clientEmail)) {
    return res.status(400).json({ ok: false, error: "請填寫有效的電子郵件地址。" });
  }
  if (!payload.eventType) {
    return res.status(400).json({ ok: false, error: "請選擇活動內容或專案類型。" });
  }
  if (payload.services.length === 0) {
    return res.status(400).json({ ok: false, error: "請至少勾選一項服務需求。" });
  }

  const gmailUser = cleanEnvValue(process.env.GMAIL_USER) || DEFAULT_TO_EMAIL;
  const gmailPass = cleanEnvValue(process.env.GMAIL_APP_PASSWORD, { stripSpaces: true });
  const resendApiKey = cleanEnvValue(process.env.RESEND_API_KEY, { stripSpaces: true });
  const resendFrom =
    cleanEnvValue(process.env.RESEND_FROM_EMAIL) || "Muxu Website <onboarding@resend.dev>";

  const providers = [];
  if (gmailPass) {
    providers.push({
      name: "gmail-smtp",
      send: (mail) => sendViaGmailSmtp({ user: gmailUser, pass: gmailPass, ...mail }),
    });
  }
  if (resendApiKey) {
    providers.push({
      name: "resend",
      send: (mail) => sendViaResend({ apiKey: resendApiKey, from: resendFrom, ...mail }),
    });
  }

  if (providers.length === 0) {
    return res.status(500).json({
      ok: false,
      code: "MISSING_ENV",
      error: "寄信服務尚未設定（請於 Vercel 環境變數新增 GMAIL_APP_PASSWORD 或 RESEND_API_KEY）。",
    });
  }

  const rawTo = cleanEnvValue(process.env.INQUIRY_TO_EMAIL) || DEFAULT_TO_EMAIL;
  const to = EMAIL_REGEX.test(rawTo) ? rawTo : DEFAULT_TO_EMAIL;
  const emailContent = buildEmailContent(payload);
  const errorCodes = [];

  for (const provider of providers) {
    try {
      const result = await provider.send({
        to,
        replyTo: payload.clientEmail,
        ...emailContent,
      });

      return res.status(200).json({
        ok: true,
        provider: result.provider,
        messageId: result.id,
      });
    } catch (err) {
      const code = classifySendError(provider.name, err);
      errorCodes.push(code);
      console.error("[/api/inquiry] send failed:", {
        provider: provider.name,
        code,
        status: err?.status || null,
        responseCode: err?.responseCode || null,
        command: err?.command || null,
        message: err?.message || String(err),
      });
    }
  }

  const codeLabel = errorCodes.join(", ");
  return res.status(502).json({
    ok: false,
    code: codeLabel,
    error: `信件發送失敗，請稍後再試或改以 IG 私訊 @muxu.tw 聯繫。（代碼：${codeLabel}）`,
  });
};
