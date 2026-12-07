// cloud/src/mailer.js — wysyłka maili Cloud (rejestracja / Tpay / powiadomienia)
// Jedyny transport: Polpo Mail SMTP (mx.polpomail.com).
// API publiczne bez zmian: sendMail({to, toName, subject, html, text, replyTo})
// Docs: https://polpomail.com/developers
const nodemailer = require("nodemailer")

const POLPO_TOKEN = process.env.POLPO_MAIL_TOKEN // personal access token, scope `send` (pm_…)
const POLPO_USER =
  process.env.POLPO_MAIL_USER ||
  process.env.MAIL_FROM_EMAIL ||
  "sekretariat@ceea.org.pl"
const POLPO_FROM =
  process.env.POLPO_FROM_EMAIL ||
  process.env.MAIL_FROM_EMAIL ||
  POLPO_USER
const POLPO_HOST = process.env.POLPO_SMTP_HOST || "mx.polpomail.com"
const POLPO_PORT = Number(process.env.POLPO_SMTP_PORT || 587)
const FROM_NAME = process.env.MAIL_FROM_NAME || "CEEA Poznań"
const LOGO_URL =
  process.env.LOGO_URL ||
  "https://panel.ceea.org.pl/images/logo-header-color-black.jpg"

let logoB64 = null
async function getLogoBase64() {
  if (logoB64) return logoB64
  try {
    const res = await fetch(LOGO_URL)
    if (!res.ok) return null
    logoB64 = Buffer.from(await res.arrayBuffer()).toString("base64")
  } catch {
    logoB64 = null // bez logo mail i tak się wyśle
  }
  return logoB64
}

let polpoTransport = null
function getPolpoTransport() {
  if (polpoTransport) return polpoTransport
  if (!POLPO_TOKEN) throw new Error("Brak POLPO_MAIL_TOKEN")
  // SMTP: mx.polpomail.com, 587 STARTTLS (lub 465 TLS); user = pełny adres, pass = token
  polpoTransport = nodemailer.createTransport({
    host: POLPO_HOST,
    port: POLPO_PORT,
    secure: POLPO_PORT === 465,
    auth: {
      user: POLPO_USER,
      pass: POLPO_TOKEN,
    },
  })
  return polpoTransport
}

async function sendViaPolpo({ to, toName, subject, html, text, replyTo }) {
  const transport = getPolpoTransport()
  const fromAddress = POLPO_FROM
  await transport.sendMail({
    from: `"${FROM_NAME}" <${fromAddress}>`,
    to: toName ? `"${toName}" <${to}>` : to,
    replyTo: replyTo || fromAddress,
    subject,
    html,
    text: text || "",
    ...(logoB64
      ? {
          attachments: [
            {
              filename: "logo.jpg",
              content: Buffer.from(logoB64, "base64"),
              cid: "ceea-logo",
              contentType: "image/jpeg",
            },
          ],
        }
      : {}),
  })
}

// ── Główna funkcja: wyłącznie Polpo Mail ──
async function sendMail(payload) {
  await getLogoBase64()
  return sendViaPolpo(payload)
}

module.exports = { sendMail, sendViaPolpo }
