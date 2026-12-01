'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

// Read settings from .env when present (Node 20.12+). Variables already set in the
// environment (e.g. by Docker's env_file) take precedence over the file.
const ENV_FILE = path.join(ROOT, '.env');
if (fs.existsSync(ENV_FILE) && typeof process.loadEnvFile === 'function') {
  process.loadEnvFile(ENV_FILE);
}

function bool(v, d) {
  if (v === undefined || v === '') return d;
  return /^(1|true|yes|on)$/i.test(v);
}

const env = process.env;

module.exports = {
  root: ROOT,
  // The built React app (npm run build).
  clientDist: path.resolve(ROOT, env.CLIENT_DIST || 'client/dist'),
  port: Number(env.PORT) || 3000,
  host: env.HOST || '0.0.0.0',
  production: env.NODE_ENV === 'production',
  // Number of reverse proxies in front of the app (Caddy/nginx/Render/Fly = 1).
  trustProxy: env.TRUST_PROXY === undefined ? 1 : Number(env.TRUST_PROXY) || env.TRUST_PROXY,
  mongoUri: env.MONGODB_URI || 'mongodb://127.0.0.1:27017/7md',
  // Public origin, e.g. https://7md.example. Used for social previews and the sitemap.
  // When empty, the origin of each request is used.
  siteUrl: (env.SITE_URL || '').replace(/\/+$/, ''),
  // Visitor IP addresses and browser details are erased from enquiries after this many days (0 keeps them).
  retentionDays: env.RETENTION_DAYS === undefined || env.RETENTION_DAYS === '' ? 90 : Math.max(0, Number(env.RETENTION_DAYS) || 0),

  admin: {
    user: env.ADMIN_USER || 'admin',
    password: env.ADMIN_PASSWORD || '',
    // Signs admin session cookies. When empty, a random one is made at start-up (sign-ins end on restart).
    sessionSecret: env.SESSION_SECRET || '',
    sessionHours: Number(env.SESSION_HOURS) || 12,
  },

  rateLimit: {
    windowMs: Number(env.RATE_LIMIT_WINDOW_MIN || 15) * 60 * 1000,
    max: Number(env.RATE_LIMIT_MAX || 5),
  },

  mail: {
    host: env.SMTP_HOST || '',
    port: Number(env.SMTP_PORT) || 587,
    secure: bool(env.SMTP_SECURE, Number(env.SMTP_PORT) === 465),
    user: env.SMTP_USER || '',
    pass: env.SMTP_PASS || '',
    from: env.MAIL_FROM || '',
    to: env.NOTIFY_TO || '',
    // EmailJS (https://www.emailjs.com). When these are set, they are used instead of SMTP.
    emailjs: {
      serviceId: env.EMAILJS_SERVICE_ID || '',
      templateId: env.EMAILJS_TEMPLATE_ID || '',
      publicKey: env.EMAILJS_PUBLIC_KEY || '',
      privateKey: env.EMAILJS_PRIVATE_KEY || '',
    },
  },
};
