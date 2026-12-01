'use strict';
const fs = require('fs');
const path = require('path');
const express = require('express');
const helmet = require('helmet');
const compression = require('compression');
const enquiriesRouter = require('./routes/enquiries');
const adminRouter = require('./routes/admin');
const { esc } = require('./util');
const PAGES = require('../shared/pages.json');

const DAY = 24 * 60 * 60 * 1000;

/**
 * Fill the React app's index.html with the title, description and link-preview tags of one page.
 * Link previews (WhatsApp, LinkedIn, email) never run JavaScript, so this has to happen on the server.
 */
function renderShell(template, meta, url, base, noindex) {
  const title = esc(meta.title);
  const desc = esc(meta.description);
  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${desc}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${desc}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${esc(base + url)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${esc(base + url)}`)
    .replace(/(<meta property="og:image" content=")\//, `$1${esc(base)}/`);
  if (noindex) html = html.replace('</head>', '<meta name="robots" content="noindex">\n</head>');
  return html;
}

/**
 * `defer(promise)` keeps background work (notification emails) alive after the response is sent.
 * On a long-running server that needs nothing; on Vercel it is `waitUntil`.
 */
function createApp({ config, db, mail, log = console, defer = () => {} }) {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', config.trustProxy);

  app.use(helmet({
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        'default-src': ["'self'"],
        'script-src': ["'self'"],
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

  // Health check for load balancers / Docker: up only while MongoDB is reachable.
  app.get('/healthz', async (req, res) => {
    if (db.isUp() || (db.waitUntilUp && await db.waitUntilUp(3000))) return res.json({ ok: true });
    res.status(503).json({ ok: false });
  });

  // ---- API ----
  app.use('/api', async (req, res, next) => {
    if (db.isUp() || (db.waitUntilUp && await db.waitUntilUp())) return next();
    res.status(503).json({ ok: false, error: 'The service is starting up or temporarily unavailable. Please try again shortly.' });
  });
  app.use('/api/enquiries', enquiriesRouter({ config, mail, log, defer }));
  app.use('/api/admin', adminRouter({ config, log }));

  // Scheduled privacy clean-up (Vercel Cron calls this daily with "Authorization: Bearer $CRON_SECRET").
  app.get('/api/cron/scrub', async (req, res, next) => {
    const secret = process.env.CRON_SECRET;
    if (!secret || req.get('authorization') !== `Bearer ${secret}`) return res.status(401).json({ ok: false });
    try {
      const { Enquiry } = require('./models/Enquiry');
      const n = config.retentionDays > 0 ? await Enquiry.scrubOlderThan(config.retentionDays) : 0;
      res.json({ ok: true, scrubbed: n });
    } catch (e) { next(e); }
  });
  app.use('/api', (req, res) => res.status(404).json({ ok: false, error: 'Not found' }));

  // ---- React app ----
  const dist = config.clientDist;
  // On Vercel the build renames index.html to shell.html so the CDN never serves it unprocessed.
  const indexFile = ['shell.html', 'index.html'].map((f) => path.join(dist, f)).find((f) => fs.existsSync(f)) || path.join(dist, 'index.html');
  let template = null;
  const loadTemplate = () => {
    if (template && config.production) return template;
    try { template = fs.readFileSync(indexFile, 'utf8'); } catch (e) { template = null; }
    return template;
  };
  if (!loadTemplate()) log.warn(`[web] ${indexFile} not found: run "npm run build" (or use "npm run dev" on :5173).`);

  const origin = (req) => config.siteUrl || `${req.protocol}://${req.get('host')}`;

  // Old static-site addresses: /capital.html → /capital, /index.html → /
  app.get(/^\/([a-z0-9-]+)\.html$/, (req, res) => {
    const name = req.params[0];
    const to = name === 'index' ? '/' : `/${name}`;
    const qs = req.originalUrl.slice(req.path.length);
    res.redirect(301, to + qs);
  });

  // Vite's hashed bundles never change; the rest of public/ (images, fonts) changes rarely.
  app.use('/static', express.static(path.join(dist, 'static'), { immutable: true, maxAge: 365 * DAY, fallthrough: false }));
  app.use('/assets', express.static(path.join(dist, 'assets'), { maxAge: 30 * DAY }));

  app.get('/robots.txt', (req, res) => {
    res.set('Cache-Control', 'public, max-age=3600').type('text').send(
      `User-agent: *\nDisallow: /admin\nDisallow: /api/\nDisallow: /thanks\n\nSitemap: ${origin(req)}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req, res) => {
    const base = esc(origin(req));
    const urls = Object.entries(PAGES).filter(([p, m]) => p.startsWith('/') && !m.unlisted)
      .map(([p]) => `  <url><loc>${base}${p === '/' ? '/' : esc(p)}</loc></url>`);
    res.set('Cache-Control', 'public, max-age=3600').type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
  });

  app.get('/favicon.ico', (req, res) => res.redirect(301, '/assets/mark.svg'));

  // Every page is the React app; known routes answer 200, anything else 404 (React shows "not found").
  app.get('*', (req, res) => {
    const shell = loadTemplate();
    if (!shell) return res.status(503).type('text').send('The site has not been built yet. Run "npm run build".');
    const route = req.path.length > 1 ? req.path.replace(/\/+$/, '') : '/';
    const isAdmin = route === '/admin' || route.startsWith('/admin/');
    const meta = isAdmin ? PAGES['/admin'] : PAGES[route];
    const found = Boolean(meta);
    const m = meta || PAGES['404'];
    res.status(found ? 200 : 404)
      .set('Cache-Control', 'no-cache')
      .type('html')
      .send(renderShell(shell, m, found ? route : req.path, origin(req), Boolean(m.unlisted)));
  });

  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    if (err.status === 404 || err.statusCode === 404) return res.status(404).type('text').send('Not found');
    if (err.type === 'entity.too.large') return res.status(413).json({ ok: false, error: 'Your message is too long.' });
    if (err.type === 'entity.parse.failed') return res.status(400).json({ ok: false, error: 'The request could not be read.' });
    log.error(err);
    res.status(500).json({ ok: false, error: 'Something went wrong.' });
  });

  return app;
}

module.exports = { createApp };
