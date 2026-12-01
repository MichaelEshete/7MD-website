'use strict';
const nodemailer = require('nodemailer');

function create(cfg, log = console) {
  const enabled = Boolean(cfg.host && cfg.to && cfg.from);
  if (!enabled) {
    log.warn('[mail] SMTP not configured: enquiries are stored but no notification emails are sent.');
    return { enabled: false, notify: async () => false };
  }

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

  return { enabled: true, notify, verify: () => transport.verify() };
}

module.exports = { create };
