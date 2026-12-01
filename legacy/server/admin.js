'use strict';
const express = require('express');
const { esc, safeEqual } = require('./util');

const STATUSES = ['new', 'replied', 'archived'];

function basicAuth(user, password) {
  return function (req, res, next) {
    const h = req.get('authorization') || '';
    const [scheme, encoded] = h.split(' ');
    if (scheme === 'Basic' && encoded) {
      const raw = Buffer.from(encoded, 'base64').toString('utf8');
      const i = raw.indexOf(':');
      if (i > -1 && safeEqual(raw.slice(0, i), user) & safeEqual(raw.slice(i + 1), password)) return next();
    }
    res.set('WWW-Authenticate', 'Basic realm="7MD enquiries", charset="UTF-8"');
    res.status(401).type('text').send('Authentication required.');
  };
}

// Reject cross-site form posts (basic-auth credentials are sent automatically by browsers).
function sameOrigin(req, res, next) {
  const src = req.get('origin') || req.get('referer');
  try {
    if (src && new URL(src).host === req.get('host')) return next();
  } catch (e) { /* fall through */ }
  res.status(403).type('text').send('Cross-site request refused.');
}

function csvCell(v) {
  let s = v == null ? '' : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // stop spreadsheet formula injection
  return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function page(title, body) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>${esc(title)} · 7MD admin</title><link rel="icon" href="/assets/mark.svg" type="image/svg+xml">
<style>
:root{--forest:#22392d;--green:#3f6b50;--ochre:#c39a4b;--red:#9a3f34;--ink:#1d2621;--paper:#fbfaf5;--line:#ddd7c6}
*{box-sizing:border-box}body{margin:0;font:16px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--ink);background:var(--paper)}
header{background:var(--forest);color:#f3f1e9;padding:16px 24px;display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap}
header b{font-size:1.1rem}header a{color:#f3f1e9}
main{max-width:1100px;margin:0 auto;padding:24px}
nav.tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px}
nav.tabs a{padding:6px 14px;border:1px solid var(--line);border-radius:3px;text-decoration:none;color:var(--ink);background:#fff}
nav.tabs a[aria-current]{background:var(--green);color:#fff;border-color:var(--green)}
article{background:#fff;border:1px solid var(--line);border-left:4px solid var(--ochre);border-radius:3px;padding:16px 20px;margin-bottom:14px}
article.replied{border-left-color:var(--green)}article.archived{border-left-color:#999;opacity:.8}
.meta{display:flex;gap:6px 18px;flex-wrap:wrap;font-size:.9rem;color:#555}
h2{margin:0 0 4px;font-size:1.1rem}p.msg{white-space:pre-wrap;margin:12px 0}
form{display:inline-flex;gap:6px;align-items:center}
button,select{font:inherit;font-size:.9rem;padding:5px 10px;border:1px solid var(--line);border-radius:3px;background:#fff;cursor:pointer}
button{background:var(--forest);color:#fff;border-color:var(--forest)}
.empty{padding:40px;text-align:center;color:#666}
a.btn{display:inline-block;padding:6px 14px;border-radius:3px;background:var(--ochre);color:var(--ink);text-decoration:none;font-weight:600}

.actions{display:flex;gap:12px 20px;flex-wrap:wrap;align-items:center}
details.del summary{cursor:pointer;color:var(--red);font-size:.9rem}
details.del form{margin-top:8px;font-size:.9rem}
button.danger{background:var(--red);border-color:var(--red)}
form.search{display:flex;gap:8px;margin-bottom:20px;flex-wrap:wrap}
form.search input[type=search]{flex:1;min-width:220px;font:inherit;padding:6px 10px;border:1px solid var(--line);border-radius:3px}
.pager{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:20px;font-size:.9rem}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
</style></head><body>
<header><b>7MD Corporation · Enquiries</b><span><a href="/">View site</a> &nbsp; <a class="btn" href="/admin/enquiries.csv">Download CSV</a></span></header>
<main>${body}</main></body></html>`;
}

module.exports = function adminRouter({ config, db }) {
  const r = express.Router();

  if (!config.admin.password) {
    r.use((req, res) => res.status(503).type('text')
      .send('The admin inbox is disabled. Set ADMIN_PASSWORD in the environment to enable it.'));
    return r;
  }

  r.use(basicAuth(config.admin.user, config.admin.password));
  r.use((req, res, next) => { res.set('Cache-Control', 'no-store'); res.set('X-Robots-Tag', 'noindex'); next(); });

  const PER_PAGE = 50;

  // Keep the current view (tab, search, page) when an action redirects back.
  function viewQuery({ status, q, p }) {
    const qs = new URLSearchParams({ status: status || 'new' });
    if (q) qs.set('q', q);
    if (p > 1) qs.set('p', String(p));
    return qs.toString();
  }
  function readView(src) {
    const s = String(src.status || '');
    return {
      key: STATUSES.includes(s) || s === 'all' ? s : 'new',
      q: String(src.q || '').trim().slice(0, 100),
      p: Math.max(1, Math.min(10000, parseInt(src.p, 10) || 1)),
    };
  }

  r.get('/', (req, res) => {
    const view = readView(req.query);
    const status = view.key === 'all' ? null : view.key;
    const counts = db.counts();
    const total = STATUSES.reduce((n, s) => n + (counts[s] || 0), 0);
    const tab = (key, label, n) => `<a href="/admin?${esc(viewQuery({ status: key, q: view.q }))}"${key === view.key ? ' aria-current="page"' : ''}>${label} (${n})</a>`;

    const matching = db.total({ status, q: view.q });
    const pages = Math.max(1, Math.ceil(matching / PER_PAGE));
    const p = Math.min(view.p, pages);
    const rows = db.list({ status, q: view.q, limit: PER_PAGE, offset: (p - 1) * PER_PAGE });
    const back = esc(viewQuery({ status: view.key, q: view.q, p }));

    const list = rows.length ? rows.map((e) => `
<article class="${esc(e.status)}" id="e${e.id}">
  <h2>${esc(e.name)}${e.org ? ` <small>· ${esc(e.org)}</small>` : ''}</h2>
  <div class="meta"><span>#${e.id}</span><time datetime="${esc(e.created_at)}">${esc(e.created_at.replace('T', ' ').replace('Z', ' UTC'))}</time>
    <a href="mailto:${esc(e.email)}?subject=${encodeURIComponent('Re: your enquiry about 7MD Corporation')}">${esc(e.email)}</a>
    <span>Interest: ${esc(e.interest)}</span>${e.page ? `<span>From: ${esc(e.page)}</span>` : ''}
    <span>${e.notified ? 'Email sent' : 'No email sent'}</span></div>
  <p class="msg">${esc(e.message)}</p>
  <div class="actions">
    <form method="post" action="/admin/enquiries/${e.id}/status">
      <label>Status <select name="status">${STATUSES.map((s) => `<option${s === e.status ? ' selected' : ''}>${s}</option>`).join('')}</select></label>
      <input type="hidden" name="back" value="${back}">
      <button type="submit">Update</button>
    </form>
    <details class="del"><summary>Delete…</summary>
      <form method="post" action="/admin/enquiries/${e.id}/delete">
        <input type="hidden" name="back" value="${back}">
        <span>This removes the enquiry for good.</span> <button type="submit" class="danger">Delete permanently</button>
      </form>
    </details>
  </div>
</article>`).join('') : `<p class="empty">${view.q ? 'No enquiries match this search.' : 'No enquiries here yet.'}</p>`;

    const pager = pages > 1 ? `<nav class="pager" aria-label="Pages">${
      p > 1 ? `<a href="/admin?${esc(viewQuery({ status: view.key, q: view.q, p: p - 1 }))}">← Newer</a>` : '<span></span>'
    }<span>Page ${p} of ${pages} · ${matching} enquiries</span>${
      p < pages ? `<a href="/admin?${esc(viewQuery({ status: view.key, q: view.q, p: p + 1 }))}">Older →</a>` : '<span></span>'
    }</nav>` : '';

    const search = `<form class="search" method="get" action="/admin" role="search">
  <input type="hidden" name="status" value="${esc(view.key)}">
  <label class="sr" for="q">Search enquiries</label>
  <input id="q" name="q" type="search" value="${esc(view.q)}" placeholder="Search name, organization, email or message">
  <button type="submit">Search</button>${view.q ? ` <a href="/admin?${esc(viewQuery({ status: view.key }))}">Clear</a>` : ''}
</form>`;

    res.type('html').send(page('Enquiries', `<nav class="tabs">${tab('new', 'New', counts.new || 0)}${tab('replied', 'Replied', counts.replied || 0)}${tab('archived', 'Archived', counts.archived || 0)}${tab('all', 'All', total)}</nav>${search}${list}${pager}`));
  });

  function backTo(req) {
    const v = readView(Object.fromEntries(new URLSearchParams(String(req.body.back || ''))));
    return '/admin?' + viewQuery({ status: v.key, q: v.q, p: v.p });
  }

  r.post('/enquiries/:id/status', sameOrigin, express.urlencoded({ extended: false, limit: '2kb' }), (req, res) => {
    const id = Number(req.params.id);
    const status = req.body.status;
    if (!Number.isInteger(id) || !STATUSES.includes(status)) return res.status(400).type('text').send('Bad request.');
    db.setStatus(id, status);
    res.redirect(303, backTo(req));
  });

  r.post('/enquiries/:id/delete', sameOrigin, express.urlencoded({ extended: false, limit: '2kb' }), (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).type('text').send('Bad request.');
    db.remove(id);
    res.redirect(303, backTo(req));
  });

  r.get('/enquiries.csv', (req, res) => {
    const cols = ['id', 'created_at', 'status', 'name', 'org', 'email', 'interest', 'message', 'page', 'notified'];
    const lines = [cols.join(',')].concat(db.all().map((e) => cols.map((c) => csvCell(e[c])).join(',')));
    res.set('Content-Disposition', `attachment; filename="7md-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`);
    res.type('text/csv').send('﻿' + lines.join('\r\n'));
  });

  return r;
};
