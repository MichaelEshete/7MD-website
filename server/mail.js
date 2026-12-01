'use strict';
// New-enquiry notifications. Uses EmailJS when its keys are set, otherwise SMTP (nodemailer),
// otherwise none (enquiries are always saved either way).

const EMAILJS_URL = 'https://api.emailjs.com/api/v1.0/email/send';

/**
 * EmailJS, called from the server so the keys stay secret.
 * Needs "Allow EmailJS API for non-browser applications" switched on in EmailJS → Account → Security.
 */
function emailjs(cfg, fetchImpl = globalThis.fetch) {
  async function notify(e) {
    const r = await fetchImpl(EMAILJS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: cfg.serviceId,
        template_id: cfg.templateId,
        user_id: cfg.publicKey,
        accessToken: cfg.privateKey || undefined,
        template_params: {
          ref: String(e.id),
          name: e.name,
          org: e.org || '-',
          email: e.email,
          reply_to: e.email,
          interest: e.interest,
          message: e.message,
          page: e.page || '-',
          to_email: cfg.to || undefined,
        },
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!r.ok) {
      const text = (await r.text().catch(() => '')).slice(0, 200);
      throw new Error(`EmailJS answered ${r.status}: ${text}`);
    }
    return true;
  }
  return { enabled: true, provider: 'emailjs', notify };
}

function smtp(cfg) {
  const nodemailer = require('nodemailer');
  const transport = nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    auth: cfg.user ? { user: cfg.user, pass: cfg.pass } : undefined,
  });

  async function notify(e) {
    const lines = [
      `New enquiry #${e.id} from the 7MD website`,
      '',
      `Name:         ${e.name}`,
      `Organization: ${e.org || '-'}`,
      `Email:        ${e.email}`,
      `Interest:     ${e.interest}`,
      `Sent from:    ${e.page || '-'}`,
      '',
      e.message,
    ];
    await transport.sendMail({
      from: cfg.from,
      to: cfg.to,
      replyTo: { name: e.name, address: e.email },
      subject: `Enquiry about 7MD Corporation (${e.interest})`,
      text: lines.join('\n'),
    });
    return true;
  }
  return { enabled: true, provider: 'smtp', notify, verify: () => transport.verify() };
}

function create(cfg, log = console, fetchImpl) {
  const ej = cfg.emailjs || {};
  if (ej.serviceId && ej.templateId && ej.publicKey) {
    if (!ej.privateKey) log.warn('[mail] EMAILJS_PRIVATE_KEY is not set; EmailJS may refuse server requests if "Use Private Key" is on.');
    return emailjs({ ...ej, to: cfg.to }, fetchImpl);
  }
  if (cfg.host && cfg.to && cfg.from) return smtp(cfg);
  log.warn('[mail] No EmailJS or SMTP settings: enquiries are stored but no notification emails are sent.');
  return { enabled: false, provider: 'none', notify: async () => false };
}

module.exports = { create };
