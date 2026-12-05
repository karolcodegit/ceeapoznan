// cloud/src/mailer.js — transport: Polpo Mail SMTP (primary) → MailerSend (fallback)
// Logo: JEDEN inline CID "ceea-logo" (ten sam co w panelu) – pobierane raz, cache'owane.
//
// Cutover: DNS może iść równolegle z deployem. Brak POLPO_MAIL_TOKEN / błąd SMTP
// → MailerSend (mail działa bez Polpo DNS). Docs: https://polpomail.com/developers
// Env keys aligned with panel (POLPO_*).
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
const MAILERSEND_API_KEY = process.env.MAILERSEND_API_KEY
const FROM_EMAIL = process.env.MAIL_FROM_EMAIL || "sekretariat@ceea.org.pl"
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

async function sendViaMailerSend({ to, toName, subject, html, text, replyTo }) {
  if (!MAILERSEND_API_KEY) throw new Error("Brak MAILERSEND_API_KEY")
  const res = await fetch("https://api.mailersend.com/v1/email", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${MAILERSEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: { email: FROM_EMAIL, name: FROM_NAME },
      to: [{ email: to, name: toName || to }],
      reply_to: [{ email: replyTo || FROM_EMAIL }],
      subject,
      html,
      text,
      ...(logoB64
        ? {
            attachments: [
              {
                content: logoB64,
                filename: "logo.jpg",
                disposition: "inline",
                id: "ceea-logo",
              },
            ],
          }
        : {}),
    }),
  })
  if (!res.ok) {
    const body = await res.text()
    throw new Error(`MailerSend ${res.status}: ${body}`)
  }
}

async function sendMail(payload) {
  await getLogoBase64()
  try {
    return await sendViaPolpo(payload)
  } catch (e) {
    console.warn(
      `⚠️ Polpo Mail nie powiódł się (${e.message}) – fallback do MailerSend`
    )
    return await sendViaMailerSend(payload)
  }
}

module.exports = { sendMail, sendViaPolpo, sendViaMailerSend }
