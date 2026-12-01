'use strict';
const crypto = require('crypto');
const express = require('express');
const { Enquiry, STATUSES } = require('../models/Enquiry');
const { safeEqual, rateLimiter, parseCookies } = require('../util');

const COOKIE = 'md7_admin';
const PER_PAGE = 50;

function csvCell(v) {
  let s = v == null ? '' : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // stop spreadsheet formula injection
  return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

/** Signed, expiring session token: "<expiry>.<hmac>". No server-side session store needed. */
function tokens(secret) {
  const sign = (v) => crypto.createHmac('sha256', secret).update(v).digest('base64url');
  return {
    make: (hours) => { const exp = String(Date.now() + hours * 3600_000); return `${exp}.${sign(exp)}`; },
    check: (t) => {
      const [exp, mac] = String(t || '').split('.');
      return Boolean(exp && mac && safeEqual(mac, sign(exp)) && Number(exp) > Date.now());
    },
  };
}

module.exports = function adminRouter({ config, log = console }) {
  const r = express.Router();
  r.use((req, res, next) => { res.set('Cache-Control', 'no-store'); res.set('X-Robots-Tag', 'noindex'); next(); });

  if (!config.admin.password) {
    r.use((req, res) => res.status(503).json({ ok: false, error: 'The admin inbox is disabled. Set ADMIN_PASSWORD in the environment to enable it.' }));
    return r;
  }

  const secret = config.admin.sessionSecret || crypto.randomBytes(32).toString('hex');
  if (!config.admin.sessionSecret) log.warn('[admin] SESSION_SECRET is not set: admin sign-ins end when the server restarts.');
  const tok = tokens(secret);
  const cookieOpts = `Path=/api/admin; HttpOnly; SameSite=Strict${config.production ? '; Secure' : ''}`;

  // Reject cross-site requests that change things (the cookie is SameSite=Strict as well).
  function sameOrigin(req, res, next) {
    if (req.method === 'GET' || req.method === 'HEAD') return next();
    const src = req.get('origin') || req.get('referer');
    try {
      if (src && new URL(src).host === req.get('host')) return next();
    } catch (e) { /* fall through */ }
    res.status(403).json({ ok: false, error: 'Cross-site request refused.' });
  }
  r.use(sameOrigin);
  r.use(express.json({ limit: '4kb' }));

  const loginLimit = rateLimiter({ windowMs: 15 * 60_000, max: 10 }, (req, res) =>
    res.status(429).json({ ok: false, error: 'Too many sign-in attempts. Please try again later.' }));

  r.post('/login', loginLimit, (req, res) => {
    const { user = '', password = '' } = req.body || {};
    // Evaluate both comparisons so timing does not reveal which one failed.
    const okUser = safeEqual(user, config.admin.user);
    const okPass = safeEqual(password, config.admin.password);
    if (!(okUser && okPass)) return res.status(401).json({ ok: false, error: 'Wrong user name or password.' });
    res.set('Set-Cookie', `${COOKIE}=${tok.make(config.admin.sessionHours)}; Max-Age=${config.admin.sessionHours * 3600}; ${cookieOpts}`);
    res.json({ ok: true });
  });

  r.post('/logout', (req, res) => {
    res.set('Set-Cookie', `${COOKIE}=; Max-Age=0; ${cookieOpts}`);
    res.json({ ok: true });
  });

  // Everything below needs a valid session.
  r.use((req, res, next) => {
    if (tok.check(parseCookies(req.get('cookie'))[COOKIE])) return next();
    res.status(401).json({ ok: false, error: 'Please sign in.' });
  });

  r.get('/session', (req, res) => res.json({ ok: true, user: config.admin.user }));

  r.get('/enquiries', async (req, res, next) => {
    try {
      const s = String(req.query.status || 'new');
      const status = STATUSES.includes(s) ? s : null; // "all" or anything else: no status filter
      const q = String(req.query.q || '').trim().slice(0, 100);
      const filter = Enquiry.filter({ status, q });
      const [total, grouped] = await Promise.all([
        Enquiry.countDocuments(filter),
        Enquiry.aggregate([{ $group: { _id: '$status', n: { $sum: 1 } } }]),
      ]);
      const pages = Math.max(1, Math.ceil(total / PER_PAGE));
      const page = Math.min(Math.max(1, parseInt(req.query.p, 10) || 1), pages);
      const docs = await Enquiry.find(filter).sort({ createdAt: -1, _id: -1 }).skip((page - 1) * PER_PAGE).limit(PER_PAGE);
      res.json({
        ok: true, page, pages, total,
        counts: Object.fromEntries(grouped.map((g) => [g._id, g.n])),
        items: docs.map((d) => d.toAdmin()),
      });
    } catch (e) { next(e); }
  });

  const validId = (req, res, next) => {
    if (/^[a-f0-9]{24}$/i.test(req.params.id)) return next();
    res.status(400).json({ ok: false, error: 'Bad request.' });
  };

  r.patch('/enquiries/:id', validId, async (req, res, next) => {
    try {
      const status = req.body && req.body.status;
      if (!STATUSES.includes(status)) return res.status(400).json({ ok: false, error: 'Unknown status.' });
      const r2 = await Enquiry.updateOne({ _id: req.params.id }, { $set: { status } });
      if (!r2.matchedCount) return res.status(404).json({ ok: false, error: 'Not found.' });
      res.json({ ok: true });
    } catch (e) { next(e); }
  });

  r.delete('/enquiries/:id', validId, async (req, res, next) => {
    try {
      const r2 = await Enquiry.deleteOne({ _id: req.params.id });
      if (!r2.deletedCount) return res.status(404).json({ ok: false, error: 'Not found.' });
      res.json({ ok: true });
    } catch (e) { next(e); }
  });

  r.get('/enquiries.csv', async (req, res, next) => {
    try {
      const cols = ['ref', 'createdAt', 'status', 'name', 'org', 'email', 'interest', 'message', 'page', 'notified'];
      const docs = await Enquiry.find().sort({ createdAt: -1 });
      const lines = [cols.join(',')].concat(docs.map((d) => {
        const e = d.toAdmin();
        return cols.map((c) => csvCell(c === 'createdAt' ? e.createdAt.toISOString() : e[c])).join(',');
      }));
      res.set('Content-Disposition', `attachment; filename="7md-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`);
      res.type('text/csv').send('﻿' + lines.join('\r\n'));
    } catch (e) { next(e); }
  });

  return r;
};
