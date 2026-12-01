'use strict';
const fs = require('fs');
const path = require('path');
const express = require('express');
const helmet = require('helmet');
const compression = require('compression');
const adminRouter = require('./admin');
const { esc } = require('./util');

const INTERESTS = ['Investment', 'Partnership', 'Agribusiness', 'Real estate', 'Community programs', 'Something else'];
const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;
const LIMITS = { name: 120, org: 160, email: 254, message: 5000 };

// SHA-256 of the one inline <script> each page carries (adds the "motion" class).
const INLINE_SCRIPT_HASH = "'sha256-1kKkY//s+MiJgWSDxe+VGefI/l1Nv3YYFcl/gp7cHvE='";

function clean(v, max) {
  if (typeof v !== 'string') return '';
  return v.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max + 1);
}

function validate(body) {
  const d = {
    name: clean(body.name, LIMITS.name).replace(/\n/g, ' '),
    org: clean(body.org, LIMITS.org).replace(/\n/g, ' '),
    email: clean(body.email, LIMITS.email).replace(/\n/g, ''),
    interest: clean(body.interest, 40),
    message: clean(body.message, LIMITS.message),
    page: clean(body.page, 200).replace(/\n/g, ''),
  };
  const errors = {};
  if (!d.name) errors.name = 'Please enter your name.';
  else if (d.name.length > LIMITS.name) errors.name = `Please keep your name under ${LIMITS.name} characters.`;
  if (d.org.length > LIMITS.org) errors.org = `Please keep the organization under ${LIMITS.org} characters.`;
  if (!d.email) errors.email = 'Please enter your email address.';
  else if (d.email.length > LIMITS.email || !EMAIL_RE.test(d.email)) errors.email = 'Please enter a valid email address.';
  if (!INTERESTS.includes(d.interest)) d.interest = 'Something else';
  if (!d.message) errors.message = 'Please write a short message.';
  else if (d.message.length > LIMITS.message) errors.message = `Please keep your message under ${LIMITS.message} characters.`;
  return { data: d, errors };
}

function rateLimiter({ windowMs, max }) {
  const hits = new Map();
  setInterval(() => {
    const cutoff = Date.now() - windowMs;
    for (const [k, arr] of hits) {
      const kept = arr.filter((t) => t > cutoff);
      if (kept.length) hits.set(k, kept); else hits.delete(k);
    }
  }, Math.min(windowMs, 60_000)).unref();
  return function (req, res, next) {
    const now = Date.now();
    const arr = (hits.get(req.ip) || []).filter((t) => t > now - windowMs);
    if (arr.length >= max) {
      res.set('Retry-After', String(Math.ceil((arr[0] + windowMs - now) / 1000)));
      return reply(req, res, 429, { ok: false, error: 'Too many enquiries from this connection. Please try again later.' });
    }
    arr.push(now);
    hits.set(req.ip, arr);
    next();
  };
}

function wantsJson(req) {
  return req.is('application/json') || (req.get('accept') || '').includes('application/json');
}

// No-JS form posts get a plain page back instead of JSON.
function reply(req, res, status, payload) {
  if (wantsJson(req)) return res.status(status).json(payload);
  if (payload.ok) return res.redirect(303, '/thanks.html');
  const msgs = payload.errors ? Object.values(payload.errors) : [payload.error];
  let back = '/#contact';
  try {
    const ref = new URL(req.get('referer') || '');
    if (ref.host === req.get('host')) back = ref.pathname + '#contact';
  } catch (e) { /* no usable referer */ }
  res.status(status).type('html').send(`<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Enquiry not sent · 7MD Corporation</title>
<link rel="stylesheet" href="/css/site.css"></head><body><main id="main" class="sec"><div class="wrap" style="max-width:640px;padding-block:64px">
<h1>Your enquiry was not sent</h1><ul>${msgs.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>
<p><a class="btn primary" href="${esc(back)}">Go back and try again</a></p></div></main></body></html>`);
}

function createApp({ config, db, mail, log = console }) {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', config.trustProxy);

  app.use(helmet({
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        'default-src': ["'self'"],
        'script-src': ["'self'", INLINE_SCRIPT_HASH],
        'style-src': ["'self'", "'unsafe-inline'"],
        'img-src': ["'self'", 'data:'],
        'font-src': ["'self'"],
        'connect-src': ["'self'"],
        'form-action': ["'self'"],
        'frame-ancestors': ["'none'"],
        'upgrade-insecure-requests': config.production ? [] : null,
      },
    },
    hsts: config.production ? { maxAge: 31536000, includeSubDomains: true } : false,
    crossOriginEmbedderPolicy: false,
  }));
  app.use(compression());

  // Health check for load balancers / Docker.
  app.get('/healthz', (req, res) => {
    try { db.raw.prepare('SELECT 1').get(); res.json({ ok: true }); }
    catch (e) { res.status(503).json({ ok: false }); }
  });

  // ---- Enquiry API ----
  const limiter = rateLimiter(config.rateLimit);
  app.post('/api/enquiries',
    express.json({ limit: '20kb' }),
    express.urlencoded({ extended: false, limit: '20kb' }),
    (req, res, next) => {
      // Honeypot: real visitors never see or fill the "website" field. Pretend success.
      if (req.body && typeof req.body.website === 'string' && req.body.website.trim() !== '') {
        return reply(req, res, 201, { ok: true });
      }
      next();
    },
    limiter,
    async (req, res) => {
      const { data, errors } = validate(req.body || {});
      if (Object.keys(errors).length) return reply(req, res, 422, { ok: false, errors });

      let id;
      try {
        id = db.insert({ ...data, org: data.org || null, page: data.page || null, ip: req.ip, user_agent: (req.get('user-agent') || '').slice(0, 300) });
      } catch (e) {
        log.error('[enquiries] insert failed', e);
        return reply(req, res, 500, { ok: false, error: 'We could not save your enquiry. Please try again shortly.' });
      }

      reply(req, res, 201, { ok: true, id });

      // Notify after responding so a slow SMTP server never delays the visitor.
      if (mail.enabled) {
        mail.notify({ id, ...data })
          .then(() => db.markNotified(id))
          .catch((e) => log.error(`[mail] notification for enquiry #${id} failed:`, e.message));
      }
    });

  app.use('/api', (req, res) => res.status(404).json({ ok: false, error: 'Not found' }));

  // ---- Admin inbox ----
  app.use('/admin', adminRouter({ config, db }));

  // ---- Static site ----
  const root = config.root;
  const day = 24 * 60 * 60;
  const pages = new Set(fs.readdirSync(root).filter((f) => f.endsWith('.html')));

  app.use('/css', express.static(path.join(root, 'css'), { maxAge: day * 1000 }));
  app.use('/js', express.static(path.join(root, 'js'), { maxAge: day * 1000 }));
  app.use('/assets', express.static(path.join(root, 'assets'), { maxAge: 30 * day * 1000 }));

  // Pages left out of the sitemap and marked noindex.
  const UNLISTED = new Set(['404.html', 'thanks.html']);

  function origin(req) {
    return config.siteUrl || `${req.protocol}://${req.get('host')}`;
  }

  // Link previews (WhatsApp, LinkedIn, email clients) need absolute URLs. The HTML files carry
  // root-relative ones so they also work as plain static files; the server completes them here.
  const ABS_ATTR = /(<(?:meta (?:property|name)="(?:og:url|og:image|twitter:image)" content|link rel="canonical" href)=")\/(?!\/)/g;

  async function sendPage(name, req, res, status = 200) {
    let html;
    try { html = await fs.promises.readFile(path.join(root, name), 'utf8'); }
    catch (e) { return res.status(404).type('text').send('Not found'); }
    const base = esc(origin(req));
    html = html.replace(ABS_ATTR, (m, pre) => `${pre}${base}/`);
    res.status(status).set('Cache-Control', 'no-cache').type('html').send(html);
  }
  app.get('/', (req, res) => sendPage('index.html', req, res));
  app.get('/:page', (req, res, next) => {
    let p = req.params.page;
    if (!p.endsWith('.html')) p += '.html'; // allow /capital as well as /capital.html
    if (pages.has(p) && p !== '404.html') return sendPage(p, req, res);
    next();
  });

  app.get('/robots.txt', (req, res) => {
    res.set('Cache-Control', 'public, max-age=3600').type('text').send(
      `User-agent: *\nDisallow: /admin\nDisallow: /api/\nDisallow: /thanks.html\n\nSitemap: ${origin(req)}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req, res) => {
    const base = esc(origin(req));
    const urls = [...pages].filter((p) => !UNLISTED.has(p)).sort((a, b) => (a === 'index.html' ? -1 : b === 'index.html' ? 1 : a.localeCompare(b)))
      .map((p) => {
        const mod = fs.statSync(path.join(root, p)).mtime.toISOString().slice(0, 10);
        return `  <url><loc>${base}/${p === 'index.html' ? '' : esc(p)}</loc><lastmod>${mod}</lastmod></url>`;
      });
    res.set('Cache-Control', 'public, max-age=3600').type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
  });

  app.get('/favicon.ico', (req, res) => res.redirect(301, '/assets/mark.svg'));

  app.use((req, res) => {
    if (pages.has('404.html')) return sendPage('404.html', req, res, 404);
    res.status(404).type('text').send('Not found');
  });

  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    if (err.type === 'entity.too.large') return reply(req, res, 413, { ok: false, error: 'Your message is too long.' });
    if (err.type === 'entity.parse.failed') return reply(req, res, 400, { ok: false, error: 'The request could not be read.' });
    log.error(err);
    res.status(500).type('text').send('Something went wrong.');
  });

  return app;
}

module.exports = { createApp, validate, INTERESTS };
